```tsx{path=src/types.ts}
export type Priority = 'low' | 'medium' | 'high';
export type ColumnId = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  column: ColumnId;
  createdAt: number;
  tags: string[];
}

export interface Column {
  id: ColumnId;
  title: string;
  color: string;
  badgeColor: string;
}
```

```tsx{path=src/data/initialTasks.ts}
import { Task, Column } from '../types';

export const COLUMNS: Column[] = [
  { id: 'todo', title: 'To Do', color: 'border-t-amber-500', badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-200' },
  { id: 'doing', title: 'In Progress', color: 'border-t-emerald-500', badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-200' },
  { id: 'done', title: 'Completed', color: 'border-t-indigo-500', badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-200' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Redesign Landing Page',
    description: 'Update the hero section with the new value proposition and high-res product mockups.',
    priority: 'high',
    column: 'todo',
    createdAt: Date.now() - 3600000 * 24,
    tags: ['Design', 'Marketing'],
  },
  {
    id: '2',
    title: 'Implement OAuth Authentication',
    description: 'Add Google and GitHub social login providers using Supabase auth flow.',
    priority: 'high',
    column: 'doing',
    createdAt: Date.now() - 3600000 * 12,
    tags: ['Backend', 'Security'],
  },
  {
    id: '3',
    title: 'Setup CI/CD Pipeline',
    description: 'Configure GitHub Actions to automatically run unit tests and deploy preview builds to Vercel.',
    priority: 'medium',
    column: 'todo',
    createdAt: Date.now() - 3600000 * 48,
    tags: ['DevOps'],
  },
  {
    id: '4',
    title: 'Write API Documentation',
    description: 'Document all REST endpoints using OpenAPI/Swagger spec with interactive examples.',
    priority: 'low',
    column: 'done',
    createdAt: Date.now() - 3600000 * 72,
    tags: ['Docs'],
  },
];
```

```tsx{path=src/components/TaskCard.tsx}
import { Task, ColumnId } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Trash2, Calendar, AlertCircle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onMove: (taskId: string, targetColumn: ColumnId) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  const getPriorityBadge = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive" className="text-[10px] px-1.5 py-0">High</Badge>;
      case 'medium':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none text-[10px] px-1.5 py-0">Medium</Badge>;
      case 'low':
        return <Badge variant="secondary" className="text-[10px] px-1.5 py-0">Low</Badge>;
    }
  };

  const getMoveTargets = (current: ColumnId): { left?: ColumnId; right?: ColumnId } => {
    if (current === 'todo') return { right: 'doing' };
    if (current === 'doing') return { left: 'todo', right: 'done' };
    if (current === 'done') return { left: 'doing' };
    return {};
  };

  const targets = getMoveTargets(task.column);

  return (
    <Card className="group hover:shadow-md transition-all duration-200 border-slate-200 bg-white/90 backdrop-blur-sm rounded-xl">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {getPriorityBadge(task.priority)}
            {task.tags.map((tag) => (
              <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                #{tag}
              </span>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-6 w-6 text-slate-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Delete task"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="space-y-1">
          <h4 className="font-semibold text-slate-800 text-sm leading-snug">{task.title}</h4>
          {task.description && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-slate-400">
          <div className="flex items-center gap-1 text-[11px]">
            <Calendar className="h-3 w-3" />
            <span>{new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>

          <div className="flex items-center gap-1">
            {targets.left && (
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 rounded-lg border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                onClick={() => onMove(task.id, targets.left!)}
                title={`Move to ${targets.left === 'todo' ? 'To Do' : 'In Progress'}`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </Button>
            )}
            {targets.right && (
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 rounded-lg border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                onClick={() => onMove(task.id, targets.right!)}
                title={`Move to ${targets.right === 'doing' ? 'In Progress' : 'Completed'}`}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/NewTaskDialog.tsx}
import { useState } from 'react';
import { Task, Priority, ColumnId } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Tag } from 'lucide-react';

interface NewTaskDialogProps {
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  defaultColumn?: ColumnId;
}

export function NewTaskDialog({ onAddTask, defaultColumn = 'todo' }: NewTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [column, setColumn] = useState<ColumnId>(defaultColumn);
  const [tagInput, setTagInput] = useState('Feature');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      column,
      tags: tags.length ? tags : ['General'],
    });

    // Reset
    setTitle('');
    setDescription('');
    setPriority('medium');
    setTagInput('Feature');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm gap-2 font-medium rounded-xl">
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[460px] rounded-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-800">Create New Task</DialogTitle>
            <DialogDescription className="text-slate-500">
              Add a new task to your kanban board. Organize with priorities and tags.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Task Title *
              </Label>
              <Input
                id="title"
                placeholder="e.g. Optimize database queries"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="rounded-xl border-slate-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Add any relevant context, requirements or notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl border-slate-200 resize-none h-24"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Target Column
                </Label>
                <div className="flex gap-2">
                  <select
                    value={column}
                    onChange={(e) => setColumn(e.target.value as ColumnId)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="todo">To Do</option>
                    <option value="doing">In Progress</option>
                    <option value="done">Completed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Tag className="h-3 w-3" /> Tags (comma sep)
                </Label>
                <Input
                  id="tags"
                  placeholder="Design, Bug, API"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  className="rounded-xl border-slate-200"
                />
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Priority Level
              </Label>
              <RadioGroup
                value={priority}
                onValueChange={(val) => setPriority(val as Priority)}
                className="flex gap-4 pt-1"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="text-sm font-normal text-slate-600 cursor-pointer">Low</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="text-sm font-normal text-slate-600 cursor-pointer">Medium</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="text-sm font-normal text-slate-600 cursor-pointer text-red-600 font-medium">High</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
              Create Task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/ColumnView.tsx}
import { Column, Task, ColumnId } from '../types';
import { TaskCard } from './TaskCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface ColumnViewProps {
  column: Column;
  tasks: Task[];
  onMoveTask: (taskId: string, targetColumn: ColumnId) => void;
  onDeleteTask: (taskId: string) => void;
  onOpenQuickAdd: (columnId: ColumnId) => void;
}

export function ColumnView({ column, tasks, onMoveTask, onDeleteTask, onOpenQuickAdd }: ColumnViewProps) {
  return (
    <div className="flex flex-col h-full bg-slate-100/80 rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden backdrop-blur-md">
      {/* Column Header */}
      <div className={`p-4 border-b border-slate-200/60 bg-white/60 flex items-center justify-between border-t-4 ${column.color}`}>
        <div className="flex items-center gap-2.5">
          <h3 className="font-bold text-slate-800 text-sm tracking-wide">{column.title}</h3>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${column.badgeColor}`}>
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onOpenQuickAdd(column.id)}
          className="h-7 w-7 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-lg"
          title={`Add task to ${column.title}`}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Task List Container */}
      <div className="flex-1 p-3 overflow-y-auto space-y-3 min-h-[350px] max-h-[calc(100vh-280px)]">
        {tasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 my-2">
            <p className="text-xs font-medium text-slate-400 mb-2">No tasks in {column.title}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenQuickAdd(column.id)}
              className="text-xs h-7 border-slate-200 text-slate-600 hover:bg-white rounded-lg"
            >
              <Plus className="h-3 w-3 mr-1" /> Add task
            </Button>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={onMoveTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useMemo } from 'react';
