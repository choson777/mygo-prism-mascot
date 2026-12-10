#!/usr/bin/env node
// Safe, Reversible Full-Suite Installer for Obsidian Prism:
// Atomically backs up and replaces all 4 MyGO x CRYCHIC mascot modules:
//   1. dual-mascot-rig.js                    (Ch10 roof rig + 78-frame pixel atlas + bridge)
//   2. vendor/prism-dock/dock-tab-mascot.js  (Ch20 Dock 'Mascot' tab — 7-char MyGO x CRYCHIC UI)
//   3. vendor/prism-dock/dock-mascot-stage.js(On-demand RiNG Livehouse 7-char pixel stage)
//   4. src/runtime/mascot-codex-ui.js        (Ch10.5 7-char 32-entry Bond & Codex modal)
// NEVER touches Antigravity composer toolbar, model picker, 512K vial, ui-runtime.js, style.css, or schema.cjs!
// NEVER kills or restarts Antigravity automatically.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PRISM_DIR = process.env.OBSIDIAN_PRISM_DIR || path.join(os.homedir(), '.gemini', 'config', 'plugins', 'obsidian-prism');
const BACKUP_DIR = path.join(ROOT, 'backups');
const MANIFEST = path.join(BACKUP_DIR, 'install-manifest.json');

const TARGETS = [
  {
    src: path.join(ROOT, 'dist', 'dual-mascot-rig.js'),
    rel: 'dual-mascot-rig.js',
    backupName: 'dual-mascot-rig.orig.js',
    marker: 'MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Drop-In Mascot Rig',
  },
  {
    src: path.join(ROOT, 'src', 'prism-dock-tab-mascot.js'),
    rel: 'vendor/prism-dock/dock-tab-mascot.js',
    backupName: 'dock-tab-mascot.orig.js',
    marker: 'MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Squad Panel',
  },
  {
    src: path.join(ROOT, 'src', 'prism-dock-mascot-stage.js'),
    rel: 'vendor/prism-dock/dock-mascot-stage.js',
    backupName: 'dock-mascot-stage.orig.js',
    marker: 'MyGO!!!!! x CRYCHIC 7-Member RiNG Livehouse Pixel Stage',
  },
  {
    src: path.join(ROOT, 'src', 'prism-mascot-codex-ui.js'),
    rel: 'src/runtime/mascot-codex-ui.js',
    backupName: 'mascot-codex-ui.orig.js',
    marker: 'MyGO!!!!! x CRYCHIC 7-Member Bond Level & 32-Entry Scene Codex UI',
  },
];

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

if (!fs.existsSync(path.join(PRISM_DIR, 'dual-mascot-rig.js'))) {
  console.error(`Obsidian Prism target directory not found: ${PRISM_DIR}`);
  process.exit(1);
}

fs.mkdirSync(BACKUP_DIR, { recursive: true });
const installed = [];

for (const item of TARGETS) {
  if (!fs.existsSync(item.src)) {
    console.error(`Missing source artifact: ${item.src}`);
    process.exit(1);
  }
  const dstPath = path.join(PRISM_DIR, ...item.rel.split('/'));
  if (!fs.existsSync(dstPath)) {
    console.warn(`SKIP (not present in this Prism version): ${item.rel}`);
    continue;
  }

  const curBuf = fs.readFileSync(dstPath);
  const nextBuf = fs.readFileSync(item.src);
  const origBackupPath = path.join(BACKUP_DIR, item.backupName);
  const isAlreadyMygo = curBuf.toString('utf8').includes(item.marker);

  if (!fs.existsSync(origBackupPath)) {
    if (isAlreadyMygo) {
      console.warn(`NOTE: ${item.rel} already patched and no original backup found at ${origBackupPath}; keeping existing state.`);
    } else {
      fs.writeFileSync(origBackupPath, curBuf);
      console.log(`Saved pristine original backup -> ${origBackupPath} (${(curBuf.length / 1024).toFixed(1)} KB)`);
    }
  }

  const tmpPath = `${dstPath}.mygo-tmp`;
  fs.writeFileSync(tmpPath, nextBuf);
  fs.renameSync(tmpPath, dstPath);

  installed.push({
    rel: item.rel,
    targetFile: dstPath,
    originalBackup: origBackupPath,
    originalSha256: fs.existsSync(origBackupPath) ? sha256(fs.readFileSync(origBackupPath)) : null,
    installedSha256: sha256(nextBuf),
    installedBytes: nextBuf.length,
  });
  console.log(`OK: Installed ${item.rel} (${(nextBuf.length / 1024).toFixed(1)} KB)`);
}

// Clear Obsidian Prism channel disk caches so daemon recompiles Ch10, Ch10.5, and Ch20 immediately!
let clearedCaches = 0;
const cacheRels = [
  '.bundle-cache/ch-mascot.json',
  '.bundle-cache/ch-mascotBond.json',
  '.bundle-cache/ch-prismDock.json',
  '.cache/bundle-cache.json',
  'sidecars/cache/bundle-cache.json',
];
for (const cacheRel of cacheRels) {
  const cp = path.join(PRISM_DIR, ...cacheRel.split('/'));
  if (fs.existsSync(cp) && fs.statSync(cp).isFile()) {
    try { fs.unlinkSync(cp); clearedCaches += 1; } catch {}
  }
}

fs.writeFileSync(MANIFEST, JSON.stringify({
  installedAt: new Date().toISOString(),
  prismDir: PRISM_DIR,
  files: installed,
  clearedCaches,
}, null, 2));

// Trigger live PrismDaemon hot-rebuild of Ch10 + Ch10.5 + Ch20 cleanly without restarting Antigravity!
const cfgPath = path.join(PRISM_DIR, 'config.json');
if (fs.existsSync(cfgPath)) {
  try {
    const origRaw = fs.readFileSync(cfgPath, 'utf8');
    const cfg = JSON.parse(origRaw);
    const tmpLang = cfg.language === 'zh-CN' ? 'auto' : 'zh-CN';
    fs.writeFileSync(cfgPath, JSON.stringify({ ...cfg, language: tmpLang, lang: tmpLang }, null, 2) + '\n', 'utf8');
    setTimeout(() => {
      try { fs.writeFileSync(cfgPath, origRaw, 'utf8'); } catch {}
      console.log('LIVE HOT-SWAP: Triggered PrismDaemon to recompile & hot-swap Ch10 + Ch10.5 + Ch20 in-place!');
    }, 1500);
  } catch {}
}

console.log(`\nALL DONE: Installed ${installed.length} MyGO!!!!! x CRYCHIC modules into Obsidian Prism (cleared ${clearedCaches} channel cache files).`);
console.log('NOTE: Original composer toolbar, model picker, 512K vial, ui-runtime.js, style.css, and schema.cjs were NOT modified.');
console.log('To see the new 7-character Dock UI + Livehouse Stage + Codex immediately: reload Antigravity window (Cmd+Shift+P -> Reload Window).');
console.log('To rollback all 4 files cleanly anytime: node scripts/restore-prism.mjs');
