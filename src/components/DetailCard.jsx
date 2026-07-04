import React from 'react';

const bgMap = {
  sun: 'bg-sun text-ink',
  coral: 'bg-coral text-white',
  mint: 'bg-mint text-ink',
  lavender: 'bg-lavender text-white',
  cream: 'bg-cream text-ink',
  white: 'bg-white text-ink',
};

export default function DetailCard({ title, value, unit, icon: Icon, bgColor = 'white', className = '' }) {
  const colorClasses = bgMap[bgColor] || bgMap.white;

  return (
    <article
      className={`neo-card ${colorClasses} ${className}`}
      aria-label={`${title}: ${value}${unit ? ` ${unit}` : ''}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="neo-badge bg-white/30 text-inherit border-current">
          {title}
        </span>
        {Icon && <Icon size={22} strokeWidth={2.5} aria-hidden="true" />}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold leading-none">
          {value}
        </span>
        {unit && (
          <span className="text-sm font-body font-medium opacity-70">
            {unit}
          </span>
        )}
      </div>
    </article>
  );
}
