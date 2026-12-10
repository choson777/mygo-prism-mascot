#!/usr/bin/env node
// Builds an offline, zero-GitHub, zero-dependency portable release ZIP
// containing ALL 4 MyGO!!!!! x CRYCHIC Obsidian Prism modules (Roof Rig + Dock UI + Livehouse Stage + 32-Entry Codex)
// for sharing via WeChat / Feishu / QQ / AirDrop / Netdisk.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RELEASE_ROOT = path.join(ROOT, 'release');
const PKG_NAME = 'mygo-prism-mascot-portable-v1';
const STAGE_DIR = path.join(RELEASE_ROOT, PKG_NAME);
const PAYLOAD_DIR = path.join(STAGE_DIR, 'payload');
const ZIP_PATH = path.join(RELEASE_ROOT, `${PKG_NAME}.zip`);

const BUNDLE_FILES = [
  { src: path.join(ROOT, 'dist', 'dual-mascot-rig.js'), name: 'dual-mascot-rig.js', prismRel: 'dual-mascot-rig.js' },
  { src: path.join(ROOT, 'src', 'prism-dock-tab-mascot.js'), name: 'dock-tab-mascot.js', prismRel: 'vendor/prism-dock/dock-tab-mascot.js' },
  { src: path.join(ROOT, 'src', 'prism-dock-mascot-stage.js'), name: 'dock-mascot-stage.js', prismRel: 'vendor/prism-dock/dock-mascot-stage.js' },
  { src: path.join(ROOT, 'src', 'prism-mascot-codex-ui.js'), name: 'mascot-codex-ui.js', prismRel: 'src/runtime/mascot-codex-ui.js' },
];

for (const f of BUNDLE_FILES) {
  if (!fs.existsSync(f.src)) {
    console.error(`Missing required bundle file: ${f.src}`);
    process.exit(1);
  }
}

fs.rmSync(STAGE_DIR, { recursive: true, force: true });
fs.rmSync(ZIP_PATH, { force: true });
fs.mkdirSync(PAYLOAD_DIR, { recursive: true });

for (const f of BUNDLE_FILES) {
  fs.copyFileSync(f.src, path.join(PAYLOAD_DIR, f.name));
}

