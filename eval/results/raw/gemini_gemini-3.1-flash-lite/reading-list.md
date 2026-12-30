tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Plus, Star, Trash2, ArrowUpDown, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type Book = {
  id: string;
  title: string;
  author: string;
  rating: number;
};

export default function App() {
  const [books, setBooks] = useState<Book[]>([
    { id: "1", title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 5 },
    { id: "2", title: "1984", author: "George Orwell", rating: 4 },
  ]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState("5");
  const [sortBy, setSortBy] = useState("title");

  const addBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) return;
    setBooks([...books, { id: Date.now().toString(), title, author, rating: parseInt(rating) }]);
    setTitle("");
    setAuthor("");
  };

  const sortedBooks = useMemo(() => {
    return [...books].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return b.rating - a.rating;
    });
  }, [books, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg">
            <BookOpen size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Reading List</h1>
            <p className="text-slate-500">Track your literary journey with ease.</p>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Add New Book</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={addBook} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Title</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Dune" />
                </div>
                <div className="space-y-1.5">
                  <Label>Author</Label>
                  <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="e.g. Frank Herbert" />
                </div>
                <div className="space-y-1.5">
                  <Label>Rating</Label>
                  <Select value={rating} onValueChange={setRating}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((n) => (
                        <SelectItem key={n} value={n.toString()}>{n} Stars</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 mt-2">
                  <Plus size={16} className="mr-2" /> Add Book
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">Your Library</h2>
              <div className="flex items-center gap-2">
                <ArrowUpDown size={16} className="text-slate-400" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="title">Sort by Title</SelectItem>
                    <SelectItem value="rating">Sort by Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-3">
              {sortedBooks.map((book) => (
                <Card key={book.id} className="group hover:shadow-md transition-shadow border-slate-200">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">{book.title}</h3>
                      <p className="text-sm text-slate-500">{book.author}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < book.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
                          />
                        ))}
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-slate-400 hover:text-rose-600"
                        onClick={() => setBooks(books.filter(b => b.id !== book.id))}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {sortedBooks.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                  No books added yet. Start your collection!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
tsx{path=src/main.tsx}
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
tsx{path=src/index.css}
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --border: 214.3 31.8% 91.4%;
    --primary: 160 84% 39%;
    --primary-foreground: 0 0% 98%;
  }
}

body {
  @apply bg-slate-50 text-slate-900 antialiased;
}