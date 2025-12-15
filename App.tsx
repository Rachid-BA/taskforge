import React, { useState, useEffect } from 'react';
import { LayoutDashboard, CheckSquare, Settings, Plus, BarChart3, Bot } from 'lucide-react';
import { Task, TaskStatus, TaskPriority, ViewMode } from './types';
import { INITIAL_TASKS } from './constants';
import { TaskBoard } from './components/TaskBoard';
import { TaskStats } from './components/TaskStats';
import { CreateTaskModal } from './components/CreateTaskModal';
import { SidebarItem } from './components/SidebarItem';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('taskforge-tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.BOARD);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'board' | 'stats'>('board');

  useEffect(() => {
    localStorage.setItem('taskforge-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
    setIsModalOpen(false);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const handleMoveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <CheckSquare className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">TaskForge</h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Board" 
            isActive={activeTab === 'board'} 
            onClick={() => setActiveTab('board')} 
          />
          <SidebarItem 
            icon={<BarChart3 size={20} />} 
            label="Analytics" 
            isActive={activeTab === 'stats'} 
            onClick={() => setActiveTab('stats')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-indigo-400 mb-2">
              <Bot size={16} />
              <span className="text-xs font-semibold uppercase">AI Powered</span>
            </div>
            <p className="text-xs text-slate-400">
              Use Gemini to break down complex tasks instantly.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between px-6 z-10">
          <div className="md:hidden flex items-center gap-2">
             <div className="bg-indigo-600 p-1.5 rounded">
                <CheckSquare className="w-5 h-5 text-white" />
             </div>
             <span className="font-bold">TaskForge</span>
          </div>
          <div className="hidden md:block">
            <h2 className="text-lg font-medium text-slate-200">
              {activeTab === 'board' ? 'Task Board' : 'Analytics Overview'}
            </h2>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">New Task</span>
            <span className="sm:hidden">Add</span>
          </button>
        </header>

        {/* View Area */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-950 p-4 md:p-6 relative">
          {activeTab === 'board' ? (
            <TaskBoard 
              tasks={tasks} 
              onMoveTask={handleMoveTask} 
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          ) : (
            <TaskStats tasks={tasks} />
          )}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <CreateTaskModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleAddTask} 
        />
      )}
    </div>
  );
};

export default App;