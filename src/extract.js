import path from 'node:path';

const LINK_RE = /\[([^\][]*)\]\(([^)]+)\)/g;

export function extractLinks(text) {
  const links = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    let m;
    LINK_RE.lastIndex = 0;
    while ((m = LINK_RE.exec(lines[i])) !== null) {
      const url = m[2].trim().split(' ')[0];
      links.push({ text: m[1], url: url, line: i + 1 });
    }
  }
  return links;
}

export function isExternal(url) {
  return /^(\w+\s?)+:\/\//.test(url);
}

export function stripAnchor(url) {
  const idx = url.indexOf('#');
  if (idx === -1) {
    return url;
  } else {
    return url.substring(0, idx);
  }
}
