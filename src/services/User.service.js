// src/services/User.service.js
// Capa con la lógica de negocio de los usuarios.
// Ahora valida la entrada con Zod y delega la creación al repository.
import UserRepository from '../repositories/User.repository.js';
import { z } from 'zod';
import AppError from '../utils/AppError.js';

// Esquema Zod que define qué datos se aceptan al crear un usuario.
const userSchema = z.object({
  name: z.string().min(1, 'El campo "name" es obligatorio'),
  email: z.string().email('El campo "email" no es una dirección válida'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  role: z.enum(['user', 'admin']).optional(),
});

class UserService {
  constructor() {
    this.repository = new UserRepository();
  }

  async getAll() {
    return this.repository.getAll();
  }

  async getById(id) {
    return this.repository.getById(id);
  }

  // Crea un nuevo usuario: valida la entrada y la guarda.
  async create(data) {
    // Valida con Zod y, si hay errores, lanza un error 400 con los mensajes.
    const resultado = userSchema.safeParse(data);
    if (!resultado.success) {
      const mensajes = resultado.error.issues
        .map((e) => `${e.path.join('.')}: ${e.message}`)
        .join('; ');
      throw new AppError(`Datos inválidos: ${mensajes}`, 400);
    }

    return this.repository.create(resultado.data);
  }
}

export default UserService;