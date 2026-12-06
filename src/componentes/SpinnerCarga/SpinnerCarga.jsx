import styles from './SpinnerCarga.module.css'

function SpinnerCarga({ mensaje = 'Cargando...' }) {
  return (
    <div className={styles.estado} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{mensaje}</span>
    </div>
  )
}

export default SpinnerCarga
