/* ta-asset-workbench-v0.8.16.js
   ============================================================
   ta-asset-workbench-v0.8.16.js
   v0.8.16 (4 Dec 2026, Ad Maker Build S12 · build C): AN AD GOES THROUGH AD MAKER (ruled S11 step 3, 4 Dec; needs ta-admaker v4.12.84).
     Edit on an ad opens it in Ad Maker on Check, under its own number (TaAdMaker.openAd); a house ad opens
     the asset form there, as before. Articles, Events and Real Estate are unchanged.
   INBXIFY TA Studio — Asset Workbench (detail/management surface)
   Companion stylesheet: ta-asset-workbench-v0.8.6.css  (UNCHANGED —
                         keep the existing head link)
   Shared stylesheet:    ix-internal-notes-v1_0_0.css
                         (self-loaded AND belongs in the Webflow head)

   v0.8.15 (1 Dec 2026, Make Credits · Worker Moves S1) — THE WORKBENCH READS
   THE DATA WORKER, NOT SCENARIO 120. hydrateAsset() reads GET <Data Worker>
   /asset?type=&id=(&taId=) when TA_CONFIG.planBoard (or planList) names the
   Data Worker: ix-issue-data v1.0.234, the same { asset, media } shape, no
   Make credits. Scenario 120 (makeWorkbenchRead) only where there is none.
   The console and the Internal Notes Read row say which. Nothing else changed.

   v0.8.14 (23 Nov 2026, Image Links S3) — A LISTING'S HERO IS img-main.
   REAL ESTATE has one picture field, img-main (raw Uploadcare link),
   backfilled 23 Nov. renderRealEstateStandalone() reads the MEDIA
   reference first as before, then img-main alone. property-image-link
   and hero-image-link (not on REAL ESTATE) are no longer read. CSS
   unchanged (0.8.6). Nothing else changed.

   v0.8.13 (23 Nov 2026, Image Links S2) — AN EVENT'S HERO IS img-main.
   EVENTS has one picture field, img-main (raw Uploadcare link),
   backfilled 23 Nov. renderEventStandalone() reads it alone, then the
   first MEDIA photo as before. Event Hero Image (ULC) and Event Image
   URL are no longer read. CSS unchanged (0.8.6). Nothing else changed.

   v0.8.12 (23 Nov 2026, Image Links S1 · phase 1b) — main-image IS NOT
   READ. Legacy Sunset S2 hand-off v0.2: every reader moves off the
   ARTICLES field main-image (LEGACY) so Legacy Sunset S3 can delete it.
   resolveHeroSrc() no longer tries the name 'main-image'; it tries the
   Main link, then mainImage, main_image, hero and image, then the first
   media row, as before. Stylesheet unchanged (v0.8.6). Nothing else changed.

   v0.8.11 (18 Nov 2026, TA Reskin S1) — THE STYLESHEET IS NAMED BY
   ITS OWN VERSION, NOT THE SCRIPT'S.
     ensureStylesLoaded() and the internal-notes panel built the
     stylesheet name from VERSION. The script went to 0.8.7 .. 0.8.10
     with the CSS unchanged at 0.8.6, so every TA Studio load asked
     jsDelivr for ta-asset-workbench-v0.8.10.css, a file that never
     existed (Agent Groundwork G2 finding 4). The page still looked
     right because the v0.8.6 link is in the page's list.
     · New CSS_VERSION ('0.8.6') names the companion stylesheet.
       A JS-only bump leaves it alone; a CSS bump changes it here and
       in manifests/ta.json together.
     · The internal-notes panel shows the same name.
     Nothing else changed. CSS unchanged.

   ────────────────────────────────────────────────────────────
   v0.8.10 (16 Nov 2026, Legacy Sunset S2) — THE EVENT PREVIEW WORKS
   OUT ITS OWN DATES.
     The event card read five copies Make made from Event Start
     (dt-month-short, dt-day, dt-day-of-week, dt-date-display). They
     are retired: Scenarios 104 v3.10 and G v9.11 stop writing them,
     then the fields are deleted. dt-month-short was already gone, so
     the chip had lost its month.
     · Month, day, weekday and the date line now come from event-start
       (and event-end for a run of days) in the title's time zone
       (TA_CONFIG.titleTimezone, default America/New_York, as
       formatPublishedDate). Same wording Make used: "Saturday 14",
       "November 14, 2026"; a run reads "November 14 – 16, 2026".
     · dt-date-override, when set ("Every Saturday in May"), is the
       date line, as on Create Events.
     · The time still comes from dt-time, which is blank when no time
       was given (a Date/Time field always carries one).
     · The hero prefers event-hero-image-ulc-link-ev-1-only, then
       event-image-url, the same order as every other reader.
     Nothing else changed. CSS unchanged.

   ────────────────────────────────────────────────────────────
   v0.8.9 (29 Oct 2026, Image Fields S1) — the article's main picture
   reads the Main link (main-image-ulc-link---1-1-ratio) first and sizes
   it through ix-uc (recipe "card": whole photo, 1400 wide). Jeff ruled
   (29 Oct) that each article keeps one clean Main URL and sizes are made
   where the picture is shown; the native MAIN Image field this read
   first is being deleted. Needs ix-uc-v1.0.0.js in the T-A page body
   before this file; without it the link shows as stored. CSS unchanged.

   v0.8.8 — stop GUESSING whether the article is published. Ask.

     WHAT v0.8.7 GOT WRONG. It gated the iframe on hasBeenPublished(),
     which read lastPublished / publishedOn off the hydrated asset.
     Scenario 120 does not return those fields — the sidebar's own
     Published Date renders "—" for exactly the same reason. So every
     article, published or not, failed the check and got the draft
     fallback with a message that was simply false.

     THE FIX IS TO STOP INFERRING. The page itself is the authority on
     whether the page exists. v0.8.8 always frames it and probes the
     proxy in parallel; a 404 swaps the pane to the standalone render.
     Evidence about a state we just observed, instead of a guess from
     a field that is not even in the payload.

     hasBeenPublished() is GONE rather than repaired. Any publish
     signal derived from the hydrate would have the same defect, and
     leaving a half-trusted helper in place invites its reuse.

     WHY A PROBE AND NOT iframe.onerror. A cross-origin iframe fires
     onload for a 404 body just as happily as for a real page; there
     is no readable status. The proxy is same-origin to fetch(), so a
     HEAD-style GET returns a status we can actually read.

   ────────────────────────────────────────────────────────────
   v0.8.7 — ARTICLE preview is the real page again.

     WHY THIS REVERSES v0.4.3. That version replaced the article
     iframe with renderArticleStandalone() and BAKED the article
     template's typography into .awb-article-render in the companion
     stylesheet. Its own changelog flagged the cost: the modal has to
     be edited in lockstep every time the article template changes.
     The requirement is the opposite — change the template, the modal
     follows, no code edit — and only the real page can deliver that,
     because element ORDER is hand-coded in the standalone render and
     a shared stylesheet would not carry it.

     THE 404 THAT KILLED IT WAS NOT ARTICLE. The Asset View Renderer
     initiative existed to remove "the 404 class caused by non-article
     asset types having no destination pages" — ads and real estate.
     Article has a real page at /articles-blog-posts/{slug} and was
     swept along with them. TD-215 had already solved the actual
     framing blocker (Webflow's frame-ancestors CSP) with the preview
     proxy, which is still here and still working for ad.

     WHAT CHANGED. renderRenderPane no longer short-circuits article
     to the standalone render. It falls through to the iframe pane,
     same as ad, through buildPreviewUrl().

     DRAFTS. An article that has never been published has no page to
     frame. renderArticleStandalone() is KEPT for exactly that case
     and is now a fallback, not the default: no publish timestamp →
     standalone render, with a note saying why. Published articles —
     the normal case — never touch the baked CSS again.

     PADDING. The article no longer sits inside .awb-render--standalone
     (32/24/64) or .awb-article-render (40/48/52). The iframe fills the
     pane edge to edge under the URL bar, which is what was asked for.
     No CSS change; those rules now apply only to the draft fallback,
     event and real estate.

   ────────────────────────────────────────────────────────────
   v0.8.6 — SELF-LOAD 404 FIX. ensureStylesLoaded() was still
     deliberately requesting the UNDERSCORED companion CSS name
     (a v0.8.4 workaround, back when that version's CSS really was
     committed with underscores). v0.8.5's CSS was committed with
     dots again, so the underscore guess fired a permanent, harmless
     -but-noisy 404 on every load. Reverted to dots; confirmed
     directly against the repo (v0.8.5.css → 200, v0_8_5.css → 404).
     No other behavior changed.
   ────────────────────────────────────────────────────────────
   v0.8.5 — WRITER FIELDS FIX (Jeff caught it live: Writer showed the
     full byline, Writer Title showed a lone comma). Root cause is the
     Articles field model + the KNOWN Scenario 104 mapping quirk
     (data-ref §19 audit: "writer-title maps cowriter values"):
       writername / writertitle       = ATOMIC plain-text parts
       writer-name                    = combined display byline
                                        ("Name, Title") written by 104
       writer-title                   = combined CO-WRITER byline
                                        (mislabeled slug) — renders ","
                                        when no co-writer exists
     v0.8.4 preferred writer-name / writer-title, so it displayed the
     combined byline as the name and the co-writer separator junk as
     the title. FIX: writerParts() — prefer atomic writername /
     writertitle; when only the combined byline exists, split at the
     FIRST ", " (name before, title after); junkClean() drops values
     that are only separators (",", ", ", "-", "—"). Co-writer rows
     get the same treatment against co-writername / co-writertitle /
     the mislabeled writer-title combined field. Display-layer fix
     only — the 104 mislabel itself stays an open server-side data-
     hygiene item per the existing §19 audit note.
   ────────────────────────────────────────────────────────────
   v0.8.4 — TWO BUG FIXES (both introduced v0.8.1; caught live).
     1. CSS SELF-LOADER NEVER WORKED. The repo names files with
        UNDERSCORES (ta-asset-workbench-v0_8_1.js) but ensureStyles-
        Loaded built + matched DOT filenames (…v0.8.1.css) — the regex
        never matched the real src, so the shared ix-internal-notes
        stylesheet never loaded and the panel rendered as raw text.
        (The COMPANION css only ever loaded because it sits in the
        Webflow head manually — the self-loader has been a silent
        no-op since birth.) FIX: (a) script src captured at parse time
        (document.currentScript is null later); (b) hrefs built by
        replacing the src's LAST PATH SEGMENT — immune to naming
        conventions; (c) wanted filenames generated in repo underscore
        form (v0_8_4). BELT+SUSPENDERS: ix-internal-notes-v1_0_0.css
        should ALSO go in the Webflow head — other surfaces need it
        anyway and a head link never depends on script timing.
     2. UNSTYLED FALLBACK WAS UNREADABLE. Internal Notes markup had no
        whitespace between label/value spans, so without CSS it ran
        together ("JSta-asset-workbench…"). Markup now carries literal
        spaces + newlines — if styles ever fail again it degrades to
        readable lines, not word soup.
   ────────────────────────────────────────────────────────────
   v0.8.3 — CLIENT-SIDE REF RESOLUTION (Jeff's correction: the 120
     Get-Article payload already HAS all the reference IDs; NO Scenario
     120 resolver edits are needed). Names resolve ON-PAGE, exactly the
     ASF v1.5.8 pattern (resolveRefNames): the T-A page renders hidden
     CMS lists + tenant bindings, so:
       • Customer   → associated-business-coc ref ID looked up in
                      .customers-wrapper[data-item] (data-id/data-name)
       • Product    → product ref ID in .products-wrapper[data-item]
       • Newsletter → associated-newsletter ID in TA_CONFIG.newsletterStub
                      / window.InbxASF newsletter list when reachable
       • Title-Admin→ page tenant binding [data-titleadmin-id]
                      (data-titleadmin-name) — page is single-tenant,
                      120 is tenant-gated, so the binding IS the name
       • Title      → TA_CONFIG.titleName || titleSlug (tenant context)
       • Publisher  → [data-publisher-id] element; shows
                      data-publisher-name IF the Designer binding
                      exists (one purple-pill add), else the ID
     Resolution priority per row: payload resolved-*-name (if 120 ever
     returns one) → client-side resolve → bare ref ID (mono) → em-dash.
     SLUG CORRECTIONS from the pinned ARTICLE_HYDRATE_MAP (ta-asf,
     verified against live 120): Writer = writer-name / Writer Title =
     writer-title lead the candidate arrays (writername/writertitle are
     null/legacy). Co-writer slugs confirmed co-writername /
     co-writertitle. All lookups guarded — missing lists degrade to the
     ID display, never throw. Multi-tenant clean: every value flows
     from the payload, page bindings, or TA_CONFIG; nothing hardcoded.
   ────────────────────────────────────────────────────────────
   v0.8.2 — ARTICLE SIDEBAR RESTRUCTURE (Jeff's annotated screenshot,
     confirmed in writing 2026-07-07). Article type only; ad/event/RE
     sidebars unchanged. New order:
       1. ARTICLE INFO (was "Identity", top) — Article Title (was
          "Name"), Publisher, Title, Title-Admin, Writer, Writer Title,
          Co-Writer, Co-Writer Title, Published Date.
       2. REFERENCES — Customer / Product / Newsletter. Title row
          REMOVED (struck through on the markup; it lives in Article
          Info now).
       3. MEDIA — unchanged.
       4. IDENTITY (NEW, bottom) — Asset ID / Slug / Status moved here
          from the top, with the Internal Notes (code base) panel
          directly beneath — matches the handwritten bottom block
          "Identity: Asset ID / Slug / Status / Relevant Code Bases".
     Field sources (Articles fieldData slugs per platform-data-
     reference §3a): writername / writertitle / co-writername /
     co-writertitle read directly. Publisher / Title / Title-Admin are
     REFS rendered via sbRefField (resolved-*-name preferred, bare ref
     ID in subtle mono until Scenario 120 grows resolver steps —
     Publisher is a TWO-HOP resolve: title-admin → TITLES-ADMIN →
     publisher ref → PUBLISHERS.name). Published Date reads candidate
     slugs (publish-date / published-date / published-on / date) then
     falls back to Webflow item meta (lastPublished / publishedOn);
     formatted via Intl in TA_CONFIG.titleTimezone with the
     America/New_York default (UTC-date-bug discipline, HC-226-1
     default pattern — per-title TZ arrives when TA_CONFIG carries it).
   ────────────────────────────────────────────────────────────
   v0.8.1 — Two changes.
     1. REFERENCES FIX (article sidebar). Root cause: the section read
        top-level camelCase keys (a.customerName / a.productId / …)
        that Scenario 120 NEVER returns — 120 hands back the raw
        Webflow item, refs live in fieldData under slugs. Every lookup
        missed → permanent em-dash even on fully-referenced articles.
        FIX: rows now read via fld() against the CONFIRMED slugs
        (platform-data-reference §19b):
          Customer   → resolved-customer-name → associated-business-coc
                       (plain text on Articles — displays directly)
          Product    → resolved-product-name    → product (ref ID)
          Newsletter → resolved-newsletter-name → associated-newsletter (ref ID)
          Title      → resolved-title-name      → associated-title (ref ID)
        Bare unresolved ref IDs now render as a subtle mono value
        (.awb-sb-value--refid) instead of "—", so "connected but
        name-unresolved" is visible at a glance. The resolved-*-name
        fields light up the moment Scenario 120 grows resolver steps
        (same pattern as RE listing-agent / AD customer — the open 120
        edit list in platform-data-reference §11/§12). Legacy camelCase
        keys retained in the candidate arrays as a harmless fallback.
     2. INTERNAL NOTES panel (NEW, bottom of sidebar). Operator-facing
        code-base identity for this surface: JS/CSS versions (live from
        VERSION), Read scenario (120 / makeWorkbenchRead), Edit surface
        (ta-asf — version live-read from window.InbxASF.version when
        loaded), shared ix-internal-notes version. Markup uses the NEW
        SHARED ix-internal-notes-v1_0_0.css design (dashed box, teal
        INTERNAL pill, gold left bar) so the same panel can be dropped
        onto every Studio surface identically. The JS self-loads the
        shared stylesheet from its own directory (same mechanism as the
        companion CSS). HC NOTE: IX_NOTES_CSS filename literal below
        must bump if the shared stylesheet ever revs (tracked pattern,
        one-line change).

   ────────────────────────────────────────────────────────────
   v0.8.0 — Built on deployed v0.4.7. Version line jumped to 0.8.0
     at Jeff's direction. One refinement over v0.4.7:
     • Media thumbnail URL normalization. v0.4.7 only appended a
       resize transform when the image-url had NO existing /-/
       chain — but the live Scenario I image-url already carries a
       1400x transform, so the guard skipped it and left heavy
       URLs. v0.8.0 strips any existing /-/ chain first, then
       applies a light 96x thumb. (statusLabel + thumbnail src
       derivation from v0.4.7 unchanged.)

   ────────────────────────────────────────────────────────────
   v0.4.7 — Two viewer display fixes.
     1. Status field now shows a readable label ('draft' / 'live')
        instead of the raw Webflow option hash (statusLabel map).
        The Status row was printing e.g. daaf373... verbatim.
     2. Media reference thumbnails are more resilient: src is
        derived across image-url / imageUrl / image shapes and an
        Uploadcare resize transform is applied, so attached media
        render a thumb instead of the blank --none tile when the
        image URL is present in the ref payload.

   ────────────────────────────────────────────────────────────
   v0.4.6 — RE slugs PINNED from live Scenario 120 RE payload.
     address = asset.name; price = property-price; link = listing-link;
     description = features field; beds/baths/sq-ft confirmed.
     TWO OPEN (need 120 edits, tracked):
       • Agent: listing-agent-customer returns a bare CUSTOMER ID, not
         a name — 120 doesn't resolve it. Render reads resolved-agent-
         name (lights up when 120 returns it); brokerage text is the
         fallback (Jeff added the field). Footer shows brokerage even
         when agent name is blank.
       • Status: plain-text `status` used; `listing-status` is an option
         HASH (needs option→label map). Badge shows status text if set.
     Hero: both image fields null on fresh-scraped listings → renders
     the placeholder (branded "fake house" placeholder is a pending TD).
   v0.4.5 — EVENT slugs PINNED from live Scenario 120 payload.
     Guesses corrected: title = asset.name (not fieldData); venue
     name = event-location; street = event-address; city = event-city;
     state = event-state; link = event-link; hero = event-image-url.
     DT: fields all confirmed correct. RE branch unchanged (still on
     v0.4.4 guesses) — pins when its 120 payload arrives.
   v0.4.4 — INITIATIVE cont'd: standalone render for EVENT + REAL ESTATE.
     renderRenderPane() now branches article / event / realestate →
     each renders standalone from S.asset.fieldData (no page, no iframe).
     Only ad/ban keeps the iframe pane now (ads = newsletter block, its
     own session). Both new renders built from the OG-card spine Jeff
     picked: RE = Concept A (OG-faithful stack: hero → price+address →
     teaser → beds/baths/status row → agent footer → listing link).
     EVENT = Concept C (OG stack: hero + date chip → title → date/time →
     teaser → venue → details link). EVENT date chip reads the Make-
     derived DT: fields (Month Short / Day / Time) — no client date parse.
     RE agent is a CUSTOMER ref (resolves to a name). Fields read
     resiliently across likely slugs; exact slugs to be pinned from a
     120 read payload (labels seen, slugs TBD — same pin step as
     post-summary). Typography: events/RE reuse the Studio-token render
     CSS; no article-body RTE injection (their bodies are plain/rich
     description, rendered as text/HTML block).
   v0.4.3 — INITIATIVE: Asset View = faithful standalone render (article).
     Replaces the LEFT-pane iframe page-preview for ARTICLE with a
     standalone render of the asset itself — no page, no iframe, no
     chrome. Kills the 404 class for article View (it never loads a
     page URL again). renderRenderPane() now branches: assetType
     'article' → renderArticleStandalone() reading S.asset.fieldData;
     ad/event/RE keep the existing iframe pane until their own sessions.
     Render order: Title → Teaser Summary (post-summary) → Hero (MAIN
     Image) → Writer → Share bar → Body (article-body-rte, unescaped +
     injected). Body resolves resiliently across slugs (post-body /
     article-body-rte / body / article-body) and auto-unescapes if it
     arrives entity-escaped (as the page embed ships it).
     CSS: article typography BAKED into the companion stylesheet scoped
     under .awb-article-render (production parity). HARDCODING — see
     HC block in the CSS + Hardcoding-Tracker: this duplicates the live
     article template <head> typography (Spectral 20/1.9 body per SS1,
     Fraunces teal H2/H3, 33/50/75/100 image sizes). If the article
     template typography changes, this must change in lockstep, OR move
     both to a shared stylesheet the article page + View load by ref.
   v0.4.2 — Webhook robustness (matches ta-asf v1.5.7). The 120 read
     webhook intermittently returned 410 / plain-text ("Accepted" / "There
     is no scenario listening") when overlapping calls hit Make under load
     — rejected requests that never ran (history stays clean) but blanked
     the panel. FIX: fetchJsonWithRetry() retries once after ~1s on a
     non-OK / non-JSON response (real runs are instant-success, so the
     retry lands). Plus the post-save re-open (v0.4.1) now cancels any
     in-flight open for the same asset so it doesn't race itself.
   v0.4.1 — Post-save sidebar refresh. After an ASF edit-save, the
     Workbench sidebar showed stale data (e.g. a saved Product not
     appearing) until a manual page refresh — the panel never re-read.
     FIX: launchEdit() stashes the edit target; ASF fires inbx:asset-saved
     on save success (ta-asf v1.5.6); the Workbench listens and re-opens
     itself on that asset → re-hydrates from 120 → fresh sidebar, no
     manual refresh. Guarded to only re-open if the saved asset matches
     what was being edited.
   v0.4.0 — TD-211 · Edit now hands off in EDIT mode for ALL asset types.
     launchEdit() passes mode:'edit' (+ assetType + assetId); ASF v1.4.0
     hydrates ad/event/RE from the Workbench Read webhook instead of
     force-creating. Article unchanged. (Save-back for ad/event/RE is
     TD-216 — editing persists for article only until then.)
   v0.3.3 — LEFT-pane iframe now loads through the preview proxy
     (inbxify-preview-proxy) so the published page can be framed.
     Webflow serves CSP frame-ancestors 'self', which blocked the
     in-situ <iframe> (broken-doc, never rendered). NEW buildPreviewUrl()
     wraps the real published URL through TA_CONFIG.previewProxy; iframe
     src uses it. The URL bar text + "Open ↗" link still use the RAW
     buildPublishedUrl() (top-level nav, no framing issue). Proxy host
     in TA_CONFIG.previewProxy (config, not hardcoded — matches
     publisherBase/makeWorkbenchRead). Closes TD-215.
     v0.3.2 — normalizeMedia hardened: coerces single-object media to array,
     handles fieldData-as-string (bare URL); filters empty rows.
     v0.3.1 — tolerates Make aggregator fieldData shape;
     all-asset-type support (article/ad/event/realestate)
     • buildPublishedUrl now per-type (PAGE_PATHS): article →
       /articles-blog-posts, ad → /advertisements, event →
       /library-calendar-events, realestate → /real-estate-library.
     • Sidebar is type-aware: Identity always, then a per-type detail
       section (Advertisement / Event / Listing / References) +
       the media list with Name+ID captions.
     • Edit button relaunches ASF with the real assetType (ASF forces
       create for non-article until ASF edit-hydration ships; passes
       type+id so it works unchanged when that lands).

   ════════════ prior ════════════
   v0.2.0 — Renamed Asset Manager → Asset Workbench (window API
            InbxAssetWorkbench; class prefix awb-). Read-webhook
            hydration + real published-URL pattern
     • Hydration now fetches the full asset record (slug, refs, media
       with names + IDs) from a READ WEBHOOK (TA_CONFIG.makeWorkbenchRead),
       so the Manager is self-sufficient: open with just an itemId from
       ANY caller (Content Library View, post-submit redirect, or
       standalone). Falls back to the InbxASF hydrator, then a stub,
       if the webhook isn't configured/returns nothing.
       async open(): renders a loading shell immediately, then re-renders
       when the read resolves.
     • Published URL pattern corrected to the REAL shape:
         {publisherBase}/articles-blog-posts/{slug}
       publisherBase read from TA_CONFIG.publisherBase. Honors an
       explicit asset.publishedUrl if the read webhook returns one.
     • Launch hooks (wire these in their host files):
         - Content Library: window._clOpenView(id) → InbxAssetWorkbench.open
         - ASF post-submit: on createAsset success, open with resp.itemId
       Both documented in the README block below; one-line wires.

   ════════════ prior ════════════
   v0.1.0 — SCAFFOLD (Article-first)
     The keystone detail surface the create loop was missing. Opens
     as an OVERLAY over the Content Library (mirrors the ASF mount
     pattern), for a single asset:
       • LEFT  — in-situ render: <iframe> of the asset's published /
                 preview URL (decision 1a). View-only.
       • RIGHT — parameters sidebar: title, refs, status, main image,
                 and a per-MEDIA list each showing a SUBTLE Name + ID
                 caption (the testing affordance Jeff asked for).
       • Default state VIEW-ONLY. An Edit button relaunches the
                 correct ASF variant in edit mode (decision 3: Article
                 first; reuses window.InbxASF.open({articleId,...}) —
                 no second editor is built).
       • HOST  — overlay (decision 2a), promotable to a Webflow page
                 later if it earns it.

     Public API (mirrors InbxASF conventions):
       window.InbxAssetWorkbench.open({ assetType, assetId })
       window.InbxAssetWorkbench.close()
       window.InbxAssetWorkbench.isOpen()
       window.InbxAssetWorkbench.version

     SCAFFOLD ASSUMPTIONS (marked @ASSUME — confirm with Jeff):
       • Published URL is built as
           {publisherBase}/{titleSlug}/article/{articleSlug}
         from TA_CONFIG + the article record. The exact published-URL
         shape is NOT yet confirmed; see buildPublishedUrl().
       • Asset hydration reuses the same CMS-on-page data ASF reads.
         A real data source (Scenario read webhook or InbxASF._internal
         .hydrateArticle) should replace hydrateAsset() in v0.2.
       • Only assetType 'article' is wired; ad/realestate/event fall
         through to a "not yet wired" notice (Article-first scaffold).

     Design system: Studio teal #1A3A3A / gold #C4A35A / cream #FAF9F5,
     DM Sans body, Fraunces display. No new aesthetic introduced.
   ============================================================ */
