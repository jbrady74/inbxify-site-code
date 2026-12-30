/* ix-ad-finder-v1.0.2.js
   v1.0.2 (30 Dec 2026, Allocator Check Ads S1) the numbered blocks come from ix-print-blocks v1.0.0, so it also works on TA Studio; no progress card per page.
   v1.0.1 (30 Dec 2026) a numbered block is used only when it agrees with the ad's own edges (0.7): one took in the photo beside a State Farm ad.
   v1.0.0 (30 Dec 2026, Past Flipbooks S1; mockup approved by Jeff, 30 Dec) FINDS EVERY AD IN A PRINT ISSUE.
     One AI read a page. The page's separate printed blocks are drawn on it as numbered red boxes first (ix-print-blocks,
     the way Print revenue measures ads); the AI names each ad and the block that holds it, or gives its edges when no
     block does, and those edges are then moved onto the nearest straight edge in the picture. It also copies the
     website printed on the ad. It decides nothing: ix-edition-ads shows every find for a person to check.
       IxAdFinder.find({ pages, page(n) -> Promise<Image>, say(done, total) }) -> { ads: [{ page, box, name, website }], failed: [n] }
       IxAdFinder.cut(img, box, w) -> a JPEG data URL of the boxed ad
       IxAdFinder.match(name, customers) -> { id, how: 'matched' | 'guess' | 'new' }
   HARDCODING (provisional): HC-P-PF1-16 the AI model (the one the Allocator and Print revenue use), the proxy's address
     (QUILL_CONFIG.anthropicProxy or TA_CONFIG.anthropicProxy override it) and the words asked; HC-P-PF1-17 sizes and reach. */
