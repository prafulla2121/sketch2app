```tsx{path=src/types.ts}
export type UnitSystem = "metric" | "imperial";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "extreme";

export interface UserProfile {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  height: number; // cm for metric, inches for imperial
  weight: number; // kg for metric, lbs for imperial
  unitSystem: UnitSystem;
  activityLevel: ActivityLevel;
}

export interface BMIRecord {
  id: string;
  date: string;
  bmi: number;
  category: string;
  weight: number;
  height: number;
  unitSystem: UnitSystem;
}
```

```tsx{path=src/utils/bmi.ts}
import { UserProfile, BMIRecord } from "@/types";

export interface BMICategoryInfo {
  name: string;
  color: string;
  textColor: string;
  bgLight: string;
  description: string;
  min: number;
  max: number;
}

export const BMI_CATEGORIES: BMICategoryInfo[] = [
  {
    name: "Underweight",
    color: "bg-amber-500",
    textColor: "text-amber-700",
    bgLight: "bg-amber-50 border-amber-200",
    description: "Your BMI suggests you may be underweight. Consider consulting a nutritionist for healthy weight-gain strategies.",
    min: 0,
    max: 18.5,
  },
  {
    name: "Normal weight",
    color: "bg-emerald-500",
    textColor: "text-emerald-700",
    bgLight: "bg-emerald-50 border-emerald-200",
    description: "Congratulations! Your BMI is within the healthy weight range. Keep up the balanced diet and regular activity.",
    min: 18.5,
    max: 25,
  },
  {
    name: "Overweight",
    color: "bg-orange-500",
    textColor: "text-orange-700",
    bgLight: "bg-orange-50 border-orange-200",
    description: "Your BMI suggests you are slightly above the normal weight range. Small lifestyle and diet tweaks can help.",
    min: 25,
    max: 30,
  },
  {
    name: "Obesity",
    color: "bg-rose-500",
    textColor: "text-rose-700",
    bgLight: "bg-rose-50 border-rose-200",
    description: "Your BMI is in the obesity range. It is recommended to consult a healthcare professional for personalized guidance.",
    min: 30,
    max: 100,
  },
];

export function calculateBMI(weight: number, height: number, unitSystem: "metric" | "imperial"): number {
  if (height <= 0 || weight <= 0) return 0;
  
  if (unitSystem === "metric") {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  } else {
    // weight in lbs, height in inches
    return (weight / (height * height)) * 703;
  }
}

export function getBMICategory(bmi: number): BMICategoryInfo {
  if (bmi < 18.5) return BMI_CATEGORIES[0];
  if (bmi < 25) return BMI_CATEGORIES[1];
  if (bmi < 30) return BMI_CATEGORIES[2];
  return BMI_CATEGORIES[3];
}

export function calculateIdealWeightRange(height: number, unitSystem: "metric" | "imperial"): { min: number; max: number } {
  if (height <= 0) return { min: 0, max: 0 };

  if (unitSystem === "metric") {
    const heightInMeters = height / 100;
    const minWeight = 18.5 * (heightInMeters * heightInMeters);
    const maxWeight = 24.9 * (heightInMeters * heightInMeters);
    return { min: Math.round(minWeight * 10) / 10, max: Math.round(maxWeight * 10) / 10 };
  } else {
    // height in inches
    const minWeight = (18.5 * (height * height)) / 703;
    const maxWeight = (24.9 * (height * height)) / 703;
    return { min: Math.round(minWeight * 10) / 10, max: Math.round(maxWeight * 10) / 10 };
  }
}

export function calculateCalories(profile: UserProfile): { bmr: number; tdee: number } {
  let weightKg = profile.weight;
  let heightCm = profile.height;

  if (profile.unitSystem === "imperial") {
    weightKg = profile.weight / 2.20462;
    heightCm = profile.height * 2.54;
  }

  // Mifflin-St Jeor Equation
  let bmr = 10 * weightKg + 6.25 * heightCm - 5 * profile.age;
  if (profile.gender === "male") {
    bmr += 5;
  } else {
    bmr -= 161;
  }

  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    extreme: 1.9,
  };

  const tdee = bmr * (multipliers[profile.activityLevel] || 1.2);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
  };
}
```

