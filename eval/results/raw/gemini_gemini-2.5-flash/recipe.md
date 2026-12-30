```tsx{path=src/types.ts}
export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: 'Produce' | 'Pantry' | 'Spices' | 'Dairy' | 'Meat' | 'Other';
}

export interface Step {
  number: number;
  title: string;
  instruction: string;
  timerMinutes?: number;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  cuisine: string;
  rating: number;
  reviewsCount: number;
  author: {
    name: string;
    avatar: string;
  };
  image: string;
  defaultServings: number;
  ingredients: Ingredient[];
  steps: Step[];
}
```

```tsx{path=src/data/recipeData.ts}
import { Recipe } from '../types';

export const sampleRecipe: Recipe = {
  id: 'rec-1',
  title: 'Truffle & Wild Mushroom Creamy Risotto',
  description: 'A luxurious, comforting Italian classic made with arborio rice, rich vegetable stock, sautéed wild mushrooms, aged parmesan, and finished with a delicate drizzle of white truffle oil.',
  prepTime: '15 mins',
  cookTime: '30 mins',
  difficulty: 'Medium',
  cuisine: 'Italian',
  rating: 4.9,
  reviewsCount: 128,
  author: {
    name: 'Chef Mateo Rossi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&q=80&w=1200',
  defaultServings: 4,
  ingredients: [
    { id: 'i1', name: 'Arborio rice', amount: 320, unit: 'g', category: 'Pantry' },
    { id: 'i2', name: 'Mixed wild mushrooms (chantrelles, cremini)', amount: 400, unit: 'g', category: 'Produce' },
    { id: 'i3', name: 'Warm vegetable or chicken stock', amount: 1200, unit: 'ml', category: 'Pantry' },
    { id: 'i4', name: 'Dry white wine (such as Pinot Grigio)', amount: 180, unit: 'ml', category: 'Pantry' },
    { id: 'i5', name: 'Shallots, finely diced', amount: 3, unit: 'pcs', category: 'Produce' },
    { id: 'i6', name: 'Garlic cloves, minced', amount: 4, unit: 'pcs', category: 'Produce' },
    { id: 'i7', name: 'Unsalted butter', amount: 60, unit: 'g', category: 'Dairy' },
    { id: 'i8', name: 'Parmigiano-Reggiano, freshly grated', amount: 80, unit: 'g', category: 'Dairy' },
    { id: 'i9', name: 'Fresh thyme leaves', amount: 3, unit: 'tbsp', category: 'Produce' },
    { id: 'i10', name: 'Extra virgin olive oil', amount: 2, unit: 'tbsp', category: 'Pantry' },
    { id: 'i11', name: 'White truffle oil', amount: 1, unit: 'tsp', category: 'Spices' },
    { id: 'i12', name: 'Flaky sea salt & freshly cracked black pepper', amount: 1, unit: 'to taste', category: 'Spices' },
  ],
  steps: [
    {
      number: 1,
      title: 'Warm the stock',
      instruction: 'In a medium saucepan, bring the vegetable or chicken stock to a gentle simmer over low heat. Keep it warm throughout the cooking process.',
      timerMinutes: 5,
    },
    {
      number: 2,
      title: 'Sauté the mushrooms',
      instruction: 'Heat 1 tablespoon of olive oil and 1 tablespoon of butter in a large heavy-bottomed pan or Dutch oven over medium-high heat. Add the sliced mushrooms and fresh thyme. Cook without moving for 3 minutes until golden brown, then toss and sauté until tender. Season with a pinch of salt and set aside in a bowl.',
      timerMinutes: 8,
    },
    {
      number: 3,
      title: 'Aromatics & Rice Toasting',
      instruction: 'In the same pan, add the remaining olive oil and a tablespoon of butter over medium heat. Add the diced shallots and sauté until translucent (about 3 mins), then add the minced garlic and cook for 1 minute. Add the Arborio rice and toast, stirring constantly, until the edges of the grains look translucent and slightly pearly (about 2 mins).',
      timerMinutes: 5,
    },
    {
      number: 4,
      title: 'Deglaze with Wine',
      instruction: 'Pour in the dry white wine and stir continuously until completely absorbed by the rice and the alcohol aroma has cooked off.',
      timerMinutes: 2,
    },
    {
      number: 5,
      title: 'The Slow Ladle Process',
      instruction: 'Begin adding the warm stock one ladleful at a time, stirring frequently. Wait until the liquid is mostly absorbed before adding the next ladle. Continue this process until the rice is creamy and al dente.',
      timerMinutes: 18,
    },
    {
      number: 6,
      title: 'Mantecatura (The Finish)',
      instruction: 'Remove the pan from heat. Stir in the reserved sautéed mushrooms, remaining cold butter, freshly grated Parmigiano-Reggiano, and the white truffle oil. Cover with a lid and let rest for 2 minutes before serving.',
      timerMinutes: 2,
    },
  ],
};
```

