```tsx{path=src/types/task.ts}
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory = 'work' | 'personal' | 'study' | 'health' | 'finance';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  category: TaskCategory;
  dueDate?: string;
  createdAt: string;
}

export type FilterStatus = 'all' | 'active' | 'done';
```

```tsx{path=src/components/TaskStats.tsx}
import { Task } from '@/types/task';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle, Clock, Flame } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface TaskStatsProps {
  tasks: Task[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const highPriorityActive = tasks.filter((t) => !t.completed && t.priority === 'high').length;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <Card className="bg-emerald-950/20 border-emerald-800/30 shadow-sm hover:border-emerald-600/40 transition-colors">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-emerald-400/80 uppercase tracking-wider">Total Tasks</p>
            <p className="text-2xl font-bold text-emerald-100 mt-1">{total}</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-emerald-400/60">
              <Progress value={completionRate} className="h-1.5 w-16 bg-emerald-950" />
              <span>{completionRate}% done</span>
            </div>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
            <Clock className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-cyan-950/20 border-cyan-800/30 shadow-sm hover:border-cyan-600/40 transition-colors">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-400/80 uppercase tracking-wider">Active</p>
            <p className="text-2xl font-bold text-cyan-100 mt-1">{active}</p>
            <p className="text-xs text-cyan-400/60 mt-2">Requires attention</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
            <Circle className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-amber-950/20 border-amber-800/30 shadow-sm hover:border-amber-600/40 transition-colors">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-amber-400/80 uppercase tracking-wider">Completed</p>
            <p className="text-2xl font-bold text-amber-100 mt-1">{completed}</p>
            <p className="text-xs text-amber-400/60 mt-2">Great progress</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-rose-950/20 border-rose-800/30 shadow-sm hover:border-rose-600/40 transition-colors">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-rose-400/80 uppercase tracking-wider">High Priority</p>
            <p className="text-2xl font-bold text-rose-100 mt-1">{highPriorityActive}</p>
            <p className="text-xs text-rose-400/60 mt-2">Urgent pending</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 border border-rose-500/20">
            <Flame className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/TaskForm.tsx}
import { useState } from 'react';
import { Task, TaskPriority, TaskCategory } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Sparkles, X } from 'lucide-react';

interface TaskFormProps {
  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  onCancel?: () => void;
}

export function TaskForm({ onAddTask, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('work');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('work');
    setDueDate('');
    setError('');
  };

  const quickIdeas = [
    'Review weekly sprint goals',
    'Schedule dentist checkup',
    'Read 20 pages of a book',
    'Prepare monthly budget report',
  ];

  return (
    <Card className="border-emerald-900/30 bg-card/90 backdrop-blur shadow-xl mb-8">
      <CardHeader className="pb-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <PlusCircle className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg font-semibold text-foreground">Create New Task</CardTitle>
        </div>
        {onCancel && (
          <Button variant="ghost" size="icon" onClick={onCancel} className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Task Title <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="title"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              className={`bg-background/50 border-input ${error ? 'border-rose-500 focus-visible:ring-rose-500' : ''}`}
            />
            {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Category
              </Label>
              <Select value={category} onValueChange={(val) => setCategory(val as TaskCategory)}>
                <SelectTrigger id="category" className="bg-background/50">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="work">💼 Work</SelectItem>
                  <SelectItem value="personal">🏠 Personal</SelectItem>
                  <SelectItem value="study">📚 Study</SelectItem>
                  <SelectItem value="health">💪 Health</SelectItem>
                  <SelectItem value="finance">💰 Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Priority
              </Label>
              <Select value={priority} onValueChange={(val) => setPriority(val as TaskPriority)}>
                <SelectTrigger id="priority" className="bg-background/50">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">🟢 Low</SelectItem>
                  <SelectItem value="medium">🟡 Medium</SelectItem>
                  <SelectItem value="high">🔴 High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Due Date
              </Label>
              <Input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="bg-background/50 border-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Add any extra notes, links or context..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-background/50 border-input resize-none h-20"
            />
          </div>

          {!title && (
            <div className="pt-2">
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5 font-medium">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> Quick ideas:
              </p>
              <div className="flex flex-wrap gap-2">
                {quickIdeas.map((idea, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTitle(idea)}
                    className="text-xs bg-muted/60 hover:bg-emerald-500/10 hover:text-emerald-400 text-muted-foreground px-2.5 py-1 rounded-md border border-border/50 transition-all text-left"
                  >
                    + {idea}
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end gap-3 pt-2">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 shadow-lg shadow-emerald-600/20">
            Save Task
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
```

