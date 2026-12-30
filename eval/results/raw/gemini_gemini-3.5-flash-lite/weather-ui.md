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
  tempMax: number;
  tempMin: number;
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
  feelsLike: number;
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
  aqi: number;
  summary: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}
```

```tsx{path=src/data/mockWeather.ts}
import { CityWeather } from "@/types/weather";

export const mockCities: CityWeather[] = [
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    temp: 18,
    feelsLike: 17,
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
    aqi: 32,
    summary: "Pleasant spring conditions expected throughout the day with light breezes from the east.",
    hourly: [
      { time: "Now", temp: 18, icon: "CloudSun", pop: 10 },
      { time: "12 PM", temp: 19, icon: "Sun", pop: 0 },
      { time: "3 PM", temp: 21, icon: "Sun", pop: 0 },
      { time: "6 PM", temp: 17, icon: "CloudSun", pop: 10 },
      { time: "9 PM", temp: 15, icon: "Moon", pop: 20 },
      { time: "12 AM", temp: 13, icon: "CloudMoon", pop: 20 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 21, tempMin: 12, condition: "Partly Cloudy", icon: "CloudSun", humidity: 58, windSpeed: 14 },
      { day: "Fri", date: "Oct 25", tempMax: 22, tempMin: 13, condition: "Sunny", icon: "Sun", humidity: 50, windSpeed: 10 },
      { day: "Sat", date: "Oct 26", tempMax: 19, tempMin: 11, condition: "Light Rain", icon: "CloudRain", humidity: 82, windSpeed: 22 },
      { day: "Sun", date: "Oct 27", tempMax: 17, tempMin: 9, condition: "Windy", icon: "Wind", humidity: 45, windSpeed: 28 },
      { day: "Mon", date: "Oct 28", tempMax: 20, tempMin: 10, condition: "Sunny", icon: "Sun", humidity: 55, windSpeed: 12 },
    ]
  },
  {
    id: "reykjavik",
    city: "Reykjavík",
    country: "Iceland",
    temp: 4,
    feelsLike: -1,
    condition: "Snow Showers",
    icon: "CloudSnow",
    high: 6,
    low: 1,
    humidity: 85,
    windSpeed: 32,
    windDirection: "NW",
    uvIndex: 1,
    visibility: 7,
    pressure: 998,
    aqi: 12,
    summary: "Cold polar airflow bringing intermittent snow flurries and gusty winds.",
    hourly: [
      { time: "Now", temp: 4, icon: "CloudSnow", pop: 70 },
      { time: "12 PM", temp: 5, icon: "CloudSnow", pop: 60 },
      { time: "3 PM", temp: 6, icon: "CloudRain", pop: 50 },
      { time: "6 PM", temp: 4, icon: "CloudSnow", pop: 60 },
      { time: "9 PM", temp: 3, icon: "CloudMoon", pop: 40 },
      { time: "12 AM", temp: 2, icon: "Snowflake", pop: 30 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 6, tempMin: 1, condition: "Snow Showers", icon: "CloudSnow", humidity: 85, windSpeed: 32 },
      { day: "Fri", date: "Oct 25", tempMax: 4, tempMin: -2, condition: "Heavy Snow", icon: "Snowflake", humidity: 90, windSpeed: 38 },
      { day: "Sat", date: "Oct 26", tempMax: 5, tempMin: 0, condition: "Cloudy", icon: "Cloud", humidity: 75, windSpeed: 20 },
      { day: "Sun", date: "Oct 27", tempMax: 3, tempMin: -3, condition: "Sunny", icon: "Sun", humidity: 65, windSpeed: 15 },
      { day: "Mon", date: "Oct 28", tempMax: 2, tempMin: -4, condition: "Snow Showers", icon: "CloudSnow", humidity: 80, windSpeed: 25 },
    ]
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    temp: 31,
    feelsLike: 38,
    condition: "Thunderstorm",
    icon: "CloudLightning",
    high: 33,
    low: 26,
    humidity: 88,
    windSpeed: 12,
    windDirection: "SSE",
    uvIndex: 9,
    visibility: 9,
    pressure: 1009,
    aqi: 48,
    summary: "Warm and humid tropical weather with afternoon thunderstorms developing rapidly.",
    hourly: [
      { time: "Now", temp: 31, icon: "CloudLightning", pop: 80 },
      { time: "12 PM", temp: 33, icon: "CloudLightning", pop: 90 },
      { time: "3 PM", temp: 32, icon: "CloudRain", pop: 85 },
      { time: "6 PM", temp: 29, icon: "CloudRain", pop: 60 },
      { time: "9 PM", temp: 28, icon: "CloudMoon", pop: 30 },
      { time: "12 AM", temp: 27, icon: "Moon", pop: 20 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 33, tempMin: 26, condition: "Thunderstorm", icon: "CloudLightning", humidity: 88, windSpeed: 12 },
      { day: "Fri", date: "Oct 25", tempMax: 32, tempMin: 26, condition: "Heavy Rain", icon: "CloudRain", humidity: 90, windSpeed: 14 },
      { day: "Sat", date: "Oct 26", tempMax: 34, tempMin: 27, condition: "Partly Cloudy", icon: "CloudSun", humidity: 80, windSpeed: 10 },
      { day: "Sun", date: "Oct 27", tempMax: 33, tempMin: 26, condition: "Thunderstorm", icon: "CloudLightning", humidity: 86, windSpeed: 15 },
      { day: "Mon", date: "Oct 28", tempMax: 31, tempMin: 25, condition: "Scattered Showers", icon: "CloudRain", humidity: 89, windSpeed: 18 },
    ]
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    temp: 15,
    feelsLike: 14,
    condition: "Light Rain",
    icon: "CloudRain",
    high: 17,
    low: 10,
    humidity: 76,
    windSpeed: 18,
    windDirection: "W",
    uvIndex: 3,
    visibility: 10,
    pressure: 1012,
    aqi: 42,
    summary: "Overcast skies with occasional light passing showers throughout the afternoon.",
    hourly: [
      { time: "Now", temp: 15, icon: "CloudRain", pop: 60 },
      { time: "12 PM", temp: 16, icon: "CloudRain", pop: 70 },
      { time: "3 PM", temp: 17, icon: "CloudSun", pop: 40 },
      { time: "6 PM", temp: 15, icon: "Cloud", pop: 20 },
      { time: "9 PM", temp: 12, icon: "Moon", pop: 10 },
      { time: "12 AM", temp: 10, icon: "CloudMoon", pop: 10 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 17, tempMin: 10, condition: "Light Rain", icon: "CloudRain", humidity: 76, windSpeed: 18 },
      { day: "Fri", date: "Oct 25", tempMax: 16, tempMin: 9, condition: "Cloudy", icon: "Cloud", humidity: 70, windSpeed: 15 },
      { day: "Sat", date: "Oct 26", tempMax: 18, tempMin: 11, condition: "Partly Cloudy", icon: "CloudSun", humidity: 65, windSpeed: 12 },
      { day: "Sun", date: "Oct 27", tempMax: 19, tempMin: 12, condition: "Sunny", icon: "Sun", humidity: 60, windSpeed: 10 },
      { day: "Mon", date: "Oct 28", tempMax: 15, tempMin: 8, condition: "Rain Showers", icon: "CloudRain", humidity: 82, windSpeed: 22 },
    ]
  },
  {
    id: "cairo",
    city: "Cairo",
    country: "Egypt",
    temp: 29,
    feelsLike: 31,
    condition: "Sunny",
    icon: "Sun",
    high: 34,
    low: 20,
    humidity: 35,
    windSpeed: 16,
    windDirection: "NE",
    uvIndex: 8,
    visibility: 10,
    pressure: 1014,
    aqi: 65,
    summary: "Bright, sunny and warm desert air with clear skies lasting into the evening.",
    hourly: [
      { time: "Now", temp: 29, icon: "Sun", pop: 0 },
      { time: "12 PM", temp: 32, icon: "Sun", pop: 0 },
      { time: "3 PM", temp: 34, icon: "Sun", pop: 0 },
      { time: "6 PM", temp: 28, icon: "Sunset", pop: 0 },
      { time: "9 PM", temp: 24, icon: "Moon", pop: 0 },
      { time: "12 AM", temp: 21, icon: "Moon", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 34, tempMin: 20, condition: "Sunny", icon: "Sun", humidity: 35, windSpeed: 16 },
      { day: "Fri", date: "Oct 25", tempMax: 35, tempMin: 21, condition: "Sunny", icon: "Sun", humidity: 33, windSpeed: 14 },
      { day: "Sat", date: "Oct 26", tempMax: 33, tempMin: 19, condition: "Sunny", icon: "Sun", humidity: 38, windSpeed: 18 },
      { day: "Sun", date: "Oct 27", tempMax: 32, tempMin: 19, condition: "Sunny", icon: "Sun", humidity: 40, windSpeed: 15 },
      { day: "Mon", date: "Oct 28", tempMax: 31, tempMin: 18, condition: "Partly Cloudy", icon: "CloudSun", humidity: 42, windSpeed: 12 },
    ]
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    temp: 16,
    feelsLike: 15,
    condition: "Clear",
    icon: "Sun",
    high: 19,
    low: 11,
    humidity: 52,
    windSpeed: 15,
    windDirection: "WNW",
    uvIndex: 5,
    visibility: 10,
    pressure: 1020,
    aqi: 28,
    summary: "Crisp autumn air with brilliant sunshine and comfortable humidity levels.",
    hourly: [
      { time: "Now", temp: 16, icon: "Sun", pop: 0 },
      { time: "12 PM", temp: 18, icon: "Sun", pop: 0 },
      { time: "3 PM", temp: 19, icon: "Sun", pop: 0 },
      { time: "6 PM", temp: 15, icon: "Sunset", pop: 0 },
      { time: "9 PM", temp: 13, icon: "Moon", pop: 0 },
      { time: "12 AM", temp: 11, icon: "Moon", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Oct 24", tempMax: 19, tempMin: 11, condition: "Clear", icon: "Sun", humidity: 52, windSpeed: 15 },
      { day: "Fri", date: "Oct 25", tempMax: 17, tempMin: 10, condition: "Partly Cloudy", icon: "CloudSun", humidity: 58, windSpeed: 12 },
      { day: "Sat", date: "Oct 26", tempMax: 15, tempMin: 8, condition: "Cloudy", icon: "Cloud", humidity: 65, windSpeed: 20 },
      { day: "Sun", date: "Oct 27", tempMax: 18, tempMin: 10, condition: "Sunny", icon: "Sun", humidity: 48, windSpeed: 10 },
      { day: "Mon", date: "Oct 28", tempMax: 20, tempMin: 12, condition: "Sunny", icon: "Sun", humidity: 50, windSpeed: 11 },
    ]
  }
];
```

```tsx{path=src/components/WeatherIcon.tsx}
import React from "react";
import { 
  Sun, 
  Cloud, 
  CloudSun, 
  CloudMoon, 
  CloudRain, 
  CloudLightning, 
  CloudSnow, 
  Snowflake, 
  Wind, 
  Sunset, 
  Moon,
  CloudFog
} from "lucide-react";

