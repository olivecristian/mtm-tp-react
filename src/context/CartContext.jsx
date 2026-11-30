import { createContext, useState } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([])

  const agregarProducto = (producto) => {
    if (
      !Number.isInteger(producto.cantidad) ||
      producto.cantidad <= 0 ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0
    ) {
      return
    }

    setCarrito((carritoAnterior) => {
      const productoExistente = carritoAnterior.find(
        (item) => item.id === producto.id
      )

      const cantidadActual = productoExistente
        ? productoExistente.cantidad
        : 0

      if (cantidadActual + producto.cantidad > producto.stock) {
        return carritoAnterior
      }

      if (productoExistente) {
        return carritoAnterior.map((item) =>
          item.id === producto.id
            ? {
                ...item,
                cantidad: item.cantidad + producto.cantidad,
              }
            : item
        )
      }

      return [...carritoAnterior, producto]
    })
  }

  const aumentarCantidad = (producto) => {
    agregarProducto({
      ...producto,
      cantidad: 1,
    })
  }

  const disminuirCantidad = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }

  const eliminarProducto = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior.filter((item) => item.id !== id)
    )
  }

  const vaciarCarrito = () => {
    setCarrito([])
  }

  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  const precioTotal = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  )

  const obtenerCantidad = (id) => {
    const productoExistente = carrito.find(
      (item) => item.id === id
    )

    return productoExistente
      ? productoExistente.cantidad
      : 0
  }

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        vaciarCarrito,
        obtenerCantidad,
        cantidadTotal,
        precioTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
