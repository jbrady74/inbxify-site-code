/* ix-nl-preview-v1.0.1.js
   ============================================================
   INBXIFY · the newsletter preview engine, shared (ix-series)

   v1.0.1 (14 Dec 2026, Asset Previews S2 · Build, Test 1) — THE REAL ARTICLE PAGE IN A FRAME, AGAIN.
     Jeff's Test 1: the Asset Preview's article frame stayed empty ("readable": false). Webflow's published pages refuse
     to be framed (Content-Security-Policy frame-ancestors / X-Frame-Options), even by a page on the same address;
     that refusal is why the preview proxy existed. New: page(frame, url). It reads the page's HTML with fetch (same
     address, which the refusal does not cover), opens the frame's own blank document, sets the frame's address to the
     page's (history.replaceState, same origin), and writes the HTML in. The page's own scripts then run as on the
     site (ix-shell, ix-article, ix-title-design), and the page stays readable to TA Studio (Type sizes, the fit).
     If the address cannot be set, a <base href> makes the page's links and files resolve. Answers a Promise of
     { ok, status, error }: status 404 or 410 means the article has no page yet. Nothing else changed.

   v1.0.0 (13 Dec 2026, Asset Previews S2 · Build) — FIRST BUILD.
     Ruled (Asset Previews scoping v0.2, build need 2): one preview engine shared by the Article form
     (ta-asf-article) and the Asset Preview (ta-asset-workbench), so both draw the email and web issue tiles the same
     way. The code is lifted out of ta-asf-article v1.0.57 (its pv* tile code), unchanged in what it does:
       · ask(route, body)   POST to the Data Worker (/article-preview or /list-preview), JSON sent as text/plain so the
                            browser needs no pre-flight. Answers a Promise of { ok, status, json, error }.
       · url(route)         the Data Worker address for a route, from TA_CONFIG.planList (or planBoard), as the
                            Article form has always read it. '' when the page names no Data Worker.
       · isolate(doc)       keeps only what sits between <!--INBXIFY block:…--> and <!--INBXIFY /block-->, with its
                            wrappers (widths, grounds); hides the rest at every level. Answers the two markers, or null.
       · hide(el)           display:none !important, never on STYLE, SCRIPT, LINK, META, TITLE or HEAD.
       · height(frame)      the frame's content height, read with the frame set to 1 px so a tall frame never reads tall.
       · crop(frame)        the tile's box in the frame's own pixels (the range between the markers), or null.
       · widths             the screen widths a tile is drawn at, per surface and screen: email 640 / 640 / 390, web
                            1280 / 768 / 390 (the Article form's HC-P-A2-1 values, which it keeps as its own copy).
       · page(frame, url)   v1.0.1: the real site page written into frame (see v1.0.1 above).
       · tile(host, html, o) one tile in host: a frame at o.width px (the screen being shown), the tile cut out of it and
                            scaled to host's width (o.fit, default the host's width). Swaps frames without a flash; calls
                            o.onDraw(info) after each fit with { scale, width, height, missing }. Answers { refit, el }.
     Names a frame "ix-preview" (ix-perf-site counts nothing in it; ix-shell v1.0.38 and ix-site-ads v1.0.18 show
     the article alone in it). The tiles are the real templates' markup only: frames are sandboxed to
     allow-same-origin, so no script runs in them. Nothing is written anywhere.
   HARDCODING: HC-P-AP2-2 widths (a copy of ta-asf-article HC-P-A2-1; change both together). The marker words are
   newsletter-render's own, as ta-asf-article read them.
   ============================================================ */
