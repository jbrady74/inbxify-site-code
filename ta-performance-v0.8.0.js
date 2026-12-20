// ta-performance-v0.8.0.js
/* ============================================================
   ta-performance-v0.8.0.js
   INBXIFY — Performance tab (T-A)

   v0.8.0 (20 Dec 2026, Performance Report S6): REBUILT ON IX-PERF, THE SAME NUMBERS AS QUILL. Jeff, 20 Dec, option A:
     the tab read the old Nexstar and Mailchimp numbers stored on NEWSLETTERS (Scenario 132), so every edition since
     Nexstar ended sat under "Waiting for data", and its own Factor column could disagree with Quill's. Now:
     · By newsletter: one row per edition of this title sent in the period, from ix-perf GET /title (v1.2.11): sends,
       opens, views, clicks and web page opens, exactly the Total column of Quill › Editions. Open a row for where each
       number came from: each source's report (opens × its factor) or our own count.
     · By advertiser: the title's clients with numbers in the period, from ix-perf GET /clients; Open shows the shared
       client view (ix-client-perf, the same as the client page's Performance tab, with Generate report).
     · One row of period buttons serves both tabs (This quarter … All time; All time to start).
     · No Factor column and no saving here: the opens factors live in one place, Quill › Performance.
     · Refresh reads the numbers again (no page reload).
     The page's hidden newsletter, customer and article lists are no longer read. Staff only, as every ix-perf read.
     HC-P-PR6-6: ix-perf's default address (TA_CONFIG.perfUrl wins). Pairs with ta-performance-v0.8.0.css.
   Earlier versions (v0.3 to v0.7.7) read NEWSLETTERS "perf-stats-json"; their notes are in git history.
   ============================================================ */
