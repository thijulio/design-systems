import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const dist = join(import.meta.dirname, 'dist');
const css = await readFile(join(dist, 'tokens.css'), 'utf-8');
const dts = await readFile(join(dist, 'tokens.d.ts'), 'utf-8');

// Structure: a base :root block and the dark overlay.
assert.match(css, /:root \{/, 'missing :root block');
assert.match(
  css,
  /\[data-mode="dark"\] \{/,
  'missing [data-mode="dark"] block',
);

// Palette is emitted verbatim (case preserved — no color transform).
assert.match(
  css,
  /--bm-mata: #3F5237;/,
  'palette token --bm-mata missing/altered',
);

// Semantic aliases remap between light and dark, references preserved.
assert.match(css, /--brand: var\(--bm-mata\);/, 'light --brand alias missing');
assert.match(css, /--brand: var\(--bm-sage\);/, 'dark --brand alias missing');

// Scales pass through without unit rewriting.
assert.match(css, /--space-1: 4px;/, 'spacing token altered');
assert.match(css, /--weight-bold: 700;/, 'weight token altered');

// Component decisions remain explicit tokens; the function color is bright
// enough to be read on the terminal surface.
assert.match(
  css,
  /--terminal-syntax-fn: #D1794C;/,
  'terminal function token missing/altered',
);

// Typed JS/TS objects exist.
assert.match(dts, /export const BmMata: string;/, 'ts declaration missing');

// --- React Native artifacts (normalized) ---
const nativeTokens = await readFile(join(dist, 'native/tokens.js'), 'utf-8');
const nativeDark = await readFile(join(dist, 'native/themes/dark.js'), 'utf-8');
const nativeThemes = await readFile(join(dist, 'native/themes.js'), 'utf-8');
const nativeIndex = await readFile(join(dist, 'native/index.js'), 'utf-8');

assert.match(nativeTokens, /export const tokens = \{/, 'native tokens missing');
assert.match(nativeTokens, /"fast": 250/, 'duration not normalized to ms');
assert.match(nativeTokens, /"1": 4/, 'spacing not normalized to number');
assert.match(nativeTokens, /"x1": 0\.2/, 'easing not decomposed');
assert.match(nativeTokens, /"mata": "#3F5237"/, 'native palette color missing');
assert.match(nativeDark, /"brand": "#8FB089"/, 'native dark brand missing');
assert.match(
  nativeThemes,
  /themes = \{ "dark": theme0 \}/,
  'native themes barrel missing dark',
);
assert.match(
  nativeIndex,
  /export \{ tokens \}/,
  'native barrel missing tokens',
);
assert.match(
  nativeIndex,
  /export \{ themes \}/,
  'native barrel missing themes',
);

// --- Flutter (Dart) artifacts ---
const dartTokens = await readFile(join(dist, 'dart/tokens.dart'), 'utf-8');
const dartDark = await readFile(join(dist, 'dart/theme_dark.dart'), 'utf-8');
const dartThemes = await readFile(join(dist, 'dart/themes.dart'), 'utf-8');

assert.match(
  dartTokens,
  /abstract final class BiomeTokens/,
  'dart base class missing',
);
assert.match(
  dartTokens,
  /static const Color bmMata = Color\(0xFF3F5237\);/,
  'dart color missing',
);
assert.match(
  dartTokens,
  /static const int durFast = 250;/,
  'dart duration missing',
);
assert.match(
  dartTokens,
  /static const double space1 = 4\.0;/,
  'dart spacing missing',
);
assert.match(
  dartDark,
  /abstract final class BiomeThemeDark/,
  'dart theme class missing',
);
assert.match(
  dartDark,
  /'brand': Color\(0xFF8FB089\)/,
  'dart theme brand missing',
);
assert.match(
  dartThemes,
  /'dark': BiomeThemeDark\.colors/,
  'dart themes barrel missing',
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
  entry('--brand'),
  {
    name: '--brand',
    path: ['brand'],
    source: 'semantic.json',
    value: '#3F5237',
    references: ['--bm-mata'],
    kind: 'color',
    native: { accessor: 'tokens.brand' },
  },
  'brand manifest entry altered',
);
assert.equal(
  entry('--bm-bone-raised')?.native.accessor,
  "tokens.bm['bone-raised']",
  'bm-bone-raised RN accessor altered',
);
assert.deepEqual(
  manifest.themes.map((t) => [t.name, t.selector]),
  [['dark', '[data-mode="dark"]']],
  'manifest themes altered',
);
assert.deepEqual(
  entry('--brand', manifest.themes[0].tokens)?.references,
  ['--bm-sage'],
  'dark brand alias not resolved against the base palette',
);

// --- Cast shadow: one paint (color + alpha) per mode ---
// Light keeps the reference garden's ink at 0.11. Dark is near-black: the dark
// page is the darkest palette color, so any lighter paint reads as a glow.
assert.match(
  css,
  /--shadow-cast: rgba\(35, 42, 32, 0\.11\);/,
  'light --shadow-cast missing/altered',
);
assert.match(
  css,
  /--shadow-cast: rgba\(0, 0, 0, 0\.55\);/,
  'dark --shadow-cast missing/altered',
);
const darkTheme = manifest.themes.find((t) => t.name === 'dark');
assert.equal(
  entry('--shadow-cast', darkTheme.tokens)?.value,
  'rgba(0, 0, 0, 0.55)',
  'dark --shadow-cast is not a [data-mode="dark"] override',
);
assert.match(
  nativeTokens,
  /"shadow-cast": "rgba\(35, 42, 32, 0\.11\)"/,
  'native --shadow-cast missing/altered',
);
assert.match(
  nativeDark,
  /"shadow-cast": "rgba\(0, 0, 0, 0\.55\)"/,
  'native dark --shadow-cast missing/altered',
);
assert.match(
  dartTokens,
  /static const Color shadowCast = Color\.fromRGBO\(35, 42, 32, 0\.11\);/,
  'dart shadowCast missing/altered',
);
assert.match(
  dartDark,
  /'shadowCast': Color\.fromRGBO\(0, 0, 0, 0\.55\)/,
  'dart theme shadowCast missing/altered',
);

// No glow: in every mode the shadow, composited over each surface it falls on,
// is darker than that surface.
const valueIn = (name, theme) => {
  const token =
    (theme && entry(name, theme.tokens)) ?? entry(name, manifest.tokens);
  assert.ok(token, `${name} missing from the manifest`);
  return token.value;
};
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
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  const [r, g, b, a] = rgba(valueIn('--shadow-cast', theme));
  for (const surface of ['--surface-page', '--surface-raised']) {
    const bg = rgba(valueIn(surface, theme));
    assert.equal(bg[3], 1, `${mode} ${surface} is not opaque`);
    const shaded = [r, g, b].map((c, i) => c * a + bg[i] * (1 - a));
    assert.ok(
      luminance(shaded) < luminance(bg),
      `${mode} --shadow-cast lightens ${surface} (reads as a glow)`,
    );
  }
}

// --- Small accent text: terracotta that passes AA where accent-warm doesn't ---
assert.match(css, /--text-accent: #9E4421;/, 'light --text-accent altered');
assert.match(css, /--text-accent: #CE784F;/, 'dark --text-accent altered');
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  const fg = rgba(valueIn('--text-accent', theme));
  assert.equal(fg[3], 1, `${mode} --text-accent is not opaque`);
  for (const surface of ['--surface-page', '--surface-raised']) {
    const ratio = contrast(fg, rgba(valueIn(surface, theme)));
    assert.ok(
      ratio >= 4.5,
      `${mode} --text-accent is ${ratio.toFixed(2)}:1 on ${surface} (AA needs 4.5)`,
    );
  }
}

// --- Status colors: text passes AA on its tint and on every surface ---
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  for (const status of ['success', 'warning', 'danger', 'info']) {
    const fg = rgba(valueIn(`--ds-${status}-fg`, theme));
    assert.equal(fg[3], 1, `${mode} --ds-${status}-fg is not opaque`);
    for (const bg of [
      `--ds-${status}-soft`,
      '--ds-surface',
      '--ds-surface-raised',
      '--ds-surface-sunken',
    ]) {
      const ratio = contrast(fg, rgba(valueIn(bg, theme)));
      assert.ok(
        ratio >= 4.5,
        `${mode} --ds-${status}-fg is ${ratio.toFixed(2)}:1 on ${bg} (AA needs 4.5)`,
      );
    }
  }
}

// Tracks, chips and code sit on --ds-surface-sunken: it has to differ from both
// surfaces it is placed on, or they disappear.
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  const sunken = rgba(valueIn('--ds-surface-sunken', theme));
  for (const surface of ['--ds-surface', '--ds-surface-raised']) {
    const ratio = contrast(sunken, rgba(valueIn(surface, theme)));
    assert.ok(
      ratio >= 1.08,
      `${mode} --ds-surface-sunken is ${ratio.toFixed(2)}:1 on ${surface} (needs 1.08)`,
    );
  }
}

// Secondary text steps stay distinct and readable on every surface.
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  const steps = ['secondary', 'soft', 'muted'].map((s) => `--ds-text-${s}`);
  assert.equal(
    new Set(steps.map((name) => valueIn(name, theme))).size,
    3,
    `${mode} secondary text steps share a color`,
  );
  for (const name of steps.slice(1)) {
    for (const bg of [
      '--ds-surface',
      '--ds-surface-raised',
      '--ds-surface-sunken',
    ]) {
      const ratio = contrast(
        rgba(valueIn(name, theme)),
        rgba(valueIn(bg, theme)),
      );
      assert.ok(
        ratio >= 4.5,
        `${mode} ${name} is ${ratio.toFixed(2)}:1 on ${bg} (AA needs 4.5)`,
      );
    }
  }
}

