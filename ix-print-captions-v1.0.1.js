/* ix-print-captions-v1.0.1.js
   ============================================================
   INBXIFY · ix-print-captions · the captions printed beside an article's photos

   v1.0.1 (30 Dec 2026) — A CAPTION THAT IS NOT IN THE PDF'S OWN TEXT IS KEPT. A designer can turn a caption into
     shapes, so the page shows words the PDF text does not hold. It was dropped and reported as "none in print". It is now
     returned, and named in unsure so the caller can ask for a check.

   v1.0.0 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — FIRST BUILD.
     Asked for by Jeff, 30 Dec: Jim Parks's caption is on the printed page (January 2027, p34) but not in the
     publisher's text file, which is the only place a draft's captions came from.

     IxPrintCaptions.pages(source, alsoPages)   the PDF pages to read. source is the form's printSource (page, pdfPage);
                                                alsoPages is the span a joined story covers ("34-35").
     IxPrintCaptions.read({ source, alsoPages, title, photos: [{ id, url }] })
       -> Promise of { captions: { id: words }, unsure: { id: true }, pages: [pdf pages read], checked: true|false }
       One paid AI read. It is sent the article's pages and the article's own photos, numbered, and says which printed
       caption belongs to which photo. Words are taken as printed. A photo without one is left out.
       Where the PDF still holds its text, a caption whose words are not in it is marked unsure (checked: true). A
       flattened PDF has no text to check against (checked: false).
     It changes nothing. The caller decides what to do with the words.

   Uses ix-pdf-pager (the pages), ix-uc (the photos) and TA_CONFIG.anthropicProxy.

   HARDCODING (provisional):
     HC-P-FIP-12  HC below: the model (the one ix-print-compare uses, HC-PC-6), at most 4 pages and 20 photos a read,
                  the picture sizes sent, and the words of the question.
   ============================================================ */
