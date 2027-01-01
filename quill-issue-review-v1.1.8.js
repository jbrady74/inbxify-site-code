// quill-issue-review-v1.1.8.js
// ============================================================
// INBXIFY — Quill · PROSPECT ISSUE REVIEW: check what the reader found in a print issue, then confirm it
//
// v1.1.8 (31 Dec 2026): the way back is Quill's one style, "← All issues" (.qh-back, quill-home css v2.0.3).
// v1.1.7 (25 Dec 2026): a piece of a larger ad is an Other piece, "Part of another ad", and is not counted (quill-print-revenue
//   v1.0.8 finds them). Same CSS (v1.1.3).
// v1.1.6 (25 Dec 2026): a hand-chosen ad size counts as measured whatever way ads are measured later (adRows b: 9). For
//   quill-print-revenue v1.0.4. Same CSS (v1.1.3).
// v1.1.5 (25 Dec 2026): an ad's tile keeps how it was measured (mv) and whether a community group placed it (c), for quill-print-revenue
//   v1.0.3. Same CSS (v1.1.3).
// v1.1.4 (25 Dec 2026): a masthead (the publisher's own box) starts as Other, not an article. An ad keeps where it sits on the page (x.b)
//   and whether its size was chosen by hand (x.h), so measuring again never changes a hand choice. Size chips sit four to a row and a
//   long name is cut with …, whole on hover. CSS v1.1.3.
// v1.1.3 (24 Dec 2026): AD SIZES FROM THE PUBLISHER'S OWN RATE CARD. Jeff, 24 Dec (voice): "things that you say are quarters seem
//   actually more like more than that." With a rate card saved (quill-print-revenue v1.0.0), an ad's size chips are the card's sizes and
//   special places, its card says what was measured, and an ad between two sizes, or that could not be measured, is flagged (Look)
//   until its page is checked or a size is chosen. The counts now also carry each ad (counts.adRows: advertiser, size, page), which
//   is what the revenue sums read. Without a card nothing changes. Pairs quill-issue-review-v1.1.2.css.
// v1.1.2 (24 Dec 2026): THE ZOOM IS THE ALLOCATOR'S VIEWER. Jeff, 24 Dec: "Click to zoom opens a new modal but is NOT zoomed enough!"
//   A click on the page opens ix-lightbox v1.2.0 (new on Quill) as wide as the window, at the spot clicked, with 150, 200 and
//   300%, drag to move and page turning; closing it leaves the review on the page last shown. Pages are drawn sharper for it
//   (HC-P-PR-5: ZOOM, 2600 px). The review's own pop-up is gone. Pairs quill-issue-review-v1.1.1.css.
// v1.1.1 (24 Dec 2026): while Quill is getting this issue's PDF from the publisher's website, the page's place says so, and the
//   pages appear when it comes (quill-prospecting v1.0.73). Pairs quill-issue-review-v1.1.0.css.
// v1.1.0 (24 Dec 2026, 🪶 QUILL - Prospect Issue Review S1): THE INTAKE REVIEW'S SURFACE. Jeff, 24 Dec: "Why doesn't it look the same as
//   the allocator? That presentation seems a lot better… we should see the pdf viewer without having to press another button."
//   · Laid out as the Allocator's Intake Review (ta-print-review, not used or changed): Pages or List, checked progress and
//     Next page that needs a look; page pictures in two columns, the page large in the middle, a card for each piece on the
//     right with its kind (and ad size) as chips; Mark page checked goes on to the next page.
//   · THE PDF IS KEPT WITH THE ISSUE (ix-prospect v1.0.28, R2) and shows on opening. An issue without one asks for it once,
//     in the page's own place. This replaces "pictures are not stored" in the scoping.
//   · Totals sit in the header; Articles, Listings, Agents, Events and House ads can be typed there. Flags (Look): a continued
//     part with no article, an ad with no size, a page joined only by page order, no name, an empty calendar or listing.
//   · Checked pages are saved with the counts (counts.checked). Confirm does not need them all; the rail says how many are left.
// v1.0.1 (24 Dec 2026): tokens only. v1.0.0: rulings PR-1 to PR-7, Jeff, 24 Dec (voice).
//   · THE TILES come from the issue's saved page detail the first time it is opened (nothing is read again); after a Save,
//     from what was saved. The reader's own page detail is never changed, so "reader: 19" always means what the reader found.
//   · JUMPED ARTICLES are one tile that lists its pages and counts once. Parts are joined by, in order: the printed "continued"
//     line, the headline, then page order (HC-P-PR-3). Join and Split change it.
//   · COUNTS are the tiles' sums, except where a count was typed by hand: the typed one wins, says so, and can be dropped.
//   · SAVE keeps the work without confirming. CONFIRM saves, stamps who and when, and goes back to the list. Changes to a
//     confirmed issue are saved with it still confirmed. Nothing is allocated and nothing goes to the CMS (PR-2).
//   USED BY quill-prospecting v1.0.74 and quill-print-revenue v1.0.0, which hands over its Worker calls, messages and paint (QuillIssueReview.host).
//   NEEDS ix-save-rail v1.0.3, ix-lightbox v1.2.0, quill-issue-review-v1.1.3.css, ps-shell and ix tokens.
//   HARDCODING (provisional): HC-P-PR-1 KINDS; HC-P-PR-3 the joining rule; HC-P-PR-5 picture widths. Ad sizes come from the
//     host and the read (HC-P-PR-2). HC-P-PR-4 (page types in words) now holds only OTHER_WORDS.
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.1.8', H = {}, D = {}, openId = '', backY = 0, listTop = 0;   // D: read id -> { P, r, items, base, work, page, … }
  var KINDS = [['article', 'Article'], ['ad', 'Ad'], ['textad', 'Text ads'], ['listing', 'Listings'], ['agent', 'Agent'], ['event', 'Events'], ['house', 'House ad'], ['other', 'Other']];   // HC-P-PR-1
  var COUNTED = { textad: 1, listing: 1, event: 1 };                                      // kinds whose tile holds a number
  var OTHER_WORDS = { letter: 'Letter', contents: 'Contents page', directory: 'Directory', 'ad-piece': 'Part of another ad' };
  var MAST_RE = /\b(masthead|nameplate|indicia|staff box|publisher.{0,3} (information|statement|box))\b/i;   // HC-P-PR-4
  function masthead(t) { return MAST_RE.test(t || ''); }
  var JOIN_WORDS = { printed: 'joined by the printed page number', headline: 'joined by the headline', order: 'joined by page order', hand: 'joined by you' };
  var THUMB = 180, BIG = 1400, ZOOM = 2600;                                                            // HC-P-PR-5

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
        if (b.kind === 'editorial-start' && masthead(b.title)) x.s = 'Masthead';
        else if (b.kind === 'editorial-start' || b.kind === 'editorial-continuation') {
          facts[id] = { on: b.on || 0, cont: !!b.cont }; x.k = 'article';
          var jump = /\bcont(inued|'?d)?\b/i.test(b.title || ''), to = null;
          if (b.kind === 'editorial-continuation' || b.from) { to = place(b, g); if (!to) { x.loose = 1; x.t = b.jt || b.title || ''; } }
          else { var twin = arts.filter(function (a) { return last(a.parts).p !== g.page && sameHead(a.t, b.title, jump); }); if (twin.length) to = [last(twin), 'headline']; }
          if (to) { to[0].parts.push({ i: id, p: g.page, w: to[1] }); if (x.ev) to[0].ev = 1; return; }
          arts.push(x);
        } else if (b.kind === 'ad') {
          x.k = b.house ? 'house' : 'ad'; x.t = b.advertiser || b.title || ''; x.z = b.adSize || 'smaller'; if (b.m) x.m = b.m; if (b.bx) { x.b = b.bx.slice(0, 4); if (b.bx[4]) x.mv = b.bx[4]; if (b.bx[5]) x.c = 1; } if (b.q) x.q = b.q;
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
  function sizesFor(d) { return ((H.sizesOf && H.sizesOf(d.P)) || sizes()).slice(); }       // the publisher's rate card, or the reader's names
  function sum(list) {
    var c = { articles: 0, ads: {}, adRows: [], adList: [], house: 0, textAds: {}, inside: [], re: { listings: 0, agents: 0 }, agentList: [], events: 0, eventPieces: 0, eventPieceList: [] }, adv = {}, ag = {};
    sizes().forEach(function (z) { c.ads[z[0]] = 0; });
    list.forEach(function (x) {
      if (x.x) return; var t = String(x.t || '').trim();
      if (x.k === 'article') { if (!x.loose) c.articles++; }
      else if (x.k === 'ad') { var z = x.z || 'smaller'; c.ads[z] = (c.ads[z] || 0) + 1; c.adRows.push(Object.assign({ a: t.slice(0, 80), z: z, p: x.parts[0].p }, x.q ? { q: x.q } : {}, x.h ? { b: 9 } : x.mv ? { b: x.mv } : {}, x.c ? { c: 1 } : {})); if (t) adv[t.toLowerCase()] = t; c.re.listings += +x.n || 0; if (x.ins > 1) c.inside.push({ name: t || 'Ad on page ' + x.parts[0].p, n: x.ins }); }
      else if (x.k === 'house') c.house++;
      else if (x.k === 'textad') { var k = t || 'Directory'; c.textAds[k] = (c.textAds[k] || 0) + (+x.n || 0); }
      else if (x.k === 'listing') c.re.listings += +x.n || 0;
      else if (x.k === 'event') c.events += +x.n || 0;
      else if (x.k === 'agent') ag[t.toLowerCase() || x.id] = t || 'Agent on page ' + x.parts[0].p;
      if (x.ev && (x.k === 'article' || x.k === 'ad')) { c.eventPieces++; if (t) c.eventPieceList.push(t); }
    });
    var vals = function (o) { return Object.keys(o).map(function (k) { return o[k]; }); };
    c.adRows = c.adRows.slice(0, 120); c.adList = vals(adv).slice(0, 200); c.agentList = vals(ag).slice(0, 200); c.re.agents = vals(ag).length; c.eventPieceList = c.eventPieceList.slice(0, 60);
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

  // ── one issue ────────────────────────────────────────────
  function take(d, read) {
    d.r = Object.assign({}, read, { pdf: d.r.pdf }); d.items = read.items || []; d.at = read.updatedAt || ''; d.first = sum(fromRead(d.items, read.counts));
    d.base = { tiles: tilesOf(read), typed: typedOf(read), done: ((read.counts || {}).checked || []).slice() }; d.work = copy(d.base); d.joining = '';
    var ps = d.items.map(function (g) { return g.page; }), n = read.pages || 1; if (!ps.length) for (var i = 1; i <= n; i++) ps.push(i);
    d.pages = ps.sort(function (a, b) { return a - b; }); if (d.pages.indexOf(d.page) < 0) d.page = d.pages[0];
  }
  function path(d) { return '/vl/prospects/publishers/' + d.P.id + '/reads/' + d.r.id; }
  function open(P, r, src) {
    var d = D[r.id]; openId = r.id; backY = window.scrollY; listTop = 0;
    if (!d) d = D[r.id] = { P: P, r: r, pages: [], page: 0, view: 'pages', show: 'all', pics: null };
    d.P = P; if (r.pdf) d.r.pdf = true;
    Object.keys(D).forEach(function (k) { var o = D[k].pics; if (k !== r.id && o) { D[k].pics = null; if (o.doc) o.doc.destroy(); } });   // one PDF in memory at a time
    if (src && (src.pdf || (src.imgs || []).length)) pictures(d, src); else if (!d.pics && d.r.pdf) stored(d);
    if (d.work && dirtyOne(d)) { H.paint(); show(); return; }
    d.work = null; d.err = ''; H.paint(); show();
    H.call(path(d)).then(function (j) { take(d, j.read); }, function (e) { d.err = msg(e); }).then(function () { if (openId === r.id) { H.paint(); show(); if (d.work) bigPic(d, d.page); } });
  }
  function close() { openId = ''; H.paint(); window.scrollTo(0, backY); }
  function cur() { return D[openId] || null; }
  function sig(w) { return w.tiles.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; }).map(canon).join() + canon(w.typed) + w.done.slice().sort(function (a, b) { return a - b; }).join(); }
  function dirtyOne(d) { return !!(d && d.work) && sig(d.work) !== sig(d.base); }
  function dirty(pid, rid) { return Object.keys(D).some(function (k) { return (!pid || D[k].P.id === pid) && (!rid || k === rid) && dirtyOne(D[k]); }); }
  function isOpen(P) { var d = cur(); return !!d && d.P.id === P.id; }
  function tile(d, id) { return d.work.tiles.filter(function (x) { return x.id === id; })[0]; }
  function was(d, id) { return d.base.tiles.filter(function (x) { return x.id === id; })[0]; }
  function at(x, n) { return x.parts.some(function (p) { return p.p === n; }); }
  function onPage(d, n) { return d.work.tiles.filter(function (x) { return at(x, n); }); }
  function pagesOf(x) { var o = []; x.parts.forEach(function (p) { if (o.indexOf(p.p) < 0) o.push(p.p); }); return o.sort(function (a, b) { return a - b; }); }
  function pp(x) { return 'p.' + pagesOf(x).join(', '); }
  function changed(d, x) { var b = was(d, x.id); return !b || canon(b) !== canon(x); }
  function undo(d, id) {                                                                  // puts a tile back, with every tile its join or split touched
    var ids = {}, grew = true; ids[id] = 1; var all = d.base.tiles.concat(d.work.tiles), part = {};
    while (grew) { grew = false; all.forEach(function (x) { var hit = ids[x.id] || x.parts.some(function (p) { return part[p.i]; }); if (!hit) return; if (!ids[x.id]) { ids[x.id] = 1; grew = true; } x.parts.forEach(function (p) { if (!part[p.i]) { part[p.i] = 1; grew = true; } }); }); }
    var keep = d.work.tiles.filter(function (x) { return !ids[x.id]; }), back = d.base.tiles.filter(function (x) { return ids[x.id]; }).map(copy), place = {};
    d.base.tiles.forEach(function (x, n) { place[x.id] = n; }); d.work.tiles = keep.concat(back).sort(function (a, b) { return (place[a.id] == null ? 1e6 : place[a.id]) - (place[b.id] == null ? 1e6 : place[b.id]); });
  }
  function must(x) { return x.x ? '' : x.k === 'article' && x.loose ? 'join the continued part, or make it its own article' : x.k === 'ad' && !x.z ? 'choose the size of ' + (x.t ? 'the ' + x.t + ' ad' : 'the ad') : ''; }
  function missing(d) { return d.work.tiles.filter(must).map(function (x) { return { label: 'Page ' + x.parts[0].p + ': ' + must(x), act: 'page', v: x.parts[0].p, ok: false }; }); }
  function doubt(x) {                                                                     // why a tile deserves a look, or ''
    if (x.x) return ''; if (must(x)) return must(x).charAt(0).toUpperCase() + must(x).slice(1);
    if (x.k === 'ad' && x.q) return x.q === 2 ? 'Its size could not be measured: choose it' : 'Its size is not a clear match to the rate card: check it';
    if (x.k === 'article' && x.parts.some(function (p) { return p.w === 'order'; })) return 'Its later page was joined because it comes next, not by a printed line';
    if (x.k !== 'other' && x.k !== 'event' && x.k !== 'listing' && !String(x.t || '').trim()) return 'No name was read';
    if ((x.k === 'event' || x.k === 'listing') && !x.n) return 'No entries were counted'; return '';
  }
  function isDone(d, n) { return d.work.done.indexOf(n) > -1; }
  function look(d, n) { return !isDone(d, n) && onPage(d, n).some(doubt) || onPage(d, n).some(must); }

  // ── drawing: the Intake Review's surface ─────────────────
  function label(d) { return H.title(d.P, d.r.titleId) + ' ' + (d.r.label || H.month(d.r.month)); }
  function html(P) {
    var d = cur(), back = '<div class="qir-back"><a class="qh-back" data-qir="back">← All issues of ' + esc(P.name) + '</a></div>';
    if (d.err) return '<div id="qir" class="qir">' + back + '<div class="qir-load"><b>The issue could not be opened.</b><span>' + esc(d.err) + '</span><button type="button" class="qpf-btn" data-qir="again">Try again</button></div></div>';
    if (!d.work) return '<div id="qir" class="qir">' + back + '<div class="qir-load"><i class="qir-spin"></i><b>Opening ' + esc(label(d)) + '</b><span>Getting its pages and pieces…</span></div></div>';
    return '<div id="qir" class="qir">' + back + '<div class="qir-head" id="qir-head">' + head(d) + '</div><div class="qir-sub" id="qir-sub">' + sub(d) + '</div>' +
      (d.view === 'list' ? '<div class="qir-list" id="qir-list">' + list(d) + '</div>'
        : '<div class="qir-body"><div class="qir-thumbs" id="qir-pages"><div class="qir-grid">' + d.pages.map(function (n) { return thumb(d, n); }).join('') + '</div></div><div class="qir-page" id="qir-pic">' + pic(d) + '</div><div class="qir-cards" id="qir-main">' + main(d) + '</div></div>') +
      '</div><div id="qir-rail">' + rail(d) + '</div>';
  }
  function head(d) {
    var r = d.r, c = !!r.confirmedAt;
    return '<div class="qir-id"><span class="qir-eye">Print issue · Prospect review</span><h2>' + esc(label(d)) + '</h2><span class="qir-meta"><span class="qir-pill' + (c ? ' ok' : '') + '">' + (c ? 'Confirmed' : 'Unconfirmed') + '</span>' +
      (c ? esc(day(r.confirmedAt)) + (r.confirmedBy ? ' by ' + esc(r.confirmedBy) : '') : esc(plural(d.pages.length, 'page'))) +
      (dirtyOne(d) ? '<a class="qpr-lk" data-qir="cancel">Cancel changes</a>' : c ? '<a class="qpr-lk" data-qir="unconfirm">Undo confirm</a>' : '') + '</span></div><div class="qir-sum">' + strip(d) + '</div>';
  }
  function day(s) { var x = new Date(s); return isNaN(x) ? '' : x.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function groups() { return [['Articles', ['articles'], 1], ['Ads', ['ads']], ['Text ads', ['textAds']], ['Listings', ['re.listings'], 1], ['Agents', ['re.agents'], 1], ['Events', ['events'], 1], ['House ads', ['house'], 1]]; }
  function typedIn(d, g) { return Object.keys(d.work.typed).filter(function (k) { return g[1].some(function (p) { return k === p || k.indexOf(p + '.') === 0; }); }); }
  function total(c, ps) { return ps.reduce(function (t, p) { var v = get(c, p); return t + (v && typeof v === 'object' ? Object.keys(v).reduce(function (a, k) { return a + (+v[k] || 0); }, 0) : +v || 0); }, 0); }
  function strip(d) {
    var raw = sum(d.work.tiles), eff = counts(d.work.tiles, d.work.typed), saved = counts(d.base.tiles, d.base.typed);
    return groups().map(function (g, n) {
      var v = total(eff, g[1]), first = total(d.first, g[1]), typed = typedIn(d, g).length, ch = v !== total(saved, g[1]) ? ' set' : '';
      return '<div class="qir-c' + ch + '"><span>' + g[0] + '</span>' + (g[2] ? '<input type="number" min="0" max="999" data-qir-in="typed" data-v="' + n + '" value="' + v + '" aria-label="' + g[0] + ', type to correct" title="Counted from the pieces. Type a number to correct it by hand.">' : '<b>' + v + '</b>') +
        '<small>' + (typed ? 'typed · <a class="qpr-lk" data-qir="untype" data-v="' + n + '" title="Go back to what the pieces add up to">use ' + total(raw, g[1]) + '</a>' : v !== first ? 'reader: ' + first : '') + '</small></div>';
    }).join('');
  }
  function sub(d) {
    var done = d.pages.filter(function (n) { return isDone(d, n); }).length, l = d.pages.filter(function (n) { return look(d, n); }), next = l.filter(function (n) { return n > d.page; })[0] || l[0];
    var seg = function (v, t) { return '<button type="button" class="' + (d.view === v ? 'on' : '') + '" aria-pressed="' + (d.view === v) + '" data-qir="view" data-v="' + v + '">' + t + '</button>'; };
    return '<span class="qir-seg">' + seg('pages', 'Pages') + seg('list', 'List') + '</span><span class="qir-bar"><i style="width:' + Math.round(done / d.pages.length * 100) + '%"></i></span><span>Checked ' + done + ' of ' + plural(d.pages.length, 'page') + '</span>' +
      (l.length ? '<span class="qir-gold">· ' + l.length + ' flagged for a look</span>' : '') + '<span class="qir-sp"></span>' +
      (d.view === 'list' ? '<span class="qir-seg">' + [['all', 'All'], ['article', 'Articles'], ['ad', 'Ads']].map(function (o) { return '<button type="button" class="' + (d.show === o[0] ? 'on' : '') + '" aria-pressed="' + (d.show === o[0]) + '" data-qir="show" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</span>' : '') +
      '<button type="button" class="qir-go" data-qir="page" data-v="' + next + '"' + (next ? '' : ' disabled') + '>' + (next ? 'Next page that needs a look › p.' + next : 'Nothing left that needs a look') + '</button>';
  }
  function thumb(d, n) {
    var s = d.pics && d.pics.small[n], m = mark(d, n);
    return '<button type="button" class="' + m.cls + '" data-qir="page" data-v="' + n + '" data-qir-pg="' + n + '" aria-label="Page ' + n + '"><span class="qir-th"><span data-qir-th="' + n + '">' + (s ? '<img alt="" src="' + s + '">' : '') + '</span><i class="qir-ok">✓</i><i class="qir-dot"></i></span><span class="qir-tl"><span>P.' + n + '</span><b>' + m.word + '</b></span></button>';
  }
  function mark(d, n) {
    var done = isDone(d, n), l = look(d, n), ch = d.work.tiles.concat(d.base.tiles).some(function (x) { var y = tile(d, x.id); return at(x, n) && (!y || changed(d, y)); });
    return { cls: 'qir-pg' + (n === d.page ? ' on' : '') + (l ? ' look' : done ? ' done' : '') + (ch ? ' set' : ''), word: l ? 'LOOK' : done ? 'CHECKED' : '' };
  }
  function pic(d) {
    var i = d.pages.indexOf(d.page), P = d.pics, s = P && P.big[d.page], nav = function (to, t, w) { return '<button type="button" class="qir-nav" data-qir="page" data-v="' + to + '" aria-label="' + w + '"' + (to == null ? ' disabled' : '') + '>' + t + '</button>'; };
    var h = '<div class="qir-pn">' + nav(d.pages[i - 1], '‹', 'Previous page') + '<span>Page ' + d.page + ' of ' + d.pages.length + '</span>' + nav(d.pages[i + 1], '›', 'Next page') + '</div>' + (isDone(d, d.page) ? '<div class="qir-pdone">✓ Page ' + d.page + ' checked</div>' : '');
    if (d.picMsg) h += '<div class="qir-pwarn">' + esc(d.picMsg) + ' <a class="qpr-lk" data-qir="otherpdf">Use another PDF</a></div>';
    if (s) return h + '<button type="button" class="qir-big" data-qir="zoom" title="Show larger"><img alt="Page ' + d.page + '" src="' + s + '"></button><span class="qir-hint">Arrow keys turn pages · click the page to zoom</span>' + fileIn();
    var coming = !P && !d.fetching && H.pdfComing && H.pdfComing(d.r.id);
    if (P || d.fetching || coming) return h + '<div class="qir-sheet"><i class="qir-spin"></i>' + (coming ? 'Getting this issue’s PDF from the publisher’s website…' : d.fetching ? 'Getting the PDF…' : 'Drawing page ' + d.page + '…') + '</div>' + fileIn();
    return h + '<label class="qir-sheet qir-drop" for="qir-pdf"><b>This issue’s PDF is not kept yet</b><span>Drop it here, or click to choose it. It is kept with the issue, so you do this once.</span></label>' + fileIn();
  }
  function fileIn() { return '<input type="file" accept="application/pdf" id="qir-pdf" hidden>'; }
  function main(d) {
    var l = onPage(d, d.page), done = isDone(d, d.page);
    return (done ? '<div class="qir-banner"><i>✓</i>Checked. You can still change it.</div>' : '') +
      '<div class="qir-mh"><h3>Found on page ' + d.page + '</h3><span>' + (l.length ? plural(l.filter(function (x) { return !x.x; }).length, 'item') : '') + '</span></div>' +
      (l.length ? l.map(function (x) { return card(d, x); }).join('') : '<div class="qir-none">Nothing was found on this page. If something is here, add it below.</div>') +
      '<a class="qpr-lk qir-add" data-qir="add">Something missing? Add an item on this page</a>' +
      '<div class="qir-check"><button type="button" class="' + (done ? 'on' : '') + '" data-qir="check">' + (done ? '✓ Page ' + d.page + ' checked · undo' : 'Mark page ' + d.page + ' checked') + '</button><span>' + (done ? '' : 'Takes you to the next page not yet checked.') + '</span></div>';
  }
  function kindName(k) { return (KINDS.filter(function (o) { return o[0] === k; })[0] || [k, k])[1]; }
  function sizeName(d, z) { return (sizesFor(d).concat(sizes()).filter(function (o) { return o[0] === z; })[0] || [z, z])[1]; }
  function chips(d, x, f, l) {
    var b = was(d, x.id); return '<div class="qir-chips' + (l.length > 8 ? ' many' : '') + '" role="group" aria-label="' + (f === 'k' ? 'Kind' : 'Ad size') + '">' + l.map(function (o) {
      var on = (x[f] || '') === o[0]; return '<button type="button" class="' + (on ? 'on' : '') + (on && b && (b[f] || '') !== o[0] ? ' set' : '') + '" aria-pressed="' + on + '" data-qir="chip" data-f="' + f + '" data-id="' + esc(x.id) + '" data-v="' + esc(o[0]) + '"' + (o[1].length > 14 ? '" title="' + esc(o[1]) + '"' : '"').slice(1) + (x.x ? ' disabled' : '') + '>' + esc(o[1]) + '</button>'; }).join('') + '</div>';
  }
  function card(d, x) {
    var b = was(d, x.id), id = esc(x.id), ch = changed(d, x), off = x.x ? ' disabled' : '', set = function (f) { return b && (b[f] == null ? '' : b[f]) !== (x[f] == null ? '' : x[f]) ? ' set' : ''; }, why = isDone(d, d.page) && !must(x) ? '' : doubt(x);
    var struct = !b || x.x || JSON.stringify(b.parts) !== JSON.stringify(x.parts) || !!b.loose !== !!x.loose, z = sizesFor(d); if (x.z && !z.some(function (s) { return s[0] === x.z; })) z.push([x.z, sizeName(d, x.z)]);
    var field = function (f, lab, num) { return '<label class="qir-f"><span>' + lab + '</span><input class="qpr-in' + set(f) + '"' + (num ? ' type="number" min="0" max="999"' : ' maxlength="200"') + ' data-qir-in="' + f + '" data-id="' + id + '" value="' + esc(x[f] == null ? '' : x[f]) + '"' + off + '></label>'; };
    var name = { ad: 'Advertiser', house: 'What it promotes', agent: 'Agent or team', textad: 'Heading over the list', event: 'Heading over the list', listing: 'Heading over the list' }[x.k] || 'Title', n = { ad: 'Homes shown in it', textad: 'Businesses listed', event: 'Events listed', listing: 'Homes listed' }[x.k];
    return '<div class="qir-card' + (struct ? ' set' : '') + (x.x ? ' gone' : '') + '" data-card="' + id + '"><div class="qir-ct"><span class="qir-kind">' + (x.by ? 'Added · ' : '') + esc(kindName(x.k)) + (x.parts[0].p < d.page ? ' (continued)' : '') + ' · ' + pp(x) + '</span>' +
      (why ? '<span class="qir-flag" title="' + esc(why) + '">Look</span>' : '') + '<span class="qir-note">' + noteOf(x) + '</span><span class="qir-sp"></span>' +
      '<a class="qpr-lk" data-qir="undo" data-id="' + id + '"' + (ch ? '' : ' hidden') + '>' + (x.x ? 'Put back' : 'Cancel') + '</a>' + (x.x ? '' : '<a class="qpr-lk" data-qir="remove" data-id="' + id + '">Remove</a>') + '</div>' +
      '<div class="qir-fs">' + field('t', name) + (n && (x.k !== 'ad' || x.n != null) ? field('n', n, true) : '') + '</div>' + chips(d, x, 'k', KINDS) + (x.k === 'ad' ? chips(d, x, 'z', z) + (x.n == null && !x.x ? '<a class="qpr-lk" data-qir="homes" data-id="' + id + '">Add homes shown in it</a>' : '') : '') + (x.x ? '' : joins(d, x)) + '</div>';
  }
  function noteOf(x) {
    if (x.x) return 'removed when you save'; var o = [];
    if (x.s && x.k === 'other') o.push(esc(x.s).toLowerCase()); if (x.m && x.k === 'ad') o.push('measured ' + x.m[0] + ' × ' + x.m[1] + ' in'); if (x.c && x.k === 'ad') o.push('community group'); if (x.ins > 1 && x.k === 'ad') o.push('holds ' + x.ins + ' businesses, counts once'); if (x.ev && (x.k === 'ad' || x.k === 'article')) o.push('announces an event'); if (x.k === 'other') o.push('not counted');
    return o.join(' · ');
  }
  function joins(d, x) {
    if (x.k !== 'article') return ''; var id = esc(x.id), later = pagesOf(x).slice(1), how = '', arts = d.work.tiles.filter(function (y) { return y.k === 'article' && y !== x && !y.x && !y.loose; });
    var pick = function (first) { return '<select class="qpr-sel" data-qir-in="join" data-id="' + id + '" aria-label="Join to"><option value="">' + first + '</option>' + arts.map(function (y) { return '<option value="' + esc(y.id) + '">' + esc(pp(y) + ' · ' + (y.t || 'No title')) + '</option>'; }).join('') + '</select>'; };
    if (x.loose) return '<div class="qir-join need"><b>Which article does this continue?</b><span>It is not counted until you say.</span><div>' + pick('Choose the article…') + '<button type="button" class="qpf-btn ghost" data-qir="own" data-id="' + id + '">It is its own article</button></div></div>';
    if (d.joining === x.id) return '<div class="qir-join"><b>Which article is this part of?</b><div>' + pick('Choose the article…') + '<a class="qpr-lk" data-qir="nojoin">Cancel</a></div></div>';
    ['hand', 'order', 'headline', 'printed'].some(function (w) { return x.parts.some(function (p) { return p.w === w; }) && (how = JOIN_WORDS[w]); });
    return '<div class="qir-parts">' + (later.length ? '<span>One article on ' + pp(x) + (how ? ', ' + how : '') + '.</span>' + later.map(function (p) { return '<a class="qpr-lk" data-qir="split" data-id="' + id + '" data-v="' + p + '">Split off p.' + p + '</a>'; }).join('') : '') + (arts.length ? '<a class="qpr-lk" data-qir="join" data-id="' + id + '">Join to another article</a>' : '') + '</div>';
  }
  function list(d) {
    var l = d.work.tiles.filter(function (x) { return d.show === 'all' || (d.show === 'article' ? x.k === 'article' : x.k === 'ad' || x.k === 'house' || x.k === 'textad'); }).slice().sort(function (a, b) { return a.parts[0].p - b.parts[0].p; });
    return '<div class="qir-lr qir-lh"><span>Page</span><span>Title or advertiser</span><span>Kind</span><span>Size</span><span class="n">Count</span><span>Flag</span></div>' + l.map(function (x) {
      return '<button type="button" class="qir-lr' + (changed(d, x) ? ' set' : '') + (x.x ? ' gone' : '') + '" data-qir="page" data-v="' + x.parts[0].p + '" title="Open page ' + x.parts[0].p + '"><span>' + pagesOf(x).join(', ') + '</span><b>' + esc(x.t || '—') + '</b><span>' + esc(kindName(x.k)) + '</span><span>' + (x.k === 'ad' && x.z ? esc(sizeName(d, x.z)) : '') + '</span><span class="n">' + (x.n == null ? '' : x.n) + '</span><span>' + (doubt(x) && !isDone(d, x.parts[0].p) ? '<i class="qir-flag">Look</i>' : '') + '</span></button>'; }).join('') + (l.length ? '' : '<div class="qir-none">Nothing of that kind in this issue.</div>');
  }
  function rail(d) {
    var c = !!d.r.confirmedAt, dy = dirtyOne(d), miss = missing(d), left = d.pages.filter(function (n) { return !isDone(d, n); }).length; if (!window.IxSaveRail || (c && !dy)) return '';
    var o = { key: 'qir', attr: 'data-qir', note: d.busy ? 'Saving…' : c ? 'This issue stays confirmed with your changes.' : miss.length ? 'These need you before the issue can be confirmed.' : left ? '<b>' + plural(left, 'page') + ' not checked yet.</b> The plan uses confirmed issues only.' : '<b>Every page is checked.</b> Confirm it, and the plan can use it.' };
    if (miss.length) o.ready = { items: miss };
    if (dy) o.cancel = { label: 'Cancel changes', act: 'cancel', disabled: !!d.busy };
    if (c) o.save = { label: 'Save', act: 'save', disabled: !!d.busy || !!miss.length };
    else { if (dy) o.after = '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" data-qir="save"' + (d.busy ? ' disabled' : '') + '>Save</button>'; o.save = { label: 'Confirm issue', act: 'confirm', disabled: !!d.busy || !!miss.length }; }
    return window.IxSaveRail.html(o);
  }
  function fill(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function around(d) { fill('qir-head', head(d)); fill('qir-sub', sub(d)); fill('qir-rail', rail(d)); marks(d); }
  function marks(d) { d.pages.forEach(function (n) { var e = document.querySelector('[data-qir-pg="' + n + '"]'); if (!e) return; var m = mark(d, n); e.className = m.cls; e.querySelector('b').textContent = m.word; }); }
  function redraw(d) { around(d); var e = $('qir-main'), t = e ? e.scrollTop : 0; if (e) { e.innerHTML = main(d); e.scrollTop = t; } fill('qir-list', list(d)); fill('qir-pic', pic(d)); }
  function show() { var e = $('qir'); if (e) { var t = e.getBoundingClientRect().top; if (t < 0 || t > 60) window.scrollBy(0, t - 12); } }
  function after() { var e = $('qir-pages'); if (e) e.scrollTop = listTop; }              // the host painted the whole tab
  function go(d, n) {
    d.page = n; d.joining = ''; if (d.view !== 'pages') { d.view = 'pages'; H.paint(); } else redraw(d); bigPic(d, n);
    var e = $('qir-pages'), r = e && e.querySelector('.on'), m = $('qir-main'); if (m) m.scrollTop = 0; if ($('qir-pic')) $('qir-pic').scrollTop = 0;
    if (r) { if (r.offsetTop < e.scrollTop) e.scrollTop = r.offsetTop - 12; else if (r.offsetTop + r.offsetHeight > e.scrollTop + e.clientHeight) e.scrollTop = r.offsetTop + r.offsetHeight - e.clientHeight + 12; }
  }

  // ── the PDF: kept with the issue, its pages drawn here ───
  function stored(d) {
    d.fetching = true; H.pdfGet(path(d) + '/pdf').then(function (buf) { d.fetching = false; pictures(d, { buf: buf }); }).catch(function (e) { d.fetching = false; d.picMsg = 'The PDF could not be opened: ' + msg(e) + '.'; if (cur() === d) fill('qir-pic', pic(d)); });
  }
  function keep(d, file) {                                                                // a PDF dropped or chosen here: show it now, keep it with the issue
    if (file.type && file.type !== 'application/pdf') return H.note('That is not a PDF.', true);
    pictures(d, { pdf: file }); if (cur() === d) fill('qir-pic', pic(d));
    H.pdfPut(d.P, d.r, file).then(function () { d.r.pdf = true; H.note('The PDF is kept with <b>' + esc(label(d)) + '</b>.'); }, function (e) { H.note('The PDF shows here but was not kept: ' + esc(msg(e)) + '.', true); });
  }
  function pictures(d, src) {
    if (d.pics && d.pics.doc) d.pics.doc.destroy(); var P = d.pics = { small: {}, big: {}, doc: null, q: {} }, extra = src.imgs || []; d.picMsg = '';
    if (!src.pdf && !src.buf) { extra.forEach(function (im, i) { P.small[i + 1] = P.big[i + 1] = 'data:' + im.mime + ';base64,' + im.base64; }); return; }   // pages captured from the screen: shown now, not kept
    H.pdfjs().then(function (lib) { return (src.buf ? Promise.resolve(src.buf) : src.pdf.arrayBuffer()).then(function (b) { return lib.getDocument({ data: b }).promise; }); }).then(function (doc) {
      if (d.pics !== P) { doc.destroy(); return; } P.doc = doc; extra.forEach(function (im, i) { P.small[doc.numPages + i + 1] = P.big[doc.numPages + i + 1] = 'data:' + im.mime + ';base64,' + im.base64; });
      var want = (d.r.pages || doc.numPages) - extra.length; if (doc.numPages !== want && !/capture/.test(d.r.source || '')) d.picMsg = 'This PDF has ' + doc.numPages + ' pages and the read has ' + want + '.';
      if (cur() === d && d.work) fill('qir-pic', pic(d));
      return bigPic(d, d.page || 1).then(function () { var n = 0, next = function () { if (d.pics !== P || ++n > doc.numPages) return; return draw(P, n, THUMB).then(function (s) { P.small[n] = s; var e = document.querySelector('[data-qir-th="' + n + '"]'); if (e && cur() === d) e.innerHTML = '<img alt="" src="' + s + '">'; }).then(next); }; return next(); });
    }).catch(function (e) { if (d.pics !== P) return; d.pics = null; d.picMsg = 'The PDF could not be shown: ' + msg(e) + '.'; if (cur() === d && d.work) fill('qir-pic', pic(d)); });
  }
  function draw(P, n, w) {                                                                // one drawing at a time for each page
    var run = function () { return P.doc.getPage(n).then(function (g) { var v0 = g.getViewport({ scale: 1 }), v = g.getViewport({ scale: w / v0.width }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height);
      return g.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { return c.toDataURL('image/jpeg', 0.82); }); }); };
    var p = (P.q[n] || Promise.resolve()).then(run, run); P.q[n] = p.catch(function () {}); return p;
  }
  function bigPic(d, n) {
    var P = d.pics; if (!P || !P.doc || !n || P.big[n] || n > P.doc.numPages) return Promise.resolve();
    return draw(P, n, BIG).then(function (s) { P.big[n] = s; if (cur() === d && d.page === n && d.pics === P) fill('qir-pic', pic(d)); });
  }
  function zoom(d, e, b) {                                                                // the page, large, at the spot clicked
    var P = d.pics, L = window.InbxLightbox; if (!P || !L || !L.openPages) return; var g = b.getBoundingClientRect(), key = e.detail === 0;   // detail 0: opened from the keyboard
    L.openPages({
      count: d.pages.length, start: d.pages.indexOf(d.page) + 1, fit: 'width', wide: true, focus: key ? null : { x: (e.clientX - g.left) / g.width, y: (e.clientY - g.top) / g.height },
      getSrc: function (i) { var n = d.pages[i - 1]; if (P.doc && n <= P.doc.numPages) return draw(P, n, ZOOM); if (P.big[n]) return P.big[n]; throw new Error('the PDF has no page ' + n); },
      caption: function (i) { return label(d) + ' · page ' + d.pages[i - 1] + ' of ' + d.pages.length; },
      onClose: function (i) { var n = d.pages[i - 1]; if (n && n !== d.page && cur() === d) go(d, n); }
    });
  }

  // ── saving ───────────────────────────────────────────────
  function save(d, confirm) {
    if (d.busy || (missing(d).length && (confirm || d.r.confirmedAt))) return;
    var tiles = d.work.tiles.filter(function (x) { return !x.x; }), typed = d.work.typed, old = d.r.counts || {}; if (canon(typed) !== canon(d.base.typed)) old = Object.assign({}, old, { edited: { at: new Date().toISOString() } });
    var b = { pieces: tiles, counts: counts(tiles, typed, old), updatedAt: d.at }; b.counts.checked = d.work.done.slice().sort(function (x, y) { return x - y; }); if (confirm) b.confirm = true;
    d.busy = true; redraw(d); var name = label(d);
    H.call(path(d) + '/save', b).then(function (j) {
      d.busy = false; if (JSON.stringify(j.read.pieces) !== JSON.stringify(tiles) || (confirm && !j.read.confirmedAt)) throw new Error('it did not read back the same as it was sent. Reload the page and check it');
      take(d, j.read); H.saved(d.P, j.read);
      if (confirm) { if (openId === d.r.id) close(); H.note('<b>' + esc(name) + '</b> is confirmed. The plan can use it now.'); }
      else { if (cur() === d) redraw(d); H.note('Saved <b>' + esc(name) + '</b>.' + (d.r.confirmedAt ? '' : ' It is not confirmed yet.')); }
    }).catch(function (e) { d.busy = false; if (cur() === d) redraw(d); H.note('Not saved: ' + esc(/Unknown route/.test(msg(e)) ? 'the ix-prospect Worker needs v1.0.28' : msg(e)) + '.', true); });
  }
  function unconfirm(d) {
    if (d.busy) return; d.busy = true;
    H.call(path(d) + '/save', { confirm: false, updatedAt: d.at }).then(function (j) { d.r = Object.assign({}, j.read, { pdf: d.r.pdf }); d.at = j.read.updatedAt; H.saved(d.P, j.read); H.note('<b>' + esc(label(d)) + '</b> is no longer confirmed.'); }, function (e) { H.note('Not changed: ' + esc(msg(e)) + '.', true); }).then(function () { d.busy = false; if (cur() === d) redraw(d); });
  }

  // ── clicks and typing ────────────────────────────────────
  function join(d, x, to) { x.parts.forEach(function (p) { to.parts.push({ i: p.i, p: p.p, w: 'hand' }); }); to.parts.sort(function (a, b) { return a.p - b.p; }); if (x.ev) to.ev = 1; if (!to.t) to.t = x.t; d.work.tiles = d.work.tiles.filter(function (y) { return y !== x; }); d.joining = ''; }
  function split(d, x, page) {
    var off = x.parts.filter(function (p) { return p.p === page; }); x.parts = x.parts.filter(function (p) { return p.p !== page; });
    var id = d.work.tiles.some(function (y) { return y.id === off[0].i; }) ? off[0].i + 's' : off[0].i, b = was(d, id);
    d.work.tiles.push({ id: id, k: 'article', t: (b && b.t) || '', parts: off.map(function (p) { return { i: p.i, p: p.p }; }) });
  }
  function setKind(d, x, v) {
    var b = was(d, x.id); x.k = v; if (COUNTED[v] && x.n == null) x.n = 1; else if (!COUNTED[v] && v !== 'ad' && !(b && b.n != null)) delete x.n;
    if (b && b.k === v) ['n', 'z'].forEach(function (p) { if (b[p] == null) delete x[p]; }); if (v !== 'article') delete x.loose; else if (b && b.k === v && b.loose) x.loose = 1;
  }
  function turn(d, by) { var n = d.pages[d.pages.indexOf(d.page) + by]; if (n != null) go(d, n); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qir]'), d = cur(); if (!b || b.disabled || !d) return; e.stopPropagation();
    var a = b.getAttribute('data-qir'), id = b.getAttribute('data-id'), v = b.getAttribute('data-v'), x = id && d.work && tile(d, id);
    if (a === 'back') return close(); if (a === 'again') return open(d.P, d.r);
    if (!d.work || d.busy) return;
    if (a === 'page') return go(d, +v); if (a === 'zoom') return zoom(d, e, b); if (a === 'save') return save(d); if (a === 'confirm') return save(d, true); if (a === 'unconfirm') return unconfirm(d);
    if (a === 'view' || a === 'show') { d[a] = v; return H.paint(); } if (a === 'otherpdf') return $('qir-pdf').click();
    if (a === 'cancel') { d.work = copy(d.base); d.joining = ''; }
    else if (a === 'check') {
      if (isDone(d, d.page)) d.work.done = d.work.done.filter(function (n) { return n !== d.page; });
      else { d.work.done.push(d.page); var left = d.pages.filter(function (n) { return !isDone(d, n); }), to = left.filter(function (n) { return n > d.page; })[0] || left[0]; if (to) return go(d, to); }
    }
    else if (a === 'chip') { if (b.getAttribute('data-f') === 'k') setKind(d, x, v); else { x.z = v; x.h = 1; delete x.q; } }
    else if (a === 'homes') x.n = 1;
    else if (a === 'untype') typedIn(d, groups()[+v]).forEach(function (p) { delete d.work.typed[p]; });
    else if (a === 'add') { id = 'h' + Date.now().toString(36); d.work.tiles.push({ id: id, k: 'article', t: '', by: 'hand', parts: [{ i: id, p: d.page }] }); }
    else if (a === 'remove') { if (was(d, id) || !x.by) x.x = 1; else d.work.tiles = d.work.tiles.filter(function (y) { return y !== x; }); }
    else if (a === 'undo') undo(d, id); else if (a === 'join') d.joining = id; else if (a === 'nojoin') d.joining = ''; else if (a === 'own') delete x.loose; else if (a === 'split') split(d, x, +v); else return;
    redraw(d); if (a === 'add') { var f = document.querySelector('#qir [data-qir-in="t"][data-id="' + id + '"]'); if (f) f.focus(); }
  }, true);
  document.addEventListener('change', function (e) {
    var d = cur(), t = e.target; if (!d || !t.getAttribute) return;
    if (t.id === 'qir-pdf') { e.stopPropagation(); if (t.files[0]) keep(d, t.files[0]); return; }
    var f = t.getAttribute('data-qir-in'); if (!d.work || (f !== 'join' && f !== 'typed')) return; e.stopPropagation();
    if (f === 'join') { if (t.value) join(d, tile(d, t.getAttribute('data-id')), tile(d, t.value)); }
    else { var p = groups()[+t.getAttribute('data-v')][1][0], n = Math.max(0, Math.min(999, parseInt(t.value, 10) || 0)); if (t.value === '' || n === +get(sum(d.work.tiles), p)) delete d.work.typed[p]; else d.work.typed[p] = n; }
    redraw(d);
  }, true);
  document.addEventListener('input', function (e) {
    var d = cur(), t = e.target, f = t.getAttribute && t.getAttribute('data-qir-in'); if (!d || !d.work || !f) return; e.stopPropagation(); if (f !== 't' && f !== 'n') return;
    var x = tile(d, t.getAttribute('data-id')); if (!x) return; var b = was(d, x.id);
    if (f === 't') x.t = t.value; else if (t.value === '') { if (b && b.n === 0) x.n = 0; else delete x.n; } else x.n = Math.max(0, Math.min(999, parseInt(t.value, 10) || 0));
    t.classList.toggle('set', !!b && (b[f] == null ? '' : b[f]) !== (x[f] == null ? '' : x[f]));
    var u = t.closest('.qir-card').querySelector('[data-qir="undo"]'); if (u) u.hidden = !changed(d, x); around(d);
  }, true);
  document.addEventListener('keydown', function (e) {
    var d = cur(), t = e.target; if (!d || !d.work || d.view !== 'pages' || !$('qir') || e.metaKey || e.ctrlKey || e.altKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
    e.preventDefault(); turn(d, e.key === 'ArrowLeft' ? -1 : 1);
  });
  ['dragover', 'drop'].forEach(function (n) { document.addEventListener(n, function (e) { var d = cur(); if (!d || !d.work || !(e.target.closest && e.target.closest('#qir-pic'))) return; e.preventDefault(); e.stopPropagation(); if (n === 'drop' && e.dataTransfer.files[0]) keep(d, e.dataTransfer.files[0]); }, true); });
  document.addEventListener('scroll', function (e) { if (e.target && e.target.id === 'qir-pages') listTop = e.target.scrollTop; }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty() || Object.keys(D).some(function (k) { return D[k].busy; })) { e.preventDefault(); e.returnValue = ''; } });

  window.QuillIssueReview = { VERSION: VERSION, host: function (h) { H = h; }, open: open, isOpen: isOpen, html: html, after: after, dirty: dirty, counts: counts, fromRead: fromRead, typedOf: typedOf, masthead: masthead, refresh: function (P, read) { var d = D[read.id]; if (!d || !d.work || dirtyOne(d)) return; d.P = P; take(d, read); if (cur() === d) redraw(d); }, forget: function (rid) { delete D[rid]; if (openId === rid) openId = ''; }, kept: function (rid, ok) {                                                              // its PDF is kept now (ok), or could not be had
      var d = D[rid]; if (!d) return; if (ok !== false) d.r.pdf = true; if (openId !== rid || d.pics || d.fetching) return;
      if (d.r.pdf) stored(d); if (d.work) fill('qir-pic', pic(d));
    } };
})();
