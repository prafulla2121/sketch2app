```tsx{path=src/types/flashcard.ts}
export interface Flashcard {
  id: string;
  spanish: string;
  english: string;
  category: string;
  pronunciation: string;
  example: string;
  exampleTranslation: string;
  status: 'learning' | 'known';
}
```

```tsx{path=src/data/initialCards.ts}
import { Flashcard } from '../types/flashcard';

export const INITIAL_CARDS: Flashcard[] = [
  {
    id: '1',
    spanish: 'El rincón',
    english: 'The corner / Nook',
    category: 'Environment',
    pronunciation: 'el reen-CON',
    example: 'Me gusta leer en este rincón tranquilo.',
    exampleTranslation: 'I like to read in this quiet corner.',
    status: 'learning',
  },
  {
    id: '2',
    spanish: 'Aprovechar',
    english: 'To make the most of / Take advantage of',
    category: 'Actions',
    pronunciation: 'ah-proh-veh-CHAR',
    example: 'Debes aprovechar cada oportunidad.',
    exampleTranslation: 'You must make the most of every opportunity.',
    status: 'learning',
  },
  {
    id: '3',
    spanish: 'La madrugada',
    english: 'Early morning / Dawn',
    category: 'Time',
    pronunciation: 'lah mah-droh-GAH-dah',
    example: 'Salimos de viaje de madrugada.',
    exampleTranslation: 'We left on our trip at dawn.',
    status: 'learning',
  },
  {
    id: '4',
    spanish: 'Entrañable',
    english: 'Endearing / Heartwarming',
    category: 'Adjectives',
    pronunciation: 'en-trah-NYAH-bleh',
    example: 'Fue una reunión de amigos entrañables.',
    exampleTranslation: 'It was a gathering of endearing friends.',
    status: 'learning',
  },
  {
    id: '5',
    spanish: 'Desenlace',
    english: 'Outcome / Ending (of a story)',
    category: 'Literature',
    pronunciation: 'deh-sen-LAH-seh',
    example: 'El libro tiene un desenlace inesperado.',
    exampleTranslation: 'The book has an unexpected ending.',
    status: 'learning',
  },
  {
    id: '6',
    spanish: 'Cotidiano',
    english: 'Daily / Everyday',
    category: 'Adjectives',
    pronunciation: 'koh-tee-DYAH-noh',
    example: 'Busco la belleza en lo cotidiano.',
    exampleTranslation: 'I look for beauty in everyday things.',
    status: 'learning',
  },
  {
    id: '7',
    spanish: 'La añoranza',
    english: 'Nostalgia / Longing',
    category: 'Emotions',
    pronunciation: 'lah ah-nyoh-RAHN-sah',
    example: 'Sentía mucha añoranza por su tierra.',
    exampleTranslation: 'He felt a deep longing for his homeland.',
    status: 'learning',
  },
  {
    id: '8',
    spanish: 'Vagar',
    english: 'To wander / Roam',
    category: 'Actions',
    pronunciation: 'vah-GAHR',
    example: 'Me gusta vagar sin rumbo por la ciudad.',
    exampleTranslation: 'I like to wander aimlessly through the city.',
    status: 'learning',
  }
];

export const CATEGORIES = ['All', 'Environment', 'Actions', 'Time', 'Adjectives', 'Literature', 'Emotions'];
```

