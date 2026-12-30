// content-library-v1.0.101.js
// v1.0.101 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The small picture on each article row (IxUc.faces, ix-uc v1.1.0).
// v1.0.100 (13 Dec 2026, Asset Previews S2 · Build): A DRAFT IN WEBFLOW HAS NO VIEW. Jeff, 13 Dec: "Anything in DRAFT in
//   Webflow should not be offered a button to see a Preview. Draft in Webflow means it's not done." On Articles, Events and
//   Real Estate a row whose Webflow item is a Draft gets no View button (an empty slot of the same width keeps Edit
//   and the bin where they are) and its name is plain text, not a link to View. openView() refuses a Draft too, with
//   a toast. View opens the Asset Preview (ta-asset-workbench v0.9.0). Nothing else changes. HARDCODING: none new.
// v1.0.99 (4 Dec 2026, Ad Maker Build S12 · build C): AN AD GOES THROUGH AD MAKER (ruled S11 step 3, 4 Dec; needs ta-admaker v4.12.84).
//   + New on the Ads tab opens Ad Maker with a new job (TaAdMaker.newAd); Edit on an ad opens it in Ad Maker on Check
//   (TaAdMaker.openAd), house ads on the asset form as before. Articles, Events and Real Estate are unchanged.
// v1.0.98 (3 Dec 2026, ASF Rethink C2, Jeff: "the tab alignment - exacerbated by the active (green) is juvenile design"):
//   LIVE AND DRAFTS SIT IN THE STRIP. On TA Studio the side rail picks the type (ta-chrome's Content Library group), and
//   v1.0.97 drew Live and Drafts as a second strip under the one holding + New. Whenever the rail picks the type, Live
//   and Drafts are now the strip's own tabs, on one line with + New, Filters and Search. The light green bed on the
//   open tab is gone: the open tab looks like every other open tab (ix-header's). Pairs ix-drafts v1.0.1 (no read loop).
//   Nothing else changes. HARDCODING: none new.
// v1.0.97 (3 Dec 2026, ASF Rethink C2): LIVE AND DRAFTS. Ruled (scoping, Drafts point 2; Jeff 3 Dec): inside each type
//   (Articles, Events, Real Estate) there are two tabs, Live and Drafts, each with its count. Live is this list,
//   unchanged. Drafts is drawn by ix-drafts v1.0.0 (IxDrafts.mount): equal cards, three per row, Finish and Discard.
//   On the rail the two tabs take the strip's tab place (the type is the rail's); without the rail they are a second
//   strip under the type tabs. On Drafts the strip's end slot keeps only + New; Filters and Search belong to Live.
//   The hash keeps the tab across Refresh: #lib-<type>-drafts. New: InbxContentLibrary.openDrafts({ type, issue })
//   opens a type's Drafts tab with that print issue picked (Print Issues' count link, ta-print-issues v3.10.6), and
//   InbxContentLibrary.view says which tab is open. Without ix-drafts on the page the Drafts tab says so.
//   HARDCODING: none new (the tab words "Live" and "Drafts" are the ruling's).
// v1.0.96 (27 Nov 2026, TA Reskin S4e): CONTENT LIBRARY ON THE RAIL. When ta-chrome v1.0.15 draws the Content Library group
//   (window.TaRail.clGroup), the rail chooses the type: the title is the type's name (Articles, Events, Real Estate) with
//   CONTENT LIBRARY in small capitals above it, the strip's own type buttons are hidden by ta-chrome-v1.0.15.css, and every
//   change of type fires document event 'cl:type' {type} so the rail marks the open one. CL_VERSION now matches the file
//   (it read 1.0.94). Nothing else changes; without the group the page is v1.0.95.
// v1.0.95 (26 Nov 2026, Image Links S4d): AN AD'S PICTURE IS img-main.
//   ADS has one picture field, img-main (raw Uploadcare link); the row's Ad Type says which shape it is.
//   The Ads tab no longer reads banner-ad-link, sidebar-ad-link or splash-ad-link--get, which are being
//   deleted. Banner column: img-main of a Banner Ad (or a row with no type); sidebar: of a Sidebar Ad; the
//   thumb: img-main, else the LBP photo, else the customer logo. Nothing else changed.
//   HARDCODING: HC-P-CL95-1 AD_SHAPE_OF_TYPE (the Ad Type labels to shapes, as ix-issue-data AD_PICTURE).
//
// v1.0.94 (23 Nov 2026, Image Links S3): A LISTING'S PICTURE IS img-main.
//   Uploadcare Raw Links: REAL ESTATE has one picture field, img-main (raw Uploadcare link), backfilled 23 Nov.
//   The Asset Library reads it alone; property-image-link (Photo URL) is no longer read. Nothing else changed.
// v1.0.93 (23 Nov 2026, Image Links S2): AN EVENT'S PICTURE IS img-main.
//   Uploadcare Raw Links: EVENTS has one picture field, img-main (raw Uploadcare link), backfilled 23 Nov.
//   The Asset Library reads it alone; Event Hero Image (ULC) and Event Image URL are no longer read, so Legacy
//   Sunset can delete them. Nothing else changed.
// v1.0.92 (23 Nov 2026, Image Links S1 · phase 1b): THE ARTICLE PICTURE NO LONGER FALLS BACK TO main-image.
//   Legacy Sunset S2 hand-off v0.2: every reader moves off the ARTICLES field main-image (LEGACY) so Legacy Sunset
//   S3 can delete it. An article's picture on the Asset Library is its Uploadcare Main link
//   (main-image-ulc-link---1-1-ratio), else none. Nothing else changed.
// v1.0.91 (22 Nov 2026, Content Home S13): THE TITLE OPENS VIEW.
//   Jeff, 22 Nov: on the Asset Library, clicking an asset's name must open its View, the same as the View button
//   (openView, the Asset Workbench). The name is a button now: pointer and underline on hover, and the keyboard can
//   reach it (Enter or Space). A group's name (a customer row that opens and closes its group) is unchanged.
//   Nothing else changed.
// ============================================================
// INBXIFY Asset Library — T-A Page Tab · from v1.0.90 one rail tab per asset type
// v1.0.90 (18 Nov 2026, Ad Maker Build S1): ONE TYPE PER RAIL TAB, NO INNER TAB ROW, NO ADS SECTION.
//   Jeff's direction (7–8 Nov, T-A Rail Mockup v0.1; seed 14 Nov): the Asset Library splits onto the left rail as
//   Articles · Ads · Events · Real Estate. This file now serves three of them; Ads is ta-admaker's Ads tab.
//   · RAIL MODE: when the page has mounts marked data-asset-type (#ta-lib-articles-mount articles,
//     #ta-lib-events-mount event(s), #ta-lib-re-mount realestate), the module builds one root and moves it into the
//     active pane; a click on that pane's Webflow tab ([data-w-tab="Articles" | "Events" | "RealEstate"]) switches
//     the type (setMain) and moves the root. The header's title is the type's name; the inner tab row is gone; New,
//     Filters and Search sit in the strip's end slot alone. Refresh keeps the tab: the hash is #lib-<type> and the
//     reload clicks that rail tab.
//   · The Ads tab is gone from the strip in both modes; the ads render branch stays dormant (nothing reaches it).
//   · FALLBACK: with no rail mounts the file mounts into #content-library-mount as before, with three tabs.
//   HARDCODING: HC-P-CL90-1 RAIL_TYPES (mount type → Webflow tab name, title, hash).
// v1.0.89 (16 Nov 2026, Content Home S12): NO SILENT CALLS.
//   Found 16 Nov: every Assign Save also fired Scenario 104 with op=edit (query fields itemId, pubplanId, …) to
//   "stamp" the article's own plan refs, fire-and-forget, failures only in the console. Scenario 104 v3.10 takes only
//   the ASF's JSON { action:'createAsset', … } and has no edit route, so the call failed at its first step (Parse JSON:
//   missing 'json') on every Save, Make emailed Jeff, and the page said nothing. The stamp has had no reader since
//   v1.0.86 (placement comes from ix-content GET /nl-blocks), so the call is deleted, not repaired. Assign now makes
//   exactly the writes its message reports: one POST /nl-blocks/batch.
//   Also deleted: _legacy_saveEdit (the v1.0.5 single-row save through a Make webhook, retired in v1.0.47, called by
//   nothing), the last no-cors call in this file. TA_CONFIG.makeAssetWriter is no longer read here.
//
// v1.0.88 (15 Nov 2026, Content Home S12): AN ARTICLE ASSIGNED HERE GOES INTO A TILE.
//   Jeff's ruling (S11 rulings 2 and 3, S12 seed §1.1): an asset assigned to a plan here must reach the issue. An
//   article now fills the plan's next open article slot, and adds a slot when every article slot is full: the same
//   rule and fields as the Allocator's placeTile (ta-cadence-board v0.7.37).
//     · OPEN SLOT. The lowest-position article slot (below loosePositionFrom, not a list) that holds no article, no
//       print item, no note and no list. One Save can place several articles on one plan: each takes the next open
//       slot, then each new slot goes after the last article slot, skipping every position in use.
//     · THE WRITE. One update (the article field, with the version /plan-board read) when a slot is open; else one
//       create with plan, name (<plan>-b<position>), slot-key, position, asset type (article) and the article, as
//       the Allocator writes it. Still ONE POST /nl-blocks/batch for the whole Save.
//     · ALREADY THERE. An article already in a tile of that plan is refused before anything is sent, naming the
//       tile. An article sitting on an old loose row of that plan (the kind v1.0.87 and Scenario 124 made) goes
//       into a tile and the loose row is deleted in the same batch, after the fill.
//     · EVENTS AND REAL ESTATE are unchanged (S12 seed §1.2): recorded on the plan as a loose row. The Editorial
//       Picker shows them in its "From the Asset Library, waiting to be placed" card (ipp-picker v1.82), and
//       Compile will not compile while one waits (ipp-publish v2.81).
//     · THE TOAST names where each went ("in WLN-910A · article tile 3 (added)", or "waiting to be placed on the
//       Editorial Picker"), and the page reloads 2.5 s later so it can be read (it reloaded at once before).
//     · TOAST-TRUTH: an update or create counts only when the row ix-content stored holds every field sent; a
//       delete only when ix-content says the row is gone. A plan changed since it was read refuses the batch.
//     · The Scenario 124 helpers v1.0.86 stopped calling (newBatchId, batchUrl, chunkOps, runChunks, sameValue,
//       diffResults, writeBatch, BATCH_URL_CEILING, BATCH_CHUNK) are deleted.
//   Needs ix-issue-data v1.0.180+ (blockFields, writeIds, row versions) and ix-content v1.2.0+. HARDCODING: HC-P-CL88-1
//   the toast words.
//
// v1.0.87 (15 Nov 2026, Content Home S11, Test 4): EVERY PLAN OF THE TITLE, FROM THE DATA WORKER.
//   Found on Test 4: TEST 44 is placed in WLN-910A but its row said "Assigned", not the plan's name. The tab named
//   plans only from the page's hidden Webflow lists (.pubplan-slot-wrapper, .pubplans-wrapper), and WLN-910A is in
//   neither, so a plan missing there could be neither named on a row nor picked for Assign.
//     · On load the tab also asks the Data Worker for this title's plans (GET TA_CONFIG.planList ?titleAdminId=,
//       ix-issue-data /plans, the read the Allocator makes) and merges them in: a plan the page lists keeps its
//       entry and takes the Worker's name, date, open and locked; a plan only the Worker knows is added. Rows are
//       named again when it lands. Without TA_CONFIG.planList, or if the read fails, the page's lists stand as before
//       and the console says so.
//     · The Assign picker offers a Worker-known plan when it is open (IX_CONFIG.openPlanStatuses) or dated today or
//       later, and never when it is locked. A plan only the page lists keeps the old test (In Progress option id, or
//       a future date).
//   Nothing else changed. HARDCODING: none new.
//
// v1.0.86 (15 Nov 2026, Content Home S11 · phase 3): PLACEMENT FROM ix-content, ASSIGN THROUGH ix-content, AND THE ⓘ.
//   Phase 2 moved the IPP tabs' NL-BLOCKS writes onto ix-content but missed this tab: Assign still created the block
//   through Scenario 124 (TA_CONFIG.makeBlockWriter), and placement was still read through Scenario 132
//   (TA_CONFIG.makeListNlBlocks). Content Home scoping §6 (ruled 9 Nov): 132 is replaced by a Worker read, and 124's
//   NL-BLOCKS routes retire in phase 4, which needs no page left on them.
//     · READ. Placement comes from ix-content GET /nl-blocks?taId= (D1, this title only), signed with the staff
//       login, quietly (no progress card). One call, no paging. The rows are this title's by construction: the old
//       client-side title check read a field NL-BLOCKS does not have, so it never filtered anything.
//       TA_CONFIG.makeListNlBlocks is no longer read.
//     · ASSIGN. One POST TA_CONFIG.contentUrl + /nl-blocks/batch, one create op per armed asset, the route the
//       Picker and Layout use. Before it, each target plan is read once from the Data Worker (/plan-board, from
//       TA_CONFIG.planList) for the field names (blockFields) and the asset type's option id (writeIds), so no
//       NL-BLOCKS slug is typed here except the asset reference (ASSET_FIELD, as before). A locked plan, a missing
//       option id or a missing field name refuses the whole Assign before anything is sent. Each new block takes
//       the next free position from 9000 up on its plan (was 9000 + its place in the batch, which could repeat a
//       position already on the plan). TOAST-TRUTH: a block counts only when ix-content stored every field sent.
//       Released and sent plans are refused by ix-content's release check, with its sentence.
//       The article's own plan stamp through Scenario 104 (makeAssetWriter) is unchanged.
//     · THE ⓘ. The Asset Library header had none; it now carries the system-wide ⓘ badge (ix-info v1.0.2),
//       heading "Writes through", in the same spot as the Allocator's.
//     · CL_VERSION read 1.0.84 in v1.0.85; it now matches the file.
//   The Scenario 124 batch helpers (chunkOps, runChunks, writeBatch, diffResults) are no longer called; they stay
//   until 124's NL-BLOCKS routes are switched off, then go.
//   Needs ix-content v1.2.0+ and ix-issue-data v1.0.179+ (blockFields). HARDCODING: none new.
// ============================================================
// v1.0.85: CREATE FROM THE LIBRARY.
//
//   Jeff (26 Oct): creating must not need a trip to Studio → Create;
//   every asset tab can create its own kind, so the Studio Create tab
//   can be retired.
//     · "+ New article" / "+ New ad" / "+ New event" / "+ New listing"
//       at the left of the tab row's controls, for the tab in view.
//       Opens InbxASF.open({mode:'create', assetType}) exactly as
//       Studio's Create menu does (re → realestate).
//     · When the form closes, that tab is read again from the asset
//       list Worker with fresh=1, so a new item shows without a page
//       reload. A cancelled form costs one list read.
//   HARDCODING (provisional)
//     HC-P-CL85-1  the button words per tab.
//
// v1.0.84: RE PRICE FOLLOWS THE HIDE PRICE SWITCH, NOT THE PHASE.
//
//   Ruled 25–26 Sept (Allocator spec v1.9–v1.10): the RE LISTINGS
//   switch `hide-price` alone decides whether a price shows. Choosing
//   Sold only turns the switch on by default, where the phase is
//   chosen (ASF v1.11.5, Allocator). v1.0.83 still hid the price
//   whenever the phase label was "Sold" and never read the switch,
//   so a Just Listed home with Hide price on showed its price, and a
//   Sold home with Hide price off did not.
//
//     · item.hidePrice is read from `hide-price`.
//     · Price column: when hidden, shows "Hidden" (muted), with the
//       stored price on hover so the operator can see one is held.
//     · Sort by price: hidden prices sort as no price, as before.
//     · The phase text is still red for Sold. That is colour only,
//       keyed on the label; it no longer affects the price.
//       HC-P-AL-1 in this file is narrowed to that colour.
//
//   Nothing else changed.
//
// v1.0.83: ALL FOUR ASSET TYPES, FROM THE ix-asset-list WORKER.
//
//   DATA SOURCE
//     · New TA_CONFIG key `assetListUrl` = the ix-asset-list Worker
//       base URL. When set, each tab loads in ONE call:
//       /list?type=<t>&title=<taItemId>. The Worker reads every page
//       and returns only this PUBLISHER's items (HC-031 scope 3 /
//       TD-260 handled server-side). Scenario 121 is used only when
//       the key is absent.
//     · A failed load shows its reason in the list with "Try again".
//       A truncated load shows a warning bar. Neither reads as empty.
//     · The header Refresh asks the Worker to skip its 60 s cache.
//
//   FIELD MAP: ONE PER TYPE, REAL SLUGS ONLY
//     TYPE_MAPS and its candidate lists are deleted. mapRecord() reads
//     the slugs confirmed from live responses on 25 Sept:
//       Articles  associated-title · associated-business-coc ·
//                 publication-plan · associated-newsletter · publish-status
//       Ads       titles · associated-advertiser · add-type · status ·
//                 img-main (v1.0.95) · companion-sidebar
//       Events    titles · event-start · event-end · dt-date-override ·
//                 event-location · event-city · schedule-status · status
//       RE        titles · listing-agent-customer · property-price ·
//                 listing-phase · phase-note · mls-number · listing-status
//     Option ids become words from the Worker's `options` map, which
//     it reads from each collection's schema. No option ids here.
//     The unused mapWebhookArticle (dead since v1.0.45) is removed; its
//     publication-plan read now actually runs, inside mapRecord.
//
//   COLUMNS PER TYPE (ruled 25 Sept)
//     Articles  Title · Customer · PubPlan · Newsletter · Actions
//     Events    Title · Date · Venue · Schedule · PubPlan · Actions
//     RE        Address · Phase · Price · Agent · MLS # · PubPlan · Actions
//     Ads       grouped by Customer, collapsed. Customer row: ads ·
//               sets · sidebars (counts) · last created. Inside, newest
//               first: Ad · Shape · Banner · Sidebar · Status · Actions.
//               A Set is a Banner row; its sidebar is the linked
//               Companion Sidebar, else the row's own sidebar picture.
//               A set with no sidebar shows "Missing".
//
//   HIDDEN BY DEFAULT, AND SAID SO
//     Archived rows (every type), past events, and rows on this
//     PUBLISHER's other TITLES. A bar above the list counts each and
//     offers Show. Filters → Include has the same switches.
//
//   ACTIONS
//     · Edit on every type → InbxASF.open({mode:'edit'}). ta-asf hands
//       Articles to ta-asf-article itself.
//     · Assign stays Articles, Events, RE. View stays the Workbench.
//     · Archive is NOT built: there is no write path for status yet.
//
//   FIXES
//     · enrichItems no longer rewrites item.collection from the
//       Product's Content Type. It sent RE rows to 're' (the tab key is
//       'realestate') and any unmapped type to 'ads', so rows vanished.
//     · The TITLE filter compared an array to a string for Ads/Events/
//       RE (`titles` is multi-reference). Now one filter, in
//       getFiltered(), using the array.
//     · Shift-click selects a range; Cmd/Ctrl-click toggles one row.
//     · Re-render keeps the scroll position; search refocus no longer
//       scrolls.
//
//   HARDCODES (provisional ids, numbered by the doc chat)
//     HC-P-AL-1  (v1.0.84: colour only) RE phase shown red when its
//                label is "Sold". Price display reads `hide-price`.
//     HC-P-AL-4  A row is Archived when its status option label is
//                "Archived" (ids differ per collection).
//     Timezone falls back to America/New_York per existing HC-226-1.
//
//   REQUIRES: TA_CONFIG.assetListUrl in the T-A page head.
//   Optional: TA_CONFIG.titleTimezone (event dates).
//
// v1.0.82: ADS, EVENTS AND REAL ESTATE TABS WERE FETCHING ARTICLES.
//          Found 25 Sept in DevTools: clicking all four tabs sent
//          assetType=article every time. Ads, Events and RE showed
//          "No items match these filters".
//
//          Cause: two `var ASSET_TYPE_PARAM` declarations in the same
//          scope. The list-fetch map (tab key → webhook param) was
//          declared first. The Assign/plan map (assetTypeFor() kind →
//          param) was declared later with the same name. JS `var`
//          lets the second silently replace the first at init. After
//          that, fetchAssetPage('ads') found no key and fell back to
//          'article'. So did 'events' and 'realestate'. Articles only
//          worked by that same fallback.
//
//          Fix, two parts:
//            · The two maps get distinct names. LIST_TYPE_PARAM feeds
//              fetchAssetPage. PLAN_TYPE_PARAM feeds the Assign payload.
//              Values unchanged in both.
//            · fetchAssetPage no longer falls back to 'article'. An
//              unknown tab key now logs a console.error and fetches
//              nothing. The silent fallback is what hid this bug.
//
//          Also: filename moved to line 1 per the standing filename rule.
//          No other behaviour change.
//
// v1.0.81: HEADER CORRECTED. v1.0.79 and v1.0.80 both shipped with a
//          v1.0.78 header: wrong filename on line 2, no changelog
//          entry, and a CL_VERSION comment naming a different
//          version than its own value. The standing rule is that
//          every file carries its current filename on the first
//          comment line, its current version on the constant, and
//          its changelog above the previous one. All three were
//          missed twice running.
//
//          Re-cut under a NEW filename rather than corrected under
//          v1.0.80, because same-name-different-bytes is the
//          jsDelivr caching trap. Discard the v1.0.80 build.
//          NO CODE CHANGE from v1.0.80 — comments only.
//
// v1.0.80: THE ACCUMULATOR IS NOW IDEMPOTENT, AND SAYS SO.
//          ALL_ITEMS was `ALL_ITEMS.concat(mapped)` with no identity
//          check, so any repeated append duplicated every row already
//          in it. Refreshing appeared to fix it only because init()
//          resets ALL_ITEMS to []. Reported symptom: toggle to another
//          asset tab and back to Articles, every article appears twice.
//
//          Two paths could feed a repeat and neither was guarded:
//            · wireLazyScroll fires loadAssets(S.mainTab) whenever
//              nearBottom is true, and on a page SHORTER than the
//              viewport that is true at scrollY 0. Ads, Events and
//              Real Estate are all short, and every tab switch changes
//              page height, which fires scroll events.
//            · pg.done only latched on an empty page or on
//              offset >= total. A feed returning rows without
//              advancing pages forever.
//
//          Rather than pick a suspect, the append is keyed by id: a
//          row already present cannot be added twice, whatever called
//          loadAssets and whatever the feed returned. A rejected
//          duplicate console.warns the tab, offset and count, so the
//          next occurrence arrives diagnosed. done() now also latches
//          when a page yields nothing new, and the scroll loader
//          requires the document to actually be scrollable.
//
// v1.0.79: ROW 2 REBUILT ON THE CANONICAL STRIP.
//          .cl-tabrow cloned ix-header's own row-2 rule into a wrapper
//          and then neutralised the real one with
//          border-bottom:none !important — the canonical strip was
//          disabled and reimplemented one level up so a control rail
//          could be flex-jammed beside it. That produced an 8px
//          misalignment (a hand-tuned 44px control against ~52px
//          tabs), two backgrounds meeting mid-row, a 10px radius
//          against the 8px token, and a :focus rule that deleted the
//          search border outright — no keyboard focus ring at all.
//
//          Now: IxTabs.l1() emits the strip and pins the controls in
//          .ix-tabs-l1-end, so both share one bed and one border and
//          nothing is aligned by hand. Filters is an ix-chip, gold
//          --changed with a count when filters are applied. Search is
//          IxHeader.searchBox(). Tab clicks moved to a delegated
//          data-cl-tab listener, bound once on document because the
//          mount is replaced on every render.
//
//          REQUIRES ix-header v1.0.2.js + v1.0.7.css and
//          ix-form-controls v1.0.4.css. Degrades to a plain canonical
//          strip with a console warning if ix-header is older.
//
//          CL_VERSION was also corrected here — it had read '1.0.74'
//          since that release while the filename advanced to .78.
//
// v1.0.78: PILLS OUT, CADENCE LINE IN. v1.0.77 solved the data and got
//          the presentation wrong — bordered chips carrying the FULL
//          PubPlan label ("WLN-120A \u2014 September 6, 2026") stacked two
//          deep and swamped the column. The Cadence Board already had
//          the right answer for the same information: short codes,
//          mono, joined by a middle dot. Matched here rather than
//          invented again.
//
//          Codes are shortened by cutting the label at its " \u2014 "
//          separator, so the column reads "WLN-119B \u00b7 WLN-999". Full
//          labels with dates stay on the hover title. Single and
//          multiple placements now render identically — one treatment
//          for the column, not two.
//
//          CLICK TO FILTER. A code is a live filter: click it and the
//          list narrows to that PubPlan, click it again to clear. An
//          active filter shows as a bar above the table with a Clear
//          action, so a filtered list can never be mistaken for an
//          empty one.
//
//          The Pub Plan filter itself was ALSO wrong once an asset
//          could hold several placements — it matched item.pubplanId,
//          the first one only, so filtering to WLN-999 hid assets
//          genuinely in WLN-999 whose first placement was elsewhere.
//          It now matches ANY placement.
// v1.0.77: THE LIBRARY WAS HIDING PLACEMENTS. An asset in two PubPlans
//          showed one. The Cadence Board showed both, from the SAME
//          feed — the difference was shape, not data.
//
//            board:   assetId -> [ {…}, {…} ]     an array
//            library: assetId -> {…}              one object
//
//          NLB_ASSIGN did a plain assignment per row, so every extra
//          NL-BLOCKS row for an asset overwrote the one before it. Two
//          placements in, one out, and WHICH one survived depended on
//          the order Webflow happened to return them. Nothing errored;
//          the surface just quietly disagreed with the board.
//
//          NLB_ASSIGN is now an ARRAY per asset and the row renders
//          every placement as a pill — two, then "+N" past that, so a
//          heavily reused asset cannot push the column wide. item
//          .pubplanId still holds the first placement so the assigned
//          / unassigned filter and the sort keep working unchanged.
//
//          PAGING. The NL-BLOCKS read was limit=100, offset=0, once.
//          Past a hundred blocks for a title, assets began reading as
//          unassigned — not at random, but by whatever fell outside
//          the first page. It now pages until Webflow returns a short
//          page, capped at 20 rounds so a bad feed cannot spin.
// v1.0.76: BLOCK NAMES. Every NL-BLOCKS row this surface created was
//          named "Block 9000 -" — untyped blocks send an empty
//          blockType and unplaced ones sit on the position sentinel,
//          so Scenario 124's name template produced one string for
//          everything. Nothing referenced it, so nothing broke; the
//          CMS list just stopped being able to answer questions.
//
//          Scenario 124 only receives ids and cannot build a name.
//          This surface knows the plan and the asset, so it sends
//          blockName: "WLN-119B \u00b7 Test PE 005". Edition first so
//          the list groups by issue, no position in it so a reorder
//          never leaves it stale.
//
//          Pairs with Scenario 124: name is now
//          {{ifempty(34.blockName; 34.slotKey)}}. The ifempty makes
//          deploy order irrelevant in both directions.
// v1.0.75: SAVE REPORTED SUCCESS AND WROTE NOTHING. Two defects, one
//          symptom. Rows flipped green, the CMS never changed.
//
//          (1) WRONG CONTRACT. saveBatch sent FLAT query params —
//              op=save&pubplanId=…&assetId=… — one fetch per armed row.
//              Scenario 124 v3.0 expects a BATCH:
//
//                GET {webhook}?op=<op>&batchId=<id>&batch={"ops":[…]}
//
//              and routes on op, which is now one of
//              reorder | update | create | delete. "save" NO LONGER
//              EXISTS. With no matching route and no batch to parse,
//              124's feeders iterated zero times, wrote nothing, and
//              still answered 200.
//
//          (2) TOAST-TRUTH VIOLATION. finish(r.ok) treated a 200 as
//              proof of a write. It is not — ok:true is necessary,
//              never sufficient. Worse, the no-cors retry called
//              finish(true) UNCONDITIONALLY. An opaque response can
//              never be read, so that path could not have been
//              telling the truth even in principle.
//
//          FIX: the batch-write module from ta-cadence-board v0.6.8+,
//          ported verbatim — writeBatch / diffResults / runChunks.
//          One call, N honest results. Every value sent is compared
//          field-by-field against what 124 echoed back FROM WEBFLOW'S
//          OWN RESPONSE. A row goes green only on a match.
//
//          Three consequences the operator will notice:
//            · Mixed results toast as FAILURE naming the rows, not as
//              partial success. You pressed one button.
//            · Failed rows STAY ARMED so you can retry without
//              re-finding them. The page does not reload.
//            · no-cors is gone as a success path. If the response
//              cannot be read the toast says so and nothing flips.
//
//          Scenario 124 is UNCHANGED. This is a client-side fix only.
// v1.0.74: READABLE STATE. This file exposed a dozen setters on window
//          (_clSetMain, _clSetSub, ...) and no way to READ what is
//          currently selected. ta-asf v1.5.50 needs the active asset-type
//          tab so Cancel/X can return you to the list you launched from,
//          and with nothing to query it was scraping the key out of the
//          active pill's inline onclick attribute — which works only for
//          as long as this file keeps using inline onclick.
//
//          window.InbxContentLibrary is now a small read-only surface
//          over live state: mainTab, subTab, query, viewingId. Getters,
//          not a snapshot, so callers always see the current value
//          rather than whatever was true at script-eval time. Nothing
//          here can mutate S — the setters remain the only way in.
// v1.0.73: UX-001 — LAPTOP TRUNCATION FIX. The .cl-thead / .cl-card-main
//          grid was 44/468/351/211/211/170 = 1455px of HARD pixels. Plus
//          72px .w-tab-pane padding + page gutter, the surface needed a
//          ~1575px viewport to render whole. .w-tab-pane carries
//          overflow:hidden !important, so on any laptop the last column
//          (Actions, 170px) rendered OUTSIDE the visible box with no
//          scrollbar: Assign / Edit / View / trash simply gone. Measured
//          loss — 1280px:295px · 1366px:209px · 1440px:135px · 1512px:63px.
//          Fix: compressible minmax() columns, floors summing to 852px,
//          Actions PINNED at 168px so it never absorbs the shortfall.
//          New .cl-tablewrap rail (overflow-x:auto) + min-width:852px on
//          .cl-thead/.cl-card as a floor, mirroring the PubPlan Overview
//          pattern. Row buttons 64->58px min-width to fit 168px cleanly.
//          UX-003 — armed rows now carry a BLUE left border (#5b7fff), not
//          gold. Gold was already doing hover + is-selected + editing on
//          this same row; a fourth gold meaning was unreadable. NOTE the
//          global --ix-changed-border token is still gold in
//          title-admin-page-design; the picker border flips blue when that
//          file is bumped. No logic change in this version.
// v1.0.68: NAMES FROM THE ARTICLE'S OWN DOM ATTRS — no Designer work needed.
//          Jeff: the hidden .articles-wrapper items already carry
//          data-newsletter-name and data-article-pubplan-name (plus the
//          customer attrs the legacy reader used). New ART_DOM index
//          (readArticleDomIndex, built at init, id -> names) is now the FIRST
//          source for newsletter names and the fallback for pubplan/customer
//          names. Names still apply ONLY when the live webhook ref ID is set,
//          so stale attrs on unassigned articles never display. The v1.0.67
//          .newsletters-wrapper / .pubplans-wrapper optional lists remain as
//          additional sources if ever added, but are no longer required.
// v1.0.67: SIX-ITEM PASS (Jeff's screenshot list):
//          (1) NEWSLETTER NAMES — real source added: hidden NEWSLETTERS CMS
//              list (.newsletters-wrapper[data-item], data-id/-name/-date,
//              customers-wrapper pattern) read at init, FIRST pool in
//              newsletterPools(). REQUIRES the one-time Designer add (hidden
//              collection list on the T-A page, filtered to this T-A); the
//              TA_CONFIG stub is FAKE data (HC-16) whose ids never match, so
//              until the Designer list exists cells keep showing short ids.
//          (2) PUBPLAN NAMES — readPubplans grew a secondary source:
//              .pubplans-wrapper[data-item] (same pattern) for tabs where
//              .pubplan-slot-wrapper elements aren't rendered. Slot data wins.
//          (3) ASSIGNMENT FILTER DEFAULT = All (was 'unassigned' since 1.0.58).
//          (4) FILTER TOGGLE active state: white bg + gold border + gold text
//              (was full gold fill w/ white text — read as a glitch).
//          (5) Removed the .cl-searchrail underline (border-bottom) under the
//              filter icon + search box.
//          (6) +30px below the subtab row (.cl-tabrow margin-bottom 6→36px).
// v1.0.66: CUSTOMER + NEWSLETTER NAME RESOLUTION (webhook path). The
//          List-Assets webhook returns ref IDs; mapWebhookArticle set
//          customerName/newsletterName = null ("resolved later") but no
//          resolve step ever existed — both columns showed '-' even on
//          referenced articles. FIX (client-side, no new webhooks — the
//          ASF v1.5.8 / Workbench v0.8.3 pattern):
//            resolveCustomerNames()  — id → name via the hidden
//              .customers-wrapper CMS list (readCustomers, already here).
//            resolveNewsletterNames() — id → label (+date) via
//              TA_CONFIG.newsletterStub / the ASF newsletter list.
//          Both run after applyNlbAssignments (which can supply
//          newsletterId), idempotent + guarded. CELL FALLBACK: a ref
//          that IS set but can't be named shows a short mono id (full id
//          on hover, .cl-ref-id) instead of '-' / 'In newsletter' — a
//          connected ref never reads as empty. PUBPLAN column untouched:
//          it was already fully wired (v1.0.61-63, native
//          publication-plan ref); dashes there mean genuinely unassigned.
// v1.0.65: KILL THE LEGACY VIEW MODAL. View now opens ONLY the Asset Workbench.
//          The old inline fallback modal (stale fields: Assignment "available",
//          Section, Revenue type, Elements) is dead — openView no longer falls
//          back to it, and the modal render path is neutralized (renders nothing).
//          SAFE-DELETE on the crowded Title-Admin page: the render is gutted and
//          openView's fallback removed, but the .cl-modal* CSS rules,
//          S.viewingId, and a no-op closeView/_clCloseView are LEFT IN PLACE so
//          no other code on the T-A page that might reference them can throw.
//          Dead CSS is zero-risk; amputating shared names on a shared page is not.
//          REQUIRES: ta-asset-workbench (window.InbxAssetWorkbench) loaded on the
//          page. If absent, View now toasts instead of showing the bad modal.
// v1.0.64: ROW THUMBNAILS. Each row's Title cell now shows a small image
//          thumbnail (item.mainImage, the Uploadcare URL already mapped) before
//          the status dot. Uploadcare URLs get a CDN resize op (-/scale_crop/)
//          for a crisp 36px square; non-UC urls render as-is. Rows with no image
//          show a neutral placeholder tile so the column stays aligned. Thumb is
//          lazy-loaded and decorative (no layout shift; fixed 36px track).
// v1.0.63: PUBPLAN COLUMN reads the ARTICLE'S OWN native publication-plan ref.
//          mapWebhookArticle now reads fd['publication-plan'] (the reference,
//          which the Webflow API returns as the PubPlan ITEM ID) into pubplanId,
//          and resolves pubplanName from the loaded PUBPLANS list (id → label).
//          No NL-BLOCKS needed for display. The webhook must return the
//          publication-plan field — confirmed present now that the ref exists on
//          ARTICLES. (The on-page data-article-pubplan-name attribute is also
//          available for any future DOM-read path, but the active source is the
//          webhook fieldData, so we read the ref there.)
//          A Webflow reference can serialize as a bare id string OR an object
//          with .id — handle both. resolvePubplanName() is applied after PUBPLANS
//          loads so late-arriving article pages still get their label.
// v1.0.62: NO MORE SILENT SAVE. saveBatch() previously console.error'd and
//          returned when TA_CONFIG.makeBlockWriter was missing — the cause of
//          "clicked Save, nothing happened." Now a missing required webhook
//          TOASTS loudly ("Save failed — block-writer webhook not configured")
//          and clears the saving state, so the operator sees why. Same loud
//          handling if the page has no TA_CONFIG at all.
//          REQUIRED PAGE CONFIG (set in window.TA_CONFIG on the T-A page):
//            makeBlockWriter = Scenario 124 webhook  (NL-BLOCKS planning row)
//            makeAssetWriter = Scenario 104 webhook  (article publication-plan ref)
//          No logic change to the two-post assign flow from v1.0.61.
// v1.0.61: ASSIGN NOW ALSO STAMPS THE ARTICLE'S OWN PubPlan REF (via 104 edit).
//          The whole point of the native publication-plan ref: assigning from the
//          library writes it onto the ARTICLE item, so the PubPlan column reflects
//          reality immediately and the field outlives the Scenario-105 picker.
//          On assign, each row now posts TWICE:
//            (a) Scenario 124 (makeBlockWriter) — NL-BLOCKS planning row, unchanged.
//            (b) Scenario 104 op=edit (makeAssetWriter) — PATCH the ARTICLE,
//                setting publication-plan ref = pubplanId and associated-title ref
//                = taItemId. Payload keys 104 reads:
//                    op=edit, itemId, pubplanId, pubplanName, taItemId, source.
//          104 URL read from TA_CONFIG.makeAssetWriter (fallback to the create
//          webhook key if present). Both posts use the GET→no-cors retry pattern.
//          The 124 post stays the gate for success/toast; the 104 post is fired
//          and logged but does not block the toast (NL-BLOCKS is the placement of
//          record; the article ref is the display/home-issue stamp).
// v1.0.60: COLUMN WIDTHS + HEADER + CHECKBOX polish (per spec).
//          (1) FIXED PIXEL WIDTHS (back to the v1.0.57 model, Status dropped).
//              Status's 180px redistributed proportionally across the four data
//              columns by their original share:
//                  Select   44px  (fixed)
//                  Title   468px  (was 400 + 180·400/1060)  fixed, ellipsis
//                  Customer 351px (was 300 + 180·300/1060)  fixed, ellipsis
//                  PubPlan  211px (was 180 + 180·180/1060)  fixed, '-' or name
//                  Newsletter 211px (same)                  fixed, '-' or name
//                  Actions  170px (fixed, pinned right)
//          (2) BEIGE HEADER BAND. Replaced the teal band with a light beige/cream
//              fill (#F4F1EA) + dark-teal labels + a gold #C4A35A bottom rule.
//              Sort chevrons gold on active. Reads as a header, lighter touch.
//          (3) CHECKBOXES lighter + smaller — 13px (was 15px), softer border via
//              accent + a muted outline.
//          No write-path or logic changes from v1.0.59.
// v1.0.59: TABLE CHROME PASS (visual + interaction). Builds on v1.0.58's
//          PubPlan on-ramp. Six changes, no write-path logic touched:
//          (1) HEADER BAND. Column labels now sit in a solid teal #1A3A3A band
//              with cream/gold labels — reads as a real table header, not
//              floating caps over open space. (Consolidated the two competing
//              .cl-thead rules; the old dark-override had invisible dark-on-teal
//              labels — fixed.)
//          (2) SORTABLE HEADERS. Title / Customer / PubPlan / Newsletter are
//              click-to-sort buttons with a gold chevron showing active dir.
//              Default stays date-desc until a header is clicked. New S.sortDir.
//          (3) ACTIONS PINNED RIGHT. Grid track for actions is a fixed 150px far
//              -right column; middle columns flex via minmax(0,fr) + ellipsis, so
//              Assign/View/trash never drift or clip regardless of width.
//          (4) LEFT SELECT COLUMN. 44px checkbox column before Title; master
//              checkbox in the header band. Selection drives mass-delete.
//          (5) SELECT-ALL = CURRENTLY-FILTERED ONLY. The master checkbox selects
//              only the rows currently visible (the unassigned to-do set by
//              default) — never the hidden graveyard. Safe delete precursor.
//          (6) SELECTION ACTION BAR. When ≥1 row selected, a red-accented bar
//              (reuses the bottom-tray pattern) shows "N selected · Delete" +
//              Clear. DELETE WRITE IS A STUB (_clDeleteSelected logs + toasts);
//              the destructive Make wiring is a separate focused build. Trash
//              icon per-row also still stub (_clDeleteAsset).
//          Edit-state triad unchanged. Toolbar/search row pulled flush to the
//          header rule. Multi-tenant + no-hardcode posture unchanged.
// v1.0.58: PUBPLAN ON-RAMP (MNA-correct). The Asset Library becomes the
//          on-ramp for assigning loose articles to a PubPlan; PubPlan stays
//          the workbench. Four changes, grounded in MNA + PubPlan Integration
//          Scoping v0.3 + IPP-Scoping v0.1:
//          (1) STATUS COLUMN REMOVED. The In-use/Planned/Available pill was
//              derived guesswork with no backing CMS field — fiction. Gone.
//              Table is now 5-col: Title / Customer / PubPlan / Newsletter /
//              Actions.
//          (2) DEFAULT FILTER = articles with NO PubPlan assignment. The tab
//              opens on the 8-10 articles that actually need placing; the
//              published/ignored graveyard hides itself (assignStatus default
//              'unassigned'; Articles tab default). Operator can still switch
//              filters to see everything.
//          (3) BLOCK-TYPE PICKER REMOVED from the assign drawer. Per Integration
//              Scoping K2/K7, the PubPlan stage is LOOSE-typed: an Article is
//              just "Article" until Promote resolves it to FA vs TS on the IPP
//              Publish tab. The old FA/TS/BL drawer dropdown was premature
//              strict-typing. Drawer is now just "Assign to PubPlan ▾".
//          (4) MNA-CORRECT WRITE to scenario 124. CREATE-branch NL-BLOCKS row:
//              asset-article set, publication-plan set, title-admin set,
//              stage=planning, block-type OMITTED (loose/untyped), and
//              position = UNPLACED_BASE + i (high sentinel). The sentinel
//              groups library-origin rows at the far end so they read as
//              "unplaced / to-do" — the IPP Layout view's Unassigned column
//              (IPP-Scoping D2) is where they surface for formal placement.
//              NOTE (interim, Path A): the LIVE sequencer (pubplan-sequencer
//              v1.0.1) has NO Unassigned column yet — it sorts every block by
//              position, so today these render as the LAST blocks in the
//              sequence, not in a separate tray. They are correctly IN the
//              PubPlan and draggable. The Unassigned-column build (filter
//              position>=UNPLACED_BASE into its own zone) is tracked follow-on
//              IPP work — NOT touched here. UNPLACED_BASE logged as HC-CL-UNPLACED.
//          Edit-state triad preserved: persistent selection, gold dirty border
//          on the PubPlan dropdown, cancel text link. Multi-tenant: titleAdminId
//          + PubPlans read per-title; no tenant assumptions baked in.
// v1.0.57: ACTUALLY fix light labels. v1.0.56's .cl-th dark color was being
//          OVERRIDDEN by a later '.cl-th{color:#f4efe0}' (near-white) rule that
//          won the cascade — so headers stayed invisible on the light bg. Both
//          .cl-th rules now resolve to var(--ix-text-dark,#1e2a3a). TD-241 logs
//          the proper ix fix (root the --ix-* tokens + add .ix-label class).
// v1.0.56: Table column labels readable — .cl-th now uses the ix color token
//          var(--ix-text-dark,#1e2a3a) + weight 600 (was muted #8a8a7a, too
//          light); dark-thead override brightened #d8d2be -> #f4efe0. NOTE: ix
//          has no .ix-label class and its tokens aren't rooted (only var()
//          fallbacks) — proper fix is a separate ix-form-controls bump (root the
//          --ix-* tokens + add .ix-label). Tracked under TD-241.
// v1.0.55: 6-COLUMN TABLE per spec — Title 400 / Customer 300 / Status 180 /
//          PubPlan 180 / Newsletter 180 / Actions 170, all fixed; Title+Customer
//          ellipsis on overflow. Status pill: In use (assigned to newsletter) /
//          Planned (on a PubPlan) / Available. PubPlan + Newsletter cols show '-'
//          or the name. Actions now include a trash-can icon at right wired to a
//          STUB delete handler (_clDeleteAsset) for the future delete-asset
//          process — no destructive action yet. Dropdowns persist + gold border +
//          cancel link unchanged.
// v1.0.54: TABLE REARCHITECT — TWO assignment columns (additive, nothing broken):
//          PubPlan (planning-stage, publication-plan ref) + Newsletter (edition,
//          post-promote). 5-col grid widened for PubPlan/Newsletter/Actions so
//          full words fit; Title narrowed with ellipsis overflow. Assign button
//          no longer clips. An asset assigned to a PubPlan now shows in the
//          PubPlan column even with no newsletter yet (fixes 'Meet Riley shows
//          available'). Newsletter column shows edition once promoted.
// v1.0.53: Read NL-BLOCKS from the scenario's now-valid JSON. The lookup
//          scenario (v2) returns Webflow's raw body {{8.body}}; rows resolve at
//          items.items[] / items[] / nlblocks[]. Pairs with the Make-side fix
//          (Response Body type=JSON, Body={{8.body}}) that ended the }{ 
//          malformed-JSON parse error. Durable status now populates.
// v1.0.52: Fix row-button label clipping — Assign/Edit/View were rendering as
//          "gn" (shared ix-btn--sm too narrow in the flex cell). Scoped min-width
//          64px + nowrap + padding to .cl-cell .ix-btn--sm. No logic change.
// v1.0.51: DECOUPLED Piece 2 + RESILIENT FETCH. (1) NL-BLOCKS assignment data
//          now comes from a SEPARATE single-purpose webhook
//          (TA_CONFIG.makeListNlBlocks) — List Assets is left UNTOUCHED so its
//          other (unknown) consumers are unaffected. (2) All list fetches retry
//          ONCE on Make's plain-text "Accepted"/non-JSON (overlapping/immediate
//          webhook responses) per data-ref §12 standing rule, instead of failing
//          to an empty list. NLB map loads once, decorates assets, re-renders;
//          if makeListNlBlocks is absent, status simply isn't durable (no error).
// v1.0.50: Hardened Piece 2 — NL-BLOCKS status enrichment fully wrapped in
//          try/catch + PUBPLANS guarded, so status decoration can NEVER abort
//          the asset load (the v1.0.49 empty-list regression). Functionally the
//          assign UI + durable status are unchanged from v1.0.49; this is the
//          safe-load bump. New filename per no-reuse rule.
// v1.0.49: PIECE 2 — durable PubPlan assignment status from NL-BLOCKS. Reads the
//          nlblocks[] array now returned by List Assets (paged) v2 and marks each
//          asset assigned iff an NL-BLOCKS row (this title) references it. Survives
//          refresh (no longer reverts to available). Title match client-side per
//          multi-tenant rule. Same data also serves Bundles. Requires List Assets
//          (paged) v2 imported (returns nlblocks per branch).
// v1.0.48: Init log version string corrected to match filename (was stuck at
//          v1.0.44). No behavior change vs v1.0.47 — complete-replacement bump
//          per no-reuse-filename rule (v1.0.47 never deployed; config comma bug).
// v1.0.47: PUBPLAN-LEVEL ASSIGN + BATCH SAVE. Scope = Article/Event/RE only
//          (Ads handled in PubPlan grid). Drawer redesigned: PubPlan (Issue) +
//          Block-Type (Article FA/TS/BL; Event EV / RE RE locked). SLOT field
//          DELETED (planning-stage has no slot). Selections PERSIST across rows
//          (S.armed batch map) with ix-form-controls dirty border
//          (.ix-picker-input--changed) + ix-revert cancel link. New fixed
//          bottom-pinned batch tray (high-z, to <body>) — Cancel all / Save with
//          async feedback. POST → TA_CONFIG.makeBlockWriter (Scenario 124 v1.3):
//          op=save, pubplanId→publication-plan, newsletter empty, stage=planning,
//          assetType+assetId, blockType+blockTypeHash, titleAdminId. Optimistic
//          status flip on save; reload for durable NL-BLOCKS read (Piece 2).
//          #1 filter toggle icon + #2 filter bar hidden by default. #3 Assignment
//          header → "PubPlan" (dropped Newsletter/Section/Slot sub-label).
//          #4 stray box recolored electric-blue/white via ix-btn--sm.is-armed.
//          #5 Assign generalized to Article/Event/RE on ix-btn. PubPlans = IP only.
//          Legacy single-row slot saveEdit RETIRED (dormant as _legacy_saveEdit).
// v1.0.46: Renamed "Content Library" → "Asset Library". All filters converted
//          to dropdowns (Section/Product/Customer/Newsletter/PubPlan/Status/
//          Assignment/Sort), each with a down-arrow. Empty dropdowns show
//          "(none)". Search: border removed, font set to page font (DM Sans).
// v1.0.45: ALL FOUR TYPES now load via the webhook (paged, newest-first,
//          multi-tenant) — ads/events/RE join articles. Per-type field maps
//          translate each collection's fieldData → the internal item shape.
//          Each tab pages independently. DOM readers retired for the list
//          (kept only as dead code refs; safe). Field slugs for ad/event/RE
//          are best-effort from the article pattern + known fields; confirm
//          via curl per type and tighten TYPE_MAPS if any field is blank.
// v1.0.44: ARTICLES now load via WEBHOOK (paged, newest-first) instead of
//          the DOM Collection List (which capped at 100). Uses makeListAssets
//          (Make "List Assets" scenario → Webflow API, sortBy=createdOn DESC).
//          Lazy-loads 100/page on scroll until total reached. Multi-tenant:
//          filters each page to associated-title === TA_CONFIG.taItemId. Maps
//          webhook fieldData → the same internal item shape readArticles
//          produced, so render/filter/sort are unchanged. Ads/Events/RE still
//          read DOM for now (next: same webhook pattern, assetType=ad/event/re).
// v1.0.43: Tab/search polish — (1) Option A "gap break": rail under tabs
//          and a SEPARATE rail under search, with a gap between (two zones).
//          (2) Tab counts removed. (3) Tabs fixed-width 118px, centered.
//          (4) Search: no border, DM Sans normal weight (matches tabs),
//          flush in its own rail. ix-btn--tab/--pill primitives unchanged.
// v1.0.42: Filter controls rebuilt on the SHARED ix-btn--pill primitive
//          (ix-buttons-v1.0.4) instead of bespoke .cl-seg. This fixes the
//          invisible-"All" active state (my custom .on rule was losing to
//          page/button styles) by using the same active mechanism every
//          other surface uses: class="ix-btn ix-btn--pill" + data-active.
//          Section / Status / Assignment all migrated. Active = system blue
//          (Option A — no custom color). Bespoke .cl-seg CSS retired.
// v1.0.41: Harmonize main tabs with the STUDIO subtab design. The four
//          main tabs (Articles/Ads/Events/RE) now render as the Studio
//          ix-btn--tab style (underline-active, electric-blue active, on a
//          1px rail) inside a .std-subtabs-style strip, with the search box
//          kept on the RIGHT of that row. Also: active filter tile in each
//          subsection (Section/Status/Assignment) now uses #142e2e.
// v1.0.40: Date sort FIX. DOM dates are human strings ("May 31, 2026"), and
//          the sort used localeCompare → alphabetical-by-month-name, not
//          chronological (why "newest first" looked frozen). Now parses to a
//          real timestamp (Date.parse) and sorts numerically. Also reads
//          articleUpdated as a fallback when articleCreated is blank.
// v1.0.39: (1) Active-state text contrast bumped (tab count + active "All"
//          segment were too dim). (2) Defaults: Assignment=All (was
//          Available, which hid assigned items), Sort=Newest first (was
//          Title A-Z). NOTE: date sort needs data-created bound on the
//          articles-wrapper DOM list — if absent, newest-first can't work
//          (see console check).
// v1.0.38: Removed the magnifier icon entirely (overlap kept recurring);
//          search input now uses normal left padding, no icon slot.
// v1.0.37: Wider search box (flex 380 -> 520, grows to fill the row).
// v1.0.36: Search icon overlap — bulletproof fix. Bumped input left-padding
//          to 44px and pinned the icon in a fixed 16px slot at left:16px so
//          the placeholder can never sit under it, regardless of font.
// v1.0.35: Redesign polish — search box larger + icon overlap fixed; stray
//          beige underline under tabrow removed; main tabs reimagined as
//          bold pill/segment buttons; "All" segment legibility fixed.
// v1.0.34: REDESIGN. Search moved inline beside the tab bar (no longer eats
//          a row). Filter strip rebuilt as labeled segmented controls — every
//          control now shows its text (fixes invisible-label "All" buttons).
//          Row contrast added: zebra striping + stronger hover. Tighter,
//          scannable layout.
// v1.0.33: + Events & Real Estate main tabs (readEvents / readRE), all 4
//          asset types now shown. Events read .events-wrapper (live: 14);
//          RE reads .real-estate-wrapper (NOT yet bound in Webflow — tab
//          shows empty until that hidden Collection List is added, then
//          populates automatically, no code change). + Per-tab SEARCH box
//          (filters visible list by name + customer name, live).
// Mounts into #content-library-mount on ContentLibrary tab
// Config from window.TA_CONFIG
//
// v1.0.32: openView() now launches the Asset Workbench
//          (window.InbxAssetWorkbench.open) for the clicked item,
//          mapping collection → assetType. Falls back to the legacy
//          inline detail modal if the Workbench script is absent.
//          No other behavior change.
//
// v1.0.31: PUBLISH-STATUS MIGRATION
//          Webflow field migration: `article-status` → `publish-status`.
//          Both fields carry the same Draft/Live schema but the new
//          field has different option hashes.
//          - DOM read: d.articleStatus → d.publishStatus. Articles-
//            wrapper must now bind data-publish-status on the T-A page.
//          - ARTICLE_STATUS_MAP hash values updated to new publish-
//            status hashes (Draft = daaf373..., Live = 5561293...).
//          - HC-CL-004 comment updated with new hashes and renamed
//            source field.
//          Deploy prereq: Webflow Designer rebinding. Keep old
//          data-article-status binding alongside during migration
//          for zero downtime; remove after all articles reassigned.
//          Paired with ta-studio v1.1.6 in the same deploy.
// v1.0.30: REFRESH HASH RETURN
//          Refresh button sets window.location.hash='content-library'
//          before reload so user returns to Content Library tab.
//          Same hash applied to webhook reload (both resp.ok and
//          no-cors fallback) so assignment completes back on this tab.
//          On init, after render(): checks for #content-library hash,
//          clicks [data-w-tab="ContentLibrary"] after 300ms, clears hash.
// v1.0.26: ASSIGNMENT SOURCE OF TRUTH FIX
//          Removed ASSIGNMENT_MAP slot wrapper cross-reference.
//          Assignment display now reads from article's own
//          data-newsletter-name and data-newsletter-date attributes.
//          Article record is the single source of truth for
//          newsletter assignment, not PubPlan slot wrappers.
//          Added newsletterName and newsletterDate to article reader.
// v1.0.25: Version bump (Jeff)
// v1.0.24: Version bump (Jeff)
// v1.0.23: Modal appends to document.body (escapes stacking context).
//          Overlay harmonized with Uploads Processor: rgba(26,58,58,0.7),
//          border-radius:8px, box-shadow, round close button.
//          Tab style harmonized: DM Sans 12px 600, gold bottom border.
// v1.0.22: Modal body-append + overlay harmonization (superseded by v23).
// v1.0.21: Split buttons: "Assign" (gold, available articles only) +
//          "View" (opens detail modal). Modal shows title, status,
//          section, customer, assignment, revenue type, elements.
//          PubPlan dropdown: shows In Progress OR future date.
//          Button column widened to 110px for two buttons.
//          Subtab toolbar merged to one row: Section + Product +
//          Content + Assignment + Sort. "All" removed from Content
//          and Assignment filters. Labels matched to DM Mono 10px.
//          Product dropdown width reduced 40%.
//          Subtitle removed from header.
// v1.0.20: Assignment column 350px. Slot pill moved inline with
//          issue/date (WLN-109 | April 12 | FA-1). MNLS name on
//          second line. All assignment text uniform DM Mono 10px.
// v1.0.19: Default filters: Content=All, Assignment=Available.
//          Assignment header on one line.
//          Customer font: DM Mono 11px. MNLS name: DM Mono 10px.
//          Grid columns: 1fr 1fr 200px 60px (title/customer 50/50).
// v1.0.17-18: Column ratio adjustments, purge/deploy iterations.
// v1.0.16: New table-style layout — fixed columns for vertical scanning.
//          Lifecycle flows left to right: dot+title, customer, assignment, edit.
//          Status dot (green=live, yellow=draft) replaces status badge.
//          Assignment column stacks newsletter+date, MNLS name, slot pill.
//          Edit/View button in rightmost column.
//          Column headers with grid alignment.
// v1.0.15: Article status reads from data-article-status hash.
//          HC-CL-004 added for status hashes.
// v1.0.14: data-mnls-id reverted, productId reads from data-category-id.
//          mnlsName reads from data-mnls-name. hidden-category-group
//          sends mnlsName directly.
//         Cross-references articleId in slot wrappers to build
//         assignment map at init. Assigned badge shows issue name.
//         PubPlan dropdown filtered to Planning Status = "In Progress"
//         (reads data-planning-status from slot wrappers).
//         Falls back to showing all if attribute not yet bound.
// v1.0.8: Uppercase slot labels (fa-1→FA-1) in webhook payload.
//         Added hidden-product-id to payload.
// v1.0.7: Webhook payload uppercase + product ID (superseded by v1.0.8)
// v1.0.6: Webhook integration — fires TA_CONFIG.pubplanWebhooks[section]
//         with hidden-* URLSearchParams payload (GET, no-cors).
//         Reads slot occupancy from DOM (articleId on slot wrappers).
//         Slot dropdown shows open/taken/current status.
//         PubPlan dropdown shows issue name + date, sorted newest first.
//         Assign button replaces Save button.
// v1.0.5: Articles assignment checks data-newsletter-id (NEWSLETTER ref).
//         Renamed "Unassigned" → "Available" everywhere.
//         Default view: Live + Available.
// v1.0.4: Ad wrapper selector fix (.ad-source not .ads-wrapper).
// v1.0.3: Version bump (Jeff)
// v1.0.2: Fix selector + fix attribute names.
//         Wrapper class IS the data-item element (no descendant space).
//         Articles use articleId, articleTitle, articleCustomerName,
//         articleCategoryCode, etc. Separate readers per collection
//         instead of generic readCmsItem.
// v1.0.1: Renamed file (Jeff)
// v1.0.0: Initial build
//   - Main tabs: Articles / Ads
//   - Sub-tabs by MNLS section (FA, TS, BA, SA, TF)
//   - Product Library dropdown filter
//   - Dual status filters: Content (Draft/Live) + Assignment
//     (Assigned/Available)
//   - Sort: Title A-Z, Customer A-Z, Newest First
//   - PubPlan + Slot assignment per item with gold dirty borders
//   - Cancel link reverts to original state
//   - Reads from hidden DOM collection lists:
//       .articles-wrapper, .ad-source, .customers-wrapper,
//       .products-wrapper
//   - Reads pubplans from .pubplan-slot-wrapper elements
//   - Uses shared .ix-hdr classes from ta-page-head-v1.4.css
//
// HARDCODE DECISIONS:
//   HC-CL-003: Planning Status Option hashes from Webflow:
//     In Progress = cbad0e93deea996b0769d71d808d59c5
//     Locked      = e13edebeb1ba9d07a0f7f000786e0586
//   HC-CL-004: Publish Status Option hashes from Webflow:
//     (v1.0.31: migrated from `article-status` → `publish-status`)
//     Draft = daaf373fb13b9970b489d0131d36c396
//     Live  = 5561293d8d8a03909ee3d2e8849d7cc1
//   All other data read from DOM — no derivation.
//   Collection type read from data-content-type (Product Library CMS).
//   Section abbreviation read from data-abbr (Product Library CMS).
//   Section color read from computed backgroundColor (Dynamic Style Setting).
//   CONTENT_TYPE_MAP maps CMS option labels to collection keys —
//   if new Content Type options are added in CMS, add them to the map.
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // v1.0.90 · rail mode: one mount per type; the module root travels between them
  var RAIL_TYPES = { articles: { tab: 'Articles', title: 'Articles', hash: 'lib-articles' }, events: { tab: 'Events', title: 'Events', hash: 'lib-events' }, realestate: { tab: 'RealEstate', title: 'Real Estate', hash: 'lib-realestate' } };   // HC-P-CL90-1
  var RAIL = {}; var _railAlias = { article: 'articles', articles: 'articles', event: 'events', events: 'events', re: 'realestate', realestate: 'realestate', 'real-estate': 'realestate' };
  document.querySelectorAll('[data-asset-type]').forEach(function (n) { var k = _railAlias[String(n.getAttribute('data-asset-type') || '').toLowerCase()]; if (k && RAIL_TYPES[k] && !RAIL[k]) RAIL[k] = n; });
  var RAIL_MODE = Object.keys(RAIL).length > 0;
  var mount = document.getElementById('content-library-mount');
  if (RAIL_MODE) { mount = document.createElement('div'); mount.id = 'content-library-root'; mount.className = 'cl-root'; }
  if (!mount) return;
  function railActiveType() {   // the type whose pane is showing, else the first mount's
    var keys = Object.keys(RAIL), on = keys.filter(function (k) { var p = RAIL[k].closest('.w-tab-pane'); return p && p.classList.contains('w--tab-active'); })[0];
    return on || keys[0];
  }
  function railPlace(type) { var host = RAIL[type]; if (host && mount.parentNode !== host) { host.innerHTML = ''; host.appendChild(mount); } }

  // ── Config ──
  var CFG = {
    get titleSlug()  { return (window.TA_CONFIG && window.TA_CONFIG.titleSlug) || (document.querySelector('[data-ta-slug]') || {}).dataset && document.querySelector('[data-ta-slug]').dataset.taSlug || ''; },
    get taItemId()   { return (window.TA_CONFIG && window.TA_CONFIG.taItemId)  || (document.querySelector('#title-admin-id') || {}).dataset && document.querySelector('#title-admin-id').dataset.ta || ''; },
    get titleName()  { return (window.TA_CONFIG && window.TA_CONFIG.titleName) || (document.querySelector('[data-title-name]') || {}).dataset && document.querySelector('[data-title-name]').dataset.titleName || ''; },
  };

  // ── Style injection ──
  var style = document.createElement('style');
  style.textContent = [
    '.cl-mtabs{display:flex;gap:0;margin-bottom:0;align-items:flex-end}',
    /* v1.0.97 — on the rail the strip holds Live and Drafts at its left (ta-chrome pushes it right while it held no tabs) */
    'body.ta-clg-on #content-library-mount .ix-tabs-l1.ix-tabs-l1{justify-content:flex-start !important}',
    '.cl-mtab{font-family:"DM Sans",system-ui,sans-serif;font-size:14px;font-weight:700;padding:9px 18px;border:none;background:transparent;color:#7a8472;cursor:pointer;transition:all .15s;border-radius:8px;display:inline-flex;align-items:center;gap:6px;letter-spacing:.01em}',
    '.cl-mtab:hover{color:#1a3a3a;background:rgba(255,255,255,.6)}',
    '.cl-mtab.on{color:#1a3a3a;background:#fff;box-shadow:0 1px 4px rgba(26,58,58,.12)}',
    '.cl-mtab .tc{font-size:11px;background:#e3dfd2;color:#7a8472;padding:1px 7px;border-radius:9px;margin-left:2px;font-weight:600}',
    '.cl-mtab.on .tc{background:#1a3a3a;color:#fff}',
    '.cl-mtab.on .tc{background:#1a3a3a;color:#f5f1e6}',

    '.cl-toolbar{display:flex;align-items:center;gap:4px;margin-top:10px;margin-bottom:14px;flex-wrap:wrap}',
    '.cl-toolbar-label{font-family:"DM Mono",monospace;font-size:10px;color:#a0a090;letter-spacing:.04em;text-transform:uppercase;margin-right:2px}',
    '.cl-pill{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;padding:4px 12px;border-radius:4px;border:1.5px solid #e8e4d8;background:#fff;color:#5a6a5a;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:5px}',
    '.cl-pill:hover{border-color:#1a3a3a;color:#1a3a3a}',
    '.cl-pill.on{background:#1a3a3a;color:#fff;border-color:#1a3a3a}',
    '.cl-pill .pc{font-size:9px;opacity:.7}',
    '.cl-sep{width:1px;height:18px;background:#e8e4d8;margin:0 6px}',
    '.cl-sort{font-family:"DM Mono",monospace;font-size:10px;color:#5a6a5a;background:#fff;border:1.5px solid #e8e4d8;border-radius:4px;padding:4px 20px 4px 8px;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'5\'%3E%3Cpath d=\'M1 1l3 3 3-3\' fill=\'none\' stroke=\'%238a8a7a\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 6px center;outline:none;transition:all .15s}',
    '.cl-sort:hover{border-color:#1a3a3a;color:#1a3a3a}',
    '.cl-sort:focus{border-color:#1a3a3a}',

    // v1.0.60: FIXED pixel widths (Status dropped, its 180px redistributed).
    // 44 select · 468 Title · 351 Customer · 211 PubPlan · 211 Newsletter · 170 Actions.
        // v1.0.73 UX-001: was 44px 468px 351px 211px 211px 170px (=1455px hard).
    // Floors now sum to 852px; Actions pinned at 168px, never compresses.
    '.cl-tablewrap{overflow-x:auto;overflow-y:visible}',
    '.cl-thead{display:grid;grid-template-columns:44px minmax(240px,2.2fr) minmax(160px,1.5fr) minmax(120px,1fr) minmax(120px,1fr) 168px;min-width:852px;gap:0;background:#f4f1ea;border-bottom:2px solid #c4a35a;border-radius:7px 7px 0 0;padding:0;align-items:stretch;overflow:hidden}',
    // Beige header — dark teal labels. Sortable ones are buttons.
    '.cl-th{display:flex;align-items:center;font-family:"DM Mono",monospace;font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#1a3a3a;padding:11px 10px}',
    '.cl-th-sort{cursor:pointer;background:none;border:none;color:#1a3a3a;font:inherit;letter-spacing:inherit;text-transform:inherit;display:inline-flex;align-items:center;gap:5px;padding:0;transition:color .12s}',
    '.cl-th-sort:hover{color:#000}',
    '.cl-th-sort.is-active{color:#a8842f}',
    '.cl-th-chev{font-size:8px;line-height:1;opacity:.4;transition:opacity .12s}',
    '.cl-th-sort.is-active .cl-th-chev{opacity:1;color:#c4a35a}',
    '.cl-th-sel{display:flex;align-items:center;justify-content:center;padding:0}',
    '.cl-th-sub{font-size:8px;color:#8a8a7a;letter-spacing:.03em;text-transform:none;margin-left:4px}',
    // v1.0.60: checkbox lighter + smaller (13px, muted border)
    '.cl-check{width:13px;height:13px;cursor:pointer;accent-color:#c4a35a;margin:0;border:1px solid #cfcab8;border-radius:3px;opacity:.9}',
    '.cl-cell-sel{display:flex;align-items:center;justify-content:center;padding:0}',

    '.cl-list{display:flex;flex-direction:column;gap:3px;margin-top:0}',
    '.cl-card{background:#fff;border:1.5px solid #e8e4d8;border-top:none;transition:border-color .12s;overflow:hidden;min-width:852px}',
    '.cl-card:first-of-type{border-top:none}',
    '.cl-card:hover{border-color:#c4a35a}',
    '.cl-card.editing{border-color:#c4a35a;background:#fdfcf8;box-shadow:0 2px 10px rgba(26,58,58,.06)}',
    '.cl-card.is-selected{background:#fdf8ec;border-color:#c4a35a}',
    '.cl-card-main{display:grid;grid-template-columns:44px minmax(240px,2.2fr) minmax(160px,1.5fr) minmax(120px,1fr) minmax(120px,1fr) 168px;gap:0;align-items:center;padding:11px 0;cursor:pointer}',
    '.cl-cell{padding:0 10px;min-width:0;overflow:hidden}',
    '.cl-title-cell{display:flex;align-items:center;gap:8px;padding:0 10px;min-width:0}',
    '.cl-thumb{flex-shrink:0;width:36px;height:36px;border-radius:5px;overflow:hidden;background:#f0ede3;border:1px solid #e3dECF;display:inline-flex;align-items:center;justify-content:center}',
    '.cl-thumb img{width:100%;height:100%;object-fit:cover;display:block}',
    '.cl-thumb--empty{background:#f0ede3}',
    '.cl-thumb--empty::after{content:"";width:14px;height:11px;border:1.5px solid #c8c2ad;border-radius:2px}',
    '.cl-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}',
    '.cl-dot-live{background:#27ae60}',
    '.cl-dot-draft{background:#e8a030}',
    '.cl-title{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
    '.cl-title--open{cursor:pointer}',   // v1.0.91
    '.cl-title--open:hover,.cl-title--open:focus-visible{text-decoration:underline;text-underline-offset:2px;outline:none}',
    '.cl-cust{font-family:"DM Mono",monospace;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cl-cust-name{color:#1a3a3a}',
    '.cl-cust-none{color:#c4c0b0}',
    '.cl-ref-id{color:#9a9a8a;font-size:10px;letter-spacing:-0.01em;cursor:help}',
    '.cl-assign{font-size:11px;line-height:1.5}',
    '.cl-assign-issue{font-family:"DM Mono",monospace;font-size:10px;color:#1a3a3a;font-weight:500}',
    '.cl-assign-mnls{font-family:"DM Mono",monospace;font-size:10px;color:#5a6a5a}',
    '.cl-assign-slot{font-family:"DM Mono",monospace;font-size:10px;color:#1a3a3a;font-weight:500}',
    '.cl-assign-avail{font-family:"DM Mono",monospace;font-size:10px;color:#c4a35a}',
    '.cl-btn{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.04em;padding:4px 8px;border-radius:3px;border:1px solid #e8e4d8;background:transparent;color:#1a3a3a;cursor:pointer;white-space:nowrap;transition:all .12s}',
    '.cl-btn:hover{border-color:#1a3a3a;background:#1a3a3a;color:#f0edd8}',

    '.cl-expand{padding:0 10px 10px;border-top:1px dashed #e8e4d8}',
    '.cl-expand-hdr{display:flex;align-items:center;justify-content:space-between;padding:7px 0 5px}',
    '.cl-expand-title{font-size:11px;font-weight:700;color:#1a3a3a}',
    '.cl-cancel{font-size:10px;font-family:"DM Mono",monospace;color:#c0392b;cursor:pointer;background:none;border:none;padding:0}',
    '.cl-cancel:hover{opacity:.7}',
    '.cl-form-row{display:flex;gap:10px;margin-bottom:7px;flex-wrap:wrap}',
    '.cl-ff{flex:1;min-width:130px}',
    '.cl-fl{display:block;font-size:9px;font-family:"DM Mono",monospace;letter-spacing:.06em;text-transform:uppercase;color:#8a8a7a;margin-bottom:3px}',
    '.cl-sel{width:100%;font-family:"DM Sans",sans-serif;font-size:11px;color:#1a3a3a;background:#faf9f5;border:1.5px solid #ddd9c8;border-radius:3px;padding:5px 22px 5px 7px;outline:none;transition:border-color .12s,box-shadow .12s;appearance:none;-webkit-appearance:none;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'5\'%3E%3Cpath d=\'M1 1l3 3 3-3\' fill=\'none\' stroke=\'%238a8a7a\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 6px center}',
    '.cl-sel:focus{border-color:#1a3a3a;box-shadow:0 0 0 2px rgba(26,58,58,.08)}',
    '.cl-sel.changed{border-color:#c4a35a;box-shadow:0 0 0 2px rgba(196,163,90,.15)}',
    '.cl-sel:disabled{opacity:.5;cursor:not-allowed}',

    '.cl-submit-row{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:6px;padding-top:6px;border-top:1px solid #f0ede4}',
    '.cl-save-btn{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.06em;text-transform:uppercase;padding:5px 14px;border-radius:3px;border:none;background:#c4a35a;color:#fff;cursor:pointer;transition:all .12s}',
    '.cl-save-btn:hover{background:#b8860b}',
    '.cl-save-btn:disabled{opacity:.4;cursor:not-allowed}',
    '.cl-save-info{font-size:9px;font-family:"DM Mono",monospace;color:#a0a090}',
    '.cl-empty{text-align:center;padding:28px 16px;color:#8a8a7a;font-family:"DM Mono",monospace;font-size:11px}',
    '.cl-btn-assign{background:#c4a35a;color:#fff;border-color:#c4a35a}',
    '.cl-btn-assign:hover{background:#b8860b;border-color:#b8860b;color:#fff}',
    '.cl-modal-overlay{position:fixed;inset:0;background:rgba(26,58,58,0.7);z-index:10000;display:flex;align-items:flex-start;justify-content:center;padding:40px 20px;overflow-y:auto}',
    '.cl-modal{background:#fff;border-radius:8px;width:520px;max-width:95vw;max-height:80vh;overflow-y:auto;font-family:"DM Sans",sans-serif;color:#1a3a3a;box-shadow:0 20px 60px rgba(0,0,0,0.3)}',
    '.cl-modal-bar{height:4px;background:linear-gradient(90deg,#1a3a3a,#c4a35a);border-radius:8px 8px 0 0}',
    '.cl-modal-body{padding:16px 18px}',
    '.cl-modal-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px}',
    '.cl-modal-title{font-size:15px;font-weight:700}',
    '.cl-modal-meta{font-family:"DM Mono",monospace;font-size:10px;color:#8a8a7a;display:flex;gap:8px;align-items:center;margin-top:2px}',
    '.cl-modal-close{width:28px;height:28px;border-radius:50%;border:1.5px solid #e8e4d8;background:#fff;cursor:pointer;font-size:14px;color:#8a8a7a;transition:all .15s;flex-shrink:0;display:flex;align-items:center;justify-content:center}',
    '.cl-modal-close:hover{border-color:#c0392b;color:#c0392b}',
    '.cl-modal-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:12px;padding:10px 0;border-top:1px solid #e8e4d8;border-bottom:1px solid #e8e4d8;margin-bottom:12px}',
    '.cl-modal-label{font-family:"DM Mono",monospace;font-size:9px;color:#8a8a7a;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}',
    '.cl-modal-val{font-weight:500}',
    '.cl-modal-section{font-family:"DM Mono",monospace;font-size:9px;color:#8a8a7a;letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px}',
    '.cl-modal-elem{display:flex;align-items:center;gap:8px;padding:7px 10px;background:#faf9f5;border:1px solid #e8e4d8;border-radius:4px;margin-bottom:4px}',
    '.cl-modal-elem-icon{width:36px;height:36px;background:#e8e4d8;border-radius:3px;display:flex;align-items:center;justify-content:center;font-family:"DM Mono",monospace;font-size:11px;flex-shrink:0;color:#5a6a5a}',
    '.cl-modal-elem-name{font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
    '.cl-modal-elem-type{font-family:"DM Mono",monospace;font-size:9px;color:#8a8a7a}',
    '.cl-modal-footer{display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid #e8e4d8}',

    /* ── v1.0.34 redesign ── */
    /* Tab row + inline search on one line */
    /* v1.0.70: the cream rail bands the WHOLE row (tabs + filters +
       search), not just the shrink-to-fit tab strip. .cl-mtabs keeps
       flex:0 0 auto so search still sits right of the tabs; its own
       background goes transparent so the row's band shows through. */
    /* v1.0.43: fixed-width centered tabs (fits "Real Estate") */
    '.cl-mtab.ix-btn--tab{width:118px;text-align:center;margin-right:0 !important;padding-left:0 !important;padding-right:0 !important;justify-content:center}',
    /* count chip inside ix-btn--tab — subtle, inherits tab color */
    '.cl-mtab .tc{font-size:11px;margin-left:6px;opacity:.55;font-weight:600}',
    '.cl-mtab[data-active="true"] .tc{opacity:.9}',

    /* Filter strip — labeled groups, always-visible text, includes an All segment */
    '.cl-fstrip{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 20px 16px;padding:10px 12px;background:#faf9f5;border:1px solid #efece1;border-radius:9px}',
    /* v1.0.79 — count badge on the Filters chip. Tokens only. */
    '.cl-fcount{font-family:var(--ix-font-mono,"DM Mono",monospace);font-size:11px;line-height:1.5;background:var(--ix-gold,#C4A35A);color:#fff;border-radius:9px;padding:1px 6px;margin-left:2px}',
    /* The strip used to sit under a row that carried its own 20px
       inset. IxTabs.l1 owns that inset now, so the strip needs it. */
    '.cl-dd{font-family:"DM Sans",system-ui,sans-serif;font-size:12px;color:#1a3a3a;background:#fff;border:1.5px solid #e3dfd2;border-radius:7px;padding:6px 26px 6px 10px;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\'%3E%3Cpath d=\'M1 1l4 4 4-4\' fill=\'none\' stroke=\'%235a6a5a\' stroke-width=\'1.4\' stroke-linecap=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center;outline:none;transition:border-color .15s;min-width:90px}',
    '.cl-dd:hover{border-color:#1a3a3a}',
    '.cl-dd:focus{border-color:#142e2e;box-shadow:0 0 0 3px rgba(20,46,46,.06)}',
    '.cl-fgroup{display:flex;align-items:center;gap:7px}',
    '.cl-flabel{font-family:"DM Mono",monospace;font-size:9px;color:#a0a090;letter-spacing:.07em;text-transform:uppercase}',
    /* v1.0.42: pill row — just spacing; the pills are shared ix-btn--pill */
    '.cl-pillrow{display:inline-flex;gap:6px;flex-wrap:wrap;align-items:center}',
    /* count chip inside a pill; dims on active (white text) */
    '.cl-pc{font-size:9px;opacity:.6;margin-left:5px}',
    '.ix-btn--pill[data-active="true"] .cl-pc{opacity:.85}',
    '.cl-fspacer{flex:1 1 auto;min-width:8px}',

    /* ── v1.0.47 ── */
    /* #1 filter toggle icon sits left of the search box */
    /* #4 armed Assign button — electric blue bg, white text (was the unstyled stray box) */
    '.ix-btn--sm.is-armed{background:#185fa5 !important;color:#fff !important;border-color:#185fa5 !important}',
    /* v1.0.52: row action buttons (Assign/Edit/View) were clipping to "gn" —
       the shared ix-btn--sm renders too narrow in the flex cell. Force legible
       width + no wrap, scoped to Library row cells only. */
    '.cl-cell .ix-btn--sm{min-width:58px;white-space:nowrap;padding-left:10px !important;padding-right:10px !important;text-align:center;justify-content:center;overflow:visible}',
    /* v1.0.54: two assignment columns + roomy actions */
    '.cl-assign-none{font-family:"DM Mono",monospace;font-size:11px;color:#c4c0b0}',
    '.cl-actions{display:flex;gap:6px;justify-content:flex-end;align-items:center;padding-right:12px}',
    '.cl-assign-issue{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    /* v1.0.55: status pills + trash */
    '.cl-status{padding:0 10px}',
    '.cl-status-pill{display:inline-block;font-family:"DM Mono",monospace;font-size:10px;font-weight:500;letter-spacing:.03em;padding:3px 9px;border-radius:11px;white-space:nowrap}',
    '.cl-status-inuse{background:#1a3a3a;color:#fff}',
    '.cl-status-planned{background:#f3ecd8;color:#9a7b1e;border:1px solid #e0d3a8}',
    '.cl-status-avail{background:#eef0ee;color:#5a6a5a}',
    '.cl-trash{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid #e8e4d8;background:transparent;border-radius:5px;color:#b08a8a;cursor:pointer;transition:all .12s;flex:0 0 auto}',
    '.cl-trash:hover{border-color:#c0392b;color:#c0392b;background:#fdf3f1}',
    /* ix-picker dirty border bridge — gold, matches ix-form-controls --changed (in case page CSS lags) */
    '.ix-picker-input{width:100%;font-family:"DM Sans",sans-serif;font-size:11px;color:#1a3a3a;background:#faf9f5;border:1.5px solid #ddd9c8;border-radius:3px;padding:5px 22px 5px 7px;outline:none;appearance:none;-webkit-appearance:none;cursor:pointer}',
    '.ix-picker-input--changed{border-color:#c4a35a !important;box-shadow:0 0 0 2px rgba(196,163,90,.18) !important}',
    '.ix-picker-input:disabled{opacity:.6;cursor:not-allowed}',
    '.ix-revert{font-size:10px;font-family:"DM Mono",monospace;color:#993556;cursor:pointer;background:none;border:none;padding:0}',
    '.ix-revert:hover{opacity:.7}',
    /* batch tray — fixed bottom, high z, escapes T-A overflow chain */
    '.cl-batch-tray{position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 24px;background:#0c447c;box-shadow:0 -4px 20px rgba(0,0,0,.22)}',
    '.cl-batch-count{font-family:"DM Mono",monospace;font-size:12px;color:#b5d4f4}',
    '.cl-batch-actions{display:flex;gap:8px}',
    '.cl-batch-tray .ix-btn{background:transparent;color:#b5d4f4;border:1px solid #378add}',
    '.cl-batch-tray .ix-btn--primary{background:#378add;color:#fff;border-color:#378add}',
    '.cl-batch-tray .ix-btn.is-loading{opacity:.7}',
    /* v1.0.78 — the Cadence Board's placement line, matched. Mono so
       codes align down the column; the dot is the separator, not a
       border. Codes are buttons but must not LOOK like buttons until
       hovered, or the column becomes a wall of controls. */
    '.cl-pp-line{display:flex;flex-wrap:wrap;align-items:center;gap:5px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
    '.cl-pp-sep{color:#9aa6b2;font-size:11px}',
    '.cl-pp-code{background:none;border:0;padding:0;margin:0;font:inherit;font-size:12px;'
      + 'color:#4a5666;cursor:pointer;border-bottom:1px solid transparent}',
    '.cl-pp-code:hover{color:#0c447c;border-bottom-color:#9dc2e8}',
    '.cl-pp-code.is-ppactive{color:#0c447c;font-weight:700;border-bottom-color:#0c447c}',
    /* Active-filter bar — a filtered list must never read as an empty one. */
    '.cl-filterbar{display:flex;align-items:center;gap:10px;padding:7px 12px;margin:0 0 8px;'
      + 'background:#eef3fb;border:1px solid #cfe0f4;border-radius:6px;font-size:12.5px;color:#0c447c}',
    '.cl-filterbar b{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
    '.cl-filterbar button{margin-left:auto;background:none;border:0;padding:0;font:inherit;'
      + 'color:#0c447c;text-decoration:underline;cursor:pointer}',
    /* Zebra rows + stronger contrast */
    '.cl-list{gap:0 !important}',
    '.cl-card{border:none !important;border-radius:0 !important;border-bottom:1px solid #efece1 !important}',
    '.cl-card:nth-child(odd){background:#fbfaf6}',
    '.cl-card:nth-child(even){background:#ffffff}',
    '.cl-card:hover{background:#f5f1e6 !important}',
    '.cl-card.editing{background:#fdf8ec !important;border-left:3px solid #c4a35a !important}',
    '.cl-card.is-selected{background:#fdf3df !important;border-left:3px solid #c4a35a !important}',
    '.cl-card-main{padding:13px 0 !important}',
    // v1.0.73 UX-003: staged (armed) rows read BLUE. Gold is already spent on
    // hover + is-selected + editing on this same row.
    '.cl-card.is-armed{border-left:3px solid #5b7fff !important;background:#f7f9ff !important}',
    '.cl-card.is-armed:hover{background:#eef3ff !important}',
    // v1.0.59: header band keeps its teal + gold/cream labels (set in base block);
    // override only re-affirms the radius/padding. Do NOT re-color .cl-th here —
    // the old dark-on-teal rule made labels invisible.
    '.cl-thead{padding:0 !important}',
    // v1.0.59: selection action bar — red-accented variant of the bottom tray.
    '.cl-sel-bar{position:fixed;left:0;right:0;bottom:0;z-index:99998;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 24px;background:#7c1d1d;box-shadow:0 -4px 20px rgba(0,0,0,.22)}',
    '.cl-sel-bar .cl-sel-count{font-family:"DM Mono",monospace;font-size:13px;color:#f4d4d4;letter-spacing:.02em}',
    '.cl-sel-bar .cl-sel-actions{display:flex;align-items:center;gap:12px}',
    '.cl-sel-bar .ix-btn{background:transparent;color:#f0c0c0;border:1px solid #b85555}',
    '.cl-sel-bar .ix-btn--danger{background:#c0392b;color:#fff;border-color:#c0392b}',
    '.cl-sel-bar .cl-sel-clear{color:#f0c0c0;font-size:12px;text-decoration:underline;cursor:pointer;background:none;border:none}',
    /* ── v1.0.83: per-type grids. Actions pinned (UX-001); floors keep
       every row readable at 1280px, the rail scrolls beyond that. ── */
    '.cl-thead.cl-g-articles,.cl-card-main.cl-g-articles{grid-template-columns:44px minmax(240px,2.2fr) minmax(160px,1.5fr) minmax(120px,1fr) minmax(120px,1fr) 240px}',
    '.cl-thead.cl-g-events,.cl-card-main.cl-g-events{grid-template-columns:44px minmax(220px,2fr) 124px minmax(160px,1.4fr) 110px minmax(110px,1fr) 240px}',
    '.cl-thead.cl-g-realestate,.cl-card-main.cl-g-realestate{grid-template-columns:44px minmax(200px,1.8fr) 140px 110px minmax(140px,1.2fr) 100px minmax(100px,1fr) 240px}',
    '.cl-thead.cl-g-ads,.cl-card-main.cl-g-ads{grid-template-columns:44px minmax(240px,2.2fr) 92px 132px 132px 92px 180px}',
    '.cl-w-articles .cl-thead,.cl-w-articles .cl-card{min-width:924px}',
    '.cl-w-events .cl-thead,.cl-w-events .cl-card{min-width:1052px}',
    '.cl-w-realestate .cl-thead,.cl-w-realestate .cl-card{min-width:1074px}',
    '.cl-w-ads .cl-thead,.cl-w-ads .cl-card{min-width:912px}',
    '.cl-th-plain{font:inherit;letter-spacing:inherit;text-transform:inherit}',
    '.cl-txt{font-size:12px;color:#1a3a3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}',
    '.cl-muted{color:#9a9a8a}',
    '.cl-flag{color:#993556;font-weight:600}',
    '.cl-nodate{font-family:"DM Mono",monospace;font-size:10px;color:#b07a1e;background:#fbf3e2;border:1px solid #ecdcb4;border-radius:10px;padding:2px 8px}',
    '.cl-missing{font-family:"DM Mono",monospace;font-size:10px;color:#993556;background:#fbeef2;border:1px solid #efcbd6;border-radius:10px;padding:2px 8px}',
    '.cl-tag{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.04em;text-transform:uppercase;border-radius:9px;padding:2px 7px;flex-shrink:0}',
    '.cl-tag--arch{background:#eef0ee;color:#5a6a5a}',
    '.cl-card.is-archived .cl-title{color:#8a8a7a}',
    '.cl-adthumb{display:inline-flex;width:110px;height:36px;border-radius:4px;overflow:hidden;background:#f0ede3;border:1px solid #e3dfcf}',
    '.cl-adthumb img{width:100%;height:100%;object-fit:contain;display:block}',
    /* Ads customer rows */
    '.cl-grp > .cl-card-main{background:#f7f4ec}',
    '.cl-grp.is-open > .cl-card-main{background:#efe9da}',
    '.cl-grp-name{grid-column:2 / -1;display:flex;align-items:center;gap:14px;padding:0 10px;min-width:0}',
    '.cl-grp-name .cl-title{font-size:13.5px;flex:0 1 auto}',
    '.cl-grp-stat{font-family:"DM Mono",monospace;font-size:11px;color:#5a6a5a;white-space:nowrap}',
    '.cl-grp-stat b{color:#1a3a3a;font-weight:700}',
    '.cl-grp-stat.is-short b{color:#993556}',
    '.cl-chev{font-size:12px;color:#1a3a3a;width:14px;text-align:center}',
    '.cl-grp-child > .cl-card-main{padding-left:0}',
    '.cl-grp-child .cl-title-cell{padding-left:22px}',
    /* hidden / warning / error lines */
    '.cl-hiddenbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:7px 12px;margin:0 0 8px;background:#faf9f5;border:1px solid #efece1;border-radius:6px;font-size:12.5px;color:#5a6a5a}',
    '.cl-hiddenbar button,.cl-linkbtn{background:none;border:0;padding:0;font:inherit;color:#0c447c;text-decoration:underline;cursor:pointer}',
    '.cl-warnbar{padding:7px 12px;margin:0 0 8px;background:#fdf6e6;border:1px solid #ecdcb4;border-radius:6px;font-size:12.5px;color:#7a5a12}',
    '.cl-empty--err{color:#993556}',
    '.cl-dots{display:inline-flex;gap:4px;margin-left:8px;vertical-align:middle}',
    '.cl-dots i{width:6px;height:6px;border-radius:50%;background:#c4a35a;display:inline-block;animation:clDot 1s infinite ease-in-out}',
    '.cl-dots i:nth-child(2){animation-delay:.15s}',
    '.cl-dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes clDot{0%,80%,100%{transform:scale(.5);opacity:.4}40%{transform:scale(1);opacity:1}}',
  ].join('\n');
  document.head.appendChild(style);

  // ══════════════════════════════════════════════
  // DOM DATA READERS
  // ══════════════════════════════════════════════

  // ── Publish Status hash → label mapping ──
  // HC-CL-004: Webflow Option field hashes for "Publish Status"
  // v1.0.31: migrated from the old `article-status` field. Constant
  // name kept as ARTICLE_STATUS_MAP to minimize diff surface; values
  // and data attribute source are both new.
  var ARTICLE_STATUS_MAP = {
    'daaf373fb13b9970b489d0131d36c396': 'draft',
    '5561293d8d8a03909ee3d2e8849d7cc1': 'live',
  };
  function mapArticleStatus(hash) {
    return ARTICLE_STATUS_MAP[hash] || hash.toLowerCase() || 'draft';
  }

  // ── Read MNLS sections from products-wrapper ──
  // All data comes from DOM attributes — no string derivation.
  //   data-group        = MNLS Name (full label, e.g. "Feature Article")
  //   data-abbr  = Abbreviation from Product Library (FA, TS, BA, etc.)
  //   data-content-type = Collection category from Product Library
  //                       ("Article", "Ad", "Event", "Real Estate Listing")
  //   background-color  = Section color from Dynamic Style Settings
  //                       (Header Color bound to BG Color on products-wrapper)
  function readMnlsSections() {
    var sections = {};
    var items = document.querySelectorAll('.products-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var group = (el.dataset.group || '').trim();
      var abbr = (el.dataset.abbr || '').trim().toUpperCase();
      var contentType = (el.dataset.contentType || '').trim();
      if (!group || !abbr) return;
      if (sections[abbr]) return; // one entry per abbreviation

      // Read color from computed background-color (Dynamic Style Setting)
      var rawColor = getComputedStyle(el).backgroundColor || '';
      var color = rgbToHex(rawColor) || '#5a6a5a';

      // Map Content Type label to collection key
      var collection = contentTypeToCollection(contentType);

      sections[abbr] = {
        id: abbr,
        label: group,
        abbr: abbr,
        color: color,
        collection: collection,
      };
    });
    return sections;
  }

  // Convert rgb(r,g,b) string to #hex
  function rgbToHex(rgb) {
    if (!rgb || rgb === 'transparent' || rgb === 'rgba(0, 0, 0, 0)') return '';
    var match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return rgb; // already hex or unknown format
    var r = parseInt(match[1], 10);
    var g = parseInt(match[2], 10);
    var b = parseInt(match[3], 10);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  // Map CMS Content Type option label → collection key
  // Reads the exact label strings from Product Library "Content Type" option field.
  // If new option values are added in CMS, add them here.
  var CONTENT_TYPE_MAP = {
    'Article': 'articles',
    'Ad': 'ads',
    'Event': 'events',
    'Real Estate Listing': 're',
  };
  function contentTypeToCollection(label) {
    return CONTENT_TYPE_MAP[label] || 'ads';
  }

  // ── Read Products from products-wrapper ──
  function readProducts() {
    var out = [];
    var items = document.querySelectorAll('.products-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var id = (el.dataset.id || '').trim();
      var name = (el.dataset.name || '').trim();
      var group = (el.dataset.group || '').trim();
      var abbr = (el.dataset.abbr || '').trim().toUpperCase();
      var contentType = (el.dataset.contentType || '').trim();
      var reqCust = !!el.querySelector('[data-customer-required="true"]');
      if (!id || !name) return;
      out.push({
        id: id,
        name: name,
        group: group,
        mnlsId: abbr,  // matches MNLS_SECTIONS key
        contentType: contentType,
        collection: contentTypeToCollection(contentType),
        reqCust: reqCust,
      });
    });
    return out;
  }

  // ── Read Customers from customers-wrapper ──
  function readCustomers() {
    var out = [];
    var items = document.querySelectorAll('.customers-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var id = (el.dataset.id || '').trim();
      var name = (el.dataset.name || '').trim();
      if (!id || !name) return;
      out.push({ id: id, name: name });
    });
    return out.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  // ── v1.0.83: ONE FIELD MAP PER TYPE, REAL SLUGS ONLY ──────────────
  // Every slug below was read from a live response on 25 Sept 2026
  // (ix-asset-list Worker and Scenario 121). No candidate lists, no
  // guesses: a slug that is wrong shows blank and is fixed HERE.
  // Option fields arrive as ids; OPTS[tab][slug][id] turns them into
  // the collection's own words (sent by the Worker from the schema).
  var OPTS = { articles: {}, ads: {}, events: {}, realestate: {} };
  var PUB_TITLES = [];            // [{id,name}] — this PUBLISHER's TITLES (Worker)
  var LOAD_ERR = {};              // tab -> plain-language error, shown in the list
  var TRUNC = {};                 // tab -> true when the Worker says truncated

  function refOne(v) {
    if (!v) return null;
    if (typeof v === 'string') return v.trim() || null;
    if (typeof v === 'object' && v.id) return String(v.id);
    return null;
  }
  function refMany(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v.map(refOne).filter(Boolean);
    var one = refOne(v);
    return one ? [one] : [];
  }
  function optLabel(tab, slug, id) {
    if (!id) return '';
    var m = OPTS[tab] && OPTS[tab][slug];
    return (m && m[id]) || '';
  }
  // HC-P-AL-4 (provisional): a record is Archived when its status option
  // reads "Archived". Every asset type uses that word (ADS: Active /
  // Archived; EVENTS, RE, ARTICLES: Available / Archived). Keyed on the
  // label because option ids differ per collection. Retire if a
  // platform-wide boolean ever replaces the option.
  function isArchivedLabel(l) { return /^archived$/i.test(String(l || '').trim()); }

  // Webflow's own shape → the Library's row shape. Same record shape
  // from the Worker and from the legacy Scenario 121 feed.
  // v1.0.95 (Image Links S4d) · HC-P-CL95-1: Ad Type labels (lower case) to the shape their img-main is shown as.
  var AD_SHAPE_OF_TYPE = { 'banner ad': 'banner', 'sidebar ad': 'sidebar', 'splash ad': 'splash', 'house ad': 'splash', 'text ad': null };
  function mapRecord(rec, tab) {
    var fd = rec.fieldData || {};
    var base = {
      id: rec.id || '',
      name: fd.name || fd.slug || '',
      collection: tab,
      isDraft: !!rec.isDraft,
      status: rec.isDraft ? 'draft' : 'live',
      created: rec.createdOn || rec.lastPublished || null,
      titles: [],
      customerId: null, customerName: null, customerNameText: null,
      productId: refOne(fd.product), categoryId: refOne(fd.product),
      mnlsId: refOne(fd['major-nl-section']),
      mnlsName: null, productName: null, mnlsGroup: '', mnlsAbbr: '',
      newsletterId: null, newsletterName: null, newsletterDate: null,
      pubplanId: null, pubplanName: null, slot: null,
      mainImage: null,
      assetCount: Array.isArray(fd['media-items']) ? fd['media-items'].length : 0,
      statusLabel: '', archived: false
    };

    if (tab === 'articles') {
      base.titles       = refMany(fd['associated-title']);
      base.status       = mapArticleStatus(String(fd['publish-status'] || '').trim());
      base.customerId   = refOne(fd['associated-business-coc']);
      base.newsletterId = refOne(fd['associated-newsletter']);
      base.pubplanId    = refOne(fd['publication-plan']);
      base.mainImage    = fd['main-image-ulc-link---1-1-ratio'] || null;   // v1.0.92: no main-image fallback
      base.statusLabel  = optLabel(tab, 'status', fd.status);   // optional field
    } else if (tab === 'ads') {
      base.titles           = refMany(fd.titles);
      base.customerId       = refOne(fd['associated-advertiser']);
      base.customerNameText = (fd['customer-name'] || '').trim() || null;
      base.shape            = optLabel(tab, 'add-type', fd['add-type']);
      base.statusLabel      = optLabel(tab, 'status', fd.status);
      // v1.0.95: the row's one picture is img-main; its Ad Type says which shape it is (HC-P-CL95-1).
      var adImg = String(fd['img-main'] || '').trim() || null, adSh = AD_SHAPE_OF_TYPE[String(base.shape || '').trim().toLowerCase()];
      base.bannerUrl        = adImg && (adSh === 'banner' || adSh === undefined) ? adImg : null;   // no type set: shown as a banner
      base.sidebarUrl       = adImg && adSh === 'sidebar' ? adImg : null;
      base.splashUrl        = adImg && adSh === 'splash' ? adImg : null;   // House Ad: its picture is its splash
      base.lbpUrl           = fd['lbp-photo-link'] || null;
      base.companionSidebarId = refOne(fd['companion-sidebar']);
      base.mainImage        = adImg || base.lbpUrl ||
                              (fd['customer-logo'] && fd['customer-logo'].url) || null;
    } else if (tab === 'events') {
      base.titles      = refMany(fd.titles);
      base.eventStart  = fd['event-start'] || null;
      base.eventEnd    = fd['event-end'] || null;
      base.spanText    = (fd['dt-date-override'] || '').trim() || null;
      base.venue       = (fd['event-location'] || '').trim();
      base.city        = (fd['event-city'] || '').trim();
      base.schedule    = optLabel(tab, 'schedule-status', fd['schedule-status']);
      base.statusLabel = optLabel(tab, 'status', fd.status);
      base.mainImage   = fd['img-main'] || null;   // v1.0.93
    } else if (tab === 'realestate') {
      base.titles      = refMany(fd.titles);
      base.customerId  = refOne(fd['listing-agent-customer']);   // Agent
      base.price       = (fd['property-price'] != null && fd['property-price'] !== '') ? Number(fd['property-price']) : null;
      base.phase       = optLabel(tab, 'listing-phase', fd['listing-phase']);
      base.phaseNote   = (fd['phase-note'] || '').trim();
      base.mls         = (fd['mls-number'] || '').trim();
      base.statusLabel = optLabel(tab, 'listing-status', fd['listing-status']);
      base.mainImage   = fd['img-main'] || null;   // v1.0.94
      // v1.0.84 — HC-P-AL-1 narrowed: "Sold" colours the phase red,
      // nothing more. The price follows the hide-price switch.
      base.isSold      = /^sold$/i.test(base.phase || '');
      base.hidePrice   = fd['hide-price'] === true || fd['hide-price'] === 'true';
    }
    base.archived = isArchivedLabel(base.statusLabel);
    return base;
  }

  // ── v1.0.83: dates in the TITLE's timezone ──
  // TZ from TA_CONFIG.titleTimezone; America/New_York fallback per the
  // existing HC-226-1 pattern (same as the Asset Workbench).
  function titleTz() { return (window.TA_CONFIG && window.TA_CONFIG.titleTimezone) || 'America/New_York'; }
  function dayKey(iso) {           // 'YYYY-MM-DD' in the title's timezone
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: titleTz(), year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d);
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return o.year + '-' + o.month + '-' + o.day;
    } catch (e) { return d.toISOString().slice(0, 10); }
  }
  function fmtDay(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('en-US', { timeZone: titleTz(), month: 'short', day: 'numeric', year: 'numeric' }).format(d);
    } catch (e) { return d.toLocaleDateString('en-US'); }
  }
  // Last day an event runs: end when it is on or after start, else start.
  // (Some rows store a date-only end at 04:00Z that sits before a 23:00Z start.)
  function eventLastDay(item) {
    var s = dayKey(item.eventStart), e = dayKey(item.eventEnd);
    if (e && s && e >= s) return e;
    return s || e || '';
  }
  function isPastEvent(item) {
    var last = eventLastDay(item);
    if (!last) return false;                 // no date: never hidden as past
    return last < dayKey(new Date().toISOString());
  }
  function fmtPrice(n) {
    if (n == null || isNaN(n)) return '';
    try { return '$' + Math.round(n).toLocaleString('en-US'); } catch (e) { return '$' + n; }
  }

  // ── v1.0.51: resilient JSON GET — tolerates Make's plain-text "Accepted"
  //    on overlapping/immediate webhook calls and RETRIES ONCE (per data-ref §12
  //    standing rule). Returns parsed JSON or null; never throws to caller. ──
  function fetchJsonResilient(url, label, _retried) {
    return fetch(url, { method: 'GET' })
      .then(function (r) { return r.text().then(function (t) {
        var s = (t || '').trim();
        if (!s || (s[0] !== '{' && s[0] !== '[')) {
          // "Accepted" / "There is no scenario listening" / 410 body → non-JSON
          if (!_retried) {
            return new Promise(function (res) {
              setTimeout(function () { res(fetchJsonResilient(url, label, true)); }, 600);
            });
          }
          throw new Error('non-JSON after retry: ' + s.slice(0, 40));
        }
        return JSON.parse(s);
      }); })
      .catch(function (e) {
        if (!_retried) {
          return new Promise(function (res) {
            setTimeout(function () { res(fetchJsonResilient(url, label, true)); }, 600);
          });
        }
        console.warn('[CL] ' + (label || 'fetch') + ' failed', e && e.message);
        return null;
      });
  }

  // ── v1.0.45: fetch one page for ANY type from the list webhook ──
  function fetchAssetPage(tabKey, offset) {
    if (!LIST_WEBHOOK) return Promise.resolve(null);
    var at = LIST_TYPE_PARAM[tabKey];
    if (!at) {
      console.error('[content-library] fetchAssetPage: no list assetType for tab "' + tabKey + '". Nothing fetched.');
      return Promise.resolve(null);
    }
    var url = LIST_WEBHOOK + (LIST_WEBHOOK.indexOf('?') === -1 ? '?' : '&') +
      'assetType=' + at + '&taItemId=' + encodeURIComponent(TA_ITEM_ID) +
      '&offset=' + offset + '&limit=' + PAGE_SIZE;
    return fetchJsonResilient(url, tabKey + ' page');
  }

  // ── v1.0.86: NL-BLOCKS placement from ix-content (was Scenario 132, v1.0.51) ──
  // GET TA_CONFIG.contentUrl + /nl-blocks?taId= answers this title's rows from D1, with
  // versions, in one call. Loaded once, cached in NLB_ASSIGN: assetId -> [placements].
  var NLB_ASSIGN = {};
  var NLB_LOADED = false;

  function clContentUrl() { return String((window.TA_CONFIG && window.TA_CONFIG.contentUrl) || '').replace(/\/+$/, ''); }
  function clMemberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the request cannot be signed.'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('You are not signed in to Memberstack. Sign in and try again.');
      return t;
    });
  }

  function loadNlbAssignments() {
    var base = clContentUrl();
    NLB_ASSIGN = {};
    if (!base || !TA_ITEM_ID) {
      NLB_LOADED = true;
      console.warn('[ASSET-LIBRARY] TA_CONFIG.contentUrl (ix-content) or TA_CONFIG.taItemId is missing \u2014 placement cannot be read; every asset reads as unassigned.');
      return Promise.resolve();
    }
    return clMemberToken().then(function (t) {
      return fetch(base + '/nl-blocks?taId=' + encodeURIComponent(TA_ITEM_ID),
        { headers: { Authorization: 'Bearer ' + t }, ixQuiet: true, credentials: 'omit' });
    }).then(function (r) {
      return r.text().then(function (txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status));
        absorbNlbPage({ items: (j.rows || []).map(function (x) { return { id: x.id, fieldData: x.fields || {} }; }) });
      });
    }).then(function () {
      NLB_LOADED = true;
      applyNlbAssignments(ALL_ITEMS);
      render();
    }).catch(function (e) {
      NLB_LOADED = true;
      console.warn('[ASSET-LIBRARY] NL-BLOCKS read failed:', e && e.message);
      render();
    });
  }

  // Returns the number of rows in THIS page so the caller knows whether
  // to ask for another. Counts rows received, not rows kept — a page
  // filtered down to nothing by the tenant check is still a full page.
  function absorbNlbPage(resp) {
    if (!resp) return 0;
    // v1.0.53: scenario now returns Webflow's raw body ({{8.body}}) →
    // rows live at resp.items.items, resp.items, OR resp.nlblocks (older shape).
    var rows = Array.isArray(resp.nlblocks) ? resp.nlblocks
             : (resp.nlblocks && Array.isArray(resp.nlblocks.items)) ? resp.nlblocks.items
             : (resp.items && Array.isArray(resp.items.items)) ? resp.items.items
             : Array.isArray(resp.items) ? resp.items
             : Array.isArray(resp) ? resp
             : [];
    rows.forEach(function (row) {
      var fd = (row && row.fieldData) || {};
      var ta = fd['title-admin'];
      if (TA_ITEM_ID && ta && ta !== TA_ITEM_ID) return;   // this title only
      var aid = fd['asset-article'] || fd['asset-event'] || fd['asset-re'] || '';
      if (!aid) return;
      // v1.0.77: PUSH, not assign. The assignment is what hid the second
      // placement — an asset legitimately lives in many blocks.
      var list = NLB_ASSIGN[aid] || (NLB_ASSIGN[aid] = []);
      var ppid = fd['publication-plan'] || '';
      // The same block arriving twice across pages must not double a pill.
      for (var i = 0; i < list.length; i++) if (list[i].blockId === row.id) return;
      list.push({
        blockId:      row.id || '',
        pubplanId:    ppid,
        newsletterId: fd['newsletter'] || '',
        position:     Number(fd.position),
        name:         fd.name || ''
      });
    });
    return rows.length;
  }

  function applyNlbAssignments(items) {
    try {
      var pplist = Array.isArray(PUBPLANS) ? PUBPLANS : [];
      (items || []).forEach(function (a) {
        var list = NLB_ASSIGN[a.id];
        if (!list || !list.length) return;

        // Oldest placement first, so the pills read in the order the
        // asset was actually used rather than in Webflow's return order.
        list = list.slice().sort(function (x, y) {
          return (x.position || 0) - (y.position || 0);
        });

        a.placements = list.map(function (r) {
          var pp = pplist.find(function (p) { return p.id === r.pubplanId; });
          return {
            blockId:   r.blockId,
            pubplanId: r.pubplanId,
            label:     (pp && pp.label) || (r.pubplanId ? 'Assigned' : ''),
            date:      (pp && pp.date) || ''
          };
        }).filter(function (r) { return r.pubplanId; });

        // FIRST placement still drives pubplanId, so the assigned /
        // unassigned filter and the PubPlan sort keep working untouched.
        var first = a.placements[0];
        if (first) {
          a.pubplanId   = first.pubplanId;
          a.pubplanName = first.label;
        }
        var nl = list.find(function (r) { return r.newsletterId; });
        if (nl) a.newsletterId = nl.newsletterId || a.newsletterId;
      });
    } catch (e) {
      console.warn('[ASSET-LIBRARY] NLB decorate skipped:', e && e.message);
    }
  }

  // v1.0.63: resolve each item's pubplanName from its native pubplanId against the
  // loaded PUBPLANS list. Idempotent; safe to re-run as more PubPlans/pages arrive.
  // v1.0.64: row thumbnail. Uploadcare URLs get a CDN scale_crop op for a crisp
  // 36px square; other urls render as-is; missing → neutral placeholder tile.
  function thumbHtml(item) {
    var src = (item && item.mainImage) ? String(item.mainImage).trim() : '';
    if (src) {
      // Uploadcare: append a resize op (works on uyluucdnr2.ucarecd.net + ucarecdn.com)
      if (/ucarecd|ucarecdn/.test(src)) {
        src = window.IxUc && IxUc.faces && S.mainTab === 'articles' ? IxUc.faces(src, 72, 72) : src.replace(/\/$/, '') + '/-/scale_crop/72x72/center/';
      }
      return '<span class="cl-thumb"><img src="' + esc(src) + '" loading="lazy" alt="" ' +
             'onerror="this.parentNode.classList.add(\'cl-thumb--empty\');this.remove();"></span>';
    }
    return '<span class="cl-thumb cl-thumb--empty"></span>';
  }

  function resolvePubplanNames(items) {
    try {
      var pplist = Array.isArray(PUBPLANS) ? PUBPLANS : [];
      (items || []).forEach(function (a) {
        if (!a.pubplanId || a.pubplanName) return;
        var pp = pplist.find(function (p) { return p.id === a.pubplanId; });
        if (pp) { a.pubplanName = pp.label; return; }
        // v1.0.68: per-article DOM attr (data-article-pubplan-name)
        var dom = ART_DOM[a.id];
        if (dom && dom.pubplanName) a.pubplanName = dom.pubplanName;
      });
    } catch (e) {
      console.warn('[ASSET-LIBRARY] pubplan name resolve skipped:', e && e.message);
    }
  }

  // ── v1.0.66: CUSTOMER + NEWSLETTER name resolution (webhook path) ──
  // Same client-side pattern as PubPlan (and as ta-asf v1.5.8 / Workbench
  // v0.8.3): the webhook returns ref IDs; names live on the page already.
  // Customer names come from the hidden .customers-wrapper CMS list
  // (readCustomers). Newsletter names come from TA_CONFIG.newsletterStub /
  // the ASF newsletter list when reachable. Both idempotent + guarded;
  // an unresolvable id degrades to a short mono ID in the cell, never throws.
  function resolveCustomerNames(items) {
    try {
      var list = readCustomers();
      (items || []).forEach(function (a) {
        if (!a.customerId || a.customerName) return;
        var c = list.find(function (x) { return x.id === a.customerId; });
        if (c) { a.customerName = c.name; return; }
        // v1.0.68: per-article DOM attr fallback
        var dom = ART_DOM[a.id];
        if (dom && dom.customerName) a.customerName = dom.customerName;
      });
    } catch (e) {
      console.warn('[ASSET-LIBRARY] customer name resolve skipped:', e && e.message);
    }
  }

  function newsletterPools() {
    var pools = [];
    try {
      // v1.0.67: PRIMARY source — hidden NEWSLETTERS CMS list on the T-A page
      // (.newsletters-wrapper, mirrors the customers-wrapper pattern). Requires
      // the one-time Designer add; until it exists this returns empty and the
      // fallbacks below apply.
      if (NEWSLETTERS_LIST.length) pools.push(NEWSLETTERS_LIST);
      var cfg = window.TA_CONFIG || {};
      if (Array.isArray(cfg.newsletterStub)) pools.push(cfg.newsletterStub);
      var asf = window.InbxASF && window.InbxASF._internal;
      if (asf && asf.state && Array.isArray(asf.state.newsletterList)) {
        pools.push(asf.state.newsletterList);
      }
    } catch (e) { /* degrade */ }
    return pools;
  }

  // v1.0.67: read the hidden NEWSLETTERS collection list (Designer-added,
  // same pattern as .customers-wrapper): data-id / data-name / data-date.
  var NEWSLETTERS_LIST = [];
  function readNewsletterList() {
    var out = [];
    try {
      var items = document.querySelectorAll('.newsletters-wrapper[data-item="true"]');
      items.forEach(function (el) {
        var id = (el.dataset.id || '').trim();
        var name = (el.dataset.name || '').trim();
        if (!id || !name) return;
        out.push({ id: id, name: name, label: name, date: (el.dataset.date || '').trim() });
      });
    } catch (e) { /* degrade */ }
    return out;
  }

  // ── v1.0.68: per-ARTICLE name index from the hidden .articles-wrapper ──
  // The page's hidden article items ALREADY carry resolved names per Jeff:
  //   data-newsletter-name         → dataset.newsletterName
  //   data-article-pubplan-name    → dataset.articlePubplanName
  // (plus the customer/date attrs the legacy reader used). Index by article
  // id at init; the resolve pass fills names from here FIRST — exact,
  // per-article, zero Designer additions. Names only apply when the live
  // webhook ref ID is set, so a stale attr on an unassigned article never
  // shows. (Known tradeoff: attrs reflect last site publish; if a ref was
  // re-pointed since, the label lags until republish.)
  var ART_DOM = {};
  function readArticleDomIndex() {
    var out = {};
    try {
      var items = document.querySelectorAll('.articles-wrapper[data-item="true"]');
      items.forEach(function (el) {
        var d = el.dataset || {};
        var id = (d.articleId || d.id || '').trim();
        if (!id) return;
        out[id] = {
          newsletterName: (d.newsletterName || '').trim(),
          newsletterDate: (d.newsletterDate || '').trim(),
          pubplanName: (d.articlePubplanName || d.pubplanName || '').trim(),
          customerName: (d.articleCustomerName || d.customerName || '').trim()
        };
      });
    } catch (e) { /* degrade */ }
    return out;
  }

  function resolveNewsletterNames(items) {
    try {
      var pools = newsletterPools();
      (items || []).forEach(function (a) {
        if (!a.newsletterId || a.newsletterName) return;
        // v1.0.68: per-article DOM attrs first (data-newsletter-name)
        var dom = ART_DOM[a.id];
        if (dom && dom.newsletterName) {
          a.newsletterName = dom.newsletterName;
          if (!a.newsletterDate && dom.newsletterDate) a.newsletterDate = dom.newsletterDate;
          return;
        }
        for (var p = 0; p < pools.length; p++) {
          var hit = pools[p].find(function (n) { return n && n.id === a.newsletterId; });
          if (hit) {
            a.newsletterName = hit.label || hit.name || null;
            if (!a.newsletterDate && hit.date) a.newsletterDate = hit.date;
            return;
          }
        }
      });
    } catch (e) {
      console.warn('[ASSET-LIBRARY] newsletter name resolve skipped:', e && e.message);
    }
  }

  // short display form for an unresolved ref id (full id in title tooltip)
  function refIdShort(id) {
    id = String(id || '');
    return id.length > 10 ? id.slice(0, 6) + '\u2026' + id.slice(-4) : id;
  }

  // ── v1.0.83: load a whole type from the ix-asset-list Worker ──
  // One call per type. The Worker reads every page and returns only this
  // PUBLISHER's items, so there is no paging here and nothing to latch.
  // A failure is SHOWN in the list (LOAD_ERR), never shown as "no items".
  function loadFromWorker(tabKey) {
    var pg = paging[tabKey];
    if (!pg || pg.loading || pg.done) return Promise.resolve();
    var at = LIST_TYPE_PARAM[tabKey];
    if (!at) {
      console.error('[content-library] loadFromWorker: no list type for tab "' + tabKey + '". Nothing fetched.');
      return Promise.resolve();
    }
    pg.loading = true;
    delete LOAD_ERR[tabKey];
    render();
    var url = ASSET_LIST_URL.replace(/\/+$/, '') + '/list?type=' + at +
              '&title=' + encodeURIComponent(TA_ITEM_ID) + ((FRESH_ON_LOAD || (FRESH_TABS && FRESH_TABS[tabKey])) ? '&fresh=1' : '');   // v1.0.85
    return fetch(url, { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = JSON.parse(t); } catch (e) {}
          if (!r.ok || !j || j.error) {
            throw new Error((j && j.error) ? j.error : ('The asset list answered HTTP ' + r.status + '.'));
          }
          return j;
        });
      })
      .then(function (j) {
        OPTS[tabKey] = j.options || {};
        if (Array.isArray(j.titles) && j.titles.length) PUB_TITLES = j.titles;
        TRUNC[tabKey] = !!j.truncated;
        var arr = Array.isArray(j.items) ? j.items : [];
        var mapped = arr.map(function (r) { return mapRecord(r, tabKey); });
        resolvePubplanNames(mapped);
        applyNlbAssignments(mapped);
        resolveCustomerNames(mapped);
        resolveNewsletterNames(mapped);
        // replace this type's rows wholesale; other types untouched
        ALL_ITEMS = ALL_ITEMS.filter(function (i) { return i.collection !== tabKey; }).concat(mapped);
        enrichItems(mapped);
        pg.total = mapped.length;
        pg.offset = mapped.length;
        pg.loading = false;
        pg.done = true;
        render();
      })
      .catch(function (e) {
        pg.loading = false;
        pg.done = true;          // no silent retry loop; Refresh tries again
        LOAD_ERR[tabKey] = (e && e.message) ? e.message : 'The asset list could not be loaded.';
        console.warn('[ASSET-LIBRARY v' + CL_VERSION + '] ' + tabKey + ' load failed:', LOAD_ERR[tabKey]);
        render();
      });
  }

  // Worker when configured; the legacy Scenario 121 pager otherwise.
  function loadAssets(tabKey) {
    return ASSET_LIST_URL ? loadFromWorker(tabKey) : loadAssetsLegacy(tabKey);
  }

  // ── v1.0.45: LEGACY — one page from Scenario 121, append, re-render ──
  //    Used only when TA_CONFIG.assetListUrl is not set.
  function loadAssetsLegacy(tabKey) {
    var pg = paging[tabKey];
    if (!pg || pg.loading || pg.done) return Promise.resolve();
    pg.loading = true;
    var off = pg.offset;
    return fetchAssetPage(tabKey, off).then(function (resp) {
      pg.loading = false;
      if (!resp) { pg.done = true; return; }
      var arr = Array.isArray(resp.items) ? resp.items
              : (resp.items && Array.isArray(resp.items.items)) ? resp.items.items
              : Array.isArray(resp) ? resp : [];
      var total = (resp.total != null) ? resp.total
                : (resp.items && resp.items.pagination && resp.items.pagination.total) || null;
      pg.total = total;
      // v1.0.83: typed map; the TITLE filter moved to getFiltered().
      var mapped = arr.map(function (r) { return mapRecord(r, tabKey); });

      // v1.0.63: resolve the article's OWN PubPlan name from PUBPLANS (id→label),
      // so the column displays from the native publication-plan ref. Runs before the
      // NL-BLOCKS pass; native ref is the display source of truth.
      resolvePubplanNames(mapped);

      // v1.0.51: durable assignment status from the DECOUPLED NL-BLOCKS map
      // (loaded separately via makeListNlBlocks). List Assets is untouched.
      applyNlbAssignments(mapped);

      // v1.0.66: names for Customer + Newsletter refs — AFTER the NL-BLOCKS
      // overlay, which can supply newsletterId. Client-side, no new webhooks.
      resolveCustomerNames(mapped);
      resolveNewsletterNames(mapped);

      /* ── v1.0.80 · THE ACCUMULATOR IS NOW IDEMPOTENT ──────────
         ALL_ITEMS was `ALL_ITEMS.concat(mapped)` with no identity
         check, so any repeated append duplicated every row in it.
         Refreshing appeared to "fix" it only because init() resets
         ALL_ITEMS to [].

         Two paths could feed a repeat and neither was guarded:

           · wireLazyScroll fires loadAssets(S.mainTab) whenever
             nearBottom is true, and on a SHORT tab (Ads, Events,
             Real Estate) that is true at scrollY 0. Toggling tabs
             changes page height, which fires scroll events.
           · pg.done only latched on an empty page or on
             offset >= total. A feed that returns rows without
             advancing pages forever.

         Rather than pick a suspect, the append is now keyed by id.
         A row already in ALL_ITEMS cannot be added twice, whatever
         called loadAssets and whatever the feed returned.

         AND IT REPORTS ITSELF. A rejected duplicate is a real
         signal, not noise to swallow: the warn below names the tab,
         the offset and the count, so the next occurrence arrives
         diagnosed instead of as "it looks doubled again". */
      var seen = {};
      for (var si = 0; si < ALL_ITEMS.length; si++) {
        if (ALL_ITEMS[si] && ALL_ITEMS[si].id) seen[ALL_ITEMS[si].id] = true;
      }
      var fresh = [], dupes = 0;
      for (var mi = 0; mi < mapped.length; mi++) {
        var mid = mapped[mi] && mapped[mi].id;
        if (mid && seen[mid]) { dupes++; continue; }
        if (mid) seen[mid] = true;
        fresh.push(mapped[mi]);
      }
      if (dupes) {
        console.warn('[ASSET-LIBRARY v' + CL_VERSION + '] ' + dupes + ' of ' +
          mapped.length + ' rows from ' + tabKey + ' offset ' + off +
          ' were ALREADY loaded and have been dropped. The feed or the ' +
          'paging is repeating a page \u2014 the list is correct, the ' +
          'cause is not.');
      }
      ALL_ITEMS = ALL_ITEMS.concat(fresh);
      enrichItems(fresh);
      pg.offset = off + arr.length;

      /* A page that yielded nothing new means the feed is not
         advancing. Continuing to ask is how the runaway started. */
      if (!arr.length || !fresh.length || (total != null && pg.offset >= total)) {
        pg.done = true;
      }
      render();
    });
  }

  // ensure a type's first page is loaded (called on tab switch)
  function ensureLoaded(tabKey) {
    var pg = paging[tabKey];
    if (pg && pg.offset === 0 && !pg.loading && !pg.done) loadAssets(tabKey);
  }

  // ── Read Articles from articles-wrapper ──
  // DOM attributes: articleId, articleTitle, articleCustomerName,
  //   articleCustomerId, articleCategoryCode, articleCategory,
  //   categoryId, label, type, item
  function readArticles() {
    var out = [];
    var items = document.querySelectorAll('.articles-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var d = el.dataset;
      var id = (d.articleId || d.id || '').trim();
      var name = (d.articleTitle || d.name || d.label || '').trim();
      if (!id && !name) return;
      out.push({
        id: id,
        name: name,
        collection: 'articles',
        status: mapArticleStatus((d.publishStatus || '').trim()),
        customerId: (d.articleCustomerId || d.customerId || '').trim() || null,
        customerName: (d.articleCustomerName || d.customerName || '').trim() || null,
        productId: (d.categoryId || '').trim() || null,  // Product Library Item ID (from data-category-id)
        categoryId: (d.categoryId || '').trim() || null,
        mnlsId: (d.mnlsId || '').trim() || null,         // MNLS Item ID (from data-mnls-id)
        mnlsName: (d.mnlsName || '').trim() || null,     // MNLS label e.g. "Feature Article" (from data-mnls-name)
        productName: (d.type || d.productName || '').trim() || null,
        mnlsGroup: (d.mnlsName || d.articleCategory || d.group || '').trim(),  // prefer mnlsName
        mnlsAbbr: (d.articleCategoryCode || d.abbr || '').trim().toUpperCase() || '',
        newsletterId: (d.newsletterId || '').trim() || null,
        newsletterName: (d.newsletterName || '').trim() || null,
        newsletterDate: (d.newsletterDate || '').trim() || null,
        pubplanId: (d.pubplanId || '').trim() || null,
        pubplanName: (d.pubplanName || '').trim() || null,
        slot: (d.slot || '').trim() || null,
        created: (d.created || d.articleCreated || d.articleUpdated || '').trim() || null,
        assetCount: parseInt(d.assetCount || '0', 10),
      });
    });
    return out;
  }

  // ── Read Ads from ads-wrapper ──
  // DOM attributes may use ad- prefix (adId, adTitle, etc.)
  // or generic names — read both with fallbacks
  function readAds() {
    var out = [];
    var items = document.querySelectorAll('.ad-source[data-item="true"]');
    items.forEach(function (el) {
      var d = el.dataset;
      var id = (d.adId || d.id || '').trim();
      var name = (d.adTitle || d.adName || d.name || d.label || '').trim();
      if (!id && !name) return;
      out.push({
        id: id,
        name: name,
        collection: 'ads',
        status: (d.status || d.adStatus || 'draft').trim().toLowerCase(),
        customerId: (d.adCustomerId || d.customerId || '').trim() || null,
        customerName: (d.adCustomerName || d.customerName || '').trim() || null,
        productId: (d.productId || '').trim() || null,
        productName: (d.type || d.productName || '').trim() || null,
        mnlsGroup: (d.adCategory || d.group || '').trim(),
        mnlsAbbr: (d.adCategoryCode || d.abbr || '').trim().toUpperCase() || '',
        pubplanId: (d.pubplanId || '').trim() || null,
        pubplanName: (d.pubplanName || '').trim() || null,
        slot: (d.slot || '').trim() || null,
        created: (d.created || d.adCreated || '').trim() || null,
        assetCount: parseInt(d.assetCount || '0', 10),
      });
    });
    return out;
  }

  // ── Read Events from .events-wrapper ──
  // dataset: eventTitle, eventDate, categoryId, customerId, label,
  //          eventId, customerName, group, type. No status attr → 'live'.
  function readEvents() {
    var out = [];
    var items = document.querySelectorAll('.events-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var d = el.dataset;
      var id = (d.eventId || d.id || '').trim();
      var name = (d.eventTitle || d.eventName || d.name || d.label || '').trim();
      if (!id && !name) return;
      out.push({
        id: id,
        name: name,
        collection: 'events',
        status: 'live',                      // no status bound on events
        customerId: (d.customerId || '').trim() || null,
        customerName: (d.customerName || '').trim() || null,
        productId: (d.categoryId || '').trim() || null,
        productName: (d.type || '').trim() || null,
        mnlsGroup: (d.group || 'Event').trim(),
        mnlsAbbr: 'EV',
        eventDate: (d.eventDate || '').trim() || null,
        created: (d.eventDate || '').trim() || null,
        assetCount: parseInt(d.assetCount || '0', 10),
      });
    });
    return out;
  }

  // ── Read Real Estate from .real-estate-wrapper ──
  // NOTE: this hidden Collection List is NOT yet bound on the T-A page
  // (0 elements as of v1.0.33). Tab renders empty until it's added in
  // Webflow with data-item="true" + the attributes read below. Attribute
  // names are best-effort; confirm/adjust once the list is bound.
  function readRE() {
    var out = [];
    var items = document.querySelectorAll('.real-estate-wrapper[data-item="true"]');
    items.forEach(function (el) {
      var d = el.dataset;
      var id = (d.reId || d.listingId || d.id || '').trim();
      var name = (d.reTitle || d.propertyAddress || d.name || d.label || '').trim();
      if (!id && !name) return;
      out.push({
        id: id,
        name: name,
        collection: 'realestate',
        status: (d.reStatus || d.status || 'live').trim().toLowerCase(),
        customerId: (d.customerId || '').trim() || null,
        customerName: (d.customerName || '').trim() || null,
        productId: (d.categoryId || '').trim() || null,
        productName: (d.type || '').trim() || null,
        mnlsGroup: (d.group || 'Real Estate').trim(),
        mnlsAbbr: 'RE',
        created: (d.created || '').trim() || null,
        assetCount: parseInt(d.assetCount || '0', 10),
      });
    });
    return out;
  }

  // ── Read PubPlans from pubplan-slot-wrapper elements ──
  // Only includes PubPlans with planningStatus = "In Progress"
  function readPubplans() {
    var seen = {};
    var out = [];
    var items = document.querySelectorAll('.pubplan-slot-wrapper[data-pubplan-id]');
    items.forEach(function (el) {
      var id = (el.dataset.pubplanId || '').trim();
      var name = (el.dataset.pubplanName || '').trim();
      var date = (el.dataset.pubplanDate || '').trim();
      var status = (el.dataset.planningStatus || '').trim();
      if (!id || seen[id]) return;
      seen[id] = true;
      out.push({
        id: id,
        name: name || 'Issue ' + id.slice(-3),
        date: date,
        label: name + (date ? ' \u2014 ' + date : ''),
        planningStatus: status,
      });
    });
    // v1.0.67: secondary source — hidden PUBPLANS collection list
    // (.pubplans-wrapper, customers-wrapper pattern) for pages/tabs where the
    // slot wrappers aren't rendered. Same dedupe; slot data wins when both exist.
    var extra = document.querySelectorAll('.pubplans-wrapper[data-item="true"]');
    extra.forEach(function (el) {
      var id = (el.dataset.id || '').trim();
      var name = (el.dataset.name || '').trim();
      if (!id || seen[id]) return;
      seen[id] = true;
      var date = (el.dataset.date || '').trim();
      out.push({
        id: id,
        name: name || 'Issue ' + id.slice(-3),
        date: date,
        label: (name || id) + (date ? ' \u2014 ' + date : ''),
        planningStatus: (el.dataset.planningStatus || '').trim(),
      });
    });
    // Sort newest first by name (WLN-110 > WLN-109)
    out.sort(function (a, b) { return b.name.localeCompare(a.name); });
    return out;
  }

  // Assignment map removed — article's own data-newsletter-name/date
  // is the source of truth, not slot wrapper cross-reference.

  // ── Read content slots for a given section + pubplan from DOM ──
  // Returns array of {code, articleId, articleTitle, catId, catLabel, customerId, customerName}
  // Excludes category slots (those containing "cat")
  function readContentSlots(sectionCode, pubplanId) {
    var sc = sectionCode.toLowerCase();
    var slots = [];
    var items = document.querySelectorAll('.pubplan-slot-wrapper[data-pubplan-id="' + pubplanId + '"]');
    items.forEach(function (el) {
      var d = el.dataset;
      if ((d.sectionCode || '').toLowerCase() !== sc) return;
      var code = (d.slotCode || '').toLowerCase();
      // Skip category slots
      if (code.indexOf('cat') !== -1) return;
      slots.push({
        code: code,
        label: code.toUpperCase().replace('-', '-'), // fa-1 → FA-1 display
        articleId: (d.articleId || '').trim() || null,
        articleTitle: (d.articleTitle || '').trim() || null,
        catId: (d.catId || '').trim() || null,
        catLabel: (d.catLabel || '').trim() || null,
        customerId: (d.customerId || '').trim() || null,
        customerName: (d.customerName || '').trim() || null,
        sectionId: (d.sectionId || '').trim() || null,
        titleadminId: (d.titleadminId || '').trim() || null,
      });
    });
    // Sort numerically
    slots.sort(function (a, b) {
      var numA = parseInt(a.code.split('-')[1], 10) || 0;
      var numB = parseInt(b.code.split('-')[1], 10) || 0;
      return numA - numB;
    });
    return slots;
  }

  // ══════════════════════════════════════════════
  // STATE
  // ══════════════════════════════════════════════

  var MNLS_SECTIONS = {};  // populated on init
  var PRODUCTS = [];
  var CUSTOMERS = [];
  var ALL_ITEMS = [];      // combined articles + ads

  // ── v1.0.44: webhook article paging ──
  var LIST_WEBHOOK = (window.TA_CONFIG && window.TA_CONFIG.makeListAssets) || '';
  var TA_ITEM_ID   = (window.TA_CONFIG && window.TA_CONFIG.taItemId) || '';
  // v1.0.83: ix-asset-list Worker base URL (TA_CONFIG.assetListUrl). When set,
  // every tab loads from it; Scenario 121 is used only when it is absent.
  var ASSET_LIST_URL = (window.TA_CONFIG && window.TA_CONFIG.assetListUrl) || '';
  // The header Refresh sets #content-library before reloading, so a
  // refresh asks the Worker to skip its 60-second cache.
  var FRESH_ON_LOAD  = window.location.hash === '#content-library';
  var PAGE_SIZE    = 100;
  // v1.0.45: per-type paging state.
  var paging = {
    articles:   { offset: 0, total: null, loading: false, done: false },
    ads:        { offset: 0, total: null, loading: false, done: false },
    events:     { offset: 0, total: null, loading: false, done: false },
    realestate: { offset: 0, total: null, loading: false, done: false }
  };
  // CL tab name → webhook assetType param.
  var LIST_TYPE_PARAM = { articles:'article', ads:'ad', events:'event', realestate:'realestate' };
  var PUBPLANS = [];

  // v1.0.58: HC-CL-UNPLACED — high sentinel position for library-origin planning
  // rows. A block dropped from the Asset Library has no real sequence position yet;
  // it lands at UNPLACED_BASE + i so it groups at the far end of the PubPlan as
  // "unplaced / to-do". The IPP Layout view's Unassigned column (IPP-Scoping D2)
  // is the intended display home (filter position>=UNPLACED_BASE) — follow-on IPP
  // work, NOT built here. Hardcoded numeric chosen far above any real block count;
  // retirement condition: replace with an explicit "unplaced" signal field on
  // NL-BLOCKS if/when the schema gains one. Logged in INBXIFY-Hardcoding-Tracker.
  var UNPLACED_BASE = 9000;

  var S = {
    view: 'live',          // v1.0.97 live | drafts
    draftIssue: null,      // v1.0.97 the print issue openDrafts picked, handed to IxDrafts once
    mainTab: 'articles',   // articles | ads | events | realestate
    q: '',                 // v1.0.33 search query (per current tab)
    subTab: 'all',         // all | FA | TS | etc.
    contentStatus: 'all',  // all | draft | live
    assignStatus: 'all', // v1.0.67: default ALL (was 'unassigned' since v1.0.58)
                                 // assignment — the to-do set. all | assigned |
                                 // available | unassigned
    customerFilter: 'all',     // v1.0.46
    newsletterFilter: 'all',   // v1.0.46
    pubplanFilter: 'all',      // v1.0.46
    productFilter: 'all',      // v1.0.46 (separated from subTab)
    sortBy: 'date',   // v1.0.39: newest first by default        // name | customer | date
    sortDir: 'desc',  // v1.0.59: asc | desc — toggled by clicking a column header
    selected: {},     // v1.0.59: mass-delete selection set — rowId -> true (filtered scope)
    editingId: null,       // which row's drawer is OPEN (one at a time)
    edit: {},              // open drawer's working selection { pubplan, blockType }
    armed: {},             // v1.0.47: batch — rowId -> { pubplan, blockType } committed but unsaved
    saving: false,         // v1.0.47: batch save in flight
    showFilters: false,    // v1.0.47: filter bar hidden by default (#2), toggled by filter icon (#1)
    viewingId: null,       // Article detail modal
    // v1.0.83
    showArchived: false,   // Archived rows hidden by default, every type
    showPast: false,       // past events hidden by default
    allTitles: false,      // current TITLE only unless switched
    adsOpen: {},           // Ads: customer key -> expanded
    lastSel: null,         // anchor for Shift-click range select
    _visibleOrder: [],     // row ids in on-screen order (range select)
    _hidden: {},           // counts hidden by the defaults above
  };

  // v1.0.47: block-type roster per asset type (PICK-TARGET, UI side).
  // Article = real choice (FA/TS/BL); Event/RE = single, locked.
  // Ads are OUT of Library scope (handled in PubPlan grid).
  function blockTypesForCollection(coll) {
    if (coll === 'articles') return ['FA', 'TS', 'BL'];
    if (coll === 'events')   return ['EV'];
    if (coll === 'realestate' || coll === 're') return ['RE'];
    return [];
  }
  function blockTypeHash(code) {
    var bt = (window.TA_CONFIG && window.TA_CONFIG.optionIds && window.TA_CONFIG.optionIds.blockType) || {};
    return bt[code] || '';
  }
  // assetType param + ref field for the 124 payload, by collection.
  function assetTypeFor(coll) {
    if (coll === 'articles') return 'article';
    if (coll === 'events')   return 'event';
    if (coll === 'realestate' || coll === 're') return 're';
    return '';
  }

  // ══════════════════════════════════════════════
  // HELPERS
  // ══════════════════════════════════════════════

  function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  // v1.0.78: "WLN-120A — September 6, 2026" → "WLN-120A". Splits only on a
  // SPACED dash, so the hyphen inside the code itself is never touched.
  function ppCode(label) {
    return String(label || '').split(/\s+[\u2014\u2013-]\s+/)[0].trim();
  }

  function mnlsForTab(tab) {
    var out = [];
    var targetCollection = tab === 'articles' ? 'articles' : 'ads';
    Object.keys(MNLS_SECTIONS).forEach(function (key) {
      var m = MNLS_SECTIONS[key];
      if (m.collection === targetCollection) out.push(m);
    });
    return out;
  }

  // Find MNLS section for a given item by looking up its product's mnlsId
  function findMnlsForItem(item) {
    // If item has a direct abbr, use it
    if (item.mnlsAbbr && MNLS_SECTIONS[item.mnlsAbbr]) return MNLS_SECTIONS[item.mnlsAbbr];
    // Otherwise look up via product
    if (item.productId) {
      var prod = PRODUCTS.find(function (p) { return p.id === item.productId; });
      if (prod && MNLS_SECTIONS[prod.mnlsId]) return MNLS_SECTIONS[prod.mnlsId];
    }
    // Fallback: match by group name
    return Object.values(MNLS_SECTIONS).find(function (m) { return m.label === item.mnlsGroup; }) || null;
  }

  function itemsForTab(tab) {
    // v1.0.33: tab name === collection name for all 4 types.
    var targetCollection = tab;
    return ALL_ITEMS.filter(function (i) { return i.collection === targetCollection; });
  }

  function getFiltered() {
    var items = itemsForTab(S.mainTab);

    // v1.0.83: defaults that hide rows, counted so the list can say so.
    var hid = { archived: 0, past: 0, otherTitles: 0 };
    items = items.filter(function (i) {
      if (!S.allTitles && TA_ITEM_ID && i.titles && i.titles.length &&
          i.titles.indexOf(TA_ITEM_ID) === -1) { hid.otherTitles++; return false; }
      if (!S.showArchived && i.archived) { hid.archived++; return false; }
      if (i.collection === 'events' && !S.showPast && isPastEvent(i)) { hid.past++; return false; }
      return true;
    });
    S._hidden = hid;

    // Sub-tab filter by MNLS abbreviation
    if (S.subTab !== 'all') {
      items = items.filter(function (i) {
        var m = findMnlsForItem(i);
        return m && m.id === S.subTab;
      });
    }

    // Content status
    if (S.contentStatus !== 'all') {
      items = items.filter(function (i) { return i.status === S.contentStatus; });
    }

    // Assignment status
    // Articles: assigned = has newsletterId (used in a newsletter)
    // Ads: assigned = has pubplanId and slot
    if (S.assignStatus === 'assigned') {
      items = items.filter(function (i) {
        return i.collection === 'articles' ? !!i.newsletterId : (i.pubplanId && i.slot);
      });
    } else if (S.assignStatus === 'available') {
      items = items.filter(function (i) {
        return i.collection === 'articles' ? !i.newsletterId : (!i.pubplanId || !i.slot);
      });
    } else if (S.assignStatus === 'unassigned') {
      // v1.0.58: the to-do set — NOT yet on a PubPlan and NOT in a newsletter.
      // (An armed-but-unsaved row stays visible so the operator sees their
      // in-progress pick; it drops out only after Save flips item.pubplanId.)
      items = items.filter(function (i) {
        if (i.collection === 'articles') return !i.pubplanId && !i.newsletterId;
        return !i.pubplanId; // events/RE: unplaced = no pubplan
      });
    }

    // v1.0.46: Product filter
    if (S.productFilter && S.productFilter !== 'all') {
      items = items.filter(function (i) { return i.productId === S.productFilter; });
    }
    // v1.0.46: Customer filter
    if (S.customerFilter && S.customerFilter !== 'all') {
      items = items.filter(function (i) { return i.customerId === S.customerFilter; });
    }
    // v1.0.46: Newsletter filter
    if (S.newsletterFilter && S.newsletterFilter !== 'all') {
      items = items.filter(function (i) { return i.newsletterId === S.newsletterFilter; });
    }
    // v1.0.46: Pub Plan filter
    if (S.pubplanFilter && S.pubplanFilter !== 'all') {
      // v1.0.78: was i.pubplanId — the FIRST placement only, so an asset
      // in three plans was findable under one of them.
      items = items.filter(function (i) {
        if (i.pubplanId === S.pubplanFilter) return true;
        return (i.placements || []).some(function (r) { return r.pubplanId === S.pubplanFilter; });
      });
    }

    // v1.0.33: search filter — name + customer name, case-insensitive.
    if (S.q && S.q.trim()) {
      var q = S.q.trim().toLowerCase();
      items = items.filter(function (i) {
        return ((i.name || '').toLowerCase().indexOf(q) !== -1) ||
               ((i.customerName || '').toLowerCase().indexOf(q) !== -1) ||
               ((i.customerNameText || '').toLowerCase().indexOf(q) !== -1) ||
               ((i.mls || '').toLowerCase().indexOf(q) !== -1);
      });
    }

    // Sort — v1.0.59: direction-aware. Base comparator yields ascending order;
    // sortDir flips it. PubPlan + Newsletter columns now sortable too.
    var dir = (S.sortDir === 'asc') ? 1 : -1;
    items.sort(function (a, b) {
      var cmp = 0;
      if (S.sortBy === 'name') {
        cmp = (a.name || '').localeCompare(b.name || '');
      } else if (S.sortBy === 'customer') {
        cmp = (a.customerName || '\uffff').localeCompare(b.customerName || '\uffff');
      } else if (S.sortBy === 'pubplan') {
        cmp = (a.pubplanName || '\uffff').localeCompare(b.pubplanName || '\uffff');
      } else if (S.sortBy === 'newsletter') {
        cmp = (a.newsletterName || '\uffff').localeCompare(b.newsletterName || '\uffff');
      } else if (S.sortBy === 'eventdate') {
        // v1.0.83: by the event's own date; undated events sink.
        var ea = eventLastDay(a) || '0000', eb = eventLastDay(b) || '0000';
        cmp = ea < eb ? -1 : ea > eb ? 1 : 0;
      } else if (S.sortBy === 'price') {
        var pa = (a.hidePrice || a.price == null) ? -Infinity : a.price;
        var pb = (b.hidePrice || b.price == null) ? -Infinity : b.price;
        cmp = pa === pb ? 0 : (pa < pb ? -1 : 1);
      } else if (S.sortBy === 'date') {
        // dates are human strings ("May 31, 2026") — parse to timestamp; missing
        // sinks to bottom. Ascending base = oldest first; dir flips to newest.
        var ta = a.created ? Date.parse(a.created) : NaN;
        var tb = b.created ? Date.parse(b.created) : NaN;
        var va = isNaN(ta) ? -Infinity : ta;
        var vb = isNaN(tb) ? -Infinity : tb;
        cmp = va - vb;
      }
      return cmp * dir;
    });

    return items;
  }

  // getAssignedSlots removed — replaced by readContentSlots() which reads
  // slot occupancy directly from the DOM (articleId on each slot wrapper)

  // ══════════════════════════════════════════════
  // ACTIONS
  // ══════════════════════════════════════════════

  function setMain(tab) { if (tab === 'ads') return; S.mainTab = tab; S.subTab = 'all'; S.q = ''; S.editingId = null; if (RAIL_MODE) railPlace(tab); render(); ensureLoaded(tab); clTell(); }
  function clTell() { try { document.dispatchEvent(new CustomEvent('cl:type', { detail: { type: S.mainTab } })); } catch (e) {} }   // v1.0.96   // v1.0.90: ads is ta-admaker's; the root follows the type
  // v1.0.33: search setter. Preserve focus/caret across re-render by NOT
  // re-rendering the input itself (see render: input keeps its value via DOM).
  function setQ(val) { S.q = val || ''; render(); }
  function setSub(val) { S.subTab = val; S.editingId = null; render(); }
  function setCS(val) { S.contentStatus = val; render(); }
  function setAS(val) { S.assignStatus = val; render(); }
  function setSort(val) { S.sortBy = val; render(); }

  // v1.0.59: column-header sort. Clicking a header sets that column as the sort
  // key; clicking the SAME header again flips asc/desc. New column starts asc
  // (date defaults desc since "newest first" is the natural reading).
  function sortBy(key) {
    if (S.sortBy === key) {
      S.sortDir = (S.sortDir === 'asc') ? 'desc' : 'asc';
    } else {
      S.sortBy = key;
      S.sortDir = (key === 'date') ? 'desc' : 'asc';
    }
    render();
  }

  // v1.0.59: mass-delete selection (filtered scope). toggleSelect flips one row;
  // toggleSelectAll checks/unchecks every CURRENTLY-FILTERED row (never the hidden
  // graveyard); clearSelection empties the set. Delete is a STUB pending the
  // destructive-write build.
  // v1.0.83: Shift-click selects the range from the last clicked row to
  // this one, in on-screen order. Cmd/Ctrl-click and plain click toggle
  // one row (a checkbox list is already multi-select).
  function toggleSelect(id, ev) {
    var ord = S._visibleOrder || [];
    if (ev && ev.shiftKey && S.lastSel && ord.indexOf(S.lastSel) !== -1 && ord.indexOf(id) !== -1) {
      var a = ord.indexOf(S.lastSel), b = ord.indexOf(id);
      var lo = Math.min(a, b), hi = Math.max(a, b);
      for (var k = lo; k <= hi; k++) S.selected[ord[k]] = true;
    } else {
      if (S.selected[id]) delete S.selected[id]; else S.selected[id] = true;
    }
    S.lastSel = id;
    render();
  }
  function toggleSelectAll() {
    var visible = getFiltered();
    var allSelected = visible.length > 0 && visible.every(function (i) { return S.selected[i.id]; });
    S.selected = {};
    if (!allSelected) visible.forEach(function (i) { S.selected[i.id] = true; });
    render();
  }
  function clearSelection() { S.selected = {}; render(); }
  function deleteSelected() {
    var ids = Object.keys(S.selected);
    if (!ids.length) return;
    // STUB — destructive write deferred to its own focused build (Make scenario +
    // confirm). For now: log + toast so the flow is visible end-to-end.
    console.log('[ASSET-LIBRARY] Mass-delete STUB — would delete', ids.length, 'assets:', ids);
    studioToast('Delete not yet wired — ' + ids.length + ' selected (stub)', true);
  }

  // v1.0.47: open a row's drawer. Pre-load any armed selection so re-opening
  // shows what the operator already chose (persistence rule).
  function startEdit(id) {
    var item = ALL_ITEMS.find(function (i) { return i.id === id; });
    if (!item) return;
    if (assetTypeFor(item.collection) === '') return;  // Article/Event/RE only
    S.editingId = id;
    var armed = S.armed[id];
    // v1.0.58: loose stage — only a PubPlan is chosen here; no block-type.
    S.edit = armed ? { pubplan: armed.pubplan } : { pubplan: '' };
    render();
  }

  // v1.0.47: close the drawer WITHOUT discarding an armed selection.
  function cancelEdit() {
    S.editingId = null;
    S.edit = {};
    render();
  }

  // v1.0.47: commit the open drawer's selection into the batch (armed) set,
  // then close the drawer. Nothing is written until batch Save.
  function commitEdit() {
    var id = S.editingId;
    if (!id) return;
    if (!S.edit.pubplan) return;        // v1.0.58: PubPlan is the only requirement
    S.armed[id] = { pubplan: S.edit.pubplan };
    S.editingId = null;
    S.edit = {};
    render();
  }

  // v1.0.47: remove one row from the batch (its inline "cancel").
  function disarm(id) {
    delete S.armed[id];
    render();
  }

  // v1.0.47: clear the entire batch (tray "Cancel all").
  function cancelAll() {
    S.armed = {};
    S.editingId = null;
    S.edit = {};
    render();
  }

  // v1.0.88 — the Scenario 124 batch helpers (BATCH WRITE CONTRACT, v1.0.47 to v1.0.85) are deleted; Assign has
  // written through ix-content POST /nl-blocks/batch since v1.0.86.

  // NL-BLOCKS reference slug per asset type. One computed key per op
  // rather than all four with three empty strings (an empty string is not
  // a valid ItemRef and fails the create). Keys are assetTypeFor()'s
  // return values. Ads are absent on purpose: startEdit already refuses
  // them, matching the board.
  var ASSET_FIELD = {
    article: 'asset-article',
    event:   'asset-event',
    re:      'asset-re'
  };
  // Sent alongside assetField to mirror the board's payload exactly.
  // v1.0.82: renamed from ASSET_TYPE_PARAM, which collided with the list map.
  var PLAN_TYPE_PARAM = { article: 'article', event: 'event', re: 'realestate' };

  // Mixed results are a FAILURE, not a partial success. The operator
  // pressed one button; if six of eight landed, the plan is in a state
  // they did not ask for and must see.
  function toastBatch(r, verb, whenClean) {
    if (!r.fail.length) { studioToast(whenClean); return true; }
    var names = r.fail.map(function (f) { return '\u201c' + f.label + '\u201d (' + f.why + ')'; });
    if (!r.pass.length) studioToast('Nothing was ' + verb + '. ' + names.join('; '), true);
    else studioToast(r.pass.length + ' ' + verb + ', but ' + r.fail.length +
                     ' failed: ' + names.join('; '), true);
    return false;
  }

  // ── BATCH SAVE — one call, N honest results ────────────────────
  // v1.0.75: was a per-row fan-out sending op=save with flat params to
  // a scenario that expects a batch and no longer has a "save" route.
  // Every armed row now becomes one op in a single create batch, and a
  // row goes green only after 124 echoes back what Webflow stored.
  function saveBatch() {
    var ids = Object.keys(S.armed);
    if (!ids.length || S.saving) return;
    // v1.0.86 — Assign goes through ix-content POST /nl-blocks/batch (was Scenario 124).
    var base = clContentUrl(), boardUrl = clPlanBoardUrl();
    if (!base || !TA_ITEM_ID) {
      studioToast('Save failed — TA_CONFIG.contentUrl (ix-content) or TA_CONFIG.taItemId is not set. Nothing was sent.', true);
      render(); return;
    }
    if (!boardUrl) {
      studioToast('Save failed — TA_CONFIG.planList (the Data Worker) is not set, so the plan’s fields cannot be read. Nothing was sent.', true);
      render(); return;
    }

    var rows = [];
    ids.forEach(function (id) {
      var item = ALL_ITEMS.find(function (i) { return i.id === id; });
      var sel  = S.armed[id];
      if (!item || !sel) { delete S.armed[id]; return; }
      var kind  = assetTypeFor(item.collection);
      var field = ASSET_FIELD[kind];
      if (!field) {
        console.warn('[ASSET-LIBRARY] no NL-BLOCKS ref slug for', item.collection, '— skipping', item.name);
        return;
      }
      rows.push({ id: id, item: item, sel: sel, kind: kind, field: field });
    });
    if (!rows.length) { render(); return; }

    S.saving = true;
    render();
    studioToast('Saving ' + rows.length + ' assignment' + (rows.length > 1 ? 's' : '') + '…');

    var pids = [];
    rows.forEach(function (r) { if (pids.indexOf(r.sel.pubplan) < 0) pids.push(r.sel.pubplan); });
    var sent = [];

    Promise.all(pids.map(clReadBoard)).then(function (boards) {
      var byPid = {};
      boards.forEach(function (b, k) { byPid[pids[k]] = b; });
      var ops = [], tail = [], refused = [], nextPos = {}, st = {};
      rows.forEach(function (r) {
        var pid = r.sel.pubplan, b = byPid[pid] || {}, bf = b.blockFields || {};
        var plan = PUBPLANS.find(function (p) { return p.id === pid; });
        var pname = (plan && plan.name) || (b.plan && b.plan.name) || pid;
        var at = ((b.writeIds || {}).assetType || {})[r.kind];
        if (b.plan && b.plan.locked) { refused.push('\u201c' + r.item.name + '\u201d (' + pname + ' is locked)'); return; }
        if (!at) { refused.push('\u201c' + r.item.name + '\u201d (the plan data has no option id for ' + r.kind + ' blocks)'); return; }
        if (!(bf.plan && bf.name && bf.slotKey && bf.position && bf.assetType)) { refused.push('\u201c' + r.item.name + '\u201d (the plan data does not name the fields a new block needs)'); return; }
        r.pname = pname;
        if (r.kind === 'article') {
          // v1.0.88 — into the plan's next open article slot, or a new one (the Allocator's placeTile)
          var ps = st[pid] || (st[pid] = { taken: {}, usedPos: {}, adds: 0 });
          var inTile = clArticleSlots(b).filter(function (s) { return s.asset && s.asset.id === r.item.id; })[0];
          if (inTile) { refused.push('\u201c' + r.item.name + '\u201d (already in ' + pname + ' \u00b7 article tile ' + clTileNo(b, inTile.id) + ')'); return; }
          if (ps.taken['art:' + r.item.id]) { refused.push('\u201c' + r.item.name + '\u201d (picked twice for ' + pname + ')'); return; }
          var looseRow = (b.loose || []).filter(function (l) { return l.asset && l.asset.kind === 'article' && l.asset.id === r.item.id; })[0];
          if (looseRow && !Number.isInteger(looseRow.version)) { refused.push('\u201c' + r.item.name + '\u201d (its old loose row on ' + pname + ' carries no version, so ix-content cannot check it; reload and try again)'); return; }
          var slot = clOpenArticleSlot(b, ps.taken);
          if (slot) {
            if (!Number.isInteger(slot.version)) { refused.push('\u201c' + r.item.name + '\u201d (the open tile on ' + pname + ' carries no version, so ix-content cannot check it; reload and try again)'); return; }
            var uf = {}; uf[r.field] = r.item.id;
            ps.taken[slot.id] = 1;
            r.where = 'article tile ' + clTileNo(b, slot.id);
            ops.push({ op: 'update', id: slot.id, version: slot.version, fields: uf, _row: sent.length });
          } else {
            var npos = clNewArticlePosition(b, ps.usedPos), cf = {};
            ps.usedPos[npos] = 1; ps.adds++;
            cf[bf.plan] = pid;
            cf[bf.name] = ((b.plan && b.plan.name) || pname || 'Plan') + '-b' + npos;
            cf[bf.slotKey] = 'slot-' + npos;
            cf[bf.position] = npos;
            cf[bf.assetType] = at;
            cf[r.field] = r.item.id;
            r.where = 'article tile ' + (clArticleSlots(b).length + ps.adds) + ' (added)';
            ops.push({ op: 'create', fields: cf, _row: sent.length });
          }
          ps.taken['art:' + r.item.id] = 1;
          if (looseRow) tail.push({ op: 'delete', id: looseRow.id, version: looseRow.version, _row: sent.length, _loose: true });
          sent.push(r);
          return;
        }
        // Events and Real Estate: recorded on the plan as a loose row (S12 seed §1.2); the Picker places them.
        if (nextPos[pid] === undefined) nextPos[pid] = clNextLoosePos(b);
        var pos = nextPos[pid]++;
        var f = {};
        f[bf.plan] = pid;
        f[bf.name] = plan ? (plan.label + ' · ' + r.item.name) : r.item.name;
        f[bf.slotKey] = 'slot-' + pos;
        f[bf.position] = pos;
        f[bf.assetType] = at;
        f[r.field] = r.item.id;
        r.where = '';
        ops.push({ op: 'create', fields: f, _row: sent.length });
        sent.push(r);
      });
      if (refused.length) throw new Error('Nothing was assigned: ' + refused.join('; ') + '. Nothing was sent.');
      ops = ops.concat(tail);   // a loose row goes after every fill, so a refused fill stops it

      // v1.0.89: the Scenario 104 op=edit stamp is deleted (it failed on every Save and nothing reads it).

      return clNlbBatch(ops).then(function (outs) {
        // one result per record: its fill or create decides; a loose row left behind is said, not failed
        var res = { pass: [], fail: [], left: [] };
        ops.forEach(function (o, i) {
          var r = sent[o._row], out = outs[i] || { ok: false, why: 'no result came back' };
          if (!r) return;
          if (o._loose) { if (!out.ok) res.left.push('\u201c' + r.item.name + '\u201d is in its tile, but its old loose row on ' + r.pname + ' is still there (' + out.why + ')'); return; }
          if (out.ok) res.pass.push({ i: o._row, label: r.item.name, id: out.id });
          else res.fail.push({ i: o._row, label: r.item.name, why: out.why });
        });
        return res;
      });
    }).then(function (res) {
      S.saving = false;
      var lines = res.pass.map(function (pRow) {
        var r = sent[pRow.i]; if (!r) return '';
        return r.kind === 'article' ? '\u201c' + r.item.name + '\u201d is in ' + r.pname + ' \u00b7 ' + r.where + '.'
          : '\u201c' + r.item.name + '\u201d is on ' + r.pname + ', waiting to be placed on the Editorial Picker.';   // HC-P-CL88-1
      }).filter(Boolean);
      var clean = toastBatch(res, 'assigned', lines.join(' ') || 'Assigned \u2713');
      if (clean && res.left.length) { studioToast(lines.join(' ') + ' ' + res.left.join('; ') + '.', true); clean = false; }
      // Flip ONLY the rows ix-content confirmed. A failed row stays armed.
      res.pass.forEach(function (pRow) {
        var r = sent[pRow.i];
        if (!r) return;
        r.item.pubplanId = r.sel.pubplan;
        var pp = PUBPLANS.find(function (p) { return p.id === r.sel.pubplan; });
        if (pp) r.item.pubplanName = pp.label;
        delete S.armed[r.id];
      });
      if (clean) {
        window.location.hash = _clHash();
        setTimeout(function () { window.location.reload(); }, 2500);   // v1.0.88: time to read where each went
      } else {
        render();
      }
    }).catch(function (err) {
      // Refused before sending, or no readable answer: nothing flips, nothing disarms.
      S.saving = false;
      console.error('[ASSET-LIBRARY] assign:', err);
      studioToast((err && err.message) || 'Could not confirm the save. Reload and check before assuming it landed.', true);
      render();
    });
  }

  // v1.0.87 — every plan of the title from the Data Worker's /plans (TA_CONFIG.planList), merged into PUBPLANS.
  function clPlanDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || ''));
    if (!m) return String(v || '');
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  function loadWorkerPlans() {
    var u = (window.TA_CONFIG && typeof window.TA_CONFIG.planList === 'string') ? window.TA_CONFIG.planList : '';
    if (!u || !TA_ITEM_ID) { console.warn('[ASSET-LIBRARY] TA_CONFIG.planList or taItemId is missing \u2014 plans come from the page lists only.'); return; }
    fetch(u + (u.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(TA_ITEM_ID), { credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('the Data Worker answered HTTP ' + r.status));
        var byId = {};
        PUBPLANS.forEach(function (p) { byId[p.id] = p; });
        var added = 0;
        (j.plans || []).forEach(function (w) {
          if (!w || !w.id) return;
          var name = String(w.name || '').trim() || ('Issue ' + w.id.slice(-3));
          var date = clPlanDate(w.date);
          var p = byId[w.id];
          if (!p) { p = { id: w.id, planningStatus: '' }; PUBPLANS.push(p); byId[w.id] = p; added++; }
          p.name = name; p.date = w.date || p.date || ''; p.label = name + (date ? ' \u2014 ' + date : '');
          p.fromWorker = true; p.open = w.open; p.locked = !!w.locked;
        });
        PUBPLANS.sort(function (a, b) { return String(b.name || '').localeCompare(String(a.name || '')); });
        console.log('[ASSET-LIBRARY v' + CL_VERSION + '] plans from the Data Worker: ' + (j.plans || []).length + ' (' + added + ' not on the page lists)');
        applyNlbAssignments(ALL_ITEMS);
        render();
      }); })
      .catch(function (e) { console.warn('[ASSET-LIBRARY] plans from the Data Worker failed (' + ((e && e.message) || e) + '); the page lists stand.'); });
  }

  // v1.0.86 — the Data Worker's /plan-board, from TA_CONFIG.planList (…/plans), as the Allocator reads it.
  function clPlanBoardUrl() {
    var u = (window.TA_CONFIG && typeof window.TA_CONFIG.planList === 'string') ? window.TA_CONFIG.planList : '';
    return /\/plans(\?|$)/.test(u) ? u.replace(/\/plans(\?.*)?$/, '/plan-board') : '';
  }
  function clReadBoard(pid) {
    return fetch(clPlanBoardUrl() + '?planId=' + encodeURIComponent(pid) + '&fresh=1', { credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) throw new Error('The plan could not be read: ' + ((j && j.error) || ('the Data Worker answered HTTP ' + r.status)) + '. Nothing was sent.');
        return j;
      }); });
  }
  // The next free position from UNPLACED_BASE up on this plan (slots and loose rows).
  function clNextLoosePos(board) {
    var max = UNPLACED_BASE - 1;
    [].concat(board.slots || [], board.loose || []).forEach(function (s) {
      var p = Number(s && s.position);
      if (isFinite(p) && p > max) max = p;
    });
    return Math.max(max + 1, UNPLACED_BASE);
  }
  // v1.0.88 — the Allocator's rule (ta-cadence-board v0.7.37 openArticleSlot, newArticlePosition, articleSlots):
  // the plan's article slots (not lists, not loose rows) in position order; a tile's number is its place in that order.
  function clArticleSlots(board) {
    var from = Number(board.loosePositionFrom) || UNPLACED_BASE;
    return (board.slots || []).filter(function (s) {
      return s.assetType === 'article' && !s.list && Number(s.position) < from;
    }).sort(function (a, b) { return Number(a.position) - Number(b.position); });
  }
  function clTileNo(board, slotId) {
    var a = clArticleSlots(board);
    for (var i = 0; i < a.length; i++) if (a[i].id === slotId) return i + 1;
    return a.length + 1;
  }
  // The lowest-position open article slot: no article, print item, note or list. `taken` = slots this Save fills.
  function clOpenArticleSlot(board, taken) {
    var best = null;
    clArticleSlots(board).forEach(function (s) {
      if (s.asset || s.allocation || s.note || Number(s.listCount) > 0 || taken[s.id]) return;
      if (!best) best = s;
    });
    return best;
  }
  // After the last article slot (else the last slot), skipping positions in use; `addsNow` = positions this Save adds.
  function clNewArticlePosition(board, addsNow) {
    var used = {}, last = 0, maxAll = 0;
    (board.slots || []).forEach(function (s) { used[s.position] = 1; if (s.position > maxAll) maxAll = s.position; if (s.assetType === 'article' && s.position > last) last = s.position; });
    (board.loose || []).forEach(function (l) { used[l.position] = 1; });
    Object.keys(addsNow || {}).forEach(function (p) { p = Number(p); used[p] = 1; if (p > last) last = p; });
    var p = Math.floor(last || maxAll) + 1;
    while (used[p]) p++;
    return p;
  }
  // POST /nl-blocks/batch. Resolves one { ok, why, id } per op, in order (the _row / _loose tags are not sent).
  // TOAST-TRUTH: a create or update counts only when the row ix-content stored holds every field sent; a delete
  // only when ix-content says the row is gone.
  function clNlbBatch(ops) {
    var wire = ops.map(function (o) { var w = { op: o.op }; if (o.id) w.id = o.id; if (o.version != null) w.version = o.version; if (o.fields) w.fields = o.fields; return w; });
    return clMemberToken().then(function (token) {
      return fetch(clContentUrl() + '/nl-blocks/batch', {
        method: 'POST', credentials: 'omit',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ taId: TA_ITEM_ID, ops: wire }),
        ixLabel: 'Assign to plan'
      });
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!j) throw new Error('ix-content answered HTTP ' + r.status + ' with no reply. Reload and check before assuming it landed.');
        var outs = [];
        (Array.isArray(j.results) ? j.results : []).forEach(function (res) {
          var i = Number(res.i), o = ops[i];
          if (!o) return;
          if (res.error || res.ok === false) { outs[i] = { ok: false, why: res.stale ? 'the plan changed since it was read; reload and try again' : (res.error || j.error || 'not saved') }; return; }
          if (o.op === 'delete') { outs[i] = res.deleted === true ? { ok: true } : { ok: false, why: 'the row was not deleted' }; return; }
          var got = (res.row && res.row.fields) || null, bad = [];
          if (!got) bad.push('no row came back');
          else Object.keys(o.fields).forEach(function (k) {
            var a = o.fields[k], b = got[k];
            if (typeof a === 'number' ? Number(b) !== a : String(b == null ? '' : b) !== String(a)) bad.push(k);
          });
          outs[i] = bad.length ? { ok: false, why: 'did not store ' + bad.join(', ') } : { ok: true, id: res.id || (res.row && res.row.id) || o.id || '' };
        });
        ops.forEach(function (o, i) { if (!outs[i]) outs[i] = { ok: false, why: j.error || ('ix-content answered HTTP ' + r.status + ' with no result for it') }; });
        return outs;
      });
    });
  }

  // v1.0.47: minimal toast (reuses studio-toast if present on the page).
  function studioToast(msg, isErr) {
    try {
      if (window.studioToast) { window.studioToast(msg, isErr); return; }
    } catch (e) {}
    console.log('[ASSET-LIBRARY]', msg);
  }

  // v1.0.89: _legacy_saveEdit (retired v1.0.47, never called) is deleted.


  function setEditField(key, val) {
    S.edit[key] = val;
    render();
  }

  function openView(id) {
    // v1.0.32 — open the Asset Workbench (detail/in-situ surface) instead
    // of the old inline detail modal. Maps the item's collection to the
    // Workbench assetType. Falls back to the legacy modal if the Workbench
    // script isn't loaded.
    var item = ALL_ITEMS.find(function (i) { return i.id === id; });
    if (item && item.isDraft) {   // v1.0.100: a Draft in Webflow is not done, so it has no preview
      if (typeof studioToast === 'function') studioToast('This is a Draft in Webflow, so it has no preview.', true);
      return;
    }
    var coll = item ? item.collection : 'articles';
    var typeMap = {
      articles:    'article',
      ads:         'ad',
      events:      'event',
      'real-estate':'realestate',
      realestate:  'realestate'
    };
    var assetType = typeMap[coll] || 'article';
    if (window.InbxAssetWorkbench && typeof window.InbxAssetWorkbench.open === 'function') {
      window.InbxAssetWorkbench.open({ assetType: assetType, assetId: id });
      return;
    }
    // v1.0.65: legacy inline modal DELETED. If the Workbench isn't loaded, surface
    // it instead of dropping to the stale modal — never show the old fiction fields.
    console.warn('[ASSET-LIBRARY] Asset Workbench not loaded — View unavailable');
    if (typeof studioToast === 'function') studioToast('Viewer not available on this page', true);
  }

  // v1.0.83: Edit opens the asset form for every type. ta-asf routes an
  // Article to the new Article form (ta-asf-article) itself; Ads, Events
  // and RE open the ta-asf variant for their type.
  function openEdit(id) {
    var item = ALL_ITEMS.find(function (i) { return i.id === id; });
    if (!item) return;
    var typeMap = { articles: 'article', ads: 'ad', events: 'event', realestate: 'realestate' };
    var assetType = typeMap[item.collection];
    if (!assetType) return;
    if (assetType === 'ad' && window.TaAdMaker && typeof window.TaAdMaker.openAd === 'function') { window.TaAdMaker.openAd(id); return; }   // v1.0.99: Ad Maker (house ads go back to the form there)
    if (window.InbxASF && typeof window.InbxASF.open === 'function') {
      var p = { mode: 'edit', assetType: assetType, assetId: id };
      if (assetType === 'article') p.articleId = id;
      window.InbxASF.open(p);
      return;
    }
    console.warn('[ASSET-LIBRARY] ta-asf not loaded — Edit unavailable');
    studioToast('Editor not available on this page', true);
  }

  function closeView() {
    S.viewingId = null;
    render();
  }

  // v1.0.74 — READ-ONLY state surface. Deliberately getters: a plain
  // object literal would freeze the values at mount and every reader
  // would see 'articles' forever. Consumers: ta-asf v1.5.50+ (return
  // surface on close).
  var CL_VERSION = '1.0.101';
  window.InbxContentLibrary = {
    get mainTab()   { return S.mainTab || ''; },
    get subTab()    { return S.subTab || ''; },
    get query()     { return S.q || ''; },
    get viewingId() { return S.viewingId || null; },
    get view()      { return S.view; },                         // v1.0.97
    openDrafts:     function (o) { openDrafts(o); },            // v1.0.97
    get version()   { return CL_VERSION; }
  };

  // v1.0.97 — Live / Drafts
  function setView(v) {
    v = v === 'drafts' ? 'drafts' : 'live';
    if (v === S.view) return;
    S.view = v; S.editingId = null;
    render(); clTell();
  }
  function openDrafts(o) {
    o = o || {};
    var type = RAIL_TYPES[o.type] ? o.type : 'articles';
    S.view = 'drafts';
    if (o.issue != null) S.draftIssue = String(o.issue);
    var tab = RAIL_MODE && RAIL[type] ? RAIL_TYPES[type].tab : 'ContentLibrary';
    var link = document.querySelector('[data-w-tab="' + tab + '"]');
    if (S.mainTab !== type) setMain(type); else render();
    if (link) setTimeout(function () { link.click(); }, 0);
  }

  // Expose to onclick handlers
  window._clSetMain = setMain;

  /* v1.0.79 — IxTabs.l1() emits data-cl-tab rather than an inline
     onclick, so the strip needs a delegated listener. Bound once on
     document; the mount is replaced wholesale on every render, so a
     mount-scoped listener would die on the first repaint. */
  if (!window.__clTabDelegated) {
    window.__clTabDelegated = true;
    document.addEventListener('click', function (e) {
      var vb = e.target && e.target.closest && e.target.closest('[data-cl-view]');   // v1.0.97
      if (vb) { setView(vb.getAttribute('data-cl-view')); return; }
      var b = e.target && e.target.closest && e.target.closest('[data-cl-tab]');
      if (!b) return;
      var k = b.getAttribute('data-cl-tab');
      if (k) setMain(k);
    });
  }
  window._clSetSub = setSub;
  window._clSetQ = setQ;   // v1.0.33
  window._clSetCS = setCS;
  window._clSetAS = setAS;
  window._clSetSort = setSort;
  window._clSortBy = sortBy;                 // v1.0.59 header click
  window._clToggleSelect = toggleSelect;     // v1.0.59 row checkbox
  window._clToggleSelectAll = toggleSelectAll;
  window._clClearSelection = clearSelection;
  window._clDeleteSelected = deleteSelected;
  function setCustomer(v){ S.customerFilter=v; render(); }
  function setNewsletter(v){ S.newsletterFilter=v; render(); }
  function setPubplan(v){ S.pubplanFilter=v; render(); }
  // v1.0.78: clicking a code in the PubPlan column filters to it; clicking
  // the same one again clears. Toggle, so the gesture undoes itself.
  function togglePubplanFilter(id){
    S.pubplanFilter = (S.pubplanFilter === id) ? 'all' : id;
    render();
  }
  function setProduct(v){ S.productFilter=v; render(); }
  window._clSetCustomer=setCustomer;
  window._clSetNewsletter=setNewsletter;
  window._clSetPubplan=setPubplan;
  window._clPpFilter=togglePubplanFilter;
  window._clSetProduct=setProduct;
  window._clStartEdit = startEdit;
  window._clCancelEdit = cancelEdit;
  window._clCommitEdit = commitEdit;     // v1.0.47: add open drawer to batch
  window._clDisarm = disarm;             // v1.0.47: remove one row from batch
  window._clCancelAll = cancelAll;       // v1.0.47: tray Cancel all
  window._clSaveBatch = saveBatch;       // v1.0.47: tray Save
  /* v1.0.79 — how many filters are actually narrowing the list.
     Every one of these defaults to 'all', so 'not all' is the whole
     test. Drives the gold --changed state on the Filters chip, which
     is the standing signal for "a selection is applied here". Without
     it the strip collapses and the operator has no way to tell a
     filtered list from a short one. */
  function clActiveFilterCount() {
    var keys = ['subTab', 'productFilter', 'customerFilter',
                'newsletterFilter', 'pubplanFilter',
                'contentStatus', 'assignStatus'];
    var n = 0;
    for (var i = 0; i < keys.length; i++) {
      var v = S[keys[i]];
      if (v && v !== 'all') n++;
    }
    // v1.0.83: showing hidden rows is a filter change too.
    if (S.showArchived) n++;
    if (S.showPast && S.mainTab === 'events') n++;
    if (S.allTitles) n++;
    return n;
  }

  window._clToggleFilters = function () { S.showFilters = !S.showFilters; render(); };  // v1.0.47 #1/#2

  // v1.0.85 — create from the library, then read that tab again (fresh).
  var FRESH_TABS = {};
  window._clCreateNew = function () {
    var tab = S.mainTab;
    var assetType = { articles: 'article', ads: 'ad', events: 'event', realestate: 'realestate' }[tab];
    if (!assetType) return;
    if (assetType === 'ad') {   // v1.0.99: a new ad starts in Ad Maker
      if (window.TaAdMaker && typeof window.TaAdMaker.newAd === 'function') window.TaAdMaker.newAd(); else studioToast('Ad Maker is not loaded on this page', true);
      return;
    }
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') {
      studioToast('The asset form is not loaded on this page', true);
      return;
    }
    try { window.InbxASF.open({ mode: 'create', assetType: assetType }); }
    catch (e) { console.error('[ASSET-LIBRARY] InbxASF.open failed', e); studioToast('Could not open the form \u2014 see console', true); return; }
    var seen = false, tries = 0;
    var t = setInterval(function () {
      tries++;
      var open = !!(window.InbxASF.isOpen && window.InbxASF.isOpen());
      if (open) seen = true;
      if ((seen && !open) || tries > 7200) {   // closed, or give up after ~2 hours
        clearInterval(t);
        if (seen) reloadTab(tab);
      }
    }, 1000);
  };
  function reloadTab(tab) {
    if (!ASSET_LIST_URL || !paging[tab]) {   // older source: the header Refresh path
      window.location.hash = _clHash(); window.location.reload(); return;
    }
    ALL_ITEMS = ALL_ITEMS.filter(function (i) { return i.collection !== tab; });
    paging[tab] = { offset: 0, total: null, loading: false, done: false };
    FRESH_TABS[tab] = true;
    loadFromWorker(tab).then(function () { delete FRESH_TABS[tab]; render(); });
  }
  // v1.0.55: trash → future delete-asset process. Stub: no destructive action yet.
  window._clDeleteAsset = function (id) {
    var item = ALL_ITEMS.find(function (i) { return i.id === id; });
    studioToast('Delete asset is coming soon — ' + (item ? item.name : id) + ' not deleted.');
    console.log('[ASSET-LIBRARY] delete-asset requested (stub, no-op):', id);
  };
  window._clSetEd = setEditField;
  window._clOpenView = openView;
  window._clOpenEdit = openEdit;                                             // v1.0.83
  window._clShowArchived = function (v) { S.showArchived = !!v; render(); };  // v1.0.83
  window._clShowPast = function (v) { S.showPast = !!v; render(); };          // v1.0.83
  window._clAllTitles = function (v) { S.allTitles = !!v; render(); };        // v1.0.83
  window._clToggleGroup = function (key) {                                    // v1.0.83 Ads
    if (S.adsOpen[key]) delete S.adsOpen[key]; else S.adsOpen[key] = true;
    render();
  };
  window._clRetry = function () {                                             // v1.0.83
    var pg = paging[S.mainTab];
    if (pg) { pg.done = false; pg.loading = false; pg.offset = 0; }
    delete LOAD_ERR[S.mainTab];
    loadAssets(S.mainTab);
  };
  window._clCloseView = closeView;

  // ══════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════

  function _clHash() { return RAIL_MODE && RAIL_TYPES[S.mainTab] ? RAIL_TYPES[S.mainTab].hash + (S.view === 'drafts' ? '-drafts' : '') : 'content-library'; }   // v1.0.90 · v1.0.97 -drafts
  function render() {
    // v1.0.42: shared pill emitter — uses the ix-btn--pill primitive so the
    // active state matches the rest of the platform (no bespoke styling).
    function pill(active, onclick, label, count) {
      var c = (count != null) ? ('<span class="cl-pc">' + count + '</span>') : '';
      return '<button class="ix-btn ix-btn--pill" data-active="' + (active ? 'true' : 'false') +
             '" onclick="' + onclick + '">' + label + c + '</button>';
    }
    var items = getFiltered();
    var allMnls = mnlsForTab(S.mainTab);
    var artCt = itemsForTab('articles').length;
    var adCt = itemsForTab('ads').length;
    var evCt = itemsForTab('events').length;       // v1.0.33
    var reCt = itemsForTab('realestate').length;   // v1.0.33
    var titleName = CFG.titleName || 'Asset Library';

    var h = '';

    // ── Header (shared .ix-hdr from ta-page-head) ──
    // ── Header ── v1.0.71: rendered by the shared component
    //    (ix-header-v1.0.0.js). Subtitle defaults to the live TITLE
    //    name inside IxHeader — do not hand-write it here.
    // v1.0.72: canonical refresh control from the component -
    //          replaces the bespoke text button.
    var _clBtn = (window.IxHeader && IxHeader.refreshBtn)
      ? IxHeader.refreshBtn({ onclick: "window.location.hash='" + _clHash() + "';window.location.reload()" })
      : '<button class="cl-btn" onclick="window.location.hash=\'' + _clHash() + '\';window.location.reload()">\u21BB Refresh</button>';
    // v1.0.86 — the system-wide ⓘ badge (ix-info v1.0.2), beside refresh as on the Allocator.
    var _clGroup = !!(window.TaRail && window.TaRail.clGroup);   // v1.0.96
    var _clTitle = (RAIL_MODE || _clGroup) && RAIL_TYPES[S.mainTab] ? RAIL_TYPES[S.mainTab].title : 'Asset Library';   // v1.0.90
    var _clInfo = window.IxInfo ? window.IxInfo.badge({
      file:    'content-library-v' + CL_VERSION + '.js',
      version: CL_VERSION,
      title:   _clTitle,
      heading: 'Writes through',
      blurb:   (RAIL_MODE ? 'Every ' + _clTitle + ' record of this title (the Articles, Events and Real Estate rail tabs share this module; Ads is Ad Maker\u2019s tab). ' : 'Every Article, Event and Real Estate record of this title, one tab each. ') +
               'Each row shows the issues it is placed in. Pick a plan on a row and Save. ' +
               'An article goes into the plan\u2019s next open article tile, or a new tile after the last one when every ' +
               'tile is full (the Allocator\u2019s rule). An event or listing is recorded on the plan and waits in the ' +
               'Editorial Picker\u2019s \u201cFrom the Asset Library\u201d card until someone places it; Compile will not ' +
               'compile while one waits. Save reads each target plan first and refuses the whole save, naming the row, ' +
               'when a plan is locked or an article is already in one of its tiles. New creates a record of the tab\u2019s ' +
               'kind in the record form.',
      scenarios: [
        { name: 'ix-asset-list \u00b7 /list', note: 'the four lists, this title only (TA_CONFIG.assetListUrl); Scenario 121 only when that is not set' },
        { name: 'ix-content \u00b7 GET /nl-blocks', note: 'which issues each record is placed in, this title only (v1.0.86; was Scenario 132)' },
        { name: 'ix-content \u00b7 POST /nl-blocks/batch', note: 'Save, one batch: an article fills the next open article tile (update) or a new tile (create); an event or listing is a new waiting row (create); an article\u2019s old loose row is deleted after its fill. Every update and delete with its version; Webflow first, then D1; refused when the issue is sent, released or held, or a row changed since it was read (v1.0.88)' },
        { name: 'ix-issue-data \u00b7 /plans, /plan-board', note: 'every plan of this title, named on each row and offered in the plan picker (v1.0.87); the target plan\u2019s tiles, versions, field names and option ids, read before Save (TA_CONFIG.planList)' }
      ],
      companions: 'ix-header v1.0.2 \u00b7 ix-info v1.0.2 \u00b7 ta-asf (New) \u00b7 pathways: ix-issue-data v1.0.180+ /plans, /plan-board; ix-content v1.2.2 /nl-blocks (read), /nl-blocks/batch (write) \u00b7 ipp-picker v1.82 (the waiting card), ipp-publish v2.81 (Compile stops while one waits)'
    }) : '<span class="cl-ver">v' + CL_VERSION + '</span>';
    if (_clGroup) h += '<span class="cl-eyebrow">Content Library</span>';   // v1.0.96 (HC-P-RESKIN-9: the words)
    h += (window.IxHeader && IxHeader.render)
      ? IxHeader.render({ icon: '\uD83D\uDCDA', title: _clTitle, actions: [_clBtn, _clInfo] })
      : '<div class="ix-hdr"><div class="ix-hdr-left"><div class="ix-hdr-icon">\uD83D\uDCDA</div><div><h3>' + _clTitle + '</h3></div></div><div class="ix-hdr-right">' + _clBtn + _clInfo + '</div></div>';

    /* ── ROW 2 — canonical strip + end slot ──           v1.0.79

       WAS: a .cl-tabrow wrapper that cloned ix-header's own row-2
       rule and then neutralised the real one with
       border-bottom:none !important — the canonical strip was
       disabled and reimplemented one level up so a control rail
       could be flex-jammed beside it. That produced the 8px
       misalignment (a hand-tuned 44px control against ~52px tabs),
       two backgrounds meeting mid-row, a 10px radius against the
       8px token, and a :focus rule that deleted the search border.

       NOW: IxTabs.l1() emits the strip and pins the controls in
       .ix-tabs-l1-end. Both live inside the strip, so they share
       its bed and its single bottom border and nothing is aligned
       by hand. Filters is an ix-chip; --changed (gold) when a
       filter is applied, which is the standing editing-state
       signal. Search is IxHeader.searchBox().

       REQUIRES ix-header v1.0.2.js + v1.0.4.css and
       ix-form-controls v1.0.1.css. Falls back to the pre-v1.0.79
       markup when IxTabs is absent, so an out-of-order deploy
       degrades instead of blanking the row. */
    var searchLabel = S.mainTab === 'realestate' ? 'real estate' : S.mainTab;
    /* v1.0.97 — Live and Drafts, each with its count (Drafts' from ix-drafts; blank until it answers). */
    var _clDc = window.IxDrafts && typeof window.IxDrafts.count === 'function' ? window.IxDrafts.count(S.mainTab) : null;
    var _clViews = [
      { key: 'live',   label: 'Live ' + itemsForTab(S.mainTab).length },
      { key: 'drafts', label: 'Drafts' + (_clDc != null ? ' ' + _clDc : '') }
    ];
    var _clByRail = RAIL_MODE || !!(window.TaRail && window.TaRail.clGroup);   // v1.0.98: the rail picks the type
    var _clTabs = _clByRail ? _clViews : [   // v1.0.90: no inner tab row on the rail; Ads is ta-admaker's tab
      { key: 'articles',   label: 'Articles' },
      { key: 'events',     label: 'Events' },
      { key: 'realestate', label: 'Real Estate' }
    ];
    // v1.0.85 — create the tab's own kind of asset here.
    var _clNewWord = { articles: 'article', ads: 'ad', events: 'event', realestate: 'listing' }[S.mainTab] || 'item';   // HC-P-CL85-1
    var _clNewBtn = '<button type="button" class="ix-btn ix-btn--primary" style="height:36px;padding:0 14px;white-space:nowrap;"' +
      ' onclick="_clCreateNew()" aria-label="Create a new ' + _clNewWord + '">+ New ' + _clNewWord + '</button>';
    var _clFilterOn = clActiveFilterCount();
    var _clFilterBtn =
      '<button class="ix-chip' + (_clFilterOn ? ' ix-chip--changed' : '') + '"' +
      ' data-active="' + (S.showFilters ? 'true' : 'false') + '"' +
      ' aria-expanded="' + (S.showFilters ? 'true' : 'false') + '"' +
      ' aria-label="Toggle filters" onclick="_clToggleFilters()">' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"' +
      ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>' +
      'Filters' +
      (_clFilterOn ? '<span class="cl-fcount">' + _clFilterOn + '</span>' : '') +
      '</button>';

    if (window.IxTabs && IxTabs.l1 && window.IxHeader && IxHeader.searchBox) {
      var _clSearch = IxHeader.searchBox({
        attr:        'id="cl-search"',
        placeholder: 'Search ' + searchLabel + ' by name or customer\u2026',
        value:       S.q || '',
        oninput:     '_clSetQ(this.value)'
      });
      var _clEnd = S.view === 'drafts' ? _clNewBtn : _clNewBtn + _clFilterBtn + _clSearch;   // v1.0.97
      h += _clByRail ? IxTabs.l1(_clTabs, S.view, 'data-cl-view', _clEnd)
                     : IxTabs.l1(_clTabs, S.mainTab, 'data-cl-tab', _clEnd) + IxTabs.l1(_clViews, S.view, 'data-cl-view');
    } else {
      /* ix-header too old. Emit the plain canonical strip with no
         slot rather than the old bespoke row — a missing search is
         obvious, a silently misaligned one is not. */
      console.warn('[ASSET-LIBRARY] ix-header v1.0.2+ not loaded \u2014 ' +
                   'row-2 controls suppressed. Update the page head.');
      h += '<div class="ix-tabs-l1">';
      _clTabs.forEach(function (t) {
        h += '<button class="ix-btn ix-btn--tab cl-mtab" data-active="' +
             (S.mainTab === t.key ? 'true' : 'false') +
             '" onclick="_clSetMain(\'' + t.key + '\')">' + esc(t.label) + '</button>';
      });
      h += '</div>';
    }

    /* v1.0.97 — the Drafts tab: ix-drafts draws it into its own host. */
    if (S.view === 'drafts') {
      h += '<div class="cl-drafts-host" data-cl-drafts="1"></div>';
      var _dy = window.scrollY;
      mount.innerHTML = h;
      var _dh = mount.querySelector('[data-cl-drafts]');
      if (window.IxDrafts && typeof window.IxDrafts.mount === 'function') {
        window.IxDrafts.mount(_dh, { type: S.mainTab, issue: S.draftIssue });
      } else {
        _dh.innerHTML = '<div style="padding:24px;border:1px dashed #D9D2C3;border-radius:12px;color:#3A3E46;font-family:Sen,system-ui,sans-serif">' +
          'The Drafts tab needs ix-drafts-v1.0.0.js on this page. It is not loaded, so drafts cannot be shown.</div>';
      }
      S.draftIssue = null;
      if (window.scrollY !== _dy) window.scrollTo(0, _dy);
      return;
    }

    // ── Filter strip — v1.0.47 (#2): hidden by default, revealed by the filter icon ──
    if (S.showFilters) {
    h += '<div class="cl-fstrip">';

    // v1.0.46: reusable dropdown emitter. opts = [{value,label,group?}]
    function dd(label, handler, current, opts) {
      var html = '<div class="cl-fgroup"><span class="cl-flabel">' + esc(label) + '</span>';
      html += '<select class="cl-dd" onchange="' + handler + '(this.value)">';
      if (!opts.length) {
        html += '<option value="all">(none)</option>';
      } else {
        html += '<option value="all"' + (current==='all'?' selected':'') + '>All</option>';
        var lastGroup = null;
        opts.forEach(function (o) {
          if (o.group && o.group !== lastGroup) {
            if (lastGroup !== null) html += '</optgroup>';
            html += '<optgroup label="' + esc(o.group) + '">';
            lastGroup = o.group;
          }
          html += '<option value="' + esc(o.value) + '"' + (current===o.value?' selected':'') + '>' + esc(o.label) + '</option>';
        });
        if (lastGroup !== null) html += '</optgroup>';
      }
      html += '</select></div>';
      return html;
    }

    var tabItems = itemsForTab(S.mainTab);

    // 1. Newsletter Section
    var sectionOpts = allMnls.map(function (m) { return { value: m.id, label: m.label || m.abbr }; });
    h += dd('Newsletter Section', '_clSetSub', S.subTab, sectionOpts);

    // 2. Product (grouped by section)
    var relProds = PRODUCTS.filter(function (p) { return allMnls.some(function (m) { return m.id === p.mnlsId; }); });
    var prodOpts = relProds.map(function (p) {
      var sec = allMnls.find(function (m) { return m.id === p.mnlsId; });
      return { value: p.id, label: p.name, group: sec ? (sec.label || sec.abbr) : null };
    });
    h += dd('Product', '_clSetProduct', S.productFilter, prodOpts);

    // 3. Customer
    var custOpts = (CUSTOMERS || []).map(function (c) { return { value: c.id, label: c.name }; })
                    .sort(function (a,b){ return (a.label||'').localeCompare(b.label||''); });
    h += dd('Customer', '_clSetCustomer', S.customerFilter, custOpts);

    // 4. Newsletter (ref may be unpopulated → derives from loaded items)
    var nlMap = {};
    ALL_ITEMS.forEach(function (i) { if (i.newsletterId) nlMap[i.newsletterId] = i.newsletterName || i.newsletterId; });
    var nlOpts = Object.keys(nlMap).map(function (k) { return { value: k, label: nlMap[k] }; });
    h += dd('Newsletter', '_clSetNewsletter', S.newsletterFilter, nlOpts);

    // 5. Pub Plan
    var ppOpts = (PUBPLANS || []).map(function (p) { return { value: p.id, label: p.name || p.id }; });
    h += dd('Pub Plan', '_clSetPubplan', S.pubplanFilter, ppOpts);

    // 6. Status
    h += dd('Status', '_clSetCS', S.contentStatus, [
      { value:'draft', label:'Draft' }, { value:'live', label:'Live' }
    ]);

    // 7. Assignment
    h += dd('Assignment', '_clSetAS', S.assignStatus, [
      { value:'unassigned', label:'Unassigned (to-do)' },
      { value:'assigned', label:'Assigned' }, { value:'available', label:'Available' }
    ]);

    // v1.0.83: Include — rows hidden by default
    h += '<div class="cl-fgroup"><span class="cl-flabel">Include</span><span class="cl-pillrow">';
    h += pill(S.showArchived, '_clShowArchived(' + (!S.showArchived) + ')', 'Archived');
    if (S.mainTab === 'events') h += pill(S.showPast, '_clShowPast(' + (!S.showPast) + ')', 'Past events');
    if (PUB_TITLES.length > 1) h += pill(S.allTitles, '_clAllTitles(' + (!S.allTitles) + ')', 'All titles');
    h += '</span></div>';

    h += '<span class="cl-fspacer"></span>';

    // 8. Sort
    h += '<div class="cl-fgroup"><span class="cl-flabel">Sort</span>';
    h += '<select class="cl-dd" onchange="_clSetSort(this.value)">';
    h += '<option value="date"' + (S.sortBy === 'date' ? ' selected' : '') + '>Newest first</option>';
    h += '<option value="name"' + (S.sortBy === 'name' ? ' selected' : '') + '>Title A\u2013Z</option>';
    h += '<option value="customer"' + (S.sortBy === 'customer' ? ' selected' : '') + '>Customer A\u2013Z</option>';
    h += '</select></div>';

    h += '</div>'; // /cl-fstrip
    } // /S.showFilters

    // ── v1.0.83: hidden-by-default notice ──
    // Archived rows (every type) and past events are hidden unless shown.
    // A filtered list must never read as an empty one, so say how many.
    var HID = S._hidden || {};
    var hidParts = [];
    if (!S.showArchived && HID.archived) {
      hidParts.push(HID.archived + ' archived <button type="button" onclick="_clShowArchived(true)">Show</button>');
    }
    if (S.mainTab === 'events' && !S.showPast && HID.past) {
      hidParts.push(HID.past + ' past event' + (HID.past > 1 ? 's' : '') + ' <button type="button" onclick="_clShowPast(true)">Show</button>');
    }
    if (!S.allTitles && HID.otherTitles) {
      hidParts.push(HID.otherTitles + ' on other titles <button type="button" onclick="_clAllTitles(true)">Show</button>');
    }
    if (hidParts.length) {
      h += '<div class="cl-hiddenbar">Hidden: ' + hidParts.join('<span class="cl-pp-sep">\u00b7</span>') + '</div>';
    }
    if (TRUNC[S.mainTab]) {
      h += '<div class="cl-warnbar">Part of this list did not load, so it may be incomplete. Use Refresh to try again.</div>';
    }

    // ── Column headers (teal band · select-all · sortable) ──
    var visForHdr = items;  // already-filtered set rendered below
    var allChecked = visForHdr.length > 0 && visForHdr.every(function (i) { return S.selected[i.id]; });
    function sortH(key, label) {
      var active = S.sortBy === key;
      var chev = active ? (S.sortDir === 'asc' ? '\u25B2' : '\u25BC') : '\u25B8';
      return '<button class="cl-th-sort' + (active ? ' is-active' : '') + '" onclick="_clSortBy(\'' + key + '\')">' +
             esc(label) + '<span class="cl-th-chev">' + chev + '</span></button>';
    }
    function plainH(label) { return '<span class="cl-th-plain">' + esc(label) + '</span>'; }
    // v1.0.78: a PubPlan filter set by clicking a code has no dropdown
    // showing it, so the only way to know the list is narrowed is to say so.
    if (S.pubplanFilter && S.pubplanFilter !== 'all') {
      var fPp = PUBPLANS.find(function (p) { return p.id === S.pubplanFilter; });
      h += '<div class="cl-filterbar">Showing only <b>' +
           esc(ppCode(fPp ? fPp.label : S.pubplanFilter)) + '</b>' +
           '<button type="button" onclick="_clPpFilter(\'all\')">Clear filter</button></div>';
    }

    var G = 'cl-g-' + S.mainTab;   // per-type grid class
    h += '<div class="cl-tablewrap cl-w-' + S.mainTab + '">';  // v1.0.73 UX-001 scroll rail; v1.0.83 per-type floor
    h += '<div class="cl-thead ' + G + '">';
    h += '<div class="cl-th cl-th-sel"><input type="checkbox" class="cl-check" ' + (allChecked ? 'checked' : '') +
         ' title="Select all (filtered)" onclick="_clToggleSelectAll()"></div>';
    if (S.mainTab === 'articles') {
      h += '<div class="cl-th" style="padding-left:10px">' + sortH('name', 'Title') + '</div>';
      h += '<div class="cl-th">' + sortH('customer', 'Customer') + '</div>';
      h += '<div class="cl-th">' + sortH('pubplan', 'PubPlan') + '</div>';
      h += '<div class="cl-th">' + sortH('newsletter', 'Newsletter') + '</div>';
    } else if (S.mainTab === 'events') {
      h += '<div class="cl-th" style="padding-left:10px">' + sortH('name', 'Title') + '</div>';
      h += '<div class="cl-th">' + sortH('eventdate', 'Date') + '</div>';
      h += '<div class="cl-th">' + plainH('Venue') + '</div>';
      h += '<div class="cl-th">' + plainH('Schedule') + '</div>';
      h += '<div class="cl-th">' + sortH('pubplan', 'PubPlan') + '</div>';
    } else if (S.mainTab === 'realestate') {
      h += '<div class="cl-th" style="padding-left:10px">' + sortH('name', 'Address') + '</div>';
      h += '<div class="cl-th">' + plainH('Phase') + '</div>';
      h += '<div class="cl-th">' + sortH('price', 'Price') + '</div>';
      h += '<div class="cl-th">' + sortH('customer', 'Agent') + '</div>';
      h += '<div class="cl-th">' + plainH('MLS #') + '</div>';
      h += '<div class="cl-th">' + sortH('pubplan', 'PubPlan') + '</div>';
    } else { // ads
      h += '<div class="cl-th" style="padding-left:10px">' + plainH('Customer \u00b7 Ad') + '</div>';
      h += '<div class="cl-th">' + plainH('Shape') + '</div>';
      h += '<div class="cl-th">' + plainH('Banner') + '</div>';
      h += '<div class="cl-th">' + plainH('Sidebar') + '</div>';
      h += '<div class="cl-th">' + plainH('Status') + '</div>';
    }
    h += '<div class="cl-th" style="justify-content:flex-end;padding-right:12px">Actions</div>';
    h += '</div>';

    // ── shared cell builders ──
    function titleCell(item) {
      var dotClass = item.status === 'live' ? 'cl-dot-live' : 'cl-dot-draft';
      return '<div class="cl-title-cell">' + thumbHtml(item) +
             '<span class="cl-dot ' + dotClass + '"></span>' +
             (item.isDraft ? '<span class="cl-title">' + esc(item.name) + '</span>' :   // v1.0.100: a Draft has no View
             '<span class="cl-title cl-title--open" role="button" tabindex="0" title="View"' +   // v1.0.91: the name opens View
             ' onclick="event.stopPropagation();_clOpenView(\'' + item.id + '\')"' +
             ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();event.stopPropagation();_clOpenView(\'' + item.id + '\')}">' +
             esc(item.name) + '</span>') +
             (item.archived ? '<span class="cl-tag cl-tag--arch">Archived</span>' : '') +
             '</div>';
    }
    function custCell(item) {
      var c = '<div class="cl-cell">';
      if (item.customerName) {
        c += '<span class="cl-cust cl-cust-name">' + esc(item.customerName) + '</span>';
      } else if (item.customerId) {
        c += '<span class="cl-cust cl-ref-id" title="' + esc(item.customerId) + '">' + esc(refIdShort(item.customerId)) + '</span>';
      } else {
        c += '<span class="cl-cust cl-cust-none">-</span>';
      }
      return c + '</div>';
    }
    function pubplanCell(item) {
      var c = '<div class="cl-cell cl-assign">';
      var pl = item.placements || [];
      if (!pl.length && item.pubplanId) {
        var soloPp = PUBPLANS.find(function (p) { return p.id === item.pubplanId; });
        pl = [{ pubplanId: item.pubplanId,
                label: item.pubplanName || (soloPp && soloPp.label) || 'Assigned',
                date: (soloPp && soloPp.date) || '' }];
      }
      if (pl.length) {
        c += '<div class="cl-pp-line" title="' +
             esc(pl.map(function (r) { return r.label + (r.date ? ' \u00b7 ' + r.date : ''); }).join('\n')) + '">';
        pl.forEach(function (r, ix) {
          if (ix) c += '<span class="cl-pp-sep">\u00b7</span>';
          c += '<button type="button" class="cl-pp-code' +
               (S.pubplanFilter === r.pubplanId ? ' is-ppactive' : '') +
               '" onclick="event.stopPropagation();_clPpFilter(\'' + esc(r.pubplanId) + '\')">' +
               esc(ppCode(r.label)) + '</button>';
        });
        c += '</div>';
      } else if (S.armed[item.id]) {
        var apn = PUBPLANS.find(function (p) { return p.id === S.armed[item.id].pubplan; });
        c += '<div class="cl-assign-issue" style="color:#c4a35a">' + esc(apn ? apn.label : 'PubPlan') + '</div>';
        c += '<div class="cl-assign-mnls" style="color:#c4a35a">unsaved</div>';
      } else {
        c += '<span class="cl-assign-none">\u2014</span>';
      }
      return c + '</div>';
    }
    function newsletterCell(item) {
      var c = '<div class="cl-cell cl-assign">';
      if (item.newsletterName) {
        c += '<div class="cl-assign-issue">' + esc(item.newsletterName) + '</div>';
        if (item.newsletterDate) c += '<div class="cl-assign-mnls">' + esc(item.newsletterDate) + '</div>';
      } else if (item.newsletterId) {
        c += '<div class="cl-assign-issue cl-ref-id" title="' + esc(item.newsletterId) + '">' + esc(refIdShort(item.newsletterId)) + '</div>';
      } else {
        c += '<span class="cl-assign-none">\u2014</span>';
      }
      return c + '</div>';
    }
    function textCell(txt, cls, tip) {
      if (!txt) return '<div class="cl-cell"><span class="cl-assign-none">\u2014</span></div>';
      return '<div class="cl-cell"><span class="cl-txt' + (cls ? ' ' + cls : '') + '"' +
             (tip ? ' title="' + esc(tip) + '"' : '') + '>' + esc(txt) + '</span></div>';
    }
    function actionsCell(item) {
      var c = '<div class="cl-cell cl-actions">';
      // Assign: Articles, Events, RE only (ruled June). Ads live in Obligations/IPP.
      var canAssign = assetTypeFor(item.collection) !== '' && !(item.newsletterId);
      if (canAssign) {
        var armedHere = !!S.armed[item.id];
        c += '<button class="ix-btn ix-btn--sm' + (armedHere ? ' is-armed' : '') + '" onclick="event.stopPropagation();_clStartEdit(\'' + item.id + '\')">' +
             (armedHere ? 'Edit' : 'Assign') + '</button>';
      }
      c += item.isDraft   // v1.0.100: a Draft in Webflow is not done, so it has no View; the slot keeps Edit in place
        ? '<span class="ix-btn ix-btn--sm" aria-hidden="true" style="visibility:hidden">View</span>'
        : '<button class="ix-btn ix-btn--sm" onclick="event.stopPropagation();_clOpenView(\'' + item.id + '\')">View</button>';
      c += '<button class="ix-btn ix-btn--sm" onclick="event.stopPropagation();_clOpenEdit(\'' + item.id + '\')">Edit</button>';
      c += '<button class="cl-trash" title="Delete asset (coming soon)" aria-label="Delete asset" onclick="event.stopPropagation();_clDeleteAsset(\'' + item.id + '\')">' +
           '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>';
      return c + '</div>';
    }
    function selCell(item) {
      var isSel = !!S.selected[item.id];
      return '<div class="cl-cell-sel"><input type="checkbox" class="cl-check" ' + (isSel ? 'checked' : '') +
             ' onclick="event.stopPropagation();_clToggleSelect(\'' + item.id + '\', event)"></div>';
    }
    // PubPlan assignment drawer — Article/Event/RE. Persistent selection,
    // gold border on a pending pick, small cancel link that reverts.
    function drawerHtml() {
      var es = S.edit;
      var ppCh = !!es.pubplan;
      var canAdd = !!es.pubplan;
      var d = '<div class="cl-expand">';
      d += '<div class="cl-expand-hdr"><span class="cl-expand-title">Assign to PubPlan</span>' +
           '<button class="ix-revert" onclick="_clCancelEdit()">\u2715 cancel</button></div>';
      d += '<div class="cl-form-row">';
      d += '<div class="cl-ff"><label class="cl-fl">PubPlan (Issue)</label>';
      d += '<select class="ix-picker-input' + (ppCh ? ' ix-picker-input--changed' : '') + '" onchange="_clSetEd(\'pubplan\',this.value)">';
      d += '<option value="">Select issue\u2026</option>';
      PUBPLANS.forEach(function (pp) {
        var isInProgress = pp.fromWorker ? pp.open === true   // v1.0.87: the Data Worker's open/locked
          : (!pp.planningStatus || pp.planningStatus === 'cbad0e93deea996b0769d71d808d59c5');
        var isFutureDate = pp.date && new Date(pp.date) >= new Date();
        if (pp.fromWorker && pp.locked) return;
        if (!isInProgress && !isFutureDate) return;   // IP only
        d += '<option value="' + esc(pp.id) + '"' + (es.pubplan === pp.id ? ' selected' : '') + '>' + esc(pp.label) + '</option>';
      });
      d += '</select></div>';
      d += '</div>';
      d += '<div class="cl-submit-row">';
      d += '<button class="ix-btn ix-btn--primary ix-btn--sm"' + (canAdd ? '' : ' disabled') +
           ' onclick="_clCommitEdit()">Add to batch</button>';
      d += '</div></div>';
      return d;
    }
    function rowOpen(item, extraCls) {
      var isEd = S.editingId === item.id;
      var isSel = !!S.selected[item.id];
      return '<div class="cl-card ' + (isEd ? 'editing' : '') + (isSel ? ' is-selected' : '') +
             (S.armed[item.id] ? ' is-armed' : '') + (item.archived ? ' is-archived' : '') +
             (extraCls ? ' ' + extraCls : '') + '">';
    }

    // ── Item list ──
    var tabPg = paging[S.mainTab] || {};
    S._visibleOrder = [];
    if (LOAD_ERR[S.mainTab]) {
      h += '<div class="cl-empty cl-empty--err">Could not load ' + esc(searchLabel) + ': ' + esc(LOAD_ERR[S.mainTab]) +
           ' <button type="button" class="cl-linkbtn" onclick="_clRetry()">Try again</button></div>';
    } else if (!items.length && tabPg.loading) {
      h += '<div class="cl-empty cl-loading">Loading ' + esc(searchLabel) + '<span class="cl-dots"><i></i><i></i><i></i></span></div>';
    } else if (!items.length) {
      h += '<div class="cl-empty">No items match these filters</div>';
    } else if (S.mainTab === 'ads') {
      // ── ADS: grouped by Customer, collapsed, newest ad first inside ──
      var groups = {}, order = [];
      items.forEach(function (it) {
        var key = it.customerId || '__none';
        if (!groups[key]) {
          groups[key] = { key: key, items: [],
            name: it.customerName || it.customerNameText || (it.customerId ? refIdShort(it.customerId) : 'No customer') };
          order.push(key);
        }
        groups[key].items.push(it);
      });
      order.sort(function (a, b) {
        if (a === '__none') return 1;
        if (b === '__none') return -1;
        return (groups[a].name || '').localeCompare(groups[b].name || '');
      });
      var byId = {};
      itemsForTab('ads').forEach(function (a) { byId[a.id] = a; });
      function sidebarFor(ad) {             // linked Companion Sidebar, else own field
        if (ad.companionSidebarId && byId[ad.companionSidebarId]) {
          return byId[ad.companionSidebarId].sidebarUrl || null;
        }
        return ad.sidebarUrl || null;
      }
      function isBannerShape(ad) { return /^banner/i.test(ad.shape || ''); }
      function smallThumb(url) {
        if (!url) return '';
        var src = String(url).trim();
        if (/ucarecd|ucarecdn/.test(src)) src = src.replace(/\/$/, '') + '/-/scale_crop/120x48/center/';
        return '<span class="cl-adthumb"><img src="' + esc(src) + '" loading="lazy" alt=""></span>';
      }

      h += '<div class="cl-list">';
      order.forEach(function (key) {
        var g = groups[key];
        g.items.sort(function (a, b) {
          var ta = a.created ? Date.parse(a.created) : 0, tb = b.created ? Date.parse(b.created) : 0;
          return tb - ta;
        });
        var live = g.items.filter(function (a) { return !a.archived; });
        var sets = live.filter(isBannerShape);
        var sides = sets.filter(function (a) { return !!sidebarFor(a); });
        var last = g.items[0] && g.items[0].created;
        var open = !!(S.adsOpen[key] || (S.q && S.q.trim()));
        h += '<div class="cl-card cl-grp' + (open ? ' is-open' : '') + '">';
        h += '<div class="cl-card-main ' + G + '" onclick="_clToggleGroup(\'' + esc(key) + '\')" style="cursor:pointer">';
        h += '<div class="cl-cell-sel"><span class="cl-chev">' + (open ? '\u25BE' : '\u25B8') + '</span></div>';
        h += '<div class="cl-grp-name">' +
             '<span class="cl-title">' + esc(g.name) + '</span>' +
             '<span class="cl-grp-stat"><b>' + live.length + '</b> ad' + (live.length === 1 ? '' : 's') + '</span>' +
             '<span class="cl-grp-stat"><b>' + sets.length + '</b> set' + (sets.length === 1 ? '' : 's') + '</span>' +
             '<span class="cl-grp-stat' + (sides.length < sets.length ? ' is-short' : '') + '"><b>' + sides.length + '</b> sidebar' + (sides.length === 1 ? '' : 's') + '</span>' +
             (last ? '<span class="cl-grp-stat">last ' + esc(fmtDay(last)) + '</span>' : '') +
             '</div>';
        h += '</div></div>';
        if (!open) return;
        g.items.forEach(function (ad) {
          S._visibleOrder.push(ad.id);
          var side = sidebarFor(ad);
          h += rowOpen(ad, 'cl-grp-child');
          h += '<div class="cl-card-main ' + G + '" style="cursor:default">';
          h += selCell(ad);
          h += titleCell(ad);
          h += textCell(ad.shape || '', '', ad.shape ? '' : 'No shape set in the ADS collection (add-type)');
          h += '<div class="cl-cell">' + (ad.bannerUrl ? smallThumb(ad.bannerUrl) : '<span class="cl-assign-none">\u2014</span>') + '</div>';
          if (side) {
            h += '<div class="cl-cell">' + smallThumb(side) + '</div>';
          } else if (isBannerShape(ad)) {
            h += '<div class="cl-cell"><span class="cl-missing" title="This set has no sidebar creative">Missing</span></div>';
          } else {
            h += '<div class="cl-cell"><span class="cl-assign-none">\u2014</span></div>';
          }
          h += textCell(ad.statusLabel || 'Active', ad.statusLabel ? '' : 'cl-muted', ad.statusLabel ? '' : 'Status is empty; treated as Active');
          h += actionsCell(ad);
          h += '</div></div>';
        });
      });
      h += '</div>';
    } else {
      h += '<div class="cl-list">';
      items.forEach(function (item) {
        S._visibleOrder.push(item.id);
        var isEd = S.editingId === item.id;
        var isAssigned = !!(item.newsletterId || item.pubplanId);
        var cardClick = '';
        if (!isEd && assetTypeFor(item.collection) !== '' && !isAssigned) {
          cardClick = '_clStartEdit(\'' + item.id + '\')';
        }
        h += rowOpen(item);
        h += '<div class="cl-card-main ' + G + '" onclick="' + cardClick + '" style="' + (cardClick ? 'cursor:pointer' : 'cursor:default') + '">';
        h += selCell(item);
        h += titleCell(item);
        if (S.mainTab === 'articles') {
          h += custCell(item);
          h += pubplanCell(item);
          h += newsletterCell(item);
        } else if (S.mainTab === 'events') {
          var dTxt = item.spanText || fmtDay(item.eventStart);
          var past = isPastEvent(item);
          h += dTxt ? textCell(dTxt, past ? 'cl-muted' : '', past ? 'Past event' : '')
                    : '<div class="cl-cell"><span class="cl-nodate">No date</span></div>';
          h += textCell([item.venue, item.city].filter(Boolean).join(', '));
          var sch = item.schedule || '';
          h += sch ? textCell(sch, /cancel|postpon/i.test(sch) ? 'cl-flag' : '')
                   : textCell('Scheduled', 'cl-muted', 'Schedule is empty; treated as Scheduled');
          h += pubplanCell(item);
        } else if (S.mainTab === 'realestate') {
          h += textCell(item.phaseNote || item.phase || '', item.isSold ? 'cl-flag' : '',
                        item.phaseNote && item.phase ? ('Phase: ' + item.phase) : '');
          // v1.0.84 — the switch decides; the stored price shows on hover.
          h += item.hidePrice
            ? textCell('Hidden', 'cl-muted', item.price != null
                ? 'Stored price ' + fmtPrice(item.price) + ', not shown to readers (Hide price is on)'
                : 'Hide price is on')
            : textCell(fmtPrice(item.price));
          h += custCell(item);
          h += textCell(item.mls);
          h += pubplanCell(item);
        }
        h += actionsCell(item);
        h += '</div>'; // end cl-card-main
        if (isEd) h += drawerHtml();
        h += '</div>';
      });
      h += '</div>';
    }
    h += '</div>';  // /cl-tablewrap  (v1.0.73 UX-001)

    // v1.0.83: a click must never jump the page to the top.
    var _sy = window.scrollY;
    mount.innerHTML = h;
    if (window.scrollY !== _sy) window.scrollTo(0, _sy);

    // v1.0.33: restore focus + caret to the search box after re-render so
    // typing isn't interrupted (oninput → setQ → render rebuilds the input).
    if (S.q) {
      var si = document.getElementById('cl-search');
      if (si) {
        try { si.focus({ preventScroll: true }); } catch (e) { si.focus(); }
        var L = si.value.length;
        try { si.setSelectionRange(L, L); } catch (e) {}
      }
    }

    // ── v1.0.47: Batch save tray — fixed bottom-pinned, high-z, to <body> so it
    //    escapes the T-A page's overflow/stacking chain. Appears on first armed row. ──
    var existingTray = document.getElementById('cl-batch-tray');
    if (existingTray) existingTray.remove();
    var armedIds = Object.keys(S.armed);
    if (armedIds.length) {
      var tray = document.createElement('div');
      tray.id = 'cl-batch-tray';
      tray.className = 'cl-batch-tray';
      var n = armedIds.length;
      var th = '<span class="cl-batch-count">' + n + ' row' + (n > 1 ? 's' : '') + ' armed to save</span>';
      th += '<div class="cl-batch-actions">';
      if (S.saving) {
        th += '<button class="ix-btn ix-btn--sm" disabled>Cancel all</button>';
        th += '<button class="ix-btn ix-btn--primary ix-btn--sm is-loading" disabled>Saving\u2026</button>';
      } else {
        th += '<button class="ix-btn ix-btn--sm" onclick="_clCancelAll()">Cancel all</button>';
        th += '<button class="ix-btn ix-btn--primary ix-btn--sm" onclick="_clSaveBatch()">Save</button>';
      }
      th += '</div>';
      tray.innerHTML = th;
      document.body.appendChild(tray);
    }

    // ── v1.0.59: Selection action bar (mass-delete) — appears when ≥1 row
    //    selected. Sits above the save tray if both are active. Delete is STUB. ──
    var existingSelBar = document.getElementById('cl-sel-bar');
    if (existingSelBar) existingSelBar.remove();
    var selIds = Object.keys(S.selected);
    if (selIds.length) {
      var sb = document.createElement('div');
      sb.id = 'cl-sel-bar';
      sb.className = 'cl-sel-bar';
      if (armedIds.length) sb.style.bottom = '58px';   // clear the save tray
      var sn = selIds.length;
      var sbh = '<span class="cl-sel-count">' + sn + ' selected</span>';
      sbh += '<div class="cl-sel-actions">';
      sbh += '<button class="cl-sel-clear" onclick="_clClearSelection()">Clear</button>';
      sbh += '<button class="ix-btn ix-btn--danger ix-btn--sm" onclick="_clDeleteSelected()">Delete ' + sn + '</button>';
      sbh += '</div>';
      sb.innerHTML = sbh;
      document.body.appendChild(sb);
    }

    // ── v1.0.65: legacy View modal DELETED. Cleanup-only: remove any orphaned
    //    node if one ever existed. No modal is ever rendered; View → Workbench. ──
    var existingModal = document.getElementById('cl-modal-root');
    if (existingModal) existingModal.remove();
  }

  // ══════════════════════════════════════════════
  // INIT
  // ══════════════════════════════════════════════

  // v1.0.44: deferred product enrichment, reusable for DOM + webhook items.
  function enrichItems(items) {
    items.forEach(function (item) {
      if (item.productId) {
        var prod = PRODUCTS.find(function (p) { return p.id === item.productId; });
        if (prod) {
          if (!item.mnlsAbbr) item.mnlsAbbr = prod.mnlsId;
          if (!item.mnlsGroup) item.mnlsGroup = prod.group;
          // v1.0.83: no longer overwrites item.collection. The type is
          // the collection the row was fetched from. The Product-derived
          // value sent RE rows to 're' (not the 'realestate' tab key) and
          // any unmapped Content Type to 'ads', so rows vanished.
        }
      }
    });
  }

  // v1.0.44: lazy-load trigger — when viewing Articles and scrolled near the
  // page bottom, fetch the next page. Throttled by the active tab's paging.loading/done.
  var _scrollWired = false;
  function wireLazyScroll() {
    if (_scrollWired) return;
    _scrollWired = true;
    window.addEventListener('scroll', function () {
      var pg = paging[S.mainTab];
      if (!pg || pg.loading || pg.done) return;
      /* v1.0.80 — a page shorter than the viewport is ALWAYS
         "near the bottom", so on Ads / Events / Real Estate this
         fired at scrollY 0 and on every height change from a tab
         switch. Require the document to actually be scrollable
         before treating proximity to the bottom as intent. */
      if (document.body.offsetHeight <= window.innerHeight + 100) return;
      var nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 600);
      if (nearBottom) loadAssets(S.mainTab);
    }, { passive: true });
  }

  function init() {
    var _hm0 = RAIL_MODE ? ((/^#lib-(articles|events|realestate)(-drafts)?$/.exec(window.location.hash || '') || [])[1] || '') : '';   // v1.0.90 · v1.0.97
    if (/-drafts$/.test(window.location.hash || '')) S.view = 'drafts';   // v1.0.97
    // Read DOM data
    MNLS_SECTIONS = readMnlsSections();
    PRODUCTS = readProducts();
    CUSTOMERS = readCustomers();
    PUBPLANS = readPubplans();
    NEWSLETTERS_LIST = readNewsletterList();   // v1.0.67
    ART_DOM = readArticleDomIndex();           // v1.0.68

    // v1.0.45: all types load via webhook. Start empty; load the active tab.
    ALL_ITEMS = [];
    if (RAIL_MODE) S.mainTab = _hm0 || railActiveType();
    loadAssets(S.mainTab || 'articles');
    loadNlbAssignments();   // v1.0.51: decoupled durable-status feed (re-decorates + re-renders when ready)
    loadWorkerPlans();      // v1.0.87: every plan of the title, from the Data Worker
    wireLazyScroll();
    /* v1.0.97 — the Drafts count arrives after the first draw: draw again with it. */
    if (window.IxDrafts && typeof window.IxDrafts.onCounts === 'function') window.IxDrafts.onCounts(function () { render(); });

    console.log('[ASSET-LIBRARY v' + CL_VERSION + '] Init:', {
      mnlsSections: Object.keys(MNLS_SECTIONS).length,
      products: PRODUCTS.length,
      customers: CUSTOMERS.length,
      pubplans: PUBPLANS.length,
      listWebhook: !!LIST_WEBHOOK,
      assetListUrl: ASSET_LIST_URL || '(not set: using Scenario 121)',
      nlbSource: clContentUrl() ? 'ix-content /nl-blocks' : '(TA_CONFIG.contentUrl not set: placement not read)',   // v1.0.86
      taItemId: TA_ITEM_ID,
    });

    if (RAIL_MODE) {   // v1.0.90: the root sits in the active pane; each rail tab switches the type
      railPlace(S.mainTab);
      Object.keys(RAIL_TYPES).forEach(function (k) { if (!RAIL[k]) return; document.querySelectorAll('[data-w-tab="' + RAIL_TYPES[k].tab + '"]').forEach(function (l) { l.addEventListener('click', function () { setTimeout(function () { if (S.mainTab !== k) setMain(k); else railPlace(k); }, 0); }); }); });
    }
    render();

    // Hash return: if page was reloaded with #content-library (or #lib-<type> in rail mode), click the tab to return here
    var _hm = /^#lib-(articles|events|realestate)(?:-drafts)?$/.exec(window.location.hash || '');   // v1.0.97 -drafts
    if (RAIL_MODE && _hm && RAIL[_hm[1]]) { setMain(_hm[1]); setTimeout(function () { var tb = document.querySelector('[data-w-tab="' + RAIL_TYPES[_hm[1]].tab + '"]'); if (tb) tb.click(); history.replaceState(null, '', window.location.pathname + window.location.search); }, 300); }
    if (window.location.hash === '#content-library') {
      setTimeout(function () {
        var tabBtn = document.querySelector('[data-w-tab="' + (RAIL_MODE ? RAIL_TYPES[S.mainTab].tab : 'ContentLibrary') + '"]');
        if (tabBtn) tabBtn.click();
        // Clear hash so it doesn't interfere with future navigation
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }, 300);
    }
  }

  // Wait for Memberstack auth gate (same pattern as Content Processor)
  var attempts = 0;
  var maxAttempts = 20;
  function waitForData() {
    attempts++;
    // v1.0.44: articles load via webhook, so don't gate on .articles-wrapper.
    // Gate on the supporting DOM lists (products/customers/ads) or timeout.
    var hasSupport = document.querySelectorAll('.products-wrapper[data-item="true"]').length > 0
                  || document.querySelectorAll('.ad-source[data-item="true"]').length > 0;

    if (hasSupport || attempts >= maxAttempts) {
      init();
    } else {
      setTimeout(waitForData, 250);
    }
  }

  waitForData();
});
