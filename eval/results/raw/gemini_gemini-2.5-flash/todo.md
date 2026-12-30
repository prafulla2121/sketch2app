```tsx{path=src/types/task.ts}
export type TaskPriority = "low" | "medium" | "high";
export type TaskCategory = "work" | "personal" | "health" | "finance" | "other";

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

export type FilterType = "all" | "active" | "done";
```

```tsx{path=src/components/TaskStats.tsx}
import { Task } from "@/types/task";
import { CheckCircle2, Clock, ListTodo, AlertCircle } from "lucide-react";

interface TaskStatsProps {
  tasks: Task[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const active = total - done;
  const highPriorityActive = tasks.filter((t) => !t.completed && t.priority === "high").length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-2xl p-4 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-semibold shrink-0">
          <ListTodo className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-emerald-900/60 uppercase tracking-wider">Total Tasks</p>
          <p className="text-2xl font-bold text-slate-800">{total}</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-2xl p-4 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 font-semibold shrink-0">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-amber-900/60 uppercase tracking-wider">Active</p>
          <p className="text-2xl font-bold text-slate-800">{active}</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-2xl p-4 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
        <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 font-semibold shrink-0">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-teal-900/60 uppercase tracking-wider">Completed</p>
          <p className="text-2xl font-bold text-slate-800">{done} <span className="text-xs font-normal text-muted-foreground">({completionRate}%)</span></p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-2xl p-4 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
        <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 font-semibold shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-rose-900/60 uppercase tracking-wider">High Priority</p>
          <p className="text-2xl font-bold text-slate-800">{highPriorityActive}</p>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/TaskForm.tsx}
import { useState } from "react";
import { Task, TaskPriority, TaskCategory } from "@/types/task";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { PlusCircle, Calendar, Flag, Tag } from "lucide-react";

interface TaskFormProps {
  onAdd: (task: Omit<Task, "id" | "createdAt" | "completed">) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [category, setCategory] = useState<TaskCategory>("work");
  const [dueDate, setDueDate] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
    });

    setTitle("");
    setDescription("");
    setPriority("medium");
    setCategory("work");
    setDueDate("");
    setIsExpanded(false);
  };

  return (
    <div className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-sm mb-8 transition-all">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="What needs to be done? Press Enter or click Add..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              className="h-12 px-4 rounded-xl border-emerald-100 bg-emerald-50/30 text-base focus-visible:ring-emerald-500"
            />
          </div>
          <Button 
            type="submit" 
            className="h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm transition-all"
            disabled={!title.trim()}
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Add Task
          </Button>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-emerald-50 grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in-50 duration-200">
            <div>
              <Label className="text-xs font-semibold text-slate-600 flex items-center gap-1 mb-1.5">
                <Tag className="w-3.5 h-3.5 text-emerald-600" /> Category
              </Label>
              <Select value={category} onValueChange={(val) => setCategory(val as TaskCategory)}>
                <SelectTrigger className="rounded-xl border-emerald-100 bg-white">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-emerald-100">
                  <SelectItem value="work">💼 Work</SelectItem>
                  <SelectItem value="personal">🏠 Personal</SelectItem>
                  <SelectItem value="health">🏃 Health</SelectItem>
                  <SelectItem value="finance">💰 Finance</SelectItem>
                  <SelectItem value="other">📌 Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold text-slate-600 flex items-center gap-1 mb-1.5">
                <Flag className="w-3.5 h-3.5 text-emerald-600" /> Priority
              </Label>
              <Select value={priority} onValueChange={(val) => setPriority(val as TaskPriority)}>
                <SelectTrigger className="rounded-xl border-emerald-100 bg-white">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-emerald-100">
                  <SelectItem value="low">🟢 Low Priority</SelectItem>
                  <SelectItem value="medium">🟡 Medium Priority</SelectItem>
                  <SelectItem value="high">🔴 High Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold text-slate-600 flex items-center gap-1 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" /> Due Date
              </Label>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-xl border-emerald-100 bg-white"
              />
            </div>

            <div className="md:col-span-3">
              <Label className="text-xs font-semibold text-slate-600 mb-1.5 block">
                Description (optional)
              </Label>
              <Textarea
                placeholder="Add any extra details, notes, or checklists..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl border-emerald-100 bg-white min-h-[80px]"
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsExpanded(false)}
                className="rounded-xl text-slate-500 hover:text-slate-700"
              >
                Collapse
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
```