(function () {
  'use strict';

  var VERSION = '0.8.0', FILE = 'ta-performance-v' + VERSION + '.js';
  var MOUNT_ID = 'ta-perf-mount', PERF_DEFAULT = 'https://ix-perf.jeff-2cd.workers.dev';   // HC-P-PR6-6
  var CHANNELS = [{ key: 'nl', label: 'By newsletter' }, { key: 'adv', label: 'By advertiser' }];
  var PERIODS = [['tq', 'This quarter'], ['lq', 'Last quarter'], ['h6', 'Half year'], ['ytd', 'Year to date'], ['y12', 'Year'], ['all', 'All time']];   // HC-P-PR6-1
  var CH_KEY = 'ta-perf-channel';
  var S = { channel: 'nl', period: 'all', drill: null, nl: null, adv: null, err: '', loading: false, seq: 0, readAt: null, table: null, icp: null };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return n == null ? '\u2013' : Number(n).toLocaleString('en-US'); }
  function pct(a, b) { return a == null || !b ? '\u2013' : (Math.round(a / b * 1000) / 10).toFixed(1) + '%'; }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dayText(d) { if (!d) return '\u2013'; var p = String(d).split('-'); return p.length === 3 ? MON[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0] : d; }
  function cfg() { return window.TA_CONFIG || {}; }
  function perfUrl() { return String(cfg().perfUrl || PERF_DEFAULT).replace(/\/+$/, ''); }

  function memberToken() {
    return new Promise(function (res) {
      var n = 0;
      (function wait() {
        var ms = window.$memberstackDom;
        if (ms && ms.getMemberCookie) { Promise.resolve(ms.getMemberCookie()).then(function (t) { res(t || ''); }, function () { res(''); }); return; }
        if (++n > 40) { res(''); return; }
        setTimeout(wait, 150);
      })();
    });
  }
  function call(path) {
    return memberToken().then(function (tok) {
      if (!tok) throw new Error('No Memberstack login on this page, so ix-perf cannot be asked.');
      return fetch(perfUrl() + path, { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store', ixQuiet: true });
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!j || j.ok !== true) { var m = (j && j.error) || 'ix-perf did not answer.'; if (/No such route|Unknown route|404/i.test(m)) m = 'ix-perf v1.2.11 is not deployed yet. This tab needs it.'; throw new Error(m); }
        return j;
      });
  }

  function infoPayload() {
    return {
      file: FILE, version: VERSION, title: 'Performance',
      blurb: 'By newsletter: every edition of this title sent in the period, with the same totals as Quill \u203a Performance \u203a Editions. ' +
        'Sends are what each list provider reported. Opens are each source\u2019s opens as reported, or our own count where it sent no report. ' +
        'Views count every block once: each source\u2019s opens (a provider\u2019s reported opens times its factor) times the block\u2019s share, ' +
        'plus site page views. Clicks are website clicks plus each source\u2019s clicks (its report, else our count). Open a row to see where each number came from.\n\n' +
        'By advertiser: the title\u2019s clients with numbers in the period. Open shows the client\u2019s Performance view, with Generate report.\n\n' +
        'The opens factors are set in one place, Quill \u203a Performance. Refresh reads the numbers again.',
      reads: [{ name: 'ix-perf GET /title', note: 'the title\u2019s editions and their totals (v1.2.11)' }, { name: 'ix-perf GET /clients', note: 'the title\u2019s clients (v1.2.7)' }],
      companions: 'ta-performance-v0.8.0.css \u00b7 ix-table v1.1.0 \u00b7 ix-client-perf v1.0.3 \u00b7 ix-header (title row, IxTabs.l1)'
    };
  }

  // ── reading ──
  function load() {
    var my = ++S.seq, ta = cfg().taItemId || '';
    if (!ta) { S.err = 'TA_CONFIG.taItemId is not set on this page, so the title cannot be named.'; paint(); return Promise.resolve(); }
    S.loading = true; S.err = ''; paint();
    var path = S.channel === 'adv' ? '/clients?ta=' : '/title?ta=';
    return call(path + encodeURIComponent(ta) + '&period=' + S.period).then(function (j) {
      if (my !== S.seq) return;
      if (S.channel === 'adv') S.adv = j; else S.nl = j;
      S.readAt = new Date();
    }).catch(function (e) { if (my === S.seq) { S.err = (e && e.message) || String(e); console.error('[ta-performance]', e); } })
      .then(function () { if (my === S.seq) { S.loading = false; paint(); } });
  }

  // ── drawing ──
  var hasTitleRow = function () { return !!(window.IxHeader && typeof IxHeader.titleRow === 'function'); };
  function shell() {
    var head = hasTitleRow() ? IxHeader.titleRow({ title: 'Performance', info: infoPayload(), statusHtml: '<span data-perf-asof></span>', refresh: 'performance' })
      : '<div class="tpf-head"><h1>Performance</h1><span data-perf-asof></span> <button type="button" class="tpf-btn" data-perf-refresh>Refresh</button></div>';
    return '<div class="ta-perf tpf ix-own" id="ta-perf">' + head + '<div data-perf-tabs></div><div data-perf-view></div></div>';
  }
  function tabs() {
    if (window.IxTabs && typeof IxTabs.l1 === 'function') return IxTabs.l1(CHANNELS, S.channel, 'data-perf-channel');
    return '<div class="tpf-tabs">' + CHANNELS.map(function (c) { return '<button type="button" class="tpf-tab' + (c.key === S.channel ? ' on' : '') + '" data-perf-channel="' + c.key + '">' + c.label + '</button>'; }).join('') + '</div>';
  }
  function pills() {
    return '<div class="tpf-pills">' + PERIODS.map(function (p) { return '<button type="button" class="tpf-pill' + (S.period === p[0] ? ' on' : '') + '" data-perf-period="' + p[0] + '">' + esc(p[1]) + '</button>'; }).join('') + '</div>';
  }
  function srcLine(s) {
    var opens = s.opens == null ? 'no opens' : fmt(s.opens) + (s.opens === 1 ? ' open' : ' opens');
    var how = s.reported ? (s.origin === 'history' ? 'imported report' : 'their report') : 'our count (no report)';
    var eff = s.reported && s.opens != null ? ' \u00d7 ' + s.factor + ' = ' + fmt(s.usedOpens) + ' for views' : '';
    return '<div class="tpf-src"><b>' + esc(s.name) + '</b><span>' + esc(how) + '</span><span>' + (s.sends != null ? fmt(s.sends) + ' sends \u00b7 ' : '') + esc(opens) + esc(eff) +
      ' \u00b7 ' + (s.clicks == null ? 'no clicks' : fmt(s.clicks) + (s.clicks === 1 ? ' click' : ' clicks')) + '</span></div>';
  }
  function nlRows() {
    return ((S.nl && S.nl.editions) || []).map(function (e) {
      return { id: e.id, code: e.code, dateIso: e.day || '', date: dayText(e.day), e: e,
        sources: e.sources && e.sources.length ? e.sources.map(function (s) { return s.name; }).join(' \u00b7 ') : (e.error ? 'could not be read' : 'No numbers yet'),
        sends: e.sends, opens: e.opens, views: e.views, clicks: e.clicks, webOpens: e.webOpens };
    });
  }
  function num(key, label, w) { return { key: key, label: label, w: w, type: 'number', text: function (r) { return fmt(r[key]); }, value: function (r) { return r[key] == null ? -1 : r[key]; } }; }
  function drawNl(host) {
    var rows = nlRows();
    if (!window.IxTable || !window.IxTable.create) { host.innerHTML = '<p class="tpf-muted">ix-table v1.1.0 is not on this page, so the table cannot be drawn.</p>'; return; }
    S.table = window.IxTable.create(host, {
      id: 'tpf-nl', minWidth: 900, pageSize: 0, zebra: false, noun: ['edition', 'editions'], sort: { key: 'date', dir: 'desc' },
      columns: [
        { key: 'code', label: 'Edition', w: 110, type: 'strong' },
        { key: 'date', label: 'Sent', w: 120, sort: 'dateIso', text: function (r) { return r.date; }, value: function (r) { return r.dateIso; } },
        { key: 'sources', label: 'Sources', w: 200 },
        num('sends', 'Sends', 90), num('opens', 'Opens', 90), num('views', 'Views', 100), num('clicks', 'Clicks', 90),
        { key: 'rate', label: 'Open rate', w: 90, type: 'number', text: function (r) { return pct(r.opens, r.sends); }, value: function (r) { return r.sends ? r.opens / r.sends : -1; } },
        num('webOpens', 'Web opens', 90)
      ],
      rows: rows, words: { empty: S.loading ? 'Reading\u2026' : 'No edition of this title was sent in this period.' },
      expand: function (r) {
        var e = r.e, src = e.sources || [];
        return window.IxTable.panel({ title: e.code + ' \u00b7 where the numbers came from', sub: 'sent ' + r.date,
          body: (src.length ? src.map(srcLine).join('') : '<p class="tpf-muted">' + esc(e.error ? 'This edition could not be read: ' + e.error : 'No provider report and no counts yet.') + '</p>') +
            '<p class="tpf-muted tpf-note">Views: every block once, each source\u2019s opens times the block\u2019s share (100% at the first block to 18% at the last), plus site page views' +
            (e.webOpens != null ? ' (' + fmt(e.webOpens) + ' web page opens)' : '') + '. The full edition, link by link, is on Quill \u203a Performance \u203a Editions.</p>' });
      }
    });
  }
  function advRows() {
    return ((S.adv && S.adv.clients) || []).map(function (c) {
      return { id: c.id, name: c.name || c.id, placements: c.placements, editions: c.editions, views: c.views, siteClicks: c.siteClicks, storyClicks: c.storyClicks,
        listingOpens: c.listingOpens, dateIso: c.lastDay || '', last: dayText(c.lastDay) };
    });
  }
  function drawAdv(host) {
    if (!window.IxTable || !window.IxTable.create) { host.innerHTML = '<p class="tpf-muted">ix-table v1.1.0 is not on this page, so the table cannot be drawn.</p>'; return; }
    S.table = window.IxTable.create(host, {
      id: 'tpf-adv', minWidth: 900, pageSize: 0, noun: ['client', 'clients'], sort: { key: 'views', dir: 'desc' },
      columns: [
        { key: 'name', label: 'Client', w: 260, type: 'strong' },
        num('placements', 'Placements', 100), num('editions', 'Editions', 90), num('views', 'Views', 100),
        num('siteClicks', 'Clicks to site', 110), num('storyClicks', 'Story clicks', 100), num('listingOpens', 'Listing opens', 110),
        { key: 'last', label: 'Last ran', w: 110, sort: 'dateIso', text: function (r) { return r.last; }, value: function (r) { return r.dateIso; } },
        { key: 'open', label: '', w: 90, type: 'action', fixed: true, html: function (r) { return '<button type="button" class="ix-table-btn" data-perf-open="' + esc(r.id) + '">Open</button>'; } }
      ],
      rows: advRows(), words: { empty: S.loading ? 'Reading\u2026' : 'No client of this title has numbers in this period.' }
    });
  }
  function paint() {
    var root = document.getElementById('ta-perf'); if (!root) return;
    var t = root.querySelector('[data-perf-tabs]'); if (t) t.innerHTML = tabs();
    var a = root.querySelector('[data-perf-asof]');
    if (a) a.textContent = S.loading ? 'Reading\u2026' : S.readAt ? 'Read ' + S.readAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '';
    var view = root.querySelector('[data-perf-view]');
    if (S.table) { try { S.table.destroy(); } catch (e) {} S.table = null; }
    if (S.icp) { try { S.icp.destroy(); } catch (e) {} S.icp = null; }
    if (S.channel === 'adv' && S.drill) {
      var c = ((S.adv && S.adv.clients) || []).filter(function (x) { return x.id === S.drill; })[0], name = (c && c.name) || S.drill;
      view.innerHTML = '<button type="button" class="tpf-back" data-perf-back>\u2190 All advertisers</button><h2 class="tpf-cust">' + esc(name) + '</h2><div data-perf-icp></div>';
      if (window.IxClientPerf) S.icp = window.IxClientPerf.mount(view.querySelector('[data-perf-icp]'), { perfUrl: perfUrl(), token: memberToken, customerId: S.drill, customerName: name,
        ta: cfg().taItemId || '', titleName: cfg().titleName || '', publisherName: cfg().publisherName || ((document.querySelector('.customers-wrapper') || { dataset: {} }).dataset.publisherName || ''), period: S.period, onPeriod: function (k) { S.period = k; } });
      else view.querySelector('[data-perf-icp]').innerHTML = '<p class="tpf-muted">ix-client-perf is not on this page, so the client view cannot be shown.</p>';
      return;
    }
    var fac = S.nl && S.nl.factors && S.channel === 'nl' ? S.nl.factors.map(function (f) { return esc(f.name || f.provider) + ' opens \u00d7 ' + f.factor; }).join(' \u00b7 ') : '';
    view.innerHTML = '<div class="tpf-bar">' + pills() + (fac ? '<span class="tpf-fac" title="Set on Quill \u203a Performance">' + fac + '</span>' : '') + '</div>' +
      (S.err ? '<div class="tpf-err">' + esc(S.err) + '</div>' : '') +
      ((S.channel === 'nl' ? S.nl : S.adv) && ((S.channel === 'nl' ? S.nl : S.adv).warnings || []).length ? '<div class="tpf-warn">' + ((S.channel === 'nl' ? S.nl : S.adv).warnings || []).slice(0, 3).map(esc).join('<br>') + '</div>' : '') +
      '<div data-perf-table></div>';
    var host = view.querySelector('[data-perf-table]');
    if (S.channel === 'nl') drawNl(host); else drawAdv(host);
    if (S.loading && S.table && S.table.loading) S.table.loading(true);
  }

  function wire(root) {
    root.addEventListener('click', function (e) {
      var ch = e.target.closest('[data-perf-channel]');
      if (ch) { var k = ch.getAttribute('data-perf-channel'); if (k !== S.channel) { S.channel = k; S.drill = null; try { sessionStorage.setItem(CH_KEY, k); } catch (x) {}
        if ((k === 'adv' ? S.adv : S.nl) && (k === 'adv' ? S.adv : S.nl).period && (k === 'adv' ? S.adv : S.nl).period.key === S.period) paint(); else load(); } return; }
      var pe = e.target.closest('[data-perf-period]');
      if (pe) { var p = pe.getAttribute('data-perf-period'); if (p !== S.period) { S.period = p; S.nl = null; S.adv = null; load(); } return; }
      var op = e.target.closest('[data-perf-open]');
      if (op) { S.drill = op.getAttribute('data-perf-open'); paint(); return; }
      if (e.target.closest('[data-perf-back]')) { S.drill = null; if (S.adv && S.adv.period && S.adv.period.key === S.period) paint(); else load(); return; }
      if (e.target.closest('[data-perf-refresh]')) { S.nl = null; S.adv = null; load(); }
    });
  }

  function init() {
    var mount = document.getElementById(MOUNT_ID);
    if (!mount || document.getElementById('ta-perf')) return;
    try { var c = sessionStorage.getItem(CH_KEY); if (c === 'nl' || c === 'adv') S.channel = c; } catch (e) {}
    mount.innerHTML = shell();
    if (hasTitleRow() && typeof IxHeader.onRefresh === 'function') IxHeader.onRefresh('performance', function () { S.nl = null; S.adv = null; S.drill = null; return load(); });
    wire(document.getElementById('ta-perf'));
    load();
  }
  window.TaPerformance = { version: VERSION, reload: function () { S.nl = null; S.adv = null; return load(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
/* End of ta-performance-v0.8.0.js */
