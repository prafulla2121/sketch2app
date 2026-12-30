```tsx{path=src/types/calculator.ts}
export type HistoryItem = {
  id: string;
  expression: string;
  result: string;
  timestamp: string;
};

export type ThemeMode = 'emerald' | 'amber' | 'indigo' | 'rose';
```

```tsx{path=src/components/CalculatorHistory.tsx}
import React from 'react';
import { HistoryItem } from '@/types/calculator';
import { Button } from '@/components/ui/button';
import { Trash2, History, RotateCcw } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CalculatorHistoryProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onSelectHistoryItem: (item: HistoryItem) => void;
  theme: string;
}

const themeBorderMap: Record<string, string> = {
  emerald: 'hover:border-emerald-500/40',
  amber: 'hover:border-amber-500/40',
  indigo: 'hover:border-indigo-500/40',
  rose: 'hover:border-rose-500/40',
};

export const CalculatorHistory: React.FC<CalculatorHistoryProps> = ({
  history,
  onClearHistory,
  onSelectHistoryItem,
  theme,
}) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 shadow-2xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-slate-200 font-medium">
          <History className="w-4 h-4 text-slate-400" />
          <span>Calculation History</span>
        </div>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearHistory}
            className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 h-8 px-2 text-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1 my-4 pr-3">
        {history.length === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center text-center text-slate-500 gap-2">
            <RotateCcw className="w-8 h-8 stroke-1 text-slate-600" />
            <p className="text-sm">No calculations yet</p>
            <p className="text-xs text-slate-600">Your recent history will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectHistoryItem(item)}
                className={`group p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/50 cursor-pointer transition-all duration-200 ${
                  themeBorderMap[theme] || 'hover:border-emerald-500/40'
                } hover:bg-slate-800/80 hover:shadow-lg`}
              >
                <div className="text-xs text-slate-400 text-right font-mono mb-1">
                  {item.expression} =
                </div>
                <div className="text-lg font-semibold text-slate-100 text-right font-mono tracking-tight">
                  {item.result}
                </div>
                <div className="text-[10px] text-slate-500 text-right mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  {item.timestamp}
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
};
```

```tsx{path=src/components/ThemeSelector.tsx}
import React from 'react';
import { ThemeMode } from '@/types/calculator';
import { Palette } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

const themes: { id: ThemeMode; name: string; colorClass: string; bgClass: string }[] = [
  { id: 'emerald', name: 'Emerald', colorClass: 'bg-emerald-500', bgClass: 'text-emerald-400' },
  { id: 'amber', name: 'Amber', colorClass: 'bg-amber-500', bgClass: 'text-amber-400' },
  { id: 'indigo', name: 'Indigo', colorClass: 'bg-indigo-500', bgClass: 'text-indigo-400' },
  { id: 'rose', name: 'Rose', colorClass: 'bg-rose-500', bgClass: 'text-rose-400' },
];

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeChange }) => {
  return (
    <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 p-1.5 rounded-full backdrop-blur-md">
      <div className="pl-2 pr-1 flex items-center gap-1.5 text-xs text-slate-400 font-medium">
        <Palette className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Theme</span>
      </div>
      <div className="flex items-center gap-1">
        {themes.map((t) => {
          const isSelected = currentTheme === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                isSelected
                  ? 'bg-slate-800 text-white shadow-md border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${t.colorClass}`} />
              <span>{t.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/Calculator.tsx}
import React, { useState, useEffect, useCallback } from 'react';
import { HistoryItem, ThemeMode } from '@/types/calculator';
import { Delete, Sparkles } from 'lucide-react';

interface CalculatorProps {
  onAddHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  theme: ThemeMode;
}

