/* ix-client-perf-v1.0.0.js
   ════════════════════════════════════════════════════════════════
   INBXIFY ix series — ONE CLIENT'S PERFORMANCE (Performance Report S6, 17 Dec 2026)

   Jeff approved mockup "Client Performance v0.1" (17 Dec): artboard A, the T-A client page's Performance tab, and
   artboard B, where Quill's Clients row opens the same view. One file, mounted by client-manager (the client page's
   Performance tab, between Commitments and History) and by quill-performance (Clients). Never a copy (ruling 7 Dec).

   WHAT IT SHOWS (all from our own collector, ix-perf v1.2.7 GET /client; ruling 15 Dec)
     · Period buttons, fixed width: This quarter, Last quarter, Half year, Year to date, Year, All time (Jeff, 17 Dec:
       YTD added). Generate report at the right.
     · Five figures: Placements, Views, Clicks to site, Story clicks, Listing opens.
     · What ran (ix-table): one row per placement, newest first; the chevron opens it link by link. A placement is one
       block of one edition that carried the client: an ad, a sponsor band, a text ad, or the client's own article.
       The same banner in three editions is three placements. A last row holds the client's ads seen and clicked on
       site pages tied to no edition.
     · Live links to your site: clicks from the client's own article pages to anywhere off our site.
     · Directory listing: listing opens, then Website, Directions, Call, Email, then visits that went on to another page.
     No masthead clicks and no edition totals (Jeff, 16 Dec). Raw numbers, no machine filter (Jeff, 16 Dec).

   GENERATE REPORT opens the report as a print-ready page in a new window: the same numbers in the S4 report order
   (number strip, What ran over the period with Articles first then Ads, Live links, Directory). Print it to PDF, then
   add the PDF on the client's History tab (kind Performance report, with its period). The report's words (takeaways,
   recommendations) are not written here: that is the report editor, later.

   API
     var v = IxClientPerf.mount(el, {
       perfUrl:   'https://…',                  // ix-perf
       token:     function () { return Promise<string> },   // the page's Memberstack login (staff)
       customerId, customerName, ta,            // CUSTOMERS id, its Name, the TITLES-ADMIN id
       publisherName, titleName,                // for the report's top band
       period:    'tq'                          // optional starting period
     });
     v.refresh()   v.destroy()

   Reads the ix tokens only. Uses ix-table v1.1.0 when it is on the page (it is on T-A and Quill), else a plain table.
   HARDCODING (provisional): HC-P-PR6-5 the words (W) and the report's line "Be seen where your best customers live."
   (Jeff, 17 Nov); HC-P-PR6-1 the period keys (shared with ix-perf).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxClientPerf) return;
  var VERSION = '1.0.0', FILE = 'ix-client-perf-v1.0.0.js';
  var PERIODS = [['tq', 'This quarter'], ['lq', 'Last quarter'], ['h6', 'Half year'], ['ytd', 'Year to date'], ['y12', 'Year'], ['all', 'All time']];
  var W = {                                                                   // HC-P-PR6-5
    gen: 'Generate report', placements: 'Placements', views: 'Views', site: 'Clicks to site', story: 'Story clicks', listing: 'Listing opens',
    ran: 'What ran', live: 'Live links to your site', dir: 'Directory listing', reading: 'Reading ix-perf\u2026',
    none: 'Nothing ran for this client in this period.', noLive: 'No clicks from this client\u2019s articles to another site in this period.',
    noArt: 'This client has no articles.', did: 'What readers did', count: 'Count',
    dirRows: [['opens', 'Opened the listing', 0], ['website', 'Website', 1], ['directions', 'Directions', 1], ['call', 'Call', 1], ['email', 'Email', 1], ['wentOn', 'Went on to another page in the same visit', 0]],
    kinds: { article: 'Article', banner: 'Banner', sponsor: 'Sponsor', text: 'Text ad', paid: 'Paid link', event: 'Event', listing: 'Listing', link: 'Link', site: 'Website' },
    noLogin: 'Your login could not be read. Refresh the page and log in again.', failed: 'Could not read ix-perf: ',
    editions: function (p, e) { return p + ' placement' + (p === 1 ? '' : 's') + ' \u00b7 ' + e + ' edition' + (e === 1 ? '' : 's'); },
    reportLine: 'Be seen where your best customers live.', print: 'Print or save as PDF',
    reportHow: 'Save it as a PDF, then add it on this client\u2019s History tab as a Performance report.'
  };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return n == null ? '\u2014' : Number(n).toLocaleString('en-US'); }
  function dShort(d) { if (!d) return ''; var p = d.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]); }
  function dLong(d) { if (!d) return ''; var p = d.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }

  function mount(el, o) {
    o = o || {};
    var V = { period: o.period || 'tq', data: null, err: '', loading: false, seq: 0, table: null, dead: false };
    el.classList.add('icp', 'ix-own');

    function call() {
      var url = String(o.perfUrl || '').replace(/\/+$/, '') + '/client?c=' + encodeURIComponent(o.customerId || '') +
        '&ta=' + encodeURIComponent(o.ta || '') + '&period=' + encodeURIComponent(V.period);
      return Promise.resolve(o.token ? o.token() : null).then(function (tok) {
        if (!tok) throw new Error(W.noLogin);
        return fetch(url, { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' });
      }).then(function (r) {
        return r.json().catch(function () { return null; }).then(function (j) {
          if (!j) throw new Error('ix-perf HTTP ' + r.status);
          if (!r.ok || !j.ok) throw new Error(/No such route/i.test(j.error || '') ? 'ix-perf v1.2.7 is not deployed yet.' : (j.error || ('ix-perf HTTP ' + r.status)));
          return j;
        });
      });
    }
    function load() {
      var my = ++V.seq; V.loading = true; V.err = ''; paint();
      call().then(function (j) { if (my !== V.seq || V.dead) return; V.data = j; })
        .catch(function (e) { if (my !== V.seq || V.dead) return; V.err = (e && e.message) || String(e); console.error('[ix-client-perf]', e); })
        .then(function () { if (my !== V.seq || V.dead) return; V.loading = false; paint(); });
    }

    function badge() {
      if (!window.IxInfo || !window.IxInfo.badge) return '';
      return window.IxInfo.badge({ file: FILE, version: VERSION, title: 'Client performance',
        blurb: 'One client\u2019s placements and numbers for the chosen period, from our own collector (ix-perf). Views are email views (each source\u2019s opens, times that provider\u2019s opens factor shown in Quill, times the block\u2019s share of the curve) plus views counted on the site. Clicks are each source\u2019s own link numbers where it reported them, else our count, plus clicks on the edition\u2019s pages. The same view sits on the client page and in Quill \u203a Performance \u203a Clients.',
        scenarios: [{ name: 'ix-perf GET /client', note: 'the client\u2019s placements, clicks, views, live links and Directory listing' },
          { name: 'ix-members /whoami', note: 'ix-perf checks the login is staff' }],
        heading: 'Pathways', companions: 'ix-client-perf-v1.0.0.css \u00b7 ix-table v1.1.0 \u00b7 ix-info v1.0.2 \u00b7 ix-tokens v1.0.7' });
    }
    function tile(label, v) { return '<div class="icp-tile"><div class="icp-cap">' + esc(label) + '</div><div class="icp-v">' + v + '</div></div>'; }

    function paint() {
      if (V.dead) return;
      var d = V.data, t = d && d.totals;
      var h = '<div class="icp-row"><div class="icp-pills">' + PERIODS.map(function (p) {
        return '<button type="button" class="icp-pill' + (V.period === p[0] ? ' on' : '') + '" data-icp-period="' + p[0] + '">' + esc(p[1]) + '</button>';
      }).join('') + '</div><span class="icp-sp"></span>' + badge() +
        '<button type="button" class="icp-gen" data-icp-gen' + (d && !V.loading ? '' : ' disabled') + '>' + esc(W.gen) + '</button></div>';
      if (V.err) h += '<p class="icp-err">' + esc(W.failed + V.err) + '</p>';
      h += '<div class="icp-period">' + (V.loading ? esc(W.reading) : d ? esc(d.period.label) + (d.client && d.client.name ? ' \u00b7 ' + esc(d.client.name) : '') : '') + '</div>';
      h += '<div class="icp-strip">' +
        tile(W.placements, t ? fmt(t.placements) : '\u2014') + tile(W.views, t ? fmt(t.views) : '\u2014') + tile(W.site, t ? fmt(t.siteClicks) : '\u2014') +
        tile(W.story, t ? fmt(t.storyClicks) : '\u2014') + tile(W.listing, t ? fmt(t.listingOpens) : '\u2014') + '</div>';
      h += '<div class="icp-card"><h3>' + esc(W.ran) + '<span class="icp-caps">' + (t ? esc(W.editions(t.placements, t.editions)) : '') + '</span></h3><div class="icp-ran"></div></div>';
      h += '<div class="icp-two"><div class="icp-card"><h3>' + esc(W.live) + '</h3>' + liveTable(d) + '</div>' +
        '<div class="icp-card"><h3>' + esc(W.dir) + '</h3>' + dirTable(d) + '</div></div>';
      if (d && d.warnings && d.warnings.length) h += '<div class="icp-warn">' + d.warnings.map(esc).join('<br>') + '</div>';
      el.innerHTML = h;
      ranTable(el.querySelector('.icp-ran'), d);
    }
    function ranRows(d) {
      return ((d && d.placements) || []).map(function (p, i) {
        return { id: (p.id || 'site') + ':' + i, date: p.day ? dShort(p.day) : '\u2014', dateIso: p.day || '', code: p.code || '\u2014', kind: W.kinds[p.kind] || p.kind,
          kindKey: p.kind, what: p.what, views: p.views, clicks: (p.siteClicks || 0) + (p.storyClicks || 0), p: p };
      });
    }
    function ranTable(host, d) {
      if (!host) return;
      var rows = ranRows(d);
      if (window.IxTable && window.IxTable.create) {
        V.table = window.IxTable.create(host, {
          id: 'icp-ran-' + (o.customerId || ''), minWidth: 860, pageSize: 0, zebra: false, noun: ['placement', 'placements'],
          columns: [
            { key: 'date', label: 'Date', w: 90, sort: 'dateIso', text: function (r) { return r.date; }, value: function (r) { return r.dateIso; } },
            { key: 'code', label: 'Edition', w: 110 },
            { key: 'kind', label: 'Kind', w: 100, type: 'html', html: function (r) { return '<span class="icp-kind icp-k-' + esc(r.kindKey) + '">' + esc(r.kind) + '</span>'; }, value: function (r) { return r.kind; } },
            { key: 'what', label: 'What', w: 420, type: 'strong' },
            { key: 'views', label: 'Views', w: 110, type: 'number', text: function (r) { return fmt(r.views); }, value: function (r) { return r.views; } },
            { key: 'clicks', label: 'Clicks', w: 110, type: 'number', text: function (r) { return fmt(r.clicks); }, value: function (r) { return r.clicks; } }
          ],
          rows: rows, words: { empty: V.loading ? W.reading : W.none },
          expand: function (r) {
            var links = r.p.links || [];
            return window.IxTable.panel({ title: r.what, sub: r.code + (r.date !== '\u2014' ? ' \u00b7 ' + r.date : ''),
              body: links.length ? '<div class="icp-links">' + links.map(function (L) {
                return '<div class="icp-link"><span title="' + esc(L.url || L.label) + '">' + esc(L.label) + '</span><b>' + fmt(L.clicks) + '</b></div>'; }).join('') + '</div>'
                : '<p class="icp-muted">' + esc(r.kindKey === 'site' ? 'Ads shown on Archives, Directory, article and other pages that no edition sent the reader to.' : 'No links.') + '</p>' });
          }
        });
        return;
      }
      host.innerHTML = '<table class="icp-plain"><thead><tr><th>Date</th><th>Edition</th><th>Kind</th><th>What</th><th class="n">Views</th><th class="n">Clicks</th></tr></thead><tbody>' +
        (rows.length ? rows.map(function (r) { return '<tr><td>' + esc(r.date) + '</td><td>' + esc(r.code) + '</td><td>' + esc(r.kind) + '</td><td><b>' + esc(r.what) +
          '</b></td><td class="n">' + fmt(r.views) + '</td><td class="n">' + fmt(r.clicks) + '</td></tr>'; }).join('')
          : '<tr><td colspan="6" class="icp-muted">' + esc(V.loading ? W.reading : W.none) + '</td></tr>') + '</tbody></table>';
    }
    function liveTable(d) {
      var L = (d && d.live) || [];
      if (!L.length) return '<p class="icp-muted icp-pad">' + esc(d && d.totals && !d.totals.articles ? W.noArt : W.noLive) + '</p>';
      return '<table class="icp-plain"><colgroup><col><col style="width:200px"><col style="width:80px"></colgroup><thead><tr><th>Story</th><th>Link</th><th class="n">Clicks</th></tr></thead><tbody>' +
        L.map(function (x) { return '<tr><td title="' + esc(x.story) + '">' + esc(x.story) + '</td><td title="' + esc(x.url) + '">' + esc(x.link) + '</td><td class="n">' + fmt(x.clicks) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    function dirTable(d) {
      var D = (d && d.directory) || {};
      return '<table class="icp-plain"><colgroup><col><col style="width:80px"></colgroup><thead><tr><th>' + esc(W.did) + '</th><th class="n">' + esc(W.count) + '</th></tr></thead><tbody>' +
        W.dirRows.map(function (r) { return '<tr' + (r[2] ? ' class="icp-sub"' : '') + '><td>' + esc(r[1]) + '</td><td class="n">' + (d ? fmt(D[r[0]] || 0) : '\u2014') + '</td></tr>'; }).join('') + '</tbody></table>';
    }

    function onClick(e) {
      var b = e.target.closest('[data-icp-period]');
      if (b) { var k = b.getAttribute('data-icp-period'); if (k !== V.period) { V.period = k; if (o.onPeriod) o.onPeriod(k); load(); } return; }
      if (e.target.closest('[data-icp-gen]') && V.data) report(V.data, o);
    }
    el.addEventListener('click', onClick);
    load();
    return {
      refresh: load,
      destroy: function () { V.dead = true; el.removeEventListener('click', onClick); if (V.table && V.table.destroy) V.table.destroy(); el.innerHTML = ''; el.classList.remove('icp'); }
    };
  }

  // ── the report: the same numbers, print-ready, in the S4 order ──
  function report(d, o) {
    var t = d.totals, name = (d.client && d.client.name) || o.customerName || '';
    var arts = d.placements.filter(function (p) { return p.kind === 'article'; });
    var ads = d.placements.filter(function (p) { return p.kind !== 'article'; });
    var viewsWord = arts.length && !ads.length ? 'Article views' : ads.length && !arts.length ? 'Ad views' : 'Views';   // Jeff, 17 Nov
    var today = new Date(), todayIso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    function num(l, v) { return '<div class="n"><div class="l">' + esc(l) + '</div><div class="v">' + fmt(v) + '</div></div>'; }
    function block(title, head, rows, dated) {
      return rows ? '<div class="blk"><div class="bar">' + esc(title) + '</div><table' + (dated ? ' class="dated"' : '') + '><thead><tr>' + head.map(function (h, i) { return '<th' + (i >= head.length - 2 ? ' class="r"' : '') + '>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' : '';
    }
    var artRows = arts.map(function (p) { return '<tr><td>' + esc(dLong(p.day)) + '</td><td class="t"><b>' + esc(p.what) + '</b></td><td class="r">' + fmt(p.views) + '</td><td class="r">' + fmt(p.storyClicks + p.siteClicks) + '</td></tr>'; }).join('');
    var adRows = ads.map(function (p) { return '<tr><td>' + esc(p.day ? dLong(p.day) : '\u2014') + '</td><td class="t">' + esc(p.what) + '</td><td class="r">' + fmt(p.views) + '</td><td class="r">' + fmt(p.siteClicks) + '</td></tr>'; }).join('');
    var liveRows = (d.live || []).map(function (x) { return '<tr><td class="t">' + esc(x.story) + '</td><td>' + esc(x.link) + '</td><td class="r"></td><td class="r">' + fmt(x.clicks) + '</td></tr>'; }).join('');
    var D = d.directory || {};
    var dirRows = D.opens ? W.dirRows.filter(function (r) { return r[0] !== 'wentOn'; }).map(function (r) { return '<tr><td class="t">' + esc(r[1]) + '</td><td></td><td class="r"></td><td class="r">' + fmt(D[r[0]] || 0) + '</td></tr>'; }).join('') : '';
    var file = (name + '-Performance-Report-' + d.period.label).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
    var html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' + esc(file) + '</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600&family=Sen:wght@400;600;700&display=swap" rel="stylesheet">' +
      '<style>@page{size:letter;margin:0.6in}body{margin:0 auto;max-width:7.3in;padding:0.5in 0;font:13px/1.45 Sen,system-ui,sans-serif;color:#22252B}' +
      '.top{display:flex;align-items:flex-end;border-bottom:3px solid #22252B;padding-bottom:12px}.pub{font:600 26px Newsreader,Georgia,serif}.line{color:#5A5E66;margin-top:2px}' +
      '.date{margin-left:auto;font:700 15px Sen;color:#22252B;text-align:right}.who{font:600 34px/1.15 Newsreader,Georgia,serif;margin:22px 0 4px}.per{color:#5A5E66;font-size:14px}' +
      '.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 26px}.n{border:1px solid #D9D2C3;padding:12px 14px}.l{font:700 11px Sen;letter-spacing:.06em;text-transform:uppercase;color:#5A5E66}.v{font:600 34px/1.1 Newsreader,Georgia,serif;margin-top:6px}' +
      'h2{font:600 22px Newsreader,Georgia,serif;margin:0 0 12px}.blk{border:1px solid #D9D2C3;margin-bottom:22px;break-inside:avoid}.bar{background:#C4A35A;color:#22252B;font:700 13px Sen;padding:8px 14px;letter-spacing:.04em;text-transform:uppercase}' +
      'table{width:100%;border-collapse:collapse;table-layout:fixed}th{text-align:left;font:700 11.5px Sen;color:#5A5E66;padding:8px 14px;border-bottom:1px solid #D9D2C3}td{padding:9px 14px;border-bottom:1px solid #ECE6DA;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.dated th:first-child,.dated td:first-child{width:150px}.r{text-align:right;width:110px;font-variant-numeric:tabular-nums}.t{white-space:nowrap}' +
      '.tool{position:fixed;right:20px;top:20px;background:#fff;border:1px solid #D9D2C3;padding:10px 14px;font-size:12px;max-width:300px}.tool button{display:block;margin-top:8px;width:100%;height:34px;border:0;background:#5B7FFF;color:#fff;font:700 13px Sen;cursor:pointer}' +
      '@media print{.tool{display:none}body{padding:0;max-width:none}}</style></head><body>' +
      '<div class="tool">' + esc(W.reportHow) + '<button type="button" onclick="window.print()">' + esc(W.print) + '</button></div>' +
      '<div class="top"><div><div class="pub">' + esc(o.publisherName || '') + '</div><div class="line">' + esc(W.reportLine) + '</div></div><div class="date">' + esc(dLong(todayIso)) + '</div></div>' +
      '<div class="who">' + esc(name) + '</div><div class="per">' + esc((o.titleName ? o.titleName + ' \u00b7 ' : '') + d.period.label) + '</div>' +
      '<div class="nums">' + num(viewsWord, t.views) + num(W.site, t.siteClicks) + num(W.story, t.storyClicks) + num(W.listing, t.listingOpens) + '</div>' +
      '<h2>What ran over the period</h2>' +
      block('Articles', ['Date', 'Article', 'Article views', 'Clicks'], artRows, true) +
      block('Ads', ['Date', 'Ad', 'Ad views', 'Clicks'], adRows, true) +
      block(W.live, ['Story', 'Link', '', 'Clicks'], liveRows) +
      block(W.dir, ['What readers did', '', '', 'Count'], dirRows) +
      '</body></html>';
    var w = window.open('', '_blank');
    if (!w) { alert('The report window was blocked. Allow pop-ups for this site and click Generate report again.'); return; }
    w.document.open(); w.document.write(html); w.document.close();
  }

  window.IxClientPerf = { version: VERSION, mount: mount, report: report };
})();
