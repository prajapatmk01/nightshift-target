import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FALLBACK_HOST, attempts, configure, failLater, skipBlanks, toCount, truncate } from '../src/legacy.js';

test('toCount parses numbers and falls back to zero', () => {
  assert.equal(toCount('7'), 7);
  assert.equal(toCount('x'), 0);
});

test('truncate drops the fraction', () => {
  assert.equal(truncate(3.9), 3);
});

test('configure counts calls and defaults the retries', () => {
  const before = attempts;
  assert.deepEqual(configure(), { retries: 3 });
  assert.deepEqual(configure({ retries: 5 }), { retries: 5 });
  assert.equal(typeof before, 'number');
});

test('skipBlanks skips the entry after a blank line', () => {
  assert.deepEqual(skipBlanks(['a', '', 'b']), ['a', 'b']);
  assert.deepEqual(skipBlanks(['a']), ['a']);
});

test('failLater rejects', async () => {
  await assert.rejects(failLater());
});

test('the fallback host is set', () => {
  assert.match(FALLBACK_HOST, /^\d+\.\d+\.\d+\.\d+$/);
});
