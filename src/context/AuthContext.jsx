import { useEffect, useState } from 'react'
import { AuthContext } from './UseAuthContext'
import { loginRequest, logoutRequest, verifyTokenRequest } from '../api/auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errors, setErrors] = useState([])

  const mensajesDeError = (error) => {
    const mensaje = error.response?.data?.message
    if (Array.isArray(mensaje)) return mensaje
    if (mensaje) return [String(mensaje)]
    return ['No se pudo conectar con el servidor']
  }

  const signIn = async (credenciales) => {
    try {
      const res = await loginRequest(credenciales)
      setUser(res.data)
      setIsAuthenticated(true)
      setErrors([])
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const logout = async () => {
    try {
      await logoutRequest()
    } finally {
      setUser(null)
      setIsAuthenticated(false)
    }
  }

  // Los errores del servidor se borran solos a los 5 segundos
  useEffect(() => {
    if (errors.length === 0) return
    const timer = setTimeout(() => setErrors([]), 5000)
    return () => clearTimeout(timer)
  }, [errors])

  // Al cargar la aplicación se comprueba si ya hay una sesión (cookie)
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await verifyTokenRequest()
        setUser(res.data)
        setIsAuthenticated(true)
      } catch {
        setUser(null)
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }
    checkLogin()
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isLoading, errors, signIn, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}