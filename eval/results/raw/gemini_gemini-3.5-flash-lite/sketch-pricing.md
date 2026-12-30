```tsx{path=src/types.ts}
export type BillingCycle = 'monthly' | 'yearly';

export interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month when billed yearly
  popular?: boolean;
  features: string[];
  buttonText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
```

```tsx{path=src/data/pricingData.ts}
import { Plan, FAQItem } from '../types';

export const PRICING_PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Great for getting started and exploring core features.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Up to 3 active projects',
      'Basic analytics & reporting',
      'Community forum support',
      '1GB secure cloud storage',
    ],
    buttonText: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Perfect for professionals and growing independent creators.',
    monthlyPrice: 12,
    yearlyPrice: 9,
    popular: true,
    features: [
      'Unlimited active projects',
      'Advanced real-time analytics',
      'Priority 24/7 email support',
      '100GB secure cloud storage',
      'Custom domain integration',
    ],
    buttonText: 'Choose Pro',
  },
  {
    id: 'team',
    name: 'Team',
    description: 'Designed for collaborative teams needing robust tools & control.',
    monthlyPrice: 40,
    yearlyPrice: 32,
    features: [
      'Everything in Pro included',
      'Unlimited team member seats',
      'Advanced role-based permissions',
      'Dedicated account manager',
      '99.9% Uptime SLA guarantee',
    ],
    buttonText: 'Choose Team',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Can I change my plan later?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time from your account settings page.',
  },
  {
    question: 'What is the difference between monthly and yearly billing?',
    answer: 'Yearly billing offers a 25% discount compared to paying month-to-month, billed as a single annual payment.',
  },
  {
    question: 'Do you offer a free trial for paid plans?',
    answer: 'Yes! Both Pro and Team plans come with a 14-day free trial. No credit card required to start.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay.',
  },
];
```

```tsx{path=src/components/Header.tsx}
import React from 'react';
import { BillingCycle } from '../types';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  billingCycle: BillingCycle;
  onToggleBilling: (cycle: BillingCycle) => void;
}

export const Header: React.FC<HeaderProps> = ({ billingCycle, onToggleBilling }) => {
  return (
    <header className="text-center py-12 px-4 max-w-3xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold uppercase tracking-wider mb-6 border border-blue-100">
        <Sparkles className="w-3.5 h-3.5" />
        Transparent Pricing
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-[#1F2937] tracking-tight mb-4">
        Simple pricing for everyone
      </h1>
      
      <p className="text-[#6B7280] text-lg mb-10 max-w-xl mx-auto">
        Choose the plan that fits your workflow. Upgrade or downgrade at any time with zero hassle.
      </p>

      {/* Billing Toggle */}
      <div className="inline-flex items-center p-1.5 bg-[#F9FAFB] rounded-full border border-[#E5E7EB] shadow-sm">
        <button
          onClick={() => onToggleBilling('monthly')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
            billingCycle === 'monthly'
              ? 'bg-[#2563EB] text-white shadow-md'
              : 'text-[#6B7280] hover:text-[#1F2937]'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => onToggleBilling('yearly')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
            billingCycle === 'yearly'
              ? 'bg-[#2563EB] text-white shadow-md'
              : 'text-[#6B7280] hover:text-[#1F2937]'
          }`}
        >
          Yearly
          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
            billingCycle === 'yearly' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
          }`}>
            Save 25%
          </span>
        </button>
      </div>

      <div className="flex items-center justify-center gap-6 mt-8 text-xs text-[#6B7280]">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> 14-day free trial
        </span>
        <span>•</span>
        <span>No credit card required</span>
        <span>•</span>
        <span>Cancel anytime</span>
      </div>
    </header>
  );
};
```