```tsx{path=src/components/Header.tsx}
import { Activity, Scale } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2">
              BodyMetrics <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">Pro</span>
            </h1>
            <p className="text-xs text-slate-500">Advanced BMI & Body Composition Studio</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
          <Activity className="h-3.5 w-3.5 text-teal-600" />
          <span>WHO BMI Standards & TDEE Calculations</span>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/BMIHistoryModal.tsx}
import { BMIRecord } from "@/types";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { History, Trash2, TrendingUp } from "lucide-react";
import { getBMICategory } from "@/utils/bmi";

interface BMIHistoryModalProps {
  history: BMIRecord[];
  onClearHistory: () => void;
  onDeleteRecord: (id: string) => void;
}

export function BMIHistoryModal({ history, onClearHistory, onDeleteRecord }: BMIHistoryModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 border-teal-200 text-teal-700 hover:bg-teal-50">
          <History className="h-4 w-4" />
          <span>History ({history.length})</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-teal-600" />
            BMI Assessment History
          </DialogTitle>
          <DialogDescription>
            Review your previously saved body mass index calculations.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] overflow-y-auto space-y-3 py-2 pr-1">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <History className="h-10 w-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">No saved records yet</p>
              <p className="text-xs text-slate-400 mt-1">Calculate and click "Save Result" to track your progress.</p>
            </div>
          ) : (
            history.map((record) => {
              const cat = getBMICategory(record.bmi);
              return (
                <div key={record.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-lg">{record.bmi.toFixed(1)}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium text-white ${cat.color}`}>
                        {cat.name}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {record.weight} {record.unitSystem === "metric" ? "kg" : "lbs"} • {record.height} {record.unitSystem === "metric" ? "cm" : "in"} • {record.date}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    onClick={() => onDeleteRecord(record.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              );
            })
          )}
        </div>

        {history.length > 0 && (
          <div className="pt-2 border-t flex justify-between items-center">
            <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50 text-xs" onClick={onClearHistory}>
              Clear All
            </Button>
            <span className="text-xs text-slate-400">Stored locally in your browser</span>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/BMIResultCard.tsx}
import { UserProfile } from "@/types";
import { calculateBMI, getBMICategory, calculateIdealWeightRange } from "@/utils/bmi";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, Sparkles, Scale, Info, ArrowRight } from "lucide-react";

interface BMIResultCardProps {
  profile: UserProfile;
  onSaveRecord: (bmi: number, category: string) => void;
  isSaved: boolean;
}

