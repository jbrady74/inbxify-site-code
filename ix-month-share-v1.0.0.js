/* ix-month-share-v1.0.0.js
   ════════════════════════════════════════════════════════════════
   INBXIFY · the shared month plan's common parts, used by the Publisher Portal's Month Plan tab (ps-month-plan) and
   TA Studio's Month Plan (ta-month-plan v1.0.10). Month Plan S3, rulings of 11 Dec 2026
   (claude/Month-Plan-S3-Share-Scoping-v0_2.md, mockup claude/Month-Plan-S3-Share-mockup-v0_3.html).

   v1.0.0 (11 Dec 2026):
     · IxMonthShare.diff(prev, cur): what changed between two shared pictures (or a picture and TA Studio's live month):
       banners and sponsors added, moved from another edition, or taken out; a splash that changed; articles added or
       taken out; commitments that are new. A banner is matched by its customer within the month, so a customer leaving
       128B and arriving in 127B is one move, not one removal and one addition.
     · Numbered notes like Google Docs comments: a red circle with the note's number sits on the item it is about, and
       the note pad (IxMonthShare.Pad) lists every note in number order, open notes first, done notes after. Hovering an item shows a small red + at its
       corner (on a touch screen, the first tap shows it); clicking it places the next number and opens that note in
       the pad. "+ Note on all of <month>" is for anything not about one item. A done note goes grey.
       An item carries data-ms-target (its key) and data-ms-label (its name in the pad). An item that holds an element
       with data-ms-slot gets its circles and + inside that element (rows); any other item gets them on its corners.
     · The pad stays in view while the page scrolls, unless it is taller than the window: then it scrolls with the page.
       It never scrolls inside itself (Jeff's rule, 12 Nov).
   HARDCODING: HC-P-MP3-4 the words (W); HC-P-MP3-9 the pad's top offset (16px).
   Companion: ix-month-share-v1.0.0.css. No other dependency.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxMonthShare) return;
  var VERSION = '1.0.0';
  var TOP = 16;                                                              // HC-P-MP3-9
  var W = {                                                                  // HC-P-MP3-4
    notes: 'Notes', open: function (n) { return n + ' open'; }, done: function (n) { return n + ' done'; },
    monthNote: function (m) { return '+ Note on all of ' + m; }, allOf: function (m) { return 'All of ' + m; },
    how: 'To note one thing, hover over it and click the red +.',
    reply: 'Reply', send: 'Send', cancel: 'Cancel', write: 'Write your note', replyPh: 'Reply',
    sending: 'Sending…', markDone: 'Done', reopen: 'Open again',
    doneBy: function (who, when) { return 'Done by ' + who + ', ' + when; },
    replies: function (n) { return n === 1 ? '1 reply' : n + ' replies'; },
    none: 'No notes yet.',
    staffTag: 'inbxify',
    failed: function (e) { return 'Not sent: ' + e; },
    added: 'Added', moved: 'Moved', out: 'Taken out', changed: 'Changed'
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function when(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    var h = d.getHours(), m = d.getMinutes();
    return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + ((h % 12) || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? 'am' : 'pm');
  }

  // ── what changed (prev → cur) ──────────────────────────────
  function diff(prev, cur) {
    var out = { banner: {}, bannerGone: {}, splash: {}, sponsor: {}, sponsorGone: {}, article: {}, articleGone: {}, commitment: {},
                counts: { added: 0, moved: 0, out: 0, changed: 0 }, lines: [], any: false };
    if (!prev || !cur) return out;
    var pe = {}, ce = {};
    (prev.editions || []).forEach(function (e) { pe[e.code] = e; });
    (cur.editions || []).forEach(function (e) { ce[e.code] = e; });
    function line(kind, text) { out.lines.push({ kind: kind, text: text }); out.any = true; }
    // banners: a customer gone from one edition and new in another is a move
    var adds = [], gones = [];
    function custs(e) { var m = {}; ((e && e.banners) || []).forEach(function (b) { if (!b.open && b.customerId) m[b.customerId] = b; }); return m; }
    Object.keys(ce).forEach(function (code) {
      var c = custs(ce[code]), p = custs(pe[code]);
      Object.keys(c).forEach(function (id) { if (!p[id] && pe[code]) adds.push({ code: code, b: c[id] }); else if (!p[id]) adds.push({ code: code, b: c[id], newEd: true }); });
      Object.keys(p).forEach(function (id) { if (!c[id]) gones.push({ code: code, b: p[id] }); });
    });
    Object.keys(pe).forEach(function (code) { if (ce[code]) return; var p = custs(pe[code]); Object.keys(p).forEach(function (id) { gones.push({ code: code, b: p[id] }); }); });
    adds.forEach(function (a) {
      var g = gones.filter(function (x) { return !x.used && x.b.customerId === a.b.customerId && x.code !== a.code; })[0];
      (out.banner[a.code] = out.banner[a.code] || {});
      if (g) { g.used = true; out.banner[a.code][a.b.customerId] = { tag: 'moved', from: g.code }; out.counts.moved++; line(W.moved, a.b.customer + ' banner, ' + g.code + ' → ' + a.code); }
      else { out.banner[a.code][a.b.customerId] = { tag: 'new' }; out.counts.added++; line(W.added, a.b.customer + ' banner in ' + a.code); }
    });
    gones.filter(function (g) { return !g.used; }).forEach(function (g) {
      (out.bannerGone[g.code] = out.bannerGone[g.code] || []).push(g.b); out.counts.out++; line(W.out, g.b.customer + ' banner from ' + g.code);
    });
    // splash and sponsors
    Object.keys(ce).forEach(function (code) {
      var c = ce[code], p = pe[code]; if (!p) return;
      var cs = c.splash ? (c.splash.customerId || c.splash.name || '') : '', ps = p.splash ? (p.splash.customerId || p.splash.name || '') : '';
      if (cs !== ps && cs) { out.splash[code] = true; out.counts.changed++; line(W.changed, 'Splash in ' + code + ' is now ' + (c.splash.name || 'a house splash')); }
      var csp = {}, psp = {};
      (c.sponsors || []).forEach(function (s) { csp[s.customerId] = s; }); (p.sponsors || []).forEach(function (s) { psp[s.customerId] = s; });
      Object.keys(csp).forEach(function (id) { if (!psp[id]) { (out.sponsor[code] = out.sponsor[code] || {})[id] = true; out.counts.added++; line(W.added, csp[id].customer + ' sponsor band in ' + code); } });
      Object.keys(psp).forEach(function (id) { if (!csp[id]) { (out.sponsorGone[code] = out.sponsorGone[code] || []).push(psp[id]); out.counts.out++; line(W.out, psp[id].customer + ' sponsor band from ' + code); } });
    });
    // articles, per issue
    var pi = {}; (prev.issues || []).forEach(function (i) { pi[i.n] = i; });
    (cur.issues || []).forEach(function (i) {
      var p = pi[i.n]; if (!p) return;
      var had = {}, has = {};
      (p.articles || []).forEach(function (a) { if (a.id) had[a.id] = a; }); (i.articles || []).forEach(function (a) { if (a.id) has[a.id] = a; });
      Object.keys(has).forEach(function (id) { if (!had[id]) { (out.article[i.n] = out.article[i.n] || {})[id] = true; out.counts.added++; line(W.added, 'Article “' + has[id].name + '” in issue ' + i.n); } });
      Object.keys(had).forEach(function (id) { if (!has[id]) { (out.articleGone[i.n] = out.articleGone[i.n] || []).push(had[id]); out.counts.out++; line(W.out, 'Article “' + had[id].name + '” from issue ' + i.n); } });
    });
    // commitments that are new (a sale made after the last version)
    var pc = {}; (prev.commitments || []).forEach(function (c) { pc[c.key] = c; });
    (cur.commitments || []).forEach(function (c) { if (!pc[c.key]) { out.commitment[c.key] = true; out.counts.added++; line(W.added, 'Commitment: ' + c.customer + ', ' + c.count + ' ' + c.shape); } });
    // editions that appear or disappear
    Object.keys(ce).forEach(function (code) { if (!pe[code] && !ce[code].placeholder) line(W.added, 'Edition ' + code); });
    return out;
  }

  // ── circles on the page ────────────────────────────────────
  function paintPins(host, pad) {
    if (!host) return;
    host.querySelectorAll('.ms-pin, .ms-add').forEach(function (x) { x.parentNode.removeChild(x); });
    var byTarget = {};
    pad.notes.forEach(function (n) { (byTarget[n.target] = byTarget[n.target] || []).push(n); });
    if (pad.draft && pad.draft.target !== 'm') (byTarget[pad.draft.target] = byTarget[pad.draft.target] || []).push({ num: pad.draft.num, draft: true });
    host.querySelectorAll('[data-ms-target]').forEach(function (el) {
      var t = el.getAttribute('data-ms-target'), slot = el.querySelector('[data-ms-slot]'), list = byTarget[t] || [];
      var box = document.createElement('span'); box.className = 'ms-pinbox' + (slot ? ' is-inline' : '');
      var h = list.map(function (n) {
        var cls = 'ms-pin' + (n.doneAt ? ' is-done' : '') + (pad.active === n.num ? ' is-on' : '');
        return '<button type="button" class="' + cls + '" data-ms-pin="' + n.num + '" title="Note ' + n.num + '">' + n.num + '</button>';
      }).join('');
      if (pad.canAdd) h += '<button type="button" class="ms-add" data-ms-add="' + esc(t) + '" title="Add a note here" aria-label="Add a note on ' + esc(el.getAttribute('data-ms-label') || '') + '">+</button>';
      if (!h) return;
      box.innerHTML = h;
      while (box.firstChild) { var c = box.firstChild; if (c.nodeType === 1) c.classList.add(slot ? 'is-inline' : 'is-corner'); (slot || el).appendChild(c); }
      if (!slot) el.classList.add('ms-anchor');
    });
  }

  // ── the note pad ───────────────────────────────────────────
  // opts: { el, host (the page area with the items), monthLabel, staff, canAdd, api: { add(target,label,body), reply(id,body), done(id,bool) }, onChange() }
  function Pad(opts) {
    var P = { notes: [], active: 0, draft: null, busy: false, err: '', canAdd: opts.canAdd !== false, open: {} };
    function nextNum() { return P.notes.reduce(function (m, n) { return Math.max(m, n.num); }, 0) + 1; }
    function render() {
      var el = opts.el; if (!el) return;
      var openN = P.notes.filter(function (n) { return !n.doneAt; }).length, doneN = P.notes.length - openN;
      var h = '<div class="ms-pad-h"><b>' + esc(W.notes) + '</b><span>' + esc(W.open(openN)) + (doneN ? ' · ' + esc(W.done(doneN)) : '') + '</span></div>';
      if (P.canAdd) h += '<button type="button" class="ix-btn ix-btn--secondary ms-month" data-ms-add="m"' + (P.draft || P.busy ? ' disabled' : '') + '>' + esc(W.monthNote(opts.monthLabel || '')) + '</button>' +
        '<div class="ms-how">' + esc(W.how) + '</div>';
      if (P.draft) {
        h += '<div class="ms-n is-on is-draft"><div class="nh"><span class="ms-num">' + P.draft.num + '</span><b>' + esc(P.draft.label) + '</b></div>' +
          '<textarea class="ms-ta" data-ms-text="draft" placeholder="' + esc(W.write) + '"' + (P.busy ? ' disabled' : '') + '></textarea>' +
          (P.err ? '<div class="ms-err">' + esc(P.err) + '</div>' : '') +
          '<div class="row"><button type="button" class="ix-btn ix-btn--secondary" data-ms-cancel' + (P.busy ? ' disabled' : '') + '>' + esc(W.cancel) + '</button>' +
          '<button type="button" class="ix-btn ix-btn--primary" data-ms-send="draft"' + (P.busy ? ' disabled' : '') + '>' + esc(P.busy ? W.sending : W.send) + '</button></div></div>';
      }
      if (!P.notes.length && !P.draft) h += '<div class="ms-none">' + esc(W.none) + '</div>';
      P.notes.slice().sort(function (a, b) { return (a.doneAt ? 1 : 0) - (b.doneAt ? 1 : 0) || a.num - b.num; }).forEach(function (n) {
        var on = P.active === n.num, msgs = n.msgs || [], shown = on ? msgs : msgs.slice(0, 1);
        h += '<div class="ms-n' + (on ? ' is-on' : '') + (n.doneAt ? ' is-done' : '') + '" data-ms-note="' + n.num + '">' +
          '<div class="nh"><span class="ms-num' + (n.doneAt ? ' is-done' : '') + '">' + n.num + '</span><b>' + esc(n.label || '') + '</b></div>' +
          shown.map(function (m) {
            return '<div class="ms-msg' + (m.kind === 'staff' ? ' is-staff' : '') + '"><div class="by">' + esc(m.name || '') + (m.kind === 'staff' ? ' · ' + esc(W.staffTag) : '') + '<span>' + esc(when(m.at)) + '</span></div><div class="tx">' + esc(m.body) + '</div></div>';
          }).join('');
        if (on && !n.doneAt) {
          h += '<textarea class="ms-ta" data-ms-text="' + n.num + '" placeholder="' + esc(W.replyPh) + '"' + (P.busy ? ' disabled' : '') + '></textarea>' +
            (P.err ? '<div class="ms-err">' + esc(P.err) + '</div>' : '') +
            '<div class="row">' + (opts.staff ? '<button type="button" class="ix-btn ix-btn--secondary ms-donebtn" data-ms-done="' + n.num + '"' + (P.busy ? ' disabled' : '') + '>' + esc(W.markDone) + '</button><span class="sp"></span>' : '') +
            '<button type="button" class="ix-btn ix-btn--primary" data-ms-send="' + n.num + '"' + (P.busy ? ' disabled' : '') + '>' + esc(P.busy ? W.sending : W.send) + '</button></div>';
        } else if (n.doneAt) {
          h += '<div class="ms-more">' + esc(W.doneBy(n.doneBy || 'inbxify', when(n.doneAt))) + (msgs.length > 1 ? ' · ' + esc(W.replies(msgs.length - 1)) : '') + '</div>' +
            (on && opts.staff ? '<div class="row"><button type="button" class="ix-btn ix-btn--secondary" data-ms-done="' + n.num + '" data-ms-reopen>' + esc(W.reopen) + '</button></div>' : '');
        } else {
          h += '<button type="button" class="ms-more" data-ms-pin="' + n.num + '">' + esc(msgs.length > 1 ? W.replies(msgs.length - 1) + ' · ' + W.reply : W.reply) + '</button>';
        }
        h += '</div>';
      });
      var keep = el.querySelector('textarea:focus'), keepId = keep && keep.getAttribute('data-ms-text'), keepVal = keep && keep.value;
      var vals = {}; el.querySelectorAll('textarea[data-ms-text]').forEach(function (t) { vals[t.getAttribute('data-ms-text')] = t.value; });
      el.innerHTML = h;
      el.querySelectorAll('textarea[data-ms-text]').forEach(function (t) { var k = t.getAttribute('data-ms-text'); if (vals[k]) t.value = vals[k]; });
      if (keepId) { var t2 = el.querySelector('textarea[data-ms-text="' + keepId + '"]'); if (t2) { t2.value = keepVal; t2.focus(); } }
      sticky();
      paintPins(opts.host, P);
      if (opts.onChange) opts.onChange(P);
    }
    function sticky() {                                                      // in view while scrolling, unless taller than the window
      var el = opts.el; if (!el) return;
      el.classList.toggle('is-sticky', el.offsetHeight + TOP * 2 < window.innerHeight);
      el.style.top = TOP + 'px';
    }
    function select(num) { P.active = num; P.err = ''; render(); var n = opts.el && opts.el.querySelector('[data-ms-note="' + num + '"] textarea'); if (n) n.focus(); }
    function startDraft(target) {
      if (P.busy) return;
      if (P.draft && P.draft.target === target) { focusDraft(); return; }
      var label = target === 'm' ? W.allOf(opts.monthLabel || '') : labelOf(target);
      P.draft = { target: target, label: label, num: nextNum() }; P.active = 0; P.err = ''; render(); focusDraft();
    }
    function focusDraft() { var t = opts.el && opts.el.querySelector('textarea[data-ms-text="draft"]'); if (t) { t.focus(); try { opts.el.scrollIntoView({ block: 'nearest' }); } catch (e) {} } }
    function labelOf(target) {
      var host = opts.host, it = null;
      if (host) host.querySelectorAll('[data-ms-target]').forEach(function (x) { if (!it && x.getAttribute('data-ms-target') === target) it = x; });
      return (it && it.getAttribute('data-ms-label')) || target;
    }
    function send(which) {
      var t = opts.el.querySelector('textarea[data-ms-text="' + which + '"]'), body = t ? t.value.trim() : '';
      if (!body) { if (t) t.focus(); return; }
      P.busy = true; P.err = ''; render();
      var work = which === 'draft' ? opts.api.add(P.draft.target, P.draft.label, body) : opts.api.reply(byNum(Number(which)).id, body);
      Promise.resolve(work).then(function (note) {
        P.busy = false;
        if (!note || !note.num) throw new Error('no answer');
        upsert(note); P.draft = null; P.active = note.num; render();
        var ta = opts.el.querySelector('textarea[data-ms-text="' + note.num + '"]'); if (ta) ta.value = '';
      }).catch(function (e) { P.busy = false; P.err = W.failed((e && e.message) || String(e)); render(); });
    }
    function done(num, reopen) {
      var n = byNum(num); if (!n) return;
      P.busy = true; P.err = ''; render();
      Promise.resolve(opts.api.done(n.id, !reopen)).then(function (note) { P.busy = false; if (note) upsert(note); render(); })
        .catch(function (e) { P.busy = false; P.err = W.failed((e && e.message) || String(e)); render(); });
    }
    function byNum(num) { return P.notes.filter(function (n) { return n.num === num; })[0] || null; }
    function upsert(note) { var i = P.notes.map(function (n) { return n.id; }).indexOf(note.id); if (i >= 0) P.notes[i] = note; else P.notes.push(note); }
    function onClick(e) {
      var x;
      if ((x = e.target.closest('[data-ms-add]'))) { e.preventDefault(); e.stopPropagation(); startDraft(x.getAttribute('data-ms-add')); return; }
      if ((x = e.target.closest('[data-ms-pin]'))) { e.preventDefault(); e.stopPropagation(); select(Number(x.getAttribute('data-ms-pin'))); return; }
      if ((x = e.target.closest('[data-ms-send]'))) { send(x.getAttribute('data-ms-send')); return; }
      if (e.target.closest('[data-ms-cancel]')) { P.draft = null; P.err = ''; render(); return; }
      if ((x = e.target.closest('[data-ms-done]'))) { done(Number(x.getAttribute('data-ms-done')), x.hasAttribute('data-ms-reopen')); return; }
      if ((x = e.target.closest('[data-ms-note]')) && !e.target.closest('textarea, button')) { var num = Number(x.getAttribute('data-ms-note')); if (P.active !== num) select(num); }
    }
    function onHostTap(e) {                                                  // touch: the first tap shows an item's +
      if (e.pointerType !== 'touch') return;
      var it = e.target.closest('[data-ms-target]'); if (!it || e.target.closest('.ms-add, .ms-pin')) return;
      opts.host.querySelectorAll('.ms-show').forEach(function (x) { if (x !== it) x.classList.remove('ms-show'); });
      it.classList.toggle('ms-show');
    }
    if (opts.el) opts.el.addEventListener('click', onClick);
    if (opts.host) { opts.host.addEventListener('click', onClick); opts.host.addEventListener('pointerdown', onHostTap); }
    window.addEventListener('resize', sticky);
    return {
      set: function (notes) { P.notes = (notes || []).slice(); if (P.active && !byNum(P.active)) P.active = 0; render(); },
      repaint: function () { paintPins(opts.host, P); sticky(); },
      render: render, select: select, startDraft: startDraft,
      state: function () { return P; },
      setHost: function (h) { if (opts.host === h) return; if (opts.host) { opts.host.removeEventListener('click', onClick); opts.host.removeEventListener('pointerdown', onHostTap); }
        opts.host = h; if (h) { h.addEventListener('click', onClick); h.addEventListener('pointerdown', onHostTap); } },
      destroy: function () { window.removeEventListener('resize', sticky); if (opts.el) opts.el.removeEventListener('click', onClick);
        if (opts.host) { opts.host.removeEventListener('click', onClick); opts.host.removeEventListener('pointerdown', onHostTap); } }
    };
  }

  // the words of a commitment: "4 banners", "2 Pet Spotlight sponsor bands", ", complimentary"
  function commitmentWords(c) {
    var shape = String(c.shape || '').toLowerCase(), n = Number(c.count) || 0;
    var noun = shape === 'sponsor band' ? (c.franchise ? c.franchise + ' sponsor band' : 'sponsor band') : shape || 'send';
    return n + ' ' + noun + (n === 1 ? '' : 's') + (c.mark === 'comp' ? ', complimentary' : '');
  }

  window.IxMonthShare = { version: VERSION, diff: diff, Pad: Pad, paintPins: paintPins, commitmentWords: commitmentWords, when: when, esc: esc, W: W };
})();
