// ix-adform-v1.0.0.js
// ============================================================
// INBXIFY · ix-adform · the parts every advertiser-facing form shares
//
// v1.0.0 (5 Dec 2026, Ad Maker Build S11d · Send us your pictures). Ruled (Jeff, 5 Dec): every advertiser-facing form shares
//   one set of parts (the header with the publisher's logo, colours, the instructions box, the finish moment), so publisher
//   branding (header, colours, the publisher's picture, more instructions) can be added later in one place. First user:
//   ix-pictures-page. The review page (ps-review) moves onto these when it is next bumped.
//   Words on these forms speak of the publisher (person and company), never inbxify (ruled 3 Dec on the review page).
//
// USE (every part answers an HTML string; the page puts them together and wires its own clicks)
//   IxAdForm.root(el)                                  → adds the .ixaf class (the colours and type)
//   IxAdForm.theme(el, { main, accent })               → a publisher's own colours, when they are kept (not yet: a hook)
//   IxAdForm.header(pub, { powered, inbxifyLogo })     → the publisher's logo, else its name, and a hairline.
//                                                        pub: { company, logo }. powered: false on pages that speak only of the publisher.
//   IxAdForm.title(h1, sub)                            → the page's title and the line under it
//   IxAdForm.help(kick, body, more)                    → the instructions box; more = the publisher's own words, when he has some
//   IxAdForm.section({ n, title, note, aside, body, id, labelFor })  → "1 · Add your files"; note in plain type after the title
//   IxAdForm.state(kind, text)                         → the one-line status: 'need' (red open circle), 'ok' (green check), 'quiet'
//   IxAdForm.end({ icon, h, lines: [], small, action }) → the short centred end card (thank you, link off, link not ours)
//   IxAdForm.finish(title, sub)                        → the finish moment (ix-celebrate), only on a meaningful finish
//   IxAdForm.esc(s), IxAdForm.fill(t, o)
// NEEDS: ix-adform-v1.0.0.css; ix-celebrate (v1.0.0 or later) for finish(); fonts Newsreader, Josefin Sans, Sen.
// HARDCODING: none (every word comes from the page that calls).
// ============================================================
(function () {
  'use strict';
  if (window.IxAdForm) return;
  var VERSION = '1.0.0', FILE = 'ix-adform-v' + VERSION + '.js';
  var NEED = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6"/></svg>';
  var OK = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
  var CHECK = '<svg width="56" height="56" viewBox="0 0 56 56" fill="none" role="img" aria-label="Done"><circle cx="28" cy="28" r="26" stroke="currentColor" stroke-width="3"/><path d="M17 29l7 7 15-16" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function hex(v) { var m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i); return m ? '#' + m[1] : ''; }

  function root(el) { if (el) el.classList.add('ixaf'); return el; }
  function theme(el, c) {   // a hook for the publisher's own colours; nothing calls it with values yet
    if (!el || !c) return; var m = hex(c.main), a = hex(c.accent);
    if (m) el.style.setProperty('--af-btn', m); if (a) el.style.setProperty('--af-gold', a);
  }
  function header(pub, o) {
    pub = pub || {}; o = o || {};
    var plate = pub.logo ? '<img src="' + esc(pub.logo) + '" alt="' + esc(pub.company || '') + '">' : '<span class="ixaf-coname">' + esc(pub.company || '') + '</span>';
    var powered = o.powered ? '<div class="ixaf-powered">Powered by' + (o.inbxifyLogo ? ' <img src="' + esc(o.inbxifyLogo) + '" alt="inbxify">' : ' inbxify') + '</div>' : '';
    return '<header class="ixaf-head"><div class="ixaf-plate">' + plate + '</div><div class="ixaf-hair"></div>' + powered + '</header>';
  }
  function title(h1, sub) { return '<h1 class="ixaf-h1">' + esc(h1) + '</h1>' + (sub ? '<p class="ixaf-sub">' + esc(sub) + '</p>' : ''); }
  function help(kick, body, more) {
    return '<div class="ixaf-help">' + (kick ? '<span class="ixaf-kick">' + esc(kick) + '</span>' : '') + esc(body) + (more ? '<div class="ixaf-help-more">' + esc(more) + '</div>' : '') + '</div>';
  }
  function section(o) {
    var t = (o.n ? o.n + ' · ' : '') + (o.title || '');
    var head = o.labelFor ? '<label class="ixaf-sect" for="' + esc(o.labelFor) + '">' + esc(t) + (o.note ? '<small>' + esc(o.note) + '</small>' : '') + '</label>'
      : '<span class="ixaf-sect">' + esc(t) + (o.note ? '<small>' + esc(o.note) + '</small>' : '') + '</span>';
    return '<section class="ixaf-sec"' + (o.id ? ' id="' + esc(o.id) + '"' : '') + '><div class="ixaf-sech">' + head + (o.aside ? '<span class="ixaf-aside">' + esc(o.aside) + '</span>' : '') + '</div>' + (o.body || '') + '</section>';
  }
  function state(kind, text) { return '<span class="ixaf-state' + (kind === 'ok' ? ' ok' : kind === 'quiet' ? ' quiet' : '') + '" role="status">' + (kind === 'ok' ? OK : kind === 'quiet' ? '' : NEED) + esc(text) + '</span>'; }
  function end(o) {
    o = o || {};
    return '<div class="ixaf-end">' + (o.icon === 'check' ? '<span style="color:var(--af-ok)">' + CHECK + '</span>' : '') + '<h2>' + esc(o.h || '') + '</h2>' +
      (o.lines || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + (o.small ? '<p class="small">' + esc(o.small) + '</p>' : '') + (o.action || '') + '</div>';
  }
  function finish(t, sub) { try { if (window.IxCelebrate && window.IxCelebrate.play) window.IxCelebrate.play({ title: t, sub: sub || '' }); } catch (e) {} }

  window.IxAdForm = { version: VERSION, file: FILE, root: root, theme: theme, header: header, title: title, help: help, section: section, state: state, end: end, finish: finish, esc: esc, fill: fill };
})();
