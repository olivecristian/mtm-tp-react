import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { FiUser, FiShield, FiLogOut } from 'react-icons/fi'

import { useAuth } from '../../context/AuthContext'
import { CartContext } from '../../context/CartContext'
import styles from './Perfil.module.css'

function Perfil() {
  const { user, logout, errorRol } = useAuth()
  const { vaciarCarrito } = useContext(CartContext)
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
    <section className="seccion">
      <div className={styles.perfil}>
        <div className={styles.encabezado}>
          <div className={styles.avatar}>
            <FiUser aria-hidden="true" />
          </div>

          <h2>Mi perfil</h2>

          <p>Información de tu cuenta</p>
        </div>

        <div className={styles.datos}>
          <div className={styles.campo}>
            <span>Correo electrónico</span>
            <strong>{user.email}</strong>
          </div>

          <div className={styles.campo}>
            <span>Rol</span>

            <strong className={styles.rol}>
              {user.rol === 'admin' ? (
                <>
                  <FiShield aria-hidden="true" />
                  Administrador
                </>
              ) : (
                <>
                  <FiUser aria-hidden="true" />
                  Usuario
                </>
              )}
            </strong>
          </div>
        </div>

        {errorRol && (
          <p className={styles.error} role="alert">
            {errorRol}
          </p>
        )}

        <button
          type="button"
          className={styles.boton}
          onClick={manejarLogout}
        >
          <FiLogOut aria-hidden="true" />
          Cerrar sesión
        </button>
      </div>
    </section>
  )
}

export default Perfil