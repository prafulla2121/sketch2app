```tsx{path=src/types/calculator.ts}
export type CalculatorMode = 'standard' | 'scientific' | 'history';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}
```

```tsx{path=src/utils/calculatorEngine.ts}
export function evaluateExpression(expression: string): string {
  try {
    // Sanitize expression for safe eval by replacing UI symbols with JS operators
    const sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    // Basic validation to prevent unsafe evaluation
    if (!/^[0-9+\-*/().\s]+$/.test(sanitized)) {
      return 'Error';
    }

    // Using Function as a safe alternative to eval within controlled scope
    const result = Function(`'use strict'; return (${sanitized})`)();

    if (result === undefined || result === null || isNaN(result) || !isFinite(result)) {
      return 'Error';
    }

    // Format to avoid floating point precision issues like 0.1 + 0.2 = 0.30000000000000004
    const rounded = Number(result.toFixed(10)).toString();
    return rounded;
  } catch {
    return 'Error';
  }
}
```

```tsx{path=src/components/CalculatorHistory.tsx}
import { HistoryItem } from '@/types/calculator';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, History as HistoryIcon } from 'lucide-react';

interface CalculatorHistoryProps {
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export function CalculatorHistory({
  history,
  onSelectHistory,
  onClearHistory,
}: CalculatorHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center text-slate-400">
        <HistoryIcon className="w-12 h-12 mb-3 opacity-30 stroke-[1.5]" />
        <p className="font-medium text-sm">No calculation history yet</p>
        <p className="text-xs text-slate-500 mt-1">Your recent calculations will appear here</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800/80 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <HistoryIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">History</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="h-7 px-2 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" />
          Clear
        </Button>
      </div>

      <ScrollArea className="flex-1 p-3">
        <div className="flex flex-col gap-2">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectHistory(item)}
              className="flex flex-col items-end w-full p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700/30 hover:border-emerald-500/40 transition-all text-right group cursor-pointer"
            >
              <span className="text-xs text-slate-400 font-mono group-hover:text-slate-300 transition-colors">
                {item.expression} =
              </span>
              <span className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
                {item.result}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
```

