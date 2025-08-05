const Post = require('../models/post.model');

// POST /posts - Criação de Postagens
exports.create = async (req, res) => {
  try {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
      return res.status(400).send({ message: 'Título, conteúdo e autor são obrigatórios.' });
    }
    const post = await Post.create({ title, content, author });
    res.status(201).send(post);
  } catch (error) {
    res.status(500).send({ message: error.message || 'Erro ao criar o post.' });
  }
};

// GET /posts - Listagem de Todas as Postagens
exports.findAll = async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.status(200).send(posts);
  } catch (error) {
    res.status(500).send({ message: error.message || 'Erro ao listar os posts.' });
  }
};

// GET /posts/:id - Leitura de Posts
exports.findOne = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).send({ message: 'Post não encontrado.' });
    }
    res.status(200).send(post);
  } catch (error) {
    res.status(500).send({ message: error.message || 'Erro ao buscar o post.' });
  }
};

// PUT /posts/:id - Edição de Postagens
exports.update = async (req, res) => {
  try {
    const updatedPost = await Post.update(req.params.id, req.body);
    if (!updatedPost) {
      return res.status(404).send({ message: 'Post não encontrado para atualização.' });
    }
    res.status(200).send(updatedPost);
  } catch (error) {
    res.status(500).send({ message: error.message || 'Erro ao atualizar o post.' });
  }
};

// DELETE /posts/:id - Exclusão de Postagens
exports.delete = async (req, res) => {
  try {
    await Post.remove(req.params.id);
    res.status(204).send(); // 204 No Content - sucesso sem corpo de resposta
  } catch (error) {
    res.status(500).send({ message: error.message || 'Erro ao deletar o post.' });
  }
};

// GET /posts/search?q=... - Busca de Posts
exports.search = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).send({ message: 'O termo de busca (q) é obrigatório.' });
        }
        const posts = await Post.search(q);
        res.status(200).send(posts);
    } catch (error) {
        res.status(500).send({ message: error.message || 'Erro ao buscar posts.' });
    }
};