```tsx{path=src/components/TaskEditModal.tsx}
import { useState, useEffect } from 'react';
import { Task, TaskPriority, TaskCategory } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

interface TaskEditModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTask: Task) => void;
}

export function TaskEditModal({ task, isOpen, onClose, onSave }: TaskEditModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('work');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setPriority(task.priority);
      setCategory(task.category);
      setDueDate(task.dueDate || '');
      setError('');
    }
  }, [task]);

  if (!task) return null;

  const handleSave = () => {
    if (!title.trim()) {
      setError('Title cannot be empty');
      return;
    }

    onSave({
      ...task,
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">Edit Task</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="edit-title" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Task Title <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              className={`bg-background/50 ${error ? 'border-rose-500' : ''}`}
            />
            {error && <p className="text-xs text-rose-500">{error}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-category" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Category
              </Label>
              <Select value={category} onValueChange={(val) => setCategory(val as TaskCategory)}>
                <SelectTrigger id="edit-category" className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="work">💼 Work</SelectItem>
                  <SelectItem value="personal">🏠 Personal</SelectItem>
                  <SelectItem value="study">📚 Study</SelectItem>
                  <SelectItem value="health">💪 Health</SelectItem>
                  <SelectItem value="finance">💰 Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-priority" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Priority
              </Label>
              <Select value={priority} onValueChange={(val) => setPriority(val as TaskPriority)}>
                <SelectTrigger id="edit-priority" className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">🟢 Low</SelectItem>
                  <SelectItem value="medium">🟡 Medium</SelectItem>
                  <SelectItem value="high">🔴 High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-dueDate" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Due Date
            </Label>
            <Input
              id="edit-dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Description
            </Label>
            <Textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-background/50 resize-none h-20"
            />
          </div>
        </div>
        <DialogFooter className="flex gap-2 sm:justify-end">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/TaskList.tsx}
import { Task, FilterStatus } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle, Calendar, Edit3, Trash2, Tag, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TaskListProps {
  tasks: Task[];
  filter: FilterStatus;
  searchQuery: string;
  categoryFilter: string;
  priorityFilter: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskList({
  tasks,
  filter,
  searchQuery,
  categoryFilter,
  priorityFilter,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskListProps) {
  const filteredTasks = tasks.filter((task) => {
    // Status filter
    if (filter === 'active' && task.completed) return false;
    if (filter === 'done' && !task.completed) return false;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.description?.toLowerCase().includes(query) || false;
      if (!matchTitle && !matchDesc) return false;
    }

    // Category filter
    if (categoryFilter !== 'all' && task.category !== categoryFilter) {
      return false;
    }

    // Priority filter
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
      return false;
    }

    return true;
  });

  const categoryIcons: Record<string, string> = {
    work: '💼',
    personal: '🏠',
    study: '📚',
    health: '💪',
    finance: '💰',
  };

  const priorityColors = {
    low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    high: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  if (filteredTasks.length === 0) {
    return (
      <Card className="border-dashed border-border/60 bg-card/40 py-16 text-center">
        <CardContent className="flex flex-col items-center justify-center space-y-3">
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-lg text-foreground">No tasks found</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              {tasks.length === 0
                ? "You don't have any tasks yet. Create one above to get started!"
                : 'No tasks match your current filter or search criteria.'}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <Card
          key={task.id}
          className={`group transition-all duration-200 border bg-card/80 hover:bg-card hover:shadow-md ${
            task.completed ? 'opacity-70 border-border/40 bg-muted/20' : 'border-border/80'
          }`}
        >
          <CardContent className="p-4 flex items-start gap-4">
            <button
              onClick={() => onToggleComplete(task.id)}
              className="mt-1 text-muted-foreground hover:text-emerald-500 transition-colors focus:outline-none"
              aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
            >
              {task.completed ? (
                <CheckCircle2 className="h-6 w-6 text-emerald-500 fill-emerald-500/10" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground/60 hover:text-emerald-500" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3
                  className={`font-semibold text-base transition-colors ${
                    task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                  }`}
                >
                  {task.title}
                </h3>
                <Badge variant="outline" className={`text-xs capitalize py-0.5 px-2 ${priorityColors[task.priority]}`}>
                  {task.priority}
                </Badge>
                <Badge variant="secondary" className="text-xs py-0.5 px-2 bg-muted/60 text-muted-foreground flex items-center gap-1">
                  <span>{categoryIcons[task.category]}</span>
                  <span className="capitalize">{task.category}</span>
                </Badge>
              </div>

              {task.description && (
                <p className={`text-sm text-muted-foreground/90 mt-1 mb-2 line-clamp-2 ${task.completed ? 'line-through' : ''}`}>
                  {task.description}
                </p>
              )}

              {task.dueDate && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                  <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Due {task.dueDate}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(task)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
                aria-label="Edit task"
              >
                <Edit3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task.id)}
                className="h-8 w-8 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10"
                aria-label="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Task, FilterStatus } from '@/types/task';
import { TaskStats } from '@/components/TaskStats';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { TaskEditModal } from '@/components/TaskEditModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search, CheckSquare, Sparkles, Trash2, ListFilter } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design Q3 product roadmap',
    description: 'Collaborate with design and engineering leads to outline major deliverables for Q3.',
    completed: false,
    priority: 'high',
    category: 'work',
    dueDate: '2025-06-15',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Morning cardio & core workout',
    description: '30 mins treadmill running + 15 mins abdominal strength circuit.',
    completed: true,
    priority: 'medium',
    category: 'health',
    dueDate: '2025-06-10',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Review investment portfolio allocations',
    description: 'Rebalance tech stocks and check quarterly dividend statements.',
    completed: false,
    priority: 'low',
    category: 'finance',
    dueDate: '2025-06-20',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Read TypeScript Advanced Patterns',
    description: 'Focus on conditional types, template literal types, and mapped types.',
    completed: false,
    priority: 'medium',
    category: 'study',
    dueDate: '2025-06-18',
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('zen_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load saved tasks', e);
      }
    }
    return INITIAL_TASKS;
  });

  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    localStorage.setItem('zen_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
    setShowAddForm(false);
  };

  const handleToggleComplete = (id: string) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const handleEditTask = (updatedTask: Task) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500 selection:text-white">
      {/* Decorative gradient top bar */}
      <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30">
              <CheckSquare className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-foreground font-serif">FocusFlow</h1>
                <span className="text-xs bg-emerald-500/10 text-emerald-400 font-medium px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Tasks MVP
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Manage your daily priorities effortlessly.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!showAddForm && (
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-md shadow-emerald-600/20 gap-2"
              >
                <Plus className="h-4 w-4" /> New Task
              </Button>
            )}
            {completedCount > 0 && (
              <Button
                variant="outline"
                onClick={handleClearCompleted}
                className="text-muted-foreground hover:text-rose-400 hover:border-rose-500/30 text-xs gap-1.5"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear Done ({completedCount})
              </Button>
            )}
          </div>
        </header>

        {/* Dashboard Stats */}
        <TaskStats tasks={tasks} />

        {/* New Task Form Drawer / Section */}
        {showAddForm && (
          <TaskForm onAddTask={handleAddTask} onCancel={() => setShowAddForm(false)} />
        )}

        {/* Filters & Search Toolbar */}
        <div className="bg-card/60 backdrop-blur border border-border/60 rounded-2xl p-4 mb-6 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <Tabs value={filter} onValueChange={(val) => setFilter(val as FilterStatus)} className="w-full md:w-auto">
            <TabsList className="grid grid-cols-3 w-full md:w-64 bg-muted/50">
              <TabsTrigger value="all" className="text-xs font-medium">All</TabsTrigger>
              <TabsTrigger value="active" className="text-xs font-medium">Active</TabsTrigger>
              <TabsTrigger value="done" className="text-xs font-medium">Done</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2 w-full md:w-auto flex-wrap md:flex-nowrap">
            <div className="relative flex-1 md:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background/50 h-9 text-xs"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[120px] h-9 text-xs bg-background/50">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="work">💼 Work</SelectItem>
                <SelectItem value="personal">🏠 Personal</SelectItem>
                <SelectItem value="study">📚 Study</SelectItem>
                <SelectItem value="health">💪 Health</SelectItem>
                <SelectItem value="finance">💰 Finance</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[110px] h-9 text-xs bg-background/50">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="low">🟢 Low</SelectItem>
                <SelectItem value="medium">🟡 Medium</SelectItem>
                <SelectItem value="high">🔴 High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Task List Component */}
        <TaskList
          tasks={tasks}
          filter={filter}
          searchQuery={searchQuery}
          categoryFilter={categoryFilter}
          priorityFilter={priorityFilter}
          onToggleComplete={handleToggleComplete}
          onEdit={(task) => setEditingTask(task)}
          onDelete={handleDeleteTask}
        />

        {/* Edit Modal */}
        <TaskEditModal
          task={editingTask}
          isOpen={!!editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleEditTask}
        />

        {/* Footer */}
        <footer className="mt-16 text-center text-xs text-muted-foreground py-6 border-t border-border/40">
          <p>© {new Date().getFullYear()} FocusFlow. Built for high personal productivity.</p>
        </footer>
      </div>
    </div>
  );
}
```