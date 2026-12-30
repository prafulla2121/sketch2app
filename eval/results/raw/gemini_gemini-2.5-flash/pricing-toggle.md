```tsx{path=src/types.ts}
export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number; // Price per month when billed yearly
  popular?: boolean;
  features: string[];
  ctaText: string;
  badge?: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  symbol: string;
  rate: number; // multiplier relative to USD
}
```

```tsx{path=src/data/pricingData.ts}
import { Plan, Currency, CurrencyConfig } from '../types';

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
};

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Essential tools for individuals and side-projects just getting started.',
    monthlyPrice: 15,
    yearlyPrice: 12,
    features: [
      'Up to 3 team members',
      'Basic analytics dashboard',
      '5GB secure cloud storage',
      'Standard email support',
      'Community forum access',
    ],
    ctaText: 'Start Free Trial',
  },
  {
    id: 'pro',
    name: 'Professional',
    tagline: 'Powerful features for growing teams scaling their workflow.',
    monthlyPrice: 49,
    yearlyPrice: 39,
    popular: true,
    badge: 'Most Popular',
    features: [
      'Up to 15 team members',
      'Advanced real-time analytics',
      '100GB secure cloud storage',
      'Priority 24/7 support',
      'Custom webhook integrations',
      'Automated weekly reports',
      'Role-based access control',
    ],
    ctaText: 'Get Started with Pro',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Maximum security, custom limits, and dedicated support for organizations.',
    monthlyPrice: 129,
    yearlyPrice: 99,
    badge: 'Best Value',
    features: [
      'Unlimited team members',
      'Enterprise-grade analytics & BI',
      '10TB secure cloud storage',
      'Dedicated account manager',
      'Custom SLA & 99.99% uptime',
      'Advanced audit logs & SAML SSO',
      'Custom contract & invoicing',
    ],
    ctaText: 'Contact Sales',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Can I change my plan later?',
    answer: 'Yes! You can upgrade, downgrade, or cancel your subscription at any time from your billing dashboard. Changes will take effect immediately or at the next billing cycle.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards (Visa, MasterCard, American Express, Discover), as well as Apple Pay, Google Pay, and PayPal for annual billing.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'All paid plans come with a 14-day free trial. No credit card required to start exploring the features.',
  },
  {
    question: 'What happens when my team exceeds storage limits?',
    answer: 'We will notify you well in advance. You can easily upgrade your plan or purchase additional storage add-ons starting at $5/month per 50GB.',
  },
];

export const TESTIMONIALS = [
  {
    quote: "Switching to the Professional plan saved our engineering team at least 12 hours a week in reporting overhead. Absolute game changer.",
    author: "Elena Rostova",
    role: "VP of Product, ApexFlow",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
  },
  {
    quote: "The enterprise security features allowed us to pass our SOC2 compliance audit in record time. Worth every single penny.",
    author: "Marcus Chen",
    role: "CTO, Vanguard Tech",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
  },
];
```

