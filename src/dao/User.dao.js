// src/dao/User.dao.js
// Capa de acceso a base de datos para el recurso User.
// Hace las consultas reales a MongoDB con Mongoose.
import User from '../models/User.js';

class UserDao {
  constructor() {
    this.model = User;
  }

  // Devuelve todos los usuarios.
  async getAll() {
    return this.model.find();
  }

  // Devuelve un usuario por su id.
  async getById(id) {
    return this.model.findById(id);
  }

  // Crea un nuevo usuario en la base de datos.
  async create(data) {
    return this.model.create(data);
  }

  // Guarda un documento (ya instanciado) en la base de datos.
  async save(document) {
    return document.save();
  }
}

export default UserDao;