// src/controllers/Sessions.controller.js
// Controlador para el recurso sessions.
// Ahora puede crear usuarios además de devolver la estructura inicial.
import SessionsService from '../services/User.service.js';
import ApiResponse from '../utils/ApiResponse.js';

const sessionsService = new SessionsService();

async function getSessions(req, res, next) {
  try {
    // Devuelve la lista de usuarios.
    const usuarios = await sessionsService.getAll();
    return ApiResponse.success(res, usuarios);
  } catch (error) {
    return next(error);
  }
}

// Crea un nuevo usuario: recibe el body, lo valida el service y lo devuelve.
async function createUser(req, res, next) {
  try {
    const usuario = await sessionsService.create(req.body);
    return ApiResponse.success(res, usuario, 201);
  } catch (error) {
    return next(error);
  }
}

export default { getSessions, createUser };
