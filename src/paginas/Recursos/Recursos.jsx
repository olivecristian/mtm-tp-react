import ProductosContainer from '../../componentes/ProductosContainer/ProductosContainer'

function Recursos() {
  return (
    <section className="seccion">
      <h2 className="tituloSeccion">
        Recursos para tu proceso
      </h2>

      <p className="descripcionSeccion">
        Guías, audios, talleres y herramientas creadas por profesionales.
      </p>

      <ProductosContainer />
    </section>
  )
}

export default Recursos