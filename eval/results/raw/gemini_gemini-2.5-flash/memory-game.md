```tsx{path=src/types/game.ts}
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameStats {
  moves: number;
  matches: number;
  timeSeconds: number;
  isWon: boolean;
}
```

```tsx{path=src/utils/sound.ts}
// Web Audio API sound effects synthesizer (no external audio assets needed!)
class SoundEffects {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  playFlip() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playMatch() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.2, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.2);
    });
  }

  playMismatch() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(150, now + 0.15);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playWin() {
    this.init();
    if (!this.ctx) return;
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.50];
    const now = this.ctx.currentTime;
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);
      gain.gain.setValueAtTime(0.25, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.3);
    });
  }
}

export const sound = new SoundEffects();
```

```tsx{path=src/components/GameBoard.tsx}
import React from 'react';
import { CardItem } from '@/types/game';
import { sound } from '@/utils/sound';

interface GameBoardProps {
  cards: CardItem[];
  onCardClick: (id: number) => void;
  disabled: boolean;
  theme: string;
}

export const GameBoard: React.FC<GameBoardProps> = ({ cards, onCardClick, disabled, theme }) => {
  // Determine grid columns based on card count
  const gridColsClass = cards.length <= 8 
    ? 'grid-cols-2 sm:grid-cols-4' 
    : cards.length <= 12 
    ? 'grid-cols-3 sm:grid-cols-4' 
    : 'grid-cols-4 sm:grid-cols-4';

  return (
    <div className={`grid ${gridColsClass} gap-3 sm:gap-4 w-full max-w-2xl mx-auto p-4`}>
      {cards.map((card) => {
        const isRevealed = card.isFlipped || card.isMatched;

        return (
          <div
            key={card.id}
            className="aspect-square perspective-1000 cursor-pointer group"
            onClick={() => {
              if (!disabled && !isRevealed) {
                sound.playFlip();
                onCardClick(card.id);
              }
            }}
          >
            <div
              className={`relative w-full h-full duration-300 transform-style-3d transition-all rounded-2xl shadow-md ${
                isRevealed ? 'rotate-y-180 bg-white' : `bg-gradient-to-br ${theme} hover:shadow-lg hover:scale-105 active:scale-95`
              } ${card.isMatched ? 'ring-4 ring-emerald-400/70 shadow-emerald-200 animate-pulse' : ''}`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Card Front (Hidden state - pattern / icon) */}
              <div
                className="absolute inset-0 w-full h-full rounded-2xl flex items-center justify-center backface-hidden bg-white/10 backdrop-blur-sm border border-white/20"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <span className="text-3xl sm:text-4xl filter drop-shadow-sm select-none opacity-80 group-hover:scale-110 transition-transform">
                  ✨
                </span>
              </div>

              {/* Card Back (Revealed state - Emoji) */}
              <div
                className={`absolute inset-0 w-full h-full rounded-2xl flex items-center justify-center backface-hidden bg-white border-2 ${
                  card.isMatched ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-100'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <span className="text-4xl sm:text-5xl select-none transform hover:scale-110 transition-transform">
                  {card.emoji}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
```

```tsx{path=src/components/WinModal.tsx}
import React from 'react';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, Clock, Zap, Award } from 'lucide-react';
import { GameStats } from '@/types/game';

interface WinModalProps {
  isOpen: boolean;
  stats: GameStats;
  onRestart: () => void;
  themeColor: string;
}

