```tsx{path=src/types.ts}
export interface PricingTier {
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  popular?: boolean;
  features: string[];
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

```tsx{path=src/data/content.ts}
import { PricingTier, Feature, Testimonial } from "@/types";

export const FEATURES: Feature[] = [
  {
    icon: "Zap",
    title: "Lightning-Fast Markdown",
    description: "Write at the speed of thought with intuitive markdown shortcuts, slash commands, and zero distracting UI elements.",
    badge: "Performance"
  },
  {
    icon: "Network",
    title: "Infinite Knowledge Graphs",
    description: "Automatically link related notes to build a personal second brain. Never lose a brilliant idea or research link again.",
    badge: "AI Powered"
  },
  {
    icon: "ShieldCheck",
    title: "End-to-End Encryption",
    description: "Your private thoughts and proprietary work remain completely confidential with zero-knowledge AES-256 encryption.",
    badge: "Security"
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    priceMonthly: 0,
    priceAnnual: 0,
    description: "Perfect for students and casual note-takers exploring a second brain.",
    features: [
      "Up to 1,000 notes",
      "Local-first syncing",
      "Basic markdown support",
      "Export to PDF & Markdown",
      "Community support"
    ],
    cta: "Get Started Free"
  },
  {
    name: "Pro",
    priceMonthly: 12,
    priceAnnual: 9,
    popular: true,
    description: "For professionals, writers, and researchers who need advanced linking and AI.",
    features: [
      "Unlimited notes & notebooks",
      "Real-time cross-device sync",
      "AI Knowledge Graph & Summaries",
      "Version history & backups",
      "Priority 24/7 support",
      "Custom themes & CSS"
    ],
    cta: "Start 14-Day Free Trial"
  },
  {
    name: "Team & Enterprise",
    priceMonthly: 29,
    priceAnnual: 24,
    description: "For collaborative teams building a shared company handbook and wiki.",
    features: [
      "Everything in Pro",
      "Shared team workspaces",
      "Advanced user permissions",
      "Dedicated account manager",
      "SSO & SAML authentication",
      "Custom security audits"
    ],
    cta: "Contact Sales"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "AuraNote transformed how I write my books. The graph view helps me connect plot points I never realized were related.",
    author: "Elena Vance",
    role: "Bestselling Author",
    company: "Sci-Fi Chronicles",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    quote: "We replaced our messy Notion wikis with AuraNote. Our engineering team ships faster because finding internal docs takes seconds.",
    author: "Marcus Chen",
    role: "VP of Engineering",
    company: "HyperScale",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    quote: "The zero-latency typing and beautiful dark mode make this the first note-taking app I actually enjoy opening every single morning.",
    author: "Sarah Jenkins",
    role: "Lead Product Designer",
    company: "Studio Mono",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  }
];

export const FAQS = [
  {
    question: "Is my data private and secure?",
    answer: "Yes. All notes are encrypted on your device before they are synced to our servers using zero-knowledge encryption. Not even our engineers can read your notes."
  },
  {
    question: "Can I import notes from Notion, Obsidian, or Evernote?",
    answer: "Absolutely. We offer one-click importers for Notion workspace exports, Obsidian vaults, and Evernote .enex files."
  },
  {
    question: "Does AuraNote work offline?",
    answer: "Yes! AuraNote is local-first. You can create, edit, and link notes anywhere—on a plane, train, or mountaintop—and it will sync seamlessly when you reconnect."
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer: "Yes, you can cancel your Pro subscription with a single click from your settings page. No questions asked."
  }
];
```

```tsx{path=src/components/Navbar.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-950/10 bg-emerald-950/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 h-20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-emerald-950">
            Aura<span className="text-emerald-600">Note</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-emerald-900/80">
          <a href="#features" className="transition-colors hover:text-emerald-600">Features</a>
          <a href="#demo" className="transition-colors hover:text-emerald-600">Interactive Demo</a>
          <a href="#pricing" className="transition-colors hover:text-emerald-600">Pricing</a>
          <a href="#faq" className="transition-colors hover:text-emerald-600">FAQ</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-emerald-900 hover:bg-emerald-100/50">
            Log in
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 rounded-xl px-5">
            Start Free <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-emerald-200">
                <Menu className="h-5 w-5 text-emerald-900" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-emerald-50 border-emerald-200 p-6">
              <div className="flex flex-col gap-6 pt-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span className="text-lg font-bold text-emerald-950">AuraNote</span>
                </div>
                <nav className="flex flex-col gap-4 text-base font-medium text-emerald-900">
                  <a href="#features" className="hover:text-emerald-600">Features</a>
                  <a href="#demo" className="hover:text-emerald-600">Interactive Demo</a>
                  <a href="#pricing" className="hover:text-emerald-600">Pricing</a>
                  <a href="#faq" className="hover:text-emerald-600">FAQ</a>
                </nav>
                <div className="flex flex-col gap-3 pt-4 border-t border-emerald-200">
                  <Button variant="outline" className="w-full justify-center border-emerald-300 text-emerald-900">
                    Log in
                  </Button>
                  <Button className="w-full justify-center bg-emerald-600 hover:bg-emerald-700 text-white">
                    Start Free
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/Hero.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-gradient-to-b from-emerald-950/5 via-emerald-50/30 to-white">
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-400/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col items-center text-center mx-auto max-w-3xl">
          
          {/* Badge */}
          <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-emerald-300 bg-emerald-100/60 text-emerald-800 text-xs md:text-sm font-medium flex items-center gap-2 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            AuraNote 2.0 is live — Discover Infinite Knowledge Graphs
            <ArrowRight className="h-3.5 w-3.5" />
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-emerald-950 leading-[1.15] mb-6">
            Where your thoughts <span className="text-emerald-600 underline decoration-emerald-300 decoration-wavy underline-offset-8">connect</span> automatically.
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-emerald-900/70 max-w-2xl mb-10 leading-relaxed">
            The next-generation note-taking SaaS designed for deep thinkers, researchers, and creators. Lightning-fast markdown meets AI knowledge graphs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-10">
            <Button size="lg" className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 text-base px-8 h-12 rounded-xl">
              Get Started for Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-emerald-300 hover:bg-emerald-100/50 text-emerald-900 text-base px-6 h-12 rounded-xl flex items-center gap-2">
              <Play className="h-4 w-4 fill-emerald-900" /> Watch 2-Min Demo
            </Button>
          </div>

          {/* Trust bullets */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs md:text-sm text-emerald-900/70 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free forever tier
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> End-to-end encrypted
            </span>
          </div>

        </div>

        {/* App Preview Mockup */}
        <div className="mt-14 md:mt-20 mx-auto max-w-5xl rounded-2xl border border-emerald-900/15 bg-white shadow-2xl shadow-emerald-950/10 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-emerald-950/5 border-b border-emerald-900/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="text-xs font-mono text-emerald-950/60 bg-white/80 px-4 py-1 rounded-md border border-emerald-900/10">
              auranote.app/workspace/research-project-alpha
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-900/60">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" /> 4.9/5
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 bg-emerald-50/20 min-h-[380px] md:min-h-[440px]">
            {/* Sidebar mockup */}
            <div className="hidden md:block col-span-1 border-r border-emerald-900/10 p-4 space-y-3 bg-white/40">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-950/50 mb-2">Notebooks</div>
              <div className="p-2 rounded-lg bg-emerald-100/70 text-emerald-950 text-xs font-medium flex items-center justify-between">
                <span>🧠 Second Brain</span>
                <span className="text-[10px] bg-emerald-200 px-1.5 py-0.5 rounded">12</span>
              </div>
              <div className="p-2 rounded-lg hover:bg-emerald-100/40 text-emerald-900 text-xs font-medium flex items-center justify-between cursor-pointer">
                <span>🚀 Startup Ideas</span>
                <span className="text-[10px] text-emerald-900/40">5</span>
              </div>
              <div className="p-2 rounded-lg hover:bg-emerald-100/40 text-emerald-900 text-xs font-medium flex items-center justify-between cursor-pointer">
                <span>📚 Book Summaries</span>
                <span className="text-[10px] text-emerald-900/40">24</span>
              </div>
              <div className="p-2 rounded-lg hover:bg-emerald-100/40 text-emerald-900 text-xs font-medium flex items-center justify-between cursor-pointer">
                <span>💡 Daily Journal</span>
                <span className="text-[10px] text-emerald-900/40">365</span>
              </div>
            </div>

            {/* Main Editor mockup */}
            <div className="col-span-1 md:col-span-3 p-6 md:p-8 bg-white text-left space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  # Research / AI Trends 2025
                </span>
                <span className="text-xs text-emerald-900/50">Last edited 2 mins ago</span>
              </div>
              <h2 className="text-2xl font-bold text-emerald-950">The Evolution of Non-Linear Note Taking</h2>
              <div className="space-y-2 text-emerald-950/80 text-sm leading-relaxed font-sans">
                <p>Traditional folder structures force information into rigid hierarchies. By embracing <span className="bg-emerald-100 text-emerald-900 px-1 rounded font-semibold">bidirectional linking</span>, notes naturally cluster around core themes.</p>
                <blockquote className="border-l-2 border-emerald-500 pl-4 py-1 text-emerald-900/70 italic my-3">
                  &ldquo;Your notes should mirror the neural pathways of human memory.&rdquo;
                </blockquote>
                <p>Key takeaways for Q2 planning:</p>
                <ul className="list-disc pl-5 space-y-1 text-emerald-900/80">
                  <li>Integrate LLM semantic search directly into the command palette.</li>
                  <li>Reduce sync latency across mobile clients to under 50ms.</li>
                  <li>Enable encrypted real-time multiplayer document editing.</li>
                </ul>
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
import { FEATURES } from "@/data/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Network, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Features() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap": return <Zap className="h-6 w-6 text-emerald-600" />;
      case "Network": return <Network className="h-6 w-6 text-emerald-600" />;
      case "ShieldCheck": return <ShieldCheck className="h-6 w-6 text-emerald-600" />;
      default: return <Zap className="h-6 w-6 text-emerald-600" />;
    }
  };

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-emerald-200 bg-emerald-50 text-emerald-800">
            Engineered for Clarity
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold text-emerald-950 tracking-tight mb-4">
            Everything you need to build your second brain.
          </h2>
          <p className="text-lg text-emerald-950/70">
            Packed with robust capabilities designed to streamline your workflow without sacrificing speed or simplicity.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <Card key={idx} className="group relative border-emerald-900/10 bg-gradient-to-b from-emerald-50/40 to-white hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
              
              <CardHeader className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                    {/* Render icon with color inversion on hover */}
                    <div className="group-hover:brightness-200 group-hover:invert transition-all">
                      {getIcon(feature.icon)}
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100/80 text-emerald-800 text-xs font-semibold px-2.5 py-1">
                    {feature.badge}
                  </Badge>
                </div>
                
                <CardTitle className="text-xl font-bold text-emerald-950 mb-3 flex items-center justify-between">
                  {feature.title}
                  <ArrowUpRight className="h-4 w-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
                
                <CardDescription className="text-emerald-900/70 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8 pt-0">
                <div className="pt-4 border-t border-emerald-950/5 flex items-center text-xs font-semibold text-emerald-700">
                  Explore documentation →
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Secondary feature highlight banner */}
        <div className="mt-16 rounded-2xl bg-emerald-900 text-emerald-50 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-emerald-950/20">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-300 bg-emerald-800/80 px-3 py-1 rounded-full">
              Cross-Platform Sync
            </span>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Available on macOS, Windows, Linux, iOS & Android</h3>
            <p className="text-emerald-200/80 text-sm md:text-base">
              Your notes are stored locally and synced instantly across all your devices with lightning speed.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-emerald-950/60 border border-emerald-700/50 rounded-xl p-4 text-center min-w-[120px]">
              <div className="text-2xl font-bold text-white">99.99%</div>
              <div className="text-xs text-emerald-300">Sync Uptime</div>
            </div>
            <div className="bg-emerald-950/60 border border-emerald-700/50 rounded-xl p-4 text-center min-w-[120px]">
              <div className="text-2xl font-bold text-white">&lt; 15ms</div>
              <div className="text-xs text-emerald-300">Key Latency</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/InteractiveDemo.tsx}
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, FileText, CheckCircle, RefreshCw } from "lucide-react";

