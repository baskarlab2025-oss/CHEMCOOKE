
from typing import List, Dict

# Minimal stub so the backend always works without external keys.
def search_open_citations(query: str) -> List[Dict]:
    if not query:
        return []
    return [
        {"title": "Representative precedent for related transformation",
         "doi": "10.1000/example.doi",
         "source": "Crossref (stub)",
         "open_access": True}
    ]
