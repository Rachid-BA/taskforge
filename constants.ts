import { Task, TaskPriority, TaskStatus } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design System Architecture',
    description: 'Define the core component library and color palette for the new dashboard.',
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.HIGH,
    subtasks: [
      { id: 's1', title: 'Research color theory', completed: true },
      { id: 's2', title: 'Create Figma tokens', completed: false },
    ],
    createdAt: Date.now() - 10000000,
    tags: ['Design', 'Core'],
  },
  {
    id: '2',
    title: 'Integrate Gemini API',
    description: 'Implement AI-powered task breakdown features using Google GenAI.',
    status: TaskStatus.TODO,
    priority: TaskPriority.HIGH,
    subtasks: [
        { id: 's3', title: 'Setup API keys', completed: false },
        { id: 's4', title: 'Create service wrapper', completed: false },
    ],
    createdAt: Date.now() - 5000000,
    tags: ['AI', 'Backend'],
  },
  {
    id: '3',
    title: 'User Authentication',
    description: 'Setup JWT based auth flow.',
    status: TaskStatus.DONE,
    priority: TaskPriority.MEDIUM,
    subtasks: [],
    createdAt: Date.now() - 20000000,
    tags: ['Auth'],
  },
  {
    id: '4',
    title: 'Mobile Responsiveness',
    description: 'Ensure the layout works on iPhone and Pixel devices.',
    status: TaskStatus.REVIEW,
    priority: TaskPriority.LOW,
    subtasks: [],
    createdAt: Date.now() - 1000000,
    tags: ['Mobile', 'CSS'],
  }
];

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  [TaskPriority.LOW]: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  [TaskPriority.MEDIUM]: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  [TaskPriority.HIGH]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export const STATUS_COLORS: Record<TaskStatus, string> = {
    [TaskStatus.TODO]: 'bg-slate-800 border-slate-700',
    [TaskStatus.IN_PROGRESS]: 'bg-blue-900/20 border-blue-800',
    [TaskStatus.REVIEW]: 'bg-purple-900/20 border-purple-800',
    [TaskStatus.DONE]: 'bg-green-900/20 border-green-800',
};
