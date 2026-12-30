```tsx{path=src/types/expense.ts}
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export type Category = 'Food & Dining' | 'Bills & Utilities' | 'Entertainment' | 'Shopping' | 'Transport' | 'Health' | 'Other';

export const CATEGORIES: Category[] = [
  'Food & Dining',
  'Bills & Utilities',
  'Entertainment',
  'Shopping',
  'Transport',
  'Health',
  'Other',
];

export const CATEGORY_COLORS: Record<Category, string> = {
  'Food & Dining': '#f59e0b', // amber-500
  'Bills & Utilities': '#3b82f6', // blue-500
  'Entertainment': '#ec4899', // pink-500
  'Shopping': '#8b5cf6', // violet-500
  'Transport': '#10b981', // emerald-500
  'Health': '#06b6d4', // cyan-500
  'Other': '#64748b', // slate-500
};
```tsx{path=src/components/Header.tsx}
import { Wallet, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2">
              SpendPulse
              <Badge variant="outline" className="text-xs font-normal border-emerald-200 bg-emerald-50 text-emerald-700">
                <Sparkles className="h-3 w-3 mr-1" /> Pro Tracker
              </Badge>
            </h1>
            <p className="text-xs text-slate-500">Monitor your cash flow and budget distribution</p>
          </div>
        </div>
      </div>
    </header>
  );
}
```tsx{path=src/components/ExpenseForm.tsx}
import { useState } from "react";
import { Category, CATEGORIES } from "@/types/expense";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, DollarSign, Tag, Calendar, FileText } from "lucide-react";
import { toast } from "sonner";

interface ExpenseFormProps {
  onAddExpense: (expense: { title: string; amount: number; category: string; date: string; notes?: string }) => void;
  currencySymbol: string;
}

export function ExpenseForm({ onAddExpense, currencySymbol }: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food & Dining");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a title");
      return;
    }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error("Please enter a valid positive amount");
      return;
    }

    onAddExpense({
      title: title.trim(),
      amount: numAmount,
      category,
      date,
      notes: notes.trim() || undefined,
    });

    toast.success("Expense added successfully!");
    setTitle("");
    setAmount("");
    setNotes("");
  };

  return (
    <Card className="border-slate-200/80 shadow-md bg-white rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white pb-6">
        <div className="flex items-center gap-2">
          <PlusCircle className="h-5 w-5 opacity-90" />
          <CardTitle className="text-lg font-bold">Add New Expense</CardTitle>
        </div>
        <CardDescription className="text-emerald-100 text-xs">
          Record your purchases and keep track of daily spending
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-slate-400" /> Expense Title
            </Label>
            <Input
              id="title"
              placeholder="e.g., Grocery shopping, Netflix..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl border-slate-200 focus-visible:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-slate-400" /> Amount ({currencySymbol})
              </Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl border-slate-200 focus-visible:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-slate-400" /> Category
              </Label>
              <Select value={category} onValueChange={(val) => setCategory(val as Category)}>
                <SelectTrigger id="category" className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" /> Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border-slate-200 focus-visible:ring-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-xs font-semibold text-slate-700">
              Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              placeholder="Add any extra details..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded-xl border-slate-200 resize-none h-20 focus-visible:ring-emerald-500"
            />
          </div>

          <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md shadow-emerald-600/20 font-medium py-2.5">
            Add Expense
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
```tsx{path=src/components/ExpenseStats.tsx}
import { Expense } from "@/types/expense";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, TrendingUp, Calendar, CreditCard } from "lucide-react";

interface ExpenseStatsProps {
  expenses: Expense[];
  currencySymbol: string;
}

