```tsx{path=src/types/expense.ts}
export type Category = 'Food' | 'Transport' | 'Housing' | 'Entertainment' | 'Shopping' | 'Utilities' | 'Other';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
  notes?: string;
}

export interface Budget {
  category: Category;
  limit: number;
}
```

```tsx{path=src/utils/constants.ts}
import { Category } from '@/types/expense';

export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Housing',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Other',
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#f97316', // orange-500
  Transport: '#06b6d4', // cyan-500
  Housing: '#6366f1', // indigo-500
  Entertainment: '#ec4899', // pink-500
  Shopping: '#8b5cf6', // violet-500
  Utilities: '#10b981', // emerald-500
  Other: '#64748b', // slate-500
};

export const CATEGORY_ICONS: Record<Category, string> = {
  Food: '🍔',
  Transport: '🚗',
  Housing: '🏠',
  Entertainment: '🎉',
  Shopping: '🛍️',
  Utilities: '⚡',
  Other: '📦',
};
```

```tsx{path=src/components/Header.tsx}
import { Wallet, PlusCircle, DollarSign, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  totalSpent: number;
  monthlyBudget: number;
  onOpenAddModal: () => void;
  onOpenBudgetModal: () => void;
}

export function Header({
  totalSpent,
  monthlyBudget,
  onOpenAddModal,
  onOpenBudgetModal,
}: HeaderProps) {
  const isOverBudget = monthlyBudget > 0 && totalSpent > monthlyBudget;
  const budgetPercentage = monthlyBudget > 0 ? Math.min(Math.round((totalSpent / monthlyBudget) * 100), 100) : 0;

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-30 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-2xl flex items-center justify-center text-emerald-400 shadow-inner">
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-white font-serif">PocketPulse</h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Live Sync
                </span>
              </div>
              <p className="text-sm text-slate-400">Track your cashflow with absolute clarity</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={onOpenBudgetModal}
              className="bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white transition-all"
            >
              <DollarSign className="w-4 h-4 mr-1.5 text-emerald-400" />
              {monthlyBudget > 0 ? `Budget: $${monthlyBudget}` : 'Set Budget'}
            </Button>
            <Button
              onClick={onOpenAddModal}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-900/30 transition-all active:scale-95"
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Add Expense
            </Button>
          </div>
        </div>

        {monthlyBudget > 0 && (
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-slate-400">Monthly Target Progress:</span>
              <span className={`font-semibold ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
                {budgetPercentage}% used (${totalSpent.toFixed(2)} / ${monthlyBudget})
              </span>
            </div>
            <div className="w-full sm:w-48 bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  isOverBudget ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${budgetPercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
```

```tsx{path=src/components/ExpenseModal.tsx}
import { useState, useEffect } from 'react';
import { Expense, Category } from '@/types/expense';
import { CATEGORIES, CATEGORY_ICONS } from '@/utils/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expense: Omit<Expense, 'id'>) => void;
  editingExpense?: Expense | null;
}

