// newsletters-tab-v1.0.9.js
/* ============================================================
   INBXIFY — Newsletters Tab
   newsletters-tab-v1.0.9.js
   Mounts into: #newsletters-mount on the TITLES-ADMIN Template

   v1.0.9 (29 Nov 2026, TA Reskin S5 · sections): TWO SECTIONS, THE SHARED TITLE ROW, ix-table.
     Jeff, 27 Nov: yes to canvas "One look", page S4d Sections: today vs suggested (Newsletters).
     1. The shared title row (IxHeader.titleRow, ix-header v1.1.x): "Newsletters", the ⓘ badge, Refresh.
        The old ✉️ header and its count chip go. Without titleRow on the page, the old header is drawn.
     2. The list is split into two sections with the shared section heading (.ix-sec-h, ix-header §W), plain:
          NOT SENT YET · Coming up    Draft, In Assembly, Ready to Publish, Publish Next as Current. Soonest first.
          GONE OUT · Sent             Current and Sent. Newest first, 8 rows a page (like the Pub Plans archive).
        Each heading carries its count. An empty section keeps its heading, with one line in its table.
     3. Each section is an ix-table (ix-table v1.1.0): the same columns and widths, so the two line up; zebra
        rows (a read-only list); pills from ix-table's shared pill names. No filters: with filters ix-table prints
        a count line over the table, which would repeat the heading's count. This file no longer injects any CSS
        (style#nlb-style goes): the look is ix-header's and ix-table's.
     4. Refresh reads this page again from the site (no reload) and redraws both sections from its hidden
        NEWSLETTERS list. The hidden list only changes when the site is published.
     Columns, data source, the /nl/ link and "Open ↗" in a new tab are unchanged.

   v1.0.8 (16 Nov 2026, Legacy Sunset S2): the root carries ix-own.
   v1.0.4–v1.0.7 (16 Nov 2026): a bare list, one row per newsletter (No. · Newsletter · Date · Status · Sends · Open).

   DATA SOURCE (unchanged): the hidden list .newsletter-source on the page. Each item's div carries:
     data-nl-id, data-nl-slug, data-nl-issue-no, data-nl-date, data-nl-status, data-nl-name, data-nl-send-volume

   Nothing writes. No Make scenario, no Worker.
   Needs: ix-header v1.1.1 JS + v1.1.4 CSS (title row, section heading), ix-table v1.1.0 JS + CSS, ix-info v1.0.2.
   HARDCODING: HC-P-LS2-1 the status words map (STATUS_MAP below), now also naming each status's section;
               HC-P-RS5-1 the two sections, their words and Sent's 8 rows a page;
               NL_URL_PREFIX '/nl/' (the NEWSLETTERS Template path, site-wide).
   ============================================================ */

