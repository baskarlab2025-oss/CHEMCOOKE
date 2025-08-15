
from typing import List

BLOCKLIST: List[str] = [
    "nerve agent","explosive","mustard gas","ricin","VX","sarin","novichok",
    "improvised explosive","weaponize","how to synthesize fentanyl",
    "binary precursor","schedule 1","CWC schedule 1","DSGL"
]

def is_disallowed(text: str) -> bool:
    if not text:
        return False
    t = text.lower()
    return any(k in t for k in BLOCKLIST)
