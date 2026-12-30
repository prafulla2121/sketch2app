```tsx{path=src/types.ts}
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  github: string;
  featured: boolean;
  metrics?: string;
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "DevOps & Tools" | "Design";
  level: number; // 1-100
  iconName: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skillsUsed: string[];
}
```

```tsx{path=src/data/portfolioData.ts}
import { Project, Skill, Experience } from "@/types";

export const developerInfo = {
  name: "Alex Rivera",
  title: "Senior Full Stack Engineer & UI Architect",
  tagline: "Crafting performant web experiences with precision, empathy, and obsessive design polish.",
  bio: "I'm a full-stack engineer with over 6 years of experience building scalable web applications, design systems, and cloud-native services. When I'm not writing TypeScript, you can find me experimenting with generative WebGL shaders or contributing to open-source UI libraries.",
  location: "San Francisco, CA (Open to Remote)",
  email: "alex.rivera.dev@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
  yearsOfExperience: 6,
  projectsCompleted: 34,
  coffeeCount: 1420,
};

export const projectsData: Project[] = [
  {
    id: "1",
    title: "OmniFlow AI Workspace",
    description: "An AI-powered collaborative canvas for product teams to brainstorm, wireframe, and auto-generate React components in real-time.",
    tags: ["React", "TypeScript", "Tailwind CSS", "OpenAI API", "WebSockets"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    link: "https://example.com",
    github: "https://github.com",
    featured: true,
    metrics: "40k+ Active Users",
  },
  {
    id: "2",
    title: "PulseMetrics Cloud Dashboard",
    description: "High-frequency serverless telemetry dashboard with custom SVG charting, anomaly detection alerts, and dark mode support.",
    tags: ["Next.js", "Recharts", "Node.js", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    link: "https://example.com",
    github: "https://github.com",
    featured: true,
    metrics: "99.99% Uptime Monitored",
  },
  {
    id: "3",
    title: "Knit Design System",
    description: "Accessible, token-driven component library used across 12 enterprise financial apps with zero layout shift guarantees.",
    tags: ["React", "Radix UI", "Tailwind CSS", "Storybook", "NPM"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    link: "https://example.com",
    github: "https://github.com",
    featured: true,
    metrics: "12 Enterprise Apps",
  },
  {
    id: "4",
    title: "Vortex E-Commerce Engine",
    description: "Lightning-fast headless e-commerce storefront with optimistic cart updates, stripe checkout, and instant algolia search.",
    tags: ["TypeScript", "GraphQL", "Stripe", "Tailwind CSS", "Redis"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    link: "https://example.com",
    github: "https://github.com",
    featured: false,
    metrics: "2.1s Avg Load Time",
  },
  {
    id: "5",
    title: "HyperSync CLI Tool",
    description: "Developer utility for synchronizing environment variables across multi-region cloud providers with AES-256 encryption.",
    tags: ["Node.js", "TypeScript", "Commander", "AWS SDK"],
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800",
    link: "https://example.com",
    github: "https://github.com",
    featured: false,
    metrics: "1.2k GitHub Stars",
  },
];

export const skillsData: Skill[] = [
  { name: "React & Next.js", category: "Frontend", level: 95, iconName: "Code" },
  { name: "TypeScript", category: "Frontend", level: 92, iconName: "FileCode" },
  { name: "Tailwind CSS", category: "Frontend", level: 98, iconName: "Palette" },
  { name: "Node.js / Express", category: "Backend", level: 85, iconName: "Server" },
  { name: "PostgreSQL & Prisma", category: "Backend", level: 80, iconName: "Database" },
  { name: "GraphQL & REST APIs", category: "Backend", level: 88, iconName: "Network" },
  { name: "Docker & Kubernetes", category: "DevOps & Tools", level: 75, iconName: "Box" },
  { name: "AWS & Vercel", category: "DevOps & Tools", level: 82, iconName: "Cloud" },
  { name: "Git & CI/CD Pipelines", category: "DevOps & Tools", level: 90, iconName: "GitBranch" },
  { name: "UI/UX Prototyping (Figma)", category: "Design", level: 85, iconName: "Layout" },
  { name: "Accessibility (WCAG 2.1)", category: "Design", level: 90, iconName: "Eye" },
];

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    role: "Senior Frontend Architect",
    company: "Veloce Cloud Solutions",
    period: "2022 — Present",
    description: [
      "Led migration of legacy monolithic web app to Next.js micro-frontends, improving Core Web Vitals by 45%.",
      "Mentored a team of 8 frontend engineers and established rigorous TypeScript & testing standards.",
      "Spearheaded the creation of the company's internal design system used by 50+ engineers.",
    ],
    skillsUsed: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Jest"],
  },
  {
    id: "exp-2",
    role: "Full Stack Engineer",
    company: "Nexus FinTech Labs",
    period: "2020 — 2022",
    description: [
      "Built real-time cryptocurrency trading charts and order books processing 5,000+ events per second via WebSockets.",
      "Optimized PostgreSQL queries and database indexing, reducing API response times by 60%.",
      "Integrated secure OAuth2 authentication and multi-factor verification flows.",
    ],
    skillsUsed: ["TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Redis"],
  },
  {
    id: "exp-3",
    role: "UI/UX Developer",
    company: "PixelCraft Agency",
    period: "2018 — 2020",
    description: [
      "Designed and developed over 20 bespoke marketing websites and e-commerce portals for global brands.",
      "Collaborated closely with clients to translate brand guidelines into pixel-perfect responsive interfaces.",
    ],
    skillsUsed: ["JavaScript", "HTML5/CSS3", "Figma", "Sass", "Webpack"],
  },
];
```

