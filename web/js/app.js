/* The screens: home, practice, result. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, app = $('app');
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var one = function (v) { return (Math.round(v * 10) / 10).toFixed(1); };
  var clock = function (ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  var TICK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.500l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CROSS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/></svg>';

  var modes = Blimey.modes;
  var mode = modes.filter(function (m) { return m.id === Progress.setting('mode'); })[0] || modes[0];
  var S = { view: 'home', play: null, result: null, list: null };   // plain data, so an update can restore it
  var deck = null, since = 0, shownAt = 0;

  function level() { var l = Progress.setting('level:' + mode.id); return mode.levels.some(function (x) { return x.id === l; }) ? l : 0; }
  function rankName(i) { return Blimey.RANKS[i]; }
  function show(html, cls) { document.body.className = cls || ''; app.innerHTML = html; }

  /* ───────── Home ───────── */
  function home() {
    S.view = 'home'; S.play = S.result = S.list = null; deck = null;
    var p = Progress.get(mode.id), all = mode.items(0), now = mode.items(level());
    var best = p.sessions.reduce(function (b, s) { return Math.max(b, Blimey.score(s)); }, -1);
    var rank = best < 0 ? 0 : Blimey.rankOf(mode, best);
    var weak = all.filter(function (i) { return p.boxes[i.id] && p.boxes[i.id][0] <= 1; })
      .sort(function (a, b) { return p.boxes[a.id][0] - p.boxes[b.id][0] || p.boxes[b.id][1] - p.boxes[a.id][1]; });
    var known = all.filter(function (i) { return Blimey.boxOf(p.boxes, i.id) >= Blimey.MAX; }).length;

    show(
      '<header class="hero"><div class="wrap"><div><h1>Blimey</h1>' +
      (best < 0 ? '<b>English, one card at a time</b><p>Finish a session to earn your first stamp.</p>'
        : '<b>' + rankName(rank) + '</b><p>Best: ' + one(best) + ' correct a minute<br>' + p.sessions.length + (p.sessions.length === 1 ? ' session' : ' sessions') + '</p>') +
      '</div><div class="post">' + Stamps.stamp(rank, rankName(rank)) + (best < 0 ? '' : Stamps.waves()) + '</div></div></header>' +
      '<div class="wrap home"><section class="train">' +
      (modes.length > 1 ? '<div class="modes">' + modes.map(function (m) { return '<button data-mode="' + m.id + '" aria-pressed="' + (m === mode) + '">' + m.title + '</button>'; }).join('') + '</div>' : '') +
      '<h2>' + mode.title + '</h2><p>' + mode.about + '</p>' +
      (mode.levels.length ? '<div class="levels" role="group" aria-label="Level">' + mode.levels.map(function (l) {
        return '<button data-level="' + l.id + '" aria-pressed="' + (l.id === level()) + '">' + l.name + '</button>'; }).join('') + '</div>' : '') +
      '<p class="soft small">' + names(now) + ' verbs, ' + mode.count(now).toLocaleString('en-GB') + ' different phrases</p>' +
      '<button class="main big" id="start">Start</button><button class="plain big" id="browse">Browse the list</button></section>' +

      '<section class="review"><h2>To review</h2>' +
      (weak.length ? '<p class="soft">These come up more often until you get them right.</p><ul class="verbs">' + weak.slice(0, 6).map(verb).join('') + '</ul>' +
        (weak.length > 6 ? '<p class="soft small">And ' + (weak.length - 6) + ' more.</p>' : '')
        : '<p class="soft">' + (p.sessions.length ? 'Nothing right now. Nicely done.' : 'Verbs you miss will be listed here.') + '</p>') +
      '<div class="meter"><i style="width:' + (known / all.length * 100) + '%"></i></div><p class="soft small">' + known + ' of ' + all.length + ' cards mastered</p></section>' +

      '<section class="progress"><h2>History</h2>' +
      (p.sessions.length ? '<svg id="chart" role="img" aria-label="Correct answers a minute in your latest sessions"></svg><p class="soft small">Correct answers a minute, ' +
        (p.sessions.length > 1 ? 'last ' + Math.min(30, p.sessions.length) + ' sessions' : 'first session') + '</p><ul class="sessions">' +
        p.sessions.slice(-6).reverse().map(session).join('') + '</ul><button class="link" id="clear">Clear history</button>'
        : '<p class="none">Your scores will be charted here after your first session.</p>') +
      '</section></div>');
    if (p.sessions.length) chart();
  }
  function verb(i) { return '<li><b>' + i.name + '</b><span class="hint">' + i.hint + '</span></li>'; }
  function session(s) {
    var r = Blimey.rankOf(mode, Blimey.score(s)), d = new Date(s.t);
    return '<li>' + Stamps.stamp(r, rankName(r)) + '<div><b>' + rankName(r) + '</b><br><span class="soft small">' +
      d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) +
      '</span></div><div><b>' + one(Blimey.score(s)) + '</b> a minute<br><span class="soft small">' + s.c + ' right, ' + s.w + ' wrong</span></div></li>';
  }
  function chart() {
    var svg = $('chart');
    if (!svg) return;
    var W = svg.clientWidth, H = 230, L = 76, R = 10, T = 12, B = 14, pts = Progress.get(mode.id).sessions.slice(-30).map(Blimey.score);
    var top = Math.max(mode.ranks[2], Math.max.apply(0, pts)) * 1.12;
    var x = function (i) { return pts.length === 1 ? L + (W - L - R) / 2 : L + 6 + (W - L - R - 12) * i / (pts.length - 1); };
    var y = function (v) { return T + (H - T - B) * (1 - v / top); };
    var h = mode.ranks.map(function (v, i) {
      return v > top ? '' : '<path d="M' + L + ' ' + y(v) + 'H' + W + '" stroke="var(--line)" stroke-width="1.500"/><text x="0" y="' + (y(v) + 5) + '">' + rankName(i) + '</text>'; }).join('');
    var line = pts.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join('');
    if (pts.length > 1) h += '<path d="' + line + '" fill="none" stroke="var(--redtext)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
    h += pts.map(function (v, i) { var last = i === pts.length - 1; return last || pts.length < 13 ? '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="' + (last ? 7 : 4) + '" fill="var(--redtext)" stroke="var(--bg)" stroke-width="' + (last ? 2 : 0) + '"/>' : ''; }).join('');
    svg.innerHTML = h;
  }

  /* Some verbs have two cards, one for each meaning. */
  function names(items) {
    var seen = {};
    items.forEach(function (i) { seen[i.name] = 1; });
    return Object.keys(seen).length;
  }

  /* ───────── The whole list ───────── */
  function list() {
    S.view = 'list';
    S.list = S.list || { mode: mode.id, q: '', level: 0 };
    show('<header class="hero listhead"><div class="wrap"><button id="home">Back</button><h1>' + mode.title + '</h1></div></header>' +
      '<div class="find"><div class="wrap"><input id="find" type="search" placeholder="Search verbs or meanings" aria-label="Search verbs or meanings" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search">' +
      '<div class="levels" role="group" aria-label="Level">' + mode.levels.map(function (l) { return '<button data-show="' + l.id + '">' + l.name + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="wrap"><p class="soft small" id="found" role="status"></p><ul class="all" id="all"></ul></div>');
    $('find').value = S.list.q;
    rows();
  }
  function rows() {
    var q = S.list.q.trim().toLowerCase(), boxes = Progress.get(mode.id).boxes;
    var hits = mode.items(S.list.level).filter(function (i) {
      return !q || [i.name, i.hint].concat(i.also || []).join('|').toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) {   // verbs that match come before meanings that match
      var x = a.name.indexOf(q) >= 0, y = b.name.indexOf(q) >= 0;
      return y - x || a.name.localeCompare(b.name) || a.level - b.level;
    });
    app.querySelectorAll('[data-show]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.show === S.list.level); });
    $('found').textContent = !hits.length ? 'Nothing matches “' + S.list.q.trim() + '”' + (S.list.level ? ' at this level.' : '.')
      : hits.length + (hits.length === 1 ? ' card' : ' cards') + '. Tap one for an example.';
    $('all').innerHTML = hits.map(function (i) {
      var b = boxes[i.id], st = !b ? ['New', ''] : b[0] <= 1 ? ['To review', 'weak'] : b[0] >= Blimey.MAX ? ['Mastered', 'known'] : ['Learning', ''];
      return '<li><details data-id="' + i.id + '"><summary><b>' + i.name + '</b><span class="tag ' + st[1] + '">' + st[0] + '</span><span class="hint">' + i.hint + '</span></summary></details></li>';
    }).join('');
  }
  /* A fresh example each time a verb is opened. */
  function example(d) {
    var i = mode.items(0).filter(function (x) { return x.id === d.dataset.id; })[0], c = mode.card(i), old = d.querySelector('div');
    if (old) old.remove();
    d.insertAdjacentHTML('beforeend', '<div><p>' + c.before + '<strong>' + c.answer + '</strong>' + c.after + '</p>' +
      (i.also && i.also.length ? '<p class="soft small">Also accepted: ' + i.also.join(', ') + '</p>' : '') + '</div>');
  }

  /* ───────── Practice ───────── */
  function start() {
    var p = Progress.get(mode.id);
    deck = new Blimey.Deck(mode.items(level()), p.boxes);
    S.view = 'play'; S.result = null;
    S.play = { mode: mode.id, level: level(), card: null, typed: '', fb: null, right: 0, wrong: 0, ms: 0, missed: [] };
    next();
  }
  function next() {
    var P = S.play;
    P.card = deck.next(mode, P.card && P.card.item);
    P.typed = ''; P.fb = null;
    since = Date.now();
    play();
    $('answer').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  /* The clock only runs while you are working out an answer. */
  function pause() { if (since) { S.play.ms += Date.now() - since; since = 0; } }
  function spent() { return S.play.ms + (since ? Date.now() - since : 0); }

  function play() {
    var P = S.play, c = P.card, f = P.fb, tail = /^\S*/.exec(c.after)[0], rest = c.after.slice(tail.length);
    var gap = f ? '<strong class="' + f.verdict + '">' + c.answer + '</strong>' + tail
      : '<span class="gap"><input id="answer" aria-label="The missing phrasal verb" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" maxlength="40">' + tail + '</span>';
    show('<div class="playing"><div class="bar"><button id="stop">Stop</button><output id="time" aria-label="Time">' + clock(spent()) + '</output><div class="tally"><span aria-label="' + P.right + ' right">' +
      TICK + P.right + '</span><span aria-label="' + P.wrong + ' wrong">' + CROSS + P.wrong + '</span></div></div>' +
      '<div class="card"' + (f ? ' style="animation:none"' : '') + '><div class="paper"><p class="phrase">' + c.before + gap + rest + '</p><p class="hint">' + c.hint + '</p>' + (f ? feedback(c, f) : '') + '</div></div>' +
      '<div class="acts">' + (f ? '<button id="next">Next</button>' : '<button class="ghost" id="reveal">Reveal</button><button id="check" disabled>Check</button>') + '</div></div>', 'play');
    if (!f) { $('answer').value = P.typed; typed(); }
  }
  function feedback(c, f) {
    var t = f.revealed ? ['Here it is', 'OPENED', 'BY REQUEST'] : f.verdict === 'right' ? ['Correct', 'FIRST', 'CLASS']
      : f.verdict === 'almost' ? ['Almost, so it counts', 'NEARLY', 'THERE'] : ['Not this time', 'RETURN', 'TO SENDER'];
    return '<div class="fb ' + f.verdict + '"><div role="status"><h2>' + t[0] + '</h2>' +
      (f.wrote ? '<p>You wrote “' + esc(f.wrote) + '”.</p>' : '') + (f.note ? '<p>' + f.note + '</p>' : '') +
      (c.answer !== c.base ? '<p class="soft">From “' + c.base + '”.</p>' : '') + '</div><div class="mark">' + Stamps.mark(t[1], t[2]) + '</div></div>' +
      '<p class="more"><span>Another one:</span> ' + f.more.before + '<b>' + f.more.answer + '</b>' + f.more.after + '</p>';
  }
  function typed() {
    var a = $('answer');
    S.play.typed = a.value;
    a.style.width = Math.max(7, Math.min(a.value.length + 2, 24)) + 'ch';
    $('check').disabled = !a.value.trim();
  }
  function submit(reveal) {
    var P = S.play, c = P.card;
    if (P.fb || (!reveal && !P.typed.trim())) return;
    pause();
    var r = reveal ? { verdict: 'wrong' } : mode.check(c, P.typed);
    if (r.verdict === 'wrong') { P.wrong++; if (P.missed.indexOf(c.item) < 0) P.missed.push(c.item); } else P.right++;
    deck.record(c.item, r.verdict, Date.now());
    Progress.saveBoxes(mode.id);
    var item = mode.items(0).filter(function (i) { return i.id === c.item; })[0], more = c;
    for (var k = 0; k < 20 && (more.before === c.before || more.after === c.after); k++) more = mode.card(item);
    P.fb = { verdict: r.verdict, note: r.note || '', revealed: !!reveal, more: more,
      wrote: reveal || r.verdict === 'right' ? '' : P.typed.trim() };
    play();
    shownAt = Date.now();
    $('next').focus({ preventScroll: true });
  }
  function stop() {
    var P = S.play;
    pause();
    if (!(P.right + P.wrong)) return home();
    var s = { t: Date.now(), c: P.right, w: P.wrong, d: P.ms };
    var before = Progress.get(mode.id).sessions.reduce(function (b, x) { return Math.max(b, Blimey.score(x)); }, 0);
    Progress.addSession(mode.id, s);
    S.view = 'result'; S.play = null;
    S.result = { mode: mode.id, s: s, best: s.c > 0 && Blimey.score(s) > before, missed: P.missed };
    result();
    window.scrollTo(0, 0);
  }

  /* ───────── Result ───────── */
  function result() {
    var s = S.result.s, v = Blimey.score(s), r = Blimey.rankOf(mode, v), up = mode.ranks[r + 1];
    var missed = mode.items(0).filter(function (i) { return S.result.missed.indexOf(i.id) >= 0; });
    show('<header class="hero done"><div class="wrap"><div class="post">' + Stamps.stamp(r, rankName(r)) + Stamps.waves() + '</div><h1>' + rankName(r) + '</h1>' +
      (S.result.best ? '<b>New personal best</b>' : '') +
      '<p>' + (up === undefined ? 'The highest rank there is.' : one(Math.max(.1, up - v)) + ' more a minute to reach ' + rankName(r + 1)) + '</p></div></header>' +
      '<div class="after"><dl><div><dt>Correct a minute</dt><dd>' + one(v) + '</dd></div><div><dt>Accuracy</dt><dd>' + Math.round(s.c / (s.c + s.w) * 100) + '%</dd></div>' +
      '<div><dt>Right and wrong</dt><dd>' + s.c + ' / ' + s.w + '</dd></div><div><dt>Answering time</dt><dd>' + clock(s.d) + '</dd></div></dl>' +
      '<div class="acts"><button class="plain" id="home">Home</button><button class="main" id="start">Go again</button></div>' +
      (missed.length ? '<section><h2>Missed this time</h2><ul class="verbs">' + missed.map(verb).join('') + '</ul></section>' : '') + '</div>');
  }

  /* ───────── Events ───────── */
  app.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.level) { Progress.setting('level:' + mode.id, +b.dataset.level); var y = scrollY; home(); scrollTo(0, y); app.querySelector('[aria-pressed=true][data-level]').focus({ preventScroll: true }); }
    else if (b.dataset.mode) { mode = modes.filter(function (m) { return m.id === b.dataset.mode; })[0]; Progress.setting('mode', mode.id); home(); }
    else if (b.dataset.show) { S.list.level = +b.dataset.show; rows(); }
    else if (b.id === 'browse') { list(); scrollTo(0, 0); }
    else if (b.id === 'start') start();
    else if (b.id === 'check') submit(false);
    else if (b.id === 'reveal') submit(true);
    else if (b.id === 'next') { if (Date.now() - shownAt > 250) next(); }   // ignore a double tap
    else if (b.id === 'stop') stop();
    else if (b.id === 'home') { home(); scrollTo(0, 0); }
    else if (b.id === 'clear') { $('wipe-mode').textContent = mode.title.toLowerCase(); $('wipe').showModal(); }
  });
  app.addEventListener('input', function (e) { if (e.target.id === 'answer') typed(); else if (e.target.id === 'find') { S.list.q = e.target.value; rows(); } });
  app.addEventListener('toggle', function (e) { if (e.target.open && e.target.dataset.id) example(e.target); }, true);
  app.addEventListener('keydown', function (e) {
    if (e.target.id === 'find' && e.key === 'Enter') e.target.blur();
    if (e.target.id === 'answer' && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (!e.repeat) submit(false); }
  });
  $('wipe-no').onclick = function () { $('wipe').close(); };
  $('wipe-yes').onclick = function () { Progress.clear(mode.id); $('wipe').close(); home(); scrollTo(0, 0); };

  setInterval(function () { if (S.view === 'play' && since && $('time')) $('time').textContent = clock(spent()); }, 250);
  document.addEventListener('visibilitychange', function () {
    if (S.view !== 'play' || S.play.fb) return;
    if (document.hidden) pause(); else if (!since) since = Date.now();
  });
  addEventListener('resize', chart);
  Progress.onChange(function (id) { if (S.view === 'home' && id === mode.id && !$('wipe').open) { var y = scrollY; home(); scrollTo(0, y); } });

  /* Android's back button. Returns false on the home screen, where it leaves the app. */
  window.blimeyBack = function () {
    if ($('wipe').open) $('wipe').close();
    else if (S.view === 'play') stop();
    else if (S.view === 'result' || S.view === 'list') { home(); scrollTo(0, 0); }
    else return false;
    return true;
  };

  /* Start, or carry on where an update interrupted. */
  function boot(saved) {
    var old = saved && saved.S, m = old && modes.filter(function (x) { return x.id === (old.play || old.result || old.list || {}).mode; })[0];
    try {
      if (!m) throw 0;
      mode = m; S = old;
      if (S.view === 'play') {
        deck = new Blimey.Deck(mode.items(S.play.level), Progress.get(mode.id).boxes, saved.deck);
        since = S.play.fb ? 0 : Date.now();
        play();
      } else if (S.view === 'list') list();
      else result();
    } catch (e) { home(); }
    Progress.connect();
  }
  var hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(function () {
    var c = JSON.parse(JSON.stringify(S));
    if (c.play) c.play.ms = spent();
    return { S: c, deck: deck && { retry: deck.retry, recent: deck.recent } };
  });
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
})();