(function () {
  'use strict';

  var VERSION = '0.8.16';
  // The companion stylesheet's own version. It moves only when the CSS
  // file is bumped (v0.8.11: it had been read off VERSION, a dead request).
  var CSS_VERSION = '0.8.6';

  // Shared Internal Notes stylesheet (cross-surface design). Filename is
  // version-pinned — bump here when the shared file revs (see HC note).
  var IX_NOTES_CSS = 'ix-internal-notes-v1_0_0.css';

  function log()  { try { console.log.apply(console, ['[AssetWB v' + VERSION + ']'].concat([].slice.call(arguments))); } catch (e) {} }
  function warn() { try { console.warn.apply(console, ['[AssetWB v' + VERSION + ']'].concat([].slice.call(arguments))); } catch (e) {} }

  var CFG = function () { return window.TA_CONFIG || {}; };

  // ── State ──
  var S = {
    open:      false,
    overlay:   null,
    assetType: 'article',
    assetId:   null,
    asset:     null,     // hydrated asset record
    media:     [],       // [{ mediaId, name, role, src }]
    loading:   false,
    lastEsc:   null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ── Stylesheet self-load (mirrors ASF resilience) ──
  // v0.8.4 — script src captured AT PARSE TIME. document.currentScript
  // is null inside callbacks/late calls; the old loader silently no-op'd.
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  function ensureStylesLoaded() {
    // Companion CSS (version-matched) + shared ix-internal-notes CSS.
    // v0.8.4 FIX (now reverted, v0.8.6): repo filename for v0.8.4 was
    // committed with underscores (v0_8_4.css), so this deliberately
    // requested the underscored form. As of v0.8.5 the companion CSS
    // is committed with DOTS again (matches every other file's
    // convention + the <head> <link>), so the underscore guess was
    // firing a permanent 404 for a file that doesn't exist — confirmed
    // directly against the repo (v0.8.5.css = 200, v0_8_5.css = 404).
    // Back to dots. If a future bump gets committed with underscores
    // again, fix the COMMIT, not this line — don't reintroduce the
    // mangle-guess workaround.
    if (!SCRIPT_SRC) return;
    var wants = [
      'ta-asset-workbench-v' + CSS_VERSION + '.css',
      IX_NOTES_CSS
    ];
    wants.forEach(function (want) {
      var have = Array.prototype.some.call(
        document.querySelectorAll('link[rel="stylesheet"]'),
        function (l) { return l.href && l.href.indexOf(want) !== -1; }
      );
      if (have) return;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = SCRIPT_SRC.replace(/[^\/]+$/, want);
      document.head.appendChild(link);
    });
  }

  // ── Published-URL builder — per-type page-path patterns (confirmed
  //    by Jeff). All are {publisherBase}/{pagePath}/{slug}.
  //      article     → /articles-blog-posts/{slug}
  //      ad          → /advertisements/{slug}
  //      event       → /library-calendar-events/{slug}
  //      realestate  → /real-estate-library/{slug}
  //    Honors asset.publishedUrl if the read webhook returns one. ──
  var PAGE_PATHS = {
    article:    'articles-blog-posts',
    ad:         'advertisements',
    event:      'library-calendar-events',
    realestate: 'real-estate-library'
  };
  function buildPublishedUrl(asset) {
    var cfg = CFG();
    if (asset && asset.publishedUrl) return asset.publishedUrl;
    var base = (cfg.publisherBase || '').replace(/\/+$/, '');
    var slug = (asset && asset.slug) || '';
    var seg  = PAGE_PATHS[S.assetType] || PAGE_PATHS.article;
    if (!base || !slug) return '';
    var path = base + '/' + seg + '/' + slug;
    return path.indexOf('http') === 0 ? path : 'https://' + path;
  }

  // ── Preview-URL wrapper — iframe src ONLY ──
  //    Webflow publishes pages with CSP `frame-ancestors 'self'`, which
  //    blocks the LEFT-pane <iframe> cross-origin. The preview proxy
  //    (inbxify-preview-proxy) fetches the page server-side, strips
  //    frame-ancestors, and injects <base href> so sub-resources resolve.
  //    The URL bar + "Open" link keep using the RAW buildPublishedUrl().
  function buildPreviewUrl(asset) {
    var real = buildPublishedUrl(asset);
    if (!real) return '';
    var proxy = (CFG().previewProxy ||
      'https://inbxify-preview-proxy.jeff-2cd.workers.dev').replace(/\/+$/, '');
    return proxy + '/?url=' + encodeURIComponent(real);
  }

  // v0.8.8 — does the published page actually exist? ASK IT.
  // The hydrate carries no publish signal (Scenario 120 returns
  // fieldData only — no lastPublished, which is also why the sidebar's
  // Published Date shows "—"). Rather than infer from a field that is
  // not there, frame the page immediately and probe the proxy at the
  // same time. Only a 404 swaps the pane to the local render.
  //
  // The iframe cannot report this itself: a cross-origin frame fires
  // onload for a 404 body exactly as it does for a real page. The
  // proxy is fetch-reachable, so its status is readable.
  var _probeToken = 0;

  function scheduleArticleProbe(previewUrl) {
    var token = ++_probeToken;
    setTimeout(function () { probeArticlePage(previewUrl, token); }, 0);
  }

  function probeArticlePage(previewUrl, token) {
    fetch(previewUrl, { method: 'GET' })
      .then(function (r) {
        // A stale probe from a previously-opened asset must never
        // overwrite the pane of the one now on screen.
        if (token !== _probeToken) return;
        if (r.status === 404 || r.status === 410) swapToStandalone();
      })
      .catch(function () {
        // Network/proxy failure is NOT proof the article is a draft.
        // Leave the iframe alone — it may still render fine.
        log('article page probe failed; leaving iframe in place');
      });
  }

  function swapToStandalone() {
    var pane = document.querySelector('[data-awb-article-pane="1"]');
    if (!pane) return;
    pane.className = 'awb-render awb-render--standalone';
    pane.innerHTML =
      '<div class="awb-render-note awb-render-note--draft">' +
        'This article has no published page yet — showing a local ' +
        'render. Publish it to preview the real page.' +
      '</div>' +
      renderArticleStandalone(S.asset || {});
    log('article page 404 — swapped to standalone render');
  }

  // ── Hydration via READ WEBHOOK (TA_CONFIG.makeWorkbenchRead) ──
  // Returns a Promise<{asset, media}>. Order of preference:
  //   1. read webhook (GET ?assetType=&assetId=) — canonical, self-sufficient
  //   2. InbxASF._internal.hydrateArticle (article only) — if webhook absent
  //   3. stub — so the shell still renders
  // v0.4.2: GET expecting JSON; retry once after ~1s on non-OK / non-JSON
  // (Make rejects overlapping webhook calls with 410 / plain text; a beat
  // later the slot frees and the retry succeeds).
  function fetchJsonWithRetry(url, retries, delayMs) {
    if (retries == null) retries = 1;
    if (delayMs == null) delayMs = 1000;
    return fetch(url, { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (text) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          var t = (text || '').trim();
          if (!t || (t[0] !== '{' && t[0] !== '[')) throw new Error('non-JSON: ' + t.slice(0, 60));
          try { return JSON.parse(t); } catch (e) { throw new Error('parse fail'); }
        });
      })
      .catch(function (err) {
        if (retries > 0) {
          warn('WB fetchJsonWithRetry: ' + (err && err.message) + ' — retry in ' + delayMs + 'ms');
          return new Promise(function (res) { setTimeout(res, delayMs); })
            .then(function () { return fetchJsonWithRetry(url, retries - 1, delayMs); });
        }
        throw err;
      });
  }

  // v0.8.15 — the Data Worker address, as ix-intake-read reads it. '' = none on this page.
  function dataWorkerBase() {
    var c = CFG();
    return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, '');
  }

  function hydrateAsset(assetType, assetId) {
    var cfg = CFG();
    var url = cfg.makeWorkbenchRead;
    var base = dataWorkerBase();   // v0.8.15: the Data Worker first

    function normalizeMedia(arr) {
      // Make can emit media as a single object (one item) instead of an
      // array, and fieldData as either the full object or just a URL string.
      // Coerce to array, tolerate all shapes.
      if (arr == null) return [];
      if (!Array.isArray(arr)) arr = [arr];   // single object → [object]
      return arr.map(function (m) {
        if (m == null) return { mediaId:'', name:'', role:'', src:'' };
        var fd = m.fieldData || m.fielddata || {};
        // fieldData arriving as a bare URL string → treat as src
        var fdIsString = (typeof fd === 'string');
        return {
          mediaId: m.mediaId || m.id || '',
          name:    m.name || (fdIsString ? '' : (fd.name || '')),
          role:    m.role || m.componentRole || m['component-role'] ||
                   (fdIsString ? '' : (fd['component-role'] || fd.componentRole || '')),
          src:     m.src || m.imageUrl || m.image ||
                   (fdIsString ? fd :
                     (fd['image-url'] || fd.imageUrl || fd.image || ''))
        };
      }).filter(function (x) { return x.mediaId || x.src || x.name; });
    }

    // 1. The Data Worker (v0.8.15), else the read webhook (GET — Make parses query params reliably)
    if (base || url) {
      var ta = String(cfg.taItemId || '').trim();
      var q = base
        ? base + '/asset?type=' + encodeURIComponent(assetType) + '&id=' + encodeURIComponent(assetId) +
          (/^[0-9a-f]{24}$/.test(ta) ? '&taId=' + ta : '')
        : url + (url.indexOf('?') === -1 ? '?' : '&') +
          'assetType=' + encodeURIComponent(assetType) +
          '&assetId=' + encodeURIComponent(assetId);
      log(base ? 'Read from the Data Worker (/asset), not Scenario 120 · ' + assetType + ' ' + assetId
               : 'Read from Scenario 120 (this page has no TA_CONFIG.planBoard) · ' + assetType + ' ' + assetId);
      return fetchJsonWithRetry(q, 1)
        .then(function (data) {
          // Expected shape: { asset: {...}, media: [...] } OR a flat record
          var asset = data.asset || data;
          var media = normalizeMedia(data.media || asset.media || []);
          return { asset: asset, media: media };
        })
        .catch(function (e) {
          warn('read webhook failed, falling back', e);
          return hydrateFallback(assetType, assetId, normalizeMedia);
        });
    }
    // No webhook configured → fallback, wrapped as a resolved Promise
    return Promise.resolve(hydrateFallback(assetType, assetId, normalizeMedia));
  }

  function hydrateFallback(assetType, assetId, normalizeMedia) {
    if (assetType === 'article' &&
        window.InbxASF && window.InbxASF._internal &&
        typeof window.InbxASF._internal.hydrateArticle === 'function') {
      try {
        var a = window.InbxASF._internal.hydrateArticle(assetId);
        if (a) {
          var media = [];
          if (window.InbxASF._internal.hydrateMedia) {
            media = normalizeMedia(window.InbxASF._internal.hydrateMedia(assetId) || []);
          }
          return { asset: a, media: media };
        }
      } catch (e) { warn('hydrate via InbxASF failed', e); }
    }
    return {
      asset: { id: assetId, name: '(asset ' + assetId + ')', slug: '', publishedUrl: '' },
      media: []
    };
  }

  // ── Render ──
  function render() {
    if (!S.overlay) return;
    var panel = S.overlay.querySelector('#awb-panel');
    if (!panel) return;

    if (S.loading) {
      panel.innerHTML =
        '<div class="awb-shell">' +
          '<div class="awb-loading">' +
            '<div class="awb-spinner"></div>' +
            '<span>Loading asset…</span>' +
          '</div>' +
        '</div>';
      return;
    }

    var a   = S.asset || {};
    var url = buildPublishedUrl(a);

    panel.innerHTML =
      '<div class="awb-shell">' +
        renderHeader(a) +
        '<div class="awb-body">' +
          renderRenderPane(url, buildPreviewUrl(a)) +
          renderSidebar(a) +
        '</div>' +
      '</div>';
  }

  function renderHeader(a) {
    return (
      '<div class="awb-header">' +
        '<div class="awb-header-l">' +
          '<span class="awb-eyebrow">' + esc(S.assetType.toUpperCase()) + ' · VIEW</span>' +
          '<h1 class="awb-title">' + esc(a.name || 'Untitled') + '</h1>' +
        '</div>' +
        '<div class="awb-header-r">' +
          '<button class="ix-btn ix-btn--ghost" data-awb-action="close">Close</button>' +
          '<button class="ix-btn ix-btn--primary" data-awb-action="edit">Edit</button>' +
        '</div>' +
      '</div>'
    );
  }

  // v0.4.3/4: per-type faithful STANDALONE render (no page, no iframe).
  // article / event / realestate each render from fieldData. Only 'ad'
  // keeps the iframe pane (ad = newsletter block, its own session).
  function renderRenderPane(url, previewUrl) {
    // v0.8.8 — article always frames the real page. If the page turns
    // out not to exist, probeArticlePage() swaps this pane for the
    // standalone render once the proxy answers. No up-front guess.
    if (S.assetType === 'article' && url && previewUrl) {
      scheduleArticleProbe(previewUrl);
    } else if (S.assetType === 'article') {
      // no URL at all — nothing to frame, render locally and say so
      return (
        '<div class="awb-render awb-render--standalone" data-awb-article-pane="1">' +
          '<div class="awb-render-note awb-render-note--draft">' +
            'No published URL for this article yet — showing a local render.' +
          '</div>' +
          renderArticleStandalone(S.asset || {}) +
        '</div>'
      );
    }
    if (S.assetType === 'event')      return renderEventStandalone(S.asset || {});
    if (S.assetType === 'realestate') return renderRealEstateStandalone(S.asset || {});
    // ── ad (and any unknown type): existing iframe page-preview ──
    if (!url) {
      return (
        '<div class="awb-render awb-render--empty">' +
          '<div class="awb-render-note">' +
            'No published URL available yet. Publish the asset to see it ' +
            'rendered in-situ here.' +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="awb-render"' +
        (S.assetType === 'article' ? ' data-awb-article-pane="1"' : '') + '>' +
        '<div class="awb-render-bar">' +
          '<span class="awb-render-dot"></span>' +
          '<span class="awb-render-url">' + esc(url) + '</span>' +
          '<a class="awb-render-open" href="' + esc(url) + '" target="_blank" rel="noopener">Open ↗</a>' +
        '</div>' +
        '<iframe class="awb-iframe" src="' + esc(previewUrl) + '" ' +
          'sandbox="allow-same-origin allow-scripts allow-popups" ' +
          'loading="lazy" title="Asset preview"></iframe>' +
      '</div>'
    );
  }

  // ── v0.4.3 · Article standalone render ──────────────────────────
  // Faithful reproduction of the on-page article presentation, with NO
  // page chrome (no nav, masthead, sidebar ads, footer, modals). Reads
  // straight from the hydrated asset record (Scenario 120 fieldData) —
  // never scrapes or frames a page. Typography parity is provided by the
  // baked .awb-article-render CSS in the companion stylesheet.

  // Pull a field across the shapes the read can return: fieldData keyed
  // by Webflow slug (canonical), or already-flattened onto the asset.
  function fld(a, keys) {
    var fd = (a && (a.fieldData || a.fielddata)) || {};
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (fd[k] != null && fd[k] !== '') return fd[k];
      if (a[k]  != null && a[k]  !== '') return a[k];
    }
    return '';
  }

  // Body may arrive entity-escaped (the article page ships .article-body-rte
  // as an escaped string inside a w-embed) OR as raw HTML. Detect & unescape
  // ONCE so the real tags inject and the formatting shows.
  function unescapeIfNeeded(s) {
    s = String(s == null ? '' : s);
    if (!s) return '';
    // Heuristic: contains escaped tag entities but no live block tags.
    var looksEscaped = (s.indexOf('&lt;') !== -1 || s.indexOf('&gt;') !== -1) &&
                       !/<(h2|h3|div|p|figure|img|br)\b/i.test(s);
    if (!looksEscaped) return s;
    var ta = document.createElement('textarea');
    ta.innerHTML = s;
    return ta.value;
  }

  // MAIN Image: the read may hand back a media object, a URL string, or a
  // slug-keyed field. Resolve to a displayable src; fall back to the first
  // media row if no explicit hero field is present.
  function resolveHeroSrc(a) {
    var mainLink = String(fld(a, ['main-image-ulc-link---1-1-ratio']) || '').trim();   // v0.8.9
    if (mainLink) return (window.IxUc && window.IxUc.sized) ? window.IxUc.sized(mainLink, 'card') : mainLink;
    var direct = fld(a, ['mainImage', 'main_image', 'hero', 'image']);   // v0.8.12: 'main-image' is not read
    if (direct && typeof direct === 'object') {
      direct = direct.url || direct.src || direct['image-url'] || '';
    }
    if (typeof direct === 'string' && direct) return direct;
    var first = (S.media || [])[0];
    return (first && first.src) || '';
  }

  function renderArticleStandalone(a) {
    var title   = fld(a, ['article-title', 'name', 'title']) || a.name || 'Untitled';
    var summary = fld(a, ['post-summary', 'article-teaser-summary', 'summary', 'excerpt']);
    var writer  = fld(a, ['written-by', 'writer', 'author', 'byline', 'writer-name']);
    var heroSrc = resolveHeroSrc(a);
    var heroAlt = fld(a, ['alt-text-for-main-image', 'main-image-alt', 'hero-alt']) || '';
    var bodyRaw = fld(a, ['post-body', 'article-body-rte', 'body', 'article-body']);
    var bodyHtml = unescapeIfNeeded(bodyRaw);

    var parts = [];

    // Title
    parts.push('<h1 class="awb-art-title">' + esc(title) + '</h1>');

    // Teaser Summary — ABOVE the hero, plain text, SS1 typography
    if (summary) {
      parts.push('<p class="awb-art-summary">' + esc(summary) + '</p>');
    }

    // Hero (MAIN Image)
    if (heroSrc) {
      parts.push(
        '<figure class="awb-art-hero">' +
          '<img src="' + esc(heroSrc) + '" alt="' + esc(heroAlt) + '" loading="lazy">' +
        '</figure>'
      );
    }

    // Writer
    if (writer) {
      parts.push(
        '<div class="awb-art-writer">' +
          '<span class="awb-art-writer-label">WRITTEN BY:</span> ' +
          '<span class="awb-art-writer-name">' + esc(writer) + '</span>' +
        '</div>'
      );
    }

    // Share bar — faithful to the on-page Option-A minimal circles. Static
    // (View is a render, not the live page) — labels/affordance only.
    parts.push(renderArticleShareBar());

    // Body — unescaped article RTE injected as real HTML. NOT esc()'d:
    // this is trusted operator-only content from our own CMS, rendered in
    // the operator-only Studio overlay. .article-body-rte class carries the
    // baked typography so it matches production.
    if (bodyHtml) {
      parts.push(
        '<div class="awb-art-body">' +
          '<div class="article-body-rte">' + bodyHtml + '</div>' +
        '</div>'
      );
    } else {
      parts.push('<div class="awb-art-body awb-art-body--empty">No body content.</div>');
    }

    return (
      '<div class="awb-render awb-render--standalone">' +
        '<div class="awb-art-scroll">' +
          '<article class="awb-article-render">' +
            parts.join('') +
          '</article>' +
        '</div>' +
      '</div>'
    );
  }

  // Static reproduction of the on-page Share bar (visual parity only).
  function renderArticleShareBar() {
    return (
      '<div class="awb-art-share" aria-hidden="true">' +
        '<span class="awb-art-share-label">Share</span>' +
        '<span class="awb-art-share-btn">' +
          '<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>' +
        '</span>' +
        '<span class="awb-art-share-btn">' +
          '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>' +
        '</span>' +
        '<span class="awb-art-share-btn">' +
          '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>' +
        '</span>' +
      '</div>'
    );
  }

  // ── v0.4.4 · EVENT standalone render (Concept C) ────────────────
  // OG stack: hero + date chip → title → date/time line → teaser →
  // venue block → details link. v0.8.10: dates are worked out from
  // event-start / event-end in the title's time zone (eventWhen).
  function eventWhen(a) {
    var out = { month: '', day: '', weekday: '', line: '' };
    var rs = fld(a, ['event-start']), re = fld(a, ['event-end']);
    var s = rs ? new Date(rs) : null, e = re ? new Date(re) : null;
    if (!s || isNaN(s.getTime())) return out;
    if (e && isNaN(e.getTime())) e = null;
    var tz = CFG().titleTimezone || 'America/New_York';
    function part(d, opts) {
      try { return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: tz }, opts)).format(d); }
      catch (x) { return new Intl.DateTimeFormat('en-US', opts).format(d); }
    }
    out.month   = part(s, { month: 'short' }).toUpperCase();
    out.day     = part(s, { day: 'numeric' });
    out.weekday = part(s, { weekday: 'long' });
    var sY = part(s, { year: 'numeric' }), sM = part(s, { month: 'long' });
    out.line = sM + ' ' + out.day + ', ' + sY;
    if (e) {
      var eY = part(e, { year: 'numeric' }), eM = part(e, { month: 'long' }), eD = part(e, { day: 'numeric' });
      if (!(eY === sY && eM === sM && eD === out.day)) {
        out.line = eY !== sY ? sM + ' ' + out.day + ', ' + sY + ' \u2013 ' + eM + ' ' + eD + ', ' + eY
                 : eM !== sM ? sM + ' ' + out.day + ' \u2013 ' + eM + ' ' + eD + ', ' + sY
                 : sM + ' ' + out.day + ' \u2013 ' + eD + ', ' + sY;
      }
    }
    return out;
  }
  function renderEventStandalone(a) {
    // Slugs PINNED from Scenario 120 event payload (2026-06-03).
    // Title = asset.name (not in fieldData). Hero = img-main (v0.8.13).
    var title    = a.name || fld(a, ['name', 'event-title', 'title']) || 'Untitled event';
    var heroSrc  = fld(a, ['img-main']) || (S.media[0] && S.media[0].src) || '';   // v0.8.10; v0.8.13 img-main
    var desc     = fld(a, ['event-description']);
    var descHtml = unescapeIfNeeded(desc);
    // v0.8.10: worked out from event-start / event-end (the DT: copies are retired)
    var when     = eventWhen(a);
    var dMonth   = when.month;
    var dDay     = when.day;
    var dWeekday = when.weekday;
    var dTime    = fld(a, ['dt-time']);
    var dDisplay = fld(a, ['dt-date-override']) || (when.line ? when.line + (dTime ? ' \u00b7 ' + dTime : '') : '');
    // Venue — PINNED: name=event-location, street=event-address,
    // city=event-city, state=event-state (room/zip kept as-is).
    var vName   = fld(a, ['event-location', 'venue-name']);
    var vRoom   = fld(a, ['venue-room']);
    var vStreet = fld(a, ['event-address', 'venue-street-address']);
    var vCity   = fld(a, ['event-city', 'venue-city']);
    var vState  = fld(a, ['event-state', 'venue-state']);
    var vZip    = fld(a, ['venue-zip']);
    var link    = fld(a, ['event-link', 'event-link-go', 'event-redirect-link']);

    var addrLine = [vStreet, [vCity, vState].filter(Boolean).join(', '), vZip].filter(Boolean).join(' · ');
    var venueLine = [vName, vRoom].filter(Boolean).join(' · ');
    var chipDate = (dWeekday ? dWeekday + ' ' : '') + (dDay || '') + (dTime ? ' · ' + dTime : '');
    var dateLine = dDisplay || [chipDate].filter(Boolean).join('');

    var parts = [];
    // Hero with date chip
    parts.push(
      '<div class="awb-ev-hero">' +
        (heroSrc ? '<img src="' + esc(heroSrc) + '" alt="">' : '<div class="awb-ev-hero--none">Event hero image</div>') +
        ((dMonth || dDay) ?
          '<div class="awb-ev-chip">' +
            (dMonth ? '<span class="awb-ev-chip-mo">' + esc(dMonth) + '</span>' : '') +
            (chipDate ? '<span class="awb-ev-chip-dt">' + esc(chipDate) + '</span>' : '') +
          '</div>' : '') +
      '</div>'
    );
    parts.push('<h1 class="awb-ev-title">' + esc(title) + '</h1>');
    if (dateLine) parts.push('<div class="awb-ev-when">' + esc(dateLine) + '</div>');
    if (descHtml) parts.push('<div class="awb-ev-teaser article-body-rte">' + descHtml + '</div>');
    parts.push('<div class="awb-ev-sep"></div>');
    parts.push(
      '<div class="awb-ev-foot">' +
        '<div class="awb-ev-venue">' +
          (venueLine ? '<div class="awb-ev-venue-name">' + esc(venueLine) + '</div>' : '') +
          (addrLine ? '<div class="awb-ev-venue-addr">' + esc(addrLine) + '</div>' : '') +
        '</div>' +
        (link ? '<a class="awb-ev-cta" href="' + esc(link) + '" target="_blank" rel="noopener">Event details ↗</a>' : '') +
      '</div>'
    );

    return (
      '<div class="awb-render awb-render--standalone">' +
        '<div class="awb-art-scroll">' +
          '<article class="awb-article-render awb-ev-card">' + parts.join('') + '</article>' +
        '</div>' +
      '</div>'
    );
  }

  // ── v0.4.6 · REAL ESTATE standalone render (Concept A) ──────────
  // OG-faithful stack: hero → price+address → teaser → beds/baths/
  // status row → agent footer → listing link.
  // Slugs PINNED from live Scenario 120 RE payload (2026-06-03).
  function renderRealEstateStandalone(a) {
    // Hero: hero-image-media-item (ref) OR img-main (URL; v0.8.14).
    // Both null on a fresh-scraped listing → falls to placeholder.
    var heroSrc = resolveHeroSrc(a) || fld(a, ['img-main']) || '';
    var price   = fld(a, ['property-price', 'asking-price']);
    var addr    = a.name || fld(a, ['address', 'name']) || '';
    // status (plain text) is the human label; listing-status is an option HASH.
    // Prefer the plain-text status; ignore the hash (needs option map — TD).
    var status  = fld(a, ['status']);
    // Description field on RE is the features text ("5 Bedrooms, 7 Bath").
    var desc    = fld(a, ['description', '1---property---features']);
    var descHtml = unescapeIfNeeded(desc);
    var beds    = fld(a, ['bedrooms']);
    var baths   = fld(a, ['bathrooms']);
    var sqft    = fld(a, ['sq-ft']);
    var mls     = fld(a, ['mls', 'mls-number']);
    // Listing Agent is a CUSTOMER reference returned as a bare ID
    // (listing-agent-customer). 120 does NOT resolve it to a name yet
    // (TD — Problem 1). resolvedAgentName lights up the moment 120
    // returns it; brokerage text is the fallback Jeff added + scrapes.
    var agent   = fld(a, ['listing-agent-name', 'resolved-agent-name', 'agent-name']) ||
                  (a.customerName || a.listingAgentName || '');
    var broker  = fld(a, ['brokerage', 'broker']);
    var link    = fld(a, ['listing-link', 'listing-link-go', 'redirect-link']);

    // Price formatting — show as-is if already formatted, else add $ + commas
    var priceStr = '';
    if (price !== '' && price != null) {
      var n = String(price).replace(/[^0-9.]/g, '');
      priceStr = (n && !isNaN(+n)) ? '$' + (+n).toLocaleString('en-US') : String(price);
    }

    var statTiles = [];
    if (beds !== '')  statTiles.push(['Beds', beds]);
    if (baths !== '') statTiles.push(['Baths', baths]);
    if (sqft !== '')  statTiles.push(['Sq Ft', String(sqft).replace(/[^0-9.]/g,'') ? (+String(sqft).replace(/[^0-9.]/g,'')).toLocaleString('en-US') : sqft]);
    if (status !== '') statTiles.push(['Status', status]);

    var parts = [];
    parts.push(
      '<div class="awb-re-hero">' +
        (heroSrc ? '<img src="' + esc(heroSrc) + '" alt="">' : '<div class="awb-re-hero--none">Listing photo</div>') +
        (status ? '<span class="awb-re-badge">' + esc(String(status).toUpperCase()) + '</span>' : '') +
      '</div>'
    );
    if (priceStr) parts.push('<div class="awb-re-price">' + esc(priceStr) + '</div>');
    if (addr) parts.push('<div class="awb-re-addr">' + esc(addr) + '</div>');
    if (mls) parts.push('<div class="awb-re-mls">MLS# ' + esc(mls) + '</div>');
    if (descHtml) {
      parts.push('<div class="awb-re-sep"></div>');
      parts.push('<div class="awb-re-teaser article-body-rte">' + descHtml + '</div>');
    }
    if (statTiles.length) {
      parts.push('<div class="awb-re-stats">' + statTiles.map(function (t) {
        return '<div class="awb-re-stat"><span class="awb-re-stat-l">' + esc(t[0]) + '</span><span class="awb-re-stat-v">' + esc(t[1]) + '</span></div>';
      }).join('') + '</div>');
    }
    parts.push('<div class="awb-re-sep"></div>');
    parts.push(
      '<div class="awb-re-foot">' +
        '<div class="awb-re-agent">' +
          (agent ? '<div class="awb-re-agent-name">Listing agent · ' + esc(agent) + '</div>' : '') +
          (broker ? '<div class="awb-re-agent-broker">' + esc(broker) + '</div>' : '') +
        '</div>' +
        (link ? '<a class="awb-re-cta" href="' + esc(link) + '" target="_blank" rel="noopener">View listing ↗</a>' : '') +
      '</div>'
    );

    return (
      '<div class="awb-render awb-render--standalone">' +
        '<div class="awb-art-scroll">' +
          '<article class="awb-article-render awb-re-card">' + parts.join('') + '</article>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSidebar(a) {
    // v0.8.2 — ARTICLE gets the restructured layout (Article Info top,
    // Identity + code base at the bottom). Other asset types keep the
    // v0.8.1 layout until their own sessions.
    if (S.assetType === 'article') {
      var R = resolveArticleRefs(a);   // v0.8.3 — on-page name resolution
      var W = writerParts(a);          // v0.8.5 — atomic-first writer fields
      return (
        '<aside class="awb-sidebar">' +
          sbSection('Article Info', [
            sbField('Article Title', a.name),
            sbRefField('Publisher',
              fld(a, ['resolved-publisher-name', 'publisherName']) || R.publisherName,
              R.publisherId),
            sbRefField('Title',
              fld(a, ['resolved-title-name', 'titleName']) || R.titleName,
              fld(a, ['associated-title'])),
            sbRefField('Title-Admin',
              fld(a, ['resolved-title-admin-name', 'titleAdminName']) || R.titleAdminName,
              fld(a, ['title-admin'])),
            sbField('Writer', W.writerName),
            sbField('Writer Title', W.writerTitle),
            sbField('Co-Writer', W.cowriterName),
            sbField('Co-Writer Title', W.cowriterTitle),
            sbField('Published Date', formatPublishedDate(a))
          ]) +
          renderTypeSection(a) +
          renderMediaSection() +
          sbSection('Identity', [
            sbField('Asset ID', S.assetId, true),
            sbField('Slug', a.slug),
            sbField('Status', statusLabel(a.publishStatus || a.status))
          ]) +
          renderInternalNotes() +
        '</aside>'
      );
    }
    return (
      '<aside class="awb-sidebar">' +
        sbSection('Identity', [
          sbField('Name', a.name),
          sbField('Asset ID', S.assetId, true),
          sbField('Slug', a.slug),
          sbField('Status', statusLabel(a.publishStatus || a.status))
        ]) +
        renderTypeSection(a) +
        renderMediaSection() +
        renderInternalNotes() +
      '</aside>'
    );
  }

  // ── v0.8.3 · Client-side reference resolution (ASF v1.5.8 pattern) ──
  // The 120 payload carries ref IDs; NAMES live on the page already —
  // hidden CMS lists (.customers-wrapper / .products-wrapper with
  // data-id/data-name) + tenant bindings ([data-titleadmin-id] /
  // [data-publisher-id]) + TA_CONFIG. All guarded: a missing list or
  // binding degrades to the ID display, never throws.
  function refNameFromDomList(id, selector) {
    if (!id) return '';
    try {
      var els = document.querySelectorAll(selector);
      for (var i = 0; i < els.length; i++) {
        var d = els[i].dataset || {};
        if ((d.id || '').trim() === String(id)) return (d.name || '').trim();
      }
    } catch (e) { /* degrade */ }
    return '';
  }

  function newsletterNameFromLists(id) {
    if (!id) return '';
    var pools = [];
    try {
      var cfg = CFG();
      if (Array.isArray(cfg.newsletterStub)) pools.push(cfg.newsletterStub);
      var asf = window.InbxASF && window.InbxASF._internal;
      if (asf && asf.state && Array.isArray(asf.state.newsletterList)) {
        pools.push(asf.state.newsletterList);
      }
    } catch (e) { /* degrade */ }
    for (var p = 0; p < pools.length; p++) {
      for (var i = 0; i < pools[p].length; i++) {
        var n = pools[p][i];
        if (n && n.id === id) return n.label || n.name || '';
      }
    }
    return '';
  }

  // ── v0.8.5 · Writer field resolution ────────────────────────────
  // Articles field model (data-ref §3a + §19 Scenario 104 audit):
  //   writername / writertitle = ATOMIC parts (authoritative for display)
  //   writer-name  = combined byline "Name, Title" written by 104
  //   writer-title = combined CO-WRITER byline (KNOWN 104 mislabel;
  //                  "," when co-writer empty — never a writer title)
  // Prefer atomics; split the combined byline at the first ", " as the
  // fallback; drop separator-only junk values.
  function junkClean(v) {
    v = (v == null ? '' : String(v)).trim();
    return /^[,\-–—·\s]*$/.test(v) ? '' : v;
  }
  function splitByline(combined) {
    combined = junkClean(combined);
    if (!combined) return { name: '', title: '' };
    var i = combined.indexOf(', ');
    if (i === -1) return { name: combined, title: '' };
    return {
      name: junkClean(combined.slice(0, i)),
      title: junkClean(combined.slice(i + 2))
    };
  }
  function writerParts(a) {
    var wSplit  = splitByline(fld(a, ['writer-name']));
    var cwSplit = splitByline(fld(a, ['writer-title'])); // mislabeled combined co-writer
    return {
      writerName:    junkClean(fld(a, ['writername']))     || wSplit.name,
      writerTitle:   junkClean(fld(a, ['writertitle']))    || wSplit.title,
      cowriterName:  junkClean(fld(a, ['co-writername']))  || cwSplit.name,
      cowriterTitle: junkClean(fld(a, ['co-writertitle'])) || cwSplit.title
    };
  }

  function resolveArticleRefs(a) {
    var custId = fld(a, ['associated-business-coc', 'customer']);
    var prodId = fld(a, ['product']);
    var nlId   = fld(a, ['associated-newsletter']);
    var taEl   = document.querySelector('[data-titleadmin-id]');
    var pubEl  = document.querySelector('[data-publisher-id]');
    var cfg    = CFG();
    return {
      customerName:   refNameFromDomList(custId, '.customers-wrapper[data-item]'),
      productName:    refNameFromDomList(prodId, '.products-wrapper[data-item]'),
      newsletterName: newsletterNameFromLists(nlId),
      // Page is single-tenant and 120 is tenant-gated, so the page's own
      // tenant bindings ARE the names for the T-A / Title / Publisher chain.
      titleAdminName: (taEl && taEl.dataset && (taEl.dataset.titleadminName || '').trim()) || '',
      titleName:      cfg.titleName || cfg.titleSlug || '',
      publisherName:  (pubEl && pubEl.dataset && (pubEl.dataset.publisherName || '').trim()) || '',
      publisherId:    (pubEl && pubEl.dataset && (pubEl.dataset.publisherId || '').trim()) || ''
    };
  }

  // v0.8.2 — Published Date: candidate article slugs first, then Webflow
  // item metadata. Rendered date-only in the title's timezone (UTC-date-
  // bug discipline: Webflow stores UTC; a Friday publish renders Saturday
  // without an explicit TZ). TZ from TA_CONFIG.titleTimezone; default
  // America/New_York per the HC-226-1 fallback pattern.
  function formatPublishedDate(a) {
    var raw = fld(a, ['publish-date', 'published-date', 'published-on', 'date']) ||
              a.lastPublished || a.publishedOn || '';
    if (!raw) return '';
    var d = new Date(raw);
    if (isNaN(d.getTime())) return String(raw);
    var tz = CFG().titleTimezone || 'America/New_York';
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: tz, year: 'numeric', month: 'short', day: 'numeric'
      }).format(d);
    } catch (e) {
      return d.toLocaleDateString('en-US');
    }
  }

  // ── v0.8.1 · Internal Notes — effective code base for this surface ──
  // Shared cross-surface design: ix-internal-notes-v1_0_0.css (self-
  // loaded). Values are LIVE-DERIVED where possible: JS/CSS from VERSION,
  // Edit surface version read from window.InbxASF at render time.
  function renderInternalNotes() {
    var asfV = (window.InbxASF && window.InbxASF.version)
      ? 'ta-asf v' + window.InbxASF.version : 'ta-asf (not loaded)';
    var rows = [
      ['Surface', 'Asset Workbench', false],
      ['JS',      'ta-asset-workbench-v' + VERSION + '.js', true],
      ['CSS',     'ta-asset-workbench-v' + CSS_VERSION + '.css', true],
      ['Read',    dataWorkerBase() ? 'Data Worker · ix-issue-data /asset' : 'Scenario 120 · makeWorkbenchRead', true],   // v0.8.15
      ['Edit',    asfV, true],
      ['Shared',  IX_NOTES_CSS, true]
    ];
    return (
      '<section class="ix-int-notes">\n' +
        '<div class="ix-int-notes-head">' +
          '<span class="ix-int-notes-badge">Internal</span> ' +
          '<span class="ix-int-notes-title">Code Base</span>' +
        '</div>\n' +
        '<div class="ix-int-notes-rows">\n' +
          rows.map(function (r) {
            return '<div class="ix-int-notes-row">' +
              '<span class="ix-int-notes-k">' + esc(r[0]) + ':</span> ' +
              '<span class="ix-int-notes-v' + (r[2] ? ' mono' : '') + '">' + esc(r[1]) + '</span>' +
            '</div>\n';
          }).join('') +
        '</div>\n' +
        '<div class="ix-int-notes-foot">operator reference · not shown to publishers</div>\n' +
      '</section>'
    );
  }

  // Per-type detail section — the fields that matter for each asset type.
  function renderTypeSection(a) {
    if (S.assetType === 'ad') {
      return sbSection('Advertisement', [
        sbField('Advertiser', a.advertiserName || a.customerName || a.associatedAdvertiser),
        sbField('Banner Link', a.bannerAdLink),
        sbField('Sidebar Link', a.sidebarAdLink),
        sbField('Splash Link', a.splashAdLink),
        sbField('Redirect', a.redirectLink)
      ]);
    }
    if (S.assetType === 'event') {
      return sbSection('Event', [
        sbField('Venue', a.eventVenue || a.venue),
        sbField('Address', a.eventVenueAddress || a.address),
        sbField('Date', a.eventDate || a.date),
        sbField('Redirect', a.eventRedirectLink || a.redirectLink)
      ]);
    }
    if (S.assetType === 'realestate') {
      return sbSection('Listing', [
        sbField('Address', a.propertyAddress || a.name),
        sbField('Price', a.price || a.listingPrice),
        sbField('Listing Status', a.listingStatus),
        sbField('Agent', a.listingAgentName || a.agentName),
        sbField('Listing Link', a.listingLink)
      ]);
    }
    // article (default)
    // v0.8.3 — refs resolve CLIENT-SIDE (ASF v1.5.8 pattern): the 120
    // payload carries the IDs; names come from the page's hidden CMS
    // lists. Priority: payload resolved name → on-page resolve → bare
    // ID (mono) → em-dash. Title row lives in Article Info (v0.8.2).
    var R = resolveArticleRefs(a);
    return sbSection('References', [
      sbRefField('Customer',
        fld(a, ['resolved-customer-name', 'customerName']) || R.customerName,
        fld(a, ['associated-business-coc', 'customer'])),
      sbRefField('Product',
        fld(a, ['resolved-product-name', 'productName']) || R.productName,
        fld(a, ['product', 'productId'])),
      sbRefField('Newsletter',
        fld(a, ['resolved-newsletter-name', 'newsletterName']) || R.newsletterName,
        fld(a, ['associated-newsletter', 'newsletterId']))
    ]);
  }

  // v0.8.1 — reference row: prefer a resolved display name; fall back to
  // the raw ref ID rendered subtly in mono (connected-but-unresolved);
  // em-dash only when the reference truly isn't set. Refs can arrive as
  // an array (MRF) — join for display.
  function sbRefField(label, name, refId) {
    if (Array.isArray(name))  name  = name.filter(Boolean).join(', ');
    if (Array.isArray(refId)) refId = refId.filter(Boolean).join(', ');
    if (name)  return sbField(label, name);
    if (refId) {
      return (
        '<div class="awb-sb-row">' +
          '<span class="awb-sb-label">' + esc(label) + '</span>' +
          '<span class="awb-sb-value mono awb-sb-value--refid" title="Reference set — name not resolved by read scenario yet">' +
            esc(refId) +
          '</span>' +
        '</div>'
      );
    }
    return sbField(label, '');
  }

  function sbSection(title, rowsHtml) {
    return (
      '<section class="awb-sb-section">' +
        '<h2 class="awb-sb-h">' + esc(title) + '</h2>' +
        '<div class="awb-sb-rows">' + rowsHtml.join('') + '</div>' +
      '</section>'
    );
  }

  // v0.4.7 — translate publish-status option hashes to readable labels.
  // Webflow returns the option's hash (e.g. daaf373... for draft) rather
  // than the label; the Status field was showing the raw hash. Falls back
  // to the value unchanged when it's already a label or an unknown hash.
  function statusLabel(v) {
    if (!v) return v;
    var map = {
      'daaf373fb13b9970b489d0131d36c396': 'draft',
      '5561293d8d8a03909ee3d2e8849d7cc1': 'live'
    };
    return map[v] || v;
  }

  function sbField(label, value, mono) {
    var v = (value == null || value === '') ? '—' : value;
    return (
      '<div class="awb-sb-row">' +
        '<span class="awb-sb-label">' + esc(label) + '</span>' +
        '<span class="awb-sb-value' + (mono ? ' mono' : '') + '">' + esc(v) + '</span>' +
      '</div>'
    );
  }

  // Per-MEDIA list — each shows the SUBTLE Name + ID caption (the
  // testing affordance). Main image first if present.
  function renderMediaSection() {
    var rows = (S.media || []).map(function (m) {
      // v0.4.7 — derive a thumbnail URL from whatever image field is present
      // and apply an Uploadcare resize transform for a light thumb. The ref
      // payload sometimes omits image-url; fall back across known shapes.
      var raw = m.src || m.imageUrl || m.image || m['image-url'] || '';
      var thumbSrc = '';
      if (raw) {
        thumbSrc = raw;
        if (raw.indexOf('ucarecd') !== -1) {
          // v0.8.0: Scenario I image-url already carries a 1400x transform.
          // Strip any existing /-/ chain, then apply a light 96x thumb.
          var base = raw.replace(/\/-\/.*$/, '/');
          thumbSrc = base + '-/resize/96x/-/format/auto/-/quality/lighter/';
        }
      }
      var thumb = thumbSrc
        ? '<img class="awb-media-thumb" src="' + esc(thumbSrc) + '" alt="" loading="lazy">'
        : '<div class="awb-media-thumb awb-media-thumb--none"></div>';
      return (
        '<div class="awb-media-item">' +
          thumb +
          '<div class="awb-media-meta">' +
            '<span class="awb-media-role">' + esc(m.role || 'Media') + '</span>' +
            // ── subtle Name + ID caption (testing) ──
            '<span class="awb-media-name">' + esc(m.name || '(unnamed)') + '</span>' +
            '<span class="awb-media-id mono">' + esc(m.mediaId || '—') + '</span>' +
          '</div>' +
        '</div>'
      );
    });
    if (!rows.length) {
      rows = ['<div class="awb-media-empty">No media attached.</div>'];
    }
    return (
      '<section class="awb-sb-section">' +
        '<h2 class="awb-sb-h">Media <span class="awb-sb-count">' + (S.media || []).length + '</span></h2>' +
        '<div class="awb-media-list">' + rows.join('') + '</div>' +
      '</section>'
    );
  }

  // ── Events ──
  function onClick(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var btn = t.closest ? t.closest('[data-awb-action]') : null;
    if (!btn) return;
    var action = btn.getAttribute('data-awb-action');
    if (action === 'close') { publicClose(); return; }
    if (action === 'edit')  { launchEdit();  return; }
  }

  // Edit → relaunch the correct ASF variant in EDIT mode for this asset
  // type. v0.4.0 (TD-211): ASF v1.4.0 hydrates all 4 types — article via
  // DOM, ad/event/RE via the Workbench Read webhook. We pass mode:'edit'
  // explicitly plus assetType + both id keys (articleId for the article
  // path, assetId for the async path). Save-back for ad/event/RE is TD-216.
  function launchEdit() {
    if ((S.assetType === 'ad' || S.assetType === 'ads') && window.TaAdMaker && typeof window.TaAdMaker.openAd === 'function') { var aid = S.assetId; publicClose(); window.TaAdMaker.openAd(aid); return; }   // v0.8.16: an ad goes through Ad Maker
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') {
      warn('Edit: window.InbxASF unavailable');
      return;
    }
    var id   = S.assetId;
    var type = S.assetType || 'article';
    // v0.4.1: remember what we're editing so the inbx:asset-saved listener
    // can re-open + re-hydrate this asset after ASF saves.
    _lastEdit = { assetType: type, assetId: id };
    publicClose();
    window.InbxASF.open({ mode: 'edit', assetType: type, articleId: id, assetId: id });
  }

  // ── Mount / unmount (mirrors ASF) ──
  function mount() {
    ensureStylesLoaded();
    if (S.overlay && S.overlay.parentNode) {
      try { S.overlay.parentNode.removeChild(S.overlay); } catch (e) {}
    }
    Array.prototype.forEach.call(
      document.querySelectorAll('.ta-asset-workbench'),
      function (el) { try { el.remove(); } catch (e) {} }
    );

    S.overlay = document.createElement('div');
    S.overlay.className = 'ta-asset-workbench';
    S.overlay.innerHTML =
      '<div class="awb-overlay">' +
        '<div class="awb-panel" id="awb-panel"></div>' +
      '</div>';
    document.body.appendChild(S.overlay);
    document.body.classList.add('awb-open');

    S.overlay.addEventListener('click', onClick);

    S.lastEsc = function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        e.preventDefault();
        publicClose();
      }
    };
    document.addEventListener('keydown', S.lastEsc);
  }

  function unmount() {
    if (S.lastEsc) {
      document.removeEventListener('keydown', S.lastEsc);
      S.lastEsc = null;
    }
    if (S.overlay && S.overlay.parentNode) {
      try { S.overlay.parentNode.removeChild(S.overlay); } catch (e) {}
    }
    S.overlay = null;
    document.body.classList.remove('awb-open');
  }

  // ── Public API ──
  function publicOpen(params) {
    params = params || {};
    var assetType = params.assetType || 'article';
    var assetId   = params.assetId || params.articleId || params.itemId;
    if (!assetId) { warn('open(): assetId required'); return false; }

    if (S.open) publicClose();

    S.assetType = assetType;
    S.assetId   = assetId;
    S.asset     = null;
    S.media     = [];
    S.loading   = true;

    mount();
    render();            // loading shell
    S.open = true;
    log('open()', { assetType: assetType, assetId: assetId });

    hydrateAsset(assetType, assetId).then(function (h) {
      if (!S.open || S.assetId !== assetId) return;  // closed/changed mid-flight
      S.asset   = h.asset;
      S.media   = h.media;
      S.loading = false;
      render();
      log('hydrated', { media: S.media.length, slug: S.asset && S.asset.slug });
    });

    return true;
  }

  function publicClose() {
    if (!S.open) return;
    log('close()');
    unmount();
    S.open  = false;
    S.asset = null;
    S.media = [];
    S.assetId = null;
  }

  function publicIsOpen() { return !!S.open; }

  // v0.4.1: last asset handed to ASF for editing (set by launchEdit),
  // so the save-event listener knows what to re-open.
  var _lastEdit = null;

  // v0.4.1: when ASF reports a successful save, re-open the Workbench on
  // that asset so the sidebar reflects the saved values (re-reads 120).
  window.addEventListener('inbx:asset-saved', function (e) {
    var d = (e && e.detail) || {};
    var t = d.assetType, id = d.itemId;
    if (!id) return;
    // Only re-open if it matches what we last sent to edit (avoid hijacking
    // saves that originated elsewhere).
    if (_lastEdit && _lastEdit.assetId === id) {
      // small delay so ASF's own close (350ms) completes first
      setTimeout(function () { publicOpen({ assetType: t || _lastEdit.assetType, assetId: id }); }, 400);
      _lastEdit = null;
    }
  });

  window.InbxAssetWorkbench = {
    open:    publicOpen,
    close:   publicClose,
    isOpen:  publicIsOpen,
    version: VERSION,
    _internal: { state: S, render: render, hydrateAsset: hydrateAsset, buildPublishedUrl: buildPublishedUrl }
  };

  ensureStylesLoaded();
  log('mounted · v' + VERSION + ' · article+ad iframe pane (proxy) · event/RE standalone · unpublished article detected by proxy probe, not by guessing');
})();
