import { Espacio } from "../models/space.js";
import { Reserva } from "../models/reservations.js";

export class SpaceManagerService {
  private espacios: Espacio[] = [];
  private reservas: Reserva[] = [];


  agregarEspacio(espacio: Espacio) {
    this.espacios.push(espacio);
  }

  
  crearReserva(reserva: Reserva): { success: boolean; mensaje: string } {
    const espacio = this.espacios.find((e) => e.id === reserva.espacioId);

    if (!espacio) return { success: false, mensaje: "El espacio no existe" };
    if (!espacio.estaDisponible)
      return { success: false, mensaje: "El espacio está fuera de servicio" };

   
    this.reservas.push(reserva);
    return { success: true, mensaje: "Reserva creada exitosamente" };
  }

  listarReservas() {
    return this.reservas;
  }
  listarTodos(): Espacio[] {
    return this.espacios;
  }

 
  buscarPorId(id: number): Espacio | undefined {
    return this.espacios.find((e) => e.id === id);
  }
}
