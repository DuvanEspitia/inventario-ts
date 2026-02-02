import express from "express";
import { SpaceManagerService } from "./services/spaceServices.js";
import { EspacioSchema } from "./models/space.js";
import { ReservaSchema } from "./models/reservations.js";
import crypto from "node:crypto";

const app = express();
app.use(express.json());
const manager = new SpaceManagerService();

//  Crear Espacio
app.post("/espacios", (req, res) => {
  const result = EspacioSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error.format());

  manager.agregarEspacio(result.data);
  res.status(201).json({ mensaje: "Espacio registrado" });
});

app.post("/reservas", (req, res) => {
  const datosReserva = { ...req.body, id: crypto.randomUUID() };
  const result = ReservaSchema.safeParse(datosReserva);

  if (!result.success) return res.status(400).json(result.error.format());

  const operacion = manager.crearReserva(result.data);
  if (!operacion.success)
    return res.status(400).json({ error: operacion.mensaje });

  res.status(201).json(result.data);
});

app.get("/espacios", (req, res) => {
  const espacios = manager.listarTodos();
  res.json(espacios);
});

app.get("/reservas", (req, res) => {
  const reservas = manager.listarReservas();
  res.json(reservas);
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// capturar errores internos del servidor
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ error: "Algo salió mal en el servidor" });
});

app.listen(3000, () =>
  console.log("🔥 Evidencia de TS/Node lista en puerto 3000"),
);
