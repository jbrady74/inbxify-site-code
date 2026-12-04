/* ix-picture-cleanup-v1.0.1.js */
/* ============================================================
   ix-picture-cleanup-v1.0.1.js
   INBXIFY · ix component series · PICTURE CLEAN-UP (ASF Rethink B2)
   Companion stylesheet: ix-picture-cleanup-v1.0.1.css.

   v1.0.1 (4 Dec 2026, Jeff's Test 4: "The photo did not load from Uploadcare" on a print-page photo) — THE PHOTO
     ALWAYS LOADS IF IT CAN.
     1 · The Uploadcare address is read the way ix-photo-compose reads it (an ucarecdn.com or ucarecd.net host, then
         the file id, with or without a trailing slash or a file name after it).
     2 · v1.0.0 asked Uploadcare for a 4,000 px PNG, which it can refuse for a large page. Now it asks for a JPEG at
         best quality and tries smaller sizes in turn: 4,000, 3,000, 2,000, 1,600 px, then the address as stored.
         The first one that loads is used, and the photo's size line says which.
     3 · When none loads, the screen says what address it tried and why it might fail (a picture not held by
         Uploadcare cannot be edited in the browser), instead of one line about Uploadcare.
     Nothing else changed. The CSS is unchanged except its name.

   v1.0.0 (4 Dec 2026, ASF Rethink B2; canvas "ASF B2 · AI studio everywhere mockup v0.1", board 4, Jeff "build").
   Jeff, 4 Dec: "a typical use case involves drawing a box around a photo that is imperfect … a stray character in the
   lower right-hand corner … you have to identify it by its contrast". Ruled: Ad Maker's clean-up tools on the photo
   screen, plus finding marks by contrast in a box, plus upscaling. No brightness or colour tools. Fully automatic
   finding is left for later.

   WHAT IT DOES
     One screen, opened from Photo and crops (ix-photo-compose v1.0.3 "Clean up" tab) by the Article form:
       1 · Pick what to remove. FIND MARKS IN A BOX (the default): draw a box round the trouble spot; whatever stands
           out from what is round it (print, a stray letter, an odd-coloured blob) is marked blue. The "How much stands
           out" slider redoes the last box. BRUSH adds (⌥ takes away), BOX marks a rectangle, BY COLOUR marks one
           connected colour. Zoom to 800% (buttons, or ⌘ + wheel).
       2 · Fill it. ✦ AI FILL repaints the marked parts to match what is round them (FLUX.1 Fill through the fluxgen
           Worker, mode "fill"). FILL FROM AROUND blends the pixels round each mark in. Undo, Redo, Start again.
       3 · Make it sharper. ✦ UPSCALE 2× (the upscale Worker, submit then poll), offered while the photo's long side is
           under 2,000 px.
     Use the cleaned copy saves a NEW photo: the picture goes to Uploadcare and Scenario B (createMediaFromBrowserUpload,
     sourceChannel "composer") makes the MEDIA row with the original's alt text and caption and an image-recipe that
     says what was done: { v:1, cleanup:{ from:<media id>, fills:n, upscaled:2|null } }. The original photo is never
     changed. onSaved gets the new row; the Article form puts it in the original's place.
     Code taken from ta-admaker v4.12.66 (openCleanup: brush, box, colour select, fill from around, AI fill, zoom,
     undo) and ix-photo-compose v1.0.2 (the image loader, the Uploadcare upload, the Scenario B row), so both can move
     onto this file later.

   API
     IxPictureCleanup.open({ photo:{ id, url, name, alt, caption }, crumb, title, articleId,
                             onSaved(res), onBack(), onCancel() })
       res = { mediaId, url, name, alt, caption, recipe, w, h }
     onBack: the "Crops" tab (go back to Photo and crops, nothing saved).

   TOAST-TRUTH: success only when Scenario B echoes the MEDIA row with the alt text and recipe that were sent.

   HARDCODING (provisional ids; the doc-maintenance chat numbers them):
     HC-P-B2-4  the find step: context round the box, blur radius, the slider's range, the smallest mark kept, the
                grow round each mark (HC.find)
     HC-P-B2-5  the tools' numbers taken from Ad Maker: zoom steps, undo depth, colour tolerance, largest blend area,
                AI fill sizes (HC.cu); output JPEG quality and largest side (HC.out)
     HC-P-B2-6  upscale: offered under 2,000 px, scale 2, poll every 1.5 s for at most 3 min (HC.up)
     HC-P-B2-7  the fluxgen and upscale Worker addresses when TA_CONFIG has none (the same fall-backs ta-admaker
                and ta-converter use: HC-P-SSB8-17, HC-UPS-001)
   ============================================================ */
