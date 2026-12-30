/* ix-draft-job-v1.3.6.js
   ── v1.3.6 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — CAPTIONS FROM THE TEXT FILE ──
   · A draft's photo captions come from the publisher's text file, matched to each photo by ta-create-from-print
     v1.3.6 captionsFor. A caption the file does not tie to one photo is not guessed: it is on the card as a need.

   ── v1.3.5 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — EVERY PHOTO IN THE STORY'S FOLDER ──
   · Photos come from ta-create-from-print v1.3.5 photoMatch, the same match as Match photos again on a draft card:
     every photo of the matched folder, in file-name order, and a folder holding only photos now counts.
   · Two folders that fit about equally are never guessed between: the draft keeps both (data.photoChoices), takes
     neither, and its card asks which one.
   · A print item joined from two pages says so in its name (ALLOCATIONS Name, "… · p34-35 · …"; Page holds one
     number). The draft reads every page of that span, and its pages line shows it.
   HARDCODING: HC-P-FIP-5 the page span is read from the item's Name, " p<first>-<last> " (spanOf).
   ── v1.3.4 (29 Dec 2026) — THE CARD IS SOLID AGAIN, AND A MISS IS NOT CALLED DONE ──
   · v1.3.3's "sit above a save rail" rule was put inside the card's background rule, which broke both: the card was
     see-through and never moved. The rule is now separate.
   · A Draft pressed on rows this job cannot find said "January 2027 drafted. Nothing on this issue to draft." It now
     stops and says how many print items were not found (their ids are fixed by ix-content v1.7.10).
   HARDCODING: none new.
   ── v1.3.3 (28 Dec 2026) — the job card sits above a save rail when one shows (bottom 88px), instead of on top of it ──
   ════════════════════════════════════════════════════════════════
   INBXIFY T-A — THE DRAFTING JOB (ASF Rethink C1b, 3 Dec 2026)

   ── v1.3.2 · A SECTION CAN SAY HOW ITS PAGES ARE READ (ASF Rethink A6, 3 Dec) ──
   Jeff (3 Dec): his first drafted recipe came in shaped as an article, because every page was read as "Let the reader
   decide". Ruled: one rule, no guessing: "if the section is a recipe corner, then you know it's a recipe". A section's
   reading lives in ix-content (GET /sections/reading, v1.7.3+), set on the Asset Form's Body chapter ("Always read
   <section> as …"). Each run reads the publisher's rows once. A print item whose printed section name (ALLOCATIONS
   section) matches a row's section name, ignoring case, spaces and punctuation, is read as that row's kind; every other
   item still reads as "Let the reader decide". The draft records the kind it was read as (data.readAs). A failed read
   of the rows is not a stop: the run goes on with Let the reader decide and says so in its notes. The article kind
   (Standard, Photo essay, Video article) is never guessed: a draft is always Standard (ruled 3 Dec). Words from Intake
   (the writer's own file) are not read, so no reading applies to them. HARDCODING: HC-P-A6-3 the name match (lower
   case, letters and digits only).

   ── v1.3.1 · THE PUBLISHER COMES FROM THE PAGE (3 Dec, Jeff's first Draft on the Allocator) ──
   The job stopped at once: "it needs TA_CONFIG.publisherId". TA Studio has no such value; the page names its
   publisher on #title-admin-id[data-pub], which the Asset Form, Ad Maker and the Clients tab already read. pubId()
   now reads that, and TA_CONFIG.publisherId only where a page sets it. The stop message names the attribute.
   Nothing else changes. HARDCODING: none new.

   ── v1.3.0 · DRAFT BY LINE ITEM (ASF Rethink C2, 3 Dec) ──
   Jeff (3 Dec): "Ideally, we would draft only articles not created yet - by line item", from the Allocator, not the
   whole issue from Print Issues. start() takes only: [ALLOCATIONS ids]: the run reads the issue as before but drafts
   only those print items (an item already linked is still left alone), and leaves the issue's events and listings for
   a whole-issue run. A second start for the same issue while one runs adds its items to the queue. New:
   itemState(allocId) says 'drafting' for an item in the run now going, 'queued' for one waiting behind another run, else ''.
   Nothing else changes. HARDCODING: none new.

   ── v1.2.0 · DRAFT THIS ISSUE (ASF Rethink C2, 3 Dec) ──
   Ruled (Jeff, 3 Dec): a Print Issues row offers "Draft this issue" when its Intake Review was sent but closed
   without Finish, so the job never ran for it. Three public additions; nothing the job does changes:
     · stage({ issueName, found, pdfUrl }): keeps the events and listings a review found as waiting drafts, with
       no run. Intake Review v1.5.6 calls it as soon as Send has written the rows, so a review closed before
       Finish loses nothing. The next run (Finish, or Draft this issue) decides them as before. Resolves
       { ok, kept } (kept: how many were new).
     · ran(issueName): true once a run has finished for this issue in this browser (the job record's
       ix.draftjob.links.v1 entry, now kept even when nothing was linked or updated).
     · draftable(issueName): not running, not queued, no run finished, and no drafts counted for the issue. Print
       Issues shows Draft this issue only then. Draft this issue calls start({ issueName, source: 'print-issues' }).
   HARDCODING: none new.

   ── v1.1.0 · EVENTS AND LISTINGS ──
   Intake Review v1.5.5's Finish hands over every ticked event and listing it found (found: [ { k, allocId,
   rowName, pdfPage, x } ]). The job first keeps each one as a draft (kind event / listing, status waiting,
   item key ev-p<page>-<n> or re-p<page>-<n> on the row it was found on), so a closed tab loses nothing, then
   decides each with the Create events / Create listings rules, run without their panels (ta-create-events
   v1.0.15 and ta-create-listings v1.0.12 plan()):
     · a CERTAIN match (events: name, venue, date and time all agree with one live event; listings: this
       title already has the street address) is updated straight away through Scenario G (13 Oct rule;
       R3 never blanks a field), then checked on a fresh read of the asset list (TOAST-TRUTH). Checked:
       the draft is deleted (finished, with the item id). Not shown yet: the draft stays, needs you.
       Already up to date: the draft is deleted with no write.
     · new: the draft holds Scenario 104's fields for it; ok, or needs you when the panel would ask
       (an unsure date, no town, no phase, the address under another title).
     · could be an existing one (check), or unusable (no name, no date): needs you, with the candidates.
     · a second copy of the same item on this issue: the draft is discarded.
   Make: one Scenario G call per update, none otherwise. "Accepted" (Make queued it) stops further sends;
   the rest wait as needs you. The chip and the Print Issues line add "N updated".
   Nothing about articles changes from v1.0.0.

   Ruled (Jeff, 3 Dec; do not re-ask):
     · It runs by itself when Intake Review's Finish completes for a print issue, for the whole issue.
     · It runs in this page, not on Cloudflare. Jeff can move between TA Studio tabs and open other pages in new
       browser tabs while it runs (said yes, 3 Dec). Closing the TA Studio tab, or sending it to another page,
       pauses it; the next time TA Studio opens for this title it picks up where it stopped. Nothing is drafted
       twice: /drafts/save keeps one draft per print item (allocation id + item key).
     · Each article on the issue:
         - already linked to an article (asset-article set): left alone, counted as linked;
         - the same headline as one existing article of this title: linked to it (no draft);
         - otherwise drafted: as much of the article form as print can fill.
       Events and listings follow in the next build (their duplicate check, "step C", was never built).
     · A draft's status: ok (ready), needs (needs Jeff, with the list of what), waiting (could not be read yet;
       the next run tries it again).
     · While it runs, a small chip in the corner of every TA Studio tab says how far it is ("Drafting MAY 2026 ·
       6 of 15") and opens to the list. Closing the tab asks first. Afterwards Print Issues shows the count on
       the issue's row ("12 drafted · 3 need you · 2 linked"), through IxDraftJob.line(issueName) (ruled 3 Dec,
       until C2's Drafts tab exists).

   WHAT A DRAFT HOLDS (data, the shape ta-asf's startApply takes, so C2 can open the form from it)
     { v: 1, kind: 'article', wordsFrom: 'print' | 'intake' | '',
       prefill: { name, subtitle, writerName, writerTitle, cowriterName, cowriterTitle, teaser, shortSummary,
                  bodyHtml },                               (from the print read; empty when the words are an Intake file)
       bodyFromReader: true when the body was read off print,
       prefilledMediaIds, prefilledMedia: [ { id, mediaType, imageUrl, htmlContent, sourceMetadata } ],
                                                           (Intake files: Uploadcare links only, no pictures in here)
       captions: { mediaId: caption }                      (v1.3.6: the publisher's text file, matched photo by photo)
       printSource: { pdfUrl, pdfPage, issuePages, issueName, page, printTitle }, printIssueSource,
       section, byline, suggestedCustomer, paid: { override, note }, imageCount,
       pagesRead: [pdf pages], printedPages,
       match: { bundle, score, reasons, existing: [ { id, name, score } ] },
       read: { at, truncated, continues } }
   Each draft row also carries allocId (the print item), itemKey 'article', printIssue (the issue name), pages.

   USES (all already on TA Studio)
     ix-content (TA_CONFIG.contentUrl) GET /allocations, POST /allocations/batch (the link), GET/POST /drafts…
     ix-transcribe v1.1.4 readPdf (the print read; the model is HC-IXT-1, claude-opus-4-5)
     ix-pdf-pager (draws the pages), ix-intake-read (the Intake pool, one read per job)
     ta-create-from-print v1.3.2 filesFrom / rank / titleScore (the same match the palette makes)
     ix-asset-list (TA_CONFIG.assetListUrl) /list?type=article (the title's articles, one read per job)
     ix-refresh-helper (listens for 'print-review:finished'; emits 'draft-job:changed')
   No Make. Nothing is read on page load except one GET /drafts for the counts (ix-content, no credits).
   A robot browser (navigator.webdriver, HeadlessChrome) never runs the job: the AI read costs money.

   HARDCODING (HC-P-C1b-*, recorded in HC-Delta-ASF-Rethink-C1-v0_3.md)
     HC-P-C1b-1 three reads at a time (CONCURRENCY); a failed read is tried once more after 20 s; an issue with
                items still waiting is tried again on the next open, three runs in all
     HC-P-C1b-2 the reading rules: Topic Kind auto, Headers as printed, Fields all (Create from print's defaults)
     HC-P-C1b-3 an article is linked without asking only when its headline matches one existing article exactly
                (titleScore 1, and only one does); 0.6 or more flags "may already exist" (HC-P-CFP-14's floor)
     HC-P-C1b-4 at most 4 PDF pages read for one article; a read that says "continues" adds the next page
     HC-P-C1b-5 the link field asset-article (HC-P-CFP-7's fallback) and the item key "article"
     HC-P-C1b-6 the chip's words and colours; the job record key ix.draftjob.v1 (localStorage)
     HC-P-C1b-7 (v1.1.0) event and listing item keys ev-p<pdf page>-<n> / re-p<pdf page>-<n>, n counted per print item
                and page in the order Intake Review lists them
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxDraftJob && window.IxDraftJob.version === '1.3.6') return;
  var VERSION = '1.3.6';
  var TAG = '[ix-draft-job v' + VERSION + ']';

  var CONCURRENCY = 3, RETRY_MS = 20000;                              // HC-P-C1b-1
  var RULES = { kind: 'auto', headers: 'print', fields: 'all' };      // HC-P-C1b-2
  var LINK_AT = 1, MAYBE_AT = 0.6;                                    // HC-P-C1b-3
  var MAX_PAGES = 4;                                                  // HC-P-C1b-4
  var LINK_FIELD = 'asset-article', ITEM_KEY = 'article';             // HC-P-C1b-5
  var STORE = 'ix.draftjob.v1';                                       // HC-P-C1b-6
  var ART_TITLE_FIELD = 'associated-title';                           // as HC-P-CFP-14

  var C = {
    ink: '#22252B', mute: '#6B6F76', line: '#DCD8CF', paper: '#FFFFFF', wash: '#FAF6EE',
    gold: '#C4A35A', goldInk: '#8A6E2E', ok: '#2F6B4F', okWash: '#EAF3EE', err: '#A8322D', errWash: '#FBECEA'
  };

  /* -- small helpers ------------------------------------------- */
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function q(s) { return '\u201c' + s + '\u201d'; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function taId() { return String(cfg().taItemId || '').trim(); }
  function pubId() {   /* v1.3.1: the page's own publisher, as ta-asf, Ad Maker and the Clients tab read it */
    var el = document.querySelector('#title-admin-id[data-pub]');
    return String((el && el.getAttribute('data-pub')) || cfg().publisherId || '').trim();
  }
  function contentUrl() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function keyOf(s) { return String(s || '').trim().toLowerCase().replace(/[\s_]+/g, '-'); }
  function isRobot() {
    if (window.__IX_DRAFTJOB_TEST === true) return false;   /* the local test page only */
    var ua = String((navigator && navigator.userAgent) || '');
    return !!(navigator && navigator.webdriver) || /Headless/i.test(ua);
  }
  function bus() { return window.IxRefresh && window.IxRefresh.emit ? window.IxRefresh : null; }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so ix-content cannot be asked'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in'); return t; });
  }
  function api(path, body) {
    return memberToken().then(function (t) {
      var o = { method: body ? 'POST' : 'GET', credentials: 'omit', ixQuiet: !body,
                headers: { Authorization: 'Bearer ' + t } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); o.ixLabel = 'Drafting job'; }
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
  function getJSON(url) {
    return fetch(url, { method: 'GET', credentials: 'omit' }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) {}
        if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      });
    });
  }
  function refList(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v.map(function (x) { return (x && x.id) || x; });
    return [(v && v.id) || v];
  }
  function errText(e) { return String((e && e.message) || e || 'it failed'); }

  /* -- the job record (so a closed tab picks up again) --------- */
  function readStore() { try { return JSON.parse(localStorage.getItem(STORE) || 'null') || {}; } catch (e) { return {}; } }
  function writeStore(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} }
  function remember(rec) {
    var s = readStore(), o = {};
    for (var k in rec) if (k !== 'found' && k !== 'pdfUrl') o[k] = rec[k];
    s[rec.taId + '|' + rec.issueName] = o; writeStore(s);
  }
  function forget(rec) { var s = readStore(); delete s[rec.taId + '|' + rec.issueName]; writeStore(s); }
  function pendingFor(ta) {
    var s = readStore(), out = [];
    for (var k in s) if (s[k] && s[k].taId === ta && !s[k].done) out.push(s[k]);
    return out;
  }
  /* The linked count lives only here (a link is not a draft). */
  var LINKS = 'ix.draftjob.links.v1';
  function linkedCounts() { try { return JSON.parse(localStorage.getItem(LINKS) || 'null') || {}; } catch (e) { return {}; } }
  function setLinked(ta, issue, n, upd) { var o = linkedCounts(); o[ta + '|' + issue] = n; o[ta + '|' + issue + '|upd'] = upd || 0; o[ta + '|' + issue + '|ran'] = 1; try { localStorage.setItem(LINKS, JSON.stringify(o)); } catch (e) {} }

  /* -- state --------------------------------------------------- */
  var J = {
    job: null,          // the run in progress
    queue: [],          // issues waiting their turn
    counts: {},         // issueName \u2192 { ok, needs, waiting }
    open: false,        // chip list open
    dismissed: true,
    chip: null
  };

  /* -- the run ------------------------------------------------- */
  function start(o) {
    o = o || {};
    var rec = { taId: String(o.taId || taId()), issueName: String(o.issueName || '').trim(), source: String(o.source || ''),
                at: new Date().toISOString(), done: false };
    if (Array.isArray(o.only) && o.only.length) rec.only = o.only.map(String);   /* v1.3.0: these print items only */
    var found = Array.isArray(o.found) ? o.found : [], pdfUrl = String(o.pdfUrl || '');   /* v1.1.0: kept in the job only; staged as drafts at once */
    if (!rec.issueName) { console.warn(TAG, 'no issue name; nothing to draft.'); return false; }
    if (rec.taId !== taId()) { console.warn(TAG, 'another title (' + rec.taId + '); not drafted here.'); return false; }
    if (isRobot()) { console.warn(TAG, 'a robot browser does not run the drafting job (it calls the AI).'); return false; }
    var busy = !!(J.job && (J.job.phase === 'reading' || J.job.phase === 'drafting'));
    if (busy && J.job.issueName === rec.issueName) {   /* v1.1.0: a second Finish while it runs: its items run next */
      if (found.length) { rec.found = found; rec.pdfUrl = pdfUrl; J.queue.push(rec); }
      else if (rec.only) { J.queue.push(rec); draw(); emit(); }   /* v1.3.0: more line items for the same issue */
      return true;
    }
    var queued = J.queue.filter(function (x) { return x.issueName === rec.issueName; })[0];
    if (queued) {
      if (found.length) { queued.found = found; queued.pdfUrl = pdfUrl; }
      if (!rec.only) delete queued.only;                                   /* v1.3.0: a whole-issue run covers all */
      else if (queued.only) rec.only.forEach(function (id) { if (queued.only.indexOf(id) < 0) queued.only.push(id); });
      emit();
      return true;
    }
    var old = readStore()[rec.taId + '|' + rec.issueName]; if (old && old.runs) rec.runs = old.runs;
    remember(rec);
    rec.found = found; rec.pdfUrl = pdfUrl;   /* after remember(): never in localStorage */
    if (busy) { J.queue.push(rec); draw(); return true; }
    run(rec);
    return true;
  }

  function run(rec) {
    var job = J.job = { taId: rec.taId, issueName: rec.issueName, rec: rec, phase: 'reading',
                        items: [], err: '', notes: [], startedAt: Date.now(), found: rec.found || [], pdfUrl: rec.pdfUrl || '' };
    J.dismissed = false;
    draw();
    var missing = [];
    if (!contentUrl()) missing.push('TA_CONFIG.contentUrl (ix-content)');
    if (!pubId()) missing.push('the page\u2019s publisher (#title-admin-id data-pub)');
    if (!window.IxTranscribe || typeof window.IxTranscribe.readPdf !== 'function') missing.push('ix-transcribe');
    if (!window.InbxCreateFromPrint || typeof window.InbxCreateFromPrint.captionsFor !== 'function') missing.push('ta-create-from-print v1.3.6');
    if (missing.length) return stop(job, 'The drafting job cannot run on this page: it needs ' + missing.join(', ') + '.');

    stageFound(job).then(function () {
      return Promise.all([readRows(job), readDrafts(job), readPool(job), readArticles(job), readOthers(job), readReadings(job)]);   /* v1.3.2: readings */
    }).then(function (got) {
      if (J.job !== job) return;
      var rows = got[0], drafts = got[1];
      if (rec.only) {   /* v1.3.4: asked for by id and not on this issue's list: say so, never "drafted" */
        var have = {}; rows.forEach(function (r) { have[r.id] = 1; });
        var lost = rec.only.filter(function (id) { return !have[id]; }).length;
        if (lost === rec.only.length) {
          forget(rec);
          stop(job, (lost === 1 ? 'This print item was' : lost + ' print items were') + ' not found among ' + rec.issueName +
            '\u2019s articles in ix-content, so nothing was drafted. Reload the page and try once more.');
          return 'lost';
        }
        if (lost) job.notes.push(lost + ' of the print items asked for were not found, so they were not drafted.');
      }
      job.files = got[2]; job.arts = got[3]; job.readings = got[5] || {};
      job.items = rows.map(function (r) {
        var f = r.fields || {}, d = drafts[r.id];
        var it = { id: r.id, version: r.version, f: f, name: String(f['print-title'] || f.name || 'Untitled'),
                   state: 'todo', why: '', needs: [] };
        if (f[LINK_FIELD]) { it.state = 'linked'; it.why = 'already linked'; }
        else if (rec.only && rec.only.indexOf(r.id) < 0) it.state = 'skip';   /* v1.3.0: not asked for this time */
        else if (d && (d.status === 'ok' || d.status === 'needs')) { it.state = d.status; it.needs = d.needs || []; it.why = 'drafted earlier'; }
        return it;
      });
      job.items = job.items.filter(function (it) { return it.state !== 'skip' && !(rec.only && it.state === 'linked'); });   /* v1.3.0 */
      job.others = rec.only ? [] : got[4];   /* v1.1.0: the events and listings of this issue; v1.3.0: not on a line-item run */
      job.others.forEach(function (d) {
        job.items.push({ id: d.id, other: d, kind: d.kind, name: d.name || (d.kind === 'event' ? 'Event' : 'Listing'),
                         state: d.status === 'waiting' ? 'todo' : d.status, why: d.status === 'waiting' ? '' : 'decided earlier', needs: d.needs || [] });
      });
      job.phase = 'drafting';
      draw(); emit();
      var todo = job.items.filter(function (it) { return it.state === 'todo' && !it.other; });
      var next = 0;
      function worker() {
        if (J.job !== job || next >= todo.length) return Promise.resolve();
        var it = todo[next++];
        return one(job, it).catch(function (e) {
          it.state = 'error'; it.why = errText(e);
        }).then(function () { draw(); emit(); return worker(); });
      }
      var ws = []; for (var i = 0; i < Math.min(CONCURRENCY, todo.length); i++) ws.push(worker());
      return Promise.all(ws).then(function () { return others(job); }).then(function () { finishRun(job); });
    }).catch(function (e) { stop(job, 'The drafting job stopped before it began: ' + errText(e) + '. It will try again the next time TA Studio opens.'); });
  }

  function stop(job, msg) {
    if (J.job !== job) return;
    job.phase = 'stopped'; job.err = msg;
    console.warn(TAG, msg);
    draw(); emit();
    nextInQueue();
  }

  function finishRun(job) {
    if (J.job !== job) return;
    job.phase = 'done';
    var c = tally(job);
    setLinked(job.taId, job.issueName, c.linked, c.updated);
    J.counts[job.issueName] = { ok: c.ok, needs: c.needs, waiting: c.waiting + c.error };
    /* A waiting item keeps the record, so the next open tries it again: three runs at most (HC-P-C1b-1). */
    job.rec.runs = (job.rec.runs || 0) + 1;
    if (!(c.waiting + c.error) || job.rec.runs >= 3) { job.rec.done = true; forget(job.rec); }
    else remember(job.rec);
    draw(); emit();
    nextInQueue();
  }
  function nextInQueue() {
    var n = J.queue.shift();
    if (n) setTimeout(function () { run(n); }, 500);
  }

  function tally(job) {
    var c = { ok: 0, needs: 0, waiting: 0, linked: 0, error: 0, busy: 0, todo: 0, updated: 0, gone: 0, total: job.items.length };
    job.items.forEach(function (it) {
      if (it.state === 'updated' || it.state === 'same') c.updated++;
      else if (it.state === 'gone') c.gone++;
      else if (it.state === 'ok') c.ok++; else if (it.state === 'needs') c.needs++; else if (it.state === 'waiting') c.waiting++;
      else if (it.state === 'linked') c.linked++; else if (it.state === 'error') c.error++;
      else if (it.state === 'busy') c.busy++; else c.todo++;
    });
    c.done = c.total - c.busy - c.todo;
    return c;
  }

  /* -- reads, once per job ------------------------------------- */
  function readRows(job) {
    return api('/allocations?taId=' + encodeURIComponent(job.taId) + '&printIssue=' + encodeURIComponent(job.issueName)).then(function (j) {
      if (j.ok !== true) throw new Error(j.error || 'ix-content did not list the print items');
      return (j.rows || []).filter(function (r) {
        var f = r.fields || {};
        if (r.removed) return false;
        if (String(f['print-issue-name'] || r.printIssue || '').trim() !== job.issueName) return false;
        return keyOf((r.labels || {}).type || f.type) === 'article';
      });
    });
  }
  function readDrafts(job) {
    return api('/drafts?taId=' + encodeURIComponent(job.taId) + '&kind=article&issue=' + encodeURIComponent(job.issueName)).then(function (j) {
      var by = {}; (j.rows || []).forEach(function (d) { if (d.allocId && d.itemKey === ITEM_KEY) by[d.allocId] = d; });
      return by;
    });
  }
  function readPool(job) {
    var url = cfg().makeBundles, slug = cfg().titleSlug;
    if (!window.IxIntakeRead || !slug) { job.notes.push('Intake was not read (no ix-intake-read or title slug), so no photos were matched.'); return Promise.resolve(null); }
    return window.IxIntakeRead.read({ url: url, titleSlug: slug, fresh: true, who: 'Intake', reason: 'drafting-job' }).then(function (d) {
      if (!d || d.ok !== true) throw new Error('the Intake read did not answer ok');
      return window.InbxCreateFromPrint.filesFrom(d);
    }).catch(function (e) {
      job.notes.push('Intake could not be read (' + errText(e) + '), so no photos were matched.');
      return null;
    });
  }
  function readArticles(job) {
    var base = cfg().assetListUrl;
    if (!base) { job.notes.push('The title\u2019s articles were not read (no TA_CONFIG.assetListUrl), so nothing was linked.'); return Promise.resolve(null); }
    return getJSON(String(base).replace(/\/+$/, '') + '/list?type=article&title=' + encodeURIComponent(job.taId) + '&fresh=1').then(function (j) {
      return (j.items || []).filter(function (it) {
        return !it.isArchived && refList((it.fieldData || {})[ART_TITLE_FIELD]).indexOf(job.taId) >= 0;
      }).map(function (it) { return { id: it.id, name: String((it.fieldData || {}).name || '') }; })
        .filter(function (a) { return a.name; });
    }).catch(function (e) {
      job.notes.push('The title\u2019s articles could not be read (' + errText(e) + '), so nothing was linked.');
      return null;
    });
  }

  /* -- one print item ------------------------------------------ */
  function spanOf(name) {   /* v1.3.5 · HC-P-FIP-5 */
    var m = /(?:^|\s)p(\d+)[-\u2013](\d+)(?:\s|$)/.exec(String(name || ''));
    return m && Number(m[2]) > Number(m[1]) && Number(m[2]) - Number(m[1]) < MAX_PAGES ? m[1] + '-' + m[2] : '';
  }
  function allocOf(job, it) {
    var f = it.f;
    return { id: it.id, printTitle: it.name, byline: String(f.byline || ''), imageCount: Number(f['image-count']) || 0,
             page: spanOf(f.name) || f.page, pdfPage: Number(f['pdf-page']) || 0, pdfUrl: String(f['print-pdf-url'] || ''),
             issuePages: Number(f['print-issue-pages']) || 0, issueName: job.issueName };
  }

  function one(job, it) {
    it.state = 'busy'; draw();
    var al = allocOf(job, it), cfp = window.InbxCreateFromPrint;

    /* 1 \u00b7 is it an article we already have? */
    var cands = (job.arts || []).map(function (a) { return { id: a.id, name: a.name, score: cfp.titleScore(al.printTitle, a.name) }; })
      .filter(function (c) { return c.score >= MAYBE_AT; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
    var sure = cands.filter(function (c) { return c.score >= LINK_AT; });
    if (sure.length === 1) {
      return link(job, it, sure[0]).then(function (res) {
        if (res.ok) { it.state = 'linked'; it.why = 'linked to ' + q(sure[0].name); return; }
        it.linkFail = 'It matches ' + q(sure[0].name) + ' but the link was not written: ' + res.why + '. Link it on the Allocator.';
        return draft(job, it, al, cands);
      });
    }
    return draft(job, it, al, cands);
  }

  function link(job, it, art) {
    function once(version) {
      return api('/allocations/batch', { taId: job.taId, ops: [{ op: 'update', id: it.id, version: version, fields: (function () { var o = {}; o[LINK_FIELD] = art.id; return o; })() }] })
        .then(function (j) {
          var res = Array.isArray(j.results) ? j.results[0] : null;
          if (!res) return { ok: false, why: j.error || 'ix-content sent back no result' };
          if (res.stale) return { ok: false, stale: true, why: 'the print item changed just before the write' };
          if (!res.row || String(((res.row.fields || {})[LINK_FIELD]) || '') !== String(art.id))   /* TOAST-TRUTH */
            return { ok: false, why: res.error || 'the print item does not hold the article after the write' };
          it.version = res.row.version;
          return { ok: true };
        });
    }
    return once(it.version).then(function (r) {
      if (!r.stale) return r;
      return readRows(job).then(function (rows) {   /* one fresh read for the version, then once more */
        var now = rows.filter(function (x) { return x.id === it.id; })[0];
        if (!now) return { ok: false, why: 'the print item is gone' };
        if ((now.fields || {})[LINK_FIELD]) return { ok: String(now.fields[LINK_FIELD]) === String(art.id), why: 'it is already linked to another article' };
        return once(now.version);
      });
    }).catch(function (e) { return { ok: false, why: errText(e) }; });
  }

  function draft(job, it, al, cands) {
    var cfp = window.InbxCreateFromPrint, files = job.files || [];
    var rk = files.length ? cfp.rank(al, files) : null;
    var by = {}; files.forEach(function (f) { by[f.id] = f; });
    var pm = files.length ? cfp.photoMatch(al, files) : null, one = pm && pm.state === 'one' ? pm.folders[0] : null;   /* v1.3.5 */
    var textIds = rk ? rk.textIds : [], imageIds = one ? one.ids : [];
    if (rk) { rk.imageIds = imageIds; rk.pm = pm; }
    var useIntakeWords = !!(rk && rk.top && rk.top.hasText && textIds.length);
    var needs = [];
    if (it.linkFail) needs.push(it.linkFail);
    var maybe = cands.filter(function (c) { return c.score < LINK_AT || cands.filter(function (x) { return x.score >= LINK_AT; }).length > 1; });
    if (maybe.length) needs.push('May already exist as ' + maybe.map(function (c) { return q(c.name); }).join(' or ') + ': link it on the Allocator if so.');
    if (job.files == null) needs.push('Intake was not read, so no photos were matched.');
    else if (pm && pm.state === 'two') needs.push('Two folders could be this story: pick one for its photos.');   /* v1.3.5 */
    else if (!imageIds.length) needs.push(al.imageCount ? 'No photos found in Intake (print shows ' + al.imageCount + ').' : 'No photos found in Intake.');

    if (one) (one.captionsLeft || []).forEach(function (c) { needs.push('Caption not placed: ' + q(c) + '. The text file does not say which picture.'); });   /* v1.3.6 */

    var readAs = readKindFor(job, it);   /* v1.3.2 */
    var reading = useIntakeWords ? Promise.resolve(null) : readPrint(al, readAs);
    return reading.then(function (rd) {
      if (rd && rd.failed) {
        return save(job, it, al, 'waiting', [rd.failed].concat(needs), dataOf(job, al, rk, by, null, cands, ''), rd);
      }
      var from = useIntakeWords ? 'intake' : 'print';
      if (rd && rd.noPdf) { needs.unshift('This print item has no stored PDF, so its words were not read: type or paste them.'); rd = null; from = ''; }
      if (rd) {
        if (rd.truncated) needs.push('The print read ran out of room: check the end of the body.');
        if (rd.continues) needs.push('The article goes on past page ' + rd.pages[rd.pages.length - 1] + ' of the PDF: check the end of the body.');
        if (!String(rd.body || '').trim()) needs.push('No body was read off the print page.');
      }
      var status = needs.length ? 'needs' : 'ok';
      return save(job, it, al, status, needs, dataOf(job, al, rk, by, rd, cands, from), rd);
    });
  }

  /* The print read: the item's first PDF page, then the next while the reader says it goes on. */
  /* v1.3.2 · how each section's page is read (ix-content /sections/reading). A failed read is not a stop. */
  function nameKey(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }   /* HC-P-A6-3 */
  function readReadings(job) {
    return api('/sections/reading?publisherId=' + encodeURIComponent(pubId())).then(function (j) {
      var m = {};
      (j.rows || []).forEach(function (r) { var k = nameKey(r.sectionName); if (k && r.kind && r.kind !== 'auto') m[k] = r.kind; });
      return m;
    }, function (e) {
      job.notes.push('How each section reads could not be read (' + errText(e) + '), so every page was read as “Let the reader decide”.');
      return {};
    });
  }
  function readKindFor(job, it) {
    var k = nameKey(((it && it.f) || {}).section);
    return (k && job.readings && job.readings[k]) || RULES.kind;
  }

  function readPrint(al, kind) {
    var rules = { kind: kind || RULES.kind, headers: RULES.headers, fields: RULES.fields };   /* v1.3.2 */
    if (!al.pdfUrl) return Promise.resolve({ noPdf: true, pages: [] });
    var first = al.pdfPage || Number(String(al.page == null ? '' : al.page).split('-')[0]) || 1;
    function go(pages, tried) {
      return window.IxTranscribe.readPdf({ url: al.pdfUrl, pages: pages, rules: rules, focus: al.printTitle }).then(function (r) {
        r = r || {}; r.pages = pages.slice();
        var nextPage = pages[pages.length - 1] + 1;
        if (r.continues && pages.length < MAX_PAGES && (!al.issuePages || nextPage <= al.issuePages)) return go(pages.concat([nextPage]), 0);
        return r;
      }, function (e) {
        if (!tried) return wait(RETRY_MS).then(function () { return go(pages, 1); });
        return { failed: 'The print page could not be read (' + errText(e) + '). The next run tries again.', pages: pages };
      });
    }
    var span = /^(\d+)-(\d+)$/.exec(String(al.page || '')), start = [first];   /* v1.3.5: a joined item's own pages */
    if (span) for (var i = 1; i <= Number(span[2]) - Number(span[1]) && start.length < MAX_PAGES; i++) { if (!al.issuePages || first + i <= al.issuePages) start.push(first + i); }
    return go(start, 0);
  }

  function dataOf(job, al, rk, by, rd, cands, wordsFrom) {
    var ids = rk ? (wordsFrom === 'intake' ? rk.textIds.concat(rk.imageIds) : rk.imageIds) : [];
    var media = ids.map(function (id) {
      var f = by[id] || {};
      return { id: id, mediaType: f.kind || 'other', imageUrl: f.imageUrl || '', htmlContent: f.kind === 'text' ? (f.html || '') : '', sourceMetadata: f.metaRaw || '' };
    });
    var caps = rk && rk.pm && rk.pm.state === 'one' ? rk.pm.folders[0].captions : {};   /* v1.3.6 */
    var f = (job.items.filter(function (x) { return x.id === al.id; })[0] || {}).f || {};
    var pagesRead = rd && rd.pages ? rd.pages : [];
    return {
      v: 1, kind: 'article', wordsFrom: wordsFrom, readAs: wordsFrom === 'print' ? readKindFor(job, { f: f }) : '',   /* v1.3.2 */
      prefill: rd && !rd.failed ? {
        name: rd.title || al.printTitle, subtitle: rd.subtitle || '', writerName: rd.writername || '', writerTitle: rd.writertitle || '',
        cowriterName: rd.cowritername || '', cowriterTitle: rd.cowritertitle || '', teaser: rd.teaser || '',
        shortSummary: rd.shortsummary || '', bodyHtml: rd.body || '' } : { name: al.printTitle },
      bodyFromReader: !!(rd && !rd.failed),
      prefilledMediaIds: ids, prefilledMedia: media, captions: caps,
      printSource: { pdfUrl: al.pdfUrl, pdfPage: al.pdfPage, issuePages: al.issuePages, issueName: job.issueName, page: al.page, printTitle: al.printTitle },
      printIssueSource: job.issueName,
      section: String(f.section || ''), byline: al.byline, suggestedCustomer: String(f['suggested-customer'] || ''),
      paid: { override: String(f['paid-override'] || ''), note: String(f['paid-note'] || '') },
      imageCount: al.imageCount, pagesRead: pagesRead, printedPages: printedPages(al, pagesRead),
      photoChoices: rk && rk.pm && rk.pm.state === 'two' ? rk.pm.folders : undefined,   /* v1.3.5 */
      photoFolder: rk && rk.pm && rk.pm.state === 'one' ? rk.pm.folders[0].label : '',
      match: { bundle: rk && rk.top ? rk.top.label : '', score: rk && rk.top ? Math.round(rk.top.score * 100) / 100 : 0,
               reasons: rk && rk.top ? rk.top.reasons : [], existing: cands },
      read: rd ? { at: new Date().toISOString(), truncated: !!rd.truncated, continues: !!rd.continues } : null
    };
  }
  function printedPages(al, pdfPages) {
    var p0 = Number(String(al.page == null ? '' : al.page).split('-')[0]) || 0;
    if (!p0) return '';
    var sp = /^(\d+)-(\d+)$/.exec(String(al.page || ''));   /* v1.3.5 */
    var n = Math.max(1, pdfPages.length, sp ? Number(sp[2]) - Number(sp[1]) + 1 : 1);
    return n > 1 ? p0 + '\u2013' + (p0 + n - 1) : String(p0);
  }

  function save(job, it, al, status, needs, data, rd) {
    var row = { kind: 'article', allocId: it.id, itemKey: ITEM_KEY, printIssue: job.issueName,
                pages: data.printedPages || (al.page != null ? String(al.page) : ''), planId: null,
                name: (data.prefill && data.prefill.name) || al.printTitle, status: status, needs: needs, data: data };
    return api('/drafts/save', { taId: job.taId, publisherId: pubId(), rows: [row] }).then(function (j) {
      var r = Array.isArray(j.results) ? j.results[0] : null;
      if (!r || !r.ok) throw new Error('the draft was not kept: ' + ((r && r.error) || j.error || 'no result'));
      it.state = status; it.needs = needs; it.draftId = r.id;
      it.why = status === 'ok' ? 'drafted' : status === 'needs' ? 'drafted, needs you' : 'waiting';
    });
  }

  /* -- v1.1.0 . events and listings ------------------------------ */
  var KIND = { event: 'event', re: 'listing' };
  /* Every found item is kept as a waiting draft first, so a closed tab loses nothing. Items already kept are left. */
  function stageFound(job) {
    var found = job.found || [];
    if (!found.length) return Promise.resolve();
    var n = {}, rows = found.map(function (f) {
      var pre = f.k === 're' ? 're' : 'ev', key = f.allocId + '|' + pre + '|' + f.pdfPage;
      n[key] = (n[key] || 0) + 1;
      var x = f.x || {}, kind = KIND[f.k] || 'event';
      var name = kind === 'event' ? String(x.title || '').trim() : String(x.address || '').trim() + (x.city ? ', ' + String(x.city).trim() : '');
      return { kind: kind, allocId: f.allocId, itemKey: pre + '-p' + (f.pdfPage || 0) + '-' + n[key], printIssue: job.issueName,
               pages: f.pdfPage ? 'PDF p.' + f.pdfPage : '', planId: null, name: name || (kind === 'event' ? 'Event' : 'Listing'),
               status: 'waiting', needs: ['Not checked against the live ' + (kind === 'event' ? 'events' : 'listings') + ' yet.'],
               data: { v: 1, kind: kind, x: x, pdfPage: f.pdfPage, pdfUrl: job.pdfUrl, rowName: f.rowName || '', issueName: job.issueName } };
    }).filter(function (r) { return r.allocId; });
    return api('/drafts?taId=' + encodeURIComponent(job.taId) + '&issue=' + encodeURIComponent(job.issueName)).then(function (j) {
      var have = {}; (j.rows || []).forEach(function (d) { have[d.allocId + '|' + d.itemKey] = 1; });
      var todo = rows.filter(function (r) { return !have[r.allocId + '|' + r.itemKey]; }), chunks = [];
      for (var i = 0; i < todo.length; i += 50) chunks.push(todo.slice(i, i + 50));   /* HC-P-C1-2 */
      return chunks.reduce(function (p, ch) {
        return p.then(function () { return api('/drafts/save', { taId: job.taId, publisherId: pubId(), rows: ch }); }).then(function (r) {
          var bad = (r.results || []).filter(function (x) { return !x.ok; });
          if (bad.length) job.notes.push(bad.length + ' event or listing draft' + (bad.length === 1 ? ' was' : 's were') + ' not kept: ' + bad[0].error);
        });
      }, Promise.resolve());
    }).then(function () { job.found = []; });
  }
  /* v1.2.0 — keep a review's events and listings as waiting drafts, with no run. */
  function stage(o) {
    o = o || {};
    var issue = String(o.issueName || '').trim(), found = Array.isArray(o.found) ? o.found : [];
    if (!issue || !found.length) return Promise.resolve({ ok: true, kept: 0 });
    if (!contentUrl() || !pubId() || !taId()) return Promise.resolve({ ok: false, kept: 0, error: 'TA_CONFIG.contentUrl, the page\u2019s publisher (#title-admin-id data-pub) or taItemId is missing' });
    var job = { taId: taId(), issueName: issue, found: found, pdfUrl: String(o.pdfUrl || ''), notes: [] };
    return api('/drafts?taId=' + encodeURIComponent(job.taId) + '&issue=' + encodeURIComponent(issue)).then(function (j) {
      var before = (j.rows || []).length;
      return stageFound(job).then(function () { return loadCounts(); }).then(function () {
        return api('/drafts?taId=' + encodeURIComponent(job.taId) + '&issue=' + encodeURIComponent(issue));
      }).then(function (j2) {
        return { ok: !job.notes.length, kept: Math.max(0, (j2.rows || []).length - before), error: job.notes.join(' ') };
      });
    }).catch(function (e) { return { ok: false, kept: 0, error: errText(e) }; });
  }
  function ran(issueName) { return !!linkedCounts()[taId() + '|' + String(issueName || '').trim() + '|ran']; }
  function draftable(issueName) {
    var n = String(issueName || '').trim();
    if (!n || ran(n)) return false;
    if (J.job && J.job.issueName === n) return false;
    if (J.queue.some(function (x) { return x.issueName === n; })) return false;
    if (pendingFor(taId()).some(function (x) { return x.issueName === n; })) return false;
    var c = J.counts[n];
    return !(c && (c.ok || c.needs || c.waiting));
  }
  function readOthers(job) {
    var get = function (kind) {
      return api('/drafts?taId=' + encodeURIComponent(job.taId) + '&kind=' + kind + '&issue=' + encodeURIComponent(job.issueName) + '&full=1')
        .then(function (j) { return j.rows || []; });
    };
    return Promise.all([get('event'), get('listing')]).then(function (a) { return a[0].concat(a[1]); });
  }
  function others(job) {
    var waiting = job.items.filter(function (it) { return it.other && it.state === 'todo'; });
    if (!waiting.length || J.job !== job) return Promise.resolve();
    var byKind = { event: [], listing: [] };
    waiting.forEach(function (it) { (byKind[it.kind] || byKind.event).push(it); });
    return decide(job, 'event', byKind.event).then(function () { return decide(job, 'listing', byKind.listing); });
  }
  function decide(job, kind, list) {
    if (!list.length) return Promise.resolve();
    var M = kind === 'event' ? window.InbxCreateEvents : window.InbxCreateListings;
    var file = kind === 'event' ? 'ta-create-events v1.0.15' : 'ta-create-listings v1.0.12';
    var noun = kind === 'event' ? 'event' : 'listing';
    if (!M || typeof M.plan !== 'function') {
      list.forEach(function (it) { it.state = 'waiting'; it.needs = [file + ' is not on this page, so this ' + noun + ' was not checked.']; });
      job.notes.push(file + ' is not on this page: its items wait.');
      return Promise.resolve();
    }
    list.forEach(function (it) { it.state = 'busy'; }); draw();
    return M.loadExisting(true).then(function (existing) {
      var items = list.map(function (it) {
        var d = it.other.data || {}, x = {};
        for (var k in (d.x || {})) x[k] = d.x[k];
        x.pdfPage = d.pdfPage;
        return x;
      });
      var verdicts = M.plan({ items: items, issueName: job.issueName, existing: existing });
      var sends = [], halted = '';
      verdicts.forEach(function (v, i) { list[i].v = v; });
      /* 1 . the certain matches go to Scenario G, one at a time */
      return list.reduce(function (p, it) {
        return p.then(function () {
          var v = it.v;
          if (!v || v.act !== 'upd' || !v.update) return;
          if (halted) { it.pend = ['Matches the live ' + noun + ' ' + q(v.match.name) + ' but was not updated: ' + halted]; return; }
          return M.send(v.update).then(function () { sends.push(it); }, function (e) {
            if (e && e.stop) halted = errText(e);
            it.pend = ['Matches the live ' + noun + ' ' + q(v.match.name) + ' but the update failed: ' + errText(e)];
          });
        });
      }, Promise.resolve()).then(function () {
        /* 2 . TOAST-TRUTH: a fresh read must show this issue on each updated record */
        if (!sends.length) return null;
        return M.loadExisting(true).catch(function () { return null; });
      }).then(function (fresh) {
        var after = {};
        ((fresh && fresh.items) || []).forEach(function (x) { after[x.id] = x.fieldData || {}; });
        return list.reduce(function (p, it) { return p.then(function () { return settle(job, it, kind, after, fresh); }); }, Promise.resolve());
      });
    }).catch(function (e) {
      list.forEach(function (it) {
        if (it.state === 'busy') { it.state = 'waiting'; it.needs = ['The live ' + noun + 's could not be read (' + errText(e) + '). The next run tries again.']; }
      });
    });
  }
  function settle(job, it, kind, after, fresh) {
    var v = it.v, d = it.other, noun = kind === 'event' ? 'event' : 'listing';
    if (!v) { it.state = 'waiting'; it.needs = ['This ' + noun + ' was not checked.']; return Promise.resolve(); }
    function keep(status, needs) {
      var data = {};
      for (var k in (d.data || {})) data[k] = d.data[k];
      data.decided = { act: v.act, match: v.match, cands: v.cands || [], problems: v.problems || [], at: new Date().toISOString() };
      data.create = v.create; data.card = v.card;
      if (v.dates) data.dates = v.dates;
      return api('/drafts/save', { taId: job.taId, publisherId: pubId(), rows: [{ id: d.id, kind: d.kind, allocId: d.allocId, itemKey: d.itemKey,
        printIssue: d.printIssue, pages: d.pages, planId: d.planId || null, name: v.name || d.name, status: status, needs: needs, data: data }] })
        .then(function (j) {
          var r = (j.results || [])[0];
          if (!r || !r.ok) throw new Error((r && r.error) || 'the draft was not kept');
          it.state = status; it.needs = needs; it.name = v.name || it.name;
          it.why = status === 'ok' ? 'new ' + noun + ', drafted' : '';
        });
    }
    function drop(why, itemId, state, words) {
      var body = { taId: job.taId, ids: [d.id], why: why };
      if (itemId) body.itemId = itemId;
      return api('/drafts/delete', body).then(function () { it.state = state; it.why = words; });
    }
    var p;
    if (it.pend) p = keep('needs', it.pend);
    else if (v.act === 'skip') p = drop('discarded', null, 'gone', 'the same ' + noun + ' appears again on this issue');
    else if (v.act === 'upd' && v.upToDate) p = drop('finished', v.match.id, 'same', q(v.match.name) + ' is already up to date');
    else if (v.act === 'upd') {
      var fd = after[v.match.id], want = v.update && v.update.fields && v.update.fields.printIssueSource;
      var lines = String((fd && fd['print-issue-source']) || '').split(/\r?\n/).map(function (x) { return x.trim(); });
      var shown = !!fd && (!want || lines.indexOf(job.issueName) !== -1);
      p = shown ? drop('finished', v.match.id, 'updated', 'updated ' + q(v.match.name))
                : keep('needs', ['Scenario G said it updated ' + q(v.match.name) + ', but ' +
                                 (fresh ? 'the asset list does not show it yet' : 'the asset list could not be read again') + '. Check it in the Asset Library.']);
    } else if (v.act === 'new') {
      var needs = (v.problems || []).map(function (x) { return 'This listing ' + x + '.'; });
      if (kind === 'listing' && v.match && !v.match.mine) needs.push('The address is already a listing under another title (' + q(v.match.name) + '): it may be the same home.');
      if (kind === 'event' && v.why) needs.push(v.why);
      p = keep(needs.length ? 'needs' : 'ok', needs);
    } else {
      var n2 = [v.why || 'It needs you.'];
      if ((v.cands || []).length) n2.push('Could be ' + v.cands.map(function (c) { return q(c.name) + (c.date ? ' (' + c.date + ')' : '') + (c.archived ? ', archived' : ''); }).join(' or ') + '.');
      p = keep('needs', n2);
    }
    return p.catch(function (e) { it.state = 'error'; it.why = errText(e); }).then(function () { draw(); emit(); });
  }

  /* -- counts for Print Issues --------------------------------- */
  function loadCounts() {
    if (!contentUrl() || !/^[0-9a-f]{24}$/.test(taId()) || isRobot()) return Promise.resolve();
    return api('/drafts?taId=' + encodeURIComponent(taId())).then(function (j) {   /* v1.1.0: every kind */
      var c = {};
      (j.rows || []).forEach(function (d) {
        var k = d.printIssue || ''; if (!k) return;
        var x = c[k] || (c[k] = { ok: 0, needs: 0, waiting: 0 });
        if (x[d.status] != null) x[d.status]++;
      });
      J.counts = c; emit();
    }).catch(function (e) { console.warn(TAG, 'could not count drafts: ' + errText(e)); });
  }
  /* "12 drafted \u00b7 3 need you \u00b7 2 linked", or "Drafting 6 of 15\u2026" while it runs, or '' when there is nothing. */
  function line(issueName) {
    var n = String(issueName || '').trim();
    if (J.job && J.job.issueName === n && (J.job.phase === 'reading' || J.job.phase === 'drafting')) {
      var t = tally(J.job);
      return J.job.phase === 'reading' ? 'Drafting\u2026' : 'Drafting ' + t.done + ' of ' + t.total + '\u2026';
    }
    var lc = linkedCounts(), c = J.counts[n], linked = lc[taId() + '|' + n] || 0, upd = lc[taId() + '|' + n + '|upd'] || 0;
    if (!c && !linked && !upd) return '';
    c = c || { ok: 0, needs: 0, waiting: 0 };
    var bits = [];
    if (c.ok + c.needs) bits.push((c.ok + c.needs) + ' drafted');
    if (c.needs) bits.push(c.needs + ' need' + (c.needs === 1 ? 's' : '') + ' you');
    if (c.waiting) bits.push(c.waiting + ' waiting');
    if (linked) bits.push(linked + ' linked');
    if (upd) bits.push(upd + ' updated');
    return bits.join(' \u00b7 ');
  }
  /* v1.3.0 — an item in the run now going ('drafting') or waiting behind another run ('queued'), for the Allocator's row. */
  function itemState(allocId) {
    var id = String(allocId || '');
    if (!id) return '';
    if (J.job && (J.job.phase === 'reading' || J.job.phase === 'drafting')) {
      if (J.job.phase === 'reading' && (!J.job.rec.only || J.job.rec.only.indexOf(id) >= 0)) return 'drafting';
      var it = J.job.items.filter(function (x) { return x.id === id; })[0];
      if (it && (it.state === 'busy' || it.state === 'todo')) return 'drafting';   /* in this run: the job may reach it any moment */
    }
    if (J.queue.some(function (x) { return x.only && x.only.indexOf(id) >= 0; })) return 'queued';
    return '';
  }
  function emit() { var b = bus(); if (b) b.emit('draft-job:changed', { issueName: J.job ? J.job.issueName : '' }); }

  /* -- the chip ------------------------------------------------ */
  function css() {
    if (document.getElementById('ixdj-css')) return;
    var s = document.createElement('style'); s.id = 'ixdj-css';
    var t =
      '.ixdj{position:fixed;right:20px;bottom:20px;z-index:9000;width:340px;max-width:calc(100vw - 40px);background:' + C.paper + ';border:1px solid ' + C.line + ';box-shadow:0 6px 24px rgba(0,0,0,.12);font-family:Sen,system-ui,sans-serif;font-size:13px;line-height:1.4;color:' + C.ink + '}' +
      'body:has(.ix-save-rail) .ixdj{bottom:88px}' +   /* v1.3.4: its own rule */
      '.ixdj *{box-sizing:border-box;font-family:Sen,system-ui,sans-serif;color:inherit;letter-spacing:normal;text-transform:none}' +
      '.ixdj .ixdj-hd{display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer}' +
      '.ixdj .ixdj-t{flex:1;min-width:0;font-weight:700;font-size:13px;margin:0;color:' + C.ink + '}' +
      '.ixdj .ixdj-s{display:block;font-weight:400;font-size:12px;color:' + C.mute + ';margin-top:2px}' +
      '.ixdj .ixdj-x{border:0;background:transparent;font-size:16px;line-height:1;padding:2px 4px;cursor:pointer;color:' + C.mute + '}' +
      '.ixdj .ixdj-bar{height:3px;background:' + C.wash + ';margin:0 12px 10px}' +
      '.ixdj .ixdj-bar i{display:block;height:3px;background:' + C.gold + '}' +
      '.ixdj .ixdj-list{max-height:320px;overflow:auto;border-top:1px solid ' + C.line + ';padding:4px 0;margin:0}' +
      '.ixdj .ixdj-row{display:flex;gap:8px;align-items:flex-start;padding:6px 12px}' +
      '.ixdj .ixdj-n{flex:1;min-width:0}' +
      '.ixdj .ixdj-nm{display:block;font-size:12px;font-weight:600;color:' + C.ink + ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.ixdj .ixdj-w{display:block;font-size:11px;color:' + C.mute + '}' +
      '.ixdj .ixdj-b{flex:none;font-size:11px;font-weight:700;padding:1px 7px;border:1px solid ' + C.line + ';color:' + C.mute + ';background:' + C.paper + '}' +
      '.ixdj .ixdj-b--ok{color:' + C.ok + ';border-color:' + C.ok + ';background:' + C.okWash + '}' +
      '.ixdj .ixdj-b--needs{color:' + C.goldInk + ';border-color:' + C.gold + ';background:' + C.wash + '}' +
      '.ixdj .ixdj-b--err{color:' + C.err + ';border-color:' + C.err + ';background:' + C.errWash + '}' +
      '.ixdj .ixdj-b--busy{color:' + C.ink + ';border-color:' + C.ink + '}' +
      '.ixdj .ixdj-note{padding:8px 12px;font-size:12px;color:' + C.err + ';background:' + C.errWash + ';border-top:1px solid ' + C.line + '}' +
      '.ixdj .ixdj-tip{padding:8px 12px;font-size:11px;color:' + C.mute + ';border-top:1px solid ' + C.line + '}';
    /* The page reset (ix-tokens .ix-surface-scope[class] *) and the site's heading styles: more weight and !important. */
    s.textContent = t.replace(/\.ixdj /g, '.ixdj[data-ixdj] ').replace(/^\.ixdj\{/, '.ixdj[data-ixdj]{')
      .replace(/((?:background|color|border-color)(?:-color)?:[^;}]+)(?=[;}])/g, '$1 !important');
    document.head.appendChild(s);
  }
  var BADGE = { ok: ['Ready', 'ok'], needs: ['Needs you', 'needs'], waiting: ['Waiting', 'err'], error: ['Stopped', 'err'],
                linked: ['Linked', 'ok'], busy: ['Drafting', 'busy'], todo: ['Queued', ''],
                updated: ['Updated', 'ok'], same: ['Up to date', 'ok'], gone: ['Left out', ''] };
  function draw() {
    var job = J.job;
    if (!job || J.dismissed) { if (J.chip) { J.chip.remove(); J.chip = null; } return; }
    css();
    if (!J.chip) {
      J.chip = document.createElement('div');
      J.chip.className = 'ixdj'; J.chip.setAttribute('data-ixdj', '1'); J.chip.setAttribute('role', 'status');
      J.chip.addEventListener('click', onClick);
      document.body.appendChild(J.chip);
    }
    var t = tally(job), running = job.phase === 'reading' || job.phase === 'drafting';
    var title = running ? 'Drafting ' + job.issueName : job.phase === 'stopped' ? 'Drafting stopped \u00b7 ' + job.issueName : job.issueName + ' drafted';
    var sub = job.phase === 'reading' ? 'Reading the print items\u2026'
            : job.phase === 'stopped' ? 'Nothing more was drafted.'
            : running ? t.done + ' of ' + t.total + (t.total === 1 ? ' item' : ' items') + (J.queue.length ? ' \u00b7 ' + J.queue.length + ' more issue' + (J.queue.length === 1 ? '' : 's') + ' after this' : '')
            : summary(t);
    var pct = t.total ? Math.round(100 * t.done / t.total) : 0;
    J.chip.innerHTML =
      '<div class="ixdj-hd" data-ixdj-tog="1"><div class="ixdj-t">' + esc(title) + '<span class="ixdj-s">' + esc(sub) + '</span></div>' +
        (running ? '' : '<button type="button" class="ixdj-x" data-ixdj-x="1" aria-label="Close">\u00d7</button>') + '</div>' +
      (running && job.phase === 'drafting' ? '<div class="ixdj-bar"><i style="width:' + pct + '%"></i></div>' : '') +
      (job.err ? '<div class="ixdj-note">' + esc(job.err) + '</div>' : '') +
      (J.open && job.items.length ? '<div class="ixdj-list">' + job.items.map(rowHtml).join('') + '</div>' : '') +
      (J.open && job.notes.length ? '<div class="ixdj-note">' + job.notes.map(esc).join('<br>') + '</div>' : '') +
      (running ? '<div class="ixdj-tip">You can keep working in TA Studio. Keep this tab open until it finishes.</div>' : '');
  }
  function summary(t) {
    var b = [];
    if (t.ok + t.needs) b.push((t.ok + t.needs) + ' drafted');
    if (t.needs) b.push(t.needs + ' need' + (t.needs === 1 ? 's' : '') + ' you');
    if (t.linked) b.push(t.linked + ' linked');
    if (t.updated) b.push(t.updated + ' updated');
    if (t.waiting + t.error) b.push((t.waiting + t.error) + ' waiting');
    return b.join(' \u00b7 ') || 'Nothing on this issue to draft.';
  }
  function rowHtml(it) {
    var b = BADGE[it.state] || ['', ''];
    var why = it.state === 'needs' || it.state === 'waiting' ? (it.needs || []).join(' ') : it.why;
    return '<div class="ixdj-row"><span class="ixdj-n"><span class="ixdj-nm" title="' + esc(it.name) + '">' + esc(it.name) + '</span>' +
      (why ? '<span class="ixdj-w">' + esc(why) + '</span>' : '') + '</span>' +
      '<span class="ixdj-b' + (b[1] ? ' ixdj-b--' + b[1] : '') + '">' + esc(b[0]) + '</span></div>';
  }
  function onClick(e) {
    var t = e.target;
    if (t.closest('[data-ixdj-x]')) { J.dismissed = true; draw(); return; }
    if (t.closest('[data-ixdj-tog]')) { J.open = !J.open; draw(); }
  }

  /* Closing the tab while it drafts asks first (the browser's own words). */
  window.addEventListener('beforeunload', function (e) {
    if (J.job && (J.job.phase === 'reading' || J.job.phase === 'drafting')) { e.preventDefault(); e.returnValue = ''; return ''; }
  });

  /* -- wiring -------------------------------------------------- */
  function wire() {
    var b = bus();
    if (!b || !b.on || wire.done) return !!wire.done;
    wire.done = true;
    b.on('print-review:finished', function (d) {
      if (!d || !d.issueName) return;
      start({ taId: d.taId, issueName: d.issueName, source: d.source, found: d.found, pdfUrl: d.pdfUrl });
    });
    return true;
  }
  function boot() {
    var tries = 0;
    (function go() {
      var ready = wire() && taId() && window.$memberstackDom;
      if (!ready) { if (++tries < 40) setTimeout(go, 250); return; }
      loadCounts();
      /* A job a closed tab left part way: pick it up after the page settles. */
      var left = pendingFor(taId());
      if (left.length && !isRobot()) setTimeout(function () { left.forEach(function (r) { start(r); }); }, 3000);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.IxDraftJob = {
    version: VERSION,
    start: start,
    line: line,
    refreshCounts: loadCounts,
    stage: stage,             // v1.2.0
    ran: ran,                 // v1.2.0
    draftable: draftable,     // v1.2.0
    itemState: itemState,     // v1.3.0
    state: function () { return J.job ? { issueName: J.job.issueName, phase: J.job.phase, tally: tally(J.job), err: J.job.err } : null; }
  };
})();
