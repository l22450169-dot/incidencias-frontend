import axios from './axiosInstance'

export const createIncidentRequest = (reporte) => axios.post('/incidents', reporte)

export const getMyIncidentsRequest = () => axios.get('/incidents/mine')

export const updateIncidentRequest = (id, datos) => axios.put(`/incidents/${id}`, datos)

export const cancelIncidentRequest = (id) => axios.patch(`/incidents/${id}/cancel`)

export const getIncidentLogsRequest = (id) => axios.get(`/incidents/${id}/logs`)

export const getAssignedIncidentsRequest = () => axios.get('/incidents/assigned')

export const completeIncidentRequest = (id, datos) =>
  axios.patch(`/incidents/${id}/complete`, datos)

export const getInboxRequest = () => axios.get('/incidents')

export const assignIncidentRequest = (id, idTecnico) =>
  axios.patch(`/incidents/${id}/assign`, { Id_Tecnico: idTecnico })

export const approveIncidentRequest = (id) => axios.patch(`/incidents/${id}/approve`)

export const getHistoryRequest = (params) => axios.get('/incidents/history', { params })