```tsx{path=src/components/PricingCard.tsx}
import React from 'react';
import { Plan, BillingCycle } from '../types';
import { Button } from '@/components/ui/button';
import { Check, Sparkles } from 'lucide-react';

interface PricingCardProps {
  plan: Plan;
  billingCycle: BillingCycle;
  onSelectPlan: (plan: Plan) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  plan,
  billingCycle,
  onSelectPlan,
}) => {
  const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <div className="relative flex flex-col h-full">
      {/* Most Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2563EB] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            Most Popular
          </div>
        </div>
      )}

      <div 
        className={`flex flex-col h-full p-8 rounded-2xl bg-[#F9FAFB] border transition-all duration-200 ${
          plan.popular 
            ? 'border-[#2563EB] shadow-lg ring-2 ring-[#2563EB]/20 bg-white' 
            : 'border-[#E5E7EB] hover:border-gray-300 hover:shadow-md'
        }`}
      >
        <div className="mb-6">
          <h3 className="text-xl font-bold text-[#1F2937] mb-2">{plan.name}</h3>
          <p className="text-sm text-[#6B7280] min-h-[40px]">{plan.description}</p>
        </div>

        <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl md:text-5xl font-black text-[#1F2937]">
              ${price}
            </span>
            <span className="text-sm font-medium text-[#6B7280]">
              /mo {billingCycle === 'yearly' && price > 0 && <span className="text-xs text-emerald-600 block">billed annually</span>}
            </span>
          </div>
        </div>

        <div className="flex-1 mb-8">
          <p className="text-xs font-bold text-[#1F2937] uppercase tracking-wider mb-4">
            What&apos;s included
          </p>
          <ul className="space-y-3.5">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#1F2937]">
                <div className="mt-0.5 rounded-full p-0.5 bg-blue-100 text-[#2563EB] shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          onClick={() => onSelectPlan(plan)}
          className={`w-full py-6 font-semibold rounded-xl transition-all duration-200 ${
            plan.popular
              ? 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-md shadow-blue-500/25'
              : 'bg-white hover:bg-gray-100 text-[#1F2937] border border-[#E5E7EB]'
          }`}
        >
          {plan.buttonText}
        </Button>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/CheckoutModal.tsx}
import React, { useState } from 'react';
import { Plan, BillingCycle } from '../types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Lock, Shield } from 'lucide-react';

interface CheckoutModalProps {
  plan: Plan | null;
  billingCycle: BillingCycle;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (planName: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  plan,
  billingCycle,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!plan) return null;

  const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(plan.name);
      onClose();
    }, 1200);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl p-6 border-[#E5E7EB]">
        <DialogHeader>
          <div className="w-12 h-12 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center mb-2 mx-auto sm:mx-0">
            <Shield className="w-6 h-6" />
          </div>
          <DialogTitle className="text-xl font-bold text-[#1F2937]">
            Subscribe to {plan.name} Plan
          </DialogTitle>
          <DialogDescription className="text-[#6B7280] text-sm">
            You are choosing the <span className="font-semibold text-[#1F2937]">{plan.name}</span> plan billed {billingCycle}.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-[#F9FAFB] p-4 rounded-xl my-4 border border-[#E5E7EB] flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-[#1F2937]">{plan.name} Subscription</div>
            <div className="text-xs text-[#6B7280]">Billed {billingCycle}</div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-[#1F2937]">${price}</span>
            <span className="text-xs text-[#6B7280]">/mo</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold text-[#1F2937] uppercase tracking-wider">
              Full Name
            </Label>
            <Input
              id="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl border-[#E5E7EB] focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold text-[#1F2937] uppercase tracking-wider">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl border-[#E5E7EB] focus:ring-[#2563EB]"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-6 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                'Processing...'
              ) : (
                <>
                  <Lock className="w-4 h-4" /> Confirm & Start Trial
                </>
              )}
            </Button>
          </div>
          
          <p className="text-center text-xs text-[#6B7280] pt-1">
            Secure 256-bit SSL encryption. Cancel anytime with 1 click.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};
```

```tsx{path=src/components/FAQSection.tsx}
import React from 'react';
import { FAQ_ITEMS } from '../data/pricingData';
import { HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto my-20 px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-[#1F2937] text-xs font-semibold uppercase tracking-wider rounded-full mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          Got Questions?
        </div>
        <h2 className="text-3xl font-extrabold text-[#1F2937] tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-[#6B7280] text-sm mt-2">
          Everything you need to know about the product and billing.
        </p>
      </div>

      <div className="grid gap-4">
        {FAQ_ITEMS.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] transition-all hover:border-gray-300"
          >
            <h3 className="text-base font-bold text-[#1F2937] mb-2">{item.question}</h3>
            <p className="text-sm text-[#6B7280] leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { BillingCycle, Plan } from './types';
import { PRICING_PLANS } from './data/pricingData';
import { Header } from './components/Header';
import { PricingCard } from './components/PricingCard';
import { CheckoutModal } from './components/CheckoutModal';
import { FAQSection } from './components/FAQSection';
import { Toaster, toast } from 'sonner';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggleBilling = (cycle: BillingCycle) => {
    setBillingCycle(cycle);
  };

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleSuccess = (planName: string) => {
    toast.success(`Successfully subscribed to the ${planName} plan!`, {
      description: 'Check your email for login credentials & next steps.',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#1F2937] font-sans antialiased selection:bg-blue-100 selection:text-[#2563EB]">
      <Toaster position="top-center" richColors />

      <main className="pb-24">
        <Header billingCycle={billingCycle} onToggleBilling={handleToggleBilling} />

        {/* Pricing Cards Grid */}
        <div className="max-w-6xl mx-auto px-4 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                billingCycle={billingCycle}
                onSelectPlan={handleSelectPlan}
              />
            ))}
          </div>
        </div>

        <FAQSection />
      </main>

      <CheckoutModal
        plan={selectedPlan}
        billingCycle={billingCycle}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
```