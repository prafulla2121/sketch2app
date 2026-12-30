tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCw, CheckCircle2, XCircle, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL_CARDS = [
  { id: 1, front: "Hola", back: "Hello", known: false },
  { id: 2, front: "Gracias", back: "Thank you", known: false },
  { id: 3, front: "Por favor", back: "Please", known: false },
  { id: 4, front: "Amigo", back: "Friend", known: false },
  { id: 5, front: "Cerveza", back: "Beer", known: false },
];

export default function App() {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const toggleKnown = () => {
    setCards((prev) =>
      prev.map((c, i) => (i === currentIndex ? { ...c, known: !c.known } : c))
    );
  };

  return (
    <div className="min-h-screen bg-emerald-50 p-6 md:p-12 font-sans text-slate-900">
      <header className="max-w-3xl mx-auto mb-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-xl text-white">
            <BookOpen size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-950">Spanish Flashcards</h1>
        </div>
        <div className="text-sm font-medium text-emerald-700 bg-emerald-100 px-4 py-1.5 rounded-full">
          {cards.filter((c) => c.known).length} / {cards.length} Learned
        </div>
      </header>

      <main className="max-w-xl mx-auto">
        <div 
          className="relative h-80 w-full cursor-pointer perspective-1000 group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={cn(
            "w-full h-full transition-all duration-500 transform-style-3d shadow-xl rounded-3xl",
            isFlipped ? "rotate-y-180" : ""
          )}>
            {/* Front */}
            <Card className="absolute inset-0 backface-hidden bg-white border-emerald-100 flex flex-col items-center justify-center p-8 rounded-3xl">
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-4">Spanish</span>
              <h2 className="text-5xl font-bold text-slate-900">{currentCard.front}</h2>
              <p className="absolute bottom-6 text-slate-400 text-sm flex items-center gap-2">
                <RotateCw size={14} /> Click to flip
              </p>
            </Card>

            {/* Back */}
            <Card className="absolute inset-0 backface-hidden rotate-y-180 bg-emerald-600 text-white flex flex-col items-center justify-center p-8 rounded-3xl">
              <span className="text-emerald-100 font-semibold text-sm uppercase tracking-widest mb-4">English</span>
              <h2 className="text-5xl font-bold">{currentCard.back}</h2>
            </Card>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={handlePrev} className="rounded-full w-12 h-12">
            <ChevronLeft />
          </Button>
          
          <Button 
            onClick={toggleKnown}
            className={cn(
              "px-8 py-6 text-lg rounded-full transition-colors",
              currentCard.known 
                ? "bg-amber-500 hover:bg-amber-600 text-white" 
                : "bg-slate-900 hover:bg-slate-800 text-white"
            )}
          >
            {currentCard.known ? (
              <><CheckCircle2 className="mr-2" /> Known</>
            ) : (
              <><XCircle className="mr-2" /> Mark as Known</>
            )}
          </Button>

          <Button variant="outline" size="icon" onClick={handleNext} className="rounded-full w-12 h-12">
            <ChevronRight />
          </Button>
        </div>
      </main>
    </div>
  );
}
tsx{path=src/index.css}
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .perspective-1000 {
    perspective: 1000px;
  }
  .transform-style-3d {
    transform-style: preserve-3d;
  }
  .backface-hidden {
    backface-visibility: hidden;
  }
  .rotate-y-180 {
    transform: rotateY(180deg);
  }
}

body {
  background-color: #ecfdf5;
}