import styles from './FormularioProducto.module.css'

function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio
}) {
  return (
    <form
      className={styles.formulario}
      onSubmit={manejarEnvio}
    >
      <h3 className={styles.titulo}>
        Agregar producto o servicio
      </h3>

      <div className={styles.campo}>
        <label htmlFor="nombre">Nombre:</label>

        <input
          id="nombre"
          type="text"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor="precio">Precio:</label>

        <input
          id="precio"
          type="number"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor="stock">Stock:</label>

        <input
          id="stock"
          type="number"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor="descripcion">
          Descripción:
        </label>

        <textarea
          id="descripcion"
          name="descripcion"
          value={datosForm.descripcion}
          onChange={manejarCambio}
        />
      </div>

      <button
        className={styles.boton}
        type="submit"
      >
        Guardar producto
      </button>
    </form>
  )
}

export default FormularioProducto