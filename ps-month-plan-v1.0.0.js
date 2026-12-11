/* ps-month-plan-v1.0.0.js
   ════════════════════════════════════════════════════════════════
   INBXIFY · Publisher Portal · the Month Plan tab. Month Plan S3 · Share with Publishers, rulings of 11 Dec 2026
   (claude/Month-Plan-S3-Share-Scoping-v0_2.md, mockup claude/Month-Plan-S3-Share-mockup-v0_3.html).

   v1.0.0 (11 Dec 2026), FIRST BUILD:
     · READ-ONLY, WITH NOTES (R1). The publisher sees a month only once inbxify has shared it from TA Studio's Month Plan
       (Share version n). Each version is a frozen picture: nothing inbxify is still working on shows here. Months not
       shared are not listed at all (R3).
     · ONE PAGE PER TITLE AND MONTH: the editions with their dates, the articles of each issue, every banner in slot order,
       each edition's splash (H = the publisher's own house splash, R9), sponsors, the other content counts, and "What
       inbxify owes in <month>": every send sold for the month in plain words, where it is placed and what is not placed
       yet (R4). No print items (R8).
     · SINCE THE VERSION BEFORE: the Portal marks what changed since the version this login opened before (New, Moved from
       128B, a struck-out card for a banner taken out), with the counts in the version band. ix-sales keeps which version
       each member opened; a staff visit never counts as the publisher's.
     · AGREE: "Agree to version n" under the commitments. A newer version asks again. Staff see who agreed; only a
       publisher member can agree.
     · NOTES (Google-style): hover over an item and click the red + to start note n on it, or "+ Note on all of <month>".
       The note pad on the right lists every note in number order with its conversation. A new note, reply or agreement
       emails the inbxify login that shared the version (ix-sales v1.3.56).
   READS / WRITES (all through ix-sales v1.3.56, ctx.api, the Portal's login check):
     GET /month-plan/index?publisher=  · GET /month-plan?title=&month=&name=  · POST /month-plan/notes
     POST /month-plan/notes/<id>/reply · POST /month-plan/notes/<id>/done (staff) · POST /month-plan/agree
   NEEDS: ps-shell v1.0.7 (the Month Plan tab), ix-month-share-v1.0.0.js and .css, ps-month-plan-v1.0.0.css.
   HARDCODING: HC-P-MP3-1 the tab key 'plan'; HC-P-MP3-4 the words (W); HC-P-MP3-10 which month opens first (the newest
   version not yet opened, else this month or the next shared one, else the last shared).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VERSION = '1.0.0', FILE = 'ps-month-plan-v' + VERSION + '.js';
  var KEY = 'plan';                                                          // HC-P-MP3-1
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var W = {                                                                  // HC-P-MP3-4
    title: 'Month Plan',
    month: 'Month', titleLab: 'Title',
    nothing: 'No month plan has been shared with you yet. When inbxify shares one, it shows here and you get an email.',
    noShare: 'This month has not been shared yet.',
    seen: 'seen', fresh: 'new',
    verLine: function (n) { return 'version ' + n; },
    shared: function (d, who) { return 'Shared ' + d + (who ? ' by ' + who : ''); },
    since: function (n) { return 'since version ' + n + ':'; },
    first: 'the first version you have opened',
    same: function (n) { return 'no changes since version ' + n; },
    staffSeen: function (name, n, d) { return name + ' opened version ' + n + ' ' + d; },
    staffNotSeen: 'The publisher has not opened it yet',
    articles: 'Articles', articlesN: 'by issue · the same in every edition unless it says so',
    banners: 'Banners', bannersN: 'every banner of every edition, in slot order',
    splash: 'Splash', splashN: 'each edition’s splash',
    sponsors: 'Sponsors', sponsorsN: 'only the sponsors each edition carries',
    other: 'Other content', otherN: 'counts only',
    owes: function (m) { return 'What inbxify owes in ' + m; }, owesN: 'every send sold for the month, as we have it on record',
    lead: 'Lead', banner: function (i) { return 'Banner ' + i; },
    open: 'Open slot', goneCap: function (n) { return 'Taken out since version ' + n; },
    notMade: 'Not made yet', noSplash: 'No splash set', ownAd: 'Your own ad', placed: 'Placed',
    noSponsors: 'No sponsors in this edition', notIn: function (l) { return 'No ' + l; },
    emptyArt: 'Empty article slot', only: function (l) { return 'only ' + l; },
    placedCount: function (a, b) { return a + ' of ' + b + ' banners placed'; },
    openCount: function (a, b, o) { return a + ' of ' + b + ' placed · ' + o + ' open'; },
    sends: function (d, s) { return d + (s ? ' · sends ' + s : ''); },
    colAdv: 'Advertiser', colWhat: 'Commitment', colIn: 'Placed in', notPlaced: function (n) { return n + ' not placed yet'; },
    noOwes: 'Nothing was sold for this month.',
    agreeQ: 'Is this right?', agreeT: function (n) { return 'If every commitment above is what you sold, agree to version ' + n + '. If something is wrong or missing, leave a note on its line and inbxify will fix it in the next version.'; },
    agreeB: function (n) { return 'Agree to version ' + n; },
    agreed: function (n, who, d) { return '✓ ' + who + ' agreed to version ' + n + ' on ' + d + '. Notes can still be left on any line.'; },
    staffNotAgreed: function (n) { return 'Not agreed yet. Only the publisher can agree to version ' + n + '.'; },
    newCount: function (c) { var a = []; if (c.added) a.push(c.added + ' added'); if (c.moved) a.push(c.moved + ' moved'); if (c.out) a.push(c.out + ' taken out'); if (c.changed) a.push(c.changed + ' changed'); return a; },
    loadFail: function (m) { return 'The month plan could not be read: ' + m + '. Refresh the page to try again.'; },
    agreeFail: function (m) { return 'Your agreement was not saved: ' + m; },
    noShare2: 'ix-month-share is not on this page, so notes and changes cannot show. Tell your inbxify contact.'
  };
  var ctx, el, S, pad = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function monthName(k) { var m = /^(\d{4})-(\d{2})$/.exec(k || ''); return m ? MON[+m[2] - 1] + ' ' + m[1] : k; }
  function shortMonth(k) { var m = /^(\d{4})-(\d{2})$/.exec(k || ''); return m ? MON[+m[2] - 1].slice(0, 3) + ' ’' + m[1].slice(2) : k; }
  function dayLine(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d || '')); if (!m) return ''; var dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return DAY[dt.getUTCDay()] + ' ' + MON[+m[2] - 1].slice(0, 3) + ' ' + (+m[3]); }
  function dateTime(iso) { var d = new Date(iso); if (isNaN(d)) return ''; return DAY[d.getDay()] + ' ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
  function name() { return (ctx && ctx.who && ctx.who.name) || ''; }
  function staffView() { return !!(ctx && ctx.who && ctx.who.staff); }

  // ── load ───────────────────────────────────────────────────
  function load() {
    S.loading = true; S.err = ''; draw();
    return ctx.api('/month-plan/index?publisher=' + encodeURIComponent(ctx.publisher.id), { label: 'Loading the month plans' }).then(function (r) {
      if (!r.ok) throw new Error((r.json && r.json.error) || 'no answer');
      S.titles = r.json.titles || [];
      if (!S.titles.length) { S.loading = false; draw(); return; }
      if (!S.title || !S.titles.some(function (t) { return t.id === S.title; })) S.title = S.titles[0].id;
      var t = titleOf(); if (!S.month || !t.months.some(function (m) { return m.month === S.month; })) S.month = firstMonth(t);
      return openMonth();
    }).catch(function (e) { S.loading = false; S.err = W.loadFail((e && e.message) || e); draw(); });
  }
  function titleOf() { return S.titles.filter(function (t) { return t.id === S.title; })[0] || S.titles[0]; }
  function firstMonth(t) {                                                   // HC-P-MP3-10
    var ms = t.months || [], now = new Date().toISOString().slice(0, 7);
    var unseen = ms.filter(function (m) { return m.seen < m.n; });
    if (unseen.length && !staffView()) return unseen[unseen.length - 1].month;
    var ahead = ms.filter(function (m) { return m.month >= now; })[0];
    return ahead ? ahead.month : (ms[ms.length - 1] || {}).month;
  }
  function openMonth() {
    S.loading = true; S.err = ''; S.data = null; draw();                    // never another month's picture while loading
    var want = S.title + '|' + S.month;
    return ctx.api('/month-plan?title=' + encodeURIComponent(S.title) + '&month=' + encodeURIComponent(S.month) + '&name=' + encodeURIComponent(name()),
      { label: 'Loading ' + monthName(S.month) }).then(function (r) {
      if (want !== S.title + '|' + S.month) return;
      if (!r.ok) throw new Error((r.json && r.json.error) || 'no answer');
      S.data = r.json; S.loading = false;
      var t = titleOf(), m = t.months.filter(function (x) { return x.month === S.month; })[0];
      if (m && S.data.version && !staffView()) m.seen = S.data.version.n;    // the month row says "seen" at once
      draw();
    }).catch(function (e) { if (want !== S.title + '|' + S.month) return; S.loading = false; S.err = W.loadFail((e && e.message) || e); draw(); });
  }

  // ── draw ───────────────────────────────────────────────────
  function draw() {
    if (!el) return;
    var info = ctx.info({ file: FILE, version: VERSION, title: W.title,
      blurb: 'The month plans inbxify has shared with this publisher: read-only, with numbered notes and Agree. Each version is the picture TA Studio’s Month Plan sent with Share.',
      scenarios: [], companions: 'ps-month-plan-v1.0.0.css · ix-month-share-v1.0.0.js/.css · ix-sales v1.3.56 /month-plan routes' });
    var t = S.titles.length ? titleOf() : null;
    var h = '<div class="pm"><div class="ps-titlerow"><h1>' + esc(W.title) + '</h1>' + info + '<div class="sp"></div>' +
      (S.titles.length === 1 ? '<span class="pm-tname">' + esc(t.name) + '</span>' : '') + '</div>';
    if (S.titles.length > 1) h += '<div class="pm-pick"><span class="lab">' + esc(W.titleLab) + '</span>' + S.titles.map(function (x) {
      return '<button type="button" class="pm-m pm-t' + (x.id === S.title ? ' is-on' : '') + '" data-pm-title="' + esc(x.id) + '"' + (S.loading ? ' disabled' : '') + '><b>' + esc(x.name) + '</b></button>'; }).join('') + '</div>';
    if (t && t.months.length) h += '<div class="pm-pick"><span class="lab">' + esc(W.month) + '</span>' + t.months.map(function (m) {
      var unseen = !staffView() && m.seen < m.n;
      return '<button type="button" class="pm-m' + (m.month === S.month ? ' is-on' : '') + '" data-pm-month="' + esc(m.month) + '"' + (S.loading ? ' disabled' : '') + '><b>' + esc(shortMonth(m.month)) + (unseen ? '<i class="dot"></i>' : '') + '</b>' +
        '<span>Version ' + m.n + (staffView() ? '' : ' · ' + (unseen ? W.fresh : W.seen)) + '</span></button>'; }).join('') + '</div>';
    if (S.err) h += '<div class="pm-err" role="alert">' + esc(S.err) + '</div>';
    if (S.loading) h += '<div class="pm-loading" role="status"><div class="ring"></div><div class="lt">' + esc(S.month ? monthName(S.month) : W.title) + '</div></div>';
    else if (!S.titles.length && !S.err) h += '<div class="pm-empty">' + esc(W.nothing) + '</div>';
    else if (S.data && !S.data.version) h += '<div class="pm-empty">' + esc(W.noShare) + '</div>';
    else if (S.data && S.data.version) h += '<div class="pm-wrap"><div class="pm-body" id="pm-body">' + body() + '</div><aside class="ms-pad pm-pad" id="pm-pad"></aside></div>';
    h += '</div>';
    el.innerHTML = h;
    var padEl = el.querySelector('#pm-pad');
    if (pad) { pad.destroy(); pad = null; }
    if (padEl && window.IxMonthShare) {
      pad = window.IxMonthShare.Pad({ el: padEl, host: el.querySelector('#pm-body'), monthLabel: monthName(S.month), staff: staffView(), canAdd: true, api: api(),
        onChange: function (P) { if (S.data) S.data.notes = P.notes.slice(); } });   // a note just sent survives the next redraw
      pad.set(S.data.notes || []);
    } else if (padEl) padEl.innerHTML = '<div class="pm-err">' + esc(W.noShare2) + '</div>';
  }
  function api() {
    function post(path, b, label) { b.name = name(); return ctx.api(path, { method: 'POST', body: b, label: label }).then(function (r) { if (!r.ok) throw new Error((r.json && r.json.error) || 'no answer'); return r.json.note; }); }
    return {
      add: function (target, label, body) { return post('/month-plan/notes', { title: S.title, month: S.month, target: target, label: label, body: body }, 'Sending your note'); },
      reply: function (id, body) { return post('/month-plan/notes/' + id + '/reply', { body: body }, 'Sending your reply'); },
      done: function (id, done) { return post('/month-plan/notes/' + id + '/done', { done: done }, done ? 'Closing the note' : 'Opening the note again'); }
    };
  }
  function body() {
    var D = S.data, v = D.version, snap = v.snapshot || {}, cmp = D.compare;
    var X = window.IxMonthShare ? window.IxMonthShare.diff(cmp && cmp.snapshot, snap) : { banner: {}, bannerGone: {}, splash: {}, sponsor: {}, sponsorGone: {}, article: {}, articleGone: {}, commitment: {}, counts: {} };
    var eds = snap.editions || [], cols = Math.max(1, eds.length), grid = ' style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))"';
    // the version band
    var chips = cmp ? W.newCount(X.counts).map(function (c, i) { return '<span class="pm-chg' + (/taken out/.test(c) ? ' is-out' : '') + '">' + esc(c) + '</span>'; }).join('') : '';
    var sub;
    if (staffView()) {
      var vw = (D.views || [])[0];
      sub = esc(W.shared(dateTime(v.sharedAt), v.sharedBy)) + ' · ' + esc(vw ? W.staffSeen(vw.name, vw.n, dateTime(vw.openedAt)) : W.staffNotSeen);
    } else sub = esc(W.shared(dateTime(v.sharedAt))) + ' · ' + esc(cmp ? (chips ? W.since(cmp.n) : W.same(cmp.n)) : W.first);
    var h = '<div class="pm-ver"><span class="v">' + esc(monthName(S.month)) + ' · ' + esc(W.verLine(v.n)) + '</span><span class="s">' + sub + '</span>' +
      (chips ? '<span class="c">' + chips + '</span>' : '') + '</div>';
    // edition headers
    h += '<div class="pm-grid"' + grid + '>' + eds.map(function (e) {
      var tot = (e.banners || []).length, pl = (e.banners || []).filter(function (b) { return !b.open; }).length;
      return '<div class="pm-ed' + (e.placeholder ? ' is-ph' : '') + '" data-ms-target="e:' + esc(e.key) + '" data-ms-label="' + esc(e.code) + '"><div class="code">' + esc(e.code) + '</div>' +
        '<div class="dt">' + (e.placeholder ? esc(W.notMade) : esc(W.sends(dayLine(e.date), dayLine(e.send)))) + '</div>' +
        '<div class="ft' + (pl < tot ? ' is-open' : '') + '">' + (e.placeholder ? '&nbsp;' : esc(pl < tot ? W.openCount(pl, tot, tot - pl) : W.placedCount(pl, tot))) + '</div></div>';
    }).join('') + '</div>';
    // articles, one cell per issue spanning its editions
    var issues = snap.issues || [];
    if (issues.length) {
      h += sec(W.articles, W.articlesN) + '<div class="pm-grid"' + grid + '>' + issues.map(function (i) {
        var span = Math.max(1, (i.codes || []).length), gone = X.articleGone[i.n] || [], marks = X.article[i.n] || {};
        var rows = (i.articles || []).map(function (a, k) {
          var t = 'a:' + i.n + ':' + (a.id || 'e' + (k + 1)), lab = 'Issue ' + i.n + ' · ' + (a.id ? a.name : W.emptyArt);
          return '<div class="pm-art" data-ms-target="' + esc(t) + '" data-ms-label="' + esc(lab) + '"><span class="bt">' + esc(a.blockType || 'Article') + '</span>' +
            (a.id ? '<span class="t">' + esc(a.name) + '</span>' : '<span class="t is-empty">' + esc(W.emptyArt) + '</span>') +
            '<span class="x">' + (marks[a.id] ? '<span class="ms-tag is-new">New</span>' : (a.only && a.only.length ? esc(W.only(a.only.join(', '))) : '')) + '</span><span class="pins" data-ms-slot></span></div>';
        }).join('') + gone.map(function (a) {
          return '<div class="pm-art is-gone"><span class="bt">' + esc(a.blockType || 'Article') + '</span><span class="t">' + esc(a.name) + '</span><span class="x"><span class="ms-tag is-out">Taken out</span></span><span class="pins"></span></div>';
        }).join('');
        return '<div class="pm-iss" style="grid-column:span ' + span + '"><div class="ih">Issue ' + esc(i.n) + ' · ' + esc((i.codes || []).join(' · ')) + '</div>' + rows + '</div>';
      }).join('') + '</div>';
    }
    // banners, row by row so every row lines up across editions
    var rowsN = eds.reduce(function (m, e) { var g = (X.bannerGone[e.code] || []).filter(function (b) { var s = (e.banners || [])[b.pos - 1]; return !(s && s.open); }).length; return Math.max(m, (e.banners || []).length + g); }, 0);
    if (rowsN) {
      var cells = [];
      for (var r = 0; r < rowsN; r++) eds.forEach(function (e) { cells.push(bannerCell(e, r, X, cmp)); });
      h += sec(W.banners, W.bannersN) + '<div class="pm-grid"' + grid + '>' + cells.join('') + '</div>';
    }
    // splash
    h += sec(W.splash, W.splashN) + '<div class="pm-grid"' + grid + '>' + eds.map(function (e) {
      if (e.placeholder) return '<div class="pm-none">' + esc(W.notMade) + '</div>';
      var s = e.splash, t = 's:' + e.key;
      if (!s) return '<div class="pm-none" data-ms-target="' + esc(t) + '" data-ms-label="' + esc(e.code + ' · Splash') + '">' + esc(W.noSplash) + '</div>';
      return '<div class="pm-splash" data-ms-target="' + esc(t) + '" data-ms-label="' + esc(e.code + ' · Splash · ' + (s.name || '')) + '"><div class="ph">' + (s.picture ? '<img src="' + esc(s.picture) + '" alt="' + esc(s.name || '') + '" loading="lazy">' : '') + '</div>' +
        '<div class="tx"><div class="pm-cap">' + mark(s.mark) + '<span class="who">' + esc(s.name || '') + '</span></div>' +
        '<span class="sub">' + (X.splash[e.code] ? '<span class="ms-tag is-new">New</span>' : esc(s.mark === 'house' ? W.ownAd : W.placed)) + '</span></div></div>';
    }).join('') + '</div>';
    // sponsors
    var anySp = eds.some(function (e) { return (e.sponsors || []).length || (X.sponsorGone[e.code] || []).length; });
    if (anySp) h += sec(W.sponsors, W.sponsorsN) + '<div class="pm-grid"' + grid + '>' + eds.map(function (e) {
      var l = e.sponsors || [], g = X.sponsorGone[e.code] || [];
      if (!l.length && !g.length) return '<div class="pm-none">' + esc(e.placeholder ? W.notMade : W.noSponsors) + '</div>';
      return '<div class="pm-stack">' + l.map(function (s) {
        return card({ t: 'sp:' + e.key + ':' + s.customerId, label: e.code + ' · Sponsor · ' + s.customer, pos: s.franchise || 'Sponsor', pic: s.picture, name: s.customer, mark: s.mark,
          tag: (X.sponsor[e.code] || {})[s.customerId] ? '<span class="ms-tag is-new">New</span>' : '' });
      }).join('') + g.map(function (s) { return card({ pos: s.franchise || 'Sponsor', name: s.customer, gone: true, cap: W.goneCap(cmp ? cmp.n : '') }); }).join('') + '</div>';
    }).join('') + '</div>';
    // other content
    h += sec(W.other, W.otherN) + '<div class="pm-grid"' + grid + '>' + eds.map(function (e) {
      if (e.placeholder) return '<div class="pm-none">' + esc(W.notMade) + '</div>';
      return '<div class="pm-oc">' + (e.other || []).map(function (o) {
        return o.inPlan ? '<div class="r"><span>' + esc(o.label) + '</span><b>' + esc(o.count) + '</b></div>' : '<div class="r no"><span>' + esc(W.notIn(o.label)) + '</span><b></b></div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
    // what inbxify owes, and Agree
    var cs = snap.commitments || [];
    h += sec(W.owes(monthName(S.month)), W.owesN);
    if (!cs.length) h += '<div class="pm-empty">' + esc(W.noOwes) + '</div>';
    else h += '<table class="pm-tbl"><colgroup><col style="width:44px"><col style="width:24%"><col><col style="width:26%"><col style="width:170px"></colgroup><thead><tr><th></th><th>' + esc(W.colAdv) + '</th><th>' + esc(W.colWhat) + '</th><th>' + esc(W.colIn) + '</th><th></th></tr></thead><tbody>' +
      cs.map(function (c) {
        var words = window.IxMonthShare ? window.IxMonthShare.commitmentWords(c) : (c.count + ' ' + c.shape);
        return '<tr><td>' + mark(c.mark) + '</td><td class="adv" data-ms-target="c:' + esc(c.customerId + ':' + c.shape) + '" data-ms-label="' + esc(c.customer + ' · ' + words) + '"><span class="nm">' + esc(c.customer) + '</span><span class="pins" data-ms-slot></span></td>' +
          '<td>' + esc(words) + (X.commitment[c.key] ? ' <span class="ms-tag is-new">New</span>' : '') + '</td><td class="eds">' + esc((c.placedIn || []).join(' · ')) + '</td>' +
          '<td class="red">' + (c.notPlaced ? esc(W.notPlaced(c.notPlaced)) : '') + '</td></tr>';
      }).join('') + '</tbody></table>';
    h += '<div id="pm-agree">' + agreeHtml() + '</div>';
    return h;
  }
  function agreeHtml() {
    var D = S.data, v = D.version;
    var mine = (D.agreed || []).filter(function (a) { return a.n === v.n && (staffView() || a.memberId === (ctx.who && ctx.who.memberId)); })[0];
    var anyAgreed = (D.agreed || []).filter(function (a) { return a.n === v.n; })[0];
    if (mine || (staffView() && anyAgreed)) { var a = mine || anyAgreed; return '<div class="pm-agree is-done" role="status">' + esc(W.agreed(v.n, a.name, dateTime(a.at))) + '</div>'; }
    if (staffView()) return '<div class="pm-agree is-staff">' + esc(W.staffNotAgreed(v.n)) + '</div>';
    return '<div class="pm-agree"><div class="t"><b>' + esc(W.agreeQ) + '</b> ' + esc(W.agreeT(v.n)) + (S.agreeErr ? '<div class="pm-err">' + esc(S.agreeErr) + '</div>' : '') + '</div>' +
      '<button type="button" class="ix-btn ix-btn--primary" data-pm-agree' + (S.agreeing ? ' disabled' : '') + '>' + esc(W.agreeB(v.n)) + '</button></div>';
  }
  function agreeBox() { var b = el && el.querySelector('#pm-agree'); if (b && S.data && S.data.version) b.innerHTML = agreeHtml(); }
  function sec(t, n) { return '<div class="pm-sec"><h2>' + esc(t) + '</h2><span class="n">' + esc(n) + '</span></div>'; }
  function mark(m) {
    if (m === 'paid') return '<span class="pm-mk is-paid" title="Paid">$</span>';
    if (m === 'comp') return '<span class="pm-mk is-comp" title="Complimentary">C</span>';
    if (m === 'house') return '<span class="pm-mk is-house" title="Your own ad">H</span>';
    return '<span class="pm-mk is-blank"></span>';
  }
  function card(o) {
    var cls = 'pm-card' + (o.open ? ' is-open' : '') + (o.gone ? ' is-gone' : '') + (o.chg ? ' is-chg' : '');
    var pic = o.gone ? '<div class="pm-pic"><s>' + esc(o.name) + '</s></div>' : o.open ? '<div class="pm-pic">' + esc(W.open) + '</div>'
      : o.pic ? '<div class="pm-pic has-img"><img src="' + esc(o.pic) + '" alt="' + esc(o.name) + '" loading="lazy"></div>' : '<div class="pm-pic is-text">' + esc(o.name) + '</div>';
    return '<div class="' + cls + '"' + (o.t ? ' data-ms-target="' + esc(o.t) + '" data-ms-label="' + esc(o.label) + '"' : '') + '><div class="pos"><span>' + esc(o.pos) + '</span>' + (o.tag || '') + '</div>' + pic +
      '<div class="pm-cap">' + (o.gone || o.open ? '' : mark(o.mark)) + '<span class="who">' + esc(o.cap || (o.open ? W.open : o.name)) + '</span></div></div>';
  }
  function bannerCell(e, r, X, cmp) {
    if (e.placeholder) return r === 0 ? '<div class="pm-none">' + esc(W.notMade) + '</div>' : '<div class="pm-blank"></div>';
    var list = e.banners || [], gone = (X.bannerGone[e.code] || []).slice();
    // a taken-out banner sits in its old slot when that slot is open now, else after the edition's slots
    var inSlot = {}, after = [];
    gone.forEach(function (g) { var s = list[g.pos - 1]; if (s && s.open && !inSlot[g.pos]) inSlot[g.pos] = g; else after.push(g); });
    var b = list[r], gn = cmp ? cmp.n : '';
    if (b) {
      var pos = r === 0 ? W.lead : W.banner(r + 1), t = 'b:' + e.key + ':' + (r + 1);
      if (b.open && inSlot[r + 1]) return card({ t: t, label: e.code + ' · ' + pos, pos: pos, name: inSlot[r + 1].customer, gone: true, cap: W.goneCap(gn) });
      if (b.open) return card({ t: t, label: e.code + ' · ' + pos + ' · open', pos: pos, open: true });
      var m = (X.banner[e.code] || {})[b.customerId];
      return card({ t: t, label: e.code + ' · ' + pos + ' · ' + b.customer, pos: pos, pic: b.picture, name: b.customer, mark: b.mark, chg: !!m,
        tag: m ? (m.tag === 'moved' ? '<span class="ms-tag is-mv">Moved from ' + esc(m.from) + '</span>' : '<span class="ms-tag is-new">New</span>') : '' });
    }
    var g = after[r - list.length];
    return g ? card({ pos: W.banner(g.pos), name: g.customer, gone: true, cap: W.goneCap(gn) }) : '<div class="pm-blank"></div>';
  }

  // ── agree ──────────────────────────────────────────────────
  function agree() {
    if (S.agreeing || !S.data || !S.data.version) return;
    S.agreeing = true; S.agreeErr = ''; agreeBox();
    ctx.api('/month-plan/agree', { method: 'POST', body: { title: S.title, month: S.month, n: S.data.version.n, name: name() }, label: 'Saving your agreement' }).then(function (r) {
      S.agreeing = false;
      if (!r.ok || !r.json.agreed) { S.agreeErr = W.agreeFail((r.json && r.json.error) || 'no answer'); agreeBox(); return; }
      S.data.agreed = [{ n: r.json.agreed.n, memberId: ctx.who.memberId, name: r.json.agreed.name, at: r.json.agreed.at }].concat(S.data.agreed || []);
      agreeBox();
    });
  }

  // ── mount ──────────────────────────────────────────────────
  function onClick(e) {
    var b;
    if ((b = e.target.closest('[data-pm-month]'))) { var k = b.getAttribute('data-pm-month'); if (k !== S.month && !S.loading) { S.month = k; S.agreeErr = ''; openMonth(); } return; }
    if ((b = e.target.closest('[data-pm-title]'))) { var t = b.getAttribute('data-pm-title'); if (t !== S.title && !S.loading) { S.title = t; S.month = firstMonth(titleOf()); openMonth(); } return; }
    if (e.target.closest('[data-pm-agree]')) { agree(); return; }
  }
  function mount(node, c) {
    ctx = c; el = node;
    if (pad) { pad.destroy(); pad = null; }
    S = { titles: [], title: '', month: '', data: null, loading: true, err: '', agreeing: false, agreeErr: '' };
    if (!el.__pmWired) { el.addEventListener('click', onClick); el.__pmWired = true; }
    load();
  }
  function reg() { window.PsShell.register({ key: KEY, mount: mount }); }
  if (window.PsShell) reg(); else document.addEventListener('DOMContentLoaded', reg);
  window.PsMonthPlan = { version: VERSION };
})();
