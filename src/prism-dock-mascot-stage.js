// Obsidian Prism Dock On-Demand Stage Panel: MyGO!!!!! x CRYCHIC 7-Member RiNG Livehouse Pixel Stage
// Drop-in replacement for vendor/prism-dock/dock-mascot-stage.js (0 innerHTML, 0 external deps, crisp pixel art)
(function (root, factory) {
  const api = factory();
  root.__agStarTavernPanel = api;
  if (typeof window !== 'undefined' && window && window !== root) window.__agStarTavernPanel = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  const STAGE_W = 640;
  const STAGE_H = 340;
  const FRAME_GAP_MS = 33;
  const BD = 'var(--hairline-strong,rgba(148,163,184,.26))';
  const PREFS_KEY = 'mygo-prism:prism-prefs-v1';
  const PREFS_EVENT = 'mygo-prism:prefs-updated';

  const SLOTS = [
    { id: 'tomori', name: '高松灯', role: '主唱', cx: 64, hex: '#77BBDD', rgb: '119,187,221' },
    { id: 'anon', name: '千早爱音', role: '吉他', cx: 149, hex: '#FF8899', rgb: '255,136,153' },
    { id: 'raana', name: '要乐奈', role: '主音', cx: 234, hex: '#4ADE80', rgb: '74,222,128' },
    { id: 'soyo', name: '长崎爽世', role: '贝斯', cx: 320, hex: '#EAB308', rgb: '234,179,8' },
    { id: 'taki', name: '椎名立希', role: '鼓手', cx: 406, hex: '#818CF8', rgb: '129,140,248' },
    { id: 'sakiko', name: '丰川祥子', role: '键盘', cx: 491, hex: '#60A5FA', rgb: '96,165,250' },
    { id: 'mutsumi', name: '若叶睦', role: '七弦', cx: 576, hex: '#6EE7B7', rgb: '110,231,183' },
  ];

  const STAGE_PRESETS = [
    { id: 'mygo5', prismVal: 'crab', label: '🎸 MyGO 5人', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: ['sakiko', 'mutsumi'] },
    { id: 'crychic5', prismVal: 'minis', label: '🌸 CRYCHIC白裙', era: 'crychic', roster: ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: ['anon', 'raana'] },
    { id: 'all7', prismVal: 'quad', label: '✨ 全 7 人', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: [] },
    { id: 'off', prismVal: 'off', label: '😴 全部休息', era: 'mygo', roster: [], side: [] },
  ];

  const getWin = (ctx) => ctx?.win || (typeof window !== 'undefined' ? window : null);
  const getDoc = (ctx) => ctx?.doc || getWin(ctx)?.document || (typeof document !== 'undefined' ? document : null);
  const getCfg = (ctx) => (ctx && ctx.state ? ctx.state.config || ctx.state.cfg || {} : {});
  const css = (el, obj) => { if (el && el.style) Object.assign(el.style, obj); return el; };

  function mk(ctx, tag, cls, text, attrs) {
    const doc = getDoc(ctx);
    const n = (ctx && typeof ctx.el === 'function') ? ctx.el(tag) : doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    if (attrs) for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) n.setAttribute(k, String(v));
    return n;
  }

  function clearNode(n) {
    if (!n) return;
    if (typeof n.replaceChildren === 'function') { n.replaceChildren(); return; }
    while (n.firstChild) n.removeChild(n.firstChild);
  }

  function resolveAtlas(win) {
    const g = typeof globalThis !== 'undefined' ? globalThis : null;
    return win?.__mygoMascotAtlas || g?.__mygoMascotAtlas || win?.__agDualMascotRig?.atlas || g?.__agDualMascotRig?.atlas || null;
  }

  function createSpriteLoader(win, onReady) {
    const cache = new Map();
    const getImg = (charId, era, pose) => {
      const atlas = resolveAtlas(win);
      const eras = atlas?.chars?.[charId];
      if (!eras) return null;
      const eMap = eras[era] || eras.mygo || eras.crychic;
      const uri = eMap?.[pose] || eMap?.idle || null;
      if (!uri) return null;
      const k = `${charId}:${era}:${pose}`;
      let rec = cache.get(k);
      if (!rec) {
        const ImgCtor = win?.Image || (typeof Image === 'function' ? Image : null);
        if (!ImgCtor) return null;
        const img = new ImgCtor();
        rec = { img, loaded: false };
        img.onload = () => { rec.loaded = true; try { onReady?.(); } catch {} };
        img.src = uri;
        cache.set(k, rec);
      }
      return rec.loaded && rec.img.naturalWidth > 0 ? rec.img : null;
    };
    return { getImg };
  }

  function drawFallbackSprite(g, sl, cx, footY, era, cheering, tickIdx) {
    const bob = cheering ? -Math.abs(Math.sin(tickIdx * 0.6)) * 8 : (tickIdx % 8 < 4 ? 0 : -1);
    const y = Math.round(footY - 58 + bob);
    const x = Math.round(cx - 18);
    // Crisp chibi pixel placeholder when mascot channel hasn't mounted atlas yet (e.g. opened while mascot === 'off')
    g.fillStyle = sl.hex;
    g.fillRect(x + 4, y + 4, 28, 22);
    g.fillStyle = '#FCE0CE';
    g.fillRect(x + 8, y + 14, 20, 12);
    g.fillStyle = '#1E293B';
    g.fillRect(x + 11, y + 17, 4, 4);
    g.fillRect(x + 21, y + 17, 4, 4);
    g.fillStyle = era === 'crychic' ? '#F8FAFC' : '#334155';
    g.fillRect(x + 8, y + 28, 20, 22);
    g.fillStyle = sl.hex;
    g.fillRect(x + 12, y + 32, 12, 4);
  }

  function drawStageScene(canvas, win, tickIdx, light, era, ptrNormX, ptrInside, slotInfos, spriteLoader) {
    const dpr = Math.min(win?.devicePixelRatio || 1, 2);
    const tw = Math.round(STAGE_W * dpr);
    const th = Math.round(STAGE_H * dpr);
    if (canvas.width !== tw || canvas.height !== th) { canvas.width = tw; canvas.height = th; }
    const g = canvas.getContext?.('2d');
    if (!g) return;
    g.setTransform?.(dpr, 0, 0, dpr, 0, 0);
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, STAGE_W, STAGE_H);

    const parX = ptrInside ? Math.round(ptrNormX * 6) : 0;
    const isCry = era === 'crychic';

    // 1. Livehouse / CRYCHIC Sky & Backdrop
    g.fillStyle = light ? (isCry ? '#fdf4f5' : '#f1ece4') : (isCry ? '#181426' : '#0d1222');
    g.fillRect(0, 0, STAGE_W, 232);

    // Architectural RiNG acoustic wall panels & starry windows
    for (const wx of [118, 320, 522]) {
      const x0 = wx + Math.round(parX * 0.35);
      g.fillStyle = light ? '#d8ccbc' : '#202840';
      g.fillRect(x0 - 46, 30, 92, 118);
      g.fillStyle = light ? (isCry ? '#fce7f3' : '#dbeafe') : (isCry ? '#2a1c3d' : '#112246');
      g.fillRect(x0 - 40, 36, 80, 106);
      // Twinkling stars or sakura petals outside window
      g.fillStyle = isCry ? '#fbcfe8' : '#e0f2fe';
      g.fillRect(x0 - 22, 54 + (tickIdx % 4 === 0 ? 1 : 0), 4, 4);
      g.fillRect(x0 + 18, 72, 3, 3);
      g.fillRect(x0 - 6, 102, 3, 3);
    }

    // Center neon RiNG / CRYCHIC banner sign
    const bx = 320 + Math.round(parX * 0.45);
    g.fillStyle = light ? '#334155' : '#161b2e';
    g.fillRect(bx - 74, 158, 148, 30);
    g.strokeStyle = isCry ? '#f472b6' : '#77BBDD';
    g.lineWidth = 2;
    g.strokeRect(bx - 73, 159, 146, 28);
    g.fillStyle = isCry ? '#fbcfe8' : '#e0f2fe';
    g.font = 'bold 12px monospace';
    g.textAlign = 'center';
    g.fillText(isCry ? 'CRYCHIC · MEMORIES' : 'RiNG · MyGO!!!!!', bx, 178);

    // Stage floor & front rim
    g.fillStyle = light ? '#d8c5a8' : '#211c2c';
    g.fillRect(0, 232, STAGE_W, 78);
    g.fillStyle = light ? '#b59a74' : '#13101b';
    g.fillRect(0, 310, STAGE_W, 30);
    // Floor plank lines
    g.fillStyle = light ? 'rgba(120,90,50,0.16)' : 'rgba(255,255,255,0.06)';
    for (let y = 248; y < 310; y += 16) g.fillRect(0, y, STAGE_W, 1);

    // 2. Per-member colored spotlights + real 80x80 crisp pixel sprites!
    const footY = 286;
    for (let i = 0; i < slotInfos.length; i++) {
      const info = slotInfos[i];
      const sl = info.sl;
      if (info.light > 0.03 && typeof g.beginPath === 'function') {
        g.save();
        g.fillStyle = `rgba(${sl.rgb},${(0.24 * info.light).toFixed(3)})`;
        g.beginPath();
        g.moveTo(sl.cx - 10, 12);
        g.lineTo(sl.cx + 10, 12);
        g.lineTo(sl.cx + 42, footY + 8);
        g.lineTo(sl.cx - 42, footY + 8);
        g.closePath();
        g.fill();
        g.restore();
      }

      // Ground contact shadow
      g.save();
      g.fillStyle = light ? 'rgba(15,23,42,0.16)' : 'rgba(0,0,0,0.42)';
      g.beginPath();
      g.ellipse(sl.cx, footY + 1, 20, 4.5, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();

      g.save();
      if (!info.active && !info.isHov) g.globalAlpha = light ? 0.44 : 0.36;
      const pose = info.cheering ? 'work' : (info.isHov ? 'happy' : 'idle');
      const img = spriteLoader.getImg(sl.id, era, pose);
      if (img) {
        const size = 80;
        const bobY = info.cheering
          ? info.jumpPx
          : (info.active ? Math.sin((tickIdx * 0.35) + i) * 1.2 : 0);
        g.drawImage(img, Math.round(sl.cx - size / 2), Math.round(footY - size + 4 + bobY), size, size);
      } else {
        drawFallbackSprite(g, sl, sl.cx, footY, era, info.cheering, tickIdx + i);
      }
      g.restore();

      // Nameplate & status indicator under feet
      g.save();
      g.font = 'bold 11px -apple-system, BlinkMacSystemFont, sans-serif';
      g.textAlign = 'center';
      g.fillStyle = info.active ? sl.hex : (light ? '#64748b' : '#94a3b8');
      g.fillText(sl.name, sl.cx, 326);
      g.restore();
    }
  }

  function openStage(ctx, opts = {}) {
    const applyMascotConfig = opts.applyMascotConfig;
    const onRosterUpdated = opts.onRosterUpdated;
    const inlineFallbackHost = opts.inlineFallbackHost;
    const onDisposeNotify = opts.onDispose;

    const doc = getDoc(ctx);
    const win = getWin(ctx);
    const nowMs = () => (typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now());
    const reqAF = (fn) => (win?.requestAnimationFrame ? win.requestAnimationFrame(fn) : setTimeout(() => fn(nowMs()), 33));
    const canAF = (id) => { if (!id) return; if (win?.cancelAnimationFrame) win.cancelAnimationFrame(id); else clearTimeout(id); };
    const isLight = () => (ctx?.state?.theme === 'light' || doc?.documentElement?.getAttribute?.('data-ag-cs-theme') === 'light');

    const readPrefs = () => {
      if (typeof opts.readMygoPrefs === 'function') return opts.readMygoPrefs();
      const br = win?.__mygoPrismBridge || globalThis.__mygoPrismBridge;
      if (br?.readPrefs) return br.readPrefs(win);
      try {
        const raw = win?.localStorage?.getItem?.(PREFS_KEY);
        if (raw) return JSON.parse(raw);
      } catch {}
      return { preset: 'mygo5', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: ['sakiko', 'mutsumi'] };
    };

    const savePrefs = (np) => {
      if (typeof opts.saveMygoPrefs === 'function') return opts.saveMygoPrefs(np);
      const br = win?.__mygoPrismBridge || globalThis.__mygoPrismBridge;
      if (br?.savePrefs) return br.savePrefs(win, np);
      try { win?.localStorage?.setItem?.(PREFS_KEY, JSON.stringify(np)); } catch {}
      try {
        const CEv = win?.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
        if (CEv && typeof win?.dispatchEvent === 'function') win.dispatchEvent(new CEv(PREFS_EVENT, { detail: np }));
      } catch {}
      return np;
    };

    let localMascotVal = getCfg(ctx).mascot || 'crab';
    const isPrismOff = () => localMascotVal === 'off' || localMascotVal === false;

    const wrap = css(mk(ctx, 'div', 'prism-tavern-stage', null, { 'data-testid': 'prism-star-tavern-stage' }), { display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' });
    wrap.appendChild(mk(ctx, 'div', 'prism-row-desc', '点击舞台中的成员即可点名上台（自动秀出原作专属乐器），也可一键切 MyGO!!!!! / CRYCHIC 白裙！'));

    const frame = css(mk(ctx, 'div', 'prism-tavern-frame', null, { 'data-testid': 'prism-star-tavern-frame' }), { position: 'relative', width: '100%', aspectRatio: '640 / 340', borderRadius: '12px', overflow: 'hidden', border: `1px solid ${BD}`, background: '#0d1222', lineHeight: '0' });
    const canvas = css(mk(ctx, 'canvas', 'prism-tavern-canvas', null, { 'data-testid': 'prism-star-tavern-canvas', 'aria-label': 'RiNG Livehouse 选人舞台' }), { width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated', cursor: 'pointer' });
    canvas.width = STAGE_W;
    canvas.height = STAGE_H;
    frame.appendChild(canvas);

    const slotGrid = css(mk(ctx, 'div', 'prism-tavern-slots', null, { 'data-testid': 'prism-star-tavern-slots' }), { display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '5px' });
    const presetBar = mk(ctx, 'div', 'dock-btn-row', null, { 'data-testid': 'prism-star-tavern-presets' });
    wrap.appendChild(frame);
    wrap.appendChild(slotGrid);
    wrap.appendChild(presetBar);

    let disposed = false;
    let rafId = 0;
    let lastDrawAt = 0;
    let hoveredSlot = -1;
    let ptrNormX = 0;
    let ptrInside = false;
    let modalHandle = null;

    const prefs0 = readPrefs();
    const states = SLOTS.map((sl) => ({
      light: !isPrismOff() && prefs0.roster.includes(sl.id) ? 1 : 0,
      cheerStart: 0,
      cheerUntil: 0,
    }));

    const slotBtns = [];
    const presetBtns = [];
    let eraToggleBtn = null;

    const spriteLoader = createSpriteLoader(win, () => { if (!disposed) drawFrame(nowMs(), true); });

    const syncButtons = () => {
      const pf = readPrefs();
      const off = isPrismOff();
      SLOTS.forEach((sl, i) => {
        const ref = slotBtns[i];
        if (!ref) return;
        const on = !off && pf.roster.includes(sl.id);
        ref.btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        ref.btn.setAttribute('data-active', on ? '1' : '0');
        ref.stateEl.textContent = on ? sl.role : '休息';
        css(ref.btn, {
          borderColor: on ? `rgba(${sl.rgb},.78)` : BD,
          background: on ? `rgba(${sl.rgb},.16)` : 'var(--recessed,rgba(148,163,184,.08))',
        });
      });
      if (eraToggleBtn) {
        eraToggleBtn.textContent = pf.era === 'crychic' ? '🌸 当前：CRYCHIC 白裙（点此切 MyGO）' : '🎸 当前：MyGO 演出服（点此切白裙）';
      }
      for (const pb of presetBtns) {
        const act = off ? pb.id === 'off' : (pf.preset === pb.id);
        pb.btn.setAttribute('aria-pressed', act ? 'true' : 'false');
        pb.btn.classList?.toggle?.('is-primary', act);
      }
    };

    const toggleMember = (idx) => {
      const sl = SLOTS[idx];
      if (!sl || disposed) return;
      const cur = readPrefs();
      const wasOff = isPrismOff();
      const wasOn = !wasOff && cur.roster.includes(sl.id);
      const nextRoster = wasOff ? [sl.id] : (wasOn ? cur.roster.filter((id) => id !== sl.id) : [...cur.roster, sl.id]);
      const now = nowMs();
      if (!wasOn) {
        states[idx].cheerStart = now;
        states[idx].cheerUntil = now + 1350;
      }
      if (!nextRoster.length) {
        localMascotVal = 'off';
        applyMascotConfig?.(ctx, 'off', { rerender: false });
        onRosterUpdated?.('off', cur);
        syncButtons();
        drawFrame(now, true);
        return;
      }
      const saved = savePrefs({ preset: 'custom', era: cur.era, roster: nextRoster, side: cur.side.filter((id) => !nextRoster.includes(id)) });
      if (wasOff) {
        localMascotVal = 'crab';
        applyMascotConfig?.(ctx, 'crab', { rerender: false });
      }
      onRosterUpdated?.(localMascotVal, saved);
      syncButtons();
      drawFrame(now, true);
    };

    const applyStagePreset = (p) => {
      const now = nowMs();
      if (p.id === 'off') {
        localMascotVal = 'off';
        applyMascotConfig?.(ctx, 'off', { rerender: false });
        onRosterUpdated?.('off', readPrefs());
        syncButtons();
        drawFrame(now, true);
        return;
      }
      const saved = savePrefs({ preset: p.id, era: p.era, roster: p.roster.slice(), side: p.side.slice() });
      SLOTS.forEach((sl, i) => {
        if (p.roster.includes(sl.id)) { states[i].cheerStart = now; states[i].cheerUntil = now + 1200; }
      });
      localMascotVal = p.prismVal;
      applyMascotConfig?.(ctx, p.prismVal, { rerender: false });
      onRosterUpdated?.(p.prismVal, saved);
      syncButtons();
      drawFrame(now, true);
    };

    SLOTS.forEach((sl, idx) => {
      const btn = css(mk(ctx, 'button', 'dock-btn', null, { type: 'button', 'data-testid': `prism-tavern-slot-${sl.id}` }), {
        height: 'auto', padding: '5px 3px', flexDirection: 'column', gap: '2px', border: `1px solid ${BD}`, borderRadius: '8px', minWidth: '0',
      });
      const head = css(mk(ctx, 'span'), { display: 'inline-flex', alignItems: 'center', gap: '3px', maxWidth: '100%' });
      head.appendChild(css(mk(ctx, 'span', null, null, { 'aria-hidden': 'true' }), { width: '6px', height: '6px', borderRadius: '2px', background: sl.hex, flexShrink: '0' }));
      head.appendChild(css(mk(ctx, 'span', null, sl.name.slice(-2)), { fontSize: '11px', fontWeight: '600', whiteSpace: 'nowrap' }));
      const stateEl = mk(ctx, 'span', 'prism-row-desc', sl.role);
      btn.appendChild(head);
      btn.appendChild(stateEl);
      btn.addEventListener('pointerenter', () => { hoveredSlot = idx; });
      btn.addEventListener('pointerleave', () => { if (hoveredSlot === idx) hoveredSlot = -1; });
      btn.addEventListener('click', (ev) => { ev?.stopPropagation?.(); toggleMember(idx); });
      slotBtns.push({ btn, stateEl });
      slotGrid.appendChild(btn);
    });

    for (const p of STAGE_PRESETS) {
      const pb = css(mk(ctx, 'button', 'dock-btn is-sm', p.label, { type: 'button', 'data-tavern-preset': p.id }), { whiteSpace: 'nowrap', flexShrink: '0' });
      pb.addEventListener('click', (ev) => { ev?.stopPropagation?.(); applyStagePreset(p); });
      presetBtns.push({ id: p.id, btn: pb });
      presetBar.appendChild(pb);
    }

    eraToggleBtn = css(mk(ctx, 'button', 'dock-btn is-sm', '', { type: 'button' }), { marginLeft: 'auto', whiteSpace: 'nowrap' });
    eraToggleBtn.addEventListener('click', (ev) => {
      ev?.stopPropagation?.();
      const cur = readPrefs();
      const nextEra = cur.era === 'crychic' ? 'mygo' : 'crychic';
      const saved = savePrefs({ ...cur, era: nextEra });
      if (isPrismOff()) {
        localMascotVal = nextEra === 'crychic' ? 'minis' : 'crab';
        applyMascotConfig?.(ctx, localMascotVal, { rerender: false });
      }
      onRosterUpdated?.(localMascotVal, saved);
      syncButtons();
      drawFrame(nowMs(), true);
    });
    presetBar.appendChild(eraToggleBtn);

    const pickSlotAt = (ev) => {
      const r = canvas.getBoundingClientRect?.();
      if (!r || !r.width) return -1;
      const u = (ev.clientX - r.left) / r.width;
      if (u < 0 || u > 1) return -1;
      return Math.max(0, Math.min(SLOTS.length - 1, Math.floor(u * SLOTS.length)));
    };
    const onMove = (ev) => {
      const r = canvas.getBoundingClientRect?.();
      if (!r || !r.width) return;
      ptrNormX = ((ev.clientX - r.left) / r.width) * 2 - 1;
      ptrInside = true;
      hoveredSlot = pickSlotAt(ev);
    };
    const onLeave = () => { hoveredSlot = -1; ptrInside = false; ptrNormX = 0; };
    const onClick = (ev) => { ev?.stopPropagation?.(); const idx = pickSlotAt(ev); if (idx >= 0) toggleMember(idx); };
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('click', onClick);

    const drawFrame = (now, force = false) => {
      if (disposed || wrap.isConnected === false) { if (wrap.isConnected === false) dispose(false); return; }
      if (!force && now - lastDrawAt < FRAME_GAP_MS) return;
      lastDrawAt = now;
      const tickIdx = Math.floor(now / 150);
      const pf = readPrefs();
      const off = isPrismOff();
      const slotInfos = SLOTS.map((sl, i) => {
        const st = states[i];
        const active = !off && pf.roster.includes(sl.id);
        const isHov = hoveredSlot === i;
        const target = active ? 1 : (isHov ? 0.5 : 0);
        st.light += (target - st.light) * 0.22;
        const cheering = st.cheerUntil > now;
        const prog = cheering ? Math.max(0, Math.min(1, (now - st.cheerStart) / 1350)) : 0;
        const jumpPx = cheering ? -Math.round(Math.abs(Math.sin(prog * Math.PI * 3)) * 14) : 0;
        return { sl, active, isHov, light: st.light, cheering, jumpPx };
      });
      drawStageScene(canvas, win, tickIdx, isLight(), pf.era, ptrNormX, ptrInside, slotInfos, spriteLoader);
    };

    const stepLoop = (ts) => {
      rafId = 0;
      if (disposed || wrap.isConnected === false) { dispose(false); return; }
      drawFrame(ts || nowMs(), false);
      if (!disposed) rafId = reqAF(stepLoop);
    };

    const dispose = (closeModalToo = false) => {
      if (disposed) return;
      disposed = true;
      if (rafId) { canAF(rafId); rafId = 0; }
      canvas.removeEventListener?.('pointermove', onMove);
      canvas.removeEventListener?.('pointerleave', onLeave);
      canvas.removeEventListener?.('click', onClick);
      canvas.width = 0;
      canvas.height = 0;
      if (closeModalToo && modalHandle && typeof modalHandle.close === 'function') {
        const mh = modalHandle;
        modalHandle = null;
        try { mh.close(); } catch {}
      }
      if (inlineFallbackHost && wrap.parentNode === inlineFallbackHost) try { wrap.remove?.(); } catch {}
      onDisposeNotify?.(dispose);
    };

    syncButtons();
    if (typeof ctx?.openModal === 'function') {
      modalHandle = ctx.openModal({
        title: 'RiNG Livehouse · MyGO!!!!! × CRYCHIC 选人舞台',
        content: wrap,
        actions: [{ label: '完成', variant: 'primary', onClick: (closeFn) => { closeFn(true); } }],
        onClose: () => dispose(false),
        onCancel: () => dispose(false),
      });
      if (wrap.parentElement?.style) wrap.parentElement.style.width = 'min(700px, 94vw)';
      if (modalHandle && typeof modalHandle.finally === 'function') modalHandle.finally(() => dispose(false));
    } else if (inlineFallbackHost) {
      clearNode(inlineFallbackHost);
      inlineFallbackHost.appendChild(wrap);
      inlineFallbackHost.hidden = false;
    }

    drawFrame(nowMs(), true);
    rafId = reqAF(stepLoop);
    return { wrap, dispose };
  }

  return { openStage };
});
