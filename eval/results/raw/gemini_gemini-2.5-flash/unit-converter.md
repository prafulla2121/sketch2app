```tsx{path=src/types.ts}
export type Category = 'length' | 'weight' | 'temperature';

export interface Unit {
  id: string;
  name: string;
  symbol: string;
  category: Category;
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}

export interface HistoryItem {
  id: string;
  category: Category;
  fromValue: number;
  fromUnit: string;
  toValue: number;
  toUnit: string;
  timestamp: Date;
}
```

```tsx{path=src/utils/converter.ts}
import { Category, Unit } from '../types';

export const UNITS: Record<Category, Unit[]> = {
  length: [
    {
      id: 'm',
      name: 'Meter',
      symbol: 'm',
      category: 'length',
      toBase: (v) => v,
      fromBase: (v) => v,
    },
    {
      id: 'km',
      name: 'Kilometer',
      symbol: 'km',
      category: 'length',
      toBase: (v) => v * 1000,
      fromBase: (v) => v / 1000,
    },
    {
      id: 'cm',
      name: 'Centimeter',
      symbol: 'cm',
      category: 'length',
      toBase: (v) => v / 100,
      fromBase: (v) => v * 100,
    },
    {
      id: 'mm',
      name: 'Millimeter',
      symbol: 'mm',
      category: 'length',
      toBase: (v) => v / 1000,
      fromBase: (v) => v * 1000,
    },
    {
      id: 'mi',
      name: 'Mile',
      symbol: 'mi',
      category: 'length',
      toBase: (v) => v * 1609.344,
      fromBase: (v) => v / 1609.344,
    },
    {
      id: 'yd',
      name: 'Yard',
      symbol: 'yd',
      category: 'length',
      toBase: (v) => v * 0.9144,
      fromBase: (v) => v / 0.9144,
    },
    {
      id: 'ft',
      name: 'Foot',
      symbol: 'ft',
      category: 'length',
      toBase: (v) => v * 0.3048,
      fromBase: (v) => v / 0.3048,
    },
    {
      id: 'in',
      name: 'Inch',
      symbol: 'in',
      category: 'length',
      toBase: (v) => v * 0.0254,
      fromBase: (v) => v / 0.0254,
    },
  ],
  weight: [
    {
      id: 'kg',
      name: 'Kilogram',
      symbol: 'kg',
      category: 'weight',
      toBase: (v) => v,
      fromBase: (v) => v,
    },
    {
      id: 'g',
      name: 'Gram',
      symbol: 'g',
      category: 'weight',
      toBase: (v) => v / 1000,
      fromBase: (v) => v * 1000,
    },
    {
      id: 'mg',
      name: 'Milligram',
      symbol: 'mg',
      category: 'weight',
      toBase: (v) => v / 1000000,
      fromBase: (v) => v * 1000000,
    },
    {
      id: 'lb',
      name: 'Pound',
      symbol: 'lb',
      category: 'weight',
      toBase: (v) => v * 0.45359237,
      fromBase: (v) => v / 0.45359237,
    },
    {
      id: 'oz',
      name: 'Ounce',
      symbol: 'oz',
      category: 'weight',
      toBase: (v) => v * 0.028349523125,
      fromBase: (v) => v / 0.028349523125,
    },
    {
      id: 't',
      name: 'Metric Ton',
      symbol: 't',
      category: 'weight',
      toBase: (v) => v * 1000,
      fromBase: (v) => v / 1000,
    },
  ],
  temperature: [
    {
      id: 'c',
      name: 'Celsius',
      symbol: '°C',
      category: 'temperature',
      toBase: (v) => v,
      fromBase: (v) => v,
    },
    {
      id: 'f',
      name: 'Fahrenheit',
      symbol: '°F',
      category: 'temperature',
      toBase: (v) => (v - 32) * (5 / 9),
      fromBase: (v) => v * (9 / 5) + 32,
    },
    {
      id: 'k',
      name: 'Kelvin',
      symbol: 'K',
      category: 'temperature',
      toBase: (v) => v - 273.15,
      fromBase: (v) => v + 273.15,
    },
  ],
};

export function convert(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  category: Category
): number {
  if (isNaN(value)) return 0;
  const units = UNITS[category];
  const fromUnit = units.find((u) => u.id === fromUnitId);
  const toUnit = units.find((u) => u.id === toUnitId);

  if (!fromUnit || !toUnit) return 0;

  const baseValue = fromUnit.toBase(value);
  const result = toUnit.fromBase(baseValue);

  return result;
}

export function formatNumber(num: number): string {
  if (isNaN(num)) return '0';
  if (num === 0) return '0';
  if (Math.abs(num) < 0.000001 || Math.abs(num) > 1e9) {
    return num.toExponential(4);
  }
  // limit decimal places to avoid messy floating point outputs
  const rounded = parseFloat(num.toFixed(6));
  return rounded.toString();
}
```

