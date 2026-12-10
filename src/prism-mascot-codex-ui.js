// MyGO!!!!! x CRYCHIC 7-Member Bond Level & 32-Entry Scene Codex UI for Obsidian Prism
// Drop-in replacement for src/runtime/mascot-codex-ui.js (0 innerHTML, 0 idle rAF)
(function (root, factory) {
  const api = factory(root);
  if (root && typeof root === 'object') root.__agPrismMascotCodexUi = api;
  if (typeof window !== 'undefined' && window && window !== root) window.__agPrismMascotCodexUi = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function (G) {
  'use strict';

  const STYLE_ID = 'ag-prism-mascot-codex-css';
  const STORAGE_KEY = 'mygo-prism:mascot-bond-v2';
  const EVENT_NAME = 'ag-prism:mascot-bond-updated';

  const PET_META = Object.freeze([
    { kind: 'tomori', name: '高松灯', role: '主唱', hex: '#77BBDD' },
    { kind: 'anon', name: '千早爱音', role: '吉他', hex: '#FF8899' },
    { kind: 'raana', name: '要乐奈', role: '主音', hex: '#4ADE80' },
    { kind: 'soyo', name: '长崎爽世', role: '贝斯', hex: '#EAB308' },
    { kind: 'taki', name: '椎名立希', role: '鼓手', hex: '#818CF8' },
    { kind: 'sakiko', name: '丰川祥子', role: '键盘', hex: '#60A5FA' },
    { kind: 'mutsumi', name: '若叶睦', role: '七弦', hex: '#6EE7B7' },
  ]);

  const FB_LEVELS = Object.freeze([
    { lv: 1, minXp: 0, title: '迷路之人' },
    { lv: 2, minXp: 30, title: '临时排练' },
    { lv: 3, minXp: 90, title: '共享创可贴' },
    { lv: 4, minXp: 200, title: '迷子同伴' },
    { lv: 5, minXp: 360, title: '一辈子组乐队' },
  ]);

  const CAT_DEFS = Object.freeze([
    { cat: 'direct', title: '直接互动与投喂' },
    { cat: 'drama', title: '乐队名场面 & 修罗场彩蛋' },
    { cat: 'workflow', title: '开发工作流联动' },
  ]);

  const FB_CATALOG = Object.freeze([
    { id: 'poke', cat: 'direct', xp: 4, title: '轻戳回应', hint: '点击任意成员观察她们的专属反应曲线' },
    { id: 'pet', cat: 'direct', xp: 6, title: '温柔摸头', hint: '长按角色超过 0.35 秒触发抚摸反馈' },
    { id: 'feed_favorite', cat: 'direct', xp: 14, title: '本命投喂', hint: '右键投喂角色最爱的物件' },
    { id: 'feed_parfait', cat: 'direct', xp: 10, title: '抹茶芭菲时间', hint: '右键投喂抹茶芭菲' },
    { id: 'cucumber_reject', cat: 'direct', xp: 20, title: '黄瓜拒收现场', hint: '给长崎爽世投喂新鲜黄瓜', secret: true, clue: '把某种绿色蔬菜递给某位贝斯手试试看…', species: ['soyo'] },
    { id: 'customer_service', cat: 'direct', xp: 22, title: '客服小祥破防现场', hint: '给祥子递上「客服耳机」或在输入框输入「客服/打工」', secret: true, clue: '高贵的大小姐放学后似乎有一份绝密兼职…', species: ['sakiko'] },
    { id: 'toss_angry', cat: 'direct', xp: 5, title: '抛飞破防', hint: '短时间内连续甩抛同一位成员 3 次' },
    { id: 'sleep_wake', cat: 'direct', xp: 5, title: '唤醒打盹', hint: '叫醒正在打盹发呆的成员' },
    { id: 'pair_dialogue', cat: 'drama', xp: 10, title: '排练室对视闲聊', hint: '拖动一位成员到同伴身边或等她们散步相遇触发双人对话' },
    { id: 'rain_farewell', cat: 'drama', xp: 22, title: '满脑子都只想着自己呢', hint: '触发爽世×祥子「什么都愿意做」世纪雨中名场面', secret: true, clue: '当爽世在雨中说出「只要是我能做的…」', species: ['soyo', 'sakiko'] },
    { id: 'crychic_memory', cat: 'drama', xp: 18, title: '昔日的白裙', hint: '切换到 CRYCHIC 白裙时代感受反差回忆' },
    { id: 'haruhikage_shock', cat: 'drama', xp: 25, title: '为什么要演奏春日影？！', hint: '在输入框敲下「春日影」触发名场面', secret: true, clue: '在输入框里敲下那首绝对不能随便演奏的歌名…' },
    { id: 'lifetime_band', cat: 'drama', xp: 18, title: '沉重的一辈子', hint: '输入「一辈子」触发灯的沉重重力对白', secret: true, clue: '说出高松灯最沉重也最真诚的那三个字…' },
    { id: 'tomori_pebble', cat: 'drama', xp: 12, title: '奇怪的收集癖', hint: '灯拿出创可贴、圆石头、潮虫向同伴分享', species: ['tomori'] },
    { id: 'live_encore', cat: 'drama', xp: 15, title: 'Live 合奏时间', hint: '触发全员进入原作专属乐器演奏模式' },
    { id: 'mini_critters', cat: 'drama', xp: 10, title: '名场面梗道具彩蛋', hint: '对话讲到梗时弹出或拍飞像素梗道具' },
    { id: 'hair_pull', cat: 'drama', xp: 20, title: '扯头发修罗场', hint: '触发暗黑重力对白中的扯头发互撕名场面', secret: true, clue: '当修罗场彻底失控、有人忍不住动手抓头发时…' },
    { id: 'cross_throw', cat: 'drama', xp: 16, title: '跨对话空投快递', hint: '把成员从侧边对话直接拖拽或抛飞进主对话屋顶' },
    { id: 'bowling_strike', cat: 'drama', xp: 15, title: '保龄球连环撞', hint: '猛力甩飞一位成员撞向同伴触发多米诺连环撞击' },
    { id: 'taki_guard', cat: 'drama', xp: 16, title: '护灯狂魔上线', hint: '触发椎名立希护灯互动', species: ['taki', 'tomori'] },
    { id: 'anon_london', cat: 'drama', xp: 16, title: '紧急逃往英国', hint: '触发千早爱音「气氛太重我要回伦敦啦」名场面', species: ['anon'] },
    { id: 'raana_cat', cat: 'drama', xp: 18, title: '有趣的女人 / 液体猫', hint: '给要乐奈投喂抹茶芭菲或看她原地变成液态猫', species: ['raana'] },
    { id: 'mutsumi_cucumber', cat: 'drama', xp: 22, title: '从未觉得乐队开心过', hint: '触发若叶睦向长崎爽世递黄瓜名场面', secret: true, clue: '当沉默的吉他手默默递出一根黄瓜时…', species: ['mutsumi', 'soyo'] },
    { id: 'typing_punct', cat: 'workflow', xp: 3, title: '歌词与标点共鸣', hint: '在输入框敲字并在末尾加上 ? 或 !' },
    { id: 'send_salute', cat: 'workflow', xp: 4, title: '排练开始', hint: '发送消息时值班 C 位成员回应' },
    { id: 'slash_theater', cat: 'workflow', xp: 8, title: '斜杠排练剧场', hint: '输入 /plan /compact /boost /grill-me /schedule 等斜杠指令' },
    { id: 'camp_handoff', cat: 'workflow', xp: 5, title: '值班 C 位交接', hint: '切换模型阵营触发成员接力' },
    { id: 'code_copied', cat: 'workflow', xp: 5, title: '乐谱抄录完成', hint: '复制代码块时成员轻声回应' },
    { id: 'files_changed', cat: 'workflow', xp: 5, title: '曲谱修改围观', hint: 'AI 编辑工作区文件时成员认真查看' },
    { id: 'task_complete', cat: 'workflow', xp: 8, title: '演出顺利收尾', hint: '等待一次 AI 流式生成顺利完成' },
    { id: 'band_crisis', cat: 'workflow', xp: 8, title: '乐队解散危机', hint: 'AI 报错或上下文瓶子飙红触发全员紧张剧场' },
    { id: 'queue_punt', cat: 'workflow', xp: 12, title: '排队框弹射起步', hint: '弹出 Queue 排队框把屋顶成员突然顶飞' },
  ]);

  const CODEX_CSS = [
    '.ag-cs-codex-toggle{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:600;border:1px solid var(--ag-cs-border,rgba(148,163,184,.28));background:var(--ag-cs-surface-2,rgba(148,163,184,.1));color:inherit;cursor:pointer;font-variant-numeric:tabular-nums;}',
    '.ag-cs-codex-panel{display:flex;flex-direction:column;gap:10px;min-width:0;}',
    '.ag-cs-codex-hint{font-size:11px;line-height:1.4;opacity:.78;margin:0;}',
    '.ag-cs-codex-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
    '.ag-cs-codex-toolbar-right{display:inline-flex;align-items:center;gap:6px;}',
    '.ag-cs-codex-filter-btn{padding:2px 9px;border-radius:999px;font-size:11px;font-weight:600;border:1px solid var(--ag-cs-border,rgba(148,163,184,.24));background:transparent;color:inherit;cursor:pointer;}',
    '.ag-cs-codex-filter-btn[aria-pressed="true"]{border-color:var(--ag-cs-accent,#77BBDD);background:rgba(119,187,221,.18);}',
    '.ag-cs-codex-pets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;}@media (max-width:560px){.ag-cs-codex-pets{grid-template-columns:repeat(2,minmax(0,1fr));}}',
    '.ag-cs-codex-pet{display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:9px;border:1px solid var(--ag-cs-border,rgba(148,163,184,.24));background:var(--ag-cs-surface-2,rgba(148,163,184,.06));color:inherit;cursor:pointer;text-align:left;min-width:0;}',
    '.ag-cs-codex-pet[data-selected="1"]{border-color:var(--ag-cs-accent,#77BBDD);background:rgba(119,187,221,.14);}',
    '.ag-cs-codex-pet-top{display:flex;align-items:center;justify-content:space-between;gap:4px;width:100%;}',
    '.ag-cs-codex-pet-left{display:flex;align-items:center;gap:5px;min-width:0;}',
    '.ag-cs-codex-pet-dot{width:7px;height:7px;border-radius:2px;flex-shrink:0;}',
    '.ag-cs-codex-pet-name{font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.ag-cs-codex-pet-lv{font-size:10px;font-weight:700;white-space:nowrap;opacity:.9;}',
    '.ag-cs-codex-pet-tier{display:flex;align-items:center;justify-content:space-between;font-size:10px;opacity:.78;font-variant-numeric:tabular-nums;}',
    '.ag-cs-codex-bar{height:4px;width:100%;border-radius:999px;background:rgba(148,163,184,.2);overflow:hidden;}',
    '.ag-cs-codex-bar-fill{height:100%;border-radius:999px;transition:width 180ms ease;}',
    '.ag-cs-codex-cats{display:flex;flex-direction:column;gap:8px;}',
    '.ag-cs-codex-cat{display:flex;flex-direction:column;gap:6px;}',
    '.ag-cs-codex-cat-hdr{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;font-weight:700;opacity:.88;font-variant-numeric:tabular-nums;}',
    '.ag-cs-codex-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;}@media (max-width:560px){.ag-cs-codex-grid{grid-template-columns:1fr;}}',
    '.ag-cs-codex-entry{display:flex;flex-direction:column;gap:4px;padding:7px 9px;border-radius:9px;border:1px solid var(--ag-cs-border,rgba(148,163,184,.2));background:var(--ag-cs-surface-2,rgba(148,163,184,.05));min-width:0;}',
    '.ag-cs-codex-entry[data-discovered="0"]{opacity:.72;}',
    '.ag-cs-codex-entry[data-discovered="1"]{border-color:rgba(16,185,129,.45);}',
    '.ag-cs-codex-entry-top{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
    '.ag-cs-codex-entry-left{display:flex;align-items:center;gap:5px;min-width:0;}',
    '.ag-cs-codex-entry-mark{font-size:11px;font-weight:700;}',
    '.ag-cs-codex-entry-title{font-size:11.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.ag-cs-codex-entry-pill{font-size:10px;font-weight:600;padding:1px 6px;border-radius:999px;border:1px solid var(--ag-cs-border,rgba(148,163,184,.24));font-variant-numeric:tabular-nums;flex-shrink:0;}',
    '.ag-cs-codex-entry-desc{font-size:10.5px;line-height:1.35;opacity:.78;}',
    '.ag-cs-codex-entry-sps{display:flex;align-items:center;gap:4px;margin-top:1px;}',
    '.ag-cs-codex-sp-dot{width:6px;height:6px;border-radius:2px;}',
    '.ag-cs-codex-backdrop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(9,11,18,.62);}',
    '.ag-cs-codex-dialog{width:min(700px,100%);max-height:min(84vh,760px);display:flex;flex-direction:column;border-radius:14px;border:1px solid var(--ag-prism-codex-border,rgba(148,163,184,.28));background:var(--ag-prism-codex-bg,#12151f);color:var(--ag-prism-codex-fg,#e5e7eb);box-shadow:0 20px 48px rgba(0,0,0,.45);overflow:hidden;}',
    '.ag-cs-codex-dialog-hdr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid var(--ag-prism-codex-border,rgba(148,163,184,.2));}',
    '.ag-cs-codex-dialog-title{font-size:13.5px;font-weight:700;margin:0;}',
    '.ag-cs-codex-close-btn{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 8px;border-radius:999px;border:1px solid var(--ag-cs-border,rgba(148,163,184,.26));background:transparent;color:inherit;font-size:12px;font-weight:600;cursor:pointer;}',
    '.ag-cs-codex-dialog-body{padding:14px 16px;overflow-y:auto;}',
    '.ag-cs-codex-modal-body{min-width:0;}',
  ].join('\n');

  const styleRefCounts = new WeakMap();
  const activeInstances = new Set();
  const sa = (el, k, v = '') => el?.setAttribute?.(k, String(v));
  const ra = (el, k) => el?.removeAttribute?.(k);

  // ALWAYS prioritize our 7-char MyGO bond core over legacy 4-pet Prism bond core!
  const resolveBondMod = (win) =>
    win?.__mygoMascotBond || G.__mygoMascotBond || win?.__agDualMascotRig?.bond || G.__agDualMascotRig?.bond || null;

  const normalizePetFilter = (pet) => (!pet || pet === 'all') ? null : (PET_META.some((m) => m.kind === pet) ? pet : null);

  const fbResolveLevel = (xpRaw) => {
    const xp = Math.max(0, Math.floor(Number(xpRaw) || 0));
    let cur = FB_LEVELS[0];
    let next = FB_LEVELS[1] || null;
    for (let i = 0; i < FB_LEVELS.length; i++) {
      if (xp >= FB_LEVELS[i].minXp) { cur = FB_LEVELS[i]; next = FB_LEVELS[i + 1] || null; }
    }
    const nextMinXp = next ? next.minXp : null;
    const progress = nextMinXp ? Math.max(0, Math.min(1, (xp - cur.minXp) / (nextMinXp - cur.minXp))) : 1;
    return { lv: cur.lv, title: cur.title, minXp: cur.minXp, nextMinXp, xp, progress };
  };

  const fbReadSnapshot = (win) => {
    const pets = {};
    for (const m of PET_META) pets[m.kind] = { xp: 0 };
    const codex = {};
    try {
      const ls = win?.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
      const raw = ls?.getItem?.(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        if (parsed.pets && typeof parsed.pets === 'object') {
          for (const m of PET_META) {
            const v = Number(parsed.pets[m.kind]?.xp);
            if (Number.isFinite(v) && v > 0) pets[m.kind].xp = Math.floor(v);
          }
        }
        if (parsed.codex && typeof parsed.codex === 'object') {
          for (const [id, rec] of Object.entries(parsed.codex)) {
            if (rec && typeof rec === 'object') {
              const n = Math.max(0, Math.floor(Number(rec.n) || 0));
              const p = Array.isArray(rec.p) ? rec.p.filter((x) => PET_META.some((m) => m.kind === x)) : [];
              if (n > 0 || p.length > 0) codex[id] = { n, p };
            }
          }
        }
      }
    } catch {}
    return { v: 2, pets, codex };
  };

  const getCatalogAndData = (win, snapOverride) => {
    const bondMod = resolveBondMod(win);
    const catalog = Array.isArray(bondMod?.CODEX_CATALOG) && bondMod.CODEX_CATALOG.length ? bondMod.CODEX_CATALOG : FB_CATALOG;
    const rawSnap = (snapOverride && snapOverride.pets && snapOverride.codex)
      ? snapOverride
      : (typeof bondMod?.readSnapshot === 'function' ? bondMod.readSnapshot(win) : fbReadSnapshot(win));
    const resolveLv = typeof bondMod?.resolveBondLevel === 'function' ? bondMod.resolveBondLevel : fbResolveLevel;
    return { catalog, resolveLv, pets: rawSnap?.pets || {}, codex: rawSnap?.codex || {} };
  };

  const ensureStyleInRoot = (doc, rootTarget) => {
    if (!doc || !rootTarget) return;
    const isShadow = rootTarget !== doc;
    const host = isShadow ? rootTarget : doc.head;
    if (!host || typeof host.appendChild !== 'function') return;
    styleRefCounts.set(rootTarget, (styleRefCounts.get(rootTarget) || 0) + 1);
    const existing = isShadow
      ? (typeof rootTarget.querySelector === 'function' ? rootTarget.querySelector(`#${STYLE_ID}`) : null)
      : (typeof doc.getElementById === 'function' ? doc.getElementById(STYLE_ID) : null);
    if (existing) return;
    const st = doc.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CODEX_CSS;
    host.appendChild(st);
  };

  const releaseStyleInRoot = (doc, rootTarget, force = false) => {
    if (!rootTarget) return;
    const next = force ? 0 : Math.max(0, (styleRefCounts.get(rootTarget) || 0) - 1);
    if (next > 0) { styleRefCounts.set(rootTarget, next); return; }
    styleRefCounts.delete(rootTarget);
    try {
      const st = rootTarget !== doc
        ? (typeof rootTarget.querySelector === 'function' ? rootTarget.querySelector(`#${STYLE_ID}`) : null)
        : (doc && typeof doc.getElementById === 'function' ? doc.getElementById(STYLE_ID) : null);
      st?.remove?.();
    } catch {}
  };

  const resolveShadowRoot = (doc, node) => {
    try {
      const rn = typeof node?.getRootNode === 'function' ? node.getRootNode() : null;
      return rn && rn !== doc && rn.host && typeof rn.appendChild === 'function' ? rn : null;
    } catch { return null; }
  };

  const makeDomHelpers = (doc) => ({
    mk: (tag, cls, txt) => {
      const el = doc.createElement(tag);
      if (cls) el.className = cls;
      if (txt !== undefined) el.textContent = String(txt);
      return el;
    },
    ap: (p, ...cs) => { for (const c of cs) if (c) p.appendChild(c); return p; },
  });

  const buildCodexContent = ({ doc, win, showHint, showClose, onClose }) => {
    const { mk, ap } = makeDomHelpers(doc);
    const rootEl = mk('div', 'ag-cs-codex-panel');
    sa(rootEl, 'data-ag-mascot-codex-panel', '1');

    const hintEl = showHint ? mk('p', 'ag-cs-codex-hint', '点击成员卡片可按角色筛选，和屋顶上的 MyGO!!!!! × CRYCHIC 成员互动即可解锁全部 32 项名场面彩蛋！') : null;
    const toolbar = mk('div', 'ag-cs-codex-toolbar');
    const allFilterBtn = mk('button', 'ag-cs-codex-filter-btn', '全员 7 人');
    allFilterBtn.type = 'button';
    const toolbarRight = mk('div', 'ag-cs-codex-toolbar-right');
    const sumCountPill = mk('span', 'ag-cs-codex-toggle');
    ap(toolbarRight, sumCountPill);
    let closeBtn = null;
    if (showClose && typeof onClose === 'function') {
      closeBtn = mk('button', 'ag-cs-codex-close-btn', '关闭');
      closeBtn.type = 'button';
      ap(toolbarRight, closeBtn);
    }
    ap(toolbar, allFilterBtn, toolbarRight);

    const petsRow = mk('div', 'ag-cs-codex-pets');
    const petCardRefs = {};
    for (const meta of PET_META) {
      const card = mk('button', 'ag-cs-codex-pet');
      card.type = 'button';
      sa(card, 'data-ag-codex-pet', meta.kind);
      const dot = mk('span', 'ag-cs-codex-pet-dot');
      if (dot.style) dot.style.background = meta.hex;
      const nm = mk('span', 'ag-cs-codex-pet-name', meta.name);
      const lvEl = mk('span', 'ag-cs-codex-pet-lv');
      const top = ap(mk('div', 'ag-cs-codex-pet-top'), ap(mk('div', 'ag-cs-codex-pet-left'), dot, nm), lvEl);
      const tierName = mk('span');
      const xpText = mk('span');
      const tierEl = ap(mk('div', 'ag-cs-codex-pet-tier'), tierName, xpText);
      const barFill = mk('div', 'ag-cs-codex-bar-fill');
      if (barFill.style) { barFill.style.background = meta.hex; barFill.style.width = '0%'; }
      ap(card, top, tierEl, ap(mk('div', 'ag-cs-codex-bar'), barFill));
      ap(petsRow, card);
      petCardRefs[meta.kind] = { card, nm, lvEl, tierName, xpText, barFill };
    }

    const catsWrap = mk('div', 'ag-cs-codex-cats');
    const catRefs = {};
    for (const cd of CAT_DEFS) {
      const secEl = mk('div', 'ag-cs-codex-cat');
      const secTitle = mk('span', '', cd.title);
      const secProg = mk('span');
      const grid = mk('div', 'ag-cs-codex-grid');
      ap(secEl, ap(mk('div', 'ag-cs-codex-cat-hdr'), secTitle, secProg), grid);
      ap(catsWrap, secEl);
      catRefs[cd.cat] = { secEl, secTitle, secProg, grid };
    }

    if (hintEl) ap(rootEl, hintEl);
    ap(rootEl, toolbar, petsRow, catsWrap);

    const renderBody = (selectedPet, data) => {
      const { catalog, resolveLv, pets, codex } = data || getCatalogAndData(win);
      sa(allFilterBtn, 'aria-pressed', selectedPet === null ? 'true' : 'false');

      for (const meta of PET_META) {
        const ref = petCardRefs[meta.kind];
        if (!ref) continue;
        const info = resolveLv(pets[meta.kind]?.xp || 0);
        const lv = info.lv ?? 1;
        const nextMin = info.nextMinXp ?? null;
        const xp = info.xp ?? Number(pets[meta.kind]?.xp || 0);
        const sel = selectedPet === meta.kind;
        sa(ref.card, 'aria-pressed', sel ? 'true' : 'false');
        sa(ref.card, 'data-selected', sel ? '1' : '0');
        ref.lvEl.textContent = `Lv.${lv}`;
        ref.tierName.textContent = info.title || FB_LEVELS[Math.min(lv - 1, FB_LEVELS.length - 1)]?.title || `Lv.${lv}`;
        ref.xpText.textContent = nextMin ? `${xp}/${nextMin}` : `${xp} · MAX`;
        if (ref.barFill.style) ref.barFill.style.width = `${Math.round((info.progress || 0) * 100)}%`;
      }

      let visibleTotal = 0;
      let visibleDiscovered = 0;
      for (const cd of CAT_DEFS) {
        const cRef = catRefs[cd.cat];
        if (!cRef) continue;
        while (cRef.grid.firstChild) cRef.grid.removeChild(cRef.grid.firstChild);
        const items = catalog.filter(
          (e) => e.cat === cd.cat && (!selectedPet || !Array.isArray(e.species) || e.species.includes(selectedPet))
        );
        let catDone = 0;
        for (const e of items) {
          const rec = codex[e.id] || { n: 0, p: [] };
          const pList = Array.isArray(rec.p) ? rec.p : [];
          const nCount = Number(rec.n) || 0;
          const discovered = selectedPet ? pList.includes(selectedPet) : pList.length > 0 || nCount > 0;
          if (discovered) { catDone += 1; visibleDiscovered += 1; }
          visibleTotal += 1;

          const card = mk('div', 'ag-cs-codex-entry');
          sa(card, 'data-ag-codex-entry', e.id);
          sa(card, 'data-discovered', discovered ? '1' : '0');
          const mark = mk('span', 'ag-cs-codex-entry-mark', discovered ? '✓' : e.secret ? '?' : '•');
          if (mark.style) { mark.style.color = discovered ? '#10b981' : 'inherit'; mark.style.opacity = discovered ? '1' : '.55'; }
          const isMaskedSecret = Boolean(e.secret && !discovered);
          const titleTxt = isMaskedSecret ? '??? · 隐藏名场面' : (e.title || e.id);
          const pillTxt = discovered ? (nCount > 0 ? `×${nCount}` : '✓') : `+${e.xp ?? 0} XP`;
          const top = ap(
            mk('div', 'ag-cs-codex-entry-top'),
            ap(mk('div', 'ag-cs-codex-entry-left'), mark, mk('span', 'ag-cs-codex-entry-title', titleTxt)),
            mk('span', 'ag-cs-codex-entry-pill', pillTxt)
          );
          const descTxt = isMaskedSecret ? (e.clue || '某位乐队成员隐藏着一段重力名场面…') : (e.hint || '');
          const spRow = mk('div', 'ag-cs-codex-entry-sps');
          const allowed = Array.isArray(e.species) && e.species.length ? e.species : PET_META.map((m) => m.kind);
          for (const sp of allowed) {
            const meta = PET_META.find((m) => m.kind === sp);
            if (!meta) continue;
            const hasSp = pList.includes(sp);
            const spDot = mk('span', 'ag-cs-codex-sp-dot');
            if (spDot.style) { spDot.style.background = meta.hex; spDot.style.opacity = hasSp ? '1' : '0.22'; }
            ap(spRow, spDot);
          }
          ap(card, top, mk('div', 'ag-cs-codex-entry-desc', descTxt), spRow);
          ap(cRef.grid, card);
        }
        cRef.secEl.hidden = items.length === 0;
        if (cRef.secEl.style) cRef.secEl.style.display = items.length ? 'flex' : 'none';
        cRef.secProg.textContent = `${catDone}/${items.length}`;
      }
      sumCountPill.textContent = `已收集 ${visibleDiscovered}/${visibleTotal}`;
      return { visibleDiscovered, visibleTotal };
    };

    return { rootEl, allFilterBtn, closeBtn, petCardRefs, renderBody };
  };

  function mountCodexPanel(opts = {}) {
    const container = opts.container || opts.inlineHost || null;
    const doc = opts.doc || container?.ownerDocument || opts.win?.document || (typeof document !== 'undefined' ? document : null);
    const win = opts.win || doc?.defaultView || (typeof window !== 'undefined' ? window : G);
    if (!doc || !container) return null;

    const shadowRoot = resolveShadowRoot(doc, container);
    ensureStyleInRoot(doc, doc);
    if (shadowRoot) ensureStyleInRoot(doc, shadowRoot);

    const showClose = opts.showClose !== false && typeof opts.onClose === 'function';
    const ui = buildCodexContent({ doc, win, showHint: opts.showHint !== false, showClose, onClose: opts.onClose });
    container.appendChild(ui.rootEl);

    let selectedPet = normalizePetFilter(opts.selectedPet);
    let disposed = false;
    const sync = (snap) => { if (!disposed) ui.renderBody(selectedPet, snap ? getCatalogAndData(win, snap) : undefined); };
    const setSelectedPet = (pet) => { if (!disposed) { selectedPet = normalizePetFilter(pet); sync(); } return selectedPet; };
    const onBondUpdated = (ev) => sync(ev?.detail?.snapshot);
    const onCloseClick = (ev) => { ev?.stopPropagation?.(); try { opts.onClose?.(); } catch {} };

    const clickHandlers = new Map();
    for (const meta of PET_META) {
      const card = ui.petCardRefs[meta.kind]?.card;
      if (!card) continue;
      const fn = (ev) => { ev?.stopPropagation?.(); selectedPet = selectedPet === meta.kind ? null : meta.kind; sync(); };
      clickHandlers.set(card, fn);
      card.addEventListener('click', fn);
    }
    const allFn = (ev) => { ev?.stopPropagation?.(); selectedPet = null; sync(); };
    ui.allFilterBtn.addEventListener('click', allFn);
    if (ui.closeBtn) ui.closeBtn.addEventListener('click', onCloseClick);
    if (win && typeof win.addEventListener === 'function') win.addEventListener(EVENT_NAME, onBondUpdated);

    const disposePanel = () => {
      if (disposed) return;
      disposed = true;
      activeInstances.delete(record);
      if (win && typeof win.removeEventListener === 'function') try { win.removeEventListener(EVENT_NAME, onBondUpdated); } catch {}
      ui.allFilterBtn.removeEventListener?.('click', allFn);
      for (const [card, fn] of clickHandlers) card.removeEventListener?.('click', fn);
      if (ui.closeBtn) ui.closeBtn.removeEventListener?.('click', onCloseClick);
      while (ui.rootEl.firstChild) ui.rootEl.removeChild(ui.rootEl.firstChild);
      ui.rootEl.remove?.();
      releaseStyleInRoot(doc, doc);
      if (shadowRoot) releaseStyleInRoot(doc, shadowRoot);
    };

    const record = { doc, dispose: disposePanel };
    activeInstances.add(record);
    sync();
    return { el: ui.rootEl, sync, getSelectedPet: () => selectedPet, setSelectedPet, dispose: disposePanel };
  }

  function openCodex(opts = {}) {
    const inlineTarget = opts.container || opts.inlineHost || null;
    const doc = opts.doc || inlineTarget?.ownerDocument || opts.win?.document || (typeof document !== 'undefined' ? document : null);
    const win = opts.win || doc?.defaultView || (typeof window !== 'undefined' ? window : G);
    if (!doc) return { ok: false, close() {}, dispose() {}, panel: null };

    const titleText = opts.title || 'MyGO!!!!! × CRYCHIC 羁绊与名场面图鉴';
    if (typeof opts.openModal === 'function') {
      const contentEl = doc.createElement('div');
      contentEl.className = 'ag-cs-codex-modal-body';
      sa(contentEl, 'data-ag-mascot-codex-modal', '1');
      const panel = mountCodexPanel({ doc, win, container: contentEl, selectedPet: opts.selectedPet, showClose: false });
      let modalHandle = null;
      let closed = false;
      const cleanup = (triggerModalClose) => {
        if (closed) return;
        closed = true;
        activeInstances.delete(record);
        if (triggerModalClose && typeof modalHandle?.close === 'function') { const mh = modalHandle; modalHandle = null; try { mh.close(); } catch {} }
        panel?.dispose?.();
        contentEl.remove?.();
        try { opts.onClose?.(); } catch {}
      };
      const record = { doc, dispose: () => cleanup(true) };
      activeInstances.add(record);
      modalHandle = opts.openModal({
        title: titleText,
        content: contentEl,
        actions: [{ label: '关闭', variant: 'primary', onClick: (c) => (typeof c === 'function' ? c(true) : cleanup(true)) }],
        onClose: () => cleanup(false),
        onCancel: () => cleanup(false),
      });
      if (contentEl.parentElement?.style) contentEl.parentElement.style.width = 'min(700px, 94vw)';
      return { ok: true, mode: 'modal-callback', close: () => cleanup(true), dispose: () => cleanup(true), panel, modalHandle };
    }

    if (inlineTarget) {
      if (inlineTarget.hidden) { inlineTarget.hidden = false; ra(inlineTarget, 'hidden'); }
      let closed = false;
      let panel = null;
      const cleanup = () => { if (closed) return; closed = true; activeInstances.delete(record); panel?.dispose?.(); try { opts.onClose?.(); } catch {} };
      panel = mountCodexPanel({ doc, win, container: inlineTarget, selectedPet: opts.selectedPet, onClose: cleanup, showClose: opts.showClose });
      const record = { doc, dispose: cleanup };
      activeInstances.add(record);
      return { ok: true, mode: 'inline', close: cleanup, dispose: cleanup, panel };
    }

    const hostParent = doc.body || doc.documentElement;
    if (!hostParent) return { ok: false, close() {}, dispose() {}, panel: null };
    ensureStyleInRoot(doc, doc);
    const { mk, ap } = makeDomHelpers(doc);
    const overlay = mk('div', 'ag-cs-codex-backdrop');
    sa(overlay, 'data-ag-mascot-codex-modal', '1');
    const dialog = mk('div', 'ag-cs-codex-dialog');
    const hdr = mk('div', 'ag-cs-codex-dialog-hdr');
    const closeBtn = mk('button', 'ag-cs-codex-close-btn', '关闭');
    closeBtn.type = 'button';
    ap(hdr, mk('h3', 'ag-cs-codex-dialog-title', titleText), closeBtn);
    const body = mk('div', 'ag-cs-codex-dialog-body');
    ap(dialog, hdr, body);
    ap(overlay, dialog);
    hostParent.appendChild(overlay);
    const panel = mountCodexPanel({ doc, win, container: body, selectedPet: opts.selectedPet, showClose: false });
    let closed = false;
    const cleanup = () => {
      if (closed) return;
      closed = true;
      activeInstances.delete(record);
      panel?.dispose?.();
      overlay.remove?.();
      releaseStyleInRoot(doc, doc);
      try { opts.onClose?.(); } catch {}
    };
    const record = { doc, dispose: cleanup };
    activeInstances.add(record);
    closeBtn.addEventListener('click', cleanup);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) cleanup(); });
    return { ok: true, mode: 'dialog', close: cleanup, dispose: cleanup, panel };
  }

  function disposeAll() {
    for (const inst of [...activeInstances]) { try { inst.dispose(); } catch {} }
    activeInstances.clear();
  }

  return {
    STORAGE_KEY,
    EVENT_NAME,
    PET_META,
    mountCodexPanel,
    openCodex,
    dispose: disposeAll,
    disposeAll,
  };
});
