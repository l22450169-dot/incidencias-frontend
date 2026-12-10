import { z } from 'zod'

export const equipmentSchema = z.object({
  CodigoEquipo: z
    .string({ error: 'El código es obligatorio' })
    .trim()
    .min(1, { error: 'El código es obligatorio' })
    .regex(/^[A-Za-z]{3,4}-\d{2}$/, {
      error: 'El código debe tener el formato XXXX-NN (ej. TRIT-01)',
    }),
  Nombre: z
    .string({ error: 'El nombre es obligatorio' })
    .trim()
    .min(1, { error: 'El nombre es obligatorio' })
    .max(80, { error: 'El nombre no puede pasar de 80 caracteres' }),
  Id_Category: z
    .string({ error: 'Selecciona una categoría' })
    .min(1, { error: 'Selecciona una categoría' }),
})

// Al editar, el código está bloqueado y no viaja en el formulario
export const equipmentEditSchema = equipmentSchema.partial({ CodigoEquipo: true })