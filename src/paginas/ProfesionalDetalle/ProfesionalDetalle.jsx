import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { readProfesional } from '../../services/profesionalesService'
import SpinnerCarga from '../../componentes/SpinnerCarga/SpinnerCarga'
import styles from './ProfesionalDetalle.module.css'

function ProfesionalDetalle() {
  const { id } = useParams()

  const [consulta, setConsulta] = useState({
    id: null,
    profesional: null,
    error: null,
  })

  useEffect(() => {
    let activo = true

    readProfesional(id)
      .then((datos) => {
        if (activo) {
          setConsulta({ id, profesional: datos, error: null })
        }
      })
      .catch((error) => {
        if (activo) {
          setConsulta({
            id,
            profesional: null,
            error: error.message,
          })
        }
      })

    return () => {
      activo = false
    }
  }, [id])

  const consultaActual = consulta.id === id
  const cargando = !consultaActual
  const profesional = consultaActual ? consulta.profesional : null
  const error = consultaActual ? consulta.error : null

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