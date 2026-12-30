tsx{path=src/App.tsx}
import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Timer, RotateCcw, Play, Pause, Flag } from "lucide-react";
import { cn } from "@/lib/utils";

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps((prev) => [time, ...prev]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center font-sans">
      <Card className="w-full max-w-md shadow-xl border-slate-200 bg-white rounded-3xl overflow-hidden">
        <CardHeader className="bg-emerald-600 text-white p-8">
          <div className="flex items-center gap-2 mb-2">
            <Timer className="w-5 h-5 opacity-80" />
            <span className="text-sm font-medium uppercase tracking-wider opacity-80">Stopwatch</span>
          </div>
          <CardTitle className="text-6xl font-mono tracking-tighter">
            {formatTime(time)}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Button 
              size="lg"
              className={cn(
                "h-14 text-lg font-semibold rounded-2xl transition-all",
                isRunning ? "bg-amber-500 hover:bg-amber-600" : "bg-emerald-600 hover:bg-emerald-700"
              )}
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? <><Pause className="mr-2 w-5 h-5" /> Stop</> : <><Play className="mr-2 w-5 h-5" /> Start</>}
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="h-14 text-lg font-semibold rounded-2xl border-slate-200 hover:bg-slate-100"
              onClick={handleLap}
              disabled={!isRunning}
            >
              <Flag className="mr-2 w-5 h-5" /> Lap
            </Button>
          </div>

          <Button 
            variant="ghost" 
            className="w-full text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-2xl"
            onClick={handleReset}
          >
            <RotateCcw className="mr-2 w-4 h-4" /> Reset
          </Button>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">Lap History</h3>
            <ScrollArea className="h-48 pr-4">
              {laps.length === 0 ? (
                <div className="text-center text-slate-300 py-10 italic">No laps recorded</div>
              ) : (
                <div className="space-y-2">
                  {laps.map((lap, i) => (
                    <div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-slate-500 font-medium">Lap {laps.length - i}</span>
                      <span className="font-mono text-slate-900 font-bold">{formatTime(lap)}</span>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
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