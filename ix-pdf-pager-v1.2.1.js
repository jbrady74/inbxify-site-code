/* ix-pdf-pager-v1.2.1.js
   ════════════════════════════════════════════════════════════════
   INBXIFY ix series — PDF PAGE VIEWER (shared)

   Load in the page BODY custom code AFTER ix-lightbox-v1.1.0.js and
   BEFORE any module that calls it. No CSS: the modal is ix-lightbox's
   paged mode, which already owns the overlay, ‹ › and arrow keys,
   Home / End, Fit width / Fit page, the spinner, Try again, and ESC.
   This file adds only the PDF half: loading pdf.js, opening a stored
   PDF once, and rendering its pages to images on demand.

   ── v1.2.1 · A5b Test 1 (2 Dec 2026) ──
   A page is "one picture" (flat) only when a picture covers 80% of it AND
   the page has no text of its own: a scan. v1.2.0 also called a magazine
   opener with a full-bleed photo flat and dropped every box on it (Jeff,
   Bhatia Family, p.8). A full-bleed photo is now a box like any other.

   ── v1.2.0 · ASF Rethink A5b · Compare with print (2 Dec 2026) ──
   Two readers for the Article form's Compare with print screen. Nothing
   that exists changes.
     IxPdfPager.images(urlOrKey, page) → Promise<{
         boxes: [{ id:'p1', x, y, w, h }],   fractions of the page, top-left
         flat: bool }>                     the page is one picture (a scan or
                                           a flattened export): its photos
                                           cannot be found this way
       Where each picture is placed on the page, from the PDF's own drawing
       instructions: no AI, exact. A picture larger than its frame is cut to
       the frame (the clip around it). Small pictures (icons, rules, logos
       under HC-PDF-1's size) are left out; overlapping pieces of one photo
       are joined.
     IxPdfPager.words(urlOrKey, page) → Promise<{
         method: 'pdf' | 'none', reason, aspect, words: [{ str, x, y, w, h }] }>
       The page's words in the order the PDF holds them (for a magazine
       export that is story by story, column by column), not sorted by
       line as text() sorts them. h is the type size as a fraction of the
       page height, so body text can be told from headlines and captions.
       aspect is the page's height over its width (to compare x gaps with h).
       Same 'unreadable' rule as text().
   HARDCODING: HC-PDF-1 the photo size floor (6% of the page each way,
   1% of its area) and the flat-page test (one picture over 80% of it,
   and no text on the page; v1.2.1).

   ── v1.1.0 · SS-Fork B · Creative S3 (6 Nov 2026) ──
   Adds the PDF's text layer, so a reader can take the real words of a
   print ad exactly instead of reading them from a picture. Ad Maker (S5)
   is the first caller; anything that reads print can use it.
     IxPdfPager.load(fileOrBuffer) → Promise<key>
         opens a PDF that is not stored anywhere yet (a dropped File,
         Blob or ArrayBuffer). The key works everywhere a stored URL does:
         render(key, n, w), text(key, n, box), pages(key).
     IxPdfPager.pages(urlOrKey) → Promise<number>   page count
     IxPdfPager.text(urlOrKey, page, box) → Promise<{
         method: 'pdf' | 'none',      'pdf' when usable words were found
         reason: '' | 'no-text' | 'none-in-box' | 'unreadable',
         pageHasText: bool,
         runs: [{ id:'r1', str, x, y, w, h }] }>
       box is { x, y, w, h } as fractions of the page (omit for the whole
       page). Run positions come back as fractions OF THE BOX, so they line
       up with an image cropped to the same box. A run is kept when its
       centre is inside the box. Runs are in reading order (top to bottom,
       then left to right). 'unreadable' means the PDF holds text whose
       font has no character map (it comes out as junk), so the caller
       must read the picture instead and say so. Nothing falls back
       silently: the caller is told which it got.
   Rendering, the modal and the stored-PDF path are unchanged.

   ── v1.0.0 · STEP B-3 (29 Sept) ──
   Extracted from ta-print-review's page viewer so any surface can show
   a stored print PDF where its record lives, in-page, instead of a new
   tab. First consumer: the Print Issue · Allocator (v0.7.1), where any
   row opens its page. The Intake Review keeps its own viewer for now
   (it drives the cards and the thumbnail rail); it can move onto this
   module when it next changes.

   Carried from ta-print-review v1.3.5 / v1.3.6 (the P.1 blank-page
   lessons): renders of the same page are SERIALIZED, because pdf.js
   shares one page object and a cleanup() landing mid-render returns a
   white page as a "success"; a failed or empty render is never cached.

   API
     IxPdfPager.open({
       url:   'https://…/issue.pdf',   // required: the stored PDF
       page:  8,                       // 1-based page to open on (default 1)
       title: 'September 2026 - T',    // optional: caption prefix
       pages: 16,                      // optional: page count if known. Given,
                                       // the viewer opens AT ONCE and its
                                       // spinner shows while the PDF loads
                                       // (visible progress, standing rule)
       folio: { 8: 6 }                 // optional: pdf page → printed page
     }) → Promise<boolean>
     IxPdfPager.render(url, page, widthPx) → Promise<data: URL>
         one page as a JPEG, for thumbnails or crops (PA-0)
     IxPdfPager.close()

   HARDCODED (logged, shared): HC-TPI-PDFJS — pdf.js 3.11.174 from
   cdnjs, the same pin ta-print-issues and ta-print-review use;
   TA_CONFIG.pdfjsUrl overrides all three. No tenant value lives here.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxPdfPager) return;

  var VERSION = '1.2.1';
  var TAG = '[ix-pdf-pager v' + VERSION + ']';
  var PDFJS_DEFAULT = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var VIEW_W = 1400;          /* matches the parser's read and the review's zoom */
  var JPEG_Q = 0.85;
  var DOC_MAX = 2;            /* stored PDFs kept open at once */
  var PAGE_CACHE_MAX = 16;    /* rendered pages kept per document */

  function cfg() { return window.TA_CONFIG || {}; }

  // ── pdf.js, loaded once ────────────────────────────────────
  var libP = null;
  function loadLib() {
    if (window.pdfjsLib && window.pdfjsLib.getDocument) return Promise.resolve(window.pdfjsLib);
    if (libP) return libP;
    var src = cfg().pdfjsUrl || PDFJS_DEFAULT;
    libP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () {
        var L = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
        if (!L || !L.getDocument) { libP = null; rej(new Error('pdf.js loaded but exposed nothing')); return; }
        if (L.GlobalWorkerOptions) L.GlobalWorkerOptions.workerSrc = src.replace(/pdf\.min\.js$/, 'pdf.worker.min.js');
        window.pdfjsLib = L;
        res(L);
      };
      s.onerror = function () { libP = null; rej(new Error('pdf.js failed to load from ' + src)); };
      document.head.appendChild(s);
    });
    return libP;
  }

  // ── Documents, one per stored PDF ──────────────────────────
  var docs = {};      /* url → { p: Promise<doc>, pages: {n: Promise<dataUrl>}, order: [], q: {} } */
  var docOrder = [];

  var localN = 0;
  function entry(url) {
    if (docs[url]) return docs[url];
    if (/^local:/.test(url)) throw new Error('this dropped PDF is no longer open; drop it again');   // v1.1.0
    var e = { pages: {}, order: [], q: {} };
    e.p = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error('the stored PDF returned HTTP ' + r.status);
        return r.arrayBuffer();
      })
      .then(function (buf) { return loadLib().then(function (L) { return L.getDocument({ data: buf }).promise; }); });
    keep(url, e);
    return e;
  }
  function keep(url, e) {
    e.p.catch(function () { if (docs[url] === e) { delete docs[url]; docOrder = docOrder.filter(function (u) { return u !== url; }); } });
    docs[url] = e;
    docOrder.push(url);
    while (docOrder.length > DOC_MAX) {
      var old = docOrder.shift();
      var oe = docs[old]; delete docs[old];
      if (oe) oe.p.then(function (d) { try { d.destroy(); } catch (x) {} }, function () {});
    }
    return e;
  }

  function renderNow(e, n, w) {
    return e.p.then(function (doc) {
      if (n < 1 || n > doc.numPages) throw new Error('page ' + n + ' is outside this PDF (1\u2013' + doc.numPages + ')');
      return doc.getPage(n).then(function (page) {
        var v1 = page.getViewport({ scale: 1 });
        var vp = page.getViewport({ scale: w / v1.width });
        var cv = document.createElement('canvas');
        cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
        var ctx = cv.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
        return page.render({ canvasContext: ctx, viewport: vp }).promise.then(function () {
          var out = cv.toDataURL('image/jpeg', JPEG_Q);
          try { page.cleanup(); } catch (x) {}
          cv.width = 0; cv.height = 0;
          if (!out || out.length < 1000) throw new Error('the page rendered empty');
          return out;
        });
      });
    });
  }

  /* One render per page at a time (the ta-print-review v1.3.6 rule). */
  function renderQueued(e, n, w) {
    var key = n + '@' + w;
    var run = function () { return renderNow(e, n, w); };
    var prev = e.q[n] || Promise.resolve();
    var p = prev.then(run, run);
    e.q[n] = p.catch(function () {});
    return p;
  }

  function render(url, n, w) {
    if (!url) return Promise.reject(new Error('no stored PDF for this issue'));
    var e;
    try { e = entry(url); } catch (x) { return Promise.reject(x); }   // v1.1.0
    w = w || VIEW_W;
    var key = n + '@' + w;
    if (e.pages[key]) return e.pages[key];
    var p = renderQueued(e, n, w);
    p.catch(function () { delete e.pages[key]; });   /* never cache a failure */
    e.pages[key] = p; e.order.push(key);
    while (e.order.length > PAGE_CACHE_MAX) delete e.pages[e.order.shift()];
    return p;
  }

  // ── The modal, through ix-lightbox's paged mode ────────────
  function open(o) {
    o = o || {};
    var LB = window.InbxLightbox;
    if (!(LB && LB.openPages)) {
      console.warn(TAG, 'ix-lightbox v1.1.0+ is not on the page; opening the PDF in a new tab instead.');
      if (o.url) window.open(o.url + '#page=' + (o.page || 1), '_blank', 'noopener');
      return Promise.resolve(false);
    }
    if (!o.url) return Promise.resolve(false);
    var e = entry(o.url);
    var caption = function (count) {
      return function (n) {
        var f = o.folio && o.folio[n];
        return (o.title ? o.title + ' \u00b7 ' : '') + 'PDF page ' + n + ' of ' + count +
               (f != null && String(f) !== String(n) ? ' \u00b7 printed page ' + f : '');
      };
    };
    /* Page count known: open now, let the spinner cover the download. */
    if (Number(o.pages) > 0) {
      var cnt = Number(o.pages);
      LB.openPages({
        count: cnt,
        start: Math.max(1, Math.min(cnt, Number(o.page) || 1)),
        getSrc: function (n) { return render(o.url, n, VIEW_W); },
        caption: caption(cnt)
      });
      return e.p.then(function () { return true; }, function () { return false; });
    }
    return e.p.then(function (doc) {
      var count = doc.numPages;
      var start = Math.max(1, Math.min(count, Number(o.page) || 1));
      LB.openPages({
        count: count,
        start: start,
        getSrc: function (n) { return render(o.url, n, VIEW_W); },
        caption: caption(count)
      });
      return true;
    }, function (err) {
      /* The lightbox shows a failed page with its reason; a failed
         document gets the same honesty through a one-page viewer. */
      LB.openPages({
        count: 1, start: 1,
        getSrc: function () { return Promise.reject(err); },
        caption: function () { return (o.title ? o.title + ' \u00b7 ' : '') + 'the stored PDF could not be opened'; }
      });
      console.error(TAG, 'could not open ' + o.url + ': ' + (err && err.message || err));
      return false;
    });
  }

  // ── v1.1.0: dropped PDFs and the text layer ─────────────────
  function load(src) {
    if (!src) return Promise.reject(new Error('no PDF given'));
    var bufP = (src instanceof ArrayBuffer) ? Promise.resolve(src)
             : (src.arrayBuffer ? src.arrayBuffer() : Promise.reject(new Error('give a File, Blob or ArrayBuffer')));
    var key = 'local:' + (++localN);
    var e = { pages: {}, order: [], q: {} };
    e.p = bufP.then(function (buf) { return loadLib().then(function (L) { return L.getDocument({ data: buf }).promise; }); });
    keep(key, e);
    return e.p.then(function () { return key; });
  }

  function pages(url) {
    try { return entry(url).p.then(function (doc) { return doc.numPages; }); }
    catch (x) { return Promise.reject(x); }
  }

  /* Junk text: a font with no character map gives private-use or control
     characters. Over a third of letters like that and the words are not
     usable. */
  function looksUnreadable(all) {
    var t = all.replace(/\s+/g, '');
    if (t.length < 4) return false;
    var bad = (t.match(/[\uE000-\uF8FF\uFFFD\u0000-\u001F]/g) || []).length;
    return bad / t.length > 0.33;
  }

  function text(url, n, box) {
    var e;
    try { e = entry(url); } catch (x) { return Promise.reject(x); }
    var B = box && box.w > 0 && box.h > 0 ? box : { x: 0, y: 0, w: 1, h: 1 };
    return e.p.then(function (doc) {
      if (n < 1 || n > doc.numPages) throw new Error('page ' + n + ' is outside this PDF (1\u2013' + doc.numPages + ')');
      return doc.getPage(n).then(function (page) {
        var vp = page.getViewport({ scale: 1 });
        return page.getTextContent().then(function (tc) {
          var L = window.pdfjsLib, raw = [];
          (tc.items || []).forEach(function (it) {
            if (!it || typeof it.str !== 'string' || !it.str.trim()) return;
            var tx = L.Util.transform(vp.transform, it.transform);
            var fh = Math.hypot(tx[2], tx[3]) || Math.abs(it.height || 0);
            var w = (it.width || 0) * vp.scale;
            var x = tx[4], top = tx[5] - fh;
            raw.push({ str: it.str.replace(/\s+/g, ' ').trim(), x: x / vp.width, y: top / vp.height, w: w / vp.width, h: fh / vp.height });
          });
          try { page.cleanup(); } catch (x) {}
          var out = { method: 'none', reason: '', pageHasText: raw.length > 0, runs: [] };
          if (!raw.length) { out.reason = 'no-text'; return out; }
          var inBox = raw.filter(function (r) {
            var cx = r.x + r.w / 2, cy = r.y + r.h / 2;
            return cx >= B.x && cx <= B.x + B.w && cy >= B.y && cy <= B.y + B.h;
          });
          if (!inBox.length) { out.reason = 'none-in-box'; return out; }
          if (looksUnreadable(inBox.map(function (r) { return r.str; }).join(''))) { out.reason = 'unreadable'; return out; }
          // Reading order: lines by top (within half a line height), then left to right.
          inBox.sort(function (a, b) {
            var tol = Math.min(a.h, b.h) / 2;
            return Math.abs(a.y - b.y) > tol ? a.y - b.y : a.x - b.x;
          });
          out.method = 'pdf';
          out.runs = inBox.map(function (r, i) {
            var rd = function (v) { return Math.round(v * 10000) / 10000; };
            return { id: 'r' + (i + 1), str: r.str,
                     x: rd((r.x - B.x) / B.w), y: rd((r.y - B.y) / B.h), w: rd(r.w / B.w), h: rd(r.h / B.h) };
          });
          return out;
        });
      });
    });
  }

  /* ── v1.2.0: where the pictures are, and the words in stream order ── */
  var PHOTO = { minW: 0.06, minH: 0.06, minArea: 0.01, flat: 0.8 };   // HC-PDF-1
  function mul(a, b) {   // pdf.js matrix order: [a b c d e f]
    return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
            a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
            a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  }
  function apply(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  function rectOf(m, x0, y0, x1, y1) {
    var ps = [apply(m, x0, y0), apply(m, x1, y0), apply(m, x0, y1), apply(m, x1, y1)];
    var xs = ps.map(function (p) { return p[0]; }), ys = ps.map(function (p) { return p[1]; });
    return { l: Math.min.apply(null, xs), t: Math.min.apply(null, ys), r: Math.max.apply(null, xs), b: Math.max.apply(null, ys) };
  }
  function cut(a, b) {
    if (!b) return a;
    var r = { l: Math.max(a.l, b.l), t: Math.max(a.t, b.t), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) };
    return (r.r > r.l && r.b > r.t) ? r : null;
  }
  function images(url, n) {
    var e;
    try { e = entry(url); } catch (x) { return Promise.reject(x); }
    return e.p.then(function (doc) {
      if (n < 1 || n > doc.numPages) throw new Error('page ' + n + ' is outside this PDF (1–' + doc.numPages + ')');
      return doc.getPage(n).then(function (page) {
        var L = window.pdfjsLib, O = L.OPS;
        var v3 = (parseInt(String(L.version || '3'), 10) || 3) < 4;
        var vp = page.getViewport({ scale: 1 });
        return Promise.all([page.getOperatorList(), page.getTextContent().catch(function () { return { items: [] }; })]).then(function (both) {
          var ol = both[0];
          var hasText = (both[1].items || []).some(function (it) { return it && typeof it.str === 'string' && it.str.trim(); });
          var ctm = vp.transform.slice(), clip = null, stack = [], pathBox = null, clipNext = false, found = [];
          var fn = ol.fnArray, ar = ol.argsArray;
          for (var i = 0; i < fn.length; i++) {
            var f = fn[i], a = ar[i];
            if (f === O.save) stack.push({ ctm: ctm, clip: clip });
            else if (f === O.restore) { var st = stack.pop(); if (st) { ctm = st.ctm; clip = st.clip; } }
            else if (f === O.transform) ctm = mul(ctm, a);
            else if (f === O.paintFormXObjectBegin) {
              stack.push({ ctm: ctm, clip: clip });
              if (a && a[0] && a[0].length === 6) ctm = mul(ctm, a[0]);
              if (a && a[1] && a[1].length === 4) clip = cut(rectOf(ctm, a[1][0], a[1][1], a[1][2], a[1][3]), clip);
            }
            else if (f === O.paintFormXObjectEnd) { var sf = stack.pop(); if (sf) { ctm = sf.ctm; clip = sf.clip; } }
            else if (f === O.constructPath) {
              // the path's bounds: pdf.js 3.x keeps [minX, maxX, minY, maxY]; 4.x and later [minX, minY, maxX, maxY]
              var mm = a && a[a.length - 1];
              var ok = mm && mm.length === 4 && isFinite(mm[0]) && isFinite(mm[1]) && isFinite(mm[2]) && isFinite(mm[3]);
              pathBox = !ok ? null : (v3 ? rectOf(ctm, mm[0], mm[2], mm[1], mm[3]) : rectOf(ctm, mm[0], mm[1], mm[2], mm[3]));
            }
            else if (f === O.clip || f === O.eoClip) clipNext = true;
            else if (f === O.endPath || f === O.fill || f === O.eoFill || f === O.stroke || f === O.fillStroke || f === O.eoFillStroke || f === O.closeStroke || f === O.closeFillStroke || f === O.closeEOFillStroke) {
              if (clipNext && pathBox) clip = cut(pathBox, clip) || { l: 0, t: 0, r: 0, b: 0 };
              clipNext = false; pathBox = null;
            }
            else if (f === O.paintImageXObject || f === O.paintInlineImageXObject || f === O.paintImageXObjectRepeat || f === O.paintJpegXObject) {
              var r = cut(rectOf(ctm, 0, 0, 1, 1), clip);
              r = r && cut(r, { l: 0, t: 0, r: vp.width, b: vp.height });
              if (r) found.push({ x: r.l / vp.width, y: r.t / vp.height, w: (r.r - r.l) / vp.width, h: (r.b - r.t) / vp.height });
            }
          }
          try { page.cleanup(); } catch (x) {}
          var flat = !hasText && found.some(function (b) { return b.w * b.h >= PHOTO.flat; });   // v1.2.1: a scan, not a full-bleed photo
          var keep = flat ? [] : found.filter(function (b) { return b.w >= PHOTO.minW && b.h >= PHOTO.minH && b.w * b.h >= PHOTO.minArea; });
          // pieces of one photo (tiles, or a duotone drawn twice) overlap: join them
          var joined = true;
          while (joined) {
            joined = false;
            for (var p = 0; p < keep.length && !joined; p++) for (var q = p + 1; q < keep.length && !joined; q++) {
              var A = keep[p], Bx = keep[q];
              var ix = Math.min(A.x + A.w, Bx.x + Bx.w) - Math.max(A.x, Bx.x), iy = Math.min(A.y + A.h, Bx.y + Bx.h) - Math.max(A.y, Bx.y);
              if (ix > 0.002 && iy > 0.002 && ix * iy > 0.5 * Math.min(A.w * A.h, Bx.w * Bx.h)) {
                var x0 = Math.min(A.x, Bx.x), y0 = Math.min(A.y, Bx.y);
                keep[p] = { x: x0, y: y0, w: Math.max(A.x + A.w, Bx.x + Bx.w) - x0, h: Math.max(A.y + A.h, Bx.y + Bx.h) - y0 };
                keep.splice(q, 1); joined = true;
              }
            }
          }
          keep.sort(function (a, b) { return Math.abs(a.y - b.y) > 0.02 ? a.y - b.y : a.x - b.x; });
          var rd = function (v) { return Math.round(v * 10000) / 10000; };
          return { flat: flat, boxes: keep.map(function (b, i) { return { id: 'p' + (i + 1), x: rd(b.x), y: rd(b.y), w: rd(b.w), h: rd(b.h) }; }) };
        });
      });
    });
  }
  function words(url, n) {
    var e;
    try { e = entry(url); } catch (x) { return Promise.reject(x); }
    return e.p.then(function (doc) {
      if (n < 1 || n > doc.numPages) throw new Error('page ' + n + ' is outside this PDF (1–' + doc.numPages + ')');
      return doc.getPage(n).then(function (page) {
        var vp = page.getViewport({ scale: 1 });
        return page.getTextContent().then(function (tc) {
          var L = window.pdfjsLib, out = [];
          (tc.items || []).forEach(function (it) {
            if (!it || typeof it.str !== 'string' || !it.str.trim()) return;
            var tx = L.Util.transform(vp.transform, it.transform);
            var fh = Math.hypot(tx[2], tx[3]) || Math.abs(it.height || 0);
            out.push({ str: it.str.replace(/\s+/g, ' ').trim(), x: tx[4] / vp.width, y: (tx[5] - fh) / vp.height, w: (it.width || 0) / vp.width, h: fh / vp.height });
          });
          try { page.cleanup(); } catch (x) {}
          var asp = vp.height / vp.width;
          if (!out.length) return { method: 'none', reason: 'no-text', words: [], aspect: asp };
          if (looksUnreadable(out.map(function (r) { return r.str; }).join(''))) return { method: 'none', reason: 'unreadable', words: [], aspect: asp };
          return { method: 'pdf', reason: '', words: out, aspect: asp };
        });
      });
    });
  }

  function close() {
    if (window.InbxLightbox && window.InbxLightbox.close) window.InbxLightbox.close();
  }

  window.IxPdfPager = { version: VERSION, open: open, render: render, close: close, load: load, pages: pages, text: text, images: images, words: words };
})();
