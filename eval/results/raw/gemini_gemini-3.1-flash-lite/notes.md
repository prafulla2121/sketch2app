tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Plus, Search, Trash2, FileText, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", title: "Welcome Note", content: "Start writing your thoughts here...", updatedAt: new Date() },
  ]);
  const [selectedId, setSelectedId] = useState<string>("1");
  const [search, setSearch] = useState("");

  const filteredNotes = useMemo(() => 
    notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()))
  , [notes, search]);

  const selectedNote = notes.find(n => n.id === selectedId);

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date() } : n));
  };

  const createNote = () => {
    const newNote: Note = { id: Date.now().toString(), title: "Untitled", content: "", updatedAt: new Date() };
    setNotes([newNote, ...notes]);
    setSelectedId(newNote.id);
  };

  return (
    <div className="flex h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Sidebar */}
      <aside className="w-80 border-r border-stone-200 bg-white flex flex-col">
        <div className="p-4 border-b border-stone-100 flex items-center justify-between">
          <h1 className="font-bold text-lg text-emerald-800 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Notes
          </h1>
          <Button size="icon" variant="ghost" onClick={createNote} className="text-emerald-700 hover:bg-emerald-50">
            <Plus className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-stone-400" />
            <Input 
              placeholder="Search notes..." 
              className="pl-9 bg-stone-50 border-stone-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredNotes.map(note => (
            <button
              key={note.id}
              onClick={() => setSelectedId(note.id)}
              className={cn(
                "w-full text-left p-3 rounded-lg transition-all text-sm group",
                selectedId === note.id ? "bg-emerald-50 shadow-sm" : "hover:bg-stone-100"
              )}
            >
              <div className="font-medium truncate">{note.title || "Untitled"}</div>
              <div className="text-xs text-stone-500 truncate mt-0.5">{note.content || "No content"}</div>
            </button>
          ))}
        </div>
      </aside>

      {/* Editor */}
      <main className="flex-1 flex flex-col bg-stone-50">
        {selectedNote ? (
          <div className="flex flex-col h-full p-8 max-w-3xl mx-auto w-full">
            <input
              className="text-3xl font-bold bg-transparent border-none outline-none mb-6 text-stone-950 placeholder:text-stone-300"
              placeholder="Title"
              value={selectedNote.title}
              onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
            />
            <textarea
              className="flex-1 bg-transparent border-none outline-none resize-none text-stone-700 leading-relaxed placeholder:text-stone-400"
              placeholder="Start writing..."
              value={selectedNote.content}
              onChange={(e) => updateNote(selectedNote.id, { content: e.target.value })}
            />
            <div className="pt-4 border-t border-stone-200 flex justify-between items-center">
              <span className="text-xs text-stone-400">Last updated: {selectedNote.updatedAt.toLocaleTimeString()}</span>
              <Button 
                variant="ghost" 
                className="text-red-600 hover:bg-red-50"
                onClick={() => {
                  setNotes(notes.filter(n => n.id !== selectedId));
                  setSelectedId(notes[0]?.id || "");
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" /> Delete
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-stone-400">
            Select a note to view or create a new one
          </div>
        )}
      </main>
    </div>
  );
}
