```tsx{path=src/types/weather.ts}
export interface DailyForecast {
  day: string;
  temp: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy' | 'Thunderstorm';
  icon: string;
}

export interface CityWeather {
  city: string;
  country: string;
  temp: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy' | 'Thunderstorm';
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  uvIndex: number;
  forecast: DailyForecast[];
}
```

```tsx{path=src/data/weatherData.ts}
import { CityWeather } from "@/types/weather";

export const mockCities: Record<string, CityWeather> = {
  pune: {
    city: "Pune",
    country: "India",
    temp: 31,
    condition: "Sunny",
    humidity: 40,
    windSpeed: 12,
    feelsLike: 33,
    uvIndex: 7,
    forecast: [
      { day: "Mon", temp: 28, condition: "Sunny", icon: "☀️" },
      { day: "Tue", temp: 29, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Wed", temp: 30, condition: "Sunny", icon: "☀️" },
      { day: "Thu", temp: 31, condition: "Sunny", icon: "☀️" },
      { day: "Fri", temp: 32, condition: "Sunny", icon: "☀️" },
    ]
  },
  mumbai: {
    city: "Mumbai",
    country: "India",
    temp: 32,
    condition: "Partly Cloudy",
    humidity: 75,
    windSpeed: 18,
    feelsLike: 36,
    uvIndex: 8,
    forecast: [
      { day: "Mon", temp: 31, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Tue", temp: 32, condition: "Rainy", icon: "🌧️" },
      { day: "Wed", temp: 30, condition: "Rainy", icon: "🌧️" },
      { day: "Thu", temp: 31, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Fri", temp: 32, condition: "Sunny", icon: "☀️" },
    ]
  },
  london: {
    city: "London",
    country: "United Kingdom",
    temp: 18,
    condition: "Cloudy",
    humidity: 68,
    windSpeed: 22,
    feelsLike: 17,
    uvIndex: 3,
    forecast: [
      { day: "Mon", temp: 17, condition: "Cloudy", icon: "☁️" },
      { day: "Tue", temp: 16, condition: "Rainy", icon: "🌧️" },
      { day: "Wed", temp: 19, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Thu", temp: 18, condition: "Cloudy", icon: "☁️" },
      { day: "Fri", temp: 20, condition: "Sunny", icon: "☀️" },
    ]
  },
  newyork: {
    city: "New York",
    country: "United States",
    temp: 24,
    condition: "Sunny",
    humidity: 50,
    windSpeed: 15,
    feelsLike: 25,
    uvIndex: 6,
    forecast: [
      { day: "Mon", temp: 23, condition: "Sunny", icon: "☀️" },
      { day: "Tue", temp: 25, condition: "Sunny", icon: "☀️" },
      { day: "Wed", temp: 26, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Thu", temp: 22, condition: "Thunderstorm", icon: "⛈️" },
      { day: "Fri", temp: 24, condition: "Sunny", icon: "☀️" },
    ]
  },
  tokyo: {
    city: "Tokyo",
    country: "Japan",
    temp: 22,
    condition: "Rainy",
    humidity: 82,
    windSpeed: 10,
    feelsLike: 23,
    uvIndex: 4,
    forecast: [
      { day: "Mon", temp: 21, condition: "Rainy", icon: "🌧️" },
      { day: "Tue", temp: 22, condition: "Cloudy", icon: "☁️" },
      { day: "Wed", temp: 23, condition: "Partly Cloudy", icon: "⛅" },
      { day: "Thu", temp: 24, condition: "Sunny", icon: "☀️" },
      { day: "Fri", temp: 25, condition: "Sunny", icon: "☀️" },
    ]
  }
};

export const defaultCity = mockCities.pune;
```

