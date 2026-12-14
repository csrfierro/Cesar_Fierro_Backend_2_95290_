// src/middlewares/errorHandler.js
// Middleware que captura los errores no controlados y los logea.
// Debe ir al final del chain de middlewares en app.js.
import logger from '../config/logger.js';
import ApiResponse from '../utils/ApiResponse.js';

// IMPORTANTE: la firma con 4 argumentos (err, req, res, next) NO es casualidad.
// Express identifica un "manejador de errores" SOLO por tener 4 parámetros,
// sin importar el nombre de la función. Por eso `next` está declarado aunque
// no se use: es la "huella" que Express busca para reconocer esta función.
function errorHandler(err, req, res, next) {
  // Registramos el error con el logger (aquí es donde se usa el logger)
  logger.error(err.message);

  const statusCode = err.statusCode || 500;
  // Formateamos la respuesta de error usando la misma función estandarizada.
  // IMPORTANTE: pasamos statusCode explícitamente porque ApiResponse.error
  // trae un default de 500 y perdería el código del error conocido (400, 404...).
  return ApiResponse.error(res, err.message || 'Error interno del servidor', statusCode);
}

export default errorHandler;
