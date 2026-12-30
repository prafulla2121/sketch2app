```tsx{path=src/types/converter.ts}
export type Category = 'length' | 'weight' | 'temperature';

export interface Unit {
  id: string;
  name: string;
  symbol: string;
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}
```

```tsx{path=src/utils/units.ts}
import { Category, Unit } from '../types/converter';

export const CATEGORIES: { id: Category; name: string; icon: string; description: string }[] = [
  { id: 'length', name: 'Length', icon: 'Ruler', description: 'Meters, feet, miles, inches & more' },
  { id: 'weight', name: 'Weight & Mass', icon: 'Scale', description: 'Kilograms, pounds, grams, ounces' },
  { id: 'temperature', name: 'Temperature', icon: 'Thermometer', description: 'Celsius, Fahrenheit, Kelvin' },
];

export const UNITS: Record<Category, Unit[]> = {
  length: [
    {
      id: 'm',
      name: 'Meter',
      symbol: 'm',
      toBase: (v) => v,
      fromBase: (v) => v,
    },
    {
      id: 'km',
      name: 'Kilometer',
      symbol: 'km',
      toBase: (v) => v * 1000,
      fromBase: (v) => v / 1000,
    },
    {
      id: 'cm',
      name: 'Centimeter',
      symbol: 'cm',
      toBase: (v) => v / 100,
      fromBase: (v) => v * 100,
    },
    {
      id: 'mm',
      name: 'Millimeter',
      symbol: 'mm',
      toBase: (v) => v / 1000,
      fromBase: (v) => v * 1000,
    },
    {
      id: 'mi',
      name: 'Mile',
      symbol: 'mi',
      toBase: (v) => v * 1609.344,
      fromBase: (v) => v / 1609.344,
    },
    {
      id: 'yd',
      name: 'Yard',
      symbol: 'yd',
      toBase: (v) => v * 0.9144,
      fromBase: (v) => v / 0.9144,
    },
    {
      id: 'ft',
      name: 'Foot',
      symbol: 'ft',
      toBase: (v) => v * 0.3048,
      fromBase: (v) => v / 0.3048,
    },
    {
      id: 'in',
      name: 'Inch',
      symbol: 'in',
      toBase: (v) => v * 0.0254,
      fromBase: (v) => v / 0.0254,
    },
  ],
  weight: [
    {
      id: 'kg',
      name: 'Kilogram',
      symbol: 'kg',
      toBase: (v) => v,
      fromBase: (v) => v,
    },
    {
      id: 'g',
      name: 'Gram',
      symbol: 'g',
      toBase: (v) => v / 1000,
      fromBase: (v) => v * 1000,
    },
    {
      id: 'mg',
      name: 'Milligram',
      symbol: 'mg',
      toBase: (v) => v / 1000000,
      fromBase: (v) => v * 1000000,
    },
    {
      id: 'lb',
      name: 'Pound',
      symbol: 'lb',
      toBase: (v) => v * 0.45359237,
      fromBase: (v) => v / 0.45359237,
    },
    {
      id: 'oz',
      name: 'Ounce',
      symbol: 'oz',
      toBase: (v) => v * 0.028349523125,
      fromBase: (v) => v / 0.028349523125,
    },
    {
      id: 't',
      name: 'Metric Ton',
      symbol: 't',
      toBase: (v) => v * 1000,
      fromBase: (v) => v / 1000,
    },
  ],
  temperature: [
    {
      id: 'c',
      name: 'Celsius',
      symbol: '°C',
      toBase: (v) => v, // base is Celsius
      fromBase: (v) => v,
    },
    {
      id: 'f',
      name: 'Fahrenheit',
      symbol: '°F',
      toBase: (v) => (v - 32) * (5 / 9),
      fromBase: (v) => v * (9 / 5) + 32,
    },
    {
      id: 'k',
      name: 'Kelvin',
      symbol: 'K',
      toBase: (v) => v - 273.15,
      fromBase: (v) => v + 273.15,
    },
  ],
};

export const QUICK_PRESETS: Record<Category, { label: string; from: string; to: string; val: number }[]> = {
  length: [
    { label: 'Marathon', from: 'mi', to: 'km', val: 26.2 },
    { label: 'Screen width', from: 'in', to: 'cm', val: 15 },
    { label: 'Basketball Hoop', from: 'ft', to: 'm', val: 10 },
  ],
  weight: [
    { label: 'Bag of Flour', from: 'lb', to: 'kg', val: 5 },
    { label: 'Standard Letter', from: 'g', to: 'oz', val: 28 },
    { label: 'Heavy Lift', from: 't', to: 'lb', val: 1 },
  ],
  temperature: [
    { label: 'Water Freezing', from: 'c', to: 'f', val: 0 },
    { label: 'Body Temp', from: 'f', to: 'c', val: 98.6 },
    { label: 'Oven Roast', from: 'c', to: 'f', val: 200 },
  ],
};

export function formatNumber(num: number): string {
  if (isNaN(num)) return '';
  if (num === 0) return '0';
  
  // If number is very large or very small, use exponential or fixed precision
  const abs = Math.abs(num);
  if (abs >= 1e12 || (abs < 1e-4 && abs > 0)) {
    return num.toExponential(4);
  }
  
  // Clean up floating point representation issues (e.g. 0.30000000000000004 -> 0.3)
  const precision = 6;
  const formatted = parseFloat(num.toFixed(precision));
  return formatted.toString();
}
```

