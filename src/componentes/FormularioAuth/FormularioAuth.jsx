import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import styles from './FormularioAuth.module.css'

function FormularioAuth({ registro = false }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const manejarEnvio = async (evento) => {
    evento.preventDefault()

    setError(null)
    setEnviando(true)

    try {
      if (registro) {
        await signup(email.trim(), password)
      } else {
        await login(email.trim(), password)
      }

      navigate('/', { replace: true })
    } catch (error) {
      console.error(error.code)

      setError(
        registro
          ? 'No se pudo crear la cuenta. Verificá los datos.'
          : 'No se pudo iniciar sesión. Verificá los datos.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className={styles.contenedor}>
      <form
        className={styles.formulario}
        onSubmit={manejarEnvio}
      >
        <h2>
          {registro ? 'Crear una cuenta' : 'Iniciar sesión'}
        </h2>

        <label htmlFor="email">Correo electrónico</label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Contraseña</label>

        <input
          id="password"
          type="password"
          autoComplete={
            registro ? 'new-password' : 'current-password'
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={enviando}>
          {enviando
            ? 'Procesando...'
            : registro
              ? 'Registrarme'
              : 'Ingresar'}
        </button>

        {registro ? (
          <p>
            ¿Ya tenés una cuenta?{' '}
            <Link to="/login">Iniciá sesión</Link>
          </p>
        ) : (
          <p>
            ¿Todavía no tenés una cuenta?{' '}
            <Link to="/registro">Registrate</Link>
          </p>
        )}
      </form>
    </section>
  )
}

export default FormularioAuth