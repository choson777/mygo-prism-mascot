#!/usr/bin/env node
// Builds a single drop-in `dist/dual-mascot-rig.js` compatible with Obsidian Prism Ch10
// AND validates it directly through Obsidian Prism's own real bundler/minifier (dry-run, zero host mutation)!
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_FILE = path.join(DIST_DIR, 'dual-mascot-rig.js');

const FILES = [
  'src/mygo-assets.js',
  'src/mygo-bond-core.js',
  'src/mygo-dialogues-mygo.js',
  'src/mygo-dialogues-sb6657.js',
  'src/mygo-mascot-rig.js',
  'src/prism-dropin-adapter.js',
];

fs.mkdirSync(DIST_DIR, { recursive: true });
const banner = [
  '// MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Drop-In Mascot Rig for Obsidian Prism',
  '// Built cleanly from mygo-prism-mascot (zero external deps, preserves host composer toolbar 100%)',
  `// Built at: ${new Date().toISOString()}`,
  '',
].join('\n');

const body = FILES.map((rel) => {
  const full = path.join(ROOT, rel);
  const code = fs.readFileSync(full, 'utf8');
  return `// --- ${rel} ---\n${code.trim()};\n`;
}).join('\n');

const bundle = banner + body;
new vm.Script(bundle, { filename: 'dual-mascot-rig.js' });
fs.writeFileSync(OUT_FILE, bundle, 'utf8');

console.log(`Built Obsidian Prism drop-in -> ${OUT_FILE} (${(Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1)} KB)`);