// 1. Cross-platform Node installer (install.mjs)
const installMjs = `#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAYLOAD = path.join(__dirname, 'payload');
const BACKUP_DIR = path.join(__dirname, 'backups');

const ITEMS = [
  { file: 'dual-mascot-rig.js', rel: 'dual-mascot-rig.js', bak: 'dual-mascot-rig.orig.js', marker: 'MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Drop-In Mascot Rig' },
  { file: 'dock-tab-mascot.js', rel: 'vendor/prism-dock/dock-tab-mascot.js', bak: 'dock-tab-mascot.orig.js', marker: 'MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Squad Panel' },
  { file: 'dock-mascot-stage.js', rel: 'vendor/prism-dock/dock-mascot-stage.js', bak: 'dock-mascot-stage.orig.js', marker: 'MyGO!!!!! x CRYCHIC 7-Member RiNG Livehouse Pixel Stage' },
  { file: 'mascot-codex-ui.js', rel: 'src/runtime/mascot-codex-ui.js', bak: 'mascot-codex-ui.orig.js', marker: 'MyGO!!!!! x CRYCHIC 7-Member Bond Level & 32-Entry Scene Codex UI' },
];

const candidates = [
  process.env.OBSIDIAN_PRISM_DIR,
  path.join(os.homedir(), '.gemini', 'config', 'plugins', 'obsidian-prism'),
  path.join(os.homedir(), '.gemini', 'antigravity', 'plugins', 'obsidian-prism'),
].filter(Boolean);

const PRISM_DIR = candidates.find((d) => fs.existsSync(path.join(d, 'dual-mascot-rig.js')));
if (!PRISM_DIR) {
  console.error('❌ 未找到本机 Obsidian Prism 插件目录！请先安装 Obsidian Prism 插件。');
  process.exit(1);
}

fs.mkdirSync(BACKUP_DIR, { recursive: true });
let count = 0;
for (const it of ITEMS) {
  const src = path.join(PAYLOAD, it.file);
  const dst = path.join(PRISM_DIR, ...it.rel.split('/'));
  if (!fs.existsSync(dst)) continue;
  const curBuf = fs.readFileSync(dst);
  const bakPath = path.join(BACKUP_DIR, it.bak);
  const sideBak = \`\${dst}.mygo-orig-bak\`;
  const isMygo = curBuf.toString('utf8').includes(it.marker);
  if (!isMygo && !fs.existsSync(bakPath)) fs.writeFileSync(bakPath, curBuf);
  if (!isMygo && !fs.existsSync(sideBak)) fs.writeFileSync(sideBak, curBuf);
  const tmp = \`\${dst}.mygo-tmp\`;
  fs.writeFileSync(tmp, fs.readFileSync(src));
  fs.renameSync(tmp, dst);
  count += 1;
}

for (const rel of ['.bundle-cache/ch-mascot.json', '.bundle-cache/ch-mascotBond.json', '.bundle-cache/ch-prismDock.json']) {
  const cp = path.join(PRISM_DIR, ...rel.split('/'));
  if (fs.existsSync(cp)) try { fs.unlinkSync(cp); } catch {}
}

const cfgPath = path.join(PRISM_DIR, 'config.json');
if (fs.existsSync(cfgPath)) {
  try {
    const origRaw = fs.readFileSync(cfgPath, 'utf8');
    const cfg = JSON.parse(origRaw);
    const tmpLang = cfg.language === 'zh-CN' ? 'auto' : 'zh-CN';
    fs.writeFileSync(cfgPath, JSON.stringify({ ...cfg, language: tmpLang, lang: tmpLang }, null, 2) + '\\n', 'utf8');
    setTimeout(() => { try { fs.writeFileSync(cfgPath, origRaw, 'utf8'); } catch {} }, 1500);
  } catch {}
}

console.log(\`🎉 安装成功！已更新 \${count} 个模块（屋顶 7 人像素桌宠 + Prism Dock 专属面板 + Livehouse 舞台 + 32 项图鉴），并已触发实时热刷新。\`);
console.log('👉 请重载 Antigravity 窗口（Cmd+Shift+P / Ctrl+Shift+P -> Reload Window）即刻生效！');
`;
fs.writeFileSync(path.join(STAGE_DIR, 'install.mjs'), installMjs, 'utf8');

// 2. Cross-platform Node restorer (restore.mjs)
const restoreMjs = `#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKUP_DIR = path.join(__dirname, 'backups');
const ITEMS = [
  { rel: 'dual-mascot-rig.js', bak: 'dual-mascot-rig.orig.js' },
  { rel: 'vendor/prism-dock/dock-tab-mascot.js', bak: 'dock-tab-mascot.orig.js' },
  { rel: 'vendor/prism-dock/dock-mascot-stage.js', bak: 'dock-mascot-stage.orig.js' },
  { rel: 'src/runtime/mascot-codex-ui.js', bak: 'mascot-codex-ui.orig.js' },
];

const candidates = [
  process.env.OBSIDIAN_PRISM_DIR,
  path.join(os.homedir(), '.gemini', 'config', 'plugins', 'obsidian-prism'),
  path.join(os.homedir(), '.gemini', 'antigravity', 'plugins', 'obsidian-prism'),
].filter(Boolean);
const PRISM_DIR = candidates.find((d) => fs.existsSync(path.join(d, 'dual-mascot-rig.js')));
if (!PRISM_DIR) { console.error('❌ 未找到 Obsidian Prism 目录。'); process.exit(1); }

let count = 0;
for (const it of ITEMS) {
  const dst = path.join(PRISM_DIR, ...it.rel.split('/'));
  const src = [path.join(BACKUP_DIR, it.bak), \`\${dst}.mygo-orig-bak\`].find((p) => fs.existsSync(p));
  if (!src) continue;
  const tmp = \`\${dst}.restore-tmp\`;
  fs.writeFileSync(tmp, fs.readFileSync(src));
  fs.renameSync(tmp, dst);
  count += 1;
}

for (const rel of ['.bundle-cache/ch-mascot.json', '.bundle-cache/ch-mascotBond.json', '.bundle-cache/ch-prismDock.json']) {
  const cp = path.join(PRISM_DIR, ...rel.split('/'));
  if (fs.existsSync(cp)) try { fs.unlinkSync(cp); } catch {}
}

if (!count) { console.error('❌ 未找到原版备份文件。'); process.exit(1); }
console.log(\`✅ 已无损还原 \${count} 个原版 Obsidian Prism 文件！重载 Antigravity 窗口即恢复原版四宠。\`);
`;
fs.writeFileSync(path.join(STAGE_DIR, 'restore.mjs'), restoreMjs, 'utf8');

