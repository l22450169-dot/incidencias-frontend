import { z } from 'zod'

export const createIncidentSchema = z.object({
  CodigoEquipo: z
    .string({ error: 'El ID del equipo es obligatorio' })
    .trim()
    .min(1, { error: 'El ID del equipo es obligatorio' })
    .regex(/^[A-Za-z]{3,4}-\d{2}$/, {
      error: 'Usa el formato de la etiqueta, por ejemplo TRIT-01',
    }),
  Prioridad: z.enum(['Baja', 'Media', 'Alta', 'Crítica'], {
    error: 'Selecciona una prioridad',
  }),
  Titulo: z
    .string({ error: 'El título es obligatorio' })
    .trim()
    .min(1, { error: 'El título es obligatorio' })
    .min(5, { error: 'El título debe tener al menos 5 caracteres' })
    .max(120, { error: 'El título no puede pasar de 120 caracteres' }),
  Descripcion: z
    .string({ error: 'La descripción es obligatoria' })
    .trim()
    .min(1, { error: 'La descripción es obligatoria' })
    .max(1000, { error: 'La descripción no puede pasar de 1000 caracteres' }),
})

export const completeIncidentSchema = z.object({
  AccionesRealizadas: z
    .string({ error: 'Las acciones realizadas son obligatorias' })
    .trim()
    .min(1, { error: 'Las acciones realizadas son obligatorias' })
    .min(10, { error: 'Las acciones realizadas deben tener al menos 10 caracteres' })
    .max(2000, { error: 'Las acciones realizadas no pueden pasar de 2000 caracteres' }),
  HorasInvertidas: z
    .number({ error: 'Las horas invertidas deben ser un número' })
    .min(0.25, { error: 'Las horas invertidas deben ser al menos 0.25' })
    .max(999, { error: 'Las horas invertidas no pueden pasar de 999' }),
  FechaDelTrabajo: z
    .string({ error: 'La fecha del trabajo es obligatoria' })
    .min(1, { error: 'La fecha del trabajo es obligatoria' }),
})