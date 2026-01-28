
import React, { useState } from 'react';
import { THEMES } from '../constants';
import { ThemeMode, Todo } from '../types';

interface TodoListProps {
  theme: ThemeMode;
}

const TodoList: React.FC<TodoListProps> = ({ theme }) => {
  const t = THEMES[theme];
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([{ id: Date.now().toString(), text: newTodo, completed: false }, ...todos]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className={`p-6 rounded-2xl ${t.card} border ${t.border} transition-colors flex flex-col h-full`}>
      <h3 className={`font-bold ${t.text} mb-4`}>Learning Roadmap</h3>
      
      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="New task..."
          className={`flex-1 px-4 py-2 rounded-xl text-sm border ${t.border} bg-transparent outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
        <button type="submit" className={`p-2 rounded-xl text-white ${t.primary}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </form>

      <div className="space-y-3 overflow-y-auto flex-1 custom-scrollbar max-h-64 pr-2">
        {todos.length === 0 ? (
          <p className={`text-center py-8 text-sm opacity-50 ${t.text}`}>Your roadmap is empty.</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`group flex items-center justify-between p-3 rounded-xl border ${t.border} hover:shadow-sm transition-all`}>
              <div className="flex items-center gap-3 overflow-hidden">
                <button onClick={() => toggleTodo(todo.id)} className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${todo.completed ? 'bg-green-500 border-green-500' : 'border-slate-300'}`}>
                  {todo.completed && <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
                </button>
                <span className={`text-sm truncate ${todo.completed ? 'line-through opacity-50' : ''} ${t.text}`}>
                  {todo.text}
                </span>
              </div>
              <button onClick={() => deleteTodo(todo.id)} className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;
