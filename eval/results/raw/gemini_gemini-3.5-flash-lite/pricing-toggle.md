```tsx{path=src/types.ts}
export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month when billed yearly
  features: string[];
  popular?: boolean;
  buttonText: string;
  badge?: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP';

export interface CurrencyRate {
  symbol: string;
  rate: number;
}
```

```tsx{path=src/data/pricingData.ts}
import { Plan } from '../types';

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Essential features for side-projects and early testing.',
    monthlyPrice: 15,
    yearlyPrice: 12,
    features: [
      'Up to 3 team members',
      '5GB Secure Cloud Storage',
      'Basic analytics dashboard',
      'Community support',
      'Standard API access',
    ],
    buttonText: 'Start Free Trial',
  },
  {
    id: 'pro',
    name: 'Professional',
    tagline: 'Advanced tools & unmatched performance for growing teams.',
    monthlyPrice: 49,
    yearlyPrice: 39,
    popular: true,
    badge: 'Most Popular',
    features: [
      'Up to 15 team members',
      '100GB High-speed Storage',
      'Advanced real-time analytics',
      'Priority 24/7 email support',
      'Unlimited custom webhooks',
      'Automated daily backups',
      'Custom domain mapping',
    ],
    buttonText: 'Get Started Now',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Custom security, scale and dedicated support for large orgs.',
    monthlyPrice: 129,
    yearlyPrice: 99,
    features: [
      'Unlimited team members',
      '1TB Dedicated Cloud Storage',
      'Custom BI reporting suites',
      'Dedicated Customer Success Manager',
      'SLA 99.99% uptime guarantee',
      'Advanced RBAC & audit logs',
      'Single Sign-On (SSO / SAML)',
    ],
    buttonText: 'Contact Sales',
  },
];

export const faqs = [
  {
    question: 'Can I change my plan later?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time from your billing dashboard. Changes take effect immediately.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards (Visa, MasterCard, American Express), as well as Apple Pay and PayPal for annual plans.'
  },
  {
    question: 'Is there a free trial available?',
    answer: 'All paid plans come with a 14-day free trial. No credit card required to test out Starter and Professional tiers.'
  },
  {
    question: 'Do you offer discounts for non-profits or students?',
    answer: 'Yes! We offer a 30% discount for educational institutions and certified non-profit organizations. Reach out to our support team to apply.'
  }
];
```

