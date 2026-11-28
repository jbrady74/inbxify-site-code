/* ix-ad-thumb-v1.0.3.js
   ─────────────────────────────────────────────────────────────────────────────
   v1.0.3 (28 Nov 2026, Ad Maker Build S6) — THE SLOT GROWS to 160 × 88 (Jeff: "picture should grow a bit"). CSS v1.0.3 matches.
   v1.0.2 (28 Nov 2026, Ad Maker Build S6) — A TRUE THUMBNAIL OF THE AD (Jeff: grey bars are "unacceptable").
     A caller may pass the ad's own markup (o.live = { html, w }): the real card, drawn at its real width w and
     scaled down into the slot, so the thumbnail is the ad itself in miniature (Ad Maker passes the same Find card
     the Write screen shows, with the draft's own words). The drawn text card and grey bars are only a fallback for
     a caller that passes no markup. IxAdThumb.fit(root) then scales each card to show whole (call after insertion).
   v1.0.1 (28 Nov 2026, Ad Maker Build S6) — the thumbnail carries ix-own, so the T-A page's white wildcard
     (title-admin-page-design, section.publisher-wrapper *) leaves its grey bars and frames alone. CSS v1.0.1 = v1.0.0.
   v1.0.0 (28 Nov 2026, Ad Maker Build S6) — EVERY AD THUMBNAIL IN ITS OWN SHAPE, NEVER BLANK.

   Jeff (28 Nov): the small picture on a Task list row must show the ad as what it is — a text ad as a text ad, a
   splash upright, a sidebar near-square, a banner wide — whether or not Canva made it. A row picture used to be a
   banner-shaped box that stayed white when there was no picture (every text ad, every job not yet in Canva).

   One drawer for all of them (UX-027). Every thumbnail sits in the same fixed slot (UX-030: a repeated element has
   one size); inside it a frame at the shape's own proportions:
     · banner, sidebar, splash: the frame is sized from the shape's width and height (TA_CONFIG.elementTypes.ads,
       read by the caller and passed as dims), the picture fitted inside it whole. No picture yet: the empty frame
       in that shape with the shape code (BA, SB, SPL), never a blank box.
     · text: a small Find card drawn from the words (business, title, meta line); with no words yet, the card's
       lines are shown as grey bars, so it still reads as a text ad.
     · no shape yet: a dashed slot reading "No shape".

     IxAdThumb.html({ shape: 'banner'|'sidebar'|'splash'|'text'|'', src: url, dims: { w, h },
                      text: { title, text, meta }, biz: 'Bfree Boutique', code: 'BA', alt: '' })

   NEEDS: ix-ad-thumb-v1.0.3.css; ix-tokens v1.0.6.
   HARDCODING (provisional, numbered at close): HC-P-AMS6-13 the slot size (160 × 88 since v1.0.3, in the CSS and SLOT below,
   kept equal) and the words "No shape" / "not made yet".
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  if (window.IxAdThumb) return;
  var VERSION = '1.0.3';
  var SLOT = { w: 160, h: 88 };   // HC-P-AMS6-13 · equal to .ix-ad-thumb in the CSS
  var WORDS = { noShape: 'No shape', notMade: 'not made yet' };
  var CODES = { banner: 'BA', sidebar: 'SB', splash: 'SPL', text: 'TXA' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function frame(d) {   // the largest box at the shape's proportions that fits the slot
    if (!d || !(d.w > 0 && d.h > 0)) return { w: SLOT.w, h: SLOT.h };
    var k = Math.min(SLOT.w / d.w, SLOT.h / d.h);
    return { w: Math.max(8, Math.round(d.w * k)), h: Math.max(8, Math.round(d.h * k)) };
  }
  function html(o) {
    o = o || {};
    var sh = o.shape || '', code = o.code || CODES[sh] || '';
    if (!sh && !o.src && !o.imgAttrs) return '<span class="ix-ad-thumb ix-own is-none"><span class="ix-at-empty">' + WORDS.noShape + '</span></span>';
    if (o.live && o.live.html && o.live.w > 0) {   // v1.0.2: the ad's own markup, scaled down whole
      var k = SLOT.w / o.live.w;
      return '<span class="ix-ad-thumb ix-own is-live" data-shape="' + esc(sh) + '"><span class="ix-at-live" style="width:' + o.live.w + 'px;transform:scale(' + k.toFixed(4) + ')">' + o.live.html + '</span></span>';
    }
    if (sh === 'text') {
      var t = o.text || {}, has = !!(t.title || t.text);
      return '<span class="ix-ad-thumb ix-own is-text" title="' + esc(t.title || o.alt || '') + '"><span class="ix-at-card">' +
        '<span class="eb">' + esc(o.biz || code) + '</span>' +
        (has ? '<b>' + esc(t.title || '') + '</b><span class="tx">' + esc(t.text || '') + '</span>' + (t.meta ? '<span class="mt">' + esc(t.meta) + '</span>' : '')
             : '<span class="bar w1"></span><span class="bar w2"></span><span class="bar w3"></span>') +
        '</span></span>';
    }
    var f = frame(o.dims), st = ' style="width:' + f.w + 'px;height:' + f.h + 'px"';
    // o.imgAttrs: a caller that fills the picture later (e.g. In Canva rows, ix-canva PNG) passes its own attributes;
    // until the picture arrives (or if it never does) the shape code shows in the frame, never a blank box.
    var img = (o.src || o.imgAttrs) ? '<img' + (o.src ? ' src="' + esc(o.src) + '"' : '') + ' alt="' + esc(o.alt || '') + '"' + (o.imgAttrs || '') + '>' : '';
    return '<span class="ix-ad-thumb ix-own is-' + esc(sh) + '"><span class="ix-at-frame"' + st + '>' +
      '<span class="ix-at-code">' + esc(code) + '<small>' + WORDS.notMade + '</small></span>' + img +
      '</span></span>';
  }
  function fit(root) {   // v1.0.2: once on the page, scale each live card so the WHOLE card shows (a long blurb is taller), centred
    var els = (root || document).querySelectorAll('.ix-ad-thumb.is-live .ix-at-live');
    Array.prototype.forEach.call(els, function (el) {
      var w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
      var k = Math.min(SLOT.w / w, SLOT.h / h);
      el.style.transform = 'scale(' + k.toFixed(4) + ')'; el.style.left = Math.max(0, Math.round((SLOT.w - w * k) / 2)) + 'px';
    });
  }
  window.IxAdThumb = { VERSION: VERSION, html: html, fit: fit, slot: SLOT };
})();