export function ExpenseStats({ expenses, currencySymbol }: ExpenseStatsProps) {
  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  // Current month expenses
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthAmount = expenses
    .filter((item) => {
      const d = new Date(item.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, item) => sum + item.amount, 0);

  const averageExpense = expenses.length > 0 ? totalAmount / expenses.length : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="rounded-2xl border-slate-200/80 shadow-sm bg-white hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Running Total</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">
                {currencySymbol}{totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Wallet className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200/80 shadow-sm bg-white hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">This Month</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">
                {currencySymbol}{monthAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Calendar className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200/80 shadow-sm bg-white hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Transactions</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{expenses.length}</h3>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <CreditCard className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200/80 shadow-sm bg-white hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Average / Expense</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">
                {currencySymbol}{averageExpense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```tsx{path=src/components/ExpenseChart.tsx}
import { useMemo } from "react";
import { Expense, CATEGORY_COLORS, Category } from "@/types/expense";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { PieChart as PieIcon, AlertCircle } from "lucide-react";

interface ExpenseChartProps {
  expenses: Expense[];
  currencySymbol: string;
}

export function ExpenseChart({ expenses, currencySymbol }: ExpenseChartProps) {
  const chartData = useMemo(() => {
    const totals: Record<string, number> = {};

    expenses.forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    });

    return Object.keys(totals)
      .map((cat) => ({
        name: cat,
        value: totals[cat],
        color: CATEGORY_COLORS[cat as Category] || "#64748b",
      }))
      .filter((item) => item.value > 0);
  }, [expenses]);

  const totalSum = chartData.reduce((acc, curr) => acc + curr.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = totalSum > 0 ? ((data.value / totalSum) * 100).toFixed(1) : 0;
      return (
        <div className="bg-slate-900 text-white text-xs rounded-xl p-3 shadow-lg border border-slate-800">
          <p className="font-semibold">{data.name}</p>
          <p className="text-emerald-400 font-bold mt-1">
            {currencySymbol}{data.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-slate-400 text-[10px] mt-0.5">{percentage}% of total expenses</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-md bg-white flex flex-col h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PieIcon className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base font-bold text-slate-900">Spending by Category</CardTitle>
          </div>
        </div>
        <CardDescription className="text-xs text-slate-500">
          Visual breakdown of your budget allocations
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center p-4">
        {chartData.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-400">
            <AlertCircle className="h-10 w-10 mb-2 opacity-40 text-emerald-600" />
            <p className="text-sm font-medium text-slate-600">No expense data yet</p>
            <p className="text-xs text-slate-400 mt-1">Add some expenses to see the category breakdown chart.</p>
          </div>
        ) : (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => <span className="text-xs text-slate-700 font-medium">{value}</span>}
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```tsx{path=src/components/ExpenseList.tsx}
import { useState } from "react";
import { Expense, CATEGORIES, Category } from "@/types/expense";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Search, Receipt, Calendar, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
  onClearAll: () => void;
  currencySymbol: string;
}

export function ExpenseList({ expenses, onDeleteExpense, onClearAll, currencySymbol }: ExpenseListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "ALL" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Card className="rounded-2xl border-slate-200/80 shadow-md bg-white flex flex-col h-full">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base font-bold text-slate-900">Recent Transactions</CardTitle>
          </div>
          {expenses.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearAll}
              className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200 rounded-xl"
            >
              Clear All
            </Button>
          )}
        </div>
        <CardDescription className="text-xs text-slate-500">
          Search and manage your logged expenditures
        </CardDescription>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="relative sm:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-xl border-slate-200 text-xs focus-visible:ring-emerald-500"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="rounded-xl border-slate-200 text-xs">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent className="rounded-xl text-xs">
              <SelectItem value="ALL">All Categories</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="flex-1 px-4 sm:px-6 pb-6 pt-0 overflow-y-auto max-h-[420px]">
        {filteredExpenses.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <Receipt className="h-10 w-10 mx-auto mb-2 opacity-30 text-emerald-600" />
            <p className="text-sm font-medium text-slate-600">No transactions found</p>
            <p className="text-xs text-slate-400 mt-1">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-all duration-200"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Tag className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-slate-900 text-sm truncate">{item.title}</h4>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <Badge variant="secondary" className="text-[10px] font-normal px-2 py-0.5 bg-slate-200/70 text-slate-700">
                        {item.category}
                      </Badge>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {item.date}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-xs text-slate-500 mt-1 italic truncate max-w-xs">{item.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {currencySymbol}{item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteExpense(item.id)}
                    className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```tsx{path=src/App.tsx}
import { useState, useEffect } from "react";
import { Expense } from "@/types/expense";
import { Header } from "@/components/Header";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseStats } from "@/components/ExpenseStats";
import { ExpenseChart } from "@/components/ExpenseChart";
import { ExpenseList } from "@/components/ExpenseList";
import { Toaster, toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const INITIAL_EXPENSES: Expense[] = [
  {
    id: "1",
    title: "Whole Foods Groceries",
    amount: 84.50,
    category: "Food & Dining",
    date: new Date().toISOString().split("T")[0],
    notes: "Organic veggies and fruit",
  },
  {
    id: "2",
    title: "Electric Bill",
    amount: 120.00,
    category: "Bills & Utilities",
    date: new Date(Date.now() - 86400000 * 2).toISOString().split("T")[0],
    notes: "Monthly power supply",
  },
  {
    id: "3",
    title: "Cinema Night",
    amount: 32.00,
    category: "Entertainment",
    date: new Date(Date.now() - 86400000 * 4).toISOString().split("T")[0],
    notes: "IMAX tickets",
  },
  {
    id: "4",
    title: "Subway Pass",
    amount: 45.00,
    category: "Transport",
    date: new Date(Date.now() - 86400000 * 5).toISOString().split("T")[0],
    notes: "Monthly metro card refill",
  },
];

export function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("spendpulse_expenses");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_EXPENSES;
  });

  const [currencySymbol, setCurrencySymbol] = useState<string>("$");

  useEffect(() => {
    localStorage.setItem("spendpulse_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (newExpense: Omit<Expense, "id">) => {
    const item: Expense = {
      ...newExpense,
      id: Date.now().toString(),
    };
    setExpenses([item, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((item) => item.id !== id));
    toast.info("Transaction deleted");
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all expenses?")) {
      setExpenses([]);
      toast.info("All expenses cleared");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-950 pb-16 flex flex-col">
      <Toaster position="top-right" richColors />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 flex-1 w-full">
        {/* Top bar with currency selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Dashboard Overview</h2>
            <p className="text-xs text-slate-500">Track and manage your finances effortlessly.</p>
          </div>
          <div className="flex items-center gap-3">
            <Label htmlFor="currency-select" className="text-xs font-semibold text-slate-600">Currency:</Label>
            <Select value={currencySymbol} onValueChange={setCurrencySymbol}>
              <SelectTrigger id="currency-select" className="w-24 rounded-xl border-slate-200 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl text-xs">
                <SelectItem value="$">USD ($)</SelectItem>
                <SelectItem value="€">EUR (€)</SelectItem>
                <SelectItem value="£">GBP (£)</SelectItem>
                <SelectItem value="¥">JPY (¥)</SelectItem>
                <SelectItem value="₹">INR (₹)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Row */}
        <ExpenseStats expenses={expenses} currencySymbol={currencySymbol} />

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Add Expense Form */}
          <div className="lg:col-span-4 sticky top-24">
            <ExpenseForm onAddExpense={handleAddExpense} currencySymbol={currencySymbol} />
          </div>

          {/* Right Column: Chart and Transactions */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
              <ExpenseChart expenses={expenses} currencySymbol={currencySymbol} />
            </div>
            <div>
              <ExpenseList
                expenses={expenses}
                onDeleteExpense={handleDeleteExpense}
                onClearAll={handleClearAll}
                currencySymbol={currencySymbol}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto pt-8 pb-4 text-center text-xs text-slate-400 border-t border-slate-200/60">
        SpendPulse Expense Tracker &bull; Built with React & Tailwind CSS
      </footer>
    </div>
  );
}
```