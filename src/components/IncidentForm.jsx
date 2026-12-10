import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createIncidentSchema } from '../schemas/incidentSchema'
import { useIncidents } from '../context/UseIncidentContext'
import { RiskBadge } from './Badges'

const etiqueta = 'mb-1.5 block text-sm font-semibold text-slate-800'
const campo =
  'w-full rounded-lg border px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const ayuda = 'mt-1 text-sm text-slate-500'
const textoError = 'mt-1 text-sm text-red-600'
const contador = 'mt-1 text-right text-sm text-slate-400'

const FORMATO_CODIGO = /^[A-Z]{3,4}-\d{2}$/

// incident: el reporte que se edita (si no se manda, el formulario es para crear)
function IncidentForm({ incident, submitLabel, onSubmit, onCancel }) {
  const equipoInicial = incident
    ? {
        id: incident.Equipo.id,
        CodigoEquipo: incident.Equipo.CodigoEquipo,
        Categoria: incident.Categoria,
      }
    : null

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createIncidentSchema),
    defaultValues: {
      CodigoEquipo: incident?.Equipo.CodigoEquipo ?? '',
      Prioridad: incident?.Prioridad ?? '',
      Titulo: incident?.Titulo ?? '',
      Descripcion: incident?.Descripcion ?? '',
    },
  })

  const { buscarEquipo, errors: serverErrors } = useIncidents()

  const [equipo, setEquipo] = useState(equipoInicial)
  const [errorEquipo, setErrorEquipo] = useState('')
  const [buscando, setBuscando] = useState(false)

  const titulo = watch('Titulo') ?? ''
  const descripcion = watch('Descripcion') ?? ''

  const resolverEquipo = async (valor) => {
    const codigo = valor.trim().toUpperCase()
    if (!FORMATO_CODIGO.test(codigo)) {
      setEquipo(null)
      setErrorEquipo('')
      return null
    }
    setBuscando(true)
    const encontrado = await buscarEquipo(codigo)
    setBuscando(false)
    setEquipo(encontrado)
    setErrorEquipo(encontrado ? '' : 'El equipo no existe o está inactivo')
    return encontrado
  }

  const enviar = handleSubmit(async (values) => {
    const codigo = values.CodigoEquipo.trim().toUpperCase()
    const encontrado = equipo?.CodigoEquipo === codigo ? equipo : await resolverEquipo(codigo)
    if (!encontrado) {
      setErrorEquipo('El equipo no existe o está inactivo')
      return
    }

    await onSubmit({
      Id_Equipment: encontrado.id,
      Titulo: values.Titulo,
      Descripcion: values.Descripcion,
      Prioridad: values.Prioridad,
    })
  })

  const cancelar = () => {
    if (onCancel) {
      onCancel()
      return
    }
    reset()
    setEquipo(null)
    setErrorEquipo('')
  }

  return (
    <form onSubmit={enviar} noValidate>
      {serverErrors.length > 0 && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverErrors.map((mensaje, i) => (
            <p key={i}>{mensaje}</p>
          ))}
        </div>
      )}

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="CodigoEquipo" className={etiqueta}>
            ID del equipo
          </label>
          <input
            id="CodigoEquipo"
            autoComplete="off"
            placeholder="Ej. TRIT-01"
            className={`${campo} uppercase placeholder:normal-case ${
              errors.CodigoEquipo || errorEquipo ? 'border-red-400' : 'border-slate-300'
            }`}
            {...register('CodigoEquipo', {
              onChange: () => {
                setEquipo(null)
                setErrorEquipo('')
              },
              onBlur: (e) => resolverEquipo(e.target.value),
            })}
          />
          <p className={ayuda}>Código de la etiqueta física de la máquina</p>
          {buscando && <p className={ayuda}>Buscando equipo...</p>}
          {errors.CodigoEquipo && <p className={textoError}>{errors.CodigoEquipo.message}</p>}
          {!errors.CodigoEquipo && errorEquipo && <p className={textoError}>{errorEquipo}</p>}
        </div>

        <div>
          <label htmlFor="Categoria" className={etiqueta}>
            Categoría
          </label>
          <input
            id="Categoria"
            readOnly
            tabIndex={-1}
            value={equipo ? equipo.Categoria.Nombre : ''}
            placeholder="Se completa al reconocer el equipo"
            className={`${campo} border-slate-300 bg-slate-100 text-slate-600`}
          />
          {equipo && (
            <div className="mt-2">
              <RiskBadge valor={equipo.Categoria.NivelRiesgo} />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="Prioridad" className={etiqueta}>
            Prioridad
          </label>
          <select
            id="Prioridad"
            className={`${campo} bg-white ${errors.Prioridad ? 'border-red-400' : 'border-slate-300'}`}
            {...register('Prioridad')}
          >
            <option value="">Selecciona...</option>
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
            <option value="Crítica">Crítica</option>
          </select>
          {errors.Prioridad && <p className={textoError}>{errors.Prioridad.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="Titulo" className={etiqueta}>
            Título
          </label>
          <input
            id="Titulo"
            autoComplete="off"
            className={`${campo} ${errors.Titulo ? 'border-red-400' : 'border-slate-300'}`}
            {...register('Titulo')}
          />
          {errors.Titulo && <p className={textoError}>{errors.Titulo.message}</p>}
          <p className={contador}>{titulo.length}/120</p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="Descripcion" className={etiqueta}>
            Descripción
          </label>
          <textarea
            id="Descripcion"
            rows={6}
            className={`${campo} ${errors.Descripcion ? 'border-red-400' : 'border-slate-300'}`}
            {...register('Descripcion')}
          />
          {errors.Descripcion && <p className={textoError}>{errors.Descripcion.message}</p>}
          <p className={contador}>{descripcion.length}/1000</p>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={cancelar}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default IncidentForm