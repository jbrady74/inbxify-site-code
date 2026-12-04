/* ix-drafts-v1.0.3.js
   ════════════════════════════════════════════════════════════════
   INBXIFY T-A — THE DRAFTS TAB (ASF Rethink C2, 3 Dec 2026)

   v1.0.3 (4 Dec, ASF Rethink B2) — A DRAFT'S PHOTOS COME BACK WITH THEIR CAPTIONS AND ALT TEXT. Finish on an article
     kept from the form passes the draft's photo list to the form as draftPhotos (ta-asf v1.12.38), so the captions and
     alt text typed before Keep as draft show again as unsaved changes. Nothing else changes.

   v1.0.2 (3 Dec, Jeff: drafting by line item belongs on the Allocator) — WHAT THE ALLOCATOR ASKS.
     · forAlloc(allocId): the article draft of that print item ({ id, status, printIssue }), or null. From the count
       read this file already makes (no extra read).
     · open(draftId): opens that draft where it is finished (reads the one draft, then Finish as on its card).
     · The page bus hears 'drafts:read' when what forAlloc answers changed, so the Allocator redraws its rows.
     Nothing else changes.

   v1.0.1 (3 Dec, Jeff: "the page keeps trying to read after loading - resulting in a blinking effect") — NO READ LOOP.
     v1.0.0 asked the drafting job to recount after every read; the job then said "changed", which this file heard as a
     reason to read again, every 400 ms. Now a read never asks the job to recount; only a Discard or a finished draft
     does, once. A card with needs shows one green line, so no line is cut in half. A re-read of a list already shown is quiet (no "Reading the drafts…"), the tab draws only when what it
     shows changed, and Content Library hears about counts only when a count changed. Nothing else changes.

   Content Library v1.0.97 gives Articles, Events and Real Estate two tabs each, Live and Drafts. This file draws
   the Drafts tab and does what its cards ask. A draft lives in ix-content's D1 store (/drafts) until it is finished
   or discarded; it never goes to Webflow by itself.

   RULED (Jeff, 3 Dec; do not re-ask)
     · Equal cards, three per row, one fixed height whatever they hold (design rules). Top to bottom: the status pill
       (Ready / Needs you / Waiting) with where the words came from at the right ("Words from Intake", "Words from
       print", "From the form · 3 Dec, jeff", "No words yet"; events and listings "Read off print"); the name; the
       print issue and pages; up to three photos (empty slots keep their space); what it needs (red open circles,
       each a link to its spot) or has (green checks); the big button and Discard draft.
     · The big button says what is about to happen: Finish (Ready), Open and fix (Needs you), Open anyway
       (Waiting). All open the same place:
         - an article: the full article form, filled in from the draft (ta-create-from-print v1.3.3 openDraft, so the
           print item is linked by its write-back), or, for a draft kept from the form, the form it came from;
         - an event or listing: the Create events / Create listings card, filled in from the draft (ta-create-events
           v1.0.16, ta-create-listings v1.0.13 openDraft). A draft kept from the event or listing form opens that form.
     · Each red item is a link that opens the form at that spot: Body, Pictures, the headline. "May already exist as …"
       opens that existing article's View (the Asset Workbench), so it can be compared by eye.
     · An event that could be one live event gets "Same as <name>, <date>: update it": Scenario G updates that event
       (the panel's own rules, plan() with the pick), a fresh read checks this issue is on it (TOAST-TRUTH), and the
       draft is deleted. It acts in the card, with the result in the card.
     · Each event and listing card has a Photo line: one on the print page (draw it when you finish), none, or not
       checked (read before ix-print-parse v1.2.3 reported it).
     · Discard asks first, in the card. It deletes the draft (POST /drafts/delete, why discarded). No draft owns a
       picture today (print drafts point at Intake's files, form drafts at MEDIA rows), so no picture is deleted; the
       card says so.
     · A finished draft is deleted only once its Webflow item is confirmed: by ta-asf v1.12.32 for the form, by the
       panels' fresh read for Create events / listings, by this file's fresh read for the update button.
     · Filters: Print issue and Status. A picked filter keeps a gold edge and a cancel link. Content Library's
       openDrafts({ type, issue }) (Print Issues' count link) arrives with the issue picked.

   USES   ix-content (TA_CONFIG.contentUrl) GET /drafts (counts; full=1 for one kind), POST /drafts/delete
          ta-create-from-print v1.3.3, ta-create-events v1.0.16, ta-create-listings v1.0.12+ (openDraft),
          ta-asf v1.12.32 (open with draft / jumpTo; addMedia), the Asset Workbench (View), ix-refresh-helper (the
          page bus: listens for drafts:changed and draft-job:changed), ix-info (the ⓘ badge).
   No Make read on load. One GET /drafts for the counts, one GET /drafts?kind=&full=1 when a Drafts tab opens.

   HARDCODING (provisional, HC-P-C2-*, recorded in HC-Delta-ASF-Rethink-C2-v0_1.md)
     HC-P-C2-1 the card's words: the pills, the button words, the source labels, the Photo line, Discard's question
     HC-P-C2-2 the card size (410 px tall, three per row) and its colours (Portal look tokens, stated here)
     HC-P-C2-5 which red item goes where (the words the drafting job writes, matched by pattern; anything else opens
               the form at the top)
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxDrafts && window.IxDrafts.version >= '1.0.2') return;
  var VERSION = '1.0.3';
  var FILE = 'ix-drafts-v' + VERSION + '.js';
  var TAG = '[ix-drafts v' + VERSION + ']';

  var KIND_OF = { articles: 'article', events: 'event', realestate: 'listing' };
  var TYPE_OF = { article: 'articles', event: 'events', listing: 'realestate' };
  var NOUN = { article: 'article', event: 'event', listing: 'listing' };
  var PILL = { ok: 'Ready', needs: 'Needs you', waiting: 'Waiting' };                  // HC-P-C2-1
  var GO = { ok: 'Finish', needs: 'Open and fix', waiting: 'Open anyway' };           // HC-P-C2-1
  var ORDER = { needs: 0, ok: 1, waiting: 2 };
  var C = {                                                                          // HC-P-C2-2 (Portal look)
    ink: '#22252B', mid: '#3A3E46', mute: '#5A5E66', line: '#D9D2C3', soft: '#ECE6DA', paper: '#FFFFFF',
    cream: '#FAF6EE', warm: '#FBF8F2', deep: '#F1ECE2', gold: '#C4A35A',
    ok: '#0F5C3F', okPale: '#E2F1E9', bad: '#C2271A', badDeep: '#9E1F14', badPale: '#FBE3DD',
    quiet: '#3A3E46', quietPale: '#ECE6DA', info: '#2F45B0', infoPale: '#E6EBFF'
  };

  /* -- helpers ------------------------------------------------- */
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function q(s) { return '“' + s + '”'; }
  function taId() { return String(cfg().taItemId || '').trim(); }
  function contentUrl() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function errText(e) { return String((e && e.message) || e || 'it failed'); }
  function bus() { return window.IxRefresh && window.IxRefresh.emit ? window.IxRefresh : null; }
  function isRobot() {
    if (window.__IX_DRAFTS_TEST === true) return false;   /* the local test page only */
    var ua = String((navigator && navigator.userAgent) || '');
    return !!(navigator && navigator.webdriver) || /Headless/i.test(ua);
  }
  function toast(msg, tone) {
    if (window.IxToast && typeof window.IxToast.show === 'function') { try { window.IxToast.show(msg, tone || 'info'); return; } catch (e) {} }
    console.log(TAG, msg);
  }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so ix-content cannot be asked'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in'); return t; });
  }
  function api(path, body) {
    return memberToken().then(function (t) {
      var o = { method: body ? 'POST' : 'GET', credentials: 'omit', ixQuiet: !body, headers: { Authorization: 'Bearer ' + t } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); o.ixLabel = 'Drafts'; }
      return fetch(contentUrl() + path, o);
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!j) throw new Error('ix-content answered HTTP ' + r.status + ' with no JSON');
        if (!r.ok && r.status !== 207) throw new Error(j.error || ('ix-content answered HTTP ' + r.status));
        return j;
      });
    });
  }
  function shortDate(iso) {
    var d = new Date(iso); if (isNaN(d.getTime())) return '';
    try { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: cfg().titleTimezone || 'America/New_York' }); }
    catch (e) { return d.toDateString(); }
  }
  function who(s) { s = String(s || ''); return s.indexOf('@') > 0 ? s.split('@')[0] : s; }
  function pagesWords(p) {
    p = String(p || '').trim(); if (!p) return '';
    if (/^pdf/i.test(p)) return p;
    return (/[-–,]/.test(p) ? 'pages ' : 'page ') + p.replace(/-/g, '–');
  }
  function ucThumb(u) {
    u = String(u || '').trim(); if (!u) return '';
    if (!/ucarecdn|ucarecd\.net|uploadcare/i.test(u)) return u;
    if (/\/-\//.test(u)) return u;
    return u.replace(/\/?$/, '/') + '-/preview/480x320/-/quality/smart/';
  }
  function niceDate(date) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || '')); if (!m) return String(date || '');
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  }
  function niceTime(t) {
    var m = /^(\d{1,2}):(\d{2})/.exec(String(t || '')); if (!m) return '';
    var h = +m[1], ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12;
    return h + (m[2] === '00' ? '' : ':' + m[2]) + ' ' + ap;
  }
  function money(v) { var n = Number(String(v || '').replace(/[^0-9.]/g, '')); return n ? '$' + n.toLocaleString('en-US') : ''; }

  /* -- state --------------------------------------------------- */
  var D = {
    counts: null,            // { article, event, listing } or null before the first answer
    lists: {},               // kind -> { loading, err, rows: [full drafts], at }
    filter: {},              // kind -> { issue: '' | name | '__none', status: '' | ok | needs | waiting }
    ui: {},                  // draft id -> { confirm, busy, note, tone }
    host: null, type: '', kind: '',
    countFns: []
  };
  function F(kind) { return D.filter[kind] || (D.filter[kind] = { issue: '', status: '' }); }
  function U(id) { return D.ui[id] || (D.ui[id] = {}); }

  /* -- reads --------------------------------------------------- */
  function canRead() { return !!(contentUrl() && /^[0-9a-f]{24}$/.test(taId()) && !isRobot()); }
  function loadCounts() {
    if (!canRead()) return Promise.resolve();
    return api('/drafts?taId=' + encodeURIComponent(taId())).then(function (j) {
      var c = { article: 0, event: 0, listing: 0 };
      (j.rows || []).forEach(function (d) { if (c[d.kind] != null) c[d.kind]++; });
      var changed = JSON.stringify(c) !== JSON.stringify(D.counts);   /* v1.0.1: tell Content Library only on a change */
      D.counts = c;
      D.issues = {};
      (j.rows || []).forEach(function (d) { var k = (d.printIssue || '') + '|' + d.kind; D.issues[k] = (D.issues[k] || 0) + 1; });
      if (changed) D.countFns.forEach(function (fn) { try { fn(c); } catch (e) {} });
      /* v1.0.2 — the article draft of each print item, for the Allocator */
      var ba = {};
      (j.rows || []).forEach(function (d) { if (d.kind === 'article' && d.allocId) ba[d.allocId] = { id: d.id, status: d.status, printIssue: d.printIssue || '' }; });
      var baChanged = JSON.stringify(ba) !== JSON.stringify(D.byAlloc || null);
      D.byAlloc = ba;
      if (baChanged) { var b0 = bus(); if (b0) { try { b0.emit('drafts:read', {}); } catch (e) {} } }
    }).catch(function (e) { console.warn(TAG, 'could not count drafts: ' + errText(e)); });
  }
  function loadKind(kind) {
    var L = D.lists[kind] || (D.lists[kind] = { loading: false, err: '', rows: [], at: 0 });
    if (!canRead()) { L.err = !contentUrl() ? 'This page has no TA_CONFIG.contentUrl, so drafts cannot be read.' : 'Drafts cannot be read on this page.'; draw(); return Promise.resolve(); }
    if (L.loading) return Promise.resolve();
    L.loading = true; L.err = '';
    if (!L.at) draw();   /* v1.0.1: only the first read says "Reading the drafts…" */
    return api('/drafts?taId=' + encodeURIComponent(taId()) + '&kind=' + kind + '&full=1').then(function (j) {
      L.rows = j.rows || []; L.loading = false; L.at = Date.now();
      var live = {}; L.rows.forEach(function (d) { live[d.id] = 1; });
      Object.keys(D.ui).forEach(function (id) { if (!live[id] && !(D.ui[id] && D.ui[id].keep)) delete D.ui[id]; });
      draw();
    }, function (e) { L.loading = false; L.err = 'The drafts could not be read: ' + errText(e) + '.'; draw(); });
  }
  function refresh() {   /* v1.0.1: a read never asks the job to recount (that was the loop) */
    var p = loadCounts();
    if (D.kind) p = Promise.all([p, loadKind(D.kind)]);
    return p;
  }
  function jobRecount() { if (window.IxDraftJob && window.IxDraftJob.refreshCounts) { try { window.IxDraftJob.refreshCounts(); } catch (e) {} } }
  var refreshTimer = null;
  function refreshSoon() { clearTimeout(refreshTimer); refreshTimer = setTimeout(refresh, 400); }

  /* -- what a card shows --------------------------------------- */
  function sourceLabel(d) {
    var x = d.data || {};
    if (x.fromForm) return 'From the form · ' + shortDate(d.updatedAt || d.createdAt) + (d.updatedBy || d.createdBy ? ', ' + who(d.updatedBy || d.createdBy) : '');
    if (d.kind !== 'article') return 'Read off print';
    if (x.wordsFrom === 'intake') return 'Words from Intake';
    if (x.wordsFrom === 'print') return 'Words from print';
    return 'No words yet';
  }
  function whereLine(d) {
    var x = d.data || {};
    if (x.fromForm) return d.printIssue ? d.printIssue + ' · kept from the form' : 'No print issue';
    var p = pagesWords(d.pages || x.printedPages);
    return (d.printIssue || x.issueName || 'Print issue not named') + (p ? ' · ' + p : '');
  }
  function photosOf(d) {
    var x = d.data || {};
    if (x.fromForm) return (x.media || []).map(function (m) { return m.imageUrl; }).filter(Boolean);
    return (x.prefilledMedia || []).filter(function (m) { return /image/i.test(m.mediaType || '') && m.imageUrl; })
      .map(function (m) { return m.imageUrl; });
  }
  /* Where a red item goes (HC-P-C2-5). Returns { go, label } or null (then the form opens at the top). */
  function routeOf(d, text) {
    var t = String(text || '');
    if (/may already exist/i.test(t)) {
      var ex = ((d.data || {}).match || {}).existing || [];
      var hit = ex.filter(function (c) { return t.indexOf(c.name) !== -1; })[0] || ex[0];
      return hit ? { go: 'view:' + hit.id, label: 'See it' } : null;
    }
    if (/photo|intake was not read|picture/i.test(t)) return { go: 'ch:pictures', label: 'Pictures' };
    if (/body|words|print read|pdf|type or paste|read off/i.test(t)) return { go: 'f:bodyHtml', label: 'Body' };
    if (/headline|title/i.test(t)) return { go: 'f:name', label: 'Headline' };
    return null;
  }
  function hasLines(d) {
    var x = d.data || {}, out = [];
    if (d.kind === 'article') {
      if (x.fromForm) {
        var p = x.prefill || {};
        if (p.name) out.push('Headline');
        if (p.teaser || p.shortSummary) out.push('Teaser');
        if (p.bodyHtml) out.push('Body');
        var nm = (x.media || []).length; if (nm) out.push(nm + ' photo' + (nm === 1 ? '' : 's'));
        return out.length ? [out.join(', ') + ' filled in'] : [];
      }
      var by = (x.prefill && x.prefill.writerName) || x.byline || '';
      var sec = x.section || '';
      if (by || sec) out.push((by ? 'Byline ' + by : 'No byline yet') + (sec ? ' · section ' + sec : ''));
      var n = photosOf(d).length, caps = Object.keys(x.captions || {}).length;
      if (n) out.push(n + ' photo' + (n === 1 ? '' : 's') + (caps ? ' with captions' : ''));
      if (x.suggestedCustomer) out.push('Customer: ' + x.suggestedCustomer + (x.paid && x.paid.override === 'paid' ? ' · paid' : ''));
      return out;
    }
    var dec = x.decided || {};
    if (dec.act === 'new' && !(d.needs || []).length) out.push('No live ' + NOUN[d.kind] + ' like it: this one is new.');
    if (x.fromForm) out.push('Filled in on the form');
    return out;
  }
  function factsOf(d) {
    var x = d.data || {}, px = x.x || {}, c = x.card || {}, f = [];
    if (x.fromForm) {
      var p = x.prefill || {};
      if (d.kind === 'event') {
        f.push({ k: 'When', v: [niceDate(p.eventStartDate), niceTime(p.eventStartTime)].filter(Boolean).join(', ') || 'Not set' });
        f.push({ k: 'Where', v: p.eventLocation || 'Not set' });
      } else {
        f.push({ k: 'Price', v: money(p.propertyPrice) || 'Not set' });
        f.push({ k: 'Address', v: p.propertyAddress || 'Not set' });
      }
      return f;
    }
    if (d.kind === 'event') {
      var dates = (x.dates && x.dates.length ? x.dates : (px.dates && px.dates.length ? px.dates : [{ date: px.startDate, start: px.startTime, startTime: px.startTime }]))
        .filter(function (o) { return o && o.date; });
      var first = dates[0] || {}, when = first.date ? niceDate(first.date) + (niceTime(first.start || first.startTime) ? ', ' + niceTime(first.start || first.startTime) : '') : 'No date read';
      if (dates.length > 1) when += ' + ' + (dates.length - 1) + ' more date' + (dates.length === 2 ? '' : 's');
      if (px.endDate && px.endDate !== px.startDate && dates.length <= 1) when += ' to ' + niceDate(px.endDate);
      f.push({ k: 'When', v: when });
      f.push({ k: 'Where', v: [c.venue || px.venueName, c.city || px.city].filter(Boolean).join(', ') || 'No venue read' });
      f.push({ k: 'Price', v: c.cost || px.cost || 'Not printed' });
    } else {
      f.push({ k: 'Price', v: money(c.price || px.price) || 'Not printed' });
      var rooms = [px.bedrooms ? px.bedrooms + ' bed' : '', px.bathrooms ? px.bathrooms + ' bath' : ''].filter(Boolean).join(' · ');
      f.push({ k: 'Rooms', v: rooms || 'Not printed' });
      f.push({ k: 'Agent', v: [px.brokerage, px.agentName].filter(Boolean).join(', ') || 'Not printed' });
    }
    f.push({ k: 'Photo', v: px.hasPhoto === true ? 'One on the print page: draw it when you finish'
                          : px.hasPhoto === false ? 'None on the print page' : 'Not checked (read before the photo check)' });   // HC-P-C2-1
    return f;
  }
  /* The one live event this could be, for the in-card update (events only; one candidate only). */
  function oneCandidate(d) {
    if (d.kind !== 'event' || d.status !== 'needs') return null;
    var dec = (d.data || {}).decided || {};
    var c = dec.cands || [];
    return c.length === 1 && !c[0].archived ? c[0] : null;
  }

  /* -- the card ------------------------------------------------ */
  function cardHtml(d) {
    var u = U(d.id), x = d.data || {}, st = PILL[d.status] ? d.status : 'waiting';
    var h = '<article class="ixd-card" data-ixd-card="' + esc(d.id) + '">';
    h += '<div class="ixd-hd"><span class="ixd-pill ixd-pill--' + st + '">' + PILL[st] + '</span><span class="ixd-src" title="' + esc(sourceLabel(d)) + '">' + esc(sourceLabel(d)) + '</span></div>';
    h += '<button type="button" class="ixd-name" data-ixd-go="' + esc(d.id) + '" title="' + esc(d.name || '') + '">' + esc(d.name || 'Untitled ' + NOUN[d.kind]) + '</button>';
    h += '<div class="ixd-where" title="' + esc(whereLine(d)) + '">' + esc(whereLine(d)) + '</div>';
    if (d.kind === 'article') {
      var ph = photosOf(d), slots = '';
      for (var i = 0; i < 3; i++) {
        if (ph[i]) slots += '<span class="ixd-ph"><img src="' + esc(ucThumb(ph[i])) + '" alt="" loading="lazy">' + (i === 2 && ph.length > 3 ? '<b>+' + (ph.length - 3) + '</b>' : '') + '</span>';
        else slots += '<span class="ixd-ph ixd-ph--none">' + (i === 0 && !ph.length ? 'No photos' : '') + '</span>';
      }
      h += '<div class="ixd-stage">' + slots + '</div>';
    } else {
      h += '<div class="ixd-facts">' + factsOf(d).map(function (f) {
        return '<div class="ixd-fact"><span class="ixd-fk">' + esc(f.k) + '</span><span class="ixd-fv" title="' + esc(f.v) + '">' + esc(f.v) + '</span></div>';
      }).join('') + '</div>';
    }
    /* what it needs, then what it has */
    var lines = '', needs = d.needs || [], shown = 0, MAX = 3;
    needs.forEach(function (t) {
      if (shown >= MAX) return; shown++;
      if (st === 'waiting') { lines += '<li class="ixd-li ixd-li--wait"><i></i><span>' + esc(t) + '</span></li>'; return; }
      var rt = routeOf(d, t);
      lines += '<li class="ixd-li ixd-li--need"><i></i><button type="button" class="ixd-lk" data-ixd-go="' + esc(d.id) + '" data-ixd-to="' + esc(rt ? rt.go : '') + '">' +
        esc(t) + ' <b>' + esc(rt ? rt.label : 'Open') + ' →</b></button></li>';
    });
    if (needs.length > MAX) lines += '<li class="ixd-li ixd-li--more"><span>+' + (needs.length - MAX) + ' more: ' + esc(GO[st]) + ' shows them all.</span></li>';
    var hasMax = needs.length ? 1 : MAX + 1;   /* v1.0.1: with needs on the card, one green line, so nothing is cut in half */
    hasLines(d).slice(0, hasMax).forEach(function (t) { if (shown >= MAX + 1) return; shown++; lines += '<li class="ixd-li ixd-li--has"><i></i><span>' + esc(t) + '</span></li>'; });
    if (st === 'waiting' && x.fromForm !== true) lines += shown < MAX + 1 ? '<li class="ixd-li ixd-li--wait"><i></i><span>You can open it now and fill in the rest yourself.</span></li>' : '';
    h += '<ul class="ixd-lines">' + lines + '</ul>';
    /* the result of an action, in the card */
    if (u.note) h += '<div class="ixd-note ixd-note--' + (u.tone || 'info') + '" role="status">' + esc(u.note) + '</div>';
    /* actions */
    var cand = oneCandidate(d);
    if (u.confirm) {
      h += '<div class="ixd-ask">Discard this draft? It is deleted from the Drafts tab and cannot be brought back. ' +
           (x.fromForm ? 'Its photos stay in the media library.' : d.kind === 'article' ? 'Its photos stay in Intake.' : 'Nothing in Webflow changes.') + '</div>';   // HC-P-C2-1
      h += '<div class="ixd-acts"><button type="button" class="ixd-btn ixd-btn--danger" data-ixd-discard-yes="' + esc(d.id) + '"' + (u.busy ? ' disabled' : '') + '>' + (u.busy ? 'Discarding…' : 'Discard draft') + '</button>' +
           '<button type="button" class="ixd-btn ixd-btn--quiet" data-ixd-discard-no="' + esc(d.id) + '"' + (u.busy ? ' disabled' : '') + '>Keep it</button></div>';
    } else {
      if (cand && !u.done) {
        h += '<div class="ixd-acts"><button type="button" class="ixd-btn ixd-btn--match" data-ixd-same="' + esc(d.id) + '"' + (u.busy ? ' disabled' : '') + '>' +
             (u.busy === 'update' ? 'Updating…' : esc('Same as ' + cand.name + (cand.date ? ', ' + niceDate(cand.date) : '') + ': update it')) + '</button></div>';
      }
      if (!u.done) {
        h += '<div class="ixd-acts"><button type="button" class="ixd-btn ixd-btn--go" data-ixd-go="' + esc(d.id) + '"' + (u.busy ? ' disabled' : '') + '>' + esc(cand ? 'It’s new: open and fix' : GO[st]) + '</button>' +
             '<button type="button" class="ixd-btn ixd-btn--discard" data-ixd-discard="' + esc(d.id) + '"' + (u.busy ? ' disabled' : '') + '>Discard draft</button></div>';
      }
    }
    return h + '</article>';
  }

  /* -- the tab -------------------------------------------------- */
  function rowsFor(kind) {
    var L = D.lists[kind]; if (!L) return [];
    var f = F(kind);
    return L.rows.filter(function (d) {
      if (f.status && d.status !== f.status) return false;
      if (f.issue === '__none') return !d.printIssue;
      if (f.issue && d.printIssue !== f.issue) return false;
      return true;
    }).sort(function (a, b) {
      return (ORDER[a.status] || 0) - (ORDER[b.status] || 0) || String(a.printIssue || '').localeCompare(String(b.printIssue || '')) ||
        (parseInt(a.pages, 10) || 0) - (parseInt(b.pages, 10) || 0) || String(a.name || '').localeCompare(String(b.name || ''));
    });
  }
  function issuesFor(kind) {
    var L = D.lists[kind], seen = {}, out = [], none = false;
    ((L && L.rows) || []).forEach(function (d) { if (d.printIssue) { if (!seen[d.printIssue]) { seen[d.printIssue] = 1; out.push(d.printIssue); } } else none = true; });
    out.sort();
    if (F(kind).issue && F(kind).issue !== '__none' && !seen[F(kind).issue]) out.unshift(F(kind).issue);   // picked from Print Issues, none left
    return { list: out, none: none };
  }
  function infoBadge() {
    if (!window.IxInfo || typeof window.IxInfo.badge !== 'function') return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Drafts',
      blurb: 'Unfinished articles, events and listings, kept in our own store until they are finished or discarded. The drafting job ' +
             'makes them from a print issue after Intake Review’s Finish; the forms make them with Keep as draft.\n\n' +
             'The big button opens the draft where it is finished: the article form, or the Create events / Create listings card. ' +
             'A red item opens that spot. The draft is deleted once Webflow shows the item it became. Discard deletes the draft only.',
      scenarios: [
        { name: 'ix-content · GET /drafts', note: 'the counts, and one kind with its data when a Drafts tab opens (TA_CONFIG.contentUrl)' },
        { name: 'ix-content · POST /drafts/delete', note: 'Discard (discarded), and a finished draft once its item is confirmed (finished)' },
        { name: 'Scenario G', note: 'the event card’s “Same as …: update it” (ta-create-events send)' },
        { name: 'ix-asset-list · /list?type=event&fresh=1', note: 'the fresh read that confirms that update' }
      ],
      companions: 'content-library v1.0.97 · ta-create-from-print v1.3.3 · ta-create-events v1.0.16 · ta-create-listings v1.0.13 · ta-asf v1.12.32 · ta-asf-article v1.0.53 · ix-draft-job v1.2.0'
    });
  }
  function draw() {
    var host = D.host;
    if (!host || !host.isConnected) return;
    css();
    var kind = D.kind, L = D.lists[kind] || { loading: true, rows: [] }, f = F(kind), noun = NOUN[kind];
    var iss = issuesFor(kind), rows = rowsFor(kind), all = L.rows || [];
    var n = { needs: 0, ok: 0, waiting: 0 }; rows.forEach(function (d) { if (n[d.status] != null) n[d.status]++; });
    var h = '<div class="ixd ix-own" data-ixd="1">';
    h += '<div class="ixd-bar">';
    h += '<label class="ixd-fl">Print issue <select class="ixd-sel' + (f.issue ? ' is-set' : '') + '" data-ixd-f="issue">' +
         '<option value="">All</option>' + iss.list.map(function (i) { return '<option value="' + esc(i) + '"' + (f.issue === i ? ' selected' : '') + '>' + esc(i) + '</option>'; }).join('') +
         (iss.none ? '<option value="__none"' + (f.issue === '__none' ? ' selected' : '') + '>No print issue</option>' : '') + '</select></label>';
    if (f.issue) h += '<button type="button" class="ixd-cancel" data-ixd-clear="issue">cancel</button>';
    h += '<label class="ixd-fl">Status <select class="ixd-sel' + (f.status ? ' is-set' : '') + '" data-ixd-f="status">' +
         [['', 'All'], ['needs', 'Needs you'], ['ok', 'Ready'], ['waiting', 'Waiting']].map(function (o) {
           return '<option value="' + o[0] + '"' + (f.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    if (f.status) h += '<button type="button" class="ixd-cancel" data-ixd-clear="status">cancel</button>';
    h += '<span class="ixd-sum">' + (L.loading && !all.length ? 'Reading the drafts…'
         : rows.length + ' shown' + (n.needs ? ' · ' + n.needs + ' need' + (n.needs === 1 ? 's' : '') + ' you' : '') + (n.ok ? ' · ' + n.ok + ' ready' : '') +
           (n.waiting ? ' · ' + n.waiting + ' waiting' : '') + (rows.length > 1 ? ' · needs-you first' : '')) + '</span>';
    h += '<span class="ixd-info">' + infoBadge() + '</span></div>';
    /* the same issue's other kinds, one click away */
    if (f.issue && f.issue !== '__none' && D.issues) {
      var other = ['article', 'event', 'listing'].filter(function (k) { return k !== kind && D.issues[f.issue + '|' + k]; });
      if (other.length) h += '<div class="ixd-also">Also on ' + esc(f.issue) + ': ' + other.map(function (k) {
        var c = D.issues[f.issue + '|' + k];
        return '<button type="button" class="ixd-lk ixd-lk--plain" data-ixd-type="' + TYPE_OF[k] + '">' + c + ' ' + NOUN[k] + (c === 1 ? '' : 's') + ' →</button>';
      }).join(' · ') + '</div>';
    }
    if (L.err) h += '<div class="ixd-note ixd-note--bad" role="alert">' + esc(L.err) + ' <button type="button" class="ixd-lk ixd-lk--plain" data-ixd-retry="1">Try again</button></div>';
    if (!rows.length && !L.loading && !L.err) {
      h += '<div class="ixd-empty"><b>' + (all.length ? 'No ' + noun + ' drafts match these filters.' : 'No ' + noun + ' drafts.') + '</b>' +
           (all.length ? '' : '<span>A draft appears here when the drafting job reads a print issue (after Intake Review’s Finish), or when a new ' + noun + ' is kept with Keep as draft.</span>') + '</div>';
    } else {
      h += '<div class="ixd-grid">' + rows.map(cardHtml).join('') + '</div>';
    }
    h += '</div>';
    if (host.__ixd !== h) { host.innerHTML = h; host.__ixd = h; }
  }

  /* -- actions ------------------------------------------------- */
  function byId(id) {
    var out = null;
    Object.keys(D.lists).forEach(function (k) { (D.lists[k].rows || []).forEach(function (d) { if (d.id === id) out = d; }); });
    return out;
  }
  function say(id, note, tone) { var u = U(id); u.note = note; u.tone = tone || 'info'; draw(); }
  function finish(d, to) {
    var x = d.data || {}, u = U(d.id);
    if (to && /^view:/.test(to)) {
      var aid = to.slice(5);
      if (window.InbxAssetWorkbench && typeof window.InbxAssetWorkbench.open === 'function') { window.InbxAssetWorkbench.open({ assetType: 'article', assetId: aid }); return; }
      say(d.id, 'The article View (Asset Workbench) is not on this page, so the existing article cannot be shown here.', 'bad'); return;
    }
    u.note = ''; u.done = false;
    var ok = false;
    if (x.fromForm) {
      if (!window.InbxASF || typeof window.InbxASF.open !== 'function') { say(d.id, 'The form (ta-asf) is not on this page, so the draft cannot open.', 'bad'); return; }
      (x.media || []).forEach(function (m) {
        if (m && m.mediaId && typeof window.InbxASF.addMedia === 'function') { try { window.InbxASF.addMedia({ mediaId: m.mediaId, imageUrl: m.imageUrl, name: m.name || '' }); } catch (e) {} }
      });
      ok = window.InbxASF.open({ mode: 'create', assetType: x.assetType || (d.kind === 'listing' ? 'realestate' : d.kind), start: false,
        tenantId: taId() || null, noWorkbench: true, prefill: x.prefill || {}, printSource: x.printSource && x.printSource.pdfUrl ? x.printSource : null,
        bodyFromReader: x.bodyFromReader === true, articleType: x.articleType || '', draft: { id: d.id, kind: d.kind }, jumpTo: to || '',
        draftPhotos: Array.isArray(x.media) ? x.media : [],   // v1.0.3
        onClosed: function () { refreshSoon(); } });
    } else if (d.kind === 'article') {
      var CF = window.InbxCreateFromPrint;
      if (!CF || typeof CF.openDraft !== 'function') { say(d.id, 'Create from print v1.3.3 is not on this page, so the draft cannot open.', 'bad'); return; }
      ok = CF.openDraft({ draft: d, jumpTo: to || '', onDone: function () { refreshSoon(); } });
    } else {
      var M = d.kind === 'event' ? window.InbxCreateEvents : window.InbxCreateListings;
      var file = d.kind === 'event' ? 'Create events v1.0.16' : 'Create listings v1.0.13';
      if (!M || typeof M.openDraft !== 'function') { say(d.id, file + ' is not on this page, so the draft cannot open.', 'bad'); return; }
      ok = M.openDraft({ draft: d, onFinished: function (r) { finished(d, r.itemId); } });
    }
    if (ok === false) say(d.id, 'It did not open. The draft is unchanged.', 'bad');
  }
  /* A panel confirmed the item in Webflow: delete the draft (finished). */
  function finished(d, itemId) {
    return api('/drafts/delete', { taId: taId(), ids: [d.id], why: 'finished', itemId: itemId }).then(function (j) {
      var r = (j.results || [])[0]; if (r && r.ok === false) throw new Error(r.error || 'refused');
      tell(); refreshSoon();
    }).catch(function (e) {
      U(d.id).keep = true;
      say(d.id, 'The ' + NOUN[d.kind] + ' is in Webflow, but this draft could not be removed (' + errText(e) + '). Discard it.', 'bad');
    });
  }
  function discard(d) {
    var u = U(d.id); u.busy = true; draw();
    api('/drafts/delete', { taId: taId(), ids: [d.id], why: 'discarded' }).then(function (j) {
      var r = (j.results || [])[0]; if (r && r.ok === false) throw new Error(r.error || 'refused');
      u.busy = false; u.confirm = false;
      var L = D.lists[d.kind]; if (L) L.rows = L.rows.filter(function (x) { return x.id !== d.id; });
      tell(); loadCounts(); draw();
    }).catch(function (e) { u.busy = false; u.confirm = false; say(d.id, 'Not discarded: ' + errText(e) + '. The draft is unchanged.', 'bad'); });
  }
  /* "Same as …: update it" — Scenario G through the panel's own rules, then a fresh read decides. */
  function updateSame(d) {
    var M = window.InbxCreateEvents, cand = oneCandidate(d), u = U(d.id), x = d.data || {};
    if (!cand) return;
    if (!M || typeof M.plan !== 'function' || typeof M.send !== 'function') { say(d.id, 'Create events v1.0.16 is not on this page, so it cannot update here. Open and fix instead.', 'bad'); return; }
    var issue = d.printIssue || x.issueName || '';
    u.busy = 'update'; u.note = 'Updating ' + q(cand.name) + '…'; u.tone = 'info'; draw();
    M.loadExisting(true).then(function (existing) {
      var item = {}; for (var k in (x.x || {})) item[k] = x.x[k];
      item.pdfPage = x.pdfPage; item.pick = 'same:' + cand.id;
      var v = (M.plan({ items: [item], issueName: issue, existing: existing }) || [])[0];
      if (!v || v.act !== 'upd' || !v.match || v.match.id !== cand.id) throw new Error('the panel would not update that event from this draft' + (v && v.why ? ' (' + v.why + ')' : ''));
      if (v.upToDate || !v.update) return { same: true };
      return M.send(v.update).then(function () { return M.loadExisting(true); }).then(function (fresh) {
        var it = ((fresh && fresh.items) || []).filter(function (e) { return e.id === cand.id; })[0];
        var lines = String((it && it.fieldData && it.fieldData['print-issue-source']) || '').split(/\r?\n/).map(function (s) { return s.trim(); });
        var want = v.update.fields && v.update.fields.printIssueSource;
        return { shown: !!it && (!want || !issue || lines.indexOf(issue) !== -1) };
      });
    }).then(function (o) {
      if (o.same || o.shown) {
        u.busy = false; u.done = true; u.keep = true;
        say(d.id, o.same ? q(cand.name) + ' already holds all of this. The draft is removed.' : 'Updated ' + q(cand.name) + ' and checked in Webflow. The draft is removed.', 'ok');
        return finished(d, cand.id);
      }
      u.busy = false;
      say(d.id, 'Scenario G said it updated ' + q(cand.name) + ', but the event list does not show this issue on it yet. The draft stays: check the event in the Live tab.', 'bad');
    }).catch(function (e) {
      u.busy = false;
      say(d.id, 'Not updated: ' + errText(e) + '. The draft is unchanged.', 'bad');
    });
  }
  function tell() { jobRecount(); var b = bus(); if (b) { try { b.emit('drafts:changed', {}); } catch (e) {} } }   /* v1.0.1: the job recounts only here */

  function onClick(e) {
    var t = e.target, a;
    if (!t || !t.closest || !D.host || !D.host.contains(t)) return;
    if ((a = t.closest('[data-ixd-discard-yes]'))) { var d1 = byId(a.getAttribute('data-ixd-discard-yes')); if (d1 && !a.disabled) discard(d1); return; }
    if ((a = t.closest('[data-ixd-discard-no]'))) { var u0 = U(a.getAttribute('data-ixd-discard-no')); u0.confirm = false; draw(); return; }
    if ((a = t.closest('[data-ixd-discard]'))) { var u1 = U(a.getAttribute('data-ixd-discard')); u1.confirm = true; u1.note = ''; draw(); return; }
    if ((a = t.closest('[data-ixd-same]'))) { var d2 = byId(a.getAttribute('data-ixd-same')); if (d2 && !a.disabled) updateSame(d2); return; }
    if ((a = t.closest('[data-ixd-go]'))) { var d3 = byId(a.getAttribute('data-ixd-go')); if (d3 && !a.disabled) finish(d3, a.getAttribute('data-ixd-to') || ''); return; }
    if ((a = t.closest('[data-ixd-clear]'))) { F(D.kind)[a.getAttribute('data-ixd-clear')] = ''; draw(); return; }
    if ((a = t.closest('[data-ixd-retry]'))) { refresh(); return; }
    if ((a = t.closest('[data-ixd-type]'))) { var ty = a.getAttribute('data-ixd-type'); openDrafts({ type: ty, issue: F(D.kind).issue }); return; }
  }
  function onChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute || !D.host || !D.host.contains(t)) return;
    var k = t.getAttribute('data-ixd-f'); if (!k) return;
    F(D.kind)[k] = t.value; draw();
  }

  /* -- public -------------------------------------------------- */
  /* Content Library calls this each time it draws its Drafts tab. */
  function mount(host, o) {
    o = o || {};
    var kind = KIND_OF[o.type] || 'article';
    if (o.issue != null) F(kind).issue = String(o.issue);
    var fresh = D.kind !== kind || !D.lists[kind] || (Date.now() - (D.lists[kind].at || 0) > 60000);
    D.host = host; D.type = o.type || TYPE_OF[kind]; D.kind = kind;
    if (!host.__ixdBound) {
      host.__ixdBound = true;
      host.addEventListener('click', onClick);
      host.addEventListener('change', onChange);
    }
    host.__ixd = '';
    draw();
    if (fresh && !(D.lists[kind] && D.lists[kind].loading)) loadKind(kind);
  }
  function count(type) { var k = KIND_OF[type] || type; return D.counts ? (D.counts[k] || 0) : null; }
  function onCounts(fn) { if (typeof fn === 'function') D.countFns.push(fn); }
  /* Print Issues' count link: Content Library's own openDrafts does the tab work; this picks the kind. */
  function pickType(issue) {
    if (!D.issues) return 'articles';
    var ks = ['article', 'event', 'listing'].filter(function (k) { return D.issues[issue + '|' + k]; });
    return TYPE_OF[ks[0] || 'article'];
  }
  function openDrafts(o) {
    o = o || {};
    var type = o.type || pickType(o.issue || '');
    if (o.issue != null) F(KIND_OF[type]).issue = String(o.issue);
    var CL = window.InbxContentLibrary;
    if (CL && typeof CL.openDrafts === 'function') { CL.openDrafts({ type: type, issue: o.issue }); return true; }
    toast('Content Library v1.0.97 is not on this page, so the Drafts tab cannot open.', 'error');
    return false;
  }

  /* -- styles (the page reset and the site's heading styles: [data-ixd] and !important) -- */
  function css() {
    if (document.getElementById('ixd-css')) return;
    var s = document.createElement('style'); s.id = 'ixd-css';
    var t =
      '.ixd{font-family:Sen,system-ui,sans-serif;color:' + C.ink + ';font-size:14px;line-height:1.4;padding:4px 0 40px}' +
      '.ixd *{box-sizing:border-box;font-family:Sen,system-ui,sans-serif;letter-spacing:normal;text-transform:none}' +
      '.ixd .ixd-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0 16px}' +
      '.ixd .ixd-fl{display:flex;align-items:center;gap:8px;font-size:13px;color:' + C.mute + ';margin:0}' +
      '.ixd .ixd-sel{font-size:13px;height:34px;padding:0 10px;border:1px solid ' + C.line + ';border-radius:8px;background:' + C.paper + ';color:' + C.ink + ';max-width:260px}' +
      '.ixd .ixd-sel.is-set{border:1.5px solid ' + C.gold + '}' +
      '.ixd .ixd-cancel{border:0;background:transparent;font-size:12px;color:' + C.info + ';text-decoration:underline;padding:0 4px 0 0;cursor:pointer}' +
      '.ixd .ixd-sum{flex:1;text-align:right;font-size:13px;color:' + C.mute + ';white-space:nowrap}' +
      '.ixd .ixd-also{font-size:13px;color:' + C.mid + ';margin:-6px 0 14px}' +
      '.ixd .ixd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}' +
      '.ixd .ixd-card{height:410px;background:' + C.paper + ';border:1px solid ' + C.line + ';border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:10px;overflow:hidden;margin:0}' +
      '.ixd .ixd-hd{display:flex;align-items:center;gap:8px;height:24px;flex:none}' +
      '.ixd .ixd-pill{font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;white-space:nowrap}' +
      '.ixd .ixd-pill--ok{background:' + C.okPale + ';color:' + C.ok + '}' +
      '.ixd .ixd-pill--needs{background:' + C.badPale + ';color:' + C.badDeep + '}' +
      '.ixd .ixd-pill--waiting{background:' + C.quietPale + ';color:' + C.quiet + '}' +
      '.ixd .ixd-src{flex:1;min-width:0;text-align:right;font-size:12px;color:' + C.mute + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ixd .ixd-name{display:block;width:100%;text-align:left;border:0;background:transparent;padding:0;margin:0;font-size:17px;font-weight:700;line-height:1.3;height:44px;overflow:hidden;color:' + C.ink + ';cursor:pointer;flex:none}' +
      '.ixd .ixd-name:hover{text-decoration:underline}' +
      '.ixd .ixd-where{font-size:13px;color:' + C.mid + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:18px;flex:none}' +
      '.ixd .ixd-stage{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;height:92px;flex:none}' +
      '.ixd .ixd-ph{position:relative;border-radius:6px;overflow:hidden;background:' + C.deep + ';border:1px solid ' + C.soft + ';display:flex;align-items:center;justify-content:center;font-size:11px;color:' + C.mute + '}' +
      '.ixd .ixd-ph img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.ixd .ixd-ph b{position:absolute;right:4px;bottom:4px;font-size:11px;background:' + C.ink + ';color:' + C.paper + ';padding:1px 6px;border-radius:999px}' +
      '.ixd .ixd-ph--none{background:' + C.warm + ';border:1px dashed ' + C.line + '}' +
      '.ixd .ixd-facts{height:104px;flex:none;border-radius:8px;background:' + C.warm + ';border:1px solid ' + C.soft + ';padding:9px 12px;display:flex;flex-direction:column;gap:3px;font-size:13px}' +
      '.ixd .ixd-fact{display:flex;gap:8px;min-width:0}' +
      '.ixd .ixd-fk{flex:0 0 52px;color:' + C.mute + '}' +
      '.ixd .ixd-fv{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + C.ink + '}' +
      '.ixd .ixd-lines{flex:1;min-height:0;overflow:hidden;list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;font-size:13px;line-height:1.35}' +
      '.ixd .ixd-li{display:flex;gap:8px;align-items:flex-start;margin:0;padding:0;color:' + C.mid + '}' +
      '.ixd .ixd-li i{flex:none;width:10px;height:10px;margin-top:4px;border-radius:50%;border:2px solid ' + C.mute + ';background:' + C.paper + '}' +
      '.ixd .ixd-li--need i{border-color:' + C.bad + '}' +
      '.ixd .ixd-li--has i{border-color:' + C.ok + ';background:' + C.ok + '}' +
      '.ixd .ixd-li--more{padding-left:18px;color:' + C.mute + ';font-size:12px}' +
      '.ixd .ixd-lk{border:0;background:transparent;padding:0;margin:0;text-align:left;font-size:13px;line-height:1.35;color:' + C.badDeep + ';text-decoration:underline;text-underline-offset:2px;cursor:pointer}' +
      '.ixd .ixd-lk b{white-space:nowrap;font-weight:700}' +
      '.ixd .ixd-lk--plain{color:' + C.info + '}' +
      '.ixd .ixd-note{flex:none;border-radius:8px;padding:8px 12px;font-size:13px;line-height:1.4}' +
      '.ixd .ixd-note--info{background:' + C.infoPale + ';color:' + C.info + '}' +
      '.ixd .ixd-note--ok{background:' + C.okPale + ';color:' + C.ok + '}' +
      '.ixd .ixd-note--bad{background:' + C.badPale + ';color:' + C.badDeep + '}' +
      '.ixd .ixd-ask{flex:none;border-radius:8px;background:' + C.badPale + ';color:' + C.badDeep + ';padding:9px 12px;font-size:13px;line-height:1.4}' +
      '.ixd .ixd-acts{display:flex;gap:10px;align-items:center;flex:none}' +
      '.ixd .ixd-btn{height:42px;padding:0 16px;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ixd .ixd-btn:disabled{opacity:.55;cursor:default}' +
      '.ixd .ixd-btn--go{flex:1;border:1px solid ' + C.ink + ';background:' + C.ink + ';color:' + C.paper + '}' +
      '.ixd .ixd-btn--discard{border:1px solid ' + C.line + ';background:' + C.paper + ';color:' + C.bad + '}' +
      '.ixd .ixd-btn--danger{flex:1;border:1px solid ' + C.bad + ';background:' + C.bad + ';color:' + C.paper + '}' +
      '.ixd .ixd-btn--quiet{border:1px solid ' + C.line + ';background:' + C.paper + ';color:' + C.ink + '}' +
      '.ixd .ixd-btn--match{flex:1;height:38px;font-size:13px;border:1px solid ' + C.info + ';background:' + C.infoPale + ';color:' + C.info + '}' +
      '.ixd .ixd-empty{border:1px dashed ' + C.line + ';border-radius:12px;background:' + C.warm + ';padding:28px;text-align:center;color:' + C.mid + ';display:flex;flex-direction:column;gap:6px;align-items:center}' +
      '.ixd .ixd-empty b{color:' + C.ink + ';font-size:15px}' +
      '.ixd .ixd-info{flex:none}' +
      /* the page reset paints every element white inside the publisher wrapper: the inner parts say transparent */
      '.ixd .ixd-bar,.ixd .ixd-fl,.ixd .ixd-sum,.ixd .ixd-also,.ixd .ixd-grid,.ixd .ixd-hd,.ixd .ixd-src,.ixd .ixd-where,.ixd .ixd-fact,.ixd .ixd-fk,.ixd .ixd-fv,' +
      '.ixd .ixd-lines,.ixd .ixd-li,.ixd .ixd-li span,.ixd .ixd-acts,.ixd .ixd-info,.ixd .ixd-empty b,.ixd .ixd-empty span,.ixd .ixd-lk b{background:transparent}';
    s.textContent = t.replace(/\.ixd /g, '.ixd[data-ixd] ').replace(/^\.ixd\{/, '.ixd[data-ixd]{')
      .replace(/((?:background|color|border-color|border)(?:-color)?:[^;}]+)(?=[;}])/g, '$1 !important');
    document.head.appendChild(s);
  }

  /* -- wiring -------------------------------------------------- */
  function boot() {
    var tries = 0;
    (function go() {
      var b = bus();
      if (!(b && taId() && window.$memberstackDom)) { if (++tries < 40) setTimeout(go, 250); return; }
      if (b.on) {
        b.on('drafts:changed', refreshSoon);
        b.on('draft-job:changed', function () { if (!window.IxDraftJob || !window.IxDraftJob.state() || window.IxDraftJob.state().phase !== 'drafting') refreshSoon(); });
      }
      loadCounts();
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* v1.0.2 — for the Allocator */
  function forAlloc(allocId) { return (D.byAlloc && D.byAlloc[String(allocId || '')]) || null; }
  function openOne(id) {
    return api('/drafts/one?id=' + encodeURIComponent(id)).then(function (j) {
      if (!j || !j.draft) throw new Error('the draft was not found');
      finish(j.draft, '');
    }).catch(function (e) { toast('The draft could not be opened: ' + errText(e) + '.', 'error'); refreshSoon(); });
  }

  window.IxDrafts = { version: VERSION, file: FILE, mount: mount, count: count, onCounts: onCounts, refresh: refresh, openDrafts: openDrafts, pickType: pickType,
                      forAlloc: forAlloc, open: openOne };
})();
