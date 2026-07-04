export const API_BASE = 'https://api.open-meteo.com/v1/forecast';
export const AQI_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';
export const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

export const WEATHER_PARAMS = {
  current: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'weather_code',
    'wind_speed_10m',
    'wind_direction_10m',
    'is_day',
    'precipitation',
    'cloud_cover',
    'pressure_msl',
    'surface_pressure',
    'visibility',
  ].join(','),
  hourly: [
    'temperature_2m',
    'precipitation_probability',
    'weather_code',
    'is_day',
  ].join(','),
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'sunrise',
    'sunset',
    'uv_index_max',
    'precipitation_sum',
    'wind_speed_10m_max',
  ].join(','),
};

export const AQI_PARAMS = 'us_aqi,pm2_5,pm10,uv_index';

export const REFRESH_INTERVAL = 10 * 60 * 1000; // 10 minutes
export const SEARCH_DEBOUNCE = 300;
export const FETCH_TIMEOUT = 8000;

export const DEFAULT_LOCATION = {
  name: 'Mumbai',
  country: 'India',
  latitude: 19.0760,
  longitude: 72.8777,
  admin1: 'Maharashtra',
};
