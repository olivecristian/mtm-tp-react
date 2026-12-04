import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth'

import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

export const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth debe utilizarse dentro de AuthProvider'
    )
  }

  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorRol, setErrorRol] = useState(null)

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
  }

  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password)
  }

  const logout = () => {
    return signOut(auth)
  }

  useEffect(() => {
    let activo = true
    let consulta = 0

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        const consultaActual = ++consulta

        setLoading(true)
        setUser(null)
        setErrorRol(null)

        let usuario = null
        let errorPermisos = null

        try {
          if (currentUser) {
            const userRef = doc(
              db,
              'usuarios',
              currentUser.uid
            )

            const userSnap = await getDoc(userRef)

            const rol =
              userSnap.exists() &&
              userSnap.data().rol === 'admin'
                ? 'admin'
                : 'user'

            usuario = {
              uid: currentUser.uid,
              email: currentUser.email,
              rol,
            }
          }
        } catch (error) {
          console.error('Error al consultar el rol:', error)

          errorPermisos = 'No se pudieron verificar los permisos.'

          if (currentUser) {
            usuario = {
              uid: currentUser.uid,
              email: currentUser.email,
              rol: 'user',
            }
          }
        } finally {
          if (activo && consultaActual === consulta) {
            setUser(usuario)
            setErrorRol(errorPermisos)
            setLoading(false)
          }
        }
      }
    )

    return () => {
      activo = false
      unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        errorRol,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}