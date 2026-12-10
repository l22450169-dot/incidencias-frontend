import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/UseAuthContext'
import { useIncidents } from '../context/UseIncidentContext'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import Tabs from '../components/Tabs'
import Drawer from '../components/Drawer'
import Pagination from '../components/Pagination'
import AtencionPanel from '../components/AtencionPanel'
import { folio, fechaLocal } from '../utils/format'

const POR_PAGINA = 5
const celda = 'px-5 py-3.5'

const tabs = [
  { id: 'proceso', texto: 'En proceso' },
  { id: 'completados', texto: 'Completados' },
]

function ReportesAsignadosPage() {
  const { user } = useAuth()
  const { assignedIncidents, getAssignedIncidents } = useIncidents()
  const esTecnico = user.Rol === 'Técnico'

  const [pestana, setPestana] = useState('proceso')
  const [tecnico, setTecnico] = useState('')
  const [pagina, setPagina] = useState(1)
  const [abierto, setAbierto] = useState(null)

  useEffect(() => {
    getAssignedIncidents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Los técnicos que aparecen en la lista, para el filtro del Manager
  const tecnicos = [
    ...new Map(
      assignedIncidents.filter((r) => r.Tecnico).map((r) => [r.Tecnico.id, r.Tecnico])
    ).values(),
  ]

  const delTab = assignedIncidents.filter((r) =>
    pestana === 'proceso' ? r.Estado === 'En proceso' : ['Completado', 'Aprobado'].includes(r.Estado)
  )
  const lista = !esTecnico && tecnico ? delTab.filter((r) => r.Tecnico?.id === tecnico) : delTab

  const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = lista.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  const cambiarPestana = (id) => {
    setPestana(id)
    setPagina(1)
  }

  const alCompletar = () => {
    toast.success('Reporte marcado como completado')
    setAbierto(null)
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Reportes Asignados</h1>

      <div className="mt-5">
        <Tabs tabs={tabs} activa={pestana} onCambiar={cambiarPestana} />
      </div>

      {!esTecnico && (
        <div className="mt-4">
          <select
            value={tecnico}
            onChange={(e) => {
              setTecnico(e.target.value)
              setPagina(1)
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 sm:w-64"
          >
            <option value="">Todos los técnicos</option>
            {tecnicos.map((t) => (
              <option key={t.id} value={t.id}>
                {t.Nombre}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Folio</th>
                <th className={`${celda} font-semibold`}>Equipo</th>
                <th className={`${celda} font-semibold`}>Título</th>
                <th className={`${celda} font-semibold`}>Prioridad</th>
                <th className={`${celda} font-semibold`}>Reportó</th>
                {!esTecnico && <th className={`${celda} font-semibold`}>Técnico</th>}
                <th className={`${celda} font-semibold`}>Creado</th>
                <th className={`${celda} font-semibold`}>Estado</th>
                <th className={celda} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-5 py-10 text-center text-slate-500">
                    No hay reportes para mostrar.
                  </td>
                </tr>
              )}
              {visibles.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className={`${celda} font-mono text-slate-600`}>{folio(r.id)}</td>
                  <td className={`${celda} font-semibold text-slate-900`}>{r.Equipo?.CodigoEquipo}</td>
                  <td className={`${celda} text-slate-800`}>{r.Titulo}</td>
                  <td className={celda}>
                    <PriorityBadge valor={r.Prioridad} />
                  </td>
                  <td className={`${celda} text-slate-700`}>{r.Creador?.Nombre}</td>
                  {!esTecnico && <td className={`${celda} text-slate-700`}>{r.Tecnico?.Nombre}</td>}
                  <td className={`${celda} text-slate-600`}>{fechaLocal(r.FechaCreacion)}</td>
                  <td className={celda}>
                    <StatusBadge valor={r.Estado} />
                  </td>
                  <td className={`${celda} text-right`}>
                    <button
                      onClick={() => setAbierto(r)}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      {esTecnico ? 'Abrir' : 'Ver'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:flex-row">
          <p className="text-sm text-slate-500">{lista.length} reporte(s)</p>
          <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </div>
      </div>

      {abierto && (
        <Drawer
          titulo={`${esTecnico ? 'Atención' : 'Reporte'} · ${folio(abierto.id)}`}
          onCerrar={() => setAbierto(null)}
        >
          <AtencionPanel
            reporte={abierto}
            puedeCompletar={esTecnico && abierto.Estado === 'En proceso'}
            onCompletado={alCompletar}
          />
        </Drawer>
      )}
    </div>
  )
}

export default ReportesAsignadosPage