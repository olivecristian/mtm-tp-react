import { useEffect, useState } from 'react'

import {
  readProductos,
  readPaginaProductos,
} from '../../services/productosService'

import ListaProductos from '../ListaProductos/ListaProductos'
import SpinnerCarga from '../SpinnerCarga/SpinnerCarga'
import styles from './ProductosContainer.module.css'
import BotonPaginador from '../BotonPaginador/BotonPaginador'
import { FiSearch } from 'react-icons/fi'

const PRODUCTOS_POR_PAGINA = 4

// Normalizar texto para facilitar las búsquedas
const normalizarTexto = (texto) => {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

// Catálogo con paginación desde Firestore
function CatalogoPaginado() {
  const [productos, setProductos] = useState([])
  const [cursores, setCursores] = useState([null])
  const [ultimoVisible, setUltimoVisible] = useState(null)
  const [hayMas, setHayMas] = useState(false)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const pagina = cursores.length
  const cursor = cursores[pagina - 1]

  useEffect(() => {
    let activo = true

    readPaginaProductos(cursor, PRODUCTOS_POR_PAGINA)
      .then((datos) => {
        if (activo) {
          setProductos(datos.productos)
          setUltimoVisible(datos.ultimoVisible)
          setHayMas(datos.hayMas)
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
  }, [cursor])

  const siguientePagina = () => {
    if (cargando || !hayMas || !ultimoVisible) return

    setCargando(true)
    setError(null)

    setCursores((anteriores) => [
      ...anteriores,
      ultimoVisible,
    ])
  }

  const anteriorPagina = () => {
    if (cargando || pagina === 1) return

    setCargando(true)
    setError(null)

    setCursores((anteriores) =>
      anteriores.slice(0, -1)
    )
  }

  return (
    <>
      {cargando ? (
        <SpinnerCarga mensaje="Cargando productos..." />
      ) : error ? (
        <p role="alert">Error: {error}</p>
      ) : productos.length === 0 ? (
        <p>No hay productos para mostrar.</p>
      ) : (
        <ListaProductos productos={productos} />
      )}

      <nav
        className={styles.paginador}
        aria-label="Paginación de productos"
      >
        <BotonPaginador
          type="button"
          onClick={anteriorPagina}
          disabled={pagina === 1 || cargando}
        >
          Anterior
        </BotonPaginador>

        <span aria-live="polite">
          Página {pagina}
        </span>

        <BotonPaginador
          type="button"
          onClick={siguientePagina}
          disabled={!hayMas || cargando || Boolean(error)}
        >
          Siguiente
        </BotonPaginador>
      </nav>
    </>
  )
}

// Catálogo para búsquedas y productos destacados
function CatalogoCompleto({
  soloDestacados = false,
  busqueda = '',
  categoria = '',
}) {
  const [carga, setCarga] = useState({
    soloDestacados,
    productos: [],
    cargando: true,
    error: null,
  })

  useEffect(() => {
    let activo = true

    readProductos(soloDestacados)
      .then((datos) => {
        if (activo) {
          setCarga({
            soloDestacados,
            productos: datos,
            cargando: false,
            error: null,
          })
        }
      })
      .catch((error) => {
        if (activo) {
          setCarga({
            soloDestacados,
            productos: [],
            cargando: false,
            error: error.message,
          })
        }
      })

    return () => {
      activo = false
    }
  }, [soloDestacados])

  const cargaActual = carga.soloDestacados === soloDestacados
  const cargando = !cargaActual || carga.cargando
  const productos = cargaActual ? carga.productos : []
  const error = cargaActual ? carga.error : null

  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = normalizarTexto(
      producto.nombre
    ).includes(normalizarTexto(busqueda))

    const coincideCategoria =
      categoria === '' || producto.categoria === categoria

    return coincideNombre && coincideCategoria
  })

  if (cargando) {
    return <SpinnerCarga mensaje="Cargando productos..." />
  }

  if (error) {
    return <p role="alert">Error: {error}</p>
  }

  if (productosFiltrados.length === 0) {
    return <p>No se encontraron productos.</p>
  }

  return (
    <>
      {!soloDestacados && (
        <p className={styles.resultados} role="status">
          Resultados: {productosFiltrados.length}
        </p>
      )}

      <ListaProductos productos={productosFiltrados} />
    </>
  )
}

// Componente principal
function ProductosContainer({
  soloDestacados = false,
}) {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('')

  const hayFiltros =
    busqueda.trim() !== '' || categoria !== ''

  if (soloDestacados) {
    return <CatalogoCompleto soloDestacados />
  }

  const limpiarFiltros = () => {
    setBusqueda('')
    setCategoria('')
  }

  return (
    <div className={styles.catalogo}>
      <div className={styles.filtros}>
        <div className={styles.campo}>
          <label htmlFor="busqueda-productos">
            Buscar productos
          </label>

          <div className={styles.busquedaCampo}>
            <FiSearch
              className={styles.iconoBusqueda}
              aria-hidden="true"
            />

            <input
              id="busqueda-productos"
              type="search"
              placeholder="Ej.: ansiedad, mindfulness..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="categoria-productos">
            Categoría
          </label>

          <select
            id="categoria-productos"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            <option value="Sesiones">Sesiones</option>
            <option value="Recursos">Recursos</option>
            <option value="Talleres">Talleres</option>
          </select>
        </div>

        {hayFiltros && (
          <button
            className={styles.limpiar}
            onClick={limpiarFiltros}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {hayFiltros ? (
        <CatalogoCompleto
          busqueda={busqueda}
          categoria={categoria}
        />
      ) : (
        <CatalogoPaginado />
      )}
    </div>
  )
}

export default ProductosContainer