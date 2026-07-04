import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAirQuality } from '../utils/api';
import { REFRESH_INTERVAL } from '../utils/constants';

export default function useAirQuality(latitude, longitude) {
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
      const result = await fetchAirQuality(latitude, longitude);
      setData(result);
      setLastUpdated(new Date());
      lastFetchRef.current = Date.now();
    } catch (err) {
      setError(err.message || 'Failed to fetch air quality data');
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    load(true);

    intervalRef.current = setInterval(() => load(false), REFRESH_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [load]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const elapsed = Date.now() - lastFetchRef.current;
        if (elapsed > REFRESH_INTERVAL) load(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [load]);

  return { data, loading, error, lastUpdated, refresh: () => load(true) };
}
