import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'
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
    const controller = new AbortController()

    setCargando(true)
    setError(null)

    fetch('/data/productos.json', {
      signal: controller.signal,
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los productos')
        }

        return respuesta.json()
      })
      .then((datos) => {
        const productoEncontrado = datos.find(
          (producto) => producto.id === Number(id)
        )

        if (!productoEncontrado) {
          throw new Error('No se encontró el producto')
        }

        setProducto(productoEncontrado)
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false)
        }
      })

    return () => controller.abort()
  }, [id])

  if (cargando) {
    return <p>Cargando producto...</p>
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
          >
            -
          </button>

          <span>{cantidad}</span>

          <button
            onClick={() => aumentarCantidad(producto)}
            disabled={cantidad >= producto.stock}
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
