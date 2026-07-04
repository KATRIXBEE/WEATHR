import React, { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function AlertBanner({ alert }) {
  const [dismissed, setDismissed] = useState(false);

  if (!alert || dismissed) return null;

  return (
    <div
      className="neo-card bg-coral text-white flex items-start gap-4 py-4 relative overflow-hidden"
      role="alert"
      aria-live="assertive"
    >
      <span
        className="absolute -left-2 top-3 neo-badge bg-white text-coral border-white rotate-[-6deg] shadow-brutal-sm text-[10px]"
        aria-hidden="true"
      >
        ALERT
      </span>

      <AlertTriangle size={24} strokeWidth={2.5} className="flex-shrink-0 mt-0.5 ml-12" />

      <div className="flex-1 min-w-0 pr-8">
        <p className="font-display text-lg font-bold leading-tight">{alert.title}</p>
        <p className="font-body text-sm opacity-90 mt-1">{alert.message}</p>
      </div>

      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        aria-label="Dismiss alert"
      >
        <X size={20} strokeWidth={2.5} />
      </button>
    </div>
  );
}
