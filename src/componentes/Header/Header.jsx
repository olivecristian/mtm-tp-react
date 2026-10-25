import { Link } from 'react-router-dom'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <h1>My Therapy Moment</h1>

      <p className={styles.subtitulo}>
        Encontrá un profesional y comenzá tu proceso de una manera más flexible.
      </p>

      <nav className={styles.nav}>
        <Link to="/">Inicio</Link>
        <Link to="/profesionales">Profesionales</Link>
        <Link to="/recursos">Recursos</Link>
        <Link to="/agregar-producto">Agregar producto</Link>
      </nav>
    </header>
  )
}

export default Header