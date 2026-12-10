import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createUserSchema, updateUserSchema } from '../schemas/userSchema'
import { useUsers } from '../context/UseUserContext'
import Field from './Field'
import PasswordInput from './PasswordInput'
import ErrorBox from './ErrorBox'
import { campo } from '../utils/styles'

// user: el usuario que se edita (si no se manda, el formulario es para crear)
// esPropio: el Manager editando su propia cuenta (no puede cambiar su rol)
function UserForm({ user, esPropio = false, submitLabel, onSubmit, onCancel }) {
  const editando = Boolean(user)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editando ? updateUserSchema : createUserSchema),
    defaultValues: {
      Nombre: user?.Nombre ?? '',
      Correo: user?.Correo ?? '',
      Password: '',
      Confirmar: '',
      Rol: user?.Rol ?? 'Empleado',
    },
  })

  const { errors: serverErrors } = useUsers()

  const enviar = handleSubmit(async (values) => {
    const datos = { Nombre: values.Nombre, Correo: values.Correo }
    if (!esPropio) datos.Rol = values.Rol
    if (!editando) datos.Password = values.Password
    await onSubmit(datos)
  })

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <ErrorBox errores={serverErrors} />

      <Field id="Nombre" etiqueta="Nombre" error={errors.Nombre?.message}>
        <input
          id="Nombre"
          autoComplete="off"
          className={campo(errors.Nombre)}
          {...register('Nombre')}
        />
      </Field>

      <Field id="Correo" etiqueta="Correo" error={errors.Correo?.message}>
        <input
          id="Correo"
          type="email"
          autoComplete="off"
          className={campo(errors.Correo)}
          {...register('Correo')}
        />
      </Field>

      {!editando && (
        <>
          <Field
            id="Password"
            etiqueta="Contraseña temporal"
            ayuda="Mínimo 8 caracteres"
            error={errors.Password?.message}
          >
            <PasswordInput
              id="Password"
              autoComplete="new-password"
              placeholder="••••••••"
              error={errors.Password}
              {...register('Password')}
            />
          </Field>

          <Field id="Confirmar" etiqueta="Confirmar contraseña" error={errors.Confirmar?.message}>
            <PasswordInput
              id="Confirmar"
              autoComplete="new-password"
              placeholder="••••••••"
              error={errors.Confirmar}
              {...register('Confirmar')}
            />
          </Field>
        </>
      )}

      <Field
        id="Rol"
        etiqueta="Rol"
        ayuda={esPropio ? 'No puedes cambiar tu propio rol' : undefined}
        error={errors.Rol?.message}
      >
        <select
          id="Rol"
          disabled={esPropio}
          className={`${campo(errors.Rol)} bg-white disabled:bg-slate-100 disabled:text-slate-500`}
          {...register('Rol')}
        >
          <option value="Empleado">Empleado</option>
          <option value="Técnico">Técnico</option>
          <option value="Manager">Manager</option>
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

export default UserForm