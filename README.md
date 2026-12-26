# @thijulio design systems

Three brand design systems in one Nx monorepo, with common React components
implemented once in `@thijulio/primitives` and skinned through semantic tokens:

- **Biome Modernism** — `@thijulio/biome-{tokens,css,react}` (personal / website)
- **Exodus** — `@thijulio/exodus-{tokens,css,react}` (professional / work)
- **Faune** — `@thijulio/faune-{tokens,css}` + shared primitives (Maison Féline)

The brand, primitives and pet-icons packages publish to the public **npm
registry**, so installing them needs no token; each one's current version is its `<pkg>@<version>` git tag.
Neither a merge nor a Storybook deployment publishes: releases are dispatched
by hand (see **Publishing** below).

📚 **Live catalog:** https://thijulio.github.io/design-systems/

The brand layers are **tokens** (CSS custom properties + typed JS
objects), **css** (a single reset + base + tokens stylesheet), and **react**
(CSS Modules referencing tokens — Tailwind-free). Biome and Exodus retain
their public React imports while common implementations delegate to primitives.
See the [adoption matrix](docs/architecture/multi-brand-primitives.md).

> Building or maintaining this repo? Read **[AGENTS.md](./AGENTS.md)** — the full
> architecture, conventions, and gotchas.

## Consuming the packages

The packages are on the public npm registry: no token and no `.npmrc`.

```sh
npm install @thijulio/exodus-react @thijulio/exodus-css
```

```tsx
// once, at your app root — sets up tokens (incl. theme overlays), reset + base
import '@thijulio/exodus-css/exodus.css';

import { Button, StatusBadge } from '@thijulio/exodus-react';

export function Example() {
  return (
    <div data-theme="clay">
      <Button variant="primary">Save</Button>
      <StatusBadge state="adopted" />
    </div>
  );
}
```

- **Themes:** set `data-mode="dark"` (Biome, Exodus) or
  `data-theme="graphite|sage|clay|harbor"` (Exodus) on any ancestor element to switch.
  Exodus needs both attributes on a light subtree inside a dark page;
  `ThemeScope` writes them.
- **Tokens only / React Native:** import `@thijulio/<brand>-tokens` for the typed
  token objects, or `@thijulio/<brand>-tokens/tokens.css` for just the vars.
- **Tailwind consumers:** the DS stays Tailwind-free, but a Tailwind app can read
  the CSS vars directly — `class="bg-[var(--accent)]"` — or map them into the
  Tailwind theme (`theme.extend.colors.accent = 'var(--accent)'`).

**Moving from GitHub Packages?** Versions published before the move stay there
and still need a token. Delete the `@thijulio:registry` and
`//npm.pkg.github.com/` lines from your `.npmrc` (project and `~/.npmrc`), then
run `npm install <package>@latest` for each `@thijulio` package so the lockfile
points at npm.

## Publishing (maintainer)

Releases run through the **Release** workflow, on dispatch only. Pick the
version and the packages explicitly, and dry-run first (`dry_run` defaults to
`true`):

```sh
gh workflow run release.yml -f version=0.1.0 -f projects=primitives,exodus-react
gh workflow run release.yml -f version=0.1.0 -f projects=primitives,exodus-react -f dry_run=false
```

An empty `version` derives the bumps from Conventional Commits; an empty
`projects` releases every package. npm trusts
`release.yml` to publish, so there is no token to store. `core` and `docs` stay private. See AGENTS.md for the gate
the workflow runs and its ordering guarantees.

## Common tasks

```sh
npx nx run-many -t build test lint typecheck   # everything
npx nx storybook docs --port 6006              # run the catalog locally
npx nx build-storybook docs                    # static build → apps/docs/storybook-static
```

See **[AGENTS.md](./AGENTS.md)** for the full guide.

## License

[MIT](./LICENSE). The `*-css` packages also ship webfonts under the SIL Open Font
License 1.1; each font's licence is in `dist/fonts/`.
