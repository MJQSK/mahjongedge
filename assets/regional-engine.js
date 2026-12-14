/* MahjongEdge regional rules engine — 23 regional profiles, house rules, seeded RNG, and fair Tactical AI.
 * 100% offline, zero DOM, zero network, zero API/token usage. ES2019-compatible for WeChat/iOS/Android/HarmonyOS. */
(function(root, factory) {
  if (typeof module === 'object' && module.exports) {
    const mcr = require('@masaue/jan-js-lib');
    mcr.isComplete = require('@masaue/jan-js-lib/dist/jan/hand-util').completable;
    module.exports = factory(mcr);
  } else root.RegionalMahjong = factory(root.MCR);
})(globalThis, function(MCR) {
  'use strict';
  const SUIT_ALL = Array.from({ length: 27 }, (_, i) => i);
  const STD_ALL = Array.from({ length: 34 }, (_, i) => i);
  const JZ_KINDS = [...SUIT_ALL, 31]; // 108 suited + 4 Red Dragons = 112 tiles
  const KW_KINDS = [...Array.from({ length: 18 }, (_, i) => i + 9), 31, 32, 33]; // Dots, Bamboo, Dragons = 84 tiles
  const SG3_KINDS = [...Array.from({ length: 18 }, (_, i) => i + 9), 27, 28, 29, 30, 31, 32, 33]; // Dots, Bamboo, Winds, Dragons = 100 + 12 bonus = 112 tiles
  const MY3_KINDS = [0, 8, ...Array.from({ length: 9 }, (_, i) => i + 9), 27, 28, 29, 30, 31, 32, 33]; // 1&9 Wan, Dots, Winds, Dragons (White=Fei) = 72 + 12 bonus = 84 tiles
  const isSG = (id) => id === 'sg' || id === 'sgs' || id === 'sg3';
  const isSC = (id) => id === 'sc' || id === 'xl';
  const isHB4 = (id) => id === 'hb' || id === 'jz' || id === 'sz';

  // Deterministic seedable PRNG (Mulberry32) for reproducible deals & offline hand share codes
  const SEED_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1337;
  }
  function createRng(seed) {
    let a = typeof seed === 'number' ? (seed >>> 0) : hashSeed(seed);
    if (!a) a = 1337;
    return function() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function randomSeed(len = 6) {
    let out = '';
    for (let i = 0; i < len; i++) out += SEED_ALPHABET[Math.floor(Math.random() * SEED_ALPHABET.length)];
    return out;
  }

  const PROFILES = Object.freeze({
    cn:  { tiles: 144, kinds: 34, tileKinds: STD_ALL,   bonus: 8,  seats: 4, min: 8, cap: null, reserve: 0,  chow: true,  pairs: true,  orphans: true,  unit: 'points' },
    hk:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 3, cap: 10,   reserve: 0,  chow: true,  pairs: false, orphans: true,  unit: 'faan' },
    sg:  { tiles: 148, kinds: 34, tileKinds: STD_ALL,   bonus: 12, seats: 4, min: 1, cap: 5,    reserve: 15, chow: true,  pairs: false, orphans: true,  unit: 'tai', immediateKongPay: true },
    sgs: { tiles: 148, kinds: 34, tileKinds: STD_ALL,   bonus: 12, seats: 4, min: 1, cap: 5,    reserve: 15, chow: true,  pairs: false, orphans: true,  unit: 'tai', fullShooter: true, immediateKongPay: true },
    sg3: { tiles: 112, kinds: 34, tileKinds: SG3_KINDS, bonus: 12, seats: 3, min: 1, cap: 5,    reserve: 15, chow: false, pairs: false, orphans: false, unit: 'tai', fixedWild: 33, immediateKongPay: true },
    my3: { tiles: 84,  kinds: 34, tileKinds: MY3_KINDS, bonus: 12, seats: 3, min: 1, cap: 10,   reserve: 15, chow: true,  pairs: false, orphans: false, unit: 'fan', fixedWild: 33, immediateKongPay: true },
    sc:  { tiles: 108, kinds: 27, tileKinds: SUIT_ALL,  bonus: 0,  seats: 4, min: 0, cap: 4,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', immediateKongPay: true },
    xl:  { tiles: 108, kinds: 27, tileKinds: SUIT_ALL,  bonus: 0,  seats: 4, min: 0, cap: 4,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', swapThree: true, bloodRiver: true, immediateKongPay: true },
    hb:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: false, orphans: false, unit: 'fan', wildcard: true, openRequired: true, immediateKongPay: true },
    jz:  { tiles: 112, kinds: 34, tileKinds: JZ_KINDS,  bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: false, orphans: false, unit: 'fan', wildcard: true, fixedWild: 31, openRequired: true, immediateKongPay: true },
    sz:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: false, orphans: false, unit: 'fan', wildcard: true, pizi: true, openRequired: true, immediateKongPay: true },
    kw:  { tiles: 84,  kinds: 34, tileKinds: KW_KINDS,  bonus: 0,  seats: 3, min: 0, cap: 6,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', readyDeclare: 'liangdao', immediateKongPay: true },
    hz:  { tiles: 112, kinds: 34, tileKinds: JZ_KINDS,  bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', fixedWild: 31, selfDrawOnly: true, horses: 2 },
    gd:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: false, pairs: true,  orphans: true,  unit: 'fan', horses: 2 },
    cs:  { tiles: 108, kinds: 27, tileKinds: SUIT_ALL,  bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: true,  orphans: false, unit: 'fan', eyes258: true, birds: 2 },
    sh:  { tiles: 144, kinds: 34, tileKinds: STD_ALL,   bonus: 8,  seats: 4, min: 1, cap: 5,    reserve: 0,  chow: true,  pairs: true,  orphans: false, unit: 'fan', readyDeclare: 'knock', fly: true },
    zj:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: true,  orphans: false, unit: 'fan', wildcard: true },
    db:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: false, orphans: false, unit: 'fan', treasure: true, openRequired: true, readyDeclare: 'shangting' },
    bj:  { tiles: 144, kinds: 34, tileKinds: STD_ALL,   bonus: 8,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: true,  orphans: true,  unit: 'fan', wildcard: true },
    sx:  { tiles: 108, kinds: 27, tileKinds: SUIT_ALL,  bonus: 0,  seats: 4, min: 0, cap: 5,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', sideBetDefault: 2 },
    gz:  { tiles: 108, kinds: 27, tileKinds: SUIT_ALL,  bonus: 0,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: false, pairs: true,  orphans: false, unit: 'fan', chicken: true },
    js:  { tiles: 144, kinds: 34, tileKinds: STD_ALL,   bonus: 8,  seats: 4, min: 0, cap: 6,    reserve: 0,  chow: true,  pairs: true,  orphans: false, unit: 'fan' },
    jp:  { tiles: 136, kinds: 34, tileKinds: STD_ALL,   bonus: 0,  seats: 4, min: 1, cap: 13,   reserve: 14, chow: true,  pairs: true,  orphans: true,  unit: 'han', dora: true, readyDeclare: 'riichi', furiten: true }
  });

  function resolveProfile(id, hr = null) {
    const base = PROFILES[id];
    if (!base) throw Error('Unknown rules');
    if (!hr || typeof hr !== 'object') return base;
    const p = { ...base };
    if (typeof hr.min === 'number' && hr.min >= 0 && hr.min <= 12) p.min = hr.min;
    if (hr.cap === null || (typeof hr.cap === 'number' && hr.cap >= 3 && hr.cap <= 13)) p.cap = hr.cap;
    if (typeof hr.pairs === 'boolean') p.pairs = hr.pairs;
    if (typeof hr.eyes258 === 'boolean') p.eyes258 = hr.eyes258;
    if (typeof hr.selfDrawOnly === 'boolean') p.selfDrawOnly = hr.selfDrawOnly;
    if (typeof hr.swapThree === 'boolean' && isSC(id)) p.swapThree = hr.swapThree;
    if (typeof hr.fullShooter === 'boolean' && (id === 'sg' || id === 'sgs')) p.fullShooter = hr.fullShooter;
    if (typeof hr.immediateKongPay === 'boolean') p.immediateKongPay = hr.immediateKongPay;
    if (typeof hr.concealedBonus === 'boolean') p.concealedBonus = hr.concealedBonus;
    if (typeof hr.flowers === 'boolean' && id === 'hk') {
      p.bonus = hr.flowers ? 8 : 0;
      p.tiles = 136 + p.bonus;
    }
    return p;
  }

  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const counts = (tiles) => { const c = Array(34).fill(0); for (const t of tiles) c[t]++; return c; };
  const tilesOf = (c) => c.flatMap((n, t) => Array(n).fill(t));
  const ORPHANS = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  const is258 = (t) => t < 27 && (t % 9 === 1 || t % 9 === 4 || t % 9 === 7);
  const is159 = (t) => t < 27 && (t % 9 === 0 || t % 9 === 4 || t % 9 === 8);
  const isTerminalOrHonor = (t) => t >= 27 || t % 9 === 0 || t % 9 === 8;

  function nextTileInSeq(t, kinds = 34, skipRedDragon = false) {
    if (t < 27) return Math.floor(t / 9) * 9 + ((t % 9 + 1) % 9);
    if (t >= 27 && t <= 30) return 27 + ((t - 27 + 1) % 4);
    if (skipRedDragon) return t === 32 ? 33 : 32;
    return 31 + ((t - 31 + 1) % 3);
  }
  function wildListFor(id, wildTile) {
    const out = [], p = PROFILES[id];
    if (p && p.fixedWild !== undefined) out.push(p.fixedWild);
    if (p && p.wildcard && wildTile !== null && wildTile >= 0 && wildTile < 34 && !out.includes(wildTile)) out.push(wildTile);
    return out;
  }
  const tileCode = (t) => t < 27 ? `${t % 9 + 1}${'mps'[Math.floor(t / 9)]}` : ['東', '南', '西', '北', '中', '發', '白'][t - 27];
  const jp = (t) => new MCR.Janpai(tileCode(t));
  function deckFor(id, hr = null) {
    const p = resolveProfile(id, hr);
    return [...p.tileKinds.flatMap((t) => Array(4).fill(t)), ...Array.from({ length: p.bonus }, (_, t) => 34 + t)];
  }
  function player() {
    return {
      c: Array(34).fill(0), drawn: null, melds: [], bonus: [], missing: null,
      won: false, winTile: null, winCount: 0, blocked: [], passedFan: -1, passedTile: null,
      lastDiscard: null, pao: null, declaredReady: false, readyTurn: -1, sideBet: 0, swap3: null
    };
  }
  function handCounts(p) { const c = p.c.slice(); if (p.drawn !== null) c[p.drawn]++; return c; }
  function allCounts(p, c) { const a = c.slice(); for (const m of p.melds) for (const t of m.tiles) a[t]++; return a; }
  function mcrHand(p) {
    const h = new MCR.Hand(tilesOf(p.c).map(jp));
    for (const m of p.melds) h.fix(m.type === 'chow' ? MCR.Mentsu.createChowMentsu(jp(Math.min(...m.tiles))) : m.type === 'kong' ? MCR.Mentsu.createKongMentsu(jp(m.tiles[0]), !!m.concealed) : MCR.Mentsu.createPungMentsu(jp(m.tiles[0])));
    return h;
  }
  function decompositions(c, needed) {
    const out = [], a = c.slice();
    function sets(groups, pair) {
      const t = a.findIndex((n) => n > 0);
      if (t < 0) { if (groups.length === needed) out.push({ pair, groups: groups.slice() }); return; }
      if (groups.length >= needed) return;
      if (a[t] >= 3) { a[t] -= 3; groups.push({ type: 'pung', tiles: [t, t, t], concealed: true }); sets(groups, pair); groups.pop(); a[t] += 3; }
      if (t < 27 && t % 9 <= 6 && a[t + 1] && a[t + 2]) { a[t]--; a[t + 1]--; a[t + 2]--; groups.push({ type: 'chow', tiles: [t, t + 1, t + 2], concealed: true }); sets(groups, pair); groups.pop(); a[t]++; a[t + 1]++; a[t + 2]++; }
    }
    for (let t = 0; t < 34; t++) if (a[t] >= 2) { a[t] -= 2; sets([], t); a[t] += 2; }
    return out;
  }
  function wildcardComplete(c, needed, wilds, require258 = false, pungsOnly = false) {
    const wl = Array.isArray(wilds) ? wilds : (wilds !== null && wilds >= 0 && wilds < 34 ? [wilds] : []);
    const base = c.slice();
    let w = 0; for (const wt of wl) { w += base[wt]; base[wt] = 0; }
    function solveMelds(meldsLeft, wLeft) {
      const t = base.findIndex((n) => n > 0);
      if (t < 0) return meldsLeft * 3 === wLeft;
      if (meldsLeft <= 0) return false;
      const take = Math.min(3, base[t]), needP = 3 - take;
      if (needP <= wLeft) { base[t] -= take; const ok = solveMelds(meldsLeft - 1, wLeft - needP); base[t] += take; if (ok) return true; }
      if (!pungsOnly && t < 27) {
        const suit = Math.floor(t / 9);
        for (let start = t - 2; start <= t; start++) {
          if (start < 0 || Math.floor(start / 9) !== suit || start % 9 > 6) continue;
          const used = []; let miss = 0;
          for (let k = 0; k < 3; k++) { const x = start + k; if (base[x] > 0) { base[x]--; used.push(x); } else miss++; }
          const ok = miss <= wLeft && solveMelds(meldsLeft - 1, wLeft - miss);
          for (const x of used) base[x]++;
          if (ok) return true;
        }
      }
      return false;
    }
    for (let t = 0; t < 34; t++) {
      if (require258 && !is258(t)) continue;
      if (base[t] >= 2) { base[t] -= 2; const ok = solveMelds(needed, w); base[t] += 2; if (ok) return true; }
      if (base[t] >= 1 && w >= 1) { base[t] -= 1; const ok = solveMelds(needed, w - 1); base[t] += 1; if (ok) return true; }
    }
    if (w >= 2 && solveMelds(needed, w - 2)) return true;
    return false;
  }
  function wildcardPairs(c, wilds) {
    const wl = Array.isArray(wilds) ? wilds : (wilds !== null && wilds >= 0 && wilds < 34 ? [wilds] : []);
    const base = c.slice();
    let w = 0; for (const wt of wl) { w += base[wt]; base[wt] = 0; }
    let odd = 0; for (let t = 0; t < 34; t++) if (base[t] % 2 === 1) odd++;
    return odd <= w && (w - odd) % 2 === 0;
  }
  function hasPureStraight(all) {
    for (let s = 0; s < 3; s++) { let ok = true; for (let n = 0; n < 9; n++) if (!all[s * 9 + n]) { ok = false; break; } if (ok) return true; }
    return false;
  }
  function hasPureStraightGroups(groups) {
    for (let s = 0; s < 3; s++) {
      const has123 = groups.some((g) => g.type === 'chow' && g.tiles[0] === s * 9);
      const has456 = groups.some((g) => g.type === 'chow' && g.tiles[0] === s * 9 + 3);
      const has789 = groups.some((g) => g.type === 'chow' && g.tiles[0] === s * 9 + 6);
      if (has123 && has456 && has789) return true;
    }
    return false;
  }
  function hasMixedTripleChow(groups) {
    const chows = groups.filter((g) => g.type === 'chow');
    for (let n = 0; n <= 6; n++) {
      if (chows.some((g) => g.tiles[0] === n) && chows.some((g) => g.tiles[0] === 9 + n) && chows.some((g) => g.tiles[0] === 18 + n)) return true;
    }
    return false;
  }
  function isClosedWait(form, tile) {
    if (tile >= 27) return false;
    return form.groups.some((g) => g.type === 'chow' && g.tiles[1] === tile);
  }
  function isPinfuWait(form, tile) {
    if (tile >= 27) return false;
    return form.groups.some((g) => g.type === 'chow' && ((g.tiles[0] === tile && tile % 9 < 6) || (g.tiles[2] === tile && tile % 9 > 2)));
  }
  function calculateRiichiFu(form, p, tile, e, isPinfu, isPairs, isMenzen) {
    if (isPairs) return 25;
    if (isPinfu) return e.selfDraw ? 20 : 30;
    let fu = 20;
    if (isMenzen && !e.selfDraw) fu += 10;
    if (e.selfDraw) fu += 2;
    // Pair fu (dragons, seat wind, round wind — double wind stacks +4)
    if (form.pair >= 31) fu += 2;
    if (form.pair === 27 + e.seat) fu += 2;
    if (form.pair === 27 + e.round) fu += 2;
    // Wait fu (+2 for pair wait, closed wait, or edge wait when no open-ended ryanmen wait applies)
    if (!isPinfuWait(form, tile)) {
      const pairWait = form.pair === tile;
      const closedOrEdge = form.groups.some((g) => g.type === 'chow' && (g.tiles[1] === tile || (g.tiles[0] % 9 === 0 && g.tiles[2] === tile) || (g.tiles[2] % 9 === 8 && g.tiles[0] === tile)));
      if (pairWait || closedOrEdge) fu += 2;
    }
    // Meld fu
    const allGroups = [...p.melds, ...form.groups];
    let ronUsed = false;
    for (const g of allGroups) {
      if (g.type === 'chow') continue;
      const tid = g.tiles[0];
      let closed = !!g.concealed;
      if (closed && !e.selfDraw && !ronUsed && g.type === 'pung' && tid === tile && form.groups.includes(g)) {
        closed = false; ronUsed = true;
      }
      const term = isTerminalOrHonor(tid);
      let base = g.type === 'kong' ? 8 : 2;
      if (term) base *= 2;
      if (closed) base *= 2;
      fu += base;
    }
    fu = Math.ceil(fu / 10) * 10;
    if (!isMenzen && fu < 30) fu = 30;
    return fu;
  }

  function shape(id, p, tile, wildTile = null, piziTile = null, hr = null) {
    if (!PROFILES[id] || !Number.isInteger(tile) || !PROFILES[id].tileKinds.includes(tile)) return null;
    const prof = resolveProfile(id, hr);
    if (p.won && !prof.bloodRiver) return null;
    const c = p.c.slice(); c[tile]++;
    const all = allCounts(p, c);
    if (all.some((n) => n > 4) || sum(c) !== 14 - 3 * p.melds.length) return null;
    if (isSC(id) && (p.missing === null || all.some((n, t) => n && (t >= 27 || Math.floor(t / 9) === p.missing)))) return null;
    if ((id === 'hb' || id === 'sz') && c[31] > 0) return null; // Wuhan & Songzi: cannot win while holding Red Dragon in hand
    if (id === 'sz' && piziTile !== null && c[piziTile] > 0) return null; // Songzi: cannot win while holding Pizi in hand
    if (id === 'cn') return MCR.isComplete(mcrHand(p), jp(tile)) ? { c, all, kind: 'mcr' } : null;
    const wl = wildListFor(id, wildTile);
    const w = wl.reduce((acc, wt) => acc + c[wt], 0);
    if (id === 'hz' && c[31] === 4) return { c, all, kind: 'fourWilds', forms: [], hard: false, wilds: 4 };
    if (!p.melds.length && prof.orphans && ORPHANS.every((t) => c[t]) && ORPHANS.reduce((n, t) => n + c[t], 0) === 14) return { c, all, kind: 'orphans', hard: true };
    if (!p.melds.length && prof.pairs) {
      if (c.every((n) => n % 2 === 0)) return { c, all, kind: 'pairs', hard: true, wilds: w };
      if (w > 0 && wildcardPairs(c, wl)) return { c, all, kind: 'pairs', hard: false, wilds: w };
    }
    const forms = decompositions(c, 4 - p.melds.length);
    if (forms.length) return { c, all, kind: 'standard', forms, hard: true, wilds: w };
    if (w > 0 && wildcardComplete(c, 4 - p.melds.length, wl, false, false)) return { c, all, kind: 'wild', forms: [], hard: false, wilds: w };
    return null;
  }

  function score(id, p, tile, event = {}) {
    const hr = event.houseRules || null;
    const prof = resolveProfile(id, hr);
    const e = {
      selfDraw: false, seat: 0, round: 0, last: false, replacement: false, robbing: false,
      lastCopy: false, heaven: false, earth: false, kongChain: 0, afterKong: false,
      wildTile: null, piziTile: null, treasureTile: null, doraTile: null, uraDoraTile: null, redFives: 0,
      dealer: false, declaredReady: !!p.declaredReady, ippatsu: false, ...event
    };
    const s = shape(id, p, tile, e.wildTile, e.piziTile, hr);
    if (!s) return null;
    if (prof.selfDrawOnly && !e.selfDraw && !e.robbing) {
      return { fan: 0, total: 0, entries: [{ key: 'pattern.plain', points: 0 }], legal: false, kind: s.kind, hard: !!s.hard };
    }
    if (id === 'cn') {
      const ct = e.robbing ? MCR.COMPLETE_TYPE.ROBBING_A_KONG : e.selfDraw ? (e.last && e.replacement ? MCR.COMPLETE_TYPE.FINAL_DRAW_AND_WIN_ON_KONG : e.last ? MCR.COMPLETE_TYPE.FINAL_DRAW : e.replacement ? MCR.COMPLETE_TYPE.WIN_ON_KONG : MCR.COMPLETE_TYPE.DRAW) : (e.last ? MCR.COMPLETE_TYPE.FINAL_DISCARD : MCR.COMPLETE_TYPE.DISCARD);
      const result = MCR.McrUtil.complete(mcrHand(p), new MCR.CompleteInfo(jp(tile), e.lastCopy, ['東', '南', '西', '北'][e.round], ['東', '南', '西', '北'][e.seat], ct));
      const entries = result.yakuList.map((y) => ({ key: 'mcr.' + Object.keys(MCR.MCR_YAKU).find((k) => MCR.MCR_YAKU[k] === y), points: y.point }));
      const nonFlower = result.point, flower = p.bonus.length;
      if (flower) entries.push({ key: 'mcr.FLOWER_TILES', points: flower });
      return { fan: nonFlower, total: nonFlower + flower, flower, entries, legal: nonFlower >= prof.min, kind: s.kind };
    }
    const wl = wildListFor(id, e.wildTile);
    const nonWildAll = s.all.slice();
    for (const wt of wl) nonWildAll[wt] = 0;
    const suitCheckAll = wl.length && !s.hard ? nonWildAll : s.all;
    const suited = new Set(tilesOf(suitCheckAll).filter((t) => t < 27).map((t) => Math.floor(t / 9)));
    const honors = suitCheckAll.slice(27).some(Boolean);
    const full = suited.size === 1 && !honors, half = suited.size === 1 && honors;
    const terminalOnly = tilesOf(suitCheckAll).every((t) => t < 27 && (t % 9 === 0 || t % 9 === 8));
    const terminalHonor = tilesOf(suitCheckAll).every((t) => t >= 27 || t % 9 === 0 || t % 9 === 8);
    const allSimples = tilesOf(suitCheckAll).every((t) => t < 27 && t % 9 > 0 && t % 9 < 8);
    const nineGates = !p.melds.length && full && [...Array(9).keys()].every((n) => s.all[[...suited][0] * 9 + n] >= (n === 0 || n === 8 ? 3 : 1));
    const allPungsWild = s.kind === 'wild' && p.melds.every((m) => m.type !== 'chow') && wildcardComplete(s.c, 4 - p.melds.length, wl, false, true);
    const openMelds = p.melds.filter((m) => !m.concealed);
    const isMenzen = openMelds.length === 0;
    let best = null;
    const formsList = s.forms && s.forms.length ? s.forms : [{ pair: -1, groups: [] }];
    for (const form of formsList) {
      const groups = [...p.melds, ...form.groups], pungs = groups.filter((g) => g.type !== 'chow'), chows = groups.filter((g) => g.type === 'chow');
      const pungIds = pungs.map((g) => g.feiFor !== undefined ? g.feiFor : g.tiles[0]), dragons = pungIds.filter((t) => t >= 31).length, winds = pungIds.filter((t) => t >= 27 && t <= 30).length;
      let entries = [];
      let calcFu = null;
      const add = (key, points) => { if (points) entries.push({ key: 'pattern.' + key, points }); };
      let extraLegal = true;
      if (isSC(id)) {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 1);
        if (full) add('flush', 2);
        if (p.melds.length === 4) add('golden', 1);
        add('root', s.all.filter((n) => n === 4).length);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1); if (e.afterKong) add('afterKong', 1); if (e.last) add('last', 1);
      } else if (id === 'hk') {
        const concealedPungs = !p.melds.length && pungs.length === 4 && (e.selfDraw || form.pair === tile);
        const nineWait = nineGates && (e.selfDraw || (p.c[[...suited][0] * 9] === 3 && p.c[[...suited][0] * 9 + 8] === 3 && p.c.slice([...suited][0] * 9 + 1, [...suited][0] * 9 + 8).every((n) => n === 1)));
        const limit = s.kind === 'orphans' ? 'orphans' : suited.size === 0 ? 'honors' : winds === 4 ? 'winds' : winds === 3 && form.pair >= 27 && form.pair <= 30 ? 'smallWinds' : concealedPungs ? 'concealedPungs' : p.melds.filter((m) => m.type === 'kong').length === 4 ? 'kongs' : terminalOnly ? 'terminals' : e.heaven ? 'heaven' : e.earth ? 'earth' : e.kongChain >= 2 ? 'doubleKong' : nineWait ? 'nineGates' : null;
        if (limit) add(limit, 10);
        else {
          if (full) add('flush', 7); if (half) add('half', 3);
          if (chows.length === 4) add('chows', 1); if (pungs.length === 4) add('pungs', 3);
          if (s.kind === 'pairs') add('pairs', 4);
          if (!p.melds.length) add('concealed', 1); if (e.selfDraw) add('selfDraw', 1);
          add('dragon', dragons); if (pungIds.includes(27 + e.seat)) add('seat', 1); if (pungIds.includes(27 + e.round)) add('round', 1);
          if (dragons === 3) add('dragons', 5); else if (dragons === 2 && form.pair >= 31) add('smallDragons', 3);
          if (terminalHonor) add('terminalHonor', 1);
          if (prof.bonus > 0) {
            if (!p.bonus.length) add('noFlowers', 1);
            else {
              for (const first of [34, 38]) {
                if (p.bonus.includes(first + e.seat)) add('flower', 1);
                if ([0, 1, 2, 3].every((n) => p.bonus.includes(first + n))) add('flowers', 2);
              }
            }
          }
          if (e.robbing) add('robbing', 1); if (e.replacement) add('replacement', 1); if (e.last && e.selfDraw) add('last', 1);
        }
      } else if (isSG(id) || id === 'my3') {
        const concealedPungs = isMenzen && pungs.length === 4 && (e.selfDraw || form.pair === tile);
        if (s.kind === 'orphans') add('orphans', 8);
        else if (concealedPungs) add('concealedPungs', prof.cap || 5);
        else {
          if (full || suited.size === 0) add('flush', 4); if (half) add('half', 2);
          if (pungs.length === 4 || allPungsWild) add('pungs', 2);
          let waits = 0; if (chows.length === 4 && !e.selfDraw) for (let t = 0; t < 34; t++) if (shape(id, p, t, e.wildTile, null, hr)) waits++;
          const isPinghu = chows.length === 4 && form.pair < 31 && form.pair !== 27 + e.seat && form.pair !== 27 + e.round && (e.selfDraw || waits > 1);
          if (isPinghu) add(p.bonus.length ? 'chows' : 'pinghu', p.bonus.length ? 1 : 4);
          if (prof.concealedBonus && isMenzen && e.selfDraw && !isPinghu) add('concealed', 1);
          if (terminalOnly) add('terminals', 9); else if (terminalHonor) add('terminalHonor', 2);
          const sgDragons = (id === 'sg3' || id === 'my3') ? pungIds.filter((t) => t === 31 || t === 32).length : dragons;
          add('dragon', sgDragons); if (pungIds.includes(27 + e.seat)) add('seat', 1); if (pungIds.includes(27 + e.round)) add('round', 1);
          if (dragons === 2 && form.pair >= 31) add('smallDragons', 1);
          if (winds === 3 && form.pair >= 27 && form.pair <= 30) add('smallWinds', 4);
          if (id === 'my3' && s.wilds > 0 && e.selfDraw) add('selfDraw', 1);
        }
        add('animal', p.bonus.filter((t) => t >= 42).length);
        for (const first of [34, 38]) { add('flower', p.bonus.includes(first + e.seat) ? 1 : 0); if ([0, 1, 2, 3].every((n) => p.bonus.includes(first + n))) add('flowers', 1); }
        if ([42, 43, 44, 45].every((t) => p.bonus.includes(t))) add('animals', 1);
        if (e.replacement || e.bonusReplacement) add('replacement', 1); if (e.last) add('last', 1); if (e.robbing) add('robbing', 1);
      } else if (isHB4(id)) {
        // Hubei Wuhan (hb), Jingzhou Huanghuang (jz), Songzi Pi-Lai-Hong (sz):
        // Default: no seven pairs, no 2-5-8 eye restriction, must open, Laizi doubles fan (overridable via houseRules).
        const openedCount = openMelds.length;
        if (!openedCount) extraLegal = false;
        const isBig = full || s.kind === 'pairs' || pungs.length === 4 || allPungsWild || p.melds.length === 4;
        if (prof.eyes258 && !isBig && s.kind === 'standard' && !is258(form.pair)) extraLegal = false;
        if (s.kind === 'pairs') add('pairs', 2);
        if (pungs.length === 4 || allPungsWild) add('pungs', 2);
        if (full) add('flush', 2);
        if (p.melds.length === 4) add('golden', 2);
        if (s.hard) add('hardWin', 1);
        else if (s.wilds > 0) add('laiziFan', s.wilds);
        if (e.selfDraw) add('selfDraw', 1);
        if (id === 'sz' && openedCount) add('openFan', openedCount);
        const hzCount = p.bonus.filter((t) => t === 31).length, lzCount = p.bonus.filter((t) => t === e.wildTile).length;
        const pzCount = id === 'sz' && e.piziTile !== null ? p.bonus.filter((t) => t === e.piziTile).length : 0;
        if (hzCount) add('hongzhongKong', hzCount);
        if (pzCount) add('piziKong', pzCount);
        if (lzCount) add('laiziKong', lzCount * 2);
        add('kongBonus', p.melds.filter((m) => m.type === 'kong').length);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'kw') {
        // Hubei Ka Wu Xing (3-player, 84 tiles): Ka Wu Xing +2, Liangdao (Reveal-Ready) +1, SiGui (4-of-a-kind) +1
        const isKaWu = (tile === 13 || tile === 22) && form.groups.some((g) => g.type === 'chow' && g.tiles[1] === tile);
        if (isKaWu) add('kawuxing', 2);
        if (e.declaredReady) add('liangdao', 1);
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 2);
        if (dragons === 3) add('dragons', 4); else if (dragons === 2 && form.pair >= 31) add('smallDragons', 2);
        const siGui = s.all.filter((n) => n === 4).length;
        if (siGui) add('siGui', siGui);
        if (e.selfDraw) add('selfDraw', 1);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'hz') {
        // Hongzhong Laizi (112 tiles, Red Dragon wildcard, self-draw/rob-kong + Zha Ma)
        if (s.kind === 'fourWilds') add('fourWilds', 4);
        else {
          if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4 || allPungsWild) add('pungs', 2);
          if (full) add('flush', 3);
          if (s.hard) add('hardWin', 1);
          if (e.selfDraw) add('selfDraw', 1);
          if (e.replacement) add('replacement', 2); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
        }
      } else if (id === 'gd') {
        if (s.kind === 'orphans') add('orphans', 6);
        else {
          if (s.kind === 'pairs') add('pairs', 2);
          if (full) add('flush', 3); else if (half) add('half', 1);
          if (pungs.length === 4) add('pungs', 2);
          if (suited.size === 0) add('honors', 4);
          if (e.selfDraw) add('selfDraw', 1);
          add('dragon', dragons);
          if (e.replacement) add('replacement', 2); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
        }
      } else if (id === 'cs') {
        const isBig = full || s.kind === 'pairs' || pungs.length === 4 || p.melds.length === 4;
        if (prof.eyes258 && !isBig && !is258(form.pair)) extraLegal = false;
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 2);
        if (p.melds.length === 4) add('golden', 2);
        add('root', s.all.filter((n) => n === 4).length);
        if (e.selfDraw) add('selfDraw', 1);
        if (e.replacement) add('replacement', 2); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'sh') {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 4); else if (half) add('half', 2);
        if (e.declaredReady) add('knockReady', 1);
        if (!p.melds.length) add('concealed', 1);
        if (e.selfDraw) add('selfDraw', 1);
        add('dragon', dragons); if (pungIds.includes(27 + e.seat)) add('seat', 1);
        if (p.bonus.length) add('flower', p.bonus.length);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'zj') {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4 || allPungsWild) add('pungs', 2);
        if (full) add('flush', 3); else if (half) add('half', 1);
        if (s.hard) add('hardWin', 1);
        if (e.selfDraw && e.wildTile !== null && p.c[e.wildTile] > 0 && wildcardComplete(p.c, 4 - p.melds.length, e.wildTile, false, false) === false && tile === e.wildTile) add('baotou', 2);
        else if (e.selfDraw) add('selfDraw', 1);
        if (e.replacement) add('replacement', 2); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'db') {
        const opened = openMelds.length > 0;
        const hasAll3 = suited.size === 3;
        const hasYaoJiu = tilesOf(s.all).some((t) => t >= 27 || t % 9 === 0 || t % 9 === 8);
        if (!opened || !hasAll3 || !hasYaoJiu) extraLegal = false;
        if (pungs.length === 4) add('pungs', 2);
        if (isClosedWait(form, tile)) add('closedWait', 1);
        if (e.declaredReady) add('standing', 1);
        if (e.treasureTile !== null && tile === e.treasureTile && e.selfDraw) add('treasureWin', 3);
        if (e.selfDraw) add('selfDraw', 1);
        add('dragon', dragons);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1); if (e.last) add('last', 1);
      } else if (id === 'bj') {
        if (s.kind === 'orphans') add('orphans', 6);
        else {
          if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4 || allPungsWild) add('pungs', 2);
          if (full) add('flush', 3); else if (half) add('half', 1);
          if (hasPureStraight(s.all)) add('pureStraight', 2);
          if (s.hard) add('hardWin', 1);
          if (!p.melds.length) add('concealed', 1);
          if (e.selfDraw) add('selfDraw', 1);
          if (p.bonus.length) add('flower', Math.min(2, p.bonus.length));
          if (e.dealer) add('dealerBonus', 1);
          if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1);
        }
      } else if (id === 'sx') {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 2);
        add('root', s.all.filter((n) => n === 4).length);
        if (e.selfDraw) add('selfDraw', 1);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1);
      } else if (id === 'gz') {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 2);
        if (p.melds.length === 4) add('golden', 2);
        add('root', s.all.filter((n) => n === 4).length);
        if (e.selfDraw) add('selfDraw', 1);
        if (e.replacement) add('replacement', 2); if (e.robbing) add('robbing', 1);
      } else if (id === 'js') {
        if (s.kind === 'pairs') add('pairs', 2); else if (pungs.length === 4) add('pungs', 2);
        if (full) add('flush', 3); else if (half) add('half', 1);
        if (!p.melds.length) add('concealed', 1);
        if (e.selfDraw) add('selfDraw', 1);
        if (p.bonus.length) add('flower', Math.min(4, p.bonus.length));
        add('kongBonus', p.melds.filter((m) => m.type === 'kong').length);
        if (e.replacement) add('replacement', 1); if (e.robbing) add('robbing', 1);
      } else if (id === 'jp') {
        // Japanese Riichi Mahjong: requires >= 1 real Yaku; Dora / Aka-Dora / Ura-Dora add han only after Yaku is satisfied
        const concealedPungs = isMenzen && pungs.length === 4 && (e.selfDraw || form.pair === tile);
        const yakuman = s.kind === 'orphans' ? 'orphans' : concealedPungs ? 'concealedPungs' : dragons === 3 ? 'dragons' : winds === 4 ? 'winds' : winds === 3 && form.pair >= 27 && form.pair <= 30 ? 'smallWinds' : suited.size === 0 ? 'honors' : terminalOnly ? 'terminals' : nineGates ? 'nineGates' : p.melds.filter((m) => m.type === 'kong').length === 4 ? 'kongs' : null;
        let yakuHan = 0;
        let isPinfu = false;
        if (yakuman) {
          add(yakuman, 13);
          yakuHan = 13;
          calcFu = 0;
        } else {
          if (e.declaredReady) add('riichi', 1);
          if (e.declaredReady && e.ippatsu) add('ippatsu', 1);
          if (isMenzen && e.selfDraw) add('menzenTsumo', 1);
          if (allSimples) add('tanyao', 1);
          isPinfu = isMenzen && chows.length === 4 && form.pair < 31 && form.pair !== 27 + e.seat && form.pair !== 27 + e.round && isPinfuWait(form, tile);
          if (isPinfu) add('pinfu', 1);
          if (dragons) add('dragon', dragons);
          if (pungIds.includes(27 + e.seat)) add('seat', 1);
          if (pungIds.includes(27 + e.round)) add('round', 1);
          if (s.kind === 'pairs') add('pairs', 2);
          if (pungs.length === 4) add('pungs', 2);
          if (hasPureStraightGroups(groups)) add('pureStraight', isMenzen ? 2 : 1);
          if (hasMixedTripleChow(groups)) add('sanshoku', isMenzen ? 2 : 1);
          if (s.kind === 'standard' && groups.every((g) => g.tiles.some(isTerminalOrHonor)) && isTerminalOrHonor(form.pair) && !terminalHonor) add('chanta', isMenzen ? 2 : 1);
          if (terminalHonor) add('terminalHonor', 2);
          if (full) add('flush', isMenzen ? 6 : 5);
          else if (half) add('half', isMenzen ? 3 : 2);
          if (e.replacement) add('replacement', 1);
          if (e.robbing) add('robbing', 1);
          if (e.last) add('last', 1);
          yakuHan = sum(entries.map((x) => x.points));
          if (yakuHan < prof.min) extraLegal = false;
          if (e.doraTile !== null && e.doraTile >= 0 && e.doraTile < 34 && s.all[e.doraTile] > 0) add('dora', s.all[e.doraTile]);
          if (e.redFives > 0) add('akaDora', e.redFives);
          if (e.declaredReady && e.uraDoraTile !== null && e.uraDoraTile >= 0 && e.uraDoraTile < 34 && s.all[e.uraDoraTile] > 0) add('uraDora', s.all[e.uraDoraTile]);
          calcFu = calculateRiichiFu(form, p, tile, e, isPinfu, s.kind === 'pairs', isMenzen);
        }
      }
      const total = sum(entries.map((x) => x.points));
      const fan = prof.cap !== null ? Math.min(total, prof.cap) : total;
      if (!entries.length) entries = [{ key: 'pattern.plain', points: 0 }];
      const legal = extraLegal && (id === 'jp' ? fan >= prof.min : fan >= prof.min);
      const result = { fan, total: fan, entries, legal, kind: s.kind, hard: !!s.hard };
      if (calcFu !== null) result.fu = calcFu;
      if (!best || (result.legal && !best.legal) || (result.legal === best.legal && (fan > best.fan || (fan === best.fan && ((calcFu || 0) > (best.fu || 0) || total > best.raw))))) {
        best = { ...result, raw: total };
      }
    }
    return best;
  }

  function winPayments(id, winner, from, selfDraw, result, active = [0, 1, 2, 3], stake = 1, pao = null, extra = {}) {
    const d = [0, 0, 0, 0];
    const pay = (i, n) => { d[i] -= n * stake; d[winner] += n * stake; };
    const f = result.fan;
    const hr = extra.houseRules || null;
    const prof = resolveProfile(id, hr);
    if (id === 'cn') {
      for (const i of active) if (i !== winner) pay(i, 8 + (selfDraw || i === from ? result.total : 0));
    } else if (id === 'hk') {
      const table = [0, 4, 8, 16, 32, 48, 64, 96, 128, 192, 256];
      const base = table[Math.min(10, Math.max(0, f))] || 16;
      if (selfDraw && pao !== null) pay(pao, base * 3);
      else if (selfDraw) { for (const i of active) if (i !== winner) pay(i, base); }
      else pay(from, base * 2);
    } else if (id === 'sg' || id === 'sgs') {
      const fullS = !!prof.fullShooter;
      if (fullS) {
        if (selfDraw) { if (pao !== null) pay(pao, 2 ** f * 6); else for (const i of active) if (i !== winner) pay(i, 2 ** f * 2); }
        else pay(pao !== null && from === pao ? pao : from, 2 ** f * (result.kind === 'orphans' ? 6 : 4));
      } else {
        if (pao !== null && (selfDraw || from === pao)) pay(pao, 2 ** f * (selfDraw || result.kind === 'orphans' ? 6 : 4));
        else for (const i of active) if (i !== winner) pay(i, 2 ** f * (selfDraw || i === from || result.kind === 'orphans' ? 2 : 1));
      }
    } else if (id === 'sg3' || id === 'my3') {
      if (selfDraw) { if (pao !== null) pay(pao, 2 ** f * 4); else for (const i of active) if (i !== winner) pay(i, 2 ** f * 2); }
      else if (pao !== null && from === pao) pay(pao, 2 ** f * 3);
      else for (const i of active) if (i !== winner) pay(i, 2 ** f * (i === from ? 2 : 1));
    } else if (isSC(id)) {
      if (selfDraw) { for (const i of active) if (i !== winner) pay(i, 2 ** f + 1); }
      else pay(from, 2 ** f);
    } else if (id === 'sx') {
      const sbW = typeof extra.winnerSideBet === 'number' ? extra.winnerSideBet : 2;
      const sbOf = (seat) => (extra.sideBets && typeof extra.sideBets[seat] === 'number') ? extra.sideBets[seat] : sbW;
      if (selfDraw) {
        for (const i of active) if (i !== winner) pay(i, (2 ** f) * 2 + sbW + sbOf(i));
      } else {
        pay(from, (2 ** f) * 2 + sbW + sbOf(from));
      }
    } else if (id === 'jp') {
      // Exact Japanese Riichi Han + Fu basic points (scaled 100 pts = 1 table credit)
      const fu = typeof result.fu === 'number' && result.fu > 0 ? result.fu : 30;
      let basic;
      if (f >= 13) basic = 8000;
      else if (f >= 11) basic = 6000;
      else if (f >= 8) basic = 4000;
      else if (f >= 6) basic = 3000;
      else if (f >= 5 || (f === 4 && fu >= 40) || (f === 3 && fu >= 70)) basic = 2000;
      else basic = Math.min(2000, fu * Math.pow(2, f + 2));
      const isDealer = !!extra.dealer;
      if (selfDraw) {
        const dealerSeat = typeof extra.dealerSeat === 'number' ? extra.dealerSeat : -1;
        for (const i of active) if (i !== winner) {
          const share = isDealer ? Math.ceil((basic * 2) / 100) : (i === dealerSeat ? Math.ceil((basic * 2) / 100) : Math.ceil(basic / 100));
          pay(i, share);
        }
      } else {
        const ronPts = Math.ceil((basic * (isDealer ? 6 : 4)) / 100);
        pay(from, ronPts);
      }
    } else {
      const base = 2 ** f;
      if (selfDraw) { for (const i of active) if (i !== winner) pay(i, base * 2); }
      else pay(from, base * 2);
    }
    return d;
  }

  class Table {
    constructor(id, { rng = null, seed = null, bank = 1000, stake = 1, dealer = 0, round = 0, manualDrawSeat = null, houseRules = null, sideBet = null } = {}) {
      if (!PROFILES[id]) throw Error('Unknown rules');
      this.id = id;
      this.houseRules = houseRules ? { ...houseRules } : null;
      this.profile = resolveProfile(id, this.houseRules);
      this.seed = seed || randomSeed();
      this.rng = rng || createRng(this.seed);
      this.stake = stake;
      this.dealer = dealer;
      this.round = round;
      if (manualDrawSeat !== null && ![0, 1, 2, 3].includes(manualDrawSeat)) throw Error('Invalid practice seat');
      this.manualDrawSeat = manualDrawSeat;
      this.pendingReplacement = false;
      this.indicator = null;
      this.wildcard = null;
      this.treasure = null;
      this.doraTile = null;
      this.uraDoraTile = null;
      this.redFives = { 4: -1, 13: -1, 22: -1 };
      this.postWinTiles = [];
      this.swapDir = 0;
      this.riichiPot = 0;
      this.chargeChickenSeat = null;
      this.liabilityChickenSeat = null;
      this.defaultSideBet = typeof sideBet === 'number' ? sideBet : (this.profile.sideBetDefault || 0);
      this.players = Array.from({ length: 4 }, () => {
        const pl = player();
        pl.sideBet = this.defaultSideBet;
        return pl;
      });
      this.wall = [];
      this.river = [[], [], [], []];
      this.bank = [bank, bank, bank, bank];
      this.turn = dealer;
      this.phase = 'idle';
      this.last = null;
      this.responses = {};
      this.events = [];
      this.winners = [];
      this.kongPayments = [];
      this.discards = 0;
      this.kongCount = 0;
      this.turnEvent = {};
      this.drawnFrom = null;
    }
    active() {
      if (this.profile.bloodRiver) return [0, 1, 2, 3].filter((i) => !this.players[i].inactive);
      return [0, 1, 2, 3].filter((i) => !this.players[i].won);
    }
    seat(i) { return (i - this.dealer + 4) % 4; }
    next(i) {
      const act = this.active();
      for (let n = 1; n <= 4; n++) { const j = (i + n) % 4; if (act.includes(j)) return j; }
      return i;
    }
    available() { return Math.max(0, this.wall.length - this.profile.reserve); }
    transfer(to, payers, amount, kind) {
      const delta = [0, 0, 0, 0];
      for (const i of payers) { delta[i] -= amount * this.stake; delta[to] += amount * this.stake; }
      this.applyDelta(delta);
      const event = { kind, to, delta };
      this.events.push(event);
      return event;
    }
    applyDelta(d) { for (let i = 0; i < 4; i++) this.bank[i] += d[i]; }
    start(deck = null) {
      if (this.phase !== 'idle') throw Error('Hand already started');
      this.wall = deck ? deck.slice() : deckFor(this.id, this.houseRules);
      if (!deck) for (let i = this.wall.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [this.wall[i], this.wall[j]] = [this.wall[j], this.wall[i]]; }
      if (this.profile.seats === 3) {
        this.players[2].won = true; this.players[2].inactive = true;
        if (this.dealer === 2) { this.dealer = 0; this.turn = 0; }
      }
      const seated = this.active();
      for (let n = 0; n < 13; n++) for (let step = 0; step < 4; step++) {
        const i = (this.dealer + step) % 4;
        if (!seated.includes(i)) continue;
        const t = this.takeTile(i, false, true);
        if (t === null) throw Error('Insufficient deal');
        this.players[i].c[t]++;
      }
      if (this.profile.wildcard || this.profile.treasure || this.profile.dora) {
        const idx = this.wall.findIndex((t) => t < 34 && (this.id !== 'jz' || t < 27) && (this.id !== 'sz' || t !== 31));
        if (idx >= 0) {
          const ind = this.wall.splice(idx, 1)[0];
          this.indicator = ind;
          if (this.profile.wildcard) this.wildcard = nextTileInSeq(ind, this.profile.kinds, isHB4(this.id));
          if (this.profile.treasure) this.treasure = ind;
          if (this.profile.dora) this.doraTile = nextTileInSeq(ind, this.profile.kinds, false);
        }
      }
      if (isSC(this.id)) {
        if (this.profile.swapThree) {
          this.swapDir = Math.floor(this.rng() * 3); // 0=clockwise, 1=counterclockwise, 2=across
          this.phase = 'swap3';
        } else {
          this.phase = 'missing';
        }
      } else {
        this.phase = 'draw';
      }
      if (isSG(this.id) || this.id === 'my3' || (this.id === 'hk' && this.profile.bonus > 0)) {
        for (let i = 0; i < 4; i++) if (this.players[i].bonus.filter((t) => t < 42).length === 8) {
          this.acceptWin(i, null, true, i, { fan: this.profile.cap || 5, total: this.profile.cap || 5, entries: [{ key: 'pattern.eightFlowers', points: this.profile.cap || 5 }], legal: true, kind: 'bonus' });
          break;
        }
      }
      if (this.id === 'cs') {
        for (let i = 0; i < 4; i++) {
          const c = this.players[i].c;
          const suitsPresent = [0, 1, 2].filter((s) => c.slice(s * 9, s * 9 + 9).some((n) => n > 0)).length;
          const hasFour = c.some((n) => n === 4), triples = c.filter((n) => n >= 3).length;
          if (suitsPresent <= 2 || hasFour || triples >= 2) this.transfer(i, [0, 1, 2, 3].filter((j) => j !== i), 2, 'opening-bonus');
        }
      }
      return this;
    }
    suggestSwap3(i) {
      const c = this.players[i].c;
      const candidates = [0, 1, 2].map((s) => {
        const tiles = [];
        for (let k = s * 9; k < s * 9 + 9; k++) for (let n = 0; n < c[k]; n++) tiles.push(k);
        return { suit: s, tiles };
      }).filter((x) => x.tiles.length >= 3).sort((a, b) => a.tiles.length - b.tiles.length);
      if (!candidates.length) return [];
      const chosen = candidates[0].tiles.slice();
      // Prefer shedding edge/isolated tiles from the shortest >=3 suit
      chosen.sort((a, b) => Math.min(a % 9, 8 - (a % 9)) - Math.min(b % 9, 8 - (b % 9)));
      return chosen.slice(0, 3);
    }
    chooseSwap3(i, tiles3) {
      if (this.phase !== 'swap3' || !Array.isArray(tiles3) || tiles3.length !== 3 || this.players[i].swap3 !== null) throw Error('Invalid swap3');
      const suit = Math.floor(tiles3[0] / 9);
      if (tiles3.some((t) => t < 0 || t >= 27 || Math.floor(t / 9) !== suit)) throw Error('Swap3 must be same suit');
      const test = this.players[i].c.slice();
      for (const t of tiles3) { if (!test[t]) throw Error('Swap3 tile missing'); test[t]--; }
      this.players[i].swap3 = tiles3.slice();
      if (this.players.every((pl) => pl.swap3 !== null)) {
        const shifts = [1, 3, 2]; // clockwise (right), counterclockwise (left), across
        const shift = shifts[this.swapDir % 3];
        const packets = this.players.map((pl) => pl.swap3.slice());
        for (let s = 0; s < 4; s++) {
          for (const t of packets[s]) this.players[s].c[t]--;
          const recv = packets[(s + 4 - shift) % 4];
          for (const t of recv) this.players[s].c[t]++;
          this.players[s].swap3 = null;
        }
        this.events.push({ kind: 'swap3', dir: this.swapDir });
        this.phase = 'missing';
      }
    }
    chooseMissing(i, suit) {
      if (this.phase !== 'missing' || ![0, 1, 2].includes(suit) || this.players[i].missing !== null) throw Error('Invalid missing suit');
      this.players[i].missing = suit;
      if (this.players.every((p) => p.missing !== null)) this.phase = 'draw';
    }
    takeTile(i, replacement = false, initial = false) {
      let tail = replacement && !isSC(this.id);
      this.bonusReplacement = false;
      this.justDrawnBonuses = [];
      while (this.available() > 0) {
        const t = tail ? this.wall.pop() : this.wall.shift();
        if (t < 34) {
          if (this.id === 'jp' && (t === 4 || t === 13 || t === 22) && this.redFives[t] === -1) this.redFives[t] = i;
          return t;
        }
        if ((isSG(this.id) || this.id === 'my3') && !initial && t < 42) {
          const seven = this.players.findIndex((q) => q.bonus.filter((x) => x < 42).length === 7);
          if (seven >= 0) {
            this.players[seven].bonus.push(t);
            this.acceptWin(seven, null, seven === i, i, { fan: this.profile.cap || 5, total: this.profile.cap || 5, entries: [{ key: 'pattern.eightFlowers', points: this.profile.cap || 5 }], legal: true, kind: 'bonus' });
            return null;
          }
        }
        const p = this.players[i];
        p.bonus.push(t); this.justDrawnBonuses.push(t); this.bonusReplacement = true; tail = true;
        this.events.push({ kind: 'bonus', seat: i, tile: t });
        if (isSG(this.id) || this.id === 'my3') this.bonusPayments(i, t, initial);
      }
      return null;
    }
    bonusPayments(i, t, initial) {
      const b = this.players[i].bonus, others = this.active().filter((j) => j !== i);
      const pair = t >= 42 ? (t % 2 === 0 ? t + 1 : t - 1) : (t < 38 ? t + 4 : t - 4);
      if (b.includes(pair) && (t >= 42 || (t - 34) % 4 === this.seat(i))) this.transfer(i, others, initial ? 4 : 2, 'bonus-pair');
      const base = t >= 42 ? 42 : t < 38 ? 34 : 38;
      if ([0, 1, 2, 3].every((n) => b.includes(base + n))) this.transfer(i, others, 4, 'bonus-set');
    }
    event(i, selfDraw, extra = {}) {
      const known = this.visibleCounts(i), tile = selfDraw ? this.players[i].drawn : (this.last ? this.last.tile : null);
      const priorCopies = known[tile] - (this.phase === 'claim' && this.last && this.last.tile === tile ? 1 : 0);
      const pl = this.players[i];
      const ippatsu = !!(pl && pl.declaredReady && this.discards - pl.readyTurn <= this.active().length);
      return {
        seat: this.seat(i), round: this.round, selfDraw, last: this.available() === 0,
        lastCopy: tile !== null && priorCopies >= 3,
        replacement: selfDraw && !!this.turnEvent.replacement,
        bonusReplacement: selfDraw && !!this.turnEvent.bonusReplacement,
        kongChain: selfDraw ? (this.turnEvent.kongChain || 0) : 0,
        afterKong: !selfDraw && !!(this.last && this.last.afterKong),
        heaven: selfDraw && i === this.dealer && this.discards === 0 && this.kongCount === 0,
        earth: !selfDraw && this.discards === 1 && this.last && this.last.from === this.dealer && this.kongCount === 0,
        wildTile: this.wildcard, piziTile: this.profile.pizi ? this.indicator : null,
        treasureTile: this.treasure, doraTile: this.doraTile, uraDoraTile: this.uraDoraTile,
        redFives: this.id === 'jp' ? [4, 13, 22].filter((k) => this.redFives[k] === i).length : 0,
        dealer: i === this.dealer, declaredReady: !!(pl && pl.declaredReady),
        ippatsu, houseRules: this.houseRules, ...extra
      };
    }
    visibleCounts(forSeat = -1) {
      const c = Array(34).fill(0);
      for (const r of this.river) for (const t of r) c[t]++;
      for (let i = 0; i < 4; i++) {
        for (const m of this.players[i].melds) if (!m.concealed || i === forSeat) for (const t of m.tiles) c[t]++;
        for (const b of this.players[i].bonus) if (b < 34) c[b]++;
      }
      if (this.indicator !== null && this.indicator < 34) c[this.indicator]++;
      return c;
    }
    drawChoiceIndices(replacement = this.pendingReplacement) {
      if (this.phase !== 'draw' || this.turn !== this.manualDrawSeat) return [];
      const tail = replacement && !isSC(this.id), start = tail ? this.profile.reserve : 0;
      return Array.from({ length: this.available() }, (_, n) => start + n);
    }
    drawChoices() { return [...new Set(this.drawChoiceIndices().map((i) => this.wall[i]))].sort((a, b) => a - b); }
    queueReplacementDraw() {
      this.phase = 'draw'; this.pendingReplacement = true;
      if (this.turn !== this.manualDrawSeat || !this.available()) this.draw();
    }
    draw(replacement = this.pendingReplacement, selectedTile = null) {
      if (this.phase !== 'draw') throw Error('Not a draw phase');
      const i = this.turn, p = this.players[i];
      if (selectedTile !== null) {
        const index = this.drawChoiceIndices(replacement).find((n) => this.wall[n] === selectedTile);
        if (index === undefined) throw Error('Tile is not available for this practice draw');
        const end = replacement && !isSC(this.id) ? this.wall.length - 1 : 0;
        [this.wall[index], this.wall[end]] = [this.wall[end], this.wall[index]];
      }
      this.pendingReplacement = false;
      p.blocked = []; p.passedFan = -1; p.passedTile = null;
      const chain = replacement ? (this.turnEvent.kongChain || 0) + 1 : 0;
      const t = this.takeTile(i, replacement);
      if (this.phase === 'ended') return;
      if (t === null) { this.finishDraw(); return; }
      p.drawn = t; this.turnEvent = { replacement, bonusReplacement: this.bonusReplacement, kongChain: chain }; this.phase = 'discard';
      if (isSG(this.id) || this.id === 'my3') {
        this.checkBonusWin(i);
        if (this.phase !== 'ended' && !this.available() && !this.selfScore()?.legal) this.finishDraw();
      }
    }
    checkBonusWin(i) {
      const p = this.players[i], flowers = p.bonus.filter((t) => t < 42).length;
      if (flowers === 8) {
        this.acceptWin(i, null, true, i, { fan: this.profile.cap || 5, total: this.profile.cap || 5, entries: [{ key: 'pattern.eightFlowers', points: this.profile.cap || 5 }], legal: true, kind: 'bonus' });
        return true;
      }
      const seven = this.players.findIndex((q) => q.bonus.filter((x) => x < 42).length === 7);
      if (seven >= 0 && seven !== i && this.justDrawnBonuses.some((t) => t < 42)) {
        const t = this.justDrawnBonuses.find((x) => x < 42);
        p.bonus.splice(p.bonus.indexOf(t), 1); this.players[seven].bonus.push(t);
        this.acceptWin(seven, null, false, i, { fan: this.profile.cap || 5, total: this.profile.cap || 5, entries: [{ key: 'pattern.eightFlowers', points: this.profile.cap || 5 }], legal: true, kind: 'bonus' });
        return true;
      }
      return false;
    }
    legalDiscards(i = this.turn) {
      if (this.phase !== 'discard' || i !== this.turn) return [];
      const p = this.players[i];
      if (p.declaredReady && p.drawn !== null) return [p.drawn];
      if (this.profile.bloodRiver && p.won && p.drawn !== null) return [p.drawn];
      const c = handCounts(p), ids = c.flatMap((n, t) => n ? [t] : []), missing = p.missing;
      return isSC(this.id) && ids.some((t) => Math.floor(t / 9) === missing) ? ids.filter((t) => Math.floor(t / 9) === missing) : ids;
    }
    canDeclareReadyOptions(i = this.turn) {
      if (this.phase !== 'discard' || i !== this.turn || !this.profile.readyDeclare) return [];
      const p = this.players[i];
      if (p.declaredReady || p.won) return [];
      if (this.id === 'jp' && p.melds.some((m) => !m.concealed)) return [];
      if (this.id === 'jp' && this.available() < 4) return [];
      if (this.id === 'db' && !p.melds.some((m) => !m.concealed)) return [];
      const legal = this.legalDiscards(i), cAll = handCounts(p), out = [];
      for (const tile of legal) {
        const after = cAll.slice(); after[tile]--;
        const s = shantenFor(this.id, after, p.melds.length, p.missing, this.wildcard, this.houseRules);
        if (s === 0) out.push(tile);
      }
      return out;
    }
    declareReady(tile) {
      const i = this.turn, opts = this.canDeclareReadyOptions(i);
      if (!opts.includes(tile)) throw Error('Cannot declare ready with this discard');
      const p = this.players[i];
      p.declaredReady = true;
      p.readyTurn = this.discards;
      if (this.id === 'jp') {
        const stick = 10 * this.stake;
        this.bank[i] -= stick;
        this.riichiPot += stick;
      }
      this.events.push({ kind: 'ready-declare', seat: i, mode: this.profile.readyDeclare, tile });
      this.discard(tile);
    }
    ownFeiSwaps(i = this.turn) {
      if (this.phase !== 'discard' || i !== this.turn || (this.id !== 'sg3' && this.id !== 'my3')) return [];
      const p = this.players[i];
      if (!p || p.won) return [];
      const c = handCounts(p), out = [];
      for (let s = 0; s < 4; s++) {
        this.players[s].melds.forEach((m, meldIdx) => {
          if (m.feiFor !== undefined && c[m.feiFor] > 0) out.push({ targetSeat: s, meldIdx, tile: m.feiFor });
        });
      }
      return out;
    }
    swapFei(targetSeat, meldIdx) {
      const i = this.turn, valid = this.ownFeiSwaps(i).find((x) => x.targetSeat === targetSeat && x.meldIdx === meldIdx);
      if (!valid) throw Error('Illegal Fei swap');
      const p = this.players[i], m = this.players[targetSeat].melds[meldIdx], nat = m.feiFor;
      if (p.drawn === nat) p.drawn = 33;
      else { p.c[nat]--; p.c[33]++; }
      const fi = m.tiles.indexOf(33);
      if (fi >= 0) m.tiles[fi] = nat;
      delete m.feiFor;
      this.events.push({ kind: 'fei-swap', seat: i, targetSeat, tile: nat });
    }
    ownKongs(i = this.turn) {
      if (this.phase !== 'discard' || i !== this.turn || (!this.available() && !isSG(this.id) && this.id !== 'my3')) return [];
      const p = this.players[i];
      if (p.drawn === null || p.declaredReady || (this.profile.bloodRiver && p.won)) return [];
      const c = handCounts(p), out = [];
      if (isHB4(this.id)) {
        if (c[31] > 0) out.push({ type: 'special', tile: 31 });
        if (this.id === 'sz' && this.indicator !== null && c[this.indicator] > 0) out.push({ type: 'special', tile: this.indicator });
        if (this.wildcard !== null && c[this.wildcard] > 0) out.push({ type: 'special', tile: this.wildcard });
      }
      for (const t of this.profile.tileKinds) {
        if (isSC(this.id) && Math.floor(t / 9) === p.missing) continue;
        if ((this.id === 'sg3' || this.id === 'my3') && t === 33) continue;
        if (this.id === 'hz' && t === 31) continue;
        if (isHB4(this.id) && (t === 31 || t === this.wildcard || (this.id === 'sz' && t === this.indicator))) continue;
        if (c[t] === 4) out.push({ type: 'concealed', tile: t });
        if (c[t] && p.melds.some((m) => m.type === 'pung' && m.tiles[0] === t)) out.push({ type: 'added', tile: t });
      }
      return out;
    }
    selfScore(i = this.turn) {
      return this.phase === 'discard' && i === this.turn && this.players[i].drawn !== null
        ? score(this.id, this.players[i], this.players[i].drawn, this.event(i, true))
        : null;
    }
    isFuriten(i) {
      if (!this.profile.furiten) return false;
      const p = this.players[i];
      const ownRiver = this.river[i];
      if (!ownRiver.length) return false;
      for (const t of ownRiver) {
        if (shape(this.id, p, t, this.wildcard, null, this.houseRules)) return true;
      }
      return false;
    }
    discard(tile) {
      if (!this.legalDiscards().includes(tile)) throw Error('Illegal discard');
      const i = this.turn, p = this.players[i];
      if ((isSG(this.id) || this.id === 'my3') && !this.available()) { this.finishDraw(); return; }
      p.c = handCounts(p); p.c[tile]--; p.drawn = null; p.lastDiscard = tile;
      if (this.id === 'jp' && (tile === 4 || tile === 13 || tile === 22) && this.redFives[tile] === i && p.c[tile] === 0) {
        this.redFives[tile] = -2;
      }
      this.river[i].push(tile); this.discards++;
      if (this.id === 'gz' && tile === 18 && this.chargeChickenSeat === null) {
        this.chargeChickenSeat = i;
      }
      this.last = { from: i, tile, afterKong: !!this.turnEvent.replacement };
      this.responses = {};
      this.phase = 'claim';
      this.events.push({ kind: 'discard', seat: i, tile });
    }
    claimOptions(i) {
      if (!['claim', 'rob'].includes(this.phase) || i === this.last.from) return { win: null, pung: false, kong: false, chows: [] };
      const p = this.players[i];
      if (p.inactive || (p.won && !this.profile.bloodRiver)) return { win: null, pung: false, kong: false, chows: [] };
      const t = this.last.tile, robbing = this.phase === 'rob';
      let result = score(this.id, p, t, this.event(i, false, { robbing }));
      if (result && !result.legal) result = null;
      if (result && this.isFuriten(i)) result = null;
      if (result && (isSG(this.id) || this.id === 'my3') && (p.blocked.includes(t) || p.lastDiscard === t)) result = null;
      if (result && isSC(this.id) && p.passedTile === t && p.passedFan >= result.fan) result = null;
      if (robbing && this.pendingKong.type === 'concealed' && result && result.kind !== 'orphans') result = null;
      const missing = isSC(this.id) && (Math.floor(t / 9) === p.missing || p.c.some((n, k) => n && Math.floor(k / 9) === p.missing));
      const blocked = (isSG(this.id) || this.id === 'my3') && (p.blocked.includes(t) || p.lastDiscard === t);
      const hbSpecial = isHB4(this.id) && (t === 31 || t === this.wildcard || (this.id === 'sz' && t === this.indicator));
      const isWildFixed = ((this.id === 'sg3' || this.id === 'my3') && t === 33) || (this.id === 'hz' && t === 31);
      const locked = p.declaredReady || (this.profile.bloodRiver && p.won);
      const canMeld = !robbing && !missing && !blocked && !hbSpecial && !isWildFixed && !locked && this.available() > 0;
      const chows = [];
      if (canMeld && this.profile.chow && i === this.next(this.last.from) && t < 27) {
        for (let start = t - 2; start <= t; start++) {
          if (start >= 0 && Math.floor(start / 9) === Math.floor(t / 9) && start % 9 <= 6) {
            const others = [start, start + 1, start + 2];
            others.splice(others.indexOf(t), 1);
            if (others.every((x) => p.c[x] > 0) && (!isHB4(this.id) || !others.some((x) => x === this.wildcard || (this.id === 'sz' && x === this.indicator)))) chows.push(others);
          }
        }
      }
      const canFeiPung = (this.id === 'sg3' || this.id === 'my3') && canMeld && p.c[t] === 1 && p.c[33] >= 1;
      return { win: result, pung: canMeld && p.c[t] >= 2, feiPung: canFeiPung, kong: canMeld && p.c[t] >= 3, chows };
    }
    respond(i, action = 'pass', choice = 0) {
      if (this.responses[i] || !this.active().includes(i) || i === (this.last ? this.last.from : -1)) throw Error('Invalid responder');
      const o = this.claimOptions(i);
      if (action !== 'pass' && !(action === 'win' ? o.win : action === 'pung' ? o.pung : action === 'fei-pung' ? o.feiPung : action === 'kong' ? o.kong : action === 'chow' ? o.chows[choice] : false)) throw Error('Illegal claim');
      this.responses[i] = { action, choice, score: o.win };
      if (action !== 'win' && o.win) {
        if (isSC(this.id)) { this.players[i].passedFan = o.win.fan; this.players[i].passedTile = this.last.tile; }
        if (isSG(this.id) || this.id === 'my3') this.players[i].blocked.push(this.last.tile);
      }
      if ((isSG(this.id) || this.id === 'my3') && action === 'pass' && o.pung) this.players[i].blocked.push(this.last.tile);
    }
    resolveClaims() {
      if (!['claim', 'rob'].includes(this.phase)) throw Error('Not a claim phase');
      const from = this.last.from, tile = this.last.tile;
      const act = this.active();
      const order = [1, 2, 3].map((n) => (from + n) % 4).filter((i) => act.includes(i));
      if (order.some((i) => !this.responses[i])) throw Error('Wait for all responses');
      const winners = order.filter((i) => this.responses[i].action === 'win');
      if (winners.length) {
        if (this.phase === 'rob') {
          const p = this.players[from]; p.c = handCounts(p); p.c[tile]--; p.drawn = null; this.river[from].push(tile); this.pendingKong = null;
        }
        const accepted = isSC(this.id) ? winners : winners.slice(0, 1);
        if (isSC(this.id) && this.last.afterKong) this.refundLastKong(from);
        for (const i of accepted) this.acceptWin(i, tile, false, from, this.responses[i].score);
        if (this.phase !== 'ended') { this.turn = this.next(accepted[accepted.length - 1]); this.phase = 'draw'; }
        return;
      }
      if (this.phase === 'rob') { this.completeKong(); return; }
      const meldSeat = order.find((i) => ['kong', 'pung', 'fei-pung'].includes(this.responses[i].action)) ?? order.find((i) => this.responses[i].action === 'chow');
      if (meldSeat !== undefined) {
        const p = this.players[meldSeat], r = this.responses[meldSeat], o = this.claimOptions(meldSeat);
        this.river[from].pop(); p.blocked = []; p.passedFan = -1; p.passedTile = null;
        if (this.id === 'jp' && (tile === 4 || tile === 13 || tile === 22) && this.redFives[tile] === -2) this.redFives[tile] = meldSeat;
        if (this.id === 'gz' && tile === 18 && this.chargeChickenSeat === from && this.liabilityChickenSeat === null && (r.action === 'pung' || r.action === 'kong')) {
          this.liabilityChickenSeat = from;
        }
        let m;
        if (r.action === 'chow') {
          const a = o.chows[r.choice]; a.forEach((t) => p.c[t]--);
          m = { type: 'chow', tiles: [...a, tile].sort((a, b) => a - b), from, concealed: false };
        } else if (r.action === 'fei-pung') {
          p.c[tile]--; p.c[33]--;
          m = { type: 'pung', tiles: [tile, tile, 33], feiFor: tile, from, concealed: false };
        } else {
          const n = r.action === 'kong' ? 3 : 2; p.c[tile] -= n;
          m = { type: r.action, tiles: Array(n + 1).fill(tile), from, concealed: false };
        }
        p.melds.push(m); this.turn = meldSeat; this.turnEvent = {}; this.setLiability(meldSeat, from);
        this.phase = 'discard';
        if (r.action === 'kong') { this.kongCount++; this.payKong(meldSeat, 'exposed', from); }
        if (isSG(this.id) || this.id === 'my3') this.checkExposedWin(meldSeat);
        if (r.action === 'kong' && this.phase !== 'ended') this.queueReplacementDraw();
        return;
      }
      this.turn = this.next(from); this.phase = 'draw';
    }
    singaporeExposedFan(i) {
      const p = this.players[i], ids = p.melds.filter((m) => m.type !== 'chow').map((m) => m.tiles[0]);
      let n = ids.filter((t) => t >= 31).length;
      if (ids.includes(27 + this.seat(i))) n++; if (ids.includes(27 + this.round)) n++;
      n += p.bonus.filter((t) => t >= 42).length;
      for (const base of [34, 38]) { if (p.bonus.includes(base + this.seat(i))) n++; if ([0, 1, 2, 3].every((x) => p.bonus.includes(base + x))) n++; }
      if ([42, 43, 44, 45].every((t) => p.bonus.includes(t))) n++;
      return n;
    }
    setLiability(i, from) {
      const p = this.players[i], ids = p.melds.filter((m) => m.type !== 'chow').map((m) => m.tiles[0]);
      if (this.id === 'hk' && (p.melds.length === 4 || ids.filter((t) => t >= 31).length === 3)) p.pao = from;
      if (isSG(this.id) || this.id === 'my3') {
        const m = p.melds[p.melds.length - 1], tile = m.tiles[0];
        if ([31, 32, 33].every((t) => ids.includes(t)) || [27, 28, 29, 30].every((t) => ids.includes(t)) || (m.type !== 'chow' && (tile >= 31 || tile === 27 + this.seat(i) || tile === 27 + this.round) && this.singaporeExposedFan(i) >= 5)) p.pao = from;
      }
    }
    singaporeWinLiability(i, tile, selfDraw, from) {
      const p = this.players[i]; if (selfDraw || tile === null) return p.pao;
      const exposed = p.melds.filter((m) => !m.concealed), ids = exposed.filter((m) => m.type !== 'chow').map((m) => m.tiles[0]);
      const valueTile = tile >= 31 || tile === 27 + this.seat(i) || tile === 27 + this.round;
      const added = p.c[tile] >= 2 && valueTile ? (tile >= 31 ? 1 : Number(tile === 27 + this.seat(i)) + Number(tile === 27 + this.round)) : 0;
      const dragonFinish = tile >= 31 && p.c[tile] >= 2 && ids.filter((t) => t >= 31).length === 2;
      const windFinish = tile >= 27 && tile < 31 && p.c[tile] >= 2 && ids.filter((t) => t >= 27 && t < 31).length === 3;
      const full = tile < 27 && exposed.length >= 3 && exposed.every((m) => m.tiles.every((t) => t < 27 && Math.floor(t / 9) === Math.floor(tile / 9))) && tilesOf(p.c).every((t) => t < 27 && Math.floor(t / 9) === Math.floor(tile / 9));
      const fresh = this.available() < 4 && this.river.flat().filter((t) => t === tile).length === (this.phase === 'claim' ? 1 : 0);
      return dragonFinish || windFinish || (added && this.singaporeExposedFan(i) + added >= 5) || full || fresh ? from : p.pao;
    }
    checkExposedWin(i) {
      const p = this.players[i], ids = p.melds.filter((m) => m.type !== 'chow').map((m) => m.tiles[0]);
      const key = [31, 32, 33].every((t) => ids.includes(t)) ? 'dragons' : [27, 28, 29, 30].every((t) => ids.includes(t)) ? 'winds' : null;
      if (key) this.acceptWin(i, null, false, this.last.from, { fan: this.profile.cap || 5, total: this.profile.cap || 5, entries: [{ key: 'pattern.' + key, points: this.profile.cap || 5 }], legal: true, kind: 'bonus' });
    }
    declareKong(tile, type) {
      if (!this.ownKongs().some((k) => k.tile === tile && k.type === type)) throw Error('Illegal kong');
      if (type === 'special') {
        const i = this.turn, p = this.players[i]; p.c = handCounts(p); p.c[tile]--; p.drawn = null;
        p.bonus.push(tile); this.kongCount++;
        if (this.profile.immediateKongPay && isHB4(this.id)) {
          const amt = tile === this.wildcard ? 2 : 1;
          this.transfer(i, this.active().filter((j) => j !== i), amt, 'special-kong');
        } else {
          this.events.push({ kind: 'special-kong', seat: i, tile });
        }
        this.queueReplacementDraw();
        return;
      }
      this.pendingKong = { seat: this.turn, tile, type, immediate: this.players[this.turn].drawn === tile };
      this.last = { from: this.turn, tile }; this.responses = {}; this.phase = 'rob';
      if (type === 'concealed' && this.id !== 'hk' && this.id !== 'jp') this.completeKong();
    }
    completeKong() {
      const k = this.pendingKong, p = this.players[k.seat]; p.c = handCounts(p); p.drawn = null;
      if (k.type === 'concealed') { p.c[k.tile] -= 4; p.melds.push({ type: 'kong', tiles: Array(4).fill(k.tile), concealed: true, from: k.seat }); }
      else { p.c[k.tile]--; const m = p.melds.find((m) => m.type === 'pung' && m.tiles[0] === k.tile); m.type = 'kong'; m.tiles.push(k.tile); }
      this.kongCount++; this.payKong(k.seat, k.type, k.seat, k.immediate); this.pendingKong = null; this.turn = k.seat; this.queueReplacementDraw();
    }
    payKong(i, type, from, immediate = true) {
      if (!this.profile.immediateKongPay) return;
      const others = this.active().filter((j) => j !== i);
      if (isSC(this.id)) {
        const amount = type === 'added' ? 1 : 2;
        if (type === 'added' && !immediate) return;
        const event = this.transfer(i, type === 'exposed' ? [from] : others, amount, 'kong');
        this.kongPayments.push({ ...event, refunded: false });
      } else if (isSG(this.id) || this.id === 'my3') {
        this.transfer(i, others, type === 'concealed' ? 4 : 2, 'kong');
      } else if (isHB4(this.id) || this.id === 'kw') {
        // Hubei immediate kong settlements (见杠即钱 / 荒庄不荒杠)
        if (type === 'exposed') this.transfer(i, [from], 2, 'kong');
        else this.transfer(i, others, type === 'concealed' ? 2 : 1, 'kong');
      }
    }
    refundLastKong(i) {
      let k = null;
      for (let n = this.kongPayments.length - 1; n >= 0; n--) if (this.kongPayments[n].to === i && !this.kongPayments[n].refunded) { k = this.kongPayments[n]; break; }
      if (k) { this.applyDelta(k.delta.map((n) => -n)); k.refunded = true; this.events.push({ kind: 'kong-refund', to: i, delta: k.delta.map((n) => -n) }); }
    }
    winSelf() {
      const r = this.selfScore(); if (!r || !r.legal) throw Error('Invalid win');
      this.acceptWin(this.turn, this.players[this.turn].drawn, true, this.turn, r);
      if (this.phase !== 'ended') { this.turn = this.next(this.turn); this.phase = 'draw'; }
    }
    acceptWin(i, tile, selfDraw, from, result) {
      const active = this.active(), p = this.players[i];
      let finalResult = result;
      // Japanese Riichi: flip Ura-Dora indicator from dead wall on Riichi win before settling payout!
      if (this.id === 'jp' && p.declaredReady && tile !== null && this.wall.length > 0) {
        const uraInd = this.wall.pop();
        this.postWinTiles.push(uraInd);
        this.uraDoraTile = nextTileInSeq(uraInd, 34, false);
        const reScored = score(this.id, p, tile, this.event(i, selfDraw, { uraDoraTile: this.uraDoraTile }));
        if (reScored && reScored.legal) finalResult = reScored;
      }
      const liability = (isSG(this.id) || this.id === 'my3') ? this.singaporeWinLiability(i, tile, selfDraw, from) : p.pao;
      const delta = winPayments(this.id, i, from, selfDraw, finalResult, active, this.stake, liability, {
        houseRules: this.houseRules,
        dealer: i === this.dealer,
        dealerSeat: this.dealer,
        winnerSideBet: p.sideBet,
        sideBets: this.players.map((pl) => pl.sideBet)
      });
      if (this.id === 'jp' && this.riichiPot > 0) {
        delta[i] += this.riichiPot;
        this.riichiPot = 0;
      }
      this.applyDelta(delta);
      p.won = true; p.winTile = tile; p.winCount = (p.winCount || 0) + 1;
      if (selfDraw && p.drawn !== null) {
        if (this.profile.bloodRiver) {
          this.river[i].push(p.drawn);
          p.drawn = null;
        } else {
          p.c[p.drawn]++; p.drawn = null;
        }
      }
      this.winners.push(i);
      this.events.push({ kind: 'win', winner: i, from, tile, selfDraw, result: finalResult, delta });
      // Post-win wall flips: Guangdong/Hongzhong Horses (买马/扎码), Changsha Birds (扎鸟), Guizhou Catch-Chicken (捉鸡), Shanghai Fly (飞苍蝇)
      const payers = selfDraw ? active.filter((j) => j !== i) : [from];
      if (this.profile.horses) {
        let hits = 0;
        for (let n = 0; n < this.profile.horses && this.available() > 0; n++) {
          const x = this.wall.shift(); this.postWinTiles.push(x);
          if (is159(x) || x === 27 || x === 31) hits++;
        }
        if (hits > 0) this.transfer(i, payers, hits * 2, 'horse-bonus');
      } else if (this.profile.birds) {
        let hits = 0;
        for (let n = 0; n < this.profile.birds && this.available() > 0; n++) {
          const x = this.wall.shift(); this.postWinTiles.push(x);
          if (is159(x)) hits++;
        }
        if (hits > 0) this.transfer(i, payers, hits * 2, 'bird-bonus');
      } else if (this.profile.chicken && this.available() > 0) {
        const flipped = this.wall.shift(); this.postWinTiles.push(flipped);
        const goldChicken = nextTileInSeq(flipped, 27);
        const all = allCounts(p, p.c);
        let chickens = (all[18] || 0) + (all[goldChicken] || 0);
        if (this.chargeChickenSeat === i) chickens += 2;
        if (chickens > 0) this.transfer(i, payers, chickens * 2, 'chicken-bonus');
        if (this.liabilityChickenSeat !== null && this.liabilityChickenSeat !== i) {
          this.transfer(i, [this.liabilityChickenSeat], 2, 'chicken-bonus');
        }
      } else if (this.profile.fly && this.available() > 0) {
        const fly = this.wall.shift(); this.postWinTiles.push(fly);
        const flyBonus = fly >= 27 ? 5 : (fly % 9 + 1);
        this.transfer(i, payers, Math.min(5, Math.ceil(flyBonus / 2)), 'fly-bonus');
      }
      if (this.profile.bloodRiver) {
        if (!this.available()) this.finishDraw();
      } else if (this.id !== 'sc' || this.active().length <= 1) {
        this.phase = 'ended';
      }
    }
    finishDraw() {
      if (isSC(this.id)) this.settleSichuanDraw();
      if (this.id === 'jp' && this.riichiPot > 0) {
        // Return unclaimed Riichi pot cleanly so total table credits remain conserved in single-hand audit
        const riichiSeats = [0, 1, 2, 3].filter((i) => this.players[i].declaredReady);
        if (riichiSeats.length) {
          const each = Math.floor(this.riichiPot / riichiSeats.length);
          for (const s of riichiSeats) this.bank[s] += each;
          this.bank[riichiSeats[0]] += this.riichiPot - each * riichiSeats.length;
        }
        this.riichiPot = 0;
      }
      this.phase = 'ended';
      this.events.push({ kind: 'draw' });
    }
    settleSichuanDraw() {
      const checkSeats = this.profile.bloodRiver ? [0, 1, 2, 3].filter((i) => !this.players[i].won) : this.active();
      const ready = new Map(), pigs = [];
      for (const i of checkSeats) {
        const p = this.players[i]; let best = null;
        const c = handCounts(p); if (sum(c) % 3 === 2 && p.drawn !== null) { p.c = c; p.c[p.drawn]--; p.drawn = null; }
        if (new Set(tilesOf(p.c).map((t) => Math.floor(t / 9))).size === 3 && this.river[i].some((t) => Math.floor(t / 9) !== p.missing)) pigs.push(i);
        for (let t = 0; t < 27; t++) { const r = score(this.id, p, t, { seat: this.seat(i), round: this.round, houseRules: this.houseRules }); if (r && r.legal && (!best || r.fan > best.fan)) best = r; }
        if (best) ready.set(i, best);
      }
      for (const k of this.kongPayments) if (!k.refunded && checkSeats.includes(k.to) && !ready.has(k.to)) {
        this.applyDelta(k.delta.map((n) => -n)); k.refunded = true; this.events.push({ kind: 'kong-refund', to: k.to, delta: k.delta.map((n) => -n) });
      }
      for (const pig of pigs) for (const j of checkSeats) if (!pigs.includes(j)) this.transfer(j, [pig], 48, 'missing-penalty');
      for (const i of checkSeats) if (!ready.has(i) && !pigs.includes(i)) for (const [j, r] of ready) this.transfer(j, [i], 2 ** r.fan, 'ready-payment');
    }
    toJSON() {
      return {
        v: 2, id: this.id, seed: this.seed, stake: this.stake, dealer: this.dealer, round: this.round,
        houseRules: this.houseRules ? { ...this.houseRules } : null,
        manualDrawSeat: this.manualDrawSeat, pendingReplacement: this.pendingReplacement,
        indicator: this.indicator, wildcard: this.wildcard, treasure: this.treasure, doraTile: this.doraTile, uraDoraTile: this.uraDoraTile,
        redFives: { ...this.redFives },
        swapDir: this.swapDir, riichiPot: this.riichiPot,
        chargeChickenSeat: this.chargeChickenSeat, liabilityChickenSeat: this.liabilityChickenSeat,
        defaultSideBet: this.defaultSideBet,
        postWinTiles: this.postWinTiles.slice(),
        players: this.players.map((p) => ({ ...p, c: p.c.slice(), melds: p.melds.map((m) => ({ ...m, tiles: m.tiles.slice() })), bonus: p.bonus.slice(), blocked: p.blocked.slice(), swap3: p.swap3 ? p.swap3.slice() : null })),
        wall: this.wall.slice(), river: this.river.map((r) => r.slice()), bank: this.bank.slice(),
        turn: this.turn, phase: this.phase, last: this.last ? { ...this.last } : null,
        responses: JSON.parse(JSON.stringify(this.responses)),
        events: JSON.parse(JSON.stringify(this.events)),
        winners: this.winners.slice(),
        kongPayments: JSON.parse(JSON.stringify(this.kongPayments)),
        discards: this.discards, kongCount: this.kongCount,
        turnEvent: { ...this.turnEvent },
        bonusReplacement: !!this.bonusReplacement,
        justDrawnBonuses: (this.justDrawnBonuses || []).slice(),
        pendingKong: this.pendingKong ? { ...this.pendingKong } : null
      };
    }
    static fromJSON(data, opts = {}) {
      if (!data || ![1, 2].includes(data.v) || !PROFILES[data.id] || !Array.isArray(data.players) || data.players.length !== 4) throw Error('Invalid table snapshot');
      const t = new Table(data.id, { rng: opts.rng || null, seed: data.seed || null, stake: data.stake, dealer: data.dealer, round: data.round, manualDrawSeat: data.manualDrawSeat ?? null, houseRules: data.houseRules || null, sideBet: data.defaultSideBet });
      t.pendingReplacement = !!data.pendingReplacement;
      t.indicator = data.indicator ?? null; t.wildcard = data.wildcard ?? null; t.treasure = data.treasure ?? null; t.doraTile = data.doraTile ?? null; t.uraDoraTile = data.uraDoraTile ?? null;
      if (data.redFives) t.redFives = { ...data.redFives };
      t.swapDir = data.swapDir || 0; t.riichiPot = data.riichiPot || 0;
      t.chargeChickenSeat = data.chargeChickenSeat ?? null; t.liabilityChickenSeat = data.liabilityChickenSeat ?? null;
      t.postWinTiles = Array.isArray(data.postWinTiles) ? data.postWinTiles.slice() : [];
      t.players = data.players.map((p) => ({ ...player(), ...p, c: p.c.slice(0, 34), melds: (p.melds || []).map((m) => ({ ...m, tiles: m.tiles.slice() })), bonus: (p.bonus || []).slice(), blocked: (p.blocked || []).slice(), swap3: Array.isArray(p.swap3) ? p.swap3.slice() : null }));
      t.wall = (data.wall || []).slice();
      t.river = (data.river || [[], [], [], []]).map((r) => r.slice());
      t.bank = (data.bank || [1000, 1000, 1000, 1000]).slice(0, 4);
      t.turn = data.turn; t.phase = data.phase; t.last = data.last ? { ...data.last } : null;
      t.responses = data.responses ? JSON.parse(JSON.stringify(data.responses)) : {};
      t.events = Array.isArray(data.events) ? JSON.parse(JSON.stringify(data.events)) : [];
      t.winners = Array.isArray(data.winners) ? data.winners.slice() : [];
      t.kongPayments = Array.isArray(data.kongPayments) ? JSON.parse(JSON.stringify(data.kongPayments)) : [];
      t.discards = data.discards || 0; t.kongCount = data.kongCount || 0;
      t.turnEvent = data.turnEvent ? { ...data.turnEvent } : {};
      t.bonusReplacement = !!data.bonusReplacement;
      t.justDrawnBonuses = Array.isArray(data.justDrawnBonuses) ? data.justDrawnBonuses.slice() : [];
      t.pendingKong = data.pendingKong ? { ...data.pendingKong } : null;
      return t;
    }
  }

  // Variant-aware shanten, acceptance, discard ranking, danger reading, and fair Tactical AI
  function shantenStandard(c, open = 0, maxKind = 34, missing = null) {
    let best = 8 - 2 * open;
    const a = c.slice(0, 34);
    if (maxKind < 34) for (let k = maxKind; k < 34; k++) a[k] = 0;
    if (missing !== null) for (let k = missing * 9; k < missing * 9 + 9; k++) a[k] = 0;
    function rec(i, m, tt, pair) {
      while (i < maxKind && a[i] === 0) i++;
      if (i >= maxKind) { let t = tt; if (m + t > 4) t = 4 - m; const s = 8 - 2 * m - t - (pair ? 1 : 0); if (s < best) best = s; return; }
      if (a[i] >= 3) { a[i] -= 3; rec(i, m + 1, tt, pair); a[i] += 3; }
      if (i < 27 && i % 9 <= 6 && a[i + 1] > 0 && a[i + 2] > 0) { a[i]--; a[i + 1]--; a[i + 2]--; rec(i, m + 1, tt, pair); a[i]++; a[i + 1]++; a[i + 2]++; }
      if (a[i] >= 2) { a[i] -= 2; if (!pair) rec(i, m, tt, true); rec(i, m, tt + 1, pair); a[i] += 2; }
      if (i < 27 && i % 9 <= 7 && a[i + 1] > 0) { a[i]--; a[i + 1]--; rec(i, m, tt + 1, pair); a[i]++; a[i + 1]++; }
      if (i < 27 && i % 9 <= 6 && a[i + 2] > 0) { a[i]--; a[i + 2]--; rec(i, m, tt + 1, pair); a[i]++; a[i + 2]++; }
      a[i]--; rec(i, m, tt, pair); a[i]++;
    }
    rec(0, open, 0, false);
    return best;
  }
  function shantenPairs(c, maxKind = 34, missing = null, allowQuads = false) {
    let pairs = 0, kinds = 0;
    for (let i = 0; i < maxKind; i++) {
      if (missing !== null && i < 27 && Math.floor(i / 9) === missing) continue;
      const n = c[i];
      if (allowQuads) pairs += Math.floor(n / 2);
      else { if (n >= 2) pairs++; if (n > 0) kinds++; }
    }
    if (allowQuads) return 6 - pairs;
    let s = 6 - pairs; if (kinds < 7) s += 7 - kinds; return s;
  }
  function shantenOrphans(c) {
    let kinds = 0, pair = 0;
    for (const i of ORPHANS) { if (c[i] > 0) kinds++; if (c[i] >= 2) pair = 1; }
    return 13 - kinds - pair;
  }
  function shantenFor(id, c, open = 0, missing = null, wildTile = null, hr = null) {
    const prof = resolveProfile(id, hr);
    const miss = isSC(id) ? missing : null;
    const wl = wildListFor(id, wildTile);
    const work = c.slice(0, 34);
    let wildCount = 0;
    for (const wt of wl) { wildCount += work[wt]; work[wt] = 0; }
    if ((id === 'hb' || id === 'sz') && work[31] > 0) work[31] = 0;
    const n = sum(c);
    if (wildCount > 0 && n % 3 === 2) {
      if (wildcardComplete(c, 4 - open, wl, false, false)) return -1;
      if (!open && prof.pairs && wildcardPairs(c, wl)) return -1;
    }
    let best = shantenStandard(work, open, prof.kinds, miss);
    if (!open && prof.pairs) best = Math.min(best, shantenPairs(work, prof.kinds, miss, isSC(id) || id === 'kw' || id === 'gz' || id === 'cs' || id === 'sx'));
    if (!open && prof.orphans) best = Math.min(best, shantenOrphans(work));
    if (wildCount > 0) {
      best = Math.max(0, best - wildCount);
      if (best === 0 && n % 3 === 1) {
        let canComplete = false;
        const testC = c.slice(0, 34);
        for (const t of prof.tileKinds) {
          if (miss !== null && t < 27 && Math.floor(t / 9) === miss) continue;
          if ((id === 'hb' || id === 'sz') && t === 31) continue;
          if (testC[t] >= 4) continue;
          testC[t]++;
          const ok = wildcardComplete(testC, 4 - open, wl, false, false) || (!open && prof.pairs && wildcardPairs(testC, wl));
          testC[t]--;
          if (ok) { canComplete = true; break; }
        }
        if (!canComplete) best = 1;
      }
    }
    return best;
  }
  function acceptanceFor(id, c13, seen, open = 0, missing = null, wildTile = null, hr = null) {
    const prof = resolveProfile(id, hr);
    const miss = isSC(id) ? missing : null;
    const base = shantenFor(id, c13, open, miss, wildTile, hr);
    let outs = 0; const types = [], countsByTile = [];
    const work = c13.slice();
    for (const i of prof.tileKinds) {
      if (miss !== null && i < 27 && Math.floor(i / 9) === miss) continue;
      if ((id === 'hb' || id === 'sz') && i === 31) continue;
      if (work[i] >= 4) continue;
      work[i]++; const s = shantenFor(id, work, open, miss, wildTile, hr); work[i]--;
      if (s < base) { const left = Math.max(0, 4 - work[i] - (seen[i] || 0)); if (left > 0) { outs += left; types.push(i); countsByTile.push({ tile: i, left }); } }
    }
    return { outs, types, countsByTile, base };
  }
  function rankDiscards(id, c14, seen, open = 0, missing = null, allow = null, wildTile = null, hr = null) {
    const prof = resolveProfile(id, hr);
    const miss = isSC(id) ? missing : null;
    const wl = wildListFor(id, wildTile);
    const work = c14.slice(), results = [];
    for (const i of prof.tileKinds) {
      if (!work[i] || (allow && !allow.includes(i))) continue;
      work[i]--;
      const afterSeen = seen.slice(); afterSeen[i] = (afterSeen[i] || 0) + 1;
      const a = acceptanceFor(id, work, afterSeen, open, miss, wildTile, hr);
      work[i]++;
      results.push({ tile: i, shanten: a.base, outs: a.outs, types: a.types, countsByTile: a.countsByTile, isWild: wl.includes(i) });
    }
    results.sort((x, y) => {
      if (x.isWild !== y.isWild) return x.isWild ? 1 : -1;
      if (x.shanten !== y.shanten) return x.shanten - y.shanten;
      if (y.outs !== x.outs) return y.outs - x.outs;
      const xm = miss !== null && x.tile < 27 && Math.floor(x.tile / 9) === miss ? 0 : 1;
      const ym = miss !== null && y.tile < 27 && Math.floor(y.tile / 9) === miss ? 0 : 1;
      if (xm !== ym) return xm - ym;
      const xEdge = x.tile >= 27 ? 0 : Math.min(x.tile % 9, 8 - (x.tile % 9));
      const yEdge = y.tile >= 27 ? 0 : Math.min(y.tile % 9, 8 - (y.tile % 9));
      return xEdge - yEdge;
    });
    return results;
  }

  // Fair zero-peek visible-table danger heuristic (powers Tactical AI & Defense Drill)
  function estimateDiscardDanger(table, seat, tile) {
    const seen = table.visibleCounts(seat);
    const myHand = handCounts(table.players[seat]);
    const totalVisible = (seen[tile] || 0) + Math.max(0, (myHand[tile] || 0) - 1);
    let risk = 0;
    const reasons = [];
    const active = table.active().filter((j) => j !== seat);
    const lateFactor = Math.min(2.2, 0.7 + table.discards / 26);

    for (const j of active) {
      const opp = table.players[j];
      const oppRiver = table.river[j] || [];
      const inOppRiver = oppRiver.includes(tile);
      const exposed = opp.melds.filter((m) => !m.concealed);
      const threatWeight = opp.declaredReady ? 2.4 : (exposed.length >= 2 ? 1.5 : 1.0);

      if (inOppRiver) {
        risk -= 1.2 * threatWeight; // Genbutsu / opponent already discarded this tile
        continue;
      }
      // Suji check for suited tiles
      let sujiSafe = false;
      if (tile < 27) {
        const rank = tile % 9, suitBase = tile - rank;
        if (rank <= 2 && oppRiver.includes(suitBase + rank + 3)) sujiSafe = true;
        if (rank >= 6 && oppRiver.includes(suitBase + rank - 3)) sujiSafe = true;
        if (rank >= 3 && rank <= 5 && oppRiver.includes(suitBase + rank - 3) && oppRiver.includes(suitBase + rank + 3)) sujiSafe = true;
      }

      // Open-meld flush / pao threat
      if (exposed.length >= 2 && tile < 27) {
        const suit = Math.floor(tile / 9);
        const meldSuits = new Set(exposed.flatMap((m) => m.tiles).filter((x) => x < 27).map((x) => Math.floor(x / 9)));
        if (meldSuits.size === 1 && meldSuits.has(suit)) {
          const paoBonus = exposed.length >= 3 ? 11 : 5.5;
          risk += paoBonus * lateFactor;
          reasons.push({ seat: j, kind: 'flush-pao', suit });
        }
      }
      // Dragon / Wind pao threat (2 exposed dragon pungs or 3 wind pungs)
      const dragonMelds = exposed.filter((m) => m.type !== 'chow' && m.tiles[0] >= 31).length;
      if (dragonMelds >= 2 && tile >= 31 && totalVisible < 3) {
        risk += 14;
        reasons.push({ seat: j, kind: 'dragon-pao' });
      }
      const windMelds = exposed.filter((m) => m.type !== 'chow' && m.tiles[0] >= 27 && m.tiles[0] <= 30).length;
      if (windMelds >= 3 && tile >= 27 && tile <= 30 && totalVisible < 3) {
        risk += 13;
        reasons.push({ seat: j, kind: 'wind-pao' });
      }

      // Base shape danger by tile position and visibility
      if (tile >= 27) {
        const honorDanger = totalVisible >= 3 ? 0.2 : totalVisible === 2 ? 0.9 : totalVisible === 1 ? 2.4 : 4.2;
        risk += honorDanger * threatWeight * lateFactor;
      } else {
        const rank = tile % 9;
        const centrality = rank === 0 || rank === 8 ? 1.8 : (rank === 1 || rank === 7 ? 2.8 : 4.2);
        const visMod = totalVisible >= 3 ? 0.35 : (totalVisible === 2 ? 0.72 : 1.0);
        const sujiMod = sujiSafe ? 0.55 : 1.0;
        risk += centrality * visMod * sujiMod * threatWeight * lateFactor * 0.45;
      }
    }

    // Classify Bayesian danger tier & empirical deal-in probability (zero peeking)
    const opps = table.active().filter((j) => j !== seat);
    const threatOpps = opps.filter((j) => table.players[j].declaredReady || table.players[j].melds.filter((m) => !m.concealed).length >= 2);
    const primaryOpps = threatOpps.length ? threatOpps : opps;
    const allGenbutsu = primaryOpps.length > 0 && primaryOpps.every((j) => (table.river[j] || []).includes(tile));
    const hasPao = reasons.some((r) => r.kind === 'flush-pao' || r.kind === 'dragon-pao' || r.kind === 'wind-pao');
    let kabe = false, oneChance = false, allSuji = false, doraAdj = false;
    if (tile < 27) {
      const rank = tile % 9, suitBase = tile - rank;
      // Full Kabe (4 copies of blocking neighbor visible) & One-Chance (3 copies visible)
      const n1 = rank > 0 ? (seen[tile - 1] || 0) : 4;
      const n2 = rank < 8 ? (seen[tile + 1] || 0) : 4;
      if ((rank <= 1 && n2 >= 4) || (rank >= 7 && n1 >= 4) || (n1 >= 4 && n2 >= 4)) kabe = true;
      else if ((rank <= 1 && n2 === 3) || (rank >= 7 && n1 === 3) || n1 === 3 || n2 === 3) oneChance = true;
      if (primaryOpps.length > 0) {
        allSuji = primaryOpps.every((j) => {
          const rv = table.river[j] || [];
          if (rv.includes(tile)) return true;
          if (rank <= 2) return rv.includes(suitBase + rank + 3);
          if (rank >= 6) return rv.includes(suitBase + rank - 3);
          return rv.includes(suitBase + rank - 3) && rv.includes(suitBase + rank + 3);
        });
      }
      if (table.doraTile !== null && table.doraTile < 27 && Math.floor(table.doraTile / 9) === Math.floor(tile / 9) && Math.abs((table.doraTile % 9) - rank) <= 1) doraAdj = true;
      if (table.wildcard !== null && table.wildcard < 27 && Math.floor(table.wildcard / 9) === Math.floor(tile / 9) && Math.abs((table.wildcard % 9) - rank) <= 1) doraAdj = true;
    }

    let tier = 'musuji_mid', baseProb = 0.145;
    if (allGenbutsu) { tier = 'genbutsu'; baseProb = 0.0; }
    else if (hasPao) { tier = 'flush_pao'; baseProb = 0.21; }
    else if (tile >= 27 && totalVisible >= 3) { tier = 'safe_honor'; baseProb = 0.015; }
    else if (tile >= 27 && totalVisible === 2) { tier = 'safe_honor'; baseProb = 0.035; }
    else if (doraAdj && !allSuji) { tier = 'dora_adj'; baseProb = 0.19; }
    else if (allSuji) {
      tier = 'suji';
      const r = tile % 9;
      baseProb = (r === 0 || r === 8) ? 0.025 : (r >= 3 && r <= 5) ? 0.030 : (r === 1 || r === 7) ? 0.045 : 0.062;
    } else if (kabe) { tier = 'kabe'; baseProb = 0.042; }
    else if (oneChance) { tier = 'one_chance'; baseProb = 0.075; }
    else if (tile >= 27) { tier = 'musuji_term'; baseProb = totalVisible === 1 ? 0.065 : 0.105; }
    else {
      const r = tile % 9;
      if (r === 0 || r === 8) { tier = 'musuji_term'; baseProb = 0.095; }
      else if (r === 1 || r === 7) { tier = 'musuji_term'; baseProb = 0.112; }
      else if (r === 2 || r === 6) { tier = 'musuji_mid'; baseProb = 0.125; }
      else { tier = 'musuji_mid'; baseProb = 0.165; }
    }
    const stageMult = table.discards < 18 ? 0.72 : (table.discards > 36 ? 1.25 : 1.0);
    const threatScale = threatOpps.length ? (1 + (threatOpps.length - 1) * 0.28) : (table.discards > 24 ? 0.65 : 0.35);
    const estDealProb = tier === 'genbutsu' ? 0 : Math.min(0.38, Math.round(baseProb * stageMult * threatScale * 1000) / 1000);

    return {
      risk: Math.max(0, Math.round(risk * 10) / 10),
      totalVisible,
      reasons,
      tier,
      estDealProb,
      threats: threatOpps.length,
      kabe,
      oneChance
    };
  }

  function countHandBlocks(c14, openMelds = 0) {
    // Five-Block Theory helper: greedily extracts completed sets first, then pairs & proto-melds (taatsu).
    const c = c14.slice();
    let complete = openMelds, pairs = 0, taatsu = 0;
    // Completed pungs & sequences
    for (let t = 0; t < 34; t++) {
      while (c[t] >= 3) { c[t] -= 3; complete++; }
    }
    for (let s = 0; s < 3; s++) {
      const b = s * 9;
      for (let r = 0; r <= 6; r++) {
        while (c[b + r] > 0 && c[b + r + 1] > 0 && c[b + r + 2] > 0) {
          c[b + r]--; c[b + r + 1]--; c[b + r + 2]--; complete++;
        }
      }
    }
    // Pairs
    for (let t = 0; t < 34; t++) {
      while (c[t] >= 2) { c[t] -= 2; pairs++; }
    }
    // Adjacent proto-melds (ryanmen / penchan) then gapped proto-melds (kanchan)
    for (let s = 0; s < 3; s++) {
      const b = s * 9;
      for (let r = 0; r <= 7; r++) {
        while (c[b + r] > 0 && c[b + r + 1] > 0) { c[b + r]--; c[b + r + 1]--; taatsu++; }
      }
      for (let r = 0; r <= 6; r++) {
        while (c[b + r] > 0 && c[b + r + 2] > 0) { c[b + r]--; c[b + r + 2]--; taatsu++; }
      }
    }
    let isolated = 0;
    for (let t = 0; t < 34; t++) isolated += c[t];
    return { total: complete + pairs + taatsu, complete, pairs, taatsu, isolated };
  }

  function evaluatePushFold(table, seat, tile, preRanked = null) {
    const p = table.players[seat];
    const c = handCounts(p);
    const seen = table.visibleCounts(seat);
    const danger = estimateDiscardDanger(table, seat, tile);
    const after = c.slice();
    if (after[tile] > 0) after[tile]--;
    const acc = acceptanceFor(table.id, after, seen, p.melds.length, p.missing, table.wildcard, table.houseRules);
    const shanten = acc.base;
    const outs = acc.outs;
    const stage = table.discards < 18 ? 'early' : (table.discards > 36 ? 'late' : 'mid');
    const sw = table.seat(seat), rw = table.round || 0;
    const valScore = regionalValueHeuristic(table.id, p, after, sw, rw, table.doraTile);
    const myVal = Math.round(180 + valScore * 38 + (p.bonus.length || 0) * 35 + (table.wildcard !== null ? (after[table.wildcard] || 0) * 90 : 0));

    // Estimate opponent threat cost (Full Shooter-Pays sgs & pao carry 2.5x–4x penalty)
    const isFullShooter = table.id === 'sgs' || !!(table.houseRules && table.houseRules.shooterPays);
    const hasPao = danger.reasons.some((r) => r.kind === 'flush-pao' || r.kind === 'dragon-pao' || r.kind === 'wind-pao');
    let oppCost = danger.threats > 0 ? 450 : 280;
    if (isFullShooter) oppCost = Math.round(oppCost * 2.1);
    if (hasPao) oppCost = Math.round(oppCost * 1.6);

    const stateKey = shanten === 0 ? (outs >= 6 ? 'good_tenpai' : 'bad_tenpai') : (shanten === 1 ? 'good_1s' : 'slow_2s');
    const winTable = {
      good_tenpai: { early: 0.56, mid: 0.46, late: 0.32 },
      bad_tenpai:  { early: 0.34, mid: 0.27, late: 0.18 },
      good_1s:     { early: 0.28, mid: 0.21, late: 0.12 },
      slow_2s:     { early: 0.14, mid: 0.09, late: 0.04 }
    };
    const oppTsumoTable = { early: 0.28, mid: 0.24, late: 0.17 };
    const winProb = winTable[stateKey][stage];
    const oppTsumo = danger.threats > 0 ? oppTsumoTable[stage] : oppTsumoTable[stage] * 0.45;
    const tsumoCost = isFullShooter ? oppCost * 0.25 : oppCost * 0.38;
    const dealProb = danger.estDealProb;

    const foldEV = -(oppTsumo * tsumoCost);
    const pushEV = -(dealProb * oppCost) + (1 - dealProb) * (winProb * myVal - (1 - winProb) * oppTsumo * tsumoCost);
    const edge = pushEV - foldEV;
    const num = winProb * (myVal + oppTsumo * tsumoCost);
    const den = oppCost + winProb * myVal - (1 - winProb) * oppTsumo * tsumoCost;
    const breakEven = den > 0 ? Math.max(0, Math.min(1, num / den)) : 0;

    let verdict = 'pivot';
    if (dealProb <= 0.015 || dealProb <= breakEven - 0.02 || edge >= 25) verdict = 'push';
    else if (dealProb >= breakEven + 0.02 || edge <= -25) verdict = 'fold';

    return {
      tile, shanten, outs, stage, myVal, oppCost,
      dealProb, breakEven,
      pushEV: Math.round(pushEV),
      foldEV: Math.round(foldEV),
      edge: Math.round(edge),
      verdict,
      danger
    };
  }

  function regionalValueHeuristic(id, p, c13, seatWind, roundWind, doraTile = null) {
    let val = 0;
    const all = allCounts(p, c13);
    const suitCounts = [0, 0, 0]; let honorCount = 0;
    for (let t = 0; t < 27; t++) suitCounts[Math.floor(t / 9)] += all[t];
    for (let t = 27; t < 34; t++) honorCount += all[t];
    const maxSuit = Math.max(...suitCounts), total = suitCounts[0] + suitCounts[1] + suitCounts[2] + honorCount;
    if (total > 0) {
      if (maxSuit / total >= 0.65) val += 3.8;
      if (!isSC(id) && (maxSuit + honorCount) / total >= 0.8) val += 2.8;
    }
    if (!isSC(id)) {
      for (let d = 31; d <= 33; d++) { if (all[d] >= 3) val += 4.2; else if (all[d] === 2) val += 1.9; }
      const sw = 27 + seatWind, rw = 27 + roundWind;
      if (all[sw] >= 3) val += 3.2; else if (all[sw] === 2) val += 1.3;
      if (all[rw] >= 3) val += 3.2; else if (all[rw] === 2) val += 1.3;
    } else {
      for (let t = 0; t < 27; t++) { if (all[t] === 4) val += 3.8; else if (all[t] >= 2) val += 0.45; }
    }
    if (id === 'jp') {
      if (doraTile !== null && all[doraTile] > 0) val += all[doraTile] * 2.5;
      // Encourage Tanyao (all simples) when hand is already simple-heavy
      const simples = tilesOf(all).filter((t) => t < 27 && t % 9 > 0 && t % 9 < 8).length;
      if (simples >= 10) val += 2.2;
    }
    if (id === 'db') {
      // Northeast needs all 3 suits + terminal/honor
      const suitsPresent = suitCounts.filter((n) => n > 0).length;
      val += suitsPresent * 1.6;
    }
    return val;
  }

  function evaluateCallDecision(id, p, tile, opts, seen, event = {}) {
    const hr = event.houseRules || null;
    const prof = resolveProfile(id, hr);
    const open = p.melds.length;
    const baseA = acceptanceFor(id, p.c, seen, open, p.missing, event.wildTile ?? null, hr);
    const baseS = baseA.base;
    const options = [{ action: 'pass', choice: 0, shanten: baseS, outs: baseA.outs, score: 0 }];
    const needOpen = !!prof.openRequired && p.melds.filter((m) => !m.concealed).length === 0;
    const concealPenalty = (id === 'jp' || id === 'hk' || id === 'cn') && open === 0 ? 2.4 : (isSG(id) && open === 0 ? 1.0 : 0);
    const isValueHonor = tile >= 31 || tile === 27 + (event.seat || 0) || tile === 27 + (event.round || 0);

    if (opts.pung) {
      const c = p.c.slice(); c[tile] -= 2;
      const r = rankDiscards(id, c, seen, open + 1, p.missing, null, event.wildTile ?? null, hr);
      if (r.length) {
        const sGain = baseS - r[0].shanten;
        let sc = sGain * 5.2 + (r[0].outs - baseA.outs) * 0.12 - concealPenalty;
        if (isValueHonor) sc += 3.6;
        if (needOpen && sGain >= 0) sc += 4.2;
        if (id === 'sz' && sGain >= 0) sc += 2.8; // Koukou Fan rewards calling
        options.push({ action: 'pung', choice: 0, shanten: r[0].shanten, outs: r[0].outs, score: Math.round(sc * 10) / 10 });
      }
    }
    for (let k = 0; k < (opts.chows || []).length; k++) {
      const ch = opts.chows[k];
      const c = p.c.slice(); for (const x of ch) c[x]--;
      const r = rankDiscards(id, c, seen, open + 1, p.missing, null, event.wildTile ?? null, hr);
      if (r.length) {
        const sGain = baseS - r[0].shanten;
        let sc = sGain * 4.5 + (r[0].outs - baseA.outs) * 0.1 - concealPenalty - 0.6;
        if (needOpen && sGain >= 0) sc += 3.8;
        if (id === 'sz' && sGain >= 0) sc += 2.2;
        options.push({ action: 'chow', choice: k, shanten: r[0].shanten, outs: r[0].outs, score: Math.round(sc * 10) / 10 });
      }
    }
    options.sort((a, b) => b.score - a.score);
    return { best: options[0], options, baseShanten: baseS, baseOuts: baseA.outs };
  }

  function chooseSmartDiscard(table, seat, diff = 'medium') {
    const legal = table.legalDiscards(seat), p = table.players[seat], c = handCounts(p), seen = table.visibleCounts(seat);
    if (!legal.length) throw Error('No legal discard');
    if (legal.length === 1) return legal[0];
    if (seat !== 0 && diff === 'easy' && table.rng() < 0.5) return legal[Math.floor(table.rng() * legal.length)];
    let allowed = legal;
    if (seat !== 0 && diff === 'hard') {
      const safe = legal.filter((tile) => table.active().every((j) => j === seat || !score(table.id, table.players[j], tile, table.event(j, false))?.legal));
      if (safe.length) allowed = safe;
    }
    const ranked = rankDiscards(table.id, c, seen, p.melds.length, p.missing, allowed, table.wildcard, table.houseRules);
    if (!ranked.length) return allowed[0];

    if (seat !== 0 && diff === 'tactical') {
      // Fair human-realistic Suphx-style Tactical AI: zero peeking!
      // Combines: (1) early Sakigiri dangerous-tile shedding, (2) Push-Fold EV / Mawashi safe pivoting, (3) regional fan heuristics.
      const bestS = ranked[0].shanten;
      const oppDangerActive = table.active().some((j) => j !== seat && (table.players[j].declaredReady || table.players[j].melds.filter((m) => !m.concealed).length >= 2));
      const isFullShooter = table.id === 'sgs' || !!(table.houseRules && table.houseRules.shooterPays);
      const earlySakigiri = !oppDangerActive && table.discards <= 18;
      const sw = table.seat(seat), rw = table.round || 0;

      // Check if best speed discard is a clear EV fold under active threat -> Mawashi / Betaori pivot
      if (oppDangerActive && bestS >= 1) {
        const bestPF = evaluatePushFold(table, seat, ranked[0].tile, ranked);
        if (bestPF.verdict === 'fold') {
          let safest = ranked[0], safestScore = -1e9;
          for (const cand of ranked) {
            if (cand.isWild && ranked.some((r) => !r.isWild)) continue;
            const dInfo = estimateDiscardDanger(table, seat, cand.tile);
            // Prioritize minimal deal-in probability while keeping Mawashi shanten preservation as tie-breaker
            const mawashiScore = -dInfo.estDealProb * 100 - (cand.shanten - bestS) * 1.8 + cand.outs * 0.08;
            if (mawashiScore > safestScore) { safestScore = mawashiScore; safest = cand; }
          }
          return safest.tile;
        }
      }

      const defensiveWeight = oppDangerActive
        ? (isFullShooter ? 2.8 : (bestS >= 2 ? 2.4 : bestS === 1 ? 1.25 : 0.5))
        : (table.discards > 24 ? 0.65 : 0.18);
      let pick = ranked[0], bestScore = -1e9;
      for (const cand of ranked) {
        if (cand.isWild && ranked.some((r) => !r.isWild)) continue;
        if (cand.shanten > bestS + 1) continue;
        const after = c.slice(); after[cand.tile]--;
        const dInfo = estimateDiscardDanger(table, seat, cand.tile);
        const speedScore = -(cand.shanten - bestS) * 10 + cand.outs * 0.55;
        const valueScore = regionalValueHeuristic(table.id, p, after, sw, rw, table.doraTile) * 0.85;
        // Suphx Sakigiri: early in hand, among equal-shanten near-ties, prefer shedding live risky tiles & keeping 1 safe insurance tile
        let sakigiriBonus = 0;
        if (earlySakigiri && cand.shanten === bestS && ranked[0].outs - cand.outs <= 2) {
          if (dInfo.tier === 'genbutsu' || dInfo.tier === 'safe_honor') sakigiriBonus -= 1.1; // hold safe tile as insurance
          else if (cand.tile < 27 && (cand.tile % 9 >= 2 && cand.tile % 9 <= 6)) sakigiriBonus += 0.9; // shed loose middle tile early
          else if (cand.tile >= 27 && dInfo.totalVisible === 0) sakigiriBonus += 0.7; // shed live guest honor early
        }
        const totalScore = speedScore + valueScore + sakigiriBonus - dInfo.risk * defensiveWeight;
        if (totalScore > bestScore) { bestScore = totalScore; pick = cand; }
      }
      return pick.tile;
    }

    if (seat !== 0 && diff === 'hard' && ranked.length > 1) {
      const bestS = ranked[0].shanten;
      const top = ranked.filter((r) => r.shanten === bestS && ranked[0].outs - r.outs <= 3);
      if (top.length > 1) {
        const sw = table.seat(seat), rw = table.round || 0;
        let pick = top[0], bestScore = -1e9;
        for (const cand of top) {
          const after = c.slice(); after[cand.tile]--;
          const sc = cand.outs * 1.2 + regionalValueHeuristic(table.id, p, after, sw, rw, table.doraTile);
          if (sc > bestScore) { bestScore = sc; pick = cand; }
        }
        return pick.tile;
      }
    }
    return ranked[0].tile;
  }

  return {
    PROFILES, resolveProfile, createRng, randomSeed, Table, deckFor, player, counts, tilesOf,
    handCounts, shape, score, calculateRiichiFu, winPayments, decompositions, shantenStandard, shantenPairs,
    shantenOrphans, shantenFor, acceptanceFor, rankDiscards, estimateDiscardDanger,
    countHandBlocks, evaluatePushFold, evaluateCallDecision, chooseSmartDiscard
  };
});
