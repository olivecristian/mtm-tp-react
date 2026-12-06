import { useEffect, useState } from 'react'
import { readProfesionales } from '../../services/profesionalesService'
import ListaProfesionales from '../ListaProfesionales/ListaProfesionales'
import SpinnerCarga from '../SpinnerCarga/SpinnerCarga'

function ProfesionalesContainer() {
  const [profesionales, setProfesionales] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    readProfesionales()
      .then((datos) => {
        if (activo) {
          setProfesionales(datos)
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
  }, [])

  if (cargando) {
    return <SpinnerCarga mensaje="Cargando profesionales..." />
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  if (profesionales.length === 0) {
    return <p>No hay profesionales para mostrar.</p>
  }

  return (
    <ListaProfesionales profesionales={profesionales} />
  )
}

export default ProfesionalesContainer