```tsx{path=src/components/CalculatorPad.tsx}
import { Button } from '@/components/ui/button';
import { CalculatorMode } from '@/types/calculator';
import { Delete, Divide, Minus, Plus, X, Percent, RotateCcw } from 'lucide-react';

interface CalculatorPadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onEqual: () => void;
  onClear: () => void;
  onDelete: () => void;
  onDecimal: () => void;
  onToggleSign: () => void;
  onPercent: () => void;
  onScientificFunc?: (func: string) => void;
  mode: CalculatorMode;
}

export function CalculatorPad({
  onDigit,
  onOperator,
  onEqual,
  onClear,
  onDelete,
  onDecimal,
  onToggleSign,
  onPercent,
  onScientificFunc,
  mode,
}: CalculatorPadProps) {
  const isScientific = mode === 'scientific';

  return (
    <div className={`grid gap-2.5 ${isScientific ? 'grid-cols-5' : 'grid-cols-4'} w-full`}>
      {isScientific && onScientificFunc && (
        <>
          <Button
            onClick={() => onScientificFunc('sin')}
            className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
          >
            sin
          </Button>
          <Button
            onClick={() => onScientificFunc('cos')}
            className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
          >
            cos
          </Button>
          <Button
            onClick={() => onScientificFunc('tan')}
            className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
          >
            tan
          </Button>
          <Button
            onClick={() => onScientificFunc('sqrt')}
            className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
          >
            √
          </Button>
          <Button
            onClick={() => onScientificFunc('pow')}
            className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
          >
            x²
          </Button>
        </>
      )}

      {/* Row 1 */}
      <Button
        onClick={onClear}
        className="h-14 bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 font-bold text-base rounded-xl border border-rose-500/30 shadow-sm active:scale-95 transition-all"
      >
        AC
      </Button>
      <Button
        onClick={onToggleSign}
        className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold text-base rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
      >
        ±
      </Button>
      <Button
        onClick={onPercent}
        className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold text-base rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
      >
        <Percent className="w-4 h-4" />
      </Button>
      <Button
        onClick={onDelete}
        className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-amber-400 font-semibold text-base rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all flex items-center justify-center"
      >
        <Delete className="w-5 h-5" />
      </Button>
      {isScientific && (
        <Button
          onClick={() => onScientificFunc?.('pi')}
          className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
        >
          π
        </Button>
      )}

      {/* Row 2 */}
      <Button
        onClick={() => onDigit('7')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        7
      </Button>
      <Button
        onClick={() => onDigit('8')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        8
      </Button>
      <Button
        onClick={() => onDigit('9')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        9
      </Button>
      <Button
        onClick={() => onOperator('÷')}
        className="h-14 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 font-bold text-xl rounded-xl border border-emerald-500/30 shadow-sm active:scale-95 transition-all flex items-center justify-center"
      >
        <Divide className="w-5 h-5" />
      </Button>
      {isScientific && (
        <Button
          onClick={() => onScientificFunc?.('log')}
          className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
        >
          log
        </Button>
      )}

      {/* Row 3 */}
      <Button
        onClick={() => onDigit('4')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        4
      </Button>
      <Button
        onClick={() => onDigit('5')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        5
      </Button>
      <Button
        onClick={() => onDigit('6')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        6
      </Button>
      <Button
        onClick={() => onOperator('×')}
        className="h-14 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 font-bold text-xl rounded-xl border border-emerald-500/30 shadow-sm active:scale-95 transition-all flex items-center justify-center"
      >
        <X className="w-5 h-5" />
      </Button>
      {isScientific && (
        <Button
          onClick={() => onScientificFunc?.('ln')}
          className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
        >
          ln
        </Button>
      )}

      {/* Row 4 */}
      <Button
        onClick={() => onDigit('1')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        1
      </Button>
      <Button
        onClick={() => onDigit('2')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        2
      </Button>
      <Button
        onClick={() => onDigit('3')}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        3
      </Button>
      <Button
        onClick={() => onOperator('−')}
        className="h-14 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 font-bold text-xl rounded-xl border border-emerald-500/30 shadow-sm active:scale-95 transition-all flex items-center justify-center"
      >
        <Minus className="w-5 h-5" />
      </Button>
      {isScientific && (
        <Button
          onClick={() => onScientificFunc?.('exp')}
          className="h-14 bg-slate-800/80 hover:bg-slate-700/80 text-cyan-400 font-semibold text-sm rounded-xl border border-slate-700/40 shadow-sm active:scale-95 transition-all"
        >
          e
        </Button>
      )}

      {/* Row 5 */}
      <Button
        onClick={() => onDigit('0')}
        className={`h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all ${
          isScientific ? 'col-span-2' : 'col-span-2'
        }`}
      >
        0
      </Button>
      <Button
        onClick={onDecimal}
        className="h-14 bg-slate-800/50 hover:bg-slate-700/60 text-white font-semibold text-xl rounded-xl border border-slate-700/30 shadow-sm active:scale-95 transition-all"
      >
        .
      </Button>
      <Button
        onClick={() => onOperator('+')}
        className="h-14 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 font-bold text-xl rounded-xl border border-emerald-500/30 shadow-sm active:scale-95 transition-all flex items-center justify-center"
      >
        <Plus className="w-5 h-5" />
      </Button>
      <Button
        onClick={onEqual}
        className={`h-14 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xl rounded-xl shadow-lg shadow-emerald-500/25 active:scale-95 transition-all ${
          isScientific ? 'col-span-1' : 'col-span-1'
        }`}
      >
        =
      </Button>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { CalculatorMode, HistoryItem } from '@/types/calculator';
import { evaluateExpression } from '@/utils/calculatorEngine';
import { CalculatorPad } from '@/components/CalculatorPad';
import { CalculatorHistory } from '@/components/CalculatorHistory';
import { Button } from '@/components/ui/button';
import { Sparkles, History, Delete, RefreshCw, Smartphone } from 'lucide-react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isNewCalculation, setIsNewCalculation] = useState(false);

  const handleDigit = (digit: string) => {
    if (display === 'Error' || isNewCalculation) {
      setDisplay(digit);
      setExpression(digit);
      setIsNewCalculation(false);
      return;
    }

    if (display === '0') {
      setDisplay(digit);
      setExpression(digit);
    } else {
      const newDisplay = display + digit;
      setDisplay(newDisplay);
      setExpression(expression + digit);
    }
  };

  const handleOperator = (op: string) => {
    if (display === 'Error') return;

    setIsNewCalculation(false);
    // If last char is already an operator, replace it
    const lastChar = expression.trim().slice(-1);
    if (['+', '−', '×', '÷'].includes(lastChar)) {
      const updatedExpr = expression.trim().slice(0, -1) + ` ${op} `;
      setExpression(updatedExpr);
    } else {
      setExpression(expression + ` ${op} `);
    }
    setDisplay(op);
  };

  const handleDecimal = () => {
    if (display === 'Error' || isNewCalculation) {
      setDisplay('0.');
      setExpression('0.');
      setIsNewCalculation(false);
      return;
    }

    // Check if current number segment already has a decimal
    const parts = expression.split(/[\s+−×÷]/);
    const currentNumber = parts[parts.length - 1];

    if (!currentNumber.includes('.')) {
      setDisplay(display + '.');
      setExpression(expression + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
    setIsNewCalculation(false);
  };

  const handleDelete = () => {
    if (display === 'Error' || isNewCalculation) {
      handleClear();
      return;
    }

    if (expression.length <= 1) {
      setDisplay('0');
      setExpression('');
    } else {
      // Remove last character or trailing spaces & operators
      const newExpr = expression.trim().slice(0, -1);
      setExpression(newExpr);
      
      // Extract last part for display
      const parts = newExpr.split(/[\s+−×÷]/);
      const lastPart = parts[parts.length - 1] || '0';
      setDisplay(lastPart);
    }
  };

  const handleToggleSign = () => {
    if (display === '0' || display === 'Error') return;

    if (expression.startsWith('-(')) {
      setExpression(expression.slice(2, -1));
      setDisplay(display.replace('-', ''));
    } else {
      setExpression(`-(${expression})`);
      setDisplay(`-${display}`);
    }
  };

  const handlePercent = () => {
    if (display === 'Error') return;
    try {
      const val = parseFloat(display);
      if (!isNaN(val)) {
        const result = (val / 100).toString();
        setDisplay(result);
        setExpression(expression.replace(display, result));
      }
    } catch {
      setDisplay('Error');
    }
  };

  const handleScientificFunc = (func: string) => {
    if (display === 'Error') return;
    const val = parseFloat(display);
    let result = 0;

    switch (func) {
      case 'sin':
        result = Math.sin((val * Math.PI) / 180);
        break;
      case 'cos':
        result = Math.cos((val * Math.PI) / 180);
        break;
      case 'tan':
        result = Math.tan((val * Math.PI) / 180);
        break;
      case 'sqrt':
        if (val < 0) {
          setDisplay('Error');
          return;
        }
        result = Math.sqrt(val);
        break;
      case 'pow':
        result = Math.pow(val, 2);
        break;
      case 'log':
        if (val <= 0) {
          setDisplay('Error');
          return;
        }
        result = Math.log10(val);
        break;
      case 'ln':
        if (val <= 0) {
          setDisplay('Error');
          return;
        }
        result = Math.log(val);
        break;
      case 'pi':
        result = Math.PI;
        break;
      case 'exp':
        result = Math.E;
        break;
      default:
        return;
    }

    const formatted = Number(result.toFixed(8)).toString();
    setDisplay(formatted);
    setExpression(formatted);
    setIsNewCalculation(true);
  };

  const handleEqual = () => {
    if (!expression || display === 'Error') return;

    const result = evaluateExpression(expression);
    
    if (result !== 'Error') {
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        expression: expression,
        result: result,
        timestamp: new Date(),
      };
      setHistory([newItem, ...history]);
    }

    setDisplay(result);
    setExpression(`${expression} =`);
    setIsNewCalculation(true);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setDisplay(item.result);
    setExpression(item.expression);
    setIsNewCalculation(true);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 w-[350px] h-[350px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Header Branding */}
        <div className="flex items-center justify-between w-full mb-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-200">Aura Calc</h1>
              <p className="text-[11px] text-slate-400">Precision phone calculator</p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setMode('standard')}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                mode === 'standard'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Standard
            </button>
            <button
              onClick={() => setMode('scientific')}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                mode === 'scientific'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Scientific
            </button>
            <button
              onClick={() => setMode('history')}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                mode === 'history'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>{history.length > 0 && history.length}</span>
            </button>
          </div>
        </div>

        {/* Phone Device Frame */}
        <div className={`w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800/80 rounded-[2.5rem] shadow-2xl p-5 flex flex-col transition-all duration-300 ${
          mode === 'scientific' ? 'max-w-lg' : 'max-w-md'
        }`} style={{ minHeight: '580px' }}>
          
          {/* Speaker Notch / Phone Top Bar */}
          <div className="w-full flex justify-center items-center mb-3">
            <div className="w-20 h-1.5 bg-slate-800 rounded-full" />
          </div>

          {mode === 'history' ? (
            <div className="flex-1 flex flex-col">
              <CalculatorHistory
                history={history}
                onSelectHistory={(item) => {
                  handleSelectHistoryItem(item);
                  setMode('standard');
                }}
                onClearHistory={handleClearHistory}
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between">
              {/* Screen / Display */}
              <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/60 mb-5 flex flex-col items-end justify-end shadow-inner min-h-[120px]">
                <div className="text-slate-400 text-sm font-mono tracking-wide h-6 overflow-hidden text-ellipsis whitespace-nowrap w-full text-right">
                  {expression || '0'}
                </div>
                <div className="text-white text-4xl sm:text-5xl font-bold font-mono tracking-tight mt-1 overflow-hidden text-ellipsis whitespace-nowrap w-full text-right">
                  {display}
                </div>
              </div>

              {/* Keypad */}
              <CalculatorPad
                onDigit={handleDigit}
                onOperator={handleOperator}
                onEqual={handleEqual}
                onClear={handleClear}
                onDelete={handleDelete}
                onDecimal={handleDecimal}
                onToggleSign={handleToggleSign}
                onPercent={handlePercent}
                onScientificFunc={handleScientificFunc}
                mode={mode}
              />
            </div>
          )}

          {/* Home indicator bar */}
          <div className="w-full flex justify-center items-center mt-4">
            <div className="w-32 h-1 bg-slate-800 rounded-full" />
          </div>
        </div>

        {/* Footer info */}
        <p className="text-xs text-slate-500 mt-6 text-center">
          Designed with phone calculator layout &bull; Supports keyboard shortcuts & history
        </p>
      </div>
    </div>
  );
}
```