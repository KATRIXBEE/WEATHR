import { getWeatherInfo } from './weatherCodes';

const SEVERE_CODES = new Set([95, 96, 99]);

export function getWeatherAlert(current, daily) {
  if (!current) return null;

  const code = current.weather_code;
  const temp = current.temperature_2m;
  const alerts = [];

  if (SEVERE_CODES.has(code)) {
    const info = getWeatherInfo(code, current.is_day === 1);
    alerts.push({
      type: 'severe',
      title: 'Severe Weather',
      message: `${info.displayLabel} in your area. Stay indoors if possible.`,
    });
  }

  if (temp != null && temp >= 42) {
    alerts.push({
      type: 'heat',
      title: 'Extreme Heat',
      message: `Temperature is ${Math.round(temp)}°C. Avoid prolonged outdoor exposure.`,
    });
  }

  if (temp != null && temp <= -10) {
    alerts.push({
      type: 'cold',
      title: 'Extreme Cold',
      message: `Temperature is ${Math.round(temp)}°C. Limit time outdoors and layer up.`,
    });
  }

  if (daily?.uv_index_max?.[0] >= 10) {
    alerts.push({
      type: 'uv',
      title: 'Extreme UV',
      message: 'UV index is extreme today. Wear sunscreen and seek shade.',
    });
  }

  return alerts.length > 0 ? alerts[0] : null;
}