```tsx{path=src/components/Header.tsx}
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Currency } from '../types';
import { Sparkles, Shield, Zap } from 'lucide-react';

interface HeaderProps {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  onOpenCheckout: (planName: string, price: string) => void;
}

export function Header({ currency, setCurrency }: HeaderProps) {
  return (
    <header className="w-full border-b border-emerald-900/10 bg-emerald-950/[0.02] backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
            <Zap className="h-5 w-5 fill-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900 font-serif">VeloScale</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              v3.4 Release
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <span className="hover:text-emerald-700 transition-colors cursor-pointer">Product</span>
          <span className="hover:text-emerald-700 transition-colors cursor-pointer">Solutions</span>
          <span className="text-emerald-800 font-semibold cursor-pointer">Pricing</span>
          <span className="hover:text-emerald-700 transition-colors cursor-pointer">Enterprise</span>
          <span className="hover:text-emerald-700 transition-colors cursor-pointer">Docs</span>
        </div>

        <div className="flex items-center gap-3">
          <Select value={currency} onValueChange={(val) => setCurrency(val as Currency)}>
            <SelectTrigger className="w-[84px] h-9 bg-white border-slate-200 text-slate-700 text-xs font-medium">
              <SelectValue placeholder="Currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD ($)</SelectItem>
              <SelectItem value="EUR">EUR (€)</SelectItem>
              <SelectItem value="GBP">GBP (£)</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-slate-700 hover:text-emerald-800">
            Log in
          </Button>

          <Button size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm shadow-emerald-700/20">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/PricingSection.tsx}
import { useState } from 'react';
import { plans, faqs } from '../data/pricingData';
import { Currency, Plan } from '../types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Sparkles, HelpCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface PricingSectionProps {
  currency: Currency;
  onSelectPlan: (plan: Plan, isYearly: boolean) => void;
}

const currencySymbols: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const currencyMultipliers: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

export function PricingSection({ currency, onSelectPlan }: PricingSectionProps) {
  const [isYearly, setIsYearly] = useState(true);
  const symbol = currencySymbols[currency];
  const multiplier = currencyMultipliers[currency];

  const formatPrice = (price: number) => {
    return Math.round(price * multiplier);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Heading area */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Simple, transparent pricing</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-serif">
          Invest in your team's growth with plans that scale
        </h1>
        <p className="text-lg text-slate-600">
          No hidden fees, no complicated metering. Choose the perfect tier for your workflow and upgrade or downgrade anytime.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div className="pt-6 flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${!isYearly ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>
            Monthly billing
          </span>
          <button
            type="button"
            onClick={() => setIsYearly(!isYearly)}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              isYearly ? 'bg-emerald-700' : 'bg-slate-300'
            }`}
            role="switch"
            aria-checked={isYearly}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                isYearly ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${isYearly ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>
              Annual billing
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 animate-pulse">
              Save 20%
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
        {plans.map((plan) => {
          const rawPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
          const displayPrice = formatPrice(rawPrice);

          return (
            <Card
              key={plan.id}
              className={`relative flex flex-col justify-between transition-all duration-300 rounded-2xl ${
                plan.popular
                  ? 'border-2 border-emerald-600 shadow-xl shadow-emerald-950/10 bg-gradient-to-b from-white via-emerald-50/20 to-emerald-50/40 lg:-translate-y-3'
                  : 'border border-slate-200/80 shadow-md hover:shadow-lg bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1 text-xs font-bold tracking-wide uppercase shadow-sm">
                    {plan.badge || 'Most Popular'}
                  </Badge>
                </div>
              )}

              <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <CardTitle className="text-2xl font-bold font-serif text-slate-900">
                      {plan.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 mt-2 min-h-[40px]">
                      {plan.tagline}
                    </CardDescription>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-serif">
                    {symbol}{displayPrice}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    / month {isYearly && <span className="text-xs text-emerald-700 font-semibold block sm:inline">billed annually</span>}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="p-8 pt-4 flex-1">
                <div className="h-px w-full bg-slate-100 my-4" />
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  What's included
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-0.5 h-4 w-4 rounded-full flex items-center justify-center shrink-0 ${
                        plan.popular ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="p-8 pt-0">
                <Button
                  onClick={() => onSelectPlan(plan, isYearly)}
                  className={`w-full py-6 font-semibold rounded-xl transition-all shadow-sm ${
                    plan.popular
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-700/20'
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/10'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-8 sm:p-10 mb-20 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
            <ShieldCheck className="h-7 w-7 text-emerald-300" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif mb-1">14-Day Money-Back Guarantee</h3>
            <p className="text-emerald-100/80 text-sm max-w-xl">
              Not completely satisfied with VeloScale? Cancel within your first 14 days and receive a full, no-questions-asked refund instantly.
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <Button variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10">
            Talk to Sales
          </Button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-serif text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 mt-2">
            Have questions about billing or features? We're here to help.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-slate-200/80 rounded-xl px-6 bg-white shadow-sm data-[state=open]:border-emerald-600 transition-colors"
            >
              <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-emerald-700 py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-4 text-sm leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/CheckoutModal.tsx}
import { useState } from 'react';
import { Plan, Currency } from '../types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Check, Lock, ShieldCheck, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

interface CheckoutModalProps {
  plan: Plan | null;
  isYearly: boolean;
  currency: Currency;
  isOpen: boolean;
  onClose: () => void;
}

const currencySymbols: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const currencyMultipliers: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

export function CheckoutModal({ plan, isYearly, currency, isOpen, onClose }: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (!plan) return null;

  const symbol = currencySymbols[currency];
  const multiplier = currencyMultipliers[currency];
  const rawPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const displayPrice = Math.round(rawPrice * multiplier);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Welcome to VeloScale ${plan.name}!`, {
        description: `Confirmation sent to ${email || 'your email'}.`,
      });
      onClose();
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl p-6 shadow-2xl border-slate-200">
        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <Lock className="h-3.5 w-3.5" /> Secure Checkout
          </div>
          <DialogTitle className="text-xl font-bold font-serif text-slate-900">
            Subscribe to {plan.name}
          </DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            {plan.tagline}
          </DialogDescription>
        </DialogHeader>

        <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 text-sm">{plan.name} Plan ({isYearly ? 'Annual' : 'Monthly'})</p>
            <p className="text-xs text-slate-500 mt-0.5">14-day free trial included</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-extrabold font-serif text-slate-900">
              {symbol}{displayPrice}
            </span>
            <span className="text-xs text-slate-500 block">/ month</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-semibold text-slate-700 uppercase">Full Name</Label>
            <Input
              id="name"
              placeholder="Jane Doe"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold text-slate-700 uppercase">Work Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-semibold text-slate-700 uppercase">Card Information</Label>
            <div className="relative">
              <Input
                placeholder="4242 •••• •••• 4242"
                required
                className="h-10 rounded-xl pl-10"
              />
              <CreditCard className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl shadow-md shadow-emerald-700/20"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Processing...
                </span>
              ) : (
                `Start Free Trial (${symbol}${displayPrice}/mo)`
              )}
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Encrypted and secured by Stripe. Cancel anytime.</span>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/Footer.tsx}
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <span className="text-lg font-bold text-white font-serif">VeloScale</span>
          </div>
          <p className="text-sm text-slate-400 max-w-sm">
            Empowering modern engineering teams with high-speed scalable cloud infrastructure and advanced analytics.
          </p>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} VeloScale Inc. All rights reserved.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white uppercase tracking-wider">Product</p>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition-colors cursor-pointer">Features</li>
            <li className="hover:text-white transition-colors cursor-pointer">Security</li>
            <li className="hover:text-white transition-colors cursor-pointer">Team Sync</li>
            <li className="hover:text-white transition-colors cursor-pointer">Changelog</li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white uppercase tracking-wider">Resources</p>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition-colors cursor-pointer">Documentation</li>
            <li className="hover:text-white transition-colors cursor-pointer">API Reference</li>
            <li className="hover:text-white transition-colors cursor-pointer">Guides</li>
            <li className="hover:text-white transition-colors cursor-pointer">Status</li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white uppercase tracking-wider">Company</p>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
            <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
            <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { Currency, Plan } from './types';
import { Header } from './components/Header';
import { PricingSection } from './components/PricingSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isYearly, setIsYearly] = useState(true);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleSelectPlan = (plan: Plan, yearly: boolean) => {
    setSelectedPlan(plan);
    setIsYearly(yearly);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-emerald-50/10 to-white text-slate-900 flex flex-col font-sans antialiased selection:bg-emerald-600 selection:text-white">
      <Header
        currency={currency}
        setCurrency={setCurrency}
        onOpenCheckout={() => {}}
      />

      <main className="flex-1">
        <PricingSection
          currency={currency}
          onSelectPlan={handleSelectPlan}
        />
      </main>

      <Footer />

      <CheckoutModal
        plan={selectedPlan}
        isYearly={isYearly}
        currency={currency}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <Toaster position="bottom-right" richColors />
    </div>
  );
}
```