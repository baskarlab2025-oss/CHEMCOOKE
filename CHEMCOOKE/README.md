
# CHEMCOOKE – Dual‑Mode (API key optional) with Gemini & Literature Hub

Supports:
- **Full Mode** when a user provides an API key (OpenRouter, OpenAI, or Gemini AI Studio) or server defaults are set.
- **Free Mode** when no key is provided; chat falls back to safe guidance, while Reaction Q&A and Spectra work fully offline.
- **Literature Hub** with free portals: Chemy Lane, Semantic Scholar, HIX Scholar, PubTator 3.0, TeroSeek.

## Backend (FastAPI)
### Environment variables (Render → Settings → Environment)
- `DEFAULT_OPENROUTER_KEY` (optional) — for OpenRouter models (e.g., GLM‑4.5 `zhipuai/glm-4-5`).
- `DEFAULT_GLM45_MODEL` (optional) — defaults to `zhipuai/glm-4-5`.
- `OPENAI_API_KEY` (optional) — for OpenAI.
- `DEFAULT_GEMINI_KEY` (optional) — for Gemini 1.5 (free plan key from Google AI Studio).
- `DEFAULT_OPENROUTER_MODEL` / `DEFAULT_OPENAI_MODEL` / `DEFAULT_GEMINI_MODEL` — optional model overrides.
- `PUBLIC_BASE_URL` (optional) — OpenRouter header.

### Local run
```bash
cd backend
pip install -r requirements.txt
uvicorn APP.main:app --host 0.0.0.0 --port 8000
```
Docs: http://localhost:8000/docs

## Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Copy `.env.example` to `.env` and set `VITE_API_BASE_URL=http://localhost:8000`.

### Netlify
- Base directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Env var: `VITE_API_BASE_URL` = your Render backend URL

## Endpoints
- `POST /api/chat` — providers: **OpenRouter**, **Gemini**, **OpenAI** (+ GLM‑4.5 via OpenRouter). Free Mode fallback included.
- `POST /api/reaction/qna` — heuristic reaction planning with safety & literature stubs.
- `POST /api/reaction/diagram` — simple SVG reaction scheme.
- `POST /api/spectra/analyze` — JCAMP/CSV parse + peak picking + SVG preview.

## Literature & Data (Free Portals)
Inside the app (tab **Literature & Data**), you’ll find:
- **Chemy Lane** — Free tier (signup). AI literature search & summaries.
- **Semantic Scholar** — Completely free, no account needed.
- **HIX Scholar** — Free, with optional account for more features.
- **PubTator 3.0** — Free, no signup (biomedical entity tagging).
- **TeroSeek** — Free while in active development.

Some sites block embedding in iframes. If a panel is blank, use the **Open in new tab** button.

## Safety
Requests mentioning restricted agents (e.g., CWC Schedule 1, DSGL) are blocked.

## Deploy
1) **Backend (Render)**
- Root directory: `backend`
- Build: `pip install -r requirements.txt`
- Start: `uvicorn APP.main:app --host 0.0.0.0 --port $PORT`
- Optional env vars: `DEFAULT_OPENROUTER_KEY`, `DEFAULT_GEMINI_KEY`, etc.

2) **Frontend (Netlify)**
- Base: `frontend`
- Build: `npm install && npm run build`
- Publish: `dist`
- Env var: `VITE_API_BASE_URL` pointing to your Render URL.


---

## Continuous Integration (no keys required)
This repo includes **GitHub Actions** that:
- Build & smoke-test the backend (FastAPI) and frontend (Vite React).
- Upload build artifacts you can download.

After you push to GitHub, look under **Actions** → **CHEMCOOKE CI** to see results.
You can add a badge to your README after you create the repo (replace `<owner>` and `<repo>`):

```
![CI](https://github.com/<owner>/<repo>/actions/workflows/chemcooke-ci.yml/badge.svg)
```

### When you're ready to deploy
You can connect GitHub directly to **Render** (backend) and **Netlify** (frontend) without API keys.
Follow the steps in the Deploy section above.


## New researcher aids (no keys required)
- **Start Here** page: how to phrase condition-rich reaction questions.
- **Reaction Templates** page: one-click prompts for common transformations.
- Deep links to **IBM RXN**, **RXNMapper info**, **Semantic Scholar**, **Chemy Lane**, **PubTator**, **TeroSeek**, **PubChem by SMILES**.
- Preconfigured **GitHub Pages** deployment via Actions (Settings → Pages → Source = GitHub Actions).
