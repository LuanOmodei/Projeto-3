const { Pool } = require('pg');

// Garante que as variáveis de ambiente sejam carregadas
require('dotenv').config();

// Cria o pool de conexões passando explicitamente as configurações do arquivo .env.
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10), // Garante que a porta seja um número
});

// Exporta um método para executar queries no banco de dados
module.exports = {
  query: (text, params) => pool.query(text, params),
};
