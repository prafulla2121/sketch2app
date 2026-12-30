```tsx{path=src/types.ts}
export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'Personal' | 'Work' | 'Ideas' | 'Archive';
  color: 'emerald' | 'amber' | 'indigo' | 'rose' | 'slate';
  updatedAt: number;
  pinned: boolean;
}

export type ViewMode = 'all' | 'pinned' | 'category';
```

```tsx{path=src/components/Sidebar.tsx}
import React from 'react';
import { Note, ViewMode } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  Pin, 
  FileText, 
  Briefcase, 
  Lightbulb, 
  Archive, 
  Trash2, 
  BookOpen,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string, e: React.MouseEvent) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  currentView: ViewMode;
  onViewChange: (view: ViewMode, category?: string) => void;
  selectedCategory: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
  searchQuery,
  onSearchChange,
  currentView,
  onViewChange,
  selectedCategory,
}) => {
  const categories = [
    { name: 'Personal', icon: FileText, color: 'text-emerald-600' },
    { name: 'Work', icon: Briefcase, color: 'text-indigo-600' },
    { name: 'Ideas', icon: Lightbulb, color: 'text-amber-600' },
    { name: 'Archive', icon: Archive, color: 'text-slate-600' },
  ];

  const getColorDot = (color: Note['color']) => {
    switch (color) {
      case 'emerald': return 'bg-emerald-500';
      case 'amber': return 'bg-amber-500';
      case 'indigo': return 'bg-indigo-500';
      case 'rose': return 'bg-rose-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <aside className="w-80 border-r bg-emerald-950/5 flex flex-col h-screen select-none">
      {/* App Header */}
      <div className="p-4 border-b flex items-center justify-between bg-white/60 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-900/20">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight text-slate-900">Scribe & Co.</h1>
            <p className="text-[11px] text-slate-500 font-medium">{notes.length} total notes</p>
          </div>
        </div>
        <Button 
          onClick={onCreateNote} 
          size="sm" 
          className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm gap-1.5 h-8 px-3 text-xs"
        >
          <Plus className="h-3.5 w-3.5" />
          New Note
        </Button>
      </div>

      {/* Search Bar */}
      <div className="p-3 border-b bg-white/40">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <Input
            placeholder="Search notes or content..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8 h-9 text-xs bg-white border-slate-200 focus-visible:ring-emerald-600 shadow-none rounded-lg"
          />
        </div>
      </div>

      {/* Navigation Filters */}
      <div className="px-3 py-2 border-b bg-white/20 flex gap-1">
        <button
          onClick={() => onViewChange('all')}
          className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors text-center ${
            currentView === 'all' 
              ? 'bg-emerald-700 text-white shadow-xs' 
              : 'text-slate-600 hover:bg-slate-100/80'
          }`}
        >
          All Notes
        </button>
        <button
          onClick={() => onViewChange('pinned')}
          className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1 ${
            currentView === 'pinned' 
              ? 'bg-emerald-700 text-white shadow-xs' 
              : 'text-slate-600 hover:bg-slate-100/80'
          }`}
        >
          <Pin className="h-3 w-3" />
          Pinned
        </button>
      </div>

      {/* Category Pills */}
      <div className="px-3 py-2 border-b bg-white/10 flex items-center gap-1 overflow-x-auto no-scrollbar">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = currentView === 'category' && selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => onViewChange('category', cat.name)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-white border text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className={`h-3 w-3 ${isActive ? 'text-white' : cat.color}`} />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {notes.length === 0 ? (
          <div className="text-center py-12 px-4">
            <Sparkles className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-medium text-slate-600">No notes found</p>
            <p className="text-[11px] text-slate-400 mt-1">Try adjusting your search or create a new note.</p>
          </div>
        ) : (
          notes.map((note) => {
            const isSelected = note.id === selectedNoteId;
            const dateStr = new Date(note.updatedAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className={`group relative p-3 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-white border-emerald-600/40 shadow-sm ring-1 ring-emerald-600/20'
                    : 'bg-white/70 border-slate-200/70 hover:bg-white hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${getColorDot(note.color)}`} />
                    <h3 className="font-semibold text-xs text-slate-900 truncate">
                      {note.title || 'Untitled Note'}
                    </h3>
                  </div>
                  {note.pinned && (
                    <Pin className="h-3 w-3 text-amber-500 fill-amber-500 shrink-0" />
                  )}
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 mb-2 leading-relaxed">
                  {note.content || 'No additional text...'}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <span>{dateStr}</span>
                    <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                      {note.category}
                    </span>
                  </div>
                  
                  <button
                    onClick={(e) => onDeleteNote(note.id, e)}
                    className="opacity-0 group-hover:opacity-100 hover:text-rose-600 p-1 transition-opacity"
                    title="Delete note"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t bg-white/60 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Auto-saved locally</span>
        <span className="flex items-center gap-1 text-emerald-700 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Ready
        </span>
      </div>
    </aside>
  );
};
```

```tsx{path=src/components/Editor.tsx}
import React, { useState, useEffect } from 'react';
import { Note } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Pin, 
  Trash2, 
  Copy, 
  Check, 
  Bold, 
  Italic, 
  List, 
  Heading1, 
  Heading2, 
  Calendar, 
  Clock, 
  Share2,
  Sparkles,
  Palette
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface EditorProps {
  note: Note | null;
  onUpdateNote: (updated: Partial<Note>) => void;
  onDeleteNote: (id: string, e: React.MouseEvent) => void;
}

export const Editor: React.FC<EditorProps> = ({
  note,
  onUpdateNote,
  onDeleteNote,
}) => {
  const [copied, setCopied] = useState(false);

  if (!note) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/50 p-6 text-center">
        <div className="h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
          <Sparkles className="h-8 w-8" />
        </div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">No note selected</h2>
        <p className="text-sm text-slate-500 max-w-sm mb-6">
          Choose a note from the sidebar list or create a brand new one to start writing your thoughts.
        </p>
      </div>
    );
  }

  const handleCopyContent = () => {
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsertFormatting = (prefix: string, suffix: string = '') => {
    const textarea = document.getElementById('note-content-textarea') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = note.content;
    const selectedText = text.substring(start, end);
    
    const newContent = text.substring(0, start) + prefix + selectedText + suffix + text.substring(end);
    onUpdateNote({ content: newContent, updatedAt: Date.now() });
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 0);
  };

  const wordCount = note.content.trim() ? note.content.trim().split(/\s+/).length : 0;
  const charCount = note.content.length;
  const lastUpdated = new Date(note.updatedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const colorThemes: { label: string; value: Note['color']; bg: string }[] = [
    { label: 'Emerald', value: 'emerald', bg: 'bg-emerald-500' },
    { label: 'Amber', value: 'amber', bg: 'bg-amber-500' },
    { label: 'Indigo', value: 'indigo', bg: 'bg-indigo-500' },
    { label: 'Rose', value: 'rose', bg: 'bg-rose-500' },
    { label: 'Slate', value: 'slate', bg: 'bg-slate-400' },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen bg-white overflow-hidden">
      {/* Editor Top Toolbar */}
      <div className="h-14 border-b px-6 flex items-center justify-between bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Select
            value={note.category}
            onValueChange={(val: any) => onUpdateNote({ category: val, updatedAt: Date.now() })}
          >
            <SelectTrigger className="h-8 w-32 text-xs font-medium border-slate-200">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Personal">Personal</SelectItem>
              <SelectItem value="Work">Work</SelectItem>
              <SelectItem value="Ideas">Ideas</SelectItem>
              <SelectItem value="Archive">Archive</SelectItem>
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5 border-slate-200">
                <Palette className="h-3.5 w-3.5 text-slate-500" />
                Theme
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {colorThemes.map((t) => (
                <DropdownMenuItem 
                  key={t.value} 
                  onClick={() => onUpdateNote({ color: t.value })}
                  className="gap-2 text-xs"
                >
                  <span className={`h-3 w-3 rounded-full ${t.bg}`} />
                  {t.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpdateNote({ pinned: !note.pinned, updatedAt: Date.now() })}
            className={`h-8 px-2.5 text-xs gap-1.5 ${note.pinned ? 'text-amber-600 bg-amber-50 hover:bg-amber-100' : 'text-slate-600'}`}
          >
            <Pin className={`h-3.5 w-3.5 ${note.pinned ? 'fill-amber-500' : ''}`} />
            {note.pinned ? 'Pinned' : 'Pin'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyContent}
            className="h-8 px-2.5 text-xs gap-1.5 text-slate-600"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => onDeleteNote(note.id, e)}
            className="h-8 px-2.5 text-xs gap-1.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      </div>

      {/* Formatting Ribbon */}
      <div className="px-6 py-1.5 border-b bg-slate-50/70 flex items-center gap-1 text-slate-600">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleInsertFormatting('**', '**')}
          className="h-7 w-7 p-0 hover:bg-slate-200/60"
          title="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleInsertFormatting('*', '*')}
          className="h-7 w-7 p-0 hover:bg-slate-200/60"
          title="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </Button>
        <div className="h-4 w-px bg-slate-200 mx-1" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleInsertFormatting('# ')}
          className="h-7 w-7 p-0 hover:bg-slate-200/60"
          title="Heading 1"
        >
          <Heading1 className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleInsertFormatting('## ')}
          className="h-7 w-7 p-0 hover:bg-slate-200/60"
          title="Heading 2"
        >
          <Heading2 className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleInsertFormatting('- ')}
          className="h-7 w-7 p-0 hover:bg-slate-200/60"
          title="Bullet List"
        >
          <List className="h-3.5 w-3.5" />
        </Button>
      </div>

      {/* Main Writing Area */}
      <div className="flex-1 flex flex-col p-8 overflow-y-auto max-w-4xl w-full mx-auto">
        <input
          type="text"
          placeholder="Note title..."
          value={note.title}
          onChange={(e) => onUpdateNote({ title: e.target.value, updatedAt: Date.now() })}
          className="text-2xl font-bold tracking-tight text-slate-900 placeholder:text-slate-300 border-none outline-none bg-transparent mb-4"
        />

        <textarea
          id="note-content-textarea"
          placeholder="Start typing your note here... Markdown is supported."
          value={note.content}
          onChange={(e) => onUpdateNote({ content: e.target.value, updatedAt: Date.now() })}
          className="flex-1 w-full resize-none border-none outline-none bg-transparent text-slate-700 placeholder:text-slate-300 text-sm leading-relaxed font-sans"
        />
      </div>

      {/* Editor Status Bar */}
      <div className="px-6 py-3 border-t bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span>{wordCount} words</span>
          <span>{charCount} characters</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <Clock className="h-3.5 w-3.5" />
          <span>Last modified: {lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect, useMemo } from 'react';
