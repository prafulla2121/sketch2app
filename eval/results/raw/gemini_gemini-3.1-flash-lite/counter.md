tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Plus, Minus, RotateCcw, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type LogEntry = {
  id: string;
  action: string;
  timestamp: Date;
};

export default function App() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (action: string) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substring(7),
      action,
      timestamp: new Date(),
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 5));
  };

  const handleIncrement = () => {
    setCount((c) => c + 1);
    addLog("Incremented");
  };

  const handleDecrement = () => {
    setCount((c) => c - 1);
    addLog("Decremented");
  };

  const handleReset = () => {
    setCount(0);
    addLog("Reset to 0");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex items-center justify-center font-sans">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">CounterPro</h1>
          <p className="text-slate-500">Track your progress with precision</p>
        </header>

        <Card className="border-none shadow-xl shadow-slate-200/60 rounded-3xl overflow-hidden bg-white">
          <CardHeader className="bg-emerald-600 p-8 text-white text-center">
            <CardTitle className="text-sm font-medium uppercase tracking-widest opacity-80">Current Value</CardTitle>
            <div className="text-7xl font-black mt-2">{count}</div>
          </CardHeader>
          
          <CardContent className="p-6 grid grid-cols-3 gap-3">
            <Button 
              variant="outline" 
              onClick={handleDecrement}
              className="h-16 flex flex-col gap-1 rounded-2xl border-slate-200 hover:bg-slate-50"
            >
              <Minus className="w-5 h-5" />
              <span className="text-xs font-semibold">Dec</span>
            </Button>
            <Button 
              onClick={handleReset}
              className="h-16 flex flex-col gap-1 rounded-2xl bg-slate-900 hover:bg-slate-800"
            >
              <RotateCcw className="w-5 h-5" />
              <span className="text-xs font-semibold">Reset</span>
            </Button>
            <Button 
              variant="outline" 
              onClick={handleIncrement}
              className="h-16 flex flex-col gap-1 rounded-2xl border-slate-200 hover:bg-slate-50"
            >
              <Plus className="w-5 h-5" />
              <span className="text-xs font-semibold">Inc</span>
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-400 px-1">
            <History className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Recent Activity</span>
          </div>
          
          <div className="space-y-2">
            {logs.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm italic bg-white rounded-2xl border border-slate-100">
                No actions recorded yet.
              </div>
            ) : (
              logs.map((log) => (
                <div 
                  key={log.id} 
                  className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm animate-in slide-in-from-bottom-2 duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-medium text-slate-700">{log.action}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    {log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