```tsx{path=src/components/TaskItem.tsx}
import { useState } from "react";
import { Task, TaskPriority, TaskCategory } from "@/types/task";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Check, 
  Trash2, 
  Pencil, 
  Calendar, 
  Clock, 
  X, 
  Save,
  Briefcase,
  Home,
  Heart,
  DollarSign,
  Bookmark
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [category, setCategory] = useState<TaskCategory>(task.category);
  const [dueDate, setDueDate] = useState(task.dueDate || "");

  const handleSaveEdit = () => {
    if (!title.trim()) return;
    onEdit({
      ...task,
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
    });
    setIsEditing(false);
  };

  const priorityStyles = {
    low: "bg-emerald-50 text-emerald-700 border-emerald-200",
    medium: "bg-amber-50 text-amber-700 border-amber-200",
    high: "bg-rose-50 text-rose-700 border-rose-200",
  };

  const categoryIcons = {
    work: <Briefcase className="w-3.5 h-3.5" />,
    personal: <Home className="w-3.5 h-3.5" />,
    health: <Heart className="w-3.5 h-3.5" />,
    finance: <DollarSign className="w-3.5 h-3.5" />,
    other: <Bookmark className="w-3.5 h-3.5" />,
  };

  const categoryLabels = {
    work: "Work",
    personal: "Personal",
    health: "Health",
    finance: "Finance",
    other: "Other",
  };

  return (
    <div className={cn(
      "bg-white border rounded-2xl p-5 shadow-sm transition-all group",
      task.completed ? "border-emerald-100/60 bg-emerald-50/20 opacity-75" : "border-emerald-100 hover:shadow-md hover:border-emerald-200"
    )}>
      {isEditing ? (
        <div className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border-emerald-200 font-medium"
            placeholder="Task title..."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Select value={category} onValueChange={(val) => setCategory(val as TaskCategory)}>
              <SelectTrigger className="rounded-xl border-emerald-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-emerald-200">
                <SelectItem value="work">Work</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="health">Health</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priority} onValueChange={(val) => setPriority(val as TaskPriority)}>
              <SelectTrigger className="rounded-xl border-emerald-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-emerald-200">
                <SelectItem value="low">Low Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
              </SelectContent>
            </Select>

            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-xl border-emerald-200"
            />
          </div>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-xl border-emerald-200"
            placeholder="Add description..."
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(false)}
              className="rounded-xl border-slate-200"
            >
              <X className="w-4 h-4 mr-1" /> Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSaveEdit}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="w-4 h-4 mr-1" /> Save
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={() => onToggle(task.id)}
            className={cn(
              "w-6 h-6 rounded-lg border flex items-center justify-center transition-all mt-0.5 shrink-0",
              task.completed 
                ? "bg-emerald-600 border-emerald-600 text-white shadow-sm" 
                : "border-slate-300 hover:border-emerald-500 bg-white"
            )}
          >
            {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-2 mb-1.5">
              <h3 className={cn(
                "font-semibold text-slate-800 text-base truncate",
                task.completed && "line-through text-slate-400"
              )}>
                {task.title}
              </h3>
              
              <span className={cn(
                "text-xs px-2.5 py-0.5 rounded-full font-medium border flex items-center gap-1",
                priorityStyles[task.priority]
              )}>
                {task.priority.toUpperCase()}
              </span>

              <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                {categoryIcons[task.category]}
                {categoryLabels[task.category]}
              </span>

              {task.dueDate && (
                <span className={cn(
                  "text-xs px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1",
                  new Date(task.dueDate) < new Date() && !task.completed
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-slate-50 text-slate-600 border border-slate-200"
                )}>
                  <Calendar className="w-3.5 h-3.5" />
                  {task.dueDate}
                </span>
              )}
            </div>

            {task.description && (
              <p className={cn(
                "text-sm text-slate-600 mt-1 whitespace-pre-wrap line-clamp-2",
                task.completed && "text-slate-400"
              )}>
                {task.description}
              </p>
            )}

            <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Created {new Date(task.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50"
              title="Edit task"
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
```

