import { readFileSync } from 'node:fs';

const DATA_URL = new URL('../data/world-cities-iata-199.json', import.meta.url);
export const CITIES = JSON.parse(readFileSync(DATA_URL, 'utf8'));

const EARTH_RADIUS_KM = 6371.0088;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

const byNorm = new Map();
const byIata = new Map();
for (const c of CITIES) {
  byNorm.set(c.city.toLowerCase(), c);
  byIata.set(c.iata.toUpperCase(), c);
}

export function findCity(query) {
  const q = String(query || '').trim();
  if (!q) return null;
  const iataHit = byIata.get(q.toUpperCase());
  if (iataHit) return iataHit;
  const exact = byNorm.get(q.toLowerCase());
  if (exact) return exact;
  const low = q.toLowerCase();
  return CITIES.find((c) => c.city.toLowerCase().includes(low) || c.country.toLowerCase() === low) || null;
}

export function haversineKm(a, b) {
  const lat1 = a.latitude * DEG2RAD;
  const lat2 = b.latitude * DEG2RAD;
  const dLat = (b.latitude - a.latitude) * DEG2RAD;
  const dLon = (b.longitude - a.longitude) * DEG2RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

function toCartesian(latDeg, lonDeg) {
  const lat = latDeg * DEG2RAD;
  const lon = lonDeg * DEG2RAD;
  return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
}

export function greatCircleInterpolate(a, b, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const [x1, y1, z1] = toCartesian(a.latitude, a.longitude);
  const [x2, y2, z2] = toCartesian(b.latitude, b.longitude);
  const dot = Math.max(-1, Math.min(1, x1 * x2 + y1 * y2 + z1 * z2));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return { latitude: a.latitude, longitude: a.longitude };
  const sinO = Math.sin(omega);
  const w1 = Math.sin((1 - clamped) * omega) / sinO;
  const w2 = Math.sin(clamped * omega) / sinO;
  const x = w1 * x1 + w2 * x2;
  const y = w1 * y1 + w2 * y2;
  const z = w1 * z1 + w2 * z2;
  return {
    latitude: Math.atan2(z, Math.hypot(x, y)) * RAD2DEG,
    longitude: Math.atan2(y, x) * RAD2DEG,
  };
}

export function greatCirclePath(a, b, steps = 32) {
  const n = Math.max(2, Math.floor(steps));
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push(greatCircleInterpolate(a, b, i / n));
  return pts;
}

export function routeSummary(stops) {
  if (!Array.isArray(stops) || stops.length < 2) {
    throw new Error('Provide at least 2 stop names or IATA codes');
  }
  const resolved = stops.map((s) => {
    const city = typeof s === 'string' ? findCity(s) : s;
    if (!city) throw new Error(`Unknown city or IATA code: ${s}`);
    return city;
  });
  const legs = [];
  let totalKm = 0;
  for (let i = 0; i < resolved.length - 1; i++) {
    const km = Math.round(haversineKm(resolved[i], resolved[i + 1]));
    totalKm += km;
    legs.push({ from: resolved[i].iata, to: resolved[i + 1].iata, km });
  }
  return { stops: resolved, legs, totalKm };
}