(function () {
  'use strict';
  if (window.IxPictureCleanup) return;
  var VERSION = '1.0.1', FILE = 'ix-picture-cleanup-v1.0.1.js';

  var HC = {
    find: { pad: 0.35, blurDiv: 7, blurMin: 3, tMax: 150, tStep: 12, minArea: 6, grow: 2 },              // HC-P-B2-4
    cu: { zooms: [0.25, 0.5, 1, 2, 4, 8], undo: 12, wandTol: 36, aroundMax: 160000, aiMin: 256, aiMax: 1024 }, // HC-P-B2-5
    out: { type: 'image/jpeg', quality: 0.92, max: 4000, tries: [4000, 3000, 2000, 1600] },                // HC-P-B2-5
    up: { under: 2000, scale: 2, pollMs: 1500, capMs: 180000 }                                             // HC-P-B2-6
  };
  function cfg() { return window.TA_CONFIG || {}; }
  function fluxUrl() { return cfg().fluxGen || 'https://fluxgen.jeff-2cd.workers.dev/'; }                         // HC-P-B2-7
  function upscaleUrl() { return cfg().upscaleWorker || 'https://upscaleinbxifycom.jeff-2cd.workers.dev/'; }     // HC-P-B2-7
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  // v1.0.1 — read the Uploadcare address as ix-photo-compose does; try sizes from large to small, then the address as stored
  var UC_HOST = /(^|\.)(ucarecd\.net|ucarecdn\.com)$/i;
  var UC_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function ucBase(url) {
    var m = /^https?:\/\/([^\/?#]+)\/([^\/?#]+)/i.exec(String(url || '').trim());
    if (!m || !UC_HOST.test(m[1]) || !UC_ID.test(m[2])) return '';
    return 'https://' + m[1].toLowerCase() + '/' + m[2].toLowerCase() + '/';
  }
  function tryUrls(url) {
    var b = ucBase(url), out = [];
    if (b) HC.out.tries.forEach(function (n) { out.push(b + '-/preview/' + n + 'x' + n + '/-/format/jpeg/-/quality/best/'); });
    if (url && out.indexOf(url) < 0) out.push(url);
    return out;
  }
  function loadFirst(list, i) {
    i = i || 0;
    if (i >= list.length) return Promise.resolve(null);
    return loadImg(list[i]).then(function (im) { return im ? { img: im, url: list[i] } : loadFirst(list, i + 1); });
  }
  function loadImg(url) {
    return new Promise(function (ok) {
      if (!url) { ok(null); return; }
      var i = new Image(); i.crossOrigin = 'anonymous';
      i.onload = function () { ok(i); }; i.onerror = function () { ok(null); };
      i.src = url;
    });
  }
  function toast(msg, kind) {
    if (window.IxToast && typeof window.IxToast.show === 'function') { try { window.IxToast.show(msg, kind === 'err' ? 'err' : kind === 'success' ? 'ok' : (kind || 'info')); return; } catch (e) {} }
    if (window.InbxASF && typeof window.InbxASF.toast === 'function') { try { window.InbxASF.toast(msg, kind === 'err' ? 'error' : kind); return; } catch (e) {} }
    try { console[kind === 'err' ? 'warn' : 'log']('[ix-picture-cleanup] ' + msg); } catch (e) {}
  }
  function aiErr(m) { m = String(m || ''); var k = m.match(/"msg"\s*:\s*"([^"]+)"/); if (k) return k[1]; return m.length > 160 ? m.slice(0, 157) + '…' : m; }

  /* ── saving: Uploadcare, then Scenario B (from ix-photo-compose v1.0.2) ── */
  function toBlob(cv) {
    return new Promise(function (ok, bad) {
      try { cv.toBlob(function (b) { b ? ok(b) : bad(new Error('The picture could not be exported.')); }, HC.out.type, HC.out.quality); }
      catch (e) { bad(new Error('This photo is held where the browser may not export it. Upload the photo again, then try.')); }
    });
  }
  function upload(blob, name) {
    var pub = cfg().uploadcarePublicKey, host = cfg().uploadcareBase;
    if (!pub) return Promise.reject(new Error('No Uploadcare public key: set TA_CONFIG.uploadcarePublicKey.'));
    if (!host) return Promise.reject(new Error('No Uploadcare CDN address: set TA_CONFIG.uploadcareBase.'));
    var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', pub); fd.append('UPLOADCARE_STORE', '1'); fd.append('file', blob, name);
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd, ixLabel: 'Uploadcare' })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.file) throw new Error('Uploadcare returned no file id.'); return { uuid: j.file, cdnUrl: String(host).replace(/\/$/, '') + '/' + j.file + '/' }; });
  }
  function same(a, b) { return String(a == null ? '' : a).trim() === String(b == null ? '' : b).trim(); }
  function mediaRow(up, o) {
    var c = cfg();
    if (!c.makeConditioner) return Promise.reject(new Error('TA_CONFIG.makeConditioner (Scenario B) is missing.'));
    var payload = {
      action: 'createMediaFromBrowserUpload', uploadcareUuid: up.uuid, uploadcareUrl: up.cdnUrl,
      originalFilename: o.name, mimeType: HC.out.type, titleSlug: c.titleSlug || '', taItemId: c.taItemId || '',
      componentRole: '', customerId: '', customerName: '', autoAttach: false, sourceChannel: 'composer',
      source: 'ix-picture-cleanup-v' + VERSION, articleItemId: o.articleId || '',
      imageRecipe: o.recipeRaw, altText: o.alt || '', caption: o.caption || ''
    };
    return fetch(c.makeConditioner, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), ixLabel: 'Cleaned photo' })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { r: r, j: j }; }); })
      .then(function (x) {
        var j = x.j;
        if (!x.r.ok || !j || j.ok !== true || !(j.mediaId || j.mediaItemId)) throw new Error('Scenario B did not confirm the MEDIA row.');
        var md = j.media || null;
        if (!md) throw new Error('Scenario B made the row but did not send it back, so it cannot be confirmed.');
        if (!same(md['alt-text'], o.alt || '')) throw new Error('Scenario B wrote different alt text than was sent.');
        var got = null; try { got = JSON.parse(md['image-recipe'] || 'null'); } catch (e) {}
        if (!got || JSON.stringify(got) !== o.recipeRaw) throw new Error('Scenario B did not write the image-recipe.');
        return { mediaId: j.mediaId || j.mediaItemId, media: md };
      });
  }

  /* ── find marks in a box: what stands out from what is round it ── */
  // Background = a box blur of the area, made a second time without the pixels the first pass marked, so the marks do
  // not tint their own background. A pixel is a mark when its colour is further than t from the background there.
  function sat(w, h, data, known) {
    var n = (w + 1) * (h + 1), R = new Float64Array(n), G = new Float64Array(n), B = new Float64Array(n), K = new Float64Array(n);
    for (var y = 0; y < h; y++) {
      var rr = 0, gg = 0, bb = 0, kk = 0;
      for (var x = 0; x < w; x++) {
        var i = y * w + x, o = i * 4, k = known ? known[i] : 1;
        rr += data[o] * k; gg += data[o + 1] * k; bb += data[o + 2] * k; kk += k;
        var s = (y + 1) * (w + 1) + (x + 1), u = y * (w + 1) + (x + 1);
        R[s] = R[u] + rr; G[s] = G[u] + gg; B[s] = B[u] + bb; K[s] = K[u] + kk;
      }
    }
    return { R: R, G: G, B: B, K: K, w: w, h: h };
  }
  function boxMean(t, x, y, r) {
    var W = t.w + 1, x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(t.w, x + r + 1), y1 = Math.min(t.h, y + r + 1);
    var a = y0 * W + x0, b = y0 * W + x1, c = y1 * W + x0, d = y1 * W + x1, k = t.K[d] - t.K[b] - t.K[c] + t.K[a];
    if (k <= 0) return null;
    return [(t.R[d] - t.R[b] - t.R[c] + t.R[a]) / k, (t.G[d] - t.G[b] - t.G[c] + t.G[a]) / k, (t.B[d] - t.B[b] - t.B[c] + t.B[a]) / k];
  }
  function findMarks(img, rect, sens) {
    var W = img.width, H = img.height, F = HC.find;
    var p = Math.round(Math.max(rect.w, rect.h) * F.pad);
    var ax = Math.max(0, Math.floor(rect.x - p)), ay = Math.max(0, Math.floor(rect.y - p));
    var aw = Math.min(W, Math.ceil(rect.x + rect.w + p)) - ax, ah = Math.min(H, Math.ceil(rect.y + rect.h + p)) - ay;
    if (aw < 4 || ah < 4) return null;
    var d = img.getContext('2d').getImageData(ax, ay, aw, ah).data, n = aw * ah;
    var r = Math.max(F.blurMin, Math.round(Math.min(rect.w, rect.h) / F.blurDiv));
    var t = Math.max(18, F.tMax - sens * F.tStep);
    var bx0 = Math.round(rect.x - ax), by0 = Math.round(rect.y - ay), bx1 = bx0 + Math.round(rect.w), by1 = by0 + Math.round(rect.h);
    var mark = new Uint8Array(n), pass, i, x, y;
    for (pass = 0; pass < 2; pass++) {
      var known = null;
      if (pass === 1) { known = new Float64Array(n); for (i = 0; i < n; i++) known[i] = mark[i] ? 0 : 1; }
      var T = sat(aw, ah, d, known), next = new Uint8Array(n);
      for (y = by0; y < by1; y++) for (x = bx0; x < bx1; x++) {
        i = y * aw + x; var o = i * 4, m = boxMean(T, x, y, r);
        if (!m) { next[i] = 1; continue; }
        var dr = d[o] - m[0], dg = d[o + 1] - m[1], db = d[o + 2] - m[2];
        if (Math.sqrt(dr * dr + dg * dg + db * db) > t) next[i] = 1;
      }
      mark = next;
    }
    // drop specks smaller than minArea, then grow each mark a little so no fringe is left
    var seen = new Uint8Array(n), keep = new Uint8Array(n), stack = [];
    for (i = 0; i < n; i++) {
      if (!mark[i] || seen[i]) continue;
      var comp = []; stack.push(i); seen[i] = 1;
      while (stack.length) {
        var q = stack.pop(), qx = q % aw, qy = (q - qx) / aw; comp.push(q);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (s) { var nx = qx + s[0], ny = qy + s[1], nq = ny * aw + nx; if (nx >= 0 && ny >= 0 && nx < aw && ny < ah && mark[nq] && !seen[nq]) { seen[nq] = 1; stack.push(nq); } });
      }
      if (comp.length >= F.minArea) comp.forEach(function (c) { keep[c] = 1; });
    }
    var out = mk(aw, ah), og = out.getContext('2d'), od = og.createImageData(aw, ah), count = 0;
    for (y = 0; y < ah; y++) for (x = 0; x < aw; x++) {
      var on = 0;
      for (var gy = -F.grow; gy <= F.grow && !on; gy++) for (var gx = -F.grow; gx <= F.grow && !on; gx++) {
        var xx = x + gx, yy = y + gy;
        if (xx >= bx0 && yy >= by0 && xx < bx1 && yy < by1 && keep[yy * aw + xx]) on = 1;
      }
      if (on) { var oo = (y * aw + x) * 4; od.data[oo] = od.data[oo + 1] = od.data[oo + 2] = od.data[oo + 3] = 255; count++; }
    }
    og.putImageData(od, 0, 0);
    var marks = 0; seen = new Uint8Array(n);
    for (i = 0; i < n; i++) if (keep[i] && !seen[i]) {   // count the marks found (for the label)
      marks++; stack.push(i); seen[i] = 1;
      while (stack.length) { var z = stack.pop(), zx = z % aw, zy = (z - zx) / aw;
        for (var sy = -2; sy <= 2; sy++) for (var sx = -2; sx <= 2; sx++) { var wx = zx + sx, wy = zy + sy, wq = wy * aw + wx; if (wx >= 0 && wy >= 0 && wx < aw && wy < ah && keep[wq] && !seen[wq]) { seen[wq] = 1; stack.push(wq); } } }
    }
    return { canvas: out, x: ax, y: ay, pixels: count, marks: marks };
  }

  /* ── the screen ── */
  var CUR = null;
  function open(o) {
    o = o || {};
    if (CUR) return;
    var ph = o.photo || {};
    if (!ph.url) { toast('This photo has no address, so it cannot be cleaned.', 'err'); return; }
    var root = document.createElement('div');
    root.className = 'ix-overlay ixcu ix-own';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Clean up ' + (ph.name || 'the photo'));
    root.innerHTML = '<div class="ixcu-modal">' +
      '<div class="ixcu-mh"><div class="ixcu-ttl"><div class="ixcu-crumb">' + esc(o.crumb || 'Photo and crops') + '</div><h2>' + esc(o.title || ph.name || 'Photo') + '</h2></div>' +
        '<div class="ixcu-tabs" role="tablist"><button type="button" role="tab" aria-selected="false" data-cu="back">Crops</button><button type="button" role="tab" aria-selected="true" class="is-on">Clean up</button></div></div>' +
      '<div class="ixcu-body"><div class="ixcu-left"><div class="ixcu-view" data-view><div class="ixcu-box" data-box><div class="ixcu-wait" data-wait>Loading the photo…</div></div></div>' +
        '<div class="ixcu-zoom"><span>Zoom</span><button type="button" class="ixcu-b" data-cu="zout" aria-label="Zoom out">−</button><span data-zv>100%</span><button type="button" class="ixcu-b" data-cu="zin" aria-label="Zoom in">+</button><button type="button" class="ixcu-b" data-cu="fit">Fit</button><span class="ixcu-zh">Up to 800% · ⌘ + wheel</span></div></div>' +
        '<div class="ixcu-side">' +
          '<section class="ixcu-card"><b>1 · Pick what to remove</b><div class="ixcu-tools">' +
            [['find', 'Find marks in a box'], ['brush', 'Brush'], ['box', 'Box'], ['wand', 'By colour']].map(function (t) { return '<button type="button" class="ixcu-tool" data-cu="tool" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
            '<p class="ixcu-help" data-help></p>' +
            '<label class="ixcu-sl" data-sens-row><span>How much stands out</span><input type="range" min="1" max="10" step="1" value="6" data-sens></label>' +
            '<label class="ixcu-sl" data-size-row hidden><span>Brush size</span><input type="range" min="4" max="120" step="2" value="24" data-size></label>' +
            '<div class="ixcu-found" data-found></div></section>' +
          '<section class="ixcu-card"><b>2 · Fill it</b><div class="ixcu-row">' +
            '<button type="button" class="ix-btn ix-ai-btn ixcu-wide" data-cu="ai">AI fill</button><button type="button" class="ix-btn ix-btn--secondary ixcu-wide" data-cu="around">Fill from around</button></div>' +
            '<div class="ixcu-links"><button type="button" class="ix-revert" data-cu="undo">Undo</button><button type="button" class="ix-revert" data-cu="redo">Redo</button><button type="button" class="ix-revert" data-cu="clearsel">Clear the marks</button><button type="button" class="ix-revert" data-cu="reset">Start again</button></div>' +
            '<div class="ixcu-stat" data-stat role="status"></div></section>' +
          '<section class="ixcu-card" data-upcard><b>3 · Make it sharper</b><p class="ixcu-help" data-uptext></p>' +
            '<button type="button" class="ix-btn ix-ai-btn" data-cu="upscale">Upscale 2×</button></section>' +
          '<p class="ixcu-note">Every change makes a cleaned copy, saved as a new MEDIA photo. The original stays in the library untouched; this article uses the copy.</p>' +
        '</div></div>' +
      '<div class="ixcu-mf"><span class="ixcu-done" data-done>Nothing changed yet</span><span class="ixcu-right">' +
        '<button type="button" class="ix-btn ix-btn--secondary" data-cu="cancel">Cancel</button><button type="button" class="ix-btn ix-btn--primary" data-cu="save" disabled>Use the cleaned copy</button></span></div>' +
      '<div class="ixcu-prog" data-prog hidden><div class="ixcu-pcard"><h4>Saving the cleaned copy</h4><div data-steps></div></div></div>' +
      '</div>';
    document.body.appendChild(root);
    document.documentElement.classList.add('ixcu-lock');
    var q = function (s) { return root.querySelector(s); };
    var view = q('[data-view]'), box = q('[data-box]');
    var cu = { tool: 'find', size: 24, sens: 6, zoom: 1, hist: [], redo: [], busy: false, fills: 0, upscaled: null, lastFind: null, img: null, W: 0, H: 0 };
    CUR = cu;
    var base, bg, mask, mg, ov, og, orig;

    var helpOf = { find: 'Draw a box round the trouble spot. Anything that stands out from what is round it is marked blue. Brush adds a bit.',
      brush: 'Paint over what to remove. Hold ⌥ (Option) to take marks away.', box: 'Drag a rectangle over what to remove.', wand: 'Click a colour: every touching pixel of that colour is marked.' };
    function paintTools() {
      root.querySelectorAll('[data-cu="tool"]').forEach(function (b) { var on = b.getAttribute('data-v') === cu.tool; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
      q('[data-help]').textContent = helpOf[cu.tool];
      q('[data-sens-row]').hidden = cu.tool !== 'find';
      q('[data-size-row]').hidden = cu.tool !== 'brush';
      root.querySelectorAll('[data-cu="ai"],[data-cu="around"],[data-cu="undo"],[data-cu="redo"],[data-cu="reset"],[data-cu="clearsel"],[data-cu="upscale"],[data-cu="save"],[data-cu="tool"]').forEach(function (b) { b.disabled = cu.busy || !cu.img; });
      if (cu.img) {
        q('[data-cu="undo"]').disabled = cu.busy || !cu.hist.length;
        q('[data-cu="redo"]').disabled = cu.busy || !cu.redo.length;
        q('[data-cu="save"]').disabled = cu.busy || !(cu.fills || cu.upscaled);
        var big = Math.max(cu.W, cu.H) >= HC.up.under;
        q('[data-uptext]').innerHTML = 'This photo is <b>' + cu.W + ' × ' + cu.H + '</b>. ' + (cu.upscaled ? 'It has been upscaled ' + cu.upscaled + '×.' : big ? 'It is large enough; upscaling is not offered.' : 'Upscaling doubles it, so it stays sharp when it is shown wide.');
        q('[data-cu="upscale"]').disabled = cu.busy || big || !!cu.upscaled;
      }
      box.style.cursor = cu.tool === 'wand' ? 'pointer' : 'crosshair';
      var parts = []; if (cu.fills) parts.push(cu.fills + ' fill' + (cu.fills === 1 ? '' : 's')); if (cu.upscaled) parts.push('upscaled ' + cu.upscaled + '×');
      q('[data-done]').textContent = parts.length ? parts.join(' · ') : 'Nothing changed yet';
    }
    function drawOv() {
      og.clearRect(0, 0, cu.W, cu.H); og.globalCompositeOperation = 'source-over'; og.drawImage(mask, 0, 0);
      og.globalCompositeOperation = 'source-in'; og.fillStyle = 'rgba(47,107,216,0.55)'; og.fillRect(0, 0, cu.W, cu.H); og.globalCompositeOperation = 'source-over';
    }
    function copyOf(c) { var x = mk(c.width, c.height); x.getContext('2d').drawImage(c, 0, 0); return x; }
    function snap() { cu.hist.push({ b: copyOf(base), m: copyOf(mask), f: cu.fills, u: cu.upscaled }); if (cu.hist.length > HC.cu.undo) cu.hist.shift(); cu.redo = []; }
    function restore(h) {
      if (h.b.width !== cu.W || h.b.height !== cu.H) setSize(h.b.width, h.b.height);
      bg.clearRect(0, 0, cu.W, cu.H); bg.drawImage(h.b, 0, 0); mg.clearRect(0, 0, cu.W, cu.H); mg.drawImage(h.m, 0, 0); cu.fills = h.f; cu.upscaled = h.u; drawOv(); paintTools();
    }
    function undo() { var h = cu.hist.pop(); if (!h) return; cu.redo.push({ b: copyOf(base), m: copyOf(mask), f: cu.fills, u: cu.upscaled }); restore(h); cu.lastFind = null; }
    function redo() { var h = cu.redo.pop(); if (!h) return; cu.hist.push({ b: copyOf(base), m: copyOf(mask), f: cu.fills, u: cu.upscaled }); restore(h); }
    function fitZ() { return Math.min((view.clientWidth - 24) / cu.W, (view.clientHeight - 24) / cu.H); }
    function setZoom(z, fx, fy) {
      fx = fx == null ? 0.5 : fx; fy = fy == null ? 0.5 : fy;
      var axp = (view.scrollLeft + view.clientWidth * fx) / (cu.W * cu.zoom), ayp = (view.scrollTop + view.clientHeight * fy) / (cu.H * cu.zoom);
      cu.zoom = Math.max(0.05, Math.min(8, z)); box.style.width = Math.round(cu.W * cu.zoom) + 'px'; box.style.height = Math.round(cu.H * cu.zoom) + 'px';
      view.scrollLeft = axp * cu.W * cu.zoom - view.clientWidth * fx; view.scrollTop = ayp * cu.H * cu.zoom - view.clientHeight * fy;
      q('[data-zv]').textContent = Math.round(cu.zoom * 100) + '%';
    }
    function setSize(w, h) {
      cu.W = w; cu.H = h;
      [base, mask, ov].forEach(function (c) { c.width = w; c.height = h; });
      setZoom(fitZ());
    }
    function maskBox() {
      var md = mg.getImageData(0, 0, cu.W, cu.H).data, x0 = cu.W, y0 = cu.H, x1 = -1, y1 = -1;
      for (var y = 0; y < cu.H; y++) for (var x = 0; x < cu.W; x++) if (md[(y * cu.W + x) * 4 + 3] > 127) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    }
    function grow(n) { var t = mk(cu.W, cu.H), tg = t.getContext('2d'); for (var dx = -n; dx <= n; dx++) for (var dy = -n; dy <= n; dy++) if (dx * dx + dy * dy <= n * n) tg.drawImage(mask, dx, dy); mg.drawImage(t, 0, 0); }
    function found(txt) { q('[data-found]').textContent = txt || ''; }
    function doFind(rect, again) {
      if (again && cu.lastFind) { mg.clearRect(0, 0, cu.W, cu.H); mg.drawImage(cu.lastFind.before, 0, 0); }
      else { snap(); cu.lastFind = { rect: rect, before: copyOf(mask) }; }
      var r = findMarks(base, rect, cu.sens);
      if (r && r.pixels) { mg.drawImage(r.canvas, r.x, r.y); found(r.marks + ' mark' + (r.marks === 1 ? '' : 's') + ' found. Brush adds a bit; ⌥ + brush takes one off.'); }
      else found('Nothing stands out in that box. Move the slider right, or use Brush.');
      drawOv();
    }
    function wand(p) {
      var bd = bg.getImageData(0, 0, cu.W, cu.H).data, md = mg.getImageData(0, 0, cu.W, cu.H), mdd = md.data, W = cu.W, H = cu.H, sx = Math.floor(p.x), sy = Math.floor(p.y);
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) return;
      var o0 = (sy * W + sx) * 4, c = [bd[o0], bd[o0 + 1], bd[o0 + 2]], seen = new Uint8Array(W * H), st = [sy * W + sx], tol = HC.cu.wandTol; seen[sy * W + sx] = 1;
      while (st.length) { var qq = st.pop(), qx = qq % W, qy = (qq - qx) / W, o = qq * 4;
        if (Math.abs(bd[o] - c[0]) > tol || Math.abs(bd[o + 1] - c[1]) > tol || Math.abs(bd[o + 2] - c[2]) > tol) continue;
        mdd[o] = mdd[o + 1] = mdd[o + 2] = mdd[o + 3] = 255;
        if (qx > 0 && !seen[qq - 1]) { seen[qq - 1] = 1; st.push(qq - 1); } if (qx < W - 1 && !seen[qq + 1]) { seen[qq + 1] = 1; st.push(qq + 1); }
        if (qy > 0 && !seen[qq - W]) { seen[qq - W] = 1; st.push(qq - W); } if (qy < H - 1 && !seen[qq + W]) { seen[qq + W] = 1; st.push(qq + W); } }
      mg.putImageData(md, 0, 0);
    }
    function afterFill() { mg.clearRect(0, 0, cu.W, cu.H); cu.fills++; cu.lastFind = null; found(''); drawOv(); paintTools(); }
    function fillAround() {
      var b = maskBox(); if (!b) { toast('Mark something first: find, brush, box or a colour.', 'err'); return; }
      if (b.w * b.h > HC.cu.aroundMax) { toast('That is a large area: AI fill will do it better.', 'err'); return; }
      snap(); grow(1); b = maskBox();
      var W = cu.W, H = cu.H, x0 = Math.max(0, b.x - 2), y0 = Math.max(0, b.y - 2), w = Math.min(W, b.x + b.w + 2) - x0, h = Math.min(H, b.y + b.h + 2) - y0;
      var im = bg.getImageData(x0, y0, w, h), d = im.data, md = mg.getImageData(x0, y0, w, h).data, known = new Uint8Array(w * h), i, todo = 0;
      for (i = 0; i < w * h; i++) { known[i] = md[i * 4 + 3] > 127 ? 0 : 1; if (!known[i]) todo++; }
      var guard = 0;
      while (todo > 0 && guard++ < 2000) {
        var next = [];
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var qq = y * w + x; if (known[qq]) continue; var r = 0, g = 0, bl = 0, n = 0;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var xx = x + dx, yy = y + dy; if ((dx || dy) && xx >= 0 && yy >= 0 && xx < w && yy < h && known[yy * w + xx]) { var o = (yy * w + xx) * 4; r += d[o]; g += d[o + 1]; bl += d[o + 2]; n++; } }
          if (n) next.push(qq, r / n, g / n, bl / n); }
        if (!next.length) break;
        for (i = 0; i < next.length; i += 4) { var oo = next[i] * 4; d[oo] = next[i + 1]; d[oo + 1] = next[i + 2]; d[oo + 2] = next[i + 3]; d[oo + 3] = 255; known[next[i]] = 1; todo--; }
      }
      bg.putImageData(im, x0, y0); afterFill();
    }
    function busy(on, txt) { cu.busy = on; q('[data-stat]').textContent = txt || ''; paintTools(); }
    function aiFill() {
      var b = maskBox(); if (!b) { toast('Mark something first: find, brush, box or a colour.', 'err'); return; }
      snap(); grow(2); b = maskBox();
      var W = cu.W, H = cu.H, pad = Math.max(48, Math.round(Math.max(b.w, b.h) * 0.5)), rx = Math.max(0, b.x - pad), ry = Math.max(0, b.y - pad), rw = Math.min(W, b.x + b.w + pad) - rx, rh = Math.min(H, b.y + b.h + pad) - ry;
      var need = function (lo, len, full) { var want = Math.min(HC.cu.aiMin, full); if (len >= want) return [lo, len]; var nlo = Math.max(0, lo - Math.ceil((want - len) / 2)); if (nlo + want > full) nlo = full - want; return [nlo, want]; };
      var nx = need(rx, rw, W), ny = need(ry, rh, H); rx = nx[0]; rw = nx[1]; ry = ny[0]; rh = ny[1];
      var k = Math.min(HC.cu.aiMax / Math.max(rw, rh), Math.max(1, HC.cu.aiMin / Math.min(rw, rh))), sw = Math.max(HC.cu.aiMin, Math.round(rw * k)), sh = Math.max(HC.cu.aiMin, Math.round(rh * k));
      var ic = mk(sw, sh); ic.getContext('2d').drawImage(base, rx, ry, rw, rh, 0, 0, sw, sh);
      var mc = mk(sw, sh), mcg = mc.getContext('2d'); mcg.fillStyle = '#000'; mcg.fillRect(0, 0, sw, sh);
      var mw = mk(sw, sh), mwg = mw.getContext('2d'); mwg.drawImage(mask, rx, ry, rw, rh, 0, 0, sw, sh); mwg.globalCompositeOperation = 'source-in'; mwg.fillStyle = '#fff'; mwg.fillRect(0, 0, sw, sh); mcg.drawImage(mw, 0, 0);
      var t0 = Date.now(), tick = setInterval(function () { q('[data-stat]').textContent = 'AI fill… ' + Math.round((Date.now() - t0) / 1000) + 's'; }, 500);
      busy(true, 'AI fill…');
      var stop = function (msg) { clearInterval(tick); busy(false, ''); if (msg) { undo(); toast('AI fill did not work: ' + msg + ' Nothing changed.', 'err'); } };
      fetch(fluxUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'fill', image: ic.toDataURL('image/png'), mask: mc.toDataURL('image/png') }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.url) throw new Error((j && j.error) || 'nothing came back.');
          return loadImg(j.url).then(function (im) {
            if (!im) throw new Error('the filled picture would not load.');
            var t = mk(rw, rh), tg = t.getContext('2d'); tg.drawImage(im, 0, 0, rw, rh);
            var fm = mk(rw, rh), fg = fm.getContext('2d'); if ('filter' in fg) fg.filter = 'blur(1.5px)'; fg.drawImage(mask, rx, ry, rw, rh, 0, 0, rw, rh);
            tg.globalCompositeOperation = 'destination-in'; tg.drawImage(fm, 0, 0); bg.drawImage(t, rx, ry); stop(); afterFill();
          });
        }).catch(function (e) { stop(aiErr((e && e.message) || 'the fill service could not be reached.')); });
    }
    function upscale() {
      if (cu.upscaled || Math.max(cu.W, cu.H) >= HC.up.under) return;
      var t0 = Date.now(), tick = setInterval(function () { q('[data-stat]').textContent = 'Upscaling… ' + Math.round((Date.now() - t0) / 1000) + 's'; }, 500);
      busy(true, 'Upscaling…');
      var fail = function (m) { clearInterval(tick); busy(false, ''); toast('Upscale did not work: ' + m + ' Nothing changed.', 'err'); };
      var ctx = { source_surface: 'asf-photo-cleanup' };
      var post = function (body) { return fetch(upscaleUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); }); };
      var finish = function (j) {
        var url = j && j.upscaled && j.upscaled.url;
        if (!url) { fail('the upscale service sent no picture.'); return; }
        loadImg(url).then(function (im) {
          if (!im) { fail('the upscaled picture would not load.'); return; }
          clearInterval(tick); snap();
          setSize(im.naturalWidth, im.naturalHeight); bg.drawImage(im, 0, 0); mg.clearRect(0, 0, cu.W, cu.H);
          cu.upscaled = HC.up.scale; cu.lastFind = null; drawOv(); busy(false, ''); toast('Upscaled to ' + cu.W + ' × ' + cu.H + '.', 'success');
        });
      };
      var poll = function (id) {
        if (Date.now() - t0 > HC.up.capMs) { fail('it took more than 3 minutes (job ' + id + ').'); return; }
        post({ mode: 'poll', vendor_request_id: id, context: ctx }).then(function (x) {
          if (!x.ok || !x.j || x.j.ok !== true) { fail((x.j && x.j.error && x.j.error.message) || 'the upscale service refused.'); return; }
          if (x.j.phase === 'processing') { setTimeout(function () { poll(id); }, HC.up.pollMs); return; }
          finish(x.j);
        }, function () { setTimeout(function () { poll(id); }, HC.up.pollMs); });
      };
      var data; try { data = base.toDataURL('image/png'); } catch (e) { fail('the browser may not export this photo.'); return; }
      post({ mode: 'submit', source: { type: 'base64', data: data }, scale: HC.up.scale, face_restore: false, context: ctx }).then(function (x) {
        if (!x.ok || !x.j || x.j.ok !== true) { fail((x.j && x.j.error && x.j.error.message) || 'the upscale service refused.'); return; }
        if (x.j.phase === 'submitted' && x.j.vendor_request_id) { setTimeout(function () { poll(x.j.vendor_request_id); }, HC.up.pollMs); return; }
        finish(x.j);
      }, function (e) { fail((e && e.message) || 'the upscale service could not be reached.'); });
    }
    function steps(list) {
      var host = q('[data-steps]'); q('[data-prog]').hidden = false;
      host.innerHTML = list.map(function (s) { return '<div class="ixcu-pstep"><i></i><span>' + esc(s) + '</span></div>'; }).join('');
      var els = host.querySelectorAll('.ixcu-pstep');
      return { run: function (i) { els[i].className = 'ixcu-pstep run'; }, done: function (i) { els[i].className = 'ixcu-pstep done'; }, fail: function (i) { els[i].className = 'ixcu-pstep bad'; }, close: function () { q('[data-prog]').hidden = true; } };
    }
    function save() {
      if (cu.busy || !(cu.fills || cu.upscaled)) return;
      var name = String(ph.name || 'photo').replace(/\.[a-z0-9]+$/i, '') + ' (cleaned).jpg';
      var recipe = { v: 1, cleanup: { from: ph.id || '', fills: cu.fills, upscaled: cu.upscaled || null } }, recipeRaw = JSON.stringify(recipe);
      var sp = steps(['Making the picture', 'Uploading it', 'Making its MEDIA row']), up;
      busy(true, 'Saving…'); sp.run(0);
      toBlob(base).then(function (blob) { sp.done(0); sp.run(1); return upload(blob, name); })
        .then(function (u) { up = u; sp.done(1); sp.run(2); return mediaRow(u, { name: name, articleId: o.articleId || '', alt: ph.alt || '', caption: ph.caption || '', recipeRaw: recipeRaw }); })
        .then(function (row) {
          sp.done(2);
          var res = { mediaId: row.mediaId, url: up.cdnUrl, name: name, alt: ph.alt || '', caption: ph.caption || '', recipe: recipe, w: cu.W, h: cu.H };
          close(); if (o.onSaved) o.onSaved(res);
        })
        .catch(function (e) {
          var i = [0, 1, 2].filter(function (k) { return q('[data-steps]').children[k].className.indexOf('run') > -1; })[0];
          if (i != null) sp.fail(i);
          setTimeout(sp.close, 1600); busy(false, '');
          toast('The cleaned copy was NOT saved: ' + ((e && e.message) || e) + ' The original photo is unchanged.', 'err');
        });
    }
    function close() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); document.removeEventListener('keydown', key, true); window.removeEventListener('resize', onResize); root.remove(); document.documentElement.classList.remove('ixcu-lock'); CUR = null; }
    function edited() { return !!(cu.fills || cu.upscaled); }
    function leave(fn) {
      if (cu.busy) return;
      if (edited() && !q('[data-sure]')) {
        var bar = document.createElement('div'); bar.className = 'ixcu-sure'; bar.setAttribute('data-sure', '');
        bar.innerHTML = '<span>Throw away the clean-up? The original photo is unchanged.</span><button type="button" class="ix-btn ix-btn--secondary" data-cu="sure-no">Keep cleaning</button><button type="button" class="ix-btn ix-btn--primary" data-cu="sure-yes">Throw it away</button>';
        q('.ixcu-mf').appendChild(bar); cu.leaveTo = fn; return;
      }
      close(); fn();
    }

    // pointer work on the picture
    var drag = null;
    function at(ev) { var r = base.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * cu.W, y: (ev.clientY - r.top) / r.height * cu.H }; }
    box.addEventListener('mousedown', function (ev) {
      if (cu.busy || !cu.img || ev.button !== 0) return; ev.preventDefault(); var p = at(ev);
      if (cu.tool === 'wand') { snap(); wand(p); cu.lastFind = null; drawOv(); paintTools(); return; }
      if (cu.tool === 'brush') { snap(); cu.lastFind = null; drag = { p0: p, last: p, erase: ev.altKey }; mg.globalCompositeOperation = ev.altKey ? 'destination-out' : 'source-over'; mg.fillStyle = '#fff'; mg.beginPath(); mg.arc(p.x, p.y, cu.size / 2 / cu.zoom, 0, Math.PI * 2); mg.fill(); mg.globalCompositeOperation = 'source-over'; drawOv(); return; }
      drag = { p0: p, last: p };
    });
    var mm = function (ev) {
      if (!drag) return; var p = at(ev);
      if (cu.tool === 'brush') { mg.globalCompositeOperation = drag.erase ? 'destination-out' : 'source-over'; mg.strokeStyle = '#fff'; mg.lineWidth = cu.size / cu.zoom; mg.lineCap = 'round'; mg.beginPath(); mg.moveTo(drag.last.x, drag.last.y); mg.lineTo(p.x, p.y); mg.stroke(); mg.globalCompositeOperation = 'source-over'; drag.last = p; drawOv(); }
      else { drawOv(); og.setLineDash([6 / cu.zoom, 4 / cu.zoom]); og.strokeStyle = '#2F6BD8'; og.lineWidth = 2 / cu.zoom; og.strokeRect(Math.min(drag.p0.x, p.x), Math.min(drag.p0.y, p.y), Math.abs(p.x - drag.p0.x), Math.abs(p.y - drag.p0.y)); og.setLineDash([]); drag.last = p; }
    };
    var mu = function () {
      if (!drag) return; var a = drag.p0, b = drag.last, d = drag; drag = null;
      var rect = { x: Math.max(0, Math.min(a.x, b.x)), y: Math.max(0, Math.min(a.y, b.y)), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
      if (cu.tool === 'box' && rect.w > 2 && rect.h > 2) { snap(); cu.lastFind = null; mg.fillStyle = '#fff'; mg.fillRect(rect.x, rect.y, rect.w, rect.h); drawOv(); }
      else if (cu.tool === 'find' && rect.w > 4 && rect.h > 4) doFind(rect, false);
      else drawOv();
      if (d) paintTools();
    };
    window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu);
    view.addEventListener('wheel', function (ev) { if (!(ev.ctrlKey || ev.metaKey) || !cu.img) return; ev.preventDefault(); var r = view.getBoundingClientRect(); setZoom(cu.zoom * (ev.deltaY < 0 ? 1.25 : 0.8), (ev.clientX - r.left) / view.clientWidth, (ev.clientY - r.top) / view.clientHeight); }, { passive: false });
    var key = function (ev) {
      if (ev.key === 'Escape') { ev.stopPropagation(); ev.preventDefault(); leave(function () { if (o.onCancel) o.onCancel(); }); }
      else if ((ev.metaKey || ev.ctrlKey) && (ev.key === 'z' || ev.key === 'Z')) { ev.stopPropagation(); ev.preventDefault(); if (cu.busy) return; if (ev.shiftKey) redo(); else undo(); }
    };
    document.addEventListener('keydown', key, true);
    var onResize = function () { if (cu.img) setZoom(Math.min(cu.zoom, fitZ())); };
    window.addEventListener('resize', onResize);
    root.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-cu]'); if (!t || t.disabled) return; ev.preventDefault(); var a = t.getAttribute('data-cu');
      if (a === 'back') { leave(function () { if (o.onBack) o.onBack(); else if (o.onCancel) o.onCancel(); }); return; }
      if (a === 'cancel') { leave(function () { if (o.onCancel) o.onCancel(); }); return; }
      if (a === 'sure-no') { var s = q('[data-sure]'); if (s) s.remove(); return; }
      if (a === 'sure-yes') { var fn = cu.leaveTo || function () {}; close(); fn(); return; }
      if (cu.busy) return;
      if (a === 'tool') { cu.tool = t.getAttribute('data-v'); paintTools(); return; }
      if (a === 'zin' || a === 'zout') { var zs = HC.cu.zooms.concat([fitZ()]).sort(function (p, r) { return p - r; }), i = 0; if (a === 'zin') { while (i < zs.length && zs[i] <= cu.zoom + 1e-3) i++; setZoom(zs[Math.min(zs.length - 1, i)]); } else { i = zs.length - 1; while (i >= 0 && zs[i] >= cu.zoom - 1e-3) i--; setZoom(zs[Math.max(0, i)]); } return; }
      if (a === 'fit') { setZoom(fitZ()); return; }
      if (a === 'undo') { undo(); return; }
      if (a === 'redo') { redo(); return; }
      if (a === 'clearsel') { snap(); mg.clearRect(0, 0, cu.W, cu.H); cu.lastFind = null; found(''); drawOv(); paintTools(); return; }
      if (a === 'reset') { snap(); setSize(orig.width, orig.height); bg.drawImage(orig, 0, 0); mg.clearRect(0, 0, cu.W, cu.H); cu.fills = 0; cu.upscaled = null; cu.lastFind = null; found(''); drawOv(); paintTools(); return; }
      if (a === 'around') { fillAround(); return; }
      if (a === 'ai') { aiFill(); return; }
      if (a === 'upscale') { upscale(); return; }
      if (a === 'save') { save(); return; }
    });
    q('[data-sens]').addEventListener('input', function (ev) { cu.sens = +ev.target.value; if (cu.lastFind && cu.tool === 'find' && !cu.busy) doFind(cu.lastFind.rect, true); });
    q('[data-size]').addEventListener('input', function (ev) { cu.size = +ev.target.value; });
    paintTools();

    var urls = tryUrls(ph.url);
    loadFirst(urls).then(function (got) {
      if (!document.body.contains(root)) return;
      var im = got && got.img;
      if (!im) {
        var host = ''; try { host = new URL(ph.url).host; } catch (e) { host = String(ph.url || '(no address)'); }
        q('[data-wait]').innerHTML = '<b>The photo did not load.</b><br>Tried ' + urls.length + ' address' + (urls.length === 1 ? '' : 'es') + ' at ' + esc(host) + '.' +
          (ucBase(ph.url) ? ' Uploadcare refused every size; try again in a minute.' : ' This photo is not held by Uploadcare, so the browser may not be allowed to change it. Upload the photo again, then try.');
        try { console.warn('[ix-picture-cleanup] no address loaded', urls); } catch (e) {}
        return;
      }
      cu.img = im;
      base = mk(im.naturalWidth, im.naturalHeight); bg = base.getContext('2d'); bg.drawImage(im, 0, 0);
      try { bg.getImageData(0, 0, 1, 1); } catch (e) { q('[data-wait]').textContent = 'This photo is held where the browser may not change it. Upload it again, then try.'; cu.img = null; return; }
      orig = copyOf(base);
      mask = mk(base.width, base.height); mg = mask.getContext('2d');
      ov = mk(base.width, base.height); og = ov.getContext('2d');
      base.className = 'ixcu-img'; ov.className = 'ixcu-ov';
      q('[data-wait]').remove(); box.appendChild(base); box.appendChild(ov);
      cu.W = base.width; cu.H = base.height;
      requestAnimationFrame(function () { setZoom(fitZ()); drawOv(); paintTools(); });
    });
    return { close: close };
  }

  window.IxPictureCleanup = { VERSION: VERSION, FILE: FILE, open: open, isOpen: function () { return !!CUR; }, _findMarks: findMarks };
  try { console.log('[ix-picture-cleanup] ' + FILE + ' ready'); } catch (e) {}
})();
