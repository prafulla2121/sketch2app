```tsx{path=src/types/flashcard.ts}
export interface Flashcard {
  id: string;
  spanish: string;
  english: string;
  pronunciation: string;
  category: string;
  exampleSpanish: string;
  exampleEnglish: string;
  status: 'learning' | 'known';
}
```

```tsx{path=src/data/initialCards.ts}
import { Flashcard } from '../types/flashcard';

export const INITIAL_CARDS: Flashcard[] = [
  {
    id: '1',
    spanish: 'El abrazo',
    english: 'The hug',
    pronunciation: 'el ah-BRAH-so',
    category: 'Emotions & Actions',
    exampleSpanish: 'Un abrazo fuerte vale más que mil palabras.',
    exampleEnglish: 'A strong hug is worth a thousand words.',
    status: 'learning'
  },
  {
    id: '2',
    spanish: 'La madrugada',
    english: 'Dawn / Early morning',
    pronunciation: 'lah mah-droo-GAH-dah',
    category: 'Time',
    exampleSpanish: 'Salí a caminar por la madrugada.',
    exampleEnglish: 'I went out for a walk in the early morning.',
    status: 'learning'
  },
  {
    id: '3',
    spanish: 'Agradecido',
    english: 'Grateful / Thankful',
    pronunciation: 'ah-grah-deh-SEE-do',
    category: 'Emotions & Actions',
    exampleSpanish: 'Estoy muy agradecido por tu ayuda.',
    exampleEnglish: 'I am very grateful for your help.',
    status: 'learning'
  },
  {
    id: '4',
    spanish: 'El atardecer',
    english: 'The sunset',
    pronunciation: 'el ah-tar-deh-SER',
    category: 'Nature',
    exampleSpanish: 'Miramos el atardecer en la playa.',
    exampleEnglish: 'We watched the sunset at the beach.',
    status: 'known'
  },
  {
    id: '5',
    spanish: 'La esperanza',
    english: 'Hope',
    pronunciation: 'lah es-pe-RAHN-sah',
    category: 'Emotions & Actions',
    exampleSpanish: 'La esperanza es lo último que se pierde.',
    exampleEnglish: 'Hope is the last thing to be lost.',
    status: 'learning'
  },
  {
    id: '6',
    spanish: 'Apretar',
    english: 'To squeeze / To press',
    pronunciation: 'ah-preh-TAR',
    category: 'Verbs',
    exampleSpanish: 'Aprieta el botón para encender la luz.',
    exampleEnglish: 'Press the button to turn on the light.',
    status: 'learning'
  },
  {
    id: '7',
    spanish: 'Deslumbrante',
    english: 'Dazzling / Stunning',
    pronunciation: 'des-loom-BRAHN-teh',
    category: 'Adjectives',
    exampleSpanish: 'Llevas un vestido deslumbrante hoy.',
    exampleEnglish: 'You are wearing a dazzling dress today.',
    status: 'learning'
  },
  {
    id: '8',
    spanish: 'El rincón',
    english: 'The corner',
    pronunciation: 'el rin-KOHN',
    category: 'Objects & Places',
    exampleSpanish: 'El libro está en aquel rincón.',
    exampleEnglish: 'The book is in that corner.',
    status: 'known'
  },
  {
    id: '9',
    spanish: 'Sorprendente',
    english: 'Surprising',
    pronunciation: 'sor-pren-DEN-teh',
    category: 'Adjectives',
    exampleSpanish: 'Fue un resultado sorprendente.',
    exampleEnglish: 'It was a surprising result.',
    status: 'learning'
  },
  {
    id: '10',
    spanish: 'Cotidiano',
    english: 'Daily / Everyday',
    pronunciation: 'ko-tee-DYAH-no',
    category: 'Time',
    exampleSpanish: 'Ese es un problema cotidiano.',
    exampleEnglish: 'That is an everyday problem.',
    status: 'learning'
  }
];

export const CATEGORIES = [
  'All',
  'Emotions & Actions',
  'Time',
  'Nature',
  'Verbs',
  'Adjectives',
  'Objects & Places'
];
```

