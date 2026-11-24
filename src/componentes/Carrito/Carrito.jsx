import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

function Carrito() {
  const {
    carrito,
    cantidadTotal,
    aumentarCantidad,
    disminuirCantidad,
    eliminarProducto,
  } = useContext(CartContext)

  return (
    <section>
      <h2>Carrito</h2>

      <p>Cantidad total: {cantidadTotal}</p>

      {carrito.map((item) => (
        <div key={item.id}>
          <h3>{item.nombre}</h3>
          <p>Precio: ${item.precio}</p>
          <p>Cantidad: {item.cantidad}</p>
          <div>
            <button onClick={() => disminuirCantidad(item.id)}>
                -
            </button>

            <span>{item.cantidad}</span>

            <button onClick={() => aumentarCantidad(item.id)}>
                +
            </button>
            </div>

            <button onClick={() => eliminarProducto(item.id)}>
            Eliminar
            </button>

        </div>
      ))
      }
    </section>
  )
}

export default Carrito