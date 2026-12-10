const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold'

const colores = {
  prioridad: {
    Crítica: 'bg-red-100 text-red-700',
    Alta: 'bg-orange-100 text-orange-700',
    Media: 'bg-sky-100 text-sky-700',
    Baja: 'bg-slate-100 text-slate-600',
  },
  estado: {
    Pendiente: 'bg-amber-100 text-amber-800',
    'En proceso': 'bg-blue-100 text-blue-700',
    Completado: 'bg-purple-100 text-purple-700',
    Aprobado: 'bg-green-100 text-green-700',
    Cancelado: 'bg-slate-100 text-slate-600',
  },
  riesgo: {
    Crítico: 'bg-red-100 text-red-700',
    Alto: 'bg-orange-100 text-orange-700',
    Medio: 'bg-sky-100 text-sky-700',
    Bajo: 'bg-slate-100 text-slate-600',
  },
  rol: {
    Manager: 'bg-amber-100 text-amber-800',
    Técnico: 'bg-blue-100 text-blue-700',
    Empleado: 'bg-slate-100 text-slate-700',
  },
}

const etiqueta = (grupo) =>
  function Etiqueta({ valor }) {
    return <span className={`${base} ${colores[grupo][valor] ?? 'bg-slate-100 text-slate-600'}`}>{valor}</span>
  }

export const PriorityBadge = etiqueta('prioridad')
export const StatusBadge = etiqueta('estado')
export const RiskBadge = etiqueta('riesgo')
export const RoleBadge = etiqueta('rol')
export function ActiveBadge({ activo }) {
  return (
    <span
      className={`${base} ${activo ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}
    >
      {activo ? 'Activo' : 'Inactivo'}
    </span>
  )
}