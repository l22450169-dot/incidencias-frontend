import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { categorySchema } from '../schemas/categorySchema'
import { useCategories } from '../context/UseCategoryContext'
import Field from './Field'
import ErrorBox from './ErrorBox'
import { campo } from '../utils/styles'

// category: la categoría que se edita (si no se manda, el formulario es para crear)
function CategoryForm({ category, submitLabel, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      CodigoCategoria: category?.CodigoCategoria ?? '',
      Nombre: category?.Nombre ?? '',
      Descripcion: category?.Descripcion ?? '',
      NivelRiesgo: category?.NivelRiesgo ?? 'Medio',
    },
  })

  const { errors: serverErrors } = useCategories()

  const enviar = handleSubmit(async (values) => {
    await onSubmit({
      CodigoCategoria: values.CodigoCategoria.trim().toUpperCase(),
      Nombre: values.Nombre,
      Descripcion: values.Descripcion,
      NivelRiesgo: values.NivelRiesgo,
    })
  })

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <ErrorBox errores={serverErrors} />

      <Field id="CodigoCategoria" etiqueta="Código" error={errors.CodigoCategoria?.message}>
        <input
          id="CodigoCategoria"
          autoComplete="off"
          placeholder="CAT-TRIT-01"
          className={`${campo(errors.CodigoCategoria)} font-mono uppercase placeholder:normal-case`}
          {...register('CodigoCategoria')}
        />
      </Field>

      <Field id="NombreCategoria" etiqueta="Nombre" error={errors.Nombre?.message}>
        <input
          id="NombreCategoria"
          autoComplete="off"
          className={campo(errors.Nombre)}
          {...register('Nombre')}
        />
      </Field>

      <Field id="Descripcion" etiqueta="Descripción" error={errors.Descripcion?.message}>
        <textarea
          id="Descripcion"
          rows={4}
          className={campo(errors.Descripcion)}
          {...register('Descripcion')}
        />
      </Field>

      <Field id="NivelRiesgo" etiqueta="Nivel de riesgo" error={errors.NivelRiesgo?.message}>
        <select
          id="NivelRiesgo"
          className={`${campo(errors.NivelRiesgo)} bg-white`}
          {...register('NivelRiesgo')}
        >
          <option value="Bajo">Bajo</option>
          <option value="Medio">Medio</option>
          <option value="Alto">Alto</option>
          <option value="Crítico">Crítico</option>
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

export default CategoryForm