```tsx{path=src/components/Navbar.tsx}
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Code2, Sparkles, Menu, X, ArrowUpRight } from "lucide-react";
import { developerInfo } from "@/data/portfolioData";

export function Navbar() {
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
          ? "bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/30 group-hover:scale-105 transition-transform">
            <Code2 className="h-5 w-5" />
          </div>
          <div>
            <span className="font-bold text-slate-100 tracking-tight text-lg group-hover:text-emerald-400 transition-colors">
              {developerInfo.name}
            </span>
            <span className="block text-xs text-slate-400 font-mono">
              Full Stack Architect
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-800/50 backdrop-blur-sm border border-slate-700/60 px-4 py-1.5 rounded-full shadow-inner">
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
            onClick={() => scrollToSection("experience")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            Experience
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-700/50 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            onClick={() => scrollToSection("contact")}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20 rounded-xl transition-all hover:scale-105 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 mr-1.5" /> Let's Talk
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <button
            onClick={() => scrollToSection("projects")}
            className="text-left py-2 text-lg font-medium text-slate-200 hover:text-emerald-400"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-left py-2 text-lg font-medium text-slate-200 hover:text-emerald-400"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className="text-left py-2 text-lg font-medium text-slate-200 hover:text-emerald-400"
          >
            Experience
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-left py-2 text-lg font-medium text-slate-200 hover:text-emerald-400"
          >
            Contact
          </button>
          <Button
            onClick={() => scrollToSection("contact")}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold mt-2"
          >
            Let's Talk <ArrowUpRight className="ml-1 w-4 h-4" />
          </Button>
        </div>
      )}
    </header>
  );
}
```

