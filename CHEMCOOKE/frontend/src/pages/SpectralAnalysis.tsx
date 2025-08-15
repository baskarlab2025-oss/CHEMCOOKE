
import { useState } from 'react'

const API = import.meta.env.VITE_API_BASE_URL || ''

export default function SpectralAnalysis() {
  const [file, setFile] = useState<File|null>(null)
  const [nucleus, setNucleus] = useState('1H')
  const [solvent, setSolvent] = useState('CDCl3')
  const [resp, setResp] = useState<any>(null)
  const [err, setErr] = useState<string>('')

  const upload = async () => {
    if (!file) return
    setErr(''); setResp(null)
    const fd = new FormData()
    fd.append('file', file)
    fd.append('nucleus', nucleus)
    fd.append('solvent', solvent)
    try {
      const r = await fetch(`${API}/api/spectra/analyze`, { method:'POST', body: fd })
      if (!r.ok) throw new Error(await r.text())
      setResp(await r.json())
    } catch (e:any) { setErr(e.message || String(e)) }
  }

  return (
    <div>
      <h2>Spectra Upload (JCAMP/CSV)</h2>
      <input type="file" onChange={e=>setFile(e.target.files?.[0]||null)} />
      <input value={nucleus} onChange={e=>setNucleus(e.target.value)} placeholder="Nucleus e.g. 1H, 13C"/>
      <input value={solvent} onChange={e=>setSolvent(e.target.value)} placeholder="Solvent e.g. CDCl3"/>
      <button onClick={upload}>Analyze</button>
      {err && <pre style={{color:'crimson', whiteSpace:'pre-wrap'}}>{err}</pre>}
      {resp && <div>
        <p>Points: {resp.points}</p>
        {resp.svg && <div dangerouslySetInnerHTML={{__html: resp.svg}} />}
        <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(resp.peaks, null, 2)}</pre>
      </div>}
    </div>
  )
}