(function () {
  'use strict';

  var VERSION = '1.0.9';
  var MOUNT_SEL = '#newsletters-mount';
  var SOURCE_SEL = '.newsletter-source .w-dyn-items';
  var NL_URL_PREFIX = '/nl/';   // NEWSLETTERS Template path (site-level, not tenant-specific)
  var SENT_PAGE = 8;            // HC-P-RS5-1: Sent's rows per page, as the Pub Plans archive
  var MIN_WIDTH = 960;          // fits the content area at 1280, as the Pub Plans archive

  /* ── Status words (HC-P-LS2-1) · pill = ix-table pill name · sec = the section it sits in ── */
  var STATUS_MAP = {
    'draft':                   { label: 'Draft',     pill: 'draft', sec: 'up' },
    'building':                { label: 'Building',  pill: 'warn',  sec: 'up' },
    'in assembly':             { label: 'Building',  pill: 'warn',  sec: 'up' },
    'ready to publish':        { label: 'Ready',     pill: 'ready', sec: 'up' },
    'rtp':                     { label: 'Ready',     pill: 'ready', sec: 'up' },
    'publish next as current': { label: 'Goes live', pill: 'ready', sec: 'up' },
    'live':                    { label: 'Live',      pill: 'live',  sec: 'sent' },
    'current':                 { label: 'Live',      pill: 'live',  sec: 'sent' },
    'sent':                    { label: 'Sent',      pill: 'sent',  sec: 'sent' },
    'published':               { label: 'Sent',      pill: 'sent',  sec: 'sent' }
  };

  /* ── The two sections (HC-P-RS5-1) ── */
  var SECTIONS = [
    { key: 'up',   eyebrow: 'Not sent yet', title: 'Coming up', empty: 'Nothing coming up.' },
    { key: 'sent', eyebrow: 'Gone out',     title: 'Sent',      empty: 'Nothing sent yet.' }
  ];

  var S = { tables: {}, list: [] };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function attr(el, key) {
    var v = el.getAttribute(key);
    return (v && v.trim()) ? v.trim() : '';
  }

  function statusFor(status) {
    var key = (status || '').toLowerCase().trim();
    if (STATUS_MAP[key]) return STATUS_MAP[key];
    for (var k in STATUS_MAP) { if (key && key.indexOf(k) !== -1) return STATUS_MAP[k]; }
    return { label: status || '—', pill: 'draft', sec: 'up' };
  }

  function sendsText(v) {
    var n = parseInt(v, 10);
    if (!n) return '—';
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(n);
  }

  /* ── Read the hidden list (from this page, or from a fresh copy of it on Refresh) ── */
  function readNewsletters(doc) {
    var box = (doc || document).querySelector(SOURCE_SEL);
    if (!box) return [];
    var items = box.querySelectorAll('.w-dyn-item');
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var el = items[i].querySelector('div[data-nl-id]');
      if (!el) continue;
      var dateText = attr(el, 'data-nl-date');
      var t = Date.parse(dateText);
      var st = statusFor(attr(el, 'data-nl-status'));
      out.push({
        id:      attr(el, 'data-nl-id'),
        slug:    attr(el, 'data-nl-slug'),
        issueNo: attr(el, 'data-nl-issue-no'),
        date:    dateText,
        time:    isNaN(t) ? 0 : t,
        status:  attr(el, 'data-nl-status'),
        st:      st,
        name:    attr(el, 'data-nl-name'),
        sends:   attr(el, 'data-nl-send-volume')
      });
    }
    return out;
  }
  // Newest first by date, then by issue number; Coming up is turned round (soonest first) when drawn.
  function byNewest(a, b) {
    if (b.time !== a.time) return b.time - a.time;
    return (parseInt(b.issueNo, 10) || 0) - (parseInt(a.issueNo, 10) || 0);
  }

  /* ── The ⓘ payload ── */
  function infoPayload() {
    return {
      file: 'newsletters-tab-v' + VERSION + '.js', version: VERSION, title: 'Newsletters',
      blurb: 'Every newsletter of this title, in two sections. Coming up: not sent yet (Draft, In Assembly, Ready to Publish, ' +
             'Publish Next as Current), soonest first. Sent: the current issue and every sent issue, newest first, 8 a page.\n\n' +
             'Open shows the newsletter’s own page in a new tab.\n\n' +
             'The list reads the page’s hidden NEWSLETTERS list; it changes nothing. Refresh reads the page again from the site, ' +
             'so it shows what the site was last published with.',
      scenarios: [],
      companions: 'ix-header v1.1.1 (title row, Refresh) · ix-header v1.1.4 CSS (section heading) · ix-table v1.1.0 · ' +
                  'source: .newsletter-source (hidden list on the TITLES-ADMIN Template)'
    };
  }

  /* ── Header: the shared title row, or the old header when titleRow is missing ── */
  var refreshWired = false;
  function header(count) {
    if (window.IxHeader && typeof IxHeader.titleRow === 'function') {
      if (!refreshWired && typeof IxHeader.onRefresh === 'function') {
        refreshWired = true;
        IxHeader.onRefresh('newsletters', refresh);
      }
      return IxHeader.titleRow({ title: 'Newsletters', info: infoPayload(), refresh: 'newsletters' });
    }
    var info = (window.IxInfo && typeof IxInfo.badge === 'function') ? IxInfo.badge(infoPayload()) : '';
    return (window.IxHeader && IxHeader.render)
      ? IxHeader.render({ icon: '✉️', title: 'Newsletters', actions: [info, String(count)].filter(Boolean) })
      : '<div class="ix-hdr"><div class="ix-hdr-left"><div class="ix-hdr-icon">✉️</div>' +
        '<div><h3>Newsletters</h3></div></div><div class="ix-hdr-right">' + info + '</div></div>';
  }

  /* ── A section heading (.ix-sec-h, plain) ── */
  function secHead(sec, n) {
    return '<header class="ix-sec-h">' +
      '<div class="ix-sec-tx"><span class="ix-sec-eb">' + esc(sec.eyebrow) + '</span>' +
        '<h2 class="ix-sec-t">' + esc(sec.title) + ' <span class="ix-sec-n" data-nlb-n="' + sec.key + '">' + n + '</span></h2></div>' +
    '</header>';
  }

  /* ── The columns, the same for both sections so they line up ── */
  function columns() {
    return [
      { key: 'issueNo', label: 'No.', w: 8, type: 'id', text: function (r) { return r.issueNo || '—'; } },
      { key: 'name', label: 'Newsletter', w: 34, type: 'strong',
        text: function (r) { return r.name || r.slug || '—'; } },
      { key: 'date', label: 'Date', w: 22, type: 'date',
        text: function (r) { return r.date || '—'; },
        sortValue: function (r) { return r.time; } },
      { key: 'status', label: 'Status', w: 14, type: 'pill',
        pill: function (r) { return { name: r.st.pill, text: r.st.label }; },
        value: function (r) { return r.st.label; } },
      { key: 'sends', label: 'Sends', w: 10, type: 'number', text: function (r) { return sendsText(r.sends); } },
      { key: 'open', label: '', w: 12, type: 'action',
        html: function (r) {
          var href = r.slug ? NL_URL_PREFIX + encodeURIComponent(r.slug) : '';
          return href
            ? '<a class="ix-table-btn" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(r.name || r.slug) + ' in a new tab">Open ↗</a>'
            : '<span>No page</span>';
        } }
    ];
  }

  function rowsFor(key) {
    var rows = S.list.filter(function (nl) { return nl.st.sec === key; }).sort(byNewest);
    return key === 'up' ? rows.reverse() : rows;
  }

  function drawTable(sec, host) {
    var rows = rowsFor(sec.key);
    var t = S.tables[sec.key];
    if (t && host.childNodes.length) { t.setRows(rows); return; }
    var opts = {
      id: 'newsletters-' + sec.key,
      columns: columns(),
      rows: rows,
      rowId: function (r) { return r.id || r.slug; },
      zebra: true,
      pageSize: sec.key === 'sent' ? SENT_PAGE : 0,
      minWidth: MIN_WIDTH,
      noun: ['newsletter', 'newsletters'],
      sort: { key: 'date', dir: sec.key === 'sent' ? 'desc' : 'asc' },
      words: { empty: sec.empty }
    };
    S.tables[sec.key] = IxTable.create(host, opts);
  }

  /* ── Draw ── */
  function render() {
    var mount = document.querySelector(MOUNT_SEL);
    if (!mount) return;
    var old = document.getElementById('nlb-style');      // v1.0.8's injected styles, if a cached page still has them
    if (old && old.parentNode) old.parentNode.removeChild(old);
    S.list = readNewsletters();

    var root = mount.querySelector('.nlb-root');
    if (!root) { root = document.createElement('div'); root.className = 'nlb-root ix-own'; mount.appendChild(root); }

    var hasTable = window.IxTable && typeof IxTable.create === 'function';
    var y = window.scrollY;
    if (!root.querySelector('[data-nlb-sec]')) {
      root.innerHTML = header(S.list.length) + SECTIONS.map(function (sec) {
        return '<section class="nlb-sec" data-nlb-sec="' + sec.key + '">' + secHead(sec, rowsFor(sec.key).length) +
          '<div data-nlb-table="' + sec.key + '"></div></section>';
      }).join('');
      S.tables = {};
    }
    SECTIONS.forEach(function (sec) {
      var n = root.querySelector('[data-nlb-n="' + sec.key + '"]');
      if (n) n.textContent = String(rowsFor(sec.key).length);
      var host = root.querySelector('[data-nlb-table="' + sec.key + '"]');
      if (!host) return;
      if (hasTable) drawTable(sec, host);
      else host.innerHTML = '<p>' + esc(rowsFor(sec.key).length ? 'ix-table is not on this page.' : sec.empty) + '</p>';
    });
    if (window.scrollY !== y) window.scrollTo(0, y);   // a redraw never moves the page
  }

  /* ── Refresh: read this page again from the site and redraw ── */
  function refresh() {
    var url = location.href.split('#')[0];
    SECTIONS.forEach(function (sec) { var t = S.tables[sec.key]; if (t && t.loading) t.loading(true); });
    return fetch(url, { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var fresh = doc.querySelector(SOURCE_SEL);
        var here = document.querySelector(SOURCE_SEL);
        if (fresh && here) here.innerHTML = fresh.innerHTML;   // the page's hidden list now matches the site
        render();
      })
      .catch(function (e) { console.warn('[newsletters-tab] Refresh could not read the page again:', e); render(); })
      .then(function () {
        SECTIONS.forEach(function (sec) { var t = S.tables[sec.key]; if (t && t.loading) t.loading(false); });
      });
  }

  function init() {
    // The CMS list is in the page HTML; a short wait lets Webflow finish its own scripts.
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(render, 200); });
    } else {
      setTimeout(render, 200);
    }
  }

  window.NewslettersTab = { version: VERSION, render: render, refresh: refresh };
  console.log('[newsletters-tab] v' + VERSION + ' loaded (two sections)');
  init();
})();
