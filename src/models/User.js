// src/models/User.js
// Esquema base del usuario. Campos mínimos para esta etapa inicial.
// En entregas futuras se agregan autenticación, roles, inscripciones, etc.
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
});

const User = mongoose.model('User', userSchema);

export default User;
