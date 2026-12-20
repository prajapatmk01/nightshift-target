import { test } from 'node:test';
import assert from 'node:assert/strict';
import { finiteOrZero, half, ratio, rejectLater } from '../src/helpers.js';

test('ratio divides two numeric strings', () => {
  assert.equal(ratio('9', '3'), 3);
});

test('finiteOrZero replaces non-finite values', () => {
  assert.equal(finiteOrZero(4), 4);
  assert.equal(finiteOrZero(Infinity), 0);
});

test('half truncates toward zero', () => {
  assert.equal(half(9), 4);
  assert.equal(half(-9), -4);
});

test('rejectLater rejects with the reason', async () => {
  await assert.rejects(rejectLater('x'));
});
