/**
 * Writes every icon as a standalone file under `svg/`, for places React does
 * not reach (Figma, e-mail, print). The files are rendered from `dist`, so the
 * components stay the only source of the art.
 *
 *   node export-svg.mjs           regenerate `svg/`
 *   node export-svg.mjs --check   fail when `svg/` is out of date
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  BREED_NAMES,
  BreedIcon,
  breeds,
  GLYPH_NAMES,
  GlyphIcon,
} from './dist/index.js';

const OUT = join(import.meta.dirname, 'svg');
/** A standalone file has no brand stylesheet to read the accent from. */
const ACCENT = '#f2b5a6';

const files = new Map();

const add = (path, element) => {
  // One id prefix per file, so several can be inlined in the same page.
  const id = path.replace(/\.svg$/, '').replaceAll('/', '-');
  const svg = renderToStaticMarkup(element)
    .replace(/ (?:class|focusable|aria-hidden|data-icon)="[^"]*"/g, '')
    .replace(/var\(--ds-pet-icon-accent,.*?transparent\)\)/g, ACCENT)
    .replace(/pet-icon-\w*/g, id);
  if (svg.includes('var(')) throw new Error(`${path} depends on a stylesheet`);
  files.set(path, `${svg}\n`);
};

for (const breed of BREED_NAMES) {
  const { species, coats } = breeds[breed];
  for (const coat of Object.keys(coats)) {
    const base = `${species}s/${breed}/${coat}`;
    const icon = (props) => createElement(BreedIcon, { breed, coat, ...props });
    for (const variant of ['color', 'tone', 'line']) {
      add(`${base}-${variant}.svg`, icon({ variant, size: 96 }));
    }
    // A heavier outline, for 32px and below.
    add(`${base}-line-small.svg`, icon({ variant: 'line', size: 32 }));
  }
}
for (const name of GLYPH_NAMES) {
  for (const variant of ['line', 'duotone', 'solid']) {
    add(
      `glyphs/${variant}/${name}.svg`,
      createElement(GlyphIcon, { name, variant, size: 24 }),
    );
  }
}

if (process.argv.includes('--check')) {
  const onDisk = existsSync(OUT)
    ? readdirSync(OUT, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => relative(OUT, join(entry.parentPath, entry.name)))
    : [];
  const stale = [
    ...[...files]
      .filter(([path, svg]) => {
        const file = join(OUT, path);
        return !existsSync(file) || readFileSync(file, 'utf8') !== svg;
      })
      .map(([path]) => path),
    ...onDisk.filter((path) => !files.has(path)),
  ];
  if (stale.length > 0) {
    console.error(
      `svg/ is out of date (${stale.length} files, e.g. ${stale[0]}). Run \`nx run pet-icons:export-svg\`.`,
    );
    process.exit(1);
  }
  console.log(`svg/ matches the components (${files.size} files).`);
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [path, svg] of files) {
    const file = join(OUT, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, svg);
  }
  console.log(`Wrote ${files.size} files to svg/.`);
}
