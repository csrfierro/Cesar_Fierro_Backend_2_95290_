// src/utils/AppError.js
// Clase para crear errores personalizados con un código de estado propio.
// Sirve para controlar errores conocidos (ej: 404, 400) sin romper el servidor.

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default AppError;
