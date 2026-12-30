```tsx{path=src/types/task.ts}
export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'All' | 'Active' | 'Done';
```

```tsx{path=src/components/TaskHeader.tsx}
import { CheckCircle2 } from "lucide-react";

export function TaskHeader() {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
        <CheckCircle2 className="h-6 w-6" />
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">My Tasks</h1>
        <p className="text-sm text-slate-500">Organize your day, one task at a time.</p>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/TaskInput.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface TaskInputProps {
  onAddTask: (text: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="text"
        placeholder="add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-500 h-11 text-slate-800 placeholder:text-slate-400"
      />
      <Button 
        type="submit" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 h-11 shadow-sm transition-all"
      >
        <Plus className="h-4 w-4 mr-1.5" />
        Add
      </Button>
    </form>
  );
}
```

```tsx{path=src/components/TaskFilters.tsx}
import { FilterType } from "@/types/task";
import { cn } from "@/lib/utils";

interface TaskFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; done: number };
}

export function TaskFilters({ currentFilter, onFilterChange, counts }: TaskFiltersProps) {
  const filters: FilterType[] = ['All', 'Active', 'Done'];

  return (
    <div className="flex border-b border-slate-200 mb-4">
      {filters.map((filter) => {
        const isActive = currentFilter === filter;
        const count = filter === 'All' ? counts.all : filter === 'Active' ? counts.active : counts.done;

        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={cn(
              "px-5 py-2.5 text-sm font-medium transition-colors relative flex items-center gap-2",
              isActive 
                ? "text-blue-600 font-semibold" 
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            {filter}
            <span className={cn(
              "text-xs px-2 py-0.5 rounded-full",
              isActive ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-600"
            )}>
              {count}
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
import { useState } from "react";
import { Task } from "@/types/task";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={cn(
      "group flex items-center justify-between p-3.5 mb-2.5 rounded-xl border transition-all duration-200",
      task.completed 
        ? "bg-slate-50/60 border-slate-200/80 text-slate-400" 
        : "bg-white border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md text-slate-800"
    )}>
      <div className="flex items-center gap-3.5 flex-1 min-w-0 mr-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="h-5 w-5 rounded-md border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 cursor-pointer"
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
            <Button size="sm" variant="ghost" onClick={handleSave} className="h-8 w-8 p-0 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
              <Check className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => { setEditText(task.text); setIsEditing(false); }} className="h-8 w-8 p-0 text-slate-400 hover:text-slate-600">
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <span 
            onDoubleClick={() => setIsEditing(true)}
            className={cn(
              "text-sm truncate select-none cursor-default flex-1",
              task.completed && "line-through text-slate-400"
            )}
            title={task.text}
          >
            {task.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditing(true)}
            className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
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
import { Task } from "@/types/task";
import { TaskItem } from "./TaskItem";
import { CheckCircle } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete, onEdit }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 px-4 bg-slate-50/50 rounded-xl border border-dashed border-slate-200 mb-4">
        <CheckCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
        <p className="text-sm font-medium text-slate-600">No tasks found</p>
        <p className="text-xs text-slate-400 mt-1">Add a new task above to get started.</p>
      </div>
    );
  }

  return (
    <div className="mb-4">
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

```tsx{path=src/App.tsx}
import { useState, useMemo } from "react";
import { Task, FilterType } from "@/types/task";
import { TaskHeader } from "@/components/TaskHeader";
import { TaskInput } from "@/components/TaskInput";
import { TaskFilters } from "@/components/TaskFilters";
import { TaskList } from "@/components/TaskList";
import { Button } from "@/components/ui/button";

const INITIAL_TASKS: Task[] = [
  { id: '1', text: 'Review quarterly financial reports and feedback', completed: false, createdAt: Date.now() - 4000 },
  { id: '2', text: 'Update design system documentation with new components', completed: true, createdAt: Date.now() - 3000 },
  { id: '3', text: 'Schedule team sync for project roadmap planning', completed: false, createdAt: Date.now() - 2000 },
  { id: '4', text: 'Prepare slides for Friday stakeholder presentation', completed: false, createdAt: Date.now() - 1000 },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<FilterType>('All');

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

  const counts = useMemo(() => {
    const all = tasks.length;
    const active = tasks.filter(t => !t.completed).length;
    const done = tasks.filter(t => t.completed).length;
    return { all, active, done };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'Active') return tasks.filter(t => !t.completed);
    if (filter === 'Done') return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  const activeCount = counts.active;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 md:p-8">
      <main className="w-full max-w-lg bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-6 sm:p-8">
        
        {/* 1. Header */}
        <TaskHeader />

        {/* 2. Task Input Form */}
        <TaskInput onAddTask={handleAddTask} />

        {/* 3. Filter Tabs */}
        <TaskFilters 
          currentFilter={filter} 
          onFilterChange={setFilter} 
          counts={counts} 
        />

        {/* 4. Task List */}
        <TaskList 
          tasks={filteredTasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />

        {/* 5. Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-sm text-slate-500">
          <span>
            <strong className="text-slate-800 font-semibold">{activeCount}</strong> {activeCount === 1 ? 'left' : 'left'}
          </span>
          {counts.done > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTasks(tasks.filter(t => !t.completed))}
              className="text-xs text-slate-400 hover:text-rose-600 h-7 px-2"
            >
              Clear completed
            </Button>
          )}
        </div>

      </main>
      
      <footer className="mt-8 text-center text-xs text-slate-400">
        Task Manager • Clean & Minimal
      </footer>
    </div>
  );
}
```