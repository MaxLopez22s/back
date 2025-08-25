const express = require('express');
const router = express.Router();
const Registro = require('../models/Registro');

router.post('/pulso', async (req, res) => {
  try {
    const nuevo = new Registro({ 
      pulso: req.body.pulso,
      luz: req.body.luz 
    });
    await nuevo.save();
    res.status(201).json({ mensaje: 'Guardado en MongoDB' });
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar' });
  }
});


router.get('/pulso', async (req, res) => {
  try {
    const registros = await Registro.find().sort({ fecha: -1 }).limit(20);
    res.json(registros);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener los registros' });
  }
});

module.exports = router;