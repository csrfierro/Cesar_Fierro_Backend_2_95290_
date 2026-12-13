// src/controllers/Users.controller.js
// Controlador para el recurso users (gestión de usuarios).
// Permite listar usuarios y crear un nuevo usuario.
import UserService from '../services/User.service.js';
import ApiResponse from '../utils/ApiResponse.js';

const userService = new UserService();

async function getUsers(req, res, next) {
  try {
    // Devuelve la lista de usuarios.
    const usuarios = await userService.getAll();
    return ApiResponse.success(res, usuarios);
  } catch (error) {
    return next(error);
  }
}

// Crea un nuevo usuario: recibe el body, lo valida el service y lo devuelve.
async function createUser(req, res, next) {
  try {
    const usuario = await userService.create(req.body);
    return ApiResponse.success(res, usuario, 201);
  } catch (error) {
    return next(error);
  }
}

export default { getUsers, createUser };
