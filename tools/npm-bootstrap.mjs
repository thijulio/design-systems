// Lets release.yml publish to npm without a token (trusted publishing, OIDC).
//
// usage: node tools/npm-bootstrap.mjs [--dry-run] [<package-name> ...]
//
// npm only accepts a trusted publisher for a package that already exists, so for
// each release package (or only the named ones) this:
//   1. publishes an empty 0.0.0-bootstrap placeholder if npm has no such package;
//   2. trusts release.yml of this repo to publish it.
// A maintainer runs it by hand, from the repo root, logged in to npm with 2FA.
// npm drops a trust that has not published within 2 days, so release right after.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { releasePackages } from './npm-packages.mjs';

const REGISTRY = 'https://registry.npmjs.org/';
const REPOSITORY = 'thijulio/design-systems';
// `npm trust` needs npm >= 11.15; pinned so the maintainer's own npm is irrelevant.
const NPM = ['--yes', 'npm@11.21.3'];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const names = args.filter((arg) => arg !== '--dry-run');
const all = releasePackages();
const unknown = names.filter((name) => !all.some((pkg) => pkg.name === name));
if (unknown.length) {
  console.error(`Not a release package: ${unknown.join(', ')}`);
  process.exit(2);
}
const packages = names.length
  ? all.filter((pkg) => names.includes(pkg.name))
  : all;

function npm(npmArgs, options = {}) {
  console.log(`$ npm ${npmArgs.join(' ')}`);
  if (dryRun) return true;
  const { status } = spawnSync('npx', [...NPM, ...npmArgs], {
    stdio: 'inherit',
    ...options,
  });
  return status === 0;
}

async function exists(name) {
  const response = await fetch(REGISTRY + name.replace('/', '%2f'));
  if (response.status === 404) return false;
  if (response.ok) return true;
  throw new Error(`npm answered ${response.status} for ${name}`);
}

function publishPlaceholder({ name, license, repository }) {
  const dir = mkdtempSync(join(tmpdir(), 'npm-bootstrap-'));
  try {
    const manifest = {
      name,
      version: '0.0.0-bootstrap',
      description: 'Placeholder. Install a later version.',
      license,
      repository,
    };
    writeFileSync(join(dir, 'package.json'), JSON.stringify(manifest, null, 2));
    return npm(
      [
        'publish',
        '--access=public',
        '--tag=bootstrap',
        `--@thijulio:registry=${REGISTRY}`,
      ],
      { cwd: dir },
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (!npm(['whoami', `--registry=${REGISTRY}`])) {
  console.error('Log in first: npx npm@11.21.3 login');
  process.exit(1);
}

const failed = [];
for (const pkg of packages) {
  console.log(`\n${pkg.name}`);
  const ready = (await exists(pkg.name)) || publishPlaceholder(pkg);
  const trusted =
    ready &&
    npm([
      'trust',
      'github',
      pkg.name,
      '--file=release.yml',
      `--repo=${REPOSITORY}`,
      '--allow-publish',
      '--yes',
      `--registry=${REGISTRY}`,
    ]);
  if (!trusted) failed.push(pkg.name);
  // npm's documented pace for bulk `npm trust` calls.
  if (!dryRun) await sleep(2000);
}

if (failed.length) {
  console.error(`\nNot done: ${failed.join(' ')}`);
  console.error('Fix the npm error above, then re-run with only these names.');
  process.exit(1);
}
console.log(`\n✓ ${packages.length} packages. Release within 2 days.`);
