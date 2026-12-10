import { createContext, useContext } from 'react'

export const CategoryContext = createContext(null)

export const useCategories = () => {
  const context = useContext(CategoryContext)
  if (!context) {
    throw new Error('useCategories debe usarse dentro de un CategoriesProvider')
  }
  return context
}