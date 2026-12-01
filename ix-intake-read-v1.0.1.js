/* ix-intake-read-v1.0.1.js

   v1.0.1 (1 Dec 2026) — a robot is also any browser whose user agent says
   HeadlessChrome (or Headless). Pairs of calls kept arriving after v1.0.0
   went live; a headless browser launched with the automation flag hidden
   reports navigator.webdriver = false, but still names itself in its
   user agent (the 7:45 call said HeadlessChrome/159).
   ════════════════════════════════════════════════════════════════
   INBXIFY ix series — INTAKE READ GUARD (Scenario I, "Bundles_Read")

   Why this exists (1 Dec 2026)
   Scenario I returns the whole Intake pool for one title (MEDIA, Articles,
   Ads, Events, RE, TITLES): 10 Make credits and ~1.6 MB per call. Five T-A
   parts ask for it (Allocator, Canvas, Intake Manager, Create from print,
   and the retired Bundles panel). On 1 Dec a headless test browser on a
   cloud machine reloaded the live TA Studio every 10–20 s; each load fired
   two calls, ~1,000 credits in half an hour, 40,009 credits in 30 days.

   What it does — every caller goes through IxIntakeRead.read():
   1. Robot browsers never call Make. navigator.webdriver is true in every
      automated browser (Playwright, Puppeteer, Selenium, headless Chrome);
      the read is refused with a plain sentence and costs nothing.
   2. One answer per title per minute. Panels that ask at the same moment
      share one call; a later ask within 60 s gets the last answer, also
      across a page reload (sessionStorage, when it fits).
   3. fresh: true (after a save, a Refresh press, the asset form closing)
      skips the minute — but asks arriving within 2 s of each other still
      share one call, so one save never pays twice.
   4. A ceiling: no more than 12 calls per tab in 5 minutes. Past that the
      read is refused until the window clears, so a loop in a real browser
      stops on its own and says so.
   5. Make's "Accepted" / 410 (busy webhook) is retried once, 1.5 s later.

   Each caller gets its own parsed copy, so one panel can't change another
   panel's data.

   API
     IxIntakeRead.read({ url, titleSlug, fresh, who, reason }) → Promise<data>
     IxIntakeRead.forget(titleSlug)   drop the remembered answer
     IxIntakeRead.stats()             { calls, served, refused } for the console

   Hardcoding (HC-P-IR-1..3, see the HC delta): 60 s, 12 per 5 min, 1.5 s.
   Load BEFORE every caller (manifests/ta.json, after ix-refresh-helper).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxIntakeRead) return;

  var VERSION   = '1.0.1';
  var TAG       = '[ix-intake-read v' + VERSION + ']';
  var KEEP_MS   = 60 * 1000;        // HC-P-IR-1 · one answer per title per minute
  var SHARE_MS  = 2000;             // fresh asks this close together share one call
  var CEIL_N    = 12;               // HC-P-IR-2 · at most 12 calls…
  var CEIL_MS   = 5 * 60 * 1000;    //            …per tab in 5 minutes
  var RETRY_MS  = 1500;             // HC-P-IR-3 · Make "Accepted" retry
  var SS_MAX    = 3 * 1024 * 1024;  // don't put more than ~3 MB in sessionStorage
  var SS_PREFIX = 'ixIntakeRead:';

  var mem = {};        // key → { t, text }
  var flight = {};     // key → { t, p }
  var calls = [];      // timestamps of real Make calls in this tab
  var count = { calls: 0, served: 0, refused: 0 };

  function isRobot() {
    try {
      if (navigator && navigator.webdriver) return true;
      var ua = String((navigator && navigator.userAgent) || '');
      return /HeadlessChrome|\bHeadless\b|PhantomJS|Puppeteer|Playwright/i.test(ua);
    } catch (e) { return false; }
  }
  function keyOf(url, slug) { return String(url) + '|' + String(slug); }
  function parse(text) { return JSON.parse(text); }

  function readSS(slug) {
    try {
      var raw = window.sessionStorage.getItem(SS_PREFIX + slug);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return (o && o.t && o.text) ? o : null;
    } catch (e) { return null; }
  }
  function writeSS(slug, rec) {
    try {
      if (rec.text.length > SS_MAX) { window.sessionStorage.removeItem(SS_PREFIX + slug); return; }
      window.sessionStorage.setItem(SS_PREFIX + slug, JSON.stringify(rec));
    } catch (e) { /* full or blocked: memory still works */ }
  }

  function refuse(msg, kind) {
    count.refused++;
    var err = new Error(msg);
    err.ixIntake = kind;
    console.warn(TAG, 'refused (' + kind + '):', msg);
    return Promise.reject(err);
  }

  function queued(status, text) {
    if (status === 410) return true;
    var t = String(text || '').trim();
    return t === 'Accepted' || /no scenario listening/i.test(t);
  }

  function callMake(url, slug, who) {
    function once() {
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titleSlug: slug })
      }).then(function (res) {
        return res.text().then(function (t) { return { res: res, t: t }; });
      });
    }
    return once().then(function (a) {
      if (!queued(a.res.status, a.t)) return a;
      return new Promise(function (ok) { setTimeout(ok, RETRY_MS); }).then(once);
    }).then(function (a) {
      if (queued(a.res.status, a.t))
        throw new Error(who + ': Make is busy and queued the request. Nothing was loaded. Try again in a minute.');
      if (!a.res.ok) throw new Error(who + ' returned ' + a.res.status);
      var data;
      try { data = parse(a.t); }
      catch (e) { throw new Error(who + ' answered with something that is not data: “' + String(a.t).slice(0, 60) + '”'); }
      if (!data || data.ok !== true) throw new Error(who + ' response missing ok=true');
      return a.t;
    });
  }

  function read(o) {
    o = o || {};
    var url = o.url, slug = o.titleSlug, who = o.who || 'Scenario I';
    if (!url)  return Promise.reject(new Error('No Scenario I address on this page (TA_CONFIG.makeBundles).'));
    if (!slug) return Promise.reject(new Error('TA_CONFIG.titleSlug missing, so Intake cannot be read.'));

    if (isRobot())
      return refuse('This is a test browser, so Intake was not read. Each read costs 10 Make credits.', 'robot');

    var key = keyOf(url, slug);
    var now = Date.now();

    // 1 · share a call that is already on its way
    var f = flight[key];
    if (f && (!o.fresh || now - f.t <= SHARE_MS)) {
      count.served++;
      return f.p.then(parse);
    }

    // 2 · the last answer, if it is under a minute old
    if (!o.fresh) {
      var m = mem[key];
      if (!m) { var s = readSS(slug); if (s) m = mem[key] = s; }
      if (m && now - m.t < KEEP_MS) {
        count.served++;
        return Promise.resolve(parse(m.text));
      }
    }

    // 3 · the ceiling
    calls = calls.filter(function (t) { return now - t < CEIL_MS; });
    if (calls.length >= CEIL_N) {
      var wait = Math.ceil((CEIL_MS - (now - calls[0])) / 1000);
      return refuse('Intake was read ' + CEIL_N + ' times in 5 minutes on this tab, so it is paused for ' + wait +
                    ' s to save Make credits. If you did not ask for that many, tell Claude which screen you were on.', 'ceiling');
    }

    // 4 · one real call
    calls.push(now);
    count.calls++;
    console.info(TAG, 'Scenario I call', count.calls, '·', o.reason || '', o.fresh ? '(fresh)' : '');
    var p = callMake(url, slug, who).then(function (text) {
      var rec = { t: Date.now(), text: text };
      mem[key] = rec;
      writeSS(slug, rec);
      return text;
    });
    var entry = { t: now, p: p };
    flight[key] = entry;
    p.then(clear, clear);
    function clear() { if (flight[key] === entry) delete flight[key]; }
    return p.then(parse);
  }

  window.IxIntakeRead = {
    version: VERSION,
    read: read,
    forget: function (slug) {
      Object.keys(mem).forEach(function (k) { if (k.split('|').pop() === String(slug)) delete mem[k]; });
      try { window.sessionStorage.removeItem(SS_PREFIX + slug); } catch (e) {}
    },
    stats: function () { return { calls: count.calls, served: count.served, refused: count.refused, robot: isRobot() }; }
  };
})();
