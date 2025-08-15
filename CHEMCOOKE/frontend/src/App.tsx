
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import ReactionQnA from './pages/ReactionQnA'
import Spectra from './pages/SpectralAnalysis'
import Drawer from './pages/MoleculeDrawer'
import Chat from './pages/Chat'
import Literature from './pages/Literature'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <div style={{padding:16}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/reaction-qna" element={<ReactionQnA/>} />
          <Route path="/spectra" element={<Spectra/>} />
          <Route path="/drawer" element={<Drawer/>} />
          <Route path="/chat" element={<Chat/>} />
          <Route path="/literature" element={<Literature/>} />
          <Route path="/start-here" element={<StartHere />} />
  <Route path="/templates" element={<Templates />} />
</Routes>
      </div>
    </BrowserRouter>
  )
}
