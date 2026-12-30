/* Phrasal verbs: builds the phrases and marks the answers. */
var Phrasal = (function (Blimey, BANK, NAMES) {
  'use strict';

  /* ── Verb forms ── base: [-s, past, past participle, -ing] */
  var IRREGULAR = {
    be: ['is', 'was', 'been', 'being'], blow: ['blows', 'blew', 'blown', 'blowing'], break: ['breaks', 'broke', 'broken', 'breaking'],
    bring: ['brings', 'brought', 'brought', 'bringing'], catch: ['catches', 'caught', 'caught', 'catching'],
    come: ['comes', 'came', 'come', 'coming'], cut: ['cuts', 'cut', 'cut', 'cutting'], die: ['dies', 'died', 'died', 'dying'],
    dream: ['dreams', 'dreamed|dreamt', 'dreamed|dreamt', 'dreaming'], fall: ['falls', 'fell', 'fallen', 'falling'],
    fight: ['fights', 'fought', 'fought', 'fighting'], find: ['finds', 'found', 'found', 'finding'],
    get: ['gets', 'got', 'got|gotten', 'getting'], give: ['gives', 'gave', 'given', 'giving'], go: ['goes', 'went', 'gone', 'going'],
    grow: ['grows', 'grew', 'grown', 'growing'], hang: ['hangs', 'hung', 'hung', 'hanging'], have: ['has', 'had', 'had', 'having'], hold: ['holds', 'held', 'held', 'holding'], keep: ['keeps', 'kept', 'kept', 'keeping'],
    leave: ['leaves', 'left', 'left', 'leaving'],
    let: ['lets', 'let', 'let', 'letting'], make: ['makes', 'made', 'made', 'making'], pay: ['pays', 'paid', 'paid', 'paying'],
    put: ['puts', 'put', 'put', 'putting'], ring: ['rings', 'rang', 'rung', 'ringing'], run: ['runs', 'ran', 'run', 'running'],
    set: ['sets', 'set', 'set', 'setting'], show: ['shows', 'showed', 'shown|showed', 'showing'], shut: ['shuts', 'shut', 'shut', 'shutting'],
    sit: ['sits', 'sat', 'sat', 'sitting'], split: ['splits', 'split', 'split', 'splitting'], stand: ['stands', 'stood', 'stood', 'standing'],
    stick: ['sticks', 'stuck', 'stuck', 'sticking'], take: ['takes', 'took', 'taken', 'taking'], tell: ['tells', 'told', 'told', 'telling'],
    think: ['thinks', 'thought', 'thought', 'thinking'], throw: ['throws', 'threw', 'thrown', 'throwing'],
    wake: ['wakes', 'woke', 'woken', 'waking'], wear: ['wears', 'wore', 'worn', 'wearing'], wind: ['winds', 'wound', 'wound', 'winding']
  };
  var DOUBLES = ['chat', 'crop', 'drag', 'drop', 'nod', 'shrug', 'step', 'stop', 'wrap'];
  var FORMS = ['b', 's', 'd', 'n', 'g'];

  function conjugate(v) {
    if (IRREGULAR[v]) return [v].concat(IRREGULAR[v]);
    if (DOUBLES.indexOf(v) >= 0) { var x = v + v.slice(-1); return [v, v + 's', x + 'ed', x + 'ed', x + 'ing']; }
    if (/[^aeiou]y$/.test(v)) { var y = v.slice(0, -1); return [v, y + 'ies', y + 'ied', y + 'ied', v + 'ing']; }
    if (/e$/.test(v)) return [v, v + 's', v + 'd', v + 'd', v.slice(0, -1) + 'ing'];
    return [v, v + (/(s|sh|ch|x|z)$/.test(v) ? 'es' : 's'), v + 'ed', v + 'ed', v + 'ing'];
  }
  /* "come up with", "d" → ["came up with"] */
  function inflect(phrasal, form) {
    var words = phrasal.split(' '), rest = words.slice(1).join(' ');
    return conjugate(words[0])[FORMS.indexOf(form)].split('|').map(function (v) { return v + ' ' + rest; });
  }
  function everyForm(phrasal) {
    return FORMS.reduce(function (all, f) { return all.concat(inflect(phrasal, f)); }, []);
  }

  /* ── Items ── */
  var ITEMS = BANK.map(function (r) {
    return { id: r[0], level: r[1], name: r[2], hint: r[3], also: r[4], patterns: r[5] };
  });

  /* ── Phrase generator ── */
  function options(slot) { return slot === '@n' ? NAMES : slot.split('|'); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function split(pattern) {
    var m = /^(.*)\[([bsdng])\](.*)$/.exec(pattern);
    return { before: m[1], form: m[2], after: m[3] };
  }
  function fill(text) { return text.replace(/\{([^}]+)\}/g, function (_, slot) { return pick(options(slot)); }); }
  function build(item, pattern) {
    var p = split(pattern);
    return {
      item: item.id, before: fill(p.before), after: fill(p.after), form: p.form,
      answer: inflect(item.name, p.form)[0], base: item.name, hint: item.hint
    };
  }
  function card(item) { return build(item, pick(item.patterns)); }
  /* How many different phrases the bank can make. */
  function count(items) {
    return items.reduce(function (sum, it) {
      return sum + it.patterns.reduce(function (n, p) {
        return n + (p.match(/\{([^}]+)\}/g) || []).reduce(function (k, s) { return k * options(s.slice(1, -1)).length; }, 1);
      }, 0);
    }, 0);
  }

  /* ── Marking ── */
  function tidy(s) {
    return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' -]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* One letter added, missing, changed, or two swapped. */
  function oneSlip(a, b) {
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0;
    while (i < a.length && a[i] === b[i]) i++;
    while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    var x = a.slice(i, a.length - j), y = b.slice(i, b.length - j);
    return (x.length <= 1 && y.length <= 1) || (x.length === 2 && x === y[1] + y[0]);
  }
  /* Real words must not pass as typos of each other ("take up" is not a slip for "make up"). */
  var REAL = {};
  ('ask bake bang book burn call cook cost cold fake fill fold found full game gave hand hold hook land lend lift live lock lose love mail move park pass ' +
   'pick play pull push rake read ride rise roll sale sell send sent ship shop sink slow some sort stay step stop talk tall till tour town tube ' +
   'turn wait walk wall want warn wash wave went wish word work worn bowl blew flow glow grew drew draw crew threw through though').split(' ')
    .forEach(function (w) { REAL[w] = 1; });
  ITEMS.forEach(function (it) {
    [it.name].concat(it.also).forEach(function (p) {
      conjugate(p.split(' ')[0]).join('|').split('|').forEach(function (w) { REAL[w] = 1; });
    });
  });
  function typo(typed, target) {
    var a = typed.split(' '), b = target.split(' ');
    return a.length === b.length && a.slice(1).join() === b.slice(1).join() &&
      b[0].length >= 4 && !REAL[a[0]] && oneSlip(a[0], b[0]);
  }
  var byForm = {};
  ITEMS.forEach(function (it) {
    everyForm(it.name).forEach(function (f) { (byForm[f] = byForm[f] || []).push(it); });
  });
  function find(id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; }

  function check(c, input) {
    var typed = tidy(input), item = find(c.item);
    var right = inflect(item.name, c.form);
    if (right.indexOf(typed) >= 0) return { verdict: 'right' };
    for (var i = 0; i < item.also.length; i++) {
      if (inflect(item.also[i], c.form).indexOf(typed) >= 0) {
        return { verdict: 'right', note: 'That works too. This card was looking for “' + c.answer + '”.' };
      }
    }
    if (right.some(function (r) { return typo(typed, r); })) return { verdict: 'almost', note: 'Just check the spelling.' };
    var family = [item.name].concat(item.also);
    if (family.some(function (p) { return everyForm(p).indexOf(typed) >= 0; })) {
      return { verdict: 'almost', note: 'Right verb, but this phrase needs a different form.' };
    }
    var other = (byForm[typed] || []).filter(function (o) { return o.id !== item.id; })[0];
    if (other) return { verdict: 'wrong', note: '“' + other.name + '” means: ' + other.hint.charAt(0).toLowerCase() + other.hint.slice(1) + '.' };
    if (typed.split(' ')[0] && conjugate(item.name.split(' ')[0]).join('|').split('|').indexOf(typed.split(' ')[0]) >= 0) {
      return { verdict: 'wrong', note: 'Right verb, wrong ending: the small words change the meaning.' };
    }
    return { verdict: 'wrong' };
  }

  var mode = {
    id: 'phrasal', title: 'Phrasal verbs',
    about: 'Read the phrase, use the hint, and type the missing phrasal verb.',
    levels: [{ id: 0, name: 'All' }, { id: 1, name: 'Everyday' }, { id: 2, name: 'Confident' }, { id: 3, name: 'Fluent' }],
    ranks: [0, 2, 4, 6, 8, 10],
    items: function (level) { return ITEMS.filter(function (i) { return !level || i.level === level; }); },
    card: card, check: check, count: count
  };
  Blimey.register(mode);

  return { mode: mode, ITEMS: ITEMS, build: build, split: split, inflect: inflect, conjugate: conjugate, options: options, tidy: tidy };
})(typeof require === 'function' ? require('./core.js') : Blimey,
   typeof require === 'function' ? require('./phrasal-data.js').PHRASAL_BANK : PHRASAL_BANK,
   typeof require === 'function' ? require('./phrasal-data.js').PHRASAL_NAMES : PHRASAL_NAMES);
if (typeof module !== 'undefined') module.exports = Phrasal;
