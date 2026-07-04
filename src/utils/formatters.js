export function formatTemp(celsius, unit = 'C') {
  if (celsius == null) return '--';
  if (unit === 'F') {
    return `${Math.round(celsius * 9 / 5 + 32)}°`;
  }
  return `${Math.round(celsius)}°`;
}

export function formatTempFull(celsius, unit = 'C') {
  if (celsius == null) return '--';
  if (unit === 'F') {
    return `${Math.round(celsius * 9 / 5 + 32)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function formatWind(kmh, unit = 'kmh') {
  if (kmh == null) return '--';
  if (unit === 'mph') {
    return `${Math.round(kmh * 0.621371)}`;
  }
  return `${Math.round(kmh)}`;
}

export function formatWindUnit(unit = 'kmh') {
  return unit === 'mph' ? 'mph' : 'km/h';
}

export function formatTime(isoString) {
  if (!isoString) return '--';
  const date = new Date(isoString);
  const hours = date.getHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h} ${ampm}`;
}

export function formatTimeShort(isoString) {
  if (!isoString) return '--';
  const date = new Date(isoString);
  const hours = date.getHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}${ampm}`;
}

export function formatDay(isoString) {
  if (!isoString) return '--';
  const date = new Date(isoString + 'T00:00:00');
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
}

export function formatDate(isoString) {
  if (!isoString) return '--';
  const date = new Date(isoString + 'T00:00:00');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

export function formatSunTime(isoString) {
  if (!isoString) return '--';
  const date = new Date(isoString);
  const h = date.getHours() % 12 || 12;
  const m = String(date.getMinutes()).padStart(2, '0');
  const ampm = date.getHours() >= 12 ? 'PM' : 'AM';
  return `${h}:${m} ${ampm}`;
}

export function windDirection(degrees) {
  if (degrees == null) return '--';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(degrees / 45) % 8];
}

export function isToday(isoString) {
  if (!isoString) return false;
  const date = new Date(isoString + 'T00:00:00');
  const today = new Date();
  return date.toDateString() === today.toDateString();
}