(function () {
  'use strict';
  if (window.IxAdFinder) return;
  var MODEL = 'claude-sonnet-5-5', PROXY = 'https://inbxify-anthropic-proxy.jeff-2cd.workers.dev';                 // HC-P-PF1-16
  var WIDE = 900, LANES = 3, TRIES = 3, MIN = 0.03, REACH = 0.025, PPI = 40, INK = 215, PAPER = 8.4;              // HC-P-PF1-17
  function proxy() { return String((window.QUILL_CONFIG || {}).anthropicProxy || (window.TA_CONFIG || {}).anthropicProxy || PROXY); }
  function canvas(img, w) { var c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * img.naturalHeight / img.naturalWidth); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); return c; }

  // the separate printed blocks of the page, as fractions
  function blocks(img) {
    var R = window.IxPrintBlocks; if (!R) { console.warn('[ix-ad-finder] ix-print-blocks is not on this page: ads are found without numbered blocks.'); return []; }
    var c = canvas(img, Math.round(PAPER * PPI)), W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data, ink = new Uint8Array(W * H);
    for (var i = 0; i < ink.length; i++) ink[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3 < INK ? 1 : 0;
    return R.boxes(ink, W, H, PPI).map(function (b) { return { x: b[0] / W, y: b[1] / H, w: b[2] / W, h: b[3] / H }; });
  }
  function marked(img, bs) {
    var c = canvas(img, WIDE), g = c.getContext('2d'); g.lineWidth = 4; g.font = 'bold 26px sans-serif'; g.textBaseline = 'top';
    bs.forEach(function (b, i) { var x = b.x * c.width, y = b.y * c.height, t = String(i + 1), w = g.measureText(t).width + 12; g.strokeStyle = 'red'; g.strokeRect(x, y, b.w * c.width, b.h * c.height); g.fillStyle = 'red'; g.fillRect(x, y, w, 32); g.fillStyle = '#fff'; g.fillText(t, x + 6, y + 3); });
    return { b64: c.toDataURL('image/jpeg', 0.85).split(',')[1], W: c.width, H: c.height };
  }
  function ask(m, n) {
    var words = 'This is one page of a printed local magazine or newspaper, ' + m.W + ' pixels wide and ' + m.H + ' pixels high. List every paid advertisement on it.\n' +
      'An ad is a block a business or group paid for: display ads of any size, business-card ads, full-page ads. NOT ads: articles and their photos, a sponsored or expert column, a business directory or list of contributors, sale listings with no advertiser of their own, the masthead, and the publication’s own promotions. Many pages have none.\n' +
      (n ? 'Red boxes numbered 1 to ' + n + ' are drawn on the page, the number in each box’s top left corner. Some hold articles or photos: ignore those. When one red box goes around exactly one whole ad, give its number as box. Otherwise box is 0.\n' : 'box is always 0.\n') +
      'For every ad also give its outer edges in pixels from the top left: left, top, right, bottom. Include its whole border and background.\n' +
      'name: the business that placed the ad, as printed. website: its web address exactly as printed on the ad, or "" when none is printed. Never guess one, and never turn an email address into one.\n' +
      'Answer ONLY with JSON: {"ads":[{"name":"","website":"","box":0,"left":0,"top":0,"right":0,"bottom":0}]}. With no ads: {"ads":[]}.';
    var tries = 0, go = function () {
      return fetch(proxy(), { method: 'POST', ixQuiet: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: MODEL, max_tokens: 2500, system: 'You find advertisements on printed pages. You answer ONLY with JSON, no prose, no code fences.',
        messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: m.b64 } }, { type: 'text', text: words }] }] }) })
        .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
          if (!r.ok || !j || !j.content) { var e = new Error('the AI answered: ' + ((j && j.error && (j.error.message || j.error)) || 'HTTP ' + r.status)); e.stop = r.status >= 400 && r.status < 500 && r.status !== 429; throw e; }
          var t = j.content.map(function (x) { return x.text || ''; }).join(''), k = t.match(/\{[\s\S]*\}/), o = JSON.parse(k[0]); if (!o || !Array.isArray(o.ads)) throw new Error('the AI’s answer could not be read'); return o.ads;
        }); })
        .catch(function (e) { if (e.stop || ++tries >= TRIES) throw e; return new Promise(function (ok) { setTimeout(ok, 2000 * tries * tries); }).then(go); });
    };
    return go();
  }

  // Each side moves to the straightest edge within REACH of where the AI put it, and stays put when there is none.
  function snap(img, b) {
    var c = canvas(img, 450), W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data;
    var step = function (x, y, X, Y) { var i = (y * W + x) * 4, k = (Y * W + X) * 4; return Math.min(90, Math.abs(d[i] - d[k]) + Math.abs(d[i + 1] - d[k + 1]) + Math.abs(d[i + 2] - d[k + 2])); };
    var side = function (at, vert, from, to, max) {                                          // at: the line the side is on, in pixels
      if (at <= 3) return 0; if (at >= max - 3) return max;
      var r = Math.round(REACH * max), best = at, top = 0, sum = 0, n = 0, a = Math.round(from + (to - from) * 0.04), z = Math.round(to - (to - from) * 0.04);
      for (var l = Math.max(1, at - r); l <= Math.min(max - 1, at + r); l++) { var s = 0; for (var p = a; p < z; p++) s += vert ? step(l - 1, p, l, p) : step(p, l - 1, p, l); s /= Math.max(1, z - a); sum += s; n++; s *= 1 - 0.25 * Math.abs(l - at) / r; if (s > top) { top = s; best = l; } }
      return top > 14 && top > 1.8 * sum / n ? best : at;
    };
    var L = Math.round(b.x * W), T = Math.round(b.y * H), R = Math.round((b.x + b.w) * W), B = Math.round((b.y + b.h) * H);
    for (var i = 0; i < 2; i++) { L = side(L, true, T, B, W); R = side(R, true, T, B, W); T = side(T, false, L, R, H); B = side(B, false, L, R, H); }
    return R - L > W * MIN && B - T > H * MIN ? { x: L / W, y: T / H, w: (R - L) / W, h: (B - T) / H } : b;
  }
  function over(a, b) { var w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), i = w > 0 && h > 0 ? w * h : 0; return i / (a.w * a.h + b.w * b.h - i); }
  function readPage(img, n) {
    var bs = blocks(img), m = marked(img, bs), out = [];
    return ask(m, bs.length).then(function (l) {
      l.forEach(function (a) {
        var x = +a.left / m.W, y = +a.top / m.H, r = +a.right / m.W, b = +a.bottom / m.H, box = null;
        if ([x, y, r, b].every(isFinite)) { x = Math.max(0, x); y = Math.max(0, y); r = Math.min(1, r); b = Math.min(1, b); if (r - x > MIN && b - y > MIN) box = { x: x, y: y, w: r - x, h: b - y }; }
        var k = bs[+a.box - 1]; if (k && (!box || over(k, box) > 0.7)) box = k; else if (box) { var near = bs.filter(function (q) { return over(q, box) > 0.8; })[0]; box = near || snap(img, box); }
        if (!box || out.some(function (o) { return over(o.box, box) > 0.6; })) return;
        out.push({ page: n, box: { x: r4(box.x), y: r4(box.y), w: r4(box.w), h: r4(box.h) }, name: String(a.name || '').trim().slice(0, 120), website: site(a.website) });
      });
      return out.sort(function (p, q) { return Math.abs(p.box.y - q.box.y) > 0.03 ? p.box.y - q.box.y : p.box.x - q.box.x; });
    });
  }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function site(s) { s = String(s || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[\s.,;]+$/, ''); return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(s) && s.indexOf('@') < 0 ? s.slice(0, 200) : ''; }
  function find(o) {
    var next = 1, done = 0, ads = [], failed = [], why = '', stop = false;
    var lane = function () {
      if (stop || next > o.pages) return Promise.resolve(); var n = next++;
      return o.page(n).then(function (img) { return readPage(img, n); }).then(function (l) { ads = ads.concat(l); }, function (e) { failed.push(n); why = (e && e.message) || String(e); if (failed.length >= 4 && failed.length === done + 1) stop = true; })   // nothing works: do not spend on the rest
        .then(function () { if (o.say) o.say(++done, o.pages); return lane(); });
    };
    return Promise.all(Array.apply(null, Array(LANES)).map(lane)).then(function () {
      if (failed.length && (stop || failed.length === o.pages)) throw new Error('The ads could not be found: ' + why + '.');
      return { ads: ads.sort(function (a, b) { return a.page - b.page; }), failed: failed.sort(function (a, b) { return a - b; }), why: why };
    });
  }

  // the same test the Allocator uses (ix-print-ads guessCustomer)
  function norm(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(llc|inc|co|the|corp|ltd|pc|pllc)\b/g, ' ').replace(/[^a-z0-9]+/g, ''); }
  function words(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2 && !/^(and|the|llc|inc|of|for)$/.test(w); }); }
  function match(name, cs, web) {
    var k = norm(name), host = function (u) { return String(u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[/?#]/)[0]; }, best = null, top = 0;
    var same = web ? cs.filter(function (c) { return host(c.website) && host(c.website) === host(web); }) : [];
    for (var i = 0; i < cs.length; i++) { var ck = norm(cs[i].name); if (!ck || !k) continue; if (ck === k) return { id: cs[i].id, how: 'matched' };
      var s = 0; if (Math.min(ck.length, k.length) >= 6 && (ck.indexOf(k) === 0 || k.indexOf(ck) === 0)) s = 0.9; else { var a = words(name), b = words(cs[i].name), hit = a.filter(function (w) { return b.indexOf(w) > -1; }).length; if (a.length && b.length) s = hit / Math.max(a.length, b.length); }
      if (s > top) { top = s; best = cs[i]; } }
    if (same.length === 1) return { id: same[0].id, how: top >= 0.5 && best === same[0] ? 'matched' : 'guess' };
    return best && top >= 0.6 ? { id: best.id, how: 'guess' } : { id: '', how: 'new' };
  }
  function cut(img, b, w) {
    var W = img.naturalWidth, H = img.naturalHeight, sw = Math.max(1, b.w * W), sh = Math.max(1, b.h * H), k = Math.min(1, (w || 560) / Math.max(sw, sh)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k)); var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, b.x * W, b.y * H, sw, sh, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.85);
  }
  window.IxAdFinder = { version: '1.0.1', find: find, cut: cut, match: match, snap: snap, over: over, site: site };
})();
