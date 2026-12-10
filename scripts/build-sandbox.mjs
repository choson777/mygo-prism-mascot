#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const tpl = fs.readFileSync(path.join(root, 'sandbox/template.html'), 'utf8');
const scripts = [
  'src/mygo-assets.js',
  'src/mygo-bond-core.js',
  'src/mygo-dialogues-mygo.js',
  'src/mygo-dialogues-sb6657.js',
  'src/mygo-mascot-rig.js',
].map((rel) => {
  const code = fs.readFileSync(path.join(root, rel), 'utf8').replace(/<\/script>/gi, '<\\/script>');
  return `<script data-src="${rel}">\n${code}\n</script>`;
});

const out = tpl.replace('<!--__INLINE_SCRIPTS__-->', scripts.join('\n'));
const outPath = path.join(root, 'sandbox/index.html');
fs.writeFileSync(outPath, out, 'utf8');
console.log(`Built standalone sandbox -> ${outPath} (${(Buffer.byteLength(out) / 1024).toFixed(1)} KB)`);
