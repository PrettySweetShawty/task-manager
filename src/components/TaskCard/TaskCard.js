import React, { useState } from 'react';
import './TaskCard.css';

const TaskCard = ({ task, isAdmin, onSave, onDelete, onClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({ ...task });

  const handleMouseEnter = () => {
    if (!isAdmin) setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    if (!isAdmin) setIsExpanded(false);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.stopPropagation();
    onSave(editedData);
    setIsEditing(false);
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setEditedData({ ...task });
    setIsEditing(false);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Удалить эту задачу?')) {
      onDelete();
    }
  };

  const handleInputChange = (field, value) => {
    setEditedData(prev => ({ ...prev, [field]: value }));
  };

  const getFirstSentence = (text) => {
    const match = text.match(/^[^.!?]*[.!?]/);
    return match ? match[0] : text;
  };

  return (
    <div 
      className={`task-card ${isExpanded ? 'expanded' : ''} ${isAdmin ? 'admin' : ''}`}
      onClick={isAdmin && isEditing ? undefined : onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="task-card-content">
        {isAdmin && isEditing ? (
          <>
            <input
              className="form-input"
              value={editedData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Название задачи"
            />
            <textarea
              className="form-input form-textarea"
              value={editedData.shortDescription}
              onChange={(e) => handleInputChange('shortDescription', e.target.value)}
              placeholder="Краткое описание"
              rows="3"
            />
            <div className="admin-controls">
              <button className="btn btn-primary" onClick={handleSave}>💾 Сохранить</button>
              <button className="btn btn-secondary" onClick={handleCancel}>❌ Отмена</button>
              <button className="btn btn-secondary" onClick={handleDelete}>🗑️ Удалить</button>
            </div>
          </>
        ) : (
          <>
            <h3 className="task-title">{task.title}</h3>
            <p className="task-description">
              {isExpanded || isAdmin ? task.shortDescription : getFirstSentence(task.shortDescription)}
            </p>
            {isAdmin && (
              <div className="admin-controls">
                <button className="btn btn-primary" onClick={handleEdit}>✏️ Редактировать</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TaskCard;