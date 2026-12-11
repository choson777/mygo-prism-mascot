// Obsidian Prism Dock tab: 'mascot' — MyGO!!!!! x CRYCHIC 7-Character True Pixel-Art Squad Panel
// Drop-in replacement for vendor/prism-dock/dock-tab-mascot.js (0 innerHTML, 0 external deps, 100% Prism schema compatible)
(function (r, f) {
  const m = f();
  r.__agPrismDockModules = r.__agPrismDockModules || {};
  r.__agPrismDockModules.mascot = m;
  if (typeof window !== 'undefined' && window && window !== r) {
    window.__agPrismDockModules = window.__agPrismDockModules || {};
    window.__agPrismDockModules.mascot = m;
  }
  if (typeof module === 'object' && module.exports) module.exports = m;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  const BD = 'var(--hairline-strong,rgba(148,163,184,.26))';
  const PK = ['__agStar', 'Tavern', 'Panel'].join('');
  const PREFS_KEY = 'mygo-prism:prism-prefs-v1';
  const PREFS_EVENT = 'mygo-prism:prefs-updated';
  const BOND_KEY = 'mygo-prism:mascot-bond-v2';

  const MEMBERS = [
    { id: 'tomori', name: '高松灯', role: '主唱', hex: '#77BBDD', rgb: '119,187,221' },
    { id: 'anon', name: '千早爱音', role: '吉他', hex: '#FF8899', rgb: '255,136,153' },
    { id: 'raana', name: '要乐奈', role: '主音', hex: '#4ADE80', rgb: '74,222,128' },
    { id: 'soyo', name: '长崎爽世', role: '贝斯', hex: '#EAB308', rgb: '234,179,8' },
    { id: 'taki', name: '椎名立希', role: '鼓手', hex: '#818CF8', rgb: '129,140,248' },
    { id: 'sakiko', name: '丰川祥子', role: '键盘', hex: '#60A5FA', rgb: '96,165,250' },
    { id: 'mutsumi', name: '若叶睦', role: '七弦', hex: '#6EE7B7', rgb: '110,231,183' },
  ];

  const PRESETS = [
    { id: 'mygo5', prismVal: 'crab', title: '🎸 MyGO!!!!! 5人', sub: '灯·爱音·乐奈·爽世·立希 · 经典五人', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: [], pips: ['#77BBDD', '#FF8899', '#4ADE80', '#EAB308', '#818CF8'] },
    { id: 'crychic5', prismVal: 'minis', title: '🌸 CRYCHIC 白裙 5人', sub: '5人全员白裙回忆服 + 樱花飘落', era: 'crychic', roster: ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: [], pips: ['#77BBDD', '#EAB308', '#818CF8', '#60A5FA', '#6EE7B7'] },
    { id: 'all7', prismVal: 'quad', title: '✨ 全 7 人同框', sub: 'MyGO × CRYCHIC 全员集结主对话屋顶', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: [], pips: ['#77BBDD', '#FF8899', '#4ADE80', '#EAB308', '#818CF8', '#60A5FA', '#6EE7B7'] },
    { id: 'off', prismVal: 'off', title: '😴 全部休息', sub: '暂时收起乐队桌宠，零性能占用', era: 'mygo', roster: [], side: [], pips: ['#64748b'] },
  ];

  const BOND_TH = [0, 30, 90, 200, 360];
  let actCln = null;
  let bondCln = null;
  let prefCln = null;

  const gW = (c) => c?.win || (typeof window !== 'undefined' ? window : null);
  const gR = (c, k, pk) => c?.[pk] || (typeof globalThis !== 'undefined' ? globalThis[k] : null) || gW(c)?.[k] || null;
  const gK = (x) => gR(x, '__agPrismDockUiKit', 'uiKit');
  const gB = (x) => gR(x, '__agPrismDockBridges', 'bridges');
  const gC = (c) => (gB(c)?.gCfg ? gB(c).gCfg(c) : /* CH20_ELIDE_START */ (c?.state?.config || c?.state?.cfg || {}) /* CH20_ELIDE_END */);
  const tr = (x, k, v) => {
    let s = gB(x)?.tx ? gB(x).tx(x, k, v) : /* CH20_ELIDE_START */ (typeof x?.t === 'function' ? x.t(k, v) : k) /* CH20_ELIDE_END */;
    if (v && typeof v === 'object' && typeof s === 'string') {
      for (const [a, b] of Object.entries(v)) s = s.replaceAll(`{${a}}`, String(b ?? ''));
    }
    return s;
  };
  const err = (x, e) => (x?.showHumanError ? x.showHumanError(e) : gB(x)?.showHumanError?.(e, { ctx: x }));
  const norm = (v) => (v === false ? 'off' : v === 'dual' ? 'crab' : (typeof v === 'string' && v ? v : 'crab'));

  const readPrefs = (x) => {
    const w = gW(x);
    const br = gR(x, '__mygoPrismBridge') || gR(x, '__agDualMascotRig')?.mygoBridge;
    if (typeof br?.readPrefs === 'function') {
      try { return br.readPrefs(w); } catch {}
    }
    const def = { preset: 'mygo5', era: 'mygo', size: 'xs', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: [], sideMigratedV2: true };
    try {
      const raw = w?.localStorage?.getItem?.(PREFS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return def;
      const validIds = new Set(MEMBERS.map((m) => m.id));
      const roster = Array.isArray(p.roster) ? p.roster.filter((id) => validIds.has(id)) : def.roster;
      const side = p.sideMigratedV2 === true && Array.isArray(p.side) ? p.side.filter((id) => validIds.has(id) && !roster.includes(id)) : [];
      return {
        preset: typeof p.preset === 'string' ? p.preset : 'custom',
        era: p.era === 'crychic' ? 'crychic' : 'mygo',
        size: 'xs',
        roster: roster.length ? roster : def.roster,
        side,
        sideMigratedV2: true,
      };
    } catch {
      return def;
    }
  };

  const savePrefs = (x, next) => {
    const w = gW(x);
    const br = gR(x, '__mygoPrismBridge') || gR(x, '__agDualMascotRig')?.mygoBridge;
    if (typeof br?.savePrefs === 'function') {
      try { return br.savePrefs(w, next); } catch {}
    }
    const validIds = new Set(MEMBERS.map((m) => m.id));
    const clean = {
      preset: typeof next.preset === 'string' ? next.preset : 'custom',
      era: next.era === 'crychic' ? 'crychic' : 'mygo',
      size: 'xs',
      roster: Array.isArray(next.roster) ? [...new Set(next.roster.filter((id) => validIds.has(id)))] : [],
      side: Array.isArray(next.side) ? [...new Set(next.side.filter((id) => validIds.has(id)))] : [],
      miniPileEnabled: false,
      sideMigratedV2: true,
    };
    clean.side = clean.side.filter((id) => !clean.roster.includes(id));
    try { w?.localStorage?.setItem?.(PREFS_KEY, JSON.stringify(clean)); } catch {}
    try {
      const CEv = w?.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
      if (CEv && typeof w?.dispatchEvent === 'function') w.dispatchEvent(new CEv(PREFS_EVENT, { detail: clean }));
    } catch {}
    return clean;
  };

  const readBond = (x, snapOv) => {
    const w = gW(x);
    const bm = gR(x, '__mygoMascotBond') || gR(x, '__agDualMascotRig')?.bond || gR(x, '__agPrismMascotBond');
    let sp = snapOv && typeof snapOv === 'object' ? snapOv : null;
    if (!sp) {
      if (typeof bm?.readSnapshot === 'function') {
        try { sp = bm.readSnapshot(w); } catch {}
      }
      if (!sp) {
        try {
          const raw = w?.localStorage?.getItem?.(BOND_KEY);
          if (typeof raw === 'string' && raw) sp = JSON.parse(raw);
        } catch {}
      }
    }
    const total = Array.isArray(bm?.CODEX_CATALOG) && bm.CODEX_CATALOG.length ? bm.CODEX_CATALOG.length : 32;
    const lvOf = (xp) => {
      const v = Number.isFinite(Number(xp)) ? Math.max(0, Number(xp)) : 0;
      let lv = 1;
      for (let i = 1; i < BOND_TH.length; i++) if (v >= BOND_TH[i]) lv = i + 1;
      return lv;
    };
    let lv = 1;
    let done = 0;
    for (const m of MEMBERS) {
      const cLv = lvOf(sp?.pets?.[m.id]?.xp || 0);
      if (cLv > lv) lv = cLv;
    }
    const cdx = sp?.codex && typeof sp.codex === 'object' ? sp.codex : null;
    if (cdx) {
      for (const rec of Object.values(cdx)) {
        if (rec && typeof rec === 'object' && ((Array.isArray(rec.p) && rec.p.length > 0) || (Number(rec.n) || 0) > 0)) done += 1;
      }
    }
    return { lv, done, total };
  };

  const applyPrismVal = (x, v, o = {}) => {
    try {
      if (typeof x?.patchConfig === 'function') {
        const r = x.patchConfig({ mascot: v }, o);
        if (r?.catch) r.catch((e) => err(x, e));
        return;
      }
      /* CH20_ELIDE_START */
      gR(x, '__agPrismDockStore', 'store')?.setConfigKey?.('mascot', v, x);
      /* CH20_ELIDE_END */
    } catch (e) {
      err(x, e);
    }
  };

  const disp = (cm = false) => {
    const f = actCln;
    actCln = null;
    if (typeof f === 'function') try { f(cm); } catch {}
  };

  const isHid = (rt, x) => {
    if (!rt || rt.isConnected === false || x?.state?.open === false) return true;
    const dk = rt.closest?.('.prism-dock');
    if (dk) {
      if (dk.hidden || dk.classList?.contains?.('is-closed') || dk.classList?.contains?.('is-closing')) return true;
      const sh = dk.getRootNode?.()?.host;
      if (sh && (sh.isConnected === false || sh.getAttribute?.('data-dock-open') === '0')) return true;
    }
    const he = x?.hostEl || rt.closest?.('[data-dock-open]');
    return (he && (he.isConnected === false || he.hidden || he.getAttribute?.('data-dock-open') === '0')) || (!!(x?.hostEl || x?.shadow) && !dk);
  };

  const makePips = (x, M, p) => M(x, 'div', {
    class: `prism-mascot-badge prism-mascot-badge-${p.prismVal}`,
    'aria-hidden': 'true',
    style: { display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '4px 7px', borderRadius: '8px' },
  }, p.pips.map((hx) => M(x, 'span', {
    class: 'prism-geo-pip',
    style: { display: 'inline-block', width: p.id === 'off' ? '12px' : '8px', height: p.id === 'off' ? '4px' : '8px', borderRadius: p.id === 'off' ? '999px' : '2px', background: hx },
  })));

  const detectActivePresetId = (prismRaw, prefs) => {
    if (norm(prismRaw) === 'off') return 'off';
    const rSet = new Set(prefs.roster || []);
    if (prefs.era === 'crychic' && rSet.size === 5 && ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'].every((id) => rSet.has(id))) return 'crychic5';
    if (prefs.era === 'mygo' && rSet.size === 5 && ['tomori', 'anon', 'raana', 'soyo', 'taki'].every((id) => rSet.has(id))) return 'mygo5';
    if (prefs.era === 'mygo' && rSet.size === 7) return 'all7';
    return 'custom';
  };

  function renderMascot(ct, x) {
    const kit = gK(x);
    if (!ct || !kit) return;
    disp(true);
    if (typeof bondCln === 'function') { try { bondCln(); } catch {} bondCln = null; }
    if (typeof prefCln === 'function') { try { prefCln(); } catch {} prefCln = null; }
    kit.clr(ct);

    const M = kit.mk;
    const curPrism = () => norm(gC(x).mascot);
    let localPrismOverride = null;
    const effectivePrism = () => (localPrismOverride !== null ? localPrismOverride : curPrism());

    const rc = M(x, 'div', { class: 'prism-roster-chips' });
    const rh = M(x, 'div', { class: 'prism-row-desc', text: '已启用自定义乐队点名阵容（右键屋顶角色也可随时切换与投喂）' });
    const rb = M(x, 'div', { class: 'prism-roster-badge', 'data-testid': 'prism-mascot-lineup' }, [
      M(x, 'span', { class: 'prism-row-label', text: '当前出勤阵容' }),
      rc,
      rh,
    ]);

    const rst = kit.resetButton
      ? kit.resetButton(x, { key: 'mascot', defaultValue: 'off', value: curPrism() })
      : /* CH20_ELIDE_START */ x?.renderResetDot?.('mascot', 'off') /* CH20_ELIDE_END */;

    let presetCards = [];
    let memberBtns = [];
    let eraBtns = [];

    const syncAllUi = (rawPrismOv = null, prefsOv = null) => {
      if (rawPrismOv !== null) localPrismOverride = rawPrismOv;
      const pv = effectivePrism();
      const pf = prefsOv || readPrefs(x);
      const isOff = pv === 'off';
      const activePreset = detectActivePresetId(pv, pf);

      for (const item of presetCards) {
        const a = item.id === activePreset;
        item.el.setAttribute('aria-checked', a ? 'true' : 'false');
        if (a) item.el.setAttribute('data-active', '1');
        else item.el.removeAttribute('data-active');
      }

      kit.clr(rc);
      if (isOff || !pf.roster.length) {
        rc.appendChild(M(x, 'span', { class: 'prism-roster-chip', text: '全部休息中', 'data-mascot-role': 'off' }));
      } else {
        rc.appendChild(M(x, 'span', {
          class: 'prism-roster-chip',
          text: pf.era === 'crychic' ? '🌸 CRYCHIC白裙' : '🎸 MyGO!!!!!',
          style: { borderColor: pf.era === 'crychic' ? '#f472b6' : '#77BBDD', fontWeight: '600' },
        }));
        for (const mem of MEMBERS) {
          if (!pf.roster.includes(mem.id)) continue;
          rc.appendChild(M(x, 'span', {
            class: 'prism-roster-chip',
            text: mem.name,
            'data-mascot-role': mem.id,
            style: { borderColor: mem.hex },
          }));
        }
      }
      rh.hidden = activePreset !== 'custom';
      if (rst) {
        const md = !isOff;
        rst.hidden = !md;
        rst.classList?.toggle?.('is-modified', md);
      }

      for (const item of memberBtns) {
        const on = !isOff && pf.roster.includes(item.mem.id);
        item.el.setAttribute('aria-pressed', on ? 'true' : 'false');
        item.el.setAttribute('data-active', on ? '1' : '0');
        if (item.el.style) {
          Object.assign(item.el.style, {
            borderColor: on ? `rgba(${item.mem.rgb},.78)` : BD,
            background: on ? `rgba(${item.mem.rgb},.16)` : 'var(--recessed,rgba(148,163,184,.08))',
            opacity: on ? '1' : '0.74',
          });
        }
      }

      for (const item of eraBtns) {
        const on = !isOff && pf.era === item.era;
        item.el.setAttribute('aria-pressed', on ? 'true' : 'false');
        item.el.classList?.toggle?.('is-active', on);
      }
    };

    const selectPreset = (p) => {
      if (p.id === 'off') {
        syncAllUi('off');
        applyPrismVal(x, 'off');
        return;
      }
      const saved = savePrefs(x, { preset: p.id, era: p.era, size: 'xs', roster: p.roster.slice(), side: p.side.slice() });
      syncAllUi(p.prismVal, saved);
      applyPrismVal(x, p.prismVal);
    };

    presetCards = PRESETS.map((p) => {
      const el = M(x, 'button', {
        type: 'button',
        class: 'prism-mascot-card',
        role: 'radio',
        'data-mascot-preset': p.prismVal,
        'data-mygo-preset': p.id,
        'data-prism-key': `mascot-${p.prismVal}`,
        'data-field-id': `mascot-${p.prismVal}`,
        on: { click: (e) => { e?.stopPropagation?.(); selectPreset(p); } },
      }, [
        makePips(x, M, p),
        M(x, 'span', { class: 'prism-mascot-title', text: p.title }),
        M(x, 'span', { class: 'prism-mascot-sub', text: p.sub }),
      ]);
      return { id: p.id, el };
    });

    const gr = M(x, 'div', {
      class: 'mascot-grid',
      role: 'radiogroup',
      'aria-label': 'MyGO × CRYCHIC 乐队阵容',
      'data-prism-key': 'mascot',
      'data-field-id': 'mascot',
    }, presetCards.map((it) => it.el));

    // Direct 7-member custom toggle strip + MyGO / CRYCHIC Era switch!
    memberBtns = MEMBERS.map((mem) => {
      const dot = M(x, 'span', { 'aria-hidden': 'true', style: { display: 'inline-block', width: '7px', height: '7px', borderRadius: '2px', background: mem.hex, flexShrink: '0' } });
      const el = M(x, 'button', {
        type: 'button',
        class: 'dock-btn',
        'data-mygo-member': mem.id,
        style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '5px 7px', border: `1px solid ${BD}`, borderRadius: '8px', fontSize: '11.5px', fontWeight: '600', minWidth: '0' },
        on: {
          click: (e) => {
            e?.stopPropagation?.();
            const cur = readPrefs(x);
            const wasOff = effectivePrism() === 'off';
            let nextRoster = wasOff ? [mem.id] : (cur.roster.includes(mem.id) ? cur.roster.filter((id) => id !== mem.id) : [...cur.roster, mem.id]);
            if (!nextRoster.length) {
              syncAllUi('off');
              applyPrismVal(x, 'off');
              return;
            }
            const nextSide = cur.side.filter((id) => !nextRoster.includes(id));
            const saved = savePrefs(x, { preset: 'custom', era: cur.era, size: cur.size, roster: nextRoster, side: nextSide });
            const nextPrismVal = wasOff ? 'crab' : effectivePrism();
            syncAllUi(nextPrismVal, saved);
            if (wasOff || curPrism() === 'off') applyPrismVal(x, 'crab', { rerender: false });
          },
        },
      }, [dot, M(x, 'span', { text: mem.name })]);
      return { mem, el };
    });

    const memberGrid = M(x, 'div', {
      class: 'mygo-member-grid',
      style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(82px,1fr))', gap: '5px' },
    }, memberBtns.map((it) => it.el));

    eraBtns = [
      { era: 'mygo', label: '🎸 MyGO!!!!! 演出服' },
      { era: 'crychic', label: '🌸 CRYCHIC 白裙' },
    ].map((opt) => {
      const el = M(x, 'button', {
        type: 'button',
        class: 'seg-btn',
        text: opt.label,
        'data-mygo-era': opt.era,
        on: {
          click: (e) => {
            e?.stopPropagation?.();
            const cur = readPrefs(x);
            const saved = savePrefs(x, { ...cur, era: opt.era });
            const wasOff = effectivePrism() === 'off';
            const nextPv = wasOff ? (opt.era === 'crychic' ? 'minis' : 'crab') : effectivePrism();
            syncAllUi(nextPv, saved);
            if (wasOff || curPrism() === 'off') applyPrismVal(x, nextPv, { rerender: false });
          },
        },
      });
      return { era: opt.era, el };
    });

    const eraRow = M(x, 'div', { class: 'dock-subblock' }, [
      M(x, 'div', { class: 'ctrl-row' }, [
        M(x, 'span', { class: 'prism-row-label', text: '服装与时代切换' }),
      ]),
      M(x, 'div', { class: 'seg-group', role: 'group', 'aria-label': '服装时代' }, eraBtns.map((it) => it.el)),
      M(x, 'div', { class: 'ctrl-row', style: { marginTop: '2px' } }, [
        M(x, 'span', { class: 'prism-row-label', text: '单人自由点名（7 位成员）' }),
      ]),
      memberGrid,
    ]);

    syncAllUi();
    const gS = kit.section(x, {
      id: 'mascot-squad',
      title: 'MyGO!!!!! × CRYCHIC 乐队阵容',
      children: [rb, gr, eraRow],
      attrs: { 'data-prism-group': 'mascot-squad', 'data-dock-section': 'mascot-squad' },
    });
    if (rst) gS.querySelector?.('.group-head')?.appendChild(rst);

    // Livehouse 7-Member Pixel Stage section (replaces old Star Tavern 4-pet stage!)
    let ld = false;
    let oB = null;
    const ih = M(x, 'div', { class: 'prism-tavern-inline', hidden: true, 'data-testid': 'prism-mascot-tavern-inline' });
    const syBtn = () => {
      if (!oB) return;
      const on = actCln !== null;
      oB.textContent = on ? '收起乐队舞台' : '打开 Livehouse 舞台';
      oB.classList?.toggle?.('is-active', on);
      oB.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    const closeSt = () => { disp(true); kit.clr(ih); ih.hidden = true; syBtn(); };
    const openSt = async (e, b) => {
      e?.stopPropagation?.();
      if (ld) return;
      if (actCln !== null) { closeSt(); return; }
      const bt = b || oB;
      const gp = () => gR(x, PK);
      if (!gp()?.openStage && typeof x?.callDock === 'function') {
        ld = true;
        if (bt) { bt.disabled = true; bt.textContent = '加载舞台中…'; }
        try { await x.callDock('mascot-stage-open', {}); } catch {}
        ld = false;
        if (bt) bt.disabled = false;
      }
      if (isHid(rt, x)) { syBtn(); return; }
      const p = gp();
      if (p?.openStage) {
        const w = gW(x);
        const h = p.openStage(x, {
          tr: (k) => tr(x, k),
          readMygoPrefs: () => readPrefs(x),
          saveMygoPrefs: (np) => savePrefs(x, np),
          applyMascotConfig: (_ctx, v, opts) => {
            syncAllUi(v);
            applyPrismVal(x, v, opts);
          },
          onRosterUpdated: (v, pf) => syncAllUi(v, pf),
          inlineFallbackHost: ih,
          onDispose: (fn) => { if (actCln === fn) actCln = null; kit.clr(ih); ih.hidden = true; syBtn(); },
        });
        if (h?.dispose) actCln = h.dispose;
      } else {
        x?.toast?.('舞台模块尚未就绪，可直接使用上方 7 人点名开关切换阵容', 'info');
      }
      syBtn();
    };

    oB = M(x, 'button', {
      type: 'button',
      class: 'btn-primary prism-tavern-btn',
      text: '打开 Livehouse 舞台',
      'data-dock-action': 'open-star-tavern',
      'data-testid': 'prism-mascot-tavern-open',
      'aria-pressed': 'false',
      on: { click: (e) => void openSt(e, oB) },
    });
    const aR = M(x, 'div', {
      class: 'ctrl-row prism-tavern-row',
      'data-prism-control': 'starTavernStage',
      'data-prism-key': 'mascot-tavern',
      'data-field-id': 'mascot-tavern',
    }, [
      M(x, 'div', { class: 'ctrl-label-wrap' }, [
        M(x, 'p', { class: 'ctrl-desc', text: '在 RiNG 像素舞台里预览全 7 人真像素立绘与专属乐器，点击角色即可切换上下台。' }),
      ]),
      M(x, 'div', { class: 'ctrl-action' }, [oB]),
    ]);
    const gT = kit.section(x, {
      id: 'mascot-tavern',
      title: 'RiNG Livehouse 选人舞台',
      children: [aR, ih],
      attrs: { 'data-prism-group': 'mascot-tavern', 'data-dock-section': 'mascot-tavern', 'data-testid': 'prism-mascot-tavern-card' },
    });

    // 7-Member 32-Entry Bond & Scene Codex section
    const fmtBond = (sm) => `最高 Lv.${sm.lv} · 已收集 ${sm.done}/${sm.total} 个名场面`;
    const cdxSum = M(x, 'div', {
      class: 'prism-row-label prism-codex-summary',
      text: fmtBond(readBond(x)),
      'data-testid': 'prism-mascot-codex-summary',
    });
    const cdxBtn = M(x, 'button', {
      type: 'button',
      class: 'btn-subtle dock-btn prism-codex-btn',
      text: '打开 32 项名场面图鉴',
      'data-dock-action': 'open-mascot-codex',
      'data-testid': 'prism-mascot-codex-open',
      on: {
        click: (e) => {
          e?.stopPropagation?.();
          const codexUi = gR(x, '__agPrismMascotCodexUi');
          if (typeof codexUi?.openCodex === 'function') {
            codexUi.openCodex({
              doc: x?.doc || ct?.ownerDocument,
              win: gW(x),
              openModal: x?.openModal,
              title: 'MyGO!!!!! × CRYCHIC 羁绊与名场面图鉴',
              getLang: () => x?.lang || gC(x).language || 'zh-CN',
              uiText: (l) => gR(x, '__agPrismDockI18n')?.packs?.[l] || null,
            });
          } else {
            x?.toast?.('请先开启任一乐队阵容以唤醒图鉴模块', 'info');
          }
        },
      },
    });
    const cdxRow = M(x, 'div', {
      class: 'ctrl-row prism-codex-card',
      'data-prism-control': 'mascotCodex',
      'data-prism-key': 'mascot-codex',
      'data-field-id': 'mascot-codex',
    }, [
      M(x, 'div', { class: 'ctrl-label-wrap' }, [
        cdxSum,
        M(x, 'p', { class: 'ctrl-desc', text: '记录全 7 人羁绊等级、春日影 / 扯头发 / 客服小祥 / 递黄瓜 / 保龄球连环撞等 32 项名场面彩蛋。' }),
      ]),
      M(x, 'div', { class: 'ctrl-action' }, [cdxBtn]),
    ]);
    const gCdx = kit.section(x, {
      id: 'mascot-codex',
      title: '乐队羁绊 & 名场面图鉴',
      children: [cdxRow],
      attrs: { 'data-prism-group': 'mascot-codex', 'data-dock-section': 'mascot-codex', 'data-testid': 'prism-mascot-codex-card' },
    });

    const wBond = gW(x);
    if (typeof wBond?.addEventListener === 'function') {
      const onBondEv = (ev) => { cdxSum.textContent = fmtBond(readBond(x, ev?.detail?.snapshot)); };
      const onPrefEv = (ev) => { syncAllUi(null, ev?.detail || readPrefs(x)); };
      wBond.addEventListener('ag-prism:mascot-bond-updated', onBondEv);
      wBond.addEventListener(PREFS_EVENT, onPrefEv);
      let cleaned = false;
      const rmAll = () => {
        if (cleaned) return;
        cleaned = true;
        try { wBond.removeEventListener?.('ag-prism:mascot-bond-updated', onBondEv); } catch {}
        try { wBond.removeEventListener?.(PREFS_EVENT, onPrefEv); } catch {}
        if (bondCln === rmAll) bondCln = null;
      };
      bondCln = rmAll;
      x?.onTabCleanup?.(rmAll);
    }

    const db = M(x, 'button', {
      type: 'button',
      class: 'prism-btn-danger-ghost',
      text: tr(x, 'masDisableBtn') !== 'masDisableBtn' ? tr(x, 'masDisableBtn') : '隐藏并关闭桌宠模块',
      'data-prism-action': 'disable-mascot',
      'data-mascot-disable': '1',
      on: {
        click: (e) => {
          e?.stopPropagation?.();
          closeSt();
          const fn = x?.disableModuleWithUndo
            ? (o) => x.disableModuleWithUndo(o)
            : /* CH20_ELIDE_START */ (o) => gB(x)?.disableModuleWithUndo?.({ ctx: x, ...o }) /* CH20_ELIDE_END */;
          void fn({ moduleId: 'mascot', moduleLabel: tr(x, 'tabMascot'), fallbackTab: x?.state?.lastCoreTab || 'appearance', onAfterDisable: closeSt });
        },
      },
    });
    const ft = M(x, 'footer', {
      class: 'prism-quiet-strip',
      'data-prism-group': 'mascot-footer',
      'data-dock-section': 'mascot-footer',
      'data-prism-key': 'mascot-disable',
      'data-field-id': 'mascot-disable',
    }, [
      M(x, 'p', { class: 'prism-quiet-note', text: '仅替换桌宠层，原版输入框工具栏、模型选择器与 512K 瓶子 100% 保持不动。' }),
      db,
    ]);

    const rt = M(x, 'div', { class: 'prism-tab-body', 'data-prism-tab': 'mascot' }, [gS, gCdx, gT, ft]);
    x?.renderSlots?.(rt, 'mascot');
    ct.appendChild(rt);
  }

  function getMascotSearchItems() {
    const gRst = 'MyGO × CRYCHIC 乐队阵容';
    return PRESETS.map((p) => ({
      id: `mascot:${p.prismVal}`,
      tab: 'mascot',
      key: 'mascot',
      fieldId: `mascot-${p.prismVal}`,
      sectionId: 'mascot-squad',
      sectionLabel: gRst,
      section: gRst,
      value: p.prismVal,
      group: 'mascot-squad',
      title: p.title,
      description: p.sub,
      selector: `[data-mygo-preset="${p.id}"]`,
      keywords: ['mascot', 'mygo', 'crychic', p.id, p.prismVal, '桌宠', '乐队'],
    })).concat([
      { id: 'mascot:codex', tab: 'mascot', key: 'mascot-codex', fieldId: 'mascot-codex', sectionId: 'mascot-codex', sectionLabel: '乐队羁绊 & 名场面图鉴', section: '乐队羁绊 & 名场面图鉴', group: 'mascot-codex', title: '乐队羁绊 & 名场面图鉴', description: '32 项 MyGO / CRYCHIC 彩蛋与羁绊等级', selector: '[data-testid="prism-mascot-codex-open"]', keywords: ['bond', 'codex', 'mygo', '图鉴', '羁绊'] },
      { id: 'mascot:star-tavern', tab: 'mascot', key: 'mascot-tavern', fieldId: 'mascot-tavern', sectionId: 'mascot-tavern', sectionLabel: 'RiNG Livehouse 选人舞台', section: 'RiNG Livehouse 选人舞台', group: 'mascot-tavern', title: 'RiNG Livehouse 选人舞台', description: '7 人像素立绘与专属乐器选人舞台', selector: '[data-testid="prism-mascot-tavern-open"]', keywords: ['stage', 'livehouse', 'ring', 'mygo', '舞台'] },
      { id: 'mascot:disable-tab', tab: 'mascot', key: 'mascot-disable', fieldId: 'mascot-disable', sectionId: 'mascot-footer', sectionLabel: '隐藏并关闭桌宠模块', section: '隐藏并关闭桌宠模块', group: 'mascot-footer', title: '隐藏并关闭桌宠模块', description: '关闭桌宠模块并隐藏页签', selector: '[data-prism-action="disable-mascot"]', keywords: ['disable', 'hide', 'mascot', '关闭'] },
    ]);
  }

  return { render: renderMascot, getSearchItems: getMascotSearchItems };
});
