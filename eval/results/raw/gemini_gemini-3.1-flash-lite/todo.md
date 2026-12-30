tsx{path=src/App.tsx}
import React, { useState, useMemo } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, Edit2, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

type Filter = 'all' | 'active' | 'done';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'done': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: crypto.randomUUID(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: editValue } : t));
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight">Tasks.</h1>
          <p className="text-slate-500 mt-2">Stay organized, stay focused.</p>
        </header>

        <Card className="shadow-lg border-slate-200 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100 p-6">
            <form onSubmit={addTodo} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What needs to be done?"
                className="h-12 text-lg border-slate-200 focus-visible:ring-emerald-500"
              />
              <Button type="submit" size="lg" className="bg-emerald-600 hover:bg-emerald-700 h-12 px-6">
                <Plus className="w-5 h-5" />
              </Button>
            </form>
          </CardHeader>

          <CardContent className="p-0">
            <div className="flex items-center gap-1 p-4 border-b border-slate-100 bg-slate-50/50">
              {(['all', 'active', 'done'] as Filter[]).map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? 'default' : 'ghost'}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "capitalize rounded-full px-4",
                    filter === f ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {f}
                </Button>
              ))}
            </div>

            <ul className="divide-y divide-slate-100">
              {filteredTodos.map((todo) => (
                <li key={todo.id} className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors group">
                  <button onClick={() => toggleTodo(todo.id)} className="text-emerald-600">
                    {todo.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6 text-slate-300" />}
                  </button>
                  
                  {editingId === todo.id ? (
                    <div className="flex-1 flex gap-2">
                      <Input 
                        value={editValue} 
                        onChange={(e) => setEditValue(e.target.value)}
                        className="h-9"
                      />
                      <Button size="sm" onClick={() => saveEdit(todo.id)}><Check className="w-4 h-4" /></Button>
                    </div>
                  ) : (
                    <span className={cn("flex-1 text-lg", todo.completed && "line-through text-slate-400")}>
                      {todo.text}
                    </span>
                  )}

                  {!editingId && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" onClick={() => startEdit(todo)}><Edit2 className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-rose-600" onClick={() => deleteTodo(todo.id)}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  )}
                </li>
              ))}
              {filteredTodos.length === 0 && (
                <li className="p-12 text-center text-slate-400">No tasks found.</li>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
