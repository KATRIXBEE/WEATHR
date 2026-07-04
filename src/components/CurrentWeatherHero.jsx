import React from 'react';
import {
  Thermometer, Droplets, Wind, Eye, Sunrise, Sunset,
  CloudRain, CloudSnow, CloudLightning, Cloud, CloudFog, Sun, Moon, CloudDrizzle,
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTemp, formatWind, formatWindUnit, formatSunTime, windDirection } from '../utils/formatters';

const conditionIcons = {
  clear: { day: Sun, night: Moon },
  clouds: { day: Cloud, night: Cloud },
  rain: { day: CloudRain, night: CloudRain },
  drizzle: { day: CloudDrizzle, night: CloudDrizzle },
  snow: { day: CloudSnow, night: CloudSnow },
  thunder: { day: CloudLightning, night: CloudLightning },
  fog: { day: CloudFog, night: CloudFog },
};

const conditionBg = {
  clear: { day: 'bg-sun', night: 'bg-ink' },
  clouds: { day: 'bg-lavender', night: 'bg-ink' },
  rain: { day: 'bg-lavender', night: 'bg-ink' },
  drizzle: { day: 'bg-mint', night: 'bg-ink' },
  snow: { day: 'bg-white', night: 'bg-ink' },
  thunder: { day: 'bg-coral', night: 'bg-ink' },
  fog: { day: 'bg-cream', night: 'bg-ink' },
};

const conditionText = {
  clear: { day: 'text-ink', night: 'text-white' },
  clouds: { day: 'text-white', night: 'text-white' },
  rain: { day: 'text-white', night: 'text-white' },
  drizzle: { day: 'text-ink', night: 'text-white' },
  snow: { day: 'text-ink', night: 'text-white' },
  thunder: { day: 'text-white', night: 'text-white' },
  fog: { day: 'text-ink', night: 'text-white' },
};

export default function CurrentWeatherHero({
  current,
  daily,
  cityName,
  country,
  tempUnit,
  windUnit,
  lastUpdated,
}) {
  if (!current) return null;

  const isDay = current.is_day === 1;
  const dayNight = isDay ? 'day' : 'night';
  const weatherInfo = getWeatherInfo(current.weather_code, isDay);
  const condition = weatherInfo.condition;
  const ConditionIcon = conditionIcons[condition]?.[dayNight] || Sun;
  const bgClass = conditionBg[condition]?.[dayNight] || 'bg-sun';
  const textClass = conditionText[condition]?.[dayNight] || 'text-ink';

  const sunrise = daily?.sunrise?.[0];
  const sunset = daily?.sunset?.[0];
  const uvMax = daily?.uv_index_max?.[0];

  const tip = getFeelsLikeTip(current, uvMax);

  const minutesAgo = lastUpdated
    ? Math.max(0, Math.round((Date.now() - lastUpdated.getTime()) / 60000))
    : null;

  return (
    <section
      className={`neo-card ${bgClass} ${textClass} p-6 sm:p-8 md:p-10 relative overflow-hidden`}
      aria-label={`Current weather: ${weatherInfo.displayLabel}, ${formatTemp(current.temperature_2m, tempUnit)}`}
    >
      {/* Top row: location + updated */}
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div>
          {cityName && (
            <h2 className="font-display text-xl sm:text-2xl font-bold leading-tight">
              {cityName}
              {country && <span className="opacity-60 font-semibold">, {country}</span>}
            </h2>
          )}
          {minutesAgo !== null && (
            <p className="text-xs opacity-50 font-body mt-0.5">
              Updated {minutesAgo === 0 ? 'just now' : `${minutesAgo}m ago`}
            </p>
          )}
        </div>
        <span className={`neo-badge ${isDay ? 'bg-white/30' : 'bg-white/15'} border-current text-inherit`}>
          {weatherInfo.displayLabel}
        </span>
      </div>

      {/* Hero temp + icon */}
      <div className="flex items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <p className="font-display text-7xl sm:text-8xl md:text-9xl font-extrabold leading-none tracking-tighter">
            {formatTemp(current.temperature_2m, tempUnit)}
          </p>
          <p className="text-base sm:text-lg opacity-70 font-body mt-1">
            Feels like{' '}
            <span className="font-semibold">
              {formatTemp(current.apparent_temperature, tempUnit)}
            </span>
          </p>
          {tip && (
            <p className="mt-2 inline-flex items-center gap-1.5 neo-badge bg-white/20 border-current text-inherit text-xs">
              {tip}
            </p>
          )}
        </div>
        <ConditionIcon
          size={100}
          strokeWidth={1.5}
          className="opacity-30 flex-shrink-0 hidden sm:block"
          aria-hidden="true"
        />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        <StatPill
          icon={Droplets}
          label="Humidity"
          value={`${current.relative_humidity_2m}%`}
          textClass={textClass}
        />
        <StatPill
          icon={Wind}
          label="Wind"
          value={`${formatWind(current.wind_speed_10m, windUnit)} ${formatWindUnit(windUnit)} ${windDirection(current.wind_direction_10m)}`}
          textClass={textClass}
        />
        {sunrise && (
          <StatPill
            icon={Sunrise}
            label="Sunrise"
            value={formatSunTime(sunrise)}
            textClass={textClass}
          />
        )}
        {sunset && (
          <StatPill
            icon={Sunset}
            label="Sunset"
            value={formatSunTime(sunset)}
            textClass={textClass}
          />
        )}
      </div>
    </section>
  );
}

function StatPill({ icon: Icon, label, value, textClass }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl bg-white/15 ${textClass}`}>
      <Icon size={16} strokeWidth={2.5} className="flex-shrink-0 opacity-70" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider opacity-60 font-display font-bold leading-none">
          {label}
        </p>
        <p className="text-sm font-body font-semibold leading-tight truncate mt-0.5">
          {value}
        </p>
      </div>
    </div>
  );
}

function getFeelsLikeTip(current, uvMax) {
  const tips = [];

  if (current.relative_humidity_2m > 70) tips.push('Dress light');
  if (current.wind_speed_10m > 30) tips.push('Secure loose stuff');
  if (current.temperature_2m < 5) tips.push('Layer up');
  if (uvMax > 6) tips.push('Wear sunscreen');

  return tips.length > 0 ? tips[0] : null;
}
