import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { passwordSchema } from '../schemas/userSchema'
import { useUsers } from '../context/UseUserContext'
import Modal from './Modal'
import Field from './Field'
import PasswordInput from './PasswordInput'
import ErrorBox from './ErrorBox'

function PasswordResetModal({ usuario, onCerrar, onGuardado }) {
  const { setUserPassword, errors: serverErrors } = useUsers()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { Password: '', Confirmar: '' },
  })

  const guardar = handleSubmit(async (values) => {
    const guardado = await setUserPassword(usuario.id, values.Password)
    if (guardado) onGuardado()
  })

  return (
    <Modal titulo="Restablecer contraseña" onCerrar={onCerrar} ancho="max-w-lg">
      <p className="mb-5 text-slate-600">
        Nueva contraseña para <span className="font-semibold text-slate-900">{usuario.Nombre}</span>.
      </p>

      <form onSubmit={guardar} noValidate className="space-y-5">
        <ErrorBox errores={serverErrors} />

        <Field
          id="NuevaPassword"
          etiqueta="Nueva contraseña"
          ayuda="Mínimo 8 caracteres"
          error={errors.Password?.message}
        >
          <PasswordInput
            id="NuevaPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.Password}
            {...register('Password')}
          />
        </Field>

        <Field id="ConfirmarPassword" etiqueta="Confirmar contraseña" error={errors.Confirmar?.message}>
          <PasswordInput
            id="ConfirmarPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.Confirmar}
            {...register('Confirmar')}
          />
        </Field>

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default PasswordResetModal
