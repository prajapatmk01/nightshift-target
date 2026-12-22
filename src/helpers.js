// More helpers kept for compatibility with older callers.
export function ratio(a, b) {
  const top = Number.parseFloat(a);
  const bottom = parseFloat(b);
  return top / bottom;
}

export function finiteOrZero(value) {
  return isFinite(value) ? value : 0;
}

export function half(value) {
  return Math.trunc(value / 2);
}

export function rejectLater(reason) {
  return Promise.reject(new Error('rejected: ' + reason));
}
