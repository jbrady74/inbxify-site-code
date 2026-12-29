/* ix-print-compare-v1.0.10.js */
/* ============================================================
   ix-print-compare-v1.0.10.js
   INBXIFY · ix component series · COMPARE WITH PRINT (full screen)

   v1.0.10 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — FIND THE PHOTOS, AND USE ONE.
     · Jeff, on January p34 (29 Dec): no photo boxes, only Draw a box, and nothing running. Why: since v1.0.9 a
       flattened page (every Wyckoff PDF) is asked for its photos only once a photo overlay is on, and nothing on the
       page said so. Now "Find the photos" stands beside "Draw a box around a photo" whenever a page has not been asked
       yet, and in the gold bar. It switches on "Photos not in the article", which starts the one AI read. Still no AI
       until it is pressed (Jeff, 10 Dec: the cost).
     · open({ find: true }) (a draft card's "Take the photo off the printed page"): that read starts by itself. One
       unused photo on the article's pages: it is cut at once. Several: a line says to press Add to article on the one
       wanted. None: a line says to draw a box.
     · A cut photo gets ix-print-photo v1.0.3's Use this photo / Clean up more / No (useCut). "No: run without a photo"
       shows only while the article has no photo (open({ hasPhotos, noPhoto })).
     HARDCODING: none new.

   v1.0.9 (10 Dec 2026, Jeff: "it's broken… taking a very long time… costing me a lot of credits… the toast
     messages completely cover up the top part") — FOUR FIXES.
     · NO AI UNTIL AN OVERLAY ASKS FOR IT. Before, every open of a flattened PDF (every Wyckoff PDF) paid for
       one AI photo read per page, the facing pages included, and one full Transcriber read, while all three
       overlays were off. Now the photo read runs only when "Photos not in the article" or "Photos in the
       article" is switched on, and the words read only when "Words cut from the article" is. Answers are still
       kept in this browser (HC-PC-7), so a second open pays nothing.
     · THE WORDS READ IS SMALLER. It asks for the headline and body only (no teaser, summary or byline), on the
       same model as the photo read (HC-PC-6) instead of the Transcriber's own, with a 6,000-token cap
       (ix-transcribe v1.1.5). When the article goes on past the pages read, only the next page is read and
       added; before, every page was read again each time (up to four full reads).
     · NO PROGRESS CARDS OVER THE TOP BAR. Compare's own AI calls are quiet (ixQuiet): the gold bar and the
       line above the page say what is running. Any other card (Generate, say) drops to the bottom of the
       screen while Compare is open.
     · DRAWING A BOX NO LONGER HIDES THE OVERLAYS, and the page no longer gets a dashed gold edge all round
       (it looked like a photo box around the whole page). The overlays stay drawn, untouchable, while a box
       is drawn; a line above the page says to drag across a photo.

   v1.0.8 (3 Dec 2026, C1 Test 1) — Jeff: the switches' squares "do not seem to match the border colors";
     and switching on the words showed nothing, with no word why. Now:
     · each square is a key to what it shows, on or off: dashed red (not used), half gold half blue (Main in
       gold, in-body photos in blue), the red highlight (cut words);
     · whenever the words switch is on, one line above the page says where the cut words are: how many on
       the page(s) shown, which other pages hold the rest (Next change turns to them), how many the AI read
       could not place (listed under the page), or that no printed words were cut. Never silent.

   v1.0.7 (3 Dec 2026, ASF Rethink C1) — THE PRINTED PAGE ONLY, WITH THREE OVERLAYS. Ruled by Jeff, 3 Dec:
     "I don't need [the right side]… an overlay that I can turn on and off… I don't need to see these overlays
     all the time." The article column (the real article page and the Email tile) is gone; so is the framing
     problem of v1.0.5/1.0.6 (a title domain refuses frames, and Compare must reach inside the page to mark it).
     The printed page fills the screen. Three overlays, each switched on and off in the top bar, all OFF when
     Compare opens (HC-PC-8):
     · Not in the article — the printed photos the article does not use, each with "Add to article".
     · In the article — the printed photos the article uses, tagged with their card (Main · Photo 1 …).
     · Words cut from the article — the printed words that are not in the article, highlighted on the page.
       Click a highlight: it says what the article has there instead, with "Use printed words" (a normal form
       change, as before) and "Use the printed headline" in the gold bar. Article words that are not in print
       have nothing on the page to mark, so they are no longer shown.
     WHERE THE WORDS SIT. A PDF with a text layer gives each word's place (free, exact). A flattened page (one
     picture, e.g. every Wyckoff PDF so far, made by Flipsnack) has none: when the words overlay is switched
     on, one AI read per compared page finds where each cut passage is printed (HC-PC-9), kept in this browser
     (HC-PC-7) so it is not paid twice. A passage the read cannot place is listed under the page, with its own
     "Use printed words". The tag menu, Draw a box, Show the spread, page turn, Re-read and Next change stay.
     The host's page(), pagePrepare(), preview() and isolate() are no longer called (ta-asf-article still
     passes them; nothing breaks).

   v1.0.6 (2 Dec 2026, A5b Test 1) — THE REAL PAGE THROUGH OUR OWN ADDRESS. The Data Worker gives the article's
     address on the title's own domain (www.wyckoffliving.com), and that domain refuses to be shown in another
     site's frame (Content-Security-Policy frame-ancestors 'self'). The same page is loaded at the same path on
     this page's own address (www.inbxify.com/articles-blog-posts/<slug>), which can be framed and read. If it
     does not draw the article there, the simple view is shown, as before.

   v1.0.5 (2 Dec 2026, A5b, Jeff: "Is the article a true rendering of what it looks like online?") — THE RIGHT
     SIDE IS THE REAL ARTICLE PAGE. Ruled: Article page shows the title's live article page, as the form's
     Preview → Web draws it (host page() and pagePrepare(), ta-asf-article v1.0.52): the article column only,
     with the form's current headline, deck, byline and Main photo. Compare then puts the marked body into the
     page's own body element, marks the headline, and tags the Main and body photos there, so the marks sit in
     the page's real fonts and layout. Also: from a normal PDF only body-sized printed words are compared
     (captions and pull quotes that repeat body lines no longer steal the match). "Use printed words" works inside the page. A new article that was never
     saved has no page: the simple view is shown with a line saying why. The notes (pages not compared, words
     read by the Transcriber) sit above the page.

   v1.0.4 (2 Dec 2026, A5b Test 1, Bhatia Family: the couple photo tagged Not used, the swing photo "runs onto
     p.9", and the body past p.8 all underlined) — SIX FIXES.
     · The page goes to the AI at a size it keeps (within its pixel limit), so its box positions are true;
       v1.0.3's page was shrunk by the AI first, which put every box high and short. Kept boxes are read anew.
     · AI boxes are snapped: around each one, nearby positions and sizes are tried against the article's photos;
       a match sets the tag and moves the box to where the photo is.
     · Two boxes join across the gutter only when the picture continues across it (the strips either side of
       the fold match).
     · Body text before or after the matched print (more than 25 words) is not compared, not marked "not in
       print": it is past the pages read. A note says how many words.
     · Compare follows the article: when the read says it continues, or the end of the body is past the pages
       read, the next page is added and read again by itself, up to 3 pages.

   v1.0.3 (2 Dec 2026, A5b Test 1 on Wyckoff Living December: the PDF is FLATTENED, each page one picture with
     no text). Ruled by Jeff, 2 Dec:
     · PHOTO BOXES ON A FLATTENED PAGE COME FROM AI. Only where ix-pdf-pager says the page is one picture: one
       read of the page (TA_CONFIG.anthropicProxy, HC-PC-6) returns its photo boxes, which are then matched by
       look and tagged as before. A normal PDF stays free and exact. The answer is kept in this browser per PDF
       and page (HC-PC-7), so reopening does not read again. The note says the edges are approximate.
     · THE PRINT WORDS ARE READ AUTOMATICALLY when a compared page has no words in the PDF: Re-read from print
       runs by itself as Compare opens (one Transcriber read), and its answer is kept in this browser per PDF
       and pages (HC-PC-7).
     · "not found in print" is only said when photo boxes were found on the article's pages; the footer says
       when no printed words are compared yet.
     · Gutter photos join when the boxes come within 3% of the page edge (AI boxes are approximate).

   v1.0.2 (2 Dec 2026, A5b, Jeff: "how it goes into a second page … will it be smart enough to grab the full
     photo?") — A PHOTO ACROSS THE GUTTER IS ONE PHOTO.
     · The facing page of each article page is read too. A box that runs to the right edge of a left page and
       one that starts at the left edge of the facing right page, at the same height, are joined into one
       photo: one tag, matched by look as a whole, and Add to article cuts the whole photo from both pages.
       Pages pair by their printed numbers (an even page sits on the left); a PDF with no page numbers pairs
       a page with the next.
     · "Show the spread" in the top bar draws the page and its facing page side by side, as the old panel's
       spread did. A joined photo is one box across both; Draw a box works across the gutter. On a single page
       a joined photo's tag says it runs onto the facing page.

   v1.0.1 (2 Dec 2026, A5b Test 1, Jeff: "I would not say the photo boxes are tagged") — THREE FIXES.
     · Needs ix-pdf-pager v1.2.1, which no longer drops every box on a page that opens with a full-bleed photo.
     · The gold bar says "No photo boxes found on p.8" when a page has none, not "Every print photo is used".
       The page's note now sits above the page, where it is seen.
     · A photo in the body is labelled with its card whatever its role (a photo that is both Main and in the
       body was shown as "Photo in the body"), found by its MEDIA id, else by its Uploadcare file in the src.

   v1.0.0 (2 Dec 2026, ASF Rethink A5b · Compare with Print) — NEW.
   SPEC: canvas "ASF Start Screen mockups v0.1 · A5", board 5 · Compare
   (approved by Jeff, 2 Dec). Seed: claude/SEED-ASF-Rethink-A5b-v0_1.md.
   Replaces the old Compare with print panel (ta-asf renderPrintPanel),
   which the Article form stops calling in ta-asf-article v1.0.51.

   WHAT IT SHOWS
     · A full-screen layer over the form. Left: the printed page, drawn
       from the PDF, with page turn and the article's pages as chips.
       Right: the article as it will run (headline, deck, byline, Main
       photo, body with its photos), or its Email tile.
     · WORDS. The printed words are compared with the headline and the
       body. Words cut from print are struck through in red; words not in
       print are underlined in blue. The printed words come from the PDF's
       own text (free, exact). "Re-read from print" has the Transcriber
       read the pages instead (one AI read), for a PDF with no usable
       text or a layout the PDF holds out of order.
     · Each difference has "Use printed words" (ruled 2 Dec). Using it is
       a normal change on the form: the body or headline gets the gold
       edge and its cancel, and Save writes it. This screen also says how
       many changes were made here, with one cancel for all of them.
     · PHOTOS (ruled 2 Dec). The photo boxes come from the PDF itself
       (ix-pdf-pager v1.2.0 images(): where each picture is placed; no
       AI). Each box is matched by look with the photos picked for the
       article and tagged Used (with its card: "Main · Photo 1", "In body
       · Photo 2") or Not used. Click a tag to change it; the tags live on
       this screen only and are not saved. A Not used box has "Add to
       article": the box is cut from the page and ix-print-photo's tools
       open (Find the source, Generate a similar one, Save the crop), as
       Grab from print does. A page that is one picture (a scan) has no
       boxes: "Draw a box" works there.
     · Closing ("Back to the form", or Escape with no menu open) returns
       to the form with nothing changed except what was used here.

   API
     IxPrintCompare.open({
       source:   { pdfUrl, pdfPage, page, issuePages, issueName, printTitle, plain },
       startPage: 20,                 // optional: the PDF page to open on
       grab:     false,               // true: open ready to draw a photo box
       get:      function () {},      // -> { name, subtitle, writerName, cowriterName,
                                      //      bodyHtml, headlineMax,
                                      //      photos: [{ id, url, role: 'main'|'inline', n }] }
       set:      function (key, v) {},// key 'name' | 'bodyHtml': a normal form change
       addPhoto: function (media) {}, // a photo made from the print (ix-print-photo onUsed)
       preview:  function () {},      // -> Promise<{ html, err }> the Email tile (optional)
       isolate:  function (doc) {},   // keeps only the tile inside the preview frame (optional)
       sourceTag: 'ta-asf-article-v1.0.51',
       onClose:  function () {}
     }) -> true when it opened
     IxPrintCompare.isOpen(), .close(), .refresh()

   PAGE RESET GUARD (A5 closure §3.1): the layer is appended to <body>,
   outside every form root; every rule is written [data-ixpc] and every
   background is !important. State colours are explicit; no orange.

   HARDCODING (provisional ids)
     HC-PC-1  page drawn at 1400 px for the screen and matching, 2000 px
              for a crop
     HC-PC-2  a look score of 0.55 counts as the same photo
     HC-PC-3  body type is within 0.85 to 1.18 of the matched words' size;
              a run of more than 60 printed words with no match is
              another story; "continued on/from page" lines are left out
     HC-PC-4  an uploaded PDF is compared over its first 6 pages
     HC-PC-5  the words on this screen (labels, notes, the legend)
     HC-PC-6  the AI model and picture size for reads of a flattened page
     HC-PC-7  localStorage prefix for kept AI answers
     HC-PC-8  (v1.0.7) all three overlays start off when Compare opens
     HC-PC-9  (v1.0.7) where cut words sit on a flattened page: one AI
              read per page, each passage sent with 6 printed words
              either side so a short passage can be found

   Companions: ix-pdf-pager v1.2.0 (images, words), ix-print-photo
   v1.0.2 (cutFrom), ix-transcribe v1.1.x (Re-read). Pathways: none of
   its own; Re-read uses TA_CONFIG.anthropicProxy through ix-transcribe.
   No Make read, no write: the host's set() and addPhoto() do the work.
   ============================================================ */
