import React from 'react'

export default function Tasklist({tasks,updateTask,deleteTask}) {
  const toggleComplete = (index) => {
    const updatedTask = {...tasks[index], completed: !tasks[index].completed}
    updateTask(updatedTask, index)
  }
  
  return (
    <ul className='task-list'>
      {tasks.map((task,index) => (
        <li key = {index} id='list'>
          <div className='tasks-info'>
              <p className={task.completed ? "completed-task" : ""}>{task.text}</p>
              <div className='task-tags'>
                    
                    <span className="priority">
                        {{
                          High: "🔴 High",
                          Medium: "🟡 Medium",
                          Low: "🟢 Low",
                        }[task.priority]}
                      </span>
                    <span className="category">
                      {task.category === "General" && "📂 General"}
                      {task.category === "Work" && "💼 Work"}
                      {task.category === "Personal" && "👤 Personal"}
                    </span>

              </div>
          </div>

          <div>
              <button onClick={() => toggleComplete(index)} id='completebutton'>
                {task.completed ? "⟲ Undo" : "✓ Complete"}</button>
              <button onClick={() => deleteTask(index)} id='deletebutton'>🗑 Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}