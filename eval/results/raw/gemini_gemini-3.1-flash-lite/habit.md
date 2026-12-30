tsx{path=src/App.tsx}
import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Flame, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Habit = {
  id: string;
  name: string;
  history: boolean[]; // 7 days
};

const INITIAL_HABITS: Habit[] = [
  { id: "1", name: "Morning Meditation", history: [true, false, true, true, true, false, true] },
  { id: "2", name: "Read 20 Pages", history: [true, true, true, true, true, true, true] },
  { id: "3", name: "Drink 2L Water", history: [false, false, true, false, true, true, false] },
  { id: "4", name: "Workout", history: [true, true, false, true, false, true, true] },
  { id: "5", name: "Code Project", history: [true, true, true, true, true, true, true] },
];

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);

  const toggleDay = (habitId: string, dayIndex: number) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId
          ? { ...h, history: h.history.map((val, i) => (i === dayIndex ? !val : val)) }
          : h
      )
    );
  };

  const calculateStreak = (history: boolean[]) => {
    let streak = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i]) streak++;
      else break;
    }
    return streak;
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 mb-2">Habit Flow</h1>
          <p className="text-slate-500">Track your consistency over the last week.</p>
        </header>

        <Card className="shadow-lg border-slate-200 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100 p-6">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl font-semibold">Weekly Progress</CardTitle>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 rounded-full">
                <Plus className="w-4 h-4 mr-2" /> New Habit
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-4 font-medium text-slate-500 text-sm">Habit</th>
                    {days.map((day) => (
                      <th key={day} className="p-4 text-center font-medium text-slate-500 text-sm">{day}</th>
                    ))}
                    <th className="p-4 text-center font-medium text-slate-500 text-sm">Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {habits.map((habit) => (
                    <tr key={habit.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-medium text-slate-800">{habit.name}</td>
                      {habit.history.map((completed, idx) => (
                        <td key={idx} className="p-4 text-center">
                          <button
                            onClick={() => toggleDay(habit.id, idx)}
                            className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 border-2",
                              completed
                                ? "bg-emerald-500 border-emerald-500 text-white"
                                : "bg-white border-slate-200 hover:border-slate-300"
                            )}
                          >
                            {completed && <Check className="w-5 h-5" />}
                          </button>
                        </td>
                      ))}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5 text-amber-600 font-bold">
                          <Flame className="w-4 h-4 fill-amber-500" />
                          {calculateStreak(habit.history)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard title="Total Habits" value={habits.length.toString()} />
          <SummaryCard title="Completion Rate" value="74%" />
          <SummaryCard title="Best Streak" value="7 Days" />
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value }: { title: string; value: string }) {
  return (
    <Card className="rounded-2xl border-none shadow-sm bg-white p-6">
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <p className="text-3xl font-bold text-slate-950">{value}</p>
    </Card>
  );
}
