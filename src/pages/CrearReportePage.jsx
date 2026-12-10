import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { useIncidents } from '../context/UseIncidentContext'
import IncidentForm from '../components/IncidentForm'

function CrearReportePage() {
  const { createIncident } = useIncidents()
  const navigate = useNavigate()

  const crear = async (datos) => {
    const creado = await createIncident(datos)
    if (creado) {
      toast.success('Reporte enviado correctamente')
      navigate('/mis-reportes')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-semibold text-slate-900">Nuevo reporte</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <IncidentForm submitLabel="Enviar reporte" onSubmit={crear} />
      </div>
    </div>
  )
}

export default CrearReportePage