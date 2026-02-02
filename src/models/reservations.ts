import { z } from "zod";

export const ReservaSchema = z
  .object({
    id: z.string().uuid(), 
    espacioId: z.number().int(), 
    usuarioNombre: z.string().min(2, "Nombre de usuario muy corto"),
    fechaInicio: z.coerce.date(), 
    fechaFin: z.coerce.date(),
  })
  .refine((data) => data.fechaFin > data.fechaInicio, {
    message: "La fecha de fin debe ser posterior al inicio",
    path: ["fechaFin"],
  });

export type Reserva = z.infer<typeof ReservaSchema>;
