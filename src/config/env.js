// src/config/env.js
// Expone las variables de entorno de forma centralizada.
// dotenv carga el archivo .env al arrancar el proyecto.
import dotenv from 'dotenv';

dotenv.config();

// Verificamos que las variables esenciales existan antes de arrancar.
const variablesObligatorias = ['PORT', 'NODE_ENV', 'MONGO_URL', 'JWT_SECRET'];
const faltantes = variablesObligatorias.filter((nombre) => !process.env[nombre]);

if (faltantes.length > 0) {
  throw new Error(
    `Falta configurar la(s) variable(s) de entorno: ${faltantes.join(', ')}`,
  );
}

export const env = {
  node: process.env.NODE_ENV,
  port: Number(process.env.PORT),
  mongoUrl: process.env.MONGO_URL,
  jwtSecret: process.env.JWT_SECRET,
};

export default env;
