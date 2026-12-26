import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';

import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { componentDocgen } from '../.storybook/component-docgen.ts';

const config: StorybookConfig = {
  // Scoped to the Biome brand only — this config feeds the design-sync
  // reference storybook for the Biome Modernism project (exodus lives in its own
  // sync run). Keeps exodus stories out of the index so shared component names
  // (Button, Card) can't cross-pair against the biome bundle.
  // The shared Components stories render here in Biome (preview.tsx forces the
  // brand). Names that collide with Biome's own Button, Card and Tag are left
  // out: titleMap matches the leaf name, so they would merge into those cards.
  stories: [
    '../src/biome/**/*.@(mdx|stories.@(js|jsx|ts|tsx))',
    '../src/components/**/!(Button|Card|Tag).stories.@(js|jsx|ts|tsx)',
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
