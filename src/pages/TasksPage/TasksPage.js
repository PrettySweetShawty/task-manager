import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskCard from '../../components/TaskCard/TaskCard';
import './TasksPage.css';

const TasksPage = ({ isAdminMode, setIsAdminMode }) => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Разработка интерфейса",
      shortDescription: "Создание современного пользовательского интерфейса с использованием React и TypeScript. Включает в себя разработку компонентов, настройку маршрутизации и интеграцию с API.",
      fullDescription: "Полное описание разработки интерфейса...",
      microDescription: "React, TypeScript, UI/UX",
      image: null,
      video: null
    },
    {
      id: 2,
      title: "Оптимизация производительности",
      shortDescription: "Анализ и улучшение производительности веб-приложения. Включает оптимизацию загрузки ресурсов, кэширование и уменьшение времени отклика.",
      fullDescription: "Подробное описание оптимизации...",
      microDescription: "Производительность, кэширование, анализ",
      image: null,
      video: null
    },
    {
      id: 3,
      title: "Лидинг проекта",
      shortDescription: "Создание страницы для размещения задач с клиентской и адмийской частью с соблюдением стандартов бренда и проектирования интерфейса.",
      fullDescription: "Полное описание лидинга проекта...",
      microDescription: "Управление, координация, планирование",
      image: null,
      video: null
    }
  ]);

  const handleTaskClick = (task) => {
    navigate(`/task/${task.id}`);
  };

  const handleSaveTask = (taskId, updatedData) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updatedData } : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const addNewTask = () => {
    const newTask = {
      id: Date.now(),
      title: "Новая задача",
      shortDescription: "Краткое описание новой задачи",
      fullDescription: "Полное описание новой задачи...",
      microDescription: "Микро описание",
      image: null,
      video: null
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="tasks-page">
      {/* Убрал Header - он теперь в App.js */}
      <div className="tasks-container">
        <div className="page-header">
          <h1>Список задач</h1>
          {isAdminMode && (
            <button className="btn btn-primary" onClick={addNewTask}>
              ➕ Добавить задачу
            </button>
          )}
        </div>

        <div className="tasks-grid">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              isAdmin={isAdminMode}
              onSave={(updatedData) => handleSaveTask(task.id, updatedData)}
              onDelete={() => handleDeleteTask(task.id)}
              onClick={() => handleTaskClick(task)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TasksPage;