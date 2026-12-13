// src/middlewares/notFound.js
// Middleware que maneja las rutas que no existen (404).

function notFound(req, res) {
  res.status(404).json({
    status: 'error',
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
}

export default notFound;
