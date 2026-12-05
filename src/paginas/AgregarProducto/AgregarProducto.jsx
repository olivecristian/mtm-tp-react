import FormularioContainer from '../../componentes/FormularioContainer/FormularioContainer'

function AgregarProducto() {
  return (
    <section className="seccion">
      <h2>Gestión de productos</h2>

      <p>
        Agregá, editá y eliminá los productos
        y servicios de la plataforma.
      </p>

      <FormularioContainer />
    </section>
  )
}

export default AgregarProducto