import { createContext, useState } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([])

  const agregarProducto = (producto) => {
    const productoExistente = carrito.find(
      (item) => item.id === producto.id
    )

    if (productoExistente) {
      const carritoActualizado = carrito.map((item) =>
        item.id === producto.id
          ? {
              ...item,
              cantidad: item.cantidad + producto.cantidad,
            }
          : item
      )

      setCarrito(carritoActualizado)
    } else {
      setCarrito([...carrito, producto])
    }
  }

  const aumentarCantidad = (id) => {
    const carritoActualizado = carrito.map((item) =>
      item.id === id
        ? { ...item, cantidad: item.cantidad + 1 }
        : item
    )

    setCarrito(carritoActualizado)
  }

  const disminuirCantidad = (id) => {
    const carritoActualizado = carrito.map((item) =>
      item.id === id && item.cantidad > 1
        ? { ...item, cantidad: item.cantidad - 1 }
        : item
    )

    setCarrito(carritoActualizado)
  }

  const eliminarProducto = (id) => {
    const carritoActualizado = carrito.filter(
      (item) => item.id !== id
    )

    setCarrito(carritoActualizado)
  }

  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        cantidadTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}