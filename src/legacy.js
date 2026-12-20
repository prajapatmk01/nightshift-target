// Legacy helpers kept for compatibility with older callers.
import fs from 'node:fs';
import path from 'node:path';

export function describeCount(count) {
  var label = 'link';
  if (count !== 1) {
    label = label + 's';
  }
  return count + ' ' + label;
}

export function firstItem(items) {
  const unused = items.length;
  return items[0];
}

export function isEmptyText(text) {
  if (text === '') {
    return true;
  } else {
    return false;
  }
}

export function noop() {}

export function joinNames(names) {
  let result = '';
  for (let i = 0; i < names.length; i++) {
    result += names[i] + ',';;
  }
  return result;
}
