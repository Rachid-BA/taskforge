import React from 'react';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';
import { Circle, Clock, CheckCircle2, ListTodo } from 'lucide-react';

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const STATUS_ICONS: Record<TaskStatus, React.ReactNode> = {
  [TaskStatus.TODO]: <Circle size={18} />,
  [TaskStatus.IN_PROGRESS]: <Clock size={18} />,
  [TaskStatus.REVIEW]: <ListTodo size={18} />,
  [TaskStatus.DONE]: <CheckCircle2 size={18} />,
};

const STATUS_HEADER_COLORS: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: 'text-slate-400',
  [TaskStatus.IN_PROGRESS]: 'text-blue-400',
  [TaskStatus.REVIEW]: 'text-purple-400',
  [TaskStatus.DONE]: 'text-emerald-400',
};

export const TaskColumn: React.FC<TaskColumnProps> = ({ status, tasks, onMoveTask, onUpdateTask, onDeleteTask }) => {
  return (
    <div className="min-w-[300px] flex-1 flex flex-col bg-slate-900/50 rounded-xl border border-slate-800/50 h-full max-h-full overflow-hidden">
      <div className={`p-4 flex items-center justify-between border-b border-slate-800 ${STATUS_HEADER_COLORS[status]}`}>
        <div className="flex items-center gap-2 font-medium">
          {STATUS_ICONS[status]}
          <span>{status}</span>
          <span className="ml-2 bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onMoveTask={onMoveTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
        {tasks.length === 0 && (
          <div className="h-24 border-2 border-dashed border-slate-800 rounded-lg flex items-center justify-center text-slate-600 text-sm italic">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
};