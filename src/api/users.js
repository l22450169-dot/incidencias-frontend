import axios from './axiosInstance'

export const getUsersRequest = (params) => axios.get('/users', { params })

export const createUserRequest = (datos) => axios.post('/users', datos)

export const updateUserRequest = (id, datos) => axios.put(`/users/${id}`, datos)

export const setUserPasswordRequest = (id, password) =>
  axios.patch(`/users/${id}/password`, { Password: password })

export const setUserStatusRequest = (id, activo) =>
  axios.patch(`/users/${id}/status`, { Activo: activo })

export const deleteUserRequest = (id) => axios.delete(`/users/${id}`)