```tsx{path=src/types/weather.ts}
export interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
  pop: number; // probability of precipitation
}

export interface DailyForecast {
  day: string;
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface CityWeather {
  id: string;
  city: string;
  country: string;
  temp: number;
  condition: string;
  icon: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  visibility: number;
  pressure: number;
  airQuality: {
    aqi: number;
    status: string;
  };
  sunrise: string;
  sunset: string;
  summary: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}
```

```tsx{path=src/data/mockWeather.ts}
import { CityWeather } from "@/types/weather";

export const MOCK_CITIES: CityWeather[] = [
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    temp: 18,
    condition: "Partly Cloudy",
    icon: "CloudSun",
    high: 21,
    low: 12,
    humidity: 58,
    windSpeed: 14,
    windDirection: "ENE",
    uvIndex: 4,
    visibility: 10,
    pressure: 1016,
    airQuality: { aqi: 32, status: "Good" },
    sunrise: "05:24 AM",
    sunset: "06:12 PM",
    summary: "Pleasant spring conditions expected throughout the day with moderate breezes.",
    hourly: [
      { time: "Now", temp: 18, icon: "CloudSun", pop: 10 },
      { time: "10:00", temp: 19, icon: "Sun", pop: 5 },
      { time: "12:00", temp: 21, icon: "Sun", pop: 5 },
      { time: "14:00", temp: 21, icon: "CloudSun", pop: 15 },
      { time: "16:00", temp: 19, icon: "CloudSun", pop: 20 },
      { time: "18:00", temp: 16, icon: "Sunset", pop: 10 },
      { time: "20:00", temp: 14, icon: "Moon", pop: 10 },
      { time: "22:00", temp: 13, icon: "Moon", pop: 5 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: 12, tempMax: 21, condition: "Partly Cloudy", icon: "CloudSun", humidity: 58, windSpeed: 14 },
      { day: "Thu", date: "May 15", tempMin: 14, tempMax: 23, condition: "Sunny", icon: "Sun", humidity: 45, windSpeed: 10 },
      { day: "Fri", date: "May 16", tempMin: 15, tempMax: 20, condition: "Light Rain", icon: "CloudRain", humidity: 82, windSpeed: 22 },
      { day: "Sat", date: "May 17", tempMin: 11, tempMax: 18, condition: "Clear", icon: "Sun", humidity: 50, windSpeed: 12 },
      { day: "Sun", date: "May 18", tempMin: 13, tempMax: 22, condition: "Cloudy", icon: "Cloud", humidity: 65, windSpeed: 9 },
    ]
  },
  {
    id: "reykjavik",
    city: "Reykjavík",
    country: "Iceland",
    temp: 4,
    condition: "Snow Showers",
    icon: "CloudSnow",
    high: 6,
    low: -1,
    humidity: 78,
    windSpeed: 28,
    windDirection: "WNW",
    uvIndex: 2,
    visibility: 8,
    pressure: 1002,
    airQuality: { aqi: 12, status: "Excellent" },
    sunrise: "04:15 AM",
    sunset: "10:30 PM",
    summary: "Chilly arctic air bringing occasional snow flurries and gusty winds.",
    hourly: [
      { time: "Now", temp: 4, icon: "CloudSnow", pop: 60 },
      { time: "10:00", temp: 5, icon: "CloudSnow", pop: 50 },
      { time: "12:00", temp: 6, icon: "CloudSun", pop: 30 },
      { time: "14:00", temp: 6, icon: "CloudSun", pop: 20 },
      { time: "16:00", temp: 5, icon: "CloudSnow", pop: 40 },
      { time: "18:00", temp: 3, icon: "CloudSnow", pop: 50 },
      { time: "20:00", temp: 2, icon: "Cloud", pop: 20 },
      { time: "22:00", temp: 0, icon: "Moon", pop: 10 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: -1, tempMax: 6, condition: "Snow Showers", icon: "CloudSnow", humidity: 78, windSpeed: 28 },
      { day: "Thu", date: "May 15", tempMin: -2, tempMax: 4, condition: "Windy", icon: "Wind", humidity: 70, windSpeed: 35 },
      { day: "Fri", date: "May 16", tempMin: 0, tempMax: 7, condition: "Sunny", icon: "Sun", humidity: 55, windSpeed: 15 },
      { day: "Sat", date: "May 17", tempMin: 1, tempMax: 8, condition: "Partly Cloudy", icon: "CloudSun", humidity: 62, windSpeed: 18 },
      { day: "Sun", date: "May 18", tempMin: -1, tempMax: 5, condition: "Heavy Snow", icon: "CloudSnow", humidity: 85, windSpeed: 30 },
    ]
  },
  {
    id: "cairo",
    city: "Cairo",
    country: "Egypt",
    temp: 34,
    condition: "Sunny & Hot",
    icon: "Sun",
    high: 37,
    low: 22,
    humidity: 24,
    windSpeed: 18,
    windDirection: "NE",
    uvIndex: 9,
    visibility: 12,
    pressure: 1010,
    airQuality: { aqi: 75, status: "Moderate" },
    sunrise: "05:02 AM",
    sunset: "06:45 PM",
    summary: "Bright sunshine and high temperatures. Stay hydrated and use sun protection.",
    hourly: [
      { time: "Now", temp: 34, icon: "Sun", pop: 0 },
      { time: "10:00", temp: 36, icon: "Sun", pop: 0 },
      { time: "12:00", temp: 37, icon: "Sun", pop: 0 },
      { time: "14:00", temp: 36, icon: "Sun", pop: 0 },
      { time: "16:00", temp: 33, icon: "Sun", pop: 0 },
      { time: "18:00", temp: 29, icon: "Sunset", pop: 0 },
      { time: "20:00", temp: 26, icon: "Moon", pop: 0 },
      { time: "22:00", temp: 24, icon: "Moon", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: 22, tempMax: 37, condition: "Sunny", icon: "Sun", humidity: 24, windSpeed: 18 },
      { day: "Thu", date: "May 15", tempMin: 23, tempMax: 38, condition: "Sunny", icon: "Sun", humidity: 22, windSpeed: 16 },
      { day: "Fri", date: "May 16", tempMin: 21, tempMax: 35, condition: "Sunny", icon: "Sun", humidity: 28, windSpeed: 20 },
      { day: "Sat", date: "May 17", tempMin: 20, tempMax: 33, condition: "Partly Cloudy", icon: "CloudSun", humidity: 30, windSpeed: 15 },
      { day: "Sun", date: "May 18", tempMin: 21, tempMax: 36, condition: "Sunny", icon: "Sun", humidity: 25, windSpeed: 14 },
    ]
  },
  {
    id: "vancouver",
    city: "Vancouver",
    country: "Canada",
    temp: 14,
    condition: "Heavy Rain",
    icon: "CloudRain",
    high: 16,
    low: 9,
    humidity: 88,
    windSpeed: 20,
    windDirection: "SE",
    uvIndex: 3,
    visibility: 6,
    pressure: 1008,
    airQuality: { aqi: 18, status: "Good" },
    sunrise: "05:35 AM",
    sunset: "08:50 PM",
    summary: "Continuous rainfall expected throughout the afternoon and evening.",
    hourly: [
      { time: "Now", temp: 14, icon: "CloudRain", pop: 90 },
      { time: "10:00", temp: 14, icon: "CloudRain", pop: 95 },
      { time: "12:00", temp: 15, icon: "CloudRain", pop: 85 },
      { time: "14:00", temp: 16, icon: "CloudRain", pop: 80 },
      { time: "16:00", temp: 15, icon: "CloudRain", pop: 75 },
      { time: "18:00", temp: 13, icon: "CloudDrizzle", pop: 60 },
      { time: "20:00", temp: 11, icon: "CloudDrizzle", pop: 40 },
      { time: "22:00", temp: 10, icon: "Cloud", pop: 20 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: 9, tempMax: 16, condition: "Heavy Rain", icon: "CloudRain", humidity: 88, windSpeed: 20 },
      { day: "Thu", date: "May 15", tempMin: 8, tempMax: 15, condition: "Showers", icon: "CloudRain", humidity: 80, windSpeed: 15 },
      { day: "Fri", date: "May 16", tempMin: 10, tempMax: 18, condition: "Partly Cloudy", icon: "CloudSun", humidity: 65, windSpeed: 12 },
      { day: "Sat", date: "May 17", tempMin: 11, tempMax: 19, condition: "Sunny", icon: "Sun", humidity: 55, windSpeed: 10 },
      { day: "Sun", date: "May 18", tempMin: 9, tempMax: 17, condition: "Cloudy", icon: "Cloud", humidity: 70, windSpeed: 14 },
    ]
  },
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    temp: 22,
    condition: "Sunny",
    icon: "Sun",
    high: 25,
    low: 15,
    humidity: 52,
    windSpeed: 12,
    windDirection: "SSW",
    uvIndex: 6,
    visibility: 10,
    pressure: 1022,
    airQuality: { aqi: 28, status: "Good" },
    sunrise: "06:38 AM",
    sunset: "05:15 PM",
    summary: "Gorgeous autumn weather with clear blue skies and mild temperatures.",
    hourly: [
      { time: "Now", temp: 22, icon: "Sun", pop: 0 },
      { time: "10:00", temp: 23, icon: "Sun", pop: 0 },
      { time: "12:00", temp: 25, icon: "Sun", pop: 0 },
      { time: "14:00", temp: 24, icon: "Sun", pop: 0 },
      { time: "16:00", temp: 22, icon: "Sun", pop: 0 },
      { time: "18:00", temp: 19, icon: "Sunset", pop: 0 },
      { time: "20:00", temp: 17, icon: "Moon", pop: 0 },
      { time: "22:00", temp: 16, icon: "Moon", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: 15, tempMax: 25, condition: "Sunny", icon: "Sun", humidity: 52, windSpeed: 12 },
      { day: "Thu", date: "May 15", tempMin: 14, tempMax: 24, condition: "Sunny", icon: "Sun", humidity: 50, windSpeed: 10 },
      { day: "Fri", date: "May 16", tempMin: 16, tempMax: 23, condition: "Partly Cloudy", icon: "CloudSun", humidity: 58, windSpeed: 15 },
      { day: "Sat", date: "May 17", tempMin: 13, tempMax: 21, condition: "Cloudy", icon: "Cloud", humidity: 64, windSpeed: 18 },
      { day: "Sun", date: "May 18", tempMin: 12, tempMax: 20, condition: "Sunny", icon: "Sun", humidity: 55, windSpeed: 11 },
    ]
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    temp: 16,
    condition: "Scattered Clouds",
    icon: "CloudSun",
    high: 19,
    low: 10,
    humidity: 62,
    windSpeed: 16,
    windDirection: "W",
    uvIndex: 4,
    visibility: 10,
    pressure: 1014,
    airQuality: { aqi: 42, status: "Good" },
    sunrise: "05:08 AM",
    sunset: "08:42 PM",
    summary: "Mild with a mix of sunny intervals and occasional passing clouds.",
    hourly: [
      { time: "Now", temp: 16, icon: "CloudSun", pop: 15 },
      { time: "10:00", temp: 17, icon: "Sun", pop: 10 },
      { time: "12:00", temp: 19, icon: "Sun", pop: 10 },
      { time: "14:00", temp: 19, icon: "CloudSun", pop: 20 },
      { time: "16:00", temp: 18, icon: "CloudSun", pop: 25 },
      { time: "18:00", temp: 15, icon: "Sunset", pop: 15 },
      { time: "20:00", temp: 13, icon: "Moon", pop: 10 },
      { time: "22:00", temp: 11, icon: "Moon", pop: 10 },
    ],
    daily: [
      { day: "Today", date: "May 14", tempMin: 10, tempMax: 19, condition: "Partly Cloudy", icon: "CloudSun", humidity: 62, windSpeed: 16 },
      { day: "Thu", date: "May 15", tempMin: 11, tempMax: 20, condition: "Sunny", icon: "Sun", humidity: 58, windSpeed: 14 },
      { day: "Fri", date: "May 16", tempMin: 12, tempMax: 18, condition: "Light Rain", icon: "CloudRain", humidity: 75, windSpeed: 21 },
      { day: "Sat", date: "May 17", tempMin: 9, tempMax: 16, condition: "Cloudy", icon: "Cloud", humidity: 70, windSpeed: 15 },
      { day: "Sun", date: "May 18", tempMin: 10, tempMax: 21, condition: "Sunny", icon: "Sun", humidity: 52, windSpeed: 12 },
    ]
  }
];
```