```tsx{path=src/components/Hero.tsx}
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Github, Linkedin, Mail, MapPin, Terminal, Download, Sparkles, CheckCircle2 } from "lucide-react";
import { developerInfo } from "@/data/portfolioData";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-slate-950">
      {/* Background ambient glowing gradient orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-teal-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid overlay pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Available for select freelance & full-time roles
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-100 tracking-tight leading-[1.1] mb-6">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                {developerInfo.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-emerald-300/90 mb-4 font-mono">
              {developerInfo.title}
            </p>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
              {developerInfo.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Button
                onClick={scrollToProjects}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-7 py-6 rounded-xl shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 cursor-pointer text-base"
              >
                Explore Projects <ArrowDown className="ml-2 w-4 h-4 animate-bounce" />
              </Button>
              <Button
                onClick={scrollToContact}
                variant="outline"
                className="border-slate-700 bg-slate-900/50 hover:bg-slate-800 text-slate-200 px-6 py-6 rounded-xl transition-all hover:border-slate-500 cursor-pointer text-base"
              >
                Get in Touch
              </Button>
            </div>

            {/* Quick metadata badges */}
            <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-6 w-full">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 font-mono">Location</span>
                  <span className="text-sm font-semibold text-slate-200">San Francisco, CA</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 font-mono">Experience</span>
                  <span className="text-sm font-semibold text-slate-200">{developerInfo.yearsOfExperience}+ Years</span>
                </div>
              </div>

              <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 font-mono">Completed</span>
                  <span className="text-sm font-semibold text-slate-200">{developerInfo.projectsCompleted} Projects</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Avatar & Card Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative backdrop box */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-3xl blur-xl opacity-20 transform rotate-3 scale-105" />
              
              {/* Main Card */}
              <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl">
                
                {/* Header of card */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">alex.config.ts</span>
                </div>

                {/* Avatar container */}
                <div className="relative mb-6 group">
                  <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-800 relative">
                    <img
                      src={developerInfo.avatar}
                      alt={developerInfo.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale contrast-125 hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700 text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Full Stack Wizard
                      </span>
                    </div>
                  </div>
                </div>

                {/* Code snippet style info */}
                <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs text-slate-300 border border-slate-800/80 space-y-1.5 mb-6">
                  <p><span className="text-purple-400">const</span> <span className="text-emerald-400">developer</span> = &#123;</p>
                  <p className="pl-4">name: <span className="text-amber-300">"{developerInfo.name}"</span>,</p>
                  <p className="pl-4">stack: [<span className="text-amber-300">"React"</span>, <span className="text-amber-300">"TS"</span>, <span className="text-amber-300">"Node"</span>, <span className="text-amber-300">"Tailwind"</span>],</p>
                  <p className="pl-4">passion: <span className="text-amber-300">"Clean Code & Great UX"</span></p>
                  <p>&#125;;</p>
                </div>

                {/* Social links row */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <a
                      href={developerInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                      title="GitHub Profile"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={developerInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                      title="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${developerInfo.email}`}
                      className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                      title="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                    onClick={() => alert("Resume download simulated! PDF ready.")}
                  >
                    <Download className="w-3.5 h-3.5 mr-1" /> Resume.pdf
                  </Button>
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

```tsx{path=src/components/Projects.tsx}
import { useState } from "react";
import { projectsData } from "@/data/portfolioData";
import { Project } from "@/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Sparkles, Layers, Star } from "lucide-react";

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  // Extract all unique tags
  const allTags = ["All", ...Array.from(new Set(projectsData.flatMap((p) => p.tags)))];

  const filteredProjects = selectedTag === "All"
    ? projectsData
    : projectsData.filter((p) => p.tags.includes(selectedTag));

  return (
    <section id="projects" className="py-24 bg-slate-900/60 relative border-t border-slate-800/80">
      <div className="absolute inset-0 bg-[radial-gradient(#10b98110_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
              <Layers className="w-3.5 h-3.5" /> Featured Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Crafted with Precision
            </h2>
            <p className="text-slate-400 mt-2 max-w-xl text-base">
              Explore a curated selection of full-stack apps, developer tools, and design systems I've built.
            </p>
          </div>

          {/* Metrics summary chip */}
          <div className="mt-6 md:mt-0 flex items-center gap-3 bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <div className="text-xs">
              <span className="block font-bold text-slate-200">Production Ready</span>
              <span className="text-slate-400">High performance & responsive</span>
            </div>
          </div>
        </div>

        {/* Tag filter pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedTag === tag
                  ? "bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20"
                  : "bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="bg-slate-900 border-slate-800 hover:border-emerald-500/50 transition-all duration-300 group flex flex-col justify-between overflow-hidden shadow-xl rounded-2xl"
            >
              <div>
                {/* Project Image Box */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  
                  {project.metrics && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-700 text-xs font-mono text-emerald-400 shadow">
                      {project.metrics}
                    </span>
                  )}

                  {project.featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1 shadow">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                  )}
                </div>

                <CardHeader className="pt-5 pb-3">
                  <CardTitle className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-slate-400 text-sm leading-relaxed line-clamp-3 pt-1">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="pt-0 pb-5 border-t border-slate-800/60 flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-slate-800"
                >
                  <Github className="w-4 h-4" /> Code
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-500 transition-all py-2 px-4 rounded-xl shadow-md shadow-emerald-500/20 hover:scale-105"
                >
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Skills.tsx}
import { useState } from "react";
import { skillsData } from "@/data/portfolioData";
import { 
  Code, FileCode, Palette, Server, Database, Network, Box, Cloud, GitBranch, Layout, Eye, Cpu 
} from "lucide-react";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Frontend", "Backend", "DevOps & Tools", "Design"];

  const filteredSkills = activeCategory === "All"
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code": return <Code className="w-5 h-5 text-emerald-400" />;
      case "FileCode": return <FileCode className="w-5 h-5 text-emerald-400" />;
      case "Palette": return <Palette className="w-5 h-5 text-emerald-400" />;
      case "Server": return <Server className="w-5 h-5 text-emerald-400" />;
      case "Database": return <Database className="w-5 h-5 text-emerald-400" />;
      case "Network": return <Network className="w-5 h-5 text-emerald-400" />;
      case "Box": return <Box className="w-5 h-5 text-emerald-400" />;
      case "Cloud": return <Cloud className="w-5 h-5 text-emerald-400" />;
      case "GitBranch": return <GitBranch className="w-5 h-5 text-emerald-400" />;
      case "Layout": return <Layout className="w-5 h-5 text-emerald-400" />;
      case "Eye": return <Eye className="w-5 h-5 text-emerald-400" />;
      default: return <Cpu className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" /> Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Skills & Proficiency
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            A comprehensive breakdown of the frameworks, databases, and engineering tools I use daily.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 transition-all duration-300 group shadow-lg hover:shadow-emerald-500/5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform">
                    {getIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 text-base">{skill.name}</h3>
                    <span className="text-xs font-mono text-emerald-400/90">{skill.category}</span>
                  </div>
                </div>
                <span className="font-mono text-sm font-semibold text-slate-300">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000 group-hover:brightness-110"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Experience.tsx}
import { experienceData } from "@/data/portfolioData";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/60 relative border-t border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" /> Career Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Work Experience
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            A track record of delivering impact across high-growth startups and tech enterprises.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-slate-800 ml-4 sm:ml-8 space-y-12">
          {experienceData.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 sm:pl-10 group">
              
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 shadow-lg group-hover:scale-110 transition-transform">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl hover:border-emerald-500/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-emerald-300/90 font-medium text-base">{exp.company}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" /> {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800/80 text-xs font-mono text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
```

