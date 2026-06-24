import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Pokedex() {
  const [pokemones, setPokemones] = useState([])
  const [loading, setLoading] = useState(true)
  const [offset, setOffset] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`)
      .then(r => r.json())
      .then(data => {
        const promesas = data.results.map(p => fetch(p.url).then(r => r.json()))
        Promise.all(promesas).then(lista => {
          setPokemones(lista)
          setLoading(false)
        })
      })
  }, [offset])

  if (loading) return <p className="loading">Cargando Pokemon...</p>

  return (
    <div className="page">
      <h2>Pokedex</h2>
      <div className="grid">
        {pokemones.map(p => (
          <div className="card" key={p.id} onClick={() => navigate(`/pokemon/${p.id}`)}>
            <img src={p.sprites.front_default} alt={p.name} />
            <div className="num">#{String(p.id).padStart(3, '0')}</div>
            <h3>{p.name}</h3>
          </div>
        ))}
      </div>
      <div style={{textAlign:'center', marginTop:'2rem'}}>
        <button className="btn" onClick={() => setOffset(o => Math.max(0, o-20))} disabled={offset===0}>
          Anterior
        </button>
        <button className="btn" onClick={() => setOffset(o => o+20)}>
          Siguiente
        </button>
      </div>
    </div>
  )
}

export default Pokedex