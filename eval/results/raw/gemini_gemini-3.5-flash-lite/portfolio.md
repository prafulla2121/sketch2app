```tsx{path=src/types/index.ts}
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  metrics: string;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
```

```tsx{path=src/data/portfolioData.ts}
import { Project, SkillCategory, Testimonial } from "@/types";

export const developerInfo = {
  name: "Alex Rivera",
  title: "Senior Full-Stack Engineer & UI Architect",
  location: "San Francisco, CA",
  status: "Available for select freelance & full-time roles",
  bio: "I craft lightning-fast web applications, immersive user interfaces, and robust backend systems with a relentless focus on performance and delightful design.",
  about: "With over 7 years of experience in building scalable web products, I bridge the gap between complex engineering architectures and fluid, human-centered interfaces. When I'm not pushing code, you'll find me contributing to open-source UI libraries or brewing specialty pour-overs.",
  stats: [
    { label: "Years Experience", value: "7+" },
    { label: "Shipped Projects", value: "35+" },
    { label: "GitHub Contributions", value: "2,400+" },
    { label: "Client Satisfaction", value: "100%" },
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "alex.rivera.dev@example.com",
  },
};

export const projectsData: Project[] = [
  {
    id: "1",
    title: "OmniFlow AI - Workflow Automation",
    description: "An AI-powered visual workflow builder connecting LLMs with enterprise APIs in real-time.",
    longDescription: "OmniFlow empowers non-technical teams to orchestrate complex multi-step AI agents and automations with a drag-and-drop canvas. Built with React, TypeScript, Tailwind CSS, and a high-performance custom state engine.",
    tags: ["React", "TypeScript", "Tailwind", "Zustand", "OpenAI API"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    metrics: "+42% efficiency boost for beta users",
  },
  {
    id: "2",
    title: "Vortex Design System",
    description: "Accessible, themeable, high-performance component library built for modern web products.",
    longDescription: "A comprehensive design system featuring 45+ headless-powered accessible components with full token support, dark mode out of the box, and zero runtime CSS overhead.",
    tags: ["Design System", "Radix UI", "Tailwind", "Storybook", "TypeScript"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    metrics: "Used by 12+ enterprise startups",
  },
  {
    id: "3",
    title: "CryptoPulse Analytics",
    description: "Real-time cryptocurrency portfolio tracker and decentralized exchange sentiment analyzer.",
    longDescription: "High-frequency dashboard visualizing WebSocket data streams across 500+ token pairs with predictive volatility alerts and customizable widget grids.",
    tags: ["React", "WebSockets", "Recharts", "Node.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    metrics: "$14M+ volume tracked daily",
  },
  {
    id: "4",
    title: "SentryDoc Markdown Editor",
    description: "A distraction-free, zero-latency local-first markdown workspace with cloud sync.",
    longDescription: "Engineered with local-first IndexedDB storage and CRDTs for seamless offline editing, instant search, and markdown export customization.",
    tags: ["TypeScript", "IndexedDB", "Tailwind", "Wasm", "React"],
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    metrics: "Sub-5ms keystroke latency",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend Architecture",
    skills: [
      { name: "React / Next.js", level: 95, icon: "Code2" },
      { name: "TypeScript", level: 90, icon: "FileCode" },
      { name: "Tailwind CSS", level: 95, icon: "Palette" },
      { name: "State Management (Zustand/Redux)", level: 88, icon: "Cpu" },
    ],
  },
  {
    name: "Backend & Systems",
    skills: [
      { name: "Node.js / Express", level: 85, icon: "Server" },
      { name: "PostgreSQL / Prisma", level: 80, icon: "Database" },
      { name: "REST & GraphQL APIs", level: 88, icon: "Network" },
      { name: "Docker & CI/CD", level: 75, icon: "Box" },
    ],
  },
  {
    name: "Tools & Practices",
    skills: [
      { name: "Git & GitHub Actions", level: 90, icon: "GitBranch" },
      { name: "UI/UX & Figma", level: 82, icon: "Layout" },
      { name: "Web Performance Tuning", level: 88, icon: "Zap" },
      { name: "Jest / Vitest / Playwright", level: 80, icon: "ShieldCheck" },
    ],
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    quote: "Alex is that rare engineer who combines deep systems architecture knowledge with an immaculate eye for visual design. Our app's conversion rate jumped 30% after the redesign.",
    author: "Sarah Lin",
    role: "VP of Product",
    company: "Nexus AI",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    quote: "Working with Alex was a breeze. Delivered our MVP two weeks ahead of schedule with zero tech debt and pristine documentation.",
    author: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "Vortex Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
];
```

