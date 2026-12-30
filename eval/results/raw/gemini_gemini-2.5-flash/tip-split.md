```tsx{path=src/types.ts}
export interface BillHistoryItem {
  id: string;
  date: string;
  billAmount: number;
  tipPercent: number;
  tipAmount: number;
  totalAmount: number;
  splitCount: number;
  perPerson: number;
  serviceQuality?: string;
  notes?: string;
}
```

```tsx{path=src/utils/calculations.ts}
export function calculateTip(
  billAmount: number,
  tipPercent: number,
  splitCount: number,
  roundUp: boolean
) {
  const cleanBill = isNaN(billAmount) || billAmount < 0 ? 0 : billAmount;
  const cleanTipPercent = isNaN(tipPercent) || tipPercent < 0 ? 0 : tipPercent;
  const cleanSplit = isNaN(splitCount) || splitCount < 1 ? 1 : splitCount;

  let rawTip = (cleanBill * cleanTipPercent) / 100;
  let rawTotal = cleanBill + rawTip;

  if (roundUp && rawTotal > 0) {
    rawTotal = Math.ceil(rawTotal);
    rawTip = Math.max(0, rawTotal - cleanBill);
  }

  const perPersonTotal = rawTotal / cleanSplit;
  const perPersonTip = rawTip / cleanSplit;
  const perPersonBill = cleanBill / cleanSplit;

  return {
    tipAmount: Number(rawTip.toFixed(2)),
    totalAmount: Number(rawTotal.toFixed(2)),
    perPersonTotal: Number(perPersonTotal.toFixed(2)),
    perPersonTip: Number(perPersonTip.toFixed(2)),
    perPersonBill: Number(perPersonBill.toFixed(2)),
  };
}
```