interface WeatherIconProps {
  name: string;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, className = "w-6 h-6" }) => {
  switch (name) {
    case "Sun":
      return <Sun className={`${className} text-amber-500`} />;
    case "Moon":
      return <Moon className={`${className} text-indigo-400`} />;
    case "CloudSun":
      return <CloudSun className={`${className} text-amber-500`} />;
    case "CloudMoon":
      return <CloudMoon className={`${className} text-indigo-400`} />;
    case "Cloud":
      return <Cloud className={`${className} text-slate-400`} />;
    case "CloudRain":
      return <CloudRain className={`${className} text-blue-500`} />;
    case "CloudLightning":
      return <CloudLightning className={`${className} text-purple-500`} />;
    case "CloudSnow":
    case "Snowflake":
      return <Snowflake className={`${className} text-sky-400`} />;
    case "Wind":
      return <Wind className={`${className} text-teal-500`} />;
    case "Sunset":
      return <Sunset className={`${className} text-orange-500`} />;
    case "CloudFog":
      return <CloudFog className={`${className} text-slate-400`} />;
    default:
      return <Sun className={`${className} text-amber-500`} />;
  }
};
```

```tsx{path=src/components/WeatherHeader.tsx}
import React, { useState } from "react";
import { Search, MapPin, Compass, Thermometer } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CityWeather } from "@/types/weather";

