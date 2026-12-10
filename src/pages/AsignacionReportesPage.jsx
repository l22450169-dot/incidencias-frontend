import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { useIncidents } from '../context/UseIncidentContext'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import StatCard from '../components/StatCard'
import IncidentCard from '../components/IncidentCard'
import AsignarModal from '../components/AsignarModal'
import RevisarModal from '../components/RevisarModal'
import { fechaLocal } from '../utils/format'

const tituloColumna = 'text-sm font-semibold uppercase tracking-wide text-slate-700'
const vacio =
  'rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500'

function AsignacionReportesPage() {
  const { inboxIncidents, getInbox } = useIncidents()
  const [modal, setModal] = useState(null) // { tipo: 'asignar' | 'revisar', reporte }

  useEffect(() => {
    getInbox()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const resumen = useMemo(
    () => ({
      pendientes: inboxIncidents.filter((r) => r.Estado === 'Pendiente').length,
      enProceso: inboxIncidents.filter((r) => r.Estado === 'En proceso').length,
      porAprobar: inboxIncidents.filter((r) => r.Estado === 'Completado').length,
      criticos: inboxIncidents.filter(
        (r) => r.Prioridad === 'Crítica' && !['Aprobado', 'Cancelado'].includes(r.Estado)
      ).length,
    }),
    [inboxIncidents]
  )

  const porAsignar = inboxIncidents.filter((r) => r.Estado === 'Pendiente')
  const porAprobar = inboxIncidents.filter((r) => r.Estado === 'Completado')

  const cerrar = () => setModal(null)

  const alAsignar = () => {
    toast.success('Reporte asignado')
    cerrar()
  }

  const alAprobar = () => {
    toast.success('Reporte aprobado')
    cerrar()
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Asignación de Reportes</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard rotulo="Pendientes" valor={resumen.pendientes} color="text-amber-600" />
        <StatCard rotulo="En proceso" valor={resumen.enProceso} color="text-blue-600" />
        <StatCard rotulo="Por aprobar" valor={resumen.porAprobar} color="text-purple-600" />
        <StatCard rotulo="Críticos abiertos" valor={resumen.criticos} color="text-red-600" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className={tituloColumna}>Por asignar</h2>
          <div className="mt-3 space-y-4">
            {porAsignar.length === 0 && <div className={vacio}>No hay reportes por asignar.</div>}
            {porAsignar.map((r) => (
              <IncidentCard key={r.id} reporte={r} etiqueta={<PriorityBadge valor={r.Prioridad} />}>
                <p className="mt-1 text-sm text-slate-500">
                  {r.Categoria?.Nombre} · Reportó {r.Creador?.Nombre} · {fechaLocal(r.FechaCreacion)}
                </p>
                <button
                  onClick={() => setModal({ tipo: 'asignar', reporte: r })}
                  className="mt-4 rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700"
                >
                  Asignar
                </button>
              </IncidentCard>
            ))}
          </div>
        </section>

        <section>
          <h2 className={tituloColumna}>Por aprobar</h2>
          <div className="mt-3 space-y-4">
            {porAprobar.length === 0 && <div className={vacio}>No hay reportes por aprobar.</div>}
            {porAprobar.map((r) => (
              <IncidentCard key={r.id} reporte={r} etiqueta={<StatusBadge valor={r.Estado} />}>
                <p className="mt-1 text-sm text-slate-500">
                  Técnico: {r.Tecnico?.Nombre} · {r.HorasTotales ?? 0} h totales
                </p>
                {r.ResumenTrabajo && (
                  <p className="mt-3 line-clamp-2 text-sm text-slate-700">{r.ResumenTrabajo}</p>
                )}
                <button
                  onClick={() => setModal({ tipo: 'revisar', reporte: r })}
                  className="mt-4 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
                >
                  Revisar
                </button>
              </IncidentCard>
            ))}
          </div>
        </section>
      </div>

      {modal?.tipo === 'asignar' && (
        <AsignarModal reporte={modal.reporte} onCerrar={cerrar} onAsignado={alAsignar} />
      )}
      {modal?.tipo === 'revisar' && (
        <RevisarModal reporte={modal.reporte} onCerrar={cerrar} onAprobado={alAprobar} />
      )}
    </div>
  )
}

export default AsignacionReportesPage