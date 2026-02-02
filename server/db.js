const { Pool } = require('pg');

// Render expone la URL completa de la base de datos en la variable DATABASE_URL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Render requiere SSL
  }
});

module.exports = pool;
