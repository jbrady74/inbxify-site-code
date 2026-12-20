// ix-celebrate-v1.0.1.js
// ============================================================
// INBXIFY · ix-celebrate · the finish moment, one module for every surface
//
// v1.0.0 (3 Dec 2026, Ad Maker Build S9). Ruled by Jeff on the canvas "Finish moment · confetti and check" (3 Dec):
//   a meaningful finish gets a full-screen moment: confetti falls once, a large green check draws itself, one line
//   says what got done. About 2.6 seconds, then it fades by itself; a click anywhere ends it sooner. No button on it.
//   The page under it is already on its result screen. With "reduce motion" set: the check and the words only.
//   Drawn in CSS (ix-celebrate-v1.0.0.css), no Lottie file and nothing to download.
//   Fires only on a meaningful finish (Jeff, 3 Dec): an ad saved for approval or approved; a proof set sent;
//   the publisher's Submit on his approval page; an issue released on IPP Compile; a newsletter scheduled to send.
//   Never on a draft save or a small edit. Each surface calls it; this file decides nothing about when.
//
// v1.0.1 (20 Dec 2026, Performance Report S6). Jeff, 20 Dec: a finished client report needs a moment that takes the
//   screen and says where to go ("your report is ready, go to it, it is in History too"). play() takes optional
//   actions: [{ label, href } | { label, onClick }], first one the main button. With actions the moment has buttons,
//   does NOT fade by itself and a click on the veil does not close it; a small "Close" link and Escape do. Without
//   actions nothing changes from v1.0.0. The pairing CSS is ix-celebrate-v1.0.1.css.
// USE   IxCelebrate.play({ title: 'Banner saved', sub: 'Got Rubbish · approved for future use' })
//       optional ms (default 2600). Returns nothing. Calling it again while one plays replaces it.
// HARDCODING (provisional): HC-P-AMS9-1 PIECES (60) and the 2600 ms default: product feel, ruled on the canvas.
// ============================================================
(function () {
  'use strict';
  if (window.IxCelebrate) return;
  var VERSION = '1.0.1', FILE = 'ix-celebrate-v' + VERSION + '.js';
  var PIECES = 60, DEFAULT_MS = 2600, TONES = 6;   // HC-P-AMS9-1
  var cur = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function calm() { try { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function end(el) {
    if (!el || !el.parentNode) return;
    clearTimeout(el._t1); clearTimeout(el._t2);
    el.classList.add('ix-cel--out');
    el._t2 = setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (cur === el) cur = null; }, 320);
  }
  function play(o) {
    o = o || {};
    if (cur) { clearTimeout(cur._t1); clearTimeout(cur._t2); if (cur.parentNode) cur.parentNode.removeChild(cur); cur = null; }
    var bits = '';
    if (!calm()) for (var i = 0; i < PIECES; i++) {
      var left = (i * 37) % 100, delay = ((i * 53) % 40) / 100, dx = ((i * 29) % 160) - 80, r = 360 + (i * 47) % 540;
      bits += '<i class="ix-cel-bit t' + (i % TONES) + (i % 3 === 0 ? ' dot' : '') + '" style="left:' + left + '%;animation-delay:' + delay + 's;--ix-cel-dx:' + dx + 'px;--ix-cel-r:' + r + 'deg"></i>';
    }
    var el = document.createElement('div');
    el.className = 'ix-cel';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<div class="ix-cel-veil"></div><div class="ix-cel-bits" aria-hidden="true">' + bits + '</div>' +
      '<div class="ix-cel-mid"><svg class="ix-cel-ring" width="132" height="132" viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="62"></circle><path class="ix-cel-tick" d="M38 68 L58 88 L96 46"></path></svg>' +
      (o.title ? '<div class="ix-cel-title">' + esc(o.title) + '</div>' : '') + (o.sub ? '<div class="ix-cel-sub">' + esc(o.sub) + '</div>' : '') + '</div>';
    var acts = (o.actions || []).filter(function (a) { return a && a.label; });   // v1.0.1
    if (acts.length) {
      var mid = el.querySelector('.ix-cel-mid'), row = document.createElement('div');
      row.className = 'ix-cel-acts';
      acts.forEach(function (a, i) {
        var b = document.createElement(a.href ? 'a' : 'button');
        b.className = 'ix-cel-act' + (i === 0 ? ' ix-cel-act--main' : '');
        b.textContent = a.label;
        if (a.href) { b.href = a.href; b.target = '_blank'; b.rel = 'noopener'; } else b.type = 'button';
        b.addEventListener('click', function (ev) { ev.stopPropagation(); if (a.onClick) try { a.onClick(); } catch (e) { console.warn('[ix-celebrate]', e); } end(el); });
        row.appendChild(b);
      });
      mid.appendChild(row);
      var x = document.createElement('button'); x.type = 'button'; x.className = 'ix-cel-close'; x.textContent = 'Close';
      x.addEventListener('click', function (ev) { ev.stopPropagation(); end(el); });
      mid.appendChild(x);
      el.classList.add('ix-cel--acts');
      var key = function (ev) { if (ev.key === 'Escape') { document.removeEventListener('keydown', key); end(el); } };
      document.addEventListener('keydown', key);
      document.body.appendChild(el);
      cur = el;
      setTimeout(function () { var m = row.querySelector('.ix-cel-act'); if (m) try { m.focus(); } catch (e) {} }, 700);
      return;
    }
    el.addEventListener('click', function () { end(el); });
    document.body.appendChild(el);
    cur = el;
    el._t1 = setTimeout(function () { end(el); }, +o.ms > 0 ? +o.ms : DEFAULT_MS);
  }
  window.IxCelebrate = { version: VERSION, file: FILE, play: play, stop: function () { end(cur); } };
})();
