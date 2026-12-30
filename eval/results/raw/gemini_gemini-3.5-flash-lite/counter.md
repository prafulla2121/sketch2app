```tsx{path=src/types.ts}
export type ActionType = 'increment' | 'decrement' | 'reset' | 'set';

export interface LogItem {
  id: string;
  type: ActionType;
  value: number;
  previousValue: number;
  timestamp: Date;
  note?: string;
}

export type ThemeColor = 'emerald' | 'indigo' | 'amber' | 'rose';
```

```tsx{path=src/utils/sound.ts}
// Web Audio API sound effects for delightful interactions
class SoundManager {
  private ctx: AudioContext | null = null;

  private getContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    return this.ctx;
  }

  playClick(type: 'inc' | 'dec' | 'reset') {
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'inc') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'dec') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else {
        // reset
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch {
      // Audio context policy or not supported
    }
  }
}

export const soundManager = new SoundManager();
```

```tsx{path=src/components/Header.tsx}
import { Badge } from "@/components/ui/badge";
import { Sparkles, Activity } from "lucide-react";
import { ThemeColor } from "@/types";

interface HeaderProps {
  themeColor: ThemeColor;
  onThemeChange: (color: ThemeColor) => void;
  totalActionsCount: number;
}

const themeConfigs: Record<ThemeColor, { name: string; bg: string; text: string; ring: string }> = {
  emerald: { name: 'Emerald', bg: 'bg-emerald-600', text: 'text-emerald-700', ring: 'ring-emerald-500' },
  indigo: { name: 'Indigo', bg: 'bg-indigo-600', text: 'text-indigo-700', ring: 'ring-indigo-500' },
  amber: { name: 'Amber', bg: 'bg-amber-600', text: 'text-amber-700', ring: 'ring-amber-500' },
  rose: { name: 'Rose', bg: 'bg-rose-600', text: 'text-rose-700', ring: 'ring-rose-500' },
};

export function Header({ themeColor, onThemeChange, totalActionsCount }: HeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-b border-border/60 mb-8">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-2xl ${themeConfigs[themeColor].bg} text-white shadow-md shadow-black/5 transition-colors duration-300`}>
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-serif">
            Quantify
          </h1>
          <p className="text-xs text-muted-foreground">
            Precision counter with real-time audit trails
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-muted/60 px-3 py-1.5 rounded-full border border-border/50 text-xs font-medium text-muted-foreground">
          <Activity className="w-3.5 h-3.5 text-primary" />
          <span>Total Operations: <strong className="text-foreground">{totalActionsCount}</strong></span>
        </div>

        <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-full border border-border/50">
          {(Object.keys(themeConfigs) as ThemeColor[]).map((color) => (
            <button
              key={color}
              onClick={() => onThemeChange(color)}
              title={`${themeConfigs[color].name} theme`}
              className={`w-5 h-5 rounded-full transition-all duration-200 ${
                themeConfigs[color].bg
              } ${
                themeColor === color 
                  ? 'ring-2 ring-offset-2 ring-offset-background scale-110 shadow-sm' 
                  : 'opacity-70 hover:opacity-100 hover:scale-105'
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/CounterDisplay.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, RotateCcw, Edit2, Check, X } from "lucide-react";
import { ThemeColor } from "@/types";

interface CounterDisplayProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onSet: (val: number) => void;
  step: number;
  onStepChange: (step: number) => void;
  themeColor: ThemeColor;
  minLimit?: number;
  maxLimit?: number;
}

const themeStyles: Record<ThemeColor, { buttonPrimary: string; glow: string; text: string }> = {
  emerald: {
    buttonPrimary: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/25",
    glow: "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-100",
    text: "text-emerald-600 dark:text-emerald-400"
  },
  indigo: {
    buttonPrimary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25",
    glow: "bg-indigo-500/10 border-indigo-500/30 text-indigo-900 dark:text-indigo-100",
    text: "text-indigo-600 dark:text-indigo-400"
  },
  amber: {
    buttonPrimary: "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/25",
    glow: "bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-100",
    text: "text-amber-600 dark:text-amber-400"
  },
  rose: {
    buttonPrimary: "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/25",
    glow: "bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-100",
    text: "text-rose-600 dark:text-rose-400"
  },
};

export function CounterDisplay({
  count,
  onIncrement,
  onDecrement,
  onReset,
  onSet,
  step,
  onStepChange,
  themeColor,
}: CounterDisplayProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(count.toString());

  const handleStartEdit = () => {
    setEditValue(count.toString());
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    const parsed = parseInt(editValue, 10);
    if (!isNaN(parsed)) {
      onSet(parsed);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
    }
  };

  const styles = themeStyles[themeColor];

  return (
    <div className="flex flex-col items-center w-full">
      {/* Main Counter Display Card */}
      <div className={`relative w-full max-w-md p-8 rounded-3xl border bg-gradient-to-b from-card to-card/60 shadow-xl shadow-black/5 backdrop-blur-sm transition-all duration-300 flex flex-col items-center`}>
        
        {/* Subtle decorative background glow */}
        <div className={`absolute inset-0 rounded-3xl opacity-40 blur-2xl pointer-events-none -z-10 ${styles.glow}`} />

        {/* Top bar on card: Step selector & Quick reset */}
        <div className="w-full flex items-center justify-between mb-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Step size:</span>
            <div className="inline-flex rounded-lg p-0.5 bg-muted/80 border border-border/60">
              {[1, 5, 10, 25].map((s) => (
                <button
                  key={s}
                  onClick={() => onStepChange(s)}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    step === s 
                      ? 'bg-background text-foreground shadow-xs' 
                      : 'hover:text-foreground text-muted-foreground'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onReset}
            title="Reset counter to zero"
            className="h-8 px-2.5 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            Reset
          </Button>
        </div>

        {/* Number readout */}
        <div className="my-6 text-center relative group">
          {isEditing ? (
            <div className="flex items-center justify-center gap-2 my-2">
              <Input
                type="number"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                className="text-4xl font-extrabold h-16 w-44 text-center font-mono bg-background"
              />
              <Button size="icon" onClick={handleSaveEdit} className="h-12 w-12 shrink-0">
                <Check className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => setIsEditing(false)} className="h-12 w-12 shrink-0">
                <X className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <div className="relative inline-block cursor-pointer py-2" onClick={handleStartEdit} title="Click to edit directly">
              <span className={`text-7xl sm:text-8xl font-black font-mono tracking-tight select-none transition-transform duration-200 hover:scale-105 inline-block ${count < 0 ? 'text-rose-500' : 'text-foreground'}`}>
                {count}
              </span>
              <div className="absolute -right-6 top-4 opacity-0 group-hover:opacity-100 transition-opacity bg-background border border-border/80 p-1.5 rounded-full shadow-xs text-muted-foreground">
                <Edit2 className="w-3.5 h-3.5" />
              </div>
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            {isEditing ? "Type new value and press Enter" : "Click number to edit value directly"}
          </p>
        </div>

        {/* Big Action Buttons (Decrement & Increment) */}
        <div className="grid grid-cols-2 gap-4 w-full mt-4">
          <Button
            size="lg"
            variant="outline"
            onClick={onDecrement}
            className="h-16 text-lg font-semibold border-2 hover:border-rose-500/50 hover:bg-rose-500/5 hover:text-rose-600 transition-all duration-200 rounded-2xl group shadow-sm"
          >
            <div className="flex items-center justify-center gap-2">
              <div className="p-1.5 rounded-xl bg-rose-500/10 text-rose-600 group-hover:scale-110 transition-transform">
                <Minus className="w-5 h-5" />
              </div>
              <span>-{step}</span>
            </div>
          </Button>

          <Button
            size="lg"
            onClick={onIncrement}
            className={`h-16 text-lg font-semibold shadow-lg transition-all duration-200 rounded-2xl group ${styles.buttonPrimary}`}
          >
            <div className="flex items-center justify-center gap-2">
              <div className="p-1.5 rounded-xl bg-white/20 text-white group-hover:scale-110 transition-transform">
                <Plus className="w-5 h-5" />
              </div>
              <span>+{step}</span>
            </div>
          </Button>
        </div>

      </div>
    </div>
  );
}
```

```tsx{path=src/components/ActionLog.tsx}
import { LogItem } from "@/types";
import { History, Plus, Minus, RotateCcw, Edit3, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionLogProps {
  logs: LogItem[];
  onClearLogs: () => void;
}

export function ActionLog({ logs, onClearLogs }: ActionLogProps) {
  const getIcon = (type: LogItem['type']) => {
    switch (type) {
      case 'increment':
        return <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'decrement':
        return <Minus className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />;
      case 'reset':
        return <RotateCcw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
      case 'set':
        return <Edit3 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  const getBadgeStyle = (type: LogItem['type']) => {
    switch (type) {
      case 'increment':
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20';
      case 'decrement':
        return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20';
      case 'reset':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20';
      case 'set':
        return 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="w-full max-w-md bg-card border border-border/70 rounded-3xl p-6 shadow-md shadow-black/5">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-muted text-foreground">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Recent Activity Log
            </h3>
            <p className="text-xs text-muted-foreground">
              Last {Math.min(logs.count || logs.length, 5)} actions recorded
            </p>
          </div>
        </div>

        {logs.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearLogs}
            className="h-8 text-xs text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10"
            title="Clear history"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {logs.length === 0 ? (
        <div className="text-center py-8 px-4 rounded-2xl bg-muted/40 border border-dashed border-border/80">
          <History className="w-8 h-8 mx-auto text-muted-foreground/40 mb-2" />
          <p className="text-sm font-medium text-muted-foreground">No actions recorded yet</p>
          <p className="text-xs text-muted-foreground/70 mt-0.5">
            Interact with the counter above to see history.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {logs.map((log, index) => {
            const isLatest = index === 0;
            return (
              <div
                key={log.id}
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all duration-200 ${
                  isLatest
                    ? 'bg-muted/70 border-border/80 shadow-xs'
                    : 'bg-card border-border/40 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl border ${getBadgeStyle(log.type)}`}>
                    {getIcon(log.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {log.type}
                      </span>
                      <span className="text-xs text-muted-foreground/60">•</span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {formatTime(log.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground mt-0.5">
                      {log.previousValue} <span className="text-muted-foreground">→</span> <strong className="font-mono text-foreground">{log.value}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${getBadgeStyle(log.type)}`}>
                    {log.type === 'increment' && `+${log.value - log.previousValue}`}
                    {log.type === 'decrement' && `-${log.previousValue - log.value}`}
                    {log.type === 'reset' && 'Reset'}
                    {log.type === 'set' && 'Set'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from "react";
import { Header } from "@/components/Header";
import { CounterDisplay } from "@/components/CounterDisplay";
import { ActionLog } from "@/components/ActionLog";
import { LogItem, ThemeColor, ActionType } from "@/types";
import { soundManager } from "@/utils/sound";

export default function App() {
  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);
  const [themeColor, setThemeColor] = useState<ThemeColor>('emerald');
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [totalActionsCount, setTotalActionsCount] = useState<number>(0);

  const addLog = (type: ActionType, prevVal: newVal, newVal: number) => {
    const newLogItem: LogItem = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      value: newVal,
      previousValue: prevVal,
      timestamp: new Date(),
    };

    setLogs((prev) => [newLogItem, ...prev].slice(0, 5));
    setTotalActionsCount((prev) => prev + 1);
  };

  const handleIncrement = () => {
    const prev = count;
    const next = prev + step;
    setCount(next);
    soundManager.playClick('inc');
    addLog('increment', prev, next);
  };

  const handleDecrement = () => {
    const prev = count;
    const next = prev - step;
    setCount(next);
    soundManager.playClick('dec');
    addLog('decrement', prev, next);
  };

  const handleReset = () => {
    if (count === 0 && logs.length === 0) return;
    const prev = count;
    setCount(0);
    soundManager.playClick('reset');
    addLog('reset', prev, 0);
  };

  const handleSet = (val: number) => {
    if (val === count) return;
    const prev = count;
    setCount(val);
    soundManager.playClick('reset');
    addLog('set', prev, val);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-muted/60 text-foreground pb-16 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <Header
          themeColor={themeColor}
          onThemeChange={setThemeColor}
          totalActionsCount={totalActionsCount}
        />

        <main className="flex flex-col items-center gap-8">
          <CounterDisplay
            count={count}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onReset={handleReset}
            onSet={handleSet}
            step={step}
            onStepChange={setStep}
            themeColor={themeColor}
          />

          <ActionLog
            logs={logs}
            onClearLogs={handleClearLogs}
          />
        </main>

        <footer className="mt-16 text-center text-xs text-muted-foreground">
          <p>Quantify • Built with React, TypeScript & Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}
```