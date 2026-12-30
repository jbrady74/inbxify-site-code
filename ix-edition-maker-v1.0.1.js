/* ix-edition-maker-v1.0.1.js
   v1.0.1 (30 Dec 2026, Allocator Check Ads S1) no progress card per page picture on TA Studio: the row says how far it is.
   v1.0.0 (29 Dec 2026, Past Flipbooks S1) MAKES A PRINT EDITION'S PAGE PICTURES, IN THE STAFF MEMBER'S BROWSER.
     A reader's phone must not load a whole PDF, and no Worker can draw a PDF page, so the staff browser draws each page
     once (1,300 px wide, and a small one 150 px wide) and hands the pictures to ix-content, which keeps them.
     The set goes live only when every page is there; a stopped run changes nothing a reader sees, and can be run again.
     Used by Quill (Onboarding, Past issues) and by T-A when an Intake Review finishes.
       IxEditionMaker.make({ id, pages?, api, token, say, pdf? })  -> { edition }
         id = the print edition; token = () => the Memberstack login (or a promise); say(text, done, total) as it goes;
         pdf = the PDF as an ArrayBuffer when the page has it already, else it is read from ix-content.
       IxEditionMaker.post(api, token, path, body) -> the JSON answer, or an Error in ix-content's own words.
   HARDCODING (provisional): HC-P-PF1-10 the picture sizes and quality; HC-P-PF1-11 pdf.js 3.11.174 on cdnjs (as Quill and ix-pdf-pager). */
(function () {
  'use strict';
  if (window.IxEditionMaker) return;
  var BIG = 1300, SMALL = 150, Q = 0.74, AT_ONCE = 3, TRIES = 3;                                  // HC-P-PF1-10
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174';                          // HC-P-PF1-11
  function lib() {
    if (window.pdfjsLib) { if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + '/pdf.worker.min.js'; return Promise.resolve(window.pdfjsLib); }
    return new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = PDFJS + '/pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + '/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { s.remove(); bad(new Error('The PDF reader did not load. Check the connection and try again.')); };
      document.head.appendChild(s);
    });
  }
  function login(token) { return Promise.resolve(token()).then(function (t) { if (!t) throw new Error('You are not signed in. Sign in and try again.'); return { Authorization: 'Bearer ' + t }; }); }
  function answer(r) {
    return r.json().catch(function () { return null; }).then(function (j) {
      if (r.ok && j && j.ok !== false) return j;
      var e = new Error((j && j.error) || 'ix-content answered HTTP ' + r.status + '.'); e.status = r.status; throw e;
    });
  }
  function post(api, token, path, body) {
    return login(token).then(function (h) { h['Content-Type'] = 'application/json'; return fetch(api + path, { method: 'POST', ixQuiet: true, credentials: 'omit', headers: h, body: JSON.stringify(body) }); }).then(answer);
  }
  function blobOf(canvas) {   // WebP where the browser can write it (Safari cannot), else JPEG
    return new Promise(function (ok, bad) {
      canvas.toBlob(function (b) {
        if (b && b.type === 'image/webp') { ok(b); return; }
        canvas.toBlob(function (j) { j ? ok(j) : bad(new Error('A page could not be drawn.')); }, 'image/jpeg', 0.8);
      }, 'image/webp', Q);
    });
  }
  function put(o, rev, kind, n, blob, left) {
    return login(o.token).then(function (h) {
      h['Content-Type'] = blob.type;
      return fetch(o.api + '/editions/' + o.id + '/pic?rev=' + rev + '&k=' + kind + '&n=' + n, { method: 'POST', ixQuiet: true, credentials: 'omit', headers: h, body: blob });
    }).then(answer).catch(function (e) {
      if (left <= 1 || (e.status && e.status < 500 && e.status !== 429)) throw e;
      return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return put(o, rev, kind, n, blob, left - 1); });
    });
  }
  // Every page is drawn to the first page's shape, so no page is stretched; a page of another shape sits centred on white.
  function drawPage(doc, n, shape) {
    return doc.getPage(n).then(function (p) {
      var v0 = p.getViewport({ scale: 1 }), H = Math.round(BIG / shape), k = Math.min(BIG / v0.width, H / v0.height);
      if (Math.abs(v0.width / v0.height - shape) / shape < 0.02) k = Math.max(BIG / v0.width, H / v0.height);   // the same shape, but for a hair: fill it
      var v = p.getViewport({ scale: k, offsetX: (BIG - v0.width * k) / 2, offsetY: (H - v0.height * k) / 2 });
      var c = document.createElement('canvas'); c.width = BIG; c.height = H;
      var g = c.getContext('2d', { alpha: false }); g.fillStyle = '#fff'; g.fillRect(0, 0, BIG, H);
      return p.render({ canvasContext: g, viewport: v }).promise.then(function () {
        var s = document.createElement('canvas'); s.width = SMALL; s.height = Math.round(SMALL / shape);
        var sg = s.getContext('2d', { alpha: false }); sg.imageSmoothingQuality = 'high'; sg.drawImage(c, 0, 0, s.width, s.height);
        return Promise.all([blobOf(c), blobOf(s)]);
      }).then(function (b) { c.width = c.height = 0; p.cleanup(); return b; });
    });
  }
  function make(o) {
    var say = o.say || function () {}, rev = Date.now().toString(36), doc = null;
    say('Reading the PDF');
    var bytes = o.pdf ? Promise.resolve(o.pdf) : login(o.token).then(function (h) { return fetch(o.api + '/editions/' + o.id + '/pdf', { ixQuiet: true, credentials: 'omit', headers: h, cache: 'no-store' }); })
      .then(function (r) { return r.ok ? r.arrayBuffer() : answer(r); });
    return Promise.all([lib(), bytes]).then(function (x) { return x[0].getDocument({ data: new Uint8Array(x[1]) }).promise; }).then(function (d) {
      doc = d; return d.getPage(1);
    }).then(function (p1) {
      var v = p1.getViewport({ scale: 1 }), shape = v.width / v.height, total = doc.numPages, next = 1, done = 0;
      say('Making the pages', 0, total);
      function worker() {
        if (next > total) return Promise.resolve();
        var n = next++;
        return drawPage(doc, n, shape).then(function (b) { return Promise.all([put(o, rev, 'p', n, b[0], TRIES), put(o, rev, 't', n, b[1], TRIES)]); })
          .then(function () { say('Making the pages', ++done, total); return worker(); });
      }
      return Promise.all(Array.apply(null, Array(Math.min(AT_ONCE, total))).map(worker)).then(function () {
        return post(o.api, o.token, '/editions/' + o.id + '/pics', { rev: rev, pages: total, aspect: Math.round(shape * 10000) / 10000 });
      });
    }).then(function (j) { if (doc) doc.destroy(); return j; }, function (e) { if (doc) doc.destroy(); throw e; });
  }
  window.IxEditionMaker = { version: '1.0.1', make: make, post: post };
})();
