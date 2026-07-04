import React, { useMemo } from 'react';
import { Sunrise, Sunset } from 'lucide-react';
import { formatSunTime } from '../utils/formatters';

export default function SunArcCard({ sunrise, sunset }) {
  const { progress, sunX, sunY } = useMemo(() => {
    if (!sunrise || !sunset) return { progress: 0, sunX: 0, sunY: 100 };

    const now = Date.now();
    const rise = new Date(sunrise).getTime();
    const set = new Date(sunset).getTime();

    if (now <= rise) return { progress: 0, sunX: 0, sunY: 100 };
    if (now >= set) return { progress: 1, sunX: 200, sunY: 100 };

    const p = (now - rise) / (set - rise);
    const angle = Math.PI * p;
    const cx = 100;
    const cy = 100;
    const r = 80;

    return {
      progress: p,
      sunX: cx + r * Math.cos(Math.PI - angle),
      sunY: cy - r * Math.sin(Math.PI - angle),
    };
  }, [sunrise, sunset]);

  if (!sunrise || !sunset) return null;

  return (
    <section className="neo-card bg-sun/30 text-ink" aria-label="Sun position today">
      {/* Mobile: text row */}
      <div className="sm:hidden flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sunrise size={18} strokeWidth={2.5} className="text-coral" />
          <div>
            <p className="text-[10px] font-display font-bold uppercase opacity-60">Sunrise</p>
            <p className="font-body font-semibold text-sm">{formatSunTime(sunrise)}</p>
          </div>
        </div>
        <div className="neo-badge bg-white/40 text-ink">
          {Math.round(progress * 100)}% of day
        </div>
        <div className="flex items-center gap-2 text-right">
          <div>
            <p className="text-[10px] font-display font-bold uppercase opacity-60">Sunset</p>
            <p className="font-body font-semibold text-sm">{formatSunTime(sunset)}</p>
          </div>
          <Sunset size={18} strokeWidth={2.5} className="text-lavender" />
        </div>
      </div>

      {/* Desktop: SVG arc */}
      <div className="hidden sm:block">
        <h3 className="font-display text-lg font-bold mb-3">Sun Path</h3>
        <svg viewBox="0 0 200 120" className="w-full max-w-xs mx-auto" aria-hidden="true">
          {/* Horizon line */}
          <line x1="10" y1="100" x2="190" y2="100" stroke="#111" strokeWidth="3" />

          {/* Arc path (dashed) */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#111"
            strokeWidth="2"
            strokeDasharray="6 4"
            opacity="0.3"
          />

          {/* Progress arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#FFD93D"
            strokeWidth="4"
            strokeDasharray={`${progress * 251} 251`}
          />

          {/* Sun marker */}
          <circle cx={sunX} cy={sunY} r="8" fill="#FFD93D" stroke="#111" strokeWidth="2" />
          <circle cx={sunX} cy={sunY} r="12" fill="#FFD93D" opacity="0.3" />
        </svg>

        <div className="flex justify-between mt-2 font-body text-xs font-semibold">
          <span className="flex items-center gap-1">
            <Sunrise size={14} strokeWidth={2.5} className="text-coral" />
            {formatSunTime(sunrise)}
          </span>
          <span className="flex items-center gap-1">
            {formatSunTime(sunset)}
            <Sunset size={14} strokeWidth={2.5} className="text-lavender" />
          </span>
        </div>
      </div>
    </section>
  );
}
