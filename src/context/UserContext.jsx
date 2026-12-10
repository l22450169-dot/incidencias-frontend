import { useEffect, useState } from 'react'
import { UserContext } from './UseUserContext'
import {
  getUsersRequest,
  createUserRequest,
  updateUserRequest,
  setUserPasswordRequest,
  setUserStatusRequest,
  deleteUserRequest,
} from '../api/users'
import { mensajesDeError } from '../utils/errors'

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([])
  const [errors, setErrors] = useState([])

  // Los errores del servidor se borran solos a los 5 segundos
  useEffect(() => {
    if (errors.length === 0) return
    const timer = setTimeout(() => setErrors([]), 5000)
    return () => clearTimeout(timer)
  }, [errors])

  const getUsers = async () => {
    try {
      const res = await getUsersRequest()
      setUsers(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const createUser = async (datos) => {
    try {
      const res = await createUserRequest(datos)
      setErrors([])
      await getUsers()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const updateUser = async (id, datos) => {
    try {
      const res = await updateUserRequest(id, datos)
      setErrors([])
      await getUsers()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const setUserPassword = async (id, password) => {
    try {
      await setUserPasswordRequest(id, password)
      setErrors([])
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  const setUserStatus = async (id, activo) => {
    try {
      await setUserStatusRequest(id, activo)
      setErrors([])
      await getUsers()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  const deleteUser = async (id) => {
    try {
      await deleteUserRequest(id)
      setErrors([])
      await getUsers()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  return (
    <UserContext.Provider
      value={{
        users,
        errors,
        getUsers,
        createUser,
        updateUser,
        setUserPassword,
        setUserStatus,
        deleteUser,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}