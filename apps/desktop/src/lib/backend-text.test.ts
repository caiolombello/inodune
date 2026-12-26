import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { backendEn } from './backend-en';
import { sentences } from './backend-text';
import { language, t } from './i18n.svelte';
import { carefulDetectors, pageCategories, pageCategory } from './model';
import { activityText, skipReasonLabel, tidyReason } from './present';

// The Rust sources are the list of texts: a new sentence there without an
// English entry fails here, with no copy to keep in sync by hand.
const repository = new URL('../../../../', import.meta.url);
const directories = [
  'crates/inodune-core/src/',
  'crates/inodune-clean/src/',
  'crates/inodune-apps/src/',
  'apps/desktop/src-tauri/src/',
];
const sources = directories.flatMap((directory) =>
  readdirSync(new URL(directory, repository))
    .filter((name) => name.endsWith('.rs') && name !== 'tests.rs')
    .map((name) => ({
      name: `${directory}${name}`,
      code: readFileSync(new URL(directory + name, repository), 'utf8')
        .split('#[cfg(test)]\nmod ')[0]
        .replace(/^\s*\/\/.*$/gm, ''),
    })),
);
const portuguese =
  /[áéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇ]|\b(?:o|os|de|do|da|dos|das|para|com|pasta|arquivo|item|itens|um|uma|em|se|foi|sem|apenas|excedeu|ausente|cache d[eo]|mudou|protegid[oa]s?)\b/;
const placeholder = /\{[^}]*\}/g;

