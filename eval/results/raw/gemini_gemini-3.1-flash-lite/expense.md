tsx{path=src/App.tsx}
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PlusCircle, Trash2, Wallet, TrendingUp } from 'lucide-react';

type Expense = {
  id: string;
  amount: number;
  category: string;
  description: string;
};

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Shopping', 'Other'];
const COLORS = ['#0f766e', '#115e59', '#14b8a6', '#5eead4', '#99f6e4', '#ccfbf1'];

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const total = useMemo(() => expenses.reduce((acc, curr) => acc + curr.amount, 0), [expenses]);

  const chartData = useMemo(() => {
    const data = CATEGORIES.map(cat => ({
      name: cat,
      value: expenses.filter(e => e.category === cat).reduce((acc, curr) => acc + curr.amount, 0)
    })).filter(item => item.value > 0);
    return data;
  }, [expenses]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;
    setExpenses([...expenses, { id: Date.now().toString(), amount: parseFloat(amount), category, description }]);
    setAmount('');
    setDescription('');
  };

  const removeExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-teal-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-teal-100">
          <div>
            <h1 className="text-3xl font-bold text-teal-900">Expense Tracker</h1>
            <p className="text-teal-600">Track your spending with precision</p>
          </div>
          <div className="flex items-center gap-2 bg-teal-900 text-white px-6 py-3 rounded-xl shadow-lg">
            <Wallet className="w-6 h-6" />
            <span className="text-xl font-bold">${total.toFixed(2)}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 shadow-md border-teal-100">
            <CardHeader>
              <CardTitle className="text-teal-900">Add New Expense</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={addExpense} className="space-y-4">
                <div className="space-y-2">
                  <Label>Amount ($)</Label>
                  <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select onValueChange={setCategory} value={category}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was this for?" />
                </div>
                <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
                  <PlusCircle className="mr-2 w-4 h-4" /> Add Expense
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 shadow-md border-teal-100">
            <CardHeader>
              <CardTitle className="text-teal-900">Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {chartData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-teal-400">No data available yet</div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-md border-teal-100">
          <CardHeader>
            <CardTitle className="text-teal-900 flex items-center gap-2">
              <TrendingUp className="text-teal-600" /> Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {expenses.map(e => (
                <div key={e.id} className="flex justify-between items-center p-4 bg-teal-50/50 rounded-lg border border-teal-100">
                  <div>
                    <p className="font-semibold text-teal-900">{e.description || 'Untitled Expense'}</p>
                    <p className="text-xs text-teal-600 uppercase tracking-wider">{e.category}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-teal-900">${e.amount.toFixed(2)}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeExpense(e.id)} className="text-rose-500 hover:text-rose-700">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {expenses.length === 0 && <p className="text-center text-teal-500 py-8">No expenses added yet.</p>}
            </div>
          </CardContent>
        </Card>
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