```tsx{path=src/components/WeatherIcon.tsx}
import React from "react";
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  Wind,
  Sunset,
  Moon,
  LucideProps
} from "lucide-react";

interface WeatherIconProps extends LucideProps {
  name: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, ...props }) => {
  switch (name) {
    case "Sun":
      return <Sun {...props} className={`text-amber-500 ${props.className || ""}`} />;
    case "CloudSun":
      return <CloudSun {...props} className={`text-amber-400 ${props.className || ""}`} />;
    case "Cloud":
      return <Cloud {...props} className={`text-sky-400 ${props.className || ""}`} />;
    case "CloudRain":
      return <CloudRain {...props} className={`text-blue-500 ${props.className || ""}`} />;
    case "CloudSnow":
      return <CloudSnow {...props} className={`text-indigo-300 ${props.className || ""}`} />;
    case "CloudDrizzle":
      return <CloudDrizzle {...props} className={`text-blue-400 ${props.className || ""}`} />;
    case "Wind":
      return <Wind {...props} className={`text-teal-500 ${props.className || ""}`} />;
    case "Sunset":
      return <Sunset {...props} className={`text-orange-500 ${props.className || ""}`} />;
    case "Moon":
      return <Moon {...props} className={`text-indigo-400 ${props.className || ""}`} />;
    default:
      return <Sun {...props} className={`text-amber-500 ${props.className || ""}`} />;
  }
};
```