```tsx{path=src/components/Header.tsx}
import { Compass, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="w-full py-6 px-6 md:px-12 flex items-center justify-between border-b border-emerald-950/10 bg-white/50 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
          <Compass className="w-6 h-6 animate-pulse-slow" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-1.5">
            Metriq <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">Pro</span>
          </h1>
          <p className="text-xs text-slate-500">Precise unit converter & formula reference</p>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-800 font-medium bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/60 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
        <span>Linked instant calculation</span>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/CategoryPicker.tsx}
import { Category } from '../types';
import { Ruler, Weight, Thermometer } from 'lucide-react';

interface CategoryPickerProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export function CategoryPicker({
  activeCategory,
  onSelectCategory,
}: CategoryPickerProps) {
  const categories: { id: Category; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      id: 'length',
      label: 'Length',
      icon: <Ruler className="w-5 h-5" />,
      desc: 'Distance, height, span',
    },
    {
      id: 'weight',
      label: 'Weight',
      icon: <Weight className="w-5 h-5" />,
      desc: 'Mass, heavy, light',
    },
    {
      id: 'temperature',
      label: 'Temperature',
      icon: <Thermometer className="w-5 h-5" />,
      desc: 'Heat, weather, thermal',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mx-auto mb-8">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all duration-200 text-left cursor-pointer group ${
              isActive
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-600/20'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80 shadow-xs hover:border-slate-300'
            }`}
          >
            <div
              className={`p-2.5 rounded-xl transition-colors ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100/70'
              }`}
            >
              {cat.icon}
            </div>
            <div>
              <div className="font-semibold text-sm leading-tight">
                {cat.label}
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  isActive ? 'text-emerald-100' : 'text-slate-400'
                }`}
              >
                {cat.desc}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
```

