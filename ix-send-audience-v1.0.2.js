// ix-send-audience-v1.0.2.js
// v1.0.2 (11 Dec 2026, Month Plan S2; Jeff ruled "yes, the two-way choice"): ONE CHOICE AT THE TOP, NO MIX.
//   "Every edition" next to A, B, C looked like a fourth send. The form now opens with a choice:
//     · All editions go to the same area   one list; the vendor keeps the tranches; we name the tranche
//     · Each edition goes to its own area  one list per edition, A up to Editions per Issue, every one filled
//   Only the chosen rows show, and Save writes only that choice (the other side is sent empty), so a saved Send area is
//   never a mix. It opens on "each" when the saved (or old-text) Send area has edition lists, else on "same". Switching
//   keeps what was typed on the other side until Save. Save stays off while an edition in "each" has no zips.
//   Companion CSS: ix-send-audience-v1.0.1.css (the choice).
//   HARDCODING: HC-P-SA1-1 widened with the choice's words.
// ============================================================
// ix-send-audience-v1.0.1.js
// v1.0.1 (11 Dec 2026, Month Plan S2, Jeff's test on Test Living Now):
//   1 · CANCEL goes back to how the form opened. With no Send area saved yet, it opened filled from the old
//       send-zip-codes text; Cancel emptied every row (it went back to the saved, empty Send area). Now it goes back to
//       the rows as they opened, the old text included.
//   2 · AN EDITION PAST EDITIONS PER ISSUE is named before Save, on its row: "Edition C is past this title's 2 editions
//       per issue. Remove its zips, or raise Editions per Issue on the title." Save stays off while one has zips (the
//       Worker refused it anyway, but only after Save). Nothing else changes.
// ============================================================
// ix-send-audience-v1.0.0.js
// ============================================================
// INBXIFY · the Send area form (one module, used by T-A Pub Plans and Quill Onboarding)
//
// v1.0.0 (11 Dec 2026, Month Plan S2; Jeff ruled option 1: "a form, saved as structured data on the title", T-A for
//   day-to-day work, Quill during onboarding). A title's zips and zip+carrier routes, one list for every edition, and a
//   list per edition letter when the editions go to different places (Gardner News). Written only here, through
//   ix-content v1.7.6 POST /titles-admin/send-audience, which checks every entry, saves TITLES-ADMIN send-audience-json,
//   publishes and reads it back. Read by ix-issue-data v1.0.248 (publish.title.audience) and ipp-publish v2.91.
//
//   window.IxSendAudience.open({ taId, contentUrl, token: () => Promise<string>, onSaved? })   a window over the page
//   window.IxSendAudience.mount(el, { … same … })                                              drawn inside el
//
//   · One row for every edition, then one row per edition letter, A up to the title's Editions per Issue (and any
//     letter already saved). Each row: chips, and a box that takes a zip on Enter, comma, semicolon or a paste of many.
//     An entry that is not 07481 or 07481-C012 is not added; the row says why.
//   · A row that will change on Save has the changed border (project rule); Cancel (a text link) puts every row back.
//   · No Send area saved yet but the old send-zip-codes text has zips: the rows start filled from it, marked changed,
//     with a line saying so, so Save makes it the Send area.
//   · Save is "saved" only when ix-content answers ok after its read-back (TOAST-TRUTH); a refusal lists every reason.
//   Companion CSS: ix-send-audience-v1.0.0.css.
//   HARDCODING: HC-P-SA1-1 the words (W); HC-P-SA1-2 the entry pattern, the same as ix-content's HC-P-MP2-11.
// ============================================================
(function () {
  'use strict';
  if (window.IxSendAudience) return;
  var VERSION = '1.0.2';
  var ENTRY = /^\d{5}(-[A-Z]\d{3})?$/;                               // HC-P-SA1-2
  var W = {                                                         // HC-P-SA1-1
    title: 'Send area',
    lede: 'Where this title’s newsletter goes: zips, or a zip and carrier route (07481-C012). Set once. For a list every edition shares, the email vendor keeps the tranches; we name the tranche.',
    all: 'Every edition', allSub: 'Used by every edition without a list of its own.',
    ed: 'Edition ', edSub: 'Only if this edition goes somewhere else.',
    add: 'Add a zip', legacy: 'Filled from the old send-zip-codes text. Check it, then Save to make it the Send area.',
    bad: ' is not a zip (07481) or a zip and carrier route (07481-C012).', dup: ' is already in this list.',
    loading: 'Reading the title…', saving: 'Saving, then reading back…', saved: 'Saved and read back.',
    modeQ: 'Where do this title\u2019s editions go?', modeSame: 'All editions go to the same area', modeSameSub: 'One list. The email vendor splits it into tranches; we name the tranche.',
    modeEach: 'Each edition goes to its own area', modeEachSub: 'One list per edition. Every edition needs its zips.', sameRow: 'The area', sameRowSub: 'Every edition goes here.', needEach: ' has no zips yet.',
    none: 'No zips yet.', cancel: 'Cancel', save: 'Save', close: 'Close', by: 'Last saved ', noEpi: 'Editions per Issue is not set on this title, so only edition A is offered.'
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clone(a) { return { all: (a.all || []).slice(), editions: Object.keys(a.editions || {}).reduce(function (o, k) { o[k] = a.editions[k].slice(); return o; }, {}) }; }
  function same(x, y) { return JSON.stringify(x || []) === JSON.stringify(y || []); }

  function Form(host, opt, modal) {
    var F = { start: null, host: host, opt: opt, modal: modal, row: null, saved: { all: [], editions: {} }, draft: null, msg: {}, note: '', noteKind: '', busy: false, legacy: false };
    function call(method, body) {
      var u = String(opt.contentUrl || '').replace(/\/+$/, '');
      if (!u) return Promise.reject(new Error('the ix-content address is not set on this page'));
      return Promise.resolve(opt.token ? opt.token() : null).then(function (t) {
        var init = { method: method, headers: { Authorization: 'Bearer ' + (t || '') }, credentials: 'omit' };
        if (body) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
        return fetch(u + '/titles-admin/send-audience' + (method === 'GET' ? '?taId=' + encodeURIComponent(opt.taId) : ''), init);
      }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'ix-content answered HTTP ' + r.status }; }); });
    }
    function letters() {
      var n = (F.row && F.row.editionsPerIssue) || 1, out = [];
      for (var i = 0; i < n && i < 26; i++) out.push(String.fromCharCode(65 + i));
      Object.keys(F.draft.editions).concat(Object.keys(F.saved.editions), Object.keys((F.start && F.start.editions) || {})).forEach(function (L) { if (out.indexOf(L) < 0) out.push(L); });
      return out.sort();
    }
    function listOf(k, src) { src = src || F.draft; return k === '*' ? src.all : (src.editions[k] || []); }
    function setList(k, list) { if (k === '*') F.draft.all = list; else if (list.length) F.draft.editions[k] = list; else delete F.draft.editions[k]; }
    function modeOf(a) { return a && Object.keys(a.editions || {}).some(function (L) { return (a.editions[L] || []).length; }) ? 'each' : 'same'; }   // v1.0.2
    function epiLetters() { var n = (F.row && F.row.editionsPerIssue) || 1, out = []; for (var i = 0; i < n && i < 26; i++) out.push(String.fromCharCode(65 + i)); return out; }
    function payload() {                                             // v1.0.2: only the chosen side is written
      if (F.mode === 'same') return { all: F.draft.all.slice(), editions: {} };
      var ed = {}; Object.keys(F.draft.editions).forEach(function (L) { if (F.draft.editions[L].length) ed[L] = F.draft.editions[L].slice(); });
      return { all: [], editions: ed };
    }
    function shown() { return F.mode === 'same' ? ['*'] : letters(); }
    function missingEach() { return F.mode === 'each' ? epiLetters().filter(function (L) { return !(F.draft.editions[L] || []).length; }) : []; }
    function changed(k) { return !same(listOf(k), listOf(k, F.saved)) || (F.mode !== modeOf(F.saved) && listOf(k).length > 0); }
    function anyChanged() { var p = payload(); return !same(p.all, F.saved.all) || JSON.stringify(p.editions) !== JSON.stringify(F.saved.editions); }   // v1.0.2: what Save would write
    function movedFromStart() { var st = F.start || F.saved; return F.mode !== F.startMode || !same(listOf('*'), listOf('*', st)) || letters().some(function (k) { return !same(listOf(k), listOf(k, st)); }); }   // v1.0.1
    function pastEpi(k) { var n = F.row && F.row.editionsPerIssue; return !!n && k !== '*' && k.charCodeAt(0) - 65 >= n && listOf(k).length > 0; }   // v1.0.1
    function anyPast() { return F.mode === 'each' && letters().some(pastEpi); }
    function rowHtml(k) {
      var list = listOf(k), ch = changed(k);
      return '<div class="ixsa-row' + (ch ? ' ixsa-row--changed' : '') + '" data-ixsa-row="' + k + '">' +
        '<div class="ixsa-rn"><div class="ixsa-rl">' + (k === '*' ? W.sameRow : W.ed + k) + '</div><div class="ixsa-rs">' + (k === '*' ? W.sameRowSub : (epiLetters().indexOf(k) >= 0 ? '' : '')) + '</div></div>' +
        '<div class="ixsa-rc"><div class="ixsa-chips">' + (list.length ? list.map(function (z) {
          return '<span class="ixsa-chip">' + esc(z) + (F.busy ? '' : '<button type="button" class="ixsa-x" data-ixsa-del="' + k + '|' + esc(z) + '" aria-label="Remove ' + esc(z) + '">×</button>') + '</span>'; }).join('') : '<span class="ixsa-none">' + W.none + '</span>') +
        '</div><input type="text" class="ixsa-in" data-ixsa-in="' + k + '" placeholder="' + W.add + '" autocomplete="off" spellcheck="false"' + (F.busy ? ' disabled' : '') + '>' +
        (pastEpi(k) ? '<div class="ixsa-msg">Edition ' + k + ' is past this title\u2019s ' + F.row.editionsPerIssue + ' edition' + (F.row.editionsPerIssue === 1 ? '' : 's') + ' per issue. Remove its zips, or raise Editions per Issue on the title.</div>' : '') +   // v1.0.1
        (F.msg[k] ? '<div class="ixsa-msg">' + esc(F.msg[k]) + '</div>' : '') + '</div></div>';
    }
    function paint() {
      if (!F.draft) { host.innerHTML = '<div class="ixsa"><div class="ixsa-wait">' + esc(F.note || W.loading) + '</div></div>'; return; }
      var a = F.row && F.row.audience, by = a && a.updatedAt ? W.by + new Date(a.updatedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + (a.by ? ' by ' + a.by : '') : '';
      host.innerHTML = '<div class="ixsa">' +
        '<div class="ixsa-hd"><div><div class="ixsa-t">' + W.title + (F.row && F.row.name ? ' · ' + esc(F.row.name) : '') + '</div><p class="ixsa-lede">' + W.lede + '</p></div>' +
          (modal ? '<button type="button" class="ixsa-close" data-ixsa-close aria-label="' + W.close + '">×</button>' : '') + '</div>' +
        (F.legacy ? '<div class="ixsa-legacy">' + W.legacy + '</div>' : '') +
        (F.row && !F.row.editionsPerIssue ? '<div class="ixsa-dim">' + W.noEpi + '</div>' : '') +
        '<div class="ixsa-mode" role="radiogroup" aria-label="' + W.modeQ + '"><div class="ixsa-mq">' + W.modeQ + '</div>' +   // v1.0.2
          ['same', 'each'].map(function (m) { var on = F.mode === m;
            return '<button type="button" role="radio" aria-checked="' + on + '" class="ixsa-mo' + (on ? ' is-on' : '') + (on && F.mode !== modeOf(F.saved) && F.row && F.row.audience ? ' ixsa-mo--changed' : '') + '" data-ixsa-mode="' + m + '"' + (F.busy ? ' disabled' : '') + '>' +
              '<span class="ixsa-mt">' + (m === 'same' ? W.modeSame : W.modeEach) + '</span><span class="ixsa-ms">' + (m === 'same' ? W.modeSameSub : W.modeEachSub) + '</span></button>'; }).join('') + '</div>' +
        '<div class="ixsa-rows">' + shown().map(rowHtml).join('') + '</div>' +
        (missingEach().length ? '<div class="ixsa-dim">' + missingEach().map(function (L) { return W.ed + L; }).join(', ') + W.needEach + '</div>' : '') +
        (F.note ? '<div class="ixsa-note' + (F.noteKind ? ' is-' + F.noteKind : '') + '">' + esc(F.note) + '</div>' : '') +
        '<div class="ixsa-ft"><span class="ixsa-by">' + esc(by) + '</span>' +
          (movedFromStart() && !F.busy ? '<a href="javascript:void(0)" class="ixsa-cancel" data-ixsa-cancel>' + W.cancel + '</a>' : '') +   // v1.0.1
          '<button type="button" class="ixsa-save" data-ixsa-save' + (!anyChanged() || F.busy || anyPast() || missingEach().length || (F.mode === 'same' && !F.draft.all.length) ? ' disabled' : '') + '>' + (F.busy ? W.saving : W.save) + '</button></div>' +
      '</div>';
    }
    function addFrom(k, text, quiet) {
      var list = listOf(k).slice(), bad = [], dup = [];
      String(text || '').split(/[\s,;|]+/).forEach(function (raw) {
        var v = raw.trim().toUpperCase(); if (!v) return;
        if (!ENTRY.test(v)) bad.push(v); else if (list.indexOf(v) >= 0) dup.push(v); else list.push(v);
      });
      setList(k, list);
      F.msg[k] = bad.length ? bad.join(', ') + W.bad : dup.length ? dup.join(', ') + W.dup : '';
      F.note = ''; if (quiet) return;
      paint();
      var inp = host.querySelector('[data-ixsa-in="' + k + '"]'); if (inp) inp.focus();
    }
    function load() {
      F.draft = null; F.note = ''; paint();
      call('GET').then(function (r) {
        if (!r || r.ok !== true || !r.title) { F.note = (r && r.error) || 'The title could not be read.'; F.noteKind = 'bad'; paint(); return; }
        F.row = r.title;
        F.saved = r.title.audience ? clone(r.title.audience) : { all: [], editions: {} };
        F.legacy = !r.title.audience && !!r.title.fromLegacy;
        F.draft = clone(F.legacy ? r.title.fromLegacy : F.saved); F.start = clone(F.draft); F.startLegacy = F.legacy;   // v1.0.1: Cancel comes back here
        F.mode = F.startMode = modeOf(F.draft);   // v1.0.2
        F.msg = {}; F.note = ''; paint();
      }).catch(function (e) { F.note = 'The title could not be read: ' + ((e && e.message) || e); F.noteKind = 'bad'; paint(); });
    }
    function takeTyped() {                                          // what is still in the boxes goes in before Save
      var bad = false;
      Array.prototype.forEach.call(host.querySelectorAll('[data-ixsa-in]'), function (inp) {
        if (!inp.value.trim()) return; var k = inp.getAttribute('data-ixsa-in');
        addFrom(k, inp.value, true); if (F.msg[k]) bad = true;
      });
      return !bad;
    }
    function save() {
      if (F.busy) return;
      if (!takeTyped()) { paint(); return; }
      if (!anyChanged() || anyPast() || missingEach().length || (F.mode === 'same' && !F.draft.all.length)) { paint(); return; }
      F.busy = true; F.note = ''; paint();
      call('POST', { taId: opt.taId, audience: payload() }).then(function (r) {
        F.busy = false;
        if (!r || r.ok !== true) { F.note = (r && r.error) || 'Not saved.'; F.noteKind = 'bad'; paint(); return; }
        F.row.audience = r.audience; F.saved = clone(r.audience); F.draft = clone(r.audience); F.start = clone(r.audience); F.mode = F.startMode = modeOf(r.audience); F.legacy = false; F.startLegacy = false; F.msg = {};
        F.note = W.saved + ((r.warnings && r.warnings.length) ? ' ' + r.warnings.join('. ') + '.' : ''); F.noteKind = (r.warnings && r.warnings.length) ? 'warn' : 'ok';
        paint(); if (opt.onSaved) opt.onSaved(r.audience);
      }).catch(function (e) { F.busy = false; F.note = 'Not saved: ' + ((e && e.message) || e) + '. Your changes are kept here.'; F.noteKind = 'bad'; paint(); });
    }
    host.addEventListener('click', function (e) {
      var t = e.target, el;
      if ((el = t.closest('[data-ixsa-del]'))) { var p = el.getAttribute('data-ixsa-del').split('|'); setList(p[0], listOf(p[0]).filter(function (z) { return z !== p[1]; })); F.msg[p[0]] = ''; paint(); return; }
      if (t.closest('[data-ixsa-cancel]')) { e.preventDefault(); F.draft = clone(F.start || F.saved); F.mode = F.startMode; F.legacy = !!F.startLegacy; F.msg = {}; F.note = ''; paint(); return; }   // v1.0.1
      if ((el = t.closest('[data-ixsa-mode]'))) { if (!F.busy) { F.mode = el.getAttribute('data-ixsa-mode'); F.msg = {}; F.note = ''; paint(); } return; }   // v1.0.2
      if (t.closest('[data-ixsa-save]')) { save(); return; }
      if (t.closest('[data-ixsa-close]') && modal) { modal.close(); return; }
    });
    host.addEventListener('keydown', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-ixsa-in'); if (!k) return;
      if (e.key === 'Enter' || e.key === ',' || e.key === ';') { e.preventDefault(); addFrom(k, e.target.value); }
    });
    host.addEventListener('paste', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-ixsa-in'); if (!k) return;
      var txt = (e.clipboardData || window.clipboardData).getData('text'); if (!/[\s,;|]/.test(txt)) return;
      e.preventDefault(); addFrom(k, txt);
    });
    host.addEventListener('mousedown', function (e) { if (e.target.closest('[data-ixsa-save],[data-ixsa-cancel],[data-ixsa-del]')) e.preventDefault(); });   // keep the box's focus: Save takes what is typed
    host.addEventListener('focusout', function (e) {
      var el = e.target, k = el.getAttribute && el.getAttribute('data-ixsa-in');
      if (k) setTimeout(function () { if (host.contains(el) && el.value.trim() && !F.busy) addFrom(k, el.value); }, 0);   // after the browser has finished moving focus
    });
    F.dirty = anyChangedSafe; function anyChangedSafe() { return !!F.draft && anyChanged(); }
    load();
    return F;
  }

  function mount(el, opt) { if (!el || !opt || !opt.taId) return null; return Form(el, opt, null); }
  function open(opt) {
    if (!opt || !opt.taId || document.querySelector('[data-ixsa-backdrop]')) return null;
    var bd = document.createElement('div'); bd.className = 'ixsa-backdrop'; bd.setAttribute('data-ixsa-backdrop', '');
    var box = document.createElement('div'); box.className = 'ixsa-modal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    bd.appendChild(box); document.body.appendChild(bd);
    var form;
    var modal = { close: function () {
      if (form && form.dirty() && !window.confirm('Close without saving the Send area?')) return;
      document.removeEventListener('keydown', onKey); if (bd.parentNode) bd.parentNode.removeChild(bd);
    } };
    function onKey(e) { if (e.key === 'Escape') modal.close(); }
    document.addEventListener('keydown', onKey);
    bd.addEventListener('click', function (e) { if (e.target === bd) modal.close(); });
    form = Form(box, opt, modal);
    return modal;
  }
  window.IxSendAudience = { open: open, mount: mount, version: VERSION };
})();
