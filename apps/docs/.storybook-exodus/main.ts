import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';

import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { componentDocgen } from '../.storybook/component-docgen.ts';

const config: StorybookConfig = {
  // Scoped to the Exodus brand only — feeds the design-sync reference storybook
  // for the PMP Design System project (biome has its own sync run). Keeps biome
  // stories out of the index so shared component names (Button, Card) can't
  // cross-pair against the exodus bundle. `Shared*` stories are excluded too:
  // they document @thijulio/primitives under titles
  // (`Exodus/Migration/Primitives/Button`) whose leaf name would merge into the
  // exodus-react Button/Card cards.
  // The shared Components stories render here in Exodus (preview.tsx forces the
  // brand). Names that collide with an exodus-react skin are left out, for the
  // same reason (titleMap matches the leaf name, so they would merge into those
  // cards).
  stories: [
    '../src/exodus/**/!(Shared*).@(mdx|stories.@(js|jsx|ts|tsx))',
    '../src/components/**/!(Avatar|Badge|Button|Card|EmptyState|ErrorState|Input|LoadMore|Select|Textarea).stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },
  // Built modules carry no types: componentDocgen reads them from the source.
  typescript: { reactDocgen: false },
  // Components are consumed as BUILT packages (dist/index.js + dist/index.css),
  // resolved via the workspace node_modules symlinks — not remapped to source —
  // so their CSS-Module classes match the bundled stylesheet.
  // react() must be present so JSX in story files is transformed before
  // Storybook's export-order lexer parses them.
  viteFinal: async (viteConfig) =>
    mergeConfig(viteConfig, { plugins: [react(), componentDocgen()] }),
};

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

export default config;
