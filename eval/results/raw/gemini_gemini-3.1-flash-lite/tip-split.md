```tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Users, DollarSign, Percent } from "lucide-react";

export default function App() {
  const [bill, setBill] = useState<string>("");
  const [people, setPeople] = useState<string>("1");
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [customTip, setCustomTip] = useState<string>("");

  const tipOptions = [10, 15, 20];

  const results = useMemo(() => {
    const billNum = parseFloat(bill) || 0;
    const peopleNum = parseInt(people) || 1;
    const tip = (billNum * (tipPercent / 100));
    const total = billNum + tip;
    
    return {
      tipPerPerson: peopleNum > 0 ? tip / peopleNum : 0,
      totalPerPerson: peopleNum > 0 ? total / peopleNum : 0,
      totalBill: total
    };
  }, [bill, people, tipPercent]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center font-sans">
      <Card className="w-full max-w-lg shadow-xl border-slate-200 rounded-3xl overflow-hidden">
        <div className="bg-emerald-600 p-6 text-white">
          <CardTitle className="text-2xl font-bold">Split & Tip</CardTitle>
          <p className="text-emerald-100 text-sm mt-1">Calculate and divide your bill effortlessly.</p>
        </div>
        
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label className="text-slate-600 font-medium">Bill Amount</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                type="number" 
                placeholder="0.00" 
                className="pl-9 border-slate-200 focus:border-emerald-500"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-600 font-medium">Tip Percentage</Label>
            <div className="grid grid-cols-4 gap-2">
              {tipOptions.map((p) => (
                <Button
                  key={p}
                  variant={tipPercent === p ? "default" : "outline"}
                  className={tipPercent === p ? "bg-emerald-600" : ""}
                  onClick={() => { setTipPercent(p); setCustomTip(""); }}
                >
                  {p}%
                </Button>
              ))}
              <Input
                type="number"
                placeholder="Custom"
                className="col-span-1 border-slate-200"
                value={customTip}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setCustomTip(e.target.value);
                  if (!isNaN(val)) setTipPercent(val);
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-600 font-medium">Number of People</Label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                type="number" 
                min="1"
                placeholder="1" 
                className="pl-9 border-slate-200"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex justify-between items-center bg-slate-100 p-4 rounded-xl">
              <span className="text-slate-600 font-medium">Tip per person</span>
              <span className="text-2xl font-bold text-emerald-700">${results.tipPerPerson.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <span className="text-emerald-900 font-semibold">Total per person</span>
              <span className="text-3xl font-extrabold text-emerald-700">${results.totalPerPerson.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```