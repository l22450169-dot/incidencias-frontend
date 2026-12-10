import { createContext, useContext } from 'react'

export const IncidentContext = createContext(null)

export const useIncidents = () => {
  const context = useContext(IncidentContext)
  if (!context) {
    throw new Error('useIncidents debe usarse dentro de un IncidentsProvider')
  }
  return context
}