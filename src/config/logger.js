// src/config/logger.js
// Logger simple para registrar mensajes con fecha y tipo.
// Sirve para saber qué pasa por dentro del servidor mientras corre.
//
// Uso:
//   logger.info('Servidor corriendo en el puerto 4000')
//   logger.error('No pude conectar a la base de datos')
//   logger.http('GET /api/events recibida')

function formatear(tipo, args) {
  const ahora = new Date().toISOString();
  // Devolvemos un array para que console.* reciba el mensaje
  // y los argumentos como parámetros separados.
  return [`${ahora} ${tipo.toUpperCase()}:`, ...args];
}

export const logger = {
  // Mensajes normales (info)
  info: (...args) => console.info(...formatear('info', args)),

  // Registro de peticiones HTTP (http)
  http: (...args) => console.info(...formatear('http', args)),

  // Mensajes de advertencia (warn)
  warn: (...args) => console.warn(...formatear('warn', args)),

  // Mensajes de error (error)
  error: (...args) => console.error(...formatear('error', args)),
};

export default logger;
