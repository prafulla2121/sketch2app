```tsx{path=src/types/pomodoro.ts}
export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  pomodoros: number;
  estimatedPomodoros: number;
}

export interface SessionRecord {
  id: string;
  mode: TimerMode;
  completedAt: string;
  durationMinutes: number;
  taskTitle?: string;
}

export interface Settings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  longBreakInterval: number;
  soundEnabled: boolean;
}
```

```tsx{path=src/utils/sound.ts}
// Web Audio API sound generator for gentle chimes without external assets
class SoundManager {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playChime(type: 'start' | 'complete' | 'click') {
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === 'complete') {
        // Pleasant ascending chord
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.15); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.3); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.45); // C6

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        osc.start(now);
        osc.stop(now + 1.2);
      } else if (type === 'start') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now); // A4
        osc.frequency.setValueAtTime(880, now + 0.1);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

        osc.start(now);
        osc.stop(now + 0.4);
      } else {
        // Click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch {
      // Audio context might be blocked if user hasn't interacted
    }
  }
}

export const soundManager = new SoundManager();
```

```tsx{path=src/components/Header.tsx}
import { Timer, BarChart3, Settings as SettingsIcon, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
}

export function Header({ soundEnabled, onToggleSound, onOpenStats, onOpenSettings }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6 px-4 md:px-8 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-amber-600 flex items-center justify-center text-white shadow-md shadow-amber-900/20">
          <Timer className="h-6 w-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-amber-950 font-serif">FocusFlow</h1>
          <p className="text-xs text-amber-800/70 font-medium">Pomodoro Timer & Task Manager</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSound}
          className="text-amber-900 hover:bg-amber-100/60 rounded-full"
          title={soundEnabled ? "Mute sounds" : "Enable sounds"}
        >
          {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 opacity-50" />}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenStats}
          className="border-amber-200 bg-amber-50/50 text-amber-900 hover:bg-amber-100 gap-1.5 rounded-full font-medium shadow-sm"
        >
          <BarChart3 className="h-4 w-4 text-amber-700" />
          <span className="hidden sm:inline">Stats</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenSettings}
          className="border-amber-200 bg-amber-50/50 text-amber-900 hover:bg-amber-100 gap-1.5 rounded-full font-medium shadow-sm"
        >
          <SettingsIcon className="h-4 w-4 text-amber-700" />
          <span className="hidden sm:inline">Settings</span>
        </Button>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/TimerDisplay.tsx}
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TimerMode } from '@/types/pomodoro';
import { cn } from '@/lib/utils';

interface TimerDisplayProps {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onSkip: () => void;
  onChangeMode: (mode: TimerMode) => void;
  totalDuration: number;
  currentTaskTitle?: string;
  completedPomodorosToday: number;
}

export function TimerDisplay({
  mode,
  timeLeft,
  isRunning,
  onTogglePlay,
  onReset,
  onSkip,
  onChangeMode,
  totalDuration,
  currentTaskTitle,
  completedPomodorosToday,
}: TimerDisplayProps) {
  // Format MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Progress percentage
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  // Theme styling based on mode
  const themeStyles = {
    work: {
      bgCard: 'bg-gradient-to-b from-amber-50/90 to-orange-50/80 border-amber-200/80 shadow-xl shadow-amber-950/5',
      primaryBtn: 'bg-amber-700 hover:bg-amber-800 text-white shadow-lg shadow-amber-900/25',
      badge: 'bg-amber-100 text-amber-900 border-amber-300',
      activeTab: 'bg-amber-700 text-white shadow-md',
      inactiveTab: 'text-amber-900/70 hover:bg-amber-100/60',
      ringColor: '#b45309', // amber-700
    },
    shortBreak: {
      bgCard: 'bg-gradient-to-b from-emerald-50/90 to-teal-50/80 border-emerald-200/80 shadow-xl shadow-emerald-950/5',
      primaryBtn: 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg shadow-emerald-900/25',
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      activeTab: 'bg-emerald-700 text-white shadow-md',
      inactiveTab: 'text-emerald-900/70 hover:bg-emerald-100/60',
      ringColor: '#047857', // emerald-700
    },
    longBreak: {
      bgCard: 'bg-gradient-to-b from-sky-50/90 to-blue-50/80 border-sky-200/80 shadow-xl shadow-sky-950/5',
      primaryBtn: 'bg-sky-700 hover:bg-sky-800 text-white shadow-lg shadow-sky-900/25',
      badge: 'bg-sky-100 text-sky-900 border-sky-300',
      activeTab: 'bg-sky-700 text-white shadow-md',
      inactiveTab: 'text-sky-900/70 hover:bg-sky-100/60',
      ringColor: '#0369a1', // sky-700
    },
  }[mode];

  return (
    <div className={cn("rounded-3xl border p-6 md:p-10 transition-all duration-500 max-w-xl mx-auto w-full relative overflow-hidden", themeStyles.bgCard)}>
      {/* Subtle background ring progress indicator */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-black/5 overflow-hidden">
        <div 
          className="h-full transition-all duration-1000 ease-linear rounded-full"
          style={{ 
            width: `${progress}%`,
            backgroundColor: themeStyles.ringColor
          }}
        />
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex justify-center p-1.5 bg-black/5 rounded-2xl mb-8 max-w-sm mx-auto backdrop-blur-sm">
        <button
          onClick={() => onChangeMode('work')}
          className={cn("flex-1 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all", mode === 'work' ? themeStyles.activeTab : themeStyles.inactiveTab)}
        >
          Pomodoro
        </button>
        <button
          onClick={() => onChangeMode('shortBreak')}
          className={cn("flex-1 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all", mode === 'shortBreak' ? themeStyles.activeTab : themeStyles.inactiveTab)}
        >
          Short Break
        </button>
        <button
          onClick={() => onChangeMode('longBreak')}
          className={cn("flex-1 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all", mode === 'longBreak' ? themeStyles.activeTab : themeStyles.inactiveTab)}
        >
          Long Break
        </button>
      </div>

      {/* Timer & Task Info */}
      <div className="text-center my-6">
        {currentTaskTitle && mode === 'work' && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-4 border bg-white/70 shadow-sm text-amber-900">
            <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span>
            <span className="truncate max-w-[260px]">Working on: <strong>{currentTaskTitle}</strong></span>
          </div>
        )}

        <div className="text-7xl md:text-8xl font-black tracking-tight font-mono text-slate-800 drop-shadow-sm my-2">
          {formattedTime}
        </div>

        <div className="flex items-center justify-center gap-2 mt-3 text-sm text-slate-600 font-medium">
          <span>Completed today:</span>
          <span className={cn("px-2.5 py-0.5 rounded-full font-bold border", themeStyles.badge)}>
            🍅 {completedPomodorosToday} sessions
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          className="h-12 w-12 rounded-2xl border-black/10 bg-white/80 hover:bg-white text-slate-700 shadow-sm"
          title="Reset Timer"
        >
          <RotateCcw className="h-5 w-5" />
        </Button>

        <Button
          onClick={onTogglePlay}
          className={cn("h-16 px-8 rounded-2xl text-lg font-bold transition-transform active:scale-95", themeStyles.primaryBtn)}
        >
          {isRunning ? (
            <>
              <Pause className="h-6 w-6 mr-2 fill-current" /> Pause
            </>
          ) : (
            <>
              <Play className="h-6 w-6 mr-2 fill-current" /> Start
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onSkip}
          className="h-12 w-12 rounded-2xl border-black/10 bg-white/80 hover:bg-white text-slate-700 shadow-sm"
          title="Skip Session"
        >
          <SkipForward className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/TaskManager.tsx}
import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, PlayCircle, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Task } from '@/types/pomodoro';
import { cn } from '@/lib/utils';

interface TaskManagerProps {
  tasks: Task[];
  activeTaskId: string | null;
  onAddTask: (title: string, estimated: number) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSelectActiveTask: (id: string) => void;
}

export function TaskManager({
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSelectActiveTask,
}: TaskManagerProps) {
  const [newTitle, setNewTitle] = useState('');
  const [estPomodoros, setEstPomodoros] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), estPomodoros);
    setNewTitle('');
    setEstPomodoros(1);
    setIsAdding(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-amber-200/60 p-6 md:p-8 shadow-xl shadow-amber-950/5 max-w-xl mx-auto w-full mt-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
            <Flame className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-amber-950 font-serif">Tasks for Today</h2>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
          {tasks.filter((t) => t.completed).length}/{tasks.length} Done
        </span>
      </div>

      {/* Task List */}
      <div className="space-y-3 mb-6">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-amber-900/50 text-sm border-2 border-dashed border-amber-200/60 rounded-2xl">
            No tasks yet. Add one below to start focusing!
          </div>
        ) : (
          tasks.map((task) => {
            const isActive = task.id === activeTaskId;
            return (
              <div
                key={task.id}
                className={cn(
                  "group flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-200",
                  isActive
                    ? "bg-amber-50/80 border-amber-300 shadow-sm ring-1 ring-amber-400/50"
                    : "bg-white/50 border-amber-100 hover:border-amber-200 hover:bg-white"
                )}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className="text-amber-800/40 hover:text-amber-800 transition-colors flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "text-sm font-medium truncate text-slate-800",
                        task.completed && "line-through text-slate-400"
                      )}
                    >
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-amber-900/60">
                      <span>
                        🍅 {task.pomodoros} / {task.estimatedPomodoros}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 ml-3 flex-shrink-0">
                  {!task.completed && (
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      onClick={() => onSelectActiveTask(task.id)}
                      className={cn(
                        "h-8 px-2.5 text-xs rounded-xl font-medium",
                        isActive
                          ? "bg-amber-700 hover:bg-amber-800 text-white"
                          : "text-amber-900 hover:bg-amber-100/70"
                      )}
                    >
                      <PlayCircle className="h-3.5 w-3.5 mr-1" />
                      {isActive ? "Active" : "Focus"}
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteTask(task.id)}
                    className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Task Form or Button */}
      {isAdding ? (
        <form onSubmit={handleSubmit} className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 space-y-3">
          <Input
            placeholder="What are you working on?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
            className="border-amber-200 bg-white focus-visible:ring-amber-500 rounded-xl"
          />
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-amber-900">Est. Pomodoros:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setEstPomodoros(num)}
                    className={cn(
                      "w-7 h-7 rounded-lg text-xs font-bold transition-all",
                      estPomodoros === num
                        ? "bg-amber-700 text-white shadow-sm"
                        : "bg-white border border-amber-200 text-amber-900 hover:bg-amber-100"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsAdding(false)}
                className="text-amber-900 hover:bg-amber-100/60 rounded-xl text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold shadow-sm"
              >
                Save Task
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <Button
          onClick={() => setIsAdding(true)}
          variant="outline"
          className="w-full border-dashed border-amber-300 bg-amber-50/40 hover:bg-amber-100/60 text-amber-900 rounded-2xl py-6 gap-2 font-medium"
        >
          <Plus className="h-4 w-4 text-amber-700" /> Add New Task
        </Button>
      )}
    </div>
  );
}
```

