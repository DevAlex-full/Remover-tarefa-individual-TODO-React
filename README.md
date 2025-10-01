# 📝 TodoList - Remover Tarefa Individual

Uma aplicação de lista de tarefas (TodoList) desenvolvida em React com funcionalidade de remover tarefas individuais. Projeto simples e intuitivo para gerenciar suas tarefas diárias.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.11-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 🎯 Objetivo do Projeto

Desenvolver uma funcionalidade completa de remover tarefas individuais em uma aplicação TodoList, aplicando conceitos fundamentais de React como:

- Gerenciamento de estado com `useState`
- Manipulação de arrays (filter, map)
- Eventos e interações do usuário
- Componentização e boas práticas

## ✨ Funcionalidades

- ✅ **Adicionar tarefas** - Digite uma tarefa e pressione Enter ou clique em "Adicionar"
- ✅ **Remover tarefa individual** - Clique no ícone de lixeira para remover uma tarefa específica
- ✅ **Marcar como concluída** - Clique no círculo para alternar entre pendente e concluída
- ✅ **Estatísticas em tempo real** - Visualize total, concluídas e pendentes
- ✅ **Interface responsiva** - Design moderno e adaptável

## 🚀 Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool rápida para desenvolvimento
- **Lucide React** - Biblioteca de ícones moderna
- **CSS3** - Estilização pura sem frameworks

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

## 🔧 Instalação

1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/todolist-remover-tarefa.git
```

2. Entre na pasta do projeto
```bash
cd todolist-remover-tarefa
```

3. Instale as dependências
```bash
npm install
```

4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

5. Abra o navegador em `https://removedor-tarefa-individual-todo-reac.netlify.app/`

## 📁 Estrutura do Projeto

```
todolist-remover-tarefa/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx          # Componente principal da TodoList
│   ├── App.css          # Estilos da aplicação
│   ├── main.jsx         # Ponto de entrada do React
│   └── index.css        # Estilos globais
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 💡 Como Usar

1. **Adicionar uma tarefa**: Digite o texto no campo de entrada e pressione Enter ou clique em "Adicionar"
2. **Marcar como concluída**: Clique no ícone de círculo ao lado da tarefa
3. **Remover uma tarefa**: Passe o mouse sobre a tarefa e clique no ícone de lixeira que aparecerá
4. **Visualizar estatísticas**: Na parte inferior, veja o total de tarefas, concluídas e pendentes

## 🧩 Principais Funções

### Remover Tarefa
```javascript
const removeTask = (taskId) => {
  setTasks(tasks.filter(task => task.id !== taskId));
};
```

### Adicionar Tarefa
```javascript
const addTask = () => {
  if (newTask.trim() === '') return;
  
  const task = {
    id: Date.now(),
    text: newTask,
    completed: false
  };
  
  setTasks([...tasks, task]);
  setNewTask('');
};
```

### Alternar Status
```javascript
const toggleComplete = (taskId) => {
  setTasks(tasks.map(task =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  ));
};
```

## 📝 Scripts Disponíveis

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Cria a versão de produção
npm run preview  # Visualiza a build de produção
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adicionando nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Feito com ❤️ por [DevAlex-full](https://github.com/DevAlex-full)

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!
