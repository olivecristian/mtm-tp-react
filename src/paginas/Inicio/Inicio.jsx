import { Link } from 'react-router-dom'

function Inicio() {
  return (
    <section className="seccion">
      <h2 className="tituloSeccion">
        Un espacio para acompañar tu proceso
      </h2>

      <p className="descripcionSeccion">
        Encontrá profesionales, explorá recursos y accedé a propuestas
        pensadas para acompañarte de una manera flexible.
      </p>

      <div>
        <Link to="/profesionales">
          Ver profesionales
        </Link>

        <Link to="/recursos">
          Explorar recursos
        </Link>
      </div>
    </section>
  )
}

export default Inicio