```tsx{path=src/components/Header.tsx}
import { Sparkles, History, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onReset: () => void;
  onOpenHistory: () => void;
  historyCount: number;
}

export function Header({ onReset, onOpenHistory, historyCount }: HeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-b border-emerald-950/10 mb-8">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-emerald-700/20">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-serif tracking-tight text-slate-900">Quantify</h1>
          <p className="text-xs text-muted-foreground font-medium">Precision Units & Measurements</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenHistory}
          className="relative gap-2 rounded-xl border-emerald-900/10 hover:bg-emerald-50/50 text-slate-700 font-medium"
        >
          <History className="w-4 h-4 text-emerald-600" />
          <span>History</span>
          {historyCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
              {historyCount}
            </span>
          )}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="gap-2 rounded-xl text-slate-600 hover:text-red-600 hover:bg-red-50/50"
          title="Reset converter"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Reset</span>
        </Button>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/CategoryPicker.tsx}
import { Category } from '../types/converter';
import { CATEGORIES } from '../utils/units';
import { Ruler, Scale, Thermometer } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryPickerProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Ruler,
  Scale,
  Thermometer,
};

export function CategoryPicker({ activeCategory, onSelectCategory }: CategoryPickerProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
      {CATEGORIES.map((cat) => {
        const IconComponent = iconMap[cat.icon];
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={cn(
              "group relative flex items-center sm:flex-col sm:items-start p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 outline-none",
              isActive
                ? "bg-emerald-950 text-white border-emerald-950 shadow-xl shadow-emerald-950/15 scale-[1.02]"
                : "bg-white/80 hover:bg-white border-emerald-950/10 text-slate-800 shadow-sm hover:shadow-md hover:border-emerald-950/20"
            )}
          >
            <div className={cn(
              "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors mb-0 sm:mb-3 mr-3 sm:mr-0 shrink-0",
              isActive
                ? "bg-emerald-800 text-emerald-100"
                : "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100/70"
            )}>
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-semibold font-serif text-base sm:text-lg tracking-tight">
                  {cat.name}
                </span>
                {isActive && (
                  <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </div>
              <p className={cn(
                "text-xs mt-0.5 line-clamp-1",
                isActive ? "text-emerald-200/80" : "text-muted-foreground"
              )}>
                {cat.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
```

```tsx{path=src/components/QuickPresets.tsx}
import { Category } from '../types/converter';
import { QUICK_PRESETS, UNITS } from '../utils/units';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuickPresetsProps {
  category: Category;
  onApplyPreset: (fromUnit: string, toUnit: string, value: number) => void;
}

export function QuickPresets({ category, onApplyPreset }: QuickPresetsProps) {
  const presets = QUICK_PRESETS[category] || [];
  const categoryUnits = UNITS[category];

  if (presets.length === 0) return null;

  return (
    <div className="mb-6 bg-emerald-50/40 border border-emerald-900/10 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-900">
        <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
        <span>Common Conversions</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset, idx) => {
          const fromU = categoryUnits.find((u) => u.id === preset.from);
          const toU = categoryUnits.find((u) => u.id === preset.to);
          
          return (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              onClick={() => onApplyPreset(preset.from, preset.to, preset.val)}
              className="bg-white/80 hover:bg-white border-emerald-900/15 text-slate-700 hover:text-emerald-900 rounded-xl text-xs h-8 shadow-2xs transition-all"
            >
              <span className="font-semibold text-emerald-800 mr-1.5">{preset.val} {fromU?.symbol}</span>
              <span className="text-slate-400 mr-1.5">→</span>
              <span>{toU?.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
```