const themeAccents: Record<ThemeMode, { operatorBg: string; operatorActive: string; equalsBg: string; textAccent: string; ring: string }> = {
  emerald: {
    operatorBg: 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/20',
    operatorActive: 'bg-emerald-500 text-slate-950 font-bold',
    equalsBg: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30',
    textAccent: 'text-emerald-400',
    ring: 'focus:ring-emerald-500/40',
  },
  amber: {
    operatorBg: 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25 border-amber-500/20',
    operatorActive: 'bg-amber-500 text-slate-950 font-bold',
    equalsBg: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30',
    textAccent: 'text-amber-400',
    ring: 'focus:ring-amber-500/40',
  },
  indigo: {
    operatorBg: 'bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25 border-indigo-500/20',
    operatorActive: 'bg-indigo-500 text-slate-950 font-bold',
    equalsBg: 'bg-indigo-500 hover:bg-indigo-400 text-slate-950 shadow-indigo-500/30',
    textAccent: 'text-indigo-400',
    ring: 'focus:ring-indigo-500/40',
  },
  rose: {
    operatorBg: 'bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 border-rose-500/20',
    operatorActive: 'bg-rose-500 text-slate-950 font-bold',
    equalsBg: 'bg-rose-500 hover:bg-rose-400 text-slate-950 shadow-rose-500/30',
    textAccent: 'text-rose-400',
    ring: 'focus:ring-rose-500/40',
  },
};

