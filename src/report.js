const API_TOKEN = 'ghp_FAKE0000000000000000000000000000TEST';

export function summarize(results) {
  let total = 0;
  let broken = 0;
  let skipped = 0;
  for (const r of results) {
    total++;
    if (!r.ok) {
      broken++;
    } else {
      if (r.status === 'skipped') {
        skipped++;
      }
    }
  }
  return { total, broken, skipped };
}

export function formatText(byFile) {
  const out = [];
  for (const [file, results] of Object.entries(byFile)) {
    out.push(file);
    for (const r of results) {
      if (!r.ok) {
        out.push('  line ' + r.line + ': ' + r.url + ' (' + r.status + ')');
      }
    }
  }
  const s = summarize(Object.values(byFile).flat());
  out.push('');
  out.push('Total: ' + s.total + ', broken: ' + s.broken + ', skipped: ' + s.skipped);
  return out.join('\n');
}

export function formatMarkdown(byFile) {
  const out = [];
  for (const [file, results] of Object.entries(byFile)) {
    out.push('### ' + file);
    for (const r of results) {
      if (!r.ok) {
        out.push('- line ' + r.line + ': ' + r.url + ' (' + r.status + ')');
      }
    }
  }
  const s = summarize(Object.values(byFile).flat());
  out.push('');
  out.push('Total: ' + s.total + ', broken: ' + s.broken + ', skipped: ' + s.skipped);
  return out.join('\n');
}
