```tsx{path=src/types/task.ts}
export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'all' | 'active' | 'done';
```

```tsx{path=src/components/TaskHeader.tsx}
import React from 'react';
import { CheckSquare } from 'lucide-react';

export function TaskHeader() {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
        <CheckSquare className="h-5 w-5" />
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">My Tasks</h1>
        <p className="text-xs text-slate-500">Organize your day efficiently</p>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/TaskInputForm.tsx}
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface TaskInputFormProps {
  onAddTask: (text: string) => void;
}

export function TaskInputForm({ onAddTask }: TaskInputFormProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="text"
        placeholder="add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 h-11 text-slate-800 placeholder:text-slate-400 rounded-xl"
      />
      <Button 
        type="submit" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-11 px-5 rounded-xl shadow-sm transition-all hover:shadow-md active:scale-95"
      >
        <Plus className="h-4 w-4 mr-1.5" />
        Add
      </Button>
    </form>
  );
}
```

```tsx{path=src/components/TaskFilters.tsx}
import React from 'react';
import { FilterType } from '@/types/task';
import { cn } from '@/lib/utils';

interface TaskFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; done: number };
}

export function TaskFilters({ currentFilter, onFilterChange, counts }: TaskFiltersProps) {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'done', label: 'Done' },
  ];

  return (
    <div className="flex border-b border-slate-200 mb-6 gap-6">
      {filters.map((tab) => {
        const isActive = currentFilter === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onFilterChange(tab.key)}
            className={cn(
              "pb-3 text-sm font-medium transition-colors relative flex items-center gap-1.5",
              isActive 
                ? "text-blue-600 font-semibold" 
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            {tab.label}
            <span className={cn(
              "text-xs px-1.5 py-0.5 rounded-full",
              isActive ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500"
            )}>
              {counts[tab.key]}
            </span>
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
```

```tsx{path=src/components/TaskItem.tsx}
import React, { useState } from 'react';
import { Task } from '@/types/task';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={cn(
      "group flex items-center justify-between p-4 mb-3 rounded-xl border transition-all bg-white",
      task.completed ? "border-slate-100 bg-slate-50/50" : "border-slate-200 shadow-sm hover:border-slate-300"
    )}>
      <div className="flex items-center gap-3.5 flex-1 min-w-0 mr-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="h-5 w-5 rounded-md border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
        />

        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <Input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="h-8 text-sm bg-white"
            />
            <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50" onClick={handleSaveEdit}>
              <Check className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-slate-600" onClick={() => { setEditText(task.text); setIsEditing(false); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <span className={cn(
            "text-sm font-medium transition-all truncate",
            task.completed ? "line-through text-slate-400" : "text-slate-700"
          )}>
            {task.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
            onClick={() => setIsEditing(true)}
            title="Edit task"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
```

```tsx{path=src/components/TaskList.tsx}
import React from 'react';
import { Task } from '@/types/task';
import { TaskItem } from './TaskItem';
import { ClipboardList } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete, onEdit }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="py-12 px-4 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 mb-6">
        <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
          <ClipboardList className="h-6 w-6" />
        </div>
        <p className="text-sm font-medium text-slate-600">No tasks found</p>
        <p className="text-xs text-slate-400 mt-1">Add a new task above to get started</p>
      </div>
    );
  }

  return (
    <div className="mb-6">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
```

```tsx{path=src/components/TaskFooter.tsx}
import React from 'react';

interface TaskFooterProps {
  leftCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export function TaskFooter({ leftCount, completedCount, onClearCompleted }: TaskFooterProps) {
  return (
    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
      <span className="font-medium">
        <strong className="text-slate-800 font-semibold">{leftCount}</strong> {leftCount === 1 ? 'task' : 'tasks'} left
      </span>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-slate-400 hover:text-rose-600 transition-colors font-medium"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Task, FilterType } from '@/types/task';
import { TaskHeader } from '@/components/TaskHeader';
import { TaskInputForm } from '@/components/TaskInputForm';
import { TaskFilters } from '@/components/TaskFilters';
import { TaskList } from '@/components/TaskList';
import { TaskFooter } from '@/components/TaskFooter';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Design new landing page wireframes', completed: false, createdAt: 1 },
    { id: '2', text: 'Review quarterly financial reports', completed: true, createdAt: 2 },
    { id: '3', text: 'Prepare slides for team sync meeting', completed: false, createdAt: 3 },
    { id: '4', text: 'Update dependencies and run security audit', completed: false, createdAt: 4 },
  ]);

  const [filter, setFilter] = useState<FilterType>('all');

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleEditTask = (id: string, newText: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const handleClearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'done') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  const counts = {
    all: tasks.length,
    active: activeCount,
    done: completedCount,
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-start py-12 px-4 sm:px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8">
        <TaskHeader />
        
        <TaskInputForm onAddTask={handleAddTask} />
        
        <TaskFilters 
          currentFilter={filter} 
          onFilterChange={setFilter} 
          counts={counts} 
        />
        
        <TaskList 
          tasks={filteredTasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />
        
        <TaskFooter 
          leftCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={handleClearCompleted}
        />
      </div>
    </div>
  );
}
```