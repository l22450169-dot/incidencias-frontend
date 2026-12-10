import { useEffect, useState } from 'react'
import { useIncidents } from '../context/UseIncidentContext'
import { PriorityBadge, StatusBadge } from './Badges'
import Timeline from './Timeline'
import { fechaLocal, fechaUTC } from '../utils/format'
import { pasosDelReporte } from '../utils/timeline'

const rotulo = 'text-xs font-medium uppercase tracking-wide text-slate-500'
const dato = 'mt-0.5 text-slate-900'

function IncidentDetail({ reporte, reportante, mostrarHoras = false, etiquetaLinea = 'Línea de tiempo' }) {
  const { getIncidentLogs } = useIncidents()
  const [bitacoras, setBitacoras] = useState(null)

  useEffect(() => {
    let activo = true
    getIncidentLogs(reporte.id).then((datos) => {
      if (activo) setBitacoras(datos)
    })
    return () => {
      activo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reporte.id])

  const categoria = reporte.Categoria
    ? `${reporte.Categoria.Nombre} (${reporte.Categoria.CodigoCategoria})`
    : '—'

  return (
    <div>
      <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <div>
          <p className={rotulo}>Equipo</p>
          <p className={dato}>{reporte.Equipo?.CodigoEquipo ?? '—'}</p>
        </div>
        <div>
          <p className={rotulo}>Categoría</p>
          <p className={dato}>{categoria}</p>
        </div>
        <div>
          <p className={rotulo}>Prioridad</p>
          <div className="mt-1">
            <PriorityBadge valor={reporte.Prioridad} />
          </div>
        </div>
        <div>
          <p className={rotulo}>Estado</p>
          <div className="mt-1">
            <StatusBadge valor={reporte.Estado} />
          </div>
        </div>
        <div>
          <p className={rotulo}>Reportado por</p>
          <p className={dato}>{reportante ?? reporte.Creador?.Nombre ?? '—'}</p>
        </div>
        <div>
          <p className={rotulo}>Técnico asignado</p>
          <p className={dato}>{reporte.Tecnico?.Nombre ?? 'Sin asignar'}</p>
        </div>
        <div>
          <p className={rotulo}>Fecha de creación</p>
          <p className={dato}>{fechaLocal(reporte.FechaCreacion)}</p>
        </div>
        <div>
          <p className={rotulo}>Fecha de aprobación</p>
          <p className={dato}>—</p>
        </div>
        {mostrarHoras && (
          <div>
            <p className={rotulo}>Horas totales</p>
            <p className={dato}>{reporte.HorasTotales ?? 0} h</p>
          </div>
        )}
      </div>

      <div className="mt-5">
        <p className={rotulo}>Título</p>
        <p className="mt-0.5 font-semibold text-slate-900">{reporte.Titulo}</p>
      </div>

      <div className="mt-4">
        <p className={rotulo}>Descripción</p>
        <p className={`${dato} whitespace-pre-line`}>{reporte.Descripcion}</p>
      </div>

      {bitacoras?.length > 0 && (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className={rotulo}>Acciones realizadas (solo lectura)</p>
          <div className="mt-2 space-y-3">
            {bitacoras.map((bitacora) => (
              <div key={bitacora.id}>
                <p className="font-semibold text-slate-900">
                  {bitacora.Tecnico?.Nombre} · {fechaUTC(bitacora.FechaDelTrabajo)} ·{' '}
                  {bitacora.HorasInvertidas} h
                </p>
                <p className="whitespace-pre-line text-slate-700">{bitacora.AccionesRealizadas}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5">
          <p className={`${rotulo} mb-2`}>{etiquetaLinea}</p>
        <Timeline pasos={pasosDelReporte(reporte, bitacoras ?? [])} />
      </div>
    </div>
  )
}

export default IncidentDetail