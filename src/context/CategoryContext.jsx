import { useEffect, useState } from 'react'
import { CategoryContext } from './UseCategoryContext'
import {
  getCategoriesRequest,
  createCategoryRequest,
  updateCategoryRequest,
  setCategoryStatusRequest,
  deleteCategoryRequest,
} from '../api/categories'
import { mensajesDeError } from '../utils/errors'

export function CategoriesProvider({ children }) {
  const [categories, setCategories] = useState([])
  const [errors, setErrors] = useState([])

  // Los errores del servidor se borran solos a los 5 segundos
  useEffect(() => {
    if (errors.length === 0) return
    const timer = setTimeout(() => setErrors([]), 5000)
    return () => clearTimeout(timer)
  }, [errors])

  const getCategories = async () => {
    try {
      const res = await getCategoriesRequest({ todas: true })
      setCategories(res.data)
    } catch (error) {
      setErrors(mensajesDeError(error))
    }
  }

  const createCategory = async (datos) => {
    try {
      const res = await createCategoryRequest(datos)
      setErrors([])
      await getCategories()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const updateCategory = async (id, datos) => {
    try {
      const res = await updateCategoryRequest(id, datos)
      setErrors([])
      await getCategories()
      return res.data
    } catch (error) {
      setErrors(mensajesDeError(error))
      return null
    }
  }

  const setCategoryStatus = async (id, activo) => {
    try {
      await setCategoryStatusRequest(id, activo)
      setErrors([])
      await getCategories()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  const deleteCategory = async (id) => {
    try {
      await deleteCategoryRequest(id)
      setErrors([])
      await getCategories()
      return true
    } catch (error) {
      setErrors(mensajesDeError(error))
      return false
    }
  }

  return (
    <CategoryContext.Provider
      value={{
        categories,
        errors,
        getCategories,
        createCategory,
        updateCategory,
        setCategoryStatus,
        deleteCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  )
}