```tsx{path=src/types.ts}
export interface Book {
  id: string;
  title: string;
  author: string;
  rating: number; // 1 to 5
  genre: string;
  status: "Want to Read" | "Reading" | "Completed";
  notes?: string;
  dateAdded: string;
}

export type SortOption = "rating-desc" | "rating-asc" | "title-asc" | "title-desc" | "date-desc";
```

```tsx{path=src/components/Header.tsx}
import { BookOpen, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  totalBooks: number;
  completedBooks: number;
}

export function Header({ totalBooks, completedBooks }: HeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 p-8 text-amber-50 shadow-xl mb-8">
      <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-amber-600/20 blur-3xl pointer-events-none" />
      <div className="absolute right-40 top-0 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-amber-300 font-medium text-sm tracking-wider uppercase mb-2">
            <BookOpen className="h-4 w-4" />
            <span>Personal Library & Reading Journal</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white">
            ShelfLife Studio
          </h1>
          <p className="text-amber-200/80 mt-1 max-w-md text-sm md:text-base">
            Curate your reading journey, rate your favorite masterpieces, and organize your literary adventures.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md p-4 rounded-xl border border-amber-700/40">
          <div className="p-2.5 rounded-lg bg-amber-500/20 text-amber-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs text-amber-300/80 font-medium uppercase tracking-wider">Reading Stats</div>
            <div className="text-lg font-bold text-white flex items-center gap-2">
              <span>{completedBooks} Completed</span>
              <span className="text-amber-500/50">•</span>
              <span className="text-amber-200/80 text-sm font-normal">{totalBooks} Total Books</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/BookForm.tsx}
import { useState } from "react";
import { Book } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, PlusCircle, BookPlus } from "lucide-react";

interface BookFormProps {
  onAddBook: (book: Omit<Book, "id" | "dateAdded">) => void;
}

const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Biography",
  "History",
  "Philosophy",
  "Romance",
  "Poetry",
  "Other"
];

export function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [genre, setGenre] = useState("Fiction");
  const [status, setStatus] = useState<"Want to Read" | "Reading" | "Completed">("Completed");
  const [notes, setNotes] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    onAddBook({
      title: title.trim(),
      author: author.trim(),
      rating: status === "Want to Read" ? 0 : rating,
      genre,
      status,
      notes: notes.trim() || undefined,
    });

    // Reset form
    setTitle("");
    setAuthor("");
    setRating(5);
    setNotes("");
  };

  return (
    <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-6 shadow-sm">
      <div className="flex items-center gap-2 pb-4 mb-4 border-b border-amber-200/60">
        <div className="p-2 rounded-lg bg-amber-800 text-amber-50">
          <BookPlus className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-serif font-bold text-lg text-amber-950">Add New Book</h2>
          <p className="text-xs text-amber-800/70">Record a new title to your reading ledger</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="title" className="text-xs font-semibold uppercase tracking-wider text-amber-900">
            Book Title *
          </Label>
          <Input
            id="title"
            placeholder="e.g. The Shadow of the Wind"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="bg-white/80 border-amber-200 focus-visible:ring-amber-600"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="author" className="text-xs font-semibold uppercase tracking-wider text-amber-900">
            Author *
          </Label>
          <Input
            id="author"
            placeholder="e.g. Carlos Ruiz Zafón"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            className="bg-white/80 border-amber-200 focus-visible:ring-amber-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="genre" className="text-xs font-semibold uppercase tracking-wider text-amber-900">
              Genre
            </Label>
            <Select value={genre} onValueChange={setGenre}>
              <SelectTrigger id="genre" className="bg-white/80 border-amber-200">
                <SelectValue placeholder="Select genre" />
              </SelectTrigger>
              <SelectContent>
                {GENRES.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="status" className="text-xs font-semibold uppercase tracking-wider text-amber-900">
              Status
            </Label>
            <Select value={status} onValueChange={(v: any) => setStatus(v)}>
              <SelectTrigger id="status" className="bg-white/80 border-amber-200">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Reading">Reading</SelectItem>
                <SelectItem value="Want to Read">Want to Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {status !== "Want to Read" && (
          <div className="space-y-1.5 py-1">
            <Label className="text-xs font-semibold uppercase tracking-wider text-amber-900 block mb-1">
              Rating
            </Label>
            <div className="flex items-center gap-1 bg-white/60 p-2.5 rounded-lg border border-amber-200/60 w-fit">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className="p-1 focus:outline-none transition-transform hover:scale-110"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  title={`${star} Star${star > 1 ? "s" : ""}`}
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      (hoverRating || rating) >= star
                        ? "fill-amber-500 text-amber-500"
                        : "text-amber-300 hover:text-amber-400"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm font-medium text-amber-900">
                {rating} / 5
              </span>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="notes" className="text-xs font-semibold uppercase tracking-wider text-amber-900">
            Review / Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Key takeaways, memorable quotes, or thoughts..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="bg-white/80 border-amber-200 resize-none h-20 focus-visible:ring-amber-600"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-amber-800 hover:bg-amber-900 text-amber-50 font-medium shadow-md transition-all py-5 mt-2"
        >
          <PlusCircle className="h-4 w-4 mr-2" />
          Add to Bookshelf
        </Button>
      </form>
    </div>
  );
}
```

