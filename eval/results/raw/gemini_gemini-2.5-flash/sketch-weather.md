```tsx{path=src/types/weather.ts}
export interface ForecastDay {
  day: string;
  temp: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy';
  humidity: number;
  windSpeed: number;
}

export interface CityWeather {
  city: string;
  country: string;
  temp: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy';
  conditionText: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  uvIndex: number;
  forecast: ForecastDay[];
}
```

```tsx{path=src/utils/weatherData.ts}
import { CityWeather } from '@/types/weather';

export const CITIES_DATA: Record<string, CityWeather> = {
  pune: {
    city: 'Pune',
    country: 'India',
    temp: 31,
    condition: 'sunny',
    conditionText: 'sunny',
    humidity: 40,
    windSpeed: 12,
    feelsLike: 33,
    uvIndex: 7,
    forecast: [
      { day: 'Mon', temp: 28, condition: 'sunny', humidity: 45, windSpeed: 10 },
      { day: 'Tue', temp: 29, condition: 'partly-cloudy', humidity: 42, windSpeed: 11 },
      { day: 'Wed', temp: 30, condition: 'sunny', humidity: 38, windSpeed: 14 },
      { day: 'Thu', temp: 31, condition: 'sunny', humidity: 40, windSpeed: 12 },
      { day: 'Fri', temp: 32, condition: 'rainy', humidity: 65, windSpeed: 18 },
    ],
  },
  mumbai: {
    city: 'Mumbai',
    country: 'India',
    temp: 33,
    condition: 'rainy',
    conditionText: 'humid & showers',
    humidity: 78,
    windSpeed: 18,
    feelsLike: 38,
    uvIndex: 6,
    forecast: [
      { day: 'Mon', temp: 31, condition: 'rainy', humidity: 80, windSpeed: 20 },
      { day: 'Tue', temp: 30, condition: 'rainy', humidity: 82, windSpeed: 22 },
      { day: 'Wed', temp: 32, condition: 'cloudy', humidity: 75, windSpeed: 16 },
      { day: 'Thu', temp: 33, condition: 'partly-cloudy', humidity: 70, windSpeed: 15 },
      { day: 'Fri', temp: 31, condition: 'rainy', humidity: 79, windSpeed: 19 },
    ],
  },
  london: {
    city: 'London',
    country: 'United Kingdom',
    temp: 18,
    condition: 'cloudy',
    conditionText: 'scattered clouds',
    humidity: 68,
    windSpeed: 15,
    feelsLike: 17,
    uvIndex: 3,
    forecast: [
      { day: 'Mon', temp: 17, condition: 'rainy', humidity: 72, windSpeed: 18 },
      { day: 'Tue', temp: 19, condition: 'cloudy', humidity: 65, windSpeed: 14 },
      { day: 'Wed', temp: 20, condition: 'partly-cloudy', humidity: 60, windSpeed: 12 },
      { day: 'Thu', temp: 18, condition: 'rainy', humidity: 70, windSpeed: 16 },
      { day: 'Fri', temp: 21, condition: 'sunny', humidity: 55, windSpeed: 10 },
    ],
  },
  tokyo: {
    city: 'Tokyo',
    country: 'Japan',
    temp: 24,
    condition: 'partly-cloudy',
    conditionText: 'pleasant breeze',
    humidity: 52,
    windSpeed: 9,
    feelsLike: 25,
    uvIndex: 5,
    forecast: [
      { day: 'Mon', temp: 23, condition: 'sunny', humidity: 50, windSpeed: 8 },
      { day: 'Tue', temp: 25, condition: 'sunny', humidity: 48, windSpeed: 7 },
      { day: 'Wed', temp: 26, condition: 'partly-cloudy', humidity: 55, windSpeed: 10 },
      { day: 'Thu', temp: 22, condition: 'rainy', humidity: 75, windSpeed: 15 },
      { day: 'Fri', temp: 24, condition: 'sunny', humidity: 53, windSpeed: 9 },
    ],
  },
  newyork: {
    city: 'New York',
    country: 'United States',
    temp: 22,
    condition: 'sunny',
    conditionText: 'clear sky',
    humidity: 45,
    windSpeed: 14,
    feelsLike: 22,
    uvIndex: 8,
    forecast: [
      { day: 'Mon', temp: 21, condition: 'sunny', humidity: 44, windSpeed: 12 },
      { day: 'Tue', temp: 23, condition: 'sunny', humidity: 42, windSpeed: 13 },
      { day: 'Wed', temp: 24, condition: 'partly-cloudy', humidity: 48, windSpeed: 11 },
      { day: 'Thu', temp: 20, condition: 'cloudy', humidity: 60, windSpeed: 16 },
      { day: 'Fri', temp: 22, condition: 'sunny', humidity: 46, windSpeed: 14 },
    ],
  },
};

export function getWeatherData(query: string): CityWeather {
  const clean = query.toLowerCase().trim().replace(/\s+/g, '');
  if (CITIES_DATA[clean]) {
    return CITIES_DATA[clean];
  }
  
  // Return a generic custom city result if not found in mock list
  const capitalized = query.charAt(0).toUpperCase() + query.slice(1);
  return {
    city: capitalized || 'Pune',
    country: 'Global',
    temp: Math.floor(Math.random() * 15) + 18,
    condition: 'partly-cloudy',
    conditionText: 'partly cloudy',
    humidity: Math.floor(Math.random() * 30) + 40,
    windSpeed: Math.floor(Math.random() * 10) + 8,
    feelsLike: Math.floor(Math.random() * 15) + 19,
    uvIndex: 6,
    forecast: [
      { day: 'Mon', temp: 27, condition: 'sunny', humidity: 45, windSpeed: 10 },
      { day: 'Tue', temp: 28, condition: 'partly-cloudy', humidity: 50, windSpeed: 12 },
      { day: 'Wed', temp: 29, condition: 'sunny', humidity: 42, windSpeed: 9 },
      { day: 'Thu', temp: 30, condition: 'cloudy', humidity: 55, windSpeed: 14 },
      { day: 'Fri', temp: 31, condition: 'sunny', humidity: 40, windSpeed: 11 },
    ],
  };
}
```

