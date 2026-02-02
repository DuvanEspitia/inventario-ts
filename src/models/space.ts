import { z } from "zod";

export const EspacioSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteristicas"),
  tipo: z.enum(["SALA_JUNTAS", "ESCRITORIO", "CABINA_PRIVADA"]),
  capacidad: z.number().min(1, "La capacidad minima es una persona"),
  estaDisponible: z.boolean(),
});

export type Espacio = z.infer<typeof EspacioSchema>;
export type TipoEspacio = Espacio["tipo"];
