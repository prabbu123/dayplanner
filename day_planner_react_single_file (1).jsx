import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// Single-file Day Planner React component
function DayPlanner() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState('');

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '20px auto', padding: 20, background: '#fff', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 20 }}>Day Planner</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          type='text'
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder='Enter task'
          style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid #ccc' }}
        />
        <button onClick={addTask} style={{ padding: '8px 12px', borderRadius: 8, background: '#007bff', color: '#fff', border: 'none' }}>
          Add
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tasks.map((t, i) => (
          <li key={i} style={{ padding: 8, marginBottom: 8, background: '#f1f1f1', borderRadius: 8 }}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Render the DayPlanner component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <DayPlanner />
  </React.StrictMode>
);
