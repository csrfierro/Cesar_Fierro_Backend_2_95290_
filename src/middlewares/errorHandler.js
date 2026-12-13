// src/middlewares/errorHandler.js
// Middleware que captura los errores no controlados y los logea.
// Debe ir al final del chain de middlewares en app.js.
import logger from '../config/logger.js';

function errorHandler(err, req, res, next) {
  // Registramos el error con el logger (aquí es donde se usa el logger)
  logger.error(err.message);

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Error interno del servidor',
  });
}

export default errorHandler;
