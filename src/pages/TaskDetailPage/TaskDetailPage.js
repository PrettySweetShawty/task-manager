import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './TaskDetailPage.css';

const TaskDetailPage = ({ isAdminMode, setIsAdminMode }) => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(null);

  const mockTasks = [
    {
      id: 1,
      title: "Разработка интерфейса",
      microDescription: "Создание современного UI/UX с использованием React и TypeScript",
      fullDescription: `# Разработка пользовательского интерфейса

## Обзор проекта
Создание современного, отзывчивого и интуитивно понятного пользовательского интерфейса для веб-приложения управления задачами. Проект включает в себя полный цикл разработки от проектирования до реализации.

## Основные цели и задачи
- Разработка адаптивного дизайна, работающего на всех устройствах
- Создание компонентной архитектуры для повторного использования кода
- Реализация интуитивной навигации и пользовательского опыта
- Интеграция с бэкенд API для динамического контента
- Оптимизация производительности и времени загрузки

## Технологический стек
### Frontend
- **React 18+** - Основная библиотека для построения интерфейса
- **TypeScript** - Статическая типизация для надежности кода
- **React Router** - Клиентская маршрутизация
- **CSS Modules** - Стилизация компонентов

### Инструменты разработки
- **Webpack** - Сборка проекта
- **ESLint & Prettier** - Линтинг и форматирование кода
- **Jest & React Testing Library** - Тестирование компонентов

## Архитектура решения
### Компонентная структура
Приложение построено по принципу компонентной архитектуры с разделением на:
- **UI Components** - Базовые переиспользуемые компоненты
- **Feature Components** - Компоненты конкретных функций
- **Page Components** - Компоненты страниц

### State Management
Использование React Context и useReducer для управления состоянием приложения, включая:
- Данные задач
- Настройки пользователя
- Состояние аутентификации

## Процесс разработки
### Фаза 1: Проектирование и планирование
- Анализ требований и создание пользовательских сценариев
- Прототипирование интерфейса в Figma
- Разработка технического задания и спецификаций

### Фаза 2: Разработка компонентов
- Создание базовых UI компонентов (кнопки, формы, карточки)
- Разработка сложных составных компонентов
- Интеграция компонентов в единую систему

### Фаза 3: Интеграция и тестирование
- Подключение к бэкенд API
- Написание unit и integration тестов
- Кросс-браузерное тестирование

### Фаза 4: Оптимизация и деплой
- Оптимизация производительности
- Настройка CI/CD пайплайна
- Деплой на продакшн сервер

## Ключевые особенности
### Адаптивный дизайн
- Mobile-first подход
- Гибкая сетка на CSS Grid и Flexbox
- Оптимизация для различных разрешений экранов

### Доступность
- Поддержка screen readers
- Клавиатурная навигация
- Соответствие WCAG 2.1 guidelines

### Производительность
- Lazy loading компонентов
- Оптимизация изображений
- Кэширование статических ресурсов

## Безопасность
- Валидация пользовательского ввода
- Защита от XSS атак
- HTTPS шифрование данных

## Документация и поддержка
- Подробная документация компонентов
- Storybook для визуального тестирования
- Гайдлайны для разработчиков

## Заключение
Разработанный интерфейс обеспечивает современный пользовательский опыт, соответствует всем техническим требованиям и готов к масштабированию.`,
      image: null,
      video: null
    },
    {
      id: 2,
      title: "Оптимизация производительности",
      microDescription: "Анализ и улучшение производительности веб-приложения",
      fullDescription: "Полное описание оптимизации...",
      image: null,
      video: null
    },
    {
      id: 3,
      title: "Лидинг проекта",
      microDescription: "Управление и координация проекта",
      fullDescription: "Полное описание лидинга проекта...",
      image: null,
      video: null
    }
  ];

  useEffect(() => {
    const foundTask = mockTasks.find(t => t.id === parseInt(taskId));
    if (foundTask) {
      setTask(foundTask);
      setEditedTask({ ...foundTask });
    } else {
      navigate('/');
    }
  }, [taskId, navigate]);

  const handleSave = () => {
    setTask(editedTask);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask({ ...task });
    setIsEditing(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEditedTask(prev => ({ ...prev, image: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEditedTask(prev => ({ ...prev, video: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setEditedTask(prev => ({ ...prev, image: null }));
  };

  const removeVideo = () => {
    setEditedTask(prev => ({ ...prev, video: null }));
  };

  const triggerImageInput = () => {
    document.getElementById('image-input').click();
  };

  const triggerVideoInput = () => {
    document.getElementById('video-input').click();
  };

  if (!task) return <div className="loading">Загрузка...</div>;

  return (
    <div 
      className="task-detail-page"
      style={{ 
        '--bg-image': editedTask.image ? `url(${editedTask.image})` : 'none'
      }}
    >
      {/* Убрал Header - он теперь в App.js */}
      
      <div className="task-detail-content">
        <div className="task-main-info">
          <div className="task-text-content">
            {isEditing ? (
              <>
                <input
                  className="form-input title-input"
                  value={editedTask.title}
                  onChange={(e) => setEditedTask(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Название задачи"
                />
                <input
                  className="form-input micro-input"
                  value={editedTask.microDescription}
                  onChange={(e) => setEditedTask(prev => ({ ...prev, microDescription: e.target.value }))}
                  placeholder="Микро описание"
                />
                <textarea
                  className="form-input form-textarea description-input"
                  value={editedTask.fullDescription}
                  onChange={(e) => setEditedTask(prev => ({ ...prev, fullDescription: e.target.value }))}
                  placeholder="Полное описание задачи"
                  rows="20"
                />
              </>
            ) : (
              <>
                <h1 className="task-title">{task.title}</h1>
                <p className="task-micro">{task.microDescription}</p>
                <div className="task-description">
                  {task.fullDescription.split('\n').map((paragraph, index) => (
                    paragraph.startsWith('# ') ? (
                      <h2 key={index} className="description-heading">{paragraph.substring(2)}</h2>
                    ) : paragraph.startsWith('## ') ? (
                      <h3 key={index} className="description-subheading">{paragraph.substring(3)}</h3>
                    ) : paragraph.startsWith('### ') ? (
                      <h4 key={index} className="description-subsubheading">{paragraph.substring(4)}</h4>
                    ) : paragraph.trim() === '' ? (
                      <br key={index} />
                    ) : (
                      <p key={index}>{paragraph}</p>
                    )
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="task-media-content">
            <h3>Медиа контент</h3>
            
            {/* Для изображений */}
            <div className="file-upload-section">
              <div 
                className={`file-upload ${editedTask.image ? 'has-media' : ''}`}
                onClick={triggerImageInput}
              >
                <div className="upload-text">Загрузить изображение</div>
                <button 
                  className="replace-media-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerImageInput();
                  }}
                >
                  Заменить изображение
                </button>
              </div>
              <input
                id="image-input"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              {editedTask.image && (
                <>
                  <div className="media-info">
                    Изображение загружено
                  </div>
                  <div className="media-preview" style={{display: 'block'}}>
                    <img src={editedTask.image} alt="Preview" />
                    {isEditing && (
                      <button className="remove-media" onClick={removeImage}>
                        ×
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Для видео */}
            <div className="file-upload-section">
              <div 
                className={`file-upload ${editedTask.video ? 'has-media' : ''}`}
                onClick={triggerVideoInput}
              >
                <div className="upload-text">Загрузить видео</div>
                <button 
                  className="replace-media-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerVideoInput();
                  }}
                >
                  Заменить видео
                </button>
              </div>
              <input
                id="video-input"
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                style={{ display: 'none' }}
              />
              {editedTask.video && (
                <>
                  <div className="media-info">
                    Видео загружено
                  </div>
                  <div className="media-preview" style={{display: 'block'}}>
                    <video src={editedTask.video} controls />
                    {isEditing && (
                      <button className="remove-media" onClick={removeVideo}>
                        ×
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {isAdminMode && (
          <div className="admin-controls-panel">
            {isEditing ? (
              <>
                <button className="btn btn-primary" onClick={handleSave}>
                  💾 Сохранить изменения
                </button>
                <button className="btn btn-secondary" onClick={handleCancel}>
                  ❌ Отменить
                </button>
              </>
            ) : (
              <button 
                className="btn btn-primary" 
                onClick={() => setIsEditing(true)}
              >
                ✏️ Редактировать задачу
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetailPage;