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
```

```tsx{path=src/utils/storage.ts}
import { Note } from '../types';

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: '✨ Welcome to Jotter & Co.',
    content: '# Your New Digital Notebook\n\nWelcome to your clutter-free space for thoughts, ideas, and daily tasks.\n\n- **Rich formatting**: Use markdown-style headers, lists, and quotes.\n- **Categorization**: Switch between Work, Personal, and Ideas.\n- **Pinning**: Keep important notes right at the top.\n- **Search**: Instantly find notes as you type.\n\nEnjoy writing!',
    category: 'Personal',
    color: 'emerald',
    updatedAt: Date.now() - 3600000 * 2,
    pinned: true,
  },
  {
    id: '2',
    title: '🚀 Q3 Product Roadmap & Strategy',
    content: '# Q3 Focus Areas\n\n1. **Mobile Experience**: Improve PWA load times and offline caching.\n2. **Collaboration**: Real-time cursor presence and comment threads.\n3. **Integrations**: Connect with GitHub, Linear, and Slack.\n\n> "Simplicity is the ultimate sophistication." — Leonardo da Vinci',
    category: 'Work',
    color: 'indigo',
    updatedAt: Date.now() - 3600000 * 24,
    pinned: true,
  },
  {
    id: '3',
    title: '💡 Midnight App Ideas',
    content: '# App Concept: Ambient Sound Generator\nA minimal web app that mixes rain, coffee shop murmur, and vinyl crackle with smooth sliders and preset moods for deep focus work.',
    category: 'Ideas',
    color: 'amber',
    updatedAt: Date.now() - 3600000 * 48,
    pinned: false,
  },
];

export function getStoredNotes(): Note[] {
  try {
    const item = localStorage.getItem('jotter_notes_v1');
    if (item) {
      return JSON.parse(item);
    }
  } catch (e) {
    console.error('Failed to load notes from localStorage', e);
  }
  return INITIAL_NOTES;
}

export function saveStoredNotes(notes: Note[]): void {
  try {
    localStorage.setItem('jotter_notes_v1', JSON.stringify(notes));
  } catch (e) {
    console.error('Failed to save notes to localStorage', e);
  }
}
```

```tsx{path=src/components/Sidebar.tsx}
import React from 'react';
import { Note } from '../types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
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
  Sparkles,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  notes: Note[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

const CATEGORIES = [
  { name: 'All', icon: FileText },
  { name: 'Work', icon: Briefcase },
  { name: 'Personal', icon: Sparkles },
  { name: 'Ideas', icon: Lightbulb },
  { name: 'Archive', icon: Archive },
];

const COLOR_CLASSES: Record<string, string> = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  indigo: 'bg-indigo-500',
  rose: 'bg-rose-500',
  slate: 'bg-slate-400',
};