(function () {
  'use strict';
  if (window.IxNlPreview) return;
  var VERSION = '1.0.1';
  var WIDTHS = { email: { desktop: 640, tablet: 640, mobile: 390 }, web: { desktop: 1280, tablet: 768, mobile: 390 } };   // HC-P-AP2-2

  function cfg() { return window.TA_CONFIG || {}; }
  function url(route) {
    var c = cfg(), b = String(c.planList || c.planBoard || '');
    if (!b) return '';
    return b.replace(/\/(plans|plan-board)(\?.*)?$/, '/' + String(route || '').replace(/^\//, ''));
  }
  function ask(route, body) {
    var u = /^https?:/.test(route) ? route : url(route);
    if (!u) return Promise.resolve({ ok: false, status: 0, json: null, error: 'TA_CONFIG.planList is not set, so there is no Data Worker to ask.' });
    return fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body || {}), credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { r: r, j: j }; }); })
      .then(function (x) {
        if (!x.j || x.j.ok !== true) {
          return { ok: false, status: x.r.status, json: x.j,
                   error: (x.j && x.j.error) || ('The Data Worker answered ' + x.r.status + (x.r.status === 404 ? ' (the route is not on this Data Worker yet)' : '')) };
        }
        return { ok: true, status: x.r.status, json: x.j, error: '' };
      })
      .catch(function (e) { return { ok: false, status: 0, json: null, error: 'The preview could not be fetched (' + ((e && e.message) || e) + ').' }; });
  }

  function hide(c) {
    if (!c || !c.style || /^(STYLE|SCRIPT|LINK|META|TITLE|HEAD)$/.test(c.tagName)) return;
    c.style.setProperty('display', 'none', 'important');
  }
  // Keep only what sits between the block markers, with its wrappers. Hides what comes before the start and after the
  // end at every level up to their common parent (the browser wraps table rows in a tbody and leaves the start marker
  // outside it), then every sibling above. Returns the markers.
  function isolate(doc) {
    if (!doc || !doc.body) return null;
    var w = doc.createTreeWalker(doc.body, 128), n, a = null, z = null;   // 128 = NodeFilter.SHOW_COMMENT
    while ((n = w.nextNode())) {
      var v = n.nodeValue || '';
      if (!a && /^INBXIFY block:/.test(v)) a = n;
      else if (a && /^INBXIFY \/block/.test(v)) { z = n; break; }
    }
    if (!a || !z) return null;
    var r = doc.createRange(); r.setStartAfter(a); r.setEndBefore(z);
    var common = r.commonAncestorContainer;
    if (common.nodeType !== 1) common = common.parentNode;
    var x, p;
    for (x = a; x && x !== common; x = x.parentNode) for (p = x.previousSibling; p; p = p.previousSibling) if (p.nodeType === 1) hide(p);
    for (x = z; x && x !== common; x = x.parentNode) for (p = x.nextSibling; p; p = p.nextSibling) if (p.nodeType === 1) hide(p);
    for (var el = common; el && el !== doc.body && el !== doc.documentElement; el = el.parentElement) {
      var up = el.parentElement;
      if (!up) break;
      Array.prototype.forEach.call(up.children, function (c) { if (c !== el) hide(c); });
    }
    return { a: a, z: z };
  }
  function height(fr) {
    try {
      var d = fr.contentDocument;
      if (!d || !d.documentElement) return 0;
      var keep = fr.style.height;
      fr.style.height = '1px';
      var h = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0);
      fr.style.height = keep;
      return h;
    } catch (e) { return 0; }
  }
  function crop(fr) {
    var doc = null;
    try { doc = fr.contentDocument; } catch (e) { return null; }
    if (!doc || !doc.body) return null;
    var m = fr.__nlpMarks;
    if (!m || !m.a || !m.z || !m.a.parentNode) return null;
    var r = doc.createRange(); r.setStartAfter(m.a); r.setEndBefore(m.z);
    var br = r.getBoundingClientRect();
    if (!(br.width > 20) || !(br.height > 20)) return null;
    return { x: br.left, y: br.top, w: br.width, h: br.height };
  }

  // v1.0.1 — the real page, written into frame fr (already in the document). See the header.
  function page(fr, url) {
    return fetch(url, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
      if (!r.ok) return { ok: false, status: r.status, error: 'The page answered ' + r.status + '.' };
      return r.text().then(function (html) {
        var w = fr.contentWindow, d = null;
        try { d = fr.contentDocument; } catch (e) { d = null; }
        if (!w || !d) return { ok: false, status: r.status, error: 'The frame could not be written.' };
        try { if (fr.name) w.name = fr.name; } catch (e) {}
        d.open();
        var moved = false;
        try { w.history.replaceState(null, '', r.url || url); moved = true; } catch (e) {}
        if (!moved) html = String(html).replace(/<head([^>]*)>/i, '<head$1><base href="' + String(r.url || url).replace(/"/g, '&quot;') + '">');
        d.write(html);
        d.close();
        return { ok: true, status: r.status, error: '' };
      });
    }).catch(function (e) { return { ok: false, status: 0, error: 'The page could not be read (' + ((e && e.message) || e) + ').' }; });
  }

  // One tile in host. host gets a clip box; the frame inside is the screen's width, cut and scaled to fit.
  function tile(host, html, o) {
    o = o || {};
    var clip = host.querySelector(':scope > .ixnp-clip');
    if (!clip) {
      clip = document.createElement('div');
      clip.className = 'ixnp-clip';
      clip.style.cssText = 'position:relative;overflow:hidden;margin:0 auto';
      host.appendChild(clip);
    }
    var ctl = clip.__nlp || (clip.__nlp = { html: null, width: 0, frame: null, timers: [] });
    ctl.width = o.width || 700;
    ctl.fit = o.fit || 0;
    ctl.onDraw = o.onDraw || null;
    function fitNow() {
      var fr = ctl.frame;
      if (!fr) return;
      var avail = ctl.fit || host.clientWidth || 300;
      fr.style.width = ctl.width + 'px';
      var full = height(fr) || 200;
      fr.style.height = full + 'px';
      var rc = crop(fr);
      if (!rc) {
        fr.style.visibility = 'hidden';
        clip.style.width = Math.round(avail) + 'px'; clip.style.height = '0px';
        if (ctl.onDraw) ctl.onDraw({ missing: true, scale: 0, width: ctl.width, height: 0 });
        return;
      }
      fr.style.visibility = '';
      var s = Math.min(1, avail / rc.w);
      fr.style.transform = 'scale(' + s + ') translate(' + (-rc.x) + 'px,' + (-rc.y) + 'px)';
      clip.style.width = Math.round(rc.w * s) + 'px'; clip.style.height = Math.round(rc.h * s) + 'px';
      if (ctl.onDraw) ctl.onDraw({ missing: false, scale: s, width: ctl.width, height: Math.round(rc.h * s) });
    }
    function later() {
      ctl.timers.forEach(clearTimeout);
      ctl.timers = [300, 1200, 3500].map(function (ms) { return setTimeout(fitNow, ms); });
    }
    if (ctl.html === html && ctl.frame) { fitNow(); later(); return { refit: fitNow, el: clip }; }
    ctl.html = html;
    var fr = document.createElement('iframe');
    fr.setAttribute('sandbox', 'allow-same-origin');   // the tile's own markup only: readable here, no scripts run in it
    fr.setAttribute('scrolling', 'no');
    fr.setAttribute('tabindex', '-1');
    fr.setAttribute('title', o.title || 'Newsletter tile preview');
    fr.name = 'ix-preview';
    fr.style.cssText = 'position:absolute;left:0;top:0;border:0;transform-origin:0 0;visibility:hidden;width:' + ctl.width + 'px';
    fr.addEventListener('load', function () {
      try { fr.__nlpMarks = isolate(fr.contentDocument); } catch (e) { fr.__nlpMarks = null; }
      Array.prototype.forEach.call(clip.querySelectorAll('iframe'), function (x) { if (x !== fr) x.remove(); });
      ctl.frame = fr;
      try {
        var d = fr.contentDocument;
        if (d && !d.__nlpLoads) { d.__nlpLoads = true; d.addEventListener('load', function () { fitNow(); }, true); }
      } catch (e) {}
      fitNow(); later();
    });
    clip.appendChild(fr);
    fr.srcdoc = html;
    return { refit: fitNow, el: clip };
  }

  window.IxNlPreview = { version: VERSION, widths: WIDTHS, page: page, url: url, ask: ask, isolate: isolate, hide: hide, height: height, crop: crop, tile: tile };
})();
