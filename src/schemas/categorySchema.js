import { z } from 'zod'

export const categorySchema = z.object({
  CodigoCategoria: z
    .string({ error: 'El código es obligatorio' })
    .trim()
    .min(1, { error: 'El código es obligatorio' })
    .regex(/^CAT-[A-Z]{3,4}-\d{2}$/i, {
      error: 'El código debe tener el formato CAT-XXXX-NN (ej. CAT-TRIT-01)',
    }),
  Nombre: z
    .string({ error: 'El nombre es obligatorio' })
    .trim()
    .min(1, { error: 'El nombre es obligatorio' })
    .max(80, { error: 'El nombre no puede pasar de 80 caracteres' }),
  Descripcion: z
    .string()
    .trim()
    .max(300, { error: 'La descripción no puede pasar de 300 caracteres' }),
  NivelRiesgo: z.enum(['Bajo', 'Medio', 'Alto', 'Crítico'], {
    error: 'Selecciona un nivel de riesgo',
  }),
})