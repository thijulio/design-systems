import { join } from 'node:path';
import { buildBrandTokens } from '@thijulio/core';

const here = import.meta.dirname;
const accent = (name) => ({
  selector: `[data-theme="${name}"]`,
  source: join(here, 'src/themes', name),
});
// On the element that sets the mode, or anywhere inside it: an app may set the
// mode once on <html> and the accent further down. A light subtree keeps its
// light accent when both attributes sit on the same element (`ThemeScope`
// writes both). Two attributes also outrank the light accent in any order.
const darkAccent = (name, dir) => ({
  selector: `[data-mode="dark"][data-theme="${name}"], [data-mode="dark"] [data-theme="${name}"]:not([data-mode="light"])`,
  source: join(here, 'src/themes', dir),
});

await buildBrandTokens({
  source: join(here, 'src/tokens'),
  buildPath: join(here, 'dist'),
  displayName: 'Exodus',
  // Light is the :root default. Its overlay reads the same files, so a light
  // subtree (a preview of the public site) can sit inside a dark page.
  // Graphite is the default accent of both modes; sage, clay and harbor reskin it.
  themes: [
    {
      selector: '[data-mode="light"]',
      source: join(here, 'src/tokens/light'),
    },
    { selector: '[data-mode="dark"]', source: join(here, 'src/themes/dark') },
    accent('graphite'),
    accent('sage'),
    accent('clay'),
    accent('harbor'),
    darkAccent('graphite', 'dark/dark-graphite'),
    darkAccent('sage', 'dark-sage'),
    darkAccent('clay', 'dark-clay'),
    darkAccent('harbor', 'dark-harbor'),
  ],
});

console.log(
  '✓ @thijulio/exodus-tokens built → dist/{tokens.css,tokens.js,tokens.d.ts,native,dart}',
);