```tsx{path=src/components/WeatherIcon.tsx}
import React from 'react';
import { Sun, Cloud, CloudRain, CloudSun } from 'lucide-react';

interface WeatherIconProps {
  condition: 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy';
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = '', size = 32 }) => {
  switch (condition) {
    case 'sunny':
      return <Sun className={`text-amber-500 animate-spin-slow ${className}`} size={size} style={{ animationDuration: '20s' }} />;
    case 'rainy':
      return <CloudRain className={`text-blue-500 ${className}`} size={size} />;
    case 'cloudy':
      return <Cloud className={`text-slate-400 ${className}`} size={size} />;
    case 'partly-cloudy':
    default:
      return <CloudSun className={`text-amber-400 ${className}`} size={size} />;
  }
};
```

```tsx{path=src/components/SearchBar.tsx}
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (city: string) => void;
  defaultValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, defaultValue = '' }) => {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xl mx-auto">
      <div className="relative flex items-center shadow-md rounded-full bg-white transition-all duration-200 focus-within:ring-2 focus-within:ring-amber-400/50">
        <Input
          type="text"
          placeholder="search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full py-6 pl-6 pr-16 text-slate-700 placeholder:text-slate-400 bg-transparent border-none rounded-full focus-visible:ring-0 focus-visible:outline-none text-base"
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Search city"
          className="absolute right-2 h-10 w-10 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-transform active:scale-95 flex items-center justify-center"
        >
          <Search className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
};
```

