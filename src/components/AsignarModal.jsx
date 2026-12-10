import { useEffect, useState } from 'react'
import { useIncidents } from '../context/UseIncidentContext'
import Modal from './Modal'
import { folio } from '../utils/format'

function AsignarModal({ reporte, onCerrar, onAsignado }) {
  const { getTechnicians, assignIncident, errors: serverErrors } = useIncidents()
  const [tecnicos, setTecnicos] = useState(null)
  const [tecnico, setTecnico] = useState('')
  const [errorLocal, setErrorLocal] = useState('')
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    let activo = true
    getTechnicians().then((lista) => {
      if (activo) setTecnicos(lista)
    })
    return () => {
      activo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const asignar = async () => {
    if (!tecnico) {
      setErrorLocal('Selecciona un técnico')
      return
    }
    setProcesando(true)
    const asignado = await assignIncident(reporte.id, tecnico)
    setProcesando(false)
    if (asignado) onAsignado()
  }

  return (
    <Modal titulo={`Asignar ${folio(reporte.id)}`} onCerrar={onCerrar} ancho="max-w-lg">
      {serverErrors.length > 0 && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverErrors.map((mensaje, i) => (
            <p key={i}>{mensaje}</p>
          ))}
        </div>
      )}

      <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
        <p>
          Equipo: <span className="font-semibold text-slate-900">{reporte.Equipo?.CodigoEquipo}</span>
        </p>
        <p>Categoría: {reporte.Categoria?.Nombre}</p>
        <p>Título: {reporte.Titulo}</p>
        <p>Reportó: {reporte.Creador?.Nombre}</p>
      </div>

      <label htmlFor="tecnico" className="mb-1.5 mt-5 block text-sm font-semibold text-slate-800">
        Técnico
      </label>
      <select
        id="tecnico"
        value={tecnico}
        onChange={(e) => {
          setTecnico(e.target.value)
          setErrorLocal('')
        }}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
          errorLocal ? 'border-red-400' : 'border-slate-300'
        }`}
      >
        <option value="">{tecnicos === null ? 'Cargando técnicos...' : 'Selecciona...'}</option>
        {tecnicos?.map((t) => (
          <option key={t.id} value={t.id}>
            {t.Nombre}
          </option>
        ))}
      </select>
      {errorLocal && <p className="mt-1 text-sm text-red-600">{errorLocal}</p>}
      {tecnicos?.length === 0 && (
        <p className="mt-1 text-sm text-slate-500">
          No hay técnicos activos. Crea o activa uno en Configuración.
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onCerrar}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
        >
          Cancelar
        </button>
        <button
          onClick={asignar}
          disabled={procesando}
          className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {procesando ? 'Asignando...' : 'Asignar'}
        </button>
      </div>
    </Modal>
  )
}

export default AsignarModal