```tsx{path=src/components/StatsModal.tsx}
import { Trophy, Flame, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SessionRecord } from '@/types/pomodoro';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: SessionRecord[];
}

export function StatsModal({ isOpen, onClose, sessions }: StatsModalProps) {
  if (!isOpen) return null;

  const workSessions = sessions.filter((s) => s.mode === 'work');
  const totalMinutes = workSessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  // Today sessions count
  const todayStr = new Date().toDateString();
  const todaySessions = workSessions.filter(
    (s) => new Date(s.completedAt).toDateString() === todayStr
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl border border-amber-200 shadow-2xl max-w-md w-full p-6 md:p-8 overflow-hidden relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-amber-950 font-serif">Your Statistics</h2>
              <p className="text-xs text-amber-800/70">Track your focus productivity</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            ✕
          </Button>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center text-amber-700 mb-1">
              <Flame className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-amber-950 font-mono">
              {todaySessions.length}
            </div>
            <div className="text-xs font-semibold text-amber-900/70 mt-1">Today's Sessions</div>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center text-emerald-700 mb-1">
              <Clock className="h-5 w-5" />
            </div>
            <div className="text-3xl font-black text-emerald-950 font-mono">
              {totalHours}h
            </div>
            <div className="text-xs font-semibold text-emerald-900/70 mt-1">Total Focus Time</div>
          </div>
        </div>

        {/* History list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-amber-700" /> Recent Completed Sessions
            </h3>
            <span className="text-xs text-slate-500 font-medium">{workSessions.length} total</span>
          </div>

          <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
            {workSessions.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs border border-dashed rounded-2xl">
                No completed work sessions yet. Let's get started!
              </div>
            ) : (
              workSessions.slice().reverse().map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-800">
                      {session.taskTitle || 'Focused Session'}
                    </p>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      {new Date(session.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {session.durationMinutes} mins
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px]">
                    🍅 Pomodoro
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <Button
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-800 text-white rounded-xl px-6 font-semibold shadow-sm"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/SettingsModal.tsx}
import { Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Settings } from '@/types/pomodoro';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (newSettings: Settings) => void;
}

export function SettingsModal({ isOpen, onClose, settings, onUpdateSettings }: SettingsModalProps) {
  if (!isOpen) return null;

  const handleChange = (key: keyof Settings, value: number | boolean) => {
    onUpdateSettings({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl border border-amber-200 shadow-2xl max-w-md w-full p-6 md:p-8 overflow-hidden relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
              <SettingsIcon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-amber-950 font-serif">Timer Settings</h2>
              <p className="text-xs text-amber-800/70">Customize your intervals (minutes)</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            ✕
          </Button>
        </div>

        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-amber-900">Work</Label>
              <Input
                type="number"
                min={1}
                max={60}
                value={settings.workDuration}
                onChange={(e) => handleChange('workDuration', parseInt(e.target.value) || 25)}
                className="border-amber-200 text-center font-bold"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-emerald-900">Short Break</Label>
              <Input
                type="number"
                min={1}
                max={30}
                value={settings.shortBreakDuration}
                onChange={(e) => handleChange('shortBreakDuration', parseInt(e.target.value) || 5)}
                className="border-emerald-200 text-center font-bold"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-sky-900">Long Break</Label>
              <Input
                type="number"
                min={1}
                max={60}
                value={settings.longBreakDuration}
                onChange={(e) => handleChange('longBreakDuration', parseInt(e.target.value) || 15)}
                className="border-sky-200 text-center font-bold"
              />
            </div>
          </div>

          <div className="border-t border-amber-100 pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold text-slate-800">Auto-start Breaks</Label>
                <p className="text-xs text-slate-500">Automatically start break timers</p>
              </div>
              <Switch
                checked={settings.autoStartBreaks}
                onCheckedChange={(checked) => handleChange('autoStartBreaks', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold text-slate-800">Auto-start Work</Label>
                <p className="text-xs text-slate-500">Automatically start next work session</p>
              </div>
              <Switch
                checked={settings.autoStartWork}
                onCheckedChange={(checked) => handleChange('autoStartWork', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold text-slate-800">Sound Notifications</Label>
                <p className="text-xs text-slate-500">Play chime when session completes</p>
              </div>
              <Switch
                checked={settings.soundEnabled}
                onCheckedChange={(checked) => handleChange('soundEnabled', checked)}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-800 text-white rounded-xl px-6 font-semibold shadow-sm w-full"
          >
            Save & Close
          </Button>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useRef } from 'react';
import { TimerMode, Task, SessionRecord, Settings } from '@/types/pomodoro';
import { Header } from '@/components/Header';
import { TimerDisplay } from '@/components/TimerDisplay';
import { TaskManager } from '@/components/TaskManager';
import { StatsModal } from '@/components/StatsModal';
import { SettingsModal } from '@/components/SettingsModal';
import { soundManager } from '@/utils/sound';
import { toast, Toaster } from 'sonner';

export default function App() {
  // Settings state
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('focusflow_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return {
      workDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 15,
      autoStartBreaks: false,
      autoStartWork: false,
      longBreakInterval: 4,
      soundEnabled: true,
    };
  });

  // Timer states
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState<number>(settings.workDuration * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Tasks and Sessions state
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('focusflow_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return [
      { id: '1', title: 'Design user onboarding flow', completed: false, pomodoros: 2, estimatedPomodoros: 4 },
      { id: '2', title: 'Review pull requests', completed: true, pomodoros: 1, estimatedPomodoros: 1 },
      { id: '3', title: 'Refactor database queries', completed: false, pomodoros: 0, estimatedPomodoros: 3 },
    ];
  });

  const [activeTaskId, setActiveTaskId] = useState<string | null>(() => tasks.find(t => !t.completed)?.id || null);

  const [sessions, setSessions] = useState<SessionRecord[]>(() => {
    const saved = localStorage.getItem('focusflow_sessions');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return [
      { id: 's1', mode: 'work', completedAt: new Date(Date.now() - 3600000 * 2).toISOString(), durationMinutes: 25, taskTitle: 'Review pull requests' },
      { id: 's2', mode: 'work', completedAt: new Date(Date.now() - 3600000).toISOString(), durationMinutes: 25, taskTitle: 'Design user onboarding flow' },
      { id: 's3', mode: 'work', completedAt: new Date().toISOString(), durationMinutes: 25, taskTitle: 'Design user onboarding flow' },
    ];
  });

  // Modals
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('focusflow_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('focusflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focusflow_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Duration in seconds helper
  const getDurationForMode = (m: TimerMode) => {
    switch (m) {
      case 'work': return settings.workDuration * 60;
      case 'shortBreak': return settings.shortBreakDuration * 60;
      case 'longBreak': return settings.longBreakDuration * 60;
    }
  };

  // Sync timeLeft when settings or mode change while not running
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(getDurationForMode(mode));
    }
  }, [mode, settings]);

  // Handle mode change manually
  const handleChangeMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getDurationForMode(newMode));
  };

  // Timer countdown effect
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode, activeTaskId, tasks, settings]);

  // Handle Session Completion
  const handleSessionComplete = () => {
    setIsRunning(false);

    if (settings.soundEnabled) {
      soundManager.playChime('complete');
    }

    const currentTask = tasks.find(t => t.id === activeTaskId);

    // Record session
    const newSession: SessionRecord = {
      id: Math.random().toString(36).substring(2, 9),
      mode,
      completedAt: new Date().toISOString(),
      durationMinutes: Math.floor(getDurationForMode(mode) / 60),
      taskTitle: currentTask?.title,
    };

    setSessions((prev) => [...prev, newSession]);

    if (mode === 'work') {
      toast.success('Pomodoro Completed! Great focus 🍅', {
        description: currentTask ? `Progress added to: ${currentTask.title}` : undefined,
      });

      // Update task pomodoro count
      if (activeTaskId) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTaskId ? { ...t, pomodoros: t.pomodoros + 1 } : t
          )
        );
      }

      // Determine next break
      const workSessionsCount = sessions.filter(s => s.mode === 'work').length + 1;
      const nextMode = workSessionsCount % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak';
      
      setMode(nextMode);
      setTimeLeft(getDurationForMode(nextMode));

      if (settings.autoStartBreaks) {
        setIsRunning(true);
      }
    } else {
      toast.info('Break finished! Ready to focus? ✨');
      setMode('work');
      setTimeLeft(getDurationForMode('work'));

      if (settings.autoStartWork) {
        setIsRunning(true);
      }
    }
  };

  const handleTogglePlay = () => {
    if (!isRunning && settings.soundEnabled) {
      soundManager.playChime('start');
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getDurationForMode(mode));
  };

  const handleSkip = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('shortBreak');
      setTimeLeft(getDurationForMode('shortBreak'));
    } else {
      setMode('work');
      setTimeLeft(getDurationForMode('work'));
    }
    toast('Skipped to next session');
  };

  // Task actions
  const handleAddTask = (title: string, estimated: number) => {
    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      completed: false,
      pomodoros: 0,
      estimatedPomodoros: estimated,
    };
    setTasks((prev) => [...prev, newTask]);
    if (!activeTaskId) {
      setActiveTaskId(newTask.id);
    }
    toast.success('Task added successfully');
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (activeTaskId === id) {
      const remaining = tasks.filter((t) => t.id !== id && !t.completed);
      setActiveTaskId(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  const activeTask = tasks.find((t) => t.id === activeTaskId);
  const completedPomodorosToday = sessions.filter(
    (s) => s.mode === 'work' && new Date(s.completedAt).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-stone-100 flex flex-col font-sans text-slate-900 selection:bg-amber-200">
      <Toaster position="top-center" richColors />

      <Header
        soundEnabled={settings.soundEnabled}
        onToggleSound={() => setSettings(s => ({ ...s, soundEnabled: !s.soundEnabled }))}
        onOpenStats={() => setIsStatsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 px-4 pb-16 max-w-3xl mx-auto w-full">
        <TimerDisplay
          mode={mode}
          timeLeft={timeLeft}
          isRunning={isRunning}
          onTogglePlay={handleTogglePlay}
          onReset={handleReset}
          onSkip={handleSkip}
          onChangeMode={handleChangeMode}
          totalDuration={getDurationForMode(mode)}
          currentTaskTitle={activeTask?.title}
          completedPomodorosToday={completedPomodorosToday}
        />

        <TaskManager
          tasks={tasks}
          activeTaskId={activeTaskId}
          onAddTask={handleAddTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onSelectActiveTask={(id) => setActiveTaskId(id)}
        />
      </main>

      <StatsModal
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        sessions={sessions}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
      />
    </div>
  );
}
```