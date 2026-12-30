tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Minus, Plus, Utensils, Clock, Users } from "lucide-react";

const INITIAL_SERVINGS = 4;
const BASE_INGREDIENTS = [
  { name: "All-purpose flour", amount: 250, unit: "g" },
  { name: "Large eggs", amount: 2, unit: "" },
  { name: "Whole milk", amount: 500, unit: "ml" },
  { name: "Unsalted butter (melted)", amount: 30, unit: "g" },
  { name: "Pinch of salt", amount: 1, unit: "tsp" },
];

const STEPS = [
  "Whisk the flour and salt together in a large mixing bowl.",
  "Create a well in the center and crack in the eggs.",
  "Gradually pour in the milk while whisking constantly to avoid lumps.",
  "Stir in the melted butter and let the batter rest for 20 minutes.",
  "Heat a non-stick pan over medium heat and cook thin crepes until golden brown."
];

export default function RecipePage() {
  const [servings, setServings] = useState(INITIAL_SERVINGS);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const scale = servings / INITIAL_SERVINGS;

  const toggleItem = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="min-h-screen bg-stone-50 p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold text-stone-900 tracking-tight">Classic French Crepes</h1>
          <p className="text-stone-600">A delicate, versatile batter perfect for sweet or savory fillings.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="col-span-1 shadow-sm border-stone-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-700" /> Servings
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setServings(Math.max(1, servings - 1))}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-2xl font-bold w-12 text-center">{servings}</span>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setServings(servings + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="col-span-1 md:col-span-2 shadow-sm border-stone-200 bg-amber-50/50">
            <CardContent className="pt-6 flex gap-8">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-700" />
                <div>
                  <p className="text-xs uppercase font-bold text-stone-500">Prep time</p>
                  <p className="font-medium">10 mins</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-amber-700" />
                <div>
                  <p className="text-xs uppercase font-bold text-stone-500">Cook time</p>
                  <p className="font-medium">15 mins</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-sm border-stone-200">
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {BASE_INGREDIENTS.map((ing, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <Checkbox 
                    id={`ing-${i}`} 
                    checked={!!checkedItems[i]}
                    onCheckedChange={() => toggleItem(i)}
                  />
                  <label 
                    htmlFor={`ing-${i}`}
                    className={`text-sm ${checkedItems[i] ? 'line-through text-stone-400' : 'text-stone-700'}`}
                  >
                    {(ing.amount * scale).toFixed(1).replace(/\.0$/, '')} {ing.unit} {ing.name}
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-sm border-stone-200">
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {STEPS.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-stone-700 leading-relaxed pt-1">{step}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
tsx{path=src/components/ui/checkbox.tsx}
import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-stone-300 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-amber-600 data-[state=checked]:text-white",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
tsx{path=src/components/ui/card.tsx}
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-2xl border border-stone-200 bg-white text-stone-950 shadow-sm", className)} {...props} />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
))
CardTitle.displayName = "CardTitle"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

export { Card, CardHeader, CardTitle, CardContent }
tsx{path=src/components/ui/button.tsx}
import * as React from "react"
import { cn } from "@/lib/utils"

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'outline' | 'default' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-amber-600 text-white hover:bg-amber-700",
      outline: "border border-stone-200 bg-white hover:bg-stone-100 text-stone-900"
    }
    return (
      <button
        ref={ref}
        className={cn("inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50", variants[variant], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }