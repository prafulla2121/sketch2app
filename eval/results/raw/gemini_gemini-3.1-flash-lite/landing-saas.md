tsx{path=src/App.tsx}
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ShieldCheck, Sparkles, Check } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-teal-700 tracking-tight">NoteFlow</div>
          <div className="flex gap-4">
            <Button variant="ghost">Login</Button>
            <Button className="bg-teal-600 hover:bg-teal-700">Get Started</Button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero */}
        <section className="text-center py-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-slate-950">
            Capture your thoughts, <br />
            <span className="text-teal-600">at the speed of light.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            The minimalist note-taking app designed for thinkers, creators, and doers. Organize your life without the clutter.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 px-8">Start Writing Free</Button>
            <Button size="lg" variant="outline">View Demo</Button>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 grid md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Lightning Fast", desc: "Built for speed. Open, type, and save in milliseconds." },
            { icon: ShieldCheck, title: "End-to-End Secure", desc: "Your thoughts are yours alone. Encrypted by default." },
            { icon: Sparkles, title: "AI-Powered", desc: "Smart suggestions to help you structure your ideas." }
          ].map((f, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4">
                  <f.icon size={24} />
                </div>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription>{f.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        {/* Pricing */}
        <section className="py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Simple, transparent pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Starter", price: "$0", features: ["Basic notes", "1GB storage", "Web access"] },
              { name: "Pro", price: "$9", features: ["Unlimited notes", "10GB storage", "Offline mode", "AI Assist"] },
              { name: "Team", price: "$29", features: ["Everything in Pro", "Shared spaces", "Team analytics"] }
            ].map((tier, i) => (
              <Card key={i} className={`flex flex-col ${i === 1 ? 'border-teal-500 shadow-lg' : ''}`}>
                <CardHeader>
                  <CardTitle>{tier.name}</CardTitle>
                  <div className="text-4xl font-bold py-4">{tier.price}<span className="text-sm font-normal text-slate-500">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  {tier.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-teal-600" /> {f}
                    </div>
                  ))}
                  <Button className={`w-full mt-8 ${i === 1 ? 'bg-teal-600' : 'bg-slate-900'}`}>Choose Plan</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
          © 2025 NoteFlow Inc. All rights reserved. Built for the future of thinking.
        </div>
      </footer>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}