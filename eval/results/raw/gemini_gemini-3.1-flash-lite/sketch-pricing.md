tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type BillingCycle = 'monthly' | 'yearly';

const plans = [
  {
    name: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: ['Basic analytics', '5 projects', 'Community support', '1GB storage', 'Standard speed'],
  },
  {
    name: 'Pro',
    monthlyPrice: 12,
    yearlyPrice: 120,
    features: ['Advanced analytics', 'Unlimited projects', 'Priority support', '50GB storage', 'High-speed access', 'Custom domains'],
    popular: true,
  },
  {
    name: 'Team',
    monthlyPrice: 40,
    yearlyPrice: 400,
    features: ['Everything in Pro', 'Team collaboration', 'SSO authentication', 'Audit logs', 'Dedicated manager'],
  },
];

export default function App() {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Simple pricing</h1>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm font-medium", billing === 'monthly' ? 'text-indigo-600' : 'text-slate-500')}>Monthly</span>
            <button
              onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-7 bg-slate-200 rounded-full p-1 transition-colors duration-300 relative"
            >
              <div className={cn("w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300", billing === 'yearly' ? 'translate-x-7' : 'translate-x-0')} />
            </button>
            <span className={cn("text-sm font-medium", billing === 'yearly' ? 'text-indigo-600' : 'text-slate-500')}>Yearly (Save 20%)</span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={cn(
                "relative flex flex-col border-slate-200 shadow-sm transition-all hover:shadow-md",
                plan.popular ? "border-indigo-500 shadow-indigo-100 scale-105 z-10" : "bg-white"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl text-slate-900">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">
                    ${billing === 'monthly' ? plan.monthlyPrice : Math.floor(plan.yearlyPrice / 12)}
                  </span>
                  <span className="text-slate-500 text-sm font-medium">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-slate-600 text-sm">
                    <Check className="w-4 h-4 text-indigo-500 shrink-0" />
                    {feature}
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button 
                  className={cn("w-full py-6 text-base", plan.popular ? "bg-indigo-600 hover:bg-indigo-700" : "bg-slate-900 hover:bg-slate-800")}
                >
                  Choose {plan.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
