tsx{path=src/App.tsx}
import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, Linkedin, ExternalLink, Code2, Terminal, Palette } from "lucide-react";

export default function Portfolio() {
  const projects = [
    { title: "Nebula Dashboard", desc: "Real-time analytics platform with custom visualization engine.", tags: ["React", "Recharts", "TypeScript"] },
    { title: "FlowState Tasker", desc: "Minimalist productivity tool focused on deep work sessions.", tags: ["Next.js", "Tailwind", "Framer"] },
    { title: "Echo API Gateway", desc: "High-performance middleware for microservices architecture.", tags: ["Node.js", "Redis", "Docker"] },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-teal-200">
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight text-teal-900">dev.folio</span>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm">Projects</Button>
            <Button variant="ghost" size="sm">Contact</Button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        <section className="mb-24">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-slate-950 mb-6">
            Building digital <br />
            <span className="text-teal-600">experiences</span> that matter.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mb-8 leading-relaxed">
            I'm a full-stack developer passionate about clean code, intuitive UI, and scalable architecture. Currently crafting solutions at the intersection of design and engineering.
          </p>
          <div className="flex gap-4">
            <Button className="bg-teal-600 hover:bg-teal-700 rounded-full px-8">View Work</Button>
            <Button variant="outline" className="rounded-full px-8">Get in Touch</Button>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold mb-6">Technical Arsenal</h2>
            <div className="space-y-4">
              {[
                { icon: Code2, label: "Frontend", items: "React, TypeScript, Tailwind" },
                { icon: Terminal, label: "Backend", items: "Node.js, PostgreSQL, Redis" },
                { icon: Palette, label: "Design", items: "Figma, Framer, UI/UX" },
              ].map((skill, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <skill.icon className="w-5 h-5 text-teal-600" />
                    <span className="font-semibold">{skill.label}</span>
                  </div>
                  <p className="text-sm text-slate-500">{skill.items}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Featured Projects</h2>
            <div className="grid gap-4">
              {projects.map((p, i) => (
                <Card key={i} className="hover:shadow-md transition-shadow border-slate-100">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{p.title}</CardTitle>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <CardDescription>{p.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex gap-2">
                    {p.tags.map(t => <Badge key={t} variant="secondary" className="bg-teal-50 text-teal-700 hover:bg-teal-100">{t}</Badge>)}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-2">Let's collaborate</h2>
            <p className="text-slate-600 mb-8">Have a project in mind? Let's build something extraordinary together.</p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Name" />
                <Input placeholder="Email" type="email" />
              </div>
              <Textarea placeholder="Tell me about your project..." className="min-h-32" />
              <Button className="w-full bg-slate-900 hover:bg-slate-800">Send Message</Button>
            </form>
          </div>
        </section>

        <footer className="mt-24 pt-8 border-t flex justify-between items-center text-slate-400 text-sm">
          <p>© 2024 Dev Portfolio</p>
          <div className="flex gap-4">
            <Github className="w-5 h-5 hover:text-teal-600 cursor-pointer" />
            <Linkedin className="w-5 h-5 hover:text-teal-600 cursor-pointer" />
            <Mail className="w-5 h-5 hover:text-teal-600 cursor-pointer" />
          </div>
        </footer>
      </main>
    </div>
  );
}