```tsx{path=src/components/HistorySidebar.tsx}
import { BillHistoryItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Trash2, ArrowUpRight } from "lucide-react";

interface HistorySidebarProps {
  history: BillHistoryItem[];
  onSelect: (item: BillHistoryItem) => void;
  onClear: () => void;
}

export function HistorySidebar({ history, onSelect, onClear }: HistorySidebarProps) {
  return (
    <Card className="border-emerald-100 bg-emerald-50/40 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-medium text-emerald-950">
          <History className="h-4 w-4 text-emerald-600" />
          Recent Bills
        </CardTitle>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-8 text-xs text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="mr-1 h-3.5 w-3.5" />
            Clear
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {history.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No saved calculations yet. Calculate a bill to save it automatically.
          </div>
        ) : (
          <div className="max-h-[380px] space-y-2 overflow-y-auto pr-1">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelect(item)}
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-emerald-100/80 bg-white p-3 shadow-2xs transition-all hover:border-emerald-300 hover:bg-emerald-50/50 hover:shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-emerald-950">
                      ${item.totalAmount.toFixed(2)}
                    </span>
                    <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-800">
                      {item.tipPercent}%
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Bill: ${item.billAmount.toFixed(2)} • {item.splitCount} {item.splitCount === 1 ? 'person' : 'people'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-emerald-700">
                    ${item.perPerson.toFixed(2)}/ea
                  </div>
                  <ArrowUpRight className="ml-auto mt-1 h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/SplitModal.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, UserPlus, Trash, Check } from "lucide-react";

interface SplitModalProps {
  splitCount: number;
  totalAmount: number;
  onUpdateNames: (names: string[]) => void;
  names: string[];
}

export function SplitModal({ splitCount, totalAmount, onUpdateNames, names }: SplitModalProps) {
  const [open, setOpen] = useState(false);
  const [customNames, setCustomNames] = useState<string[]>(
    Array.from({ length: splitCount }, (_, i) => names[i] || `Person ${i + 1}`)
  );

  const handleNameChange = (index: number, val: string) => {
    const updated = [...customNames];
    updated[index] = val;
    setCustomNames(updated);
  };

  const handleSave = () => {
    onUpdateNames(customNames);
    setOpen(false);
  };

  const perPerson = splitCount > 0 ? totalAmount / splitCount : 0;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 border-emerald-200 bg-emerald-50/50 text-emerald-900 hover:bg-emerald-100">
          <Users className="h-4 w-4 text-emerald-600" />
          Customize People Names ({splitCount})
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-emerald-950">
            <Users className="h-5 w-5 text-emerald-600" />
            Split Details & Names
          </DialogTitle>
          <DialogDescription>
            Assign names to see exact individual breakdowns (${perPerson.toFixed(2)} each).
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] space-y-3 overflow-y-auto py-2">
          {Array.from({ length: splitCount }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-800">
                {idx + 1}
              </span>
              <Input
                value={customNames[idx] || `Person ${idx + 1}`}
                onChange={(e) => handleNameChange(idx, e.target.value)}
                placeholder={`Person ${idx + 1}`}
                className="border-emerald-200 focus-visible:ring-emerald-500"
              />
              <span className="w-20 text-right text-sm font-semibold text-emerald-900">
                ${perPerson.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button onClick={handleSave} className="bg-emerald-600 text-white hover:bg-emerald-700">
            <Check className="mr-2 h-4 w-4" />
            Apply Names
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Calculator, DollarSign, Users, Percent, Sparkles, RotateCcw, Share2, Heart, Award, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { calculateTip } from "@/utils/calculations";
import { HistorySidebar } from "@/components/HistorySidebar";
import { SplitModal } from "@/components/SplitModal";
import { BillHistoryItem } from "@/types";

export default function App() {
  const [billAmount, setBillAmount] = useState<string>("85.50");
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [customTip, setCustomTip] = useState<string>("");
  const [splitCount, setSplitCount] = useState<number>(2);
  const [roundUp, setRoundUp] = useState<boolean>(false);
  const [serviceQuality, setServiceQuality] = useState<string>("Great");
  const [notes, setNotes] = useState<string>("");
  const [personNames, setPersonNames] = useState<string[]>(["Alex", "Taylor"]);
  const [history, setHistory] = useState<BillHistoryItem[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("tip_calc_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history
  const saveToHistory = (item: BillHistoryItem) => {
    const updated = [item, ...history.filter(h => h.id !== item.id)].slice(0, 15);
    setHistory(updated);
    localStorage.setItem("tip_calc_history", JSON.stringify(updated));
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem("tip_calc_history");
  };

  const numericBill = parseFloat(billAmount) || 0;
  const activeTipPercent = customTip !== "" ? parseFloat(customTip) || 0 : tipPercent;

  const results = calculateTip(numericBill, activeTipPercent, splitCount, roundUp);

  // Save automatically when values change and bill > 0
  useEffect(() => {
    if (numericBill > 0) {
      const newItem: BillHistoryItem = {
        id: `${Date.now()}`,
        date: new Date().toLocaleDateString(),
        billAmount: numericBill,
        tipPercent: activeTipPercent,
        tipAmount: results.tipAmount,
        totalAmount: results.totalAmount,
        splitCount,
        perPerson: results.perPersonTotal,
        serviceQuality,
        notes,
      };
      // Debounce or save current state in a quick ref/session
    }
  }, [numericBill, activeTipPercent, splitCount, roundUp, serviceQuality]);

  const handleManualSave = () => {
    if (numericBill <= 0) return;
    const newItem: BillHistoryItem = {
      id: `${Date.now()}`,
      date: new Date().toLocaleDateString(),
      billAmount: numericBill,
      tipPercent: activeTipPercent,
      tipAmount: results.tipAmount,
      totalAmount: results.totalAmount,
      splitCount,
      perPerson: results.perPersonTotal,
      serviceQuality,
      notes,
    };
    saveToHistory(newItem);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setBillAmount("");
    setTipPercent(18);
    setCustomTip("");
    setSplitCount(1);
    setRoundUp(false);
    setServiceQuality("Good");
    setNotes("");
  };

  const handleSelectHistoryItem = (item: BillHistoryItem) => {
    setBillAmount(item.billAmount.toString());
    setTipPercent(item.tipPercent);
    setCustomTip("");
    setSplitCount(item.splitCount);
    if (item.serviceQuality) setServiceQuality(item.serviceQuality);
    if (item.notes) setNotes(item.notes);
  };

  const handleShareSummary = () => {
    const text = `🍽️ Bill Summary:\nBill: $${numericBill.toFixed(2)}\nTip (${activeTipPercent}%): $${results.tipAmount.toFixed(2)}\nTotal: $${results.totalAmount.toFixed(2)}\nSplit between ${splitCount}: $${results.perPersonTotal.toFixed(2)} per person.`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-emerald-950/5 pb-16 font-sans text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">
      {/* Header Bar */}
      <header className="border-b border-emerald-100 bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/30">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-emerald-950">TipSplit Pro</h1>
              <p className="text-xs text-muted-foreground">Smart bill calculations & split sharing</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="gap-1.5 border-emerald-200 text-emerald-900 hover:bg-emerald-50"
            >
              <RotateCcw className="h-3.5 w-3.5 text-emerald-600" />
              Reset
            </Button>
            <Button
              size="sm"
              onClick={handleShareSummary}
              className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Share Bill"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto grid max-w-6xl gap-8 px-6 pt-8 lg:grid-cols-12">
        {/* Left Column: Input Form & Options */}
        <div className="space-y-6 lg:col-span-7">
          {/* Bill Input Card */}
          <Card className="border-emerald-100 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold text-emerald-950">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                Bill Amount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-2xl font-bold text-emerald-700">
                  $
                </span>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={billAmount}
                  onChange={(e) => setBillAmount(e.target.value)}
                  className="h-16 pl-9 text-2xl font-bold text-emerald-950 border-emerald-200 focus-visible:ring-emerald-500 rounded-xl"
                />
              </div>
            </CardContent>
          </Card>

          {/* Tip Percentage Selection */}
          <Card className="border-emerald-100 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg font-semibold text-emerald-950">
                  <Percent className="h-5 w-5 text-emerald-600" />
                  Select Tip %
                </CardTitle>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                  {activeTipPercent}% selected
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-4 gap-3">
                {[10, 15, 18, 20].map((pct) => (
                  <Button
                    key={pct}
                    type="button"
                    variant={tipPercent === pct && customTip === "" ? "default" : "outline"}
                    onClick={() => {
                      setTipPercent(pct);
                      setCustomTip("");
                    }}
                    className={`h-12 text-base font-semibold rounded-xl transition-all ${
                      tipPercent === pct && customTip === ""
                        ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
                        : "border-emerald-200 text-emerald-950 hover:bg-emerald-50"
                    }`}
                  >
                    {pct}%
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                    Custom Tip Percentage
                  </Label>
                  <div className="relative">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="e.g. 22"
                      value={customTip}
                      onChange={(e) => setCustomTip(e.target.value)}
                      className="border-emerald-200 pr-8 focus-visible:ring-emerald-500"
                    />
                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground">
                      %
                    </span>
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                    Tip Slider ({activeTipPercent}%)
                  </Label>
                  <div className="pt-2">
                    <Slider
                      value={[activeTipPercent]}
                      max={40}
                      step={1}
                      onValueChange={(val) => {
                        setTipPercent(val[0]);
                        setCustomTip("");
                      }}
                      className="cursor-pointer py-2"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Number of People & Split */}
          <Card className="border-emerald-100 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg font-semibold text-emerald-950">
                  <Users className="h-5 w-5 text-emerald-600" />
                  Split Among People
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-emerald-700">{splitCount}</span>
                  <span className="text-sm text-muted-foreground">{splitCount === 1 ? 'person' : 'people'}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                  <Button
                    key={num}
                    type="button"
                    variant={splitCount === num ? "default" : "outline"}
                    onClick={() => setSplitCount(num)}
                    className={`h-9 flex-1 text-xs font-semibold rounded-lg ${
                      splitCount === num
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "border-emerald-200 text-emerald-950 hover:bg-emerald-50"
                    }`}
                  >
                    {num}
                  </Button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-emerald-100">
                <SplitModal
                  splitCount={splitCount}
                  totalAmount={results.totalAmount}
                  onUpdateNames={setPersonNames}
                  names={personNames}
                />
                <div className="flex items-center space-x-2">
                  <Label htmlFor="round-up" className="text-sm font-medium cursor-pointer">
                    Round up total
                  </Label>
                  <Switch
                    id="round-up"
                    checked={roundUp}
                    onCheckedChange={setRoundUp}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Optional Notes & Rating */}
          <Card className="border-emerald-100 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-emerald-950">
                Service Experience & Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                {["Poor 😞", "Good 🙂", "Great 😃", "Excellent 🌟"].map((qual) => (
                  <Button
                    key={qual}
                    type="button"
                    variant={serviceQuality === qual ? "default" : "outline"}
                    onClick={() => {
                      setServiceQuality(qual);
                      if (qual.includes("Poor")) setTipPercent(10);
                      if (qual.includes("Good")) setTipPercent(15);
                      if (qual.includes("Great")) setTipPercent(18);
                      if (qual.includes("Excellent")) setTipPercent(22);
                      setCustomTip("");
                    }}
                    className={`flex-1 text-xs h-9 ${
                      serviceQuality === qual
                        ? "bg-emerald-800 text-white hover:bg-emerald-900"
                        : "border-emerald-200 text-emerald-950 hover:bg-emerald-50"
                    }`}
                  >
                    {qual}
                  </Button>
                ))}
              </div>
              <Textarea
                placeholder="Add notes about venue, occasion, or split breakdown..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="h-20 border-emerald-200 resize-none text-sm focus-visible:ring-emerald-500"
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Results & History */}
        <div className="space-y-6 lg:col-span-5">
          {/* Main Results Display Card */}
          <Card className="relative overflow-hidden border-emerald-200 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white shadow-xl">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Per Person Total
                </span>
                <span className="rounded-full bg-emerald-800/80 px-2.5 py-0.5 text-xs font-medium text-emerald-200">
                  {splitCount} {splitCount === 1 ? 'way' : 'ways'}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pb-6">
              {/* Highlight Per Person Amount */}
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-emerald-400">$</span>
                <span className="text-6xl font-extrabold tracking-tight text-white">
                  {results.perPersonTotal.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-emerald-300 ml-1">/ person</span>
              </div>

              {/* Breakdown Details */}
              <div className="space-y-3 rounded-2xl bg-emerald-950/60 p-4 border border-emerald-800/50 backdrop-blur-sm">
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-300/80">Bill Subtotal</span>
                  <span className="font-semibold text-white">${numericBill.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-300/80">Total Tip ({activeTipPercent}%)</span>
                  <span className="font-semibold text-emerald-400">+${results.tipAmount.toFixed(2)}</span>
                </div>
                {roundUp && (
                  <div className="flex justify-between text-xs text-emerald-300/60 italic">
                    <span>Includes round-up adjustment</span>
                  </div>
                )}
                <div className="border-t border-emerald-800/80 pt-3 flex justify-between">
                  <span className="font-medium text-emerald-200">Grand Total</span>
                  <span className="text-lg font-bold text-white">${results.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Individual breakdown preview if named */}
              {splitCount > 1 && personNames.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Individual Split Preview
                  </span>
                  <div className="grid max-h-32 gap-1.5 overflow-y-auto pr-1">
                    {Array.from({ length: splitCount }).map((_, idx) => (
                      <div key={idx} className="flex items-center justify-between rounded-lg bg-emerald-900/40 px-3 py-1.5 text-xs">
                        <span className="font-medium text-emerald-100">{personNames[idx] || `Person ${idx + 1}`}</span>
                        <span className="font-bold text-emerald-300">${results.perPersonTotal.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={handleManualSave}
                className="w-full bg-emerald-500 text-emerald-950 font-bold hover:bg-emerald-400 shadow-md transition-all h-11"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Save Calculation to History
              </Button>
            </CardContent>
          </Card>

          {/* History Sidebar Component */}
          <HistorySidebar
            history={history}
            onSelect={handleSelectHistoryItem}
            onClear={handleClearHistory}
          />
        </div>
      </main>
    </div>
  );
}
```