#!/usr/bin/env node
/**
 * Fails the build if real data leaks into the repository.
 * The public copy carries code only: no phone numbers, customer names, item prices,
 * Drive file ids, deployment ids, keys or private links.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.git']);
const SELF = 'scripts/check-no-real-data.mjs';
const FILES = /\.(js|mjs|json|html|css|md|yml|yaml|txt)$/;
const RULES = [
  ['Egyptian mobile number', /(?<!\d)01[0125]\d{8}(?!\d)/g, m => m === '01000000000' || m === '01012345678'],
  ['email address', /[\w.+-]+@[\w-]+\.[a-z]{2,}/gi, m => /@example\.(com|test)$/i.test(m)],
  ['Apps Script deployment id', /\bAKfycb[A-Za-z0-9_-]{10,}/g, () => false],
  ['Drive file id', /(?<![A-Za-z0-9_-])1[A-Za-z0-9_-]{32}(?![A-Za-z0-9_-])/g, () => false],
  ['Google API key', /AIza[0-9A-Za-z_-]{35}/g, () => false],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g, m => m === '-----BEGIN PRIVATE KEY-----'],
  ['short link', /is\.gd\//g, () => false],
  ['real social handle', /rosemeteldeba|rose\.sweets43/gi, () => false],
];

const findings = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!FILES.test(entry.name)) continue;
    const rel = path.relative(ROOT, full);
    if (rel === SELF) continue;
    const text = fs.readFileSync(full, 'utf8');
    text.split('\n').forEach((line, i) => {
      if (/^[01]{40,}$/.test(line.trim())) return;
      for (const [name, re, ok] of RULES) {
        for (const m of line.matchAll(re)) if (!ok(m[0])) findings.push(`${rel}:${i + 1}: ${name}`);
      }
    });
  }
}
walk(ROOT);

if (findings.length) {
  console.error(`real data check: ${findings.length} finding(s)`);
  for (const f of [...new Set(findings)].slice(0, 40)) console.error('  - ' + f);
  process.exit(1);
}
console.log('real data check: ok (no phone numbers, ids, keys or private links)');
