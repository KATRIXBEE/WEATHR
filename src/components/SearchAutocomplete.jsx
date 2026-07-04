import React, { useRef, useEffect, useState } from 'react';
import { Search, X, MapPin, Loader2 } from 'lucide-react';

export default function SearchAutocomplete({ isOpen, onClose, onSelect, citySearch }) {
  const inputRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { query, results, loading, error, search, clear } = citySearch;

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [results]);

  useEffect(() => {
    if (!isOpen) {
      clear();
      setActiveIndex(-1);
    }
  }, [isOpen, clear]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      handleSelect(results[activeIndex]);
    }
  };

  const handleSelect = (city) => {
    onSelect(city);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Search panel */}
      <div className="relative w-full max-w-lg" role="dialog" aria-label="Search city">
        <div className="bg-white border-4 border-ink rounded-card shadow-brutal-lg p-5">
          {/* Input row */}
          <div className="flex items-center gap-3 mb-3">
            <Search size={20} className="text-ink/40 flex-shrink-0" strokeWidth={2.5} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search a city..."
              className="flex-1 text-lg font-body font-medium text-ink bg-transparent outline-none placeholder:text-ink/30"
              autoComplete="off"
              aria-label="City name"
            />
            {loading && <Loader2 size={18} className="animate-spin text-lavender flex-shrink-0" />}
            <button
              onClick={onClose}
              className="neo-btn neo-btn-coral p-1.5"
              aria-label="Close search"
            >
              <X size={16} strokeWidth={3} />
            </button>
          </div>

          {/* Divider */}
          <div className="h-[3px] bg-ink/10 rounded-full mb-3" />

          {/* Results */}
          {results.length > 0 && (
            <ul className="space-y-1 max-h-[280px] overflow-y-auto" role="listbox">
              {results.map((city, i) => (
                <li key={city.id} role="option" aria-selected={i === activeIndex}>
                  <button
                    onClick={() => handleSelect(city)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-colors duration-100
                      ${i === activeIndex
                        ? 'bg-sun border-2 border-ink'
                        : 'hover:bg-cream border-2 border-transparent'
                      }`}
                  >
                    <MapPin size={16} className="text-coral flex-shrink-0" strokeWidth={2.5} />
                    <div className="min-w-0">
                      <span className="font-body font-semibold text-ink block truncate">
                        {city.name}
                      </span>
                      <span className="text-xs text-ink/50 font-body">
                        {[city.admin1, city.country].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Empty state */}
          {query.length >= 2 && !loading && results.length === 0 && !error && (
            <p className="text-center text-ink/40 font-body py-6 text-sm">
              No cities found for "{query}"
            </p>
          )}

          {/* Error */}
          {error && (
            <p className="text-center text-coral font-body py-4 text-sm font-medium">
              {error}
            </p>
          )}

          {/* Hint */}
          {query.length < 2 && results.length === 0 && (
            <p className="text-center text-ink/30 font-body py-6 text-sm">
              Type at least 2 characters to search
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
