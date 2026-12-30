/*
 * Saves progress. Always on this device; when the page runs on claude.ai it is
 * also kept privately in the viewer's own account, so it follows them around.
 */
var Progress = (function (Blimey) {
  'use strict';
  var KEY = 'blimey:v1:', data = {}, remote = {}, listeners = [];

  function read(key) { try { return JSON.parse(localStorage.getItem(KEY + key)); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem(KEY + key, JSON.stringify(value)); } catch (e) { /* no storage here */ } }

  function get(mode) { return data[mode] || (data[mode] = Blimey.clean(read(mode))); }
  function put(mode, value) { data[mode] = value; write(mode, value); push(mode); }

  function addSession(mode, s) { var p = get(mode); put(mode, Blimey.merge(p, { sessions: [s], boxes: {}, cleared: 0 })); }
  function saveBoxes(mode) { put(mode, get(mode)); }
  function clear(mode) { put(mode, { sessions: [], boxes: {}, cleared: Date.now() }); }

  /* One write at a time per mode, a moment after the last change. */
  function push(mode) {
    var r = remote[mode];
    if (!r || !r.ready) return;
    r.dirty = true;
    clearTimeout(r.timer);
    r.timer = setTimeout(function () { flush(mode); }, 700);
  }
  function flush(mode) {
    var r = remote[mode];
    if (r.busy || !r.dirty) return;
    r.dirty = false; r.busy = true;
    r.doc.set(JSON.parse(JSON.stringify(get(mode)))).then(function () { r.busy = false; if (r.dirty) push(mode); },
      function (e) { r.busy = false; if (e && e.code === 'unavailable' && !r.retried) { r.retried = true; push(mode); } });
  }
  function connect() {
    if (!window.claude || !window.claude.use) return;
    Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (c) {
      if (!c[0] || !c[1]) return;
      return c[1].id().then(function (id) {
        if (!id) return;
        Blimey.modes.forEach(function (m) {
          var r = remote[m.id] = { doc: c[0].doc('data/users/' + id + '/' + m.id), ready: false };
          r.doc.onSnapshot(function (snap) {
            var theirs = Blimey.clean(snap.exists ? snap.data() : null), mine = get(m.id), both = Blimey.merge(mine, theirs);
            if (!Blimey.same(both, mine)) {
              // Keep the same objects: a session in play holds on to them.
              Object.keys(mine.boxes).forEach(function (k) { delete mine.boxes[k]; });
              Object.assign(mine.boxes, both.boxes);
              mine.sessions = both.sessions; mine.cleared = both.cleared;
              write(m.id, mine);
              listeners.forEach(function (f) { f(m.id); });
            }
            if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) {
              r.ready = true;
              if (!Blimey.same(both, theirs)) push(m.id);
            }
          }, function () { r.ready = false; });
        });
      });
    }).catch(function () { /* stays on this device */ });
  }
  return { get: get, addSession: addSession, saveBoxes: saveBoxes, clear: clear, connect: connect,
    setting: function (k, v) { if (v === undefined) return read('set:' + k); write('set:' + k, v); },
    onChange: function (f) { listeners.push(f); } };
})(Blimey);