// --- Illustration palette (garden leaves, petals, cat coats) ---
// [name, light, dark | undefined when unchanged]; a value that is a palette
// color references it, so the illustration follows the palette.
const ILLUSTRATION = [
  ['--illustration-leaf-1', '#E3E2CF', '#2A362A'],
  ['--illustration-leaf-2', '#BFC6A0', '#405A44'],
  ['--illustration-leaf-3', '#8E9C6A', ['#6E9B7E', '--bm-sage-soft']],
  ['--illustration-leaf-4', '#5E7247', ['#8FB089', '--bm-sage']],
  ['--illustration-leaf-5', ['#2E3D28', '--bm-mata-deep'], '#D3E2C9'],
  ['--illustration-petal-ipe', ['#E8A627', '--bm-ipe']],
  [
    '--illustration-petal-terracotta',
    ['#B5532A', '--bm-terracotta'],
    ['#C8693B', '--bm-terracotta-dk'],
  ],
  [
    '--illustration-petal-bone',
    ['#F8F5EC', '--bm-bone-raised'],
    ['#ECEFE3', '--bm-bone-light'],
  ],
  ['--illustration-coat-brown', '#8A6440'],
  ['--illustration-coat-gray', '#9C9B94'],
  ['--illustration-coat-cream', '#EADBBE'],
  ['--illustration-coat-black', ['#232A20', '--bm-ink'], '#0B0F0B'],
];
const expectToken = (name, expected, tokens, mode) => {
  const [value, ref] = Array.isArray(expected) ? expected : [expected];
  const token = entry(name, tokens);
  assert.equal(token?.value, value, `${mode} ${name} altered`);
  assert.deepEqual(
    token.references,
    ref ? [ref] : [],
    `${mode} ${name} references altered`,
  );
};
for (const [name, light, dark] of ILLUSTRATION) {
  expectToken(name, light, manifest.tokens, 'light');
  if (dark) expectToken(name, dark, darkTheme.tokens, 'dark');
}
assert.deepEqual(
  listed(darkTheme.tokens.filter((t) => t.name.startsWith('--illustration-'))),
  ILLUSTRATION.filter(([, , dark]) => dark)
    .map(([name]) => name)
    .sort(),
  'dark overrides exactly the illustration colors that change',
);
assert.match(
  nativeTokens,
  /"illustration": \{\s*"leaf": \{\s*"1": "#E3E2CF"/,
  'native illustration palette missing',
);
assert.match(
  dartTokens,
  /static const Color illustrationCoatCream = Color\(0xFFEADBBE\);/,
  'dart illustration color missing',
);
assert.match(
  dartDark,
  /'illustrationCoatBlack': Color\(0xFF0B0F0B\)/,
  'dart dark illustration override missing',
);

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
for (const theme of [undefined, ...manifest.themes]) {
  const mode = theme?.name ?? 'light';
  for (const surface of ['--ds-surface', '--ds-surface-raised']) {
    const bg = rgba(valueIn(surface, theme));
    const [r, g, b, a] = rgba(valueIn('--ds-border-strong', theme));
    const line = [r, g, b].map((c, i) => c * a + bg[i] * (1 - a));
    const ratio = contrast(line, bg);
    assert.ok(
      ratio >= 3,
      `${mode} --ds-border-strong is ${ratio.toFixed(2)}:1 on ${surface} (needs 3)`,
    );
  }
}

console.log('✓ @thijulio/biome-tokens output verified');
