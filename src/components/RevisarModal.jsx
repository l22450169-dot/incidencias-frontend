import { useEffect, useState } from 'react'
import { useIncidents } from '../context/UseIncidentContext'
import Modal from './Modal'
import { folio, fechaUTC } from '../utils/format'

function RevisarModal({ reporte, onCerrar, onAprobado }) {
  const { getIncidentLogs, approveIncident, errors: serverErrors } = useIncidents()
  const [bitacoras, setBitacoras] = useState(null)
  const [procesando, setProcesando] = useState(false)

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

  const aprobar = async () => {
    setProcesando(true)
    const aprobado = await approveIncident(reporte.id)
    setProcesando(false)
    if (aprobado) onAprobado()
  }

  return (
    <Modal titulo={`Revisar y aprobar ${folio(reporte.id)}`} onCerrar={onCerrar} ancho="max-w-xl">
      {serverErrors.length > 0 && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverErrors.map((mensaje, i) => (
            <p key={i}>{mensaje}</p>
          ))}
        </div>
      )}

      <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
        <p>
          Equipo: <span className="font-semibold text-slate-900">{reporte.Equipo?.CodigoEquipo}</span>
        </p>
        <p>
          Categoría: <span className="text-slate-900">{reporte.Categoria?.Nombre}</span>
        </p>
        <p>
          Título: <span className="text-slate-900">{reporte.Titulo}</span>
        </p>
        <p>
          Reportó: <span className="text-slate-900">{reporte.Creador?.Nombre}</span>
        </p>
        <p>
          Técnico: <span className="text-slate-900">{reporte.Tecnico?.Nombre}</span>
        </p>
      </div>

      <p className="mb-2 mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">
        Intervenciones ({reporte.HorasTotales ?? 0} h totales)
      </p>

      {bitacoras === null && <p className="text-slate-500">Cargando intervenciones...</p>}
      <div className="space-y-3">
        {bitacoras?.map((bitacora) => (
          <div key={bitacora.id} className="rounded-lg border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-900">{bitacora.Tecnico?.Nombre}</p>
              <p className="font-semibold text-slate-900">
                {fechaUTC(bitacora.FechaDelTrabajo)} · {bitacora.HorasInvertidas} h
              </p>
            </div>
            <p className="mt-1 whitespace-pre-line text-slate-700">{bitacora.AccionesRealizadas}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onCerrar}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
        >
          Cerrar
        </button>
        <button
          onClick={aprobar}
          disabled={procesando}
          className="rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {procesando ? 'Aprobando...' : 'Aprobar'}
        </button>
      </div>
    </Modal>
  )
}

export default RevisarModal