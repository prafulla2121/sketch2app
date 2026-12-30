```tsx{path=src/types/habit.ts}
export interface Habit {
  id: string;
  name: string;
  category: string;
  iconName: string;
  targetDaysPerWeek: number;
  color: string; // Tailwind color theme identifier
}

export interface HabitLog {
  // Key format: `${habitId}:${dateString}` where dateString is YYYY-MM-DD
  [key: string]: boolean;
}
```

```tsx{path=src/utils/dateUtils.ts}
export function getRecentDays(count = 7): { dateString: string; label: string; dayNumber: number; isToday: boolean }[] {
  const days = [];
  const today = new Date();

  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    const isToday = i === 0;
    const label = isToday 
      ? 'Today' 
      : d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNumber = d.getDate();

    days.push({ dateString, label, dayNumber, isToday });
  }

  return days;
}

export function formatDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
```

```tsx{path=src/components/NewHabitModal.tsx}
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Flame, BookOpen, Droplets, Dumbbell, Smile, Zap, Heart } from "lucide-react";
import { Habit } from "@/types/habit";

interface NewHabitModalProps {
  onAddHabit: (habit: Omit<Habit, "id">) => void;
}

const AVAILABLE_ICONS = [
  { name: "Flame", label: "Flame", icon: Flame },
  { name: "Dumbbell", label: "Fitness", icon: Dumbbell },
  { name: "Droplets", label: "Water", icon: Droplets },
  { name: "BookOpen", label: "Reading", icon: BookOpen },
  { name: "Smile", label: "Mindfulness", icon: Smile },
  { name: "Zap", label: "Energy", icon: Zap },
  { name: "Heart", label: "Health", icon: Heart },
];

const COLOR_OPTIONS = [
  { id: "emerald", label: "Emerald Green", bgClass: "bg-emerald-500" },
  { id: "indigo", label: "Deep Indigo", bgClass: "bg-indigo-500" },
  { id: "amber", label: "Warm Amber", bgClass: "bg-amber-500" },
  { id: "rose", label: "Rose Pink", bgClass: "bg-rose-500" },
  { id: "violet", label: "Violet", bgClass: "bg-violet-500" },
];

export function NewHabitModal({ onAddHabit }: NewHabitModalProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("General");
  const [iconName, setIconName] = useState("Flame");
  const [color, setColor] = useState("emerald");
  const [targetDays, setTargetDays] = useState(7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddHabit({
      name: name.trim(),
      category,
      iconName,
      color,
      targetDaysPerWeek: targetDays,
    });

    setName("");
    setCategory("General");
    setIconName("Flame");
    setColor("emerald");
    setTargetDays(7);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm font-medium transition-all">
          <Plus className="w-4 h-4" />
          Add New Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-2xl border-emerald-100 bg-white">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900 font-serif">Create New Habit</DialogTitle>
            <DialogDescription className="text-slate-500">
              Build a consistent daily routine. Pick an icon and color to personalize your tracker.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">Habit Name</Label>
              <Input
                id="name"
                placeholder="e.g. Read 15 minutes, Drink water..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border-slate-200 focus-visible:ring-emerald-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label className="text-slate-700 font-medium">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="rounded-xl border-slate-200">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Health & Fitness">Health & Fitness</SelectItem>
                    <SelectItem value="Mindfulness">Mindfulness</SelectItem>
                    <SelectItem value="Learning">Learning</SelectItem>
                    <SelectItem value="Productivity">Productivity</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label className="text-slate-700 font-medium">Target / Week</Label>
                <Select value={String(targetDays)} onValueChange={(v) => setTargetDays(Number(v))}>
                  <SelectTrigger className="rounded-xl border-slate-200">
                    <SelectValue placeholder="Target" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 days / week</SelectItem>
                    <SelectItem value="5">5 days / week</SelectItem>
                    <SelectItem value="7">7 days / week (Daily)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label className="text-slate-700 font-medium">Icon</Label>
              <div className="flex gap-2 flex-wrap">
                {AVAILABLE_ICONS.map((item) => {
                  const IconComp = item.icon;
                  const isSelected = iconName === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setIconName(item.name)}
                      className={`p-3 rounded-xl border transition-all flex items-center justify-center ${
                        isSelected 
                          ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-xs" 
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                      title={item.label}
                    >
                      <IconComp className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-2">
              <Label className="text-slate-700 font-medium">Color Theme</Label>
              <div className="flex gap-3">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c.id)}
                    className={`w-8 h-8 rounded-full ${c.bgClass} transition-transform ${
                      color === c.id ? "ring-2 ring-offset-2 ring-slate-900 scale-110" : "opacity-80 hover:opacity-100"
                    }`}
                    title={c.label}
                  />
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl border-slate-200">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white">
              Save Habit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/HabitStats.tsx}
import { Card, CardContent } from "@/components/ui/card";
import { Habit, HabitLog } from "@/types/habit";
import { getRecentDays } from "@/utils/dateUtils";
import { CheckCircle2, Flame, Trophy, TrendingUp } from "lucide-react";

