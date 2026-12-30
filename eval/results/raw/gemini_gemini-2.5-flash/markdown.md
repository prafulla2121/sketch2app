```tsx{path=src/types.ts}
export interface DocumentItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export type ViewMode = 'split' | 'edit' | 'preview';
```

```tsx{path=src/utils/markdownParser.ts}
/**
 * A lightweight custom markdown parser supporting:
 * - Headings (# to ######)
 * - Bold (**text** or __text__)
 * - Italic (*text* or _text_)
 * - Unordered lists (- or * or +)
 * - Ordered lists (1., 2., etc.)
 * - Inline links ([text](url))
 * - Images (![alt](url))
 * - Blockquotes (> text)
 * - Code blocks (```code```)
 * - Inline code (`code`)
 * - Horizontal rule (---)
 * - Strikethrough (~~text~~)
 */
export function parseMarkdown(markdown: string): string {
  if (!markdown) return '';

  let html = markdown
    // Escape HTML to prevent XSS
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code blocks ```code```
  html = html.replace(/```([\s\S]*?)```/g, (_, code) => {
    return `<pre class="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-sm my-4 overflow-x-auto shadow-inner border border-slate-800"><code>${code.trim()}</code></pre>`;
  });

  // Split by lines for block elements like lists and blockquotes
  const lines = html.split('\n');
  let resultLines: string[] = [];
  let inUnorderedList = false;
  let inOrderedList = false;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // If inside a code block already parsed, keep it as is
    if (line.includes('<pre class=') || line.includes('</pre>') || (line.trim().startsWith('<code') && line.trim().endsWith('</code>'))) {
      resultLines.push(line);
      continue;
    }

    // Horizontal rule
    if (/^(\-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      if (inUnorderedList) { resultLines.push('</ul>'); inUnorderedList = false; }
      if (inOrderedList) { resultLines.push('</ol>'); inOrderedList = false; }
      resultLines.push('<hr class="my-6 border-slate-200" />');
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      if (inUnorderedList) { resultLines.push('</ul>'); inUnorderedList = false; }
      if (inOrderedList) { resultLines.push('</ol>'); inOrderedList = false; }
      
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      const sizes: Record<number, string> = {
        1: 'text-3xl font-extrabold tracking-tight text-slate-900 mt-6 mb-3 font-serif border-b pb-2 border-slate-100',
        2: 'text-2xl font-bold tracking-tight text-slate-800 mt-5 mb-2 font-serif',
        3: 'text-xl font-semibold text-slate-800 mt-4 mb-2',
        4: 'text-lg font-semibold text-slate-700 mt-3 mb-1',
        5: 'text-base font-semibold text-slate-700 mt-3 mb-1',
        6: 'text-sm font-semibold text-slate-600 mt-2 mb-1 uppercase tracking-wider',
      };
      resultLines.push(`<h${level} class="${sizes[level]}">${content}</h${level}>`);
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      if (inUnorderedList) { resultLines.push('</ul>'); inUnorderedList = false; }
      if (inOrderedList) { resultLines.push('</ol>'); inOrderedList = false; }
      const quoteText = line.replace(/^>\s+/, '');
      resultLines.push(`<blockquote class="border-l-4 border-emerald-500 pl-4 py-1 my-3 text-slate-600 italic bg-emerald-50/50 rounded-r-lg">${quoteText}</blockquote>`);
      continue;
    }

    // Unordered lists (- or * or +)
    const ulMatch = line.match(/^[\*\-\+]\s+(.+)$/);
    if (ulMatch) {
      if (inOrderedList) { resultLines.push('</ol>'); inOrderedList = false; }
      if (!inUnorderedList) {
        resultLines.push('<ul class="list-disc list-inside my-3 space-y-1.5 text-slate-700">');
        inUnorderedList = true;
      }
      resultLines.push(`<li class="leading-relaxed">${ulMatch[1]}</li>`);
      continue;
    } else if (inUnorderedList && line.trim() === '') {
      resultLines.push('</ul>');
      inUnorderedList = false;
      continue;
    }

    // Ordered lists (1. etc)
    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inUnorderedList) { resultLines.push('</ul>'); inUnorderedList = false; }
      if (!inOrderedList) {
        resultLines.push('<ol class="list-decimal list-inside my-3 space-y-1.5 text-slate-700">');
        inOrderedList = true;
      }
      resultLines.push(`<li class="leading-relaxed">${olMatch[1]}</li>`);
      continue;
    } else if (inOrderedList && line.trim() === '') {
      resultLines.push('</ol>');
      inOrderedList = false;
      continue;
    }

    // Close lists if standard paragraph or empty line
    if (inUnorderedList) { resultLines.push('</ul>'); inUnorderedList = false; }
    if (inOrderedList) { resultLines.push('</ol>'); inOrderedList = false; }

    // Paragraphs / Empty lines
    if (line.trim() === '') {
      resultLines.push('<div class="h-3"></div>');
    } else {
      resultLines.push(`<p class="text-slate-700 leading-relaxed my-2">${line}</p>`);
    }
  }

  if (inUnorderedList) resultLines.push('</ul>');
  if (inOrderedList) resultLines.push('</ol>');

  html = resultLines.join('\n');

  // Inline formatting
  // Images: ![alt](url)
  html = html.replace(/!\[([^\]]+)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-xl max-h-80 w-auto object-cover my-4 shadow-md border border-slate-200" />');

  // Links: [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-600 font-medium hover:text-emerald-700 underline underline-offset-4 decoration-emerald-300 hover:decoration-emerald-600 transition-colors">$1</a>');

  // Bold: **text** or __text__
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong class="font-bold text-slate-900">$1</strong>');

  // Italic: *text* or _text_
  html = html.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em class="italic">$1</em>');

  // Strikethrough: ~~text~~
  html = html.replace(/~~([^~]+)~~/g, '<del class="line-through text-slate-400">$1</del>');

  // Inline code: `code`
  html = html.replace(/`([^`]+)`/g, '<code class="bg-slate-100 text-emerald-800 px-1.5 py-0.5 rounded-md font-mono text-xs font-semibold border border-slate-200">$1</code>');

  return html;
}

export function getWordCount(text: string): { words: number; chars: number; readTime: string } {
  const clean = text.replace(/```[\s\S]*?```/g, '').replace(/[#*_\-\[\]()>!]/g, '');
  const words = clean.trim() ? clean.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const minutes = Math.ceil(words / 200);
  const readTime = minutes <= 1 ? '1 min read' : `${minutes} min read`;
  return { words, chars, readTime };
}
```

```tsx{path=src/components/Toolbar.tsx}
import React from 'react';
import { 
  Bold, Italic, Heading1, Heading2, List, ListOrdered, 
  Link, Code, Quote, Image, Strikethrough, Minus, 
  Download, Copy, Check, FileText, LayoutSplit, Columns2, Eye, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ViewMode } from '@/types';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

interface ToolbarProps {
  onInsertMarkdown: (prefix: string, suffix?: string, defaultText?: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  markdown: string;
  onExport: (format: 'md' | 'html') => void;
  onLoadTemplate: (templateName: string) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onInsertMarkdown,
  viewMode,
  onViewModeChange,
  markdown,
  onExport,
  onLoadTemplate,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    toast.success('Markdown copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-xs">
      {/* Formatting buttons */}
      <div className="flex items-center gap-1 flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('**', '**', 'bold text')}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('*', '*', 'italic text')}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </Button>

        <div className="h-4 w-px bg-slate-200 mx-1" />

        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('# ', '', 'Heading 1')}
          title="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('## ', '', 'Heading 2')}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </Button>

        <div className="h-4 w-px bg-slate-200 mx-1" />

        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('- ', '', 'List item')}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
          onClick={() => onInsertMarkdown('1. ', '', 'Numbered item')}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </Button>

        <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden sm:flex"
          onClick={() => onInsertMarkdown('[', '](https://example.com)', 'link text')}
          title="Insert Link"
        >
          <Link className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden sm:flex"
          onClick={() => onInsertMarkdown('![alt text](', ')', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600')}
          title="Insert Image"
        >
          <Image className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden md:flex"
          onClick={() => onInsertMarkdown('```\n', '\n```', 'code block')}
          title="Code Block"
        >
          <Code className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden md:flex"
          onClick={() => onInsertMarkdown('> ', '', 'Blockquote')}
          title="Blockquote"
        >
          <Quote className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden lg:flex"
          onClick={() => onInsertMarkdown('~~', '~~', 'strikethrough')}
          title="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hidden lg:flex"
          onClick={() => onInsertMarkdown('\n---\n', '', '')}
          title="Horizontal Rule"
        >
          <Minus className="w-4 h-4" />
        </Button>
      </div>

      {/* Right side controls: View switchers & actions */}
      <div className="flex items-center gap-2">
        {/* Templates menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 border-slate-200 text-slate-700 hover:bg-slate-50">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Templates</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onLoadTemplate('readme')}>
              🚀 Project README
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onLoadTemplate('notes')}>
              📝 Meeting Notes
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onLoadTemplate('blog')}>
              ✍️ Blog Post Draft
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* View mode switcher */}
        <div className="bg-slate-100 p-0.5 rounded-lg flex items-center border border-slate-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewModeChange('edit')}
            className={`h-7 px-2.5 text-xs rounded-md font-medium transition-all ${
              viewMode === 'edit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Editor Only"
          >
            <FileText className="w-3.5 h-3.5 mr-1" />
            <span className="hidden md:inline">Edit</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewModeChange('split')}
            className={`h-7 px-2.5 text-xs rounded-md font-medium transition-all ${
              viewMode === 'split' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Split View"
          >
            <Columns2 className="w-3.5 h-3.5 mr-1" />
            <span className="hidden md:inline">Split</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewModeChange('preview')}
            className={`h-7 px-2.5 text-xs rounded-md font-medium transition-all ${
              viewMode === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Preview Only"
          >
            <Eye className="w-3.5 h-3.5 mr-1" />
            <span className="hidden md:inline">Preview</span>
          </Button>
        </div>

        {/* Export & Copy */}
        <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-8 px-2.5 border-slate-200 text-slate-700 hover:bg-slate-50"
            title="Copy Raw Markdown"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span className="ml-1.5 hidden lg:inline">Copy</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="default" size="sm" className="h-8 gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs">
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onExport('md')}>
                📄 Download as .md
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('html')}>
                🌐 Download as .html
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/Sidebar.tsx}
import React, { useState } from 'react';
import { DocumentItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, FileText, Trash2, Search, BookOpen, Clock, ChevronRight, PanelLeftClose } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';

interface SidebarProps {
  documents: DocumentItem[];
  activeDocId: string;
  onSelectDoc: (id: string) => void;
  onCreateDoc: (title: string) => void;
  onDeleteDoc: (id: string) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  documents,
  activeDocId,
  onSelectDoc,
  onCreateDoc,
  onDeleteDoc,
  isOpen,
  onToggleOpen,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [isNewDialogOpen, setIsNewDialogOpen] = useState(false);

  const filteredDocs = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateDoc(newTitle.trim());
    setNewTitle('');
    setIsNewDialogOpen(false);
  };

  if (!isOpen) {
    return (
      <div className="bg-slate-900 border-r border-slate-800 flex flex-col items-center py-4 w-14 shrink-0 transition-all select-none">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleOpen}
          className="text-slate-400 hover:text-white hover:bg-slate-800 mb-4"
          title="Open Sidebar"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            onToggleOpen();
            setIsNewDialogOpen(true);
          }}
          className="text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 mb-2"
          title="New Document"
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>
    );
  }

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 text-slate-300 transition-all shadow-xl z-20">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/50">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-white text-sm tracking-wide">MarkCraft</h1>
            <p className="text-xs text-slate-400">Markdown Studio</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleOpen}
          className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"
          title="Close Sidebar"
        >
          <PanelLeftClose className="w-4 h-4" />
        </Button>
      </div>

      {/* New Document & Search */}
      <div className="p-3 border-b border-slate-800/80 space-y-2.5">
        <Dialog open={isNewDialogOpen} onOpenChange={setIsNewDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium h-9 gap-2 shadow-sm">
              <Plus className="w-4 h-4" />
              New Document
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white text-slate-900 sm:max-w-md">
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Create New Document</DialogTitle>
                <DialogDescription>
                  Give your markdown document a title to get started.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. API Documentation"
                  autoFocus
                  className="border-slate-300 focus-visible:ring-emerald-500"
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsNewDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Create Document
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <div className="relative">
          <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-500" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="pl-8 h-8 text-xs bg-slate-950/60 border-slate-800 text-slate-200 placeholder:text-slate-500 focus-visible:ring-emerald-500"
          />
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredDocs.length === 0 ? (
          <div className="text-center py-8 px-4 text-slate-500 text-xs">
            No documents found
          </div>
        ) : (
          filteredDocs.map((doc) => {
            const isActive = doc.id === activeDocId;
            return (
              <div
                key={doc.id}
                onClick={() => onSelectDoc(doc.id)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                  isActive 
                    ? 'bg-emerald-600/20 text-white border border-emerald-500/30 shadow-xs' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                  <div className="min-w-0">
                    <p className={`text-xs font-medium truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {doc.title}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{doc.updatedAt}</span>
                    </div>
                  </div>
                </div>

                {documents.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteDoc(doc.id);
                    }}
                    className="h-6 w-6 text-slate-500 hover:text-rose-400 hover:bg-slate-800 opacity-0 group-hover:opacity-150 transition-opacity"
                    title="Delete document"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
        <span>{documents.length} document{documents.length === 1 ? '' : 's'}</span>
        <span className="text-emerald-500 font-medium">Auto-saved</span>
      </div>
    </aside>
  );
};
```

```tsx{path=src/components/MarkdownEditor.tsx}
import React, { useRef, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { getWordCount } from '@/utils/markdownParser';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  onCursorChange?: (line: number, col: number) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  onCursorChange,
  placeholder = 'Type your markdown here...',
  autoFocus = true,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { words, chars, readTime } = getWordCount(value);

  const handleSelectionChange = () => {
    if (!textareaRef.current || !onCursorChange) return;
    const text = textareaRef.current.value;
    const selectionEnd = textareaRef.current.selectionEnd;
    const textBeforeCursor = text.substring(0, selectionEnd);
    const lines = textBeforeCursor.split('\n');
    const currentLine = lines.length;
    const currentCol = lines[lines.length - 1].length + 1;
    onCursorChange(currentLine, currentCol);
  };

  // Expose insertion method to window or parent via ref if needed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Tab key support in textarea
      if (e.key === 'Tab' && document.activeElement === textareaRef.current) {
        e.preventDefault();
        const textarea = textareaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newValue = value.substring(0, start) + '  ' + value.substring(end);
        onChange(newValue);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 2;
        }, 0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [value, onChange]);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative border-r border-slate-200">
      {/* Editor Header Banner */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 flex items-center justify-between select-none">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          EDITOR (MARKDOWN)
        </span>
        <span className="text-slate-500 font-mono text-[11px]">UTF-8</span>
      </div>

      {/* Textarea */}
      <div className="flex-1 relative">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onSelect={handleSelectionChange}
          onClick={handleSelectionChange}
          onKeyUp={handleSelectionChange}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="w-full h-full resize-none border-0 rounded-none bg-white p-6 font-mono text-sm leading-relaxed text-slate-800 focus-visible:ring-0 focus-visible:outline-none shadow-inner"
          style={{ height: 'calc(100% - 0px)' }}
        />
      </div>

      {/* Editor Footer / Stats Bar */}
      <div className="bg-white border-t border-slate-200 px-4 py-1.5 text-xs text-slate-500 flex items-center justify-between select-none">
        <div className="flex items-center gap-4">
          <span>{words} words</span>
          <span>{chars} chars</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{readTime}</span>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/MarkdownPreview.tsx}
import React, { useMemo } from 'react';
import { parseMarkdown } from '@/utils/markdownParser';

interface MarkdownPreviewProps {
  markdown: string;
}

export const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ markdown }) => {
  const renderedHtml = useMemo(() => {
    return parseMarkdown(markdown);
  }, [markdown]);

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Preview Header Banner */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 flex items-center justify-between select-none shrink-0">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-sky-500"></span>
          LIVE PREVIEW
        </span>
        <span className="text-slate-500 font-mono text-[11px]">HTML Rendered</span>
      </div>

      {/* Rendered Content Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10">
        <div 
          className="max-w-3xl mx-auto prose prose-slate prose-headings:font-serif prose-headings:text-slate-900 prose-p:text-slate-700 prose-a:text-emerald-600 prose-strong:text-slate-900"
          dangerouslySetInnerHTML={{ __html: renderedHtml }}
        />
      </div>

      {/* Preview Footer */}
      <div className="bg-slate-50 border-t border-slate-200 px-4 py-1.5 text-xs text-slate-400 flex items-center justify-between select-none shrink-0">
        <span>Rendered securely in browser</span>
        <span>MarkCraft Engine v1.0</span>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { DocumentItem, ViewMode } from '@/types';
import { Sidebar } from '@/components/Sidebar';
import { Toolbar } from '@/components/Toolbar';
import { MarkdownEditor } from '@/components/MarkdownEditor';
import { MarkdownPreview } from '@/components/MarkdownPreview';
import { Toaster, toast } from 'sonner';
import { PanelLeftOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: '🌟 Welcome to MarkCraft',
    content: `# Welcome to MarkCraft 🚀

MarkCraft is a modern, distraction-free **Markdown Previewer** crafted with React & Tailwind CSS. Type on the left, watch your formatted masterpiece render instantly on the right.

## ✨ Key Features Supported

- **Headings** (H1 through H6)
- **Text Formatting** (Bold, Italic, Strikethrough)
- **Lists** (Unordered bullets & Ordered numbers)
- **Links & Images**
- **Code Blocks & Inline Code**
- **Blockquotes** & Horizontal Rules

## 📝 Example Code Block

\`\`\`javascript
function greet(name) {
  console.log("Hello, " + name + "!");
}
greet("Markdown Developer");
\`\`\`

## 📌 Checklist & Blockquotes

> "Simplicity is the ultimate sophistication." — Leonardo da Vinci

Check out our [GitHub Repository](https://github.com) or explore the pre-built templates from the top toolbar!

---

*Enjoy writing with MarkCraft!*`,
    updatedAt: 'Just now'
  },
  {
    id: 'doc-2',
    title: '🚀 Project README Template',
    content: `# Awesome Project Name

> A brief description of what this project does and who it is for.

## 🛠️ Installation

Clone the project and install dependencies:

\`\`\`bash
git clone https://github.com/username/project.git
cd project
npm install
npm run dev
\`\`\`

## 🚀 Usage

1. Open your browser and navigate to \`http://localhost:3000\`.
2. Create your first document or load a template.
3. Export your markdown to HTML or .md format.

## 📜 License

Distributed under the MIT License. See \`LICENSE\` for more information.`,
    updatedAt: '2 hours ago'
  }
];

const TEMPLATES: Record<string, { title: string; content: string }> = {
  readme: {
    title: '🚀 Project README',
    content: `# Project Title

> A compelling one-sentence pitch for your project.

## Features

- **Lightning Fast**: Built with modern web tech.
- **Responsive**: Looks stunning on any screen.
- **Customizable**: Easy to extend and style.

## Quick Start

\`\`\`bash
npm install my-project
\`\`\`

## Contributing

Pull requests are welcome. For major changes, please open an issue first.`
  },
  notes: {
    title: '📝 Meeting Notes',
    content: `# Team Sync - ${new Date().toLocaleDateString()}

## 👥 Attendees
- Alice (Engineering)
- Bob (Product)
- Charlie (Design)

## 📌 Agenda
1. Review Q3 roadmap priorities
2. Discuss markdown editor UX improvements
3. Q&A session

## ✅ Action Items
- [ ] Alice to finalize API endpoints by Thursday
- [ ] Bob to update product spec document
- [ ] Charlie to review new color palette`
  },
  blog: {
    title: '✍️ Blog Post Draft',
    content: `# The Future of Web Typography

Published on *${new Date().toLocaleDateString()}* by **Editorial Team**

Typography is the foundation of digital design. As screens become sharper and reading habits shift, how we structure text matters more than ever.

## Why Markdown Wins

Writers love Markdown because it gets out of the way. No bloated WYSIWYG editors, just clean plain text that converts into semantic HTML instantly.

> "Content precedes design. Design in the absence of content is not design, it's decoration." — Jeffrey Zeldman

## Conclusion

Try MarkCraft for your next blog post or technical documentation draft!`
  }
};

export function App() {
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('markcraft_docs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_DOCUMENTS;
  });

  const [activeDocId, setActiveDocId] = useState<string>(documents[0]?.id || 'doc-1');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  // Save documents to localStorage
  useEffect(() => {
    localStorage.setItem('markcraft_docs', JSON.stringify(documents));
  }, [documents]);

  const activeDoc = documents.find(d => d.id === activeDocId) || documents[0];

  const handleUpdateContent = (newContent: string) => {
    setDocuments(docs => docs.map(doc => {
      if (doc.id === activeDocId) {
        return {
          ...doc,
          content: newContent,
          updatedAt: 'Just now'
        };
      }
      return doc;
    }));
  };

  const handleCreateDoc = (title: string) => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title,
      content: `# ${title}\n\nStart writing your markdown here...`,
      updatedAt: 'Just now'
    };
    setDocuments([newDoc, ...documents]);
    setActiveDocId(newDoc.id);
    toast.success(`Created "${title}"`);
  };

  const handleDeleteDoc = (id: string) => {
    if (documents.length <= 1) {
      toast.error('Cannot delete the last remaining document.');
      return;
    }
    const remaining = documents.filter(d => d.id !== id);
    setDocuments(remaining);
    if (activeDocId === id) {
      setActiveDocId(remaining[0].id);
    }
    toast.success('Document deleted');
  };

  const handleLoadTemplate = (templateKey: string) => {
    const template = TEMPLATES[templateKey];
    if (!template) return;
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: template.title,
      content: template.content,
      updatedAt: 'Just now'
    };
    setDocuments([newDoc, ...documents]);
    setActiveDocId(newDoc.id);
    toast.success(`Loaded "${template.title}" template!`);
  };

  const handleInsertMarkdown = (prefix: string, suffix: string = '', defaultText: string = '') => {
    const textarea = document.querySelector('textarea');
    if (!textarea) {
      handleUpdateContent(activeDoc.content + `\n${prefix}${defaultText}${suffix}`);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = activeDoc.content.substring(start, end) || defaultText;
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newContent = activeDoc.content.substring(0, start) + replacement + activeDoc.content.substring(end);
    handleUpdateContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 0);
  };

  const handleExport = (format: 'md' | 'html') => {
    if (format === 'md') {
      const blob = new Blob([activeDoc.content], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${activeDoc.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.md`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('Exported as Markdown (.md)');
    } else {
      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${activeDoc.title}</title>
  <style>
    body { font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #334155; max-width: 800px; margin: 40px auto; padding: 0 20px; }
    h1, h2, h3 { color: #0f172a; }
    pre { background: #0f172a; color: #f8fafc; padding: 16px; border-radius: 8px; overflow-x: auto; }
    code { font-family: ui-monospace, monospace; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
    pre code { background: transparent; padding: 0; }
    blockquote { border-left: 4px solid #10b981; margin: 0; padding-left: 16px; color: #475569; font-style: italic; }
    img { max-width: 100%; border-radius: 8px; }
    a { color: #059669; text-decoration: underline; }
  </style>
</head>
<body>
  <h1>${activeDoc.title}</h1>
  ${activeDoc.content}
</body>
</html>`;
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${activeDoc.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.html`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('Exported as HTML (.html)');
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 font-sans antialiased text-slate-900">
      <Toaster position="bottom-right" richColors />

      {/* Sidebar */}
      <Sidebar
        documents={documents}
        activeDocId={activeDocId}
        onSelectDoc={setActiveDocId}
        onCreateDoc={handleCreateDoc}
        onDeleteDoc={handleDeleteDoc}
        isOpen={isSidebarOpen}
        onToggleOpen={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Studio Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Top Toolbar */}
        <Toolbar
          onInsertMarkdown={handleInsertMarkdown}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          markdown={activeDoc?.content || ''}
          onExport={handleExport}
          onLoadTemplate={handleLoadTemplate}
        />

        {/* Content Pane: Split / Editor / Preview */}
        <main className="flex-1 flex min-h-0 relative overflow-hidden">
          {!isSidebarOpen && (
            <div className="absolute top-3 left-3 z-10">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsSidebarOpen(true)}
                className="h-8 w-8 bg-white/95 backdrop-blur-xs shadow-md border-slate-200 text-slate-700 hover:bg-slate-50"
                title="Open Sidebar"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </Button>
            </div>
          )}

          {(viewMode === 'edit' || viewMode === 'split') && (
            <div className={`h-full ${viewMode === 'split' ? 'w-1/2 border-r border-slate-200' : 'w-full'}`}>
              <MarkdownEditor
                value={activeDoc?.content || ''}
                onChange={handleUpdateContent}
              />
            </div>
          )}

          {(viewMode === 'preview' || viewMode === 'split') && (
            <div className={`h-full ${viewMode === 'split' ? 'w-1/2' : 'w-full'}`}>
              <MarkdownPreview markdown={activeDoc?.content || ''} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
```