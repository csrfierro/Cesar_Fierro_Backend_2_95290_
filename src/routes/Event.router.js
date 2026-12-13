// src/routes/Event.router.js
// Define las rutas del recurso events.
import { Router } from 'express';
import EventController from '../controllers/Event.controller.js';

const router = Router();

// GET /api/events -> lista de eventos
router.get('/', EventController.getEvents);

// POST /api/events -> crea un nuevo evento
router.post('/', EventController.createEvent);

export default router;
