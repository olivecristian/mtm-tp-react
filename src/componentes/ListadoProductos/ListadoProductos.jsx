import styles from './ListadoProductos.module.css'

function ListadoProductos({
  productos,
  onEditar,
  onEliminar,
  ocupado = false,
}) {
  if (productos.length === 0) {
    return <p>No hay productos cargados.</p>
  }

  return (
    <div className={styles.lista}>
      <h3>Productos existentes ({productos.length})</h3>

      {productos.map((producto) => (
        <article
          key={producto.id}
          className={styles.item}
        >
          <div className={styles.info}>
            <h4>{producto.nombre}</h4>

            <p>ID: {producto.id}</p>

            <p>
              Precio: ${producto.precio.toLocaleString('es-AR')}
            </p>

            <p>Stock: {producto.stock}</p>

            <p>
              Categoría: {producto.categoria || 'Sin categoría'}
            </p>

            <p>
              Destacado: {producto.destacado ? 'Sí' : 'No'}
            </p>
          </div>

          <div className={styles.acciones}>
            <button
              type="button"
              className={styles.editar}
              onClick={() => onEditar(producto)}
              disabled={ocupado}
            >
              Editar
            </button>

            <button
              type="button"
              className={styles.eliminar}
              onClick={() => onEliminar(producto.id)}
              disabled={ocupado}
            >
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ListadoProductos