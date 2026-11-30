const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const { dbPath, schemaPath } = require('../config/database');

const db = new sqlite3.Database(dbPath);
const schema = fs.readFileSync(schemaPath, 'utf8');
db.exec(schema);

function obtenerTodos() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM vehiculos', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function buscarPorPlaca(placa) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM vehiculos WHERE placa = ?', [placa], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function guardar(vehiculo) {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO vehiculos (placa, propietario, marca, fabricacion, valor_comercial, impuesto, codigo_revision)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const valores = [
      vehiculo.placa,
      vehiculo.propietario,
      vehiculo.marca,
      vehiculo.fabricacion,
      vehiculo.valor_comercial,
      vehiculo.impuesto,
      vehiculo.codigo_revision
    ];

    db.run(sql, valores, function (err) {
      if (err) reject(err);
      else resolve(vehiculo);
    });
  });
}

module.exports = { obtenerTodos, buscarPorPlaca, guardar };