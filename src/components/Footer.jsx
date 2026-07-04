import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t-4 border-ink bg-ink text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-extrabold tracking-tight">WEATHR</span>
          <span className="text-white/40 text-xs font-body">v1.0</span>
        </div>

        <p className="text-xs text-white/50 font-body text-center">
          Weather data by{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-mint underline underline-offset-2 hover:text-sun transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sun rounded-sm"
          >
            Open-Meteo
          </a>
          {' · '}
          Built by{' '}
          <span className="text-sun font-semibold">KATRIX Web Solutions</span>
        </p>
      </div>
    </footer>
  );
}