```tsx{path=src/components/Header.tsx}
import { BookOpen, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  total: number;
  knownCount: number;
  learningCount: number;
  onReset: () => void;
}

export function Header({ total, knownCount, learningCount, onReset }: HeaderProps) {
  const percent = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-xs">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 font-serif tracking-tight">Palabra</h1>
              <span className="text-xs bg-amber-100 text-amber-800 font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Spanish
              </span>
            </div>
            <p className="text-xs text-slate-500">Master expressive Spanish vocabulary with ease</p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60">
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>{knownCount} known</span>
            </div>
            <div className="h-3 w-[1px] bg-slate-300" />
            <div className="text-xs text-slate-600 font-medium">
              {learningCount} learning
            </div>
            <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden ml-1 hidden md:block">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <Button 
            variant="outline" 
            size="sm" 
            onClick={onReset}
            className="text-slate-600 hover:text-amber-700 hover:border-amber-300 transition-colors"
            title="Reset progress"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
            Reset
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/FlashcardDeck.tsx}
import { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  RotateCw, 
  CheckCircle2, 
  HelpCircle, 
  Volume2, 
  Sparkles, 
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Flashcard } from '../types/flashcard';
import { CATEGORIES } from '../data/initialCards';

interface FlashcardDeckProps {
  cards: Flashcard[];
  onToggleStatus: (id: string) => void;
}

export function FlashcardDeck({ cards, onToggleStatus }: FlashcardDeckProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState<'all' | 'learning' | 'known'>('all');
  
  // Filtered list based on category and status
  const filteredCards = cards.filter(card => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesStatus = filterStatus === 'all' || card.status === filterStatus;
    return matchesCategory && matchesStatus;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [animatingDirection, setAnimatingDirection] = useState<'left' | 'right' | null>(null);

  // Keep index in bounds when filters change
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, filterStatus]);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setAnimatingDirection('right');
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
      setAnimatingDirection(null);
    }, 150);
  };

  const handlePrev = () => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setAnimatingDirection('left');
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
      setAnimatingDirection(null);
    }, 150);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const speakWord = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'k' || e.key === 'K') {
        if (currentCard) {
          onToggleStatus(currentCard.id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, filteredCards, isFlipped, currentCard]);

  if (cards.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <Sparkles className="mx-auto h-12 w-12 text-amber-400 mb-3" />
        <h3 className="text-lg font-bold text-slate-800">No flashcards available</h3>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col items-center">
      {/* Filters Bar */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="h-4 w-4 text-slate-400 shrink-0 ml-1 mr-1 hidden sm:block" />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-xs shadow-amber-600/30'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status filter tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0 w-full sm:w-auto justify-center">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'all' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus('learning')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'learning' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Learning
          </button>
          <button
            onClick={() => setFilterStatus('known')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'known' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Known
          </button>
        </div>
      </div>

      {/* Empty State for Filters */}
      {filteredCards.length === 0 ? (
        <Card className="w-full h-96 flex flex-col items-center justify-center p-8 text-center bg-white/70 border-dashed border-2 rounded-3xl">
          <div className="h-12 w-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
            <HelpCircle className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-serif font-bold text-slate-800 mb-1">No cards match this filter</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-sm">
            Try selecting a different category or status filter to continue practicing.
          </p>
          <Button 
            variant="outline" 
            onClick={() => { setSelectedCategory('All'); setFilterStatus('all'); }}
            className="rounded-xl border-amber-300 text-amber-700 hover:bg-amber-50"
          >
            Clear Filters
          </Button>
        </Card>
      ) : (
        <>
          {/* Progress Indicator & Counter */}
          <div className="w-full flex items-center justify-between text-xs text-slate-500 mb-3 px-1 font-medium">
            <span>Card {currentIndex + 1} of {filteredCards.length}</span>
            <span className="bg-slate-200/80 text-slate-700 px-2.5 py-0.5 rounded-full font-mono text-[11px]">
              {currentCard.category}
            </span>
          </div>

          {/* Flashcard Component */}
          <div 
            className={`w-full perspective-1000 cursor-pointer transition-transform duration-200 ${
              animatingDirection === 'left' ? '-translate-x-6 opacity-0' : 
              animatingDirection === 'right' ? 'translate-x-6 opacity-0' : 'translate-x-0 opacity-100'
            }`}
            onClick={handleFlip}
          >
            <Card className={`w-full h-96 sm:h-[420px] rounded-3xl border-2 shadow-lg transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${
              isFlipped 
                ? 'from-amber-500/5 via-white to-amber-500/10 border-amber-300 shadow-amber-500/10' 
                : 'from-white via-slate-50/50 to-indigo-500/5 border-slate-200 hover:border-amber-400/60 shadow-slate-200/50'
            }`}>
              {/* Card Header Tag & Status */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-10">
                <span className={`text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs ${
                  currentCard.status === 'known' 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200/60' 
                    : 'bg-amber-100 text-amber-800 border border-amber-200/60'
                }`}>
                  {currentCard.status === 'known' ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Mastered
                    </>
                  ) : (
                    <>
                      <HelpCircle className="h-3.5 w-3.5 text-amber-600" />
                      Learning
                    </>
                  )}
                </span>

                <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <RotateCw className="h-3 w-3" /> {isFlipped ? 'Showing Meaning' : 'Click to Flip'}
                </span>
              </div>

              {/* Card Content Area */}
              <CardContent className="h-full flex flex-col items-center justify-center text-center p-8 pt-16">
                {!isFlipped ? (
                  /* FRONT OF CARD (SPANISH) */
                  <div className="flex flex-col items-center animate-fade-in space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-3">
                        <h2 className="text-4xl sm:text-5xl font-bold font-serif text-slate-900 tracking-tight">
                          {currentCard.spanish}
                        </h2>
                        <button
                          onClick={(e) => speakWord(currentCard.spanish, e)}
                          className="h-10 w-10 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 flex items-center justify-center transition-colors shadow-xs"
                          title="Listen pronunciation"
                        >
                          <Volume2 className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm font-mono text-amber-700/80 bg-amber-50 inline-block px-3 py-1 rounded-lg">
                        [{currentCard.pronunciation}]
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 w-48 mx-auto">
                      <p className="text-xs text-slate-400 italic">Click card anywhere to reveal definition</p>
                    </div>
                  </div>
                ) : (
                  /* BACK OF CARD (ENGLISH + EXAMPLE) */
                  <div className="flex flex-col items-center animate-fade-in space-y-6 w-full max-w-md">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-amber-600 font-bold">Meaning</span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 mt-1">
                        {currentCard.english}
                      </h3>
                    </div>

                    <div className="bg-white/80 border border-amber-200/60 p-4 rounded-2xl w-full text-left space-y-1.5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Example Sentence</span>
                        <button
                          onClick={(e) => speakWord(currentCard.example, e)}
                          className="h-6 w-6 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 flex items-center justify-center transition-colors"
                          title="Listen example"
                        >
                          <Volume2 className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-slate-800 italic">
                        "{currentCard.example}"
                      </p>
                      <p className="text-xs text-slate-500">
                        {currentCard.exampleTranslation}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>

              {/* Bottom Quick Toggle Action */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between z-10 pt-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                  Tip: Press Space to flip, K to mark known
                </span>
                <Button
                  size="sm"
                  variant={currentCard.status === 'known' ? 'outline' : 'default'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStatus(currentCard.id);
                  }}
                  className={`ml-auto rounded-xl text-xs font-medium gap-1.5 ${
                    currentCard.status === 'known'
                      ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-50 bg-emerald-50/50'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/30'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {currentCard.status === 'known' ? 'Mark as Learning' : 'Mark as Known'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between w-full mt-6 gap-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={filteredCards.length <= 1}
              className="flex-1 rounded-2xl h-12 border-slate-200 text-slate-700 hover:bg-white hover:border-amber-300 shadow-xs transition-all font-medium"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous Card
            </Button>

            <Button
              onClick={handleNext}
              disabled={filteredCards.length <= 1}
              className="flex-1 rounded-2xl h-12 bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/20 transition-all font-medium"
            >
              Next Card
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
```

```tsx{path=src/components/AddCardModal.tsx}
import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Flashcard } from '../types/flashcard';
import { CATEGORIES } from '../data/initialCards';

interface AddCardModalProps {
  onAddCard: (card: Omit<Flashcard, 'id' | 'status'>) => void;
}

export function AddCardModal({ onAddCard }: AddCardModalProps) {
  const [open, setOpen] = useState(false);
  const [spanish, setSpanish] = useState('');
  const [english, setEnglish] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1]);
  const [pronunciation, setPronunciation] = useState('');
  const [example, setExample] = useState('');
  const [exampleTranslation, setExampleTranslation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spanish.trim() || !english.trim()) return;

    onAddCard({
      spanish: spanish.trim(),
      english: english.trim(),
      category,
      pronunciation: pronunciation.trim() || spanish.toLowerCase(),
      example: example.trim() || `Ejemplo con ${spanish}.`,
      exampleTranslation: exampleTranslation.trim() || `Example with ${english}.`
    });

    // Reset & close
    setSpanish('');
    setEnglish('');
    setPronunciation('');
    setExample('');
    setExampleTranslation('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-medium shadow-sm gap-2">
          <Plus className="h-4 w-4" />
          Add New Word
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg rounded-3xl p-6 bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif font-bold text-slate-900">Add Spanish Flashcard</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="spanish" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Spanish Word *
              </Label>
              <Input
                id="spanish"
                placeholder="e.g. La esperanza"
                value={spanish}
                onChange={(e) => setSpanish(e.target.value)}
                required
                className="rounded-xl border-slate-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="english" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                English Meaning *
              </Label>
              <Input
                id="english"
                placeholder="e.g. Hope"
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                required
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {CATEGORIES.filter(c => c !== 'All').map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pronunciation" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Pronunciation Guide
              </Label>
              <Input
                id="pronunciation"
                placeholder="e.g. lah eh-speh-RAN-sah"
                value={pronunciation}
                onChange={(e) => setPronunciation(e.target.value)}
                className="rounded-xl border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="example" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Example Sentence (Spanish)
            </Label>
            <Input
              id="example"
              placeholder="e.g. Nunca pierdas la esperanza."
              value={example}
              onChange={(e) => setExample(e.target.value)}
              className="rounded-xl border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="exampleTranslation" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Example Translation (English)
            </Label>
            <Input
              id="exampleTranslation"
              placeholder="e.g. Never lose hope."
              value={exampleTranslation}
              onChange={(e) => setExampleTranslation(e.target.value)}
              className="rounded-xl border-slate-200"
            />
          </div>

          <DialogFooter className="pt-4 flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium shadow-sm"
            >
              Save Card
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FlashcardDeck } from './components/FlashcardDeck';
import { AddCardModal } from './components/AddCardModal';
import { Flashcard } from './types/flashcard';
import { INITIAL_CARDS } from './data/initialCards';
import { Sparkles, Layers } from 'lucide-react';

const STORAGE_KEY = 'palabra_spanish_flashcards_v1';

export function App() {
  const [cards, setCards] = useState<Flashcard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load flashcards from storage', e);
    }
    return INITIAL_CARDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    } catch (e) {
      console.error('Failed to save flashcards to storage', e);
    }
  }, [cards]);

  const handleToggleStatus = (id: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id
          ? { ...card, status: card.status === 'known' ? 'learning' : 'known' }
          : card
      )
    );
  };

  const handleAddCard = (newCardData: Omit<Flashcard, 'id' | 'status'>) => {
    const newCard: Flashcard = {
      ...newCardData,
      id: Date.now().toString(),
      status: 'learning',
    };
    setCards((prev) => [newCard, ...prev]);
  };

  const handleReset = () => {
    if (window.confirm('Reset all flashcards to default state and clear progress?')) {
      setCards(INITIAL_CARDS);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const knownCount = cards.filter((c) => c.status === 'known').length;
  const learningCount = cards.length - knownCount;

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col selection:bg-amber-200">
      <Header
        total={cards.length}
        knownCount={knownCount}
        learningCount={learningCount}
        onReset={handleReset}
      />

      <main className="flex-1 flex flex-col pb-12">
        {/* Hero Banner / Action bar */}
        <div className="max-w-4xl mx-auto w-full px-4 pt-8 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-medium border border-amber-200/60 mb-2">
              <Sparkles className="h-3 w-3" />
              <span>Interactive Vocabulary Deck</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
              Expand Your Spanish Fluency
            </h2>
          </div>

          <AddCardModal onAddCard={handleAddCard} />
        </div>

        {/* Main Deck component */}
        <FlashcardDeck cards={cards} onToggleStatus={handleToggleStatus} />
      </main>

      <footer className="border-t bg-white/50 py-6 text-center text-xs text-slate-400">
        <p className="flex items-center justify-center gap-1">
          Built with <span className="text-amber-500 font-bold">♥</span> for Spanish learners &bull; Use arrow keys to navigate and space to flip
        </p>
      </footer>
    </div>
  );
}

export default App;
```