const db = require('../db');

const clubModel = {
  async obtenerTodos() {
    const [rows] = await db.query('SELECT * FROM inscripciones ORDER BY id DESC');
    return rows;
  },

  async crear({ nombre, correo, grupo, club }) {
    const [result] = await db.query(
      'INSERT INTO inscripciones (nombre, correo, grupo, club) VALUES (?, ?, ?, ?)',
      [nombre, correo, grupo, club]
    );
    const [rows] = await db.query('SELECT * FROM inscripciones WHERE id = ?', [result.insertId]);
    return rows[0];
  },

  async actualizar(id, { nombre, correo, grupo, club }) {
    const [result] = await db.query(
      'UPDATE inscripciones SET nombre = ?, correo = ?, grupo = ?, club = ? WHERE id = ?',
      [nombre, correo, grupo, club, id]
    );
    return result.affectedRows;
  },

  async eliminar(id) {
    const [result] = await db.query('DELETE FROM inscripciones WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = clubModel;