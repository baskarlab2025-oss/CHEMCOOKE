
import { useState } from 'react'

type Portal = { name: string, url: string, note: string }

const PORTALS: Portal[] = [
  { name: 'Chemy Lane', url: 'https://chemylane.com', note: 'Free tier available (signup). AI literature search & summaries.' },
  { name: 'Semantic Scholar', url: 'https://www.semanticscholar.org', note: 'Completely free. Abstracts & AI insights.' },
  { name: 'HIX Scholar', url: 'https://hix.ai/tools/scholar', note: 'Free access; account extends history & customization.' },
  { name: 'PubTator 3.0', url: 'https://www.ncbi.nlm.nih.gov/research/pubtator3/', note: 'Free, open, no signup. Entity-tagged biomedical literature.' },
  { name: 'TeroSeek', url: 'https://www.teroseek.com', note: 'Free (in active development). Scientific search playground.' },
]

export default function Literature() {
  const [query, setQuery] = useState('Suzuki coupling green solvent')
  const makeSearchLinks = (q: string) => ([
    { name: 'Semantic Scholar', url: `https://www.semanticscholar.org/search?q=${encodeURIComponent(q)}` },
    { name: 'Chemy Lane', url: `https://chemylane.com/search?q=${encodeURIComponent(q)}` },
    { name: 'HIX Scholar', url: `https://hix.ai/tools/scholar?q=${encodeURIComponent(q)}` },
    { name: 'PubMed (bonus)', url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}` },
    { name: 'Google Scholar (bonus)', url: `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}` },
  ])

  const links = makeSearchLinks(query)

  return (
    <div>
      <h2>Literature & Data Search (Free Portals)</h2>
      <p>These portals are free or have a free tier. Some sites may block embedding; use the “Open in new tab” buttons if the panel stays blank.</p>
      <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:8}}>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search query" style={{flex:1, minWidth:280}}/>
        {links.map(l => (
          <a key={l.name} href={l.url} target="_blank" rel="noreferrer">
            <button>Open {l.name}</button>
          </a>
        ))}
      </div>
      <div style={{display:'grid', gap:16}}>
        {PORTALS.map(p => (
          <div key={p.name} style={{border:'1px solid #ddd', borderRadius:8, padding:8}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6}}>
              <div><strong>{p.name}</strong> — <span style={{fontSize:12}}>{p.note}</span></div>
              <a href={p.url} target="_blank" rel="noreferrer"><button>Open in new tab</button></a>
            </div>
            <iframe title={p.name} src={p.url} style={{width:'100%', height:400, border:'1px solid #eee'}} />
          </div>
        ))}
      </div>
    </div>
  )
}
