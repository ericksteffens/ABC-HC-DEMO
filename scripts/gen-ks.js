/**
 * Generates a fresh Kaltura Genie KS before dev/build.
 * Reads KALTURA_ADMIN_SECRET from .env, calls session.start,
 * writes VITE_GENIE_KS to .env.local for Vite to pick up.
 *
 * Runs automatically via predev / prebuild in package.json.
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function readEnv(path) {
  if (!existsSync(path)) return {};
  const out = {};
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i < 0) continue;
    out[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
  return out;
}

function writeEnvKey(path, key, value) {
  const current = existsSync(path) ? readFileSync(path, 'utf8') : '';
  const lines = current.split('\n');
  const idx = lines.findIndex(l => l.startsWith(`${key}=`));
  if (idx >= 0) {
    lines[idx] = `${key}=${value}`;
  } else {
    lines.push(`${key}=${value}`);
  }
  writeFileSync(path, lines.join('\n').trimEnd() + '\n');
}

const env = readEnv(resolve(root, '.env'));
const secret = process.env.KALTURA_ADMIN_SECRET || env.KALTURA_ADMIN_SECRET;

if (!secret) {
  console.warn('[gen-ks] KALTURA_ADMIN_SECRET not found — skipping KS generation');
  process.exit(0);
}

console.log('[gen-ks] Generating fresh Genie KS for partner 6525062…');

const body = new URLSearchParams({
  secret,
  userId: 'demo-user',
  type: '2',
  partnerId: '6525062',
  expiry: '86400',
  privileges: 'setrole:PLAYBACK_BASE_ROLE,genieid:381785692',
  format: '1',
});

let ks;
try {
  const res = await fetch('https://www.kaltura.com/api_v3/service/session/action/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!res.ok) {
    console.error('[gen-ks] HTTP', res.status, await res.text());
    process.exit(1);
  }

  ks = await res.json();
} catch (err) {
  console.error('[gen-ks] Network error:', err.message);
  process.exit(1);
}

if (typeof ks !== 'string' || ks.length < 20) {
  console.error('[gen-ks] Unexpected API response:', ks);
  process.exit(1);
}

writeEnvKey(resolve(root, '.env.local'), 'VITE_GENIE_KS', ks);
console.log('[gen-ks] Fresh KS written to .env.local ✓');
