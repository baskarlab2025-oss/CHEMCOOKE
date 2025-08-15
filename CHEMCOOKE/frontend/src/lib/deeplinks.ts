
export function rxnHome(): string { return "https://rxn.res.ibm.com/"; }
export function rxnMapperInfo(): string { return "https://github.com/rxn4chemistry/rxnmapper"; }
export function semanticScholarQuery(q: string): string { return `https://www.semanticscholar.org/search?q=${encodeURIComponent(q)}`; }
export function chemyLane(): string { return "https://chemylane.com"; }
export function pubtatorQuery(q: string): string { return `https://pubtator.nlm.nih.gov/search/${encodeURIComponent(q)}`; }
export function teroSeek(): string { return "https://teroseek.com"; }
export function hixScholar(): string { return "https://hix.ai/scholar"; }
export function pubchemQueryBySMILES(smiles: string): string { return `https://pubchem.ncbi.nlm.nih.gov/#query=${encodeURIComponent(smiles)}`; }
