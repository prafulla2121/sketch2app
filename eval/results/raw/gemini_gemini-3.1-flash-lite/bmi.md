```tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Scale, Ruler, Activity } from "lucide-react";

export default function App() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || h <= 0) return;

    let result = 0;
    if (unit === "metric") {
      // weight in kg, height in cm
      result = w / Math.pow(h / 100, 2);
    } else {
      // weight in lbs, height in inches
      result = (w / Math.pow(h, 2)) * 703;
    }
    setBmi(parseFloat(result.toFixed(1)));
  };

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: "Underweight", color: "text-amber-600", bg: "bg-amber-50" };
    if (val < 25) return { label: "Healthy Weight", color: "text-emerald-600", bg: "bg-emerald-50" };
    if (val < 30) return { label: "Overweight", color: "text-orange-600", bg: "bg-orange-50" };
    return { label: "Obese", color: "text-rose-600", bg: "bg-rose-50" };
  };

  const category = bmi ? getCategory(bmi) : null;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center font-sans">
      <Card className="w-full max-w-lg shadow-xl border-slate-200 rounded-3xl overflow-hidden">
        <div className="bg-slate-900 p-8 text-white">
          <h1 className="text-3xl font-bold tracking-tight">BMI Calculator</h1>
          <p className="text-slate-400 mt-2">Check your body mass index in seconds.</p>
        </div>

        <CardContent className="p-8 space-y-8">
          <div className="space-y-4">
            <Label className="text-slate-700 font-semibold">Measurement System</Label>
            <RadioGroup 
              defaultValue="metric" 
              onValueChange={(v) => { setUnit(v as "metric" | "imperial"); setBmi(null); }}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2 border p-3 rounded-xl flex-1 cursor-pointer hover:bg-slate-50">
                <RadioGroupItem value="metric" id="metric" />
                <Label htmlFor="metric">Metric (kg/cm)</Label>
              </div>
              <div className="flex items-center space-x-2 border p-3 rounded-xl flex-1 cursor-pointer hover:bg-slate-50">
                <RadioGroupItem value="imperial" id="imperial" />
                <Label htmlFor="imperial">Imperial (lbs/in)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Scale size={16}/> Weight</Label>
              <Input 
                type="number" 
                placeholder={unit === "metric" ? "kg" : "lbs"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Ruler size={16}/> Height</Label>
              <Input 
                type="number" 
                placeholder={unit === "metric" ? "cm" : "inches"}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
          </div>

          <Button 
            onClick={calculateBMI} 
            className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-lg font-semibold"
          >
            Calculate BMI
          </Button>

          {bmi !== null && category && (
            <div className={`p-6 rounded-2xl border ${category.bg} transition-all animate-in fade-in zoom-in duration-300`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Your Result</p>
                  <h2 className="text-5xl font-bold mt-1">{bmi}</h2>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold ${category.color} bg-white shadow-sm`}>
                  {category.label}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```