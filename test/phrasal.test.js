// Runs on GitHub before every build: node --test test/*.test.js
const test = require('node:test');
const assert = require('node:assert');
const Blimey = require('../web/js/core.js');
const { mode, ITEMS, build, split, inflect, options } = require('../web/js/phrasal.js');

const expand = p => {
  const m = /\{([^}]+)\}/.exec(p);
  return m ? options(m[1]).flatMap(o => expand(p.slice(0, m.index) + o + p.slice(m.index + m[0].length))) : [p];
};

test('every entry in the bank is well formed', () => {
  const bad = [], ids = new Set();
  for (const it of ITEMS) {
    if (ids.has(it.id)) bad.push(`${it.id}: used twice`);
    ids.add(it.id);
    if (![1, 2, 3].includes(it.level)) bad.push(`${it.id}: level ${it.level}`);
    if (it.patterns.length < 3) bad.push(`${it.id}: needs three patterns`);
    if (/[.]$/.test(it.hint)) bad.push(`${it.id}: hint ends with a full stop`);
    if (it.hint.toLowerCase().includes(it.name)) bad.push(`${it.id}: the hint gives the answer away`);
    for (const p of it.patterns) {
      if ((p.match(/\[[bsdng]\]/g) || []).length !== 1) { bad.push(`${it.id}: one gap needed in "${p}"`); continue; }
      if (split(p).before === '') bad.push(`${it.id}: gap opens the sentence in "${p}"`);
      for (const s of expand(p)) {
        if (/[{}|@]|  /.test(s)) bad.push(`${it.id}: leftover marks in "${s}"`);
        if (!/^[A-Z'“]/.test(s)) bad.push(`${it.id}: no capital in "${s}"`);
        if (!/[.!?]$/.test(s)) bad.push(`${it.id}: no end mark in "${s}"`);
      }
    }
  }
  assert.deepStrictEqual(bad, []);
});

test('the right answer is accepted for every pattern, however it is typed', () => {
  for (const it of ITEMS) for (const p of it.patterns) {
    const c = build(it, p);
    for (const t of [c.answer, c.answer.toUpperCase(), `  ${c.answer.replace(/ /g, '  ')}. `]) assert.equal(mode.check(c, t).verdict, 'right', `${it.id}: ${t}`);
    for (const a of it.also) assert.equal(mode.check(c, inflect(a, c.form)[0]).verdict, 'right', `${it.id}: ${a}`);
  }
});

const card = (id, form) => {
  const it = ITEMS.find(i => i.id === id);
  return build(it, it.patterns.find(p => p.includes(`[${form}]`)));
};
const verdict = (id, form, t) => mode.check(card(id, form), t).verdict;

test('verbs with two meanings have a different hint for each', () => {
  const seen = new Set();
  for (const it of ITEMS) { const k = it.name + '|' + it.hint; assert.ok(!seen.has(k), k); seen.add(k); }
  assert.equal(card('hold-off-wait', 'd').answer, 'held off');
  assert.equal(card('leave-out', 'n').answer, 'left out');
  assert.equal(verdict('put-off', 'b', 'hold off'), 'wrong');
});

test('marking', () => {
  assert.equal(card('come-up-with', 'd').answer, 'came up with');
  assert.equal(verdict('come-up-with', 'd', 'come up with'), 'almost');   // wrong form
  assert.equal(verdict('put-up-with', 'b', 'putt up with'), 'wrong');     // too short to be sure it is a slip
  assert.equal(verdict('bring-about', 'd', 'brougt about'), 'almost');    // slip
  assert.equal(verdict('bring-about', 'd', 'bruoght about'), 'almost');   // swapped letters
  assert.equal(verdict('make-up-friends', 'b', 'take up'), 'wrong');      // a different real verb
  assert.equal(verdict('put-off', 'b', 'put of'), 'wrong');               // the particle is the point
  assert.equal(verdict('put-off', 'b', 'call off'), 'wrong');
  assert.match(mode.check(card('put-off', 'b'), 'call off').note, /cancel/);
  assert.equal(verdict('work-out-solve', 'b', 'figure out'), 'right');
  assert.equal(verdict('get-on-with', 'n', 'gotten on with'), 'right');
  assert.equal(verdict('put-off', 'b', ''), 'wrong');
});

test("the phrase from the brief can be generated", () => {
  const it = ITEMS.find(i => i.id === 'come-up-with');
  assert.ok(expand(it.patterns[0]).includes('Can you [b] a better excuse than that?'));
  assert.equal(it.hint, 'Think of, invent or produce');
});

test('missed verbs come back after three cards, and weak ones come up more', () => {
  const items = mode.items(0), deck = new Blimey.Deck(items, {});
  deck.record('put-off', 'wrong', 1);
  let last = 'put-off'; const seen = [];
  for (let i = 0; i < 4; i++) { last = deck.next(mode, last).item; seen.push(last); }
  assert.equal(seen.indexOf('put-off'), 3);

  const boxes = {}; items.forEach(i => { boxes[i.id] = [4, 1]; }); boxes['put-off'] = [0, 1];
  const d2 = new Blimey.Deck(items, boxes); let n = 0;
  for (let i = 0; i < 4000; i++) if (d2.pick(null).id === 'put-off') n++;
  assert.ok(n > 4000 / items.length * 6, `came up ${n} times`);
});

const play = (deck, cards, verdict) => {
  const shown = []; let last = null;
  for (let i = 0; i < cards; i++) { last = deck.next(mode, last).item; shown.push(last); deck.record(last, verdict(last, i), i + 1); }
  return shown;
};

test('every verb is shown once before any repeats, except the missed ones', () => {
  const items = mode.items(0), N = items.length;
  for (let run = 0; run < 30; run++) {
    assert.equal(new Set(play(new Blimey.Deck(items, {}), N, () => 'right')).size, N);
    const missed = new Set();
    const shown = play(new Blimey.Deck(items, {}), N + 20, (id, i) => (i < 100 && i % 5 === 0 && !missed.has(id) ? (missed.add(id), 'wrong') : 'right'));
    const first = shown.slice(0, N + missed.size);
    assert.equal(new Set(first).size, N);
    first.forEach((id, i) => { if (first.indexOf(id) < i) assert.ok(missed.has(id), id); });
  }
  const a = play(new Blimey.Deck(items, {}), N, () => 'right').join(), b = play(new Blimey.Deck(items, {}), N, () => 'right').join();
  assert.notEqual(a, b);
});

test('unseen verbs carry over to the next session, with weak ones slipped in', () => {
  const items = mode.items(0), boxes = {};
  const day1 = play(new Blimey.Deck(items, boxes), 30, () => 'right');
  boxes[day1[0]] = [0, 99]; boxes[day1[1]] = [1, 99];
  const day2 = play(new Blimey.Deck(items, boxes), 20, () => 'right');
  assert.equal(day2.indexOf(day1[0]), 4);
  assert.equal(day2.indexOf(day1[1]), 8);
  assert.equal(day2.filter(id => day1.includes(id)).length, 2);
});

test('scores and ranks', () => {
  assert.equal(Blimey.score({ c: 3, d: 5000 }), 3);
  assert.equal(Blimey.score({ c: 12, d: 120000 }), 6);
  assert.equal(Blimey.RANKS[Blimey.rankOf(mode, 6)], 'Baron');
  assert.equal(Blimey.RANKS[Blimey.rankOf(mode, 99)], 'Sovereign');
});

test('two copies of the progress merge without losing anything', () => {
  const s = t => ({ t, c: 1, w: 0, d: 1000 });
  const a = { sessions: [s(10), s(30)], boxes: { x: [1, 30], y: [3, 10] }, cleared: 0 };
  const b = { sessions: [s(20), s(30)], boxes: { x: [4, 20], z: [0, 20] }, cleared: 0 };
  const m = Blimey.merge(a, b);
  assert.deepEqual(m.sessions.map(x => x.t), [10, 20, 30]);
  assert.deepEqual(m.boxes, { x: [1, 30], y: [3, 10], z: [0, 20] });
  assert.ok(Blimey.same(m, Blimey.merge(b, a)));
  const wiped = Blimey.merge(m, { sessions: [], boxes: {}, cleared: 25 });
  assert.deepEqual(wiped.sessions.map(x => x.t), [30]);
  assert.deepEqual(wiped.boxes, { x: [1, 30] });
});
