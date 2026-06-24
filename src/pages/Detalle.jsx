import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function Detalle() {
  const { id } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(r => r.json())
      .then(setPokemon)
  }, [id])

  if (!pokemon) return <p className="loading">Cargando... ⏳</p>

  return (
    <div className="page">
      <button className="btn" onClick={() => navigate('/pokedex')}>← Volver</button>
      <div className="detalle">
        <img src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} alt={pokemon.name} />
        <h2>{pokemon.name}</h2>
        <div>
          {pokemon.types.map(t => (
            <span className="tipo" key={t.type.name}>{t.type.name}</span>
          ))}
        </div>
        <p style={{marginTop:'1rem', color:'#aaa'}}>
          Altura: {pokemon.height/10}m &nbsp;|&nbsp; Peso: {pokemon.weight/10}kg
        </p>
        <div className="stats">
          <h3>Estadísticas</h3>
          {pokemon.stats.map(s => (
            <div key={s.stat.name}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <span style={{textTransform:'capitalize'}}>{s.stat.name}</span>
                <span>{s.base_stat}</span>
              </div>
              <div className="stat-bar">
                <div className="stat-fill" style={{width: `${Math.min(100, s.base_stat)}%`}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Detalle