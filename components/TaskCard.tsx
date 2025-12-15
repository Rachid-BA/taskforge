import React, { useState } from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { PRIORITY_COLORS } from '../constants';
import { MoreHorizontal, Calendar, ArrowRight, Trash2, CheckSquare, Tag } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onMoveTask, onUpdateTask, onDeleteTask }) => {
  const [showActions, setShowActions] = useState(false);

  const nextStatus = {
    [TaskStatus.TODO]: TaskStatus.IN_PROGRESS,
    [TaskStatus.IN_PROGRESS]: TaskStatus.REVIEW,
    [TaskStatus.REVIEW]: TaskStatus.DONE,
    [TaskStatus.DONE]: TaskStatus.TODO, // Cycle back or handle differently
  };

  const completedSubtasks = task.subtasks.filter(s => s.completed).length;
  const totalSubtasks = task.subtasks.length;
  const progress = totalSubtasks === 0 ? 0 : (completedSubtasks / totalSubtasks) * 100;

  return (
    <div 
      className="bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 rounded-lg p-4 shadow-sm transition-all group relative"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${PRIORITY_COLORS[task.priority]}`}>
          {task.priority}
        </span>
        {showActions && (
          <div className="absolute top-2 right-2 flex gap-1 bg-slate-800 p-1 rounded-md shadow-lg border border-slate-700 z-10">
             <button 
              onClick={() => onDeleteTask(task.id)}
              className="p-1 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
            <button 
              onClick={() => onMoveTask(task.id, nextStatus[task.status])}
              className="p-1 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 rounded"
              title="Advance"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>

      <h3 className="font-semibold text-slate-100 mb-1 leading-tight">{task.title}</h3>
      <p className="text-xs text-slate-400 mb-3 line-clamp-2">{task.description}</p>

      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {task.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-[10px] text-slate-400 bg-slate-900/50 px-1.5 py-0.5 rounded border border-slate-700/50 flex items-center gap-1">
              {tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="text-[10px] text-slate-500 px-1">+ {task.tags.length - 3}</span>
          )}
        </div>
      )}

      {task.subtasks.length > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-[10px] text-slate-400 mb-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-slate-500 text-xs mt-2 pt-2 border-t border-slate-700/50">
         <div className="flex items-center gap-1.5">
           <CheckSquare size={12} />
           <span>{completedSubtasks}/{totalSubtasks}</span>
         </div>
         <div className="flex items-center gap-1.5">
           <Calendar size={12} />
           <span>{new Date(task.createdAt).toLocaleDateString()}</span>
         </div>
      </div>
    </div>
  );
};