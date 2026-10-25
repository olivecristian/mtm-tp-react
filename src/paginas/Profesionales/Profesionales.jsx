import ProfesionalesContainer from '../../componentes/ProfesionalesContainer/ProfesionalesContainer'

function Profesionales() {
  return (
    <section className="seccion">
      <h2 className="tituloSeccion">
        Encontrá un profesional
      </h2>

      <p className="descripcionSeccion">
        Conocé a los profesionales disponibles y encontrá con quién te gustaría comenzar.
      </p>

      <ProfesionalesContainer />
    </section>
  )
}

export default Profesionales