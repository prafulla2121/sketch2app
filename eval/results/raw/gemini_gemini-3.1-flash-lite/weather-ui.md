tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Wind, Droplets, Sun, CloudRain, Cloud, CloudSun } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_DATA = {
  city: "San Francisco",
  temp: 68,
  condition: "Partly Cloudy",
  humidity: 42,
  wind: 8,
  forecast: [
    { day: "Tue", temp: 65, icon: "sun" },
    { day: "Wed", temp: 62, icon: "cloud" },
    { day: "Thu", temp: 59, icon: "rain" },
    { day: "Fri", temp: 64, icon: "cloud-sun" },
    { day: "Sat", temp: 67, icon: "sun" },
  ],
};

const WeatherIcon = ({ type, className }: { type: string; className?: string }) => {
  switch (type) {
    case "sun": return <Sun className={className} />;
    case "cloud": return <Cloud className={className} />;
    case "rain": return <CloudRain className={className} />;
    case "cloud-sun": return <CloudSun className={className} />;
    default: return <Sun className={className} />;
  }
};

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Atmosphere</h1>
            <p className="text-slate-500">Your personal weather companion</p>
          </div>
          <div className="flex w-full md:w-80 gap-2">
            <Input 
              placeholder="Search city..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white border-slate-200 shadow-sm"
            />
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Main Dashboard */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white border-none shadow-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-indigo-100">
                <MapPin className="w-4 h-4" />
                <span className="font-medium">{MOCK_DATA.city}</span>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-8xl font-bold tracking-tighter">{MOCK_DATA.temp}°</div>
                  <div className="text-xl font-medium text-indigo-100">{MOCK_DATA.condition}</div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                    <Droplets className="w-5 h-5" />
                    <div>
                      <div className="text-xs text-indigo-200">Humidity</div>
                      <div className="font-semibold">{MOCK_DATA.humidity}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                    <Wind className="w-5 h-5" />
                    <div>
                      <div className="text-xs text-indigo-200">Wind</div>
                      <div className="font-semibold">{MOCK_DATA.wind} mph</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Feels Like</span>
                <span className="font-semibold">66°</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">UV Index</span>
                <span className="font-semibold">Low (2)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Visibility</span>
                <span className="font-semibold">10 mi</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Forecast */}
        <section>
          <h2 className="text-xl font-semibold mb-4 text-slate-800">5-Day Forecast</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {MOCK_DATA.forecast.map((day, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer border-slate-200">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                  <span className="font-medium text-slate-600">{day.day}</span>
                  <WeatherIcon type={day.icon} className="w-8 h-8 text-indigo-500" />
                  <span className="text-2xl font-bold">{day.temp}°</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
