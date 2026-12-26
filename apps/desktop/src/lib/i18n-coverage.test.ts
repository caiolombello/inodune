import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { language, t } from './i18n.svelte';

const root = join(import.meta.dirname, '..');

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sources(path);
    return /\.(svelte|ts)$/.test(entry.name) &&
      !/(\.test\.ts|i18n\.svelte\.ts|backend-en\.ts|demo-data\.ts)$/.test(
        entry.name,
      )
      ? [path]
      : [];
  });
}

/** String literals inside every `fn(…)` call, including ternary branches. */
function literals(source: string, fn: string): string[] {
  const found: string[] = [];
  for (const call of source.matchAll(new RegExp(`(?<![\\w.])${fn}\\(`, 'g'))) {
    let depth = 1;
    let at = call.index + call[0].length;
    while (depth > 0 && at < source.length) {
      const char = source[at];
      if (char === "'" || char === '"' || char === '`') {
        let end = at + 1;
        while (end < source.length && source[end] !== char)
          end += source[end] === '\\' ? 2 : 1;
        // Values being compared are identifiers, not interface text.
        const compared = /[=!]==?\s*$/.test(source.slice(at - 6, at));
        if (char !== '`' && !compared) found.push(source.slice(at + 1, end));
        at = end;
      } else if (char === '(') depth += 1;
      else if (char === ')') depth -= 1;
      at += 1;
    }
  }
  return found;
}

// Spelled the same in both languages.
const same = new Set(['Inodune', 'item', 'Status', 'Volume', '100% local']);
// Values computed inside the call, such as sizes and result codes.
const notText =
  /^(?:[^a-zA-Z]*|[\d.,]+ [KMGT]iB|GiB|[a-z]+_[a-z]+|failed|cancelled)$/;

describe('interface text coverage', () => {
  afterEach(() => (language.value = 'pt-BR'));

  it('has an English text for every literal shown through t() and countLabel()', () => {
    language.value = 'en-US';
    const missing = new Set<string>();
    for (const file of sources(root)) {
      const source = readFileSync(file, 'utf8');
      for (const text of [
        ...literals(source, 't'),
        ...literals(source, 'countLabel'),
      ])
        if (!notText.test(text) && !same.has(text) && t(text) === text)
          missing.add(text);
    }
    expect([...missing]).toEqual([]);
  });
});
