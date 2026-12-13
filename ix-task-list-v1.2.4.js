// ix-task-list-v1.2.4.js
// ============================================================
// v1.2.4 (13 Dec 2026, Ad Maker Build S15) — CSS v1.2.4 (version only). Every group opens open (Jeff, 13 Dec). A fold
//   lasts until the Task list is drawn fresh (a reload, or coming back to the tab); nothing is remembered in the
//   browser any more (v1.2.1 kept folds in localStorage 'ix-tl-shut', so 04 stayed shut a day later). The old key is
//   cleared once.
// v1.2.3 (13 Dec 2026, Ad Maker Build S15) — CSS v1.2.3 (version only). Needed for an out job counts the proofs still
//   waiting, not every proof marked sent: round 2 of BA-019 (B2 out, A answered) read "Round 2 · 2 proofs". One waiting
//   proof is named too: "Round 2 · waiting on … about B2".
// v1.2.2 (12 Dec 2026, Ad Maker Build S15 · rounds, Ad Job Model rule 3b) — CSS v1.2.2 (version only). A job under
//   01 Changes asked offers Start round {n} first on its Actions menu (in place of Finish this ad, which an out job
//   never allowed): opts.onRound(job) — Ad Maker opens the next round on the proof's own Canva page. The Not started
//   pill reads "New": "Not started" did not fit ix-table's one pill width ("Not start…"); the group head says the rest.
//   HARDCODING: none new (W.act.round sits in HC-P-AMS14b-1).
// ============================================================
// v1.2.1 (12 Dec 2026, Ad Maker Build S15) — CSS v1.2.1. THE GROUPS ARE CARDS, AS ON THE MOCK. Jeff on v1.2.0 live:
//   "Absolutely awful implementation of the section separators" (ix-table's section rows read as ordinary rows). Each
//   group is now its own card, as drawn on the canvas mock: a tinted head with the number, the name in the display
//   face, the count, the one-line meaning and a fold chevron; under it the group's own table (same columns, A to Z by
//   client, every header sorts). Empty groups show with a quiet line, so the four are always there in the same order.
//   The per-column filter row and the "N rows" line are gone (one table per group; the head gives the count).
// ============================================================
// INBXIFY · the Task list on the job record (T-A Ads tab)
//
// v1.2.0 (12 Dec 2026, Ad Maker Build S15 · Ad Job Model v1.1) — CSS stays v1.1.0. GROUPED BY TASK TYPE. Ruled (Jeff, 12 Dec,
//   on the canvas mock "Task list grouped by task type"): four groups, always in this order, your moves first:
//   01 Changes asked (an out job whose client asked for changes: the next round is yours) · 02 Out with the client
//   (proofs sent, waiting on answers) · 03 In progress (a job open in Ad Maker, in Canva, or saved and not sent) ·
//   04 Not started (sold or asked for, no job yet). Drawn with ix-table's own sections (header row, count, chevron to
//   fold; an empty group is not drawn), A to Z by client inside each; columns unchanged.
//   · Status pills keep ix-table's one width: Changes · Sent · Started · In Canva · Saved · Not started; the round and the
//     proofs go in Needed ("Round 1 · 4 proofs · waiting on …", "Round 1 · changes asked on B · next round is yours").
//   · Needed for an out job names who it waits on and which proofs: "4 proofs · waiting on Doug Drohan about A, B, C, D"
//     (opts.who, the publisher's contact; else "the publisher"). Changes asked: "Changes asked on B · next round".
//   · Ended jobs never come (ix-sales leaves them out).
//   HARDCODING: HC-P-AMS15-4 the group names and order (GROUPS).
// v1.1.0 (11 Dec 2026, Ad Maker Build S14b) — CSS v1.1.0. ON THE ONE TABLE (ix-table v1.1.0). Ruled (Jeff, voice, 11 Dec,
//   on v1.0.2 live: "it's just awful … we have an ix-table series that governs everything, we should use it"):
//   · One line per row. Columns, in order: Client · Ad · Job no. · Needed · Status · Actions ▾. No client header rows:
//     the client is the first column. Default order A to Z by client; every column header sorts (ix-table sortable).
//   · No Why column: the reason is in Needed ("Sidebar to match the running banner", "Banner sold · due Jan 2027",
//     "Publisher asked: …"). No Brief column until briefs exist (S15).
//   · Filters (ix-table's filter row) on Client, Ad and Status. A chevron opens the row's detail: why it is here, the
//     sends sold, the request note, the proofs, the job's dates.
//   · Status words fit ix-table's one pill width: Not started · Started · In Canva · Saved · Sent · Answered ·
//     Authorized · Approved.
//   · Unchanged from v1.0: one fixed Actions menu per row (Waiting: Start this ad · Use an existing ad · Close the request
//     (requests only); Job: Finish this ad · Take off the Task list · Discard this job; removing asks first), Select
//     mode (a tick column, select-all, the gold bar with one action menu, Cancel and Apply; nothing happens until Apply).
//   Colours and type from the ix tokens only (v1.0's --ps-* tokens are not on T-A, so its chips and pills drew blank).
//   API unchanged: IxTaskList.mount(node, opts) → { refresh(), rows(), jobs(), destroy() } (see v1.0.0 for opts).
//   HARDCODING (provisional): HC-P-AMS14b-1 W, every word; HC-P-AMS14b-2 the status → pill map (ST).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.2.4', CSS_VERSION = '1.2.4';
  var SHN = { banner: 'Banner', sidebar: 'Sidebar', splash: 'Splash', text: 'Text ad' };
  var W = {                                                                // HC-P-AMS14b-1
    select: 'Select', doneSelecting: 'Done selecting', noun: ['task', 'tasks'],
    cols: { client: 'Client', ad: 'Ad', job: 'Job no.', needed: 'Needed', status: 'Status' },
    selAll: 'Select every row shown', selRow: 'Select {ad} for {name}',
    actions: 'Actions', actionsFor: 'Actions for {ad}, {name}',
    act: { round: 'Start round {n}', start: 'Start this ad', use: 'Use an existing ad', close: 'Close the request', finish: 'Finish this ad', off: 'Take off the Task list (keep the work)', discard: 'Discard this job' },
    many: { start: 'Start these ads', off: 'Take these off the Task list', discard: 'Discard these jobs', close: 'Close these requests', pick: 'Choose an action' },
    ask: { off: 'Take {no} off the Task list? The work is kept: saved ads and the Canva design stay.', discard: 'Discard {no}? The job closes as discarded. Saved ads and the Canva design are not deleted.',
           close: 'Close this {shape} request? It leaves the publisher’s Portal. No email goes out.', yes: { off: 'Take it off', discard: 'Discard it', close: 'Close it' }, cancel: 'Cancel',
           manyOff: 'Take {n} jobs off the Task list? The work is kept.', manyDiscard: 'Discard {n} jobs? Saved ads and Canva designs are not deleted.', manyClose: 'Close {n} requests? No email goes out.', manyYes: 'Yes, apply' },
    bar: { n: '{n} selected', none: 'Tick the rows to act on.', fits: 'Only actions that fit every selected row are offered.', noFit: 'No one action fits all of these rows. Untick some.', cancel: 'Cancel', apply: 'Apply' },
    need: { pair: '{Shape} to match the running {from}', sold: '{Shape} sold', soldDue: '{Shape} sold · due {due}', soldN: '{Shape} sold · {n} sends · due {due}', fromBrief: '{Shape} from {no}’s brief',
            req: 'Publisher asked for a {shape}', reqNote: 'Publisher asked: “{note}”',
            proofset: 'Proof set · {n} proofs', proofsetHold: 'Proof set · {n} proofs (+{h} on hold)', one: 'New {shape}', rebuild: 'Rebuild of a {shape}', finished: 'Finished {shape}', text: 'Text ad' },
    why: { pair: 'The client has a running {from} and no {to}.', sold: 'Space was sold and no ad covers it.', request: 'The publisher asked for it.', soldJob: 'Started for sold space.', reqJob: 'Started for a publisher request.', hand: 'Started by you.', none: 'Brought in from before the job record; reason not recorded.' },
    detail: { why: 'Why it’s here', sends: 'Sends sold', due: 'First due', asked: 'Asked on', wanted: 'Wanted by', note: 'Note', started: 'Started', updated: 'Last change', proofs: 'Proofs', from: 'Started from', none: '—' },
    empty: 'Nothing waiting and no open jobs. Space sold with no ad, publisher requests and jobs you start show here.', noMatch: 'No tasks match these filters.',
    fail: 'The Task list could not be read: {msg}', retry: 'Read again',
    busy: { start: 'Starting {n}…', off: 'Taking off…', discard: 'Discarding…', close: 'Closing…', use: 'Using the ad…' },
    done: { start: '{n} started: each has its number now.', off: '{n} taken off the Task list.', discard: '{n} discarded.', close: '{n} request{s} closed.', use: '{name} now covers the {shape}.', useCur: '{name} is now the current {shape}.' },
    failed: '{n} not done: {msg}',
    use: { head: 'Use an existing ad', sub: '{name} · {shape}', none: '{name} has no approved {shape} to use. Start a new one instead.', cur: 'Running now', ready: 'Approved for future use', go: 'Use this ad', cancel: 'Cancel', note: 'The ad you pick covers this {why} and becomes the current {shape}.' }
  };
  var ST = {                                                               // HC-P-AMS14b-2 · status → [words, ix-table pill]
    waiting: ['New', 'draft'], started: ['Started', 'active'], in_canva: ['In Canva', 'active'], saved: ['Saved', 'active'],
    out: ['Sent', 'sent'], answered: ['Answered', 'warn'], authorized: ['Authorized', 'warn'], approved: ['Approved', 'comp'], closed: ['Closed', 'ended']
  };
  var GROUPS = [   // v1.2.0 · HC-P-AMS15-4 · your moves first (v1.2.1: number, name, meaning, empty line)
    { key: 'changes', no: '01', label: 'Changes asked', line: 'The client answered “change this”. Your move: the next round.', empty: 'Nothing waiting on a new round.' },
    { key: 'out', no: '02', label: 'Out with the client', line: 'Proofs sent. Waiting on answers.', empty: 'Nothing out with clients.' },
    { key: 'progress', no: '03', label: 'In progress', line: 'A job is open: in Ad Maker, in Canva, or saved and not sent.', empty: 'No open jobs.' },
    { key: 'waiting', no: '04', label: 'Not started', line: 'Sold or asked for. No job yet.', empty: 'Nothing waiting to start.' }
  ];
  var FOLD = '<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 7l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  function sumOf(j) { return j.summary || { waiting: [], changes: [], round: 1 }; }
  function groupOf(r) {
    if (r.type !== 'job') return 'waiting';
    var j = r.job, ph = j.phase || ({ out: 'out', answered: 'out', authorized: 'out' })[j.status] || 'open';
    if (ph !== 'out') return 'progress';
    return (sumOf(j).changes || []).length ? 'changes' : 'out';
  }
  function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  var CHEV = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var TICK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12.5l3 3 5-6"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function month(v) { var m = /^(\d{4})-(\d{2})/.exec(String(v || '')); if (!m) return ''; return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }); }
  function day(v) { var d = new Date(v || ''); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function low(sh) { return (SHN[sh] || sh || '').toLowerCase(); }

  function mount(node, opts) {
    opts = opts || {};
    var S = { loading: true, err: '', waiting: [], jobs: [], sel: false, picked: {}, menu: '', ask: '', bar: { act: '', asking: false }, busy: '', use: null };
    node.innerHTML = '';
    var root = document.createElement('div'); root.className = 'ix-tl ix-own'; node.appendChild(root);
    root.innerHTML = '<div class="ix-tl-tools"><button type="button" class="ix-tl-selbtn" data-tl="sel" aria-pressed="false">' + TICK + '<span>' + esc(W.select) + '</span></button></div><div class="ix-tl-host"></div><div class="ix-tl-foot"></div><div class="ix-tl-pop"></div>';
    var host = root.querySelector('.ix-tl-host'), foot = root.querySelector('.ix-tl-foot'), pop = root.querySelector('.ix-tl-pop');
    var T = null, tState = null;
    function toast(m, k) { if (opts.toast) opts.toast(m, k); else if (window.IxToast) IxToast.show(m, k === 'err' ? 'error' : k); }
    function api(p, o) { return opts.api(p, o || {}); }

    // ── rows ──
    function rowsAll() {
      var openBanner = {}; S.jobs.forEach(function (j) { if (j.shape === 'banner') openBanner[j.customer_id] = j; });
      var jobs = S.jobs.map(function (j) { return { type: 'job', key: 'job|' + j.id, id: j.id, customerId: j.customer_id, customer: j.customer || '', shape: j.shape, job: j }; });
      var wait = S.waiting.map(function (w) { var r = Object.assign({}, w); if (w.shape === 'sidebar' && openBanner[w.customerId]) r.briefFrom = openBanner[w.customerId]; return r; });
      return jobs.concat(wait);
    }
    function byKey(k) { return rowsAll().filter(function (r) { return r.key === k; })[0] || null; }
    function neededOf(r) {
      var sh = SHN[r.shape] || r.shape;
      if (r.type === 'sold') {
        if (r.briefFrom) return fill(W.need.fromBrief, { Shape: sh, no: r.briefFrom.job_no });
        if (r.pair) return fill(W.need.pair, { Shape: sh, from: low(r.pair) });
        if (r.count > 1 && r.due) return fill(W.need.soldN, { Shape: sh, n: r.count, due: month(r.due) });
        return r.due ? fill(W.need.soldDue, { Shape: sh, due: month(r.due) }) : fill(W.need.sold, { Shape: sh });
      }
      if (r.type === 'request') return r.note ? fill(W.need.reqNote, { note: String(r.note).slice(0, 80) }) : fill(W.need.req, { shape: low(r.shape) });
      var gq = groupOf(r), sq = sumOf(r.job);
      if (gq === 'changes') return 'Round ' + (sq.round || 1) + ' · changes asked on ' + andList(sq.changes) + ' · next round is yours';
      if (gq === 'out') { var wt = sq.waiting || [], sentN = wt.length;   // v1.2.3: the proofs still waiting
        return 'Round ' + (sq.round || 1) + ' · ' + (sentN > 1 ? sentN + ' proofs · ' : '') + 'waiting on ' + ((typeof opts.who === 'function' ? opts.who() : opts.who) || 'the publisher') + (sentN ? ' about ' + wt.join(', ') : ''); }
      var j = r.job, ps = (j.proofs || []).filter(function (p) { return p && (p.state === 'sent' || p.state === 'hold'); }), held = ps.filter(function (p) { return p.state === 'hold'; }).length;
      if (ps.length > 1) return held ? fill(W.need.proofsetHold, { n: ps.length - held, h: held }) : fill(W.need.proofset, { n: ps.length });
      if (j.kind === 'rebuild') return fill(W.need.rebuild, { shape: low(j.shape) });
      if (j.kind === 'finished') return fill(W.need.finished, { shape: low(j.shape) });
      if (j.kind === 'text' || j.shape === 'text') return W.need.text;
      return fill(W.need.one, { shape: low(j.shape) });
    }
    function whyOf(r) {
      if (r.type === 'sold') return r.pair ? fill(W.why.pair, { from: low(r.pair), to: low(r.shape) }) : W.why.sold;
      if (r.type === 'request') return W.why.request;
      var w = r.job.reason; return w === 'sold' ? W.why.soldJob : w === 'request' ? W.why.reqJob : w === 'hand' ? W.why.hand : W.why.none;
    }
    function stOf(r) {   // v1.2.0: the model's words
      if (r.type !== 'job') return ST.waiting;
      var g = groupOf(r); if (g === 'changes') return ['Changes', 'warn']; if (g === 'out') return ['Sent', 'sent'];   // ix-table's one pill width: the group header says the rest
      return ST[r.job.status] || [r.job.status, 'draft'];
    }
    function actsOf(r) { if (r.type === 'job' && groupOf(r) === 'changes') return ['round', 'off', 'discard']; return r.type === 'job' ? ['finish', 'off', 'discard'] : r.type === 'request' ? ['start', 'use', 'close'] : ['start', 'use']; }
    function manyActsOf(r) { return r.type === 'job' ? ['off', 'discard'] : r.type === 'request' ? ['start', 'close'] : ['start']; }

    // ── the table (ix-table) ──
    function detail(r) {
      var f = [{ label: W.detail.why, value: whyOf(r) }], D = W.detail;
      if (r.type === 'sold') { if (r.count) f.push({ label: D.sends, value: String(r.count) }); if (r.due) f.push({ label: D.due, value: month(r.due) }); }
      if (r.type === 'request') { f.push({ label: D.asked, value: day(r.askedAt) || D.none }); if (r.wantedBy) f.push({ label: D.wanted, value: day(r.wantedBy) }); if (r.note) f.push({ label: D.note, value: r.note }); }
      if (r.type === 'job') {
        var j = r.job, ps = (j.proofs || []).filter(function (p) { return p && (p.state === 'sent' || p.state === 'hold'); });
        f.push({ label: D.started, value: day(j.created_at) || D.none }, { label: D.updated, value: day(j.updated_at) || D.none });
        if (ps.length) f.push({ label: D.proofs, value: ps.map(function (p) { return (p.letter || '•') + (p.state === 'hold' ? ' (hold)' : ''); }).join('  ') });
        if (j.source) f.push({ label: D.from, value: j.source });
      }
      return window.IxTable.panel({ title: neededOf(r), sub: r.customer, facts: f, columns: Math.min(f.length, 5) });
    }
    function columns() {
      var cs = [];
      if (S.sel) cs.push({ key: '__sel', label: '', w: 44, fixed: true, type: 'html', html: function (r) {
        return '<input type="checkbox" class="ix-tl-cb" data-tl="pick" data-k="' + esc(r.key) + '"' + (S.picked[r.key] ? ' checked' : '') + ' aria-label="' + esc(fill(W.selRow, { ad: SHN[r.shape] || r.shape, name: r.customer })) + '">'; } });
      cs.push(
        { key: 'client', label: W.cols.client, w: 300, type: 'strong', sortable: true, text: function (r) { return r.customer || '(no client name)'; } },
        { key: 'ad', label: W.cols.ad, w: 110, sortable: true, text: function (r) { return SHN[r.shape] || r.shape; } },
        { key: 'job', label: W.cols.job, w: 100, type: 'id', sortable: true, text: function (r) { return r.job ? r.job.job_no : '—'; }, sortValue: function (r) { return r.job ? r.job.job_no : ''; } },
        { key: 'needed', label: W.cols.needed, w: 420, sortable: true, text: neededOf },
        { key: 'status', label: W.cols.status, w: 120, type: 'pill', sortable: true, pill: function (r) { var s = stOf(r); return { name: s[1], text: s[0] }; } },
        { key: '__act', label: '', w: 140, fixed: true, type: 'action', html: function (r) {
          return '<button type="button" class="ix-tl-act' + (S.menu === r.key ? ' ix-tl-on' : '') + '" data-tl="menu" data-k="' + esc(r.key) + '" aria-haspopup="menu" aria-expanded="' + (S.menu === r.key) + '" aria-label="' + esc(fill(W.actionsFor, { ad: SHN[r.shape] || r.shape, name: r.customer })) + '"' + (S.busy ? ' disabled' : '') + '><span>' + esc(W.actions) + '</span>' + CHEV + '</button>'; } });
      return cs;
    }
    var Ts = {}, tStates = {}, shut = {};
    try { localStorage.removeItem('ix-tl-shut'); } catch (e) {}   // v1.2.4: folds are not remembered
    function draw() {
      if (!window.IxTable) { host.innerHTML = '<div class="ix-tl-note ix-tl-err">ix-table is not on the page.</div>'; return; }
      Object.keys(Ts).forEach(function (k) { try { tStates[k] = Ts[k].state(); } catch (e) {} Ts[k].destroy(); }); Ts = {};
      var all = S.loading || S.err ? [] : rowsAll();
      host.innerHTML = GROUPS.map(function (g) {
        var n = all.filter(function (r) { return groupOf(r) === g.key; }).length, off = !!shut[g.key];
        return '<section class="ix-tl-grp' + (off ? ' ix-tl-shut' : '') + '" data-g="' + g.key + '"><div class="ix-tl-gh"><span class="ix-tl-gno">' + g.no + '</span><h3 class="ix-tl-gname">' + esc(g.label) + '</h3>' +
          '<span class="ix-tl-gn">' + (S.loading ? '…' : n) + '</span><span class="ix-tl-gline">' + esc(g.line) + '</span><span class="ix-tl-sp"></span>' +
          '<button type="button" class="ix-tl-fold" data-tl="fold" data-g="' + g.key + '" aria-expanded="' + !off + '" aria-label="' + esc((off ? 'Open ' : 'Fold ') + g.label) + '">' + FOLD + '</button></div>' +
          '<div class="ix-tl-gb">' + (!n && !S.loading ? '<p class="ix-tl-gempty">' + esc(S.err ? fill(W.fail, { msg: S.err }) : g.empty) + '</p>' : '<div class="ix-tl-gt"></div>') + '</div></section>';
      }).join('');
      GROUPS.forEach(function (g) {
        var box = host.querySelector('.ix-tl-grp[data-g="' + g.key + '"] .ix-tl-gt'); if (!box) return;
        var rows = all.filter(function (r) { return groupOf(r) === g.key; }), st = tStates[g.key];
        Ts[g.key] = window.IxTable.create(box, { id: 'ix-task-list-' + g.key, columns: columns(), rows: rows, rowId: function (r) { return r.key; },
          sort: st && st.sort ? st.sort : { key: 'client', dir: 'asc' }, state: st || undefined, pageSize: 0, noun: W.noun, expand: detail, minWidth: 1080,
          words: { empty: g.empty, noMatch: W.noMatch } });
        if (S.loading) Ts[g.key].loading(true);
      });
      drawTools(); drawFoot();
    }
    function drawTools() { var b = root.querySelector('[data-tl="sel"]'); b.classList.toggle('ix-tl-on', S.sel); b.setAttribute('aria-pressed', String(S.sel)); b.querySelector('span').textContent = S.sel ? W.doneSelecting : W.select; }
    function drawFoot() {
      var h = '';
      if (S.err) h += '<div class="ix-tl-note ix-tl-err">' + esc(fill(W.fail, { msg: S.err })) + ' <button type="button" class="ix-tl-link" data-tl="reload">' + esc(W.retry) + '</button></div>';
      if (S.sel) h += barHTML();
      if (S.use) h += useHTML();
      foot.innerHTML = h;
    }
    // the Actions menu sits outside the table's scroll box, placed under its button
    function drawMenu() {
      if (!S.menu) { pop.innerHTML = ''; return; }
      var r = byKey(S.menu), btn = host.querySelector('[data-tl="menu"][data-k="' + (window.CSS && CSS.escape ? CSS.escape(S.menu) : S.menu) + '"]');
      if (!r || !btn) { S.menu = ''; pop.innerHTML = ''; return; }
      var h;
      if (S.ask) {
        var q = S.ask === 'close' ? fill(W.ask.close, { shape: low(r.shape) }) : fill(W.ask[S.ask], { no: r.job ? r.job.job_no : '' });
        h = '<div class="ix-tl-menu ix-tl-ask" role="dialog" aria-label="' + esc(q) + '"><span class="ix-tl-q">' + esc(q) + '</span><span class="ix-tl-yn"><button type="button" class="ix-tl-yes" data-tl="yes" data-k="' + esc(r.key) + '">' + esc(W.ask.yes[S.ask]) + '</button><button type="button" class="ix-tl-link" data-tl="no">' + esc(W.ask.cancel) + '</button></span></div>';
      } else h = '<div class="ix-tl-menu" role="menu">' + actsOf(r).map(function (a, i) { return '<button type="button" role="menuitem" class="ix-tl-mi' + (i === 0 ? ' ix-tl-first' : '') + (a === 'discard' ? ' ix-tl-danger' : '') + '" data-tl="do" data-a="' + a + '" data-k="' + esc(r.key) + '">' + esc(fill(W.act[a], { n: (sumOf(r.job || {}).round || 1) + 1 })) + '</button>'; }).join('') + '</div>';
      pop.innerHTML = h;
      var m = pop.firstChild, br = btn.getBoundingClientRect(), rr = root.getBoundingClientRect();
      m.style.top = (br.bottom - rr.top + 6) + 'px'; m.style.left = Math.max(0, br.right - rr.left - m.offsetWidth) + 'px';
      if (!S.ask) { var f = m.querySelector('[role="menuitem"]'); if (f) f.focus(); }
    }
    function fitActs() {
      var picked = rowsAll().filter(function (r) { return S.picked[r.key]; });
      if (!picked.length) return { picked: picked, acts: [] };
      return { picked: picked, acts: manyActsOf(picked[0]).filter(function (a) { return picked.every(function (r) { return manyActsOf(r).indexOf(a) > -1; }); }) };
    }
    function barHTML() {
      var f = fitActs(), n = f.picked.length, B = S.bar; if (B.act && f.acts.indexOf(B.act) < 0) { B.act = ''; B.asking = false; }
      var all = rowsAll(), allOn = all.length && all.every(function (r) { return S.picked[r.key]; });
      var left = '<label class="ix-tl-all"><input type="checkbox" class="ix-tl-cb" data-tl="all"' + (allOn ? ' checked' : '') + ' aria-label="' + esc(W.selAll) + '"></label><b>' + esc(fill(W.bar.n, { n: n })) + '</b>';
      if (!n) left += '<span class="ix-tl-hint">' + esc(W.bar.none) + '</span>';
      else if (!f.acts.length) left += '<span class="ix-tl-hint">' + esc(W.bar.noFit) + '</span>';
      else if (B.asking) left += '<span class="ix-tl-q">' + esc(fill(B.act === 'off' ? W.ask.manyOff : B.act === 'discard' ? W.ask.manyDiscard : W.ask.manyClose, { n: n })) + '</span>';
      else left += '<span class="ix-tl-pick' + (B.act ? ' ix-tl-chg' : '') + '"><select data-tl="baract" aria-label="' + esc(W.many.pick) + '"><option value="">' + esc(W.many.pick) + '</option>' + f.acts.map(function (a) { return '<option value="' + a + '"' + (B.act === a ? ' selected' : '') + '>' + esc(W.many[a]) + '</option>'; }).join('') + '</select>' + CHEV + '</span><span class="ix-tl-hint">' + esc(W.bar.fits) + '</span>';
      var right = '<button type="button" class="ix-tl-link" data-tl="barcancel">' + esc(W.bar.cancel) + '</button><button type="button" class="ix-tl-apply" data-tl="apply"' + (B.act && n && !S.busy ? '' : ' disabled') + '>' + esc(S.busy || (B.asking ? W.ask.manyYes : W.bar.apply)) + '</button>';
      return '<div class="ix-tl-bar" role="region" aria-label="' + esc(fill(W.bar.n, { n: n })) + '"><span class="ix-tl-l">' + left + '</span><span class="ix-tl-r">' + right + '</span></div>';
    }
    function useHTML() {
      var U = S.use, r = U.row, list = U.list;
      var body = !list.length ? '<p class="ix-tl-none">' + esc(fill(W.use.none, { name: r.customer, shape: low(r.shape) })) + '</p>' :
        '<p class="ix-tl-unote">' + esc(fill(W.use.note, { why: r.type === 'request' ? 'request' : 'sale', shape: low(r.shape) })) + '</p><div class="ix-tl-ads">' + list.map(function (a) {
          return '<button type="button" class="ix-tl-ad' + (U.pick === a.id ? ' ix-tl-on' : '') + '" data-tl="usepick" data-id="' + esc(a.id) + '" aria-pressed="' + (U.pick === a.id) + '">' + (a.picture ? '<img src="' + esc(a.picture) + '" alt="">' : '<span class="ix-tl-ph"></span>') + '<span class="ix-tl-nm">' + esc(a.name) + '</span><span class="ix-tl-st">' + esc(a.current ? W.use.cur : W.use.ready) + '</span></button>';
        }).join('') + '</div>';
      return '<div class="ix-tl-scrim"><div class="ix-tl-use" role="dialog" aria-modal="true" aria-label="' + esc(W.use.head) + '"><div class="ix-tl-hd"><b>' + esc(W.use.head) + '</b><span>' + esc(fill(W.use.sub, { name: r.customer, shape: SHN[r.shape] })) + '</span></div>' + body +
        '<div class="ix-tl-ft"><button type="button" class="ix-tl-link" data-tl="usecancel">' + esc(W.use.cancel) + '</button><button type="button" class="ix-tl-apply" data-tl="usego"' + (U.pick && !S.busy ? '' : ' disabled') + '>' + esc(S.busy || W.use.go) + '</button></div></div></div>';
    }

    // ── actions ──
    function itemOf(r) { return r.type === 'job' ? { type: 'job', id: r.id, key: r.key } : r.type === 'request' ? { type: 'request', id: r.requestId, key: r.key } : { type: 'sold', key: r.key, customerId: r.customerId, shape: r.shape, obligationIds: r.obligationIds || [] }; }
    function tasksAction(action, rows, extra) {
      return api('/tasks/action', { method: 'POST', body: Object.assign({ publisher: opts.publisher, action: action, items: rows.map(itemOf) }, extra || {}) })
        .then(function (r) { var j = r.json || {}; if (!r.status || r.status >= 500 || (!j.done && !j.failed)) throw new Error(j.error || ('HTTP ' + r.status)); return j; });
    }
    function report(kind, j) { var ok = (j.done || []).length, bad = j.failed || []; if (ok) toast(fill(W.done[kind], { n: ok, s: ok === 1 ? '' : 's' }), 'ok'); if (bad.length) toast(fill(W.failed, { n: bad.length, msg: bad[0].error }), 'err'); }
    function after() { S.busy = ''; S.menu = ''; S.ask = ''; S.bar = { act: '', asking: false }; S.picked = {}; drawMenu(); if (opts.onChanged) opts.onChanged(); return load(); }
    function removeRows(kind, rows) {
      var act = kind === 'off' ? 'take-off' : kind === 'discard' ? 'discard' : 'close-request';
      S.busy = W.busy[kind]; drawFoot();
      return tasksAction(act, rows).then(function (j) { report(kind, j); return after(); }, function (e) { S.busy = ''; toast(fill(W.failed, { n: rows.length, msg: e.message }), 'err'); drawFoot(); });
    }
    function startMany(rows) {
      S.busy = fill(W.busy.start, { n: rows.length }); drawFoot();
      var ok = 0, bad = [];
      return rows.reduce(function (p, r) { return p.then(function () {
        var body = { publisher: opts.publisher, customer: r.customerId, shape: r.shape, reason: r.type === 'request' ? 'request' : 'sold', source: 'task list',
          links: r.type === 'request' ? [{ kind: 'request', ref: r.requestId }] : (r.obligationIds || []).map(function (id) { return { kind: 'obligation', ref: id }; }) };
        if (r.briefFrom) body.briefFrom = r.briefFrom.id;
        return api('/jobs/start', { method: 'POST', body: body }).then(function (x) { if (x.ok && x.json && x.json.job) ok++; else bad.push((x.json && x.json.error) || ('HTTP ' + x.status)); });
      }); }, Promise.resolve()).then(function () { if (ok) toast(fill(W.done.start, { n: ok }), 'ok'); if (bad.length) toast(fill(W.failed, { n: bad.length, msg: bad[0] }), 'err'); return after(); });
    }
    function useOpen(r) { var list = (opts.adsFor ? opts.adsFor(r.customerId, r.shape) : []) || []; S.use = { row: r, list: list, pick: list.length === 1 ? list[0].id : '' }; S.menu = ''; drawMenu(); drawFoot(); }
    function useGo() {
      var U = S.use; if (!U || !U.pick) return;
      var r = U.row, ad = U.list.filter(function (a) { return a.id === U.pick; })[0] || {};
      S.busy = W.busy.use; drawFoot();
      tasksAction('use-ad', [r], { adId: U.pick }).then(function (j) {
        if ((j.failed || []).length) throw new Error(j.failed[0].error);
        if (ad.current) { toast(fill(W.done.use, { name: ad.name, shape: low(r.shape) }), 'ok'); return; }
        return api('/ads/' + encodeURIComponent(U.pick) + '/decide', { method: 'POST', body: { publisher: opts.publisher, shape: r.shape, action: 'make-current', as: 'inbxify' } })
          .then(function (x) { if (!x.ok) throw new Error((x.json && x.json.error) || ('HTTP ' + x.status)); toast(fill(W.done.useCur, { name: ad.name, shape: low(r.shape) }), 'ok'); });
      }).then(function () { S.use = null; return after(); }, function (e) { S.busy = ''; toast(fill(W.failed, { n: 1, msg: e.message }), 'err'); drawFoot(); });
    }
    function doAct(a, r) {
      if (a === 'start') { S.menu = ''; drawMenu(); if (opts.onStart) opts.onStart(r); return; }
      if (a === 'finish') { S.menu = ''; drawMenu(); if (opts.onFinish) opts.onFinish(r.job); return; }
      if (a === 'round') { S.menu = ''; drawMenu(); if (opts.onRound) opts.onRound(r.job); return; }   // v1.2.2
      if (a === 'use') { useOpen(r); return; }
      S.ask = a; drawMenu();
    }
    function setMenu(k) { S.menu = k; S.ask = ''; host.querySelectorAll('[data-tl="menu"]').forEach(function (b) { var on = b.getAttribute('data-k') === k; b.classList.toggle('ix-tl-on', on); b.setAttribute('aria-expanded', String(on)); }); drawMenu(); }

    // ── events ──
    function onClick(e) {
      var t = e.target.closest('[data-tl]');
      if (!t || !root.contains(t)) { if (S.menu && !e.target.closest('.ix-tl-menu')) setMenu(''); return; }
      var k = t.getAttribute('data-tl'), key = t.getAttribute('data-k'), r = key ? byKey(key) : null;
      if (k === 'fold') { var gk = t.getAttribute('data-g'); if (shut[gk]) delete shut[gk]; else shut[gk] = 1; draw(); return; }   // v1.2.1 · v1.2.4: not remembered
      if (k === 'sel') { S.sel = !S.sel; S.picked = {}; S.bar = { act: '', asking: false }; setMenu(''); draw(); return; }
      if (k === 'menu') { e.stopPropagation(); setMenu(S.menu === key ? '' : key); return; }
      if (k === 'do' && r) { doAct(t.getAttribute('data-a'), r); return; }
      if (k === 'yes' && r) { var a = S.ask; S.ask = ''; removeRows(a, [r]); return; }
      if (k === 'no') { setMenu(''); return; }
      if (k === 'reload') { load(); return; }
      if (k === 'barcancel') { S.picked = {}; S.bar = { act: '', asking: false }; draw(); return; }
      if (k === 'apply') { var f = fitActs(), B = S.bar; if (!B.act || !f.picked.length) return;
        if (B.act === 'start') { startMany(f.picked); return; }
        if (!B.asking) { B.asking = true; drawFoot(); return; }
        removeRows(B.act, f.picked); return; }
      if (k === 'usepick') { S.use.pick = t.getAttribute('data-id'); drawFoot(); return; }
      if (k === 'usecancel') { S.use = null; drawFoot(); return; }
      if (k === 'usego') { useGo(); return; }
    }
    function onChange(e) {
      var t = e.target, k = t.getAttribute && t.getAttribute('data-tl'); if (!k) return;
      if (k === 'pick') { var key = t.getAttribute('data-k'); if (t.checked) S.picked[key] = true; else delete S.picked[key]; S.bar.asking = false; drawFoot(); return; }
      if (k === 'all') { var on = t.checked; S.picked = {}; if (on) rowsAll().forEach(function (r) { S.picked[r.key] = true; }); S.bar.asking = false; draw(); return; }
      if (k === 'baract') { S.bar.act = t.value; S.bar.asking = false; drawFoot(); return; }
    }
    function onKey(e) { if (e.key === 'Escape') { if (S.use && !S.busy) { S.use = null; drawFoot(); } else if (S.menu) setMenu(''); } }
    function onDoc(e) { if (S.menu && !root.contains(e.target)) setMenu(''); }
    function onScroll() { if (S.menu) setMenu(''); }
    root.addEventListener('click', onClick); root.addEventListener('change', onChange); root.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc, true); window.addEventListener('scroll', onScroll, true);

    // ── data ──
    var loadSeq = 0;
    function load() {
      var me = ++loadSeq; S.err = ''; if (!S.jobs.length && !S.waiting.length) S.loading = true; draw();
      return api('/tasks?publisher=' + encodeURIComponent(opts.publisher || '')).then(function (r) {
        if (me !== loadSeq) return;
        if (!r.ok || !r.json) throw new Error((r.json && r.json.error) || ('HTTP ' + r.status));
        S.waiting = r.json.waiting || []; S.jobs = r.json.jobs || []; S.loading = false;
        var keys = {}; rowsAll().forEach(function (x) { keys[x.key] = 1; }); Object.keys(S.picked).forEach(function (k) { if (!keys[k]) delete S.picked[k]; });
        draw();
      }).catch(function (e) { if (me !== loadSeq) return; S.loading = false; S.err = (e && e.message) || String(e); draw(); });
    }
    load();
    return {
      refresh: load,
      rows: function () { return rowsAll(); },
      jobs: function () { return S.jobs.slice(); },
      destroy: function () { document.removeEventListener('click', onDoc, true); window.removeEventListener('scroll', onScroll, true); Object.keys(Ts).forEach(function (k) { Ts[k].destroy(); }); node.innerHTML = ''; }
    };
  }
  window.IxTaskList = { VERSION: VERSION, CSS_VERSION: CSS_VERSION, mount: mount, words: W };
})();
