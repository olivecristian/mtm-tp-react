import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { useAuth } from '../../context/AuthContext'
import { CartContext } from '../../context/CartContext'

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
      <h2>Mi perfil</h2>

      <p>Correo electrónico: {user.email}</p>

      <p>
        Rol: {user.rol === 'admin'
          ? 'Administrador'
          : 'Usuario'}
      </p>

      {errorRol && <p role="alert">{errorRol}</p>}

      <button onClick={manejarLogout}>
        Cerrar sesión
      </button>
    </section>
  )
}

export default Perfil