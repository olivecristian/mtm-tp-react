import { Link } from 'react-router-dom'
import { FiUsers, FiBookOpen } from 'react-icons/fi'
import ProductosContainer from '../../componentes/ProductosContainer/ProductosContainer'
import styles from './Inicio.module.css'

function Inicio() {
  return (
    <>
      <section className="seccion">
        <div className={styles.presentacion}>
          <h2 className={styles.titulo}>
            Un espacio para acompañar tu proceso
          </h2>

          <p className={styles.descripcion}>
            Encontrá profesionales, explorá recursos y accedé
            a propuestas pensadas para acompañarte de una
            manera más flexible.
          </p>

          <div className={styles.acciones}>
            <Link
              to="/profesionales"
              className={styles.botonPrincipal}
            >
              <FiUsers aria-hidden="true" />
              Ver profesionales
            </Link>

            <Link
              to="/recursos"
              className={styles.botonSecundario}
            >
              <FiBookOpen aria-hidden="true" />
              Explorar recursos
            </Link>
          </div>
        </div>
      </section>

      <section className="seccion">
        <h2 className="tituloSeccion">
          Recursos destacados
        </h2>

        <p className="descripcionSeccion">
          Descubrí algunos de nuestros servicios y recursos.
        </p>

        <ProductosContainer soloDestacados />
      </section>
    </>
  )
}

export default Inicio