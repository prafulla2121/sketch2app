```tsx{path=src/types/kanban.ts}
export type Priority = 'low' | 'medium' | 'high';
export type ColumnId = 'todo' | 'doing' | 'done';

export interface KanbanCard {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  columnId: ColumnId;
  createdAt: number;
}
```

```tsx{path=src/components/CardModal.tsx}
import { useState, useEffect } from 'react';
import { KanbanCard, Priority, ColumnId } from '@/types/kanban';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Plus, Check } from 'lucide-react';

interface CardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (cardData: Omit<KanbanCard, 'id' | 'createdAt'>) => void;
  initialCard?: KanbanCard | null;
  defaultColumnId?: ColumnId;
}

export function CardModal({
  isOpen,
  onClose,
  onSave,
  initialCard,
  defaultColumnId = 'todo',
}: CardModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [columnId, setColumnId] = useState<ColumnId>(defaultColumnId);

  useEffect(() => {
    if (initialCard) {
      setTitle(initialCard.title);
      setDescription(initialCard.description);
      setPriority(initialCard.priority);
      setColumnId(initialCard.columnId);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setColumnId(defaultColumnId);
    }
  }, [initialCard, defaultColumnId, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      columnId,
    });
    onClose();
  };

  const handleQuickIdea = () => {
    const ideas = [
      { title: 'Refactor Design System tokens', desc: 'Audit and consolidate all primary brand color scales and spacing variables in Tailwind config.', priority: 'high' as Priority },
      { title: 'Implement keyboard shortcuts', desc: 'Add global hotkeys for quick card creation (Cmd+K) and column navigation.', priority: 'medium' as Priority },
      { title: 'Write end-to-end user tests', desc: 'Cover card creation, column transitions, and local storage state persistence.', priority: 'low' as Priority },
      { title: 'Optimize bundle size', desc: 'Analyze imports, remove unused dependencies, and check code-splitting boundaries.', priority: 'high' as Priority },
    ];
    const random = ideas[Math.floor(Math.random() * ideas.length)];
    setTitle(random.title);
    setDescription(random.desc);
    setPriority(random.priority);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg rounded-2xl border-emerald-900/10 shadow-2xl bg-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold tracking-tight text-slate-900">
              {initialCard ? 'Edit Task Card' : 'Create New Task'}
            </DialogTitle>
            {!initialCard && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleQuickIdea}
                className="gap-1.5 text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50 rounded-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI Idea Generator
              </Button>
            )}
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Task Title
            </Label>
            <Input
              id="title"
              placeholder="e.g. Design user onboarding flow"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="rounded-xl border-slate-200 focus-visible:ring-emerald-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Priority
              </Label>
              <Select value={priority} onValueChange={(val) => setPriority(val as Priority)}>
                <SelectTrigger id="priority" className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="column" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Column
              </Label>
              <Select value={columnId} onValueChange={(val) => setColumnId(val as ColumnId)}>
                <SelectTrigger id="column" className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="todo">To do</SelectItem>
                  <SelectItem value="doing">Doing</SelectItem>
                  <SelectItem value="done">Done</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Add details, links or requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl border-slate-200 resize-none h-24 focus-visible:ring-emerald-600"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="rounded-xl text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm shadow-emerald-600/20 gap-1.5"
            >
              {initialCard ? (
                <>
                  <Check className="w-4 h-4" /> Save Changes
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Create Card
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/KanbanCardItem.tsx}
import { KanbanCard, ColumnId } from '@/types/kanban';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  ArrowLeft,
  ArrowRight,
  MoreVertical,
  Pencil,
  Trash2,
  Clock,
} from 'lucide-react';

interface KanbanCardItemProps {
  card: KanbanCard;
  onMove: (cardId: string, newColumnId: ColumnId) => void;
  onEdit: (card: KanbanCard) => void;
  onDelete: (cardId: string) => void;
}

export function KanbanCardItem({
  card,
  onMove,
  onEdit,
  onDelete,
}: KanbanCardItemProps) {
  const priorityConfig = {
    low: { label: 'Low', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    medium: { label: 'Medium', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    high: { label: 'High', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  };

  const getMoveTargets = (current: ColumnId): { left?: ColumnId; right?: ColumnId } => {
    if (current === 'todo') return { right: 'doing' };
    if (current === 'doing') return { left: 'todo', right: 'done' };
    if (current === 'done') return { left: 'doing' };
    return {};
  };

  const targets = getMoveTargets(card.columnId);

  return (
    <div className="group relative bg-white rounded-xl p-4 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-200 flex flex-col gap-2.5">
      {/* Top row: Priority & Options menu */}
      <div className="flex items-center justify-between">
        <Badge
          variant="outline"
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${priorityConfig[card.priority].color}`}
        >
          {priorityConfig[card.priority].label}
        </Badge>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-slate-400 hover:text-slate-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-xl w-36">
            <DropdownMenuItem
              onClick={() => onEdit(card)}
              className="rounded-lg gap-2 text-xs font-medium cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-slate-500" /> Edit Card
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(card.id)}
              className="rounded-lg gap-2 text-xs font-medium text-rose-600 focus:text-rose-600 focus:bg-rose-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Content */}
      <div className="space-y-1">
        <h4 className="font-semibold text-slate-800 text-sm leading-snug tracking-tight">
          {card.title}
        </h4>
        {card.description && (
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {card.description}
          </p>
        )}
      </div>

      {/* Footer: Date & Movement buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-1">
        <div className="flex items-center gap-1 text-[11px] text-slate-400">
          <Clock className="w-3 h-3" />
          <span>{new Date(card.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
        </div>

        <div className="flex items-center gap-1">
          {targets.left && (
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors"
              onClick={() => onMove(card.id, targets.left!)}
              title={`Move to ${targets.left}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          )}

          {targets.right && (
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors"
              onClick={() => onMove(card.id, targets.right!)}
              title={`Move to ${targets.right}`}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/KanbanColumn.tsx}
import { KanbanCard, ColumnId } from '@/types/kanban';
import { KanbanCardItem } from './KanbanCardItem';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  id: ColumnId;
  title: string;
  badgeColor: string;
  dotColor: string;
  cards: KanbanCard[];
  onMoveCard: (cardId: string, newColumnId: ColumnId) => void;
  onEditCard: (card: KanbanCard) => void;
  onDeleteCard: (cardId: string) => void;
  onAddCardClick: (columnId: ColumnId) => void;
}

export function KanbanColumn({
  id,
  title,
  badgeColor,
  dotColor,
  cards,
  onMoveCard,
  onEditCard,
  onDeleteCard,
  onAddCardClick,
}: KanbanColumnProps) {
  return (
    <div className="bg-slate-50/80 backdrop-blur rounded-2xl p-4 border border-slate-200/60 flex flex-col h-full min-h-[580px] shadow-sm">
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/60">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
          <h3 className="font-bold text-slate-800 text-sm tracking-tight">{title}</h3>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColor}`}>
            {cards.length}
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onAddCardClick(id)}
          className="h-8 w-8 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl"
          title="Add task in this column"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Cards container */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
        {cards.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-slate-200 rounded-xl my-2">
            <p className="text-xs text-slate-400 font-medium">No tasks yet</p>
            <Button
              variant="link"
              size="sm"
              onClick={() => onAddCardClick(id)}
              className="text-emerald-600 hover:text-emerald-700 text-xs mt-1 h-auto p-0"
            >
              + Add card
            </Button>
          </div>
        ) : (
          cards.map((card) => (
            <KanbanCardItem
              key={card.id}
              card={card}
              onMove={onMoveCard}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
            />
          ))
        )}
      </div>

      {/* Bottom quick add button */}
      <div className="pt-3 mt-2 border-t border-slate-200/60">
        <Button
          variant="ghost"
          onClick={() => onAddCardClick(id)}
          className="w-full justify-start text-xs font-medium text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl gap-2 h-9"
        >
          <Plus className="w-3.5 h-3.5" /> Add card...
        </Button>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useMemo } from 'react';
