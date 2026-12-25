// quill-decks-v1.2.2.js
// ============================================================
// INBXIFY — Quill · THE DECKS TAB ON A PROSPECT, and the deck files both tabs share
//
// v1.2.2 (25 Dec 2026): THE DEMO ROW under the decks (quill-demos v1.0.0). Only the hook. Same CSS (v1.1.3).
// v1.2.1 (24 Dec 2026): pairs quill-model v1.0.1 (the open Model 700 panel was drawn as an oval). Nothing else changes.
// v1.2.0 (24 Dec 2026). Jeff, 24 Dec (voice): every number on every deck comes from Model 700, each prospect has its own, and
//   a deck is "automatically" kept up to date.
//   · The prospect's Model 700 is at the top of this tab (quill-model v1.0.0); its changes save on the same gold rail.
//   · MAKE DECK fills the number codes as well as the name. A code with no number yet stays, and the row says which.
//   · A deck remembers the numbers it was made with (item.nums). SAVING MODEL 700 rebuilds this prospect's decks that show a
//     changed number, from the same template version, with who and when kept. It never touches a presented deck, or one he
//     edited (1.1 and up): that one says "Model 700 changed" until he says its numbers are right.
//     When the standard numbers change, a deck here says so and offers Update numbers.
//   · Finish deck also fills [Contact name] and [Month year] anywhere else they appear.
// v1.1.3 (24 Dec 2026): a presented file keeps its own date and who saw it, so Sales steps (quill-sales) still reads them after a
//   new copy is made.
// v1.1.2 (24 Dec 2026). Jeff, 24 Dec (voice): a template can be worked on without reaching anyone until he releases it, and he can
//   add new templates (quill-templates v1.0.6). Here: a template he added is a row on every prospect once it is released; a draft
//   is never used to make a deck; tpls() reads the saved templates for both tabs. [Publisher name] is asked for at release.
// v1.1.1 (24 Dec 2026). Jeff, 24 Dec (voice): in the list of prospects, show each one's version in one straight column, and make
//   a deck he has edited (1.1 and up) draw his attention. One prospect a line; the pills line up at the right; an edited one has
//   a salmon border and the word Edited, and the line above the list counts them.
// v1.1.0 (24 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 24 Dec (voice):
//   · NUMBERS. A deck made from template 1 is 1.0. Each edit saved back for that prospect makes it 1.1, 1.2 … 1.100. Finish deck
//     does not change the number (only who and when). Files saved before this are numbered the same way when read.
//   · A NEW TEMPLATE VERSION IS ADDED BESIDE THE OLD ONE, never over it: he may have done something special in one of them.
//     The prospect gets a second row (item key introduction-v2, base introduction), newest first. Who carries over; the date
//     too, unless the old deck was presented.
//   · ASKED, WITH YES AS THE DEFAULT. Saving a template version on Templates › Decks opens a list of every prospect, all ticked
//     (QuillDecks.offer). One that already has that version is skipped, so it can be run again. A row here also offers "Add V2.0".
//   · Downloads are named for the prospect, the deck and its number.
//   · GUARD. A template must hold [Publisher name]. A client's finished deck saved as a template by mistake would otherwise put
//     that client's name on every prospect's cover. Checked when a template is saved (look) and again when a deck is made.
// v1.0.0 (23 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 23 Dec (voice), on the approved picture:
//   · Every prospect has a place for each deck, there or not: Introduction, Follow-up, Proposal, Onboarding, and more he adds.
//   · Decks are filled in ahead, about 99% ready. Two answers wait for a meeting: who he is presenting to, and the date.
//   · Big flags: NO DECK YET, NOT READY (with what is missing), READY, PRESENTED (locked).
//   · A deck wears the pill of the template version it was made from. A new template version never changes it.
//   · Open it in PowerPoint, edit, and save it back here: same deck, same template version, next copy.
//   HOW IT WORKS
//   · Make deck: takes the template stored in Quill, fills [Publisher name], puts the red NOT READY box on the cover.
//   · Finish deck: writes "Prepared for <person> · <date>" on the cover, takes the red box off, saves and downloads it.
//     The answers can change later: Finish again rewrites that line. The person and date alone save on the gold rail.
//   · Save back reads the file: a red box or an unfilled [tag] still in it means NOT READY, and the row says which.
//   · Presented locks the deck. Make a new copy starts the next one; the presented file stays in the list.
//   STORAGE (ix-prospect v1.0.26). Files: prospect files, kind=deck (private R2, staff login). The list: settings key
//     decks-<prospect id>. Templates: files of '@templates' and settings key decks (quill-templates writes those).
//   USED BY quill-prospecting (the tab) and quill-templates (QuillDecks.put / get / down).
//   Companions: quill-decks-v1.1.3.css, ix-pptx-v1.0.0.js, ix-save-rail, ix-info.
//   HARDCODING (provisional): HC-P-QPD1-14 the four standard decks and their lines (ROWS); HC-P-QPD1-15 the cover line
//   "Prepared for … · …"; HC-P-QPD1-16 the words (W).
// ============================================================
(function () {
  'use strict';
  var QC = window.QUILL_CONFIG || {}, URL0 = String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '');   // HC-P-QPD1-2
  var ROWS = [{ k: 'introduction', name: 'Introduction to inbxify', sub: 'A new line of business' }, { k: 'followup', name: 'Follow-up', sub: 'How it would work for you' },   // HC-P-QPD1-14
    { k: 'proposal', name: 'Proposal', sub: 'Newsletter line of business' }, { k: 'onboarding', name: 'Onboarding', sub: 'After they sign' }];
  var OWN = [];                                  // the templates he added, once released: { k, name, sub }
  function rows() { return ROWS.concat(OWN); }
  function tpls(v) {                             // the saved templates, as both tabs read them. fid = released; draft = being worked on
    v = copy(v || {}); Object.keys(v).forEach(function (k) {
      var t = v[k]; if (!t || typeof t !== 'object') { delete v[k]; return; } t.past = t.past || []; t.draft = t.draft || null;
      if (t.fid && t.state === 'draft') {        // stored before v1.1.2 while its card said Draft: hold it back until he releases it
        t.draft = { fid: t.fid, file: t.file, date: t.date, ok: true, n: 1, past: [] };
        var p = t.past.shift() || { fid: '', file: '', date: '', version: '' }; t.fid = p.fid; t.file = p.file; t.date = p.date; t.version = p.fid ? p.version : t.version; t.state = 'approved';
      }
    }); return v;
  }
  function known(v) { v = tpls(v); OWN = Object.keys(v).filter(function (k) { return v[k].name && v[k].fid; }).map(function (k) { return { k: k, name: v[k].name, sub: '' }; }); return v; }
  var PRE = 'Prepared for ';                                                                                    // HC-P-QPD1-15
  var W = { none: 'NO DECK YET', no: 'NOT READY', yes: 'READY', shown: 'PRESENTED', flag: ['NOT READY TO PRESENT', '1. Who are you presenting to?', '2. What is the presentation date?', 'Finish it in Quill, or delete this box.'] };
  var S = {};   // prospect id -> { P, base, work, at, tpl, busy, msg, err, add, sure }

  // ── the Worker ───────────────────────────────────────────
  function token() { var t = window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null; return Promise.resolve(t).catch(function () { return null; }).then(function (x) { if (!x) throw new Error('Not logged in: sign in to Quill again.'); return x; }); }
  function send(path, opt, raw) {
    return token().then(function (tok) { opt = opt || {}; opt.headers = Object.assign({ Authorization: 'Bearer ' + tok }, opt.headers || {}); opt.cache = 'no-store'; return fetch(URL0 + path, opt); })
      .then(function (r) { if (raw && r.ok) return r.arrayBuffer(); return r.json().catch(function () { return null; }).then(function (j) { if (!j || !r.ok || j.ok === false) throw new Error((j && j.error) || ('ix-prospect answered HTTP ' + r.status)); return j; }); })
      .catch(function (e) { if (e && e.name === 'TypeError') throw new Error('ix-prospect could not be reached.'); throw e; });
  }
  function setting(k, v) { return send('/vl/settings/' + k, v === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value: v }) }); }
  function put(owner, name, blob) {              // a .pptx into Quill's private store -> { id, name, … }
    return blob.arrayBuffer().then(function (b) { return window.IxPptx.open(b); }).then(function (d) {
      return send('/vl/prospects/publishers/' + owner + '/files?kind=deck&name=' + encodeURIComponent(name), { method: 'POST', headers: { 'Content-Type': window.IxPptx.MIME }, body: blob }).then(function (j) {
        if (!j.file || j.file.kind !== 'deck') throw new Error('ix-prospect needs v1.0.26 before decks can be stored.');
        return { file: j.file, deck: d }; });
    });
  }
  var TAG = '[Publisher name]', NOTAG = 'That file has no ' + TAG + ' on it, so it may be a client’s own deck. Put ' + TAG + ' where the client’s name goes, save the draft again, then release it.';
  function look(b) { return Promise.resolve(b.arrayBuffer ? b.arrayBuffer() : b).then(function (x) { return window.IxPptx.open(x); }).then(function (d) { return d.check().tags.indexOf(TAG) >= 0; }); }   // may it be released?
  function get(fid) { return send('/vl/files/' + fid + '/raw', {}, true); }
  function give(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function down(fid, name) { return get(fid).then(function (b) { give(new Blob([b], { type: window.IxPptx.MIME }), name); }); }
  function fileName(s) { return String(s).replace(/[^\w .()-]+/g, ' ').replace(/\s+/g, ' ').trim() + '.pptx'; }
  function num(i, m) { return (i.v || 1) + '.' + (m === undefined ? (i.files.length ? i.files[0].m : 0) : m); }
  function pill(i, m) { return '<span class="qdk-v ' + (i.v ? 'qdk-v' + ((i.v - 1) % 6 + 1) : 'own') + '" title="' + (i.v ? 'Made from template version ' + i.v : 'Not from a template') + '">V' + num(i, m) + '</span>'; }
  function dlName(P, i, f) { return fileName(P.name + ' ' + i.name + ' V' + num(i, f.m) + (f.what === 'Finished' && i.date && f === i.files[0] ? ' ' + day(i.date).replace(',', '') : '')); }

  // ── state ────────────────────────────────────────────────
  // an item: { k, name, sub, own, v, who, date, open: ['[tag]', …] left in the file, done, shown, files: [{ fid, name, at, what, shown }] }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function blank(r) { return { k: r.k, base: r.k, name: r.name, sub: r.sub, own: false, v: 0, who: '', date: '', open: [], done: false, shown: false, files: [] }; }
  function norm(v) {
    var have = {}, items = ((v && v.items) || []); items.forEach(function (i) { have[i.k] = i; });
    var out = [], R = rows(); R.forEach(function (r) {                // a deck's rows, newest template version first (v1.1.0)
      var all = [Object.assign(blank(r), have[r.k] || {})].concat(items.filter(function (i) { return i.base === r.k && i.k !== r.k; }));
      all.forEach(function (i) { i.name = r.name; }); all.sort(function (a, b) { return b.v - a.v; }); out = out.concat(all);
    });
    out = out.concat(items.filter(function (i) { return i.own || (i.files.length && !R.some(function (r) { return r.k === i.base; })); }));
    out.forEach(function (i) { var m = 0; for (var x = i.files.length - 1; x >= 0; x--) { if (i.files[x].m === undefined) i.files[x].m = i.files[x].what === 'Saved back' ? m + 1 : m; m = i.files[x].m; } });
    return { items: out };
  }
  function load(P) {
    var s = S[P.id] = { P: P, base: null, work: null, at: '', tpl: {}, busy: '', msg: '', err: '', add: null, sure: '' };
    Promise.all([setting('decks-' + P.id), setting('decks'), window.QuillModel ? window.QuillModel.load(P.id) : null]).then(function (a) { s.tpl = known(a[1].value); take(s, a[0]); paint(s); }, function (e) { s.err = msg(e); paint(s); });
    return s;
  }
  function take(s, j) { s.at = j.updatedAt || ''; s.base = norm(j.value); s.work = copy(s.base); }
  function item(s, k, set) { return s[set || 'work'].items.filter(function (i) { return i.k === k; })[0]; }
  function diff(s, k, f) { return item(s, k)[f] !== item(s, k, 'base')[f]; }
  function dirtyKeys(s) { var o = []; if (s.base) s.work.items.forEach(function (i) { ['who', 'date'].forEach(function (f) { if (diff(s, i.k, f)) o.push(i.k + '.' + f); }); }); return o; }
  function dirty(pid) { return !!(S[pid] && dirtyKeys(S[pid]).length) || QM('count', pid) > 0; }
  function QM(fn, pid) { return window.QuillModel ? window.QuillModel[fn](pid) : fn === 'saved' ? {} : 0; }
  if (window.QuillModel) window.QuillModel.use(setting);
  // does this deck show a number Model 700 no longer has? An unfilled code that now has a number counts too
  function stale(s, i) { if (!i.files.length || i.shown || !i.nums) return false; var c = QM('saved', s.P.id); return Object.keys(i.nums).some(function (k) { return i.nums[k] !== c[k]; }) || i.open.some(function (k) { return c[k] !== undefined; }); }
  function tplFile(t, v) { if (!t) return ''; if (t.fid && Number(t.version) === v) return t.fid; var p = (t.past || []).filter(function (x) { return Number(x.version) === v; })[0]; return p ? p.fid : ''; }
  function day(iso, long) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''), M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; return m ? (long ? M[m[2] - 1] : M[m[2] - 1].slice(0, 3)) + ' ' + Number(m[3]) + ', ' + m[1] : ''; }
  function msg(e) { return (e && e.message) || String(e); }
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // write one deck's changes onto the newest saved list, then read back. Other rows' unsaved answers stay on screen.
  function store(s, change) {
    var key = 'decks-' + s.P.id;
    return setting(key).then(function (now) {
      if ((now.updatedAt || '') !== s.at) throw new Error('Another window saved this prospect’s decks after this page was read. Reload the page to see them.');
      var v = norm(now.value); change(v); return setting(key, v).then(function () { return setting(key); }).then(function (back) {
        if (JSON.stringify(back.value) !== JSON.stringify(v)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.');
        absorb(s, back);
      });
    });
  }
  function absorb(s, back) {                     // the saved list is now this; answers typed but not saved stay on screen
    var keep = s.work, was = s.base; take(s, back);
    keep.items.forEach(function (i) { var w = item(s, i.k), b = was.items.filter(function (x) { return x.k === i.k; })[0]; if (w && b && s.keep !== i.k) ['who', 'date'].forEach(function (f) { if (i[f] !== b[f]) w[f] = i[f]; }); }); s.keep = '';
  }
  function run(s, words, fn) {
    if (s.busy) return; s.busy = words; s.msg = ''; s.bad = false; s.sure = ''; paint(s);
    fn().then(function (m) { s.msg = m || ''; }, function (e) { s.bad = true; s.msg = msg(e); s.keep = ''; }).then(function () { s.busy = ''; paint(s); });
  }

  // ── what the buttons do ──────────────────────────────────
  function make(s, k) {
    var i = item(s, k), t = s.tpl[i.base];
    run(s, 'Making the ' + i.name + ' deck…', function () {
      return build(s.P, i.base, i.name, t).then(function (r) { return store(s, function (v) { addVersion(v, i.base, r, t); }); })
        .then(function () { var x = item(s, addedKey(s, i.base, Number(t.version)), 'base'); return i.name + ' V' + t.version + '.0 is made. It needs who and when' + (codesLeft(x).length ? '. ' + waits(x) : '') + '.'; });
    });
  }
  function addedKey(s, k, v) { return s.base.items.filter(function (i) { return i.base === k && i.v === v; })[0].k; }
  function waits(i) {                            // why a code is still on it: not a code Model 700 has, or a number not given yet
    var all = window.IxModel700 ? window.IxModel700.CODES.map(function (c) { return '[' + c[2] + ']'; }) : [], odd = codesLeft(i).filter(function (g) { return all.indexOf(g) < 0; });
    return odd.length ? 'Still to fill in: ' + odd[0] + (odd.length > 1 ? ' and ' + (odd.length - 1) + ' more' : '') : 'Model 700 needs newsletters and inboxes';
  }
  function codesLeft(i) { return i.open.filter(function (g) { return g !== '[Contact name]' && g !== '[Month year]'; }); }
  function build(P, k, name, t, bytes, fin) {    // the template, filled in for one prospect, flagged and stored. fin: it was finished, so finish it
    var c = {}, used = {};
    return (window.QuillModel ? window.QuillModel.fetchCodes(P.id) : Promise.resolve({})).then(function (x) { c = x; return bytes || get(t.fid); }).then(function (b) { return window.IxPptx.open(b.slice(0)); }).then(function (d) { if (d.check().tags.indexOf(TAG) < 0) throw new Error('The stored template has no ' + TAG + ' on it, so it may be a client’s own deck. Save a proper template on Templates › Decks first.'); d.check().tags.forEach(function (g) { if (c[g] !== undefined) used[g] = c[g]; }); d.fill(Object.assign({ '[Publisher name]': P.name }, used)); if (fin) names(d, fin); else d.flag(W.flag); return d.save(); })
      .then(function (b) { return put(P.id, fileName(P.name + ' ' + name + ' V' + t.version + '.0'), b); }).then(function (r) { r.nums = used; return r; });
  }
  function names(d, i) {                         // who and when, on the cover line and anywhere else -> was there a cover line?
    var hit = d.line(PRE, PRE + i.who.trim() + ' · ' + day(i.date, true)); d.fill({ '[Contact name]': i.who.trim(), '[Month year]': day(i.date, true).replace(/ \d+,/, '') }); return hit;
  }
  function renew(s, list) {                      // rebuild these decks with today's numbers; same template version, same who and when
    return list.reduce(function (p, k) { return p.then(function () {
      var i = copy(item(s, k, 'base')), t = s.tpl[i.base], fid = tplFile(t, i.v); if (!fid) throw new Error('Template V' + i.v + '.0 of ' + i.name + ' is no longer in Quill, so its numbers cannot be updated.');
      return build(s.P, i.base, i.name, { fid: fid, version: i.v }, null, i.done && i.who && i.date ? i : null).then(function (r) { return store(s, function (v) { row(v, k, r, 'New numbers'); }); });
    }); }, Promise.resolve());
  }
  function hasVersion(v, k, n) { return v.items.some(function (i) { return i.base === k && i.files.length && i.v === n; }); }
  function addVersion(v, k, r, t) {              // on the deck's empty row, or on a new row beside the ones it has
    var n = Number(t.version), mine = v.items.filter(function (i) { return i.base === k; }), old = mine.filter(function (i) { return i.files.length; })[0], to = k, more = { v: n };
    if (hasVersion(v, k, n)) throw new Error('This prospect already has version ' + n + '.');
    if (old) {
      to = k + '-v' + n; var b = blank(rows().filter(function (x) { return x.k === k; })[0]); b.k = to; v.items.splice(v.items.indexOf(mine[0]), 0, b);
      more.who = old.who; more.date = old.shown ? '' : old.date;
    }
    row(v, to, r, 'Made from template', more); return to;
  }
  function row(v, k, r, what, more) {            // put a stored file on its row and read what is still open in it
    var i = v.items.filter(function (x) { return x.k === k; })[0], c = r.deck.check();
    var m = i.files.length ? i.files[0].m : 0;
    i.files.unshift({ fid: r.file.id, name: r.file.name, at: r.file.at, what: what, shown: false, m: what === 'Saved back' ? m + 1 : m }); i.shown = false;
    if (r.nums) i.nums = r.nums; i.open = c.tags.slice(0, 40); i.done = !c.flag && !c.tags.length && !!c.line(PRE); i.cover = c.line(PRE).slice(0, 160);
    Object.assign(i, more || {}); return i;
  }
  function finish(s, k) {
    var i = copy(item(s, k));
    run(s, 'Finishing the ' + i.name + ' deck…', function () {
      var noLine = false;
      return get(i.files[0].fid).then(window.IxPptx.open).then(function (d) { d.unflag(); noLine = !names(d, i); return d.save(); }).then(function (b) {
        var n = fileName(s.P.name + ' ' + i.name + ' V' + num(i) + ' ' + day(i.date).replace(',', ''));
        return put(s.P.id, n, b).then(function (r) {
          s.keep = k;
          return store(s, function (v) { var x = row(v, k, r, 'Finished', { who: i.who.trim(), date: i.date }); if (noLine && !x.open.length) x.done = true; }).then(function () { give(b, n); });
        });
      }).then(function () { var x = item(s, k, 'base'); return i.name + ' is saved and downloaded.' + (noLine ? ' Its cover has no “Prepared for” line, so the person and date are not on it.' : '') + (x.open.length ? ' It still holds ' + x.open.join(', ') + '.' : ''); });
    });
  }
  function back(s, k, f) {
    var i = item(s, k), first = !i.files.length, t = s.tpl[i.base];
    if (f.size > 25 * 1024 * 1024) { s.bad = true; s.msg = 'Decks can be up to 25 MB.'; paint(s); return; }
    run(s, 'Saving ' + f.name + '…', function () {
      return put(s.P.id, f.name, f).then(function (r) { return store(s, function (v) { row(v, k, r, first ? 'Added' : 'Saved back', first && t && t.version ? { v: Number(t.version) } : {}); }); })
        .then(function () { return f.name + (first ? ' is on this prospect.' : ' is saved as ' + i.name + ' V' + num(item(s, k)) + '.'); });
    });
  }
  function addOwn(s, f) {
    var name = s.add.trim(), k = 'x' + Date.now().toString(36);
    run(s, 'Saving ' + f.name + '…', function () {
      return put(s.P.id, f.name, f).then(function (r) { return store(s, function (v) { v.items.push({ k: k, base: k, name: name, sub: 'Added by hand', own: true, v: 0, who: '', date: '', open: [], done: false, shown: false, files: [] }); row(v, k, r, 'Added'); }); })
        .then(function () { s.add = null; return name + ' is on this prospect.'; });
    });
  }
  function change(s, k, words, fn, said) { run(s, words, function () { return store(s, function (v) { fn(v, v.items.filter(function (x) { return x.k === k; })[0]); }).then(function () { return said; }); }); }
  function saveAll(s) {                          // Model 700 first, then the answers, then the decks that show an old number
    var m = QM('count', s.P.id), a = dirtyKeys(s).length;
    run(s, 'Saving…', function () {
      return (m ? window.QuillModel.save(s.P.id) : Promise.resolve()).then(function () { return a ? saveAnswers(s) : null; }).then(function () {
        if (!m) return 'Saved. Finish deck puts them on the cover.';
        var old = s.base.items.filter(function (i) { return stale(s, i); }), go = old.filter(function (i) { return !i.files[0].m; }), hand = old.length - go.length;
        if (go.length) { s.busy = 'Putting the new numbers on ' + (go.length === 1 ? 'the ' + go[0].name + ' deck' : go.length + ' decks') + '…'; paint(s); }
        return renew(s, go.map(function (i) { return i.k; })).then(function () { return 'Model 700 is saved.' + (go.length ? ' ' + (go.length === 1 ? go[0].name + ' has' : go.length + ' decks have') + ' the new numbers.' : '') + (hand ? ' ' + (hand === 1 ? 'A deck you edited needs' : hand + ' decks you edited need') + ' the numbers changed by hand.' : ''); },
          function (e) { throw new Error('Model 700 is saved, but a deck still has the old numbers. ' + msg(e)); });
      });
    });
  }
  function saveAnswers(s) {
    var w = copy(s.work); return store(s, function (v) { v.items.forEach(function (i) { var x = w.items.filter(function (y) { return y.k === i.k; })[0]; if (x) { i.who = x.who.trim(); i.date = x.date; } }); w.items.forEach(function (x) { x.who = x.who.trim(); }); s.work = w; });
  }

  // ── a new template version, for every prospect ───────────
  // Templates › Decks calls offer(el, key, name, template). All ticked: he unticks the ones he does not want, or says Not now.
  var O = null;
  function forget() { Object.keys(S).forEach(function (p) { var s = S[p]; if (!s.base || !dirty(p)) { if (!s.busy) delete S[p]; } else setting('decks').then(function (j) { s.tpl = known(j.value); }); }); }
  function each(list, n, fn) { var i = 0; function next() { return i < list.length ? fn(list[i++]).then(next) : null; } var a = []; while (n--) a.push(Promise.resolve().then(next)); return Promise.all(a); }
  function offer(el, k, name, t, saved) {
    O = { el: el, k: k, name: name, t: copy(t), list: null, say: '', busy: false, done: false, saved: !!saved }; var o = O; oPaint(); el.scrollIntoView({ block: 'nearest' });
    Promise.all([send('/vl/prospects'), setting('decks')]).then(function (a) {
      var j = a[0]; known(a[1].value); var l = (j.publishers || []).map(function (P) { return { P: P, on: true, items: [], edited: false, skip: false, err: '' }; }).sort(function (a, b) { return a.P.name.localeCompare(b.P.name); });
      return each(l, 5, function (x) { return setting('decks-' + x.P.id).then(function (v) { var n = norm(v.value), h = n.items.filter(function (i) { return i.base === k && i.files.length; }); x.items = h; x.edited = h.some(function (i) { return i.files[0].m > 0; }); x.skip = hasVersion(n, k, Number(t.version)); if (x.skip) x.on = false; }); }).then(function () { o.list = l; });
    }).catch(function (e) { o.say = 'The prospects could not be read. ' + msg(e); o.list = []; })
      .then(function () { if (O === o) { oPaint(); el.scrollIntoView({ block: 'nearest' }); } });
  }
  function oPaint() {
    var o = O; if (!o || !o.el) return; var v = 'V' + o.t.version + '.0', on = (o.list || []).filter(function (x) { return x.on; }).length;
    o.el.innerHTML = '<div class="qdk qdk-of" role="region" aria-label="Add to prospects"><h3>' + (o.done ? esc(o.say) : (o.saved ? 'Released. ' : '') + 'Add ' + esc(o.name) + ' <span class="qdk-v qdk-v' + ((o.t.version - 1) % 6 + 1) + '">' + v + '</span> to your prospects?') + '</h3>' +
      (o.list === null ? '<div class="qdk-say"><span class="qdk-spin sm"></span>Reading your prospects…</div>' :
        '<p>Each one gets its own copy, filled in and marked Not ready. The decks they have now stay exactly as they are.</p>' +
        (function (n) { return n ? '<p class="qdk-oe"><b>' + n + (n === 1 ? ' prospect has a deck' : ' prospects have decks') + ' you edited.</b> Look at ' + (n === 1 ? 'it' : 'them') + ' before you decide.</p>' : ''; })(o.list.filter(function (x) { return x.edited; }).length) +
        '<div class="qdk-ol"><div class="qdk-oh"><span></span><span>Prospect</span><span></span><span></span><span>Has now</span></div>' + o.list.map(function (x, n) {
          return '<label class="' + (x.skip ? 'off' : '') + (x.edited ? ' ed' : '') + '"><input type="checkbox" data-qdk-of="' + n + '"' + (x.on ? ' checked' : '') + (x.skip || o.busy || o.done ? ' disabled' : '') + '><b>' + esc(x.P.name) + '</b>' +
            '<i' + (x.err ? ' class="bad"' : '') + '>' + esc(x.err || (x.added ? v + ' added' : x.skip ? 'Already has ' + v : '')) + '</i><em>' + (x.edited ? 'Edited' : '') + '</em><span class="qdk-op">' + (x.items.length ? x.items.map(function (i) { return pill(i); }).join('') : 'No deck yet') + '</span></label>'; }).join('') + '</div>' +
        '<div class="qdk-oa">' + (o.done ? '<button type="button" class="qdk-b out" data-qdk-oa="no">Close</button>' : '<button type="button" class="qdk-b" data-qdk-oa="yes"' + (on && !o.busy ? '' : ' disabled') + '>' + (o.busy ? esc(o.say) : 'Add to ' + on + (on === 1 ? ' prospect' : ' prospects')) + '</button><button type="button" class="qdk-l" data-qdk-oa="no"' + (o.busy ? ' disabled' : '') + '>Not now</button>') + (!o.done && !o.busy && o.say ? '<span class="qdk-say bad">' + esc(o.say) + '</span>' : '') + '</div>') + '</div>';
  }
  function oRun() {
    var o = O, go = o.list.filter(function (x) { return x.on; }), n = 0, ok = 0; o.busy = true; o.say = 'Adding 1 of ' + go.length + '…'; oPaint();
    get(o.t.fid).then(function (bytes) {
      return each(go, 1, function (x) {
        n++; o.say = 'Adding ' + n + ' of ' + go.length + '…'; oPaint(); var key = 'decks-' + x.P.id;
        return build(x.P, o.k, o.name, o.t, bytes).then(function (r) {
          return setting(key).then(function (now) { var v = norm(now.value); addVersion(v, o.k, r, o.t); return setting(key, v).then(function () { return setting(key); }).then(function (back) {
            if (JSON.stringify(back.value) !== JSON.stringify(v)) throw new Error('did not read back the same'); x.items = norm(back.value).items.filter(function (i) { return i.base === o.k && i.files.length; }); if (S[x.P.id] && S[x.P.id].base) absorb(S[x.P.id], back); }); });
        }).then(function () { ok++; x.added = true; x.skip = true; x.on = false; }, function (e) { x.err = 'Not added: ' + msg(e); });
      });
    }).then(function () { o.done = ok === go.length; o.say = ok + ' of ' + go.length + ' added.' + (o.done ? ' Find them on each prospect’s Decks tab.' : ' The rest are still ticked: try again.'); if (o.done) o.say = o.name + ' V' + o.t.version + '.0 is added to ' + ok + (ok === 1 ? ' prospect.' : ' prospects.'); },
      function (e) { o.say = 'Nothing was added. ' + msg(e); }).then(function () { o.busy = false; oPaint(); });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-qdk-oa]'); if (!b || b.disabled || !O) return; e.stopPropagation(); if (b.getAttribute('data-qdk-oa') === 'yes') oRun(); else { O.el.innerHTML = ''; O = null; } }, true);
  document.addEventListener('change', function (e) { var n = e.target.getAttribute && e.target.getAttribute('data-qdk-of'); if (n === null || n === undefined || !O) return; O.list[n].on = e.target.checked; O.list[n].err = ''; oPaint(); var x = O.el.querySelector('[data-qdk-of="' + n + '"]'); if (x) x.focus(); }, true);

  // ── painting ─────────────────────────────────────────────
  function html(P) { var s = S[P.id] || load(P); s.P = P; return '<div id="qdk" class="qdk" data-qdk-p="' + esc(P.id) + '">' + inner(s) + '</div>'; }
  function paint(s) { var e = document.getElementById('qdk'); if (e && e.getAttribute('data-qdk-p') === s.P.id) { painting = true; e.innerHTML = inner(s); painting = false; } }
  var painting = false;                          // a box taken off the page by a redraw has not been left
  function inner(s) {
    if (s.err) return '<div class="ps-unbuilt"><p><b>The decks could not be read.</b> ' + esc(s.err) + '</p><p class="qdk-again"><button type="button" class="qpf-btn" data-qdk="reload">Read again</button></p></div>';
    if (!s.base) return '<div class="qdk-load"><span class="qdk-spin"></span>Reading the decks…</div>';
    var badge = window.IxInfo && window.IxInfo.badge ? window.IxInfo.badge({ file: 'quill-decks-v1.2.2.js', version: '1.2.2', title: 'Quill · Prospect decks', blurb: 'Every deck for this prospect: made from the templates in Quill with the numbers from Model 700, finished with who and when, saved back after editing in PowerPoint.',
      scenarios: [{ name: 'ix-prospect /vl/settings/decks-…', note: 'the list' }, { name: 'ix-prospect /vl/settings/model-… and pricing', note: 'Model 700: this prospect’s own numbers, and the standard ones' }, { name: 'ix-prospect /vl/prospects/publishers/…/files?kind=deck', note: 'the files' }], heading: 'Pathways', companions: 'quill-decks-v1.1.3.css · ix-pptx-v1.0.0 · ix-prospect v1.0.28 · quill-model v1.0.1 · quill-demos v1.0.0 · ix-model700 v1.0.3 · no Make scenario' }) : '';
    var h = '<div class="qdk-say' + (s.bad ? ' bad' : '') + '" role="status">' + (s.busy ? '<span class="qdk-spin sm"></span>' + esc(s.busy) : esc(s.msg)) + '<span class="sp"></span>' + badge + '</div>';
    h += window.QuillModel ? window.QuillModel.html(s.P.id, s.P.name, !!s.busy) : '';
    h += '<datalist id="qdk-people">' + people(s.P).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>';
    h += (function () { var n = 0, last = ''; return s.work.items.map(function (i) { var same = i.base === last; last = i.base; return line(s, i, same ? '' : ++n); }).join(''); })();
    h += window.QuillDemos ? window.QuillDemos.html('row') : '';
    h += '<div class="qdk-add">' + (s.add === null ? '<button type="button" data-qdk="add">+ Add another deck</button>'
      : '<input id="qdk-newname" maxlength="60" placeholder="Name of the deck" aria-label="Name of the new deck" value="' + esc(s.add) + '"><label class="qdk-file' + (s.add.trim() ? '' : ' off') + '">Choose the PowerPoint<input type="file" accept=".pptx" data-qdk-file="+"' + (s.add.trim() ? '' : ' disabled') + '></label><button type="button" class="qdk-l" data-qdk="add-no">Cancel</button>') + '</div>';
    return h + rail(s);
  }
  function people(P) { var p = P.profile || {}, o = []; [p.contactName].concat((p.contacts || []).map(function (c) { return c && c.name; })).forEach(function (n) { n = String(n || '').trim(); if (n && o.indexOf(n) < 0) o.push(n); }); return o; }
  function state(s, i) {                         // -> [class, word, why]
    var t = s.tpl[i.base];
    if (!i.files.length) return ['none', W.none, t && t.fid ? 'The template is ready to use' : t && t.draft ? 'Its template is still a draft' : i.base === 'onboarding' ? 'No template yet' : 'Its template is not in Quill yet'];
    if (i.shown) return ['shown', W.shown, 'Locked · ' + day(i.date || i.files[0].at)];
    if (stale(s, i)) return ['bad', W.no, i.files[0].m ? 'Model 700 changed. Correct this copy by hand' : 'Model 700 changed since it was made'];
    if (codesLeft(i).length) return ['bad', W.no, waits(i)];
    var need = (i.who.trim() ? 0 : 1) + (i.date ? 0 : 1);
    if (need) return ['bad', W.no, need === 2 ? '2 answers needed' : i.date ? 'Who are you presenting to?' : 'Presentation date needed'];
    if (diff(s, i.k, 'who') || diff(s, i.k, 'date')) return ['bad', W.no, 'Finish deck to use these answers'];
    if (i.open.length) return ['bad', W.no, 'Still to fill in: ' + i.open[0] + (i.open.length > 1 ? ' and ' + (i.open.length - 1) + ' more' : '')];
    if (!i.done || (i.cover && i.cover !== PRE + i.who + ' · ' + day(i.date, true))) return ['bad', W.no, 'Finish deck to put them on the cover'];
    return ['ok', W.yes, i.base === 'proposal' ? 'Check the prices first' : 'For ' + i.who];
  }
  function line(s, i, n) {
    var st = state(s, i), t = s.tpl[i.base], has = i.files.length, k = esc(i.k), off = s.busy ? ' disabled' : '';
    var file = function (l, cls) { return '<label class="' + cls + (s.busy ? ' off' : '') + '">' + l + '<input type="file" accept=".pptx" data-qdk-file="' + k + '" aria-label="' + esc(l + ': ' + i.name) + '"' + off + '></label>'; };
    var act;
    if (!has) act = '<button type="button" class="qdk-b out" data-qdk="make" data-k="' + k + '"' + (t && t.fid ? off : ' disabled') + '>Make deck</button><div class="qdk-ls">' + file('Add a file I have', 'qdk-l') + '</div>';
    else if (i.shown) act = '<button type="button" class="qdk-b out" data-qdk="again" data-k="' + k + '"' + off + '>Make a new copy</button><div class="qdk-ls"><button type="button" class="qdk-l" data-qdk="open" data-f="0" data-k="' + k + '"' + off + '>Open PowerPoint</button></div>';
    else act = (st[0] === 'ok' ? '<button type="button" class="qdk-b" data-qdk="shown" data-k="' + k + '"' + off + '>Mark as presented</button>'
      : '<button type="button" class="qdk-b" data-qdk="finish" data-k="' + k + '"' + (i.who.trim() && i.date ? off : ' disabled') + '>Finish deck</button>') +
      '<div class="qdk-ls"><button type="button" class="qdk-l" data-qdk="open" data-f="0" data-k="' + k + '"' + off + '>Open PowerPoint</button>' + file('Save back', 'qdk-l') + '</div>';
    if (has && stale(s, i)) act = '<button type="button" class="qdk-b" data-qdk="' + (i.files[0].m ? 'numsok' : 'renew') + '" data-k="' + k + '"' + off + '>' + (i.files[0].m ? 'Numbers are right' : 'Update numbers') + '</button><div class="qdk-ls"><button type="button" class="qdk-l" data-qdk="open" data-f="0" data-k="' + k + '"' + off + '>Open PowerPoint</button>' + file('Save back', 'qdk-l') + '</div>';
    if (s.sure === i.k) act = '<div class="qdk-sure">' + (i.shown ? '' : 'Lock it as presented?') + '<button type="button" class="qdk-b" data-qdk="shown-yes" data-k="' + k + '">Yes, lock it</button><button type="button" class="qdk-l" data-qdk="shown-no">Cancel</button></div>';
    var q = function (l, f, inp) { return has ? '<div class="qdk-q"><span>' + l + '</span><div class="qdk-bx' + (diff(s, i.k, f) ? ' set' : !i[f] ? ' need' : '') + '">' + inp + '</div>' + (diff(s, i.k, f) ? '<button type="button" class="qdk-x" data-qdk="undo" data-k="' + k + '" data-w="' + f + '">Cancel</button>' : '') + '</div>' : '<div></div>'; };
    var lock = i.shown || s.busy ? ' disabled' : '';
    var old = i.files.length > 1 ? '<details class="qdk-old"><summary>Earlier copies (' + (i.files.length - 1) + ')</summary>' + i.files.slice(1).map(function (f, x) { return '<div><button type="button" class="qdk-l" data-qdk="open" data-f="' + (x + 1) + '" data-k="' + k + '">V' + num(i, f.m) + '</button> ' + esc(f.what + ' · ' + day(f.at) + (f.shown ? ' · Presented' : '')) + '</div>'; }).join('') + '</details>' : '';
    return '<div class="qdk-r" data-row="' + k + '"><div class="qdk-g"><div class="qdk-no">' + n + '</div><div class="qdk-nm"><b>' + esc(i.name) + '</b>' + (has ? pill(i) : '') + '<i>' + esc(has ? i.files[0].what + ' · ' + day(i.files[0].at) : i.sub) + '</i>' + (has && n !== '' && t && t.fid && !hasVersion(s.work, i.base, Number(t.version)) && Number(t.version) > i.v ? '<button type="button" class="qdk-l" data-qdk="make" data-k="' + k + '"' + off + '>Add V' + esc(t.version) + '.0 beside it</button>' : '') + '</div>' +
      '<div class="qdk-fl ' + st[0] + '"><b>' + st[1] + '</b><i title="' + esc(st[2]) + '">' + esc(st[2]) + '</i></div>' +
      q('Presenting to', 'who', '<input list="qdk-people" maxlength="60" data-qdk-in="who" data-k="' + k + '" placeholder="Choose or type" aria-label="Presenting to, ' + esc(i.name) + '" value="' + esc(i.who) + '"' + lock + '>') +
      q('Presentation date', 'date', '<input type="date" data-qdk-in="date" data-k="' + k + '" aria-label="Presentation date, ' + esc(i.name) + '" value="' + esc(i.date) + '"' + lock + '>') +
      '<div class="qdk-ac">' + act + '</div></div>' + old + '</div>';
  }
  function rail(s) {
    var n = dirtyKeys(s).length, m = QM('count', s.P.id), bad = QM('wrong', s.P.id); if (!(n + m) || s.busy || !window.IxSaveRail) return '';
    if (m) return window.IxSaveRail.html({ key: 'qdk', attr: 'data-qdk', note: bad ? '<b>' + bad + (bad === 1 ? ' box' : ' boxes') + ' outlined in red need' + (bad === 1 ? 's' : '') + ' a number that fits.</b>' : '<b>' + m + (m === 1 ? ' number' : ' numbers') + ' changed in Model 700 for ' + esc(s.P.name) + (n ? ', and ' + n + (n === 1 ? ' answer' : ' answers') : '') + '.</b> Save also puts them on its decks.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save changes', act: 'save', disabled: !!bad } });
    return window.IxSaveRail.html({ key: 'qdk', attr: 'data-qdk', note: '<b>' + n + (n === 1 ? ' answer' : ' answers') + ' not saved.</b> Finish deck saves its own; Save keeps them for later.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save answers', act: 'save' } });
  }

  // ── events ───────────────────────────────────────────────
  function here(t) { var e = t.closest && t.closest('#qdk'); return e ? S[e.getAttribute('data-qdk-p')] : null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qdk]'), s = b && here(b); if (!s || b.disabled) return;
    var a = b.getAttribute('data-qdk'), k = b.getAttribute('data-k'), i = k && s.work ? item(s, k) : null; e.stopPropagation();
    if (a === 'reload') { load(s.P); paint(S[s.P.id]); return; }
    if (s.busy) return;
    if (a === 'make') make(s, k);
    else if (a === 'finish') finish(s, k);
    else if (a === 'open') run(s, 'Opening…', function () { var f = i.files[Number(b.getAttribute('data-f'))], nm = dlName(s.P, i, f); return down(f.fid, nm).then(function () { return nm + ' is in your downloads. Edit it, then Save back here.'; }); });
    else if (a === 'save') saveAll(s);
    else if (a === 'renew') run(s, 'Putting the new numbers on ' + i.name + '…', function () { return renew(s, [k]).then(function () { return i.name + ' has the new numbers.'; }); });
    else if (a === 'numsok') change(s, k, 'Saving…', function (v, x) { var c = QM('saved', s.P.id); Object.keys(x.nums).forEach(function (g) { x.nums[g] = c[g]; }); }, i.name + ' is marked as having the right numbers.');
    else {
      if (a === 'cancel') { s.work = copy(s.base); QM('cancel', s.P.id); s.msg = ''; }
      else if (a === 'undo') i[b.getAttribute('data-w')] = item(s, k, 'base')[b.getAttribute('data-w')];
      else if (a === 'add') { s.add = ''; paint(s); document.getElementById('qdk-newname').focus(); return; }
      else if (a === 'add-no') s.add = null;
      else if (a === 'shown') s.sure = k;
      else if (a === 'shown-no') s.sure = '';
      else if (a === 'shown-yes') return change(s, k, 'Locking…', function (v, x) { x.shown = true; x.files[0].shown = true; x.files[0].on = x.date; x.files[0].to = x.who; }, i.name + ' is locked as presented.');
      else if (a === 'again') { s.keep = k; return change(s, k, 'Making a new copy…', function (v, x) { x.files.unshift({ fid: x.files[0].fid, name: x.files[0].name, at: new Date().toISOString(), what: 'New copy', shown: false, m: x.files[0].m }); x.shown = false; x.done = false; x.date = ''; }, 'A new copy of ' + i.name + ' is ready to edit. The presented one is kept.'); }
      paint(s);
    }
  }, true);
  document.addEventListener('click', function (e) {   // Model 700's own buttons
    var b = e.target.closest && e.target.closest('[data-qmd]'), s = b && here(b); if (!s || s.busy) return; e.stopPropagation(); e.preventDefault();
    if (window.QuillModel.click(s.P.id, b.getAttribute('data-qmd'), b.getAttribute('data-k'))) { s.msg = ''; paint(s); }
  }, true);
  document.addEventListener('focusout', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-qmd-in'), s = k && here(e.target); if (s && e.target.isConnected && !painting) window.QuillModel.tidy(s.P.id, k, e.target); }, true);
  document.addEventListener('input', function (e) {
    var t = e.target, s = here(t); if (!s) return;
    var mk = t.getAttribute('data-qmd-in');
    if (mk) { var c = t.selectionStart; window.QuillModel.input(s.P.id, mk, t.value); s.msg = ''; paint(s); var y = document.querySelector('#qdk [data-qmd-in="' + mk + '"]'); y.focus(); y.setSelectionRange(c, c); return; }
    if (t.id === 'qdk-newname') { var was = !!s.add.trim(); s.add = t.value; if (was !== !!s.add.trim()) { paint(s); var n = document.getElementById('qdk-newname'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); } return; }
    var f = t.getAttribute('data-qdk-in'); if (!f) return;
    var k = t.getAttribute('data-k'), at = f === 'who' ? t.selectionStart : null; item(s, k)[f] = t.value; s.msg = ''; paint(s);
    var x = document.querySelector('#qdk [data-qdk-in="' + f + '"][data-k="' + k + '"]'); if (x) { x.focus(); if (at !== null) x.setSelectionRange(at, at); }
  }, true);
  document.addEventListener('change', function (e) {
    var t = e.target, k = t.getAttribute && t.getAttribute('data-qdk-file'), s = k && here(t); if (!s || !t.files.length) return;
    var f = t.files[0]; t.value = ''; if (k === '+') addOwn(s, f); else back(s, k, f);
  }, true);
  window.addEventListener('beforeunload', function (e) { if (Object.keys(S).some(function (p) { return dirty(p) || S[p].busy; }) || (O && O.busy)) { e.preventDefault(); e.returnValue = ''; } });

  window.QuillDecks = { html: html, dirty: dirty, put: put, get: get, down: down, fileName: fileName, forget: forget, offer: offer, look: look, VERSION: '1.2.2', tpls: tpls, NOTAG: NOTAG };
})();
