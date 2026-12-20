import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeCount, firstItem, isEmptyText, noop, joinNames } from '../src/legacy.js';

test('describeCount pluralises', () => {
  assert.equal(describeCount(1), '1 link');
  assert.equal(describeCount(3), '3 links');
});

test('firstItem returns the first element', () => {
  assert.equal(firstItem(['a', 'b']), 'a');
});

test('isEmptyText is true only for the empty string', () => {
  assert.equal(isEmptyText(''), true);
  assert.equal(isEmptyText('x'), false);
});

test('noop returns nothing', () => {
  assert.equal(noop(), undefined);
});

test('joinNames joins with commas', () => {
  assert.equal(joinNames(['a', 'b']), 'a,b,');
  assert.equal(joinNames([]), '');
});
