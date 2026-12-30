tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Rocket, Star, Trophy, RefreshCcw, CheckCircle2, XCircle } from "lucide-react";

const QUIZ_DATA = [
  {
    question: "Which planet is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Neptune", "Jupiter", "Saturn"],
    answer: "Jupiter",
  },
  {
    question: "Which galaxy is home to the Earth?",
    options: ["Andromeda", "Milky Way", "Sombrero", "Triangulum"],
    answer: "Milky Way",
  },
  {
    question: "What is the hottest planet in our solar system?",
    options: ["Mercury", "Venus", "Mars", "Sun"],
    answer: "Venus",
  },
  {
    question: "How many moons does Earth have?",
    options: ["0", "1", "2", "5"],
    answer: "1",
  },
];

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    if (option === QUIZ_DATA[currentIdx].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < QUIZ_DATA.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelected(null);
    setIsFinished(false);
  };

  const progress = ((currentIdx + (selected ? 1 : 0)) / QUIZ_DATA.length) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex items-center justify-center font-sans">
      <div className="max-w-2xl w-full">
        <header className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-900/50 p-3 rounded-2xl border border-indigo-500/30">
              <Rocket className="w-8 h-8 text-indigo-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-300 to-emerald-300 bg-clip-text text-transparent">
            Cosmic Quiz
          </h1>
          <p className="text-slate-400 mt-2">Test your knowledge of the universe</p>
        </header>

        {!isFinished ? (
          <Card className="bg-slate-900 border-slate-800 shadow-2xl rounded-3xl overflow-hidden">
            <CardHeader className="space-y-4">
              <div className="flex justify-between text-sm text-slate-400">
                <span>Question {currentIdx + 1} of {QUIZ_DATA.length}</span>
                <span>Score: {score}</span>
              </div>
              <Progress value={progress} className="h-2 bg-slate-800" />
              <CardTitle className="text-xl font-medium leading-relaxed">
                {QUIZ_DATA[currentIdx].question}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {QUIZ_DATA[currentIdx].options.map((opt) => (
                <Button
                  key={opt}
                  variant="outline"
                  className={`justify-start h-auto p-4 text-left rounded-xl border-slate-700 transition-all ${
                    selected === opt
                      ? opt === QUIZ_DATA[currentIdx].answer
                        ? "bg-emerald-900/40 border-emerald-500 hover:bg-emerald-900/50"
                        : "bg-rose-900/40 border-rose-500 hover:bg-rose-900/50"
                      : "bg-slate-800/50 hover:bg-slate-800 hover:border-indigo-500"
                  }`}
                  onClick={() => handleSelect(opt)}
                  disabled={!!selected}
                >
                  <span className="flex-grow">{opt}</span>
                  {selected === opt && (
                    opt === QUIZ_DATA[currentIdx].answer 
                      ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      : <XCircle className="w-5 h-5 text-rose-400" />
                  )}
                </Button>
              ))}
              {selected && (
                <Button 
                  onClick={nextQuestion} 
                  className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-6"
                >
                  {currentIdx === QUIZ_DATA.length - 1 ? "See Results" : "Next Question"}
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-slate-900 border-slate-800 shadow-2xl rounded-3xl text-center p-8">
            <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-2">Mission Complete!</h2>
            <p className="text-slate-400 mb-8">
              You scored <span className="text-white font-bold text-xl">{score}</span> out of {QUIZ_DATA.length}
            </p>
            <Button 
              onClick={resetQuiz}
              className="bg-slate-800 hover:bg-slate-700 text-white rounded-xl px-8 py-6"
            >
              <RefreshCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </Card>
        )}
        
        <footer className="mt-12 text-center text-slate-600 text-sm">
          <Star className="w-4 h-4 inline mr-1" /> Keep looking up!
        </footer>
      </div>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
tsx{path=src/main.tsx}
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
tsx{path=src/index.css}
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-slate-950 text-slate-50 antialiased;
  }
}
tsx{path=src/components/ui/progress.tsx}
import * as React from "react"
import * as ProgressPrimitive from "@base-ui/react"
import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }