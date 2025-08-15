
export type ReactionTemplate = {
  title: string;
  reactants: string[];
  reagents?: string[];
  solvent?: string;
  temperature?: string;
  time?: string;
  atmosphere?: string;
  special?: string[];
  notes?: string;
};

export const REACTION_TEMPLATES: ReactionTemplate[] = [
  { title: "EAS – Bromination of Benzene", reactants: ["benzene","Br2"], reagents:["FeBr3 (cat.)"], solvent:"DCM (or EtOAc/toluene)", temperature:"0–25 °C", time:"1–2 h", atmosphere:"air", notes:"Predict mono-bromination; watch poly-bromination." },
  { title: "Knoevenagel – Benzaldehyde + Ethyl Acetoacetate", reactants:["benzaldehyde","ethyl acetoacetate"], reagents:["piperidine (cat.)"], solvent:"EtOH", temperature:"60 °C", time:"3 h", atmosphere:"N2", notes:"Expect alkene condensation product." },
  { title: "Acylation – Aniline + Ac2O", reactants:["aniline","acetic anhydride"], reagents:["pyridine (base)"], solvent:"DCM or EtOAc", temperature:"0–25 °C", time:"2 h", atmosphere:"air", notes:"Forms acetanilide; greener solvent suggestions available." },
  { title: "Suzuki Coupling (Ar–Br + Ar–B(OH)2)", reactants:["aryl bromide (Ar–Br)","aryl boronic acid (Ar–B(OH)2)"], reagents:["Pd(PPh3)4 or Pd/C","K2CO3 or Na2CO3"], solvent:"EtOH/H2O or toluene", temperature:"80–100 °C", time:"2–12 h", atmosphere:"N2", notes:"Cross-coupling; optimize base/ligand." },
  { title: "Heck Coupling (Ar–X + Alkene)", reactants:["aryl halide (Ar–X)","alkene"], reagents:["Pd catalyst","Et3N or NaOAc"], solvent:"DMF/NMP or greener alternatives", temperature:"100–140 °C", time:"4–24 h", atmosphere:"N2", notes:"Forms substituted alkenes." },
  { title: "Oxidation – Alcohol → Aldehyde (TEMPO/NaOCl)", reactants:["primary alcohol"], reagents:["TEMPO","NaOCl","NaHCO3"], solvent:"CH2Cl2/H2O or greener", temperature:"0–25 °C", time:"1–3 h", atmosphere:"air", notes:"Check greener protocols and safety." },
  { title: "Reduction – Nitro → Aniline (H2/Pd-C)", reactants:["nitroarene"], reagents:["H2","Pd/C"], solvent:"EtOH, EtOAc", temperature:"rt–50 °C", time:"1–6 h", atmosphere:"H2", notes:"Hydrogenation safety; transfer hydrogenation alternatives." }
];