```tsx{path=src/components/Navbar.tsx}
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Code2, Github, Linkedin, Menu, X, Sparkles } from "lucide-react";
import { developerInfo } from "@/data/portfolioData";

interface NavbarProps {
  onContactClick: () => void;
}

export function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur-md border-b border-emerald-500/20 shadow-lg shadow-emerald-950/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2.5 group text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-colors shadow-sm">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-slate-100 tracking-tight text-lg group-hover:text-emerald-400 transition-colors">
              {developerInfo.name}
            </span>
            <span className="block text-xs text-emerald-400/80 font-medium">
              Full-Stack Architect
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-800/60 border border-slate-700/60 px-4 py-1.5 rounded-full shadow-inner backdrop-blur-sm">
          <button
            onClick={() => scrollToSection("about")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            Testimonials
          </button>
        </nav>

        {/* Action button & Socials */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={developerInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-emerald-400 transition-colors rounded-lg hover:bg-slate-800/80"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={developerInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-emerald-400 transition-colors rounded-lg hover:bg-slate-800/80"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <Button
            onClick={onContactClick}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold shadow-md shadow-emerald-500/20 transition-all hover:shadow-emerald-500/40 rounded-xl cursor-pointer gap-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            Let's Talk
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900/95 border-b border-slate-800 p-6 shadow-xl backdrop-blur-xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => scrollToSection("about")}
            className="text-left py-2 px-3 text-slate-200 font-medium hover:bg-slate-800 rounded-lg"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="text-left py-2 px-3 text-slate-200 font-medium hover:bg-slate-800 rounded-lg"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-left py-2 px-3 text-slate-200 font-medium hover:bg-slate-800 rounded-lg"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="text-left py-2 px-3 text-slate-200 font-medium hover:bg-slate-800 rounded-lg"
          >
            Testimonials
          </button>
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex gap-2">
              <a
                href={developerInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-slate-400 hover:text-emerald-400 bg-slate-800/80 rounded-lg"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={developerInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-slate-400 hover:text-emerald-400 bg-slate-800/80 rounded-lg"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold gap-2"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              Let's Talk
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
```