```tsx{path=src/components/BookCard.tsx}
import { useState } from "react";
import { Book } from "../types";
import { Star, Trash2, Edit3, Check, X, BookOpen, Clock, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
  onUpdate: (book: Book) => void;
}

export function BookCard({ book, onDelete, onUpdate }: BookCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [rating, setRating] = useState(book.rating);
  const [genre, setGenre] = useState(book.genre);
  const [status, setStatus] = useState(book.status);
  const [notes, setNotes] = useState(book.notes || "");
  const [hoverRating, setHoverRating] = useState(0);

  const handleSave = () => {
    if (!title.trim() || !author.trim()) return;
    onUpdate({
      ...book,
      title: title.trim(),
      author: author.trim(),
      rating: status === "Want to Read" ? 0 : rating,
      genre,
      status,
      notes: notes.trim() || undefined,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(book.title);
    setAuthor(book.author);
    setRating(book.rating);
    setGenre(book.genre);
    setStatus(book.status);
    setNotes(book.notes || "");
    setIsEditing(false);
  };

  const getStatusBadge = (s: Book["status"]) => {
    switch (s) {
      case "Completed":
        return (
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 flex items-center gap-1 font-normal">
            <CheckCircle2 className="h-3 w-3" /> Completed
          </Badge>
        );
      case "Reading":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 flex items-center gap-1 font-normal">
            <BookOpen className="h-3 w-3" /> Reading
          </Badge>
        );
      case "Want to Read":
        return (
          <Badge variant="outline" className="bg-stone-100 text-stone-600 border-stone-200 flex items-center gap-1 font-normal">
            <Clock className="h-3 w-3" /> Want to Read
          </Badge>
        );
    }
  };

  if (isEditing) {
    return (
      <div className="rounded-2xl bg-white border border-amber-300 p-5 shadow-md space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="font-serif font-bold text-amber-950 text-base">Edit Book Details</h3>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={handleCancel} className="h-8 px-2 text-stone-600">
              <X className="h-4 w-4 mr-1" /> Cancel
            </Button>
            <Button size="sm" onClick={handleSave} className="h-8 px-3 bg-amber-800 hover:bg-amber-900 text-white">
              <Check className="h-4 w-4 mr-1" /> Save
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-stone-600 mb-1 block">Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="h-9" />
          </div>
          <div>
            <label className="text-xs font-medium text-stone-600 mb-1 block">Author</label>
            <Input value={author} onChange={(e) => setAuthor(e.target.value)} className="h-9" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-stone-600 mb-1 block">Genre</label>
              <Input value={genre} onChange={(e) => setGenre(e.target.value)} className="h-9" />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-600 mb-1 block">Status</label>
              <Select value={status} onValueChange={(v: any) => setStatus(v)}>
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Reading">Reading</SelectItem>
                  <SelectItem value="Want to Read">Want to Read</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {status !== "Want to Read" && (
            <div>
              <label className="text-xs font-medium text-stone-600 mb-1 block">Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className="p-1 focus:outline-none"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        (hoverRating || rating) >= star
                          ? "fill-amber-500 text-amber-500"
                          : "text-stone-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-stone-700 font-medium">{rating}/5</span>
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-stone-600 mb-1 block">Notes / Review</label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="h-20 text-sm resize-none" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-2xl bg-white border border-amber-900/10 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-800/80 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="text-xs font-semibold text-amber-800/70 tracking-wider uppercase mb-1 block">
              {book.genre}
            </span>
            <h3 className="font-serif font-bold text-stone-900 text-lg leading-snug group-hover:text-amber-900 transition-colors">
              {book.title}
            </h3>
            <p className="text-stone-600 text-sm italic mt-0.5">by {book.author}</p>
          </div>
          
          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-stone-400 hover:text-amber-800 hover:bg-amber-50"
              onClick={() => setIsEditing(true)}
              title="Edit book"
            >
              <Edit3 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-stone-400 hover:text-rose-600 hover:bg-rose-50"
              onClick={() => onDelete(book.id)}
              title="Delete book"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3 my-3">
          {getStatusBadge(book.status)}
          
          {book.status !== "Want to Read" && (
            <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/60">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3.5 w-3.5 ${
                      book.rating >= star
                        ? "fill-amber-500 text-amber-500"
                        : "text-amber-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-amber-900 ml-1">{book.rating}.0</span>
            </div>
          )}
        </div>

        {book.notes && (
          <div className="mt-3 pt-3 border-t border-stone-100">
            <p className="text-stone-700 text-xs leading-relaxed bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/60">
              "{book.notes}"
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100/80 flex items-center justify-between text-xs text-stone-400">
        <span>Added {book.dateAdded}</span>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/BookList.tsx}
import { useState, useMemo } from "react";
import { Book, SortOption } from "../types";
import { BookCard } from "./BookCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ArrowUpDown, BookOpenCheck, Filter } from "lucide-react";
import { Empty } from "@/components/ui/empty";

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onUpdate: (book: Book) => void;
}

export function BookList({ books, onDelete, onUpdate }: BookListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("date-desc");
  const [filterGenre, setFilterGenre] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Extract unique genres for filtering
  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre));
    return Array.from(set);
  }, [books]);

  // Filter and sort books
  const filteredAndSortedBooks = useMemo(() => {
    let result = [...books];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      );
    }

    // Genre filter
    if (filterGenre !== "all") {
      result = result.filter((b) => b.genre === filterGenre);
    }

    // Status filter
    if (filterStatus !== "all") {
      result = result.filter((b) => b.status === filterStatus);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case "rating-desc":
          return b.rating - a.rating;
        case "rating-asc":
          return a.rating - b.rating;
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "date-desc":
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });

    return result;
  }, [books, searchQuery, sortBy, filterGenre, filterStatus]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between bg-white p-4 rounded-2xl border border-amber-900/10 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-stone-50/50 border-stone-200 focus-visible:ring-amber-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px] bg-stone-50/50 border-stone-200 text-xs">
              <Filter className="h-3.5 w-3.5 mr-1.5 text-stone-500" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Reading">Reading</SelectItem>
              <SelectItem value="Want to Read">Want to Read</SelectItem>
            </SelectContent>
          </Select>

          {/* Genre Filter */}
          {genres.length > 0 && (
            <Select value={filterGenre} onValueChange={setFilterGenre}>
              <SelectTrigger className="w-[140px] bg-stone-50/50 border-stone-200 text-xs">
                <SelectValue placeholder="Genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                {genres.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {/* Sort Select */}
          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className="w-[160px] bg-stone-50/50 border-stone-200 text-xs font-medium">
              <ArrowUpDown className="h-3.5 w-3.5 mr-1.5 text-amber-800" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating-desc">Highest Rated (5-1)</SelectItem>
              <SelectItem value="rating-asc">Lowest Rated (1-5)</SelectItem>
              <SelectItem value="title-asc">Title (A-Z)</SelectItem>
              <SelectItem value="title-desc">Title (Z-A)</SelectItem>
              <SelectItem value="date-desc">Recently Added</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Book Grid */}
      {filteredAndSortedBooks.length === 0 ? (
        <div className="rounded-2xl bg-white border border-amber-900/10 p-12 text-center shadow-sm">
          <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-800 mb-3">
            <BookOpenCheck className="h-6 w-6" />
          </div>
          <h3 className="font-serif font-bold text-stone-900 text-lg">No books found</h3>
          <p className="text-stone-500 text-sm mt-1 max-w-sm mx-auto">
            {books.length === 0
              ? "Your bookshelf is currently empty. Add your first book using the form on the left!"
              : "No books match your current search or filter criteria."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAndSortedBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Book } from "./types";
import { Header } from "./components/Header";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Sparkles, Bookmark, BookOpen } from "lucide-react";

const INITIAL_BOOKS: Book[] = [
  {
    id: "1",
    title: "Dune",
    author: "Frank Herbert",
    rating: 5,
    genre: "Sci-Fi & Fantasy",
    status: "Completed",
    notes: "An absolute masterpiece of world-building and political intrigue on a desert planet.",
    dateAdded: "2025-01-15",
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    rating: 4,
    genre: "Non-Fiction",
    status: "Completed",
    notes: "Practical, actionable advice on compounding small daily improvements.",
    dateAdded: "2025-02-01",
  },
  {
    id: "3",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    rating: 5,
    genre: "Sci-Fi & Fantasy",
    status: "Reading",
    notes: "Exquisite lyrical prose. Kvothe's storytelling is mesmerizing.",
    dateAdded: "2025-02-18",
  },
  {
    id: "4",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    rating: 4,
    genre: "Fiction",
    status: "Want to Read",
    dateAdded: "2025-02-25",
  },
];

export default function App() {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem("shelflife_books");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load books from localStorage", e);
      }
    }
    return INITIAL_BOOKS;
  });

  useEffect(() => {
    localStorage.setItem("shelflife_books", JSON.stringify(books));
  }, [books]);

  const handleAddBook = (newBookData: Omit<Book, "id" | "dateAdded">) => {
    const newBook: Book = {
      ...newBookData,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setBooks([newBook, ...books]);
    toast.success(`Added "${newBook.title}" to your shelf!`);
  };

  const handleDeleteBook = (id: string) => {
    const bookToDelete = books.find((b) => b.id === id);
    setBooks(books.filter((b) => b.id !== id));
    toast.info(`Removed "${bookToDelete?.title || "book"}" from your shelf.`);
  };

  const handleUpdateBook = (updatedBook: Book) => {
    setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    toast.success(`Updated "${updatedBook.title}".`);
  };

  const completedCount = books.filter((b) => b.status === "Completed").length;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900 pb-16">
      <Toaster position="bottom-right" richColors />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Header totalBooks={books.length} completedBooks={completedCount} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-4 sticky top-6">
            <BookForm onAddBook={handleAddBook} />
          </div>

          {/* Right Column: Book List & Filters */}
          <div className="lg:col-span-8">
            <BookList
              books={books}
              onDelete={handleDeleteBook}
              onUpdate={handleUpdateBook}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
```