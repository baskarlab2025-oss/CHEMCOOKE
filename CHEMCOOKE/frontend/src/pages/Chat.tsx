
import { useState } from 'react'
const API = import.meta.env.VITE_API_BASE_URL || ''

export default function Chat() {
  const [message, setMessage] = useState('Explain greener alternatives to DCM for extraction.')
  const [apiKey, setApiKey] = useState('')
  const [provider, setProvider] = useState('')
  const [model, setModel] = useState('')
  const [resp, setResp] = useState<any>(null)
  const [err, setErr] = useState<string>('')

  const send = async () => {
    setErr(''); setResp(null)
    try {
      const r = await fetch(`${API}/api/chat`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({message, api_key: apiKey || undefined, provider: provider || undefined, model: model || undefined})
      })
      if (!r.ok) throw new Error(await r.text())
      setResp(await r.json())
    } catch (e:any) { setErr(e.message || String(e)) }
  }

  return (
    <div>
      <h2>Chat</h2>
      <div style={{display:'grid', gap:8, maxWidth:800}}>
        <textarea value={message} onChange={e=>setMessage(e.target.value)} rows={4} />
        <div style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
          <input value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="Optional API key (OpenRouter sk-or-..., OpenAI sk-..., Gemini AI Studio key)" style={{flex:1}}/>
          <select value={provider} onChange={e=>setProvider(e.target.value)} title="Provider (optional)">
            <option value="">Auto</option>
            <option value="openrouter">OpenRouter</option>
            <option value="glm45">GLM‑4.5 (OpenRouter)</option>
            <option value="gemini">Gemini (Free/Pro)</option>
            <option value="openai">OpenAI</option>
          </select>
          <input value={model} onChange={e=>setModel(e.target.value)} placeholder="Optional model (e.g. zhipuai/glm-4-5 or gemini-1.5-flash)" style={{flex:1}}/>
          <button onClick={send}>Send</button>
        </div>
      </div>
      {resp && <div style={{marginTop:12}}>
        <span style={{padding:'2px 6px', border:'1px solid #888', borderRadius:6, fontSize:12}}>
          {resp.mode || 'Mode: unknown'}
        </span>
      </div>}
      {err && <pre style={{color:'crimson'}}>{err}</pre>}
      {resp && <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(resp, null, 2)}</pre>}
    </div>
  )
}
