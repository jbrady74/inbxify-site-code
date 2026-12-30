// quill-launch-v1.0.0.js
// ============================================================
// INBXIFY — Quill · FROM COVERAGE TO SIGNED: launch list, final counts, order form, checklist
//
// v1.0.0 (30 Dec 2026, Quill Reorganization S1). Jeff, 30 Dec (voice), four screens on a publisher's page:
//   · LAUNCH LIST (Coverage). Pick a saved scenario, tick the newsletters that launch now, mark it final. The rest wait. If the
//     scenario changes after that, the screen says so, because the counts asked for no longer match.
//   · FINAL COUNTS (Coverage). The email to the list vendor asking for final post-hygiene counts, by newsletter, with every zip and
//     carrier route; copied by hand, never opened in an email program (his 11 Dec rule). Then one box a newsletter for the count
//     that comes back. A newsletter under the inboxes a send needs (Settings, 8,000) is flagged.
//   · ORDER FORM (Proposal). One product of two: weekly newsletter with website, or website. A publisher who takes the newsletter is
//     never charged separately for the website. Titles come from the launch list. Print opens a clean page to print or save as PDF.
//   · CHECKLIST (Onboarding). The five steps the publisher goes through, ticked by hand, each with its date.
//   · ORDER FORM PRICES (Settings): prices(el). One set for every publisher.
//   Every screen saves on the house gold rail; a changed box has the gold border; Cancel puts it back.
//   STORAGE (ix-prospect, no change): settings key launch-<prospect id> = { list, counts, order, check }; key offer = the prices.
//     The Worker does not know launch-<id>, so deleting a prospect leaves it behind, unread (as sales-<id>).
//   USED BY quill-prospecting v1.1.0 and quill-shelf v1.0.0. It sets QuillLaunch.host = { scenarios(P), source(P) }.
//   Companions: quill-launch-v1.0.0.css, ix-save-rail v1.0.3. No Make scenario.
//   HARDCODING (provisional): HC-P-QRO-4 OFFER, the starting prices (Jeff, 30 Dec; editable in Settings); HC-P-QRO-5 STEPS, the checklist;
//   HC-P-QRO-6 the words of the vendor email and the order form; HC-P-QPD1-2 the ix-prospect address default.
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.0';
  var QC = window.QUILL_CONFIG || {}, URL0 = String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '');   // HC-P-QPD1-2
  var OFFER = { send: 435, sends: 4, ads: 3, site: 500, siteMore: 400, startup: 500, inboxes: 8000 };                                    // HC-P-QRO-4
  var OFFER_F = [['send', 'Newsletter with website', 'a send, for each title', '$'], ['sends', 'Sends', 'a month', ''], ['ads', 'Ads', 'an issue, at most', ''],
    ['site', 'Website', 'a month, first title', '$'], ['siteMore', 'Website, each title after', 'a month', '$'], ['startup', 'Startup fee', 'a title, once', '$'], ['inboxes', 'Inboxes a send needs', 'flags a newsletter below it', '']];
  var STEPS = [                                                                                                                          // HC-P-QRO-5
    ['Brand', [['logo', 'Logo files, brand colors and fonts'], ['layout', 'A sample of the print layout'], ['design', 'Colors and design approved']]],
    ['Audience', [['towns', 'Towns and zips confirmed for each title'], ['schedule', 'Print schedule, and how issues are named']]],
    ['Content', [['pdf', 'Latest print PDF, in the highest resolution they have'], ['back', 'The past year of print issues'], ['events', 'Events: wanted or not, and whether we may take them from the PDF'], ['homes', 'Real estate: wanted or not, and whether we may take it from the PDF'], ['approver', 'Who approves each issue']]],
    ['Advertisers', [['who', 'Who starts in the newsletter, and who sells'], ['ads', 'Finished ads for the first month']]],
    ['Web address and contact', [['web', 'Their web address, and who can forward it'], ['contact', 'One day-to-day contact']]],
    ['First issue', [['plan', 'First month planned and locked by both sides'], ['test', 'Test email sent and approved']]]
  ];
  var S = {}, F = { base: null, work: null, at: '', err: '', raw: {}, busy: false, msg: '', bad: false, el: null, wait: null }, host = null;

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
  function write(key, at, v) {                   // never over another window's save; read back what was stored
    return setting(key).then(function (now) {
      if ((now.updatedAt || '') !== at) throw new Error('Another window saved this after the page was read. Reload the page to see it.');
      return setting(key, v);
    }).then(function () { return setting(key); }).then(function (back) { if (JSON.stringify(back.value) !== JSON.stringify(v)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.'); return back; });
  }

  // ── helpers ──────────────────────────────────────────────
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(n) { return (Number(n) || 0).toLocaleString('en-US'); }
  function usd(n) { return '$' + (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function msg(e) { return (e && e.message) || String(e); }
  function today() { var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function day(d) { var x = d ? new Date(d + 'T12:00') : null; return !x || isNaN(x) ? '' : x.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); }
  function many(n, one, more) { return fmt(n) + ' ' + (n === 1 ? one : more); }

  // ── one publisher ────────────────────────────────────────
  function norm(v) { v = copy(v || {}); return { list: v.list || { sc: '', items: [], final: '' }, counts: v.counts || {}, order: v.order || { product: '', start: '' }, check: v.check || {} }; }
  function get(P) {
    var s = S[P.id];
    if (!s) { s = S[P.id] = { P: P, base: null, work: null, at: '', raw: {}, busy: false, msg: '', bad: false, err: '' };
      Promise.all([setting('launch-' + P.id), offer()]).then(function (a) { s.at = a[0].updatedAt || ''; s.base = norm(a[0].value); s.work = copy(s.base); }, function (e) { s.err = msg(e); }).then(function () { paint(s); }); }
    s.P = P; return s;
  }
  function offer() { if (!F.wait) F.wait = setting('offer').then(function (j) { F.at = j.updatedAt || ''; F.base = Object.assign({}, OFFER, j.value || {}); F.work = copy(F.base); }, function (e) { F.wait = null; F.err = msg(e); throw e; }); return F.wait; }
  function dirty(pid, view) {                    // with a view: only that tool, for the mark beside its name
    var s = S[pid]; if (!s || !s.base) return false;
    if (view) return (view === 'counts' && !!Object.keys(s.raw).length) || !same(s.base[view], s.work[view]);
    return !!(Object.keys(s.raw).length || !same(s.base, s.work));
  }
  function scens(s) { return (host && host.scenarios(s.P)) || []; }
  function scen(s) { return scens(s).filter(function (x) { return x.id === s.work.list.sc; })[0] || null; }
  function sig(n) { return n.places.map(function (p) { return p.zip + ':' + p.routes.join('+'); }).sort().join(','); }
  function chosen(s) {                           // the launch list with the live coverage beside it
    var sc = scen(s); return s.work.list.items.map(function (i) { var n = sc && sc.newsletters.filter(function (x) { return x.id === i.id; })[0]; return { id: i.id, name: n ? n.name : i.name, live: n || null, changed: !!(s.work.list.final && (!n || sig(n) !== i.sig)) }; });
  }
  function drift(s) { return chosen(s).filter(function (c) { return c.changed; }); }

  // ── painting ─────────────────────────────────────────────
  function html(P, view) { var s = get(P); s.view = view; return '<div id="qla" class="qla" data-qla-root data-p="' + esc(P.id) + '">' + inner(s) + '</div>'; }
  function paint(s) {
    var e = document.getElementById('qla'); if (!e || e.getAttribute('data-p') !== s.P.id) return;
    var f = document.activeElement, id = f && e.contains(f) && f.id; e.innerHTML = inner(s);
    if (id && (f = document.getElementById(id))) f.focus();
  }
  function inner(s) {
    if (s.err) return '<div class="qla-warn"><b>This could not be read.</b> ' + esc(s.err) + ' <button type="button" class="qla-lk" data-qla="reload">Read again</button></div>';
    if (!s.base) return '<div class="qla-m">Reading…</div>';
    return ({ list: vList, counts: vCounts, order: vOrder, check: vCheck }[s.view] || vList)(s) + '<div id="qla-rail">' + rail(s) + '</div>';
  }
  function rail(s) {
    if (!s.busy && !dirty(s.P.id) && !s.msg) return '';
    var bad = Object.keys(s.raw).length;
    if (!dirty(s.P.id) && !s.busy) return '<div class="qla-said' + (s.bad ? ' qla-bad' : '') + '" role="status">' + esc(s.msg) + '</div>';
    return window.IxSaveRail ? window.IxSaveRail.html({ key: 'qla', attr: 'data-qla', note: s.msg ? esc(s.msg) : bad ? '<b>A box outlined in red is not a number.</b>' : '<b>Not saved yet</b> for ' + esc(s.P.name) + '.',
      cancel: { label: 'Cancel changes', act: 'cancel', disabled: s.busy }, save: { label: s.busy ? 'Saving…' : 'Save', act: 'save', disabled: s.busy || !!bad } }) : '';
  }
  function setc(a, b) { return same(a, b) ? '' : ' set'; }
  function vList(s) {
    var L = s.work.list, B = s.base.list, all = scens(s), sc = scen(s);
    if (!all.length) return '<p class="qla-m">No saved scenario yet. Build one on the Scenarios screen: it is what this list picks from.</p>';
    var h = '<div class="qla-row"><label for="qla-sc">Scenario</label><select id="qla-sc" class="qla-in' + setc(L.sc, B.sc) + '" data-qla-in="sc"><option value="">Pick a scenario</option>' + all.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === L.sc ? ' selected' : '') + '>' + esc(x.label) + '</option>'; }).join('') + '</select></div>';
    if (!L.sc) return h;
    if (!sc) return h + '<div class="qla-warn">The scenario this list was made from is gone. Pick another.</div>';
    var ch = drift(s); if (ch.length) h += '<div class="qla-warn"><b>Coverage changed after this list was marked final:</b> ' + ch.map(function (c) { return esc(c.name); }).join(', ') + '. Mark it final again, then ask for new counts.</div>';
    var on = {}, was = {}, tot = 0; L.items.forEach(function (i) { on[i.id] = 1; }); B.items.forEach(function (i) { was[i.id] = 1; });
    h += '<table class="qla-t"><thead><tr><th style="width:44px"><span class="qla-sr">Launch now</span></th><th>Newsletter</th><th class="n">Zips</th><th class="n">Carrier routes</th><th class="n">Post-hygiene (plan)</th><th></th></tr></thead><tbody>' + sc.newsletters.map(function (n) {
      if (on[n.id]) tot += n.emails;
      return '<tr><td><input type="checkbox" id="qla-n-' + esc(n.id) + '" class="qla-ck' + (!!on[n.id] !== !!(was[n.id] && B.sc === L.sc) ? ' set' : '') + '" data-qla-in="nl" data-id="' + esc(n.id) + '"' + (on[n.id] ? ' checked' : '') + '></td><td><label for="qla-n-' + esc(n.id) + '">' + esc(n.name) + '</label></td><td class="n">' + n.zips + '</td><td class="n">' + (n.routes || '—') + '</td><td class="n"><b>' + fmt(n.emails) + '</b></td><td>' + low(n.emails) + '</td></tr>'; }).join('') + '</tbody></table>';
    h += '<div class="qla-sum"><b>' + L.items.length + ' of ' + sc.newsletters.length + '</b> launch now, ' + fmt(tot) + ' emails in all.</div>';
    return h + '<label class="qla-final' + setc(L.final, B.final) + '"><input type="checkbox" data-qla-in="final"' + (L.final ? ' checked' : '') + (L.items.length ? '' : ' disabled') + '> <b>Final: the publisher agrees</b>' + (L.final ? ' <span class="qla-m">since ' + esc(day(L.final)) + '</span>' : '') + '</label>';
  }
  function low(n) { return n < F.base.inboxes ? '<span class="qla-low">Under ' + fmt(F.base.inboxes) + '</span>' : ''; }
  function vCounts(s) {
    var L = s.base.list;
    if (!L.final) return '<p class="qla-m">Mark the Launch list final and save it first. The email to the vendor is written from it.</p>';
    var ch = drift(s), C = chosen(s), m = mail(s), h = '';
    if (ch.length) h += '<div class="qla-warn"><b>Coverage changed after the Launch list was marked final:</b> ' + ch.map(function (c) { return esc(c.name); }).join(', ') + '. Go back and mark it final again before you send this.</div>';
    h += '<h3 class="qla-h">1. Ask for the counts</h3><div class="qla-mail"><div class="qla-mr"><span>Subject</span><b>' + esc(m.subject) + '</b><button type="button" class="qpf-btn ghost" data-qla="copy" data-v="subject">Copy</button></div>' +
      '<div class="qla-mr qla-top"><span>Message</span><pre>' + esc(m.body) + '</pre><button type="button" class="qpf-btn ghost" data-qla="copy" data-v="body">Copy</button></div></div>';
    h += '<h3 class="qla-h">2. Enter what comes back</h3><table class="qla-t"><thead><tr><th>Newsletter</th><th class="n">Plan</th><th class="n">Final count</th><th class="n">Difference</th><th></th></tr></thead><tbody>' + C.map(function (c) {
      var k = 'c:' + c.id, v = s.work.counts[c.id], raw = s.raw[k], plan = c.live ? c.live.emails : 0;
      return '<tr><td><label for="qla-c-' + esc(c.id) + '">' + esc(c.name) + '</label></td><td class="n">' + fmt(plan) + '</td><td class="n"><input id="qla-c-' + esc(c.id) + '" class="qla-in qla-num' + (raw !== undefined ? ' bad' : setc(v || 0, s.base.counts[c.id] || 0)) + '" inputmode="numeric" autocomplete="off" data-qla-in="count" data-id="' + esc(c.id) + '" value="' + esc(raw !== undefined ? raw : v ? fmt(v) : '') + '"></td>' +
        '<td class="n" data-diff="' + esc(c.id) + '">' + diff(v, plan) + '</td><td data-low="' + esc(c.id) + '">' + (v ? low(v) : '') + '</td></tr>'; }).join('') + '</tbody></table>';
    return h;
  }
  function diff(v, plan) { return v ? (v >= plan ? '+' : '−') + fmt(Math.abs(v - plan)) : ''; }
  function mail(s) {                                                                                                                     // HC-P-QRO-6
    var C = chosen(s), src = (host && host.source(s.P)) || {};
    return { subject: 'Final counts for ' + s.P.name + ': ' + many(C.length, 'newsletter', 'newsletters'),
      body: 'Hello,\n\nPlease send final post-hygiene counts for ' + s.P.name + '. There ' + (C.length === 1 ? 'is 1 newsletter' : 'are ' + C.length + ' newsletters') + ' below, each with its own area.' + (src.audience ? '\n\nAudience: ' + src.audience : '') + '\n\n' +
        C.map(function (c) { return c.name + '\n' + (c.live ? c.live.places.map(function (p) { return '  ' + p.zip + (p.town ? ' ' + p.town : '') + ': ' + (p.routes.length ? (p.routes.length === 1 ? 'carrier route ' : 'carrier routes ') + p.routes.join(', ') : 'whole zip'); }).join('\n') : '  (no longer in the scenario)'); }).join('\n\n') +
        '\n\nFor each newsletter, please give one total that counts each email address once, and the date the count was pulled.\n\nThank you' };
  }
  function vOrder(s) {
    var O = s.work.order, B = s.base.order, p = F.base, C = chosen(s), t = total(s);
    var card = function (k, name, lines, price) { var on = O.product === k; return '<label class="qla-prod' + (on ? ' on' : '') + (on && B.product !== k ? ' set' : '') + '"><input type="radio" name="qla-prod" data-qla-in="product" value="' + k + '"' + (on ? ' checked' : '') + '><b>' + name + '</b><span class="qla-price">' + price + '</span>' + lines.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</label>'; };
    var h = '<div class="qla-prods">' + card('newsletter', 'Weekly newsletter with website', [usd(p.send * p.sends) + ' a month for each title', many(p.sends, 'send', 'sends') + ' a month, up to ' + many(p.ads, 'ad', 'ads') + ' an issue', 'Website included'], usd(p.send) + ' a send') +
      card('website', 'Website', ['First title. ' + usd(p.siteMore) + ' a month for each one after', 'No newsletter'], usd(p.site) + ' a month') + '</div>';
    h += '<div class="qla-row"><label for="qla-start">Start date</label><input type="date" id="qla-start" class="qla-in' + setc(O.start, B.start) + '" data-qla-in="start" value="' + esc(O.start) + '"></div>';
    if (!C.length) return h + '<p class="qla-m">No titles yet. They come from the Launch list on Coverage.</p>';
    h += '<table class="qla-t"><thead><tr><th>Titles</th><th class="n">Inboxes a send</th></tr></thead><tbody>' + C.map(function (c) { return '<tr><td>' + esc(c.name) + '</td><td class="n">' + (O.product === 'website' ? '—' : s.base.counts[c.id] ? fmt(s.base.counts[c.id]) : '<span class="qla-low">Final count missing</span>') + '</td></tr>'; }).join('') + '</tbody></table>';
    if (t) h += '<div class="qla-sum"><b>' + usd(t.month) + ' a month</b> for ' + many(C.length, 'title', 'titles') + ', and <b>' + usd(t.startup) + '</b> to start.</div>';
    var need = !O.product ? 'Pick a product first.' : !O.start ? 'Add a start date first.' : dirty(s.P.id) ? 'Save first.' : '';
    return h + '<div class="qla-acts"><button type="button" class="qpf-btn" data-qla="print"' + (need ? ' disabled' : '') + '>Open to print</button><span class="qla-m">' + (need || 'Opens a clean page to print or save as PDF. It carries no legal terms: the standard agreement is not written yet.') + '</span></div>';
  }
  function total(s) { var O = s.work.order, p = F.base, n = s.work.list.items.length; if (!n || !O.product) return null; return { month: O.product === 'newsletter' ? n * p.send * p.sends : p.site + (n - 1) * p.siteMore, startup: n * p.startup }; }
  function vCheck(s) {
    var n = 0, d = 0, h = STEPS.map(function (g, x) {
      var done = g[1].filter(function (i) { return s.work.check[i[0]]; }).length; n += g[1].length; d += done;
      return '<fieldset class="qla-g"><legend>' + (x + 1) + '. ' + esc(g[0]) + '<span class="qla-m">' + done + ' of ' + g[1].length + '</span></legend>' + g[1].map(function (i) {
        var at = s.work.check[i[0]]; return '<label class="qla-item' + setc(at || '', s.base.check[i[0]] || '') + '"><input type="checkbox" data-qla-in="check" data-id="' + i[0] + '"' + (at ? ' checked' : '') + '><span>' + esc(i[1]) + '</span><span class="qla-m">' + (at ? esc(day(at)) : '') + '</span></label>'; }).join('') + '</fieldset>'; }).join('');
    return '<div class="qla-sum"><b>' + d + ' of ' + n + '</b> done. You tick these; the publisher’s own version in the portal is not built yet.</div>' + h;
  }

  // ── the printed order form ───────────────────────────────
  function print(s) {
    var O = s.base.order, p = F.base, C = chosen(s), t = total(s), nl = O.product === 'newsletter', w = window.open('', '_blank');
    if (!w) { s.msg = 'The browser blocked the new page. Allow pop-ups for this site and press it again.'; s.bad = true; paint(s); return; }
    var box = function (on, name, lines) { return '<div class="p' + (on ? ' on' : '') + '"><b>' + (on ? '☒' : '☐') + ' ' + name + '</b>' + lines.map(function (l) { return '<div>' + l + '</div>'; }).join('') + '</div>'; };
    w.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Order form, ' + esc(s.P.name) + '</title><style>@page{size:letter;margin:.75in}body{font:11pt/1.5 Arial,Helvetica,sans-serif;color:#22252B;max-width:7in;margin:24px auto}h1{font:400 26pt Georgia,serif;margin:0}.top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #22252B;padding-bottom:10px;margin-bottom:18px}.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0}.p{border:1px solid #999;padding:12px 14px}.p.on{border:2px solid #22252B}table{width:100%;border-collapse:collapse;margin:0 0 16px}th,td{text-align:left;padding:7px 4px;border-bottom:1px solid #ccc}.n{text-align:right}.sg{display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:44px}.sg div{border-top:1px solid #22252B;padding-top:6px;margin-top:34px}@media print{body{margin:0}}</style></head><body>' +
      '<div class="top"><h1>Order form</h1><b>inbxify</b></div><div><b>' + esc(s.P.name) + '</b></div><div>Start date: ' + esc(day(O.start)) + '</div>' +
      '<div class="two">' + box(nl, 'Weekly newsletter with website', [usd(p.send) + ' a send for each title', many(p.sends, 'send', 'sends') + ' a month, up to ' + many(p.ads, 'ad', 'ads') + ' an issue', 'Website included']) + box(!nl, 'Website', [usd(p.site) + ' a month for the first title', usd(p.siteMore) + ' a month for each one after']) + '</div>' +
      '<table><tr><th>Titles</th>' + (nl ? '<th class="n">Inboxes a send</th>' : '') + '</tr>' + C.map(function (c) { return '<tr><td>' + esc(c.name) + '</td>' + (nl ? '<td class="n">' + (s.base.counts[c.id] ? fmt(s.base.counts[c.id]) : '') + '</td>' : '') + '</tr>'; }).join('') + '</table>' +
      '<table><tr><td>Each month</td><td class="n"><b>' + usd(t.month) + '</b></td></tr><tr><td>Startup fee, once (' + usd(p.startup) + ' a title)</td><td class="n"><b>' + usd(t.startup) + '</b></td></tr></table>' +
      '<div class="sg"><section><b>' + esc(s.P.name) + '</b><div>Signature</div><div>Name and title</div><div>Date</div></section><section><b>inbxify</b><div>Signature</div><div>Name and title</div><div>Date</div></section></div></body></html>');
    w.document.close();
  }

  // ── clicks and typing ────────────────────────────────────
  function mine(e) { var r = e.target.closest && e.target.closest('#qla'); return r ? S[r.getAttribute('data-p')] : null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qla]'); if (!b || b.disabled) return; var a = b.getAttribute('data-qla'), s = mine(e);
    if (b.closest('#qlf')) return pClick(a);
    if (!s) return;
    if (a === 'reload') { delete S[s.P.id]; s = get(s.P); s.view = s.view || 'list'; paint(s); }
    else if (a === 'cancel') { s.work = copy(s.base); s.raw = {}; s.msg = ''; paint(s); }
    else if (a === 'save') save(s);
    else if (a === 'print') print(s);
    else if (a === 'copy') { var m = mail(s), k = b.getAttribute('data-v'); navigator.clipboard.writeText(m[k]).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 2000); }, function () { b.textContent = 'Not copied'; }); }
  });
  function save(s) {
    if (s.busy || Object.keys(s.raw).length) return; var v = copy(s.work); s.busy = true; s.msg = ''; paint(s);
    write('launch-' + s.P.id, s.at, v).then(function (j) { s.at = j.updatedAt || ''; s.base = norm(j.value); s.work = copy(s.base); s.bad = false; s.msg = 'Saved.'; setTimeout(function () { if (s.msg === 'Saved.') { s.msg = ''; paint(s); } }, 4000); }, function (e) { s.bad = true; s.msg = 'Not saved. ' + msg(e); }).then(function () { s.busy = false; paint(s); });
  }
  function onIn(e) {
    var t = e.target, k = t.getAttribute && t.getAttribute('data-qla-in'); if (!k) return; if (k === 'price') return pInput(t);
    var s = mine(e); if (!s || !s.work || s.busy) return; var W = s.work, id = t.getAttribute('data-id'); s.msg = '';
    if (k === 'count') {
      if (e.type !== 'input') return; var x = t.value.replace(/[,\s]/g, ''), ok = x === '' || /^\d{1,7}$/.test(x);
      if (ok) { delete s.raw['c:' + id]; if (+x) W.counts[id] = +x; else delete W.counts[id]; } else s.raw['c:' + id] = t.value;
      t.classList.toggle('bad', !ok); t.classList.toggle('set', ok && (W.counts[id] || 0) !== (s.base.counts[id] || 0));
      var c = chosen(s).filter(function (y) { return y.id === id; })[0], r = document.getElementById('qla'), v = W.counts[id];
      r.querySelector('[data-diff="' + id + '"]').textContent = ok ? diff(v, c && c.live ? c.live.emails : 0) : ''; r.querySelector('[data-low="' + id + '"]').innerHTML = ok && v ? low(v) : '';
      document.getElementById('qla-rail').innerHTML = rail(s); return;
    }
    if (e.type !== 'change') return;
    var L = W.list, sc;
    if (k === 'sc') { L.sc = t.value; L.items = t.value === s.base.list.sc ? copy(s.base.list.items) : []; L.final = t.value === s.base.list.sc ? s.base.list.final : ''; }
    else if (k === 'nl') { sc = scen(s); if (t.checked) L.items.push(snap(sc.newsletters.filter(function (n) { return n.id === id; })[0])); else L.items = L.items.filter(function (i) { return i.id !== id; });
      var ord = sc.newsletters.map(function (n) { return n.id; }); L.items.sort(function (a, b) { return ord.indexOf(a.id) - ord.indexOf(b.id); }); L.final = same(L.items.map(idOf), s.base.list.items.map(idOf)) && L.sc === s.base.list.sc ? s.base.list.final : ''; }
    else if (k === 'final') { L.final = t.checked ? today() : ''; if (t.checked) { sc = scen(s); L.items = L.items.map(function (i) { return snap(sc.newsletters.filter(function (n) { return n.id === i.id; })[0]); }).filter(Boolean); } }
    else if (k === 'product') W.order.product = t.value;
    else if (k === 'start') W.order.start = t.value;
    else if (k === 'check') { if (t.checked) W.check[id] = s.base.check[id] || today(); else delete W.check[id]; }
    paint(s);
  }
  function idOf(i) { return i.id; }
  function snap(n) { return n ? { id: n.id, name: n.name, sig: sig(n) } : null; }
  document.addEventListener('input', onIn); document.addEventListener('change', onIn);

  // ── Settings: order form prices ──────────────────────────
  function prices(el) { F.el = el; el.innerHTML = '<div id="qlf" class="qla" data-qla-root>Reading…</div>'; offer().then(pPaint, pPaint); }
  function pDirty() { return !!(F.base && (Object.keys(F.raw).length || !same(F.base, F.work))); }
  function pPaint() {
    var e = document.getElementById('qlf'); if (!e) return;
    if (!F.base) { e.innerHTML = '<div class="qla-warn"><b>The prices could not be read.</b> ' + esc(F.err) + ' <button type="button" class="qla-lk" data-qla="reload">Read again</button></div>'; return; }
    e.innerHTML = '<div class="qla-form">' + OFFER_F.map(function (f) { var k = f[0], raw = F.raw[k]; return '<label for="qlf-' + k + '"><b>' + esc(f[1]) + '</b> <span class="qla-m">' + esc(f[2]) + '</span></label><span class="qla-pre">' + f[3] + '</span><input id="qlf-' + k + '" class="qla-in qla-num' + (raw !== undefined ? ' bad' : setc(F.base[k], F.work[k])) + '" inputmode="decimal" autocomplete="off" data-qla-in="price" data-id="' + k + '" value="' + esc(raw !== undefined ? raw : fmt(F.work[k])) + '">'; }).join('') + '</div><div id="qlf-rail">' + pRail() + '</div>';
  }
  function pRail() {
    var bad = Object.keys(F.raw).length; if (!pDirty() && !F.busy) return F.msg ? '<div class="qla-said' + (F.bad ? ' qla-bad' : '') + '" role="status">' + esc(F.msg) + '</div>' : '';
    return window.IxSaveRail ? window.IxSaveRail.html({ key: 'qlf', attr: 'data-qla', note: F.msg ? esc(F.msg) : bad ? '<b>A box outlined in red is not a number.</b>' : '<b>Not saved yet.</b> Every order form not yet printed will use these.', cancel: { label: 'Cancel changes', act: 'cancel', disabled: F.busy }, save: { label: F.busy ? 'Saving…' : 'Save prices', act: 'save', disabled: F.busy || !!bad } }) : '';
  }
  function pInput(t) {
    if (!F.work || F.busy) return; var k = t.getAttribute('data-id'), x = t.value.replace(/[$,\s]/g, ''), ok = /^\d{1,6}(\.\d{1,2})?$/.test(x) && (k !== 'sends' && k !== 'ads' && k !== 'inboxes' || x.indexOf('.') < 0); F.msg = '';
    if (ok) { delete F.raw[k]; F.work[k] = +x; } else F.raw[k] = t.value;
    t.classList.toggle('bad', !ok); t.classList.toggle('set', ok && F.work[k] !== F.base[k]); document.getElementById('qlf-rail').innerHTML = pRail();
  }
  function pClick(a) {
    if (a === 'reload') { F.err = ''; prices(F.el); return; }
    if (a === 'cancel') { F.work = copy(F.base); F.raw = {}; F.msg = ''; pPaint(); return; }
    if (a !== 'save' || F.busy || Object.keys(F.raw).length) return; F.busy = true; F.msg = ''; pPaint();
    write('offer', F.at, copy(F.work)).then(function (j) { F.at = j.updatedAt || ''; F.base = Object.assign({}, OFFER, j.value); F.work = copy(F.base); F.bad = false; F.msg = 'Saved.'; }, function (e) { F.bad = true; F.msg = 'Not saved. ' + msg(e); }).then(function () { F.busy = false; pPaint(); });
  }

  window.addEventListener('beforeunload', function (e) { if (pDirty() || F.busy || Object.keys(S).some(function (p) { return dirty(p) || S[p].busy; })) { e.preventDefault(); e.returnValue = ''; } });
  window.QuillLaunch = { html: html, dirty: dirty, prices: prices, VERSION: VERSION, set host(h) { host = h; }, get host() { return host; } };
})();