```tsx{path=src/components/TaskList.tsx}
import { Task, FilterType, TaskCategory, TaskPriority } from "@/types/task";
import { TaskItem } from "./TaskItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { CheckCircle2, Search, ListFilter, Trash2 } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedPriority: string;
  setSelectedPriority: (priority: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onClearCompleted: () => void;
}

export function TaskList({
  tasks,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedPriority,
  setSelectedPriority,
  onToggle,
  onDelete,
  onEdit,
  onClearCompleted,
}: TaskListProps) {
  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    // Status filter
    if (filter === "active" && task.completed) return false;
    if (filter === "done" && !task.completed) return false;

    // Category filter
    if (selectedCategory !== "all" && task.category !== selectedCategory) return false;

    // Priority filter
    if (selectedPriority !== "all" && task.priority !== selectedPriority) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(q);
      const matchesDesc = task.description?.toLowerCase().includes(q) || false;
      if (!matchesTitle && !matchesDesc) return false;
    }

    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Status Filter Tabs */}
        <div className="flex bg-emerald-50/60 p-1 rounded-xl w-full md:w-auto">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All <span className="ml-1 text-xs opacity-60">({tasks.length})</span>
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === "active"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Active <span className="ml-1 text-xs opacity-60">({tasks.filter(t => !t.completed).length})</span>
          </button>
          <button
            onClick={() => setFilter("done")}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === "done"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Done <span className="ml-1 text-xs opacity-60">({completedCount})</span>
          </button>
        </div>

        {/* Clear Completed Action */}
        {completedCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearCompleted}
            className="rounded-xl border-emerald-100 text-rose-600 hover:bg-rose-50 hover:text-rose-700 w-full md:w-auto"
          >
            <Trash2 className="w-4 h-4 mr-1.5" /> Clear Done ({completedCount})
          </Button>
        )}
      </div>

      {/* Secondary Search & Category Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl border-emerald-100 bg-white"
          />
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="rounded-xl border-emerald-100 bg-white">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-emerald-100">
            <SelectItem value="all">📁 All Categories</SelectItem>
            <SelectItem value="work">💼 Work</SelectItem>
            <SelectItem value="personal">🏠 Personal</SelectItem>
            <SelectItem value="health">🏃 Health</SelectItem>
            <SelectItem value="finance">💰 Finance</SelectItem>
            <SelectItem value="other">📌 Other</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedPriority} onValueChange={setSelectedPriority}>
          <SelectTrigger className="rounded-xl border-emerald-100 bg-white">
            <SelectValue placeholder="All Priorities" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-emerald-100">
            <SelectItem value="all">⚡ All Priorities</SelectItem>
            <SelectItem value="low">🟢 Low Priority</SelectItem>
            <SelectItem value="medium">🟡 Medium Priority</SelectItem>
            <SelectItem value="high">🔴 High Priority</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Task Items list */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        ) : (
          <div className="bg-white border border-emerald-100 rounded-2xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No tasks found</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              {searchQuery || selectedCategory !== "all" || selectedPriority !== "all"
                ? "Try adjusting your filters or search query to find what you're looking for."
                : "You have no tasks in this view. Add a new task above to get started!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Task, FilterType } from "@/types/task";
import { TaskStats } from "@/components/TaskStats";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { CheckSquare, Sparkles } from "lucide-react";
import { Toaster, toast } from "sonner";

const INITIAL_TASKS: Task[] = [
  {
    id: "1",
    title: "Design new landing page layout",
    description: "Create wireframes and mockups for the Q3 product release with the design team.",
    completed: false,
    priority: "high",
    category: "work",
    dueDate: "2025-05-15",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Morning 5km run",
    description: "Run around the park to keep up with cardiovascular health goals.",
    completed: true,
    priority: "medium",
    category: "health",
    dueDate: "2025-05-10",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Review monthly subscription expenses",
    description: "Check bank statements to cancel unused SaaS tools and gym memberships.",
    completed: false,
    priority: "low",
    category: "finance",
    dueDate: "2025-05-20",
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("zen_tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TASKS;
  });

  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");

  useEffect(() => {
    localStorage.setItem("zen_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTaskData: Omit<Task, "id" | "createdAt" | "completed">) => {
    const newTask: Task = {
      ...newTaskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
    toast.success("Task added successfully!");
  };

  const handleToggleTask = (id: string) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          const updatedState = !task.completed;
          if (updatedState) {
            toast.success(`Completed "${task.title}"! 🎉`);
          }
          return { ...task, completed: updatedState };
        }
        return task;
      })
    );
  };

  const handleDeleteTask = (id: string) => {
    const taskToDelete = tasks.find(t => t.id === id);
    setTasks(tasks.filter((task) => task.id !== id));
    toast.info(`Deleted "${taskToDelete?.title || 'task'}"`);
  };

  const handleEditTask = (updatedTask: Task) => {
    setTasks(
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    toast.success("Task updated successfully!");
  };

  const handleClearCompleted = () => {
    const count = tasks.filter(t => t.completed).length;
    setTasks(tasks.filter((task) => !task.completed));
    toast.success(`Cleared ${count} completed task(s)`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-teal-50/20 to-slate-50 text-slate-800 pb-16">
      <Toaster position="bottom-right" richColors />

      {/* Header Band */}
      <header className="bg-white/80 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-20 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <CheckSquare className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-serif tracking-tight text-slate-800 flex items-center gap-1.5">
                TaskFlow <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              </h1>
              <p className="text-xs text-emerald-800/60 font-medium">Stay organized, focused, and achieve more.</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
              {tasks.filter(t => !t.completed).length} active tasks left
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <TaskStats tasks={tasks} />

        <TaskForm onAdd={handleAddTask} />

        <TaskList
          tasks={tasks}
          filter={filter}
          setFilter={setFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onClearCompleted={handleClearCompleted}
        />
      </main>
    </div>
  );
}
```