import { useEffect, useRef, useState } from 'react'
import {
  collection,
  addDoc,
  doc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore'

import { db } from '../../firebase/config'
import ModalConfirmacion from '../ModalConfirmacion/ModalConfirmacion'
import styles from './GestionCupones.module.css'

const cuponesRef = collection(db, 'cupones')

function GestionCupones() {
  const [cupones, setCupones] = useState([])
  const [codigo, setCodigo] = useState('')
  const [descuento, setDescuento] = useState('')
  const [cuponAEliminar, setCuponAEliminar] = useState(null)
  const eliminacionEnCurso = useRef(false)

  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [errorCarga, setErrorCarga] = useState(null)
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState('')

  // READ: escuchar los cambios en Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(
      cuponesRef,
      (respuesta) => {
        const datos = respuesta.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id,
        }))

        setCupones(datos)
        setCargando(false)
        setErrorCarga(null)
      },
      (error) => {
        setErrorCarga(error.message)
        setCargando(false)
      }
    )

    return () => unsubscribe()
  }, [])

  // CREATE: crear un cupón
  const manejarEnvio = async (evento) => {
    evento.preventDefault()

    if (guardando || cargando || errorCarga) return

    setError(null)
    setMensaje('')

    const codigoNormalizado = codigo.trim().toUpperCase()
    const porcentaje = Number(descuento)

    if (
      !codigoNormalizado ||
      descuento.trim() === '' ||
      !Number.isFinite(porcentaje) ||
      porcentaje <= 0 ||
      porcentaje > 100
    ) {
      setError('Ingresá un código y un descuento entre 0 y 100%.')
      return
    }

    const existe = cupones.some(
      (cupon) => cupon.codigo === codigoNormalizado
    )

    if (existe) {
      setError('Ya existe un cupón con ese código.')
      return
    }

    setGuardando(true)

    try {
      await addDoc(cuponesRef, {
        codigo: codigoNormalizado,
        descuento: porcentaje,
      })

      setCodigo('')
      setDescuento('')
      setMensaje('Cupón creado correctamente.')
    } catch (error) {
      setError(error.message)
    } finally {
      setGuardando(false)
    }
  }

  // DELETE: eliminar un cupón
  const manejarEliminar = (cupon) => {
    if (guardando || errorCarga) return
    setError(null)
    setMensaje('')
    setCuponAEliminar(cupon)
  }

  const confirmarEliminar = async () => {
    if (
      guardando ||
      eliminacionEnCurso.current ||
      !cuponAEliminar
    ) {
      return
    }

    setError(null)
    setMensaje('')
    setGuardando(true)
    eliminacionEnCurso.current = true

    try {
      await deleteDoc(doc(db, 'cupones', cuponAEliminar.id))

      setMensaje('Cupón eliminado correctamente.')
      setCuponAEliminar(null)
    } catch (error) {
      setError(error.message)
    } finally {
      eliminacionEnCurso.current = false
      setGuardando(false)
    }
  }

  if (cargando) {
    return <p>Cargando cupones...</p>
  }

  if (errorCarga) {
    return <p role="alert">Error: {errorCarga}</p>
  }

  return (
    <section className={styles.contenedor}>
      <h2>Gestión de cupones</h2>

      <p>
        Creá y administrá los cupones de descuento
        de la plataforma.
      </p>

      <form
        className={styles.formulario}
        onSubmit={manejarEnvio}
      >
        <h3>Nuevo cupón</h3>

        <label htmlFor="codigo">Código del cupón</label>

        <input
          id="codigo"
          type="text"
          placeholder="BIENVENIDA10"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          disabled={guardando}
          maxLength={50}
          required
        />

        <label htmlFor="descuento">
          Porcentaje de descuento
        </label>

        <input
          id="descuento"
          type="number"
          placeholder="10"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          min="0.01"
          max="100"
          step="0.01"
          disabled={guardando}
          required
        />

        <button
          className={styles.boton}
          type="submit"
          disabled={guardando}
        >
          {guardando ? 'Procesando...' : 'Crear cupón'}
        </button>

        {error && !cuponAEliminar && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {mensaje && (
          <p className={styles.mensaje} role="status">
            {mensaje}
          </p>
        )}
      </form>

      <div className={styles.lista}>
        <h3>Cupones existentes ({cupones.length})</h3>

        {cupones.length === 0 ? (
          <p>No hay cupones cargados.</p>
        ) : (
          cupones.map((cupon) => (
            <article
              key={cupon.id}
              className={styles.cupon}
            >
              <div>
                <h4>{cupon.codigo}</h4>
                <p>Descuento: {cupon.descuento}%</p>
              </div>

              <button
                className={styles.eliminar}
                onClick={() => manejarEliminar(cupon)}
                disabled={guardando}
              >
                Eliminar
              </button>
            </article>
          ))
        )}
      </div>

      <ModalConfirmacion
        abierto={Boolean(cuponAEliminar)}
        titulo="Confirmar eliminación"
        error={error}
        mensaje={
          cuponAEliminar
            ? `¿Querés eliminar el cupón "${cuponAEliminar.codigo}"? Esta acción no se puede deshacer.`
            : ''
        }
        onConfirmar={confirmarEliminar}
        onCancelar={() => setCuponAEliminar(null)}
        procesando={guardando}
        textoConfirmar="Eliminar cupón"
      />
    </section>
  )
}

export default GestionCupones