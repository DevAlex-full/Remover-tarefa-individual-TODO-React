import React, { useState } from 'react';
import { Trash2, Plus, CheckCircle2, Circle } from 'lucide-react';
import './App.css';

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Estudar React', completed: false },
    { id: 2, text: 'Fazer exercícios', completed: true },
    { id: 3, text: 'Revisar código', completed: false }
  ]);
  const [newTask, setNewTask] = useState('');

  // Função para remover tarefa individual
  const removeTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Função para adicionar nova tarefa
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

  // Função para alternar status de conclusão
  const toggleComplete = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Função para lidar com Enter no input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="app-container">
      <div className="todo-wrapper">
        <div className="todo-card">
          <h1 className="title">📝 Minha TodoList</h1>

          {/* Input para adicionar tarefa */}
          <div className="input-container">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite uma nova tarefa..."
              className="task-input"
            />
            <button onClick={addTask} className="add-button">
              <Plus size={20} />
              Adicionar
            </button>
          </div>

          {/* Lista de tarefas */}
          <div className="tasks-list">
            {tasks.length === 0 ? (
              <p className="empty-message">
                Nenhuma tarefa adicionada ainda! 🎉
              </p>
            ) : (
              tasks.map(task => (
                <div key={task.id} className="task-item">
                  {/* Botão de completar */}
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="complete-button"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={24} className="icon-completed" />
                    ) : (
                      <Circle size={24} className="icon-pending" />
                    )}
                  </button>

                  {/* Texto da tarefa */}
                  <span className={task.completed ? 'task-text completed' : 'task-text'}>
                    {task.text}
                  </span>

                  {/* Botão de remover */}
                  <button
                    onClick={() => removeTask(task.id)}
                    className="remove-button"
                    title="Remover tarefa"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Estatísticas */}
          {tasks.length > 0 && (
            <div className="stats-container">
              <div className="stats">
                <span>
                  Total: <strong>{tasks.length}</strong> tarefa(s)
                </span>
                <span>
                  Concluídas: <strong>{tasks.filter(t => t.completed).length}</strong>
                </span>
                <span>
                  Pendentes: <strong>{tasks.filter(t => !t.completed).length}</strong>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}