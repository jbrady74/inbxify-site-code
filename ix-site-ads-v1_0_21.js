/* ix-site-ads-v1_0_21.js
   v1.0.21 (16 Dec 2026, Title Front Page S2) THE FRONT PAGE'S RAIL IN PROPORTION. Jeff, 16 Dec: the rail took too much of
          the page on desktop and tablet; option B chosen from the mockups. Kind "home" only:
          1 · The rail shows from 1280 wide (HOME_RAIL_MIN), not 1080. At 1280 and wider it carries the first 5 sidebars
              (HOME_RAIL_ADS: the Lead first, framed, then the order); the rest go into the page's "Local partners" rows
              (anchors.strips from ix-front v1.0.6): afterStories, then beforeSections, shared as evenly as they go.
          2 · 1080 to 1279 wide: no rail; every sidebar goes into the rows, afterLead, afterStories, beforeRecent and
              beforeSections, the Lead first (framed), shared as evenly as they go (10 ads: 3, 3, 2, 2).
          3 · Under 1080: unchanged (one banner after every homeListEvery-th row).
          Every advertiser in the week's set still shows once at every width. Counting: a row spot is a sidebar spot with
          data-ixp-slot strip-<n>. Every other page is unchanged (WIDE stays 1080). Row look: ix-front-v1.0.7.css.
          HARDCODING (provisional): HC-P-TFP2-13 HOME_RAIL_MIN 1280, HOME_RAIL_ADS 5, the rows' order.
   ============================================================
/* ix-site-ads-v1_0_20.js
   v1.0.20 (15 Dec 2026, Title Front Page S2 · after the live look) ON THE FRONT PAGE THE LEAD HEADS THE RAIL, FRAMED.
          Jeff, 15 Dec: "no top banner, just the framed sidebar heading the rail" (more ceremony for the Lead).
          Kind "home" only:
          1 · No banner in the shell's lead slot under the masthead.
          2 · Desktop: the Lead's sidebar is the rail's first spot (rail-1), drawn framed (ixsa-spot--framed plus
              ixsa-spot--leadrail); every other sidebar in the week's set follows, as v1.0.19.
          3 · Phone (no rail): the Lead takes the first list spot, framed (placement rule 2's own rule for a page
              where the Lead is not at the top); the loop then carries on through the set.
          A Lead with no sidebar is not on the desktop rail (Compile already flags an advertiser with no sidebar).
          Counting marks are unchanged. Every other page is unchanged. Pairs with ix-site-ads-v1_0_8.css; the frame's
          look on the front page is in ix-front-v1.0.1.css.
   ============================================================ */
/* ix-site-ads-v1_0_19.js
   v1.0.19 (15 Dec 2026, Title Front Page S2 · Build) THE FRONT PAGE CARRIES THE WEEK'S ADS.
          The title home is now a front page (ix-shell v1.0.40, ix-front v1.0.0, kind "home"). Ruled 15 Dec (Title Front
          Page S1, rule 3):
          1 · Kind "home" is drawn like the list pages: the Lead's banner in the shell's lead slot under the masthead
              (nobody holds the top on the front page), and on a phone one banner after every homeListEvery-th row
              (PUBLISHERS settings-json siteAds, title override on TITLES-ADMIN; else listEvery), never after the last,
              looping the order. The rows are the ones ix-front hands over in anchors.list: story, event and listing
              rows in the phone's reading order.
          2 · The desktop rail on the front page carries EVERY sidebar in the week's set, not the Lead plus railRotating.
              The Lead's own sidebar is left out while the Lead holds the top, as on every page.
          Every ad still carries data-ixp-ad, data-ixp-adv, data-ixp-slot and data-ixp-shape (unchanged), so ix-perf-site
          counts the front page's ads with the title slug. Pairs with ix-site-ads-v1_0_8.css (unchanged).
          HARDCODING (provisional): HC-P-TFP2-4 the front page's rail takes every sidebar (a page rule, ruled for every title).
   ============================================================ */
/* ix-site-ads-v1_0_18.js
   v1.0.18 (13 Dec 2026, Asset Previews S2 · Build) NO ADS IN THE ASSET PREVIEW.
          Jeff, 13 Dec: the Asset Preview shows the real ARTICLES page without ads, masthead or sidebars. In a frame
          named "ix-preview" (ix-shell v1.0.38 sets IXShell.preview) this file draws nothing and asks the Data
          Worker for nothing: no rail, no inline or list ads, no top banner, no past-issue refill, no seen memory.
          IXSiteAds still exists (anchors does nothing), so ix-article never falls back to drawing the buyer's or
          sponsor's banner itself. Readers never meet this. Pairs with ix-site-ads-v1_0_8.css (unchanged).
          Nothing else changed.
   ============================================================ */
/* ix-site-ads-v1_0_17.js
   v1.0.17 (12 Dec 2026, Newsletter Manager S1) A PAST ISSUE'S NEW BANNER LABELS AND SPONSOR ROWS FOLLOW THE REFILL.
          Jeff, 12 Dec, on WLN-910A: Paton Law's banner sat under "From Ed Kalpagian Insurance Agency" and Carbon
          Health's under "Featured local partners". Cause: on a past issue this file refills every .nlw-ba link with the
          current week's ad (v1.0.12) and changed only the picture and the link, while web-ba-banner-v7 now prints the
          advertiser's name inside that link (.nlw-ba-label). And the sponsor fill took the first <a> in .nlw-sponsorad,
          which in the new templates is the sponsor row's Visit link, not the banner.
          1 · setBanner: a filled banner's .nlw-ba-label is rewritten for the new advertiser. The lead-in word is the
              one the render printed (the label minus the old advertiser's name, which is the picture's alt), else
              AD_FROM ("From", the platform default of token label-ad-from; HC-P-NM1-6).
          2 · Sponsor fill: the banner is the .nlw-sponsorad's own child link (:scope > a), not its first link. The
              sponsor row (.nlw-srow) takes the current sponsor: "<sponsor words>" over the name, its Visit link (removed
              when there is none), and its round mark: the logo from /site-ads (ix-issue-data v1.0.249, logo), else the
              sponsor's initials on the title's ink, the same rule as the render.
          Nothing else changed.
   ============================================================ */
