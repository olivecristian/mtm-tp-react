import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../../context/cart-context'
import styles from './Carrito.module.css'

function Carrito() {
  const {
    carrito,
    cantidadTotal,
    precioTotal,
    aumentarCantidad,
    disminuirCantidad,
    eliminarProducto,
    vaciarCarrito,
  } = useContext(CartContext)

  const navigate = useNavigate()

  const formatearPrecio = (precio) => {
    return precio.toLocaleString('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    })
  }

  const manejarVaciado = () => {
    if (window.confirm('¿Querés vaciar el carrito?')) {
      vaciarCarrito()
    }
  }

  const finalizarCompra = () => {
    alert('¡Gracias! Tu compra simulada se realizó correctamente.')
    vaciarCarrito()
    navigate('/')
  }

  if (carrito.length === 0) {
    return (
      <section className={styles.carritoVacio}>
        <h2>Tu carrito está vacío</h2>

        <p>Explorá nuestros recursos y servicios.</p>

        <Link
          to="/recursos"
          className={styles.botonPrincipal}
        >
          Ver recursos
        </Link>
      </section>
    )
  }

  return (
    <section className={styles.carrito}>
      <h2>Carrito de compras</h2>

      <p>Cantidad total: {cantidadTotal}</p>

      <div className={styles.lista}>
        {carrito.map((item) => (
          <article
            key={item.id}
            className={styles.producto}
          >
            <div className={styles.informacion}>
              <h3>{item.nombre}</h3>

              <p>
                Precio unitario: {formatearPrecio(item.precio)}
              </p>
            </div>

            <div className={styles.contador}>
              <button
                onClick={() => disminuirCantidad(item.id)}
                aria-label={`Disminuir cantidad de ${item.nombre}`}
              >
                -
              </button>

              <span>{item.cantidad}</span>

              <button
                onClick={() => aumentarCantidad(item)}
                disabled={item.cantidad >= item.stock}
                aria-label={`Aumentar cantidad de ${item.nombre}`}
              >
                +
              </button>
            </div>

            <div className={styles.subtotal}>
              <strong>
                {formatearPrecio(item.precio * item.cantidad)}
              </strong>

              <button
                className={styles.botonEliminar}
                onClick={() => eliminarProducto(item.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.resumen}>
        <h3>
          Total a pagar: {formatearPrecio(precioTotal)}
        </h3>

        <div className={styles.acciones}>
          <Link
            to="/recursos"
            className={styles.botonSecundario}
          >
            Seguir comprando
          </Link>

          <button
            className={styles.botonSecundario}
            onClick={manejarVaciado}
          >
            Vaciar carrito
          </button>

          <button
            className={styles.botonPrincipal}
            onClick={finalizarCompra}
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  )
}

export default Carrito
