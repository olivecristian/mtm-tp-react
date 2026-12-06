import { useEffect, useRef, useState } from 'react'

import FormularioProducto from '../FormularioProducto/FormularioProducto'
import ListadoProductos from '../ListadoProductos/ListadoProductos'
import ModalConfirmacion from '../ModalConfirmacion/ModalConfirmacion'
import SpinnerCarga from '../SpinnerCarga/SpinnerCarga'

import {
  readProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../../services/productosService'

const estadoInicialForm = {
  id: '',
  nombre: '',
  precio: '',
  stock: '',
  imagen: '',
  tipo: '',
  categoria: '',
  descripcion: '',
  requiereTerapeuta: false,
  destacado: false,
}

function FormularioContainer() {
  const [productos, setProductos] = useState([])
  const [datosForm, setDatosForm] = useState(estadoInicialForm)
  const [productoAEditar, setProductoAEditar] = useState(null)
  const [productoAEliminar, setProductoAEliminar] = useState(null)
  const eliminacionEnCurso = useRef(false)

  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [errorCarga, setErrorCarga] = useState(null)
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState('')

  // Cargar productos desde Firestore
  useEffect(() => {
    let activo = true

    readProductos()
      .then((datos) => {
        if (activo) {
          setProductos(datos)
        }
      })
      .catch((error) => {
        if (activo) {
          setErrorCarga(error.message)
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
  }, [])

  // Actualizar los campos del formulario
  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target

    setDatosForm((anterior) => ({
      ...anterior,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Cargar un producto en el formulario para editarlo
  const manejarEditar = (producto) => {
    setProductoAEditar(producto)
    setError(null)
    setMensaje('')

    setDatosForm({
      id: producto.id,
      nombre: producto.nombre ?? '',
      precio: String(producto.precio ?? ''),
      stock: String(producto.stock ?? ''),
      imagen: producto.imagen ?? '',
      tipo: producto.tipo ?? '',
      categoria: producto.categoria ?? '',
      descripcion: producto.descripcion ?? '',
      requiereTerapeuta: producto.requiereTerapeuta ?? false,
      destacado: producto.destacado ?? false,
    })

    document
      .getElementById('formulario-producto')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  // Volver al modo creación
  const cancelarEdicion = () => {
    setProductoAEditar(null)
    setDatosForm(estadoInicialForm)
    setError(null)
  }

  // Crear o actualizar un producto
  const manejarEnvio = async (evento) => {
    evento.preventDefault()

    if (guardando) return

    setError(null)
    setMensaje('')

    const producto = {
      id: datosForm.id.trim(),
      nombre: datosForm.nombre.trim(),
      precio: Number(datosForm.precio),
      stock: Number(datosForm.stock),
      imagen: datosForm.imagen.trim(),
      tipo: datosForm.tipo,
      categoria: datosForm.categoria,
      descripcion: datosForm.descripcion.trim(),
      requiereTerapeuta: datosForm.requiereTerapeuta,
      destacado: datosForm.destacado,
    }

    // Validaciones
    if (
      !/^[a-zA-Z0-9_-]+$/.test(producto.id) ||
      !producto.nombre ||
      datosForm.precio.trim() === '' ||
      !Number.isFinite(producto.precio) ||
      producto.precio <= 0 ||
      datosForm.stock.trim() === '' ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0 ||
      !producto.imagen ||
      !producto.tipo ||
      !producto.categoria
    ) {
      setError('Verificá los datos ingresados.')
      return
    }

    setGuardando(true)

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto)

        setProductos((anterior) =>
          anterior.map((item) =>
            item.id === actualizado.id
              ? { ...item, ...actualizado }
              : item
          )
        )

        setMensaje('Producto actualizado correctamente.')
      } else {
        const creado = await crearProducto(producto)

        setProductos((anterior) => [
          ...anterior,
          creado,
        ])

        setMensaje('Producto creado correctamente.')
      }

      cancelarEdicion()
    } catch (error) {
      setError(error.message)
    } finally {
      setGuardando(false)
    }
  }

  // Eliminar un producto
  const manejarEliminar = (producto) => {
    if (guardando) return
    setError(null)
    setMensaje('')
    setProductoAEliminar(producto)
  }

  const confirmarEliminar = async () => {
    if (
      guardando ||
      eliminacionEnCurso.current ||
      !productoAEliminar
    ) {
      return
    }

    eliminacionEnCurso.current = true
    setGuardando(true)
    setError(null)
    setMensaje('')

    try {
      await eliminarProducto(productoAEliminar.id)

      setProductos((anterior) =>
        anterior.filter((producto) => producto.id !== productoAEliminar.id)
      )

      if (productoAEditar?.id === productoAEliminar.id) {
        cancelarEdicion()
      }

      setMensaje('Producto eliminado correctamente.')
      setProductoAEliminar(null)
    } catch (error) {
      setError(error.message)
    } finally {
      eliminacionEnCurso.current = false
      setGuardando(false)
    }
  }

  if (cargando) {
    return <SpinnerCarga mensaje="Cargando productos..." />
  }

  if (errorCarga) {
    return <p role="alert">Error: {errorCarga}</p>
  }

  return (
    <>
      {error && !productoAEliminar && (
        <p role="alert" style={{ color: '#a34d43' }}>
          {error}
        </p>
      )}

      {mensaje && (
        <p role="status" style={{ color: '#466653' }}>
          {mensaje}
        </p>
      )}

      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        modoEdicion={Boolean(productoAEditar)}
        cancelarEdicion={cancelarEdicion}
        guardando={guardando}
      />

      <ListadoProductos
        productos={productos}
        onEditar={manejarEditar}
        onEliminar={manejarEliminar}
        ocupado={guardando}
      />

      <ModalConfirmacion
        abierto={Boolean(productoAEliminar)}
        titulo="Confirmar eliminación"
        error={error}
        mensaje={
          productoAEliminar
            ? `¿Querés eliminar "${productoAEliminar.nombre}"? Esta acción no se puede deshacer.`
            : ''
        }
        onConfirmar={confirmarEliminar}
        onCancelar={() => {
          setProductoAEliminar(null)
          setError(null)
        }}
        procesando={guardando}
        textoConfirmar="Eliminar producto"
      />
    </>
  )
}

export default FormularioContainer