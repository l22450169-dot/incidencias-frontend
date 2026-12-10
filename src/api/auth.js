import axios from './axiosInstance'

export const loginRequest = (credenciales) => axios.post('/auth/login', credenciales)

export const logoutRequest = () => axios.post('/auth/logout')

export const verifyTokenRequest = () => axios.get('/auth/me')