interface HabitStatsProps {
  habits: Habit[];
  logs: HabitLog;
}

export function HabitStats({ habits, logs }: HabitStatsProps) {
  const recentDays = getRecentDays(7);

  // Calculate completions over last 7 days across all habits
  let totalPossible = habits.length * 7;
  let totalCompleted = 0;

  habits.forEach((habit) => {
    recentDays.forEach((day) => {
      if (logs[`${habit.id}:${day.dateString}`]) {
        totalCompleted++;
      }
    });
  });

  const completionRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

  // Find max streak among all habits
  function getStreak(habitId: string): number {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      if (logs[`${habitId}:${dateStr}`]) {
        streak++;
      } else if (i > 0) {
        // Allow missing today if not checked yet, but break on older missing days
        break;
      }
    }
    return streak;
  }

  let maxStreak = 0;
  habits.forEach((habit) => {
    const s = getStreak(habit.id);
    if (s > maxStreak) maxStreak = s;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <Card className="rounded-2xl border-emerald-100 bg-gradient-to-br from-white to-emerald-50/40 shadow-xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800/70">7-Day Completion</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-serif">{completionRate}%</h3>
            <p className="text-xs text-slate-500 mt-0.5">{totalCompleted} of {totalPossible} checks</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
            <TrendingUp className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-amber-100 bg-gradient-to-br from-white to-amber-50/40 shadow-xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/70">Top Active Streak</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-serif">{maxStreak} Days</h3>
            <p className="text-xs text-slate-500 mt-0.5">Keep the momentum going!</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-inner">
            <Flame className="w-6 h-6 fill-amber-500/20" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-indigo-100 bg-gradient-to-br from-white to-indigo-50/40 shadow-xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-800/70">Active Habits</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-serif">{habits.length} Habits</h3>
            <p className="text-xs text-slate-500 mt-0.5">Tracked daily</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-inner">
            <Trophy className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/HabitGrid.tsx}
import { Habit, HabitLog } from "@/types/habit";
import { getRecentDays } from "@/utils/dateUtils";
import { Flame, Dumbbell, Droplets, BookOpen, Smile, Zap, Heart, Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HabitGridProps {
  habits: Habit[];
  logs: HabitLog;
  onToggleLog: (habitId: string, dateString: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Flame,
  Dumbbell,
  Droplets,
  BookOpen,
  Smile,
  Zap,
  Heart,
};

const COLOR_CLASSES: Record<string, { bg: string; text: string; border: string; activeBg: string }> = {
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", activeBg: "bg-emerald-600 border-emerald-600 text-white" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", activeBg: "bg-indigo-600 border-indigo-600 text-white" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", activeBg: "bg-amber-600 border-amber-600 text-white" },
  rose: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", activeBg: "bg-rose-600 border-rose-600 text-white" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", activeBg: "bg-violet-600 border-violet-600 text-white" },
};

export function HabitGrid({ habits, logs, onToggleLog, onDeleteHabit }: HabitGridProps) {
  const recentDays = getRecentDays(7);

  // Calculate streak for a habit
  function calculateStreak(habitId: string): number {
    let streak = 0;
    const today = new Date();
    // Look back up to 30 days
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      const isChecked = logs[`${habitId}:${dateStr}`];
      if (isChecked) {
        streak++;
      } else if (i === 0) {
        // If today is not checked yet, don't break streak immediately, check yesterday
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  if (habits.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-3xl border border-emerald-100 shadow-xs">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Flame className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 font-serif">No habits tracked yet</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1 mb-6">
          Click the "Add New Habit" button above to start your daily consistency journey.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500 w-72">
                Habit
              </th>
              <th className="py-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-center w-28">
                Streak
              </th>
              {recentDays.map((day) => (
                <th key={day.dateString} className="py-4 px-3 text-center w-20">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-tight">{day.label}</div>
                  <div className={`text-sm font-bold mt-0.5 ${day.isToday ? 'text-emerald-600 bg-emerald-50 rounded-full w-6 h-6 flex items-center justify-center mx-auto' : 'text-slate-700'}`}>
                    {day.dayNumber}
                  </div>
                </th>
              ))}
              <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-400 w-16">
                
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {habits.map((habit) => {
              const IconComponent = ICON_MAP[habit.iconName] || Flame;
              const theme = COLOR_CLASSES[habit.color] || COLOR_CLASSES.emerald;
              const streak = calculateStreak(habit.id);

              return (
                <tr key={habit.id} className="hover:bg-slate-50/50 transition-colors group">
                  {/* Habit Name & Category */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl ${theme.bg} ${theme.text} flex items-center justify-center shrink-0 shadow-xs`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm leading-tight">{habit.name}</h4>
                        <span className="inline-block px-2 py-0.5 mt-1 text-[10px] font-medium bg-slate-100 text-slate-600 rounded-full">
                          {habit.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Streak Count */}
                  <td className="py-4 px-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-bold text-xs border border-amber-200/60 shadow-xs">
                      <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                      <span>{streak} {streak === 1 ? 'day' : 'days'}</span>
                    </div>
                  </td>

                  {/* 7-Day Checkboxes */}
                  {recentDays.map((day) => {
                    const logKey = `${habit.id}:${day.dateString}`;
                    const isChecked = !!logs[logKey];

                    return (
                      <td key={day.dateString} className="py-4 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleLog(habit.id, day.dateString)}
                          className={`w-9 h-9 rounded-xl mx-auto flex items-center justify-center transition-all shadow-xs ${
                            isChecked
                              ? theme.activeBg + " scale-105 shadow-sm"
                              : "border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-100 text-transparent"
                          }`}
                          aria-label={`Toggle ${habit.name} for ${day.label}`}
                        >
                          <Check className={`w-4 h-4 stroke-[3] ${isChecked ? 'text-white' : 'text-slate-300'}`} />
                        </button>
                      </td>
                    );
                  })}

                  {/* Actions / Delete */}
                  <td className="py-4 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteHabit(habit.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl w-8 h-8"
                      title="Delete habit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Habit, HabitLog } from "@/types/habit";
import { HabitGrid } from "@/components/HabitGrid";
import { HabitStats } from "@/components/HabitStats";
import { NewHabitModal } from "@/components/NewHabitModal";
import { getRecentDays, formatDateString } from "@/utils/dateUtils";
import { Sparkles, Calendar, CheckCircle2 } from "lucide-react";
import { Toaster, toast } from "sonner";

// Default sample habits for new visitors
const DEFAULT_HABITS: Habit[] = [
  { id: "h-1", name: "Morning Hydration (500ml)", category: "Health & Fitness", iconName: "Droplets", color: "emerald", targetDaysPerWeek: 7 },
  { id: "h-2", name: "Read 15 Pages", category: "Learning", iconName: "BookOpen", color: "indigo", targetDaysPerWeek: 5 },
  { id: "h-3", name: "30 Min Workout", category: "Health & Fitness", iconName: "Dumbbell", color: "rose", targetDaysPerWeek: 4 },
  { id: "h-4", name: "Daily Meditation", category: "Mindfulness", iconName: "Smile", color: "amber", targetDaysPerWeek: 7 },
  { id: "h-5", name: "Write Daily Journal", category: "Productivity", iconName: "Flame", color: "violet", targetDaysPerWeek: 7 },
];

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("habit_tracker_habits");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEFAULT_HABITS;
  });

  const [logs, setLogs] = useState<HabitLog>(() => {
    const saved = localStorage.getItem("habit_tracker_logs");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    
    // Seed some mock checks for initial delightful experience
    const initialLogs: HabitLog = {};
    const recent = getRecentDays(7);
    DEFAULT_HABITS.forEach((h, idx) => {
      recent.forEach((r, dayIdx) => {
        // Check some random days
        if ((idx + dayIdx) % 2 === 0 || dayIdx === 6) {
          initialLogs[`${h.id}:${r.dateString}`] = true;
        }
      });
    });
    return initialLogs;
  });

  useEffect(() => {
    localStorage.setItem("habit_tracker_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("habit_tracker_logs", JSON.stringify(logs));
  }, [logs]);

  const handleToggleLog = (habitId: string, dateString: string) => {
    const key = `${habitId}:${dateString}`;
    setLogs((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
        toast.success("Great job! Habit checked off.", {
          position: "bottom-right",
          duration: 1500,
        });
      }
      return next;
    });
  };

  const handleAddHabit = (newHabitData: Omit<Habit, "id">) => {
    const newHabit: Habit = {
      ...newHabitData,
      id: `habit-${Date.now()}`,
    };
    setHabits((prev) => [...prev, newHabit]);
    toast.success(`"${newHabit.name}" added successfully!`, {
      position: "bottom-right",
    });
  };

  const handleDeleteHabit = (habitId: string) => {
    const target = habits.find((h) => h.id === habitId);
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setLogs((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${habitId}:`)) {
          delete next[k];
        }
      });
      return next;
    });
    if (target) {
      toast.info(`Deleted "${target.name}"`, { position: "bottom-right" });
    }
  };

  const todayStr = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 font-sans pb-16">
      <Toaster />
      
      {/* Top Header Banner */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-xs">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 font-serif">Momentum</h1>
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                {todayStr}
              </p>
            </div>
          </div>

          <NewHabitModal onAddHabit={handleAddHabit} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 pt-8">
        {/* Intro greeting */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 font-serif">Daily Habit Tracker</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Check off your daily habits and maintain your streak across the last 7 days.
            </p>
          </div>
        </div>

        {/* High-level stats row */}
        <HabitStats habits={habits} logs={logs} />

        {/* Main Habit Grid Table */}
        <HabitGrid
          habits={habits}
          logs={logs}
          onToggleLog={handleToggleLog}
          onDeleteHabit={handleDeleteHabit}
        />

        {/* Footer tip */}
        <div className="mt-8 text-center text-xs text-slate-400">
          Tip: Click on any date box to toggle habit completion. Streaks update automatically!
        </div>
      </main>
    </div>
  );
}
```