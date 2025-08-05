// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const postRoutes = require('./src/routes/post.routes');

// Cria a aplicação Express
const app = express();

// Configura o CORS para permitir requisições de qualquer origem
app.use(cors());

// Middleware para parsear o corpo das requisições como JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota principal para um teste de saúde da API
app.get('/', (req, res) => {
  res.json({ message: 'API do Blog está funcionando!' });
});

// Conecta as rotas de posts sob o prefixo /api/posts
app.use('/api/posts', postRoutes);

// Define a porta a partir das variáveis de ambiente ou usa 3000 como padrão
const PORT = process.env.PORT || 3000;

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}.`);
});