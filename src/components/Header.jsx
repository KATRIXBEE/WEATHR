import React from 'react';
import { Search, MapPin, Moon, Sun, Monitor } from 'lucide-react';

const NIGHT_LABELS = {
  auto: 'Auto night mode (follows sunset)',
  dark: 'Dark mode on',
  light: 'Light mode on',
};

const NIGHT_ICONS = {
  auto: Monitor,
  dark: Moon,
  light: Sun,
};

export default function Header({
  cityName,
  country,
  tempUnit,
  windUnit,
  nightMode,
  onToggleTemp,
  onToggleWind,
  onToggleNightMode,
  onSearchOpen,
  onLocate,
}) {
  const NightIcon = NIGHT_ICONS[nightMode] || Monitor;

  return (
    <header className="sticky top-0 z-40 bg-cream border-b-4 border-ink transition-colors duration-500">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3" aria-label="Main navigation">
        <a href="/" className="flex-shrink-0 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lavender rounded-sm">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-none">
            WEATHR
          </h1>
        </a>

        {cityName && (
          <button
            onClick={onLocate}
            className="hidden sm:flex items-center gap-1.5 neo-badge bg-white cursor-pointer hover:bg-sun transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-lavender"
            aria-label="Use my location"
          >
            <MapPin size={14} strokeWidth={2.5} aria-hidden="true" />
            <span className="truncate max-w-[140px]">
              {cityName}{country ? `, ${country}` : ''}
            </span>
          </button>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleNightMode}
            className="neo-btn neo-btn-lavender p-2"
            aria-label={NIGHT_LABELS[nightMode] || NIGHT_LABELS.auto}
            title={NIGHT_LABELS[nightMode]}
          >
            <NightIcon size={18} strokeWidth={2.5} />
          </button>

          <button
            onClick={onToggleTemp}
            className="neo-btn neo-btn-sun text-xs px-3 py-1.5 focus-visible:outline focus-visible:outline-3 focus-visible:outline-lavender"
            aria-label={`Switch to ${tempUnit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
          >
            °{tempUnit === 'C' ? 'C' : 'F'}
          </button>

          <button
            onClick={onToggleWind}
            className="neo-btn neo-btn-mint text-xs px-3 py-1.5 focus-visible:outline focus-visible:outline-3 focus-visible:outline-lavender"
            aria-label={`Switch to ${windUnit === 'kmh' ? 'mph' : 'km/h'}`}
          >
            {windUnit === 'kmh' ? 'km/h' : 'mph'}
          </button>

          <button
            onClick={onSearchOpen}
            className="neo-btn neo-btn-ink p-2 focus-visible:outline focus-visible:outline-3 focus-visible:outline-sun"
            aria-label="Search city"
          >
            <Search size={18} strokeWidth={2.5} />
          </button>
        </div>
      </nav>
    </header>
  );
}