```tsx{path=src/components/ConverterCard.tsx}
import { useState, useEffect } from 'react';
import { Category, HistoryItem, Unit } from '../types';
import { UNITS, convert, formatNumber } from '../utils/converter';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeftRight, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { toast } from 'sonner';

interface ConverterCardProps {
  category: Category;
  onAddHistory: (item: HistoryItem) => void;
}

export function ConverterCard({ category, onAddHistory }: ConverterCardProps) {
  const units = UNITS[category];

  const [fromUnit, setFromUnit] = useState<string>(units[0].id);
  const [toUnit, setToUnit] = useState<string>(units[1]?.id || units[0].id);

  const [fromValue, setFromValue] = useState<string>('1');
  const [toValue, setToValue] = useState<string>('');
  const [activeInput, setActiveInput] = useState<'from' | 'to'>('from');
  const [copied, setCopied] = useState<boolean>(false);

  // Reset default units when category changes
  useEffect(() => {
    const currentUnits = UNITS[category];
    setFromUnit(currentUnits[0].id);
    setToUnit(currentUnits[1]?.id || currentUnits[0].id);
    setFromValue('1');
    setActiveInput('from');
  }, [category]);

  // Recalculate linked values
  useEffect(() => {
    if (activeInput === 'from') {
      const num = parseFloat(fromValue);
      if (isNaN(num)) {
        setToValue('');
      } else {
        const res = convert(num, fromUnit, toUnit, category);
        setToValue(formatNumber(res));
      }
    } else {
      const num = parseFloat(toValue);
      if (isNaN(num)) {
        setFromValue('');
      } else {
        const res = convert(num, toUnit, fromUnit, category);
        setFromValue(formatNumber(res));
      }
    }
  }, [fromValue, toValue, fromUnit, toUnit, category, activeInput]);

  // Record history when user stops typing or after brief moment
  useEffect(() => {
    const timer = setTimeout(() => {
      const fNum = parseFloat(fromValue);
      const tNum = parseFloat(toValue);
      if (!isNaN(fNum) && !isNaN(tNum) && fNum !== 0) {
        const fUnitObj = units.find((u) => u.id === fromUnit);
        const tUnitObj = units.find((u) => u.id === toUnit);
        if (fUnitObj && tUnitObj) {
          onAddHistory({
            id: Math.random().toString(36).substring(2, 9),
            category,
            fromValue: fNum,
            fromUnit: fUnitObj.symbol,
            toValue: tNum,
            toUnit: tUnitObj.symbol,
            timestamp: new Date(),
          });
        }
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [fromValue, toValue, fromUnit, toUnit]);

  const handleSwap = () => {
    const tempUnit = fromUnit;
    setFromUnit(toUnit);
    setToUnit(tempUnit);

    const tempVal = fromValue;
    setFromValue(toValue);
    setToValue(tempVal);
    setActiveInput(activeInput === 'from' ? 'to' : 'from');
  };

  const handleReset = () => {
    setFromValue('1');
    setActiveInput('from');
    const res = convert(1, fromUnit, toUnit, category);
    setToValue(formatNumber(res));
  };

  const handleCopy = (val: string, unitSymbol: string) => {
    navigator.clipboard.writeText(`${val} ${unitSymbol}`);
    setCopied(true);
    toast.success(`Copied ${val} ${unitSymbol} to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const fromUnitObj = units.find((u) => u.id === fromUnit);
  const toUnitObj = units.find((u) => u.id === toUnit);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl shadow-slate-200/50 border-slate-200/80 rounded-3xl overflow-hidden bg-white">
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 p-6 text-white relative">
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <ArrowLeftRight className="w-32 h-32" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-emerald-300 font-semibold">
              Active Converter
            </span>
            <h2 className="text-xl font-bold capitalize mt-0.5">
              {category} Conversion
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-emerald-200 hover:text-white hover:bg-white/10 gap-1.5 text-xs h-8"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <CardContent className="p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
          {/* From Field */}
          <div className="space-y-2 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 shadow-xs">
            <div className="flex justify-between items-center">
              <Label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                From
              </Label>
              <button
                onClick={() =>
                  fromValue &&
                  fromUnitObj &&
                  handleCopy(fromValue, fromUnitObj.symbol)
                }
                className="text-slate-400 hover:text-emerald-600 transition-colors p-1"
                title="Copy value"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <Input
              type="number"
              value={fromValue}
              onChange={(e) => {
                setActiveInput('from');
                setFromValue(e.target.value);
              }}
              className="text-xl font-bold bg-white border-slate-200 h-12 shadow-inner"
              placeholder="0"
            />
            <Select
              value={fromUnit}
              onValueChange={(val) => {
                if (val) setFromUnit(val);
              }}
            >
              <SelectTrigger className="w-full bg-white border-slate-200 h-10 font-medium">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {units.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center md:pt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={handleSwap}
              className="rounded-full w-12 h-12 border-slate-200 bg-white shadow-md hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all text-slate-600 cursor-pointer"
              title="Swap units"
            >
              <ArrowLeftRight className="w-5 h-5 md:rotate-90" />
            </Button>
          </div>

          {/* To Field */}
          <div className="space-y-2 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 shadow-xs">
            <div className="flex justify-between items-center">
              <Label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                To
              </Label>
              <button
                onClick={() =>
                  toValue &&
                  toUnitObj &&
                  handleCopy(toValue, toUnitObj.symbol)
                }
                className="text-slate-400 hover:text-emerald-600 transition-colors p-1"
                title="Copy value"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <Input
              type="number"
              value={toValue}
              onChange={(e) => {
                setActiveInput('to');
                setToValue(e.target.value);
              }}
              className="text-xl font-bold bg-white border-slate-200 h-12 shadow-inner"
              placeholder="0"
            />
            <Select
              value={toUnit}
              onValueChange={(val) => {
                if (val) setToUnit(val);
              }}
            >
              <SelectTrigger className="w-full bg-white border-slate-200 h-10 font-medium">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {units.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Quick Result formula hint */}
        <div className="bg-emerald-50/60 border border-emerald-200/60 rounded-xl p-4 flex items-start gap-3">
          <div className="p-1 rounded-lg bg-emerald-100 text-emerald-700 mt-0.5">
            <Info className="w-4 h-4" />
          </div>
          <div className="text-xs text-emerald-900 leading-relaxed">
            <span className="font-semibold block mb-0.5">Conversion Formula</span>
            {fromValue || '0'} {fromUnitObj?.symbol} = {toValue || '0'}{' '}
            {toUnitObj?.symbol}
            {category === 'temperature' && (
              <span className="block text-emerald-700 mt-1">
                Note: Temperature conversions factor in absolute offsets (°C, °F,
                K).
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/HistorySidebar.tsx}
import { HistoryItem } from '../types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { History, Trash2, ArrowRight } from 'lucide-react';

interface HistorySidebarProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onSelectHistoryItem: (item: HistoryItem) => void;
}

export function HistorySidebar({
  history,
  onClearHistory,
  onSelectHistoryItem,
}: HistorySidebarProps) {
  if (history.length === 0) {
    return (
      <Card className="w-full max-w-2xl mx-auto mt-6 border-slate-200/80 bg-white/60 shadow-sm rounded-2xl">
        <CardContent className="p-6 text-center text-slate-400">
          <History className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p className="text-sm font-medium">No recent conversions yet</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Your recent calculations will appear here automatically.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto mt-6 border-slate-200/80 bg-white shadow-md rounded-2xl overflow-hidden">
      <CardHeader className="py-4 px-6 border-b border-slate-100 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <History className="w-4 h-4 text-emerald-600" />
          Recent History
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 h-7 text-xs gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </Button>
      </CardHeader>
      <CardContent className="p-4 max-h-60 overflow-y-auto space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectHistoryItem(item)}
            className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-emerald-100/70 text-emerald-800">
                {item.category}
              </span>
              <div className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <span>
                  {item.fromValue} {item.fromUnit}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                <span className="font-semibold text-emerald-900">
                  {item.toValue} {item.toUnit}
                </span>
              </div>
            </div>
            <span className="text-[11px] text-slate-400">
              {new Date(item.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { Category, HistoryItem } from './types';
import { Header } from './components/Header';
import { CategoryPicker } from './components/CategoryPicker';
import { ConverterCard } from './components/ConverterCard';
import { HistorySidebar } from './components/HistorySidebar';
import { Toaster } from '@/components/ui/sonner';

export function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('length');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleAddHistory = (item: HistoryItem) => {
    setHistory((prev) => {
      // Avoid duplicate consecutive identical items
      const last = prev[0];
      if (
        last &&
        last.category === item.category &&
        last.fromValue === item.fromValue &&
        last.fromUnit === item.fromUnit &&
        last.toUnit === item.toUnit
      ) {
        return prev;
      }
      return [item, ...prev].slice(0, 10); // keep max 10
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setActiveCategory(item.category);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      <Header />

      <main className="flex-1 px-4 py-8 md:py-12 max-w-4xl mx-auto w-full flex flex-col justify-center">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Universal Unit Converter
          </h2>
          <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
            Convert seamlessly between length, weight, and temperature with linked
            real-time inputs.
          </p>
        </div>

        <CategoryPicker
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <ConverterCard
          category={activeCategory}
          onAddHistory={handleAddHistory}
        />

        <HistorySidebar
          history={history}
          onClearHistory={handleClearHistory}
          onSelectHistoryItem={handleSelectHistoryItem}
        />
      </main>

      <footer className="py-6 text-center text-xs text-slate-400 border-t border-slate-200/60">
        Metriq Pro &bull; Built with React & Tailwind CSS
      </footer>

      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
```