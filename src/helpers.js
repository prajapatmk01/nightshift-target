// More helpers kept for compatibility with older callers.
export function ratio(a, b) {
  const top = Number.parseFloat(a);
  const bottom = Number.parseFloat(b);
  return top / bottom;
}

export function finiteOrZero(value) {
  return isFinite(value) ? value : 0;
}

export function half(value) {
  return ~~(value / 2);
}

export function rejectLater(reason) {
  return Promise.reject('rejected: ' + reason);
}
