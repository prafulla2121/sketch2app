```tsx{path=src/types.ts}
export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  badge: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
```

```tsx{path=src/components/Navbar.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Menu } from "lucide-react";

interface NavbarProps {
  onOpenWaitlist: () => void;
}

export function Navbar({ onOpenWaitlist }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-900/10 bg-amber-50/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-700 text-amber-50 shadow-md shadow-amber-900/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-amber-950">
            Folio<span className="text-amber-700">.</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-amber-900/80">
          <a href="#features" className="transition-colors hover:text-amber-950">
            Features
          </a>
          <a href="#demo" className="transition-colors hover:text-amber-950">
            Workspace
          </a>
          <a href="#testimonials" className="transition-colors hover:text-amber-950">
            Reviews
          </a>
          <a href="#pricing" className="transition-colors hover:text-amber-950">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            className="hidden sm:inline-flex text-amber-950 hover:bg-amber-100/60 font-medium"
            onClick={onOpenWaitlist}
          >
            Sign In
          </Button>
          <Button
            onClick={onOpenWaitlist}
            className="bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-xl px-5 shadow-sm transition-all hover:shadow-md"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/Hero.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2, Star } from "lucide-react";

interface HeroProps {
  onOpenWaitlist: () => void;
}

export function Hero({ onOpenWaitlist }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/80 via-amber-100/30 to-background pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-200/60 border border-amber-300/60 px-4 py-1.5 text-xs font-semibold text-amber-900 mb-8 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-700 animate-pulse" />
            <span>Introducing Folio 2.0 AI Engine</span>
            <span className="text-amber-700/65">→</span>
          </div>

          <h1 className="font-serif text-4xl font-extrabold tracking-tight text-amber-950 sm:text-6xl md:text-7xl leading-[1.1] mb-6">
            Think in notes. <br />
            <span className="italic font-normal text-amber-800">Create</span> without friction.
          </h1>

          <p className="text-lg md:text-xl text-amber-900/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            The intelligent workspace designed for deep thinkers, researchers, and creators. Connect your thoughts instantly with ambient AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              onClick={onOpenWaitlist}
              className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-amber-50 text-base h-13 px-8 rounded-2xl shadow-lg shadow-amber-900/15 transition-all hover:scale-[1.02]"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onOpenWaitlist}
              className="w-full sm:w-auto border-amber-300 bg-white/60 hover:bg-amber-100/50 text-amber-950 text-base h-13 px-8 rounded-2xl shadow-sm"
            >
              Watch 2-Min Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-amber-900/70 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-amber-700" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-amber-700" />
              <span>14-day free trial on Pro</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="ml-1 font-bold text-amber-950">4.9/5</span> from 2,400+ reviews
            </div>
          </div>
        </div>

        {/* Interactive UI Mockup Preview */}
        <div id="demo" className="mt-16 mx-auto max-w-5xl rounded-3xl border border-amber-900/15 bg-white shadow-2xl shadow-amber-950/10 overflow-hidden">
          <div className="flex items-center justify-between border-b border-amber-900/10 bg-amber-50/50 px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-rose-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="text-xs font-mono text-amber-900/60 bg-amber-100/60 px-3 py-1 rounded-md">
              folio.app/workspace/Q3-strategy
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-medium text-amber-900/70">Synced</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
            <div className="border-r border-amber-900/10 bg-amber-50/20 p-4 hidden md:block">
              <div className="text-xs font-semibold text-amber-900/50 uppercase tracking-wider mb-3 px-2">
                Quick Access
              </div>
              <div className="space-y-1">
                <div className="rounded-xl bg-amber-200/50 px-3 py-2 text-xs font-medium text-amber-950 flex items-center justify-between">
                  <span>💡 Q3 Product Strategy</span>
                  <span className="text-[10px] bg-amber-300 px-1.5 py-0.5 rounded text-amber-900">Active</span>
                </div>
                <div className="rounded-xl px-3 py-2 text-xs font-medium text-amber-900/70 hover:bg-amber-100/50 transition-colors">
                  📚 Research Notes: LLMs
                </div>
                <div className="rounded-xl px-3 py-2 text-xs font-medium text-amber-900/70 hover:bg-amber-100/50 transition-colors">
                  🎯 Weekly Sprint Goals
                </div>
                <div className="rounded-xl px-3 py-2 text-xs font-medium text-amber-900/70 hover:bg-amber-100/50 transition-colors">
                  ✨ Design System Specs
                </div>
              </div>
            </div>

            <div className="md:col-span-3 p-6 md:p-8 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl font-bold text-amber-950">Q3 Product Strategy & Vision</h3>
                <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2.5 py-1 rounded-full">
                  AI Context Ready
                </span>
              </div>
              
              <div className="space-y-4 text-amber-900/80 text-sm leading-relaxed">
                <p>
                  Our primary focus for Q3 is reducing friction in thought capture. Users want lightning-fast shortcuts, bi-directional linking that actually makes sense, and AI that synthesizes without distorting their original voice.
                </p>
                <div className="rounded-2xl bg-amber-50/80 border border-amber-900/10 p-4 my-4">
                  <div className="flex items-center gap-2 font-semibold text-amber-950 mb-1">
                    <Sparkles className="h-4 w-4 text-amber-700" />
                    <span>AI Synthesis Summary</span>
                  </div>
                  <p className="text-xs text-amber-900/70">
                    3 core themes detected across 14 linked notes: Speed optimization, seamless markdown editing, and offline-first encryption.
                  </p>
                </div>
                <p>
                  Next steps involve testing the new canvas layout with our beta group of 50 power users starting next Monday.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/Features.tsx}
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Zap, ShieldCheck, Sparkles, Layers, Share2 } from "lucide-react";
import { Feature } from "@/types";

const features: Feature[] = [
  {
    icon: "BrainCircuit",
    title: "Ambient AI Knowledge Graph",
    description: "Folio automatically connects related notes, surfacing insights and patterns you didn't know were there without manual tagging.",
    badge: "Neural Link",
  },
  {
    icon: "Zap",
    title: "Lightning Fast Markdown",
    description: "Built for speed with zero bloat. Instant search, robust keyboard shortcuts, and clean typography that gets out of your way.",
    badge: "Sub-10ms",
  },
  {
    icon: "ShieldCheck",
    title: "End-to-End Encrypted",
    description: "Your thoughts are strictly yours. Zero-knowledge architecture ensures absolute privacy for personal journals and trade secrets.",
    badge: "Military Grade",
  },
  {
    icon: "Layers",
    title: "Infinite Canvas & Docs",
    description: "Switch seamlessly between structured documents, freeform spatial canvases, and Kanban task boards in a single click.",
    badge: "Multi-View",
  },
  {
    icon: "Share2",
    title: "Instant Live Collaboration",
    description: "Co-author notes in real-time with granular permissions, inline comments, and version history that preserves every edit.",
    badge: "Real-Time",
  },
  {
    icon: "Sparkles",
    title: "Contextual Voice-to-Text",
    description: "Dictate complex ideas on the go. Folio cleans up filler words and formats raw spoken thoughts into crisp action items.",
    badge: "Smart Audio",
  },
];

export function Features() {
  const getIcon = (name: string) => {
    switch (name) {
      case "BrainCircuit":
        return <BrainCircuit className="h-6 w-6 text-amber-700" />;
      case "Zap":
        return <Zap className="h-6 w-6 text-amber-700" />;
      case "ShieldCheck":
        return <ShieldCheck className="h-6 w-6 text-amber-700" />;
      case "Layers":
        return <Layers className="h-6 w-6 text-amber-700" />;
      case "Share2":
        return <Share2 className="h-6 w-6 text-amber-700" />;
      case "Sparkles":
        return <Sparkles className="h-6 w-6 text-amber-700" />;
      default:
        return <BrainCircuit className="h-6 w-6 text-amber-700" />;
    }
  };

  return (
    <section id="features" className="py-24 bg-amber-50/40 border-y border-amber-900/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 bg-amber-200/60 px-3 py-1 rounded-full border border-amber-300/50">
            Engineered for Flow
          </span>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-amber-950 sm:text-5xl mt-4 mb-4">
            Everything you need to think better.
          </h2>
          <p className="text-amber-900/80 text-base md:text-lg">
            Powerful capabilities wrapped in an interface so calm you'll actually look forward to taking notes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="group relative rounded-3xl border border-amber-900/10 bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-950/5 hover:border-amber-700/30"
            >
              <CardHeader className="p-6 pb-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 transition-colors group-hover:bg-amber-800 group-hover:text-amber-50">
                    {getIcon(feature.icon)}
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase bg-amber-100/80 text-amber-900 px-2.5 py-1 rounded-full">
                    {feature.badge}
                  </span>
                </div>
                <CardTitle className="font-serif text-xl font-bold text-amber-950">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-2">
                <CardDescription className="text-amber-900/75 text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/Testimonials.tsx}
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    quote: "Folio completely replaced three different apps for me. The AI knowledge graph surfaces connections in my research that I would have completely missed.",
    author: "Dr. Elena Vance",
    role: "Lead AI Researcher",
    company: "Cognitive Labs",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
  },
  {
    quote: "The speed is unreal. As someone with ADHD who jumps between ten thoughts a minute, Folio's instant search and canvas layout keep me locked in.",
    author: "Marcus Chen",
    role: "Product Designer",
    company: "Studio Craft",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
  },
  {
    quote: "Clean, distraction-free, and gorgeous typography. It feels like writing in a luxury notebook, but with the infinite power of modern computing.",
    author: "Sarah Jenkins",
    role: "Bestselling Author",
    company: "Independent",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 bg-amber-200/60 px-3 py-1 rounded-full border border-amber-300/50">
            Loved by Creators
          </span>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-amber-950 sm:text-5xl mt-4 mb-4">
            Trusted by thinkers worldwide.
          </h2>
          <p className="text-amber-900/80 text-base md:text-lg">
            See why thousands of writers, engineers, and founders make Folio their digital second brain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <Card
              key={idx}
              className="rounded-3xl border border-amber-900/10 bg-amber-50/30 p-8 shadow-sm flex flex-col justify-between"
            >
              <CardContent className="p-0">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-amber-950 font-serif text-lg leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </CardContent>
              <div className="flex items-center gap-4 pt-4 border-t border-amber-900/10">
                <Avatar className="h-12 w-12 border-2 border-amber-300">
                  <AvatarImage src={t.avatar} alt={t.author} />
                  <AvatarFallback className="bg-amber-200 text-amber-900 font-bold">
                    {t.author[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-amber-950 text-sm">{t.author}</h4>
                  <p className="text-xs text-amber-900/70">
                    {t.role} at <span className="font-medium text-amber-900">{t.company}</span>
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/Pricing.tsx}
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles } from "lucide-react";
import { PricingTier } from "@/types";

interface PricingProps {
  onOpenWaitlist: () => void;
}

const tiers: PricingTier[] = [
  {
    name: "Explorer",
    price: "0",
    period: "forever free",
    description: "Essential note-taking for individuals getting started with digital organization.",
    features: [
      "Up to 500 notes",
      "Basic markdown & lists",
      "Local offline sync",
      "1 device connection",
      "Standard community support",
    ],
    cta: "Start Free",
  },
  {
    name: "Pro Thinker",
    price: "12",
    period: "per month",
    description: "Full AI power and cross-device sync for deep workers and creators.",
    features: [
      "Unlimited notes & canvases",
      "AI Knowledge Graph & Synthesis",
      "End-to-end cloud encryption",
      "Unlimited device sync",
      "Voice-to-text transcription",
      "Priority support",
    ],
    popular: true,
    cta: "Start 14-Day Free Trial",
  },
  {
    name: "Team Workspace",
    price: "29",
    period: "per user / month",
    description: "Collaborative knowledge bases for fast-moving startups and teams.",
    features: [
      "Everything in Pro",
      "Real-time live collaboration",
      "Team shared workspaces",
      "Granular permission controls",
      "Version history & recovery",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
  },
];

export function Pricing({ onOpenWaitlist }: PricingProps) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-amber-50/50 border-t border-amber-900/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 bg-amber-200/60 px-3 py-1 rounded-full border border-amber-300/50">
            Simple Pricing
          </span>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-amber-950 sm:text-5xl mt-4 mb-4">
            Invest in your clarity.
          </h2>
          <p className="text-amber-900/80 text-base md:text-lg mb-8">
            Choose the plan that fits your workflow. Upgrade or downgrade anytime.
          </p>

          <div className="inline-flex items-center gap-3 bg-amber-100/80 p-1.5 rounded-2xl border border-amber-300/60 shadow-inner">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                !annual ? "bg-amber-800 text-amber-50 shadow-sm" : "text-amber-900 hover:text-amber-950"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                annual ? "bg-amber-800 text-amber-50 shadow-sm" : "text-amber-900 hover:text-amber-950"
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-amber-300 text-amber-950 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {tiers.map((tier, idx) => {
            const displayPrice = annual && tier.price !== "0" 
              ? Math.round(Number(tier.price) * 0.8) 
              : tier.price;

            return (
              <Card
                key={idx}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 ${
                  tier.popular
                    ? "border-2 border-amber-700 bg-white shadow-xl shadow-amber-950/10 lg:-translate-y-2"
                    : "border border-amber-900/10 bg-white/70 shadow-sm hover:border-amber-700/30"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-700 text-amber-50 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <CardHeader className="p-8 pb-4">
                  <CardTitle className="font-serif text-2xl font-bold text-amber-950 mb-2">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="text-amber-900/75 text-sm min-h-[40px]">
                    {tier.description}
                  </CardDescription>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-extrabold text-amber-950">
                      ${displayPrice}
                    </span>
                    <span className="text-xs font-medium text-amber-900/60 uppercase">
                      / {tier.period}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="p-8 pt-4 flex-1">
                  <div className="space-y-3.5 pt-4 border-t border-amber-900/10">
                    <div className="text-xs font-bold text-amber-900/60 uppercase tracking-wider mb-2">
                      What's included:
                    </div>
                    {tier.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-sm text-amber-900/90">
                        <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5 text-amber-800">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-8 pt-0">
                  <Button
                    onClick={onOpenWaitlist}
                    className={`w-full rounded-2xl h-12 font-medium transition-all ${
                      tier.popular
                        ? "bg-amber-800 hover:bg-amber-900 text-amber-50 shadow-md shadow-amber-900/15"
                        : "bg-amber-100/70 hover:bg-amber-200/70 text-amber-950 border border-amber-300/50"
                    }`}
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/Footer.tsx}
import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface FooterProps {
  onOpenWaitlist: () => void;
}

export function Footer({ onOpenWaitlist }: FooterProps) {
  return (
    <footer className="bg-amber-950 text-amber-100/80 pt-20 pb-12 border-t border-amber-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-amber-900/80">
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-700 text-amber-50 shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Folio<span className="text-amber-500">.</span>
              </span>
            </div>
            <p className="text-amber-200/70 text-sm leading-relaxed max-w-sm">
              The digital sanctuary for deep thinkers, researchers, and creators. Organize your thoughts effortlessly and let AI connect the dots.
            </p>
            <div className="flex items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-amber-900/50 border border-amber-800/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-500 w-64"
              />
              <button
                onClick={onOpenWaitlist}
                className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <span>Join</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-3 gap-8">
            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-amber-200/70">
                <li><a href="#features" className="hover:text-white transition-colors">Neural Graph</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Markdown Engine</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Canvas Views</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Tiers</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Resources</h4>
              <ul className="space-y-3 text-sm text-amber-200/70">
                <li><a href="#testimonials" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">API Guides</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Templates</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-amber-200/70">
                <li><a href="#demo" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Careers <span className="bg-amber-700/80 text-amber-100 text-[10px] px-1.5 py-0.5 rounded ml-1">We're hiring</span></a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-200/50 gap-4">
          <p>© {new Date().getFullYear()} Folio Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#demo" className="hover:text-amber-200 transition-colors">Privacy</a>
            <a href="#demo" className="hover:text-amber-200 transition-colors">Terms</a>
            <a href="#demo" className="hover:text-amber-200 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

```tsx{path=src/components/WaitlistModal.tsx}
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, CheckCircle2 } from "lucide-react";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmail("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleReset}>
      <DialogContent className="sm:max-w-md rounded-3xl border border-amber-900/15 bg-white p-6 md:p-8">
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <DialogHeader className="space-y-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 mb-2">
                <Sparkles className="h-6 w-6 text-amber-700" />
              </div>
              <DialogTitle className="font-serif text-2xl font-bold text-amber-950">
                Get Early Access to Folio
              </DialogTitle>
              <DialogDescription className="text-amber-900/75 text-sm leading-relaxed">
                Join over 12,000 thinkers on our priority waitlist. We're rolling out access batches every week.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mb-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-amber-900/80">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border-amber-900/20 bg-amber-50/40 h-12 text-amber-950 focus-visible:ring-amber-700"
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="submit"
                className="w-full bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-xl h-12 font-medium shadow-md shadow-amber-900/15"
              >
                Secure My Spot
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-4 animate-bounce">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-amber-950">You're on the list!</h3>
            <p className="text-sm text-amber-900/75 max-w-xs mx-auto">
              We've sent a verification link to <span className="font-semibold text-amber-950">{email}</span>. Check your inbox to claim your 14-day Pro trial pass.
            </p>
            <div className="pt-4">
              <Button
                onClick={handleReset}
                className="bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-xl px-8 h-11"
              >
                Got it
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";
import { WaitlistModal } from "@/components/WaitlistModal";

export function App() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  const handleOpenWaitlist = () => {
    setIsWaitlistOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-amber-200 selection:text-amber-950">
      <Navbar onOpenWaitlist={handleOpenWaitlist} />
      
      <main>
        <Hero onOpenWaitlist={handleOpenWaitlist} />
        <Features />
        <Testimonials />
        <Pricing onOpenWaitlist={handleOpenWaitlist} />
      </main>

      <Footer onOpenWaitlist={handleOpenWaitlist} />
      
      <WaitlistModal 
        isOpen={isWaitlistOpen} 
        onClose={() => setIsWaitlistOpen(false)} 
      />
    </div>
  );
}

export default App;
```