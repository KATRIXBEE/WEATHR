const CONDITIONS = {
  clear: {
    day:   { bg: '#FFF8ED', hue: 45,  sat: 90, light: 92, particle: 'sun' },
    night: { bg: '#1a1a2e', hue: 240, sat: 30, light: 15, particle: 'stars' },
  },
  clouds: {
    day:   { bg: '#e8e4f0', hue: 260, sat: 25, light: 85, particle: 'clouds' },
    night: { bg: '#1e1e30', hue: 250, sat: 25, light: 16, particle: 'clouds' },
  },
  rain: {
    day:   { bg: '#d0dff0', hue: 215, sat: 45, light: 82, particle: 'rain' },
    night: { bg: '#151525', hue: 230, sat: 35, light: 12, particle: 'rain' },
  },
  drizzle: {
    day:   { bg: '#dce8f0', hue: 205, sat: 35, light: 88, particle: 'drizzle' },
    night: { bg: '#181828', hue: 230, sat: 30, light: 13, particle: 'drizzle' },
  },
  snow: {
    day:   { bg: '#edf2f8', hue: 215, sat: 40, light: 94, particle: 'snow' },
    night: { bg: '#1c1c2e', hue: 240, sat: 20, light: 16, particle: 'snow' },
  },
  thunder: {
    day:   { bg: '#d5c8e8', hue: 270, sat: 40, light: 78, particle: 'thunder' },
    night: { bg: '#15101e', hue: 265, sat: 40, light: 10, particle: 'thunder' },
  },
  fog: {
    day:   { bg: '#e8e8e8', hue: 0,   sat: 0,  light: 88, particle: 'fog' },
    night: { bg: '#1e1e1e', hue: 0,   sat: 0,  light: 14, particle: 'fog' },
  },
};

export function getConditionColors(condition, isDay = true) {
  const c = CONDITIONS[condition] || CONDITIONS.clear;
  return isDay ? c.day : c.night;
}

export function getConditionBg(condition, isDay = true) {
  return getConditionColors(condition, isDay).bg;
}

export function interpolateHSL(from, to, progress) {
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const p = clamp(progress);
  const h = Math.round(from.hue + (to.hue - from.hue) * p);
  const s = Math.round(from.sat + (to.sat - from.sat) * p);
  const l = Math.round(from.light + (to.light - from.light) * p);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export default CONDITIONS;
