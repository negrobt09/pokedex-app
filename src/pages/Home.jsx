import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  return (
    <div className="page">
      <div className="home-hero">
        <h1>🔴 PokéApp</h1>
        <p>Explora el mundo Pokémon con información en tiempo real de la PokéAPI</p>
        <button className="btn" onClick={() => navigate('/pokedex')}>
          Ver Pokédex
        </button>
      </div>
    </div>
  )
}

export default Home