```tsx{path=src/components/Contact.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { developerInfo } from "@/data/portfolioData";
import { Mail, Send, CheckCircle2, MessageSquare, MapPin, Phone, Github, Linkedin, Twitter } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate async network request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" /> Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Let's Build Something Amazing
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Have a project in mind, a question about my work, or just want to say hi? Drop a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-slate-100 mb-4">Contact Information</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                I'm currently available for full-time roles, contract consulting, and interesting collaborative projects.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-emerald-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">Email Me</span>
                    <a href={`mailto:${developerInfo.email}`} className="text-sm font-semibold text-slate-200 hover:text-emerald-400 transition-colors">
                      {developerInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-emerald-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">Location</span>
                    <span className="text-sm font-semibold text-slate-200">{developerInfo.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">Response Time</span>
                    <span className="text-sm font-semibold text-slate-200">Within 24 Hours</span>
                  </div>
                </div>
              </div>

              {/* Social profiles */}
              <div className="mt-8 pt-8 border-t border-slate-800">
                <span className="block text-xs font-mono text-slate-400 mb-4">Profiles</span>
                <div className="flex items-center gap-3">
                  <a
                    href={developerInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl relative">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in-95">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">Message Sent Successfully!</h3>
                  <p className="text-slate-400 max-w-md text-sm">
                    Thank you for reaching out. I've received your message and will get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 bg-slate-800 hover:bg-slate-700 text-slate-200"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-300 font-medium text-xs font-mono">
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500 rounded-xl h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-300 font-medium text-xs font-mono">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500 rounded-xl h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-slate-300 font-medium text-xs font-mono">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      required
                      placeholder="Project Inquiry / Full-time Role"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500 rounded-xl h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-300 font-medium text-xs font-mono">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project, timeline, and goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500 rounded-xl resize-none p-4"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold h-12 rounded-xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] cursor-pointer text-base"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message <Send className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
```

```tsx{path=src/components/Footer.tsx}
import { Code2, Heart, ArrowUp } from "lucide-react";
import { developerInfo } from "@/data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold shadow-md">
            <Code2 className="h-4 w-4" />
          </div>
          <span className="font-bold text-slate-200 tracking-tight">
            {developerInfo.name}
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-xs font-mono text-slate-500">
            &copy; {new Date().getFullYear()} All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-500">
          Built with <Heart className="w-3.5 h-3.5 text-emerald-400 mx-1 fill-emerald-400" /> using React, TypeScript & Tailwind CSS.
        </div>

        <button
          onClick={scrollToTop}
          className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-2 group cursor-pointer"
          title="Scroll to top"
        >
          <span className="text-xs font-mono">Back to top</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
```

```tsx{path=src/App.tsx}
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
```