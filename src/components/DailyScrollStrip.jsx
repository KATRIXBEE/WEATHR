import React from 'react';
import {
  Sun, Moon, Cloud, CloudRain, CloudDrizzle, CloudSnow, CloudLightning, CloudFog,
  ArrowUp, ArrowDown,
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTemp, formatDay, formatDate, isToday } from '../utils/formatters';

const conditionIcons = {
  clear:   { day: Sun,            night: Moon },
  clouds:  { day: Cloud,          night: Cloud },
  rain:    { day: CloudRain,      night: CloudRain },
  drizzle: { day: CloudDrizzle,   night: CloudDrizzle },
  snow:    { day: CloudSnow,      night: CloudSnow },
  thunder: { day: CloudLightning, night: CloudLightning },
  fog:     { day: CloudFog,       night: CloudFog },
};

const conditionCardColors = [
  'bg-sun/30',
  'bg-mint/30',
  'bg-lavender/30',
  'bg-coral/20',
  'bg-sun/20',
  'bg-mint/20',
  'bg-lavender/20',
];

export default function DailyScrollStrip({ daily, tempUnit }) {
  if (!daily?.time) return null;

  return (
    <section aria-label="7-day forecast">
      <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-3 px-1">
        7-Day Forecast
      </h3>
      <div
        className="flex gap-3 overflow-x-auto neo-scroll pb-3"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {daily.time.map((day, i) => {
          const weatherCode = daily.weather_code?.[i] ?? 0;
          const info = getWeatherInfo(weatherCode, true);
          const Icon = conditionIcons[info.condition]?.day || Sun;
          const high = daily.temperature_2m_max?.[i];
          const low = daily.temperature_2m_min?.[i];
          const precip = daily.precipitation_sum?.[i];
          const todayFlag = isToday(day);
          const cardBg = conditionCardColors[i % conditionCardColors.length];

          return (
            <div
              key={day}
              className={`flex-shrink-0 w-32 border-3 border-ink rounded-card p-4 flex flex-col items-center gap-2 shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 ${cardBg}`}
              style={{ scrollSnapAlign: 'center' }}
            >
              {/* Day name */}
              <span className={`text-xs font-display font-bold uppercase ${todayFlag ? 'text-coral' : 'text-ink/60'}`}>
                {todayFlag ? 'Today' : formatDay(day)}
              </span>

              {/* Date */}
              <span className="text-[10px] font-body text-ink/40">
                {formatDate(day)}
              </span>

              {/* Icon */}
              <Icon size={28} strokeWidth={2} className="text-ink my-1" />

              {/* Condition label */}
              <span className="text-[10px] font-body font-medium text-ink/60 text-center leading-tight">
                {info.displayLabel}
              </span>

              {/* High / Low */}
              <div className="flex items-center gap-2 mt-auto">
                <span className="flex items-center gap-0.5 text-sm font-display font-bold text-ink">
                  <ArrowUp size={12} strokeWidth={3} className="text-coral" />
                  {formatTemp(high, tempUnit)}
                </span>
                <span className="flex items-center gap-0.5 text-sm font-display font-bold text-ink/50">
                  <ArrowDown size={12} strokeWidth={3} className="text-mint" />
                  {formatTemp(low, tempUnit)}
                </span>
              </div>

              {/* Precip */}
              {precip != null && precip > 0 && (
                <span className="neo-badge bg-lavender/30 text-ink text-[9px] py-0 px-2 mt-1">
                  {precip.toFixed(1)} mm
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