export const Sidebar: React.FC<SidebarProps> = ({
  notes,
  selectedId,
  onSelect,
  onCreate,
  onDelete,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}) => {
  const filteredNotes = notes.filter((note) => {
    const matchesCategory = 
      activeCategory === 'All' || note.category === activeCategory;
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return b.updatedAt - a.updatedAt;
  });

  return (
    <aside className="w-80 bg-slate-900 text-slate-100 flex flex-col h-screen border-r border-slate-800 shrink-0">
      {/* App Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20 text-slate-950 font-black">
            J
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-slate-100">Jotter & Co.</h1>
            <p className="text-[11px] text-slate-400">Minimalist Workspace</p>
          </div>
        </div>
        <Button 
          onClick={onCreate}
          size="sm"
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold gap-1 shadow-sm h-8 px-3"
        >
          <Plus className="h-4 w-4" />
          <span>New</span>
        </Button>
      </div>

      {/* Search box */}
      <div className="p-3 border-b border-slate-800/60">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            className="pl-9 bg-slate-950/60 border-slate-800 text-slate-200 placeholder:text-slate-500 focus-visible:ring-emerald-500/50 text-xs h-9"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-b border-slate-800/60 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all shrink-0",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Note List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sortedNotes.length === 0 ? (
          <div className="text-center py-12 px-4">
            <FileText className="h-8 w-8 text-slate-600 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-medium text-slate-400">No notes found</p>
            <p className="text-xs text-slate-500 mt-1">Create a new note to get started</p>
          </div>
        ) : (
          sortedNotes.map((note) => {
            const isSelected = note.id === selectedId;
            const dateStr = new Date(note.updatedAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={note.id}
                onClick={() => onSelect(note.id)}
                className={cn(
                  "group relative p-3 rounded-xl cursor-pointer transition-all border",
                  isSelected
                    ? "bg-slate-800/90 border-slate-700 shadow-md"
                    : "bg-slate-900/40 border-transparent hover:bg-slate-800/40 hover:border-slate-800"
                )}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={cn("h-2 w-2 rounded-full shrink-0", COLOR_CLASSES[note.color] || 'bg-slate-400')} />
                    <h3 className="font-semibold text-xs text-slate-200 truncate">
                      {note.title || 'Untitled Note'}
                    </h3>
                  </div>
                  {note.pinned && (
                    <Pin className="h-3 w-3 text-amber-400 fill-amber-400 shrink-0" />
                  )}
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 mb-2 leading-relaxed">
                  {note.content || 'No additional text...'}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {dateStr}
                    </span>
                    <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 border-slate-700 text-slate-400">
                      {note.category}
                    </Badge>
                  </div>

                  <button
                    onClick={(e) => onDelete(note.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition-opacity"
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

      {/* Footer stats */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/40 text-xs text-slate-500 flex items-center justify-between">
        <span>{notes.length} total notes</span>
        <span className="text-slate-400 font-medium">Workspace Active</span>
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
  Eye, 
  Edit3, 
  Copy, 
  Check, 
  Folder, 
  Palette,
  Bold,
  Italic,
  List,
  Heading,
  Quote,
  Sparkles
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface EditorProps {
  note: Note | null;
  onUpdate: (updated: Note) => void;
  onDelete: (id: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ note, onUpdate, onDelete }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note?.id]);

  if (!note) {
    return (
      <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center text-slate-500 p-8">
        <div className="h-16 w-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 text-emerald-500 shadow-xl">
          <Sparkles className="h-8 w-8" />
        </div>
        <h2 className="text-lg font-semibold text-slate-300 mb-1">No note selected</h2>
        <p className="text-sm text-slate-500 text-center max-w-sm">
          Select a note from the sidebar or create a brand new one to start writing your ideas.
        </p>
      </div>
    );
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    onUpdate({ ...note, title: val, updatedAt: Date.now() });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    onUpdate({ ...note, content: val, updatedAt: Date.now() });
  };

  const togglePin = () => {
    onUpdate({ ...note, pinned: !note.pinned, updatedAt: Date.now() });
  };

  const setCategory = (category: Note['category']) => {
    onUpdate({ ...note, category, updatedAt: Date.now() });
  };

  const setColor = (color: Note['color']) => {
    onUpdate({ ...note, color, updatedAt: Date.now() });
  };

  const copyContent = () => {
    navigator.clipboard.writeText(`${title}\n\n${content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const insertMarkdown = (prefix: string, suffix = '') => {
    const textarea = document.getElementById('note-textarea') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const newText = content.substring(0, start) + prefix + selectedText + suffix + content.substring(end);
    
    setContent(newText);
    onUpdate({ ...note, content: newText, updatedAt: Date.now() });

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 0);
  };

  // Simple Markdown renderer simulation
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('# ')) {
        return <h1 key={idx} className="text-2xl font-bold text-slate-100 mt-4 mb-2">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-xl font-bold text-slate-200 mt-3 mb-2">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-lg font-semibold text-slate-200 mt-2 mb-1">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('> ')) {
        return <blockquote key={idx} className="border-l-4 border-emerald-500 pl-4 italic text-slate-400 my-2">{line.replace('> ', '')}</blockquote>;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return <li key={idx} className="list-disc ml-5 text-slate-300 my-1">{line.replace(/^[-*]\s/, '')}</li>;
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-3" />;
      }
      return <p key={idx} className="text-slate-300 my-1 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="flex-1 bg-slate-950 flex flex-col h-screen overflow-hidden">
      {/* Top Toolbar */}
      <header className="h-16 px-6 border-b border-slate-900 bg-slate-900/40 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          {/* Category Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 gap-1.5 h-8 text-xs font-medium">
                <Folder className="h-3.5 w-3.5 text-emerald-400" />
                <span>{note.category}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-slate-900 border-slate-800 text-slate-200">
              {(['Personal', 'Work', 'Ideas', 'Archive'] as const).map((cat) => (
                <DropdownMenuItem 
                  key={cat} 
                  onClick={() => setCategory(cat)}
                  className="hover:bg-slate-800 focus:bg-slate-800 cursor-pointer text-xs"
                >
                  {cat}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Color Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 gap-1.5 h-8 text-xs font-medium">
                <Palette className="h-3.5 w-3.5 text-amber-400" />
                <span className="capitalize">{note.color}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-slate-900 border-slate-800 text-slate-200">
              {(['emerald', 'indigo', 'amber', 'rose', 'slate'] as const).map((col) => (
                <DropdownMenuItem 
                  key={col} 
                  onClick={() => setColor(col)}
                  className="hover:bg-slate-800 focus:bg-slate-800 cursor-pointer text-xs capitalize flex items-center gap-2"
                >
                  <span className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    col === 'emerald' && 'bg-emerald-500',
                    col === 'indigo' && 'bg-indigo-500',
                    col === 'amber' && 'bg-amber-500',
                    col === 'rose' && 'bg-rose-500',
                    col === 'slate' && 'bg-slate-400',
                  )} />
                  {col}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          {/* Pin Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePin}
            className={cn(
              "h-8 px-2.5 text-xs gap-1.5 text-slate-300 hover:bg-slate-800",
              note.pinned && "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
            )}
            title={note.pinned ? "Unpin note" : "Pin note"}
          >
            <Pin className={cn("h-3.5 w-3.5", note.pinned && "fill-amber-400")} />
            <span className="hidden sm:inline">{note.pinned ? 'Pinned' : 'Pin'}</span>
          </Button>

          {/* Copy Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={copyContent}
            className="h-8 px-2.5 text-xs gap-1.5 text-slate-300 hover:bg-slate-800"
            title="Copy note text"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </Button>

          {/* Preview Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPreview(!isPreview)}
            className={cn(
              "h-8 px-2.5 text-xs gap-1.5 text-slate-300 hover:bg-slate-800",
              isPreview && "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
            )}
          >
            {isPreview ? <Edit3 className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{isPreview ? 'Edit' : 'Preview'}</span>
          </Button>

          {/* Delete Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(note.id)}
            className="h-8 px-2.5 text-xs gap-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
            title="Delete note"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </header>

      {/* Formatting toolbar (Only in edit mode) */}
      {!isPreview && (
        <div className="px-6 py-1.5 bg-slate-900/20 border-b border-slate-900 flex items-center gap-1 text-slate-400">
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs hover:bg-slate-800 hover:text-slate-200" onClick={() => insertMarkdown('**', '**')} title="Bold">
            <Bold className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs hover:bg-slate-800 hover:text-slate-200" onClick={() => insertMarkdown('*', '*')} title="Italic">
            <Italic className="h-3.5 w-3.5" />
          </Button>
          <span className="h-4 w-px bg-slate-800 mx-1" />
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs hover:bg-slate-800 hover:text-slate-200" onClick={() => insertMarkdown('# ')} title="Heading">
            <Heading className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs hover:bg-slate-800 hover:text-slate-200" onClick={() => insertMarkdown('- ')} title="Bullet list">
            <List className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs hover:bg-slate-800 hover:text-slate-200" onClick={() => insertMarkdown('> ')} title="Quote">
            <Quote className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}

      {/* Editor Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 max-w-4xl mx-auto w-full flex flex-col">
        <Input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Note title..."
          className="text-2xl md:text-3xl font-bold bg-transparent border-0 px-0 focus-visible:ring-0 text-slate-100 placeholder:text-slate-600 mb-6 h-auto"
        />

        {isPreview ? (
          <div className="flex-1 prose prose-invert max-w-none text-slate-300">
            {renderMarkdown(content)}
          </div>
        ) : (
          <Textarea
            id="note-textarea"
            value={content}
            onChange={handleContentChange}
            placeholder="Write your thoughts in markdown..."
            className="flex-1 bg-transparent border-0 px-0 focus-visible:ring-0 text-slate-300 placeholder:text-slate-600 resize-none font-mono text-sm leading-relaxed"
          />
        )}
      </div>

      {/* Footer Info */}
      <footer className="px-6 py-3 border-t border-slate-900 bg-slate-900/30 text-[11px] text-slate-500 flex items-center justify-between">
        <div>
          Last updated: {new Date(note.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div>
          {content.length} characters • {content.trim().split(/\s+/).filter(Boolean).length} words
        </div>
      </footer>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Note } from './types';
import { getStoredNotes, saveStoredNotes } from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';

export function App() {
  const [notes, setNotes] = useState<Note[]>(getStoredNotes);
  const [selectedId, setSelectedId] = useState<string | null>(notes[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    saveStoredNotes(notes);
  }, [notes]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      category: activeCategory === 'All' ? 'Personal' : (activeCategory as Note['category']),
      color: 'emerald',
      updatedAt: Date.now(),
      pinned: false,
    };

    setNotes([newNote, ...notes]);
    setSelectedId(newNote.id);
  };

  const handleUpdateNote = (updatedNote: Note) => {
    setNotes(notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
  };

  const handleDeleteNote = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }

    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id || null);
    }
  };

  const selectedNote = notes.find((n) => n.id === selectedId) || null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 font-sans">
      <Sidebar
        notes={notes}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onCreate={handleCreateNote}
        onDelete={handleDeleteNote}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <Editor
        note={selectedNote}
        onUpdate={handleUpdateNote}
        onDelete={(id) => handleDeleteNote(id)}
      />
    </div>
  );
}

export default App;
```