export function ExpenseModal({ isOpen, onClose, onSave, editingExpense }: ExpenseModalProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount.toString());
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setNotes(editingExpense.notes || '');
    } else {
      setTitle('');
      setAmount('');
      setCategory('Food');
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');
    }
  }, [editingExpense, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount || isNaN(Number(amount))) return;

    onSave({
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      date,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif font-semibold text-white">
            {editingExpense ? 'Edit Expense' : 'Add New Expense'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-slate-300">Expense Title</Label>
            <Input
              id="title"
              placeholder="e.g. Grocery store, Netflix subscription"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-slate-300">Amount ($)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-300">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-slate-800/80 border-slate-700 text-white focus-visible:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-slate-300">Category</Label>
            <Select value={category} onValueChange={(val) => setCategory(val as Category)}>
              <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white focus:ring-emerald-500">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat} className="focus:bg-slate-800 focus:text-white">
                    <span className="flex items-center gap-2">
                      <span>{CATEGORY_ICONS[cat]}</span>
                      <span>{cat}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-slate-300">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any extra details..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500 resize-none h-20"
            />
          </div>

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium">
              {editingExpense ? 'Save Changes' : 'Add Expense'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/BudgetModal.tsx}
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBudget: number;
  onSave: (budget: number) => void;
}

export function BudgetModal({ isOpen, onClose, currentBudget, onSave }: BudgetModalProps) {
  const [budgetInput, setBudgetInput] = useState(currentBudget ? currentBudget.toString() : '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(budgetInput);
    onSave(isNaN(val) ? 0 : val);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif font-semibold text-white">Monthly Budget</DialogTitle>
          <DialogDescription className="text-slate-400">
            Set an overall monthly spending goal to keep your expenses in check.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="budget" className="text-slate-300">Max Budget Amount ($)</Label>
            <Input
              id="budget"
              type="number"
              step="1"
              min="0"
              placeholder="e.g. 2500"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
              autoFocus
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium">
              Save Budget
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/components/ExpenseCharts.tsx}
import { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Expense, Category } from '@/types/expense';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/utils/constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PieChart as PieIcon } from 'lucide-react';

interface ExpenseChartsProps {
  expenses: Expense[];
}

export function ExpenseCharts({ expenses }: ExpenseChartsProps) {
  const data = useMemo(() => {
    const categoryTotals: Record<Category, number> = {
      Food: 0,
      Transport: 0,
      Housing: 0,
      Entertainment: 0,
      Shopping: 0,
      Utilities: 0,
      Other: 0,
    };

    expenses.forEach((item) => {
      categoryTotals[item.category] += item.amount;
    });

    return Object.entries(categoryTotals)
      .filter(([_, value]) => value > 0)
      .map(([category, value]) => ({
        name: category,
        value,
        color: CATEGORY_COLORS[category as Category],
      }));
  }, [expenses]);

  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  if (expenses.length === 0) {
    return (
      <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-lg text-white">
            <PieIcon className="w-5 h-5 text-emerald-400" />
            Spending Breakdown
          </CardTitle>
          <CardDescription className="text-slate-400">Visual distribution by category</CardDescription>
        </CardHeader>
        <CardContent className="h-64 flex flex-col items-center justify-center text-center text-slate-500">
          <p className="text-3xl mb-2">📊</p>
          <p className="text-sm">No expenses recorded yet.</p>
          <p className="text-xs text-slate-600 mt-1">Add your first expense to see the visual breakdown.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 font-serif text-lg text-white">
          <PieIcon className="w-5 h-5 text-emerald-400" />
          Spending Breakdown
        </CardTitle>
        <CardDescription className="text-slate-400">Total distribution across all active categories</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const dataItem = payload[0];
                    const percent = total > 0 ? ((Number(dataItem.value) / total) * 100).toFixed(1) : 0;
                    return (
                      <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl shadow-2xl text-xs text-slate-200">
                        <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                          <span>{CATEGORY_ICONS[dataItem.name as Category]}</span>
                          <span>{dataItem.name}</span>
                        </div>
                        <div className="text-emerald-400 font-bold text-sm">
                          ${Number(dataItem.value).toFixed(2)}
                        </div>
                        <div className="text-slate-400 mt-0.5">{percent}% of total spending</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800">
          {data.map((item) => {
            const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
            return (
              <div key={item.name} className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5 truncate">
                    <span>{CATEGORY_ICONS[item.name as Category]}</span>
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="text-slate-400 text-[10px]">{percent}%</span>
                </div>
                <div className="mt-1 text-sm font-bold text-white">${item.value.toFixed(2)}</div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/ExpenseList.tsx}
import { useState, useMemo } from 'react';
import { Expense, Category } from '@/types/expense';
import { CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from '@/utils/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, Trash2, Edit3, Receipt, ArrowUpDown, Filter } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

export function ExpenseList({ expenses, onDelete, onEdit }: ExpenseListProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((item) => {
        const matchesSearch =
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          (item.notes && item.notes.toLowerCase().includes(search.toLowerCase()));
        const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        } else if (sortBy === 'date-asc') {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        } else if (sortBy === 'amount-desc') {
          return b.amount - a.amount;
        } else {
          return a.amount - b.amount;
        }
      });
  }, [expenses, search, selectedCategory, sortBy]);

  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-lg">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 font-serif text-lg text-white">
              <Receipt className="w-5 h-5 text-emerald-400" />
              Expense Transactions
            </CardTitle>
            <CardDescription className="text-slate-400">
              Showing {filteredExpenses.length} of {expenses.length} records
            </CardDescription>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Search expenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white focus:ring-emerald-500">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <SelectValue placeholder="All Categories" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
              <SelectItem value="ALL">All Categories</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat} className="focus:bg-slate-800 focus:text-white">
                  <span className="flex items-center gap-2">
                    <span>{CATEGORY_ICONS[cat]}</span>
                    <span>{cat}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(val) => setSortBy(val as any)}>
            <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white focus:ring-emerald-500">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <SelectValue placeholder="Sort by" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
              <SelectItem value="date-desc">Newest First</SelectItem>
              <SelectItem value="date-asc">Oldest First</SelectItem>
              <SelectItem value="amount-desc">Highest Amount</SelectItem>
              <SelectItem value="amount-asc">Lowest Amount</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        {filteredExpenses.length === 0 ? (
          <div className="py-12 text-center text-slate-500">
            <p className="text-3xl mb-2">🔍</p>
            <p className="text-sm font-medium">No matching expenses found</p>
            <p className="text-xs text-slate-600 mt-1">Try changing your search filters or add a new expense.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {filteredExpenses.map((expense) => {
              const catColor = CATEGORY_COLORS[expense.category];
              return (
                <div
                  key={expense.id}
                  className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-700 transition-all rounded-xl p-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 shadow-inner"
                      style={{ backgroundColor: `${catColor}20`, border: `1px solid ${catColor}40` }}
                    >
                      {CATEGORY_ICONS[expense.category]}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white text-sm truncate">{expense.title}</h4>
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md border"
                          style={{
                            backgroundColor: `${catColor}15`,
                            color: catColor,
                            borderColor: `${catColor}30`,
                          }}
                        >
                          {expense.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                        <span>{expense.date}</span>
                        {expense.notes && (
                          <span className="truncate text-slate-500 max-w-[200px] sm:max-w-xs">
                            • {expense.notes}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    <div className="text-right">
                      <div className="font-bold text-white text-base">${expense.amount.toFixed(2)}</div>
                    </div>
                    <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(expense)}
                        className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(expense.id)}
                        className="h-8 w-8 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { Header } from '@/components/Header';
import { ExpenseCharts } from '@/components/ExpenseCharts';
import { ExpenseList } from '@/components/ExpenseList';
import { ExpenseModal } from '@/components/ExpenseModal';
import { BudgetModal } from '@/components/BudgetModal';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, DollarSign, Calendar, Sparkles, Download, RefreshCw } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const INITIAL_EXPENSES: Expense[] = [
  { id: '1', title: 'Whole Foods Market', amount: 84.50, category: 'Food', date: '2025-05-10', notes: 'Weekly groceries' },
  { id: '2', title: 'Shell Gas Station', amount: 45.00, category: 'Transport', date: '2025-05-09', notes: 'Unleaded fuel' },
  { id: '3', title: 'Monthly Apartment Rent', amount: 1200.00, category: 'Housing', date: '2025-05-01', notes: 'May rent' },
  { id: '4', title: 'Cinemark IMAX', amount: 32.50, category: 'Entertainment', date: '2025-05-08', notes: 'Movie night with friends' },
  { id: '5', title: 'Amazon Essentials', amount: 28.99, category: 'Shopping', date: '2025-05-07', notes: 'Office organizer' },
  { id: '6', title: 'Electric & Wi-Fi Bill', amount: 115.40, category: 'Utilities', date: '2025-05-05', notes: 'Fiber internet & power' },
];

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('pocketpulse_expenses');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load saved expenses', e);
      }
    }
    return INITIAL_EXPENSES;
  });

  const [monthlyBudget, setMonthlyBudget] = useState<number>(() => {
    const saved = localStorage.getItem('pocketpulse_budget');
    return saved ? parseFloat(saved) : 2000;
  });

  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  useEffect(() => {
    localStorage.setItem('pocketpulse_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('pocketpulse_budget', monthlyBudget.toString());
  }, [monthlyBudget]);

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const handleSaveExpense = (expenseData: Omit<Expense, 'id'>) => {
    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((item) => (item.id === editingExpense.id ? { ...expenseData, id: item.id } : item))
      );
      toast.success('Expense updated successfully');
    } else {
      const newExpense: Expense = {
        ...expenseData,
        id: Date.now().toString(),
      };
      setExpenses((prev) => [newExpense, ...prev]);
      toast.success('Expense added successfully');
    }
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    toast.info('Expense deleted');
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setIsExpenseModalOpen(true);
  };

  const handleResetDemoData = () => {
    setExpenses(INITIAL_EXPENSES);
    setMonthlyBudget(2000);
    toast.success('Reset to demo data');
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ expenses, monthlyBudget }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pocketpulse_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success('Data exported successfully');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Toaster position="top-right" richColors />

      <Header
        totalSpent={totalSpent}
        monthlyBudget={monthlyBudget}
        onOpenAddModal={() => {
          setEditingExpense(null);
          setIsExpenseModalOpen(true);
        }}
        onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Quick Stats Overview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-slate-900 border-slate-800 text-white shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-emerald-500" />
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Spent</p>
                <h3 className="text-3xl font-bold font-serif text-white mt-1">${totalSpent.toFixed(2)}</h3>
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                  <TrendingUp className="w-3.5 h-3.5" /> Running aggregate
                </p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-2xl text-emerald-400">
                <DollarSign className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800 text-white shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-indigo-500" />
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Monthly Budget</p>
                <h3 className="text-3xl font-bold font-serif text-white mt-1">
                  {monthlyBudget > 0 ? `$${monthlyBudget.toFixed(2)}` : 'Unset'}
                </h3>
                <p className="text-xs text-indigo-400 mt-1 flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5" /> Active limit
                </p>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-2xl text-indigo-400">
                <Sparkles className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800 text-white shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-cyan-500" />
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Transactions</p>
                <h3 className="text-3xl font-bold font-serif text-white mt-1">{expenses.length}</h3>
                <p className="text-xs text-cyan-400 mt-1 flex items-center gap-1 font-medium">
                  <RefreshCw className="w-3.5 h-3.5" /> Total items logged
                </p>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 p-3 rounded-2xl text-cyan-400">
                <Calendar className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <ExpenseList
              expenses={expenses}
              onDelete={handleDeleteExpense}
              onEdit={handleEditClick}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <ExpenseCharts expenses={expenses} />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PocketPulse Expense Tracker. All data stays secure in your browser.</p>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleExportData}
              className="text-slate-400 hover:text-white hover:bg-slate-900"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" /> Export JSON
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetDemoData}
              className="text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Reset Demo
            </Button>
          </div>
        </div>
      </main>

      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => {
          setIsExpenseModalOpen(false);
          setEditingExpense(null);
        }}
        onSave={handleSaveExpense}
        editingExpense={editingExpense}
      />

      <BudgetModal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        currentBudget={monthlyBudget}
        onSave={(newBudget) => {
          setMonthlyBudget(newBudget);
          toast.success('Monthly budget updated');
        }}
      />
    </div>
  );
}
```