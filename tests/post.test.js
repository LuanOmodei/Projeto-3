// Importa o supertest para fazer requisições HTTP
const request = require('supertest');
// Importa a aplicação Express
const express = require('express');
const cors = require('cors');
const postRoutes = require('../src/routes/post.routes');

// Cria uma instância do app Express especificamente para os testes
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/posts', postRoutes);

// Mock do módulo de banco de dados para não usar o banco real nos testes
jest.mock('../src/models/post.model', () => ({
  create: jest.fn(post => Promise.resolve({ id: 1, ...post, created_at: new Date() })),
  findAll: jest.fn(() => Promise.resolve([{ id: 1, title: 'Test Post', content: 'Test Content', author: 'Tester' }])),
  // CORREÇÃO APLICADA AQUI: Converte o ID para número
  findById: jest.fn(id => Promise.resolve({ id: parseInt(id, 10), title: 'Found Post', content: 'Content', author: 'Tester' })),
  update: jest.fn((id, post) => Promise.resolve({ id: parseInt(id, 10), ...post })),
  remove: jest.fn(() => Promise.resolve()),
  search: jest.fn(term => Promise.resolve([{ id: 1, title: `Search result for ${term}`, content: 'Content', author: 'Tester' }])),
}));


describe('Testes das Rotas de Posts', () => {
  let postId;

  // Teste para POST /api/posts (Criação)
  it('Deve criar um novo post e retornar status 201', async () => {
    const newPost = { title: 'Post de Teste', content: 'Conteúdo do teste', author: 'Jest' };
    const res = await request(app)
      .post('/api/posts')
      .send(newPost);
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe(newPost.title);
    postId = res.body.id; // Guarda o ID para usar em outros testes
  });

  // Teste para GET /api/posts (Listagem)
  it('Deve listar todos os posts e retornar status 200', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // Teste para GET /api/posts/:id (Busca por ID)
  it('Deve encontrar um post pelo ID e retornar status 200', async () => {
    const res = await request(app).get(`/api/posts/${postId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id', postId);
  });
  
  // Teste para PUT /api/posts/:id (Atualização)
  it('Deve atualizar um post e retornar status 200', async () => {
    const updatedData = { title: 'Post Atualizado', content: 'Conteúdo atualizado', author: 'Jest' };
    const res = await request(app)
      .put(`/api/posts/${postId}`)
      .send(updatedData);

    expect(res.statusCode).toEqual(200);
    expect(res.body.title).toBe(updatedData.title);
  });

  // Teste para GET /api/posts/search (Busca)
  it('Deve buscar posts por uma palavra-chave e retornar status 200', async () => {
    const res = await request(app).get('/api/posts/search?q=teste');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Teste para DELETE /api/posts/:id (Exclusão)
  it('Deve excluir um post e retornar status 204', async () => {
    const res = await request(app).delete(`/api/posts/${postId}`);
    expect(res.statusCode).toEqual(204);
  });
});
