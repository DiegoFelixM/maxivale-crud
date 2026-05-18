const db = require('../db');

exports.getAll = (req, res) => {

  db.query(
    'SELECT * FROM proveedores',
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results);
    }
  );
};

exports.create = (req, res) => {

  const {
    nombre,
    empresa,
    telefono,
    correo
  } = req.body;

  db.query(
    'INSERT INTO proveedores(nombre, empresa, telefono, correo) VALUES (?, ?, ?, ?)',
    [nombre, empresa, telefono, correo],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: 'Proveedor creado'
      });
    }
  );
};

exports.update = (req, res) => {

  const { id } = req.params;

  const {
    nombre,
    empresa,
    telefono,
    correo
  } = req.body;

  db.query(
    'UPDATE proveedores SET nombre=?, empresa=?, telefono=?, correo=? WHERE id=?',
    [nombre, empresa, telefono, correo, id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json({
        message: 'Proveedor actualizado'
      });
    }
  );
};

exports.remove = (req, res) => {

  const { id } = req.params;

  db.query(
    'DELETE FROM proveedores WHERE id=?',
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json({
        message: 'Proveedor eliminado'
      });
    }
  );
};