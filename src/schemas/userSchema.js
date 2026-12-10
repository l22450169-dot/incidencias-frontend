import { z } from 'zod'

const nombre = z
  .string({ error: 'El nombre es obligatorio' })
  .trim()
  .min(1, { error: 'El nombre es obligatorio' })
  .min(3, { error: 'El nombre debe tener al menos 3 caracteres' })
  .max(100, { error: 'El nombre no puede pasar de 100 caracteres' })

const correo = z
  .string({ error: 'El correo es obligatorio' })
  .trim()
  .min(1, { error: 'El correo es obligatorio' })
  .pipe(z.email({ error: 'El correo no es válido' }))

const rol = z.enum(['Empleado', 'Técnico', 'Manager'], { error: 'Selecciona un rol' })

const password = z
  .string({ error: 'La contraseña es obligatoria' })
  .min(1, { error: 'La contraseña es obligatoria' })
  .min(8, { error: 'La contraseña debe tener al menos 8 caracteres' })
  .refine((valor) => new TextEncoder().encode(valor).length <= 72, {
    error: 'La contraseña no puede pasar de 72 caracteres',
  })

const confirmar = z
  .string({ error: 'Confirma la contraseña' })
  .min(1, { error: 'Confirma la contraseña' })

const coinciden = { error: 'Las contraseñas no coinciden', path: ['Confirmar'] }

export const createUserSchema = z
  .object({ Nombre: nombre, Correo: correo, Password: password, Confirmar: confirmar, Rol: rol })
  .refine((datos) => datos.Password === datos.Confirmar, coinciden)

// Rol es opcional porque el Manager no puede cambiar el suyo (el campo queda bloqueado)
export const updateUserSchema = z.object({ Nombre: nombre, Correo: correo, Rol: rol.optional() })

export const passwordSchema = z
  .object({ Password: password, Confirmar: confirmar })
  .refine((datos) => datos.Password === datos.Confirmar, coinciden)