```tsx{path=src/types.ts}
export interface HistoryItem {
  id: string;
  date: string;
  billAmount: number;
  tipPercent: number;
  tipAmount: number;
  totalAmount: number;
  splitCount: number;
  perPerson: number;
  note?: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD' | 'AUD';

export interface CurrencyInfo {
  symbol: string;
  code: Currency;
  name: string;
}
```

```tsx{path=src/utils/currencies.ts}
import { Currency, CurrencyInfo } from '../types';

export const CURRENCIES: Record<Currency, CurrencyInfo> = {
  USD: { symbol: '$', code: 'USD', name: 'US Dollar' },
  EUR: { symbol: '€', code: 'EUR', name: 'Euro' },
  GBP: { symbol: '£', code: 'GBP', name: 'British Pound' },
  JPY: { symbol: '¥', code: 'JPY', name: 'Japanese Yen' },
  CAD: { symbol: 'CA$', code: 'CAD', name: 'Canadian Dollar' },
  AUD: { symbol: 'A$', code: 'AUD', name: 'Australian Dollar' },
};

export function formatCurrency(amount: number, currency: Currency): string {
  const info = CURRENCIES[currency] || CURRENCIES.USD;
  const isJPY = currency === 'JPY';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: isJPY ? 0 : 2,
    maximumFractionDigits: isJPY ? 0 : 2,
  }).format(amount);
}
```

