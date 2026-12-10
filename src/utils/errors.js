export const mensajesDeError = (error) => {
  const mensaje = error.response?.data?.message
  if (Array.isArray(mensaje)) return mensaje
  if (mensaje) return [String(mensaje)]
  return ['No se pudo conectar con el servidor']
}