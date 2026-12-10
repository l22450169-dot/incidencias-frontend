import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { equipmentSchema, equipmentEditSchema } from '../schemas/equipmentSchema'
import { useEquipment } from '../context/UseEquipmentContext'
import Field from './Field'
import ErrorBox from './ErrorBox'
import { campo } from '../utils/styles'

// equipment: el equipo que se edita (si no se manda, el formulario es para crear)
// categorias: la lista de categorías (todas; aquí se filtran las activas)
function EquipmentForm({ equipment, categorias, submitLabel, onSubmit, onCancel }) {
  const editando = Boolean(equipment)
  const categoriaActual = equipment?.Categoria?.id

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editando ? equipmentEditSchema : equipmentSchema),
    defaultValues: {
      CodigoEquipo: equipment?.CodigoEquipo ?? '',
      Nombre: equipment?.Nombre ?? '',
      Id_Category: categoriaActual ?? '',
    },
  })

  const { errors: serverErrors } = useEquipment()

  const opciones = categorias.filter((c) => c.Activo || c.id === categoriaActual)

  const enviar = handleSubmit(async (values) => {
    const datos = { Nombre: values.Nombre, Id_Category: values.Id_Category }
    if (!editando) datos.CodigoEquipo = values.CodigoEquipo.trim().toUpperCase()
    await onSubmit(datos)
  })

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <ErrorBox errores={serverErrors} />

      <Field
        id="CodigoEquipo"
        etiqueta="Código"
        ayuda={editando ? 'El código no se puede cambiar' : undefined}
        error={errors.CodigoEquipo?.message}
      >
        <input
          id="CodigoEquipo"
          autoComplete="off"
          placeholder="PULV-03"
          disabled={editando}
          className={`${campo(errors.CodigoEquipo)} font-mono uppercase placeholder:normal-case disabled:bg-slate-100 disabled:text-slate-500`}
          {...register('CodigoEquipo')}
        />
      </Field>

      <Field id="NombreEquipo" etiqueta="Nombre" error={errors.Nombre?.message}>
        <input
          id="NombreEquipo"
          autoComplete="off"
          className={campo(errors.Nombre)}
          {...register('Nombre')}
        />
      </Field>

      <Field
        id="Id_Category"
        etiqueta="Categoría"
        ayuda={
          opciones.length === 0
            ? 'No hay categorías activas. Crea o activa una primero en la pestaña Categorías.'
            : undefined
        }
        error={errors.Id_Category?.message}
      >
        <select
          id="Id_Category"
          className={`${campo(errors.Id_Category)} bg-white`}
          {...register('Id_Category')}
        >
          <option value="">Selecciona...</option>
          {opciones.map((c) => (
            <option key={c.id} value={c.id}>
              {c.Nombre}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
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

export default EquipmentForm