import React, { useMemo } from 'react';
import { formatTimeShort } from '../utils/formatters';

export default function PrecipChart({ hourly }) {
  const bars = useMemo(() => {
    if (!hourly?.time) return [];

    const now = new Date();
    const currentHour = now.getHours();
    const startIndex = hourly.time.findIndex((t) => {
      const h = new Date(t);
      return h.getHours() === currentHour && h.getDate() === now.getDate();
    });
    const start = startIndex >= 0 ? startIndex : 0;

    return hourly.time.slice(start, start + 24).map((time, i) => ({
      time,
      label: i === 0 ? 'Now' : formatTimeShort(time),
      value: hourly.precipitation_probability?.[start + i] ?? 0,
    }));
  }, [hourly]);

  if (!bars.length) return null;

  const maxVal = 100;

  return (
    <section className="neo-card bg-white" aria-label="24-hour precipitation probability chart">
      <h3 className="font-display text-xl font-bold text-ink mb-1">Precipitation</h3>
      <p className="text-xs font-body text-ink/50 mb-4">Probability over the next 24 hours</p>

      <div className="relative" role="img" aria-label="Bar chart of hourly precipitation probability">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-[9px] font-body font-semibold text-ink/40">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>

        {/* Chart area */}
        <div className="ml-10 flex items-end gap-[3px] h-36 border-l-[3px] border-b-[3px] border-ink pb-0">
          {bars.map((bar) => {
            const height = Math.max(2, (bar.value / maxVal) * 100);
            return (
              <div
                key={bar.time}
                className="flex-1 flex flex-col items-center justify-end h-full group"
                title={`${bar.label}: ${bar.value}%`}
              >
                <div
                  className="w-full bg-mint border-[2px] border-ink rounded-t-sm transition-all duration-200 group-hover:bg-coral"
                  style={{ height: `${height}%` }}
                  aria-label={`${bar.label} ${bar.value}% chance of precipitation`}
                />
              </div>
            );
          })}
        </div>

        {/* X-axis labels — show every 4th */}
        <div className="ml-10 flex gap-[3px] mt-1">
          {bars.map((bar, i) => (
            <span
              key={`label-${bar.time}`}
              className="flex-1 text-center text-[8px] font-body font-semibold text-ink/40 truncate"
            >
              {i % 4 === 0 ? bar.label : ''}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
