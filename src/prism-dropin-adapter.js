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
    '#antigravity\\.agentSidePanelInputBox',
  ].join(',');

  const ALL_IDS = Object.freeze(['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi']);
  const VALID_SIZES = new Set(['xs']);
  const DEFAULT_SIZE = 'xs';
  const PRESET_MAP = Object.freeze({
    mygo5: { preset: 'mygo5', prismMascot: 'crab', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: ['sakiko', 'mutsumi'] },
    crychic5: { preset: 'crychic5', prismMascot: 'minis', era: 'crychic', roster: ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'], side: ['anon', 'raana'] },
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
    const def = { preset: 'mygo5', era: 'mygo', size: DEFAULT_SIZE, hidden: false, roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'], side: ['sakiko', 'mutsumi'], miniPileEnabled: false };
    try {
      const raw = win?.localStorage?.getItem?.(PREFS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return def;
      const valid = (arr) => Array.isArray(arr) ? [...new Set(arr.filter((id) => coreRig.CHAR_PROFILES[id]))] : null;
      const roster = valid(p.roster);
      const side = valid(p.side);
      return {
        preset: typeof p.preset === 'string' ? p.preset : 'custom',
        era: p.era === 'crychic' ? 'crychic' : 'mygo',
        size: VALID_SIZES.has(p.size) ? p.size : DEFAULT_SIZE,
        hidden: Boolean(p.hidden),
        roster: roster && roster.length ? roster : def.roster,
        side: side !== null ? side.filter((id) => !(roster && roster.includes(id))) : def.side,
        miniPileEnabled: false,
      };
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
  let activeSideRig = null;
  let activeSideHost = null;
  let activeSideAnchor = null;
  let sideScanTimer = 0;
  let origVertTransition = null;
  let hookedHopObj = null;
  let lastAppliedMascotCfg = null;

  function installHopQueueBridge(win) {
    const hop = win?.__agPrismMascotHop || root.__agPrismMascotHop;
    if (!hop || typeof hop.runVerticalRoofTransition !== 'function') return;
    if (hookedHopObj === hop && origVertTransition) return;
    origVertTransition = hop.runVerticalRoofTransition;
    hookedHopObj = hop;
    hop.runVerticalRoofTransition = function patchedMygoVertRoof(opts = {}) {
      if (activeMainRig && opts && opts.stageEl) {
        const dy = Number(opts.deltaPx) || 54;
        if (opts.direction === 'hop-up') {
          try { activeMainRig.notify('roof-punt', { deltaPx: dy }); } catch {}
          return { animated: false, handledByMygo: true, phase: 'roof-punt' };
        }
        if (opts.direction === 'gravity-land') {
          try { activeMainRig.notify('roof-drop', { deltaPx: dy }); } catch {}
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
      if (candidate === activeSideAnchor && activeSideRig) return;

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
        win?.removeEventListener?.(PREFS_EVENT, onPrefsEvent);
        win?.removeEventListener?.('keydown', onHotkey, true);
        doc?.removeEventListener?.('input', onInput, true);
        if (activeMainRig === rig) {
          activeMainRig = null;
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
      uninstallHopQueueBridge();
      teardownSidePeer();
      if (activeMainRig) { try { activeMainRig.dispose(); } catch {} activeMainRig = null; }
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
