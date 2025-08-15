
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav style={{display:'flex', gap:12, padding:12, borderBottom:'1px solid #ddd', flexWrap:'wrap'}}>
      <Link to="/">Home</Link>
      <Link to="/reaction-qna">Reaction Q&A</Link>
      <Link to="/spectra">Spectra Upload</Link>
      <Link to="/drawer">Molecule Drawer</Link>
      <Link to="/literature">Literature & Data</Link>
      <Link to="/chat">Chat</Link>
      <a href="#/start-here" className="px-2">Start Here</a>
  <a href="#/templates" className="px-2">Templates</a>
</nav>
  )
}
