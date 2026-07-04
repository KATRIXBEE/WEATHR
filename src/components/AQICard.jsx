import React from 'react';
import { Wind, Loader2 } from 'lucide-react';

function getAQILevel(aqi) {
  if (aqi == null) return { label: '--', color: 'bg-cream text-ink', badge: 'bg-white/30' };
  if (aqi <= 50) return { label: 'Good', color: 'bg-mint text-ink', badge: 'bg-mint' };
  if (aqi <= 100) return { label: 'Moderate', color: 'bg-sun text-ink', badge: 'bg-sun' };
  if (aqi <= 150) return { label: 'Unhealthy', color: 'bg-coral/80 text-white', badge: 'bg-coral' };
  if (aqi <= 200) return { label: 'Very Unhealthy', color: 'bg-coral text-white', badge: 'bg-coral' };
  return { label: 'Hazardous', color: 'bg-ink text-white', badge: 'bg-ink' };
}

export default function AQICard({ data, loading, error }) {
  if (loading) {
    return (
      <div className="neo-card bg-lavender/20 flex items-center justify-center min-h-[160px]">
        <Loader2 size={24} className="animate-spin text-lavender" aria-label="Loading air quality" />
      </div>
    );
  }

  if (error || !data?.current) {
    return (
      <div className="neo-card bg-cream text-ink/50 font-body text-sm text-center py-8">
        Air quality unavailable
      </div>
    );
  }

  const aqi = data.current.us_aqi;
  const pm25 = data.current.pm2_5;
  const pm10 = data.current.pm10;
  const uv = data.current.uv_index;
  const level = getAQILevel(aqi);

  return (
    <article className={`neo-card ${level.color}`} aria-label={`Air quality index ${aqi}, ${level.label}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="neo-badge bg-white/30 text-inherit border-current">AIR QUALITY</span>
        <Wind size={22} strokeWidth={2.5} aria-hidden="true" />
      </div>

      <div className="flex items-end gap-3 mb-4">
        <span className="font-display text-5xl font-bold leading-none">{aqi ?? '--'}</span>
        <span className={`neo-badge ${level.badge} text-inherit border-ink mb-1 rotate-[-2deg]`}>
          {level.label}
        </span>
      </div>

      <dl className="grid grid-cols-3 gap-2 font-body text-sm">
        <div>
          <dt className="text-[10px] uppercase tracking-wider opacity-60 font-display font-bold">PM2.5</dt>
          <dd className="font-semibold">{pm25 != null ? `${pm25.toFixed(1)} µg/m³` : '--'}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-wider opacity-60 font-display font-bold">PM10</dt>
          <dd className="font-semibold">{pm10 != null ? `${pm10.toFixed(1)} µg/m³` : '--'}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-wider opacity-60 font-display font-bold">UV</dt>
          <dd className="font-semibold">{uv != null ? uv.toFixed(1) : '--'}</dd>
        </div>
      </dl>
    </article>
  );
}
