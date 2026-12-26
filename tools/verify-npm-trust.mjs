// Fails when npm would refuse to let this workflow run publish a release package.
//
// usage (GitHub Actions only, `id-token: write`): node tools/verify-npm-trust.mjs
//
// Makes the same OIDC exchange `npm publish` makes and discards the short-lived
// token. npm publish itself hides why an exchange failed, and by then the release
// commit and tags are already on main.
import { releasePackages } from './npm-packages.mjs';

const {
  ACTIONS_ID_TOKEN_REQUEST_URL: requestUrl,
  ACTIONS_ID_TOKEN_REQUEST_TOKEN: requestToken,
} = process.env;
if (!requestUrl || !requestToken) {
  console.error('No OIDC token: run in GitHub Actions with `id-token: write`.');
  process.exit(2);
}

async function idToken() {
  const url = new URL(requestUrl);
  url.searchParams.set('audience', 'npm:registry.npmjs.org');
  const response = await fetch(url, {
    headers: { authorization: `Bearer ${requestToken}` },
  });
  if (!response.ok) throw new Error(`GitHub OIDC answered ${response.status}`);
  return (await response.json()).value;
}

const refused = [];
for (const { name } of releasePackages()) {
  const response = await fetch(
    `https://registry.npmjs.org/-/npm/v1/oidc/token/exchange/package/${name.replace('/', '%2f')}`,
    { method: 'POST', headers: { authorization: `Bearer ${await idToken()}` } },
  );
  const body = await response.json().catch(() => ({}));
  if (response.ok && body.token) {
    console.log(`✓ ${name}`);
  } else {
    console.error(`✗ ${name}: ${response.status} ${body.message ?? ''}`);
    refused.push(name);
  }
}

if (refused.length) {
  console.error(`Run: node tools/npm-bootstrap.mjs ${refused.join(' ')}`);
  process.exit(1);
}
