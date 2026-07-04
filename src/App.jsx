import React, { useState, useEffect, useCallback, useMemo, useLayoutEffect, useRef, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import Header from './components/Header';
import SearchAutocomplete from './components/SearchAutocomplete';
import CurrentWeatherHero from './components/CurrentWeatherHero';
import HourlyScrollStrip from './components/HourlyScrollStrip';
import DailyScrollStrip from './components/DailyScrollStrip';
import DetailCard from './components/DetailCard';
import SkeletonLoader from './components/SkeletonLoader';
import Footer from './components/Footer';
import WeatherBackgroundLayer from './components/WeatherBackgroundLayer';
import AlertBanner from './components/AlertBanner';
import useWeather from './hooks/useWeather';
import useAirQuality from './hooks/useAirQuality';
import useGeolocation from './hooks/useGeolocation';
import useCitySearch from './hooks/useCitySearch';
import useLocalStorage from './hooks/useLocalStorage';
import { getCondition } from './utils/weatherCodes';
import { getWeatherAlert } from './utils/alerts';
import { formatTemp, formatWind, formatWindUnit, windDirection } from './utils/formatters';
import {
  Droplets, Wind, Eye, Gauge, CloudRain, Thermometer,
  WifiOff, AlertTriangle, RefreshCw,
} from 'lucide-react';

const AQICard = lazy(() => import('./components/AQICard'));
const PrecipChart = lazy(() => import('./components/PrecipChart'));
const SunArcCard = lazy(() => import('./components/SunArcCard'));

const NIGHT_CYCLE = ['auto', 'dark', 'light'];

function computeAutoNight(daily) {
  if (!daily?.sunrise?.[0] || !daily?.sunset?.[0]) return false;
  const now = new Date();
  const sunrise = new Date(daily.sunrise[0]);
  const sunset = new Date(daily.sunset[0]);
  return now >= sunset || now < sunrise;
}

export default function App() {
  const [tempUnit, setTempUnit] = useLocalStorage('weathr-temp', 'C');
  const [windUnitPref, setWindUnitPref] = useLocalStorage('weathr-wind', 'kmh');
  const [nightModePref, setNightModePref] = useLocalStorage('weathr-night', 'auto');
  const [searchOpen, setSearchOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [activeCondition, setActiveCondition] = useState('clear');

  const geo = useGeolocation();
  const citySearch = useCitySearch();

  useEffect(() => {
    geo.request();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lat = geo.location?.latitude;
  const lon = geo.location?.longitude;
  const { data, loading, error, lastUpdated, refresh } = useWeather(lat, lon);
  const aqi = useAirQuality(lat, lon);

  useEffect(() => {
    if (data?.current?.weather_code != null) {
      setActiveCondition(getCondition(data.current.weather_code));
    }
  }, [data?.current?.weather_code]);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const autoNight = useMemo(() => computeAutoNight(data?.daily), [data?.daily]);
  const isNightMode = nightModePref === 'dark'
    ? true
    : nightModePref === 'light'
      ? false
      : autoNight;

  const isDay = isNightMode ? false : data?.current?.is_day === 1;

  const alert = useMemo(
    () => (data ? getWeatherAlert(data.current, data.daily) : null),
    [data],
  );

  const handleCitySelect = useCallback((city) => {
    geo.setManualLocation({
      latitude: city.latitude,
      longitude: city.longitude,
      name: city.name,
      country: city.country,
      admin1: city.admin1,
    });
  }, [geo]);

  const toggleTemp = useCallback(() => {
    setTempUnit((u) => (u === 'C' ? 'F' : 'C'));
  }, [setTempUnit]);

  const toggleWind = useCallback(() => {
    setWindUnitPref((u) => (u === 'kmh' ? 'mph' : 'kmh'));
  }, [setWindUnitPref]);

  const toggleNightMode = useCallback(() => {
    setNightModePref((prev) => {
      const idx = NIGHT_CYCLE.indexOf(prev);
      return NIGHT_CYCLE[(idx + 1) % NIGHT_CYCLE.length];
    });
  }, [setNightModePref]);

  const handleActiveCondition = useCallback((condition) => {
    setActiveCondition(condition);
  }, []);

  const cityName = geo.location?.name || data?.timezone?.split('/').pop()?.replace(/_/g, ' ') || '';
  const country = geo.location?.country || '';

  useEffect(() => {
    document.documentElement.classList.toggle('night-mode', isNightMode);
    return () => document.documentElement.classList.remove('night-mode');
  }, [isNightMode]);

  // GSAP entry animations
  const heroRef = useRef(null);
  const detailsRef = useRef(null);
  const v2Ref = useRef(null);
  const dailyRef = useRef(null);

  useLayoutEffect(() => {
    if (!data) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero entrance
      if (heroRef.current) {
        gsap.from(heroRef.current, {
          y: 40,
          opacity: 0,
          scale: 0.97,
          duration: 0.7,
          ease: 'power3.out',
        });
      }

      // Detail cards stagger
      if (detailsRef.current) {
        gsap.from(detailsRef.current.querySelectorAll('article'), {
          y: 30,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: detailsRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      // v2 row
      if (v2Ref.current) {
        gsap.from(v2Ref.current.children, {
          y: 25,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: v2Ref.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      // Daily strip
      if (dailyRef.current) {
        gsap.from(dailyRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: dailyRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [data]);

  return (
    <div className="min-h-screen flex flex-col relative transition-colors duration-500">
      <WeatherBackgroundLayer activeCondition={activeCondition} isDay={isDay} />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        cityName={cityName}
        country={country}
        tempUnit={tempUnit}
        windUnit={windUnitPref}
        nightMode={nightModePref}
        onToggleTemp={toggleTemp}
        onToggleWind={toggleWind}
        onToggleNightMode={toggleNightMode}
        onSearchOpen={() => setSearchOpen(true)}
        onLocate={() => geo.request()}
      />

      <SearchAutocomplete
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={handleCitySelect}
        citySearch={citySearch}
      />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {!isOnline && (
          <div className="neo-card bg-coral text-white flex items-center gap-3 py-3" role="status">
            <WifiOff size={20} strokeWidth={2.5} aria-hidden="true" />
            <span className="font-body font-semibold text-sm">
              You're offline. Showing last available data.
            </span>
          </div>
        )}

        {error && !loading && (
          <div className="neo-card bg-coral/10 border-coral flex items-center justify-between gap-4 py-4" role="alert">
            <div className="flex items-center gap-3">
              <AlertTriangle size={22} className="text-coral flex-shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <div>
                <p className="font-body font-semibold text-ink text-sm">{error}</p>
                <p className="font-body text-ink/50 text-xs mt-0.5">Check connection and try again</p>
              </div>
            </div>
            <button onClick={refresh} className="neo-btn neo-btn-coral text-xs">
              <RefreshCw size={14} strokeWidth={2.5} aria-hidden="true" />
              Retry
            </button>
          </div>
        )}

        {loading && !data && (
          <>
            <SkeletonLoader variant="hero" />
            <div className="flex gap-3 overflow-hidden">
              <SkeletonLoader variant="strip-item" count={8} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <SkeletonLoader variant="card" count={4} />
            </div>
            <div className="flex gap-3 overflow-hidden">
              <SkeletonLoader variant="strip-item" count={7} />
            </div>
          </>
        )}

        {data && (
          <>
            <AlertBanner alert={alert} />

            <div ref={heroRef}>
            <CurrentWeatherHero
              current={data.current}
              daily={data.daily}
              cityName={cityName}
              country={country}
              tempUnit={tempUnit}
              windUnit={windUnitPref}
              lastUpdated={lastUpdated}
            />
            </div>

            <a
              href="#details-section"
              className="hidden sm:inline-block text-xs font-body font-semibold text-ink/50 hover:text-ink underline underline-offset-2 mb-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender rounded-sm"
            >
              Skip forecast scroll
            </a>

            <HourlyScrollStrip
              hourly={data.hourly}
              tempUnit={tempUnit}
              onActiveCondition={handleActiveCondition}
            />

            <section id="details-section" aria-label="Weather details" ref={detailsRef}>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-3 px-1">
                Details
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                <DetailCard
                  title="HUMIDITY"
                  value={data.current?.relative_humidity_2m ?? '--'}
                  unit="%"
                  icon={Droplets}
                  bgColor="mint"
                />
                <DetailCard
                  title="WIND"
                  value={`${formatWind(data.current?.wind_speed_10m, windUnitPref)} ${windDirection(data.current?.wind_direction_10m)}`}
                  unit={formatWindUnit(windUnitPref)}
                  icon={Wind}
                  bgColor="sun"
                />
                <DetailCard
                  title="CLOUD COVER"
                  value={data.current?.cloud_cover ?? '--'}
                  unit="%"
                  icon={Eye}
                  bgColor="cream"
                />
                {data.daily?.uv_index_max?.[0] != null && (
                  <DetailCard
                    title="UV INDEX"
                    value={data.daily.uv_index_max[0]}
                    unit={getUVLabel(data.daily.uv_index_max[0])}
                    icon={Eye}
                    bgColor="coral"
                  />
                )}
                <DetailCard
                  title="FEELS LIKE"
                  value={formatTemp(data.current?.apparent_temperature, tempUnit)}
                  unit=""
                  icon={Thermometer}
                  bgColor="sun"
                />
                {data.current?.precipitation != null && (
                  <DetailCard
                    title="PRECIP"
                    value={data.current.precipitation}
                    unit="mm"
                    icon={CloudRain}
                    bgColor="mint"
                  />
                )}
                <DetailCard
                  title="SURF PRESSURE"
                  value={data.current?.surface_pressure != null ? Math.round(data.current.surface_pressure) : '--'}
                  unit="hPa"
                  icon={Gauge}
                  bgColor="white"
                />
                <DetailCard
                  title="VISIBILITY"
                  value={data.current?.visibility != null ? Math.round(data.current.visibility) : '--'}
                  unit="m"
                  icon={Eye}
                  bgColor="cream"
                />
              </div>
            </section>

            {/* v2 row: AQI + Sun arc + Precip chart */}
            <div ref={v2Ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <Suspense fallback={<SkeletonLoader variant="card" />}>
                <AQICard data={aqi.data} loading={aqi.loading} error={aqi.error} />
              </Suspense>
              <Suspense fallback={<SkeletonLoader variant="card" />}>
                <SunArcCard
                  sunrise={data.daily?.sunrise?.[0]}
                  sunset={data.daily?.sunset?.[0]}
                />
              </Suspense>
              <Suspense fallback={<SkeletonLoader variant="card" className="md:col-span-2 lg:col-span-1" />}>
                <PrecipChart hourly={data.hourly} />
              </Suspense>
            </div>

            <div ref={dailyRef}>
              <DailyScrollStrip
                daily={data.daily}
                tempUnit={tempUnit}
              />
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

function getUVLabel(uv) {
  if (uv == null) return '';
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}