```tsx{path=src/components/Hero.tsx}
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Download, Terminal, CheckCircle2, Flame } from "lucide-react";
import { developerInfo } from "@/data/portfolioData";

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

export function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const handleDownloadResume = () => {
    // Simulated resume download
    const element = document.createElement("a");
    const file = new Blob([
      `# ${developerInfo.name}\n${developerInfo.title}\n\n${developerInfo.bio}\n\nSkills: React, TypeScript, Node.js, Tailwind`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Alex_Rivera_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-slate-950">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Intro Text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {developerInfo.status}
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-100 tracking-tight leading-[1.1] mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">{developerInfo.name}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed mb-8">
              {developerInfo.bio}
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button
                onClick={onProjectsClick}
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-7 h-12 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all cursor-pointer gap-2"
              >
                Explore Projects
                <ArrowUpRight className="w-5 h-5" />
              </Button>

              <Button
                onClick={onContactClick}
                size="lg"
                variant="outline"
                className="border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-semibold px-7 h-12 rounded-xl transition-all cursor-pointer"
              >
                Let's Collaborate
              </Button>

              <Button
                onClick={handleDownloadResume}
                size="icon"
                variant="ghost"
                className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
                title="Download Resume"
              >
                <Download className="w-5 h-5" />
              </Button>
            </div>

            {/* Quick checkmarks */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 w-full">
              <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Production Ready Code</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Modern UI/UX Focus</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Scalable Architectures</span>
              </div>
            </div>
          </div>

          {/* Right Terminal / Interactive Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              
              <div className="relative bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
                {/* Window header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    <span>alex-stack.config.ts</span>
                  </div>
                </div>

                {/* Code body */}
                <div className="font-mono text-xs sm:text-sm text-slate-300 space-y-2 overflow-x-auto py-2">
                  <p><span className="text-purple-400">const</span> <span className="text-emerald-300">developer</span> = &#123;</p>
                  <p className="pl-4"><span className="text-blue-400">name</span>: <span className="text-amber-300">"{developerInfo.name}"</span>,</p>
                  <p className="pl-4"><span className="text-blue-400">role</span>: <span className="text-amber-300">"{developerInfo.title}"</span>,</p>
                  <p className="pl-4"><span className="text-blue-400">location</span>: <span className="text-amber-300">"{developerInfo.location}"</span>,</p>
                  <p className="pl-4"><span className="text-blue-400">stack</span>: [</p>
                  <p className="pl-8 text-emerald-400">"React", "TypeScript", "Next.js",</p>
                  <p className="pl-8 text-emerald-400">"TailwindCSS", "Node.js", "GraphQL"</p>
                  <p className="pl-4">],</p>
                  <p className="pl-4"><span className="text-blue-400">passion</span>: <span className="text-amber-300">"Building pixel-perfect web apps"</span>,</p>
                  <p className="pl-4"><span className="text-blue-400">status</span>: <span className="text-emerald-300">"Ready for impact 🚀"</span></p>
                  <p>&#125;;</p>
                </div>

                {/* Stats Grid inside card */}
                <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-800">
                  {developerInfo.stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 text-center">
                      <div className="text-2xl font-bold text-emerald-400 tracking-tight font-mono">{stat.value}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/AboutSection.tsx}
import { developerInfo } from "@/data/portfolioData";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Cpu, Globe, Rocket, UserCheck } from "lucide-react";

