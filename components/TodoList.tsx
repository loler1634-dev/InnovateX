
import React, { useState } from 'react';
import type { Task } from '../types';
import CheckIcon from './icons/CheckIcon';
import TrashIcon from './icons/TrashIcon';

const TodoList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Complete Math Homework', completed: false },
    { id: 2, text: 'Read Chapter 3 of Physics', completed: true },
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: newTaskText.trim(),
        completed: false,
      };
      setTasks([newTask, ...tasks]);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg border border-gray-700/50">
      <h2 className="text-xl font-bold mb-4 text-cyan-300">To-Do List</h2>
      
      <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-grow bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
        />
        <button type="submit" className="bg-cyan-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400">
          Add
        </button>
      </form>
      
      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
        <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>

      <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex items-center justify-between bg-gray-700/50 p-3 rounded-lg group transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <button onClick={() => toggleTask(task.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed ? 'border-cyan-400 bg-cyan-400' : 'border-gray-500'}`}>
                {task.completed && <CheckIcon />}
              </button>
              <span className={`transition-colors ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                {task.text}
              </span>
            </div>
            <button onClick={() => deleteTask(task.id)} className="text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
