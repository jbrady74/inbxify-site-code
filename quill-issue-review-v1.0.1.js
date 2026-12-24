// quill-issue-review-v1.0.1.js
// ============================================================
// INBXIFY — Quill · PROSPECT ISSUE REVIEW: check what the reader found in a print issue, then confirm it
//
// v1.0.1 (24 Dec 2026): pairs quill-issue-review-v1.0.1.css (tokens only); no other change. v1.0.0 was never merged.
// v1.0.0 (24 Dec 2026, 🪶 QUILL - Prospect Issue Review S1). Rulings PR-1 to PR-7, Jeff, 24 Dec (voice). Opens from the Prospecting
//   Content tab (Review on an issue's row). Looks like the Intake Review (ta-print-review); that file is not used or changed.
//   · PAGES down the left, the chosen page's PICTURE in the middle when the PDF is at hand, its PIECES on the right, one tile
//     each: kind, ad size, count, name. Pictures are drawn in this browser from the PDF and never stored.
//   · THE TILES come from the issue's saved page detail the first time it is opened (nothing is read again); after a Save,
//     from what was saved. The reader's own page detail is never changed, so "read 19" always means what the reader found.
//   · JUMPED ARTICLES are one tile that lists its pages and counts once. Parts are joined by, in order: the printed "continued"
//     line, the headline, then page order (HC-P-PR-3). The tile says which. Join and Split change it. A continued part that
//     cannot be placed never counts as an article by itself, and holds back Confirm until it is joined or made its own.
//   · COUNTS are the tiles' sums, except where a count was typed by hand: the typed one wins, says so, and can be dropped.
//   · SAVE keeps the work without confirming. CONFIRM saves, stamps who and when, and goes back to the list. Changes to a
//     confirmed issue are saved with it still confirmed. Nothing is allocated and nothing goes to the CMS (PR-2).
//   STORAGE: ix-prospect v1.0.27, …/reads/<id>/save (one row per issue).
//   USED BY quill-prospecting v1.0.71, which hands over its Worker call, messages and paint (QuillIssueReview.host).
//   NEEDS ix-save-rail v1.0.3, quill-issue-review-v1.0.1.css, ps-shell tokens.
//   HARDCODING (provisional): HC-P-PR-1 KINDS; HC-P-PR-3 the joining rule; HC-P-PR-4 PAGE_WORDS, the reader's page types in
//     plain words; HC-P-PR-5 picture widths. Ad sizes come from the host and the read (HC-P-PR-2).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.1', H = {}, D = {}, openId = '', backY = 0, listTop = 0;   // D: read id -> { P, r, items, base, work, page, … }
  var KINDS = [['article', 'Article'], ['ad', 'Ad'], ['textad', 'Text ads'], ['listing', 'Listings'], ['agent', 'Agent'], ['event', 'Events'], ['house', 'House ad'], ['other', 'Other']];   // HC-P-PR-1
  var COUNTED = { textad: 1, listing: 1, event: 1 };                                      // kinds whose tile holds a number
  var PAGE_WORDS = { cover: 'Cover', contents: 'Contents', masthead: 'Masthead', editorial: 'Editorial', mixed: 'Editorial and ads', 'ads-only': 'Ads' };   // HC-P-PR-4
  var OTHER_WORDS = { letter: 'Letter', contents: 'Contents page', directory: 'Directory' };
  var JOIN_WORDS = { printed: 'joined by the printed page number', headline: 'joined by the headline', order: 'joined by page order', hand: 'joined by you' };
  var THUMB = 100, BIG = 1400;                                                            // HC-P-PR-5

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function canon(x) { var o = {}; Object.keys(x).sort().forEach(function (k) { if (x[k] != null && x[k] !== '') o[k] = x[k]; }); return JSON.stringify(o); }
  function msg(e) { return (e && e.message) || String(e); }
  function $(id) { return document.getElementById(id); }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  // ── the tiles, from the reader's page detail ─────────────
  function words(t) { return String(t || '').toLowerCase().replace(/[’']/g, '').replace(/\(?\s*\b(continued|contd|cont)\b.*$/, ' ').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function sameHead(a, b, jump) {                                                         // HC-P-PR-3
    var x = words(a), y = words(b); if (!x || !y) return false; if (x === y) return true;
    if (jump && Math.min(x.length, y.length) > 3 && ((' ' + x + ' ').indexOf(' ' + y + ' ') > -1 || (' ' + y + ' ').indexOf(' ' + x + ' ') > -1)) return true;
    var X = x.split(' '), Y = y.split(' '); if (Math.min(X.length, Y.length) < 3) return false;
    var both = X.filter(function (w) { return Y.indexOf(w) > -1; }).length; return both / Math.max(X.length, Y.length) >= 0.8;
  }
  function fromRead(items, counts) {
    var out = [], arts = [], agents = {}, facts = {}, printed = {}, byPage = {};
    items = (items || []).filter(Boolean); items.forEach(function (g) { if (g.pr) printed[g.pr] = g.page; byPage[g.page] = g; });
    var on = function (page) { return arts.filter(function (a) { return a.parts.some(function (p) { return p.p === page; }); }); };
    var last = function (l) { return l[l.length - 1]; };
    var place = function (b, g) {                                                         // -> [article, how] for a continued part
      var c = [], head = b.jt || b.title;
      if (b.from && printed[b.from] && printed[b.from] < g.page) c = on(printed[b.from]);
      if (c.length) return [c.filter(function (a) { return a.parts.some(function (p) { return g.pr && (facts[p.i] || {}).on === g.pr; }); })[0] || c.filter(function (a) { return sameHead(a.t, head, true); })[0] || last(c), 'printed'];
      if (g.pr) c = arts.filter(function (a) { return (facts[last(a.parts).i] || {}).on === g.pr; });
      if (c.length === 1) return [c[0], 'printed'];
      if (head) { c = arts.filter(function (a) { return sameHead(a.t, head, true); }); if (c.length) return [last(c), 'headline']; }
      if (b.from) return null;                                                            // it names a page that has no article: do not guess
      var q = g.page - 1; while (byPage[q] && byPage[q].kind === 'ads-only') q--;
      c = on(q); return c.length ? [c.filter(function (a) { return (facts[last(a.parts).i] || {}).cont; })[0] || last(c), 'order'] : null;
    };
    items.forEach(function (g) {
      (g.blocks || []).forEach(function (b, n) {
        var id = 'p' + g.page + 'b' + n, x = { id: id, k: 'other', t: b.title || '', parts: [{ i: id, p: g.page }] };
        if (b.announcesEvent) x.ev = 1;
        if (b.kind === 'editorial-start' || b.kind === 'editorial-continuation') {
          facts[id] = { on: b.on || 0, cont: !!b.cont }; x.k = 'article';
          var jump = /\bcont(inued|'?d)?\b/i.test(b.title || ''), to = null;
          if (b.kind === 'editorial-continuation' || b.from) { to = place(b, g); if (!to) { x.loose = 1; x.t = b.jt || b.title || ''; } }
          else { var twin = arts.filter(function (a) { return last(a.parts).p !== g.page && sameHead(a.t, b.title, jump); }); if (twin.length) to = [last(twin), 'headline']; }
          if (to) { to[0].parts.push({ i: id, p: g.page, w: to[1] }); if (x.ev) to[0].ev = 1; return; }
          arts.push(x);
        } else if (b.kind === 'ad') {
          x.k = b.house ? 'house' : 'ad'; x.t = b.advertiser || b.title || ''; x.z = b.adSize || 'smaller';
          if (b.itemCount && !b.house) x.n = +b.itemCount; if (b.containsAds > 1) x.ins = +b.containsAds;
        } else if (b.kind === 'directory' && b.textAdCount) { x.k = 'textad'; x.t = b.textAdCategory || b.title || 'Directory'; x.n = +b.textAdCount; }
        else if (b.kind === 'event-listings') { x.k = 'event'; x.n = +b.itemCount || 0; }
        else if (b.kind === 're-listings') { x.k = 'listing'; x.n = +b.itemCount || 0; }
        else x.s = OTHER_WORDS[b.kind] || '';
        out.push(x);
      });
      (g.agents || []).forEach(function (a, n) { agent(a, g.page, 'p' + g.page + 'a' + n); });
    });
    function agent(a, page, id) {
      a = String(a || '').trim(); var k = a.toLowerCase(); if (!a) return;
      if (agents[k]) { if (!agents[k].parts.some(function (p) { return p.p === page; })) agents[k].parts.push({ i: id, p: page }); return; }
      out.push(agents[k] = { id: id, k: 'agent', t: a, parts: [{ i: id, p: page }] });
    }
    ((counts && counts.agentList) || []).forEach(function (a, n) {                         // names the first count took from an ad itself
      var k = String(a).trim().toLowerCase(); if (agents[k]) return;
      var ad = out.filter(function (x) { return x.k === 'ad' && x.t.trim().toLowerCase() === k; })[0]; if (ad) agent(a, ad.parts[0].p, 'p' + ad.parts[0].p + 'g' + n);
    });
    return out;
  }

  // ── counts, from the tiles ───────────────────────────────
  function sizes() { return (H.sizes || [['smaller', 'Other']]).slice(); }
  function sum(list) {
    var c = { articles: 0, ads: {}, adList: [], house: 0, textAds: {}, inside: [], re: { listings: 0, agents: 0 }, agentList: [], events: 0, eventPieces: 0, eventPieceList: [] }, adv = {}, ag = {};
    sizes().forEach(function (z) { c.ads[z[0]] = 0; });
    list.forEach(function (x) {
      if (x.x) return; var t = String(x.t || '').trim();
      if (x.k === 'article') { if (!x.loose) c.articles++; }
      else if (x.k === 'ad') { var z = x.z || 'smaller'; c.ads[z] = (c.ads[z] || 0) + 1; if (t) adv[t.toLowerCase()] = t; c.re.listings += +x.n || 0; if (x.ins > 1) c.inside.push({ name: t || 'Ad on page ' + x.parts[0].p, n: x.ins }); }
      else if (x.k === 'house') c.house++;
      else if (x.k === 'textad') { var k = t || 'Directory'; c.textAds[k] = (c.textAds[k] || 0) + (+x.n || 0); }
      else if (x.k === 'listing') c.re.listings += +x.n || 0;
      else if (x.k === 'event') c.events += +x.n || 0;
      else if (x.k === 'agent') ag[t.toLowerCase() || x.id] = t || 'Agent on page ' + x.parts[0].p;
      if (x.ev && (x.k === 'article' || x.k === 'ad')) { c.eventPieces++; if (t) c.eventPieceList.push(t); }
    });
    var vals = function (o) { return Object.keys(o).map(function (k) { return o[k]; }); };
    c.adList = vals(adv).slice(0, 200); c.agentList = vals(ag).slice(0, 200); c.re.agents = vals(ag).length; c.eventPieceList = c.eventPieceList.slice(0, 60);
    return c;
  }
  function get(c, path) { var k = path.split('.'); return k.length > 1 ? (c[k[0]] || {})[k[1]] : c[k[0]]; }
  function put(c, path, v) { var k = path.split('.'); if (k.length > 1) { c[k[0]] = Object.assign({}, c[k[0]] || {}); c[k[0]][k[1]] = v; } else c[k[0]] = v; }
  function paths() { return ['articles'].concat(sizes().map(function (z) { return 'ads.' + z[0]; }), ['textAds', 're.listings', 're.agents', 'events', 'eventPieces', 'house']); }
  function typedOf(read) {                                                                // the counts typed by hand on this issue
    var c = read.counts || {}, o = {}, none = !(read.items || []).length && !(read.pieces || []).length; if (c.typed) return copy(c.typed);
    if (c.articles != null && typeof c.articles !== 'object') o.articles = +c.articles;    // before v1.0.27 articles were always typed
    if (!c.edited && !none) return o;
    var was = sum(fromRead(read.items, c));
    paths().forEach(function (p) { var v = get(c, p); if (p !== 'articles' && v != null && (none || JSON.stringify(v) !== JSON.stringify(get(was, p)))) o[p] = v; });
    return o;
  }
  function tilesOf(read) { return read.pieces ? copy(read.pieces) : fromRead(read.items, read.counts); }
  function counts(tiles, typed, old) {
    var c = sum(tiles), k = Object.keys(typed || {}); old = old || {};
    k.forEach(function (p) { put(c, p, typed[p]); });
    c.typed = copy(typed || {}); if (old.reader) c.reader = old.reader; if (k.length && old.edited) c.edited = old.edited; return c;
  }
  function correct(read, edits, who) {                                                    // counts typed on the Content tab; '' goes back to the tiles
    var typed = typedOf(read); Object.keys(edits).forEach(function (p) { var v = edits[p]; if (v === '' || v == null) delete typed[p]; else typed[p] = v; });
    var old = Object.assign({}, read.counts || {}, { edited: { by: who || '', at: new Date().toISOString() } }); return counts(tilesOf(read), typed, old);
  }

  // ── one issue ────────────────────────────────────────────
  function take(d, read) {
    d.r = read; d.items = read.items || []; d.at = read.updatedAt || ''; d.first = sum(fromRead(d.items, read.counts)); d.base = { tiles: tilesOf(read), typed: typedOf(read) }; d.work = copy(d.base); d.joining = '';
    var ps = d.items.map(function (g) { return g.page; }), n = read.pages || 1; if (!ps.length) for (var i = 1; i <= n; i++) ps.push(i);
    d.pages = ps.sort(function (a, b) { return a - b; }); if (d.pages.indexOf(d.page) < 0) d.page = d.pages[0];
  }
  function path(d) { return '/vl/prospects/publishers/' + d.P.id + '/reads/' + d.r.id; }
  function open(P, r, src) {
    var d = D[r.id]; openId = r.id; backY = window.scrollY; listTop = 0;
    if (!d) d = D[r.id] = { P: P, r: r, pages: [], page: 1, pics: null };
    d.P = P; if (src) pictures(d, src);
    if (d.work && dirtyOne(d)) { H.paint(); return; }
    d.work = null; d.err = ''; H.paint();
    H.call(path(d)).then(function (j) { take(d, j.read); }, function (e) { d.err = msg(e); }).then(function () { if (openId === r.id) { H.paint(); show('qir'); } });
  }
  function close() { openId = ''; H.paint(); window.scrollTo(0, backY); }
  function cur() { return D[openId] || null; }
  function sig(w) { return w.tiles.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; }).map(canon).join() + canon(w.typed); }
  function dirtyOne(d) { return !!(d && d.work) && sig(d.work) !== sig(d.base); }
  function dirty(pid, rid) { return Object.keys(D).some(function (k) { return (!pid || D[k].P.id === pid) && (!rid || k === rid) && dirtyOne(D[k]); }); }
  function isOpen(P) { var d = cur(); return !!d && d.P.id === P.id; }
  function tile(d, id) { return d.work.tiles.filter(function (x) { return x.id === id; })[0]; }
  function was(d, id) { return d.base.tiles.filter(function (x) { return x.id === id; })[0]; }
  function onPage(d, n) { return d.work.tiles.filter(function (x) { return x.parts.some(function (p) { return p.p === n; }); }); }
  function pagesOf(x) { var o = []; x.parts.forEach(function (p) { if (o.indexOf(p.p) < 0) o.push(p.p); }); return o.sort(function (a, b) { return a - b; }); }
  function pp(x) { return 'p. ' + pagesOf(x).join(', '); }
  function changed(d, x) { var b = was(d, x.id); return !b || canon(b) !== canon(x); }
  function undo(d, id) {                                                                  // puts a tile back, with every tile its join or split touched
    var ids = {}, grew = true; ids[id] = 1; var all = d.base.tiles.concat(d.work.tiles), part = {};
    while (grew) { grew = false; all.forEach(function (x) { var hit = ids[x.id] || x.parts.some(function (p) { return part[p.i]; }); if (!hit) return; if (!ids[x.id]) { ids[x.id] = 1; grew = true; } x.parts.forEach(function (p) { if (!part[p.i]) { part[p.i] = 1; grew = true; } }); }); }
    var keep = d.work.tiles.filter(function (x) { return !ids[x.id]; }), back = d.base.tiles.filter(function (x) { return ids[x.id]; }).map(copy), place = {};
    d.base.tiles.forEach(function (x, n) { place[x.id] = n; }); d.work.tiles = keep.concat(back).sort(function (a, b) { return (place[a.id] == null ? 1e6 : place[a.id]) - (place[b.id] == null ? 1e6 : place[b.id]); });
  }
  function missing(d) {
    var o = []; d.work.tiles.forEach(function (x) { if (x.x) return; var p = x.parts[0].p;
      if (x.k === 'article' && x.loose) o.push({ label: 'Page ' + p + ': join the continued part, or make it its own article', act: 'page', v: p });
      if (x.k === 'ad' && !x.z) o.push({ label: 'Page ' + p + ': choose the size of ' + (x.t ? 'the ' + x.t + ' ad' : 'the ad'), act: 'page', v: p }); });
    return o;
  }

  // ── drawing ──────────────────────────────────────────────
  function label(d) { return H.title(d.P, d.r.titleId) + ' · ' + (d.r.label || H.month(d.r.month)); }
  function html(P) {
    var d = cur(), back = '<a class="qpr-lk qir-back" data-qir="back">‹ All issues</a>';
    if (d.err) return '<div id="qir" class="qir">' + back + '<div class="qir-load"><b>The issue could not be opened.</b><span>' + esc(d.err) + '</span><button type="button" class="qpf-btn" data-qir="again">Try again</button></div></div>';
    if (!d.work) return '<div id="qir" class="qir">' + back + '<div class="qir-load"><i class="qir-spin"></i><b>Opening ' + esc(label(d)) + '</b><span>Getting its pages and pieces…</span></div></div>';
    return '<div id="qir" class="qir' + (d.pics ? ' has-pics' : '') + '">' + back + '<div id="qir-head">' + head(d) + '</div><div id="qir-sum" class="qir-sum">' + strip(d) + '</div>' +
      (d.items.length ? '' : '<div class="qir-warn">' + (d.r.source && d.r.source !== 'typed' ? 'The page detail of this read is gone: a typed count saved before 24 December replaced it. Read the PDF again with Add an issue to get its tiles, or confirm the typed counts as they are.' : 'This issue was typed in, not read from pages. Confirm the typed counts, or add its pieces.') + '</div>') +
      '<div class="qir-body"><div class="qir-pages" id="qir-pages">' + d.pages.map(function (n) { return row(d, n); }).join('') + '</div>' +
      (d.pics ? '<div class="qir-pic" id="qir-pic">' + pic(d) + '</div>' : '') + '<div class="qir-main" id="qir-main">' + main(d) + '</div></div><div id="qir-rail">' + rail(d) + '</div></div>';
  }
  function head(d) {
    var r = d.r, c = !!r.confirmedAt;
    return '<div class="qir-h"><h3>' + esc(label(d)) + '</h3><span class="qir-pill' + (c ? ' ok' : '') + '">' + (c ? 'Confirmed' : 'Unconfirmed') + '</span>' +
      '<span class="qir-meta">' + (c ? esc(day(r.confirmedAt)) + (r.confirmedBy ? ' by ' + esc(r.confirmedBy) : '') + ' · ' : '') + plural(d.pages.length, 'page') + '</span>' +
      (dirtyOne(d) ? '<a class="qpr-lk" data-qir="cancel">Cancel changes</a>' : c ? '<a class="qpr-lk" data-qir="unconfirm">Undo confirm</a>' : '') + '<span class="qir-sp"></span>' +
      (d.picMsg ? '<span class="qir-picmsg' + (d.picBad ? ' bad' : '') + '" id="qir-picmsg">' + esc(d.picMsg) + '</span>' : '') +
      '<label class="qpf-btn ghost qir-file">' + (d.pics ? 'Change PDF' : 'Show page pictures') + '<input type="file" accept="application/pdf" id="qir-pdf" hidden></label></div>';
  }
  function day(s) { var x = new Date(s); return isNaN(x) ? '' : x.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function groups() { return [['Articles', ['articles']], ['Ads', sizes().map(function (z) { return 'ads.' + z[0]; })], ['Text ads', ['textAds']], ['Listings', ['re.listings']], ['Agents', ['re.agents']], ['Events', ['events']], ['House ads', ['house']]]; }
  function total(c, ps) { return ps.reduce(function (t, p) { var v = get(c, p); return t + (v && typeof v === 'object' ? Object.keys(v).reduce(function (a, k) { return a + (+v[k] || 0); }, 0) : +v || 0); }, 0); }
  function strip(d) {
    var raw = sum(d.work.tiles), eff = counts(d.work.tiles, d.work.typed), saved = counts(d.base.tiles, d.base.typed);
    return groups().map(function (g, n) {
      var v = total(eff, g[1]), first = total(d.first, g[1]), typed = g[1].some(function (p) { return d.work.typed[p] != null; }), tiles = total(raw, g[1]);
      return '<div class="qir-c' + (v !== total(saved, g[1]) ? ' set' : '') + '"><span>' + g[0] + '</span><b>' + v + '</b><small>' +
        (typed ? 'typed' + (d.items.length || d.work.tiles.length ? ', tiles say ' + tiles + ' <a class="qpr-lk" data-qir="untype" data-v="' + n + '">Use tiles</a>' : '') : v !== first ? 'reader found ' + first : '') + '</small></div>';
    }).join('');
  }
  function row(d, n) {
    var g = d.items.filter(function (x) { return x.page === n; })[0] || {}, l = onPage(d, n).filter(function (x) { return !x.x; }), has = function (k) { return l.some(function (x) { return x.k === k; }); };
    var w = g.kind === 'ads-only' || !g.kind ? '' : has('event') ? 'Events page' : has('listing') ? 'Real estate page' : '', look = l.some(function (x) { return (x.k === 'article' && x.loose) || (x.k === 'ad' && !x.z); });
    var ch = d.work.tiles.concat(d.base.tiles).some(function (x) { return x.parts.some(function (p) { return p.p === n; }) && (!tile(d, x.id) || changed(d, tile(d, x.id))); });
    return '<button type="button" class="qir-pg' + (n === d.page ? ' on' : '') + (ch ? ' set' : '') + '" data-qir="page" data-v="' + n + '"' + (n === d.page ? ' aria-current="true"' : '') + '>' +
      (d.pics ? '<span class="qir-th" data-qir-th="' + n + '">' + (d.pics.small[n] ? '<img alt="" src="' + d.pics.small[n] + '">' : '') + '</span>' : '') +
      '<span class="qir-pt"><b>Page ' + n + '</b><span>' + esc(w || PAGE_WORDS[g.kind] || '') + '</span></span><span class="qir-pn' + (look ? ' look' : '') + '"' + (look ? ' title="Something here needs you before Confirm"' : '') + '>' + (look ? '!' : l.length) + '</span></button>';
  }
  function pic(d) { var s = d.pics.big[d.page]; return s ? '<button type="button" data-qir="zoom" title="Show larger"><img alt="Page ' + d.page + '" src="' + s + '"></button>' : '<div class="qir-pwait"><i class="qir-spin"></i>Drawing page ' + d.page + '…</div>'; }
  function main(d) {
    var l = onPage(d, d.page), i = d.pages.indexOf(d.page), nav = function (to, t) { return '<button type="button" class="qpf-btn ghost" data-qir="page" data-v="' + to + '"' + (to == null ? ' disabled' : '') + '>' + t + '</button>'; };
    return '<div class="qir-mh"><h4>Found on page ' + d.page + '</h4><span class="qir-sp"></span>' + nav(d.pages[i - 1], 'Previous') + nav(d.pages[i + 1], 'Next page') + '</div>' +
      (l.length ? '<div class="qir-t qir-cols"><span>Kind</span><span>Ad size</span><span>Count</span><span>Name or headline</span><span></span></div>' + l.map(function (x) { return card(d, x); }).join('') : '<div class="qir-none">Nothing was found on this page.</div>') +
      '<a class="qpr-lk qir-add" data-qir="add">+ Add piece</a>';
  }
  function opts(l, v) { return l.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
  function card(d, x) {
    var b = was(d, x.id) || null, id = esc(x.id), ch = changed(d, x), set = function (f) { return b && (b[f] == null ? '' : b[f]) !== (x[f] == null ? '' : x[f]) ? ' set' : ''; }, off = x.x ? ' disabled' : '';
    var struct = !b || x.x || JSON.stringify(b.parts) !== JSON.stringify(x.parts) || !!b.loose !== !!x.loose;
    var z = sizes(); if (x.z && !z.some(function (s) { return s[0] === x.z; })) z.push([x.z, x.z]); if (!x.z) z.unshift(['', 'Size?']);
    var num = COUNTED[x.k] || x.k === 'ad';
    return '<div class="qir-card' + (struct ? ' set' : '') + (x.x ? ' gone' : '') + '" data-card="' + id + '"><div class="qir-t">' +
      '<select class="qpr-sel' + set('k') + '" data-qir-in="k" data-id="' + id + '" aria-label="Kind"' + off + '>' + opts(KINDS, x.k) + '</select>' +
      (x.k === 'ad' ? '<select class="qpr-sel' + set('z') + (x.z ? '' : ' need') + '" data-qir-in="z" data-id="' + id + '" aria-label="Ad size"' + off + '>' + opts(z, x.z || '') + '</select>' : '<span></span>') +
      (num ? '<input class="qpr-in' + set('n') + '" type="number" min="0" max="999" data-qir-in="n" data-id="' + id + '" aria-label="' + (x.k === 'ad' ? 'Homes shown in the ad' : 'Count') + '" title="' + (x.k === 'ad' ? 'Homes shown in the ad' : 'How many') + '" placeholder="' + (x.k === 'ad' ? 'homes' : '') + '" value="' + esc(x.n == null ? '' : x.n) + '"' + off + '>' : '<span></span>') +
      '<input class="qpr-in' + set('t') + '" maxlength="200" data-qir-in="t" data-id="' + id + '" aria-label="Name or headline" title="' + esc(x.t) + '" value="' + esc(x.t) + '" placeholder="' + (x.loose ? 'Continued from an earlier page' : 'No name was read') + '"' + off + '>' +
      (x.x ? '<span></span>' : '<button type="button" class="qir-x" data-qir="remove" data-id="' + id + '" aria-label="Remove this piece" title="Remove this piece">×</button>') + '</div>' +
      '<div class="qir-n"><span>' + noteOf(x) + '</span>' + (x.x ? '' : joins(d, x)) + '<span class="qir-sp"></span><a class="qpr-lk" data-qir="undo" data-id="' + id + '"' + (ch ? '' : ' hidden') + '>' + (x.x ? 'Put back' : 'Cancel') + '</a></div></div>';
  }
  function noteOf(x) {
    var o = [pp(x)], how = ''; if (x.x) return pp(x) + ' · removed when you save';
    if (x.k === 'article' && x.parts.length > 1) { ['hand', 'order', 'headline', 'printed'].some(function (w) { return x.parts.some(function (p) { return p.w === w; }) && (how = JOIN_WORDS[w]); }); if (how) o.push(how); }
    if (x.k === 'article' && x.loose) o = ['<b>' + pp(x) + ' · continued from another page, not counted yet</b>'];
    if (x.s && x.k === 'other') o.push(x.s); if (x.ins > 1 && x.k === 'ad') o.push('holds ' + x.ins + ' businesses, counts as one ad'); if (x.ev && (x.k === 'ad' || x.k === 'article')) o.push('announces an event'); if (x.by) o.push('added by you');
    return o.join(' · ');
  }
  function joins(d, x) {
    if (x.k !== 'article') return ''; var id = esc(x.id), pg = pagesOf(x), later = pg.slice(1);
    var arts = d.work.tiles.filter(function (y) { return y.k === 'article' && y !== x && !y.x && !y.loose; });
    if (x.loose || d.joining === x.id) return '<select class="qpr-sel qir-join" data-qir-in="join" data-id="' + id + '" aria-label="Join to"><option value="">' + (x.loose ? 'It continues…' : 'Same article as…') + '</option>' +
      opts(arts.map(function (y) { return [y.id, pp(y) + ' · ' + (y.t || 'No headline')]; }), '') + '</select>' + (x.loose ? '<a class="qpr-lk" data-qir="own" data-id="' + id + '">Its own article</a>' : '<a class="qpr-lk" data-qir="nojoin">Never mind</a>');
    return (arts.length ? '<a class="qpr-lk" data-qir="join" data-id="' + id + '">Join</a>' : '') + (later.length === 1 ? '<a class="qpr-lk" data-qir="split" data-id="' + id + '" data-v="' + later[0] + '">Split off p. ' + later[0] + '</a>'
      : later.length ? '<select class="qpr-sel qir-split" data-qir-in="split" data-id="' + id + '" aria-label="Split off a page"><option value="">Split off…</option>' + opts(later.map(function (p) { return [String(p), 'Page ' + p]; }), '') + '</select>' : '');
  }
  function rail(d) {
    var c = !!d.r.confirmedAt, dy = dirtyOne(d), miss = missing(d); if (!window.IxSaveRail || (c && !dy)) return '';
    var o = { key: 'qir', attr: 'data-qir', note: d.busy ? 'Saving…' : c ? 'This issue stays confirmed with your changes.' : miss.length ? 'These need you before the issue can be confirmed.' : 'Confirm when the tiles match the printed issue. The plan uses confirmed issues only.' };
    if (miss.length) o.ready = { items: miss.map(function (m) { m.ok = false; return m; }) };
    if (dy) o.cancel = { label: 'Cancel changes', act: 'cancel', disabled: !!d.busy };
    if (c) o.save = { label: 'Save', act: 'save', disabled: !!d.busy || !!miss.length };
    else { if (dy) o.after = '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" data-qir="save"' + (d.busy ? ' disabled' : '') + '>Save</button>'; o.save = { label: 'Confirm issue', act: 'confirm', disabled: !!d.busy || !!miss.length }; }
    return window.IxSaveRail.html(o);
  }
  function fill(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function around(d) { fill('qir-head', head(d)); fill('qir-sum', strip(d)); fill('qir-rail', rail(d)); pagesPaint(d); }
  function pagesPaint(d) { var e = $('qir-pages'); if (!e) return; var t = e.scrollTop; e.innerHTML = d.pages.map(function (n) { return row(d, n); }).join(''); e.scrollTop = t; }
  function redraw(d) { around(d); fill('qir-main', main(d)); }
  function show(id) { var e = $(id); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); }
  function after() { var e = $('qir-pages'); if (e) e.scrollTop = listTop; }              // the host painted the whole tab
  function go(d, n) {
    d.page = n; d.joining = ''; pagesPaint(d); fill('qir-main', main(d)); if (d.pics) { fill('qir-pic', pic(d)); bigPic(d, n); }
    var e = $('qir-pages'), r = e && e.querySelector('.on'); if (r && e.scrollHeight > e.clientHeight) { if (r.offsetTop < e.scrollTop) e.scrollTop = r.offsetTop; else if (r.offsetTop + r.offsetHeight > e.scrollTop + e.clientHeight) e.scrollTop = r.offsetTop + r.offsetHeight - e.clientHeight; }
    show('qir-main');
  }

  // ── page pictures: drawn here from the PDF, never stored ──
  function pictures(d, src) {
    var P = d.pics = { small: {}, big: {}, doc: null }; d.picMsg = ''; d.picBad = false; d.srcBusy = P;
    if (!src.pdf) { (src.imgs || []).forEach(function (im, i) { P.small[i + 1] = P.big[i + 1] = 'data:' + im.mime + ';base64,' + im.base64; }); return; }
    d.picMsg = 'Opening the PDF…';
    H.pdfjs().then(function (lib) { return src.pdf.arrayBuffer().then(function (b) { return lib.getDocument({ data: b }).promise; }); }).then(function (doc) {
      if (d.pics !== P) return; P.doc = doc; d.picMsg = ''; (src.imgs || []).forEach(function (im, i) { P.small[doc.numPages + i + 1] = P.big[doc.numPages + i + 1] = 'data:' + im.mime + ';base64,' + im.base64; });
      var want = (d.r.pages || doc.numPages) - (src.imgs || []).length; if (doc.numPages !== want) { d.picBad = true; d.picMsg = 'This PDF has ' + doc.numPages + ' pages and the read has ' + want + '. Check it is the right issue.'; }
      if (cur() === d && d.work) fill('qir-head', head(d)); bigPic(d, d.page).then(function () { var n = 0, next = function () { if (d.pics !== P || ++n > doc.numPages) return; return draw(P, n, THUMB).then(function (s) { P.small[n] = s; var e = document.querySelector('[data-qir-th="' + n + '"]'); if (e && cur() === d) e.innerHTML = '<img alt="" src="' + s + '">'; }).then(next); }; return next(); }).catch(function (e) { bad(d, P, e); });
    }).catch(function (e) { bad(d, P, e); });
  }
  function bad(d, P, e) { if (d.pics !== P) return; d.pics = null; d.picBad = true; d.picMsg = 'The PDF could not be shown: ' + msg(e); if (cur() === d) H.paint(); }
  function draw(P, n, w) {
    return P.doc.getPage(n).then(function (g) { var v0 = g.getViewport({ scale: 1 }), v = g.getViewport({ scale: w / v0.width }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height);
      return g.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { return c.toDataURL('image/jpeg', 0.82); }); });
  }
  function bigPic(d, n) {
    var P = d.pics; if (!P || !P.doc || P.big[n] || n > P.doc.numPages) return Promise.resolve();
    return draw(P, n, BIG).then(function (s) { P.big[n] = s; if (cur() === d && d.page === n && d.pics === P) fill('qir-pic', pic(d)); });
  }
  function zoom(d) {
    var o = document.createElement('div'); o.className = 'qir-zoom'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Page ' + d.page); o.innerHTML = '<img alt="Page ' + d.page + '" src="' + d.pics.big[d.page] + '"><button type="button">Close</button>';
    var end = function () { o.remove(); document.removeEventListener('keydown', key); }, key = function (e) { if (e.key === 'Escape') end(); };
    o.addEventListener('click', end); document.addEventListener('keydown', key); document.body.appendChild(o); o.lastChild.focus();
  }

  // ── saving ───────────────────────────────────────────────
  function save(d, confirm) {
    if (d.busy || (missing(d).length && (confirm || d.r.confirmedAt))) return;
    var tiles = d.work.tiles.filter(function (x) { return !x.x; }), typed = d.work.typed, b = { pieces: tiles, counts: counts(tiles, typed, d.r.counts), updatedAt: d.at }; if (confirm) b.confirm = true;
    d.busy = true; redraw(d); var name = label(d);
    H.call(path(d) + '/save', b).then(function (j) {
      d.busy = false; if (JSON.stringify(j.read.pieces) !== JSON.stringify(tiles) || (confirm && !j.read.confirmedAt)) throw new Error('it did not read back the same as it was sent. Reload the page and check it');
      take(d, j.read); H.saved(d.P, j.read);
      if (confirm) { if (openId === d.r.id) close(); H.note('<b>' + esc(name) + '</b> is confirmed. The plan can use it now.'); }
      else { if (cur() === d) H.paint(); H.note('Saved <b>' + esc(name) + '</b>.' + (d.r.confirmedAt ? '' : ' It is not confirmed yet.')); }
    }).catch(function (e) { d.busy = false; if (cur() === d) redraw(d); H.note('Not saved: ' + esc(/Unknown route/.test(msg(e)) ? 'the ix-prospect Worker needs v1.0.27' : msg(e)) + '.', true); });
  }
  function unconfirm(d) {
    if (d.busy) return; d.busy = true;
    H.call(path(d) + '/save', { confirm: false, updatedAt: d.at }).then(function (j) { d.r = j.read; d.at = j.read.updatedAt; H.saved(d.P, j.read); H.note('<b>' + esc(label(d)) + '</b> is no longer confirmed.'); }, function (e) { H.note('Not changed: ' + esc(msg(e)) + '.', true); }).then(function () { d.busy = false; if (cur() === d) redraw(d); });
  }
  function saved(read) { var d = D[read.id]; if (!d || !d.work) return; d.r = read; d.at = read.updatedAt || ''; d.base.typed = typedOf(read); d.work.typed = copy(d.base.typed); }   // counts typed on the Content tab

  // ── clicks and typing ────────────────────────────────────
  function join(d, x, to) { x.parts.forEach(function (p) { to.parts.push({ i: p.i, p: p.p, w: 'hand' }); }); to.parts.sort(function (a, b) { return a.p - b.p; }); if (x.ev) to.ev = 1; if (!to.t) to.t = x.t; d.work.tiles = d.work.tiles.filter(function (y) { return y !== x; }); d.joining = ''; }
  function split(d, x, page) {
    var off = x.parts.filter(function (p) { return p.p === page; }); x.parts = x.parts.filter(function (p) { return p.p !== page; });
    var id = d.work.tiles.some(function (y) { return y.id === off[0].i; }) ? off[0].i + 's' : off[0].i, b = was(d, id);
    d.work.tiles.push({ id: id, k: 'article', t: (b && b.t) || '', parts: off.map(function (p) { return { i: p.i, p: p.p }; }) });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qir]'), d = cur(); if (!b || b.disabled || !d) return; e.stopPropagation();
    var a = b.getAttribute('data-qir'), id = b.getAttribute('data-id'), v = b.getAttribute('data-v'), x = id && d.work && tile(d, id);
    if (a === 'back') return close(); if (a === 'again') return open(d.P, d.r);
    if (!d.work || d.busy) return;
    if (a === 'page') return go(d, +v); if (a === 'zoom') return zoom(d); if (a === 'save') return save(d); if (a === 'confirm') return save(d, true); if (a === 'unconfirm') return unconfirm(d);
    if (a === 'cancel') { d.work = copy(d.base); d.joining = ''; }
    else if (a === 'untype') groups()[+v][1].forEach(function (p) { delete d.work.typed[p]; });
    else if (a === 'add') { id = 'h' + Date.now().toString(36); d.work.tiles.push({ id: id, k: 'article', t: '', by: 'hand', parts: [{ i: id, p: d.page }] }); }
    else if (a === 'remove') { if (was(d, id)) x.x = 1; else if (x.by) d.work.tiles = d.work.tiles.filter(function (y) { return y !== x; }); else x.x = 1; }
    else if (a === 'undo') undo(d, id); else if (a === 'join') d.joining = id; else if (a === 'nojoin') d.joining = ''; else if (a === 'own') delete x.loose; else if (a === 'split') split(d, x, +v); else return;
    redraw(d); if (a === 'add') { var f = document.querySelector('#qir [data-qir-in="t"][data-id="' + id + '"]'); if (f) f.focus(); }
  }, true);
  document.addEventListener('change', function (e) {
    var d = cur(), t = e.target; if (!d || !t.getAttribute) return;
    if (t.id === 'qir-pdf') { e.stopPropagation(); if (t.files[0]) { pictures(d, { pdf: t.files[0] }); H.paint(); } return; }
    var f = t.getAttribute('data-qir-in'); if (!f || !d.work || f === 't' || f === 'n') return; e.stopPropagation(); var x = tile(d, t.getAttribute('data-id')), v = t.value; if (!x) return;
    if (f === 'join') { if (!v) return; join(d, x, tile(d, v)); }
    else if (f === 'split') { if (!v) return; split(d, x, +v); }
    else if (f === 'k') { var b = was(d, x.id); x.k = v; if (COUNTED[v] && x.n == null) x.n = 1; else if (!COUNTED[v] && v !== 'ad' && !(b && b.n != null)) delete x.n; if (b && b.k === v) { ['n', 'z'].forEach(function (p) { if (b[p] == null) delete x[p]; }); } if (v !== 'article') delete x.loose; else if (b && b.k === v && b.loose) x.loose = 1; }
    else x[f] = v;
    redraw(d);
  }, true);
  document.addEventListener('input', function (e) {
    var d = cur(), t = e.target, f = t.getAttribute && t.getAttribute('data-qir-in'); if (!d || !d.work || (f !== 't' && f !== 'n')) return; e.stopPropagation();
    var x = tile(d, t.getAttribute('data-id')); if (!x) return; var b = was(d, x.id);
    if (f === 't') x.t = t.value; else if (t.value === '') { if (b && b.n === 0) x.n = 0; else delete x.n; } else x.n = Math.max(0, Math.min(999, parseInt(t.value, 10) || 0));
    t.classList.toggle('set', !!b && (b[f] == null ? '' : b[f]) !== (x[f] == null ? '' : x[f]));
    var u = t.closest('.qir-card').querySelector('[data-qir="undo"]'); if (u) u.hidden = !changed(d, x); around(d);
  }, true);
  document.addEventListener('scroll', function (e) { if (e.target && e.target.id === 'qir-pages') listTop = e.target.scrollTop; }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty() || Object.keys(D).some(function (k) { return D[k].busy; })) { e.preventDefault(); e.returnValue = ''; } });

  window.QuillIssueReview = { VERSION: VERSION, host: function (h) { H = h; }, open: open, isOpen: isOpen, html: html, after: after, dirty: dirty, saved: saved, correct: correct, counts: counts, fromRead: fromRead, forget: function (rid) { delete D[rid]; if (openId === rid) openId = ''; } };
})();
