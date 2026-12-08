const clubModel = require('../models/clubModel');

const clubController = {
  async listar(req, res) {
    try {
      const datos = await clubModel.obtenerTodos();
      res.status(200).json(datos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async registrar(req, res) {
    try {
      const { nombre, correo, grupo, club } = req.body;
      if (!nombre || !correo || !grupo || !club) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
      }
      const creada = await clubModel.crear({ nombre, correo, grupo, club });
      res.status(201).json(creada);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async actualizar(req, res) {
    try {
      const { id } = req.params;
      const { nombre, correo, grupo, club } = req.body;
      const afectados = await clubModel.actualizar(id, { nombre, correo, grupo, club });
      if (afectados === 0) {
        return res.status(404).json({ error: 'Inscripción no encontrada' });
      }
      res.status(200).json({ mensaje: 'Inscripción actualizada' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async eliminar(req, res) {
    try {
      const { id } = req.params;
      const afectados = await clubModel.eliminar(id);
      if (afectados === 0) {
        return res.status(404).json({ error: 'Inscripción no encontrada' });
      }
      res.status(200).json({ mensaje: 'Inscripción eliminada' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = clubController;