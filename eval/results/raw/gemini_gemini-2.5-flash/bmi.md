```tsx{path=src/types/bmi.ts}
export type UnitSystem = 'metric' | 'imperial';

export interface BmiRecord {
  id: string;
  date: string;
  weight: number;
  height: number;
  bmi: number;
  category: string;
  unitSystem: UnitSystem;
}

export interface BmiCategoryInfo {
  name: string;
  color: string;
  bgColor: string;
  badgeBg: string;
  borderColor: string;
  description: string;
  advice: string;
  min: number;
  max: number;
}
```

```tsx{path=src/utils/bmiCalc.ts}
import { BmiCategoryInfo, UnitSystem } from '@/types/bmi';

export const BMI_CATEGORIES: BmiCategoryInfo[] = [
  {
    name: 'Underweight',
    color: 'text-sky-600 dark:text-sky-400',
    bgColor: 'bg-sky-50 dark:bg-sky-950/40',
    badgeBg: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-300',
    borderColor: 'border-sky-200 dark:border-sky-800',
    description: 'BMI is less than 18.5',
    advice: 'Consider consulting a nutritionist to explore healthy ways to gain weight through nutrient-dense foods and strength training.',
    min: 0,
    max: 18.5,
  },
  {
    name: 'Normal weight',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    description: 'BMI is 18.5 to 24.9',
    advice: 'Fantastic job! Maintain your balanced diet, stay hydrated, and keep up regular physical activity to sustain your health.',
    min: 18.5,
    max: 25,
  },
  {
    name: 'Overweight',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
    borderColor: 'border-amber-200 dark:border-amber-800',
    description: 'BMI is 25 to 29.9',
    advice: 'Incorporating more whole foods, reducing processed sugars, and adding 30 minutes of daily cardio can make a positive impact.',
    min: 25,
    max: 30,
  },
  {
    name: 'Obesity',
    color: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300',
    borderColor: 'border-rose-200 dark:border-rose-800',
    description: 'BMI is 30 or greater',
    advice: 'Consulting a healthcare provider or wellness specialist can help you create a personalized, safe, and sustainable lifestyle plan.',
    min: 30,
    max: 100,
  },
];

export function calculateBMI(weight: number, height: number, units: UnitSystem): number {
  if (!weight || !height || height <= 0 || weight <= 0) return 0;
  
  if (units === 'metric') {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  } else {
    // weight in lbs, height in inches
    return (weight / (height * height)) * 703;
  }
}

export function getBmiCategory(bmi: number): BmiCategoryInfo {
  if (bmi <= 0) return BMI_CATEGORIES[1];
  if (bmi < 18.5) return BMI_CATEGORIES[0];
  if (bmi < 25) return BMI_CATEGORIES[1];
  if (bmi < 30) return BMI_CATEGORIES[2];
  return BMI_CATEGORIES[3];
}
```

```tsx{path=src/components/HistorySidebar.tsx}
import React from 'react';
import { BmiRecord } from '@/types/bmi';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, History, ArrowRight } from 'lucide-react';
import { getBmiCategory } from '@/utils/bmiCalc';

interface HistorySidebarProps {
  records: BmiRecord[];
  onSelectRecord: (record: BmiRecord) => void;
  onClearHistory: () => void;
  onDeleteRecord: (id: string) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  records,
  onSelectRecord,
  onClearHistory,
  onDeleteRecord,
}) => {
  return (
    <Card className="border-emerald-100 dark:border-emerald-900/40 shadow-sm bg-card/60 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Recent Calculations
          </CardTitle>
          <CardDescription>Your logged BMI history</CardDescription>
        </div>
        {records.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearHistory}
            className="text-muted-foreground hover:text-rose-600 h-8 px-2 text-xs"
          >
            Clear all
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {records.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center mx-auto text-emerald-600">
              <History className="w-6 h-6 opacity-60" />
            </div>
            <p>No calculations saved yet.</p>
            <p className="text-xs text-muted-foreground/80">
              Calculate your BMI and click "Save Result" to track your progress over time.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {records.map((record) => {
              const category = getBmiCategory(record.bmi);
              return (
                <div
                  key={record.id}
                  className="group relative flex items-center justify-between p-3 rounded-xl border border-border/60 bg-background/80 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all shadow-2xs"
                >
                  <div 
                    className="cursor-pointer flex-1 pr-2"
                    onClick={() => onSelectRecord(record)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">{record.date}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${category.badgeBg}`}>
                        {category.name}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold tracking-tight">
                        {record.bmi.toFixed(1)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {record.weight} {record.unitSystem === 'metric' ? 'kg' : 'lbs'} / {record.height} {record.unitSystem === 'metric' ? 'cm' : 'in'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-emerald-600"
                      onClick={() => onSelectRecord(record)}
                      title="Load into calculator"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-rose-600"
                      onClick={() => onDeleteRecord(record.id)}
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/components/BmiScaleGuide.tsx}
import React from 'react';
import { BMI_CATEGORIES } from '@/utils/bmiCalc';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Info } from 'lucide-react';