/* ix-site-ads-v1_0_16.js
   v1.0.16 (26 Nov 2026, Sponsored Label S1) ONE SPONSOR PHRASE.
          Jeff, 26 Nov (option A): every sponsor line says "<label> <name>",
          the same words as a paid article's ("Sponsored by" unless the
          publisher set its own). The words come from the page script
          (anchors.byWords, ix-article v1.0.20 / ix-franchise v1.1.7) or from
          /site-ads (labels.sponsored, ix-issue-data v1.0.217), so the
          "<franchise> is presented by" and "Presented by" lines above the
          card and on older saved issues now read "<label> <sponsor>".
          BY_WORDS stays only as the fallback for an older Data Worker, with
          a console line. Pairs with ix-site-ads-v1_0_8.css. Nothing else changed.
   v1.0.15 (23 Nov 2026, Publisher Portal S10): A SPONSOR'S BANNER GOES ABOVE THE CARD (Site-Ads-Placement-Rules v0.9, rule 2).
          Jeff, 23 Nov, against the canvas "Franchise sponsor placement · options v0.1" (boards B): on a franchise page and
          on a sponsored article page the sponsor's words and banner sit on the page colour under the masthead, in the
          shell's lead slot (IXShell.lead, .ixs-lead), not inside the card under the band or plate.
          1 · draw(): a holder of kind "sponsor" fills the lead slot: one line, "<franchise> is presented by <sponsor>"
              ("Presented by <sponsor>" when the page names no franchise), then the banner at the Lead's width ladder.
              A sponsor with no banner still gets the line. The page's own top slot (an.top) stays empty. With no lead
              slot (an older shell) the banner goes in an.top as before.
          2 · The page hides its own "Presented by": anchors may carry sponsorAbove(on), which this file calls with true
              when the sponsor went above the card and false when it did not. ix-article v1.0.18 and ix-franchise v1.1.6
              pass it. An article also passes franchiseName for the line.
          3 · UNCHANGED: a paid article's buyer keeps the top slot inside the card and the second banner after the last
              paragraph; with nobody paying the Lead holds the lead slot; the Lead is first in the rail on a sponsored
              page; the holder's customer is left out of every other spot.
          4 · PAST ISSUES, new layout: the fill now also rewrites the sponsor banner's label (.nlw-sponsorad-label) to
              "<franchise> is presented by", as today's story templates print it. Issues saved before 30 Oct still said
              "Sponsored by" there (seen on WLN-123A, 23 Nov).
          Pairs with ix-site-ads-v1_0_8.css (.ixsa-by). HARDCODING: HC-P-PP10-6 the two phrases " is presented by" and
          "Presented by" (BY_WORDS), platform words until the labels map takes them.
   ix-site-ads-v1_0_14.js
   v1.0.14 (16 Nov 2026, Performance Report S2 · build step 1): EVERY AD IT DRAWS OR FILLS SAYS WHO IT IS, for the site
          collector (ix-perf-site v1.0.0), which counts ads on its own and does not read GA4. watch() now marks the ad's
          link with data-ixp-ad (the same element_id GA4 gets: the sidebar's ADS id for a sidebar, else the banner's),
          data-ixp-adv (the CUSTOMERS id), data-ixp-slot (the spot: top, end, rail-1, inline-2, list-3, past-lead,
          past-<n>, past-sponsor-<slug>) and data-ixp-shape (banner or sidebar). Marked before the once-per-page check,
          so a redrawn spot is marked too. The GA4 events are unchanged (they stay while GA4 runs alongside as the check).
          Pairs with ix-site-ads-v1_0_7.css (unchanged). HARDCODING: none new.
   v1.0.13 (15 Nov 2026, SS-Fork A · Mechanics S6): v1.0.12 plus house ads on a
          past issue (the .nlw-ha rule below). v1.0.12 shipped without it.
   v1.0.12 (15 Nov 2026, SS-Fork A · Mechanics S6) A PAST ISSUE CARRIES THE
          CURRENT WEEK'S ADS (Jeff, 15 Nov, Legacy Sunset hand-off). On an
          issue page that is not the title's current issue, after /site-ads
          answers, the embedded render's banner slots and franchise-sponsor
          slots are filled from the current set:
            captured old issues (Legacy Sunset, ls-capture v0.1.9+):
              a[data-ls-ad="banner"][data-ls-slot="lead"] ← the Lead's banner;
              a[data-ls-ad="banner"][data-ls-slot="1..n"] ← the set's banners,
              in order, cycling when there are more slots than banners;
              [data-ls-ad="sponsor"][data-ls-art=<file>] ← that franchise's
              current sponsor name (removed when it has none).
            new-path issues (web-shell-v6, web-ba-banner-v4, web-ts-*):
              .nlw-ba > a in page order: the first is the Lead, the rest the
              set's banners; .nlw-ts with a non-empty [data-ix-franchise]:
              .nlw-sponsor-line / .nlw-band-sponsor ← "Presented by <name>",
              .nlw-sponsorad ← the sponsor's banner (both removed when the
              franchise has no current sponsor).
            house ads (.nlw-ha, new path): each kind present takes the current
            issue's words and link for that kind (houses[]); a kind the current
            issue does not carry is removed. The art stays (it is drawn per kind).
          Left alone on both paths: a paid article's own ad (a .nlw-ts whose
          data-ix-franchise is empty) and text ads. The splash is not in the
          render on either path and is served current already. A page with no marker of either kind is left exactly as
          saved. Which issue is current: site.current.url (the shell's own
          test). The franchise → sponsor ladder is the Worker's: /site-ads
          answers sponsors (keyed by franchise slug) and franchises[] (slug,
          names[], arts[]: ix-issue-data v1.0.185) to match a slot to a slug. Each
          filled slot is watched: ad_display / ad_click with position
          past-lead, past-<n> or past-sponsor-<slug>. A filled .nlw-ba is
          marked data-ix-pin="1" so ix-ba-rotate leaves it on a redraw.
          Pairs with ix-site-ads-v1_0_7.css (unchanged).
          HARDCODING: HC-P-SA6-1 the marker selectors above (the capture's
          and the templates' own class names).
   v1.0.11 (6 Nov 2026, SS-Fork A · Mechanics S5) A PAID ARTICLE OWNS ITS
          PAGE (Jeff, 6 Nov, on the Kitchen Wise test page: "a Paid Article
          should own the page; paid article at top and bottom, shut off
          sidebar"). On an article with a buyer (site.article.paid) this
          file draws the buyer's banner twice, in the page's top slot under
          "Presented by" (as before) and again after the article's last
          paragraph (ixsa-spot--end, position "end"; both banners keep the
          Lead's width ladder, .ixsa-spot--top), and nothing else: no
          rail, no phone inline spots, no Lead. With the rail hidden the
          shell lays the paper out at full card width, so the title, byline
          and hero span the card (ix-shell CSS v1.0.20, unchanged). A
          sponsored (franchise) article is unchanged: sponsor at the top,
          the week's rotation in the rail. Spec rule 2 gains this.
          Pairs with ix-site-ads-v1_0_7.css (.ixsa-spot--end).
          HARDCODING: none new.
   v1.0.10 (6 Nov 2026, SS-Fork A · Mechanics S5) THE ISSUE PAGE'S LEAD IS
          OFF UNTIL SETTINGS TURN IT ON (Jeff, 6 Nov: hide, not delete). On
          the issue page the Lead's banner is drawn only when the title's
          placement settings carry issueLead: true (PUBLISHERS settings-json
          siteAds, title override on TITLES-ADMIN). Absent or false = the
          shell's lead slot stays hidden and the gold band sits straight
          under the masthead (ix-shell CSS v1.0.20 collapses the empty slot).
          Every other page is unchanged. The ceremony (v1.0.9 label, framed
          card) is kept for the day the switch goes on. Pairs with
          ix-site-ads-v1_0_6.css. HARDCODING: none new.
   v1.0.9 (6 Nov 2026, SS-Fork A · Mechanics S5) THE LEAD ON THE ISSUE PAGE
          GETS ITS CEREMONY (Jeff, canvas V1 accepted): on the issue page
          only, the Lead's top spot carries the placement label above it
          (the title's label, "Local partners" on WLN; the top banner on
          every other page stays unlabelled, HC-P-CBS9c-2) and the class
          ixsa-spot--framed, which ix-site-ads-v1_0_6.css draws as a paper
          card with a hairline and shadow. Nothing else changes.
   v1.0.8 (6 Nov 2026, SS-Fork A · Mechanics S5) THE ISSUE PAGE GETS THE LEAD
          (Jeff, 6 Nov). On the issue page (NEWSLETTERS, kind issue) this file
          now runs for one thing only: the Lead's banner in the shell's lead
          slot between the masthead and the band (ix-shell v1.0.24 fires the
          drawn signal there). No rail, no inline, no list spots on the issue
          page: its own banners rotate inside the issue (ix-ba-rotate). Load
          this file on the NEWSLETTERS Template too. Pairs with
          ix-site-ads-v1_0_5.css.
   v1.0.7 (6 Nov 2026, SS-Fork A · Mechanics S5) RULE 1 REVERTED (Jeff, 6 Nov,
          on seeing v1.0.6 live; spec v0.6): the Lead's banner sits INSIDE the
          card, right under the plate (the gold band), on the paper, on every
          page at every width. Same code as v1.0.6: the shell's lead slot
          moved (ix-shell v1.0.20); only the words here change. Pairs with
          ix-site-ads-v1_0_4.css (unchanged).
   v1.0.6 (6 Nov 2026, SS-Fork A · Mechanics S5) BUILT TO THE FIVE RULES of
          Site-Ads-Placement-Rules-v0_5 (every placement question ruled 6 Nov).
          Pairs with ix-site-ads-v1_0_4.css, ix-shell v1.0.19 (the lead and span
          slots), ix-article v1.0.17, ix-franchise v1.1.5, ix-archives v1.2.2,
          ix-directory v1.1.7.
          RULE 1 · THE LEAD. When nobody paid or sponsored, the Lead's banner
                   is the first thing under the plate: the shell's lead slot
                   (IXShell.lead; v1.0.7: inside the card under the gold band,
                   on the paper). The same on every page, at every width. The page's
                   own top slot (an.top) is now only the holder's. The v1.0.5
                   band hack (a slot before .ixr-top) is gone: HC-P-CBS3-1
                   retires.
          RULE 2 · SPONSOR OR BUYER. Unchanged here: their banner in the page's
                   top slot at every width (the page prints "Presented by"
                   above it). The Lead moves to the first rail spot on
                   desktop and the first inline or list spot on phone. The
                   holder's customer is left out of every other spot.
          RULE 3 · RAIL AND PHONE. One order for both widths: the Lead (only
                   when it is not at the top), then the rotating ads. Desktop:
                   the rail, (Lead) + railRotating sidebars. Phone, articles:
                   the same ads in the same order, inline after the paragraphs
                   inlineAfter names, at most inlineCap (now six: WLN
                   [2,5,8,11,14,17]); a short article takes what its
                   paragraphs allow. Rotation as built (weighted, last page's
                   ads to the back).
          RULE 4 · SHAPES. Unchanged: a sidebar spot never takes a banner; an
                   ad without the shape is passed over. (Compile now catches
                   advertisers with no current sidebar: ipp-publish v2.72.)
          RULE 5 · LIST ADS, PHONE ONLY, LOOPING. Never a rail and list ads at
                   the same width. 1080 and wider: the rail only, no ads
                   between rows on Archives, Directory or franchise pages.
                   Under 1080: no rail; one banner after every <kind>ListEvery
                   rows (else listEvery; WLN 3), never after the last, all the
                   way down the list. The advertisers come in the rail's order
                   (the Lead first when it is not at the top); each takes the
                   spot's shape (a banner); when the order runs out it starts
                   again from the top (the loop), so a long list never runs
                   dry. GA4: a looped ad sends ad_display each time it shows
                   (per spot), replacing "once per ad per page" for list spots;
                   rail, inline and top spots still send once per page.
          FRANCHISE PAGES: the tool row and the hero live in the shell's span
                   slot (ix-franchise v1.1.5), so the rail starts under the
                   hero. The page hands the hero in its list items, so it
                   counts as the first story for the phone interval.
          HARDCODING (provisional, for the S5 delta)
            HC-P-SA4-1  the Lead slot's place (under the plate, inside the
                        card; v1.0.7) is a platform rule, not per title.
            HC-P-SA4-2  the phone list loop: the "Once" rule stays for rail,
                        inline and top spots and is lifted for phone list
                        spots (they cycle the order).
            HC-P-CBS9b-3 (changed) ad_display fires per display for a phone
                        list spot (keyed by spot), once per page elsewhere.
            HC-P-CBS9c-1 (changed) the top holder order is buyer, then
                        sponsor, then the Lead, at every width.
            HC-P-CBS3-1 retired.
   v1.0.5 (6 Nov 2026, SS-Fork A · Mechanics S3) THE LEAD IS THE SAME AT EVERY WIDTH (Jeff, 6 Nov: any
          ad on desktop goes on phone; the 4 Nov "no top banner on phone" rule is withdrawn; canvas of
          the seven cases accepted). Superseded by v1.0.6 (the band hack and the Archives/Directory
          under-the-plate slot are gone).
   v1.0.4 (4 Nov 2026, S9c) the list interval per page kind (Jeff): a page's
   v1.0.4 (4 Nov 2026, S9c) the list interval per page kind (Jeff): a page's
          list ad goes after every <kind>ListEvery-th card when that title
          placement setting is set (franchiseListEvery, directoryListEvery,
          archivesListEvery), else listEvery. WLN: franchise 3, directory 3.
   v1.0.3 (4 Nov 2026, S9c) franchise pages list one story per line (Jeff):
          their list ad goes after every franchiseListEvery-th story, an
          optional title placement setting (WLN: 3); without it listEvery.
          Pairs with ix-site-ads-v1_0_3.css (every banner 560 on desktop).
   v1.0.2 (4 Nov 2026, S9c) Jeff, after the live test: the Lead's top banner
          now opens Archives and Directory too (1080px and wider, under the
          band), and leaves their lists to the other ads. The Lead's top
          banner and every list ad are drawn at most 560 wide at 1080px and
          wider (class ixsa-spot--lead on the Lead's top spot); a buyer's or
          sponsor's top banner keeps 700. Pages hand over their top slot
          (.ixsa-topslot) with IXSiteAds.anchors({ top }).
   v1.0.1 (4 Nov 2026, S9c) franchise pages take the top-banner rule; the
          sponsor panel, the franchise slot and the house card are gone;
          the rail signal (html.ixsa-rail-on) for three-across cards.
          v1.0.0 was committed but never loaded by any template.
   INBXIFY · Site ads · one module for every code-built page.
   Code-Built Site S9b, 3 Nov 2026; top banner S9c, 4 Nov 2026. Needs ix-issue-data v1.0.145+ (GET /site-ads),
   ix-shell v1.0.15+ (the rail slot and the drawn hook) and the page scripts
   that name their anchors (ix-article v1.0.15 (S9c), ix-archives v1.1.5,
   ix-directory v1.1.5, ix-franchise v1.1.3). Pairs with ix-site-ads-v1_0_1.css.

   WHAT IT DOES
     The PubPlan chose the week's ads (the title's current issue). This file
     only arranges them on the page. It never selects, never blocks a
     competitor (ruling 1, S9): it shuffles what the Worker sends.

     Order     The Lead first, pinned. The rest shuffled (Fisher-Yates, as
               ix-ba-rotate v1.0.1), weighted by placements: an ad bought twice
               is twice as likely to land early. ?norotate=1 shows the saved
               order.
     No repeat The rotating ads a reader saw on the last page go to the back
               of the queue on this page (sessionStorage, per title). The
               Lead and a sponsor are exempt.
     Shapes    A rail or phone-inline spot takes a sidebar; a list spot takes
               a banner. An ad without the shape a spot needs is passed over
               and the next ad moves up. A banner is never scaled into a
               sidebar spot. Only approved shapes reach the page (the Worker
               sends a picture only when its ADS approval field reads
               Approved).
     Once      Every ad shows at most once on a page, except a phone list
               spot (v1.0.6): there the order cycles down the list.
     Rows      A list ad never splits a row of a card grid: it goes after the
               last card of the row holding the listEvery-th card, and the
               count starts again after it.
     Sticky    A rail short enough to fit the window stays in view while the
               reader scrolls (the paper is usually much longer than the
               rail); a taller rail scrolls with the page.
     Widths    1080px and wider: the rail beside the paper, no list ads.
               Narrower: no rail; phone inline spots after paragraphs
               (articles) or list spots (every other page). Crossing 1080
               redraws in the same order (no new shuffle, no second display
               event for rail, inline or top spots).

   THE PAGE KINDS (v1.0.6, Site-Ads-Placement-Rules-v0_5)
     every page  Top: a buyer's or sponsor's banner in the page's own top slot
                (an.top, under "Presented by"), else the Lead's banner in the
                shell's lead slot under the plate (v1.0.7). Whoever holds the top is
                left out of every other spot (and any ad of the same
                customer). A holder with no approved banner leaves the top
                empty (the Lead never stands in over a buyer or a sponsor).
                The words ("Presented by ...") are the page's, not this file's.
     article    Rail: (the Lead) + railRotating sidebars under the placement
                label. Phone: the same ads in the same order, after the
                paragraphs inlineAfter names, at most inlineCap.
     archives,  Rail as an article. Phone: no rail; one banner after every
     directory, <kind>ListEvery-th row (else listEvery), never after the last,
     franchise  cycling the order. The franchise sponsor's banner comes from
                /site-ads (sponsors[slug]), else site.franchise.sponsor.

   THE RAIL SIGNAL (S9c)
     While the rail shows, <html> carries the class ixsa-rail-on, and each
     change fires "ixsa:rail" on document with detail { on }. ix-franchise
     uses it to set its cards three across beside the rail (Jeff, 4 Nov).

   HOW A PAGE CALLS IT
     The shell (v1.0.19) fires "ixs:drawn" on document once the page script's
     promise settles, with detail { kind, site, paper, rail, lead, span, title }. Before
     that, the page script hands its anchors over:
       IXSiteAds.anchors({
         paras:  [p, p, ...]            article body paragraphs, in order
         list:   { host, items: [...] } list cards, in order (ads go after
                                        every listEvery-th card, inside host)
         top:    element                article and franchise: the empty
                                        top-banner slot for a buyer or
                                        sponsor, filled here
         paid:   site.article.paid      article only
         sponsor: the sponsor           site.article.sponsor or site.franchise.sponsor
         franchise: { slug, name, bandColor }   franchise page only
       });

   GA4 (ruling 8, S9) · existing dimensions only
     ad_display  when half the ad is on screen for half a second
                 (HC-P-CBS9b-3): once per ad per page for top, rail and
                 inline spots; once per spot on a phone list (a looped ad
                 counts each time it shows). ad_click on every click.
     Parameters: advertiser_id, advertiser, element_id, element_name,
     element_type (banner | sidebar), page_type, element_position
     (top, rail-1, inline-2, list-1), newsletter_id,
     newsletter_name. Sent through gtag when present, else dataLayer.

   NOTHING IS TYPED PER TITLE. Placement settings come from PUBLISHERS
   settings-json (title override on TITLES-ADMIN) through the Worker. No
   placement settings = no site ads (the Worker's problems[] says why, and
   the console repeats it).

   HARDCODING (provisional, for the S9b delta)
     HC-P-CBS9b-1  the 1080px break (WIDE), platform constant (Scoping v0.2 rule 11).
     HC-P-CBS9b-2  sessionStorage key ixsa-seen:<title>, one page of memory.
     HC-P-CBS9b-3  display rule 50% for 500 ms (VIS_RATIO, VIS_MS), platform constant;
                   once per page per spot kind, per display on a phone list spot (v1.0.6).
     HC-P-CBS9b-4  retired in S9c (the house ad card left with the franchise slot).
     HC-P-CBS9b-5  shapes per spot: rail and phone inline = sidebar; list and
                   top = banner.
     HC-P-CBS9c-1  the top-banner holder order: buyer, then sponsor, then the
                   Lead, at every width (v1.0.6).
     HC-P-CBS9c-3  the pages with a holder's top banner: article, franchise
                   (TOP_KINDS; Archives and Directory have no holder, v1.0.6).
     HC-P-CBS9b-8  the rail stays in view (sticky, 24px from the top) when it
                   fits the window with 48px to spare; a taller rail scrolls
                   with the page.
*/
(function () {
  'use strict';
  if (window.IXSiteAds) return;
  var PREVIEW = (function () { try { return window.name === 'ix-preview'; } catch (e) { return false; } })();   // v1.0.18
  if (PREVIEW) {                                                               // v1.0.18: the Asset Preview's frame shows no ads
    window.IXSiteAds = { version: '1.0.18', preview: true, anchors: function () {} };
    window.IXSiteAdsPending = null;
    return;
  }

  var VERSION = '1.0.21';
  var AD_FROM = 'From';   // v1.0.17 · HC-P-NM1-6: fallback lead-in for a refilled banner label (token label-ad-from)
  var BY_WORDS = { withFranchise: ' is presented by', plain: 'Presented by' };   // HC-P-PP10-6
  var TOP_KINDS = ['article', 'franchise'];   // HC-P-CBS9c-3: pages that can have a holder (buyer or sponsor)
  var WIDE = 1080;                    // HC-P-CBS9b-1
  var HOME_RAIL_MIN = 1280, HOME_RAIL_ADS = 5;   // v1.0.21, HC-P-TFP2-13: the front page's rail
  var VIS_RATIO = 0.5, VIS_MS = 500;  // HC-P-CBS9b-3
  var SEEN = 'ixsa-seen:';            // HC-P-CBS9b-2

  var doc = document;
  var state = { anchors: null, ctx: null, data: null, order: null, drawnWide: null, shown: {}, seenNow: [] };

  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safeHref(u) { u = String(u || '').trim(); return /^(https?:|mailto:|tel:)/i.test(u) ? u : ''; }
  function warn(m) { try { console.warn('[ix-site-ads] ' + m); } catch (e) {} }
  function info(m) { try { console.info('[ix-site-ads] ' + m); } catch (e) {} }
  function isWide() { return window.matchMedia('(min-width:' + WIDE + 'px)').matches; }
  function noRotate() { try { return /[?&]norotate=1\b/.test(location.search); } catch (e) { return false; } }
  function worker() { return (window.IXShell && window.IXShell.worker) || 'https://ix-issue-data.jeff-2cd.workers.dev'; }

  /* ── the order ── */
  function shuffle(list) {
    var a = list.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function readSeen(title) { try { return JSON.parse(sessionStorage.getItem(SEEN + title) || '[]') || []; } catch (e) { return []; } }
  function writeSeen(title, ids) { try { sessionStorage.setItem(SEEN + title, JSON.stringify(ids)); } catch (e) {} }

  function buildOrder(d, title, excludeIds) {
    var ads = (d.ads || []).filter(function (a) { return excludeIds.indexOf(a.adId) < 0; });
    var lead = null, rest = [];
    ads.forEach(function (a) { if (a.adId === d.lead && !lead) lead = a; else rest.push(a); });
    if (noRotate()) return (lead ? [lead] : []).concat(rest);
    // Weighted: one ticket per placement, shuffle the tickets, keep each ad's first ticket.
    var tickets = [];
    rest.forEach(function (a) { var n = Math.max(1, parseInt(a.placements, 10) || 1); for (var i = 0; i < n; i++) tickets.push(a); });
    var seenIds = {}, order = [];
    shuffle(tickets).forEach(function (a) { if (!seenIds[a.adId]) { seenIds[a.adId] = 1; order.push(a); } });
    // No repeat: last page's rotating ads go to the back, in their new order.
    var last = readSeen(title);
    var fresh = order.filter(function (a) { return last.indexOf(a.adId) < 0; });
    var stale = order.filter(function (a) { return last.indexOf(a.adId) >= 0; });
    return (lead ? [lead] : []).concat(fresh, stale);
  }

  /* One queue per page draw: each spot takes the next unused ad with its shape. */
  function Queue(order) { this.order = order; this.used = {}; this.held = {}; this.cyc = {}; }
  Queue.prototype.take = function (shape) {
    for (var i = 0; i < this.order.length; i++) {
      var a = this.order[i];
      if (this.used[a.adId]) continue;
      if (!a[shape]) continue;            // move up: the next ad with this shape takes the spot
      this.used[a.adId] = 1;
      return a;
    }
    return null;
  };
  Queue.prototype.mark = function (id) { if (id) this.used[id] = 1; };
  /* v1.0.6 · the phone list loop (rule 5): the ads with this shape that are
     not held out of the page (the holder, the Lead at the top), in order,
     cycled. Ads already placed by the rail/inline pass are still in the cycle:
     the list is the only pass under 1080, so nothing repeats on one page
     until the order runs out. */
  Queue.prototype.cycle = function (shape) {
    var pool = this.order.filter(function (a) { return a[shape] && !this.held[a.adId]; }, this);
    if (!pool.length) return null;
    var i = this.cyc[shape] || 0;
    this.cyc[shape] = (i + 1) % pool.length;
    return pool[i];
  };
  Queue.prototype.hold = function (id) { if (id) { this.used[id] = 1; this.held[id] = 1; } };

  /* ── GA4 ── */
  function params(ad, type, pos) {
    var c = state.ctx || {}, iss = (state.data && state.data.issue) || {};
    return {
      advertiser_id: ad.customerId || '', advertiser: ad.advertiser || '',
      element_id: (type === 'sidebar' && ad.sidebarAdId) ? ad.sidebarAdId : (ad.adId || ''),
      element_name: ad.adName || '', element_type: type,
      page_type: c.kind || '', element_position: pos,
      newsletter_id: iss.nlId || '', newsletter_name: iss.code || ''
    };
  }
  function send(name, p) {
    try {
      if (typeof window.gtag === 'function') { window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, p)); return; }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name }, p));
    } catch (e) {}
  }
  var io = null;
  function watch(node, ad, type, pos) {
    var key = (ad.adId || '') + ':' + type + (pos.indexOf('list-') === 0 ? ':' + pos : '');   // v1.0.6: a looped list spot counts each time (HC-P-SA4-2)
    var mk = params(ad, type, pos);                                     // v1.0.14: the collector's markers
    node.setAttribute('data-ixp-ad', mk.element_id); node.setAttribute('data-ixp-adv', mk.advertiser_id);
    node.setAttribute('data-ixp-slot', pos); node.setAttribute('data-ixp-shape', type);
    node.addEventListener('click', function () { send('ad_click', params(ad, type, pos)); });
    if (state.shown[key]) return;                // once per ad per page (rail, inline, top), also across a redraw
    if (!('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var n = en.target;
        if (en.isIntersecting && en.intersectionRatio >= VIS_RATIO) {
          if (!n._ixsaT) n._ixsaT = setTimeout(function () {
            n._ixsaT = null;
            if (state.shown[n._ixsaKey]) { io.unobserve(n); return; }
            state.shown[n._ixsaKey] = 1;
            send('ad_display', n._ixsaP);
            io.unobserve(n);
          }, VIS_MS);
        } else if (n._ixsaT) { clearTimeout(n._ixsaT); n._ixsaT = null; }
      });
    }, { threshold: [0, VIS_RATIO, 1] });
    node._ixsaKey = key; node._ixsaP = params(ad, type, pos);
    io.observe(node);
  }

  /* ── drawing ── */
  function picture(src, alt) { var i = el('img', 'ixsa-img'); i.src = src; i.alt = alt || ''; i.loading = 'lazy'; i.decoding = 'async'; return i; }
  function adLink(ad, src) {
    var h = safeHref(ad.link);
    var a = el(h ? 'a' : 'div', 'ixsa-a');
    if (h) { a.href = h; a.target = '_blank'; a.rel = 'noopener sponsored'; }
    a.appendChild(picture(src, ad.advertiser));
    return a;
  }
  function label(text) { return el('div', 'ixsa-label', text); }
  function spot(ad, type, pos, cls, withLabel) {
    var box = el('aside', 'ixsa-spot ixsa-spot--' + type + (cls ? ' ' + cls : ''));
    box.setAttribute('data-ixsa-pos', pos);
    if (withLabel && state.data.placement.label) box.appendChild(label(state.data.placement.label));
    var a = adLink(ad, ad[type]);
    box.appendChild(a);
    watch(a, ad, type, pos);
    return box;
  }
  /* The rail stays in view while the reader scrolls a long page, when it is
     short enough to fit the window with room above and below (HC-P-CBS9b-8). */
  function stick(inner, rail) {
    if (rail.hidden) return;
    var fit = function () { inner.classList.toggle('ixsa-rail--stick', inner.offsetHeight + 48 <= window.innerHeight); };
    fit();
    if (!rail._ixsaFit) { rail._ixsaFit = true; window.addEventListener('resize', function () { var x = rail.querySelector('.ixsa-rail-in'); if (x) x.classList.toggle('ixsa-rail--stick', x.offsetHeight + 48 <= window.innerHeight); }); }
  }

  /* the index of the last card on the row that holds items[i] (its own grid's columns) */
  function rowEnd(items, i) {
    var n = items[i], par = n.parentNode, cols = 1;
    try {
      var g = getComputedStyle(par);
      if (g.display.indexOf('grid') >= 0) cols = g.gridTemplateColumns.split(' ').filter(Boolean).length || 1;
    } catch (e) {}
    if (cols < 2) return i;
    var sib = Array.prototype.filter.call(par.children, function (k) { return !k.hasAttribute('data-ixsa'); });
    var pos = sib.indexOf(n), last = Math.min(sib.length - 1, Math.ceil((pos + 1) / cols) * cols - 1);
    var end = items.indexOf(sib[last]);
    return end < 0 ? i : end;
  }

  function clear() {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-ixsa]'), function (n) { n.parentNode && n.parentNode.removeChild(n); });
    var rail = state.ctx && state.ctx.rail;
    if (rail) { rail.innerHTML = ''; rail.hidden = true; }
    var an = state.anchors || {};
    var lead = state.ctx && state.ctx.lead;                                 // v1.0.6: the shell's lead slot
    [an.top, lead].forEach(function (x) { if (x) { x.innerHTML = ''; x.hidden = true; } });
    if (an.strips) Object.keys(an.strips).forEach(function (k) { var s = an.strips[k]; if (s) { s.innerHTML = ''; s.hidden = true; } });   // v1.0.21
  }
  function mark(n) { n.setAttribute('data-ixsa', ''); return n; }

  /* S9c · who holds the article's top banner: the buyer, else the sponsor.
     Both come from /site (site.article), approved shapes only. null when
     nobody pays. A holder with no approved banner is still the holder. */
  function holderOf(an, d) {
    var pd = an.paid, sp = an.sponsor;
    var fs = (an.franchise && d && d.sponsors) ? d.sponsors[an.franchise.slug] : null;   // franchise page: /site-ads knows its ad
    if (fs) sp = { name: (sp && sp.name) || fs.advertiser || fs.adName, ad: fs.banner || (sp && sp.ad), link: fs.link || (sp && sp.link),
      customerId: fs.customerId, adId: fs.adId };
    if (pd && (pd.name || pd.adId || pd.customerId)) {
      return { kind: 'paid', adId: pd.adId || '', adName: pd.name || '', customerId: pd.customerId || '',
        advertiser: pd.name || '', banner: safeHref(pd.banner) || safeHref(pd.ad), link: pd.link };
    }
    if (sp && (sp.name || sp.ad || sp.customerId)) {
      return { kind: 'sponsor', adId: sp.adId || '', adName: sp.name || '', customerId: sp.customerId || '',
        advertiser: sp.name || '', banner: safeHref(sp.ad), link: sp.link };
    }
    return null;
  }
  /* v1.0.15 · the sponsor's line over its banner, above the card */
  function sponsorWords(an) {                               // v1.0.16: one phrase, from the page or /site-ads
    var w = String((an && an.byWords) || (state.data && state.data.labels && state.data.labels.sponsored) || '').trim();
    if (!w && !state.warnedWords) { state.warnedWords = true; warn('No sponsor label from the page or /site-ads (needs ix-issue-data v1.0.217), so the old words show.'); }
    return w;
  }
  function byLine(holder, an) {
    /* The franchise's name as readers know it: /site-ads carries the short
       name (PRODUCT LIBRARY Short Name, e.g. "Pet Spotlight"), the same one
       the past-issue label uses. The page's own name stands in until then. */
    var sps = (state.data && state.data.sponsors) || {}, known = '';
    if (an.franchise && an.franchise.slug && sps[an.franchise.slug]) known = sps[an.franchise.slug].franchise || '';
    else if (holder.customerId) {
      var hits = Object.keys(sps).filter(function (k) { return sps[k] && sps[k].customerId === holder.customerId; });
      if (hits.length === 1) known = sps[hits[0]].franchise || '';
    }
    var fr = String(known || (an.franchise && an.franchise.name) || an.franchiseName || '').trim();
    var row = el('div', 'ixsa-by');
    var words = sponsorWords(an);                            // v1.0.16
    row.appendChild(el('span', 'ixsa-by-l', words || (fr ? fr + BY_WORDS.withFranchise : BY_WORDS.plain)));
    var h = safeHref(holder.link);
    var n = el(h ? 'a' : 'span', 'ixsa-by-n', holder.advertiser || holder.adName || '');
    if (h) { n.href = h; n.target = '_blank'; n.rel = 'noopener sponsored'; }
    row.appendChild(n);
    return row;
  }
  function topSpot(ad, isLead, pos) {                       // v1.0.11: pos = 'top' (default) or 'end'
    pos = pos || 'top';
    var framed = isLead && state.ctx && state.ctx.kind === 'issue';                 // v1.0.9: the issue page's Lead
    var box = el('aside', 'ixsa-spot ixsa-spot--banner ixsa-spot--top' + (isLead ? ' ixsa-spot--lead' : '') + (framed ? ' ixsa-spot--framed' : ''));
    box.setAttribute('data-ixsa-pos', pos);
    if (framed && state.data && state.data.placement && state.data.placement.label) box.appendChild(label(state.data.placement.label));
    var a = adLink(ad, ad.banner);
    box.appendChild(a);
    watch(a, ad, 'banner', pos);
    return box;
  }

  /* S9c · tell the page whether the rail shows (html.ixsa-rail-on and the
     "ixsa:rail" event), so a card grid can go three across beside it */
  function railState(on) {
    if (state.railOn === on) return;
    state.railOn = on;
    doc.documentElement.classList.toggle('ixsa-rail-on', on);
    try { doc.dispatchEvent(new CustomEvent('ixsa:rail', { detail: { on: on } })); } catch (e) {}
  }


  /* ── v1.0.12 · current-week ads on a past issue ── */
  function samePath(href) {
    var a = String(href || '').replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase();
    var b = location.pathname.replace(/\/+$/, '').toLowerCase();
    return !!a && a === b;
  }
  function isPastIssue() {
    var c = state.ctx; if (!c || c.kind !== 'issue') return false;
    var cur = c.site && c.site.current && c.site.current.url;
    return !!cur && !samePath(cur);
  }
  function initialsOf(name) {                                       // v1.0.17 · the render's rule (ix-issue-data initialsOf)
    return String(name || '').trim().split(/\s+/).filter(function (w) { return /^[A-Za-z0-9]/.test(w); }).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  }
  function relabel(a, ad, oldName) {                                // v1.0.17 · the banner's own name label follows its ad
    var lab = a.querySelector('.nlw-ba-label'); if (!lab || !ad.advertiser) return;
    var t = lab.textContent || '', o = String(oldName || '');
    var pre = (o && t.length > o.length && t.slice(-o.length) === o) ? t.slice(0, t.length - o.length) : AD_FROM + ' ';
    lab.textContent = pre + ad.advertiser;
  }
  function setBanner(a, ad, pos) {                                  // one filled link: href, img, watch
    var oldImg = a.querySelector('img'), oldName = oldImg ? oldImg.getAttribute('alt') : '';   // v1.0.17
    var h = safeHref(ad.link);
    if (h) { a.href = h; a.target = '_blank'; a.rel = 'noopener sponsored'; } else a.removeAttribute('href');
    var img = a.querySelector('img');
    if (!img) { img = doc.createElement('img'); a.textContent = ''; a.appendChild(img); }
    img.src = ad.banner; img.alt = ad.advertiser || ''; img.removeAttribute('srcset'); img.removeAttribute('sizes');
    relabel(a, ad, oldName);                                        // v1.0.17
    a.setAttribute('data-ixsa-filled', pos);
    watch(a, ad, 'banner', pos);
  }
  function fillPastIssue() {
    var d = state.data, c = state.ctx;
    if (!d || !c || !isPastIssue() || state.pastFilled) return;
    var root = c.paper || doc;
    var lsBanners = Array.prototype.slice.call(root.querySelectorAll('a[data-ls-ad="banner"]'));
    var lsSponsors = Array.prototype.slice.call(root.querySelectorAll('[data-ls-ad="sponsor"]'));
    var nlBanners = Array.prototype.slice.call(root.querySelectorAll('.nlw-ba'));
    var nlStories = Array.prototype.slice.call(root.querySelectorAll('.nlw-ts, .nlw-fa'));
    var nlHouses = root.querySelectorAll('.nlw-ha').length;
    if (!lsBanners.length && !lsSponsors.length && !nlBanners.length && !nlStories.length && !nlHouses) return;   // no marker: the page stays as saved
    state.pastFilled = true;
    var banners = (state.order || []).filter(function (a) { return a.banner; });
    var lead = banners.filter(function (a) { return a.adId === d.lead; })[0] || banners[0] || null;
    var rest = banners.filter(function (a) { return a !== lead; });
    var nth = function (i) { return rest.length ? rest[i % rest.length] : lead; };
    var filled = 0, k;
    // banners · captured issues
    if (lead) lsBanners.forEach(function (a) {
      var slot = a.getAttribute('data-ls-slot');
      if (slot === 'lead') { setBanner(a, lead, 'past-lead'); filled++; return; }
      k = parseInt(slot, 10) || 1; setBanner(a, nth(k - 1), 'past-' + k); filled++;
    });
    // banners · new path (the first .nlw-ba in page order is the Lead)
    if (lead) nlBanners.forEach(function (box, i) {
      var a = box.querySelector(':scope > a'); if (!a) return;
      setBanner(a, i === 0 ? lead : nth(i - 1), i === 0 ? 'past-lead' : 'past-' + i);
      box.setAttribute('data-ix-pin', '1'); filled++;
    });
    // sponsors · /site-ads sponsors is keyed by franchise slug; franchises[] maps art file names and names to a slug
    var sponsors = d.sponsors || {}, byArt = {}, byName = {};
    (d.franchises || []).forEach(function (fr) {
      (fr.arts || []).forEach(function (a) { byArt[String(a).toLowerCase()] = fr.slug; });
      (fr.names || []).forEach(function (n) { byName[String(n).trim().toLowerCase()] = fr.slug; });
    });
    var spOf = function (slug) { var sp = slug && sponsors[slug]; return sp && (sp.sponsorName || sp.advertiser) ? sp : null; };
    lsSponsors.forEach(function (n) {
      var art = String(n.getAttribute('data-ls-art') || '').toLowerCase();
      var slug = art ? byArt[art] : '';
      if (!slug) return;                                              // not a franchise this title knows: left as saved
      var sp = spOf(slug);
      if (!sp) { if (n.parentNode) n.parentNode.removeChild(n); return; }   // a known franchise with no current sponsor
      var m = /^(.*?sponsored\s+by:?\s*)/i.exec(n.textContent || '');
      n.textContent = (m ? m[1] : 'Sponsored by: ') + (sp.sponsorName || sp.advertiser);
      n.setAttribute('data-ixsa-filled', 'past-sponsor-' + slug);
      filled++;
    });
    nlStories.forEach(function (st) {
      var fr = st.querySelector('[data-ix-franchise]');
      var name = fr ? String(fr.getAttribute('data-ix-franchise') || '').trim() : '';
      if (!name) return;                                            // a paid article's own ad: kept
      var slug = byName[name.toLowerCase()];
      if (!slug) return;                                              // not a franchise this title knows: left as saved
      var sp = spOf(slug);
      var line = st.querySelector('.nlw-sponsor-line'), band = (st.parentNode && st.parentNode.querySelector) ? st.parentNode.querySelector('.nlw-band-sponsor') : null, ad = st.querySelector('.nlw-sponsorad');
      if (!sp) { [line, band, ad].forEach(function (x) { if (x && x.parentNode) x.parentNode.removeChild(x); }); return; }
      var words = sponsorWords(state.anchors);                 // v1.0.16
      [line, band].forEach(function (x) { if (x) { x.textContent = (words || BY_WORDS.plain) + ' '; var b = doc.createElement('b'); b.textContent = sp.sponsorName || sp.advertiser; x.appendChild(b); } });
      if (ad) {
        var lab = ad.querySelector('.nlw-sponsorad-label');                    // v1.0.15: today's words on an older saved issue
        if (lab) lab.textContent = words ? words + ' ' + (sp.sponsorName || sp.advertiser) : (sp.franchise ? sp.franchise + BY_WORDS.withFranchise : BY_WORDS.plain);   // v1.0.16
        var a = ad.querySelector(':scope > a') || ad.querySelector('a');   // v1.0.17: the banner, not the row's Visit link
        var row = ad.querySelector('.nlw-srow');                                   // v1.0.17: the sponsor row
        if (row && sp.banner) {
          var nm = sp.sponsorName || sp.advertiser, who = row.querySelector('.nlw-swho');
          if (who) { who.textContent = words || BY_WORDS.plain; var bb = doc.createElement('b'); bb.textContent = nm; who.appendChild(bb); }
          var vis = row.querySelector('.nlw-svisit'), vh = safeHref(sp.link);
          if (vis) { if (vh) vis.href = vh; else if (vis.parentNode) vis.parentNode.removeChild(vis); }
          var mk = row.querySelector('.nlw-smark');
          if (mk) {
            mk.textContent = '';
            if (sp.logo) { var li = doc.createElement('img'); li.src = sp.logo; li.alt = ''; mk.appendChild(li); mk.classList.remove('nlw-smark--ini'); }
            else { mk.textContent = initialsOf(nm); mk.classList.add('nlw-smark--ini'); }
          }
        }
        if (sp.banner && a) { setBanner(a, { adId: sp.adId, link: sp.link, banner: sp.banner, advertiser: sp.sponsorName || sp.advertiser, customerId: sp.customerId }, 'past-sponsor-' + slug); }
        else if (ad.parentNode) ad.parentNode.removeChild(ad);
      }
      filled++;
    });
    // house ads · new path: each .nlw-ha of a kind takes the current issue's words for that kind; a kind not in the
    // current issue is removed (the art is kind-specific and baked into the render, so kinds are matched, not reordered)
    var houses = d.houses || [], hoByKind = {};
    houses.forEach(function (h) { if (h.kind && !hoByKind[h.kind]) hoByKind[h.kind] = h; });
    if (houses.length) Array.prototype.slice.call(root.querySelectorAll('.nlw-ha')).forEach(function (ha) {
      var m = /nlw-ha--([a-z0-9-]+)/.exec((ha.className || '').replace(/nlw-ha--(left|center|right)\b/g, ''));
      var kind = m ? m[1] : '';
      var h = kind && hoByKind[kind];
      if (!h) { if (ha.parentNode) ha.parentNode.removeChild(ha); filled++; return; }
      var set = function (sel, text) { var n = ha.querySelector(sel); if (!n) return; if (text) n.textContent = text; else if (n.parentNode) n.parentNode.removeChild(n); };
      set('.nlw-ha-eyebrow', h.eyebrow); set('.nlw-ha-headline', h.headline); set('.nlw-ha-copy', h.copy);
      var cta = ha.querySelector('.nlw-ha-cta');
      if (cta) { if (h.button) cta.textContent = h.button; if (cta.tagName === 'A' && safeHref(h.link)) cta.href = h.link; }
      ha.setAttribute('data-ixsa-filled', 'past-house-' + kind);
      filled++;
    });
    info('past issue: ' + filled + ' slot' + (filled === 1 ? '' : 's') + ' filled from the current set');
  }
  function draw() {
    var d = state.data, c = state.ctx, an = state.anchors || {};
    if (!c) return;
    var wide = isWide();
    var homeRail = c.kind === 'home' && window.matchMedia('(min-width:' + HOME_RAIL_MIN + 'px)').matches;   // v1.0.21
    state.drawnWide = wide; state.drawnHomeRail = homeRail;
    clear();

    /* THE TOP (rules 1 and 2). A buyer or sponsor holds the page's own top
       slot (an.top) at every width, even before /site-ads answers (their
       picture comes with the page). Nobody: the Lead's banner in the shell's
       lead slot under the plate, at every width (HC-P-SA4-1). */
    var holder = TOP_KINDS.indexOf(c.kind) >= 0 ? holderOf(an, d) : null;   // Archives and Directory have no holder
    var leadTop = false;
    var sponsorTop = false;                                                  // v1.0.15: the sponsor went above the card
    if (holder) {
      if (holder.kind === 'sponsor' && c.lead) {                             // rule 2, v0.9
        c.lead.appendChild(byLine(holder, an));
        if (holder.banner) c.lead.appendChild(topSpot(holder, false));
        c.lead.classList.add('ixs-lead--by'); c.lead.hidden = false; sponsorTop = true;
      } else if (holder.banner && an.top) { an.top.appendChild(topSpot(holder, false)); an.top.hidden = false; }
    } else if (d && state.order && c.lead && c.kind !== 'home' && !(c.kind === 'issue' && !(d.placement && d.placement.issueLead === true))) {   // v1.0.20: no top banner on the front page   // v1.0.10: the issue page's Lead waits for issueLead: true
      for (var t = 0; t < state.order.length; t++) {
        if (state.order[t].adId === d.lead && state.order[t].banner) { c.lead.appendChild(topSpot(state.order[t], true)); c.lead.hidden = false; leadTop = true; break; }
      }
    }
    if (c.lead && !sponsorTop) c.lead.classList.remove('ixs-lead--by');
    if (typeof an.sponsorAbove === 'function') { try { an.sponsorAbove(sponsorTop); } catch (e) { warn('sponsorAbove: ' + (e && e.message || e)); } }
    if (!d || !state.order || c.kind === 'issue') { railState(false); return; }   // v1.0.8: the issue page takes the Lead only
    if (holder && holder.kind === 'paid') {                                        // v1.0.11: a paid article owns its page
      var last = an.paras && an.paras.length ? an.paras[an.paras.length - 1] : null;
      if (holder.banner && last && last.parentNode) {
        var end = topSpot(holder, false, 'end');
        end.classList.add('ixsa-spot--end');   // keeps ixsa-spot--top: the Lead's width ladder (700 / 595 tablet / 560 desktop)
        last.parentNode.insertBefore(mark(end), last.nextSibling);
      }
      railState(false); return;
    }

    var p = d.placement;
    var q = new Queue(state.order);
    var seenNow = [];
    var take = function (shape) { var a = q.take(shape); if (a && a.adId !== d.lead) seenNow.push(a.adId); return a; };

    if (holder) {                                                   // the holder never repeats: its ad, and its customer's
      q.hold(holder.adId);
      if (holder.customerId) state.order.forEach(function (a) { if (a.customerId && a.customerId === holder.customerId) q.hold(a.adId); });
    }
    if (leadTop) q.hold(d.lead);                                    // the Lead holds the top: out of every other spot

    /* RULE 3 · one count for both widths: the Lead when it is in the order, plus railRotating */
    var leadIn = false;
    for (var i = 0; i < state.order.length; i++) {
      var o = state.order[i];
      if (o.adId === d.lead && o.sidebar && !q.used[o.adId]) leadIn = true;
    }
    var want = c.kind === 'home' ? (homeRail ? HOME_RAIL_ADS : 0) : (leadIn ? 1 : 0) + p.railRotating;   // v1.0.21: the front page's rail takes 5 from 1280, none below

    /* the rail (1080 and wider) */
    if (wide && c.rail && (c.kind !== 'home' || homeRail)) {   // v1.0.21: the front page's rail only from 1280
      var rail = c.rail, inner = el('div', 'ixsa-rail-in'), n = 0;
      if (p.label) rail.setAttribute('aria-label', p.label);
      var stack = el('div', 'ixsa-rail-stack');
      if (p.label) stack.appendChild(label(p.label));
      for (var k = 0; k < want; k++) {
        var a = take('sidebar'); if (!a) break;
        n++; stack.appendChild(spot(a, 'sidebar', 'rail-' + n, (c.kind === 'home' && a.adId === d.lead) ? 'ixsa-spot--framed ixsa-spot--leadrail' : '', false));   // v1.0.20
      }
      if (n) inner.appendChild(stack);
      if (inner.children.length) rail.appendChild(inner);
      rail.hidden = !rail.children.length;
      stick(inner, rail);
    }
    railState(!!(wide && c.rail && !c.rail.hidden));

    /* v1.0.21 · the front page's "Local partners" rows (1080 and wider): every sidebar the rail did not take */
    if (wide && c.kind === 'home' && an.strips) {
      var names = homeRail ? ['afterStories', 'beforeSections'] : ['afterLead', 'afterStories', 'beforeRecent', 'beforeSections'];
      var hosts = names.map(function (nm) { return an.strips[nm]; }).filter(function (h) { return h && h.parentNode; });
      var restAds = [], ra;
      while ((ra = take('sidebar'))) restAds.push(ra);
      var sn = 0, from = 0;
      hosts.forEach(function (h, hi) {
        var count = Math.ceil((restAds.length - from) / (hosts.length - hi));   // as evenly as they go, the extra ones first
        if (count <= 0) return;
        var row = el('div', 'ixfp-adstrip-g');
        restAds.slice(from, from + count).forEach(function (sa) {
          sn++; row.appendChild(spot(sa, 'sidebar', 'strip-' + sn, 'ixsa-spot--strip' + (sa.adId === d.lead ? ' ixsa-spot--framed ixsa-spot--leadrail' : ''), false));
        });
        from += count;
        h.innerHTML = '';
        if (p.label) h.appendChild(el('p', 'ixfp-adstrip-l', p.label));
        h.appendChild(row); h.hidden = false;
      });
    }

    /* phone inline, articles: the same ads in the same order as the rail
       would carry, after the paragraphs inlineAfter names, at most inlineCap */
    if (!wide && c.kind === 'article' && an.paras && an.paras.length) {
      var cap = Math.min(p.inlineCap, want), made = 0;
      var after = p.inlineAfter.slice().sort(function (x, y) { return x - y; });
      for (var j = 0; j < after.length && made < cap; j++) {
        var para = an.paras[after[j] - 1];
        if (!para || !para.parentNode) break;               // a short article takes fewer ads
        var ad = take('sidebar');
        if (!ad) break;
        made++;
        para.parentNode.insertBefore(mark(spot(ad, 'sidebar', 'inline-' + made, 'ixsa-spot--inline', true)), para.nextSibling);
      }
    }

    /* RULE 5 · list spots, under 1080 only (never a rail and list ads at one
       width): one banner after every <kind>ListEvery-th row, never after the
       last, the whole way down, cycling the order (HC-P-SA4-2). An ad never
       splits a row of a card grid. */
    if (!wide && an.list && an.list.items && an.list.items.length && c.kind !== 'article') {
      var own = parseInt(p[c.kind + 'ListEvery'], 10),                   // per kind, else listEvery
          every = own > 0 ? own : p.listEvery,
          items = an.list.items.filter(function (n) { return n.parentNode; }), m = 0;
      var x = every;
      while (x < items.length) {
        var at = rowEnd(items, x - 1);
        if (at >= items.length - 1) break;                    // never after the last card
        var lb = q.cycle('banner'); if (!lb) break;
        if (lb.adId !== d.lead && seenNow.indexOf(lb.adId) < 0) seenNow.push(lb.adId);
        m++;
        var host = items[at];
        host.parentNode.insertBefore(mark(spot(lb, 'banner', 'list-' + m, 'ixsa-spot--list' + ((c.kind === 'home' && lb.adId === d.lead) ? ' ixsa-spot--framed ixsa-spot--leadrail' : ''), true)), host.nextSibling);   // v1.0.20
        x = at + 1 + every;
      }
    }

    if (!state.seenWritten) { writeSeen(c.title, seenNow); state.seenWritten = true; }
  }

  function start() {
    var c = state.ctx;
    if (!c || !c.title) { warn('No title on the page, so no site ads.'); draw(); return; }
    if (['article', 'archives', 'directory', 'franchise', 'issue', 'home'].indexOf(c.kind) < 0) return;   // v1.0.8: the issue page too (the Lead only); v1.0.19 home
    var watchWidth = function () {
      window.matchMedia('(min-width:' + WIDE + 'px)').addEventListener('change', function () { if (isWide() !== state.drawnWide) draw(); });
      if (c.kind === 'home') window.matchMedia('(min-width:' + HOME_RAIL_MIN + 'px)').addEventListener('change', function () { draw(); });   // v1.0.21
    };
    draw();                                                    // S9c: the buyer's or sponsor's top banner needs no /site-ads
    var url = worker() + '/site-ads?title=' + encodeURIComponent(c.title);
    fetch(url, { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) { warn('/site-ads did not answer: ' + ((d && d.error) || 'no answer')); watchWidth(); return; }
      (d.problems || []).forEach(function (pr) { warn(typeof pr === 'string' ? pr : JSON.stringify(pr)); });
      if (!d.placement) { warn('No placement settings for this title, so no site ads.'); watchWidth(); return; }
      state.data = d;
      state.order = buildOrder(d, c.title, []);
      draw();
      try { fillPastIssue(); } catch (e) { warn('past-issue fill skipped: ' + (e && e.message)); }   // v1.0.12
      watchWidth();
      info('v' + VERSION + ' · ' + d.issue.code + ' · ' + state.order.length + ' ads in the set');
    }).catch(function (e) { warn('/site-ads failed: ' + (e && e.message)); watchWidth(); });
  }

  function onDrawn(detail) {
    if (state.ctx) return;
    state.ctx = { kind: detail.kind, site: detail.site, paper: detail.paper, rail: detail.rail || null,
      lead: detail.lead || (window.IXShell && window.IXShell.lead) || null,            // v1.0.6: the shell's lead slot (ix-shell v1.0.19)
      title: detail.title || (detail.site && detail.site.title && detail.site.title.slug) || '' };
    if (!state.ctx.lead) warn('The shell has no lead slot (needs ix-shell v1.0.19), so the Lead\u2019s banner has nowhere to go when nobody paid.');
    start();
  }

  window.IXSiteAds = {
    version: VERSION,
    anchors: function (a) { state.anchors = Object.assign({}, state.anchors || {}, a || {}); if (state.data) draw(); }
  };
  if (window.IXSiteAdsPending) { window.IXSiteAds.anchors(window.IXSiteAdsPending); window.IXSiteAdsPending = null; }   // a page script that ran first
  doc.addEventListener('ixs:drawn', function (e) { onDrawn(e.detail || {}); });
  if (window.IXShell && window.IXShell.drawn) onDrawn(window.IXShell.drawn);   // this file loaded after the page was drawn
})();
