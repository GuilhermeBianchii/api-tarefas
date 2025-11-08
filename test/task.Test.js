// test/taskTest.js

const request = require('supertest');
const { expect } = require('chai');
const app = require('../server'); // O servidor para testar

describe('API de Tarefas', () => {

  // Testando o GET /api/tarefas
  it('Deve retornar todas as tarefas', async () => {
    const res = await request(app).get('/api/tarefas');
    expect(res.status).to.equal(200);
    expect(res.body.tasks).to.be.an('array');
  });

  // Testando o POST /api/tarefas
  it('Deve criar uma nova tarefa', async () => {
    const newTask = { title: 'Tarefa 1', description: 'Descrição da tarefa' };
    
    const res = await request(app).post('/api/tarefas').send(newTask);
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('id');
    expect(res.body.title).to.equal(newTask.title);
  });
  
});
