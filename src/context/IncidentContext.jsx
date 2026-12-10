import { useEffect, useState } from 'react'
import { IncidentContext } from './UseIncidentContext'
import {
  createIncidentRequest,
  getMyIncidentsRequest,
  updateIncidentRequest,
  cancelIncidentRequest,
  getIncidentLogsRequest,
  getAssignedIncidentsRequest,
  completeIncidentRequest,
  getInboxRequest,
  assignIncidentRequest,
  approveIncidentRequest,
  getHistoryRequest,
} from '../api/incidents'
import { getEquipmentByCodeRequest } from '../api/equipment'
import { getUsersRequest } from '../api/users'
import { getCategoriesRequest } from '../api/categories'
import { mensajesDeError } from '../utils/errors'

export function IncidentsProvider({ children }) {
  const [myIncidents, setMyIncidents] = useState([])
  const [assignedIncidents, setAssignedIncidents] = useState([])
  const [inboxIncidents, setInboxIncidents] = useState([])
  const [historyIncidents, setHistoryIncidents] = useState([])
  const [errors, setErrors] = useState([])

  // Los errores del servidor se borran solos a los 5 segundos
  useEffect(() => {
    if (errors.length === 0) return
    const timer = setTimeout(() => setErrors([]), 5000)
    return () => clearTimeout(timer)
  }, [errors])

  // Devuelve el equipo activo con ese código, o null si no existe
  const buscarEquipo = async (codigo) => {
    try {
      const res = await getEquipmentByCodeRequest(codigo)
      return res.data
    } catch (error) {
      if (error.response?.status !== 404) setErrors(mensajesDeError(error))
      return null
    }
  }

  const getMyIncidents = async () => {
    try {
      const res = await getMyIncidentsRequest()
      setMyIncidents(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const getAssignedIncidents = async () => {
    try {
      const res = await getAssignedIncidentsRequest()
      setAssignedIncidents(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const getInbox = async () => {
    try {
      const res = await getInboxRequest()
      setInboxIncidents(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  // Reportes aprobados; solo se mandan al servidor los filtros que tienen valor
  const getHistory = async (filtros) => {
    try {
      const params = Object.fromEntries(
        Object.entries(filtros).filter(([, valor]) => valor !== '')
      )
      const res = await getHistoryRequest(params)
      setHistoryIncidents(res.data.Reportes)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  // Técnicos: solo los activos (para asignar) o todos (para los filtros del histórico)
  const getTechnicians = async (soloActivos = true) => {
    try {
      const res = await getUsersRequest({
        rol: 'Técnico',
        ...(soloActivos && { activo: true }),
      })
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return []
    }
  }

  // Categorías: las activas, o todas si se pide
  const getCategories = async (todas = false) => {
    try {
      const res = await getCategoriesRequest(todas ? { todas: true } : undefined)
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return []
    }
  }

  const createIncident = async (reporte) => {
    try {
      const res = await createIncidentRequest(reporte)
      setErrors([])
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const updateIncident = async (id, datos) => {
    try {
      const res = await updateIncidentRequest(id, datos)
      setErrors([])
      await getMyIncidents()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const cancelIncident = async (id) => {
    try {
      await cancelIncidentRequest(id)
      setErrors([])
      await getMyIncidents()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  const completeIncident = async (id, datos) => {
    try {
      const res = await completeIncidentRequest(id, datos)
      setErrors([])
      await getAssignedIncidents()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const assignIncident = async (id, idTecnico) => {
    try {
      const res = await assignIncidentRequest(id, idTecnico)
      setErrors([])
      await getInbox()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const approveIncident = async (id) => {
    try {
      const res = await approveIncidentRequest(id)
      setErrors([])
      await getInbox()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const getIncidentLogs = async (id) => {
    try {
      const res = await getIncidentLogsRequest(id)
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return []
    }
  }

  return (
    <IncidentContext.Provider
      value={{
        myIncidents,
        assignedIncidents,
        inboxIncidents,
        historyIncidents,
        errors,
        buscarEquipo,
        getMyIncidents,
        getAssignedIncidents,
        getInbox,
        getHistory,
        getTechnicians,
        getCategories,
        createIncident,
        updateIncident,
        cancelIncident,
        completeIncident,
        assignIncident,
        approveIncident,
        getIncidentLogs,
      }}
    >
      {children}
    </IncidentContext.Provider>
  )
}