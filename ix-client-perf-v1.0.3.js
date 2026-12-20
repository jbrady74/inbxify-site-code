/* ix-client-perf-v1.0.3.js
   v1.0.3 (20 Dec 2026) — A REPORT THAT IS READY SAYS SO, BIG. Jeff, 20 Dec: after Generate report the only sign was the
     History count going from 4 to 5. Two causes, both fixed:
     · The result line was lost: client-manager redraws the tab when History changes, which mounted this view afresh.
       The last result is now kept per client (RESULTS) and shown again after a redraw, for the same period.
     · A finished report now gets the full-screen finish moment (ix-celebrate v1.0.1): "Your report is ready", the
       client and period, "It's saved in History, where you'll always find it", and two buttons, Open the report and
       Go to History (o.onHistory). It stays until a button, Close or Escape. A failure stays a red line, no moment.
   ════════════════════════════════════════════════════════════════
   INBXIFY ix series — ONE CLIENT'S PERFORMANCE (Performance Report S6, 17 Dec 2026)

   v1.0.2 (20 Dec 2026) — GENERATE REPORT SAYS WHAT IT DID, IN ONE PLACE. Jeff, 20 Dec (voice): the small messages sat
     above the period line, were cut off and moved too fast, and the green pop-ups proved nothing; agreed shape:
     · Progress is on the Generate report button only, step by step with a count: "Building · 1 of 3",
       "Uploading · 2 of 3", "Adding to History · 3 of 3" (1 of 1 where the PDF only downloads).
     · The result is one line at the right end of the period line, right under the button, and it stays until the next
       Generate report or period change: "Saved to History at 8:05 AM · Open the PDF" (the file name on hover), or in red
       "Not saved: <why>". Saved is said only after History has been read back and the report is on it (client-manager
       v1.4.45).
     · No green pop-up cards: every request of the view and of the report asks ix-progress for no card (ixQuiet). The
       view's own Reading line and the button show progress instead.
     The message row of v1.0.1 above the period line is gone. saveReport's meta gains step(n, words).

   v1.0.1 (20 Dec 2026) — GENERATE REPORT SAVES ITSELF TO HISTORY. Jeff, 20 Dec: yes, save the PDF to the client's
     History tab by itself, with no printing step. Generate report now builds the report as a PDF in the browser
     (letter pages, Newsreader and Sen from Fontsource, the S4 order: number strip, Articles, Ads, Live links to your site,
     Directory listing), then hands it to the host: on the T-A client page client-manager v1.4.44 uploads it to
     Uploadcare and adds it on History (ix-sales POST /sheets, kind report, with the period). The line under the buttons
     says what happened, with Open the PDF. Where the host gives no saveReport (Quill › Clients, the T-A Performance tab's
     drill-in) the PDF downloads instead. The print window of v1.0.0 is gone. File name:
     <Client>-Performance-Report-<period>.pdf, no "draft", no version number (Jeff, 17 Nov).
     Option added: saveReport(blob, { fileName, period, periodKey, from, to }) → Promise<{ url }>.
     HARDCODING: HC-P-PR6-7 the pdf-lib, fontkit and Fontsource addresses (the same as Ad Maker's HC-P-AMS11B-3, -6);
     HC-P-PR6-8 the report's five colours (ink, grey, two rules, gold), as the S4 reports.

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

   GENERATE REPORT (v1.0.1) builds the report PDF and saves it on the client's History (see v1.0.1 above). The report's
   words (takeaways, recommendations) are not written here: that is the report editor, later.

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
  var VERSION = '1.0.3', FILE = 'ix-client-perf-v1.0.3.js';
  var RESULTS = {};   // v1.0.3: last Generate report result per client, kept across redraws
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
    reportLine: 'Be seen where your best customers live.',
    building: 'Building', saved: 'Saved to History at {t}', open: 'Open the PDF',
    downloaded: 'Downloaded at {t}', notSaved: 'Not saved: '
  };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return n == null ? '\u2014' : Number(n).toLocaleString('en-US'); }
  function dShort(d) { if (!d) return ''; var p = d.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]); }
  function dLong(d) { if (!d) return ''; var p = d.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }

  function mount(el, o) {
    o = o || {};
    var V = { period: o.period || 'tq', data: null, err: '', loading: false, seq: 0, table: null, dead: false, msg: {} };
    var kept = RESULTS[o.customerId || ''];   // v1.0.3
    if (kept && kept.period === V.period) V.msg = kept;
    el.classList.add('icp', 'ix-own');

    function call() {
      var url = String(o.perfUrl || '').replace(/\/+$/, '') + '/client?c=' + encodeURIComponent(o.customerId || '') +
        '&ta=' + encodeURIComponent(o.ta || '') + '&period=' + encodeURIComponent(V.period);
      return Promise.resolve(o.token ? o.token() : null).then(function (tok) {
        if (!tok) throw new Error(W.noLogin);
        return fetch(url, { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store', ixQuiet: true });   // v1.0.2: no pop-up card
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
        heading: 'Pathways', companions: 'ix-client-perf-v1.0.3.css \u00b7 ix-table v1.1.0 \u00b7 ix-info v1.0.2 \u00b7 ix-tokens v1.0.7' });
    }
    function tile(label, v) { return '<div class="icp-tile"><div class="icp-cap">' + esc(label) + '</div><div class="icp-v">' + v + '</div></div>'; }

    function paint() {
      if (V.dead) return;
      var d = V.data, t = d && d.totals;
      var h = '<div class="icp-row"><div class="icp-pills">' + PERIODS.map(function (p) {
        return '<button type="button" class="icp-pill' + (V.period === p[0] ? ' on' : '') + '" data-icp-period="' + p[0] + '">' + esc(p[1]) + '</button>';
      }).join('') + '</div><span class="icp-sp"></span>' + badge() +
        '<button type="button" class="icp-gen" data-icp-gen' + (d && !V.loading && V.msg.kind !== 'busy' ? '' : ' disabled') + '>' + esc(V.msg.kind === 'busy' ? V.msg.text : W.gen) + '</button></div>';
      if (V.err) h += '<p class="icp-err">' + esc(W.failed + V.err) + '</p>';
      var res = V.msg.kind === 'ok' || V.msg.kind === 'bad' ? '<span class="icp-res icp-res-' + V.msg.kind + '" title="' + esc(V.msg.title || V.msg.text) + '">' + esc(V.msg.text) +
        (V.msg.url ? ' \u00b7 <a href="' + esc(V.msg.url) + '" target="_blank" rel="noopener">' + esc(W.open) + '</a>' : '') + '</span>' : '';
      h += '<div class="icp-period"><span class="icp-ptext">' + (V.loading ? esc(W.reading) : d ? esc(d.period.label) + (d.client && d.client.name ? ' \u00b7 ' + esc(d.client.name) : '') : '') + '</span>' + res + '</div>';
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
      if (b) { var k = b.getAttribute('data-icp-period'); if (k !== V.period && V.msg.kind !== 'busy') { V.period = k; V.msg = {}; if (o.onPeriod) o.onPeriod(k); load(); } return; }
      if (e.target.closest('[data-icp-gen]') && V.data && V.msg.kind !== 'busy') generate(V.data, o, function (kind, text, url, title) { V.msg = { kind: kind, text: text, url: url || '', title: title || '', period: V.period }; if (kind !== 'busy') RESULTS[o.customerId || ''] = V.msg; paint(); });
    }
    el.addEventListener('click', onClick);
    load();
    return {
      refresh: load,
      destroy: function () { V.dead = true; el.removeEventListener('click', onClick); if (V.table && V.table.destroy) V.table.destroy(); el.innerHTML = ''; el.classList.remove('icp'); }
    };
  }

  // ── the report as a PDF (v1.0.1): letter pages, real fonts, the S4 order. Built in the browser with pdf-lib, the way
  //    Ad Maker builds its words page (HC-P-AMS11B-3, -6). Saved to the client's History by the host (o.saveReport). ──
  var PDF_LIBS = ['https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js', 'https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js'];   // HC-P-PR6-7
  var FONT_URL = 'https://cdn.jsdelivr.net/fontsource/fonts/{id}@latest/latin-{w}-normal.ttf';                                                   // HC-P-PR6-7
  var INK = '#22252B', GREY = '#5A5E66', LINE = '#D9D2C3', SOFT = '#ECE6DA', GOLD = '#C4A35A';                                                  // HC-P-PR6-8 · the report's colours (the S4 report)
  function loadScript(u) { return new Promise(function (ok, bad) { var e = document.createElement('script'); e.src = u; e.async = true; e.onload = function () { ok(); }; e.onerror = function () { bad(new Error('Could not load ' + u)); }; document.head.appendChild(e); }); }
  function pdfLibs() { if (window.PDFLib && window.fontkit) return Promise.resolve(); return PDF_LIBS.reduce(function (p, u) { return p.then(function () { return loadScript(u); }); }, Promise.resolve()).then(function () { if (!window.PDFLib || !window.fontkit) throw new Error('pdf-lib did not load'); }); }
  var FONT_BYTES = {};
  function fontBytes(id, w) { var u = FONT_URL.replace('{id}', id).replace('{w}', w); if (FONT_BYTES[u] !== undefined) return Promise.resolve(FONT_BYTES[u]);
    return fetch(u, { ixQuiet: true }).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; }).then(function (b) { FONT_BYTES[u] = b; return b; }); }
  function rgb(h) { return window.PDFLib.rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }
  function fileName(d, o) { var name = (d.client && d.client.name) || o.customerName || 'Client'; return (name + '-Performance-Report-' + d.period.label).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.pdf'; }
  function buildPdf(d, o) {
    var L, doc, F = {};
    return pdfLibs().then(function () { L = window.PDFLib; return L.PDFDocument.create(); }).then(function (dd) {
      doc = dd; doc.registerFontkit(window.fontkit); doc.setTitle(fileName(d, o).replace(/\.pdf$/, '')); doc.setCreator('inbxify');
      var want = [['head', 'newsreader', 600], ['body', 'sen', 400], ['bold', 'sen', 700]];
      return Promise.all(want.map(function (x) { return fontBytes(x[1], x[2]).then(function (b) { return b ? doc.embedFont(b, { subset: true }).catch(function () { return null; }) : null; }); }))
        .then(function (got) { return Promise.all([doc.embedFont(L.StandardFonts.Helvetica), doc.embedFont(L.StandardFonts.HelveticaBold)]).then(function (std) {
          F.head = got[0] || std[1]; F.body = got[1] || std[0]; F.bold = got[2] || std[1]; }); });
    }).then(function () {
      var PW = 612, PH = 792, M = 43, CW = PW - 2 * M, page, y;
      function clean(f, t) { t = String(t == null ? '' : t); try { f.widthOfTextAtSize(t, 10); return t; } catch (e) { return t.replace(/[^\x20-\x7E\u00A0-\u00FF\u2018\u2019\u201C\u201D\u2013\u2014\u2022\u00B7]/g, ''); } }
      function fit(f, t, size, max) { t = clean(f, t); if (f.widthOfTextAtSize(t, size) <= max) return t; while (t.length > 1 && f.widthOfTextAtSize(t + '\u2026', size) > max) t = t.slice(0, -1); return t.replace(/\s+$/, '') + '\u2026'; }
      function text(t, x, yTop, size, f, col, align, max) { t = max ? fit(f, t, size, max) : clean(f, t); var w = f.widthOfTextAtSize(t, size), asc = f.heightAtSize(size, { descender: false });
        page.drawText(t, { x: align === 'r' ? x - w : x, y: PH - yTop - asc, size: size, font: f, color: rgb(col || INK) }); }
      function line(x1, yy, x2, th, col) { page.drawLine({ start: { x: x1, y: PH - yy }, end: { x: x2, y: PH - yy }, thickness: th, color: rgb(col) }); }
      function box(x, yy, w, h, fill, border) { page.drawRectangle({ x: x, y: PH - yy - h, width: w, height: h, color: fill ? rgb(fill) : undefined, borderColor: border ? rgb(border) : undefined, borderWidth: border ? 0.75 : 0 }); }
      function newPage() { page = doc.addPage([PW, PH]); y = M; }
      function room(h) { if (y + h > PH - M) { newPage(); return true; } return false; }
      newPage();
      var t = d.totals, name = (d.client && d.client.name) || o.customerName || '';
      var arts = d.placements.filter(function (p) { return p.kind === 'article'; }), ads = d.placements.filter(function (p) { return p.kind !== 'article'; });
      var viewsWord = arts.length && !ads.length ? 'Article views' : ads.length && !arts.length ? 'Ad views' : 'Views';   // Jeff, 17 Nov
      var now = new Date(), today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
      // top band
      text(o.publisherName || '', M, y, 20, F.head, INK, 'l', CW - 140);
      text(dLong(today), PW - M, y + 4, 11, F.bold, INK, 'r');
      text(W.reportLine, M, y + 26, 10, F.body, GREY); y += 44; line(M, y, PW - M, 2.25, INK); y += 24;
      text(name, M, y, 28, F.head, INK, 'l', CW); y += 36;
      text((o.titleName ? o.titleName + ' \u00b7 ' : '') + d.period.label, M, y, 11, F.body, GREY, 'l', CW); y += 30;
      // number strip
      var nums = [[viewsWord, t.views], [W.site, t.siteClicks], [W.story, t.storyClicks], [W.listing, t.listingOpens]], gap = 9, bw = (CW - gap * 3) / 4;
      nums.forEach(function (n, i) { var x = M + i * (bw + gap); box(x, y, bw, 62, null, LINE); text(n[0].toUpperCase(), x + 10, y + 10, 7.5, F.bold, GREY, 'l', bw - 20); text(fmt(n[1]), x + 10, y + 26, 24, F.head, INK, 'l', bw - 20); });
      y += 62 + 28;
      text('What ran over the period', M, y, 17, F.head, INK); y += 30;
      // blocks: cols = [label, width, align]
      function block(title, cols, rows) {
        if (!rows.length) return;
        var head = function (cont) { box(M, y, CW, 22, GOLD); text(title.toUpperCase() + (cont ? ' (continued)' : ''), M + 10, y + 7, 9, F.bold, INK); y += 22;
          var x = M + 10; cols.forEach(function (c) { var w = c[1] === '*' ? flex : c[1]; text(c[0], c[2] === 'r' ? x + w - 10 : x, y + 8, 8, F.bold, GREY, c[2] === 'r' ? 'r' : 'l', w - 10); x += w; }); y += 24; line(M, y, PW - M, 0.75, LINE); };
        var fixed = cols.reduce(function (s, c) { return s + (c[1] === '*' ? 0 : c[1]); }, 0), flex = CW - 20 - fixed;
        room(22 + 24 + 26); head(false);
        rows.forEach(function (r, i) {
          if (room(26)) head(true);
          var x = M + 10; cols.forEach(function (c, j) { var w = c[1] === '*' ? flex : c[1]; text(r[j], c[2] === 'r' ? x + w - 10 : x, y + 8, 10, c[3] ? F.bold : F.body, INK, c[2] === 'r' ? 'r' : 'l', w - 12); x += w; });
          y += 26; line(M, y, PW - M, 0.5, i === rows.length - 1 ? LINE : SOFT);
        });
        y += 22;
      }
      block('Articles', [['Date', 104], ['Article', '*', 'l', true], ['Article views', 90, 'r'], ['Clicks', 70, 'r']],
        arts.map(function (p) { return [dLong(p.day), p.what, fmt(p.views), fmt(p.storyClicks + p.siteClicks)]; }));
      block('Ads', [['Date', 104], ['Ad', '*'], ['Ad views', 90, 'r'], ['Clicks', 70, 'r']],
        ads.map(function (p) { return [p.day ? dLong(p.day) : '\u2014', p.what, fmt(p.views), fmt(p.siteClicks)]; }));
      block(W.live, [['Story', '*'], ['Link', 190], ['Clicks', 70, 'r']], (d.live || []).map(function (x) { return [x.story, x.link, fmt(x.clicks)]; }));
      var D = d.directory || {};
      if (D.opens) block(W.dir, [['What readers did', '*'], ['Count', 90, 'r']], W.dirRows.filter(function (r) { return r[0] !== 'wentOn'; }).map(function (r) { return [r[1], fmt(D[r[0]] || 0)]; }));
      return doc.save();
    });
  }
  // Generate report (v1.0.2): progress on the button with a count; one lasting result line; saved only once History has it.
  function clock() { return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  function cheer(d, o, url) {   // v1.0.3: the finish moment, with where to go
    if (!window.IxCelebrate) return;
    var acts = [];
    if (url) acts.push({ label: 'Open the report', href: url });
    if (typeof o.onHistory === 'function') acts.push({ label: 'Go to History', onClick: o.onHistory });
    try { IxCelebrate.play({ title: 'Your report is ready', sub: ((d.client && d.client.name) || o.customerName || '') + ' \u00b7 ' + d.period.label + '. It\u2019s saved in History, where you\u2019ll always find it.', actions: acts }); } catch (e) {}
  }
  function generate(d, o, say) {
    var saving = typeof o.saveReport === 'function', of = saving ? 3 : 1;
    say('busy', W.building + ' \u00b7 1 of ' + of + '\u2026');
    return buildPdf(d, o).then(function (u8) {
      var blob = new Blob([u8], { type: 'application/pdf' }), name = fileName(d, o);
      if (!saving) { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
        say('ok', W.downloaded.replace('{t}', clock()), '', name); return; }
      return Promise.resolve(o.saveReport(blob, { fileName: name, period: d.period.label, periodKey: d.period.key, from: d.period.from, to: d.period.to,
        step: function (n, words) { say('busy', words + ' \u00b7 ' + n + ' of ' + of + '\u2026'); } }))
        .then(function (r) { say('ok', W.saved.replace('{t}', clock()), r && r.url, name); cheer(d, o, r && r.url); });
    }).catch(function (e) { console.error('[ix-client-perf] report:', e); var why = (e && e.message) || String(e); say('bad', W.notSaved + why, '', W.notSaved + why); });
  }

  window.IxClientPerf = { version: VERSION, mount: mount, buildPdf: buildPdf };
})();
