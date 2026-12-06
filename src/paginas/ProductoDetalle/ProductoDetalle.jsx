import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'
import { readProducto } from '../../services/productosService'
import SpinnerCarga from '../../componentes/SpinnerCarga/SpinnerCarga'
import styles from './ProductoDetalle.module.css'

function ProductoDetalle() {
  const { id } = useParams()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const {
    obtenerCantidad,
    aumentarCantidad,
    disminuirCantidad,
  } = useContext(CartContext)

  useEffect(() => {
    let activo = true

    setCargando(true)
    setError(null)
    setProducto(null)

    readProducto(id)
      .then((datos) => {
        if (activo) {
          setProducto(datos)
        }
      })
      .catch((error) => {
        if (activo) {
          setError(error.message)
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false)
        }
      })

    return () => {
      activo = false
    }
  }, [id])

  if (cargando) {
    return <SpinnerCarga mensaje="Cargando producto..." />
  }

  if (error || !producto) {
    return <p>Error: {error || 'No se encontró el producto'}</p>
  }

  const cantidad = obtenerCantidad(producto.id)

  return (
    <section className={styles.detalle}>
      <div className={styles.imagenContenedor}>
        <img
          className={styles.imagen}
          src={producto.imagen}
          alt={producto.nombre}
        />
      </div>

      <div className={styles.info}>
        <h2 className={styles.titulo}>
          {producto.nombre}
        </h2>

        <p className={styles.precio}>
          ${producto.precio}
        </p>

        <p className={styles.descripcion}>
          {producto.descripcion}
        </p>

        <p className={styles.stock}>
          Stock disponible: {producto.stock}
        </p>

        <div className={styles.contador}>
          <button
            onClick={() => disminuirCantidad(producto.id)}
            disabled={cantidad === 0}
            aria-label="Disminuir cantidad"
          >
            -
          </button>

          <span>{cantidad}</span>

          <button
            onClick={() => aumentarCantidad(producto)}
            disabled={cantidad >= producto.stock}
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>

        <Link
          to="/carrito"
          className={styles.botonComprar}
        >
          Ir al carrito
        </Link>
      </div>
    </section>
  )
}

export default ProductoDetalle

