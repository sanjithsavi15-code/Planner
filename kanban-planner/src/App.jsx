import React, { useState, useEffect } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';

const COLUMNS = ['To Do', 'In Progress', 'Completed'];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('kanban-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (column) => {
    const newTask = {
      id: Date.now().toString(),
      title: '',
      status: column,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const updateTaskTitle = (id, newTitle) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, title: newTitle } : t));
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDrop = (e, targetColumn) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: targetColumn } : t));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen p-8 font-sans text-slate-800 bg-todo-bgbam">
      <header className="mb-10 flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Project Planner</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {COLUMNS.map(col => (
          <div 
            key={col} 
            className="flex flex-col gap-4 bg-[#e2e8f0] p-4 rounded-xl shadow-inner min-h-"
            onDrop={(e) => handleDrop(e, col)}
            onDragOver={handleDragOver}
          >
            <div className="flex justify-between items-center px-2">
              <h2 className="font-semibold text-slate-600 uppercase text-sm tracking-widest">{col}</h2>
              <span className="bg-slate-300 px-2 py-0.5 rounded-full text-xs font-bold text-slate-600">
                {tasks.filter(t => t.status === col).length}
              </span>
            </div>
            
            <div className="flex flex-col gap-3">
              {tasks.filter(t => t.status === col).map(task => (
                <div 
                  key={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-2">
                    <GripVertical size={16} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <input 
                      className="bg-transparent border-none focus:outline-none focus:ring-0 font-medium text-slate-700 w-full placeholder:text-slate-300"
                      value={task.title}
                      placeholder="Type a task..."
                      onChange={(e) => updateTaskTitle(task.id, e.target.value)}
                    />
                    
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="p-1 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              
              <button 
                onClick={() => addTask(col)}
                className="w-full py-3 mt-2 border-2 border-dashed border-slate-400 rounded-lg text-slate-500 hover:text-todo-blue hover:border-todo-blue hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-medium"
              >
                <Plus size={18} /> Add Task
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}