export function BMIResultCard({ profile, onSaveRecord, isSaved }: BMIResultCardProps) {
  const bmi = calculateBMI(profile.weight, profile.height, profile.unitSystem);
  const category = getBMICategory(bmi);
  const idealWeight = calculateIdealWeightRange(profile.height, profile.unitSystem);

  // Calculate pointer percentage for gauge bar (min 10 to max 40)
  const minGauge = 10;
  const maxGauge = 40;
  const clampedBmi = Math.max(minGauge, Math.min(maxGauge, bmi));
  const pointerPercent = ((clampedBmi - minGauge) / (maxGauge - minGauge)) * 100;

  return (
    <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden relative rounded-2xl">
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      <CardContent className="p-6 sm:p-8 relative z-10 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-teal-400 bg-teal-950/60 px-3 py-1 rounded-full border border-teal-800/50 flex items-center gap-1.5">
              <Sparkles className="h-3 w-3" /> Live BMI Assessment
            </span>
            <Button
              size="sm"
              variant={isSaved ? "secondary" : "default"}
              className={`gap-1.5 text-xs h-8 ${isSaved ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-teal-500 text-slate-950 hover:bg-teal-400 font-semibold"}`}
              onClick={() => onSaveRecord(bmi, category.name)}
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              {isSaved ? "Saved to History" : "Save Result"}
            </Button>
          </div>

          <div className="flex items-baseline gap-3 my-2">
            <div className="text-6xl sm:text-7xl font-black tracking-tighter text-white font-mono">
              {bmi > 0 ? bmi.toFixed(1) : "--.-"}
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">BMI Score</div>
              <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold text-white ${category.color} shadow-sm`}>
                {category.name}
              </div>
            </div>
          </div>

          {/* Custom BMI Segmented Gauge Bar */}
          <div className="mt-6 mb-6">
            <div className="relative h-3 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div className="h-full w-full rounded-full flex">
                <div className="h-full bg-amber-500 flex-1" title="Underweight (< 18.5)" />
                <div className="h-full bg-emerald-500 flex-1" title="Normal (18.5 - 24.9)" />
                <div className="h-full bg-orange-500 flex-1" title="Overweight (25 - 29.9)" />
                <div className="h-full bg-rose-500 flex-1" title="Obese (30+)" />
              </div>
              {/* Pointer indicator */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-all duration-300"
                style={{ left: `${pointerPercent}%` }}
              >
                <div className="absolute -top-1 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 px-1 font-mono">
              <span>10</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>40+</span>
            </div>
          </div>

          {/* Description & Advice */}
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/60 p-4 rounded-xl border border-slate-700/50">
            {category.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-2 gap-4">
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
            <div className="text-xs text-slate-400 flex items-center gap-1 mb-1">
              <Scale className="h-3 w-3 text-teal-400" /> Ideal Weight Range
            </div>
            <div className="font-bold text-sm text-white">
              {idealWeight.min} - {idealWeight.max} <span className="text-xs font-normal text-slate-400">{profile.unitSystem === "metric" ? "kg" : "lbs"}</span>
            </div>
          </div>

          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
            <div className="text-xs text-slate-400 flex items-center gap-1 mb-1">
              <Info className="h-3 w-3 text-indigo-400" /> Height / Weight Ratio
            </div>
            <div className="font-bold text-sm text-white">
              {profile.height} {profile.unitSystem === "metric" ? "cm" : "in"} / {profile.weight} {profile.unitSystem === "metric" ? "kg" : "lbs"}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/CalculatorForm.tsx}
import { UserProfile, UnitSystem, ActivityLevel } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Ruler, Weight, User, Calendar, Flame, Activity } from "lucide-react";

interface CalculatorFormProps {
  profile: UserProfile;
  onChange: (profile: UserProfile) => void;
}

export function CalculatorForm({ profile, onChange }: CalculatorFormProps) {
  const handleUnitToggle = (system: UnitSystem) => {
    if (system === profile.unitSystem) return;

    let newWeight = profile.weight;
    let newHeight = profile.height;

    if (system === "imperial") {
      // convert kg to lbs, cm to inches
      newWeight = Math.round(profile.weight * 2.20462 * 10) / 10;
      newHeight = Math.round((profile.height / 2.54) * 10) / 10;
    } else {
      // convert lbs to kg, inches to cm
      newWeight = Math.round((profile.weight / 2.20462) * 10) / 10;
      newHeight = Math.round(profile.height * 2.54 * 10) / 10;
    }

    onChange({
      ...profile,
      unitSystem: system,
      weight: newWeight,
      height: newHeight,
    });
  };

  const weightLimits = profile.unitSystem === "metric" ? { min: 30, max: 200, step: 0.5 } : { min: 66, max: 440, step: 1 };
  const heightLimits = profile.unitSystem === "metric" ? { min: 100, max: 230, step: 1 } : { min: 40, max: 90, step: 0.5 };

  return (
    <Card className="border-slate-200/80 shadow-md rounded-2xl bg-white">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-slate-900">Body Metrics Calculator</CardTitle>
            <CardDescription>Enter your biometric stats to calculate BMI and calories</CardDescription>
          </div>

          {/* Unit Toggle */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              type="button"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                profile.unitSystem === "metric"
                  ? "bg-white text-teal-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              onClick={() => handleUnitToggle("metric")}
            >
              Metric (cm/kg)
            </button>
            <button
              type="button"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                profile.unitSystem === "imperial"
                  ? "bg-white text-teal-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              onClick={() => handleUnitToggle("imperial")}
            >
              Imperial (in/lbs)
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Personal Details Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-teal-600" /> Age
            </Label>
            <Input
              type="number"
              value={profile.age}
              onChange={(e) => onChange({ ...profile, age: Number(e.target.value) })}
              min={10}
              max={120}
              className="rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-2 col-span-2">
            <Label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-teal-600" /> Gender
            </Label>
            <Select
              value={profile.gender}
              onValueChange={(val: any) => onChange({ ...profile, gender: val })}
            >
              <SelectTrigger className="rounded-xl border-slate-200">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other / Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Height Input */}
        <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-teal-600" /> Height
            </Label>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={profile.height}
                onChange={(e) => onChange({ ...profile, height: Number(e.target.value) })}
                step={heightLimits.step}
                className="w-24 h-9 text-right font-bold text-slate-900 rounded-xl bg-white"
              />
              <span className="text-xs font-medium text-slate-500 w-8">
                {profile.unitSystem === "metric" ? "cm" : "in"}
              </span>
            </div>
          </div>
          <Slider
            value={[profile.height]}
            min={heightLimits.min}
            max={heightLimits.max}
            step={heightLimits.step}
            onValueChange={(vals) => onChange({ ...profile, height: vals[0] })}
            className="py-2"
          />
        </div>

        {/* Weight Input */}
        <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <Weight className="h-4 w-4 text-teal-600" /> Weight
            </Label>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={profile.weight}
                onChange={(e) => onChange({ ...profile, weight: Number(e.target.value) })}
                step={weightLimits.step}
                className="w-24 h-9 text-right font-bold text-slate-900 rounded-xl bg-white"
              />
              <span className="text-xs font-medium text-slate-500 w-8">
                {profile.unitSystem === "metric" ? "kg" : "lbs"}
              </span>
            </div>
          </div>
          <Slider
            value={[profile.weight]}
            min={weightLimits.min}
            max={weightLimits.max}
            step={weightLimits.step}
            onValueChange={(vals) => onChange({ ...profile, weight: vals[0] })}
            className="py-2"
          />
        </div>

        {/* Activity Level for TDEE */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
            <Activity className="h-3.5 w-3.5 text-teal-600" /> Daily Activity Level (for Calorie Calculation)
          </Label>
          <Select
            value={profile.activityLevel}
            onValueChange={(val: any) => onChange({ ...profile, activityLevel: val })}
          >
            <SelectTrigger className="rounded-xl border-slate-200">
              <SelectValue placeholder="Select activity level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
              <SelectItem value="light">Lightly active (light exercise 1-3 days/week)</SelectItem>
              <SelectItem value="moderate">Moderately active (moderate exercise 3-5 days/week)</SelectItem>
              <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
              <SelectItem value="extreme">Very active (very hard exercise & physical job)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/BMIScaleChart.tsx}
import { BMI_CATEGORIES } from "@/utils/bmi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Info } from "lucide-react";

interface BMIScaleChartProps {
  currentBmi: number;
}

export function BMIScaleChart({ currentBmi }: BMIScaleChartProps) {
  return (
    <Card className="border-slate-200/80 shadow-md rounded-2xl bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-teal-600" /> WHO BMI Reference Scale
        </CardTitle>
        <CardDescription>World Health Organization standard classifications</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2">
          {BMI_CATEGORIES.map((cat, idx) => {
            const isCurrent = currentBmi >= cat.min && currentBmi < cat.max;
            return (
              <div
                key={cat.name}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? `${cat.bgLight} border-2 shadow-xs scale-[1.01]`
                    : "bg-slate-50/60 border-slate-100 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3.5 h-3.5 rounded-full ${cat.color} shrink-0`} />
                  <div>
                    <div className="font-semibold text-sm text-slate-900 flex items-center gap-2">
                      {cat.name}
                      {isCurrent && (
                        <span className="text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded-full font-bold">
                          Your Category
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500">
                      {cat.min} {cat.max === 100 ? "and above" : `- ${cat.max}`} BMI
                    </div>
                  </div>
                </div>
                <div className="text-xs font-mono font-bold text-slate-700">
                  {cat.max === 100 ? `> ${cat.min}` : `${cat.min} - ${cat.max}`}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-teal-50/70 border border-teal-100 p-3.5 rounded-xl flex gap-3 items-start mt-4">
          <Info className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
          <div className="text-xs text-teal-900 leading-relaxed">
            <span className="font-semibold">Note:</span> BMI is a general screening tool. It does not account for muscle mass, bone density, body composition, or racial differences. Athletes may have a high BMI without excess body fat.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/CalorieSummary.tsx}
import { UserProfile } from "@/types";
import { calculateCalories } from "@/utils/bmi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Flame, Utensils, TrendingDown, TrendingUp } from "lucide-react";

interface CalorieSummaryProps {
  profile: UserProfile;
}

export function CalorieSummary({ profile }: CalorieSummaryProps) {
  const { bmr, tdee } = calculateCalories(profile);

  return (
    <Card className="border-slate-200/80 shadow-md rounded-2xl bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Flame className="h-5 w-5 text-orange-500" /> Daily Energy Expenditure (TDEE)
        </CardTitle>
        <CardDescription>Estimated calories required to maintain your current weight</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="text-xs text-slate-500 mb-1">Basal Metabolic Rate</div>
            <div className="text-2xl font-black text-slate-900 font-mono">{bmr} <span className="text-xs font-normal text-slate-500">kcal</span></div>
            <div className="text-[10px] text-slate-400 mt-1">Calories burned at complete rest</div>
          </div>

          <div className="bg-orange-50/60 p-4 rounded-xl border border-orange-100">
            <div className="text-xs text-orange-700 font-medium mb-1 flex items-center gap-1">
              <Utensils className="h-3 w-3" /> Maintenance TDEE
            </div>
            <div className="text-2xl font-black text-orange-900 font-mono">{tdee} <span className="text-xs font-normal text-orange-700">kcal</span></div>
            <div className="text-[10px] text-orange-600 mt-1">Based on {profile.activityLevel} activity</div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t">
          <div className="text-xs font-semibold text-slate-700 mb-2">Goal-Based Calorie Targets:</div>
          
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-xs">
            <span className="font-medium text-emerald-900 flex items-center gap-1.5">
              <TrendingDown className="h-3.5 w-3.5 text-emerald-600" /> Weight Loss (-500 kcal/day)
            </span>
            <span className="font-bold font-mono text-emerald-900">{Math.max(1200, tdee - 500)} kcal</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100 text-xs">
            <span className="font-medium text-indigo-900 flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-indigo-600" /> Muscle Gain (+400 kcal/day)
            </span>
            <span className="font-bold font-mono text-indigo-900">{tdee + 400} kcal</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { UserProfile, BMIRecord } from "@/types";
import { calculateBMI, getBMICategory } from "@/utils/bmi";
import { Header } from "@/components/Header";
import { CalculatorForm } from "@/components/CalculatorForm";
import { BMIResultCard } from "@/components/BMIResultCard";
import { BMIScaleChart } from "@/components/BMIScaleChart";
import { CalorieSummary } from "@/components/CalorieSummary";
import { BMIHistoryModal } from "@/components/BMIHistoryModal";

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("bodymetrics_profile");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      name: "Guest",
      age: 28,
      gender: "male",
      height: 175, // cm
      weight: 70, // kg
      unitSystem: "metric",
      activityLevel: "moderate",
    };
  });

  const [history, setHistory] = useState<BMIRecord[]>(() => {
    const saved = localStorage.getItem("bodymetrics_history");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("bodymetrics_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("bodymetrics_history", JSON.stringify(history));
  }, [history]);

  const currentBmi = calculateBMI(profile.weight, profile.height, profile.unitSystem);
  const currentCategory = getBMICategory(currentBmi);

  // Check if current assessment is already saved
  const isCurrentSaved = history.length > 0 && 
    history[0].weight === profile.weight && 
    history[0].height === profile.height && 
    history[0].unitSystem === profile.unitSystem;

  const handleSaveRecord = (bmi: number, categoryName: string) => {
    if (isCurrentSaved) return;
    const newRecord: BMIRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      bmi,
      category: categoryName,
      weight: profile.weight,
      height: profile.height,
      unitSystem: profile.unitSystem,
    };
    setHistory([newRecord, ...history]);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleDeleteRecord = (id: string) => {
    setHistory(history.filter(h => h.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans pb-16">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top bar with history trigger */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              BMI & Body Composition Calculator
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Calculate your Body Mass Index instantly with metric or imperial units.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <BMIHistoryModal
              history={history}
              onClearHistory={handleClearHistory}
              onDeleteRecord={handleDeleteRecord}
            />
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-6 space-y-8">
            <CalculatorForm profile={profile} onChange={setProfile} />
            <CalorieSummary profile={profile} />
          </div>

          {/* Right Column: Live Result Card & Reference Scale */}
          <div className="lg:col-span-6 space-y-8">
            <BMIResultCard
              profile={profile}
              onSaveRecord={handleSaveRecord}
              isSaved={isCurrentSaved}
            />
            <BMIScaleChart currentBmi={currentBmi} />
          </div>
        </div>
      </main>
    </div>
  );
}
```