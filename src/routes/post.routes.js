const express = require('express');
const router = express.Router();
const postsController = require('../controllers/post.controller');

// Rota para buscar posts (deve vir antes de /:id para evitar conflito)
// Ex: GET /api/posts/search?q=node
router.get('/search', postsController.search);

// Rota para criar um novo post
// Ex: POST /api/posts
router.post('/', postsController.create);

// Rota para listar todos os posts
// Ex: GET /api/posts
router.get('/', postsController.findAll);

// Rota para buscar um post específico por ID
// Ex: GET /api/posts/1
router.get('/:id', postsController.findOne);

// Rota para atualizar um post por ID
// Ex: PUT /api/posts/1
router.put('/:id', postsController.update);

// Rota para deletar um post por ID
// Ex: DELETE /api/posts/1
router.delete('/:id', postsController.delete);

module.exports = router;