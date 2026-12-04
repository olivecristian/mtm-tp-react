import { Link } from 'react-router-dom'

function AccesoDenegado() {
  return (
    <section className="seccion">
      <h2>Acceso denegado</h2>

      <p>
        No tenés permisos para ingresar a esta sección.
      </p>

      <Link to="/">Volver al inicio</Link>
    </section>
  )
}

export default AccesoDenegado