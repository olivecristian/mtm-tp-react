import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { readProfesional } from '../../services/profesionalesService'
import SpinnerCarga from '../../componentes/SpinnerCarga/SpinnerCarga'
import styles from './ProfesionalDetalle.module.css'

function ProfesionalDetalle() {
  const { id } = useParams()

  const [profesional, setProfesional] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    setCargando(true)
    setError(null)
    setProfesional(null)

    readProfesional(id)
      .then((datos) => {
        if (activo) {
          setProfesional(datos)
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
  }, [id])

  if (cargando) {
    return <SpinnerCarga mensaje="Cargando profesional..." />
  }

  if (error || !profesional) {
    return (
      <p>Error: {error || 'No se encontró el profesional'}</p>
    )
  }


  return (
    <section className={styles.detalle}>
      <img
        className={styles.imagen}
        src={profesional.foto}
        alt={profesional.nombre}
      />

      <div className={styles.info}>
        <h2 className={styles.nombre}>
          {profesional.nombre}
        </h2>

        <p className={styles.orientacion}>
          {profesional.orientacion}
        </p>

        <p className={styles.descripcion}>
          {profesional.descripcionCorta}
        </p>

        <div className={styles.grupo}>
          <h3>Especialidades</h3>
          <p>{profesional.especialidades.join(' · ')}</p>
        </div>

        <div className={styles.grupo}>
          <h3>Modalidades</h3>
          <p>{profesional.modalidades.join(' · ')}</p>
        </div>
      </div>
    </section>
  )
}

export default ProfesionalDetalle