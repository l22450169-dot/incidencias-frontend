import { z } from 'zod'

export const loginSchema = z.object({
  Correo: z
    .string({ error: 'El correo es obligatorio' })
    .trim()
    .min(1, { error: 'El correo es obligatorio' })
    .pipe(z.email({ error: 'El correo no es válido' })),
  Password: z
    .string({ error: 'La contraseña es obligatoria' })
    .min(1, { error: 'La contraseña es obligatoria' })
    .min(8, { error: 'La contraseña debe tener al menos 8 caracteres' }),
})