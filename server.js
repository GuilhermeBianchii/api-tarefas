const express = require('express');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const taskRoutes = require('./routes/taskRoutes');

dotenv.config(); // Carrega variáveis de ambiente do arquivo .env

const app = express();
app.use(express.json()); // Permite que o Express entenda requisições em formato JSON

// Configuração do Swagger
const options = {
  definition: {
    openapi: '3.0.0', // Definindo a versão do OpenAPI
    info: {
      title: 'API de Tarefas',
      version: '1.0.0',
      description: 'API REST para gerenciar tarefas, com integração Swagger',
    },
  },
  apis: ['./routes/taskRoutes.js'], // Arquivo de rotas onde a documentação será gerada
};

const swaggerSpec = swaggerJsdoc(options);

// Rota para acessar a documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Definindo a rota principal da API
app.use('/api/tarefas', taskRoutes);

// Configura a porta do servidor
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
