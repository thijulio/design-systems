import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

import {
  withCompilerOptions,
  type ComponentDoc,
} from 'react-docgen-typescript';
import ts from 'typescript';
import type { Plugin } from 'vite';

// A built module of a component package: `<package>/dist/lib/Button/Button.js`,
// which mirrors `<package>/src/lib/Button/Button.tsx` (`preserveModules`).
const BUILT_MODULE =
  /^(?<root>.*\/packages\/.+)\/dist\/(?<module>lib\/.+)\.js$/;

/** Props declared by a dependency (React's DOM attributes), not by us. */
const isInherited = (fileName: string) => fileName.includes('/node_modules/');

const compilerOptions: ts.CompilerOptions = {
  esModuleInterop: true,
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  skipLibCheck: true,
  strict: true,
  target: ts.ScriptTarget.ES2022,
};

const parser = withCompilerOptions(compilerOptions, {
  // The format Storybook reads: `false` as "false", unions as their literals.
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  // An inherited attribute is only worth a row when the component gives it
  // its own default (`type="button"`).
  propFilter: ({ parent, defaultValue }) =>
    !parent || !isInherited(parent.fileName) || defaultValue != null,
});

/** Docs of every component of one package, by source file. */
function parsePackage(root: string): Map<string, ComponentDoc[]> {
  const lib = path.join(root, 'src/lib');
  const files = readdirSync(lib, { recursive: true, encoding: 'utf-8' })
    .filter((file) => /\.tsx$/.test(file) && !/\.(spec|test)\.tsx$/.test(file))
    .map((file) => path.join(lib, file));
  const program = ts.createProgram(files, compilerOptions);
  // One call per file: within a call the parser caches inherited props by name,
  // so one component's default (`type="button"`) would leak into the others.
  return new Map(
    files.map((file) => [
      file,
      parser.parseWithProgramProvider(file, () => program),
    ]),
  );
}

/** `Button`, not a constant (`ICON_PATHS`) or a helper (`fieldHintId`). */
const isComponentName = (name: string) => /^[A-Z][A-Za-z0-9]*$/.test(name);

/** `export { h as Button }` → `[['h', 'Button']]`. */
function exportedBindings(code: string): [local: string, exported: string][] {
  return [...code.matchAll(/export\s*\{([^}]*)\}\s*;/g)].flatMap(([, list]) =>
    list
      .split(',')
      .map((specifier) => specifier.trim().split(/\s+as\s+/))
      .filter(([local]) => local)
      .map(([local, exported = local]): [string, string] => [local, exported]),
  );
}

/**
 * Documents the components in the Docs pages from their TypeScript source.
 *
 * The catalog renders the built packages, whose modules carry neither types
 * nor JSDoc, so Storybook's own docgen finds only `unknown` there. This reads
 * the source next to each built module and attaches the result to the
 * component as `__docgenInfo`, which Storybook turns into the description,
 * the props table and the controls. A story's `argTypes` still win.
 */
export function componentDocgen(): Plugin {
  const packages = new Map<string, Map<string, ComponentDoc[]>>();

  return {
    name: 'thijulio:component-docgen',
    transform(code, id) {
      const groups = BUILT_MODULE.exec(id.split('?')[0])?.groups;
      if (!groups) return;
      const source = path.join(groups.root, 'src', `${groups.module}.tsx`);
      if (!existsSync(source)) return;

      let docs = packages.get(groups.root);
      if (!docs) {
        docs = parsePackage(groups.root);
        packages.set(groups.root, docs);
      }
      const components = docs.get(source) ?? [];
      const assignments = exportedBindings(code).flatMap(
        ([local, exported]) => {
          const doc =
            isComponentName(exported) &&
            components.find((c) => c.displayName === exported);
          if (!doc) return [];
          const { displayName, description, props } = doc;
          const info = JSON.stringify({ displayName, description, props });
          return `${local}.__docgenInfo = ${info};`;
        },
      );
      if (!assignments.length) return;
      // Appended after the last line, so existing source positions still hold.
      return { code: `${code}\n${assignments.join('\n')}\n`, map: null };
    },
  };
}