export const WinModal: React.FC<WinModalProps> = ({ isOpen, stats, onRestart, themeColor }) => {
  if (!isOpen) return null;

  const minutes = Math.floor(stats.timeSeconds / 60);
  const seconds = stats.timeSeconds % 60;
  const timeFormatted = `${minutes > 0 ? `${minutes}m ` : ''}${seconds}s`;

  // Rating calculation based on moves
  let stars = 3;
  let rankTitle = 'Memory Grandmaster! 🏆';
  if (stats.moves > 22) {
    stars = 1;
    rankTitle = 'Memory Apprentice! 🌱';
  } else if (stats.moves > 16) {
    stars = 2;
    rankTitle = 'Memory Expert! 🌟';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 text-center border border-slate-100 relative overflow-hidden transform animate-in zoom-in-95 duration-300">
        
        {/* Top decorative badge */}
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mb-5 shadow-inner relative">
          <div className="absolute inset-0 rounded-full bg-amber-400/20 animate-ping" />
          <Trophy className="w-10 h-10 text-amber-600 relative z-10" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-1">
          Fantastic Job! 🎉
        </h2>
        <p className="text-muted-foreground font-medium text-sm sm:text-base mb-6">
          {rankTitle} You matched all the pairs successfully.
        </p>

        {/* Stars rating */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((star) => (
            <span
              key={star}
              className={`text-3xl sm:text-4xl transition-all transform hover:scale-125 ${
                star <= stars ? 'opacity-100 scale-100 drop-shadow-md' : 'opacity-30 grayscale'
              }`}
            >
              ⭐
            </span>
          ))}
        </div>

        {/* Stats Summary Box */}
        <div className="grid grid-cols-2 gap-3 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex flex-col items-center p-2 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> Moves
            </div>
            <span className="text-2xl font-bold text-slate-800">{stats.moves}</span>
          </div>

          <div className="flex flex-col items-center p-2 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              <Clock className="w-3.5 h-3.5 text-blue-500" /> Time
            </div>
            <span className="text-2xl font-bold text-slate-800">{timeFormatted}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={onRestart}
          className={`w-full py-6 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all text-white bg-gradient-to-r ${themeColor}`}
        >
          <RotateCcw className="w-5 h-5 mr-2" /> Play Again
        </Button>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CardItem, GameStats, Difficulty } from '@/types/game';
import { GameBoard } from '@/components/GameBoard';
import { WinModal } from '@/components/WinModal';
import { sound } from '@/utils/sound';
import { RotateCcw, Volume2, VolumeX, Sparkles, Trophy, Clock, Zap, Palette } from 'lucide-react';

const EMOJI_SETS: Record<Difficulty, string[]> = {
  easy: ['🐶', '🐱', '🦊', '🐼', '🦁', '🐰', '🐯', '🐨'], // 8 pairs (16 cards)
  medium: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍍', '🥝', '🍒', '🍑', '🍋'], // 10 pairs (20 cards)
  hard: ['🚀', '🛸', '⭐', '🪐', '🌙', '☄️', '🌍', '👨‍🚀', '👽', '🔭', '🛰️', '⚡'] // 12 pairs (24 cards)
};

const THEMES = [
  { name: 'Emerald Forest', gradient: 'from-emerald-500 to-teal-700', bg: 'bg-emerald-50', badge: 'bg-emerald-100 text-emerald-800' },
  { name: 'Sunset Coral', gradient: 'from-rose-500 to-orange-600', bg: 'bg-rose-50', badge: 'bg-rose-100 text-rose-800' },
  { name: 'Royal Indigo', gradient: 'from-indigo-600 to-violet-800', bg: 'bg-indigo-50', badge: 'bg-indigo-100 text-indigo-800' },
  { name: 'Ocean Breeze', gradient: 'from-cyan-500 to-blue-600', bg: 'bg-sky-50', badge: 'bg-sky-100 text-sky-800' },
];

export function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [themeIndex, setThemeIndex] = useState<number>(0);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [firstSelection, setFirstSelection] = useState<number | null>(null);
  const [secondSelection, setSecondSelection] = useState<number | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [stats, setStats] = useState<GameStats>({
    moves: 0,
    matches: 0,
    timeSeconds: 0,
    isWon: false,
  });

  const [isPlayingTimer, setIsPlayingTimer] = useState<boolean>(false);

  // Initialize deck
  const initializeGame = (diff: Difficulty = difficulty) => {
    const emojis = EMOJI_SETS[diff];
    const deck = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(deck);
    setFirstSelection(null);
    setSecondSelection(null);
    setIsChecking(false);
    setStats({
      moves: 0,
      matches: 0,
      timeSeconds: 0,
      isWon: false,
    });
    setIsPlayingTimer(false);
  };

  useEffect(() => {
    initializeGame(difficulty);
  }, [difficulty]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingTimer && !stats.isWon) {
      interval = setInterval(() => {
        setStats((prev) => ({ ...prev, timeSeconds: prev.timeSeconds + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlayingTimer, stats.isWon]);

  // Handle card click logic
  const handleCardClick = (id: number) => {
    if (!isPlayingTimer) setIsPlayingTimer(true);

    const clickedCard = cards.find((c) => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    // Flip the card
    setCards((prev) =>
      prev.map((card) => (card.id === id ? { ...card, isFlipped: true } : card))
    );

    if (firstSelection === null) {
      setFirstSelection(id);
    } else if (secondSelection === null && id !== firstSelection) {
      setSecondSelection(id);
      setIsChecking(true);
      setStats((prev) => ({ ...prev, moves: prev.moves + 1 }));

      const firstCard = cards.find((c) => c.id === firstSelection);

      if (firstCard && firstCard.emoji === clickedCard.emoji) {
        // Match found!
        if (soundEnabled) sound.playMatch();
        setCards((prev) =>
          prev.map((card) =>
            card.id === firstSelection || card.id === id
              ? { ...card, isMatched: true, isFlipped: false }
              : card
          )
        );

        setFirstSelection(null);
        setSecondSelection(null);
        setIsChecking(false);

        setStats((prev) => {
          const newMatches = prev.matches + 1;
          const totalPairs = EMOJI_SETS[difficulty].length;
          const isWon = newMatches === totalPairs;
          if (isWon) {
            setIsPlayingTimer(false);
            if (soundEnabled) sound.playWin();
          }
          return { ...prev, matches: newMatches, isWon };
        });
      } else {
        // Mismatch
        if (soundEnabled) sound.playMismatch();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstSelection || card.id === id
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFirstSelection(null);
          setSecondSelection(null);
          setIsChecking(false);
        }, 800);
      }
    }
  };

  const currentTheme = THEMES[themeIndex];

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className={`min-h-screen ${currentTheme.bg} transition-colors duration-500 flex flex-col justify-between font-sans selection:bg-amber-200`}>
      {/* Top Navbar Header */}
      <header className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-40 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-2.5">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${currentTheme.gradient} flex items-center justify-center text-white shadow-md`}>
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-800 tracking-tight leading-none">
                EmojiMatch
              </h1>
              <span className="text-xs text-muted-foreground font-medium">Memory Flip Challenge</span>
            </div>
          </div>

          {/* Controls: Difficulty, Theme, Sound & Reset */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Difficulty Selector */}
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1 text-xs font-semibold">
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    difficulty === diff
                      ? 'bg-white text-slate-800 shadow-sm font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            {/* Theme switcher */}
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-slate-200 bg-white shadow-xs hover:bg-slate-50"
              onClick={() => setThemeIndex((prev) => (prev + 1) % THEMES.length)}
              title="Change Theme Palette"
            >
              <Palette className="w-4 h-4 text-slate-600" />
            </Button>

            {/* Sound toggle */}
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-slate-200 bg-white shadow-xs hover:bg-slate-50"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-slate-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </Button>

            {/* Restart Button */}
            <Button
              variant="default"
              onClick={() => initializeGame()}
              className={`rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white shadow-sm hover:opacity-95`}
            >
              <RotateCcw className="w-4 h-4 mr-1.5" /> Restart
            </Button>
          </div>
        </div>
      </header>

      {/* Main Game Arena */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 max-w-4xl mx-auto w-full">
        
        {/* Stats Bar */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 mb-6 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-sm border border-slate-200/60 w-full max-w-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Moves</div>
              <div className="text-base font-extrabold text-slate-800">{stats.moves}</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Time</div>
              <div className="text-base font-extrabold text-slate-800">{formatTime(stats.timeSeconds)}</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Pairs</div>
              <div className="text-base font-extrabold text-slate-800">
                {stats.matches}/{EMOJI_SETS[difficulty].length}
              </div>
            </div>
          </div>
        </div>

        {/* Game Grid Board */}
        <GameBoard
          cards={cards}
          onCardClick={handleCardClick}
          disabled={isChecking}
          theme={currentTheme.gradient}
        />
      </main>

      {/* Footer info */}
      <footer className="py-4 text-center text-xs text-muted-foreground font-medium">
        Match pairs of emojis with the fewest moves and fastest time! ✨
      </footer>

      {/* Win Modal Popup */}
      <WinModal
        isOpen={stats.isWon}
        stats={stats}
        onRestart={() => initializeGame()}
        themeColor={currentTheme.gradient}
      />
    </div>
  );
}

export default App;
```