import styles from './TarjetaProducto.module.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

function TarjetaProducto({
  id,
  imagen,
  nombre,
  precio,
  stock,
  tipo,
  descripcion,
  requiereTerapeuta
}) {
  const {
    obtenerCantidad,
    aumentarCantidad,
    disminuirCantidad,
  } = useContext(CartContext)

  const producto = {
    id,
    nombre,
    precio,
    stock,
  }

  const cantidad = obtenerCantidad(id)

  return (
    <article className={styles.tarjeta}>
      <img
        className={styles.imagen}
        src={imagen}
        alt={nombre}
      />

      <h3 className={styles.nombre}>{nombre}</h3>

      <p className={styles.precio}>${precio}</p>

      <div className={styles.filaSuperior}>
        <div className={styles.contador}>
          <button
            onClick={() => disminuirCantidad(id)}
            disabled={cantidad === 0}
            aria-label="Disminuir cantidad"
          >
            -
          </button>

          <span>{cantidad}</span>

          <button
            onClick={() => aumentarCantidad(producto)}
            disabled={cantidad >= stock}
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>

        <Link
          to={`/producto/${id}`}
          className={styles.botonDetalle}
        >
          Ver detalle
        </Link>
      </div>

      <Link
        to="/carrito"
        className={styles.botonComprar}
      >
        Ir al carrito
      </Link>
    </article>
  )
}

export default TarjetaProducto
