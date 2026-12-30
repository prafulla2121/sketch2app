tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Search, Sun, Cloud, CloudRain, Wind, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const FORECAST_DATA = [
  { day: 'Mon', temp: '28°', icon: <Sun className="text-amber-500" /> },
  { day: 'Tue', temp: '29°', icon: <Cloud className="text-blue-400" /> },
  { day: 'Wed', temp: '30°', icon: <CloudRain className="text-indigo-400" /> },
  { day: 'Thu', temp: '31°', icon: <Sun className="text-amber-500" /> },
  { day: 'Fri', temp: '32°', icon: <Sun className="text-amber-500" /> },
];

export default function App() {
  const [city, setCity] = useState('Pune');
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6 md:p-12 font-sans text-[#212529]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Search Bar */}
        <div className="relative flex items-center gap-2 max-w-md mx-auto">
          <Input
            placeholder="search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 rounded-full pl-6 pr-14 shadow-sm border-0 bg-white ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <Button 
            size="icon" 
            className="absolute right-1 h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 shadow-md"
            onClick={() => setCity(search || 'Pune')}
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>

        {/* Current Weather Card */}
        <Card className="rounded-3xl border-0 shadow-lg overflow-hidden">
          <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="h-32 w-32 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
              <Sun className="h-20 w-20 text-amber-500 animate-pulse" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-5xl font-bold tracking-tight">{city}</h2>
              <p className="text-8xl font-light text-blue-600 mt-2">31°</p>
              <p className="text-lg text-slate-500 mt-2 font-medium flex items-center justify-center md:justify-start gap-4">
                <span className="capitalize">sunny</span>
                <span className="flex items-center gap-1"><Droplets className="h-4 w-4" /> 40% humidity</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Forecast Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {FORECAST_DATA.map((item, idx) => (
            <Card key={idx} className="rounded-2xl border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col items-center gap-3">
                <span className="font-semibold text-slate-600">{item.day}</span>
                <div className="h-12 w-12 bg-slate-50 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-2xl font-bold">{item.temp}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
