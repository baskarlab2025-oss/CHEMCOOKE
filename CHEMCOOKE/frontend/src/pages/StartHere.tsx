
import React from 'react';

export default function StartHere() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Start Here: How to Ask Reaction Questions</h1>
      <p>CHEMCOOKE understands detailed reaction questions. Add as many fields as you can:</p>
      <ul className="list-disc pl-6">
        <li>Reactants (names or SMILES)</li>
        <li>Additional reagents (catalysts, bases, oxidants, reductants)</li>
        <li>Temperature (single value or range)</li>
        <li>Time / duration</li>
        <li>Solvent (single or mixture)</li>
        <li>Atmosphere (air, N₂, Ar, vacuum)</li>
        <li>Special conditions (light, microwave, pressure, electrochemistry)</li>
      </ul>
      <h2 className="text-xl font-semibold">Examples</h2>
      <pre className="bg-gray-100 p-4 rounded">{`Example A (EAS): benzene + Br2, FeBr3 cat., 0–25 °C, 1 h, solvent: CH2Cl2, air.`}</pre>
      <pre className="bg-gray-100 p-4 rounded">{`Example B (Knoevenagel): benzaldehyde + ethyl acetoacetate, piperidine cat., EtOH, 60 °C, 3 h, N2.`}</pre>
      <p className="text-sm text-gray-600">No keys? Static Mode gives safe heuristics + free literature links. With keys, richer reasoning unlocks automatically.</p>
    </div>
  );
}
