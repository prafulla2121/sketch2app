```tsx{path=src/types.ts}
export interface Lap {
  id: number;
  lapNumber: number;
  time: number; // in milliseconds
  diffFromPrevious: number; // in milliseconds
}

export type ThemeColor = 'emerald' | 'amber' | 'indigo' | 'rose' | 'teal';

export interface ThemeConfig {
  name: ThemeColor;
  label: string;
  bgGlow: string;
  primaryBg: string;
  primaryHover: string;
  accentText: string;
  badgeBg: string;
  borderGlow: string;
}
```

```tsx{path=src/utils/format.ts}
export function formatTime(ms: number): {
  minutes: string;
  seconds: string;
  milliseconds: string;
  full: string;
} {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((ms % 1000) / 10); // 2 digits for ms

  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(seconds).padStart(2, '0');
  const formattedMs = String(milliseconds).padStart(2, '0');

  return {
    minutes: formattedMinutes,
    seconds: formattedSeconds,
    milliseconds: formattedMs,
    full: `${formattedMinutes}:${formattedSeconds}.${formattedMs}`,
  };
}
```

```tsx{path=src/components/Header.tsx}
import { Timer, Palette, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { ThemeColor, ThemeConfig } from "@/types";

interface HeaderProps {
  currentTheme: ThemeColor;
  onSelectTheme: (theme: ThemeColor) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const themes: Record<ThemeColor, ThemeConfig> = {
  emerald: {
    name: 'emerald',
    label: 'Emerald Mint',
    bgGlow: 'from-emerald-500/10 to-teal-500/5',
    primaryBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    primaryHover: 'hover:bg-emerald-500/10 hover:text-emerald-400',
    accentText: 'text-emerald-500',
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    borderGlow: 'border-emerald-500/30'
  },
  amber: {
    name: 'amber',
    label: 'Sunset Amber',
    bgGlow: 'from-amber-500/10 to-orange-500/5',
    primaryBg: 'bg-amber-600 hover:bg-amber-700 text-white',
    primaryHover: 'hover:bg-amber-500/10 hover:text-amber-400',
    accentText: 'text-amber-500',
    badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    borderGlow: 'border-amber-500/30'
  },
  indigo: {
    name: 'indigo',
    label: 'Electric Indigo',
    bgGlow: 'from-indigo-500/10 to-blue-500/5',
    primaryBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    primaryHover: 'hover:bg-indigo-500/10 hover:text-indigo-400',
    accentText: 'text-indigo-500',
    badgeBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    borderGlow: 'border-indigo-500/30'
  },
  rose: {
    name: 'rose',
    label: 'Crimson Rose',
    bgGlow: 'from-rose-500/10 to-pink-500/5',
    primaryBg: 'bg-rose-600 hover:bg-rose-700 text-white',
    primaryHover: 'hover:bg-rose-500/10 hover:text-rose-400',
    accentText: 'text-rose-500',
    badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    borderGlow: 'border-rose-500/30'
  },
  teal: {
    name: 'teal',
    label: 'Deep Teal',
    bgGlow: 'from-teal-500/15 to-cyan-500/5',
    primaryBg: 'bg-teal-600 hover:bg-teal-700 text-white',
    primaryHover: 'hover:bg-teal-500/10 hover:text-teal-400',
    accentText: 'text-teal-500',
    badgeBg: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    borderGlow: 'border-teal-500/30'
  }
};

export function Header({ currentTheme, onSelectTheme, soundEnabled, onToggleSound }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-xl bg-slate-900 border border-white/10 ${themes[currentTheme].accentText} shadow-inner`}>
          <Timer className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-100 tracking-tight flex items-center gap-2">
            Chronos<span className={`text-xs px-2 py-0.5 rounded-full border ${themes[currentTheme].badgeBg}`}>PRO</span>
          </h1>
          <p className="text-xs text-slate-400">High-Precision Stopwatch & Lap Analytics</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggleSound} 
          className="text-slate-400 hover:text-slate-100 hover:bg-slate-900 rounded-xl"
          title={soundEnabled ? "Mute sound" : "Enable sound"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-600" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 bg-slate-900/80 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl">
              <Palette className={`w-4 h-4 ${themes[currentTheme].accentText}`} />
              <span className="hidden sm:inline">{themes[currentTheme].label}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 text-slate-200 rounded-xl p-1 shadow-2xl">
            {(Object.keys(themes) as ThemeColor[]).map((key) => (
              <DropdownMenuItem 
                key={key} 
                onClick={() => onSelectTheme(key)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${currentTheme === key ? 'bg-slate-800 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}
              >
                <div className={`w-3 h-3 rounded-full ${themes[key].primaryBg}`} />
                {themes[key].label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/StopwatchDisplay.tsx}
import { formatTime } from "@/utils/format";
import { ThemeColor } from "@/types";

interface StopwatchDisplayProps {
  time: number;
  isRunning: boolean;
  theme: ThemeColor;
}

const ringGlows: Record<ThemeColor, string> = {
  emerald: 'from-emerald-500/20 via-teal-500/5 to-transparent border-emerald-500/30 shadow-emerald-950/50',
  amber: 'from-amber-500/20 via-orange-500/5 to-transparent border-amber-500/30 shadow-amber-950/50',
  indigo: 'from-indigo-500/20 via-blue-500/5 to-transparent border-indigo-500/30 shadow-indigo-950/50',
  rose: 'from-rose-500/20 via-pink-500/5 to-transparent border-rose-500/30 shadow-rose-950/50',
  teal: 'from-teal-500/20 via-cyan-500/5 to-transparent border-teal-500/30 shadow-teal-950/50',
};

const dotGlows: Record<ThemeColor, string> = {
  emerald: 'bg-emerald-400 shadow-emerald-500/50',
  amber: 'bg-amber-400 shadow-amber-500/50',
  indigo: 'bg-indigo-400 shadow-indigo-500/50',
  rose: 'bg-rose-400 shadow-rose-500/50',
  teal: 'bg-teal-400 shadow-teal-500/50',
};

export function StopwatchDisplay({ time, isRunning, theme }: StopwatchDisplayProps) {
  const { minutes, seconds, milliseconds } = formatTime(time);

  return (
    <div className="relative flex flex-col items-center justify-center py-10">
      {/* Outer pulsing ambient aura */}
      {isRunning && (
        <div className={`absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr ${ringGlows[theme]} blur-3xl animate-pulse transition-all duration-700 pointer-events-none`} />
      )}

      {/* Main Clock Dial Container */}
      <div className={`relative flex flex-col items-center justify-center w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-xl transition-all duration-300 ${isRunning ? ringGlows[theme] : 'border-white/5'}`}>
        
        {/* Inner track ring */}
        <div className="absolute inset-3 rounded-full border border-dashed border-white/10 pointer-events-none animate-[spin_60s_linear_infinite]" />

        {/* Live Indicator Dot */}
        <div className="absolute top-8 flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${isRunning ? `${dotGlows[theme]} animate-ping` : 'bg-slate-600'}`} />
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono font-semibold">
            {isRunning ? 'Running' : time > 0 ? 'Paused' : 'Ready'}
          </span>
        </div>

        {/* Time Digits */}
        <div className="flex items-baseline font-mono tracking-tighter select-none mt-4">
          <span className="text-5xl sm:text-6xl font-extrabold text-slate-100 drop-shadow-md">
            {minutes}
          </span>
          <span className="text-4xl sm:text-5xl font-bold text-slate-500 mx-1 animate-pulse">
            :
          </span>
          <span className="text-5xl sm:text-6xl font-extrabold text-slate-100 drop-shadow-md">
            {seconds}
          </span>
          <span className="text-3xl sm:text-4xl font-bold text-slate-500 mx-1">
            .
          </span>
          <span className="text-2xl sm:text-3xl font-semibold text-slate-400 w-12 text-left">
            {milliseconds}
          </span>
        </div>

        {/* Sub-label */}
        <div className="absolute bottom-10 text-xs font-mono text-slate-400">
          {time === 0 ? '00:00.00 total' : `${Math.floor(time / 1000)}s elapsed`}
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/Controls.tsx}
import { Play, Square, RotateCcw, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeColor } from "@/types";

interface ControlsProps {
  isRunning: boolean;
  time: number;
  onStart: () => void;
  onStop: () => void;
  onLap: () => void;
  onReset: () => void;
  theme: ThemeColor;
}

const primaryButtonStyles: Record<ThemeColor, string> = {
  emerald: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/40',
  amber: 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/40',
  indigo: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/40',
  rose: 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/40',
  teal: 'bg-teal-600 hover:bg-teal-500 text-white shadow-teal-900/40',
};

const activeGlowStyles: Record<ThemeColor, string> = {
  emerald: 'border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10',
  amber: 'border-amber-500/40 text-amber-400 hover:bg-amber-500/10',
  indigo: 'border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10',
  rose: 'border-rose-500/40 text-rose-400 hover:bg-rose-500/10',
  teal: 'border-teal-500/40 text-teal-400 hover:bg-teal-500/10',
};

export function Controls({
  isRunning,
  time,
  onStart,
  onStop,
  onLap,
  onReset,
  theme,
}: ControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 my-4">
      {/* Reset / Lap Button */}
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={isRunning ? onLap : onReset}
        disabled={!isRunning && time === 0}
        className={`h-14 px-6 rounded-2xl border-white/10 bg-slate-900/80 text-slate-300 shadow-lg transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${
          isRunning ? activeGlowStyles[theme] : 'hover:bg-slate-800 hover:text-white'
        }`}
      >
        {isRunning ? (
          <>
            <Flag className="w-5 h-5 mr-2" />
            <span className="font-semibold">Lap</span>
          </>
        ) : (
          <>
            <RotateCcw className="w-5 h-5 mr-2" />
            <span className="font-semibold">Reset</span>
          </>
        )}
      </Button>

      {/* Start / Stop Primary Button */}
      {isRunning ? (
        <Button
          type="button"
          size="lg"
          onClick={onStop}
          className="h-16 px-10 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white shadow-xl shadow-rose-950/50 transition-all duration-200 active:scale-95 text-base font-bold tracking-wide"
        >
          <Square className="w-5 h-5 mr-2 fill-current" />
          Stop
        </Button>
      ) : (
        <Button
          type="button"
          size="lg"
          onClick={onStart}
          className={`h-16 px-10 rounded-2xl shadow-xl transition-all duration-200 active:scale-95 text-base font-bold tracking-wide ${primaryButtonStyles[theme]}`}
        >
          <Play className="w-5 h-5 mr-2 fill-current" />
          {time > 0 ? 'Resume' : 'Start'}
        </Button>
      )}
    </div>
  );
}
```

```tsx{path=src/components/LapList.tsx}
import { Lap, ThemeColor } from "@/types";
import { formatTime } from "@/utils/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, TrendingDown, TrendingUp, Award, Flag } from "lucide-react";

interface LapListProps {
  laps: Lap[];
  onClearLaps: () => void;
  theme: ThemeColor;
}

const badgeThemeStyles: Record<ThemeColor, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  teal: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
};

export function LapList({ laps, onClearLaps, theme }: LapListProps) {
  if (laps.length === 0) {
    return (
      <Card className="bg-slate-900/50 border-white/5 backdrop-blur-xl rounded-2xl shadow-xl">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-white/5 flex items-center justify-center text-slate-500 mb-4">
            <Flag className="w-6 h-6" />
          </div>
          <h3 className="text-slate-300 font-semibold mb-1">No laps recorded yet</h3>
          <p className="text-xs text-slate-500 max-w-xs">
            Start the stopwatch and click the &quot;Lap&quot; button to record split times and performance analytics.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Find fastest and slowest laps if we have at least 2 laps
  const times = laps.map((l) => l.diffFromPrevious);
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);

  return (
    <Card className="bg-slate-900/60 border-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/5 px-6">
        <div className="flex items-center gap-3">
          <CardTitle className="text-base font-bold text-slate-200 tracking-tight">
            Lap Records
          </CardTitle>
          <span className={`text-xs px-2.5 py-0.5 rounded-full border font-mono ${badgeThemeStyles[theme]}`}>
            {laps.length} {laps.length === 1 ? 'Lap' : 'Laps'}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearLaps}
          className="text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl h-8 px-3 text-xs gap-1.5 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Laps
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-80 overflow-y-auto divide-y divide-white/5 scrollbar-thin scrollbar-thumb-slate-800">
          {laps.slice().reverse().map((lap) => {
            const isFastest = laps.length > 1 && lap.diffFromPrevious === minTime;
            const isSlowest = laps.length > 1 && lap.diffFromPrevious === maxTime;
            const formattedLap = formatTime(lap.time);
            const formattedDiff = formatTime(lap.diffFromPrevious);

            return (
              <div 
                key={lap.id} 
                className={`flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-white/[0.02] ${
                  isFastest ? 'bg-emerald-500/[0.04]' : isSlowest ? 'bg-rose-500/[0.03]' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-slate-500 w-8">
                    #{lap.lapNumber}
                  </span>
                  <div className="flex items-center gap-2">
                    {isFastest && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Award className="w-3 h-3" /> Fastest
                      </span>
                    )}
                    {isSlowest && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        <TrendingUp className="w-3 h-3" /> Slowest
                      </span>
                    )}
                    {!isFastest && !isSlowest && (
                      <span className="text-xs text-slate-500 font-mono">
                        +{formattedDiff.full}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <span className="text-xs font-mono text-slate-400">
                    +{formattedDiff.full}
                  </span>
                  <span className="text-sm font-mono font-bold text-slate-100 tracking-tight w-24">
                    {formattedLap.full}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useRef, useCallback } from "react";
import { Header } from "@/components/Header";
import { StopwatchDisplay } from "@/components/StopwatchDisplay";
import { Controls } from "@/components/Controls";
import { LapList } from "@/components/LapList";
import { Lap, ThemeColor } from "@/types";
import { Toaster, toast } from "sonner";

export default function App() {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  const [theme, setTheme] = useState<ThemeColor>('emerald');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const startTimeRef = useRef<number>(0);
  const elapsedTimeRef = useRef<number>(0);
  const requestRef = useRef<number>(0);

  // Web Audio API beep sound generator
  const playBeep = useCallback((freq = 580, duration = 0.05) => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio context might be blocked before user interaction
    }
  }, [soundEnabled]);

  const updateStopwatch = useCallback(() => {
    const now = performance.now();
    const currentElapsed = elapsedTimeRef.current + (now - startTimeRef.current);
    setTime(currentElapsed);
    requestRef.current = requestAnimationFrame(updateStopwatch);
  }, []);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = performance.now();
      requestRef.current = requestAnimationFrame(updateStopwatch);
    } else {
      cancelAnimationFrame(requestRef.current);
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [isRunning, updateStopwatch]);

  const handleStart = () => {
    playBeep(660, 0.08);
    setIsRunning(true);
  };

  const handleStop = () => {
    playBeep(440, 0.08);
    setIsRunning(false);
    elapsedTimeRef.current = time;
  };

  const handleLap = () => {
    playBeep(880, 0.06);
    const previousTotalTime = laps.length > 0 ? laps[laps.length - 1].time : 0;
    const diff = time - previousTotalTime;

    const newLap: Lap = {
      id: Date.now(),
      lapNumber: laps.length + 1,
      time: time,
      diffFromPrevious: diff,
    };

    setLaps((prev) => [...prev, newLap]);
    toast.success(`Lap ${newLap.lapNumber} recorded`, {
      description: `Split: +${(diff / 1000).toFixed(2)}s`,
      duration: 2000,
    });
  };

  const handleReset = () => {
    playBeep(330, 0.1);
    setIsRunning(false);
    setTime(0);
    elapsedTimeRef.current = 0;
    setLaps([]);
    toast.info("Stopwatch reset", { duration: 1500 });
  };

  const handleClearLaps = () => {
    playBeep(300, 0.05);
    setLaps([]);
    toast.info("Lap history cleared");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
      <Toaster theme="dark" position="bottom-right" />
      
      <Header 
        currentTheme={theme} 
        onSelectTheme={setTheme} 
        soundEnabled={soundEnabled} 
        onToggleSound={() => setSoundEnabled(!soundEnabled)} 
      />

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col gap-6 justify-start">
        <StopwatchDisplay 
          time={time} 
          isRunning={isRunning} 
          theme={theme} 
        />

        <Controls 
          isRunning={isRunning} 
          time={time} 
          onStart={handleStart} 
          onStop={handleStop} 
          onLap={handleLap} 
          onReset={handleReset} 
          theme={theme} 
        />

        <div className="mt-2">
          <LapList 
            laps={laps} 
            onClearLaps={handleClearLaps} 
            theme={theme} 
          />
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-slate-600 border-t border-white/5">
        Chronos PRO • High Precision Web Stopwatch with Lap Split Analysis
      </footer>
    </div>
  );
}
```