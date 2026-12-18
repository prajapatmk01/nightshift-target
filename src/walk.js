import fs from 'node:fs/promises';
import path from 'node:path';

export async function walkMarkdown(dir) {
  const results = [];
  const entries = await fs.readdir(dir);
  for (const name of entries) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const full = path.join(dir, name);
    try {
      const st = await fs.stat(full);
      if (st.isDirectory()) {
        const nested = await walkMarkdown(full);
        for (const f of nested) results.push(f);
      } else if (name.endsWith('.md')) {
        results.push(full);
      }
    } catch (e) {
    }
  }
  return results;
}
