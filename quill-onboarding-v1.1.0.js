// quill-onboarding-v1.1.0.js
// ============================================================
// quill-onboarding-v1.1.0.js
//
// v1.1.0 (30 Dec 2026, Quill Reorganization S1) — THE TOOLS SIT WHERE THE WORK IS. No Onboarding tab any more: Title domains, Send
//   areas and Past issues open on a publisher's page (Onboarding), showing only its titles; Settings shows every title's
//   domain. QuillOnboarding.show(tool, publisher or null). The Checklist is quill-launch v1.0.0.
// v1.0.2 (29 Dec 2026, Past Flipbooks S1) — PAST ISSUES. A fourth sub-tab: moving a signed title's print issues from
//   Quill into its archive, and what readers may see (quill-past-issues v1.0.0). Nothing else changes.
// v1.0.1 (11 Dec 2026, Month Plan S2; Jeff ruled option 1, Quill during onboarding) — SEND AREAS. A third sub-tab:
//   pick a title (ix-content v1.7.6 GET /titles-admin/send-audience, every TITLES-ADMIN item, with whether its Send area
//   is saved), and the shared Send area form (ix-send-audience v1.0.0) opens under it. The same form T-A Pub Plans opens.
//   QUILL_CONFIG.contentUrl names ix-content; HC-P-SA1-3 the default address. Nothing else changes.
// INBXIFY — Quill · Onboarding tab (Title domains; Checklist not built yet)
//
// v1.0.0 (2 Dec 2026, Local Domains S2c) — THE TITLE DOMAINS PANEL.
//   Jeff, 2 Dec: build it as mockup Quill-Title-Domains-Mockup-v0_2 shows. Registers into quill-home v2.0.2+ as the
//   Onboarding tab (window.QuillShell / window.QUILL_TABS), so the tab's "Not built yet" card is replaced.
//   · SUB-TABS. Checklist (grey: the runbook checklist, not built yet) and Title domains (opens first).
//   · TITLE DOMAINS reads ix-domains GET /staff/domains (v1.0.5+) with the staff login (Memberstack token):
//       status line   titles with a domain · how many live · when Cloudflare was read · Refresh
//       problems      every problem /domains names (a Site Domain that is not a hostname, a domain on two titles …),
//                     in one red box, one line each
//       table         one row per title with a TITLES Site Domain, grouped under its publisher. The publisher's dark
//                     band names its bot-check (Turnstile) widgets and how many of 10 domains each holds, once.
//                     Columns: Title · Domain · Cloudflare (Active when the custom hostname AND its certificate are
//                     active, Pending, Not added) · Bot check (Publisher's or Platform) · Live (TITLES Site Domain
//                     Live) · Search Console (TITLES Search Console File) · Next step · the row's button · chevron.
//       Register      on the row: POST /staff/register {title}. While it runs the button reads "Registering" with a
//                     moving bar and every other Register waits (two rows of one publisher must not race for a
//                     widget). When it ends, the row opens on the steps, each with a green tick or a red open
//                     circle and the Worker's own words (TOAST-TRUTH), and the list is read again.
//                     A row whose hostname and bot check are both done shows "Run again" (ghost), so a repeat looks
//                     different; running it again is safe (what exists is left as it is).
//       opened row    the same five steps for every row: Custom hostname, Certificate, Bot check, Memberstack (by
//                     hand: no API), Go live (TITLES Site Domain Live). The chevron opens and closes it.
//     Nothing on this panel writes Webflow: the switch and the Search Console file are set on TITLES; this reads them.
//   · ⓘ on the title row (IxInfo.badge).
//   Companion CSS: quill-onboarding-v1.0.0.css (Portal tokens, with quill-performance's .qpf table and tab classes).
//   HARDCODING (provisional): HC-P-LD2c-3 the ix-domains address default (QUILL_CONFIG.domainsUrl overrides);
//   HC-P-LD2c-4 the words (W) and the next-step rules (nextStep).

