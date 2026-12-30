tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, MousePointerClick } from 'lucide-react';
import { cn } from '@/lib/utils';

const EMOJIS = ['🚀', '🍕', '🎨', '🎸', '🌈', '🐱', '⚽', '💎'];

type CardItem = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export default function App() {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [won, setWon] = useState(false);

  const initializeGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setWon(false);
    setIsLocked(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (isLocked || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsLocked(true);
      checkMatch(newFlipped, newCards);
    }
  };

  const checkMatch = (indices: number[], currentCards: CardItem[]) => {
    const [first, second] = indices;
    if (currentCards[first].emoji === currentCards[second].emoji) {
      currentCards[first].isMatched = true;
      currentCards[second].isMatched = true;
      setCards([...currentCards]);
      setFlippedIndices([]);
      setIsLocked(false);
      
      if (currentCards.every((c) => c.isMatched)) {
        setWon(true);
      }
    } else {
      setTimeout(() => {
        currentCards[first].isFlipped = false;
        currentCards[second].isFlipped = false;
        setCards([...currentCards]);
        setFlippedIndices([]);
        setIsLocked(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center font-sans">
      <header className="w-full max-w-3xl flex items-center justify-between mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Emoji Match</h1>
          <p className="text-slate-500">Find all 8 pairs to win!</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Moves</div>
            <div className="text-2xl font-mono font-bold text-indigo-600">{moves}</div>
          </div>
          <Button onClick={initializeGame} variant="outline" size="icon" className="rounded-full">
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="grid grid-cols-4 gap-3 md:gap-4 max-w-2xl w-full">
        {cards.map((card, index) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(index)}
            className={cn(
              "aspect-square rounded-2xl flex items-center justify-center text-4xl transition-all duration-300 transform hover:scale-105",
              card.isFlipped || card.isMatched
                ? "bg-white shadow-md border-2 border-indigo-100"
                : "bg-indigo-600 shadow-sm hover:bg-indigo-700"
            )}
          >
            <span className={cn("transition-opacity duration-300", (card.isFlipped || card.isMatched) ? "opacity-100" : "opacity-0")}>
              {card.emoji}
            </span>
          </button>
        ))}
      </main>

      {won && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-sm w-full p-8 text-center shadow-2xl border-0">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-8 h-8 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Victory!</h2>
            <p className="text-slate-600 mb-6">You cleared the board in {moves} moves. Great memory!</p>
            <Button onClick={initializeGame} className="w-full bg-indigo-600 hover:bg-indigo-700">
              Play Again
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
