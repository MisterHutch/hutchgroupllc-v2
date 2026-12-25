import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { phases, scenarios } from '../assets/lead-sim.js';
const page = readFileSync('index.html', 'utf8');
const source = readFileSync('assets/lead-sim.js', 'utf8');

test('every trade button has a complete scenario', () => {
  const trades = [...page.matchAll(/data-sim-trade="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(trades, Object.keys(scenarios));
  for (const lead of Object.values(scenarios)) {
    assert.ok(lead.drafts.length >= 2);
    for (const key of ['from', 'channel', 'message', 'answer', 'booked', 'next']) assert.ok(lead[key]);
  }
});
test('no reply is sent until the visitor approves it', () => {
  const path = ['idle'];
  while (path.at(-1) !== 'booked') path.push(phases[path.at(-1)].next);
  assert.deepEqual(path, ['idle', 'inquiry', 'draft', 'sent', 'booked']);
  assert.equal(phases.draft.busy, false);
});
test('simulation is labeled and makes no network calls', () => {
  assert.ok(page.includes('Simulation with sample data'));
  assert.ok(page.includes('No messages are sent and no AI model is called.'));
  assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|sendBeacon|innerHTML/);
});
test('homepage calculator starts from the documented example', () => {
  const values = Object.fromEntries([...page.matchAll(/<input type="range"[^>]*name="([^"]+)"[^>]*value="([^"]+)"/g)].map(match => match.slice(1)));
  assert.deepEqual(values, { inquiries: '60', unfollowedPercent: '20', bookingPercent: '30', averageJobValue: '1500' });
  assert.ok(page.includes('not a forecast or a promise of recovered revenue'));
});
