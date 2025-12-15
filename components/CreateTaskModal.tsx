import React, { useState } from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { generateTaskDetails } from '../services/geminiService';
import { Bot, Loader2, X, Sparkles, Tag, Plus } from 'lucide-react';

interface CreateTaskModalProps {
  onClose: () => void;
  onSave: (task: Task) => void;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [isGenerating, setIsGenerating] = useState(false);
  const [subtasks, setSubtasks] = useState<{title: string, id: string}[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const handleGenerateAI = async () => {
    if (!title.trim()) return;
    setIsGenerating(true);
    const data = await generateTaskDetails(title);
    if (data) {
      setDescription(data.description);
      const newSubtasks = data.subtasks.map(t => ({
          id: Math.random().toString(36).substr(2, 9),
          title: t
      }));
      setSubtasks(newSubtasks);
      if (data.prioritySuggestion && Object.values(TaskPriority).includes(data.prioritySuggestion as TaskPriority)) {
        setPriority(data.prioritySuggestion as TaskPriority);
      }
      if (data.tags && Array.isArray(data.tags)) {
        setTags(data.tags);
      }
    }
    setIsGenerating(false);
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      priority,
      status: TaskStatus.TODO,
      subtasks: subtasks.map(s => ({ ...s, completed: false })),
      createdAt: Date.now(),
      tags
    };
    onSave(newTask);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur z-10 flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white">New Task</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Task Title</label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Update Landing Page"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
              <button
                type="button"
                onClick={handleGenerateAI}
                disabled={isGenerating || !title.trim()}
                className="bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/50 text-indigo-400 px-3 py-2 rounded-lg flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                <span className="text-sm font-medium">AI Assist</span>
              </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">
              Enter a title and click AI Assist to auto-generate details, subtasks, and tags.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task details..."
              rows={3}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-slate-300 mb-1.5">Priority</label>
               <div className="flex gap-2 bg-slate-950 p-1 rounded-lg border border-slate-700 inline-flex w-full">
                 {(Object.values(TaskPriority) as TaskPriority[]).map((p) => (
                   <button
                     key={p}
                     type="button"
                     onClick={() => setPriority(p)}
                     className={`flex-1 px-2 py-1.5 rounded-md text-xs font-medium transition-all ${
                       priority === p 
                         ? 'bg-indigo-600 text-white shadow' 
                         : 'text-slate-400 hover:text-white'
                     }`}
                   >
                     {p}
                   </button>
                 ))}
               </div>
            </div>
            
            <div>
               <label className="block text-sm font-medium text-slate-300 mb-1.5">Tags</label>
               <div className="flex gap-2">
                 <input
                   type="text"
                   value={newTag}
                   onChange={(e) => setNewTag(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                   placeholder="Add tag..."
                   className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                 />
                 <button 
                   type="button"
                   onClick={handleAddTag}
                   className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded-lg transition-colors"
                 >
                   <Plus size={18} />
                 </button>
               </div>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 bg-slate-800 text-indigo-300 border border-slate-700 px-2 py-1 rounded-md text-xs">
                  <Tag size={10} />
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="hover:text-white ml-1">
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {subtasks.length > 0 && (
             <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800">
               <h4 className="text-xs font-semibold text-slate-400 uppercase mb-2">Suggested Subtasks</h4>
               <ul className="space-y-1">
                 {subtasks.map(st => (
                   <li key={st.id} className="flex items-center gap-2 text-sm text-slate-300">
                     <div className="w-1 h-1 rounded-full bg-indigo-500"></div>
                     {st.title}
                   </li>
                 ))}
               </ul>
             </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 sticky bottom-0 bg-slate-900 z-10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};