const WEATHER_CODES = {
  0:  { label: 'Clear sky',            condition: 'clear',   dayLabel: 'Sunny',         nightLabel: 'Clear' },
  1:  { label: 'Mainly clear',         condition: 'clear',   dayLabel: 'Mostly Sunny',  nightLabel: 'Mostly Clear' },
  2:  { label: 'Partly cloudy',        condition: 'clouds',  dayLabel: 'Partly Cloudy', nightLabel: 'Partly Cloudy' },
  3:  { label: 'Overcast',             condition: 'clouds',  dayLabel: 'Overcast',      nightLabel: 'Overcast' },
  45: { label: 'Fog',                  condition: 'fog',     dayLabel: 'Foggy',         nightLabel: 'Foggy' },
  48: { label: 'Rime fog',             condition: 'fog',     dayLabel: 'Freezing Fog',  nightLabel: 'Freezing Fog' },
  51: { label: 'Light drizzle',        condition: 'drizzle', dayLabel: 'Light Drizzle', nightLabel: 'Light Drizzle' },
  53: { label: 'Moderate drizzle',     condition: 'drizzle', dayLabel: 'Drizzle',       nightLabel: 'Drizzle' },
  55: { label: 'Dense drizzle',        condition: 'drizzle', dayLabel: 'Heavy Drizzle', nightLabel: 'Heavy Drizzle' },
  56: { label: 'Light freezing drizzle', condition: 'drizzle', dayLabel: 'Freezing Drizzle', nightLabel: 'Freezing Drizzle' },
  57: { label: 'Dense freezing drizzle', condition: 'drizzle', dayLabel: 'Freezing Drizzle', nightLabel: 'Freezing Drizzle' },
  61: { label: 'Slight rain',          condition: 'rain',    dayLabel: 'Light Rain',    nightLabel: 'Light Rain' },
  63: { label: 'Moderate rain',        condition: 'rain',    dayLabel: 'Rain',          nightLabel: 'Rain' },
  65: { label: 'Heavy rain',           condition: 'rain',    dayLabel: 'Heavy Rain',    nightLabel: 'Heavy Rain' },
  66: { label: 'Light freezing rain',  condition: 'rain',    dayLabel: 'Freezing Rain', nightLabel: 'Freezing Rain' },
  67: { label: 'Heavy freezing rain',  condition: 'rain',    dayLabel: 'Freezing Rain', nightLabel: 'Freezing Rain' },
  71: { label: 'Slight snow',          condition: 'snow',    dayLabel: 'Light Snow',    nightLabel: 'Light Snow' },
  73: { label: 'Moderate snow',        condition: 'snow',    dayLabel: 'Snow',          nightLabel: 'Snow' },
  75: { label: 'Heavy snow',           condition: 'snow',    dayLabel: 'Heavy Snow',    nightLabel: 'Heavy Snow' },
  77: { label: 'Snow grains',          condition: 'snow',    dayLabel: 'Snow Grains',   nightLabel: 'Snow Grains' },
  80: { label: 'Slight rain showers',  condition: 'rain',    dayLabel: 'Light Showers', nightLabel: 'Light Showers' },
  81: { label: 'Moderate rain showers', condition: 'rain',   dayLabel: 'Showers',       nightLabel: 'Showers' },
  82: { label: 'Violent rain showers', condition: 'rain',    dayLabel: 'Heavy Showers', nightLabel: 'Heavy Showers' },
  85: { label: 'Slight snow showers',  condition: 'snow',    dayLabel: 'Light Snow Showers', nightLabel: 'Light Snow Showers' },
  86: { label: 'Heavy snow showers',   condition: 'snow',    dayLabel: 'Snow Showers',  nightLabel: 'Snow Showers' },
  95: { label: 'Thunderstorm',         condition: 'thunder', dayLabel: 'Thunderstorm',  nightLabel: 'Thunderstorm' },
  96: { label: 'Thunderstorm with hail', condition: 'thunder', dayLabel: 'Hail Storm',  nightLabel: 'Hail Storm' },
  99: { label: 'Thunderstorm with heavy hail', condition: 'thunder', dayLabel: 'Severe Hail Storm', nightLabel: 'Severe Hail Storm' },
};

export function getWeatherInfo(code, isDay = true) {
  const info = WEATHER_CODES[code] || WEATHER_CODES[0];
  return {
    ...info,
    displayLabel: isDay ? info.dayLabel : info.nightLabel,
  };
}

export function getCondition(code) {
  return (WEATHER_CODES[code] || WEATHER_CODES[0]).condition;
}

export default WEATHER_CODES;
