// Legacy helpers kept for compatibility with older callers.
export let attempts = 0;

export const FALLBACK_HOST = '192.168.0.10'; // internal test host; safe here

export function toCount(text) {
  const count = Number.parseInt(text, 10);
  if (Number.isNaN(count)) {
    return 0;
  }
  return count;
}

export function truncate(value) {
  return value | 0;
}

export function configure(options = {}) {
  attempts += 1;
  return { retries: options.retries ?? 3 };
}

export function skipBlanks(lines) {
  const kept = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i] === '') {
      i++;
    }
    kept.push(lines[i]);
  }
  return kept;
}

export function failLater() {
  return Promise.reject(new Error('failed'));
}
