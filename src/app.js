// src/app.js
// Configura la aplicación Express.
// OJO: acá NO se levanta el servidor, solo se prepara todo.
import express from 'express';
import EventRouter from './routes/Event.router.js';
import SessionsRouter from './routes/Sessions.router.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';
import logger from './config/logger.js';

const app = express();

// Acepta cuerpos JSON en las peticiones
app.use(express.json());

// Registra en consola cada petición que recibe el servidor (uso del logger)
app.use((req, res, next) => {
  logger.http(`${req.method} ${req.url}`);
  next();
});

// Ruta de salud (health check)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Servidor activo' });
});

// Rutas del proyecto (organizadas por capas)
app.use('/api/events', EventRouter);
app.use('/api/sessions', SessionsRouter);

// Si la ruta no existe -> 404
app.use(notFound);

// Manejo centralizado de errores (debe ir al final)
app.use(errorHandler);

export default app;
