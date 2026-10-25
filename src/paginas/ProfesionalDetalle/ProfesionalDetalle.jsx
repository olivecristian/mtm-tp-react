import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import styles from './ProfesionalDetalle.module.css'

function ProfesionalDetalle() {
  const { id } = useParams()

  const [profesional, setProfesional] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data/profesionales.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los profesionales')
        }

        return respuesta.json()
      })
      .then((datos) => {
        const profesionalEncontrado = datos.find(
          (profesional) => profesional.id === Number(id)
        )

        if (!profesionalEncontrado) {
          throw new Error('No se encontró el profesional')
        }

        setProfesional(profesionalEncontrado)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setCargando(false)
      })
  }, [id])

  if (cargando) {
    return <p>Cargando profesional...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <section className={styles.detalle}>
      <div className={styles.imagenContenedor}>
        <img
          className={styles.imagen}
          src={profesional.foto}
          alt={profesional.nombre}
        />
      </div>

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

        <div className={styles.bloque}>
          <h3>Especialidades</h3>

          <p>
            {profesional.especialidades.join(' · ')}
          </p>
        </div>

        <div className={styles.bloque}>
          <h3>Modalidades</h3>

          <p>
            {profesional.modalidades.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProfesionalDetalle