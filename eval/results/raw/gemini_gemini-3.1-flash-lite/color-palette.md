```tsx{path=src/App.tsx}
import React, { useState, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Unlock, RefreshCw, Copy, Check } from "lucide-react";
import { Toaster, toast } from "sonner";
import { cn } from "@/lib/utils";

interface Swatch {
  id: number;
  color: string;
  locked: boolean;
}

const generateRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

export default function App() {
  const [swatches, setSwatches] = useState<Swatch[]>(
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      color: generateRandomColor(),
      locked: false,
    }))
  );

  const [copiedId, setCopiedId] = useState<number | null>(null);

  const regenerate = () => {
    setSwatches(prev => prev.map(s => s.locked ? s : { ...s, color: generateRandomColor() }));
  };

  const toggleLock = (id: number) => {
    setSwatches(prev => prev.map(s => s.id === id ? { ...s, locked: !s.locked } : s));
  };

  const copyToClipboard = (color: string, id: number) => {
    navigator.clipboard.writeText(color);
    setCopiedId(id);
    toast.success(`Copied ${color} to clipboard!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <Toaster position="top-center" />
      
      <header className="max-w-6xl mx-auto mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">PaletteCraft</h1>
          <p className="text-slate-500 mt-1">Generate beautiful color harmonies instantly.</p>
        </div>
        <Button 
          onClick={regenerate} 
          className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 px-6 h-12 rounded-xl font-semibold transition-all active:scale-95"
        >
          <RefreshCw className="mr-2 h-5 w-5" />
          Generate New
        </Button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4 h-[500px]">
        {swatches.map((swatch) => (
          <Card 
            key={swatch.id}
            className="group flex flex-col overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl"
            style={{ backgroundColor: swatch.color }}
          >
            <div className="flex-1 flex items-center justify-center cursor-pointer" onClick={() => copyToClipboard(swatch.color, swatch.id)}>
              {copiedId === swatch.id ? (
                <Check className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              ) : (
                <Copy className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm p-4 flex items-center justify-between border-t border-black/5">
              <span className="font-mono font-bold text-sm uppercase tracking-wider">{swatch.color}</span>
              <button 
                onClick={() => toggleLock(swatch.id)}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  swatch.locked ? "bg-indigo-100 text-indigo-700" : "hover:bg-slate-100 text-slate-400"
                )}
              >
                {swatch.locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              </button>
            </div>
          </Card>
        ))}
      </main>

      <footer className="max-w-6xl mx-auto mt-12 text-center text-slate-400 text-sm">
        Click a swatch to copy the hex code. Use the lock icon to preserve colors you like.
      </footer>
    </div>
  );
}
```