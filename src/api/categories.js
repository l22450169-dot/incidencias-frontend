import axios from './axiosInstance'

export const getCategoriesRequest = (params) => axios.get('/categories', { params })

export const createCategoryRequest = (datos) => axios.post('/categories', datos)

export const updateCategoryRequest = (id, datos) => axios.put(`/categories/${id}`, datos)

export const setCategoryStatusRequest = (id, activo) =>
  axios.patch(`/categories/${id}/status`, { Activo: activo })

export const deleteCategoryRequest = (id) => axios.delete(`/categories/${id}`)