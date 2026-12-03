/* ix-draft-job-v1.0.0.js
   ════════════════════════════════════════════════════════════════
   INBXIFY T-A — THE DRAFTING JOB (ASF Rethink C1b, 3 Dec 2026)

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
       captions: { mediaId: caption }                      (what Intake's metadata says, when it says anything)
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
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxDraftJob && window.IxDraftJob.version >= '1.0.0') return;
  var VERSION = '1.0.0';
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

  /* ── small helpers ─────────────────────────────────────────── */
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function q(s) { return '“' + s + '”'; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function taId() { return String(cfg().taItemId || '').trim(); }
  function pubId() { return String(cfg().publisherId || '').trim(); }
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

  /* ── the job record (so a closed tab picks up again) ───────── */
  function readStore() { try { return JSON.parse(localStorage.getItem(STORE) || 'null') || {}; } catch (e) { return {}; } }
  function writeStore(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} }
  function remember(rec) { var s = readStore(); s[rec.taId + '|' + rec.issueName] = rec; writeStore(s); }
  function forget(rec) { var s = readStore(); delete s[rec.taId + '|' + rec.issueName]; writeStore(s); }
  function pendingFor(ta) {
    var s = readStore(), out = [];
    for (var k in s) if (s[k] && s[k].taId === ta && !s[k].done) out.push(s[k]);
    return out;
  }
  /* The linked count lives only here (a link is not a draft). */
  var LINKS = 'ix.draftjob.links.v1';
  function linkedCounts() { try { return JSON.parse(localStorage.getItem(LINKS) || 'null') || {}; } catch (e) { return {}; } }
  function setLinked(ta, issue, n) { var o = linkedCounts(); o[ta + '|' + issue] = n; try { localStorage.setItem(LINKS, JSON.stringify(o)); } catch (e) {} }

  /* ── state ─────────────────────────────────────────────────── */
  var J = {
    job: null,          // the run in progress
    queue: [],          // issues waiting their turn
    counts: {},         // issueName → { ok, needs, waiting }
    open: false,        // chip list open
    dismissed: true,
    chip: null
  };

  /* ── the run ───────────────────────────────────────────────── */
  function start(o) {
    o = o || {};
    var rec = { taId: String(o.taId || taId()), issueName: String(o.issueName || '').trim(), source: String(o.source || ''),
                at: new Date().toISOString(), done: false };
    if (!rec.issueName) { console.warn(TAG, 'no issue name; nothing to draft.'); return false; }
    if (rec.taId !== taId()) { console.warn(TAG, 'another title (' + rec.taId + '); not drafted here.'); return false; }
    if (isRobot()) { console.warn(TAG, 'a robot browser does not run the drafting job (it calls the AI).'); return false; }
    var busy = !!(J.job && (J.job.phase === 'reading' || J.job.phase === 'drafting'));
    if (busy && J.job.issueName === rec.issueName) return true;
    if (J.queue.some(function (x) { return x.issueName === rec.issueName; })) return true;
    var old = readStore()[rec.taId + '|' + rec.issueName]; if (old && old.runs) rec.runs = old.runs;
    remember(rec);
    if (busy) { J.queue.push(rec); draw(); return true; }
    run(rec);
    return true;
  }

  function run(rec) {
    var job = J.job = { taId: rec.taId, issueName: rec.issueName, rec: rec, phase: 'reading',
                        items: [], err: '', notes: [], startedAt: Date.now() };
    J.dismissed = false;
    draw();
    var missing = [];
    if (!contentUrl()) missing.push('TA_CONFIG.contentUrl (ix-content)');
    if (!pubId()) missing.push('TA_CONFIG.publisherId');
    if (!window.IxTranscribe || typeof window.IxTranscribe.readPdf !== 'function') missing.push('ix-transcribe');
    if (!window.InbxCreateFromPrint || typeof window.InbxCreateFromPrint.rank !== 'function') missing.push('ta-create-from-print v1.3.2');
    if (missing.length) return stop(job, 'The drafting job cannot run on this page: it needs ' + missing.join(', ') + '.');

    Promise.all([readRows(job), readDrafts(job), readPool(job), readArticles(job)]).then(function (got) {
      if (J.job !== job) return;
      var rows = got[0], drafts = got[1];
      job.files = got[2]; job.arts = got[3];
      job.items = rows.map(function (r) {
        var f = r.fields || {}, d = drafts[r.id];
        var it = { id: r.id, version: r.version, f: f, name: String(f['print-title'] || f.name || 'Untitled'),
                   state: 'todo', why: '', needs: [] };
        if (f[LINK_FIELD]) { it.state = 'linked'; it.why = 'already linked'; }
        else if (d && (d.status === 'ok' || d.status === 'needs')) { it.state = d.status; it.needs = d.needs || []; it.why = 'drafted earlier'; }
        return it;
      });
      job.phase = 'drafting';
      draw(); emit();
      var todo = job.items.filter(function (it) { return it.state === 'todo'; });
      var next = 0;
      function worker() {
        if (J.job !== job || next >= todo.length) return Promise.resolve();
        var it = todo[next++];
        return one(job, it).catch(function (e) {
          it.state = 'error'; it.why = errText(e);
        }).then(function () { draw(); emit(); return worker(); });
      }
      var ws = []; for (var i = 0; i < Math.min(CONCURRENCY, todo.length); i++) ws.push(worker());
      return Promise.all(ws).then(function () { finishRun(job); });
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
    setLinked(job.taId, job.issueName, c.linked);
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
    var c = { ok: 0, needs: 0, waiting: 0, linked: 0, error: 0, busy: 0, todo: 0, total: job.items.length };
    job.items.forEach(function (it) {
      if (it.state === 'ok') c.ok++; else if (it.state === 'needs') c.needs++; else if (it.state === 'waiting') c.waiting++;
      else if (it.state === 'linked') c.linked++; else if (it.state === 'error') c.error++;
      else if (it.state === 'busy') c.busy++; else c.todo++;
    });
    c.done = c.total - c.busy - c.todo;
    return c;
  }

  /* ── reads, once per job ───────────────────────────────────── */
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
    if (!base) { job.notes.push('The title’s articles were not read (no TA_CONFIG.assetListUrl), so nothing was linked.'); return Promise.resolve(null); }
    return getJSON(String(base).replace(/\/+$/, '') + '/list?type=article&title=' + encodeURIComponent(job.taId) + '&fresh=1').then(function (j) {
      return (j.items || []).filter(function (it) {
        return !it.isArchived && refList((it.fieldData || {})[ART_TITLE_FIELD]).indexOf(job.taId) >= 0;
      }).map(function (it) { return { id: it.id, name: String((it.fieldData || {}).name || '') }; })
        .filter(function (a) { return a.name; });
    }).catch(function (e) {
      job.notes.push('The title’s articles could not be read (' + errText(e) + '), so nothing was linked.');
      return null;
    });
  }

  /* ── one print item ────────────────────────────────────────── */
  function allocOf(job, it) {
    var f = it.f;
    return { id: it.id, printTitle: it.name, byline: String(f.byline || ''), imageCount: Number(f['image-count']) || 0,
             page: f.page, pdfPage: Number(f['pdf-page']) || 0, pdfUrl: String(f['print-pdf-url'] || ''),
             issuePages: Number(f['print-issue-pages']) || 0, issueName: job.issueName };
  }

  function one(job, it) {
    it.state = 'busy'; draw();
    var al = allocOf(job, it), cfp = window.InbxCreateFromPrint;

    /* 1 · is it an article we already have? */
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
    var textIds = rk ? rk.textIds : [], imageIds = rk ? rk.imageIds : [];
    var useIntakeWords = !!(rk && rk.top && rk.top.hasText && textIds.length);
    var needs = [];
    if (it.linkFail) needs.push(it.linkFail);
    var maybe = cands.filter(function (c) { return c.score < LINK_AT || cands.filter(function (x) { return x.score >= LINK_AT; }).length > 1; });
    if (maybe.length) needs.push('May already exist as ' + maybe.map(function (c) { return q(c.name); }).join(' or ') + ': link it on the Allocator if so.');
    if (job.files == null) needs.push('Intake was not read, so no photos were matched.');
    else if (!imageIds.length) needs.push(al.imageCount ? 'No photos found in Intake (print shows ' + al.imageCount + ').' : 'No photos found in Intake.');

    var reading = useIntakeWords ? Promise.resolve(null) : readPrint(al);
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
  function readPrint(al) {
    if (!al.pdfUrl) return Promise.resolve({ noPdf: true, pages: [] });
    var first = al.pdfPage || Number(String(al.page == null ? '' : al.page).split('-')[0]) || 1;
    function go(pages, tried) {
      return window.IxTranscribe.readPdf({ url: al.pdfUrl, pages: pages, rules: RULES, focus: al.printTitle }).then(function (r) {
        r = r || {}; r.pages = pages.slice();
        var nextPage = pages[pages.length - 1] + 1;
        if (r.continues && pages.length < MAX_PAGES && (!al.issuePages || nextPage <= al.issuePages)) return go(pages.concat([nextPage]), 0);
        return r;
      }, function (e) {
        if (!tried) return wait(RETRY_MS).then(function () { return go(pages, 1); });
        return { failed: 'The print page could not be read (' + errText(e) + '). The next run tries again.', pages: pages };
      });
    }
    return go([first], 0);
  }

  function dataOf(job, al, rk, by, rd, cands, wordsFrom) {
    var ids = rk ? (wordsFrom === 'intake' ? rk.textIds.concat(rk.imageIds) : rk.imageIds) : [];
    var media = ids.map(function (id) {
      var f = by[id] || {};
      return { id: id, mediaType: f.kind || 'other', imageUrl: f.imageUrl || '', htmlContent: f.kind === 'text' ? (f.html || '') : '', sourceMetadata: f.metaRaw || '' };
    });
    var caps = {};
    ids.forEach(function (id) { var m = (by[id] || {}).meta || {}; var c = m.caption || m.altText || m.alt || ''; if (c) caps[id] = String(c); });
    var f = (job.items.filter(function (x) { return x.id === al.id; })[0] || {}).f || {};
    var pagesRead = rd && rd.pages ? rd.pages : [];
    return {
      v: 1, kind: 'article', wordsFrom: wordsFrom,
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
      match: { bundle: rk && rk.top ? rk.top.label : '', score: rk && rk.top ? Math.round(rk.top.score * 100) / 100 : 0,
               reasons: rk && rk.top ? rk.top.reasons : [], existing: cands },
      read: rd ? { at: new Date().toISOString(), truncated: !!rd.truncated, continues: !!rd.continues } : null
    };
  }
  function printedPages(al, pdfPages) {
    var p0 = Number(String(al.page == null ? '' : al.page).split('-')[0]) || 0;
    if (!p0) return '';
    var n = Math.max(1, pdfPages.length);
    return n > 1 ? p0 + '–' + (p0 + n - 1) : String(p0);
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

  /* ── counts for Print Issues ───────────────────────────────── */
  function loadCounts() {
    if (!contentUrl() || !/^[0-9a-f]{24}$/.test(taId()) || isRobot()) return Promise.resolve();
    return api('/drafts?taId=' + encodeURIComponent(taId()) + '&kind=article').then(function (j) {
      var c = {};
      (j.rows || []).forEach(function (d) {
        var k = d.printIssue || ''; if (!k) return;
        var x = c[k] || (c[k] = { ok: 0, needs: 0, waiting: 0 });
        if (x[d.status] != null) x[d.status]++;
      });
      J.counts = c; emit();
    }).catch(function (e) { console.warn(TAG, 'could not count drafts: ' + errText(e)); });
  }
  /* "12 drafted · 3 need you · 2 linked", or "Drafting 6 of 15…" while it runs, or '' when there is nothing. */
  function line(issueName) {
    var n = String(issueName || '').trim();
    if (J.job && J.job.issueName === n && (J.job.phase === 'reading' || J.job.phase === 'drafting')) {
      var t = tally(J.job);
      return J.job.phase === 'reading' ? 'Drafting…' : 'Drafting ' + t.done + ' of ' + t.total + '…';
    }
    var c = J.counts[n], linked = linkedCounts()[taId() + '|' + n] || 0;
    if (!c && !linked) return '';
    c = c || { ok: 0, needs: 0, waiting: 0 };
    var bits = [];
    if (c.ok + c.needs) bits.push((c.ok + c.needs) + ' drafted');
    if (c.needs) bits.push(c.needs + ' need' + (c.needs === 1 ? 's' : '') + ' you');
    if (c.waiting) bits.push(c.waiting + ' waiting');
    if (linked) bits.push(linked + ' linked');
    return bits.join(' · ');
  }
  function emit() { var b = bus(); if (b) b.emit('draft-job:changed', { issueName: J.job ? J.job.issueName : '' }); }

  /* ── the chip ──────────────────────────────────────────────── */
  function css() {
    if (document.getElementById('ixdj-css')) return;
    var s = document.createElement('style'); s.id = 'ixdj-css';
    var t =
      '.ixdj{position:fixed;right:20px;bottom:20px;z-index:9000;width:340px;max-width:calc(100vw - 40px);background:' + C.paper + ';border:1px solid ' + C.line + ';box-shadow:0 6px 24px rgba(0,0,0,.12);font-family:Sen,system-ui,sans-serif;font-size:13px;line-height:1.4;color:' + C.ink + '}' +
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
                linked: ['Linked', 'ok'], busy: ['Drafting', 'busy'], todo: ['Queued', ''] };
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
    var title = running ? 'Drafting ' + job.issueName : job.phase === 'stopped' ? 'Drafting stopped · ' + job.issueName : job.issueName + ' drafted';
    var sub = job.phase === 'reading' ? 'Reading the print items…'
            : job.phase === 'stopped' ? 'Nothing more was drafted.'
            : running ? t.done + ' of ' + t.total + (t.total === 1 ? ' print item' : ' print items') + (J.queue.length ? ' · ' + J.queue.length + ' more issue' + (J.queue.length === 1 ? '' : 's') + ' after this' : '')
            : summary(t);
    var pct = t.total ? Math.round(100 * t.done / t.total) : 0;
    J.chip.innerHTML =
      '<div class="ixdj-hd" data-ixdj-tog="1"><div class="ixdj-t">' + esc(title) + '<span class="ixdj-s">' + esc(sub) + '</span></div>' +
        (running ? '' : '<button type="button" class="ixdj-x" data-ixdj-x="1" aria-label="Close">×</button>') + '</div>' +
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
    if (t.waiting + t.error) b.push((t.waiting + t.error) + ' waiting');
    return b.join(' · ') || 'No articles on this issue to draft.';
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

  /* ── wiring ────────────────────────────────────────────────── */
  function wire() {
    var b = bus();
    if (!b || !b.on || wire.done) return !!wire.done;
    wire.done = true;
    b.on('print-review:finished', function (d) {
      if (!d || !d.issueName) return;
      start({ taId: d.taId, issueName: d.issueName, source: d.source });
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
    state: function () { return J.job ? { issueName: J.job.issueName, phase: J.job.phase, tally: tally(J.job), err: J.job.err } : null; }
  };
})();