import { Task, ColumnId } from './types';
import { COLUMNS, INITIAL_TASKS } from './data/initialTasks';
import { ColumnView } from './components/ColumnView';
import { NewTaskDialog } from './components/NewTaskDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Kanban, Search, CheckCircle2, Clock, AlertCircle, RotateCcw } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('kanban_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TASKS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem('kanban_tasks', JSON.stringify(newTasks));
  };

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: Date.now(),
    };
    saveTasks([newTask, ...tasks]);
    toast.success('Task created successfully!');
  };

  const handleMoveTask = (taskId: string, targetColumn: ColumnId) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        return { ...t, column: targetColumn };
      }
      return t;
    });
    saveTasks(updated);
    const colName = COLUMNS.find((c) => c.id === targetColumn)?.title;
    toast.info(`Task moved to ${colName}`);
  };

  const handleDeleteTask = (taskId: string) => {
    const taskToDelete = tasks.find(t => t.id === taskId);
    const updated = tasks.filter((t) => t.id !== taskId);
    saveTasks(updated);
    toast.error('Task deleted', {
      description: taskToDelete?.title,
      action: {
        label: 'Undo',
        onClick: () => {
          if (taskToDelete) {
            saveTasks([...tasks]);
            toast.success('Task restored');
          }
        }
      }
    });
  };

  const handleResetData = () => {
    saveTasks(INITIAL_TASKS);
    toast.success('Board reset to demo data');
  };

  // Filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority;

      return matchesSearch && matchesPriority;
    });
  }, [tasks, searchQuery, selectedPriority]);

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.column === 'done').length;
  const inProgressTasks = tasks.filter((t) => t.column === 'doing').length;
  const todoTasks = tasks.filter((t) => t.column === 'todo').length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      <Toaster position="bottom-right" richColors />

      {/* Top Navigation / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Kanban className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-tight flex items-center gap-2">
                TaskFlow <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">Kanban MVP</span>
              </h1>
              <p className="text-xs text-slate-500">Manage your workflow effortlessly</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetData}
              className="text-xs text-slate-600 border-slate-200 hover:bg-slate-100 rounded-xl h-9 hidden sm:flex gap-1.5"
              title="Reset demo data"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </Button>
            <NewTaskDialog onAddTask={handleAddTask} />
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        
        {/* Analytics & Search Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Quick Metrics */}
          <div className="md:col-span-2 grid grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">To Do</p>
                <p className="text-base font-bold text-slate-800">{todoTasks}</p>
              </div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">In Progress</p>
                <p className="text-base font-bold text-slate-800">{inProgressTasks}</p>
              </div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Done ({completionRate}%)</p>
                <p className="text-base font-bold text-slate-800">{completedTasks}</p>
              </div>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="md:col-span-2 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search tasks, descriptions or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white rounded-xl border-slate-200 h-11 text-sm shadow-xs"
              />
            </div>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Kanban Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-start">
          {COLUMNS.map((column) => {
            const columnTasks = filteredTasks.filter((t) => t.column === column.id);
            return (
              <ColumnView
                key={column.id}
                column={column}
                tasks={columnTasks}
                onMoveTask={handleMoveTask}
                onDeleteTask={handleDeleteTask}
                onOpenQuickAdd={(colId) => {
                  // Trigger quick creation preset
                  handleAddTask({
                    title: `New task in ${column.title}`,
                    description: '',
                    priority: 'medium',
                    column: colId,
                    tags: ['Task'],
                  });
                }}
              />
            );
          })}
        </div>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-400 mt-auto">
        <p>TaskFlow Kanban Board • Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}
```