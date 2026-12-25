// quill-demos-v1.0.0.js
// ============================================================
// INBXIFY — Quill · THE DEMOS: web pages shown in a meeting beside the decks
//
// v1.0.0 (25 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 25 Dec (voice): "this page has to be available … either in the
//   template for Quill, or it needs to be within each prospect". Both:
//   · Templates › Decks: a card under the decks (QuillDemos.html('card')).
//   · Every prospect's Decks tab: a row under its decks (QuillDemos.html('row')). For now each prospect shows the same sample.
//   · Open demo opens the page; Copy link copies an address a publisher can open without signing in.
//   · WHAT IS LIVE is read from the published list (demo/current.json, tools/build-demos.mjs), never typed here: name, version
//     and date are the live page's own. If the list cannot be read it says so, and offers no link.
//   USED BY quill-templates v1.0.9 and quill-decks v1.2.2. Companion CSS: quill-demos-v1.0.0.css. No Worker, no Make scenario.
//   HARDCODING (provisional): HC-P-QPD1-22 the public address of the demos (QUILL_CONFIG.demoUrl overrides).
// ============================================================
(function () {
  'use strict';
  var URL0 = String((window.QUILL_CONFIG || {}).demoUrl || 'https://jbrady74.github.io/inbxify-site-code/demo').replace(/\/+$/, '');   // HC-P-QPD1-22
  var S = { list: null, err: '', busy: false };
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function day(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m[2] - 1] + ' ' + Number(m[3]) + ', ' + m[1] : ''; }
  function load() {
    if (S.busy) return; S.busy = true; S.err = '';
    fetch(URL0 + '/current.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status === 404 ? 'no demo is published yet' : 'HTTP ' + r.status); return r.json(); })
      .then(function (j) { S.list = (Array.isArray(j) ? j : []).filter(function (d) { return /^[a-z0-9-]+$/.test(d.key || '') && d.name; }); }, function (e) { S.err = e instanceof TypeError ? 'the page that lists them did not answer' : e.message; })
      .then(function () { S.busy = false; document.querySelectorAll('[data-qdm-at]').forEach(function (el) { el.innerHTML = inner(el.getAttribute('data-qdm-at')); }); });
  }
  function html(at) { if (!S.list) setTimeout(load, 0); return '<div class="qdm" data-qdm-at="' + at + '">' + inner(at) + '</div>'; }
  function inner(at) {
    if (S.err) return '<div class="qdm-r"><div class="qdm-nm"><b>Demos</b><i role="status">Could not be read: ' + esc(S.err) + '.</i></div><div class="qdm-ac"><button type="button" class="qdm-b" data-qdm="again">Read again</button></div></div>';
    if (!S.list) return '<div class="qdm-r"><div class="qdm-nm"><b>Demos</b><i role="status">Reading…</i></div></div>';
    return S.list.map(function (d) {
      var u = esc(URL0 + '/' + d.key + '/');
      return '<div class="qdm-r"><div class="qdm-nm"><span class="qdm-k">Demo</span><b>' + esc(d.name) + '</b><span class="qdm-v">V' + esc(d.version.replace(/\.0$/, '')) + '</span><i>' + (at === 'card' ? 'A web page to open in a meeting. Every prospect has it on its Decks tab.' : 'A web page to open in the meeting. Sample town, the same for every prospect.') + (d.date ? ' Updated ' + day(d.date) + '.' : '') + '</i></div>' +
        '<div class="qdm-ac"><a class="qdm-b dark" href="' + u + '" target="_blank" rel="noopener">Open demo</a><button type="button" class="qdm-b" data-qdm="copy" data-u="' + u + '">Copy link</button></div></div>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qdm]'); if (!b) return; e.stopPropagation();
    if (b.getAttribute('data-qdm') === 'again') { b.textContent = 'Reading…'; load(); return; }
    var say = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy link'; }, 2500); };
    var no = function () { say('Not copied'); }; if (!navigator.clipboard) return no();
    navigator.clipboard.writeText(b.getAttribute('data-u')).then(function () { say('Link copied'); }, no);
  }, true);
  window.QuillDemos = { html: html, VERSION: '1.0.0' };
})();
