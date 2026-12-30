/* ix-article-start-v1.0.5.js
   v1.0.5 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The photo tiles (IxUc.faces, ix-uc v1.1.0).

   ════════════════════════════════════════════════════════════════
   INBXIFY · ix-article-start — the New Article Record's start screen
   ── v1.0.4 (2 Dec 2026, ASF Rethink A5b · Compare with Print) — AN UPLOADED PDF IS A PRINT SOURCE. When the
      upload is a PDF, the engine is told its key (IxPdfPager.load's local:N), its page count and its name, so
      the form's Compare with print can show it in this session. Needs ta-create-from-print v1.3.1. A Word or
      text file, or screenshots, still give no print source. Nothing else changes. ──
   ── v1.0.3 (2 Dec 2026) — A PRINTED HEADLINE STAYS WHOLE. Jeff: don't split a title unless it would exceed the
      headline limit. When the reader splits a headline at a colon (or a dash) into headline and subtitle, the two
      are joined back as printed if the whole line fits the headline limit (the form's config/field-limits.json,
      60 today, through ctx.limit). Only a longer line stays split. The Text row says which it did. ──
   ── v1.0.2 (2 Dec 2026, Jeff by voice after Test 1) — STEP 3 IS TEXT AND PHOTOS. ──
     · The heading line answers the step: "Is it already here? No, no article like this yet." in salmon deep
       (--ix-salmon-deep). A likely existing article still shows its card under it and stops the rail.
     · The print item is one quiet line, not a box. A file or screenshots that look like a print item still ask.
     · Then two rows, Text and Photos, each saying its source and why: "Intake · <file>: the publisher's own
       file is in Intake, so it is used", or "Read from print · pages 20, 21: Intake had no text for this story,
       so the Transcriber read the print". Intake is the first source; the Transcriber is second. You can switch.
     · Its own fonts and colours win over the page's (the page's heading colour had turned the headings orange).
   ── v1.0.1 (2 Dec 2026, Test 1 nits) — one box at the band's width (ta-asf-article v1.0.47 places it); its own
      headings and words keep the start screen's colours and font (the page's heading colour had turned the block
      headings orange and the print line serif). ──
   ── v1.0.0 (2 Dec 2026, ASF Rethink A5 · Start screen) ──
   Ruled (Jeff, 2 Dec, canvas "ASF Start Screen mockups v0.1 · A5", boards 1 to 4):
     · The start screen is the first step INSIDE the New Article Record form. Every new article starts here:
       Content Library and Studio at step 1; the Allocator's Create and the Picker's tile at step 2 with the
       print item picked; Intake, Bundles, the Canvas and the Transcriber at step 3, already read.
     · Step 1 · Where it comes from: From print, Upload (Word, .txt, PDF), Screenshot; and a small
       "Start with an empty form" link for an article written from scratch.
     · Step 2 · Read it: the print issue's articles from the Allocator (ix-content /allocations, D1), or a file,
       or pasted shots; then ix-transcribe's Reading rules (Topic Kind, Headers, Fields, Pages) and Read.
     · Step 3 · Is it already here?: a likely existing article stops the form until it is answered ("Use that
       article" or "This is a different article"); the print link (or, for a file or shots, the offer to link
       it to a print item that looks like it); the Intake photos, best match first, ticked; what was read.
     · Step 4 · "Fill in the form" hands everything to the form (InbxASF.startApply). Print source is filled
       from the Allocator. The form then works exactly as before.
   The engine behind print matching, Intake photos and the write-back is ta-create-from-print v1.3.0
   (InbxCreateFromPrint.attach). Reading is ix-transcribe v1.1.4. This file only draws and steers.
   Needs: ta-asf v1.12.31, ta-asf-article v1.0.46, ta-create-from-print v1.3.0, ix-transcribe v1.1.4,
   ix-pdf-pager v1.1.0. Reads: ix-content GET /allocations (TA_CONFIG.contentUrl, staff login),
   ix-issue-data GET /plans (TA_CONFIG.planList). No Make call. Writes nothing.
   HARDCODING (HC-P-A5-n, provisional):
     HC-P-A5-1  a likely print match for a file or shots is a headline likeness of 0.6 or more (the same
                floor Create from print uses for "is there already an article", HC-P-CFP-14).
     HC-P-A5-2  Word files are read in the browser by mammoth 1.8.0 from jsDelivr, loaded only when a
                .docx is chosen.
     HC-P-A5-3  the accepted files: .docx .txt .pdf up to 20 MB; screenshots .png .jpg .webp up to 8 at once.
     HC-P-A5-4  the step words and the three source tiles' words.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxArticleStart) return;
  var VERSION = '1.0.5';
  var TAG = '[ix-article-start v' + VERSION + ']';

  var MATCH_AT = 0.6;                                                    /* HC-P-A5-1 */
  var MAMMOTH = 'https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js';   /* HC-P-A5-2 */
  var FILE_MAX = 20 * 1024 * 1024, SHOTS_MAX = 8;                         /* HC-P-A5-3 */
  var STEPS = ['Where it comes from', 'Read it', 'Is it already here?', 'The form, filled in'];   /* HC-P-A5-4 */

  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function keyOf(v) { return String(v == null ? '' : v).trim().toLowerCase().replace(/[\s_]+/g, '-'); }
  function toast(msg, tone) {
    if (window.IxToast && typeof window.IxToast.show === 'function') { try { window.IxToast.show(msg, tone || 'info'); return; } catch (e) {} }
    console.log(TAG, msg);
  }
  function T() { return window.IxTranscribe || null; }
  function CFP() { return window.InbxCreateFromPrint || null; }

  /* ── state, one per form open ─────────────────────────────── */
  var X = null;     // { ctx, host, St }
  function fresh(start) {
    return {
      step: 1, source: '', err: '',
      allocs: { state: 'idle', items: [], err: '' }, plans: {}, plansLoaded: false,
      issue: '', issueMenu: false, showBuilt: false, pick: null, pagesMode: false,
      rules: null, rulesFor: '', busy: false, msg: '', read: null, lastRead: null, useIntake: false,
      file: null, shots: [],
      eng: null, printMatch: null,     // { item, score, answer: '' | 'linked' | 'no' }
      wordsFrom: 'read', wordsChosen: false, readLabel: '',   // v1.0.2: Intake first unless you choose
      morePhotos: false,
      start: start || {}
    };
  }

  /* ── reads ────────────────────────────────────────────────── */
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the print list cannot be read'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in to Memberstack, so the print list cannot be read'); return t; });
  }
  function itemOf(r) {
    var f = r.fields || {}, lb = r.labels || {};
    var plans = Array.isArray(r.plans) ? r.plans : (Array.isArray(f['publication-plans']) ? f['publication-plans'] : []);
    return {
      id: r.id, printTitle: String(f['print-title'] || f.name || ''), section: String(lb.section || f.section || ''),
      page: (r.page != null ? r.page : f.page), pdfPage: f['pdf-page'], pdfUrl: String(f['print-pdf-url'] || ''),
      issueName: String(f['print-issue-name'] || r.printIssue || ''), issuePages: Number(f['print-issue-pages']) || 0,
      byline: String(f.byline || ''), imageCount: Number(f['image-count']) || 0,
      type: keyOf(lb.type || ''), disposition: keyOf(lb.disposition || ''),
      built: String(f['asset-article'] || ''), plans: plans, updatedAt: r.updatedAt || ''
    };
  }
  function loadAllocs() {
    var St = X && X.St; if (!St || St.allocs.state === 'loading' || St.allocs.state === 'ok') return;
    var u = String(cfg().contentUrl || '').replace(/\/+$/, ''), ta = cfg().taItemId;
    if (!u || !ta) { St.allocs = { state: 'err', items: [], err: 'This page has no TA_CONFIG.contentUrl or taItemId, so the print issues cannot be listed.' }; paint(); return; }
    St.allocs.state = 'loading'; paint();
    var mine = St;
    memberToken().then(function (t) {
      return fetch(u + '/allocations?taId=' + encodeURIComponent(ta), { headers: { Authorization: 'Bearer ' + t }, ixQuiet: true, credentials: 'omit' });
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status)); return j; });
    }).then(function (j) {
      if (!X || X.St !== mine) return;
      var items = (j.rows || []).map(itemOf).filter(function (it) {
        return it.type === 'article' && !/park|hide|not-for/.test(it.disposition) && it.printTitle;
      });
      mine.allocs = { state: 'ok', items: items, err: '' };
      if (!mine.issue) mine.issue = issues()[0] ? issues()[0].name : '';
      if (mine.pick && !mine.issue) mine.issue = mine.pick.issueName;
      paint();
      if (mine.step === 3) findPrintMatch();
    }).catch(function (e) {
      if (!X || X.St !== mine) return;
      mine.allocs = { state: 'err', items: [], err: 'The print issues could not be read: ' + ((e && e.message) || e) + '.' };
      paint();
    });
    loadPlans();
  }
  function loadPlans() {
    var St = X && X.St; if (!St || St.plansLoaded) return;
    St.plansLoaded = true;
    var u = cfg().planList, ta = cfg().taItemId;
    if (!u || !ta) return;
    fetch(u + (u.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta), { credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!X || X.St !== St) return;
        (j && j.plans || []).forEach(function (p) { if (p && p.id) St.plans[p.id] = p.name || p.issueNo || p.slug || ''; });
        paint();
      }).catch(function () {});
  }
  function issueDate(name) { var t = Date.parse('1 ' + name); return isNaN(t) ? 0 : t; }
  function issues() {
    var by = {}, out = [];
    (X.St.allocs.items || []).forEach(function (it) {
      var k = it.issueName || 'Print issue with no name';
      if (!by[k]) { by[k] = { name: k, items: [], at: 0 }; out.push(by[k]); }
      by[k].items.push(it);
      var t = Date.parse(it.updatedAt) || 0; if (t > by[k].at) by[k].at = t;
    });
    out.sort(function (a, b) { return (issueDate(b.name) - issueDate(a.name)) || (b.at - a.at); });
    out.forEach(function (g) { g.items.sort(function (a, b) { return (parseInt(a.page, 10) || 0) - (parseInt(b.page, 10) || 0); }); });
    return out;
  }
  function curIssue() { var n = X.St.issue; return issues().filter(function (g) { return g.name === n; })[0] || null; }

  /* ── the engine (ta-create-from-print v1.3.0) ─────────────── */
  function attach(job) {
    var St = X.St;
    if (!CFP() || typeof CFP().attach !== 'function') { St.err = 'Create from print v1.3.0 is not on this page, so print matching and Intake photos are not available. Refresh; if it persists, it is missing from manifests/ta.json.'; St.eng = null; return null; }
    St.eng = CFP().attach(job, function () { paint(); });
    return St.eng;
  }
  function engS() { return X.St.eng ? X.St.eng.state() : null; }

  /* ── steps ────────────────────────────────────────────────── */
  function setSource(src) {
    var St = X.St;
    St.source = src; St.step = 2; St.err = ''; St.msg = ''; St.read = null;
    dropRules();
    if (src === 'print') loadAllocs();
    if (src === 'upload' || src === 'shot') mountRules();
    paint();
  }
  function pickItem(it) {
    var St = X.St;
    St.pick = it; St.pagesMode = false; St.msg = ''; St.err = ''; St.read = null; St.useIntake = false;
    if (it.issueName) St.issue = it.issueName;
    attach({ allocation: it, origin: (St.start.job && St.start.job.allocation && St.start.job.allocation.id === it.id) ? St.start.job.origin || 'start' : 'start',
             planId: St.start.job && St.start.job.allocation && St.start.job.allocation.id === it.id ? St.start.job.planId : '',
             slotId: St.start.job && St.start.job.allocation && St.start.job.allocation.id === it.id ? St.start.job.slotId : '',
             returnUrl: St.start.job && St.start.job.returnUrl, board: St.start.job && St.start.job.board,
             onDone: St.start.job && St.start.job.onDone });
    mountRules();
    paint();
  }
  function pagesInstead() {
    var St = X.St, g = curIssue(), first = g && g.items.filter(function (i) { return i.pdfUrl; })[0];
    if (!first) { St.err = 'This print issue has no stored PDF, so its pages cannot be read.'; paint(); return; }
    St.pick = null; St.pagesMode = { pdfUrl: first.pdfUrl, issueName: first.issueName, issuePages: first.issuePages };
    if (St.eng) { St.eng.detach(); St.eng = null; }
    mountRules(); paint();
  }
  function back() {
    var St = X.St;
    if (St.busy) return;
    if (St.step === 3) { St.step = 2; mountRules(); paint(); return; }
    if (St.step === 2) { St.step = 1; St.source = ''; dropRules(); if (St.eng) { St.eng.detach(); St.eng = null; } St.pick = null; St.pagesMode = false; paint(); }
  }

  /* ── the reading rules (ix-transcribe's panel) ─────────────── */
  function dropRules() { X.St.rules = null; X.St.rulesFor = ''; }
  function rulesKey() {
    var St = X.St;
    if (St.source === 'print') return St.pick ? 'p:' + St.pick.id : (St.pagesMode ? 'pp:' + St.pagesMode.pdfUrl : '');
    if (St.source === 'upload') return St.file ? 'u:' + St.file.name + ':' + (St.file.pdfKey || 'text') : 'u:';
    return 's:';
  }
  function mountRules() {
    var St = X.St;
    if (!T() || typeof T().panel !== 'function') { St.err = 'The Transcriber engine (ix-transcribe v1.1.4) is not on this page. Refresh; if it persists, it is missing from manifests/ta.json.'; return; }
    var key = rulesKey();
    if (St.rules && St.rulesFor === key) return;
    var pdf = null;
    if (St.source === 'print' && St.pick && St.pick.pdfUrl) pdf = { url: St.pick.pdfUrl, pdfPage: St.pick.pdfPage, page: St.pick.page, issuePages: St.pick.issuePages, title: St.pick.issueName };
    else if (St.source === 'print' && St.pagesMode) pdf = { url: St.pagesMode.pdfUrl, pdfPage: 1, page: '', issuePages: St.pagesMode.issuePages, title: St.pagesMode.issueName, pages: [] };
    else if (St.source === 'upload' && St.file && St.file.pdfKey) pdf = { url: St.file.pdfKey, pdfPage: 1, page: '', issuePages: St.file.pages || 0, plain: true, pages: [1] };
    var place = St.source === 'print' ? 'create-from-print' : St.source === 'upload' ? 'article-start-upload' : 'article-start-shot';
    St.rules = T().panel({
      place: place,
      defaults: { kind: 'auto', headers: 'print', fields: 'all' },
      pdf: pdf,
      readLabel: 'Read and check for matches →',
      onCancel: function () {},
      onRead: function (rules) { readNow(rules); }
    });
    St.rulesFor = key;
  }
  function canRead() {
    var St = X.St;
    if (St.source === 'print') return !!(St.pick || St.pagesMode);
    if (St.source === 'upload') return !!(St.file && (St.file.html || St.file.text || St.file.pdfKey));
    if (St.source === 'shot') return St.shots.length > 0;
    return false;
  }
  function readNow(rules) {
    var St = X.St;
    if (!canRead()) { St.rules.message(esc(St.source === 'shot' ? 'Paste or drop a screenshot first.' : St.source === 'upload' ? 'Choose a file first.' : 'Pick the article on the left first.')); return; }
    var p, words = 'Reading… (10 to 60 seconds)';
    if (St.source === 'print') {
      var url = St.pick ? St.pick.pdfUrl : St.pagesMode.pdfUrl;
      if (!url) { St.rules.message('This print item has no stored PDF, so its words cannot be read. Use the Intake file, or Start with an empty form.'); return; }
      words = 'Reading ' + rules.pagesLabel + '… (10 to 60 seconds)';
      p = T().readPdf({ url: url, pages: rules.pages, rules: rules, focus: St.pick ? St.pick.printTitle : '' });
    } else if (St.source === 'upload' && St.file.pdfKey) {
      words = 'Reading ' + rules.pagesLabel + ' of ' + St.file.name + '…';
      p = T().readPdf({ url: St.file.pdfKey, pages: rules.pages, rules: rules });
    } else if (St.source === 'upload') {
      words = 'Reading ' + St.file.name + '…';
      p = T().readText({ html: St.file.html || '', text: St.file.text || '', rules: rules });
    } else {
      var imgs = St.shots.map(function (s) { return T().fromDataUrl(s.dataUrl); }).filter(Boolean);
      words = 'Reading ' + imgs.length + ' screenshot' + (imgs.length === 1 ? '' : 's') + '…';
      p = T().read({ images: imgs, rules: rules });
    }
    St.readLabel = St.source === 'print' ? rules.pagesLabel : (St.source === 'upload' && St.file && St.file.pdfKey ? rules.pagesLabel : '');   // v1.0.2
    St.busy = true; St.rules.busy(true, words); paint();
    var mine = St;
    p.then(function (r) {
      if (!X || X.St !== mine) return;
      mine.busy = false; mine.rules.busy(false);
      if (!r || !(r.title || r.body)) throw new Error(mine.pick ? 'the reader found no article headed “' + mine.pick.printTitle + '” on ' + rules.pagesLabel : 'the reader found no article in it');
      if (r.continues && mine.source === 'print') {
        mine.lastRead = r;
        var added = mine.rules.addPage((rules.lastPage || 0) + 1);
        mine.rules.message('The article goes on past ' + esc(rules.pagesLabel) + '. ' +
          (added ? 'The next page is now chosen: check it and read again. ' : 'Choose the page it continues on, then read again. ') +
          'Or <button type="button" class="ixt-link" data-as-useread>go on with what was read</button>.');
        paint();
        return;
      }
      afterRead(r);
    }).catch(function (e) {
      if (!X || X.St !== mine) return;
      mine.busy = false; if (mine.rules) mine.rules.busy(false);
      mine.rules.message('Nothing was read: ' + esc((e && e.message) || 'unknown error') + '. Try again.');
      paint();
    });
  }
  function localPdf() {   // v1.0.4 — an uploaded PDF, for Compare with print in this session
    var St = X.St, f = St.source === 'upload' ? St.file : null;
    return (f && f.pdfKey) ? { key: f.pdfKey, pages: f.pages || 0, name: f.name || '' } : null;
  }
  function afterRead(r) {
    var St = X.St;
    St.read = r; St.lastRead = null; St.wordsChosen = false;   // v1.0.2: wordsSrc() decides, Intake first
    if (r.truncated) toast('The reader ran out of room before the end of the article. Compare the end of the body with the source and add the rest.', 'err');
    if (r.headersMissing) toast('You chose Add headers, but the reader added none. Add them in the body (H2).', 'err');
    if (!(St.source === 'print' && St.pick)) {   // a file, shots or pages: match by the headline it has now
      attach({ allocation: { id: null, printTitle: r.title || '', byline: r.writername || '', imageCount: 0,
                             pdfUrl: St.pagesMode ? St.pagesMode.pdfUrl : '', issueName: St.pagesMode ? St.pagesMode.issueName : '',
                             issuePages: St.pagesMode ? St.pagesMode.issuePages : 0, pdfPage: 1, page: '' },
               noLink: true, upload: St.source !== 'print', origin: 'start', localPdf: localPdf() });
      St.printMatch = null;
      if (St.source !== 'print') { loadAllocs(); findPrintMatch(); }
    }
    St.step = 3;
    paint();
  }
  /* v1.0.0 — Intake already has the publisher's own file for this print item: skip reading (ruled 8 Oct). */
  function intakeText() {
    var s = engS(); if (!s || !s.proposal) return null;
    for (var k in s.proposal) { var f = s.proposal[k] && fileByIdS(k); if (f && f.kind === 'text') return f; }
    return null;
  }
  function fileByIdS(id) { return X.St.eng ? X.St.eng.fileById(id) : null; }

  /* ── a file or shots: does it look like a print item? ─────── */
  function findPrintMatch() {
    var St = X.St;
    if (!St.read || St.source === 'print' || (St.printMatch && St.printMatch.answer)) return;
    if (St.allocs.state !== 'ok' || !CFP() || !CFP().titleScore) return;
    var best = null;
    St.allocs.items.forEach(function (it) {
      if (it.built) return;
      var sc = CFP().titleScore(St.read.title || '', it.printTitle);
      if (sc >= MATCH_AT && (!best || sc > best.score)) best = { item: it, score: sc };
    });
    St.printMatch = best ? { item: best.item, score: best.score, answer: '' } : { item: null, score: 0, answer: '' };
    paint();
  }
  function linkPrint() {
    var St = X.St, pm = St.printMatch; if (!pm || !pm.item) return;
    pm.answer = 'linked';
    attach({ allocation: pm.item, origin: 'start' });   // the item's Intake photos and the write-back; the words stay the file's
    paint();
  }

  /* ── files and shots ──────────────────────────────────────── */
  var mammothP = null;
  function mammoth() {
    if (window.mammoth) return Promise.resolve(window.mammoth);
    if (mammothP) return mammothP;
    mammothP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = MAMMOTH; s.async = true;
      s.onload = function () { window.mammoth ? res(window.mammoth) : rej(new Error('the Word reader loaded but did nothing')); };
      s.onerror = function () { mammothP = null; rej(new Error('the Word reader (mammoth) could not be loaded')); };
      document.head.appendChild(s);
    });
    return mammothP;
  }
  function takeFile(f) {
    var St = X.St;
    if (!f) return;
    var name = f.name || 'file', ext = (name.match(/\.([a-z0-9]+)$/i) || [])[1] || '';
    ext = ext.toLowerCase();
    if (f.size > FILE_MAX) { St.err = name + ' is larger than 20 MB. Nothing was read.'; paint(); return; }
    if (['docx', 'txt', 'pdf'].indexOf(ext) < 0) { St.err = name + ' is not a Word (.docx), .txt or PDF file. Nothing was read.'; paint(); return; }
    St.err = ''; St.file = { name: name, kind: ext, loading: true }; dropRules(); paint();
    var mine = St;
    var p;
    if (ext === 'txt') p = f.text().then(function (t) { return { text: t }; });
    else if (ext === 'docx') p = f.arrayBuffer().then(function (buf) { return mammoth().then(function (m) { return m.convertToHtml({ arrayBuffer: buf }); }); }).then(function (r) { return { html: r.value || '' }; });
    else p = (window.IxPdfPager && window.IxPdfPager.load ? window.IxPdfPager.load(f) : Promise.reject(new Error('the PDF viewer (ix-pdf-pager v1.1.0) is not on this page')))
      .then(function (key) { return window.IxPdfPager.pages(key).then(function (n) { return { pdfKey: key, pages: n }; }); });
    p.then(function (got) {
      if (!X || X.St !== mine) return;
      mine.file = Object.assign({ name: name, kind: ext, loading: false }, got);
      var words = String(got.text || (got.html || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
      mine.file.words = words ? words.split(' ').length : 0;
      if (!got.pdfKey && !mine.file.words) { mine.err = name + ' has no words in it.'; mine.file = null; paint(); return; }
      mountRules(); paint();
    }).catch(function (e) {
      if (!X || X.St !== mine) return;
      mine.file = null; mine.err = name + ' could not be opened: ' + ((e && e.message) || e) + '.'; paint();
    });
  }
  function takeShots(list) {
    var St = X.St, files = Array.prototype.slice.call(list || []).filter(function (f) { return /^image\/(png|jpe?g|webp)$/.test(f.type); });
    if (!files.length) { St.err = 'Only .png, .jpg or .webp pictures can be read.'; paint(); return; }
    var room = SHOTS_MAX - St.shots.length;
    if (room <= 0) { St.err = 'Eight screenshots at most. Leave one out first.'; paint(); return; }
    if (files.length > room) { St.err = 'Only the first ' + room + ' were added: eight screenshots at most.'; files = files.slice(0, room); } else St.err = '';
    var mine = St;
    Promise.all(files.map(function (f) {
      return new Promise(function (res) { var r = new FileReader(); r.onload = function () { res({ name: f.name || 'screenshot', dataUrl: String(r.result) }); }; r.onerror = function () { res(null); }; r.readAsDataURL(f); });
    })).then(function (got) {
      if (!X || X.St !== mine) return;
      got.filter(Boolean).forEach(function (s) { mine.shots.push(s); });
      paint();
    });
  }
  function onPaste(e) {
    if (!X || !X.St || X.St.step !== 2 || X.St.source !== 'shot' || X.St.busy) return;
    var items = (e.clipboardData && e.clipboardData.files) || [];
    if (!items.length) return;
    e.preventDefault();
    takeShots(items);
  }

  /* ── step 3: ready, and go ────────────────────────────────── */
  function existing() { var s = engS(); return s ? s.existing : null; }
  function dupOpen() {
    var ex = existing();
    if (!ex) return false;
    if (ex.loading) return true;
    return !ex.dismissed && ex.items && ex.items.length > 0;
  }
  function printOpen() {
    var St = X.St;
    if (St.source === 'print' || !St.read) return false;
    if (!St.printMatch) return St.allocs.state === 'loading';
    return !!(St.printMatch.item && !St.printMatch.answer);
  }
  function isReady() {
    var St = X && X.St;
    if (!St || St.step !== 3 || St.busy) return false;
    if (St.start.source === 'files' && !St.eng) return true;
    return !dupOpen() && !printOpen();
  }
  function railNote() {
    var St = X && X.St; if (!St) return '';
    if (St.step === 1) return 'Choose where the article comes from to begin';
    if (St.step === 2) return St.busy ? 'Reading…' : (St.source === 'print' ? 'Pick the article, set the reading rules, then read' : St.source === 'upload' ? 'Choose the file, set the reading rules, then read' : 'Add the screenshots, set the reading rules, then read');
    var ex = existing();
    if (ex && ex.loading) return 'Checking for an article that already exists…';
    if (dupOpen()) return 'Answer “This may already be an article” first';
    if (printOpen()) return St.allocs.state === 'loading' ? 'Checking the print issues…' : 'Answer “This story looks like one in print” first';
    return 'Ready: Fill in the form puts all of this in it';
  }
  function go() {
    var St = X && X.St; if (!St || !isReady()) return;
    if (St.start.source === 'files') {   // the words and photos are in the form already; only the print link can be added
      var e0 = St.eng && engS();
      if (e0 && e0.job && !e0.job.noLink) { St.eng.build({ linkOnly: true }); return; }
      X.ctx.done({});
      return;
    }
    var r = St.read, useIntake = wordsSrc() === 'intake';
    var hp = r ? headParts(r) : null;
    var prefill = (!useIntake && r) ? { name: hp.title || '', subtitle: hp.subtitle || '', writerName: r.writername || '', writerTitle: r.writertitle || '',
      cowriterName: r.cowritername || '', cowriterTitle: r.cowritertitle || '', teaser: r.teaser || '', shortSummary: r.shortsummary || '', bodyHtml: r.body || '' } : undefined;
    if (St.eng) {
      if (!useIntake && St.eng.state()) {   // the Intake text file would put its own words over the ones read
        var s = St.eng.state(); Object.keys(s.picked).forEach(function (k) { var f = St.eng.fileById(k); if (f && f.kind === 'text') s.picked[k] = false; });
      }
      St.eng.build({ prefill: prefill });
      return;
    }
    X.ctx.done({ prefill: prefill, bodyFromReader: !!prefill });
  }

  /* ── drawing ──────────────────────────────────────────────── */
  function stepsHtml(n) {
    return '<ol class="ixas-steps">' + STEPS.map(function (w, i) {
      var k = i + 1, cls = k < n ? 'is-done' : k === n ? 'is-on' : '';
      return '<li class="' + cls + '"><span class="ixas-dot">' + (k < n ? '✓' : k) + '</span>' + esc(w) + '</li>';
    }).join('<li class="ixas-line" aria-hidden="true"></li>') + '</ol>';
  }
  function errHtml() { return X.St.err ? '<div class="ixas-err" role="alert">' + esc(X.St.err) + '</div>' : ''; }
  function backHtml(words) { return '<button type="button" class="ixas-back" data-as-back>‹ ' + esc(words) + '</button>'; }

  function step1() {
    return '<h2 class="ixas-h">Where does this article come from?</h2>' + errHtml() +
      '<div class="ixas-tiles">' +
        '<button type="button" class="ixas-tile" data-as-src="print"><span class="ixas-eb">Most articles</span><span class="ixas-th">From print</span>' +
          '<span class="ixas-tp">An article in one of this title’s print issues. Pick it from the Allocator’s list, or pick pages.</span>' +
          '<span class="ixas-tp">Its pages are read with your reading rules. Print source fills itself in.</span></button>' +
        '<button type="button" class="ixas-tile" data-as-src="upload"><span class="ixas-eb">A file</span><span class="ixas-th">Upload</span>' +
          '<span class="ixas-tp">A Word file, a .txt file or a PDF the writer sent.</span>' +
          '<span class="ixas-tp">If the same story is in print, you are offered the link.</span>' +
          '<span class="ixas-tx">.docx · .txt · .pdf, up to 20 MB</span></button>' +
        '<button type="button" class="ixas-tile" data-as-src="shot"><span class="ixas-eb">A picture of the words</span><span class="ixas-th">Screenshot</span>' +
          '<span class="ixas-tp">Paste or drop screenshots or photos of the article: a web page, an email, a page.</span>' +
          '<span class="ixas-tp">The Transcriber reads them with the same reading rules.</span>' +
          '<span class="ixas-tx">Paste with ⌘V · .png · .jpg · up to 8</span></button>' +
      '</div>' +
      '<button type="button" class="ixas-link" data-as-blank>Start with an empty form</button>';
  }

  function issueMenuHtml() {
    var St = X.St, list = issues();
    if (!St.issueMenu) return '';
    return '<div class="ixas-menu" role="listbox" aria-label="Print issue">' + list.map(function (g) {
      var on = g.name === St.issue;
      return '<button type="button" role="option" aria-selected="' + on + '" class="ixas-opt' + (on ? ' is-on' : '') + '" data-as-issue="' + esc(g.name) + '"><i aria-hidden="true">' + (on ? '✓' : '') + '</i>' + esc(g.name) + '</button>';
    }).join('') + '</div>';
  }
  function planChips(it) {
    var St = X.St;
    return (it.plans || []).slice(0, 2).map(function (id) { return '<span class="ixas-chip">' + esc(St.plans[id] || 'a plan') + '</span>'; }).join('') ||
      '<span class="ixas-quiet">not allocated</span>';
  }
  function printLeft() {
    var St = X.St, A = St.allocs;
    if (A.state === 'loading' || A.state === 'idle') return '<p class="ixas-quiet">Reading this title’s print issues…</p>';
    if (A.state === 'err') return '<div class="ixas-err">' + esc(A.err) + '</div>';
    var g = curIssue();
    if (!g) return '<p class="ixas-quiet">This title has no print issues on the Allocator yet. Use Upload or Screenshot, or Start with an empty form.</p>';
    var open = g.items.filter(function (i) { return !i.built; }), built = g.items.filter(function (i) { return i.built; });
    var row = function (it) {
      var on = St.pick && St.pick.id === it.id;
      return '<button type="button" class="ixas-row' + (on ? ' is-on' : '') + (it.built ? ' is-built' : '') + '"' + (it.built ? ' disabled' : ' data-as-pick="' + esc(it.id) + '"') + ' aria-pressed="' + !!on + '">' +
        '<span class="ixas-rad" aria-hidden="true"></span><span class="ixas-pg">' + esc(it.page == null ? '' : it.page) + '</span>' +
        '<span class="ixas-tt">' + (it.section && keyOf(it.section) !== keyOf(it.printTitle) ? '<span class="ixas-sec">' + esc(it.section) + ' › </span>' : '') + esc(it.printTitle) + '</span>' +
        '<span class="ixas-pl">' + planChips(it) + '</span>' +
        '<span class="ixas-ok">' + (it.built ? '<i aria-label="Already built">✓</i>' : '') + '</span></button>';
    };
    return '<div class="ixas-issue"><span class="ixas-lbl">Print issue</span>' +
        '<div class="ixas-dd"><button type="button" class="ixas-ddbtn' + (St.issueMenu ? ' is-open' : '') + '" data-as-issuemenu aria-haspopup="listbox" aria-expanded="' + St.issueMenu + '">' +
          '<span>' + esc(g.name) + '</span><span class="ixas-chev" aria-hidden="true"></span></button>' + issueMenuHtml() + '</div>' +
        '<span class="ixas-quiet">' + g.items.length + ' article' + (g.items.length === 1 ? '' : 's') + ' in print · ' + open.length + ' not built yet</span></div>' +
      '<div class="ixas-table"><div class="ixas-thead"><span></span><span>Pg</span><span>Article in print</span><span>Plan</span><span></span></div>' +
        (open.length ? open.map(row).join('') : '<p class="ixas-quiet ixas-pad">Every article in this issue is built.</p>') +
        (built.length ? (St.showBuilt ? built.map(row).join('') : '') +
          '<div class="ixas-pad ixas-quiet">Built articles open from Content Library. <button type="button" class="ixas-link" data-as-showbuilt>' + (St.showBuilt ? 'Hide' : 'Show') + ' the ' + built.length + ' built</button></div>' : '') +
      '</div>' +
      '<button type="button" class="ixas-link' + (St.pagesMode ? ' is-on' : '') + '" data-as-pages>It’s not on this list: pick pages instead</button>';
  }
  function rulesSide(what) {
    var St = X.St, it = intakeText();
    var skip = (St.source === 'print' && St.pick && it) ?
      '<div class="ixas-note"><b>Intake has the publisher’s own file for this story:</b> ' + esc(it.name) + '. ' +
      '<button type="button" class="ixas-btn" data-as-skipread>Use the Intake file →</button></div>' : '';
    if (!what) return skip + '<p class="ixas-quiet ixas-pad">' + esc(St.source === 'print' ? 'Pick the article on the left. Its pages are then set for reading here.' : 'Choose the file first.') + '</p>';
    return skip + '<div class="ixas-rules" data-as-rules></div>';
  }
  function step2() {
    var St = X.St, left = '', right = '';
    if (St.source === 'print') { left = printLeft(); right = rulesSide(!!(St.pick || St.pagesMode)); }
    else if (St.source === 'upload') {
      var f = St.file;
      left = '<label class="ixas-drop" data-as-dropzone><input type="file" accept=".docx,.txt,.pdf" data-as-file hidden>' +
          '<b>Drop the file here, or click to choose it</b><span class="ixas-quiet">Word (.docx), .txt or PDF, up to 20 MB</span></label>' +
        (f ? '<div class="ixas-filecard"><span class="ixas-ft">' + esc((f.kind || '').toUpperCase()) + '</span><span class="ixas-fn"><b>' + esc(f.name) + '</b>' +
          '<span class="ixas-quiet">' + (f.loading ? 'Opening…' : f.pdfKey ? f.pages + ' page' + (f.pages === 1 ? '' : 's') : (f.words || 0).toLocaleString() + ' words') + '</span></span></div>' : '');
      right = rulesSide(!!(f && !f.loading));
    } else {
      left = '<label class="ixas-drop" data-as-dropzone><input type="file" accept="image/png,image/jpeg,image/webp" multiple data-as-shots hidden>' +
          '<b>Paste (⌘V) or drop screenshots here, or click to choose</b><span class="ixas-quiet">Read in the order shown · up to 8</span></label>' +
        (St.shots.length ? '<div class="ixas-shots">' + St.shots.map(function (s, i) {
          return '<figure class="ixas-shot"><img src="' + esc(s.dataUrl) + '" alt="Screenshot ' + (i + 1) + '"><figcaption><b>' + (i + 1) + '</b>' +
            '<button type="button" class="ixas-mini" data-as-shotmove="' + i + ':-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Earlier">‹</button>' +
            '<button type="button" class="ixas-mini" data-as-shotmove="' + i + ':1"' + (i === St.shots.length - 1 ? ' disabled' : '') + ' aria-label="Later">›</button>' +
            '<button type="button" class="ixas-mini" data-as-shotdel="' + i + '" aria-label="Leave this one out">×</button></figcaption></figure>';
        }).join('') + '</div>' : '');
      right = rulesSide(true);
    }
    var title = St.source === 'print' ? 'From print' : St.source === 'upload' ? 'Upload' : 'Screenshot';
    return backHtml('Back to where it comes from') + '<h2 class="ixas-h">' + title + '</h2>' + errHtml() +
      '<div class="ixas-two"><div class="ixas-col">' + left + '</div><div class="ixas-col">' + right + '</div></div>';
  }

  function pill(kind, words) { return '<span class="ixas-pill ixas-pill--' + kind + '">' + esc(words) + '</span>'; }

  /* v1.0.2 — step 3 answers one question on its heading line (is there an article already?), notes the print item
     in one quiet line, then two rows: Text and Photos, each with its source and why. Intake comes first. */
  function answerHtml() {
    var ex = existing();
    if (!ex) return '';
    if (ex.loading) return '<span class="ixas-ans ixas-ans--quiet">Checking…</span>';
    if (ex.err) return '<span class="ixas-ans ixas-ans--quiet">Not checked: ' + esc(ex.err) + '</span>';
    if (!ex.items.length) return '<span class="ixas-ans">No, no article like this yet.</span>';
    if (ex.dismissed) return '<span class="ixas-ans">No. You said it is a different article.</span>';
    return '<span class="ixas-ans ixas-ans--ask">Maybe: ' + (ex.items.length === 1 ? 'this looks like an article you already have.' : 'one of these looks like this article.') + '</span>';
  }
  function dupCard() {
    var ex = existing(), St = X.St;
    if (!ex || ex.loading || ex.err || !ex.items.length || ex.dismissed) return '';
    var linkable = St.source === 'print' && St.pick;
    return '<section class="ixas-blk is-ask">' + ex.items.map(function (it) {
        var d = it.at ? String(it.at).slice(0, 10) : '';
        return '<div class="ixas-dup"><span class="ixas-dupn"><b>' + esc(it.name) + '</b><span class="ixas-quiet">' + esc([it.isDraft ? 'Draft' : 'Live', d ? 'made ' + d : ''].filter(Boolean).join(' · ')) + '</span></span>' +
          '<button type="button" class="ixas-btn ixas-btn--ink" data-as-use="' + esc(it.id) + '">' + (linkable ? 'Use that article (link it to this print item)' : 'Open that article instead') + '</button></div>';
      }).join('') +
      '<div class="ixas-acts"><button type="button" class="ixas-btn" data-as-different>This is a different article</button></div></section>';
  }
  function printLine() {
    var St = X.St;
    if (St.source === 'print' && St.pick) {
      var p = St.pick, plans = (p.plans || []).map(function (id) { return St.plans[id] || 'a plan'; });
      return '<p class="ixas-line">From print: <b>' + esc(p.issueName) + (p.page != null && p.page !== '' ? ' · p.' + esc(p.page) : '') + '</b>' +
        (plans.length ? ', allocated to ' + esc(plans.join(', ')) : ', not allocated') +
        '. Print source will read ' + esc(p.issueName) + '. Save links this print item to the article' + (plans.length ? '; the Picker then offers Place article.' : '.') + '</p>';
    }
    if (St.source === 'print' && St.pagesMode) return '<p class="ixas-line">From print: <b>' + esc(St.pagesMode.issueName) + '</b>, pages you picked. It is not on the Allocator’s list, so no print item is linked. Print source will read ' + esc(St.pagesMode.issueName) + '.</p>';
    var pm = St.printMatch;
    if (!pm) return St.read ? '<p class="ixas-line ixas-quiet">Looking for this story in the print issues…</p>' : '';
    if (!pm.item) return '<p class="ixas-line ixas-quiet">Not in print: no print item looks like this story.</p>';
    if (pm.answer === 'linked') return '<p class="ixas-line">Linked to print: <b>' + esc(pm.item.issueName) + ' · p.' + esc(pm.item.page) + ' · ' + esc(pm.item.printTitle) + '</b>. Print source will read ' + esc(pm.item.issueName) + ', and Save links the print item. <button type="button" class="ixas-link" data-as-unlink>cancel</button></p>';
    if (pm.answer === 'no') return '<p class="ixas-line ixas-quiet">Not in print: you said this is not “' + esc(pm.item.printTitle) + '”. <button type="button" class="ixas-link" data-as-unlink>cancel</button></p>';
    return '<section class="ixas-blk is-ask is-gold"><p class="ixas-p"><b>This story looks like one in print:</b> ' + esc(pm.item.issueName) + ' · p.' + esc(pm.item.page) + ' · <b>' + esc(pm.item.printTitle) + '</b> · ' + ((pm.item.plans || []).length ? 'allocated' : 'not allocated yet') + '.</p>' +
      '<p class="ixas-quiet">Linking keeps your words, fills Print source and links the print item on Save. Its Intake photos are then offered below.</p>' +
      '<div class="ixas-acts"><button type="button" class="ixas-btn ixas-btn--ink" data-as-linkprint>Link to print</button><button type="button" class="ixas-btn" data-as-notprint>It isn’t in print</button></div></section>';
  }
  function wordsSrc() {   // Intake first (ruled 8 Oct; Jeff 2 Dec): the publisher's own file wins unless you choose otherwise
    var St = X.St, it = intakeText();
    if (St.wordsChosen) return (St.wordsFrom === 'intake' && it) ? 'intake' : (St.read ? 'read' : (it ? 'intake' : 'read'));
    return it ? 'intake' : 'read';
  }
  function rowHtml(name, src, why, act, below) {
    return '<div class="ixas-rw"><div class="ixas-rh"><span class="ixas-rn">' + esc(name) + '</span><span class="ixas-rs">' + src + '</span>' +
      '<span class="ixas-ry">' + why + '</span><span class="ixas-ra">' + (act || '') + '</span></div>' + (below || '') + '</div>';
  }
  /* v1.0.3 — keep the printed headline whole unless it is over the headline limit. */
  function headParts(r) {
    var t = String(r.title || '').trim(), sub = String(r.subtitle || '').trim();
    var lim = (X.ctx && typeof X.ctx.limit === 'function') ? X.ctx.limit('name') : 0;
    if (!t || !sub) return { title: t, subtitle: sub, note: '' };
    var norm = function (x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
    var printed = X.St.pick ? X.St.pick.printTitle : '';
    var splitMark = /[:\u2013\u2014-]$/.test(t);
    var fromPrint = printed && norm(printed) === norm(t + ' ' + sub);
    if (!splitMark && !fromPrint) return { title: t, subtitle: sub, note: '' };
    var whole = fromPrint ? String(printed).trim() : (t + ' ' + sub);
    if (!lim || whole.length <= lim) return { title: whole, subtitle: '', note: 'Kept whole, as printed' + (lim ? ' (' + whole.length + ' of ' + lim + ' characters)' : '') + '.' };
    return { title: t, subtitle: sub, note: 'Split at the colon: the whole headline is ' + whole.length + ' characters, over the ' + lim + ' limit.' };
  }
  function textRow() {
    var St = X.St, s = engS(), r = St.read, it = intakeText(), src = wordsSrc();
    if (St.start.source === 'files') return rowHtml('Text', 'The file you chose', 'It is already in the form.', '', '');
    var pool = s ? s.pool : null;
    if (src === 'intake') {
      return rowHtml('Text', 'Intake · ' + esc(it.name),
        'The publisher’s own file for this story is in Intake, so it is used. The form fills its body from it.',
        r ? '<button type="button" class="ixas-btn" data-as-words="read">Use what was read instead</button>' : '', '');
    }
    if (!r) return '';
    var from = St.source === 'print' ? 'Read from print · ' + esc(St.readLabel || 'the print pages')
      : St.source === 'upload' ? 'Read from your file · ' + esc(St.file ? St.file.name : '')
      : 'Read from ' + St.shots.length + ' screenshot' + (St.shots.length === 1 ? '' : 's');
    var why, act = '';
    if (it) { why = 'Intake also has the publisher’s own file (' + esc(it.name) + '). You chose what was read.'; act = '<button type="button" class="ixas-btn" data-as-words="intake">Use the Intake file</button>'; }
    else if (!pool || pool.loading) why = 'Intake is still being checked for this story’s text.';
    else if (pool.error) why = 'Intake could not be checked (' + esc(pool.error) + '), so the Transcriber’s reading is used.';
    else why = St.source === 'print' ? 'Intake had no text for this story, so the Transcriber read the print.' : 'Intake had no text for this story, so your ' + (St.source === 'upload' ? 'file' : 'screenshots') + ' are the source.';
    var body = String(r.body || ''), words = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    var wc = words ? words.split(' ').length : 0, heads = (body.match(/<h2[\s>]/gi) || []).length;
    var f = function (l, v) { return '<div class="ixas-fr"><span class="ixas-fl">' + esc(l) + '</span><span class="ixas-fv">' + (v ? esc(v) : '<span class="ixas-quiet">not found</span>') + '</span></div>'; };
    var hp = headParts(r);
    var below = '<div class="ixas-fields">' + f('Headline', hp.title) + (hp.note ? '<div class="ixas-fr"><span class="ixas-fl"></span><span class="ixas-fv ixas-quiet">' + esc(hp.note) + '</span></div>' : '') + f('Subtitle', hp.subtitle) + f('Writer', [r.writername, r.writertitle].filter(Boolean).join(', ')) +
      f('Body', wc ? wc.toLocaleString() + ' words' + (heads ? ' · ' + heads + ' header' + (heads === 1 ? '' : 's') : '') + (r.truncated ? ' · stops short' : '') : '') +
      '<div class="ixas-fr"><span class="ixas-fl">Teasers</span><span class="ixas-fv ixas-quiet">written from the body on the form</span></div></div>';
    return rowHtml('Text', from, why, act, below);
  }
  function photoTile(f, reason, on) {
    return '<button type="button" class="ixas-ph' + (on ? ' is-on' : '') + '" data-as-photo="' + esc(f.id) + '" aria-pressed="' + !!on + '">' +
      '<span class="ixas-phs">' + (f.imageUrl ? '<img src="' + esc(window.IxUc && IxUc.faces ? IxUc.faces(f.imageUrl, 300, 240) : f.imageUrl + (/ucarecd|ucarecdn/.test(f.imageUrl) ? '-/preview/320x320/-/format/auto/' : '')) + '" alt="" loading="lazy">' : '') + '</span>' +
      '<b>' + (on ? '✓ ' : '') + esc(f.name) + '</b><span class="ixas-quiet">' + esc(reason || '') + '</span></button>';
  }
  function photosRow() {
    var St = X.St, s = engS();
    if (St.start.source === 'files') { var n0 = (St.start.mediaIds || []).length; return rowHtml('Photos', 'The ' + n0 + ' file' + (n0 === 1 ? '' : 's') + ' you chose', 'They are already in the form.', '', ''); }
    if (!s) return '';
    if (s.pool.loading) return rowHtml('Photos', 'Intake', 'Checking this title’s Intake files…', '', '');
    if (s.pool.error) return rowHtml('Photos', 'Not checked', 'Intake could not be read: ' + esc(s.pool.error) + '.', '<button type="button" class="ixas-btn" data-as-poolretry>Try again</button>', '');
    var picked = St.eng.pickedIds().map(St.eng.fileById).filter(function (f) { return f && f.kind === 'image'; });
    var prop = Object.keys(s.proposal || {}).map(St.eng.fileById).filter(function (f) { return f && f.kind === 'image'; });
    var shown = {}, tiles = '';
    prop.concat(picked).forEach(function (f) { if (shown[f.id]) return; shown[f.id] = 1; tiles += photoTile(f, (s.pic && s.pic.note && s.pic.note[f.id]) || s.reasons[f.id] || 'You ticked it', !!s.picked[f.id]); });
    var more = '';
    if (St.morePhotos) {
      var others = s.pool.files.filter(function (f) { return f.kind === 'image' && !shown[f.id]; }).slice(0, 48);
      more = others.length ? '<div class="ixas-phs-row">' + others.map(function (f) { return photoTile(f, f.bundleLabel || '', !!s.picked[f.id]); }).join('') + '</div>' : '<p class="ixas-quiet">No other photos are waiting in Intake.</p>';
    }
    var moreBtn = '<button type="button" class="ixas-link" data-as-morephotos>' + (St.morePhotos ? 'Hide the other Intake photos' : 'More Intake photos') + '</button>';
    var n = picked.length;
    var src = n ? 'Intake · ' + n + ' picked' : 'None yet';
    var why = tiles ? 'Best match first. Click a photo to tick or untick it.' : 'No Intake photo looks like this story. Add photos on the form (Add from library, Upload, Grab from print).';
    return rowHtml('Photos', src, why, moreBtn, (tiles ? '<div class="ixas-phs-row">' + tiles + '</div>' : '') + more);
  }
  function step3() {
    var St = X.St;
    return (St.start.source === 'files' ? '' : backHtml('Back to reading')) +
      '<h2 class="ixas-h">Is it already here? ' + answerHtml() + '</h2>' + errHtml() + dupCard() + printLine() +
      '<div class="ixas-rows">' + textRow() + photosRow() + '</div>';
  }

  function html() {
    var St = X.St;
    return '<div class="ixas ix-own" data-ixas>' + stepsHtml(St.step) +
      (St.step === 1 ? step1() : St.step === 2 ? step2() : step3()) + '</div>';
  }
  function paint() {
    if (!X || !X.host || !X.host.isConnected) return;
    var h = html();
    if (X.host.__ixh !== h) {
      var keep = X.St.rules && X.host.querySelector('[data-as-rules]');
      X.host.innerHTML = h; X.host.__ixh = h;
      var rl = X.host.querySelector('[data-as-rules]');
      if (rl && X.St.rules) X.St.rules.mount(rl);
      void keep;
    }
    if (X.ctx && typeof X.ctx.rail === 'function') X.ctx.rail();
  }

  /* ── events ───────────────────────────────────────────────── */
  function onClick(e) {
    var St = X && X.St, t = e.target; if (!St || !t.closest) return;
    if (St.busy && !t.closest('[data-as-useread]')) return;
    var el;
    if ((el = t.closest('[data-as-src]'))) { setSource(el.getAttribute('data-as-src')); return; }
    if (t.closest('[data-as-blank]')) { X.ctx.done({}); return; }
    if (t.closest('[data-as-back]')) { back(); return; }
    if (t.closest('[data-as-issuemenu]')) { St.issueMenu = !St.issueMenu; paint(); return; }
    if ((el = t.closest('[data-as-issue]'))) {
      var nm = el.getAttribute('data-as-issue');
      St.issueMenu = false;
      if (nm !== St.issue) { St.issue = nm; St.pick = null; St.pagesMode = false; dropRules(); if (St.eng) { St.eng.detach(); St.eng = null; } }
      paint(); return;
    }
    if (St.issueMenu && !t.closest('.ixas-dd')) { St.issueMenu = false; paint(); }
    if (t.closest('[data-as-showbuilt]')) { St.showBuilt = !St.showBuilt; paint(); return; }
    if ((el = t.closest('[data-as-pick]'))) {
      var id = el.getAttribute('data-as-pick');
      var it = St.allocs.items.filter(function (x) { return x.id === id; })[0];
      if (it && !(St.pick && St.pick.id === id)) pickItem(it);
      return;
    }
    if (t.closest('[data-as-pages]')) { pagesInstead(); return; }
    if (t.closest('[data-as-skipread]')) { St.read = null; St.wordsFrom = 'intake'; St.wordsChosen = true; St.step = 3; paint(); return; }
    if (t.closest('[data-as-useread]') && St.lastRead) { St.busy = false; if (St.rules) St.rules.busy(false); afterRead(St.lastRead); return; }
    if ((el = t.closest('[data-as-shotmove]'))) {
      var mv = el.getAttribute('data-as-shotmove').split(':'), i = +mv[0], j = i + (+mv[1]);
      if (j >= 0 && j < St.shots.length) { var tmp = St.shots[i]; St.shots[i] = St.shots[j]; St.shots[j] = tmp; paint(); }
      return;
    }
    if ((el = t.closest('[data-as-shotdel]'))) { St.shots.splice(+el.getAttribute('data-as-shotdel'), 1); paint(); return; }
    if ((el = t.closest('[data-as-use]'))) { useExisting(el.getAttribute('data-as-use')); return; }
    if (t.closest('[data-as-different]')) { if (St.eng) St.eng.dismissExisting(); return; }
    if (t.closest('[data-as-linkprint]')) { linkPrint(); return; }
    if (t.closest('[data-as-notprint]')) { if (St.printMatch) St.printMatch.answer = 'no'; paint(); return; }
    if (t.closest('[data-as-unlink]')) { unlinkPrint(); return; }
    if ((el = t.closest('[data-as-photo]'))) { if (St.eng) St.eng.toggle(el.getAttribute('data-as-photo')); return; }
    if (t.closest('[data-as-morephotos]')) { St.morePhotos = !St.morePhotos; paint(); return; }
    if (t.closest('[data-as-poolretry]')) { if (St.eng) St.eng.retryPool(); return; }
    if ((el = t.closest('[data-as-words]'))) { St.wordsFrom = el.getAttribute('data-as-words'); St.wordsChosen = true; paint(); return; }
  }
  function unlinkPrint() {
    var St = X.St, pm = St.printMatch; if (!pm) return;
    var was = pm.answer; pm.answer = '';
    if (was === 'linked' && St.read) {   // back to the headline-only engine
      attach({ allocation: { id: null, printTitle: St.read.title || '', byline: St.read.writername || '', imageCount: 0, pdfUrl: '', issueName: '', issuePages: 0, pdfPage: 1, page: '' },
               noLink: true, upload: true, origin: 'start', localPdf: localPdf() });
    }
    paint();
  }
  function useExisting(id) {
    var St = X.St;
    if (St.source === 'print' && St.pick && St.eng) { St.eng.linkExisting(id); return; }   // link it; the link steps show next
    var ret = X.ctx;
    ret.close();
    if (window.InbxASF && typeof window.InbxASF.open === 'function') window.InbxASF.open({ mode: 'edit', assetType: 'article', assetId: id, articleId: id });
  }
  function onChange(e) {
    var t = e.target; if (!X || !X.St) return;
    if (t.hasAttribute && t.hasAttribute('data-as-file') && t.files && t.files[0]) { takeFile(t.files[0]); t.value = ''; }
    if (t.hasAttribute && t.hasAttribute('data-as-shots') && t.files && t.files.length) { takeShots(t.files); t.value = ''; }
  }
  function onDragOver(e) { if (e.target.closest && e.target.closest('[data-as-dropzone]')) { e.preventDefault(); e.target.closest('[data-as-dropzone]').classList.add('is-over'); } }
  function onDragLeave(e) { var z = e.target.closest && e.target.closest('[data-as-dropzone]'); if (z) z.classList.remove('is-over'); }
  function onDrop(e) {
    var z = e.target.closest && e.target.closest('[data-as-dropzone]'); if (!z || !X) return;
    e.preventDefault(); z.classList.remove('is-over');
    var files = e.dataTransfer && e.dataTransfer.files; if (!files || !files.length) return;
    if (X.St.source === 'upload') takeFile(files[0]); else takeShots(files);
  }

  /* ── styles ───────────────────────────────────────────────── */
  function css() {
    if (document.getElementById('ixas-css')) return;
    var s = document.createElement('style'); s.id = 'ixas-css';
    var gold = 'var(--ix-gold,#C4A35A)';
    s.textContent =
      '.ixas{padding:22px 28px 28px;background:var(--ix-surface,#fff);border:1px solid var(--ix-border);border-radius:var(--ix-radius-sm,6px);font-family:var(--ix-font-body);color:var(--ix-text-dark);text-align:left}' +
      '.ixas *{box-sizing:border-box}' +
      '.ixas *{font-family:var(--ix-font-body) !important}' +
      '.ixas h2,.ixas h3,.ixas p,.ixas b,.ixas span,.ixas li{color:inherit}' +
      '.ixas .ixas-h,.ixas .ixas-th,.ixas .ixas-ddbtn,.ixas .ixas-ddbtn span,.ixas .ixas-rn{font-family:var(--ix-font-display) !important}' +
      '.ixas h2.ixas-h{color:var(--ix-text-dark) !important}' +
      '.ixas .ixas-ans{margin-left:6px;color:var(--ix-salmon-deep,#D25842) !important}.ixas .ixas-ans--quiet{color:var(--ix-text-light) !important;font-size:16px}' +
      '.ixas .ixas-line{margin:0 0 12px;font-size:13px;line-height:1.5;color:var(--ix-text-mid,#3A3E46)}' +
      '.ixas .ixas-rows{border:1px solid var(--ix-border);border-radius:6px;background:var(--ix-white)}' +
      '.ixas .ixas-rw{padding:14px 18px;border-top:1px solid var(--ix-border-soft)}.ixas .ixas-rw:first-child{border-top:0}' +
      '.ixas .ixas-rh{display:grid;grid-template-columns:110px minmax(0,1.1fr) minmax(0,1.6fr) 220px;gap:16px;align-items:center}' +
      '.ixas .ixas-rn{font-size:20px;font-weight:500;color:var(--ix-text-dark)}' +
      '.ixas .ixas-rs{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ixas .ixas-ry{font-size:13px;line-height:1.45;color:var(--ix-text-mid,#3A3E46)}' +
      '.ixas .ixas-ra{justify-self:end}' +
      '.ixas .ixas-fields{margin:10px 0 0 126px;max-width:760px}' +
      '.ixas .ixas-rw .ixas-phs-row{margin:12px 0 0 126px}' +
      '.ixas .ixas-steps{display:flex;align-items:center;gap:14px;list-style:none;margin:0 0 18px;padding:0}' +
      '.ixas .ixas-steps li{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:var(--ix-text-light);white-space:nowrap}' +
      '.ixas .ixas-steps li.ixas-line{width:40px;height:1px;background:var(--ix-border)}' +
      '.ixas .ixas-dot{width:22px;height:22px;border-radius:50%;border:1px solid var(--ix-border);background:var(--ix-white);display:inline-flex;align-items:center;justify-content:center;font-size:11px}' +
      '.ixas .ixas-steps li.is-on{color:var(--ix-text-dark)}.ixas .ixas-steps li.is-on .ixas-dot{background:var(--ix-text-dark);border-color:var(--ix-text-dark);color:var(--ix-white)}' +
      '.ixas .ixas-steps li.is-done .ixas-dot{background:var(--ix-ok);border-color:var(--ix-ok);color:var(--ix-white)}' +
      '.ixas .ixas-h{margin:0 0 14px;font-family:var(--ix-font-display);font-weight:500;font-size:24px;line-height:1.2}' +
      '.ixas .ixas-back{display:block;margin:0 0 6px;padding:0;border:0;background:none;font:inherit;font-size:12px;color:var(--ix-text-light);cursor:pointer}' +
      '.ixas .ixas-back:hover{color:var(--ix-text-dark);text-decoration:underline}' +
      '.ixas .ixas-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-bottom:14px}' +
      '.ixas .ixas-tile{height:260px;display:flex;flex-direction:column;gap:10px;padding:22px;border:1px solid var(--ix-border);border-radius:8px;background:var(--ix-white);font:inherit;text-align:left;color:inherit;cursor:pointer}' +
      '.ixas .ixas-tile:hover,.ixas .ixas-tile:focus-visible{border:2px solid ' + gold + ';padding:21px;outline:none}' +
      '.ixas .ixas-eb,.ixas .ixas-lbl{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ix-text-light)}' +
      '.ixas .ixas-th{font-family:var(--ix-font-display);font-size:26px;font-weight:500}' +
      '.ixas .ixas-tp{font-size:13px;line-height:1.5;color:var(--ix-text-mid,#3A3E46)}' +
      '.ixas .ixas-tx{margin-top:auto;font-size:12px;color:var(--ix-text-light)}' +
      '.ixas .ixas-link{padding:0;border:0;background:none;font:inherit;font-size:13px;color:var(--ix-text-mid,#3A3E46);text-decoration:underline;cursor:pointer}' +
      '.ixas .ixas-quiet{font-size:12px;color:var(--ix-text-light)}' +
      '.ixas .ixas-pad{padding:10px 12px;margin:0}' +
      '.ixas .ixas-err{margin:0 0 12px;padding:10px 12px;background:var(--ix-danger-pale);border:1px solid var(--ix-danger);color:var(--ix-danger-deep);font-size:13px}' +
      '.ixas .ixas-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}' +
      '.ixas .ixas-two--3{grid-template-columns:minmax(0,1.9fr) minmax(0,1fr)}' +
      '.ixas .ixas-col{display:flex;flex-direction:column;gap:12px;min-width:0}' +
      '.ixas .ixas-issue{display:flex;align-items:center;gap:12px}' +
      '.ixas .ixas-dd{position:relative}' +
      '.ixas .ixas-ddbtn{display:inline-flex;align-items:center;gap:10px;padding:0;border:0;background:none;font-family:var(--ix-font-display);font-size:22px;color:inherit;cursor:pointer}' +
      '.ixas .ixas-chev{width:9px;height:9px;margin-top:-5px;border-right:2px solid ' + gold + ';border-bottom:2px solid ' + gold + ';transform:rotate(45deg)}' +
      '.ixas .ixas-ddbtn.is-open .ixas-chev{transform:rotate(-135deg);margin-top:4px}' +
      '.ixas .ixas-menu{position:absolute;left:0;top:calc(100% + 6px);z-index:40;min-width:220px;padding:6px;background:var(--ix-white);border:1px solid var(--ix-border);border-radius:8px;box-shadow:var(--ix-shadow-md)}' +
      '.ixas .ixas-opt{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;border:0;border-radius:6px;background:none;font:inherit;font-size:14px;text-align:left;cursor:pointer;white-space:nowrap}' +
      '.ixas .ixas-opt i{width:14px;font-style:normal;color:' + gold + '}.ixas .ixas-opt:hover{background:var(--ix-row-hover)}' +
      '.ixas .ixas-table{border:1px solid var(--ix-border);border-radius:6px;background:var(--ix-white);overflow:hidden}' +
      '.ixas .ixas-thead,.ixas .ixas-row{display:grid;grid-template-columns:22px 56px minmax(0,1fr) 120px 24px;align-items:center;gap:8px;padding:0 12px;white-space:nowrap}' +
      '.ixas .ixas-thead{height:30px;background:var(--ix-cream);font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ix-text-light)}' +
      '.ixas .ixas-row{width:100%;height:40px;border:0;border-top:1px solid var(--ix-border-soft);background:var(--ix-white);font:inherit;font-size:13px;text-align:left;color:inherit;cursor:pointer}' +
      '.ixas .ixas-row:hover{background:var(--ix-row-hover)}' +
      '.ixas .ixas-row.is-on{background:var(--ix-warn-pale);box-shadow:inset 3px 0 0 ' + gold + '}' +
      '.ixas .ixas-row.is-built{color:var(--ix-text-light);cursor:default}' +
      '.ixas .ixas-row>span{overflow:hidden;text-overflow:ellipsis}' +
      '.ixas .ixas-rad{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--ix-hair)}' +
      '.ixas .ixas-row.is-on .ixas-rad{border:4px solid var(--ix-text-dark)}' +
      '.ixas .ixas-sec{color:var(--ix-text-light)}' +
      '.ixas .ixas-chip{display:inline-block;margin-right:4px;padding:1px 8px;border:1px solid var(--ix-teal);border-radius:999px;font-size:11px;font-weight:700;color:var(--ix-teal)}' +
      '.ixas .ixas-ok i{display:inline-flex;width:18px;height:18px;border-radius:50%;background:var(--ix-ok);color:var(--ix-white);font-style:normal;font-size:11px;align-items:center;justify-content:center}' +
      '.ixas .ixas-note{padding:10px 12px;border:1px solid ' + gold + ';background:var(--ix-warn-pale);font-size:13px;line-height:1.5}' +
      '.ixas .ixas-btn{height:34px;padding:0 14px;border:1px solid var(--ix-text-dark);border-radius:6px;background:var(--ix-white);font:inherit;font-size:13px;font-weight:700;color:var(--ix-text-dark);cursor:pointer;white-space:nowrap}' +
      '.ixas .ixas-btn--ink{background:var(--ix-text-dark);color:var(--ix-white)}' +
      '.ixas .ixas-drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:160px;border:1.5px dashed var(--ix-hair);border-radius:8px;background:var(--ix-white);font-size:14px;cursor:pointer;text-align:center}' +
      '.ixas .ixas-drop.is-over{border-color:' + gold + ';background:var(--ix-warn-pale)}' +
      '.ixas .ixas-filecard{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--ix-border);border-radius:6px;background:var(--ix-white)}' +
      '.ixas .ixas-ft{width:40px;height:46px;display:flex;align-items:center;justify-content:center;background:var(--ix-teal);color:var(--ix-white);font-size:10px;font-weight:700;border-radius:3px}' +
      '.ixas .ixas-fn{display:flex;flex-direction:column;font-size:13px}' +
      '.ixas .ixas-shots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}' +
      '.ixas .ixas-shot{margin:0;border:2px solid ' + gold + ';border-radius:4px;background:var(--ix-white);overflow:hidden}' +
      '.ixas .ixas-shot img{display:block;width:100%;height:150px;object-fit:cover;object-position:top}' +
      '.ixas .ixas-shot figcaption{display:flex;align-items:center;gap:4px;padding:4px 6px;font-size:12px}.ixas .ixas-shot figcaption b{margin-right:auto}' +
      '.ixas .ixas-mini{width:24px;height:24px;border:1px solid var(--ix-border);border-radius:4px;background:var(--ix-white);font:inherit;font-size:13px;cursor:pointer}' +
      '.ixas .ixas-blk{display:flex;flex-direction:column;gap:10px;padding:14px 18px;border:1px solid var(--ix-border);border-radius:6px;background:var(--ix-white)}' +
      '.ixas .ixas-blk.is-ask{border:2px solid var(--ix-danger);padding:13px 17px}.ixas .ixas-blk.is-gold{border-color:' + gold + ';background:var(--ix-warn-pale)}' +
      '.ixas .ixas-bh{display:flex;align-items:center;gap:10px;white-space:nowrap}' +
      '.ixas .ixas-bh h3{margin:0;font-family:var(--ix-font-display);font-weight:500;font-size:20px}' +
      '.ixas .ixas-right{margin-left:auto}' +
      '.ixas .ixas-pill{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:999px;font-size:11px;font-weight:700}' +
      '.ixas .ixas-pill--ok{background:var(--ix-ok-pale);color:var(--ix-ok-deep)}.ixas .ixas-pill--bad{background:var(--ix-danger-pale);color:var(--ix-danger-deep)}' +
      '.ixas .ixas-pill--quiet{background:var(--ix-quiet-pale);color:var(--ix-text-mid,#3A3E46)}.ixas .ixas-pill--gold{background:' + gold + ';color:var(--ix-text-dark)}' +
      '.ixas .ixas-p{margin:0;font-size:13px;line-height:1.5}' +
      '.ixas .ixas-acts{display:flex;gap:10px}' +
      '.ixas .ixas-dup{display:flex;align-items:center;gap:14px}.ixas .ixas-dupn{display:flex;flex-direction:column;gap:2px;font-size:14px;min-width:0;margin-right:auto}' +
      '.ixas .ixas-phs-row{display:grid;grid-template-columns:repeat(auto-fill,150px);gap:12px}' +
      '.ixas .ixas-ph{width:150px;height:200px;display:flex;flex-direction:column;gap:4px;padding:6px;border:1px solid var(--ix-border);border-radius:6px;background:var(--ix-white);font:inherit;font-size:11px;text-align:left;cursor:pointer;overflow:hidden}' +
      '.ixas .ixas-ph.is-on{border:2px solid ' + gold + ';padding:5px}' +
      '.ixas .ixas-ph b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ixas .ixas-ph .ixas-quiet{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ixas .ixas-phs{display:block;height:120px;border-radius:4px;background:var(--ix-cream-deep);overflow:hidden}.ixas .ixas-phs img{width:100%;height:100%;object-fit:cover}' +
      '.ixas .ixas-fr{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;padding:6px 0;border-bottom:1px solid var(--ix-border-soft);font-size:13px}' +
      '.ixas .ixas-fl{font-size:12px;font-weight:700;color:var(--ix-text-light)}.ixas .ixas-fs{font-size:12px;color:var(--ix-ok-deep);white-space:nowrap}' +
      '.ixas .ixas-yes{font-style:normal}' +
      '.ixas .ixas-seg{height:30px;padding:0 12px;border:1px solid var(--ix-border);background:var(--ix-white);font:inherit;font-size:12px;cursor:pointer}' +
      '.ixas .ixas-seg.is-on{background:var(--ix-text-dark);border-color:var(--ix-text-dark);color:var(--ix-white);font-weight:700}';
    // Inside a page reset (ix-tokens .ix-surface-scope[class] *, transparent !important) a background needs !important
    // and more weight: every rule gains [data-ixas] and every background is !important.
    s.textContent = s.textContent.replace(/\.ixas /g, '.ixas[data-ixas] ').replace(/(background(?:-color)?:[^;}]+)(?=[;}])/g, '$1 !important');
    document.head.appendChild(s);
  }

  /* ── the form's side ──────────────────────────────────────── */
  var bound = false;
  function mount(host, ctx) {
    if (!host) return;
    css();
    var start = (ctx && ctx.start) || {};
    if (!X || X.seq !== ctx.seq) {
      X = { seq: ctx.seq, ctx: ctx, host: host, St: fresh(start) };
      begin(start);
    }
    X.ctx = ctx; X.host = host; X.host.__ixh = '';
    if (!host.__ixasBound) {
      host.__ixasBound = true;
      host.addEventListener('click', onClick);
      host.addEventListener('change', onChange);
      host.addEventListener('dragover', onDragOver);
      host.addEventListener('dragleave', onDragLeave);
      host.addEventListener('drop', onDrop);
    }
    if (!bound) { bound = true; document.addEventListener('paste', onPaste); }
    paint();
  }
  function begin(start) {
    var St = X.St;
    if (start.source === 'print' && start.job && start.job.allocation) {   // the Allocator's Create, the Picker's tile
      St.source = 'print'; St.step = 2;
      loadAllocs();
      pickItem(start.job.allocation);
      return;
    }
    if (start.source === 'files') {   // Intake, Bundles, the Canvas, the Transcriber: already read; check it
      St.source = 'files'; St.step = 3;
      var title = String(start.title || '').trim();
      if (!title) { setTimeout(function () { if (X && X.St === St) X.ctx.done({}); }, 0); return; }
      St.read = null;
      attach({ allocation: { id: null, printTitle: title, byline: '', imageCount: 0, pdfUrl: '', issueName: '', issuePages: 0, pdfPage: 1, page: '' },
               noLink: true, upload: true, origin: 'start' });
      St.read = { title: title };
      loadAllocs();
      return;
    }
  }
  function onClose() {
    if (!X) return;
    var St = X.St, s = engS();
    if (s && s.linking) return;                        // Use that article is closing the form on purpose
    if (St.eng && s && !s.asfOpen && !s.write) {       // closed before Fill in the form: nothing to write back
      var jb = St.eng.detach();
      if (jb && St.start.job) {
        if (jb.origin === 'picker' && jb.returnUrl) { window.location.href = jb.returnUrl; }
        else if (typeof jb.onDone === 'function') { try { jb.onDone({ cancelled: true }); } catch (e) {} }
      }
    }
    X = null;
  }

  window.IxArticleStart = { version: VERSION, mount: mount, isReady: isReady, railNote: railNote, go: go, back: back, onClose: onClose,
    busy: function () { return !!(X && X.St && X.St.busy); } };
  console.log(TAG, 'ready');
})();
