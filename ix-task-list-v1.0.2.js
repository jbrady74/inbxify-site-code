// ix-task-list-v1.0.2.js
// v1.0.2 (11 Dec 2026) — CSS v1.0.2 (header only). Needs ix-sales v1.3.53. Waiting rows the server now finds again (Audit
//   Decision 2): a client with a current banner and no sidebar reads "Sidebar · to go with the current banner", why "Has a
//   banner, no sidebar"; a shape sold with nothing running reads why "Sold" (no sends counted, no due month).
// v1.0.1 (8 Dec 2026, Ad Maker Build S14b) — CSS v1.0.1. FIX (Jeff's screenshot on Test Living Now: "NOT A GOOD LOOK"):
//   short class names on the rows clashed with the page's own styles. Ad Maker's ".am" (its whole panel: a fixed height
//   of the window, a frame and a cream fill) took over the Actions cell, so each row grew to the height of the screen,
//   and the shape chip was hidden. Every class this module draws now starts with "ix-tl-", modifiers too (on, picked,
//   ok, err …), so no other stylesheet on T-A can reach in. Nothing else changes.
// ============================================================
// INBXIFY · the Task list on the job record (T-A Ads tab)
//
// v1.0.0 (8 Dec 2026, Ad Maker Build S14b · PR 3) — first version. Ruled (Jeff, 7 Dec; canvas "Ad Maker S14",
//   artboards 1a and 1b; claude/Ad-Maker-S14-Audit-v1_0.md Decisions 2, 6 and 7):
//   · One list, clients A to Z. Two kinds of rows only: WAITING (space sold with no ad, or a publisher request; no
//     number yet) and JOBS (has a number, not closed). Kept artwork never makes a row.
//   · Every row has the same anatomy: shape chip, job number (or a dash), what, why, where it stands, brief done or
//     not, and one fixed-size "Actions ▾" menu. No tick boxes, links or other buttons on a row.
//   · The menu holds only what fits the row. Waiting: Start this ad · Use an existing ad · Close the request
//     (requests only). Job: Finish this ad · Take off the Task list · Discard this job. Removing asks first.
//   · Select (beside the search) shows tick boxes and select-all and becomes "Done selecting". The gold bar shows
//     "N selected", one action menu holding only actions that fit every selected row, Cancel and Apply. Nothing
//     happens until Apply; a removing action asks again on the bar.
//   DATA ix-sales v1.3.52: GET /tasks (waiting and jobs), POST /tasks/action (take-off, discard, close-request, use-ad),
//   POST /jobs/start (Start these ads, from Select mode), POST /ads/<id>/decide make-current (Use an existing ad).
//
//   API
//     IxTaskList.mount(node, opts) → { refresh(), rows(), destroy() }
//       opts.api(path, { method, body, label }) → Promise<{ ok, status, json }>   ix-sales, signed (the host's adsApi)
//       opts.publisher      the publisher id
//       opts.onStart(row)   Start this ad on one waiting row: the host opens Ad Maker. row.briefFrom is the client's
//                           open banner job when a sidebar is started (Spec, Part 4 question 2).
//       opts.onFinish(job)  Finish this ad on one job row: the host opens that job.
//       opts.adsFor(customerId, shape) → [{ id, name, picture, current }]   the client's approved ads of that shape
//                           (Use an existing ad picks from these)
//       opts.onChanged()    after any write, so the host can reread what it shows elsewhere
//       opts.toast(msg, kind)
//
//   HARDCODING (provisional): HC-P-AMS14b-1 W, every word; HC-P-AMS14b-2 the status → pill map (ST).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.2', CSS_VERSION = '1.0.2';
  var SH_ORDER = { banner: 0, sidebar: 1, splash: 2, text: 3 };
  var SHN = { banner: 'Banner', sidebar: 'Sidebar', splash: 'Splash', text: 'Text ad' };
  var W = {                                                                // HC-P-AMS14b-1
    search: 'Search clients', select: 'Select', doneSelecting: 'Done selecting',
    cols: { shape: 'Shape', job: 'Job', what: 'What', why: 'Why', where: 'Where it stands', brief: 'Brief' },
    selAll: 'Select every row shown', selRow: 'Select {what} for {name}',
    actions: 'Actions', actionsFor: 'Actions for {what}, {name}',
    act: { start: 'Start this ad', use: 'Use an existing ad', close: 'Close the request', finish: 'Finish this ad', off: 'Take off the Task list (keep the work)', discard: 'Discard this job' },
    many: { start: 'Start these ads', off: 'Take these off the Task list', discard: 'Discard these jobs', close: 'Close these requests', pick: 'Choose an action' },
    ask: { off: 'Take {no} off the Task list? The work is kept: saved ads and the Canva design stay.', discard: 'Discard {no}? The job closes as discarded. Saved ads and the Canva design are not deleted.',
           close: 'Close this {shape} request? It leaves the publisher’s Portal. No email goes out.', yes: { off: 'Take it off', discard: 'Discard it', close: 'Close it' }, cancel: 'Cancel',
           manyOff: 'Take {n} jobs off the Task list? The work is kept.', manyDiscard: 'Discard {n} jobs? Saved ads and Canva designs are not deleted.', manyClose: 'Close {n} requests? No email goes out.', manyYes: 'Yes, apply' },
    bar: { n: '{n} selected', none: 'Tick the rows to act on.', fits: 'Only actions that fit every selected row are offered.', noFit: 'No one action fits all of these rows. Untick some.', cancel: 'Cancel', apply: 'Apply' },
    what: { pair: '{Shape} \u00b7 to go with the current {from}', sold: '{Shape}', soldN: '{Shape} · {n} sends', fromBrief: '{Shape} · from {no}’s brief', req: '{Shape}', reqNote: '{Shape} · “{note}”',
            proofset: 'Proof set · {n} proofs', proofsetHold: 'Proof set · {n} proofs (+{h} on hold)', one: 'New {shape}', rebuild: 'Rebuild of a {shape}', finished: 'Finished {shape}', text: 'Text ad' },
    why: { pair: 'Has a {from}, no {to}', sold: 'Sold', soldDue: 'Sold · due {due}', request: 'Publisher request', requestBy: 'Publisher request · by {on}', hand: 'Started by you', none: 'Reason not recorded' },
    brief: { done: 'Brief done', none: 'No brief yet' },
    empty: 'Nothing waiting and no open jobs. Space sold with no ad, publisher requests and jobs you start show here.', emptyQ: 'No client matches that search.',
    loading: 'Reading the Task list…', fail: 'The Task list could not be read: {msg}', retry: 'Read again',
    busy: { start: 'Starting {n}…', off: 'Taking off…', discard: 'Discarding…', close: 'Closing…', use: 'Using the ad…' },
    done: { start: '{n} started: each has its number now.', off: '{n} taken off the Task list.', discard: '{n} discarded.', close: '{n} request{s} closed.', use: '{name} now covers the {shape}.', useCur: '{name} is now the current {shape}.' },
    failed: '{n} not done: {msg}',
    use: { head: 'Use an existing ad', sub: '{name} · {shape}', none: '{name} has no approved {shape} to use. Start a new one instead.', cur: 'Running now', ready: 'Approved for future use', go: 'Use this ad', cancel: 'Cancel', note: 'The ad you pick covers this {why} and becomes the current {shape}.' }
  };
  var ST = {                                                               // HC-P-AMS14b-2 · job status → where it stands
    waiting: ['Waiting to start', 'w'], started: ['Started', 'p'], in_canva: ['In Canva', 'p'], saved: ['Saved, not sent', 'p'],
    out: ['With the publisher', 'o'], answered: ['Answer in', 'a'], authorized: ['Authorized · to finish', 'a'], approved: ['Approved', 'k'], closed: ['Closed', 'k']
  };
  var CHEV = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var TICK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12.5l3 3 5-6"/></svg>';
  var DONE = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" fill="none"/></svg>';
  var OPEN = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
  var LOUPE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function month(v) { var m = /^(\d{4})-(\d{2})/.exec(String(v || '')); if (!m) return ''; return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }); }
  function day(v) { var d = new Date(v || ''); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }

  function mount(node, opts) {
    opts = opts || {};
    var S = { loading: true, err: '', waiting: [], jobs: [], q: '', sel: false, picked: {}, menu: '', ask: '', bar: { act: '', asking: false }, busy: '', use: null };
    var root = document.createElement('div'); root.className = 'ix-tl'; node.innerHTML = ''; node.appendChild(root);
    function toast(m, k) { if (opts.toast) opts.toast(m, k); else if (window.IxToast) IxToast.show(m, k === 'err' ? 'error' : k); else console.log('[ix-task-list]', m); }
    function api(p, o) { return opts.api(p, o || {}); }

    // ── rows ──
    function rowsAll() {
      var jobs = S.jobs.map(function (j) { return { type: 'job', key: 'job|' + j.id, id: j.id, customerId: j.customer_id, customer: j.customer || '', shape: j.shape, job: j }; });
      var openBanner = {}; S.jobs.forEach(function (j) { if (j.shape === 'banner') openBanner[j.customer_id] = j; });
      var wait = S.waiting.map(function (w) { var r = Object.assign({}, w); if (w.shape === 'sidebar' && openBanner[w.customerId]) r.briefFrom = openBanner[w.customerId]; return r; });
      var all = jobs.concat(wait), q = S.q.trim().toLowerCase();
      if (q) all = all.filter(function (r) { return String(r.customer).toLowerCase().indexOf(q) > -1; });
      all.sort(function (a, b) {
        return String(a.customer).localeCompare(String(b.customer), 'en', { sensitivity: 'base' }) || (SH_ORDER[a.shape] - SH_ORDER[b.shape]) ||
          ((a.type === 'job' ? 0 : 1) - (b.type === 'job' ? 0 : 1)) || String((b.job || {}).created_at || b.askedAt || '').localeCompare(String((a.job || {}).created_at || a.askedAt || ''));
      });
      return all;
    }
    function byKey(k) { return rowsAll().filter(function (r) { return r.key === k; })[0] || null; }
    function whatOf(r) {
      var sh = SHN[r.shape] || r.shape, low = sh.toLowerCase();
      if (r.type === 'sold' && r.pair && !r.briefFrom) return fill(W.what.pair, { Shape: sh, from: (SHN[r.pair] || r.pair).toLowerCase() });
      if (r.type === 'sold') return r.briefFrom ? fill(W.what.fromBrief, { Shape: sh, no: r.briefFrom.job_no }) : r.count > 1 ? fill(W.what.soldN, { Shape: sh, n: r.count }) : fill(W.what.sold, { Shape: sh });
      if (r.type === 'request') return r.note ? fill(W.what.reqNote, { Shape: sh, note: String(r.note).slice(0, 60) }) : fill(W.what.req, { Shape: sh });
      var j = r.job, ps = (j.proofs || []).filter(function (p) { return p && (p.state === 'sent' || p.state === 'hold'); }), held = ps.filter(function (p) { return p && p.state === 'hold'; }).length, sent = ps.length - held;
      if (ps.length > 1) return held ? fill(W.what.proofsetHold, { n: sent, h: held }) : fill(W.what.proofset, { n: ps.length });
      if (j.kind === 'rebuild') return fill(W.what.rebuild, { shape: low });
      if (j.kind === 'finished') return fill(W.what.finished, { shape: low });
      if (j.kind === 'text' || j.shape === 'text') return W.what.text;
      return fill(W.what.one, { shape: low });
    }
    function whyOf(r) {
      if (r.type === 'sold' && r.pair) return fill(W.why.pair, { from: (SHN[r.pair] || r.pair).toLowerCase(), to: (SHN[r.shape] || r.shape).toLowerCase() });
      if (r.type === 'sold') return r.due ? fill(W.why.soldDue, { due: month(r.due) }) : W.why.sold;
      if (r.type === 'request') return r.wantedBy ? fill(W.why.requestBy, { on: day(r.wantedBy) }) : W.why.request;
      var why = r.job.reason; return why === 'sold' ? W.why.sold : why === 'request' ? W.why.request : why === 'hand' ? W.why.hand : W.why.none;
    }
    function stOf(r) { return r.type === 'job' ? (ST[r.job.status] || [r.job.status, 'p']) : ST.waiting; }
    function actsOf(r) { return r.type === 'job' ? ['finish', 'off', 'discard'] : r.type === 'request' ? ['start', 'use', 'close'] : ['start', 'use']; }
    function manyActsOf(r) { return r.type === 'job' ? ['off', 'discard'] : r.type === 'request' ? ['start', 'close'] : ['start']; }

    // ── draw ──
    function render() {
      var rs = S.loading || S.err ? [] : rowsAll(), h = '';
      h += '<div class="ix-tl-tools"><label class="ix-tl-search">' + LOUPE + '<input type="search" data-tl="q" placeholder="' + esc(W.search) + '" value="' + esc(S.q) + '" aria-label="' + esc(W.search) + '"></label>' +
        '<button type="button" class="ix-tl-selbtn' + (S.sel ? ' ix-tl-on' : '') + '" data-tl="sel" aria-pressed="' + S.sel + '">' + TICK + '<span>' + esc(S.sel ? W.doneSelecting : W.select) + '</span></button></div>';
      h += '<div class="ix-tl-tbl' + (S.sel ? ' ix-tl-sel' : '') + '" role="table">';
      var vis = rs.filter(function (r) { return true; }), allOn = vis.length && vis.every(function (r) { return S.picked[r.key]; });
      h += '<div class="ix-tl-row ix-tl-th" role="row">' + (S.sel ? '<span class="ix-tl-cb"><input type="checkbox" data-tl="all"' + (allOn ? ' checked' : '') + ' aria-label="' + esc(W.selAll) + '"></span>' : '') +
        ['shape', 'job', 'what', 'why', 'where', 'brief'].map(function (k) { return '<span class="ix-tl-cap" role="columnheader">' + esc(W.cols[k]) + '</span>'; }).join('') + '<span></span></div>';
      if (S.loading) h += '<div class="ix-tl-note">' + esc(W.loading) + '</div>';
      else if (S.err) h += '<div class="ix-tl-note ix-tl-err">' + esc(fill(W.fail, { msg: S.err })) + ' <button type="button" class="ix-tl-link" data-tl="reload">' + esc(W.retry) + '</button></div>';
      else if (!rs.length) h += '<div class="ix-tl-note">' + esc(S.q ? W.emptyQ : W.empty) + '</div>';
      var last = '';
      rs.forEach(function (r) {
        if (r.customer !== last) { last = r.customer; h += '<div class="ix-tl-client">' + esc(r.customer || '(no client name)') + '</div>'; }
        h += rowHTML(r);
      });
      h += '</div>';
      if (S.sel) h += barHTML(rs);
      if (S.use) h += useHTML();
      root.innerHTML = h;
      var mi = root.querySelector('.ix-tl-menu [role="menuitem"]'); if (mi && S.menuFocus) { mi.focus(); S.menuFocus = false; }
    }
    function rowHTML(r) {
      var st = stOf(r), on = !!S.picked[r.key], what = whatOf(r), j = r.job, briefed = j && j.brief;
      var h = '<div class="ix-tl-row' + (on ? ' ix-tl-picked' : '') + '" role="row" data-k="' + esc(r.key) + '">';
      if (S.sel) h += '<span class="ix-tl-cb"><input type="checkbox" data-tl="pick" data-k="' + esc(r.key) + '"' + (on ? ' checked' : '') + ' aria-label="' + esc(fill(W.selRow, { what: what, name: r.customer })) + '"></span>';
      h += '<span><span class="ix-tl-chip ix-tl-c-' + esc(r.shape) + '">' + esc(SHN[r.shape] || r.shape) + '</span></span>';
      h += j ? '<b class="ix-tl-no">' + esc(j.job_no) + '</b>' : '<span class="ix-tl-dash">—</span>';
      h += '<span class="ix-tl-what" title="' + esc(what) + '">' + esc(what) + '</span>';
      h += '<span class="ix-tl-why">' + esc(whyOf(r)) + '</span>';
      h += '<span><span class="ix-tl-pill ix-tl-p-' + st[1] + '" title="' + esc(st[0]) + '">' + esc(st[0]) + '</span></span>';
      h += j ? (briefed ? '<span class="ix-tl-brief ix-tl-bok">' + DONE + esc(W.brief.done) + '</span>' : '<span class="ix-tl-brief ix-tl-bno">' + OPEN + esc(W.brief.none) + '</span>') : '<span class="ix-tl-dash">—</span>';
      h += '<span class="ix-tl-am"><button type="button" class="ix-tl-act' + (S.menu === r.key ? ' ix-tl-on' : '') + '" data-tl="menu" data-k="' + esc(r.key) + '" aria-haspopup="menu" aria-expanded="' + (S.menu === r.key) + '" aria-label="' + esc(fill(W.actionsFor, { what: what, name: r.customer })) + '"' + (S.busy ? ' disabled' : '') + '><span>' + esc(W.actions) + '</span>' + CHEV + '</button>' + (S.menu === r.key ? menuHTML(r) : '') + '</span>';
      return h + '</div>';
    }
    function menuHTML(r) {
      if (S.ask) {
        var no = r.job ? r.job.job_no : '', q = S.ask === 'close' ? fill(W.ask.close, { shape: (SHN[r.shape] || '').toLowerCase() }) : fill(W.ask[S.ask], { no: no });
        return '<span class="ix-tl-menu ix-tl-ask" role="dialog" aria-label="' + esc(q) + '"><span class="ix-tl-q">' + esc(q) + '</span><span class="ix-tl-yn"><button type="button" class="ix-tl-yes" data-tl="yes" data-k="' + esc(r.key) + '">' + esc(W.ask.yes[S.ask]) + '</button><button type="button" class="ix-tl-link" data-tl="no">' + esc(W.ask.cancel) + '</button></span></span>';
      }
      return '<span class="ix-tl-menu" role="menu">' + actsOf(r).map(function (a, i) {
        return '<button type="button" role="menuitem" class="ix-tl-mi' + (i === 0 ? ' ix-tl-first' : '') + (a === 'discard' ? ' ix-tl-danger' : '') + '" data-tl="do" data-a="' + a + '" data-k="' + esc(r.key) + '">' + esc(W.act[a]) + '</button>';
      }).join('') + '</span>';
    }
    function fitActs(rs) {
      var picked = rs.filter(function (r) { return S.picked[r.key]; });
      if (!picked.length) return { picked: picked, acts: [] };
      var acts = manyActsOf(picked[0]).filter(function (a) { return picked.every(function (r) { return manyActsOf(r).indexOf(a) > -1; }); });
      return { picked: picked, acts: acts };
    }
    function barHTML(rs) {
      var f = fitActs(rs), n = f.picked.length, B = S.bar; if (B.act && f.acts.indexOf(B.act) < 0) { B.act = ''; B.asking = false; }
      var left = '<b>' + esc(fill(W.bar.n, { n: n })) + '</b>';
      if (!n) left += '<span class="ix-tl-hint">' + esc(W.bar.none) + '</span>';
      else if (!f.acts.length) left += '<span class="ix-tl-hint">' + esc(W.bar.noFit) + '</span>';
      else if (B.asking) left += '<span class="ix-tl-q">' + esc(fill(B.act === 'off' ? W.ask.manyOff : B.act === 'discard' ? W.ask.manyDiscard : W.ask.manyClose, { n: n })) + '</span>';
      else left += '<span class="ix-tl-pick' + (B.act ? ' ix-tl-chg' : '') + '"><select data-tl="baract" aria-label="' + esc(W.many.pick) + '"><option value="">' + esc(W.many.pick) + '</option>' + f.acts.map(function (a) { return '<option value="' + a + '"' + (B.act === a ? ' selected' : '') + '>' + esc(W.many[a]) + '</option>'; }).join('') + '</select>' + CHEV + '</span><span class="ix-tl-hint">' + esc(W.bar.fits) + '</span>';
      var right = '<button type="button" class="ix-tl-link" data-tl="barcancel">' + esc(W.bar.cancel) + '</button><button type="button" class="ix-tl-apply" data-tl="apply"' + (B.act && n && !S.busy ? '' : ' disabled') + '>' + esc(S.busy || (B.asking ? W.ask.manyYes : W.bar.apply)) + '</button>';
      return '<div class="ix-tl-bar" role="region" aria-label="' + esc(fill(W.bar.n, { n: n })) + '"><span class="ix-tl-l">' + left + '</span><span class="ix-tl-r">' + right + '</span></div>';
    }
    function useHTML() {
      var U = S.use, r = U.row, list = U.list, sh = (SHN[r.shape] || '').toLowerCase();
      var body = !list.length ? '<p class="ix-tl-none">' + esc(fill(W.use.none, { name: r.customer, shape: sh })) + '</p>' :
        '<p class="ix-tl-unote">' + esc(fill(W.use.note, { why: r.type === 'request' ? 'request' : 'sale', shape: sh })) + '</p><div class="ix-tl-ads">' + list.map(function (a) {
          return '<button type="button" class="ix-tl-ad' + (U.pick === a.id ? ' ix-tl-on' : '') + '" data-tl="usepick" data-id="' + esc(a.id) + '" aria-pressed="' + (U.pick === a.id) + '">' + (a.picture ? '<img src="' + esc(a.picture) + '" alt="">' : '<span class="ix-tl-ph"></span>') + '<span class="ix-tl-nm">' + esc(a.name) + '</span><span class="ix-tl-st">' + esc(a.current ? W.use.cur : W.use.ready) + '</span></button>';
        }).join('') + '</div>';
      return '<div class="ix-tl-scrim"><div class="ix-tl-use" role="dialog" aria-modal="true" aria-label="' + esc(W.use.head) + '"><div class="ix-tl-hd"><b>' + esc(W.use.head) + '</b><span>' + esc(fill(W.use.sub, { name: r.customer, shape: SHN[r.shape] })) + '</span></div>' + body +
        '<div class="ix-tl-ft"><button type="button" class="ix-tl-link" data-tl="usecancel">' + esc(W.use.cancel) + '</button><button type="button" class="ix-tl-apply" data-tl="usego"' + (U.pick && !S.busy ? '' : ' disabled') + '>' + esc(S.busy || W.use.go) + '</button></div></div></div>';
    }

    // ── actions ──
    function itemOf(r) { return r.type === 'job' ? { type: 'job', id: r.id, key: r.key } : r.type === 'request' ? { type: 'request', id: r.requestId, key: r.key } : { type: 'sold', key: r.key, customerId: r.customerId, shape: r.shape, obligationIds: r.obligationIds || [] }; }
    function tasksAction(action, rows, extra) {
      return api('/tasks/action', { method: 'POST', body: Object.assign({ publisher: opts.publisher, action: action, items: rows.map(itemOf) }, extra || {}), label: W.busy[action === 'take-off' ? 'off' : action === 'close-request' ? 'close' : action === 'use-ad' ? 'use' : 'discard'] || '' })
        .then(function (r) { var j = r.json || {}; if (!r.status || r.status >= 500 || (!j.done && !j.failed)) throw new Error(j.error || ('HTTP ' + r.status)); return j; });
    }
    function report(kind, j, n) {
      var ok = (j.done || []).length, bad = j.failed || [];
      if (ok) toast(fill(W.done[kind], { n: ok, s: ok === 1 ? '' : 's' }), 'ok');
      if (bad.length) toast(fill(W.failed, { n: bad.length, msg: bad[0].error }), 'err');
    }
    function after() { S.busy = ''; S.menu = ''; S.ask = ''; S.bar = { act: '', asking: false }; S.picked = {}; if (opts.onChanged) opts.onChanged(); return load(); }
    function removeRows(kind, rows) {
      var act = kind === 'off' ? 'take-off' : kind === 'discard' ? 'discard' : 'close-request';
      S.busy = W.busy[kind]; render();
      return tasksAction(act, rows).then(function (j) { report(kind, j, rows.length); return after(); }, function (e) { S.busy = ''; toast(fill(W.failed, { n: rows.length, msg: e.message }), 'err'); render(); });
    }
    function startMany(rows) {
      S.busy = fill(W.busy.start, { n: rows.length }); render();
      var ok = 0, bad = [];
      return rows.reduce(function (p, r) {
        return p.then(function () {
          var body = { publisher: opts.publisher, customer: r.customerId, shape: r.shape, reason: r.type === 'request' ? 'request' : 'sold', source: 'task list',
            links: r.type === 'request' ? [{ kind: 'request', ref: r.requestId }] : (r.obligationIds || []).map(function (id) { return { kind: 'obligation', ref: id }; }) };
          if (r.briefFrom) body.briefFrom = r.briefFrom.id;
          return api('/jobs/start', { method: 'POST', body: body, label: 'Starting ' + r.customer }).then(function (x) { if (x.ok && x.json && x.json.job) ok++; else bad.push((x.json && x.json.error) || ('HTTP ' + x.status)); });
        });
      }, Promise.resolve()).then(function () {
        if (ok) toast(fill(W.done.start, { n: ok }), 'ok');
        if (bad.length) toast(fill(W.failed, { n: bad.length, msg: bad[0] }), 'err');
        return after();
      });
    }
    function useOpen(r) {
      var list = (opts.adsFor ? opts.adsFor(r.customerId, r.shape) : []) || [];
      S.use = { row: r, list: list, pick: list.length === 1 ? list[0].id : '' }; S.menu = ''; render();
    }
    function useGo() {
      var U = S.use; if (!U || !U.pick) return;
      var r = U.row, ad = U.list.filter(function (a) { return a.id === U.pick; })[0] || {};
      S.busy = W.busy.use; render();
      tasksAction('use-ad', [r], { adId: U.pick }).then(function (j) {
        if ((j.failed || []).length) throw new Error(j.failed[0].error);
        if (ad.current) { toast(fill(W.done.use, { name: ad.name, shape: (SHN[r.shape] || '').toLowerCase() }), 'ok'); return; }
        return api('/ads/' + encodeURIComponent(U.pick) + '/decide', { method: 'POST', body: { publisher: opts.publisher, shape: r.shape, action: 'make-current', as: 'inbxify' }, label: 'Making it current' })
          .then(function (x) { if (!x.ok) throw new Error((x.json && x.json.error) || ('HTTP ' + x.status)); toast(fill(W.done.useCur, { name: ad.name, shape: (SHN[r.shape] || '').toLowerCase() }), 'ok'); });
      }).then(function () { S.use = null; return after(); }, function (e) { S.busy = ''; toast(fill(W.failed, { n: 1, msg: e.message }), 'err'); render(); });
    }
    function doAct(a, r) {
      if (a === 'start') { S.menu = ''; render(); if (opts.onStart) opts.onStart(r); return; }
      if (a === 'finish') { S.menu = ''; render(); if (opts.onFinish) opts.onFinish(r.job); return; }
      if (a === 'use') { useOpen(r); return; }
      S.ask = a; render();                                                 // off, discard, close: ask first
    }

    // ── events ──
    function closeMenu() { if (S.menu) { S.menu = ''; S.ask = ''; render(); } }
    function onClick(e) {
      var t = e.target.closest('[data-tl]');
      if (!t || !root.contains(t)) { if (S.menu && !e.target.closest('.ix-tl-menu')) closeMenu(); return; }
      var k = t.getAttribute('data-tl'), key = t.getAttribute('data-k'), r = key ? byKey(key) : null;
      if (k === 'sel') { S.sel = !S.sel; S.picked = {}; S.bar = { act: '', asking: false }; S.menu = ''; render(); return; }
      if (k === 'menu') { S.menu = S.menu === key ? '' : key; S.ask = ''; S.menuFocus = !!S.menu; render(); return; }
      if (k === 'do' && r) { doAct(t.getAttribute('data-a'), r); return; }
      if (k === 'yes' && r) { var a = S.ask; S.ask = ''; removeRows(a, [r]); return; }
      if (k === 'no') { S.ask = ''; render(); return; }
      if (k === 'reload') { load(); return; }
      if (k === 'barcancel') { S.picked = {}; S.bar = { act: '', asking: false }; render(); return; }
      if (k === 'apply') {
        var f = fitActs(rowsAll()), B = S.bar; if (!B.act || !f.picked.length) return;
        if (B.act === 'start') { startMany(f.picked); return; }
        if (!B.asking) { B.asking = true; render(); return; }
        removeRows(B.act, f.picked); return;
      }
      if (k === 'usepick') { S.use.pick = t.getAttribute('data-id'); render(); return; }
      if (k === 'usecancel') { S.use = null; render(); return; }
      if (k === 'usego') { useGo(); return; }
    }
    function onChange(e) {
      var t = e.target, k = t.getAttribute && t.getAttribute('data-tl'); if (!k) return;
      if (k === 'pick') { var key = t.getAttribute('data-k'); if (t.checked) S.picked[key] = true; else delete S.picked[key]; S.bar.asking = false; render(); return; }
      if (k === 'all') { var on = t.checked; S.picked = {}; if (on) rowsAll().forEach(function (r) { S.picked[r.key] = true; }); S.bar.asking = false; render(); return; }
      if (k === 'baract') { S.bar.act = t.value; S.bar.asking = false; render(); return; }
    }
    function onInput(e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-tl') === 'q') { S.q = t.value; var pos = t.selectionStart; render(); var q = root.querySelector('[data-tl="q"]'); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (x) {} } } }
    function onKey(e) { if (e.key === 'Escape') { if (S.use && !S.busy) { S.use = null; render(); } else closeMenu(); } }
    function onDoc(e) { if (S.menu && !root.contains(e.target)) closeMenu(); }
    root.addEventListener('click', onClick); root.addEventListener('change', onChange); root.addEventListener('input', onInput); root.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc, true);

    // ── data ──
    var loadSeq = 0;
    function load() {
      var me = ++loadSeq; S.err = ''; if (!S.jobs.length && !S.waiting.length) S.loading = true; render();
      return api('/tasks?publisher=' + encodeURIComponent(opts.publisher || ''), { label: W.loading }).then(function (r) {
        if (me !== loadSeq) return;
        if (!r.ok || !r.json) throw new Error((r.json && r.json.error) || ('HTTP ' + r.status));
        S.waiting = r.json.waiting || []; S.jobs = r.json.jobs || []; S.loading = false;
        var keys = {}; rowsAll().forEach(function (x) { keys[x.key] = 1; }); Object.keys(S.picked).forEach(function (k) { if (!keys[k]) delete S.picked[k]; });
        render();
      }).catch(function (e) { if (me !== loadSeq) return; S.loading = false; S.err = (e && e.message) || String(e); render(); });
    }
    load();
    return {
      refresh: load,
      rows: function () { return rowsAll(); },
      jobs: function () { return S.jobs.slice(); },
      destroy: function () { document.removeEventListener('click', onDoc, true); node.innerHTML = ''; }
    };
  }
  window.IxTaskList = { VERSION: VERSION, CSS_VERSION: CSS_VERSION, mount: mount, words: W };
})();
