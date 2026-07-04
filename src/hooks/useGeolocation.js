import { useState, useCallback } from 'react';
import { DEFAULT_LOCATION } from '../utils/constants';

export default function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | requesting | granted | denied | unavailable
  const [error, setError] = useState(null);

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('unavailable');
      setError('Geolocation not supported');
      setLocation(DEFAULT_LOCATION);
      return;
    }

    setStatus('requesting');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          name: null, // will be resolved via reverse geocoding or search
          country: null,
          admin1: null,
        });
        setStatus('granted');
      },
      (err) => {
        setStatus('denied');
        setError(err.message);
        setLocation(DEFAULT_LOCATION);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  const setManualLocation = useCallback((loc) => {
    setLocation(loc);
    setStatus('granted');
    setError(null);
  }, []);

  return { location, status, error, request, setManualLocation };
}
