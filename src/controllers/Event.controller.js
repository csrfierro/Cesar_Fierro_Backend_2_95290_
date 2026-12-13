// src/controllers/Event.controller.js
// Recibe la petición y devuelve la respuesta usando el servicio.
import EventService from '../services/Event.service.js';
import ApiResponse from '../utils/ApiResponse.js';

const eventService = new EventService();

async function getEvents(req, res, next) {
  try {
    // Devuelve la lista de eventos.
    const events = await eventService.getAll();
    return ApiResponse.success(res, events);
  } catch (error) {
    return next(error);
  }
}

// Crea un nuevo evento: recibe el body, lo valida el service y lo devuelve.
async function createEvent(req, res, next) {
  try {
    const evento = await eventService.create(req.body);
    return ApiResponse.success(res, evento, 201);
  } catch (error) {
    return next(error);
  }
}

export default { getEvents, createEvent };
