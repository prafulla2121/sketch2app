tsx{path=src/App.tsx}
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Copy, RefreshCw, ShieldCheck, ShieldAlert, Shield } from "lucide-react";
import { toast, Toaster } from "sonner";
import { cn } from "@/lib/utils";

export default function App() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);

  const generatePassword = useCallback(() => {
    const charset = {
      lower: 'abcdefghijklmnopqrstuvwxyz',
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    };

    let chars = charset.lower;
    if (options.uppercase) chars += charset.upper;
    if (options.numbers) chars += charset.numbers;
    if (options.symbols) chars += charset.symbols;

    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);

    // Simple strength logic
    let s = 0;
    if (length > 8) s++;
    if (length > 12) s++;
    if (options.uppercase) s++;
    if (options.numbers) s++;
    if (options.symbols) s++;
    setStrength(Math.min(s, 4));
  }, [length, options]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied to clipboard!");
  };

  const getStrengthColor = (s: number) => {
    if (s <= 1) return "bg-rose-500";
    if (s <= 2) return "bg-amber-500";
    if (s <= 3) return "bg-lime-500";
    return "bg-emerald-500";
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-900">
      <Toaster position="top-center" />
      <Card className="w-full max-w-md shadow-xl border-slate-200 rounded-2xl overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <h1 className="text-2xl font-bold tracking-tight">KeyForge</h1>
          <p className="text-indigo-100 text-sm opacity-90">Secure password generator</p>
        </div>
        
        <CardContent className="p-6 space-y-8">
          <div className="relative group">
            <div className="bg-slate-100 p-4 rounded-xl font-mono text-lg break-all border border-slate-200 min-h-[3.5rem] flex items-center justify-between gap-4">
              {password}
              <Button variant="ghost" size="icon" onClick={copyToClipboard} className="shrink-0 hover:bg-white">
                <Copy className="size-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-sm font-medium">Length: {length}</Label>
              <Button variant="outline" size="sm" onClick={generatePassword} className="gap-2">
                <RefreshCw className="size-3" /> Regenerate
              </Button>
            </div>
            <Slider 
              value={[length]} 
              onValueChange={(v) => setLength(v[0])} 
              min={6} 
              max={32} 
              step={1} 
              className="py-2"
            />
          </div>

          <div className="space-y-4">
            {[
              { id: 'uppercase', label: 'Include Uppercase' },
              { id: 'numbers', label: 'Include Numbers' },
              { id: 'symbols', label: 'Include Symbols' },
            ].map((opt) => (
              <div key={opt.id} className="flex items-center justify-between">
                <Label htmlFor={opt.id} className="cursor-pointer">{opt.label}</Label>
                <Switch 
                  id={opt.id}
                  checked={options[opt.id as keyof typeof options]}
                  onCheckedChange={(checked) => setOptions(prev => ({ ...prev, [opt.id]: checked }))}
                />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              <span>Strength</span>
              <span>{['Weak', 'Fair', 'Good', 'Strong', 'Excellent'][strength]}</span>
            </div>
            <div className="h-2 flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex-1 rounded-full transition-colors duration-300",
                    i < strength ? getStrengthColor(strength) : "bg-slate-200"
                  )}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
tsx{path=src/components/ui/slider.tsx}
import * as React from "react"
import * as SliderPrimitive from "@base-ui/react/slider"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-slate-200">
      <SliderPrimitive.Range className="absolute h-full bg-indigo-600" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-indigo-600 bg-white ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
tsx{path=src/components/ui/switch.tsx}
import * as React from "react"
import * as SwitchPrimitives from "@base-ui/react/switch"
import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-indigo-600 data-[state=unchecked]:bg-slate-200",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }