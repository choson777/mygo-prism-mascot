#!/usr/bin/env node
// One-Click Clean Rollback: restores all 4 exact byte-for-byte original Obsidian Prism mascot files!
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PRISM_DIR = process.env.OBSIDIAN_PRISM_DIR || path.join(os.homedir(), '.gemini', 'config', 'plugins', 'obsidian-prism');
const BACKUP_DIR = path.join(ROOT, 'backups');

const TARGETS = [
  { rel: 'dual-mascot-rig.js', backupName: 'dual-mascot-rig.orig.js' },
  { rel: 'vendor/prism-dock/dock-tab-mascot.js', backupName: 'dock-tab-mascot.orig.js' },
  { rel: 'vendor/prism-dock/dock-mascot-stage.js', backupName: 'dock-mascot-stage.orig.js' },
  { rel: 'src/runtime/mascot-codex-ui.js', backupName: 'mascot-codex-ui.orig.js' },
];

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

let restored = 0;
for (const item of TARGETS) {
  const origPath = path.join(BACKUP_DIR, item.backupName);
  const dstPath = path.join(PRISM_DIR, ...item.rel.split('/'));
  if (!fs.existsSync(origPath)) continue;
  const origBuf = fs.readFileSync(origPath);
  const tmpPath = `${dstPath}.restore-tmp`;
  fs.writeFileSync(tmpPath, origBuf);
  fs.renameSync(tmpPath, dstPath);
  restored += 1;
  console.log(`OK: Restored ${item.rel} (${(origBuf.length / 1024).toFixed(1)} KB, sha256=${sha256(origBuf).slice(0, 12)})`);
}

for (const cacheRel of ['.bundle-cache/ch-mascot.json', '.bundle-cache/ch-mascotBond.json', '.bundle-cache/ch-prismDock.json']) {
  const cp = path.join(PRISM_DIR, ...cacheRel.split('/'));
  if (fs.existsSync(cp) && fs.statSync(cp).isFile()) {
    try { fs.unlinkSync(cp); } catch {}
  }
}

if (!restored) {
  console.error(`No original backups found in ${BACKUP_DIR}. Nothing to restore.`);
  process.exit(1);
}
const cfgPath = path.join(PRISM_DIR, 'config.json');
if (fs.existsSync(cfgPath)) {
  try {
    const origRaw = fs.readFileSync(cfgPath, 'utf8');
    const cfg = JSON.parse(origRaw);
    const tmpLang = cfg.language === 'zh-CN' ? 'auto' : 'zh-CN';
    fs.writeFileSync(cfgPath, JSON.stringify({ ...cfg, language: tmpLang, lang: tmpLang }, null, 2) + '\n', 'utf8');
    setTimeout(() => { try { fs.writeFileSync(cfgPath, origRaw, 'utf8'); } catch {} }, 1500);
  } catch {}
}
console.log(`\nRestored ${restored} original Obsidian Prism files (triggered live PrismDaemon hot-refresh).`);