```tsx{path=src/components/SearchBar.tsx}
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { mockCities } from "@/data/weatherData";
import { CityWeather } from "@/types/weather";
import { toast } from "sonner";

interface SearchBarProps {
  onSearch: (weather: CityWeather) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const formattedQuery = query.trim().toLowerCase().replace(/\s+/g, '');
    
    if (!formattedQuery) return;

    if (mockCities[formattedQuery]) {
      onSearch(mockCities[formattedQuery]);
      toast.success(`Found weather for ${mockCities[formattedQuery].city}`);
    } else {
      // Create a dynamic generated mock for any unrecognized city
      const customCity: CityWeather = {
        city: query.charAt(0).toUpperCase() + query.slice(1),
        country: "World",
        temp: Math.floor(Math.random() * 15) + 18,
        condition: "Partly Cloudy",
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        feelsLike: Math.floor(Math.random() * 15) + 20,
        uvIndex: Math.floor(Math.random() * 8) + 2,
        forecast: [
          { day: "Mon", temp: 26, condition: "Sunny", icon: "☀️" },
          { day: "Tue", temp: 28, condition: "Partly Cloudy", icon: "⛅" },
          { day: "Wed", temp: 27, condition: "Cloudy", icon: "☁️" },
          { day: "Thu", temp: 29, condition: "Sunny", icon: "☀️" },
          { day: "Fri", temp: 30, condition: "Sunny", icon: "☀️" },
        ]
      };
      onSearch(customCity);
      toast.success(`Loaded weather for ${customCity.city}`);
    }
  };

  const handleQuickSelect = (cityName: string) => {
    setQuery(cityName);
    onSearch(mockCities[cityName.toLowerCase()]);
    toast.success(`Switched to ${mockCities[cityName.toLowerCase()].city}`);
  };

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSearch} className="relative flex items-center w-full">
        <div className="relative flex-1">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            type="text"
            placeholder="search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-16 h-14 bg-white border-slate-200 rounded-full shadow-sm text-slate-800 placeholder:text-slate-400 text-base focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all"
          />
        </div>
        <Button
          type="submit"
          size="icon"
          className="absolute right-2 h-10 w-10 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-md transition-all flex items-center justify-center cursor-pointer"
        >
          <Search className="h-5 w-5" />
        </Button>
      </form>

      {/* Quick suggestion pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs scrollbar-none">
        <span className="text-slate-400 font-medium whitespace-nowrap pl-1">Popular:</span>
        {Object.keys(mockCities).map((key) => {
          const c = mockCities[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleQuickSelect(c.city)}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all whitespace-nowrap shadow-xs cursor-pointer font-medium"
            >
              {c.city}
            </button>
          );
        })}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/CurrentWeatherCard.tsx}
import React from "react";
import { CityWeather } from "@/types/weather";
import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Wind, Sun, Compass } from "lucide-react";

interface CurrentWeatherCardProps {
  weather: CityWeather;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ weather }) => {
  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny':
        return <span className="text-6xl animate-spin-slow">☀️</span>;
      case 'Partly Cloudy':
        return <span className="text-6xl">⛅</span>;
      case 'Cloudy':
        return <span className="text-6xl">☁️</span>;
      case 'Rainy':
        return <span className="text-6xl">🌧️</span>;
      case 'Thunderstorm':
        return <span className="text-6xl">⛈️</span>;
      default:
        return <span className="text-6xl">☀️</span>;
    }
  };

  return (
    <Card className="w-full bg-white border-slate-100 shadow-lg rounded-2xl overflow-hidden transition-all duration-300">
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left side: Weather Icon and core intro */}
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="h-24 w-24 rounded-2xl bg-blue-50 flex items-center justify-center shadow-inner shrink-0">
              {getWeatherIcon(weather.condition)}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
                  {weather.city}
                </h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  {weather.country}
                </span>
              </div>
              <p className="text-slate-500 font-medium capitalize text-sm sm:text-base">
                {weather.condition.toLowerCase()}, humidity {weather.humidity}%
              </p>
              <div className="text-xs text-slate-400 font-medium pt-1">
                Feels like {weather.feelsLike}°C
              </div>
            </div>
          </div>

          {/* Right side: Temperature & Stats Pill */}
          <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
            <div className="text-left md:text-right">
              <div className="text-5xl sm:text-6xl font-extrabold text-slate-800 tracking-tighter">
                {weather.temp}°
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                  <Droplets className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Humidity</div>
                  <div className="text-sm font-bold text-slate-700">{weather.humidity}%</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="p-2 rounded-lg bg-sky-100 text-sky-600">
                  <Wind className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Wind</div>
                  <div className="text-sm font-bold text-slate-700">{weather.windSpeed} km/h</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/components/ForecastRow.tsx}
import React from "react";
import { DailyForecast } from "@/types/weather";
import { Card, CardContent } from "@/components/ui/card";

interface ForecastRowProps {
  forecast: DailyForecast[];
}

export const ForecastRow: React.FC<ForecastRowProps> = ({ forecast }) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase">
          5-Day Forecast
        </h3>
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
          Extended Outlook
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {forecast.map((item, index) => (
          <Card 
            key={item.day}
            className="bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 rounded-2xl text-center group cursor-pointer"
          >
            <CardContent className="p-4 flex flex-col items-center justify-between h-full space-y-3">
              <span className="text-sm font-bold text-slate-600 group-hover:text-blue-600 transition-colors">
                {item.day}
              </span>

              <div className="h-14 w-14 rounded-full bg-slate-50 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300 shadow-xs">
                {item.icon}
              </div>

              <div className="space-y-0.5">
                <div className="text-xl font-bold text-slate-800">
                  {item.temp}°
                </div>
                <div className="text-[11px] font-medium text-slate-400 truncate max-w-[90px]">
                  {item.condition}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { CurrentWeatherCard } from "@/components/CurrentWeatherCard";
import { ForecastRow } from "@/components/ForecastRow";
import { defaultCity } from "@/data/weatherData";
import { CityWeather } from "@/types/weather";
import { Toaster } from "@/components/ui/sonner";
import { CloudSun, RefreshCw } from "lucide-react";

export function App() {
  const [currentWeather, setCurrentWeather] = useState<CityWeather>(defaultCity);

  const handleRefresh = () => {
    // Slight random temp jitter to simulate live refresh
    setCurrentWeather(prev => ({
      ...prev,
      temp: prev.temp + (Math.random() > 0.5 ? 1 : -1)
    }));
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1E293B] flex flex-col antialiased selection:bg-blue-100 selection:text-blue-700">
      <Toaster position="top-center" richColors />

      {/* Header bar */}
      <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-20 shadow-xs">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <CloudSun className="h-5 w-5" />
            </div>
            <h1 className="font-bold text-lg text-slate-800 tracking-tight">
              SkyPulse <span className="text-blue-500 font-normal">Weather</span>
            </h1>
          </div>

          <button 
            onClick={handleRefresh}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-all border border-slate-200/60 cursor-pointer"
            title="Refresh current weather"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Live Data</span>
          </button>
        </div>
      </header>

      {/* Main Content Single-Column Stack */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6 justify-start">
        
        {/* Region 1: Search Bar */}
        <section aria-label="Search Container" className="w-full">
          <SearchBar onSearch={setCurrentWeather} />
        </section>

        {/* Region 2: Current Weather Card */}
        <section aria-label="Current Weather" className="w-full">
          <CurrentWeatherCard weather={currentWeather} />
        </section>

        {/* Region 3: 5-Day Forecast Row */}
        <section aria-label="5-Day Forecast" className="w-full pb-6">
          <ForecastRow forecast={currentWeather.forecast} />
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/60 py-4 bg-white/50 text-center text-xs text-slate-400 font-medium">
        SkyPulse Weather App • Clean & Modern Forecast Experience
      </footer>
    </div>
  );
}

export default App;
```