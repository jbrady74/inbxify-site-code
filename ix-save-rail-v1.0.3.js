/* ix-save-rail-v1.0.3.js
   ─────────────────────────────────────────────────────────────────────────────
   v1.0.3 (3 Dec 2026, ASF Rethink A6) — A REMINDER ITEM. Jeff (3 Dec): a photo essay's photo without a caption gets a
     "strong reminder", not a stop. An item may now say remind: true: it is listed in dark red with "!" and the word
     "Reminder", is never counted as missing, and does not hold the ring back. While nothing is missing, the count
     reads "✓ Complete · 1 reminder" (or "N reminders"). Forms that send no remind item draw exactly as before.
     Pairs ix-save-rail-v1.0.3.css (one rule for the reminder). HARDCODING: HC-P-AMS6-12 gains "Reminder",
     "1 reminder" and "N reminders".
   v1.0.2 (28 Nov 2026, Ad Maker Build S6) — THE RAIL IS GOLD (Jeff 28 Nov: "change the color of the bottom bar to the gold — we
     need to draw attention to it"; supersedes rail A's ink background). Ink words and outlines on gold (7.4:1); Save is an
     ink button with gold words; the missing count is ink (red and white fail on gold); the pop-ups stay white. JS unchanged
     apart from this note; CSS v1.0.2 carries the colours.
   v1.0.1 (28 Nov 2026, Ad Maker Build S6) — THE RAIL CARRIES ix-own. On the T-A page, title-admin-page-design paints
     everything inside section.publisher-wrapper white unless it is .ix-own (UX-015's opt-out), so v1.0.0's rail came
     out white there (seen in Chrome on the branch preview). The rail and its pop-ups now opt out. CSS v1.0.1 is v1.0.0.
   v1.0.0 (28 Nov 2026, Ad Maker Build S6) — ONE SAVE RAIL FOR EVERY FORM.

   Jeff's ruling (28 Nov, ASF Rethink A1, "rail A, ink"): every form ends with one full-width ink bar fixed to the
   bottom of the window. Left: the readiness ring and the missing count, with "Show what's left" opening upward.
   Middle: what Save will do. Right: Cancel and Save together, Save in gold. UX-031: fixed, full width, above
   everything (z-index 1000), opaque, and the page gets bottom room so nothing hides under it.

   The ASF built this rail inside ta-asf-article (finishHTML, v1.0.13–v1.0.22). This file is the same rail as an
   ix-series part, so every form uses one component (UX-027) instead of drawing its own bar. Ad Maker is the first
   user (ta-admaker v4.12.32); the Asset Form, the client form and the IPP should move onto it in their own chats.

   HOW A FORM USES IT. The form keeps its own state and re-renders; the rail is plain HTML from IxSaveRail.html(o),
   and every button carries the form's own action attribute (o.attr, default "data-act") so the form's existing
   click handler does the work. The rail keeps only one thing itself: which of its two pop-ups is open (what's left,
   or the choice list), per o.key, so a re-render keeps it open.

     IxSaveRail.html({
       key:    'am',                        // names this rail's pop-up state
       attr:   'data-act',                  // the form's action attribute
       ready:  { items: [ { label, ok, soft, act, v } ], none: 'Nothing to check' },   // ✓ done · red ○ missing · grey ○ optional (soft)
       note:   'Save writes the text ad as Pending, then emails Doug.',              // middle, HTML allowed (the form escapes)
       choice: { label: 'What happens', need: 'Pick one', value: 'send', act: 'whatPick',
                 options: [ { v: 'draft', label: 'Keep as draft', sub: '…' } ] },  // opens upward from the button
       before: '<button …>Back</button>',   // extra buttons left of Cancel (HTML, the form's own)
       cancel: { label: 'Cancel changes', act: 'cancel' },
       save:   { label: 'Save', act: 'save', disabled: false }
     })
     IxSaveRail.open(key, 'choice' | 'left' | '')   // open a pop-up from code (e.g. Save pressed with nothing picked)

   Missing items stop Save only if the form says so (save.disabled); the count never includes done items.

   NEEDS: ix-save-rail-v1.0.2.css; ix-tokens v1.0.6 (+ portal look) for the ink colours.
   HARDCODING (provisional, numbered at close): HC-P-AMS6-12 the rail's words "missing", "Complete",
   "Show what's left", "Hide what's left", "Optional".
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  if (window.IxSaveRail && window.IxSaveRail.VERSION >= '1.0.3') return;
  var VERSION = '1.0.3';
  var WORDS = { missing: '{n} missing', complete: '✓ Complete', show: 'Show what’s left', hide: 'Hide what’s left', optional: 'Optional', pick: 'Pick one', remind: 'Reminder', reminders: ' \u00B7 {n} reminder', remindersN: ' \u00B7 {n} reminders' };   // HC-P-AMS6-12
  var RING_C = 106.8;   // 2πr, r = 17
  var ST = {};          // key → 'left' | 'choice' | ''

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return k in o ? o[k] : m; }); }
  function act(attr, a, v) { return a ? ' ' + attr + '="' + esc(a) + '"' + (v != null ? ' data-v="' + esc(v) + '"' : '') : ''; }

  function html(o) {
    o = o || {};
    var key = o.key || 'rail', attr = o.attr || 'data-act', open = ST[key] || '', h = '';
    var items = (o.ready && o.ready.items) || [], hard = items.filter(function (i) { return !i.soft && !i.remind; }), rem = items.filter(function (i) { return i.remind && !i.ok; }).length, done = hard.filter(function (i) { return i.ok; }).length, miss = hard.length - done;
    if (!o.ready || !items.length) open = open === 'left' ? '' : open;
    if (!o.choice) open = open === 'choice' ? '' : open;
    h += '<div class="ix-save-rail ix-own' + (open ? ' is-' + open : '') + '" data-ixsr="' + esc(key) + '" role="region" aria-label="Save">';
    // pop-ups, opening upward
    if (o.ready && items.length) {
      h += '<div class="ix-sr-pop ix-sr-leftpop">' + items.map(function (i) {
        var cls = i.ok ? 'is-ok' : i.remind ? 'is-remind' : i.soft ? 'is-soft' : 'is-no';
        return '<button type="button" class="ix-sr-li ' + cls + '"' + act(attr, i.act, i.v) + (i.act ? '' : ' disabled') + '><i aria-hidden="true">' + (i.ok ? '✓' : i.remind ? '!' : '○') + '</i><span>' + esc(i.label) + '</span>' + (i.remind && !i.ok ? '<em>' + WORDS.remind + '</em>' : i.soft && !i.ok ? '<em>' + WORDS.optional + '</em>' : '') + '</button>';
      }).join('') + '</div>';
    }
    if (o.choice) {
      var c = o.choice;
      h += '<div class="ix-sr-pop ix-sr-choicepop" role="listbox" aria-label="' + esc(c.label) + '">' + c.options.map(function (p) {
        var on = p.v === c.value;
        return '<button type="button" class="ix-sr-opt' + (on ? ' is-on' : '') + '" role="option" aria-selected="' + on + '"' + act(attr, c.act, p.v) + '><i aria-hidden="true"></i><span><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</span></button>';
      }).join('') + '</div>';
    }
    h += '<div class="ix-sr-row">';
    // left: readiness
    if (o.ready && items.length) {
      var off = hard.length ? RING_C * (1 - done / hard.length) : 0;
      h += '<div class="ix-sr-ready"><svg class="ix-sr-ring" viewBox="0 0 42 42" aria-hidden="true"><circle class="bg" cx="21" cy="21" r="17"/>' +
        '<circle class="v' + (miss ? '' : ' is-done') + '" cx="21" cy="21" r="17" transform="rotate(-90 21 21)" stroke-dasharray="' + RING_C + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
        '<div class="ix-sr-rtx"><b class="' + (miss ? 'is-missing' : 'is-complete') + '">' + (miss ? fill(WORDS.missing, { n: miss }) : WORDS.complete + (rem ? fill(rem === 1 ? WORDS.reminders : WORDS.remindersN, { n: rem }) : '')) + '</b>' +
        '<button type="button" class="ix-sr-tog" data-ixsr-tog="left" aria-expanded="' + (open === 'left') + '">' + (open === 'left' ? WORDS.hide : WORDS.show) + '</button></div></div>';
    }
    h += '<div class="ix-sr-note">' + (o.note || '') + '</div>';
    if (o.choice) {
      var cur = o.choice.options.filter(function (p) { return p.v === o.choice.value; })[0];
      h += '<button type="button" class="ix-sr-choice' + (cur ? '' : ' is-need') + '" data-ixsr-tog="choice" aria-expanded="' + (open === 'choice') + '"><span class="l">' + esc(o.choice.label) + '</span><span class="v">' + esc(cur ? cur.label : (o.choice.need || WORDS.pick)) + '</span><span class="car" aria-hidden="true">▴</span></button>';
    }
    h += '<div class="ix-sr-acts">' + (o.before || '');
    if (o.cancel) h += '<button type="button" class="ix-sr-btn ix-sr-btn--ghost"' + act(attr, o.cancel.act, o.cancel.v) + (o.cancel.disabled ? ' disabled' : '') + '>' + esc(o.cancel.label) + '</button>';
    if (o.after) h += o.after;
    if (o.save) h += '<button type="button" class="ix-sr-btn ix-sr-btn--save"' + act(attr, o.save.act, o.save.v) + (o.save.disabled ? ' disabled' : '') + '>' + esc(o.save.label) + '</button>';
    h += '</div></div></div>';
    return h;
  }

  function apply(key) {
    var els = document.querySelectorAll('.ix-save-rail[data-ixsr="' + (window.CSS && CSS.escape ? CSS.escape(key) : key) + '"]');
    Array.prototype.forEach.call(els, function (el) {
      el.classList.toggle('is-left', ST[key] === 'left'); el.classList.toggle('is-choice', ST[key] === 'choice');
      var t = el.querySelector('[data-ixsr-tog="left"]'); if (t) { t.setAttribute('aria-expanded', ST[key] === 'left'); t.textContent = ST[key] === 'left' ? WORDS.hide : WORDS.show; }
      var c = el.querySelector('[data-ixsr-tog="choice"]'); if (c) c.setAttribute('aria-expanded', ST[key] === 'choice');
    });
  }
  function openPop(key, which) { ST[key] = which || ''; apply(key); }

  // One listener for every rail: the toggles open and close the pop-ups; a pick inside a pop-up closes it (the form's
  // own handler, on the same click, does the work); a click anywhere else closes it.
  document.addEventListener('click', function (e) {
    var tog = e.target.closest && e.target.closest('[data-ixsr-tog]'), rail = e.target.closest && e.target.closest('.ix-save-rail');
    if (tog && rail) { var k = rail.getAttribute('data-ixsr'), w = tog.getAttribute('data-ixsr-tog'); openPop(k, ST[k] === w ? '' : w); return; }
    if (rail && e.target.closest('.ix-sr-pop button')) { openPop(rail.getAttribute('data-ixsr'), ''); return; }
    if (!rail) Object.keys(ST).forEach(function (k) { if (ST[k]) openPop(k, ''); });
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') Object.keys(ST).forEach(function (k) { if (ST[k]) openPop(k, ''); }); });

  window.IxSaveRail = { VERSION: VERSION, html: html, open: openPop, state: function (k) { return ST[k] || ''; } };
})();