function literals(code: string): string[] {
  return [...code.matchAll(/(?<!')"((?:[^"\\]|\\[\s\S])*)"/g)]
    .map((match) =>
      match[1]
        .replace(/\\\n\s*/g, '')
        .replace(/\\n/g, '\n')
        .replace(/\\"/g, '"'),
    )
    .filter(
      (text) =>
        text.trim().includes(' ') &&
        !text.startsWith('(os error') &&
        portuguese.test(text),
    );
}
/** Sentences of a literal, without the values glued before or after them. */
function parts(text: string): string[] {
  return text
    .split('\n')
    .flatMap(sentences)
    .map((part) =>
      part
        .trim()
        .replace(/^\{(?:reason|message|keep)?\}[:;]?\s+(?=[A-ZÁÉÍÓÚÂÊ{])/, '')
        .replace(/(?:\s*\{(?:nothing|check|suffix)\})+$/, '')
        .trim(),
    )
    .filter((part) => /[A-Za-z]{3}/.test(part.replace(placeholder, '')));
}

beforeEach(() => {
  language.value = 'en-US';
});
afterEach(() => {
  language.value = 'pt-BR';
});

describe('backend texts in English', () => {
  it('covers every Portuguese sentence in the Rust sources', () => {
    const all = sources.flatMap(({ name, code }) =>
      literals(code).flatMap((text) =>
        parts(text).map((part) => ({ name, part })),
      ),
    );
    expect(all.length).toBeGreaterThan(600);
    const missing = all
      .filter(({ part }) => !(part in backendEn) && t(part) === part)
      .map(({ name, part }) => `${name}: ${part}`);
    expect([...new Set(missing)]).toEqual([]);
  });

  it('covers every item title and category', () => {
    const names = sources.flatMap(({ code }) =>
      [
        ...code.matchAll(
          /(?:\btitle: ?|\bcategory: ?|(?="Cache ))"([^".]+(?:\.js)?)"/g,
        ),
      ].map((m) => m[1]),
    );
    // The registry passes title and category by position.
    const registry = sources.find(({ name }) => name.endsWith('detectors.rs'));
    names.push(
      ...[
        ...registry!.code.matchAll(
          /"[a-z-]+\.[a-z-]+",\s*"([^"]+)", (?:DEV|AI)/g,
        ),
        ...registry!.code.matchAll(/"[a-z-]+\.[a-z-]+",\s*"([^"]+)", SYSTEM/g),
      ].map((m) => m[1]),
    );
    expect(names).toContain('Crates baixadas pelo Cargo');
    expect(names).toContain('Cache do Firefox');
    expect(names.length).toBeGreaterThan(40);
    expect(
      [...new Set(names)].filter(
        (name) => t(name) === name && name !== 'Git Worktrees',
      ),
    ).toEqual([]);
  });

  it('shows every category on some page', () => {
    const categories = sources
      .filter(({ name }) => name.includes('inodune-core'))
      .flatMap(({ code }) =>
        [
          ...code.matchAll(
            /(?:\bcategory: ?|const (?:DEV|AI|SYSTEM): &str = )"([^"]+)"/g,
          ),
        ].map((m) => m[1]),
      );
    expect(categories).toContain('Lixeira');
    expect(
      [...new Set(categories)].filter(
        (category) =>
          !(pageCategories as readonly string[]).includes(
            pageCategory({ category }),
          ),
      ),
    ).toEqual([]);
  });

  it('keeps the same values in both languages', () => {
    for (const [source, english] of Object.entries(backendEn))
      expect(english.match(placeholder), source).toEqual(
        source.match(placeholder),
      );
  });

  it('translates sentences joined at run time', () => {
    expect(
      t(
        'target junto de Cargo.toml; pode conter binários finais e exige revisão. Nada a limpar: restam 12 itens protegidos, que ficam no lugar.',
      ),
    ).toBe(
      'target next to Cargo.toml; it may contain final binaries and needs review. Nothing to clean: 12 protected items are left and stay in place.',
    );
    expect(
      t(
        'Cobertura incompleta (credencial ou estado protegido, mais de 100.000 arquivos): protegido.',
      ),
    ).toBe(
      'Incomplete coverage (credential or protected state, more than 100,000 files): protected.',
    );
    expect(
      t(
        '3 itens protegidos (arquivos ou diretórios) fora da limpeza; somente o manifesto seguro vai para a Lixeira com revisão.',
      ),
    ).toBe(
      '3 protected items (files or folders) left out of the cleanup; only the safe manifest goes to the Trash after review.',
    );
    expect(
      t(tidyReason('Cobertura incompleta (cobertura incompleta): protegido.')),
    ).toBe('Incomplete coverage: protected.');
  });

  it('leaves paths and unknown text untouched', () => {
    for (const text of [
      '/home/u/Meus itens/a. B',
      'ENOENT: something. Else happened',
      'Frase nova do backend.',
    ])
      expect(t(text)).toBe(text);
  });

  it('shows the modification time as a date in both languages', () => {
    const raw = 'mtime Unix 1767355200 (metadado; não comprova desuso)';
    expect(activityText(raw)).toMatch(/^Modified on Jan 2, 2026 \(/);
    language.value = 'pt-BR';
    expect(activityText(raw)).toMatch(/^Modificado em 2 de jan\. de 2026 \(/);
    expect(activityText('Metadado; não comprova desuso.')).toBe(
      'Metadado; não comprova desuso.',
    );
  });
});

describe('agreement with the Rust registry', () => {
  const file = (name: string) =>
    sources.find((s) => s.name.endsWith(name))!.code;

  it('marks the same detectors as costly to recover', () => {
    const careful = [
      ...file('detectors.rs').matchAll(/id: "([^"]+)",\s*careful: true/g),
    ];
    expect(careful.map((match) => match[1])).toEqual(carefulDetectors);
  });

  it('explains every skip counter of the scanner', () => {
    const codes = [...file('scan.rs').matchAll(/count_skip\("([a-z_]+)"\)/g)];
    expect(codes.length).toBeGreaterThan(3);
    const unknown = skipReasonLabel('no such code');
    expect(
      codes
        .map((match) => match[1])
        .filter((code) => skipReasonLabel(code) === unknown),
    ).toEqual([]);
  });
});