interface WeatherHeaderProps {
  cities: CityWeather[];
  selectedCity: CityWeather;
  onSelectCity: (city: CityWeather) => void;
  unit: "C" | "F";
  onToggleUnit: () => void;
}

export const WeatherHeader: React.FC<WeatherHeaderProps> = ({
  cities,
  selectedCity,
  onSelectCity,
  unit,
  onToggleUnit,
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredCities = cities.filter(
    (c) =>
      c.city.toLowerCase().includes(query.toLowerCase()) ||
      c.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-sky-100 dark:border-slate-800">
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
          <Compass className="w-6 h-6 animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            SkyPulse
          </h1>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Global Atmospheric Intelligence
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        {/* Search Box */}
        <div className="relative w-full md:w-80">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search city or country..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              className="pl-10 bg-white/80 dark:bg-slate-900/80 border-sky-100 dark:border-slate-800 focus-visible:ring-sky-500 rounded-xl h-11 text-sm shadow-sm"
            />
          </div>

          {isOpen && filteredCities.length > 0 && (
            <div className="absolute top-14 left-0 right-0 z-50 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden backdrop-blur-md">
              <div className="p-2 space-y-1">
                {filteredCities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => {
                      onSelectCity(city);
                      setQuery("");
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors ${
                      selectedCity.id === city.id
                        ? "bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 font-medium"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-sky-500 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold">{city.city}</div>
                        <div className="text-xs text-slate-400">{city.country}</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold">
                      {unit === "C" ? `${city.temp}°C` : `${Math.round((city.temp * 9) / 5 + 32)}°F`}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Unit Toggle Button */}
        <Button
          variant="outline"
          onClick={onToggleUnit}
          className="h-11 px-4 rounded-xl border-sky-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold shadow-sm shrink-0 flex items-center gap-2"
        >
          <Thermometer className="w-4 h-4 text-sky-500" />
          <span>°{unit}</span>
        </Button>
      </div>
    </header>
  );
};
```

```tsx{path=src/components/CurrentWeather.tsx}
import React from "react";
import { CityWeather } from "@/types/weather";
import { WeatherIcon } from "@/components/WeatherIcon";
import { MapPin, Droplets, Wind, Eye, Sun, Gauge, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface CurrentWeatherProps {
  weather: CityWeather;
  unit: "C" | "F";
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, unit }) => {
  const convertTemp = (c: number) => (unit === "C" ? c : Math.round((c * 9) / 5 + 32));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Temp Card */}
      <Card className="lg:col-span-2 relative overflow-hidden border-0 bg-gradient-to-br from-sky-500 via-sky-600 to-indigo-700 text-white rounded-3xl shadow-xl shadow-sky-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium text-white shadow-sm">
                <MapPin className="w-3.5 h-3.5" />
                <span>{weather.country}</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight pt-2">
                {weather.city}
              </h2>
            </div>
            <div className="flex flex-col items-end">
              <WeatherIcon name={weather.icon} className="w-16 h-16 drop-shadow-md" />
              <span className="text-sm font-medium mt-1 text-sky-100">{weather.condition}</span>
            </div>
          </div>

          <div className="my-8 flex items-baseline gap-4">
            <div className="text-7xl lg:text-8xl font-black tracking-tighter">
              {convertTemp(weather.temp)}°
            </div>
            <div className="space-y-1 text-sky-100">
              <div className="text-sm font-medium">
                Feels like {convertTemp(weather.feelsLike)}°
              </div>
              <div className="text-xs opacity-90">
                H: {convertTemp(weather.high)}° • L: {convertTemp(weather.low)}°
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-sky-100 max-w-md leading-relaxed font-normal">
              {weather.summary}
            </p>
            <div className="text-xs text-sky-200 shrink-0 font-medium bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              Updated just now
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hourly Quick Strip / Highlights */}
      <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-sky-100/60 dark:border-slate-800 flex flex-col justify-between p-6">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            Hourly Forecast
          </h3>
          <div className="space-y-3">
            {weather.hourly.map((h, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-2xl bg-sky-50/60 dark:bg-slate-800/40 border border-sky-100/40 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-12">{h.time}</span>
                <div className="flex items-center gap-2">
                  <WeatherIcon name={h.icon} className="w-5 h-5" />
                  <span className="text-xs font-medium text-sky-600 dark:text-sky-400">{h.pop}% rain</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {convertTemp(h.temp)}°
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};
```

```tsx{path=src/components/ForecastRow.tsx}
import React from "react";
import { DailyForecast } from "@/types/weather";
import { WeatherIcon } from "@/components/WeatherIcon";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";

interface ForecastRowProps {
  forecast: DailyForecast[];
  unit: "C" | "F";
}

export const ForecastRow: React.FC<ForecastRowProps> = ({ forecast, unit }) => {
  const convertTemp = (c: number) => (unit === "C" ? c : Math.round((c * 9) / 5 + 32));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-sky-500" />
          5-Day Atmospheric Outlook
        </h3>
        <span className="text-xs font-medium text-slate-400">Extended Forecast</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.map((day, idx) => {
          const isToday = idx === 0;
          return (
            <Card
              key={idx}
              className={`border-0 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                isToday
                  ? "bg-gradient-to-b from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20"
                  : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-sky-100/60 dark:border-slate-800 text-slate-800 dark:text-white shadow-md shadow-slate-100/50 dark:shadow-none"
              }`}
            >
              <CardContent className="p-6 flex flex-col items-center justify-between h-full text-center space-y-4">
                <div className="space-y-1">
                  <div className={`text-sm font-bold ${isToday ? "text-white" : "text-slate-900 dark:text-white"}`}>
                    {day.day}
                  </div>
                  <div className={`text-xs ${isToday ? "text-sky-100" : "text-slate-400"}`}>
                    {day.date}
                  </div>
                </div>

                <div className="py-2">
                  <WeatherIcon name={day.icon} className="w-12 h-12 mx-auto drop-shadow-sm" />
                  <div className={`text-xs font-medium mt-2 ${isToday ? "text-sky-100" : "text-slate-500 dark:text-slate-400"}`}>
                    {day.condition}
                  </div>
                </div>

                <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span className={`text-base font-extrabold ${isToday ? "text-white" : "text-slate-900 dark:text-white"}`}>
                    {convertTemp(day.tempMax)}°
                  </span>
                  <span className={`text-sm font-medium ${isToday ? "text-sky-200" : "text-slate-400"}`}>
                    {convertTemp(day.tempMin)}°
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/WeatherDetails.tsx}
import React from "react";
import { CityWeather } from "@/types/weather";
import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Wind, Eye, Sun, Gauge, Activity, ShieldAlert } from "lucide-react";

interface WeatherDetailsProps {
  weather: CityWeather;
}

export const WeatherDetails: React.FC<WeatherDetailsProps> = ({ weather }) => {
  const getAqiColor = (aqi: number) => {
    if (aqi <= 50) return "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200";
    if (aqi <= 100) return "text-amber-500 bg-amber-50 dark:bg-amber-950/50 border-amber-200";
    return "text-rose-500 bg-rose-50 dark:bg-rose-950/50 border-rose-200";
  };

  const getUvText = (uv: number) => {
    if (uv <= 2) return "Low";
    if (uv <= 5) return "Moderate";
    if (uv <= 7) return "High";
    return "Very High";
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <Gauge className="w-5 h-5 text-sky-500" />
        Atmospheric Metrics & Indicators
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Humidity */}
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-5 shadow-lg shadow-slate-100/50 dark:shadow-none border border-sky-100/60 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-500">
              <Droplets className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Humidity</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">
            {weather.humidity}%
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {weather.humidity > 70 ? "Humid & muggy air" : "Comfortable moisture level"}
          </p>
        </Card>

        {/* Wind */}
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-5 shadow-lg shadow-slate-100/50 dark:shadow-none border border-sky-100/60 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-500">
              <Wind className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Wind Speed</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">
            {weather.windSpeed} <span className="text-sm font-semibold text-slate-400">km/h</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Direction: {weather.windDirection}
          </p>
        </Card>

        {/* UV Index */}
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-5 shadow-lg shadow-slate-100/50 dark:shadow-none border border-sky-100/60 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-500">
              <Sun className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">UV Index</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">
            {weather.uvIndex} <span className="text-xs font-medium text-amber-500">({getUvText(weather.uvIndex)})</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {weather.uvIndex > 5 ? "Sun protection required" : "Minimal sun risk"}
          </p>
        </Card>

        {/* Air Quality */}
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-5 shadow-lg shadow-slate-100/50 dark:shadow-none border border-sky-100/60 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-purple-500">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Air Quality</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1 flex items-center gap-2">
            {weather.aqi} 
            <span className={`text-xs px-2 py-0.5 rounded-full border font-bold ${getAqiColor(weather.aqi)}`}>
              {weather.aqi <= 50 ? "Good" : "Moderate"}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Air quality is satisfactory
          </p>
        </Card>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from "react";
import { mockCities } from "@/data/mockWeather";
import { CityWeather } from "@/types/weather";
import { WeatherHeader } from "@/components/WeatherHeader";
import { CurrentWeather } from "@/components/CurrentWeather";
import { ForecastRow } from "@/components/ForecastRow";
import { WeatherDetails } from "@/components/WeatherDetails";

export function App() {
  const [selectedCity, setSelectedCity] = useState<CityWeather>(mockCities[0]);
  const [unit, setUnit] = useState<"C" | "F">("C");

  const toggleUnit = () => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-slate-50 to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30 text-slate-900 dark:text-slate-100 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        <WeatherHeader
          cities={mockCities}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          unit={unit}
          onToggleUnit={toggleUnit}
        />

        <main className="space-y-8 animate-fade-in">
          <CurrentWeather weather={selectedCity} unit={unit} />
          <ForecastRow forecast={selectedCity.daily} unit={unit} />
          <WeatherDetails weather={selectedCity} />
        </main>

        <footer className="pt-8 border-t border-sky-100 dark:border-slate-800 text-center text-xs text-slate-400 font-medium">
          SkyPulse Weather Intelligence • Designed with precision & elegance.
        </footer>
      </div>
    </div>
  );
}

export default App;
```