import { KanbanCard, ColumnId, Priority } from '@/types/kanban';
import { KanbanColumn } from '@/components/kanbanColumn';
import { CardModal } from '@/components/cardModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Search,
  CheckCircle2,
  Trash2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';

const INITIAL_CARDS: KanbanCard[] = [
  {
    id: 'card-1',
    title: 'Research competitor features',
    description: 'Analyze top 3 project management apps for UI patterns and workflow ergonomics.',
    priority: 'high',
    columnId: 'todo',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'card-2',
    title: 'Draft wireframes for dashboard',
    description: 'Create low-fi layouts for desktop and mobile viewports.',
    priority: 'medium',
    columnId: 'todo',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'card-3',
    title: 'Setup Tailwind color palette',
    description: 'Configure emerald primary theme and slate neutral shades.',
    priority: 'high',
    columnId: 'doing',
    createdAt: Date.now() - 43200000,
  },
  {
    id: 'card-4',
    title: 'Initialize repository',
    description: 'Set up Vite, React, TypeScript, and shadcn component stubs.',
    priority: 'low',
    columnId: 'done',
    createdAt: Date.now() - 172800000,
  },
];

export default function App() {
  const [cards, setCards] = useState<KanbanCard[]>(() => {
    const saved = localStorage.getItem('zenflow_kanban_cards');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_CARDS;
      }
    }
    return INITIAL_CARDS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<KanbanCard | null>(null);
  const [modalDefaultColumn, setModalDefaultColumn] = useState<ColumnId>('todo');

  useEffect(() => {
    localStorage.setItem('zenflow_kanban_cards', JSON.stringify(cards));
  }, [cards]);

  // Card operations
  const handleSaveCard = (cardData: Omit<KanbanCard, 'id' | 'createdAt'>) => {
    if (editingCard) {
      setCards((prev) =>
        prev.map((c) => (c.id === editingCard.id ? { ...c, ...cardData } : c))
      );
      toast.success('Task updated successfully');
    } else {
      const newCard: KanbanCard = {
        ...cardData,
        id: 'card-' + Date.now(),
        createdAt: Date.now(),
      };
      setCards((prev) => [newCard, ...prev]);
      toast.success('New task created');
    }
    setEditingCard(null);
  };

  const handleMoveCard = (cardId: string, newColumnId: ColumnId) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, columnId: newColumnId } : c))
    );
    const colNames = { todo: 'To do', doing: 'Doing', done: 'Done' };
    toast.success(`Moved card to ${colNames[newColumnId]}`);
  };

  const handleDeleteCard = (cardId: string) => {
    setCards((prev) => prev.filter((c) => c.id !== cardId));
    toast.success('Task deleted');
  };

  const handleOpenAddModal = (columnId: ColumnId) => {
    setEditingCard(null);
    setModalDefaultColumn(columnId);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (card: KanbanCard) => {
    setEditingCard(card);
    setModalDefaultColumn(card.columnId);
    setIsModalOpen(true);
  };

  const handleClearAllDone = () => {
    const doneCount = cards.filter(c => c.columnId === 'done').length;
    if (doneCount === 0) {
      toast.info('No completed tasks to clear');
      return;
    }
    setCards((prev) => prev.filter((c) => c.columnId !== 'done'));
    toast.success(`Cleared ${doneCount} completed task(s)`);
  };

  const handleResetDemoData = () => {
    setCards(INITIAL_CARDS);
    toast.success('Reset to sample tasks');
  };

  // Filtered cards
  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch =
        card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPriority =
        priorityFilter === 'all' || card.priority === priorityFilter;

      return matchesSearch && matchesPriority;
    });
  }, [cards, searchQuery, priorityFilter]);

  const todoCards = filteredCards.filter((c) => c.columnId === 'todo');
  const doingCards = filteredCards.filter((c) => c.columnId === 'doing');
  const doneCards = filteredCards.filter((c) => c.columnId === 'done');

  // Stats
  const totalCount = cards.length;
  const completedCount = cards.filter((c) => c.columnId === 'done').length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-100/60 text-slate-950 font-sans pb-16">
      <Toaster position="top-right" richColors />

      {/* Top Header Navigation */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-slate-900">ZenFlow</h1>
              <p className="text-xs text-slate-500">Agile Kanban Workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetDemoData}
              className="rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 text-xs hidden sm:flex"
            >
              Reset Demo
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleClearAllDone}
              className="rounded-xl border-slate-200 text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Done
            </Button>

            <Button
              onClick={() => handleOpenAddModal('todo')}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 text-xs sm:text-sm font-medium gap-1.5"
            >
              <Plus className="w-4 h-4" /> New Task
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Banner / Stats Overview */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-emerald-950/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Productive Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Organize. Prioritize. Execute.
            </h2>
            <p className="text-emerald-100/80 text-sm max-w-xl">
              Manage your tasks across To do, Doing, and Done columns. Use intuitive action buttons to move cards forward seamlessly.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 z-10 w-full md:w-auto min-w-[240px] space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-200">
              <span>Overall Progress</span>
              <span>{progressPercentage}%</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-emerald-400 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-emerald-100/80 pt-1">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {completedCount} of {totalCount} completed
              </span>
              <span>{totalCount - completedCount} remaining</span>
            </div>
          </div>
        </div>

        {/* Filters and Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search tasks by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl border-slate-200 focus-visible:ring-emerald-600 bg-slate-50/50"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">
              Filter Priority:
            </span>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-36 rounded-xl border-slate-200 bg-slate-50/50">
                <SelectValue placeholder="All priorities" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="low">Low Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Kanban Board 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <KanbanColumn
            id="todo"
            title="To do"
            badgeColor="bg-slate-200 text-slate-700"
            dotColor="bg-slate-400"
            cards={todoCards}
            onMoveCard={handleMoveCard}
            onEditCard={handleOpenEditModal}
            onDeleteCard={handleDeleteCard}
            onAddCardClick={handleOpenAddModal}
          />

          <KanbanColumn
            id="doing"
            title="Doing"
            badgeColor="bg-amber-100 text-amber-800"
            dotColor="bg-amber-500"
            cards={doingCards}
            onMoveCard={handleMoveCard}
            onEditCard={handleOpenEditModal}
            onDeleteCard={handleDeleteCard}
            onAddCardClick={handleOpenAddModal}
          />

          <KanbanColumn
            id="done"
            title="Done"
            badgeColor="bg-emerald-100 text-emerald-800"
            dotColor="bg-emerald-600"
            cards={doneCards}
            onMoveCard={handleMoveCard}
            onEditCard={handleOpenEditModal}
            onDeleteCard={handleDeleteCard}
            onAddCardClick={handleOpenAddModal}
          />
        </div>
      </main>

      {/* Card Creation / Editing Modal */}
      <CardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCard}
        initialCard={editingCard}
        defaultColumnId={modalDefaultColumn}
      />
    </div>
  );
}
```