// 3. macOS Double-Click Installer (pure bash — zero Node/git/npm dependency!)
const macInstall = `#!/bin/bash
set -e
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PAYLOAD="$SCRIPT_DIR/payload"
BACKUP_DIR="$SCRIPT_DIR/backups"

echo "=================================================================="
echo "  MyGO!!!!! x CRYCHIC 7人像素桌宠 + 专属Dock UI · Obsidian Prism"
echo "=================================================================="
echo ""

if [ ! -f "$PAYLOAD/dual-mascot-rig.js" ]; then
  echo "❌ 缺少 payload 目录，请完整解压整个压缩包后再双击运行！"
  read -r -p "按回车键退出..."
  exit 1
fi

PRISM_DIR=""
for cand in "\${OBSIDIAN_PRISM_DIR:-}" "$HOME/.gemini/config/plugins/obsidian-prism" "$HOME/.gemini/antigravity/plugins/obsidian-prism"; do
  if [ -n "$cand" ] && [ -f "$cand/dual-mascot-rig.js" ]; then
    PRISM_DIR="$cand"
    break
  fi
done

if [ -z "$PRISM_DIR" ]; then
  echo "❌ 未检测到 Obsidian Prism 插件目录！"
  echo "   请先在 Antigravity 中安装并启用 Obsidian Prism，再重新双击本脚本。"
  echo ""
  read -r -p "按回车键退出..."
  exit 1
fi

mkdir -p "$BACKUP_DIR"

install_one() {
  local src_name="$1"
  local rel_path="$2"
  local bak_name="$3"
  local marker="$4"
  local dst="$PRISM_DIR/$rel_path"
  local bak="$BACKUP_DIR/$bak_name"
  local side_bak="$dst.mygo-orig-bak"
  [ -f "$dst" ] || return 0
  if ! grep -q "$marker" "$dst" 2>/dev/null; then
    [ -f "$bak" ] || cp "$dst" "$bak"
    [ -f "$side_bak" ] || cp "$dst" "$side_bak"
    echo "✅ 已备份原版 -> $bak_name"
  fi
  cp "$PAYLOAD/$src_name" "$dst.mygo-tmp"
  mv -f "$dst.mygo-tmp" "$dst"
  echo "🎸 已安装 -> $rel_path"
}

install_one "dual-mascot-rig.js"   "dual-mascot-rig.js"                     "dual-mascot-rig.orig.js"   "MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Drop-In Mascot Rig"
install_one "dock-tab-mascot.js"   "vendor/prism-dock/dock-tab-mascot.js"   "dock-tab-mascot.orig.js"   "MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Squad Panel"
install_one "dock-mascot-stage.js" "vendor/prism-dock/dock-mascot-stage.js" "dock-mascot-stage.orig.js" "MyGO!!!!! x CRYCHIC 7-Member RiNG Livehouse Pixel Stage"
install_one "mascot-codex-ui.js"   "src/runtime/mascot-codex-ui.js"         "mascot-codex-ui.orig.js"   "MyGO!!!!! x CRYCHIC 7-Member Bond Level & 32-Entry Scene Codex UI"

for rel in ".bundle-cache/ch-mascot.json" ".bundle-cache/ch-mascotBond.json" ".bundle-cache/ch-prismDock.json"; do
  [ -f "$PRISM_DIR/$rel" ] && rm -f "$PRISM_DIR/$rel" || true
done

# 唤醒运行中的 PrismDaemon 无损热重编全部通道（Ch10 / Ch10.5 / Ch20），改后 1.5 秒自动恢复原配置！
if [ -f "$PRISM_DIR/config.json" ] && command -v python3 >/dev/null 2>&1; then
  python3 - "$PRISM_DIR/config.json" <<'PYEOF' || true
import json, sys, time
p = sys.argv[1]
orig = open(p, 'r', encoding='utf-8').read()
cfg = json.loads(orig)
tmp = 'auto' if cfg.get('language') == 'zh-CN' else 'zh-CN'
cfg['language'] = tmp
cfg['lang'] = tmp
open(p, 'w', encoding='utf-8').write(json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')
time.sleep(1.5)
open(p, 'w', encoding='utf-8').write(orig)
PYEOF
fi

echo ""
echo "🎉 全部安装完成（含屋顶 7 人像素桌宠 + Prism Dock 专属面板 + Livehouse 舞台 + 32 项图鉴）！"
echo "🛡️ 原版输入框工具栏 / 模型选择器 / 512K 瓶子 100% 保持不动。"
echo ""
echo "👉 生效方式：重载 Antigravity 窗口（Command + Shift + P -> Reload Window），"
echo "   打开右侧 Obsidian Prism Dock 的「桌宠」页签即可选择 MyGO 5人 / CRYCHIC 白裙 / 全 7 人！"
echo ""
echo "💡 随时双击「还原原版-Mac双击.command」即可一键恢复最初的四宠原版。"
echo ""
read -r -p "按回车键关闭窗口..."
`;
const macInstallPath = path.join(STAGE_DIR, '安装-Mac双击.command');
fs.writeFileSync(macInstallPath, macInstall, 'utf8');
fs.chmodSync(macInstallPath, 0o755);

// 4. macOS Double-Click Restorer
const macRestore = `#!/bin/bash
set -e
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BACKUP_DIR="$SCRIPT_DIR/backups"

echo "========================================================"
echo "  Obsidian Prism 桌宠 · 一键还原四宠原版 (macOS)"
echo "========================================================"
echo ""

PRISM_DIR=""
for cand in "\${OBSIDIAN_PRISM_DIR:-}" "$HOME/.gemini/config/plugins/obsidian-prism" "$HOME/.gemini/antigravity/plugins/obsidian-prism"; do
  if [ -n "$cand" ] && [ -f "$cand/dual-mascot-rig.js" ]; then
    PRISM_DIR="$cand"
    break
  fi
done

if [ -z "$PRISM_DIR" ]; then
  echo "❌ 未检测到 Obsidian Prism 插件目录。"
  read -r -p "按回车键退出..."
  exit 1
fi

RESTORED=0
restore_one() {
  local rel_path="$1"
  local bak_name="$2"
  local dst="$PRISM_DIR/$rel_path"
  local src=""
  if [ -f "$BACKUP_DIR/$bak_name" ]; then
    src="$BACKUP_DIR/$bak_name"
  elif [ -f "$dst.mygo-orig-bak" ]; then
    src="$dst.mygo-orig-bak"
  fi
  if [ -n "$src" ]; then
    cp "$src" "$dst.restore-tmp"
    mv -f "$dst.restore-tmp" "$dst"
    echo "✅ 已还原 -> $rel_path"
    RESTORED=$((RESTORED + 1))
  fi
}

restore_one "dual-mascot-rig.js"                     "dual-mascot-rig.orig.js"
restore_one "vendor/prism-dock/dock-tab-mascot.js"   "dock-tab-mascot.orig.js"
restore_one "vendor/prism-dock/dock-mascot-stage.js" "dock-mascot-stage.orig.js"
restore_one "src/runtime/mascot-codex-ui.js"         "mascot-codex-ui.orig.js"

for rel in ".bundle-cache/ch-mascot.json" ".bundle-cache/ch-mascotBond.json" ".bundle-cache/ch-prismDock.json"; do
  [ -f "$PRISM_DIR/$rel" ] && rm -f "$PRISM_DIR/$rel" || true
done

if [ -f "$PRISM_DIR/config.json" ] && command -v python3 >/dev/null 2>&1; then
  python3 - "$PRISM_DIR/config.json" <<'PYEOF' || true
import json, sys, time
p = sys.argv[1]
orig = open(p, 'r', encoding='utf-8').read()
cfg = json.loads(orig)
tmp = 'auto' if cfg.get('language') == 'zh-CN' else 'zh-CN'
cfg['language'] = tmp
cfg['lang'] = tmp
open(p, 'w', encoding='utf-8').write(json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')
time.sleep(1.5)
open(p, 'w', encoding='utf-8').write(orig)
PYEOF
fi

if [ "$RESTORED" -eq 0 ]; then
  echo "❌ 未找到原版备份文件。"
  read -r -p "按回车键退出..."
  exit 1
fi

echo ""
echo "🎉 已无损还原 $RESTORED 个原版 Obsidian Prism 文件！"
echo "👉 重载 Antigravity 窗口（Command + Shift + P -> Reload Window）即恢复原版四宠。"
echo ""
read -r -p "按回车键关闭窗口..."
`;
const macRestorePath = path.join(STAGE_DIR, '还原原版-Mac双击.command');
fs.writeFileSync(macRestorePath, macRestore, 'utf8');
fs.chmodSync(macRestorePath, 0o755);

