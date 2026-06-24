function Acerca() {
  return (
    <div className="page">
      <h2 style={{marginBottom:'1.5rem'}}>Acerca del proyecto</h2>
      <div className="acerca-box">
        <h2>🔴 PokéApp</h2>
        <p>
          Este proyecto es una aplicación web desarrollada con <strong>React</strong> y <strong>Vite</strong>,
          que consume datos en tiempo real de la <strong>PokéAPI</strong>, una API pública y gratuita.
        </p>
        <br />
        <p>📌 <strong>Tecnologías usadas:</strong></p>
        <ul style={{paddingLeft:'1.5rem', marginTop:'0.5rem'}}>
          <li>React (componentes funcionales y hooks)</li>
          <li>React Router DOM (navegación entre páginas)</li>
          <li>PokéAPI (https://pokeapi.co)</li>
          <li>CSS personalizado</li>
          <li>Vite (bundler)</li>
        </ul>
        <br />
        <p>📌 <strong>Páginas:</strong></p>
        <ul style={{paddingLeft:'1.5rem', marginTop:'0.5rem'}}>
          <li>Inicio — Presentación del sitio</li>
          <li>Pokédex — Lista de Pokémon desde la API</li>
          <li>Detalle — Información completa de cada Pokémon</li>
          <li>Acerca de — Esta página</li>
        </ul>
      </div>
    </div>
  )
}

export default Acerca