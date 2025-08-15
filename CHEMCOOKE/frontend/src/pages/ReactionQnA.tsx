
import { useState } from 'react'

const API = import.meta.env.VITE_API_BASE_URL || ''

export default function ReactionQnA() {
  const [reactants, setReactants] = useState('benzene, bromine')
  const [reagents, setReagents] = useState('FeBr3')
  const [temperature, setTemperature] = useState('25')
  const [solvent, setSolvent] = useState('DCM')
  const [atmosphere, setAtmosphere] = useState('air')
  const [special, setSpecial] = useState('')
  const [resp, setResp] = useState<any>(null)
  const [err, setErr] = useState<string>('')

  const submit = async () => {
    setErr(''); setResp(null)
    try {
      const r = await fetch(`${API}/api/reaction/qna`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          reactants: reactants.split(',').map(s=>s.trim()).filter(Boolean),
          additional_reagents: reagents.split(',').map(s=>s.trim()).filter(Boolean),
          temperature, solvent, atmosphere,
          special: special.split(',').map(s=>s.trim()).filter(Boolean)
        })
      })
      if (!r.ok) throw new Error(await r.text())
      setResp(await r.json())
    } catch (e:any) { setErr(e.message || String(e)) }
  }

  return (
    <div>
      <h2>Reaction Q&A</h2>
      <div style={{display:'grid', gap:8, maxWidth:600}}>
        <input value={reactants} onChange={e=>setReactants(e.target.value)} placeholder="Reactants (comma-separated)"/>
        <input value={reagents} onChange={e=>setReagents(e.target.value)} placeholder="Additional reagents (catalysts/bases/etc)"/>
        <input value={temperature} onChange={e=>setTemperature(e.target.value)} placeholder="Temperature (e.g. 25 or 0–25)"/>
        <input value={solvent} onChange={e=>setSolvent(e.target.value)} placeholder="Solvent (e.g. DCM)"/>
        <input value={atmosphere} onChange={e=>setAtmosphere(e.target.value)} placeholder="Atmosphere (air, N2, Ar, vacuum)"/>
        <input value={special} onChange={e=>setSpecial(e.target.value)} placeholder="Special (light, microwave, pressure, electrochemistry)"/>
        <button onClick={submit}>Ask</button>
      </div>
      {err && <pre style={{color:'crimson', whiteSpace:'pre-wrap'}}>{err}</pre>}
      {resp && <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(resp, null, 2)}</pre>}
    </div>
  )
}
