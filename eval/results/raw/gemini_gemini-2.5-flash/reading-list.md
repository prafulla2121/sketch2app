```tsx{path=src/types/book.ts}
export interface Book {
  id: string;
  title: string;
  author: string;
  rating: number; // 1-5
  status: 'want-to-read' | 'reading' | 'completed';
  genre: string;
  notes: string;
  dateAdded: string;
}

export type SortOption = 'rating-desc' | 'rating-asc' | 'title-asc' | 'title-desc' | 'date-desc';
export type FilterStatus = 'all' | 'want-to-read' | 'reading' | 'completed';
```

```tsx{path=src/components/Header.tsx}
import { BookOpen, Sparkles, Library } from "lucide-react";

interface HeaderProps {
  totalBooks: number;
  completedBooks: number;
}

export function Header({ totalBooks, completedBooks }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 text-amber-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-amber-700/60 rounded-xl border border-amber-600/40 shadow-inner">
              <BookOpen className="w-7 h-7 text-amber-200" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-800/80 text-amber-200 text-xs font-medium tracking-wide uppercase border border-amber-700">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Personal Library
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-serif text-white">
            My Reading Sanctuary
          </h1>
          <p className="text-amber-200/80 text-sm md:text-base mt-1 max-w-xl">
            Curate your literary journey, track your ratings, and reflect on the worlds you explore.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-stone-900/40 backdrop-blur-md px-6 py-4 rounded-2xl border border-amber-700/30 shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-800/50 rounded-lg">
              <Library className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <p className="text-xs text-amber-300/70 uppercase tracking-wider font-semibold">Collection</p>
              <p className="text-xl font-bold text-white">{totalBooks} <span className="text-xs font-normal text-amber-300/70">books</span></p>
            </div>
          </div>
          <div className="h-8 w-px bg-amber-700/40 mx-2" />
          <div>
            <p className="text-xs text-amber-300/70 uppercase tracking-wider font-semibold">Completed</p>
            <p className="text-xl font-bold text-emerald-400">{completedBooks} <span className="text-xs font-normal text-amber-300/70">read</span></p>
          </div>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/BookModal.tsx}
import { useState, useEffect } from "react";
import { Book } from "@/types/book";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter 
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Star, BookPlus, Edit3 } from "lucide-react";

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (book: Omit<Book, 'id' | 'dateAdded'>) => void;
  editingBook?: Book | null;
}

const GENRES = [
  "Fiction",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Non-Fiction",
  "Biography",
  "History",
  "Philosophy",
  "Romance",
  "Poetry",
  "Classic",
];

export function BookModal({ isOpen, onClose, onSave, editingBook }: BookModalProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [status, setStatus] = useState<Book['status']>('completed');
  const [genre, setGenre] = useState("Fiction");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setRating(editingBook.rating);
      setStatus(editingBook.status);
      setGenre(editingBook.genre);
      setNotes(editingBook.notes);
    } else {
      setTitle("");
      setAuthor("");
      setRating(5);
      setStatus('completed');
      setGenre("Fiction");
      setNotes("");
    }
    setError("");
  }, [editingBook, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError("Please fill in both title and author.");
      return;
    }

    onSave({
      title: title.trim(),
      author: author.trim(),
      rating: status === 'want-to-read' ? 0 : rating,
      status,
      genre,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-stone-900 border-amber-900/50 text-stone-100 shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 text-amber-400 mb-1">
            {editingBook ? <Edit3 className="w-5 h-5" /> : <BookPlus className="w-5 h-5" />}
            <span className="text-xs font-semibold uppercase tracking-wider">
              {editingBook ? "Edit Entry" : "New Volume"}
            </span>
          </div>
          <DialogTitle className="text-2xl font-serif font-bold text-white">
            {editingBook ? "Edit Book Details" : "Add to Reading List"}
          </DialogTitle>
          <DialogDescription className="text-stone-400">
            Record thoughts, rating, and reading progress for your library.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          {error && (
            <div className="p-3 bg-red-950/60 border border-red-800/80 rounded-xl text-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title" className="text-stone-300 font-medium">Book Title *</Label>
            <Input
              id="title"
              placeholder="e.g. The Shadow of the Wind"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-stone-950 border-stone-800 text-stone-100 focus-visible:ring-amber-600 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="author" className="text-stone-300 font-medium">Author *</Label>
            <Input
              id="author"
              placeholder="e.g. Carlos Ruiz Zafón"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="bg-stone-950 border-stone-800 text-stone-100 focus-visible:ring-amber-600 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-stone-300 font-medium">Status</Label>
              <Select value={status} onValueChange={(val: Book['status']) => setStatus(val)}>
                <SelectTrigger className="bg-stone-950 border-stone-800 text-stone-100 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-stone-900 border-stone-800 text-stone-100">
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="reading">Currently Reading</SelectItem>
                  <SelectItem value="want-to-read">Want to Read</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-stone-300 font-medium">Genre</Label>
              <Select value={genre} onValueChange={setGenre}>
                <SelectTrigger className="bg-stone-950 border-stone-800 text-stone-100 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-stone-900 border-stone-800 text-stone-100">
                  {GENRES.map((g) => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {status !== 'want-to-read' && (
            <div className="space-y-2 bg-stone-950/50 p-4 rounded-xl border border-stone-800/60">
              <Label className="text-stone-300 font-medium block mb-1">Rating</Label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        (hoverRating || rating) >= star
                          ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]"
                          : "text-stone-700"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-3 text-sm font-semibold text-amber-400 bg-amber-950/40 px-3 py-1 rounded-full border border-amber-800/40">
                  {rating} / 5 Stars
                </span>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-stone-300 font-medium">Personal Notes & Review</Label>
            <Textarea
              id="notes"
              placeholder="Key takeaways, memorable quotes, or your thoughts..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-stone-950 border-stone-800 text-stone-100 focus-visible:ring-amber-600 rounded-xl min-h-[90px]"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-stone-700 text-stone-300 hover:bg-stone-800 hover:text-white rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold rounded-xl px-6 shadow-lg shadow-amber-900/20"
            >
              {editingBook ? "Save Changes" : "Add Book"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/BookCard.tsx}
import { Book } from "@/types/book";
import { Star, BookmarkCheck, BookOpen, Clock, Trash2, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

export function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const getStatusBadge = (status: Book['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 text-emerald-300 border border-emerald-800/60 text-xs font-medium">
            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" /> Completed
          </span>
        );
      case 'reading':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/70 text-blue-300 border border-blue-800/60 text-xs font-medium">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Reading
          </span>
        );
      case 'want-to-read':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/70 text-amber-300 border border-amber-800/60 text-xs font-medium">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> Want to Read
          </span>
        );
    }
  };

  return (
    <div className="bg-stone-900/90 hover:bg-stone-900 border border-stone-800/80 hover:border-amber-700/50 rounded-2xl p-6 transition-all duration-300 shadow-md hover:shadow-xl flex flex-col justify-between group">
      <div>
        <div className="flex justify-between items-start gap-4 mb-3">
          {getStatusBadge(book.status)}
          <span className="text-xs font-medium text-stone-400 px-2.5 py-1 bg-stone-800/60 rounded-lg border border-stone-700/40">
            {book.genre}
          </span>
        </div>

        <h3 className="text-xl font-bold font-serif text-white group-hover:text-amber-200 transition-colors leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-stone-400 text-sm font-medium mt-1 mb-4">
          by <span className="text-stone-200 font-semibold">{book.author}</span>
        </p>

        {book.status !== 'want-to-read' && (
          <div className="flex items-center gap-1 mb-4 bg-stone-950/60 py-2 px-3 rounded-xl border border-stone-800/40 w-fit">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    book.rating >= star
                      ? "fill-amber-400 text-amber-400"
                      : "text-stone-700"
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-xs font-bold text-amber-400">
              {book.rating}.0
            </span>
          </div>
        )}

        {book.notes && (
          <div className="bg-stone-950/70 rounded-xl p-3.5 border border-stone-800/60 mb-4">
            <p className="text-stone-300 text-xs italic leading-relaxed line-clamp-3">
              "{book.notes}"
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-stone-800/60 mt-2">
        <span className="text-xs text-stone-500">
          Added {new Date(book.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(book)}
            className="h-8 w-8 p-0 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg"
            title="Edit book"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(book.id)}
            className="h-8 w-8 p-0 text-stone-400 hover:text-red-400 hover:bg-red-950/40 rounded-lg"
            title="Delete book"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/Toolbar.tsx}
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Search, Plus, ArrowUpDown, Filter } from "lucide-react";
import { SortOption, FilterStatus } from "@/types/book";

interface ToolbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortBy: SortOption;
  setSortBy: (s: SortOption) => void;
  filterStatus: FilterStatus;
  setFilterStatus: (f: FilterStatus) => void;
  onOpenAddModal: () => void;
}

export function Toolbar({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  filterStatus,
  setFilterStatus,
  onOpenAddModal,
}: ToolbarProps) {
  return (
    <div className="bg-stone-900 border border-stone-800 p-4 md:p-6 rounded-2xl shadow-xl flex flex-col gap-4 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-stone-950 border-stone-800 text-stone-100 placeholder:text-stone-500 focus-visible:ring-amber-600 rounded-xl h-11"
          />
        </div>

        {/* Add Button */}
        <Button
          onClick={onOpenAddModal}
          className="w-full md:w-auto bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-6 h-11 rounded-xl shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Add New Book</span>
        </Button>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-stone-800/80">
        {/* Status filter buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs text-stone-400 flex items-center gap-1 mr-2 font-medium">
            <Filter className="w-3.5 h-3.5 text-amber-500" /> Filter:
          </span>
          {[
            { id: 'all', label: 'All' },
            { id: 'completed', label: 'Completed' },
            { id: 'reading', label: 'Reading' },
            { id: 'want-to-read', label: 'Want to Read' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id as FilterStatus)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filterStatus === tab.id
                  ? "bg-amber-600/90 text-stone-950 font-semibold shadow-sm"
                  : "bg-stone-950/70 text-stone-300 hover:bg-stone-800 border border-stone-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-stone-400 flex items-center gap-1 font-medium whitespace-nowrap">
            <ArrowUpDown className="w-3.5 h-3.5 text-amber-500" /> Sort by:
          </span>
          <Select value={sortBy} onValueChange={(val: SortOption) => setSortBy(val)}>
            <SelectTrigger className="bg-stone-950 border-stone-800 text-stone-200 text-xs rounded-xl h-9 w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-stone-900 border-stone-800 text-stone-100 text-xs">
              <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
              <SelectItem value="rating-asc">Rating: Low to High</SelectItem>
              <SelectItem value="title-asc">Title: A to Z</SelectItem>
              <SelectItem value="title-desc">Title: Z to A</SelectItem>
              <SelectItem value="date-desc">Recently Added</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Book, SortOption, FilterStatus } from "@/types/book";
import { Header } from "@/components/Header";
import { Toolbar } from "@/components/Toolbar";
import { BookCard } from "@/components/BookCard";
import { BookModal } from "@/components/BookModal";
import { BookOpen, Sparkles } from "lucide-react";

const INITIAL_BOOKS: Book[] = [
  {
    id: "1",
    title: "Dune",
    author: "Frank Herbert",
    rating: 5,
    status: "completed",
    genre: "Sci-Fi & Fantasy",
    notes: "A masterclass in world-building and political intrigue on a desert planet.",
    dateAdded: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: "2",
    title: "The Shadow of the Wind",
    author: "Carlos Ruiz Zafón",
    rating: 5,
    status: "completed",
    genre: "Mystery & Thriller",
    notes: "Lyrical prose, gothic Barcelona setting, and an unforgettable love for books.",
    dateAdded: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "3",
    title: "Atomic Habits",
    author: "James Clear",
    rating: 4,
    status: "reading",
    genre: "Non-Fiction",
    notes: "Practical framework for improving every day through tiny 1% shifts.",
    dateAdded: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "4",
    title: "Project Hail Mary",
    author: "Andy Weir",
    rating: 5,
    status: "want-to-read",
    genre: "Sci-Fi & Fantasy",
    notes: "Heard amazing things about the witty protagonist and hard sci-fi problem solving.",
    dateAdded: new Date().toISOString(),
  },
];

export default function App() {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem("my_reading_list");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
    return INITIAL_BOOKS;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("rating-desc");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  useEffect(() => {
    localStorage.setItem("my_reading_list", JSON.stringify(books));
  }, [books]);

  const handleSaveBook = (bookData: Omit<Book, 'id' | 'dateAdded'>) => {
    if (editingBook) {
      setBooks(books.map((b) => (b.id === editingBook.id ? { ...b, ...bookData } : b)));
      setEditingBook(null);
    } else {
      const newBook: Book = {
        ...bookData,
        id: Date.now().toString(),
        dateAdded: new Date().toISOString(),
      };
      setBooks([newBook, ...books]);
    }
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleDeleteBook = (id: string) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const handleOpenAdd = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  // Filter books
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || book.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Sort books
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === 'rating-desc') {
      return b.rating - a.rating;
    }
    if (sortBy === 'rating-asc') {
      return a.rating - b.rating;
    }
    if (sortBy === 'title-asc') {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === 'title-desc') {
      return b.title.localeCompare(a.title);
    }
    if (sortBy === 'date-desc') {
      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
    return 0;
  });

  const completedCount = books.filter((b) => b.status === 'completed').length;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-600 selection:text-white">
      <Header totalBooks={books.length} completedBooks={completedCount} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Toolbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          onOpenAddModal={handleOpenAdd}
        />

        {sortedBooks.length === 0 ? (
          <div className="bg-stone-900/60 border border-stone-800/80 rounded-2xl p-12 text-center my-12 shadow-inner">
            <div className="w-16 h-16 bg-amber-900/30 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-800/40">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-serif text-white mb-2">No volumes found</h3>
            <p className="text-stone-400 text-sm max-w-md mx-auto mb-6">
              {searchQuery || filterStatus !== 'all'
                ? "Try adjusting your search query or filter criteria to discover your books."
                : "Your reading sanctuary is currently empty. Add your first book to begin tracking."}
            </p>
            {searchQuery || filterStatus !== 'all' ? (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilterStatus("all");
                }}
                className="text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300 bg-amber-950/40 px-4 py-2 rounded-xl border border-amber-800/60 transition-colors"
              >
                Reset Filters
              </button>
            ) : (
              <button
                onClick={handleOpenAdd}
                className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-6 py-2.5 rounded-xl shadow-lg transition-all"
              >
                Add First Book
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-stone-900 bg-stone-950 py-6 text-center text-xs text-stone-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>My Reading Sanctuary &bull; Built with passion for great literature</span>
          </p>
          <p className="text-stone-600">
            Ratings & notes persist in your browser storage.
          </p>
        </div>
      </footer>

      <BookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveBook}
        editingBook={editingBook}
      />
    </div>
  );
}
```