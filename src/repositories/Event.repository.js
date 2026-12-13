// src/repositories/Event.repository.js
// Capa intermedia entre el service y el dao.
// En entregas futuras puede transformar datos, validar o mapear resultados.
// Ahora mismo delega la consulta directamente al dao.
import EventDao from '../dao/Event.dao.js';

class EventRepository {
  constructor() {
    this.dao = new EventDao();
  }

  async getAll() {
    return this.dao.getAll();
  }

  // Crea un nuevo evento delegando al dao.
  async create(data) {
    return this.dao.create(data);
  }
}

export default EventRepository;
