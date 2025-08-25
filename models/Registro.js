const mongoose = require('mongoose');

const registroSchema = new mongoose.Schema({
  pulso: {
    type: Number,
    required: false 
  },
  luz: {
    type: Number,
    required: false 
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Registro', registroSchema);