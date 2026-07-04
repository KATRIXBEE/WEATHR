import React, { useRef, useLayoutEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sun, Moon, Cloud, CloudRain, CloudDrizzle, CloudSnow, CloudLightning, CloudFog,
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTemp, formatTimeShort } from '../utils/formatters';

gsap.registerPlugin(ScrollTrigger);

const conditionIcons = {
  clear:   { day: Sun,            night: Moon },
  clouds:  { day: Cloud,          night: Cloud },
  rain:    { day: CloudRain,      night: CloudRain },
  drizzle: { day: CloudDrizzle,   night: CloudDrizzle },
  snow:    { day: CloudSnow,      night: CloudSnow },
  thunder: { day: CloudLightning, night: CloudLightning },
  fog:     { day: CloudFog,       night: CloudFog },
};

const conditionCardBg = {
  clear:   { day: 'bg-sun/20',     night: 'bg-ink/10' },
  clouds:  { day: 'bg-lavender/20', night: 'bg-lavender/10' },
  rain:    { day: 'bg-lavender/30', night: 'bg-lavender/15' },
  drizzle: { day: 'bg-mint/20',    night: 'bg-mint/10' },
  snow:    { day: 'bg-white',      night: 'bg-white/10' },
  thunder: { day: 'bg-coral/20',   night: 'bg-coral/10' },
  fog:     { day: 'bg-cream',      night: 'bg-cream/50' },
};

function useHourlyData(hourly) {
  return useMemo(() => {
    if (!hourly?.time) return { hours: [], start: 0 };

    const now = new Date();
    const currentHour = now.getHours();

    const startIndex = hourly.time.findIndex((t) => {
      const h = new Date(t);
      return h.getHours() === currentHour && h.getDate() === now.getDate();
    });

    const start = startIndex >= 0 ? startIndex : 0;
    const hours = hourly.time.slice(start, start + 24);

    return { hours, start };
  }, [hourly]);
}

export default function HourlyScrollStrip({ hourly, tempUnit, onActiveCondition }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const { hours, start } = useHourlyData(hourly);

  useLayoutEffect(() => {
    if (!hours.length || !sectionRef.current || !trackRef.current) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    
    // Use gsap.matchMedia for robust responsive scroll-jacking
    const mm = gsap.matchMedia();

    mm.add("(min-width: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollDistance = () => {
        return Math.round(track.scrollWidth - track.clientWidth);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const cardTriggers = gsap.utils.toArray('.hour-card', track).map((card) => {
        const condition = card.dataset.condition;
        return ScrollTrigger.create({
          trigger: card,
          containerAnimation: tween,
          start: 'left 60%',
          end: 'right 40%',
          onToggle: (self) => {
            if (self.isActive && onActiveCondition && condition) {
              onActiveCondition(condition);
            }
          },
        });
      });

      // Call refresh after DOM layout to avoid dead gaps
      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cardTriggers.forEach((t) => t.kill());
      };
    });

    return () => mm.revert();
  }, [hours, onActiveCondition]);

  if (!hours.length) return null;

  return (
    <section ref={sectionRef} aria-label="Hourly forecast" className="relative">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
          Next 24 Hours
        </h3>
        <a
          href="#details-section"
          className="text-xs font-body font-semibold text-ink/50 hover:text-ink underline underline-offset-2 sm:hidden"
        >
          Skip forecast
        </a>
      </div>

      <div
        ref={trackRef}
        className="flex gap-3 overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 neo-scroll sm:neo-scroll-none"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {hours.map((time, i) => {
          const idx = start + i;
          const weatherCode = hourly.weather_code?.[idx] ?? 0;
          const isDay = hourly.is_day?.[idx] ?? 1;
          const dayNight = isDay ? 'day' : 'night';
          const info = getWeatherInfo(weatherCode, isDay);
          const Icon = conditionIcons[info.condition]?.[dayNight] || Sun;
          const cardBg = conditionCardBg[info.condition]?.[dayNight] || 'bg-white';
          const temp = hourly.temperature_2m?.[idx];
          const precip = hourly.precipitation_probability?.[idx];
          const isNow = i === 0;

          return (
            <div
              key={time}
              className={`hour-card flex-shrink-0 w-24 border-3 border-ink rounded-card p-3 flex flex-col items-center gap-1.5 shadow-brutal-sm transition-transform duration-200 ${cardBg}`}
              style={{ scrollSnapAlign: 'center' }}
              data-condition={info.condition}
              data-index={idx}
              aria-label={`${isNow ? 'Now' : formatTimeShort(time)}, ${info.displayLabel}, ${formatTemp(temp, tempUnit)}`}
            >
              <span className={`text-xs font-display font-bold uppercase ${isNow ? 'text-coral' : 'text-ink/60'}`}>
                {isNow ? 'Now' : formatTimeShort(time)}
              </span>

              <Icon size={24} strokeWidth={2} className="text-ink" aria-hidden="true" />

              <span className="font-display text-lg font-bold text-ink leading-none">
                {formatTemp(temp, tempUnit)}
              </span>

              {precip != null && precip > 0 && (
                <span className="text-[10px] font-body font-semibold text-lavender">
                  {precip}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
