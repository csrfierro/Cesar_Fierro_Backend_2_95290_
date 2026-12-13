// src/dao/Event.dao.js
// Capa de acceso a base de datos.
// En entregas futuras va a hacer las consultas reales a MongoDB con Mongoose.
// Hoy quedó como estructura base para empezar a conectar los modelos.
import Event from '../models/Event.js';

class EventDao {
  constructor() {
    this.model = Event;
  }

  // Devuelve todos los eventos.
  async getAll() {
    return this.model.find();
  }

  // Devuelve un evento por su id.
  async getById(id) {
    return this.model.findById(id);
  }

  // Crea un nuevo evento en la base de datos.
  async create(data) {
    return this.model.create(data);
  }

  // Guarda un documento (ya instanciado) en la base de datos.
  async save(document) {
    return document.save();
  }
}

export default EventDao;
