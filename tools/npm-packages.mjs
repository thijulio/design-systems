// The npm names of the nx release projects (nx.json `release.projects`).
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

export function releasePackages() {
  const manifests = execFileSync(
    'git',
    ['ls-files', 'packages/**/package.json'],
    {
      encoding: 'utf8',
    },
  )
    .trim()
    .split('\n')
    .map(readJson);
  return readJson('nx.json').release.projects.map((project) => {
    const manifest = manifests.find((m) => m.name === `@thijulio/${project}`);
    if (!manifest) throw new Error(`No package.json for nx project ${project}`);
    return manifest;
  });
}