export function InteractiveDemo() {
  const [noteTitle, setNoteTitle] = useState("Product Strategy Q3");
  const [noteContent, setNoteContent] = useState("Focus areas:\n1. Expand user acquisition channels via organic SEO.\n2. Launch mobile offline sync v1.2.\n3. Simplify billing tiers for new signups.");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = () => {
    setIsSummarizing(true);
    setSummary(null);
    setTimeout(() => {
      setIsSummarizing(false);
      setSummary("AI Summary: Primary Q3 objectives center around organic growth, mobile app reliability (offline sync), and monetization UX refinement.");
    }, 800);
  };

  return (
    <section id="demo" className="py-24 bg-emerald-50/40 border-y border-emerald-900/10">
      <div className="mx-auto max-w-5xl px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            Try It Live
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-950 mt-3 mb-3">
            Experience the AuraNote Editor
          </h2>
          <p className="text-emerald-900/70 text-sm md:text-base">
            Type your notes below and test our instant AI summarization feature right here in your browser.
          </p>
        </div>

        <Card className="border-emerald-200 bg-white shadow-xl shadow-emerald-950/5 rounded-2xl overflow-hidden">
          <div className="bg-emerald-950 text-emerald-50 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-emerald-400" />
              <input 
                type="text" 
                value={noteTitle} 
                onChange={(e) => setNoteTitle(e.target.value)}
                className="bg-transparent font-semibold text-white focus:outline-none border-b border-transparent focus:border-emerald-400 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-300">
              <CheckCircle className="h-4 w-4 text-emerald-400" /> Auto-saved
            </div>
          </div>

          <CardContent className="p-6 md:p-8 space-y-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-emerald-900/60 mb-2 block">
                Markdown Editor
              </label>
              <Textarea 
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="min-h-[160px] font-mono text-sm bg-emerald-50/30 border-emerald-200 text-emerald-950 focus-visible:ring-emerald-600 rounded-xl p-4"
                placeholder="Type your notes here..."
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-emerald-100">
              <div className="text-xs text-emerald-900/60 font-medium">
                💡 Tip: Use <code className="bg-emerald-100 px-1.5 py-0.5 rounded text-emerald-900">/</code> to insert slash commands.
              </div>
              <Button 
                onClick={handleSummarize} 
                disabled={isSummarizing}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md shadow-emerald-600/20"
              >
                {isSummarizing ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" /> AI Summarize Note
                  </>
                )}
              </Button>
            </div>

            {summary && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm animate-fade-in flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-emerald-900 mb-1">AuraNote AI Assistant</div>
                  <p className="text-emerald-950/80">{summary}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Pricing.tsx}
import React, { useState } from "react";
import { PRICING_TIERS } from "@/data/content";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-emerald-200 bg-emerald-50 text-emerald-800">
            Simple, Transparent Pricing
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold text-emerald-950 tracking-tight mb-4">
            Invest in your personal knowledge.
          </h2>
          <p className="text-lg text-emerald-950/70 mb-8">
            Start for free, upgrade when you need advanced AI and team collaboration.
          </p>

          {/* Billing Switch */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-emerald-50 border border-emerald-200">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                !annual 
                  ? "bg-white text-emerald-950 shadow-sm" 
                  : "text-emerald-900/70 hover:text-emerald-950"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                annual 
                  ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/30" 
                  : "text-emerald-900/70 hover:text-emerald-950"
              }`}
            >
              Annual Billing
              <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                annual ? "bg-emerald-500 text-white" : "bg-emerald-200 text-emerald-900"
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier, idx) => {
            const currentPrice = annual ? tier.priceAnnual : tier.priceMonthly;
            return (
              <Card 
                key={idx} 
                className={`relative flex flex-col justify-between rounded-3xl transition-all duration-300 ${
                  tier.popular 
                    ? "border-2 border-emerald-600 shadow-2xl shadow-emerald-950/15 bg-gradient-to-b from-emerald-50/5 via-white to-white lg:-translate-y-2" 
                    : "border-emerald-900/10 bg-white hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/5"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </div>
                )}

                <CardHeader className="p-8 pb-4">
                  <div className="font-bold text-xl text-emerald-950 mb-2">{tier.name}</div>
                  <CardDescription className="text-emerald-900/70 text-sm min-h-[40px]">
                    {tier.description}
                  </CardDescription>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-extrabold text-emerald-950">
                      ${currentPrice}
                    </span>
                    <span className="text-sm font-medium text-emerald-900/60">
                      / month {annual && currentPrice > 0 ? "billed annually" : ""}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="p-8 pt-4 flex-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-950/50 mb-4">
                    What&apos;s included:
                  </div>
                  <ul className="space-y-3">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-emerald-900/80">
                        <div className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="p-8 pt-0">
                  <Button 
                    className={`w-full h-12 rounded-xl font-semibold text-base shadow-sm ${
                      tier.popular 
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25" 
                        : "bg-emerald-950 hover:bg-emerald-900 text-white"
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

```tsx{path=src/components/Testimonials.tsx}
import React from "react";
import { TESTIMONIALS, FAQS } from "@/data/content";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MessageSquare } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function Testimonials() {
  return (
    <section className="py-24 bg-emerald-50/30 border-t border-emerald-900/10">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Testimonials Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-emerald-200 bg-emerald-50 text-emerald-800">
            Loved by Thinkers
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold text-emerald-950 tracking-tight mb-4">
            Trusted by creators worldwide.
          </h2>
          <p className="text-lg text-emerald-950/70">
            See how authors, engineers, and designers use AuraNote to amplify their productivity.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
          {TESTIMONIALS.map((t, idx) => (
            <Card key={idx} className="border-emerald-900/10 bg-white shadow-lg shadow-emerald-950/5 rounded-2xl p-8 flex flex-col justify-between">
              <CardContent className="p-0 space-y-6">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-emerald-950/90 text-base leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-emerald-100">
                  <Avatar className="h-12 w-12 border-2 border-emerald-200">
                    <AvatarImage src={t.avatar} alt={t.author} />
                    <AvatarFallback className="bg-emerald-100 text-emerald-800 font-bold">
                      {t.author[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-emerald-950 text-sm">{t.author}</div>
                    <div className="text-xs text-emerald-900/60">{t.role}, {t.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Got Questions?
            </span>
            <h3 className="text-3xl font-extrabold text-emerald-950 mt-3">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="bg-white border border-emerald-200 rounded-2xl px-6 data-[state=open]:border-emerald-500 transition-colors">
                <AccordionTrigger className="text-base font-semibold text-emerald-950 hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-emerald-900/70 text-sm pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Footer.tsx}
import React from "react";
import { Sparkles, Twitter, Github, Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-100 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Newsletter Callout */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 to-teal-900 border border-emerald-700/50 p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Stay ahead of the curve</h3>
            <p className="text-emerald-200/80 text-sm md:text-base">
              Join 45,000+ thinkers receiving our weekly newsletter on knowledge management and productivity.
            </p>
          </div>
          <div className="flex w-full md:w-auto items-center gap-2">
            <Input 
              placeholder="Enter your email" 
              className="bg-emerald-950/80 border-emerald-700 text-white placeholder:text-emerald-400/50 h-12 rounded-xl min-w-[260px]"
            />
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold h-12 px-6 rounded-xl shrink-0">
              Subscribe <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-16 border-b border-emerald-900">
          
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Aura<span className="text-emerald-400">Note</span>
              </span>
            </div>
            <p className="text-emerald-300/70 text-sm max-w-sm leading-relaxed">
              The next-generation second brain for deep thinkers, researchers, and modern engineering teams.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="h-9 w-9 rounded-lg bg-emerald-900 flex items-center justify-center text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-lg bg-emerald-900 flex items-center justify-center text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-lg bg-emerald-900 flex items-center justify-center text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-semibold text-white text-sm uppercase tracking-wider">Product</div>
            <ul className="space-y-2.5 text-sm text-emerald-300/80">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Interactive Demo</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="font-semibold text-white text-sm uppercase tracking-wider">Resources</div>
            <ul className="space-y-2.5 text-sm text-emerald-300/80">
              <li><a href="#" className="hover:text-white transition-colors">Community Forum</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Knowledge Graphs 101</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Notion Importer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Obsidian Migration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="font-semibold text-white text-sm uppercase tracking-wider">Company</div>
            <ul className="space-y-2.5 text-sm text-emerald-300/80">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers <span className="bg-emerald-500 text-emerald-950 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1">We&apos;re Hiring</span></a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-400/60">
          <div>&copy; {new Date().getFullYear()} AuraNote Inc. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
```

```tsx{path=src/App.tsx}
import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-emerald-950 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <InteractiveDemo />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
```