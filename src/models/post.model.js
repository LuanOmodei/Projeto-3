const db = require('../config/db');

const Post = {};

// Cria um novo post no banco de dados
Post.create = async (post) => {
  const { title, content, author } = post;
  const query = {
    text: 'INSERT INTO posts(title, content, author) VALUES($1, $2, $3) RETURNING *',
    values: [title, content, author],
  };
  const { rows } = await db.query(query);
  return rows[0];
};

// Lista todos os posts
Post.findAll = async () => {
  const { rows } = await db.query('SELECT * FROM posts ORDER BY created_at DESC');
  return rows;
};

// Encontra um post pelo seu ID
Post.findById = async (id) => {
  const query = {
    text: 'SELECT * FROM posts WHERE id = $1',
    values: [id],
  };
  const { rows } = await db.query(query);
  return rows[0];
};

// Atualiza um post existente
Post.update = async (id, post) => {
  const { title, content, author } = post;
  const query = {
    text: 'UPDATE posts SET title = $1, content = $2, author = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
    values: [title, content, author, id],
  };
  const { rows } = await db.query(query);
  return rows[0];
};

// Deleta um post
Post.remove = async (id) => {
  const query = {
    text: 'DELETE FROM posts WHERE id = $1',
    values: [id],
  };
  await db.query(query);
};

// Busca posts por uma palavra-chave no título ou conteúdo
Post.search = async (searchTerm) => {
  const query = {
    // ILIKE faz a busca case-insensitive (não diferencia maiúsculas de minúsculas)
    text: "SELECT * FROM posts WHERE title ILIKE $1 OR content ILIKE $1 ORDER BY created_at DESC",
    values: [`%${searchTerm}%`],
  };
  const { rows } = await db.query(query);
  return rows;
};


module.exports = Post;
