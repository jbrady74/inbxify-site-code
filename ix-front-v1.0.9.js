/* ix-front-v1.0.9.js
   v1.0.9 (30 Dec 2026, Print Front Page S1) A FRONT PAGE FROM PRINT, for a title with no newsletter (/site front.print,
     ix-issue-data v1.0.269). The stories beside the lead come in the Worker's order, which turns weekly. The issue card
     carries the cover and "See it in print", and shows only when readers may open that issue. No subscribe box: there is
     no newsletter to get. A title with a newsletter is unchanged. Pairs with ix-front-v1.0.9.css.
     HARDCODING (provisional): HC-P-PFP1-11 the print words.
   ix-front-v1.0.8.js
   v1.0.8 (30 Dec 2026, Print Front Page S1) ONE SEARCH BOX ON THE FRONT PAGE. Jeff, 30 Dec: the Directory search near the
     foot of the page is a plain link, "Find a local business"; the search bar at the top (ix-search) finds businesses.
     Pairs with ix-front-v1.0.8.css (unchanged).
   ix-front-v1.0.7.js
   v1.0.7 (29 Dec 2026, Print Front Page S1) A PLAIN LEAD, AND NO "GENERAL". Jeff, 29 Dec: the lead carries no eyebrow
     line at all (no section, no franchise name, no gold dot); its headline is larger (ix-front-v1.0.8.css). Every other
     story keeps its section name, but only a section that has its own page is named: "General" has none, so the word
     never shows on the front page (the rule the Archives already follow). Pairs with ix-front-v1.0.8.css.
   ix-front-v1.0.6.js
   v1.0.6 (16 Dec 2026, Title Front Page S2) "LOCAL PARTNERS" ROWS IN THE PAGE. Jeff, 16 Dec: the rail takes too much of
     the page; option B chosen from the mockups. This file places four empty rows for ix-site-ads v1.0.21 to fill with
     sidebars and hands them over as anchors.strips: after the lead block (afterLead), after the stories under the
     subscribe box (afterStories), before Recent issues (beforeRecent) and before Sections (beforeSections). A row left
     empty stays hidden. Which rows get ads, and how many, is ix-site-ads' rule. Pairs with ix-front-v1.0.7.css.
   ix-front-v1.0.5.js
   v1.0.5 (16 Dec 2026, Title Front Page S2) EVERY STORY SHOWS ITS SUMMARY, WHOLE. Jeff, 16 Dec: "I want the full
     summaries", then Option B "in all cases", "across every article, even the ones in the lower regions". The lead shows
     its Article Teaser Summary (dek, the Web teaser); every other story on the page (beside the lead, under subscribe,
     the cards, the recent issues, the section boxes, From the Archives) shows its Short Article Summary (short, the
     Email teaser), or its Web teaser where it has none. Nothing is cut: ix-issue-data v1.0.259 sends both whole and
     ix-front-v1.0.6.css drops every line limit. Themed Spotlight rows now show a summary too. Needs ix-issue-data
     v1.0.259 (an older Worker sends dek cut at 30 words and no short). Pairs with ix-front-v1.0.6.css.
   ix-front-v1.0.4.js
   v1.0.4 (15 Dec 2026, Title Front Page S2) NO SPONSOR LINES ON THE FRONT PAGE. Jeff, 15 Dec: "We don't need sponsor
     on these things... I just want the franchise name and the title in full, and nothing else." Asked whether that
     overrides the rule that every sponsored story carries "Sponsored by": "It does, but it doesn't have to be on the
     title page." So on the front page only, a story shows its section (franchise) name and its whole headline; no
     "Sponsored by" on the lead, the rows, the cards or the section boxes. The article pages, the issue and the
     franchise pages keep their sponsor lines (their scripts are untouched). Pairs with ix-front-v1.0.5.css.
   ix-front-v1.0.3.js
   v1.0.3 (15 Dec 2026, Title Front Page S2 · after the preview) THREE BESIDE THE LEAD; THE REST UNDER SUBSCRIBE.
     Jeff, 15 Dec: "limit the right side to 3 articles, as 5 is looking small on desktop", and put the rest under the
     subscribe box, filling the full width. So: 3 stories beside the lead (CAP.beside 5 → 3); the issue card; the
     subscribe box; then every other story of the issue, two across, an odd last story running the full width
     (ix-front-v1.0.3.css). The phone's single list is unchanged (the stories still run in the mixed order, the
     subscribe box after row 3). Pairs with ix-front-v1.0.3.css.
   ix-front-v1.0.2.js
   v1.0.2 (15 Dec 2026, Title Front Page S2) v1.0.1 renumbered: v1.0.1 was changed after it was pushed, so it ships under
     a new number. Content as v1.0.1 below. Pairs with ix-front-v1.0.2.css.
   ix-front-v1.0.1.js
   v1.0.1 (15 Dec 2026, Title Front Page S2 · after the live look) THE ISSUE CARD, AND THE PAGE LETS THE STORIES SPEAK.
     Jeff, 15 Dec, with Airmail's front page as the model:
       1 · The issue strip at the top is gone. In its place, under the first section (the lead block on desktop; the lead
           story on a phone), one issue card: an airmail candy stripe along its top and bottom in the title's Accent 2
           and Main, "№<no>" in large italic, "This week's issue · <date>", the issue's Greeting title as the headline
           (else the week), its Short Greeting, "Plus" with up to 3 section names from the issue, and "Read the issue"
           (Accent 2). On a phone the card runs the full width of the screen.
       2 · No "Also in this issue" / "More in this issue" labels: the stories simply run (the front page does not need to
           say they are this issue's).
       3 · Bigger type and photos (ix-front-v1.0.2.css).
     Needs ix-issue-data v1.0.254 (current.greeting, current.day); with an older Worker the card heads itself with the
     week and has no greeting line. Pairs with ix-front-v1.0.2.css.
   ix-front-v1.0.0.js
   v1.0.0 (15 Dec 2026, Title Front Page S2 · Build) THE TITLE'S FRONT PAGE (Layout A, "Newspaper front").
     The title's home address (e.g. wyckoffliving.com → /titles/<slug>) no longer forwards to the current issue
     (ruled 15 Dec, Title Front Page S1, rule 1: every title, no switch). This file draws the page from
     /site?title=<slug>&front=1 (ix-issue-data v1.0.252, site.front), inside the shell's paper (ix-shell v1.0.40,
     kind "home"), top to bottom as ruled in Title-Front-Page-S1-Closure-v1_0 §3:
       1 · Issue strip: the No. ring, "This week's issue", the week's date on one line, "Read this week's issue →"
           (the title's Accent 2).
       2 · Lead block: the lead (the current issue's first story) big with its photo; beside it "Also in this
           issue", up to 5 rows in the mixed order (the issue's last story, then its 2nd, then 2nd from last, then
           3rd, and so on). Two or fewer stories beside the lead show as photo cards instead of rows.
       3 · More in this issue: the rest of the issue's stories, two across (only when there are more than 5).
       4 · Subscribe box, only for visitors who did not arrive from the email (utm_medium=email); × hides it for
           the visit.
       5 · Coming up (only with upcoming events): up to 6 fixed-width cards, 3 to a row, then the count and
           "All events".
       6 · On the Market (only with listings): up to 3 cards, then the count.
       7 · Recent issues: the 3 issues before this one as newspaper columns (one photo on top, then headlines).
       8 · Sections: one box per franchise page with stories, its latest 3, its sponsor line, "See all".
       9 · Find a local business (the Directory search, ?q= to ix-directory v1.1.8) and From the Archives (only
           when the issue has a pick).
     Story rows: one photo width on every row, so every headline starts on the same line; the eyebrow line is
     always drawn (empty for a story with no section) so headlines line up. Feature Article and general rows are
     taller with a one-line summary; Themed Spotlight rows are compact with the Accent dot. Every story, the lead
     included, carries "<site.labels.sponsored> <name>" when its franchise is sponsored (the live sale) or it is
     paid. A section with nothing in it never shows.
     Under 1080px (the width where the rail goes, ix-site-ads WIDE) the page is one list in the same order: story,
     event, listing and recent-issue rows. The subscribe box comes after row 3, and ix-site-ads puts a banner after
     every homeListEvery-th row (anchors.list). Desktop: the rail carries every sidebar (ix-site-ads v1.0.19).
     Every colour and font is the title's (ix-title-design variables through the shell). Nothing is typed per title.
   Pairs with ix-front-v1.0.0.css, ix-shell-v1_0_40.js, ix-site-ads-v1_0_19.js, ix-issue-data v1.0.252.
   HARDCODING (provisional, Title Front Page S2):
     HC-P-TFP2-5  the words on the page (W), platform words.
     HC-P-TFP2-6  page caps (CAP): 5 rows beside the lead; 2 or fewer become cards; subscribe after row 3.
     HC-P-TFP2-7  sessionStorage keys ixfp-sub-hide:<title>, ixfp-email:<title> (the visit's memory, sent nowhere).
*/
(function () {
  'use strict';
  var VERSION = '1.0.9';
  var CAP = { beside: 3, cardsAtMost: 2, subAfter: 3 };                       // HC-P-TFP2-6
  var W = {                                                                    // HC-P-TFP2-5
    no: 'No.', thisWeek: 'This week’s issue', read: 'Read the issue', issueNo: '№', issueWord: 'Issue', plus: 'Plus',   // v1.0.1
    also: 'Also in this issue', more: 'More in this issue',
    alsoBar: function (n) { return 'Also in this issue · ' + n; },
    comingUp: 'Coming up', allEvents: 'All events →',
    upcoming: function (n, k) { return n + ' upcoming' + (n > k ? ' · showing ' + k : ''); },
    market: 'On the Market',
    listings: function (n, k) { return n + (n === 1 ? ' listing' : ' listings') + (n > k ? ' · showing ' + k : ''); },
    listedBy: 'Listed by ', bd: ' bd', ba: ' ba', sqft: ' sq ft',
    recent: 'Recent issues', readIssue: 'Read issue →',
    sections: 'Sections', seeAll: function (n) { return 'See all ' + n + ' →'; },
    find: 'Find a local business →',
    browse: 'Browse the Directory →', archives: 'From the Archives',
    subH: function (name) { return 'Get ' + name + ' in your inbox every week'; },
    subP: 'Free. Local stories, people and events.', subGo: 'Subscribe', hide: 'Hide for this visit',
    sponsoredFallback: 'Sponsored by',
    none: 'This week’s issue is not online yet.',
    printNow: 'In print now', printGo: 'See it in print', printNone: 'The first stories are on their way.'   // v1.0.9, HC-P-PFP1-11
  };
  var doc = document;
  function warn(m) { try { console.warn('[ix-front] ' + m); } catch (e) {} }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safe(u) { u = String(u || '').trim(); return /^(https?:)?\/\//i.test(u) || /^\/[^\/]/.test(u) ? u : ''; }
  function link(href, cls) { var h = safe(href), a = el(h ? 'a' : 'div', cls); if (h) a.href = h; return a; }
  function pic(src, cls, alt) {
    var box = el('div', 'ixfp-pic ' + (cls || ''));
    var s = safe(src);
    if (s) { var i = el('img'); i.src = s; i.alt = alt || ''; i.loading = 'lazy'; i.decoding = 'async'; box.appendChild(i); }
    else box.classList.add('ixfp-pic--none');
    return box;
  }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* the mixed order (ruled 15 Dec): the issue's last story, then its 2nd, then 2nd from last, then 3rd, … */
  function summary(s) { return (s && (s.short || s.dek)) || ''; }     // v1.0.5: the Email teaser, else the Web teaser, whole

  function mixed(list) {
    var out = [], lo = 0, hi = list.length - 1, fromEnd = true;
    while (lo <= hi) { out.push(fromEnd ? list[hi--] : list[lo++]); fromEnd = !fromEnd; }
    return out;
  }

  IXShellReady(function () {
    window.IXShell.page('home', function (paper, site) {
      var f = site && site.front;
      if (!f) return Promise.reject(new Error('/site answered without front (needs ix-issue-data v1.0.252 and ?front=1).'));
      var slug = (site.title && site.title.slug) || '';
      var rows = [];                                     // the phone's rows, in reading order (ads and subscribe count these)
      var strips = {};                                   // v1.0.6: the "Local partners" rows ix-site-ads fills (desktop only)
      function strip(name) { var s = el('section', 'ixfp-adstrip'); s.hidden = true; s.setAttribute('data-ixfp-strip', name); strips[name] = s; return s; }

      /* the eyebrow line: section (dot for a Themed Spotlight), then the sponsor */
      function named(s) { return s.section && safe(s.sectionUrl) ? s.section : ''; }   // v1.0.7: a section with no page (General) is not named
      function eyebrow(s, cls) {
        var p = el('p', 'ixfp-eb' + (cls ? ' ' + cls : ''));
        if (named(s)) { var n = el('span', 'ixfp-eb-n' + (s.format === 'TS' ? ' ixfp-dot' : ''), s.section); p.appendChild(n); }
        // v1.0.4: no sponsor on the front page (Jeff, 15 Dec); the section name alone
        return p;
      }
      function storyRow(s, extra) {
        var compact = s.format === 'TS';
        var a = link(s.url, 'ixfp-row' + (compact ? ' ixfp-row--ts' : '') + (extra ? ' ' + extra : ''));
        a.appendChild(pic(s.image, 'ixfp-row-pic', ''));
        var t = el('div', 'ixfp-row-t');
        t.appendChild(eyebrow(s));
        t.appendChild(el('span', 'ixfp-h ixfp-row-h', s.name));
        if (summary(s)) t.appendChild(el('span', 'ixfp-dek ixfp-row-d', summary(s)));   // v1.0.5: every row, Themed Spotlights too
        a.appendChild(t);
        return a;
      }
      function storyCard(s) {
        var a = link(s.url, 'ixfp-card');
        a.appendChild(pic(s.image, 'ixfp-card-pic', ''));
        a.appendChild(eyebrow(s));
        a.appendChild(el('span', 'ixfp-h ixfp-card-h', s.name));
        if (summary(s)) a.appendChild(el('span', 'ixfp-dek', summary(s)));
        return a;
      }
      function head(title, countText, moreHref, moreText) {
        var h = el('div', 'ixfp-head');
        h.appendChild(el('h2', 'ixfp-h2', title));
        h.appendChild(el('span', 'ixfp-count', countText || ''));
        if (safe(moreHref) && moreText) { var m = el('a', 'ixfp-more', moreText); m.href = safe(moreHref); h.appendChild(m); }
        return h;
      }

      var root = el('div', 'ixfp');
      var cur = f.current;
      var more = null;                                                          // v1.0.3: the stories after the first 3, shown under subscribe

      /* 1 · the issue card (v1.0.1): built here, placed under the first section below */
      function issueCard(extra) {
        if (cur.print) {                                                        // v1.0.9: the print issue: its cover, only when readers may open it
          if (!safe(cur.url)) return doc.createDocumentFragment();
          var pc = el('section', 'ixfp-iss ixfp-iss--print' + (extra ? ' ' + extra : ''));
          var cv = el('a', 'ixfp-iss-cv'); cv.href = safe(cur.url); cv.setAttribute('aria-hidden', 'true'); cv.tabIndex = -1;
          var ci = el('img'); ci.src = safe(cur.cover); ci.alt = ''; ci.loading = 'lazy'; cv.appendChild(ci); pc.appendChild(cv);
          var pt = el('div', 'ixfp-iss-t'); pt.appendChild(el('p', 'ixfp-iss-eb', W.printNow)); pt.appendChild(el('p', 'ixfp-iss-h', cur.date || '')); pc.appendChild(pt);
          var pg = el('a', 'ixfp-iss-go', W.printGo); pg.href = safe(cur.url); pc.appendChild(pg);
          return pc;
        }
        var c = el('section', 'ixfp-iss' + (extra ? ' ' + extra : ''));
        var no = el('div', 'ixfp-iss-no');
        no.appendChild(el('span', 'ixfp-iss-w', W.issueWord));
        no.appendChild(el('span', 'ixfp-iss-n', W.issueNo + (cur.no || '')));
        c.appendChild(no);
        var t = el('div', 'ixfp-iss-t');
        t.appendChild(el('p', 'ixfp-iss-eb', W.thisWeek + ((cur.day || cur.date) ? ' · ' + (cur.day || cur.date) : '')));
        var g = cur.greeting || {};
        t.appendChild(el('p', 'ixfp-iss-h', g.title || cur.date || ''));
        if (g.short) t.appendChild(el('p', 'ixfp-iss-g', g.short));
        var secs = [];
        (cur.stories || []).slice(1).forEach(function (s) { if (named(s) && secs.indexOf(s.section) < 0 && secs.length < 3) secs.push(s.section); });
        if (secs.length) {
          var pl = el('p', 'ixfp-iss-plus');
          pl.appendChild(el('span', 'ixfp-iss-pw', W.plus));
          secs.forEach(function (n) { pl.appendChild(el('span', 'ixfp-iss-ps', n)); });
          t.appendChild(pl);
        }
        c.appendChild(t);
        if (safe(cur.url)) { var go = el('a', 'ixfp-iss-go', W.read); go.href = safe(cur.url); c.appendChild(go); }
        return c;
      }
      if (!cur) root.appendChild(el('p', 'ixfp-none', f.print ? W.printNone : W.none));

      /* 2 · the lead block, 3 · more in this issue */
      var stories = (cur && cur.stories) || [];
      if (stories.length) {
        var lead = stories[0], others = cur.print ? stories.slice(1) : mixed(stories.slice(1));
        var lb = el('section', 'ixfp-lb' + (others.length ? '' : ' ixfp-lb--solo'));
        var la = link(lead.url, 'ixfp-lead');
        la.appendChild(pic(lead.image, 'ixfp-lead-pic', ''));
        la.appendChild(el('h2', 'ixfp-h ixfp-lead-h', lead.name));
        var ld = lead.dek || lead.short;                                     // v1.0.5: the lead shows the Web teaser, whole
        if (ld) la.appendChild(el('p', 'ixfp-dek ixfp-lead-d', ld));
        lb.appendChild(la);
        if (others.length) {
          var also = el('div', 'ixfp-also' + (others.length <= CAP.cardsAtMost ? ' ixfp-also--cards' : ''));
          var beside = others.slice(0, CAP.beside);
          beside.forEach(function (s) {
            var n = others.length <= CAP.cardsAtMost ? storyCard(s) : storyRow(s);
            also.appendChild(n); rows.push(n);
          });
          lb.appendChild(also);
        }
        if (cur) lb.insertBefore(issueCard('ixfp-narrow'), la.nextSibling);   // v1.0.1: phone, under the lead story
        root.appendChild(lb);
        root.appendChild(strip('afterLead'));                                   // v1.0.6
        if (cur) root.appendChild(issueCard('ixfp-wide'));                    // v1.0.1: desktop, under the lead block
        var rest = others.slice(CAP.beside);
        if (rest.length) {
          more = el('section', 'ixfp-mis');
          var mg = el('div', 'ixfp-mis-g');
          rest.forEach(function (s) { var n = storyRow(s, 'ixfp-row--tall'); mg.appendChild(n); rows.push(n); });
          more.appendChild(mg);                                                // v1.0.3: placed after the subscribe box, below
        }
      }

      if (cur && !stories.length) root.appendChild(issueCard(''));             // v1.0.1: no stories: the card alone

      /* 4 · subscribe (not for readers who came from the email) */
      var subWide = null, subPhone = null;
      (function () {
        var hideKey = 'ixfp-sub-hide:' + slug, mailKey = 'ixfp-email:' + slug;
        var fromMail = false;
        try { fromMail = new URLSearchParams(location.search).get('utm_medium') === 'email'; } catch (e) {}
        if (fromMail) store(mailKey, '1');
        if (f.print) return;                                                    // v1.0.9
        if (fromMail || store(mailKey) === '1' || store(hideKey) === '1') return;
        var name = (site.title && site.title.name) || '';
        var make = function (cls) {
          var b = el('section', 'ixfp-sub ' + cls);
          var tx = el('div', 'ixfp-sub-t');
          tx.appendChild(el('p', 'ixfp-sub-h', W.subH(name)));
          tx.appendChild(el('p', 'ixfp-sub-p', W.subP));
          b.appendChild(tx);
          var go = el('button', 'ixfp-sub-go', W.subGo); go.type = 'button';
          go.addEventListener('click', function () { if (window.IXShell && window.IXShell.open) window.IXShell.open('subscribe'); });
          b.appendChild(go);
          var x = el('button', 'ixfp-sub-x'); x.type = 'button'; x.setAttribute('aria-label', W.hide); x.textContent = '×';
          x.addEventListener('click', function () { store(hideKey, '1'); [subWide, subPhone].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); }); });
          b.appendChild(x);
          return b;
        };
        subWide = make('ixfp-wide'); subPhone = make('ixfp-narrow');
        root.appendChild(subWide);
      })();

      if (more) root.appendChild(more);                                          // v1.0.3: the rest of the issue, under subscribe
      root.appendChild(strip('afterStories'));                                   // v1.0.6

      /* 5 · coming up */
      var ev = f.events || {};
      if (ev.items && ev.items.length) {
        var es = el('section', 'ixfp-sec');
        es.appendChild(head(W.comingUp, W.upcoming(ev.count || ev.items.length, ev.items.length), ev.url, W.allEvents));
        var eg = el('div', 'ixfp-ev-g');
        ev.items.forEach(function (e) {
          var c = link(e.link || ev.url, 'ixfp-ev');
          var d = el('div', 'ixfp-ev-d');
          d.appendChild(el('span', 'ixfp-ev-m', e.mon || '')); d.appendChild(el('span', 'ixfp-ev-n', e.day || ''));
          c.appendChild(d);
          var t = el('div', 'ixfp-ev-t');
          t.appendChild(el('span', 'ixfp-h ixfp-ev-h', e.name));
          var where = [e.place, e.time].filter(Boolean).join(' · ');
          if (where) t.appendChild(el('span', 'ixfp-ev-w', where));
          c.appendChild(t);
          eg.appendChild(c); rows.push(c);
        });
        es.appendChild(eg);
        root.appendChild(es);
      }

      /* 6 · on the market */
      var re = f.listings || {};
      if (re.items && re.items.length) {
        var rs = el('section', 'ixfp-sec');
        rs.appendChild(head(W.market, W.listings(re.count || re.items.length, re.items.length), '', ''));
        var rg = el('div', 'ixfp-re-g');
        re.items.forEach(function (l) {
          var c = link(l.link, 'ixfp-re');
          var p = pic(l.photo, 'ixfp-re-pic', l.address);
          if (l.phase) p.appendChild(el('span', 'ixfp-re-flag', l.phase));
          c.appendChild(p);
          var t = el('div', 'ixfp-re-t');
          if (l.price) t.appendChild(el('span', 'ixfp-re-price', l.price));
          t.appendChild(el('span', 'ixfp-re-a', l.address));
          var specs = [l.beds && l.beds + W.bd, l.baths && l.baths + W.ba, l.sqft && l.sqft + W.sqft].filter(Boolean).join(' · ');
          if (specs) t.appendChild(el('span', 'ixfp-re-s', specs));
          if (l.agent) t.appendChild(el('span', 'ixfp-re-ag', W.listedBy + l.agent));
          c.appendChild(t);
          rg.appendChild(c); rows.push(c);
        });
        rs.appendChild(rg);
        root.appendChild(rs);
      }

      /* 7 · recent issues */
      root.appendChild(strip('beforeRecent'));                                   // v1.0.6
      var rec = (f.recent || []).filter(function (i) { return i.stories && i.stories.length; });
      if (rec.length) {
        var ri = el('section', 'ixfp-sec');
        ri.appendChild(el('h2', 'ixfp-h2 ixfp-rule ixfp-wide', W.recent));
        var cg = el('div', 'ixfp-rec-g');
        rec.forEach(function (iss) {
          var col = el('div', 'ixfp-rec');
          var hd = el('div', 'ixfp-rec-hd');
          var hl = el('div', 'ixfp-rec-l');                                      // the number, then the date on its own line (never cut)
          if (iss.no) hl.appendChild(el('span', 'ixfp-rec-no', W.no + ' ' + iss.no));
          if (iss.date) hl.appendChild(el('span', 'ixfp-rec-dt', iss.date));
          hd.appendChild(hl);
          if (safe(iss.url)) { var ra = el('a', 'ixfp-more', W.readIssue); ra.href = safe(iss.url); hd.appendChild(ra); }
          col.appendChild(hd);
          iss.stories.forEach(function (s, i) {
            var n = storyRow(s, 'ixfp-row--rec' + (i === 0 ? ' ixfp-row--first' : ''));
            col.appendChild(n); rows.push(n);
          });
          cg.appendChild(col);
        });
        ri.appendChild(cg);
        root.appendChild(ri);
      }

      /* 8 · sections */
      root.appendChild(strip('beforeSections'));                                 // v1.0.6
      var secs = (f.sections || []).filter(function (s) { return s.stories && s.stories.length; });
      if (secs.length) {
        var ss = el('section', 'ixfp-sec');
        ss.appendChild(el('h2', 'ixfp-h2 ixfp-rule', W.sections));
        var sg = el('div', 'ixfp-secs-g');
        secs.forEach(function (s) {
          var box = el('div', 'ixfp-box');
          box.appendChild(el('h3', 'ixfp-h ixfp-box-h', s.name));
          s.stories.forEach(function (st) {
            var a = link(st.url, 'ixfp-box-a');
            a.appendChild(el('span', 'ixfp-h ixfp-box-t', st.name));
            if (summary(st)) a.appendChild(el('span', 'ixfp-dek ixfp-box-d', summary(st)));   // v1.0.5
            box.appendChild(a);
          });
          if (safe(s.url)) { var m = el('a', 'ixfp-more ixfp-box-more', W.seeAll(s.name)); m.href = safe(s.url); box.appendChild(m); }
          sg.appendChild(box);
        });
        ss.appendChild(sg);
        root.appendChild(ss);
      }

      /* 9 · find a local business, from the archives */
      var dir = f.directory && safe(f.directory.url), arc = f.archives;
      if (dir || arc) {
        var fr = el('section', 'ixfp-foot' + (dir && arc ? '' : ' ixfp-foot--one'));
        if (dir) {
          var fl = el('div'), fa = el('a', 'ixfp-more', W.find); fa.href = dir; fl.appendChild(fa); fr.appendChild(fl);   // v1.0.8
        }
        if (arc) {
          var ac = link(arc.url, 'ixfp-arc');
          ac.appendChild(pic(arc.image, 'ixfp-arc-pic', ''));
          var at = el('div', 'ixfp-arc-t');
          at.appendChild(el('p', 'ixfp-lbl ixfp-arc-l', W.archives));
          at.appendChild(el('span', 'ixfp-h ixfp-arc-h', arc.name));
          if (summary(arc)) at.appendChild(el('span', 'ixfp-dek ixfp-arc-d', summary(arc)));   // v1.0.5
          ac.appendChild(at);
          fr.appendChild(ac);
        }
        root.appendChild(fr);
      }

      /* the phone's subscribe box: after row 3 (or the last row when there are fewer) */
      if (subPhone) {
        var after = rows[Math.min(CAP.subAfter, rows.length) - 1];
        if (after && after.parentNode) after.parentNode.insertBefore(subPhone, after.nextSibling);
        else root.insertBefore(subPhone, root.firstChild ? root.firstChild.nextSibling : null);
      }

      paper.appendChild(root);
      var anchors = { list: { host: root, items: rows }, strips: strips };   // v1.0.6: strips
      if (window.IXSiteAds && window.IXSiteAds.anchors) window.IXSiteAds.anchors(anchors);
      else window.IXSiteAdsPending = anchors;
      (site.problems || []).forEach(function (p) { if (/^Front page:/.test(p)) warn(p); });
      try { console.info('[ix-front] v' + VERSION + ' · ' + stories.length + ' stories, ' + rows.length + ' rows'); } catch (e) {}
      return Promise.resolve();
    });
  });

  /* the shell loads first (manifest order); if it is late, wait for it */
  function IXShellReady(fn) {
    if (window.IXShell && window.IXShell.page) { fn(); return; }
    var n = 0, t = setInterval(function () {
      if (window.IXShell && window.IXShell.page) { clearInterval(t); fn(); }
      else if (++n > 200) { clearInterval(t); warn('ix-shell never loaded, so the front page cannot draw.'); }
    }, 25);
  }
})();
