```tsx{path=src/types.ts}
export type ActionType = 'increment' | 'decrement' | 'reset' | 'set';

export interface LogItem {
  id: string;
  type: ActionType;
  value: number;
  previousValue: number;
  timestamp: string;
}
```

```tsx{path=src/utils/sound.ts}
// Web Audio API helper for satisfying tactile click sounds
export const playSound = (type: 'increment' | 'decrement' | 'reset') => {
  try {
    const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'increment') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'decrement') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  } catch {
    // AudioContext might be blocked before user interaction
  }
};
```

```tsx{path=src/components/CounterDisplay.tsx}
import { motion, AnimatePresence } from "framer-motion";

interface CounterDisplayProps {
  value: number;
}

export function CounterDisplay({ value }: CounterDisplayProps) {
  return (
    <div className="relative flex items-center justify-center h-40 bg-gradient-to-b from-emerald-950/20 to-emerald-900/5 rounded-2xl border border-emerald-900/20 shadow-inner overflow-hidden mb-6">
      {/* Background glow pulse based on value sign */}
      <div 
        className={`absolute inset-0 opacity-25 blur-3xl transition-all duration-500 pointer-events-none ${
          value > 0 ? 'bg-emerald-500' : value < 0 ? 'bg-rose-500' : 'bg-slate-500'
        }`}
      />

      <div className="relative z-10 flex items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: value > 0 ? 30 : -30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: value > 0 ? -30 : 30, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="text-7xl sm:text-8xl font-black tracking-tight text-emerald-950 dark:text-emerald-50 tabular-nums drop-shadow-sm"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-3 right-4 text-xs font-medium text-emerald-800/60 dark:text-emerald-300/60 uppercase tracking-widest">
        Current Tally
      </div>
    </div>
  );
}
```

