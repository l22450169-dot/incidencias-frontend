export const folio = (id) => `INC-${String(id).slice(-6).toUpperCase()}`

const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' }

// Fecha con hora (por ejemplo, la creación del reporte): se muestra en la hora local
export const fechaLocal = (valor) =>
  valor ? new Date(valor).toLocaleDateString('es-MX', opciones) : '—'

// Fecha de un día completo (por ejemplo, la fecha del trabajo): se muestra tal cual se guardó
export const fechaUTC = (valor) =>
  valor ? new Date(valor).toLocaleDateString('es-MX', { ...opciones, timeZone: 'UTC' }) : '—'

// Fecha de hoy en hora local, con el formato AAAA-MM-DD de los campos de fecha
export const hoyISO = () => {
  const ahora = new Date()
  ahora.setMinutes(ahora.getMinutes() - ahora.getTimezoneOffset())
  return ahora.toISOString().slice(0, 10)
}