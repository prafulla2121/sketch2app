```tsx{path=src/types.ts}
export type BillingFrequency = 'monthly' | 'yearly';

export interface Plan {
  id: string;
  name: string;
  badge?: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month when billed annually
  description: string;
  features: string[];
  isPopular?: boolean;
}
```

```tsx{path=src/data/plans.ts}
import { Plan } from '../types';

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Essential features for personal use and exploring our tools.',
    features: [
      'Up to 3 active projects',
      'Basic analytics dashboard',
      'Community support forum',
      'Standard export speed',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most Popular',
    monthlyPrice: 12,
    yearlyPrice: 10,
    description: 'Advanced capabilities for professionals and growing creators.',
    features: [
      'Unlimited active projects',
      'Advanced real-time analytics',
      'Priority 24/7 email support',
      'High-speed cloud exports & assets',
    ],
    isPopular: true,
  },
  {
    id: 'team',
    name: 'Team',
    monthlyPrice: 40,
    yearlyPrice: 32,
    description: 'Collaborative workspaces and robust security for organizations.',
    features: [
      'Everything in Pro included',
      'Shared team workspace & roles',
      'Dedicated account manager',
      'Custom integrations & API access',
    ],
  },
];
```

```tsx{path=src/components/PricingHeader.tsx}
import React from 'react';
import { BillingFrequency } from '../types';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface PricingHeaderProps {
  frequency: BillingFrequency;
  setFrequency: (freq: BillingFrequency) => void;
}

export const PricingHeader: React.FC<PricingHeaderProps> = ({ frequency, setFrequency }) => {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-4 border border-blue-100">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Flexible Plans for Everyone</span>
      </div>
      
      <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight mb-4">
        Simple pricing
      </h1>
      
      <p className="text-neutral-600 text-lg mb-8 max-w-lg mx-auto">
        Choose the ideal plan that scales with your needs. No hidden fees, cancel anytime.
      </p>

      {/* Billing frequency toggle */}
      <div className="inline-flex items-center bg-neutral-100 p-1.5 rounded-full border border-neutral-200 shadow-inner">
        <button
          onClick={() => setFrequency('monthly')}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            frequency === 'monthly'
              ? 'bg-white text-neutral-900 shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setFrequency('yearly')}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
            frequency === 'yearly'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <span>Yearly</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
            frequency === 'yearly' ? 'bg-blue-500 text-white' : 'bg-emerald-100 text-emerald-700'
          }`}>
            Save 20%
          </span>
        </button>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/PricingCard.tsx}
import React from 'react';
import { Plan, BillingFrequency } from '../types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';

