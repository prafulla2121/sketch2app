```tsx{path=src/App.tsx}
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Eye, Sparkles } from "lucide-react";

// Simple Markdown Parser
const parseMarkdown = (text: string) => {
  let html = text
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-extrabold mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" class="text-emerald-600 hover:underline" target="_blank">$1</a>')
    .replace(/\n/gim, '<br />');

  return html;
};

export default function App() {
  const [markdown, setMarkdown] = useState(`# Welcome to Markdown Editor
## Features
- **Bold** and *Italic* text
- Links like [Google](https://google.com)
- Lists

### Start typing on the left!`);

  const renderedHtml = useMemo(() => parseMarkdown(markdown), [markdown]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-lg shadow-emerald-200">
            <Sparkles size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">MarkCraft</h1>
            <p className="text-slate-500 text-sm">Minimalist markdown previewer</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 h-[calc(100vh-160px)]">
        <Card className="flex flex-col h-full border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-100/50 border-b py-3 flex flex-row items-center gap-2">
            <FileText size={16} className="text-slate-500" />
            <CardTitle className="text-sm font-medium text-slate-600">Editor</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <Textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="h-full w-full resize-none border-none p-6 focus-visible:ring-0 font-mono text-sm leading-relaxed"
              placeholder="Type your markdown here..."
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-full border-slate-200 shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-slate-100/50 border-b py-3 flex flex-row items-center gap-2">
            <Eye size={16} className="text-slate-500" />
            <CardTitle className="text-sm font-medium text-slate-600">Preview</CardTitle>
          </CardHeader>
          <ScrollArea className="flex-1">
            <div 
              className="p-6 prose prose-slate max-w-none"
              dangerouslySetInnerHTML={{ __html: renderedHtml }} 
            />
          </ScrollArea>
        </Card>
      </main>
    </div>
  );
}
```