import axios from './axiosInstance'

export const getEquipmentByCodeRequest = (codigo) =>
  axios.get(`/equipment/${encodeURIComponent(codigo)}`)

export const getEquipmentRequest = (params) => axios.get('/equipment', { params })

export const createEquipmentRequest = (datos) => axios.post('/equipment', datos)

export const updateEquipmentRequest = (id, datos) => axios.put(`/equipment/${id}`, datos)

export const setEquipmentStatusRequest = (id, activo) =>
  axios.patch(`/equipment/${id}/status`, { Activo: activo })

export const deleteEquipmentRequest = (id) => axios.delete(`/equipment/${id}`)