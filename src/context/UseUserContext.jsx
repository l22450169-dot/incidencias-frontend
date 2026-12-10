import { createContext, useContext } from 'react'

export const UserContext = createContext(null)

export const useUsers = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUsers debe usarse dentro de un UsersProvider')
  }
  return context
}