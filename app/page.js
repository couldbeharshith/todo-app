'use client';
import React, { useState, useEffect } from 'react';
import { Check, Plus, Trash2, CheckCircle2, Circle, List, CheckSquare, Palette } from 'lucide-react';

const themes = {
  sunset: {
    name: 'Sunset Bliss',
    gradient: 'from-orange-400 via-rose-400 to-purple-500',
    textColor: 'text-gray-900'
  },
  ocean: {
    name: 'Ocean Depths',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    textColor: 'text-white'
  },
  forest: {
    name: 'Forest Dreams',
    gradient: 'from-emerald-400 via-teal-500 to-green-600',
    textColor: 'text-gray-900'
  },
  lavender: {
    name: 'Lavender Fields',
    gradient: 'from-purple-300 via-pink-300 to-indigo-400',
    textColor: 'text-gray-900'
  },
  midnight: {
    name: 'Midnight Aurora',
    gradient: 'from-slate-800 via-purple-900 to-indigo-900',
    textColor: 'text-white'
  },
  peach: {
    name: 'Peach Sorbet',
    gradient: 'from-amber-300 via-orange-300 to-rose-400',
    textColor: 'text-gray-900'
  },
  neon: {
    name: 'Neon Nights',
    gradient: 'from-fuchsia-500 via-purple-600 to-blue-600',
    textColor: 'text-white'
  },
  mint: {
    name: 'Mint Fresh',
    gradient: 'from-teal-300 via-cyan-300 to-blue-400',
    textColor: 'text-gray-900'
  }
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState('active');
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [currentTheme, setCurrentTheme] = useState('sunset');
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todo-active-tasks');
    const savedCompleted = localStorage.getItem('todo-completed-tasks');
    const savedTheme = localStorage.getItem('todo-theme');
    
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedCompleted) setCompletedTasks(JSON.parse(savedCompleted));
    if (savedTheme) setCurrentTheme(savedTheme);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('todo-active-tasks', JSON.stringify(tasks));
    localStorage.setItem('todo-completed-tasks', JSON.stringify(completedTasks));
    localStorage.setItem('todo-theme', currentTheme);
  }, [tasks, completedTasks, currentTheme]);

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask.trim(),
        createdAt: new Date().toISOString()
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const deleteTask = (id, isCompleted = false) => {
    if (isCompleted) {
      setCompletedTasks(completedTasks.filter(task => task.id !== id));
    } else {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  const completeTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const completedTask = {
        ...task,
        completedAt: new Date().toISOString()
      };
      setCompletedTasks([completedTask, ...completedTasks]);
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const uncompleteTask = (id) => {
    const task = completedTasks.find(t => t.id === id);
    if (task) {
      const { completedAt, ...activeTask } = task;
      setTasks([...tasks, activeTask]);
      setCompletedTasks(completedTasks.filter(t => t.id !== id));
    }
  };

  const theme = themes[currentTheme];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.gradient} p-4 sm:p-6 md:p-8 transition-all duration-500`}>
      {/* Theme Selector Button */}
      <div className="max-w-4xl mx-auto mb-4 flex justify-end">
        <button
          onClick={() => setShowThemeSelector(!showThemeSelector)}
          className={`backdrop-blur-xl bg-white/30 hover:bg-white/40 rounded-2xl px-6 py-3 shadow-lg border border-white/40 ${theme.textColor} font-medium transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2`}
        >
          <Palette className="w-5 h-5" />
          Change Theme
        </button>
      </div>

      {/* Theme Selector Modal */}
      {showThemeSelector && (
        <div className="max-w-4xl mx-auto mb-6">
          <div className="backdrop-blur-xl bg-white/30 rounded-3xl p-6 shadow-lg border border-white/40">
            <h3 className={`text-xl font-semibold mb-4 ${theme.textColor}`}>Choose Your Theme</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(themes).map(([key, themeOption]) => (
                <button
                  key={key}
                  onClick={() => {
                    setCurrentTheme(key);
                    setShowThemeSelector(false);
                  }}
                  className={`relative p-4 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 ${
                    currentTheme === key ? 'ring-4 ring-white/60' : ''
                  }`}
                >
                  <div className={`h-20 rounded-xl bg-gradient-to-br ${themeOption.gradient} mb-2`}></div>
                  <p className={`text-sm font-medium ${theme.textColor}`}>{themeOption.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="max-w-4xl mx-auto mb-6">
        <div className="backdrop-blur-xl bg-white/30 rounded-3xl p-2 shadow-lg border border-white/40">
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage('active')}
              className={`flex-1 py-3 px-6 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                currentPage === 'active'
                  ? `bg-white/50 ${theme.textColor} shadow-lg`
                  : `${theme.textColor} opacity-70 hover:opacity-100 hover:bg-white/20`
              }`}
            >
              <List className="w-5 h-5" />
              Active Tasks
              {tasks.length > 0 && (
                <span className="bg-white/40 px-2 py-0.5 rounded-full text-sm font-bold">
                  {tasks.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentPage('completed')}
              className={`flex-1 py-3 px-6 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                currentPage === 'completed'
                  ? `bg-white/50 ${theme.textColor} shadow-lg`
                  : `${theme.textColor} opacity-70 hover:opacity-100 hover:bg-white/20`
              }`}
            >
              <CheckSquare className="w-5 h-5" />
              Completed
              {completedTasks.length > 0 && (
                <span className="bg-white/40 px-2 py-0.5 rounded-full text-sm font-bold">
                  {completedTasks.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto">
        {currentPage === 'active' ? (
          <div className="space-y-4">
            <div className="backdrop-blur-xl bg-white/30 rounded-3xl p-6 shadow-lg border border-white/40">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="What needs to be done?"
                  className={`flex-1 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl px-6 py-4 ${theme.textColor} placeholder-gray-600 placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-white/60 transition-all font-medium`}
                />
                <button
                  onClick={addTask}
                  className={`bg-white/40 hover:bg-white/50 backdrop-blur-sm border border-white/50 ${theme.textColor} rounded-2xl px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2`}
                >
                  <Plus className="w-5 h-5" />
                  Add
                </button>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/30 rounded-3xl shadow-lg border border-white/40 overflow-hidden">
              {tasks.length === 0 ? (
                <div className={`p-12 text-center ${theme.textColor} opacity-60`}>
                  <Circle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-semibold">No active tasks</p>
                  <p className="text-sm mt-2">Add a task to get started!</p>
                </div>
              ) : (
                <div className="divide-y divide-white/20">
                  {tasks.map((task, index) => (
                    <div
                      key={task.id}
                      className="p-6 hover:bg-white/20 transition-all duration-300 group"
                      style={{
                        animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => completeTask(task.id)}
                          className={`flex-shrink-0 w-7 h-7 rounded-full border-2 ${theme.textColor} border-opacity-60 hover:border-opacity-100 transition-all duration-300 hover:scale-110 flex items-center justify-center group-hover:bg-white/30`}
                        >
                          <Check className={`w-4 h-4 ${theme.textColor} opacity-0 group-hover:opacity-100 transition-opacity`} />
                        </button>
                        <span className={`flex-1 ${theme.textColor} text-lg font-medium`}>{task.text}</span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className={`flex-shrink-0 p-2 rounded-xl hover:bg-red-500/40 ${theme.textColor} opacity-60 hover:opacity-100 transition-all duration-300 opacity-0 group-hover:opacity-100`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="backdrop-blur-xl bg-white/30 rounded-3xl shadow-lg border border-white/40 overflow-hidden">
            {completedTasks.length === 0 ? (
              <div className={`p-12 text-center ${theme.textColor} opacity-60`}>
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold">No completed tasks yet</p>
                <p className="text-sm mt-2">Complete tasks to see them here!</p>
              </div>
            ) : (
              <div className="divide-y divide-white/20">
                {completedTasks.map((task, index) => (
                  <div
                    key={task.id}
                    className="p-6 hover:bg-white/20 transition-all duration-300 group"
                    style={{
                      animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => uncompleteTask(task.id)}
                        className={`flex-shrink-0 w-7 h-7 rounded-full bg-white/60 hover:bg-white/80 transition-all duration-300 hover:scale-110 flex items-center justify-center`}
                      >
                        <Check className="w-4 h-4 text-green-700" />
                      </button>
                      <span className={`flex-1 ${theme.textColor} opacity-70 text-lg line-through decoration-2 font-medium`}>
                        {task.text}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id, true)}
                        className={`flex-shrink-0 p-2 rounded-xl hover:bg-red-500/40 ${theme.textColor} opacity-60 hover:opacity-100 transition-all duration-300 opacity-0 group-hover:opacity-100`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    {task.completedAt && (
                      <div className={`ml-11 mt-2 ${theme.textColor} opacity-50 text-sm font-medium`}>
                        Completed {new Date(task.completedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}