import { folio } from '../utils/format'

function IncidentCard({ reporte, etiqueta, children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-sm text-slate-500">
          {folio(reporte.id)} · {reporte.Equipo?.CodigoEquipo}
        </p>
        {etiqueta}
      </div>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{reporte.Titulo}</h3>
      {children}
    </div>
  )
}

export default IncidentCard