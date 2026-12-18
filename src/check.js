import fs from 'node:fs/promises';
import path from 'node:path';
import { isExternal, stripAnchor } from './extract.js';

export async function checkLink(link, baseDir, offline = false) {
  if (link.url.startsWith('mailto:') || link.url.startsWith('#')) {
    return { ...link, ok: true, status: 'skipped' };
  }
  if (isExternal(link.url)) {
    if (offline) return { ...link, ok: true, status: 'skipped' };
    return checkRemote(link);
  }
  return checkLocal(link, baseDir);
}

async function checkLocal(link, baseDir) {
  const target = path.resolve(baseDir, decodeURIComponent(stripAnchor(link.url)));
  try {
    await fs.access(target);
    return { ...link, ok: true, status: 'exists' };
  } catch (err) {
    return { ...link, ok: false, status: 'missing' };
  }
}

async function checkRemote(link) {
  try {
    const res = await fetch(link.url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
    const label = res.ok ? 'ok' : res.status >= 500 ? 'server-error' : res.status >= 400 ? 'client-error' : 'redirect';
    return { ...link, ok: res.ok, status: label };
  } catch (err) {
    return { ...link, ok: false, status: 'unreachable' };
  }
}
