import { fechaLocal, fechaUTC } from './format'

export const pasosDelReporte = (reporte, bitacoras = []) => {
  const pasos = [
    { color: 'bg-amber-400', titulo: 'Reporte creado', fecha: fechaLocal(reporte.FechaCreacion) },
  ]

  if (reporte.Estado === 'Cancelado') {
    pasos.push({ color: 'bg-slate-400', titulo: 'Reporte cancelado', fecha: '—' })
    return pasos
  }

  if (['En proceso', 'Completado', 'Aprobado'].includes(reporte.Estado)) {
    pasos.push({
      color: 'bg-blue-500',
      titulo: reporte.Tecnico ? `Asignado a ${reporte.Tecnico.Nombre}` : 'Asignado',
      fecha: '—',
    })
  }

  if (['Completado', 'Aprobado'].includes(reporte.Estado)) {
    const ultima = bitacoras.at(-1)
    pasos.push({
      color: 'bg-purple-500',
      titulo: 'Intervención completada',
      fecha: ultima ? fechaUTC(ultima.FechaDelTrabajo) : '—',
    })
  }

  if (reporte.Estado === 'Aprobado') {
    pasos.push({ color: 'bg-green-500', titulo: 'Reporte aprobado', fecha: '—' })
  }

  return pasos
}