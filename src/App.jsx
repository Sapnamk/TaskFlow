import React, { useEffect, useState } from 'react';
import Taskform from '../Components/Taskform';
import Tasklist from '../Components/Tasklist';
import Progresstaskbar from '../Components/Progresstaskbar';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearTasks = () => {
    setTasks([]);
  };

 return (
    <div className="app">
      <h1 className="logo">TaskFlow</h1>
      <p className="tagline">Organize • Prioritize • Achieve</p>

      <Taskform addTask={addTask} />

      <div className="stats">
        <div className="card">
          <h3>{tasks.length}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="card">
          <h3>{tasks.filter((t) => t.completed).length}</h3>
          <p>Completed</p>
        </div>

        <div className="card">
          <h3>{tasks.filter((t) => !t.completed).length}</h3>
          <p>Pending</p>
        </div>
      </div>

      <Tasklist
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <Progresstaskbar tasks={tasks} />

      {tasks.length > 0 && (
        <button onClick={clearTasks} className="clear-btn">
          Clear All Tasks
        </button>
      )}
    </div>
  );
}