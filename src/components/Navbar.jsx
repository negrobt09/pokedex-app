import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">🔴 PokéApp</span>
      <Link to="/">Inicio</Link>
      <Link to="/pokedex">Pokédex</Link>
      <Link to="/acerca">Acerca de</Link>
    </nav>
  )
}

export default Navbar