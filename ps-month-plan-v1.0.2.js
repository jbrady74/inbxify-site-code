/* ps-month-plan-v1.0.2.js
   ════════════════════════════════════════════════════════════════
   INBXIFY · Publisher Portal · the Month Plan tab. Month Plan S3 · Share with Publishers, rulings of 11 Dec 2026
   (claude/Month-Plan-S3-Share-Scoping-v0_2.md, mockup claude/Month-Plan-S3-Share-mockup-v0_3.html).

   v1.0.2 (11 Dec 2026, Jeff: "We do not need the Version to have such ceremony. We need to get to the plan fast and make it
     intuitive."): the version box is gone. The version is one quiet line at the right end of the month row ("Version 2 ·
     shared Dec 11 · since version 1: 2 added, 1 moved"), so the plan starts straight under the months. The section heading
     repeating the month name is gone too (the month row already says it). Companion: ps-month-plan-v1.0.2.css.

   v1.0.1 (11 Dec 2026, Jeff on the Portal view): "Why is Doug's portal view chopped up and returns the same busy design
     elements I jettisoned on my view? The view for a publisher needs to be void of superfluous information while still
     adhering to my design." The tab now draws with TA Studio's Month Plan design itself: its stylesheet
     (ta-month-plan-v1.0.12.css, loaded on the Portal too) and its markup. One grid: the dark issue band with the articles
     across each issue's editions, then each edition a column with its banners under it in slot order (Lead banner,
     Banner 2…), then Splash, Sponsors and Other content in the same columns, each under the same section heading.
     Left out for the publisher: plan status pills, Accepted and Sent tags, Proposed and Waiting, Mark and Accept, print
     items, the Make box. Kept: what runs where, open slots, Paid / Comp / House marks, what changed since the version
     they opened before (New, Moved from …, a struck-out card for one taken out), What inbxify owes, Agree, and the notes.
     The month row is TA Studio's (shared months only). The note pad sits in TA Studio's right column.
     Companion: ps-month-plan-v1.0.1.css (only the Portal's section-heading and month-row fit). Everything else is v1.0.0.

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
  var VERSION = '1.0.2', FILE = 'ps-month-plan-v' + VERSION + '.js';
  var KEY = 'plan';                                                          // HC-P-MP3-1
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var W = {                                                                  // HC-P-MP3-4
    title: 'Month Plan',
    month: 'Month', titleLab: 'Title',
    nothing: 'No month plan has been shared with you yet. When inbxify shares one, it shows here and you get an email.',
    noShare: 'This month has not been shared yet.',
    seen: 'seen', fresh: 'new',
    verLine: function (n) { return 'Version ' + n; },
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
    lead: 'Lead banner', banner: function (i) { return 'Banner ' + i; },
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
    agreed: function (n, who, d) { return who + ' agreed to version ' + n + ' on ' + d + '. Notes can still be left on any line.'; },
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
      blurb: 'The month plans inbxify has shared with this publisher: read-only, with numbered notes and Agree. Each version is the picture TA Studio’s Month Plan sent with Share, drawn in TA Studio’s Month Plan design.',
      scenarios: [], companions: 'ps-month-plan-v1.0.2.css · ta-month-plan-v1.0.12.css · ix-month-share-v1.0.0.js/.css · ix-sales v1.3.57 /month-plan routes' });
    var t = S.titles.length ? titleOf() : null;
    var h = '<div class="pm ix-own ta-mp"><div class="ps-titlerow"><h1>' + esc(W.title) + '</h1>' + info + '<div class="sp"></div>' +
      (t ? '<span class="pm-tname">' + esc(t.name) + '</span>' : '') + '</div>';
    if (S.titles.length > 1) h += '<div class="ta-mp-tabs">' + S.titles.map(function (x) {
      return '<button type="button" class="ta-mp-tab' + (x.id === S.title ? ' is-on' : '') + '" data-pm-title="' + esc(x.id) + '"' + (S.loading ? ' disabled' : '') + '>' + esc(x.name) + '</button>'; }).join('') + '</div>';
    if (t && t.months.length) h += '<div class="ta-mp-tabs">' + t.months.map(function (m) {
      var unseen = !staffView() && m.seen < m.n;
      return '<button type="button" class="ta-mp-tab' + (m.month === S.month ? ' is-on' : '') + '" data-pm-month="' + esc(m.month) + '" title="' + esc(monthName(m.month) + ' · version ' + m.n) + '"' + (S.loading ? ' disabled' : '') + '>' +
        esc(shortMonth(m.month)) + (unseen ? '<i class="pm-dot" title="' + esc(W.fresh) + '"></i>' : '') + '</button>'; }).join('') +
      (!S.loading && S.data && S.data.version ? verLine() : '') + '</div>';   // v1.0.2 the version, quietly, at the row's end
    if (S.err) h += '<div class="ta-mp-err" role="alert">' + esc(S.err) + '</div>';
    if (S.loading) h += '<div class="ta-mp-loading" role="status" aria-live="polite"><div class="ta-mp-ring" aria-hidden="true"></div><div class="ta-mp-lt">' + esc(S.month ? monthName(S.month) : W.title) + '</div></div>';
    else if (!S.titles.length && !S.err) h += '<div class="ta-mp-empty">' + esc(W.nothing) + '</div>';
    else if (S.data && !S.data.version) h += '<div class="ta-mp-empty">' + esc(W.noShare) + '</div>';
    else if (S.data && S.data.version) h += '<div class="ta-mp-wrap"><div class="ta-mp-main" id="pm-body">' + body() + '</div><div class="ta-mp-rail" id="pm-rail"><aside class="ms-pad" id="pm-pad"></aside></div></div>';
    h += '</div>';
    el.innerHTML = h;
    var padEl = el.querySelector('#pm-pad');
    if (pad) { pad.destroy(); pad = null; }
    if (padEl && window.IxMonthShare) {
      pad = window.IxMonthShare.Pad({ el: padEl, host: el.querySelector('#pm-body'), monthLabel: monthName(S.month), staff: staffView(), canAdd: true, api: api(),
        onChange: function (P) { if (S.data) S.data.notes = P.notes.slice(); railSticky(); } });   // a note just sent survives the next redraw
      pad.set(S.data.notes || []);
    } else if (padEl) padEl.innerHTML = '<div class="ta-mp-err">' + esc(W.noShare2) + '</div>';
    railSticky();
  }
  function railSticky() { var r = el && el.querySelector('#pm-rail'); if (r) r.classList.toggle('is-sticky', r.offsetHeight + 32 < window.innerHeight); }
  function api() {
    function post(path, b, label) { b.name = name(); return ctx.api(path, { method: 'POST', body: b, label: label }).then(function (r) { if (!r.ok) throw new Error((r.json && r.json.error) || 'no answer'); return r.json.note; }); }
    return {
      add: function (target, label, body) { return post('/month-plan/notes', { title: S.title, month: S.month, target: target, label: label, body: body }, 'Sending your note'); },
      reply: function (id, body) { return post('/month-plan/notes/' + id + '/reply', { body: body }, 'Sending your reply'); },
      done: function (id, done) { return post('/month-plan/notes/' + id + '/done', { done: done }, done ? 'Closing the note' : 'Opening the note again'); }
    };
  }
  // the version band (TA Studio's Share band look): which version this is and what changed since the one opened before
  function verLine() {                                                    // v1.0.2 one quiet line, no box
    var D = S.data, v = D.version, cmp = D.compare, X = diffOf(), parts = [W.verLine(v.n), 'shared ' + dateTime(v.sharedAt)];
    if (staffView()) { var vw = (D.views || [])[0]; parts.push(vw ? W.staffSeen(vw.name, vw.n, dateTime(vw.openedAt)) : W.staffNotSeen); }
    else if (cmp) { var c = W.newCount(X.counts); parts.push(c.length ? W.since(cmp.n) + ' ' + c.join(', ') : W.same(cmp.n)); }
    return '<span class="pm-ver">' + esc(parts.join(' · ')) + '</span>';
  }
  function diffOf() {
    var D = S.data;
    return window.IxMonthShare ? window.IxMonthShare.diff(D.compare && D.compare.snapshot, D.version.snapshot || {})
      : { banner: {}, bannerGone: {}, splash: {}, sponsor: {}, sponsorGone: {}, article: {}, articleGone: {}, commitment: {}, counts: {} };
  }
  function msA(t, label) { return ' data-ms-target="' + esc(t) + '" data-ms-label="' + esc(label) + '"'; }
  function pic(src, alt) { return '<div class="ta-mp-pic">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy">' : '<span>' + esc(alt || '') + '</span>') + '</div>'; }
  function body() {
    var D = S.data, snap = D.version.snapshot || {}, cmp = D.compare, X = diffOf(), gn = cmp ? cmp.n : '';
    var eds = snap.editions || [], cols = 'grid-template-columns:repeat(' + Math.max(1, eds.length) + ',var(--ta-mp-col))';
    // the articles: one dark band per issue, across its editions
    var band = (snap.issues || []).map(function (i) {
      var marks = X.article[i.n] || {};
      var lines = (i.articles || []).map(function (a, k) {
        var t = 'a:' + i.n + ':' + (a.id || 'e' + (k + 1));
        return '<div class="ta-mp-art"' + msA(t, 'Issue ' + i.n + ' · ' + (a.id ? a.name : W.emptyArt)) + '><span class="bt">' + esc(a.blockType || 'Article') + '</span>' +
          (a.id ? '<span class="t">' + esc(a.name) + '</span>' : '<span class="t is-empty">' + esc(W.emptyArt) + '</span>') +
          (marks[a.id] ? '<span class="ms-tag is-new">New</span>' : a.only && a.only.length ? '<span class="only">' + esc(W.only(a.only.join(', '))) + '</span>' : '') +
          '<span class="pins" data-ms-slot></span></div>';
      }).join('') + (X.articleGone[i.n] || []).map(function (a) {
        return '<div class="ta-mp-art is-gone"><span class="bt">' + esc(a.blockType || 'Article') + '</span><span class="t">' + esc(a.name) + '</span><span class="ms-tag is-out">Taken out</span></div>';
      }).join('');
      return '<div class="ta-mp-issue" style="grid-column:span ' + Math.max(1, (i.codes || []).length) + '"><div class="ta-mp-ih">Issue ' + esc(i.n) + '<span>' + esc((i.codes || []).join(' · ')) + '</span></div>' + lines + '</div>';
    }).join('');
    // the editions, each a column with its banners in slot order
    var rows = eds.reduce(function (m, e) { var extra = (X.bannerGone[e.code] || []).filter(function (g) { var s = (e.banners || [])[g.pos - 1]; return !(s && s.open); }).length; return Math.max(m, (e.banners || []).length + extra); }, 0);
    var colsHtml = eds.map(function (e) {
      if (e.placeholder) return '<div class="ta-mp-col is-ph"><div class="ta-mp-ed"><div class="r1"><span class="code">' + esc(e.code) + '</span></div><div class="dt">' + esc(W.notMade) + '</div><div class="fill"><i></i></div><div class="ft">&nbsp;</div></div><div class="ta-mp-cells"></div></div>';
      var list = e.banners || [], placed = list.filter(function (b) { return !b.open; }).length;
      var head = '<div class="ta-mp-ed"' + msA('e:' + e.key, e.code) + '><div class="r1"><span class="code">' + esc(e.code) + '</span></div>' +
        '<div class="dt">' + esc(W.sends(dayLine(e.date), dayLine(e.send))) + '</div>' +
        '<div class="fill">' + list.map(function (b) { return '<i class="' + (b.open ? '' : 'f') + '"></i>'; }).join('') + '</div>' +
        '<div class="ft">' + esc(W.placedCount(placed, list.length)) + '</div></div>';
      var gone = X.bannerGone[e.code] || [], inSlot = {}, after = [];
      gone.forEach(function (g) { var s = list[g.pos - 1]; if (s && s.open && !inSlot[g.pos]) inSlot[g.pos] = g; else after.push(g); });
      var cells = '';
      for (var r = 0; r < rows; r++) {
        var b = list[r], pos = r === 0 ? W.lead : W.banner(r + 1), t = 'b:' + e.key + ':' + (r + 1);
        if (b && b.open && inSlot[r + 1]) cells += '<div class="ta-mp-pos">' + esc(pos) + '</div>' + goneSlot(inSlot[r + 1].customer, gn, t, e.code + ' · ' + pos);
        else if (b && b.open) cells += '<div class="ta-mp-pos">' + esc(pos) + '</div><div class="ta-mp-slot is-open"' + msA(t, e.code + ' · ' + pos + ' · open') + '><div class="ta-mp-pic is-open">' + esc(W.open) + '</div><div class="cap"></div></div>';
        else if (b) {
          var m = (X.banner[e.code] || {})[b.customerId];
          cells += '<div class="ta-mp-pos">' + esc(pos) + '</div><div class="ta-mp-slot is-full' + (m ? ' is-chg' : '') + '"' + msA(t, e.code + ' · ' + pos + ' · ' + b.customer) + '>' + pic(b.picture, b.customer) +
            '<div class="cap">' + mark(b.mark) + '<span class="who">' + esc(b.customer) + '</span>' + (m ? (m.tag === 'moved' ? '<span class="ms-tag is-mv">Moved from ' + esc(m.from) + '</span>' : '<span class="ms-tag is-new">New</span>') : '') + '</div></div>';
        } else {
          var g = after[r - list.length];
          cells += g ? '<div class="ta-mp-pos">' + esc(W.banner(g.pos)) + '</div>' + goneSlot(g.customer, gn) : '<div class="ta-mp-pos">&nbsp;</div><div class="ta-mp-none"></div>';
        }
      }
      return '<div class="ta-mp-col">' + head + '<div class="ta-mp-cells">' + cells + '</div></div>';
    }).join('');
    var h = '<div class="ta-mp-scroll pm-first"><div class="ta-mp-grid" style="' + cols + '">' + band + colsHtml + '</div></div>';
    // splash, sponsors, other content: TA Studio's sections, same columns
    h += section(W.splash, eds, cols, function (e) {
      var s = e.splash, t = 's:' + e.key;
      if (!s) return '<div class="ta-mp-snone"' + msA(t, e.code + ' · Splash') + '>' + esc(W.noSplash) + '</div>';
      return '<div class="ta-mp-splash"' + msA(t, e.code + ' · Splash · ' + (s.name || '')) + '><div class="ph">' + (s.picture ? '<img src="' + esc(s.picture) + '" alt="' + esc(s.name || '') + '" loading="lazy">' : '') + '</div>' +
        '<div class="tx"><div class="cap">' + mark(s.mark) + '<span class="who">' + esc(s.name || '') + '</span></div>' +
        '<div class="sub">' + (X.splash[e.code] ? '<span class="ms-tag is-new">New</span>' : s.mark === 'house' ? esc(W.ownAd) : '') + '</div></div></div>';
    });
    if (eds.some(function (e) { return (e.sponsors || []).length || (X.sponsorGone[e.code] || []).length; })) h += section(W.sponsors, eds, cols, function (e) {
      var l = e.sponsors || [], g = X.sponsorGone[e.code] || [];
      if (!l.length && !g.length) return '<div class="ta-mp-snone">' + esc(W.noSponsors) + '</div>';
      return l.map(function (s) {
        var nw = (X.sponsor[e.code] || {})[s.customerId];
        return '<div class="ta-mp-slot is-full' + (nw ? ' is-chg' : '') + '"' + msA('sp:' + e.key + ':' + s.customerId, e.code + ' · Sponsor · ' + s.customer) + '>' + pic(s.picture, s.customer) +
          '<div class="cap">' + mark(s.mark) + '<span class="who">' + esc(s.customer) + (s.franchise ? ' · ' + esc(s.franchise) : '') + '</span>' + (nw ? '<span class="ms-tag is-new">New</span>' : '') + '</div></div>';
      }).join('') + g.map(function (s) { return goneSlot(s.customer + (s.franchise ? ' · ' + s.franchise : ''), gn); }).join('');
    });
    h += section(W.other, eds, cols, function (e) {
      return (e.other || []).map(function (o) {
        var box = !o.inPlan ? '<div class="ta-mp-ocbox is-no">' + esc(W.notIn(o.label)) + '</div>' : '<div class="ta-mp-ocbox is-y"><b>' + esc(o.count) + '</b></div>';
        return '<div class="ta-mp-oc"><div class="ta-mp-pos">' + esc(o.label) + '</div>' + box + '</div>';
      }).join('');
    });
    // what inbxify owes
    var cs = snap.commitments || [];
    h += '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(W.owes(monthName(S.month))) + '</h2><span class="n">' + esc(W.owesN) + '</span></div>';
    if (!cs.length) h += '<div class="ta-mp-empty">' + esc(W.noOwes) + '</div>';
    else h += '<div class="ta-mp-tbl"><table><colgroup><col style="width:30%"><col style="width:30%"><col style="width:24%"><col></colgroup><thead><tr><th>' + esc(W.colAdv) + '</th><th>' + esc(W.colWhat) + '</th><th>' + esc(W.colIn) + '</th><th></th></tr></thead><tbody>' +
      cs.map(function (c) {
        var words = window.IxMonthShare ? window.IxMonthShare.commitmentWords(c) : (c.count + ' ' + c.shape);
        return '<tr><td' + msA('c:' + c.customerId + ':' + c.shape, c.customer + ' · ' + words) + '><span class="who">' + mark(c.mark) + esc(c.customer) + '</span><span class="pins" data-ms-slot></span></td>' +
          '<td>' + esc(words) + (X.commitment[c.key] ? ' <span class="ms-tag is-new">New</span>' : '') + '</td><td>' + esc((c.placedIn || []).join(' · ')) + '</td>' +
          '<td>' + (c.notPlaced ? '<span class="bad">' + esc(W.notPlaced(c.notPlaced)) + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    h += '<div id="pm-agree">' + agreeHtml() + '</div>';
    return h;
  }
  function section(title, eds, cols, cellFn) {
    return '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(title) + '</h2></div><div class="ta-mp-scroll"><div class="ta-mp-grid ta-mp-sgrid" style="' + cols + '">' +
      eds.map(function (e) { return '<div class="ta-mp-scell' + (e.placeholder ? ' is-ph' : '') + '"><div class="ta-mp-scode">' + esc(e.code) + '</div>' + (e.placeholder ? '<div class="ta-mp-snone">' + esc(W.notMade) + '</div>' : cellFn(e)) + '</div>'; }).join('') + '</div></div>';
  }
  function goneSlot(name, n, t, label) {
    return '<div class="ta-mp-slot is-open pm-gone"' + (t ? msA(t, label) : '') + '><div class="ta-mp-pic is-open"><s>' + esc(name) + '</s></div><div class="cap"><span class="who">' + esc(W.goneCap(n)) + '</span></div></div>';
  }
  function mark(m) {
    if (m === 'paid') return '<span class="ta-mp-m is-paid" title="Paid">$</span>';
    if (m === 'comp') return '<span class="ta-mp-m is-comp" title="Complimentary">C</span>';
    if (m === 'house') return '<span class="ta-mp-m is-house" title="Your own ad">H</span>';
    return '';
  }
  function agreeHtml() {
    var D = S.data, v = D.version;
    var mine = (D.agreed || []).filter(function (a) { return a.n === v.n && (staffView() || a.memberId === (ctx.who && ctx.who.memberId)); })[0];
    var anyAgreed = (D.agreed || []).filter(function (a) { return a.n === v.n; })[0];
    if (mine || (staffView() && anyAgreed)) { var a = mine || anyAgreed; return '<div class="ta-mp-share pm-agree is-done" role="status"><div class="r1"><span class="k">Agreed</span><span class="v">' + esc(W.agreed(v.n, a.name, dateTime(a.at))) + '</span></div></div>'; }
    if (staffView()) return '<div class="ta-mp-share pm-agree"><div class="r1"><span class="k">Agree</span><span class="v">' + esc(W.staffNotAgreed(v.n)) + '</span></div></div>';
    return '<div class="ta-mp-share pm-agree"><div class="r1"><span class="k">' + esc(W.agreeQ) + '</span><span class="v">' + esc(W.agreeT(v.n)) + '</span>' +
      '<button type="button" class="ix-btn ix-btn--primary ta-mp-shareb" data-pm-agree' + (S.agreeing ? ' disabled' : '') + '>' + esc(W.agreeB(v.n)) + '</button></div>' +
      (S.agreeErr ? '<div class="r0 is-err">' + esc(S.agreeErr) + '</div>' : '') + '</div>';
  }
  function agreeBox() { var b = el && el.querySelector('#pm-agree'); if (b && S.data && S.data.version) b.innerHTML = agreeHtml(); }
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
