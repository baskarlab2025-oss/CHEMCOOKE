
import React, { useState } from 'react';
import { REACTION_TEMPLATES } from '../lib/templates';

export default function Templates() {
  const [copied, setCopied] = useState<string>("");
  function toPrompt(t: any) {
    return [
      `Reactants: ${t.reactants.join(' + ')}`,
      t.reagents ? `Reagents: ${t.reagents.join(', ')}` : '',
      t.solvent ? `Solvent: ${t.solvent}` : '',
      t.temperature ? `Temperature: ${t.temperature}` : '',
      t.time ? `Time: ${t.time}` : '',
      t.atmosphere ? `Atmosphere: ${t.atmosphere}` : '',
      t.special?.length ? `Special: ${t.special.join(', ')}` : '',
      t.notes ? `Notes: ${t.notes}` : ''
    ].filter(Boolean).join('\n');
  }
  async function copy(s: string) {
    try { await navigator.clipboard.writeText(s); setCopied("Copied!"); setTimeout(()=>setCopied(""),1500); } catch {}
  }
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Reaction Templates</h1>
      <p>Click “Copy as prompt” and paste into Chat or Reaction Q&A.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {REACTION_TEMPLATES.map((t, i) => (
          <div key={i} className="border rounded p-4 space-y-2">
            <div className="font-semibold">{t.title}</div>
            <div className="text-sm text-gray-700">{t.notes}</div>
            <button className="px-3 py-1 bg-black text-white rounded" onClick={()=>copy(toPrompt(t))}>Copy as prompt</button>
          </div>
        ))}
      </div>
      {copied && <div className="text-green-600">{copied}</div>}
    </div>
  );
}