// 5. Windows Double-Click Installer (pure CMD — zero dependencies!)
const winInstall = [
  '@echo off',
  'chcp 65001 >nul',
  'setlocal enabledelayedexpansion',
  'set "SCRIPT_DIR=%~dp0"',
  'set "PAYLOAD=%SCRIPT_DIR%payload"',
  'set "BACKUP_DIR=%SCRIPT_DIR%backups"',
  '',
  'echo ==================================================================',
  'echo   MyGO!!!!! x CRYCHIC 7人像素桌宠 + 专属Dock UI · Obsidian Prism',
  'echo ==================================================================',
  'echo.',
  '',
  'if not exist "%PAYLOAD%\\dual-mascot-rig.js" (',
  '  echo [错误] 缺少 payload 目录，请先完整解压整个压缩包再双击运行！',
  '  pause',
  '  exit /b 1',
  ')',
  '',
  'set "PRISM_DIR="',
  'if defined OBSIDIAN_PRISM_DIR if exist "%OBSIDIAN_PRISM_DIR%\\dual-mascot-rig.js" set "PRISM_DIR=%OBSIDIAN_PRISM_DIR%"',
  'if not defined PRISM_DIR if exist "%USERPROFILE%\\.gemini\\config\\plugins\\obsidian-prism\\dual-mascot-rig.js" set "PRISM_DIR=%USERPROFILE%\\.gemini\\config\\plugins\\obsidian-prism"',
  'if not defined PRISM_DIR if exist "%USERPROFILE%\\.gemini\\antigravity\\plugins\\obsidian-prism\\dual-mascot-rig.js" set "PRISM_DIR=%USERPROFILE%\\.gemini\\antigravity\\plugins\\obsidian-prism"',
  '',
  'if not defined PRISM_DIR (',
  '  echo [错误] 未检测到 Obsidian Prism 插件目录！请先在 Antigravity 中安装 Obsidian Prism。',
  '  pause',
  '  exit /b 1',
  ')',
  '',
  'if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"',
  '',
  'call :inst "dual-mascot-rig.js"   "dual-mascot-rig.js"                     "dual-mascot-rig.orig.js"   "MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Drop-In Mascot Rig"',
  'call :inst "dock-tab-mascot.js"   "vendor\\prism-dock\\dock-tab-mascot.js"   "dock-tab-mascot.orig.js"   "MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Squad Panel"',
  'call :inst "dock-mascot-stage.js" "vendor\\prism-dock\\dock-mascot-stage.js" "dock-mascot-stage.orig.js" "MyGO!!!!! x CRYCHIC 7-Member RiNG Livehouse Pixel Stage"',
  'call :inst "mascot-codex-ui.js"   "src\\runtime\\mascot-codex-ui.js"         "mascot-codex-ui.orig.js"   "MyGO!!!!! x CRYCHIC 7-Member Bond Level & 32-Entry Scene Codex UI"',
  '',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-mascot.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-mascot.json" >nul 2>&1',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-mascotBond.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-mascotBond.json" >nul 2>&1',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-prismDock.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-prismDock.json" >nul 2>&1',
  '',
  'echo.',
  'echo [安装成功] 屋顶 7 人像素桌宠 + Prism Dock 专属面板 + Livehouse 舞台 + 32 项图鉴已全部就位！',
  'echo [安全说明] 原版工具栏 / 模型选择器 / 512K 瓶子 100%% 保持不动。',
  'echo 请重载 Antigravity 窗口（Ctrl + Shift + P -^> Reload Window）即刻生效！',
  'echo.',
  'pause',
  'exit /b 0',
  '',
  ':inst',
  'set "DST=%PRISM_DIR%\\%~2"',
  'if not exist "%DST%" goto :eof',
  'findstr /C:"%~4" "%DST%" >nul 2>&1',
  'if errorlevel 1 (',
  '  if not exist "%BACKUP_DIR%\\%~3" copy /Y "%DST%" "%BACKUP_DIR%\\%~3" >nul',
  '  if not exist "%DST%.mygo-orig-bak" copy /Y "%DST%" "%DST%.mygo-orig-bak" >nul',
  ')',
  'copy /Y "%PAYLOAD%\\%~1" "%DST%" >nul',
  'echo   [OK] %~2',
  'goto :eof',
].join('\r\n');
fs.writeFileSync(path.join(STAGE_DIR, '安装-Windows双击.bat'), winInstall, 'utf8');