```tsx{path=src/components/HistoryModal.tsx}
import React from 'react';
import { HistoryItem, Currency } from '../types';
import { formatCurrency } from '../utils/currencies';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, History, RotateCcw, X, Receipt } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClearHistory: () => void;
  onLoadItem: (item: HistoryItem) => void;
  currency: Currency;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onClearHistory,
  onLoadItem,
  currency,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in-0">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden border border-emerald-100">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-300" />
            <h2 className="text-lg font-bold font-serif">Calculation History</h2>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearHistory}
                className="text-emerald-200 hover:text-white hover:bg-emerald-800 text-xs h-8 px-2"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" /> Clear All
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-emerald-200 hover:text-white hover:bg-emerald-800 h-8 w-8 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3 bg-slate-50/50">
          {history.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <Receipt className="w-6 h-6" />
              </div>
              <p className="text-muted-foreground text-sm">No saved calculations yet.</p>
              <p className="text-xs text-slate-400">Calculations you save will appear here for quick reference.</p>
            </div>
          ) : (
            history.map((item) => (
              <Card key={item.id} className="border border-slate-200 shadow-xs hover:border-emerald-300 transition-colors bg-white">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                        {item.tipPercent}% Tip
                      </span>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      Bill: {formatCurrency(item.billAmount, currency)} • Split: {item.splitCount} {item.splitCount === 1 ? 'person' : 'people'}
                    </div>
                    <div className="text-xs text-emerald-700 font-medium">
                      Per Person: {formatCurrency(item.perPerson, currency)} (Total: {formatCurrency(item.totalAmount, currency)})
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      onLoadItem(item);
                      onClose();
                    }}
                    className="border-emerald-200 text-emerald-800 hover:bg-emerald-50 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5 mr-1" /> Load
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-white border-t border-slate-100 flex justify-end">
          <Button onClick={onClose} className="bg-emerald-800 hover:bg-emerald-900 text-white text-sm">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/TipBreakdown.tsx}
import React from 'react';
import { Currency } from '../types';
import { formatCurrency } from '../utils/currencies';
import { Card, CardContent } from '@/components/ui/card';
import { Receipt, Users, DollarSign, Percent, ArrowUpRight } from 'lucide-react';

interface TipBreakdownProps {
  billAmount: number;
  tipAmount: number;
  totalAmount: number;
  splitCount: number;
  perPerson: number;
  currency: Currency;
  tipPercent: number;
}

export const TipBreakdown: React.FC<TipBreakdownProps> = ({
  billAmount,
  tipAmount,
  totalAmount,
  splitCount,
  perPerson,
  currency,
  tipPercent,
}) => {
  return (
    <Card className="border-none shadow-xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white overflow-hidden relative">
      {/* Decorative watermark icon */}
      <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
        <Receipt className="w-64 h-64" />
      </div>

      <CardContent className="p-6 md:p-8 space-y-6 relative z-10">
        {/* Main Per Person Highlight */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 text-center shadow-inner">
          <div className="text-emerald-200 text-xs md:text-sm font-medium uppercase tracking-wider mb-1 flex items-center justify-center gap-1.5">
            <Users className="w-4 h-4 text-emerald-300" />
            Per Person Total ({splitCount} {splitCount === 1 ? 'person' : 'people'})
          </div>
          <div className="text-4xl md:text-5xl font-extrabold tracking-tight font-serif text-white my-2">
            {formatCurrency(perPerson, currency)}
          </div>
          <div className="text-xs text-emerald-300 flex items-center justify-center gap-1">
            <span>Includes {formatCurrency(billAmount / splitCount, currency)} bill</span>
            <span>+</span>
            <span>{formatCurrency(tipAmount / splitCount, currency)} tip</span>
          </div>
        </div>

        {/* Breakdown details */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="bg-emerald-950/40 rounded-xl p-4 border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
              <DollarSign className="w-3.5 h-3.5" />
              Tip Amount ({tipPercent}%)
            </div>
            <div className="text-xl font-bold font-serif text-white">
              {formatCurrency(tipAmount, currency)}
            </div>
            <div className="text-[11px] text-emerald-300/80">
              {splitCount > 1 ? `${formatCurrency(tipAmount / splitCount, currency)} / person` : 'Total tip'}
            </div>
          </div>

          <div className="bg-emerald-950/40 rounded-xl p-4 border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" />
              Total with Tip
            </div>
            <div className="text-xl font-bold font-serif text-white">
              {formatCurrency(totalAmount, currency)}
            </div>
            <div className="text-[11px] text-emerald-300/80">
              Bill: {formatCurrency(billAmount, currency)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Currency, HistoryItem } from './types';
import { CURRENCIES, formatCurrency } from './utils/currencies';
import { TipBreakdown } from './components/TipBreakdown';
import { HistoryModal } from './components/HistoryModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calculator, 
  Users, 
  DollarSign, 
  Percent, 
  RotateCcw, 
  History, 
  BookmarkCheck, 
  Split, 
  Smile, 
  Meh, 
  Frown, 
  Heart,
  Coins
} from 'lucide-react';
import { toast } from 'sonner';

export default function App() {
  const [billAmount, setBillAmount] = useState<string>('85.50');
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [customTip, setCustomTip] = useState<string>('');
  const [splitCount, setSplitCount] = useState<number>(2);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [serviceRating, setServiceRating] = useState<'great' | 'good' | 'ok' | 'bad'>('good');
  const [roundUp, setRoundUp] = useState<boolean>(false);
  
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('tipcalc_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('tipcalc_history', JSON.stringify(history));
  }, [history]);

  // Calculations
  const numericBill = parseFloat(billAmount) || 0;
  const activeTipPercent = customTip !== '' ? parseFloat(customTip) || 0 : tipPercent;
  let rawTipAmount = (numericBill * activeTipPercent) / 100;
  let rawTotalAmount = numericBill + rawTipAmount;

  // Round up logic if enabled
  if (roundUp && rawTotalAmount > 0) {
    const roundedTotal = Math.ceil(rawTotalAmount);
    rawTipAmount = roundedTotal - numericBill;
    rawTotalAmount = roundedTotal;
  }

  const safeSplitCount = Math.max(1, splitCount);
  const perPersonTotal = rawTotalAmount / safeSplitCount;

  const handleQuickTip = (pct: number) => {
    setTipPercent(pct);
    setCustomTip('');
  };

  const handleCustomTipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomTip(val);
  };

  const handleReset = () => {
    setBillAmount('');
    setTipPercent(18);
    setCustomTip('');
    setSplitCount(1);
    setRoundUp(false);
  };

  const handleSaveCalculation = () => {
    if (numericBill <= 0) {
      toast.error('Please enter a valid bill amount before saving.');
      return;
    }

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      billAmount: numericBill,
      tipPercent: activeTipPercent,
      tipAmount: rawTipAmount,
      totalAmount: rawTotalAmount,
      splitCount: safeSplitCount,
      perPerson: perPersonTotal,
    };

    setHistory([newItem, ...history]);
    toast.success('Calculation saved to history!');
  };

  const handleLoadItem = (item: HistoryItem) => {
    setBillAmount(item.billAmount.toString());
    setTipPercent(item.tipPercent);
    setCustomTip('');
    setSplitCount(item.splitCount);
    toast.info('Loaded past calculation.');
  };

  const presetTips = [10, 15, 18, 20, 25];

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 pb-16">
      {/* Top Navigation / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-md">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-emerald-950 tracking-tight">FairShare Tip</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Split bills & calculate tips effortlessly</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <Select value={currency} onValueChange={(val) => setCurrency(val as Currency)}>
              <SelectTrigger className="w-28 h-9 text-xs font-medium border-slate-200 bg-slate-50">
                <SelectValue placeholder="Currency" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(CURRENCIES).map((c) => (
                  <SelectItem key={c.code} value={c.code} className="text-xs">
                    {c.code} ({c.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* History Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsHistoryOpen(true)}
              className="border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 gap-1.5 h-9"
            >
              <History className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">History</span>
              {history.length > 0 && (
                <span className="ml-0.5 bg-emerald-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {history.length}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        
        {/* Left Column: Inputs */}
        <div className="md:col-span-7 space-y-6">
          <Card className="border border-slate-200 shadow-sm bg-white rounded-2xl overflow-hidden">
            <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-700" />
                Bill Details
              </CardTitle>
              <CardDescription className="text-xs">
                Enter your total bill amount and select or type your tip percentage.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              {/* 1. Bill Amount */}
              <div className="space-y-2">
                <Label htmlFor="bill" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Bill Amount
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground font-semibold">
                    {CURRENCIES[currency].symbol}
                  </div>
                  <Input
                    id="bill"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    className="pl-9 text-lg font-bold h-12 border-slate-200 focus-visible:ring-emerald-600"
                  />
                  {billAmount && (
                    <button
                      onClick={() => setBillAmount('')}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-muted-foreground hover:text-slate-900"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* 2. Tip Percent Buttons */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Select Tip %
                  </Label>
                  <span className="text-xs text-emerald-700 font-medium">
                    {activeTipPercent}% selected
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {presetTips.map((pct) => {
                    const isSelected = customTip === '' && tipPercent === pct;
                    return (
                      <Button
                        key={pct}
                        type="button"
                        variant={isSelected ? 'default' : 'outline'}
                        onClick={() => handleQuickTip(pct)}
                        className={`h-11 font-bold text-sm transition-all ${
                          isSelected
                            ? 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-sm border-transparent'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-200'
                        }`}
                      >
                        {pct}%
                      </Button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="relative flex-1">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="Custom tip %"
                      value={customTip}
                      onChange={handleCustomTipChange}
                      className={`h-10 text-sm border-slate-200 ${customTip !== '' ? 'border-emerald-600 ring-1 ring-emerald-600' : ''}`}
                    />
                  </div>

                  {/* Service mood quick selectors */}
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200">
                    <button
                      title="Great Service (20%)"
                      onClick={() => { setTipPercent(20); setCustomTip(''); setServiceRating('great'); }}
                      className={`p-1.5 rounded-md text-xs transition-colors ${serviceRating === 'great' && tipPercent === 20 && customTip === '' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-200'}`}
                    >
                      <Smile className="w-4 h-4" />
                    </button>
                    <button
                      title="Good Service (18%)"
                      onClick={() => { setTipPercent(18); setCustomTip(''); setServiceRating('good'); }}
                      className={`p-1.5 rounded-md text-xs transition-colors ${serviceRating === 'good' && tipPercent === 18 && customTip === '' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-200'}`}
                    >
                      <Meh className="w-4 h-4" />
                    </button>
                    <button
                      title="Standard Service (15%)"
                      onClick={() => { setTipPercent(15); setCustomTip(''); setServiceRating('ok'); }}
                      className={`p-1.5 rounded-md text-xs transition-colors ${serviceRating === 'ok' && tipPercent === 15 && customTip === '' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-200'}`}
                    >
                      <Frown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. Number of People */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-700" />
                    Split Between
                  </Label>
                  <span className="text-sm font-bold text-emerald-900 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    {splitCount} {splitCount === 1 ? 'Person' : 'People'}
                  </span>
                </div>

                {/* Quick select chips for people */}
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSplitCount(num)}
                      className={`w-9 h-9 rounded-lg text-xs font-bold transition-all border ${
                        splitCount === num
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">Exact number of people:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSplitCount(Math.max(1, splitCount - 1))}
                      disabled={splitCount <= 1}
                      className="h-8 w-8 p-0 rounded-full border-slate-200"
                    >
                      -
                    </Button>
                    <span className="w-8 text-center text-sm font-bold">{splitCount}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSplitCount(splitCount + 1)}
                      className="h-8 w-8 p-0 rounded-full border-slate-200"
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>

              {/* Extras toggle / Round up */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="round-up" className="text-xs font-semibold text-slate-800 cursor-pointer">
                    Round up total bill
                  </Label>
                  <p className="text-[11px] text-muted-foreground">Adjust tip slightly for whole dollar totals</p>
                </div>
                <input
                  id="round-up"
                  type="checkbox"
                  checked={roundUp}
                  onChange={(e) => setRoundUp(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 rounded cursor-pointer"
                />
              </div>
            </CardContent>

            <CardFooter className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-slate-500 hover:text-slate-800 text-xs h-8"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Reset
              </Button>

              <Button
                size="sm"
                onClick={handleSaveCalculation}
                className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs h-8 shadow-xs"
              >
                <BookmarkCheck className="w-3.5 h-3.5 mr-1.5" /> Save to History
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Right Column: Result Breakdown Card */}
        <div className="md:col-span-5 space-y-6">
          <TipBreakdown
            billAmount={numericBill}
            tipAmount={rawTipAmount}
            totalAmount={rawTotalAmount}
            splitCount={safeSplitCount}
            perPerson={perPersonTotal}
            currency={currency}
            tipPercent={activeTipPercent}
          />

          {/* Quick tips card */}
          <Card className="border border-slate-200 shadow-xs bg-white rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
              <Heart className="w-4 h-4 text-emerald-700 fill-emerald-700" />
              Tipping Etiquette Guide
            </div>
            <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
              <li className="flex justify-between items-center pb-1 border-b border-slate-100">
                <span>Standard / Good Service</span>
                <span className="font-semibold text-slate-800">15% - 18%</span>
              </li>
              <li className="flex justify-between items-center pb-1 border-b border-slate-100">
                <span>Exceptional Service</span>
                <span className="font-semibold text-slate-800">20% - 25%+</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Coffee Shop / Counter</span>
                <span className="font-semibold text-slate-800">10% or $1-$2</span>
              </li>
            </ul>
          </Card>
        </div>

      </main>

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={() => {
          setHistory([]);
          toast.success('History cleared.');
        }}
        onLoadItem={handleLoadItem}
        currency={currency}
      />
    </div>
  );
}
```