import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router'
import { loginSchema } from '../schemas/loginSchema'
import { useAuth } from '../context/UseAuthContext'

const inputClase =
  'w-full rounded-lg border px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) })

  const { signIn, isAuthenticated, errors: serverErrors } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/crear-reporte', { replace: true })
  }, [isAuthenticated, navigate])

  const onSubmit = handleSubmit(async (values) => {
    await signIn(values)
  })

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center px-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-xl font-bold text-white">
        SP
      </div>
      <h1 className="mt-4 text-2xl font-semibold text-slate-900">Sample Preparation</h1>
      <p className="mt-1 text-center text-slate-500">
        Gestión de Incidencias de Seguridad y Mantenimiento
      </p>

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-8 w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {serverErrors.length > 0 && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {serverErrors.map((mensaje, i) => (
              <p key={i}>{mensaje}</p>
            ))}
          </div>
        )}

        <label htmlFor="Correo" className="mb-1.5 block text-sm font-semibold text-slate-800">
          Correo
        </label>
        <input
          id="Correo"
          type="email"
          autoComplete="username"
          placeholder="usuario@mineralab.cl"
          className={`${inputClase} ${errors.Correo ? 'border-red-400' : 'border-slate-300'}`}
          {...register('Correo')}
        />
        {errors.Correo && <p className="mt-1 text-sm text-red-600">{errors.Correo.message}</p>}

        <label htmlFor="Password" className="mb-1.5 mt-4 block text-sm font-semibold text-slate-800">
          Contraseña
        </label>
        <input
          id="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          className={`${inputClase} ${errors.Password ? 'border-red-400' : 'border-slate-300'}`}
          {...register('Password')}
        />
        {errors.Password && <p className="mt-1 text-sm text-red-600">{errors.Password.message}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full rounded-lg bg-amber-600 py-2.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}

export default LoginPage