import { useEffect, useState } from 'react'
import { EquipmentContext } from './UseEquipmentContext'
import {
  getEquipmentRequest,
  createEquipmentRequest,
  updateEquipmentRequest,
  setEquipmentStatusRequest,
  deleteEquipmentRequest,
} from '../api/equipment'
import { mensajesDeError } from '../utils/errors'

export function EquipmentProvider({ children }) {
  const [equipment, setEquipment] = useState([])
  const [errors, setErrors] = useState([])

  // Los errores del servidor se borran solos a los 5 segundos
  useEffect(() => {
    if (errors.length === 0) return
    const timer = setTimeout(() => setErrors([]), 5000)
    return () => clearTimeout(timer)
  }, [errors])

  const getEquipment = async () => {
    try {
      const res = await getEquipmentRequest({ todas: true })
      setEquipment(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const createEquipment = async (datos) => {
    try {
      const res = await createEquipmentRequest(datos)
      setErrors([])
      await getEquipment()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const updateEquipment = async (id, datos) => {
    try {
      const res = await updateEquipmentRequest(id, datos)
      setErrors([])
      await getEquipment()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const setEquipmentStatus = async (id, activo) => {
    try {
      await setEquipmentStatusRequest(id, activo)
      setErrors([])
      await getEquipment()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  const deleteEquipment = async (id) => {
    try {
      await deleteEquipmentRequest(id)
      setErrors([])
      await getEquipment()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  return (
    <EquipmentContext.Provider
      value={{
        equipment,
        errors,
        getEquipment,
        createEquipment,
        updateEquipment,
        setEquipmentStatus,
        deleteEquipment,
      }}
    >
      {children}
    </EquipmentContext.Provider>
  )
}