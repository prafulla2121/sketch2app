tsx{path=src/App.tsx}
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function App() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleComplete = () => {
    if (!isBreak) {
      setSessions((prev) => prev + 1);
      setIsBreak(true);
      setTimeLeft(BREAK_TIME);
    } else {
      setIsBreak(false);
      setTimeLeft(WORK_TIME);
    }
    setIsActive(false);
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(WORK_TIME);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <Card className="w-full max-w-md shadow-xl border-slate-200 rounded-3xl overflow-hidden">
        <div className={cn(
          "h-3 w-full transition-colors duration-500",
          isBreak ? "bg-emerald-500" : "bg-indigo-600"
        )} />
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-bold text-slate-800 flex items-center justify-center gap-2">
            {isBreak ? <Coffee className="w-6 h-6 text-emerald-600" /> : <Brain className="w-6 h-6 text-indigo-600" />}
            {isBreak ? "Break Time" : "Focus Session"}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex flex-col items-center gap-8 py-8">
          <div className="text-8xl font-mono font-bold tracking-tighter text-slate-900">
            {formatTime(timeLeft)}
          </div>

          <div className="flex gap-4">
            <Button 
              size="lg" 
              onClick={toggleTimer}
              className={cn(
                "w-32 h-14 text-lg rounded-2xl transition-all",
                isActive ? "bg-amber-500 hover:bg-amber-600" : "bg-indigo-600 hover:bg-indigo-700"
              )}
            >
              {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
              {isActive ? "Pause" : "Start"}
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              onClick={resetTimer}
              className="w-14 h-14 rounded-2xl border-slate-200 hover:bg-slate-100"
            >
              <RotateCcw className="w-6 h-6" />
            </Button>
          </div>

          <div className="w-full pt-6 border-t border-slate-100 flex justify-between items-center px-4">
            <span className="text-sm font-medium text-slate-500">Completed Sessions</span>
            <span className="text-2xl font-bold text-indigo-600 bg-indigo-50 px-4 py-1 rounded-full">
              {sessions}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
tsx{path=src/main.tsx}
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
tsx{path=src/index.css}
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-slate-50 text-slate-900;
  }
}
