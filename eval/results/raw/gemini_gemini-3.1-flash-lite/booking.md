tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, Users, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TIME_SLOTS = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];

export default function App() {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '',
    partySize: 2,
    name: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-8 space-y-6 border-emerald-100 shadow-xl shadow-emerald-900/5">
          <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-stone-900">Booking Confirmed!</h2>
            <p className="text-stone-500">We've reserved your table for {formData.partySize} guests on {formData.date} at {formData.time}.</p>
          </div>
          <Button onClick={() => setStep('form')} variant="outline" className="w-full">Make another booking</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-serif font-bold text-stone-900 mb-2">The Copper Table</h1>
          <p className="text-stone-600">Reserve your dining experience with us.</p>
        </header>

        <Card className="border-stone-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-700" />
              Reservation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input 
                    type="date" 
                    id="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="border-stone-200"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="party">Party Size</Label>
                  <Input 
                    type="number" 
                    min="1" 
                    max="12" 
                    value={formData.partySize}
                    onChange={(e) => setFormData({...formData, partySize: parseInt(e.target.value)})}
                    className="border-stone-200"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-700" />
                  Select Time
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData({...formData, time: slot})}
                      className={cn(
                        "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                        formData.time === slot 
                          ? "bg-amber-700 text-white border-amber-800" 
                          : "bg-white text-stone-700 border-stone-200 hover:border-amber-500"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="Enter your name" 
                  required
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="border-stone-200"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-stone-900 hover:bg-stone-800 text-white h-12 text-lg"
                disabled={!formData.time || !formData.name}
              >
                Confirm Reservation <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
