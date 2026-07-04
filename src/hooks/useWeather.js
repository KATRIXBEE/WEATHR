import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeather } from '../utils/api';
import { REFRESH_INTERVAL } from '../utils/constants';

export default function useWeather(latitude, longitude) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const intervalRef = useRef(null);
  const lastFetchRef = useRef(0);

  const load = useCallback(async (showLoading = true) => {
    if (latitude == null || longitude == null) return;

    if (showLoading) setLoading(true);
    setError(null);

    try {
      const result = await fetchWeather(latitude, longitude);
      setData(result);
      setLastUpdated(new Date());
      lastFetchRef.current = Date.now();
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  // Initial fetch + interval
  useEffect(() => {
    load(true);

    intervalRef.current = setInterval(() => {
      load(false);
    }, REFRESH_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [load]);

  // Stale-while-revalidate on tab refocus
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const elapsed = Date.now() - lastFetchRef.current;
        if (elapsed > REFRESH_INTERVAL) {
          load(false);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [load]);

  return { data, loading, error, lastUpdated, refresh: () => load(true) };
}
