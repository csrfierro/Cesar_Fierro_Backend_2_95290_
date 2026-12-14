// src/app.js
// app.js: configura Express, registra los middlewares en orden
// (parsear JSON -> log -> routers -> 404 -> errores) y exporta la app.
// OJO: acá NO se levanta el servidor (eso lo hace server.js).
import express from 'express';
import EventRouter from './routes/Event.router.js';
import UsersRouter from './routes/Users.router.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';
import logger from './config/logger.js';

const app = express();


// app.use(...) registra un middleware (o router) en la cadena de Express.
// ## Cómo funciona
// Cuando llega una petición, Express recore todos los middlewares que registraste con `app.use`,en el orden en que los pusiste. 
// Cada uno puede:
// -Hacer algo (parsear JSON, logear, verificar algo), y luego
// -Pasar al siguiente__ con next().




// app.use(express.json()): middleware que parsea el body JSON de las peticiones.
app.use(express.json());

// app.use(logger): middleware que logea en consola cada petición (método + ruta).
app.use((req, res, next) => {
  logger.http(`${req.method} ${req.url}`);
  next();
});

// Ruta de salud (health check)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Servidor activo' });
});

// app.use('/api/events', EventRouter): monta el router de eventos en /api/events.
app.use('/api/events', EventRouter);
// app.use('/api/users', UsersRouter): monta el router de usuarios en /api/users.
app.use('/api/users', UsersRouter);

// app.use(notFound): si ninguna ruta coincide -> responde 404.
app.use(notFound);

// app.use(errorHandler): maneja centralmente cualquier error (debe ir al final).
app.use(errorHandler);

export default app;
