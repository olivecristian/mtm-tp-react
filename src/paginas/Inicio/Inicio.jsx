import { Link } from 'react-router-dom'
import ProductosContainer from '../../componentes/ProductosContainer/ProductosContainer'

function Inicio() {
  return (   
    <>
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

      <section className="seccion">
        <h2>Recursos destacados</h2>

        <p>Descubrí algunos de nuestros servicios y recursos.</p>

        <ProductosContainer soloDestacados={true} />
      </section>
    </>
  )
}

export default Inicio