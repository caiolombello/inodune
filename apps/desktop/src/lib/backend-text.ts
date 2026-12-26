import { backendEn } from './backend-en';

/**
 * The backend writes Portuguese and joins sentences at run time ("target junto
 * de Cargo.toml… Nada a limpar: restam 3 itens protegidos…"), so an exact
 * lookup never matches. This translates sentence by sentence and fills values
 * back in. A sentence with no entry stays in Portuguese: never dropped, never
 * guessed.
 */
const PLACEHOLDER = /\{\w*(?::\?)?\}/g;
const SENTENCE = /(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÀÂÊÔÃÕÇ{(])/;
/** Counters only match digits, so ordinary phrases are not taken for them. */
const COUNTERS = new Set(['{n}', '{count}', '{omitted_total}', '{code}']);

export function sentences(text: string): string[] {
  return text.split(SENTENCE);
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const templates = Object.entries(backendEn)
  .filter(([source]) => source.search(PLACEHOLDER) >= 0)
  .map(([source, english]) => {
    const values = source.match(PLACEHOLDER) ?? [];
    const pattern = source
      .split(PLACEHOLDER)
      .map(escape)
      .reduce((all, part, i) => {
        return `${all}${COUNTERS.has(values[i - 1]) ? '(-?[\\d.,]+)' : '(.+?)'}${part}`;
      });
    const literal = source.replace(PLACEHOLDER, '').length;
    return { pattern: new RegExp(`^${pattern}$`, 's'), english, literal };
  })
  // The most specific sentence wins over one that is mostly placeholder.
  .sort((a, b) => b.literal - a.literal);

type Lookup = (text: string) => string | undefined;

function sentence(text: string, known: Lookup, depth: number): string {
  const exact = known(text) ?? backendEn[text];
  if (exact !== undefined) return exact;
  if (depth > 2) return text;
  for (const { pattern, english } of templates) {
    const match = pattern.exec(text);
    if (!match) continue;
    let index = 0;
    return english.replace(PLACEHOLDER, () => {
      const value = match[(index += 1)] ?? '';
      const whole = translate(value, known, depth + 1);
      return whole !== value || !value.includes(', ')
        ? whole
        : value
            .split(', ')
            .map((part) => sentence(part, known, depth + 1))
            .join(', ');
    });
  }
  return text;
}

function translate(text: string, known: Lookup, depth: number): string {
  const whole = known(text) ?? backendEn[text];
  if (whole !== undefined) return whole;
  return sentences(text)
    .map((part) => sentence(part, known, depth))
    .join(' ');
}

const cache = new Map<string, string>();

export function backendText(text: string, known: Lookup): string {
  const cached = cache.get(text);
  if (cached !== undefined) return cached;
  const english = translate(text, known, 0);
  if (cache.size >= 2_000) cache.clear();
  cache.set(text, english);
  return english;
}