(function () {
  'use strict';
  if (window.IxPrintCaptions) return;
  var VERSION = '1.0.1';
  var HC = { model: 'claude-sonnet-4-6', maxTokens: 1500, maxPages: 4, maxPhotos: 20, pageEdge: 1560, pageDraw: 1600, photoEdge: 400 };

  function list(page) {   // "34-35" · "34" · "20, 23"
    var out = [];
    String(page == null ? '' : page).split(/[,;&]|\band\b/).forEach(function (part) {
      var m = part.match(/(\d+)\s*(?:[-\u2013\u2014]\s*(\d+))?/); if (!m) return;
      var a = Number(m[1]), b = m[2] ? Number(m[2]) : a; if (b < a || b - a > 12) b = a;
      for (var i = a; i <= b; i++) if (out.indexOf(i) < 0) out.push(i);
    });
    return out;
  }
  function pages(src, also) {
    src = src || {};
    var own = list(src.page), start = Number(src.pdfPage) || own[0] || 1, shift = own.length ? start - own[0] : 0;
    var all = own.slice(); if (own.length) list(also).forEach(function (n) { if (all.indexOf(n) < 0) all.push(n); });
    all.sort(function (a, b) { return a - b; });
    return (all.length ? all.map(function (n) { return n + shift; }) : [start]).filter(function (n) { return n > 0; }).slice(0, HC.maxPages);
  }
  function why() {   // '' when it can read
    if (!(window.TA_CONFIG && TA_CONFIG.anthropicProxy)) return 'the AI is not set up on this page (no TA_CONFIG.anthropicProxy)';
    if (!window.IxPdfPager || typeof IxPdfPager.render !== 'function') return 'the PDF viewer (ix-pdf-pager) is not on this page';
    return '';
  }

  function draw(src, edge) {   // any picture address or data address -> a JPEG part no longer than edge
    return new Promise(function (ok, no) {
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        try {
          var k = Math.min(1, edge / Math.max(im.naturalWidth, im.naturalHeight, 1)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          ok({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.88).split(',')[1] } });
        } catch (e) { no(e); }
      };
      im.onerror = function () { no(new Error('a picture did not load')); };
      im.src = src;
    });
  }
  function plain(s) { return String(s || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, ''); }

  function read(o) {
    o = o || {};
    var no = why(), src = o.source || {}; if (no) return Promise.reject(new Error(no));
    if (!src.pdfUrl) return Promise.reject(new Error('this article has no printed page'));
    var photos = (o.photos || []).filter(function (p) { return p && p.id && p.url; }).slice(0, HC.maxPhotos);
    if (!photos.length) return Promise.reject(new Error('there are no photos to match'));
    var nums = pages(src, o.alsoPages);
    var small = function (u) { var b = window.IxUc && IxUc.base(u); return b ? b + '-/preview/' + HC.photoEdge + 'x' + HC.photoEdge + '/-/format/jpeg/' : u; };
    var got = [];
    return Promise.all(nums.map(function (n) {
      return IxPdfPager.render(src.pdfUrl, n, HC.pageDraw).then(function (u) { if (!u) throw new Error('PDF page ' + n + ' could not be drawn'); return draw(u, HC.pageEdge); });
    })).then(function (pg) {
      return Promise.all(photos.map(function (p) { return draw(small(p.url), HC.photoEdge).catch(function () { return null; }); })).then(function (ph) {
        var c = [{ type: 'text', text: 'PRINTED PAGE' + (pg.length > 1 ? 'S, side by side in print order' : '') + ':' }].concat(pg);
        c.push({ type: 'text', text: 'PHOTOS of the article' + (o.title ? ' headlined "' + o.title + '"' : '') + ', numbered:' });
        ph.forEach(function (part, i) { if (!part) return; got.push(i); c.push({ type: 'text', text: 'Photo ' + (i + 1) + ':' }); c.push(part); });
        if (!got.length) throw new Error('none of the photos loaded');
        c.push({ type: 'text', text:
          'Find each numbered photo on the printed page' + (pg.length > 1 ? 's' : '') + ' and copy the caption printed for it: the words on it, under it or beside it that say who or what it shows. ' +
          'Copy the words exactly as printed, with their spelling and punctuation. Never describe a photo yourself, never use words from the photo itself such as a shirt or a race bib, and leave out photographer credits. ' +
          'One caption printed for several photos goes to each of them. A photo that is not on the page, or has no caption, gets null. Ignore advertisements. ' +
          'Return ONLY JSON: {"captions":{"1":"words","2":null}}.' });
        return fetch(TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, ixQuiet: true,
          body: JSON.stringify({ model: HC.model, max_tokens: HC.maxTokens, system: 'You copy photo captions off a printed magazine page. You answer only with the JSON asked for.', messages: [{ role: 'user', content: c }] }) });
      });
    }).then(function (r) {
      return r.text().then(function (t) {
        var j; try { j = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer (HTTP ' + r.status + ')'); }
        if (!r.ok) throw new Error((j && j.error && (j.error.message || j.error)) || ('HTTP ' + r.status));
        var raw = ((j && j.content) || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
        var m = raw.match(/\{[\s\S]*\}/), d = null; try { d = m ? JSON.parse(m[0]) : null; } catch (e) { d = null; }
        if (!d || !d.captions || typeof d.captions !== 'object') throw new Error('the answer had no captions list');
        return d.captions;
      });
    }).then(function (caps) {
      var texts = typeof IxPdfPager.text !== 'function' ? Promise.resolve([])
        : Promise.all(nums.map(function (n) { return IxPdfPager.text(src.pdfUrl, n).catch(function () { return null; }); }));
      return texts.then(function (ts) {
        var full = ts.length === nums.length && ts.every(function (t) { return t && t.method === 'pdf' && t.runs && t.runs.length; });
        var on = full ? plain(ts.map(function (t) { return t.runs.map(function (r) { return r.str; }).join(' '); }).join(' ')) : '';
        var out = {}, unsure = {};
        got.forEach(function (i) {
          var w = caps[String(i + 1)]; if (typeof w !== 'string') return;
          w = w.replace(/\s+/g, ' ').trim(); if (!w || /^(null|none|n\/a)$/i.test(w)) return;
          if (full && on.indexOf(plain(w)) < 0) unsure[photos[i].id] = true;
          out[photos[i].id] = w;
        });
        return { captions: out, unsure: unsure, pages: nums, checked: full };
      });
    });
  }
  window.IxPrintCaptions = { version: VERSION, read: read, pages: pages, why: why, same: function (a, b) { return plain(a) === plain(b); } };
})();
