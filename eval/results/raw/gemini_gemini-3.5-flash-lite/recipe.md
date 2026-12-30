```tsx{path=src/types/recipe.ts}
export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: string;
  notes?: string;
}

export interface Step {
  id: number;
  instruction: number | string;
  title: string;
  text: string;
  timerMinutes?: number;
  tip?: string;
}

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  prepTime: number;
  cookTime: number;
  baseServings: number;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  category: string;
  author: string;
  rating: number;
  reviewsCount: number;
  image: string;
  tags: string[];
  ingredients: Ingredient[];
  steps: Step[];
}
```

```tsx{path=src/data/mockRecipe.ts}
import { Recipe } from '../types/recipe';

export const sampleRecipe: Recipe = {
  id: 'artisanal-margherita',
  title: 'Artisanal Neapolitan Margherita Pizza',
  subtitle: 'Crispy, chewy crust with sweet San Marzano tomatoes and fresh fior di latte',
  description: 'Master the art of authentic Neapolitan pizza at home. Featuring a 24-hour fermented dough, vibrant San Marzano tomato sauce, creamy fresh mozzarella, and fragrant fresh basil leaves finished with extra virgin olive oil.',
  prepTime: 35,
  cookTime: 10,
  baseServings: 2,
  difficulty: 'Medium',
  category: 'Italian & Mediterranean',
  author: 'Chef Matteo Rossi',
  rating: 4.9,
  reviewsCount: 128,
  image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=1200&q=80',
  tags: ['Vegetarian', 'Italian', 'Wood-fired style', 'Quick Dinner'],
  ingredients: [
    { id: '1', name: 'Tipo 00 flour', amount: 320, unit: 'g', category: 'Dough', notes: 'Best for crispiness and chew' },
    { id: '2', name: 'Lukewarm water', amount: 200, unit: 'ml', category: 'Dough', notes: 'Around 38°C (100°F)' },
    { id: '3', name: 'Active dry yeast', amount: 3, unit: 'g', category: 'Dough', notes: 'Roughly 3/4 tsp' },
    { id: '4', name: 'Fine sea salt', amount: 8, unit: 'g', category: 'Dough' },
    { id: '5', name: 'San Marzano canned tomatoes', amount: 200, unit: 'g', category: 'Sauce', notes: 'DOP certified, hand crushed' },
    { id: '6', name: 'Fresh mozzarella (Fior di Latte)', amount: 150, unit: 'g', category: 'Toppings', notes: 'Drained of excess moisture' },
    { id: '7', name: 'Fresh basil leaves', amount: 8, unit: 'pcs', category: 'Toppings' },
    { id: '8', name: 'Extra virgin olive oil', amount: 15, unit: 'ml', category: 'Finish', notes: 'High quality fruity EVOO' },
    { id: '9', name: 'Parmigiano-Reggiano', amount: 20, unit: 'g', category: 'Toppings', notes: 'Freshly grated' }
  ],
  steps: [
    {
      id: 1,
      instruction: 1,
      title: 'Prepare the Dough & Yeast Activation',
      text: 'In a large bowl, dissolve the active dry yeast into the lukewarm water. Let it sit for 5 minutes until a light froth forms on the surface. Gradually whisk in half of the Tipo 00 flour until a smooth batter forms.',
      timerMinutes: 5,
      tip: 'Water temperature is key: if it is too hot, it will kill the yeast.'
    },
    {
      id: 2,
      instruction: 2,
      title: 'Kneading & First Rise',
      text: 'Add the sea salt and remaining flour. Turn the dough out onto a clean work surface and knead vigorously for 10-12 minutes until smooth and elastic. Cover with a damp cloth and let rise at room temperature for 3 hours, or in the refrigerator for 24 hours for maximum flavor.',
      timerMinutes: 180,
      tip: 'The dough should spring back slowly when poked with a finger.'
    },
    {
      id: 3,
      instruction: 3,
      title: 'Shape the Sauce & Ingredients',
      text: 'Empty the San Marzano tomatoes into a bowl and crush them by hand with a pinch of sea salt until smooth yet slightly chunky. Slice the mozzarella into medallions and let them rest on paper towels to remove excess moisture.',
      timerMinutes: 10
    },
    {
      id: 4,
      instruction: 4,
      title: 'Preheat Oven & Pizza Stone',
      text: 'Place your pizza stone or inverted heavy baking sheet on the top rack of your oven. Turn your oven to its absolute maximum temperature (usually 250°C / 500°F or higher) on convection/broil mode for at least 45 minutes.',
      timerMinutes: 45,
      tip: 'A blistering hot surface is the secret to getting leopard spots on your crust.'
    },
    {
      id: 5,
      instruction: 5,
      title: 'Stretch & Assemble',
      text: 'Divide the dough into individual balls. On a floured surface, gently press the air from the center out toward the rim to form the cornicione (crust). Stretch the dough into a 12-inch disc. Spoon over the crushed tomatoes, add mozzarella, grated parmesan, and tear fresh basil leaves over the top.',
      timerMinutes: 5
    },
    {
      id: 6,
      instruction: 6,
      title: 'Bake & Serve',
      text: 'Carefully transfer the pizza onto the preheated stone using a wooden peel dusted with semolina flour. Bake for 6-8 minutes until the crust is puffed and charred in spots and the cheese is bubbly. Drizzle with extra virgin olive oil before slicing.',
      timerMinutes: 7,
      tip: 'Serve immediately while the crust is crisp and the cheese is molten.'
    }
  ]
};
```

