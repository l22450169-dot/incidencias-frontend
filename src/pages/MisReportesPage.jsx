import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { FiEye, FiEdit2, FiSlash, FiLock } from 'react-icons/fi'
import { useAuth } from '../context/UseAuthContext'
import { useIncidents } from '../context/UseIncidentContext'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import Modal from '../components/Modal'
import Pagination from '../components/Pagination'
import ConfirmDialog from '../components/ConfirmDialog'
import IncidentForm from '../components/IncidentForm'
import IncidentDetail from '../components/IncidentDetail'
import { folio, fechaLocal } from '../utils/format'

const POR_PAGINA = 5

const entrada =
  'rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const celda = 'px-5 py-3.5'
const accion = 'inline-flex items-center gap-1.5 text-sm'

function MisReportesPage() {
  const { user } = useAuth()
  const { myIncidents, getMyIncidents, updateIncident, cancelIncident, errors } = useIncidents()

  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [prioridad, setPrioridad] = useState('')
  const [pagina, setPagina] = useState(1)
  const [modal, setModal] = useState(null) // { tipo: 'ver' | 'editar' | 'cancelar', reporte }
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    getMyIncidents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const texto = busqueda.trim().toLowerCase()
  const filtrados = myIncidents.filter((r) => {
    const coincideTexto =
      !texto ||
      r.Titulo.toLowerCase().includes(texto) ||
      (r.Equipo?.CodigoEquipo ?? '').toLowerCase().includes(texto) ||
      folio(r.id).toLowerCase().includes(texto)
    return (
      coincideTexto && (estado === '' || r.Estado === estado) && (prioridad === '' || r.Prioridad === prioridad)
    )
  })

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = filtrados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  const cerrar = () => setModal(null)

  const guardarCambios = async (datos) => {
    const actualizado = await updateIncident(modal.reporte.id, datos)
    if (actualizado) {
      toast.success('Reporte actualizado')
      cerrar()
    }
  }

  const confirmarCancelacion = async () => {
    setProcesando(true)
    const cancelado = await cancelIncident(modal.reporte.id)
    setProcesando(false)
    if (cancelado) {
      toast.success('Reporte cancelado')
      cerrar()
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Mis Reportes</h1>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value)
            setPagina(1)
          }}
          placeholder="Buscar por título o ID de equipo..."
          className={`${entrada} sm:w-80`}
        />
        <select
          value={estado}
          onChange={(e) => {
            setEstado(e.target.value)
            setPagina(1)
          }}
          className={`${entrada} sm:w-56`}
        >
          <option value="">Todos los estados</option>
          <option value="Pendiente">Pendiente</option>
          <option value="En proceso">En proceso</option>
          <option value="Completado">Completado</option>
          <option value="Aprobado">Aprobado</option>
          <option value="Cancelado">Cancelado</option>
        </select>
        <select
          value={prioridad}
          onChange={(e) => {
            setPrioridad(e.target.value)
            setPagina(1)
          }}
          className={`${entrada} sm:w-48`}
        >
          <option value="">Toda prioridad</option>
          <option value="Baja">Baja</option>
          <option value="Media">Media</option>
          <option value="Alta">Alta</option>
          <option value="Crítica">Crítica</option>
        </select>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Folio</th>
                <th className={`${celda} font-semibold`}>Equipo</th>
                <th className={`${celda} font-semibold`}>Título</th>
                <th className={`${celda} font-semibold`}>Categoría</th>
                <th className={`${celda} font-semibold`}>Prioridad</th>
                <th className={`${celda} font-semibold`}>Estado</th>
                <th className={`${celda} font-semibold`}>Fecha</th>
                <th className={`${celda} text-right font-semibold`}>Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                    No hay reportes para mostrar.
                  </td>
                </tr>
              )}
              {visibles.map((r) => {
                const pendiente = r.Estado === 'Pendiente'
                return (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className={`${celda} font-mono text-slate-600`}>{folio(r.id)}</td>
                    <td className={`${celda} font-semibold text-slate-900`}>{r.Equipo?.CodigoEquipo}</td>
                    <td className={`${celda} text-slate-800`}>{r.Titulo}</td>
                    <td className={`${celda} text-slate-600`}>{r.Categoria?.Nombre}</td>
                    <td className={celda}>
                      <PriorityBadge valor={r.Prioridad} />
                    </td>
                    <td className={celda}>
                      <StatusBadge valor={r.Estado} />
                    </td>
                    <td className={`${celda} text-slate-600`}>{fechaLocal(r.FechaCreacion)}</td>
                    <td className={celda}>
                      <div className="flex items-center justify-end gap-4">
                        <button
                          onClick={() => setModal({ tipo: 'ver', reporte: r })}
                          className={`${accion} text-slate-700 hover:text-slate-900`}
                        >
                          <FiEye size={16} /> Ver
                        </button>
                        {pendiente ? (
                          <button
                            onClick={() => setModal({ tipo: 'editar', reporte: r })}
                            className={`${accion} text-amber-700 hover:text-amber-800`}
                          >
                            <FiEdit2 size={16} /> Editar
                          </button>
                        ) : (
                          <span className={`${accion} cursor-not-allowed text-slate-300`}>
                            <FiLock size={16} /> Editar
                          </span>
                        )}
                        {pendiente && (
                          <button
                            onClick={() => setModal({ tipo: 'cancelar', reporte: r })}
                            className={`${accion} text-red-600 hover:text-red-700`}
                          >
                            <FiSlash size={16} /> Cancelar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:flex-row">
          <p className="text-sm text-slate-500">{filtrados.length} reporte(s)</p>
          <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </div>
      </div>

      {modal?.tipo === 'ver' && (
        <Modal titulo={`Reporte ${folio(modal.reporte.id)}`} onCerrar={cerrar}>
          <IncidentDetail reporte={modal.reporte} reportante={`${user.Nombre} (${user.Rol})`} />
        </Modal>
      )}

      {modal?.tipo === 'editar' && (
        <Modal titulo={`Editar reporte ${folio(modal.reporte.id)}`} onCerrar={cerrar}>
          <IncidentForm
            incident={modal.reporte}
            submitLabel="Guardar cambios"
            onSubmit={guardarCambios}
            onCancel={cerrar}
          />
        </Modal>
      )}

      {modal?.tipo === 'cancelar' && (
        <ConfirmDialog
          titulo={`Cancelar reporte ${folio(modal.reporte.id)}`}
          mensaje="El reporte pasará a Cancelado y ya no podrá editarse ni asignarse. Esta acción no se puede deshacer."
          textoConfirmar="Cancelar reporte"
          errores={errors}
          cargando={procesando}
          onConfirmar={confirmarCancelacion}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}

export default MisReportesPage