interface PricingCardProps {
  plan: Plan;
  frequency: BillingFrequency;
  onSelectPlan: (plan: Plan) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ plan, frequency, onSelectPlan }) => {
  const price = frequency === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const isPopular = plan.isPopular;

  return (
    <div className="relative flex flex-col h-full">
      {/* Most Popular badge above card if featured */}
      {isPopular && (
        <div className="absolute -top-3.5 left-0 right-0 flex justify-center z-10">
          <span className="bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
            Most Popular
          </span>
        </div>
      )}

      <Card
        className={`flex flex-col h-full transition-all duration-300 bg-white ${
          isPopular
            ? 'border-2 border-blue-600 shadow-xl ring-4 ring-blue-50'
            : 'border border-neutral-200 shadow-sm hover:shadow-md'
        } rounded-2xl overflow-hidden`}
      >
        <CardHeader className="p-6 sm:p-8 pb-4">
          <div className="flex justify-between items-center mb-2">
            <CardTitle className="text-xl font-bold text-neutral-900">{plan.name}</CardTitle>
          </div>
          <CardDescription className="text-neutral-500 text-sm min-h-10">
            {plan.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 pt-0 flex-1 flex flex-col justify-between">
          <div className="mb-6 pt-4 border-t border-neutral-100">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl sm:text-5xl font-black text-neutral-900 tracking-tight">
                ${price}
              </span>
              <span className="text-neutral-500 font-medium text-sm">
                /mo {frequency === 'yearly' && price > 0 && <span className="text-xs text-blue-600 block">billed annually</span>}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">Included features</p>
            <ul className="space-y-3">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-neutral-700">
                  <div className={`mt-0.5 rounded-full p-0.5 shrink-0 ${isPopular ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-700'}`}>
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter className="p-6 sm:p-8 pt-0">
          <Button
            onClick={() => onSelectPlan(plan)}
            className={`w-full py-6 font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
              isPopular
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200'
                : 'bg-neutral-900 hover:bg-neutral-800 text-white'
            }`}
          >
            <span>Choose</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
```

```tsx{path=src/components/CheckoutModal.tsx}
import React, { useState } from 'react';
import { Plan, BillingFrequency } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle2, ShieldCheck, Lock } from 'lucide-react';

interface CheckoutModalProps {
  plan: Plan | null;
  frequency: BillingFrequency;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (planName: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  plan,
  frequency,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (!plan) return null;

  const price = frequency === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess(plan.name);
      onClose();
    }, 1200);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-neutral-100">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            <Lock className="w-3.5 h-3.5" /> Secure Checkout
          </div>
          <DialogTitle className="text-2xl font-bold text-neutral-900">
            Subscribe to {plan.name}
          </DialogTitle>
          <DialogDescription className="text-neutral-500 text-sm">
            You are signing up for the <span className="font-semibold text-neutral-800">{plan.name} plan</span> ({frequency} billing).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-4">
          <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-neutral-500 font-medium">Total due today</p>
              <p className="text-xl font-black text-neutral-900">${price} <span className="text-xs text-neutral-500 font-normal">/ {frequency === 'yearly' ? 'month (billed yearly)' : 'month'}</span></p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-semibold">
                {frequency.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Full Name</Label>
            <Input
              id="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl border-neutral-200 focus-visible:ring-blue-600"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl border-neutral-200 focus-visible:ring-blue-600"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-6 font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm Subscription</span>
                </>
              )}
            </Button>
          </div>
        </form>

        <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-400 mt-2">
          <span>🔒 256-bit SSL Encrypted • Cancel anytime with one click</span>
        </div>
      </DialogContent>
    </Dialog>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { BillingFrequency, Plan } from './types';
import { PLANS } from './data/plans';
import { PricingHeader } from './components/PricingHeader';
import { PricingCard } from './components/PricingCard';
import { CheckoutModal } from './components/CheckoutModal';
import { Toaster, toast } from 'sonner';
import { CheckCircle2, HelpCircle } from 'lucide-react';

export default function App() {
  const [frequency, setFrequency] = useState<BillingFrequency>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setIsCheckoutOpen(true);
  };

  const handleSuccess = (planName: string) => {
    toast.success(`Successfully subscribed to the ${planName} plan! 🎉`, {
      description: 'Check your email for login credentials and getting started guide.',
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 flex flex-col justify-between font-sans selection:bg-blue-100 selection:text-blue-900">
      <Toaster position="top-center" richColors />

      {/* Navigation Header */}
      <header className="w-full border-b border-neutral-100 py-4 px-6 sm:px-12 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-200">
            S
          </div>
          <span className="font-extrabold text-lg text-neutral-900 tracking-tight">SaaSify</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-neutral-500 font-medium hidden sm:inline">Have questions?</span>
          <button 
            onClick={() => toast('Support chat is currently offline. Email us at support@saasify.co', { icon: '💡' })}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors"
          >
            Contact Sales
          </button>
        </div>
      </header>

      {/* Main Pricing Section */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 sm:py-16">
        <PricingHeader frequency={frequency} setFrequency={setFrequency} />

        {/* Pricing Cards Container - 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8 items-stretch pt-4">
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              frequency={frequency}
              onSelectPlan={handleSelectPlan}
            />
          ))}
        </div>

        {/* FAQ or reassurance section */}
        <div className="mt-20 border-t border-neutral-100 pt-12 text-center">
          <h3 className="text-lg font-bold text-neutral-900 mb-2">Frequently Asked Questions</h3>
          <p className="text-sm text-neutral-500 max-w-md mx-auto mb-6">
            Got questions about our plans or billing? We are here to help.
          </p>
          <div className="inline-flex gap-4 text-xs font-medium text-neutral-600">
            <span className="flex items-center gap-1">✅ 14-day money-back guarantee</span>
            <span className="flex items-center gap-1">✅ No credit card required for Free</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-neutral-100 py-8 px-6 text-center text-neutral-400 text-xs bg-neutral-50/50">
        <p>© {new Date().getFullYear()} SaaSify Inc. All rights reserved. Crafted with care for modern teams.</p>
      </footer>

      {/* Checkout Modal */}
      <CheckoutModal
        plan={selectedPlan}
        frequency={frequency}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
```