export function AboutSection() {
  const highlights = [
    {
      icon: <Code2 className="w-6 h-6 text-emerald-400" />,
      title: "Clean Architecture",
      description: "Writing maintainable, modular, and robust codebases that scale effortlessly.",
    },
    {
      icon: <Globe className="w-6 h-6 text-cyan-400" />,
      title: "Performance First",
      description: "Obsessed with sub-second page loads, efficient bundle sizes, and optimal CWV scores.",
    },
    {
      icon: <UserCheck className="w-6 h-6 text-amber-400" />,
      title: "User Centered UI",
      description: "Crafting polished micro-interactions and accessible components that users adore.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-purple-400" />,
      title: "Fast Execution",
      description: "Turning rough product requirements into production-ready features at high velocity.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900/50 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 uppercase tracking-wider">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Engineering experiences with purpose & precision
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold text-slate-200">
              Hello again! I'm Alex. Here's my story in tech.
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              {developerInfo.about}
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              Whether I'm architecting a complex state machine for an AI dashboard or refining design token systems, I care deeply about the craft. I believe software should be as delightful to use as it is robust under the hood.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["TypeScript", "React 19", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Docker", "UI Design"].map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-emerald-300 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <Card key={idx} className="bg-slate-900 border-slate-800 hover:border-emerald-500/40 transition-all duration-300 shadow-lg group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center mb-4 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-slate-100 text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/ProjectModal.tsx}
import { Project } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Sparkles, TrendingUp, X } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-slate-100 p-0 overflow-hidden shadow-2xl">
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold backdrop-blur-md">
                <TrendingUp className="w-3.5 h-3.5" />
                {project.metrics}
              </span>
            </div>
            <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {project.title}
            </DialogTitle>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-2">
              Overview
            </h4>
            <DialogDescription className="text-slate-300 text-base leading-relaxed">
              {project.longDescription}
            </DialogDescription>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-2">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700/80 text-xs font-medium text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                asChild
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold gap-2 cursor-pointer"
              >
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  Live Preview
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-slate-200 gap-2 cursor-pointer"
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  Source Code
                  <Github className="w-4 h-4" />
                </a>
              </Button>
            </div>
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/ProjectsSection.tsx}
import { useState } from "react";
import { projectsData } from "@/data/portfolioData";
import { Project } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight, Sparkles, Filter } from "lucide-react";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract all unique tags
  const allTags = ["All", ...Array.from(new Set(projectsData.flatMap((p) => p.tags)))];

  const filteredProjects = selectedTag === "All"
    ? projectsData
    : projectsData.filter((p) => p.tags.includes(selectedTag));

  const handleCardClick = (project: Project) => {
    setActiveProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 uppercase tracking-wider">
              Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Featured Works & Case Studies
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 max-w-full no-scrollbar">
            <Filter className="w-4 h-4 text-emerald-400 shrink-0 mr-1 hidden sm:block" />
            {allTags.slice(0, 6).map((tag, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all shrink-0 cursor-pointer ${
                  selectedTag === tag
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20"
                    : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleCardClick(project)}
              className="group cursor-pointer"
            >
              <Card className="bg-slate-900 border-slate-800 hover:border-emerald-500/40 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-emerald-950/30 flex flex-col h-full rounded-2xl">
                
                {/* Image Container */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                  
                  {project.featured && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-slate-950 font-bold text-xs shadow-lg backdrop-blur-md">
                      <Sparkles className="w-3 h-3 fill-slate-950" />
                      Featured
                    </span>
                  )}

                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700/60 text-emerald-400 font-mono text-xs shadow-lg backdrop-blur-md">
                    {project.metrics}
                  </span>
                </div>

                {/* Content */}
                <CardHeader className="p-6 pb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                </CardHeader>

                <CardContent className="p-6 pt-2 flex-grow space-y-4">
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0 border-t border-slate-800/60 flex items-center justify-between mt-auto">
                  <span className="text-xs text-emerald-400/80 font-medium group-hover:underline">
                    View full case study →
                  </span>
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-emerald-400 transition-colors rounded-lg hover:bg-slate-800"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-emerald-400 transition-colors rounded-lg hover:bg-slate-800"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </CardFooter>

              </Card>
            </div>
          ))}
        </div>

      </div>

      <ProjectModal
        project={activeProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
```

```tsx{path=src/components/SkillsSection.tsx}
import { skillCategories } from "@/data/portfolioData";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code2, Cpu, Database, GitBranch, Layout, Network, Palette, Server, ShieldCheck, Zap, FileCode } from "lucide-react";

export function SkillsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2": return <Code2 className="w-5 h-5 text-emerald-400" />;
      case "FileCode": return <FileCode className="w-5 h-5 text-cyan-400" />;
      case "Palette": return <Palette className="w-5 h-5 text-purple-400" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-amber-400" />;
      case "Server": return <Server className="w-5 h-5 text-emerald-400" />;
      case "Database": return <Database className="w-5 h-5 text-cyan-400" />;
      case "Network": return <Network className="w-5 h-5 text-indigo-400" />;
      case "Box": return <Cpu className="w-5 h-5 text-rose-400" />;
      case "GitBranch": return <GitBranch className="w-5 h-5 text-amber-400" />;
      case "Layout": return <Layout className="w-5 h-5 text-purple-400" />;
      case "Zap": return <Zap className="w-5 h-5 text-yellow-400" />;
      case "ShieldCheck": return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default: return <Code2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-900/40 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 uppercase tracking-wider">
            Expertise & Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Technical Proficiency & Skills
          </h2>
          <p className="text-slate-400 text-base mt-4">
            A comprehensive overview of the tools, frameworks, and methodologies I leverage daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <Card key={idx} className="bg-slate-900 border-slate-800 shadow-xl rounded-2xl flex flex-col h-full">
              <CardContent className="p-6 sm:p-8 flex-grow space-y-6">
                <h3 className="text-xl font-bold text-slate-100 pb-4 border-b border-slate-800 flex items-center justify-between">
                  {category.name}
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                    0{idx + 1}
                  </span>
                </h3>

                <div className="space-y-5">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2.5 font-medium text-slate-200">
                          {getIcon(skill.icon)}
                          <span>{skill.name}</span>
                        </div>
                        <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Badge ticker / highlights */}
        <div className="mt-16 bg-slate-950 border border-slate-800 rounded-2xl p-8 shadow-xl text-center">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">
            Core Methodologies & Environment
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Agile / Scrum", "Test-Driven Development", "Responsive Design",
              "RESTful Architecture", "Component-Driven Development", "SEO Optimization",
              "Web Accessibility (a11y)", "Clean Code Architecture", "CI/CD Pipelines"
            ].map((item, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/TestimonialsSection.tsx}
import { testimonialsData } from "@/data/portfolioData";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 uppercase tracking-wider">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            What Collaborators Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((item) => (
            <Card key={item.id} className="bg-slate-900 border-slate-800 shadow-xl rounded-2xl flex flex-col justify-between">
              <CardContent className="p-8 space-y-6">
                <Quote className="w-10 h-10 text-emerald-500/30" />
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed italic">
                  "{item.quote}"
                </p>
                
                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/40"
                  />
                  <div>
                    <h4 className="font-bold text-slate-100 text-base">{item.author}</h4>
                    <p className="text-xs text-emerald-400 font-medium">
                      {item.role} at <span className="text-slate-300">{item.company}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/ContactSection.tsx}
