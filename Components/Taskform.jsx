import React, { useState } from 'react';

export default function Taskform({ addTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handlesubmit = (e) => {
    e.preventDefault();

    if (task.trim() === '') return;

    addTask({
      text: task,
      priority,
      category,
      completed: false,
    });

    // Reset
    setTask('');
    setPriority('Medium');
    setCategory('General');
  };

  return (
    <form className="task-form" onSubmit={handlesubmit}>
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <div>
        <select
          className="selectstyle"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          className="selectstyle"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>

        <button type="submit">Add Task</button>
      </div>
    </form>
  );
}