```tsx{path=src/components/WeatherDashboard.tsx}
import React, { useState, useMemo } from "react";
import { MOCK_CITIES } from "@/data/mockWeather";
import { CityWeather } from "@/types/weather";
import { WeatherIcon } from "@/components/WeatherIcon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  MapPin, 
  Wind, 
  Droplets, 
  SunMedium, 
  Eye, 
  Gauge, 
  Compass, 
  Sunrise, 
  Sunset, 
  Sparkles,
  TrendingUp,
  Thermometer,
  CalendarDays,
  Clock,
  RefreshCw
} from "lucide-react";

export const WeatherDashboard: React.FC = () => {
  const [selectedCityId, setSelectedCityId] = useState<string>("tokyo");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCelsius, setIsCelsius] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>(["tokyo", "reykjavik", "sydney"]);

  // Current city object
  const currentCity = useMemo(() => {
    return MOCK_CITIES.find(c => c.id === selectedCityId) || MOCK_CITIES[0];
  }, [selectedCityId]);

  // Filtered cities for search dropdown / quick chips
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_CITIES;
    const q = searchQuery.toLowerCase();
    return MOCK_CITIES.filter(
      c => c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  // Temp conversion helper
  const formatTemp = (celsius: number) => {
    if (isCelsius) return `${Math.round(celsius)}°`;
    const f = (celsius * 9) / 5 + 32;
    return `${Math.round(f)}°`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Navigation & Search Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800/80 px-4 lg:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & App Title */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setSelectedCityId("tokyo")}>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/20 text-slate-950">
                <SunMedium className="h-6 w-6 stroke-[2.2]" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  Aether<span className="text-teal-400">Cast</span>
                </h1>
                <p className="text-xs text-slate-400 font-medium">Global Weather Intelligence</p>
              </div>
            </div>

            {/* Mobile Unit Toggle */}
            <div className="md:hidden flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
              <button
                onClick={() => setIsCelsius(true)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${isCelsius ? 'bg-teal-500 text-slate-950 shadow' : 'text-slate-400'}`}
              >
                °C
              </button>
              <button
                onClick={() => setIsCelsius(false)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${!isCelsius ? 'bg-teal-500 text-slate-950 shadow' : 'text-slate-400'}`}
              >
                °F
              </button>
            </div>
          </div>

          {/* Search Box & Quick Chips */}
          <div className="w-full md:max-w-md relative flex items-center gap-2">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search city (e.g. Tokyo, Cairo, Vancouver)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-950/70 border-slate-800 text-slate-100 placeholder:text-slate-500 rounded-xl focus-visible:ring-teal-500 h-11"
              />
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              className={`h-11 w-11 shrink-0 bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl ${isRefreshing ? "animate-spin text-teal-400" : ""}`}
              title="Refresh weather data"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>

          {/* Desktop Unit Toggle & Saved count */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center bg-slate-950/70 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setIsCelsius(true)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${isCelsius ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20' : 'text-slate-400 hover:text-white'}`}
              >
                Celsius (°C)
              </button>
              <button
                onClick={() => setIsCelsius(false)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${!isCelsius ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20' : 'text-slate-400 hover:text-white'}`}
              >
                Fahrenheit (°F)
              </button>
            </div>
          </div>

        </div>

        {/* Search Results / City Quick Select Bar */}
        <div className="max-w-7xl mx-auto mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-teal-400" /> Cities:
          </span>
          {filteredCities.map(city => {
            const isSelected = city.id === currentCity.id;
            return (
              <button
                key={city.id}
                onClick={() => {
                  setSelectedCityId(city.id);
                  setSearchQuery("");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all flex items-center gap-1.5 border ${
                  isSelected 
                    ? 'bg-teal-500/15 border-teal-500/50 text-teal-300 shadow-sm' 
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{city.city}</span>
                <span className="opacity-60">({formatTemp(city.temp)})</span>
              </button>
            );
          })}
          {filteredCities.length === 0 && (
            <span className="text-xs text-slate-500 italic">No cities found matching "{searchQuery}"</span>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left / Main Column (2 spans on large screens) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Current Weather Hero Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800/80 shadow-2xl p-6 lg:p-8">
            {/* Background ambient badge glow */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
              
              {/* City info & temperature */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-medium">
                    <MapPin className="h-3.5 w-3.5 text-teal-400" />
                    <span>{currentCity.city}, {currentCity.country}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">Live Update</span>
                </div>

                <div className="flex items-baseline gap-4 pt-2">
                  <span className="text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-mono">
                    {formatTemp(currentCity.temp)}
                  </span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-slate-200 font-semibold text-lg">
                      <WeatherIcon name={currentCity.icon} className="h-6 w-6" />
                      <span>{currentCity.condition}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                      <span>High: <strong className="text-slate-200">{formatTemp(currentCity.high)}</strong></span>
                      <span>•</span>
                      <span>Low: <strong className="text-slate-200">{formatTemp(currentCity.low)}</strong></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather Summary Card */}
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 max-w-xs w-full backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-teal-400 text-xs font-semibold mb-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Weather Insight</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentCity.summary}
                </p>
              </div>

            </div>

            {/* Hourly Forecast Row */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal-400" />
                  Hourly Forecast (Next 8 Hours)
                </h3>
                <span className="text-xs text-slate-500">Swipe for more</span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                {currentCity.hourly.map((h, i) => (
                  <div 
                    key={i} 
                    className={`flex flex-col items-center justify-between p-3 rounded-2xl border transition-all ${
                      i === 0 
                        ? 'bg-teal-500/10 border-teal-500/40 text-teal-300 shadow-inner' 
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-medium text-slate-400">{h.time}</span>
                    <div className="my-2.5">
                      <WeatherIcon name={h.icon} className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-bold font-mono text-white">{formatTemp(h.temp)}</span>
                    <span className="text-[10px] text-blue-400 font-medium mt-1">{h.pop > 0 ? `${h.pop}%` : ''}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 5-Day Forecast Row */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-slate-200">5-Day Extended Forecast</h3>
              </div>
              <Badge variant="outline" className="bg-slate-950 text-slate-400 border-slate-800 text-xs">
                Updated Today
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {currentCity.daily.map((day, idx) => {
                // compute progress bar width for temp range visual
                const tempSpan = day.tempMax - day.tempMin;
                return (
                  <div 
                    key={idx}
                    className={`p-4 rounded-2xl border flex flex-col justify-between transition-all ${
                      idx === 0 
                        ? 'bg-teal-950/20 border-teal-500/40 shadow-md' 
                        : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-950/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-bold text-sm text-white">{day.day}</p>
                        <p className="text-[11px] text-slate-400">{day.date}</p>
                      </div>
                      {idx === 0 && <span className="text-[10px] bg-teal-500/20 text-teal-300 px-1.5 py-0.5 rounded font-medium">Today</span>}
                    </div>

                    <div className="my-3 flex flex-col items-center justify-center">
                      <WeatherIcon name={day.icon} className="h-8 w-8 mb-2" />
                      <span className="text-xs font-medium text-slate-300 text-center">{day.condition}</span>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400">{formatTemp(day.tempMin)}</span>
                        <span className="text-white font-bold">{formatTemp(day.tempMax)}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full rounded-full" 
                          style={{ width: `${Math.max(30, Math.min(100, (tempSpan / 12) * 100))}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                        <span>💧 {day.humidity}%</span>
                        <span>💨 {day.windSpeed} km/h</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Detailed Metrics */}
        <div className="flex flex-col gap-6">
          
          {/* Weather Highlights Card */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-teal-400" />
                  Weather Metrics
                </h3>
                <span className="text-xs text-slate-400 font-mono">{currentCity.city}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                
                {/* Wind Card */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-3">
                    <span className="flex items-center gap-1.5">
                      <Wind className="h-3.5 w-3.5 text-teal-400" /> Wind
                    </span>
                    <span>{currentCity.windDirection}</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold font-mono text-white">{currentCity.windSpeed}</span>
                    <span className="text-xs text-slate-400 ml-1">km/h</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">Normal breeze</div>
                </div>

                {/* Humidity Card */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-3">
                    <span className="flex items-center gap-1.5">
                      <Droplets className="h-3.5 w-3.5 text-blue-400" /> Humidity
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold font-mono text-white">{currentCity.humidity}</span>
                    <span className="text-xs text-slate-400 ml-1">%</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    {currentCity.humidity > 70 ? "Humid air" : currentCity.humidity < 30 ? "Dry air" : "Comfortable"}
                  </div>
                </div>

                {/* UV Index Card */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-3">
                    <span className="flex items-center gap-1.5">
                      <SunMedium className="h-3.5 w-3.5 text-amber-400" /> UV Index
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold font-mono text-white">{currentCity.uvIndex}</span>
                    <span className="text-xs text-slate-400 ml-1">/ 10</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    {currentCity.uvIndex > 6 ? "High risk - SPF required" : "Moderate to Low"}
                  </div>
                </div>

                {/* Visibility Card */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-3">
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-indigo-400" /> Visibility
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold font-mono text-white">{currentCity.visibility}</span>
                    <span className="text-xs text-slate-400 ml-1">km</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    {currentCity.visibility >= 10 ? "Clear horizon" : "Hazy conditions"}
                  </div>
                </div>

              </div>

              {/* Air Quality & Pressure */}
              <div className="mt-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 font-bold font-mono">
                    {currentCity.airQuality.aqi}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">Air Quality Index</h4>
                    <p className="text-[11px] text-teal-400 font-medium">{currentCity.airQuality.status}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block font-mono">Pressure</span>
                  <span className="text-sm font-bold font-mono text-slate-200">{currentCity.pressure} hPa</span>
                </div>
              </div>

              {/* Sunrise & Sunset */}
              <div className="mt-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-around">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <Sunrise className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Sunrise</span>
                    <span className="text-xs font-bold font-mono text-slate-200">{currentCity.sunrise}</span>
                  </div>
                </div>

                <div className="h-8 w-px bg-slate-800" />

                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Sunset className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Sunset</span>
                    <span className="text-xs font-bold font-mono text-slate-200">{currentCity.sunset}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-4 px-6 text-center text-xs text-slate-500">
        <p>AetherCast Weather Dashboard • Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React from "react";
import { WeatherDashboard } from "@/components/WeatherDashboard";

export default function App() {
  return (
    <WeatherDashboard />
  );
}
```