import { useState } from "react";
import { developerInfo } from "@/data/portfolioData";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Send, CheckCircle2, Sparkles, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Message sent successfully! I'll get back to you shortly.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900/50 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 uppercase tracking-wider">
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Let's build something extraordinary together
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Have a project in mind, a job opportunity, or just want to chat tech? Drop me a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-slate-900 border-slate-800 shadow-xl rounded-2xl overflow-hidden">
              <CardContent className="p-8 space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-2">Contact Information</h3>
                  <p className="text-slate-400 text-sm">
                    Fill out the form or reach out directly through my contact channels.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Email Me</h4>
                      <a href={`mailto:${developerInfo.socials.email}`} className="text-slate-200 hover:text-emerald-400 font-medium transition-colors text-sm sm:text-base">
                        {developerInfo.socials.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Location</h4>
                      <p className="text-slate-200 font-medium text-sm sm:text-base">
                        {developerInfo.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>Response Time</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    I typically respond within 24 hours on business days. Looking forward to connecting!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Card className="bg-slate-900 border-slate-800 shadow-xl rounded-2xl">
              <CardContent className="p-8 sm:p-10">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-100">Message Sent!</h3>
                    <p className="text-slate-400 max-w-md mx-auto text-sm">
                      Thank you for reaching out. Your message has been received, and I'll be in touch very soon.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="mt-4 border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-300 text-sm font-medium">
                          Your Name <span className="text-emerald-400">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Jane Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-slate-950 border-slate-800 text-slate-100 focus-visible:border-emerald-500 h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-300 text-sm font-medium">
                          Email Address <span className="text-emerald-400">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="jane@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="bg-slate-950 border-slate-800 text-slate-100 focus-visible:border-emerald-500 h-11 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-slate-300 text-sm font-medium">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Project Inquiry / Full-time Opportunity"
                        value={formData.subject}
                        onChange={handleChange}
                        className="bg-slate-950 border-slate-800 text-slate-100 focus-visible:border-emerald-500 h-11 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-slate-300 text-sm font-medium">
                        Message <span className="text-emerald-400">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project, timeline, or requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="bg-slate-950 border-slate-800 text-slate-100 focus-visible:border-emerald-500 rounded-xl resize-none p-4"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold h-12 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all cursor-pointer gap-2"
                    >
                      {isSubmitting ? (
                        <>Sending Message...</>
                      ) : (
                        <>
                          <Send className="w-4 h-4 fill-slate-950" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Footer.tsx}
import { developerInfo } from "@/data/portfolioData";
import { Code2, Github, Linkedin, Twitter, Heart } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-slate-200 text-base">
              {developerInfo.name}
            </span>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={developerInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={developerInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={developerInfo.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 transition-colors"
          >
            <Twitter className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="text-xs text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer font-medium"
        >
          Back to top ↑
        </button>

      </div>
    </footer>
  );
}
```

```tsx{path=src/App.tsx}
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

export function App() {
  const scrollToContact = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const projectsElem = document.getElementById("projects");
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Navbar onContactClick={scrollToContact} />
      <main>
        <Hero onContactClick={scrollToContact} onProjectsClick={scrollToProjects} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
```