```tsx{path=src/components/ConversionCard.tsx}
import { useState, useEffect } from 'react';
import { Category, Unit } from '../types/converter';
import { UNITS, formatNumber } from '../utils/units';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ArrowLeftRight, Copy, Check, Info } from 'lucide-react';
import { QuickPresets } from './QuickPresets';

interface ConversionCardProps {
  category: Category;
  onSaveHistory: (record: {
    category: Category;
    fromValue: string;
    fromUnitName: string;
    toValue: string;
    toUnitName: string;
  }) => void;
}

export function ConversionCard({ category, onSaveHistory }: ConversionCardProps) {
  const units = UNITS[category];

  const [fromUnitId, setFromUnitId] = useState<string>(units[0].id);
  const [toUnitId, setToUnitId] = useState<string>(units[1] ? units[1].id : units[0].id);
  
  const [fromValue, setFromValue] = useState<string>('1');
  const [toValue, setToValue] = useState<string>('');
  
  // Track which field was last actively edited to compute the other correctly
  const [lastEdited, setLastEdited] = useState<'from' | 'to'>('from');
  const [copied, setCopied] = useState(false);

  // Reset or adjust unit selections when category changes
  useEffect(() => {
    const currentUnits = UNITS[category];
    const newFrom = currentUnits[0].id;
    const newTo = currentUnits[1] ? currentUnits[1].id : currentUnits[0].id;
    setFromUnitId(newFrom);
    setToUnitId(newTo);
    setFromValue('1');
    setLastEdited('from');
  }, [category]);

  const fromUnit = units.find((u) => u.id === fromUnitId) || units[0];
  const toUnit = units.find((u) => u.id === toUnitId) || units[1] || units[0];

  // Perform calculation whenever inputs or units change
  useEffect(() => {
    if (lastEdited === 'from') {
      const num = parseFloat(fromValue);
      if (isNaN(num)) {
        setToValue('');
        return;
      }
      try {
        const base = fromUnit.toBase(num);
        const result = toUnit.fromBase(base);
        setToValue(formatNumber(result));
      } catch {
        setToValue('Error');
      }
    } else {
      const num = parseFloat(toValue);
      if (isNaN(num)) {
        setFromValue('');
        return;
      }
      try {
        const base = toUnit.toBase(num);
        const result = fromUnit.fromBase(base);
        setFromValue(formatNumber(result));
      } catch {
        setFromValue('Error');
      }
    }
  }, [fromValue, toValue, fromUnitId, toUnitId, lastEdited, fromUnit, toUnit]);

  const handleFromChange = (val: string) => {
    setLastEdited('from');
    setFromValue(val);
  };

  const handleToChange = (val: string) => {
    setLastEdited('to');
    setToValue(val);
  };

  const handleSwapUnits = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
    setFromValue(toValue);
    setToValue(fromValue);
    setLastEdited('from');
  };

  const handleApplyPreset = (fUnit: string, tUnit: string, val: number) => {
    setFromUnitId(fUnit);
    setToUnitId(tUnit);
    setFromValue(val.toString());
    setLastEdited('from');
  };

  const handleCopyResult = () => {
    const textToCopy = `${fromValue} ${fromUnit.symbol} = ${toValue} ${toUnit.symbol}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    // Also auto-save to history on copy
    if (fromValue && toValue && !isNaN(parseFloat(fromValue))) {
      onSaveHistory({
        category,
        fromValue: `${fromValue} ${fromUnit.symbol}`,
        fromUnitName: fromUnit.name,
        toValue: `${toValue} ${toUnit.symbol}`,
        toUnitName: toUnit.name,
      });
    }
  };

  // Formula description helper
  const getFormulaDescription = () => {
    if (category === 'temperature') {
      if (fromUnit.id === 'c' && toUnit.id === 'f') return '°C × 9/5 + 32 = °F';
      if (fromUnit.id === 'f' && toUnit.id === 'c') return '(°F - 32) × 5/9 = °C';
      if (fromUnit.id === 'c' && toUnit.id === 'k') return '°C + 273.15 = K';
      if (fromUnit.id === 'k' && toUnit.id === 'c') return 'K - 273.15 = °C';
      if (fromUnit.id === 'f' && toUnit.id === 'k') return '([°F] - 32) × 5/9 + 273.15 = K';
      if (fromUnit.id === 'k' && toUnit.id === 'f') return '([K] - 273.15) × 9/5 + 32 = °F';
    }
    if (fromUnit.id === toUnit.id) return '1 : 1 direct ratio';
    const factor = toUnit.fromBase(fromUnit.toBase(1));
    if (factor > 0) {
      if (factor >= 1) return `1 ${fromUnit.symbol} = ${formatNumber(factor)} ${toUnit.symbol}`;
      const inverse = 1 / factor;
      return `1 ${toUnit.symbol} = ${formatNumber(inverse)} ${fromUnit.symbol}`;
    }
    return null;
  };

  return (
    <Card className="border-emerald-950/10 shadow-xl shadow-slate-900/5 rounded-3xl bg-white/90 backdrop-blur-md overflow-hidden">
      <CardContent className="p-6 sm:p-8">
        <QuickPresets category={category} onApplyPreset={handleApplyPreset} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-4 lg:gap-3 items-center">
          
          {/* FROM SECTION */}
          <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-2xs transition-all focus-within:border-emerald-600/50 focus-within:bg-white focus-within:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">From</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-900/10">
                {fromUnit.name}
              </span>
            </div>

            <div className="space-y-3">
              <Input
                type="number"
                value={fromValue}
                onChange={(e) => handleFromChange(e.target.value)}
                placeholder="0"
                className="text-2xl sm:text-3xl font-bold font-serif h-14 bg-transparent border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-emerald-600 text-slate-900 shadow-none"
              />

              <Select value={fromUnitId} onValueChange={setFromUnitId}>
                <SelectTrigger className="w-full bg-white border-slate-200 rounded-xl h-11 font-medium text-slate-700 shadow-2xs hover:bg-slate-50">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                  {units.map((u: Unit) => (
                    <SelectItem key={u.id} value={u.id} className="rounded-lg my-0.5 font-medium">
                      {u.name} ({u.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* SWAP BUTTON */}
          <div className="flex justify-center my-1 lg:my-0">
            <Button
              variant="outline"
              size="icon"
              onClick={handleSwapUnits}
              className="w-12 h-12 rounded-2xl bg-white border-emerald-950/15 text-emerald-800 shadow-md hover:bg-emerald-50 hover:text-emerald-950 transition-all hover:scale-105 active:scale-95 shrink-0"
              title="Swap units"
            >
              <ArrowLeftRight className="w-5 h-5 rotate-90 lg:rotate-0" />
            </Button>
          </div>

          {/* TO SECTION */}
          <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-2xs transition-all focus-within:border-emerald-600/50 focus-within:bg-white focus-within:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">To</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-900/10">
                {toUnit.name}
              </span>
            </div>

            <div className="space-y-3">
              <Input
                type="number"
                value={toValue}
                onChange={(e) => handleToChange(e.target.value)}
                placeholder="0"
                className="text-2xl sm:text-3xl font-bold font-serif h-14 bg-transparent border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-emerald-600 text-slate-900 shadow-none"
              />

              <Select value={toUnitId} onValueChange={setToUnitId}>
                <SelectTrigger className="w-full bg-white border-slate-200 rounded-xl h-11 font-medium text-slate-700 shadow-2xs hover:bg-slate-50">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                  {units.map((u: Unit) => (
                    <SelectItem key={u.id} value={u.id} className="rounded-lg my-0.5 font-medium">
                      {u.name} ({u.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

        </div>

        {/* FOOTER INFO & COPY */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Info className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Formula: <code className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-mono font-semibold">{getFormulaDescription()}</code></span>
          </div>

          <Button
            onClick={handleCopyResult}
            variant="default"
            size="sm"
            className="w-full sm:w-auto bg-emerald-950 hover:bg-emerald-900 text-white rounded-xl gap-2 font-medium shadow-md shadow-emerald-950/10 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Conversion</span>
              </>
            )}
          </Button>
        </div>

      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/HistoryDrawer.tsx}
import { Category } from '../types/converter';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Trash2, ArrowRight, Clock } from 'lucide-react';

export interface HistoryItem {
  id: string;
  category: Category;
  fromValue: string;
  fromUnitName: string;
  toValue: string;
  toUnitName: string;
  timestamp: string;
}

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClearHistory: () => void;
  onSelectHistoryItem: (item: HistoryItem) => void;
}

export function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onClearHistory,
  onSelectHistoryItem,
}: HistoryDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md flex flex-col rounded-l-3xl border-l border-emerald-950/10">
        <SheetHeader className="pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <SheetTitle className="font-serif text-xl">Conversion History</SheetTitle>
          </div>
          <SheetDescription className="text-xs">
            Your recent saved and copied conversions. Click any item to inspect.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3 text-slate-400">
                <Clock className="w-6 h-6" />
              </div>
              <p className="font-medium text-slate-700 text-sm">No history yet</p>
              <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                Conversions you copy will appear right here for easy access.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectHistoryItem(item);
                  onClose();
                }}
                className="group p-4 rounded-2xl bg-slate-50/80 hover:bg-emerald-50/50 border border-slate-200/80 hover:border-emerald-600/30 cursor-pointer transition-all shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="uppercase font-semibold tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-900/10">
                    {item.category}
                  </span>
                  <span>{item.timestamp}</span>
                </div>

                <div className="flex items-center justify-between font-serif font-semibold text-slate-900 text-base">
                  <span className="truncate max-w-[130px]">{item.fromValue}</span>
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0 mx-2 group-hover:translate-x-1 transition-transform" />
                  <span className="truncate max-w-[130px] text-emerald-900">{item.toValue}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {history.length > 0 && (
          <SheetFooter className="pt-4 border-t border-slate-100">
            <Button
              variant="outline"
              onClick={onClearHistory}
              className="w-full rounded-xl text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear History</span>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Category } from './types/converter';
import { Header } from './components/Header';
import { CategoryPicker } from './components/CategoryPicker';
import { ConversionCard } from './components/ConversionCard';
import { HistoryDrawer, HistoryItem } from './components/HistoryDrawer';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('length');
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('quantify_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('quantify_history', JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  const handleSaveHistory = (record: {
    category: Category;
    fromValue: string;
    fromUnitName: string;
    toValue: string;
    toUnitName: string;
  }) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 9),
      category: record.category,
      fromValue: record.fromValue,
      fromUnitName: record.fromUnitName,
      toValue: record.toValue,
      toUnitName: record.toUnitName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setHistory((prev) => [newItem, ...prev.slice(0, 19)]);
    toast.success('Conversion saved to history');
  };

  const handleClearHistory = () => {
    setHistory([]);
    toast.info('History cleared');
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setActiveCategory(item.category);
    toast.info(`Switched to ${item.category} category`);
  };

  const handleReset = () => {
    setActiveCategory('length');
    toast.success('Converter reset');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/60 via-slate-50 to-teal-50/40 text-slate-900 flex flex-col selection:bg-emerald-600 selection:text-white">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex-1 flex flex-col justify-between">
        
        <div>
          <Header
            onReset={handleReset}
            onOpenHistory={() => setIsHistoryOpen(true)}
            historyCount={history.length}
          />

          <main className="space-y-6">
            <CategoryPicker
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
            />

            <ConversionCard
              key={activeCategory}
              category={activeCategory}
              onSaveHistory={handleSaveHistory}
            />
          </main>
        </div>

        <footer className="mt-12 text-center text-xs text-slate-400 font-medium pb-4">
          <p>Quantify • Clean, instant, bidirectional unit converter</p>
        </footer>

      </div>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={handleClearHistory}
        onSelectHistoryItem={handleSelectHistoryItem}
      />

      <Toaster position="bottom-center" richColors />
    </div>
  );
}
```