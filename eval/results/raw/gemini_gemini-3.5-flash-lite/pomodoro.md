```tsx{path=src/types.ts}
export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  sessions: number;
}

export interface SessionRecord {
  id: string;
  mode: TimerMode;
  timestamp: string;
  durationMinutes: number;
}
```

```tsx{path=src/components/Header.tsx}
import { Flame, Trophy, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  streak: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStats: () => void;
}

export function Header({ streak, soundEnabled, onToggleSound, onOpenStats }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6 px-6 md:px-12 border-b border-amber-900/10 bg-amber-50/50 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20 font-bold text-lg">
          🍅
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-amber-950">Pomofocus</h1>
          <p className="text-xs text-amber-800/70 font-medium">Focus & Productivity Flow</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 border border-amber-200 text-xs font-semibold shadow-xs">
          <Flame className="w-4 h-4 text-orange-600 fill-orange-500 animate-pulse" />
          <span>{streak} Day Streak</span>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={onToggleSound}
          className="rounded-xl border-amber-200 bg-white hover:bg-amber-100/50 text-amber-900"
          title={soundEnabled ? "Mute sound" : "Enable sound"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-amber-900/40" />}
        </Button>

        <Button
          variant="outline"
          onClick={onOpenStats}
          className="rounded-xl border-amber-200 bg-white hover:bg-amber-100/50 text-amber-900 gap-2 text-xs font-semibold"
        >
          <Trophy className="w-4 h-4 text-amber-600" />
          <span className="hidden sm:inline">Stats</span>
        </Button>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/Timer.tsx}
import { Play, Pause, RotateCcw, SkipForward, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TimerMode } from '@/types';

interface TimerProps {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  totalTime: number;
  onTogglePlay: () => void;
  onReset: () => void;
  onSkip: () => void;
  onChangeMode: (mode: TimerMode) => void;
  onOpenSettings: () => void;
}

export function Timer({
  mode,
  timeLeft,
  isRunning,
  totalTime,
  onTogglePlay,
  onReset,
  onSkip,
  onChangeMode,
  onOpenSettings,
}: TimerProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const modeColors = {
    work: {
      bg: 'bg-amber-50/80',
      text: 'text-amber-950',
      accent: 'text-amber-600',
      ring: 'stroke-amber-600',
      track: 'stroke-amber-200/50',
      btn: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/30',
      badge: 'bg-amber-100 text-amber-900 border-amber-200',
    },
    shortBreak: {
      bg: 'bg-emerald-50/80',
      text: 'text-emerald-950',
      accent: 'text-emerald-600',
      ring: 'stroke-emerald-600',
      track: 'stroke-emerald-200/50',
      btn: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/30',
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    },
    longBreak: {
      bg: 'bg-sky-50/80',
      text: 'text-sky-950',
      accent: 'text-sky-600',
      ring: 'stroke-sky-600',
      track: 'stroke-sky-200/50',
      btn: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/30',
      badge: 'bg-sky-100 text-sky-900 border-sky-200',
    },
  };

  const currentTheme = modeColors[mode];

  return (
    <div className={`flex flex-col items-center justify-center p-8 rounded-3xl border border-amber-900/10 shadow-xl ${currentTheme.bg} backdrop-blur-sm transition-colors duration-500 relative overflow-hidden`}>
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/40 blur-3xl pointer-events-none" />
      
      {/* Mode Switcher Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/5 backdrop-blur-md mb-8 border border-black/5">
        <button
          onClick={() => onChangeMode('work')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'work'
              ? 'bg-white text-amber-950 shadow-sm'
              : 'text-amber-900/60 hover:text-amber-950'
          }`}
        >
          Pomodoro
        </button>
        <button
          onClick={() => onChangeMode('shortBreak')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'shortBreak'
              ? 'bg-white text-emerald-950 shadow-sm'
              : 'text-amber-900/60 hover:text-amber-950'
          }`}
        >
          Short Break
        </button>
        <button
          onClick={() => onChangeMode('longBreak')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'longBreak'
              ? 'bg-white text-sky-950 shadow-sm'
              : 'text-amber-900/60 hover:text-amber-950'
          }`}
        >
          Long Break
        </button>
      </div>

      {/* Circular Timer Display */}
      <div className="relative flex items-center justify-center my-4">
        <svg className="w-72 h-72 transform -rotate-90">
          <circle
            cx="144"
            cy="144"
            r={radius}
            className={`fill-none ${currentTheme.track} transition-all`}
            strokeWidth="12"
          />
          <circle
            cx="144"
            cy="144"
            r={radius}
            className={`fill-none ${currentTheme.ring} transition-all duration-1000 ease-linear`}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-5xl md:text-6xl font-black tracking-tighter font-mono text-amber-950">
            {formatTime(timeLeft)}
          </span>
          <span className={`mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${currentTheme.badge}`}>
            {mode === 'work' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Rest' : 'Long Rest'}
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-4 mt-8">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          className="w-12 h-12 rounded-2xl border-amber-900/10 bg-white/80 hover:bg-white text-amber-900 shadow-sm transition-transform active:scale-95"
          title="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>

        <Button
          size="lg"
          onClick={onTogglePlay}
          className={`w-36 h-14 rounded-2xl font-bold text-base shadow-lg transition-transform active:scale-95 ${currentTheme.btn}`}
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 mr-2" /> Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5 mr-2 fill-current" /> Start
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onSkip}
          className="w-12 h-12 rounded-2xl border-amber-900/10 bg-white/80 hover:bg-white text-amber-900 shadow-sm transition-transform active:scale-95"
          title="Skip Session"
        >
          <SkipForward className="w-5 h-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onOpenSettings}
          className="w-12 h-12 rounded-2xl border-amber-900/10 bg-white/80 hover:bg-white text-amber-900 shadow-sm transition-transform active:scale-95"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/TaskList.tsx}