```tsx{path=src/components/Header.tsx}
import { Sparkles, ShieldCheck, Zap, Headphones } from 'lucide-react';

export function Header() {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-4 border border-emerald-200/60 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
        <span>Simple, transparent pricing</span>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 font-sans mb-4">
        Invest in your team's success with plans that scale
      </h1>
      
      <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
        No hidden fees or surprise overages. Choose the right tier for your workflow and switch or cancel anytime.
      </p>

      {/* Trust Badges Bar */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-500 font-medium pt-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>14-day free trial</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-emerald-600" />
          <span>Instant account activation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Headphones className="w-4 h-4 text-emerald-600" />
          <span>Cancel anytime online</span>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/PricingControls.tsx}
import { Currency } from '../types';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface PricingControlsProps {
  isYearly: boolean;
  setIsYearly: (val: boolean) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
}

export function PricingControls({
  isYearly,
  setIsYearly,
  currency,
  setCurrency,
}: PricingControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 bg-white p-3 rounded-2xl shadow-xs border border-slate-200/80 max-w-lg mx-auto">
      {/* Monthly / Yearly Toggle */}
      <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
        <button
          onClick={() => setIsYearly(false)}
          className={`flex-1 sm:flex-initial px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
            !isYearly
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setIsYearly(true)}
          className={`flex-1 sm:flex-initial px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 ${
            isYearly
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Yearly</span>
          <Badge className={`text-[10px] px-1.5 py-0 border-0 ${isYearly ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
            Save 20%
          </Badge>
        </button>
      </div>

      {/* Currency Switcher */}
      <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-2">
        <span className="text-xs font-medium text-slate-500">Currency:</span>
        <Select value={currency} onValueChange={(val) => setCurrency(val as Currency)}>
          <SelectTrigger className="w-24 h-9 bg-slate-50 border-slate-200 text-sm font-medium">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="USD">USD ($)</SelectItem>
            <SelectItem value="EUR">EUR (€)</SelectItem>
            <SelectItem value="GBP">GBP (£)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/PricingCard.tsx}
import { Plan, Currency } from '../types';
import { CURRENCIES } from '../data/pricingData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

interface PricingCardProps {
  plan: Plan;
  isYearly: boolean;
  currency: Currency;
  onSelectPlan: (plan: Plan) => void;
}

export function PricingCard({ plan, isYearly, currency, onSelectPlan }: PricingCardProps) {
  const config = CURRENCIES[currency];
  const rawPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const convertedPrice = Math.round(rawPrice * config.rate);

  return (
    <Card
      className={`relative flex flex-col justify-between transition-all duration-300 rounded-2xl ${
        plan.popular
          ? 'border-2 border-emerald-500 shadow-xl bg-white scale-105 z-10 ring-4 ring-emerald-500/10'
          : 'border border-slate-200/80 shadow-sm bg-white hover:border-slate-300 hover:shadow-md'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow-md flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{plan.badge || 'Most Popular'}</span>
        </div>
      )}

      {!plan.popular && plan.badge && (
        <div className="absolute -top-3 right-6 bg-slate-100 text-slate-700 text-[11px] font-semibold py-0.5 px-2.5 rounded-full border border-slate-200">
          {plan.badge}
        </div>
      )}

      <CardHeader className="pb-6">
        <CardTitle className="text-xl font-bold text-slate-900 mb-1">{plan.name}</CardTitle>
        <CardDescription className="text-slate-500 text-sm min-h-[40px]">{plan.tagline}</CardDescription>
        
        <div className="mt-6 flex items-baseline gap-1">
          <span className="text-4xl font-black text-slate-900 tracking-tight">
            {config.symbol}{convertedPrice}
          </span>
          <span className="text-sm font-medium text-slate-500">
            / user / {isYearly ? 'month' : 'month'}
          </span>
        </div>
        {isYearly && (
          <div className="text-xs text-emerald-600 font-medium mt-1">
            Billed annually ({config.symbol}{convertedPrice * 12}/yr)
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 pb-6 border-t border-slate-100 pt-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
          What&apos;s included
        </div>
        <ul className="space-y-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
              <div className={`mt-0.5 rounded-full p-0.5 shrink-0 ${plan.popular ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="pt-0 pb-6">
        <Button
          onClick={() => onSelectPlan(plan)}
          className={`w-full py-6 font-semibold rounded-xl text-sm transition-all duration-200 shadow-xs flex items-center justify-center gap-2 ${
            plan.popular
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 shadow-md'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <span>{plan.ctaText}</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
```

```tsx{path=src/components/CheckoutModal.tsx}
import { useState } from 'react';
import { Plan, Currency } from '../types';
import { CURRENCIES } from '../data/pricingData';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ShieldCheck, Lock } from 'lucide-react';

interface CheckoutModalProps {
  plan: Plan | null;
  isOpen: boolean;
  onClose: () => void;
  isYearly: boolean;
  currency: Currency;
}

export function CheckoutModal({ plan, isOpen, onClose, isYearly, currency }: CheckoutModalProps) {
  const [success, setSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  if (!plan) return null;

  const config = CURRENCIES[currency];
  const rawPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const convertedPrice = Math.round(rawPrice * config.rate);
  const total = isYearly ? convertedPrice * 12 : convertedPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  const handleReset = () => {
    setSuccess(false);
    setEmail('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleReset}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        {!success ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-1">
                <Lock className="w-3.5 h-3.5" /> Secure Checkout
              </div>
              <DialogTitle className="text-xl font-bold">Subscribe to {plan.name}</DialogTitle>
              <DialogDescription>
                You selected the <span className="font-semibold text-slate-800">{plan.name} plan</span> ({isYearly ? 'Yearly' : 'Monthly'} billing).
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-5 py-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase">Total Due Today</div>
                  <div className="text-2xl font-black text-slate-900">
                    {config.symbol}{total}
                    <span className="text-xs font-normal text-slate-500 ml-1">
                      / {isYearly ? 'year' : 'month'}
                    </span>
                  </div>
                </div>
                <div className="text-right text-xs text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  14-day free trial included
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700 uppercase">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card" className="text-xs font-semibold text-slate-700 uppercase">Card Information</Label>
                <div className="relative">
                  <Input
                    id="card"
                    type="text"
                    required
                    placeholder="4242 •••• •••• 4242"
                    className="h-11 rounded-xl pr-20 font-mono text-sm"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                    <span>VISA</span>
                    <span>MC</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry" className="text-xs font-semibold text-slate-700 uppercase">Expires</Label>
                  <Input id="expiry" placeholder="MM / YY" required className="h-11 rounded-xl font-mono text-sm mt-1" />
                </div>
                <div>
                  <Label htmlFor="cvc" className="text-xs font-semibold text-slate-700 uppercase">CVC</Label>
                  <Input id="cvc" placeholder="3 digits" required className="h-11 rounded-xl font-mono text-sm mt-1" />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-base shadow-md shadow-emerald-600/20"
                >
                  {loading ? 'Processing...' : `Start Free Trial (${config.symbol}${total})`}
                </Button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Encrypted & secure 256-bit SSL checkout</span>
              </div>
            </form>
          </>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-slate-900">Welcome to {plan.name}!</h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto">
                We&apos;ve sent your receipt and account setup instructions to <span className="font-medium text-slate-900">{email}</span>.
              </p>
            </div>
            <div className="pt-4">
              <Button
                onClick={handleReset}
                className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl"
              >
                Go to Dashboard
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/FaqSection.tsx}
import { FAQ_ITEMS } from '../data/pricingData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

export function FaqSection() {
  return (
    <div className="max-w-3xl mx-auto my-20">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
          <span>Got questions?</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
        <p className="text-slate-500 text-sm mt-2">Everything you need to know about the product and billing.</p>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {FAQ_ITEMS.map((item, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="bg-white border border-slate-200/80 rounded-2xl px-6 shadow-xs data-[state=open]:border-emerald-500 data-[state=open]:ring-2 data-[state=open]:ring-emerald-500/10 transition-all"
          >
            <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-4 text-base">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 text-sm pb-5 leading-relaxed">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
```

```tsx{path=src/components/Testimonials.tsx}
import { TESTIMONIALS } from '../data/pricingData';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

export function Testimonials() {
  return (
    <div className="max-w-5xl mx-auto my-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Trusted by fast-growing teams</h2>
        <p className="text-slate-500 text-sm mt-2">See what industry leaders have to say about our workflow tools.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {TESTIMONIALS.map((item, idx) => (
          <Card key={idx} className="bg-white border border-slate-200/80 shadow-xs rounded-2xl p-6 flex flex-col justify-between">
            <CardContent className="p-0 space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-800 text-base font-medium italic leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <Avatar className="w-11 h-11 border border-slate-200">
                  <AvatarImage src={item.avatar} alt={item.author} />
                  <AvatarFallback className="bg-emerald-100 text-emerald-800 font-bold">
                    {item.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold text-sm text-slate-900">{item.author}</div>
                  <div className="text-xs text-slate-500">{item.role}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { PLANS } from './data/pricingData';
import { Plan, Currency } from './types';
import { Header } from './components/Header';
import { PricingControls } from './components/PricingControls';
import { PricingCard } from './components/PricingCard';
import { CheckoutModal } from './components/CheckoutModal';
import { FaqSection } from './components/FaqSection';
import { Testimonials } from './components/Testimonials';
import { Shield, Zap, Layers, Sparkles } from 'lucide-react';

export default function App() {
  const [isYearly, setIsYearly] = useState(true);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-100 px-4 py-2.5 text-center text-xs font-medium flex items-center justify-center gap-2 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
        <span>Spring Special: Get an extra 2ヶ月 free when you upgrade to any Annual plan today!</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Title & Intro */}
        <Header />

        {/* Pricing Controls (Monthly/Yearly & Currency) */}
        <PricingControls
          isYearly={isYearly}
          setIsYearly={setIsYearly}
          currency={currency}
          setCurrency={setCurrency}
        />

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch pt-4">
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isYearly={isYearly}
              currency={currency}
              onSelectPlan={handleSelectPlan}
            />
          ))}
        </div>

        {/* Feature comparison guarantee note */}
        <div className="mt-16 bg-white border border-slate-200/80 rounded-2xl p-8 max-w-4xl mx-auto shadow-xs text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Need a custom enterprise solution?</h3>
          <p className="text-sm text-slate-600 mb-6 max-w-xl mx-auto">
            We offer custom billing arrangements, dedicated single-tenant clusters, and tailored SLAs for large enterprises.
          </p>
          <button
            onClick={() => handleSelectPlan(PLANS[2])}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm transition-all"
          >
            Talk to Enterprise Sales
          </button>
        </div>

        {/* Social Proof Testimonials */}
        <Testimonials />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} NexusFlow Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Security</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>

      {/* Checkout Modal */}
      <CheckoutModal
        plan={selectedPlan}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        isYearly={isYearly}
        currency={currency}
      />
    </div>
  );
}
```