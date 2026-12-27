import test from 'node:test';
import assert from 'node:assert/strict';
import { CITIES, findCity, haversineKm, greatCirclePath, routeSummary } from '../src/index.mjs';

test('catalogue contains 199 curated aviation hubs with valid coordinates', () => {
  assert.equal(CITIES.length, 199);
  for (const c of CITIES) {
    assert.ok(c.city.length > 0);
    assert.match(c.iata, /^[A-Z]{3}$/);
    assert.ok(c.latitude >= -90 && c.latitude <= 90);
    assert.ok(c.longitude >= -180 && c.longitude <= 180);
  }
});

test('findCity resolves by IATA code and city name', () => {
  assert.equal(findCity('NRT')?.city, 'Tokyo');
  assert.equal(findCity('ICN')?.city, 'Seoul');
  assert.equal(findCity('New York')?.iata, 'JFK');
  assert.equal(findCity("Xi'an")?.iata, 'XIY');
});

test('great-circle distances match real spherical distances', () => {
  const nyc = findCity('JFK');
  const sha = findCity('PVG');
  const km = Math.round(haversineKm(nyc, sha));
  assert.ok(km > 11750 && km < 11950, `Expected ~11859 km, got ${km}`);
});

test('multi-leg routeSummary computes 3-stop Tokyo -> Dubai -> Paris route', () => {
  const summary = routeSummary(['Tokyo', 'DXB', 'Paris']);
  assert.equal(summary.legs.length, 2);
  assert.equal(summary.legs[0].from, 'NRT');
  assert.equal(summary.legs[1].to, 'CDG');
  assert.ok(summary.totalKm > 12500 && summary.totalKm < 13800);
  const arc = greatCirclePath(summary.stops[0], summary.stops[1], 16);
  assert.equal(arc.length, 17);
});
