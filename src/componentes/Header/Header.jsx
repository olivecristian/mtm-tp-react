import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import styles from './Header.module.css'

function Header() {
  const { cantidadTotal, vaciarCarrito } =
    useContext(CartContext)

  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  const manejarLogout = async () => {
    try {
      await logout()
      vaciarCarrito()
      navigate('/')
    } catch (error) {
      alert('No se pudo cerrar sesión.')
    }
  }

  return (
    <header className={styles.header}>
      <h1>My Therapy Moment</h1>

      <p className={styles.subtitulo}>
        Encontrá un profesional y comenzá tu proceso
        de una manera más flexible.
      </p>

      <nav className={styles.nav}>
        <Link to="/">Inicio</Link>

        <Link to="/profesionales">
          Profesionales
        </Link>

        <Link to="/recursos">Recursos</Link>

        {user?.rol === 'admin' && (
          <>
            <Link to="/gestion">
              Gestión
            </Link>

            <Link to="/admin/cupones">
              Cupones
            </Link>
          </>
        )}

        <Link to="/carrito">
          Carrito: {cantidadTotal}
        </Link>

        {!loading && (
          user ? (
            <>
              <Link to="/perfil">Mi perfil</Link>

              <button
                className={styles.botonSesion}
                onClick={manejarLogout}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login">Iniciar sesión</Link>
          )
        )}
      </nav>
    </header>
  )
}

export default Header