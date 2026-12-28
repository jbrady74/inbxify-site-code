// quill-print-revenue-v1.0.21.js
// ============================================================
// INBXIFY — Quill · PRINT REVENUE: what a prospect's print ads are worth at its own rate card
//
// v1.0.21 (27 Dec 2026): BUSINESSES BY TYPE, a second chart under Ads by type. Jeff, 27 Dec: "add a second histogram underneath that shows unique
//   businesses buying each". Each business is counted once in a column however many ads it ran, over every month read or the one month chosen
//   (one list sets both charts). The Advertisers heading says how many businesses and community groups there are in all.
// v1.0.20 (27 Dec 2026): ADS BY TYPE. Jeff, 27 Dec: "put a histogram of each ad type on the Print Revenue tab". One column for each size and
//   special place on the publisher's own rate card, in the card's order, businesses and community groups stacked. An average month (complete
//   months only), or any one month. The publisher's own ads and ads with no size are not in it. CSS v1.0.8.
// v1.0.19 (27 Dec 2026): AN ADVERTISER'S ADS OPEN UNDER ITS NAME. Jeff, 27 Dec: "on Advertiser list, one should be able to click on the name and see
//   all Ads associated with it". The name opens a row below it: every ad counted under that advertiser, by month, newest first, PIC_MAX pictures
//   a month until "Show all". Pictures load as they scroll into view, as on To check (HC-P-PV-15). Click one for its page. CSS v1.0.7.
// v1.0.18 (27 Dec 2026): NO QUESTION ABOUT AN AD WITH NO NAME AND NO SIZE. Jeff, 27 Dec, shown a whole page and asked for one size: "How do I
//   adjudicate this?" The reader had listed a piece with no advertiser and no box could be found for it, so there was no ad to point at. Such a
//   piece is not counted and not asked about (isBlank). The month's download still lists it, noted "No name and no box: not counted".
// v1.0.17 (27 Dec 2026): THE CLOSEST SIZE IS USED WITHOUT ASKING. Jeff, 27 Dec, seeing Marano and Lantern Hill again for a second month: "if you're
//   within a couple of units, the closest unit, I'm just gonna say yes all the time"; "this is just estimation". He had changed none of the
//   sizes asked in May and October. To check no longer asks about an ad that is near a card size, or that differs from the advertiser's usual size.
//   An ad that could not be measured takes the size that advertiser buys most, in any month (sums: usualOf). Only one with no other sized ad
//   is asked. The download's Note column still says "Closest size", "Its usual size, not measured" and "not its usual size".
// v1.0.16 (27 Dec 2026): MATCH THE NAMES IS ON THE NAMES TAB ONLY. Jeff, 27 Dec: "its confusing when it is on all tabs". It sits in the band that
//   says how many names are new, where pressing it is the next step. With no new names there is only a small "Match again" link. To check opens on
//   Names while names are new, so the button is never out of sight when it is needed.
// v1.0.15 (27 Dec 2026): TO CHECK OPENS AGAIN. An unsure ad in a special place saved with no width and height (such as the back page) stopped the
//   whole view from drawing. A place with no size is now simply left out of the sentence, and one question that cannot be drawn shows a line in
//   its place instead of taking the view down.
// v1.0.14 (27 Dec 2026): NO PRESS IS LOST ON TO CHECK. Typing a name and then pressing a button redrew the card under the pointer, so the first
//   press did nothing. The redraw now waits for the press, which goes to the renamed card. A press while saving, or a view that cannot be
//   drawn, says so instead of doing nothing.
// v1.0.13 (27 Dec 2026): EVERY TABLE SORTS BY ITS COLUMN HEADERS. Jeff, 27 Dec: "Every time you do a table, I'm supposed to be able to sort by
//   the column header. That's got to be a rule." Same button and arrows as ix-table. A second click turns the order round; blanks stay last; an
//   opened month moves with its row. The order holds while you work. The Advertisers list shows every advertiser (it stopped at 25, which hid
//   the ones to join), and fills a "Same business as" list when it is opened. CSS v1.0.6.
// v1.0.11 (25 Dec 2026): REAL ESTATE IS NAMED BY AGENT, AND ANY NAME CAN BE CORRECTED. Jeff, 25 Dec, on Coldwell Banker: "the ad is from
//   different agencies", "The Max V ad is the way to name RE" (Max Vishnev / Compass RE), and on a pair where "neither is part of the suggested name".
//   · The reader had the agent ("Coldwell Banker Realty - Elizabeth Bataille"); the code cut a name at the dash, so agents became one buyer.
//   · Match the names first gives every read name one standard form (HC-P-PV-16, the prompt in cleanNames): agent or team / brokerage, and
//     who placed the ad, not its headline. A name with no word in common with what was read is not taken over: it becomes a question.
//   · Kept in adKinds: "name:<name as read>" = the name to use. Only names not seen before are asked for. Hand joins and kinds move along.
//   · On To check a name is a box: type over it, or pick a known name. The question no longer depends on the suggested name being right.
// v1.0.10 (25 Dec 2026): TO CHECK. Jeff, 25 Dec: "I need to SEE any ads that need adjudication. And you have failed to do that across this
//   interface." A view of its own between Revenue and Rate card. Every open question shows its ads as pictures, side by side:
//   · Names: all names counted as one advertiser, one picture a name. "Yes, all the same" or "Different business" on the one that is not.
//     Pairs the AI's second look doubted are asked too. Match the names (purple) sits at the top of it. Replaces the Joined names table.
//   · Sizes: ads that are not a card size, that are not the size the advertiser usually has (its usual ad is shown beside it), or that have
//     no size. "Yes, <size>" or another size. Saved on each issue as a size chosen by hand. Replaces "Check these sizes".
//   Businesses come first; community groups' sizes are a list of their own, last. Nothing counts until Save.
//   Pictures are cut from the kept PDFs when they scroll into view: PIC_LANES issues at once, PIC_KEEP PDFs held, PIC_MAX pictures a
//   question before "Show all" (HC-P-PV-15). Click one: the page in the shared viewer. A name kept apart by hand is adJoins[name] = name.
//   CSS v1.0.3.
// v1.0.9 (25 Dec 2026): MATCH THE NAMES CHECKS ITSELF. Its first run on Renna joined A-1 Basement Solutions to My Handyman & Painter and
//   Parking Productions to the TV casting call, and missed "Ugly Homes Wanted". Sizes passed on three titles; names did not.
//   · The AI now answers with names, not list numbers. A second question asks which of the proposed joins are wrong, and those are dropped.
//   · Two names with their own ads on one page and no word in common are never joined by the AI (HC-P-PV-14: COMMON, words too general).
//   · A new run replaces what earlier runs joined. A join made by hand stays (adKinds "join:<name>" = hand).
//   · Joined names are a table above the advertisers: name read, counts under, ads, Undo.
//   · Ads on one page are no longer added together after a join: v1.0.8 already finds the pieces of one ad when it measures. CSS v1.0.2.
// v1.0.8 (25 Dec 2026), from marking May 2026 against the printed Garwood and Summit issues:
//   · ADS GOT THEIR NEIGHBOUR'S SIZE on new reads. The AI was given an ad's place among the page's blocks (2, 3, 5) as its number and
//     sometimes answered with its own 1, 2, 3, so every ad took the next one's box and the last had no size. Ads are now numbered 1 to n,
//     the AI repeats each name, and an answer is matched on the name when the two disagree. Missing or doubled ones are asked again once.
//   · An ad read as several pieces (Brook Arts Center's shows, A-1's two halves) is one ad: the pieces become "Part of another ad" (Other).
//   · "Check these sizes" in an opened month: ads whose size differs from the same advertiser's usual size. HC-P-PV-13 (USUAL).
//   · Every issue is offered for measuring once more (MV 6). Needs quill-issue-review v1.1.7.
//   A PAGE'S PRICE CAN START IN A MONTH. Renna's sheet says "Back page" up to August 2026 and "Back page / Page 3" from
//   September 2026 (checked on Garwood May, Aug and Sep, Summit May, Warren Oct), so page 3 was priced $600 in months when it was an
//   ordinary full page. A special place with a page in its name now has "That page counts from" (premium[].from, YYYY-MM; empty = every
//   month). Before it, a full page there is priced like any other. The back page itself is not affected. Same CSS (v1.0.1).
// v1.0.7 (25 Dec 2026): HIGH IS WHAT THE RATE CARD SAYS (Jeff, 25 Dec: "go with what it says on high end and apply the low-end discount as
//   the bottom of the range"). High: each full page on page 3 or the back page at the card's own price (Renna $600) in every title, and
//   the rest of the advertiser's full pages at the multi-title price. Low is unchanged: all its full pages as one multi-title buy, nothing
//   extra for the place, prepaid. Replaces v1.0.6's "$100 a title" on the high end. HC-P-PV-11. Same CSS (v1.0.1).
// v1.0.6 (25 Dec 2026): MAY FOR ALL 30 TITLES CAME TO $119,140; FOUR CAUSES FIXED.
//   · A full page on page 3 or the back page is part of the advertiser's full page buy across its titles, plus the card's extra for the
//     place (Renna $600 - $500 = $100 a title). It was priced as a separate $600 buy in every title. Low leaves the extra out. HC-P-PV-11.
//   · "Match the names": the AI reads the list of advertisers and proposes which names are one business, which are community groups and
//     which are the publisher's own. Nothing counts until Save. Only names and pages are sent. HC-P-PV-12: the prompt.
//   · "Counts as" on each advertiser: Business, Community group or Publisher's own (never counted). Kept in profile.adKinds.
//   · Pieces of one ad read as several (different names joined to one, on one page) count once, at the size nearest their area together.
//   · Ads with no size are listed with title and page, and can be tried again. A month downloads as one file.
//   Needs quill-prospecting v1.0.76 (keeps adKinds) and CSS v1.0.1.
// v1.0.5 (25 Dec 2026): A RANGE, NOT ONE NUMBER, AND COMMUNITY GROUPS ON THEIR OWN (Jeff, 25 Dec).
//   · Business ads show as a range. High: the rate card, with the discount for running in several titles. Low: the same, as if every
//     business took the card's best prepay offer (Renna: pay 12, get 15). Ads by towns, schools, churches, charities and arts groups
//     have their own column, table and tile and are never in the range. A business is one kind in every issue (what most of its ads say).
//   · A special place that names a page takes the full pages there: Renna's "Back page / page 3" is $600 on page 3 too, not $500.
//   · A rate card with no size for a front page place says so and asks for it before measuring. Page 1 ads measured without it are
//     offered again once it is there. Every issue is offered once more (MV 5). HC-P-PV-10: what low and high mean.
// v1.0.4 (25 Dec 2026): THE CODE FINDS THE BOXES, THE AI ONLY NAMES THEM. Warren May 2026 on v1.0.3: 4 of 23 ads had the wrong size, all
//   small or on page 1, because the AI pointed at the wrong place (one box took in the ad under it).
//   · boxes() finds every ad-sized printed block on a page: 55 of 55 ads exact on the two real test issues. They are drawn on the
//     picture with numbers and the AI says which number each ad is. An ad with no box falls back to v1.0.3's way and is flagged (Look).
//   · Special places show and take their printed size on the Rate card. A front page ad on a card without those sizes is flagged.
//   · An advertiser's name is matched on the part before " - ", ":" or "(", so a tagline no longer splits one business in two.
//   · Issues measured before are offered again (MV 4). HC-P-PV-9: MIN_IN, the smallest block that can be an ad; NAME_CUT.
//   Needs quill-issue-review v1.1.6.
// v1.0.3 (25 Dec 2026): TESTED ON REAL PAGES. Jeff: "Why are we moving to do all issues if… I've only had one real Renna page to test on".
//   Checked on every ad of Warren Monthly May 2026 (25 ads) and, untouched, on 30 ads of Cranford Monthly Oct 2026, from eight good and
//   bad AI guesses each: about 95% right, about 1% wrong without a flag.
//   · v1.0.2 forced an ad that is not a rate card size (3.2 x 6.6 in, say) into the nearest one. locate() now also finds the ad's own
//     outline: not a card size means the size nearest in area, flagged (Look).
//   · Front page units are matched on their printed sizes (card.premium[].dims), so a community ad on page 1 is no longer a front box.
//   · An ad by a town, school, church, charity or arts group is marked (x.c). It still counts; the tab says how much of the total it is.
//   · Issues measured by v1.0.2 are offered again (x.mv). Hand-chosen sizes stay. Needs quill-issue-review v1.1.5.
// v1.0.2 (25 Dec 2026): AD SIZES FROM THE PAGE ITSELF. Jeff, on Warren May 2026 p.2: "I think this is wrong - should be half page". The AI
//   had put a 10 x 6.8 in ad at 10 x 5.3 and it became 6 units. The AI now only says roughly where an ad is; its size is the rate card
//   rectangle near there whose four sides have white outside and print inside (edges(), checked on that page). No clear rectangle: the
//   AI's own measure, flagged (Look). Each ad keeps its box (x.b), so issues measured before are offered for measuring again. A size
//   chosen by hand is never measured over. Measuring also takes mastheads out of the articles. Special places read "Back page", not
//   "BACK PAGE". HC-P-PV-8: PPI, INK and CLEAR in edges(). Pairs quill-issue-review v1.1.4 and quill-prospecting v1.0.75.
// v1.0.1 (25 Dec 2026): THE AI ADDRESS. "Read the rate card" said the AI address is not set: v1.0.0 read TA_CONFIG only, which TA Studio
//   pages have and Quill does not. It now takes QUILL_CONFIG.anthropicProxy, then TA_CONFIG.anthropicProxy, then the platform's own
//   proxy (HC-P-PV-7), as Quill does for its other Workers. Nothing to add to the page. Same CSS (v1.0.0).
// v1.0.0 (24 Dec 2026, 🪶 QUILL - Prospect Issue Review S1). Jeff, 24 Dec (voice): "the whole point of doing the 12-month look back is
//   to get an accurate sense of revenue. And do it not only within Warren, but across all 30, because they get discounts as they go."
//   · THE RATE CARD belongs to the publisher (profile.rateCard) and is read from the rate page printed in an issue, checked beside
//     that page, then saved. Sizes, prices by number of titles, special places and prepay offers all come from it: none in code.
//   · AD SIZES. Each ad's edges are found on its page, turned into inches, and matched to the nearest size on the card. A size
//     chosen by hand on the review is kept. An ad between two sizes is flagged there (Look).
//   · REVENUE. In one month, the same advertiser and size in N print titles is one buy of N titles, at the least the card
//     allows for N. Special places (back page, front banner) are priced by themselves. Unnamed ads are single buys.
//   · READ EVERY TITLE. Finds the issues of the last 12 months on the publisher's website and reads the missing ones, newest month
//     first, one month or all. It carries on where it stopped: what is already read is never read again.
//   · It is an estimate at rate card: what each advertiser paid is not printed. Every read counts, confirmed or not; it says how many.
//   USED BY quill-prospecting v1.0.76 (QuillRevenue.host). NEEDS quill-issue-review v1.1.7, ix-save-rail v1.0.3, quill-print-revenue-v1.0.0.css,
//     the inbxify-anthropic-proxy Worker and ix-prospect v1.0.29 for PDFs over 8 MB.
//   HARDCODING (provisional): HC-P-PV-1 NEAR and TIE, how far off a measured size may be; HC-P-PV-2 PAGE_EDGE, the paper around the
//     printed area when a PDF is not at its true size; HC-P-PV-3 WIDE, the share of the page width that makes a front ad a banner;
//     HC-P-PV-4 HUB_RE and the pages read in one search; HC-P-PV-5 the two prompts; HC-P-PV-6 CO_RE, company endings ignored in names.
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.21', H = {}, W = {};                                                  // W: publisher id -> what this tab is doing
  var NEAR = 0.12, TIE = 0.04, PAGE_EDGE = 1.07, WIDE = 0.7;                              // HC-P-PV-1, -2, -3
  var HUB_RE = /publication|issue|archive|edition|magazine|newspaper|read.?online/i, HUB_PAGES = 20;   // HC-P-PV-4 (plus one page a title)
  var CO_RE = /\b(inc|llc|llp|ltd|corp|co|company|pc|pa|the|and)\b/g;                     // HC-P-PV-6
  var PPI = 40, INK = 215, CLEAR = 0.05;                                                  // HC-P-PV-8
  var MV = 6, USUAL = [3, 0.6], COMMON = /^(home|homes|house|center|centre|services?|company|group|real|estate|realty|realtors?|team|solutions|contracting|construction|department|township|borough|town|city|jersey|monthly|family|local|with|from|your)$/, MIN_IN = 1.2, KINDS = { biz: 'Business', group: 'Community group', own: 'Publisher’s own' }, NAME_CUT = /\s[-–—|:]\s|:\s|\(/;                              // MV: which way an ad was measured; HC-P-PV-9
  var PIC_LANES = 2, PIC_KEEP = 3, PIC_MAX = 4, PIC_W = 1400, PIC_ZOOM = 2600;            // HC-P-PV-15
  var AI_URL = 'https://inbxify-anthropic-proxy.jeff-2cd.workers.dev';           // HC-P-PV-7

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copy(o) { return o == null ? null : JSON.parse(JSON.stringify(o)); }
  function msg(e) { return (e && e.message) || String(e); }
  function $(id) { return document.getElementById(id); }
  function n0(v) { return Math.round(v).toLocaleString('en-US'); }
  function usd(v) { return '$' + n0(v); }
  function plural(n, w) { return n0(n) + ' ' + w + (n === 1 ? '' : 's'); }
  function w(P) { return W[P.id] || (W[P.id] = { view: '', month: '', all: false, card: undefined, joins: undefined, run: null, found: null, bad: [] }); }

  // ── the rate card ────────────────────────────────────────
  function saved(P) { return (P.profile && P.profile.rateCard) || null; }
  function working(P) { var s = w(P); return s.card === undefined ? saved(P) : s.card; }
  function joinsOf(P) { var s = w(P); return s.joins === undefined ? (P.profile && P.profile.adJoins) || {} : s.joins; }
  function edit(P) { var s = w(P); if (s.card === undefined) s.card = copy(saved(P)); return s.card; }
  function kindsOf(P) { var s = w(P); return s.kinds === undefined ? (P.profile && P.profile.adKinds) || {} : s.kinds; }
  function dirty(pid) { var s = W[pid]; if (!s) return false; var P = s.P; return !!P && (Object.keys(s.fix || {}).length > 0 || s.card !== undefined && JSON.stringify(s.card) !== JSON.stringify(saved(P)) || s.joins !== undefined && JSON.stringify(s.joins) !== JSON.stringify((P.profile && P.profile.adJoins) || {}) || s.kinds !== undefined && JSON.stringify(s.kinds) !== JSON.stringify((P.profile && P.profile.adKinds) || {})); }
  function area(x) { return Math.max.apply(null, x.dims.map(function (d) { return d[0] * d[1]; }).concat(0)); }
  function nice(t) { return /[a-z]/.test(t) ? t : t.charAt(0) + t.slice(1).toLowerCase(); }   // a card printed in capitals reads as words
  function short(card, x) { return card.units && x.units ? (x.units === card.units ? 'Full' : x.units * 2 === card.units ? 'Half' : x.units + (x.units === 1 ? ' unit' : ' units')) : nice(x.name); }
  function sizesOf(P) {                                                                   // for the review's chips: [[key, words]], or null without a card
    var c = saved(P); if (!c) return null;
    return c.sizes.map(function (x) { return [x.k, short(c, x)]; }).concat((c.premium || []).map(function (x) { return [x.k, nice(x.name)]; }));
  }
  function sizeWord(c, k) { var s = c.sizes.filter(function (x) { return x.k === k; })[0], p = !s && (c.premium || []).filter(function (x) { return x.k === k; })[0]; return s ? short(c, s) : p ? nice(p.name) : k; }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/[$,\s]/g, '')); return isFinite(n) ? n : null; }
  function dimsOf(x) { return (x.dims || []).map(function (a) { return [num(a[0]), num(a[1])]; }).filter(function (a) { return a[0] > 0 && a[1] > 0; }); }
  function clean(o, from) {                                                               // the reader's answer -> a card, or why not
    var used = {}, key = function (pre, t) { var k = pre + String(t).toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24), b = k, n = 2; while (used[k]) k = b + n++; used[k] = 1; return k; };
    var ts = (o.titles || []).map(num).filter(function (n) { return n > 0; }); if (!ts.length) ts = [1];
    var c = { at: new Date().toISOString(), from: from, effective: String(o.effective || '').slice(0, 60), units: num(o.unitsPerPage) || 0, titles: ts, page: { w: num(o.page && o.page.w) || 0, h: num(o.page && o.page.h) || 0 } };
    c.sizes = (o.sizes || []).map(function (x) {
      var d = dimsOf(x), pr = (x.prices || []).map(num);
      if (!d.length || pr[0] == null) return null; var u = num(x.units) || 0; return { k: key(u ? 'u' : 's-', u || x.name || d[0].join('x')), name: String(x.name || (u ? u + ' units' : d[0].join(' x '))).slice(0, 40), units: u, dims: d, prices: ts.map(function (t, i) { return pr[i] == null ? null : pr[i]; }) };
    }).filter(Boolean).sort(function (a, b) { return area(a) - area(b); });
    c.premium = (o.premium || []).filter(function (x) { return x && x.name && num(x.price) != null; }).map(function (x) { return { k: key('p-', x.name), name: String(x.name).slice(0, 40), place: /^(front|back|spread)$/.test(x.place) ? x.place : 'other', shape: /^(wide|box)$/.test(x.shape) ? x.shape : '', dims: dimsOf(x), price: num(x.price) }; });
    c.prepay = (o.prepay || []).map(function (x) { return { months: num(x.months) || 0, free: num(x.free) || 0 }; }).filter(function (x) { return x.months && x.free; }).sort(function (a, b) { return a.months - b.months; });
    if (!c.sizes.length) return null; var big = c.sizes[c.sizes.length - 1].dims[0]; if (!c.page.w || !c.page.h) c.page = { w: big[0], h: big[1] };
    return c;
  }
  function cost(card, k, n) {                                                             // the least the card allows for one size in n print titles
    var p = (card.premium || []).filter(function (x) { return x.k === k; })[0]; if (p) return p.price * n;
    var s = card.sizes.filter(function (x) { return x.k === k; })[0]; if (!s) return null;
    var best = [0]; for (var i = 1; i <= n; i++) { best[i] = Infinity; card.titles.forEach(function (t, j) { if (s.prices[j] != null) best[i] = Math.min(best[i], s.prices[j] + best[Math.max(0, i - t)]); }); }
    return isFinite(best[n]) ? best[n] : null;
  }

  // ── measuring ads ────────────────────────────────────────
  function fullAt(card, page, last) {                                                     // the special place a full page takes here: the last page, or the page its name gives
    return (card.premium || []).filter(function (x) { return (x.place === 'back' && page === last) || onPage(x, page); })[0];
  }
  function early(card, k, page, month) {                                                  // a named page before the month its price began
    var x = (card.premium || []).filter(function (p) { return p.k === k; })[0]; return !!x && !!x.from && month < x.from && page > 0 && onPage(x, page);
  }
  function onPage(x, page) { return new RegExp('page\\s*' + page + '(?!\\d)', 'i').test(x.name); }
  function noFront(card) { return ((card && card.premium) || []).filter(function (x) { return x.place === 'front' && !(x.dims || []).length; }); }   // front page places with no size
  function fresh(card, v) { return v >= MV || (v === MV - 0.5 && noFront(card).length > 0); }   // measured the present way; MV - 0.5: on page 1, without the front page sizes
  function snap(card, wi, hi, page, last) {
    var pw = card.page.w, ph = card.page.h, l = card.sizes.map(function (x) { return [Math.min.apply(null, x.dims.map(function (d) { return Math.abs(wi - d[0]) / pw + Math.abs(hi - d[1]) / ph; })), x.k]; }).sort(function (a, b) { return a[0] - b[0]; });
    var z = l[0][1], off = l[0][0] > NEAR || (l[1] && l[1][0] - l[0][0] < TIE), full = card.sizes[card.sizes.length - 1].k, pr = card.premium || [], hit = null;
    if (z === full) hit = fullAt(card, page, last);
    if (page === 1 && z !== full) { var f = pr.filter(function (x) { return x.place === 'front'; }), sh = wi >= WIDE * pw ? 'wide' : 'box'; hit = f.filter(function (x) { return x.shape === sh; })[0] || (f.length === 1 ? f[0] : null); }
    return hit ? { z: hit.k, off: false } : { z: z, off: !!off };
  }
  // The ad's true edges, from the page's own pixels. The AI says roughly where the ad is; of all rectangles the rate card allows near
  // there, the one whose four sides have white outside and print inside is the ad.
  function edgeMap(ink, W, H, ppi) {                                                       // ink: 1 where printed; ppi: pixels per inch
    var d = Math.max(2, Math.round(ppi * 0.05)), at = function (x, y) { return x >= 0 && y >= 0 && x < W && y < H ? ink[y * W + x] : 0; };
    var run = function (horiz, off, n) {                                                   // running count, along a line, of places with print within n pixels of it
      var L = horiz ? H : W, M = horiz ? W : H, out = []; for (var a = -1; a <= L; a++) { var r = new Int32Array(M + 1); for (var b = 0; b < M; b++) { var hit = 0; for (var k = 0; k < n && !hit; k++) hit = horiz ? at(b, a + off + k) : at(a + off + k, b); r[b + 1] = r[b] + hit; } out.push(r); } return out;
    };
    var In = [run(true, 0, d + 1), run(true, -d, d + 1), run(false, 0, d + 1), run(false, -d, d + 1)], Out = [run(true, -d - 1, d), run(true, 2, d), run(false, -d - 1, d), run(false, 2, d)];
    return { W: W, H: H, ppi: ppi, In: In, Out: Out };
  }
  function edges(map, box, shapes) {                                                      // box: the AI's [x, y, w, h] in the map's pixels -> the sizes that fit, best first
    var W = map.W, H = map.H, ppi = map.ppi, In = map.In, Out = map.Out;
    var part = function (T, line, a, b) { var r = T[Math.max(0, Math.min(T.length - 1, line + 1))], M = r.length - 1; a = Math.max(0, a); b = Math.min(M, b); return b > a ? (r[b] - r[a]) / (b - a) : 0; };
    var cx = box[0] + box[2] / 2, cy = box[1] + box[3] / 2, best = {};
    shapes.forEach(function (s) {
      var top = null; for (var fw = 0.95; fw <= 1.031; fw += 0.01) for (var fh = 0.94; fh <= 1.041; fh += 0.01) {
        var w = Math.round(s.w * ppi * fw), h = Math.round(s.h * ppi * fh), x0 = Math.max(-2, Math.round(Math.max(cx - w, box[0] - ppi * 0.6))), x9 = Math.min(W - w + 2, Math.round(Math.min(cx, box[0] + ppi * 0.6))), y0 = Math.max(-2, Math.round(cy - h)), y9 = Math.min(H - h + 2, Math.round(cy));
        for (var y = y0; y <= y9; y++) for (var x = x0; x <= x9; x++) {
          var y2 = y + h - 1, x2 = x + w - 1, o1 = part(Out[0], y, x, x + w); if (o1 > 0.25) continue; var o2 = part(Out[1], y2, x, x + w); if (o2 > 0.25) continue; var o3 = part(Out[2], x, y, y + h); if (o3 > 0.25) continue; var o4 = part(Out[3], x2, y, y + h); if (o4 > 0.25) continue;
          var sc = ((1 - o1) * (1 + part(In[0], y, x, x + w)) + (1 - o2) * (1 + part(In[1], y2, x, x + w)) + (1 - o3) * (1 + part(In[2], x, y, y + h)) + (1 - o4) * (1 + part(In[3], x2, y, y + h))) / 8;
          var ix = Math.min(x + w, box[0] + box[2]) - Math.max(x, box[0]), iy = Math.min(y + h, box[1] + box[3]) - Math.max(y, box[1]), I = ix > 0 && iy > 0 ? ix * iy : 0, iou = I / (w * h + box[2] * box[3] - I), t = sc + iou * 0.3;
          if (!top || t > top.t) top = { t: t, side: sc, iou: iou, x: x, y: y, w: w, h: h, k: s.k };
        }
      }
      if (top && (!best[s.k] || top.t > best[s.k].t)) best[s.k] = top;
    });
    return Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return b.t - a.t; });
  }
  // the same, with no size in mind: the box moves its own sides to where white meets print. This is how an ad that is not a card size is caught.
  function outline(map, box) {
    var W = map.W, H = map.H, ppi = map.ppi, r = function (T, line, a, b) { var t = T[Math.max(0, Math.min(T.length - 1, line + 1))]; a = Math.max(0, a); b = Math.min(t.length - 1, b); return b > a ? (t[b] - t[a]) / (b - a) : 0; };
    var L = Math.round(box[0]), T = Math.round(box[1]), R = Math.round(box[0] + box[2]) - 1, B = Math.round(box[1] + box[3]) - 1, area = box[2] * box[3], side = function (o, i) { return (1 - o) * (1 + i) / 2; };
    var iou = function (l, t, rr, b) { var ix = Math.min(rr + 1, box[0] + box[2]) - Math.max(l, box[0]), iy = Math.min(b + 1, box[1] + box[3]) - Math.max(t, box[1]), I = ix > 0 && iy > 0 ? ix * iy : 0; return I / ((rr - l + 1) * (b - t + 1) + area - I); };
    var pair = function (lo, hi, reach, max, sLo, sHi, whole) {                            // the best two opposite sides, the other two held
      var A = [], Z = [], best = null, i; for (i = Math.max(-1, Math.round(lo - reach)); i <= Math.min(max, Math.round(lo + reach)); i++) { var s = sLo(i); if (s > 0.3) A.push([i, s]); } for (i = Math.max(0, Math.round(hi - reach)); i <= Math.min(max, Math.round(hi + reach)); i++) { var z = sHi(i); if (z > 0.3) Z.push([i, z]); }
      A.forEach(function (a) { Z.forEach(function (b) { if (b[0] - a[0] < ppi) return; var v = (a[1] + b[1]) / 4 + whole(a[0], b[0]) * 0.3; if (!best || v > best[2]) best = [a[0], b[0], v]; }); }); return best;
    };
    for (var n = 0; n < 4; n++) {
      var v = pair(T, B, n ? ppi * 0.3 : Math.max(ppi * 0.6, box[3] * 0.4), H - 1, function (y) { return side(r(map.Out[0], y, L, R + 1), r(map.In[0], y, L, R + 1)); }, function (y) { return side(r(map.Out[1], y, L, R + 1), r(map.In[1], y, L, R + 1)); }, function (t, b) { return iou(L, t, R, b); }); if (v) { T = v[0]; B = v[1]; }
      var h = pair(L, R, n ? ppi * 0.3 : Math.max(ppi * 0.5, box[2] * 0.15), W - 1, function (x) { return side(r(map.Out[2], x, T, B + 1), r(map.In[2], x, T, B + 1)); }, function (x) { return side(r(map.Out[3], x, T, B + 1), r(map.In[3], x, T, B + 1)); }, function (l, rr) { return iou(l, T, rr, B); }); if (h) { L = h[0]; R = h[1]; }
    }
    var sc = [side(r(map.Out[0], T, L, R + 1), r(map.In[0], T, L, R + 1)), side(r(map.Out[1], B, L, R + 1), r(map.In[1], B, L, R + 1)), side(r(map.Out[2], L, T, B + 1), r(map.In[2], L, T, B + 1)), side(r(map.Out[3], R, T, B + 1), r(map.In[3], R, T, B + 1))];
    var f = { x: L, y: T, w: R - L + 1, h: B - T + 1, side: (sc[0] + sc[1] + sc[2] + sc[3]) / 4, worst: Math.min.apply(null, sc), iou: iou(L, T, R, B) }; f.t = f.side + f.iou * 0.3; return f;
  }
  // -> { x, y, w, h, k, off }: k is the card size, or '' when the ad is not one; off when a person should look
  function locate(map, box, shapes) {
    var l = edges(map, box, shapes), c = l[0], o = outline(map, box), p = map.ppi, near = function (f) { return shapes.filter(function (s) { return Math.abs(f.w - s.w * p) <= s.w * p * 0.09 + 1 && Math.abs(f.h - s.h * p) <= s.h * p * 0.09 + 1; })[0]; };
    var ok = o.worst >= 0.55 && o.iou >= 0.3; if (c && (c.side < 0.7 || c.iou < 0.3)) c = null;
    if (ok && (!c || o.side + o.iou * 0.1 > c.side + c.iou * 0.1 + 0.005)) { var s = near(o); return { x: o.x, y: o.y, w: o.w, h: o.h, k: s ? s.k : '', off: !s }; }
    return c ? { x: c.x, y: c.y, w: c.w, h: c.h, k: c.k, off: !!l[1] && c.t - l[1].t < CLEAR } : null;
  }
  function boxes(ink, W, H, ppi) {                                                        // every separate printed block big enough to be an ad, outermost only, in reading order
    var seen = new Uint8Array(W * H), st = new Int32Array(W * H), out = [], min = MIN_IN * ppi;
    for (var i = 0; i < W * H; i++) {
      if (!ink[i] || seen[i]) continue; var n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0; st[n++] = i; seen[i] = 1;
      while (n) { var p = st[--n], x = p % W, y = (p / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; var q = Y * W + X; if (ink[q] && !seen[q]) { seen[q] = 1; st[n++] = q; } } }
      if (x1 - x0 + 1 >= min && y1 - y0 + 1 >= min) out.push([x0, y0, x1 - x0 + 1, y1 - y0 + 1]);
    }
    out.sort(function (a, b) { return b[2] * b[3] - a[2] * a[3]; }); var keep = [];
    out.forEach(function (b) { if (!keep.some(function (k) { return b[0] >= k[0] - 1 && b[1] >= k[1] - 1 && b[0] + b[2] <= k[0] + k[2] + 1 && b[1] + b[3] <= k[1] + k[3] + 1; })) keep.push(b); });
    return keep.sort(function (a, b) { return Math.abs(a[1] - b[1]) > ppi / 2 ? a[1] - b[1] : a[0] - b[0]; });
  }
  function marked(im, W, H, bs) {                                                         // the page with its boxes numbered, for the AI
    var c = document.createElement('canvas'), k, g; c.width = im.naturalWidth; c.height = im.naturalHeight; k = c.width / W; g = c.getContext('2d'); g.drawImage(im, 0, 0); g.lineWidth = 6; g.font = 'bold 40px sans-serif'; g.textBaseline = 'top';
    bs.forEach(function (b, i) { var x = b[0] * k, y = b[1] * c.height / H, t = String(i + 1), w = g.measureText(t).width + 16; g.strokeStyle = 'red'; g.strokeRect(x, y, b[2] * k, b[3] * c.height / H); g.fillStyle = 'red'; g.fillRect(x, y, w, 46); g.fillStyle = 'white'; g.fillText(t, x + 8, y + 4); });
    return c.toDataURL('image/jpeg', 0.85).split(',')[1];
  }
  function pageMap(b64, sz) {                                                             // the page's picture at PPI pixels an inch
    return new Promise(function (ok, no) { var im = new Image(); im.onload = function () {
      var W0 = Math.round(sz[0] * PPI), H0 = Math.round(sz[1] * PPI), c = document.createElement('canvas'), g; c.width = W0; c.height = H0; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W0, H0); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, W0, H0);
      var d = g.getImageData(0, 0, W0, H0).data, ink = new Uint8Array(W0 * H0); for (var i = 0; i < ink.length; i++) ink[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3 < INK ? 1 : 0; var m = edgeMap(ink, W0, H0, PPI); m.boxes = boxes(ink, W0, H0, PPI); m.pic = m.boxes.length ? marked(im, W0, H0, m.boxes) : b64; ok(m); }; im.onerror = function () { no(new Error('the page picture could not be opened')); }; im.src = 'data:image/jpeg;base64,' + b64; });
  }
  function byArea(card, w, h) { return card.sizes.slice().sort(function (a, b) { var d = function (x) { return Math.abs(Math.log(area(x) / (w * h))); }; return d(a) - d(b); })[0].k; }
  function shapesOf(card, page) {                                                         // what an ad on this page can be; the front page's own units first
    var o = [], add = function (x) { (x.dims || []).forEach(function (d) { o.push({ k: x.k, w: d[0], h: d[1] }); }); }; if (page === 1) (card.premium || []).filter(function (x) { return x.place === 'front'; }).forEach(add); card.sizes.forEach(add); return o;
  }
  function sizeAt(card, map, box, page, last, sure) {                                           // the AI's box, in map pixels -> { z, m, b, q }
    var sh = shapesOf(card, page), f; if (sure) { var fit = sh.map(function (x) { return [Math.max(Math.abs(box[2] / PPI / x.w - 1), Math.abs(box[3] / PPI / x.h - 1)), x.k]; }).sort(function (a, b) { return a[0] - b[0]; })[0]; f = { x: box[0], y: box[1], w: box[2], h: box[3], k: fit[0] <= 0.1 ? fit[1] : '', off: fit[0] > 0.1 }; }
    else { f = locate(map, box, sh); if (f) f.off = true; }
    var r1 = function (v) { return Math.round(v * 10) / 10; }, full = card.sizes[card.sizes.length - 1].k, back = fullAt(card, page, last), b = f ? [f.x, f.y, f.w, f.h] : box, w = b[2] / PPI, h = b[3] / PPI, z, off;
    var bare = page === 1 && noFront(card).length > 0;                                     // no front page sizes on the card: guess from the shape, and measure again when they are there
    if (bare) { var s = snap(card, w, h, page, last); z = s.z; off = true; }
    else { z = f && f.k ? f.k : byArea(card, w, h); off = !f || !f.k || f.off; }
    if (z === full && back) z = back.k;
    var o = { z: z, m: [r1(w), r1(h)], b: [b[0] / map.W, b[1] / map.H, b[2] / map.W, b[3] / map.H].map(function (v) { return Math.round(v * 1000) / 1000; }) }; if (off) o.q = 1; o.v = bare ? MV - 0.5 : MV; return o;
  }
  function paper(card, pt) {                                                              // the page in inches: the PDF's own size when it is plausible, else the printed area plus its edge
    var a = pt && pt[0] / 72, b = pt && pt[1] / 72, ok = function (v, c) { return v >= c * 0.98 && v <= c * 1.3; };
    return ok(a, card.page.w) && ok(b, card.page.h) ? [a, b] : [card.page.w * PAGE_EDGE, card.page.h * PAGE_EDGE];
  }
  function ask(content, max, system, model) {                                             // -> the JSON the AI answers with
    var tries = 0, proxy = String((window.QUILL_CONFIG || {}).anthropicProxy || (window.TA_CONFIG || {}).anthropicProxy || AI_URL);
    var again = function (why) { if (++tries > 3) throw new Error(why); return new Promise(function (ok) { setTimeout(ok, 2000 * tries * tries); }).then(go); };
    var go = function () {
      return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: H.A(model), max_tokens: max, system: system, messages: [{ role: 'user', content: content }] }) })
        .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { return [r.status, j]; }); }, function (e) { return [0, { error: { message: msg(e) } }]; }).then(function (a) {
          var j = a[1], why = (j && j.error && (j.error.message || j.error)) || 'HTTP ' + a[0]; if (!j || !j.content) { if (a[0] >= 400 && a[0] < 500 && a[0] !== 429) throw new Error('the AI answered: ' + why); return again('the AI answered: ' + why); }
          var t = j.content.map(function (x) { return x.text || ''; }).join(''), m = t.match(/\{[\s\S]*\}/); try { return JSON.parse(m[0]); } catch (e) { return again('the AI’s answer could not be read'); }
        });
    };
    return go();
  }
  function pic(b64) { return { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }; }
  // ads: [{ i, name }] on one page -> { i: { z, m: [wide, high], q } }
  function measure(P, img, pt, page, last, ads) {                                         // ads: [{ i, name }] -> { i: size } ; a piece of another ad gives { part: 1 }
    var card = saved(P); if (!card || !ads.length) return Promise.resolve({});
    var sz = paper(card, pt), key = function (t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }; return pageMap(img, sz).then(function (map) {
      var N = map.boxes.length, out = {}, used = {};
      var round = function (l, second) {
        return ask([pic(map.pic), { type: 'text', text: 'This is one page of a printed local publication. These advertisements were found on it:\n' + l.map(function (a, n) { return (n + 1) + ': ' + (a.name || 'no name read'); }).join('\n') + '\n' +
          (N ? 'Red boxes numbered 1 to ' + N + ' are drawn on the page. The number is in the box’s top left corner. For each advertisement in the list, read the words inside the boxes and give the number of the box that holds it. Some boxes hold photos or articles: ignore those. Two separate ads by the same business have two boxes: match them in reading order. ' +
            'When several entries are pieces of ONE ad inside one box, give them all that box; the entry naming the advertiser who placed the ad is the ad itself, and the others get "part": true. Otherwise never give one box twice. Give 0 only when no box goes around that whole ad.\n' : 'No boxes could be drawn: give 0 as the box.\n') +
          (second ? 'These were unclear the first time, so read the boxes with care.\n' : '') +
          'Only when the box is 0, also give the ad’s outer edges as fractions of the image: left and right across the width, top and bottom down the height, 0 at the top left. group is true when the ad is by a town, school, library, church, charity, club or arts group, and false for a business.\n' +
          'n is the entry’s number in the list above and name is its name copied from the list. Answer ONLY with JSON: {"ads":[{"n":1,"name":"","box":1,"group":false},{"n":2,"name":"","box":0,"left":0.0,"top":0.0,"right":0.0,"bottom":0.0,"group":false}]}. Give every entry in the list.' }], 3000, 'You match advertisements to numbered boxes on printed pages. You answer ONLY with JSON, no prose, no code fences.', 'measureModel').then(function (j) {
            var got = {}, by = {}; (j.ads || []).forEach(function (b) {
              var a = l[+b.n - 1], k = key(b.name); if (k && (!a || key(a.name) !== k)) { var same = l.filter(function (x) { var y = key(x.name); return y === k || (k.length > 5 && y.length > 5 && (y.indexOf(k) === 0 || k.indexOf(y) === 0)); }); if (same.length === 1) a = same[0]; else if (!a || same.length) return; else if (key(a.name).slice(0, 5) !== k.slice(0, 5)) return; }
              if (!a || got[a.i]) return; got[a.i] = b; if (map.boxes[+b.box - 1]) (by[+b.box] = by[+b.box] || []).push(a.i); });
            Object.keys(by).forEach(function (n) {                                         // the ads the AI put in one box
              var l2 = by[n], main = l2.filter(function (i) { return got[i].part !== true; }), clash = main.length > 1 || (used[n] != null && main.length); if (!main.length && used[n] == null) main = [l2[0]];
              if (clash && !second) { main.forEach(function (i) { delete got[i]; }); l2 = l2.filter(function (i) { return got[i]; }); if (used[n] == null) l2.forEach(function (i) { delete got[i]; }); if (used[n] == null) return; main = []; }
              l2.forEach(function (i) { if (main.indexOf(i) < 0) { out[i] = { part: 1 }; return; } out[i] = sizeAt(card, map, map.boxes[n - 1], page, last, true); if (clash) { out[i].q = 1; if (out[used[n]]) out[used[n]].q = 1; } used[n] = i; if (got[i].group === true) out[i].c = 1; });
            });
            l.forEach(function (a) { var b = got[a.i]; if (!b || out[a.i]) return; var x = +b.left, y = +b.top, bw = +b.right - x, bh = +b.bottom - y; if (![x, y, bw, bh].every(isFinite) || bw < 0.03 || bh < 0.03 || bw > 1.05 || bh > 1.05) return;
              out[a.i] = sizeAt(card, map, [x * map.W, y * map.H, bw * map.W, bh * map.H], page, last); if (b.group === true) out[a.i].c = 1; });
            var left = l.filter(function (a) { return !out[a.i]; }); return left.length && !second ? round(left, true) : out;
          });
      };
      return round(ads, false);
    });
  }
  // a page the reader has just read: its ad blocks take their size here, so a new read is saved with it
  function measureRead(P, blocks, img, pt, page, last) {
    var ads = []; (blocks || []).forEach(function (b, i) { if (b.kind === 'ad' && !b.house) ads.push({ i: i, name: b.advertiser || b.title }); });
    return measure(P, img, pt, page, last, ads).then(function (o) { ads.forEach(function (a) { var b = blocks[a.i], r = o[a.i]; if (r && r.part) { b.kind = 'ad-piece'; b.title = b.advertiser || b.title; } else if (r) { b.adSize = r.z; b.m = r.m; b.bx = r.b.concat([r.v, r.c || 0]); if (r.q) b.q = 1; } else if (saved(P)) b.q = 2; }); }, function () { ads.forEach(function (a) { blocks[a.i].q = 2; }); });
  }
  function onCard(c, k) { return c.sizes.concat(c.premium || []).some(function (x) { return x.k === k; }); }
  function hasAds(r) { var a = (r.counts || {}).ads || {}; return Object.keys(a).some(function (k) { return +a[k] > 0; }); }
  function unsized(P, r) { var c = saved(P), l = (r.counts || {}).adRows; return !!c && hasAds(r) && (!l || l.some(function (x) { return x.q !== 2 && (!fresh(c, x.b) || !onCard(c, x.z)); })); }
  function render(doc, n, wide) {
    return doc.getPage(n).then(function (g) { var v0 = g.getViewport({ scale: 1 }), v = g.getViewport({ scale: wide / v0.width }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height);
      return g.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { return { b64: c.toDataURL('image/jpeg', 0.85).split(',')[1], pt: [v0.width, v0.height] }; }); });
  }
  function openPdf(P, r) { return H.pdfjs().then(function (lib) { return H.pdfGet(readPath(P, r) + '/pdf').then(function (b) { return lib.getDocument({ data: b }).promise; }); }); }
  function readPath(P, r) { return '/vl/prospects/publishers/' + P.id + '/reads/' + r.id; }
  function sizeIssue(P, r, say) {                                                         // the ads of an issue read before the card was there
    var QI = window.QuillIssueReview, card = saved(P), full, doc;
    if (QI.dirty(P.id, r.id)) return Promise.reject(new Error('it has unsaved changes on its review'));
    return H.call(readPath(P, r)).then(function (j) { full = j.read; return openPdf(P, r); }).then(function (d) {
      doc = d; var tiles = full.pieces ? copy(full.pieces) : QI.fromRead(full.items, full.counts), by = {}, last = doc.numPages;
      tiles.forEach(function (x) {
        if (x.k === 'article' && !x.x && x.parts.length === 1 && QI.masthead(x.t)) { x.k = 'other'; x.s = 'Masthead'; return; }
        if (x.k !== 'ad' || x.x || x.h || (fresh(card, x.mv) && onCard(card, x.z))) return; var p = x.parts[0].p;
        if (x.m && !x.b && onCard(card, x.z) && snap(card, x.m[0], x.m[1], p, last).z !== x.z) { x.h = 1; delete x.q; return; }   // chosen by hand on the review
        if (p <= last) (by[p] = by[p] || []).push(x); });
      var pages = Object.keys(by).map(Number), i = 0, done = 0, lane = function () {
        var p = pages[i++]; if (p == null) return Promise.resolve();
        return render(doc, p, 1400).then(function (im) { return measure(P, im.b64, im.pt, p, last, by[p].map(function (x, n) { return { i: n, name: x.t }; })); })
          .then(function (o) { by[p].forEach(function (x, n) { var s = o[n]; if (s && s.part) { x.k = 'other'; x.s = 'Part of another ad'; delete x.q; } else if (s) { x.z = s.z; x.m = s.m; x.b = s.b; x.mv = s.v; if (s.c) x.c = 1; else delete x.c; if (s.q) x.q = 1; else delete x.q; } else x.q = 2; }); say(++done, pages.length); return lane(); });
      };
      return Promise.all([lane(), lane(), lane()]).then(function () {
        var typed = QI.typedOf(full), old = full.counts || {}; Object.keys(typed).forEach(function (k) { if (/^ads\./.test(k)) delete typed[k]; });
        var c = QI.counts(tiles, typed, old); if (old.checked) c.checked = old.checked;
        if (QI.dirty(P.id, r.id)) throw new Error('its review was changed meanwhile');
        return H.call(readPath(P, r) + '/save', { pieces: tiles, counts: c, updatedAt: full.updatedAt || '' });
      });
    }).then(function (j) { H.saved(P, j.read); QI.refresh(P, j.read); if (doc) doc.destroy(); }, function (e) { if (doc) doc.destroy(); throw e; });
  }

  // ── reading the rate page ────────────────────────────────
  function kept(P) { return (H.readsOf(P) || []).filter(function (r) { return r.pdf; }).sort(function (a, b) { return a.month < b.month ? 1 : -1; }); }
  function cardFrom(P) {
    var s = w(P), l = kept(P), r = l.filter(function (x) { return x.id === s.fromId; })[0] || l[0], page = +s.fromPage || 0, doc; if (!r || s.busy) return;
    s.busy = 'Looking for the rate page in ' + name(P, r) + '…'; paint(P);
    openPdf(P, r).then(function (d) { doc = d; return page ? [Math.min(page, d.numPages)] : H.call(readPath(P, r)).then(function (j) {
      var c = []; (j.read.items || []).forEach(function (g) { (g.blocks || []).forEach(function (b) { if (b.kind === 'ad' && b.house) c.push([(/rate|advertis|ad size|sheet/i.test((b.title || '') + ' ' + (b.advertiser || '')) ? 2 : 0) + (/full|half/.test(b.adSize) ? 1 : 0), g.page]); }); });
      var o = []; c.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (x) { if (o.indexOf(x[1]) < 0) o.push(x[1]); }); if (!o.length) throw new Error('the reader found no page where ' + P.name + ' advertises itself. Type the rate page’s number and press Read again'); return o.slice(0, 4); }); })
      .then(function (ps) { return Promise.all(ps.map(function (p) { return render(doc, p, 1800); })).then(function (im) {
        s.busy = 'Reading its sizes and prices…'; paint(P);
        return ask(im.map(function (x) { return pic(x.b64); }).concat([{ type: 'text', text: 'One of these pages of ' + P.name + '’s publication should be its advertising rate sheet: a table of ad sizes and prices. Copy it exactly as printed. Never work out or guess a number.\n' +
          'JSON: {"image":1,"effective":"","unitsPerPage":0,"page":{"w":0,"h":0},"titles":[1],"sizes":[{"name":"","units":0,"dims":[[0,0]],"prices":[0]}],"premium":[{"name":"","place":"front","shape":"wide","dims":[[0,0]],"price":0}],"prepay":[{"months":0,"free":0}]}\n' +
          'image: which picture holds the rate sheet, from 1; 0 when none does. effective: the date the rates start, as printed. unitsPerPage: how many units make a full page when sizes are sold in units, else 0. page: the full-page ad’s width and height in inches. ' +
          'titles: the column headings, as the number of print titles or towns bought together (1, 3, 6…); [1] when there is one price. sizes: one entry for every ad size, with every printed shape in dims as [width, height] in inches, and prices in the same order as titles (null where none is printed). ' +
          'premium: special places sold by themselves (front page, back page, two-page spread) that are not in the size table; place is front, back, spread or other; shape is "wide" for a strip or banner across the page, "box" for a smaller block, "" otherwise; dims is its printed [width, height] in inches. prepay: offers such as "prepay 6 months, get 1 free".' }]), 6000, 'You copy printed rate sheets into JSON. You answer ONLY with JSON, no prose, no code fences.', 'measureModel')
          .then(function (j) { var c = +j.image ? clean(j, { read: r.id, issue: name(P, r), page: ps[Math.min(ps.length, +j.image) - 1] }) : null; if (!c) throw new Error('no rate sheet was found on page ' + ps.join(', ') + '. Type the rate page’s number and press Read again'); ((saved(P) || {}).premium || []).forEach(function (o) { c.premium.forEach(function (x) { if (o.from && x.k === o.k) x.from = o.from; }); }); s.card = c; s.img = im[Math.min(ps.length, +j.image) - 1].b64; H.note('Read the rate card from ' + esc(c.from.issue) + ', page ' + c.from.page + '. Check it against the page below, then Save.'); });
      }); }).catch(function (e) { H.note('Rate card not read: ' + esc(msg(e)) + '.', true); }).then(function () { if (doc) doc.destroy(); s.busy = ''; paint(P); });
  }
  function cardPic(P) {                                                                   // the page the card came from, shown without asking
    var s = w(P), c = working(P); if (s.img || s.imgBusy || !c || !c.from || !c.from.read) return; var r = kept(P).filter(function (x) { return x.id === c.from.read; })[0]; if (!r) return; s.imgBusy = true;
    openPdf(P, r).then(function (d) { return render(d, Math.min(d.numPages, c.from.page), 1800).then(function (im) { d.destroy(); s.img = im.b64; var e = $('qrv-img'); if (e) e.innerHTML = imgHtml(s); }); }).catch(function () {}).then(function () { s.imgBusy = false; });
  }
  function imgHtml(s) { return s.img ? '<img alt="The rate page" src="data:image/jpeg;base64,' + s.img + '">' : ''; }

  // ── finding every title's issues on the website ──────────
  function score(T, words) { var t = H.titleWords(T.name); return t.length ? t.filter(function (x) { return words.indexOf(x) >= 0; }).length / t.length : 0; }
  function best(P, text) {                                                                // the print title some words name, or null when it is not clear
    var ws = H.titleWords(text), l = P.titles.map(function (T) { return [score(T, ws), T]; }).sort(function (a, b) { return b[0] - a[0]; });
    return l[0] && l[0][0] >= 0.6 && (!l[1] || l[1][0] < l[0][0]) ? l[0][1] : null;
  }
  function file(u) { try { return decodeURIComponent(new URL(u).pathname.split('/').pop() || ''); } catch (e) { return ''; } }
  function monthIn(t) { var m = String(t).match(/(20\d\d)[-_. ]?(0[1-9]|1[0-2])(?!\d)/); return m ? m[1] + '-' + m[2] : ''; }
  function find(P) {
    var s = w(P); if (s.found || s.finding || !P.website || !P.titles.length) return; s.finding = true; s.findErr = '';
    var start = /^https?:/i.test(P.website) ? P.website : 'https://' + P.website, host = H.hostOf(start), queue = [[start, 0, null]], seen = {}, read = 0, max = HUB_PAGES + P.titles.length, got = {}; seen[start] = 1;
    var take = function (u, text, T) { var f = file(u), m = monthIn(f) || monthIn(text), t = best(P, f.replace(/[-_.]/g, ' ')) || T; if (m && t) { got[t.id] = got[t.id] || {}; if (!got[t.id][m]) got[t.id][m] = u; } };
    ((P.profile || {}).backIssues || []).forEach(function (b) { if (/\.pdf(\?|$)/i.test(b.url || '')) take(b.url, b.title, null); });
    var step = function () {
      if (!queue.length || read >= max) return Promise.resolve(); queue.sort(function (a, b) { return b[1] - a[1]; }); var q = queue.shift(); read++;
      return H.call('/vl/fetch-page', { url: q[0] }).catch(function (e) { if (read === 1) s.findErr = msg(e); return { links: [] }; }).then(function (pg) {
        (pg.links || []).forEach(function (L) {
          var h = String(L.href || '').split('#')[0]; if (/\.pdf(\?|$)/i.test(h)) return take(h, L.text, q[2]);
          if (seen[h] || H.hostOf(h) !== host || /\.(jpe?g|png|gif|zip)(\?|$)/i.test(h)) return;
          var T = best(P, file(h).replace(/[-_]/g, ' ')) || best(P, L.text), rank = T ? 2 : HUB_RE.test(L.text + ' ' + h) ? 1 : 0; if (rank) { seen[h] = 1; queue.push([h, rank, T]); }
        }); return step();
      });
    };
    Promise.all([step()]).then(function () { s.found = got; }, function (e) { s.findErr = msg(e); }).then(function () { s.finding = false; paint(P); });
  }

  // ── the run: read what is missing, size what has no size ──
  function lookback() { return Math.max(1, Math.min(36, +H.A('lookbackMonths') || 12)); }
  function months(P) {                                                                    // newest first: the look-back, counted from the newest issue known
    var s = w(P), all = {}; (H.readsOf(P) || []).forEach(function (r) { all[r.month] = 1; }); Object.keys(s.found || {}).forEach(function (t) { Object.keys(s.found[t]).forEach(function (m) { all[m] = 1; }); });
    var l = Object.keys(all).sort().reverse(); if (!l.length) return []; var oldest = H.addMonth(l[0], 1 - lookback()); return l.filter(function (m) { return m >= oldest; });
  }
  function missing(P, m) {                                                                // issues on the website that are not read: [{ T, month, url }]
    var s = w(P), have = {}; (H.readsOf(P) || []).forEach(function (r) { [r.month].concat(r.covers || []).forEach(function (x) { have[r.titleId + x] = 1; }); });
    return P.titles.filter(function (T) { return s.found && s.found[T.id] && s.found[T.id][m] && !have[T.id + m]; }).map(function (T) { return { T: T, month: m, url: s.found[T.id][m] }; });
  }
  function isBlank(P, c, x) { return !!c && !!x.q && x.b !== 9 && !onCard(c, x.z) && !keyOf(P, x.a); }   // nothing on the page to point at: no advertiser, no box
  function noSize(P) { var c = saved(P), ms = months(P), n = 0, l = !c ? [] : (H.readsOf(P) || []).filter(function (r) { var k = ms.indexOf(r.month) < 0 || !r.pdf ? 0 : ((r.counts || {}).adRows || []).filter(function (x) { return x.q === 2 && !onCard(c, x.z) && !isBlank(P, c, x); }).length; n += k; return k; }); return { n: n, reads: l }; }
  function toSize(P) { var ms = months(P); return (H.readsOf(P) || []).filter(function (r) { return ms.indexOf(r.month) >= 0 && r.pdf && unsized(P, r); }); }
  function name(P, r) { var T = P.titles.filter(function (x) { return x.id === r.titleId; })[0]; return (T ? T.name : '?') + ' ' + (r.label || H.month(r.month)); }
  function start(P, jobs) {
    var s = w(P); if (s.run || !jobs.length) return; var R = s.run = { of: jobs.length, done: 0, ok: 0, bad: [], now: {}, stop: false }, i = 0, lanes = Math.max(1, Math.min(4, +H.A('issuesAtOnce') || 2)), all = [];
    var lane = function () {
      var j = jobs[i++]; if (!j || R.stop) return Promise.resolve(); var key = i, say = function (t) { R.now[key] = j.label + ': ' + t; band(P); }; say('starting');
      return j.go(say).then(function () { R.ok++; }, function (e) { R.bad.push(j.label + ' (' + msg(e) + ')'); }).then(function () { delete R.now[key]; R.done++; if (H.shown(P)) body(P); if (R.bad.length >= 5 && !R.ok) R.stop = true; return lane(); });
    };
    paint(P); for (var n = 0; n < lanes; n++) all.push(lane());
    Promise.all(all).then(function () { s.run = null; s.bad = R.bad; H.note((R.stop ? 'Stopped. ' : 'Finished. ') + plural(R.ok, 'issue') + ' done' + (R.bad.length ? ', ' + R.bad.length + ' not (listed on Print revenue)' : '') + '.', !!R.bad.length); if (H.shown(P)) paint(P); });
  }
  function readJobs(P, l) { return l.map(function (x) { return { label: x.T.name + ' ' + H.month(x.month), go: function (say) { say('getting its PDF'); return H.pdfFrom(x.url, file(x.url)).then(function (f) { return H.readIssue(P, x.T, x.month, f, say); }); } }; }); }
  function sizeJobs(P, l) { return l.map(function (r) { return { label: name(P, r), go: function (say) { say('opening its PDF'); return sizeIssue(P, r, function (a, b) { say('sized page ' + a + ' of ' + b); }); } }; }); }

  // ── the sums ─────────────────────────────────────────────
  function plain(t) { t = String(t || ''); var s = t.split(NAME_CUT)[0].trim(); return s.length > 2 ? s : t; }   // a name without its tagline
  function norm(t) { return normAll(plain(t)); }
  function rawKey(t) { return 'name:' + String(t || '').toLowerCase().trim(); }
  function nameOf(P, t) { return kindsOf(P)[rawKey(t)] || plain(t); }                      // the name an ad goes by
  function keyOf(P, t) { var n = kindsOf(P)[rawKey(t)]; return n ? normAll(n) || norm(t) : norm(t); }
  function normAll(t) { return String(t || '').toLowerCase().replace(/&/g, ' and ').replace(/[’'.]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(CO_RE, ' ').replace(/\s+/g, ' ').trim(); }
  function sameNames(names, joins) {                                                      // name -> the one it counts under: joined by hand, or the only longer name that starts with it
    var keys = Object.keys(names), to = {}; keys.forEach(function (k) {
      if (joins[k] && joins[k] !== k && names[joins[k]]) { to[k] = joins[k]; return; } if (k.split(' ').length < 2) return;
      var longer = keys.filter(function (x) { return x !== k && x.indexOf(k + ' ') === 0; }), top = longer.filter(function (x) { return !longer.some(function (y) { return y !== x && y.indexOf(x + ' ') === 0; }); }); if (top.length === 1 && joins[k] !== k) to[k] = top[0];
    });
    return function (k) { var n = 0; while (to[k] && n++ < 9) k = to[k]; return k; };
  }
  function low(card) { return ((card && card.prepay) || []).reduce(function (t, x) { return Math.min(t, x.months / (x.months + x.free)); }, 1); }   // HC-P-PV-10: the share left when everyone takes the best prepay offer
  // A full page on a named page (page 3, the back page) is, at the low end, one of the advertiser's full pages: { full, price }, else null.
  function spot(card, k) {
    var x = (card.premium || []).filter(function (p) { return p.k === k && (p.place === 'back' || /page\s*\d/i.test(p.name)) && p.place !== 'front' && p.place !== 'spread'; })[0]; if (!x) return null;
    var full = card.sizes[card.sizes.length - 1]; return { full: full.k, price: x.price };
  }
  function sums(P) {
    var card = saved(P), ms = months(P), s = w(P), kinds = kindsOf(P), lo = low(card), reads = (H.readsOf(P) || []).filter(function (r) { return ms.indexOf(r.month) >= 0; }), names = {}, vote = {}, out = { months: [], advs: [], group: 0, total: 0, lowTotal: 0, none: 0, low: lo, places: {}, at: {}, raw: {}, fresh: {}, reads: reads.length, confirmed: reads.filter(function (r) { return r.confirmedAt; }).length, expected: 0 };
    reads.forEach(function (r, ri) { ((r.counts || {}).adRows || []).forEach(function (x, xi) { var k = keyOf(P, x.a); if (k) { (out.raw[k] = out.raw[k] || {})[x.a] = 1; if (!kinds[rawKey(x.a)]) out.fresh[x.a] = 1; names[k] = names[k] || {}; (out.at[k] = out.at[k] || []).push({ r: r, i: xi, p: x.p, z: x.z }); vote[k] = (vote[k] || 0) + (x.c ? 1 : -1); var pl = nameOf(P, x.a); names[k][pl] = (names[k][pl] || 0) + 1; (out.places[k] = out.places[k] || []).push((ri + 1) + '.' + x.p); } }); });
    var root = sameNames(names, joinsOf(P)), said = function (k) { var o = names[k] || {}, l = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); return l[0] || k; }, A = {}, V = {}; Object.keys(vote).forEach(function (k) { var r = root(k); V[r] = (V[r] || 0) + vote[k]; });
    var kindOf = function (adv, x) { return kinds[adv] || ((adv in V ? V[adv] >= 0 : x.c) ? 'group' : 'biz'); }; out.root = root; out.said = said; out.names = names;
    var sz = {}, lastOf = {}; if (card) reads.forEach(function (r) { ((r.counts || {}).adRows || []).forEach(function (x) { lastOf[r.id] = Math.max(lastOf[r.id] || 0, x.p); var k = keyOf(P, x.a), sp = spot(card, x.z), z = sp ? sp.full : x.z; if (k && card.sizes.some(function (c) { return c.k === z; })) { k = root(k); sz[k] = sz[k] || {}; sz[k][z] = (sz[k][z] || 0) + 1; } }); });
    var usualOf = function (adv, r, p) {                                                  // the size an advertiser buys most, for an ad that could not be measured; '' when none is known
      var o = sz[adv] || {}, z = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0] || '', full = card.sizes[card.sizes.length - 1].k, h = z === full ? fullAt(card, p, lastOf[r.id]) : null; return h ? h.k : z; };
    ms.forEach(function (m) {
      var R = reads.filter(function (r) { return r.month === m; }), at = reads.filter(function (r) { return r.month === m || (r.covers || []).indexOf(m) >= 0; }), buys = {}, M = { odd: [], m: m, read: at.length, ads: 0, unsized: 0, untried: 0, money: 0, low: 0, group: 0, own: 0, lines: [], none: [], rows: [], advs: {} };
      M.of = Math.max(M.read, s.found && Object.keys(s.found).length ? P.titles.filter(function (T) { return (s.found[T.id] || {})[m] || at.some(function (r) { return r.titleId === T.id; }); }).length : P.titles.length); out.expected += M.of; M.whole = M.read >= M.of;
      R.forEach(function (r) {
        var rows = (r.counts || {}).adRows, seen = {}, ads = []; if (!rows) { var a = (r.counts || {}).ads || {}, t = Object.keys(a).reduce(function (n, k) { return n + (+a[k] || 0); }, 0); M.ads += t; M.unsized += t; M.untried += t; return; }
        rows.forEach(function (x, i) {
          if (isBlank(P, card, x)) { M.rows.push({ r: r, i: i, a: x.a, p: x.p, z: '', q: x.q, adv: '', k: '', kd: 'biz', blank: 1 }); return; }
          M.ads++; if (!fresh(card, x.b) && x.q !== 2) M.untried++; var k = keyOf(P, x.a), adv = k ? root(k) : 'no name ' + r.id + i, kd = kindOf(adv, x), row = { r: r, i: i, a: x.a, p: x.p, z: x.z, q: x.q, h: x.b === 9, adv: adv, k: k, kd: kd }; M.rows.push(row);
          if (card && x.q && k && !onCard(card, x.z)) { var uz = usualOf(adv, r, x.p); if (uz) { row.z = uz; row.u = 1; ads.push(row); return; } }
          if (!card || !onCard(card, x.z)) { row.z = ''; M.unsized++; if (kd !== 'own') M.none.push(row); return; }
          ads.push(row);
        });
        ads.forEach(function (x) {
          if (x.kd === 'own') { M.own++; }
          var sp = spot(card, x.z); if (sp && early(card, x.z, x.p, r.month)) { x.z = sp.full; sp = null; }
          var z = sp ? sp.full : x.z, key = x.adv + '|' + z; seen[key] = (seen[key] || 0) + 1; var id = key + '|' + seen[key], b = buys[id] = buys[id] || { adv: x.adv, z: z, titles: [], spots: {}, placed: 0, at: 0, kind: x.kd, unnamed: !x.k };
          b.titles.push(r.titleId); if (sp) { b.spots[x.z] = (b.spots[x.z] || 0) + 1; b.placed++; b.at += sp.price; }
        });
      });
      var us = {}; M.rows.forEach(function (x) { if (x.k && x.kd !== 'own' && card.sizes.some(function (z) { return z.k === x.z; })) (us[x.adv] = us[x.adv] || []).push(x); });
      M.odd = []; Object.keys(us).forEach(function (a) { var n = {}, l = us[a]; l.forEach(function (x) { n[x.z] = (n[x.z] || 0) + 1; }); var top = Object.keys(n).sort(function (p, q) { return n[q] - n[p]; })[0]; if (n[top] >= USUAL[0] && n[top] / l.length >= USUAL[1]) l.forEach(function (x) { if (x.z !== top && !x.h) M.odd.push({ x: x, usual: top, of: n[top] }); }); });
      Object.keys(buys).forEach(function (k) {
        var b = buys[k], base = cost(card, b.z, b.titles.length); if (base == null) { M.unsized += b.titles.length; return; } b.price = b.placed ? b.at + (b.titles.length > b.placed ? cost(card, b.z, b.titles.length - b.placed) : 0) : base; b.low = Math.min(base, b.price) * lo; b.name = b.unnamed ? 'No name read' : said(b.adv);
        var a = A[b.adv] = A[b.adv] || { kind: b.kind, key: b.adv, name: b.name, unnamed: b.unnamed, months: {}, most: 0, z: {}, total: 0 }; a.months[m] = 1; a.most = Math.max(a.most, b.titles.length); a.z[b.z] = 1; Object.keys(b.spots).forEach(function (q) { a.z[q] = 1; }); a.total += b.price;
        if (b.kind === 'own') return; M.lines.push(b); M.advs[b.adv] = 1; if (b.kind === 'group') M.group += b.price; else { M.money += b.price; M.low += b.low; }
      });
      M.lines.sort(function (a, b) { return b.price - a.price || (a.name < b.name ? -1 : 1); }); M.advs = Object.keys(M.advs).length; out.total += M.money; out.lowTotal += M.low; out.group += M.group; out.none += M.none.length; out.months.push(M);
    });
    out.advs = Object.keys(A).map(function (k) { return A[k]; }).sort(function (a, b) { return b.total - a.total; });
    out.whole = out.months.filter(function (M) { return M.whole && !M.untried && M.ads; }); return out;
  }
  // The AI proposes which names are one advertiser and what kind each is. It fills in the page as unsaved changes; hand choices stay.
  function byHand(P) { var j = joinsOf(P), k = kindsOf(P), o = {}; Object.keys(j).forEach(function (x) { if (k['join:' + x] === 'hand') o[x] = j[x]; }); return o; }
  function shareWord(a, b) { var w1 = a.split(' ').filter(function (x) { return x.length > 3 && !COMMON.test(x); }), w2 = b.split(' '); return w1.some(function (x) { return w2.indexOf(x) >= 0; }); }
  function cleanNames(P) {                                                                // every name not seen before -> its standard form, as unsaved changes; -> joins to ask about
    var s = w(P), S = sums(P), raws = Object.keys(S.fresh), known = {}, got = {}, i = 0, SIZE = 70; if (!raws.length) return Promise.resolve({});
    var k0 = kindsOf(P); Object.keys(k0).forEach(function (k) { if (/^name:/.test(k)) known[k0[k]] = 1; });
    var tidy = function (t) { return String(t || '').replace(/\s+[-–—|]\s+/g, ' / ').replace(/\s*[:(].*$/, '').replace(/\s+/g, ' ').trim().slice(0, 80); }, low1 = function (t) { return String(t || '').toLowerCase().trim(); };
    var next = function () {
      var l = raws.slice(i, i + SIZE); if (!l.length) return Promise.resolve(); s.matching = 'Naming ' + Math.min(raws.length, i + SIZE) + ' of ' + raws.length + '…'; i += SIZE; paint(P);
      return ask([{ type: 'text', text: 'These advertiser names were read by a machine from print ads. Give each advertiser one standard name.\n' + l.map(function (t, n) { return (n + 1) + ': ' + t; }).join('\n') + '\n' +
        'Rules:\n1. A business or group: its own name, without taglines, offers, events or descriptions.\n2. Real estate: the agent or team first, then the brokerage: "Jane Smith / Acme Realty". Several agents: "Jane Smith & Ann Lee / Acme Realty". Each agent is a separate advertiser, so never drop the agent. Give the brokerage alone only when no person or team is there. Do the same for a named local agent of an insurance or finance brand.\n' +
        '3. When the text is an ad’s headline or slogan, give who placed the ad if the text or another name in these lists shows it. If nothing shows it, keep the text.\n4. The same advertiser gets exactly the same name every time. Use only what is written here: do not add or guess.\n5. No dash, colon or brackets in the name.\n' +
        (Object.keys(known).length ? 'Names already in use. Copy one exactly when it is the same advertiser:\n' + Object.keys(known).join('\n') + '\n' : '') + 'Answer ONLY with JSON, one entry for each line, read being the line copied: {"names":[{"n":1,"read":"","name":""}]}' }], 8000, 'You standardise advertiser names. You answer ONLY with JSON, no prose, no code fences.', 'measureModel').then(function (j) {
          (j.names || []).forEach(function (x) { var t = l[+x.n - 1], nm = tidy(x.name); if (low1(t) !== low1(x.read)) t = l.filter(function (y) { return low1(y) === low1(x.read); })[0]; if (t && nm && normAll(nm)) { got[t] = nm; known[nm] = 1; } }); return next(); });
    };
    return next().then(function () {
      var ks = copy(k0), js = copy(joinsOf(P)), hand = byHand(P), moved = {}, prop = {}; raws.forEach(function (t) {
        var o = keyOf(P, t), nm = got[t]; if (!nm) return; var nk = normAll(nm); if (nk !== o && !shareWord(normAll(t), nk) && normAll(t).indexOf(nk) < 0) { prop[o] = nk; nm = plain(t); nk = normAll(nm); }
        ks[rawKey(t)] = nm; (moved[o] = moved[o] || {})[nk] = 1; if (ks[o] && !ks[nk]) ks[nk] = ks[o]; });
      var one = function (o) { var l = Object.keys(moved[o] || {}); return l.length === 1 ? l[0] : l.length ? '' : o; };                   // what was joined or kept apart by hand stays so under the new names
      Object.keys(hand).forEach(function (o) { var a = one(o), b = one(hand[o]); if (!a || !b || (a === o && b === hand[o])) return; delete js[o]; delete ks['join:' + o]; if (a === b && hand[o] !== o) return; js[a] = b; ks['join:' + a] = 'hand'; });
      s.kinds = ks; s.joins = js; return prop;
    });
  }
  function matchNames(P) {
    var s = w(P), k1 = s.kinds, j1 = s.joins; if (s.matching) return; s.matching = 'Naming…'; paint(P);
    cleanNames(P).then(function (prop) { s.matching = ''; return groupNames(P, prop); }).catch(function (e) { s.kinds = k1; s.joins = j1; H.note('Names not matched: ' + esc(msg(e)) + '.', true); }).then(function () { s.matching = ''; paint(P); });
  }
  function rename(P, k, t) {                                                              // the name of one advertiser, typed on To check
    var s = w(P), S = sums(P), nk = normAll(t = String(t || '').replace(/\s+/g, ' ').trim().slice(0, 80)), k0 = (P.profile && P.profile.adKinds) || {}; if (!nk || !S.raw[k]) return;
    var was = (s.was = s.was || {})[k] || S.said(k), ks = copy(kindsOf(P)), js = copy(joinsOf(P)), ap = s.apart = s.apart || {}, mv = function (o, a) { if (nk !== a && o[a] !== undefined) { if (o[nk] === undefined) o[nk] = o[a]; delete o[a]; } };
    Object.keys(S.raw[k]).forEach(function (r) { if (t === plain(r) && !k0[rawKey(r)]) delete ks[rawKey(r)]; else ks[rawKey(r)] = t; });
    if (nk !== k) { Object.keys(js).forEach(function (x) { if (js[x] === k) js[x] = nk; }); mv(js, k); if (ks['join:' + k]) { ks['join:' + nk] = ks['join:' + k]; delete ks['join:' + k]; } if (ks[k] && !ks[nk]) ks[nk] = ks[k];
      ['maybe:'].forEach(function (p) { mv(ks, p + k); if (ks[p + k]) { ks[p + nk] = ks[p + k]; delete ks[p + k]; } Object.keys(ks).forEach(function (x) { if (x.indexOf(p) === 0 && ks[x] === k) ks[x] = nk; }); });
      if (ap[k]) { ap[nk] = ap[k]; delete ap[k]; } Object.keys(ap).forEach(function (x) { if (ap[x].root === k) ap[x].root = nk; if (ap[x].was === k) ap[x].was = nk; }); if (js[nk] === nk && ks['join:' + nk] !== 'hand') delete js[nk]; }
    delete s.was[k]; if (t !== was) s.was[nk] = was; s.kinds = ks; s.joins = js; if (nk !== k) (s.moved = s.moved || {})[k] = nk;
  }
  function groupNames(P, prop) {
    var s = w(P), sv = copy(kindsOf(P)), js = byHand(P), old = s.joins; Object.keys(prop).forEach(function (k) { if (!js[k]) js[k] = prop[k]; }); s.joins = js; var S = sums(P); s.joins = old;       // start from the names as read, plus joins made by hand
    var l = S.advs.filter(function (a) { return !a.unnamed; }); if (!l.length) return; s.matching = 'Matching…'; paint(P);
    var on = {}, find = {}; Object.keys(S.places).forEach(function (k) { var r = S.root(k); on[r] = (on[r] || []).concat(S.places[k]); }); l.forEach(function (a) { var n = normAll(a.name); if (!find[n]) find[n] = a.key; });
    var key = function (n) { n = normAll(n); return find[n] || (on[n] ? n : ''); }, name = function (k) { return S.said(k); }, sys = 'You sort lists of advertisers. You answer ONLY with JSON, no prose, no code fences.';
    var met = function (a, b) { return (on[a] || []).some(function (x) { return (on[b] || []).indexOf(x) >= 0; }); };
    return ask([{ type: 'text', text: 'Below are the advertisers found in the print papers of ' + P.name + (P.website ? ' (' + P.website + ')' : '') + '. The names were read from ads by a machine, so one advertiser can appear under several names. After each name: how many ads, and some of the pages it was on, as issue.page.\n' +
      l.map(function (a) { var o = on[a.key] || []; return a.name + ' [' + o.length + ' ads; ' + o.slice(0, 8).join(' ') + ']'; }).join('\n') + '\n' +
      'Give three lists, copying the names exactly.\nsame: groups of names that are ONE advertiser: different wordings or spellings of its name, its tagline, or its ad’s headline read as a name. All names of one casting call or one event are one advertiser. Two names on the same issue.page are two different ads side by side, so they are nearly always two different advertisers: never join them because they appear together. A real estate name is written agent / brokerage: a different agent is a different advertiser. Do NOT join different agents or offices of one real estate brand, different businesses of one trade, or different properties of one owner. When you are not sure, leave them apart.\n' +
      'community: names that are a town, public department, school, library, church, religious festival, charity, civic or service club, veterans’ or police association, or non-profit arts group.\n' +
      'own: names that are ' + P.name + ' itself, its own products or its own websites. Only when you are sure.\n' +
      'Answer ONLY with JSON: {"same":[["",""]],"community":[""],"own":[""]}' }], 8000, sys, 'measureModel').then(function (j) {
        var pairs = [], used = {}, apart = 0;
        (j.same || []).forEach(function (g) { g = (Array.isArray(g) ? g : []).map(key).filter(function (k, x, a) { return k && !used[k] && !js[k] && a.indexOf(k) === x; }); if (g.length < 2) return; g.sort(function (a, b) { return on[b].length - on[a].length; });
          g.slice(1).forEach(function (k) { if (met(k, g[0]) && !shareWord(k, g[0])) { apart++; return; } used[k] = 1; pairs.push([k, g[0]]); }); used[g[0]] = 1; });
        var check = !pairs.length ? Promise.resolve({ wrong: [] }) : ask([{ type: 'text', text: 'Someone proposed that the first name in each line is the same advertiser as the second. The names were read from print ads by a machine.\n' + pairs.map(function (p) { return name(p[0]) + ' = ' + name(p[1]); }).join('\n') + '\n' +
          'Which lines are wrong or doubtful? A line is right only when both names clearly point to one advertiser: the same business name, spelling or event, or one is plainly the headline or tagline of the other’s ad. Two different business names are wrong, even in one trade, and so are two different agents of one brand. Give the FIRST name of every wrong or doubtful line, copied exactly.\nAnswer ONLY with JSON: {"wrong":[""]}' }], 4000, sys, 'measureModel');
        return check.then(function (c) {
          var bad = {}; (c.wrong || []).forEach(function (n) { bad[key(n)] = 1; }); pairs.forEach(function (p) { if (bad[p[0]]) apart++; else js[p[0]] = p[1]; });
          Object.keys(sv).forEach(function (k) { if (/^maybe:/.test(k)) delete sv[k]; }); pairs.forEach(function (p) { if (bad[p[0]]) sv['maybe:' + p[0]] = p[1]; });
          var ks = sv, m = 0, n = pairs.filter(function (p) { return js[p[0]]; }).length, top = function (k) { var c2 = 0; while (js[k] && c2++ < 9) k = js[k]; return k; };
          [['community', 'group'], ['own', 'own']].forEach(function (t) { (j[t[0]] || []).forEach(function (x) { var k = key(x); if (!k) return; k = top(k); if (!ks[k]) { ks[k] = t[1]; m++; } }); });
          s.joins = js; s.kinds = ks; s.apart = {}; s.seg = 'names'; H.note(plural(n, 'name') + ' joined' + (apart ? ', ' + plural(apart, 'doubtful one') + ' left apart' : '') + ', ' + plural(m, 'advertiser') + ' marked. Save, then look at the ads below.');
        });
      });
  }
  function csv(P, m) {                                                                    // one month, every ad, as a file
    var card = saved(P), S = sums(P), M = S.months.filter(function (x) { return x.m === m; })[0]; if (!M) return; var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1") + '"'; }, ti = {}; P.titles.forEach(function (T) { ti[T.id] = T.name; });
    var L = [['Print title', 'Page', 'Name read', 'Counts under', 'Counts as', 'Size', 'Note']].concat(M.rows.map(function (x) { return [ti[x.r.titleId], x.p, x.a, x.k ? S.said(x.adv) : '', KINDS[x.kd], x.z ? sizeWord(card, x.z) : 'No size', [x.blank ? 'No name and no box: not counted' : x.u ? 'Its usual size, not measured' : x.q ? 'Closest size' : '', M.odd.some(function (o) { return o.x === x; }) ? 'not its usual size' : ''].filter(Boolean).join(', ')]; }));
    L = L.concat([[], ['Advertiser', 'Counts as', 'Size', 'Titles', 'On a named page', 'Low', 'High']], M.lines.map(function (b) { return [b.name, KINDS[b.kind], sizeWord(card, b.z), b.titles.length, Object.keys(b.spots).reduce(function (n, k) { return n + b.spots[k]; }, 0) || '', b.kind === 'group' ? '' : Math.round(b.low), Math.round(b.price)]; }));
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + L.map(function (r) { return r.map(q).join(','); }).join('\r\n')], { type: 'text/csv' })); a.download = (P.name + ' print revenue ' + m).replace(/[^\w .-]+/g, '') + '.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }

  // ── drawing ──────────────────────────────────────────────
  function html(P) {
    var s = w(P); s.P = P; if (!H.readsOf(P)) return '<div class="qpr-scmsg">Loading…</div>'; find(P); Promise.resolve().then(function () { sortTables(P); }); setTimeout(function () { watch(P); }, 0); if (!s.view) s.view = saved(P) || !kept(P).length ? 'rev' : 'card';
    return '<div class="qrv" id="qrv"><div class="qrv-top"><span class="qrv-seg">' + (saved(P) ? [['rev', 'Revenue'], ['check', 'To check'], ['card', 'Rate card']] : [['rev', 'Revenue'], ['card', 'Rate card']]).map(function (o) { return '<button type="button" class="' + (s.view === o[0] ? 'on' : '') + '" aria-pressed="' + (s.view === o[0]) + '" data-qrv="view" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</span></div>' +
      '<div id="qrv-body">' + (s.view === 'card' ? cardHtml(P) : s.view === 'check' && saved(P) ? checkHtml(P) : revHtml(P)) + '</div></div><div id="qrv-rail">' + rail(P) + '</div>';
  }
  function paint(P) { if (H.shown(P)) H.paint(); }
  function again(P) { w(P).moved = null; var e = $('qrv-body'), r = $('qrv-rail'); if (e) e.innerHTML = checkHtml(P); if (r) r.innerHTML = rail(P); watch(P); }   // To check, in place: the page does not jump
  function body(P) { var s = w(P), e = $('qrv-body'); if (e && s.view === 'rev' && !(e.contains(document.activeElement) && document.activeElement.tagName === 'SELECT')) e.innerHTML = revHtml(P); sortTables(P); if (s.adv) watch(P); }
  function band(P) { var e = $('qrv-band'); if (e && H.shown(P)) e.innerHTML = bandIn(P); }
  function bandIn(P) {
    var s = w(P), R = s.run; if (R) return '<div class="qrv-bandin"><div class="qrv-bt"><b>' + R.done + ' of ' + plural(R.of, 'issue') + ' done</b><span class="qrv-bar"><i style="width:' + Math.round(R.done / R.of * 100) + '%"></i></span><button type="button" class="qpf-btn ghost" data-qrv="stop"' + (R.stop ? ' disabled' : '') + '>' + (R.stop ? 'Stopping…' : 'Stop') + '</button></div>' +
      Object.keys(R.now).map(function (k) { return '<span>' + esc(R.now[k]) + '</span>'; }).join('') + '<span>Keep this browser tab open. If it stops, press the button again: finished issues are not read twice.</span></div>';
    if (s.finding) return '<div class="qrv-bandin"><b>Looking for the issues of all ' + plural(P.titles.length, 'print title') + ' on the website…</b></div>'; var h = '', z = saved(P) ? toSize(P) : [];
    var nf = noFront(saved(P)); if (nf.length) h += '<div class="qrv-bandin bad"><div class="qrv-bt"><span><b>The rate card has no size for ' + nf.map(function (x) { return esc(x.name); }).join(' and ') + '.</b> Without it, page 1 ads can get the wrong price. Read the rate page again or type the size in, then Save.</span><button type="button" class="qpf-btn" data-qrv="view" data-v="card">Go to the rate card</button></div></div>';
    else if (z.length) h += '<div class="qrv-bandin"><div class="qrv-bt"><span><b>' + plural(z.length, 'issue') + '</b> ' + (z.length === 1 ? 'needs its' : 'need their') + ' ads measured. Sizes you chose by hand are kept.</span><button type="button" class="qpf-btn" data-qrv="size">Measure the ads in ' + plural(z.length, 'issue') + '</button></div></div>';
    var t2 = noSize(P); if (!nf.length && !z.length && t2.n) h += '<div class="qrv-bandin"><div class="qrv-bt"><span><b>' + plural(t2.n, 'ad') + ' could not be measured</b> and ' + (t2.n === 1 ? 'is' : 'are') + ' not in the totals. Open the month to see which.</span><button type="button" class="qpf-btn" data-qrv="again">Try ' + (t2.n === 1 ? 'it' : 'them') + ' again</button></div></div>';
    if (s.bad.length) h += '<div class="qrv-bandin bad"><b>' + plural(s.bad.length, 'issue') + ' not done</b>' + s.bad.slice(0, 12).map(function (b) { return '<span>' + esc(b) + '</span>'; }).join('') + (s.bad.length > 12 ? '<span>and ' + (s.bad.length - 12) + ' more</span>' : '') + '</div>';
    if (s.findErr) h += '<div class="qrv-bandin bad"><b>The publisher’s website could not be read</b><span>' + esc(s.findErr) + '</span></div>'; return h;
  }
  function th(l, n) { return '<th class="ixtb-h' + (n ? ' ixtb-num' : '') + '">' + (l ? '<button type="button" class="ixtb-sort" data-qrv="sort" data-v="§§">' + l + '<span class="ixtb-arrow" aria-hidden="true"></span></button>' : '') + '</th>'; }
  function td(h, n, v) { return '<td class="ixtb-c' + (n ? ' ixtb-num' : '') + '"' + (v !== undefined ? ' data-s="' + esc(String(v)) + '"' : '') + '>' + h + '</td>'; }   // v = what it sorts by, when that is not its text
  function table(id, heads, rows, cls) { var i = 0; heads = heads.replace(/<th |§§/g, function (m) { return m === '§§' ? id + '|' + (i - 1) : (i++, m); }); return '<div class="ix-table-wrap ix-own qrv-t ' + (cls || '') + '"><div class="ix-table-box"><div class="ixtb-scroll"><table class="ix-table" data-qrv-t="' + id + '"><thead><tr>' + heads + '</tr></thead><tbody>' + rows + '</tbody></table></div></div></div>'; }
  function sizeRank(c, k) { var i = -1; c.sizes.forEach(function (x, n) { if (x.k === k) i = n; }); (c.premium || []).forEach(function (x, n) { if (x.k === k) i = 100 + n; }); return i; }   // smallest to largest, then the special places
  function cellVal(c) {
    if (!c) return ''; if (c.hasAttribute('data-s')) return c.getAttribute('data-s'); var f = c.querySelector('select,input'); if (f) { var t = f.tagName === 'SELECT' ? (f.value ? f.options[f.selectedIndex].text : '') : f.value; return t.trim(); }
    return (c.querySelector('b') || c).textContent.trim().replace(/^—$/, '');
  }
  function sortTables(P) {                                                                // puts every table on show in the order its headers were clicked
    var by = w(P).sort || {}; [].forEach.call(document.querySelectorAll('#qrv table[data-qrv-t]'), function (t) {
      var o = by[t.getAttribute('data-qrv-t')]; if (!o) return; var body = t.tBodies[0], g = [], num = true; [].forEach.call(body.rows, function (r) { if (r.classList.contains('qrv-det') && g.length) g[g.length - 1].rows.push(r); else g.push({ rows: [r], v: cellVal(r.cells[o.i]) }); });
      g.forEach(function (x, i) { x.at = i; x.n = parseFloat(x.v.replace(/^\$/, '').replace(/,/g, '')); if (x.v && !/^[$\d.,-]/.test(x.v)) num = false; }); if (num) g.forEach(function (x) { if (isNaN(x.n)) x.v = ''; });
      if (!o.dir) o.dir = num ? -1 : 1;                                                     // first click: numbers from the largest, names from A
      g.sort(function (a, b) { if (!a.v !== !b.v) return a.v ? -1 : 1; return (num ? a.n - b.n : a.v.localeCompare(b.v, undefined, { numeric: true, sensitivity: 'base' })) * o.dir || a.at - b.at; }); g.forEach(function (x) { x.rows.forEach(function (r) { body.appendChild(r); }); });
      [].forEach.call(t.tHead.rows[0].cells, function (c, i) { var a = c.querySelector('.ixtb-arrow'); if (!a) return; a.textContent = i === o.i ? (o.dir < 0 ? '▼' : '▲') : ''; c.setAttribute('aria-sort', i === o.i ? (o.dir < 0 ? 'descending' : 'ascending') : 'none'); });
    });
  }
  function revHtml(P) {
    var s = w(P), card = saved(P), S = sums(P), h = '', off = s.run ? ' disabled' : '';
    if (!card) h += '<div class="qrv-bandin"><div class="qrv-bt"><span><b>No rate card yet.</b> Sizes and prices come from it.</span>' + (kept(P).length ? '<button type="button" class="qpf-btn" data-qrv="view" data-v="card">Go to the rate card</button>' : '<span>Read an issue first, then read its rate page.</span>') + '</div></div>';
    var full = S.whole.length, mean = function (k) { return S.whole.reduce(function (t, M) { return t + M[k]; }, 0) / full; }, range = function (l, v) { l = Math.round(l); v = Math.round(v); return l < v ? usd(l) + ' to ' + usd(v) : usd(v); }, tile = function (l, v, n) { return '<div class="qrv-tile"><span>' + l + '</span><b>' + v + '</b><small>' + n + '</small></div>'; };
    var best = ((card && card.prepay) || []).filter(function (x) { return x.months / (x.months + x.free) === S.low; })[0];
    if (card) h += '<div class="qrv-tiles">' + tile('Businesses, an average month', full ? range(mean('low'), mean('money')) : '—', full ? 'from ' + plural(full, 'complete month') + ', all titles' : 'needs one month with every title read') +
      tile('Community groups, an average month', full ? usd(mean('group')) : '—', 'Towns, schools, churches, charities, arts. Not in the range: the page does not show who paid') +
      tile('Businesses, all read so far', range(S.lowTotal, S.total), S.months.filter(function (M) { return M.ads; }).length + ' of ' + plural(S.months.length, 'month') + ' in it' + (S.group ? '. Community groups: ' + usd(S.group) : '')) +
      tile('Issues read', n0(S.reads) + ' of ' + n0(S.expected), plural(S.confirmed, 'issue') + ' confirmed by you') + '</div>';
    h += '<div id="qrv-band">' + bandIn(P) + '</div>';
    if (card) { var tc = todo(P, S); if (tc.biz) h += '<div class="qrv-bandin"><div class="qrv-bt"><span><b>' + plural(tc.biz, 'question') + ' for you</b> on names and sizes, each with its ads.</span><button type="button" class="qpf-btn" data-qrv="view" data-v="check">See the ads</button></div></div>'; }
    var miss = S.months.map(function (M) { return missing(P, M.m); }), all = miss.reduce(function (t, l) { return t + l.length; }, 0);
    if (card) h += histHtml(P, S, card);
    if (S.months.length) h += '<div class="qrv-h"><h3>By month</h3><span>High: the rate card as printed, with the discount for several titles. Special places have no such discount.' + (best ? ' Low: page 3 and the back page get it too, and every business prepaid (pay ' + best.months + ' months, get ' + best.free + ' free).' : '') + ' What each one really paid is not printed.</span>' + (all && !s.run ? '<a class="qpr-lk" data-qrv="all">' + (s.sure ? 'This has the AI read every page of ' + plural(all, 'issue') + '. Click again to start' : 'Read all ' + plural(all, 'missing issue')) + '</a>' : '') + '</div>' +
      table('months', th('Month') + th('Titles read', 1) + th('Ads', 1) + th('No size yet', 1) + th('Advertisers', 1) + th('Businesses', 1) + th('Community groups', 1) + th('') + th(''), S.months.map(function (M, i) {
        var o = s.month === M.m, n = miss[i].length; return '<tr class="ixtb-row' + (o ? ' ixtb-open' : '') + '" data-qrv="month" data-v="' + M.m + '">' + td('<b>' + esc(H.month(M.m)) + '</b>', 0, M.m.replace('-', '')) + td(M.read + ' of ' + M.of, 1) + td(n0(M.ads), 1) + td(M.unsized ? n0(M.unsized) : '', 1) + td(card ? n0(M.advs) : '—', 1) +
          td(card && M.money ? '<b>' + range(M.low, M.money) + '</b>' + (M.whole ? '' : '<small>partial</small>') : '—', 1) + td(card && M.group ? usd(M.group) : '—', 1) + td(n ? '<button type="button" class="qpf-btn ghost qrv-go" data-qrv="read" data-v="' + M.m + '"' + off + '>Read ' + plural(n, 'issue') + '</button>' : '') + '<td class="ixtb-cv"><button type="button" class="qrv-chev" aria-label="' + (o ? 'Close' : 'Open') + ' ' + esc(H.month(M.m)) + '" aria-expanded="' + o + '"><span class="ixtb-chev">⌄</span></button></td></tr>' +
          (o ? '<tr class="qrv-det"><td colspan="9">' + (M.lines.length ? [['Businesses', false], ['Community groups', true]].map(function (g) {
            var l = M.lines.filter(function (b) { return (b.kind === 'group') === g[1]; }), v = g[1] ? M.group : M.money; return l.length ? '<div class="qrv-h"><h3>' + g[0] + '</h3><span>' + (g[1] ? usd(v) : range(M.low, v)) + '</span>' + (g[1] ? '' : '<a class="qpr-lk" data-qrv="csv" data-v="' + M.m + '">Download ' + esc(H.month(M.m)) + '</a>') + '</div>' +
              table(g[1] ? 'group' : 'biz', th('Advertiser') + th('Size') + th('Titles', 1) + th('One title', 1) + th('This buy', 1), l.map(function (b) { return '<tr>' + td(esc(b.name)) + td(esc(sizeWord(card, b.z)) + Object.keys(b.spots).map(function (k) { return '<small>' + (b.titles.length > 1 ? n0(b.spots[k]) + ' on ' : 'on ') + esc(sizeWord(card, k).toLowerCase()) + ', ' + usd(cost(card, k, 1)) + (b.titles.length > 1 ? ' each' : '') + '</small>'; }).join(''), 0, sizeRank(card, b.z)) + td(n0(b.titles.length), 1) + td(usd(cost(card, b.z, 1)), 1) + td('<b>' + usd(b.price) + '</b>', 1) + '</tr>'; }).join(''), 'in') : ''; }).join('') : '<span>No ads with a size and price in this month yet.</span>') +
            (M.own ? '<div class="qrv-foot">' + plural(M.own, 'ad') + ' of ' + esc(P.name) + '’s own, not counted.</div>' : '') +
            (M.none.length ? '<div class="qrv-h"><h3>No size yet</h3><span>Not in the totals</span></div>' + table('none', th('Advertiser') + th('Print title') + th('Page', 1), M.none.map(function (x) { var T = P.titles.filter(function (t) { return t.id === x.r.titleId; })[0]; return '<tr>' + td(esc(x.a || 'No name read')) + td(esc(T ? T.name : '')) + td(x.p, 1) + '</tr>'; }).join(''), 'in') : '') + '</td></tr>' : '');
      }).join(''));
    else if (!s.finding) h += '<div class="qpr-povs">No issues yet, and none were found on the website. Add one on the Content tab.</div>';
    if (card && S.advs.length) {
      var kj = kindsOf(P), ks0 = (P.profile && P.profile.adKinds) || {}, j = joinsOf(P), sv = (P.profile && P.profile.adJoins) || {}, l = S.advs;
      var nb = l.filter(function (a) { return a.kind === 'biz' && !a.unnamed; }).length, ng = l.filter(function (a) { return a.kind === 'group' && !a.unnamed; }).length; h += '<div class="qrv-h"><h3>Advertisers</h3><span><b>' + n0(nb) + (nb === 1 ? ' business' : ' businesses') + ' and ' + plural(ng, 'community group') + '</b> in ' + plural(S.months.filter(function (M) { return M.ads; }).length, 'month') + '. The same business under two names misses its discount. Click a name to see its ads. Choose the name it belongs to in the last column. It changes nothing until you Save.</span></div>' +
        table('advs', th('Advertiser') + th('Months', 1) + th('Most titles', 1) + th('Sizes') + th('Total', 1) + th('Counts as') + th('Same business as'), l.map(function (a) {
          var on = s.adv === a.key; return '<tr' + (on ? ' class="ixtb-open"' : '') + '>' + td('<button type="button" class="qrv-adv" data-qrv="adv" data-v="' + esc(a.key) + '" aria-expanded="' + on + '" title="' + (on ? 'Close' : 'See its ads') + '"><b>' + esc(a.name) + '</b></button>') + td(Object.keys(a.months).length, 1) + td(a.most, 1) + td(esc(card.sizes.concat(card.premium || []).filter(function (x) { return a.z[x.k]; }).map(function (x) { return sizeWord(card, x.k); }).join(', ')), 0, Math.max.apply(null, [-1].concat(Object.keys(a.z).map(function (k) { return sizeRank(card, k); })))) + td(a.kind === 'own' ? '—' : '<b>' + usd(a.total) + '</b>', 1) + td(a.unnamed ? esc(KINDS[a.kind]) : '<select class="qpr-sel kd' + (kj[a.key] !== ks0[a.key] ? ' set' : '') + '" data-qrv-in="kind" data-v="' + esc(a.key) + '" aria-label="' + esc(a.name) + ' counts as">' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '"' + (k === a.kind ? ' selected' : '') + '>' + KINDS[k] + '</option>'; }).join('') + '</select>') +
            td(a.unnamed ? '' : '<select class="qpr-sel" data-qrv-in="join" data-v="' + esc(a.key) + '" aria-label="' + esc(a.name) + ' is the same business as"><option value="">—</option>' + '</select>') + '</tr>' + (on ? '<tr class="qrv-det"><td colspan="7">' + advAds(P, S, a, card) + '</td></tr>' : '');
        }).join(''));
    }
    return h;
  }
  function histHtml(P, S, card) { return histOne(P, S, card, false) + histOne(P, S, card, true); }
  function histOne(P, S, card, who) {                                                         // how many ads of each type, from the rate card's own list
    var s = w(P), any = S.months.filter(function (M) { return M.ads; }), one = any.filter(function (M) { return M.m === s.hist; })[0], L = one ? [one] : !who && S.whole.length ? S.whole : any; if (!L.length) return '';
    var n = {}, sum = 0, seen = {}, tot = { biz: 0, group: 0 }, add = who ? 1 : 1 / L.length; L.forEach(function (M) { M.rows.forEach(function (x) {
      if (x.blank || x.kd === 'own' || !x.z || !onCard(card, x.z)) return; var g = x.kd === 'group' ? 'group' : 'biz';
      if (who) { if (!x.k || g === 'group') return; if (!seen[x.adv]) { seen[x.adv] = 1; tot[g]++; sum++; } if (seen[x.adv + '|' + x.z]) return; seen[x.adv + '|' + x.z] = 1; } else sum += add;
      var o = n[x.z] = n[x.z] || { biz: 0, group: 0 }; o[g] += add; }); });
    var say = function (v) { return v > 0 && v < 9.95 && v % 1 ? v.toFixed(1) : n0(v); }, cols = card.sizes.concat(card.premium || []).map(function (c) { var o = n[c.k] || { biz: 0, group: 0 }; return { k: c.k, w: sizeWord(card, c.k), biz: o.biz, group: o.group, all: o.biz + o.group }; }), top = Math.max.apply(null, cols.map(function (c) { return c.all; })) || 1;
    var span = one || L.length === 1 ? 'in ' + esc(H.month(L[0].m)) : who ? 'in ' + plural(L.length, 'month') : 'in an average month, from ' + plural(L.length, 'month');
    return '<div class="qrv-h"><h3>' + (who ? 'Businesses by type' : 'Ads by type') + '</h3><span>' + (who ? '<b>' + n0(tot.biz) + ' different ' + (tot.biz === 1 ? 'business' : 'businesses') + '</b> ' + span + '. Each counts once in a column. One that bought two types is in both. Community groups are not counted.' : (one || L.length === 1 ? '' : 'About ') + n0(sum) + ' ads ' + span + '. The same ad in five papers counts as five. ' + esc(P.name) + '’s own ads are not counted.') + '</span>' +
      (who ? '' : '<select class="qpr-sel" data-qrv-in="hist" aria-label="Month shown in both charts"><option value="">All months</option>' + any.map(function (M) { return '<option value="' + M.m + '"' + (M.m === s.hist ? ' selected' : '') + '>' + esc(H.month(M.m)) + '</option>'; }).join('') + '</select>') + '</div>' +
      '<div class="qrv-hist">' + (who ? '' : '<div class="qrv-hkey"><span class="biz">Businesses</span><span class="group">Community groups</span></div>') + '<div class="qrv-hcols">' + cols.map(function (c) {
        var pct = sum ? Math.round(c.all / sum * 100) : 0; return '<div class="qrv-hcol" tabindex="0" aria-label="' + esc(c.w + ': ' + say(c.all) + (who ? ' businesses. ' : ' ads. Businesses ' + say(c.biz) + ', community groups ' + say(c.group) + '. ') + pct + '% of ' + (who ? 'businesses' : 'ads')) + '"><div class="qrv-hplot"><div class="qrv-hbar" style="height:' + (c.all / top * 100).toFixed(2) + '%"><b>' + say(c.all) + '</b>' + (c.all ? '<div class="qrv-hseg">' + [['group', c.group], ['biz', c.biz]].map(function (g) { return g[1] ? '<i class="' + g[0] + '" style="flex:' + g[1].toFixed(3) + '"></i>' : ''; }).join('') + '</div>' : '') + '</div></div>' +
          '<span class="qrv-hlab">' + esc(c.w) + '</span><div class="qrv-htip" role="tooltip"><b>' + esc(c.w) + '</b><span>Businesses</span><em>' + say(c.biz) + '</em>' + (who ? '' : '<span>Community groups</span><em>' + say(c.group) + '</em>') + '<span>Share of all ' + (who ? 'businesses' : 'ads') + '</span><em>' + pct + '%</em></div></div>';
      }).join('') + '</div></div>';
  }
  function advAds(P, S, a, card) {                                                        // every ad counted under one advertiser, by month
    var s = w(P), all = s.advAll || {}; return S.months.map(function (M) {
      var l = M.rows.filter(function (x) { return x.adv === a.key; }), show = all[M.m] ? l : l.slice(0, PIC_MAX); if (!l.length) return '';
      return '<div class="qrv-h"><h3>' + esc(H.month(M.m)) + '</h3><span>' + plural(l.length, 'ad') + '</span></div><div class="qrv-row">' + show.map(function (x) { return adCard(P, x, nameOf(P, x.a) || 'No name read', x.z ? sizeWord(card, x.z) : 'No size'); }).join('') +
        (l.length > show.length ? '<div class="qrv-more"><a class="qpr-lk" data-qrv="advall" data-v="' + M.m + '">Show all ' + l.length + '</a></div>' : '') + '</div>';
    }).join('');
  }
  function cardHtml(P) {
    var s = w(P), c = working(P), o = saved(P), l = kept(P), h = ''; cardPic(P);
    h += '<div class="qrv-from">' + (l.length ? '<label>Issue<select class="qpr-sel' + (s.fromId ? ' set' : '') + '" data-qrv-in="fromId">' + l.map(function (r) { return '<option value="' + esc(r.id) + '"' + (r.id === s.fromId ? ' selected' : '') + '>' + esc(name(P, r)) + '</option>'; }).join('') + '</select></label><label>Page<input class="qpr-in' + (s.fromPage ? ' set' : '') + '" type="number" min="1" data-qrv-in="fromPage" value="' + esc(s.fromPage || '') + '" placeholder="Quill looks"></label>' +
      '<button type="button" class="qpf-btn' + (c ? ' ghost' : '') + '" data-qrv="card"' + (s.busy ? ' disabled' : '') + '>' + (c ? 'Read it again' : 'Read the rate card') + '</button><span>' + (s.busy ? '<i class="qir-spin"></i>' + esc(s.busy) : c ? 'From ' + esc(c.from.issue) + ', page ' + c.from.page + (c.effective ? '. Rates from ' + esc(c.effective) : '') : 'The rate page is printed in the issue. Quill finds it and copies the sizes and prices.') + '</span>' : '<span>No issue with a PDF is here yet. Add one on the Content tab, then read its rate page.</span>') + '</div>';
    if (!c) return h;
    var dated = (c.premium || []).some(function (x) { return /page\s*\d/i.test(x.name); }), inp = function (path, v, cls, lab) { var ov = o ? at(o, path) : undefined, f = path.slice(-4) === 'dims' ? dimText : function (x) { return x == null ? '' : x; }; return '<input class="qpr-in ' + (cls || '') + (String(f(v)) !== String(o ? f(ov) : f(v)) ? ' set' : '') + '" data-qrv-in="cell" data-v="' + path + '" value="' + esc(f(v)) + '" aria-label="' + esc(lab) + '">'; };
    h += table('sizes', th('Size') + th('Width × height, inches') + c.titles.map(function (t) { return th(t + (t === 1 ? ' title' : ' titles'), 1); }).join(''), c.sizes.map(function (x, i) { return '<tr>' + td(inp('sizes.' + i + '.name', x.name, 'nm', 'Size name')) + td(inp('sizes.' + i + '.dims', x.dims, 'dm', x.name + ' shapes')) + x.prices.map(function (p, j) { return td(inp('sizes.' + i + '.prices.' + j, p, 'pr', x.name + ', ' + c.titles[j] + ' titles'), 1); }).join('') + '</tr>'; }).join(''), 'card');
    h += '<div class="qrv-two">' + ((c.premium || []).length ? '<div><div class="qrv-h"><h3>Special places</h3><span>One title each, no discount</span></div>' + table('places', th('Place') + th('Width × height, inches') + th('Price', 1) + (dated ? th('That page counts from') : ''), c.premium.map(function (x, i) { return '<tr>' + td(inp('premium.' + i + '.name', x.name, 'nm', 'Place')) + td(inp('premium.' + i + '.dims', x.dims, 'dm', x.name + ' size')) + td(inp('premium.' + i + '.price', x.price, 'pr', x.name + ' price'), 1) + (dated ? td(/page\s*\d/i.test(x.name) ? inp('premium.' + i + '.from', x.from || '', 'mo', x.name + ' counts from').replace('<input ', '<input type="month" ') : '') : '') + '</tr>'; }).join('')) + '</div>' : '') +
      ((c.prepay || []).length ? '<div><div class="qrv-h"><h3>Prepay offers</h3></div>' + table('prepay', th('Months paid', 1) + th('Months free', 1), c.prepay.map(function (x, i) { return '<tr>' + td(inp('prepay.' + i + '.months', x.months, 'pr', 'Months paid'), 1) + td(inp('prepay.' + i + '.free', x.free, 'pr', 'Months free'), 1) + '</tr>'; }).join('')) + '</div>' : '') + '</div>';
    return h + '<div class="qrv-img" id="qrv-img">' + imgHtml(s) + '</div>';
  }
  function dimText(d) { return (d || []).map(function (x) { return x[0] + ' x ' + x[1]; }).join(' or '); }
  function at(o, path) { return path.split('.').reduce(function (x, k) { return x == null ? undefined : x[k]; }, o); }
  function rail(P) {
    var s = w(P); if (!window.IxSaveRail || !dirty(P.id)) return ''; var bad = s.card ? s.card.sizes.filter(function (x) { return !(x.dims || []).length || x.prices[0] == null; }) : [];
    return window.IxSaveRail.html({ key: 'qrv', attr: 'data-qrv', ready: bad.length ? { items: bad.map(function (x) { return { label: x.name + ': needs a shape and a one-title price', ok: false }; }) } : undefined,
      note: s.saving ? (typeof s.saving === 'string' ? esc(s.saving) : 'Saving…') : 'Save keeps this for ' + esc(P.name) + ' and all its print titles.', cancel: { label: 'Cancel changes', act: 'cancel', disabled: !!s.saving }, save: { label: 'Save', act: 'save', disabled: !!s.saving || !!bad.length } });
  }
  function save(P) {
    var s = w(P), first = !saved(P), prof = s.card !== undefined || s.joins !== undefined || s.kinds !== undefined; if (s.saving) return; s.saving = true; var say = function () { var e = $('qrv-rail'); if (e && H.shown(P)) e.innerHTML = rail(P); }; say();
    var go = !prof ? Promise.resolve() : (function () { var full = copy(P.profile || {}); if (s.card !== undefined) full.rateCard = s.card; if (s.joins !== undefined) full.adJoins = s.joins; if (s.kinds !== undefined) full.adKinds = s.kinds;
      return H.call('/vl/prospects/publishers/' + P.id + '/profile', { profile: full }).then(function (j) { P.profile = j.profile; s.card = s.joins = s.kinds = undefined; s.apart = {}; s.was = {}; if (first && saved(P)) s.view = 'rev'; }); })();
    go.then(function () {                                                                  // then the sizes, issue by issue
      var by = {}, ids, bad = [], n = 0; Object.keys(s.fix || {}).forEach(function (id) { s.fix[id].rows.forEach(function (x) { (by[x.rid] = by[x.rid] || []).push({ i: x.i, a: x.a, p: x.p, z: s.fix[id].z, id: id }); }); }); ids = Object.keys(by); var why = {};
      return ids.reduce(function (c, rid) { return c.then(function () { s.saving = 'Saving sizes: issue ' + (++n) + ' of ' + ids.length; say(); var r = (H.readsOf(P) || []).filter(function (x) { return x.id === rid; })[0];
        return (r ? setSizes(P, r, by[rid]) : Promise.reject(new Error('the issue is gone'))).catch(function (e) { bad.push((r ? name(P, r) : 'An issue') + ' (' + msg(e) + ')'); by[rid].forEach(function (x) { why[x.id] = why[x.id] || []; why[x.id].push(rid); }); }); }); }, Promise.resolve())
        .then(function () { var left = {}; Object.keys(why).forEach(function (id) { left[id] = { z: s.fix[id].z, rows: s.fix[id].rows.filter(function (x) { return why[id].indexOf(x.rid) >= 0; }) }; }); s.fix = left; if (bad.length) throw new Error('sizes in ' + bad.join(', ')); });
    }).then(function () { H.note('Saved.'); }, function (e) { H.note('Not saved: ' + esc(msg(e)) + '.', true); }).then(function () { s.saving = false; paint(P); });
  }
  function adTiles(full) { var QI = window.QuillIssueReview; return full.pieces ? copy(full.pieces) : QI.fromRead(full.items, full.counts); }
  function tileOf(tiles, x) {                                                             // the review's piece behind one ad row: the same place in the list, else the same name and page
    var l = tiles.filter(function (t) { return !t.x && t.k === 'ad'; }), same = function (t) { return t && t.parts[0].p === x.p && (x.a == null || String(t.t || '').trim().slice(0, 80) === x.a); };
    if (same(l[x.i])) return l[x.i]; l = l.filter(same); return l.length === 1 ? l[0] : null;
  }
  function setSizes(P, r, list) {                                                         // sizes chosen by hand on To check -> the issue's review
    var QI = window.QuillIssueReview; if (QI.dirty(P.id, r.id)) return Promise.reject(new Error('it has unsaved changes on its review'));
    return H.call(readPath(P, r)).then(function (j) {
      var full = j.read, tiles = adTiles(full), hit = list.map(function (x) { return [tileOf(tiles, x), x.z]; }); if (hit.some(function (x) { return !x[0]; })) throw new Error('an ad was changed on its review meanwhile');
      hit.forEach(function (x) { x[0].z = x[1]; x[0].h = 1; delete x[0].q; });
      var typed = QI.typedOf(full), old = full.counts || {}; Object.keys(typed).forEach(function (k) { if (/^ads\./.test(k)) delete typed[k]; }); var c = QI.counts(tiles, typed, old); if (old.checked) c.checked = old.checked;
      return H.call(readPath(P, r) + '/save', { pieces: tiles, counts: c, updatedAt: full.updatedAt || '' });
    }).then(function (j) { H.saved(P, j.read); QI.refresh(P, j.read); });
  }

  // ── To check: every open question, with its ads ──────────
  function todo(P, S) {                                                                   // -> { names: [], pairs: [], sizes: [], group: [], open counts }
    var s = w(P), kn = kindsOf(P), k0 = (P.profile && P.profile.adKinds) || {}, jn = joinsOf(P), ap = s.apart || {}, g = {}, o = { names: [], pairs: [], sizes: [], group: [], settled: 0 };
    Object.keys(S.at).forEach(function (k) { var r = ap[k] ? ap[k].root : S.root(k); (g[r] = g[r] || []).push(k); });
    Object.keys(g).forEach(function (r) {
      var l = g[r].filter(function (k) { return k !== r; }); if (!l.length) return; if (!S.at[r]) { r = l[0]; l = l.slice(1); if (!l.length) return; }
      var done = l.every(function (k) { return k0['join:' + k] === 'hand' && !ap[k]; }); if (done) { o.settled++; if (!s.settled) return; }
      o.names.push({ root: r, keys: l, was: done, ok: l.every(function (k) { return kn['join:' + k] === 'hand'; }), odd: l.some(function (k) { return !shareWord(k, r); }) });
    });
    o.names.sort(function (a, b) { return a.was - b.was || b.odd - a.odd || (S.said(a.root).toLowerCase() < S.said(b.root).toLowerCase() ? -1 : 1); });
    Object.keys(k0).concat(Object.keys(kn)).forEach(function (m, i, all) { if (!/^maybe:/.test(m) || all.indexOf(m) !== i) return; var k = m.slice(6), r = kn[m] || k0[m]; if (!S.at[k] || !S.at[r] || (jn[k] && !kn['join:' + k])) return; o.pairs.push({ a: r, b: k, ok: !kn[m] }); });
    var by = {}; S.months.forEach(function (M) { M.rows.forEach(function (x) { if (x.h || x.kd === 'own' || x.z || !x.q || x.blank) return; var id = x.adv + '|none', G = by[id] = by[id] || { id: id, adv: x.adv, z: '', kd: x.kd, rows: [], k: x.k, name: x.k ? S.said(x.adv) : 'No name read' }; G.rows.push(x); }); });   // only what has no size at all
    Object.keys(by).forEach(function (id) { (by[id].kd === 'group' ? o.group : o.sizes).push(by[id]); });
    var fx = s.fix || {}, left = function (l) { return l.filter(function (x) { return !(x.id ? fx[x.id] : x.ok); }).length; }, many = function (a, b) { return b.rows.length - a.rows.length || (a.name < b.name ? -1 : 1); }; o.sizes.sort(many); o.group.sort(many);
    o.nNames = left(o.names) + left(o.pairs); o.nSizes = left(o.sizes); o.nGroup = left(o.group); o.biz = o.nNames + o.nSizes; return o;
  }
  function pickAd(P, S, k) {                                                              // one ad to show for a name: in its commonest size, from an issue already in use when there is one
    var s = w(P), L = S.at[k] || [], n = {}, used = s.used = s.used || {}, id = k + '|' + L.length; s.pick = s.pick || {}; if (s.pick[id]) return s.pick[id]; L.forEach(function (x) { n[x.z] = (n[x.z] || 0) + 1; });
    var b = L.slice().sort(function (a, c) { return n[c.z] - n[a.z] || (used[c.r.id] ? 1 : 0) - (used[a.r.id] ? 1 : 0); })[0]; if (b) used[b.r.id] = 1; return (s.pick[id] = b);
  }
  function titleOf(P, r) { var T = P.titles.filter(function (t) { return t.id === r.titleId; })[0]; return T ? T.name : '?'; }
  function picKey(x) { return x.r.id + '|' + x.i + '|' + x.p; }
  function picIn(P, k) { var c = (w(P).pics || {})[k]; return !c || c.wait ? '<i class="qir-spin"></i>' : c.src ? '<img alt="" src="' + c.src + '">' : '<span>' + esc(c.bad) + '</span>'; }
  function picNote(P, k) { var c = (w(P).pics || {})[k]; return !c || !c.src ? '' : c.whole ? 'Whole page: no box was found' : c.m ? 'Measured ' + c.m[0] + ' × ' + c.m[1] + ' in' : ''; }
  function adCard(P, x, head, note, foot, cls) {                                          // one ad: same parts, same heights, every time
    var k = picKey(x); return '<div class="qrv-ad ' + (cls || '') + '"><b title="' + esc(head) + '">' + esc(head) + '</b><span>' + esc(note) + '</span><button type="button" class="qrv-stage" data-qrv="zoom" data-v="' + esc(k) + '" data-qrv-pic="' + esc(k) + '" aria-label="See ' + esc(head) + ' on its page">' + picIn(P, k) + '</button>' +
      '<span>' + esc(titleOf(P, x.r)) + ' ' + esc(H.month(x.r.month)) + ', page ' + x.p + '</span><span data-qrv-m="' + esc(k) + '">' + picNote(P, k) + '</span><div class="qrv-act">' + (foot || '') + '</div></div>';
  }
  function nameCard(P, S, k, note, foot, cls) {                                           // the same, with its name in a box
    var was = (w(P).was || {})[k], t = S.said(k); return adCard(P, pickAd(P, S, k), t, note, foot, cls).replace(/<b title="[^"]*">[\s\S]*?<\/b>/, function () { return '<span class="qrv-nm"><input class="qpr-in' + (was ? ' set' : '') + '" list="qrv-names" data-qrv-in="name" data-v="' + esc(k) + '" value="' + esc(t) + '" aria-label="Name of this advertiser">' + (was ? lk('rename0', k, 'Cancel') : '') + '</span>'; });
  }
  function btn(act, v, t, ghost) { return '<button type="button" class="qpf-btn' + (ghost ? ' ghost' : '') + '" data-qrv="' + act + '" data-v="' + esc(v) + '">' + t + '</button>'; }
  function qBox(done, title, words, acts, cards) { return '<section class="qrv-q' + (done ? ' done' : '') + '"><div class="qrv-qh"><div><h4>' + title + '</h4><span>' + words + '</span></div><div class="qrv-qa">' + acts + '</div></div><div class="qrv-row">' + cards + '</div></section>'; }
  function tick(t) { return '<span class="qrv-ok">✓ ' + t + '</span>'; }
  function lk(act, v, t) { return '<a class="qpr-lk" data-qrv="' + act + '" data-v="' + esc(v) + '">' + t + '</a>'; }
  function safe(f) { return function (x) { try { return f(x); } catch (e) { return qBox(false, 'This question could not be shown', esc(msg(e)) + '. Please tell the builder.', '', ''); } }; }
  function sizeQ(P, S, G, card) {
    var s = w(P), fx = (s.fix || {})[G.id], n = G.rows.length, z = G.z && sizeWord(card, G.z), ti = plural(n, 'ad'), all = (s.open || {})[G.id], show = all ? G.rows : G.rows.slice(0, PIC_MAX);
    var words = 'Quill could not measure ' + (n === 1 ? 'this ad' : 'these ads') + ', and knows no other size for this advertiser, so ' + (n === 1 ? 'it is' : 'they are') + ' not in the totals. Which size is it?';
    var sel = '<select class="qpr-sel' + (fx && fx.z !== G.z ? ' set' : '') + '" data-qrv-in="fix" data-v="' + esc(G.id) + '" aria-label="' + esc(G.name) + ', another size"><option value="">' + (G.z ? 'Another size' : 'Choose its size') + '</option>' + card.sizes.concat(card.premium || []).filter(function (x) { return x.k !== G.z; }).map(function (x) { return '<option value="' + esc(x.k) + '"' + (fx && fx.z === x.k ? ' selected' : '') + '>' + esc(sizeWord(card, x.k)) + '</option>'; }).join('') + '</select>';
    return qBox(!!fx, esc(G.name) + ' <small>' + ti + (n > 1 ? ', one answer for all' : '') + '</small>', esc(words), (fx ? tick(esc(sizeWord(card, fx.z))) + lk('unfix', G.id, 'Cancel') : G.z ? btn('fix', G.id, 'Yes, ' + esc(z)) : '') + sel,
      show.map(function (x) { return adCard(P, x, nameOf(P, x.a) || 'No name read', x.z ? 'Read as ' + sizeWord(card, x.z) : 'No size'); }).join('') + (n > show.length ? '<div class="qrv-more">' + lk('open', G.id, 'Show all ' + n) + '</div>' : ''));
  }
  function checkHtml(P) {
    var s = w(P), card = saved(P), S = sums(P), T = todo(P, S), fr = Object.keys(S.fresh).length, seg = s.seg || (fr || T.nNames || !T.nSizes ? 'names' : 'sizes'), h = '', ap = s.apart || {}, kn = kindsOf(P); s.seg = seg;
    h += '<div class="qrv-tabs">' + [['names', 'Names', T.nNames], ['sizes', 'Sizes, businesses', T.nSizes], ['group', 'Sizes, community groups', T.nGroup]].map(function (x) { return '<button type="button" class="' + (seg === x[0] ? 'on' : '') + '" aria-pressed="' + (seg === x[0]) + '" data-qrv="seg" data-v="' + x[0] + '">' + x[1] + ' <b>' + x[2] + '</b></button>'; }).join('') + '</div>';
    if (seg === 'names') {
      var mb = '<button type="button" class="ix-ai-btn" data-qrv="names"' + (s.matching || s.run ? ' disabled' : '') + '>' + (s.matching ? esc(s.matching) : 'Match the names') + '</button>';
      if (fr || s.matching) h += '<div class="qrv-bandin"><div class="qrv-bt"><span>' + (fr ? '<b>' + plural(fr, 'new name') + '</b> read from the ads. Match ' + (fr === 1 ? 'it' : 'them') + ' first, then answer the questions below.' : 'Matching the names.') + '</span>' + mb + '</div></div>';
      h += '<datalist id="qrv-names">' + Object.keys(S.names).map(function (k) { return S.said(k); }).sort().map(function (t) { return '<option value="' + esc(t) + '">'; }).join('') + '</datalist>';
      h += '<div class="qrv-ask"><span>One business read under two names misses its discount. Two businesses joined by mistake get a discount they did not have. A wrong name can be typed over. Real estate goes agent first: Jane Smith / Acme Realty.</span>' + (T.settled ? lk('settled', '', s.settled ? 'Hide the ones you settled' : 'Show the ' + T.settled + ' you settled') : '') + (fr || s.matching || s.run ? '' : lk('names', '', 'Match again')) + '</div>';
      h += T.pairs.map(safe(function (x) { return qBox(x.ok, 'Is this the same business?', 'Quill was not sure, so it counts them as two.', x.ok ? tick(kn['join:' + x.b] === 'hand' && joinsOf(P)[x.b] !== x.b ? 'Same business' : 'Two businesses') + lk('unpair', x.b, 'Cancel') : btn('pair', x.b, 'Same business') + btn('two', x.b, 'Two businesses', 1),
        [x.a, x.b].map(function (k) { return nameCard(P, S, k, plural(S.at[k].length, 'ad')); }).join('')); })).join('');
      h += T.names.map(safe(function (g) {
        var on = g.keys.filter(function (k) { return !ap[k]; }); return qBox(g.ok, 'Are these from the same business?', 'Counted as one now, under the first name.' + (g.odd ? ' The names do not look alike, so please check this one.' : ''), g.ok ? tick(on.length === g.keys.length ? 'All the same business' : 'Answered') + (g.was ? '' : lk('unsure', g.root, 'Cancel')) : btn('sure', g.root, on.length === g.keys.length ? 'Yes, all the same' : 'The rest are the same'),
          [g.root].concat(g.keys).map(function (k) { var root = k === g.root; return nameCard(P, S, k, plural(S.at[k].length, 'ad') + (root ? ', the name they count under' : ap[k] ? ', counted on its own' : ''), root ? '' : ap[k] ? tick('Different business') + lk('back', k, 'Cancel') : btn('apart', k, 'Different business', 1), ap[k] ? 'out' : ''); }).join(''));
      })).join('') || (T.pairs.length ? '' : '<div class="qpr-povs">' + (fr ? 'The questions show here once the names are matched.' : 'All names are matched. Nothing to answer here.') + '</div>');
      return h;
    }
    var l = seg === 'sizes' ? T.sizes : T.group; if (seg === 'group' && l.length) h += '<div class="qrv-ask"><span>These do not change the businesses’ range, only the community groups’ total.</span></div>';
    return h + (l.map(safe(function (G) { return sizeQ(P, S, G, card); })).join('') || '<div class="qpr-povs">No sizes to check. An ad that is not exactly a rate card size is priced as the closest one.</div>');
  }
  // the pictures: cut from the issue's own PDF when they come into view
  function docOf(P, r) {
    var s = w(P), D = s.docs = s.docs || [], h = D.filter(function (x) { return x.id === r.id; })[0]; if (h) { D.splice(D.indexOf(h), 1); D.push(h); return h.go; }
    h = { id: r.id, busy: 0 }; h.go = Promise.all([H.call(readPath(P, r)), openPdf(P, r)]).then(function (a) { return { h: h, tiles: adTiles(a[0].read), doc: a[1] }; }); h.go.catch(function () { var i = D.indexOf(h); if (i >= 0) D.splice(i, 1); }); D.push(h);
    if (D.length > PIC_KEEP) { var o = D.filter(function (x) { return !x.busy && x !== h; })[0]; if (o) { D.splice(D.indexOf(o), 1); o.go.then(function (d) { d.doc.destroy(); }, function () {}); } } return h.go;
  }
  function cut(P, r, x) {
    return docOf(P, r).then(function (d) {
      var t = tileOf(d.tiles, x), b = t && t.b; if (x.p > d.doc.numPages) throw new Error('The PDF has no page ' + x.p); d.h.busy++; return render(d.doc, x.p, PIC_W).then(function (im) { d.h.busy--; return im; }, function (e) { d.h.busy--; throw e; }).then(function (im) {
        return new Promise(function (ok, no) { var i = new Image(); i.onerror = function () { no(new Error('The page picture could not be opened')); }; i.onload = function () { var q = b || [0, 0, 1, 1], pad = b ? 0.008 : 0, x0 = Math.max(0, q[0] - pad) * i.naturalWidth, y0 = Math.max(0, q[1] - pad) * i.naturalHeight, x1 = Math.min(1, q[0] + q[2] + pad) * i.naturalWidth, y1 = Math.min(1, q[1] + q[3] + pad) * i.naturalHeight, k = Math.min(1, 700 / Math.max(x1 - x0, y1 - y0)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round((x1 - x0) * k)); c.height = Math.max(1, Math.round((y1 - y0) * k)); var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, x0, y0, x1 - x0, y1 - y0, 0, 0, c.width, c.height); ok({ src: c.toDataURL('image/jpeg', 0.85), m: t && t.m, b: b, whole: !b }); }; i.src = 'data:image/jpeg;base64,' + im.b64; }); }); });
  }
  function watch(P) {
    var s = w(P); if (s.eye) s.eye.disconnect(); s.eye = null; if (!(s.view === 'check' || (s.view === 'rev' && s.adv)) || !H.shown(P)) return; s.pics = s.pics || {}; s.line = s.line || []; s.lanes = s.lanes || {};
    s.eye = new IntersectionObserver(function (l) { l.forEach(function (e) { var k = e.target.getAttribute('data-qrv-pic'); if (!e.isIntersecting) { var i = s.line.indexOf(k); if (i >= 0) { s.line.splice(i, 1); delete s.pics[k]; } return; } if (s.pics[k]) return; s.pics[k] = { wait: 1 }; s.line.push(k); }); pump(P); }, { rootMargin: '300px' });
    [].forEach.call(document.querySelectorAll('[data-qrv-pic]'), function (e) { s.eye.observe(e); });
  }
  function pump(P) {                                                                      // one lane an issue, so a PDF is opened once for all its ads
    var s = w(P), key = function (k) { return k.split('|')[0]; }; while (Object.keys(s.lanes).length < PIC_LANES) {
      var k = s.line.filter(function (x) { return !s.lanes[key(x)]; })[0]; if (!k) return; s.line.splice(s.line.indexOf(k), 1); s.lanes[key(k)] = 1; one(P, k); }
  }
  function one(P, k) {
    var s = w(P), a = k.split('|'), r = (H.readsOf(P) || []).filter(function (x) { return x.id === a[0]; })[0], row = r && ((r.counts || {}).adRows || [])[+a[1]];
    (!r || !row ? Promise.reject(new Error('The issue was changed. Open this tab again')) : !r.pdf ? Promise.reject(new Error('No PDF is kept for this issue')) : cut(P, r, { i: +a[1], p: +a[2], a: row.a })).then(function (c) { s.pics[k] = c; }, function (e) { s.pics[k] = { bad: 'No picture: ' + msg(e) }; }).then(function () {
      [].forEach.call(document.querySelectorAll('[data-qrv-pic],[data-qrv-m]'), function (e) { if (e.getAttribute('data-qrv-pic') === k) e.innerHTML = picIn(P, k); else if (e.getAttribute('data-qrv-m') === k) e.textContent = picNote(P, k); });
      var n = s.line.filter(function (x) { return x.split('|')[0] === a[0]; })[0]; if (n) { s.line.splice(s.line.indexOf(n), 1); return one(P, n); } delete s.lanes[a[0]]; pump(P); });
  }
  function zoom(P, k) {
    var a = k.split('|'), r = (H.readsOf(P) || []).filter(function (x) { return x.id === a[0]; })[0], c = (w(P).pics || {})[k], L = window.InbxLightbox, b = c && c.b; if (!r || !c || !c.src || !L || !L.openPages) return;
    docOf(P, r).then(function (d) { var n = d.doc.numPages; L.openPages({ count: n, start: +a[2], fit: 'width', wide: true, focus: b ? { x: b[0] + b[2] / 2, y: b[1] + b[3] / 2 } : null, caption: function (i) { return titleOf(P, r) + ' ' + H.month(r.month) + ', page ' + i + ' of ' + n; },
      getSrc: function (i) { return docOf(P, r).then(function (x) { return render(x.doc, i, PIC_ZOOM); }).then(function (im) { return 'data:image/jpeg;base64,' + im.b64; }); } }); }, function (e) { H.note('The page could not be opened: ' + esc(msg(e)) + '.', true); });
  }
  function answer(P, a, v) {                                                              // a click on To check
    var s = w(P); if (s.moved && s.moved[v]) v = s.moved[v]; var S = sums(P), T = todo(P, S), J = function () { s.joins = copy(joinsOf(P)); s.kinds = copy(kindsOf(P)); }, j0 = (P.profile && P.profile.adJoins) || {}, k0 = (P.profile && P.profile.adKinds) || {}; s.apart = s.apart || {}; s.fix = s.fix || {};
    var put = function (k) { if (j0[k]) s.joins[k] = j0[k]; else delete s.joins[k]; if (k0['join:' + k]) s.kinds['join:' + k] = k0['join:' + k]; else delete s.kinds['join:' + k]; };
    if (a === 'seg') s.seg = v; else if (a === 'settled') s.settled = !s.settled; else if (a === 'rename0') rename(P, v, (s.was || {})[v]); else if (a === 'open') { s.open = s.open || {}; s.open[v] = 1; }
    else if (a === 'fix' || a === 'unfix') { var G = T.sizes.concat(T.group).filter(function (x) { return x.id === v; })[0]; if (!G) return; if (a === 'unfix') delete s.fix[v]; else s.fix[v] = fixOf(G, G.z); }
    else if (a === 'pair' || a === 'two') { J(); s.joins[v] = a === 'pair' ? s.kinds['maybe:' + v] : v; s.kinds['join:' + v] = 'hand'; delete s.kinds['maybe:' + v]; }
    else if (a === 'unpair') { J(); put(v); if (k0['maybe:' + v]) s.kinds['maybe:' + v] = k0['maybe:' + v]; }
    else if (a === 'apart') { var r = S.root(v); J(); s.apart[v] = { root: r, was: s.joins[v], k: s.kinds['join:' + v] }; s.joins[v] = v; s.kinds['join:' + v] = 'hand'; }
    else if (a === 'back') { J(); var o = s.apart[v]; delete s.apart[v]; if (!o) return; if (o.was) s.joins[v] = o.was; else delete s.joins[v]; if (o.k) s.kinds['join:' + v] = o.k; else delete s.kinds['join:' + v]; }
    else if (a === 'sure' || a === 'unsure') { var g = T.names.filter(function (x) { return x.root === v; })[0]; if (!g) return; J(); g.keys.forEach(function (k) { if (s.apart[k]) return; if (a === 'sure') { s.joins[k] = v; s.kinds['join:' + k] = 'hand'; } else if (k0['join:' + k] !== 'hand') delete s.kinds['join:' + k]; }); if (a === 'unsure') g.keys.forEach(function (k) { if (s.apart[k]) { var q = s.apart[k]; delete s.apart[k]; if (q.was) s.joins[k] = q.was; else delete s.joins[k]; delete s.kinds['join:' + k]; } }); }
    again(P);
  }
  function fixOf(G, z) { return { z: z, rows: G.rows.map(function (x) { return { rid: x.r.id, i: x.i, a: x.a, p: x.p }; }) }; }

  // ── clicks and typing ────────────────────────────────────
  function here() { var P = $('qrv') && H.current && H.current(); return P || null; }
  var held = false, later = null;                                                         // a name typed, then a button pressed: draw after the press, not under it
  document.addEventListener('pointerdown', function () { held = true; }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { document.addEventListener(n, function () { held = false; setTimeout(function () { var P = later; later = null; if (P && H.shown(P) && w(P).view === 'check') again(P); }, 0); }, true); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qrv]'), P = b && here(); if (!P || b.disabled) return; e.stopPropagation(); var a = b.getAttribute('data-qrv'), v = b.getAttribute('data-v'), s = w(P);
    if (a === 'view') { try { s.view = v; H.paint(); } catch (x) { H.note('This view could not open: ' + esc(msg(x)) + '. Please tell the builder.', true); } } else if (a === 'zoom') zoom(P, v); else if (/^(seg|settled|open|rename0|fix|unfix|pair|two|unpair|apart|back|sure|unsure)$/.test(a)) { if (s.saving) H.note('Still saving. Your press was not taken: press it again when it says Saved.', true); else try { answer(P, a, v); } catch (x) { H.note('That press failed: ' + esc(msg(x)) + '. Please tell the builder.', true); } } else if (a === 'card') cardFrom(P); else if (a === 'adv') { s.adv = s.adv === v ? '' : v; s.advAll = {}; body(P); [].forEach.call(document.querySelectorAll('[data-qrv="adv"]'), function (x) { if (x.getAttribute('data-v') === v) x.focus({ preventScroll: true }); }); } else if (a === 'advall') { (s.advAll = s.advAll || {})[v] = 1; body(P); } else if (a === 'month') { s.month = s.month === v ? '' : v; body(P); } else if (a === 'sort') { var c0 = v.split('|'), o0 = (s.sort = s.sort || {})[c0[0]]; s.sort[c0[0]] = o0 && o0.i === +c0[1] ? { i: o0.i, dir: -o0.dir } : { i: +c0[1], dir: 0 }; sortTables(P); }
    else if (a === 'read') start(P, readJobs(P, missing(P, v))); else if (a === 'all' && !s.sure) { s.sure = true; body(P); } else if (a === 'all') { s.sure = false; start(P, readJobs(P, months(P).reduce(function (l, m) { return l.concat(missing(P, m)); }, []))); } else if (a === 'size') start(P, sizeJobs(P, toSize(P))); else if (a === 'again') start(P, sizeJobs(P, noSize(P).reads)); else if (a === 'names') matchNames(P); else if (a === 'csv') csv(P, v);
    else if (a === 'stop') { if (s.run) { s.run.stop = true; band(P); } } else if (a === 'cancel') { s.card = s.joins = s.kinds = undefined; s.fix = {}; s.apart = {}; s.was = {}; s.img = ''; H.paint(); } else if (a === 'save') save(P);
  }, true);
  function fillJoin(e) {                                                                      // a "Same business as" list gets its names when it is opened: a list in every row is too much to draw at once
    var t = e.target; if (!t || !t.matches || !t.matches('[data-qrv-in="join"]') || t.options.length > 1) return; var P = H.current && H.current(); if (!P) return; var me = t.getAttribute('data-v');
    sums(P).advs.filter(function (a) { return !a.unnamed && a.key !== me; }).sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }); }).forEach(function (a) { t.add(new Option(a.name, a.key)); });
  }
  document.addEventListener('pointerdown', fillJoin, true); document.addEventListener('focusin', fillJoin);
  document.addEventListener('change', function (e) {
    var t = e.target, f = t.getAttribute && t.getAttribute('data-qrv-in'), P = f && here(); if (!P) return; e.stopPropagation(); var s = w(P), v = t.getAttribute('data-v');
    if (f === 'fix') { var G = todo(P, sums(P)); G = G.sizes.concat(G.group).filter(function (x) { return x.id === v; })[0]; if (!G || s.saving) return; s.fix = s.fix || {}; if (t.value) s.fix[v] = fixOf(G, t.value); else delete s.fix[v]; t.blur(); again(P); }
    else if (f === 'name') { if (s.saving || s.matching) return; if (t.value.trim()) rename(P, v, t.value); if (held) later = P; else { t.blur(); again(P); } }
    else if (f === 'join') { if (!t.value) return; s.joins = copy(joinsOf(P)); s.joins[v] = t.value; s.kinds = copy(kindsOf(P)); s.kinds['join:' + v] = 'hand'; if (s.joins[t.value]) delete s.joins[t.value]; t.blur(); H.paint(); }
    else if (f === 'hist') { s.hist = t.value; t.blur(); body(P); }
    else if (f === 'kind') { s.kinds = copy(kindsOf(P)); s.kinds[v] = t.value; t.blur(); H.paint(); }
    else if (f === 'fromId' || f === 'fromPage') { s[f] = t.value; t.classList.toggle('set', !!t.value); }
    else if (f === 'cell') {
      var c = edit(P), ks = v.split('.'), last = ks.pop(), o = at(c, ks.join('.')); if (/dims$/.test(v)) o[last] = t.value.split(/\s+or\s+|[,;]/i).map(function (x) { var m = x.match(/([\d.]+)\D+([\d.]+)/); return m ? [+m[1], +m[2]] : null; }).filter(Boolean); else o[last] = /name$|from$/.test(v) ? t.value : num(t.value);
      t.value = /dims$/.test(v) ? dimText(o[last]) : o[last] == null ? '' : o[last]; var ov = saved(P) && at(saved(P), v); t.classList.toggle('set', !saved(P) || JSON.stringify(ov || (last === 'from' ? '' : ov)) !== JSON.stringify(o[last])); $('qrv-rail').innerHTML = rail(P);
    }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (Object.keys(W).some(function (k) { return W[k].run || dirty(k); })) { e.preventDefault(); e.returnValue = ''; } });

  window.QuillRevenue = { VERSION: VERSION, host: function (h) { H = h; }, html: html, dirty: dirty, busy: function (pid) { return !!(W[pid] && W[pid].run); }, sizesOf: sizesOf, measureRead: measureRead, cost: cost, snap: snap, clean: clean, edgeMap: edgeMap, edges: edges, locate: locate, sizeAt: sizeAt, boxes: boxes, norm: norm, nameOf: nameOf, fresh: fresh, low: low, spot: spot, sums: sums, measure: measure };
})();
