// src/models/Event.js
// Esquema base del evento deportivo. Campos mínimos para esta etapa inicial.
// En entregas futuras se agregan inscripciones, cupos, tickets, etc.
import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  sport: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  capacity: {
    type: Number,
    default: 0,
  },
});

const Event = mongoose.model('Event', eventSchema);

export default Event;
