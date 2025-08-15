
from typing import Dict, List, Tuple

def parse_jcamp(text: str) -> Dict:
    meta = {}
    x: List[float] = []
    y: List[float] = []
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    in_xy = False
    for ln in lines:
        if ln.startswith("##"):
            in_xy = False
            if "=" in ln:
                k, v = ln[2:].split("=", 1)
                meta[k.strip().upper()] = v.strip()
            if ln.upper().startswith("##XYDATA=") or ln.upper().startswith("##XYPOINTS="):
                in_xy = True
            continue
        if in_xy:
            parts = ln.replace(",", " ").split()
            if len(parts) >= 2:
                try:
                    xv = float(parts[0]); yv = float(parts[1])
                    x.append(xv); y.append(yv)
                except:
                    pass
    return {"meta": meta, "x": x, "y": y}

def parse_simple_csv(raw: bytes) -> Dict:
    s = raw.decode("utf-8", errors="ignore")
    x: List[float] = []
    y: List[float] = []
    for ln in s.splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#'):
            continue
        parts = ln.replace(',', ' ').split()
        if len(parts) >= 2:
            try:
                x.append(float(parts[0])); y.append(float(parts[1]))
            except:
                pass
    return {"x": x, "y": y}

def peak_pick(x: List[float], y: List[float], top_n: int = 20) -> List[Tuple[float, float]]:
    if not x or not y or len(x) != len(y) or len(x) < 3:
        return []
    peaks = []
    for i in range(1, len(y)-1):
        if y[i] >= y[i-1] and y[i] >= y[i+1]:
            peaks.append((x[i], y[i]))
    peaks.sort(key=lambda t: t[1], reverse=True)
    return peaks[:top_n]

def svg_polyline(x: List[float], y: List[float]) -> str:
    if not x or not y or len(x) != len(y):
        return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'/>"
    xmin, xmax = min(x), max(x)
    ymin, ymax = min(y), max(y)
    xr = (xmax - xmin) or 1.0
    yr = (ymax - ymin) or 1.0
    pts = []
    for xi, yi in zip(x, y):
        X = 100 * (xi - xmin) / xr
        Y = 50 * (1 - (yi - ymin)/yr)
        pts.append(f"{X:.2f},{Y:.2f}")
    return f"""<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'>
<polyline fill='none' stroke='black' points='{' '.join(pts)}'/></svg>"""