export const Calculator: React.FC<CalculatorProps> = ({ onAddHistory, theme }) => {
  const [display, setDisplay] = useState<string>('0');
  const [equation, setEquation] = useState<string>('');
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);
  const [lastOperator, setLastOperator] = useState<string | null>(null);
  const [isResult, setIsResult] = useState<boolean>(false);

  const currentTheme = themeAccents[theme] || themeAccents.emerald;

  // Clear all
  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setWaitingForOperand(false);
    setLastOperator(null);
    setIsResult(false);
  };

  // Input digit
  const inputDigit = useCallback((digit: string) => {
    if (waitingForOperand || isResult) {
      setDisplay(digit);
      setWaitingForOperand(false);
      setIsResult(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  }, [waitingForOperand, isResult, display]);

  // Input decimal
  const inputDecimal = useCallback(() => {
    if (waitingForOperand || isResult) {
      setDisplay('0.');
      setWaitingForOperand(false);
      setIsResult(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  }, [waitingForOperand, isResult, display]);

  // Toggle sign (+/-)
  const toggleSign = () => {
    if (display === '0') return;
    const newValue = display.startsWith('-') ? display.slice(1) : '-' + display;
    setDisplay(newValue);
  };

  // Percentage
  const percentage = () => {
    const value = parseFloat(display);
    if (isNaN(value)) return;
    const newValue = String(value / 100);
    setDisplay(newValue);
  };

  // Backspace
  const handleBackspace = useCallback(() => {
    if (isResult || waitingForOperand) return;
    if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  }, [isResult, waitingForOperand, display]);

  // Calculation helper
  const calculateResult = (firstVal: number, secondVal: number, op: string): number => {
    switch (op) {
      case '+':
        return firstVal + secondVal;
      case '-':
        return firstVal - secondVal;
      case '×':
        return firstVal * secondVal;
      case '÷':
        return secondVal === 0 ? 0 : firstVal / secondVal;
      default:
        return secondVal;
    }
  };

  // Operator handling (+ - x /)
  const performOperation = useCallback((nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (equation === '') {
      setEquation(`${display} ${nextOperator}`);
      setLastOperator(nextOperator);
    } else if (lastOperator) {
      // If user presses operator immediately after equals or another operator
      if (waitingForOperand && !isResult) {
        setEquation(equation.slice(0, -2) + `${nextOperator} `);
        setLastOperator(nextOperator);
        return;
      }

      const parts = equation.split(' ');
      const firstVal = parseFloat(parts[0]);
      const currentOp = parts[1] || lastOperator;

      const result = calculateResult(firstVal, inputValue, currentOp);
      const formattedResult = parseFloat(result.toPrecision(12)).toString();

      if (nextOperator === '=') {
        onAddHistory({
          expression: `${equation} ${display}`,
          result: formattedResult,
        });
        setDisplay(formattedResult);
        setEquation('');
        setLastOperator(null);
        setIsResult(true);
        setWaitingForOperand(true);
        return;
      } else {
        setDisplay(formattedResult);
        setEquation(`${formattedResult} ${nextOperator}`);
        setLastOperator(nextOperator);
      }
    }

    setWaitingForOperand(true);
    setIsResult(false);
  }, [display, equation, lastOperator, waitingForOperand, isResult, onAddHistory]);

  const handleEquals = useCallback(() => {
    if (!lastOperator || equation === '') return;

    const inputValue = parseFloat(display);
    const parts = equation.split(' ');
    const firstVal = parseFloat(parts[0]);
    const currentOp = parts[1] || lastOperator;

    const result = calculateResult(firstVal, inputValue, currentOp);
    const formattedResult = parseFloat(result.toPrecision(12)).toString();

    onAddHistory({
      expression: `${equation} ${display}`,
      result: formattedResult,
    });

    setDisplay(formattedResult);
    setEquation('');
    setLastOperator(null);
    setIsResult(true);
    setWaitingForOperand(true);
  }, [display, equation, lastOperator, onAddHistory]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key >= '0' && e.key <= '9')) {
        inputDigit(e.key);
      } else if (e.key === '.') {
        inputDecimal();
      } else if (e.key === '+' || e.key === '-') {
        performOperation(e.key);
      } else if (e.key === '*') {
        performOperation('×');
      } else if (e.key === '/') {
        e.preventDefault();
        performOperation('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputDigit, inputDecimal, performOperation, handleEquals, handleBackspace]);

  // Format display string with commas for large numbers if no decimal active
  const formatDisplay = (val: string) => {
    if (val.includes('e')) return val; // scientific notation
    const parts = val.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1] !== undefined ? `.${parts[1]}` : '';
    
    const negative = integerPart.startsWith('-');
    const digitsOnly = negative ? integerPart.slice(1) : integerPart;
    
    const formattedInteger = digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (negative ? '-' : '') + formattedInteger + decimalPart;
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-950/80 backdrop-blur-2xl border border-slate-800/90 rounded-[40px] p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col relative overflow-hidden">
      {/* Subtle ambient glow top */}
      <div className={`absolute -top-24 -left-24 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none ${
        theme === 'emerald' ? 'bg-emerald-500' :
        theme === 'amber' ? 'bg-amber-500' :
        theme === 'indigo' ? 'bg-indigo-500' : 'bg-rose-500'
      }`} />

      {/* Calculator Screen */}
      <div className="mb-6 pt-4 px-3 flex flex-col items-end justify-end min-h-[120px] bg-slate-900/60 border border-slate-800/70 rounded-3xl relative">
        {/* Equation preview */}
        <div className="text-xs font-mono text-slate-400 h-6 overflow-x-auto max-w-full text-right tracking-wider mb-1">
          {equation}
        </div>
        {/* Main Display */}
        <div className="text-4xl sm:text-5xl font-mono font-bold text-slate-100 tracking-tight pb-2 overflow-x-auto max-w-full text-right select-all">
          {formatDisplay(display)}
        </div>
      </div>

      {/* Keypad Grid (Phone Calculator Layout) */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1: AC, +/-, %, ÷ */}
        <button
          onClick={handleClear}
          className="h-16 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-red-400 font-semibold text-base transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          {display !== '0' || equation !== '' ? 'C' : 'AC'}
        </button>
        <button
          onClick={toggleSign}
          className="h-16 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-base transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          ±
        </button>
        <button
          onClick={percentage}
          className="h-16 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-base transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          %
        </button>
        <button
          onClick={() => performOperation('÷')}
          className={`h-16 rounded-2xl border text-xl font-medium transition-all active:scale-95 flex items-center justify-center shadow-sm ${
            lastOperator === '÷' && waitingForOperand
              ? currentTheme.operatorActive
              : currentTheme.operatorBg
          }`}
        >
          ÷
        </button>

        {/* Row 2: 7, 8, 9, × */}
        <button
          onClick={() => inputDigit('7')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          7
        </button>
        <button
          onClick={() => inputDigit('8')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          8
        </button>
        <button
          onClick={() => inputDigit('9')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          9
        </button>
        <button
          onClick={() => performOperation('×')}
          className={`h-16 rounded-2xl border text-xl font-medium transition-all active:scale-95 flex items-center justify-center shadow-sm ${
            lastOperator === '×' && waitingForOperand
              ? currentTheme.operatorActive
              : currentTheme.operatorBg
          }`}
        >
          ×
        </button>

        {/* Row 3: 4, 5, 6, - */}
        <button
          onClick={() => inputDigit('4')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          4
        </button>
        <button
          onClick={() => inputDigit('5')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          5
        </button>
        <button
          onClick={() => inputDigit('6')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          6
        </button>
        <button
          onClick={() => performOperation('-')}
          className={`h-16 rounded-2xl border text-xl font-medium transition-all active:scale-95 flex items-center justify-center shadow-sm ${
            lastOperator === '-' && waitingForOperand
              ? currentTheme.operatorActive
              : currentTheme.operatorBg
          }`}
        >
          -
        </button>

        {/* Row 4: 1, 2, 3, + */}
        <button
          onClick={() => inputDigit('1')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          1
        </button>
        <button
          onClick={() => inputDigit('2')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          2
        </button>
        <button
          onClick={() => inputDigit('3')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          3
        </button>
        <button
          onClick={() => performOperation('+')}
          className={`h-16 rounded-2xl border text-xl font-medium transition-all active:scale-95 flex items-center justify-center shadow-sm ${
            lastOperator === '+' && waitingForOperand
              ? currentTheme.operatorActive
              : currentTheme.operatorBg
          }`}
        >
          +
        </button>

        {/* Row 5: 0, ., Backspace, = */}
        <button
          onClick={() => inputDigit('0')}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          0
        </button>
        <button
          onClick={inputDecimal}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-100 font-medium text-xl transition-all active:scale-95 flex items-center justify-center shadow-sm"
        >
          .
        </button>
        <button
          onClick={handleBackspace}
          className="h-16 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 text-slate-300 font-medium text-lg transition-all active:scale-95 flex items-center justify-center shadow-sm"
          title="Backspace"
        >
          <Delete className="w-5 h-5" />
        </button>
        <button
          onClick={handleEquals}
          className={`h-16 rounded-2xl font-bold text-2xl transition-all active:scale-95 flex items-center justify-center shadow-lg ${currentTheme.equalsBg}`}
        >
          =
        </button>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Calculator } from '@/components/Calculator';
import { CalculatorHistory } from '@/components/CalculatorHistory';
import { ThemeSelector } from '@/components/ThemeSelector';
import { HistoryItem, ThemeMode } from '@/types/calculator';
import { Sparkles, Calculator as CalcIcon } from 'lucide-react';

export function App() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [theme, setTheme] = useState<ThemeMode>('emerald');

  const handleAddHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36.substring(2, 9)),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setHistory((prev) => [newItem, ...prev].slice(0, 30)); // Keep max 30 items
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    // Optionally load back or do nothing, or we can add quick interaction
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b border-slate-900/80 bg-slate-950/60 backdrop-blur-xl sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner">
              <CalcIcon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-serif tracking-tight text-slate-100 flex items-center gap-2">
                AetherCalc
                <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 font-normal">
                  v1.0
                </span>
              </h1>
              <p className="text-xs text-slate-400">Phone-style precision calculation experience</p>
            </div>
          </div>

          <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column / Main Calculator */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-sm">
            <Calculator onAddHistory={handleAddHistory} theme={theme} />
          </div>
        </div>

        {/* Right Column / History Drawer / Panel */}
        <div className="lg:col-span-6 h-[500px] sm:h-[560px] max-w-md w-full mx-auto lg:max-w-none">
          <CalculatorHistory
            history={history}
            onClearHistory={handleClearHistory}
            onSelectHistoryItem={handleSelectHistoryItem}
            theme={theme}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-900/60 py-6 px-6 text-center text-xs text-slate-500 bg-slate-950/40">
        <p>AetherCalc • Built with React, Tailwind CSS & shadcn/ui</p>
      </footer>
    </div>
  );
}
```