// src/routes/Users.router.js
// Define las rutas del recurso users.
import { Router } from 'express';
import UsersController from '../controllers/Users.controller.js';

const router = Router();

// GET /api/users -> lista de usuarios
router.get('/', UsersController.getUsers);

// POST /api/users -> crea un nuevo usuario
router.post('/', UsersController.createUser);

export default router;
