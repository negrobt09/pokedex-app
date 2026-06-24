import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Pokedex from './pages/Pokedex'
import Detalle from './pages/Detalle'
import Acerca from './pages/Acerca'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<Pokedex />} />
        <Route path="/pokemon/:id" element={<Detalle />} />
        <Route path="/acerca" element={<Acerca />} />
      </Routes>
    </>
  )
}

export default App