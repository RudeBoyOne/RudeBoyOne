import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Palette } from '../src/themes/types';
import { palettes } from '../src/themes';

const CSS_VAR_NAMES: Record<string, string> = {
  muted: 'muted',
  mutedForeground: 'muted-foreground',
  cardForeground: 'card-foreground',
  cardBorder: 'card-border',
  cardBorderHover: 'card-border-hover',
  primaryForeground: 'primary-foreground',
  accentForeground: 'accent-foreground',
  'soft gray': 'soft-gray',
  'dark gray': 'dark-gray',
};

function cssVar(key: string): string {
  return CSS_VAR_NAMES[key] ?? key;
}

function paletteBlock(palette: Palette): string {
  const lines = Object.entries(palette.colors).map(
    ([key, value]) => `  --${cssVar(key)}: ${value};`
  );
  lines.push(`  --shadow-card-glow: ${palette.shadowCardGlow};`);
  return lines.join('\n');
}

function buildThemeCss(): string {
  const dark = palettes.find((p) => p.name === 'dark')!;
  const light = palettes.find((p) => p.name === 'light')!;

  return [
    '/* GENERATED FILE - do not edit manually. Run `npm run gen:theme`. */',
    '/* Source of truth: src/themes/palettes/*.ts */',
    ':root {',
    paletteBlock(light),
    '}',
    '',
    '.dark {',
    paletteBlock(dark),
    '}',
    '',
  ].join('\n');
}

const currentDir = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(currentDir, '../src/styles/theme.css');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, buildThemeCss(), 'utf8');
console.log(`theme.css generated at ${outPath}`);