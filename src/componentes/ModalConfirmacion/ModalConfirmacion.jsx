import { useEffect, useId, useRef } from 'react'
import styles from './ModalConfirmacion.module.css'

function ModalConfirmacion({
  abierto,
  titulo,
  mensaje,
  error,
  onConfirmar,
  onCancelar,
  procesando = false,
  textoConfirmar = 'Confirmar',
}) {
  const dialogRef = useRef(null)
  const id = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (abierto && !dialog.open) {
      dialog.showModal()
    } else if (!abierto && dialog.open) {
      dialog.close()
    }
  }, [abierto])

  const manejarCancelacion = (evento) => {
    evento.preventDefault()
    if (!procesando) onCancelar()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={`modal-titulo-${id}`}
      aria-describedby={`modal-mensaje-${id}`}
      aria-busy={procesando}
      onCancel={manejarCancelacion}
    >
      <h2 id={`modal-titulo-${id}`} className={styles.titulo}>
        {titulo}
      </h2>
      <p id={`modal-mensaje-${id}`} className={styles.mensaje}>
        {mensaje}
      </p>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.acciones}>
        <button
          type="button"
          className={styles.cancelar}
          onClick={onCancelar}
          disabled={procesando}
          autoFocus
        >
          Cancelar
        </button>
        <button
          type="button"
          className={styles.confirmar}
          onClick={onConfirmar}
          disabled={procesando}
        >
          {procesando ? 'Procesando...' : textoConfirmar}
        </button>
      </div>
    </dialog>
  )
}

export default ModalConfirmacion