import { Note, ViewMode } from './types';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { Toaster, toast } from 'sonner';

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Welcome to Scribe & Co.',
    content: '# Welcome!\n\nThis is your new notes app. Use the sidebar to switch between notes, search instantly, or create new entries.\n\n- Rich categories\n- Pin important notes\n- Quick formatting tools',
    category: 'Personal',
    color: 'emerald',
    updatedAt: Date.now() - 3600000,
    pinned: true,
  },
  {
    id: '2',
    title: 'Q3 Product Roadmap & Goals',
    content: '## Objectives\n1. Launch redesigned user dashboard\n2. Improve performance metrics by 40%\n3. Gather user feedback from beta cohort\n\n*Deadline:* End of September.',
    category: 'Work',
    color: 'indigo',
    updatedAt: Date.now() - 86400000,
    pinned: true,
  },
  {
    id: '3',
    title: 'Weekend Project Ideas',
    content: '- Build a custom mechanical keyboard\n- Plant succulent garden on balcony\n- Try making sourdough bread from scratch',
    category: 'Ideas',
    color: 'amber',
    updatedAt: Date.now() - 172800000,
    pinned: false,
  },
];

export function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('scribe_notes_app');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse notes from localStorage', e);
      }
    }
    return INITIAL_NOTES;
  });

  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<ViewMode>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('Personal');

  useEffect(() => {
    localStorage.setItem('scribe_notes_app', JSON.stringify(notes));
  }, [notes]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      category: currentView === 'category' ? (selectedCategory as any) : 'Personal',
      color: 'emerald',
      updatedAt: Date.now(),
      pinned: false,
    };

    setNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
    toast.success('New note created');
  };

  const handleUpdateNote = (updatedFields: Partial<Note>) => {
    if (!selectedNoteId) return;

    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === selectedNoteId ? { ...note, ...updatedFields, updatedAt: Date.now() } : note
      )
    );
  };

  const handleDeleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    const noteToDelete = notes.find(n => n.id === id);
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));

    if (selectedNoteId === id) {
      const remaining = notes.filter((note) => note.id !== id);
      setSelectedNoteId(remaining[0]?.id || null);
    }

    toast.info(`Deleted "${noteToDelete?.title || 'Note'}"`);
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      // Search filter
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // View mode filter
      if (currentView === 'pinned') {
        return note.pinned;
      }
      if (currentView === 'category') {
        return note.category === selectedCategory;
      }

      return true;
    });
  }, [notes, searchQuery, currentView, selectedCategory]);

  const selectedNote = notes.find((note) => note.id === selectedNoteId) || null;

  const handleViewChange = (view: ViewMode, category?: string) => {
    setCurrentView(view);
    if (category) {
      setSelectedCategory(category);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans antialiased text-slate-900">
      <Sidebar
        notes={filteredNotes}
        selectedNoteId={selectedNoteId}
        onSelectNote={setSelectedNoteId}
        onCreateNote={handleCreateNote}
        onDeleteNote={handleDeleteNote}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentView={currentView}
        onViewChange={handleViewChange}
        selectedCategory={selectedCategory}
      />
      
      <Editor
        note={selectedNote}
        onUpdateNote={handleUpdateNote}
        onDeleteNote={handleDeleteNote}
      />

      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
```