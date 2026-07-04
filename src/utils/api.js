import { API_BASE, AQI_BASE, GEO_BASE, WEATHER_PARAMS, AQI_PARAMS, FETCH_TIMEOUT } from './constants';

async function fetchWithTimeout(url, timeout = FETCH_TIMEOUT) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
    return await res.json();
  } catch (err) {
    clearTimeout(id);
    if (err.name === 'AbortError') throw new Error('Request timed out');
    throw err;
  }
}

export async function fetchWeather(lat, lon) {
  const url =
    `${API_BASE}?latitude=${lat}&longitude=${lon}` +
    `&current=${WEATHER_PARAMS.current}` +
    `&hourly=${WEATHER_PARAMS.hourly}` +
    `&daily=${WEATHER_PARAMS.daily}` +
    `&timezone=auto`;

  return fetchWithTimeout(url);
}

export async function fetchAirQuality(lat, lon) {
  const url =
    `${AQI_BASE}?latitude=${lat}&longitude=${lon}` +
    `&current=${AQI_PARAMS}` +
    `&timezone=auto`;

  return fetchWithTimeout(url);
}

export async function searchCities(query) {
  if (!query || query.length < 2) return [];
  const url = `${GEO_BASE}?name=${encodeURIComponent(query)}&count=5&language=en`;
  const data = await fetchWithTimeout(url);
  return (data.results || []).map(r => ({
    id: r.id,
    name: r.name,
    country: r.country,
    countryCode: r.country_code,
    admin1: r.admin1 || '',
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
    population: r.population,
  }));
}
