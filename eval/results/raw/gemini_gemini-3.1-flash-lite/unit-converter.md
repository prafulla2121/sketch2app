```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRightLeft, Ruler, Weight, Thermometer } from "lucide-react";

type Category = 'length' | 'weight' | 'temperature';

const CONVERSIONS: Record<Category, { units: string[], convert: (val: number, from: string, to: string) => number }> = {
  length: {
    units: ['meters', 'kilometers', 'miles', 'feet'],
    convert: (val, from, to) => {
      const meters = { meters: 1, kilometers: 1000, miles: 1609.34, feet: 0.3048 };
      return (val * meters[from as keyof typeof meters]) / meters[to as keyof typeof meters];
    }
  },
  weight: {
    units: ['kilograms', 'grams', 'pounds', 'ounces'],
    convert: (val, from, to) => {
      const kg = { kilograms: 1, grams: 0.001, pounds: 0.453592, ounces: 0.0283495 };
      return (val * kg[from as keyof typeof kg]) / kg[to as keyof typeof kg];
    }
  },
  temperature: {
    units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    convert: (val, from, to) => {
      let c = val;
      if (from === 'Fahrenheit') c = (val - 32) * 5/9;
      if (from === 'Kelvin') c = val - 273.15;
      
      if (to === 'Celsius') return c;
      if (to === 'Fahrenheit') return (c * 9/5) + 32;
      if (to === 'Kelvin') return c + 273.15;
      return val;
    }
  }
};

export default function App() {
  const [category, setCategory] = useState<Category>('length');
  const [fromUnit, setFromUnit] = useState(CONVERSIONS.length.units[0]);
  const [toUnit, setToUnit] = useState(CONVERSIONS.length.units[1]);
  const [value, setValue] = useState<string>('1');
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    const units = CONVERSIONS[category].units;
    setFromUnit(units[0]);
    setToUnit(units[1]);
  }, [category]);

  useEffect(() => {
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setResult(CONVERSIONS[category].convert(num, fromUnit, toUnit));
    }
  }, [value, fromUnit, toUnit, category]);

  const icons = { length: Ruler, weight: Weight, temperature: Thermometer };
  const Icon = icons[category];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center font-sans text-slate-900">
      <Card className="w-full max-w-lg shadow-xl border-slate-200 rounded-3xl overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Icon className="w-6 h-6" />
            Unit Converter
          </CardTitle>
          <CardDescription className="text-indigo-100 mt-1">
            Precision conversion for your daily needs.
          </CardDescription>
        </div>

        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="length">Length</SelectItem>
                <SelectItem value="weight">Weight</SelectItem>
                <SelectItem value="temperature">Temperature</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>From</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONVERSIONS[category].units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>To</Label>
              <Select value={toUnit} onValueChange={setToUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONVERSIONS[category].units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            <div className="md:col-span-2 space-y-2">
              <Label>Value</Label>
              <Input 
                type="number" 
                value={value} 
                onChange={(e) => setValue(e.target.value)}
                className="text-lg font-medium"
              />
            </div>
            <div className="flex justify-center md:pt-6">
              <ArrowRightLeft className="text-indigo-400 rotate-90 md:rotate-0" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Result</Label>
              <div className="h-10 px-3 py-2 bg-slate-100 rounded-md border border-slate-200 flex items-center text-lg font-bold text-indigo-700">
                {result.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```