```tsx{path=src/components/ActionLog.tsx}
import { LogItem } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, RotateCcw, Activity } from "lucide-react";

interface ActionLogProps {
  logs: LogItem[];
}

export function ActionLog({ logs }: ActionLogProps) {
  const getIcon = (type: LogItem['type']) => {
    switch (type) {
      case 'increment':
        return <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'decrement':
        return <Minus className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />;
      case 'reset':
      case 'set':
        return <RotateCcw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getBadgeStyle = (type: LogItem['type']) => {
    switch (type) {
      case 'increment':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50';
      case 'decrement':
        return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/50';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50';
    }
  };

  return (
    <Card className="border-emerald-900/15 shadow-sm bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl overflow-hidden">
      <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
            <Activity className="w-4 h-4" />
          </div>
          <CardTitle className="text-base font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            Activity Stream
          </CardTitle>
        </div>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100/50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50">
          Last {logs.length}/5 actions
        </span>
      </CardHeader>
      <CardContent className="p-4">
        {logs.length === 0 ? (
          <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-sm">
            No actions recorded yet. Start clicking!
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -10, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  exit={{ opacity: 0, x: 10, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className={`p-1.5 rounded-lg border ${getBadgeStyle(log.type)}`}>
                      {getIcon(log.type)}
                    </span>
                    <div>
                      <div className="font-medium capitalize text-slate-700 dark:text-slate-200">
                        {log.type}
                      </div>
                      <div className="text-xs text-slate-400 dark:text-slate-500">
                        {log.timestamp}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-slate-400 dark:text-slate-500">
                      {log.previousValue}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600">→</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-100 px-1.5 py-0.5 bg-white dark:bg-slate-900 rounded border border-slate-200/60 dark:border-slate-700">
                      {log.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CounterDisplay } from "@/components/CounterDisplay";
import { ActionLog } from "@/components/ActionLog";
import { LogItem, ActionType } from "@/types";
import { playSound } from "@/utils/sound";
import { Plus, Minus, RotateCcw, Settings2, Sparkles, SlidersHorizontal, Volume2, VolumeX } from "lucide-react";
import { toast, Toaster } from "sonner";

export default function App() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("react_counter_value");
    return saved !== null ? parseInt(saved, 10) : 0;
  });

  const [step, setStep] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [logs, setLogs] = useState<LogItem[]>(() => {
    const saved = localStorage.getItem("react_counter_logs");
    return saved !== null ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("react_counter_value", count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem("react_counter_logs", JSON.stringify(logs));
  }, [logs]);

  const recordAction = (type: ActionType, prevVal: newVal, newVal: number) => {
    const newLog: LogItem = {
      id: Math.random().toString(36.substring(2, 9)),
      type,
      value: newVal,
      previousValue: prevVal,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };

    setLogs((prev) => [newLog, ...prev].slice(0, 5));
    if (soundEnabled) {
      playSound(type === 'set' ? 'reset' : type);
    }
  };

  const handleIncrement = () => {
    const prev = count;
    const next = count + step;
    setCount(next);
    recordAction('increment', prev, next);
  };

  const handleDecrement = () => {
    const prev = count;
    const next = count - step;
    setCount(next);
    recordAction('decrement', prev, next);
  };

  const handleReset = () => {
    if (count === 0) return;
    const prev = count;
    setCount(0);
    recordAction('reset', prev, 0);
    toast.success("Counter reset to zero");
  };

  const handleQuickSet = (val: number) => {
    if (count === val) return;
    const prev = count;
    setCount(val);
    recordAction('set', prev, val);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-slate-50 to-teal-50/30 dark:from-slate-950 dark:via-emerald-950/10 dark:to-slate-900 py-10 px-4 sm:px-6 flex flex-col items-center justify-center font-sans antialiased text-slate-800 dark:text-slate-100">
      <Toaster position="top-center" richColors />
      
      {/* Top Header info */}
      <header className="w-full max-w-md mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-md shadow-emerald-600/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
              PulseCounter
            </h1>
            <p className="text-xs text-emerald-700/70 dark:text-emerald-300/70 font-medium">
              Precision Tally & Activity Logger
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="rounded-xl border-emerald-900/15 bg-white/60 dark:bg-slate-900/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-all shadow-sm"
          title={soundEnabled ? "Mute sound" : "Enable sound"}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          )}
        </Button>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-md space-y-6">
        <Card className="border-emerald-900/15 shadow-xl shadow-emerald-950/5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-3xl overflow-hidden p-6 sm:p-8">
          
          <CounterDisplay value={count} />

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Button
              onClick={handleDecrement}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 rounded-2xl border-rose-200 dark:border-rose-900/40 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300 hover:bg-rose-100 hover:text-rose-800 dark:hover:bg-rose-900/40 transition-all shadow-sm group active:scale-95"
            >
              <Minus className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="text-xs font-semibold">-{step}</span>
            </Button>

            <Button
              onClick={handleReset}
              variant="outline"
              disabled={count === 0}
              className="h-16 flex flex-col items-center justify-center gap-1 rounded-2xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-sm group active:scale-95 disabled:opacity-40"
            >
              <RotateCcw className="w-5 h-5 transition-transform group-hover:-rotate-90" />
              <span className="text-xs font-semibold">Reset</span>
            </Button>

            <Button
              onClick={handleIncrement}
              className="h-16 flex flex-col items-center justify-center gap-1 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25 transition-all group active:scale-95"
            >
              <Plus className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="text-xs font-semibold">+{step}</span>
            </Button>
          </div>

          {/* Configuration toolbar */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
                <span>Step Increment</span>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 5, 10, 25].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStep(s)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      step === s
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick jumps */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                <Settings2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Quick Jump</span>
              </div>
              <div className="flex items-center gap-1.5">
                {[-10, 0, 50, 100].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleQuickSet(val)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      count === val
                        ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </Card>

        {/* Last 5 Actions Log */}
        <ActionLog logs={logs} />
      </main>

      <footer className="mt-8 text-center text-xs text-slate-400 dark:text-slate-600">
        Built with React, Tailwind CSS & Framer Motion
      </footer>
    </div>
  );
}
```