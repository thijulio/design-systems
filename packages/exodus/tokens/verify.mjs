import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const dist = join(import.meta.dirname, 'dist');
const css = await readFile(join(dist, 'tokens.css'), 'utf-8');
const dts = await readFile(join(dist, 'tokens.d.ts'), 'utf-8');

// Base :root: Graphite accent default + theme-independent neutrals/semantics/tones.
assert.match(css, /:root \{/, 'missing :root block');
assert.match(
  css,
  /:root \{[^}]*--accent-600: #24262a;/,
  'graphite accent default missing/altered',
);
assert.match(
  css,
  /--accent: var\(--accent-600\);/,
  'accent alias not a reference',
);
assert.match(css, /--n-900: #232427;/, 'neutral token altered');
assert.match(css, /--success: #3f8f5b;/, 'semantic token altered');
assert.match(css, /--tone-teal-dot: #2f8a85;/, 'status tone missing');

// Focus is the solid accent (≥ 5.8:1), re-declared per theme so a themed
// subtree does not inherit :root's computed graphite value.
assert.equal(
  css.match(/--ds-focus: var\(--accent\);/g)?.length,
  11,
  'ds-focus is not the solid accent in :root and every mode and theme',
);

// Four accent theme overlays, each reskinning only the accent ramp.
assert.match(css, /\[data-theme="graphite"\] \{/, 'graphite overlay missing');
assert.match(css, /\[data-theme="sage"\] \{/, 'sage overlay missing');
assert.match(css, /\[data-theme="clay"\] \{/, 'clay overlay missing');
assert.match(css, /\[data-theme="harbor"\] \{/, 'harbor overlay missing');
assert.match(css, /--accent-600: #3d6344;/, 'sage accent value missing');
assert.match(css, /--accent-600: #a44a2b;/, 'clay accent value missing');
assert.match(css, /--accent-600: #2a5688;/, 'harbor accent value missing');

// Typed objects.
assert.match(dts, /export const Accent600: string;/, 'ts declaration missing');

// --- React Native artifacts (normalized) ---
const nativeTokens = await readFile(join(dist, 'native/tokens.js'), 'utf-8');
const nativeClay = await readFile(join(dist, 'native/themes/clay.js'), 'utf-8');
const nativeThemes = await readFile(join(dist, 'native/themes.js'), 'utf-8');

assert.match(nativeTokens, /export const tokens = \{/, 'native tokens missing');
assert.match(
  nativeTokens,
  /"accent-50": "#F5F5F6"/,
  'native accent-50 missing',
);
assert.match(nativeTokens, /"caption": 12/, 'rem not converted to px');
assert.match(nativeTokens, /"1": 4/, 'spacing not normalized to number');
assert.match(
  nativeClay,
  /"accent-600": "#A44A2B"/,
  'native clay accent missing',
);
assert.match(
  nativeThemes,
  /themes = \{ "light": theme0, "dark": theme1, "graphite": theme2, "sage": theme3, "clay": theme4, "harbor": theme5, "dark-graphite": theme6, "dark-sage": theme7, "dark-clay": theme8, "dark-harbor": theme9 \}/,
  'native themes barrel missing',
);

// --- Flutter (Dart) artifacts ---
const dartTokens = await readFile(join(dist, 'dart/tokens.dart'), 'utf-8');
const dartClay = await readFile(join(dist, 'dart/theme_clay.dart'), 'utf-8');
const dartThemes = await readFile(join(dist, 'dart/themes.dart'), 'utf-8');

assert.match(
  dartTokens,
  /abstract final class ExodusTokens/,
  'dart base class missing',
);
assert.match(
  dartTokens,
  /static const Color accent600 = Color\(0xFF24262A\);/,
  'dart accent-600 missing',
);
assert.match(
  dartTokens,
  /static const double textCaption = 12\.0;/,
  'dart rem size missing',
);
assert.match(
  dartClay,
  /abstract final class ExodusThemeClay/,
  'dart theme class missing',
);
assert.match(
  dartClay,
  /'accent600': Color\(0xFFA44A2B\)/,
  'dart clay accent missing',
);
assert.match(
  dartThemes,
  /'clay': ExodusThemeClay\.colors/,
  'dart themes barrel missing',
);
assert.match(
  dartThemes,
  /'harbor': ExodusThemeHarbor\.colors/,
  'dart harbor missing',
);

// --- Token manifest (feeds the Storybook color catalog) ---
const manifest = JSON.parse(
  await readFile(join(dist, 'tokens.manifest.json'), 'utf-8'),
);
const entry = (name, tokens = manifest.tokens) =>
  tokens.find((t) => t.name === name);
const themeTokens = (name) =>
  manifest.themes.find((theme) => theme.name === name)?.tokens ?? [];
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
  entry('--accent'),
  {
    name: '--accent',
    path: ['accent'],
    source: 'color.json',
    value: '#24262a',
    references: ['--accent-600'],
    kind: 'color',
    native: { accessor: 'tokens.accent' },
  },
  'accent manifest entry altered',
);
assert.equal(
  entry('--n-500')?.native.accessor,
  "tokens.n['500']",
  'n-500 RN accessor altered',
);
assert.equal(
  entry('--space-1')?.kind,
  'dimension',
  'space-1 not classified as a dimension',
);
assert.deepEqual(
  manifest.themes.map((t) => [t.name, t.selector]),
  [
    ['light', '[data-mode="light"]'],
    ['dark', '[data-mode="dark"]'],
    ['graphite', '[data-theme="graphite"]'],
    ['sage', '[data-theme="sage"]'],
    ['clay', '[data-theme="clay"]'],
    ['harbor', '[data-theme="harbor"]'],
    ...['graphite', 'sage', 'clay', 'harbor'].map((name) => [
      `dark-${name}`,
      `[data-mode="dark"][data-theme="${name}"], [data-mode="dark"] [data-theme="${name}"]:not([data-mode="light"])`,
    ]),
  ],
  'manifest themes altered',
);
assert.equal(
  entry('--accent-600', themeTokens('clay'))?.value,
  '#a44a2b',
  'clay manifest value missing',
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

// --- Light and dark: same tokens, and legible in every accent ---

// A token one mode sets and the other does not would leak from the page into a
// subtree of the other mode.
assert.deepEqual(
  listed(themeTokens('light')),
  listed(themeTokens('dark')),
  'light and dark do not set the same tokens',
);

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
const contrast = (foreground, background) => {
  const bg = rgba(background);
  const [r, g, b, a] = rgba(foreground);
  const ink = [r, g, b].map((c, i) => c * a + bg[i] * (1 - a));
  const [hi, lo] = [luminance(ink), luminance(bg)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const SURFACES = ['--ds-surface', '--ds-surface-raised', '--ds-surface-sunken'];
const on = (backgrounds, foregrounds, minimum) =>
  backgrounds.flatMap((bg) => foregrounds.map((fg) => [fg, bg, minimum]));
const TONES = ['neutral', 'amber', 'blue', 'green', 'teal', 'violet', 'red'];
// Backgrounds of a page's sections: the light ones carry --section-on, the
// deep ones --section-on-deep.
const LIGHT_SECTIONS = [
  'neutral',
  'cream',
  'sand',
  'sky',
  'sage',
  'rose',
  'lilac',
  'honey',
  'straw',
  'coral',
  'stone',
];
const DEEP_SECTIONS = [
  'navy',
  'forest',
  'berry',
  'russet',
  'bark',
  'umber',
  'slate',
  'night',
];
assert.deepEqual(
  listed(manifest.tokens).filter((name) => name.startsWith('--section-')),
  ['on', 'on-deep', ...LIGHT_SECTIONS, ...DEEP_SECTIONS]
    .map((name) => `--section-${name}`)
    .sort(),
  'a section color has no contrast check',
);
const PAIRS = [
  ...on(
    SURFACES,
    ['--ds-text', '--ds-text-secondary', '--ds-text-soft', '--ds-text-muted'],
    4.5,
  ),
  ...on(SURFACES, ['--ds-accent-fg', '--ds-accent-fg-hover'], 4.5),
  // --ds-border-strong outlines a control.
  ...on(SURFACES.slice(0, 2), ['--ds-border-strong', '--ds-focus'], 3),
  ['--ds-on-brand', '--ds-brand', 4.5],
  ['--ds-on-brand', '--ds-brand-hover', 4.5],
  ['--ds-on-accent', '--ds-accent', 4.5],
  ['--ds-on-accent', '--ds-accent-hover', 4.5],
  ['--ds-accent-fg', '--ds-accent-soft', 4.5],
  ['--ds-accent-fg-hover', '--ds-accent-soft', 4.5],
  // The Exodus soft button on hover.
  ['--accent-fg', '--accent-200', 4.5],
  ['--ds-text-inverse', '--ds-surface-inverse', 4.5],
  ['--ds-text-inverse', '--ds-danger', 4.5],
  ['--ds-danger', '--ds-surface-raised', 4.5],
  ['--ds-on-warning', '--ds-warning', 4.5],
  ['--ds-on-highlight', '--ds-highlight', 4.5],
  ...['success', 'warning', 'danger', 'info'].map((name) => [
    `--ds-${name}-fg`,
    `--ds-${name}-soft`,
    4.5,
  ]),
  ...LIGHT_SECTIONS.map((name) => ['--section-on', `--section-${name}`, 7]),
  ...DEEP_SECTIONS.map((name) => ['--section-on-deep', `--section-${name}`, 7]),
  ...TONES.map((name) => [`--tone-${name}-fg`, `--tone-${name}-soft`, 4.5]),
];

const failures = [];
for (const mode of ['light', 'dark']) {
  for (const accent of ['graphite', 'sage', 'clay', 'harbor']) {
    // In cascade order, as an element with both attributes resolves them.
    const overlays = [
      mode,
      accent,
      ...(mode === 'dark' ? [`dark-${accent}`] : []),
    ];
    const values = new Map(
      [manifest.tokens, ...overlays.map(themeTokens)]
        .flat()
        .map((token) => [token.name, token]),
    );
    const resolve = (name) => {
      const token = values.get(name);
      assert.ok(token, `${name} missing`);
      return token.references.length === 1
        ? resolve(token.references[0])
        : token.value;
    };
    for (const [fg, bg, minimum] of PAIRS) {
      const ratio = contrast(resolve(fg), resolve(bg));
      if (ratio < minimum) {
        failures.push(
          `${mode} ${accent}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1 (needs ${minimum})`,
        );
      }
    }
  }
}
assert.deepEqual(failures, [], 'text or controls below AA contrast');

console.log('✓ @thijulio/exodus-tokens output verified');
