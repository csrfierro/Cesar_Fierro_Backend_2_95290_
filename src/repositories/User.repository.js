// src/repositories/User.repository.js
// Capa intermedia entre el service y el dao para User.
import UserDao from '../dao/User.dao.js';

class UserRepository {
  constructor() {
    this.dao = new UserDao();
  }

  async getAll() {
    return this.dao.getAll();
  }

  async getById(id) {
    return this.dao.getById(id);
  }

  // Crea un nuevo usuario delegando al dao.
  async create(data) {
    return this.dao.create(data);
  }
}

export default UserRepository;