```tsx{path=src/components/CurrentWeatherCard.tsx}
import React from 'react';
import { CityWeather } from '@/types/weather';
import { WeatherIcon } from '@/components/WeatherIcon';
import { Card, CardContent } from '@/components/ui/card';
import { Droplets, Wind, Thermometer, SunDim } from 'lucide-react';

interface CurrentWeatherCardProps {
  data: CityWeather;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data }) => {
  return (
    <Card className="w-full max-w-xl mx-auto bg-white border-slate-100 shadow-md rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Left: Sun/Weather Icon Image representation */}
          <div className="flex-shrink-0 flex items-center justify-center p-6 bg-amber-50/70 rounded-2xl shadow-inner w-36 h-36">
            <WeatherIcon condition={data.condition} size={72} />
          </div>

          {/* Right: City name, temperature, condition details */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{data.city}</h2>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {data.country}
              </span>
            </div>

            <div className="flex items-baseline gap-1 my-1">
              <span className="text-6xl font-extrabold text-slate-800 tracking-tighter">
                {data.temp}°
              </span>
            </div>

            <p className="text-slate-600 font-medium capitalize text-base">
              {data.conditionText}, humidity {data.humidity}%
            </p>

            {/* Extra quick stats */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100 w-full text-xs text-slate-500">
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <Thermometer className="w-4 h-4 text-amber-500" />
                <span>Feels {data.feelsLike}°</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <Wind className="w-4 h-4 text-blue-400" />
                <span>{data.windSpeed} km/h</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <SunDim className="w-4 h-4 text-amber-500" />
                <span>UV {data.uvIndex}</span>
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
import React from 'react';
import { ForecastDay } from '@/types/weather';
import { WeatherIcon } from '@/components/WeatherIcon';
import { Card, CardContent } from '@/components/ui/card';

interface ForecastRowProps {
  forecast: ForecastDay[];
}

export const ForecastRow: React.FC<ForecastRowProps> = ({ forecast }) => {
  return (
    <div className="w-full max-w-xl mx-auto">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 px-1">
        5-Day Outlook
      </h3>
      <div className="grid grid-cols-5 gap-3">
        {forecast.map((item, index) => (
          <Card 
            key={index}
            className="bg-white border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-xl overflow-hidden text-center flex flex-col items-center py-4 px-2 group hover:-translate-y-1"
          >
            <CardContent className="p-0 flex flex-col items-center justify-between h-full w-full">
              <span className="text-sm font-bold text-slate-700 mb-2 group-hover:text-amber-600 transition-colors">
                {item.day}
              </span>
              
              <div className="my-2 p-2.5 rounded-full bg-slate-50 group-hover:bg-amber-50 transition-colors">
                <WeatherIcon condition={item.condition} size={28} />
              </div>

              <span className="text-lg font-bold text-slate-800 mt-2">
                {item.temp}°
              </span>
              <span className="text-[10px] text-slate-400 mt-1">
                {item.humidity}% hum
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { CurrentWeatherCard } from '@/components/CurrentWeatherCard';
import { ForecastRow } from '@/components/ForecastRow';
import { getWeatherData } from '@/utils/weatherData';
import { CloudSun, Sparkles, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function App() {
  const [currentCity, setCurrentCity] = useState('Pune');
  const [weatherData, setWeatherData] = useState(() => getWeatherData('Pune'));

  const handleSearch = (cityName: string) => {
    setCurrentCity(cityName);
    setWeatherData(getWeatherData(cityName));
  };

  const popularCities = ['Pune', 'Mumbai', 'London', 'Tokyo', 'New York'];

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-[#2d3748] flex flex-col justify-between font-sans selection:bg-amber-100 selection:text-amber-800">
      
      {/* Top Header */}
      <header className="w-full py-6 px-6 bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-10 shadow-xs">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500 text-white shadow-sm">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800">SkyPulse</h1>
              <p className="text-xs text-slate-500">Live Weather & Forecast</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Accurate Forecasts</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-8 flex flex-col gap-6 justify-center">
        
        {/* 1. Search Bar */}
        <div className="w-full">
          <SearchBar onSearch={handleSearch} defaultValue={currentCity} />
          
          {/* Quick city pills */}
          <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar justify-center flex-wrap">
            <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
              <MapPin className="w-3 h-3" /> Quick:
            </span>
            {popularCities.map((city) => (
              <button
                key={city}
                onClick={() => handleSearch(city)}
                className={`text-xs px-3 py-1 rounded-full transition-all duration-150 font-medium ${
                  currentCity.toLowerCase() === city.toLowerCase()
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Current Weather Card */}
        <CurrentWeatherCard data={weatherData} />

        {/* 3. 5-Day Forecast Row */}
        <ForecastRow forecast={weatherData.forecast} />

      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-xs text-slate-400 border-t border-slate-200/40 bg-white/30">
        <p>SkyPulse Weather Application • Designed with precision</p>
      </footer>

    </div>
  );
}

export default App;
```