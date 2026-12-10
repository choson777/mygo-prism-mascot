// MyGO!!!!! x CRYCHIC Bond Level & 24-Entry Scene Codex Core (0 deps, 0fps idle)
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && typeof root === 'object') {
    root.__mygoMascotBond = api;
    root.__agPrismMascotBond = api;
    try {
      if (root.window && root.window !== root) {
        root.window.__mygoMascotBond = api;
        root.window.__agPrismMascotBond = api;
      }
    } catch {}
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function (G) {
  'use strict';

  const STORAGE_KEY = 'mygo-prism:mascot-bond-v2';
  const EVENT_NAME = 'ag-prism:mascot-bond-updated';

  const CHAR_META = Object.freeze([
    Object.freeze({ id: 'tomori', name: '高松灯', en: 'Tomori', band: ['mygo', 'crychic'], hex: '#77BBDD', role: '主唱 / 歌词本', implemented: true }),
    Object.freeze({ id: 'anon', name: '千早爱音', en: 'Anon', band: ['mygo'], hex: '#FF8899', role: '吉他 / 自拍', implemented: true }),
    Object.freeze({ id: 'raana', name: '要乐奈', en: 'Rāna', band: ['mygo'], hex: '#4ADE80', role: '吉他 / 抹茶芭菲', implemented: true }),
    Object.freeze({ id: 'soyo', name: '长崎爽世', en: 'Soyo', band: ['mygo', 'crychic'], hex: '#EAB308', role: '贝斯 / 红茶', implemented: true }),
    Object.freeze({ id: 'taki', name: '椎名立希', en: 'Taki', band: ['mygo', 'crychic'], hex: '#818CF8', role: '鼓手 / 护灯', implemented: true }),
    Object.freeze({ id: 'sakiko', name: '丰川祥子', en: 'Sakiko', band: ['crychic'], hex: '#60A5FA', role: '键盘 / 雨伞', implemented: true }),
    Object.freeze({ id: 'mutsumi', name: '若叶睦', en: 'Mutsumi', band: ['crychic'], hex: '#6EE7B7', role: '吉他 / 黄瓜', implemented: true }),
  ]);

  const PET_SPECIES = Object.freeze(CHAR_META.map((c) => c.id));
  const PET_SET = new Set(PET_SPECIES);

  const BOND_LEVELS = Object.freeze([
    Object.freeze({ lv: 1, minXp: 0, title: '迷路之人' }),
    Object.freeze({ lv: 2, minXp: 30, title: '临时排练' }),
    Object.freeze({ lv: 3, minXp: 90, title: '共享创可贴' }),
    Object.freeze({ lv: 4, minXp: 200, title: '迷子同伴' }),
    Object.freeze({ lv: 5, minXp: 360, title: '一辈子组乐队' }),
  ]);

  const entry = (id, cat, xp, cdMs, title, hint, extra = null) =>
    Object.freeze({ id, cat, xp, cdMs, title, hint, ...(extra || {}) });

  const CODEX_CATALOG = Object.freeze([
    // Direct touch & feeding (8)
    entry('poke', 'direct', 4, 2000, '轻戳回应', '点击任意成员观察她们的专属反应曲线'),
    entry('pet', 'direct', 6, 3500, '温柔摸头', '长按角色超过 0.35 秒触发害羞/克制抚摸反馈'),
    entry('feed_favorite', 'direct', 14, 6000, '本命投喂', '右键投喂角色最爱的物件（灯→创可贴石头 / 爽世→红茶 / 祥子→红茶）'),
    entry('feed_parfait', 'direct', 10, 6000, '抹茶芭菲时间', '右键投喂抹茶芭菲'),
    entry('cucumber_reject', 'direct', 20, 10000, '黄瓜拒收现场', '给长崎爽世投喂新鲜黄瓜，或看迈腿黄瓜盆栽靠近爽世', { secret: true, clue: '把某种绿色蔬菜递给某位贝斯手试试看…', species: ['soyo'] }),
    entry('customer_service', 'direct', 22, 12000, '客服小祥破防现场', '给祥子递上「客服耳机」或在输入框输入「客服/打工」', { secret: true, clue: '高贵的大小姐放学后似乎有一份绝密兼职…', species: ['sakiko'] }),
    entry('toss_angry', 'direct', 5, 8000, '抛飞破防', '短时间内连续甩抛同一位成员 3 次'),
    entry('sleep_wake', 'direct', 5, 4000, '唤醒打盹', '叫醒正在打盹发呆的成员'),

    // Relationship & band drama (8)
    entry('pair_dialogue', 'drama', 10, 5000, '排练室对视闲聊', '拖动一位成员到同伴身边，或等她们散步相遇触发双人交替对话'),
    entry('rain_farewell', 'drama', 22, 10000, '满脑子都只想着自己呢', '触发爽世×祥子「什么都愿意做」世纪雨中名场面', { secret: true, clue: '当爽世在雨中说出「只要是我能做的…」', species: ['soyo', 'sakiko'] }),
    entry('crychic_memory', 'drama', 18, 8000, '昔日的白裙', '切换到 CRYCHIC 时代并让成员相遇，感受与现在的残酷反差', { species: ['tomori', 'soyo', 'sakiko'] }),
    entry('haruhikage_shock', 'drama', 25, 12000, '为什么要演奏春日影？！', '在 MyGO 时代输入「春日影」或触发 4 拍春日影完整分镜', { secret: true, clue: '在输入框里敲下那首绝对不能随便演奏的歌名…' }),
    entry('lifetime_band', 'drama', 18, 10000, '沉重的一辈子', '输入「一辈子」或触发灯认真提出一辈子组乐队的重力对白', { secret: true, clue: '说出高松灯最沉重也最真诚的那三个字…' }),
    entry('tomori_pebble', 'drama', 12, 8000, '奇怪的收集癖', '灯拿出创可贴、圆石头、像企鹅的落叶甚至潮虫向同伴分享', { species: ['tomori'] }),
    entry('live_encore', 'drama', 15, 10000, 'Live 合奏时间', '触发全员进入乐器专注演奏模式'),
    entry('mini_critters', 'drama', 10, 10000, '名场面梗道具彩蛋', '对话或自言自语提到企鹅/抹茶猫/黄瓜盆栽/耳机时当场弹出或拍飞像素梗道具'),
    entry('hair_pull', 'drama', 20, 8000, '扯头发修罗场', '触发暗黑重力对白中的扯头发互撕名场面，或点击「扯头发修罗场」按钮', { secret: true, clue: '当修罗场彻底失控、有人忍不住动手抓头发时…' }),
    entry('cross_throw', 'drama', 16, 8000, '跨对话空投快递', '把成员从侧边对话（Side Conversation）直接拖拽或抛飞进主对话屋顶'),
    entry('bowling_strike', 'drama', 15, 6000, '保龄球连环撞', '猛力甩飞一位成员撞向同伴，触发多米诺连环撞飞与专属痛呼'),
    entry('taki_guard', 'drama', 16, 8000, '护灯狂魔上线', '触发椎名立希护灯小剧场，或让立希与灯/爱音互动', { species: ['taki', 'tomori'] }),
    entry('anon_london', 'drama', 16, 8000, '紧急逃往英国', '触发千早爱音「气氛太重我要回伦敦啦」名场面', { species: ['anon'] }),
    entry('raana_cat', 'drama', 18, 8000, '有趣的女人 / 液体猫', '给要乐奈投喂抹茶芭菲，或看她原地变成液态猫', { species: ['raana'] }),
    entry('mutsumi_cucumber', 'drama', 22, 10000, '从未觉得乐队开心过', '触发若叶睦向长崎爽世递黄瓜名场面或睦×祥子对话', { secret: true, clue: '当沉默的吉他手默默递出一根黄瓜时…', species: ['mutsumi', 'soyo'] }),

    // Antigravity Workflow (9)
    entry('typing_punct', 'workflow', 3, 6000, '歌词与标点共鸣', '在输入框敲字并在末尾加上 ? 或 !'),
    entry('send_salute', 'workflow', 4, 4000, '排练开始', '发送消息时值班 C 位成员回应'),
    entry('slash_theater', 'workflow', 8, 8000, '斜杠排练剧场', '输入 /plan /compact /boost /grill-me /schedule 等斜杠指令'),
    entry('camp_handoff', 'workflow', 5, 5000, '值班 C 位交接', '切换模型阵营或高推理档位触发成员接力'),
    entry('code_copied', 'workflow', 5, 6000, '乐谱抄录完成', '复制代码块时成员轻声回应'),
    entry('files_changed', 'workflow', 5, 8000, '曲谱修改围观', 'AI 编辑工作区文件时成员认真查看'),
    entry('task_complete', 'workflow', 8, 10000, '演出顺利收尾', '等待一次 AI 流式生成顺利完成'),
    entry('band_crisis', 'workflow', 8, 10000, '乐队解散危机', 'AI 报错或上下文瓶子飙红触发全员紧张小剧场'),
    entry('queue_punt', 'workflow', 12, 8000, '排队框弹射起步', '弹出 Queue 排队消息框把屋顶成员突然顶飞，看她们惊慌砸地'),
  ]);

  const CODEX_BY_ID = Object.fromEntries(CODEX_CATALOG.map((e) => [e.id, e]));

  function normalizeSpecies(sp) {
    if (typeof sp !== 'string') return null;
    if (sp === 'crab' || sp === 'clawd') return 'tomori';
    if (sp === 'cat') return 'soyo';
    if (sp === 'dragon') return 'sakiko';
    if (sp === 'whale') return 'anon';
    return PET_SET.has(sp) ? sp : null;
  }

  function resolveBondLevel(xp) {
    const val = Number.isFinite(Number(xp)) ? Math.max(0, Math.floor(Number(xp))) : 0;
    let idx = 0;
    for (let i = 1; i < BOND_LEVELS.length; i++) {
      if (val >= BOND_LEVELS[i].minXp) idx = i;
    }
    const cur = BOND_LEVELS[idx];
    const nxt = BOND_LEVELS[idx + 1] || null;
    const progress = nxt ? Math.max(0, Math.min(1, (val - cur.minXp) / (nxt.minXp - cur.minXp))) : 1;
    return { lv: cur.lv, title: cur.title, minXp: cur.minXp, nextMinXp: nxt ? nxt.minXp : null, xp: val, progress };
  }

  function emptyRaw() {
    const pets = {};
    for (const sp of PET_SPECIES) pets[sp] = { xp: 0 };
    return { v: 2, pets, codex: {} };
  }

  function resolveStorage(win, opts) {
    if (opts && opts.storage !== undefined) return opts.storage;
    try {
      if (win?.localStorage) return win.localStorage;
      if (typeof localStorage !== 'undefined') return localStorage;
    } catch {}
    return null;
  }

  function readSnapshot(win, opts) {
    const st = resolveStorage(win, opts);
    const base = emptyRaw();
    try {
      const raw = st?.getItem?.(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          for (const sp of PET_SPECIES) {
            const v = Number(parsed.pets?.[sp]?.xp);
            if (Number.isFinite(v) && v > 0) base.pets[sp].xp = Math.floor(v);
          }
          if (parsed.codex && typeof parsed.codex === 'object') {
            for (const [id, rec] of Object.entries(parsed.codex)) {
              if (!CODEX_BY_ID[id] || !rec || typeof rec !== 'object') continue;
              const n = Math.max(0, Math.floor(Number(rec.n) || 0));
              const p = Array.isArray(rec.p) ? rec.p.map(normalizeSpecies).filter(Boolean) : [];
              if (n > 0 || p.length > 0) base.codex[id] = { n, p: [...new Set(p)] };
            }
          }
        }
      }
    } catch {}
    return base;
  }

  function createBondStore(win, opts = {}) {
    const st = resolveStorage(win, opts);
    const getNow = typeof opts.nowFn === 'function' ? opts.nowFn : () => Date.now();
    let state = readSnapshot(win, opts);
    const lastByKey = new Map();
    let disposed = false;

    const persist = () => { try { st?.setItem?.(STORAGE_KEY, JSON.stringify(state)); } catch {} };
    const emitUpdate = (detail) => {
      if (typeof opts.onChange === 'function') { try { opts.onChange(detail); } catch {} }
      try {
        const CEv = win?.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
        if (CEv && typeof win?.dispatchEvent === 'function') win.dispatchEvent(new CEv(EVENT_NAME, { detail }));
      } catch {}
    };
    const clone = () => JSON.parse(JSON.stringify(state));

    const record = (entryId, speciesOrList = [], nowMs) => {
      const item = CODEX_BY_ID[entryId];
      if (!item || disposed) return { ok: false, entryId, xpGained: 0, discoveredNew: false, leveledUpSpecies: [], grantedBySpecies: {} };
      const tNow = Number.isFinite(Number(nowMs)) ? Number(nowMs) : getNow();
      const rec = state.codex[entryId] || (state.codex[entryId] = { n: 0, p: [] });
      const wasDiscovered = rec.n > 0 || rec.p.length > 0;
      rec.n += 1;

      const list = Array.isArray(speciesOrList) ? speciesOrList : speciesOrList ? [speciesOrList] : [];
      const uniqueSp = [];
      for (const rawSp of list) {
        const sp = normalizeSpecies(rawSp);
        if (sp && (!item.species || item.species.includes(sp)) && !uniqueSp.includes(sp)) uniqueSp.push(sp);
      }
      let xpGained = 0;
      let discoveredNew = !wasDiscovered;
      const leveledUpSpecies = [];
      const grantedBySpecies = {};

      for (const sp of uniqueSp) {
        const pet = state.pets[sp];
        const prevLv = resolveBondLevel(pet.xp).lv;
        const firstForSp = !rec.p.includes(sp);
        if (firstForSp) { rec.p.push(sp); discoveredNew = true; }
        const cdKey = `${entryId}:${sp}`;
        const lastAt = lastByKey.get(cdKey);
        if (item.xp > 0 && (firstForSp || lastAt === undefined || tNow - lastAt >= item.cdMs)) {
          pet.xp += item.xp;
          xpGained += item.xp;
          grantedBySpecies[sp] = item.xp;
          lastByKey.set(cdKey, tNow);
        }
        if (resolveBondLevel(pet.xp).lv > prevLv) leveledUpSpecies.push(sp);
      }

      persist();
      const res = { ok: true, entryId, item, xpGained, discoveredNew, leveledUpSpecies, grantedBySpecies };
      emitUpdate({ ...res, snapshot: clone() });
      return res;
    };

    const reset = () => {
      state = emptyRaw();
      lastByKey.clear();
      persist();
      emitUpdate({ ok: true, reset: true, snapshot: clone() });
    };

    return {
      record, reset, flush: () => { persist(); return true; },
      getSnapshot: clone, dispose: () => { disposed = true; persist(); },
    };
  }

  return {
    STORAGE_KEY, EVENT_NAME, CHAR_META, PET_SPECIES, BOND_LEVELS, CODEX_CATALOG, CODEX_BY_ID,
    normalizeSpecies, resolveBondLevel, readSnapshot, createBondStore,
  };
});