import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, ListTodo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Task } from '@/types';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSelectTask: (id: string) => void;
}

export function TaskList({
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSelectTask,
}: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim());
    setNewTaskTitle('');
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-amber-900/10 shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
            <ListTodo className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-amber-950">Tasks for Today</h2>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
          {tasks.filter((t) => t.completed).length}/{tasks.length} Done
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <Input
          type="text"
          placeholder="What are you working on?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          className="rounded-xl border-amber-900/10 bg-amber-50/50 focus-visible:ring-amber-600 text-amber-950 placeholder:text-amber-900/40"
        />
        <Button type="submit" className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white shrink-0">
          <Plus className="w-4 h-4 mr-1" /> Add
        </Button>
      </form>

      <div className="space-y-2.5 overflow-y-auto max-h-[320px] pr-1">
        {tasks.length === 0 ? (
          <div className="text-center py-12 px-4 border-2 border-dashed border-amber-900/10 rounded-2xl">
            <p className="text-sm font-medium text-amber-900/50">No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          tasks.map((task) => {
            const isActive = task.id === activeTaskId;
            return (
              <div
                key={task.id}
                onClick={() => onSelectTask(task.id)}
                className={`group flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'border-amber-600 bg-amber-50/80 shadow-sm'
                    : 'border-amber-900/10 bg-white hover:bg-amber-50/40'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTask(task.id);
                    }}
                    className="text-amber-900/40 hover:text-amber-600 transition-colors shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <span
                    className={`text-sm font-medium truncate ${
                      task.completed ? 'line-through text-amber-900/40' : 'text-amber-950'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                    🍅 {task.sessions}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTask(task.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-amber-900/40 hover:text-rose-600 transition-all p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
```

```tsx{path=src/components/StatsModal.tsx}
import { Trophy, Clock, CheckCircle, Flame, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SessionRecord } from '@/types';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: SessionRecord[];
  streak: number;
}

export function StatsModal({ isOpen, onClose, sessions, streak }: StatsModalProps) {
  if (!isOpen) return null;

  const workSessions = sessions.filter((s) => s.mode === 'work');
  const totalMinutesFocused = workSessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
  const hours = Math.floor(totalMinutesFocused / 60);
  const minutes = totalMinutesFocused % 60;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-amber-900/10 relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-700">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-amber-950">Your Statistics</h2>
              <p className="text-xs text-amber-900/60">Overview of your productivity habits</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-amber-100/50 text-amber-900"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-amber-50/80 rounded-2xl p-4 border border-amber-900/10 text-center">
            <div className="flex items-center justify-center text-amber-600 mb-1">
              <CheckCircle className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black text-amber-950">{workSessions.length}</span>
            <p className="text-xs font-semibold text-amber-900/70 mt-0.5">Sessions Done</p>
          </div>

          <div className="bg-amber-50/80 rounded-2xl p-4 border border-amber-900/10 text-center">
            <div className="flex items-center justify-center text-amber-600 mb-1">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black text-amber-950">
              {hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`}
            </span>
            <p className="text-xs font-semibold text-amber-900/70 mt-0.5">Focus Time</p>
          </div>

          <div className="bg-amber-50/80 rounded-2xl p-4 border border-amber-900/10 text-center">
            <div className="flex items-center justify-center text-orange-600 mb-1">
              <Flame className="w-5 h-5 fill-orange-500" />
            </div>
            <span className="text-2xl font-black text-amber-950">{streak}</span>
            <p className="text-xs font-semibold text-amber-900/70 mt-0.5">Day Streak</p>
          </div>
        </div>

        {/* Recent Session History */}
        <div>
          <h3 className="text-sm font-bold text-amber-950 mb-3">Recent Completed Work Sessions</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {workSessions.length === 0 ? (
              <p className="text-xs text-amber-900/50 text-center py-8 border border-dashed border-amber-900/10 rounded-xl">
                No finished sessions yet. Start the timer and get to work!
              </p>
            ) : (
              workSessions.slice(-10).reverse().map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-amber-50/40 border border-amber-900/5 text-xs font-medium"
                >
                  <span className="font-bold text-amber-950 flex items-center gap-2">
                    🍅 Pomodoro Completed
                  </span>
                  <span className="text-amber-900/60">
                    {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
```

```tsx{path=src/components/SettingsModal.tsx}
import { Settings as SettingsIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  onUpdateTimes: (work: number, shortBreak: number, longBreak: number) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  workMinutes,
  shortBreakMinutes,
  longBreakMinutes,
  onUpdateTimes,
}: SettingsModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const work = parseInt((form.elements.namedItem('work') as HTMLInputElement).value, 10);
    const shortBreak = parseInt((form.elements.namedItem('shortBreak') as HTMLInputElement).value, 10);
    const longBreak = parseInt((form.elements.namedItem('longBreak') as HTMLInputElement).value, 10);

    if (work > 0 && shortBreak > 0 && longBreak > 0) {
      onUpdateTimes(work, shortBreak, longBreak);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-amber-900/10 relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-700">
              <SettingsIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-amber-950">Timer Settings</h2>
              <p className="text-xs text-amber-900/60">Customize session durations in minutes</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-amber-100/50 text-amber-900"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="work" className="text-xs font-bold text-amber-950 uppercase tracking-wider">
              Pomodoro (Work)
            </Label>
            <Input
              id="work"
              name="work"
              type="number"
              min="1"
              max="120"
              defaultValue={workMinutes}
              className="rounded-xl border-amber-900/10 bg-amber-50/30 text-amber-950 font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortBreak" className="text-xs font-bold text-amber-950 uppercase tracking-wider">
              Short Break
            </Label>
            <Input
              id="shortBreak"
              name="shortBreak"
              type="number"
              min="1"
              max="60"
              defaultValue={shortBreakMinutes}
              className="rounded-xl border-amber-900/10 bg-amber-50/30 text-amber-950 font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="longBreak" className="text-xs font-bold text-amber-950 uppercase tracking-wider">
              Long Break
            </Label>
            <Input
              id="longBreak"
              name="longBreak"
              type="number"
              min="1"
              max="60"
              defaultValue={longBreakMinutes}
              className="rounded-xl border-amber-900/10 bg-amber-50/30 text-amber-950 font-semibold"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl border-amber-900/10 text-amber-950 hover:bg-amber-50"
            >
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from '@/components/Header';
import { Timer } from '@/components/Timer';
import { TaskList } from '@/components/TaskList';
import { StatsModal } from '@/components/StatsModal';
import { SettingsModal } from '@/components/SettingsModal';
import { TimerMode, Task, SessionRecord } from '@/types';
import { Toaster, toast } from 'sonner';

export default function App() {
  // Configurable Durations in minutes
  const [workDuration, setWorkDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);

  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(workDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Stats & Streak
  const [sessions, setSessions] = useState<SessionRecord[]>(() => {
    const saved = localStorage.getItem('pomofocus_sessions');
    return saved ? JSON.parse(saved) : [];
  });
  const [streak, setStreak] = useState(3);

  // Tasks
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('pomofocus_tasks');
    return saved
      ? JSON.parse(saved)
      : [
          { id: '1', title: 'Design user flow mockup', completed: true, sessions: 2 },
          { id: '2', title: 'Implement core Pomodoro timer', completed: false, sessions: 1 },
        ];
  });
  const [activeTaskId, setActiveTaskId] = useState<string | null>(tasks[1]?.id || null);

  // Modals
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('pomofocus_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('pomofocus_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const playNotificationSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.2); // A5
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } catch {
      // AudioContext not supported or blocked
    }
  }, [soundEnabled]);

  const getTotalTimeForMode = useCallback(
    (currentMode: TimerMode) => {
      switch (currentMode) {
        case 'work':
          return workDuration * 60;
        case 'shortBreak':
          return shortBreakDuration * 60;
        case 'longBreak':
          return longBreakDuration * 60;
      }
    },
    [workDuration, shortBreakDuration, longBreakDuration]
  );

  const handleCompleteSession = useCallback(() => {
    playNotificationSound();

    if (mode === 'work') {
      const newSession: SessionRecord = {
        id: Date.now().toString(),
        mode: 'work',
        timestamp: new Date().toISOString(),
        durationMinutes: workDuration,
      };
      setSessions((prev) => [...prev, newSession]);
      toast.success('Pomodoro completed! Time for a break ☕');

      // Update active task session count
      if (activeTaskId) {
        setTasks((prev) =>
          prev.map((t) => (t.id === activeTaskId ? { ...t, sessions: t.sessions + 1 } : t))
        );
      }

      // Switch to short break
      setMode('shortBreak');
      setTimeLeft(shortBreakDuration * 60);
    } else {
      toast.info('Break finished! Ready to focus again? 💪');
      setMode('work');
      setTimeLeft(workDuration * 60);
    }
    setIsRunning(false);
  }, [mode, workDuration, shortBreakDuration, activeTaskId, playNotificationSound]);

  // Timer tick effect
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleCompleteSession();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, handleCompleteSession]);

  const handleTogglePlay = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getTotalTimeForMode(mode));
  };

  const handleSkip = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('shortBreak');
      setTimeLeft(shortBreakDuration * 60);
      toast.message('Skipped to short break');
    } else {
      setMode('work');
      setTimeLeft(workDuration * 60);
      toast.message('Skipped to focus session');
    }
  };

  const handleChangeMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    switch (newMode) {
      case 'work':
        setTimeLeft(workDuration * 60);
        break;
      case 'shortBreak':
        setTimeLeft(shortBreakDuration * 60);
        break;
      case 'longBreak':
        setTimeLeft(longBreakDuration * 60);
        break;
    }
  };

  const handleUpdateTimes = (newWork: number, newShort: number, newLong: number) => {
    setWorkDuration(newWork);
    setShortBreakDuration(newShort);
    setLongBreakDuration(newLong);

    setIsRunning(false);
    if (mode === 'work') setTimeLeft(newWork * 60);
    else if (mode === 'shortBreak') setTimeLeft(newShort * 60);
    else if (mode === 'longBreak') setTimeLeft(newLong * 60);

    toast.success('Timer settings updated successfully');
  };

  // Task operations
  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      sessions: 0,
    };
    setTasks((prev) => [...prev, newTask]);
    if (!activeTaskId) setActiveTaskId(newTask.id);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50/30 to-amber-100/50 text-amber-950 flex flex-col font-sans antialiased">
      <Toaster position="top-center" richColors />

      <Header
        streak={streak}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onOpenStats={() => setIsStatsOpen(true)}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <Timer
            mode={mode}
            timeLeft={timeLeft}
            isRunning={isRunning}
            totalTime={getTotalTimeForMode(mode)}
            onTogglePlay={handleTogglePlay}
            onReset={handleReset}
            onSkip={handleSkip}
            onChangeMode={handleChangeMode}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        </div>

        <div className="lg:col-span-5 h-full">
          <TaskList
            tasks={tasks}
            activeTaskId={activeTaskId}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onSelectTask={setActiveTaskId}
          />
        </div>
      </main>

      <StatsModal
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        sessions={sessions}
        streak={streak}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        workMinutes={workDuration}
        shortBreakMinutes={shortBreakDuration}
        longBreakMinutes={longBreakDuration}
        onUpdateTimes={handleUpdateTimes}
      />
    </div>
  );
}
```