```tsx{path=src/components/Navbar.tsx}
import { Sparkles, BookOpen, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  totalCount: number;
  knownCount: number;
  onResetProgress: () => void;
}

export function Navbar({ totalCount, knownCount, onResetProgress }: NavbarProps) {
  const progressPercent = totalCount > 0 ? Math.round((knownCount / totalCount) * 100) : 0;

  return (
    <header className="w-full bg-amber-50/80 backdrop-blur-md border-b border-amber-200/60 sticky top-0 z-50 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center text-white shadow-md shadow-amber-600/20">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-xl font-bold tracking-tight text-stone-900">Palabras</h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-200/70 text-amber-900 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3 text-amber-700" /> Spanish Mastery
              </span>
            </div>
            <p className="text-xs text-stone-500">Interactive flashcards for effortless learning</p>
          </div>
        </div>

        {/* Progress & Quick Actions */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-700 mb-1">
              <span>Mastered</span>
              <span className="font-bold text-amber-700">{knownCount}</span>
              <span className="text-stone-400">/</span>
              <span>{totalCount}</span>
              <span className="text-stone-400">({progressPercent}%)</span>
            </div>
            <div className="w-36 h-2 bg-stone-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <Button 
            variant="outline" 
            size="sm" 
            onClick={onResetProgress}
            title="Reset progress"
            className="border-stone-200 hover:bg-amber-100/50 hover:text-amber-900 text-stone-600 text-xs h-9"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:mr-1.5" />
            <span className="hidden sm:inline">Reset</span>
          </Button>
        </div>

      </div>
    </header>
  );
}
```

