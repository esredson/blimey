/* The parts every practice mode shares: modes, ranks, flashcard scheduling, saved progress. */
var Blimey = (function () {
  'use strict';

  /* ── Modes ──
   * A mode is one kind of practice. Register a second one and the home screen
   * shows a picker by itself. Each mode has its own history and progress.
   *
   *   id, title, about
   *   levels    [{id, name}] or []
   *   items(l)  the things it teaches: [{id, name, hint, level}]
   *   card(it)  a fresh flashcard: {item, before, after, answer, base, hint}
   *   check(c, typed)  {verdict: 'right'|'almost'|'wrong', note}
   *   ranks     correct answers a minute needed for each rank
   */
  var modes = [];
  function register(m) { modes.push(m); }

  /* ── Ranks ── */
  var RANKS = ['Page', 'Squire', 'Knight', 'Baron', 'Duke', 'Sovereign'];

  /* Sessions under a minute count as a minute, so one lucky answer can't crown you. */
  function score(s) { return s.c / Math.max(s.d / 60000, 1); }
  function rankOf(mode, value) {
    var r = 0;
    mode.ranks.forEach(function (min, i) { if (value >= min) r = i; });
    return r;
  }

  /* ── Flashcards (Leitner boxes) ──
   * Each item sits in a box from 0 (struggling) to 4 (mastered); new ones start in 2.
   * Right: up one box. Wrong: back to 0, and again after three other cards.
   * What comes next:
   *   1. a missed item whose three cards have passed;
   *   2. while some items have never been answered, one of those, in random order.
   *      Weak items from earlier sessions are slipped in, one every few cards;
   *   3. once everything has been seen, a weighted pick. The lower the box, the
   *      more often an item comes up: 8, 4, 2, 1, 1/2.
   */
  var MAX = 4, NEW = 2, RETRY = 3, REVIEW = 4;
  function boxOf(boxes, id) { return boxes[id] ? boxes[id][0] : NEW; }

  function Deck(items, boxes, saved) {
    this.items = items;
    this.boxes = boxes;
    this.retry = (saved && saved.retry) || this.carryOver();   // [[id, cards to wait]]
    this.recent = (saved && saved.recent) || []; // sentences shown lately
  }
  Deck.prototype.unseen = function () {
    var boxes = this.boxes;
    return this.items.filter(function (i) { return !boxes[i.id]; });
  };
  /* Weak items from earlier sessions, worst first, spread out among the unseen ones. */
  Deck.prototype.carryOver = function () {
    if (!this.unseen().length) return [];
    var boxes = this.boxes;
    return this.items.filter(function (i) { return boxOf(boxes, i.id) <= 1; })
      .map(function (i) { return [i.id, boxOf(boxes, i.id) + Math.random()]; })
      .sort(function (a, b) { return a[1] - b[1]; })
      .map(function (r, k) { return [r[0], REVIEW * (k + 1)]; });
  };
  Deck.prototype.record = function (id, verdict, now) {
    var box = boxOf(this.boxes, id);
    this.boxes[id] = [verdict === 'wrong' ? 0 : verdict === 'almost' ? box : Math.min(box + 1, MAX), now];
    this.retry = this.retry.filter(function (r) { return r[0] !== id; });
    if (verdict === 'wrong') this.retry.push([id, RETRY]);
  };
  Deck.prototype.pick = function (lastId) {
    this.retry.forEach(function (r) { r[1]--; });
    var due = this.retry.filter(function (r) { return r[1] < 0 && r[0] !== lastId; })[0];
    if (due) {
      this.retry = this.retry.filter(function (r) { return r !== due; });
      var hit = this.items.filter(function (i) { return i.id === due[0]; })[0];
      if (hit) return hit;
    }
    var boxes = this.boxes;
    var fresh = this.unseen().filter(function (i) { return i.id !== lastId; });
    if (fresh.length) return fresh[Math.floor(Math.random() * fresh.length)];
    var pool = this.items.filter(function (i) { return i.id !== lastId; });
    if (!pool.length) pool = this.items;
    var weights = pool.map(function (i) { return 8 / Math.pow(2, boxOf(boxes, i.id)); });
    var r = Math.random() * weights.reduce(function (a, b) { return a + b; }, 0);
    for (var k = 0; k < pool.length; k++) if ((r -= weights[k]) <= 0) return pool[k];
    return pool[pool.length - 1];
  };
  Deck.prototype.next = function (mode, lastId) {
    var item = this.pick(lastId), card, text;
    for (var i = 0; i < 12; i++) {
      card = mode.card(item);
      text = card.before + '_' + card.after;
      if (this.recent.indexOf(text) < 0) break;
    }
    this.recent = this.recent.concat(text).slice(-40);
    return card;
  };

  /* ── Saved progress ──
   * {sessions: [{t, c, w, d}], boxes: {id: [box, when]}, cleared: when}
   * Two copies (this device and the account, or two devices) merge without
   * losing anything, whatever order they arrive in.
   */
  var KEEP = 400;
  function empty() { return { sessions: [], boxes: {}, cleared: 0 }; }
  function clean(p) {
    var out = empty();
    if (!p || typeof p !== 'object') return out;
    out.cleared = +p.cleared || 0;
    (Array.isArray(p.sessions) ? p.sessions : []).forEach(function (s) {
      if (s && +s.t > out.cleared) out.sessions.push({ t: +s.t, c: +s.c || 0, w: +s.w || 0, d: +s.d || 0 });
    });
    Object.keys(p.boxes || {}).forEach(function (id) {
      var b = p.boxes[id];
      if (Array.isArray(b) && +b[1] > out.cleared) out.boxes[id] = [Math.max(0, Math.min(MAX, +b[0] || 0)), +b[1]];
    });
    return out;
  }
  function merge(a, b) {
    var cleared = Math.max(+a.cleared || 0, +b.cleared || 0), byTime = {}, boxes = {};
    a = clean({ sessions: a.sessions, boxes: a.boxes, cleared: cleared });
    b = clean({ sessions: b.sessions, boxes: b.boxes, cleared: cleared });
    a.sessions.concat(b.sessions).forEach(function (s) { byTime[s.t] = s; });
    [a, b].forEach(function (p) {
      Object.keys(p.boxes).sort().forEach(function (id) {
        if (!boxes[id] || p.boxes[id][1] > boxes[id][1]) boxes[id] = p.boxes[id];
      });
    });
    var sessions = Object.keys(byTime).map(function (t) { return byTime[t]; })
      .sort(function (x, y) { return x.t - y.t; }).slice(-KEEP);
    return { sessions: sessions, boxes: boxes, cleared: cleared };
  }
  function same(a, b) {
    function key(p) {
      return JSON.stringify([p.cleared, p.sessions, Object.keys(p.boxes).sort().map(function (k) { return [k, p.boxes[k]]; })]);
    }
    return key(a) === key(b);
  }

  return {
    modes: modes, register: register,
    RANKS: RANKS, score: score, rankOf: rankOf,
    MAX: MAX, NEW: NEW, boxOf: boxOf, Deck: Deck,
    empty: empty, clean: clean, merge: merge, same: same
  };
})();
if (typeof module !== 'undefined') module.exports = Blimey;
