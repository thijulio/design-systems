import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { componentDocgen } from './component-docgen';

const packages = path.resolve(import.meta.dirname, '../../../packages');
const plugin = componentDocgen();

type Docgen = {
  description: string;
  props: Record<
    string,
    {
      description: string;
      defaultValue: { value: string } | null;
      type: { name: string; value?: { value: string }[] };
    }
  >;
};

/** The docs the plugin attaches in one built module, by assignment order. */
function docsOf(file: string): Docgen[] {
  const transform = plugin.transform as (
    code: string,
    id: string,
  ) => { code: string } | undefined;
  const code = readFileSync(file, 'utf-8');
  const added = transform(code, file)?.code.slice(code.length) ?? '';
  return [...added.matchAll(/\.__docgenInfo = (.*);$/gm)].map(([, json]) =>
    JSON.parse(json),
  );
}

describe('componentDocgen', () => {
  it('documents types, defaults and descriptions from the source', () => {
    const [button] = docsOf(
      path.join(packages, 'primitives/dist/lib/Button/Button.js'),
    );
    expect(button.description).toMatch(/action control/);
    expect(button.props.variant.description).toMatch(/Intent/);
    expect(button.props.variant.defaultValue?.value).toBe('primary');
    expect(button.props.variant.type.value?.map((v) => v.value)).toContain(
      '"danger-outline"',
    );
    expect(button.props.fullWidth.type.name).toBe('boolean');
    expect(button.props.fullWidth.defaultValue?.value).toBe('false');
  });

  it('leaves out inherited DOM attributes without a default of ours', () => {
    const [button] = docsOf(
      path.join(packages, 'primitives/dist/lib/Button/Button.js'),
    );
    expect(button.props.type.defaultValue?.value).toBe('button');
    expect(button.props).not.toHaveProperty('aria-label');
  });

  it.each(['primitives', 'biome/react', 'exodus/react'])(
    'documents every component of %s',
    (name) => {
      const lib = path.join(packages, name, 'dist/lib');
      const undocumented = readdirSync(lib, { withFileTypes: true })
        .filter((dir) => dir.isDirectory() && /^[A-Z]/.test(dir.name))
        .filter(
          ({ name: component }) =>
            !docsOf(path.join(lib, component, `${component}.js`)).some(
              (docs) => docs.description,
            ),
        )
        .map((dir) => dir.name);
      expect(undocumented).toEqual([]);
    },
  );

  it('leaves exported constants untouched', () => {
    // NavIcon.js also exports the ICON_PATHS registry, which stories iterate.
    expect(
      docsOf(path.join(packages, 'exodus/react/dist/lib/NavIcon/NavIcon.js')),
    ).toHaveLength(1);
  });

  it('ignores modules outside the built component packages', () => {
    const transform = plugin.transform as (code: string, id: string) => unknown;
    expect(transform('export { a as A };', '/x/src/A.tsx')).toBeUndefined();
  });
});
