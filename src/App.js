import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import TasksPage from './pages/TasksPage/TasksPage';
import TaskDetailPage from './pages/TaskDetailPage/TaskDetailPage';
import './App.css';

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  return (
    <Router>
      <div className="App">
        <Header isAdminMode={isAdminMode} setIsAdminMode={setIsAdminMode} />
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <TasksPage 
                  isAdminMode={isAdminMode} 
                  setIsAdminMode={setIsAdminMode} 
                />
              } 
            />
            <Route 
              path="/task/:taskId" 
              element={
                <TaskDetailPage 
                  isAdminMode={isAdminMode} 
                  setIsAdminMode={setIsAdminMode} 
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;