import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useIncidents } from '../context/UseIncidentContext'
import { PriorityBadge } from './Badges'
import { completeIncidentSchema } from '../schemas/incidentSchema'
import { fechaUTC, hoyISO } from '../utils/format'

const rotulo = 'text-xs font-medium uppercase tracking-wide text-slate-500'
const dato = 'mt-0.5 text-slate-900'
const etiqueta = 'mb-1.5 block text-sm font-semibold text-slate-800'
const campo =
  'w-full rounded-lg border px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const textoError = 'mt-1 text-sm text-red-600'

function AtencionPanel({ reporte, puedeCompletar, onCompletado }) {
  const { getIncidentLogs, completeIncident, errors: serverErrors } = useIncidents()
  const [bitacoras, setBitacoras] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(completeIncidentSchema),
    defaultValues: { AccionesRealizadas: '', HorasInvertidas: 0.25, FechaDelTrabajo: hoyISO() },
  })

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

  const completar = handleSubmit(async (values) => {
    const completado = await completeIncident(reporte.id, values)
    if (completado) onCompletado()
  })

  const categoria = reporte.Categoria
    ? `${reporte.Categoria.Nombre} · ${reporte.Categoria.NivelRiesgo}`
    : '—'

  return (
    <div>
      <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <div>
          <p className={rotulo}>Equipo</p>
          <p className="mt-0.5 font-semibold text-slate-900">{reporte.Equipo?.CodigoEquipo ?? '—'}</p>
        </div>
        <div>
          <p className={rotulo}>Categoría / Riesgo</p>
          <p className={dato}>{categoria}</p>
        </div>
        <div>
          <p className={rotulo}>Reportante</p>
          <p className={dato}>{reporte.Creador?.Nombre ?? '—'}</p>
        </div>
        <div>
          <p className={rotulo}>Prioridad</p>
          <div className="mt-1">
            <PriorityBadge valor={reporte.Prioridad} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className={rotulo}>Título</p>
        <p className="mt-0.5 font-semibold text-slate-900">{reporte.Titulo}</p>
      </div>

      <div className="mt-4">
        <p className={rotulo}>Descripción</p>
        <p className={`${dato} whitespace-pre-line`}>{reporte.Descripcion}</p>
      </div>

      {puedeCompletar && (
        <form onSubmit={completar} noValidate className="mt-6 border-t border-slate-200 pt-5">
          <h3 className="text-lg font-semibold text-slate-900">Solución</h3>

          {serverErrors.length > 0 && (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {serverErrors.map((mensaje, i) => (
                <p key={i}>{mensaje}</p>
              ))}
            </div>
          )}

          <label htmlFor="AccionesRealizadas" className={`${etiqueta} mt-4`}>
            Acciones correctivas / comentarios
          </label>
          <textarea
            id="AccionesRealizadas"
            rows={7}
            className={`${campo} ${errors.AccionesRealizadas ? 'border-red-400' : 'border-slate-300'}`}
            {...register('AccionesRealizadas')}
          />
          {errors.AccionesRealizadas && (
            <p className={textoError}>{errors.AccionesRealizadas.message}</p>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="HorasInvertidas" className={etiqueta}>
                Horas invertidas
              </label>
              <input
                id="HorasInvertidas"
                type="number"
                step="0.25"
                className={`${campo} ${errors.HorasInvertidas ? 'border-red-400' : 'border-slate-300'}`}
                {...register('HorasInvertidas', { valueAsNumber: true })}
              />
              {errors.HorasInvertidas && <p className={textoError}>{errors.HorasInvertidas.message}</p>}
            </div>
            <div>
              <label htmlFor="FechaDelTrabajo" className={etiqueta}>
                Fecha de trabajo
              </label>
              <input
                id="FechaDelTrabajo"
                type="date"
                className={`${campo} ${errors.FechaDelTrabajo ? 'border-red-400' : 'border-slate-300'}`}
                {...register('FechaDelTrabajo')}
              />
              {errors.FechaDelTrabajo && <p className={textoError}>{errors.FechaDelTrabajo.message}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Guardando...' : 'Marcar como Completado'}
          </button>
        </form>
      )}

      <div className="mt-6 border-t border-slate-200 pt-5">
        <h3 className="text-lg font-semibold text-slate-900">Historial de intervenciones</h3>
        {bitacoras?.length === 0 && (
          <p className="mt-2 text-slate-500">Aún no hay intervenciones registradas.</p>
        )}
        <div className="mt-3 space-y-3">
          {bitacoras?.map((bitacora) => (
            <div key={bitacora.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">
                {bitacora.Tecnico?.Nombre} · {fechaUTC(bitacora.FechaDelTrabajo)} ·{' '}
                {bitacora.HorasInvertidas} h
              </p>
              <p className="mt-1 whitespace-pre-line text-slate-700">{bitacora.AccionesRealizadas}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AtencionPanel