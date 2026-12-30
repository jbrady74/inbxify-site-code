// quill-sales-v1.0.2.js
// ============================================================
// INBXIFY — Quill · SALES STEPS: where each prospect stands, start to contract signing
//
// v1.0.2 (30 Dec 2026, Quill Reorganization S1): state(P) gives one publisher's next step and whether the contract is signed, for the
//   publishers list and the Onboarding tab. Read from the same record as this screen. Nothing else changes.
// v1.0.1 (24 Dec 2026): SALES STEP NOTES ON THE NOTES TAB TOO. Jeff, 24 Dec (voice): the Notes tab serves other purposes and stays;
//   a sales step note is repeated there, marked as part of Sales steps. QuillSales.html(P, 'notes') shows every note, and
//   every done step he wrote a detail on, by date, each with a Sales steps tag. The same record in both places, never a copy:
//   editing or deleting it in one changes the other.
// v1.0.0 (24 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 24 Dec (voice), on the approved picture:
//   · A standard set of steps guides every prospect from start to contract signing. The ten steps and their order are his.
//   · ORDER. What is done reads by the date it was done, even when it happened out of turn. What is not done keeps the
//     standard order. The first one not done is Next, in its own box.
//   · Marking a step done fills in the date (today, unless he changes it) and takes an optional detail.
//   · Notes sit on the same timeline by date; a button shows only the steps or only the notes.
//   · A deck marked as presented on the Decks tab checks off its step here, with its date, who saw it and its version. That
//     is READ from the Decks list, never copied, so the two cannot disagree. A step he marked by hand keeps his own date.
//   · THE LIST OF STEPS is one setting for every prospect: Templates › Sales steps (QuillSales.editor). A step taken off the
//     list stays on the prospects where it was already done, under the name it had.
//   · SAVING. Mark done and Delete save at once. Editing a done step, and a new or changed note, wait for the gold rail.
//   STORAGE (ix-prospect, no change): settings key sales-<prospect id> = { steps: { id: { date, detail, name } }, notes: [{ id,
//     date, text, at }] }; settings key sales-steps = { steps: [{ id, name, deck }] }. The Worker does not know these keys, so
//     deleting a prospect leaves its sales-<id> behind, unread.
//   USED BY quill-prospecting (the tab) and quill-templates (the sub-tab). Needs ix-timeline v1.0.0, ix-save-rail.
//   HARDCODING (provisional): HC-P-QPD1-17 STEPS, the ten starting steps (used until the list is first saved);
//   HC-P-QPD1-18 the words.
// ============================================================
(function () {
  'use strict';
  var QC = window.QUILL_CONFIG || {}, URL0 = String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '');   // HC-P-QPD1-2
  var STEPS = [['contact', 'First contact made'], ['intro-booked', 'Introduction meeting booked'], ['intro', 'Introduction presented', 'introduction'], ['follow-booked', 'Follow-up meeting booked'],   // HC-P-QPD1-17
    ['follow', 'Follow-up presented', 'followup'], ['sample', 'Sample newsletter shown'], ['proposal', 'Proposal presented', 'proposal'], ['terms', 'Price and terms agreed'], ['sent', 'Contract sent'], ['signed', 'Contract signed']]
    .map(function (s) { return { id: s[0], name: s[1], deck: s[2] || '' }; });
  var S = {}, list = null, listAt = '';   // S: prospect id -> { P, base, work, at, decks, open, doing, filter, busy, msg, bad, sure }

  // ── the Worker ───────────────────────────────────────────
  function setting(k, v) {
    var t = window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null;
    return Promise.resolve(t).catch(function () { return null; }).then(function (tok) {
      if (!tok) throw new Error('Not logged in: sign in to Quill again.');
      var h = { Authorization: 'Bearer ' + tok }; if (v !== undefined) h['Content-Type'] = 'application/json';
      return fetch(URL0 + '/vl/settings/' + k, { method: v === undefined ? 'GET' : 'POST', headers: h, cache: 'no-store', body: v === undefined ? undefined : JSON.stringify({ value: v }) });
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!j || !r.ok || j.ok === false) throw new Error((j && j.error) || ('ix-prospect answered HTTP ' + r.status)); return j; }); })
      .catch(function (e) { if (e && e.name === 'TypeError') throw new Error('ix-prospect could not be reached.'); throw e; });
  }
  function write(key, at, change) {              // change the newest copy, save it, read it back
    return setting(key).then(function (now) {
      if ((now.updatedAt || '') !== at) throw new Error('Another window saved this after the page was read. Reload the page to see it.');
      var v = change(now.value); return setting(key, v).then(function () { return setting(key); }).then(function (back) {
        if (JSON.stringify(back.value) !== JSON.stringify(v)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.'); return back; });
    });
  }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function msg(e) { return (e && e.message) || String(e); }
  function today() { var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function okDate(d) { return /^20\d\d-\d\d-\d\d$/.test(d || ''); }
  function takeList(j) { listAt = j.updatedAt || ''; list = j.value && j.value.steps && j.value.steps.length ? j.value.steps : copy(STEPS); }

  // ── one prospect ─────────────────────────────────────────
  function norm(v) { v = copy(v || {}); return { steps: v.steps || {}, notes: v.notes || [] }; }
  function load(P) {
    var s = S[P.id] = { P: P, base: null, work: null, at: '', decks: {}, open: {}, doing: {}, filter: '', busy: '', msg: '', bad: false, sure: '', err: '' }; s.ready = read(s); return s;
  }
  function read(s) {
    return Promise.all([setting('sales-' + s.P.id), setting('decks-' + s.P.id), setting('sales-steps')]).then(function (a) { takeList(a[2]); s.decks = shownDecks(a[1].value); take(s, a[0]); paint(s); }, function (e) { s.err = msg(e); paint(s); });
  }
  function take(s, j) { s.at = j.updatedAt || ''; s.base = norm(j.value); s.work = copy(s.base); }
  function shownDecks(v) {                       // deck key -> the first time that deck was presented
    var o = {}; ((v && v.items) || []).forEach(function (i) { (i.files || []).forEach(function (f, x) {
      if (!f.shown) return; var d = f.on || (x === 0 && i.date) || String(f.at || '').slice(0, 10), to = f.to || (x === 0 ? i.who : '');
      var b = i.base || i.k; if (okDate(d) && (!o[b] || d < o[b].date)) o[b] = { date: d, to: to || '', ver: i.v ? i.v + '.' + (f.m || 0) : '', c: i.v ? (i.v - 1) % 6 + 1 : 0 };
    }); }); return o;
  }
  function doneOf(s, st) { var m = s.base.steps[st.id], d = st.deck && s.decks[st.deck]; return m ? { date: m.date, detail: m.detail, mine: true } : d ? { date: d.date, detail: d.to ? 'Presented to ' + d.to : '', deck: d } : null; }
  function real(n) { return !!n.text.trim(); }
  function dirtyIds(s) {
    if (!s.base) return []; var o = [];
    Object.keys(s.work.steps).forEach(function (k) { var a = s.work.steps[k], b = s.base.steps[k]; if (b && (a.date !== b.date || a.detail !== b.detail)) o.push('s:' + k); });
    s.work.notes.forEach(function (n) { var b = was(s, n.id); if (b ? (n.date !== b.date || n.text !== b.text) : real(n)) o.push('n:' + n.id); }); return o;
  }
  function was(s, id) { return s.base.notes.filter(function (n) { return n.id === id; })[0]; }
  function note(s, id) { return s.work.notes.filter(function (n) { return n.id === id; })[0]; }
  function dirty(pid) { return !!(S[pid] && dirtyIds(S[pid]).length); }
  function problem(s) {
    var bad = ''; dirtyIds(s).forEach(function (k) { var i = k.slice(2), e = k[0] === 's' ? s.work.steps[i] : note(s, i); if (!okDate(e.date)) bad = 'The date outlined in red is missing.'; else if (k[0] === 's' && e.date > today()) bad = 'A done date cannot be in the future.'; else if (k[0] === 'n' && !real(e)) bad = 'An empty note cannot be saved. Delete it instead.'; });
    return bad;
  }
  function run(s, words, change, said) {
    if (s.busy) return; s.busy = words; s.msg = ''; s.bad = false; s.sure = ''; paint(s);
    write('sales-' + s.P.id, s.at, function (v) { v = norm(v); change(v); return v; }).then(function (back) {
      var keep = s.work, b = s.base; take(s, back);                     // what he is still typing elsewhere stays
      Object.keys(keep.steps).forEach(function (k) { if (b.steps[k] && s.work.steps[k] && JSON.stringify(keep.steps[k]) !== JSON.stringify(b.steps[k]) && s.open['s:' + k]) s.work.steps[k] = keep.steps[k]; });
      keep.notes.forEach(function (n) { if (!s.open['n:' + n.id]) return; var w = note(s, n.id); if (w) { w.date = n.date; w.text = n.text; } else if (!b.notes.some(function (x) { return x.id === n.id; })) s.work.notes.push(n); });
      s.msg = said;
    }, function (e) { s.bad = true; s.msg = 'Not saved. ' + msg(e); }).then(function () { s.busy = ''; paint(s); });
  }
  function save(s) {
    var ids = dirtyIds(s), w = copy(s.work), o = s.open; if (!ids.length || problem(s)) return; s.open = {};
    run(s, 'Saving…', function (v) {
      ids.forEach(function (k) { var i = k.slice(2); if (k[0] === 's') { if (v.steps[i]) { v.steps[i].date = w.steps[i].date; v.steps[i].detail = w.steps[i].detail.trim(); } return; }
        var n = w.notes.filter(function (x) { return x.id === i; })[0], h = v.notes.filter(function (x) { return x.id === i; })[0]; n.text = n.text.trim(); if (h) { h.date = n.date; h.text = n.text; } else v.notes.push(n); });
    }, 'Saved.');
    var t = setInterval(function () { if (s.busy) return; clearInterval(t); if (s.bad) { s.open = o; s.work = w; paint(s); } }, 60);
  }

  // ── painting ─────────────────────────────────────────────
  function html(P, view) { var s = S[P.id]; if (!s) s = load(P); s.view = view || ''; s.P = P; if (s.base) { if (s.base && !s.busy && !s.fresh) { s.fresh = 1; again(s); } } return '<div id="qsl" class="qsl' + (s.view ? ' notes' : '') + '" data-qsl-p="' + esc(P.id) + '">' + inner(s) + '</div>'; }
  function again(s) {                            // back on this tab: a deck may have been presented meanwhile
    Promise.all([setting('decks-' + s.P.id), setting('sales-steps')]).then(function (a) { var x = JSON.stringify([s.decks, list]); s.decks = shownDecks(a[0].value); takeList(a[1]); if (JSON.stringify([s.decks, list]) !== x) paint(s); }, function () {}).then(function () { setTimeout(function () { s.fresh = 0; }, 1500); });
  }
  function dot(s) { var t = document.querySelector('[data-ptab="sales"]'); if (t) t.textContent = t.textContent.replace(/ ·$/, '') + (dirty(s.P.id) ? ' ·' : ''); }   // the tab's unsaved dot
  function paint(s) {
    var e = document.getElementById('qsl'); if (!e || e.getAttribute('data-qsl-p') !== s.P.id) return;
    var f = document.activeElement, fid = f && e.contains(f) && f.id, at = fid && f.selectionStart; e.innerHTML = inner(s); grow(e); dot(s);
    if (fid && (f = document.getElementById(fid))) { f.focus(); try { if (at != null) f.setSelectionRange(at, at); } catch (x) {} }
  }
  function grow(e) { e.querySelectorAll('textarea.ixtl-in').forEach(function (t) { t.style.height = 'auto'; t.style.height = Math.max(96, t.scrollHeight + 2) + 'px'; }); }
  function btn(act, id, label, off, cls) { return '<button type="button" class="' + (cls || 'ixtl-a') + '" data-qsl="' + act + '"' + (id ? ' data-id="' + esc(id) + '"' : '') + (off ? ' disabled' : '') + '>' + esc(label) + '</button>'; }
  function box(id, f, type, v, set, bad, label, ph, off) { return '<input class="ixtl-in' + (set ? ' set' : '') + (bad ? ' bad' : '') + (type === 'date' ? ' d' : ' w') + '" id="qsl-' + esc(id.replace(':', '-')) + '-' + f + '" type="' + type + '" data-qsl-in="' + f + '" data-id="' + esc(id) + '"' + (type === 'date' ? (id[0] !== 'n' ? ' max="' + today() + '"' : '') : ' maxlength="160"') + ' aria-label="' + esc(label) + '" placeholder="' + esc(ph || '') + '" value="' + esc(v) + '"' + (off ? ' disabled' : '') + '>'; }
  function entries(s) {
    var N = s.view === 'notes', fil = N ? '' : s.filter, tag = N ? '<span class="qsl-tag">Sales steps</span>' : '', off = !!s.busy, done = [], todo = [], seen = {}, nx = 0;
    list.forEach(function (st, n) { seen[st.id] = 1; var d = doneOf(s, st); (d ? done : todo).push({ st: st, n: n, d: d }); });
    Object.keys(s.base.steps).forEach(function (k, n) { if (!seen[k]) done.push({ st: { id: k, name: s.base.steps[k].name || 'A step no longer on the list' }, n: 1000 + n, d: { date: s.base.steps[k].date, detail: s.base.steps[k].detail, mine: true }, gone: true }); });
    var rows = [];
    if (fil !== 'n') done.forEach(function (x) {
      if (N && !(x.d.mine && (x.d.detail || s.open['s:' + x.st.id]))) return;
      var id = 's:' + x.st.id, w = s.work.steps[x.st.id], b = s.base.steps[x.st.id], o = x.d.mine && s.open[id], sure = s.sure === id;
      rows.push({ sort: [x.d.date, 0, x.n], id: id, kind: 'done', date: x.d.date, title: x.st.name, sub: o || N ? '' : x.d.detail, text: o || !N ? '' : x.d.detail, pill: N ? tag : x.d.deck && x.d.deck.ver ? '<span class="qsl-v qsl-v' + x.d.deck.c + '">V' + esc(x.d.deck.ver) + '</span>' : '',
        set: o && (w.date !== b.date || w.detail !== b.detail),
        form: o ? '<div class="ixtl-do">' + box(id, 'date', 'date', w.date, w.date !== b.date, !okDate(w.date) || w.date > today(), 'Date done: ' + x.st.name, '', off) + box(id, 'detail', 'text', w.detail, w.detail !== b.detail, false, 'Detail: ' + x.st.name, 'Detail (optional)', off) + '</div>' : '',
        acts: sure ? '<span class="qsl-q">Not done?</span>' + btn('undone-yes', id, 'Yes', off) + btn('no', '', 'Cancel', off) : o ? btn('undone', id, 'Not done', off) + btn('close', id, 'Cancel', off) : x.d.mine ? btn('edit', id, 'Edit', off) : '<span class="qsl-q">From Decks</span>' });
    });
    if (fil !== 's') s.work.notes.forEach(function (n, x) {
      var id = 'n:' + n.id, b = was(s, n.id), o = s.open[id];
      rows.push({ sort: [b ? b.date : n.first, 1, b ? x : 9999], id: id, kind: 'note', date: b ? b.date : o ? '' : n.date, title: b ? 'Note' : 'New note', pill: tag, text: o ? '' : n.text, set: o && (!b ? real(n) : n.date !== b.date || n.text !== b.text),
        form: o ? '<div class="ixtl-do">' + box(id, 'date', 'date', n.date, b ? n.date !== b.date : n.date !== n.first, !okDate(n.date), 'Date of the note', '', off) + '</div><div class="ixtl-do"><textarea class="ixtl-in' + ((b ? n.text !== b.text : real(n)) ? ' set' : '') + '" id="qsl-n-' + esc(n.id) + '-text" data-qsl-in="text" data-id="' + esc(id) + '" maxlength="4000" aria-label="Note" placeholder="What happened, what they said, what to do."' + (off ? ' disabled' : '') + '>' + esc(n.text) + '</textarea></div>' : '',
        acts: s.sure === id ? '<span class="qsl-q">Delete it?</span>' + btn('del-yes', id, 'Yes', off) + btn('no', '', 'Cancel', off) : o ? btn('close', id, 'Cancel', off) : btn('edit', id, 'Edit', off) + btn('del', id, 'Delete', off) });
    });
    rows.sort(function (a, b) { for (var i = 0; i < 3; i++) if (a.sort[i] !== b.sort[i]) return a.sort[i] < b.sort[i] ? -1 : 1; return 0; });
    if (!N && fil !== 'n') todo.forEach(function (x) {
      var id = 't:' + x.st.id, next = !nx++, d = s.doing[x.st.id], o = next || d; d = d || { date: today(), detail: '' }; var bad = !okDate(d.date) || d.date > today();
      rows.push({ id: id, kind: next ? 'next' : 'later', mark: String(x.n + 1), tag: next ? 'NEXT STEP' : '', title: x.st.name,
        form: o ? '<div class="ixtl-do">' + box(id, 'date', 'date', d.date, d.date !== today(), bad, 'Date done: ' + x.st.name, '', off) + box(id, 'detail', 'text', d.detail, !!d.detail, false, 'Detail: ' + x.st.name, 'Add a detail (optional)', off) + btn('done', id, 'Mark done', off || bad, 'ixtl-b') + '</div>' : '',
        acts: o ? btn('undo', id, 'Cancel', off, 'ixtl-a' + (next && !s.doing[x.st.id] ? ' qsl-hid' : '')) : btn('doing', id, 'Mark done', off) });
    });
    return { rows: rows, done: done.filter(function (x) { return !x.gone; }).length, next: todo[0] && todo[0].st.name, bars: list.map(function (st) { return doneOf(s, st) ? 'd' : todo[0] && todo[0].st.id === st.id ? 'n' : ''; }) };
  }
  function inner(s) {
    if (s.err) return '<div class="ps-unbuilt"><p><b>The sales steps could not be read.</b> ' + esc(s.err) + '</p><p>' + btn('reload', '', 'Read again', false, 'ixtl-b out') + '</p></div>';
    if (!s.base) return '<div class="qsl-load"><span class="qsl-spin"></span>Reading the sales steps…</div>';
    var x = entries(s), notes = s.base.notes.length, badge = window.IxInfo && window.IxInfo.badge ? window.IxInfo.badge({ file: 'quill-sales-v1.0.2.js', version: '1.0.2', title: 'Quill · Sales steps', blurb: 'The standard steps to a signed contract, and this prospect’s notes, in date order. A deck marked as presented checks off its own step. Change the list of steps on Templates › Sales steps.',
      scenarios: [{ name: 'ix-prospect /vl/settings/sales-…', note: 'done dates and notes' }, { name: 'ix-prospect /vl/settings/sales-steps', note: 'the list of steps' }, { name: 'ix-prospect /vl/settings/decks-…', note: 'which decks were presented (read only)' }], heading: 'Pathways', companions: 'quill-sales-v1.0.1.css · ix-timeline v1.0.0 · ix-save-rail v1.0.3 · no Make scenario' }) : '';
    var pill = function (k, l, n) { return '<button type="button" class="ixtl-pill' + (s.filter === k ? ' on' : '') + '" data-qsl="filter" data-id="' + k + '" aria-pressed="' + (s.filter === k) + '">' + l + ' (' + n + ')</button>'; };
    if (s.view === 'notes') return '<div class="qsl-top"><h3>From Sales steps</h3>' + badge + '<span class="qsl-say' + (s.bad ? ' bad' : '') + '" role="status">' + (s.busy ? '<span class="qsl-spin sm"></span>' + esc(s.busy) : esc(s.msg)) + '</span></div>' +
      (x.rows.length ? window.IxTimeline.html(x.rows) : '<p class="qsl-none">No sales step notes yet. The notes you add on Sales steps show here too.</p>') + '<div id="qsl-rail">' + rail(s) + '</div>';
    return '<div class="qsl-top"><h3>' + (x.next ? 'Next: ' + esc(x.next) : 'All steps done') + '</h3>' + badge + '<span class="sp"></span><span class="qsl-of">' + x.done + ' of ' + list.length + ' steps done</span><span class="qsl-seg" aria-hidden="true">' + x.bars.map(function (c) { return '<i class="' + c + '"></i>'; }).join('') + '</span></div>' +
      '<div class="ixtl-bar">' + pill('', 'Everything', list.length + notes) + pill('s', 'Steps', list.length) + pill('n', 'Notes', notes) + '<span class="qsl-say' + (s.bad ? ' bad' : '') + '" role="status">' + (s.busy ? '<span class="qsl-spin sm"></span>' + esc(s.busy) : esc(s.msg)) + '</span><span class="sp"></span>' + btn('add', '', 'Add a note', !!s.busy, 'ixtl-b out') + '</div>' +
      (x.rows.length ? window.IxTimeline.html(x.rows) : '<p class="qsl-none">No notes yet.</p>') + '<div id="qsl-rail">' + rail(s) + '</div>';
  }
  function rail(s) {
    var n = dirtyIds(s).length, p = problem(s); if (!n || s.busy || !window.IxSaveRail) return '';
    return window.IxSaveRail.html({ key: 'qsl', attr: 'data-qsl', note: p ? '<b>' + esc(p) + '</b>' : '<b>' + n + (n === 1 ? ' change' : ' changes') + '</b> for ' + esc(s.P.name) + '.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save', act: 'save', disabled: !!p } });
  }

  // ── events ───────────────────────────────────────────────
  function here(t) { var e = t.closest && t.closest('#qsl'); return e ? S[e.getAttribute('data-qsl-p')] : null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qsl]'), s = b && here(b); if (!s || b.disabled) return; e.stopPropagation();
    var a = b.getAttribute('data-qsl'), id = b.getAttribute('data-id') || '', k = id.slice(2);
    if (a === 'reload') { load(s.P); paint(S[s.P.id]); return; } if (s.busy) return;
    if (a === 'save') return save(s);
    if (a === 'done') { var st = list.filter(function (x) { return x.id === k; })[0], d = s.doing[k] || { date: today(), detail: '' }; if (!okDate(d.date) || d.date > today()) return; delete s.doing[k]; return run(s, 'Saving…', function (v) { v.steps[k] = { date: d.date, detail: d.detail.trim(), name: st.name }; }, st.name + ' is done.'); }
    if (a === 'undone-yes') { delete s.open[id]; return run(s, 'Saving…', function (v) { delete v.steps[k]; }, 'Marked as not done.'); }
    if (a === 'del-yes') { delete s.open[id]; return run(s, 'Deleting…', function (v) { v.notes = v.notes.filter(function (n) { return n.id !== k; }); }, 'The note is deleted.'); }
    s.msg = ''; s.sure = ''; var foc = '';
    if (a === 'filter') s.filter = id;
    else if (a === 'add') { if (s.filter === 's') s.filter = ''; var n = s.work.notes.filter(function (x) { return !was(s, x.id); })[0]; if (!n) { n = { id: 'N' + Date.now().toString(36), date: today(), text: '', first: today(), at: new Date().toISOString() }; s.work.notes.push(n); } s.open['n:' + n.id] = 1; foc = 'qsl-n-' + n.id + '-text'; }
    else if (a === 'edit') { s.open[id] = 1; foc = 'qsl-' + id.replace(':', '-') + (id[0] === 'n' ? '-text' : '-detail'); }
    else if (a === 'close') { delete s.open[id]; if (id[0] === 's') s.work.steps[k] = copy(s.base.steps[k]); else if (was(s, k)) Object.assign(note(s, k), copy(was(s, k))); else s.work.notes = s.work.notes.filter(function (x) { return x.id !== k; }); }
    else if (a === 'undone' || a === 'del') s.sure = id;
    else if (a === 'doing') { s.doing[k] = { date: today(), detail: '' }; foc = 'qsl-t-' + k + '-detail'; }
    else if (a === 'undo') delete s.doing[k];
    else if (a === 'cancel') { s.work = copy(s.base); s.open = {}; }
    paint(s); if (foc && (foc = document.getElementById(foc))) { foc.focus({ preventScroll: true }); foc.closest('li').scrollIntoView({ block: 'nearest' }); }
  }, true);
  document.addEventListener('input', function (e) {
    var f = e.target.getAttribute && e.target.getAttribute('data-qsl-in'), s = f && here(e.target); if (!s) return; e.stopPropagation();
    var id = e.target.getAttribute('data-id'), k = id.slice(2), c = e.target.classList, v = e.target.value, w, b;
    if (id[0] === 't') { w = s.doing[k] = s.doing[k] || { date: today(), detail: '' }; b = { date: today(), detail: '' }; }
    else if (id[0] === 's') { w = s.work.steps[k]; b = s.base.steps[k]; } else { w = note(s, k); b = was(s, k) || { date: w.first, text: '' }; }
    w[f] = v; c.toggle('set', v !== b[f]); if (f === 'date') c.toggle('bad', !okDate(v) || (id[0] !== 'n' && v > today()));
    if (f === 'text') { e.target.style.height = 'auto'; e.target.style.height = Math.max(96, e.target.scrollHeight + 2) + 'px'; }
    if (id[0] === 't') { b = e.target.closest('.ixtl-do').querySelector('[data-qsl=done]'); b.disabled = !okDate(w.date) || w.date > today(); e.target.closest('li').querySelector('[data-qsl=undo]').classList.remove('qsl-hid'); }
    else { document.getElementById('qsl-rail').innerHTML = rail(s); dot(s); }
  }, true);

  // ── the list of steps (Templates › Sales steps) ──────────
  var E = null;   // { el, work, busy, msg, bad, decks }
  function editor(el) {
    if (E && E.el === el && E.work && eDirty()) return; E = { el: el, work: null, busy: '', msg: '', bad: false, decks: [] }; var my = E; ePaint();
    Promise.all([setting('sales-steps'), setting('decks')]).then(function (a) {
      takeList(a[0]); my.decks = [['introduction', 'Introduction to inbxify'], ['followup', 'Follow-up'], ['proposal', 'Proposal'], ['onboarding', 'Onboarding']]; var d = a[1].value || {}; Object.keys(d).forEach(function (k) { if (d[k] && d[k].name) my.decks.push([k, d[k].name]); });
      my.work = copy(list);
    }).catch(function (e) { my.err = msg(e); }).then(function () { if (E === my) ePaint(); });
  }
  function eDirty() { return !!(E && E.work) && JSON.stringify(E.work) !== JSON.stringify(list); }
  function eBad() { var o = {}, seen = {}; E.work.forEach(function (x) { var n = x.name.trim().toLowerCase(); if (!n || seen[n]) o[x.id] = 1; seen[n] = 1; }); return o; }
  function ePaint() {
    if (!E) return; if (E.err) { E.el.innerHTML = '<div class="ps-unbuilt"><p><b>The steps could not be read.</b> ' + esc(E.err) + '</p><p><button type="button" class="ixtl-b out" data-qse="reload">Read again</button></p></div>'; return; }
    if (!E.work) { E.el.innerHTML = '<div class="qsl-load"><span class="qsl-spin"></span>Reading the steps…</div>'; return; }
    var bad = eBad(), off = E.busy ? ' disabled' : '';
    E.el.innerHTML = '<div class="qse"><p class="qse-p">Every prospect follows these steps, in this order. A step you remove stays on the prospects where it is already done.</p>' +
      '<div class="qse-r qse-h"><span></span><span>Step</span><span>Checks itself off when this deck is presented</span><span></span></div>' + E.work.map(function (x, n) {
        var b = list.filter(function (y) { return y.id === x.id; })[0] || { name: '', deck: '' };
        return '<div class="qse-r"><b>' + (n + 1) + '</b><input class="ixtl-in' + (x.name !== b.name ? ' set' : '') + (bad[x.id] ? ' bad' : '') + '" id="qse-' + esc(x.id) + '" data-qse-in="name" data-id="' + esc(x.id) + '" maxlength="60" aria-label="Step ' + (n + 1) + '" value="' + esc(x.name) + '"' + off + '>' +
          '<select class="ixtl-in' + (x.deck !== b.deck ? ' set' : '') + '" data-qse-in="deck" data-id="' + esc(x.id) + '" aria-label="Deck for step ' + (n + 1) + '"' + off + '><option value="">No deck: mark it by hand</option>' + E.decks.map(function (d) { return '<option value="' + esc(d[0]) + '"' + (d[0] === x.deck ? ' selected' : '') + '>' + esc(d[1]) + '</option>'; }).join('') + '</select>' +
          '<span class="qse-a"><button type="button" class="ixtl-a" data-qse="up" data-id="' + esc(x.id) + '" aria-label="Move ' + esc(x.name) + ' up"' + (n ? off : ' disabled') + '>Up</button><button type="button" class="ixtl-a" data-qse="down" data-id="' + esc(x.id) + '" aria-label="Move ' + esc(x.name) + ' down"' + (n < E.work.length - 1 ? off : ' disabled') + '>Down</button><button type="button" class="ixtl-a" data-qse="del" data-id="' + esc(x.id) + '" aria-label="Remove ' + esc(x.name) + '"' + (E.work.length > 1 ? off : ' disabled') + '>Remove</button></span></div>'; }).join('') +
      '<div class="qse-add"><button type="button" class="ixtl-b out" data-qse="add"' + off + '>Add a step</button><span class="qsl-say' + (E.bad ? ' bad' : '') + '" role="status">' + esc(E.busy || E.msg) + '</span></div></div><div id="qse-rail">' + eRail() + '</div>';
  }
  function eRail() { var p = Object.keys(eBad()).length; return !eDirty() || E.busy || !window.IxSaveRail ? '' : window.IxSaveRail.html({ key: 'qse', attr: 'data-qse', note: p ? '<b>A step outlined in red is empty or repeated.</b>' : '<b>The steps changed.</b> Save applies them to every prospect.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save steps', act: 'save', disabled: !!p } }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qse]'); if (!b || b.disabled || !E || !E.el.contains(b) || E.busy) return; e.stopPropagation();
    var a = b.getAttribute('data-qse'), id = b.getAttribute('data-id'), n = 0, W = E.work; if (a === 'reload') return editor(E.el, E = null); W.forEach(function (x, i) { if (x.id === id) n = i; }); E.msg = '';
    if (a === 'up') W.splice(n - 1, 0, W.splice(n, 1)[0]); else if (a === 'down') W.splice(n + 1, 0, W.splice(n, 1)[0]); else if (a === 'del') W.splice(n, 1);
    else if (a === 'add') { id = 'x' + Date.now().toString(36); W.push({ id: id, name: '', deck: '' }); }
    else if (a === 'cancel') E.work = copy(list);
    else if (a === 'save') {
      if (Object.keys(eBad()).length) return; var my = E, out = copy(W); out.forEach(function (x) { x.name = x.name.trim(); }); my.busy = 'Saving…'; my.bad = false; ePaint();
      write('sales-steps', listAt, function () { return { steps: out }; }).then(function (j) { takeList(j); my.work = copy(list); my.msg = 'Saved. Every prospect uses these steps.'; }, function (x) { my.bad = true; my.msg = 'Not saved. ' + msg(x); }).then(function () { my.busy = ''; if (E === my) ePaint(); }); return;
    }
    ePaint(); if (a === 'add') document.getElementById('qse-' + id).focus();
  }, true);
  document.addEventListener('input', function (e) {
    var f = e.target.getAttribute && e.target.getAttribute('data-qse-in'); if (!f || !E || !E.work) return; var id = e.target.getAttribute('data-id'), x = E.work.filter(function (y) { return y.id === id; })[0], b = list.filter(function (y) { return y.id === id; })[0] || { name: '', deck: '' }; x[f] = e.target.value; E.msg = '';
    e.target.classList.toggle('set', x[f] !== b[f]); var bad = eBad(); E.el.querySelectorAll('[data-qse-in=name]').forEach(function (i) { i.classList.toggle('bad', !!bad[i.getAttribute('data-id')]); }); document.getElementById('qse-rail').innerHTML = eRail();
  }, true);

  window.addEventListener('beforeunload', function (e) { if (eDirty() || Object.keys(S).some(function (p) { return dirty(p) || S[p].busy; })) { e.preventDefault(); e.returnValue = ''; } });
  function peek(P) {                             // v1.0.2: { next, signed } once read, else null
    var s = S[P.id]; if (!s || !s.base || !list) return null;
    var nx = list.filter(function (st) { return !doneOf(s, st); })[0];
    return { next: nx ? nx.name : '', signed: !!doneOf(s, { id: 'signed' }) };          // HC-P-QRO-2: the step id 'signed'
  }
  function state(P) { var s = S[P.id] || load(P); return Promise.resolve(s.ready).then(function () { return peek(P); }); }
  window.QuillSales = { html: html, dirty: dirty, editor: editor, state: state, peek: peek, VERSION: '1.0.2' };
})();
