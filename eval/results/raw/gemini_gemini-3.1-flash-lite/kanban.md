tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Plus, ArrowRight, ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Status = 'todo' | 'doing' | 'done';

interface Task {
  id: string;
  title: string;
  status: Status;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), title: inputValue, status: 'todo' }]);
    setInputValue('');
  };

  const moveTask = (id: string, direction: 1 | -1) => {
    const statuses: Status[] = ['todo', 'doing', 'done'];
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const currentIndex = statuses.indexOf(task.status);
        const nextIndex = Math.max(0, Math.min(2, currentIndex + direction));
        return { ...task, status: statuses[nextIndex] };
      }
      return task;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const columns: { id: Status; label: string }[] = [
    { id: 'todo', label: 'To Do' },
    { id: 'doing', label: 'Doing' },
    { id: 'done', label: 'Done' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="mb-10 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">Kanban Board</h1>
        <p className="text-slate-500">Manage your workflow with simple, intuitive steps.</p>
        
        <div className="mt-6 flex gap-2 max-w-md">
          <Input 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <Button onClick={addTask} className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Add
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
          <div key={col.id} className="space-y-4">
            <h2 className="font-semibold text-slate-700 uppercase tracking-wider text-sm flex items-center gap-2">
              {col.label}
              <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs">
                {tasks.filter(t => t.status === col.id).length}
              </span>
            </h2>
            
            <div className="space-y-3">
              {tasks.filter(t => t.status === col.id).map(task => (
                <Card key={task.id} className="shadow-sm border-slate-200 hover:shadow-md transition-shadow">
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-base font-medium text-slate-800">{task.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 flex justify-between items-center">
                    <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)} className="text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <div className="flex gap-1">
                      {col.id !== 'todo' && (
                        <Button variant="outline" size="icon" onClick={() => moveTask(task.id, -1)}>
                          <ArrowLeft className="w-4 h-4" />
                        </Button>
                      )}
                      {col.id !== 'done' && (
                        <Button variant="outline" size="icon" onClick={() => moveTask(task.id, 1)}>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