(function () {
  'use strict';
  var FILE = 'quill-onboarding-v1.1.0.js', VERSION = '1.1.0';
  var QC = window.QUILL_CONFIG || {};
  var CFG = {
    domainsUrl: String(QC.domainsUrl || 'https://ix-domains.jeff-2cd.workers.dev').replace(/\/+$/, ''),   // HC-P-LD2c-3
    cnameTarget: String(QC.domainsCname || 'domains.inbxify.com'),                                      // HC-P-LD2c-3
    contentUrl: String(QC.contentUrl || 'https://ix-content.jeff-2cd.workers.dev').replace(/\/+$/, '')   // v1.0.1, HC-P-SA1-3
  };

  // ── words (HC-P-LD2c-4) ──────────────────────────────────
  var W = {
    title: 'Onboarding', nonePub: 'None of this publisher\u2019s titles has a Site Domain yet. Fill TITLES "Site Domain" in Webflow and publish, then Refresh.',
    reading: 'Reading title domains from Cloudflare…',
    foot: 'A title is listed once its TITLES "Site Domain" is filled in and published. The switch and the Search Console file are set on TITLES in Webflow; this panel reads them.',
    noWidget: 'Bot check widget: none yet · the first Register makes it',
    noLogin: 'Not logged in: sign in to Quill again.',
    none: 'No title has a Site Domain yet. Fill TITLES "Site Domain" in Webflow and publish, then Refresh.'
  };

  var S = { el: null, data: null, open: {}, results: {}, running: '', loading: false, error: '' };

  // ── register into quill-home v2.0.2 ──────────────────────
  var reg = { key: 'onboarding', draw: draw };
  if (window.QuillShell && window.QuillShell.register) window.QuillShell.register(reg.key, reg.draw);
  else (window.QUILL_TABS = window.QUILL_TABS || []).push(reg);

  // v1.1.0: which tool, and whose titles. pub = { id, name, ids: [TITLES-ADMIN ids] }, or null for every publisher
  function show(k, pub) {
    if (!S.el) return;
    var was = JSON.stringify(S.pub || null); S.pub = pub || null;
    if (window.QuillPastIssues && window.QuillPastIssues.only) window.QuillPastIssues.only(S.pub ? S.pub.ids : null);
    showSub(k);
    if (JSON.stringify(S.pub) !== was) { paint(); audFill(); }
  }
  function mineT(t) { return !S.pub || (t.publisherId ? t.publisherId === S.pub.id : t.publisher === S.pub.name); }
  window.QuillOnboarding = { show: show, VERSION: VERSION };

  function draw(panel, api) {
    S.api = api; S.el = panel;
    panel.classList.add('qpf', 'qob');
    panel.innerHTML =
      '<div class="ps-titlerow"><h1>' + esc(W.title) + '</h1>' + infoBadge() + '<span class="sp"></span></div>' +
      '<div class="qpf-tabs" role="tablist">' +
        '<button type="button" class="qpf-tab" data-sub="domains">Title domains</button>' +
        '<button type="button" class="qpf-tab" data-sub="audience">Send areas</button>' +   // v1.0.1
        '<button type="button" class="qpf-tab" data-sub="issues">Past issues</button>' +    // v1.0.2
      '</div>' +
      '<section class="qpf-view" data-view="issues" id="qob-issues" hidden></section>' +                 // v1.0.2
      '<section class="qpf-view" data-view="audience" hidden>' +                                       // v1.0.1
        '<div class="qsa-pick"><label for="qsa-sel">Title</label> <select id="qsa-sel" class="qsa-sel"><option value="">Reading titles\u2026</option></select>' +
        ' <span class="qsa-sum" id="qsa-sum"></span></div><div id="qsa-form"></div>' +
      '</section>' +
      '<section class="qpf-view" data-view="domains" hidden>' +
        '<div class="qpf-status" id="qob-status"></div>' +
        '<div id="qob-prob"></div>' +
        '<div class="qpf-tbl"><table class="qpf-t qtd-t">' +
          '<colgroup><col style="width:190px"><col style="width:215px"><col style="width:110px"><col style="width:112px"><col style="width:60px"><col style="width:230px"><col><col style="width:132px"><col style="width:36px"></colgroup>' +
          '<thead><tr class="qpf-h"><th>Title</th><th>Domain</th><th>Cloudflare</th><th>Bot check</th><th>Live</th><th>Search Console</th><th>Next step</th><th></th><th class="chev"></th></tr></thead>' +
          '<tbody id="qob-body"></tbody></table>' +
          '<div class="qpf-load" id="qob-load" hidden><span class="qpf-bar"></span>' + esc(W.reading) + '</div>' +
          '<div class="qtd-foot">' + esc(W.foot) + '</div></div>' +
      '</section>';
    panel.querySelectorAll('[data-sub]').forEach(function (b) {
      b.addEventListener('click', function () { showSub(b.getAttribute('data-sub')); });
    });
    panel.addEventListener('click', onClick);
    showSub('domains');
    load();
  }

  function showSub(k) {
    S.el.querySelectorAll('[data-sub]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-sub') === k); });
    S.el.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== k; });
    if (k === 'audience' && !S.aud) audLoad();   // v1.0.1
    if (k === 'issues' && !S.iss) { if (window.QuillPastIssues) { S.iss = true; window.QuillPastIssues.mount($('qob-issues'), token); } else $('qob-issues').textContent = 'quill-past-issues is not loaded on this page.'; }   // v1.0.2
  }

  // v1.0.1 — Send areas: every title, then the shared form for the one picked
  function audLoad() {
    S.aud = { titles: [] };
    var sel = $('qsa-sel'), sum = $('qsa-sum');
    if (!window.IxSendAudience) { sel.innerHTML = '<option value="">ix-send-audience is not loaded on this page</option>'; return; }
    token().then(function (tok) {
      if (!tok) throw new Error(W.noLogin);
      return fetch(CFG.contentUrl + '/titles-admin/send-audience', { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' });
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.ok !== true) throw new Error((j && j.error) || 'ix-content did not answer');
      S.aud.titles = j.titles || [];
      audFill();
    }).catch(function (e) { sel.innerHTML = '<option value="">' + esc((e && e.message) || String(e)) + '</option>'; });
    sel.addEventListener('change', function () {
      var host = $('qsa-form'); host.innerHTML = '';
      if (!sel.value) return;
      IxSendAudience.mount(host, { taId: sel.value, contentUrl: CFG.contentUrl, token: token, onSaved: function () {
        var t = S.aud.titles.filter(function (x) { return x.taId === sel.value; })[0]; if (t) t.audience = true;
        var o = sel.options[sel.selectedIndex]; if (o) o.textContent = o.textContent.replace(' \u00b7 not saved yet', '');
      } });
    });
  }

  function audFill() {                                                    // v1.1.0: the picker, for the publisher shown
    var sel = $('qsa-sel'), sum = $('qsa-sum'); if (!sel || !S.aud || !S.aud.titles.length) return;
    var was = sel.value, T = S.aud.titles.filter(function (t) { return !S.pub || S.pub.ids.indexOf(t.taId) >= 0; });
    sum.textContent = T.filter(function (t) { return t.audience; }).length + ' of ' + T.length + (T.length === 1 ? ' title has' : ' titles have') + ' a saved Send area';
    sel.innerHTML = '<option value="">Pick a title</option>' + T.map(function (t) {
      return '<option value="' + esc(t.taId) + '">' + esc(t.name) + (t.audience ? '' : ' \u00b7 not saved yet') + '</option>'; }).join('');
    if (T.some(function (t) { return t.taId === was; })) sel.value = was; else $('qsa-form').innerHTML = '';
  }

  function infoBadge() {
    if (!window.IxInfo || !window.IxInfo.badge) return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Quill · Onboarding',
      blurb: 'Title domains: every title with a TITLES Site Domain, grouped by publisher, with its Cloudflare custom hostname and ' +
        'certificate, its bot-check widget, the Site Domain Live switch and the Search Console file. Register adds the custom ' +
        'hostname (HTTP certificate check) and puts the domain on its publisher’s bot-check widget (a new widget when every one ' +
        'holds 10 domains); the widget’s keys are kept by ix-domains, never shown. Memberstack Live Mode domains and the switch ' +
        'stay by hand. Past issues moves a signed title’s print issues from Prospecting into its archive and says what readers may see. On a publisher’s page these show only its own titles.',
      scenarios: [
        { name: 'ix-domains GET /staff/domains', note: 'titles with a domain, Cloudflare status, widgets (staff login)' },
        { name: 'ix-domains POST /staff/register', note: 'custom hostname and bot-check widget for one title (staff login)' },
        { name: 'ix-issue-data /domains', note: 'the title-domain list ix-domains reads (TITLES Site Domain, Live, Search Console File)' },
        { name: 'ix-content /editions', note: 'a title’s print editions: list, move, page pictures, dates, what readers see (staff login)' },
        { name: 'ix-prospect /vl/prospects/titles/<id>/live', note: 'links a print title to its live title, which protects its PDFs' },
        { name: 'ix-members /whoami', note: 'ix-domains checks the login is staff' } ],
      heading: 'Pathways',
      companions: 'quill-onboarding-v1.0.0.css · quill-past-issues v1.0.5 and ix-edition-maker v1.0.0 (Past issues) · ix-send-audience v1.0.0 (Send areas) · quill-home v2.1.0 · quill-performance-v1.2.8.css (tabs, table) · ps-shell-v1.0.3.css · ix-info v1.0.2'
    });
  }

  // ── reads and writes ─────────────────────────────────────
  function token() {
    var t = S.api && S.api.token ? S.api.token() : (window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null);
    return Promise.resolve(t).catch(function () { return null; });
  }
  function call(path, body) {
    return token().then(function (tok) {
      if (!tok) throw new Error(W.noLogin);
      return fetch(CFG.domainsUrl + path, body
        ? { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
        : { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' })
        .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
          if (!j) throw new Error('ix-domains answered HTTP ' + r.status + ', not JSON.');
          if (!r.ok || j.ok === false) throw new Error(j.error || ('ix-domains HTTP ' + r.status));
          return j;
        }); });
    });
  }

  function load() {
    S.loading = true; S.error = '';
    paintStatus();
    $('qob-load').hidden = false;
    return call('/staff/domains').then(function (d) { S.data = d; })
      .catch(function (e) { S.error = (e && e.message) || String(e); })
      .then(function () { S.loading = false; $('qob-load').hidden = true; paint(); });
  }

  function register(title) {
    if (S.running) return;
    S.running = title; S.open[title] = true;
    S.results[title] = { at: new Date(), running: true };
    paintBody();
    call('/staff/register', { title: title })
      .then(function (r) { S.results[title] = { at: new Date(), ok: r.ok !== false, steps: r.steps || [], widget: r.widget || null }; })
      .catch(function (e) { S.results[title] = { at: new Date(), ok: false, error: (e && e.message) || String(e), steps: [] }; })
      .then(function () { S.running = ''; return load(); });
  }

  // ── painting ─────────────────────────────────────────────
  function paint() { paintStatus(); paintProblems(); paintBody(); }

  function paintStatus() {
    var el = $('qob-status'); if (!el) return;
    if (S.loading && !S.data) { el.innerHTML = '<span><span class="qpf-dot off"></span>Reading…</span>'; return; }
    if (S.error) { el.innerHTML = '<span class="qtd-err"><span class="qpf-dot bad"></span>' + esc(S.error) + '</span><a data-act="refresh">Refresh</a>'; return; }
    var t = ((S.data && S.data.titles) || []).filter(mineT), live = t.filter(function (x) { return x.live; }).length;
    var probs = (S.data && S.data.problems) || [];
    var at = S.data && S.data.readAt ? hhmm(new Date(S.data.readAt)) : '';
    el.innerHTML = '<span><span class="qpf-dot ' + (probs.length ? 'warn' : 'ok') + '"></span><b>' + t.length + '</b> ' +
      (t.length === 1 ? 'title' : 'titles') + ' with a domain · <b>' + live + '</b> live</span>' +
      (at ? '<span>Read from Cloudflare at ' + esc(at) + '</span>' : '') +
      '<a data-act="refresh">' + (S.loading ? 'Reading…' : 'Refresh') + '</a>';
  }

  function paintProblems() {
    var el = $('qob-prob'); if (!el) return;
    var probs = (S.data && S.data.problems) || [];
    if (!probs.length) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="qtd-prob">' + probs.map(function (p, i) {
      return '<div>' + (i === 0 ? '<b>' + probs.length + ' ' + (probs.length === 1 ? 'problem' : 'problems') + '</b> · ' : '') + esc(p) + '</div>';
    }).join('') + '</div>';
  }

  function paintBody() {
    var body = $('qob-body'); if (!body) return;
    var d = S.data;
    if (!d) { body.innerHTML = ''; return; }
    var titles = (d.titles || []).filter(mineT);
    if (!titles.length) { body.innerHTML = '<tr><td colspan="9" class="m">' + esc(S.pub ? W.nonePub : W.none) + '</td></tr>'; return; }
    var pubs = {}; (d.publishers || []).forEach(function (p) { pubs[p.id] = p; });
    var groups = {}, order = [];
    titles.forEach(function (t) {
      var k = t.publisherId || ('name:' + (t.publisher || ''));
      if (!groups[k]) { groups[k] = { id: t.publisherId, name: t.publisher || (pubs[t.publisherId] && pubs[t.publisherId].name) || 'No publisher', rows: [] }; order.push(k); }
      groups[k].rows.push(t);
    });
    order.sort(function (a, b) { return groups[a].name.localeCompare(groups[b].name); });
    var html = '';
    order.forEach(function (k) {
      var g = groups[k];
      g.rows.sort(function (a, b) { return String(a.titleName || '').localeCompare(String(b.titleName || '')); });
      html += '<tr class="qtd-band"><td colspan="9"><b>' + esc(g.name) + '</b><span>' + esc(widgetLine(pubs[g.id])) + '</span></td></tr>';
      g.rows.forEach(function (t) { html += row(t) + (S.open[t.title] ? openRow(t) : ''); });
    });
    body.innerHTML = html;
  }

  function widgetLine(p) {
    var ws = (p && p.widgets) || [];
    if (!ws.length) return W.noWidget;
    return 'Bot check widget' + (ws.length > 1 ? 's' : '') + ': ' + ws.map(function (w) {
      return (w.name || 'name not read') + (w.count == null ? '' : ' · ' + w.count + ' of ' + (w.max || 10) + ' domains');
    }).join(' · ');
  }

  function cfState(t) {
    var h = t.hostname;
    if (!h) return { cls: 'off', word: 'Not read' };
    if (h.status === 'not added') return { cls: 'no', word: 'Not added' };
    if (h.status === 'unknown') return { cls: 'off', word: 'Not read' };
    if (h.status === 'active' && h.certificate === 'active') return { cls: 'ok', word: 'Active' };
    return { cls: 'wait', word: 'Pending' };
  }
  function hostDone(t) { return !!(t.hostname && t.hostname.status && t.hostname.status !== 'not added' && t.hostname.status !== 'unknown'); }
  function botDone(t) { return !!(t.turnstile && t.turnstile.widget === 'title'); }

  function nextStep(t) {   // HC-P-LD2c-4
    var cf = cfState(t);
    if (!hostDone(t)) return 'Register.';
    if (!botDone(t)) return 'Register: moves it to the publisher’s bot check.';
    if (cf.cls === 'wait') return 'Owner: www CNAME to ' + CFG.cnameTarget + '.';
    if (!t.live) return 'Check the site on the domain, then turn on Site Domain Live.';
    if (!t.searchConsole) return 'Search Console: add the property, then fill Search Console File.';
    return 'Done.';
  }

  function row(t) {
    var cf = cfState(t), bot = botDone(t), running = S.running === t.title, busy = !!S.running;
    var again = hostDone(t) && bot;
    var btn = running
      ? '<button type="button" class="qpf-btn qtd-go run" disabled><span class="qtd-bar"></span>Registering</button>'
      : '<button type="button" class="qpf-btn qtd-go' + (again ? ' ghost' : '') + '" data-act="register" data-title="' + esc(t.title) + '"' + (busy ? ' disabled' : '') + '>' + (again ? 'Run again' : 'Register') + '</button>';
    var nx = nextStep(t);
    return '<tr class="qtd-row' + (S.open[t.title] ? ' op' : '') + '" data-title="' + esc(t.title) + '">' +
      '<td class="b" title="' + esc(t.titleName || t.title) + '">' + esc(t.titleName || t.title) + '</td>' +
      '<td class="mono" title="' + esc(t.host) + '">' + esc(t.host) + '</td>' +
      '<td><span class="qtd-st ' + cf.cls + '">' + esc(cf.word) + '</span></td>' +
      '<td><span class="qtd-st ' + (bot ? 'ok' : 'no') + '">' + (bot ? 'Publisher’s' : 'Platform') + '</span></td>' +
      '<td><span class="qtd-live' + (t.live ? ' on' : '') + '">' + (t.live ? 'On' : 'Off') + '</span></td>' +
      (t.searchConsole ? '<td class="mono" title="' + esc(t.searchConsole) + '">' + esc(t.searchConsole) + '</td>' : '<td class="m">Not set</td>') +
      '<td class="qtd-next' + (nx === 'Done.' ? ' done' : '') + '" title="' + esc(nx) + '">' + esc(nx) + '</td>' +
      '<td>' + btn + '</td>' +
      '<td class="chev" data-act="toggle" data-title="' + esc(t.title) + '"><i></i></td></tr>';
  }

  function openRow(t) {
    var r = S.results[t.title], h = t.hostname || {};
    var said = {};
    ((r && r.steps) || []).forEach(function (s) { said[s.step] = s; });
    var host = said['Custom hostname'], bot = said['Turnstile'];
    var steps = [
      { name: 'Custom hostname', ok: hostDone(t),
        note: host ? host.note : (hostDone(t) ? 'Added (' + h.status + ').' : (h.status === 'unknown' ? 'Cloudflare could not be read: ' + (h.error || '') : 'Not added yet. Register adds it.')) },
      { name: 'Certificate', ok: h.certificate === 'active',
        note: h.certificate === 'active' ? 'Active.' : (hostDone(t) ? cap(String(h.certificate || 'pending').replace(/_/g, ' ')) + '. It turns active once the domain’s www CNAME points at ' + CFG.cnameTarget + '.' : 'Comes with the custom hostname.') },
      { name: 'Bot check', ok: botDone(t),
        note: bot ? bot.note : (botDone(t) ? 'On the publisher’s own widget.' : 'On the platform widget. Register moves it to the publisher’s widget.') },
      { name: 'Memberstack', ok: null, note: 'By hand: ' + t.host + ' must be in Memberstack Live Mode domains (Memberstack has no API for this).' },
      { name: 'Go live', ok: !!t.live, note: t.live ? 'Site Domain Live is on.' : 'When the checks pass on the domain: TITLES "Site Domain Live" on in Webflow, then publish.' }
    ];
    var head = r ? ('Register · ' + hhmm(r.at) + ' · ' + (r.running ? 'running' : (r.error ? 'stopped' : 'finished'))) : 'Steps';
    return '<tr class="qtd-open"><td colspan="9"><div class="qtd-res">' +
      '<div class="qtd-resh">' + esc(head) + '</div>' +
      (r && r.error ? '<div class="qtd-step qtd-errline"><span class="qtd-ck todo"></span><b>Stopped</b><span title="' + esc(r.error) + '">' + esc(r.error) + '</span></div>' : '') +
      steps.map(function (s) {
        return '<div class="qtd-step"><span class="qtd-ck ' + (s.ok === true ? 'ok' : 'todo') + '"></span><b>' + esc(s.name) + '</b><span title="' + esc(s.note) + '">' + esc(s.note) + '</span></div>';
      }).join('') +
      '</div></td></tr>';
  }

  function onClick(e) {
    var a = e.target.closest('[data-act]');
    if (!a || !S.el.contains(a)) return;
    var act = a.getAttribute('data-act'), title = a.getAttribute('data-title');
    if (act === 'refresh') { e.preventDefault(); if (!S.loading) load(); }
    else if (act === 'register' && title && !a.disabled) register(title);
    else if (act === 'toggle' && title) { S.open[title] = !S.open[title]; paintBody(); }
  }

  // ── helpers ──────────────────────────────────────────────
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function $(id) { return S.el ? S.el.querySelector('#' + id) : null; }
  function hhmm(d) { try { return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
})();