// 6. Windows Double-Click Restorer
const winRestore = [
  '@echo off',
  'chcp 65001 >nul',
  'setlocal enabledelayedexpansion',
  'set "SCRIPT_DIR=%~dp0"',
  'set "BACKUP_DIR=%SCRIPT_DIR%backups"',
  '',
  'echo ========================================================',
  'echo   Obsidian Prism 桌宠 · 一键还原四宠原版 (Windows)',
  'echo ========================================================',
  'echo.',
  '',
  'set "PRISM_DIR="',
  'if defined OBSIDIAN_PRISM_DIR if exist "%OBSIDIAN_PRISM_DIR%\\dual-mascot-rig.js" set "PRISM_DIR=%OBSIDIAN_PRISM_DIR%"',
  'if not defined PRISM_DIR if exist "%USERPROFILE%\\.gemini\\config\\plugins\\obsidian-prism\\dual-mascot-rig.js" set "PRISM_DIR=%USERPROFILE%\\.gemini\\config\\plugins\\obsidian-prism"',
  'if not defined PRISM_DIR if exist "%USERPROFILE%\\.gemini\\antigravity\\plugins\\obsidian-prism\\dual-mascot-rig.js" set "PRISM_DIR=%USERPROFILE%\\.gemini\\antigravity\\plugins\\obsidian-prism"',
  '',
  'if not defined PRISM_DIR (',
  '  echo [错误] 未检测到 Obsidian Prism 插件目录。',
  '  pause',
  '  exit /b 1',
  ')',
  '',
  'call :rest "dual-mascot-rig.js"                     "dual-mascot-rig.orig.js"',
  'call :rest "vendor\\prism-dock\\dock-tab-mascot.js"   "dock-tab-mascot.orig.js"',
  'call :rest "vendor\\prism-dock\\dock-mascot-stage.js" "dock-mascot-stage.orig.js"',
  'call :rest "src\\runtime\\mascot-codex-ui.js"         "mascot-codex-ui.orig.js"',
  '',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-mascot.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-mascot.json" >nul 2>&1',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-mascotBond.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-mascotBond.json" >nul 2>&1',
  'if exist "%PRISM_DIR%\\.bundle-cache\\ch-prismDock.json" del /F /Q "%PRISM_DIR%\\.bundle-cache\\ch-prismDock.json" >nul 2>&1',
  '',
  'echo.',
  'echo [还原成功] 已无损恢复为原版 Obsidian Prism 四宠！请重载 Antigravity 窗口生效。',
  'pause',
  'exit /b 0',
  '',
  ':rest',
  'set "DST=%PRISM_DIR%\\%~1"',
  'if exist "%BACKUP_DIR%\\%~2" ( copy /Y "%BACKUP_DIR%\\%~2" "%DST%" >nul & echo   [OK] %~1 & goto :eof )',
  'if exist "%DST%.mygo-orig-bak" ( copy /Y "%DST%.mygo-orig-bak" "%DST%" >nul & echo   [OK] %~1 & goto :eof )',
  'goto :eof',
].join('\r\n');
fs.writeFileSync(path.join(STAGE_DIR, '还原原版-Windows双击.bat'), winRestore, 'utf8');

