// src/services/Event.service.js
// Capa con la lógica de negocio de los eventos.
// En entregas futuras va a tener la lógica real (validar cupos, inscripciones, etc.).
// Ahora mismo valida la entrada con Zod y delega la consulta al repository.
import EventRepository from '../repositories/Event.repository.js';
import { z } from 'zod';
import AppError from '../utils/AppError.js';

// Esquema Zod que define qué datos se aceptan al crear un evento.
const eventSchema = z.object({
  name: z.string().min(1, 'El campo "name" es obligatorio'),
  description: z.string().optional(),
  sport: z.string().min(1, 'El campo "sport" es obligatorio'),
  date: z.coerce.date(),
  location: z.string().min(1, 'El campo "location" es obligatorio'),
  capacity: z.number().int().positive().optional(),
});

class EventService {
  constructor() {
    this.repository = new EventRepository();
  }

  async getAll() {
    return this.repository.getAll();
  }

  // Crea un nuevo evento: valida la entrada y la guarda.
  async create(data) {
    // Valida con Zod y, si hay errores, lanza un error 400 con los mensajes.
    const resultado = eventSchema.safeParse(data);
    if (!resultado.success) {
      const mensajes = resultado.error.issues
        .map((e) => `${e.path.join('.')}: ${e.message}`)
        .join('; ');
      throw new AppError(`Datos inválidos: ${mensajes}`, 400);
    }

    return this.repository.create(resultado.data);
  }
}

export default EventService;
