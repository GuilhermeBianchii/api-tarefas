// controllers/taskController.js

// Usando um array simples como banco de dados para fins de exemplo
let tasks = [
  { id: 1, title: 'Estudar Node.js', description: 'Estudar os fundamentos de Node.js.' },
  { id: 2, title: 'Criar API', description: 'Criar uma API RESTful usando Express.' },
];

// Função para pegar todas as tarefas
exports.getAllTasks = (req, res) => {
  res.status(200).json(tasks);
};

// Função para criar uma nova tarefa
exports.createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: 'Título e descrição são obrigatórios.' });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    description,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};

// Função para atualizar uma tarefa
exports.updateTask = (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const { title, description } = req.body;

  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  task.title = title || task.title;
  task.description = description || task.description;

  res.status(200).json(task);
};

// Função para deletar uma tarefa
exports.deleteTask = (req, res) => {
  const taskId = parseInt(req.params.id, 10);

  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
};
