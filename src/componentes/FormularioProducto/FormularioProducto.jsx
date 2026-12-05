import styles from './FormularioProducto.module.css'

function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  cancelarEdicion,
  guardando = false,
}) {
  return (
    <form
      id="formulario-producto"
      className={styles.formulario}
      onSubmit={manejarEnvio}
    >
      <h3 className={styles.titulo}>
        {modoEdicion
          ? 'Editar producto o servicio'
          : 'Agregar producto o servicio'}
      </h3>

      <fieldset disabled={guardando}>
        <div className={styles.campo}>
          <label htmlFor="id">ID:</label>

          <input
            id="id"
            name="id"
            type="text"
            value={datosForm.id}
            onChange={manejarCambio}
            disabled={modoEdicion}
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="nombre">Nombre:</label>

          <input
            id="nombre"
            name="nombre"
            type="text"
            value={datosForm.nombre}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="precio">Precio:</label>

          <input
            id="precio"
            name="precio"
            type="number"
            value={datosForm.precio}
            onChange={manejarCambio}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="stock">Stock:</label>

          <input
            id="stock"
            name="stock"
            type="number"
            value={datosForm.stock}
            onChange={manejarCambio}
            min="0"
            step="1"
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="imagen">Ruta o URL de imagen:</label>

          <input
            id="imagen"
            name="imagen"
            type="text"
            placeholder="/images/producto.png"
            value={datosForm.imagen}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="tipo">Tipo:</label>

          <select
            id="tipo"
            name="tipo"
            value={datosForm.tipo}
            onChange={manejarCambio}
            required
          >
            <option value="">Seleccionar tipo</option>
            <option value="servicio">Servicio</option>
            <option value="recurso">Recurso</option>
            <option value="taller">Taller</option>
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="categoria">Categoría:</label>

          <select
            id="categoria"
            name="categoria"
            value={datosForm.categoria}
            onChange={manejarCambio}
            required
          >
            <option value="">Seleccionar categoría</option>
            <option value="Sesiones">Sesiones</option>
            <option value="Recursos">Recursos</option>
            <option value="Talleres">Talleres</option>
          </select>
        </div>

        <div className={styles.campo}>
          <label htmlFor="descripcion">Descripción:</label>

          <textarea
            id="descripcion"
            name="descripcion"
            value={datosForm.descripcion}
            onChange={manejarCambio}
          />
        </div>

        <label className={styles.checkbox}>
          <input
            name="requiereTerapeuta"
            type="checkbox"
            checked={datosForm.requiereTerapeuta}
            onChange={manejarCambio}
          />

          Requiere terapeuta
        </label>

        <label className={styles.checkbox}>
          <input
            name="destacado"
            type="checkbox"
            checked={datosForm.destacado}
            onChange={manejarCambio}
          />

          Mostrar como destacado en Inicio
        </label>

        <button
          className={styles.boton}
          type="submit"
          disabled={guardando}
        >
          {guardando
            ? 'Guardando...'
            : modoEdicion
              ? 'Actualizar producto'
              : 'Guardar producto'}
        </button>

        {modoEdicion && (
          <button
            className={styles.botonCancelar}
            type="button"
            onClick={cancelarEdicion}
          >
            Cancelar edición
          </button>
        )}
      </fieldset>
    </form>
  )
}

export default FormularioProducto