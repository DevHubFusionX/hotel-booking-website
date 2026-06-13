"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface WeatherForecastProps {
  weatherData: {
    timezone: string;
    daily: {
      date: string;
      summary?: string;
      temp: {
        day: number;
        min: number;
        max: number;
      };
      weather: {
        id: number;
        main: string;
        description: string;
        icon: string;
      }[];
    }[];
  } | null;
}

export default function WeatherForecast({ weatherData }: WeatherForecastProps) {
  const [unit, setUnit] = useState<"C" | "F">("C");

  if (!weatherData || !weatherData.daily || weatherData.daily.length === 0) {
    return null;
  }

  const formatTemp = (tempC: number) => {
    if (unit === "F") {
      return `${Math.round((tempC * 9) / 5 + 32)}°`;
    }
    return `${Math.round(tempC)}°`;
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  const getWeatherIcon = (main: string) => {
    switch (main.toLowerCase()) {
      case "clear":
        return "☀️";
      case "clouds":
        return "☁️";
      case "rain":
        return "🌧️";
      case "snow":
        return "❄️";
      case "thunderstorm":
        return "⚡";
      case "drizzle":
        return "🌦️";
      default:
        return "⛅";
    }
  };

  const nextDays = weatherData.daily.slice(0, 5); // display 5 days

  return (
    <div className="bg-stone-50 border border-stone-150 rounded-3xl p-6 md:p-8 mb-12 animate-fade-in">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-[15px] font-medium text-stone-900 uppercase tracking-widest">
            Local Climate Outlook
          </h3>
          <p className="text-[12px] text-stone-400 font-light mt-0.5">
            Real-time weather forecast for your stay
          </p>
        </div>
        <div className="flex items-center gap-1 bg-stone-200/50 p-1 rounded-full w-fit shrink-0">
          <button
            onClick={() => setUnit("C")}
            className={cn(
              "px-3 py-1 text-[11px] rounded-full transition-all cursor-pointer font-medium",
              unit === "C" ? "bg-white text-stone-950 shadow-sm" : "text-stone-500 font-light"
            )}
          >
            °C
          </button>
          <button
            onClick={() => setUnit("F")}
            className={cn(
              "px-3 py-1 text-[11px] rounded-full transition-all cursor-pointer font-medium",
              unit === "F" ? "bg-white text-stone-950 shadow-sm" : "text-stone-500 font-light"
            )}
          >
            °F
          </button>
        </div>
      </div>

      {/* Horizontal Scroll on Mobile / 5-Column Grid on Desktop */}
      <div className="flex overflow-x-auto gap-3.5 pb-4 md:pb-0 md:grid md:grid-cols-5 md:gap-4 scrollbar-none snap-x snap-mandatory">
        {nextDays.map((day, idx) => {
          const isToday = idx === 0;
          const weatherMain = day.weather[0]?.main || "Clear";
          const weatherDesc = day.weather[0]?.description || "clear sky";

          return (
            <div
              key={day.date}
              className={cn(
                "border rounded-2xl p-5 flex flex-col items-center justify-between text-center transition-all duration-300 shrink-0 w-[155px] md:w-auto snap-start",
                isToday
                  ? "bg-stone-900 text-white border-stone-900 shadow-md"
                  : "bg-white text-stone-800 border-stone-200/65 hover:border-stone-350 hover:shadow-xs"
              )}
            >
              {/* Date */}
              <div className="mb-2">
                <span className={cn(
                  "text-[11px] uppercase tracking-wider font-semibold block",
                  isToday ? "text-stone-400" : "text-stone-400"
                )}>
                  {isToday ? "Today" : formatDate(day.date).split(",")[0]}
                </span>
                <span className="text-[10px] text-stone-400 font-light block mt-0.5">
                  {formatDate(day.date).split(",")[1]}
                </span>
              </div>

              {/* Icon & Short condition */}
              <div className="my-3.5 flex flex-col items-center gap-1.5">
                <span className="text-3xl filter drop-shadow-sm select-none">{getWeatherIcon(weatherMain)}</span>
                <span className={cn(
                  "text-[10px] uppercase tracking-wider font-medium line-clamp-1 max-w-[130px]",
                  isToday ? "text-stone-400" : "text-stone-500"
                )}>
                  {weatherDesc}
                </span>
              </div>

              {/* Temperatures */}
              <div className="mt-2 w-full pt-3 border-t border-stone-100/50 flex flex-col items-center">
                <span className="text-2xl font-light tracking-tight">{formatTemp(day.temp.day)}</span>
                <span className={cn(
                  "text-[11px] font-light mt-0.5",
                  isToday ? "text-stone-400" : "text-stone-500"
                )}>
                  {formatTemp(day.temp.min)} / {formatTemp(day.temp.max)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