interface BmiScaleGuideProps {
  currentBmi: number;
}

export const BmiScaleGuide: React.FC<BmiScaleGuideProps> = ({ currentBmi }) => {
  return (
    <Card className="border-emerald-100 dark:border-emerald-900/40 shadow-sm bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          BMI Reference Range
        </CardTitle>
        <CardDescription>World Health Organization standards</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          {BMI_CATEGORIES.map((cat) => {
            const isCurrent = currentBmi > 0 && currentBmi >= cat.min && currentBmi < cat.max;
            return (
              <div
                key={cat.name}
                className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                  isCurrent
                    ? `${cat.bgColor} ${cat.borderColor} ring-2 ring-emerald-500/30 shadow-xs font-medium`
                    : 'bg-background/40 border-border/60 text-muted-foreground'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${cat.badgeBg}`} />
                  <div>
                    <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                      {cat.name}
                      {isCurrent && (
                        <span className="text-[10px] uppercase tracking-wider bg-emerald-600 text-white px-1.5 py-0.2 rounded-full font-bold">
                          You
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{cat.description}</div>
                  </div>
                </div>
                <div className="text-xs font-mono text-muted-foreground">
                  {cat.min === 0 ? '< 18.5' : cat.max === 100 ? '≥ 30' : `${cat.min} - ${cat.max}`}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground pt-2 border-t border-border/40">
          *Note: BMI is a general screening tool and does not account for muscle mass, bone density, overall body composition, or racial differences.
        </p>
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/components/BmiCalculator.tsx}
import React, { useState, useEffect } from 'react';
import { UnitSystem, BmiRecord } from '@/types/bmi';
import { calculateBMI, getBmiCategory } from '@/utils/bmiCalc';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Scale, Ruler, BookmarkPlus, RotateCcw, Activity } from 'lucide-react';
import { toast } from 'sonner';

interface BmiCalculatorProps {
  onSaveRecord: (record: BmiRecord) => void;
  selectedRecord: BmiRecord | null;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ onSaveRecord, selectedRecord }) => {
  const [units, setUnits] = useState<UnitSystem>('metric');
  const [weight, setWeight] = useState<string>('70');
  const [height, setHeight] = useState<string>('175');
  const [age, setAge] = useState<string>('28');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  // Load selected record from history if clicked
  useEffect(() => {
    if (selectedRecord) {
      setUnits(selectedRecord.unitSystem);
      setWeight(selectedRecord.weight.toString());
      setHeight(selectedRecord.height.toString());
    }
  }, [selectedRecord]);

  const handleUnitToggle = (newUnit: UnitSystem) => {
    if (newUnit === units) return;
    
    const numW = parseFloat(weight);
    const numH = parseFloat(height);

    if (!isNaN(numW) && !isNaN(numH)) {
      if (newUnit === 'imperial') {
        // kg to lbs (x 2.20462), cm to inches (/ 2.54)
        setWeight((numW * 2.20462).toFixed(1));
        setHeight((numH / 2.54).toFixed(1));
      } else {
        // lbs to kg (/ 2.20462), inches to cm (* 2.54)
        setWeight((numW / 2.20462).toFixed(1));
        setHeight((numH * 2.54).toFixed(1));
      }
    }
    setUnits(newUnit);
  };

  const numWeight = parseFloat(weight) || 0;
  const numHeight = parseFloat(height) || 0;
  const bmiValue = calculateBMI(numWeight, numHeight, units);
  const category = getBmiCategory(bmiValue);

  const handleReset = () => {
    setWeight(units === 'metric' ? '70' : '154');
    setHeight(units === 'metric' ? '175' : '69');
    toast.info('Calculator reset to default values.');
  };

  const handleSave = () => {
    if (bmiValue <= 0) {
      toast.error('Please enter valid height and weight values.');
      return;
    }

    const newRecord: BmiRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      weight: numWeight,
      height: numHeight,
      bmi: Number(bmiValue.toFixed(1)),
      category: category.name,
      unitSystem: units,
    };

    onSaveRecord(newRecord);
    toast.success('BMI result saved to history!');
  };

  // Quick preset buttons
  const applyPreset = (presetWeight: number, presetHeight: number) => {
    if (units === 'metric') {
      setWeight(presetWeight.toString());
      setHeight(presetHeight.toString());
    } else {
      // convert metric preset to imperial approx
      setWeight((presetWeight * 2.20462).toFixed(0));
      setHeight((presetHeight / 2.54).toFixed(0));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Input Form Column */}
      <Card className="lg:col-span-7 border-emerald-100 dark:border-emerald-900/40 shadow-md bg-card/80 backdrop-blur-sm overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Activity className="w-6 h-6" /> Body Metrics
              </h2>
              <p className="text-emerald-100 text-sm mt-1">
                Enter your measurements to calculate your Body Mass Index
              </p>
            </div>
            
            {/* Unit Switcher Tabs */}
            <div className="bg-white/10 backdrop-blur-md p-1 rounded-xl flex gap-1 border border-white/20">
              <button
                onClick={() => handleUnitToggle('metric')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  units === 'metric'
                    ? 'bg-white text-emerald-800 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Metric (kg/cm)
              </button>
              <button
                onClick={() => handleUnitToggle('imperial')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  units === 'imperial'
                    ? 'bg-white text-emerald-800 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Imperial (lb/in)
              </button>
            </div>
          </div>
        </div>

        <CardContent className="p-6 space-y-6">
          {/* Gender & Age selectors */}
          <div className="grid grid-cols-2 gap-4 pb-2 border-b border-border/60">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Gender</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={gender === 'male' ? 'default' : 'outline'}
                  className={`flex-1 h-9 ${gender === 'male' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}
                  onClick={() => setGender('male')}
                >
                  Male
                </Button>
                <Button
                  type="button"
                  variant={gender === 'female' ? 'default' : 'outline'}
                  className={`flex-1 h-9 ${gender === 'female' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}
                  onClick={() => setGender('female')}
                >
                  Female
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age" className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Age (Years)
              </Label>
              <Input
                id="age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="h-9"
              />
            </div>
          </div>

          {/* Weight & Height Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="weight" className="font-medium flex items-center gap-2">
                  <Scale className="w-4 h-4 text-emerald-600" />
                  Weight ({units === 'metric' ? 'kg' : 'lbs'})
                </Label>
                <span className="text-xs text-muted-foreground font-mono">
                  {units === 'metric' ? '30 - 300 kg' : '66 - 660 lbs'}
                </span>
              </div>
              <div className="relative">
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="text-lg font-bold h-12 pr-12"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                  {units === 'metric' ? 'kg' : 'lbs'}
                </div>
              </div>
              <input
                type="range"
                min={units === 'metric' ? 30 : 66}
                max={units === 'metric' ? 180 : 400}
                step="0.5"
                value={numWeight || 0}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="height" className="font-medium flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-emerald-600" />
                  Height ({units === 'metric' ? 'cm' : 'inches'})
                </Label>
                <span className="text-xs text-muted-foreground font-mono">
                  {units === 'metric' ? '100 - 250 cm' : '40 - 98 in'}
                </span>
              </div>
              <div className="relative">
                <Input
                  id="height"
                  type="number"
                  step="0.5"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="text-lg font-bold h-12 pr-12"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                  {units === 'metric' ? 'cm' : 'in'}
                </div>
              </div>
              <input
                type="range"
                min={units === 'metric' ? 120 : 47}
                max={units === 'metric' ? 220 : 86}
                step="0.5"
                value={numHeight || 0}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="pt-2">
            <span className="text-xs text-muted-foreground block mb-2 font-medium uppercase tracking-wider">Quick Presets</span>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7 bg-background/50 hover:bg-emerald-50 hover:border-emerald-300"
                onClick={() => applyPreset(60, 165)}
              >
                60 kg / 165 cm
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7 bg-background/50 hover:bg-emerald-50 hover:border-emerald-300"
                onClick={() => applyPreset(75, 178)}
              >
                75 kg / 178 cm
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7 bg-background/50 hover:bg-emerald-50 hover:border-emerald-300"
                onClick={() => applyPreset(90, 182)}
              >
                90 kg / 182 cm
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7 bg-background/50 hover:bg-emerald-50 hover:border-emerald-300"
                onClick={() => applyPreset(110, 175)}
              >
                110 kg / 175 cm
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/60">
            <Button
              variant="outline"
              onClick={handleReset}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </Button>
            <Button
              onClick={handleSave}
              className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
            >
              <BookmarkPlus className="w-4 h-4" /> Save Result
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Result Display Column */}
      <Card className={`lg:col-span-5 border shadow-md transition-all duration-300 flex flex-col justify-between ${category.bgColor} ${category.borderColor}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Activity className={`w-5 h-5 ${category.color}`} />
              Your BMI Result
            </CardTitle>
            <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${category.badgeBg} shadow-2xs`}>
              {category.name}
            </span>
          </div>
          <CardDescription>Calculated based on your inputs</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 my-auto">
          {/* Big BMI Number Display */}
          <div className="text-center py-6 px-4 bg-card/60 backdrop-blur-md rounded-2xl border border-border/40 shadow-inner">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest block mb-1">
              Body Mass Index
            </span>
            <div className={`text-6xl font-black tracking-tight ${category.color} my-2`}>
              {bmiValue > 0 ? bmiValue.toFixed(1) : '--'}
            </div>
            <span className="text-xs text-muted-foreground">
              {units === 'metric' ? `${weight} kg / ${height} cm` : `${weight} lbs / ${height} in`}
            </span>
          </div>

          {/* Category Advice Box */}
          <div className="space-y-2 p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border/60">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${category.badgeBg}`} />
              Health Insight & Recommendation
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {category.advice}
            </p>
          </div>
        </CardContent>

        <div className="p-6 pt-0">
          {/* Ideal Weight Range Estimate */}
          <div className="text-xs text-muted-foreground bg-card/40 p-3 rounded-xl border border-border/40 flex justify-between items-center">
            <span>Estimated normal BMI weight:</span>
            <span className="font-semibold text-foreground">
              {units === 'metric' 
                ? `${(18.5 * Math.pow(numHeight / 100, 2)).toFixed(0)} kg - ${(24.9 * Math.pow(numHeight / 100, 2)).toFixed(0)} kg`
                : `${Math.round((18.5 * (height ? Number(height) * Number(height) : 0)) / 703)} lbs - ${Math.round((24.9 * (height ? Number(height) * Number(height) : 0)) / 703)} lbs`}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { BmiRecord } from '@/types/bmi';
import { BmiCalculator } from '@/components/BmiCalculator';
import { HistorySidebar } from '@/components/HistorySidebar';
import { BmiScaleGuide } from '@/components/BmiScaleGuide';
import { calculateBMI } from '@/utils/bmiCalc';
import { Activity, HeartPulse, Sparkles } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function App() {
  const [records, setRecords] = useState<BmiRecord[]>(() => {
    const saved = localStorage.getItem('fitpulse_bmi_records');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
    // Default mock records for demo richness
    return [
      {
        id: '1',
        date: 'Oct 12, 2024',
        weight: 74,
        height: 178,
        bmi: 23.4,
        category: 'Normal weight',
        unitSystem: 'metric',
      },
      {
        id: '2',
        date: 'Nov 04, 2024',
        weight: 72.5,
        height: 178,
        bmi: 22.9,
        category: 'Normal weight',
        unitSystem: 'metric',
      },
    ];
  });

  const [selectedRecord, setSelectedRecord] = useState<BmiRecord | null>(null);

  useEffect(() => {
    localStorage.setItem('fitpulse_bmi_records', JSON.stringify(records));
  }, [records]);

  const handleSaveRecord = (newRecord: BmiRecord) => {
    setRecords([newRecord, ...records]);
  };

  const handleClearHistory = () => {
    setRecords([]);
    toast.success('History cleared successfully.');
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
    toast.info('Record removed from history.');
  };

  const handleSelectRecord = (record: BmiRecord) => {
    setSelectedRecord(record);
    toast.success(`Loaded record from ${record.date}`);
  };

  // Calculate current BMI for scale guide highlighting
  const currentBmiForGuide = selectedRecord
    ? selectedRecord.bmi
    : records.length > 0
    ? records[0].bmi
    : calculateBMI(70, 175, 'metric');

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-background to-teal-50/30 dark:from-emerald-950/20 dark:via-background dark:to-teal-950/10 text-foreground pb-16">
      <Toaster position="top-right" richColors />

      {/* Header Bar */}
      <header className="border-b border-border/60 bg-card/80 backdrop-blur-md sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/30">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight flex items-center gap-1.5">
                FitPulse <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-medium">BMI Calc</span>
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Track body mass index & health goals</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <span className="text-xs font-medium text-muted-foreground block">WHO Standards</span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Clinically Verified
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Top Intro banner */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight font-serif sm:text-4xl">
            Know Your Body Mass Index
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Quickly evaluate your weight relative to your height with our instant metric and imperial calculator, complete with color-coded health ranges.
          </p>
        </div>

        {/* Calculator & Result Split */}
        <BmiCalculator onSaveRecord={handleSaveRecord} selectedRecord={selectedRecord} />

        {/* Secondary Grid: History & Scale Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          <div className="lg:col-span-6">
            <HistorySidebar
              records={records}
              onSelectRecord={handleSelectRecord}
              onClearHistory={handleClearHistory}
              onDeleteRecord={handleDeleteRecord}
            />
          </div>
          <div className="lg:col-span-6">
            <BmiScaleGuide currentBmi={currentBmiForGuide} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} FitPulse BMI Calculator. Designed for wellness awareness and personal tracking.</p>
      </footer>
    </div>
  );
}
```