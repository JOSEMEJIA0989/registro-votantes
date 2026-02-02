const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db');
const cors = require('cors');
const excelJS = require('exceljs');

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static('public'));

// 🔑 Login
app.post('/login', async (req, res) => {
  const { usuario, clave } = req.body;
  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE usuario=$1 AND clave=$2',
      [usuario, clave]
    );
    res.json({ success: result.rows.length > 0 });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// ➕ Crear registro
app.post('/registro', async (req, res) => {
  const { tipo_documento, numero_documento, nombre, fecha_nacimiento, celular, correo, puesto_votacion } = req.body;
  try {
    await pool.query(
      `INSERT INTO personas (tipo_documento, numero_documento, nombre, fecha_nacimiento, celular, correo, puesto_votacion)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [tipo_documento, numero_documento, nombre, fecha_nacimiento, celular, correo, puesto_votacion]
    );
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// 📋 Listar registros
app.get('/registros', async (req, res) => {
  const result = await pool.query('SELECT * FROM personas ORDER BY id DESC');
  res.json(result.rows);
});

// ✏️ Editar registro
app.put('/registros/:id', async (req, res) => {
  const { id } = req.params;
  const { tipo_documento, numero_documento, nombre, fecha_nacimiento, celular, correo, puesto_votacion } = req.body;
  try {
    await pool.query(
      `UPDATE personas SET tipo_documento=$1, numero_documento=$2, nombre=$3, fecha_nacimiento=$4, celular=$5, correo=$6, puesto_votacion=$7 WHERE id=$8`,
      [tipo_documento, numero_documento, nombre, fecha_nacimiento, celular, correo, puesto_votacion, id]
    );
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// 🗑️ Eliminar registro
app.delete('/registros/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM personas WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// 📤 Exportar a Excel
app.get('/exportar-excel', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM personas ORDER BY id');
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet('Registros');

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Tipo Documento', key: 'tipo_documento', width: 20 },
      { header: 'Número Documento', key: 'numero_documento', width: 20 },
      { header: 'Nombre', key: 'nombre', width: 30 },
      { header: 'Fecha Nacimiento', key: 'fecha_nacimiento', width: 20 },
      { header: 'Celular', key: 'celular', width: 20 },
      { header: 'Correo', key: 'correo', width: 30 },
      { header: 'Puesto Votación', key: 'puesto_votacion', width: 30 },
    ];

    worksheet.addRows(result.rows);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader('Content-Disposition', 'attachment; filename=registros.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// Render asigna el puerto automáticamente
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