```tsx{path=src/components/FlashcardView.tsx}
import { useState, useEffect } from 'react';
import { Flashcard } from '../types/flashcard';
import { Volume2, CheckCircle2, RotateCw, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FlashcardViewProps {
  card: Flashcard;
  currentIndex: number;
  totalCards: number;
  onNext: () => void;
  onPrev: () => void;
  onToggleKnown: (id: string) => void;
  onFlipCard?: () => void;
}

export function FlashcardView({
  card,
  currentIndex,
  totalCards,
  onNext,
  onPrev,
  onToggleKnown,
}: FlashcardViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Reset flip state when card changes
  useEffect(() => {
    setIsFlipped(false);
  }, [card.id]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        onNext();
      } else if (e.code === 'ArrowLeft') {
        onPrev();
      } else if (e.code === 'KeyK') {
        onToggleKnown(card.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, onToggleKnown, card.id]);

  const speakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    setIsSpeaking(true);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(card.spanish);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-6">
      
      {/* Counter & Category Header */}
      <div className="w-full flex items-center justify-between text-sm text-stone-600 px-1">
        <Badge variant="secondary" className="bg-amber-100 text-amber-900 border-amber-200 font-medium px-3 py-1">
          {card.category}
        </Badge>
        <span className="font-mono text-stone-500 font-medium">
          Card {currentIndex + 1} of {totalCards}
        </span>
      </div>

      {/* The Flashcard Container */}
      <div 
        className="w-full aspect-[4/3] sm:aspect-[16/10] cursor-pointer perspective-1000 group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`relative w-full h-full duration-500 transform-style-3d shadow-xl rounded-3xl border border-amber-200/80 bg-white transition-all ${
            isFlipped ? 'rotate-y-180 bg-amber-50/40' : 'hover:border-amber-400 hover:shadow-2xl'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)'
          }}
        >
          
          {/* FRONT SIDE */}
          <div 
            className="absolute inset-0 w-full h-full backface-hidden rounded-3xl p-8 flex flex-col justify-between bg-gradient-to-br from-white via-amber-50/20 to-orange-50/30"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Top row of card front */}
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-700/80 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" /> Click or Space to flip
              </span>
              <button
                onClick={speakWord}
                className={`p-2.5 rounded-full transition-all ${
                  isSpeaking 
                    ? 'bg-amber-600 text-white animate-pulse' 
                    : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                }`}
                title="Pronounce Spanish word"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Center Word */}
            <div className="flex flex-col items-center justify-center text-center my-auto">
              <h2 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-2">
                {card.spanish}
              </h2>
              <p className="text-sm font-mono text-amber-700 bg-amber-100/70 px-3 py-1 rounded-full">
                {card.pronunciation}
              </p>
            </div>

            {/* Bottom status badge */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${card.status === 'known' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span className="text-xs font-medium text-stone-600 capitalize">
                  {card.status === 'known' ? 'Marked as Known' : 'Still Learning'}
                </span>
              </div>
              <span className="text-xs text-stone-400 flex items-center gap-1">
                Flip <RotateCw className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* BACK SIDE */}
          <div 
            className="absolute inset-0 w-full h-full backface-hidden rounded-3xl p-8 flex flex-col justify-between bg-gradient-to-br from-amber-50 via-orange-50/40 to-amber-100/50"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            {/* Top row of card back */}
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-rose-700/80">
                English Translation
              </span>
              <button
                onClick={speakWord}
                className="p-2.5 rounded-full bg-amber-200/70 hover:bg-amber-300 text-amber-900 transition-all"
                title="Pronounce Spanish word"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Center Meaning & Example */}
            <div className="flex flex-col items-center justify-center text-center my-auto">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-900 tracking-tight mb-4">
                {card.english}
              </h2>

              <div className="bg-white/80 backdrop-blur-sm border border-amber-200/60 rounded-2xl p-4 w-full max-w-md shadow-sm">
                <p className="text-sm font-medium text-stone-800 italic mb-1">
                  "{card.exampleSpanish}"
                </p>
                <p className="text-xs text-stone-500">
                  "{card.exampleEnglish}"
                </p>
              </div>
            </div>

            {/* Bottom status badge */}
            <div className="flex items-center justify-between pt-4 border-t border-amber-200/50">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${card.status === 'known' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span className="text-xs font-medium text-stone-700 capitalize">
                  {card.status === 'known' ? 'Marked as Known' : 'Still Learning'}
                </span>
              </div>
              <span className="text-xs text-stone-500">Click to flip back</span>
            </div>

          </div>

        </div>
      </div>

      {/* Action Controls Bar */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-stone-200/80 shadow-sm">
        
        {/* Navigation buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <Button
            variant="outline"
            onClick={onPrev}
            className="flex-1 sm:flex-none border-stone-200 hover:bg-amber-50 hover:text-amber-900 text-stone-700"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Previous
          </Button>
          <Button
            variant="outline"
            onClick={onNext}
            className="flex-1 sm:flex-none border-stone-200 hover:bg-amber-50 hover:text-amber-900 text-stone-700"
          >
            Next <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Known Toggle Button */}
        <Button
          onClick={() => onToggleKnown(card.id)}
          className={`w-full sm:w-auto font-medium transition-all shadow-sm ${
            card.status === 'known'
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-amber-700 hover:bg-amber-800 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          {card.status === 'known' ? 'Mastered (Mark as Learning)' : 'Mark as Known'}
        </Button>

      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="hidden md:flex items-center gap-6 text-xs text-stone-400 font-mono pt-1">
        <span><kbd className="bg-stone-100 border border-stone-200 px-1.5 py-0.5 rounded text-stone-600">Space</kbd> Flip</span>
        <span><kbd className="bg-stone-100 border border-stone-200 px-1.5 py-0.5 rounded text-stone-600">← / →</kbd> Navigate</span>
        <span><kbd className="bg-stone-100 border border-stone-200 px-1.5 py-0.5 rounded text-stone-600">K</kbd> Toggle Known</span>
      </div>

    </div>
  );
}
```

```tsx{path=src/components/AddCardModal.tsx}
import { useState } from 'react';
import { Flashcard } from '../types/flashcard';
import { CATEGORIES } from '../data/initialCards';
import { PlusCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCard: (newCard: Omit<Flashcard, 'id' | 'status'>) => void;
}

export function AddCardModal({ isOpen, onClose, onAddCard }: AddCardModalProps) {
  const [spanish, setSpanish] = useState('');
  const [english, setEnglish] = useState('');
  const [pronunciation, setPronunciation] = useState('');
  const [category, setCategory] = useState('Emotions & Actions');
  const [exampleSpanish, setExampleSpanish] = useState('');
  const [exampleEnglish, setExampleEnglish] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spanish.trim() || !english.trim()) {
      setError('Please provide at least the Spanish word and English translation.');
      return;
    }

    onAddCard({
      spanish: spanish.trim(),
      english: english.trim(),
      pronunciation: pronunciation.trim() || spanish.trim(),
      category: category === 'All' ? 'Emotions & Actions' : category,
      exampleSpanish: exampleSpanish.trim() || `Me gusta ${spanish.toLowerCase()}.`,
      exampleEnglish: exampleEnglish.trim() || `I like ${english.toLowerCase()}.`,
    });

    // Reset form
    setSpanish('');
    setEnglish('');
    setPronunciation('');
    setExampleSpanish('');
    setExampleEnglish('');
    setError('');
    onClose();
  };

  const modalCategories = CATEGORIES.filter(c => c !== 'All');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-amber-50/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-900">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900">Add New Spanish Word</h3>
              <p className="text-xs text-stone-500">Create a custom flashcard for your study deck</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full text-stone-400 hover:text-stone-700">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="spanish" className="text-xs font-semibold text-stone-700">Spanish Word *</Label>
              <Input
                id="spanish"
                placeholder="e.g. La sonrisa"
                value={spanish}
                onChange={(e) => setSpanish(e.target.value)}
                className="rounded-xl border-stone-200 focus-visible:ring-amber-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="english" className="text-xs font-semibold text-stone-700">English Translation *</Label>
              <Input
                id="english"
                placeholder="e.g. The smile"
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                className="rounded-xl border-stone-200 focus-visible:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="pronunciation" className="text-xs font-semibold text-stone-700">Pronunciation Guide</Label>
              <Input
                id="pronunciation"
                placeholder="e.g. lah sohn-REE-sah"
                value={pronunciation}
                onChange={(e) => setPronunciation(e.target.value)}
                className="rounded-xl border-stone-200 focus-visible:ring-amber-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="category" className="text-xs font-semibold text-stone-700">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="rounded-xl border-stone-200">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {modalCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ex-spanish" className="text-xs font-semibold text-stone-700">Example Sentence (Spanish)</Label>
            <Input
              id="ex-spanish"
              placeholder="e.g. Me encanta ver tu sonrisa."
              value={exampleSpanish}
              onChange={(e) => setExampleSpanish(e.target.value)}
              className="rounded-xl border-stone-200 focus-visible:ring-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ex-english" className="text-xs font-semibold text-stone-700">Example Sentence (English)</Label>
            <Input
              id="ex-english"
              placeholder="e.g. I love seeing your smile."
              value={exampleEnglish}
              onChange={(e) => setExampleEnglish(e.target.value)}
              className="rounded-xl border-stone-200 focus-visible:ring-amber-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-xl border-stone-200">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-medium">
              Save Flashcard
            </Button>
          </div>
        </form>

      </div>
    </div>
  );
}
```

```tsx{path=src/components/DeckOverview.tsx}
import { Flashcard } from '../types/flashcard';
import { CATEGORIES } from '../data/initialCards';
import { CheckCircle2, Clock, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface DeckOverviewProps {
  cards: Flashcard[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: 'all' | 'learning' | 'known';
  onFilterStatusChange: (status: 'all' | 'learning' | 'known') => void;
  onSelectCardIndex: (index: number) => void;
  onOpenAddModal: () => void;
  onDeleteCard: (id: string, e: React.MouseEvent) => void;
}

export function DeckOverview({
  cards,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  onSelectCardIndex,
  onOpenAddModal,
  onDeleteCard,
}: DeckOverviewProps) {
  // Filter cards based on category, search, and status
  const filteredCards = cards.filter((card) => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesSearch = 
      card.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = 
      filterStatus === 'all' || card.status === filterStatus;

    return matchesCategory && matchesSearch && matchesStatus;
  });

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      
      {/* Top Bar: Search, Filters & Add Button */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-stone-200/80 shadow-sm">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <Input
            placeholder="Search Spanish or English words..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 rounded-xl border-stone-200 bg-stone-50/50 focus-visible:ring-amber-500"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium">
          <button
            onClick={() => onFilterStatusChange('all')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg transition-all ${
              filterStatus === 'all' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All ({cards.length})
          </button>
          <button
            onClick={() => onFilterStatusChange('learning')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg transition-all ${
              filterStatus === 'learning' ? 'bg-white text-amber-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Learning ({cards.filter(c => c.status === 'learning').length})
          </button>
          <button
            onClick={() => onFilterStatusChange('known')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg transition-all ${
              filterStatus === 'known' ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Mastered ({cards.filter(c => c.status === 'known').length})
          </button>
        </div>

        {/* Add Card Button */}
        <Button
          onClick={onOpenAddModal}
          className="bg-amber-700 hover:bg-amber-800 text-white font-medium rounded-xl shadow-sm"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Word
        </Button>

      </div>

      {/* Categories Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                .trim()
                ? 'bg-amber-900 text-white shadow-sm'
                : 'bg-white/70 hover:bg-amber-100/60 text-stone-700 border border-stone-200/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="text-center py-16 bg-white/60 rounded-3xl border border-stone-200/60 p-8">
          <p className="font-serif text-lg font-bold text-stone-800 mb-1">No flashcards found</p>
          <p className="text-sm text-stone-500 mb-4">Try adjusting your search or category filter.</p>
          <Button variant="outline" onClick={() => { onSearchChange(''); onSelectCategory('All'); onFilterStatusChange('all'); }} className="rounded-xl border-stone-200">
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredCards.map((card) => {
            const originalIndex = cards.findIndex(c => c.id === card.id);
            return (
              <div
                key={card.id}
                onClick={() => onSelectCardIndex(originalIndex)}
                className="group bg-white/90 backdrop-blur-sm border border-stone-200/80 hover:border-amber-400 hover:shadow-lg rounded-2xl p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
              >
                {/* Status indicator line */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${card.status === 'known' ? 'bg-emerald-500' : 'bg-amber-400'}`} />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-[10px] bg-amber-50/50 border-amber-200 text-amber-900 font-medium">
                      {card.category}
                    </Badge>
                    <div className="flex items-center gap-1.5">
                      {card.status === 'known' ? (
                        <span className="flex items-center text-emerald-700 text-xs font-medium gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Known
                        </span>
                      ) : (
                        <span className="flex items-center text-amber-800 text-xs font-medium gap-1 bg-amber-50 px-2 py-0.5 rounded-full">
                          <Clock className="w-3.5 h-3.5" /> Learning
                        </span>
                      )}
                      
                      {/* Delete button */}
                      <button
                        onClick={(e) => onDeleteCard(card.id, e)}
                        className="p-1.5 text-stone-300 hover:text-rose-600 rounded-lg transition-colors"
                        title="Delete card"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors">
                    {card.spanish}
                  </h3>
                  <p className="text-sm font-medium text-stone-600 mb-3">
                    {card.english}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400 font-mono">
                  <span>{card.pronunciation}</span>
                  <span className="text-amber-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity">Study card →</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Flashcard } from './types/flashcard';
import { INITIAL_CARDS } from './data/initialCards';
import { Navbar } from './components/Navbar';
import { FlashcardView } from './components/FlashcardView';
import { DeckOverview } from './components/DeckOverview';
import { AddCardModal } from './components/AddCardModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Layers, PlayCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [cards, setCards] = useState<Flashcard[]>(() => {
    const saved = localStorage.getItem('spanish_flashcards');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load flashcards from storage', e);
      }
    }
    return INITIAL_CARDS;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('study');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'learning' | 'known'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('spanish_flashcards', JSON.stringify(cards));
  }, [cards]);

  // Filtered subset for the study mode based on selected category & status filter
  const studyCards = cards.filter((card) => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesStatus = filterStatus === 'all' || card.status === filterStatus;
    const matchesSearch = 
      card.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.english.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  // Ensure current index is within bounds of studyCards
  const safeIndex = studyCards.length > 0 ? Math.min(currentIndex, studyCards.length - 1) : 0;
  const currentCard = studyCards[safeIndex];

  const handleNext = () => {
    if (studyCards.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % studyCards.length);
  };

  const handlePrev = () => {
    if (studyCards.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + studyCards.length) % studyCards.length);
  };

  const handleToggleKnown = (id: string) => {
    setCards((prevCards) =>
      prevCards.map((card) => {
        if (card.id === id) {
          const newStatus = card.status === 'known' ? 'learning' : 'known';
          if (newStatus === 'known') {
            toast.success(`Marked "${card.spanish}" as Mastered! 🎉`);
          } else {
            toast.info(`Marked "${card.spanish}" as Learning.`);
          }
          return { ...card, status: newStatus };
        }
        return card;
      })
    );
  };

  const handleAddCard = (newCardData: Omit<Flashcard, 'id' | 'status'>) => {
    const newCard: Flashcard = {
      ...newCardData,
      id: Date.now().toString(),
      status: 'learning',
    };
    setCards([newCard, ...cards]);
    toast.success(`Successfully added "${newCard.spanish}" to your deck!`);
    setActiveTab('study');
  };

  const handleDeleteCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const cardToDelete = cards.find(c => c.id === id);
    setCards(cards.filter((c) => c.id !== id));
    if (cardToDelete) {
      toast.error(`Deleted "${cardToDelete.spanish}" from deck.`);
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all cards to "Learning"?')) {
      setCards(cards.map(c => ({ ...c, status: 'learning' })));
      toast.info('Progress has been reset.');
    }
  };

  const handleSelectCardFromOverview = (originalIndex: number) => {
    // Find where this card lies in studyCards or switch category to match
    const targetCard = cards[originalIndex];
    if (targetCard) {
      setSelectedCategory('All');
      setFilterStatus('all');
      setSearchQuery('');
      // Give a tiny tick for state updates to propagate
      setTimeout(() => {
        const newStudyCards = cards.filter(c => c.category === targetCard.category || true);
        const idx = newStudyCards.findIndex(c => c.id === targetCard.id);
        if (idx !== -1) setCurrentIndex(idx);
      }, 50);
    }
    setActiveTab('study');
  };

  const knownCount = cards.filter((c) => c.status === 'known').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/60 via-stone-50 to-orange-50/40 text-stone-800 flex flex-col font-sans selection:bg-amber-200">
      <Toaster position="bottom-right" richColors />

      {/* Navigation Header */}
      <Navbar 
        totalCount={cards.length} 
        knownCount={knownCount} 
        onResetProgress={handleResetProgress} 
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 lg:px-8 py-8 flex flex-col">
        
        {/* Tabs switcher */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col flex-1">
          <div className="flex items-center justify-center mb-8">
            <TabsList className="bg-white/80 backdrop-blur-md border border-stone-200/80 p-1.5 rounded-2xl shadow-sm">
              <TabsTrigger 
                value="study" 
                className="rounded-xl px-6 py-2 font-medium text-xs sm:text-sm data-[state=active]:bg-amber-700 data-[state=active]:text-white data-[state=active]:shadow-md transition-all flex items-center gap-2"
              >
                <PlayCircle className="w-4 h-4" /> Study Mode
              </TabsTrigger>
              <TabsTrigger 
                value="overview" 
                className="rounded-xl px-6 py-2 font-medium text-xs sm:text-sm data-[state=active]:bg-amber-700 data-[state=active]:text-white data-[state=active]:shadow-md transition-all flex items-center gap-2"
              >
                <Layers className="w-4 h-4" /> Word Deck ({cards.length})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Study Mode Tab */}
          <TabsContent value="study" className="flex-1 flex flex-col justify-center mt-0 focus-visible:outline-none">
            {studyCards.length === 0 ? (
              <div className="text-center py-20 bg-white/70 rounded-3xl border border-stone-200/80 p-8 shadow-sm max-w-lg mx-auto w-full">
                <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">No Cards Match Your Filter</h3>
                <p className="text-sm text-stone-500 mb-6">
                  You don't have any cards matching the current category or status filter.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => { setSelectedCategory('All'); setFilterStatus('all'); setSearchQuery(''); }}
                    className="rounded-xl border-stone-200"
                  >
                    Reset Filters
                  </Button>
                  <Button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="rounded-xl bg-amber-700 hover:bg-amber-800 text-white"
                  >
                    Add New Word
                  </Button>
                </div>
              </div>
            ) : currentCard ? (
              <FlashcardView
                card={currentCard}
                currentIndex={safeIndex}
                totalCards={studyCards.length}
                onNext={handleNext}
                onPrev={handlePrev}
                onToggleKnown={handleToggleKnown}
              />
            ) : null}
          </TabsContent>

          {/* Deck Overview Tab */}
          <TabsContent value="overview" className="mt-0 focus-visible:outline-none">
            <DeckOverview
              cards={cards}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterStatus={filterStatus}
              onFilterStatusChange={setFilterStatus}
              onSelectCardIndex={handleSelectCardFromOverview}
              onOpenAddModal={() => setIsAddModalOpen(true)}
              onDeleteCard={handleDeleteCard}
            />
          </TabsContent>
        </Tabs>

      </main>

      {/* Add Card Modal */}
      <AddCardModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCard={handleAddCard}
      />

      {/* Footer */}
      <footer className="w-full py-6 text-center text-xs text-stone-400 border-t border-stone-200/50 mt-12">
        <p>Palabras Spanish Flashcards • Click card or press Space to flip • Press K to mark known</p>
      </footer>
    </div>
  );
}
```