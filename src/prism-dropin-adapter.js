// Obsidian Prism Drop-In Adapter for MyGO!!!!! x CRYCHIC 7-Character Pixel Mascot Rig
// Bridges ui-runtime.js, mascot-hop-transition.js (real Queue card punt/drop), real Antigravity Side Conversation panels,
// AND the upgraded MyGO x CRYCHIC Obsidian Prism Dock tab / Livehouse stage / 32-entry Codex!
// ZERO modifications to Antigravity composer toolbar, model picker, or 512K vial!
(function (root) {
  'use strict';

  const coreRig = root.__mygoMascotRig || (typeof window !== 'undefined' ? window.__mygoMascotRig : null);
  const coreAtlas = root.__mygoMascotAtlas || (typeof window !== 'undefined' ? window.__mygoMascotAtlas : null);
  const coreBond = root.__mygoMascotBond || (typeof window !== 'undefined' ? window.__mygoMascotBond : null);
  if (!coreRig || typeof coreRig.mountDualMascotStage !== 'function') return;

  const PREFS_KEY = 'mygo-prism:prism-prefs-v1';
  const PREFS_EVENT = 'mygo-prism:prefs-updated';
  const SIDE_COMPOSER_SEL = [
    '[data-testid="side-question-panel"] .surface-composer-card',
    '[data-testid="agent-side-panel"] .surface-composer-card',
    '[data-side-panel-focus-scope="true"] .surface-composer-card',
    '[data-side-panel-body] .surface-composer-card',
    '.agent-side-panel .surface-composer-card',
    '.aux-drawer .surface-composer-card',
    '#antigravity\\.agentSidePanelInputBox',
  ].join(',');

  const QUEUE_ROOF_SEL = '[data-testid="queued-messages-card"]';
  const POPUP_DIALOG_SEL = [
    '[data-testid="queued-messages-card"]',
    '[data-testid="interaction-takeover-card"]',
    '[data-testid="side-question-panel"]',
    '[data-testid="inline-permission-card"]',
    '[data-testid="computer-confirmation-card"]',
    '[data-testid="input-box-notification-card"]',
    '.agy-takeover-frame',
  ].join(',');

  const ALL_IDS = Object.freeze(['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi']);
  const VALID_SIZES = new Set(['xs']);
  const DEFAULT_SIZE = 'xs';
  const PRESET_MAP = Object.freeze({
    mygo5: { preset: 'mygo5', prismMascot: 'crab', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: [] },
    crychic5: { preset: 'crychic5', prismMascot: 'minis', era: 'crychic', roster: ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: [] },
    all7: { preset: 'all7', prismMascot: 'quad', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: [] },
  });

  const PRISM_MASCOT_TO_PRESET = Object.freeze({
    crab: 'mygo5',
    dual: 'mygo5',
    minis: 'crychic5',
    quad: 'all7',
    'quad-minis': 'all7',
  });

  function readPrefs(win) {
    const def = { preset: 'mygo5', era: 'mygo', size: DEFAULT_SIZE, hidden: false, roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: [], miniPileEnabled: false, sideMigratedV2: true };
    try {
      const raw = win?.localStorage?.getItem?.(PREFS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return def;
      const valid = (arr) => Array.isArray(arr) ? [...new Set(arr.filter((id) => coreRig.CHAR_PROFILES[id]))] : null;
      const roster = valid(p.roster);
      const sideRaw = valid(p.side);
      // One-time migration: clear legacy auto-seeded Side Conversation members (Sakiko & Mutsumi / Anon & Raana)
      // while preserving any characters the user intentionally throws into Side Conversation after upgrading.
      const migrated = p.sideMigratedV2 === true;
      const nextSide = migrated && sideRaw !== null ? sideRaw.filter((id) => !(roster && roster.includes(id))) : [];
      const out = {
        preset: typeof p.preset === 'string' ? p.preset : 'custom',
        era: p.era === 'crychic' ? 'crychic' : 'mygo',
        size: VALID_SIZES.has(p.size) ? p.size : DEFAULT_SIZE,
        hidden: Boolean(p.hidden),
        roster: roster && roster.length ? roster : def.roster,
        side: nextSide,
        miniPileEnabled: false,
        sideMigratedV2: true,
      };
      if (!migrated) {
        try { win?.localStorage?.setItem?.(PREFS_KEY, JSON.stringify(out)); } catch {}
      }
      return out;
    } catch {
      return def;
    }
  }

  function savePrefs(win, prefs, emit = true) {
    const prev = readPrefs(win);
    const fallbackSize = VALID_SIZES.has(prefs?.size) ? prefs.size : prev.size;
    const clean = {
      preset: typeof prefs.preset === 'string' ? prefs.preset : 'custom',
      era: prefs.era === 'crychic' ? 'crychic' : 'mygo',
      size: VALID_SIZES.has(fallbackSize) ? fallbackSize : DEFAULT_SIZE,
      hidden: prefs.hidden !== undefined ? Boolean(prefs.hidden) : false,
      roster: Array.isArray(prefs.roster) ? [...new Set(prefs.roster.filter((id) => coreRig.CHAR_PROFILES[id]))] : ['tomori', 'anon', 'raana', 'soyo', 'taki'],
      side: Array.isArray(prefs.side) ? [...new Set(prefs.side.filter((id) => coreRig.CHAR_PROFILES[id]))] : [],
      miniPileEnabled: false,
      sideMigratedV2: true,
    };
    clean.side = clean.side.filter((id) => !clean.roster.includes(id));
    try { win?.localStorage?.setItem?.(PREFS_KEY, JSON.stringify(clean)); } catch {}
    if (emit && win && typeof win.dispatchEvent === 'function') {
      try {
        const CEv = win.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
        if (CEv) win.dispatchEvent(new CEv(PREFS_EVENT, { detail: clean }));
      } catch {}
    }
    return clean;
  }

  let activeMainRig = null;
  let activeMainHost = null;
  let activeMainMonitor = null;
  let activeSideRig = null;
  let activeSideHost = null;
  let activeSideAnchor = null;
  let activeSideMonitor = null;
  let sideScanTimer = 0;
  let sideDomObserver = null;
  let origVertTransition = null;
  let hookedHopObj = null;
  let lastAppliedMascotCfg = null;

  function isNodeVisible(el, win) {
    if (!el || el.isConnected === false || el.hidden) return false;
    try {
      if (el.getAttribute?.('aria-hidden') === 'true') return false;
      const cls = typeof el.className === 'string' ? el.className : '';
      if (/(?:^|\s)(?:hidden|sr-only|h-0|max-h-0)(?:\s|$)/.test(cls)) return false;
      const cs = win?.getComputedStyle?.(el);
      if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0')) return false;
      const r = el.getBoundingClientRect?.();
      if (!r || r.width < 24 || r.height < 14) return false;
      return true;
    } catch {
      return false;
    }
  }

  // Unified roof-jump & dialog-popup monitor for BOTH Main and Side stages!
  // Covers: Side Queue cards (re-anchoring activeSideHost!), Takeover/Permission/Question dialogs,
  // and sudden upward composer growth (filtering out window resizes via stationary bottom invariant).
  function createRoofJumpMonitor({ rig, hostEl, getBaseAnchor, getScopeEl, allowReanchorQueue = false, doc, win }) {
    let disposed = false;
    let rafId = 0;
    let lastPuntAt = 0;
    let lastDropAt = 0;
    let lastWinH = Number(win?.innerHeight) || 0;
    let lastWinW = Number(win?.innerWidth) || 0;
    let lastTop = null;
    let lastBottom = null;
    let lastQueueEl = null;
    let lastQueueH = 0;
    let seenDialogs = new Set();
    let seenDialogHeights = new Map();
    let ro = null;
    let mo = null;

    const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
    const clampPx = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));

    const firePunt = (deltaPx) => {
      const t = now();
      if (t - lastPuntAt < 340) return false;
      lastPuntAt = t;
      try { rig.notify('roof-punt', { deltaPx: clampPx(deltaPx || 52, 28, 120) }); } catch {}
      return true;
    };

    const fireDrop = (deltaPx) => {
      const t = now();
      if (t - lastDropAt < 340) return false;
      lastDropAt = t;
      try { rig.notify('roof-drop', { deltaPx: clampPx(deltaPx || 52, 28, 120) }); } catch {}
      return true;
    };

    const findQueueCardInScope = (scope, baseAnchor) => {
      if (!scope || !scope.querySelectorAll) return null;
      const cards = scope.querySelectorAll(QUEUE_ROOF_SEL);
      for (const c of cards) {
        if (!c || c === baseAnchor || c.contains?.(baseAnchor)) continue;
        if (isNodeVisible(c, win)) return c;
      }
      return null;
    };

    const collectVisibleDialogs = (scope, baseAnchor) => {
      const out = [];
      if (!scope || !scope.querySelectorAll) return out;
      const baseR = baseAnchor?.getBoundingClientRect?.() || hostEl?.getBoundingClientRect?.() || null;
      const nodes = scope.querySelectorAll(POPUP_DIALOG_SEL);
      for (const n of nodes) {
        if (!n || n === baseAnchor || n === hostEl || n.contains?.(baseAnchor) || n.contains?.(hostEl)) continue;
        if (!isNodeVisible(n, win)) continue;
        if (baseR) {
          const nr = n.getBoundingClientRect?.();
          if (nr && nr.bottom > baseR.bottom + 24) continue;
          if (nr && baseR.top - nr.bottom > 280) continue;
        }
        out.push(n);
      }
      return out;
    };

    const reanchorTo = (target) => {
      if (!target || !hostEl || hostEl.parentElement === target) return false;
      try {
        const cs = win?.getComputedStyle?.(target);
        if (cs?.position === 'static') target.style.position = 'relative';
        if (cs?.overflow === 'hidden' || cs?.overflowY === 'hidden') target.style.overflow = 'visible';
        target.appendChild(hostEl);
        return true;
      } catch {
        return false;
      }
    };

    const checkNow = (initOnly = false) => {
      if (disposed || !hostEl || hostEl.isConnected === false) return;
      const baseAnchor = getBaseAnchor?.() || hostEl.parentElement;
      const scope = getScopeEl?.(baseAnchor) || baseAnchor?.parentElement || null;
      if (!baseAnchor || !scope) return;

      const curWinH = Number(win?.innerHeight) || 0;
      const curWinW = Number(win?.innerWidth) || 0;
      const windowResized = (lastWinH > 0 && Math.abs(curWinH - lastWinH) >= 4) || (lastWinW > 0 && Math.abs(curWinW - lastWinW) >= 4);
      lastWinH = curWinH;
      lastWinW = curWinW;

      let triggeredThisPass = false;

      // 1. Dynamic Side Queue Card re-anchoring (mirrors ui-runtime.js queuedCrabAnchor for Side Conversation!)
      if (allowReanchorQueue) {
        const qCard = findQueueCardInScope(scope, baseAnchor);
        if (qCard) {
          const qh = Math.round(qCard.offsetHeight || qCard.getBoundingClientRect?.()?.height || 54);
          if (qCard !== lastQueueEl) {
            reanchorTo(qCard);
            lastQueueEl = qCard;
            lastQueueH = qh;
            if (!initOnly) triggeredThisPass = firePunt(qh);
          } else if (!initOnly && lastQueueH > 0 && Math.abs(qh - lastQueueH) >= 14) {
            const dh = Math.abs(qh - lastQueueH);
            triggeredThisPass = qh > lastQueueH ? firePunt(dh) : fireDrop(dh);
            lastQueueH = qh;
          }
        } else if (lastQueueEl) {
          const prevH = lastQueueH || 54;
          lastQueueEl = null;
          lastQueueH = 0;
          reanchorTo(baseAnchor);
          if (!initOnly) triggeredThisPass = fireDrop(prevH);
        }
      }

      // 2. Track newly popped-up or dismissed dialog/takeover/permission/queue cards directly above composer
      const visDialogs = collectVisibleDialogs(scope, baseAnchor);
      const nextSet = new Set(visDialogs);
      let newMaxH = 0;
      let goneMaxH = 0;
      for (const d of visDialogs) {
        const h = Math.round(d.offsetHeight || d.getBoundingClientRect?.()?.height || 54);
        if (!seenDialogs.has(d)) newMaxH = Math.max(newMaxH, h);
        seenDialogHeights.set(d, h);
      }
      for (const prevD of seenDialogs) {
        if (!nextSet.has(prevD)) {
          goneMaxH = Math.max(goneMaxH, seenDialogHeights.get(prevD) || 54);
          seenDialogHeights.delete(prevD);
        }
      }
      seenDialogs = nextSet;

      if (!initOnly && !triggeredThisPass && !windowResized) {
        if (newMaxH > 0) triggeredThisPass = firePunt(newMaxH);
        else if (goneMaxH > 0 && nextSet.size === 0) triggeredThisPass = fireDrop(goneMaxH);
      }

      // 3. Measure actual roof geometry shift (catches composer multiline growth, attachment trays, or unclassed popups)
      const hr = hostEl.getBoundingClientRect?.();
      const br = baseAnchor.getBoundingClientRect?.();
      if (hr && hr.width > 0 && br && br.width > 0) {
        const curTop = hr.top;
        const curBottom = br.bottom;
        if (!initOnly && !triggeredThisPass && !windowResized && lastTop !== null && lastBottom !== null) {
          const bottomStable = Math.abs(curBottom - lastBottom) <= 18;
          const dyUp = lastTop - curTop;
          if (bottomStable && dyUp >= 16) {
            firePunt(dyUp);
          } else if (bottomStable && dyUp <= -16) {
            fireDrop(-dyUp);
          }
        }
        lastTop = curTop;
        lastBottom = curBottom;
      }
    };

    const scheduleCheck = () => {
      if (disposed || rafId) return;
      const raf = typeof win?.requestAnimationFrame === 'function' ? win.requestAnimationFrame.bind(win) : (fn) => setTimeout(fn, 16);
      rafId = raf(() => {
        rafId = 0;
        checkNow(false);
      });
    };

    checkNow(true);

    try {
      const RO = win?.ResizeObserver || (typeof ResizeObserver === 'function' ? ResizeObserver : null);
      if (RO) {
        ro = new RO(() => scheduleCheck());
        const baseAnchor = getBaseAnchor?.() || hostEl.parentElement;
        const scope = getScopeEl?.(baseAnchor) || baseAnchor?.parentElement;
        if (baseAnchor) ro.observe(baseAnchor);
        if (scope && scope !== baseAnchor) ro.observe(scope);
      }
    } catch {}

    try {
      const MO = win?.MutationObserver || (typeof MutationObserver === 'function' ? MutationObserver : null);
      const baseAnchor = getBaseAnchor?.() || hostEl.parentElement;
      const scope = getScopeEl?.(baseAnchor) || baseAnchor?.parentElement;
      if (MO && scope) {
        mo = new MO(() => scheduleCheck());
        mo.observe(scope, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-state', 'data-ag-cs-queued', 'data-ag-cs-takeover'],
        });
      }
    } catch {}

    return {
      checkNow: () => checkNow(false),
      markExternalPunt() { lastPuntAt = now(); checkNow(true); },
      markExternalDrop() { lastDropAt = now(); checkNow(true); },
      dispose() {
        disposed = true;
        if (rafId) {
          try { (win?.cancelAnimationFrame || clearTimeout)(rafId); } catch {}
          rafId = 0;
        }
        try { ro?.disconnect(); } catch {}
        try { mo?.disconnect(); } catch {}
        ro = null;
        mo = null;
      },
    };
  }

  function installHopQueueBridge(win) {
    const hop = win?.__agPrismMascotHop || root.__agPrismMascotHop;
    if (!hop || typeof hop.runVerticalRoofTransition !== 'function') return;
    if (hookedHopObj === hop && origVertTransition) return;
    origVertTransition = hop.runVerticalRoofTransition;
    hookedHopObj = hop;
    hop.runVerticalRoofTransition = function patchedMygoVertRoof(opts = {}) {
      if (activeMainRig && opts && opts.stageEl) {
        const dy = Number(opts.deltaPx) || 54;
        const samePaneAsSide = Boolean(
          activeSideRig && activeSideAnchor && opts.toAnchor &&
          (opts.toAnchor === activeSideAnchor ||
            opts.toAnchor.contains?.(activeSideAnchor) ||
            activeSideAnchor.contains?.(opts.toAnchor) ||
            (opts.stageEl.parentElement && opts.stageEl.parentElement === activeSideHost?.parentElement))
        );
        if (opts.direction === 'hop-up') {
          activeMainMonitor?.markExternalPunt();
          try { activeMainRig.notify('roof-punt', { deltaPx: dy }); } catch {}
          if (samePaneAsSide) {
            activeSideMonitor?.markExternalPunt();
            try { activeSideRig.notify('roof-punt', { deltaPx: dy }); } catch {}
          }
          return { animated: false, handledByMygo: true, phase: 'roof-punt' };
        }
        if (opts.direction === 'gravity-land') {
          activeMainMonitor?.markExternalDrop();
          try { activeMainRig.notify('roof-drop', { deltaPx: dy }); } catch {}
          if (samePaneAsSide) {
            activeSideMonitor?.markExternalDrop();
            try { activeSideRig.notify('roof-drop', { deltaPx: dy }); } catch {}
          }
          if (typeof opts.onComplete === 'function') {
            setTimeout(() => { try { opts.onComplete({ completed: true, phase: 'roof-drop' }); } catch {} }, 420);
          }
          return { animated: false, handledByMygo: true, phase: 'roof-drop' };
        }
      }
      return origVertTransition.call(this, opts);
    };
  }

  function uninstallHopQueueBridge() {
    if (hookedHopObj && origVertTransition) {
      try { hookedHopObj.runVerticalRoofTransition = origVertTransition; } catch {}
    }
    hookedHopObj = null;
    origVertTransition = null;
  }

  function teardownSidePeer() {
    if (activeSideMonitor) {
      try { activeSideMonitor.dispose(); } catch {}
      activeSideMonitor = null;
    }
    if (activeSideRig) {
      try { activeSideRig.dispose(); } catch {}
      activeSideRig = null;
    }
    if (activeSideHost) {
      try { activeSideHost.remove(); } catch {}
      activeSideHost = null;
    }
    activeSideAnchor = null;
  }

  function syncActiveRigsFromPrefs(prefs) {
    if (!prefs) return;
    const sameList = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
    if (activeMainRig) {
      const curState = activeMainRig.getState?.() || {};
      const next = {};
      if (prefs.era !== curState.era) next.era = prefs.era;
      if (VALID_SIZES.has(prefs.size) && prefs.size !== curState.size) next.size = prefs.size;
      if (Boolean(prefs.hidden) !== Boolean(curState.hidden)) next.hidden = Boolean(prefs.hidden);
      if (!sameList(prefs.roster, curState.roster)) next.roster = prefs.roster.slice();
      if (Object.keys(next).length) activeMainRig.setState(next);
    }
    if (activeSideRig) {
      const curSide = activeSideRig.getState?.() || {};
      const nextSide = {};
      if (prefs.era !== curSide.era) nextSide.era = prefs.era;
      if (VALID_SIZES.has(prefs.size) && prefs.size !== curSide.size) nextSide.size = prefs.size;
      if (Boolean(prefs.hidden) !== Boolean(curSide.hidden)) nextSide.hidden = Boolean(prefs.hidden);
      if (!sameList(prefs.side, curSide.roster)) nextSide.roster = prefs.side.slice();
      if (Object.keys(nextSide).length) activeSideRig.setState(nextSide);
    }
  }

  function mountDualMascotStage(hostEl, prismOptions = {}) {
    if (!hostEl) return null;
    const doc = hostEl.ownerDocument;
    const win = doc?.defaultView || (typeof window !== 'undefined' ? window : root);
    let prefs = readPrefs(win);

    // Respect explicit sandbox/standalone options if caller passes explicit roster/stageId
    const isPrismHost = Boolean(
      hostEl.classList?.contains?.('ag-cs-dual-stage') ||
      hostEl.getAttribute?.('data-mascot-stage') === 'true' ||
      prismOptions.mascot !== undefined
    );
    if (!isPrismHost) {
      return coreRig.mountDualMascotStage(hostEl, prismOptions);
    }

    lastAppliedMascotCfg = prismOptions.mascot || null;

    const applyPreset = (key) => {
      const pre = PRESET_MAP[key] || PRESET_MAP.mygo5;
      prefs = savePrefs(win, {
        preset: pre.preset,
        era: pre.era,
        size: prefs.size,
        roster: pre.roster.slice(),
        side: pre.side.slice(),
      });
      syncActiveRigsFromPrefs(prefs);
    };

    const applySizePref = (sz) => {
      if (!VALID_SIZES.has(sz)) return;
      prefs = savePrefs(win, { ...prefs, size: sz });
      syncActiveRigsFromPrefs(prefs);
    };

    const applyHiddenPref = (h) => {
      prefs = savePrefs(win, { ...prefs, hidden: Boolean(h) });
      syncActiveRigsFromPrefs(prefs);
    };

    const mountedAt = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    const syncSidePeer = () => {
      if (!activeMainRig || !doc?.querySelectorAll) return;
      const mainAnchor = hostEl.parentElement || hostEl;
      let candidate = null;
      try {
        const nodes = doc.querySelectorAll(SIDE_COMPOSER_SEL);
        for (const n of nodes) {
          if (!n || n === mainAnchor || n.contains?.(hostEl) || hostEl.contains?.(n)) continue;
          const r = n.getBoundingClientRect?.();
          if (r && r.width >= 160 && r.height >= 36) { candidate = n; break; }
        }
      } catch {}

      if (!candidate) {
        if (activeSideRig) teardownSidePeer();
        return;
      }
      if (candidate === activeSideAnchor && activeSideRig) {
        activeSideMonitor?.checkNow();
        return;
      }

      const isFreshDialogPop = ((typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()) - mountedAt) > 450;
      teardownSidePeer();
      try {
        if (win.getComputedStyle?.(candidate)?.position === 'static') candidate.style.position = 'relative';
        const sh = doc.createElement('div');
        sh.className = 'ag-cs-crab ag-cs-dual-stage';
        sh.setAttribute('data-mygo-side-stage', '1');
        sh.setAttribute('data-ag-owned', '1');
        sh.style.cssText = 'position:absolute;inset-inline:0;bottom:calc(100% - 8px);height:86px;z-index:22;pointer-events:none;overflow:visible;';
        candidate.appendChild(sh);
        const mainSet = new Set(activeMainRig.getRosterIds());
        const sideInit = prefs.side.filter((id) => !mainSet.has(id));
        activeSideAnchor = candidate;
        activeSideHost = sh;
        activeSideRig = coreRig.mountDualMascotStage(sh, {
          stageId: 'side',
          stageLabel: '侧边对话',
          recoilEl: candidate,
          allowEmptyRoster: true,
          showHabitat: false,
          showQuickSwitch: true,
          showQuickToggle: false,
          atlas: coreAtlas,
          era: prefs.era,
          size: prefs.size,
          hidden: Boolean(prefs.hidden),
          roster: sideInit,
          miniPileEnabled: false,
          bubblesEnabled: true,
          reducedMotion: Boolean(prismOptions.reducedMotion),
          onPresetSelect: applyPreset,
          onSizeSelect: applySizePref,
          onHiddenChange: applyHiddenPref,
          onRosterChange: (ids) => {
            prefs = savePrefs(win, { ...prefs, preset: 'custom', side: ids.slice() });
          },
        });
        activeSideMonitor = createRoofJumpMonitor({
          rig: activeSideRig,
          hostEl: sh,
          getBaseAnchor: () => activeSideAnchor,
          getScopeEl: (base) =>
            base?.closest?.('[data-testid="side-question-panel"], [data-testid="agent-side-panel"], [data-side-panel-focus-scope="true"], [data-side-panel-body], .agent-side-panel, .aux-drawer') ||
            base?.closest?.('[data-testid="agent-input-box"]') ||
            base?.parentElement || null,
          allowReanchorQueue: true,
          doc,
          win,
        });
        // If a Side Conversation dialog just popped open dynamically, punt Sakiko & Mutsumi joyfully into the air!
        if (isFreshDialogPop && sideInit.length && !prefs.hidden) {
          setTimeout(() => {
            try { activeSideRig?.notify?.('roof-punt', { deltaPx: 48 }); } catch {}
          }, 36);
        }
      } catch {
        teardownSidePeer();
      }
    };

    const rig = coreRig.mountDualMascotStage(hostEl, {
      stageId: 'main',
      stageLabel: '主对话',
      recoilEl: hostEl.parentElement || null,
      allowEmptyRoster: true,
      showQuickSwitch: true,
      showQuickToggle: true,
      atlas: coreAtlas,
      era: prefs.era,
      size: prefs.size,
      hidden: Boolean(prefs.hidden),
      roster: prefs.roster,
      bubblesEnabled: true,
      miniPileEnabled: false,
      camp: prismOptions.camp || 'claude',
      streaming: Boolean(prismOptions.streaming),
      streamTier: Number(prismOptions.streamTier || 2),
      hasError: Boolean(prismOptions.hasError),
      reducedMotion: Boolean(prismOptions.reducedMotion),
      onPresetSelect: applyPreset,
      onSizeSelect: applySizePref,
      onHiddenChange: applyHiddenPref,
      onRosterChange: (ids) => {
        prefs = savePrefs(win, { ...prefs, preset: 'custom', roster: ids.slice() });
      },
    });
    activeMainRig = rig;
    activeMainHost = hostEl;
    if (activeMainMonitor) { try { activeMainMonitor.dispose(); } catch {} }
    activeMainMonitor = createRoofJumpMonitor({
      rig,
      hostEl,
      getBaseAnchor: () => hostEl.parentElement,
      getScopeEl: (base) =>
        base?.closest?.('[data-testid="conversation-view"], [data-tiling-pane]') ||
        base?.closest?.('[data-testid="agent-input-box"]') ||
        base?.parentElement || null,
      allowReanchorQueue: false,
      doc,
      win,
    });
    installHopQueueBridge(win);

    // Live sync whenever Prism Dock tab or Livehouse Stage modal updates MyGO prefs!
    const onPrefsEvent = (ev) => {
      prefs = (ev?.detail && typeof ev.detail === 'object') ? ev.detail : readPrefs(win);
      syncActiveRigsFromPrefs(prefs);
    };
    win?.addEventListener?.(PREFS_EVENT, onPrefsEvent);

    // Passive input typing watcher on real Antigravity composer (never mutates composer DOM!)
    let lastTypeText = '';
    const onInput = (ev) => {
      const t = ev?.target;
      if (!t || !hostEl.parentElement) return;
      const box = hostEl.parentElement.closest?.('[data-testid="agent-input-box"], .surface-composer-card') || hostEl.parentElement;
      if (!box || !box.contains?.(t)) return;
      const txt = typeof t.value === 'string' ? t.value : String(t.textContent || '');
      if (txt === lastTypeText) return;
      lastTypeText = txt;
      rig.onUserType(txt);
    };
    doc?.addEventListener?.('input', onInput, true);

    // Instant global hotkey: Option+Shift+M (Mac) / Alt+Shift+M (Win) toggles mascot hidden/visible in 0ms!
    const onHotkey = (ev) => {
      if (!ev || !ev.altKey || !ev.shiftKey || ev.ctrlKey || ev.metaKey || ev.repeat) return;
      if (ev.code !== 'KeyM' && String(ev.key || '').toLowerCase() !== 'm') return;
      ev.preventDefault?.();
      ev.stopPropagation?.();
      applyHiddenPref(!prefs.hidden);
    };
    win?.addEventListener?.('keydown', onHotkey, true);

    syncSidePeer();
    clearInterval(sideScanTimer);
    sideScanTimer = setInterval(syncSidePeer, 2000);
    if (sideDomObserver) { try { sideDomObserver.disconnect(); } catch {} sideDomObserver = null; }
    try {
      const MO = win?.MutationObserver || (typeof MutationObserver === 'function' ? MutationObserver : null);
      if (MO && doc?.body) {
        let sideRaf = 0;
        sideDomObserver = new MO(() => {
          if (sideRaf) return;
          const raf = typeof win?.requestAnimationFrame === 'function' ? win.requestAnimationFrame.bind(win) : (fn) => setTimeout(fn, 24);
          sideRaf = raf(() => { sideRaf = 0; syncSidePeer(); });
        });
        sideDomObserver.observe(doc.body, { childList: true, subtree: true });
      }
    } catch {}

    const origSetState = rig.setState.bind(rig);
    const origDispose = rig.dispose.bind(rig);

    return {
      ...rig,
      setState(next = {}) {
        const safeNext = {};
        if (next.camp !== undefined) safeNext.camp = next.camp;
        if (next.streaming !== undefined) safeNext.streaming = Boolean(next.streaming);
        if (next.streamTier !== undefined) safeNext.streamTier = Number(next.streamTier || 2);
        if (next.hasError !== undefined) safeNext.hasError = Boolean(next.hasError);
        if (next.reducedMotion !== undefined) safeNext.reducedMotion = Boolean(next.reducedMotion);
        if (next.era === 'mygo' || next.era === 'crychic') {
          safeNext.era = next.era;
          prefs = savePrefs(win, { ...prefs, era: next.era }, false);
          activeSideRig?.setState({ era: next.era });
        }
        if (VALID_SIZES.has(next.size)) {
          safeNext.size = next.size;
          prefs = savePrefs(win, { ...prefs, size: next.size }, false);
          activeSideRig?.setState({ size: next.size });
        }
        // If user switched Prism mascot preset externally (crab / minis / quad), honor freshly saved Dock prefs or map cleanly!
        if (typeof next.mascot === 'string' && next.mascot !== lastAppliedMascotCfg && next.mascot !== 'off') {
          lastAppliedMascotCfg = next.mascot;
          const latest = readPrefs(win);
          if (latest.preset === 'custom' && next.mascot.startsWith('r:')) {
            prefs = latest;
            syncActiveRigsFromPrefs(prefs);
          } else {
            const mapped = PRISM_MASCOT_TO_PRESET[next.mascot];
            if (mapped && latest.preset === mapped) {
              prefs = latest;
              syncActiveRigsFromPrefs(prefs);
            } else if (mapped && PRESET_MAP[mapped]) {
              applyPreset(mapped);
            }
          }
        }
        if (Object.keys(safeNext).length) origSetState(safeNext);
      },
      destroy() { this.dispose(); },
      dispose() {
        clearInterval(sideScanTimer);
        sideScanTimer = 0;
        if (sideDomObserver) { try { sideDomObserver.disconnect(); } catch {} sideDomObserver = null; }
        win?.removeEventListener?.(PREFS_EVENT, onPrefsEvent);
        win?.removeEventListener?.('keydown', onHotkey, true);
        doc?.removeEventListener?.('input', onInput, true);
        if (activeMainRig === rig) {
          activeMainRig = null;
          activeMainHost = null;
          if (activeMainMonitor) { try { activeMainMonitor.dispose(); } catch {} activeMainMonitor = null; }
          uninstallHopQueueBridge();
          teardownSidePeer();
        }
        origDispose();
      },
    };
  }

  const mygoBridge = {
    PREFS_KEY,
    PREFS_EVENT,
    ALL_IDS,
    PRESET_MAP,
    readPrefs: (w) => readPrefs(w || (typeof window !== 'undefined' ? window : root)),
    savePrefs: (w, p) => savePrefs(w || (typeof window !== 'undefined' ? window : root), p, true),
    applyPreset: (key, w) => {
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const pre = PRESET_MAP[key] || PRESET_MAP.mygo5;
      const saved = savePrefs(targetWin, { preset: pre.preset, era: pre.era, size: cur.size, roster: pre.roster.slice(), side: pre.side.slice() }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    setSize: (size, w) => {
      if (!VALID_SIZES.has(size)) return null;
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const saved = savePrefs(targetWin, { ...cur, size }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    setHidden: (hidden, w) => {
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const saved = savePrefs(targetWin, { ...cur, hidden: Boolean(hidden) }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    toggleHidden: (w) => {
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const saved = savePrefs(targetWin, { ...cur, hidden: !cur.hidden }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    setEra: (era, w) => {
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const saved = savePrefs(targetWin, { ...cur, era: era === 'crychic' ? 'crychic' : 'mygo' }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    toggleChar: (charId, w) => {
      if (!coreRig.CHAR_PROFILES[charId]) return null;
      const targetWin = w || (typeof window !== 'undefined' ? window : root);
      const cur = readPrefs(targetWin);
      const has = cur.roster.includes(charId);
      const nextRoster = has ? cur.roster.filter((id) => id !== charId) : [...cur.roster, charId];
      const nextSide = has ? cur.side : cur.side.filter((id) => id !== charId);
      const saved = savePrefs(targetWin, { ...cur, preset: 'custom', roster: nextRoster, side: nextSide }, true);
      syncActiveRigsFromPrefs(saved);
      return saved;
    },
    triggerDemo: (kind) => { try { activeMainRig?.triggerDemo?.(kind); } catch {} },
    getAtlas: () => coreAtlas,
    getBond: () => coreBond,
    getProfiles: () => coreRig.CHAR_PROFILES,
  };

  const prismApi = {
    ...coreRig,
    mountDualMascotStage,
    createDualMascotRig: mountDualMascotStage,
    bond: coreBond,
    atlas: coreAtlas,
    mygoBridge,
    dispose: () => {
      clearInterval(sideScanTimer);
      sideScanTimer = 0;
      if (sideDomObserver) { try { sideDomObserver.disconnect(); } catch {} sideDomObserver = null; }
      if (activeMainMonitor) { try { activeMainMonitor.dispose(); } catch {} activeMainMonitor = null; }
      uninstallHopQueueBridge();
      teardownSidePeer();
      if (activeMainRig) { try { activeMainRig.dispose(); } catch {} activeMainRig = null; activeMainHost = null; }
    },
  };

  root.__mygoPrismBridge = mygoBridge;
  root.__agDualMascotRig = prismApi;
  if (typeof window !== 'undefined' && window && window !== root) {
    window.__mygoPrismBridge = mygoBridge;
    window.__agDualMascotRig = prismApi;
  }
  if (typeof module === 'object' && module.exports) module.exports = prismApi;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
