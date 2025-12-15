import React from 'react';
import { Task, TaskStatus, TaskPriority } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface TaskStatsProps {
  tasks: Task[];
}

export const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const statusData = [
    { name: 'To Do', value: tasks.filter(t => t.status === TaskStatus.TODO).length, color: '#94a3b8' },
    { name: 'In Progress', value: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length, color: '#3b82f6' },
    { name: 'Review', value: tasks.filter(t => t.status === TaskStatus.REVIEW).length, color: '#a855f7' },
    { name: 'Done', value: tasks.filter(t => t.status === TaskStatus.DONE).length, color: '#10b981' },
  ];

  const priorityData = [
    { name: 'Low', count: tasks.filter(t => t.priority === TaskPriority.LOW).length },
    { name: 'Medium', count: tasks.filter(t => t.priority === TaskPriority.MEDIUM).length },
    { name: 'High', count: tasks.filter(t => t.priority === TaskPriority.HIGH).length },
  ];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === TaskStatus.DONE).length;
  const completionRate = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-slate-400 text-sm font-medium mb-1">Total Tasks</h3>
            <p className="text-3xl font-bold text-white">{totalTasks}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-slate-400 text-sm font-medium mb-1">Completed</h3>
            <p className="text-3xl font-bold text-emerald-400">{completedTasks}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-slate-400 text-sm font-medium mb-1">Completion Rate</h3>
            <p className="text-3xl font-bold text-indigo-400">{completionRate}%</p>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl h-[400px]">
             <h3 className="text-lg font-semibold text-slate-200 mb-6">Task Status Distribution</h3>
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={statusData}
                   cx="50%"
                   cy="45%"
                   innerRadius={60}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {statusData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                   ))}
                 </Pie>
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                    itemStyle={{ color: '#f8fafc' }}
                 />
                 <Legend verticalAlign="bottom" height={36} />
               </PieChart>
             </ResponsiveContainer>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl h-[400px]">
             <h3 className="text-lg font-semibold text-slate-200 mb-6">Tasks by Priority</h3>
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={priorityData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                 <XAxis dataKey="name" stroke="#64748b" />
                 <YAxis stroke="#64748b" />
                 <Tooltip 
                    cursor={{fill: '#1e293b'}}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                 />
                 <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={50} />
               </BarChart>
             </ResponsiveContainer>
          </div>
       </div>
    </div>
  );
};