(function () {
  'use strict';
  if (window.IxPrintCompare) return;

  var VERSION = '1.0.10';
  var FILE = 'ix-print-compare-v1.0.10.js';
  var TAG = '[ix-print-compare v' + VERSION + ']';

  var HC = {
    pageW: 1400, cropW: 2000,                 // HC-PC-1
    match: 0.55,                              // HC-PC-2
    band: [0.85, 1.18], longRun: 60,          // HC-PC-3
    contRe: /^continued (on|from) (page|p\.?)\s*\d+/i,
    uploadedPages: 6,                         // HC-PC-4
    ai: { model: 'claude-sonnet-4-6', maxPx: 1100000, maxEdge: 1560, maxTokens: 1200 },   // HC-PC-6 photo boxes on a flattened page; kept under the AI's own resize limit
    tailRun: 25, extendMax: 3,                // HC-PC-3 unread body text; pages Compare may add by itself
    keep: 'ixpc:',                            // HC-PC-7 localStorage prefix for kept AI answers
    overlays: { out: false, used: false, words: false },   // HC-PC-8 (v1.0.7) every overlay starts off
    locCtx: 6, locMaxTokens: 1500             // HC-PC-9 (v1.0.7) words either side of a cut passage; answer size
  };
  function keepGet(k) { try { var v = window.localStorage.getItem(HC.keep + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function keepSet(k, v) { try { window.localStorage.setItem(HC.keep + k, JSON.stringify(v)); } catch (e) {} }

  var C = null;   // the open screen

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function P() { return window.IxPdfPager; }
  // The form's toasts sit under this layer, so it shows its own while open.
  function toast(msg, tone) {
    if (C && C.root) {
      var el = C.root.querySelector('[data-pc-toast]');
      if (el) {
        el.textContent = String(msg);
        el.className = 'ixpc-toast is-' + (tone || 'info');
        el.hidden = false;
        clearTimeout(C.toastT);
        C.toastT = setTimeout(function () { if (el) el.hidden = true; }, tone === 'error' ? 9000 : 5000);
        return;
      }
    }
    var I = window.InbxASF && window.InbxASF._internal;
    if (I && typeof I.toast === 'function') { try { I.toast(msg, tone); return; } catch (e) {} }
    console.log(TAG, msg);
  }

  /* ── pages ─────────────────────────────────────────────── */
  function printedList(page) {   // "20" · "20-21" · "20, 23" · "20-21 & 46" -> [20, 21, 23 …]
    var out = [];
    String(page == null ? '' : page).split(/[,;&]|\band\b/).forEach(function (part) {
      var m = part.match(/(\d+)\s*(?:[-–—]\s*(\d+))?/);
      if (!m) return;
      var a = Number(m[1]), b = m[2] ? Number(m[2]) : a;
      if (b < a || b - a > 12) b = a;
      for (var i = a; i <= b; i++) if (out.indexOf(i) < 0) out.push(i);
    });
    return out;
  }
  function pageModel(src) {
    var pr = printedList(src.page), start = Number(src.pdfPage) || 0;
    var offset = (pr.length && start) ? start - pr[0] : 0;
    var known = !!(pr.length && start);
    var pages = known ? pr.map(function (p) { return p + offset; }) : (start ? [start] : (pr.length ? pr.slice() : [1]));
    return { known: known, offset: offset, pages: pages };
  }
  function printedOf(n) { return (C.model.known && !C.src.plain) ? n - C.model.offset : 0; }
  function pageLabel(n) { var p = printedOf(n); return p > 0 ? 'p.' + p : 'page ' + n; }

  /* ── words ─────────────────────────────────────────────── */
  function normW(w) { return String(w || '').toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9À-ɏ]/g, ''); }

  // v1.0.7 — a run's letters are not all one width: measure them in a serif face to split a run into words.
  var MCTX = null;
  function textW(str) {
    if (!MCTX) { try { MCTX = document.createElement('canvas').getContext('2d'); MCTX.font = '100px Georgia, "Times New Roman", serif'; } catch (e) { MCTX = false; } }
    var v = MCTX ? MCTX.measureText(String(str)).width : String(str).length * 50;
    return Math.max(1, v);
  }
  // The PDF's words, page after page, as tokens { s, n, h, page, r }.
  function printTokens(pages) {
    var toks = [];
    pages.forEach(function (pn) {
      var pg = C.pg[pn];
      if (!pg || !pg.words || pg.words.method !== 'pdf') return;
      var asp = pg.words.aspect || 1.3, prev = null;
      pg.words.words.forEach(function (it) {
        var pieces = it.str.split(/\s+/).filter(Boolean);
        if (!pieces.length) return;
        var glue = false;
        if (prev && toks.length) {
          var sameLine = Math.abs(it.y - prev.y) < 0.5 * Math.max(it.h, prev.h);
          var gap = it.x - (prev.x + prev.w);
          glue = sameLine && gap < 0.15 * it.h * asp && !/\s$/.test(prev.str) && !/^\s/.test(it.str);
        }
        // v1.0.7 — each piece keeps where it is printed (its share of the run's measured width), for the words overlay
        var full = textW(it.str), from = 0;
        pieces.forEach(function (pc, i) {
          var at0 = it.str.indexOf(pc, from); if (at0 < 0) at0 = from; from = at0 + pc.length;
          var x0 = textW(it.str.slice(0, at0)) / full, x1 = textW(it.str.slice(0, at0 + pc.length)) / full;
          var r = { x: it.x + it.w * x0, y: it.y, w: Math.max(0.002, it.w * (x1 - x0)), h: it.h };
          if (i === 0 && glue) { var tp = toks[toks.length - 1]; tp.s += pc; if (tp.r) tp.r.w = Math.max(tp.r.w, r.x + r.w - tp.r.x); }
          else toks.push({ s: pc, h: it.h, page: pn, r: r });
        });
        prev = it;
      });
    });
    return finishTokens(toks);
  }
  // The Transcriber's body (HTML), as tokens.
  function readTokens(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '').replace(/<\/(p|h[1-6]|li|div)>/gi, ' </$1>');
    var toks = [];
    (d.textContent || '').split(/\s+/).filter(Boolean).forEach(function (s) { toks.push({ s: s, h: 0, page: 0 }); });
    return finishTokens(toks);
  }
  function finishTokens(toks) {
    for (var i = 0; i < toks.length - 1; i++) {   // hyphen at a line end
      var t = toks[i], nx = toks[i + 1];
      if (/[A-Za-z][-­]$/.test(t.s) && /^[a-z]/.test(nx.s)) {
        t.s = t.s.replace(/[-­]$/, '') + nx.s;
        if (t.r && nx.r) (t.rs = t.rs || [t.r]).push(nx.r);   // v1.0.7: the word sits on two lines
        toks.splice(i + 1, 1); i--;
      }
    }
    var out = [];
    toks.forEach(function (t) {
      t.n = normW(t.s);
      if (!t.n) { if (out.length) out[out.length - 1].s += ' ' + t.s; return; }
      out.push(t);
    });
    return out;
  }
  // The article's words, where they sit in the DOM: { node, start, end, s, n }.
  function domTokens(root) {
    var out = [], w = document.createTreeWalker(root, 4, null), node;   // 4 = SHOW_TEXT
    while ((node = w.nextNode())) {
      var p = node.parentNode;
      if (p && /^(SCRIPT|STYLE)$/.test(p.nodeName)) continue;
      var re = /\S+/g, m, data = node.data;
      while ((m = re.exec(data))) {
        var n = normW(m[0]);
        if (n) out.push({ node: node, start: m.index, end: m.index + m[0].length, s: m[0], n: n });
      }
    }
    return out;
  }
  function plainTokens(text) {
    return String(text || '').split(/\s+/).filter(Boolean).map(function (s) { return { s: s, n: normW(s) }; }).filter(function (t) { return t.n; });
  }

  /* ── the diff: unique anchors, then LCS in the gaps ─────── */
  function diff(a, b) {   // a: print n[], b: article n[] -> ops [{t:'=',p,a}|{t:'-',p}|{t:'+',a}]
    var ops = [];
    function lcs(a0, a1, b0, b1) {
      var n = a1 - a0, m = b1 - b0, i, j;
      if (n * m > 4000000) { for (i = a0; i < a1; i++) ops.push({ t: '-', p: i }); for (j = b0; j < b1; j++) ops.push({ t: '+', a: j }); return; }
      var W = m + 1, T = new Uint16Array((n + 1) * W);
      for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
        T[i * W + j] = a[a0 + i] === b[b0 + j] ? T[(i + 1) * W + j + 1] + 1 : Math.max(T[(i + 1) * W + j], T[i * W + j + 1]);
      }
      i = 0; j = 0;
      while (i < n && j < m) {
        if (a[a0 + i] === b[b0 + j]) { ops.push({ t: '=', p: a0 + i, a: b0 + j }); i++; j++; }
        else if (T[(i + 1) * W + j] >= T[i * W + j + 1]) { ops.push({ t: '-', p: a0 + i }); i++; }
        else { ops.push({ t: '+', a: b0 + j }); j++; }
      }
      for (; i < n; i++) ops.push({ t: '-', p: a0 + i });
      for (; j < m; j++) ops.push({ t: '+', a: b0 + j });
    }
    function run(a0, a1, b0, b1) {
      while (a0 < a1 && b0 < b1 && a[a0] === b[b0]) { ops.push({ t: '=', p: a0, a: b0 }); a0++; b0++; }
      var tail = [];
      while (a1 > a0 && b1 > b0 && a[a1 - 1] === b[b1 - 1]) { a1--; b1--; tail.unshift({ t: '=', p: a1, a: b1 }); }
      if (a0 === a1 || b0 === b1 || (a1 - a0) * (b1 - b0) <= 250000) { lcs(a0, a1, b0, b1); ops.push.apply(ops, tail); return; }
      var ca = {}, cb = {}, i;
      for (i = a0; i < a1; i++) { var x = ca[a[i]]; ca[a[i]] = x ? { c: x.c + 1, i: x.i } : { c: 1, i: i }; }
      for (i = b0; i < b1; i++) { var y = cb[b[i]]; cb[b[i]] = y ? { c: y.c + 1, i: y.i } : { c: 1, i: i }; }
      var pairs = [];
      for (i = a0; i < a1; i++) { var k = a[i]; if (ca[k].c === 1 && cb[k] && cb[k].c === 1) pairs.push([i, cb[k].i]); }
      // longest increasing run of article positions (patience)
      var piles = [], back = [];
      pairs.forEach(function (pr, idx) {
        var lo = 0, hi = piles.length;
        while (lo < hi) { var mid = (lo + hi) >> 1; if (pairs[piles[mid]][1] < pr[1]) lo = mid + 1; else hi = mid; }
        back[idx] = lo > 0 ? piles[lo - 1] : -1;
        piles[lo] = idx;
      });
      var chain = [], at = piles.length ? piles[piles.length - 1] : -1;
      while (at >= 0) { chain.unshift(pairs[at]); at = back[at]; }
      if (!chain.length) { lcs(a0, a1, b0, b1); ops.push.apply(ops, tail); return; }
      var pa = a0, pb = b0;
      chain.forEach(function (c) { run(pa, c[0], pb, c[1]); ops.push({ t: '=', p: c[0], a: c[1] }); pa = c[0] + 1; pb = c[1] + 1; });
      run(pa, a1, pb, b1);
      ops.push.apply(ops, tail);
    }
    run(0, a.length, 0, b.length);
    return ops;
  }

  // Ops -> changes. A run of printed words is shown as cut only when it sits inside the matched text, is not
  // long (another story), is body-sized (not a caption, headline or folio) and is not a "continued" line.
  function changesOf(ops, pt, artLen, useSize) {
    // v1.0.4 — a match only counts as the edge of the matched text when it is part of a run of 3 or more; a stray
    // "the" or "and" in a neighbouring story before or after it is not a match.
    var runs = [], ri = 0;
    while (ri < ops.length) { if (ops[ri].t !== '=') { ri++; continue; } var rs = ri; while (ri < ops.length && ops[ri].t === '=') ri++; runs.push([rs, ri - 1]); }
    var strong = runs.filter(function (r) { return r[1] - r[0] >= 2; });
    if (strong.length) {
      var fS = strong[0][0], lS = strong[strong.length - 1][1], clean = [];
      ops.forEach(function (o, i) { if (o.t === '=' && (i < fS || i > lS)) { clean.push({ t: '-', p: o.p }); clean.push({ t: '+', a: o.a }); } else clean.push(o); });
      ops = clean;
    }
    var eqH = [];
    ops.forEach(function (o) { if (o.t === '=' && pt[o.p].h) eqH.push(pt[o.p].h); });
    eqH.sort(function (x, y) { return x - y; });
    var bodyH = eqH.length ? eqH[eqH.length >> 1] : 0;
    var firstEq = -1, lastEq = -1;
    ops.forEach(function (o, i) { if (o.t === '=') { if (firstEq < 0) firstEq = i; lastEq = i; } });
    var out = [], hidden = 0, i = 0, nextA = 0, unread = [], tail = 0;
    while (i < ops.length) {
      if (ops[i].t === '=') { nextA = ops[i].a + 1; i++; continue; }
      var cuts = [], adds = [], start = i;
      while (i < ops.length && ops[i].t !== '=') { if (ops[i].t === '-') cuts.push(ops[i].p); else adds.push(ops[i].a); i++; }
      var anchor = i < ops.length ? ops[i].a : artLen;
      var show = cuts.length > 0;
      if (show && (firstEq < 0 || start < firstEq || start > lastEq)) show = false;
      if (show && cuts.length > HC.longRun) show = false;
      if (show && useSize && bodyH) {
        var hs = cuts.map(function (p) { return pt[p].h; }).sort(function (x, y) { return x - y; });
        var hm = hs[hs.length >> 1];
        if (hm < bodyH * HC.band[0] || hm > bodyH * HC.band[1]) show = false;
      }
      var words = cuts.map(function (p) { return pt[p].s; }).join(' ');
      if (show && HC.contRe.test(words)) show = false;
      if (show && pt[cuts[0]].page) {   // v1.0.5: words at a jump (the rest of one page before the article goes on elsewhere) are other stories
        var prevEq = null, nextEq = null;
        for (var q = start - 1; q >= 0; q--) if (ops[q].t === '=') { prevEq = ops[q]; break; }
        for (q = i; q < ops.length; q++) if (ops[q].t === '=') { nextEq = ops[q]; break; }
        if (prevEq && nextEq && pt[prevEq.p].page !== pt[nextEq.p].page) show = false;
      }
      if (!show) { hidden += cuts.length; cuts = []; words = ''; }
      // v1.0.4 — body text before or after everything that matched: not on the pages read, so not compared
      if (adds.length > HC.tailRun && (firstEq < 0 || start < firstEq || start > lastEq)) {
        adds.forEach(function (a) { unread.push(a); });
        if (firstEq >= 0 && start > lastEq) tail += adds.length;
        adds = [];
      }
      if (cuts.length || adds.length) out.push({ id: 'c' + (out.length + 1), cuts: cuts, words: words, adds: adds, anchor: adds.length ? adds[0] : anchor, after: anchor });
    }
    return { list: out, hidden: hidden, unread: unread, tail: tail, matched: eqH.length || ops.filter(function (o) { return o.t === '='; }).length };
  }

  /* ── compare: headline and body ──────────────────────────── */
  function headlineTokens() {
    if (C.mode === 'read') return C.read && C.read.title ? plainTokens(C.read.title) : [];
    var pn = C.pages[0], pg = C.pg[pn];
    if (!pg || !pg.words || pg.words.method !== 'pdf') return [];
    var ws = pg.words.words.filter(function (w) { return /[A-Za-z]{2}/.test(w.str); });
    if (!ws.length) return [];
    var max = Math.max.apply(null, ws.map(function (w) { return w.h; }));
    var big = ws.filter(function (w) { return w.h >= max * 0.8; });
    return plainTokens(big.map(function (w) { return w.str; }).join(' '));
  }
  function compute() {
    var art = C.o.get() || {};
    C.art = art;
    var pt = C.mode === 'read' ? (C.read && C.read.body ? readTokens(C.read.body) : []) : printTokens(C.pages);
    if (C.mode === 'pdf' && pt.length > 40) {   // v1.0.5: only body-sized words take part (captions, pull quotes, heads and folios repeat body lines)
      var hb = {}, hk, best = 0, bodyH = 0;
      pt.forEach(function (t) { hk = Math.round(t.h * 2000); hb[hk] = (hb[hk] || 0) + 1; });
      Object.keys(hb).forEach(function (k) { if (hb[k] > best) { best = hb[k]; bodyH = Number(k) / 2000; } });
      if (bodyH) { var kept = pt.filter(function (t) { return t.h >= bodyH * HC.band[0] && t.h <= bodyH * HC.band[1]; }); C.sizeDropped = pt.length - kept.length; pt = kept; }
    } else C.sizeDropped = 0;
    var noWords = C.mode === 'pdf' && C.pages.filter(function (n) { var pg = C.pg[n]; return !(pg && pg.words && pg.words.method === 'pdf'); });
    var root = document.createElement('div');
    root.innerHTML = art.bodyHtml || '';
    var at = domTokens(root);
    var ops = pt.length ? diff(pt.map(function (t) { return t.n; }), at.map(function (t) { return t.n; })) : [];
    var ch = pt.length ? changesOf(ops, pt, at.length, C.mode === 'pdf') : { list: [], hidden: 0, matched: 0, unread: [], tail: 0 };
    // the headline: its own small compare
    var ht = headlineTokens(), nt = plainTokens(art.name || '');
    var hops = ht.length ? diff(ht.map(function (t) { return t.n; }), nt.map(function (t) { return t.n; })) : [];
    var hdiff = hops.some(function (o) { return o.t !== '='; });
    C.cmp = {
      pt: pt, at: at, ops: ops, changes: ch.list, hidden: ch.hidden, matched: ch.matched, unread: ch.unread, tail: ch.tail,
      noWords: noWords || [], head: { print: ht.map(function (t) { return t.s; }).join(' '), ops: hops, nt: nt, ht: ht, differs: hdiff }
    };
  }

  /* ── Use printed words ───────────────────────────────────── */
  function applyChange(id) {
    var c = C.cmp && C.cmp.changes.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var root = document.createElement('div');
    root.innerHTML = (C.o.get() || {}).bodyHtml || '';
    var at = domTokens(root);
    if (at.length !== C.cmp.at.length) { compute(); paint(); toast('The body changed while this screen was open. The differences were read again: try once more.', 'info'); return; }
    var words = c.words;
    // First (it sits later in the text): the next matching word takes the print's own spelling, a capital after a
    // removed word, say. Done before the main edit so the main edit's positions still hold.
    var nx = C.cmp.ops.filter(function (o) { return o.t === '=' && o.a === c.after; })[0];
    if (nx && c.after < at.length) {
      var tk = at[c.after], ps = C.cmp.pt[nx.p].s.replace(/^[^A-Za-z0-9\u00c0-\u024f]+|[^A-Za-z0-9\u00c0-\u024f]+$/g, '');
      var core = tk.s.replace(/^[^A-Za-z0-9\u00c0-\u024f]+|[^A-Za-z0-9\u00c0-\u024f]+$/g, '');
      if (ps && core && ps !== core && normW(ps) === normW(core)) {
        var lead = tk.s.indexOf(core);
        tk.node.data = tk.node.data.slice(0, tk.start + lead) + ps + tk.node.data.slice(tk.start + lead + core.length);
      }
    }
    if (c.adds.length) {
      var f = at[c.adds[0]], l = at[c.adds[c.adds.length - 1]];
      var pre = f.node.data.slice(0, f.start), post = l.node.data.slice(l.end);
      if (f.node === l.node) f.node.data = join(pre, words, post);
      else {
        f.node.data = join(pre, words, '');
        var inside = false;
        at.forEach(function (t) { if (t.node === f.node) inside = true; else if (t.node === l.node) inside = false; else if (inside) t.node.data = ''; });
        l.node.data = post.replace(/^\s+/, ' ');
      }
    } else if (c.after < at.length) {
      var t = at[c.after];
      t.node.data = t.node.data.slice(0, t.start) + words + ' ' + t.node.data.slice(t.start);
    } else if (at.length) {
      var z = at[at.length - 1];
      z.node.data = z.node.data.slice(0, z.end) + ' ' + words + z.node.data.slice(z.end);
    } else return;
    C.o.set('bodyHtml', root.innerHTML);
    C.applied++; C.sel = null;   // v1.0.7: the window closes; the highlight goes as the words are back
    compute(); paint();
  }
  function join(pre, words, post) {
    if (words) return pre + words + post;
    var a = pre.replace(/\s+$/, ''), b = post.replace(/^\s+/, '');
    if (!a) return b;
    if (!b || /^[.,;:!?)\]’”'"]/.test(b)) return a + b;
    return a + ' ' + b;
  }
  function applyHead() {
    var h = C.cmp && C.cmp.head; if (!h || !h.print) return;
    var max = Number((C.art || {}).headlineMax) || 0;
    if (max && h.print.length > max) { toast('The printed headline is ' + h.print.length + ' characters, over the ' + max + ' limit, so it was not used.', 'error'); return; }
    C.o.set('name', h.print);
    C.applied++;
    compute(); paint();
  }
  function cancelAll() {
    var art = C.o.get() || {};
    if ((art.bodyHtml || '') !== C.base.bodyHtml) C.o.set('bodyHtml', C.base.bodyHtml);
    if ((art.name || '') !== C.base.name) C.o.set('name', C.base.name);
    C.applied = 0;
    compute(); paint();
  }

  /* ── photos: boxes, look-match, tags ─────────────────────── */
  function loadImg(url) {
    return new Promise(function (res, rej) {
      var im = new Image();
      if (!/^data:/i.test(url)) im.crossOrigin = 'anonymous';
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error('a picture could not be loaded')); };
      im.src = url;
    });
  }
  function smallUrl(u) {
    var m = String(u || '').match(/^(https:\/\/ucarecdn\.com\/[0-9a-f-]{36})\/?/i);
    return m ? m[1] + '/-/preview/400x400/' : u;
  }
  var SIG_N = 24;
  function sig(im, sx, sy, sw, sh) {
    var cv = document.createElement('canvas'); cv.width = SIG_N; cv.height = SIG_N;
    var cx = cv.getContext('2d');
    cx.drawImage(im, sx, sy, sw, sh, 0, 0, SIG_N, SIG_N);
    var d = cx.getImageData(0, 0, SIG_N, SIG_N).data;   // throws when the picture has no CORS
    var g = new Float32Array(SIG_N * SIG_N), col = new Float32Array(48), cn = new Float32Array(16), sum = 0, sq = 0;
    for (var i = 0; i < SIG_N * SIG_N; i++) {
      var r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2];
      var v = 0.299 * r + 0.587 * gg + 0.114 * b; g[i] = v; sum += v; sq += v * v;
      var cell = ((i / SIG_N / 6) | 0) * 4 + ((i % SIG_N) / 6 | 0);
      col[cell * 3] += r; col[cell * 3 + 1] += gg; col[cell * 3 + 2] += b; cn[cell]++;
    }
    var mean = sum / g.length, sd = Math.sqrt(Math.max(1e-6, sq / g.length - mean * mean));
    for (i = 0; i < g.length; i++) g[i] = (g[i] - mean) / sd;
    for (i = 0; i < 16; i++) { col[i * 3] /= cn[i]; col[i * 3 + 1] /= cn[i]; col[i * 3 + 2] /= cn[i]; }
    return { g: g, c: col };
  }
  function score(a, b) {
    var ncc = 0; for (var i = 0; i < a.g.length; i++) ncc += a.g[i] * b.g[i];
    ncc /= a.g.length;
    var cd = 0; for (i = 0; i < 48; i++) cd += Math.abs(a.c[i] - b.c[i]);
    cd /= 48;
    return 0.65 * Math.max(0, ncc) + 0.35 * Math.max(0, 1 - cd / 90);
  }
  function photoSigs(im, ar) {   // the photo cut to the box's shape, at a few places and sizes
    var W = im.naturalWidth, H = im.naturalHeight, out = [];
    var cw = W / H > ar ? H * ar : W, ch = W / H > ar ? H : W / ar;
    [1, 0.82].forEach(function (s) {
      [0, 0.5, 1].forEach(function (fx) { [0, 0.5, 1].forEach(function (fy) {
        var w = cw * s, h = ch * s;
        out.push(sig(im, (W - w) * fx, (H - h) * fy, w, h));
      }); });
    });
    return out;
  }
  function photos() { return ((C.art || C.o.get() || {}).photos || []).filter(function (p) { return p && p.id && p.url; }); }
  function boxKey(n, id) { return n + ':' + id; }
  // v1.0.2 — the page that faces n: [left, right] or null.
  function pairOf(n) {
    var mx = C.max || 0, p = printedOf(n), L, R;
    if (p > 0) { if (p % 2 === 0) { L = n; R = n + 1; } else { L = n - 1; R = n; } }
    else { L = n; R = n + 1; if (mx && R > mx) { L = n - 1; R = n; } }
    if (L < 1 || (mx && R > mx)) return null;
    return [L, R];
  }
  // A photo: one box, or two halves across the gutter. { k, parts: [{ n, b }], counted }
  function units() {
    var used = {}, out = [], seen = {};
    Object.keys(C.pg).map(Number).forEach(function (n) {
      var pr = pairOf(n); if (!pr || seen[pr[0]]) return; seen[pr[0]] = 1;
      var bl = C.pg[pr[0]] && C.pg[pr[0]].boxes, br = C.pg[pr[1]] && C.pg[pr[1]].boxes;
      if (!bl || !br) return;
      bl.forEach(function (a) {
        if (a.x + a.w < 0.97 || used[boxKey(pr[0], a.id)]) return;
        br.forEach(function (b) {
          if (b.x > 0.03 || used[boxKey(pr[1], b.id)] || used[boxKey(pr[0], a.id)]) return;
          var ov = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          if (ov < 0.6 * Math.min(a.h, b.h)) return;
          var gk = boxKey(pr[0], a.id) + '+' + boxKey(pr[1], b.id), gv = C.gut[gk];   // v1.0.4: does the picture continue?
          if (gv === undefined) { checkGutter(gk, pr, a, b); return; }
          if (!gv) return;
          used[boxKey(pr[0], a.id)] = used[boxKey(pr[1], b.id)] = 1;
          out.push({ k: boxKey(pr[0], a.id) + '+' + boxKey(pr[1], b.id), parts: [{ n: pr[0], b: a }, { n: pr[1], b: b }] });
        });
      });
    });
    Object.keys(C.pg).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      (C.pg[n].boxes || []).forEach(function (b) { if (!used[boxKey(n, b.id)]) out.push({ k: boxKey(n, b.id), parts: [{ n: n, b: b }] }); });
    });
    out.forEach(function (u) { u.counted = u.parts.some(function (x) { return C.pages.indexOf(x.n) >= 0; }); });
    return out;
  }
  // v1.0.4 — the strips either side of the fold must match for two boxes to be one photo.
  function checkGutter(gk, pr, a, b) {
    if (C.gut[gk] !== undefined || C.gutBusy[gk]) return;
    var pl = C.pg[pr[0]], prr = C.pg[pr[1]];
    if (!(pl && pl.img && prr && prr.img)) return;
    C.gutBusy[gk] = true;
    var mine = C;
    Promise.all([loadImg(pl.img), loadImg(prr.img)]).then(function (ims) {
      if (C !== mine) return;
      var y0 = Math.max(a.y, b.y), y1 = Math.min(a.y + a.h, b.y + b.h), N = 48;
      var strip = function (im, left) {
        var W = im.naturalWidth, H = im.naturalHeight, sw = Math.max(2, Math.round(W * 0.01));
        var cv = document.createElement('canvas'); cv.width = 1; cv.height = N;
        cv.getContext('2d').drawImage(im, left ? 0 : W - sw, y0 * H, sw, Math.max(1, (y1 - y0) * H), 0, 0, 1, N);
        var d = cv.getContext('2d').getImageData(0, 0, 1, N).data, g = [], c = [];
        for (var i = 0; i < N; i++) { g.push(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]); c.push(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]); }
        return { g: g, c: c };
      };
      var L = strip(ims[0], false), R = strip(ims[1], true);
      var st = function (v) { var m = v.reduce(function (x, y) { return x + y; }, 0) / v.length, q = 0; v.forEach(function (x) { q += (x - m) * (x - m); }); return { m: m, s: Math.sqrt(q / v.length) }; };
      var sl = st(L.g), sr = st(R.g), ncc = 0;
      for (var i = 0; i < N; i++) ncc += (L.g[i] - sl.m) * (R.g[i] - sr.m);
      ncc /= N * Math.max(1e-6, sl.s * sr.s);
      var cd = 0; for (i = 0; i < L.c.length; i++) cd += Math.abs(L.c[i] - R.c[i]); cd /= L.c.length;
      C.gut[gk] = sl.s > 6 && sr.s > 6 && ncc > 0.5 && cd < 35;
    }).catch(function () { if (C === mine) C.gut[gk] = false; })
      .then(function () { if (C !== mine) return; delete C.gutBusy[gk]; C.match.sig = ''; runMatch(); paint(); });
  }
  function allBoxes() { return units().filter(function (u) { return u.counted; }); }
  function unitByKey(k) { return units().filter(function (u) { return u.k === k; })[0] || null; }
  function photoById(id) { return photos().filter(function (p) { return p.id === id; })[0] || null; }
  function cardWords(p) { return p ? (p.role === 'main' ? 'Main' : 'In body') + ' · Photo ' + p.n : ''; }

  function runMatch() {
    var ph = photos(), bx = allBoxes();   // v1.0.2: photos, a gutter photo counted once
    var sig0 = matchSig(ph, bx);
    if (C.match.sig === sig0 || C.match.busy) return;
    if (!bx.length || !ph.length) { C.match = { sig: sig0, busy: false, state: 'done', blocked: false }; autoTags({}); paint(); foundOne(); return; }
    C.match.busy = true;
    var mine = C;
    Promise.all([
      Promise.all(ph.map(function (p) { return loadImg(smallUrl(p.url)).catch(function () { return null; }); })),
      Promise.all(Object.keys(C.pg).map(function (n) { return C.pg[n] && C.pg[n].img ? loadImg(C.pg[n].img).then(function (im) { return [n, im]; }).catch(function () { return [n, null]; }) : [n, null]; }))
    ]).then(function (r) {
      if (C !== mine) return;
      var phIm = r[0], pgIm = {}, blocked = false, pairs = [];
      r[1].forEach(function (x) { pgIm[x[0]] = x[1]; });
      var psCache = {};
      var phSigs = function (j, ar) {   // the photo's crops at the box's shape, kept per shape
        var key = j + '|' + Math.round(ar * 20);
        return psCache[key] || (psCache[key] = photoSigs(phIm[j], ar));
      };
      bx.forEach(function (x) {
        var q0 = x.parts[0];
        if (x.parts.length === 1 && q0.b.ai && pgIm[q0.n]) {   // v1.0.4 — an AI box: try nearby places and sizes
          var im = pgIm[q0.n], W = im.naturalWidth, H = im.naturalHeight, b = q0.b, regs = [];
          [-0.1, 0, 0.1].forEach(function (dl) { [-0.1, 0, 0.1, 0.25].forEach(function (dr) {
            [-0.2, -0.1, 0, 0.1, 0.2].forEach(function (dt) { [-0.1, 0, 0.15, 0.3, 0.45].forEach(function (db) {
              var l = Math.max(0, b.x + dl * b.w), r = Math.min(1, b.x + b.w + dr * b.w);
              var t = Math.max(0, b.y + dt * b.h), bt = Math.min(1, b.y + b.h + db * b.h);
              if (r - l > 0.04 && bt - t > 0.04) regs.push({ x: l, y: t, w: r - l, h: bt - t });
            }); });
          }); });
          var rs = [];
          regs.forEach(function (rg) { try { rs.push({ rg: rg, s: sig(im, rg.x * W, rg.y * H, rg.w * W, rg.h * H), ar: (rg.w * W) / Math.max(1, rg.h * H) }); } catch (e) {} });
          ph.forEach(function (p, j) {
            if (!phIm[j]) return;
            var best = 0, bestR = null, scored = [], base = 0;
            try {
              rs.forEach(function (c) {
                var v = 0; phSigs(j, c.ar).forEach(function (ps) { v = Math.max(v, score(c.s, ps)); });
                scored.push({ rg: c.rg, v: v });
                if (c.rg.x === b.x && c.rg.y === b.y && c.rg.w === b.w && c.rg.h === b.h) base = v;
                if (v > best) best = v;
              });
            } catch (e) { blocked = true; return; }
            // the largest region within 0.03 of the best (a crop inside the photo scores alike but is not the photo)
            scored.filter(function (c) { return c.v >= best - 0.03; }).forEach(function (c) { if (!bestR || c.rg.w * c.rg.h > bestR.w * bestR.h) bestR = c.rg; });
            if (best - base < 0.03) bestR = null;   // no clear gain: leave the box where the AI put it
            pairs.push({ k: x.k, id: p.id, s: best, snap: bestR, part: q0 });
          });
          return;
        }
        var cv = unitCanvas(x, pgIm); if (!cv) return;
        var bs;
        try { bs = sig(cv, 0, 0, cv.width, cv.height); } catch (e) { return; }
        var ar = cv.width / Math.max(1, cv.height);
        ph.forEach(function (p, j) {
          if (!phIm[j]) return;
          var best = 0;
          try { phSigs(j, ar).forEach(function (s) { best = Math.max(best, score(bs, s)); }); } catch (e) { blocked = true; return; }
          pairs.push({ k: x.k, id: p.id, s: best });
        });
      });
      pairs.sort(function (a, b) { return b.s - a.s; });
      var byBox = {}, usedPh = {};
      Object.keys(C.tags).forEach(function (k) { var t = C.tags[k]; if (!t.auto && t.photo) usedPh[t.photo] = 1; });
      pairs.forEach(function (pr) {
        if (pr.s < HC.match || byBox[pr.k] || usedPh[pr.id]) return;
        var t = C.tags[pr.k]; if (t && !t.auto) return;
        byBox[pr.k] = pr.id; usedPh[pr.id] = 1;
        if (pr.snap && pr.part) {   // v1.0.4 — the AI box moves to where the photo is, and is kept so
          var bb = pr.part.b; bb.x = pr.snap.x; bb.y = pr.snap.y; bb.w = pr.snap.w; bb.h = pr.snap.h; bb.snapped = true;
          var pgS = C.pg[pr.part.n]; if (pgS && pgS.flat) keepSet('boxes2:' + C.src.pdfUrl + '#' + pr.part.n, { boxes: pgS.boxes, at: Date.now() });
        }
      });
      C.match = { sig: sig0, busy: false, state: 'done', blocked: blocked };
      autoTags(byBox);
      paint();
      foundOne();   // v1.0.10
      if (matchSig(photos(), allBoxes()) !== sig0) runMatch();   // v1.0.2: a page (or a photo) arrived while matching
    });
  }
  // v1.0.10 — opened to take the photo off the page: once every page of the article has been read, cut the only one, or say what to do.
  function foundOne() {
    if (!C || !C.find || C.match.state !== 'done') return;
    if (C.pages.some(function (n) { var pg = C.pg[n]; return !(pg && pg.done) || aiPending(n) || pg.ai === 'busy'; })) return;
    C.find = false;
    if (C.pages.some(function (n) { return C.pg[n].ai === 'err'; })) { toast('The photos on this page could not be found by AI. Draw a box around the photo instead.', 'error'); return; }
    var left = allBoxes().filter(function (x) { var t = tagOf(x.k); return !t.hidden && !t.photo; });
    if (left.length === 1) { addFromBox(left[0].k); return; }
    toast(left.length ? left.length + ' photos on the page. Press Add to article on the one you want.' : 'No photo was found on the page. Draw a box around it, if there is one.', 'info');
  }
  function findPhotos() { C.ov.out = true; C.menu = null; paint(); }
  function matchSig(ph, bx) { return ph.map(function (p) { return p.id; }).join('|') + '#' + bx.map(function (x) { return x.k; }).join('|'); }
  // v1.0.2 — the photo cut from its page (or both halves side by side), as one picture.
  function unitCanvas(u, pgIm) {
    var parts = u.parts.map(function (q) {
      var im = pgIm[q.n]; if (!im) return null;
      var W = im.naturalWidth, H = im.naturalHeight;
      return { im: im, sx: q.b.x * W, sy: q.b.y * H, sw: Math.max(1, q.b.w * W), sh: Math.max(1, q.b.h * H) };
    });
    if (parts.some(function (x) { return !x; })) return null;
    var h = Math.max.apply(null, parts.map(function (x) { return x.sh; }));
    var ws = parts.map(function (x) { return x.sw * h / x.sh; });
    var cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(ws.reduce(function (a, b) { return a + b; }, 0))); cv.height = Math.max(1, Math.round(h));
    var cx = cv.getContext('2d'), at = 0;
    parts.forEach(function (x, i) { cx.drawImage(x.im, x.sx, x.sy, x.sw, x.sh, at, 0, ws[i], h); at += ws[i]; });
    return cv;
  }
  function autoTags(byBox) {
    allBoxes().forEach(function (x) {
      var t = C.tags[x.k];
      if (t && !t.auto) return;
      C.tags[x.k] = { photo: byBox[x.k] || null, auto: true, hidden: false };
    });
  }
  function tagOf(k) { return C.tags[k] || { photo: null, auto: true, hidden: false }; }
  function setTag(k, v) {
    if (v === 'hide') C.tags[k] = { photo: null, auto: false, hidden: true };
    else if (v === 'none') C.tags[k] = { photo: null, auto: false, hidden: false };
    else {
      Object.keys(C.tags).forEach(function (o) { if (o !== k && C.tags[o].photo === v) C.tags[o] = { photo: null, auto: false, hidden: C.tags[o].hidden }; });
      C.tags[k] = { photo: v, auto: false, hidden: false };
    }
    C.menu = null; paint();
  }

  /* ── the photo tools (ix-print-photo) ───────────────────── */
  function pp() {
    if (C.pp) return C.pp;
    if (!window.IxPrintPhoto || typeof window.IxPrintPhoto.session !== 'function') return null;
    var mine = C;
    C.pp = window.IxPrintPhoto.session({
      onChange: function () { if (C === mine) paint(); },
      cropSource: function () { var sp = spreadOn(); return sp ? stitched(sp, HC.cropW) : P().render(C.src.pdfUrl, C.cur, HC.cropW); },
      context: function () { return { title: (C.art && C.art.name) || C.src.printTitle || '', issueName: C.src.issueName || '', page: printedOf(C.cur) || C.cur }; },
      sourceTag: C.o.sourceTag || FILE,
      useCut: true,   // v1.0.10
      canNone: function () { return C === mine && typeof C.o.noPhoto === 'function' && !(typeof C.o.hasPhotos === 'function' && C.o.hasPhotos()); },
      onNone: function () { if (C !== mine) return; var fn = C.o.noPhoto; close(); fn(); },
      onUsed: function (media) {
        if (C !== mine) return;
        var ok = false;
        try { ok = C.o.addPhoto(media) !== false; } catch (e) { console.warn(TAG, 'addPhoto failed', e); }
        if (ok && C.addFor) C.tags[C.addFor] = { photo: media.mediaId, auto: false, hidden: false };
        C.addFor = null;
        if (C.pp) C.pp.reset();
        toast(ok ? (media.fromPrint ? 'The printed photo' : 'The photo') + ' was added to the article\u2019s Images. Save on the form writes it.' : 'The photo was made but the form did not take it. It is in the library: add it from there.', ok ? 'success' : 'error');
        setTimeout(function () { if (C === mine) { compute(); runMatch(); paint(); } }, 150);
      }
    });
    return C.pp;
  }
  function addFromBox(k) {
    var s = pp(); if (!s || !s.cutFrom) { toast('Add to article needs ix-print-photo v1.0.2 on this page.', 'error'); return; }
    var u = unitByKey(k); if (!u) return;
    C.addFor = k; C.menu = null;
    if (u.parts.length === 1) {
      var q = u.parts[0];
      if (C.cur !== q.n && !(spreadOn() && spreadOn().indexOf(q.n) >= 0)) go(q.n);
      s.cutFrom(P().render(C.src.pdfUrl, q.n, HC.cropW), q.b);
    } else {   // v1.0.2 — both halves, from the two pages joined
      var L = u.parts[0], R = u.parts[1], fl = leftShare([L.n, R.n]);
      var y0 = Math.min(L.b.y, R.b.y), y1 = Math.max(L.b.y + L.b.h, R.b.y + R.b.h);
      var x0 = L.b.x * fl, x1 = fl + (R.b.x + R.b.w) * (1 - fl);
      s.cutFrom(stitched([L.n, R.n], HC.cropW), { x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
    }
    setTimeout(function () { var el = C && C.root.querySelector('.ixpc-under'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'end' }); } catch (e) {} } }, 60);
  }

  /* ── v1.0.2: the spread ─────────────────────────────────── */
  function spreadOn() { if (!C.spread) return null; var pr = pairOf(C.cur); return pr; }
  function stitched(pr, w) {
    return Promise.all(pr.map(function (n) { return P().render(C.src.pdfUrl, n, w); })).then(function (urls) {
      return window.IxPrintPhoto && window.IxPrintPhoto.stitch ? window.IxPrintPhoto.stitch(urls) : urls[0];
    });
  }
  // The left page's share of the joined picture's width (stitch scales the right page to the left's height).
  function leftShare(pr) {
    var a = C.pg[pr[0]] && C.pg[pr[0]].ar, b = C.pg[pr[1]] && C.pg[pr[1]].ar;
    return (a && b) ? b / (a + b) : 0.5;
  }
  function spreadImg(pr) {
    var key = pr.join('-');
    if (C.spreadImg[key]) return C.spreadImg[key].url || '';
    var a = C.pg[pr[0]], b = C.pg[pr[1]];
    if (!(a && a.img && b && b.img) || !(window.IxPrintPhoto && window.IxPrintPhoto.stitch)) return '';
    var mine = C, slot = C.spreadImg[key] = { url: '' };
    window.IxPrintPhoto.stitch([a.img, b.img]).then(function (u) { slot.url = u; if (C === mine) paint(); })
      .catch(function () { delete mine.spreadImg[key]; });
    return '';
  }

  /* ── loading ─────────────────────────────────────────────── */
  function loadPage(n) {
    if (C.pg[n] && (C.pg[n].loading || C.pg[n].done)) return C.pg[n].p;
    var mine = C, pg = C.pg[n] = { loading: true, done: false, img: '', err: '', boxes: null, flat: false, words: null };
    var url = C.src.pdfUrl;
    pg.p = P().render(url, n, HC.pageW).then(function (img) {
        pg.img = img;
        return loadImg(img).then(function (im) { pg.ar = im.naturalHeight / Math.max(1, im.naturalWidth); }, function () {});
      }).then(function () { if (C === mine) paint(); })
      .catch(function (e) { pg.err = 'PDF page ' + n + ' could not be drawn: ' + ((e && e.message) || e) + '.'; })
      .then(function () {
        return typeof P().images === 'function' ? P().images(url, n).then(function (r) { pg.boxes = r.boxes; pg.flat = r.flat; })   // v1.0.9: the AI read waits for a photo overlay (needAi)
          .catch(function (e) { pg.boxes = []; pg.boxErr = (e && e.message) || String(e); }) : (pg.boxes = [], pg.boxErr = 'ix-pdf-pager v1.2.0 is not on this page');
      })
      .then(function () {
        return typeof P().words === 'function' ? P().words(url, n).then(function (r) { pg.words = r; })
          .catch(function () { pg.words = { method: 'none', reason: 'error', words: [] }; }) : (pg.words = { method: 'none', reason: 'old-pager', words: [] });
      })
      .then(function () {
        pg.loading = false; pg.done = true;
        if (C !== mine) return;
        if (C.pages.indexOf(n) >= 0) compute();
        runMatch();   // v1.0.2: a facing page can complete a gutter photo
        autoRead();   // v1.0.3
        maybeExtend();   // v1.0.4
        paint();
      });
    return pg.p;
  }
  /* v1.0.3 — a flattened page: one AI read finds its photo boxes (kept per PDF and page). */
  function aiBoxes(n) {
    var pg = C.pg[n], key = 'boxes2:' + C.src.pdfUrl + '#' + n, kept = keepGet(key);   // v1.0.4: boxes2, the v1.0.3 boxes were shifted
    if (kept && Array.isArray(kept.boxes)) { pg.boxes = kept.boxes; pg.ai = 'done'; return; }
    var proxy = (window.TA_CONFIG && window.TA_CONFIG.anthropicProxy) || '';
    if (!proxy) { pg.ai = 'err'; pg.aiErr = 'the AI is not set up on this page (no TA_CONFIG.anthropicProxy)'; return; }
    pg.ai = 'busy';
    var mine = C;
    loadImg(pg.img).then(function (im) {
      var ar = im.naturalHeight / Math.max(1, im.naturalWidth);
      var W = Math.floor(Math.min(Math.sqrt(HC.ai.maxPx / ar), HC.ai.maxEdge, HC.ai.maxEdge / ar)), H = Math.round(W * ar);
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      cv.getContext('2d').drawImage(im, 0, 0, W, H);
      var b64 = cv.toDataURL('image/jpeg', 0.85).split(',')[1];
      var ask = 'This is one page of a printed local magazine, drawn as a picture ' + W + ' x ' + H + ' pixels. ' +
        'Find every photograph and illustration printed on it that is part of the editorial content. Leave out advertisements, logos, icons, page furniture and blocks of text. ' +
        'A photograph that runs off an edge of the page still counts: its box goes to that edge. Text printed over a photograph does not split it: the box covers the whole photograph. ' +
        'Answer with ONLY JSON: {"photos":[{"x":left,"y":top,"w":width,"h":height}]} in pixels of this picture. With no photographs: {"photos":[]}.';
      return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, ixQuiet: true,   // v1.0.9
        body: JSON.stringify({ model: HC.ai.model, max_tokens: HC.ai.maxTokens,
          messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }, { type: 'text', text: ask }] }] }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j && j.error && (j.error.message || j.error)) || ('HTTP ' + r.status)); return j; }); })
        .then(function (j) {
          var raw = ((j && j.content) || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
          var m = raw.match(/\{[\s\S]*\}/), d = null;
          try { d = m ? JSON.parse(m[0]) : null; } catch (e) { d = null; }
          if (!d || !Array.isArray(d.photos)) throw new Error('the answer had no photo list');
          var rd = function (v) { return Math.round(v * 10000) / 10000; };
          return d.photos.map(function (q, i) {
            var x = Math.max(0, Number(q.x) || 0), y = Math.max(0, Number(q.y) || 0);
            var w = Math.min(W - x, Number(q.w) || 0), h = Math.min(H - y, Number(q.h) || 0);
            return { id: 'a' + (i + 1), x: rd(x / W), y: rd(y / H), w: rd(w / W), h: rd(h / H), ai: true };
          }).filter(function (b) { return b.w > 0.04 && b.h > 0.04; });
        });
    }).then(function (boxes) {
      if (C !== mine) return;
      pg.boxes = boxes; pg.ai = 'done';
      keepSet(key, { boxes: boxes, at: Date.now() });
      runMatch(); paint(); foundOne();   // v1.0.10
    }).catch(function (e) {
      if (C !== mine) return;
      pg.ai = 'err'; pg.aiErr = (e && e.message) || String(e);
      paint(); foundOne();
    });
  }
  // v1.0.9 — a photo overlay is on: the flattened pages that matter (the article's pages, their facing pages and
  // the page shown) get their one AI photo read, once.
  function photoOn() { return !!(C.ov.out || C.ov.used); }
  function needAi() {
    if (!C || !photoOn()) return;
    var want = {};
    C.pages.forEach(function (n) { want[n] = 1; var pr = pairOf(n); if (pr) pr.forEach(function (x) { want[x] = 1; }); });
    (spreadOn() || [C.cur]).forEach(function (n) { want[n] = 1; });
    var any = false;
    Object.keys(want).map(Number).forEach(function (n) {
      var pg = C.pg[n];
      if (pg && pg.flat && pg.img && !pg.ai) { aiBoxes(n); any = true; }
    });
    if (any) { C.match.sig = ''; runMatch(); }
  }
  function aiPending(n) { var pg = C.pg[n]; return !!(pg && pg.flat && !pg.ai); }   // a flattened page not asked yet
  // v1.0.4 — the article goes on past the pages read: add the next page, up to HC.extendMax, and read again.
  function maybeExtend() {
    if (!C || C.extending || (C.extend || 0) >= HC.extendMax || (C.read && C.read.busy)) return;
    if (!C.pages.every(function (n) { return C.pg[n] && C.pg[n].done; })) return;
    var goesOn = (C.cmp && C.cmp.tail > HC.tailRun) || (C.mode === 'read' && C.read && C.read.continues);
    if (!goesOn) return;
    var next = Math.max.apply(null, C.pages) + 1;
    if (C.max && next > C.max) return;
    C.extend = (C.extend || 0) + 1; C.extending = true;
    paint();
    setTimeout(function () { if (!C) return; C.extending = false; if (C.mode === 'read' && C.read && C.read.body) readMore(next); else togglePage(next); }, 0);   // v1.0.9
  }
  // v1.0.3 — a compared page has no words in the PDF: read the print once, by itself.
  function autoRead() {
    if (!C.ov.words) return;   // v1.0.9: the words read waits for the words overlay
    if (C.autoRead || C.mode === 'read' || (C.read && C.read.busy)) return;
    if (!C.pages.every(function (n) { return C.pg[n] && C.pg[n].done; })) return;
    if (!C.pages.some(function (n) { var w = C.pg[n].words; return !(w && w.method === 'pdf'); })) return;
    C.autoRead = true;
    var kept = keepGet('read:' + C.src.pdfUrl + '#' + C.pages.join(','));
    if (kept && kept.body) { C.read = { busy: false, err: '', body: kept.body, title: kept.title || '', continues: !!kept.continues, truncated: !!kept.truncated, kept: true }; C.mode = 'read'; compute(); paint(); maybeExtend(); return; }
    reRead();
  }
  function go(n) {
    if (n < 1 || (C.max && n > C.max)) return;
    C.cur = n; C.menu = null;
    if (C.pp && C.pp.mode === 'select') C.pp.reset();
    loadPage(n);
    var pr = pairOf(n); if (C.spread && pr) pr.forEach(loadPage);
    paint();
  }
  function togglePage(n) {
    if (C.pages.indexOf(n) < 0 && C.mode === 'read' && C.read && C.read.body && !C.read.busy) { readMore(n); return; }   // v1.0.9
    var i = C.pages.indexOf(n);
    if (i >= 0) { if (C.pages.length > 1) C.pages.splice(i, 1); }
    else { C.pages.push(n); C.pages.sort(function (a, b) { return a - b; }); }
    if (C.mode === 'read') { C.mode = 'pdf'; C.read = null; }
    C.autoRead = false;   // v1.0.3: the new set of pages may need reading
    C.match.sig = '';
    Promise.resolve(loadPage(n)).then(function () { if (C) { compute(); runMatch(); autoRead(); paint(); maybeExtend(); } });   // v1.0.4: a page already read as a facing page does not load again
    var fp = pairOf(n); if (fp) fp.forEach(loadPage);   // v1.0.2
    compute(); paint();
  }
  function reRead() {
    var T = window.IxTranscribe;
    if (!T || typeof T.readPdf !== 'function') { toast('Re-read needs the Transcriber (ix-transcribe) on this page.', 'error'); return; }
    var mine = C;
    C.read = { busy: true, err: '' }; paint();
    T.readPdf({ url: C.src.pdfUrl, pages: C.pages.slice(), rules: { kind: 'auto', headers: 'print', fields: 'all' }, focus: (C.art && C.art.name) || C.src.printTitle || '',
                model: HC.ai.model, quiet: true, titleAndBody: true })   // v1.0.9 (ix-transcribe v1.1.5; an older one ignores these)
      .then(function (r) {
        if (C !== mine) return;
        if (!String(r.body || '').replace(/<[^>]*>/g, '').trim()) { C.read = { busy: false, err: 'The Transcriber found no article text on ' + pagesWords() + '.' }; paint(); return; }
        C.read = { busy: false, err: '', body: r.body, title: r.title || '', continues: !!r.continues, truncated: !!r.truncated };
        keepSet('read:' + C.src.pdfUrl + '#' + C.pages.join(','), { body: r.body, title: r.title || '', continues: !!r.continues, truncated: !!r.truncated, at: Date.now() });   // v1.0.3
        C.mode = 'read'; compute(); paint();
        maybeExtend();   // v1.0.4
      })
      .catch(function (e) { if (C !== mine) return; C.read = { busy: false, err: 'Could not re-read from print: ' + ((e && e.message) || e) + '. Nothing changed.' }; paint(); });
  }
  // v1.0.9 — one more page in read mode: read only that page (as the rest of the article) and add its words.
  function readMore(n) {
    var T = window.IxTranscribe;
    if (!T || typeof T.readPdf !== 'function' || (C.max && n > C.max)) return;
    var mine = C, prev = C.read;
    C.pages.push(n); C.pages.sort(function (a, b) { return a - b; });
    C.match.sig = '';
    loadPage(n); var fp = pairOf(n); if (fp) fp.forEach(loadPage);
    var key = 'read:' + C.src.pdfUrl + '#' + C.pages.join(','), kept = keepGet(key);
    var done = function (r) {
      C.read = { busy: false, err: '', body: r.body, title: r.title || '', continues: !!r.continues, truncated: !!r.truncated, kept: !!r.kept };
      C.mode = 'read'; compute(); runMatch(); paint(); maybeExtend();
    };
    if (kept && kept.body) { kept.kept = true; done(kept); return; }
    C.read = { busy: true, err: '', body: prev.body, title: prev.title, continues: prev.continues, truncated: prev.truncated };
    paint();
    T.readPdf({ url: C.src.pdfUrl, pages: [n], rules: { kind: 'auto', headers: 'print', fields: 'body' }, focus: (C.art && C.art.name) || C.src.printTitle || '',
                model: HC.ai.model, quiet: true, titleAndBody: true, continued: true })
      .then(function (r) {
        if (C !== mine) return;
        var add = String(r.body || '');
        var out = { body: prev.body + (add.replace(/<[^>]*>/g, '').trim() ? '\n' + add : ''), title: prev.title || '', continues: !!r.continues && !!add, truncated: !!(prev.truncated || r.truncated) };
        keepSet(key, { body: out.body, title: out.title, continues: out.continues, truncated: out.truncated, at: Date.now() });
        done(out);
      })
      .catch(function (e) { if (C !== mine) return; C.read = { busy: false, err: 'Could not read ' + pageLabel(n) + ': ' + ((e && e.message) || e) + '.', body: prev.body, title: prev.title, continues: false, truncated: prev.truncated }; compute(); paint(); });
  }
  function pagesWords() {
    var l = C.pages.map(function (n) { return printedOf(n) || n; });
    return (C.model.known && !C.src.plain ? 'printed page' : 'PDF page') + (l.length > 1 ? 's ' + l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : ' ' + l[0]);
  }

  /* ── drawing ─────────────────────────────────────────────── */
  function paint() {
    if (!C || !C.root) return;
    C.art = C.o.get() || {};
    put('[data-pc-top]', topHtml());
    put('[data-pc-ovbar]', ovbarHtml());
    var left = C.root.querySelector('[data-pc-left]'), sc = left ? left.scrollTop : 0;
    put('[data-pc-left]', leftHtml());
    if (left) left.scrollTop = sc;
    put('[data-pc-foot]', footHtml());
    locate();   // v1.0.7: only does work when the words overlay is on and a passage is not placed yet
    needAi();   // v1.0.9: only does work when a photo overlay is on and a flattened page is not read yet
  }
  function put(sel, h) {
    var el = C.root.querySelector(sel);
    if (el && el.__ixh !== h) { el.innerHTML = h; el.__ixh = h; }
  }

  function topHtml() {
    var n = C.cur, mx = C.max, pr = printedOf(n);
    var chips = C.pages.map(function (p) {
      var on = p === n;
      return '<button type="button" class="ixpc-chip' + (on ? ' is-on' : '') + '" data-pc-go="' + p + '">' + esc(printedOf(p) || p) + '</button>';
    }).join('<span class="ixpc-dot" aria-hidden="true">·</span>');
    var inList = C.pages.indexOf(n) >= 0;
    var tog = inList ? (C.pages.length > 1 ? '<button type="button" class="ixpc-link" data-pc-page="' + n + '">take this page out</button>' : '')
      : '<button type="button" class="ixpc-link ixpc-link--strong" data-pc-page="' + n + '">+ compare this page too</button>';
    var where = C.src.plain ? 'Your PDF' : (C.src.issueName || 'Print');
    return '' +
      '<div class="ixpc-ttl"><span class="ixpc-eb">Compare with print · ' + esc(where) + '</span><span class="ixpc-h">' + esc(C.art.name || C.src.printTitle || 'Untitled article') + '</span></div>' +
      '<span class="ixpc-nav">' +
        '<button type="button" class="ixpc-btn ixpc-btn--icon" data-pc-prev' + (n <= 1 ? ' disabled' : '') + ' aria-label="Previous page">‹</button>' +
        '<span>' + (spreadOn() ? 'PDF pages ' + spreadOn().join('\u2013') + (mx ? ' of ' + mx : '') + (pr > 0 ? ' · printed p.' + spreadOn().map(printedOf).join('\u2013') : '')
                             : 'PDF page ' + n + (mx ? ' of ' + mx : '') + (pr > 0 ? ' · printed p.' + pr : '')) + '</span>' +
        '<button type="button" class="ixpc-btn ixpc-btn--icon" data-pc-next' + (mx && n >= mx ? ' disabled' : '') + ' aria-label="Next page">›</button>' +
      '</span>' +
      '<label class="ixpc-two"><input type="checkbox" data-pc-spread' + (C.spread ? ' checked' : '') + (pairOf(n) ? '' : ' disabled') + '> Show the spread</label>' +   // v1.0.2
      '<span class="ixpc-pages">Pages of this article: ' + chips + ' ' + tog + '</span>' +
      '<span class="ixpc-sp" aria-hidden="true"></span>' +
      (C.read && C.read.busy ? '<button type="button" class="ixpc-btn" disabled>Reading…</button>'
        : C.mode === 'read' ? '<button type="button" class="ixpc-btn" data-pc-pdfwords>Use the PDF’s words</button>'
        : '<button type="button" class="ixpc-btn" data-pc-reread>Re-read from print</button>') +
      '<button type="button" class="ixpc-btn ixpc-btn--dark" data-pc-close>Back to the form</button>';
  }

  // v1.0.7 — the overlay strip under the top bar: three switches of one fixed size, left-justified.
  function ovbarHtml() {
    return '<span class="ixpc-ovl">Show on the page</span>' +
      ovBtn('out', 'Photos not in the article') + ovBtn('used', 'Photos in the article') + ovBtn('words', 'Words cut from the article');
  }
  function ovBtn(k, label) {
    var on = !!C.ov[k];
    return '<button type="button" class="ixpc-ov ixpc-ov--' + k + (on ? ' is-on' : '') + '" data-pc-ov="' + k + '" aria-pressed="' + on + '" title="' + esc(label) + '">' +
      '<i aria-hidden="true"></i><span>' + esc(label) + '</span></button>';
  }
  // v1.0.7 — which boxes an overlay shows: out = not used (counted pages), used = tagged with a card.
  function boxShown(u) {
    var t = tagOf(u.k);
    if (t.hidden) return !!C.ov.out && u.counted;   // still shown (dotted) so "Not part of this article" can be undone
    if (t.photo && photoById(t.photo)) return !!C.ov.used;
    if (!u.counted) return false;
    return !!C.ov.out && (C.match.state === 'done' || !t.auto);
  }

  function leftHtml() {
    var n = C.cur, pg = C.pg[n] || {}, s = pp(), sp = spreadOn();
    var selecting = !!(s && s.mode === 'select');
    var page, img = '', shown = sp || [n];
    if (pg.err) page = '<div class="ixpc-msg is-bad">' + esc(pg.err) + '</div>';
    else {
      img = sp ? spreadImg(sp) : pg.img;
      if (!img) page = '<div class="ixpc-msg"><span class="ixpc-dots" aria-hidden="true"><i></i><i></i><i></i></span> Drawing ' + (sp ? 'PDF pages ' + sp.join(' and ') : 'PDF page ' + n) + '…</div>';
    }
    if (img) {
      var fl = sp ? leftShare(sp) : 1;
      var place = function (q) {   // a part's box, in fractions of what is shown
        if (!sp) return q.b;
        var left = q.n === sp[0];
        return { x: left ? q.b.x * fl : fl + q.b.x * (1 - fl), y: q.b.y, w: q.b.w * (left ? fl : 1 - fl), h: q.b.h };
      };
      var boxes = units().map(function (u) {
        if (!boxShown(u)) return '';   // v1.0.7: the overlays decide
        var on = u.parts.filter(function (q) { return shown.indexOf(q.n) >= 0; });
        if (!on.length) return '';
        if (sp && on.length === 2) {   // one box across the gutter
          var a = place(on[0]), b = place(on[1]);
          var x0 = Math.min(a.x, b.x), y0 = Math.min(a.y, b.y);
          return boxHtml(u, { x: x0, y: y0, w: Math.max(a.x + a.w, b.x + b.w) - x0, h: Math.max(a.y + a.h, b.y + b.h) - y0 }, false);
        }
        return on.map(function (q, i) { return boxHtml(u, place(q), u.parts.length > 1 && !sp, i > 0); }).join('');
      }).join('');
      page = '<div class="ixpc-pagewrap' + (s ? s.pageClass() : '') + '">' +
        '<img class="ixpc-pageimg" src="' + img + '" alt="Printed ' + (sp ? 'pages, PDF pages ' + sp.join(' and ') : 'page, PDF page ' + n) + '"' + (selecting ? s.imgAttrs() : ' draggable="false"') + '>' +
        '<div class="ixpc-layer' + (selecting ? ' is-passive' : '') + '">' + wordsHtml(shown, place) + boxes + '</div>' +   // v1.0.9: kept while a box is drawn
      '</div>';
    }
    var note = '';
    var done = shown.every(function (x) { return C.pg[x] && C.pg[x].done; });
    if (done) {
      var mine = units().filter(function (u) { return u.parts.some(function (q) { return shown.indexOf(q.n) >= 0; }); });
      var split = !sp && mine.some(function (u) { return u.parts.length > 1; });
      var flatPg = shown.filter(function (x) { return C.pg[x].flat; });
      if (selecting) note = 'Drag across a photo on the page to box it. Esc cancels.';   // v1.0.9
      else if (flatPg.some(function (x) { return !C.pg[x].ai; })) note = photoOn() ? 'Finding the photos on this page\u2026' : '';   // v1.0.9: not asked yet
      else if (flatPg.some(function (x) { return C.pg[x].ai === 'busy'; })) note = (sp ? 'These pages are' : 'This page is') + ' one picture, so AI is finding the photos on it\u2026';
      else if (flatPg.some(function (x) { return C.pg[x].ai === 'err'; })) note = 'This page is one picture and AI could not find its photos (' + flatPg.map(function (x) { return C.pg[x].aiErr; }).filter(Boolean)[0] + '). Draw a box around a photo to add it.';
      else if (flatPg.length && !mine.length) note = 'This page is one picture and AI found no photos on it. Draw a box around a photo to add it.';
      else if (pg.boxErr) note = 'The photo boxes could not be found: ' + pg.boxErr + '.';
      else if (!mine.length) note = 'No photos are placed on ' + (sp ? 'these pages.' : 'this page.');
      else if (!shown.some(function (x) { return C.pages.indexOf(x) >= 0; })) note = 'This page is not one of the article’s pages. Its photos are not counted.';
      else if (!C.ov.out && !C.ov.used) note = '';   // v1.0.7: no photo overlay on, nothing to say about the boxes
      else note = (flatPg.length ? 'Photos found by AI (the page is one picture): box edges are approximate. ' : '') +
        (split ? 'A photo here runs across the gutter: tick Show the spread to see it whole. ' : '') +
        (C.match.busy ? 'Matching the photos by look…'
          : (C.match.blocked ? 'Some photos could not be compared by look. Click a tag to set it. ' : '') + 'Click a tag to change it. Tags show here only; they are not saved.');
    }
    var tools = s ? (s.mode === 'idle' && img ? '<button type="button" class="ixpc-btn ixpc-btn--light" data-pc-draw>Draw a box around a photo</button>' +
        (!photoOn() && C.pages.concat(shown).some(aiPending) ? ' <button type="button" class="ixpc-btn ixpc-btn--light" data-pc-find>Find the photos</button>' : '') : '') +
      s.panelHtml({ fileName: 'print-photo-p' + (sp ? sp.map(function (x) { return printedOf(x) || x; }).join('-') : (printedOf(n) || n)) + '.jpg', usedNote: 'The photo was added to the article’s Images. Save on the form writes it.' })
      : '<span class="ixpc-note">Photo tools need ix-print-photo on this page.</span>';
    return '<div class="ixpc-sheet' + (sp ? ' is-spread' : '') + '">' +   // v1.0.7: one column, the page centred
      '<div class="ixpc-colh"><span>The printed page' + (sp ? 's' : '') + '</span>' + (note ? '<span class="ixpc-pnote">' + esc(note) + '</span>' : '') + '</div>' +
      warnHtml() +
      '<div class="ixpc-paper">' + page + '</div>' +
      unplacedHtml() +
      '<div class="ixpc-under">' + tools + '</div>' +
    '</div>';
  }
  // u: a photo; r: where to draw it; half: one half of a gutter photo on a single page; quiet: the second half (no menu)
  function boxHtml(u, r, half, quiet) {
    var k = u.k, t = tagOf(k), ph = t.photo ? photoById(t.photo) : null;
    var counted = u.counted;
    var cls = t.hidden ? 'is-hidden' : ph ? (ph.role === 'main' ? 'is-main' : 'is-body') : (C.match.state === 'done' || !t.auto ? 'is-none' : 'is-wait');
    if (!counted && !ph && !t.hidden) cls = 'is-other';
    var label = t.hidden ? 'Not this article' : ph ? cardWords(ph) : (cls === 'is-wait' ? 'Matching…' : cls === 'is-other' ? 'Photo' : 'Not used');
    if (half) {
      var other = u.parts.filter(function (q) { return q.n !== C.cur; })[0];
      label += ' · runs onto ' + (printedOf(other.n) > 0 ? 'p.' + printedOf(other.n) : 'page ' + other.n);
    }
    var st = 'left:' + (r.x * 100) + '%;top:' + (r.y * 100) + '%;width:' + (r.w * 100) + '%;height:' + (r.h * 100) + '%';
    var open = C.menu === k && !quiet;
    var menu = open ? '<div class="ixpc-menu" role="menu" aria-label="Tag this photo">' +
      photos().map(function (p) {
        var on = t.photo === p.id;
        return '<button type="button" role="menuitem" class="ixpc-mi' + (on ? ' is-on' : '') + '" data-pc-tag="' + esc(k) + '" data-pc-v="' + esc(p.id) + '"><i aria-hidden="true">' + (on ? '✓' : '') + '</i>Used · ' + esc(cardWords(p)) + '</button>';
      }).join('') +
      '<button type="button" role="menuitem" class="ixpc-mi' + (!t.photo && !t.hidden ? ' is-on' : '') + '" data-pc-tag="' + esc(k) + '" data-pc-v="none"><i aria-hidden="true">' + (!t.photo && !t.hidden ? '✓' : '') + '</i>Not used</button>' +
      '<button type="button" role="menuitem" class="ixpc-mi' + (t.hidden ? ' is-on' : '') + '" data-pc-tag="' + esc(k) + '" data-pc-v="hide"><i aria-hidden="true">' + (t.hidden ? '✓' : '') + '</i>Not part of this article</button>' +
      '</div>' : '';
    var add = (!quiet && !ph && !t.hidden && counted && cls === 'is-none') ? '<button type="button" class="ixpc-addbtn" data-pc-add="' + esc(k) + '">Add to article' + (u.parts.length > 1 ? ' (both pages)' : '') + '</button>' : '';
    return '<div class="ixpc-box ' + cls + (open ? ' is-open' : '') + '" style="' + st + '">' +
      (quiet ? '' : '<button type="button" class="ixpc-tag" data-pc-box="' + esc(k) + '" aria-haspopup="menu" aria-expanded="' + open + '">' + esc(label) + '<span class="ixpc-chev" aria-hidden="true"></span></button>') +
      add + menu + '</div>';
  }

  /* ── v1.0.7: the overlays ─────────────────────────────────
     C.ov.out   photos printed but not in the article
     C.ov.used  photos printed and in the article
     C.ov.words printed words cut from the article */
  function shownChanges() { return (C.cmp && C.cmp.changes || []).filter(function (c) { return c.cuts.length; }); }
  function passKey(c) { return c.cuts.map(function (p) { return C.cmp.pt[p].n; }).join(' '); }

  // A passage of printed words, with a few printed words either side, so a short one can be found on the page.
  function passageCtx(c) {
    var pt = C.cmp.pt, a = c.cuts[0], b = c.cuts[c.cuts.length - 1];
    var before = pt.slice(Math.max(0, a - HC.locCtx), a).map(function (t) { return t.s; }).join(' ');
    var after = pt.slice(b + 1, b + 1 + HC.locCtx).map(function (t) { return t.s; }).join(' ');
    return { before: before, words: c.words, after: after };
  }

  // Where a change's printed words sit on PDF page n: [{ x, y, w, h }] in fractions of the page, one per line.
  function cutRects(c, n) {
    if (C.mode === 'pdf') {
      var lines = [];
      c.cuts.forEach(function (p) {
        var t = C.cmp.pt[p]; if (!t || t.page !== n || !t.r) return;
        (t.rs || [t.r]).forEach(function (r) {
          var ln = lines.filter(function (l) { return Math.abs(l.y - r.y) < 0.5 * Math.max(l.h, r.h) && r.x >= l.x - 0.02 && r.x <= l.x + l.w + 0.06; })[0];
          if (ln) { var x1 = Math.max(ln.x + ln.w, r.x + r.w); ln.x = Math.min(ln.x, r.x); ln.w = x1 - ln.x; ln.h = Math.max(ln.h, r.h); }
          else lines.push({ x: r.x, y: r.y, w: r.w, h: r.h });
        });
      });
      return lines;
    }
    var L = C.loc[n];
    return (L && L.map && L.map[passKey(c)]) || [];
  }
  // Is the change placed on any page? (read mode: once every page's read has answered)
  function placedPages(c) {
    return C.pages.filter(function (n) { return cutRects(c, n).length; });
  }
  function locDone() {
    if (C.mode === 'pdf') return true;
    return C.pages.every(function (n) { var L = C.loc[n]; return L && !L.busy && (L.err || shownChanges().every(function (c) { return L.asked[passKey(c)]; })); });
  }

  /* A flattened page (or words read by the Transcriber): one AI read finds where each cut passage is printed.
     Only when the words overlay is on; only passages not asked before; kept per PDF and page. */
  function locate() {
    if (!C || C.mode !== 'read' || !C.ov.words) return;
    var list = shownChanges(); if (!list.length) return;
    C.pages.forEach(function (n) {
      var pg = C.pg[n]; if (!pg || !pg.img) return;
      var key = 'cutpos:' + C.src.pdfUrl + '#' + n;
      var L = C.loc[n] || (C.loc[n] = (function () { var k = keepGet(key) || {}; return { busy: false, err: '', map: k.map || {}, asked: k.asked || {} }; })());
      if (L.busy) return;
      var ask = list.filter(function (c) { return !L.asked[passKey(c)]; });
      if (!ask.length) return;
      var proxy = (window.TA_CONFIG && window.TA_CONFIG.anthropicProxy) || '';
      if (!proxy) { L.err = 'the AI is not set up on this page (no TA_CONFIG.anthropicProxy)'; return; }
      L.busy = true; L.err = '';
      var mine = C;
      loadImg(pg.img).then(function (im) {
        var ar = im.naturalHeight / Math.max(1, im.naturalWidth);
        var W = Math.floor(Math.min(Math.sqrt(HC.ai.maxPx / ar), HC.ai.maxEdge, HC.ai.maxEdge / ar)), H = Math.round(W * ar);
        var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        cv.getContext('2d').drawImage(im, 0, 0, W, H);
        var b64 = cv.toDataURL('image/jpeg', 0.85).split(',')[1];
        var lines = ask.map(function (c, i) { var q = passageCtx(c); return (i + 1) + '. …' + q.before + ' [[' + q.words + ']] ' + q.after + '…'; }).join('\n');
        var text = 'This is one page of a printed local magazine, drawn as a picture ' + W + ' x ' + H + ' pixels. ' +
          'Below are numbered passages. In each, the words between [[ and ]] are what to find; the words around them are only there to show which place is meant. ' +
          'For each passage whose [[ ]] words are printed on THIS page, give the box around exactly those words. When they run over several lines, give one box per line. ' +
          'Leave out passages that are not printed on this page.\n\n' + lines + '\n\n' +
          'Answer with ONLY JSON: {"found":[{"i":number,"lines":[{"x":left,"y":top,"w":width,"h":height}]}]} in pixels of this picture. None found: {"found":[]}.';
        return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, ixQuiet: true,   // v1.0.9
          body: JSON.stringify({ model: HC.ai.model, max_tokens: HC.locMaxTokens,
            messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }, { type: 'text', text: text }] }] }) })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j && j.error && (j.error.message || j.error)) || ('HTTP ' + r.status)); return j; }); })
          .then(function (j) {
            var raw = ((j && j.content) || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
            var m = raw.match(/\{[\s\S]*\}/), d = null;
            try { d = m ? JSON.parse(m[0]) : null; } catch (e) { d = null; }
            if (!d || !Array.isArray(d.found)) throw new Error('the answer had no list of places');
            var rd = function (v) { return Math.round(v * 10000) / 10000; };
            d.found.forEach(function (f) {
              var c = ask[(Number(f.i) || 0) - 1]; if (!c || !Array.isArray(f.lines)) return;
              var rs = f.lines.map(function (q) {
                var x = Math.max(0, Number(q.x) || 0), y = Math.max(0, Number(q.y) || 0);
                var w = Math.min(W - x, Number(q.w) || 0), h = Math.min(H - y, Number(q.h) || 0);
                return { x: rd(x / W), y: rd(y / H), w: rd(w / W), h: rd(h / H) };
              }).filter(function (r) { return r.w > 0.005 && r.h > 0.003; });
              if (rs.length) L.map[passKey(c)] = rs;
            });
            ask.forEach(function (c) { L.asked[passKey(c)] = 1; });
            keepSet(key, { map: L.map, asked: L.asked, at: Date.now() });
          });
      }).catch(function (e) { L.err = (e && e.message) || String(e); })
        .then(function () { L.busy = false; if (C === mine) paint(); });
    });
  }

  // The highlights and their window on the page(s) shown. place() maps a page's fractions to what is shown.
  function wordsHtml(shown, place) {
    if (!C.ov.words || !C.cmp) return '';
    var out = '', pop = '';
    shownChanges().forEach(function (c) {
      var first = null;
      shown.forEach(function (n) {
        cutRects(c, n).forEach(function (r0) {
          var r = place({ n: n, b: r0 }), pad = 0.003;
          if (!first) first = r;
          out += '<button type="button" class="ixpc-hl' + (C.sel === c.id ? ' is-sel' : '') + '" data-pc-hl="' + c.id + '" data-pc-ch="' + c.id + '" aria-label="Printed words cut from the article" style="left:' + ((r.x - pad) * 100) + '%;top:' + ((r.y - pad) * 100) + '%;width:' + ((r.w + 2 * pad) * 100) + '%;height:' + ((r.h + 2 * pad) * 100) + '%"></button>';
        });
      });
      if (C.sel === c.id && first) pop = popHtml(c, first);
    });
    return out + pop;
  }
  function articleWordsOf(c) {
    return c.adds.map(function (i) { return C.cmp.at[i] ? C.cmp.at[i].s : ''; }).join(' ');
  }
  function popHtml(c, r) {
    var below = r.y + r.h < 0.7;
    var st = 'left:' + Math.min(r.x * 100, 58) + '%;' + (below ? 'top:' + ((r.y + r.h) * 100 + 0.8) + '%' : 'bottom:' + ((1 - r.y) * 100 + 0.8) + '%');
    var has = articleWordsOf(c);
    return '<div class="ixpc-pop" style="' + st + '" role="dialog" aria-label="A word change">' +
      '<button type="button" class="ixpc-x" data-pc-unsel aria-label="Close">×</button>' +
      '<div class="ixpc-pl">Printed</div><div class="ixpc-pw is-cut">“' + esc(c.words) + '”</div>' +
      '<div class="ixpc-pl">The article has</div><div class="ixpc-pw">' + (has ? '“' + esc(has) + '”' : 'nothing here (the words were left out)') + '</div>' +
      '<button type="button" class="ixpc-use" data-pc-use="' + c.id + '">Use printed words</button>' +
    '</div>';
  }
  // Passages that could not be placed on any page (read mode), under the page.
  function unplacedHtml() {
    if (!C.ov.words || C.mode !== 'read' || !locDone()) return '';
    var miss = shownChanges().filter(function (c) { return !placedPages(c).length; });
    if (!miss.length) return '';
    return '<div class="ixpc-miss"><div class="ixpc-misst">Cut from the article, but not found on the page by the AI read</div>' +
      miss.map(function (c) {
        var has = articleWordsOf(c);
        return '<div class="ixpc-missr"><span class="ixpc-pw is-cut">“' + esc(c.words) + '”</span>' +
          (has ? '<span class="ixpc-note">the article has “' + esc(has) + '”</span>' : '') +
          '<button type="button" class="ixpc-use" data-pc-use="' + c.id + '">Use printed words</button></div>';
      }).join('') + '</div>';
  }

  // v1.0.8 — one line: where the cut words are, said in words.
  function wordsStatus() {
    if (!C.cmp || !C.cmp.pt || !C.cmp.pt.length) return 'The printed words have not been compared yet, so there is nothing to highlight.';
    var list = shownChanges();
    if (!list.length) return 'No printed words were cut from the article on ' + pagesWords() + '.';
    if (C.mode === 'read' && C.pages.some(function (n) { return C.loc[n] && C.loc[n].busy; })) return list.length + ' place' + (list.length === 1 ? '' : 's') + ' where printed words were cut. Finding where they are printed\u2026';
    var shown = spreadOn() || [C.cur], here = 0, other = {}, lost = 0;
    list.forEach(function (c) {
      var pgs = placedPages(c);
      if (!pgs.length) { lost++; return; }
      if (pgs.some(function (n) { return shown.indexOf(n) >= 0; })) here++;
      else pgs.forEach(function (n) { other[n] = 1; });
    });
    var bits = [];
    bits.push(here + ' on ' + (shown.length > 1 ? 'these pages' : 'this page'));
    var ol = Object.keys(other).map(Number).sort(function (a, b) { return a - b; });
    if (ol.length) bits.push((list.length - here - lost) + ' on ' + ol.map(pageLabel).join(' and ') + ' (Next change turns to them)');
    if (lost) bits.push(lost + (C.mode === 'read' && !locDone() ? ' still being placed' : ' the AI read could not place (listed under the page)'));
    return list.length + ' place' + (list.length === 1 ? '' : 's') + ' where printed words were cut: ' + bits.join(', ') + '.';
  }

  function warnHtml() {
    var warn = '';
    if (C.mode === 'pdf' && C.cmp && C.cmp.noWords.length && C.ov.words && C.autoRead && !(C.read && C.read.busy)) {   // v1.0.9
      warn = '<div class="ixpc-banner">' + esc((C.cmp.noWords.length === C.pages.length ? 'The PDF has no usable words' : 'Some pages have no usable words in the PDF') + ' (' + C.cmp.noWords.map(pageLabel).join(', ') + '), so the words are not compared there. ') +
        '<button type="button" class="ixpc-use" data-pc-reread>Re-read from print</button></div>';
    }
    if (C.read && C.read.err) warn += '<div class="ixpc-banner is-bad">' + esc(C.read.err) + '</div>';
    if (C.cmp && C.cmp.unread && C.cmp.unread.length) {   // v1.0.4
      warn += '<div class="ixpc-banner">' + C.cmp.unread.length + ' words of the body are not on ' + esc(pagesWords()) + ', so they were not compared' +
        (C.extending ? '. Adding the next page…' : C.extend >= HC.extendMax ? '. Turn to the page they are on and click “+ compare this page too”.' : '.') + '</div>';
    }
    if (C.mode === 'read' && C.read && C.read.truncated) warn += '<div class="ixpc-banner">The reader ran out of room before the end of the article, so the end is not compared.</div>';
    if (C.mode === 'read' && C.read && C.read.continues && (C.extend || 0) >= HC.extendMax) warn += '<div class="ixpc-banner">The article goes on past ' + esc(pagesWords()) + '. Turn to the page it continues on and click “+ compare this page too”.</div>';
    if (C.ov.words) warn += '<div class="ixpc-banner ixpc-wstat">' + esc(C.read && C.read.busy ? 'Reading the printed words with AI\u2026 (once; kept for next time)' : wordsStatus()) + '</div>';   // v1.0.8: never silent
    if (C.ov.words && C.mode === 'read') {
      var busy = C.pages.some(function (n) { return C.loc[n] && C.loc[n].busy; });
      var errs = C.pages.filter(function (n) { return C.loc[n] && C.loc[n].err; });
      if (busy) warn += '<div class="ixpc-banner">The page is one picture, so AI is finding where the cut words are printed…</div>';
      else if (errs.length) warn += '<div class="ixpc-banner is-bad">AI could not find where the cut words are printed on ' + esc(errs.map(pageLabel).join(', ')) + ' (' + esc(C.loc[errs[0]].err) + '). They are listed under the page.</div>';
    }
    return warn;
  }

  function footHtml() {
    var cm = C.cmp || { changes: [] }, n = shownChanges().length;   // v1.0.7: places in the body where printed words were cut (the headline has its own line)
    var notUsed = allBoxes().filter(function (x) { var t = tagOf(x.k); return !t.hidden && !t.photo; }).length;
    var loading = C.pages.some(function (p) { return !(C.pg[p] && C.pg[p].done); });
    var reading = !!(C.read && C.read.busy), noWords = !cm.pt || !cm.pt.length;   // v1.0.3
    var src = C.mode === 'read' ? 'Words read by the Transcriber' + (C.read && C.read.kept ? ' (kept from an earlier read)' : '') : 'Words from the PDF';
    var aiBusy = C.pages.some(function (p) { return C.pg[p] && C.pg[p].ai === 'busy'; });
    var needsRead = C.mode === 'pdf' && C.pages.some(function (p) { var w = C.pg[p] && C.pg[p].words; return !(w && w.method === 'pdf'); });   // v1.0.9
    var photosAsked = !C.pages.some(aiPending);   // v1.0.9
    var parts = [
      loading ? '<b>Reading the pages…</b>' : reading ? '<b>Reading the print words…</b>'
        : (noWords && needsRead && !C.ov.words) ? '<span>Words: switch on “Words cut from the article” to compare them</span>'   // v1.0.9
        : noWords ? '<b>Printed words not compared</b>'
        : '<b>' + (n === 0 ? 'No printed words cut from the article' : n + ' place' + (n === 1 ? '' : 's') + ' where printed words were cut') + '</b>',
      (!loading && !photosAsked && !photoOn()) ? '<button type="button" class="ixpc-link ixpc-link--strong" data-pc-find>Find the photos</button>'   // v1.0.10
        : (loading || aiBusy || !photosAsked) ? '<span>Finding photos…</span>'
        : !allBoxes().length ? '<b>No photo boxes found on ' + esc(C.pages.map(pageLabel).join(' or ')) + '</b>'
        : C.match.state === 'done' ? '<b>' + (notUsed === 0 ? 'Every print photo is used' : notUsed + ' print photo' + (notUsed === 1 ? '' : 's') + ' not in the article') + '</b>' : '<span>Matching photos…</span>',
      '<span>' + esc((C.pages.length > 1 ? 'Pages read: ' : 'Page read: ') + C.pages.map(function (p) { return printedOf(p) || p; }).join(' and ')) + '</span>',
      '<span>' + esc(src) + '</span>'
    ];
    if (cm.hidden || C.sizeDropped) parts.push('<span title="Captions, other stories and page lines on these pages">' + ((cm.hidden || 0) + (C.sizeDropped || 0)) + ' other printed words left out</span>');
    var h = cm.head, head = '';
    if (h && h.differs && h.print) {   // v1.0.7: the headline's difference lives here
      var max = Number((C.art || {}).headlineMax) || 0, over = max && h.print.length > max;
      head = '<span class="ixpc-headd">Printed headline: <q>' + esc(h.print) + '</q>' +
        (over ? ' <span>(over the ' + max + '-character limit, so it can’t be used)</span>' : ' <button type="button" class="ixpc-use" data-pc-usehead>Use the printed headline</button>') + '</span>';
    }
    var made = C.applied ? '<span class="ixpc-made">' + C.applied + (C.applied === 1 ? ' change' : ' changes') + ' made here · Save on the form writes ' + (C.applied === 1 ? 'it' : 'them') + ' <button type="button" class="ixpc-link" data-pc-cancel>cancel</button></span>' : '';
    return parts.join('<span aria-hidden="true">·</span>') + head + made +
      (shownChanges().length ? '<button type="button" class="ixpc-link ixpc-next" data-pc-nextch>Next change →</button>' : '');
  }

  // v1.0.7 — the next place where printed words were cut: the words overlay goes on, the page turns to it,
  // and its window opens.
  function nextChange() {
    var list = shownChanges(); if (!list.length) return;
    C.nextIdx = (C.nextIdx + 1) % list.length;
    var c = list[C.nextIdx];
    C.ov.words = true; C.sel = c.id; C.menu = null;
    var pn = C.mode === 'pdf' ? (C.cmp.pt[c.cuts[0]] || {}).page : placedPages(c)[0];
    var sp = spreadOn();
    if (pn && pn !== C.cur && !(sp && sp.indexOf(pn) >= 0)) go(pn); else paint();
    setTimeout(function () {
      if (!C) return;
      var el = C.root.querySelector('[data-pc-hl="' + c.id + '"]') || C.root.querySelector('.ixpc-miss');
      if (!el) return;
      try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { el.scrollIntoView(); }
      el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
    }, 80);
  }

  /* ── events ──────────────────────────────────────────────── */
  function onClick(e) {
    var t = e.target; if (!t || !t.closest) return;
    var s = C.pp;
    if (s && s.handleClick(e)) { e.preventDefault(); return; }
    var el;
    if (C.menu && !t.closest('.ixpc-menu') && !t.closest('[data-pc-box]')) { C.menu = null; paint(); }
    if (t.closest('[data-pc-close]')) { close(); return; }
    if (t.closest('[data-pc-prev]')) { go(C.cur - 1); return; }
    if (t.closest('[data-pc-next]')) { go(C.cur + 1); return; }
    if ((el = t.closest('[data-pc-go]'))) { go(Number(el.getAttribute('data-pc-go'))); return; }
    if ((el = t.closest('[data-pc-page]'))) { togglePage(Number(el.getAttribute('data-pc-page'))); return; }
    if (t.closest('[data-pc-reread]')) { reRead(); return; }
    if (t.closest('[data-pc-pdfwords]')) { C.mode = 'pdf'; C.read = null; compute(); paint(); return; }
    if ((el = t.closest('[data-pc-ov]'))) { var ok = el.getAttribute('data-pc-ov'); C.ov[ok] = !C.ov[ok]; if (ok === 'words' && !C.ov.words) C.sel = null; C.menu = null; if (ok === 'words' && C.ov.words) autoRead(); paint(); return; }   // v1.0.7; v1.0.9 the words read starts here
    if ((el = t.closest('[data-pc-hl]'))) { var hid = el.getAttribute('data-pc-hl'); C.sel = C.sel === hid ? null : hid; C.menu = null; paint(); return; }   // v1.0.7
    if (t.closest('[data-pc-unsel]')) { C.sel = null; paint(); return; }   // v1.0.7
    if ((el = t.closest('[data-pc-box]'))) { var k = el.getAttribute('data-pc-box'); C.menu = C.menu === k ? null : k; paint(); return; }
    if ((el = t.closest('[data-pc-tag]'))) { setTag(el.getAttribute('data-pc-tag'), el.getAttribute('data-pc-v')); return; }
    if ((el = t.closest('[data-pc-add]'))) { addFromBox(el.getAttribute('data-pc-add')); return; }
    if (t.closest('[data-pc-find]')) { findPhotos(); return; }   // v1.0.10
    if (t.closest('[data-pc-draw]')) { var sp = pp(); if (sp) { C.addFor = null; sp.startSelect(); } return; }
    if ((el = t.closest('[data-pc-use]'))) { applyChange(el.getAttribute('data-pc-use')); return; }
    if (t.closest('[data-pc-usehead]')) { applyHead(); return; }
    if (t.closest('[data-pc-cancel]')) { cancelAll(); return; }
    if (t.closest('[data-pc-nextch]')) { e.preventDefault(); nextChange(); return; }
  }
  function onChange(e) {   // v1.0.2
    var t = e.target;
    if (t && t.hasAttribute && t.hasAttribute('data-pc-spread')) {
      C.spread = !!t.checked; C.menu = null;
      if (C.pp && C.pp.mode !== 'idle') C.pp.reset();
      var pr = pairOf(C.cur); if (pr) pr.forEach(loadPage);
      paint();
    }
  }
  function onMouseDown(e) { if (C && C.pp && C.pp.mode === 'select') C.pp.handleMouseDown(e); }
  function onKey(e) {
    if (!C || (e.key !== 'Escape' && e.keyCode !== 27)) return;
    if (C.pp && C.pp.gm) return;   // the Generate window closes itself
    if (window.IxPictureCleanup && window.IxPictureCleanup.isOpen && window.IxPictureCleanup.isOpen()) return;   // v1.0.10: so does Clean up; the cut photo stays
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (C.menu) { C.menu = null; paint(); return; }
    if (C.sel) { C.sel = null; paint(); return; }   // v1.0.7: the word window closes first
    if (C.pp && C.pp.mode !== 'idle') { C.pp.reset(); return; }
    close();
  }

  /* ── open and close ─────────────────────────────────────── */
  function open(o) {
    o = o || {};
    var src = o.source || {};
    if (!src.pdfUrl) { toast('This article has no print to compare with.', 'error'); return false; }
    if (!P() || typeof P().render !== 'function') { toast('Compare with print needs the PDF viewer (ix-pdf-pager) on this page.', 'error'); return false; }
    if (typeof o.get !== 'function' || typeof o.set !== 'function') { console.warn(TAG, 'open() needs get and set'); return false; }
    if (C) close();
    css();
    var art = o.get() || {};
    C = {
      o: o, src: src, model: pageModel(src), pg: {}, max: Number(src.issuePages) || 0,
      mode: 'pdf', read: null, tags: {}, match: { sig: '', busy: false, state: 'idle', blocked: false },
      find: !!o.find,   // v1.0.10
      ov: { out: HC.overlays.out || !!o.find, used: HC.overlays.used, words: HC.overlays.words }, sel: null, loc: {},   // v1.0.7: overlays (all off), the open word change, where cut words sit on flattened pages
      menu: null, addFor: null, pp: null, applied: 0, nextIdx: -1, cmp: null, art: art, spread: false, spreadImg: {},
      gut: {}, gutBusy: {}, extend: 0, extending: false, phSig: {},
      base: { name: art.name || '', bodyHtml: art.bodyHtml || '' }
    };
    C.pages = C.model.pages.slice();
    C.cur = Number(o.startPage) || C.pages[0] || 1;
    var root = document.createElement('div');
    root.className = 'ixpc';
    root.setAttribute('data-ixpc', '');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Compare with print');
    root.innerHTML =
      '<div class="ixpc-top" data-pc-top></div>' +
      '<div class="ixpc-ovbar" data-pc-ovbar></div>' +   // v1.0.7
      '<div class="ixpc-grid">' +
        '<div class="ixpc-col ixpc-left" data-pc-left></div>' +
      '</div>' +
      '<div class="ixpc-foot" data-pc-foot></div>' +
      '<div class="ixpc-toast" data-pc-toast role="status" aria-live="polite" hidden></div>';
    document.body.appendChild(root);
    C.root = root;
    C.prevOverflow = document.documentElement.style.overflow;
    document.documentElement.classList.add('ixpc-open');   // v1.0.9: progress cards drop to the bottom
    document.documentElement.style.overflow = 'hidden';
    root.addEventListener('click', onClick);
    root.addEventListener('mousedown', onMouseDown);
    root.addEventListener('change', onChange);
    window.addEventListener('keydown', onKey, true);
    var mine = C;
    P().pages(src.pdfUrl).then(function (k) {
      if (C !== mine) return;
      C.max = k;
      if (src.plain && !C.model.known) { C.pages = []; for (var i = 1; i <= Math.min(k, HC.uploadedPages); i++) C.pages.push(i); }
      C.pages = C.pages.filter(function (n) { return n >= 1 && n <= k; });
      if (!C.pages.length) C.pages = [Math.min(Math.max(1, C.cur), k)];
      if (C.cur > k) C.cur = C.pages[0];
      C.pages.forEach(loadPage);
      loadPage(C.cur);
      C.pages.forEach(function (n) { var fp = pairOf(n); if (fp) fp.forEach(loadPage); });   // v1.0.2: the facing pages, for gutter photos
      paint();
    }).catch(function (e) {
      if (C !== mine) return;
      C.pg[C.cur] = { done: true, err: 'The PDF could not be opened: ' + ((e && e.message) || e) + '.' };
      paint();
    });
    compute();
    paint();
    if (o.grab) {
      var s = pp();
      if (s) Promise.resolve(loadPage(C.cur)).then(function () { if (C === mine && s.mode === 'idle') s.startSelect(); });
    }
    try { root.querySelector('[data-pc-close]').focus(); } catch (e) {}
    console.log(TAG, 'open', { pages: C.pages, cur: C.cur });
    return true;
  }
  function close() {
    if (!C) return;
    var c = C; C = null;
    window.removeEventListener('keydown', onKey, true);
    if (c.pp) { try { c.pp.destroy(); } catch (e) {} }
    if (c.root && c.root.parentNode) c.root.parentNode.removeChild(c.root);
    document.documentElement.style.overflow = c.prevOverflow || '';
    document.documentElement.classList.remove('ixpc-open');
    if (typeof c.o.onClose === 'function') { try { c.o.onClose({ applied: c.applied }); } catch (e) { console.warn(TAG, 'onClose failed', e); } }
  }

  /* ── styles: every rule [data-ixpc], every background !important ── */
  function css() {
    if (document.getElementById('ixpc-css')) return;
    var s = document.createElement('style'); s.id = 'ixpc-css';
    var R = '.ixpc[data-ixpc]';
    var rules = [
      '{position:fixed;inset:0;z-index:20000;display:flex;flex-direction:column;background:#2A2D33;color:#22252B;font-family:var(--ix-font-body,Sen,system-ui,sans-serif);font-size:13px;line-height:1.45;text-align:left}',
      ' *{box-sizing:border-box}',
      ' button{font:inherit;cursor:pointer}',
      ' .ixpc-top{display:flex;align-items:center;gap:12px;flex-wrap:nowrap;padding:10px 24px;background:#FFFFFF;border-bottom:1px solid #D9D2C3}',
      ' .ixpc-ttl{display:flex;flex-direction:column;min-width:120px;max-width:320px;flex:0 1 320px}',
      ' .ixpc-eb{font-size:10px;font-weight:700;color:#5A5E66;letter-spacing:.04em;text-transform:uppercase}',
      ' .ixpc-h{font-family:var(--ix-font-display,Newsreader,Georgia,serif);font-size:21px;line-height:1.2;color:#22252B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      ' .ixpc-nav{display:flex;gap:6px;align-items:center;font-size:13px;color:#22252B;white-space:nowrap}',
      ' .ixpc-two{display:flex;gap:6px;align-items:center;font-size:12px;white-space:nowrap;color:#22252B}',
      ' .ixpc-pages{display:flex;gap:4px;align-items:center;font-size:12px;color:#3A3E46;flex-wrap:wrap}',
      ' .ixpc-chip{border:0;padding:2px 4px;color:#22252B;background:transparent;font-size:12px;border-radius:4px}',
      ' .ixpc-chip.is-on{font-weight:700;text-decoration:underline;text-underline-offset:3px}',
      ' .ixpc-dot{color:#75706A}',
      ' .ixpc-sp{margin-left:auto}',
      ' .ixpc-top .ixpc-btn{flex:none}',
      ' .ixpc-btn{height:34px;padding:0 14px;font-size:12px;font-weight:700;border-radius:6px;border:1px solid #D9D2C3;background:#FFFFFF;color:#22252B}',
      ' .ixpc-btn:hover{border-color:#22252B}',
      ' .ixpc-btn[disabled]{opacity:.5;cursor:default}',
      ' .ixpc-btn--icon{width:34px;padding:0;font-size:16px}',
      ' .ixpc-btn--dark{background:#1A3A3A;border-color:#1A3A3A;color:#FFFFFF}',
      ' .ixpc-btn--light{height:30px}',
      ' .ixpc-link{border:0;padding:0;background:transparent;color:#22252B;font-size:12px;text-decoration:underline;text-underline-offset:2px}',
      ' .ixpc-link--strong{font-weight:700;color:#1F4E66}',
      ' .ixpc-grid{flex:1;display:flex;padding:16px 24px;min-height:0}',
      ' .ixpc-col{display:flex;flex-direction:column;gap:8px;min-height:0;min-width:0}',
      ' .ixpc-left{flex:1;overflow:auto}',
      ' .ixpc-sheet{width:100%;max-width:980px;margin:0 auto;display:flex;flex-direction:column;gap:8px}',
      ' .ixpc-sheet.is-spread{max-width:none}',
      ' .ixpc-ovbar{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:8px 24px;background:#F4EFE5;border-bottom:1px solid #D9D2C3}',
      ' .ixpc-ovl{width:130px;flex:none;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#5A5E66}',
      ' .ixpc-ov{width:228px;flex:none;height:32px;display:flex;align-items:center;gap:8px;padding:0 12px;border:1px solid #D9D2C3;border-radius:6px;background:#FFFFFF;color:#22252B;font-size:12px;font-weight:700;text-align:left;white-space:nowrap;overflow:hidden}',
      ' .ixpc-ov span{overflow:hidden;text-overflow:ellipsis}',
      ' .ixpc-ov i{flex:none;width:16px;height:16px;border-radius:2px;box-sizing:border-box}',
      ' .ixpc-ov--out i{border:2px dashed #C0432B;background:#FFFFFF}',
      ' .ixpc-ov--used i{border:0;background:linear-gradient(90deg,#C4A35A 0 50%,#2E6B8A 50% 100%)}',
      ' .ixpc-ov--words i{border:0;background:#F2B8B1;box-shadow:inset 0 -3px 0 #A8322D}',
      ' .ixpc-ov.is-on{border-color:#22252B;background:#22252B;color:#FFFFFF}',
      ' .ixpc-hl{position:absolute;padding:0;border:0;border-radius:2px;background:rgba(214,64,52,.32);box-shadow:inset 0 -2px 0 #A8322D;cursor:pointer;z-index:2}',
      ' .ixpc-hl:hover,' + R + ' .ixpc-hl.is-sel{background:rgba(214,64,52,.5)}',
      ' .ixpc-pop{position:absolute;z-index:4;width:300px;max-width:42%;padding:12px 14px;border-radius:6px;background:#22252B;color:#FFFFFF;box-shadow:0 8px 24px rgba(0,0,0,.35);line-height:1.4;font-size:12px}',
      ' .ixpc-pl{font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#C9C3B7;margin:0 0 2px}',
      ' .ixpc-pw{margin:0 0 8px;font-family:Georgia,"Times New Roman",serif;font-size:13px}',
      ' .ixpc-pw.is-cut{color:#F2B8B1}',
      ' .ixpc-x{position:absolute;right:6px;top:4px;width:24px;height:24px;border:0;background:transparent;color:#FFFFFF;font-size:16px;line-height:1}',
      ' .ixpc-pop .ixpc-use{margin:0}',
      ' .ixpc-miss{padding:10px 12px;border-radius:6px;background:#FFFFFF;display:flex;flex-direction:column;gap:6px}',
      ' .ixpc-misst{font-size:12px;font-weight:700;color:#22252B}',
      ' .ixpc-missr{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}',
      ' .ixpc-miss .ixpc-pw.is-cut{color:#A8322D;margin:0}',
      ' .ixpc-headd{display:inline-flex;align-items:baseline;gap:4px;max-width:520px;min-width:0;white-space:nowrap;overflow:hidden}',
      ' .ixpc-headd q{overflow:hidden;text-overflow:ellipsis;min-width:0;font-weight:700}',
      ' .ixpc-colh{display:flex;align-items:center;gap:10px;color:#E8E3D8;font-size:12px;font-weight:700;min-height:30px}',
      ' .ixpc-paper{background:#FDFBF6;padding:8px}',
      ' .ixpc-pagewrap{position:relative;line-height:0}',
      ' .ixpc-pageimg{display:block;width:100%;height:auto;user-select:none}',
      ' .ixpc-layer{position:absolute;inset:0;line-height:1.3}',   // v1.0.9
      ' .ixpc-layer.is-passive{pointer-events:none}',
      ' .ixpc-pagewrap.ixpp-page--select img{outline:0 !important}',
      ' .ixpc-box{position:absolute;border:3px solid #C4A35A;line-height:1.3}',
      ' .ixpc-box.is-body{border-color:#2E6B8A}',
      ' .ixpc-box.is-none{border:3px dashed #C0432B}',
      ' .ixpc-box.is-wait,' + R + ' .ixpc-box.is-other{border:2px dashed #75706A}',
      ' .ixpc-box.is-hidden{border:2px dotted #A9A49B;opacity:.7}',
      ' .ixpc-box.is-open{z-index:3}',
      ' .ixpc-tag{position:absolute;left:6px;top:6px;display:inline-flex;align-items:center;gap:6px;border:0;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:#C4A35A;color:#22252B;white-space:nowrap}',
      ' .is-body>.ixpc-tag{background:#E4EEF4;color:#1F4E66}',
      ' .is-none>.ixpc-tag{background:#FDECE8;color:#A8322D}',
      ' .is-wait>.ixpc-tag,' + R + ' .is-other>.ixpc-tag,' + R + ' .is-hidden>.ixpc-tag{background:#F1EEE8;color:#3A3E46}',
      ' .ixpc-chev{width:6px;height:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px)}',
      ' .ixpc-addbtn{position:absolute;left:6px;bottom:6px;border:1px solid #22252B;font-size:11px;font-weight:700;padding:3px 9px;border-radius:6px;background:#FFFFFF;color:#22252B}',
      ' .ixpc-menu{position:absolute;left:6px;top:32px;min-width:220px;padding:4px;border-radius:6px;background:#22252B;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;flex-direction:column}',
      ' .ixpc-mi{display:flex;gap:8px;align-items:center;border:0;text-align:left;padding:7px 10px;border-radius:4px;background:transparent;color:#FFFFFF;font-size:12px}',
      ' .ixpc-mi:hover,' + R + ' .ixpc-mi:focus{background:#3A3E46}',
      ' .ixpc-mi i{width:12px;font-style:normal;color:#C4A35A}',
      ' .ixpc-mi.is-on{font-weight:700}',
      ' .ixpc-pnote{font-weight:400;color:#C9C3B7;font-size:12px}',
      ' .ixpc-under{display:flex;flex-direction:column;gap:8px;align-items:flex-start;color:#E8E3D8}',
      ' .ixpc-under .ixpp-panel{background:#FFFFFF;color:#22252B;width:100%}',
      ' .ixpc-note{font-size:12px;color:#75706A}',
      ' .ixpc-under .ixpc-note{color:#C9C3B7}',
      ' .ixpc-msg{padding:24px;font-size:13px;color:#3A3E46;line-height:1.5}',
      ' .ixpc-msg.is-bad{color:#A8322D}',
      ' .ixpc-dots i{display:inline-block;width:6px;height:6px;margin-right:3px;border-radius:50%;background:#C4A35A;animation:ixpcDot 1s infinite}',
      ' .ixpc-dots i:nth-child(2){animation-delay:.15s}',
      ' .ixpc-dots i:nth-child(3){animation-delay:.3s}',
      ' .ixpc-cut{text-decoration:line-through;text-decoration-color:#A8322D;color:#A8322D;background:#FBE6E4}',
      ' .is-flash{outline:3px solid #C4A35A;outline-offset:2px}',
      ' .ixpc-use{margin-left:4px;border:1px solid #22252B;border-radius:999px;padding:0 8px;font-family:var(--ix-font-body,Sen,sans-serif);font-size:11px;line-height:18px;font-weight:700;vertical-align:1px;background:#FFFFFF;color:#22252B}',
      ' .ixpc-use:hover{background:#22252B;color:#FFFFFF}',
      ' .ixpc-banner{margin:0 0 12px;padding:8px 12px;border-radius:6px;font-size:12px;background:#F4EFE5;color:#22252B}',
      ' .ixpc-banner.is-bad{background:#FDECE8;color:#A8322D}',
      ' .ixpc-foot{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:10px 24px;min-height:52px;background:#C4A35A;color:#22252B;font-size:13px}',
      ' .ixpc-made{padding:2px 10px;border-radius:999px;background:#FFFFFF;font-size:12px}',
      ' .ixpc-next{margin-left:auto;font-size:13px;font-weight:700}',
      ' .ixpc-toast{position:fixed;left:50%;bottom:72px;transform:translateX(-50%);max-width:640px;padding:10px 16px;border-radius:6px;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.35);background:#22252B;color:#FFFFFF;z-index:2}',
      ' .ixpc-toast.is-success{background:#0F5C3F}',
      ' .ixpc-toast.is-error{background:#A8322D}',
      ' .ixpc-toast[hidden]{display:none}'
    ];
    var txt = rules.map(function (r) { return R + r; }).join('\n') + '\nhtml.ixpc-open .ixp-rail{top:auto !important;bottom:72px !important}' + '\n@keyframes ixpcDot{0%,80%,100%{opacity:.25}40%{opacity:1}}';
    s.textContent = txt.replace(/(background(?:-color)?:[^;}]+)(?=[;}])/g, '$1 !important');
    document.head.appendChild(s);
  }

  window.IxPrintCompare = {
    version: VERSION, file: FILE,
    open: open, close: close,
    isOpen: function () { return !!C; },
    refresh: function () { if (C) { compute(); runMatch(); paint(); } },
    // for tests: the word compare on its own
    _diff: diff, _changesOf: changesOf, _norm: normW
  };
  console.log(TAG, 'loaded');
})();
