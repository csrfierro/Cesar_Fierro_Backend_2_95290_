// src/utils/ApiResponse.js
// Estandariza la respuesta que devuelven los controladores.
// Así todas las respuestas de la API tienen la misma estructura.
//
// Uso:
//   ApiResponse.success(res, [])
//   ApiResponse.error(res, 'No existe ese evento', 404)

class ApiResponse {
  static success(res, data, statusCode = 200) {
    return res.status(statusCode).json({
      status: 'success',
      payload: data,
    });
  }

  static error(res, message, statusCode = 500) {
    return res.status(statusCode).json({
      status: 'error',
      message,
    });
  }
}

export default ApiResponse;