```tsx{path=src/components/Header.tsx}
import { Utensils, Timer, Flame, Star, Sparkles, Share2, Heart, Printer } from 'lucide-react';
import { Recipe } from '../types/recipe';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { toast } from 'sonner';

interface HeaderProps {
  recipe: Recipe;
}

export function Header({ recipe }: HeaderProps) {
  const [liked, setLiked] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success('Recipe link copied to clipboard!');
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white shadow-2xl mb-8 border border-amber-900/20">
      {/* Background image with dramatic gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover object-center opacity-35 scale-105 transition-transform duration-700 hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-900/30" />
      </div>

      <div className="relative z-10 p-6 md:p-10 lg:p-12 flex flex-col justify-between min-h-[460px]">
        {/* Top bar tags & action buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-300 border-amber-500/30 backdrop-blur-md px-3 py-1 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 inline text-amber-400" />
              {recipe.category}
            </Badge>
            <Badge variant="outline" className="text-stone-300 border-stone-700 bg-stone-900/40 backdrop-blur-md">
              {recipe.difficulty}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="bg-stone-900/60 border-stone-700 text-stone-200 hover:bg-stone-800 hover:text-white backdrop-blur-md"
              onClick={() => window.print()}
            >
              <Printer className="w-4 h-4 mr-1.5" />
              Print
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="bg-stone-900/60 border-stone-700 text-stone-200 hover:bg-stone-800 hover:text-white backdrop-blur-md"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4 mr-1.5" />
              Share
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className={`bg-stone-900/60 border-stone-700 backdrop-blur-md ${liked ? 'text-rose-400 border-rose-500/50 bg-rose-950/30' : 'text-stone-200 hover:bg-stone-800 hover:text-white'}`}
              onClick={() => {
                setLiked(!liked);
                toast.success(liked ? 'Removed from favorites' : 'Saved to your favorites!');
              }}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Title and metadata */}
        <div className="my-6 max-w-3xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-amber-50 mb-3 drop-shadow-sm">
            {recipe.title}
          </h1>
          <p className="text-stone-300 text-base md:text-lg font-light leading-relaxed mb-6">
            {recipe.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-stone-300 pt-2 border-t border-stone-800/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
                <Timer className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-stone-400">Prep time</p>
                <p className="font-semibold text-stone-200">{recipe.prepTime} mins</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-stone-400">Cook time</p>
                <p className="font-semibold text-stone-200">{recipe.cookTime} mins</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
                <Utensils className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-stone-400">Author</p>
                <p className="font-semibold text-stone-200">{recipe.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 ml-auto bg-stone-900/80 px-3 py-1.5 rounded-full border border-stone-800">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold text-amber-200">{recipe.rating}</span>
              <span className="text-stone-400 text-xs">({recipe.reviewsCount} reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/ServingsStepper.tsx}
import { Button } from '@/components/ui/button';
import { Minus, Plus, Users } from 'lucide-react';

interface ServingsStepperProps {
  servings: number;
  onServingsChange: (newServings: number) => void;
  baseServings: number;
}

export function ServingsStepper({ servings, onServingsChange, baseServings }: ServingsStepperProps) {
  const decrease = () => {
    if (servings > 1) {
      onServingsChange(servings - 1);
    }
  };

  const increase = () => {
    if (servings < 20) {
      onServingsChange(servings + 1);
    }
  };

  const scaleRatio = (servings / baseServings).toFixed(1);

  return (
    <div className="bg-amber-50/80 border border-amber-200/60 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-stone-900 text-base">Adjust Servings</h3>
          <p className="text-xs text-stone-600">
            {servings === baseServings ? 'Original recipe size' : `Scaled by ${scaleRatio}x`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-white px-3 py-2 rounded-xl border border-amber-200 shadow-sm">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-lg hover:bg-amber-100 text-stone-700 disabled:opacity-30"
          onClick={decrease}
          disabled={servings <= 1}
        >
          <Minus className="w-4 h-4" />
        </Button>

        <div className="w-12 text-center font-bold text-lg text-stone-900">
          {servings}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-lg hover:bg-amber-100 text-stone-700"
          onClick={increase}
          disabled={servings >= 20}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/IngredientsList.tsx}
import { useState } from 'react';
import { Ingredient } from '../types/recipe';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { CheckSquare, Square, Sparkles, RefreshCw } from 'lucide-react';

interface IngredientsListProps {
  ingredients: Ingredient[];
  servings: number;
  baseServings: number;
}

export function IngredientsList({ ingredients, servings, baseServings }: IngredientsListProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSelectAll = () => {
    const allChecked = ingredients.every(ing => checkedIds[ing.id]);
    const newState: Record<string, boolean> = {};
    if (!allChecked) {
      ingredients.forEach(ing => {
        newState[ing.id] = true;
      });
    }
    setCheckedIds(newState);
  };

  // Group ingredients by category
  const categories = Array.from(new Set(ingredients.map(i => i.category)));

  // Format scaled amount nicely
  const getScaledAmount = (amount: number) => {
    const calculated = (amount * servings) / baseServings;
    if (calculated >= 10) {
      return Math.round(calculated);
    }
    // Round to 1 decimal place if needed
    return Number(calculated.toFixed(1));
  };

  const completedCount = ingredients.filter(ing => checkedIds[ing.id]).length;
  const progressPercent = Math.round((completedCount / ingredients.length) * 100);

  return (
    <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xl overflow-hidden sticky top-6">
      {/* Header */}
      <div className="bg-stone-900 text-white p-6 border-b border-stone-800">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-serif font-bold text-amber-50">Ingredients Checklist</h2>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleSelectAll}
            className="text-xs text-stone-300 hover:text-white hover:bg-stone-800"
          >
            {completedCount === ingredients.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-stone-400 font-medium">
            <span>{completedCount} of {ingredients.length} items ready</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Body / Categories */}
      <div className="p-6 max-h-[calc(100vh-260px)] overflow-y-auto space-y-6">
        {categories.map(category => {
          const categoryIngredients = ingredients.filter(i => i.category === category);
          return (
            <div key={category} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 inline-block">
                {category}
              </h3>
              
              <div className="space-y-2 pl-1">
                {categoryIngredients.map(ing => {
                  const isChecked = !!checkedIds[ing.id];
                  const scaledAmount = getScaledAmount(ing.amount);

                  return (
                    <div
                      key={ing.id}
                      onClick={() => toggleCheck(ing.id)}
                      className={`group flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                        isChecked 
                          ? 'bg-stone-50 border-stone-200 opacity-60' 
                          : 'bg-white border-stone-200/60 hover:border-amber-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="mt-0.5">
                        <Checkbox 
                          checked={isChecked} 
                          onCheckedChange={() => toggleCheck(ing.id)}
                          className="data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`font-medium text-sm transition-colors ${isChecked ? 'line-through text-stone-500' : 'text-stone-900 group-hover:text-amber-900'}`}>
                            {ing.name}
                          </span>
                          <span className={`font-mono text-sm font-semibold shrink-0 ${isChecked ? 'text-stone-400' : 'text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50'}`}>
                            {scaledAmount} {ing.unit}
                          </span>
                        </div>
                        {ing.notes && (
                          <p className={`text-xs mt-0.5 italic ${isChecked ? 'text-stone-400' : 'text-stone-500'}`}>
                            {ing.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

```tsx{path=src/components/StepsList.tsx}
import { useState, useEffect } from 'react';
import { Step } from '../types/recipe';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, Clock, Play, Pause, RotateCcw, Lightbulb, Check } from 'lucide-react';
import { toast } from 'sonner';

interface StepsListProps {
  steps: Step[];
}

export function StepsList({ steps }: StepsListProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const toggleStepComplete = (id: number) => {
    setCompletedSteps(prev => {
      const nextState = { ...prev, [id]: !prev[id] };
      if (nextState[id]) {
        toast.success(`Completed step ${id}!`);
      }
      return nextState;
    });
  };

  // Timer logic
  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            toast.success('Timer finished! Ready for the next step.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startTimer = (stepId: number, minutes: number) => {
    if (activeTimer === stepId && isRunning) {
      setIsRunning(false);
    } else {
      setActiveTimer(stepId);
      setTimeLeft(minutes * 60);
      setIsRunning(true);
      toast.info(`Timer started for ${minutes} minutes.`);
    }
  };

  const formatTimerDisplay = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Title bar & overall progress */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">Step-by-Step Instructions</h2>
          <p className="text-sm text-stone-600">Follow the method below and check off as you cook</p>
        </div>
        <div className="bg-amber-100/60 text-amber-900 border border-amber-200 px-4 py-2 rounded-2xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-700" />
          <span>{completedCount} of {steps.length} completed</span>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = !!completedSteps[step.id];
          const isTimerActiveForThisStep = activeTimer === step.id;

          return (
            <div 
              key={step.id}
              className={`relative bg-white rounded-3xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                isCompleted 
                  ? 'border-emerald-500/40 bg-emerald-50/20' 
                  : 'border-stone-200/90 hover:border-amber-300'
              }`}
            >
              {/* Top Accent bar */}
              <div className={`h-1.5 w-full ${isCompleted ? 'bg-emerald-500' : 'bg-amber-600'}`} />

              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 md:gap-6">
                  {/* Step Number Circle / Check button */}
                  <button
                    onClick={() => toggleStepComplete(step.id)}
                    className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg transition-all shadow-sm ${
                      isCompleted 
                        ? 'bg-emerald-600 text-white shadow-emerald-600/25 scale-95' 
                        : 'bg-stone-900 text-amber-400 hover:bg-amber-600 hover:text-white'
                    }`}
                    title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {isCompleted ? <Check className="w-6 h-6 stroke-[3]" /> : step.id}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className={`text-lg md:text-xl font-serif font-bold ${isCompleted ? 'text-stone-500 line-through' : 'text-stone-900'}`}>
                        {step.title}
                      </h3>

                      {step.timerMinutes && (
                        <div className="flex items-center gap-2">
                          <Button
                            variant={isTimerActiveForThisStep && isRunning ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => startTimer(step.id, step.timerMinutes!)}
                            className={`rounded-xl text-xs font-semibold ${
                              isTimerActiveForThisStep && isRunning 
                                ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse' 
                                : 'border-amber-200 bg-amber-50/50 text-amber-900 hover:bg-amber-100'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
                            {isTimerActiveForThisStep ? formatTimerDisplay(timeLeft) : `${step.timerMinutes} min timer`}
                          </Button>
                        </div>
                      )}
                    </div>

                    <p className={`text-base leading-relaxed ${isCompleted ? 'text-stone-400' : 'text-stone-700'}`}>
                      {step.text}
                    </p>

                    {step.tip && (
                      <div className="mt-4 bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 flex items-start gap-3">
                        <div className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Lightbulb className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-0.5">Chef's Secret</p>
                          <p className="text-xs md:text-sm text-stone-700 leading-relaxed">{step.tip}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { sampleRecipe } from './data/mockRecipe';
import { Header } from './components/Header';
import { ServingsStepper } from './components/ServingsStepper';
import { IngredientsList } from './components/IngredientsList';
import { StepsList } from './components/StepsList';
import { Toaster } from '@/components/ui/sonner';
import { UtensilsCrossed, ChefHat, Sparkles } from 'lucide-react';

export function App() {
  const [recipe] = useState(sampleRecipe);
  const [servings, setServings] = useState(recipe.baseServings);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 selection:bg-amber-500 selection:text-white font-sans pb-24">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-stone-900/90 backdrop-blur-md border-b border-stone-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-stone-950 shadow-md shadow-amber-500/20">
              <ChefHat className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight text-amber-50">Savoria</span>
              <span className="text-xs text-amber-400 block font-mono">RECIPE MASTERCLASS</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs bg-stone-800 text-stone-300 px-3 py-1.5 rounded-full border border-stone-700">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Interactive Kitchen Mode
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Hero Header */}
        <Header recipe={recipe} />

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Ingredients & Servings Stepper */}
          <aside className="lg:col-span-4 space-y-6">
            <ServingsStepper 
              servings={servings}
              onServingsChange={setServings}
              baseServings={recipe.baseServings}
            />
            
            <IngredientsList 
              ingredients={recipe.ingredients}
              servings={servings}
              baseServings={recipe.baseServings}
            />
          </aside>

          {/* Right Column: Numbered Steps & Interactive Timers */}
          <section className="lg:col-span-8">
            <StepsList steps={recipe.steps} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-stone-300 text-center text-stone-500 text-sm">
        <p>© {new Date().getFullYear()} Savoria Culinary Experience. Cook with passion.</p>
      </footer>

      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
```