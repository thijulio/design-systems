import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const dist = join(import.meta.dirname, 'dist');
const css = await readFile(join(dist, 'tokens.css'), 'utf-8');
const dts = await readFile(join(dist, 'tokens.d.ts'), 'utf-8');

// Base :root — light-first for now (no theme overlays).
assert.match(css, /:root \{/, 'missing :root block');
assert.match(css, /--ink: #183d3c;/, 'ink token altered');
assert.match(css, /--coral: #e56c50;/, 'coral token altered');
assert.match(css, /--radius-xl: 2\.3rem;/, 'radius-xl altered');
assert.match(
  css,
  /--text-display: clamp\(3rem, 5\.3vw, 5\.5rem\);/,
  'display size altered',
);
assert.doesNotMatch(css, /\[data-(?:mode|theme)=/, 'unexpected theme overlay');

// Semantic contract — every brand aliases its palette into --ds-* so
// @thijulio/primitives skins automatically. These names are the shared language.
assert.match(css, /--ds-surface: var\(--paper\);/, 'ds surface alias missing');
assert.match(css, /--ds-brand: var\(--ink\);/, 'ds brand alias missing');
assert.match(css, /--ds-accent: var\(--coral\);/, 'ds accent alias missing');
assert.match(
  css,
  /--ds-on-accent: var\(--ink-deep\);/,
  'ds on-accent alias missing/altered',
);
assert.match(
  css,
  /--ds-radius-control: var\(--radius-full\);/,
  'ds radius-control alias missing',
);
assert.match(
  css,
  /--ds-radius-field: var\(--radius-sm\);/,
  'ds radius-field alias missing',
);
assert.match(
  css,
  /--ds-font-display: var\(--font-display\);/,
  'ds font-display alias missing',
);
// Solid coral-deep (4.5:1 on paper); the translucent coral-ring was 1.7:1.
assert.match(css, /--ds-focus: var\(--coral-deep\);/, 'ds focus alias missing');
assert.match(css, /--ds-danger: var\(--danger\);/, 'ds danger alias missing');

// Typed objects (web JS/DTS drop-in path).
assert.match(dts, /export const Ink: string;/, 'ink declaration missing');
assert.match(
  dts,
  /export const DsSurface: string;/,
  'ds contract declaration missing',
);

// React Native (normalized) + Flutter artifacts exist.
const native = await readFile(join(dist, 'native/tokens.js'), 'utf-8');
assert.match(native, /export const tokens = \{/, 'native tokens missing');
assert.match(native, /"ink": "#183D3C"/, 'native ink missing');
// rem-based clamp() collapses to its min bound in px (2.75rem → 44, 3rem → 48).
assert.match(native, /"h1": 44\b/, 'native rem clamp not converted to px');
assert.match(native, /"display": 48\b/, 'native rem clamp not converted to px');

const dart = await readFile(join(dist, 'dart/tokens.dart'), 'utf-8');
assert.match(
  dart,
  /abstract final class FauneTokens/,
  'dart base class missing',
);
assert.match(
  dart,
  /static const double textH1 = 44\.0;/,
  'dart rem clamp not converted to px',
);

// Zero-theme barrel must stay valid Dart (no stray comma).
const dartThemes = await readFile(join(dist, 'dart/themes.dart'), 'utf-8');
assert.match(
  dartThemes,
  /<String, Map<String, Color>>\{\}/,
  'empty dart themes barrel invalid',
);

// --- Token manifest (feeds the Storybook color catalog) ---
const manifest = JSON.parse(
  await readFile(join(dist, 'tokens.manifest.json'), 'utf-8'),
);
const entry = (name, tokens = manifest.tokens) =>
  tokens.find((t) => t.name === name);
assert.equal(manifest.version, 1, 'manifest version changed');

// Manifest names are exactly the custom properties each tokens.css block declares.
const declared = (selector) => {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `tokens.css has no ${selector} block`);
  return [
    ...css.slice(start, css.indexOf('}', start)).matchAll(/^\s*(--[\w-]+):/gm),
  ]
    .map((m) => m[1])
    .sort();
};
const listed = (tokens) => tokens.map((t) => t.name).sort();
assert.deepEqual(
  listed(manifest.tokens),
  declared(':root'),
  'manifest ≠ :root custom properties',
);
for (const theme of manifest.themes) {
  assert.deepEqual(
    listed(theme.tokens),
    declared(theme.selector),
    `manifest ${theme.name} ≠ ${theme.selector} custom properties`,
  );
}

// Every RN accessor, evaluated as written, reaches a leaf of native/tokens.js;
// colors resolve to the same color as the web value.
const { tokens: nativeTree } = await import(
  pathToFileURL(join(dist, 'native/tokens.js')).href
);
const canonicalColor = (value) => {
  const v = String(value).replace(/\s+/g, '').toLowerCase();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(v);
  return short
    ? `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`
    : v;
};
const expectAccessors = (tokens, tree, file) => {
  for (const token of tokens) {
    const leaf = new Function('tokens', `return ${token.native.accessor};`)(
      tree,
    );
    assert.notEqual(
      leaf,
      undefined,
      `${token.native.accessor} is not in ${file}`,
    );
    if (token.kind === 'color') {
      assert.equal(
        canonicalColor(leaf),
        canonicalColor(token.value),
        `${file}: ${token.native.accessor} ≠ ${token.name}`,
      );
    }
  }
};
expectAccessors(manifest.tokens, nativeTree, 'native/tokens.js');
// Theme entries (including theme-only tokens) resolve in that theme's RN overlay.
for (const theme of manifest.themes) {
  const file = `native/themes/${theme.name}.js`;
  const { default: themeTree } = await import(
    pathToFileURL(join(dist, file)).href
  );
  expectAccessors(theme.tokens, themeTree, file);
}

assert.deepEqual(
  entry('--ds-brand'),
  {
    name: '--ds-brand',
    path: ['ds', 'brand'],
    source: 'contract.json',
    value: '#183d3c',
    references: ['--ink'],
    kind: 'color',
    native: { accessor: 'tokens.ds.brand' },
  },
  'ds-brand manifest entry altered',
);
assert.deepEqual(manifest.themes, [], 'faune has no theme overlays');

// --- Large type, motion and strong border ---
for (const name of [
  '--ds-size-statement',
  '--ds-size-hero',
  '--ds-tracking-hero',
  '--ds-ease-out',
  '--ds-duration-base',
]) {
  assert.ok(entry(name), `${name} missing`);
}

// --ds-border-strong outlines a control, so it needs 3:1 on both surfaces.
const rgba = (value) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) {
    return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1);
  }
  const fn =
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/.exec(
      value,
    );
  assert.ok(fn, `unparseable color ${value}`);
  return [+fn[1], +fn[2], +fn[3], fn[4] === undefined ? 1 : +fn[4]];
};
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
for (const surface of ['--ds-surface', '--ds-surface-raised']) {
  const bg = rgba(entry(surface).value);
  const [r, g, b, a] = rgba(entry('--ds-border-strong').value);
  const line = [r, g, b].map((c, i) => c * a + bg[i] * (1 - a));
  const [hi, lo] = [luminance(line), luminance(bg)].sort((x, y) => y - x);
  const ratio = (hi + 0.05) / (lo + 0.05);
  assert.ok(
    ratio >= 3,
    `--ds-border-strong is ${ratio.toFixed(2)}:1 on ${surface} (needs 3)`,
  );
}

console.log('✓ @thijulio/faune-tokens output verified');
