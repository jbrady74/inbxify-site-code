/* ix-media-library-v1.0.1.js
   INBXIFY · ix-media-library · the photo library and the photo viewer, full screen.

   v1.0.1 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The library tiles (IxUc.faces, ix-uc v1.1.0). The large view shows the whole photo, as before.

   v1.0.0 (30 Nov 2026, ASF Rethink A4 · Pictures). Jeff's rulings: P18 (a full-screen library with 160 px tiles,
   filtered by title, several picked at once), P6 (a tile opens a viewer), A4 (photo names in words, never a file
   name with its code; the file name stays only in the hover). The library reads the Data Worker, never the MEDIA
   list Webflow prints on the page: that list stops at 100 rows (A3 closure, finding 4).

     IxMediaLibrary.open({
       title:   'Add photos to this article',        // the header (names the picture type on the ad form, F4)
       sub:     'Wyckoff Living Now · photos',        // optional line under it
       multi:   true,                                 // false: one click picks and closes (the ad form, F3)
       inUse:   ['<MEDIA id>', …],                    // shown dimmed: "in this article"
       pickWord: function (n) { return 'Add ' + n + ' to this article'; },   // multi only
       onPick:  function (items) {}                   // [{ id, name, url, caption, alt, width, height, available }]
     })
     IxMediaLibrary.close()

     IxMediaLibrary.view({
       items:   [{ id, url, name, sub, file }],       // name in words; file = the file name, shown only on hover
       start:   0,
       actions: function (item, i) { return [{ act, label, on, kind, disabled, title }]; },   // asked again after each action
       onAction: function (act, item, i) {},
       onClose:  function () {}
     })

     IxMediaLibrary.nameOf({ caption, alt }, n)   "Photo 2 · Chef Maria at the stove"; "Photo 4" when it has no words
     IxMediaLibrary.words(text)                    the first words of a caption or alt text (about six)

   Data: GET <Data Worker>/media?taId=<TITLES-ADMIN id>&all=1 (ix-issue-data v1.0.232: caption, alt and available on
   each item; all=1 adds the title's photos that are in use). The Worker address comes from TA_CONFIG.planBoard or
   TA_CONFIG.planList, as ix-photo-compose reads it.

   Keys: Esc closes (the viewer first); ← → move the viewer. Click, shift-click for a range, ⌘ or ctrl-click to add
   one (the standing rule for every selectable list).

   HARDCODING (provisional, ASF Rethink A4):
     HC-P-A4-1  NAME_WORDS = 6, the words kept from a caption or alt text in a photo's name.
     HC-P-A4-2  Z = 100000 / 100010, above the asset form (10000) and ix-overlay modals (99999).
*/
(function () {
  'use strict';
  if (window.IxMediaLibrary && window.IxMediaLibrary.version) return;
  var VERSION = '1.0.1';
  var NAME_WORDS = 6;   // HC-P-A4-1

  function cfg() { return window.TA_CONFIG || {}; }
  function workerBase() {
    var c = cfg();
    return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sized(url, recipe) {
    if (!url) return '';
    return (window.IxUc && window.IxUc.sized) ? window.IxUc.sized(url, recipe) : url;
  }

  /* ── names in words ─────────────────────────────────────────── */
  function words(text) {
    var t = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
    if (!t) return '';
    var w = t.split(' ');
    if (w.length <= NAME_WORDS) return t.replace(/[.,;:]+$/, '');
    return w.slice(0, NAME_WORDS).join(' ').replace(/[.,;:]+$/, '') + '…';
  }
  function nameOf(rec, n) {
    rec = rec || {};
    var w = words(rec.caption) || words(rec.alt);
    var head = n ? 'Photo ' + n : 'Photo';
    return w ? head + ' · ' + w : (n ? head : 'Photo, no words yet');
  }

  /* ── one root for both surfaces ─────────────────────────────── */
  var L = null;   // library state
  var V = null;   // viewer state

  function host(id, z) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'ix-own ixml-host';
      el.style.zIndex = String(z);
      document.body.appendChild(el);
    }
    return el;
  }
  function lockScroll(on) {
    var b = document.body;
    if (on) { if (!b.hasAttribute('data-ixml-lock')) { b.setAttribute('data-ixml-lock', b.style.overflow || ''); b.style.overflow = 'hidden'; } }
    else if (!L && !V && b.hasAttribute('data-ixml-lock')) { b.style.overflow = b.getAttribute('data-ixml-lock'); b.removeAttribute('data-ixml-lock'); }
  }

  /* ════════════════════════════════════════════════════════════
     THE LIBRARY
     ════════════════════════════════════════════════════════════ */
  function open(o) {
    o = o || {};
    L = {
      o: o, multi: o.multi !== false, items: null, err: '', q: '', availOnly: true,
      sel: {}, last: null, inUse: {}, busy: true
    };
    (o.inUse || []).forEach(function (id) { if (id) L.inUse[id] = true; });
    host('ixml-lib', 100000);
    lockScroll(true);
    draw();
    load(false);
  }
  function close() {
    L = null;
    var el = document.getElementById('ixml-lib');
    if (el) el.innerHTML = '';
    lockScroll(false);
  }
  function load(fresh) {
    var base = workerBase(), ta = cfg().taItemId || '';
    var mine = L;
    if (!base) { L.busy = false; L.err = 'TA_CONFIG.planBoard is missing, so the Data Worker cannot be reached.'; draw(); return; }
    if (!ta) { L.busy = false; L.err = 'TA_CONFIG.taItemId is missing.'; draw(); return; }
    L.busy = true; L.err = ''; draw();
    var u = base + '/media?taId=' + encodeURIComponent(ta) + '&all=1' + (fresh ? '&fresh=1' : '');
    fetch(u, { method: 'GET', credentials: 'omit', ixLabel: 'Photo library' })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { return { r: r, j: j }; }); })
      .then(function (x) {
        if (L !== mine) return;
        L.busy = false;
        if (!x.r.ok || !x.j || x.j.ok !== true) { L.err = (x.j && x.j.error) || ('The Data Worker answered HTTP ' + x.r.status); draw(); return; }
        if (x.j.all !== true) L.note = 'The Data Worker answered only the free photos (it needs ix-issue-data v1.0.232 for Everything, captions and alt text).';
        L.items = (x.j.items || []).map(function (it) {
          return { id: it.id, name: it.name || '', url: it.url || '', caption: it.caption || '', alt: it.alt || '',
                   width: it.width, height: it.height, available: it.available !== false };
        }).filter(function (it) { return it.id && it.url; });
        draw();
      })
      .catch(function (e) { if (L !== mine) return; L.busy = false; L.err = (e && e.message) || String(e); draw(); });
  }
  function visible() {
    if (!L || !L.items) return [];
    var q = L.q.trim().toLowerCase();
    return L.items.filter(function (it) {
      if (L.availOnly && !it.available && !L.inUse[it.id]) return false;
      if (!q) return true;
      return (it.caption + ' ' + it.alt + ' ' + it.name).toLowerCase().indexOf(q) > -1;
    });
  }
  function pickable(it) { return !L.inUse[it.id] && it.available; }
  function selCount() { return Object.keys(L.sel).length; }

  function tileHTML(it, i) {
    var inArt = !!L.inUse[it.id], on = !!L.sel[it.id], free = pickable(it);
    var sub = inArt ? 'in this article' : !it.available ? 'in use elsewhere' : (it.width && it.height ? it.width + ' × ' + it.height : 'available');
    var nm = nameOf(it, 0);
    return '<button type="button" class="ixml-tile' + (on ? ' is-on' : '') + (free ? '' : ' is-off') + '"' +
      (free ? '' : ' disabled') + ' data-ixml-i="' + i + '" aria-pressed="' + on + '" title="' + esc(it.name) + '">' +
      '<span class="ixml-pic"><img src="' + esc(window.IxUc && IxUc.faces ? IxUc.faces(it.url, 320, 320) : sized(it.url, 'thumb')) + '" alt="" loading="lazy">' +
        (on ? '<span class="ixml-tick">✓</span>' : '') + '</span>' +
      '<span class="ixml-nm">' + esc(nm.replace(/^Photo · /, '')) + '</span>' +
      '<span class="ixml-sub">' + esc(sub) + '</span></button>';
  }
  function draw() {
    var el = document.getElementById('ixml-lib');
    if (!el) return;
    if (!L) { el.innerHTML = ''; return; }
    var o = L.o, rows = visible(), n = selCount();
    var body;
    if (L.busy) body = '<p class="ixml-msg">Reading every photo of this title…</p>';
    else if (L.err) body = '<p class="ixml-msg is-bad">The library could not be read: ' + esc(L.err) + ' <button type="button" class="ixml-link" data-ixml="retry">Try again</button></p>';
    else if (!rows.length) body = '<p class="ixml-msg">Nothing matches. Clear the search' + (L.availOnly ? ', or switch to Everything to see photos already in use' : '') + '.</p>';
    else body = '<div class="ixml-grid">' + rows.map(tileHTML).join('') + '</div>';
    var foot = L.multi
      ? '<span class="ixml-count">' + (n ? n + ' selected' : 'Nothing selected') + '</span>' +
        (L.note ? '<span class="ixml-note">' + esc(L.note) + '</span>' : '<span class="ixml-note">Best matches for this article first comes later, with print matching.</span>') +
        '<button type="button" class="ixml-btn" data-ixml="close">Cancel</button>' +
        '<button type="button" class="ixml-btn ixml-btn--go" data-ixml="add"' + (n ? '' : ' disabled') + '>' +
          esc(o.pickWord ? o.pickWord(n) : (n ? 'Add ' + n : 'Add')) + '</button>'
      : '<span class="ixml-note">' + esc(L.note || 'Click a photo to use it.') + '</span>' +
        '<button type="button" class="ixml-btn" data-ixml="close">Cancel</button>';
    el.innerHTML =
      '<div class="ixml-back" data-ixml="backdrop"><div class="ixml-panel" role="dialog" aria-modal="true" aria-label="' + esc(o.title || 'Photo library') + '">' +
        '<div class="ixml-head"><div><h2 class="ixml-title">' + esc(o.title || 'Photo library') + '</h2>' +
          '<div class="ixml-subline">' + esc(o.sub || 'Every photo of this title, newest first') + '</div></div>' +
          '<button type="button" class="ixml-close" data-ixml="close">Close library</button></div>' +
        '<div class="ixml-tools">' +
          '<input type="text" class="ixml-search" data-ixml-q value="' + esc(L.q) + '" placeholder="Search by name, caption or alt text" aria-label="Search the library">' +
          '<span class="ixml-seg"><button type="button" data-ixml="avail" aria-pressed="' + L.availOnly + '">Available</button>' +
          '<button type="button" data-ixml="all" aria-pressed="' + !L.availOnly + '">Everything</button></span>' +
          (L.multi ? '<span class="ixml-hint">click · shift-click for a range · ⌘ or ctrl-click to add one</span>' : '') +
        '</div>' +
        '<div class="ixml-body">' + body + '</div>' +
        '<div class="ixml-foot">' + foot + '</div>' +
      '</div></div>';
  }
  function clickTile(i, e) {
    var rows = visible(), it = rows[i];
    if (!it || !pickable(it)) return;
    if (!L.multi) { var o = L.o; close(); if (o.onPick) o.onPick([it]); return; }
    if (e.shiftKey && L.last != null) {
      var a = Math.min(L.last, i), b = Math.max(L.last, i);
      for (var k = a; k <= b; k++) if (rows[k] && pickable(rows[k])) L.sel[rows[k].id] = rows[k];
    } else if (e.metaKey || e.ctrlKey) {
      if (L.sel[it.id]) delete L.sel[it.id]; else L.sel[it.id] = it;
    } else {
      var only = L.sel[it.id] && selCount() === 1;
      L.sel = {};
      if (!only) L.sel[it.id] = it;
    }
    L.last = i;
    draw();
  }

  /* ════════════════════════════════════════════════════════════
     THE VIEWER
     ════════════════════════════════════════════════════════════ */
  function view(o) {
    o = o || {};
    if (!o.items || !o.items.length) return;
    V = { o: o, i: Math.max(0, Math.min(o.items.length - 1, o.start || 0)) };
    host('ixml-view', 100010);
    lockScroll(true);
    drawView();
  }
  function closeView() {
    var o = V && V.o;
    V = null;
    var el = document.getElementById('ixml-view');
    if (el) el.innerHTML = '';
    lockScroll(false);
    if (o && o.onClose) o.onClose();
  }
  function drawView() {
    var el = document.getElementById('ixml-view');
    if (!el || !V) return;
    var o = V.o, it = o.items[V.i], n = o.items.length;
    var acts = (o.actions ? (o.actions(it, V.i) || []) : []).map(function (a) {
      return '<button type="button" class="ixml-vb' + (a.on ? ' is-on' : '') + (a.kind ? ' ixml-vb--' + esc(a.kind) : '') + '"' +
        ' data-ixml-act="' + esc(a.act) + '"' + (a.disabled ? ' disabled' : '') + (a.title ? ' title="' + esc(a.title) + '"' : '') +
        ' aria-pressed="' + !!a.on + '">' + esc(a.label) + '</button>';
    }).join('');
    el.innerHTML =
      '<div class="ixml-vback" data-ixml="vbackdrop"><div class="ixml-viewer" role="dialog" aria-modal="true" aria-label="' + esc(it.name) + '">' +
        '<div class="ixml-vhead"><b class="ixml-vname" title="' + esc(it.file || '') + '">' + esc(it.name) + '</b>' +
          '<span class="ixml-vsub">' + esc((V.i + 1) + ' of ' + n + (it.sub ? ' · ' + it.sub : '')) + '</span>' +
          '<button type="button" class="ixml-vb" data-ixml="vclose">Close</button></div>' +
        '<div class="ixml-vstage">' +
          '<button type="button" class="ixml-vb ixml-vnav" data-ixml="prev" aria-label="Previous photo"' + (n > 1 ? '' : ' disabled') + '>‹</button>' +
          '<div class="ixml-vpic" title="' + esc(it.file || '') + '">' +
            (it.url ? '<img src="' + esc(sized(it.url, 'card')) + '" alt="' + esc(it.alt || '') + '">' : '<span class="ixml-msg">This photo cannot be shown.</span>') + '</div>' +
          '<button type="button" class="ixml-vb ixml-vnav" data-ixml="next" aria-label="Next photo"' + (n > 1 ? '' : ' disabled') + '>›</button>' +
        '</div>' +
        '<div class="ixml-vacts">' + acts + '<span class="ixml-vhint">← → move between photos · Esc closes</span></div>' +
      '</div></div>';
  }
  function step(d) { if (!V) return; var n = V.o.items.length; V.i = (V.i + d + n) % n; drawView(); }

  /* ════════════════════════════════════════════════════════════
     EVENTS (one listener each, on the document)
     ════════════════════════════════════════════════════════════ */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (V && t.closest('#ixml-view')) {
      var b = t.closest('[data-ixml],[data-ixml-act]');
      if (!b) return;
      var k = b.getAttribute('data-ixml');
      if (k === 'vbackdrop' && t !== b) return;
      e.preventDefault(); e.stopPropagation();
      if (k === 'vclose' || k === 'vbackdrop') { closeView(); return; }
      if (k === 'prev') { step(-1); return; }
      if (k === 'next') { step(1); return; }
      var act = b.getAttribute('data-ixml-act');
      if (act && !b.disabled && V.o.onAction) { V.o.onAction(act, V.o.items[V.i], V.i); if (V) drawView(); }
      return;
    }
    if (L && t.closest('#ixml-lib')) {
      var tile = t.closest('[data-ixml-i]');
      if (tile) { e.preventDefault(); e.stopPropagation(); clickTile(+tile.getAttribute('data-ixml-i'), e); return; }
      var c = t.closest('[data-ixml]');
      if (!c) return;
      var w = c.getAttribute('data-ixml');
      if (w === 'backdrop' && t !== c) return;
      e.preventDefault(); e.stopPropagation();
      if (w === 'close' || w === 'backdrop') { close(); return; }
      if (w === 'retry') { load(true); return; }
      if (w === 'avail' || w === 'all') { L.availOnly = w === 'avail'; L.last = null; draw(); return; }
      if (w === 'add') {
        var picked = Object.keys(L.sel).map(function (id) { return L.sel[id]; });
        if (!picked.length) return;
        var o = L.o; close(); if (o.onPick) o.onPick(picked);
      }
    }
  }, true);
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!L || !t || !t.hasAttribute || !t.hasAttribute('data-ixml-q')) return;
    L.q = t.value; L.last = null;
    var pos = t.selectionStart;
    draw();
    var box = document.querySelector('#ixml-lib [data-ixml-q]');
    if (box) { box.focus(); try { box.setSelectionRange(pos, pos); } catch (x) {} }
  }, true);
  window.addEventListener('keydown', function (e) {
    if (V) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeView(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); step(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); step(1); return; }
      return;
    }
    if (L && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
  }, true);

  window.IxMediaLibrary = {
    version: VERSION,
    open: open, close: close, isOpen: function () { return !!L; },
    view: view, closeView: closeView, isViewing: function () { return !!V; }, refreshView: drawView,
    nameOf: nameOf, words: words
  };
})();