```tsx{path=src/components/Header.tsx}
import { Utensils, Heart, Share2, ChefHat, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    toast(liked ? 'Removed from saved recipes' : 'Added to your favorites!', {
      icon: liked ? '🤍' : '❤️',
    });
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    toast.success('Recipe link copied to clipboard!');
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 text-stone-100 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-500 font-semibold flex items-center gap-1">
              <ChefHat className="w-3.5 h-3.5" /> Artisan Kitchen
            </span>
            <h1 className="text-sm font-medium text-stone-200 truncate max-w-[240px] sm:max-w-md">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`text-stone-300 hover:text-white hover:bg-stone-800 ${
              liked ? 'text-rose-400 hover:text-rose-300' : ''
            }`}
          >
            <Heart className={`w-4 h-4 mr-1.5 ${liked ? 'fill-current text-rose-500' : ''}`} />
            <span className="hidden sm:inline">{liked ? 'Saved' : 'Save'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="text-stone-300 hover:text-white hover:bg-stone-800"
          >
            <Share2 className="w-4 h-4 mr-1.5" />
            <span className="hidden sm:inline">Share</span>
          </Button>

          <div className="h-4 w-px bg-stone-800 mx-1" />

          <Button
            size="sm"
            className="bg-amber-600 hover:bg-amber-500 text-white font-medium shadow-sm transition-all"
            onClick={() => {
              window.scrollTo({ top: 600, behavior: 'smooth' });
              toast('Jumped to cooking mode!', { icon: <Sparkles className="w-4 h-4 text-amber-300" /> });
            }}
          >
            Cook Now
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/RecipeHero.tsx}
import { Clock, Users, Flame, Star, Award, CheckCircle2 } from 'lucide-react';
import { Recipe } from '../types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface RecipeHeroProps {
  recipe: Recipe;
}

export function RecipeHero({ recipe }: RecipeHeroProps) {
  return (
    <div className="relative bg-stone-900 text-stone-100 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="outline" className="border-amber-500/40 text-amber-400 bg-amber-500/10 px-3 py-1 font-medium rounded-full">
                {recipe.cuisine} Cuisine
              </Badge>
              <Badge variant="outline" className="border-stone-700 text-stone-300 bg-stone-800/50 px-3 py-1 rounded-full">
                {recipe.difficulty}
              </Badge>
              <div className="flex items-center gap-1.5 text-amber-400 bg-amber-950/40 border border-amber-800/40 px-3 py-1 rounded-full text-xs font-medium">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{recipe.rating}</span>
                <span className="text-stone-400">({recipe.reviewsCount} reviews)</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-white leading-tight">
              {recipe.title}
            </h1>

            <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              {recipe.description}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <Avatar className="w-12 h-12 border-2 border-amber-500/40 shadow-md">
                <AvatarImage src={recipe.author.avatar} alt={recipe.author.name} />
                <AvatarFallback>CM</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-xs text-stone-400">Recipe Created By</div>
                <div className="text-sm font-semibold text-stone-100 flex items-center gap-1.5">
                  {recipe.author.name}
                  <CheckCircle2 className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-800/80 max-w-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center text-amber-400 border border-stone-700">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Prep Time</div>
                  <div className="text-sm font-semibold text-stone-200">{recipe.prepTime}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center text-amber-400 border border-stone-700">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Cook Time</div>
                  <div className="text-sm font-semibold text-stone-200">{recipe.cookTime}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center text-amber-400 border border-stone-700">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Category</div>
                  <div className="text-sm font-semibold text-stone-200">Main Course</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-600/30 to-amber-400/10 blur-xl opacity-75" />
              <div className="relative rounded-2xl overflow-hidden border border-stone-700 shadow-2xl bg-stone-900 aspect-[4/3] lg:aspect-[1/1]">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-xs text-stone-300 bg-stone-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Fresh seasonal ingredients used
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/ServingsStepper.tsx}
import { Users, Minus, Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServingsStepperProps {
  servings: number;
  defaultServings: number;
  onServingsChange: (newServings: number) => void;
  onReset: () => void;
}

export function ServingsStepper({
  servings,
  defaultServings,
  onServingsChange,
  onReset,
}: ServingsStepperProps) {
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

  const isScaled = servings !== defaultServings;

  return (
    <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <div className="text-sm font-semibold text-stone-900">Serving Size Scaler</div>
          <div className="text-xs text-stone-600">
            Adjust quantities dynamically for your dinner party
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
        {isScaled && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs text-amber-800 hover:text-amber-900 hover:bg-amber-100/80 h-9"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1" />
            Reset ({defaultServings})
          </Button>
        )}

        <div className="flex items-center bg-white border border-amber-200 rounded-xl shadow-sm overflow-hidden p-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={decrease}
            disabled={servings <= 1}
            className="h-8 w-8 rounded-lg hover:bg-amber-50 text-stone-700 disabled:opacity-30"
            aria-label="Decrease servings"
          >
            <Minus className="w-4 h-4" />
          </Button>

          <div className="px-4 text-center min-w-[70px]">
            <span className="text-base font-bold text-amber-950">{servings}</span>
            <span className="text-xs text-stone-500 block -mt-1 font-medium">
              {servings === 1 ? 'serving' : 'servings'}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={increase}
            disabled={servings >= 20}
            className="h-8 w-8 rounded-lg hover:bg-amber-50 text-stone-700"
            aria-label="Increase servings"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/IngredientsList.tsx}
import { useState } from 'react';
import { Check, ShoppingCart, Sparkles, Filter } from 'lucide-react';
import { Ingredient } from '../types';
import { ServingsStepper } from './ServingsStepper';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface IngredientsListProps {
  ingredients: Ingredient[];
  servings: number;
  defaultServings: number;
  onServingsChange: (n: number) => void;
  onResetServings: () => void;
}

export function IngredientsList({
  ingredients,
  servings,
  defaultServings,
  onServingsChange,
  onResetServings,
}: IngredientsListProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const categories = ['All', 'Produce', 'Pantry', 'Dairy', 'Spices'];

  const filteredIngredients =
    selectedCategory === 'All'
      ? ingredients
      : ingredients.filter((i) => i.category === selectedCategory);

  const formatAmount = (amount: number, unit: string) => {
    const scale = servings / defaultServings;
    const scaled = amount * scale;

    if (unit === 'pcs' || unit === 'to taste') {
      return Math.round(scaled) === 0 ? '1' : Math.round(scaled).toString();
    }

    // Clean up decimals nicely
    const rounded = Math.round(scaled * 10) / 10;
    return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1);
  };

  const checkedCount = Object.values(checkedIds).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / ingredients.length) * 100);

  const handleCopyShoppingList = () => {
    const listText = ingredients
      .map((i) => `- [ ] ${formatAmount(i.amount, i.unit)} ${i.unit !== 'pcs' && i.unit !== 'to taste' ? i.unit : ''} ${i.name}`)
      .join('\n');
    navigator.clipboard?.writeText?.(listText);
    toast.success('Shopping list copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <ServingsStepper
        servings={servings}
        defaultServings={defaultServings}
        onServingsChange={onServingsChange}
        onReset={onResetServings}
      />

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-serif font-bold text-stone-900">Ingredients</h2>
              <span className="text-xs bg-stone-100 text-stone-600 font-medium px-2.5 py-0.5 rounded-full">
                {checkedCount} / {ingredients.length} checked
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Check off items as you prep your kitchen station
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyShoppingList}
              className="text-xs border-stone-200 text-stone-700 hover:bg-stone-50"
            >
              <ShoppingCart className="w-3.5 h-3.5 mr-1.5 text-stone-500" />
              Copy List
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-amber-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {filteredIngredients.map((item) => {
            const isChecked = !!checkedIds[item.id];
            const amountStr = formatAmount(item.amount, item.unit);

            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
                  isChecked
                    ? 'bg-stone-50 border-stone-200/60 opacity-60'
                    : 'bg-white border-stone-200 hover:border-amber-400 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      isChecked
                        ? 'bg-amber-600 text-white'
                        : 'border-2 border-stone-300 group-hover:border-amber-500 bg-stone-50'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>

                  <div className="min-w-0">
                    <div
                      className={`text-sm font-medium truncate ${
                        isChecked ? 'line-through text-stone-500' : 'text-stone-800'
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="text-xs text-stone-400 flex items-center gap-1.5">
                      <span>{item.category}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`text-sm font-semibold shrink-0 pl-3 ${
                    isChecked ? 'text-stone-400' : 'text-amber-950 font-mono bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50'
                  }`}
                >
                  {amountStr} {item.unit !== 'pcs' && item.unit !== 'to taste' ? item.unit : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/CookingSteps.tsx}
