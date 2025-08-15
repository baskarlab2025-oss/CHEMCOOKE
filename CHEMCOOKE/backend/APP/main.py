
import os
import requests
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from APP.utils.safety import is_disallowed
from APP.integrations.literature import search_open_citations
from APP.integrations.spectra import parse_jcamp, parse_simple_csv, peak_pick, svg_polyline

app = FastAPI(title="CHEMCOOKE – Open Chemistry Platform", version="1.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"ok": True, "name": "CHEMCOOKE", "version": "1.2.0"}

class ChatIn(BaseModel):
    message: str
    api_key: Optional[str] = None
    provider: Optional[str] = None  # 'openrouter' | 'openai' | 'glm45' | 'gemini'
    model: Optional[str] = None

def call_openrouter(messages: List[Dict[str, Any]], key: str, model: Optional[str] = None) -> str:
    url = "https://openrouter.ai/api/v1/chat/completions"
    model = model or os.getenv("DEFAULT_OPENROUTER_MODEL", "zhipuai/glm-4-5")
    headers = {
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
        "HTTP-Referer": os.getenv("PUBLIC_BASE_URL", "https://example.com"),
        "X-Title": "CHEMCOOKE"
    }
    payload = {"model": model, "messages": messages}
    r = requests.post(url, headers=headers, json=payload, timeout=60)
    r.raise_for_status()
    data = r.json()
    return data["choices"][0]["message"]["content"]

def call_openai(messages: List[Dict[str, Any]], key: str, model: Optional[str] = None) -> str:
    url = "https://api.openai.com/v1/chat/completions"
    model = model or os.getenv("DEFAULT_OPENAI_MODEL", "gpt-4o-mini")
    headers = {"Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    payload = {"model": model, "messages": messages}
    r = requests.post(url, headers=headers, json=payload, timeout=60)
    r.raise_for_status()
    data = r.json()
    return data["choices"][0]["message"]["content"]

def call_gemini(messages: List[Dict[str, Any]], key: str, model: Optional[str] = None) -> str:
    # Gemini uses a different schema; we condense messages into a prompt
    model = model or os.getenv("DEFAULT_GEMINI_MODEL", "gemini-1.5-flash")
    prompt = "\n\n".join([f"{m.get('role','user').upper()}: {m.get('content','')}" for m in messages])
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    headers = {"Content-Type": "application/json"}
    payload = {"contents": [{"parts": [{"text": prompt}]}]}
    r = requests.post(url, headers=headers, json=payload, timeout=60)
    r.raise_for_status()
    data = r.json()
    try:
        return data["candidates"][0]["content"]["parts"][0]["text"]
    except Exception:
        return "Gemini response could not be parsed."

@app.post("/api/chat")
def chat_api(inp: ChatIn):
    if is_disallowed(inp.message):
        raise HTTPException(status_code=400, detail="Request blocked by safety policy.")
    user_key = (inp.api_key or "").strip()
    provider = (inp.provider or "").lower().strip()
    model = (inp.model or "").strip()

    # Decide default credentials (server-side)
    default_openrouter_key = os.getenv("DEFAULT_OPENROUTER_KEY", "")
    default_openai_key = os.getenv("OPENAI_API_KEY", "")
    default_gemini_key = os.getenv("DEFAULT_GEMINI_KEY", "")

    sys_prompt = (
        "You are CHEMCOOKE, a chemistry assistant. Provide concise, safe, and factual explanations. "
        "Decline synthesis of hazardous agents or controlled substances. Prefer greener solvents and mild conditions."
    )
    messages = [
        {"role": "system", "content": sys_prompt},
        {"role": "user", "content": inp.message}
    ]

    # Determine provider/key
    # Priority: explicit provider -> infer from key prefix -> server defaults
    eff_provider = provider
    eff_key = user_key
    eff_model = model or None

    if not eff_provider:
        if user_key.startswith("sk-or-") or default_openrouter_key:
            eff_provider = "openrouter"
        elif default_gemini_key:
            eff_provider = "gemini"
        elif default_openai_key:
            eff_provider = "openai"
        else:
            eff_provider = ""  # free mode

    if not eff_key:
        if eff_provider in ("glm45", "openrouter"):
            eff_key = default_openrouter_key
            if eff_provider == "glm45":
                eff_provider = "openrouter"
                eff_model = eff_model or os.getenv("DEFAULT_GLM45_MODEL", "zhipuai/glm-4-5")
        elif eff_provider == "gemini":
            eff_key = default_gemini_key
        elif eff_provider == "openai":
            eff_key = default_openai_key

    # If we have a key+provider, try live call
    if eff_provider and eff_key:
        try:
            if eff_provider == "openrouter":
                content = call_openrouter(messages, eff_key, eff_model)
                mode = f"Full Mode (OpenRouter{(' - '+(eff_model or 'default'))})"
            elif eff_provider == "gemini":
                content = call_gemini(messages, eff_key, eff_model)
                mode = f"Full Mode (Gemini{(' - '+(eff_model or 'default'))})"
            else:
                content = call_openai(messages, eff_key, eff_model)
                mode = f"Full Mode (OpenAI{(' - '+(eff_model or 'default'))})"
            return {"mode": mode, "reply": content}
        except Exception:
            # Fall back to free mode if provider fails
            pass

    # Free mode fallback
    return {
        "mode": "Free Mode",
        "reply": (
            "This is CHEMCOOKE’s free mode. For richer answers, add an API key or configure server defaults. "
            "Tip: specify reactants, solvent, base/catalyst, temperature, and atmosphere. "
            "Greener options include 2-MeTHF, EtOAc, or water where feasible."
        )
    }

class ReactionQuery(BaseModel):
    reactants: List[str] = []
    additional_reagents: List[str] = []
    temperature: Optional[str] = None
    solvent: Optional[str] = None
    atmosphere: Optional[str] = "air"
    special: List[str] = []
    prompt: Optional[str] = None

@app.post("/api/reaction/qna")
def reaction_qna(q: ReactionQuery):
    ask = " ".join(q.reactants + q.additional_reagents + [q.prompt or ""])
    if is_disallowed(ask):
        raise HTTPException(status_code=400, detail="Request blocked by safety policy.")
    product = {"smiles": "C", "iupac": "methane"}
    yield_range = "50–80%"
    side_products = [{"smiles": "CO", "likelihood": 0.2, "note": "Over-oxidation risk in air"}]
    mechanism = [
        "Step 1: Activation/coordination",
        "Step 2: Bond formation / rearrangement",
        "Step 3: Workup to isolate product"
    ]
    citations = search_open_citations(" ".join(q.reactants))
    return {
        "normalized": {
            "reactants": q.reactants,
            "additional_reagents": q.additional_reagents,
            "temperature": q.temperature,
            "solvent": q.solvent,
            "atmosphere": q.atmosphere,
            "special": q.special
        },
        "predicted_main_product": product,
        "likely_yield_range": yield_range,
        "possible_side_products": side_products,
        "mechanism_outline": mechanism,
        "green_chemistry": {"notes": ["Consider 2-MeTHF or water where feasible.", "Avoid halogenated solvents if possible."]},
        "confidence": "Medium (heuristic demo)",
        "literature": citations,
        "provenance": "Heuristic demo without external models; safe-by-default."
    }

class DiagramIn(BaseModel):
    description: Optional[str] = None

@app.post("/api/reaction/diagram")
def reaction_diagram(di: DiagramIn):
    if di.description and is_disallowed(di.description):
        raise HTTPException(status_code=400, detail="Request blocked by safety policy.")
    svg = """<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 120'>
<defs><marker id='arrow' markerWidth='10' markerHeight='10' refX='6' refY='3' orient='auto'>
<path d='M0,0 L0,6 L9,3 z'/></marker></defs>
<text x='20' y='30' font-size='16'>Reactant A</text>
<line x1='120' y1='25' x2='480' y2='25' stroke='black' stroke-width='2' marker-end='url(#arrow)'/>
<text x='240' y='50' font-size='12'>catalyst/base, solvent, T, atm</text>
<text x='500' y='30' font-size='16'>Product</text>
</svg>"""
    return {"svg": svg}

@app.post("/api/spectra/analyze")
async def spectra_analyze(
    file: UploadFile = File(...),
    nucleus: str = Form("1H"),
    solvent: str = Form("CDCl3")
):
    raw = await file.read()
    name = (file.filename or "").lower()
    if name.endswith(".jdx") or name.endswith(".dx") or raw[:20].startswith(b"##"):
        parsed = parse_jcamp(raw.decode("utf-8", errors="ignore"))
        x, y = parsed.get("x", []), parsed.get("y", [])
        peaks = [{"x": float(px), "y": float(py)} for px,py in peak_pick(x,y,top_n=25)]
        svg = svg_polyline(x, y)
        return {"type": "jcamp", "meta": parsed.get("meta", {}), "nucleus": nucleus, "solvent": solvent,
                "points": len(x), "peaks": peaks, "svg": svg,
                "note": "Quick, approximate parse of JCAMP XYDATA."}
    parsed = parse_simple_csv(raw)
    x, y = parsed.get("x", []), parsed.get("y", [])
    peaks = [{"x": float(px), "y": float(py)} for px,py in peak_pick(x,y,top_n=25)]
    svg = svg_polyline(x, y)
    return {"type": "csv", "nucleus": nucleus, "solvent": solvent,
            "points": len(x), "peaks": peaks, "svg": svg,
            "note": "Parsed as simple two-column CSV/TSV (x y)."}