// 7. Friendly Chinese README (使用说明.txt)
const readmeTxt = `================================================================
  MyGO!!!!! × CRYCHIC 7 人真像素桌宠 · Obsidian Prism 完整替换包
================================================================

【简介】
免 GitHub、免联网、零依赖（无需 git / npm / Node），一键把 Antigravity 插件
「Obsidian Prism」的桌宠本体、Dock 控制面板、选人舞台与羁绊图鉴全部升级为：
  • 全 7 人真像素精灵（78 帧无损 WebP + 原作专属乐器）
    高松灯 / 千早爱音 / 要乐奈 / 长崎爽世 / 椎名立希 / 丰川祥子 / 若叶睦
  • 专属 Prism Dock「桌宠」面板：MyGO 5人 / CRYCHIC 白裙 5人 / 全 7 人预设 + 精致 40px 迷你尺寸（与原版等高不挡代码）+ 7 人单人自由点名 + 服装时代切换
  • 专属 RiNG Livehouse 7 人像素选人舞台 + 32 项名场面羁绊图鉴
  • 144 套暗黑出圈邦邦梗剧本 + 扯头发互撕 + 对话弹出像素梗道具 + 叠叠乐整串同移 + 保龄球连环撞 + Queue 顶飞 + 侧边对话跨屏抛飞
  • 一键秒开关：屋顶右下角极简「× / 🐧」按钮、右键角色「😴 收起」、或全局快捷键 Option+Shift+M（Win: Alt+Shift+M），收起后 0% CPU 休眠
  • 100% 保持原版输入框工具栏、模型选择器与 512K 瓶子不动，自动备份原版，随时一键还原。

----------------------------------------------------------------
【一、安装步骤（先完整解压整个压缩包！）】
■ macOS：双击「安装-Mac双击.command」
  （首次若提示“无法验证开发者”，右键 -> 打开即可，或在终端执行 bash "安装-Mac双击.command"）
■ Windows：双击「安装-Windows双击.bat」
■ 终端通用：node install.mjs

【二、如何生效】
安装完成后，按 Cmd+Shift+P（Windows: Ctrl+Shift+P）执行 Reload Window 重载 Antigravity 窗口，
打开右侧 Obsidian Prism Dock 的「桌宠」页签，点击「🎸 MyGO!!!!! 5人」或「🌸 CRYCHIC 白裙 5人」即可！

【三、随时一键还原四宠原版】
■ macOS：双击「还原原版-Mac双击.command」
■ Windows：双击「还原原版-Windows双击.bat」
■ 终端通用：node restore.mjs
`;
fs.writeFileSync(path.join(STAGE_DIR, '使用说明.txt'), readmeTxt, 'utf8');

execFileSync('zip', ['-r', '-9', '-q', ZIP_PATH, PKG_NAME], { cwd: RELEASE_ROOT });
const zipStat = fs.statSync(ZIP_PATH);
console.log(`Built full 4-module portable release -> ${STAGE_DIR}`);
console.log(`Built full 4-module offline ZIP      -> ${ZIP_PATH} (${(zipStat.size / 1024).toFixed(1)} KB)`);