import { useState, useEffect } from 'react';
import { Check, Play, Pause, RotateCcw, Clock, Sparkles, AlertCircle } from 'lucide-react';
import { Step } from '../types';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CookingStepsProps {
  steps: Step[];
}

export function CookingSteps({ steps }: CookingStepsProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [activeTimerStep, setActiveTimerStep] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  const toggleStepComplete = (num: number) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [num]: !prev[num] };
      if (next[num]) {
        toast.success(`Completed Step ${num}!`);
      }
      return next;
    });
  };

  // Timer countdown hook
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      toast('Kitchen Timer Finished! ⏰', {
        description: 'Check your current step progress.',
        action: {
          label: 'Dismiss',
          onClick: () => {},
        },
      });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, secondsLeft]);

  const startTimer = (stepNum: number, minutes: number) => {
    if (activeTimerStep === stepNum && isTimerRunning) {
      setIsTimerRunning(false);
    } else {
      setActiveTimerStep(stepNum);
      setSecondsLeft(minutes * 60);
      setIsTimerRunning(true);
      toast.success(`Timer started for ${minutes} minutes!`);
    }
  };

  const resetTimer = (minutes: number) => {
    setSecondsLeft(minutes * 60);
    setIsTimerRunning(false);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const isAllDone = completedCount === steps.length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-serif font-bold text-stone-900">Step-by-Step Instructions</h2>
              <span className="text-xs bg-amber-100 text-amber-900 font-medium px-2.5 py-0.5 rounded-full">
                {completedCount} of {steps.length} completed
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Follow along with built-in timers for precise timing
            </p>
          </div>

          {isAllDone && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 animate-bounce">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Recipe Completed! Bon Appétit!
            </div>
          )}
        </div>

        {/* Steps List */}
        <div className="space-y-4">
          {steps.map((step) => {
            const isDone = !!completedSteps[step.number];
            const isThisTimerActive = activeTimerStep === step.number;

            return (
              <div
                key={step.number}
                className={`p-5 rounded-2xl border transition-all ${
                  isDone
                    ? 'bg-stone-50/80 border-stone-200 opacity-75'
                    : 'bg-white border-stone-200 hover:border-amber-400 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Step Number Circle / Check */}
                  <button
                    onClick={() => toggleStepComplete(step.number)}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-all ${
                      isDone
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                    }`}
                    title={isDone ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {isDone ? <Check className="w-5 h-5 stroke-[3]" /> : step.number}
                  </button>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3
                        className={`text-base font-semibold ${
                          isDone ? 'line-through text-stone-500' : 'text-stone-900'
                        }`}
                      >
                        {step.title}
                      </h3>

                      {step.timerMinutes && (
                        <div className="flex items-center gap-2">
                          <div
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono font-medium border ${
                              isThisTimerActive && isTimerRunning
                                ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                                : 'bg-stone-100 text-stone-700 border-stone-200'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            {isThisTimerActive
                              ? formatTime(secondsLeft)
                              : `${step.timerMinutes} mins`}
                          </div>

                          <Button
                            size="sm"
                            variant={isThisTimerActive && isTimerRunning ? 'default' : 'outline'}
                            onClick={() => startTimer(step.number, step.timerMinutes || 5)}
                            className={`h-7 text-xs px-2.5 ${
                              isThisTimerActive && isTimerRunning
                                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                                : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                            }`}
                          >
                            {isThisTimerActive && isTimerRunning ? (
                              <>
                                <Pause className="w-3 h-3 mr-1" /> Pause
                              </>
                            ) : isThisTimerActive && secondsLeft > 0 ? (
                              <>
                                <Play className="w-3 h-3 mr-1" /> Resume
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 mr-1" /> Start Timer
                              </>
                            )}
                          </Button>

                          {isThisTimerActive && (
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => resetTimer(step.timerMinutes || 5)}
                              className="h-7 w-7 text-stone-500 hover:text-stone-900"
                              title="Reset timer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </Button>
                          )}
                        </div>
                      )}
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDone ? 'text-stone-400' : 'text-stone-600 font-light'
                      }`}
                    >
                      {step.instruction}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/NotesTab.tsx}
import { useState } from 'react';
import { MessageSquare, Send, ThumbsUp, Sparkles, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';

interface Review {
  id: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  comment: string;
  likes: number;
}

export function NotesTab() {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'r1',
      author: 'Clara Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      date: '2 days ago',
      rating: 5,
      comment: 'Absolute perfection! The truffle oil at the end really elevates the wild mushrooms. Will definitely make this for dinner parties again.',
      likes: 14,
    },
    {
      id: 'r2',
      author: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      date: '1 week ago',
      rating: 5,
      comment: 'Pro tip: make sure your stock is piping hot before adding the ladlefuls. It makes the creamiest risotto texture!',
      likes: 8,
    },
  ]);

  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      author: newName.trim() || 'Home Cook',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      date: 'Just now',
      rating: 5,
      comment: newComment.trim(),
      likes: 0,
    };

    setReviews([review, ...reviews]);
    setNewComment('');
    setNewName('');
    toast.success('Review published successfully!');
  };

  const toggleLike = (id: string) => {
    setLikedReviews((prev) => {
      const isLiked = !prev[id];
      setReviews((curr) =>
        curr.map((r) =>
          r.id === id ? { ...r, likes: r.likes + (isLiked ? 1 : -1) } : r
        )
      );
      return { ...prev, [id]: isLiked };
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-6 space-y-6">
        <div className="border-b border-stone-100 pb-4">
          <h2 className="text-xl font-serif font-bold text-stone-900">Cook Notes & Reviews</h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Share your modifications, tips, or results with fellow home chefs
          </p>
        </div>

        {/* Add Review Form */}
        <form onSubmit={handleAddReview} className="bg-amber-50/60 border border-amber-200/60 rounded-xl p-4 space-y-4">
          <div className="text-sm font-semibold text-amber-950 flex items-center gap-1.5">
            <ChefHat className="w-4 h-4 text-amber-600" /> Leave a Cook Note
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              placeholder="Your name (optional)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="bg-white border-amber-200 text-stone-800 placeholder:text-stone-400 text-sm"
            />
          </div>

          <Textarea
            placeholder="How did it turn out? Any ingredient substitutions or tips?"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="bg-white border-amber-200 text-stone-800 placeholder:text-stone-400 text-sm min-h-[90px]"
          />

          <div className="flex justify-end">
            <Button
              type="submit"
              size="sm"
              className="bg-amber-600 hover:bg-amber-500 text-white font-medium shadow-sm"
            >
              <Send className="w-3.5 h-3.5 mr-1.5" /> Post Review
            </Button>
          </div>
        </form>

        {/* Reviews List */}
        <div className="space-y-4 pt-2">
          {reviews.map((review) => {
            const isLiked = !!likedReviews[review.id];

            return (
              <div key={review.id} className="p-4 rounded-xl border border-stone-200/70 bg-stone-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border border-stone-200 shadow-sm">
                      <AvatarImage src={review.avatar} alt={review.author} />
                      <AvatarFallback>HC</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-semibold text-stone-900">{review.author}</div>
                      <div className="text-xs text-stone-400">{review.date}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-stone-700 font-light leading-relaxed">
                  {review.comment}
                </p>

                <div className="flex items-center justify-end pt-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleLike(review.id)}
                    className={`h-7 text-xs gap-1.5 ${
                      isLiked ? 'text-rose-600 hover:text-rose-700 bg-rose-50' : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{review.likes}</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { sampleRecipe } from './data/recipeData';
import { Header } from './components/Header';
import { RecipeHero } from './components/RecipeHero';
import { IngredientsList } from './components/IngredientsList';
import { CookingSteps } from './components/CookingSteps';
import { NotesTab } from './components/NotesTab';
import { Toaster } from 'sonner';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Utensils, BookOpen, MessageSquare, Sparkles } from 'lucide-react';

export function App() {
  const [recipe] = useState(sampleRecipe);
  const [servings, setServings] = useState(recipe.defaultServings);

  const handleServingsChange = (newVal: number) => {
    setServings(newVal);
  };

  const handleResetServings = () => {
    setServings(recipe.defaultServings);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 selection:bg-amber-500 selection:text-white font-sans antialiased">
      <Toaster position="bottom-right" richColors />
      <Header title={recipe.title} />

      <RecipeHero recipe={recipe} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Tabs defaultValue="recipe" className="space-y-8">
          <div className="flex justify-center sm:justify-start">
            <TabsList className="bg-stone-200/80 p-1 rounded-2xl border border-stone-300/60">
              <TabsTrigger
                value="recipe"
                className="rounded-xl px-5 py-2.5 text-sm font-medium data-[state=active]:bg-stone-900 data-[state=active]:text-white data-[state=active]:shadow-md transition-all"
              >
                <Utensils className="w-4 h-4 mr-2" /> Recipe & Instructions
              </TabsTrigger>
              <TabsTrigger
                value="notes"
                className="rounded-xl px-5 py-2.5 text-sm font-medium data-[state=active]:bg-stone-900 data-[state=active]:text-white data-[state=active]:shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4 mr-2" /> Cook Notes & Reviews
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="recipe" className="space-y-10 focus-visible:outline-none">
            {/* Main grid layout for Ingredients and Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              
              {/* Left Column: Ingredients Checklist & Servings Stepper */}
              <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
                <IngredientsList
                  ingredients={recipe.ingredients}
                  servings={servings}
                  defaultServings={recipe.defaultServings}
                  onServingsChange={handleServingsChange}
                  onResetServings={handleResetServings}
                />
              </div>

              {/* Right Column: Numbered Steps & Timers */}
              <div className="lg:col-span-7">
                <CookingSteps steps={recipe.steps} />
              </div>

            </div>
          </TabsContent>

          <TabsContent value="notes" className="focus-visible:outline-none max-w-3xl">
            <NotesTab />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="bg-stone-900 text-stone-400 border-t border-stone-800 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold">
              AK
            </div>
            <div>
              <div className="text-sm font-medium text-stone-200">Artisan Kitchen Recipes</div>
              <div className="text-xs text-stone-500">Crafted with precision for passionate home chefs</div>
            </div>
          </div>

          <div className="text-xs text-stone-500">
            &copy; {new Date().getFullYear()} Artisan Kitchen. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
```