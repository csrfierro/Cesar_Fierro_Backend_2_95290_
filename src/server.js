// src/server.js
// Levanta el servidor Express.
// Acá es donde se inicia la conexión con MongoDB y el servidor empieza a escuchar.
import mongoose from 'mongoose';
import dns from 'node:dns';
import app from './app.js';
import env from './config/env.js';
import logger from './config/logger.js';

// Workaround de DNS: algunos entornos (p. ej. la red local) no resuelven
// los registros SRV/A de los hosts de MongoDB Atlas con el DNS por defecto.
// Forzar el uso de un DNS público (8.8.8.8) permite la conexión.
dns.setServers(['8.8.8.8']);

// El servidor arranca siempre, aunque MongoDB no esté disponible todavía.
// La conexión a MongoDB se intenta en el fondo y se logea el resultado.
app.listen(env.port, () => {
  logger.info(`Servidor corriendo en el puerto ${env.port}`);
  logger.info(`Entorno: ${env.node}`);
});

// Intentamos conectar con MongoDB en segundo plano.
// Si falla, el servidor igual sigue corriendo (ideal para una base arquitectónica).
mongoose
  .connect(env.mongoUrl)
  .then(() => logger.info('Conectado a MongoDB'))
  .catch((error) => {
    logger.warn(
      'No se pudo conectar a MongoDB todavía. El servidor sigue corriendo.',
    );
    logger.error('Detalles de la conexión:', error.message);
  });

// Escuchamos el evento de error de la conexión.
// Esto evita que un error de MongoDB no controlado crashe el servidor.
mongoose.connection.on('error', (error) => {
  logger.warn('Error en la conexión a MongoDB:', error.message);
});


