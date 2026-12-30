tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Plus, Pencil, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

type Filter = "All" | "Active" | "Done";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Design the new landing page", completed: false },
    { id: "2", text: "Review pull requests", completed: true },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const addTask = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: inputValue, completed: false }]);
    setInputValue("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editValue } : t));
    setEditingId(null);
  };

  const filteredTasks = useMemo(() => {
    if (filter === "Active") return tasks.filter(t => !t.completed);
    if (filter === "Done") return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-[#F9F9F9] p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-md space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-[#333333] tracking-tight">My Tasks</h1>
        </header>

        <div className="flex gap-2">
          <Input
            placeholder="add a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="bg-white border-[#DDDDDD]"
          />
          <Button onClick={addTask} className="bg-[#007BFF] hover:bg-[#0069d9]">
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </div>

        <div className="flex gap-6 border-b border-[#DDDDDD] pb-2">
          {(["All", "Active", "Done"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "text-sm font-medium transition-colors",
                filter === f ? "text-[#007BFF] underline underline-offset-8 decoration-2" : "text-[#333333]"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card key={task.id} className="border-[#DDDDDD] shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <button onClick={() => toggleTask(task.id)} className="text-[#007BFF]">
                  {task.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </button>
                
                {editingId === task.id ? (
                  <Input 
                    value={editValue} 
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => saveEdit(task.id)}
                    autoFocus
                  />
                ) : (
                  <span className={cn("flex-1 text-[#333333]", task.completed && "line-through text-gray-400")}>
                    {task.text}
                  </span>
                )}

                <div className="flex gap-2">
                  <button onClick={() => startEdit(task)} className="text-gray-400 hover:text-[#007BFF]">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredTasks.length === 0 && (
            <p className="text-center text-gray-400 py-8 italic">No tasks found.</p>
          )}
        </div>

        <footer className="text-sm text-gray-500 pt-4">
          {activeCount} {activeCount === 1 ? "task" : "tasks"} left
        </footer>
      </div>
    </div>
  );
}
