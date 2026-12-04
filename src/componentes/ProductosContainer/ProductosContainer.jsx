import { useEffect, useState } from 'react'
import { readProductos } from '../../services/productosService'
import ListaProductos from '../ListaProductos/ListaProductos'

function ProductosContainer({ soloDestacados = false }) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    setCargando(true)
    setError(null)

    readProductos(soloDestacados)
      .then((datos) => {
        if (activo) {
          setProductos(datos)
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
  }, [soloDestacados])

  if (cargando) {
    return <p>Cargando productos...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  if (productos.length === 0) {
    return <p>No hay productos para mostrar.</p>
  }

  return (
    <ListaProductos productos={productos} />
  )
}

export default ProductosContainer
