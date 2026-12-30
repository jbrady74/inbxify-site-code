// quill-shelf-v1.0.0.js
// ============================================================
// INBXIFY — Quill · LIBRARY and SETTINGS: what every publisher shares
//
// v1.0.0 (30 Dec 2026, Quill Reorganization S1). Jeff approved the mockup "Proposed Quill" (30 Dec).
//   · LIBRARY: deck templates and the demo (quill-templates › Decks), FAQs and vendor lists (quill-prospecting). Vendor lists is
//     where a vendor's file is loaded, replaced and managed, with Find zips and Groups beside it (Jeff, 30 Dec, voice).
//   · SETTINGS: pricing model and sales steps (quill-templates), prospecting rules (quill-prospecting), order form prices
//     (quill-launch), every title's domain (quill-onboarding).
//   · NOTHING IS COPIED. Each tool is drawn once by its own file; QuillShell.part (quill-home v2.1.0) moves its box here. Its own
//     title and tabs are hidden while it sits here (quill-shelf-v1.0.0.css, .qp-embed), so it keeps its state and its save rail.
//   · The list on the left and the panel on the right are the same on a publisher's page (quill-prospecting v1.1.0): .qsh-*.
//   Companions: quill-shelf-v1.0.0.css, quill-home v2.1.0. No Worker, no Make scenario of its own.
//   HARDCODING (provisional): HC-P-QRO-3 the two lists (TABS): names, words and order.
// ============================================================
(function () {
  'use strict';
  var FILE = 'quill-shelf-v1.0.0.js', VERSION = '1.0.0';
  var TABS = {                                                                                                  // HC-P-QRO-3
    library: { title: 'Library', blurb: 'What every publisher shares: deck templates and the demo, FAQs, and vendor lists. A vendor list is loaded, replaced and managed here; a publisher’s Coverage picks from it.', items: [
      { k: 'decks', name: 'Deck templates', from: 'templates', sub: 'decks' },
      { k: 'faqs', name: 'FAQs', from: 'prospecting', sub: 'faqs' },
      { k: 'lists', name: 'Vendor lists', from: 'prospecting', sub: 'vendors' }] },
    settings: { title: 'Settings', blurb: 'Rules that apply to every publisher. A publisher’s own numbers are on its Proposal tab.', items: [
      { k: 'pricing', name: 'Pricing model', from: 'templates', sub: 'assumptions' },
      { k: 'offer', name: 'Order form prices', draw: function (el) { if (window.QuillLaunch) window.QuillLaunch.prices(el); else el.textContent = 'quill-launch is not loaded on this page.'; } },
      { k: 'rules', name: 'Prospecting rules', from: 'prospecting', sub: 'assume' },
      { k: 'steps', name: 'Sales steps', from: 'templates', sub: 'steps' },
      { k: 'domains', name: 'Title domains', from: 'onboarding', sub: 'domains' }] }
  };
  var S = { open: { library: 'decks', settings: 'pricing' }, el: {} };
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  Object.keys(TABS).forEach(function (key) {
    var draw = function (panel) { drawTab(key, panel); }, show = function () { place(key); };
    if (window.QuillShell && window.QuillShell.register) window.QuillShell.register(key, draw, show);
    else (window.QUILL_TABS = window.QUILL_TABS || []).push({ key: key, draw: draw, show: show });
  });

  function drawTab(key, panel) {
    var T = TABS[key]; S.el[key] = panel;
    panel.innerHTML = '<div class="ps-titlerow"><h1>' + esc(T.title) + '</h1>' + badge(T) + '<span class="sp"></span></div>' +
      '<div class="qsh-grid"><nav class="qsh-rail" aria-label="' + esc(T.title) + '">' + T.items.map(function (i) {
        return '<button type="button" data-qsh="' + i.k + '">' + esc(i.name) + '</button>'; }).join('') + '</nav>' +
      '<section class="qsh-panel"><h2 class="qsh-h"></h2><div class="qsh-slot"></div></section></div>';
    panel.querySelector('.qsh-rail').addEventListener('click', function (e) {
      var b = e.target.closest('[data-qsh]'); if (!b) return; S.open[key] = b.getAttribute('data-qsh'); place(key); window.scrollTo(0, 0);
    });
  }
  function place(key) {                          // bring the tool here, open on its screen
    var panel = S.el[key], T = TABS[key]; if (!panel) return;
    var it = T.items.filter(function (i) { return i.k === S.open[key]; })[0] || T.items[0], slot = panel.querySelector('.qsh-slot');
    panel.querySelectorAll('[data-qsh]').forEach(function (b) { var on = b.getAttribute('data-qsh') === it.k; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    panel.querySelector('.qsh-h').textContent = it.name;
    var own = slot.querySelector('.qsh-own'); if (own) own.remove();
    slot.querySelectorAll('.qp-part').forEach(function (p) { p.hidden = true; });
    if (it.draw) { own = document.createElement('div'); own.className = 'qsh-own'; slot.appendChild(own); it.draw(own); return; }
    var box = window.QuillShell.part(it.from, slot);
    if (!box) { own = document.createElement('div'); own.className = 'qsh-own'; own.textContent = 'This tool’s file (quill-' + it.from + ') is not loaded on this page.'; slot.appendChild(own); return; }
    box.hidden = false;
    if (it.from === 'prospecting') { if (window.QuillPublishers) window.QuillPublishers.mode('shelf', it.sub); }
    else if (it.from === 'onboarding') { if (window.QuillOnboarding) window.QuillOnboarding.show(it.sub, null); }
    else { var b = box.querySelector('.qpf-tabs [data-sub="' + it.sub + '"]'); if (b) b.click(); }
  }
  function badge(T) {
    if (!window.IxInfo || !window.IxInfo.badge) return '';
    return window.IxInfo.badge({ file: FILE, version: VERSION, title: 'Quill · ' + T.title, blurb: T.blurb, heading: 'Pathways',
      scenarios: [{ name: 'None of its own', note: 'each tool’s own badge, at the top right of its panel, lists what it calls' }],
      companions: 'quill-shelf-v1.0.0.css · quill-home v2.1.0 · quill-templates v1.0.9 · quill-prospecting v1.1.0 · quill-onboarding v1.1.0 · quill-launch v1.0.0' });
  }
})();
