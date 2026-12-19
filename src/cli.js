#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { extractLinks } from './extract.js';
import { walkMarkdown } from './walk.js';
import { checkLink } from './check.js';
import { formatText, formatMarkdown, summarize } from './report.js';

export function parseArgs(argv) {
  const opts = { dir: '.', format: 'text', offline: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--offline') opts.offline = true;
    else if (a === '--format') opts.format = argv[++i];
    else opts.dir = a;
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const files = await walkMarkdown(opts.dir);
  const byFile = {};
  for (const file of files) {
    const text = await fs.readFile(file, 'utf8');
    const links = extractLinks(text);
    byFile[file] = [];
    for (const link of links) {
      byFile[file].push(await checkLink(link, path.dirname(file), opts.offline));
    }
  }
  const report = opts.format === 'markdown' ? formatMarkdown(byFile) : formatText(byFile);
  console.log(report);
  const s = summarize(Object.values(byFile).flat());
  process.exit(s.broken > 0 ? 1 : 0);
}

if (import.meta.url === new URL(process.argv[1], 'file://').href || process.argv[1]?.endsWith('cli.js')) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
