import { createContext, useContext } from 'react'

export const EquipmentContext = createContext(null)

export const useEquipment = () => {
  const context = useContext(EquipmentContext)
  if (!context) {
    throw new Error('useEquipment debe usarse dentro de un EquipmentProvider')
  }
  return context
}