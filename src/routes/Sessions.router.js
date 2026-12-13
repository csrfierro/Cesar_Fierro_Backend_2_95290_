// src/routes/Sessions.router.js
// Define las rutas del recurso sessions.
import { Router } from 'express';
import SessionsController from '../controllers/Sessions.controller.js';

const router = Router();

// GET /api/sessions -> lista de usuarios
router.get('/', SessionsController.getSessions);

// POST /api/sessions -> crea un nuevo usuario
router.post('/', SessionsController.createUser);

export default router;
