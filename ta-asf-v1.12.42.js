/* ta-asf-v1.12.42.js
   ============================================================
   ta-asf-v1.12.42.js

   v1.12.42 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The photo picker, its chosen photo, and the essay
     gallery ask IxUc.faces (ix-uc v1.1.0). CFG.transforms.galleryTile is gone. Saved photos are unchanged.

   v1.12.41 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) - SHARP PHOTOS IN THE PHOTO ESSAY GALLERY.
       · The gallery's tiles asked for the picker's 240 px preview (a tall photo came back 110 px wide) and stretched
         it. They now ask for their own: CFG.transforms.galleryTile, 640 x 640, cropped to the faces. What is saved
         and what readers see are unchanged.
     Pairs ta-asf-article-v1.0.35.css. HARDCODING: HC-P-FIP-11 the tile's picture size (CFG.transforms.galleryTile).

   v1.12.40 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) - TWO THINGS A DRAFT KEEPS.
       · Keep as draft on an article opened from a print draft keeps which print item it belongs to (open({ draft:
         { allocId, itemKey, pages } }), from ta-create-from-print v1.3.5). It was dropped: the Allocator then offered
         Draft again for that item, and the finished article was not linked to it.
       · open({ noPhoto: true }) and S.noPhoto: a story ruled to run without a photo (the Drafts tab, or Compare with
         print). The Article form (ta-asf-article v1.0.60) then does not ask for a Main photo. Keep as draft keeps it.
         Reset on close. Picking a Main photo makes it moot.
     HARDCODING: none new. Nothing else changed.

   v1.12.39 (4 Dec 2026, ASF Rethink B2; canvas "ASF B2 · AI studio everywhere mockup v0.1", board 3, Jeff "build";
     Jeff 4 Dec: the ✦ on the Event description, none on Real Estate) - THE EVENT DESCRIPTION GETS THE AI STUDIO.
       · The page's words still go in word for word (26 Oct rule). While the description has words, the AI is locked:
         a purple "Change description with AI" button sits on a small bar above the box. Pressing it shows the ✦ and "Lock again".
         An empty description has the ✦ from the start.
       · The ✦ opens ix-ai-studio (v1.0.3) on the description: type 'event', field 'eventDescription', its limit from
         config/field-limits.json (1,800), the event's name, dates, place and the words in the box now. The title's
         standing instruction for event descriptions and the "make it standing" offer work as on the Article form.
       · Use this puts the words in the box as a change (one paragraph): the gold edge, a purple glow, "AI" by the label
         and the field's cancel. After Save an "AI" mark stays while the saved words are unchanged (ix-content /ai/marks,
         field eventDescription).
       · The Event form keeps its own layout; only the button, the ✦ and the mark are new.
     Needs ix-ai v1.5.0, ix-ai-studio v1.0.3 and config/ai-studio.json fields.event (all on TA). Nothing else changed.

   v1.12.38 (4 Dec 2026, ASF Rethink B2) - KEEP AS DRAFT KEEPS CAPTIONS AND ALT TEXT (carried in from C2). Keep as
     draft stored only the form's own fields, and only the Main, share and gallery photos, so a caption or alt text
     typed on a photo card, and any other photo in the tray, were lost. Now, on the Article form, keepDraft asks the
     article module for its photos (InbxASFArticle.draftPhotos, ta-asf-article v1.0.55): every photo in the tray, each
     with its caption, alt text and "from print" mark. Finish hands them back (ix-drafts v1.0.3 passes draftPhotos to
     open; S.draftPhotos, reset on close), and the article module shows each caption and alt text as an unsaved change,
     so Save writes it to the photo's MEDIA row. Events and listings are unchanged. Nothing else changed.

   v1.12.37 (3 Dec 2026, ASF Rethink A6) - VIDEO ARTICLE CAN BE CHOSEN. CFG.articleTypes marks Video Article as no
   longer "soon", so the kind menu lists it and handleTypeChange takes it (the Video Article switch is written as
   before). The article form (ta-asf-article v1.0.54) draws the Video chapter. Nothing else changes.
   HARDCODING: none new.

   v1.12.36 (3 Dec 2026, ASF Rethink C2) - THE SECTION IS JEFF'S TO PICK. Ruled (Jeff, 3 Dec): "that should be
     something that I have to do." A draft no longer picks a section by name (v1.12.34). The headline and limit
     rules stay. Nothing else changes.

   v1.12.35 (3 Dec 2026, ASF Rethink C2) - THE DRAFT RULES RUN. The v1.12.34 rules (headline kept whole, teasers within
     their limits, the section by name) were called while the form was still being reset, before it is marked open,
     and their first check (is the form open?) stopped them every time: Jeff's draft opened unchanged. They now run
     just after the form opens. Nothing else changes.

   v1.12.34 (3 Dec 2026, ASF Rethink C2) — A DRAFT OPENS BY THE SAME RULES AS THE START SCREEN.
     Jeff's first draft opened from the Drafts tab with the printed headline split into headline and subtitle (58 of
     60: the rule is to keep it whole unless it is over the limit), both teasers over their limits, and no section.
     The drafting job skips the start screen, where those rules live (ix-article-start v1.0.3). Now, when an article
     opens from a draft (open with draft):
       · the headline: split at a colon or dash, or matching the printed title, and whole within the headline limit
         (config/field-limits.json, 60): kept whole, subtitle empty. Over the limit: left split.
       · any plain-text field over its limit (the teasers): cut at the last full sentence that fits (or the last
         whole word, with a full stop). A paste is cut at the limit too (P16); this cuts where a sentence ends.
       · the section: open({ draftSection }) names the print item's section; once SECTIONS has loaded, the section
         of that name is picked. No section of that name: left empty.
       A toast says what was changed. The values show as changes (gold), so Cancel changes undoes them.
     Nothing else changes. HARDCODING: none new (the limits are the file's).

   v1.12.33 (3 Dec 2026, ASF Rethink C2) — KEEP AS DRAFT FINDS THE PUBLISHER ON THE PAGE. v1.12.32 looked for
     TA_CONFIG.publisherId, which TA Studio does not set, so Keep as draft never showed there. It now reads the page's
     publisher the way this file already does for uploads and new customers (asfPublisherId: #title-admin-id
     data-pub). Nothing else changes. HARDCODING: none new.

   v1.12.32 (3 Dec 2026, ASF Rethink C2 · Drafts tab) — KEEP AS DRAFT, AND A DRAFT FINISHED HERE.
     Ruled (scoping, Drafts point 1 "From the form", and Jeff 3 Dec): an unfinished new article, event or listing is
     kept as a draft in our own store (ix-content /drafts), not created in Webflow. And a draft finished in this form
     is deleted only once Webflow shows the item it became.
       · KEEP AS DRAFT. A new article (ta-asf-article v1.0.53 puts the button on the gold rail), event or listing (a
         button beside Create in the action bar) can be kept as a draft. What is filled in goes to POST /drafts/save
         (kind article, event or listing; status ok; no print item) with the form's values, the photos it uses
         (their MEDIA ids and links) and its print source. The form then closes with no "Leave site?" box: nothing
         is lost. A form opened from a draft keeps it into the same draft. Ads are not drafted.
       · open({ draft: { id, kind }, jumpTo }): the Drafts tab (ix-drafts v1.0.0) opens the form from a draft.
         jumpTo ('f:bodyHtml', 'ch:pictures', 'compare') is passed to the Article form, which goes there once drawn.
       · A FINISHED DRAFT. When the create succeeds, the new item is read back from Webflow through the Data Worker
         (GET /asset, tried three times over about 10 seconds). Only when it is there is the draft deleted
         (POST /drafts/delete, why finished, with the item id). Not there, or the delete fails: the draft stays and
         a toast says so. A failed create leaves the draft untouched.
     Needs ix-content v1.7.2 (/drafts) and TA_CONFIG.contentUrl and publisherId. HARDCODING: HC-P-C2-3 (the three
     read-backs, 0, 3 and 8 seconds after the create) and HC-P-C2-4 (the words "Keep as draft").

   v1.12.31 (2 Dec 2026, ASF Rethink A5 · Start screen) — A NEW ARTICLE STARTS ON THE START SCREEN.
     Ruled (Jeff, 2 Dec): the start screen is the first step inside the New Article Record form, and every new
     article starts there. The screen itself is ix-article-start v1.0.0, drawn by ta-asf-article v1.0.46.
       · open({ mode:'create', assetType:'article' }) sets S.start:
           - no words or files given (Content Library, Studio): step 1, Where it comes from;
           - start: { source:'print', job } (Create from print v1.3.0: the Allocator's Create, the Picker's
             tile): step 2 with that print item picked;
           - prefill or prefilledMediaIds given (Intake, Bundles, the Canvas, the Transcriber): those go into the
             article as before, and the screen opens at step 3 (Is it already here?) with the headline they hold.
           - start: false: no start screen (for a caller that must open the bare form).
         Without ix-article-start on the page, S.start stays empty and the form opens as before.
       · NEW InbxASF.startApply({ prefill, prefilledMediaIds, prefilledMedia, bodyFromReader, printSource,
         printIssueSource, afterCreate, onClosed }): the start screen's "Fill in the form". It does what open()
         did with those values (prefill and files count as changes; Print source and the print page for Compare
         with print; the caller's hooks), marks the start done and draws the form. Refused (false) when the form
         is not a new article on its start screen.
       · PRINT SOURCE FROM THE ALLOCATOR. startApply fills Print source (ARTICLES print-issue) with the print
         issue's name when it is empty. On Edit, an article whose Print source is empty but which the Data Worker's
         /article-print links to a print item gets that issue's name filled in, as a change (gold), so Save writes
         it; nothing is written without a Save.
     HARDCODING: none new.

   v1.12.30 (1 Dec 2026, ASF Rethink A4; Jeff: "make sure that we … don't create a failure point because of a bad link
     that isn't complete") — LINKS ARE CHECKED. Every link field (URL_FIELDS: the article's button, video and audio
     links; the ad's Where a click goes and profile photo link; the property link; the event link; customer website)
     and the new-customer website:
       · When you leave the field, a link that is not a whole address ("www", "www.kitchenwise", no ending like .com,
         or a space in it) turns the field salmon and says what is wrong under it. While you type it says nothing.
       · A good link gets a small "Open ↗" under it that opens it in a new tab, so you can check it goes somewhere.
       · Save (and Create) tidies every link first (adds https:// as leaving the field already does) and stops,
         naming the field, when a link is not a whole address. Nothing is sent.
       · On the ad form, a bad Where a click goes counts as missing in section 3 and the gold bar.
     urlProblem() and blockedByLinks() are on the article bridge; ta-asf-article v1.0.44 calls blockedByLinks() first
     in its Save, before captions are written. Nothing else changed.

   v1.12.29 (1 Dec 2026, ASF Rethink A4; Jeff: "we should treat it like anything else and show the photo, not just
     simply the word attached") — THE REAL ESTATE FORM SHOWS ITS PHOTO. The Property image card drew the picture as a
     CSS background on a box the newer styles no longer size, so only the green "attached" tag showed. It is now a real
     <img> at its natural shape (as the other forms do), clicking it previews it full size, and the "attached" tag is
     gone. Replace and Preview are unchanged. Nothing else changed.

   v1.12.28 (1 Dec 2026, ASF Rethink A4 · Test 6) — TWO AD FORM FIXES.
     1 · Section 3 (Where a click goes) has a pill. It counts 1 missing when the customer record has no website and
         the link is empty (a click would go nowhere); otherwise All requirements met. The gold bar counts it too.
     2 · The picture's head line no longer wraps in the narrow Sidebar and Splash boxes: name and size on one line,
         "shown at this size in the email and on the site" under it. Nothing else changed.

   v1.12.27 (1 Dec 2026, ASF Rethink A4 · board 7; Jeff "build") — THE AD FORM, ONE COLUMN. See renderAdx():
   the customer line on top (change · Open customer record ↗), then 1 What kind of ad?, 2 The picture or The words
   (The Find fields only for a Text Ad), 3 Where a click goes, 4 Name, and More (closed). No side panel; the bottom
   bar is gold and counts what is missing; Cancel changes in edit mode. Saving and picking are unchanged.
   Events, Real Estate and Articles are unchanged. Built on v1.12.26 (edit opens read the Data Worker).

   v1.12.26 (1 Dec 2026, Make Credits · Worker Moves S1) — EDIT OPENS READ THE DATA WORKER, NOT SCENARIO 120.
   hydrateAssetViaWebhook() reads GET <Data Worker>/asset?type=&id=(&taId=) when the page names the Data Worker
   (TA_CONFIG.planBoard or planList, as ix-intake-read reads it): ix-issue-data v1.0.234, the same
   { asset, media } shape 120 answered, no Make credits. taId is TA_CONFIG.taItemId, so another title's asset is
   refused. Scenario 120 (makeWorkbenchRead) is used only on a page with no Data Worker address. The console says
   which one was read. Nothing else changed.

   v1.12.25 (1 Dec 2026, ASF Rethink A4 · Test 5; Jeff: "Needs to add PUBLISHER to form submission") — THE NEW
   CUSTOMER CARRIES ITS PUBLISHER. The new-customer form ("+ Add a new customer & ad", and the article form's new
   customer, which share it) posted to Scenario 111 (createEditCustomer) with titleSlug and taItemId but no
   publisherId, so the customer was made without its PUBLISHERS link. It now sends publisherId (asfPublisherId():
   #title-admin-id[data-pub], the value the Clients tab sends 111 as publisherId). Nothing else changed.
   INBXIFY TA Studio — ASF (Asset Submission Form)

   v1.12.24 (30 Nov 2026, ASF Rethink A4 · Pictures; Jeff 30 Nov: "we should fix it now") — THE AD FORM, F1 TO F4.
   Pairs ta-asf-article v1.0.38, ix-media-library v1.0.0 (+ CSS), ix-issue-data v1.0.232.
     F1 · ONE PICTURE, img-main. ADS has one picture field (Image Links S4d). The ad form shows one picture, and the
          Ad Type (add-type) says what it is. Ad Type is required: create stops and names it when it is not chosen.
          The Banner, Sidebar and Splash zones are gone; the form no longer reads the deleted banner-ad-link,
          sidebar-ad-link and splash-ad-link--get. Opens read img-main and add-type. The Ad Type choices come from
          ix-asset-list (TA_CONFIG.assetListUrl, /list?type=ad, as Ad Maker reads them), never typed here.
     F2 · Scenario 104 #200 and G #421 write img-main from the picture key of the ad's shape (bannerImageSrc,
          sidebarImageSrc, splashImageSrc; the keys Ad Maker sends). Create and edit send the picture under the key
          of the chosen Ad Type, with addType. House Ad sends bannerImageSrc (HC-P-A4-5). The verify step now reads
          img-main and add-type.
     F3 · PICKING WORKS AND CLOSES. "Pick the picture" opens the full-screen library (IxMediaLibrary, one-click mode):
          every picture of the title from the Data Worker (the page's MEDIA list stopped at 100). One click sets the
          picture and closes the library.
     F4 · No "OG follows Main" on ads (the ad has no OG), and the library's header names the type ("Pick the Banner
          Ad picture").
   The Article form's old MEDIA library modal (lib-open) stays for any older caller; the Article form now opens
   IxMediaLibrary itself.
   HARDCODING (provisional): HC-P-A4-4 AD_SHAPES (Ad Type name → picture key and size words); HC-P-A4-5 House Ad
   sends the banner key.

   v1.12.23 (29 Nov 2026, ASF Rethink B1 · AI Studio) — HEADERS ON THEIR OWN BUTTON; HC-021 READ AS RULED.
   Pairs ta-asf-article v1.0.35.
     1 · aiAddHeaders() (bridge): adds section headers to the body and nothing else, through ta-generate's fromBody, with
         the same rules as before (an author's own headers stand; a second press replaces the last pass's headers).
         aiUndoBody() joins the bridge. The Article form shows them as ✦ Add section headers and Undo headers on the Body.
     2 · The Article form no longer runs AI assist by itself when a new article opens: the "Generate from body" strip
         is retired (Jeff, 29 Nov). The Article form writes empty teasers from the body itself (ta-asf-article v1.0.35),
         measured to their limits. The old form (other asset types) is unchanged.
     3 · HC-021 (verbatimOnly) is read as Jeff ruled on 29 Nov: the ENGINE may never fill or change the headline,
         subtitle, banner statement, writers or photographer by itself, and aiSetField still refuses it. The AI studio
         is not the engine: it writes only words the operator chose and pressed Use on, and only after the operator
         unlocked that field ("Change … with AI"). Those words go through the form's own field setter, as typing does.
   Nothing else changed.

   v1.12.22 (28 Nov 2026, ASF Rethink A3 · The byline) — NO BYLINE IS SAVED AND READ BACK; THE ⓘ LIST IS LIVE.
   Pairs ta-asf-article v1.0.26 (+ ta-asf-article-v1.0.21.css). Needs Scenario G and Scenario 104 to map the new key
   (A3 blueprints); until they do, an article saved with the No byline choice changed reports it did not persist.
     1 · noByline (ARTICLES no-byline, Jeff added the switch 28 Nov) joins the article maps: hydrated from the
         Workbench Read answer as a boolean, dirty-tracked in the credits section, sent on edit (updateAsset) and on
         create, and checked by the save verifier like every other field.
     2 · A new article now sends hideWriterTitles and showBusinessInByline too. Before this they were sent only on
         an edit, so a new article's Titles and Business line choices were never written.
     3 · The ⓘ list of files no longer goes stale: each stylesheet's version is read from the page (its link tag),
         not typed. It named ta-asf-article-v1.0.10.css while the page loaded v1.0.20 (seed, "next ta-asf bump").
         Scenario 120's note now says it hydrates article edits too.
     Nothing else changed.

   v1.12.21 header follows.
   Pairs ta-asf-article v1.0.22 (+ ta-asf-article-v1.0.18.css).

   v1.12.21 (28 Nov 2026, ASF Rethink A2) — "LEAVE SITE?" WITH UNSAVED EDITS. Jeff, 28 Nov: the asset forms (Article, Ad,
   Event, Real Estate) get the guard ruled for the IPP. Refreshing, closing the tab or leaving the page while a form holds
   your own unsaved edits brings up Chrome's own "Leave site?" box. No box after the form's own Close form or a finished
   Save (the form is closed, or nothing is unsaved). "Unsaved" is the same test Close form uses (attemptClose): a
   changed field, or on the Article form anything its Save would write (captions, alt text, crops, ticks). Back was
   already held while a form is open (v1.3.14) and is unchanged. Nothing else changed.

   v1.12.20 (28 Nov 2026, ASF Rethink A1) — THE COUNT GOES DOWN. Jeff, 28 Nov: "It should also count down from remaining
   in a visible way." Every character counter on the asset forms now reads what is left ("23 left"), turns gold in the
   last 15 per cent and red at "0 left"; a value already over reads "N over". A range field adds its aim
   ("38 left · aim 350–400"). Every limited field that had no counter gets one under it (for example the event's name,
   description and state). Counters are larger and bold. Nothing else changed.

   v1.12.19 header follows.

   v1.12.19 (28 Nov 2026, ASF Rethink A1) — A LIMIT STOPS THE TYPING. Jeff, 28 Nov: "just not allow any more characters
   to be typed in. That's how it used to be. Go back to that on every single form."
     · Every limited field on the Article, Ad, Event and Real Estate forms gets maxlength = its limit from
       config/field-limits.json (the headline included: 60). Typing stops at the limit; a paste is cut at the limit
       and a toast says so, naming the field. A value already over its limit (an older record) can be shortened,
       never lengthened.
     · Rich text with a limit (the article body, 15,000 visible characters; the event description, 1,800) stops
       growing at its limit: a change that would pass it is taken back, with the same toast.
     · The older fields that set maxlength to twice the limit (so the count could run over) now set the limit itself.
     · Save still checks every limit (a value filled in code is not stopped by maxlength).
     Nothing else changed.

   v1.12.18 header follows.

   v1.12.18 (28 Nov 2026, ASF Rethink A1) — CLOSE FORM; THE INK RAIL ON EVERY ASSET FORM.
     Jeff, 28 Nov: "The close X needs to be replaced with a prominent button with a distinctive background colour
     from the Title colour variables, text Close form"; one save rail construct everywhere, colour A (ink).
     · Every asset form's header: the ✕ becomes a "Close form" button in the title's colour (TA_CONFIG.titleColor),
       falling back to the platform deep teal (HC-P-A1-9). Its words are white or ink, whichever reads better on
       that colour. It does what the ✕ did (asks first if anything is unsaved); Esc still closes.
     · Ad, Event and Real Estate forms: the bottom action bar becomes the full-width ink rail of the Article form.
       Cancel (outlined white) sits beside Save (gold) at the right; the Event readiness line reads in light words
       at the left. "✕ Cancel" reads "Cancel". What each button does is unchanged.
     Nothing else changed.

   v1.12.17 header follows.

   v1.12.17 (27 Nov 2026, ASF Rethink A1) — CANCEL AND SAVE TOGETHER ON THE BOTTOM BAR; THE TOP ROW STAYS.
     Jeff, 27 Nov: "Put Cancel and Save together on the bottom bar across all instances. But also fix the top row."
     · Ad, Event and Real Estate forms: the bottom action bar puts Cancel right beside Save at the right end
       (Cancel was alone at the far left). Cancel keeps what it did (close the form, asking first if anything is
       unsaved). The Event form's readiness line stays at the left.
     · The header row (the form's name, ⓘ and ✕) is fixed at the top of every asset form while the form scrolls.
     Nothing else changed.

   v1.12.16 (27 Nov 2026, ASF Rethink A1, Test 2) — THE ⓘ CAN BE SEEN, AND THE TITLE IS NAMED, NOT SLUGGED.
     Found in Test 2: on every asset form the header's ⓘ was white on the white header bar (it kept the dark-bar
     colours of v1.5.20 when v1.12.0 turned the bar white), so it could not be seen; and beside the heading the form
     showed the title's slug ("wyckoff-living-now") because TA_CONFIG has no titleName on the page.
     · The ⓘ is drawn in the ink colour with a hairline ring, the same size and place as before (all four forms).
     · The name beside the heading is the title's name: TA_CONFIG.titleName, else the page's [data-title-name]
       (as content-library reads it). A value that is only the slug is not shown: no slugs or ids on the form.
     Nothing else changed.

   v1.12.15 (27 Nov 2026, ASF Rethink A1) — WEBFLOW'S FIELD LIMITS COME FROM THE REPO'S INVENTORY.
     P16. config/field-limits.json is the one list of every Webflow field limit on ARTICLES, ADS, EVENTS and
     REAL ESTATE, built from the collection schemas by ix-asset-list /field-limits (tools/build-field-limits.mjs,
     the "Field limits" Action). It replaces CFG.webflowLimits (9 limits typed by hand on 25 Oct), which is gone.
     Retires HC-P-ASF12-1.
     · The file is read once per page, from the same commit this file came from (the address of this script),
       so a preview branch reads the branch's file and main reads main's.
     · Each limited Webflow field is matched to the form value that writes it through the hydrate maps
       (ARTICLE_ / AD_ / EV_ / RE_HYDRATE_MAP). A limited field this form never writes is not checked here and
       is logged once. Entries marked "enforce": false (P16: Article Name) are not checked.
     · The Save check works as before: every limited field, typed or filled in code, changed or not; over any
       limit, nothing is sent and one error toast names each field with its count. Rich text counts visible text.
     · If the file has not arrived yet, Save waits for it (a short info toast says so). If it could not be read,
       Save stops with an error naming the file, and the next Save tries again. No limit is ever skipped quietly.
     · Bridge gains limitsFor(type), limitCheck(), limitsReady(), whenLimits(fn) for ta-asf-article v1.0.14,
       which shows over-limit fields in its what's-left list and checks before it saves captions to MEDIA.

   v1.12.14 (23 Nov 2026, Image Links S3) — A LISTING'S PICTURE IS img-main, SENT CLEAN.
     REAL ESTATE has one picture field, img-main (raw Uploadcare link), backfilled 23 Nov.
     · Opening a listing reads img-main alone (RE_HYDRATE_MAP.mainImageSrc). property-image-link (Photo URL)
       is no longer read.
     · Create listing sends listingImageSrc clean (stripUcTransforms), as create event does since v1.12.13.
       Save on an existing listing already sent it clean (v1.11.5).
     Make 104 and G write img-main. Nothing else changed.

   v1.12.13 (23 Nov 2026, Image Links S2) — AN EVENT'S PICTURE IS img-main, SENT CLEAN.
     EVENTS has one picture field, img-main (raw Uploadcare link), backfilled 23 Nov.
     · Opening an event reads img-main alone (EV_HYDRATE_MAP.mainImageSrc). Event Hero Image (ULC) and
       Event Image URL are no longer read.
     · Create event sends eventImageSrc clean (stripUcTransforms): the MEDIA link could carry Scenario I's
       resize, and two stored hero links had one. Save on an existing event already sent it clean (v1.11.10).
     Make 104 v3.12 and G v9.13 write img-main. Nothing else changed.

   v1.12.12 (22 Nov 2026, TA Reskin S1 · Compare with print) — THE RE-READ RESULT IS ONE BOX.
     Only the lines that draw the Re-read result changed (renderPrintPanel). It wrote one .asf-print-rr box for
     the fields and a second for the body, each with its own scroll. Now one box (approved S1 board): the
     fields as a small label over each value (<dl>), a rule, then "Body" and the body with its h2, h3, lists,
     bold and italic. The box has no inner scroll; the side panel scrolls. ta-asf-article-v1.0.10.css draws it.
     Behaviour unchanged: "not applied yet", Use these / Use this as the body, Discard, the warnings above the
     box, every applied field pending with its own cancel. The ⓘ provenance names ta-asf-article-v1.0.10.css.
   Needs ix-issue-data v1.0.50 (v1.0.166 for crops). Reads Scenario 104 v3's reply.
   Needs ix-print-photo v1.0.1 (JS; CSS v1.0.0) for the print panel's photo tools.
   Needs ix-transcribe v1.1.1 for Re-read from print.

   v1.12.11 (18 Nov, Content Home S12) — NO IMAGES LEFT OVER FROM THE LAST
   ARTICLE; RE-READ SAYS WHEN THE ARTICLE GOES ON; HEADERS ARE THE READER'S.
     Jeff (18 Nov): a new article built from "Meet the Rojas Family" opened
     with four Floriani photos in Images; Re-read of the Floriani article
     stopped mid-sentence at the end of the one page it read; Create from
     print's form reported "Added 5 section headers" on top of the reading
     rules.
     · S.bundleImageIds (the Images tray's list) is emptied on every open.
       It was only ever replaced when Intake files came with the open, so
       an open with none kept the previous article's photos.
     · Re-read: when the reader says the article goes on past the chosen
       pages, the panel stays open with the next page chosen and says so;
       "show what was read" shows the partial result. The pages are the
       ix-transcribe v1.1.1 picker.
     · bodyFromReader (passed by Create from print v1.2.14, and set when
       Re-read's "Use these" replaces the body): AI assist is told the
       body's headers are the author's, so it adds none and only fills
       empty fields. The Headers rule set in the reader is the only one.
     HARDCODING: none new.

   v1.12.10 (17 Nov, Content Home S12) — RE-READ USES THE SHARED ENGINE,
   WITH READING RULES THE USER SETS.
     Jeff (17 Nov): one engine, the user sets the transcription rules.
     · "Re-read from print" (in Compare with print) now opens
       ix-transcribe's Reading rules panel: Kind, Headers, Fields (starts
       on Body only here) and Pages (the print item's whole printed range,
       shown with its PDF pages and thumbnails; + add a page; View pages).
       "Read it" reads with those rules; cancel closes the panel.
     · The result shows as before ("From print · not applied yet").
       With Fields = Everything it also lists the other fields it read;
       "Use this" fills them too (each pending, with its own cancel), and
       the body as before. If the reader ran out of room it says so above
       the result.
     · The form's own Re-read prompt (HC-P-CFP-13) and its call are gone:
       the engine's fixed rules apply (units never split, recipes, steps,
       numbered items, the source's headers kept and never added to).
       RR_MODEL is no longer used; the model is ix-transcribe's HC-IXT-1.
     HARDCODING: none new.

   v1.12.9 (16 Nov 2026, Legacy Sunset S2) — THE EVENT FORM SETS DATE PATTERN.
     WHAT WAS WRONG. Create Events sends EVENTS date-pattern (Single /
     Span / Multiple); this form never did, so an event made here had
     it blank and an edit never corrected it.
     THE FIX.
       · Opening an event loads the LIVE date-pattern options from the
         ix-asset-list Worker (TA_CONFIG.assetListUrl), as the RE form
         loads its options. No option id is written in this file.
       · Create sends datePattern: Span when an end date is set and is
         a different day from the start, otherwise Single. Matched by
         label, the same labels Create Events uses (HC-P-CE-2;
         HC-P-ASF-LS2-1 here).
       · Edit: when any date or time changes, the same rule is sent with
         the four date keys. An event stored as Multiple (only Create
         Events makes those; this form edits one start and end) keeps
         Multiple, so an edit never flattens it.
       · If the options cannot be loaded, nothing is sent for the
         pattern (as before) and the console says why. 104 v3.10 and
         G v9.11 already map datePattern; G keeps the stored value when
         none is sent.
     Nothing else changed. CSS unchanged.

   v1.12.8 (11 Nov, Grab from print + the spread) — Jeff, 11 Nov.
     · SHOW THE SPREAD. The print panel's page bar gains a "Show the
       spread" tick. With it on, the page you are viewing and the next one
       are drawn side by side as one picture (IxPrintPhoto.stitch), so a
       photo across the gutter can be boxed in one go. Turn to the left-
       hand page first. The crop is cut from both pages drawn at RR_WIDTH
       and joined, so it stays sharp. The tick replaces Re-read's "This
       page and the next" (same flag, S.printTwo): one control, not two.
       Re-read reads both pages while the spread shows, as before.
     · GRAB FROM PRINT (new action print-grab). ta-asf-article v1.0.13's
       button in the Images area opens the print panel with the photo box
       already switched on. Compare with print on the Body row is
       unchanged, for checking the words.
     · Turning the spread on or off clears a box in progress.

   v1.12.7 (11 Nov, Print Photo on Edit Article) — A PHOTO FROM THE PRINT
     PAGE, ON THE EDIT ARTICLE FORM. Spec: Print-Photo-Edit-Article-
     Scoping-v0_1.md (decisions 1 to 5 YES, Jeff 11 Nov).
     · The print panel (Compare with print) gains "Select a photo on the
       page" in its page bar. Drag a box round a photo; the panel shows
       the crop with Find the source, Generate a similar one and Save the
       crop. All of it is ix-print-photo, the code Create from print used
       until v1.2.7; one session per open form (S.printPhoto).
     · The crop is cut from the page drawn again at RR_WIDTH (1600 px,
       the width Re-read already uses, HC-P-CFP-12), so Claude sees a
       sharper photo than the 900 px view. No new constant.
     · Use this photo: Scenario L makes the MEDIA row (as in Create from
       print), then ta-asf-article v1.0.12's addPrintPhoto puts it in
       Images and, when the article has no Main, makes it Main, pending
       until Save (decision 2). The print panel closes so the photo is in
       view. Older ta-asf-article: the photo joins Images only.
     · While selecting, a click on the page no longer opens full size.
     · Turning the page or closing the panel clears the box.
     · ix-print-photo joins the ⓘ provenance list, read live.
     · Without ix-print-photo on the page the panel says so in place of
       the button. Compare with print and Re-read work as before.

   v1.12.6 (8 Nov, Inset Photo S3 · Test and fix) — AN ARTICLE SAVE NO
     LONGER SENDS THE OLD ARTICLES ALT FIELD. Found in S3 test 1: changing
     Main (to an inset photo) failed every Save with "NOT SAVED:
     mainImageAlt — written with a different value". Scenario G no longer
     writes ARTICLES alt-text-for-image (Image Fields step 7), so the echo
     came back null while the form had sent the Main alt, and the check
     refused the whole Save. The Main photo's alt lives on its MEDIA row:
     ta-asf-article saves it there through Scenario G updateMediaText and
     checks it, and Scenario B writes it for a new inset photo.
     · applyImageGroup no longer puts mainImageAlt in the Article payload.
     · Hydrate still reads alt-text-for-image as the form's fallback for
       articles whose MEDIA row has no alt yet. Nothing else changes.

   v1.12.5 (8 Nov, Inset Photo S2 · Build) — THE SHARE IMAGE TAKES THE
     CROP THE EDITOR LINED UP. ARTICLES has no MEDIA id for the OG photo;
     the article page's share card is the link stored in main-image-for-og,
     written here at every Save with the OG crop already in it. So the
     moved crop has to be written into that link. One new key:
     · S.article.ogCropAt ('Xp,Yp', or empty). ta-asf-article v1.0.11 sets
       it from the OG photo's MEDIA image-recipe. applyImageGroup builds
       the OG link with Uploadcare's positioned crop in place of
       smart_faces when it is set; empty keeps CFG.transforms.og exactly
       as before. It is checked against the form 'Np,Np' (0 to 100) and
       anything else is ignored.
     · ogCropAt joins VERIFY_SKIP: it has no ARTICLES slug of its own. Its
       effect is verified through ogImageSrc, which is (main-image-for-og
       echoes the link that carries the position).
     Ruled 8 Nov (2A): an article whose OG photo was re-cropped while
     editing another article keeps its old framing until it is saved.
     Nothing else changes.

   v1.12.4 (29 Oct, Image Fields S1) — THE ARTICLE STORES ONE CLEAN MAIN
     URL. Jeff ruled (29 Oct): each article keeps one clean Main URL (host
     and photo ID, nothing after) and every size is made where the picture
     is shown (Data Worker v1.0.123+, ix-uc). Three changes:
     1 · Save sends the Main link clean. applyImageGroup sends mainImageSrc
         as the bare photo link, not with CFG.transforms.main
         (resize/1600) added. The OG link is unchanged: the photo plus the
         one OG crop (CFG.transforms.og). The form's own previews still
         size themselves (mainImageDisplayUrl, mainImagePreviewUrl).
     2 · Hydrate reads one field each. mainImageSrc from
         main-image-ulc-link---1-1-ratio only (native main-image is being
         deleted); ogImageSrc from main-image-for-og only (og-image-url is
         being deleted; it matched main-image-for-og in all 63 articles
         that had it).
     3 · The MEDIA picker cards (renderPickerMediaCard) show a small
         preview (pickerThumbUrl) instead of the full MEDIA original.
     NOT CHANGED, ON PURPOSE: mainImageAlt still hydrates from
     alt-text-for-image and is still sent. ta-asf-article already shows
     and saves the Main alt on the MEDIA row; the article field is only
     its fallback. It goes when the 12 article alts are copied to MEDIA
     and Scenario G v9.4 stops writing alt-text-for-image; dropping it
     sooner would let G v9.3 blank those 12.

   v1.12.2 (26 Oct, November Build) — AD NAMES: "<Customer> · <Set name>".
     Jeff ruled (26 Oct): a customer can have several ad Sets (one ADS
     record each), so an ad is named "<Customer> · <Set name>". Was
     "<Customer> (Ads)", locked, so two Sets of one customer had the
     same name.
       · The customer part comes from the advertiser pick and is locked.
       · Set name is a field under the heading. A new ad starts with this
         month and year ("Nov 2026"); rename it to the campaign if you
         like. The heading shows the full name as you type.
       · Editing an existing ad: a name already in this form shows its
         Set name; an older name ("X (Ads)" or just "X") shows an empty
         Set name and keeps its name until you type one.
       · Cancel on Set name puts the name back.
     HARDCODING (provisional)
       HC-P-ASF122-1  the separator " · " and the default Set name
                      (short month + year, en-US).

   v1.12.1 (26 Oct, November Build) — ROOM TO BREATHE; LISTINGS FROM A URL.
     Jeff, on the live v1.12.0 Event form: too crammed at the top; the
     URL box is central and easy to miss; use the vertical space.
       · The heading row has more padding.
       · Paste-a-URL is a "Start here" step: its own panel with a title,
         one line on what it does, a tall input and button.
       · Event form rows, bands and columns have more air; inputs 36 px.
       · The description toolbar wraps instead of running off the box.
     Real Estate gets the same URL fill (create only): paste one home's
     listing page → address, price, beds, baths, sq ft, MLS, brokerage,
     description (word for word), Listing Phase (the model picks one of
     the title's live phase labels, or none; the printed status then
     goes to Phase note), the link, and the page's photos to pick from.
     A phase that hides the price (Sold) switches Hide price on, as
     choosing it by hand does. Needs extract-event v1.3.3.

   v1.12.0 (26 Oct, November Build) — THE EVENT FORM FITS ONE SCREEN.
     Built to Event mockup v0.2 with Jeff's changes of 26 Oct (blue dot
     instead of "from page", legend at the bottom, 1500 px): no page scroll.
       · Every form: the heading ("New Event Record") and the title's
         name share one row with the close button; the old thin context
         line above it is gone.
       · Event form, up to 1500 px wide, three columns with coloured
         bands — What (name, description), When & where (start, end,
         venue, room, street, city/state/zip, link), Picture & credit
         (event image, the page's photos, From library / Upload,
         sponsor, print issue). Labels sit beside their fields.
       · The fill-from-URL box is one row.
       · A value filled from the event page carries a small blue dot
         at the right end of its field; editing the field removes it
         (gold border and cancel as everywhere). The legend sits in the
         bottom bar with the readiness ticks (name, description, start,
         venue, image).
       · The description fills its column and scrolls inside itself.
       · Opening the MEDIA picker swaps it into the third column.
     Saving, hydrating, the URL fetch and image conditioning are
     unchanged: the same field keys and actions.
     HARDCODING (provisional)
       HC-P-ASF120-1  1500 px form width; column split 1.25 / 1 / .85;
                      band colours (What blue, When & where amber,
                      Picture & credit green); dot colour #3B82F6.

   v1.11.17 (26 Oct, November Build) — THE HEADER IS READABLE.
     v1.11.16 drew "New Event Record" straight on the dark backdrop
     behind the form, dark on dark. The heading now has the form's own
     white ground, full width, so it reads as the top of the form.

   v1.11.16 (26 Oct, November Build) — A PROPER HEADER ON EVERY FORM.
     Jeff: the form needs a real header saying what it is, e.g.
     "New Real Estate Record". Under the small context line, every form
     (Article, Real Estate, Event, Ad) now opens with a large Fraunces
     heading: "New <type> Record" when creating, "Edit <type> Record"
     when editing. Drawn by renderContextBar, which the Article module
     also uses, so all four forms get it. Styles injected (fold into
     the next ta-asf CSS).
     HARDCODING (provisional)
       HC-P-ASF16-1  the words "New … Record" / "Edit … Record" and the
                     type names Article, Real Estate, Event, Ad.

   v1.11.15 (26 Oct, November Build) — "SHOW PHASE TAG" ON LISTINGS.
     Jeff ruled (26 Oct): On the Market cards carry a phase tag on the
     photo's corner; it is switched off for a listing whose photo keeps
     the print's own SOLD / UNDER CONTRACT banner.
       · Real Estate section: a "Show phase tag" switch beside Hide price.
         On for a new listing.
       · Stored in Webflow as the Switch `hide-phase-tag` (inverted), so
         every listing made before the field existed shows the tag.
         The form holds showPhaseTag and sends hidePhaseTag = its opposite,
         on create (Scenario 104 v3.1) and on edit (Scenario G v9.2).
       · Cancel and the gold changed border work as for every switch.

   v1.11.14 (25 Oct, November Build) — GARBLED SYMBOLS ARE REPAIRED.
     WHY. Taylor Thomas's title arrived as "CFPÂ®,Â AEPÂ®": UTF-8 text
     read somewhere upstream as Windows-1252, so ® became Â® and a
     non-breaking space became Â + space. Same fault turns ’ into â€™,
     — into â€", é into Ã©.
       · fixMojibake() finds those byte runs and decodes them back to the
         intended character. A run is only replaced when it decodes as
         valid UTF-8, so real accented text is never touched.
       · Applied to every text and metadata file the form opens with
         (body, sidecar, identity fields) and to every prefilled field.
       · Single-line fields also turn non-breaking spaces into plain
         spaces and squeeze doubled spaces.
     The upstream fault (Scenario B or the html-clean Worker reading the
     file as Windows-1252) still needs fixing at source.

   v1.11.13 (25 Oct, November Build) — PHOTOS MADE ELSEWHERE ON THIS PAGE
   REACH THE FORM WITHOUT A RELOAD.
     WHY. A photo generated in Create from print became a published,
     Available MEDIA row, but the form never showed it: Add from library
     and the tray read the MEDIA rows the page was painted with, plus
     photos uploaded inside the form. Anything created another way
     was invisible until a reload.
       · New InbxASF.addMedia(rec): any tool on the page can register a
         MEDIA row it created ({ mediaId, imageUrl, name, ... }). Kept in
         a page-level list that survives closing and reopening the form,
         and merged into every MEDIA lookup (library, tray, zones).
       · Opening with prefilledMedia now registers any image the page
         does not have, from the URL the caller passed, so a generated
         photo ticked in Create from print lands in the tray.
       · A row that later appears in the page DOM wins; no duplicates.

   v1.11.12 (25 Oct, November Build) — WEBFLOW'S LIMITS ARE CHECKED
   BEFORE SAVE, AND A REFUSED PUBLISH IS SAID OUT LOUD.
     WHY. "Meet The Dooners" was created with a 71-character sub-title.
     Webflow caps it at 60 and refused to publish, saying only
     "Validation Failure"; Make went green, the form said "created",
     and the article sat as a draft the Picker and Allocator could not
     see. The sub-title box has maxlength, but Create from print fills
     it in code, which maxlength does not stop.
     1. CFG.webflowLimits holds Webflow's own field limits per asset
        type (read by Jeff from the collection settings, 25 Oct).
        Save checks every limited field, typed or filled in code,
        changed or not — Webflow validates the whole item. Over the
        limit: one error toast names each field and its count, and
        nothing is sent. Rich-text fields count visible text.
     2. Scenario 104 v3 replies with published true/false and
        publishError. On published:false the form says the item was
        created as a draft and Webflow refused to publish it, stays
        open in edit mode (so the next Save edits, not duplicates),
        and does not close or open the Workbench.
     3. An edit save whose reply says published:false (Scenario G,
        once it carries the same final check) is treated as a failed
        save; edits stay dirty.
     HARDCODING (provisional)
       HC-P-ASF12-1  CFG.webflowLimits mirrors Webflow field settings.
                     Platform-level (Webflow's schema, not a tenant's),
                     but two copies: change one in Webflow, change it here.


   v1.11.11 (13 Oct, ASF Where it runs) — SECTIONS CARRY THEIR TYPE,
   PRODUCT AND MNLS.
     · readSections() items keep blockType, product { id, name } and
       mnls { id, name } from the Data Worker's /sections. They were
       dropped before.
     · sectionsLegacy() answers the route's legacy block
       { productField, mnlsField }. The Article form fills Product
       Library and MNLS from the Section only when productField is set,
       so nothing is cleared before the SECTIONS field exists.
     · Nothing else changed.

   ============================================================
   v1.11.10 notes follow.
   Pairs ta-asf-article v1.0.8. CSS unchanged (ta-asf-v1.6.4.css +
   ta-asf-layout-v1.8.2.css); the few new rules are injected below.

   ────────────────────────────────────────────────────────────
   v1.11.10 (11 Oct, IPP Build S11) — EVENTS AND ADS CAN BE EDITED;
   EVERY FIELD THE FORM OFFERS IS SAVED. Pairs Scenario G v8 and
   Scenario 104 v10.2 (import both before using this version).

     RULE (Jeff, 11 Oct). Whatever a form offers on create must be
     editable, and everything it offers must actually be saved.

     EVENTS
       · Edit-save is on: Scenario G v8's event route writes every field
         104 writes on create, dates included (G works out the dt-*
         fields in the title's time zone, as 104 does). Any change to a
         date or time sends all four date fields, so G always has a whole
         start and end to work from.
       · The link is eventLink (EVENTS event-link, "Event Link - GO",
         what 206 reads). eventRedirectLink is retired; 104 v10.2 and
         G v8 still accept the old key from older callers.
       · Opening an event reads the live EVENTS fields: event-link,
         venue-room, event-state, venue-zip, the hero
         (img-main from v1.12.13) and event-sponsor-credit.
         Dates and times are read back from event-start / event-end in
         TA_CONFIG.titleTimezone (America/New_York when unset, the same
         default 104 uses); before, a date opened blank and times never
         opened at all.
       · Removed (ruled 11 Oct, never saved by 104): the Customer
         (sponsor) picker, Availability, and the Social / OG image. The
         sponsor is now "Sponsor credit", plain text in
         event-sponsor-credit (an event's sponsor is the event owner's,
         not the publisher's advertiser).
     ADS
       · Edit-save is on: G v8's ad route writes every field 104 writes.
       · Product Library picker added (create and edit). 104 writes
         product, and MNLS from the product.
       · Each creative's picture is the single source for its own field
         (ruled 11 Oct): banner picture -> banner-ad-link, sidebar
         picture -> sidebar-ad-link, splash picture -> splash-ad-link--get.
         The three typed "Link – GET" boxes are gone; they held the same
         picture address and were labelled as if they were the click.
         The click is Redirect Link – GO.
       · Picking a banner no longer copies it into an empty sidebar
         slot. That "OG follows Main" rule is for articles and listings.
       · Opening an ad reads the fields the form shows (it read older
         slugs into keys the form never used, so an ad opened mostly
         blank).
     SECTIONS
       · The Section list comes from the Data Worker's GET /sections
         (ix-issue-data v1.0.35): this title's rows plus the shared ones
         (title field blank). Address: TA_CONFIG.sections, else derived
         from TA_CONFIG.planList (HC-P-CFP-11 class). No page fallback:
         if the route fails the list says why. The T-A page's SECTIONS
         Collection List can be removed once this is live.
     EDITING RULES (standing)
       · Customer and Product pickers on the ad and event forms carry the
         gold border and a small cancel link, like every other field.
         Cancel on the advertiser also puts the ad name and the
         advertiser's profile back.
       · A picture slot that changed gets the gold border and a cancel
         link; cancel restores the picture, its MEDIA id and alt text.
       · A typed field shows its cancel link as soon as it changes (it
         used to appear only after the next repaint).
       · A pick on a new form also shows gold, as typed fields always did.

     HARDCODING (provisional)
       HC-P-S11-4  EVENT_G_KEYS / AD_G_KEYS: the state keys Scenario G v8
                   takes per type, and AD_SAVE_KEYS (form key -> G key).
       HC-P-S11-5  EV / AD verify maps (state key -> live slug).
       HC-P-S11-6  America/New_York when TA_CONFIG.titleTimezone is unset
                   (same default as 104 and content-library).
       HC-P-S11-7  /plans -> /sections when TA_CONFIG.sections is unset.

   ────────────────────────────────────────────────────────────
   v1.11.9 notes follow.
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.6.4.css — UNCHANGED at v1.6.4.
   Pairs with ix-modals-v1.0.3.css (.ix-modal--wide, library modal).
   ta-asf CSS unchanged at v1.6.4 + ta-asf-layout-v1.8.2.css.
   ARTICLES are drawn by ta-asf-article (JS v1.0.3+), which needs
   ta-asf-article CSS v1.0.5+ and ix-form-controls-v1.1.0.css.

   ────────────────────────────────────────────────────────────
   v1.11.9 (8 Oct) — Compare with print opened on the cover for print items
     from issues built before pdf-page existed. It now falls back to the
     printed page (pdfPage, else page, else 1), as the Allocator does.

   v1.11.8 — COMPARE WITH PRINT, AND RE-READ THE BODY FROM PRINT
   (Create from print, P1.5, 8 Oct 2026). Pairs ta-asf-article v1.0.7
   + ta-asf-article-v1.0.6.css. Needs ix-pdf-pager v1.0.0+ on the page.

     WHY (Jeff, 8 Oct). An article built from print has its printed
     page. It should stay beside the body as the thing to check against:
     a wrong title, a section break in the wrong place, a Q&A split by an
     invented header. And when the text that came in is bad, the body
     can be read again straight from the print.

     WHERE THE PRINT COMES FROM
       · Create from print passes open({ printSource: { pdfUrl, pdfPage,
         issuePages, issueName, page, printTitle } }).
       · Editing an article: the form asks the Data Worker which print
         item names this article (GET /article-print?articleId=, ix-issue-
         data v1.0.20). Address: TA_CONFIG.articlePrint, else derived from
         TA_CONFIG.planList (/plans -> /article-print), HC-P-CFP-11. No
         answer, no link: an article not from print shows nothing new.

     WHAT THE OPERATOR SEES
       "Compare with print \u2192" on the Body row, beside See raw text.
       It swaps the right column for the print panel (same swap as See
       raw text): the printed page, page turn, Open full size, and
       "Re-read the body from print". Re-read sends the page(s) on screen
       (one, or two with "This page and the next") through the Anthropic
       proxy and shows the result in the panel as a proposal. Nothing
       changes until "Use this as the body". Then the body is a pending
       change like any other: gold, and the Body row's cancel puts the old
       body back. Discard drops the proposal.

     THE RE-READ PROMPT keeps printed section headers and invents none,
     and keeps every question with its answer (the Q&A split Jeff fixed
     by hand). Section headers, if wanted, come from AI assist, which has
     its own Q&A guard since ta-generate v1.1.4.

     HARDCODING (provisional)
       HC-P-CFP-11  /plans -> /article-print when TA_CONFIG.articlePrint
                    is unset
       HC-P-CFP-12  RR_MODEL 'claude-opus-4-5', the model the Transcriber
                    uses for the same job; RR_WIDTH 1600 px page render
       HC-P-CFP-13  the re-read prompt (English, platform rules)

   ────────────────────────────────────────────────────────────
   v1.11.7 — A CALLER CAN FINISH THE JOB AFTER A CREATE (Create from
   print, P1, 8 Oct 2026).

     WHY. Create from print (ta-create-from-print v1.0.0) opens this
     form seeded from the Intake files the operator confirmed. When
     the article is created, the print item it came from must point at
     it (Scenario 103B link), and the Picker tile it came from must
     hold it (Scenario 124 fill). The ASF does not know about either,
     and should not. So open() now takes three optional caller hooks.
     No existing caller passes them, so nothing else changes.

     open({ ..., afterCreate, onClosed, noWorkbench })
       · afterCreate(newId, { name, assetType }) -> Promise<{ ok, note,
         error }>. Runs after a successful Article create, AFTER the
         OBLIGATION step (S.afterCreate, v1.11.0) has answered. A paid
         article whose obligation step fails still stays open, exactly
         as before, and the caller hook does not run until the operator
         saves again. The form waits for the hook, shows its note in the
         success toast, and on { ok:false } says "Article created, but
         <error>" in an error toast. The article itself stays created
         either way, so the form still closes; the caller shows the
         failed write with its own retry.
       · noWorkbench: true skips the v1.3.17 jump to the Asset
         Workbench after a create. The operator goes back to the
         surface that opened the form instead.
       · onClosed({ created, name }) runs once, on every close (saved,
         cancelled, or closed after a failed step). created is the new
         article id when this open created one, else null.

     Article creates only. RE, Event and Ad creates ignore the hooks
     for now (no caller needs them yet).

   ────────────────────────────────────────────────────────────
   v1.11.6 — THE SUCCESS TOAST OUTLIVES THE FORM.
     Test 26 Sept: an RE edit saved (green) but the toast vanished in a
     split second. The toast lives inside the ASF overlay, and every
     success path closed the overlay 350ms later, taking the toast with
     it. Every success close now goes through closeAfterSuccess():
       · IxToast on the page (ix-success-toast): the same message is
         shown on the page-level rail, then the form closes. 'ok' is
         honest here: it is only reached after the write was
         confirmed (verifySave field match, or the create's success
         check, unchanged from before).
       · No IxToast: the form stays open 2.4s so the in-form toast can
         be read, then closes.
     Five call sites: RE / Event / Ad create, Article save, Article
     save with gallery.

   ────────────────────────────────────────────────────────────
   v1.11.5 — RE FORM ON THE NEW RE LISTINGS SCHEMA (ruled 26 Sept).

     WHAT WAS WRONG. The RE form still had the old field set: free-text
     "Display status", "Property features", and a fixed Available / Used
     list that Scenario 104 ignored. RE_HYDRATE_MAP read slugs that were
     deleted on 25 Sept, and saving an edited listing was switched off.

     THE FORM NOW HAS
       · Listing Phase — a dropdown of the LIVE options of RE LISTINGS
         `listing-phase`, read from the ix-asset-list Worker
         (TA_CONFIG.assetListUrl, same key as content-library v1.0.83).
         Sends the option id. A new option in Webflow appears with no
         code change. Nothing is hardcoded.
       · Phase Note — optional text that replaces the phase wording on
         display. Same state key as before (propertyStatus) so 104's
         mapping to `phase-note` is unchanged.
       · Rule (26 Sept): at least one of Listing Phase or Phase Note.
       · Hide Price — switch (`hide-price`). Choosing a phase that hides
         price (platform rule, today "Sold": HC-P-AL-1) turns it ON as a
         pending change with a gold border and a cancel link. Moving to
         a phase that does not hide price undoes only an automatic
         switch-on; a switch the operator set by hand is left alone.
       · Bedrooms, Bathrooms, Sq ft, Brokerage (plain text).
       · Description (was "Property features") → `property-description`.
       · Record Status — the internal Available / Archived option
         (`listing-status`), live options from the Worker. Replaces the
         fixed Available / Used list. New listings default to the option
         labelled "Available" (provisional HC-P-AL-5).
       · Asking price is a Number field in Webflow. The form strips "$",
         commas and spaces before sending, so "$1,200,000" saves.

     SAVING AN EDITED LISTING. commitSaveDraft() now sends RE edits to
     Scenario G `updateAsset` (assetType 'realestate'), dirty fields
     only, keyed by ASF state keys. REQUIRES the Scenario G RE route
     (built alongside this version). Until that route is live the save
     reports NOT SAVED (TOAST-TRUTH), it never pretends.
       · The Article image group (transforms, OG) is not applied to RE.
         The property image is sent raw, as 104 writes it on create.
       · Alt text has no RE LISTINGS field; it is not sent on edit.
       · verifySave() checks RE fields against RE_HYDRATE_MAP.
       · verifySave() now accepts a cleared field or a switch turned off
         that comes back ABSENT from the echo. Webflow omits empty fields
         from fieldData, so "absent" is the correct answer to "cleared".
         Applies to every asset type.

     ALSO
       · RE_HYDRATE_MAP rewritten to the live slugs (screenshot 26 Sept).
       · snapshotOriginals() includes the RE keys (CFG.reFields), so
         cancel reverts an edited listing to its saved value, not blank.
       · renderSwitch() shows the field cancel link (standing rule).
       · renderSelect() takes disabled + a note line.
       · The Save button shows an animated spinner while saving.

     104 PAIRING. Needs Scenario 104 v9.10-re-phase (writes listing-phase,
     hide-price, bedrooms, bathrooms, sq-ft, brokerage, listing-status,
     hero-image-media-item). With v9.9 the new fields are dropped.

   ────────────────────────────────────────────────────────────
   v1.11.4 — RE LISTING STATUS IS FREE TEXT (ruled 25 Sept).

     WHAT WAS WRONG. The RE form's "Listing status" was a dropdown with
     a fixed list (Active, Coming Soon, Pending, Sold, Withdrawn). That
     list was a hardcode, and the ruling is that the realtor's wording
     is free text: it lands in RE "Display Status" (slug `status`).
     Scenario 104 v9.8 now writes it there; before v9.8 it went into
     the internal Status option (slug `listing-status`) by mistake.

     THE FIX. The dropdown becomes a text box labelled "Display status".
     Still required, as before. Edit mode now reads the saved value from
     the right slug (`status`); RE_HYDRATE_MAP looked for
     `property-status`, which does not exist, so an existing listing's
     wording never showed.

     NOTHING ELSE CHANGED. Everything else is byte-identical to
     v1.11.3 apart from the version strings.

   ────────────────────────────────────────────────────────────
   v1.11.3 — MAIN IS STORED UNCROPPED (ruled 25 Sept).

     WHAT WAS WRONG. CFG.transforms.main was scale_crop 1200x1200
     smart_faces, so every Main was cut to a square before anything
     showed it. An oddly shaped photo lost most of itself on the
     article page, and the newsletter engine — which already crops
     per block variant (Δ-103: split 1:1, hero 16:9, matted 4:3) by
     appending its own scale_crop — was cropping the square again.

     THE FIX. Main is stored resized and compressed, never cropped:
     -/resize/1600x/-/format/jpeg/-/quality/better/ (JPEG kept for
     email clients). Each place crops for itself: the newsletter
     engine per variant, web frames with object-fit, OG with its own
     fixed crop (unchanged, social platforms need ~1.91:1). Applies
     on every save, so existing articles switch at their next save.
     NOTE for the data reference: ARTICLES main-image-ulc-link---1-1-
     ratio no longer holds a 1:1 image; the slug is legacy.

   ────────────────────────────────────────────────────────────
   v1.11.2 — HEIC / HEIF PHOTOS SHOW IN THE BODY.

     WHAT WAS WRONG. Body photos keep their bare Uploadcare URL (by
     design, matching ta-rte). A HEIC or HEIF file is served as HEIC,
     which Chrome, Firefox and Edge cannot display — a broken image in
     the editor, and on the published page outside Safari. Main and OG
     were fine: their transforms always convert to JPEG.

     THE FIX. insertImageIntoBody() gives HEIC / HEIF photos (by MIME
     type or file extension) Uploadcare's JPEG conversion,
     CFG.transforms.inlineConvert. Every other format keeps the bare
     URL exactly as before. fireUpload passes the file's MIME type.

   ────────────────────────────────────────────────────────────
   v1.11.1 — A PHOTO UPLOADED INTO THE BODY CARRIES ITS MEDIA ID.

     WHAT WAS WRONG (since v1.1.9). "↑ Upload" in the body toolbar put
     the photo into the body the moment Uploadcare answered, with
     mediaId '' — Scenario B had not made the MEDIA row yet. So the body
     copy carried no data-media-id: the save's inlineMediaIds missed it,
     the MEDIA row was never linked to the article, and the Article
     form's Images column listed that photo as "Unused" although it was
     in the body.

     THE FIX. fireUpload() waits for Scenario B's confirmed mediaItemId
     and only then inserts the photo, with that id, at the cursor saved
     when Upload was clicked. If Scenario B does not confirm, nothing
     goes into the body (no orphan photo) and the toast says so.

     ALSO. The missing-module notice no longer names a fixed module
     version (v1.11.0 said v1.0.0 after v1.0.1 shipped). PROVENANCE
     lists the current ta-asf-article CSS.

   ────────────────────────────────────────────────────────────
   v1.11.0 — THE ARTICLE FORM MOVES TO ITS OWN MODULE.

     WHY. This file is 15,660 lines. The reordered Article form
     (mockup v0.10, ruled 24 Sept) lives in ta-asf-article-v1.0.0.js
     so that future Article changes never touch this file. Ads,
     Events and RE behave exactly as in v1.10.0.

     THE HAND-OFF. render() gives the panel to window.InbxASFArticle
     when the asset type is Article. The module draws the form once
     per open and patches it afterwards. Every overlay event is
     offered to the module first (articleTakes). The pickers, the
     library modal and the new-customer modal are still drawn here,
     in the picker host, exactly as before.

     NO FALLBACK (ruled 24 Sept). If ta-asf-article is not on the
     page, opening an Article shows an error that names the missing
     file. The v1.10.0 Article renderers below are unreachable and
     are removed in a later version.

     THE BRIDGE. getArticleBridge() hands the module the functions it
     reuses instead of copying: save and create (with TOAST-TRUTH
     verification), hydrate, uploads, the library modal, AI assist,
     the pickers, the new-customer path, gallery helpers and the
     inline image insert. One copy of each, so they cannot drift.

     SMALL CHANGES THE MODULE NEEDS, all Article-only unless noted:
       · S.openSeq / S.baseSeq / S.hydrated / S.hydrateFailed tell the
         module when to rebuild and when to re-take its baseline.
       · aiAssistEligible() also allows edit mode on the new form (the
         mockup shows AI assist on edit). Auto-run stays create-only.
       · hasRTPChange() is defined. v1.10.0 called it without defining
         it, so Save with no dirty fields threw a ReferenceError.
       · setSaveButtonState() also tells the module.
       · verifyToast() and the create toast carry the module's
         caption/alt note (S.saveExtraNote), in success and failure.
       · hydrateAllMedia() and the edit hydrate keep caption and
         alt-text from MEDIA (data-caption / data-alt-text on the page,
         caption / alt-text in the Workbench Read media fieldData).
       · insertImageIntoBody() and the inline range capture find the
         module's editor (trix-editor.asf2-rte) as well as the old one.
       · _internal.setMainImageFromMedia: on the Article form a
         generated image joins the tray instead of becoming Main
         (ruled 24 Sept). ta-image-gen is unchanged.
       · attemptClose() asks before discarding caption/alt edits too.
       · ARTICLE_HYDRATE_MAP gains isPaid ('paid-article') so the Paid
         switch hydrates and its save is verified.
       · Upload toast on the Article form says "added to Images".
       · PROVENANCE lists the files actually on this surface.
       · FIX (found in testing): inlineMediaIdsFrom() read only rendered
         <img data-media-id>. Trix stores an inline photo inside its
         attachment data, so edit saves sent inlineMediaIds: [] and
         Scenario G never linked those MEDIA rows. It now also reads the
         attachment data (the same reader createAsset already used).
       · commitCreateArticle() runs S.afterCreate(newId) before it
         closes, so a new paid article can connect or create its
         OBLIGATION (which must point at an article that exists). A
         failed obligation step keeps the form open, in edit mode,
         with the obligation still pending, and says so.

   ────────────────────────────────────────────────────────────
   v1.10.0 — IMAGES ARE CHOSEN WHERE THE ARTICLE IS WRITTEN.

     THE MOVE. v1.8.0 sent the Main and OG zones to the right column
     on the principle that "the main column carries the story and
     nothing else". In practice the hero of an article IS the story,
     and picking it meant scrolling past five unrelated sections.
     renderMainOgZones goes back to the main column, above the body,
     inside a new block that also carries the candidates. Photo
     credits stay on the right, where they belong with the writers.

     ONE PLACE ASSIGNS, ONE PLACE REPORTS.
       - The left block assigns. Main and OG, on candidate tiles that
         sit under the two slots.
       - The right tray reports. No checkboxes. It shows what each
         image is doing — MAIN, OG, IN BODY (with a count when the
         same image appears twice) — and outlines anything doing
         nothing. Two live controls writing one value is what caused
         the v1.5.15 desync; there is now one.
       - The body places its own images. Inline is not a role anyone
         assigns: it is read back out of the RTE by inlineMediaIdsFrom,
         which is also what v1.9.1 verifies against media-items.

     THE STRIP COLLAPSES ONCE THE WORK IS DONE. Collapse is DERIVED,
     not stored: open while a Main is still owed, closed once one is
     set. So a create-from-bundle opens expanded, an edit opens
     collapsed, and choosing a Main folds the strip away on its own.
     Toggling it by hand writes S.stripCollapsed and that sticks for
     the rest of the session, so it can always be reopened before
     Save.

     THE TRAY HOLDS THE BUNDLE, AND THE LIBRARY IS ONE BUTTON AWAY.
     "Add from library" opens every MEDIA row on the page in a wide
     modal: search, Available / Everything, click, shift-click for a
     range, cmd or ctrl-click for one at a time. It adds the ticked
     rows to S.bundleImageIds and does nothing else — no roles, no
     insertion. Rows already in the tray, or in use on another
     article, render disabled with the reason rather than vanishing.
     No fetch: hydrateAllMedia already reads the whole collection
     off the page.

   ────────────────────────────────────────────────────────────
   v1.9.2 — NO MAIN IMAGE IS EVER PICKED FOR THE OPERATOR.

     WHAT HAPPENED. Creating an Article from Intake / Bundle set
     the Main image to whichever image happened to be first in the
     bundle (resolvePrefilledMediaIds, imgSlot === 0, shipped in
     v1.5.14 as a "default Main suggestion"). Bundle order is the
     order files were uploaded. It carries no editorial meaning, so
     the suggestion was a guess wearing the clothes of a decision:
     the Main image zone showed a filled, finished-looking card and
     the operator had no reason to think a choice was still open.
     Worse, setMainImageFromMedia lets a derived OG follow Main, so
     one arbitrary file became BOTH the article hero and the social
     card.

     THE CHANGE. The bundle still collects every image into
     S.bundleImageIds. Nothing is assigned. Main and OG stay empty
     until the operator picks them in the Bundle images rail, which
     has been the only picker since v1.5.19 and shows every
     candidate.

     WHAT THE OPERATOR NOW SEES.
       - The rail carries a banner while no Main is chosen, and
         pulses once on open so the open decision is visible without
         hunting for it.
       - The Main image zone shows its empty state with the
         candidate count rather than a filled card.
       - A pick that differs from the opening state gets a 2px gold
         inset border, the standing editing-state signal: at a
         glance, this is what Save will write. Inset, so nothing
         reflows.
       - A "cancel" text link in the rail head reverts Main, OG and
         the auto-seeded alt to the values the form opened with.
       - Selections persist across every other edit, because they
         are derived from S.article on every render and were never
         held in the DOM.

     NOT CHANGED. RTP still fails 'main-image' when none is set, so
     an article with no hero cannot read as ready to publish. Save
     is not blocked — see the session note.

     PHOTO ESSAY IS UNTOUCHED. There the hero IS gallery position 0
     (v1.5.60) and the gallery is an ordered, visible, reorderable
     set, so autofillGalleryFromBundle still seeds it in bundle
     order. That is a different model and a separate decision.

   ────────────────────────────────────────────────────────────
   v1.9.1 — inlineMediaIds IS VERIFIED AS A SUBSET, NOT SKIPPED.

     WHAT HAPPENED. v1.9.0 added inlineMediaIds to the payload and the
     verifier reported "no slug mapping — cannot be verified", which
     is correct and exactly what it is for: the key is not a field on
     the article, it is an instruction to MERGE ids into media-items.
     There is no slug to compare against.

     THE CHOICE. VERIFY_SKIP would have silenced it and stopped
     checking whether inline images ever attached — the papering-over
     this file has refused twice already. Instead the key gets the
     check that fits what it does: every id sent must be PRESENT in
     the record's media-items afterwards. Extra ids there are
     expected, because the gallery and earlier bodies put them there.

     A body with no inline images sends an empty list and passes
     trivially, which is right: nothing was asked for, nothing owed.

   ────────────────────────────────────────────────────────────
   v1.9.0 — ONE EDITABLE SURFACE. THE BODY IS A FIELD LIKE ANY OTHER.

     WHAT WAS WRONG. Create wrote the body inline; edit showed a stub
     with an "Edit body" button that opened the RTE, saved through a
     SEPARATE Scenario G route, and reloaded the page — which is why
     there was a guard refusing to open it while other fields were
     dirty. Two surfaces, two save paths, one of them able to destroy
     unsaved work.

     AND THE SEPARATE ROUTE HAS A BUG WE ARE NOW STEPPING AROUND.
     Scenario G's updateArticleBody route maps main-image as {} — an
     empty object — which CLEARS the main image. The v1.5.44 note in
     this file proves the mechanism ("an object with an empty url
     CLEARS the image"). So saving a body through the popout wipes
     the article's main image, and the interior images on the
     inline-media branch. Routing the body through updateAsset avoids
     it. The old route still has the bug; it is logged, not fixed
     here, because nothing should call it after this build.

     WHAT v1.9.0 DOES.
       · Edit mode renders the same inline editor create mode does.
         renderMainBody no longer branches on S.mode.
       · The body saves with everything else, through updateAsset.
         Scenario G module 120 now maps post-body, post-body-html and
         body-status, each guarded so a save that never touched the
         body writes back what is already there.
       · Inline images keep their bookkeeping. The old route scanned
         the body for img[data-media-id] and merged those into
         media-items; buildSavePayload now does the same and sends
         inlineMediaIds, which 120 merges and dedupes.
       · Rich text is verified by its TEXT, not its markup. Webflow
         normalises HTML on the way in, so a byte comparison reports
         a good save as failed. bodyHtml is compared with tags and
         whitespace stripped — a body that did not save is still
         caught, which is the point of the check.
       · The dirty-guard on launchBodyEditor goes: there is nothing
         left to guard against.

   ────────────────────────────────────────────────────────────
   v1.8.1 — REVENUE TYPE IS SET BY A PERSON, NOT DERIVED.

     WHAT WAS WRONG, and it is still writing bad data today.
     Scenario 104 module 9 maps revenue-type from the PRODUCT LIBRARY
     record: {{3.fieldData.`product-type`}}. So an article's revenue
     type came from whatever the product happened to carry. Sixteen
     live articles have a SECTION NAME in their Revenue Type —
     "Recipe Corner", "Book Corner", "Wellness Watch" — because that
     is what the product held. Revenue is a fact about the deal, not
     about the section an article ran in.

     THE CONTROL. Revenue type moves into Classifications, directly
     above Customer, where an operator sets it. It was disabled and
     parked in Scheduling; it is now live.

     THE VALUES ARE THE CMS'S OWN. The old select offered editorial /
     sponsored / paid, which are not values this CMS has. It now
     offers the three real options and sends their ids, read from
     TA_CONFIG.optionIds.revenueType — never a literal, so a changed
     option id is a config edit, not a code edit. Blank stays blank:
     an article with no revenue arrangement says nothing.

     STILL NEEDED OUTSIDE THIS FILE.
       · 104 module 9: revenue-type must read 61.fields.revenueType,
         NOT 3.fieldData.product-type. Until that changes, the
         derivation keeps overwriting what the operator picks.
       · Scenario G module 120: map revenue-type the same way, with
         an ifempty guard.
       · The sixteen wrong records need correcting by hand.
   ADDED alongside ta-asf-v1.6.4.css — the 161 KB base stylesheet is not
   edited.

   ────────────────────────────────────────────────────────────
   v1.8.0 — THE LAYOUT, AS CHOSEN.

     WHY. The form did not fit a laptop screen, so it was worked by
     scrolling rather than read. The operator sorted every field into
     groups and the groups into an order; this is that layout.

     WHAT MOVED, and nothing was rewritten to do it. The rail and the
     main column already existed (renderSide / renderMain), and every
     group is an existing renderer. Only which side they sit on
     changed.

       MAIN, the story:     title · subtitle · banner statement
                            teasers · gallery (photo essay) · body
       RAIL, everything else:
                            Classifications — section, print issue,
                              product, newsletter section
                            Writers — customer, writer, co-writer
                            Pictures — main and OG zones, photographer,
                              photo credits
                            Scheduling — revenue type
                            Video / audio

     THE GALLERY MOVES TO THE MAIN COLUMN for photo essays, where it
     has the width for four tiles across instead of one. It is the
     same renderer; only its host changed.

     BANNER STATEMENT moves into the title group, where it belongs:
     it is a headline-level line, not a CTA setting.

     FOUR FIELDS LEAVE THE FORM, marked obsolete by the operator:
     ctaButton, ctaText, ctaUrl and bodyStatus. The state keys, the
     hydrate map and the payload are UNTOUCHED — an article that has
     these values keeps them, and nothing is written empty. Only the
     controls are gone. Un-remove is one line if that proves wrong.

     WHAT IS NOT IN v1.8.0: the entry dialog and gallery captions.
     Both are scoped in ASF-Rework-Scoping-v0_1.md and want their own
     version, so a layout problem and a data problem never arrive in
     the same build.

   ────────────────────────────────────────────────────────────
   v1.7.3 — THE SECTION SHOWS WHEN YOU OPEN AN ARTICLE TO EDIT.

     WHAT WAS WRONG. Edit mode hydrates from attributes on the page's
     .articles-wrapper rows, and those rows carried nothing about the
     section. So an article WITH a section opened with the field
     blank — which reads exactly like the save had wiped it. It had
     not: the record was fine, the form simply could not see it.

     THE FIX, two halves. hydrateArticle now reads data-section-id
     and data-section-name. And resolveRefNames resolves the name
     from the sections already painted on the page, so the id alone
     is enough — if Webflow can only give one attribute, give it the
     id and the name follows.

     NEEDS IN WEBFLOW. On the ARTICLES collection list that the ASF
     hydrates from:
       data-section-id    = SECTION → (Self) This Item ID
       data-section-name  = SECTION → Name          (optional)
     Without them the field stays blank on open, exactly as now;
     nothing else breaks.

   ────────────────────────────────────────────────────────────
   v1.7.2 — THE SECTION ACTUALLY TRAVELS ON CREATE.

     WHAT WAS WRONG IN v1.7.0/.1. The picker set sectionId on
     S.article and the hydrate map knew about it, but
     commitCreateArticle lists its CMS refs one by one and sectionId
     was not in that list. So a section chosen before first save was
     dropped on the floor: no error, no toast, nothing in the record.

     EDIT MODE WAS ALREADY FINE. fireUpdateRef marks the field dirty
     and buildSavePayload sends dirty fields by state key, so an
     edit-save carried it without help.

     THE FIX. sectionId and sectionName join the create payload
     beside customerId and productId.

     STILL NEEDED OUTSIDE THIS FILE. Scenario 104 must map
     fields.sectionId → ARTICLES.section on create, and Scenario G
     must map the same for edit. Until then the value arrives and is
     ignored.

   ────────────────────────────────────────────────────────────
   v1.7.1 — THE SECTION PICKER MATCHES ON NAME AS WELL AS ID.

     WHAT HAPPENED. The picker came up empty with eleven rows on the
     page. data-publisher had been bound to the SECTION's own item
     id — identical to data-item on the same row — because Webflow
     will not hand you a referenced item's id unless that collection
     carries a self-id field to bind. The id never matched the
     publisher, so every row was filtered out, which looks exactly
     like having no rows at all.

     THE FIX, deliberately tolerant. A row matches if EITHER its
     publisher id matches asfPublisherId(), OR its publisher name
     matches the publisher name on the page. A publisher value equal
     to the row's own item id is ignored as misbound rather than
     trusted. A row with no usable publisher information is shown,
     because a missing attribute should not silently empty a picker.

     Tolerance is the point: the binding may be corrected later, or
     re-broken, and the picker should survive both.

   ────────────────────────────────────────────────────────────
   v1.7.0 — THE SECTION PICKER.

     WHY. An article now belongs to a SECTION: the section carries
     the block's banner, its skin, and the archive filter groups by
     it. The form had no way to set one, so every article created
     after the sections work landed untagged and the work quietly
     undid itself.

     WHAT IT IS. One more CMS ref picker, built exactly like the
     Customer and Product ones and reading the same way: a hidden
     Collection List on the page paints .sections-wrapper[data-item]
     and readSections() reads it. Nothing new is invented.

     FILTERED, DELIBERATELY. Sections belong to a publisher, so the
     list is filtered to asfPublisherId() — the same publisher
     context Scenario B's upload route uses. Retired sections are
     left out: data-status must not be "Retired". A section with no
     publisher on its row is shown rather than hidden, because a
     missing attribute should not silently empty the picker.

     WHAT IT WRITES. sectionId + sectionName in state; sectionId →
     ARTICLES.section in the hydrate map, so the verifier can check
     it like any other ref. Create carries it in the payload; edit
     marks it dirty. No scenario changes: Scenario 104 and G already
     map by hydrate key.

     WHAT IT DOES NOT DO. It does not touch productId or mnlsId.
     Both stay while the transition runs, and both are legacy.
     Layout, the entry dialog, captions and the four obsolete fields
     are scoped in ASF-Rework-Scoping-v0_1.md and are NOT in v1.7.0.

   ────────────────────────────────────────────────────────────
   v1.6.6 — EVENT FOUND-IMAGE: AUTO-CONDITION ON TILE CLICK
            + CREATE-TIME SAVE GUARD.

     THE BUG (operator-reported). An event was created from the
     auto-fill URL flow. A thumbnail in the found-images grid was
     clicked. The event was saved. The image never reached
     Scenario 104 and the EVENTS record came up with no hero.

     ROOT CAUSE. The found-images grid was a TWO-STEP control and
     step one looked like a commit. `event-pick-image` wrote a raw
     remote URL to S.autoFill.image and nothing else. It never
     touched S.article. The tile still painted a .selected class
     and a check glyph, so the UI asserted a persisted state that
     did not exist. The only bridge to the payload was a separate
     "Condition & use as event image" button below the grid, which
     is what actually calls Scenario B and, on the MEDIA that comes
     back, calls setMainImageFromMedia() to write
     S.article.mainImage{Src,MediaId}. commitCreateEV reads ONLY
     from S.article:

         eventImageMediaId: a.mainImageMediaId || '',
         eventImageSrc:     a.mainImageSrc     || '',

     Skip the second button and both ship as empty string. 104
     receives nothing to attach and is behaving correctly.

     FIX 1 — DELETE THE STEP. Clicking a tile now conditions that
     tile immediately. conditionEventImage() takes the URL as an
     argument instead of reading S.autoFill.image, so the pick and
     the call are one atomic action with no intermediate state an
     operator can be stranded in. The "Condition & use as event
     image" button is GONE, along with the selected-URL readout
     line and the event-condition-image action case.

     A confirm modal was considered and rejected. The condition
     call is plumbing, not a decision — there is no branch where
     you pick an image and then decline to pull it in. A dialog
     whose only sensible answer is Yes trains click-through, which
     reintroduces the same miss wearing a different hat.

     FIX 2 — SAVE GUARD (belt and braces). commitCreateEV now
     refuses to submit when a candidate is in flight or when the
     grid is still showing candidates with no hero set. This is
     the actual safety net: it holds even if this UI is rewritten
     again later, because it validates STATE, not interaction.
     Two distinct messages so the operator knows which it is.

     IN-FLIGHT STATE. S.autoFill.conditioningUrl holds the URL
     being conditioned (replaces the boolean S.autoFill.conditioning,
     which could not identify WHICH tile was working). The active
     tile shows an asf-spin in the check slot; every tile is
     disabled for the duration so a second click cannot race the
     first and strand a MEDIA row.

     NO CSS CHANGE. Every class used already exists in
     ta-asf-v1.6.4.css (asf-img-thumb, .selected, asf-img-check,
     asf-spin). The disabled/working affordance rides on inline
     opacity + the native disabled attribute. Head CSS link is
     untouched.

     NOT CHANGED. The Event image zone already carries a Replace
     action once a hero is set, so the revert path exists and no
     new clear link was added. Scenario B contract, Scenario 104,
     the EV payload shape, and every non-event code path are
     byte-for-byte untouched.

     TOUCHED: renderEventFoundImage, conditionEventImage,
     case 'event-pick-image', case 'event-condition-image'
     (removed), commitCreateEV (guard block only), VERSION.

   ────────────────────────────────────────────────────────────
   v1.6.5 — BOOLEANS SURVIVE HYDRATION. Every article opened as a
            Photo Essay.

     pickField() ends every read with String(raw).trim(). That is
     correct for text, references and URLs. It is wrong for a
     boolean, because Webflow returns real `false` and

         String(false) === "false"

     which is a NON-EMPTY, TRUTHY string. So `photoEssay` arrived
     at applyPrefill as "false", seedArticleTypeFromFlags() read
     it as truthy, and the Article Type segment opened on Photo
     Essay for every article in the system.

     WHY IT IS ALWAYS PHOTO AND NEVER VIDEO. The seed is a nested
     ternary that tests photoEssay first:

         a.photoEssay ? 'photo-essay' : (a.videoArticle ? 'video' : ...)

     videoArticle is equally corrupt — "false" is truthy there too
     — but photoEssay wins the first branch and video is never
     reached. The symptom names the bug.

     HOW IT GOT HERE. v1.5.59 added the seed call to the async
     branch to fix the opposite complaint: the toggle opened "Std"
     on every edit because the seed only ever ran in
     hydrateArticle(), which article EDIT does not use. That fix
     was right. It also connected a correct reader to a corrupt
     value, and flipped the symptom from always-Std to always-PE.

     SCOPE. Three keys in ARTICLE_HYDRATE_MAP are booleans:
     showPhotoCredits, photoEssay, videoArticle. All three
     hydrated ON regardless of the stored value. The AD, EV and RE
     maps carry no booleans today, so the visible damage is
     article-only — but the defect is in the shared mapper, so the
     fix is in the shared mapper and any boolean added to any map
     later is correct by default.

     A NUMERIC ZERO HAS THE SAME SHAPE. String(0) === "0", also
     truthy. No numeric key is consumed as a condition today. The
     coercion table below covers it anyway.

     NOT A DATA-CORRUPTION EVENT. applyPrefill re-snapshots
     originals and clears dirty, and photoEssay only goes dirty
     through handleTypeChange. Opening a Standard article and
     saving it does not write photo-essay-article — the field is
     never in the sparse payload. The lie was on screen, not in
     the CMS. Records are not suspect.

   ── v1.6.4 — Colour theme posts the option HASH, not the name.

     Color Theme is a Webflow Option field. Option fields take
     the option's hash and reject the display name, so v1.6.3's
     colorTheme:'forest' would have returned a 400 the first time
     a Major was created. The ten hashes are captured in
     DIR_THEME_IDS. colorThemeName rides along for logs and for
     any future data-theme use; 113 maps colorTheme.

     HC note: those hashes are pinned to the current Webflow
     site. Recapture if BUSINESS CATEGORIES is ever rebuilt.

   v1.6.3 — New Majors get a Directory colour theme.

     Every Major carries a Color Theme option and its Subs
     inherit it; the Directory card reads it as data-theme and
     the CSS cascades --tile-primary / --tile-light /
     --tile-accent. A Major created without one falls to the
     Charcoal fallback, so every business under it renders grey.

     The theme is assigned by hashing the Major's name into the
     ten-theme palette. Stable, even in practice, zero extra
     modules. True "least used" would need colorTheme added to
     scenario 112's response — the upgrade path is one field.

     Sent as `colorTheme` on modes 'major' and 'major+sub' only.

   v1.6.2 — Scenario 113 is mode-routed; self-ID writeback.

     v1.6.1 posted one generic "create a category" call. Two
     things were wrong with that. It could not express the
     difference between creating a Parent AND a Sub versus
     creating a Sub under an existing Parent, and it never wrote
     the item's own id back into the "This Item ID" field —
     Webflow cannot self-reference at create time, so that value
     stays empty unless a second updateItem writes it.

     113 now routes on a `mode` the form sends:
       'major+sub' · create Major, then Sub parented to it
       'sub'       · create Sub under an existing Major
       'major'     · create Major alone
     Every route runs create -> updateItem (self id) -> publish
     per item, publish last so the stored value is published.

     Still one round trip. The client picks the mode from what is
     actually pending.

   v1.6.1 — new:: categories resolve through Scenario 113.

     v1.6.0 sent 'new::Oral Surgery' to Scenario 111 and expected
     111 to resolve it. Reading the 111 export showed that cannot
     work as designed:

       • 111 is a LINEAR chain and this work is conditional. A
         Major may be new, a Sub may be new, or neither. That needs
         a Router, and Make routes do not converge, so each branch
         would carry its own copy of modules 3/4/5/10/6/11/12/13.
       • 111's WebhookRespond (module 10, x=1500) fires BEFORE the
         category tail at 6/11/12/13. The response is already sent
         by the time categories are touched, so 111 structurally
         cannot report categoriesCreated.

     So category creation moved to its own scenario. 113 creates
     ONE category, publishes it, returns its id. No router, no
     conditionals. The client sequences: Major first if new, then
     Sub against the resolved parent, then 111 with real ids.
     111 needs no structural change.

     TRADE-OFF. Not atomic. 113 succeeding and 111 then failing
     leaves an orphan category row. Harmless — Directory dropdowns
     are built from rendered cards, so a category with no customers
     never appears on any public surface, and the duplicate guard
     reuses the row by name on retry.

     TA_CONFIG needs one new key:
       makeCreateCategory: '<scenario 113 webhook URL>'

     REQUIRES the patched 111 blueprint. Module 12 had two bad
     mappings: major-category-name (the field labelled "Parent
     Category Name") received BOTH the major and business names
     concatenated, and filtering-categories-bus-cat, a MULTI-
     reference, received two 24-char ids joined into one 48-char
     string instead of an array.

   ────────────────────────────────────────────────────────────
   v1.6.0 — Create a customer from Ad OR Article, create its
            categories in situ, one atomic save.

     THE FLOW, as specified.
       Create an Ad, or Create an Article, is the start point.
       Pick an existing customer, or create one without leaving.
       Inside that, create the Major and/or Business category if
       it does not exist. Save once: categories are created and
       published, then the customer is created and published
       already categorised, then it auto-assigns to the ad or
       article in flight.

     1 · SHARED ENTRY POINT. The create-customer form previously
     lived inside the ad gate and could only be reached there —
     S.adGateOpen is scoped to (assetType === 'ad' && mode ===
     'create'), with the source comment "Non-ad and edit flows
     never see the gate." Article create uses the generic ref
     picker, which had no create affordance, so a missing
     advertiser meant leaving the ASF.
       newCustOpen(origin) now serves both. The form is unchanged;
     only reachability and success behaviour are parameterised.
     This is a callback rather than a flag because the callers
     genuinely differ: ad runs prefillAdFromCustomer(), which
     rewrites ad-specific fields and would corrupt an article.
       Event and real estate share the same picker and are
     deliberately excluded, gated on S.assetType.

     2 · + NEW CATEGORY, IN SITU. A "+ New" link under each
     select. The typed name is held as 'new::Oral Surgery' and is
     NOT written on click — Scenario 111 resolves it at Save.
     That keeps UX-004 honest, since a Cancel text link cannot
     un-write a CMS item, and an abandoned form leaves no orphan
     categories. Names are matched case-insensitively against the
     loaded list first; on a hit the existing item is selected
     instead. BUSINESS CATEGORIES is one shared taxonomy across
     every publisher and a list carrying Plumber, Plumbers and
     Plumbing is expensive to unwind at 30 titles.
       Why it exists: Ridgewood Oral Surgery is live on Bergen's
     directory with a Major sitting in its Business Category
     field. Not a data-entry mistake — the subcategory did not
     exist and there was no way to add one, so the operator put
     the nearest thing in the field. The result is a customer no
     directory filter can reach.

     3 · CATEGORY IS REQUIRED. Both selects must be set before
     Create enables, enforced again in commitCreateCustomer().

     4 · THE AUTOMATIC hide-from-directory WRITES ARE GONE.
     recomputeDirGate() forced the switch true while uncategorised
     and false on first completion, and blankNewCustomer() set it
     true. Per Jeff that switch is manual operator suspension for
     non-payment and nothing in the codebase may write it. The two
     meanings could not share a field — once the edit path landed,
     opening a suspended advertiser to fix an ad would have
     re-published it. Required categories replace the gate: there
     is no uncategorised customer to hide.

     SCENARIO 111 CONTRACT (extension required — see blueprint).
       IN  majorCategory / businessCategory = item id OR 'new::Name'
       OUT { ok:true, customer:{...},
             categoriesCreated:[{id,name,parentId}] }
       Order: create Major -> publish -> create Sub with that
       parent -> publish -> create customer with resolved ids +
       derived text fields -> publish. Webflow requires an item to
       be published before another collection can reference it, so
       the publish between steps is load-bearing, not tidiness.
       categoriesCreated folds into the local cache so a second
       customer in the same session sees the new category without
       another fetch.

   ────────────────────────────────────────────────────────────
   v1.5.62 — Category pickers load from Make scenario 112.

     THE DEFECT. On the live T-A page,
     document.querySelectorAll('.categories-wrapper[data-cat-id]')
     returns 0. The Collection List readCategories() depends on was
     never built. Both category selects rendered "— none loaded —",
     every customer created through the ASF was uncategorised, and
     operators worked around it in the Webflow record editor by
     putting a Major into the Business Category field. That produces
     a live customer no directory filter can reach. One such record
     is on Bergen's directory today (Ridgewood Oral Surgery).

     Building the list would not have been enough. Webflow renders
     at most 100 Collection List items and BUSINESS CATEGORIES holds
     ~145, so it would have arrived silently truncated.

     THE FIX. Fetch the whole collection from Make scenario 112
     (TA_CONFIG.getSubcategoriesUrl), which paginates Webflow
     server-side past the 100 cap and returns
     { ok:true, categories:[{id, name, parentId}, ...] }.
     Empty parentId = Major, which is the same rule readCategories()
     applies to data-cat-parent, so the shape maps straight across.
     This is the pattern client-manager already runs against the same
     endpoint; ASF was simply never pointed at it.

     WHAT CHANGED.
       • ensureLiveCategories() — one POST, fired when the new-customer
         gate paints. Cached for the life of the page.
       • paintCategorySelects() — repaints the two selects IN PLACE.
         Not a re-render: render() replaces panel innerHTML and the
         operator may have typed the business name while the fetch was
         in flight. Same discipline recomputeDirGate() follows.
       • renderNewCustomerForm() no longer overwrites NEWCUST_CATS on
         re-render once live data has landed. The DOM read (usually
         empty) must not clobber it.
       • Loading state replaces "— none loaded —" while in flight.
       • The "no category list loaded" note self-removes on success.

     DEGRADATION. A missing getSubcategoriesUrl, a failed fetch or an
     ok:false all fall back to the DOM read, which is exactly today's
     behaviour. Nothing new can break the form.

     NOT IN THIS VERSION. The + CATEGORY affordance (create a Major
     and/or Sub without leaving the form) is v1.6.0. It is only worth
     building once the picker is known to be complete, otherwise the
     operator cannot tell "missing" from "not loaded" and will create
     duplicates of categories that already exist.

     STILL OPEN. recomputeDirGate() force-writes hideFromDirectory
     true on create and false once both categories are set. Per Jeff,
     that switch is for manual non-payment suspension only and nothing
     in the codebase should write it. Those writes come out when
     category becomes a required field, which needs + CATEGORY first.

   ────────────────────────────────────────────────────────────
   v1.5.61 — TENTATIVE NEWSLETTER is removed, not unlocked.

     WHY NOT UNLOCK. v1.5.47 locked this control pending a Module
     120 mapping, and the plan was to map `associated-newsletter`
     and re-enable it. That plan is wrong. Cadence Board owns
     newsletter assignment. ASF picking a "tentative" newsletter is
     a second surface writing the same fact — the shape of the bug
     v1.5.60 just removed from the gallery.

     IT NEVER WORKED ANYWAY. The dropdown read CFG.newsletterStub,
     four fake issues, because its endpoint (HC-16) was never
     resolved. The control was disabled from v1.5.47. Module 120
     never mapped the field. Nothing it produced ever reached the
     CMS at any point in its life.

     PUBLISH-AND-SLOT WAS DEAD CODE. commitPublishAndSlot() was
     bound to data-asf-action="publish". Nothing in this file ever
     rendered a button with that action; setSaveButtonState merely
     queried for one and got null. A handler with no button,
     posting to a placeholder endpoint, guarded on a disabled
     dropdown. ASF has Save draft and Cancel.

     REMOVED: renderSideNewsletterSelect, commitPublishAndSlot,
     fetchNewsletters, findNewsletter, CFG.newsletterStub,
     CFG.endpoints.newsletterList, S.newsletterChoice,
     S.originalNewsletterChoice, S.newsletterList, the
     'tentativeNewsletter' branch of handleSelectChange, the
     cancel-newsletter action, the 'publish' action case, the
     newsletterChoice payload envelope key, tentativeNewsletter
     from sectionFields + rowFields, and the publish half of
     setSaveButtonState. readNewslettersForTitle is now a no-op
     returning [] so resolveRefNames' lookups stay total.

     KEPT ON PURPOSE. S.article.newsletterId and its hydrate map
     entry (newsletterId -> associated-newsletter) STAY. The
     operator should still see which newsletter an article landed
     in. What goes is the writing, not the reading.

     MODULE 120: leave NEWSLETTER unmapped. A bare map resolves
     empty on every edit-save — the payload is sparse — and would
     blank the reference on saves that never touched it.

     HC-16 CLOSES as won't-do.

     BADGE UNCHANGED. Its rework is scoped separately.

   ────────────────────────────────────────────────────────────
   v1.5.60 — THE HERO IS POSITION 1. The separate hero field is gone.

     THE PROBLEM. Two things claimed to know which image was the
     hero and they could disagree. galleryHeroMediaId recorded the
     star; galleryMediaIds recorded the order. Starring tile 3 set
     the main image and wrote the hero id, but left the array in
     pick order — so the record said the hero was tile 3 while
     media-items[0] was tile 1. On create the two happened to agree,
     because Scenario 104 route 2 attaches the hero before route 6
     appends the gallery and distinct() dedupes, landing it at index
     0 for free. On EDIT they did not, because Scenario G takes the
     array straight off the client payload in whatever order it
     arrives. Worse, galleryHeroMediaId had no confirmed ARTICLES
     slug, so it was unmapped in the hydrate map and the verifier
     could only report it unverifiable — a field nothing could
     check, deciding something that mattered.

     THE MODEL, one sentence: the hero is galleryMediaIds[0].

     There is no second source, so there is nothing to reconcile,
     nothing to hydrate separately, and nothing for TOAST-TRUTH to
     shrug at. Ordering was already persisted and already verified.

     THE STAR STAYS AND NOW WORKS. It was the right affordance —
     something has to run in the newsletter and the operator must
     choose it. It becomes a pick-one control rather than a toggle:
     clicking a star moves that image to position 1 and reconciles
     the main image to it. The current hero's star is disabled
     rather than un-starrable, because a photo essay with images
     always has a first one. Un-starring is gone; you change the
     hero by starring a different image.

     ONE RECONCILER, CALLED EVERYWHERE. syncGalleryHero() sets the
     main image from whatever now sits at index 0 and is called
     after every mutation — add, remove, star, and BOTH arrow
     directions. The arrows matter: they can move an image into or
     out of position 1, which previously would have left the star
     and the main image pointing at different photos. Remove now
     promotes the next image instead of leaving a heroless gallery,
     with a toast, because the change also moves the social image.

     WHAT LEAVES THE PAYLOAD. galleryHeroMediaId is removed from
     buildSavePayload, GALLERY_PAYLOAD_KEYS, the blank-article
     initialiser and the gallery section's dirty-field registration.
     Nothing downstream consumed it — it was unmapped in 120 — so no
     scenario changes are required. Scenario 104 route 6 and the
     Scenario G attach path are unaffected: they already work on the
     ordered array.

     LEGACY ROWS. Any photo essay saved before this version may hold
     a main-image that is not media-items[0]. Nothing auto-rewrites
     on open. The first gallery edit reconciles it, visibly, through
     the normal dirty-border and Revert path.

   ────────────────────────────────────────────────────────────
   v1.5.51 — read the Asset Library tab from its API, not its markup.

     v1.5.50 had to scrape the active asset-type key out of the pill's
     inline onclick, because content-library published a dozen setters
     on window and nothing readable. That works, but it is coupled to
     markup: move those handlers off inline onclick — the ordinary
     refactor — and the scrape silently returns '', ASF restores the
     T-A tab but not the asset type, and you land on Articles when you
     left from Ads. A quiet wrong answer, which is the worst kind.

     content-library v1.0.74 adds window.InbxContentLibrary, a
     read-only getter surface. ASF asks it first.

     THE SCRAPE STAYS as a fallback, and is not dead code: ASF and
     content-library are separate files on separate versions, so a
     browser can hold new ASF with old library. Fallback covers that
     window, and logs when it is used so the coupling stays visible.

     REQUIRES: content-library v1.0.74+ for the primary path.

   ────────────────────────────────────────────────────────────
   v1.5.50 — Cancel / X returns to the list you came from.

     THE ASYMMETRY. Closing the Workbench previewer drops you back
     on the Asset Library, still on the asset-type tab you launched
     from — it is an overlay, so removing it simply reveals the page
     underneath untouched. Closing ASF landed on the T-A page with
     the Studio tab selected, i.e. the default.

     TWO CAUSES, both addressed.

     1) asfRemoveNavGuard() called history.back() on every close.
        The guard pushes a same-URL trap state so a Back gesture
        cannot discard an open form; popping it again was pure
        tidiness — "don't leave a dangling entry" — and a dangling
        same-URL entry costs nothing. But each popstate re-pushes a
        trap, so the stack depth is not knowable at close time and
        one back() is not reliably the inverse of what was pushed.
        A history mutation whose target cannot be predicted has no
        business in a close path. Removed.

     2) Nothing ever restored the tab. Even with history left alone,
        ASF had no memory of where it was opened from, so anything
        that re-rendered the T-A page put Webflow's tabs back to
        first-tab-wins. ASF now records the active T-A tab AND the
        Asset Library asset-type tab at open, and restores both at
        close.

     WHY sessionStorage AND memory. In-memory covers the normal
     case. The symptom reported — landing on the default tab —
     is what a full page re-render looks like, and that would wipe
     an in-memory value, so the snapshot is mirrored to
     sessionStorage and re-read on close. Belt and braces, because
     the failure mode is invisible until it bites.

     RESTORE IS A CLICK, NOT A CLASS SWAP. T-A tabs are Webflow
     tabs; setting .w--current by hand desynchronises Webflow's own
     state and the panes stop switching. Clicking the tab link lets
     Webflow do its own bookkeeping. The Asset Library tab restores
     through _clSetMain(), its own public setter, for the same
     reason.

   ────────────────────────────────────────────────────────────
   v1.5.49 — the hero SHIPS with the gallery. Pick four, get four.

     WHAT WAS WRONG. galleryPayloadIds() dropped the hero from
     galleryMediaIds (v1.5.33). The stated reason was that the hero
     would otherwise render twice — once in the main-image div above
     the grid, once inside it. So an operator who picked four images
     got three Polaroids and no explanation. The form silently
     ignoring a selection the user made is the wrong trade in every
     case; the duplicate is a PAGE problem and belongs on the page.

     THE MODEL, stated plainly so it stops drifting:

       MAIN IMAGE keeps its job. It feeds the newsletter (web and
       email) and it is the issue's archive photo. Unchanged.

       ON THE ARTICLE PAGE a Photo Essay does not show the
       main-image div at all. It shows the gallery, all X of them,
       and the first one happens to also be the main image. One
       render, no duplicate, nothing dropped.

     WHY NO OTHER CODE MOVES. The hero row now appears in BOTH
     route 2 (main image) and route 6 (gallery) of Scenario 104.
     Component Role is single-valued per MEDIA row, and the
     execution order is route 2 then route 6, so the hero ends up
     stamped Gallery Image — last write wins. That is what we want:
     the page's role filter stops skipping it, and it renders as
     Polaroid #1. Route 2 has already appended it to media-items by
     then, and distinct() dedupes the second append, so it holds
     position one without any sort work.

     PAIRED DESIGNER CHANGE, required — this is only half the fix:
       al-article-image (the main-image div on the Articles
       template) needs conditional visibility: HIDE when
       "Photo Essay Article" is true. Without it the hero really
       does render twice and this change makes that visible.

   ────────────────────────────────────────────────────────────
   v1.5.48 — the Std/Photo/Video segment writes the type flags.

     THE BUG. TWO code paths changed the article type and only one
     of them persisted it.

       handleTypeChange(typeId)   — correct. Sets S.articleType AND
         routes photoEssay / videoArticle through setFieldValue, so
         the change goes dirty, is revertable, and reaches the save
         payload. v1.5.31 added exactly this.

       case 'set-article-type'    — dead. Set S.articleType and
         re-rendered. Nothing else.

     The segmented control routes to the second one. Clicking Photo
     flipped the UI, opened the gallery panel, accepted image picks
     and marked a hero — and photoEssay never went dirty, so
     createAsset shipped `photoEssay: false`.

     DOWNSTREAM, all from that one false:
       · ARTICLES.photo-essay-article stayed false
       · the .photo-essay-flag wrapper is conditional on it, so
         Webflow stripped the whole gallery Collection List out of
         the published HTML — "PE Gallery: CLW not found"
       · Scenario 104 route 6 never ran, so no MEDIA row was stamped
         Gallery Image and none flipped to In Use. Essay photos kept
         reading Available in the picker after being used.

     THE FIX. The duplicate is gone. 'set-article-type' now calls
     handleTypeChange, which already guards on unknown/"coming soon"
     types and seeds the gallery from the bundle. One writer.

     NOT CHANGED, and correct as it stands: galleryPayloadIds()
     excludes the hero from galleryMediaIds. The hero is attached
     separately as the main image; giving it the Gallery Image role
     too would render it twice, once above the grid and once inside
     it. Three ids in the array plus the hero is four images.

   ────────────────────────────────────────────────────────────
   v1.5.47 — Revenue Type + Tentative Newsletter LOCKED on the
             edit surface.

     WHY. Module 120 maps neither `revenue-type` nor
     `associated-newsletter`. ASF sent both as dirty fields, 120
     dropped them, nothing persisted, and the verifier reported
     that honestly as a red NOT SAVED toast on an otherwise good
     save. An audit of all 19 dirty-capable payload keys against
     ARTICLE_HYDRATE_MAP + VERIFY_SKIP found these were the only
     two reachable on an article edit. splashImageSrc,
     splashImageMediaId and eventDescription are also unmapped
     but belong to the ADS / EVENT variants and cannot fire here.

     THE CHOICE. VERIFY_SKIP would have silenced the toast while
     the write still silently failed — the exact papering-over
     TOAST-TRUTH exists to prevent. Mapping them in 120 is the
     real fix, but `revenue-type` is an Option field needing a
     hash and the ASF select emits labels ('sponsored' / 'paid')
     that do not obviously match the CMS options. Rather than
     guess a hash, the controls are disabled until mapped.

     A disabled select cannot change, cannot go dirty, and cannot
     enter the payload — the failure is prevented at the source.
     Values still DISPLAY; this is a read-only lock.

     TO UNLOCK: map revenue-type (confirmed hashes) and
     associated-newsletter in 120, add both keys to
     ARTICLE_HYDRATE_MAP, drop the `disabled` attribute and the
     note in the Revenue type field. (v1.5.61: the newsletter half
     of this note is void — the control was deleted, not unlocked.)

   ────────────────────────────────────────────────────────────
   v1.5.46 — ogImageMediaId is UNVERIFIABLE by design, not a
             failed write.

     WHAT WAS WRONG. setOgImageFromMedia — and, as of v1.5.45,
     the OG-follows-Main branch — mark ogImageMediaId dirty so
     the UI tracks the change. buildSavePayload ships every
     dirty key, so ogImageMediaId rode along to Scenario G.
     There is no ARTICLES slug for it: 120 maps
     main-image-media-id for the hero, and the OG side has only
     the two URL fields (main-image-for-og, og-image-url).
     Under TOAST-TRUTH an unmapped field counts as a failure —
     correctly, since unverifiable is not the same as fine — so
     a save that FULLY SUCCEEDED reported
     "NOT SAVED: ogImageMediaId — no slug mapping".

     THE FIX. ogImageMediaId joins VERIFY_SKIP, which is exactly
     what that list is for: fields ASF sends that updateAsset is
     not expected to write. It stays in dirtyFields (the UI
     needs it) and stays in the payload (harmless — Make ignores
     unmapped keys), it is simply no longer counted as evidence
     of a write that was never supposed to happen.

     NOT a loosening of the rule. Nothing about a REAL field's
     verification changes. If an ARTICLES slug for the OG media
     id is ever added, remove this entry and it becomes
     verifiable again.

   ────────────────────────────────────────────────────────────
   v1.5.45 — OG follows the Main image when it was derived from it.

     WHAT WAS WRONG. v1.5.44 made Main = OG the DEFAULT, but only
     for articles with no OG at all. The moment "Use as OG" had
     ever been clicked, ogImageMediaId was populated — and from
     then on it looked identical to a deliberate operator choice.
     Replacing the Main image left the OG pinned to the OLD main
     image, with the panel still reporting "dedicated OG image".
     Observed: Main swapped to a new logo, OG stayed on the
     previous one.

     THE RULE. On a Main image change, OG follows IF the OG was
     derived — meaning either no OG is set, or the OG currently
     points at the media row the Main image is being replaced
     FROM. A genuinely different OG (picked via Replace OG /
     Upload OG) never matches the outgoing main, so an explicit
     operator choice is still never overwritten.

     No new state or flag: the comparison uses ogImageMediaId
     against the OUTGOING mainImageMediaId, both of which are
     already tracked.

   ────────────────────────────────────────────────────────────
   v1.5.44 — Image URLs are TRANSFORMED and ALWAYS SENT on
             updateAsset. Main = OG by default.

     WHY. Until Scenario G v8, Make owned the Uploadcare
     transforms: SetVar #62 built the OG URL from ogImageSrc +
     a transform tail. That SetVar produced a malformed URL
     whenever ogImageSrc was empty and the scenario failed
     (ASF-and-Bundles-8). Scenario G v8 removes the string
     building from Make entirely — module 120 now maps the
     image slugs straight from the payload. That makes the
     TRANSFORM the client's job. If ASF kept sending the bare
     stripped CDN URL, every save would overwrite a correct
     2400x1260 OG URL with an untransformed one and silently
     degrade the Facebook preview on all 69 backfilled
     articles.

     WHAT CHANGED.
     1) buildSavePayload now ALWAYS emits the image group when
        a main image exists — mainImageSrc, mainImageAlt,
        mainImageMediaId, ogImageSrc — regardless of dirty
        state. Scenario G 120 writes `main-image` as an OBJECT
        ({url, alt}); an object with an empty url is what the
        old `main-image: {}` mapping proved is destructive, so
        the url can never be allowed to arrive empty on a
        record that has an image.
     2) The URLs are transform-applied on the way out:
          mainImageSrc -> CFG.transforms.main (1200x1200)
          ogImageSrc   -> CFG.transforms.og   (2400x1260)
        Both constants already existed in CFG.transforms and
        already match the values recorded in the Webflow field
        notes. Nothing new is hardcoded here.
     3) MAIN = OG. When no dedicated OG image has been picked,
        ogImageSrc is derived from the main image. An operator
        choice (rail-og / setOgImageFromMedia) still wins.
        This is the default decided in ASF-and-Bundles-8 and
        never landed until now.
     4) NO main image on the record -> the whole group is
        OMITTED from the payload. Make ignores unmapped keys,
        so an imageless article is never touched.
     5) ARTICLE_HYDRATE_MAP gains `mainImageAlt` and
        `ogImageSrc` so verifySave can CONFIRM them against the
        echo instead of reporting them unverifiable. Under the
        TOAST-TRUTH rule unverifiable counts as failure, so
        always-sending a field without mapping it would have
        made every save toast red.

     STATE IS UNCHANGED. S.article.{main,og}ImageSrc still hold
     the STRIPPED base CDN URL. The transform is applied only
     at payload-build time, so hydrate/strip round-trips and
     every display helper keep working exactly as before.
   NOTE: v1.5.35 adds its own styles via a self-injected <style>
   block (ensureAsfV35Styles) so no CSS bump is required to ship.
   Fold those rules into the next ta-asf CSS version and delete
   the injector.

   ────────────────────────────────────────────────────────────
   v1.5.38 — setFieldValue wrote the wrong dirty-field shape

     LIVE BUG: switching an article to Photo Essay and saving did not
     set photo-essay-article, and the gallery ids never reached
     Scenario G.

     CAUSE. S.dirtyFields entries are {from, to} objects. Every writer
     in the module builds that shape — handleFieldEdit, the switch
     handlers, applyPrefill, the ref picker. setFieldValue (v1.5.31)
     did not:

         S.dirtyFields[key] = true;        // ← bare boolean

     Five readers do S.dirtyFields[k].to. On a boolean that is
     undefined, and JSON.stringify DROPS undefined keys, so
     buildSavePayload emitted nothing at all for these fields. The
     form showed the change, the field counted as dirty, Save reported
     success, and the value never left the browser.

     AFFECTED — every field routed through setFieldValue:
         photoEssay          article type → Photo Essay
         videoArticle        article type → Video
         galleryMediaIds     add / remove / reorder gallery tiles
         galleryHeroMediaId  star a different hero

     The whole photo-essay edit path was inert. It is also why the
     gallery ids looked like Scenario G was ignoring them: they were
     never in the payload to ignore. The Scenario G gallery-attach
     modules are correct and still needed — they had nothing to
     consume until now.

     FIX. setFieldValue writes {from, to} like every other writer, and
     all five readers go through a tolerant dirtyTo() accessor so a
     future writer that regresses degrades visibly instead of dropping
     the field in silence.

   ────────────────────────────────────────────────────────────
   v1.5.35 — Upload Image affordance (working) + TEXT → Title /
             Writer + per-field cancel link

     A) UPLOAD IMAGE — the affordance now exists everywhere the
        operator can need it, and the wire actually completes.

        WHAT WAS WRONG. The "⬆ Upload" button in the Main-image
        zone posted { action:'createMediaFromBrowserUpload', … }
        to makeConditioner. That payload carries NO option hashes
        and NO publisherId, so Scenario B could not build the
        MEDIA row — it is not the shape the working browser-upload
        route consumes. ta-rte v1.1.25 has posted the working
        shape since S11. ASF now posts that same shape.

        Payload is now byte-compatible with the RTE Route 5 call:
          uploadcareUuid, uploadcareUrl, fileName, fileSize,
          mediaType:'Image', componentRole, componentRoleHash,
          mediaTypeHash, mediaStatusAvailableHash, taItemId,
          titleSlug, publisherId, source
        plus additive ASF context (articleItemId, customerId,
        productId, mnlsId, bundleId) which a route may ignore.

        publisherId is read from #title-admin-id[data-pub] — the
        same DOM source RTE uses. ASF had no publisher context at
        all before this. Multi-tenant: never a literal.

        `source` defaults to 'asf-upload' and is overridable via
        TA_CONFIG.asfUploadSource — see HC-231. If Scenario B's
        route filter keys on source === 'rte-inline', set that in
        TA_CONFIG and no code changes.

        WHERE THE AFFORDANCE LIVES NOW:
          • Bundle-images rail head — "⬆ Upload image". This was
            the real gap: in a create-from-bundle article the rail
            is the only picker, and it had no upload at all.
            An uploaded image lands in the rail with live Main /
            OG toggles, exactly like a bundle image.
          • Main image zone — existing button, now functional.
          • Social / OG zone — new "⬆ Upload OG image" button.
          • Body toolbar — unchanged (already worked).

        NEW-MEDIA VISIBILITY. hydrateAllMedia() reads MEDIA rows
        off the page DOM. A row created seconds ago by Scenario B
        is not in that DOM and will not be until the page reloads,
        so the previous code's `S.media = hydrateMedia(...)` +
        render() was a no-op — the upload "succeeded" and nothing
        appeared. There is now a session overlay, S.sessionMedia,
        merged ahead of the DOM rows in hydrateAllMedia(). It is
        per-open and dropped in publicClose().

        STRICT SUCCESS. Per the standing rule, the success toast
        is gated on an explicit confirmed-success signal in the
        response BODY — (success === true || ok === true) AND a
        non-empty mediaItemId. A 2xx alone proves nothing. On a
        2xx with no confirmable body the flow FAILS loudly and
        names the likely scenario defect.

        FEEDBACK. Every upload button disables, relabels to
        UPLOADING…, and shows a spinner for the whole round trip,
        with a small "cancel" text link that aborts the in-flight
        request (AbortController). Dead-air clicks banned.

        PRE-FLIGHT. Missing TA_CONFIG / DOM values are named in
        one toast before any network call, instead of failing
        inside Make. File type + size are validated client-side
        against CFG.upload (10 MB, image MIME allow-list).

     B) READ THE TEXT for Title and Writer. Deterministic, no AI.

        A create-from-bundle article whose source document has its
        headline on line 1 and "By Jane Doe, Staff Writer" on line
        2 opened with Title and Writer BLANK, and both strings
        sitting duplicated in the body. The only things that ever
        filled those fields were the metadata-table sidecar
        (v1.5.27 — absent unless the publisher used the table) and
        AI-assist (v1.5.22 — needs the engine loaded).

        parseIdentityFromBody() now reads the text MEDIA's own
        HTML at prefill time:
          • Title  — first <h1>, else first <h2>, else the first
            short (< CFG.textParse.titleMaxChars) block that is
            not a byline and not an all-caps slug line.
          • Writer — first block in the opening
            CFG.textParse.scanBlocks matching a byline prefix
            (by / written by / story by / words by / reported by).
            splitByline() then divides name from role on comma,
            en/em dash or pipe, and splits "A and B" / "A & B"
            into writer + co-writer.
          • Photographer — "Photos by …" / "Photo by …" →
            photographer.

        PRECEDENCE, highest first: operator input → metadata table
        (v1.5.27) → parsed text (this) → AI-assist (v1.5.22).
        Every layer fills EMPTY fields only. Nothing clobbers.

        The promoted title / byline / photo-credit blocks are
        REMOVED from bodyHtml so the rendered article does not
        print its own headline and byline twice. Only blocks we
        actually promoted, only within the opening scan window.
        S.sourceBodyOriginal still holds the untouched upload, so
        "See raw text →" shows exactly what was submitted. Set
        CFG.textParse.stripPromoted = false to keep them inline.

        Provenance: a "from text" tag renders beside the label of
        every field this filled — distinct from the AI badge,
        because this path is deterministic and not a review-me
        warning. Tracked in S.textFilled, per-open.

     C) PER-FIELD CANCEL LINK (standing rule). A dirty field now
        carries a small "cancel" text link in its label row that
        reverts just that field to its opening value. Applies to
        inputs, textareas and selects. Section-level Revert and
        whole-form Cancel are unchanged; this fills the gap the
        v1.1.0 comment left open for main-column fields.

        Dropdown persistence + distinctive border were already
        correct: renderSelect() reads its value from state on every
        render and carries .dirty (gold border) whenever the field
        is in S.dirtyFields. Verified, not changed.
   NEW REQUIRED STYLESHEET: ix-ai-badge-v1.0.0.css — the shared AI
   provenance badge. Add its <link> to the page head; without it the
   badge renders as an unstyled inline SVG.
   Companion helper: ta-generate-v1.0.10.js

   ────────────────────────────────────────────────────────────
   v1.5.34 — Bundle → gallery auto-populate + payload type guard

     A) Picking Photo Essay with a bundle open now fills the gallery
        from S.bundleImageIds in bundle order, and promotes the
        already-assigned Main to hero. Coming from Intake → Bundle →
        Create Article, the operator previously had to re-pick the
        same images a second time through the gallery picker.

        GUARDED: only fires when the gallery is EMPTY. Switching
        Std → Photo → Std → Photo never clobbers hand-made edits.
        Only bundle ids that resolve to an image MEDIA row are taken,
        so a text file in the bundle is skipped — it routes to
        bodyMediaId and populates the RTE, which is unrelated.

        If no Main was assigned, the first bundle image becomes hero.
        The rail's own Main/OG checkboxes are untouched: this is the
        narrow fix, and rail behaviour in photo-essay mode is left
        for the layout redesign.

     B) PAYLOAD TYPE GUARD. galleryPayloadIds() now returns empty
        unless the article is actually a photo essay. Route 6 in
        Scenario 104 filters on galleryMediaIds existing, NOT on the
        photoEssay flag — so a Std article carrying leftover gallery
        ids from a type switch would have fired route 6 and attached
        images it no longer claims. State is left intact rather than
        cleared, so switching back restores the operator's gallery.

   ────────────────────────────────────────────────────────────
   v1.5.33 — Hero excluded from the gallery payload

     Pairs with Scenario 104 v9.3, which points route 6 at the new
     MEDIA component-role "Gallery Image"
     (ff49cba29c8f1ff48691172e5041b596) instead of Inline Image.

     WHY: the article template binds its Collection List to
     media-items, which by save time holds main image, OG, every
     body-inline image, the text/body row, AND the gallery. The
     polaroid grid rendered all of them — the hero twice, and the
     text/body row as an <img> with an empty src.

     With route 6 on its own role, the Collection List filters on
     Component Role = Gallery Image and gets exactly the gallery.
     No client-side matching, no data-media-id comparison.

     For that filter to exclude the hero, the hero must not carry
     the gallery role — so galleryMediaIds now ships WITHOUT it.
     Nothing is lost: route 2 already attaches the hero's MEDIA row
     (In Use, article back-ref, Main Image role) and merges it into
     media-items, driven by mainImageMediaId, which starring a tile
     sets via setMainImageFromMedia. Route 6 carrying the hero was
     belt-and-braces from before route 2's coverage was confirmed.

     UNCHANGED: the gallery manager still SHOWS the hero in the
     grid with its star. Operator-facing, the hero is a member of
     the set. Only the wire payload drops it.

     galleryHeroMediaId still ships — it's the record of which
     image was chosen, independent of main-image-media-id, and the
     template can use it without re-deriving.

   ────────────────────────────────────────────────────────────
   v1.5.32 — Multi-select: no scroll reset + bolder indicator

     A) SCROLL RESET ON EVERY PICK.
        render() does panel.innerHTML = … , which destroys and
        rebuilds the whole shell — so the picker's scroll container
        was recreated at scrollTop 0. Picking image 14 of 40 threw
        the operator back to the top. Unusable at gallery volume.

        Multi-select toggles no longer call render(). They mutate
        the DOM in place: toggle .picked on the tile, renumber every
        ordinal badge, update the confirm bar count and label. No
        node is replaced, so scroll position is untouched and there
        is no repaint flicker. Falls back to render() if the picker
        container is missing, so a structural change can't silently
        break the toggle.

        The other multi-select action (Clear) takes the same path.

        NOT changed: every other render() caller. This is a targeted
        fix for the one interaction that fires repeatedly against a
        long scrolled list, not a rewrite of the render strategy.
        The same reset exists elsewhere in the module and is the
        right thing to solve properly in the layout redesign.

     B) SELECTION INDICATOR was too weak to read at a glance.
        The 16px gold dot is now a 22px bold ring, and a picked tile
        carries a 3px gold frame instead of 1.5px. Ordinal stays
        inside the ring — order matters, since array position is the
        downstream render order. (CSS v1.5.29.)

   ────────────────────────────────────────────────────────────
   v1.5.31 — PHOTO ESSAY activated (gallery manager + multi-select)

     Photo Essay moves from stub to live. Five changes.

     A) ARTICLE TYPE GATE — single source of truth.
        renderSideS1ArticleType() previously hardcoded its three
        segments AND a literal `true` disabled flag, duplicating
        CFG.articleTypes[].soon. Flipping the CFG alone left the
        segment visually dead. It now iterates CFG.articleTypes and
        reads .soon, so the registry is the only place a type is
        enabled. photo-essay .soon → false. (Closes an HC item.)

     B) articleType ↔ photoEssay BINDING.
        S.articleType was a render-time toggle that was never
        persisted and never seeded from article.photoEssay — the CMS
        field had no writer anywhere in the module despite being
        hydrated, defaulted, slug-mapped and in the save payload.
        Now: hydrate seeds S.articleType from photoEssay/videoArticle,
        and handleTypeChange writes the flags back through the normal
        dirty pipeline.

     C) GALLERY MANAGER (sidebar section S8, photo-essay only).
        Reorderable thumbnail grid, cap from CFG.limits
        .photoEssayImages (20). Per tile: hero star, remove, move
        left/right. Registered in CFG.sectionFields.gallery so it
        inherits the existing dirty-border + Revert-link contracts
        with no new wiring.

        HERO MODEL — the hero is DRAWN FROM the gallery set, not
        spent against it. Starring a tile calls the existing
        setMainImageFromMedia(), so main-image, main-image-media-id
        and both derived transform URLs populate identically to
        every other article type. galleryMediaIds carries all 20
        INCLUDING the hero (each MEDIA row still needs its back-ref
        and In Use status). The article template renders the hero on
        top and the gallery below as media-items MINUS the row
        matching main-image-media-id — a client-side exclusion, since
        Webflow conditional visibility cannot compare two fields.

     D) MULTI-SELECT PICKER MODE, behind a flag.
        S.inlinePicker gains .multi + .selectedIds[]. Every existing
        mode ('inline', 'main', 'og', 'splash') takes the identical
        code path it did in v1.5.30 — the multi branch only activates
        when mode === 'gallery'. Thumbs render a checkbox + ordinal,
        a sticky confirm bar shows the running count against the cap,
        and picks already in the gallery render as disabled rather
        than hidden so the operator can see why a tile won't take.

     E) PAYLOAD — galleryMediaIds (ordered array) and
        galleryHeroMediaId. Consumed by Scenario 104 v9.1 route 6.

     ARRAY DISCIPLINE: galleryMediaIds is compared by the existing
     fieldsEqual() via String(), which stringifies an array to a
     comma-joined list — so dirty tracking and revertSection work
     unchanged. This holds ONLY while the array is replaced by
     assignment. Never push/splice in place; always assign a new
     array, or S.originalValues holds the same mutated reference and
     the section can never read dirty.

   ────────────────────────────────────────────────────────────
   v1.5.30 — generate-main placeholder replaced with a real diagnostic
     The ✨ Generate button on the main-image zone fired:
       "Image generation will ship when image-gen endpoint is decided"
     That copy was stale and actively misleading. The endpoint WAS
     decided — TA_CONFIG.fluxGen points at the Flux 2 worker and
     TA_CONFIG.makeGenerateMedia at Scenario L. Both have been live.

     How this action actually works: ta-image-gen binds a CAPTURE-phase
     document listener on [data-asf-action="generate-main"] and calls
     stopPropagation(), so when that module is loaded the ASF's own
     case never executes. Reaching this case therefore means one thing
     only — ta-image-gen is not on the page.

     Now: if window.InbxImageGen exists we invoke it directly (covers
     the case where its listener was pre-empted by another handler);
     otherwise the toast names the real problem — the module is missing
     from the page head — so the next person debugging this is pointed
     at the cause instead of a phantom "undecided endpoint".

     ASF-side integration contract VERIFIED against ta-image-gen
     v1.0.2 — every hook it consumes is exported on _internal:
     state, cfg, render, toast, setMainImageFromMedia. No ASF change
     is required to make image generation work; only the script tag.

   ────────────────────────────────────────────────────────────
   v1.5.29 — AI provenance badge + over-limit field handling
     TWO changes, one theme: make it obvious which values came from
     an engine rather than from a person.

     (1) ix-ai-badge (NEW shared component, ix series)
         Every value the AI writes passes through aiSetField(), so
         that single function now records S.aiFilled[key] = true.
         aiBadge(field) renders the shared 3-star marker beside the
         label of any field the engine filled — title, subtitle,
         writer, writer title, co-writer, co-writer title, teaser,
         short summary, photographer, body headers.

         DELIBERATELY UNBADGED: values direct-filled VERBATIM from
         the publisher's upload metadata table. Those are applied in
         applySourceMetadata(), never through aiSetField(), so they
         stay unmarked — they are the author's own words, not an
         engine's. Keeping that distinction visible is the entire
         point of the v1.5.27 metadata work.

         The badge is PROVENANCE, not a warning. It answers "where
         did this come from", so it appears on every engine-filled
         field rather than only on ones the model altered.

     (2) Over-limit table values (pairs with ta-generate v1.0.9)
         CFG.limits caps title and subtitle at 60 characters, but a
         publisher's table can carry longer text — the live example
         was a 78-char subtitle. Verbatim would silently overflow the
         input's maxlength and truncate mid-word. Now: values within
         the limit are direct-filled verbatim and UNBADGED; values
         over the limit are handed to the model, which compresses
         them to <=60 USING ONLY WORDS ALREADY PRESENT (never adds
         vocabulary, never rephrases), and the result is written via
         aiSetField so it carries the badge. The full original stays
         visible in the Source-metadata panel for comparison.

   ────────────────────────────────────────────────────────────
   v1.5.28 — Bundles-cascade path reads the metadata sidecar
     LIVE BUG this closes: v1.5.27 shipped, the Make mapper was
     applied, the MEDIA row held a perfect JSON sidecar, and the
     Webflow data-source-metadata binding was added — yet the ASF
     still showed metadata: undefined and no "Source metadata →"
     link.

     Cause: resolvePrefilledMediaIds has TWO input paths. The
     preferred one (v1.5.18, Bundles cascade) builds its lookup from
     a RESOLVED ARRAY handed in by the caller and never touches the
     DOM; the DOM scrape is only a fallback that runs when that
     array is absent. v1.5.27 read rm.sourceMetadata on the array
     path — but the cascade's assembler predates the field and does
     not include it. So the array branch won, the DOM branch (which
     was correctly wired) never ran, and the sidecar was dropped.

     Fix: new domSourceMetadata(id) — when a resolved object lacks
     the sidecar, look the MEDIA row up on the page by id and take
     it from the data-source-metadata attribute. Self-healing: if
     the cascade assembler is later updated to carry the field, the
     lookup simply never fires. No other module needs a bump.

     Requires the Webflow Designer binding on the hidden MEDIA
     collection item:  data-source-metadata → source-metadata field.

   ────────────────────────────────────────────────────────────
   v1.5.27 — Source metadata (upload table) capture + glance panel
     ROOT CAUSE THIS CLOSES: publisher docs carry a labelled
     metadata TABLE (Title / Subtitle / By Line / Client / Notes…)
     ahead of the prose. The html-clean Worker already parsed that
     table and returned it in the X-Inbxify-Metadata response
     header — but Scenario B never read the header, so MEDIA only
     ever stored the body prose. The ASF (and the AI) therefore
     never saw the real title, and the model invented one.

     Fix is three-part; this file is the ASF half:
       (1) Scenario B now writes the Worker's JSON sidecar to the
           new MEDIA field  source-metadata  (Make mapper change).
       (2) THIS FILE reads that field at prefill into
           S.sourceMetadata, direct-fills the fields whose labels
           are unambiguous, and renders a read-only glance panel.
       (3) ta-generate v1.0.7 interrogates the parsed pairs for
           the fields that need splitting (By Line → writer name /
           writer title / cowriter name / cowriter title).

     DIRECT-FILL (verbatim from the table, no AI, no invention):
       Title      → S.article.name
       Subtitle   → S.article.subtitle
       Client     → best-effort customer match (see below)
       Content Type contains "Expert Contributor"
                  → S.article.expertContributor = true

     CUSTOMER MATCH (best effort, never silent): the Client cell is
     matched against readCustomers() — the SAME deduped
     .customers-wrapper[data-item] source the customer picker uses.
     Exact case-insensitive match wins; otherwise a normalized
     match (punctuation/&/whitespace folded) is tried. On a hit we
     set customerId + customerName. On a miss we set NOTHING and
     the panel shows the raw Client text so the operator can pick
     manually. No fuzzy guessing writes an id.

     GLANCE PANEL ("Source metadata"): right-column swap mirroring
     the v1.5.25 "See raw text" pattern — same column, same close
     affordance. Shows EVERY parsed pair raw, with human labels,
     each value selectable for copy/paste correction. Notes render
     in a highlighted block because they are operator instructions
     ("please put headshot by his byline"), not metadata.
     Rationale: publisher templates are NOT fixed across clients.
     Rules will drift. The panel is the safety net — every rule's
     output stays visible and correctable in seconds.

     Reached from the Body label row: "Source metadata →" (shown
     only when S.sourceMetadata has at least one pair), sitting
     beside the existing "See raw text →" link.

   ────────────────────────────────────────────────────────────
   v1.5.26 — Stale helper copy fix (no logic change)
     The event auto-fill "Condition & use as event image" note said
     "sets it as the event hero + social image" — true through
     v1.3.11, false since v1.3.12 dropped the OG dual-write (events
     have had a real, separate, one-click-to-promote OG slot since
     v1.2.2). conditionEventImage() itself is untouched: it still
     only calls setMainImageFromMedia. Copy now reads "sets it as
     the event hero image. Use the 'Use event image' button in
     Social / OG below to also promote it there." — matches actual
     behavior. No other code, class, or payload changes in this bump.

   ────────────────────────────────────────────────────────────
   v1.5.23 — Re-published under the correct dotted filename.
     A GitHub "upload files" pass 3 days prior had silently saved
     this exact build as ta-asf-v1_5_22.js (underscores) while the
     page's <script> tag pointed at the dotted ta-asf-v1.5.22.js —
     which didn't exist. The 404 meant window.InbxASF never
     mounted (AI-assist, auto section headers, and the sticky
     Trix toolbar all read as "missing" because the whole file
     was failing to load, then was briefly replaced by an older
     hand-pasted stub while troubleshooting). No logic changes
     from 1.5.22 — content is otherwise identical.

   ────────────────────────────────────────────────────────────
   v1.5.22 — AI-assist now fills Title / Sub-title / Writer /
     Writer title / Co-writer / Co-writer title (the missing
     fields from the May 26 smoke — they were never in the
     ta-generate contract, which produced only teaser / short
     summary / headers by design).
     Paired ta-generate-v1.0.3 extends the model contract:
       • title — verbatim when the body opens with the headline,
         else derived; colon/em-dash splits go title + subtitle.
       • subtitle — ONLY from a real split or explicit subtitle;
         never invented (fills the field; the N/A toggle stays
         the operator's call).
       • writer / writerTitle / cowriter / cowriterTitle — ONLY
         when the body names them (byline / signature); NEVER
         invented. A wrong byline is worse than an empty one.
     ASF consume (aiGenerate): fill-only-empty exactly like
     teaser — Regenerate (overwrite:true) may replace prior
     AI values, but never writes over operator-typed content
     in fill mode. All six route through aiSetField (dirty-
     tracked, Save picks them up, cancel-section reverts).
     Banner copy updated to name the new fields.

   ────────────────────────────────────────────────────────────
   v1.5.21 — Main-zone preview must NEVER reshape the image
     (Jeff rule, reasserted May 26 — same principle as the ad
     previews' HC-ASF-ADIMG-01 "never silently crop").
     WHAT WAS WRONG: the zone preview ran the source through
     CFG.transforms.main (-/scale_crop/1200x1200/smart_faces/ —
     a SQUARE smart-crop) and then painted it as a background in
     a 16/10 cover box (v1.5.20 css height fix) — double-cropped.
     FIX: the zone now renders a real <img> at the image's
     NATURAL aspect ratio via mainImagePreviewUrl() — a resize-
     only transform (-/resize/1200x/-/format/auto/), no crop.
     mainImageDisplayUrl (the square transform) is UNTOUCHED and
     remains what the save path / newsletter render contract
     expects — only the operator-facing preview changed. Paired
     CSS v1.5.23 replaces the 16/10 cover rule with natural-
     image rules.

   ────────────────────────────────────────────────────────────
   v1.5.20 — Image-surface consolidation COMPLETE (chunks b+c+d
     of the May 26 mockup SAT, on the chunk-(a) v1.5.19 base).
     Ships the whole approved mockup in one pass:

     1. RAIL RESTYLE (chunk b) — the image IS the selector:
        • Thumbs enlarged (110px, 4:3) — renderBundleRail markup.
        • Filename is HOVER-ONLY: overlay inside the thumb
          (.asf-rail-hoverfn), title attr for a11y. The always-
          visible .asf-rail-fn row is REMOVED.
        • Main / OG toggles moved to the RIGHT of each row
          (.asf-rail-toggles column) — no longer overlaid on the
          thumbnail. Same rail-main / rail-og actions + single-
          select state model (v1.5.15) — markup only.
        • Role badges (MAIN / OG / attached when used) sit in the
          middle column.
     2. RAIL COLLAPSE (chunk b) — caret in the rail head toggles
        the list+foot closed (head stays as a slim bar with the
        count). S.railCollapsed, session-lifetime. focusBundleRail
        auto-expands before pulsing so Change → is never a no-op.
     3. STRIP FILENAME markup removed (was CSS-hidden in v1.5.21;
        now gone from the DOM). Zone grid width guard lives in the
        paired CSS (minmax(0,1fr)).
     4. ALT-TEXT STALENESS FIX — setMainImageFromMedia previously
        seeded alt from media.name once and never updated it, so
        toggling Main across rail images stranded the OLD image's
        filename as alt (observed live: alt held image 3's name
        while Main was image 1). Now: the seed is TRACKED
        (S.altSeededFrom); when Main changes, an auto-seeded alt
        is re-seeded from the new image; when Main is cleared, an
        auto-seeded alt is cleared. Operator-typed alt (anything
        that doesn't exactly match the tracked seed) is NEVER
        touched.
     5. ⓘ PROVENANCE (chunk d, first instance) — info circle in
        the ASF context bar → popover listing the files powering
        this surface (ASF version read live from VERSION), the
        Make scenarios it calls, and open HC items. Data lives in
        the PROVENANCE const (documentation block, tracked here —
        generalizing to a shared ix-provenance component is the
        follow-on TD). toggle-provenance / close-provenance
        actions; Esc + outside-click close.

     Paired CSS ta-asf-v1.5.22.css: rail restyle + collapse +
     provenance styles + the v1.5.20/21 zone fixes, and a
     CORRECTED header (the v1.5.19–21 css headers still carried
     the stale v1.5.17 pairing line — Jeff catch, May 26).

   ────────────────────────────────────────────────────────────
   v1.5.19 — Image-surface consolidation, chunk (a) of the May 26
     mockup SAT (asf-image-consolidation-mockup-v0.1):
     ONE PICKER (the Bundle-images rail); the Main/OG zones become
     the READ-ONLY RESULT of the rail pick, moved up beside the
     title where the operator can actually see them.

     1. ZONES MOVED UP — renderMain order changes: Main/OG zones
        now render directly under the Title headline (was: below
        Short Summary, under the fold — the reason "the Main image
        shows a filename": the rendered Main was never on screen;
        the only visible representation was the rail row).

     2. MAIN ZONE = RESULT CARD — when the Bundle rail is present
        (create-from-bundle: S.bundleImageIds non-empty, article),
        the Main zone is read-only: image (click = preview) + a
        status strip (source label + filename) + "Change →" in the
        head. "Change →" does NOT open the sidebar picker — it
        scrolls to and PULSES the rail (new focus-rail action).
        The Replace button and the empty-card click-to-attach are
        REMOVED in rail contexts. WITHOUT a rail (edit mode, or a
        create with no bundle images) the pre-v1.5.19 behavior is
        unchanged: Replace / click-to-attach open the sidebar
        picker as before — the picker is NOT removed from the
        codebase, only from rail contexts. Upload / Generate stay
        (they are image SOURCES, not pickers). Alt text stays.

     3. OG ZONE — same Change→rail treatment in rail contexts
        ("Pick dedicated OG image" still opens the picker in
        non-rail contexts). BUGFIX folded in: previewUrl now reads
        a.ogImageSrc (set by rail-og / setOgImageFromMedia) —
        previously the chain was ogImg → mainImg → a.mainImageSrc
        and never consulted a.ogImageSrc, so a dedicated OG could
        be set in state yet render the main-image fallback after
        the synthetic S.media entry was cleared. Source label now
        reads "same as main" for the fallback case per mockup.

     4. AUTO-PULSE ON OPEN (Jeff decision, May 26) — create-mode
        article with bundle images but NO Main set → the rail
        pulses once on open to direct the eye to the picker.
        (Prefill defaults the first bundle image to Main, so this
        fires only when that default didn't apply — e.g. text-only
        bundle, or Main cleared.)

     5. focus-rail action + #asf-bundle-rail anchor on the rail
        root; pulse via .asf-rail-pulse class (keyframes in the
        paired v1.5.19 CSS).

     Chunks (b) rail restyle / collapse, (c) picker-drawer removal
     audit, (d) ix-provenance ship separately per the confirmed
     build order.
     Paired CSS: ta-asf-v1.5.19.css (cut from v1.5.17 base +
     §NEW mainog-strip / mainog-change / rail-pulse / empty-rail
     rules). Deploy BOTH; remove old js+css links from the head.

   ────────────────────────────────────────────────────────────
   v1.5.18 — Bundles-cascade create FINALLY populates (WLN-114).
     BUG: "Continue to Asset Form" from Intake/Bundles opened ASF
     in create mode but the form was EMPTY. Console showed a wall
     of "resolvePrefilledMediaIds: MEDIA not on page for id …".
     Cause: resolvePrefilledMediaIds resolved each id ONLY by
     scraping .media-wrapper[data-item] DOM nodes — which ASF
     paints on the ARTICLE EDIT page but NOT on the fresh Bundles
     cascade. So every id missed, matched=0, applyPrefill never
     ran, form stayed blank. This path runs NO Make scenario; it's
     a pure client handoff, so the fix is entirely client-side.
     FIX (Option B, paired with ta-intake-manager v3.0.1): intake
     already holds the MEDIA records (from the Scenario I payload),
     so it now passes them in open() as `prefilledMedia` — an array
     of { id, mediaType, imageUrl, htmlContent }. resolvePrefilledMediaIds
     now builds its lookup map from prefilledMedia when present and
     falls back to the page-DOM scrape when it isn't (every existing
     caller keeps working unchanged). No new fetch, no async refactor
     of open(); the prefill step stays synchronous and snapshot order
     is untouched.
     Only resolvePrefilledMediaIds + its call site in publicOpen's
     create branch changed.

   ────────────────────────────────────────────────────────────
   v1.5.17 — Inline images finally stamp. ROOT-CAUSE fix to
     extractInlineMediaIds. Confirmed against the live "A Family
     Business Spanning Generations" create payload: the body had
     TWO properly-inlined images, but inlineMediaIds came through
     as [] — so Scenario 104 never flipped them to In Use and the
     article MRF got only the Main chip.
     Cause: Trix serializes the inline image inside a
     data-trix-attachment JSON blob where the quote before the id
     is BACKSLASH-escaped entity form: data-media-id=\&quot;…\&quot;.
     The v1.5.15 regex expected =&quot; with NO backslash, so it
     matched zero ids on every real body.
     Fix: anchor on the id itself (Webflow ids are 24-char lower
     hex) with a tolerant separator that accepts every quote form
     Trix can emit: ="x" / =\"x\" / =&quot;x&quot; / =\&quot;x\&quot;
     / =&#39;x&#39;. Verified: both real ids extracted + deduped.
     Only extractInlineMediaIds changed; nothing else touched. No
     Make change needed — 104's inline iterator already works; it
     just needs a populated inlineMediaIds, which it now gets.

   ────────────────────────────────────────────────────────────
   v1.5.16 — Link the TEXT/body MEDIA to the article on create.
     The article body comes from a text MEDIA item, but ASF only
     ever sent its htmlContent (bodyHtml) — never its id. So the
     text MEDIA was left orphaned after create: status stayed
     Available and its article ref was empty (had to be hand-fixed
     every time). Scenario 104 also had no route to consume it.

     This release:
       • resolvePrefilledMediaIds now captures the text MEDIA id
         into S.bodyMediaId (alongside taking its htmlContent).
       • the createAsset payload now sends bodyMediaId.
     Paired Scenario 104 change (104_IBX_Create_Asset_v6-textroute):
     a new route on BOTH article routers (#399 product / #406 no-
     product) keyed on bodyMediaId — gets the text MEDIA, sets
     status=Attached + component-role=articleBodyHtml (6dcac8d1...),
     stamps the article ref, publishes. Both files must ship
     together; bodyMediaId is inert until 104 has the route.
     CSS unchanged from v1.5.15.

   ────────────────────────────────────────────────────────────
   v1.5.15 — Two fixes to the Bundle-images flow, both confirmed
     against the live "Meet Bailey" Scenario 104 payload:

     1. Main / OG checkboxes are now true SINGLE-SELECT. The rail
        handlers no longer trust the native checkbox state
        (el.checked), which desynced when the operator checked /
        unchecked / re-checked across images — Main/OG are ONE
        value each but the boxes are independent, so rapid toggling
        could strand a stale value (e.g. UI showed glasses checked
        as Main but the payload sent the convertible). Handlers now
        toggle purely against S.article.mainImageMediaId /
        ogImageMediaId; render derives every box from that single
        value. What you see checked is what gets sent.
        Touched: case 'rail-main', case 'rail-og'.

     2. extractInlineMediaIds now matches the HTML-ENTITY-ENCODED
        data-media-id=&quot;...&quot; form that Trix produces inside
        its attachment JSON (plus &#39; and plain/escaped quotes).
        The old regex only matched literal quotes, so every inlined
        image was missed → inlineMediaIds came through EMPTY →
        Scenario 104 never flipped those MEDIA to In Use (why
        inlined images stayed "Available"). Verified: now returns
        all inline IDs from the real Meet Bailey body.
        Touched: extractInlineMediaIds.

     Dependency note: a fully-correct create also needs the
     Scenario 104 component-role rolefix reimported (main/OG →
     mainImage hash, inline → interiorImage hash). v1.5.15 fixes
     the PAYLOAD; the 104 rolefix lets 104 act on it without the
     "Prohibited value in parameter 'component-role'" rejection.
     CSS unchanged from v1.5.14 (carried forward for the pair).

   v1.5.14 — Bundle-images sidebar rail + multi-image bundle fix.
     resolvePrefilledMediaIds no longer drops images past the
     second (the old "main then OG, discard rest" behavior). All
     images are kept in S.bundleImageIds; first is a default Main
     suggestion; OG is left for the operator. New renderBundleRail
     shows every bundle image with Main/OG checkboxes + role tags.
     Inline picker (renderInlinePicker) excludes the current Main
     image while allowing OG + all others. (a1 model: an image
     attaches to the article only when Main, OG, or inserted inline.)

   ────────────────────────────────────────────────────────────
   v1.5.13 — AD preview boxes show the REAL ad at its REAL size.
     Rebased onto v1.5.12 (Scenario L handoff fix) — the prior
     ad-preview draft was accidentally numbered v1.5.12 and
     collided with the installed Scenario L file; this is the
     clean renumber on top of current GitHub. No Scenario L code
     touched.

     Two related fixes to the ADS creative previews
     (renderADSImageZone), both reasons the banner showed only a
     cropped slice of the artwork:

     1. CORRECT BANNER DIMENSION — banner is 700×235, not 700×200.
        The badge now reads "700 × 235" and the preview box renders
        at a 700/235 ratio. (The 700×200 number was stale.)

     2. TRUE PER-FORMAT RATIO + CONTAIN — each preview box now takes
        the ad's actual aspect (banner 700/235, sidebar 480/400,
        splash 1/1), passed inline per format, instead of a hardcoded
        1/1 square. Rendering switched from background-size:cover
        (which cropped the creative to a center slice) to contain
        (whole ad visible; cream letterbox if the attached art is
        off-ratio). An ad preview must never silently crop the
        creative — the operator has to see exactly what runs.

     SLUG KEYS UNTOUCHED: the identifier `banner-ad-700x200` (sub,
     bannerSrc, Make field-key references) is a data-layer key that
     Make matches on — NOT a dimension. Renaming it would break Make
     bindings. Only the human-facing badge + the box ratio changed.

     Hardcoding: HC-ASF-ADIMG-01 — per-format preview aspect ratios
     (banner 700/235, sidebar 480/400, splash 700/700) sourced from
     the renderADSImageZone format config, plus contain-fit rule.

     Paired CSS change: .asf-mainog-img drops its hardcoded
     `aspect-ratio:1/1` and `background-size:cover` — both now come
     inline per format. NOTE: the installed CSS is whatever pairs
     with your live v1.5.12 — confirm its version before I cut the
     companion .css so I don't collide again.

     Webflow head deploy:
       SWAP ta-asf-v1.5.12.js  → ta-asf-v1.5.13.js
       SWAP ta-asf CSS → v1.5.13 (pending confirmation of live CSS #)

   ────────────────────────────────────────────────────────────
   v1.5.12 — Expose image setters on _internal (Scenario L handoff fix).
     ta-image-gen's handToAsf preferred the ASF's own setMainImageFromMedia
     but it was NOT on window.InbxASF._internal, so it always fell to its
     direct-write fallback. That fallback wrote S.article.mainImageMediaId
     from outside the IIFE and the id did not survive into the createAsset
     payload — Scenario 104 then PATCHed media-items with [null], Webflow
     400'd ("media-items: Value is not a valid ItemRef: null"), the create
     rolled back, and the operator was left with an empty-shell asset.
     FIX: export setMainImageFromMedia / setOgImageFromMedia /
     setSplashImageFromMedia on _internal so handToAsf takes branch 1 and
     the new MEDIA routes through the ASF's lifecycle-correct setter, exactly
     as a library pick does. No behavior change for any existing path; this
     only adds the three exports. Pairs with Scenario 104 media-items
     null-guard (modules 31/231/513/517) — that guard is the independent
     belt-and-suspenders so NO caller can ever emit [null] again.
   ────────────────────────────────────────────────────────────
   v1.5.11 — Empty-assetId guard (the real "some articles blank" cause).
     When 120 receives a blank/absent assetId it returns the literal text
     "Accepted" (not JSON) → JSON.parse throws → blank form. Some edit-opens
     were calling 120 with an empty editId (id not yet on state for certain
     open paths), producing exactly this. FIX: (1) hydrateAssetViaWebhook
     hard-refuses to fetch when assetId is empty (returns null + clear warn
     instead of sending a blank id). (2) The edit branch now ABORTS with a
     visible error toast if editId is empty, rather than mounting a blank
     form that looks like create mode. (3) fetchJsonWithRetry treats an
     "Accepted"/plain-text body as a retryable miss (already did) AND the
     hydrate logs the offending URL so a bad id is obvious in console.
   v1.5.10 — Remove the in-flight coalescing guard (broke edit hydrate).
     v1.5.7 added an in-flight guard that returned the SAME promise for
     concurrent same-asset 120 calls. Problem: after a save, the Workbench
     post-save re-open (v0.4.1) and the operator re-opening the edit surface
     hit 120 for the SAME asset close together — the edit-open got handed
     the Workbench\'s cached promise, which could already have resolved to
     null (a transient failure cached) or been consumed, leaving the edit
     form BLANK ("Could not load" / create-style empty state). The retry
     (fetchJsonWithRetry, kept) already handles the stampede that the guard
     was meant to fix, so the guard is pure downside here. REMOVED: every
     hydrate call now does its own fresh fetch+retry. itemId race fix and
     VERSION bump from v1.5.9 RETAINED.
   v1.5.9 — Save itemId race fix + VERSION constant finally bumped.
     (1) VERSION constant was stuck at \'1.3.17\' since forever, so every
       save payload + console log mis-reported the version (it said 1.3.17
       while running 1.5.x). Now \'1.5.9\'. Cosmetic but it masked which
       build was live during debugging.
     (2) HTTP 500 on save (BundleValidationError: missing item_id) traced
       to a RACE: article edit hydrates ASYNC (~1s via webhook). If the
       operator assigns a ref + Saves BEFORE hydrate resolves, S.article.id
       is still null (blank seed) → payload itemId empty → Scenario G
       Update has no item_id → 500. FIX: stash the edit target id in
       S.editAssetId at open (synchronously, before the async hydrate), and
       buildSavePayload uses S.article.id || S.editAssetId. itemId is now
       always present in edit mode regardless of hydrate timing.
   v1.5.8 — Ref display names on hydrate (Product / Section / Customer /
     Newsletter). The webhook returns only ref IDs (Webflow stores ids),
     so hydration set productId/mnlsId/customerId/newsletterId but NOT the
     *Name fields the form actually displays — so a ref set on the CMS
     record showed BLANK in the editor (the id was there + would save, but
     nothing rendered). FIX: after prefill, resolveRefNames() looks each
     hydrated ref id up in its picker list (readProducts/readMnls/
     readCustomers/readNewslettersForTitle — already-loaded hidden DOM
     lists) and sets the matching *Name so the field shows the selection.
     Id missing from the list → name left blank + warn (rare; list not yet
     loaded). Save is unaffected (it sends ids).
   v1.5.7 — Webhook robustness (concurrent-request hardening).
     Intermittent blank edit forms traced to Make REJECTING overlapping
     120 (Workbench Read) calls — when several fire in a short window, Make
     runs what it can instantly (all Success in history) and rejects the
     overflow with 410 / a plain-text body ("Accepted" / "There is no
     scenario listening"). Rejected calls never reach the scenario, so
     history looks clean while the client got garbage and JSON.parse threw
     → blank form. FIX: fetchJsonWithRetry() — on a non-OK status OR a body
     that isn't valid JSON, wait ~1s and retry ONCE (history proves a real
     run is instant-success, so the retry lands). hydrateAssetViaWebhook
     uses it + an in-flight guard so the same asset isn't fetched twice
     concurrently. Clear error toast only if BOTH attempts fail.
   v1.5.6 — Save-success event for Workbench refresh.
     On a successful edit-save, ASF now dispatches a DOM CustomEvent
     `inbx:asset-saved` with { assetType, itemId } before it closes. The
     Asset Workbench listens for this and re-reads (120) so its sidebar
     reflects the saved values without a manual page refresh (fixes the
     "Product saved but not shown / right side stale" report). Decoupled:
     ASF doesn't know about the Workbench; anyone can listen.
   v1.5.5 — Decision A, DONE RIGHT (verified against live 120 response).
     120 Workbench Read article route now returns asset.fieldData (full
     object) — verified via curl. So article edit hydrates from the LIVE
     webhook again (stale-re-edit bug #2 FIXED). ARTICLE_HYDRATE_MAP
     corrected to the REAL slugs the response showed (writer-name not
     writername; main-image-ulc-link---1-1-ratio for the image; cta-*
     confirmed; publish-status). NEW: hydrator coerces single-object
     `media` → array (120 returns a bare object when one media item;
     .map() would have thrown). Edit-mode re-snapshots originals after
     prefill so Revert→saved state. ad/event/RE UNCHANGED (their 120
     routes + maps are a separate task).
   v1.5.4 — REGRESSION FIX. v1.5.3 routed ARTICLE edit through the
     Workbench Read webhook (Decision A) and the edit surface stopped
     hydrating entirely — the webhook's article path did not return usable
     {asset:{fieldData}} for assetType=article, so the form came up empty.
     REVERT: article edit hydrates from the DOM again (hydrateArticle —
     known-good, the pre-v1.5.3 behavior). Ad/event/RE keep the webhook
     path (unchanged from v1.4.0). The stale-re-edit issue (bug #2) is
     therefore STILL OPEN for article — but a STALE editor beats a BLANK
     one. Proper Decision-A fix deferred until the Workbench Read article
     route is verified to return fieldData (see note). Counter fix (v1.5.2)
     and ref-commit-via-updateAsset (v1.5.3) are RETAINED.
   v1.5.3 — Decision A + ref-commit.
     (A) ARTICLE edit now hydrates from the live Workbench Read webhook
       (same path as ad/event/RE), NOT the page-load DOM. Fixes stale
       re-edit (edit→save→re-edit previously showed pre-save DOM values
       until a full refresh). Live DB data on every open; no refresh.
       All 4 types now share one hydration path. NEW ARTICLE_HYDRATE_MAP
       (inverse of the updateAsset write map). In true edit mode the
       originals are re-snapshotted AFTER prefill so Revert reverts to the
       SAVED state (not blank) — the correct edit-mode semantic.
     (Ref-commit handled in the updateAsset payload — Product +
       Newsletter-Section assignment now go through the same edit-save
       route instead of the unbuilt updateArticleRef path. See
       fireUpdateRef note. Requires the Scenario G updateAsset route to
       map major-nl-section + product + associated-business-coc refs.)
     v1.5.2 — Counter fix · Teaser + Short Summary live counters.
     renderTextarea emitted <span class="asf-charcount"> with NO
     data-counter-for hook, but onDelegatedInput only updates
     .asf-char-counter[data-counter-for]. So those two counters were
     static (correct on render, dead while typing); Title worked because
     it uses the other (renderCharCounter) path. FIX: renderTextarea's
     counter now carries data-counter-for + data-counter-max + the
     range bounds; onDelegatedInput recomputes the range-aware label
     (under / inrange / over) for .asf-charcount counters too.
   v1.5.1 — TD-216 fix · buildSavePayload now sends titleSlug.
     Scenario G gates on a Data Store SearchRecord keyed by titleSlug
     BEFORE its action router; the v1.5.0 payload omitted titleSlug, so
     the lookup found nothing and the flow stalled before reaching the
     updateAsset route. STANDING RULE: any payload that hits a Data-Store-
     gated scenario MUST include titleSlug (CFG.tenant.titleSlug()).
   v1.5.0 — TD-216 (article slice) · EDIT-SAVE via Scenario G updateAsset.
     The HC-15 placeholder is GONE for article edit-save. commitSaveDraft
     edit path now POSTs { action:'updateAsset', assetType, itemId, fields }
     to TA_CONFIG.makeStudio (Scenario G). fields = dirty-only (sparse),
     keyed by ASF STATE KEYS — Scenario G owns the state-key→Webflow-slug
     translation (server-side, single source of truth, mirrors 104). On
     {ok:true} ASF clears dirty + re-snapshots so Revert now reverts to the
     SAVED state (true edit-mode behavior). buildSavePayload carries
     action/assetType/itemId; legacy op/articleId kept for back-compat.
     SCOPE: ARTICLE ONLY this build — ad/event/RE save-routes wait on their
     write-slug confirmation (TD-211 hydrate smoke test) before wiring, to
     avoid writing to an unconfirmed slug (silent data loss). Until then,
     editing an ad/event/RE still hydrates (v1.4.0) but Save is gated with a
     clear toast. MEDIA-swap-on-edit (re-link old/new on image change) is
     OUT — TD-217. Bug-3 interim block (v1.4.1) RELAXED for article: with
     save working, no need to block the RTE — save field edits first via the
     normal Save, then open the body editor.
   v1.4.1 — Three live-use bug fixes (ASF-and-Bundles-10).
     BUG 1+2 (same field): the "Ad assignment" sidebar field was both
       MISLABELED and DEAD. It renders a.mnlsName (the Major NL Section,
       e.g. "Feature Article") but was labeled "Ad assignment", and was
       wired to refType 'ad' — which has no entry in CFG.refTypes, so
       pickerOpenRef bailed silently (click did nothing). FIX: relabel →
       "Newsletter Section" + rewire refType 'ad' → 'mnls' (the existing,
       fully-wired Major NL Section picker: readMnls /
       .articles-wrapper[data-mnls-id]). One render-line change fixes the
       label AND restores clickability.
     BUG 3 (INTERIM B — real fix is TD-216): editing fields OUTSIDE the
       RTE then opening the RTE in edit mode reloaded the page (RTE save →
       Scenario G → reload) and wiped the unsaved field edits. The old
       guard only offered discard-and-continue. INTERIM: launchBodyEditor
       now BLOCKS opening the RTE in edit mode while hasDirty() — a clear
       toast tells the operator to save or revert field edits first. (Save
       itself is still HC-15-blocked; the true no-loss fix — persist field
       edits without a reload — ships with TD-216's edit-save scenario.)
       Create-mode body editing is UNAFFECTED (local mode, no reload).
   v1.4.0 — TD-211 · EDIT-MODE HYDRATION for ad / event / realestate
     (Path 1 — hydrate side only; save-back is TD-216, NOT in this build).
     Previously publicOpen() force-flipped non-article edit→create, so
     Workbench Edit opened a blank form / risked a duplicate. Now:
     • The force-to-create wall for ad/event/RE in edit mode is REMOVED.
     • Article edit path UNCHANGED — still synchronous DOM hydrate via
       hydrateArticle() (.articles-wrapper[data-article-id]).
     • Ad/Event/RE edit path is ASYNC via the Workbench Read webhook
       (TA_CONFIG.makeWorkbenchRead) — same source the Asset Workbench
       uses. New hydrateAssetViaWebhook(assetType, assetId) fetches
       {asset:{fieldData}, media:[...]}, maps fieldData→ASF state keys
       per type (AD_HYDRATE_MAP / EV_HYDRATE_MAP / RE_HYDRATE_MAP),
       seeds a blank shape, then applyPrefill(mapped). Media ids land
       in S.media for the picker.
     • SLUG-CONFIDENCE: where a Webflow slug is uncertain (RE mls / dual
       property-address; event location/address/city), the map tries
       known candidate slugs in order and logs any miss — a wrong slug
       yields an EMPTY field + console warn, never silent corruption.
       Confirm-and-tighten once live fieldData is observed (see notes).
     • SAVE-BACK UNCHANGED + STILL GATED: commitSaveDraft edit path
       remains article-shaped → saveAsf (HC-15 placeholder). Ad/event/RE
       save-as-edit is explicitly OUT — TD-216. Editing + Save on a
       non-article today will hydrate + show changes but cannot persist
       as an edit yet; this is the known Path-1 boundary.
   ────────────────────────────────────────────────────────────
   Companion stylesheet: ta-asf-v1.3.17.css

   ────────────────────────────────────────────────────────────
   v1.3.17 — Post-submit redirect to Asset Workbench
     • On successful Article create (Scenario 104 confirms), ASF now
       closes and opens the Asset Workbench (window.InbxAssetWorkbench
       .open) on the new itemId + assetType from the 104 response —
       the operator lands on the asset they just made instead of an
       empty dashboard. Graceful no-op if the Workbench isn't loaded.
     • No payload/form change.

   ════════════ prior ════════════
   ta-asf-v1.3.16.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.16.css

   ────────────────────────────────────────────────────────────
   v1.3.16 — URL conditioner (normalize-on-blur)
     • Fixes the BundleValidationError "Invalid URL" crash: a bare
       domain ("yahoo.com") in any URL field rejected by Webflow's
       Link field and rolled back the Scenario 104 create.
     • On blur (focusout, which bubbles → works with delegation) any
       URL-type field is normalized:
         non-empty + no scheme  → prepend "https://"
         existing http(s)://    → left untouched (no forced upgrade)
         other protocols        → left untouched (mailto:, tel:)
         empty                  → left empty
     • Visible correction (operator sees the fixed value) per Option-1.
       ASF-side only; no Scenario 104 backstop (by decision).
     • Covers all asset types: ctaUrl, videoUrl, audioUrl, bannerAdLink,
       sidebarAdLink, splashAdLink, redirectLink, lbpPhotoLink,
       propertyLink, eventRedirectLink, website/customerWebsite, plus
       the new-customer sub-screen website field.
     • Re-runs handleFieldEdit on the corrected value so dirty-state /
       changed-border tracking stays accurate.

   ════════════ prior ════════════
   ta-asf-v1.3.15.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.15.css

   ────────────────────────────────────────────────────────────
   v1.3.15 — Inline image MEDIA-ids in create payload (Route 4 feed)
     • Adds extractInlineMediaIds(html): pulls every data-media-id
       out of the RTE body HTML (de-duped, order-preserving) and
       sends it as fields.inlineMediaIds[] in the Article create
       payload. This is the source array for Scenario 104's new
       Route 4 (inline iterator), which flips each inline MEDIA to
       In Use, stamps component-role = Interior Image, and appends
       it to article.media-items (forward link). Closes GAP B
       (104 had no route that processed body-embedded images).
     • Client-side extraction by design — ASF already holds the body
       HTML in S; reliable vs. Make regex over the HTML string.
     • Helper is module-level for reuse by Ad/RE/Event commit paths
       (inline images apply across asset types).
     • No render/UI change.

   ════════════ prior ════════════
   ta-asf-v1.3.14.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.14.css

   ────────────────────────────────────────────────────────────
   v1.3.14 — Swipe / back-navigation guard (no more lost drafts)
     • Fixes: an inadvertent horizontal trackpad swipe (or the
       browser Back gesture) while the ASF overlay is open was
       being read as history back-navigation — the overlay
       unmounted and dropped the operator to the Dashboard,
       silently discarding all in-progress form work.
     • Two-layer prevention (the work is never lost; the gesture
       simply cannot leave the form):
         1. CSS — overscroll-behavior: contain on .ta-asf so the
            swipe is contained to the overlay instead of bubbling
            to browser back-nav (handles Chrome/Edge/most).
         2. JS history guard — on open() we push a trap state; a
            popstate (Back gesture/button) while open re-pushes the
            trap instead of leaving. SILENT by design — the swipe
            was involuntary, so it is simply ignored; no confirm
            dialog. Guard removed cleanly on close() (trap state
            popped if still on top).
     • No payload, render, or form-logic changes. Pure navigation
       hardening. Addresses §10.11 "lost work on accidental input"
       failure mode.

   ════════════ prior ════════════
   ta-asf-v1.3.13.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.13.css

   ────────────────────────────────────────────────────────────
   v1.3.13 — Splash MEDIA role wired into pickerRoleMap
     • pickerRoleMap gains 'splash-image' → 'splashAd' so the
       edit-mode attachComponent / detachComponent flow resolves
       the correct componentRole hash for splash MEDIA. Create-mode
       splash (the new v1.3.12 zone) already worked without it
       because the picker writes state directly via
       setSplashImageFromMedia. This closes the future edit path.
     • TA_CONFIG dependency documented inline:
         optionIds.componentRole.splashAd = 'd0a50aedaa743405138edb9ad52dfd7d'
       (MEDIA · Component Role · Splash Ad option value)
     • No payload or render changes from v1.3.12.

   ════════════ prior ════════════
   ta-asf-v1.3.12.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.12.css

   ────────────────────────────────────────────────────────────
   v1.3.12 — Semantic payload keys + Splash Ad slot
     • Per-asset payload keys are now semantic (no more main/og
       force-fit for non-articles):
         Article  unchanged   mainImage* + ogImage*
         Event    → eventImage* (one image; ogImage* keys dropped)
         RE       → listingImage*
         Ad       → bannerImage* + sidebarImage* + splashImage*
     • Splash Ad slot added (700x700). New AD-form image zone
       below Sidebar, splashAdLink override, attach/replace/preview
       actions, picker dispatch for 'splash' mode.
     • New setter setSplashImageFromMedia mirrors setMain/OgImage
       semantics — writes S.article.splashImageSrc + .splashImageMediaId.
     • blankADS gains splashImageMediaId / Src / Alt + splashAdLink.
     • conditionEventImage: dropped setOgImageFromMedia call
       (events now carry one image only, not a dual main+og write).
     • Internal S.article keys for Event/RE/Ad-banner/Ad-sidebar
       remain on generic mainImageSrc / mainImageMediaId / ogImageSrc /
       ogImageMediaId — the rename lives in the commit-payload layer
       so the picker, setters, and dirty-tracking pipeline stay
       single-path. Splash is the only slot with a brand-new
       internal key (splashImageSrc / splashImageMediaId).

     Dependency:  TA_CONFIG.optionIds.componentRole.splashAd hash
     (Designer: MEDIA → Component Role → add 'Splash Ad' option,
      grab the new hash, wire into TA_CONFIG). Until that's added,
     picker filtering for splash MEDIA falls back to the unfiltered
     list — same behavior as banner/sidebar today.

     Make Scen 104 must be updated in parallel — Event/Ad/RE mapper
     formulas read renamed payload keys (eventImage*, bannerImage*,
     sidebarImage*, splashImage*, listingImage*). See companion
     mapping-delta doc.

   ════════════ prior ════════════
   ta-asf-v1.3.11.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.11.css

   ────────────────────────────────────────────────────────────
   v1.3.11 — Event form: venue address SPLIT (EVENTS rearch)
     • EVENTS rebuilt: Venue Name + Venue Room + Venue Street
       Address + Venue City + Venue State + Venue ZIP (replacing
       combined Venue Address). Event Start/End are now Date/Time
       fields combined in Make.
     • ASF: dropped eventVenueAddress; added eventVenueRoom,
       eventVenueStreetAddress, eventVenueCity, eventVenueState,
       eventVenueZip. eventLocation key kept stable (label still
       "Venue Name"). Worker returns the same 6 keys.
     • Venue block: [Name | Room] / [Street] / [City | State | ZIP]
       via new grid classes asf-ev-grid-2-1 and asf-ev-grid-2-1-1.

   ════════════ prior ════════════
   ta-asf-v1.3.10.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.10.css

   ────────────────────────────────────────────────────────────
   v1.3.10 — Event auto-fill: condition the picked image (live)
     • "Condition & use" is now wired (was inert). Click → POST
       { remoteImageUrl, fileName, taItemId, componentRole,
         componentRoleHash } to TA_CONFIG.makeConditioner (the new
       Scenario B remote-URL route). On { success, mediaItemId,
       uploadcareUrl } it sets the result as BOTH the Main image and
       the OG image (events reuse one image), clears the candidate
       grid, and toasts. Spinner + disable while in flight.

   ════════════ prior ════════════
   ta-asf-v1.3.9.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.9.css

   ────────────────────────────────────────────────────────────
   v1.3.9 — Event auto-fill: image PICK-LIST (was single image)
     • The extract-event worker now returns images[] (every
       candidate on the page, best-guess first) instead of one
       URL — the single-image return kept surfacing the logo and
       missing the actual event photo.
     • renderEventFoundImage now renders a thumbnail grid of all
       candidates; click to select. Selection drives S.autoFill.image
       (defaults to the first). New action: event-pick-image.

   ════════════ prior ════════════
   ta-asf-v1.3.8.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.8.css

   ────────────────────────────────────────────────────────────
   v1.3.8 — Event form: auto-fill from URL
     • New URL bar at the top of the Create Event form. Paste an
       event page URL → "Fetch & fill" POSTs { url } to
       TA_CONFIG.makeExtractEvent (the /extract-event Cloudflare
       worker), which reads the page (JSON-LD Event → OG/meta →
       text) via Claude and returns event fields.
     • Returned values are written to S.article (NOT dirtyFields,
       so no gold styling) and each is marked in S.autoFill.fields;
       renderField/renderEventDescription show a small "auto-filled"
       tag per populated field. Operator reviews/edits, then Saves —
       nothing auto-submits.
     • Any page image is rendered in a preview tile. The
       "Condition & use" button is intentionally inert until the
       Scenario B remote-URL ingest route exists.
     • Dead-air rule honored: Fetch&fill disables + shows a spinner
       + "Reading…" while in flight; success/error toast on return.

   ════════════ prior ════════════
   ta-asf-v1.3.7.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Companion stylesheet: ta-asf-v1.3.7.css

   ────────────────────────────────────────────────────────────
   v1.3.7 — Event form: Venue Name + Venue Address
     • The Event "Location" field is relabeled "Venue Name" (key
       unchanged: eventLocation → still writes the EVENTS
       event-location field; no Make/Webflow churn).
     • New field "Venue Address (Street, City)" (key
       eventVenueAddress) added beside it; sent in the create
       payload as fields.eventVenueAddress. NOTE: persistence
       needs a matching EVENTS field + a mapping in Scenario 104
       event modules [210]/[238] — see handoff.
     • Required-field toast updated to "Venue name is required".

   ════════════ prior ════════════
   ta-asf-v1.3.6.js
   INBXIFY TA Studio — ASF (Asset Submission Form)
   Multi-asset create surface. Fullscreen overlay invoked via
   window.InbxASF.open({ mode, assetType, articleId, ... })

   Companion stylesheet: ta-asf-v1.3.6.css

   ────────────────────────────────────────────────────────────
   v1.3.6 — Non-article creates now reach Make + no Scenario G in create mode
     • BLOCKER FIX (pre-existing): curVal() was defined only inside
       commitCreateArticle. commitCreateRE / commitCreateEV /
       commitCreateADS all call curVal() — so they threw
       "ReferenceError: curVal is not defined" at their first
       validation line and never POSTed to Scenario 104. Result:
       Event / RE / Ad ASFs silently failed to trigger Make.
       Fixed by promoting curVal() to module scope (identical impl;
       sits next to curValRead). Article path unchanged (its local
       copy still shadows harmlessly).
     • 500 FIX: fireAttachMedia() posted attachComponent to Scenario G
       with articleItemId = S.article.id even in CREATE mode, where no
       article exists yet → HTTP 500 on every main/OG pick. In create
       mode it now sets local state only (setMain/setOgImageFromMedia)
       and returns; persistence is deferred to Scenario 104's MEDIA
       flip on create. Edit-mode attach via Scenario G unchanged.

   ────────────────────────────────────────────────────────────
   v1.3.5 — Character counters + raw Uploadcare URL hygiene
     • Counter UI on Sub-title (60) and Banner Statement (30):
       live count under the input, neutral until 80% of limit,
       gold "near" at 85%+, red "at" at 100% (maxlength also
       caps the input so paste can't exceed). Uses CFG.limits
       values that were already defined; no new constants.
       Helper renderCharCounter(field) emits the markup;
       onDelegatedInput updates the matching counter sibling
       after handleFieldEdit, for ANY field in CFG.limits — so
       teaser / shortSummary / title get the same treatment
       automatically as soon as they're switched on in render.
     • stripUcTransforms(url) helper applied at every entry
       point that writes a Uploadcare URL into S.article.mainImageSrc
       or .ogImageSrc — DOM hydrate, bundle prefill resolver,
       picker setMain/setOg, Uploadcare upload callback. The
       payload now carries the raw {cdn}/{uuid}/ form; Make
       SetVars 52/62/229/230 own the per-surface transform.
       Eliminates the chained-transform soft-share-card issue
       reported in the OG debug.

   ────────────────────────────────────────────────────────────
   v1.3.4 — Close ASF on save / create success
     • UX: after Save Draft (edit mode) or any create commit
       (Article / RE / Event / Ad), the ASF auto-closes once the
       green success toast fires. Error paths keep the panel open
       so the operator can correct and retry.
     • Implementation: setTimeout(publicClose, 350) added at the
       tail of each .then success branch in commitSaveDraft,
       commitCreateArticle, commitCreateRE, commitCreateEV,
       commitCreateADS. 350ms gives the toast a beat of visual
       presence before the panel unmounts; toast container is
       global so the toast itself continues to display after close.
     • .catch paths unchanged — error keeps ASF open as before.

   ────────────────────────────────────────────────────────────
   v1.2.8 — Inline image insert respects the cursor
     • Bug: inline insert honored size/align but dropped the figure at
       the TOP of the body, not at the cursor. Root cause: the picker is
       a separate sidebar, so opening it blurs Trix and its selection
       collapses; insertImageIntoBody then inserted at the collapsed
       range. (ta-rte avoids this — its insert fires from the in-editor
       toolbar, so focus never leaves.)
     • Fix: openSidebarPickerForMode captures editor.getSelectedRange()
       on inline open (S.inlinePicker.savedRange); insertImageIntoBody
       restores it via editor.setSelectedRange() before inserting.
       Purely additive — falls back to prior behavior if capture fails.
     • Companion CSS bumped to v1.2.8 (content unchanged) to satisfy the
       exact-version self-loader.

   ────────────────────────────────────────────────────────────
   v1.2.6 — Ad-create customer-first gate + Ad-name appendage
     • Create → Ad now opens a focused GATE first (renderAdGate):
       choose an existing advertiser (Continue → hydrates the form
       via prefillAdFromCustomer) or start a new customer (disabled
       until the create-customer route lands). Wired through
       S.adGateOpen (set in publicOpen for ad+create with no customer)
       + render() branch + gate-continue / gate-new-customer actions.
     • Ad name is now "<Customer Name> (Ads)" — the appendage
       distinguishes the Ad record name from the Customer name. Set
       on every customer pick (gate Continue + sidebar ref-pick).

   ────────────────────────────────────────────────────────────
   v1.2.5 — Ad ⟵ Customer full prefill + locked name + headline fix
     • Picking the advertiser now hydrates the WHOLE ad form from the
       Customer record: prefillAdFromCustomer() copies every mapped
       field off the .customers-wrapper dataset (authoritative key map
       CUSTOMER_PREFILL_MAP, confirmed from Designer bindings; hyphenated
       keys txa-1..6 / address-2 via bracket access) onto S.article.
       New read-only renderAdCustomerProfile() block shows the Local
       Business Profile (tagline, address, contact, socials, services,
       logo initials, status) in place of the old placeholder note. The
       sidebar Default Redirect URL + the Default Art Ad reference now
       show their real values. Customer fields are display-only — they
       live on the Customer record and are NOT written back by the ad.
     • Ad name is now LOCKED: rendered as a read-only headline equal to
       the picked customer (no longer an editable input). Removed the
       seed-if-empty logic; prefill always sets it.
     • RE / EV name headline: hardened the input rule specificity (CSS)
       so the header styling reliably wins over the base .asf-input.

   ────────────────────────────────────────────────────────────
   v1.2.4 — name headlines + Ad name field
     • All four variant name fields now render as headers (Fraunces,
       bold, teal, large): Article's .asf-title-headline and the
       .asf-re-headline input (RE address / EV event name / the new
       Ad name) share the look. (CSS only for the three input ones.)
     • AD variant gains an adName field (→ ad-name) as the headline
       at the top of the form, auto-filled from the customer on pick
       (convention: ad name = customer name; it can't be a dynamic
       field, so it's a seeded-but-editable typed value). Mapped in
       commitCreateADS; auto-fill wired into fireUpdateRef's create
       branch.

   ────────────────────────────────────────────────────────────
   v1.2.3 — AD variant + prefilledMediaIds body resolver
     1) AD (ADS) variant — the advertiser's standing creative
        library on one record: four optional sections (Banner,
        Sidebar, The Find Curated Text Ad, Local Business Profile),
        create-only. Banner reuses main-image keys ('main' picker),
        Sidebar reuses og-image keys ('og' picker); a lightweight
        Trix (asf-lbp-rich-*) backs LBP Rich Text. The LBP profile
        lives on the CUSTOMER record (read-only here) — the ad
        carries only lbp-photo-link / lbp-teaser-text / lbp-rich-
        text. Redirect for every section defaults to the Customer's
        Business Website (shown in the sidebar, "from Customer
        record"); each section link overrides it. Per-section product
        derived by section type (HC-AD-1). Phase-5 upsert/archive/
        status still deferred.
        New: blankADS, renderADSImageZone, renderADSMain,
        renderADSSide, renderADSStatusLine, commitCreateADS,
        renderLbpRichText / initLbpTrix / onLbpRichChange.
        Wired: context-bar label, renderMainForType / renderSide-
        ForType, action-bar label, commitSaveDraft dispatch,
        publicOpen assetType + blank select, render() init hook.
     2) prefilledMediaIds resolver (TD-196 / WLN-113) — the Bundles
        cascade opens ASF with { mode:'create', assetType,
        prefilledMediaIds }; <=1.2.2 ignored them, so a bundle's body
        never populated. Now resolved by MEDIA-TYPE (not the always-
        empty component-role): Text → bodyHtml (→ post-body +
        post-body-html via the create payload), Image → main then OG.
        Reads html-content from .cm-media-html; routes through
        applyPrefill (set + dirty). No ta-bundles change needed.
        Persistence to both body fields still depends on the
        Scenario 104 article-route fix (TD-197).

   ────────────────────────────────────────────────────────────
   v1.2.2 — EV second image promoted to a real Social / OG image
     Product decision (Jeff): events need a promotable, OG-ready
     social image. So EV's second image is no longer a "flyer aliased
     onto OG keys" — it IS the OG/social image. This makes the
     ogImage* keys semantically correct (no aliasing, no trap) and
     gives EV the exact same hero + OG image model as the Article
     variant. All three latent costs from the v1.2.1 reuse note are
     gone: the keys mean what they say, EV edit-mode hydration won't
     need an assetType branch for OG, and there's no "spent slot."

     Changes (EV only; Article + RE untouched):
       • renderEVImageZones — second zone relabeled "Social / OG
         image" (was "Event flyer"); adds a "Use event image as OG"
         convenience (set-og-from-main) when a hero exists and no OG
         is set yet, so publishers can promote with one click.
       • commitCreateEV — payload now sends ogImageMediaId/ogImageSrc
         (OG-semantic) instead of eventFlyer*. Scenario 104's event
         route maps these to the EVENTS OG field.
       • Picker header in EV 'og' mode → "Pick social / OG image".
       • blankEV — comment corrected (og keys hold the OG image).

     NOTE — end-to-end persistence still requires the Scenario 104
     EVENT route (queued Make work). The form is clean and ready;
     the image won't save until that route exists and wires the
     OG + hero fields (same blueprint pass that fixes the Article
     route's known image drop).

   ────────────────────────────────────────────────────────────
   v1.2.1 — Event (EV) variant
     Third asset variant on the v1.2.0 branching infra. open() now
     accepts assetType:'event'. Article + Real Estate paths are
     byte-for-byte unchanged. All shared infrastructure reused:
     overlay shell, fixed action bar, sidebar MEDIA picker,
     Uploadcare upload, self-loading CSS, field/dirty/commit plumbing.

     New for EV:
       • blankEV() — Event field bag (eventName, eventDescription
         [rich text], eventLocation, eventStartDate/EndDate,
         eventStartTime/EndTime, eventRedirectLink). Reuses the
         generic mainImage* keys for the Event Image (hero) and the
         ogImage* keys for the Event Flyer, so the existing 'main'
         and 'og' picker modes work with no new picker plumbing.
       • renderEVMain — event name headline + rich-text description
         + location/redirect grid + 2×2 date/time grid + two image
         zones (Event Image via 'main' mode, Event Flyer via 'og').
       • renderEVSide — Customer (sponsor, optional) ref, newsletter
         scheduling (reused), availability, identifiers, status line.
       • renderEventDescription + initEventTrix + onEventDescChange —
         a SEPARATE, lightweight Trix instance bound to
         eventDescription (id asf-ev-desc-*). NO image toolbar
         buttons (plain rich text). Reuses the shared Trix loader.
         Article body Trix (.asf-trix-editor) is untouched —
         distinct selector means initInlineTrix is a no-op in EV
         mode and initEventTrix is a no-op in Article mode.
       • renderEVImageZones — two zones (Event Image + Event Flyer),
         modeled on renderREImageZone, reusing the 'main'/'og'
         picker modes + attach actions.
       • renderDateTimeField via renderField gaining an optional
         `type` ('date' | 'time' | 'text', default 'text') — a
         backward-compatible 1-field extension.
       • Picker header label is asset-aware in EV mode ('main' →
         "Pick event image", 'og' → "Pick event flyer").
       • commitCreateEV — POSTs assetType:'event' to Scenario 104.
         commitSaveDraft dispatches to it in create mode. The
         payload maps ogImage* → eventFlyer* (semantic names) so
         Scenario 104 sees flyer fields, not OG fields.

     EV omits the Article-only machinery (RTP panel, co-writers,
     teaser/OG-social-preview, body image-insert toolbar). RE/EV/ADS
     remain create-only (no edit hydration yet).

   ────────────────────────────────────────────────────────────
   v1.2.0 — assetType branching + Real Estate (RE) variant
     The ASF is no longer Article-only. open() now accepts an
     `assetType` ('article' | 'realestate'; 'event' | 'ad' next),
     and the render tree dispatches by it. ALL shared infrastructure
     is reused untouched: the overlay shell, fixed action bar,
     sidebar MEDIA picker, Uploadcare upload, self-loading CSS,
     and the field/dirty/commit plumbing.

     New for RE:
       • S.assetType (default 'article'); set from params.assetType.
       • blankRE() — RE field bag, TA/title seeded from TA_CONFIG,
         reusing the generic S.article record + S.dirtyFields
         (field-keyed dirty tracking is asset-agnostic).
       • renderMainForType / renderSideForType — render() dispatchers.
         Article path is byte-for-byte unchanged.
       • renderREMain — property identity (address, MLS#, listing
         status, asking price, features) + Property Image (reuses
         the 'main' picker mode + mainImageSrc/Alt keys, no OG) +
         property link.
       • renderRESide — Customer (agent/broker) ref, newsletter
         scheduling (reused), availability status, identifiers.
       • renderSelect() — small option-dropdown primitive (RE
         listing status, availability), mirrors the existing
         .asf-select markup used for revenueType.
       • commitCreateRE — POSTs assetType:'realestate' to Scenario
         104 (TA_CONFIG.makeCreateAssets) with the RE field set.
         commitSaveDraft dispatches to it in create mode.

     RE intentionally omits the Article-only machinery: no RTP
     readiness tiles, no source-screenshot strip, no inline body
     RTE, no OG zone. It's a structured-data form + one image.

     NOTE: Field→Webflow-slug mapping (RE collection) is wired in
     the unified Scenario 104 blueprint, delivered after EV + ADS
     variants are built. The form just collects + POSTs the payload.

   v1.1.11 — Self-loading companion CSS (resilience fix)
     Root cause of the 2026-05-21 "Create no longer opens ASF"
     report: the overlay was mounting fine (open() returned true,
     .ta-asf in the DOM, both renders completing) but was INVISIBLE
     because the head's ta-asf CSS <link> wasn't loading — the JS
     reference had been bumped to a new version while the CSS link
     stayed stale / 404'd. With no ASF CSS, .asf-overlay loses
     position:fixed + the teal backdrop + z-index:10000, so the
     fully-mounted form renders as unstyled inline content nobody
     can see.

     Fix — the JS now guarantees its own stylesheet, the same way
     it already self-loads Trix from CDN:
       • OWN_SCRIPT_SRC: captured at load via document.currentScript
         (with a script-tag scan fallback). This is the URL the JS
         was actually loaded from.
       • CSS URL is derived by swapping `.js`→`.css` on that URL
         (query string preserved), so it always matches the JS's
         own version/host/path. ta-asf-v1.1.11.js → ta-asf-v1.1.11.css.
       • ensureStylesLoaded(): if no <link> for that exact URL is
         present AND no ASF CSS is currently applied (probe reads
         a hidden .asf-overlay's computed z-index === '10000'),
         it injects the stylesheet and re-renders on load.
       • Called at module init (preloads on page load, before the
         user clicks Create) and again in mount() as a backstop.
         Idempotent; the data-asf-autocss link + exact-href check
         prevent double-loading.

     This makes the JS/CSS pair self-healing: a stale or missing
     CSS <link> in the Webflow head can no longer leave the
     overlay invisible. (Best practice is still to ship the CSS
     link correctly; this is a safety net, not a license to skip
     it — the head link loads faster than the JS-injected one.)

     No behavioral change to the form itself. CSS file carries
     only a version/header bump so the derived URL resolves.

   v1.1.10 — Pairing bump (inline image picker fixed top-right · CSS)
     CSS-only release: the inline image picker is now fixed to the
     top-right of the viewport (ta-asf-v1.1.10.css) so it stays in
     reach when you've scrolled deep into the body. No JS behavior
     change — version bumped only to keep the JS/CSS pair aligned
     per the file-version discipline.

   v1.1.9 — Fixed action bar + growing body + toolbar image buttons
     Three fixes from Jeff's 2026-05-21 live-test feedback:

     1) Action bar fixed at bottom of viewport.
        renderActionBar() is now emitted as a sibling of
        .asf-shell (top-level), not inside renderMain(). CSS
        pins it position:fixed at the viewport bottom, centered
        to the 1480px panel width. .asf-main + .asf-side get
        bottom padding so content clears the fixed bar.

     2) Body editor grows vertically; whole overlay scrolls.
        Removed the Trix editor's max-height:60vh + overflow-y:auto
        (CSS) so the editor expands with content and the
        .asf-overlay (already overflow-y:auto) is the single
        scroll surface — top-to-bottom scrolling approximates the
        published reading experience instead of an inner
        scrollbox.

     3) Inline image + upload buttons moved INTO the Trix toolbar,
        on the same row as the bullet / number list icons —
        matching the original ASF (InbxRTE) layout that Chunk 2's
        raw-Trix switch had lost. Implementation mirrors
        ta-rte v1.1.24's toolbar customization:
          • customizeTrixToolbar() runs on trix-initialize (and a
            setTimeout backstop). Idempotent.
          • Removes Trix's file-tools group (we have our own image
            insertion).
          • Appends two buttons to the text-tools group:
              "⊕ Image"  → openSidebarPickerForMode('inline')
                           (gold-tinted, .asf-img-insert-btn)
              "⬆ Upload" → file picker → Uploadcare → inserts the
                           uploaded image into the body immediately
                           using the Uploadcare URL, then Scenario B
                           conditions it into MEDIA in the background
                           (teal, .asf-img-upload-btn)
        The separate .asf-trix-footer insert button is removed;
        the footer now shows only the character counter.

        Upload flow extension: fireUpload() + onFileInputChange()
        gained a `target` param ('inline-body'). When set, the
        uploaded image is inserted into the body via
        insertImageIntoBody() right after the Uploadcare UUID
        resolves — no wait on Scenario B, no full re-render.

   v1.1.8 — Inline image size + alignment (RTE parity)
     Restores the Left/Center/Right alignment and 33/50/75/100%
     size controls that exist in ta-rte's image insert flow.
     Chunk 3 (v1.1.3) used a plain Trix image attachment, which
     lost these — the inserted image had no size/align metadata.

     This version matches ta-rte v1.1.24's model EXACTLY so the
     two editing paths (ASF inline create-mode editor + the
     fullscreen RTE) produce identical body HTML:

       Inserted markup (Trix HTML content attachment):
         <figure class="rte-inserted-image"
                 data-img-size="small|medium|large|full"
                 data-img-align="left|center|right"
                 style="max-width:X%;margin-left:Y;margin-right:Z;">
           <img src="<bare url>" alt="…"
                data-media-id="…" data-component-role="…">
           <figcaption>…</figcaption>   (optional)
         </figure>

       Size map (IMG_SIZE_PCT, copied from RTE verbatim):
         small=33%  medium=50%  large=75%  full=100%
       Align map (IMG_ALIGN_CSS, copied from RTE verbatim):
         left   → margin-left:0;margin-right:auto;
         center → margin-left:auto;margin-right:auto;
         right  → margin-left:auto;margin-right:0;
       Full size disables alignment (100% width can't be aligned)
       — align strip greys out, matching RTE behavior.

     Key implementation change — insertImageIntoBody now uses:
         new Trix.Attachment({ content: figureHTML })
     (an HTML content attachment, preserves the figure wrapper)
     INSTEAD of v1.1.3's
         new Trix.Attachment({ url, contentType, … })
     (a plain image attachment, no wrapper / no size/align).

     Picker UI (inline mode only): a control strip below the
     tabs with Size (33/50/75/100%) + Align (◀ ■ ▶) buttons.
     Selections persist in S.inlinePicker.imgSize / .imgAlign
     (defaults large / center). Clicking a thumbnail inserts
     with the currently-selected size + align. Main and OG
     picker modes don't show this strip (size/align are only
     meaningful for in-body images).

     Image URL: inserted BARE (no JS-side transform), matching
     the RTE. Component-role-specific transforms are applied
     downstream at render / conditioning time. (The picker
     THUMBNAILS still use the v1.1.7 small preview transform —
     that's display-only, doesn't affect the inserted src.)

     CSS partner adds the figure.rte-inserted-image rendering
     rules scoped to .asf-trix-editor so the WYSIWYG matches
     production. NOTE: the article/newsletter RENDER pages also
     need the (unscoped) figure.rte-inserted-image rules — see
     ta-rte v1.1.24 header "Saved HTML CSS block" — those are
     a page-level concern, not ASF's.

   v1.1.7 — Uploadcare image transforms for main / OG / picker thumbs
     Renders accurate previews so the publisher sees what the
     image will actually look like when emailed or shared, not
     just the raw upload.

     Three new transform helpers (all idempotent on non-Uploadcare
     URLs — those pass through unchanged):

       mainImageDisplayUrl(url)
         → -/scale_crop/1200x1200/smart_faces/-/format/jpeg
           /-/quality/better/
         Per Jeff's 2026-05-21 spec: main images are SQUARE.
         smart_faces keeps faces in-frame on automatic crops.
         Applied to .asf-mainog-img (main image zone thumbnail).

       ogImageDisplayUrl(url)
         → -/scale_crop/2400x1260/smart_faces/-/format/jpeg
           /-/quality/better/
         Open Graph spec aspect (2400x1260 ≈ 1.91:1). Applied to
         .asf-mainog-og-img (social preview composition).

       pickerThumbUrl(url)
         → -/preview/240x240/-/format/auto/
         Small, fast-loading thumbnails for the sidebar picker
         grid. Without this, the picker tries to load every
         MEDIA item's full-resolution original — slow and
         bandwidth-heavy for a 50-image library.

     URL handling:
       • isUploadcareUrl(url) — host substring match against
         ucarecdn.com OR ucarecd.net (INBXIFY's CDN alias).
       • stripUploadcareTransforms(url) — splits on '/-/' so we
         never double-apply if the URL already has transforms.
       • applyUploadcareTransform(url, transform) — composer.
       • Non-Uploadcare URLs (fixtures, externals, fallbacks)
         pass through unchanged — no broken renders if the
         upstream isn't Uploadcare.

     CSS partner:
       • .asf-mainog-img aspect-ratio 16/10 → 1/1 (square per
         spec). The OG zone stays 2400/1260 ≈ 1.91/1.

     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     HARDCODING TRACKER · HC-16-A (Image transformation defaults)
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     The three transform strings above are HARDCODED in this
     file (CFG.transforms.main / .og / .pickerThumb). Architecture
     question raised by Jeff 2026-05-21: where should these
     actually live?

       Options considered:
       (A) Article field — current state for OG transform.
           Per-article flexibility, but duplication across
           articles + inconsistency across a publication.
       (B) MEDIA field — tie transform to the image itself.
           Less duplication if image is reused; but same
           image used differently in different contexts can't
           have different crops.
       (C) TA-level default + Article override (RECOMMENDED).
           Set once per publication, override per article when
           needed. Single source of truth + flexibility.
       (D) Hardcode in JS (current solution in v1.1.7).
           Zero schema work; not per-publisher.

       Recommendation = (C). To resolve HC-16-A:
         1. Add fields to Titles-Admin collection:
              ta-default-og-transform   (text, optional)
              ta-default-main-transform (text, optional)
         2. ASF reads in priority order:
              article-specific field > TA default > CFG default
         3. Field-slug wire-up is a one-line per surface in
            mainImageDisplayUrl + ogImageDisplayUrl; defer
            until Jeff confirms field slugs.
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   v1.1.6 — Critical hot-fix · action.getAttribute → el.getAttribute
     Bug: every v1.1.0+ action handler that needed to read a
     companion data attribute was written as

         action.getAttribute('data-asf-…')

     But handleAction's signature is (action, el, e) where
     `action` is the STRING action name pulled from
     data-asf-action — NOT the element. Calling .getAttribute
     on a string throws TypeError, which the delegated handler
     swallows. The action silently no-ops.

     Affected (all silently broken since v1.1.0–v1.1.5):
       set-article-type        (segmented control — never switched)
       picker-set-tab          (Available/Attached tabs — never switched)
       picker-toggle-bundle    (bundle carets — never expanded)
       picker-insert-image     (thumbnail clicks — never inserted /
                                attached to main / attached to OG)

     The last one is what Jeff saw: thumbnails visible in the
     picker but no way to attach to main. Same root cause
     across all four.

     Fix: changed `action.getAttribute(…)` → `el.getAttribute(…)`
     in all four cases. No other behavior change.

     Lesson noted: in this codebase's delegated handler convention
     `action` is always the string name and `el` is the element.
     Future handlers must use `el.getAttribute` for any companion
     data attributes.

     Also in this release:
       • Picker thumbnail grid: 4 columns → 3 columns. Aspect ratio
         stays 1:1 (already via aspect-ratio:1/1 on the img).

   v1.1.5 — Unified sidebar picker + lenient filters + diagnostic
     Three deltas, all addressing Jeff's live-test feedback on
     v1.1.4: "I am not seeing any images in either Main or
     Inline. What is the source of the image library that is
     shown and what filters are in use? The main image selector
     should use the same sidebar concept as the inline."

     A) Main + OG picker now uses the same sidebar swap as the
        inline picker (no more separate modal). Sidebar picker
        gains a `mode` dimension:

          S.inlinePicker.mode = 'inline' | 'main' | 'og'

        Header label + thumbnail-click behavior change per mode:
          inline → "Insert inline image" → insertImageIntoBody()
          main   → "Pick main image"     → setMainImageFromMedia()
          og     → "Pick OG image"       → setOgImageFromMedia()

        Action rewires (previously fired pickerOpenMedia which
        triggered the legacy modal):
          attach-main-from-media  → openSidebarPickerForMode('main')
          replace-main-image      → same
          attach-og-from-media    → openSidebarPickerForMode('og')
            (new — wired to a "Pick OG image" button in the OG
            zone for when the publisher wants a dedicated OG
            different from the main)
          attach-inline / insert-inline / replace-inline /
            view-inline → still legacy modal for now, but those
            buttons are no longer surfaced in the v1.1.x UI
            (inline images go through the body editor picker)

     B) Source = same as before. Sidebar picker reads from
        document.querySelectorAll('.media-wrapper[data-item]')
        — the same hidden Webflow collection list rendered on
        the T-A page that the Components tab uses. NO article
        filter (works in create mode where there is no article
        yet). NO publisher filter — the collection list itself
        is already scoped to the current T-A's MEDIA at the
        Webflow CMS level.

        Filters applied:
          mediaType — case-insensitive contains 'image' OR
                      (empty AND imageUrl present). Was strict
                      `=== 'image'` in v1.1.4; tightness was
                      rejecting records whose data-media-type
                      came back as 'Image', 'image/jpeg', etc.
          status    — matches TA_CONFIG.optionIds.mediaStatus
                      hash OR display label, case-insensitive.
                      Tab determines which status is required
                      (Available = default; Attached = secondary
                      tab for re-using images across articles).

     C) Diagnostic logging. On every picker open, console logs
        a compact summary of what the picker sees:
          [picker · diag] .media-wrapper count = N
          [picker · diag] image-type after filter = N
          [picker · diag] tab=available count = N
          [picker · diag] tab=attached  count = N
          [picker · diag] first item raw dataset → {…}
        Paste this into the chat when the picker is empty and
        we can pinpoint whether it's a data-attribute issue or
        an actual empty MEDIA library for that T-A.

     Payload extension (create-mode save):
       commitCreateArticle now includes mainImageMediaId and
       ogImageMediaId in the createAsset payload when the user
       has picked images. Scenario 104 currently ignores these
       fields (HC-16 deferred), but they're plumbed end-to-end
       so the moment the scenario is extended, attach works.
       Until then, in-overlay preview reflects the pick but the
       saved article won't have the binding — flagged via a
       gold toast on save when picks are present.

     Preserved verbatim:
       • All Chunk 1–4 layout, body editor, Trix loader.
       • Legacy modal picker (renderPicker / pickerOpenMedia)
         retained for ref pickers (customer, product, ad).
         Just no longer called for media.
       • All field-render primitives.

   v1.1.4 — CHUNK 4 · Main + OG side-by-side · legacy prune (FINAL)
     Closes out the ASF v2 layout rebuild. Two deliverables:

     A) Main + OG side-by-side
        Replaces the legacy renderRow03() (full-width main image
        zone + inline images palette + full-width OG preview)
        with a compact 50/50 grid sitting in the main column,
        above the body editor. Each zone is its own card:

          Main image zone (left half):
            - Empty state: 📷 icon + "Click to attach main image"
              affordance. Clicking opens the existing MEDIA
              picker via attach-main-from-media action.
            - Attached state: thumbnail (4:3 letterboxed) +
              name caption + small action buttons:
                · Preview full (lightbox via preview-main-image)
                · Replace (re-opens picker via replace-main-image)
                · Use as OG (one-click copy via set-og-from-main)
            - Alt text input below thumbnail (required for RTP
              t1 main-image-alt). Same data-asf-field contract;
              dirty styling applies as on any other input.
            - Upload + Generate buttons retained as secondary
              affordances (upload-main / generate-main actions).

          OG zone (right half):
            - Social-share preview card showing how Facebook /
              LinkedIn / Slack will render the share: image on
              top, title + teaser + site URL stacked beneath.
            - Source caption ("dedicated OG image" / "main image
              fallback" / "none") so the publisher knows which
              image is actually serving the social share.
            - "Use main image" button (set-og-from-main) appears
              when main exists and OG doesn't have its own image.
            - No separate OG-picker for v1.1.4. Dedicated OG
              images come in a later pass; current contract is
              "OG falls back to main" which covers 95% of cases.

        Layout: .asf-mainog-grid is a 1fr / 1fr CSS grid with
        16px gap. Below ~720px main-column width the grid
        collapses to a single column (responsive).

     B) Legacy prune
        Removes the dead-code renderers preserved through
        Chunks 1–3 for diff-readability. File drops from ~5500
        to ~4600 lines. Functions deleted:

          renderTopbar               (replaced by renderContextBar)
          renderTitleBar             (folded into renderTitleHeadline)
          renderReadinessTile        (status → S8 status line)
          renderAssignmentTile       (newsletter → S2 sidebar)
          renderRTPPanel             (RTP panel obsolete; tally
                                      lives in S8 status line)
          renderRTPItem              (")
          renderRTPImagePips         (")
          renderPip                  (")
          renderRow01                (newsletter moved to S2)
          renderRowHeader            (no row headers in new layout)
          renderReadonlyInput        (unused after Row 01 removal)
          renderRow02                (identity fields moved to main
                                      column + sidebar)
          renderMetaSection          (")
          renderSectionIdentity      (")
          renderSectionPositioning   (")
          renderSectionNarrative     (")
          renderSectionPeople        (")
          renderSectionRefs          (")
          renderComingSoonOverlay    (article type segmented control
                                      handles photo-essay/video gating
                                      now; overlay obsolete)
          renderRow03                (replaced by renderMainOgZones)
          renderMainImageZone        (replaced by compact main zone)
          renderInlineImagesZone     (inline images go through the
                                      Trix picker in Chunk 3 now)
          renderOgBlock              (replaced by compact OG zone)
          renderRow04                (body extracted into
                                      renderMainBody/Legacy; the
                                      rest moved to sidebar)
          renderTechDrawer           (tech-drawer surface removed
                                      from new layout)
          renderFooter               (replaced by renderActionBar)

        Also removed:
          • edit-section case in onDelegatedClick (no edit-section
            trigger exists anywhere in v1.1.4 — sidebar uses
            cancel-section only)
          • All references to the deleted renderers' selectors
            in refresh helpers (already guarded behind qs returns
            in v1.1.0–v1.1.3, so removal is a clean prune)

     Preserved verbatim:
       • renderMainBodyLegacy() — still the EDIT-mode body path
         (inline Trix is create-mode only until HC-15 ships).
       • All field-render primitives (renderField, renderTextarea,
         renderSwitch, renderUnlockedRef, renderLockedRef).
       • All Chunk 1–3 layout + body editor + picker logic.
       • Picker modal (S.picker, renderPicker, ref-picker flow)
         used by main-image / OG / customer / product / ad
         pickers — untouched.

     ASF v1.1.x is now COMPLETE. Track A next: TD-187 (ASF Ad
     variant) per Studio-Master-Roadmap §12 sequence.

   v1.1.3 — CHUNK 3 · Inline image picker (sidebar swap state)
     Wires the "Insert inline image" toolbar button (stub since
     v1.1.1) to an actual picker. When the button fires, the
     right sidebar swaps from sections mode (S1–S8) to picker
     mode: full-height MEDIA library grouped by bundle, with
     Available (default) / Attached tabs.

     What ships in Chunk 3:

       • State addition — S.inlinePicker = {
             open:             false,
             tab:              'available',   // | 'attached'
             expandedBundles:  {},            // bundleId → true
             search:           ''
         }

       • Sidebar dispatcher — renderSide() now branches on
         S.inlinePicker.open:
           true  → renderInlinePicker()  (full sidebar swap)
           false → existing S1–S8 sections render
         The shell itself is unchanged; only the inner content
         of .asf-side flips. Visual continuity preserved.

       • renderInlinePicker() — three regions:
           1. Header: title "Insert inline image" + ✕ close
           2. Tab strip: Available (count) · Attached (count)
              + small search input (filters across all bundles
              in the active tab by media name + filename)
           3. Body: bundle list, each bundle a collapsible
              folder (▼/▶) with a thumbnail grid inside.
              Items with no bundleId → "Loose tray" section
              at the bottom, same expand/collapse mechanic.
              Empty state when filter has no hits.

       • Filter logic:
           - mediaType === 'image' only (text MEDIA never inline)
           - status = TA_CONFIG.optionIds.mediaStatus.available
             on Available tab; .attached on Attached tab
           - Free-text search matches name + originalFilename
             (case-insensitive substring)

       • Bundle grouping — reads all MEDIA from DOM (not just
         the article-scoped subset hydrateMedia returns). New
         helper hydrateAllMedia() walks every
         .media-wrapper[data-item] without article filter and
         pulls bundleId + bundleLabel.

       • Image insertion via insertImageIntoBody() — uses the
         Trix Attachment API when window.Trix.Attachment is
         present (canonical), falls back to editor.insertHTML
         when only the custom element is registered. After
         insert, the picker closes (sidebar returns to
         sections) so the publisher sees the image in context.

       • New action handlers wired into onDelegatedClick:
           open-inline-image-picker  → open + render
                                       (was a toast in v1.1.2)
           close-inline-picker       → close + render
           picker-set-tab            → switch tab + render
           picker-toggle-bundle      → expand/collapse one
                                       bundle, no full re-render
           picker-insert-image       → insertImageIntoBody +
                                       close picker

       • CSS additions in companion stylesheet:
           .asf-side.asf-side--picker  (different padding)
           .asf-picker-header (top bar)
           .asf-picker-tabs / .asf-picker-tab (+ .on)
           .asf-picker-search
           .asf-picker-bundles (scroll container)
           .asf-picker-bundle  (+ .collapsed)
           .asf-picker-bundle-head (clickable folder label)
           .asf-picker-thumbs (4-up grid)
           .asf-picker-thumb (+ :hover for inserting affordance)
           .asf-picker-empty (no-results state)
           .asf-picker-loose-divider

     Preserved verbatim:
       • All Chunk 1 + Chunk 2 layout, Trix loader, body editor
         logic — picker is additive only.
       • Existing .asf-pick-host modal (Main Image / OG image /
         Customer / Product / Ad pickers) remains its own surface
         and is unaffected. Picker swap is exclusively the inline-
         image-into-body flow.

     Known limitations:
       • Picker only meaningful in create mode (where Trix is
         inline). In edit mode the popout body editor doesn't
         consume the picker — clicking the Insert button is
         essentially a no-op there. Wired anyway for forward
         consistency; Chunk 4 + edit-mode-inline-Trix pass
         clean this up.
       • Image insertion uses Trix's attachment model; the
         saved HTML includes data-trix-attachment metadata.
         Webflow's rich-text rendering should preserve the
         resulting <figure><img> structure; if Webflow strips
         data-* attributes the image still renders, just
         without Trix-side editability after reload.

   v1.1.2 — Trix hot-fix: force-load Trix from CDN
     Symptom (v1.1.1 in live test): ASF detected
     window.Trix === undefined at render() time and fell back to
     the legacy popout button. Cause: ta-rte v1.1.24 loads Trix
     LAZILY — only when InbxRTE.openFullscreen() is called. The
     library isn't on the page at ASF open time even though the
     Transcriber "requires" it.

     Fix: ASF now loads Trix itself from CDN on first open. Two
     deltas:

       1. ensureTrixLoaded(callback) — checks for Trix via BOTH
          window.Trix AND customElements.get('trix-editor')
          (the custom element may register without exposing the
          global, depending on how the bundle is built). If
          neither is present, injects two tags into <head>:
            • <link> for trix.css (CDN-pinned to a known good
              version so the body editor styling stays stable)
            • <script> for trix.umd.min.js
          The script's onload re-invokes render() if ASF is still
          open, so the popout-button placeholder swaps live to the
          inline Trix editor without the user clicking anything.

       2. renderMainBody() now treats a not-yet-loaded Trix as a
          transient state, not a permanent fallback. It STILL
          renders the popout fallback during the brief load
          window so the form isn't broken — but it also fires
          ensureTrixLoaded() so the next render() flips to inline.

     Standing comment discipline (locked from this version forward):
     EVERY file ships with a fully-updated header reflecting:
       • current filename in the first comment line
       • current version on the VERSION constant
       • full v1.x.y changelog above the previous changelog,
         not just a delta entry sitting under a stale banner.
     Applies to JS and CSS equally. No "appended sections under
     v1.0.x banner" — the banner is the current version.

   v1.1.1 — CHUNK 2 · Inline body editor for create mode
     Replaces the legacy "Edit body" popout button in CREATE mode
     with an inline Trix editor sitting in the main column at the
     Transcriber Review & Edit position. Body content is editable
     in place — no font/styling discontinuity, no separate window.

     What ships in Chunk 2:
       • renderMainBody() — split path:
           CREATE mode → inline Trix editor with toolbar
                       + bodyComplete inline N/A toggle next to
                         the "Body" label
                       + "Insert inline image" toolbar button
                         (Chunk 3 wires to picker; Chunk 2 stubs
                         with a toast)
                       + 20,000-char visible-text cap (matches
                         Transcriber)
           EDIT mode  → unchanged. Legacy popout button via
                       launchBodyEditor() → Scenario G → page reload.
                       Inline Trix in edit mode would need a new
                       saveAsf endpoint (HC-15) wired to Scenario G,
                       which is out of Chunk 2 scope. Edit-mode
                       inline RTE comes in a later phase.
       • Trix lifecycle:
           - Mount created on render via initInlineTrix() (called
             from a post-render hook after S.overlay innerHTML
             is set).
           - Initial content seeded from S.article.bodyHtml on
             every render (incl. prefill.bodyHtml via applyPrefill).
           - trix-change event → updates BOTH S.article.bodyHtml
             AND S.dirtyFields.bodyHtml.
           - On render() teardown, the previous trix-editor
             element is replaced by innerHTML; the new instance
             initializes fresh from the hidden input's value.
             Cursor position is lost only when render() is
             triggered by a non-body action (sidebar toggle,
             segmented control, newsletter pick). Body editing
             itself does NOT trigger render() — only
             refreshFooter / refreshSectionHeads — so typing
             stays uninterrupted.
       • Insert inline image stub:
           Toolbar button labeled "Insert inline image" with
           data-asf-action="open-inline-image-picker". For
           Chunk 2 it shows a toast: "Picker comes in Chunk 3."
           Chunk 3 replaces the toast with the sidebar swap.

     Preserved verbatim:
       • Legacy launchBodyEditor() — still used by edit mode +
         retained for any caller that still triggers
         data-asf-action="launch-body-editor".
       • All v1.0.17 prefill / dirty / picker / save plumbing.
       • All v1.1.0 layout shell + sidebar logic.

   v1.1.0 — MAJOR · ASF v2 layout rebuild (Chunk 1 of 4)
     Foundation chunk. Replaces the multi-row vertical-stack layout
     with a two-column shell (75% main / 25% sidebar) and the
     Transcriber Review & Edit field order in the main column.

     What ships in Chunk 1:
       • Thin context bar at top (T-A name · ✕). Replaces the
         prominent v1.0.x topbar + title-bar + RTP panel.
       • Two-column .asf-shell grid (75% main / 25% sidebar).
       • Main column — Transcriber-order fields:
           T3   Title — in-place big-font headline (28px DM Sans
                bold), gold underline when dirty. No separate
                label/input box; the headline IS the editor.
           T4   Sub-title (with subtle inline N/A toggle next to label)
           T5   Writer name + Writer title (2-col row)
           T6   Co-writer name + Co-writer title (2-col row)
           T7   Teaser (400 char, counter)
           T8   Short summary (150 char, counter)
           T2   Source-screenshots strip — CONDITIONAL: rendered
                only when caller passes params.sourceImages
                (typically from Transcriber). Otherwise omitted.
                Lets the operator cross-reference parse against
                originals.
           MI/OG  Main + OG image zones — TEMPORARILY using legacy
                  renderRow03 surfaces; Chunk 4 replaces with
                  side-by-side 50/50.
           T9 (legacy) Body — TEMPORARILY keeps the v1.0.x
                "Edit Body" popout button; Chunk 2 replaces with
                inline RTE.
           T10  Issues banner — only rendered on validation
                failure (placeholder for v1.2 validation pass).
           T11  Action bar — Cancel + Save Draft.
       • Sidebar — S1–S8 in Jeff-locked order:
           S1   Article type (Std / Photo / Video segmented)
           S2   Scheduling — tentative newsletter, revenue type
           S3   Credits beyond writers — photographer, show
                photo credits switch
           S4   CTA & banner — banner statement (with inline N/A),
                button label, CTA text, CTA URL
           S5   References — customer / product / ad pickers
                (using existing renderUnlockedRef primitive)
           S6   Identifiers — print issue source
           S7   Video / audio URLs
           S8   Status — "Draft · X/Y ready" line
         Each section gets a per-section "Revert" link that
         appears only when the section is dirty, identical
         contract to v1.0.x cancel-section (reuses
         data-asf-action="cancel-section" + data-asf-section-id
         so the existing delegated handler + revertSection()
         work without code changes).
       • Subtle inline N/A toggles — small DM Mono pill with
         empty/filled box, placed next to the field's label
         (subtitle, banner statement). Uses existing
         data-asf-switch contract so handleSwitch() handles
         the toggle without new event wiring.

     Preserved verbatim from v1.0.17 (no behavior changes):
       • applyPrefill() + TD-186 prefill contract
       • Dirty tracking (S.dirtyFields, S.originalValues)
       • snapshotOriginals() with new mainFields awareness
       • All Chunk C delegated event handlers
       • commitSaveDraft / commitCreateArticle → Scenario 104
       • All field-render primitives (renderField, renderTextarea,
         renderSwitch, renderUnlockedRef, renderLockedRef)
       • Picker plumbing (S.picker, renderPicker, ref-picker flow)
       • Public API (open / close / isOpen / version)
       • Hydration (hydrateArticle, hydrateMedia)
       • restoreFromSession path

     Removed from the rendered tree (functions kept as dead code
     for now; pruned in Chunk 4 after layout stabilizes):
       • renderTopbar (replaced by renderContextBar)
       • renderTitleBar (folded into renderTitleHeadline)
       • renderRTPPanel + renderRTPItem + renderRTPImagePips + renderPip
         (status line in S8 supersedes; RTP machinery still used by
         computeRTP for the "X/Y ready" tally)
       • renderRow01 (newsletter moved to sidebar S2)
       • renderRow02 + renderMetaSection + renderSectionIdentity /
         Positioning / Narrative / People / Refs (replaced by flat
         main-column + sidebar sections)
       • renderFooter (replaced by renderActionBar)
       • renderRow04 non-body parts (body kept; rest moved to sidebar)

     What's STILL CALLED from v1.0.x for Chunk 1:
       • renderRow03 (media zones, called from main column above body)
       • renderRow04's body block (extracted into renderBodyButton)
       • All renderField/Textarea/Switch primitives

     Remaining chunks:
       Chunk 2 — inline body editor (replaces popout button + RTE
                 mount; "Insert inline image" toolbar action)
       Chunk 3 — inline image picker (sidebar swap state)
       Chunk 4 — main + OG side-by-side (replaces legacy Row 03);
                 prune dead renderers

   v1.0.17 — TD-186 prep: create-mode prefill support
     Enables window.InbxASF.open({ mode:'create', prefill: {...} }) so
     external creation surfaces (Transcriber, Bundles cascade, Generator,
     Upload) can launch ASF with parsed/derived field values already
     populated. NO AI in this path — the caller decides which fields to
     populate; missing fields stay blank.

     Public-API change:
       publicOpen() now accepts an optional `prefill` object on create
       mode. Keys correspond to blankArticle field names (name, subtitle,
       bannerStatement, teaser, shortSummary, bodyHtml, writerName,
       writerTitle, cowriterName, cowriterTitle, photographer, plus any
       other property of S.article). Each non-null value is written to
       BOTH S.article[k] (so the body editor and other downstream readers
       see it) AND S.dirtyFields[k] = { from:'', to:value } (so it counts
       as a pending change for save payload + visual dirty styling +
       cancel-section revert).

       Prefill is applied AFTER snapshotOriginals(), so the originals
       snapshot captures the blank state — Cancel-section / Revert returns
       a prefilled field to '', not to the prefilled value. This matches
       the principle that prefill is "pre-typed by a tool" rather than
       "the canonical record state".

       Unknown keys (not in blankArticle) still land in S.article + dirty
       but are dropped silently at createAsset payload time, since that
       payload uses an explicit field list. No-op, no error.

     Internal-renderer change:
       renderField / renderTextarea / renderSwitch now apply the `.dirty`
       class at initial render when the field's name is present in
       S.dirtyFields. Previously `.dirty` was added only by Chunk C input
       handlers — fine when dirtyFields started empty, broken once create
       mode could open with pre-populated dirty fields from prefill.
       Edit-mode behavior unchanged (dirtyFields starts empty there too).

     Caller contract for Transcriber (TD-186 wiring, ta-page-body):
       window.InbxASF.open({
         mode: 'create',
         prefill: {
           name:          parsedTitle      || '',  // empty string OK
           subtitle:      parsedSubtitle   || '',
           teaser:        parsedTeaser     || '',
           shortSummary:  parsedShort      || '',
           bodyHtml:      parsedBodyHtml   || '',
           writerName:    parsedWriter     || '',
           writerTitle:   parsedWriterRole || '',
           cowriterName:  parsedCoWriter   || '',
           cowriterTitle: parsedCoWriterRole || ''
         }
       });
       Pass empty string (or omit the key) for unidentified fields. Do
       not invent values — leaving a field blank lets the publisher fill
       it manually in ASF.

   v1.0.16 — createAsset payload: 5 more fields
     Added to fields object: photoEssay, videoArticle, videoUrl,
     audioUrl, searchType. Reading semantics:
       • photoEssay / videoArticle — booleans, switches in the form.
         curVal() reads dirtyFields first (if user toggled), falls
         back to S.article (initialized false in blankArticle).
       • videoUrl / audioUrl — strings, text inputs. Same pattern.
       • searchType — NEW field, not in blankArticle. Read via curVal
         with empty-string fallback so the key always appears in the
         payload. If/when a UI control is wired to write this, no
         further payload change needed — curVal already handles the
         dirtyFields path.
     bodyStatus was already added in v1.0.15 — re-listed in Jeff's
     request for confirmation, not duplicated here.

   v1.0.15 — Body editing enabled in create mode (paired with Studio v1.4.0)
     • Edit Body button re-enabled in create mode. No longer shows the
       "Save draft first to enable body editor" disabled state.
     • launchBodyEditor() branches on S.mode:
         - 'create' → calls window.InbxStudioBodyEditor with new
           mode:'local' contract. Editor skips Scenario G entirely —
           caller provides initialBody, receives final HTML via onSave
           callback, ASF writes it to S.article.bodyHtml and re-renders.
           No page reload (which would wipe the in-progress create form).
         - 'edit' / default → existing edit-mode flow unchanged (fetch
           body via Scenario G, save via Scenario G, reload page on save).
     • createAsset payload now includes bodyHtml (the editor's local
       output) and bodyStatus (derived: 'Edited' if there's body content,
       'Empty' otherwise). Scenario 104 should map these onto Webflow's
       post-body / post-body-html / body-status fields when creating the
       Articles record.
     • Studio dependency bumped: requires ta-studio v1.4.0+ for create-
       mode body editing. Older Studio (v1.3.9 or below) means the
       Edit Body button still works in EDIT mode, but in CREATE mode
       falls back to an error toast because mode:'local' wasn't yet
       supported.

   v1.0.14 — Create payload: include CMS refs + fix create-mode ref picker
     1. createAsset payload now includes the CMS reference fields
        (customerId/Name, productId/Name, mnlsId/Name, newsletterId/Name,
        revenueType). Previously only content fields and switches were
        sent, so any ref the user picked in the form was silently
        dropped when the article was created.
     2. fireUpdateRef() now short-circuits in create mode — instead of
        POSTing updateArticleRef to Scenario G (which would fail because
        there's no article record yet), it just writes the picked ref
        to S.article locally. The ref travels out with the createAsset
        payload on first save, where Scenario 104 writes it onto the
        Webflow record at creation time.

   v1.0.13 — Create flow moved off Scenario G → Scenario 104 (Create Assets)
     • Scenario G reverted to its pre-ASF state. The createArticle
       route I tried to graft onto it was scrapped — too much friction
       layering create logic into a scenario already loaded with
       read-write routes.
     • New endpoint: Scenario 104 "Create Assets" — its own dedicated
       webhook for all four creation flows (Article today; Ad / RE
       Listing / Event later). Webhook URL stored in TA_CONFIG.
     • Tenant config: added CFG.tenant.makeCreateAssets() getter
       reading window.TA_CONFIG.makeCreateAssets. No fallback — if
       missing, ASF surfaces "endpoint not configured" toast.
     • Payload generalized so the same scenario handles all four
       asset types:
         action:     'createAsset'   (was 'createArticle')
         assetType:  'article'       (new — selects Make router branch)
         titleSlug, taItemId, source, fields:{...}  (unchanged)
     • Response contract generalized too:
         { ok: true, assetType: 'article', itemId: '<new id>' }
       ASF reads `itemId` now (was `articleItemId`). When Ad/RE/Event
       creation ships, the same response shape applies — only assetType
       differs.
     • commitCreateArticle() function name kept (only article create is
       wired today). Will rename to commitCreateAsset() when Ad/RE/Event
       flows arrive.

   v1.0.12 — Create-mode bugfix triple
     1. "Title required" false-positive in create-mode Save Draft.
        handleFieldEdit() writes user input to S.dirtyFields[name].to,
        NOT S.article.name. commitCreateArticle was reading S.article
        directly so it always saw the empty initial value. Fixed by
        introducing curVal(k) helper that reads dirtyFields first,
        falls back to S.article. Also: on successful create, dirty
        values are now copied to S.article BEFORE dirtyFields is
        cleared, so the user's typed values persist into edit mode.
     2. Edit body button in create mode now properly disabled with
        an inline message: "Body editor enabled after first Save
        draft." The body editor needs an article record to write to,
        which doesn't exist yet in create mode. Once the article is
        created (first save), it flips to edit mode and the button
        becomes active.
     3. CMS-ref picker clicks not registering. CSS regression — the
        rule .asf-meta-section.readonly .asf-input has pointer-events:
        none for the readonly styling, which was blocking clicks on
        the clickable ref inputs (Major NL Section, Newsletter,
        Customer, Product Library). Fix lives in companion CSS v1.0.12:
        override pointer-events:auto for .asf-input.readonly.clickable.

   v1.0.11 — Drop per-section edit gating; all sections always editable
     • Removed the "Edit Identity / Edit Positioning / Edit Narrative /
       Edit People" buttons from each meta section. Was friction
       without enough benefit — most operators open ASF to edit, not
       browse, so forcing a per-section click-to-enter-edit was wrong
       default.
     • renderMetaSection() no longer drives a readonly class from
       S.editingSection. Instead it reads S.mode:
         'edit' | 'create' → sections render in edit form (open fields,
                              switches active, textareas live)
         'readonly'        → sections render readonly (future — used by
                              the upcoming hyperlink-to-readonly view)
     • Create mode: all sections immediately editable on open (was
       already in edit mode in 1.0.10 but only because no Edit buttons
       had been clicked — now explicit + permanent).
     • renderSectionNarrative() updated to read S.mode instead of
       S.editingSection for its readonly check.
     • "Revert changes" link kept per section. Now shows only when
       that section has dirty fields. (Previously shown when section
       was in edit mode regardless of dirty state.)
     • S.editingSection state retained but no longer read by render —
       left for potential per-section UX additions later (e.g., a
       "focused editing" expanded view). Setting/clearing it is a
       no-op for rendering as of v1.0.11.

   v1.0.10 — Create mode (de novo article creation)
     • open({ mode: 'create' }) — new entry path that skips DOM
       hydration entirely. State starts blank except for T-A and
       Title which are pre-populated from window.TA_CONFIG
       (titleAdminId/titleAdminName + titleId/titleName).
     • S.mode added to state ('edit' | 'create'). Default 'edit'
       preserves existing behavior for all open({articleId:...}) calls.
     • Header shows "New Article" placeholder until the user types a
       title; once typed, the header reflects what they wrote. A
       small CREATE-MODE badge sits next to the title to distinguish
       this from edit-mode opens at a glance.
     • Save Draft in create mode posts to Scenario G with
       action: 'createArticle'. On {ok:true, articleItemId: '<new>'}
       response, ASF flips S.mode → 'edit' and S.article.id is set,
       so subsequent saves use the normal updateArticle path.
     • Until the createArticle Make route exists, save is gated
       behind a placeholder — payload logged to console, toast
       surfaces "createArticle route needed" message.
     • Publish & Slot is disabled in create mode (can't slot what
       doesn't have a Webflow record yet).
     • Close-with-dirty-state confirm dialog works the same way it
       does in edit mode — if the user typed anything and tries to
       close without saving, they're warned.

   v1.0.5 — Narrative readonly auto-size + edit-mode height alignment
     • renderTextarea() now accepts `readonly` flag. In readonly mode,
       renders content as `<div class="asf-textarea-readout">` (auto-
       sizes to content, no scrollbar, no clip, no resize handle, no
       char counter). In edit mode, renders the standard textarea with
       a higher min-height so 400-char content fits without scroll.
     • renderSectionNarrative() detects editing state via
       S.editingSection === 'narrative' and threads it down to both
       textareas + uses the new .asf-fgrid-2-skew grid class for a
       2/3 + 1/3 width split (teaser wider, short summary narrower,
       proportional to their 400 vs 150 char limits).
     • No payload changes. No new endpoints. No behavior change to
       save/publish/attach flows.

   v1.0.4 — Picker + Attach + Upload + Ref-edit (the "all 7")
     1. Picker modal — generic `.asf-pick-*` overlay, mounted as a
        sibling above .asf-overlay (z-index +500). Supports two kinds:
          • media — filter by customer/product, search by name,
            cards with thumbnail/name/sub-info, click to select
          • ref   — flat list, search by name, single-column rows
        Backdrop click + Esc-aware close. Single in-flight guard so
        the user can't double-fire.
     2. Attach from MEDIA — wired for main image, interior image,
        and OG image. Posts attachComponent to Scenario G via
        window.TA_CONFIG.makeStudio. Optimistic local update on
        success (item.status='Attached'); re-hydrates after.
     3. Upload — Uploadcare browser-direct upload using
        TA_CONFIG.uploadcarePublicKey. On success, notifies Scenario B
        (makeConditioner) with the UUID + context, expecting it to
        create the MEDIA row and (autoAttach:true) attach to article.
        NOTE: requires a new Scenario B route 'createMediaFromBrowserUpload'.
        Until built, payload is logged + error toast surfaced.
     4. Generate (AI image) — kept as toast placeholder ("ships when
        endpoint decided"). Wired button, no flow.
     5. Replace / Remove main image — replace re-opens picker;
        remove not yet wired (needs detach UI affordance — left as
        a follow-up since the destructive action wasn't pressing).
     6. Insert / Replace / View inline images — insert is direct
        attach (mediaId known); replace re-opens picker; view opens
        the image URL in a new tab.
     7. CMS-ref pickers (TD-178) — the 4 unlocked refs (Major NL
        Section, Newsletter, Customer, Product Library) become
        clickable inputs. Click opens ref picker, posts
        updateArticleRef to Scenario G. NOTE: requires a new Scenario G
        route 'updateArticleRef'. Until built, payload logged + error
        toast.

     Make.com routes that need to exist (in increasing priority order):
       • Scenario G route: attachComponent     — likely exists already
         (Studio v1.3.7 uses it). Verify works for ASF source.
       • Scenario G route: detachComponent    — for Remove/Replace
       • Scenario G route: updateArticleRef   — new, for TD-178
       • Scenario B route: createMediaFromBrowserUpload — new, for #3

     Tenant config consumed (read at call time from window.TA_CONFIG):
       • makeStudio              (Scenario G webhook URL)
       • makeConditioner         (Scenario B webhook URL)
       • uploadcarePublicKey     (browser upload auth)
       • uploadcareBase          (CDN host)
       • titleSlug, taItemId     (route context)
       • optionIds.componentRole (role hash for attach payload)

   v1.0.3 — Character limits + label cleanup
     • CFG.limits values (confirmed by Jeff against Webflow CMS spec
       and Studio v1.3.7 contract):
         title:           60   (was 120 — fabricated)
         subtitle:        60   (was 160 — fabricated)
         bannerStatement: 30   (was 100 — fabricated)
         teaser:         400   (was 280 — corrected to match Studio)
         shortSummary:   150   (was 320 — corrected to match Studio)
     • Removed counters entirely on mainImageAlt / ctaButton /
       ctaText (matches Studio v1.3.7 which doesn't enforce limits
       on these either).
     • Renamed ASF field labels to match Webflow CMS display names
       exactly (single source of truth for editorial terminology):
         "Teaser"        → "Article Teaser Summary"
         "Short Summary" → "Short Article Summary"
       (Studio's labels are still the legacy "Teaser Summary" /
       "Short Summary" — those should be aligned separately when
       Studio is next touched.)

   v1.0.2 — Compact header redesign
     • Replaced two-row header (topbar with breadcrumb + tall title
       bar with two ~200px tiles) with a leaner two-row layout:
         Row 1: ASF badge + article title (24px serif, single line)
                + sponsor pill + "Editing · unsaved"/"No changes"
                dirty stamp + circular × close button.
         Row 2: two horizontal status bars (Readiness + Newsletter),
                each ~52px tall, click-to-toggle.
     • Total header height: ~280px → ~118px (saves ~162px, 58%).
     • Removed: fictional "Studio / Assembler / Article" breadcrumb,
       "ARTICLE · SUBMISSION FORM" eyebrow, MODE / EDIT toggle pill,
       large Readiness "!"/"✓" badge, vertical NEWSLETTER tile.
     • Added: passive dirty stamp (updates incrementally via
       refreshDirtyStamp on every field/switch/select change so the
       header reflects unsaved state without a full re-render).
     • Added action: `focus-newsletter` — clicking the Newsletter
       status bar smooth-scrolls to Row 01 and focuses the
       tentative-newsletter dropdown. Replaces the deleted tile click.
     • Companion CSS: ta-asf-v1.0.3.css (header rules rebuilt).

   v1.0.1 · CMS References tweaks (post-smoke-test)
   ────────────────────────────────────────────────────────────
     • Renamed "Title (T-A)" label → "Major NL Section" (was bound to
       mnlsName, which is the MNLS, not the T-A title — old label
       misled)
     • Renamed "Category" label → "Product Library" (was bound to
       productName, which IS the product library, not a category)
     • Visually unlocked 4 of 6 ref fields: Major NL Section, Newsletter,
       Customer, Product Library. Removed diamond prefix + lock icon;
       render now uses .asf-input.readonly for visual continuity with
       other readonly fields. Underlying values still display-only —
       the CMS-picker edit affordance ships in Chunk D (TD-178).
     • Article ID + Body Status stay locked (system fields).
     • Refs section head hint updated to reflect mixed lock state.

     TD-178 (Chunk D scope): CMS-picker for the 4 unlocked ref fields.
     Each needs a lookup against the appropriate CMS collection
     (MNLS, Newsletters, Customers, Product Libraries) filtered by
     the active T-A. UI pattern reuses the .cmp-card chrome already
     used by Studio's Assembler picker.

   v1.0.0 · Chunks B + C complete
   ────────────────────────────────────────────────────────────
     INFRASTRUCTURE (Chunk B)
     • IIFE shell + VERSION constant
     • CFG (limits, stubs, segments, RTP items, endpoint placeholders,
       sectionFields map, switchFields map, sessionStorage config)
     • State S (article, media, dirty maps, originals snapshot, etc.)
     • Helpers: esc, qs, qsa, cssBg, log, warn, parseIssueNo, mapStatus,
       hasDirty, toast, snapshotOriginals, fieldsEqual, deriveDirtySections,
       closestEl, isDisabled, isPlaceholderEndpoint
     • CMS hydration via .articles-wrapper[data-article-id]
       (matches Studio's readArticles() shape 1:1 + sentinels HC-12/13/14)
     • MEDIA hydration via .media-wrapper[data-item]
       (matches ta-components-tab's readMediaItems(), filtered + sorted)
     • RTP computation (T1 Auto / T2 N/A-able / T3 Manual) + summary
     • Overlay mount/unmount — matches InbxRTE.openFullscreen pattern
     • Full render tree (Topbar, TitleBar, RTPPanel, Rows 01–04, Footer)
     • window.InbxASF public API: open / close / isOpen / version

     BEHAVIOR (Chunk C)
     • bindAll() — single delegated click + input + change + keydown
       listener on the overlay root, bound ONCE per mount via the
       listenersBound guard.
     • Action router (handleAction) covering:
         - Nav: nav-studio, nav-assembler (soft-close + toast for now)
         - RTP: toggle-rtp (expand/collapse)
         - Section: edit-section, cancel-section (with per-section revert)
         - Newsletter: cancel-newsletter
         - Body: edit-body / launch-body-editor (Path 2 RTE handoff)
         - Tech drawer: toggle-tech-drawer
         - Save: save-draft, publish (both go through HC-15)
         - Image flows: stubbed with toast → ship in Chunk D
     • Field input handlers:
         - Text/textarea: live dirty toggle + .dirty class + charcount update
         - Select (newsletter): full re-render with dirty bookkeeping
         - Switches (renderSwitch + bodyComplete button): in-place toggle
           with class sync; re-render for RTP-affecting switches
         - Article-type segments: switch + Coming Soon overlay
         - RTP T2 N/A checkboxes: live state update + mirror to article
         - RTP T3 Manual checkboxes: live state update
     • Per-section revert: cancel-section restores fields from
       S.originalValues (snapshotted at open-time) and clears the section
       from dirtyFields.
     • Newsletter revert: cancel-newsletter restores S.originalNewsletterChoice.
     • Save-draft flow:
         - Sparse payload (only dirty fields + RTP state changes)
         - POST to CFG.endpoints.saveAsf (HC-15)
         - Placeholder-guard: dev toast + console.log of payload when unset
         - On success: merge server response → re-snapshot → toast
         - On error: restore button state + error toast
     • Publish-and-slot flow:
         - Validates RTP required-pending == 0
         - Same POST endpoint, distinguished by op="publish-and-slot"
         - On success: toast + auto-close after 1.2s
     • Newsletter list (TD-176 / HC-16):
         - Fired on overlay open; HC-16 placeholder → silent stub fallback
         - When resolved: GET ?titleId=... → { newsletters: [...] }
     • sessionStorage restore (post-RTE-reload):
         - Edit body → writes asf:returnContext = { articleId, ts }
         - Scenario G → page reload → script re-init → tryRestore() reads
           the key (one-shot, < 90s old) and re-opens the same ASF.
         - Polls for .articles-wrapper readiness (up to 2s) before opening.
     • Toast surface: single-instance .asf-toast with info/success/error
       kinds, auto-dismiss (2.8s / 4.5s).
     • Cmd/Ctrl+S keyboard shortcut → save-draft (when dirty + not in RTE).

     IMAGE FLOWS — INTENTIONALLY DEFERRED (Chunk D)
     The buttons render and route to handleAction, but each image
     action currently toasts "Image flows ship in Chunk D".
     Reason: attach-from-MEDIA needs picker UI (no CSS yet); upload
     needs a Scenario B webhook URL (new HC entry); generate needs
     an Anthropic image-gen endpoint (not built). Splitting Chunk D
     out keeps Chunk C reviewable in one sitting.


   ────────────────────────────────────────────────────────────
   Hardcoded values tracked (HC-NNN)
   ────────────────────────────────────────────────────────────
     HC-12  CMS Switch field: sub-title-na  (declared in CSS, hydrated
            here via sentinel class .article-flag-sub-title-na on
            .articles-wrapper — requires Webflow Designer binding)
     HC-13  CMS Switch field: banner-statement-na (sentinel
            .article-flag-banner-statement-na)
     HC-14  CMS Switch field: body-complete (sentinel
            .article-flag-body-complete)
     HC-15  ASF save endpoint URL — placeholder string until Chunk C
            resolves the Scenario G route. Do NOT call from Chunk B.
     HC-16  Tentative Newsletter list endpoint — placeholder. Stub
            list rendered until TD-176 resolves the source decision
            (live webhook vs synthesized from PubPlan DOM).

   ────────────────────────────────────────────────────────────
   Webflow Designer prerequisites (multi-tenant, no extra hardcoding)
   ────────────────────────────────────────────────────────────
     On the existing .articles-wrapper hidden-collection element,
     three new Conditional Visibility flag divs are required so the
     ASF can read switch state (Webflow Switch fields cannot bind
     to data-attributes — same workaround the Studio uses for
     photo-credits / photo-essay / video-article flags):

       <div class="article-flag-sub-title-na">      (HC-12, when ON)
       <div class="article-flag-banner-statement-na"> (HC-13)
       <div class="article-flag-body-complete">     (HC-14)

     Absence of the div = switch OFF. Identical to Studio's existing
     readArticles() switch-sentinel pattern.
   ============================================================ */

(function () {
  'use strict';

  // ═══════════════════════════════════════════════════════════════
  //  VERSION
  // ═══════════════════════════════════════════════════════════════
  // v1.2.7 — New-customer form inside the ad-create gate ("+ Add a new
  //          customer & ad"): full create -> publish -> hydrate via
  //          Scenario 111 (TA_CONFIG.makeCreateCustomer). Returned
  //          dataset-keyed record is wrapped like a picker item and fed
  //          to prefillAdFromCustomer, so the ad form hydrates with zero
  //          reload exactly like picking an existing advertiser.
  //          Directory & visibility group: Major + Business category
  //          gate the hide-from-directory switch (locked ON until both
  //          are set; partial = still hidden). Directory is the
  //          Title-Admin's own (auto, route side). Companion CSS bumped
  //          in lockstep (self-load is exact-version).
  // v1.2.9 — AI assist (Part B): create-mode Article auto-derives
  //   teaser + short summary + section headers from the body via
  //   window.InbxGenerate (ta-generate). Auto-run-once + fill-only-empty
  //   + undoable body rewrite. Range counters on teaser/summary.
  // v1.3.0 — fix: initAiAssist() was commented out (run-on with the
  //   initLbpTrix line) so the bar never bound or auto-ran. Now its own
  //   line. Buttons route through handleAction (data-asf-action
  //   ai-gen/ai-regen/ai-undo). Added visible error state + brand
  //   "AI thinking" SVG busy indicator.
  // v1.3.1 — Trix: register H2/H3 as heading blocks (mirrors ta-rte) so the
  //   inline body editor preserves + renders them as headings instead of
  //   flattening them to bold-looking text. Added H2/H3 toolbar buttons
  //   (active-state shows the current heading level) + clearer heading CSS.
  // v1.3.2 — editor typography now matches the published page (and ta-rte):
  //   body Spectral 18/1.95, headings Fraunces 600 teal #1A3A3A
  //   (h1 28 / h2 24 / h3 22). Supersedes v1.3.1 heading sizing. CSS-only
  //   change; JS bumped so the self-loader pulls the matching v1.3.2 CSS.
  // v1.3.3 — inline body toolbar now sticks to the top while editing,
  //   pinning just below the sticky header. .asf-trix-wrap set to
  //   overflow:visible so sticky isn't clipped; header height is measured
  //   into --asf-hdr-h so the toolbar offsets exactly beneath it.
  // v1.5.23 — re-publish under the correct dotted filename. A GitHub
  //   "upload files" pass 3 days prior had silently saved this same
  //   build as ta-asf-v1_5_22.js (underscores), while the page's
  //   <script> tag pointed at the dotted v1.5.22 filename — which
  //   didn't exist, so window.InbxASF never mounted (AI-assist,
  //   auto section headers, and the sticky Trix toolbar all appeared
  //   "gone" because the whole file was 404ing, then briefly replaced
  //   by an older hand-pasted stub). No logic changes from that
  //   underscore build — content is otherwise identical to 1.5.22.
  // v1.5.25 — two features (v1.5.24 JS skipped: its companion CSS
  //   filename ta-asf-v1.5.24.css already exists live, so new styles
  //   have nowhere legal to land under never-reuse — JS+CSS ship
  //   lockstep at v1.5.25 instead).
  //     (1) Photographer auto-fill consume — aiGenerate() now reads
  //         ta-generate's new `photographer` output key (v1.0.5),
  //         fills S.article.photographer fill-only-empty and flips
  //         showPhotoCredits ON. Both dirty-tracked, show in sidebar
  //         S3 (Credits), revert via cancel-section, ride the existing
  //         create payload (commitCreateArticle already sends both —
  //         no payload change). AI-bar copy names photographer.
  //     (2) "See raw text" — the text MEDIA's untouched htmlContent is
  //         stashed in S.sourceBodyOriginal at prefill (never overwritten
  //         after open, reset on close). A gold "See raw text →" text
  //         link on the Body label row swaps the RIGHT PANEL in place
  //         (not a modal) for a read-only raw-source view: dark-teal,
  //         escaped tags visible, independently scrollable beside the
  //         formatted RTE. Close returns the panel to Bundle images.
  //         New S.rawTextOpen flag + see-raw-text / close-raw-text
  //         actions through the existing handleAction router.
  //   Drift folded: ta-generate companion comment 1.0.3→1.0.5,
  //   PROVENANCE files list ta-asf JS/CSS → 1.5.25.
  // v1.12.3 (29 Oct, Code-Built Site S6g) — the two byline switches
  //   (hideWriterTitles → hide-writer-titles, showBusinessInByline →
  //   show-business-in-byline) join the article form (ta-asf-article
  //   v1.0.10): hydrated from the list's sentinel divs
  //   .article-flag-hide-writer-titles / .article-flag-show-business-in-
  //   byline, switch-typed, in the credits dirty section, saved as
  //   booleans in fields (Scenario G v9.3 module 120 takes them).
  // v1.12.4 (29 Oct, Image Fields S1) — clean Main link on save; one
  //   hydrate field each for Main and OG; small MEDIA picker cards.
  // v1.12.6 (8 Nov, Inset Photo S3) — article saves stop sending mainImageAlt
  //   (Scenario G no longer writes alt-text-for-image; the alt lives on MEDIA).
  var VERSION = '1.12.42';
  // v1.12.15 — this script's own address, so config/field-limits.json is read from the same commit.
  var SELF_SRC = (document.currentScript && document.currentScript.src) || '';
  // v1.11.14 — undo UTF-8-read-as-Windows-1252 ("Â®" → "®", "â€™" → "’").
  var CP1252_HI = { 0x20AC:0x80,0x201A:0x82,0x0192:0x83,0x201E:0x84,0x2026:0x85,0x2020:0x86,0x2021:0x87,0x02C6:0x88,
    0x2030:0x89,0x0160:0x8A,0x2039:0x8B,0x0152:0x8C,0x017D:0x8E,0x2018:0x91,0x2019:0x92,0x201C:0x93,0x201D:0x94,
    0x2022:0x95,0x2013:0x96,0x2014:0x97,0x02DC:0x98,0x2122:0x99,0x0161:0x9A,0x203A:0x9B,0x0153:0x9C,0x017E:0x9E,0x0178:0x9F };
  var MOJI_RE = /[\u00C2-\u00F4][\u0080-\u00BF\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC\u2013\u2014\u2018-\u201E\u2020-\u2022\u2026\u2030\u2039\u203A\u20AC\u2122]{1,3}/g;
  var MOJI_DEC = (typeof TextDecoder !== 'undefined') ? new TextDecoder('utf-8', { fatal: true }) : null;
  function fixMojibake(str) {
    if (typeof str !== 'string' || !MOJI_DEC || !/[\u00C2-\u00F4]/.test(str)) return str;
    return str.replace(MOJI_RE, function (run) {
      var bytes = [];
      for (var i = 0; i < run.length; i++) {
        var c = run.charCodeAt(i);
        var b = c <= 0xFF ? c : CP1252_HI[c];
        if (b == null) return run;
        bytes.push(b);
      }
      try { return MOJI_DEC.decode(new Uint8Array(bytes)); } catch (e) { return run; }
    });
  }
  function cleanLine(str) {   // single-line fields
    if (typeof str !== 'string') return str;
    return fixMojibake(str).replace(/\u00A0/g, ' ').replace(/ {2,}/g, ' ').trim();
  }
  // v1.11.13 — MEDIA rows created on this page by other tools (Create
  // from print's generated photos). Survives form close; reload clears it.
  var PAGE_MEDIA = [];
  function pageMediaAdd(m) {
    m = m || {};
    var id = String(m.mediaId || m.id || '').trim();
    var url = String(m.imageUrl || '').trim();
    if (!id || !url) return false;
    PAGE_MEDIA = PAGE_MEDIA.filter(function (x) { return x.mediaId !== id; });
    PAGE_MEDIA.push({
      mediaId: id, name: m.name || m.originalFilename || '', mediaType: 'Image', role: '',
      status: 'Available', articleId: '', customerId: '', productId: '',
      imageUrl: url, slug: '', sourceChannel: m.sourceChannel || 'page',
      originalFilename: m.originalFilename || m.name || '', mimeType: m.mimeType || '', size: '',
      bundleId: '', bundleLabel: m.bundleLabel || '', caption: '', altText: '',
      createdStr: new Date().toISOString(), createdMs: Date.now(), sessionUpload: true
    });
    return true;
  }

  // v1.1.11 — capture the URL this script was loaded from, NOW, while
  // document.currentScript is still valid (it's only non-null during
  // initial synchronous execution). Used to derive the companion CSS
  // URL for self-loading. Falls back to scanning script tags.
  var OWN_SCRIPT_SRC = (function () {
    try {
      if (document.currentScript && document.currentScript.src) {
        return document.currentScript.src;
      }
    } catch (e) {}
    try {
      var tags = document.getElementsByTagName('script');
      for (var i = tags.length - 1; i >= 0; i--) {
        if (tags[i].src && /ta-asf-v[\d._]+\.js/i.test(tags[i].src)) {
          return tags[i].src;
        }
      }
    } catch (e2) {}
    return null;
  })();

  // ═══════════════════════════════════════════════════════════════
  //  CFG — limits, segments, RTP items, stubs, endpoint placeholders
  //
  //  Everything in here is data-driven so the render tree never has
  //  to hardcode a label or limit inline. Multi-tenant rule: nothing
  //  in this object is publisher-specific.
  // ═══════════════════════════════════════════════════════════════
  var CFG = {
    // Field character limits (mirrors v0.3 mockup spec)
    limits: {
      title:            60,  // confirmed v1.0.3
      subtitle:         60,  // confirmed v1.0.3
      bannerStatement:  30,  // confirmed v1.0.3
      teaser:          400,  // confirmed v1.0.3 (matches Studio v1.3.7 line 1653)
      shortSummary:    150,  // confirmed v1.0.3 (matches Studio v1.3.7 line 1654)
      // v1.5.31 — Photo Essay gallery cap. Confirmed 20 with Jeff.
      // Lives here, never inline, so the ceiling is one edit.
      photoEssayImages: 20
      // mainImageAlt, ctaButton, ctaText — no counters per Jeff
      // (matches Studio v1.3.7 which doesn't enforce limits on these either)
    },

    // v1.12.15 — CFG.webflowLimits is gone. Webflow's field limits are read from
    // config/field-limits.json (P16, retires HC-P-ASF12-1). See LIMITS below.

    // ── v1.5.36 · VERBATIM-ONLY FIELDS ─────────────────
    // These fields carry facts about the document: what it is called
    // and who wrote it. They may only ever hold text that appears in
    // the source. No engine may write them — not to fill a blank, not
    // to shorten an over-limit value, not on Regenerate.
    //
    // An empty Title is a correct outcome when the document has no
    // discernible title. An invented one is not, and is worse than
    // blank because it looks finished.
    //
    // Derived fields (teaser, shortSummary) are NOT here — those are
    // summaries by definition and the engine is the right author.
    // v1.5.37 - the uploaded document's own two-column metadata table.
    // label cell -> field. Matched folded (lowercase, punctuation and
    // spaces dropped) so "By Line:", "Byline" and "BY LINE" all hit.
    metaTableLabels: {
      title:          'name',
      headline:       'name',
      subtitle:       'subtitle',
      subhead:        'subtitle',
      deck:           'subtitle',
      byline:         '__byline__',
      by:             '__byline__',
      author:         '__byline__',
      writer:         '__byline__',
      photocredit:    'photographer',
      photographer:   'photographer',
      photos:         'photographer',
      pullquote:      'bannerStatement'
    },

    // v1.5.53 — how many real heading tags in the PRISTINE upload count
    // as "the author sectioned this themselves". One heading is usually
    // the title, not a section scheme, so the default is 2.
    authorHeaderMin: 2,
    // v1.5.54 — a bold-only paragraph shorter than this is treated as a
    // section header the author typed without using a heading style.
    // Word and Pages both produce these constantly.
    pseudoHeaderMaxChars: 80,

    // HC-021 (re-read 29 Nov 2026, Jeff): the engine never fills or changes these by itself. The AI studio writes
    // them only after the operator unlocks the field and presses Use (ta-asf-article v1.0.35).
    verbatimOnly: [
      'name', 'subtitle', 'bannerStatement',
      'writerName', 'writerTitle',
      'cowriterName', 'cowriterTitle',
      'photographer'
    ],

    // ── v1.5.35 · Browser upload ───────────────────────────────
    // Client-side gate only. The authoritative checks are Scenario
    // B's. Nothing here is publisher-specific; `source` is
    // overridable per tenant via TA_CONFIG.asfUploadSource so a
    // route filter change never needs a JS bump. (HC-231)
    upload: {
      maxBytes: 10 * 1024 * 1024,
      allowedMime: [
        'image/png', 'image/jpeg', 'image/jpg', 'image/webp',
        'image/gif', 'image/svg+xml', 'image/heic', 'image/heif'
      ],
      defaultSource: 'rte-inline',   // route-5 filter is text:equal — see HC-CONV-125
      // DOM source for publisher context. Same element RTE reads.
      publisherSelector: '#title-admin-id',
      publisherAttr:     'data-pub'
    },

    // ── v1.5.35 · TEXT → identity fields ───────────────────────
    // Deterministic parse of the uploaded document's own HTML.
    // Every literal that drives the parse lives here so a
    // publisher whose house style differs is a config edit, not a
    // code edit. (HC-232)
    textParse: {
      enabled:        true,
      // How many leading block elements to consider. A byline that
      // appears in paragraph 40 is body copy, not a byline.
      scanBlocks:     8,
      // A candidate title longer than this is body copy.
      titleMaxChars:  140,
      // Remove promoted blocks from bodyHtml (headline/byline would
      // otherwise print twice in the rendered article).
      stripPromoted:  true,
      bylinePrefixes: ['by', 'written by', 'story by', 'words by', 'reported by'],
      photoPrefixes:  ['photos by', 'photo by', 'photographs by', 'photography by'],
      // name ⟷ role separators inside a byline
      roleSeparators: [',', '\u2014', '\u2013', '|', '\u00B7', ' - '],
      // two-writer separators
      coSeparators:   [' and ', ' & ', ' with '],
      // Blocks that are never a title: all-caps slug lines, release
      // boilerplate. Flags are explicit — the all-caps test MUST stay
      // case-sensitive or it matches every line in the document.
      skipPatterns: [
        { p: '^[A-Z0-9 .,\'&/-]{3,}$',        f: ''  },
        { p: '^(for immediate release)\\b',   f: 'i' },
        { p: '^(photo|image) credit\\b',      f: 'i' }
      ]
    },

    // Article Type segmented control
    articleTypes: [
      { id: 'standard',    label: 'Standard Article', soon: false },
      { id: 'photo-essay', label: 'Photo Essay',      soon: false },  // v1.5.31 — activated
      { id: 'video',       label: 'Video Article',    soon: false }   // v1.12.37 (A6)
    ],

    // Row 02 meta sections (A–E). Order matters — drives render order.
    metaSections: [
      { letter: 'A', id: 'identity',    title: 'Identity',        hint: 'title · subtitle · banner · slug' },
      { letter: 'B', id: 'positioning', title: 'Positioning',     hint: 'product type · revenue · print source' },
      { letter: 'C', id: 'narrative',   title: 'Narrative',       hint: 'teaser · short summary · CTA' },
      { letter: 'D', id: 'people',      title: 'People',          hint: 'writer · co-writer · photographer' },
      { letter: 'E', id: 'refs',        title: 'CMS References',  hint: 'CMS-locked · diamond-marked' }
    ],

    // RTP checklist (Readiness to Publish)
    //   t1 = Auto-checked, REQUIRED for publish
    //   t2 = Auto-checked, can be marked N/A (HC-12/13 use this)
    //   t3 = Manual confirmation by operator
    rtpItems: [
      { id: 'title',          label: 'Title set',                tier: 't1' },
      { id: 'main-image',     label: 'Main image attached',      tier: 't1' },
      { id: 'main-image-alt', label: 'Main image alt text',      tier: 't1' },
      { id: 'og-image',       label: 'OG / social image present', tier: 't1' },
      { id: 'cta',            label: 'CTA configured',           tier: 't2' },
      { id: 'sponsor-ok',     label: 'Sponsor approval received', tier: 't3' },
      { id: 'edit-pass',      label: 'Editorial review complete', tier: 't3' }
    ],

    // Newsletter Assignment states (display only). v1.5.61 — derives
    // from S.article.newsletterId alone; ASF no longer holds a choice.
    // Under review: Asset-Reuse-Scoping proposes Available / Archived /
    // Assigned(x) / In-Use(y) once one asset can serve many titles.
    assignmentStates: {
      unassigned: { label: 'Unassigned',  className: 'unassigned' },
      tentative:  { label: 'Tentative',   className: 'tentative'  },
      committed:  { label: 'Committed',   className: 'committed'  }
    },

    // v1.5.61 — newsletterStub REMOVED with HC-16.

    // Endpoint placeholders. Do NOT fetch these in Chunk B — they're
    // intentionally non-URLs so a stray call fails loud during dev.
    endpoints: {
      saveAsf:        '__HC15_PLACEHOLDER__' // HC-15
    },

    // v1.0.4 — picker + media-attach + upload config.
    //   makeStudio:      Scenario G (attachComponent / detachComponent /
    //                    updateArticleRef). Reads from window.TA_CONFIG
    //                    at runtime — single source of truth.
    //   makeConditioner: Scenario B (upload → MEDIA row). Same lookup.
    //   uploadcareKey:   Browser-direct upload public key.
    //   uploadcareBase:  CDN host for serving uploaded images.
    //
    //   Each is null-checked at call site; if window.TA_CONFIG isn't
    //   defined or the key is missing, the call short-circuits with
    //   a "needs config" toast and a console.log of the payload that
    //   would have been sent.
    tenant: {
      // Lazily read so the same code works in any tenant context.
      cfg: function () { return window.TA_CONFIG || {}; },
      makeStudio:      function () { return this.cfg().makeStudio || null; },
      makeConditioner: function () { return this.cfg().makeConditioner || null; },
      makeCreateAssets:function () { return this.cfg().makeCreateAssets || null; },  // v1.0.13
      makeExtractEvent:function () { return this.cfg().makeExtractEvent || null; },  // v1.3.8
      makeCreateCustomer:function () { return this.cfg().makeCreateCustomer || null; }, // v1.2.7
      makeCreateCategory:function () { return this.cfg().makeCreateCategory || null; }, // v1.6.1 — Scenario 113
      uploadcareKey:   function () { return this.cfg().uploadcarePublicKey || null; },
      uploadcareBase:  function () { return this.cfg().uploadcareBase || 'https://uyluucdnr2.ucarecd.net'; },
      titleSlug:       function () { return this.cfg().titleSlug || ''; },
      taItemId:        function () { return this.cfg().taItemId || ''; },
      roleHash:        function (roleKey) {
        var ids = this.cfg().optionIds;
        if (!ids || !ids.componentRole) return null;
        return ids.componentRole[roleKey] || null;
      }
    },

    // Picker role → Webflow CMS componentRole key map. Used to translate
    // the slot the user clicked on into the optionId hash the Make
    // scenario expects.
    pickerRoleMap: {
      'main-image':     'mainImage',
      'interior-image': 'interiorImage',
      'og-image':       'mainImage',  // OG falls back to main-image role
      'splash-image':   'splashAd'    // v1.3.13 — splash MEDIA role
    },

    // CMS-ref picker types. Each maps to a tenant collection in DOM.
    refTypes: {
      mnls:       { label: 'Major NL Section', selector: '.articles-wrapper[data-mnls-id]', extractId: 'mnlsId', extractName: 'mnlsName', dedupe: true },
      newsletter: { label: 'Newsletter',       selector: null /* stub fallback */, extractId: null, extractName: null, dedupe: false },
      customer:   { label: 'Customer',         selector: '.customers-wrapper[data-item]', extractId: 'id', extractName: 'name', dedupe: true },
      product:    { label: 'Product Library',  selector: '.products-wrapper[data-item]',  extractId: 'id', extractName: 'name', dedupe: true },
      // v1.7.0 — SECTIONS. Publisher-scoped; see readSections().
      section:    { label: 'Section',          selector: '.sections-wrapper[data-item]',  extractId: 'id', extractName: 'name', dedupe: true }
    },

    // Path 2 RTE handoff. Studio's openBodyEditor reads this and lands
    // the user back on the ASF after Save → reload → restore.
    rteReturnPanel: 'asf',

    // ── Chunk C: section → field map. Used by:
    //    • cancel-section to know which fields to revert
    //    • derived `dirtySections` so section heads can show a dot
    //    • the save payload, which is sliced by section for clarity
    //
    //  Read-only ref values live in their own section but are not in
    //  this map (refs can't be edited via ASF).
    //  Row-level fields (bodyComplete) live
    //  outside meta-sections; see `rowFields` below.
    // v1.1.0 — sectionFields now maps SIDEBAR section IDs to their
    // fields. Used by deriveDirtySections + revertSection for the
    // per-section Revert link in the sidebar. Main-column fields
    // (title, subtitle, writers, teaser, etc.) do not participate
    // in section-revert — they use the whole-form Cancel only,
    // matching Transcriber Review & Edit semantics.
    //
    // S1 article-type and S5 references and S8 status are NOT
    // present here:
    //   - articleType is not a tracked field in dirtyFields (it's
    //     a render-time toggle, S.articleType)
    //   - references write directly to S.article (not dirtyFields)
    //     so no section-revert applies; the picker has its own
    //     cancel inside the modal
    //   - status is derived display only
    sectionFields: {
      scheduling:  ['revenueType'],
      credits:     ['photographer', 'showPhotoCredits', 'hideWriterTitles', 'showBusinessInByline', 'noByline'],   // v1.12.3; v1.12.22 noByline
      ctaBanner:   ['bannerStatement', 'bannerStatementNA', 'ctaButton', 'ctaText', 'ctaUrl'],
      identifiers: ['printIssueSource'],
      mediaFlags:  ['videoUrl', 'audioUrl'],
      // v1.5.31 — Photo Essay gallery. Registering here is what
      // gives the section its dirty border + Revert link for free
      // (renderSideSection reads S.dirtySections[sectionId], which
      // deriveDirtySections builds from this map).
      // v1.5.60 — galleryHeroMediaId retired; the hero is position 0.
      gallery:     ['galleryMediaIds']
    },

    // v1.1.0 — main-column fields, tracked for snapshot/dirty but
    // not grouped under a section-revert. Inline N/A toggles
    // (subTitleNA, bodyComplete) live here next to their parents.
    mainFields: [
      'name', 'subtitle', 'subTitleNA',
      'writerName', 'writerTitle', 'cowriterName', 'cowriterTitle',
      'teaser', 'shortSummary',
      'bodyHtml', 'bodyComplete'
    ],

    // v1.11.5 — RE form keys (snapshot + revert source).
    reFields: [
      'propertyAddress', 'listingPhase', 'propertyStatus',
      'propertyPrice', 'hidePrice', 'showPhaseTag', 'propertyMls', 'brokerage',
      'bedrooms', 'bathrooms', 'sqFt', 'propertyLink', 'propertyFeatures',
      'listingStatus', 'mainImageSrc', 'mainImageMediaId', 'mainImageAlt',
      'customerId'
    ],

    // Row-level fields (sit outside the meta-sections grid).
    // v1.1.0: kept for back-compat with snapshotOriginals walk;
    // values are now duplicated under mainFields where applicable.
    rowFields: {
      // v1.5.61 — assignment is READ-ONLY display now (Cadence Board owns it)
      body:       ['bodyComplete']
    },

    // v1.1.7 — Uploadcare transformation defaults. Per HC-16-A in
    // the header docblock, these should eventually move to TA-level
    // CMS fields with article-level override. For now they're
    // applied uniformly by the image-display helpers below. Edit
    // here to change the crop / quality / face-handling globally
    // until the schema migration ships.
    transforms: {
      // v1.11.3 — uncropped. Each place crops for itself (see header).
      main:        '-/resize/1600x/-/format/jpeg/-/quality/better/',
      og:          '-/scale_crop/2400x1260/smart_faces/-/format/jpeg/-/quality/better/',
      pickerThumb: '-/preview/240x240/-/format/auto/',
      // v1.11.2 — body photos in formats browsers cannot show (HEIC /
      // HEIF) are served converted. Everything else stays bare.
      inlineConvert: '-/format/jpeg/-/quality/better/'
    },

    // v1.1.8 — inline image size + alignment maps. Copied verbatim
    // from ta-rte v1.1.24 so the ASF inline editor and the
    // fullscreen RTE produce identical <figure class="rte-inserted-image">
    // body HTML. Do not diverge these from the RTE without updating
    // both — the saved article body must render the same regardless
    // of which editor produced it.
    imgSizePct: { small: '33%', medium: '50%', large: '75%', full: '100%' },
    imgAlignCss: {
      left:   'margin-left:0;margin-right:auto;',
      center: 'margin-left:auto;margin-right:auto;',
      right:  'margin-left:auto;margin-right:0;'
    },

    // Switch-style fields (boolean toggle, not text). Used by the
    // input handler to know not to compare string values.
    switchFields: {
      subTitleNA:         true,
      bannerStatementNA:  true,
      showPhotoCredits:   true,
      hideWriterTitles:     true,   // v1.12.3
      showBusinessInByline: true,   // v1.12.3
      noByline:           true,     // v1.12.22
      bodyComplete:       true,
      photoEssay:         true,
      videoArticle:       true
    },

    // sessionStorage key for post-RTE-reload restore.
    sessionStorageKey:    'asf:returnContext',
    sessionRestoreMaxAge: 90 * 1000   // 90s — guards against stale keys
  };

  // ═══════════════════════════════════════════════════════════════
  //  STATE — single source of truth for the overlay's lifecycle.
  //
  //  All mutations during Chunk C will go through small setters so
  //  re-render is deterministic; for Chunk B we mutate directly inside
  //  open() and the safety-net handlers.
  // ═══════════════════════════════════════════════════════════════
  var S = {
    open:             false,
    mode:             'edit', // v1.0.10: 'edit' | 'create'
    overlay:          null,   // root DOM node (.ta-asf)
    article:          null,   // hydrated article record (readArticles shape)
    media:            [],     // hydrated media items for this article
    articleType:      'standard',
    rtpExpanded:      true,
    rtpNAState:       {},     // { rtpId: true } — T2 N/A toggles (live state)
    rtpManualState:   {},     // { rtpId: true } — T3 manual confirmations
    editingSection:   null,   // 'identity' | 'positioning' | ... | null
    dirtyFields:      {},     // { fieldName: { from, to } } — Revert + save payload
    dirtySections:    {},     // { sectionId: true } — derived from dirtyFields
    bodyEditOpen:     false,  // true while InbxRTE is mounted on top
    saving:           false,
    lastEscHandler:   null,

    // ── Chunk C additions ──
    originalValues:   {},     // snapshot of article fields at open-time (revert source)
    originalNAState:  {},     // snapshot of NA state at open-time
    originalManual:   {},     // snapshot of manual-tier state at open-time
    techDrawerOpen:   false,
    toastEl:          null,
    toastTimer:       null,
    listenersBound:   false,  // guard against double-binding on re-render

    // ── v1.0.4: Picker modal state ──
    // Single picker instance, can be in 'media' or 'ref' mode.
    picker: {
      open:           false,
      kind:           null,    // 'media' | 'ref'
      mediaRole:      null,    // 'main-image' | 'interior-image' | 'og-image'
      refType:        null,    // 'mnls' | 'newsletter' | 'customer' | 'product'
      title:          '',      // displayed in picker header
      items:          [],      // currently-loaded items (subject to filter)
      allItems:       [],      // unfiltered set (for re-applying filter)
      selectedId:     null,    // currently-picked item id
      filterCustomer: '',
      filterProduct:  '',
      filterSearch:   '',
      inFlight:       false,   // true while attach is firing
      onConfirm:      null,    // callback (item) after successful attach
      replaceMediaId: null     // when replacing, the old media id to detach
    },

    // v1.0.4: Hidden file input for upload flow. Created lazily on first
    // upload action. Persisted across opens to avoid GC of the listener.
    fileInput:        null,

    // ── v1.5.35 ──
    // MEDIA rows created during THIS session. Scenario B has made them
    // in Webflow, but the page DOM was painted before they existed, so
    // hydrateAllMedia() cannot see them until a reload. Merged ahead of
    // the DOM rows. Per-open; dropped in publicClose().
    sessionMedia:     [],
    // Upload flight state. role = which slot the file is destined for.
    upload:           { busy: false, role: null, name: '', abort: null },
    // { fieldName: true } — filled by parseIdentityFromBody, drives the
    // "from text" provenance tag. Per-open.
    textFilled:       {}
  };

  // ═══════════════════════════════════════════════════════════════
  //  HELPERS
  // ═══════════════════════════════════════════════════════════════
  function esc(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function qs(root, sel) {
    return (root || document).querySelector(sel);
  }

  function qsa(root, sel) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  // Safe CSS background-image for use inside a style="" attribute.
  // The URL sits inside url('...') inside style="..." — a double-nested
  // string context that naive escaping (e.g. JSON.stringify) breaks
  // because outer attribute and inner CSS both use quote chars.
  // Solution: percent-encode the problem characters.
  function cssBg(url) {
    if (!url) return '';
    var safe = String(url)
      .replace(/&/g, '&amp;')
      .replace(/'/g, '%27')
      .replace(/"/g, '%22')
      .replace(/\(/g, '%28')
      .replace(/\)/g, '%29');
    return "background-image:url('" + safe + "');";
  }

  // ─── v1.1.7 — Uploadcare URL transform helpers ─────────────────
  //
  // Apply Uploadcare CDN transformations (crop, format, quality)
  // to image URLs before rendering. See CFG.transforms for the
  // current defaults and HC-16-A in the header for the schema
  // migration plan.
  //
  // All four helpers are idempotent on non-Uploadcare URLs —
  // those pass through unchanged so fixture / external images
  // don't break.

  function isUploadcareUrl(url) {
    if (!url) return false;
    var s = String(url);
    return s.indexOf('ucarecdn.com')  !== -1 ||
           s.indexOf('ucarecd.net')   !== -1;
  }

  // Splits a Uploadcare URL down to base = scheme + host + UUID +
  // trailing slash. Drops any transform chain AND any appended
  // filename (Uploadcare URLs are commonly stored as `…/uuid/file.jpg`
  // where the filename is decorative; transforms applied directly
  // after the filename are a less-supported URL form and can break
  // some Uploadcare features). Regex-matches the UUIDv4 path
  // segment so this works regardless of what comes after.
  function stripUploadcareTransforms(url) {
    if (!isUploadcareUrl(url)) return url || '';
    var s = String(url);
    // scheme://host/{uuid}/  — UUIDv4 = 8-4-4-4-12 hex with dashes
    var m = s.match(/^(https?:\/\/[^\/]+\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/)/i);
    if (m) return m[1];
    // Fallback for non-UUID Uploadcare URLs (rare): try /-/ split.
    var idx = s.indexOf('/-/');
    if (idx === -1) {
      return s.charAt(s.length - 1) === '/' ? s : (s + '/');
    }
    var base = s.slice(0, idx);
    return base.charAt(base.length - 1) === '/' ? base : (base + '/');
  }

  // Apply a transform string (e.g. '-/scale_crop/1200x1200/.../')
  // onto a URL. Strips any existing transform chain first so we
  // never double-apply. Non-Uploadcare URLs pass through.
  function applyUploadcareTransform(url, transform) {
    if (!url) return '';
    if (!isUploadcareUrl(url)) return url;
    var base = stripUploadcareTransforms(url);
    if (!transform) return base;
    // Strip leading '/' from transform if present so we don't get '//'.
    if (transform.charAt(0) === '/') transform = transform.slice(1);
    return base + transform;
  }

  // ── Surface-specific display URL helpers ──
  // These pull the transform from CFG.transforms so the strings
  // are configurable in one place. Future: read article-level
  // override field, then TA-level default, then CFG default.
  function mainImageDisplayUrl(url) {
    return applyUploadcareTransform(url, CFG.transforms.main);
  }
  // v1.5.21 — preview-only URL: resize width, keep the image's own
  // aspect. The zone preview must never reshape/crop the source
  // (mainImageDisplayUrl's square crop stays for the render contract).
  function mainImagePreviewUrl(url) {
    return applyUploadcareTransform(url, '-/resize/1200x/-/format/auto/');
  }
  function ogImageDisplayUrl(url) {
    return applyUploadcareTransform(url, CFG.transforms.og);
  }
  // v1.12.42 — a photo preview trimmed to the faces, at twice its box (HC-P-FIP-11).
  function faceUrl(url, w, h) {
    return window.IxUc && IxUc.faces ? IxUc.faces(url, w, h) : pickerThumbUrl(url);
  }
  function pickerThumbUrl(url) {
    return applyUploadcareTransform(url, CFG.transforms.pickerThumb);
  }

  // v1.3.5: strip any Uploadcare /-/transform/.../ tail so S.article.{main,og}ImageSrc
  // carries only the base CDN URL ({cdn}/{uuid}/). Make SetVars own the transforms.
  function stripUcTransforms(url) {
    if (!url || typeof url !== 'string') return url || '';
    var i = url.indexOf('/-/');
    return i === -1 ? url : url.slice(0, i + 1);
  }

  // v1.3.5: character-counter markup for any field in CFG.limits.
  // Emitted inside the .asf-field wrapper, below the input. Live-updated
  // by onDelegatedInput after handleFieldEdit (see ~line 6086 area).
  function renderCharCounter(field, value) {
    var max = CFG.limits && CFG.limits[field];
    if (!max) return '';
    var len = (value == null ? '' : String(value)).length;
    var cls = 'asf-char-counter';
    if (len >= max)            cls += ' at';
    else if (len >= max * 0.85) cls += ' near';
    return '<span class="' + cls + '" data-counter-for="' + esc(field) + '"' +
           ' data-counter-max="' + max + '">' + len + '/' + max + '</span>';
  }

  /* v1.5.47 — styles for the locked-control note. Injected so no CSS
     version bump is needed; fold into the next ta-asf CSS and delete. */
  function ensureAsfV47Styles() {
    if (document.getElementById('asf-v47-styles')) return;
    var st = document.createElement('style');
    st.id = 'asf-v47-styles';
    st.textContent =
      '.ta-asf .asf-field-note{font-family:"DM Mono",monospace!important;' +
      'font-size:9px!important;letter-spacing:.04em!important;' +
      'text-transform:uppercase!important;color:#8a8578!important;' +
      'margin-top:4px!important;display:block!important;}' +
      '.ta-asf select.asf-select[disabled]{background:#f4f2ec!important;' +
      'color:#6f6a5e!important;cursor:not-allowed!important;opacity:1!important;}';
    document.head.appendChild(st);
  }

  function log() {
    if (!window.console || !console.log) return;
    var args = Array.prototype.slice.call(arguments);
    args.unshift('[ASF v' + VERSION + ']');
    console.log.apply(console, args);
  }

  function warn() {
    if (!window.console || !console.warn) return;
    var args = Array.prototype.slice.call(arguments);
    args.unshift('[ASF v' + VERSION + ']');
    console.warn.apply(console, args);
  }

  function parseIssueNo(s) {
    if (!s) return '';
    var m = String(s).match(/(\d+)/);
    return m ? m[1] : '';
  }

  function mapStatus(hash) {
    if (!hash) return 'draft';
    return String(hash).toLowerCase();
  }

  // ═══════════════════════════════════════════════════════════════
  //  TD-211 (v1.4.0) — EDIT-MODE HYDRATION for ad / event / realestate
  //
  //  Source: the Workbench Read webhook (TA_CONFIG.makeWorkbenchRead).
  //  It returns { asset: { name, slug, publishStatus, fieldData:{...} },
  //  media: [{ id, fieldData:{...} }] } for ALL 4 asset types. We map
  //  the asset.fieldData (Webflow slug keys) → ASF state keys, seed a
  //  blank shape, then applyPrefill().
  //
  //  fieldData KEYS = Webflow field SLUGS (per data-ref §3). Where a
  //  slug is not yet confirmed, the map value is an ARRAY of candidate
  //  slugs tried in order — first non-empty wins; all-miss logs a warn.
  //  This guarantees a wrong/renamed slug shows as an empty field +
  //  console warning, never silent data corruption (Bug-Class-#7 safe).
  // ═══════════════════════════════════════════════════════════════

  // value: Webflow slug (string) OR [candidate slugs] tried in order.
  var ARTICLE_HYDRATE_MAP = {
    // Verified against live 120 Workbench Read response (article).
    name:             'name',
    slug:             'slug',
    subtitle:         'sub-title',
    // v1.5.57 — HC-12/13/14 slugs retained for reference only. They are
    // no longer read, written, or expected; the CMS fields are deleted.
    // Listing them in the hydrate map made ASF warn about missing
    // fieldData on every open for fields we removed on purpose.
    // subTitleNA:       'sub-title-na-2',   DEPRECATED v1.5.56
    bannerStatement:  'banner-statement',
    // bannerStatementNA:'banner-statement-na-2',   DEPRECATED v1.5.56
    teaser:           'post-summary',
    shortSummary:     'short-article-summary',
    printIssueSource: 'print-issue',
    // v1.5.42 — CORRECTED. These pointed at the COMBINED display fields:
    //   writer-name  holds "wr, wrti"   (writer name + title)
    //   writer-title holds "cow, cowt"  (CO-writer name + title, misnamed)
    // Hydration therefore loaded the joined string into the atomic
    // Writer box and the co-writer pair into Writer Title. Saving then
    // wrote that back and rebuilt the combined field from the corrupted
    // atomic — the values degrade a little more on every save.
    // The atomic slugs are writername / writertitle, confirmed against
    // the live record. The combined fields are derived by Scenario G
    // and must never be read back into an input.
    writerName:       'writername',
    writerTitle:      'writertitle',
    cowriterName:     'co-writername',
    cowriterTitle:    'co-writertitle',
    photographer:     'photographer',
    showPhotoCredits: 'show-photo-credits',
    hideWriterTitles:     'hide-writer-titles',       // v1.12.3
    showBusinessInByline: 'show-business-in-byline',  // v1.12.3
    noByline:         'no-byline',                    // v1.12.22 (ASF Rethink A3)
    photoEssay:       'photo-essay-article',
    videoArticle:     'video-article',
    // v1.11.0 — Paid Article switch (ta-asf-article). Live 24 Sept; read
    // here so hydrate loads it and the save verifier can check it.
    isPaid:           'paid-article',
    videoUrl:         'video-url',
    audioUrl:         'audio-url',
    // bodyComplete:     'body-complete-2',   DEPRECATED v1.5.56
    bodyStatus:       'body-status',
    // CTA — confirmed present in live fieldData
    ctaButton:        'cta-button-text',
    ctaText:          'cta-text',
    redirectLink:     'redirect-link',
    // body — read for continuity; NOT re-written via updateAsset
    bodyHtml:         ['post-body-html', 'post-body'],
    // main image — the ULC link field (native main-image is null; URL-only render)
    mainImageSrc:     'main-image-ulc-link---1-1-ratio',   // v1.12.4: native main-image is being deleted
    mainImageMediaId: 'main-image-media-id',
    // v1.5.44 — alt + OG are always-sent now, so they must be verifiable.
    // Both OG slugs are written from one source by Scenario G 120; either
    // one confirming is proof the write landed (verifySave is ANY-slug).
    mainImageAlt:     'alt-text-for-image',
    ogImageSrc:       'main-image-for-og',   // v1.12.4: og-image-url is being deleted
    // v1.5.39 — gallery. media-items is confirmed (it is the field
    // module 40 already appends to).
    // v1.5.60 — this is now the ONLY gallery key. The hero is
    // media-items[0], so hydrating the array hydrates the hero too.
    // There is nothing left that the verifier cannot check.
    galleryMediaIds:  'media-items',
    // refs (ids)
    mnlsId:           'major-nl-section',
    sectionId:        'section',
    customerId:       'associated-business-coc',
    productId:        'product',
    newsletterId:     'associated-newsletter'
  }

  // v1.11.10 — ADS: the live slugs Scenario 104 v10.2 writes and G v8
  // updates, keyed by the state keys the ad form actually uses. Banner =
  // main picker, sidebar = og picker, splash = splash picker; each picture
  // is the single source for its own field. HC-P-S11-5.
  var AD_HYDRATE_MAP = {
    adName:         'name',
    slug:           'slug',
    mainImageSrc:   'img-main',                // v1.12.24 (F1): the one picture; the Ad Type says what it is
    addType:        'add-type',                // v1.12.24 (F1)
    textAdTitle:    'short-title',
    textAdText:     'short-text',
    lbpPhotoLink:   'lbp-photo-link',
    lbpTeaserText:  'lbp-teaser-text',
    lbpRichText:    'short-text-link',         // label "LBP Rich Text" (Bug Class #7)
    redirectLink:   'redirect-link',           // the click (Redirect Link – GO)
    customerId:     ['associated-advertiser', 'customer'],
    customerName:   'customer-name',
    productId:      'product'
  };
  // What an ad edit sends, by the key Scenario G v8 takes. HC-P-S11-4.
  var AD_SAVE_KEYS = {
    adName: 'adName', customerId: 'customerId', customerName: 'customerName', productId: 'productId',
    mainImageSrc: 'imageSrc', addType: 'addType',   // v1.12.24: imageSrc is renamed to the Ad Type's key in buildSavePayload
    textAdTitle: 'textAdTitle', textAdText: 'textAdText', lbpPhotoLink: 'lbpPhotoLink',
    lbpTeaserText: 'lbpTeaserText', lbpRichText: 'lbpRichText', redirectLink: 'redirectLink'
  };
  // Picture ids ride with their picture; they are not fields of their own.
  var AD_SAVE_SKIP = { mainImageMediaId: 1, ogImageMediaId: 1, splashImageMediaId: 1,
                       mainImageAlt: 1, splashImageAlt: 1 };
  var AD_VERIFY_MAP = {
    adName: 'name', customerId: ['associated-advertiser', 'customer'], customerName: 'customer-name',
    productId: 'product', bannerImageSrc: 'img-main', sidebarImageSrc: 'img-main',   // v1.12.24
    splashImageSrc: 'img-main', addType: 'add-type', textAdTitle: 'short-title', textAdText: 'short-text',
    lbpPhotoLink: 'lbp-photo-link', lbpTeaserText: 'lbp-teaser-text', lbpRichText: 'short-text-link',
    redirectLink: 'redirect-link'
  };

  // v1.11.10 — EVENTS: the live slugs (data reference 2H, and what 104
  // v10.2 writes). Also the verify map for event edits. Dates are read
  // from event-start / event-end and split in the title's time zone by
  // eventDatesFrom(); they are listed here so the verifier knows them.
  var EV_HYDRATE_MAP = {
    eventName:               ['name', 'event-name'],
    slug:                    'slug',
    eventDescription:        'event-description',
    eventStartDate:          'event-start',
    eventEndDate:            'event-end',
    eventLocation:           'event-location',
    eventVenueStreetAddress: 'event-address',
    eventVenueCity:          'event-city',
    eventVenueState:         'event-state',
    eventVenueZip:           'venue-zip',
    eventVenueRoom:          'venue-room',
    eventLink:               'event-link',      // "Event Link - GO", what 206 reads
    eventSponsorCredit:      'event-sponsor-credit',
    mainImageSrc:            'img-main'   // v1.12.13
  };
  // The keys Scenario G v8's event route takes. HC-P-S11-4.
  var EVENT_G_KEYS = { eventName: 1, eventDescription: 1, eventLocation: 1, eventVenueRoom: 1,
    eventVenueStreetAddress: 1, eventVenueCity: 1, eventVenueState: 1, eventVenueZip: 1,
    eventStartDate: 1, eventStartTime: 1, eventEndDate: 1, eventEndTime: 1, eventLink: 1,
    eventSponsorCredit: 1, mainImageSrc: 1, mainImageMediaId: 1 };
  var EV_DATE_KEYS = ['eventStartDate', 'eventStartTime', 'eventEndDate', 'eventEndTime'];

  // Split a stored date-time into the date and time boxes, in the title's
  // time zone. hasTime false (no dt-time / dt-end-time on the record)
  // leaves the time box empty: 104 stores 00:00 when no time was given.
  function titleTz() { return (window.TA_CONFIG && window.TA_CONFIG.titleTimezone) || 'America/New_York'; }   // HC-P-S11-6
  function splitDateTime(iso, hasTime) {
    if (!iso) return { date: '', time: '' };
    var d = new Date(iso);
    if (isNaN(d.getTime())) return { date: String(iso).slice(0, 10), time: '' };
    try {
      var parts = {};
      new Intl.DateTimeFormat('en-CA', { timeZone: titleTz(), year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d)
        .forEach(function (p) { parts[p.type] = p.value; });
      return { date: parts.year + '-' + parts.month + '-' + parts.day,
               time: hasTime ? (parts.hour + ':' + parts.minute) : '' };
    } catch (e) {
      return { date: String(iso).slice(0, 10), time: '' };
    }
  }
  function eventDatesFrom(fd) {
    fd = fd || {};
    var st = splitDateTime(fd['event-start'], !!String(fd['dt-time'] || '').trim());
    var en = splitDateTime(fd['event-end'], !!String(fd['dt-end-time'] || '').trim());
    return { eventStartDate: st.date, eventStartTime: st.time, eventEndDate: en.date, eventEndTime: en.time };
  }

  // v1.11.5 — live RE LISTINGS slugs (Webflow screenshot, 26 Sept).
  // Also the verify map for RE edit saves (verifySlugsFor).
  var RE_HYDRATE_MAP = {
    propertyAddress:  'name',                  // Address
    slug:             'slug',
    propertyMls:      'mls-number',
    propertyPrice:    'property-price',        // Number
    hidePrice:        'hide-price',            // Switch (HYDRATE_BOOL_KEYS)
    hidePhaseTag:     'hide-phase-tag',        // v1.11.15 — Switch; the form shows its opposite as showPhaseTag
    listingPhase:     'listing-phase',         // Option id
    propertyStatus:   'phase-note',            // Phase Note (state key kept for 104)
    bedrooms:         'bedrooms',
    bathrooms:        'bathrooms',
    sqFt:             'sq-ft',
    brokerage:        'brokerage',
    propertyFeatures: 'property-description',  // Description (state key kept for 104)
    propertyLink:     'listing-link',
    listingStatus:    'listing-status',        // Record Status option id
    mainImageSrc:     'img-main',              // v1.12.14 (was property-image-link, Photo URL)
    mainImageMediaId: 'hero-image-media-item', // Photo (MEDIA)
    customerId:       'listing-agent-customer' // Agent
  };

  // Resolve one mapped value: slug string or candidate array → first
  // non-empty fieldData value. Returns '' on total miss (caller logs).
  function pickField(fieldData, spec) {
    var cands = (typeof spec === 'string') ? [spec] : (spec || []);
    for (var i = 0; i < cands.length; i++) {
      var raw = fieldData[cands[i]];
      if (raw == null) continue;
      // Webflow reference fields come back as id strings or {id} objects.
      if (typeof raw === 'object') {
        if (raw.id) return String(raw.id);
        continue;
      }
      var v = String(raw).trim();
      if (v !== '') return v;
    }
    return '';
  }

  /* ── v1.6.5 · BOOLEAN KEYS ─────────────────────────────────────
     Keys whose fieldData value is a boolean and must NOT be routed
     through pickField, which stringifies. Declared per key rather
     than sniffed from the value, because sniffing would make the
     mapper's behaviour depend on what the record happens to hold
     and a boolean field is a boolean whether or not it is set.

     Add a key here the moment a switch field joins any map. */
  var HYDRATE_BOOL_KEYS = {
    showPhotoCredits: 1,
    hideWriterTitles:     1,   // v1.12.3
    showBusinessInByline: 1,   // v1.12.3
    noByline:         1,   // v1.12.22
    photoEssay:       1,
    videoArticle:     1,
    isPaid:           1,   // v1.11.0
    hidePrice:        1,   // v1.11.5 — RE hide-price switch
    hidePhaseTag:     1    // v1.11.15 — RE hide-phase-tag switch
  };

  /* Webflow returns real booleans through the v2 API, but 120 is a
     JSON hop and a scenario can stringify on the way. Accept both,
     and treat a genuinely absent field as FALSE rather than as a
     miss — a switch that is off is a value, not missing data. */
  function toBool(raw) {
    if (raw === true  || raw === false) return raw;
    if (raw === null  || raw === undefined) return false;
    if (typeof raw === 'number') return raw !== 0;
    var v = String(raw).trim().toLowerCase();
    if (v === '' || v === 'false' || v === '0' || v === 'no' || v === 'off') return false;
    return true;
  }

  function pickBool(fieldData, spec) {
    var cands = (typeof spec === 'string') ? [spec] : (spec || []);
    for (var i = 0; i < cands.length; i++) {
      if (Object.prototype.hasOwnProperty.call(fieldData, cands[i])) {
        return toBool(fieldData[cands[i]]);
      }
    }
    return false;
  }

  function mapFieldDataToState(assetType, fieldData) {
    var map = (assetType === 'article') ? ARTICLE_HYDRATE_MAP
            : (assetType === 'ad')    ? AD_HYDRATE_MAP
            : (assetType === 'event') ? EV_HYDRATE_MAP
            : RE_HYDRATE_MAP; // realestate
    var out = {};
    var misses = [];
    for (var key in map) {
      if (!map.hasOwnProperty(key)) continue;
      /* v1.6.5 — booleans bypass pickField entirely. They are never
         reported as misses: false is the answer, not the absence of
         one, and warning on it trained the console to be ignored. */
      if (HYDRATE_BOOL_KEYS[key]) {
        out[key] = pickBool(fieldData, map[key]);
        continue;
      }
      var val = pickField(fieldData, map[key]);
      if (val === '') {
        misses.push(key + ' (' + JSON.stringify(map[key]) + ')');
      } else {
        // image-src keys get UC-transform stripping for consistency
        out[key] = /ImageSrc$|Src$/.test(key) ? stripUcTransforms(val) : val;
      }
    }
    // v1.11.15 — the form works with Show phase tag, the record stores Hide.
    if (assetType === 'realestate') {
      out.showPhaseTag = !out.hidePhaseTag;
      delete out.hidePhaseTag;
    }
    // v1.11.10 — event dates and times, split in the title's time zone.
    if (assetType === 'event') {
      var dts = eventDatesFrom(fieldData);
      EV_DATE_KEYS.forEach(function (k) { out[k] = dts[k]; });
      S.evPatternBase = String(fieldData['date-pattern'] || '');   // v1.12.9: an edit keeps Multiple
      misses = misses.filter(function (x) { return !/^eventEndDate /.test(x); });   // no end date is normal
    }
    if (misses.length) {
      warn('hydrate ' + assetType + ': no fieldData for → ' + misses.join(', ') +
           ' — confirm slugs against live record (data-ref §3)');
    }
    return out;
  }

  // ASYNC hydrate for ad/event/RE via Workbench Read webhook.
  // Resolves to { fields, media } or null on failure.
  /* v1.12.26 (Make credits) — the Data Worker's address, read the way ix-intake-read and ix-media-library read it:
     TA_CONFIG.planBoard (or planList) with its route taken off. '' = this page has no Data Worker. */
  function asfDataWorkerBase() {
    var c = window.TA_CONFIG || {};
    return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, '');
  }

  function hydrateAssetViaWebhook(assetType, assetId) {
    var cfg = window.TA_CONFIG || {};
    var base = asfDataWorkerBase();   // v1.12.26: the Data Worker first; Scenario 120 only where there is none
    var hook = cfg.makeWorkbenchRead;
    if (!base && !hook) {
      warn('hydrateAssetViaWebhook: no Data Worker (TA_CONFIG.planBoard) and makeWorkbenchRead not configured');
      return Promise.resolve(null);
    }
    if (!assetId || String(assetId).trim() === '') {
      // v1.5.11: a blank id makes 120 return "Accepted" (not JSON) → blank
      // form. Refuse outright so the caller can show a real error.
      warn('hydrateAssetViaWebhook: EMPTY assetId — refusing to read (120 would return "Accepted")');
      return Promise.resolve(null);
    }
    var url;
    if (base) {
      var ta = String(cfg.taItemId || '').trim();
      url = base + '/asset?type=' + encodeURIComponent(assetType) + '&id=' + encodeURIComponent(assetId) +
            (/^[0-9a-f]{24}$/.test(ta) ? '&taId=' + ta : '');
      log('Edit open read from the Data Worker (/asset), not Scenario 120 · ' + assetType + ' ' + assetId);
    } else {
      url = hook + (hook.indexOf('?') === -1 ? '?' : '&') +
            'assetType=' + encodeURIComponent(assetType) +
            '&assetId='  + encodeURIComponent(assetId);
      log('Edit open read from Scenario 120 (this page has no TA_CONFIG.planBoard) · ' + assetType + ' ' + assetId);
    }

    // v1.5.10: in-flight coalescing REMOVED — it handed a cached/consumed
    // promise to a second same-asset caller (Workbench re-open + edit-open
    // after save) and blanked the edit form. Retry already covers stampede.
    return fetchJsonWithRetry(url, 1)
      .then(function (body) {
        var asset = (body && body.asset) || {};
        var fieldData = asset.fieldData || {};
        var fields = mapFieldDataToState(assetType, fieldData);
        // identity always available at top level
        if (asset.name && !fields.adName && !fields.eventName && !fields.propertyAddress) {
          // seed a generic name into the type's primary name key
          if (assetType === 'ad')    fields.adName        = asset.name;
          if (assetType === 'event') fields.eventName     = asset.name;
          if (assetType === 'realestate') fields.propertyAddress = asset.name;
        }
        if (asset.slug) fields.slug = asset.slug;
        fields.id = assetId;
        // v1.5.5: 120 returns `media` as a BARE OBJECT when there's exactly
        // one media item (and [] when none). Coerce to array so callers can
        // .map() safely. Mirrors the Workbench's normalizeMedia.
        var media = (body && body.media);
        if (!media) media = [];
        else if (!Array.isArray(media)) media = [media];
        return { fields: fields, media: media };
      })
      .catch(function (err) {
        warn('hydrateAssetViaWebhook failed', err);
        return null;
      });
  }

  // v1.5.7: GET a URL expecting JSON; on non-OK status OR non-JSON body,
  // wait `delayMs` and retry up to `retries` more times. Make webhooks
  // reject overflow requests with 410 / plain text ("Accepted" / "There is
  // no scenario listening") under concurrent load; a single retry a beat
  // later lands when the in-flight slot frees (history shows real runs are
  // instant-success). Throws only after the final attempt fails.
  function fetchJsonWithRetry(url, retries, delayMs) {
    if (retries == null) retries = 1;
    if (delayMs == null) delayMs = 1000;
    return fetch(url, { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (text) {
          if (!r.ok) {
            throw new Error('HTTP ' + r.status + (text ? ' · ' + text.slice(0, 60) : ''));
          }
          // Make returns a plain-text ack ("Accepted") or error ("There is
          // no scenario listening...") instead of JSON when it rejects/queues.
          var trimmed = (text || '').trim();
          if (!trimmed || trimmed[0] !== '{' && trimmed[0] !== '[') {
            throw new Error('non-JSON body: ' + trimmed.slice(0, 60));
          }
          try { return JSON.parse(trimmed); }
          catch (e) { throw new Error('JSON parse failed: ' + trimmed.slice(0, 60)); }
        });
      })
      .catch(function (err) {
        if (retries > 0) {
          warn('fetchJsonWithRetry: ' + (err && err.message) + ' — retrying in ' + delayMs + 'ms');
          return new Promise(function (res) { setTimeout(res, delayMs); })
            .then(function () { return fetchJsonWithRetry(url, retries - 1, delayMs); });
        }
        throw err;
      });
  }

  function hasDirty() {
    for (var k in S.dirtyFields) {
      if (Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) return true;
    }
    return false;
  }

  // ═══════════════════════════════════════════════════════════════
  //  HELPERS · Chunk C additions
  //
  //  Toast surface, originals snapshot, dirty derivation, small DOM
  //  utilities for delegated event handling. Kept separate from the
  //  Chunk B helper block above so the diff stays auditable.
  // ═══════════════════════════════════════════════════════════════

  // Single-instance toast. CSS classes from ta-asf-v1.0.0.css:
  //   .asf-toast (.show / .success / .error)
  function toast(msg, kind) {
    if (!S.overlay) return;
    kind = kind || 'info';

    // Reuse the existing toast node if present; otherwise create one.
    if (!S.toastEl || !S.toastEl.parentNode) {
      S.toastEl = document.createElement('div');
      S.toastEl.className = 'asf-toast';
      S.overlay.appendChild(S.toastEl);
    }
    // Reset kind classes
    S.toastEl.className = 'asf-toast' + (kind === 'success' ? ' success' : kind === 'error' ? ' error' : '');
    S.toastEl.textContent = String(msg);
    // v1.11.6 — remembered so closeAfterSuccess() can hand it to the page.
    S.lastSuccessMsg = (kind === 'success') ? String(msg) : '';

    // Force reflow before adding .show so the transition runs even on
    // back-to-back toasts.
    /* eslint-disable no-unused-expressions */
    S.toastEl.offsetHeight;
    /* eslint-enable no-unused-expressions */
    S.toastEl.classList.add('show');

    if (S.toastTimer) clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(function () {
      if (S.toastEl) S.toastEl.classList.remove('show');
      S.toastTimer = null;
    }, kind === 'error' ? 4500 : 2800);
  }

  // v1.11.6 — close after a confirmed write without losing the toast.
  // The in-form toast dies with the overlay, so hand the message to the
  // page-level IxToast rail when it is loaded; otherwise hold the form
  // open long enough to read it.
  function closeAfterSuccess() {
    var msg = S.lastSuccessMsg || '';
    var ix  = window.IxToast && typeof window.IxToast.show === 'function';
    if (msg && ix) {
      try { window.IxToast.show(msg, 'ok'); }
      catch (e) { warn('IxToast.show failed', e); ix = false; }
    }
    setTimeout(publicClose, (msg && ix) ? 350 : 2400);
  }

  // Snapshot the editable subset of S.article into S.originalValues
  // so cancel-section / cancel-newsletter can revert without a re-hydrate.
  function snapshotOriginals() {
    // v1.11.0 — the Article module re-takes its baseline when this moves.
    S.baseSeq = (S.baseSeq || 0) + 1;
    var a = S.article || {};
    var snap = {};
    var allFields = [];
    var sf = CFG.sectionFields;
    for (var sec in sf) {
      if (!Object.prototype.hasOwnProperty.call(sf, sec)) continue;
      allFields = allFields.concat(sf[sec]);
    }
    // v1.1.0: include main-column fields in the originals snapshot
    // so any field in main (title, subtitle, writers, teaser, etc.)
    // is revertable via close-with-dirty confirm + cancel-newsletter.
    if (CFG.mainFields && CFG.mainFields.length) {
      allFields = allFields.concat(CFG.mainFields);
    }
    allFields = allFields.concat(CFG.rowFields.assignment, CFG.rowFields.body);
    // v1.11.5 — RE keys, so cancel reverts an edited listing to its
    // saved value. Harmless for other types (they hold no such keys).
    if (S.assetType === 'realestate' && CFG.reFields) allFields = allFields.concat(CFG.reFields);
    // v1.11.10 — events and ads: every key on the form, so cancel always
    // has the saved value to return to.
    if (S.assetType === 'event' || S.assetType === 'ad') allFields = allFields.concat(Object.keys(a));
    for (var i = 0; i < allFields.length; i++) {
      var k = allFields[i];
      snap[k] = (k in a) ? a[k] : null;
    }
    S.originalValues = snap;

    // RTP NA/Manual originals: NA is sourced from article flags (HC-12, HC-13);
    // for CTA there's no persisted source so we treat false as original.
    S.originalNAState = {
      subtitle: !!a.subTitleNA,
      banner:   !!a.bannerStatementNA,
      cta:      false
    };
    S.originalManual = {};   // manual tier (sponsor-ok, edit-pass) — always false at open

    // Seed live rtpNAState from article flags so the RTP panel matches reality.
    S.rtpNAState = {
      subtitle: S.originalNAState.subtitle,
      banner:   S.originalNAState.banner,
      cta:      S.originalNAState.cta
    };
    S.rtpManualState = {};
  }

  // v1.0.17 — TD-186: external creation surfaces (Transcriber, Bundles
  // cascade, Generator, Upload) pre-populate ASF fields via the public
  // open({ mode:'create', prefill: {...} }) API. Each non-null entry is
  // written to BOTH S.article (so curVal() fallback + body editor see
  // it) AND S.dirtyFields (so it counts as a pending change for save
  // payload + dirty styling + cancel-section revert). Caller is the
  // sole source of values — ASF does not invent any data.
  //
  // Recognized prefill keys: every property of blankArticle(). Common
  // Transcriber fields are name, subtitle, teaser, shortSummary,
  // bodyHtml, writerName, writerTitle, cowriterName, cowriterTitle.
  // Unrecognized keys still land in S.article + dirtyFields but are
  // silently dropped at createAsset payload time (explicit field list).
  //
  // Empty-string and null values are treated as "not present" and
  // skipped, so the caller can pass a uniform `{ name: parsed || '' }`
  // shape without producing fake dirty fields for unidentified content.
  function applyPrefill(prefill) {
    if (!prefill || typeof prefill !== 'object') return;
    var count = 0;
    for (var k in prefill) {
      if (!Object.prototype.hasOwnProperty.call(prefill, k)) continue;
      var v = prefill[k];
      // Skip null / undefined / empty string — those represent
      // "unidentified" per the no-AI principle. Boolean false IS a
      // meaningful value (e.g. showPhotoCredits: false), so we keep it.
      if (v == null) continue;
      if (typeof v === 'string' && v === '') continue;
      if (typeof v === 'string') v = /html|body/i.test(k) ? fixMojibake(v) : cleanLine(v);   // v1.11.14
      S.article[k] = v;
      S.dirtyFields[k] = { from: (k in S.originalValues ? S.originalValues[k] : ''), to: v };
      count++;
    }
    deriveDirtySections();
    log('applyPrefill — populated ' + count + ' field(s)', Object.keys(prefill));
  }

  // Loose equality that treats null/undefined/'' as equivalent, so an
  // untouched empty field doesn't get flagged dirty on focus-blur.
  function fieldsEqual(a, b) {
    if (a == null && (b === '' || b == null)) return true;
    if (b == null && (a === '' || a == null)) return true;
    if (typeof a === 'boolean' || typeof b === 'boolean') return !!a === !!b;
    return String(a) === String(b);
  }

  function deriveDirtySections() {
    var out = {};
    var sf = CFG.sectionFields;
    for (var sec in sf) {
      if (!Object.prototype.hasOwnProperty.call(sf, sec)) continue;
      var fields = sf[sec];
      for (var i = 0; i < fields.length; i++) {
        if (S.dirtyFields[fields[i]]) { out[sec] = true; break; }
      }
    }
    S.dirtySections = out;
  }

  // Minimal closest() polyfill wrapper; preferred over IIFE-internal
  // closures so each handler is testable.
  function closestEl(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  function isDisabled(el) {
    return !!(el && (el.disabled || el.getAttribute('aria-disabled') === 'true'));
  }


  // True when an endpoint is still a placeholder (HC-15 / HC-16 unresolved).
  function isPlaceholderEndpoint(url) {
    return !url || /^__HC\d+_PLACEHOLDER__$/.test(String(url));
  }

  // ═══════════════════════════════════════════════════════════════
  //  CMS HYDRATION — Article
  //
  //  Reads the hidden .articles-wrapper[data-article-id=...] element
  //  rendered by Webflow's Collection List. Shape matches Studio's
  //  readArticles() output exactly (Studio v1.3.7 line 1528+), so
  //  downstream consumers (RTP, save payload, OG preview) can use
  //  identical keys. Three new flag sentinels added for HC-12/13/14.
  // ═══════════════════════════════════════════════════════════════
  /* v1.5.59 — derive the render-time type toggle from the persisted
     flags. Extracted so BOTH edit paths use it: the synchronous DOM
     hydrate AND the async webhook hydrate. Only the first had it. */
  function seedArticleTypeFromFlags(src) {
    var a = src || S.article || {};
    /* v1.6.5 — coerce at the point of use as well as at the mapper.
       The mapper is the fix; this is the guard. S.article is written
       from four places and a truthy "false" reaching this ternary is
       exactly the failure that shipped, so it is tested here too. */
    S.articleType = toBool(a.photoEssay) ? 'photo-essay'
                  : (toBool(a.videoArticle) ? 'video' : 'standard');
    log('articleType seeded \u2192 ' + S.articleType +
        ' (photoEssay=' + toBool(a.photoEssay) +
        ', videoArticle=' + toBool(a.videoArticle) +
        ', raw photoEssay=' + JSON.stringify(a.photoEssay) + ')');
    return S.articleType;
  }

  function hydrateArticle(articleId) {
    if (!articleId) return null;
    var el = document.querySelector(
      '.articles-wrapper[data-article-id="' + articleId + '"]'
    );
    if (!el) {
      warn('hydrateArticle: no .articles-wrapper found for', articleId);
      return null;
    }
    var d = el.dataset || {};

    // Rich Text body — cannot bind to data-attribute in Webflow, so
    // we read innerHTML from the .article-body-source RTE element.
    var bodyEl = el.querySelector('.article-body-source');
    var bodyHtml = bodyEl ? bodyEl.innerHTML : '';

    // Switch sentinels — Webflow Switch fields can't bind to
    // data-attributes either, so we use Conditional Visibility:
    /* ── v1.5.57 · presence IS the signal, confirmed empirically ────────
       v1.5.56 assumed Webflow leaves conditionally-hidden elements in the
       DOM carrying w-condition-invisible. It does not: on a page with 200
       article wrappers only 7 carried .article-flag-photo-essay, exactly
       matching the 7 photo essays. Webflow omits the element entirely.

       So a bare presence check was right all along. The :not() guard is
       kept as a no-op safety net in case Webflow's behaviour differs by
       element type or nesting, but presence is what actually decides. */
    function flagOn(cls) {
      var n = el.querySelector('.' + cls);
      if (!n) return false;
      if (String(n.className || '').indexOf('w-condition-invisible') > -1) return false;
      try { if (n.style && n.style.display === 'none') return false; } catch (e) {}
      return true;
    }

    var showPhotoCredits  = flagOn('article-flag-photo-credits');
    var photoEssay        = flagOn('article-flag-photo-essay');
    var videoArticle      = flagOn('article-flag-video-article');
    var hideWriterTitles     = flagOn('article-flag-hide-writer-titles');       // v1.12.3
    var showBusinessInByline = flagOn('article-flag-show-business-in-byline');  // v1.12.3

    ['article-flag-photo-credits',
     'article-flag-photo-essay',
     'article-flag-video-article',
     'article-flag-hide-writer-titles',         // v1.12.3
     'article-flag-show-business-in-byline'].forEach(function (c) {
      if (!el.querySelector('.' + c)) {
        warn('flag sentinel .' + c + ' is not on the article template \u2014 ' +
             'this flag will always hydrate as OFF');
      }
    });
    // v1.5.31 — seed the render-time type toggle from the persisted
    // flags. v1.5.59 routes it through the shared helper.
    seedArticleTypeFromFlags({ photoEssay: photoEssay, videoArticle: videoArticle });
    /* ── v1.5.56 · HC-12 / HC-13 / HC-14 DEPRECATED ────────────────────
       Sub-title N/A, Banner Statement N/A and Body Complete are gone.

       N/A was never a state anyone asserted: the render side already
       shows a subtitle or banner only when one exists. The two switches
       drove one checklist row each — and because their sentinel divs
       render unconditionally they hydrated TRUE on every Edit, which
       disabled both inputs. That is the bug that surfaced them.

       Body Complete was tier-1 REQUIRED with no N/A escape, yet its
       sentinel is not on the template at all, so it hydrated FALSE on
       every Edit: toggle on, save, reopen, and Webflow held the right
       value while the UI showed the wrong one. A required checkbox
       nobody ticks is not a safety mechanism. A real completion gate
       belongs in the Publish workflow, not a checklist row — deferred,
       not solved here.

       All three are hard-false. Nothing reads them, nothing renders the
       toggles, nothing writes the CMS fields. Delete the sentinel divs
       and the CMS fields only AFTER this ships. */
    var subTitleNA        = false;   // HC-12 deprecated v1.5.56
    var bannerStatementNA = false;   // HC-13 deprecated v1.5.56
    var bodyComplete      = false;   // HC-14 deprecated v1.5.56

    return {
      // Identity
      id:               (d.articleId || '').trim(),
      name:             (d.articleTitle || '').trim(),
      slug:             (d.articleSlug || '').trim(),

      // Customer / category / mnls — locked CMS refs
      customerId:       (d.articleCustomerId || '').trim(),
      customerName:     (d.articleCustomerName || '').trim(),
      productId:        (d.categoryId || '').trim(),
      productName:      (d.articleCategory || d.label || '').trim(),
      revenueType:      (d.type || '').trim(),
      mnlsId:           (d.mnlsId || '').trim(),
      mnlsName:         (d.mnlsName || '').trim(),
      // v1.7.3 — the section. The name is optional: resolveRefNames
      // looks it up from the sections painted on this page.
      sectionId:        (d.sectionId || '').trim(),
      sectionName:      (d.sectionName || '').trim(),
      newsletterId:     (d.newsletterId || '').trim(),
      newsletterName:   (d.newsletterName || '').trim(),
      newsletterDate:   (d.newsletterDate || '').trim(),

      // Lifecycle
      status:           mapStatus((d.publishStatus || '').trim()),
      bodyStatus:       (d.bodyStatus || '').trim(),
      created:          (d.articleCreated || '').trim(),
      updated:          (d.articleUpdated || '').trim(),

      // Body content
      subtitle:         (d.articleSubtitle || '').trim(),
      bannerStatement:  (d.articleBannerStatement || '').trim(),
      teaser:           (d.articleTeaser || '').trim(),
      shortSummary:     (d.articleShortSummary || '').trim(),
      bodyHtml:         bodyHtml,
      printIssueSource: (d.articlePrintIssueSource || '').trim(),

      // Main image
      mainImageSrc:     stripUcTransforms((d.articleMainImageSrc || '').trim()),
      mainImageAlt:     (d.articleMainImageAlt || '').trim(),

      // CTA
      ctaButton:        (d.articleCtaButtonText || '').trim(),
      ctaText:          (d.articleCtaText || '').trim(),
      ctaUrl:           (d.articleCtaUrl || '').trim(),

      // Writers
      writerName:       (d.articleWriterName || '').trim(),
      writerTitle:      (d.articleWriterTitle || '').trim(),
      cowriterName:     (d.articleCowriterName || '').trim(),
      cowriterTitle:    (d.articleCowriterTitle || '').trim(),
      writerComposite:  (d.articleWriterComposite || '').trim(),
      cowriterComposite:(d.articleCowriterComposite || '').trim(),

      // Photo / video flags + extras
      showPhotoCredits: showPhotoCredits,
      hideWriterTitles: hideWriterTitles, showBusinessInByline: showBusinessInByline,   // v1.12.3
      noByline:         false,   // v1.12.22: the page list has no sentinel; the Workbench Read answer sets it
      photographer:     (d.articlePhotographer || '').trim(),
      photoEssay:       photoEssay,
      videoArticle:     videoArticle,
      videoUrl:         (d.articleVideoUrl || '').trim(),
      audioUrl:         (d.articleAudioUrl || '').trim(),

      // ASF-new flags (HC-12 / HC-13 / HC-14)
      subTitleNA:        subTitleNA,
      bannerStatementNA: bannerStatementNA,
      bodyComplete:      bodyComplete
    };
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.0.10 — Blank article state for CREATE MODE
  //  No DOM hydration. T-A and Title come from window.TA_CONFIG so
  //  the new article is bound to the current page context. Every
  //  other field is empty — the user fills them in.
  //
  //  Note: id is intentionally null. The Webflow CMS record doesn't
  //  exist yet — it's created by Scenario G on first Save Draft.
  // ═══════════════════════════════════════════════════════════════
  function blankArticle() {
    var cfg = window.TA_CONFIG || {};
    return {
      // Identity
      id:               null,                            // ← no record yet
      name:             '',                              // user fills
      slug:             '',

      // T-A and Title — pre-filled from page context
      taItemId:         cfg.taItemId || '',
      titleAdminName:   cfg.titleAdminName || '',
      titleId:          cfg.titleId || '',
      titleName:        cfg.titleName || cfg.titleSlug || '',
      titleSlug:        cfg.titleSlug || '',

      // CMS refs — all blank (user picks via ref picker after create)
      sectionId:        '',
      sectionName:      '',
      customerId:       '',
      customerName:     '',
      productId:        '',
      productName:      '',
      revenueType:      '',
      mnlsId:           '',
      mnlsName:         '',
      newsletterId:     '',
      newsletterName:   '',
      newsletterDate:   '',

      // Lifecycle
      status:           'Draft',
      bodyStatus:       'Empty',
      created:          '',
      updated:          '',

      // Body content
      subtitle:         '',
      bannerStatement:  '',
      teaser:           '',
      shortSummary:     '',
      bodyHtml:         '',
      printIssueSource: '',

      // Main image
      mainImageSrc:     '',
      mainImageAlt:     '',

      // CTA
      ctaButton:        '',
      ctaText:          '',
      ctaUrl:           '',

      // Writers
      writerName:       '',
      writerTitle:      '',
      cowriterName:     '',
      cowriterTitle:    '',
      writerComposite:  '',
      cowriterComposite:'',

      // Photo / video flags + extras
      showPhotoCredits: false,
      hideWriterTitles: false, showBusinessInByline: false,   // v1.12.3
      noByline:         false,   // v1.12.22
      photographer:     '',
      photoEssay:       false,
      videoArticle:     false,
      videoUrl:         '',
      audioUrl:         '',

      // ASF-new flags
      subTitleNA:        false,
      bannerStatementNA: false,
      bodyComplete:      false,

      // v1.5.31 — Photo Essay gallery. Ordered array of MEDIA ids,
      // hero included. Replaced by assignment only (see header note
      // on array discipline).
      // v1.5.60 — hero is ids[0]. No separate hero field.
      galleryMediaIds:   []
    };
  }

  // ═══════════════════════════════════════════════════════════════
  //  CMS HYDRATION — Media items for this article
  //
  //  Reads every .media-wrapper[data-item] (same as
  //  ta-components-tab v1.0.6 readMediaItems() at line 337+) and
  //  filters to records whose data-article-id matches. Sorted
  //  newest-first by html-created.
  // ═══════════════════════════════════════════════════════════════
  function hydrateMedia(articleId) {
    var wraps = document.querySelectorAll('.media-wrapper[data-item]');
    var items = [];

    Array.prototype.forEach.call(wraps, function (el) {
      var d = el.dataset || {};
      var thisArticleId = (d.articleId || '').trim();
      if (!articleId || thisArticleId !== articleId) return;

      var htmlEl    = el.querySelector('.cm-media-html');
      var htmlInner = htmlEl ? htmlEl.innerHTML : '';
      var htmlText  = htmlEl ? (htmlEl.innerText || htmlEl.textContent || '') : '';
      var createdStr = (d.htmlCreated || '').trim();
      var createdMs  = createdStr ? (new Date(createdStr).getTime() || 0) : 0;

      items.push({
        mediaId:          (d.mediaId || '').trim(),
        name:             (d.mediaName || '').trim(),
        mediaType:        (d.mediaType || '').trim(),
        role:             (d.componentRole || '').trim(),
        status:           (d.status || '').trim(),
        articleId:        thisArticleId,
        customerId:       (d.customerId || '').trim(),
        productId:        (d.productId || '').trim(),
        imageUrl:         (d.imageUrl || '').trim(),
        slug:             (d.slug || '').trim(),
        sourceChannel:    (d.sourceChannel || '').trim(),
        pdfProvenance:    (d.pdfProvenance || '').trim(),
        originalFilename: (d.originalFilename || '').trim(),
        mimeType:         (d.mimeType || '').trim(),
        size:             (d.size || '').trim(),
        createdStr:       createdStr,
        createdMs:        createdMs,
        htmlContent:      htmlInner,
        htmlText:         htmlText
      });
    });

    items.sort(function (a, b) { return b.createdMs - a.createdMs; });
    return items;
  }

  // ═══════════════════════════════════════════════════════════════
  //  RTP COMPUTATION
  //
  //  Single source of truth for "is this article publishable?".
  //  Drives both the title-bar Readiness tile and the expandable
  //  checklist panel. Pure function over S — call any time.
  // ═══════════════════════════════════════════════════════════════
  function computeRTP() {
    var a = S.article || {};
    var hasMainImage = !!a.mainImageSrc || !!findMediaByRole('main-image');
    var hasOgImage   = !!findMediaByRole('og-image') || hasMainImage; // OG falls back to main

    return CFG.rtpItems.map(function (item) {
      var passed = false;
      var markedNA = false;
      var manualChecked = false;

      switch (item.id) {
        case 'title':          passed = !!a.name; break;
        case 'main-image':     passed = hasMainImage; break;
        case 'body-complete':  passed = !!a.bodyComplete; break;
        case 'main-image-alt': passed = !!a.mainImageAlt; break;
        case 'og-image':       passed = hasOgImage; break;

        case 'subtitle':
          markedNA = !!a.subTitleNA || !!S.rtpNAState[item.id];
          passed = markedNA || !!a.subtitle;
          break;
        case 'banner':
          markedNA = !!a.bannerStatementNA || !!S.rtpNAState[item.id];
          passed = markedNA || !!a.bannerStatement;
          break;
        case 'cta':
          markedNA = !!S.rtpNAState[item.id];
          passed = markedNA || !!(a.ctaButton && a.ctaUrl);
          break;

        case 'sponsor-ok':
        case 'edit-pass':
          manualChecked = !!S.rtpManualState[item.id];
          passed = manualChecked;
          break;
      }

      return {
        id:            item.id,
        label:         item.label,
        tier:          item.tier,
        naField:       item.naField || null,
        passed:        passed,
        markedNA:      markedNA,
        manualChecked: manualChecked
      };
    });
  }

  function findMediaByRole(role) {
    for (var i = 0; i < S.media.length; i++) {
      if (S.media[i].role === role) return S.media[i];
    }
    return null;
  }

  function rtpReadyState() {
    var rows = computeRTP();
    var required = rows.filter(function (r) { return r.tier === 't1'; });
    var pendingReq = required.filter(function (r) { return !r.passed; });
    var optional = rows.filter(function (r) { return r.tier !== 't1'; });
    return {
      ready:           pendingReq.length === 0,
      passedCount:     rows.filter(function (r) { return r.passed; }).length,
      totalCount:      rows.length,
      requiredPending: pendingReq.length,
      requiredTotal:   required.length,
      optionalPassed:  optional.filter(function (r) { return r.passed; }).length,
      optionalTotal:   optional.length,
      rows:            rows
    };
  }

  // ═══════════════════════════════════════════════════════════════
  //  OVERLAY MOUNT / UNMOUNT
  //
  //  Pattern lifted from InbxRTE.openFullscreen so the two overlays
  //  feel identical at the OS level: full-viewport mount as a child
  //  of <body>, body class to lock scroll, Esc to close (with dirty
  //  guard). Esc handler is captured so unmount can remove the same
  //  reference (no closures leaking).
  // ═══════════════════════════════════════════════════════════════
  function mount() {
    // v1.1.11 — guarantee the companion stylesheet before painting,
    // so a stale/missing head <link> can't leave the overlay invisible.
    ensureStylesLoaded();

    // Defensive: tear down any stale instance (e.g. dev hot-reload).
    if (S.overlay && S.overlay.parentNode) {
      try { S.overlay.parentNode.removeChild(S.overlay); } catch (e) {}
    }
    // Also remove any orphaned .ta-asf nodes from prior broken sessions.
    Array.prototype.forEach.call(
      document.querySelectorAll('.ta-asf'),
      function (el) { try { el.remove(); } catch (e) {} }
    );

    S.overlay = document.createElement('div');
    S.overlay.className = 'ta-asf';
    S.overlay.innerHTML =
      '<div class="asf-overlay">' +
        '<div class="asf-panel" id="asf-panel"></div>' +
      '</div>';
    document.body.appendChild(S.overlay);
    document.body.classList.add('asf-open');

    S.lastEscHandler = function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        // Don't intercept Esc while the RTE is layered on top — let
        // ta-rte's own Esc handler run first. ta-rte unsets the
        // overlay before its Esc returns, so the next Esc lands here.
        if (S.bodyEditOpen) return;
        e.preventDefault();
        attemptClose();
      }
    };
    document.addEventListener('keydown', S.lastEscHandler);
  }

  function unmount() {
    if (S.lastEscHandler) {
      document.removeEventListener('keydown', S.lastEscHandler);
      S.lastEscHandler = null;
    }
    if (S.overlay && S.overlay.parentNode) {
      try { S.overlay.parentNode.removeChild(S.overlay); } catch (e) {}
    }
    S.overlay = null;
    document.body.classList.remove('asf-open');
    document.body.style.overflow = '';
  }

  function attemptClose() {
    // Chunk C will replace the confirm() with a proper modal (using
    // ix-modals primitives) and a more granular dirty summary.
    // v1.11.0 — the Article form also holds caption/alt edits.
    var AFc = articleModule();
    var articlePending = S.assetType === 'article' && AFc && AFc.hasPending && AFc.hasPending();
    if (hasDirty() || articlePending) {
      if (!window.confirm('You have unsaved changes in the form. Discard and close?')) return;
    }
    publicClose();
  }

  // ═══════════════════════════════════════════════════════════════
  //  RENDER — top-level orchestrator
  //
  //  innerHTML replacement is intentional. The ASF is short-lived,
  //  state changes are coarse (segment switch, RTP toggle, save), and
  //  full re-renders are cheaper than diffing for this surface size.
  //  Chunk C may add fine-grained patch helpers if perf demands.
  // ═══════════════════════════════════════════════════════════════
  // v1.12.19 — every render ends by putting the limits on the fields it drew.
  function render() {
    renderInner();
    try { enforceLimits(); } catch (e) { warn('enforceLimits', e); }
  }
  function renderInner() {
    var panel = qs(S.overlay, '#asf-panel');
    if (!panel) return;

    // v1.2.6 — Ad create gate: a focused first screen to choose the
    // advertiser before the form opens. Renders in place of the shell.
    if (S.adGateOpen) {
      panel.innerHTML = renderContextBar() +
        (S.gateNewOpen ? renderNewCustomerForm() : renderAdGate());
      bindAll();
      if (S.gateNewOpen) {
        recomputeDirGate();      // v1.2.7 — paint initial gate state
        ensureLiveCategories();  // v1.5.62 — pull the full category list (scenario 112)
      }
      return;
    }

    // v1.11.0 — ARTICLES are drawn by ta-asf-article. No fallback.
    if (S.assetType === 'article') {
      renderArticleForm(panel);
      mountReadingRules();   // v1.12.10
      return;
    }

    var rtp = rtpReadyState();

    // v1.12.27 — the Ad form is one column (A4 board 7).
    panel.classList.toggle('asf-panel--adx', S.assetType === 'ad');
    if (S.assetType === 'ad') {
      ensureAdxStyles();
      panel.innerHTML = renderContextBar() + renderAdx() + renderActionBar(rtp);
      var pickerHostA = qs(S.overlay, '.asf-pick-host');
      if (!pickerHostA) {
        pickerHostA = document.createElement('div');
        pickerHostA.className = 'asf-pick-host';
        S.overlay.appendChild(pickerHostA);
      }
      pickerHostA.innerHTML = renderPicker() + renderNewCustomerModal() + renderLibraryModal();
      bindAll();
      initLbpTrix();
      return;
    }

    // v1.12.0 — the Event form is its own one-screen layout.
    panel.classList.toggle('asf-panel--evx', S.assetType === 'event');
    if (S.assetType === 'event') {
      ensureEvxStyles();
      panel.innerHTML = renderContextBar() + renderEvx() + renderActionBar(rtp);
      var pickerHostE = qs(S.overlay, '.asf-pick-host');
      if (!pickerHostE) {
        pickerHostE = document.createElement('div');
        pickerHostE.className = 'asf-pick-host';
        S.overlay.appendChild(pickerHostE);
      }
      pickerHostE.innerHTML = renderPicker() + renderNewCustomerModal() + renderLibraryModal();
      bindAll();
      initEventTrix();
      return;
    }

    // v1.1.0 — two-column shell replaces the v1.0.x row stack.
    // Functions kept-but-not-called (renderTopbar, renderTitleBar,
    // renderRTPPanel, renderRow01/02/04 non-body, renderFooter) are
    // dead code preserved for diff-readability; Chunk 4 prunes them.
    // v1.1.3 — .asf-side gets .asf-side--picker class while picker
    // is open so the CSS can adjust padding/scroll behavior.
    var sideCls = 'asf-side' +
      (S.inlinePicker && S.inlinePicker.open ? ' asf-side--picker' : '');
    panel.innerHTML =
      renderContextBar() +
      '<div class="asf-shell">' +
        '<div class="asf-main">' +
          renderMainForType(rtp) +
        '</div>' +
        '<div class="' + sideCls + '">' +
          renderSideForType(rtp) +
        '</div>' +
      '</div>' +
      renderActionBar(rtp);   // v1.1.9 — fixed at bottom of viewport

    // v1.0.4 — picker modal is a sibling overlay above .asf-overlay.
    // Mounted inside .ta-asf so it inherits the token scope.
    var pickerHost = qs(S.overlay, '.asf-pick-host');
    if (!pickerHost) {
      pickerHost = document.createElement('div');
      pickerHost.className = 'asf-pick-host';
      S.overlay.appendChild(pickerHost);
    }
    // v1.6.0 — the create-customer modal stacks ABOVE the picker when it
    // was opened from the picker's "+ New customer" row, so both stay
    // mounted and the picker is still there behind it on cancel.
    pickerHost.innerHTML = renderPicker() + renderNewCustomerModal() + renderLibraryModal();

    bindAll();
    mountReadingRules();   // v1.12.10
    if (S.newCustModalOpen) recomputeDirGate();   // paint dots + button state
    maybePulseRailOnOpen();   // v1.9.2 — once per open, only when Main is unpicked

    // v1.1.1 (Chunk 2) — post-render Trix initialization. The
    // editor element exists in DOM after the innerHTML above;
    // this just binds the change listener. Safe no-op when not
    // in create mode (qs returns null).
    initInlineTrix();
    initEventTrix();   // v1.2.1 — no-op unless EV description editor is in DOM
    initLbpTrix();     // v1.2.3 — no-op unless LBP rich-text editor is in DOM
    initAiAssist();    // v1.3.0 — no-op unless create-mode Article + InbxGenerate present
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.11.0 — ARTICLE FORM HAND-OFF (ta-asf-article)
  // ═══════════════════════════════════════════════════════════════
  var ARTICLE_MODULE_FILE = 'ta-asf-article (the Article form JS)';   // v1.11.1 — no fixed version
  var _articleBridge = null;
  var _articleConnected = null;

  function articleModule() {
    var AF = window.InbxASFArticle;
    return (AF && typeof AF.render === 'function' && typeof AF.handle === 'function') ? AF : null;
  }

  // The Article form is on screen: an open Article with the module loaded.
  function articleFormActive() {
    return !!(S.open || S.overlay) && S.assetType === 'article' && !!articleModule();
  }

  function renderArticleForm(panel) {
    var AF = articleModule();
    if (!AF) {
      panel.innerHTML = renderContextBar() +
        '<div class="asf-missing-module" role="alert">' +
          '<p><b>The Article form is not loaded.</b></p>' +
          '<p>Add <code>' + esc(ARTICLE_MODULE_FILE) + '</code> after ta-asf in the page head, ' +
          'with its ta-asf-article CSS and ix-form-controls-v1.1.0.css. Nothing was changed.</p>' +
        '</div>';
      bindAll();
      if (!S._articleMissingToasted) {
        S._articleMissingToasted = true;
        warn('Article form module missing — ' + ARTICLE_MODULE_FILE + ' is not on the page');
        toast('Article form not loaded \u2014 ' + ARTICLE_MODULE_FILE + ' is missing from the page', 'error');
      }
      return;
    }
    if (_articleConnected !== AF) { AF.connect(getArticleBridge()); _articleConnected = AF; }
    AF.render(panel);

    var pickerHost = qs(S.overlay, '.asf-pick-host');
    if (!pickerHost) {
      pickerHost = document.createElement('div');
      pickerHost.className = 'asf-pick-host';
      S.overlay.appendChild(pickerHost);
    }
    pickerHost.innerHTML = renderPicker() + renderNewCustomerModal() + renderLibraryModal();
    bindAll();
    if (S.newCustModalOpen) recomputeDirGate();
    initAiAssist();   // create-mode auto-run only; the strip is the module's
  }

  // Offer an overlay event to the Article module first.
  function articleTakes(type, e) {
    if (!articleFormActive() || S.adGateOpen) return false;
    try { return AF_handle(type, e); }
    catch (err) { warn('ta-asf-article handle(' + type + ') threw', err); return false; }
  }
  function AF_handle(type, e) {
    var AF = articleModule();
    if (_articleConnected !== AF) { AF.connect(getArticleBridge()); _articleConnected = AF; }
    return AF.handle(type, e) === true;
  }

  // Everything the module reuses. One copy of each behaviour, here.
  function getArticleBridge() {
    if (_articleBridge) return _articleBridge;
    _articleBridge = {
      version:                VERSION,
      state:                  S,
      cfg:                    CFG,
      esc:                    esc,
      log:                    log,
      warn:                   warn,
      toast:                  toast,
      render:                 render,
      renderContextBar:       renderContextBar,
      fieldsEqual:            fieldsEqual,
      deriveDirtySections:    deriveDirtySections,
      hydrateAllMedia:        hydrateAllMedia,
      registerSessionMedia:   registerSessionMedia,
      readSections:           readSections,
      readCustomers:          readCustomers,
      readProducts:           readProducts,     // v1.11.10
      sectionsStatus:         sectionsStatus,   // v1.11.10
      sectionsLegacy:         sectionsLegacy,   // v1.11.11
      isUploadcareUrl:        isUploadcareUrl,
      stripUcTransforms:      stripUcTransforms,
      applyUploadcareTransform: applyUploadcareTransform,
      extractInlineMediaIds:  extractInlineMediaIds,
      stripTags:              stripTags,
      normalizeUrl:           normalizeUrl,
      urlFields:              URL_FIELDS,
      handleTypeChange:       handleTypeChange,
      pickerOpenRef:          pickerOpenRef,
      aiAssistState:          aiAssistState,
      aiAssistEligible:       aiAssistEligible,
      aiAddHeaders:           aiAddHeaders,       // v1.12.23
      aiUndoBody:             aiUndoBody,         // v1.12.23
      insertImageIntoBody:    insertImageIntoBody,
      registerTrixHeadings:   registerTrixHeadings,
      isTrixAvailable:        isTrixAvailable,
      ensureTrixLoaded:       ensureTrixLoaded,
      galleryIds:             galleryIds,
      setGalleryIds:          setGalleryIds,
      syncGalleryHero:        syncGalleryHero,
      renderSideS8Gallery:    renderSideS8Gallery,
      renderInlinePicker:     renderInlinePicker,
      renderRawSourcePanel:   renderRawSourcePanel,
      renderPrintPanel:       renderPrintPanel,   // v1.11.8
      renderSourceMetaPanel:  renderSourceMetaPanel,
      renderSourceScreenshots: renderSourceScreenshots,
      commitSaveDraft:        commitSaveDraft,
      publicClose:            publicClose,
      limitsFor:              limitsFor,          // v1.12.15
      limitCheck:             limitCheck,         // v1.12.15
      limitsReady:            limitsReady,        // v1.12.15
      whenLimits:             whenLimits,         // v1.12.15
      blockedByLimits:        blockedByLimits,    // v1.12.15
      urlProblem:             urlProblem,         // v1.12.30
      blockedByLinks:         blockedByLinks,     // v1.12.30
      startApply:             startApply,         // v1.12.31
      keepDraft:              keepDraft,          // v1.12.32
      canKeepDraft:           canKeepDraft        // v1.12.32
    };
    return _articleBridge;
  }

  // v1.11.0 — v1.10.0 called this without defining it, so a Save with
  // no dirty fields threw. True when a readiness toggle moved.
  function hasRTPChange() {
    var cur = S.rtpManualState || {}, org = S.originalManual || {};
    var k;
    for (k in cur) if (Object.prototype.hasOwnProperty.call(cur, k) && !!cur[k] !== !!org[k]) return true;
    for (k in org) if (Object.prototype.hasOwnProperty.call(org, k) && !!cur[k] !== !!org[k]) return true;
    var na = S.rtpNAState || {}, ona = S.originalNAState || {};
    for (k in na) if (Object.prototype.hasOwnProperty.call(na, k) && !!na[k] !== !!ona[k]) return true;
    return false;
  }

  // ═══════════════════════════════════════════════════════════════
  //  bindAll() — SAFETY-NET ONLY in Chunk B.
  //
  //  Chunk C fills in the rest: field change handlers, switch
  //  toggles, segmented-control click, edit-section / cancel-section,
  //  RTP NA checkboxes, RTP manual checkboxes, attach/upload/generate,
  //  tech drawer, save-draft, publish, newsletter dropdown commit, etc.
  //
  //  Wired here (because the overlay is otherwise un-dismissable, and
  //  Jeff specified the Path 2 RTE contract in the prompt):
  //    • Topbar Close button             → attemptClose
  //    • Footer Cancel button            → attemptClose
  //    • Esc keydown                     → attemptClose (mount-level)
  //    • Path 2 "Edit body" button       → launchBodyEditor
  // ═══════════════════════════════════════════════════════════════
  function bindAll() {
    // Mount-level listeners (one-time per overlay instance). The render
    // tree is replaced on every render() call, but the overlay root is
    // stable, so we attach listeners ONCE via event delegation.
    if (S.listenersBound) return;
    var root = S.overlay;
    if (!root) return;

    // ── Delegated event router (handles every interactive element) ──
    root.addEventListener('click',  onDelegatedClick);
    root.addEventListener('input',  onDelegatedInput);
    root.addEventListener('change', onDelegatedChange);
    root.addEventListener('keydown', onDelegatedKeydown);
    // v1.3.16 — URL conditioner: normalize URL fields on blur. focusout
    // bubbles (blur does not), so it works with event delegation.
    root.addEventListener('focusout', onDelegatedFocusOut);
    watchUrlFields(root);   // v1.12.30
    // v1.12.7 — the print panel's photo box (ix-print-photo)
    root.addEventListener('mousedown', function (e) {
      if (S.open && S.printOpen && S.printPhoto) S.printPhoto.handleMouseDown(e);
    });

    S.listenersBound = true;
  }

  // ═══════════════════════════════════════════════════════════════
  //  Path 2 RTE handoff
  //
  //  Contract (locked in spec):
  //    window.InbxStudioBodyEditor({
  //      articleItemId, articleTitle, returnPanel: 'asf'
  //    })
  //
  //  Studio's openBodyEditor → InbxRTE.openFullscreen → on save:
  //  Scenario G (post-body + post-body-html dual-write) → page reload
  //  → Studio's restore reads returnPanel and re-launches the ASF.
  //  Chunk C will add the restore-on-mount path that reads sessionStorage
  //  and re-opens the ASF for the same articleId post-reload.
  // ═══════════════════════════════════════════════════════════════
  function launchBodyEditor() {
    if (typeof window.InbxStudioBodyEditor !== 'function') {
      warn('launchBodyEditor: window.InbxStudioBodyEditor is missing — Studio v1.4.0+ required');
      toast('Body editor is unavailable — load Studio v1.4.0 or newer', 'error');
      return;
    }

    // v1.0.15: create mode goes through local-mode body editor.
    // No article record yet, so no Scenario G fetch/save — body HTML
    // lives in S.article.bodyHtml until first Save Draft, when it
    // travels out with the createAsset payload.
    if (S.mode === 'create') {
      S.bodyEditOpen = true;
      window.InbxStudioBodyEditor({
        mode:         'local',
        articleTitle: S.article && S.article.name ? S.article.name : 'New Article',
        initialBody:  (S.article && S.article.bodyHtml) || '',
        onSave: function (html) {
          if (!S.article) S.article = {};
          S.article.bodyHtml = html || '';
          S.bodyEditOpen = false;
          // Editing body counts as a dirty change so Save Draft shows
          // unsaved state and the body content travels out on create.
          if (!S.dirtyFields) S.dirtyFields = {};
          S.dirtyFields.bodyHtml = { from: '', to: S.article.bodyHtml };
          deriveDirtySections();
          render();
          toast('Body saved locally — will be sent with Save Draft', 'success');
        },
        onClose: function () {
          S.bodyEditOpen = false;
        }
      });
      return;
    }

    // Edit mode (existing behavior — unchanged):
    if (!S.article || !S.article.id) {
      warn('launchBodyEditor: no article in state');
      return;
    }

    // v1.4.1 — BUG 3 INTERIM B: editing the body in edit mode reloads
    // the page (RTE save → Scenario G → reload), which would wipe any
    // unsaved field edits. The old guard let the operator discard-and-
    // continue, which still lost the edits. We now BLOCK opening the RTE
    // while there are unsaved field changes and tell them to save/revert
    // first. (The true no-loss fix — persist field edits with no reload —
    // ships with TD-216's edit-save scenario; note that Save itself is
    // currently HC-15-blocked, so "save first" means once TD-216 lands.)
    // v1.5.0 (TD-216): article edit-save is live, so the operator CAN save
    // field edits before the body editor's reload. We still block the open
    // while dirty (the reload would discard unsaved edits), but the message
    // now points at the working Save. For non-article, save isn't wired yet,
    // so the same block stands as a hard guard against loss.
    if (hasDirty()) {
      toast('Save your field edits first (they will be lost when the body ' +
            'editor reloads), then open the body editor.', 'error');
      return;
    }

    // Write restore context so ASF can re-open itself after the reload.
    try {
      sessionStorage.setItem(CFG.sessionStorageKey, JSON.stringify({
        articleId: S.article.id,
        ts:        Date.now()
      }));
    } catch (e) {
      warn('sessionStorage write failed (private mode?)', e);
    }

    S.bodyEditOpen = true;
    window.InbxStudioBodyEditor({
      articleItemId: S.article.id,
      articleTitle:  S.article.name,
      returnPanel:   CFG.rteReturnPanel  // 'asf'
    });
  }

  // ═══════════════════════════════════════════════════════════════
  //  RENDER · v1.1.0 layout
  //
  //  These are the renderers actually called by render() in v1.1.0.
  //  The legacy renderTopbar / renderTitleBar / renderRTPPanel /
  //  renderRow01-04 / renderFooter functions below remain in the
  //  file as dead code to keep diffs readable; Chunk 4 prunes them.
  // ═══════════════════════════════════════════════════════════════

  // T0 — thin context strip. Small, faded. Not a "header"; just a
  // sliver showing where you are + a close affordance.
  // ═══ v1.5.20 — ⓘ provenance (chunk d, first instance) ═══════════
  // What powers this surface. Documentation data, maintained with the
  // file. Non-ASF versions are stated as of this cut; the ASF's own
  // version is read live from VERSION so it can't drift. Generalizing
  // this into a shared ix-provenance component is the follow-on TD.
  var PROVENANCE = {
    surface: 'Asset Submission Form',
    desc: 'Create or edit an Article, Ad, Event, or RE Listing. Opens from Intake ("Continue to Asset Form"), Components, or Transcribe.',
    files: [
      { name: 'ta-asf.js',                   ver: null },  // ver filled from VERSION at render
      // v1.12.22 — every stylesheet's version is read from the page's own link tag (cssVer), never typed
      { name: 'ta-asf.css',                  ver: 'css:ta-asf' },
      { name: 'ta-asf-layout.css',           ver: 'css:ta-asf-layout' },
      { name: 'ta-asf-article.js',           ver: 'article' },  // read live from the module
      { name: 'ta-asf-article.css',          ver: 'css:ta-asf-article' },
      { name: 'ix-photo-compose.js',         ver: 'compose' }, // v1.12.5: read live from the module
      { name: 'ix-print-photo.js',           ver: 'printphoto' }, // v1.12.7: read live from the module
      { name: 'ix-form-controls.css',        ver: 'css:ix-form-controls' },
      { name: 'ix-buttons.css',              ver: 'css:ix-buttons' },
      { name: 'ix-modals.css',               ver: 'css:ix-modals' }
    ],
    scenarios: [
      { name: 'Scenario 104 — Create Asset',    hook: 'makeCreateAsset',
        note: 'Fires on Save in create mode. Writes the new record + attaches selected MEDIA.' },
      { name: 'Scenario K — Attach Files',      hook: 'TA_CONFIG.makeAttachFiles',
        note: 'Edit-mode attach. Patches MEDIA back-ref and asset media-items.' },
      { name: 'Scenario G — Studio Read/Write', hook: 'makeStudio',
        note: 'Edit-mode saves (updateAsset). Article captions, alt text and crop positions (image-recipe) go to MEDIA through updateMediaText.' },
      { name: 'Scenario B — Route 4', hook: 'makeConditioner',
        note: 'New inset photo: createMediaFromBrowserUpload (sourceChannel composer) makes its MEDIA row with image-recipe.' },
      { name: 'Worker — ix-issue-data', hook: 'planBoard',
        note: '/media?photo=1: crop shapes, inset ring settings, photo recipes and where a photo is used. /asset (v1.12.26): edit-mode hydrate for Articles, Ads, Events and RE, in place of Scenario 120.' },
      { name: 'Scenario L — Generated media', hook: 'makeGenerateMedia',
        note: 'Compare with print, Generate a similar one: Use this photo makes an Available MEDIA row (ix-print-photo).' },
      { name: 'Scenario 120 — Workbench Read',  hook: 'makeWorkbenchRead',
        note: 'Only on a page with no TA_CONFIG.planBoard (v1.12.26). Edit-mode hydrate for Articles, Ads, Events and RE.' }
    ],
    open: [ { id: 'HC-16', note: 'newsletter list stub' } ]
  };

  // v1.12.22 — a stylesheet's version as loaded on this page ("<module>-v1.2.3.css"), or NOT LOADED.
  function cssVer(mod) {
    var re = new RegExp('/' + mod.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-v(\\d+(?:\\.\\d+)*)\\.css(?:[?#]|$)');
    var links = document.querySelectorAll('link[rel="stylesheet"][href]'), out = '';
    Array.prototype.forEach.call(links, function (l) { var m = re.exec(l.getAttribute('href') || ''); if (m) out = m[1]; });
    return out || 'NOT LOADED';
  }

  function renderProvenance() {
    if (!S.provOpen) return '';
    var files = PROVENANCE.files.map(function (f) {
      var v = f.ver === null ? VERSION
            : f.ver === 'article' ? ((window.InbxASFArticle && window.InbxASFArticle.version) || 'NOT LOADED')
            : f.ver === 'compose' ? ((window.IxPhotoCompose && window.IxPhotoCompose.version) || 'NOT LOADED')   // v1.12.5
            : f.ver === 'printphoto' ? ((window.IxPrintPhoto && window.IxPrintPhoto.version) || 'NOT LOADED')   // v1.12.7
            : /^css:/.test(String(f.ver)) ? cssVer(String(f.ver).slice(4))   // v1.12.22
            : f.ver;
      return '<div class="asf-prov-row"><code>' + esc(f.name) + '</code>' +
             '<span class="asf-prov-ver">' + esc(String(v)) + '</span></div>';
    }).join('');
    var scens = PROVENANCE.scenarios.map(function (sc) {
      return '<div class="asf-prov-scen"><b>' + esc(sc.name) + '</b>' +
             '<code>' + esc(sc.hook) + '</code>' +
             '<p>' + esc(sc.note) + '</p></div>';
    }).join('');
    var open = PROVENANCE.open.map(function (o) {
      return '<div class="asf-prov-row"><code>' + esc(o.id) + '</code>' +
             '<span class="asf-prov-note">' + esc(o.note) + '</span></div>';
    }).join('');
    return '' +
      '<div class="asf-prov-pop" data-asf-prov-pop>' +
        '<div class="asf-prov-head">' +
          '<b>' + esc(PROVENANCE.surface) + '</b>' +
          '<button type="button" class="asf-prov-x" data-asf-action="close-provenance">\u2715</button>' +
        '</div>' +
        '<div class="asf-prov-body">' +
          '<p class="asf-prov-desc">' + esc(PROVENANCE.desc) + '</p>' +
          '<div class="asf-prov-sec">Files on this surface</div>' + files +
          '<div class="asf-prov-sec">Make scenarios</div>' + scens +
          '<div class="asf-prov-sec">Open HC / TD</div>' + open +
        '</div>' +
        '<div class="asf-prov-foot">ASF version read live from the running file \u2014 the top row can\u2019t go stale.</div>' +
      '</div>';
  }

  function renderContextBar() {
    var a       = S.article || {};
    // v1.2.0 — label reflects asset type
    var typeLabel = S.assetType === 'realestate' ? 'real estate listing'
                  : S.assetType === 'event'      ? 'event'
                  : S.assetType === 'ad'         ? 'ad'
                  : 'article';
    var ctxName = titleDisplayName(a);   // v1.12.16 — the title's name, never its slug
    ensureRecordHeadStyles();
    return '' +
      '<div class="asf-context-bar asf-cx--v2">' +
        renderRecordHead() +
        '<span class="asf-cx-name">' + esc(ctxName) + '</span>' +
        '<span class="asf-cx-right">' +                                        // v1.5.20
          '<span class="asf-cx-info" data-asf-action="toggle-provenance"' +
            ' title="What powers this surface">i</span>' +
          closeFormButton() +                                                  // v1.12.18 (was the ✕)
        '</span>' +
      '</div>' +
      renderProvenance();                                                      // v1.5.20
  }

  // v1.12.18 — "Close form" in the title's colour (Jeff, 28 Nov). HC-P-A1-9: the fallback colour.
  var CLOSE_FALLBACK = '#142E2E';
  function closeFormColor() {
    var c = String((window.TA_CONFIG && window.TA_CONFIG.titleColor) || '').trim();
    if (c && c[0] !== '#') c = '#' + c;
    if (/^#[0-9a-fA-F]{3}$/.test(c)) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return /^#[0-9a-fA-F]{6}$/.test(c) ? c : CLOSE_FALLBACK;
  }
  function lumOf(hex) {
    var f = function (i) { var v = parseInt(hex.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(1) + 0.7152 * f(3) + 0.0722 * f(5);
  }
  function closeFormButton() {
    var bg = closeFormColor(), l = lumOf(bg);
    // white or ink, whichever has the higher contrast on this colour
    var fg = (1.05 / (l + 0.05)) >= ((l + 0.05) / (lumOf('#16181D') + 0.05)) ? '#FFFFFF' : '#16181D';
    return '<button type="button" class="asf-cx-closeform" data-asf-action="close-overlay" title="Close (Esc)" style="background:' + bg + ';color:' + fg + ';">Close form</button>';
  }

  // v1.12.16 — the title's own name for the header; a slug is never shown.
  function titleDisplayName(a) {
    var cfg = window.TA_CONFIG || {};
    var el = document.querySelector('[data-title-name]');
    var n = String(cfg.titleName || (el && el.getAttribute('data-title-name')) || a.titleName || a.titleAdminName || '').trim();
    var slug = String(cfg.titleSlug || '').trim();
    if (!n || (slug && n === slug) || /^[a-z0-9]+(-[a-z0-9]+)+$/.test(n)) return '';
    return n;
  }

  // v1.11.16 — the form's own heading (HC-P-ASF16-1).
  function renderRecordHead() {
    ensureRecordHeadStyles();
    var t = S.assetType === 'realestate' ? 'Real Estate'
          : S.assetType === 'event'      ? 'Event'
          : S.assetType === 'ad'         ? 'Ad'
          : 'Article';
    return '<h2 class="asf-record-head">' + (S.mode === 'create' ? 'New ' : 'Edit ') + esc(t) + ' Record</h2>';   // v1.12.0 — inside the context row
  }
  function ensureRecordHeadStyles() {
    if (document.getElementById('asf-v1121h-styles')) return;
    var st = document.createElement('style');
    st.id = 'asf-v1121h-styles';
    st.textContent =
      '.ta-asf .asf-context-bar.asf-cx--v2{justify-content:flex-start!important;align-items:baseline!important;gap:14px!important;' +
      'padding:20px 28px 16px!important;background:#fff!important;border-bottom:1px solid var(--ix-border-soft,#E8E4DA)!important;' +
      'font-family:"DM Sans",system-ui,sans-serif!important;letter-spacing:0!important;}' +
      '.ta-asf .asf-cx--v2 .asf-cx-name{font-size:13px!important;color:var(--ix-text-light,#7A8A8A)!important;opacity:1!important;}' +
      '.ta-asf .asf-cx--v2 .asf-cx-right{margin-left:auto!important;align-self:center!important;}' +
      /* v1.12.16 — the ⓘ on the white bar: ink, hairline ring (it was white on white) */
      '.ta-asf .asf-cx--v2 .asf-cx-info{width:22px!important;height:22px!important;color:var(--ix-text-dark,#22252B)!important;border:1.5px solid var(--ix-hair,#B9B1A0)!important;background:transparent!important;}' +
      /* v1.12.17 — the header row stays at the top while the form scrolls; Cancel sits beside Save */
      '.ta-asf .asf-panel > .asf-context-bar.asf-cx--v2{position:sticky!important;top:0!important;z-index:70!important;}' +
      '.ta-asf .asf-action-bar{justify-content:flex-end!important;gap:12px!important;}' +
      '.ta-asf .asf-action-bar > *{order:0;}' +
      '.ta-asf .asf-action-bar > :not(.asf-action-cancel):not(.asf-action-save){margin-right:auto!important;}' +
      '.ta-asf .asf-action-bar > .asf-action-cancel{order:2!important;}' +
      '.ta-asf .asf-action-bar > .asf-action-save{order:3!important;}' +
      '.ta-asf .asf-action-bar .asf-action-cancel{font-size:13px!important;padding:9px 18px!important;font-weight:600!important;}' +
      /* v1.12.18 — Close form, and the ink rail on the Ad, Event and Real Estate forms */
      '.ta-asf .asf-cx--v2 .asf-cx-right{display:inline-flex!important;align-items:center!important;gap:14px!important;}' +
      '.ta-asf .asf-cx-closeform{height:40px!important;padding:0 18px!important;border:0!important;border-radius:8px!important;cursor:pointer!important;' +
      'font:700 14px "DM Sans",system-ui,sans-serif!important;letter-spacing:0!important;white-space:nowrap!important;}' +
      '.ta-asf .asf-cx-closeform:hover{filter:brightness(1.12);}' +
      '.ta-asf .asf-cx-closeform:focus-visible{outline:2px solid #16181D!important;outline-offset:2px!important;}' +
      '.ta-asf .asf-action-bar,.ta-asf .asf-panel--evx .asf-action-bar{left:0!important;right:0!important;transform:none!important;width:auto!important;max-width:none!important;' +
      'height:68px!important;box-sizing:border-box!important;padding:0 32px!important;background:#16181D!important;border-top:1px solid rgba(255,255,255,.14)!important;box-shadow:none!important;color:#fff!important;}' +
      '.ta-asf .asf-action-bar .asf-action-cancel{width:150px!important;height:42px!important;padding:0!important;border-radius:8px!important;background:transparent!important;' +
      'color:#fff!important;border:1.5px solid #fff!important;font:700 14px "DM Sans",system-ui,sans-serif!important;}' +
      '.ta-asf .asf-action-bar .asf-action-cancel:hover{background:rgba(255,255,255,.06)!important;}' +
      '.ta-asf .asf-action-bar .asf-action-save{min-width:150px!important;height:42px!important;padding:0 18px!important;border-radius:8px!important;background:#C4A35A!important;' +
      'color:#16181D!important;border:0!important;font:700 14px "DM Sans",system-ui,sans-serif!important;}' +
      '.ta-asf .asf-action-bar .asf-action-save:disabled{opacity:.45!important;}' +
      '.ta-asf .asf-action-bar .evx-ready, .ta-asf .asf-action-bar .evx-ready span{color:#D9D2C3!important;}' +
      '.ta-asf .asf-action-bar .evx-ready .ok{color:#4CB782!important;}' +
      '.ta-asf .asf-action-bar .evx-ready .no{color:#E8C172!important;}' +
      '.ta-asf .asf-panel--evx .asf-evx{padding-bottom:72px!important;}' +
      /* v1.12.20 — counters read what is left; larger and bold */
      '.ta-asf .asf-charcount,.ta-asf .asf-char-counter,.ta-asf .asf-trix-charcount,.ta-asf .asf-left{font:700 12px "DM Sans",system-ui,sans-serif!important;color:#5A5E66!important;letter-spacing:0!important;}' +
      '.ta-asf .asf-left{display:block!important;text-align:right!important;margin-top:4px!important;}' +
      '.ta-asf .asf-charcount.near,.ta-asf .asf-char-counter.near,.ta-asf .asf-trix-charcount.near,.ta-asf .asf-left.near,.ta-asf .asf-charcount.under{color:#7A4E12!important;}' +
      '.ta-asf .asf-charcount.over,.ta-asf .asf-char-counter.at,.ta-asf .asf-trix-charcount.over,.ta-asf .asf-left.at{color:#9E1F14!important;}' +
      '.ta-asf .asf-charcount.inrange{color:#0F5C3F!important;}' +
      '.ta-asf .asf-cx--v2 .asf-cx-info:hover{border-color:var(--ix-text-dark,#22252B)!important;background:var(--ix-cream,#FAF6EE)!important;}' +
      '.ta-asf .asf-record-head{font-family:var(--ix-font-display,"Fraunces",Georgia,serif)!important;' +
      'font-size:28px!important;line-height:1.15!important;font-weight:600!important;' +
      'color:var(--ix-text-dark,#1A3A3A)!important;background:none!important;margin:0!important;padding:0!important;border:0!important;' +
      'letter-spacing:-.01em!important;text-transform:none!important;}' +
      /* v1.12.1 — paste-a-URL as the "start here" step (Event and RE) */
      '.ta-asf .asf-urlfetch--hero{display:block!important;background:#EEF0FD!important;border:1px solid #C9CDF2!important;border-radius:10px!important;padding:18px 20px 16px!important;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-head{font:700 17px/1.2 "DM Sans",sans-serif!important;color:#3730A3!important;margin:0 0 4px!important;white-space:normal!important;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-sub{font:13px/1.45 "DM Sans",sans-serif;color:#4A5A5A;margin:0 0 12px;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-row{display:flex!important;gap:10px!important;margin:0!important;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-input{flex:1!important;height:46px!important;font-size:15px!important;padding:0 14px!important;background:#fff!important;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-btn{height:46px!important;padding:0 22px!important;font-size:15px!important;font-weight:600!important;}' +
      '.ta-asf .asf-urlfetch--hero .asf-urlfetch-status{margin:10px 0 0!important;font-size:13px!important;}';
    document.head.appendChild(st);
  }

  // v1.2.6 — Ad-create customer-first gate. Pick an existing advertiser
  // (the ad name + Local Business Profile then auto-fill on Continue), or
  // start a new customer (wired when the create-customer route lands).
  // Reuses readCustomers() for the existing list.
  function renderAdGate() {
    var customers = readCustomers();
    var opts = '<option value="">\u2014 choose an advertiser \u2014</option>' +
      customers.map(function (c) {
        return '<option value="' + esc(c.id) + '">' + esc(c.name || c.id) + '</option>';
      }).join('');
    var newDisabled = false;  // v1.2.7 — create-customer form is live
    return '' +
      '<div class="asf-gate">' +
        '<div class="asf-gate-card">' +
          '<div class="asf-gate-head">Start a new ad</div>' +
          '<div class="asf-gate-sub">Every ad belongs to an advertiser. Choose the customer first \u2014 the ad name and the Local Business Profile fill in automatically.</div>' +
          '<div class="asf-gate-opt">' +
            '<label class="asf-gate-label">Use an existing advertiser</label>' +
            '<div class="asf-gate-row">' +
              '<select class="asf-gate-select">' + opts + '</select>' +
              '<button type="button" class="asf-pick-btn primary" data-asf-action="gate-continue">Continue \u2192</button>' +
            '</div>' +
          '</div>' +
          '<div class="asf-gate-or"><span>or</span></div>' +
          '<div class="asf-gate-opt">' +
            '<button type="button" class="asf-gate-new"' + (newDisabled ? ' disabled' : '') +
              ' data-asf-action="gate-new-customer">+ Add a new customer &amp; ad</button>' +
            (newDisabled
              ? '<div class="asf-gate-note">New-customer creation arrives with the create-customer route (in progress). For now, pick an existing advertiser above.</div>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.2.7 — NEW-CUSTOMER FORM  (ad-create gate · "+ Add new customer")
  //  Opens in place of the advertiser picker. POSTs the customer fields
  //  to Scenario 111 (createEditCustomer) at TA_CONFIG.makeCreateCustomer,
  //  which creates + PUBLISHES the Customer and returns the full
  //  dataset-keyed record. We wrap that record like a picker item
  //  ({id,name,raw}) and hand it to prefillAdFromCustomer — so the ad
  //  form hydrates with zero reload, identical to picking an existing
  //  advertiser.
  //
  //  Directory & visibility (per Jeff):
  //    • Directory is the Title-Admin's own directory — auto-assigned on
  //      the route (from the Data Store), NOT an operator pick here.
  //    • A customer shows in a directory only once categorised, so the
  //      hide-from-directory switch is LOCKED ON until BOTH Major and
  //      Business category are set (partial = still hidden).
  //    • Once both are set the switch unlocks and defaults OFF.
  //    • Category is usually deferred at create → uncategorised → hidden;
  //      the route guards the empty-category lookups.
  // ═══════════════════════════════════════════════════════════════
  function blankNewCustomer() {
    return {
      name:'', customerType:'Regular', shortCode:'', tagline:'',
      website:'', phone:'', email:'',
      address:'', address2:'', cityStZip:'', neighborhood:'',
      majorCategory:'', majorCategoryName:'',
      businessCategory:'', businessCategoryName:'',
      // v1.6.0 — was true. The switch is manual operator suspension
      // (non-payment) and nothing in the codebase writes it any more.
      // Categorisation is enforced by required-field validation instead.
      hideFromDirectory:false
    };
  }

  // Read the category collection list from the DOM, if the T-A page
  // renders one. Configurable selector (TA_CONFIG.categoriesSelector);
  // defaults to .categories-wrapper[data-cat-id]. Each item exposes
  // data-cat-id, data-cat-name, data-cat-parent (empty/0 = a Major/parent
  // category; otherwise the parent Major's id) and data-cat-type
  // ('major' | 'business') as a fallback signal. Returns
  //   { majors:[{id,name}], subsByParent:{parentId:[{id,name}]} }
  // Degrades to empty when no list is present (the common deferred case).
  function readCategories() {
    var cfg = window.TA_CONFIG || {};
    var sel = cfg.categoriesSelector || '.categories-wrapper[data-cat-id]';
    var out = { majors:[], subsByParent:{} };
    var nodes;
    try { nodes = document.querySelectorAll(sel); } catch (e) { nodes = []; }
    Array.prototype.forEach.call(nodes, function (el) {
      var d = el.dataset || {};
      var id = (d.catId || '').trim();
      if (!id) return;
      var name   = (d.catName || '').trim() || id;
      var parent = (d.catParent || '').trim();
      var type   = (d.catType || '').trim().toLowerCase();
      var isMajor = type === 'major' || (!parent || parent === '0');
      if (isMajor) out.majors.push({ id:id, name:name });
      else (out.subsByParent[parent] = out.subsByParent[parent] || []).push({ id:id, name:name });
    });
    return out;
  }
  var NEWCUST_CATS = null;   // cached per gate render

  // ═══════════════════════════════════════════════════════════════
  //  v1.5.62 — LIVE CATEGORIES (Make scenario 112)
  //
  //  readCategories() above reads a Webflow Collection List from the DOM.
  //  Two problems with that as the only source:
  //
  //    1. On the live T-A page the list does not exist at all.
  //       document.querySelectorAll('.categories-wrapper[data-cat-id]')
  //       returns 0, so every picker rendered "— none loaded —" and every
  //       customer was created uncategorised. Operators worked around it
  //       by putting a Major in the Business Category field, which produces
  //       a record no directory filter can reach.
  //    2. Even once built, a Collection List renders at most 100 items and
  //       BUSINESS CATEGORIES holds ~145, so it would arrive truncated.
  //
  //  Client Manager already solved this. TA_CONFIG.getSubcategoriesUrl
  //  points at Make scenario 112 (getBusinessSubcategories), which
  //  paginates Webflow server-side and returns the whole collection:
  //
  //      { ok:true, categories:[ {id, name, parentId}, ... ] }
  //
  //  Empty parentId = Major. Same rule readCategories() applies to
  //  data-cat-parent, so the shape maps straight across.
  //
  //  The DOM read stays as the fallback. A failed or unconfigured fetch
  //  degrades to exactly today's behaviour rather than breaking the form.
  //
  //  Repaint is in-place, NOT a re-render. render() replaces panel
  //  innerHTML, and the operator may have typed the business name while
  //  the fetch was in flight. Only the two selects and the note are
  //  touched. Same discipline recomputeDirGate() already follows.
  // ═══════════════════════════════════════════════════════════════
  var NEWCUST_CATS_LIVE    = false;
  var NEWCUST_CATS_LOADING = false;

  function ensureLiveCategories() {
    if (NEWCUST_CATS_LIVE || NEWCUST_CATS_LOADING) return;
    var cfg = window.TA_CONFIG || {};
    if (!cfg.getSubcategoriesUrl) {
      console.warn('[ASF] TA_CONFIG.getSubcategoriesUrl not set — category pickers stay on the DOM list.');
      return;
    }
    NEWCUST_CATS_LOADING = true;
    paintCategorySelects();

    fetch(cfg.getSubcategoriesUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data || !data.ok) throw new Error((data && data.error) || 'category fetch failed');
        var out = { majors: [], subsByParent: {} };
        (data.categories || []).forEach(function (it) {
          if (!it || !it.id) return;
          var item = { id: it.id, name: it.name || it.id };
          var p = (it.parentId || '').trim();
          if (p) (out.subsByParent[p] = out.subsByParent[p] || []).push(item);
          else out.majors.push(item);
        });
        out.majors.sort(function (a, b) { return a.name.localeCompare(b.name); });
        Object.keys(out.subsByParent).forEach(function (k) {
          out.subsByParent[k].sort(function (a, b) { return a.name.localeCompare(b.name); });
        });
        NEWCUST_CATS = out;
        NEWCUST_CATS_LIVE = true;
        var subCount = Object.keys(out.subsByParent).reduce(function (n, k) {
          return n + out.subsByParent[k].length;
        }, 0);
        console.log('[ASF] Live categories loaded: ' + out.majors.length + ' majors, ' + subCount + ' subs');
      })
      .catch(function (err) {
        console.warn('[ASF] Category fetch failed, staying on DOM list:', err && err.message);
      })
      .finally(function () {
        NEWCUST_CATS_LOADING = false;
        paintCategorySelects();
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.6.0 — + NEW CATEGORY (in situ)
  //
  //  WHY. Ridgewood Oral Surgery is live on Bergen's directory with a
  //  Major sitting in its Business Category field. Not a data-entry
  //  mistake: "Oral Surgery" did not exist as a subcategory and there was
  //  no way to add one without leaving the form, so the operator put the
  //  nearest thing in the field to get past it. The result is a customer
  //  no directory filter can reach. The fix is the affordance, not the
  //  cleanup.
  //
  //  DEFERRED WRITE. A typed name is held as 'new::Oral Surgery' and is
  //  NOT written to Webflow on click. Scenario 111 resolves it at Save:
  //  create Major (if new) -> publish -> create Sub with that parent ->
  //  publish -> create customer with real IDs -> publish. One atomic
  //  round trip. That keeps Cancel honest per UX-004 — a text link cannot
  //  un-write a CMS item, so nothing is written until Save — and it means
  //  an abandoned form leaves no orphan categories behind.
  //
  //  DUPLICATE GUARD. Typed names are matched case-insensitively against
  //  the loaded list before being accepted. On a hit the existing item is
  //  selected instead. BUSINESS CATEGORIES is a single shared taxonomy
  //  across every publisher; at 30 titles a list carrying Plumber,
  //  Plumbers and Plumbing is expensive to unwind.
  // ═══════════════════════════════════════════════════════════════
  var NEWCAT_OPEN = { major: false, business: false };

  function isNewCat(v) { return typeof v === 'string' && v.indexOf('new::') === 0; }
  function newCatName(v) { return isNewCat(v) ? v.slice(5) : ''; }

  function renderNewCatRow(level) {
    var c = S.newCust || {};
    var open = !!NEWCAT_OPEN[level];
    // Business needs a Major first — new:: counts, since Scenario 111
    // creates the Major before the Sub and can parent it correctly.
    var blocked = (level === 'business') && !c.majorCategory;
    if (!open) {
      return '<div class="asf-nc-newcat" data-asf-newcat-row="' + level + '">' +
        '<a href="#" class="asf-nc-newcat-link" data-asf-action="newcat-open" data-asf-cat-level="' + level + '"' +
          (blocked ? ' data-blocked="1"' : '') + '>+ New</a>' +
        (blocked ? '<span class="asf-nc-newcat-hint">pick or create a Major first</span>' : '') +
      '</div>';
    }
    return '<div class="asf-nc-newcat is-open" data-asf-newcat-row="' + level + '">' +
      '<input type="text" class="asf-nc-in asf-nc-newcat-in" data-asf-newcat-input="' + level + '"' +
        ' placeholder="' + (level === 'major' ? 'New major category' : 'New business category') + '">' +
      '<button type="button" class="asf-pick-btn sm primary" data-asf-action="newcat-add" data-asf-cat-level="' + level + '">Add</button>' +
      '<a href="#" class="asf-nc-newcat-cancel" data-asf-action="newcat-cancel" data-asf-cat-level="' + level + '">Cancel</a>' +
    '</div>';
  }

  function repaintNewCatRow(level) {
    var root = S.overlay; if (!root) return;
    var row = qs(root, '[data-asf-newcat-row="' + level + '"]');
    if (!row) return;
    row.outerHTML = renderNewCatRow(level);
    if (NEWCAT_OPEN[level]) {
      var inp = qs(S.overlay, '[data-asf-newcat-input="' + level + '"]');
      if (inp) inp.focus();
    }
  }

  function handleNewCatAdd(level) {
    var c = S.newCust; if (!c) return;
    var inp = qs(S.overlay, '[data-asf-newcat-input="' + level + '"]');
    var raw = inp ? (inp.value || '').trim() : '';
    if (!raw) { toast('Type a category name first', 'error'); return; }

    var cats = NEWCUST_CATS || { majors: [], subsByParent: {} };
    var lc = raw.toLowerCase();

    if (level === 'major') {
      var hitM = cats.majors.filter(function (m) { return (m.name || '').toLowerCase() === lc; })[0];
      if (hitM) {
        c.majorCategory = hitM.id; c.majorCategoryName = hitM.name;
        toast('\u201c' + hitM.name + '\u201d already exists \u2014 selected it', 'success');
      } else {
        c.majorCategory = 'new::' + raw; c.majorCategoryName = raw;
      }
      // Changing the Major always invalidates the Sub.
      c.businessCategory = ''; c.businessCategoryName = '';
      NEWCAT_OPEN.major = false;
      paintCategorySelects();
      repaintNewCatRow('major');
      repaintNewCatRow('business');
      return;
    }

    // Business: only compare inside the chosen Major. The same sub name
    // under a different parent is legitimate.
    var siblings = isNewCat(c.majorCategory) ? [] : (cats.subsByParent[c.majorCategory] || []);
    var hitB = siblings.filter(function (x) { return (x.name || '').toLowerCase() === lc; })[0];
    if (hitB) {
      c.businessCategory = hitB.id; c.businessCategoryName = hitB.name;
      toast('\u201c' + hitB.name + '\u201d already exists here \u2014 selected it', 'success');
    } else {
      c.businessCategory = 'new::' + raw; c.businessCategoryName = raw;
    }
    NEWCAT_OPEN.business = false;
    paintCategorySelects();
    repaintNewCatRow('business');
  }

  // Repaint the Major + Business selects from whatever NEWCUST_CATS holds
  // right now. Safe to call at any point in the gate's life.
  function paintCategorySelects() {
    var root = S.overlay; if (!root) return;
    var c = S.newCust;   if (!c) return;
    var majorSel = qs(root, '[data-asf-newcust-cat="major"]');
    var bizSel   = qs(root, '[data-asf-newcust-cat="business"]');
    if (!majorSel && !bizSel) return;          // gate not on screen

    var cats  = NEWCUST_CATS || { majors: [], subsByParent: {} };
    var empty = !cats.majors.length;

    if (majorSel) {
      if (NEWCUST_CATS_LOADING && empty) {
        majorSel.innerHTML = newcustOpt('', '\u2014 loading categories\u2026 \u2014', true);
        majorSel.disabled  = true;
      } else {
        // v1.6.0 — a pending new:: value has no row in the collection yet,
        // so inject it as a selected option or the select would show blank.
        var pendM = isNewCat(c.majorCategory)
          ? newcustOpt(c.majorCategory, newCatName(c.majorCategory) + ' (new)', true) : '';
        majorSel.innerHTML = newcustOpt('', '\u2014 choose \u2014', !c.majorCategory) + pendM +
          cats.majors.map(function (m) {
            return newcustOpt(m.id, m.name, c.majorCategory === m.id);
          }).join('');
        majorSel.disabled = empty && !pendM;
      }
    }

    if (bizSel) {
      if (NEWCUST_CATS_LOADING && empty) {
        bizSel.innerHTML = newcustOpt('', '\u2014 loading categories\u2026 \u2014', true);
        bizSel.disabled  = true;
      } else {
        populateBusinessSelect();
      }
    }

    // Drop the "no category list loaded" note once categories arrive.
    var note = qs(root, '.asf-nc-note');
    if (note && !empty) note.remove();

    recomputeDirGate();
  }

  function newcustOpt(value, label, selected) {
    return '<option value="' + esc(value) + '"' + (selected ? ' selected' : '') +
           '>' + esc(label) + '</option>';
  }

  function renderNewCustomerForm() {
    var c = S.newCust || (S.newCust = blankNewCustomer());
    // v1.5.62 — do NOT overwrite live categories on re-render. Once the
    // scenario-112 fetch has landed, NEWCUST_CATS is authoritative and the
    // DOM read (usually empty) must not clobber it.
    if (!NEWCUST_CATS_LIVE) NEWCUST_CATS = readCategories();
    var cats = NEWCUST_CATS;
    var cfg  = window.TA_CONFIG || {};
    var dirName = cfg.directoryName || cfg.titleName || CFG.tenant.titleSlug() || 'this title\u2019s directory';

    var typeOpts = ['Regular','Real Estate Agency','Events Contributor','Expert Contributor','Free/Complimentary Client']
      .map(function (t) { return newcustOpt(t, t, c.customerType === t); }).join('');

    var majorOpts = newcustOpt('', '\u2014 choose \u2014', !c.majorCategory) +
      cats.majors.map(function (m) { return newcustOpt(m.id, m.name, c.majorCategory === m.id); }).join('');
    var subs = c.majorCategory ? (cats.subsByParent[c.majorCategory] || []) : [];
    var bizDisabled = !c.majorCategory || !subs.length;
    var bizOpts = bizDisabled
      ? newcustOpt('', cats.majors.length ? '\u2014 pick major first \u2014' : '\u2014 none loaded \u2014', true)
      : (newcustOpt('', '\u2014 choose \u2014', !c.businessCategory) +
         subs.map(function (s) { return newcustOpt(s.id, s.name, c.businessCategory === s.id); }).join(''));
    var noCats = !cats.majors.length;

    function field(label, key, ph, full) {
      return '<div class="asf-nc-f' + (full ? ' full' : '') + '">' +
        '<label class="asf-nc-lab">' + label + '</label>' +
        '<input class="asf-nc-in" data-asf-newcust="' + key + '" value="' + esc(c[key] || '') +
        '" placeholder="' + esc(ph || '') + '"></div>';
    }

    return '' +
    '<div class="asf-nc"><div class="asf-nc-card">' +
      '<div class="asf-nc-head">Add a new advertiser</div>' +
      '<div class="asf-nc-sub">Create the customer, then drop straight into the ad. Only the name and type are required \u2014 the rest can be finished later from the profile.</div>' +

      '<div class="asf-nc-sec">' +
        '<div class="asf-nc-sh"><span class="asf-nc-n">1</span>Identity<span class="asf-nc-meta">Status set automatically</span></div>' +
        '<div class="asf-nc-grid">' +
          '<div class="asf-nc-f full"><label class="asf-nc-lab">Business name <i>*</i></label>' +
            '<input class="asf-nc-in" data-asf-newcust="name" value="' + esc(c.name) + '" placeholder="e.g. Ridgewood Family Dental"></div>' +
          '<div class="asf-nc-f"><label class="asf-nc-lab">Customer type <i>*</i></label>' +
            '<select class="asf-nc-in" data-asf-newcust="customerType">' + typeOpts + '</select></div>' +
          field('Short code', 'shortCode', 'RFD') +
          field('Tagline', 'tagline', 'Modern dentistry for the whole family', true) +
          '<div class="asf-nc-f full"><span class="asf-nc-auto">Client status <b>New-Setup</b> &middot; Profile status <b>Incomplete</b> &mdash; set automatically</span></div>' +
        '</div>' +
      '</div>' +

      '<div class="asf-nc-sec">' +
        '<div class="asf-nc-sh"><span class="asf-nc-n">2</span>Contact</div>' +
        '<div class="asf-nc-grid">' +
          field('Website', 'website', 'https://') +
          field('Phone', 'phone', '201-555-0100') +
          field('Email', 'email', 'hello@business.com', true) +
        '</div>' +
      '</div>' +

      '<div class="asf-nc-sec">' +
        '<div class="asf-nc-sh"><span class="asf-nc-n">3</span>Location</div>' +
        '<div class="asf-nc-grid">' +
          field('Address', 'address', '12 Main St') +
          field('Address 2', 'address2', 'Suite 4') +
          field('City / State / Zip', 'cityStZip', 'Wyckoff, NJ 07481') +
          field('Neighborhood', 'neighborhood', 'Downtown') +
        '</div>' +
      '</div>' +

      '<div class="asf-nc-sec asf-nc-dir">' +
        '<div class="asf-nc-sh"><span class="asf-nc-n gold">4</span>Directory &amp; visibility<span class="asf-nc-meta" data-asf-dir-count>0 of 2 set</span></div>' +
        '<div class="asf-nc-dirnote">Both categories are <b>required</b> \u2014 if the one you need doesn\u2019t exist, use <b>+ New</b> to create it here. Directory is auto-assigned to <b>' + esc(dirName) + '</b>. The switch below is manual suspension (non-payment); leave it off for a normal listing.</div>' +
        '<div class="asf-nc-gate">' +
          '<div class="asf-nc-two">' +
            '<div class="asf-nc-cell"><span class="asf-nc-step"><span class="asf-nc-dot" data-asf-dot="major"></span>Major Category <i>*</i></span>' +
              '<select class="asf-nc-in" data-asf-newcust-cat="major"' + (noCats ? ' disabled' : '') + '>' + majorOpts + '</select>' +
              renderNewCatRow('major') + '</div>' +
            '<div class="asf-nc-cell"><span class="asf-nc-step"><span class="asf-nc-dot" data-asf-dot="business"></span>Business Category <i>*</i></span>' +
              '<select class="asf-nc-in" data-asf-newcust-cat="business"' + (bizDisabled ? ' disabled' : '') + '>' + bizOpts + '</select>' +
              renderNewCatRow('business') + '</div>' +
          '</div>' +
          '<div class="asf-nc-hide" data-asf-hide-row>' +
            '<label class="asf-nc-tog locked" data-asf-tog><input type="checkbox" data-asf-newcust="hideFromDirectory"' + (c.hideFromDirectory ? ' checked' : '') + ' disabled><span class="asf-nc-track"></span><span class="asf-nc-knob"></span></label>' +
            '<div class="asf-nc-hidetxt"><div class="t">Hide from directory</div><div class="s" data-asf-hide-sub>Locked on until both categories are set.</div></div>' +
            '<span class="asf-nc-lock" data-asf-lock>\uD83D\uDD12 Locked on</span>' +
          '</div>' +
        '</div>' +
        '<div class="asf-nc-vis"><span class="asf-nc-badge hidden" data-asf-vis-badge>Hidden</span><span class="asf-nc-vtxt" data-asf-vis-txt>Won\u2019t appear in any directory yet.</span></div>' +
        (noCats ? '<div class="asf-nc-note">No category list loaded on this page \u2014 categorise later from the customer\u2019s profile. The customer is created hidden.</div>' : '') +
      '</div>' +

      '<div class="asf-nc-foot">' +
        '<button type="button" class="asf-nc-cancel" data-asf-action="gate-cancel-new">\u2190 Back</button>' +
        '<span class="asf-nc-spacer"></span>' +
        '<span class="asf-nc-autonote" data-asf-nc-autonote>Saves &rarr; publishes &rarr; hydrates</span>' +
        '<button type="button" class="asf-pick-btn primary" data-asf-action="newcust-create" data-asf-create-btn>Create customer &amp; continue \u2192</button>' +
      '</div>' +
    '</div></div>';
  }

  // Major/Business select change: write id+name, repopulate Business in
  // place, recompute the gate. No full re-render (keeps the operator's
  // place + any open select).
  function handleNewCustCategory(which, el) {
    var c = S.newCust; if (!c) return;
    var label = (el.options && el.options[el.selectedIndex]) ? el.options[el.selectedIndex].text : '';
    if (which === 'major') {
      c.majorCategory = el.value; c.majorCategoryName = el.value ? label : '';
      c.businessCategory = ''; c.businessCategoryName = '';
      populateBusinessSelect();
    } else if (which === 'business') {
      c.businessCategory = el.value; c.businessCategoryName = el.value ? label : '';
    }
    // v1.6.0 — the Business "+ New" link is gated on a Major being set,
    // so both rows repaint whenever either select changes.
    repaintNewCatRow('major');
    repaintNewCatRow('business');
    recomputeDirGate();
  }

  function populateBusinessSelect() {
    var c = S.newCust; if (!c) return;
    var sel = qs(S.overlay, '[data-asf-newcust-cat="business"]');
    if (!sel) return;
    var cats = NEWCUST_CATS || readCategories();

    // v1.6.0 — a brand-new Major has no subs by definition, so the select
    // is legitimately empty and the only route forward is + New. A pending
    // new:: sub is injected as a selected option the same way the Major is.
    var majorPending = isNewCat(c.majorCategory);
    var subs = (c.majorCategory && !majorPending) ? (cats.subsByParent[c.majorCategory] || []) : [];
    var pendB = isNewCat(c.businessCategory)
      ? newcustOpt(c.businessCategory, newCatName(c.businessCategory) + ' (new)', true) : '';

    if (!c.majorCategory) {
      sel.innerHTML = newcustOpt('', cats.majors.length ? '\u2014 pick major first \u2014' : '\u2014 none loaded \u2014', true);
      sel.disabled = true;
      return;
    }
    if (!subs.length && !pendB) {
      sel.innerHTML = newcustOpt('', majorPending
        ? '\u2014 new major \u2014 use + New \u2014'
        : '\u2014 none in this major \u2014 use + New \u2014', true);
      sel.disabled = true;
      return;
    }
    sel.innerHTML = newcustOpt('', '\u2014 choose \u2014', !c.businessCategory) + pendB +
      subs.map(function (x) { return newcustOpt(x.id, x.name, c.businessCategory === x.id); }).join('');
    sel.disabled = false;
  }

  // The hide-gating heart. Operates on the live DOM (no re-render).
  // complete = BOTH categories set. Incomplete -> hide forced ON +
  // disabled. Complete -> unlocked, defaults OFF on first unlock.
  function recomputeDirGate() {
    var c = S.newCust; if (!c) return;
    var root = S.overlay; if (!root) return;
    var hasMajor = !!c.majorCategory, hasBiz = !!c.businessCategory;
    var n = (hasMajor ? 1 : 0) + (hasBiz ? 1 : 0);
    var complete = n === 2;

    var dM = qs(root, '[data-asf-dot="major"]');    if (dM) dM.classList.toggle('done', hasMajor);
    var dB = qs(root, '[data-asf-dot="business"]');  if (dB) dB.classList.toggle('done', hasBiz);
    var cnt = qs(root, '[data-asf-dir-count]');       if (cnt) cnt.textContent = n + ' of 2 set';

    var box  = qs(root, '[data-asf-newcust="hideFromDirectory"]');
    var tog  = qs(root, '[data-asf-tog]');
    var row  = qs(root, '[data-asf-hide-row]');
    var lock = qs(root, '[data-asf-lock]');
    var sub  = qs(root, '[data-asf-hide-sub]');

    // v1.6.0 — THE AUTOMATIC WRITES ARE GONE.
    //
    // v1.2.7 through v1.5.62 used hide-from-directory as a "this record
    // isn't finished yet" flag: forced true while uncategorised, forced
    // false on first completion. Per Jeff that switch is manual operator
    // suspension for non-payment and nothing else may write it. The two
    // meanings cannot share a field — the edit path would have re-published
    // a suspended advertiser the moment someone opened it to fix an ad.
    //
    // What replaced it: category is a REQUIRED FIELD. The create button
    // stays disabled until both are set. There is no uncategorised customer
    // to hide, so there is nothing to gate.
    //
    // The switch now reflects only what the operator set, and starts off.
    if (box)  box.disabled = false;
    if (tog)  { tog.classList.remove('locked'); tog.classList.add('unlocked'); }
    if (row)  row.classList.add('unlocked');
    if (lock) lock.style.display = 'none';
    if (box)  c.hideFromDirectory = !!box.checked;
    if (sub)  sub.textContent = c.hideFromDirectory
      ? 'Hidden from the directory. Use this for non-payment or suspension.'
      : 'Visible in the directory. Toggle on to suspend the listing.';

    // v1.6.0 — required-category validation drives the create button.
    var cbtn = qs(root, '[data-asf-create-btn]');
    if (cbtn && !S.newCustSaving) {
      var nameOk = !!(c.name || '').trim();
      cbtn.disabled = !(complete && nameOk);
      cbtn.title = cbtn.disabled
        ? 'Business name, Major category and Business category are all required.'
        : '';
    }

    paintNewCustVis(complete);
  }

  function paintNewCustVis(complete) {
    var c = S.newCust; if (!c) return;
    var root = S.overlay; if (!root) return;
    var b = qs(root, '[data-asf-vis-badge]'), t = qs(root, '[data-asf-vis-txt]');
    // v1.6.0 — visibility is the switch alone. Incomplete categories no
    // longer imply hidden, because an incomplete customer cannot be created.
    var hidden = !!c.hideFromDirectory;
    if (b) { b.className = 'asf-nc-badge ' + (hidden ? 'hidden' : 'shown'); b.textContent = hidden ? 'Hidden' : 'Showing'; }
    if (t) t.textContent = hidden
      ? 'Suspended \u2014 won\u2019t appear in the directory.'
      : (complete ? 'Will appear in the directory.' : 'Will appear once both categories are set.');
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.6.1 — CATEGORY RESOLUTION (Make scenario 113)
  //
  //  WHY A SECOND SCENARIO, NOT AN EXTENSION OF 111.
  //  111 is a linear chain and this work is conditional — a Major may be
  //  new, a Sub may be new, or neither. In Make that needs a Router, and
  //  routes do not converge, so every branch would need its own copy of
  //  modules 3/4/5/10/6/11/12/13. Eight duplicated modules to keep in
  //  sync forever. On top of that, 111's WebhookRespond (module 10) sits
  //  BEFORE the category tail so uncategorised creates round-trip fast,
  //  which means 111 structurally cannot report what it created.
  //
  //  113 takes a MODE and routes on it, because the cases are genuinely
  //  different shapes of work:
  //
  //    'major+sub' — create the Major, then the Sub parented to it.
  //    'sub'       — create the Sub under an existing Major.
  //    'major'     — create the Major alone.
  //
  //  Each route runs create -> updateItem -> publish per item. The update
  //  is not optional: Webflow cannot self-reference at create time, so the
  //  "This Item ID" field has to be written back after the id exists, and
  //  the publish comes after that so the stored value is the published one.
  //
  //  One call, not two. The client picks the mode from what is pending and
  //  only then calls 111 with real ids. 111 needs no structural change.
  //
  //  TRADE-OFF, stated plainly. This is not atomic. If 113 succeeds and
  //  111 then fails, an orphan category row is left behind. That is
  //  harmless: Directory dropdowns are built from rendered cards
  //  (scanCards in directory-body), so a category with no customers never
  //  appears on any public surface, and the row is reused on retry
  //  because the duplicate guard will match it by name.
  //
  //  UX-004 is still honoured. Nothing is written while the form is open.
  //  Cancel before Save writes nothing at all.
  // ═══════════════════════════════════════════════════════════════
  // ═══════════════════════════════════════════════════════════════
  //  v1.6.3 — DIRECTORY COLOR THEME (auto-assigned)
  //
  //  Every Major carries a Color Theme; Subs inherit it. The Directory
  //  card reads it as data-theme and the CSS cascades --tile-primary,
  //  --tile-light and --tile-accent from there. A Major with no theme
  //  falls to the Charcoal fallback on .directory-card, so every business
  //  underneath it renders grey.
  //
  //  WHY A HASH AND NOT "LEAST USED". Neither side knows current usage —
  //  scenario 112 returns {id, name, parentId} with no colorTheme, and
  //  counting inside Make means a searchItems over Majors plus array
  //  aggregation to find a minimum, four modules on two routes. A name
  //  hash is stable (the same Major always lands on the same theme),
  //  spreads evenly in practice, and costs nothing. If true least-used is
  //  ever wanted, add colorTheme to 112's response and compute it here.
  //
  //  Palette is the ten themes specified in DIRECTORY - Add Subcats
  //  (Feb 2026) and implemented in the directory-head CSS. Order matters
  //  only for reproducibility; do not reorder without accepting that
  //  existing names would rehash to different colours on re-run.
  // ═══════════════════════════════════════════════════════════════
  var DIR_THEMES = ['forest', 'slate', 'burgundy', 'navy', 'terracotta',
                    'plum', 'copper', 'teal', 'sage', 'charcoal'];

  // v1.6.4 — Color Theme is a Webflow OPTION field, and option fields take
  // the option's hash, never its display name. Sending 'forest' is a 400.
  // Captured from the Make field picker on 2026-09-01. HC-NEW: these are
  // pinned to the current Webflow site and must be recaptured if the
  // BUSINESS CATEGORIES collection is ever rebuilt or migrated.
  var DIR_THEME_IDS = {
    forest:     'bf4350541d0dc2bcc183b9455cc9265f',
    slate:      'b0d5a521e1ee3faa83d5dd6192b9a30b',
    burgundy:   '99474d21cc9b5f4a3f9fd3107ae50ef9',
    navy:       '8f927c09c1da3ba898ce0962284a3b73',
    terracotta: '4075ed98892eff0147148366a9114e17',
    plum:       'be8abee7be99ed0b2954ab7c87739f00',
    copper:     'adb64dece18cfd4427f2cbd9a2d52b57',
    teal:       '6897101a05449d0316cfa2bc237bfc55',
    sage:       '863e0f687c4e9644512fae2fd6c3b9cc',
    charcoal:   'db3454efe3227362054085c380aa2b84'
  };

  // Returns the theme NAME (for logging and any future data-theme use).
  function pickColorTheme(name) {
    var str = (name || '').trim().toLowerCase();
    if (!str) return DIR_THEMES[0];
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;                       // force 32-bit
    }
    return DIR_THEMES[Math.abs(h) % DIR_THEMES.length];
  }

  // Returns the hash Webflow actually wants on the write.
  function pickColorThemeId(name) {
    return DIR_THEME_IDS[pickColorTheme(name)] || DIR_THEME_IDS.charcoal;
  }

  function createCategories(mode, majorName, subName, parentId) {
    var url = CFG.tenant.makeCreateCategory();
    if (!url) {
      return Promise.reject(new Error(
        'Create-category endpoint not configured \u2014 add TA_CONFIG.makeCreateCategory'));
    }
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action:    'createCategory',
        mode:      mode,                 // 'major+sub' | 'sub' | 'major'
        majorName: majorName || '',      // sent on 'sub' too — 113 denormalises
        subName:   subName   || '',      // the parent name onto the new sub
        // v1.6.3 — only meaningful when a Major is being created. Subs
        // inherit their parent's theme, so 'sub' mode ignores it.
        colorTheme:     (mode === 'sub') ? '' : pickColorThemeId(majorName),
        colorThemeName: (mode === 'sub') ? '' : pickColorTheme(majorName),
        parentId:  parentId  || '',      // 'sub' mode only
        titleSlug: CFG.tenant.titleSlug(),
        source:    'asf-v' + VERSION
      })
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        // UX-006 — strict confirmation. A 2xx proves the request landed,
        // not that the write succeeded.
        if (!j || j.ok !== true) {
          warn('createCategory unexpected response', body);
          throw new Error('Scenario 113 did not confirm \u2014 see Make execution history.');
        }
        if ((mode === 'major' || mode === 'major+sub') && !(j.major && j.major.id)) {
          throw new Error('Scenario 113 returned no major category id.');
        }
        if ((mode === 'sub' || mode === 'major+sub') && !(j.sub && j.sub.id)) {
          throw new Error('Scenario 113 returned no business category id.');
        }
        // Fold into the local cache so the duplicate guard sees the new
        // rows and a second customer this session needs no refetch.
        if (NEWCUST_CATS) {
          if (j.major && j.major.id) {
            NEWCUST_CATS.majors.push({ id: j.major.id, name: j.major.name });
            NEWCUST_CATS.majors.sort(function (a, b) { return a.name.localeCompare(b.name); });
          }
          if (j.sub && j.sub.id) {
            var par = j.sub.parentId || parentId || '';
            (NEWCUST_CATS.subsByParent[par] = NEWCUST_CATS.subsByParent[par] || [])
              .push({ id: j.sub.id, name: j.sub.name });
          }
        }
        return j;
      });
  }

  // Resolve both category fields to real Webflow ids in ONE call, using
  // the mode that matches what is actually pending.
  function resolvePendingCategories(c) {
    var mNew = isNewCat(c.majorCategory);
    var bNew = isNewCat(c.businessCategory);
    if (!mNew && !bNew) return Promise.resolve(null);

    var mode = (mNew && bNew) ? 'major+sub' : (bNew ? 'sub' : 'major');
    var majorName = mNew ? newCatName(c.majorCategory) : (c.majorCategoryName || '');
    var subName   = bNew ? newCatName(c.businessCategory) : '';
    var parentId  = mNew ? '' : c.majorCategory;

    return createCategories(mode, majorName, subName, parentId).then(function (j) {
      if (j.major && j.major.id) { c.majorCategory = j.major.id; c.majorCategoryName = j.major.name; }
      if (j.sub   && j.sub.id)   { c.businessCategory = j.sub.id; c.businessCategoryName = j.sub.name; }
      return j;
    });
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.6.0 — SHARED CREATE-CUSTOMER ENTRY POINT
  //
  //  Before this version the create-customer form could only be reached
  //  from the ad-create gate:
  //      S.adGateOpen = (assetType === 'ad' && mode === 'create' && ...)
  //  with the source comment "Non-ad and edit flows never see the gate."
  //  Article create associates a customer through the generic ref picker
  //  instead, and that picker has no create affordance — if the advertiser
  //  did not exist the operator had to leave the ASF.
  //
  //  Both surfaces now call newCustOpen(). The form itself is unchanged;
  //  only its reachability and its success behaviour are parameterised.
  //
  //    origin 'ad'  — rendered inside the gate (S.gateNewOpen), default
  //                   success path, hydrates the ad.
  //    origin 'ref' — rendered as a modal over the picker
  //                   (S.newCustModalOpen), success routes through
  //                   fireUpdateRef so the new customer commits exactly
  //                   like an existing pick, including the create-vs-edit
  //                   dirty handling.
  //
  //  Event and real estate deliberately do not get this. They use the same
  //  ref picker, so the button is gated on S.assetType in renderPicker().
  // ═══════════════════════════════════════════════════════════════
  function newCustOpen(origin) {
    S.newCust       = blankNewCustomer();
    S.newCustSaving = false;
    NEWCAT_OPEN.major = false; NEWCAT_OPEN.business = false;

    if (origin === 'ref') {
      S.newCustCtx = {
        origin: 'ref',
        onCreated: function (item) {
          // Commit through the picker's own path. In create mode it writes
          // the ref locally (no article record exists yet); in edit mode it
          // writes locally and marks dirty. prefillAdFromCustomer() is
          // guarded inside fireUpdateRef by assetType === 'ad', so an
          // article is never touched by ad hydration.
          S.picker.inFlight = false;
          fireUpdateRef(item, 'customer');
          toast('Customer created and assigned', 'success');
        }
      };
      S.newCustModalOpen = true;
    } else {
      S.newCustCtx  = { origin: 'ad' };
      S.gateNewOpen = true;
    }
    render();
    ensureLiveCategories();
  }

  function newCustCancel() {
    // UX-004 — Cancel discards everything staged in this scope. Nothing has
    // been written to Webflow, including any + New categories, because the
    // category write is deferred to Scenario 111 at Save.
    NEWCAT_OPEN.major = false; NEWCAT_OPEN.business = false;
    S.newCust          = blankNewCustomer();
    S.newCustCtx       = null;
    S.gateNewOpen      = false;
    S.newCustModalOpen = false;
    render();
  }

  // Modal wrapper used by the ref-picker path. The ad gate renders the same
  // form inline, so only this presentation layer differs.
  function renderNewCustomerModal() {
    if (!S.newCustModalOpen) return '';
    return '' +
      '<div class="asf-pick-overlay asf-nc-overlay">' +
        '<div class="asf-pick-modal asf-nc-modal" role="dialog" aria-label="Add a new customer">' +
          renderNewCustomerForm() +
        '</div>' +
      '</div>';
  }

  // POST the new customer to Scenario 111, then hydrate the ad from the
  // returned record — same path as picking an existing advertiser.
  function commitCreateCustomer() {
    if (S.newCustSaving) return;
    var c = S.newCust || {};
    var name = (c.name || '').trim();
    if (!name) { toast('Business name is required', 'error'); return; }
    // v1.6.0 — category is required. This is what replaced the
    // hide-from-directory gate: there is no uncategorised customer to hide
    // because there is no uncategorised customer.
    if (!c.majorCategory)    { toast('Major category is required', 'error'); return; }
    if (!c.businessCategory) { toast('Business category is required', 'error'); return; }

    var url = CFG.tenant.makeCreateCustomer();
    var initials = (name.split(/\s+/).filter(Boolean).slice(0, 3)
                      .map(function (w) { return w.charAt(0); }).join('') || name.slice(0, 2)).toUpperCase();

    var payload = {
      action:    'createEditCustomer',
      titleSlug: CFG.tenant.titleSlug(),
      taItemId:  CFG.tenant.taItemId(),
      publisherId: asfPublisherId(),   // v1.12.25 — the PUBLISHERS link, as the Clients tab sends it
      source:    'asf-v' + VERSION,
      name:           name,
      customerType:   c.customerType || 'Regular',
      shortCode:      (c.shortCode || '').trim(),
      logoInitials:   initials,
      tagline:        c.tagline || '',
      website:        c.website || '',
      phone:          c.phone || '',
      email:          c.email || '',
      address:        c.address || '',
      address2:       c.address2 || '',
      cityStZip:      c.cityStZip || '',
      neighborhood:   c.neighborhood || '',
      // v1.6.0 — either a real Webflow item id or 'new::Name'. Scenario 111
      // resolves new:: server-side: create Major -> publish -> create Sub
      // with that parent -> publish -> create customer -> publish.
      majorCategory:    c.majorCategory || '',
      businessCategory: c.businessCategory || '',
      clientStatus:   'New-Setup',
      profileStatus:  'Incomplete',
      hideFromDirectory: !!c.hideFromDirectory,
      expertContributor: false,
      featuredListing:   false
    };
    log('createEditCustomer payload', payload);

    var btn = qs(S.overlay, '[data-asf-create-btn]');
    function btnBusy(b) {
      if (!btn) return;
      btn.disabled = b;
      btn.textContent = b ? 'Creating\u2026' : 'Create customer & continue \u2192';
    }

    if (!url) {
      toast('Create-customer endpoint not configured \u2014 add TA_CONFIG.makeCreateCustomer', 'error');
      console.log('[ASF v' + VERSION + '] would POST createEditCustomer \u2192', payload);
      return;
    }

    S.newCustSaving = true; btnBusy(true);

    // v1.6.1 — resolve any pending new:: categories through Scenario 113
    // BEFORE the customer POST, so 111 only ever receives real item ids
    // and needs no structural change. Sequential by necessity: a new Sub
    // cannot be created until its Major has a real id.
    var pending = isNewCat(payload.majorCategory) || isNewCat(payload.businessCategory);
    if (pending && btn) btn.textContent = 'Creating categories\u2026';

    resolvePendingCategories(c)
      .then(function () {
        // c was mutated in place; re-read the resolved ids.
        payload.majorCategory    = c.majorCategory;
        payload.businessCategory = c.businessCategory;
        if (btn) btn.textContent = 'Creating\u2026';
        return postCreateCustomer(url, payload, name, btnBusy, btn);
      })
      .catch(function (err) {
        S.newCustSaving = false; btnBusy(false);
        warn('category resolve failed', err);
        toast(err && err.message ? err.message : 'Category create failed', 'error');
      });
  }

  // The original 111 POST, unchanged in behaviour, lifted into its own
  // function so the category step can run in front of it.
  function postCreateCustomer(url, payload, name, btnBusy, btn) {
    return fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true || !j.customer || !j.customer.id) {
          console.warn('[ASF v' + VERSION + '] createEditCustomer unexpected response:', body);
          throw new Error('Scenario 111 did not confirm \u2014 see console / Make execution history.');
        }
        var item = { id:j.customer.id, name:j.customer.name || name, raw:j.customer };
        S.newCustSaving = false;

        // v1.6.0 — fold any categories Scenario 111 created into the local
        // cache so a second customer in the same session sees them without
        // another fetch.
        if (j.categoriesCreated && j.categoriesCreated.length && NEWCUST_CATS) {
          j.categoriesCreated.forEach(function (nc) {
            if (!nc || !nc.id) return;
            var rec = { id: nc.id, name: nc.name || nc.id };
            var par = (nc.parentId || '').trim();
            if (par) (NEWCUST_CATS.subsByParent[par] = NEWCUST_CATS.subsByParent[par] || []).push(rec);
            else NEWCUST_CATS.majors.push(rec);
          });
          NEWCUST_CATS.majors.sort(function (a, b) { return a.name.localeCompare(b.name); });
        }

        // v1.6.0 — the two callers do DIFFERENT things on success, which is
        // why this is a callback and not a flag. Ad create hydrates the whole
        // ad form from the customer record. Article create must NOT:
        // prefillAdFromCustomer() rewrites ad-specific fields and would
        // corrupt an article. See newCustOpen().
        var ctx = S.newCustCtx || { origin: 'ad' };
        NEWCAT_OPEN.major = false; NEWCAT_OPEN.business = false;
        S.gateNewOpen      = false;
        S.newCustModalOpen = false;
        S.newCustCtx       = null;

        if (typeof ctx.onCreated === 'function') {
          ctx.onCreated(item);
          return;
        }

        // Default = the original ad-gate behaviour, unchanged.
        S.article.customerId   = item.id;
        S.article.customerName = item.name;
        prefillAdFromCustomer(item);
        S.adGateOpen  = false;
        toast('Customer created \u2014 ad ready', 'success');
        render();
      })
      .catch(function (err) {
        S.newCustSaving = false; btnBusy(false);
        warn('createEditCustomer failed', err);
        toast(err && err.message ? err.message : 'Create failed', 'error');
      });
  }


  // v1.2.0 — render dispatchers. Article path unchanged; new asset
  // types branch here. The picker guard is lifted to the side
  // dispatcher so it's shared across every variant.
  function renderMainForType(rtp) {
    if (S.assetType === 'realestate') return renderREMain();
    if (S.assetType === 'event')      return renderEVMain();
    if (S.assetType === 'ad')         return renderADSMain();
    return renderMain(rtp);
  }
  function renderSideForType(rtp) {
    if (S.inlinePicker && S.inlinePicker.open) return renderInlinePicker();
    if (S.assetType === 'realestate') return renderRESide();
    if (S.assetType === 'event')      return renderEVSide();
    if (S.assetType === 'ad')         return renderADSSide();
    return renderSide(rtp);
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.2.0 — REAL ESTATE (RE) VARIANT
  //  Structured-listing create form. Reuses the shared shell,
  //  sidebar MEDIA picker ('main' mode), Uploadcare upload, field
  //  primitives, dirty tracking, and commit plumbing.
  // ═══════════════════════════════════════════════════════════════

  // RE field bag. Reuses the generic mainImage* keys for the
  // Property Image so the existing 'main' picker mode works without
  // change. TA/title seeded from TA_CONFIG exactly like blankArticle.
  function blankRE() {
    var cfg = window.TA_CONFIG || {};
    return {
      id:                 null,
      assetType:          'realestate',
      // TA / title (auto, from config)
      taItemId:           cfg.taItemId       || '',
      titleAdminName:     cfg.titleAdminName || '',
      titleId:            cfg.titleId        || '',
      titleName:          cfg.titleName      || cfg.titleSlug || '',
      titleSlug:          cfg.titleSlug      || '',
      // Property identity (v1.11.5 — live RE LISTINGS schema)
      propertyAddress:    '',
      propertyMls:        '',
      listingPhase:       '',     // option id of `listing-phase`
      propertyStatus:     '',     // Phase Note → `phase-note`
      propertyPrice:      '',     // Number field; cleaned before send
      hidePrice:          false,  // `hide-price` switch
      showPhaseTag:       true,   // v1.11.15 — stored inverted as `hide-phase-tag`
      bedrooms:           '',
      bathrooms:          '',
      sqFt:               '',
      brokerage:          '',
      propertyFeatures:   '',     // Description → `property-description`
      propertyLink:       '',
      listingStatus:      '',     // Record Status option id → `listing-status`
      // Primary (Property) image — reuses generic main-image keys
      mainImageSrc:       '',
      mainImageMediaId:   '',
      mainImageAlt:       '',
      // Refs
      customerId:         '',
      customerName:       '',     // agent / broker
      newsletterId:       '',
      newsletterName:     '',
      newsletterDate:     '',
      revenueType:        '',
      // Lifecycle (v1.11.5 — Available/Used removed; Record Status is listingStatus)
      status:             'Draft',
      created:            '',
      updated:            ''
    };
  }

  // Small option-dropdown primitive (mirrors the .asf-select markup
  // used for revenueType). opts = [{value,label}, ...].
  function renderSelect(o) {
    o = o || {};
    var cur  = o.value == null ? '' : String(o.value);
    var opts = o.options || [];
    var html = '';
    for (var i = 0; i < opts.length; i++) {
      html += '<option value="' + esc(opts[i].value) + '"' +
        (cur === opts[i].value ? ' selected' : '') + '>' +
        esc(opts[i].label) + '</option>';
    }
    var dirty = (o.field && isDirtyKey(o.field)) ? ' dirty' : '';
    var reqMark = o.req ? '<span class="req">*</span>' : '';
    // v1.11.5 — optional disabled state and a note line under the select.
    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">' + esc(o.label) + ' ' + reqMark +
          textFilledTag(o.field) + fieldCancelLink(o.field) + '</label>' +
        '<select class="asf-select' + dirty + '" data-asf-field="' + esc(o.field) + '"' +
          (o.disabled ? ' disabled' : '') + '>' +
          html +
        '</select>' +
        (o.note ? '<div class="asf-re-note' + (o.noteErr ? ' is-err' : '') + '">' + esc(o.note) + '</div>' : '') +
      '</div>';
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.11.5 — RE LIVE OPTIONS (ix-asset-list Worker)
  //
  //  Listing Phase and Record Status are Option fields on RE LISTINGS.
  //  Their options are read from the Worker's `options` map (option id
  //  → label, straight from the collection schema), never from code.
  //  One call per form open. The Worker also returns the publisher's
  //  listings; they are not used here.
  // ═══════════════════════════════════════════════════════════════

  // HC-P-AL-1 (platform rule, ruled 26 Sept): phases whose label turns
  // Hide Price ON by default. A default only; the operator can turn it
  // off. Matched case-insensitively on the option label.
  var RE_HIDE_PRICE_PHASES = ['sold'];
  // HC-P-AL-5 (provisional): a new listing's Record Status defaults to
  // the option labelled "Available".
  var RE_DEFAULT_RECORD_LABEL = 'available';

  function reOptList(slug) {
    var o = S.reOpts && S.reOpts.map && S.reOpts.map[slug];
    var out = [];
    if (!o) return out;
    for (var id in o) {
      if (Object.prototype.hasOwnProperty.call(o, id)) out.push({ value: id, label: String(o[id]) });
    }
    return out;
  }
  function reOptLabel(slug, id) {
    var o = S.reOpts && S.reOpts.map && S.reOpts.map[slug];
    return (o && id && o[id] != null) ? String(o[id]) : '';
  }
  function reOptIdByLabel(slug, label) {
    var list = reOptList(slug), want = String(label || '').trim().toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (list[i].label.trim().toLowerCase() === want) return list[i].value;
    }
    return '';
  }
  function rePhaseHidesPrice(id) {
    var lab = reOptLabel('listing-phase', id).trim().toLowerCase();
    return !!lab && RE_HIDE_PRICE_PHASES.indexOf(lab) !== -1;
  }

  function loadREOptions() {
    var cfg  = window.TA_CONFIG || {};
    var base = String(cfg.assetListUrl || '').replace(/\/+$/, '');
    var ta   = cfg.taItemId || '';
    var seq  = S.openSeq;
    S.reOpts = { state: 'loading', map: null, err: '' };
    if (!base || !ta) {
      S.reOpts = { state: 'error', map: null,
        err: !base ? 'TA_CONFIG.assetListUrl is not set on this page.'
                   : 'TA_CONFIG.taItemId is not set on this page.' };
      warn('loadREOptions: ' + S.reOpts.err);
      return;
    }
    fetch(base + '/list?type=realestate&title=' + encodeURIComponent(ta), { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = JSON.parse(t); } catch (e) {}
          if (!r.ok || !j || j.error) {
            throw new Error((j && j.error) ? j.error : ('The asset list answered HTTP ' + r.status + '.'));
          }
          return j;
        });
      })
      .then(function (j) {
        if (seq !== S.openSeq) return;          // form closed or reopened
        var map = j.options || {};
        if (!map['listing-phase'] || !map['listing-status']) {
          throw new Error('The asset list returned no options for listing-phase / listing-status.');
        }
        S.reOpts = { state: 'ready', map: map, err: '' };
        // New listing: default Record Status, as the opening value (not
        // a pending change: it is what a new listing starts as).
        if (S.mode === 'create' && S.article && !S.article.listingStatus) {
          var def = reOptIdByLabel('listing-status', RE_DEFAULT_RECORD_LABEL);
          if (def) {
            S.article.listingStatus = def;
            if (S.originalValues) S.originalValues.listingStatus = def;
          } else {
            warn('loadREOptions: no Record Status option labelled "Available" (HC-P-AL-5)');
          }
        }
        if (S.open) render();
      })
      .catch(function (e) {
        if (seq !== S.openSeq) return;
        S.reOpts = { state: 'error', map: null, err: (e && e.message) ? e.message : 'Options could not be loaded.' };
        warn('loadREOptions failed', e);
        if (S.open) render();
      });
  }

  // v1.12.9 — EVENTS date-pattern: live options, chosen by label.
  var EV_PATTERN_LABELS = { single: 'Single', span: 'Span', multiple: 'Multiple' };   // HC-P-ASF-LS2-1 (= HC-P-CE-2)
  function loadEVOptions() {
    var cfg  = window.TA_CONFIG || {};
    var base = String(cfg.assetListUrl || '').replace(/\/+$/, '');
    var ta   = cfg.taItemId || '';
    var seq  = S.openSeq;
    S.evOpts = { state: 'loading', map: null, err: '' };
    if (!base || !ta) {
      S.evOpts = { state: 'error', map: null,
        err: !base ? 'TA_CONFIG.assetListUrl is not set on this page.' : 'TA_CONFIG.taItemId is not set on this page.' };
      warn('loadEVOptions: ' + S.evOpts.err + ' Date pattern will not be sent.');
      return;
    }
    fetch(base + '/list?type=event&title=' + encodeURIComponent(ta), { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = JSON.parse(t); } catch (e) {}
          if (!r.ok || !j || j.error) throw new Error((j && j.error) ? j.error : ('The asset list answered HTTP ' + r.status + '.'));
          return j;
        });
      })
      .then(function (j) {
        if (seq !== S.openSeq) return;
        var map = (j.options || {})['date-pattern'];
        if (!map) throw new Error('The asset list returned no options for date-pattern.');
        S.evOpts = { state: 'ready', map: map, err: '' };
      })
      .catch(function (e) {
        if (seq !== S.openSeq) return;
        S.evOpts = { state: 'error', map: null, err: (e && e.message) ? e.message : 'Options could not be loaded.' };
        warn('loadEVOptions failed — date pattern will not be sent', e);
      });
  }
  function evPatternIdByLabel(label) {
    var map = (S.evOpts && S.evOpts.map) || {}, want = String(label || '').trim().toLowerCase();
    for (var id in map) {
      if (Object.prototype.hasOwnProperty.call(map, id) && String(map[id]).trim().toLowerCase() === want) return id;
    }
    return '';
  }
  // Span when an end date is set and is another day; otherwise Single.
  // '' when the options are not loaded or the label is missing.
  function evDatePatternId() {
    if (!S.evOpts || S.evOpts.state !== 'ready') {
      warn('date pattern not sent: ' + ((S.evOpts && S.evOpts.err) || 'options still loading'));
      return '';
    }
    var st = String(curVal('eventStartDate') || '').trim(), en = String(curVal('eventEndDate') || '').trim();
    var label = (en && en !== st) ? EV_PATTERN_LABELS.span : EV_PATTERN_LABELS.single;
    var id = evPatternIdByLabel(label);
    if (!id) warn('date pattern not sent: no date-pattern option labelled "' + label + '" (HC-P-ASF-LS2-1)');
    return id;
  }

  function renderREOptionSelect(o) {
    var st = (S.reOpts && S.reOpts.state) || 'loading';
    var cur = curValRead(o.field) || '';
    if (st !== 'ready') {
      return renderSelect({
        label: o.label, field: o.field, req: o.req, value: '',
        options: [{ value: '', label: st === 'error' ? 'Options unavailable' : 'Loading options\u2026' }],
        disabled: true,
        note: st === 'error' ? ('Could not load options: ' + S.reOpts.err + (o.errHint ? ' ' + o.errHint : '')) : '',
        noteErr: st === 'error'
      });
    }
    var opts = o.blank ? [{ value: '', label: o.blank }] : [];
    opts = opts.concat(reOptList(o.slug));
    // A saved id that is no longer an option still shows, flagged.
    if (cur && !reOptLabel(o.slug, cur)) opts.push({ value: cur, label: 'Unknown option (' + cur + ')' });
    return renderSelect({ label: o.label, field: o.field, req: o.req, value: cur, options: opts, note: o.note || '' });
  }

  // Listing Phase changed: apply the Hide Price default (HC-P-AL-1).
  function reAfterPhaseChange() {
    var id = curVal('listingPhase');
    var hideNow = !!curVal('hidePrice');
    if (rePhaseHidesPrice(id)) {
      if (!hideNow) {
        setFieldValue('hidePrice', true);
        S.reAutoHide = true;
        toast('Hide price turned on for ' + reOptLabel('listing-phase', id) +
              '. Turn it off if the price should show.', 'info');
      }
    } else if (S.reAutoHide) {
      // Only undo a switch-on this rule made; a hand-set switch stays.
      setFieldValue('hidePrice', !!(S.originalValues || {}).hidePrice);
      S.reAutoHide = false;
    }
    render();
  }

  // Strip "$", commas and spaces. Webflow `property-price` is a Number.
  function cleanPrice(v) {
    var t = String(v == null ? '' : v).replace(/[^0-9.]/g, '');
    if (!t) return '';
    var n = Number(t);
    return isNaN(n) ? '' : String(n);
  }

  // RE Property Image — reuses the 'main' picker mode + mainImage*
  // keys. Simpler than the Article zone (no OG, no "use as OG").
  function renderREImageZone() {
    var a          = S.article || {};
    var displayUrl = a.mainImageSrc || '';
    var altDirty   = isDirtyKey('mainImageAlt');

    var card;
    if (displayUrl) {
      card =
        '<div class="asf-mainog-card has-image">' +
          // v1.12.29 — a real <img> at its natural shape, like the other forms (was a background on an unsized box).
          '<img class="asf-mainog-imgel"' +
               ' src="' + esc(mainImagePreviewUrl(displayUrl)) + '"' +
               ' alt="' + esc(a.mainImageAlt || '') + '"' +
               ' data-asf-action="preview-main-image" title="Click to preview full size">' +
          '<div class="asf-mainog-actions">' +
            '<button type="button" class="asf-mainog-act" data-asf-action="replace-main-image">Replace</button>' +
            '<button type="button" class="asf-mainog-act" data-asf-action="preview-main-image">Preview</button>' +
          '</div>' +
        '</div>';
    } else {
      card =
        '<div class="asf-mainog-card empty"' +
             ' data-asf-action="attach-main-from-media" title="Click to attach from MEDIA library">' +
          '<div class="asf-mainog-empty-icon">🏠</div>' +
          '<div class="asf-mainog-empty-prompt">Click to attach listing photo</div>' +
          '<div class="asf-mainog-empty-sub">Property Image · listing hero</div>' +
        '</div>';
    }

    return '' +
      '<div class="asf-mainog-zone asf-re-imagezone">' +
        '<div class="asf-mainog-head">' +
          '<span class="asf-mainog-title">Property image</span>' +   // v1.12.29: no "attached" tag; the photo shows
        '</div>' +
        card +
        '<div class="asf-mainog-meta">' +
          '<label class="asf-field-label">Alt text' +
            (a.mainImageAlt ? '' : ' <span class="asf-field-req">·  recommended</span>') +
          '</label>' +
          '<input type="text" class="asf-input' + (altDirty ? ' dirty' : '') + '"' +
            ' data-asf-field="mainImageAlt"' +
            ' value="' + esc(a.mainImageAlt || '') + '"' +
            ' placeholder="e.g. 123 Maple Ave, front exterior">' +
        '</div>' +
      '</div>';
  }

  // RE main column — property identity + image + link.
  function renderREMain() {
    return '' +
      renderEventUrlBar() +   // v1.12.1 — paste a listing page (create only)
      '<div class="asf-re-headline">' +
        renderField({
          label: 'Property address', field: 'propertyAddress', req: true,
          value: curValRead('propertyAddress'),
          placeholder: 'Number, street, city'
        }) +
      '</div>' +

      // v1.11.5 — live RE LISTINGS schema. Rule: Listing Phase or
      // Phase Note (at least one). Phase Note replaces the phase
      // wording on display when filled.
      '<div class="asf-re-grid">' +
        renderREOptionSelect({
          label: 'Listing phase', field: 'listingPhase', slug: 'listing-phase',
          blank: '\u2014 none \u2014',
          errHint: 'Use Phase note instead.'
        }) +
        renderField({
          label: 'Phase note', field: 'propertyStatus',
          hint: 'optional',
          value: curValRead('propertyStatus'),
          placeholder: 'Replaces the phase wording, e.g. Open House Sun 1\u20134'
        }) +
        renderField({
          label: 'Asking price', field: 'propertyPrice',
          value: curValRead('propertyPrice'),
          placeholder: '$0,000,000'
        }) +
        renderSwitch({
          field: 'hidePrice', label: 'Hide price', topLabel: 'Price display',
          on: !!curValRead('hidePrice')
        }) +
        renderSwitch({   // v1.11.15
          field: 'showPhaseTag', label: 'Show phase tag', topLabel: 'Phase tag on photo',
          on: !!curValRead('showPhaseTag')
        }) +
        renderField({
          label: 'MLS #', field: 'propertyMls',
          value: curValRead('propertyMls'),
          placeholder: 'MLS number'
        }) +
        renderField({
          label: 'Brokerage', field: 'brokerage',
          value: curValRead('brokerage'),
          placeholder: 'e.g. Compass'
        }) +
        renderField({
          label: 'Bedrooms', field: 'bedrooms',
          value: curValRead('bedrooms'),
          placeholder: 'e.g. 4'
        }) +
        renderField({
          label: 'Bathrooms', field: 'bathrooms',
          value: curValRead('bathrooms'),
          placeholder: 'e.g. 3 full, 1 half'
        }) +
        renderField({
          label: 'Sq ft', field: 'sqFt',
          value: curValRead('sqFt'),
          placeholder: 'e.g. 2,850'
        }) +
        renderField({
          label: 'Listing link', field: 'propertyLink', mono: true,
          value: curValRead('propertyLink'),
          placeholder: 'https:// listing page'
        }) +
      '</div>' +

      renderTextarea({
        label: 'Description', field: 'propertyFeatures',
        value: curValRead('propertyFeatures'),
        placeholder: 'Lot size, highlights, what makes it special\u2026'
      }) +

      renderEventFoundImage() +   // v1.12.1 — photos found on the listing page
      renderREImageZone();
  }

  // RE sidebar — customer (agent/broker) ref, newsletter scheduling
  // (reused), availability, identifiers, status line.
  function renderRESide() {
    var a = S.article || {};

    var refsInner =
      renderUnlockedRef('Customer (agent / broker)', a.customerName, 'customer');

    // v1.5.61 — Tentative newsletter removed. Cadence Board owns
    // newsletter assignment; ASF never wrote it (120 never mapped
    // associated-newsletter) and the control was disabled from v1.5.47.
    var scheduleInner = '';

    // v1.11.5 — Record Status: the internal Available / Archived option
    // every asset carries (`listing-status`), live options.
    var availInner = renderREOptionSelect({
      label: 'Record status', field: 'listingStatus', slug: 'listing-status'
    });

    return '' +
      renderSideSection('references',  'Customer',        refsInner) +
      renderSideSection('scheduling',  'Scheduling',      scheduleInner) +
      renderSideSection('availability','Record status',   availInner) +
      renderSideSection('identifiers', 'Identifiers',     renderSideS6Identifiers()) +
      renderREStatusLine();
  }

  function renderREStatusLine() {
    var a = S.article || {};
    return '' +
      '<div class="asf-statusline">' +
        '<span class="asf-statusline-dot"></span>' +
        '<span class="asf-statusline-text">Real estate listing · ' +
          esc(a.status || 'Draft') + '</span>' +
      '</div>';
  }

  // RE create commit → Scenario 104 (assetType:'realestate').
  function commitCreateRE() {
    if (S.saving) return;

    var addr = curVal('propertyAddress');
    if (!addr || !String(addr).trim()) {
      toast('Property address is required to create a listing', 'error');
      return;
    }
    // v1.11.5 — rule (26 Sept): Listing Phase or Phase Note.
    if (!curVal('listingPhase') && !String(curVal('propertyStatus') || '').trim()) {
      toast('Choose a Listing phase or write a Phase note', 'error');
      return;
    }

    var url = CFG.tenant.makeCreateAssets();
    var a   = S.article || {};

    var payload = {
      action:    'createAsset',
      assetType: 'realestate',
      titleSlug: CFG.tenant.titleSlug(),
      taItemId:  CFG.tenant.taItemId(),
      source:    'asf-v' + VERSION,
      fields: {
        propertyAddress:    curVal('propertyAddress'),
        propertyMls:        curVal('propertyMls'),
        listingPhase:       curVal('listingPhase') || '',      // option id
        propertyStatus:     curVal('propertyStatus') || '',    // Phase Note
        propertyPrice:      cleanPrice(curVal('propertyPrice')),
        hidePrice:          !!curVal('hidePrice'),
        hidePhaseTag:       curVal('showPhaseTag') === false,   // v1.11.15 — missing reads as shown
        bedrooms:           curVal('bedrooms')  || '',
        bathrooms:          curVal('bathrooms') || '',
        sqFt:               curVal('sqFt')      || '',
        brokerage:          curVal('brokerage') || '',
        propertyFeatures:   curVal('propertyFeatures'),         // Description
        propertyLink:       curVal('propertyLink'),
        listingStatus:      curVal('listingStatus') || '',     // option id; 104 falls back to Available
        // Property image — v1.3.12 semantic keys; read from generic
        // internal state (S.article.mainImage*) where the picker writes.
        listingImageMediaId: a.mainImageMediaId || '',
        listingImageSrc:     stripUcTransforms(a.mainImageSrc || ''),   // v1.12.14 clean
        listingImageAlt:     curVal('mainImageAlt') || '',
        // Refs
        customerId:         a.customerId   || '',
        customerName:       a.customerName || '',
        newsletterId:       a.newsletterId   || '',
        newsletterName:     a.newsletterName || '',
        newsletterDate:     a.newsletterDate || '',
        revenueType:        a.revenueType || ''
      }
    };
    log('createAsset payload · realestate', payload);

    if (!url) {
      toast('Create Assets endpoint not configured — add TA_CONFIG.makeCreateAssets', 'error');
      console.log('[ASF v' + VERSION + '] would POST createAsset (RE) →', payload);
      return;
    }

    S.saving = true;
    setSaveButtonState('saving');

    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) {
          console.warn('[ASF v' + VERSION + '] createAsset (RE) unexpected response:', body);
          throw new Error('Scenario 104 did not confirm createAsset — see console. Check the scenario\'s execution history in Make.com.');
        }
        var newId = j.itemId || j.itemId || j.reItemId || null;
        S.saving = false;
        var _pf = publishFail(j);   // v1.11.12
        toast(_pf ? 'Real estate listing created as a draft, but ' + _pf : 'Real estate listing created', _pf ? 'error' : 'success');
        if (newId) draftDone('realestate', newId);   // v1.12.32
        if (newId) {
          S.article.id = newId;
          S.article.status = 'Draft';
          if (_pf) S.mode = 'edit';   // the next Save edits it, never a second create
        }
        S.dirtyFields = {};
        S.dirtySections = {};
        snapshotOriginals();
        render();
        // v1.3.4: close ASF on create-success; error path keeps it open.
        if (_pf) setSaveButtonState('idle'); else closeAfterSuccess();   // v1.11.12
      })
      .catch(function (err) {
        S.saving = false;
        setSaveButtonState('idle');
        warn('createAsset (RE) failed', err);
        toast(err && err.message ? err.message : 'Create failed', 'error');
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.2.1 — EVENT (EV) VARIANT
  //  Event create form. Reuses the shared shell, sidebar MEDIA picker
  //  ('main' for Event Image, 'og' for Event Flyer), Uploadcare
  //  upload, field primitives, dirty tracking, and commit plumbing.
  //  A separate lightweight Trix instance backs the rich-text
  //  Event Description (does not touch the Article body Trix).
  // ═══════════════════════════════════════════════════════════════

  // EV field bag. Reuses the generic mainImage* keys for the Event
  // Image (hero) and the ogImage* keys for the Event Flyer, so the
  // existing 'main'/'og' picker modes work without new plumbing.
  function blankEV() {
    var cfg = window.TA_CONFIG || {};
    return {
      id:                 null,
      assetType:          'event',
      // TA / title (auto, from config)
      taItemId:           cfg.taItemId       || '',
      titleAdminName:     cfg.titleAdminName || '',
      titleId:            cfg.titleId        || '',
      titleName:          cfg.titleName      || cfg.titleSlug || '',
      titleSlug:          cfg.titleSlug      || '',
      // Event identity
      eventName:          '',
      eventDescription:   '',     // rich text (HTML) via lightweight Trix
      eventLocation:           '',  // labeled "Venue Name" in the UI (v1.3.7)
      eventVenueRoom:          '',  // v1.3.11 — room/suite within venue
      eventVenueStreetAddress: '',  // v1.3.11 — street line only
      eventVenueCity:          '',  // v1.3.11
      eventVenueState:         '',  // v1.3.11 — 2-letter US abbrev
      eventVenueZip:           '',  // v1.3.11 — 5-digit US ZIP
      eventStartDate:     '',
      eventEndDate:       '',
      eventStartTime:     '',
      eventEndTime:       '',
      eventLink:          '',     // v1.11.10 — EVENTS event-link (was eventRedirectLink)
      eventSponsorCredit: '',     // v1.11.10 — plain text, event-sponsor-credit
      // Event Image (hero) — reuses generic main-image keys
      mainImageSrc:       '',
      mainImageMediaId:   '',
      mainImageAlt:       '',
      // Lifecycle
      status:             'Draft',
      created:            '',
      updated:            ''
    };
  }

  // Lightweight Trix for the Event Description. Distinct ids/classes
  // from the Article body editor so the two never collide. NO image
  // toolbar buttons (plain rich text — bold / italic / lists / links).
  function renderEventDescription() {
    var v          = (S.article && S.article.eventDescription) || '';
    var descDirty  = isDirtyKey('eventDescription');
    var hiddenId   = 'asf-ev-desc-input';   // stable id; re-render replaces it

    // Mirror renderMainBody: EV never calls that path, so if Trix
    // isn't loaded yet we must trigger the CDN load HERE (it re-renders
    // on resolve, flipping this textarea to the real editor) — otherwise
    // opening EV first would leave the description editor inert.
    if (!isTrixAvailable()) {
      ensureTrixLoaded();
      return '' +
        '<div class="asf-field asf-body-field" style="margin-top:8px;">' +
          '<div class="asf-field-label-row">' +
            '<label class="asf-field-label">Event description <span class="req">*</span>' + autoFilledTag('eventDescription') +
              (descDirty ? ' <span class="asf-body-dirty-dot" title="Unsaved changes"></span>' : '') +
            '</label>' +
          '</div>' +
          '<textarea class="asf-textarea' + (descDirty ? ' dirty' : '') + '"' +
            ' data-asf-field="eventDescription" rows="5"' +
            ' placeholder="Describe the event — what, when, who it\u2019s for\u2026">' +
            esc(v) +
          '</textarea>' +
        '</div>';
    }

    var hasBody    = !!v.replace(/<[^>]+>/g, '').trim();

    return '' +
      '<div class="asf-field asf-body-field" style="margin-top:8px;">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">Event description <span class="req">*</span>' + autoFilledTag('eventDescription') +
            (descDirty ? ' <span class="asf-body-dirty-dot" title="Unsaved changes"></span>' : '') +
          '</label>' +
        '</div>' +
        '<div class="asf-trix-wrap asf-ev-desc-wrap' + (descDirty ? ' dirty' : '') + '"' +
             ' data-asf-trix-mount="true">' +
          '<input type="hidden" id="' + hiddenId + '" value="' + esc(v) + '">' +
          '<trix-toolbar id="asf-ev-desc-toolbar"></trix-toolbar>' +
          '<trix-editor input="' + hiddenId + '"' +
            ' toolbar="asf-ev-desc-toolbar"' +
            ' class="asf-trix-editor asf-ev-desc-editor"' +
            ' placeholder="' +
              (hasBody ? '' : 'Describe the event — what, when, who it\u2019s for\u2026') +
            '"></trix-editor>' +
        '</div>' +
      '</div>';
  }

  // Wired in render() post-hook (alongside initInlineTrix). No-op
  // unless the EV description editor is in the DOM (i.e. EV mode).
  /* ── v1.12.39 · the Event description's AI studio (board 3) ── */
  function evAi() { if (!S.evAi) S.evAi = { unlocked: false, busy: false, filled: false, filledText: '', saved: '', savedFor: '' }; return S.evAi; }
  function evAiPlain(html) {
    var d = document.createElement('div'); d.innerHTML = String(html || '').replace(/<\/(div|p|li|h[1-6])>|<br\s*\/?>/gi, ' ');
    return String(d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function evAiWhyNot() {
    if (!window.IxAI || !window.IxAI.write) return 'ix-ai v1.5.0 is not on this page';
    if (!window.IxAIStudio || !window.IxAIStudio.open) return 'ix-ai-studio is not on this page';
    if (!(window.TA_CONFIG && TA_CONFIG.anthropicProxy)) return 'TA_CONFIG.anthropicProxy is not set on this page';
    return '';
  }
  function evAiLocked() { return !!evAiPlain(S.article && S.article.eventDescription) && !evAi().unlocked; }
  function evAiUnsaved() { var x = evAi(); return !!(x.filled && isDirtyKey('eventDescription')); }
  function evAiSavedMark() {
    var x = evAi(), t = evAiPlain(S.article && S.article.eventDescription);
    return !!(x.saved && t && !isDirtyKey('eventDescription') && window.IxAIStudio && IxAIStudio.hash(t) === x.saved);
  }
  function evAiMarkHTML() {
    var un = evAiUnsaved(), sv = !un && evAiSavedMark();
    if (!un && !sv) return '';
    return ' <span class="asf-evai-mark" title="' + (un ? 'Written by AI, not saved yet: check it before you save' : 'Written by AI and saved. The mark goes when the words are edited by hand.') + '">AI</span>';
  }
  function evAiToolsHTML() {
    var why = evAiWhyNot(), x = evAi();
    if (why) return '<span class="asf-evai-tools"><span class="asf-evai-off" title="' + esc(why) + '">AI is not available</span></span>';
    if (evAiLocked()) return '<span class="asf-evai-tools"><button type="button" class="ix-btn ix-ai-btn asf-evai-unlock" data-asf-action="ev-ai-unlock" title="The description keeps the event page\u2019s words until you press this">Change description with AI</button></span>';
    var lockable = x.unlocked && !!evAiPlain(S.article && S.article.eventDescription);
    return '<span class="asf-evai-tools"><button type="button" class="ix-ai-icon asf-evai-open' + (x.busy ? ' is-busy' : '') + '" data-asf-action="ev-ai-studio"' + (x.busy ? ' disabled' : '') +
      ' aria-label="Open the AI studio for the event description" title="Open the AI studio"></button>' +
      (lockable ? '<button type="button" class="evx-ghost asf-evai-lock" data-asf-action="ev-ai-lock">Lock again</button>' : '') + '</span>';
  }
  function evAiLoadMarks() {
    var x = evAi(), id = S.article && S.article.id;
    if (!id || x.savedFor === id || !window.IxAIStudio || !(window.TA_CONFIG && TA_CONFIG.contentUrl)) return;
    x.savedFor = id;
    IxAIStudio.marks.load(id).then(function (o) { if (!S.evAi || !S.article || S.article.id !== id) return; S.evAi.saved = (o && o.eventDescription) || ''; if (S.evAi.saved) render(); },
      function (e) { warn('event AI marks not read', e); });
  }
  function evAiFacts() {
    var a = S.article || {}, l = [];
    if (a.eventName) l.push('Event name: ' + a.eventName);
    var when = [a.eventStartDate, a.eventStartTime].filter(Boolean).join(' ') + (a.eventEndDate || a.eventEndTime ? ' to ' + [a.eventEndDate, a.eventEndTime].filter(Boolean).join(' ') : '');
    if (when.trim()) l.push('When: ' + when.trim());
    var where = [a.eventLocation, a.eventVenueRoom, a.eventVenueStreetAddress, a.eventVenueCity, a.eventVenueState, a.eventVenueZip].filter(Boolean).join(', ');
    if (where) l.push('Where: ' + where);
    if (a.eventLink) l.push('Event page: ' + a.eventLink);
    if (a.eventSponsorCredit) l.push('Sponsor credit: ' + a.eventSponsorCredit);
    var cur = evAiPlain(a.eventDescription);
    l.push('\nThe description in the form now' + (S.autoFill && S.autoFill.fields && S.autoFill.fields.eventDescription ? ' (copied from the event page)' : '') + ':\n' + (cur || '(empty)'));
    return l.join('\n');
  }
  function evAiMax() {
    var d = (typeof limitsFor === 'function' ? limitsFor('event') : []).filter(function (x) { return x.k === 'eventDescription'; })[0];
    return d && d.max ? d.max : 0;
  }
  function evAiOpen() {
    var x = evAi();
    if (x.busy || evAiLocked()) return;
    var why = evAiWhyNot(); if (why) { toast('AI is not available: ' + why, 'error'); return; }
    var max = evAiMax();
    if (!max) { toast('The description\u2019s limit is not read yet; try again in a moment.', 'info'); return; }
    var cfgT = window.TA_CONFIG || {}, ta = String(cfgT.taItemId || ''), title = String(cfgT.titleName || cfgT.titleSlug || 'this title');
    x.busy = true; render();
    var stP = (ta && cfgT.contentUrl) ? IxAIStudio.standing.load(ta, 'event').then(null, function (e) { warn('event standing not read', e); return {}; }) : Promise.resolve({});
    Promise.all([IxAIStudio.config(), stP]).then(function (r) {
      var cfg = r[0], st = r[1] || {}, fc = ((cfg.fields || {}).event || {}).eventDescription || {}, def = fc.standing || '';
      return IxAIStudio.open({
        field: { key: 'eventDescription', label: fc.label || 'Event description', max: max, min: 0, value: evAiPlain(S.article.eventDescription) },
        context: [S.article.eventName || 'New event', title].join(' \u00b7 '),
        titleName: title,
        long: true,
        prompt: function (standingText) { return IxAIStudio.prompt({ cfg: cfg, type: 'event', key: 'eventDescription', titleName: title, standing: standingText, facts: evAiFacts() }); },
        standing: { text: st.eventDescription || def, isDefault: !st.eventDescription, defaultText: def,
          save: function (text) {
            if (!ta) return Promise.reject(new Error('this page has no TA_CONFIG.taItemId'));
            var t = IxAIStudio.fold(text), store = t && t !== def ? t : '';
            return IxAIStudio.standing.save(ta, 'event', 'eventDescription', store).then(function () { return { text: store || def, isDefault: !store }; });
          } },
        useHint: 'Use puts it in the Event description as a change. Save on the form writes it.'
      });
    }).then(function (res) {
      x.busy = false;
      if (res && res.text != null) {
        var text = IxAIStudio.fold(res.text);
        var html = '<div>' + esc(text) + '</div>';
        var orig = (S.originalValues && 'eventDescription' in S.originalValues) ? (S.originalValues.eventDescription || '') : '';
        S.article.eventDescription = html;
        if (!S.dirtyFields) S.dirtyFields = {};
        if (html === orig) delete S.dirtyFields.eventDescription; else S.dirtyFields.eventDescription = { from: orig, to: html };
        x.filled = true; x.filledText = text;
        deriveDirtySections(); refreshFooter(); refreshDirtyStamp();
      }
      render();
    }).catch(function (e) {
      x.busy = false; render();
      toast('The AI studio did not open: ' + ((e && e.message) || e), 'error');
    });
  }
  window.addEventListener('inbx:asset-saved', function (e) {   // v1.12.39 — the saved AI mark
    var d = (e && e.detail) || {}, x = S.evAi;
    if (d.assetType !== 'event' || !d.itemId || !x || !window.IxAIStudio || !(window.TA_CONFIG && TA_CONFIG.contentUrl)) return;
    var t = evAiPlain(S.article && S.article.eventDescription), set = [], clear = [];
    if (x.filled && t && t === x.filledText) set.push({ field: 'eventDescription', hash: IxAIStudio.hash(t) });
    else if (x.saved && IxAIStudio.hash(t) !== x.saved) clear.push('eventDescription');
    if (!set.length && !clear.length) return;
    IxAIStudio.marks.save(d.itemId, String((window.TA_CONFIG || {}).taItemId || ''), set, clear).then(null, function (err) { warn('event AI mark not written for ' + d.itemId, err); });
  });

  function initEventTrix() {
    var ed = qs(S.overlay, 'trix-editor.asf-ev-desc-editor');
    if (!ed) return;                 // not in EV mode
    evAiLoadMarks();                 // v1.12.39
    if (ed._asfEvBound) return;      // safety net
    ed._asfEvBound = true;
    ed.addEventListener('trix-change', onEventDescChange);
    ed.addEventListener('trix-blur',   onEventDescChange);
    // No customizeTrixToolbar — EV description has no image insertion.
    // Drop Trix's native file-tools group so the (unused) attach
    // affordance doesn't appear.
    var stripFileTools = function () {
      var tb = qs(S.overlay, '#asf-ev-desc-toolbar');
      if (!tb) return;
      var ft = tb.querySelector('.trix-button-group--file-tools');
      if (ft) ft.remove();
    };
    ed.addEventListener('trix-initialize', stripFileTools);
    setTimeout(stripFileTools, 0);
  }

  function onEventDescChange(e) {
    var el = e && e.target;
    if (!el) return;
    var html = el.innerHTML || '';
    if (!S.article) S.article = {};
    var orig = (S.originalValues && 'eventDescription' in S.originalValues)
      ? (S.originalValues.eventDescription || '')
      : '';
    S.article.eventDescription = html;
    if (S.evAi && S.evAi.filled && evAiPlain(html) !== S.evAi.filledText) { S.evAi.filled = false; var wr = qs(S.overlay, '.asf-ev-desc-wrap'); if (wr) wr.classList.remove('is-ai'); var dz = qs(S.overlay, '.evx-desc'); if (dz) dz.classList.remove('is-ai'); }   // v1.12.39 a hand edit
    if (html === orig) {
      if (S.dirtyFields) delete S.dirtyFields.eventDescription;
    } else {
      if (!S.dirtyFields) S.dirtyFields = {};
      S.dirtyFields.eventDescription = { from: orig, to: html };
    }
    deriveDirtySections();
    refreshFooter();
    refreshDirtyStamp();
  }

  // Two image zones — Event Image (hero, 'main' mode) + Social / OG
  // image ('og' mode, real OG/social-promo image). Modeled on
  // renderREImageZone. v1.2.2 — second zone is a genuine OG image
  // (not a flyer): keys, payload, and label all agree.
  function renderEVImageZones() {
    var a       = S.article || {};

    function zone(opts) {
      var url = opts.url || '';
      var card;
      var zDirty = !!(opts.field && isDirtyKey(opts.field)) ? ' dirty' : '';   // v1.11.10
      if (url) {
        card =
          '<div class="asf-mainog-card has-image' + zDirty + '">' +
            '<div class="asf-mainog-img"' +
                 ' style="background-image:url(' + esc(mainImageDisplayUrl(url)) + ');"' +
                 ' data-asf-action="' + esc(opts.previewAction) + '" title="Click to preview full size"></div>' +
            '<div class="asf-mainog-actions">' +
              '<button type="button" class="asf-mainog-act" data-asf-action="' + esc(opts.replaceAction) + '">Replace</button>' +
            '</div>' +
          '</div>';
      } else {
        card =
          '<div class="asf-mainog-card empty' + zDirty + '"' +
               ' data-asf-action="' + esc(opts.attachAction) + '" title="Click to attach from MEDIA library">' +
            '<div class="asf-mainog-empty-icon">' + opts.icon + '</div>' +
            '<div class="asf-mainog-empty-prompt">' + esc(opts.prompt) + '</div>' +
            '<div class="asf-mainog-empty-sub">' + esc(opts.sub) + '</div>' +
          '</div>';
      }
      return '' +
        '<div class="asf-mainog-zone">' +
          '<div class="asf-mainog-head">' +
            '<span class="asf-mainog-title">' + esc(opts.title) + '</span>' +
            (url ? '<span class="asf-mainog-badge">attached</span>' : '') +
            fieldCancelLink(opts.field) +
          '</div>' +
          card +
          (opts.secondary || '') +
        '</div>';
    }

    return '' +
      '<div class="asf-ev-images">' +
        zone({
          title: 'Event image', url: a.mainImageSrc, icon: '\uD83D\uDDBC', field: 'mainImageSrc',
          prompt: 'Click to attach event image', sub: 'hero \u00b7 top of listing',
          attachAction: 'attach-main-from-media',
          replaceAction: 'replace-main-image',
          previewAction: 'preview-main-image'
        }) +
      '</div>';
  }

  // v1.3.8 — small per-field tag marking a Claude-populated value.
  function autoFilledTag(field) {
    return (field && S.autoFill && S.autoFill.fields && S.autoFill.fields[field])
      ? ' <span class="asf-autofill-tag">auto-filled</span>' : '';
  }

  // v1.5.29 — AI provenance badge (ix-ai-badge-v1.0.0.css).
  // Renders the shared 3-star marker beside a field label when THIS
  // field's value was written by an AI engine. Provenance, not a
  // warning: it answers "where did this come from", and it is
  // deliberately absent on values taken verbatim from the publisher's
  // own metadata table (those never pass through aiSetField).
  // Reused platform-wide — same glyph, same meaning, every surface.
  var IX_AI_BADGE_SVG =
    '<svg class="ix-ai-badge__glyph" viewBox="0 0 16 16" aria-hidden="true">' +
      '<path class="ix-ai-star ix-ai-star--lg" d="M6 1.6 L7.05 4.95 L10.4 6 L7.05 7.05 L6 10.4 L4.95 7.05 L1.6 6 L4.95 4.95 Z"/>' +
      '<path class="ix-ai-star ix-ai-star--md" d="M12.1 7.2 L12.75 9.25 L14.8 9.9 L12.75 10.55 L12.1 12.6 L11.45 10.55 L9.4 9.9 L11.45 9.25 Z"/>' +
      '<path class="ix-ai-star ix-ai-star--sm" d="M4.3 11.2 L4.75 12.6 L6.15 13.05 L4.75 13.5 L4.3 14.9 L3.85 13.5 L2.45 13.05 L3.85 12.6 Z"/>' +
    '</svg>';

  function aiBadge(field, opts) {
    if (!field || !S.aiFilled || !S.aiFilled[field]) return '';
    var o     = opts || {};
    var cls   = 'ix-ai-badge' + (o.sm ? ' ix-ai-badge--sm' : '') + (o.label ? ' ix-ai-badge--label' : '');
    var note  = o.title || 'Filled by AI \u2014 review before publishing';
    return ' <span class="' + cls + '" role="img" aria-label="' + esc(note) + '"' +
           ' title="' + esc(note) + '">' + IX_AI_BADGE_SVG + '</span>';
  }

  // v1.3.8 — URL bar at the top of the Create Event form.
  function renderEventUrlBar() {
    if (S.mode !== 'create' || (S.assetType !== 'event' && S.assetType !== 'realestate')) return '';
    var isRE = S.assetType === 'realestate';   // v1.12.1
    var af = S.autoFill || {};
    var loading = !!af.loading;
    var status = '';
    if (loading) {
      status = '<div class="asf-urlfetch-status"><span class="asf-spin"></span>Reading page\u2026</div>';
    } else if (af.error) {
      status = '<div class="asf-urlfetch-status err">' + esc(af.error) + '</div>';
    } else if (af.done) {
      status = '<div class="asf-urlfetch-status ok">\u2713 Filled ' + (af.count || 0) +
               ' field' + ((af.count === 1) ? '' : 's') +
               (af.sourceHost ? (' from ' + esc(af.sourceHost)) : '') +
               ' \u2014 review and edit, then Save. Nothing is submitted yet.</div>';
    }
    return '' +
      '<div class="asf-urlfetch asf-urlfetch--hero">' +   // v1.12.1 — the "start here" step
        '<div class="asf-urlfetch-head">Start here: fill from the ' + (isRE ? 'listing' : 'event') + '\u2019s web page</div>' +
        (af.done ? '' : '<div class="asf-urlfetch-sub">Paste the page address. Every field below fills with the page\u2019s own words; you check them and save.</div>') +
        '<div class="asf-urlfetch-row">' +
          '<input type="text" id="asf-autofill-url-input" class="asf-input asf-urlfetch-input"' +
            ' value="' + esc(af.url || '') + '" placeholder="https://\u2026 ' + (isRE ? 'the home\u2019s listing page' : 'the event\u2019s page') + '"' +
            (loading ? ' disabled' : '') + '>' +
          '<button type="button" class="asf-urlfetch-btn" data-asf-action="' + (isRE ? 're-url-fetch' : 'event-url-fetch') + '"' +
            (loading ? ' disabled' : '') + '>' +
            (loading ? 'Reading\u2026' : 'Fetch &amp; fill') +
          '</button>' +
        '</div>' +
        status +
      '</div>';
  }

  // v1.6.6 — candidate grid. ONE CLICK = CONDITION. There is no
  // second button and no intermediate selected-but-not-persisted
  // state; clicking a tile calls Scenario B for that tile
  // immediately. While a call is in flight every tile is disabled
  // (a second click cannot race the first and strand a MEDIA row)
  // and the active tile carries a spinner in the check slot.
  // No new CSS: asf-img-thumb / .selected / asf-img-check /
  // asf-spin all already exist in ta-asf-v1.6.4.css.
  function renderEventFoundImage() {
    var af = S.autoFill || {};
    var imgs = af.images || [];
    if (!imgs.length) return '';
    var working = af.conditioningUrl || '';
    var busy    = !!working;

    var thumbs = imgs.map(function (u) {
      var on = (u === working);
      return '<button type="button" class="asf-img-thumb' + (on ? ' selected' : '') + '"' +
        ' data-asf-action="event-pick-image" data-asf-image="' + esc(u) + '"' +
        (busy ? ' disabled' : '') +
        (busy && !on ? ' style="opacity:.45;"' : '') +
        ' title="' + esc(busy ? (on ? 'Conditioning this image\u2026' : 'Waiting\u2026') : u) + '">' +
        '<img src="' + esc(u) + '" alt="" loading="lazy">' +
        (on ? '<span class="asf-img-check"><span class="asf-spin"></span></span>' : '') +
        '</button>';
    }).join('');

    var head = busy
      ? 'Conditioning\u2026 pulling the image into Uploadcare and setting it as the event hero.'
      : 'Found ' + imgs.length + ' image' + (imgs.length === 1 ? '' : 's') +
        ' on the page \u2014 click one to use it as the ' + (S.assetType === 'realestate' ? 'listing photo' : 'event image');

    return '' +
      '<div class="asf-found-image">' +
        '<div class="asf-found-image-head">' + head + '</div>' +
        '<div class="asf-img-grid">' + thumbs + '</div>' +
        '<div class="asf-found-image-note">Clicking a photo saves it to the library and sets it straight away.</div>' +
      '</div>';
  }

  // v1.6.6 — POST an image URL to the Scenario B remote-URL route; on
  // success set it as the event hero and clear the candidate grid.
  // The URL is now an ARGUMENT, passed straight from the clicked
  // tile, so pick-and-condition is one atomic action. It still falls
  // back to S.autoFill.image for any caller that predates v1.6.6.
  // S.autoFill.conditioningUrl (was: the boolean .conditioning)
  // identifies WHICH tile is working so the grid can show it.
  function conditionEventImage(srcUrl) {
    if (!S.autoFill) S.autoFill = {};
    if (S.autoFill.conditioningUrl) return;      // one in flight at a time
    var url = srcUrl || S.autoFill.image;
    if (!url) { toast('Pick an image first', 'info'); return; }
    var endpoint = CFG.tenant.makeConditioner();
    if (!endpoint) { toast('makeConditioner URL not configured in TA_CONFIG', 'error'); return; }

    S.autoFill.image           = url;
    S.autoFill.conditioningUrl = url;
    render();

    var fname = ((S.article && (S.article.eventName || S.article.propertyAddress)) || (S.assetType === 'realestate' ? 'listing' : 'event')) + ' image';   // v1.12.1
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        remoteImageUrl:    url,
        fileName:          fname,
        taItemId:          CFG.tenant.taItemId(),
        componentRole:     'main-image',
        componentRoleHash: CFG.tenant.roleHash('mainImage')
      })
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || (j.success !== true && j.ok !== true) || !j.mediaItemId) {
          throw new Error((j && j.error) || 'No MEDIA returned');
        }
        var media = { mediaId: j.mediaItemId, imageUrl: j.uploadcareUrl || '', name: fname };
        setMainImageFromMedia(media);
        // v1.3.12: event uses ONE image; previously also wrote og as a
        // dual-write for parity with the old payload. Payload no longer
        // carries og keys for events, so this is now a single set.
        S.autoFill.images          = [];
        S.autoFill.image           = null;
        S.autoFill.conditioningUrl = '';
        render();
        toast('Event image conditioned & set', 'success');
      })
      .catch(function (err) {
        // v1.6.6 — clear the in-flight tile but KEEP the candidate grid
        // so the operator can retry the same tile or pick another one.
        S.autoFill.conditioningUrl = '';
        warn('condition event image failed', err);
        render();
        toast('Conditioning failed \u2014 ' + (err && err.message ? err.message : 'unknown error') +
              '. The event image is NOT set. Click a thumbnail to retry.', 'error');
      });
  }

  // v1.3.8 — POST the URL to the extract-event worker, prefill the form.
  function fetchEventFromUrl() {
    if (!S.autoFill) S.autoFill = { url:'', loading:false, done:false, count:0, image:null, fields:{} };
    var input = qs(S.overlay, '#asf-autofill-url-input');
    var url = input ? String(input.value || '').trim() : '';
    if (!url) { toast('Paste an event page URL first', 'info'); return; }
    if (!/^https?:\/\//i.test(url)) { toast('URL must start with http:// or https://', 'error'); return; }
    var endpoint = CFG.tenant.makeExtractEvent();
    if (!endpoint) { toast('makeExtractEvent URL not configured in TA_CONFIG', 'error'); return; }

    S.autoFill.url = url;
    S.autoFill.loading = true;
    S.autoFill.error = '';
    render();

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: url })
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true || !j.fields) throw new Error((j && j.error) || 'No event data returned');
        var f = j.fields;
        var keys = ['eventName','eventDescription','eventLocation',
                    'eventVenueRoom','eventVenueStreetAddress','eventVenueCity',
                    'eventVenueState','eventVenueZip',
                    'eventStartDate','eventStartTime','eventEndDate','eventEndTime',
                    'eventLink'];
        // v1.11.10 — the extract-event Worker answers the link as
        // eventRedirectLink; the form's key is eventLink.
        if (f.eventLink == null && f.eventRedirectLink != null) f.eventLink = f.eventRedirectLink;
        if (!S.article) S.article = {};
        S.autoFill.fields = {};
        var n = 0;
        keys.forEach(function (k) {
          var val = f[k];
          if (val != null && String(val).trim() !== '') {
            S.article[k] = String(val);
            S.autoFill.fields[k] = true;
            n++;
          }
        });
        var imgs = Array.isArray(j.images) ? j.images.filter(function (x) { return /^https?:\/\//i.test(x); }) : [];
        if (!imgs.length && j.imageUrl && /^https?:\/\//i.test(j.imageUrl)) imgs = [j.imageUrl];
        S.autoFill.images  = imgs;
        S.autoFill.image   = imgs[0] || null;
        S.autoFill.count   = n;
        S.autoFill.done    = true;
        S.autoFill.loading = false;
        try { S.autoFill.sourceHost = new URL(url).hostname.replace(/^www\./, ''); }
        catch (e) { S.autoFill.sourceHost = ''; }
        render();
        toast('Filled ' + n + ' field' + (n === 1 ? '' : 's') + ' \u2014 review before saving', 'success');
      })
      .catch(function (err) {
        S.autoFill.loading = false;
        S.autoFill.error = 'Could not read that page \u2014 ' + (err && err.message ? err.message : 'unknown error');
        warn('extract-event failed', err);
        render();
        toast('Auto-fill failed \u2014 ' + (err && err.message ? err.message : 'unknown error'), 'error');
      });
  }

  // v1.12.1 — one home's listing page → the RE form (extract-event v1.3.3, kind listing).
  function fetchListingFromUrl() {
    if (!S.autoFill) S.autoFill = { url:'', loading:false, done:false, count:0, image:null, fields:{} };
    var input = qs(S.overlay, '#asf-autofill-url-input');
    var url = input ? String(input.value || '').trim() : '';
    if (!url) { toast('Paste the listing page address first', 'info'); return; }
    if (!/^https?:\/\//i.test(url)) { toast('The address must start with http:// or https://', 'error'); return; }
    var endpoint = CFG.tenant.makeExtractEvent();
    if (!endpoint) { toast('makeExtractEvent URL not configured in TA_CONFIG', 'error'); return; }
    var phases = reOptList('listing-phase').map(function (o) { return o.label; });
    S.autoFill.url = url; S.autoFill.loading = true; S.autoFill.error = '';
    render();
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ url: url, kind: 'listing', phases: phases }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true || !j.fields) throw new Error((j && j.error) || 'No listing data returned');
        if (j.kind !== 'listing') throw new Error('the extractor is older than v1.3.3 and read this as an event');
        var f = j.fields;
        if (!S.article) S.article = {};
        S.autoFill.fields = {};
        var n = 0;
        ['propertyAddress','propertyPrice','bedrooms','bathrooms','sqFt','propertyMls','brokerage','propertyFeatures','propertyLink'].forEach(function (k) {
          var val = f[k];
          if (val != null && String(val).trim() !== '') { S.article[k] = String(val); S.autoFill.fields[k] = true; n++; }
        });
        var pid = f.listingPhase ? reOptIdByLabel('listing-phase', f.listingPhase) : '';
        if (pid) {
          S.article.listingPhase = pid; S.autoFill.fields.listingPhase = true; n++;
          if (rePhaseHidesPrice(pid)) { S.article.hidePrice = true; S.reAutoHide = true; }
        } else if (f.statusPrinted && String(f.statusPrinted).trim()) {
          S.article.propertyStatus = String(f.statusPrinted).trim(); S.autoFill.fields.propertyStatus = true; n++;   // Phase note
        }
        var imgs = Array.isArray(j.images) ? j.images.filter(function (x) { return /^https?:\/\//i.test(x); }) : [];
        S.autoFill.images = imgs; S.autoFill.image = imgs[0] || null;
        S.autoFill.count = n; S.autoFill.done = true; S.autoFill.loading = false;
        S.autoFill.note = j.note || '';
        try { S.autoFill.sourceHost = new URL(url).hostname.replace(/^www\./, ''); } catch (e) { S.autoFill.sourceHost = ''; }
        render();
        toast('Filled ' + n + ' field' + (n === 1 ? '' : 's') + ' \u2014 review before saving', 'success');
      })
      .catch(function (err) {
        S.autoFill.loading = false;
        S.autoFill.error = 'Could not read that page \u2014 ' + (err && err.message ? err.message : 'unknown error');
        warn('extract listing failed', err);
        render();
        toast('Auto-fill failed \u2014 ' + (err && err.message ? err.message : 'unknown error'), 'error');
      });
  }

  // EV main column — event identity + description + schedule + images.
  /* ═══ v1.12.0 — EVENT FORM, ONE SCREEN (mockup v0.2 + 26 Oct changes) ═══ */
  function evxFrom(field) {
    return !!(field && S.autoFill && S.autoFill.fields && S.autoFill.fields[field] && !isDirtyKey(field));
  }
  // One input, same markup contract as renderField (class asf-input,
  // data-asf-field) so the delegated handlers treat it the same.
  function evxInput(o) {
    var v = o.value == null ? '' : String(o.value);
    var cls = 'asf-input' + (o.mono ? ' url' : '') + (isDirtyKey(o.field) ? ' dirty' : '');
    return '<span class="evx-in' + (o.type === 'date' || o.type === 'time' ? ' evx-in--dt' : '') + '">' +
      '<input type="' + esc(o.type || 'text') + '" class="' + cls + '" data-asf-field="' + esc(o.field) + '"' +
        ' value="' + esc(v) + '"' + (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') +
        ' aria-label="' + esc(o.aria || o.field) + '">' +
      (evxFrom(o.field) ? '<span class="evx-dot" title="From the event page"></span>' : '') +
    '</span>';
  }
  // A row: label (with any cancel links) beside one or more inputs.
  function evxRow(label, req, inputs, splitCls) {
    var cancels = inputs.map(function (o) { return fieldCancelLink(o.field); }).join('');
    return '<div class="evx-row">' +
      '<div class="evx-lab">' + esc(label) + (req ? ' <span class="req">*</span>' : '') + cancels + '</div>' +
      '<div class="evx-split ' + (splitCls || '') + '">' +
        inputs.map(function (o) { if (!o.aria) o.aria = label; return evxInput(o); }).join('') +
      '</div>' +
    '</div>';
  }
  function renderEvxImage() {
    var a = S.article || {}, af = S.autoFill || {};
    var url = a.mainImageSrc || '';
    var imgs = af.images || [], working = af.conditioningUrl || '', busy = !!working;
    var hero = url
      ? '<div class="evx-hero' + (isDirtyKey('mainImageSrc') ? ' dirty' : '') + '" style="background-image:url(' + esc(mainImageDisplayUrl(url)) + ');"' +
          ' data-asf-action="preview-main-image" title="Click to preview full size"></div>'
      : '<div class="evx-hero evx-hero--empty" data-asf-action="attach-main-from-media" title="Choose from the MEDIA library">' +
          (busy ? '<span class="asf-spin"></span> Setting the event image\u2026' : 'No event image yet') + '</div>';
    var thumbs = imgs.length
      ? '<div class="evx-cands">' + imgs.map(function (u) {
          var on = (u === working);
          return '<button type="button" class="evx-cand' + (on ? ' on' : '') + '" data-asf-action="event-pick-image" data-asf-image="' + esc(u) + '"' +
            (busy ? ' disabled' : '') + ' title="' + esc(busy ? (on ? 'Setting this image\u2026' : 'Waiting\u2026') : 'Use this photo') + '">' +
            '<img src="' + esc(u) + '" alt="" loading="lazy">' + (on ? '<span class="asf-spin"></span>' : '') + '</button>';
        }).join('') + '</div>' +
        '<div class="evx-small">' + imgs.length + ' photo' + (imgs.length === 1 ? '' : 's') + ' on the page. Click one to use it.</div>'
      : '';
    return (isDirtyKey('mainImageSrc') ? '<div class="evx-imghead">' + fieldCancelLink('mainImageSrc') + '</div>' : '') +
      hero + thumbs +
      '<div class="evx-btns">' +
        '<button type="button" class="evx-ghost" data-asf-action="upload-main">Upload</button>' +
        '<button type="button" class="evx-ghost" data-asf-action="' + (url ? 'replace-main-image' : 'attach-main-from-media') + '">From library</button>' +
      '</div>';
  }
  function renderEvxDescription() {
    // Reuses the Trix mount (ids, init and change handling) of renderEventDescription.
    var html = renderEventDescription();
    var aibar = '<div class="evx-aibar">' + evAiMarkHTML() + evAiToolsHTML() + '</div>';   // v1.12.39 the AI studio, above the box
    return '<div class="evx-row evx-row--grow">' +
      '<div class="evx-lab">Description <span class="req">*</span>' + fieldCancelLink('eventDescription') + '</div>' +
      '<div class="evx-desc' + (evAiUnsaved() ? ' is-ai' : '') + '">' + aibar + html + (evxFrom('eventDescription') ? '<span class="evx-dot evx-dot--desc" title="From the event page"></span>' : '') + '</div>' +
    '</div>';
  }
  function renderEvx() {
    var picker = S.inlinePicker && S.inlinePicker.open;
    var a = S.article || {};
    return '<div class="asf-evx">' +
      renderEventUrlBar() +
      '<div class="evx-cols">' +
        '<div class="evx-col evx-c1"><div class="evx-band">What</div>' +
          evxRow('Name', true, [{ field: 'eventName', value: curValRead('eventName'), placeholder: 'e.g. Summer Street Fair' }]) +
          renderEvxDescription() +
        '</div>' +
        '<div class="evx-col evx-c2"><div class="evx-band">When &amp; where</div>' +
          evxRow('Starts', true, [{ field: 'eventStartDate', type: 'date', value: curValRead('eventStartDate'), aria: 'Start date' },
                                   { field: 'eventStartTime', type: 'time', value: curValRead('eventStartTime'), aria: 'Start time' }], 'evx-s21') +
          evxRow('Ends', false, [{ field: 'eventEndDate', type: 'date', value: curValRead('eventEndDate'), aria: 'End date' },
                                  { field: 'eventEndTime', type: 'time', value: curValRead('eventEndTime'), aria: 'End time' }], 'evx-s21') +
          '<div class="evx-gap"></div>' +
          evxRow('Venue', true, [{ field: 'eventLocation', value: curValRead('eventLocation'), placeholder: 'e.g. Memorial Hall' }]) +
          evxRow('Room', false, [{ field: 'eventVenueRoom', value: curValRead('eventVenueRoom'), placeholder: 'e.g. Banquet Room A' }]) +
          evxRow('Street', false, [{ field: 'eventVenueStreetAddress', value: curValRead('eventVenueStreetAddress'), placeholder: 'e.g. 12 Main St' }]) +
          evxRow('City, state, zip', false, [{ field: 'eventVenueCity', value: curValRead('eventVenueCity'), placeholder: 'City', aria: 'City' },
                                              { field: 'eventVenueState', value: curValRead('eventVenueState'), placeholder: 'NJ', aria: 'State' },
                                              { field: 'eventVenueZip', value: curValRead('eventVenueZip'), placeholder: '07481', aria: 'Zip' }], 'evx-s3') +
          '<div class="evx-gap"></div>' +
          evxRow('Event link', false, [{ field: 'eventLink', mono: true, value: curValRead('eventLink'), placeholder: 'https:// tickets or info page' }]) +
          '<div class="evx-small evx-indent">Readers click through to this page.</div>' +
        '</div>' +
        '<div class="evx-col evx-c3">' +
          (picker ? renderInlinePicker() :
            '<div class="evx-band">Picture &amp; credit</div>' +
            renderEvxImage() +
            '<div class="evx-gap"></div>' +
            evxRow('Sponsor', false, [{ field: 'eventSponsorCredit', value: curValRead('eventSponsorCredit'), placeholder: 'Presented by\u2026' }]) +
            evxRow('Print issue', false, [{ field: 'printIssueSource', value: curValRead('printIssueSource'), placeholder: 'e.g. November 2026' }])) +
        '</div>' +
      '</div>' +
    '</div>';
  }
  function renderEvxReady() {
    var a = S.article || {};
    var desc = String(curValRead('eventDescription') || '').replace(/<[^>]+>/g, '').trim();
    var items = [['Name', String(curValRead('eventName') || '').trim()], ['Description', desc],
                 ['Start', curValRead('eventStartDate')], ['Venue', String(curValRead('eventLocation') || '').trim()],
                 ['Image', a.mainImageSrc]];
    return '<div class="evx-ready">' + items.map(function (x) {
        return '<span class="' + (x[1] ? 'ok' : 'no') + '">' + (x[1] ? '\u2713' : '\u25CB') + ' ' + x[0] + '</span>';
      }).join('') +
      '<span class="evx-legend"><span class="evx-dot evx-dot--inline"></span>From the event page</span>' +
    '</div>';
  }
  function ensureEvxStyles() {
    if (document.getElementById('asf-v1121-styles')) return;
    var st = document.createElement('style');
    st.id = 'asf-v1121-styles';
    var P = '.ta-asf .asf-panel--evx ';
    st.textContent =
      '.ta-asf .asf-panel.asf-panel--evx{max-width:1500px!important;height:100vh!important;min-height:0!important;}' +
      P + '.asf-action-bar{max-width:1500px!important;padding:10px 24px!important;}' +
      P + '.asf-evx{flex:1;min-height:0;display:flex;flex-direction:column;background:#fff;padding-bottom:58px;}' +
      P + '.asf-urlfetch{margin:18px 28px 6px!important;}' +
      P + '.evx-cols{flex:1;min-height:0;display:grid;grid-template-columns:1.05fr 1.2fr .85fr;}' +
      P + '.evx-col{min-height:0;overflow:auto;display:flex;flex-direction:column;padding:20px 24px 14px;border-right:1px solid #E8E4DA;}' +
      P + '.evx-c3{border-right:0;background:#FAF9F5;}' +
      P + '.evx-band{font:700 13px "DM Sans",sans-serif;padding:7px 12px;border-radius:6px;margin-bottom:16px;flex:0 0 auto;}' +
      P + '.evx-c1 .evx-band{background:#E8EFF7;color:#2F5D8A}' + P + '.evx-c1 .evx-lab{color:#2F5D8A}' +
      P + '.evx-c2 .evx-band{background:#F6EEDC;color:#7A5A1E}' + P + '.evx-c2 .evx-lab{color:#7A5A1E}' +
      P + '.evx-c3 .evx-band{background:#E3F1EA;color:#2E6B4F;margin-bottom:12px}' + P + '.evx-c3 .evx-lab{color:#2E6B4F}' +
      P + '.evx-row{display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center;gap:10px;margin-bottom:12px;flex:0 0 auto;}' +
      P + '.evx-row--grow{flex:1 1 auto;min-height:160px;align-items:stretch;margin-bottom:0;}' +
      P + '.evx-lab{font:600 13px/1.25 "DM Sans",sans-serif;}' +
      P + '.evx-lab .req{color:#B33;}' +
      P + '.evx-lab .asf-field-cancel{display:block;margin:2px 0 0;padding:0;font-size:11px;font-weight:400;}' +
      P + '.evx-split{display:grid;gap:6px;min-width:0;}' +
      P + '.evx-s21{grid-template-columns:minmax(0,1fr) 138px;}' + P + '.evx-s3{grid-template-columns:minmax(0,1.4fr) 56px minmax(0,.8fr);}' +
      P + '.evx-in{position:relative;display:block;min-width:0;}' +
      P + '.evx-in .asf-input{height:36px!important;padding:0 24px 0 9px!important;font-size:13px!important;width:100%!important;margin:0!important;}' +
      P + '.evx-in--dt .asf-input{padding-right:6px!important;}' + P + '.evx-in--dt .evx-dot{right:36px;}' +
      P + '.evx-dot{position:absolute;right:9px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#3B82F6;box-shadow:0 0 0 2px #fff;pointer-events:none;}' +
      P + '.evx-in .asf-input.dirty + .evx-dot{display:none;}' +
      P + '.evx-dot--desc{top:16px;right:12px;margin:0;z-index:2;}' +
      P + '.evx-dot--inline{position:static;display:inline-block;margin:0 6px 0 0;vertical-align:0;box-shadow:none;}' +
      P + '.evx-desc{position:relative;min-height:0;display:flex;flex-direction:column;}' +
      P + '.evx-desc .asf-field{margin:0!important;flex:1;min-height:0;display:flex;flex-direction:column;}' +
      P + '.evx-desc .asf-field-label-row{display:none!important;}' +
      P + '.evx-desc .asf-trix-wrap{flex:1;min-height:0;display:flex;flex-direction:column;}' +
      P + '.evx-desc trix-editor{flex:1;min-height:0!important;overflow:auto;}' +
      P + '.evx-desc textarea{flex:1;min-height:120px;}' +
      P + '.evx-gap{height:10px;flex:0 0 auto;}' +
      P + '.evx-desc trix-toolbar .trix-button-row{flex-wrap:wrap!important;overflow:visible!important;}' +
      P + '.evx-small{font-size:11px;color:#7A8A8A;margin:4px 0 2px;}' +
      P + '.evx-indent{margin-left:98px;}' +
      P + '.evx-imghead{display:flex;align-items:baseline;gap:8px;margin-bottom:6px;}' +
      P + '.evx-imghead .asf-field-cancel{font-size:11px;}' +
      P + '.evx-hero{aspect-ratio:4/3;max-height:22vh;border-radius:6px;background:#EDEAE1 center/cover no-repeat;cursor:pointer;flex:0 0 auto;border:1px solid #DDD8CC;}' +
      P + '.evx-hero.dirty{border:2px solid #C4A35A;box-shadow:0 0 0 3px rgba(196,163,90,.25);}' +
      P + '.evx-hero--empty{display:flex;align-items:center;justify-content:center;gap:8px;color:#7A8A8A;font-size:13px;border-style:dashed;}' +
      P + '.evx-cands{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px;}' +
      P + '.evx-cand{position:relative;aspect-ratio:4/3;padding:0;border:1px solid #DDD8CC;border-radius:5px;overflow:hidden;background:#fff;cursor:pointer;}' +
      P + '.evx-cand img{width:100%;height:100%;object-fit:cover;display:block;}' +
      P + '.evx-cand.on{outline:2px solid #2E6B4F;outline-offset:1px;}' +
      P + '.evx-cand .asf-spin{position:absolute;right:4px;top:4px;}' +
      P + '.evx-btns{display:flex;gap:8px;margin:8px 0 4px;}' +
      P + '.evx-ghost{height:28px;border:1px solid #DDD8CC;background:#fff;border-radius:6px;font:12px "DM Sans",sans-serif;color:#4A5A5A;padding:0 10px;cursor:pointer;}' +
      P + '.evx-status{margin-top:auto;display:flex;align-items:center;gap:6px;font-size:12px;color:#4A5A5A;padding-top:8px;border-top:1px solid #E8E4DA;}' +
      P + '.evx-sdot{width:8px;height:8px;border-radius:50%;background:#C9A24A;}' +
      P + '.evx-ready{display:flex;align-items:center;gap:14px;margin:0 auto 0 16px;font-size:12px;color:#4A5A5A;flex-wrap:wrap;}' +
      P + '.evx-ready .ok{color:#1F7A5C;}' + P + '.evx-ready .no{color:#9A9A9A;}' +
      P + '.evx-legend{margin-left:10px;padding-left:14px;border-left:1px solid #E8E4DA;color:#4A5A5A;}';
    document.head.appendChild(st);
  }

  function renderEVMain() {
    return '' +
      renderEventUrlBar() +
      '<div class="asf-re-headline">' +
        renderField({
          label: 'Event name', field: 'eventName', req: true,
          value: curValRead('eventName'),
          placeholder: 'e.g. Summer Street Fair'
        }) +
      '</div>' +

      renderEventDescription() +

      '<div class="asf-ev-grid-2-1">' +
        renderField({
          label: 'Venue Name', field: 'eventLocation', req: true,
          value: curValRead('eventLocation'),
          placeholder: 'e.g. Memorial Hall'
        }) +
        renderField({
          label: 'Venue Room', field: 'eventVenueRoom',
          value: curValRead('eventVenueRoom'),
          placeholder: 'e.g. Banquet Room A'
        }) +
      '</div>' +
      renderField({
        label: 'Venue Street Address', field: 'eventVenueStreetAddress',
        value: curValRead('eventVenueStreetAddress'),
        placeholder: 'e.g. 12 Main St'
      }) +
      '<div class="asf-ev-grid-2-1-1">' +
        renderField({
          label: 'Venue City', field: 'eventVenueCity',
          value: curValRead('eventVenueCity'),
          placeholder: 'e.g. Wyckoff'
        }) +
        renderField({
          label: 'State', field: 'eventVenueState', mono: true,
          value: curValRead('eventVenueState'),
          placeholder: 'NJ'
        }) +
        renderField({
          label: 'ZIP', field: 'eventVenueZip', mono: true,
          value: curValRead('eventVenueZip'),
          placeholder: '07481'
        }) +
      '</div>' +
      renderField({
        label: 'Event link', field: 'eventLink', mono: true,
        value: curValRead('eventLink'),
        placeholder: 'https:// tickets or info page'
      }) +

      '<div class="asf-ev-datetime-grid">' +
        renderField({
          label: 'Start date', field: 'eventStartDate', req: true, type: 'date',
          value: curValRead('eventStartDate')
        }) +
        renderField({
          label: 'Start time', field: 'eventStartTime', type: 'time',
          value: curValRead('eventStartTime')
        }) +
        renderField({
          label: 'End date', field: 'eventEndDate', type: 'date',
          value: curValRead('eventEndDate')
        }) +
        renderField({
          label: 'End time', field: 'eventEndTime', type: 'time',
          value: curValRead('eventEndTime')
        }) +
      '</div>' +

      renderEventFoundImage() +
      renderEVImageZones();
  }

  // EV sidebar — sponsor (optional) ref, scheduling, availability,
  // identifiers, status line.
  // v1.11.10 (ruled 11 Oct) — the Customer picker, Availability and the
  // empty Scheduling section are gone: 104 never saved them. An event's
  // sponsor is the event owner's, kept as plain text.
  function renderEVSide() {
    var sponsorInner = renderField({
      label: 'Sponsor credit', field: 'eventSponsorCredit',
      value: curValRead('eventSponsorCredit'),
      placeholder: 'e.g. Presented by the Wyckoff Rotary'
    });
    return '' +
      renderSideSection('references',  'Sponsor',      sponsorInner) +
      renderSideSection('identifiers', 'Identifiers',  renderSideS6Identifiers()) +
      renderEVStatusLine();
  }

  function renderEVStatusLine() {
    var a = S.article || {};
    return '' +
      '<div class="asf-statusline">' +
        '<span class="asf-statusline-dot"></span>' +
        '<span class="asf-statusline-text">Event · ' +
          esc(a.status || 'Draft') + '</span>' +
      '</div>';
  }

  // EV create commit → Scenario 104 (assetType:'event'). Sends the
  // hero via mainImage* and the social/promo image via ogImage*
  // (OG-semantic) — Scenario 104's event route maps both to the
  // EVENTS hero + OG fields.
  function commitCreateEV() {
    if (S.saving) return;

    if (!curVal('eventName') || !String(curVal('eventName')).trim()) {
      toast('Event name is required to create an event', 'error');
      return;
    }
    if (!curVal('eventLocation') || !String(curVal('eventLocation')).trim()) {
      toast('Venue name is required', 'error');
      return;
    }
    if (!curVal('eventStartDate')) {
      toast('Start date is required', 'error');
      return;
    }

    // ── v1.6.6 — UNCONDITIONED-IMAGE SAVE GUARD ──────────────────
    // The payload's eventImageMediaId / eventImageSrc read from
    // S.article.mainImage*, which ONLY conditionEventImage() writes.
    // A candidate that never made it through Scenario B therefore
    // ships as empty string and 104 has nothing to attach — the
    // operator sees a saved event with no hero and no error.
    // This validates STATE rather than interaction, so it survives
    // any future rewrite of the candidate grid.
    var evAF = S.autoFill || {};
    if (evAF.conditioningUrl) {
      toast('The event image is still being conditioned. Wait for it to finish, then save.', 'error');
      return;
    }
    if (evAF.images && evAF.images.length &&
        !(S.article && S.article.mainImageMediaId)) {
      toast('You picked an image but it has not been conditioned yet. ' +
            'Click the thumbnail to set it as the event image, or clear the grid, then save.', 'error');
      return;
    }

    var url = CFG.tenant.makeCreateAssets();
    var a   = S.article || {};

    var payload = {
      action:    'createAsset',
      assetType: 'event',
      titleSlug: CFG.tenant.titleSlug(),
      taItemId:  CFG.tenant.taItemId(),
      source:    'asf-v' + VERSION,
      fields: {
        eventName:          curVal('eventName'),
        eventDescription:   a.eventDescription || '',
        eventLocation:           curVal('eventLocation'),
        eventVenueRoom:          curVal('eventVenueRoom'),
        eventVenueStreetAddress: curVal('eventVenueStreetAddress'),
        eventVenueCity:          curVal('eventVenueCity'),
        eventVenueState:         curVal('eventVenueState'),
        eventVenueZip:           curVal('eventVenueZip'),
        eventStartDate:     curVal('eventStartDate'),
        eventEndDate:       curVal('eventEndDate'),
        eventStartTime:     curVal('eventStartTime'),
        eventEndTime:       curVal('eventEndTime'),
        eventLink:          curVal('eventLink'),             // v1.11.10 (104 v10.2)
        eventSponsorCredit: curVal('eventSponsorCredit'),    // v1.11.10
        datePattern:        evDatePatternId(),               // v1.12.9 (104 v3.10 maps it)
        // Event image (hero) — v1.3.12 semantic keys; read from generic
        // internal state (S.article.mainImage*) where the picker writes.
        eventImageMediaId:  a.mainImageMediaId || '',
        eventImageSrc:      stripUcTransforms(a.mainImageSrc || ''),   // v1.12.13 clean
        eventImageAlt:      curVal('mainImageAlt') || ''
      }
    };
    log('createAsset payload · event', payload);

    if (!url) {
      toast('Create Assets endpoint not configured — add TA_CONFIG.makeCreateAssets', 'error');
      console.log('[ASF v' + VERSION + '] would POST createAsset (EV) →', payload);
      return;
    }

    S.saving = true;
    setSaveButtonState('saving');

    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) {
          console.warn('[ASF v' + VERSION + '] createAsset (EV) unexpected response:', body);
          throw new Error('Scenario 104 did not confirm createAsset — see console. Check the scenario\'s execution history in Make.com.');
        }
        var newId = j.itemId || j.eventItemId || null;
        S.saving = false;
        var _pf = publishFail(j);   // v1.11.12
        toast(_pf ? 'Event created as a draft, but ' + _pf : 'Event created', _pf ? 'error' : 'success');
        if (newId) draftDone('event', newId);   // v1.12.32
        if (newId) {
          S.article.id = newId;
          S.article.status = 'Draft';
          if (_pf) S.mode = 'edit';   // the next Save edits it, never a second create
        }
        S.dirtyFields = {};
        S.dirtySections = {};
        snapshotOriginals();
        render();
        // v1.3.4: close ASF on create-success; error path keeps it open.
        if (_pf) setSaveButtonState('idle'); else closeAfterSuccess();   // v1.11.12
      })
      .catch(function (err) {
        S.saving = false;
        setSaveButtonState('idle');
        warn('createAsset (EV) failed', err);
        toast(err && err.message ? err.message : 'Create failed', 'error');
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.2.3 — AD (ADS) VARIANT
  //  Advertiser's standing creative library — one record, four
  //  optional formats: Banner, Sidebar, The Find (Curated Text Ad),
  //  and Local Business Profile. Create-only (Phase-5 upsert/archive/
  //  status deferred). Reuses the shared shell, sidebar MEDIA picker
  //  ('main' = Banner image, 'og' = Sidebar image), Uploadcare upload,
  //  field primitives, dirty tracking, and commit plumbing. A separate
  //  lightweight Trix (asf-lbp-rich-*) backs LBP Rich Text — mirrors
  //  the EV description editor; never touches the Article body Trix.
  //
  //  The Local Business Profile lives on the CUSTOMER record (tagline,
  //  address, contact, socials, services, logo, status). The ad carries
  //  only the three creative fields (lbp-photo-link / lbp-teaser-text /
  //  lbp-rich-text). Redirect for every section defaults to the
  //  Customer's Business Website; each section link overrides it.
  //  Per-section product derived by section type (HC-AD-1).
  // ═══════════════════════════════════════════════════════════════

  // Ad field bag. Banner image reuses generic main-image keys ('main'
  // picker mode); Sidebar image reuses og-image keys ('og' picker
  // mode) — same two-zone plumbing as EV.
  // ── Customer → Ad form prefill (v1.2.5) ────────────────────────
  // Authoritative key map from the .customers-wrapper dataset bindings
  // (Webflow Designer, confirmed 2026-05). Hyphenated source keys
  // (txa-1..6, address-2) are real dataset keys → bracket access.
  // Targets are display-only fields on S.article — the Local Business
  // Profile lives on the Customer record and is NOT written back by the
  // ad. customerWebsite additionally drives the per-section redirect
  // default.
  var CUSTOMER_PREFILL_MAP = {
    customerWebsite:        'website',
    customerTagline:        'tagline',
    customerLongDesc:       'longDescription',
    customerAddress:        'address',
    customerAddress2:       'address-2',
    customerCityStZip:      'cityStZip',
    customerNeighborhood:   'neighborhood',
    customerPhone:          'phone',
    customerEmail:          'email',
    customerServices:       'services',
    customerLogoInitials:   'logoInitials',
    customerLogoLink:       'logoLink',
    customerShortCode:      'shortCode',
    customerType:           'customerType',
    customerClientStatus:   'clientStatus',
    customerProfileStatus:  'profileStatus',
    customerTxa1:           'txa-1',
    customerTxa2:           'txa-2',
    customerTxa3:           'txa-3',
    customerTxa4:           'txa-4',
    customerTxa5:           'txa-5',
    customerTxa6:           'txa-6',
    customerFacebook:       'facebook',
    customerInstagram:      'instagram',
    customerTiktok:         'tiktok',
    customerYoutube:        'youtube',
    customerXTwitter:       'xTwitter',
    customerPinterest:      'pinterest',
    customerLinkedin:       'linkedin',
    customerHouzz:          'houzz',
    customerDefaultArtAdGet:  'paidAdUrl',
    customerDefaultSponsorAd: 'sponsorshipAd'
  };

  // Copy every mapped Customer field from the picked item's dataset
  // (item.raw, the DOMStringMap) onto S.article for read-only display.
  // Overwrites on re-pick so the form always reflects the current
  // advertiser. Ad name is locked to the customer name.
  // v1.12.2 — "<Customer> · <Set name>" (HC-P-ASF122-1).
  var AD_SET_SEP = ' \u00b7 ';
  function defaultAdSetName() {
    try { return new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }); }
    catch (e) { return ''; }
  }
  function composeAdName(cust, set) {
    cust = String(cust || '').trim(); set = String(set || '').trim();
    return cust ? (set ? cust + AD_SET_SEP + set : cust) : '';
  }
  function adSetNameOf(name, cust) {
    name = String(name || ''); cust = String(cust || '').trim();
    if (cust && name.indexOf(cust + AD_SET_SEP) === 0) return name.slice((cust + AD_SET_SEP).length);
    var i = name.lastIndexOf(AD_SET_SEP);
    return i > 0 && !cust ? name.slice(i + AD_SET_SEP.length) : '';
  }
  // Recompose the name after a Set name edit; marks adName changed or not.
  function syncAdNameFromSet() {
    var a = S.article || {};
    var set = Object.prototype.hasOwnProperty.call(S.dirtyFields || {}, 'adSetName') ? S.dirtyFields.adSetName.to : (a.adSetName || '');
    var name = composeAdName(a.customerName, set);
    var orig = (S.originalValues || {}).adName;
    if (S.mode === 'create') { a.adName = name; }
    else if (fieldsEqual(name, orig)) { if (S.dirtyFields) delete S.dirtyFields.adName; }
    else { if (!S.dirtyFields) S.dirtyFields = {}; S.dirtyFields.adName = { from: orig, to: name }; }
    var head = qs(S.overlay, '.asf-ad-name-head');
    if (head) { head.textContent = name || '\u2014 pick an advertiser below \u2014'; head.classList.toggle('empty', !name); }
  }

  function prefillAdFromCustomer(item) {
    var raw = (item && item.raw) || {};
    for (var target in CUSTOMER_PREFILL_MAP) {
      if (!CUSTOMER_PREFILL_MAP.hasOwnProperty(target)) continue;
      var val = raw[CUSTOMER_PREFILL_MAP[target]];
      S.article[target] = (val == null ? '' : String(val)).trim();
    }
    var cn = (item && item.name) || S.article.customerName || '';
    if (S.mode === 'create' && !S.article.adSetName) S.article.adSetName = defaultAdSetName();   // v1.12.2
    S.article.adName = composeAdName(cn, S.article.adSetName);
  }

  // v1.11.10 — an ad opened for edit shows its advertiser's profile, as a
  // pick does on create. The ad name is the saved one and is left alone.
  function fillAdProfileOnOpen() {
    var id = S.article && S.article.customerId;
    if (!id) return;
    var hit = readCustomers().filter(function (c) { return c.id === id; })[0];
    if (!hit) return;
    var keep = S.article.adName;
    prefillAdFromCustomer(hit);
    if (keep) S.article.adName = keep;
    if (!S.article.customerName) S.article.customerName = hit.name || '';
    // v1.12.2 — the saved name's Set part, as the opening value.
    S.article.adSetName = adSetNameOf(keep, S.article.customerName || hit.name);
    if (S.originalValues) { S.originalValues.adSetName = S.article.adSetName; S.originalValues.adName = keep || ''; }
  }

  // v1.12.24 (A4, F1/F2) — what each Ad Type's picture is called and which key Scenario 104 / G take for it.
  // Matched on the start of the Ad Type's name, as Ad Maker does. HC-P-A4-4.
  var AD_SHAPES = [
    { re: /^banner/i,  key: 'banner',  size: '700 \u00d7 235', aspect: '700 / 235' },
    { re: /^sidebar/i, key: 'sidebar', size: '480 \u00d7 400', aspect: '480 / 400' },
    { re: /^splash/i,  key: 'splash',  size: '700 \u00d7 700', aspect: '1 / 1' },
    { re: /^text/i,    key: '',        size: '',                aspect: '' },          // a text ad has no picture
    { re: /^house/i,   key: 'banner',  size: '700 \u00d7 235', aspect: '700 / 235' }  // HC-P-A4-5
  ];
  function adTypeName(id) {
    var m = S.adOpts && S.adOpts.map && S.adOpts.map['add-type'];
    return (m && id && m[id]) ? String(m[id]) : '';
  }
  function adShape(id) {
    var n = adTypeName(id);
    for (var i = 0; i < AD_SHAPES.length; i++) if (AD_SHAPES[i].re.test(n)) return AD_SHAPES[i];
    return null;
  }
  function loadAdOptions() {
    var cfg = window.TA_CONFIG || {}, base = String(cfg.assetListUrl || '').replace(/\/+$/, ''), ta = cfg.taItemId || '';
    var seq = S.openSeq;
    S.adOpts = { state: 'loading', map: null, err: '' };
    if (!base || !ta) { S.adOpts = { state: 'error', map: null, err: !base ? 'TA_CONFIG.assetListUrl is not set on this page.' : 'TA_CONFIG.taItemId is not set on this page.' }; return; }
    fetch(base + '/list?type=ad&title=' + encodeURIComponent(ta), { method: 'GET' })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} if (!r.ok || !j || j.error) throw new Error((j && j.error) ? j.error : ('The asset list answered HTTP ' + r.status + '.')); return j; }); })
      .then(function (j) {
        if (seq !== S.openSeq) return;
        var map = j.options || {};
        if (!map['add-type']) throw new Error('The asset list returned no Ad Type (add-type) choices.');
        S.adOpts = { state: 'ready', map: map, err: '' };
        render();
      })
      .catch(function (e) { if (seq !== S.openSeq) return; S.adOpts = { state: 'error', map: null, err: (e && e.message) || String(e) }; render(); });
  }
  function setAdType(id) {
    if (!S.article) return;
    var before = adShape(S.article.addType);
    S.article.addType = id;
    var from = S.originalValues && 'addType' in S.originalValues ? S.originalValues.addType : '';
    if (fieldsEqual(from, id)) delete S.dirtyFields.addType; else S.dirtyFields.addType = { from: from, to: id };
    var after = adShape(id);
    // v1.12.27 — while the set name is the automatic one, it follows the kind ("Dec 2026 Banner Ad").
    if (S.mode === 'create') {
      var d0 = defaultAdSetName(), curSet = String(curValRead('adSetName') || '').trim();
      var auto = !curSet || curSet === d0 || curSet === S.adxAutoSet;
      if (auto && d0) {
        var nm = d0 + ' ' + adTypeName(id);
        setFieldValue('adSetName', nm);
        S.adxAutoSet = nm;
        syncAdNameFromSet();
      }
    }
    // A text ad has no picture: switching to Text clears a picture picked in this session.
    if (after && !after.key && isDirtyKey('mainImageSrc')) revertField('mainImageSrc');
    if (before && after && before.key !== after.key && after.key && S.mode === 'edit' && S.article.mainImageSrc && !isDirtyKey('mainImageSrc')) {
      toast('The picture stays the same. Check it is a ' + adTypeName(id) + ' picture.', 'info');
    }
    deriveDirtySections();
    render();
  }
  function pickAdPicture() {
    var sh = adShape(curValRead('addType'));
    if (!sh) { toast('Choose the Ad Type first: it says what the picture is.', 'error'); return; }
    if (!sh.key) { toast('A text ad has no picture.', 'info'); return; }
    if (!(window.IxMediaLibrary && window.IxMediaLibrary.open)) { toast('The photo library (ix-media-library) is not on this page.', 'error'); return; }
    var tn = adTypeName(curValRead('addType'));
    window.IxMediaLibrary.open({
      title: 'Pick the ' + tn + ' picture',
      sub: ((window.TA_CONFIG || {}).titleName || CFG.tenant.titleSlug() || 'This title') + ' \u00b7 ' + sh.size + ' \u00b7 one click picks it',
      multi: false,
      inUse: S.article && S.article.mainImageMediaId ? [S.article.mainImageMediaId] : [],
      onPick: function (items) {
        var it = items && items[0];
        if (!it) return;
        var media = { mediaId: it.id, name: it.name, imageUrl: it.url, originalFilename: it.name };
        registerSessionMedia(media);
        if (setMainImageFromMedia(media)) { render(); toast(tn + ' picture set', 'success'); }
      }
    });
  }

  function blankADS() {
    var cfg = window.TA_CONFIG || {};
    return {
      id:                 null,
      assetType:          'ad',
      // TA / title (auto, from config)
      taItemId:           cfg.taItemId       || '',
      titleAdminName:     cfg.titleAdminName || '',
      titleId:            cfg.titleId        || '',
      titleName:          cfg.titleName      || cfg.titleSlug || '',
      titleSlug:          cfg.titleSlug      || '',
      // Ad name — typed; convention = the customer name (auto-filled on pick)
      adName:             '',
      addType:            '',   // v1.12.24 (F1): the Ad Type (add-type option id); required
      adSetName:          defaultAdSetName(),   // v1.12.2
      // Advertiser (Customer) — required ref
      customerId:         '',
      customerName:       '',
      // Customer-sourced read-only profile (the Local Business Profile).
      // Hydrated on customer pick (v1.2.5) from the .customers-wrapper
      // dataset; display-only — these live on the Customer record and are
      // NOT written back by the ad. customerWebsite also drives the
      // redirect default for every section.
      customerWebsite:        '',
      customerTagline:        '',
      customerLongDesc:       '',
      customerAddress:        '',
      customerAddress2:       '',
      customerCityStZip:      '',
      customerNeighborhood:   '',
      customerPhone:          '',
      customerEmail:          '',
      customerServices:       '',
      customerLogoInitials:   '',
      customerLogoLink:       '',
      customerShortCode:      '',
      customerType:           '',
      customerClientStatus:   '',
      customerProfileStatus:  '',
      customerTxa1:           '',
      customerTxa2:           '',
      customerTxa3:           '',
      customerTxa4:           '',
      customerTxa5:           '',
      customerTxa6:           '',
      customerFacebook:       '',
      customerInstagram:      '',
      customerTiktok:         '',
      customerYoutube:        '',
      customerXTwitter:       '',
      customerPinterest:      '',
      customerLinkedin:       '',
      customerHouzz:          '',
      customerDefaultArtAdGet:  '',
      customerDefaultSponsorAd: '',
      // Banner Ad — generic main-image keys ('main' picker mode)
      mainImageSrc:       '',
      mainImageMediaId:   '',
      mainImageAlt:       '',
      // Sidebar Ad — generic og-image keys ('og' picker mode)
      ogImageSrc:         '',
      ogImageMediaId:     '',
      // Splash Ad — dedicated keys ('splash' picker mode) — v1.3.12
      splashImageSrc:     '',
      splashImageMediaId: '',
      splashImageAlt:     '',
      // The Find — Curated Text Ad
      textAdTitle:        '',     // text-ad-title
      textAdText:         '',     // text-ad-text
      // Local Business Profile — ad-specific creative (profile on Customer)
      lbpPhotoLink:       '',     // lbp-photo-link
      lbpTeaserText:      '',     // lbp-teaser-text
      lbpRichText:        '',     // lbp-rich-text (HTML via lightweight Trix)
      // Single redirect (redirect-link-go) — The Find / LBP click target
      redirectLink:       '',
      // v1.11.10 — PRODUCT LIBRARY (104 also derives MNLS from it)
      productId:          '',
      productName:        '',
      // Lifecycle
      availabilityStatus: 'Available',
      status:             'Draft',
      created:            '',
      updated:            ''
    };
  }

  // Lightweight Trix for LBP Rich Text. Distinct ids/classes from both
  // the Article body editor and the EV description editor so none
  // collide. No image toolbar. Mirrors renderEventDescription.
  function renderLbpRichText() {
    var v        = (S.article && S.article.lbpRichText) || '';
    var rtDirty  = isDirtyKey('lbpRichText');
    var hiddenId = 'asf-lbp-rich-input';

    if (!isTrixAvailable()) {
      ensureTrixLoaded();
      return '' +
        '<div class="asf-field asf-body-field" style="margin-top:8px;">' +
          '<div class="asf-field-label-row">' +
            '<label class="asf-field-label">LBP rich text' +
              (rtDirty ? ' <span class="asf-body-dirty-dot" title="Unsaved changes"></span>' : '') +
            '</label>' +
          '</div>' +
          '<textarea class="asf-textarea' + (rtDirty ? ' dirty' : '') + '"' +
            ' data-asf-field="lbpRichText" rows="4"' +
            ' placeholder="Ad-specific profile copy\u2026">' +
            esc(v) +
          '</textarea>' +
        '</div>';
    }

    var hasBody = !!v.replace(/<[^>]+>/g, '').trim();
    return '' +
      '<div class="asf-field asf-body-field" style="margin-top:8px;">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">LBP rich text' +
            (rtDirty ? ' <span class="asf-body-dirty-dot" title="Unsaved changes"></span>' : '') +
          '</label>' +
        '</div>' +
        '<div class="asf-trix-wrap asf-lbp-rich-wrap' + (rtDirty ? ' dirty' : '') + '"' +
             ' data-asf-trix-mount="true">' +
          '<input type="hidden" id="' + hiddenId + '" value="' + esc(v) + '">' +
          '<trix-toolbar id="asf-lbp-rich-toolbar"></trix-toolbar>' +
          '<trix-editor input="' + hiddenId + '"' +
            ' toolbar="asf-lbp-rich-toolbar"' +
            ' class="asf-trix-editor asf-lbp-rich-editor"' +
            ' placeholder="' + (hasBody ? '' : 'Ad-specific profile copy\u2026') + '"></trix-editor>' +
        '</div>' +
      '</div>';
  }

  function initLbpTrix() {
    var ed = qs(S.overlay, 'trix-editor.asf-lbp-rich-editor');
    if (!ed) return;                 // not in AD mode
    if (ed._asfLbpBound) return;     // safety net
    ed._asfLbpBound = true;
    ed.addEventListener('trix-change', onLbpRichChange);
    ed.addEventListener('trix-blur',   onLbpRichChange);
    var stripFileTools = function () {
      var tb = qs(S.overlay, '#asf-lbp-rich-toolbar');
      if (!tb) return;
      var ft = tb.querySelector('.trix-button-group--file-tools');
      if (ft) ft.remove();
    };
    ed.addEventListener('trix-initialize', stripFileTools);
    setTimeout(stripFileTools, 0);
  }

  function onLbpRichChange(e) {
    var el = e && e.target;
    if (!el) return;
    var html = el.innerHTML || '';
    if (!S.article) S.article = {};
    var orig = (S.originalValues && 'lbpRichText' in S.originalValues)
      ? (S.originalValues.lbpRichText || '')
      : '';
    S.article.lbpRichText = html;
    if (html === orig) {
      if (S.dirtyFields) delete S.dirtyFields.lbpRichText;
    } else {
      if (!S.dirtyFields) S.dirtyFields = {};
      S.dirtyFields.lbpRichText = { from: orig, to: html };
    }
    deriveDirtySections();
    refreshFooter();
    refreshDirtyStamp();
  }

  // One ad image zone (Banner 'main' / Sidebar 'og'). Modeled on the
  // EV image zone; takes a pre-rendered link field appended below.
  function renderADSImageZone(opts) {
    var url = opts.url || '';
    // v1.5.13 — per-format box ratio. The preview box now takes the
    // ad's REAL aspect (banner 700/235, sidebar 480/400, splash 1/1)
    // instead of a hardcoded square, and renders 'contain' so the whole
    // creative is visible (cream letterbox if the art is off-ratio)
    // rather than 'cover' cropping it to a center slice. HC-ASF-ADIMG-01.
    var aspect = opts.aspect || '1 / 1';
    var imgStyle =
      'background-image:url(' + esc(mainImageDisplayUrl(url)) + ');' +
      'aspect-ratio:' + aspect + ';' +
      'background-size:contain;background-repeat:no-repeat;';
    var card;
    var zDirty = !!(opts.field && isDirtyKey(opts.field)) ? ' dirty' : '';   // v1.11.10
    if (url) {
      card =
        '<div class="asf-mainog-card has-image' + zDirty + '">' +
          '<div class="asf-mainog-img"' +
               ' style="' + imgStyle + '"' +
               ' data-asf-action="' + esc(opts.previewAction) + '" title="Click to preview full size"></div>' +
          '<div class="asf-mainog-actions">' +
            '<button type="button" class="asf-mainog-act" data-asf-action="' + esc(opts.replaceAction) + '">Replace</button>' +
          '</div>' +
        '</div>';
    } else {
      card =
        '<div class="asf-mainog-card empty' + zDirty + '"' +
             ' data-asf-action="' + esc(opts.attachAction) + '" title="Click to attach from MEDIA library">' +
          '<div class="asf-mainog-empty-icon">\uD83D\uDDBC</div>' +
          '<div class="asf-mainog-empty-prompt">' + esc(opts.prompt) + '</div>' +
          '<div class="asf-mainog-empty-sub">' + esc(opts.sub) + '</div>' +
        '</div>';
    }
    return '' +
      '<div class="asf-mainog-zone">' +
        '<div class="asf-mainog-head">' +
          '<span class="asf-mainog-title">' + esc(opts.title) + '</span>' +
          '<span class="asf-mainog-badge">' + esc(opts.badge) + '</span>' +
          '<span class="asf-ads-prod">' + esc(opts.product) + '</span>' +
          fieldCancelLink(opts.field) +
        '</div>' +
        card +
      '</div>';
  }

  // Redirect-fallback hint appended under a link field.
  function adFallbackHint() {
    return '<div class="asf-fallback-hint">blank \u2192 <b>Customer \u00b7 Business Website</b></div>';
  }

  // AD main column — four optional creative sections + bottom reference.
  // Read-only Local Business Profile block (v1.2.5). Renders the
  // customer-sourced fields hydrated by prefillAdFromCustomer; shows
  // only rows that have a value. Empty before an advertiser is picked.
  function renderAdCustomerProfile() {
    var a = S.article || {};
    if (!a.customerId) {
      return '<div class="asf-ads-note">Pick an advertiser to load its Local Business Profile (read-only \u2014 lives on the Customer record).</div>';
    }
    var rows = [];
    function row(label, val, isUrl) {
      if (!val) return;
      rows.push(
        '<div class="asf-cust-prof-row">' +
          '<span class="asf-cust-prof-k">' + label + '</span>' +
          '<span class="asf-cust-prof-v' + (isUrl ? ' url' : '') + '">' + esc(val) + '</span>' +
        '</div>'
      );
    }
    if (a.customerLogoInitials) {
      rows.push('<div class="asf-cust-prof-logo">' + esc(a.customerLogoInitials) + '</div>');
    }
    row('Tagline', a.customerTagline);
    row('Description', a.customerLongDesc);
    var addr = [a.customerAddress, a.customerAddress2, a.customerCityStZip].filter(Boolean).join(', ');
    row('Address', addr);
    row('Neighborhood', a.customerNeighborhood);
    row('Phone', a.customerPhone);
    row('Email', a.customerEmail);
    row('Website', a.customerWebsite, true);
    row('Services', a.customerServices);
    var txa = [a.customerTxa1, a.customerTxa2, a.customerTxa3, a.customerTxa4, a.customerTxa5, a.customerTxa6]
      .filter(Boolean).join(' \u00b7 ');
    row('TXA services', txa);
    var soc = [];
    [['FB', a.customerFacebook], ['IG', a.customerInstagram], ['TikTok', a.customerTiktok],
     ['YouTube', a.customerYoutube], ['X', a.customerXTwitter], ['Pinterest', a.customerPinterest],
     ['LinkedIn', a.customerLinkedin], ['Houzz', a.customerHouzz]
    ].forEach(function (s) { if (s[1]) soc.push(s[0]); });
    row('Socials', soc.join(' \u00b7 '));
    row('Default Sponsorship Ad', a.customerDefaultSponsorAd, true);
    var meta = [];
    if (a.customerType)          meta.push(a.customerType);
    if (a.customerClientStatus)  meta.push(a.customerClientStatus);
    if (a.customerProfileStatus) meta.push(a.customerProfileStatus);
    row('Status', meta.join(' \u00b7 '));
    if (!rows.length) {
      return '<div class="asf-ads-note">Advertiser selected, but its profile fields are empty on the Customer record.</div>';
    }
    return '<div class="asf-cust-prof">' + rows.join('') + '</div>';
  }

  function renderADSMain() {
    var a = S.article || {};

    // v1.12.24 (A4, F1) — the Ad Type, then one picture. The Ad Type says what the picture is.
    var typeId = curValRead('addType') || '', sh = adShape(typeId), tn = adTypeName(typeId);
    var opts = (S.adOpts && S.adOpts.map && S.adOpts.map['add-type']) || null;
    var typeHTML;
    if (!S.adOpts || S.adOpts.state === 'loading') typeHTML = '<div class="asf-ads-note">Reading the Ad Type choices\u2026</div>';
    else if (S.adOpts.state === 'error') typeHTML = '<div class="asf-ads-note asf-ad-err">The Ad Type choices could not be read: ' + esc(S.adOpts.err) + '</div>';
    else typeHTML = '<div class="asf-adtype-row" role="group" aria-label="Ad Type">' + Object.keys(opts).map(function (id) {
        var on = id === typeId;
        return '<button type="button" class="asf-adtype' + (on ? ' is-on' : '') + (on && isDirtyKey('addType') ? ' dirty' : '') + '" data-asf-action="ad-type" data-asf-v="' + esc(id) + '" aria-pressed="' + on + '">' + esc(opts[id]) + '</button>';
      }).join('') + '</div>';
    var typeBlock =
      '<div class="asf-ads-section asf-adtype-sec">' +
        '<div class="asf-ads-section-head">' +
          '<span class="asf-mainog-title">Ad Type</span>' +
          (typeId ? '' : '<span class="asf-adtype-req">required</span>') +
          '<span class="asf-ads-prod">says what the picture is and where it is shown</span>' +
          fieldCancelLink('addType') +
        '</div>' + typeHTML +
      '</div>';
    var picture;
    if (!sh) {
      picture = '<div class="asf-ads-section"><div class="asf-ads-note">Choose the Ad Type to add its picture.</div></div>';
    } else if (!sh.key) {
      picture = '<div class="asf-ads-section"><div class="asf-ads-note">A text ad has no picture. Write it in The Find below.</div></div>';
    } else {
      picture = renderADSImageZone({
        title: tn + ' picture', badge: sh.size, product: 'saved to img-main',
        aspect: sh.aspect,
        url: curValRead('mainImageSrc'),
        prompt: 'Click to pick the ' + tn + ' picture', sub: 'from every picture of this title',
        field: 'mainImageSrc',
        attachAction: 'ad-pick', replaceAction: 'ad-pick', previewAction: 'ad-pick'
      });
    }
    var banner = typeBlock + picture, sidebar = '', splash = '';

    // 4 · The Find — Curated Text Ad
    var theFind =
      '<div class="asf-ads-section">' +
        '<div class="asf-ads-section-head">' +
          '<span class="asf-mainog-title">The Find \u2014 Curated Text Ad</span>' +
          '<span class="asf-mainog-badge">TXA</span>' +
          '<span class="asf-ads-prod">product: The Find</span>' +
        '</div>' +
        renderField({
          label: 'Text Ad Title', field: 'textAdTitle',
          value: curValRead('textAdTitle'), placeholder: 'Headline for the text ad'
        }) +
        renderTextarea({
          label: 'Text Ad Text', field: 'textAdText',
          value: curValRead('textAdText'),
          placeholder: 'Body copy\u2026'
        }) +
        '<div class="asf-ads-note">Built from the Customer\u2019s TXA Services 1\u20136 (authored on the Customer record). The Find category is set at placement, not here.</div>' +
      '</div>';

    // 4 · Local Business Profile
    var custName = a.customerName || '';
    var lbp =
      '<div class="asf-ads-section">' +
        '<div class="asf-ads-section-head">' +
          '<span class="asf-mainog-title">Local Business Profile</span>' +
          '<span class="asf-mainog-badge">LBP</span>' +
          '<span class="asf-ads-prod">product: The Find | Local Business Profile</span>' +
        '</div>' +
        '<div class="asf-cust-profile-ref">' +
          '<div class="asf-cust-profile-ref-head">' +
            '<span class="asf-cust-profile-ref-name">' +
              (custName ? esc(custName) : 'No advertiser selected') +
            '</span>' +
            '<button type="button" class="asf-edit-cust" disabled title="Coming in a future session">' +
              'Edit Customer <span class="soon">soon</span>' +
            '</button>' +
          '</div>' +
          renderAdCustomerProfile() +
        '</div>' +
        renderField({
          label: 'LBP Photo Link', field: 'lbpPhotoLink', mono: true,
          value: curValRead('lbpPhotoLink'), placeholder: 'https:// photo URL'
        }) +
        renderField({
          label: 'LBP Teaser Text', field: 'lbpTeaserText',
          value: curValRead('lbpTeaserText'), placeholder: 'Short teaser line'
        }) +
        renderLbpRichText() +
      '</div>';

    // Bottom reference — Customer Default ART AD (GET = populates the
    // asset; may be outdated). Image preview needs Customer hydration
    // (future); shown as a labeled reference for now.
    var dfltArt = a.customerDefaultArtAdGet || '';
    var defaultArtAd =
      '<div class="asf-ads-refblock">' +
        '<div class="asf-ads-refblock-head">' +
          '<span>Default Art Ad \u2014 reference</span>' +
          '<span class="asf-ads-refblock-stale">may be outdated</span>' +
        '</div>' +
        '<div class="asf-readonly-line' + (dfltArt ? ' url' : ' empty') + '">' +
          (dfltArt ? esc(dfltArt) : 'from Customer record \u00b7 Default ART AD \u2013 GET') +
        '</div>' +
        '<div class="asf-ads-note">Customer \u00b7 <code>Default ART AD \u2013 GET</code> (ULC link) \u2014 the advertiser\u2019s standing default creative, used if no other ad exists. Read-only.</div>' +
      '</div>';

    var adNameVal = curValRead('adName');
    return '' +
      '<div class="asf-ad-name-head' + (adNameVal ? '' : ' empty') + '" title="Customer \u00b7 Set name">' +
        (adNameVal ? esc(adNameVal) : '\u2014 pick an advertiser below \u2014') +
      '</div>' +
      '<div style="max-width:420px;margin:-2px 0 4px;">' +   /* v1.12.2 */
        renderField({ label: 'Set name', field: 'adSetName', value: curValRead('adSetName'), placeholder: 'e.g. Nov 2026 or Fall Wellness' }) +
      '</div>' +
      '<div class="asf-fallback-hint" style="margin:0 0 12px;">The ad is named \u201cCustomer \u00b7 Set name\u201d. The customer part comes from the advertiser you pick.</div>' +
      '<div class="asf-ads-intro">Choose the Ad Type, then its picture (a text ad has none). ' +   /* v1.12.24 */
        'Redirect destination defaults to the Customer\u2019s Business Website unless a section link overrides it.</div>' +
      banner + sidebar + splash + theFind + lbp + defaultArtAd;
  }

  // AD sidebar — Advertiser (required Customer ref) + Default Redirect
  // URL (from Customer record) with the single redirect override +
  // status line. v1.11.10: Product Library picker added (Jeff, 11 Oct).
  function renderADSSide() {
    var a = S.article || {};

    var advInner =
      renderUnlockedRef('Customer (advertiser)', a.customerName, 'customer') +
      renderUnlockedRef('Product Library', a.productName, 'product') +     // v1.11.10
      '<button type="button" class="asf-edit-cust asf-edit-cust-block" disabled title="Coming in a future session">' +
        'Edit Customer record <span class="soon">soon</span>' +
      '</button>';

    var website = a.customerWebsite || '';
    var redirectInner =
      '<div class="asf-field">' +
        '<label class="asf-field-label">Default Redirect URL</label>' +
        '<div class="asf-readonly-line' + (website ? '' : ' empty') + '">' +
          (website ? esc(website) : 'from Customer record \u00b7 Business Website') +
        '</div>' +
        '<div class="asf-fallback-hint">from Customer record \u2014 the fallback for every section.</div>' +
      '</div>' +
      renderField({
        label: 'Redirect Link \u2013 GO', field: 'redirectLink', mono: true,
        value: curValRead('redirectLink'),
        placeholder: 'leave blank to use the default'
      });

    return '' +
      renderSideSection('references', 'Advertiser', advInner) +
      renderSideSection('redirect',   'Redirect',   redirectInner) +
      renderADSStatusLine();
  }

  function renderADSStatusLine() {
    var a = S.article || {};
    return '' +
      '<div class="asf-statusline">' +
        '<span class="asf-statusline-dot"></span>' +
        '<span class="asf-statusline-text">Ad \u00b7 ' + esc(a.status || 'Draft') + '</span>' +
      '</div>';
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.12.27 (1 Dec 2026, ASF Rethink A4 · board 7, Jeff "build") — THE AD FORM, ONE COLUMN.
  //  Jeff on the old form: "too light ... too hard to find fields ... needs most important stuff first ... not a
  //  scavenger hunt." One column, numbered sections with the Article form's status pill, darker labels and borders:
  //    head  the customer (change · Open customer record ↗, a new window on the Clients tab, #client=<id>) and website
  //    1     What kind of ad? (the Ad Type; required)
  //    2     The picture (picture types) or The words (Text Ad: The Find title and text; only for a Text Ad, Jeff 1 Dec)
  //    3     Where a click goes (Redirect Link – GO; empty = the customer's website)
  //    4     Name ("Customer · Set name"; the set name follows the kind while it is the automatic one)
  //    More  closed: Product Library, Local Business Profile (Edit on the customer record ↗), Default Art Ad, status
  //  The side panel is gone. The bottom bar is gold, says how many requirements are missing, and in edit mode has
  //  "Cancel changes" (every field back to its saved value). The pills are a guide: Create still stops only on the
  //  customer and the Ad Type, as before. Saving, picking and the payload are unchanged.
  // ═══════════════════════════════════════════════════════════════
  function adxMissing() {
    var a = S.article || {};
    var typeId = curValRead('addType') || '', sh = adShape(typeId);
    var m = { cust: (a.customerId || a.customerName) ? 0 : 1, type: typeId ? 0 : 1, ad: 0, name: 0 };
    if (!sh) m.ad = 1;
    else if (sh.key) m.ad = curValRead('mainImageSrc') ? 0 : 1;
    else m.ad = (String(curValRead('textAdTitle') || '').trim() ? 0 : 1) + (String(curValRead('textAdText') || '').trim() ? 0 : 1);
    m.name = String(curValRead('adSetName') || '').trim() ? 0 : 1;
    m.link = (!String(a.customerWebsite || '').trim() && !String(curValRead('redirectLink') || '').trim()) ? 1 : 0;   // v1.12.28
    if (!m.link && urlProblem(normalizeUrl(String(curValRead('redirectLink') || '')))) m.link = 1;                    // v1.12.30
    m.total = m.cust + m.type + m.ad + m.name + m.link;
    return m;
  }
  function adxPill(n, key) {
    return '<span class="adx-st ' + (n ? 'is-todo' : 'is-ok') + '" data-adx-st="' + key + '">' +
      (n ? n + ' requirement' + (n > 1 ? 's' : '') + ' missing' : 'All requirements met') + '</span>';
  }
  function adxHead(num, title, n, key) {
    return '<div class="adx-sh"><span class="adx-num">' + num + '</span><h2 class="adx-stt">' + esc(title) + '</h2>' +
      (key ? adxPill(n, key) : '') + '</div>';
  }
  function custRecordHref(id) {
    return location.pathname + location.search + '#client=' + encodeURIComponent(id);
  }
  function refreshAdxStatus() {
    if (S.assetType !== 'ad' || !S.overlay) return;
    var m = adxMissing();
    [['type', m.type], ['ad', m.ad], ['link', m.link], ['name', m.name]].forEach(function (p) {
      var el = qs(S.overlay, '[data-adx-st="' + p[0] + '"]');
      if (el) el.outerHTML = adxPill(p[1], p[0]);
    });
  }
  function renderAdx() {
    var a = S.article || {};
    var m = adxMissing();
    var typeId = curValRead('addType') || '', sh = adShape(typeId), tn = adTypeName(typeId);

    var website = a.customerWebsite || '';
    var head =
      '<div class="adx-head">' +
        '<div class="adx-cust">' +
          (a.customerName ? '<b>' + esc(a.customerName) + '</b>' : '<b class="adx-none">No advertiser</b>') +
          '<button type="button" class="adx-lk" data-asf-action="open-ref-picker" data-asf-ref-type="customer">change</button>' +
          (a.customerId ? '<a class="adx-lk" href="' + esc(custRecordHref(a.customerId)) + '" target="_blank" rel="noopener">Open customer record ↗</a>' : '') +
          fieldCancelLink('customerId') +
        '</div>' +
        (website ? '<div class="adx-web">Website <b>' + esc(website) + '</b></div>' : '') +
      '</div>';

    // 1 · the kind
    var opts = (S.adOpts && S.adOpts.map && S.adOpts.map['add-type']) || null, typeHTML;
    if (!S.adOpts || S.adOpts.state === 'loading') typeHTML = '<div class="adx-hint">Reading the kinds of ad…</div>';
    else if (S.adOpts.state === 'error') typeHTML = '<div class="adx-err">The kinds of ad could not be read: ' + esc(S.adOpts.err) + '</div>';
    else typeHTML = '<div class="adx-types" role="group" aria-label="What kind of ad">' + Object.keys(opts).map(function (id) {
        var on = id === typeId;
        return '<button type="button" class="adx-type' + (on ? ' is-on' : '') + (on && isDirtyKey('addType') ? ' dirty' : '') + '" data-asf-action="ad-type" data-asf-v="' + esc(id) + '" aria-pressed="' + on + '">' + esc(opts[id]) + '</button>';
      }).join('') + '</div>';
    var typeNote = !sh ? 'Required. It decides what the next section asks for.'
      : (!sh.key ? 'A text ad has no picture. It runs in The Find.' : tn + ' · ' + sh.size + '.');
    var s1 = '<section class="adx-sec">' + adxHead(1, 'What kind of ad?', m.type, 'type') + typeHTML +
      '<div class="adx-hint">' + esc(typeNote) + fieldCancelLink('addType') + '</div></section>';

    // 2 · the picture, or the words
    var s2;
    if (!sh) {
      s2 = '<section class="adx-sec">' + adxHead(2, 'The ad', m.ad, 'ad') + '<div class="adx-hint adx-big">Choose the kind of ad above first.</div></section>';
    } else if (!sh.key) {
      s2 = '<section class="adx-sec">' + adxHead(2, 'The words', m.ad, 'ad') +
        renderField({ label: 'Headline', field: 'textAdTitle', value: curValRead('textAdTitle'), placeholder: 'Headline for the text ad' }) +
        renderTextarea({ label: 'Text', field: 'textAdText', value: curValRead('textAdText'), placeholder: 'What the reader sees under the headline in The Find.' }) +
        '<div class="adx-hint">Runs in The Find. The category is set when it is placed in an issue. The customer’s TXA services are on the customer record.</div>' +
      '</section>';
    } else {
      s2 = '<section class="adx-sec">' + adxHead(2, 'The picture', m.ad, 'ad') +
        '<div class="adx-pic adx-pic--' + esc(sh.key || 'x') + '">' +
          renderADSImageZone({
            title: tn + ' picture', badge: sh.size, product: 'shown at this size in the email and on the site',
            aspect: sh.aspect, url: curValRead('mainImageSrc'),
            prompt: 'Click to pick the ' + tn + ' picture', sub: 'from every picture of this title',
            field: 'mainImageSrc', attachAction: 'ad-pick', replaceAction: 'ad-pick', previewAction: 'ad-pick'
          }) +
        '</div>' +
      '</section>';
    }

    // 3 · where a click goes
    var s3 = '<section class="adx-sec">' + adxHead(3, 'Where a click goes', m.link, 'link') +   // v1.12.28: a pill
      renderField({ label: 'Link', field: 'redirectLink', mono: true, value: curValRead('redirectLink'),
        placeholder: website ? website + '  (the customer’s website, used when this is empty)' : 'https://' }) +
      '<div class="adx-hint">' + (website ? 'Leave it empty to send readers to the customer’s website.' : 'The customer record has no website, so set a link here.') + '</div>' +
    '</section>';

    // 4 · the name
    var s4 = '<section class="adx-sec">' + adxHead(4, 'Name', m.name, 'name') +
      '<div class="adx-namerow"><span class="adx-namecust">' + esc(a.customerName || '—') + ' ·</span>' +
        '<div class="adx-namefield">' + renderField({ label: 'Set name', field: 'adSetName', value: curValRead('adSetName'), placeholder: 'e.g. Dec 2026 Banner' }) + '</div></div>' +
      '<div class="adx-hint">Filled in for you. Change it if you like.</div>' +
    '</section>';

    // More · closed by default
    var more = '';
    if (S.adxMore) {
      var dfltArt = a.customerDefaultArtAdGet || '';
      more =
        '<div class="adx-more-body">' +
          renderUnlockedRef('Product Library', a.productName, 'product') +
          '<div class="adx-sub">Local Business Profile' +
            (a.customerId ? ' <a class="adx-lk" href="' + esc(custRecordHref(a.customerId)) + '" target="_blank" rel="noopener">Edit on the customer record ↗</a>' : '') +
          '</div>' +
          renderAdCustomerProfile() +
          renderField({ label: 'LBP Photo Link', field: 'lbpPhotoLink', mono: true, value: curValRead('lbpPhotoLink'), placeholder: 'https:// photo URL' }) +
          renderField({ label: 'LBP Teaser Text', field: 'lbpTeaserText', value: curValRead('lbpTeaserText'), placeholder: 'Short teaser line' }) +
          renderLbpRichText() +
          '<div class="adx-sub">Default Art Ad <span class="adx-hint">from the customer record, read-only, may be outdated</span></div>' +
          '<div class="asf-readonly-line' + (dfltArt ? ' url' : ' empty') + '">' + (dfltArt ? esc(dfltArt) : 'none on the customer record') + '</div>' +
          renderADSStatusLine() +
        '</div>';
    }
    var s5 = '<section class="adx-sec adx-more">' +
      '<button type="button" class="adx-more-btn" data-asf-action="adx-more" aria-expanded="' + (S.adxMore ? 'true' : 'false') + '">' +
        '<span class="adx-num adx-num--o">' + (S.adxMore ? '−' : '+') + '</span><span class="adx-stt">More</span>' +
        '<span class="adx-hint">Product · Local Business Profile · Default Art Ad. Rarely needed.</span></button>' +
      more + '</section>';

    return '<div class="adx">' + head + s1 + s2 + s3 + s4 + s5 + '</div>';
  }
  function ensureAdxStyles() {
    if (document.getElementById('asf-v11226-adx')) return;
    var st = document.createElement('style');
    st.id = 'asf-v11226-adx';
    var P = '.ta-asf .asf-panel--adx ';
    var INK = 'var(--ix-ink,#22252B)', MID = 'var(--ix-text-mid,#3F434A)', LINE = 'var(--ix-border-strong,#A9A08D)';
    st.textContent =
      '.ta-asf .asf-panel.asf-panel--adx{max-width:1100px!important;}' +
      P + '.adx{display:flex;flex-direction:column;gap:16px;padding:24px 40px 110px;background:var(--ix-paper,#F4EFE4);color:' + INK + ';font-family:var(--ix-font-body,Sen,system-ui,sans-serif);}' +
      P + '.adx-head{display:flex;flex-direction:column;gap:6px;}' +
      P + '.adx-cust{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;font-size:17px;}' +
      P + '.adx-cust b{font-weight:700;}' + P + '.adx-none{color:var(--ix-salmon-ink,#A8361F);}' +
      P + '.adx-web{font-size:14px;color:' + MID + ';}' + P + '.adx-web b{color:' + INK + ';}' +
      P + '.adx-lk{font-weight:700;font-size:13px;font-family:inherit;color:' + INK + '!important;text-decoration:underline;background:none!important;border:0;padding:0;cursor:pointer;}' +
      P + '.adx-sec{background:#fff;border:1px solid #CFC6B3;border-radius:8px;padding:20px 24px;display:flex;flex-direction:column;gap:12px;}' +
      P + '.adx-sh{display:flex;align-items:center;gap:12px;}' +
      P + '.adx-num{flex:0 0 28px;height:28px;border-radius:50%;background:' + INK + ';color:#fff;font-weight:700;font-size:13px;font-family:inherit;display:flex;align-items:center;justify-content:center;}' +
      P + '.adx-num--o{background:#fff;color:' + INK + ';border:1.5px solid ' + INK + ';box-sizing:border-box;}' +
      P + '.adx-stt{flex:1;margin:0;font-family:var(--ix-font-display,Newsreader,Georgia,serif);font-size:22px;font-weight:500;color:' + INK + ';}' +
      P + '.adx-st{width:200px;flex:0 0 200px;text-align:center;font-weight:700;font-size:12px;font-family:inherit;padding:6px 0;border-radius:999px;}' +
      P + '.adx-st.is-ok{background:#E3F0E6;color:#1E5E34;}' + P + '.adx-st.is-todo{background:var(--ix-salmon-soft,#FDE3DC);color:var(--ix-salmon-ink,#A8361F);}' +
      P + '.adx-types{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;}' +
      P + '.adx-type{height:52px;border-radius:8px;font-weight:700;font-size:15px;font-family:inherit;border:1.5px solid ' + LINE + ';background:#fff!important;color:' + INK + ';cursor:pointer;}' +
      P + '.adx-type:hover:not(.is-on){border-color:' + INK + ';}' +
      P + '.adx-type.is-on{background:' + INK + '!important;border:2px solid ' + INK + ';color:#fff;}' +
      P + '.adx-type.is-on.dirty{box-shadow:0 0 0 3px var(--ix-gold,#C4A35A);}' +
      P + '.adx-hint{font-size:13px;color:' + MID + ';display:flex;gap:10px;align-items:baseline;}' + P + '.adx-big{font-size:15px;}' +
      P + '.adx-err{font-size:13px;color:var(--ix-salmon-ink,#A8361F);}' +
      P + '.adx-sub{font-weight:700;font-size:14px;font-family:inherit;color:' + INK + ';margin-top:8px;display:flex;gap:12px;align-items:baseline;}' +
      P + '.asf-field-label{font-size:14px!important;font-weight:700!important;color:' + INK + '!important;letter-spacing:0!important;text-transform:none!important;font-family:inherit!important;}' +
      P + '.asf-input,' + P + '.asf-textarea{border:1px solid ' + LINE + '!important;font-size:15px!important;color:' + INK + '!important;}' +
      P + '.asf-input{height:46px!important;}' + P + '.asf-textarea{min-height:110px;}' +
      P + '.asf-input.dirty,' + P + '.asf-textarea.dirty{border:2px solid var(--ix-gold,#C4A35A)!important;}' +
      P + '.adx-pic .asf-mainog-zone{max-width:720px;}' + P + '.adx-pic--sidebar .asf-mainog-zone{max-width:460px;}' + P + '.adx-pic--splash .asf-mainog-zone{max-width:420px;}' +
      P + '.adx-pic .asf-mainog-card.empty{border:2px dashed ' + LINE + '!important;}' +
      P + '.adx-pic .asf-mainog-title,' + P + '.adx-pic .asf-mainog-empty-prompt{color:' + INK + '!important;font-weight:700!important;}' +
      P + '.adx-namerow{display:flex;align-items:flex-end;gap:12px;}' + P + '.adx-namecust{font-weight:700;font-size:15px;font-family:inherit;white-space:nowrap;padding-bottom:14px;}' +
      P + '.adx-namefield{width:380px;}' +
      P + '.adx-more-btn{display:flex;align-items:center;gap:12px;background:none!important;border:0;padding:0;font:inherit;cursor:pointer;text-align:left;color:' + INK + ';}' +
      P + '.adx-more-body{display:flex;flex-direction:column;gap:10px;border-top:1px solid #E6DFD0;padding-top:12px;}' +
      P + '.asf-action-bar{background:var(--ix-gold,#C4A35A)!important;border-top:0!important;display:flex;align-items:center;justify-content:flex-end;gap:18px;}' +
      P + '.adx-rail-note{font-weight:700;font-size:14px;font-family:inherit;color:var(--ix-teal-deep,#16181D);margin-right:auto;}' +
      P + '.asf-action-bar .asf-action-save{background:var(--ix-teal-deep,#16181D)!important;color:#fff!important;border:0!important;border-radius:6px!important;height:46px!important;padding:0 26px!important;font-weight:700!important;font-size:15px!important;}' +
      P + '.asf-action-bar .asf-action-cancel{background:transparent!important;color:var(--ix-teal-deep,#16181D)!important;border:1.5px solid var(--ix-teal-deep,#16181D)!important;}' +
      P + '.adx-pic .asf-mainog-head{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;row-gap:2px;font-family:inherit!important;}' +
      P + '.adx-pic .asf-mainog-title,' + P + '.adx-pic .asf-mainog-badge{white-space:nowrap;}' +
      P + '.adx-pic .asf-ads-prod{flex:0 0 100%;order:9;}' +   /* v1.12.28: under the name and size */
      P + '.adx-pic .asf-mainog-title{font-size:14px!important;letter-spacing:0!important;text-transform:none!important;font-family:inherit!important;}' +
      P + '.adx-pic .asf-mainog-badge{font-size:13px!important;font-weight:700!important;color:' + MID + '!important;background:none!important;font-family:inherit!important;}' +
      P + '.adx-pic .asf-ads-prod{font-size:13px!important;font-style:normal!important;color:' + MID + '!important;font-family:inherit!important;}' +
      P + '.adx-rail-lk{font-weight:700;font-size:13px;font-family:inherit;color:var(--ix-teal-deep,#16181D)!important;text-decoration:underline;background:none!important;border:0;cursor:pointer;}';
    document.head.appendChild(st);
  }

  // AD create commit → Scenario 104 (assetType:'ad'). v1.3.12 — payload
  // now uses semantic keys per slot:
  //   • bannerImage*  → banner-ad-700x200  (Make reads bannerImageSrc)
  //   • sidebarImage* → sidebar-ad-480x400 (Make reads sidebarImageSrc)
  //   • splashImage*  → splash-ad-700x700  (Make reads splashImageSrc)
  // Internal state still uses generic mainImage*/ogImage* for banner +
  // sidebar so the picker + setMainImageFromMedia / setOgImageFromMedia
  // pipeline stays single-path. Splash has its own dedicated state.
  function commitCreateADS() {
    if (S.saving) return;

    if (!curVal('customerId') && !curVal('customerName')) {
      toast('An advertiser (Customer) is required to create an ad', 'error');
      return;
    }
    var adSh = adShape(curVal('addType'));   // v1.12.24 (F1): Ad Type is required
    if (!adSh) { toast('Choose the Ad Type: it is required, and it says what the picture is.', 'error'); return; }

    var url = CFG.tenant.makeCreateAssets();
    var a   = S.article || {};

    var payload = {
      action:    'createAsset',
      assetType: 'ad',
      titleSlug: CFG.tenant.titleSlug(),
      taItemId:  CFG.tenant.taItemId(),
      source:    'asf-v' + VERSION,
      fields: {
        // Ad name (= customer name by convention)
        adName:             composeAdName(a.customerName, curVal('adSetName')),   // v1.12.2
        // Advertiser
        customerId:         a.customerId   || '',
        customerName:       a.customerName || '',
        // Banner (banner-ad-700x200) — semantic keys, sourced from
        // generic internal mainImage* state.
        // v1.11.10 — each picture is the single source for its own field.
        productId:          a.productId   || '',
        productName:        a.productName || '',
        // v1.12.24 (F1/F2): the Ad Type and its one picture, under the key of its shape (added below)
        addType:            curVal('addType') || '',
        // The Find — Curated Text Ad
        textAdTitle:        curVal('textAdTitle'),
        textAdText:         curVal('textAdText'),
        // Local Business Profile — ad creative
        lbpPhotoLink:       curVal('lbpPhotoLink'),
        lbpTeaserText:      curVal('lbpTeaserText'),
        lbpRichText:        a.lbpRichText || '',
        // Single redirect (The Find / LBP)
        redirectLink:       curVal('redirectLink')
      }
    };
    if (adSh.key && a.mainImageSrc) {   // v1.12.24 (F2): the picture rides under its shape's key
      payload.fields[adSh.key + 'ImageMediaId'] = a.mainImageMediaId || '';
      payload.fields[adSh.key + 'ImageSrc'] = stripUcTransforms(a.mainImageSrc || '');
      payload.fields[adSh.key + 'ImageAlt'] = curVal('mainImageAlt') || '';
    }
    log('createAsset payload · ad', payload);

    if (!url) {
      toast('Create Assets endpoint not configured — add TA_CONFIG.makeCreateAssets', 'error');
      console.log('[ASF v' + VERSION + '] would POST createAsset (AD) →', payload);
      return;
    }

    S.saving = true;
    setSaveButtonState('saving');

    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) {
          console.warn('[ASF v' + VERSION + '] createAsset (AD) unexpected response:', body);
          throw new Error('Scenario 104 did not confirm createAsset — see console. Check the scenario\'s execution history in Make.com.');
        }
        var newId = j.itemId || j.adItemId || null;
        S.saving = false;
        var _pf = publishFail(j);   // v1.11.12
        toast(_pf ? 'Ad created as a draft, but ' + _pf : 'Ad created', _pf ? 'error' : 'success');
        if (newId) {
          S.article.id = newId;
          S.article.status = 'Draft';
          if (_pf) S.mode = 'edit';   // the next Save edits it, never a second create
        }
        S.dirtyFields = {};
        S.dirtySections = {};
        snapshotOriginals();
        render();
        // v1.3.4: close ASF on create-success; error path keeps it open.
        if (_pf) setSaveButtonState('idle'); else closeAfterSuccess();   // v1.11.12
      })
      .catch(function (err) {
        S.saving = false;
        setSaveButtonState('idle');
        warn('createAsset (AD) failed', err);
        toast(err && err.message ? err.message : 'Create failed', 'error');
      });
  }

  // ─── v1.2.3 — prefilledMediaIds resolver (TD-196 / WLN-113) ──────
  // The Bundles cascade opens ASF with
  //   window.InbxASF.open({ mode:'create', assetType, prefilledMediaIds })
  // ta-asf <=1.2.2 ignored prefilledMediaIds, so a bundle's body never
  // populated. Resolves each id by MEDIA-TYPE (not component-role,
  // which is always empty from the conditioning pipeline — TD-195):
  //   Text  → bodyHtml  (→ post-body + post-body-html via the create payload)
  //   Image → main image (first), OG/secondary image (second)
  //
  // v1.5.18 (WLN-114): SOURCE of the per-id MEDIA data is now pluggable.
  //   • If the caller passes `resolved` (the prefilledMedia array from
  //     ta-intake-manager v3.0.1: { id, mediaType, imageUrl, htmlContent }),
  //     we build `map` from THAT. This is required for the fresh Bundles
  //     cascade, where the .media-wrapper DOM ASF used to scrape ISN'T on
  //     the page (→ "MEDIA not on page" → blank form).
  //   • Otherwise we fall back to the legacy page-DOM scrape (article EDIT
  //     page, where hydrateMedia has already painted .media-wrapper nodes).
  // Routes through applyPrefill so values are set AND marked dirty (save).
  // v1.5.28 — Look up a MEDIA row's source-metadata sidecar straight
  // from the page DOM by id. Used as a fallback on the resolved-array
  // (Bundles cascade) path, whose assembler does not yet carry the
  // field. The rows are already rendered on the T-A page with the
  // data-source-metadata binding, so this needs no network call.
  function domSourceMetadata(mediaId) {
    if (!mediaId) return '';
    try {
      var el = document.querySelector('.media-wrapper[data-item][data-media-id="' + mediaId + '"]');
      if (el && el.dataset && el.dataset.sourceMetadata) {
        return String(el.dataset.sourceMetadata).trim();
      }
      // Some renders put the id on a child/parent rather than the
      // wrapper itself — scan as a last resort before giving up.
      var all = document.querySelectorAll('.media-wrapper[data-item]');
      for (var i = 0; i < all.length; i++) {
        var d = all[i].dataset || {};
        if ((d.mediaId || '').trim() === mediaId && d.sourceMetadata) {
          return String(d.sourceMetadata).trim();
        }
      }
    } catch (e) {
      warn('domSourceMetadata lookup failed for ' + mediaId + ' — ' + e.message);
    }
    return '';
  }

  function resolvePrefilledMediaIds(ids, resolved) {
    if (!Array.isArray(ids) || !ids.length) return;
    // v1.2.9 — fresh body prefill = new AI-assist session (re-arm auto-run).
    S.aiAssist = { ran:false, busy:false, done:false, error:'', bodyUndo:null };

    var map = {};

    // v1.5.18 — preferred path: build the lookup from the MEDIA the caller
    // resolved (Bundles cascade). Normalize to the same shape the DOM-scrape
    // branch produced so the downstream match loop is unchanged.
    if (Array.isArray(resolved) && resolved.length) {
      var known = {};   // v1.11.13 — images the page cannot see are registered
      hydrateAllMedia().forEach(function (x) { if (x.mediaId) known[x.mediaId] = true; });
      for (var r = 0; r < resolved.length; r++) {
        var rm = resolved[r] || {};
        var rid = (rm.id || '').trim();
        if (!rid) continue;
        if (!known[rid] && (rm.mediaType || '').toLowerCase().indexOf('image') !== -1 && rm.imageUrl) {
          pageMediaAdd({ mediaId: rid, imageUrl: rm.imageUrl, name: rm.name || '', sourceChannel: 'prefilled' });
        }
        map[rid] = {
          mediaType:   (rm.mediaType   || '').trim(),
          status:      (rm.status      || '').trim(),
          imageUrl:    (rm.imageUrl    || '').trim(),
          htmlContent: fixMojibake(rm.htmlContent  || ''),   // v1.11.14
          // v1.5.27 — JSON sidecar written by Scenario B from the
          // html-clean Worker's X-Inbxify-Metadata response header.
          // v1.5.28 — the Bundles cascade builds this array WITHOUT the
          // sidecar (its assembler predates the field), so fall back to
          // the MEDIA row already rendered on the page. Self-healing: if
          // the array later starts carrying sourceMetadata, the lookup
          // never fires.
          sourceMetadata: fixMojibake(rm.sourceMetadata || domSourceMetadata(rid))
        };
      }
    } else {
      // Legacy fallback: scrape the page DOM (article edit page).
      var wraps = document.querySelectorAll('.media-wrapper[data-item]');
      Array.prototype.forEach.call(wraps, function (el) {
        var d  = el.dataset || {};
        var id = (d.mediaId || '').trim();
        if (!id) return;
        var htmlEl = el.querySelector('.cm-media-html');
        map[id] = {
          mediaType:   (d.mediaType || '').trim(),
          status:      (d.status || '').trim(),
          imageUrl:    (d.imageUrl || '').trim(),
          htmlContent: htmlEl ? fixMojibake(htmlEl.innerHTML) : '',   // v1.11.14
          // v1.5.27 — DOM path: MEDIA rows expose the sidecar as
          // data-source-metadata (dataset key sourceMetadata).
          sourceMetadata: fixMojibake((d.sourceMetadata || '').trim())
        };
      });
    }

    var resolvedFields = {};
    var imgSlot  = 0;          // v1.9.2: candidate counter only — assigns nothing
    var matched  = 0;
    var bundleImageIds = [];   // v1.5.14: ordered image ids for the sidebar rail
    for (var i = 0; i < ids.length; i++) {
      var m = map[ids[i]];
      if (!m) { warn('resolvePrefilledMediaIds: MEDIA not on page for id ' + ids[i]); continue; }
      var mt = (m.mediaType || '').toLowerCase();
      if (mt.indexOf('text') !== -1) {
        // v1.5.16: capture the text MEDIA's id (not just its HTML) so the
        // create payload can send bodyMediaId → Scenario 104's new text route
        // flips it to In Use, stamps component-role articleBodyHtml, and
        // links it to the article. Previously only htmlContent was taken and
        // the text MEDIA was left orphaned (Available, no article ref).
        if (m.htmlContent) {
          resolvedFields.bodyHtml = m.htmlContent;
          matched++;
          // v1.5.25 — "See raw text": keep an untouched copy of the text
          // MEDIA's HTML exactly as uploaded, BEFORE any Trix normalize or
          // AI header-injection touches bodyHtml. Set once per open; nothing
          // overwrites it after (reset in publicClose). Drives the raw-source
          // right-panel swap + its "See raw text →" link visibility.
          S.sourceBodyOriginal = m.htmlContent;
        }
        // v1.5.27 — Source metadata: parse the JSON sidecar Scenario B
        // wrote from the Worker's X-Inbxify-Metadata header, stash the
        // pairs for the glance panel, and direct-fill the unambiguous
        // fields. Runs once per open, same lifecycle as sourceBodyOriginal
        // (reset in publicClose). Never throws on bad JSON.
        if (m.sourceMetadata) {
          S.sourceMetadata = parseSourceMetadata(m.sourceMetadata);
          applySourceMetadata(S.sourceMetadata, resolvedFields);
        }
        // v1.5.35 — read the document TEXT for title / writer /
        // co-writer / photographer. Runs AFTER the sidecar so the
        // publisher's own metadata table always wins, and before
        // AI-assist, which only fills what is still empty. Rewrites
        // resolvedFields.bodyHtml when promoted blocks are stripped.
        if (resolvedFields.bodyHtml) {
          resolvedFields.bodyHtml =
            applyTextIdentity(resolvedFields.bodyHtml, resolvedFields);
          // v1.5.54 — promote the author's bold-paragraph headers to real
          // <h2> BEFORE the body reaches Trix or AI-assist. Runs on the
          // working copy only; S.sourceBodyOriginal stays pristine, which
          // is what the author-header check reads.
          var pro = promoteBoldHeaders(resolvedFields.bodyHtml);
          if (pro.promoted) {
            resolvedFields.bodyHtml = pro.html;
            log('promoted ' + pro.promoted + ' bold paragraph(s) to <h2> \u2014 ' +
                'the author\u2019s own section headers');
          }
        }
        S.bodyMediaId = ids[i];
      } else if (mt.indexOf('image') !== -1) {
        if (m.imageUrl) {
          // v1.9.2 — EVERY image becomes a candidate and NOTHING becomes
          // Main. The old `imgSlot === 0` branch assigned the first image
          // in bundle order, which is upload order, which means nothing.
          // The operator picks Main and OG in the rail.
          bundleImageIds.push(ids[i]);
          imgSlot++; matched++;
        }
      }
    }
    // v1.5.14: remember the bundle's image set for the sidebar rail.
    S.bundleImageIds = bundleImageIds;

    if (matched) {
      applyPrefill(resolvedFields);
      log('resolvePrefilledMediaIds — matched ' + matched + ' of ' + ids.length + ' id(s)', Object.keys(resolvedFields));
    } else {
      warn('resolvePrefilledMediaIds — no Text/Image MEDIA resolved from', ids);
    }
  }

  // ─── Main column ───────────────────────────────────────────────
  // ═══════════════════════════════════════════════════════════════
  //  AI ASSIST (v1.2.9) — Generator field-derivation in the ASF
  //  Create-mode Article only. On open with a seeded body it auto-runs
  //  once (fill-only-empty), then the operator can Regenerate (overwrite)
  //  or Undo the body rewrite. Pure consumer of window.InbxGenerate
  //  (ta-generate-v1.0.0.js) — no API key here.
  // ═══════════════════════════════════════════════════════════════
  /* ── v1.5.53 · does the AUTHOR's document carry section headers? ──
     Read from S.sourceBodyOriginal — the untouched upload stashed at
     prefill — and NEVER from S.article.bodyHtml.

     bodyHtml is the wrong string twice over: the AI writes its own
     <h2>s into it on pass one, and Trix rewrites it wholesale the
     moment the operator touches the editor. Testing it made pass two
     conclude the author had sectioned the article when in fact it was
     reading our own output. That is what produced 0 headers on
     Regenerate with nothing logged. */
  /* ── v1.5.54 · bold-paragraph headers ──────────────────────────────
     Authors mark sections by bolding a short line, not by applying a
     heading style. The Kitchen Wise upload is entirely built this way:

       <p class="p1"><strong>Drawer depth</strong></p>

     v1.5.53 counted h2-h6 only, saw zero, and generated a full set of
     AI headers on top of the author's — "Drawer depth" immediately
     followed by "Drawer Depth and Rollout Shelves".

     A block qualifies when ALL of the following hold:
       - it is a p or div
       - every bit of its text sits inside <strong>/<b>
       - the text is short (CFG.pseudoHeaderMaxChars)
       - it is not the first block (that is usually the title)
       - it does not end in sentence punctuation                       */
  function findPseudoHeaders(root) {
    var hits = [], i;
    var blocks;
    try { blocks = root.querySelectorAll('p,div'); } catch (e) { return hits; }
    for (i = 0; i < blocks.length; i++) {
      var el = blocks[i];
      try { if (el.closest && el.closest('table')) continue; } catch (e) {}
      if (el.querySelector('p,div,h1,h2,h3,h4,h5,h6,li')) continue;   // container, not a leaf
      var txt = String(el.textContent || '').replace(/\u00a0/g, ' ').trim();
      if (!txt) continue;
      if (txt.length > ((CFG && CFG.pseudoHeaderMaxChars) || 80)) continue;
      if (/[.!?;:,]$/.test(txt)) continue;
      var bold = el.querySelectorAll('strong,b');
      if (!bold.length) continue;
      var boldTxt = '';
      for (var j = 0; j < bold.length; j++) boldTxt += bold[j].textContent || '';
      boldTxt = String(boldTxt).replace(/\u00a0/g, ' ').trim();
      if (boldTxt !== txt) continue;        // only PART of the line is bold
      if (el === root.children[0]) continue; // first block is the title

      /* ── v1.5.55 · contact-block guards ─────────────────────────────
         Expert-contributor articles close with a bolded sign-off:
           Kitchen Wise | Closet Wise of Bergen County
           551-455-9500
           www.kitchenwise.com/bergen-co
         Every one of those lines is short, fully bold and unpunctuated,
         so v1.5.54 would have promoted all three to <h2> the moment an
         author bolded them. A section header is never a phone number,
         a URL, an email address or a price.                          */
      if (/\b(?:\+?\d[\d\-. ()]{6,}\d)\b/.test(txt))              continue; // phone
      if (/(?:https?:\/\/|www\.)/i.test(txt))                       continue; // url
      if (/\.(?:com|org|net|co|io|gov|edu)\b/i.test(txt))            continue; // bare domain
      if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(txt))                     continue; // email
      if (el.querySelector('a[href]'))                               continue; // linked line
      if (/^[\s\S]{0,12}$/.test(txt) && /^[^a-zA-Z]*$/.test(txt))    continue; // digits/symbols only

      /* A real section header is followed by the section. A sign-off
         line, a pull-quote and a bold closing flourish are not: nothing
         but more bold lines or the end of the document follows them.
         Require at least one ordinary paragraph beneath. */
      if (!hasBodyBelow(el)) continue;

      hits.push(el);
    }
    return hits;
  }

  /* v1.5.55 — is there ordinary (non-bold, non-empty) prose after this
     block, before the next candidate header? Walks forward through
     siblings; a header with nothing but bold lines or whitespace after
     it is a sign-off, not a section. */
  function hasBodyBelow(el) {
    var n = el.nextElementSibling, guard = 0;
    while (n && guard++ < 40) {
      var t = String(n.textContent || '').replace(/\u00a0/g, ' ').trim();
      if (t) {
        var b = n.querySelectorAll ? n.querySelectorAll('strong,b') : [];
        var bt = '';
        for (var i = 0; i < b.length; i++) bt += b[i].textContent || '';
        bt = String(bt).replace(/\u00a0/g, ' ').trim();
        // Fully-bold short line = another candidate; keep looking past it.
        if (!(bt && bt === t)) return true;
      }
      n = n.nextElementSibling;
    }
    return false;
  }

  /* v1.5.54 — turn those bold paragraphs into real <h2>. Standing down
     without this leaves an article with NO headings at all: the web and
     newsletter renders would show bold body text where sections should
     be. Trix has h2 registered as a block type (v1.3.1) so the promotion
     survives the editor round-trip. */
  function promoteBoldHeaders(html) {
    var out = { html: html, promoted: 0 };
    var src = String(html || '');
    if (!src) return out;
    var root = document.createElement('div');
    root.innerHTML = src;
    var hits = findPseudoHeaders(root), i;
    if (!hits.length) return out;
    for (i = 0; i < hits.length; i++) {
      var el = hits[i];
      var h2 = document.createElement('h2');
      h2.textContent = String(el.textContent || '').replace(/\u00a0/g, ' ').trim();
      if (el.parentNode) { el.parentNode.replaceChild(h2, el); out.promoted++; }
    }
    out.html = root.innerHTML;
    return out;
  }

  function sourceHasAuthorHeaders() {
    var src = S.sourceBodyOriginal || '';
    if (!src) return false;
    var d = document.createElement('div');
    d.innerHTML = String(src);
    var hs = d.querySelectorAll('h2,h3,h4,h5,h6'), n = 0, i;
    for (i = 0; i < hs.length; i++) {
      // Headings inside the metadata table are labels, not sections.
      try { if (hs[i].closest && hs[i].closest('table')) continue; } catch (e) {}
      if (!String(hs[i].textContent || '').trim()) continue;
      n++;
    }
    // v1.5.54 — bold-only short paragraphs count as the author's headers.
    var pseudo = findPseudoHeaders(d).length;
    var total  = n + pseudo;
    var min = (CFG && CFG.authorHeaderMin) || 2;
    log('author-header check \u2014 ' + n + ' heading tag(s) + ' + pseudo +
        ' bold-paragraph header(s) = ' + total + ', threshold ' + min +
        ' \u2192 ' + (total >= min ? 'KEEP the author\u2019s' : 'GENERATE ours'));
    return total >= min;
  }

  function aiAssistState() {
    if (!S.aiAssist) S.aiAssist = { ran:false, busy:false, done:false, error:'', bodyUndo:null,
                                    hdrIn:null, hdrCand:null, hdrMissed:[],
                                    hdrTexts:[], hdrAuthor:false };
    return S.aiAssist;
  }
  function aiAssistEligible() {
    // v1.11.0 — the Article form (mockup v0.10) offers AI assist on
    // edit too. The old form stays create-only.
    return (S.mode === 'create' || articleFormActive()) && S.assetType === 'article'
        && !!window.InbxGenerate && typeof window.InbxGenerate.fromBody === 'function';
  }
  function aiIsEmpty(v) { return v == null || String(v).trim() === ''; }
  function aiVerbatimOnly(k) {
    var list = (CFG && CFG.verbatimOnly) || [];
    for (var i = 0; i < list.length; i++) if (list[i] === k) return true;
    return false;
  }
  function aiSetField(k, v) {
    // v1.5.36 — HARD GATE. Everything the engine writes comes through
    // here, so this is the only place the rule has to hold. A refused
    // write is logged loudly and changes nothing: the field keeps
    // whatever the document gave it, including nothing.
    if (aiVerbatimOnly(k)) {
      warn('REFUSED engine write to verbatim-only field "' + k + '" \u2014 ' +
           'this field may only hold text present in the source document. ' +
           'Discarded: ' + JSON.stringify(String(v).slice(0, 120)));
      return;
    }
    S.article[k] = v;
    S.dirtyFields[k] = { from: (k in S.originalValues ? S.originalValues[k] : ''), to: v };
    // v1.5.29 — AI provenance. Every engine-written value passes through
    // here, so this one line is the whole tracking surface. Drives the
    // ix-ai-badge on the field label. NOTE: values direct-filled VERBATIM
    // from the publisher's upload metadata table do NOT go through
    // aiSetField (they're applied in applySourceMetadata), so they
    // correctly stay unbadged — those are the author's own words.
    if (!S.aiFilled) S.aiFilled = {};
    S.aiFilled[k] = true;
  }
  var AI_THINKING_SVG = '<svg class="asf-ai-lottie" viewBox="0 0 50 24" width="46" height="22" aria-hidden="true">' +
    '<path class="asf-ai-spk1" d="M9 4 L10.3 8.7 L15 10 L10.3 11.3 L9 16 L7.7 11.3 L3 10 L7.7 8.7 Z" fill="#C4A35A"/>' +
    '<path class="asf-ai-spk2" d="M16 3 L16.7 5.3 L19 6 L16.7 6.7 L16 9 L15.3 6.7 L13 6 L15.3 5.3 Z" fill="#5B7FFF"/>' +
    '<circle class="asf-ai-dt1" cx="28" cy="12" r="2.3" fill="#C4A35A"/>' +
    '<circle class="asf-ai-dt2" cx="36" cy="12" r="2.3" fill="#5B7FFF"/>' +
    '<circle class="asf-ai-dt3" cx="44" cy="12" r="2.3" fill="#C4A35A"/>' +
  '</svg>';

  function renderAiAssistBar() {
    if (!aiAssistEligible()) return '';
    var a = aiAssistState();
    var bodyLen = stripTags((S.article && S.article.bodyHtml) || '').length;
    var title, sub, actions;
    if (a.busy) {
      title = 'Generating\u2026';
      sub   = 'Title, writers, photographer, teaser, summary &amp; section headers from the body.';
      actions = AI_THINKING_SVG;
    } else if (a.error) {
      title = 'Generation failed';
      sub   = esc(a.error);
      actions = '<button type="button" class="asf-ai-btn asf-ai-btn--gold" data-asf-action="ai-regen">Try again</button>';
    } else if (a.done) {
      title = 'Auto-filled from body';
      // v1.5.52 — say what actually happened. A zero-header run now
      // reads as zero instead of silently claiming the work.
      var hdrTxt;
      if (a.hdrAuthor)        hdrTxt = 'Kept the author\u2019s own section headers.';
      else if (a.hdrIn === 0) hdrTxt = 'No section headers added.';
      else if (a.hdrIn === 1) hdrTxt = 'Added 1 section header.';
      else if (a.hdrIn > 1)   hdrTxt = 'Added ' + a.hdrIn + ' section headers.';
      else                    hdrTxt = 'Section headers checked.';
      sub   = 'Filled empty fields. ' + hdrTxt + ' Existing text untouched.';
      actions =
        (a.bodyUndo != null ? '<button type="button" class="asf-ai-btn asf-ai-btn--ghost" data-asf-action="ai-undo">Undo headers</button>' : '') +
        '<button type="button" class="asf-ai-btn asf-ai-btn--ghost" data-asf-action="ai-regen">\u21bb Regenerate</button>';
    } else {
      title = 'AI assist';
      sub   = bodyLen ? 'Generate teaser, short summary &amp; section headers from the body.'
                      : 'Add a body, then generate teaser, summary &amp; section headers.';
      actions = '<button type="button" class="asf-ai-btn asf-ai-btn--gold" data-asf-action="ai-gen"' +
                (bodyLen ? '' : ' disabled') + '>\u2728 Generate from body</button>';
    }
    return '' +
      '<div class="asf-ai-bar' + (a.busy ? ' busy' : '') + (a.error ? ' err' : '') + '">' +
        '<span class="asf-ai-spark">\u2728</span>' +
        '<div class="asf-ai-txt"><b>' + title + '</b><span class="asf-ai-sub">' + sub + '</span></div>' +
        '<div class="asf-ai-actions">' + actions + '</div>' +
      '</div>';
  }
  function aiGenerate(opts) {
    if (!aiAssistEligible()) return;
    var a = aiAssistState();
    if (a.busy) return;
    var body = (S.article && S.article.bodyHtml) || '';
    if (!stripTags(body)) { toast('Add a body first \u2014 nothing to generate from.', 'error'); return; }
    a.busy = true; a.error = ''; render();
    // v1.5.27 — hand the parsed upload table to the model as authoritative
    // source. Second arg is optional in ta-generate v1.0.7; when the upload
    // carried no table this is null and behaviour is unchanged.
    // v1.5.53 — the header decision is made HERE, deterministically,
    // and handed to the generator. The model is not asked to judge it.
    // hdrTexts carries last pass's headers so Regenerate REPLACES them
    // instead of stacking a second set beside them.
    window.InbxGenerate.fromBody(body, S.sourceMetadata || null, {
      hasAuthorHeaders: S.bodyFromReader ? true : sourceHasAuthorHeaders(),   // v1.12.11: the reader's Headers rule stands
      priorHeaderTexts: (a.hdrTexts || [])
    }).then(function (out) {
      // v1.5.29 — honour the model's "altered" report: any table value it
      // had to shorten gets badged, so an AI edit is never silent.
      if (out && Array.isArray(out.altered)) {
        if (!S.aiFilled) S.aiFilled = {};
        for (var ai = 0; ai < out.altered.length; ai++) {
          var af = String(out.altered[ai] || '').trim();
          // v1.5.36 — title/subtitle can no longer be engine-altered;
          // a badge on them would report an edit that never happened.
          if (af === 'subtitle' || af === 'title') continue;
          if (af) S.aiFilled[af] = true;
        }
      }
      var ow = !!(opts && opts.overwrite);
      // v1.5.22 — extraction fields from ta-generate v1.0.3. Falsy =
      // "not present in the body" (no-invention rule) → never written.
      // Same fill-only-empty semantics as teaser.
      if (out.title && (ow || aiIsEmpty(S.article.name)))                 aiSetField('name', out.title);
      if (out.subtitle && (ow || aiIsEmpty(S.article.subtitle)))          aiSetField('subtitle', out.subtitle);
      if (out.writer && (ow || aiIsEmpty(S.article.writerName)))          aiSetField('writerName', out.writer);
      if (out.writerTitle && (ow || aiIsEmpty(S.article.writerTitle)))    aiSetField('writerTitle', out.writerTitle);
      if (out.cowriter && (ow || aiIsEmpty(S.article.cowriterName)))      aiSetField('cowriterName', out.cowriter);
      if (out.cowriterTitle && (ow || aiIsEmpty(S.article.cowriterTitle))) aiSetField('cowriterTitle', out.cowriterTitle);
      if (out.teaser && (ow || aiIsEmpty(S.article.teaser)))             aiSetField('teaser', out.teaser);
      if (out.shortSummary && (ow || aiIsEmpty(S.article.shortSummary))) aiSetField('shortSummary', out.shortSummary);
      // v1.5.25 — photographer (ta-generate v1.0.5). Verbatim name from
      // photo-credit language, no-invention → falsy = never written.
      // Filling it flips showPhotoCredits ON so the credit actually
      // renders; both dirty-tracked, ride the existing create payload.
      if (out.photographer && (ow || aiIsEmpty(S.article.photographer))) {
        aiSetField('photographer', out.photographer);
        aiSetField('showPhotoCredits', true);
      }
      // v1.5.52 — ta-generate has reported headersInserted /
      // headersMissed since v1.1.0 and the ASF read NEITHER, so the bar
      // claimed "added section headers" whether it added five or none.
      a.hdrIn     = (typeof out.headersInserted  === 'number') ? out.headersInserted  : null;
      a.hdrCand   = (typeof out.headerCandidates === 'number') ? out.headerCandidates : null;
      a.hdrMissed = Array.isArray(out.headersMissed) ? out.headersMissed : [];
      // v1.5.53 — remember what WE inserted so the next pass can remove it.
      a.hdrTexts  = Array.isArray(out.headerTexts) ? out.headerTexts : [];
      a.hdrAuthor = !!out.headersSkipped;
      if (a.hdrIn === 0 && !a.hdrAuthor) {
        warn('AI assist added 0 section headers' +
             (a.hdrCand != null ? ' (' + a.hdrCand + ' candidate blocks)' : '') +
             (a.hdrMissed.length ? ' \u2014 ' + a.hdrMissed.join(' | ')
                                 : ' \u2014 the model returned no header specs'));
      }
      if (out.bodyWithHeaders && out.bodyWithHeaders !== body) {
        a.bodyUndo = body;
        aiSetField('bodyHtml', out.bodyWithHeaders);
      }
      deriveDirtySections();
      a.busy = false; a.done = true; render();
    }).catch(function (err) {
      a.busy = false; a.error = (err && err.message) || 'Generation failed.';
      toast(a.error, 'error'); render();
    });
  }
  // v1.12.23 — section headers alone (the Body's ✦ Add section headers). Nothing but the body changes.
  function aiAddHeaders() {
    if (!aiAssistEligible()) return;
    var a = aiAssistState();
    if (a.hdrBusy) return;
    var body = (S.article && S.article.bodyHtml) || '';
    if (!stripTags(body)) { toast('Write the body first \u2014 the headers are made from it.', 'error'); return; }
    a.hdrBusy = true; a.hdrError = ''; render();
    window.InbxGenerate.fromBody(body, S.sourceMetadata || null, {
      hasAuthorHeaders: S.bodyFromReader ? true : sourceHasAuthorHeaders(),
      priorHeaderTexts: (a.hdrTexts || [])
    }).then(function (out) {
      a.hdrIn     = (typeof out.headersInserted  === 'number') ? out.headersInserted  : null;
      a.hdrCand   = (typeof out.headerCandidates === 'number') ? out.headerCandidates : null;
      a.hdrMissed = Array.isArray(out.headersMissed) ? out.headersMissed : [];
      a.hdrTexts  = Array.isArray(out.headerTexts) ? out.headerTexts : [];
      a.hdrAuthor = !!out.headersSkipped;
      if (out.bodyWithHeaders && out.bodyWithHeaders !== body) {
        a.bodyUndo = body;
        aiSetField('bodyHtml', out.bodyWithHeaders);
      }
      deriveDirtySections();
      a.hdrBusy = false; a.hdrRan = true; render();
    }).catch(function (err) {
      a.hdrBusy = false; a.hdrRan = false; a.hdrError = (err && err.message) || 'the AI did not answer';
      toast('Section headers were not added: ' + a.hdrError, 'error'); render();
    });
  }
  function aiUndoBody() {
    var a = aiAssistState();
    if (a.bodyUndo == null) return;
    aiSetField('bodyHtml', a.bodyUndo);
    a.bodyUndo = null; deriveDirtySections(); render();
  }
  function initAiAssist() {
    if (!aiAssistEligible()) return;
    var a = aiAssistState();
    // v1.3.0 — buttons route through the ASF delegated click router
    // (data-asf-action ai-gen / ai-regen / ai-undo → handleAction).
    // initAiAssist now only arms the auto-run.
    // v1.11.0 — auto-run is create-only; edit waits for the button.
    if (articleFormActive()) return;   // v1.12.23: the Article form writes its teasers itself; headers are a button
    if (S.mode === 'create' && !a.ran && !a.busy && stripTags((S.article && S.article.bodyHtml) || '')) {
      a.ran = true;
      setTimeout(function () { aiGenerate({ overwrite:false }); }, 0);
    }
  }

  function renderMain(rtp) {
    // v1.8.0 — the main column carries the story and nothing else.
    // Writers, co-writers and the image zones moved to the rail; the
    // gallery moved here, where it has room for four tiles across.
    return '' +
      renderAiAssistBar() +     // v1.2.9 — create-mode Article AI assist
      renderSourceScreenshots() +
      renderTitleHeadline() +
      renderMainSubtitle() +
      renderMainBannerStatement() +   // v1.8.0 — from the old CTA section
      renderMainTeaser() +
      renderMainShortSummary() +
      renderArticleImages() +      // v1.10.0 — back in the story column, above the body
      (S.articleType === 'photo-essay'
        ? '<div class="asf-main-gallery">' +
            renderSideSection('gallery', 'Photo essay gallery', renderSideS8Gallery()) +
          '</div>'
        : '') +
      renderMainBody() +           // v1.1.1 — split: inline Trix in create, popout in edit
      renderIssuesBanner();
      // v1.1.9 — renderActionBar moved OUT of renderMain to top-level
      // render() so it can be position:fixed at the viewport bottom.
  }

  // T2 — source screenshots strip (conditional). Render only when
  // the caller passed sourceImages (typically Transcriber).
  function renderSourceScreenshots() {
    if (!S.sourceImages || !S.sourceImages.length) return '';
    var imgs = '';
    for (var i = 0; i < S.sourceImages.length; i++) {
      var u = S.sourceImages[i];
      imgs += '<img class="asf-source-strip-img" src="' + esc(u) +
              '" alt="Source screenshot ' + (i + 1) + '">';
    }
    return '' +
      '<div class="asf-source-strip">' +
        '<span class="asf-source-strip-label">Source</span>' +
        imgs +
      '</div>';
  }

  // T3 — in-place big-font headline (WYSIWYG title editing).
  // Uses contenteditable so the heading IS the editor — no
  // separate label/input box. Dirty styling = gold border-bottom.
  function renderTitleHeadline() {
    var v       = curValRead('name');
    var isDirty = S.dirtyFields &&
                  Object.prototype.hasOwnProperty.call(S.dirtyFields, 'name');
    var cls     = 'asf-title-headline' + (isDirty ? ' dirty' : '');
    var placeholder = S.mode === 'create' ? 'Article title…' : 'Untitled';
    return '' +
      '<div class="asf-field">' +
        '<div class="asf-title-headline-label">Title \u2014 edit in place' + aiBadge('name') + '</div>' +
        '<div class="' + cls + '"' +
          ' contenteditable="true"' +
          ' data-asf-field="name"' +
          ' data-asf-headline="true"' +
          ' data-placeholder="' + esc(placeholder) + '"' +
          ' spellcheck="true">' +
          esc(v) +
        '</div>' +
      '</div>';
  }

  // T4 — subtitle with subtle inline N/A toggle next to label.
  function renderMainSubtitle() {
    var v       = curValRead('subtitle');
    var isDirty = isDirtyKey('subtitle');
    // v1.5.56 — HC-12 deprecated; this field is never disabled.
    var inputCls = 'asf-input' + (isDirty ? ' dirty' : '');
    return '' +
      '<div class="asf-field">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">Sub-title' + aiBadge('subtitle') + '</label>' +
        '</div>' +
        '<input type="text" class="' + inputCls + '"' +
          ' data-asf-field="subtitle"' +
          ' maxlength="' + (CFG.limits.subtitle) + '"' +
          ' value="' + esc(v) + '"' +
          ' placeholder="Sub-title…">' +
        renderCharCounter('subtitle', v) +
      '</div>';
  }

  function renderMainWriters() {
    return '' +
      '<div class="asf-writer-row">' +
        renderField({ field: 'writerName',  label: 'Writer',       value: curValRead('writerName') }) +
        renderField({ field: 'writerTitle', label: 'Writer title', value: curValRead('writerTitle') }) +
      '</div>';
  }

  function renderMainCoWriters() {
    return '' +
      '<div class="asf-writer-row">' +
        renderField({ field: 'cowriterName',  label: 'Co-writer',       value: curValRead('cowriterName') }) +
        renderField({ field: 'cowriterTitle', label: 'Co-writer title', value: curValRead('cowriterTitle') }) +
      '</div>';
  }

  function renderMainTeaser() {
    return renderTextarea({
      field: 'teaser',
      label: 'Teaser',
      value: curValRead('teaser'),
      rangeMin: 350,
      limit: 400
    });
  }

  function renderMainShortSummary() {
    return renderTextarea({
      field: 'shortSummary',
      label: 'Short summary',
      value: curValRead('shortSummary'),
      rangeMin: 120,
      limit: 150
    });
  }

  // ─── v1.1.4 (Chunk 4) — Main + OG side-by-side ─────────────────
  //
  // Replaces the legacy renderRow03 (full-width vertical stack).
  // Emits a 50/50 grid: main image zone (left) + OG preview (right).
  // Both zones sit inside the main column, above the body editor.
  // Action handlers (attach-main-from-media, replace-main-image,
  // preview-main-image, set-og-from-main, upload-main, generate-main)
  // are unchanged — only the visual shell is new.
  /* ── v1.10.0 · ARTICLE IMAGES — the left-column block ────────────
     Slots on top (renderMainOgZones, unchanged), candidates below.
     Photo essay is excluded: there the gallery owns every image and
     the hero IS position 0, so a second picker would contradict it. */
  /* ══════════════════════════════════════════════════════════════
     v1.10.0 · MEDIA LIBRARY MODAL
     Adds rows to S.bundleImageIds. That is the whole contract. It
     assigns no roles and inserts nothing: the left block assigns,
     the RTE places, this widens the pool they draw from.
     No fetch — hydrateAllMedia already has every MEDIA row on the
     page, including anything Scenario B created this session.
     ══════════════════════════════════════════════════════════════ */
  function libState() {
    if (!S.lib) S.lib = { open: false, sel: {}, last: null, q: '', availOnly: true };
    return S.lib;
  }

  // The rows the modal is showing right now, in display order. Shift-click
  // ranges are computed against THIS list, so a range never silently
  // includes something the filter is hiding.
  function libVisibleRows() {
    var L = libState();
    var q = (L.q || '').trim().toLowerCase();
    var availHash = pickMediaStatusHash('available');
    var inTray = {};
    (S.bundleImageIds || []).forEach(function (id) { inTray[id] = true; });

    return hydrateAllMedia().filter(function (m) {
      if (!m.mediaId || !m.imageUrl) return false;
      if ((m.mediaType || '').toLowerCase().indexOf('image') === -1) return false;
      var avail = statusMatches(m, availHash, 'Available');
      if (L.availOnly && !avail && !inTray[m.mediaId]) return false;
      if (!q) return true;
      var hay = ((m.originalFilename || '') + ' ' + (m.name || '') + ' ' +
                 (m.bundleLabel || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).map(function (m) {
      m.__inTray = !!inTray[m.mediaId];
      m.__avail  = statusMatches(m, availHash, 'Available');
      return m;
    });
  }

  function renderLibraryModal() {
    var L = libState();
    if (!L.open) return '';
    var rows = libVisibleRows();
    var n = Object.keys(L.sel).length;

    var cards = rows.map(function (m, i) {
      var id      = m.mediaId;
      var picked  = !!L.sel[id];
      var blocked = m.__inTray || !m.__avail;
      var fn      = m.originalFilename || m.name || id;
      var sub     = m.__inTray ? 'already in the tray'
                  : !m.__avail ? 'in use on another article'
                  : (m.bundleLabel || 'loose upload');
      var thumb = m.imageUrl + (m.imageUrl.indexOf('ucarecd') !== -1 ? '-/resize/300x/-/format/auto/' : '');
      return '' +
        '<button type="button" class="asf-lib' + (picked ? ' sel' : '') +
              (m.__inTray ? ' intray' : '') + (!m.__avail ? ' inuse' : '') + '"' +
          (blocked ? ' disabled' : '') +
          ' data-asf-action="lib-pick" data-media-id="' + esc(id) + '"' +
          ' data-lib-i="' + i + '"' +
          ' aria-pressed="' + (picked ? 'true' : 'false') + '"' +
          ' title="' + esc(fn) + '">' +
          '<span class="asf-lib-pic" style="background-image:url(\'' + esc(thumb) + '\')">' +
            (blocked ? '' : '<span class="asf-lib-tick">' + (picked ? '\u2713' : '') + '</span>') +
          '</span>' +
          '<span class="asf-lib-meta">' +
            '<span class="asf-lib-fn">' + esc(fn) + '</span>' +
            '<span class="asf-lib-sub' + (m.__inTray ? ' have' : !m.__avail ? ' used' : '') + '">' +
              esc(sub) + '</span>' +
          '</span>' +
        '</button>';
    }).join('');

    var empty = '<p class="asf-lib-empty">Nothing matches. Clear the search, or switch to ' +
                'Everything to see images already in use.</p>';

    return '' +
      '<div class="ix-overlay asf-lib-overlay" data-asf-action="lib-backdrop">' +
        '<div class="ix-modal ix-modal--wide asf-lib-modal" role="dialog" aria-modal="true"' +
             ' aria-label="MEDIA library">' +
          '<div class="ix-modal-bar"></div>' +
          '<div class="ix-modal-head">' +
            '<div class="ix-modal-title-block">' +
              '<h2 class="ix-modal-title">MEDIA library</h2>' +
              '<div class="ix-modal-sub">adds to this article\u2019s tray \u00B7 assigns nothing</div>' +
            '</div>' +
            '<button type="button" class="ix-btn ix-btn--ghost" data-asf-action="lib-close">Close</button>' +
          '</div>' +
          '<div class="asf-lib-tools">' +
            '<input type="text" class="asf-lib-search" data-asf-lib-search="true"' +
              ' value="' + esc(L.q || '') + '" placeholder="Filename or bundle\u2026"' +
              ' aria-label="Search the library">' +
            '<span class="asf-lib-seg">' +
              '<button type="button" data-asf-action="lib-avail"' +
                ' aria-pressed="' + (L.availOnly ? 'true' : 'false') + '">Available</button>' +
              '<button type="button" data-asf-action="lib-all"' +
                ' aria-pressed="' + (L.availOnly ? 'false' : 'true') + '">Everything</button>' +
            '</span>' +
            '<span class="asf-lib-spacer"></span>' +
            '<span class="asf-lib-hint">click \u00B7 shift-click for a range \u00B7 ' +
              '\u2318 or ctrl-click to add one</span>' +
          '</div>' +
          '<div class="ix-modal-body asf-lib-body">' +
            (rows.length ? '<div class="asf-lib-grid">' + cards + '</div>' : empty) +
          '</div>' +
          '<div class="ix-modal-footer">' +
            '<span class="ix-modal-footer-info">' +
              (n ? n + ' selected' : 'Nothing selected') + '</span>' +
            '<span class="ix-modal-footer-right">' +
              '<button type="button" class="ix-btn ix-btn--ghost" data-asf-action="lib-close">Cancel</button>' +
              '<button type="button" class="ix-btn ix-btn--primary" data-asf-action="lib-add"' +
                (n ? '' : ' disabled') + '>' +
                (n ? 'Add ' + n + ' to tray' : 'Add to tray') + '</button>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // Click semantics match the standing rule for every selectable list:
  // plain click replaces the selection, shift extends a range over what
  // is VISIBLE, cmd/ctrl adds or removes one.
  function libClick(el, e) {
    var L = libState();
    var id = el.getAttribute('data-media-id');
    var i  = parseInt(el.getAttribute('data-lib-i'), 10);
    var rows = libVisibleRows();

    if (e && e.shiftKey && L.last !== null && L.last >= 0) {
      var a = Math.min(L.last, i), b = Math.max(L.last, i);
      for (var k = a; k <= b; k++) {
        var r = rows[k];
        if (r && r.__avail && !r.__inTray) L.sel[r.mediaId] = true;
      }
    } else if (e && (e.metaKey || e.ctrlKey)) {
      if (L.sel[id]) delete L.sel[id]; else L.sel[id] = true;
    } else {
      var only = L.sel[id] && Object.keys(L.sel).length === 1;
      L.sel = {};
      if (!only) L.sel[id] = true;
    }
    L.last = i;
    render();
  }

  function libAddSelected() {
    var L = libState();
    var ids = Object.keys(L.sel);
    if (!ids.length) return;
    if (!Array.isArray(S.bundleImageIds)) S.bundleImageIds = [];
    if (!S.libAdded) S.libAdded = {};
    var added = 0;
    ids.forEach(function (id) {
      if (S.bundleImageIds.indexOf(id) === -1) {
        S.bundleImageIds.push(id);
        S.libAdded[id] = true;
        added++;
      }
    });
    L.open = false; L.sel = {}; L.last = null; L.q = '';
    // New arrivals carry no role, so open the strip: there is work to do.
    S.stripCollapsed = false;
    render();
    toast(added + ' image' + (added === 1 ? '' : 's') + ' added to this article', 'success');
  }

  function renderArticleImages() {
    if (S.assetType !== 'article') return '';
    // v1.10.0 — photo essay keeps the SLOTS, because mainImageAlt is an
    // RTP item and lives in the Main zone, but gets no candidate strip:
    // there the hero IS gallery position 0 (v1.5.60) and a second picker
    // would contradict the gallery.
    if (S.articleType === 'photo-essay') {
      return '<div class="asf-imgblk" id="asf-imgblk">' +
               '<div class="asf-imgblk-head">' +
                 '<span class="asf-imgblk-title">Article images</span>' +
                 '<span class="asf-imgblk-state done">hero follows the gallery</span>' +
               '</div>' +
               renderMainOgZones() +
             '</div>';
    }

    var ids  = Array.isArray(S.bundleImageIds) ? S.bundleImageIds : [];
    var roles = imageRoleMap();
    var owed  = needsMainChoice();
    var pend  = imageChoicePending();
    var coll  = stripIsCollapsed();

    var state;
    if (!S.article || !S.article.mainImageMediaId) {
      state = ids.length
        ? ids.length + ' candidate' + (ids.length === 1 ? '' : 's') + ', none chosen'
        : 'no main image yet';
    } else if (roles.idle.length) {
      state = roles.idle.length + ' photo' + (roles.idle.length === 1 ? '' : 's') + ' with no role yet';
    } else {
      state = 'every photo placed';
    }
    var stateCls = 'asf-imgblk-state' +
      (S.article && S.article.mainImageMediaId && !roles.idle.length ? ' done' : '');

    return '' +
      '<div class="asf-imgblk' + (owed ? ' owed' : '') + '" id="asf-imgblk">' +
        '<div class="asf-imgblk-head">' +
          '<span class="asf-imgblk-title">Article images</span>' +
          '<span class="' + stateCls + '">' + esc(state) + '</span>' +
          (pend
            ? '<button type="button" class="asf-field-cancel asf-imgblk-cancel"' +
                ' data-asf-action="rail-cancel-images"' +
                ' title="Put Main and OG back to how this article opened">cancel</button>'
            : '') +
        '</div>' +
        renderMainOgZones() +
        (ids.length ? renderImageStrip(ids, roles, coll) : renderImageStripEmpty()) +
      '</div>';
  }

  function renderImageStripEmpty() {
    return '' +
      '<div class="asf-strip-lab">' +
        '<span>No candidates on this article</span>' +
        '<span class="asf-strip-rule"></span>' +
        '<span class="asf-strip-hint">Add from library, in the tray</span>' +
      '</div>';
  }

  function renderImageStrip(ids, roles, collapsed) {
    var all = hydrateAllMedia();
    var byId = {};
    all.forEach(function (m) { if (m.mediaId) byId[m.mediaId] = m; });

    var head = '' +
      '<div class="asf-strip-lab">' +
        '<span>Pick from this article\u2019s images</span>' +
        '<span class="asf-strip-rule"></span>' +
        '<span class="asf-strip-hint">' + ids.length + ' available</span>' +
        '<button type="button" class="asf-strip-toggle" data-asf-action="strip-toggle">' +
          (collapsed ? 'show \u25BE' : 'hide \u25B4') +
        '</button>' +
      '</div>';

    if (collapsed) return head;

    var tiles = ids.map(function (id) {
      var m = byId[id];
      if (!m || !m.imageUrl) return '';
      var r = roles.map[id] || {};
      var fn = m.originalFilename || m.name || id;
      var thumb = m.imageUrl + (m.imageUrl.indexOf('ucarecd') !== -1 ? '-/resize/300x/-/format/auto/' : '');
      var inlineTxt = r.inline
        ? 'in the body' + (r.inline > 1 ? ' \u00D7' + r.inline : '')
        : 'not in the body';
      return '' +
        '<div class="asf-cand' + (r.main ? ' is-main' : '') + (r.og ? ' is-og' : '') +
             (r.idle ? ' is-idle' : '') + '">' +
          '<div class="asf-cand-pic" style="background-image:url(\'' + esc(thumb) + '\')"' +
               ' title="' + esc(fn) + '">' +
            '<span class="asf-cand-fn">' + esc(fn) + '</span>' +
          '</div>' +
          '<div class="asf-cand-roles">' +
            '<button type="button" class="asf-cand-btn main"' +
              ' data-asf-action="rail-main" data-media-id="' + esc(id) + '"' +
              ' aria-pressed="' + (r.main ? 'true' : 'false') + '">Main</button>' +
            '<button type="button" class="asf-cand-btn og"' +
              ' data-asf-action="rail-og" data-media-id="' + esc(id) + '"' +
              ' aria-pressed="' + (r.og ? 'true' : 'false') + '">OG</button>' +
          '</div>' +
          '<div class="asf-cand-inline' + (r.inline ? ' on' : '') + '">' + inlineTxt + '</div>' +
        '</div>';
    }).join('');

    return head + '<div class="asf-strip">' + tiles + '</div>';
  }

  function renderMainOgZones() {
    var mainImg = findMediaByRole('main-image');
    var ogImg   = findMediaByRole('og-image');
    return '' +
      '<div class="asf-mainog-grid">' +
        renderMainImageZoneCompact(mainImg) +
        renderOgZoneCompact(mainImg, ogImg) +
      '</div>';
  }

  // Main image zone — compact. Two states:
  //   Empty:    icon + "Click to attach" prompt. Click anywhere on
  //             the empty card opens the MEDIA picker.
  //   Attached: thumbnail (16:10 letterbox) + caption + small
  //             action buttons (Preview / Replace / Use as OG).
  // Alt text input below thumbnail (required for RTP t1).
  // Upload + Generate retained as secondary affordances.
  // v1.5.19 — rail-context helper: the Bundle-images rail is the ONLY
  // picker when it's on screen (create-from-bundle article). Zones become
  // read-only results; "Change →" pulses the rail instead of opening the
  // sidebar picker. Non-rail contexts keep the pre-v1.5.19 picker paths.
  function hasBundleRail() {
    return S.assetType === 'article'
        && Array.isArray(S.bundleImageIds) && S.bundleImageIds.length > 0;
  }

  // ── v1.9.2 · image-choice state ────────────────────────────────
  // The form opened holding some Main/OG (an edit) or none (a create
  // from bundle). That snapshot is the baseline everything else is
  // measured against: PENDING is anything that differs from it, and
  // cancel restores it. Captured lazily on first read, which is the
  // first rail render, by which point hydrate/prefill has finished.
  function imageChoiceBaseline() {
    if (!S.imageChoiceOpening) {
      var a0 = S.article || {};
      S.imageChoiceOpening = {
        main:    a0.mainImageMediaId || '',
        mainSrc: a0.mainImageSrc     || '',
        og:      a0.ogImageMediaId   || '',
        ogSrc:   a0.ogImageSrc       || '',
        alt:     a0.mainImageAlt     || ''
      };
    }
    return S.imageChoiceOpening;
  }

  // Is a Main image still owed? Rail context only — a create from
  // bundle with candidates on screen and nothing picked.
  function needsMainChoice() {
    var a = S.article || {};
    return hasBundleRail() && !a.mainImageMediaId && !a.mainImageSrc;
  }

  // Has the operator moved Main or OG off the opening state? Drives the
  // gold border and the cancel link: at a glance, what Save will write.
  function imageChoicePending() {
    var a = S.article || {}, b = imageChoiceBaseline();
    return (a.mainImageMediaId || '') !== b.main ||
           (a.ogImageMediaId   || '') !== b.og;
  }

  // v1.10.0 — how many times each MEDIA id appears in the body. Counts,
  // not a set: the same photo used twice is a real thing and the tray
  // should say so. inlineMediaIdsFrom stays as it is, because the save
  // payload wants the deduped list.
  function inlineCountsFrom(html) {
    var out = {};
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = html || '';
      var imgs = tmp.querySelectorAll('img[data-media-id]');
      for (var i = 0; i < imgs.length; i++) {
        var id = (imgs[i].getAttribute('data-media-id') || '').trim();
        if (id) out[id] = (out[id] || 0) + 1;
      }
    } catch (e) { warn('inlineCountsFrom failed', e); }
    return out;
  }

  // v1.10.0 — what every candidate is doing, in one pass. The tray and
  // the strip both read this, so they can never disagree.
  function imageRoleMap() {
    var a = S.article || {};
    var counts = inlineCountsFrom(a.bodyHtml || '');
    var ids = Array.isArray(S.bundleImageIds) ? S.bundleImageIds : [];
    var map = {}, idle = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var r = {
        main:   id === (a.mainImageMediaId || ''),
        og:     id === (a.ogImageMediaId   || ''),
        inline: counts[id] || 0
      };
      r.idle = !r.main && !r.og && !r.inline;
      if (r.idle) idle.push(id);
      map[id] = r;
    }
    return { map: map, idle: idle };
  }

  // v1.10.0 — DERIVED collapse. Undefined means "decide from the work
  // left": open while a Main is owed, closed once there is one. That
  // gives an expanded create, a collapsed edit, and a fold-away the
  // moment the pick is made, with no flags and no timing. A hand
  // toggle writes a boolean, which then wins until the form closes.
  function stripIsCollapsed() {
    if (typeof S.stripCollapsed === 'boolean') return S.stripCollapsed;
    return !needsMainChoice();
  }

  // Put Main, OG and the auto-seeded alt back to the opening state,
  // including the synthetic MEDIA rows findMediaByRole reads.
  function revertImageChoice() {
    var b = imageChoiceBaseline();
    if (!S.article) S.article = {};
    S.article.mainImageMediaId = b.main;
    S.article.mainImageSrc     = b.mainSrc;
    S.article.ogImageMediaId   = b.og;
    S.article.ogImageSrc       = b.ogSrc;
    S.article.mainImageAlt     = b.alt;
    S.altSeededFrom            = '';
    S.media = (Array.isArray(S.media) ? S.media : []).filter(function (m) {
      return m.role !== 'main-image' && m.role !== 'og-image';
    });
    var all = hydrateAllMedia();
    function reattach(id, role) {
      if (!id) return;
      for (var i = 0; i < all.length; i++) {
        if (all[i].mediaId === id) {
          S.media.push(Object.assign({}, all[i], { role: role }));
          return;
        }
      }
    }
    reattach(b.main, 'main-image');
    reattach(b.og,   'og-image');
    if (S.dirtyFields) {
      delete S.dirtyFields.mainImageSrc;
      delete S.dirtyFields.mainImageMediaId;
      delete S.dirtyFields.ogImageSrc;
      delete S.dirtyFields.ogImageMediaId;
      delete S.dirtyFields.mainImageAlt;
    }
    deriveDirtySections();
    render();
    toast('Main / OG reverted to how this article opened', 'info');
  }

  // ── v1.5.35 · shared upload affordance ─────────────────────────
  // One renderer for every upload entry point, so the busy contract
  // (disable + UPLOADING… + spinner + cancel link) is identical
  // wherever it appears. Standing rule: no dead-air clicks.
  //   action — the data-asf-action to fire
  //   role   — MEDIA componentRole slot the file is destined for
  //   label  — idle label
  //   cls    — host class so each surface keeps its own look
  function renderUploadButton(action, role, label, cls) {
    var u       = S.upload || {};
    var busyAny = !!u.busy;
    var busyMe  = busyAny && u.role === role;
    var klass   = cls || 'asf-mainog-secondary-btn';

    if (busyMe) {
      return '' +
        '<span class="asf-upload-busy">' +
          '<button type="button" class="' + klass + ' is-uploading" disabled aria-busy="true">' +
            '<span class="asf-upload-spin" aria-hidden="true"></span>UPLOADING\u2026' +
          '</button>' +
          '<button type="button" class="asf-upload-cancel"' +
            ' data-asf-action="upload-cancel"' +
            ' title="Abort this upload and leave the form as it was">cancel</button>' +
        '</span>';
    }
    return '' +
      '<button type="button" class="' + klass + '"' +
        ' data-asf-action="' + esc(action) + '"' +
        (busyAny ? ' disabled' : '') + '>' +
        esc(label) +
      '</button>';
  }

  function renderMainImageZoneCompact(mainImg) {
    var a           = S.article || {};
    var fallbackUrl = a.mainImageSrc || '';
    var displayUrl  = (mainImg && mainImg.imageUrl) || fallbackUrl;
    var displayName = (mainImg && (mainImg.name || mainImg.originalFilename)) || '';
    var altDirty    = isDirtyKey('mainImageAlt');
    var rail        = hasBundleRail();   // v1.5.19

    var cardHtml;
    if (displayUrl) {
      // v1.5.19 — result card. Rail context: no Replace (Change→ lives in
      // the zone head), status strip replaces the caption. Non-rail:
      // Replace still opens the sidebar picker (unchanged behavior).
      // v1.5.21 — real <img>, NATURAL aspect, resize-only transform.
      // Never reshape the operator's image in the preview.
      cardHtml = '' +
        '<div class="asf-mainog-card has-image' +
             // v1.9.2 — same gold signal as the rail card it came from.
             (rail && imageChoicePending() ? ' is-pending' : '') + '">' +
          '<img class="asf-mainog-imgel"' +
               ' src="' + esc(mainImagePreviewUrl(displayUrl)) + '"' +
               ' alt=""' +
               ' data-asf-action="preview-main-image"' +
               ' title="Click to preview full size">' +
          '<div class="asf-mainog-strip">' +
            '<span class="asf-mainog-strip-src">' +
              (rail ? 'set from bundle' : 'attached') +
            '</span>' +
          '</div>' +
          (rail ? '' :
          '<div class="asf-mainog-actions">' +
            '<button type="button" class="asf-mainog-act"' +
              ' data-asf-action="replace-main-image">Replace</button>' +
            '<button type="button" class="asf-mainog-act"' +
              ' data-asf-action="preview-main-image">Preview</button>' +
            '<button type="button" class="asf-mainog-act primary"' +
              ' data-asf-action="set-og-from-main">Use as OG</button>' +
          '</div>') +
        '</div>';
    } else if (rail) {
      // v1.5.19 — rail empty state: point at the rail, don't open a picker.
      // v1.9.2 — and say how many candidates are waiting, because nothing
      // is pre-picked any more. This is an open decision, not an omission.
      var candN = (S.bundleImageIds || []).length;
      cardHtml = '' +
        '<div class="asf-mainog-card empty needs-pick"' +
             ' data-asf-action="focus-rail"' +
             ' title="Pick the main image from the strip below">' +
          '<div class="asf-mainog-empty-icon">📷</div>' +
          '<div class="asf-mainog-empty-prompt">Pick one below ↓</div>' +
          '<div class="asf-mainog-empty-sub">' + candN + ' candidate photo' +
            (candN === 1 ? '' : 's') + ' · 1200 × 1200 square · top of article</div>' +
        '</div>';
    } else {
      cardHtml = '' +
        '<div class="asf-mainog-card empty"' +
             ' data-asf-action="attach-main-from-media"' +
             ' title="Click to attach from MEDIA library">' +
          '<div class="asf-mainog-empty-icon">📷</div>' +
          '<div class="asf-mainog-empty-prompt">Click to attach main image</div>' +
          '<div class="asf-mainog-empty-sub">1200 × 1200 square · top of article</div>' +
        '</div>';
    }

    return '' +
      '<div class="asf-mainog-zone">' +
        '<div class="asf-mainog-head">' +
          '<span class="asf-mainog-title">Main image</span>' +
          (rail
            ? '<button type="button" class="asf-mainog-change"' +
                ' data-asf-action="focus-rail">Change \u2192</button>'
            : (displayUrl ? '<span class="asf-mainog-badge">attached</span>' : '')) +
        '</div>' +
        cardHtml +
        '<div class="asf-mainog-meta">' +
          '<label class="asf-field-label">Alt text' +
            (a.mainImageAlt ? '' : ' <span class="asf-field-req">·  required</span>') +
          '</label>' +
          '<input type="text" class="asf-input' + (altDirty ? ' dirty' : '') + '"' +
            ' data-asf-field="mainImageAlt"' +
            ' value="' + esc(a.mainImageAlt || '') + '"' +
            ' placeholder="Describe the image for screen readers / SEO">' +
        '</div>' +
        '<div class="asf-mainog-secondary">' +
          renderUploadButton('upload-main', 'main-image', '\u2B06 Upload') +
          '<button type="button" class="asf-mainog-secondary-btn"' +
            ' data-asf-action="generate-main">✨ Generate</button>' +
        '</div>' +
      '</div>';
  }

  // OG zone — compact social-share preview. Shows how the article
  // will appear when shared on Facebook / LinkedIn / Slack. No
  // dedicated picker for OG in v1.1.4 — falls back to main image.
  // "Use main image" button surfaces when main exists and OG doesn't.
  function renderOgZoneCompact(mainImg, ogImg) {
    var a          = S.article || {};
    var rail       = hasBundleRail();   // v1.5.19
    var hasMain    = !!(mainImg || a.mainImageSrc);
    // v1.5.19 BUGFIX — consult a.ogImageSrc: rail-og / setOgImageFromMedia
    // write it, but the old chain (ogImg → mainImg → mainImageSrc) never
    // read it, so a dedicated OG in state could render the main fallback.
    var hasOwnOg   = !!(ogImg || a.ogImageSrc);
    var previewUrl = (ogImg && ogImg.imageUrl) ||
                     a.ogImageSrc ||
                     (mainImg && mainImg.imageUrl) ||
                     a.mainImageSrc || '';
    var sourceText = hasOwnOg ? 'dedicated OG image' :
                     hasMain  ? 'same as main' : 'none';

    // Build preview card (title + teaser overlay, image at top)
    var titleText = a.name || 'Untitled article';
    var descText  = a.teaser || a.shortSummary || 'No teaser yet.';
    var siteText  = 'inbxify.com';

    var imgPanel = previewUrl
      ? '<div class="asf-mainog-og-img" style="background-image:url(' + esc(ogImageDisplayUrl(previewUrl)) + ');"></div>'
      : '<div class="asf-mainog-og-img empty">' +
          '<span class="asf-mainog-og-img-label">OG · 2400×1260 · empty</span>' +
        '</div>';

    return '' +
      '<div class="asf-mainog-zone">' +
        '<div class="asf-mainog-head">' +
          '<span class="asf-mainog-title">Social / OG preview</span>' +
          (rail
            ? '<button type="button" class="asf-mainog-change"' +
                ' data-asf-action="focus-rail">Change \u2192</button>'
            : '<span class="asf-mainog-hint">FB · LinkedIn · Slack</span>') +
        '</div>' +
        '<div class="asf-mainog-og-card">' +
          imgPanel +
          '<div class="asf-mainog-og-text">' +
            '<div class="asf-mainog-og-site">' + esc(siteText) + '</div>' +
            '<div class="asf-mainog-og-title">' + esc(titleText) + '</div>' +
            '<div class="asf-mainog-og-desc">' + esc(descText) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="asf-mainog-meta">' +
          '<div class="asf-mainog-og-source">' +
            'Source: <strong>' + esc(sourceText) + '</strong>' +
          '</div>' +
          // v1.1.5 — always show "Pick OG image" so publishers can
          // override the main-image fallback with a dedicated OG.
          // v1.5.19 — EXCEPT in rail contexts: the rail's OG checkbox is
          // the picker there (Change → pulses it). The Use-main shortcut
          // stays in both contexts (it's a setter, not a picker).
          '<div class="asf-mainog-secondary">' +
            (rail ? '' :
            '<button type="button" class="asf-mainog-secondary-btn"' +
              ' data-asf-action="attach-og-from-media">' +
              (hasOwnOg ? 'Replace OG image' : 'Pick dedicated OG image') +
            '</button>') +
            (hasMain && !hasOwnOg
              ? '<button type="button" class="asf-mainog-secondary-btn primary"' +
                  ' data-asf-action="set-og-from-main">Use main image →</button>'
              : '') +
            // v1.5.35 — upload a dedicated OG straight from here. Present
            // in rail contexts too: the rail has no OG-upload path.
            renderUploadButton('upload-og', 'og-image', '\u2B06 Upload OG') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // T9 (legacy) — body editor button. Chunk 2 replaces with inline RTE.
  // Includes the bodyComplete N/A-style toggle inline per Jeff's "subtle
  // placement near the appropriate field" rule.
  function renderMainBodyLegacy() {
    var hasBody    = !!(S.article && S.article.bodyHtml &&
                        S.article.bodyHtml.replace(/<[^>]+>/g, '').trim());
    var bodyStatus = hasBody ? 'Body present' : 'Body empty';
    var complete   = !!curValRead('bodyComplete');
    var btnLabel   = hasBody ? 'Edit body' : 'Edit body — start writing';
    return '' +
      '<div class="asf-field" style="margin-top:8px;">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">Body</label>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;' +
                    'padding:14px 16px;background:var(--cream-bg);' +
                    'border:0.5px solid var(--input-border);border-radius:4px;">' +
          '<span style="font-size:12px;color:var(--text-mid);">' + esc(bodyStatus) +
            ' · <em style="color:var(--text-tiny);font-style:normal;">(inline RTE in Chunk 2)</em></span>' +
          '<button type="button" class="ix-btn ix-btn--primary ix-btn--teal"' +
            ' data-asf-action="launch-body-editor"' +
            ' style="font-size:12px;padding:6px 14px;">' + esc(btnLabel) + '</button>' +
        '</div>' +
      '</div>';
  }

  // ─── v1.1.1 (Chunk 2) — inline body editor ─────────────────────
  //
  // Dispatcher: create mode → inline Trix; edit mode → legacy popout
  // button. Edit-mode inline RTE is gated on the saveAsf endpoint
  // (HC-15) being wired to Scenario G — out of Chunk 2 scope.
  //
  // v1.1.2 — Trix detection now checks the custom-element registry
  // (some bundles register <trix-editor> without exposing window.Trix).
  // If neither is present, fires ensureTrixLoaded() to CDN-inject
  // Trix and falls back to the legacy popout button JUST for this
  // render. As soon as Trix finishes loading, ensureTrixLoaded
  // triggers a re-render and the popout swaps to inline.
  function renderMainBody() {
    // v1.9.0 — no mode branch. The body is edited in place whether the
    // article exists or not; it saves with every other field.
    if (isTrixAvailable()) {
      return renderMainBodyInline();
    }
    // Trix not yet on page — kick off async load + render fallback.
    // The load completion handler re-invokes render() so the
    // popout swaps to inline without user action.
    ensureTrixLoaded();
    return renderMainBodyLegacy();
  }

  // True when Trix is mountable: either the global is present
  // OR the <trix-editor> custom element has been registered.
  function isTrixAvailable() {
    if (typeof window.Trix !== 'undefined') return true;
    if (typeof customElements !== 'undefined' &&
        customElements.get &&
        customElements.get('trix-editor')) return true;
    return false;
  }

  // v1.1.11 — Is the ASF stylesheet actually applied? Probes a
  // hidden .asf-overlay element for its computed z-index, which the
  // ASF CSS sets to 10000. visibility:hidden!important keeps the
  // probe from painting (no teal flash); the element is added and
  // removed synchronously so no reflow paint occurs mid-call.
  function asfCssApplied() {
    try {
      var probe = document.createElement('div');
      probe.className = 'asf-overlay';
      probe.style.cssText = 'visibility:hidden!important;pointer-events:none!important;';
      document.body.appendChild(probe);
      var z = window.getComputedStyle(probe).zIndex;
      document.body.removeChild(probe);
      return z === '10000';
    } catch (e) {
      return false;   // can't probe → assume not applied, let injection try
    }
  }

  // v1.1.11 — Guarantee the companion stylesheet is present. The JS
  // and CSS ship as a version-matched pair; if the head's CSS <link>
  // is stale/missing/404'd, the overlay mounts but renders invisibly.
  // This derives the CSS URL from THIS script's own src and injects
  // it when needed — the same resilience pattern as ensureTrixLoaded.
  // Idempotent: skips when the exact URL is already linked or when
  // some ASF CSS is already applied.
  function ensureStylesLoaded() {
    if (!OWN_SCRIPT_SRC) {
      warn('ensureStylesLoaded: could not self-locate script src — ' +
           'cannot derive companion CSS URL. Ensure the ta-asf CSS ' +
           '<link> is present in the page head.');
      return;
    }
    var cssUrl = OWN_SCRIPT_SRC.replace(/\.js(\?.*)?$/i, '.css$1');

    // Already linked (by us or by the head) → nothing to do.
    if (document.querySelector('link[href="' + cssUrl + '"]')) return;
    // Some ASF CSS is already working → don't fight an existing link.
    if (asfCssApplied()) return;

    var link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = cssUrl;
    link.setAttribute('data-asf-autocss', '1');
    link.onload = function () {
      log('self-loaded companion CSS · ' + cssUrl);
      if (S.open) render();   // repaint now that styles are present
    };
    link.onerror = function () {
      warn('companion CSS failed to load · ' + cssUrl +
           ' — check the file is published at this path.');
    };
    document.head.appendChild(link);
    log('ASF CSS not detected — injecting companion stylesheet · ' + cssUrl);
  }

  // Lazy-load Trix from CDN on first need. Idempotent across
  // multiple calls (script tag deduped via data-asf-trix-loader
  // marker). Calls render() once the script resolves so the
  // popout fallback flips to inline.
  // v1.3.1 — register H2/H3 as Trix heading blocks (mirrors ta-rte). Global +
  // idempotent. MUST run before a trix-editor mounts, else Trix flattens
  // <h2>/<h3> on load and the heading CSS never has anything to style.
  function registerTrixHeadings() {
    if (!window.Trix || !window.Trix.config || !window.Trix.config.blockAttributes) return;
    var ba = window.Trix.config.blockAttributes;
    if (!ba.heading2) ba.heading2 = { tagName: 'h2', terminal: true, breakOnReturn: true, group: false };
    if (!ba.heading3) ba.heading3 = { tagName: 'h3', terminal: true, breakOnReturn: true, group: false };
  }

  function ensureTrixLoaded() {
    if (isTrixAvailable()) return;
    if (S._trixLoading) return;            // load already in flight
    S._trixLoading = true;

    // CDN-pinned to the Trix 2.x major. jsDelivr resolves @2 to
    // the current stable 2.x release. If a future Trix 3.x breaks
    // anything, this constant is the single point of override.
    var TRIX_CSS_URL = 'https://cdn.jsdelivr.net/npm/trix@2/dist/trix.css';
    var TRIX_JS_URL  = 'https://cdn.jsdelivr.net/npm/trix@2/dist/trix.umd.min.js';

    // CSS first (no callback needed; style applies as it loads)
    if (!document.querySelector('link[data-asf-trix-loader]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = TRIX_CSS_URL;
      link.setAttribute('data-asf-trix-loader', 'true');
      document.head.appendChild(link);
    }

    // JS — re-render on load so the popout swaps to inline.
    if (!document.querySelector('script[data-asf-trix-loader]')) {
      var script = document.createElement('script');
      script.src = TRIX_JS_URL;
      script.async = true;
      script.setAttribute('data-asf-trix-loader', 'true');
      script.onload = function () {
        log('Trix loaded from CDN · re-rendering ASF for inline editor');
        S._trixLoading = false;
        if (S.open) render();
      };
      script.onerror = function () {
        warn('Trix CDN load failed (' + TRIX_JS_URL + ') — staying on legacy popout button');
        S._trixLoading = false;
      };
      document.head.appendChild(script);
    } else {
      // Tag already in flight from a prior call — wait for load.
      // (Edge case: ASF opened, closed, re-opened during the
      // initial load. Just ride the existing onload.)
    }
  }

  // Inline Trix editor — create mode. Mounts via initInlineTrix()
  // in the post-render hook. Layout matches the Transcriber Review
  // & Edit body block so the font/styling discontinuity Jeff
  // flagged is gone: same Trix instance shape, same toolbar
  // affordances.
  function renderMainBodyInline() {
    registerTrixHeadings();   // v1.3.1 — H2/H3 blocks registered before the editor mounts
    var v             = (S.article && S.article.bodyHtml) || '';
    var hasBody       = !!v.replace(/<[^>]+>/g, '').trim();
    var charCount     = stripTags(v).length;
    var maxChars      = 20000;
    var over          = charCount > maxChars;
    var bodyDirty     = isDirtyKey('bodyHtml');
    var bodyComplete  = !!curValRead('bodyComplete');
    var hiddenInputId = 'asf-trix-input';   // stable id; re-render replaces it

    return '' +
      '<div class="asf-field asf-body-field" style="margin-top:8px;">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">' +
            'Body' +
            (bodyDirty ? ' <span class="asf-body-dirty-dot" title="Unsaved changes"></span>' : '') +
          '</label>' +
          // v1.5.25 — "See raw text →": text link (matches Change → pattern),
          // shown only when a source body was captured at prefill. Swaps the
          // right panel to the read-only raw-source view.
          (S.sourceBodyOriginal ?
            '<a class="asf-see-raw-link" data-asf-action="see-raw-text" role="button" tabindex="0">See raw text \u2192</a>'
            : '') +
          // v1.5.27 — "Source metadata →": shown only when the upload
          // carried a parsed metadata table. Sits beside "See raw text".
          (S.sourceMetadata ?
            '<a class="asf-see-raw-link asf-see-meta-link" data-asf-action="see-source-meta" role="button" tabindex="0">Source metadata \u2192</a>'
            : '') +
        '</div>' +
        '<div class="asf-trix-wrap' + (bodyDirty ? ' dirty' : '') + (over ? ' over' : '') + '"' +
             ' data-asf-trix-mount="true">' +
          '<input type="hidden" id="' + hiddenInputId + '"' +
            ' value="' + esc(v) + '">' +
          '<trix-toolbar id="asf-trix-toolbar"></trix-toolbar>' +
          '<trix-editor input="' + hiddenInputId + '"' +
            ' toolbar="asf-trix-toolbar"' +
            ' class="asf-trix-editor"' +
            ' placeholder="' +
              (hasBody ? '' : 'Start writing the article body…') +
            '"></trix-editor>' +
          '<div class="asf-trix-footer">' +
            // v1.1.9 — insert + upload buttons moved into the Trix
            // toolbar (customizeTrixToolbar). Footer now shows only
            // the character counter.
            '<span class="asf-trix-charcount' +
              (over ? ' over' :
               (charCount > maxChars * 0.85 ? ' near' : '')) + '">' +
              leftText(charCount, maxChars) +   // v1.12.20
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // Plain-text length helper — matches Transcriber's sctRteGetText
  // shape (strips tags, counts visible chars).
  function stripTags(html) {
    if (!html) return '';
    // Quick-and-safe: tag strip + entity decode via a detached div.
    var tmp = document.createElement('div');
    tmp.innerHTML = String(html);
    return (tmp.textContent || tmp.innerText || '').trim();
  }

  // Called from render() at the very end of the synchronous block.
  // Trix custom element auto-initializes on connection, so we just
  // need to wire the change listener once per render. The trix-editor
  // element is REPLACED on every render — there's no instance to
  // preserve. Content seeds from the hidden input's value (already
  // written to S.article.bodyHtml by any prior change handler).
  function initInlineTrix() {
    var trixEditor = qs(S.overlay, 'trix-editor.asf-trix-editor');
    if (!trixEditor) return;                          // not in create mode
    if (trixEditor._asfBound) return;                 // safety net
    trixEditor._asfBound = true;

    // v1.3.3 — measure the sticky header so the toolbar pins just below it.
    var asfHdr = qs(S.overlay, '.asf-hdr-row1');
    if (asfHdr && S.overlay) S.overlay.style.setProperty('--asf-hdr-h', asfHdr.offsetHeight + 'px');

    // trix-change fires after every content edit — synchronous with
    // user input. Reading from element.innerHTML gives the canonical
    // Trix-serialized HTML (same as Transcriber's sctRteGetHTML).
    trixEditor.addEventListener('trix-change', onTrixChange);
    trixEditor.addEventListener('trix-blur',   onTrixChange);

    // v1.1.9 — inject Image + Upload buttons into the toolbar once
    // Trix populates its default button groups. trix-initialize is
    // the reliable signal; setTimeout backstops the already-fired case.
    trixEditor.addEventListener('trix-initialize', customizeTrixToolbar);
    setTimeout(customizeTrixToolbar, 0);
  }

  // v1.1.9 — Toolbar customization (original ASF / RTE parity).
  // Removes Trix's file-tools group and appends "Image" (MEDIA
  // picker) + "Upload" (direct Uploadcare) buttons to the text-tools
  // group, so they sit on the same row as the bullet / number list
  // icons. Idempotent — bails if already injected or toolbar not
  // yet populated.
  function customizeTrixToolbar() {
    var toolbar = qs(S.overlay, '#asf-trix-toolbar');
    if (!toolbar) return;
    if (toolbar.querySelector('.asf-img-insert-btn')) return;     // already done
    var textGroup = toolbar.querySelector('.trix-button-group--text-tools');
    if (!textGroup) return;                                       // not populated yet

    // Drop Trix's native file-tools group (we provide our own insertion)
    var fileTools = toolbar.querySelector('.trix-button-group--file-tools');
    if (fileTools) fileTools.remove();

    // v1.3.1 — H2/H3 buttons in the block-tools group (Trix's default group
    // already has Heading = H1). data-trix-attribute wires the toggle + the
    // active-state highlight, so the operator can SEE/SET the heading level.
    var blockGroup = toolbar.querySelector('.trix-button-group--block-tools');
    if (blockGroup && !blockGroup.querySelector('[data-trix-attribute="heading2"]')) {
      var mkHead = function (attr, label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'trix-button asf-trix-head-btn';
        b.setAttribute('data-trix-attribute', attr);
        b.title = label;
        b.textContent = label;
        b.tabIndex = -1;
        return b;
      };
      var h3Btn = mkHead('heading3', 'H3');
      var h2Btn = mkHead('heading2', 'H2');
      var firstBlock = blockGroup.firstChild;
      blockGroup.insertBefore(h3Btn, firstBlock);
      blockGroup.insertBefore(h2Btn, h3Btn);
    }

    // "⊕ Image" — opens the sidebar MEDIA picker in inline mode
    var sep1 = document.createElement('span');
    sep1.className = 'asf-toolbar-sep';
    var imgBtn = document.createElement('button');
    imgBtn.type = 'button';
    imgBtn.className = 'trix-button asf-img-insert-btn';
    imgBtn.title = 'Insert image from MEDIA library';
    imgBtn.tabIndex = -1;
    imgBtn.innerHTML = '<span>\u2295 Image</span>';
    imgBtn.addEventListener('click', function (e) {
      e.preventDefault();
      openSidebarPickerForMode('inline');
    });
    textGroup.appendChild(sep1);
    textGroup.appendChild(imgBtn);

    // "⬆ Upload" — file picker → Uploadcare → insert into body
    var sep2 = document.createElement('span');
    sep2.className = 'asf-toolbar-sep';
    var uploadBtn = document.createElement('button');
    uploadBtn.type = 'button';
    uploadBtn.className = 'trix-button asf-img-upload-btn';
    uploadBtn.title = 'Upload a new image directly into the article body';
    uploadBtn.tabIndex = -1;
    uploadBtn.innerHTML = '<span>\u2191 Upload</span>';
    uploadBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var inp = ensureFileInput();
      inp.setAttribute('data-asf-upload-role', 'interior-image');
      inp.setAttribute('data-asf-upload-target', 'inline-body');
      inp.click();
    });
    textGroup.appendChild(sep2);
    textGroup.appendChild(uploadBtn);

    log('Trix toolbar customized — Image + Upload buttons injected');
  }

  function onTrixChange(e) {
    var el = e && e.target;
    if (!el) return;
    var html = el.innerHTML || '';
    if (!S.article) S.article = {};
    var orig = (S.originalValues && 'bodyHtml' in S.originalValues)
      ? (S.originalValues.bodyHtml || '')
      : '';
    S.article.bodyHtml = html;

    if (html === orig) {
      if (S.dirtyFields) delete S.dirtyFields.bodyHtml;
    } else {
      if (!S.dirtyFields) S.dirtyFields = {};
      S.dirtyFields.bodyHtml = { from: orig, to: html };
    }
    deriveDirtySections();
    refreshFooter();
    refreshDirtyStamp();
    refreshTrixFooter();
  }

  // Targeted refresh of just the Trix footer (char count + dirty
  // marker) without re-rendering the whole editor. Called from
  // onTrixChange so the count updates live.
  function refreshTrixFooter() {
    var wrap = qs(S.overlay, '.asf-trix-wrap');
    if (!wrap) return;
    var counter = qs(wrap, '.asf-trix-charcount');
    if (!counter) return;
    var html  = (S.article && S.article.bodyHtml) || '';
    var len   = stripTags(html).length;
    var max   = 20000;
    counter.textContent = leftText(len, max);   // v1.12.20
    counter.classList.remove('over', 'near');
    if (len > max) counter.classList.add('over');
    else if (len > max * 0.85) counter.classList.add('near');

    // Reflect dirty + over state on the wrap itself.
    if (isDirtyKey('bodyHtml')) wrap.classList.add('dirty');
    else                        wrap.classList.remove('dirty');
    if (len > max)              wrap.classList.add('over');
    else                        wrap.classList.remove('over');
  }

  // T10 — issues banner. Rendered only when validation has flagged
  // problems. Placeholder for v1.2 validation pass — for Chunk 1
  // returns empty (no validation gating beyond Save Draft).
  function renderIssuesBanner() {
    if (!S.issues || !S.issues.length) return '';
    var items = '';
    for (var i = 0; i < S.issues.length; i++) {
      items += '<li>' + esc(S.issues[i]) + '</li>';
    }
    return '' +
      '<div class="asf-issues">' +
        '<div class="asf-issues-hdr">Before you can save:</div>' +
        '<ul class="asf-issues-list">' + items + '</ul>' +
      '</div>';
  }

  // T11 — action bar. Cancel + Save Draft. Save uses the v1.0.x
  // commitSaveDraft / commitCreateArticle paths unchanged.
  function adxRailNote() {   // v1.12.27
    var n = adxMissing().total;
    var dirty = S.mode === 'edit' && Object.keys(S.dirtyFields || {}).length;
    return '<span class="adx-rail-note">' + (n ? n + ' requirement' + (n > 1 ? 's' : '') + ' missing' : 'Ready to ' + (S.mode === 'create' ? 'create' : 'save')) + '</span>' +
      (dirty ? '<button type="button" class="adx-rail-lk" data-asf-action="adx-revert-all">Cancel changes</button>' : '');
  }
  function renderActionBar(rtp) {
    var createLabel = S.assetType === 'realestate' ? 'Create listing ✓'
                    : S.assetType === 'event'      ? 'Create event ✓'
                    : S.assetType === 'ad'         ? 'Create ad ✓'
                    : 'Save draft ✓';
    var saveLabel  = S.saving ? 'Saving…' :
                     (S.mode === 'create' ? createLabel : 'Save changes ✓');
    var saveCls    = 'asf-action-save' + (S.saving ? ' saving' : '');
    return '' +
      '<div class="asf-action-bar">' +
        (S.assetType === 'ad' ? adxRailNote() : '') +   // v1.12.27
        '<button type="button" class="asf-action-cancel" data-asf-action="close-overlay">Cancel</button>' +   // v1.12.18
        (S.assetType === 'event' ? renderEvxReady() : '') +   // v1.12.0
        (canKeepDraft() ? '<button type="button" class="asf-action-cancel" data-asf-action="keep-draft"' + (S.saving || S.keepingDraft ? ' disabled' : '') +
          ' title="Keeps what is filled in, in the Drafts tab. Nothing goes to Webflow.">' + (S.keepingDraft ? 'Keeping\u2026' : 'Keep as draft') + '</button>' : '') +   // v1.12.32 (HC-P-C2-4)
        '<button type="button" class="' + saveCls + '" data-asf-action="save-draft"' +
          (S.saving ? ' disabled' : '') + '>' + esc(saveLabel) + '</button>' +
      '</div>';
  }

  // ─── Sidebar (S1–S8) ──────────────────────────────────────────
  // v1.1.3 — sidebar now branches: inline image picker overlays
  // the section list when open. The .asf-side container itself is
  // unchanged; only its inner content swaps. This keeps layout
  // continuity (same width, same position) per Jeff's spec.
  function renderSide(rtp) {
    if (S.inlinePicker && S.inlinePicker.open) {
      return renderInlinePicker();
    }
    // v1.5.25 — "See raw text" swaps this whole panel in place (not a
    // modal) so the operator can scroll the formatted RTE on the left
    // and the raw uploaded source on the right at the same time.
    if (S.rawTextOpen && S.sourceBodyOriginal) {
      return renderRawSourcePanel();
    }
    // v1.5.27 — "Source metadata" swaps the same right column, so the
    // operator can read the parsed table beside the form it filled.
    if (S.sourceMetaOpen && S.sourceMetadata) {
      return renderSourceMetaPanel();
    }
    // v1.8.0 — the rail carries everything that is not the story, in the
    // order the operator chose. The gallery is no longer here: it renders
    // in the main column, where it has the width.
    return '' +
      renderBundleRail() +     // v1.5.14: bundle images (Main/OG checkboxes + tags)
      renderSideS1ArticleType() +
      renderSideS5References() +     // Classifications: section, product, newsletter section
      renderSideSection('identifiers', 'Print issue',               renderSideS6Identifiers()) +
      renderSideSection('writers',     'Writers',                   renderMainWriters() + renderMainCoWriters()) +
      // v1.10.0 — the zones moved to the main column; credits stay here,
      // beside the writers they belong with.
      renderSideSection('pictures',    'Photo credits',             renderSideS3Credits()) +
      renderSideSection('mediaFlags',  'Video / audio',             renderSideS7VideoAudio()) +
      renderStatusLine(rtp);
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.5.27 · SOURCE METADATA (upload table)
  //  ---------------------------------------------------------------
  //  The html-clean Worker parses the publisher's labelled metadata
  //  table into a flat JSON object and returns it in the
  //  X-Inbxify-Metadata response header. Scenario B writes that JSON
  //  verbatim to MEDIA.source-metadata. Here we parse it, direct-fill
  //  what is unambiguous, and expose EVERYTHING in a glance panel.
  //
  //  Design note (why the panel matters): publisher templates are not
  //  fixed across clients. The Worker's key normalisation is generic
  //  (known labels → camelCase, unknown labels → snake_case), so new
  //  clients WILL introduce labels we have never seen. Rules do the
  //  work; the panel is the safety net. Every parsed pair stays
  //  visible and copyable so a drifted rule is a 5-second correction
  //  rather than a silent wrong value.
  // ═══════════════════════════════════════════════════════════════

  // Human labels for the keys the Worker's normalizeKey() emits.
  // Anything not listed renders title-cased from its raw key, so an
  // unknown label from a new client still displays sensibly.
  var SRC_META_LABELS = {
    contentType: 'Content Type',
    title:       'Title',
    subtitle:    'Subtitle',
    byLine:      'By Line',
    client:      'Client',
    agreement:   'Agreement #',
    wordCount:   'Word Count',
    pullQuote:   'Pull Quote',
    notes:       'Notes'
  };

  // Display order: the fields that drive the form first, then the
  // informational tail. Unknown keys append after, in arrival order.
  var SRC_META_ORDER = [
    'title', 'subtitle', 'byLine', 'client', 'contentType',
    'agreement', 'wordCount', 'pullQuote', 'notes'
  ];

  function parseSourceMetadata(raw) {
    if (!raw) return null;
    var obj = raw;
    if (typeof raw === 'string') {
      try { obj = JSON.parse(raw); }
      catch (e) { warn('parseSourceMetadata: bad JSON sidecar — ' + e.message); return null; }
    }
    if (!obj || typeof obj !== 'object') return null;
    var pairs = [], k;
    // Ordered known keys first…
    for (var i = 0; i < SRC_META_ORDER.length; i++) {
      k = SRC_META_ORDER[i];
      if (obj[k] != null && String(obj[k]).trim()) {
        pairs.push({ key: k, label: SRC_META_LABELS[k] || titleCaseKey(k), value: String(obj[k]).trim() });
      }
    }
    // …then anything else the Worker emitted (unknown client labels).
    for (k in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      if (SRC_META_ORDER.indexOf(k) !== -1) continue;
      if (obj[k] == null || !String(obj[k]).trim()) continue;
      pairs.push({ key: k, label: SRC_META_LABELS[k] || titleCaseKey(k), value: String(obj[k]).trim() });
    }
    if (!pairs.length) return null;
    return { pairs: pairs, map: obj };
  }

  function titleCaseKey(k) {
    return String(k)
      .replace(/[_-]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  // Fold a name for comparison: lowercase, & → and, drop punctuation,
  // collapse whitespace. Used ONLY for customer matching.
  function foldName(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Best-effort Client → CUSTOMERS match. Reuses readCustomers() — the
  // same deduped .customers-wrapper[data-item] source the picker uses,
  // so we inherit its dedupe and never invent a selector.
  // Returns {id,name} on a confident match, else null. A miss writes
  // NOTHING; the panel shows the raw Client text for a manual pick.
  function matchCustomerByName(clientName) {
    var want = String(clientName || '').trim();
    if (!want) return null;
    var list;
    try { list = readCustomers() || []; }
    catch (e) { warn('matchCustomerByName: readCustomers failed — ' + e.message); return null; }
    if (!list.length) return null;
    var i, c;
    // Pass 1 — exact, case-insensitive.
    var wantLc = want.toLowerCase();
    for (i = 0; i < list.length; i++) {
      c = list[i];
      if (String(c.name || '').trim().toLowerCase() === wantLc) return { id: c.id, name: c.name };
    }
    // Pass 2 — normalized (handles "&" vs "and", punctuation, spacing).
    var wantFold = foldName(want);
    if (!wantFold) return null;
    var hit = null, hits = 0;
    for (i = 0; i < list.length; i++) {
      c = list[i];
      if (foldName(c.name) === wantFold) { hit = c; hits++; }
    }
    // Ambiguous folded match → refuse rather than guess wrong.
    if (hits === 1 && hit) return { id: hit.id, name: hit.name };
    return null;
  }

  // Direct-fill the fields whose table labels are unambiguous.
  // Writer/cowriter are deliberately NOT handled here — the By Line
  // cell needs splitting, which ta-generate v1.0.7 does.
  // Only fills EMPTY fields: never clobbers operator input.
  function applySourceMetadata(meta, resolvedFields) {
    if (!meta || !meta.map) return;
    var m = meta.map;
    var tgt = resolvedFields && typeof resolvedFields === 'object' ? resolvedFields : null;
    function put(field, val) {
      if (!val) return;
      if (tgt) { if (!tgt[field]) tgt[field] = val; }
      else if (S.article && !S.article[field]) { S.article[field] = val; }
    }
    // Title / Subtitle — verbatim from their cells, but ONLY when they
    // fit the field's character limit. A publisher's table can carry
    // longer text than the CMS allows (live case: a 78-char subtitle
    // against a 60-char cap). Writing it verbatim would overflow the
    // input's maxlength and truncate mid-word with no signal.
    //
    // Over-limit values are NOT written here. They are parked on the
    // meta object; the AI-assist pass compresses them to fit using only
    // words already present, and writes the result through aiSetField —
    // which badges the field so the shortening is visible.
    var lim = (CFG && CFG.limits) || {};
    var rawTitle = String(m.title || '').trim();
    var rawSub   = String(m.subtitle || '').trim();

    // v1.5.36 — write verbatim regardless of length, then flag. The
    // v1.5.29 behaviour (park it, let the AI compress) is gone: that
    // path produced text the publisher never wrote.
    if (rawTitle) {
      put('name', rawTitle);
      if (lim.title && rawTitle.length > lim.title) {
        meta.overLimit = meta.overLimit || {};
        meta.overLimit.title = rawTitle;
      }
    }
    if (rawSub) {
      put('subtitle', rawSub);
      if (lim.subtitle && rawSub.length > lim.subtitle) {
        meta.overLimit = meta.overLimit || {};
        meta.overLimit.subtitle = rawSub;
      }
    }

    // ── v1.5.52 · By Line → writer / co-writer, direct-filled ──
    // The By Line cell is the author's OWN words in the author's own
    // table, so it is direct-filled here exactly like Title, bypassing
    // aiSetField the same way and staying correctly unbadged.
    //
    // LIVE BUG this closes: writer had NO deterministic path in on the
    // sidecar route. applySourceMetadata handled title/subtitle only,
    // applyTextIdentity reads the document PROSE (and the table rows are
    // stripped from bodyHtml by then), so writerName stayed empty. The
    // model then correctly echoed the table's byline, and aiSetField's
    // verbatim-only gate (HC-021) REFUSED it — because the gate is a
    // blocklist and cannot see that the value came from the author's
    // table. Net effect: the byline was discarded on every upload whose
    // prose carried no inline byline. Same for the photo credit.
    var rawBy = String(m.byLine || '').trim();
    if (rawBy) {
      var byBody = tpAfterPrefix(rawBy, (tpCfg().bylinePrefixes) || []);
      var byParts = splitByline(byBody == null ? rawBy : byBody);
      if (byParts.writer)        put('writerName',    byParts.writer);
      if (byParts.writerTitle)   put('writerTitle',   byParts.writerTitle);
      if (byParts.cowriter)      put('cowriterName',  byParts.cowriter);
      if (byParts.cowriterTitle) put('cowriterTitle', byParts.cowriterTitle);
    }

    // Photo credit — the label varies by publisher ("Photo Credit",
    // "Photographer", "Cover Photo Credit", "Photos"). Matched on the
    // FOLDED key so a new publisher label is a data change, not a code
    // change. "Cover Photo Filename" deliberately does not match.
    var pcVal = '', mk, fk, pv;
    for (mk in m) {
      if (!Object.prototype.hasOwnProperty.call(m, mk)) continue;
      fk = String(mk).toLowerCase().replace(/[^a-z]/g, '');
      if (fk.indexOf('photocredit')  === -1 &&
          fk.indexOf('photographer') === -1 &&
          fk !== 'photos') continue;
      pv = String(m[mk] || '').trim();
      if (pv) { pcVal = pv; break; }
    }
    if (pcVal) {
      var pcBody = tpAfterPrefix(pcVal, (tpCfg().photoPrefixes) || []);
      put('photographer', (pcBody == null ? pcVal : pcBody) || pcVal);
      // Filling the credit turns the credit line ON, same as the AI path.
      if (tgt) { if (!tgt.showPhotoCredits) tgt.showPhotoCredits = true; }
      else if (S.article && !S.article.showPhotoCredits) S.article.showPhotoCredits = true;
    }

    // Content Type → Expert Contributor switch (Webflow expert-contributor).
    var ct = String(m.contentType || '').toLowerCase();
    if (ct.indexOf('expert contributor') !== -1) {
      if (tgt) { tgt.expertContributor = true; }
      else if (S.article) { S.article.expertContributor = true; }
    }

    // Client → customer, best effort. Records the outcome on the meta
    // object so the panel can show matched / unmatched at a glance.
    var client = String(m.client || '').trim();
    if (client) {
      var cust = matchCustomerByName(client);
      if (cust) {
        meta.customerMatch = cust;
        put('customerId',   cust.id);
        put('customerName', cust.name);
      } else {
        meta.customerMatch = null;
        meta.customerMiss  = client;
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.5.35 · TEXT → Title / Writer / Co-writer / Photographer
  //
  //  Deterministic. No engine, no network, no guessing beyond the
  //  shapes declared in CFG.textParse. Runs at prefill, after the
  //  metadata sidecar (which wins) and before AI-assist (which only
  //  ever fills what is still empty).
  //
  //  The document we are reading is the operator's own upload, so
  //  the contract is conservative: promote only what matches a
  //  declared shape in the opening blocks, leave everything else.
  // ═══════════════════════════════════════════════════════════════

  // Block-level nodes we treat as candidate lines, in document order.
  var TP_BLOCK_SEL = 'h1,h2,h3,h4,p,div,li,blockquote';

  function tpCfg() {
    return (CFG && CFG.textParse) || {};
  }

  // Collapse a node's text: strip tags, decode entities via the DOM,
  // normalize NBSP + whitespace. Returns '' for whitespace-only nodes.
  function tpText(node) {
    if (!node) return '';
    var t = node.textContent == null ? '' : String(node.textContent);
    return t.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // Does this line open with one of the declared prefixes? Returns the
  // remainder with the prefix and any leading punctuation removed, or
  // null when nothing matches.
  function tpAfterPrefix(line, prefixes) {
    var low = String(line || '').toLowerCase();
    for (var i = 0; i < (prefixes || []).length; i++) {
      var p = String(prefixes[i]).toLowerCase();
      if (low.indexOf(p) !== 0) continue;
      // Must be followed by a separator, not more word characters —
      // "Bystander recounts…" must not match the "by" prefix.
      var next = low.charAt(p.length);
      if (next && !/[\s:.\-\u2013\u2014]/.test(next)) continue;
      return String(line).slice(p.length).replace(/^[\s:.\-\u2013\u2014]+/, '').trim();
    }
    return null;
  }

  // Split "Jane Doe, Staff Writer" → { name, role }.
  // Split "Jane Doe and John Smith" → two entries.
  // Returns { writer, writerTitle, cowriter, cowriterTitle }.
  function splitByline(raw) {
    var out = { writer: '', writerTitle: '', cowriter: '', cowriterTitle: '' };
    var s = String(raw || '').trim().replace(/[.,;\s]+$/, '');
    if (!s) return out;

    var cfg = tpCfg();
    var coSeps = cfg.coSeparators || [];

    // Two-writer split happens FIRST, so "Jane Doe and John Smith,
    // Staff Writers" gives each their own entry rather than folding
    // the second name into the first one's role.
    var parts = [s], i, idx, lowS = ' ' + s.toLowerCase() + ' ';

    // v1.5.52 — the co-writer search is now bounded to the NAME portion,
    // i.e. everything before the first role separator. Without the bound,
    // "Dr. Jeffrey A. Pammer - Carbon Health & Wellness" split on the
    // " & " inside the COMPANY name and invented a co-writer called
    // "Wellness". Latent since v1.5.35 on the table path; v1.5.52 routes
    // the sidecar byline through here too, so it had to be closed.
    var roleSeps = tpCfg().roleSeparators || [], roleAt = s.length, rAt;
    for (i = 0; i < roleSeps.length; i++) {
      rAt = s.indexOf(roleSeps[i]);
      if (rAt > 0 && rAt < roleAt) roleAt = rAt;
    }

    for (i = 0; i < coSeps.length; i++) {
      idx = lowS.indexOf(String(coSeps[i]).toLowerCase());
      if (idx === -1) continue;
      // -1 corrects for the leading pad space added above.
      var cut = idx - 1;
      if (cut >= roleAt) continue;   // v1.5.52 — separator is inside the role, not the name
      parts = [s.slice(0, cut), s.slice(cut + String(coSeps[i]).length)];
      break;
    }

    var first  = splitNameRole(parts[0]);
    out.writer      = first.name;
    out.writerTitle = first.role;
    if (parts.length > 1) {
      var second = splitNameRole(parts[1]);
      out.cowriter      = second.name;
      out.cowriterTitle = second.role || first.role;
      // A role stated once at the end covers both names.
      if (!out.writerTitle && second.role) out.writerTitle = second.role;
    }
    return out;
  }

  function splitNameRole(chunk) {
    var s = String(chunk || '').trim().replace(/^[,\s]+|[,.;\s]+$/g, '');
    if (!s) return { name: '', role: '' };
    var seps = tpCfg().roleSeparators || [];
    var best = -1, bestLen = 0;
    for (var i = 0; i < seps.length; i++) {
      var at = s.indexOf(seps[i]);
      if (at > 0 && (best === -1 || at < best)) { best = at; bestLen = seps[i].length; }
    }
    if (best === -1) return { name: s, role: '' };
    return {
      name: s.slice(0, best).trim().replace(/[,.;\s]+$/, ''),
      role: s.slice(best + bestLen).trim().replace(/^[,\s]+|[,.;\s]+$/g, '')
    };
  }

  // Is this line disqualified as a title? All-caps slug lines, release
  // boilerplate, etc. — declared in CFG.textParse.skipPatterns.
  function tpIsSkippable(line) {
    var pats = tpCfg().skipPatterns || [];
    for (var i = 0; i < pats.length; i++) {
      var spec = pats[i];
      var src  = (spec && spec.p != null) ? spec.p : spec;
      var flg  = (spec && spec.f != null) ? spec.f : '';
      try { if (new RegExp(src, flg).test(line)) return true; }
      catch (e) { warn('textParse: bad skipPattern ' + src); }
    }
    return false;
  }

  /* v1.5.37 - read the document's own metadata table.
     Shape (Scenario B's DOCX/HTML conditioner emits this verbatim):
       <tr><td>Title:</td><td>Home Inspiration</td></tr>
       <tr><td>Subtitle:</td><td>Turning an aging swing set ...</td></tr>
       <tr><td>By Line:</td><td>By Doug Drohan</td></tr>
     Two cells, label then value. Nothing to infer. If the table says
     the title is X, the title is X.
     Returns { fields, rows:[Node] } or null. */
  function foldLabel(t) {
    return String(t || '').toLowerCase().replace(/[^a-z]/g, '');
  }

  function parseMetaTable(host) {
    var map = (CFG && CFG.metaTableLabels) || {};
    var rows = host.querySelectorAll('tr');
    if (!rows.length) return null;
    var fields = {}, used = [], hits = 0;
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].querySelectorAll('td,th');
      if (cells.length < 2) continue;
      var key = map[foldLabel(tpText(cells[0]))];
      if (!key) continue;
      var val = tpText(cells[1]);
      if (!val) { used.push(rows[i]); continue; }
      if (key === '__byline__') {
        // "By Doug Drohan" - strip the prefix if present, then split.
        var body = tpAfterPrefix(val, (tpCfg().bylinePrefixes) || []);
        var sp = splitByline(body == null ? val : body);
        if (sp.writer) {
          fields.writerName = sp.writer;
          if (sp.writerTitle)   fields.writerTitle   = sp.writerTitle;
          if (sp.cowriter)      fields.cowriterName  = sp.cowriter;
          if (sp.cowriterTitle) fields.cowriterTitle = sp.cowriterTitle;
          hits++;
        }
      } else if (!fields[key]) {
        fields[key] = val;
        hits++;
      }
      used.push(rows[i]);
    }
    return hits ? { fields: fields, rows: used } : null;
  }

  /* Parse the uploaded body HTML for identity fields.
     Returns { fields:{…}, consumed:[Node,…], html:'<cleaned>' } or null
     when nothing was found. `html` is only rebuilt when something was
     consumed AND CFG.textParse.stripPromoted is on. */
  function parseIdentityFromBody(html) {
    var cfg = tpCfg();
    if (!cfg.enabled) return null;
    var src = String(html || '');
    if (!src.trim()) return null;

    var host;
    try {
      host = document.createElement('div');
      host.innerHTML = src;
    } catch (e) {
      warn('parseIdentityFromBody: could not parse body HTML — ' + e.message);
      return null;
    }

    var blocks = [];
    var nodes  = host.querySelectorAll(TP_BLOCK_SEL);
    for (var n = 0; n < nodes.length && blocks.length < (cfg.scanBlocks || 8); n++) {
      // Skip wrappers whose text is just their children's text — we
      // want the innermost line, not the container around it.
      if (nodes[n].querySelector && nodes[n].querySelector(TP_BLOCK_SEL)) continue;
      var txt = tpText(nodes[n]);
      if (!txt) continue;
      blocks.push({ node: nodes[n], text: txt, tag: nodes[n].tagName.toLowerCase() });
    }
    if (!blocks.length) return null;

    var fields   = {};
    var consumed = [];
    var b, i;

    // ── The document's own metadata table wins outright ──
    // It is a declaration, not a hint. Block scanning below only fills
    // what the table did not supply.
    var mt = parseMetaTable(host);
    if (mt) {
      for (var mk in mt.fields) {
        if (Object.prototype.hasOwnProperty.call(mt.fields, mk)) fields[mk] = mt.fields[mk];
      }
      for (i = 0; i < mt.rows.length; i++) consumed.push(mt.rows[i]);
      log('textParse - metadata table supplied', Object.keys(mt.fields));
    }

    // ── Writer / co-writer ──
    for (i = 0; !fields.writerName && i < blocks.length; i++) {
      b = blocks[i];
      var after = tpAfterPrefix(b.text, cfg.bylinePrefixes || []);
      if (after == null || !after) continue;
      var split = splitByline(after);
      if (!split.writer) continue;
      fields.writerName     = split.writer;
      if (split.writerTitle)   fields.writerTitle   = split.writerTitle;
      if (split.cowriter)      fields.cowriterName  = split.cowriter;
      if (split.cowriterTitle) fields.cowriterTitle = split.cowriterTitle;
      consumed.push(b.node);
      b.used = true;
      break;
    }

    // ── Photographer ──
    for (i = 0; i < blocks.length; i++) {
      b = blocks[i];
      if (b.used) continue;
      var pAfter = tpAfterPrefix(b.text, cfg.photoPrefixes || []);
      if (pAfter == null || !pAfter) continue;
      fields.photographer = pAfter.replace(/[.,;\s]+$/, '');
      consumed.push(b.node);
      b.used = true;
      break;
    }

    // ── Title ── heading first, then the first plausible short line.
    var titleBlock = null;
    if (fields.name) titleBlock = null;
    else for (i = 0; i < blocks.length; i++) {
      if (blocks[i].used) continue;
      if (blocks[i].tag === 'h1') { titleBlock = blocks[i]; break; }
    }
    if (!titleBlock && !fields.name) {
      for (i = 0; i < blocks.length; i++) {
        if (blocks[i].used) continue;
        if (blocks[i].tag === 'h2') { titleBlock = blocks[i]; break; }
      }
    }
    if (!titleBlock && !fields.name) {
      // Pass 1 honours the skip rules; pass 2 ignores them. A document
      // whose ONLY candidate is an all-caps headline still gets a title.
      for (var pass = 0; pass < 2 && !titleBlock; pass++) {
        for (i = 0; i < blocks.length; i++) {
          b = blocks[i];
          if (b.used) continue;
          if (b.text.length > (cfg.titleMaxChars || 140)) continue;
          if (tpAfterPrefix(b.text, cfg.bylinePrefixes || []) != null) continue;
          if (tpAfterPrefix(b.text, cfg.photoPrefixes  || []) != null) continue;
          if (pass === 0 && tpIsSkippable(b.text)) continue;
          titleBlock = b;
          break;
        }
      }
    }
    if (titleBlock) {
      fields.name = titleBlock.text;
      consumed.push(titleBlock.node);
      titleBlock.used = true;
    }

    if (!consumed.length) return null;

    var cleaned = null;
    if (cfg.stripPromoted) {
      for (i = 0; i < consumed.length; i++) {
        if (consumed[i].parentNode) consumed[i].parentNode.removeChild(consumed[i]);
      }
      cleaned = host.innerHTML;
    }

    return { fields: fields, consumed: consumed.length, html: cleaned };
  }

  /* Write the parsed values into resolvedFields, EMPTY-ONLY.
     `resolvedFields` already holds anything the metadata sidecar
     direct-filled, so the sidecar wins by construction. Records
     provenance in S.textFilled for the "from text" tag. */
  function applyTextIdentity(bodyHtml, resolvedFields) {
    var res = parseIdentityFromBody(bodyHtml);
    if (!res) return bodyHtml;

    var tgt = resolvedFields && typeof resolvedFields === 'object' ? resolvedFields : {};
    var lim = (CFG && CFG.limits) || {};
    if (!S.textFilled) S.textFilled = {};

    var wrote = [];
    for (var k in res.fields) {
      if (!Object.prototype.hasOwnProperty.call(res.fields, k)) continue;
      var v = String(res.fields[k] || '').trim();
      if (!v) continue;
      // Never clobber the sidecar or an existing article value.
      if (tgt[k]) continue;
      if (S.article && S.article[k]) continue;
      // v1.5.36 — an over-limit value is WRITTEN VERBATIM and flagged,
      // never withheld. Withholding left the field blank, and a blank
      // field is what the engine used to fill with an invented title.
      // The operator trims their own words; nobody else rewrites them.
      var cap = lim[k === 'name' ? 'title' : k];
      if (cap && v.length > cap) {
        if (!S.overLimitFields) S.overLimitFields = {};
        S.overLimitFields[k] = { length: v.length, limit: cap };
        log('textParse: ' + k + ' is ' + v.length + ' chars against a ' + cap +
            '-char limit — written verbatim and flagged for trimming');
      }
      tgt[k] = v;
      S.textFilled[k] = true;
      wrote.push(k);
    }

    if (!wrote.length) return bodyHtml;

    log('textParse — filled ' + wrote.length + ' field(s) from the document text', wrote);

    // Only strip when we actually promoted something into a field.
    if (res.html != null) {
      tgt.bodyHtml = res.html;
      return res.html;
    }
    return bodyHtml;
  }

  // Provenance tag — deterministic parse, so deliberately NOT the AI
  // badge. Reads "where did this come from", not "review me".
  function textFilledTag(field) {
    return (field && S.textFilled && S.textFilled[field])
      ? ' <span class="asf-textfill-tag" title="Read from the uploaded document text">from text</span>'
      : '';
  }

  // v1.5.35 — standing rule: any initiated edit gets a small cancel
  // text link back to the original state. Section Revert covers the
  // sidebar; this covers the individual field, everywhere.
  // v1.11.10 — show or hide a field's cancel link as soon as it changes,
  // without waiting for the next repaint.
  function syncFieldCancel(inputEl, field) {
    var wrap = closestEl(inputEl, '.asf-field');
    var lab = wrap ? qs(wrap, '.asf-field-label') : null;
    if (!lab) return;
    var btn = qs(lab, '.asf-field-cancel');
    if (isDirtyKey(field)) {
      if (!btn) lab.insertAdjacentHTML('beforeend', fieldCancelLink(field));
    } else if (btn) {
      btn.parentNode.removeChild(btn);
    }
  }

  function fieldCancelLink(field) {
    if (!field || !isDirtyKey(field)) return '';
    return ' <button type="button" class="asf-field-cancel"' +
           ' data-asf-action="revert-field"' +
           ' data-asf-field-revert="' + esc(field) + '"' +
           ' title="Revert this field to its opening value">cancel</button>';
  }

  // ─── v1.5.27 · "Source metadata" right-panel swap ───────────────
  // Read-only view of every pair the Worker parsed out of the upload's
  // metadata table. Mirrors renderRawSourcePanel(): same right column,
  // same close affordance. Values are selectable so the operator can
  // copy a value straight into a form field when a rule drifted.
  function renderSourceMetaPanel() {
    var meta = S.sourceMetadata;
    if (!meta || !meta.pairs || !meta.pairs.length) return '';
    var rows = '';
    for (var i = 0; i < meta.pairs.length; i++) {
      var p = meta.pairs[i];
      var isNotes = (p.key === 'notes');
      rows += '' +
        '<div class="asf-meta-row' + (isNotes ? ' is-notes' : '') + '">' +
          '<div class="asf-meta-key">' + esc(p.label) + '</div>' +
          '<div class="asf-meta-val">' + esc(p.value) + '</div>' +
        '</div>';
    }
    // Customer match outcome — explicit, so a miss is obvious.
    var custLine = '';
    if (meta.customerMatch) {
      custLine =
        '<div class="asf-meta-note asf-meta-note--ok">' +
          'Customer matched: ' + esc(meta.customerMatch.name) +
        '</div>';
    } else if (meta.customerMiss) {
      custLine =
        '<div class="asf-meta-note asf-meta-note--warn">' +
          'No customer match for &ldquo;' + esc(meta.customerMiss) + '&rdquo; — pick one manually.' +
        '</div>';
    }
    // v1.5.29 — flag any table value that exceeded the CMS limit and was
    // therefore AI-compressed rather than direct-filled. The full original
    // is right here for comparison / manual correction.
    var overLine = '';
    if (meta.overLimit) {
      var ol = meta.overLimit, bits = [];
      if (ol.title)    bits.push('Title (' + ol.title.length + ' chars)');
      if (ol.subtitle) bits.push('Subtitle (' + ol.subtitle.length + ' chars)');
      if (bits.length) {
        overLine =
          '<div class="asf-meta-note asf-meta-note--warn">' +
            bits.join(' and ') + ' exceeded the field limit. The value was ' +
            'written into the form EXACTLY as submitted &mdash; nothing was ' +
            'rewritten or shortened. Trim it yourself before publishing.' +
          '</div>';
      }
    }
    return '' +
      '<div class="asf-meta-panel">' +
        '<div class="asf-meta-head">' +
          '<span class="asf-meta-title">Source metadata \u00B7 as uploaded</span>' +
          '<button type="button" class="asf-meta-close"' +
            ' data-asf-action="close-source-meta">Close</button>' +
        '</div>' +
        '<div class="asf-meta-body">' +
          custLine +
          overLine +
          rows +
          '<div class="asf-meta-foot">' +
            'Parsed from the document&rsquo;s metadata table. Values are ' +
            'selectable &mdash; copy any value into the form if a field ' +
            'came through wrong.' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ─── v1.5.25 · "See raw text" right-panel swap ─────────────────
  // Read-only view of the text MEDIA's HTML exactly as uploaded. Tags
  // are ESCAPED so they render as visible literal markup (the operator
  // sees <p>, <h2>, etc.), not as formatted output. Occupies the same
  // right column as the Bundle rail so the two scroll independently
  // beside the formatted RTE. Close returns to the normal sidebar.
  // ─── v1.11.8 · Compare with print ─────────────────────────────
  var RR_MODEL = 'claude-opus-4-5';   // HC-P-CFP-12 (the Transcriber's model)
  var RR_WIDTH = 1600;                // HC-P-CFP-12
  var _printSeq = 0;

  function printApiUrl(path) {
    var c = CFG.tenant.cfg() || {};
    if (path === '/article-print' && c.articlePrint) return c.articlePrint;
    if (path === '/sections' && c.sections) return c.sections;                     // v1.11.10
    if (c.planList) return String(c.planList).replace(/\/plans(\?.*)?$/, path);   // HC-P-CFP-11
    return '';
  }

  function lookupPrintSource(articleId) {
    var base = printApiUrl('/article-print');
    if (!base || !articleId) return;
    var seq = ++_printSeq;
    fetch(base + (base.indexOf('?') < 0 ? '?' : '&') + 'articleId=' + encodeURIComponent(articleId), { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (seq !== _printSeq || !S.open) return;
        var it = j && j.ok && Array.isArray(j.items) ? j.items.filter(function (x) { return x && x.pdfUrl; })[0] : null;
        if (!it) return;
        S.printSource = it;
        S.printPage = Number(it.pdfPage) || Number(String(it.page == null ? '' : it.page).split('-')[0]) || 1;   // v1.11.9
        fillPrintIssueSource(seq, it.issueName, 0);   // v1.12.31
        render();
      })
      .catch(function (e) { log('article-print lookup failed (no Compare link)', e && e.message); });
  }

  /* v1.12.31 — an article linked to print with an empty Print source gets the issue's name, as a change.
     Waits for the article to finish loading, so the loaded value is never written over. */
  function fillPrintIssueSource(seq, name, tries) {
    name = String(name || '').trim();
    if (!name || seq !== _printSeq || !S.open || S.mode !== 'edit' || S.assetType !== 'article') return;
    if (!S.hydrated) { if (tries < 60) setTimeout(function () { fillPrintIssueSource(seq, name, tries + 1); }, 500); return; }
    if (!S.article || String(S.article.printIssueSource || '').trim()) return;
    S.article.printIssueSource = name;
    S.dirtyFields.printIssueSource = { from: (S.originalValues && S.originalValues.printIssueSource) || '', to: name };
    deriveDirtySections();
    render();
  }

  /* v1.12.8 — the spread: this page and the next, side by side. */
  function printSpreadOn(n) {
    var mx = Number(S.printSource && S.printSource.issuePages) || 0;
    return !!S.printTwo && (!mx || n < mx);
  }
  function printShown(n) {
    return printSpreadOn(n) ? (S.printSpread && S.printSpread[n]) : (S.printImg && S.printImg[n]);
  }
  function loadPrintPage(n) {
    var ps = S.printSource; if (!ps) return;
    if (printShown(n)) return;
    if (!window.IxPdfPager || typeof window.IxPdfPager.render !== 'function') {
      S.printErr = 'The PDF viewer (ix-pdf-pager) is not loaded on this page.'; render(); return;
    }
    S.printErr = '';
    var seq = _printSeq;
    function live() { return seq === _printSeq && S.open && S.printImg; }
    function one(k) {
      if (S.printImg[k]) return Promise.resolve(S.printImg[k]);
      return window.IxPdfPager.render(ps.pdfUrl, k, 900).then(function (src) { if (live()) S.printImg[k] = src; return src; });
    }
    if (!printSpreadOn(n)) {
      one(n).then(function () { if (live()) render(); }, function (e) {
        if (seq !== _printSeq || !S.open) return;
        S.printErr = 'Could not draw page ' + n + ': ' + ((e && e.message) || e) + '.'; render();
      });
      return;
    }
    if (!window.IxPrintPhoto || typeof window.IxPrintPhoto.stitch !== 'function') {
      S.printErr = 'The spread needs ix-print-photo v1.0.1 on this page.'; render(); return;
    }
    Promise.all([one(n), one(n + 1)])
      .then(function (u) { return window.IxPrintPhoto.stitch(u); })
      .then(function (src) { if (!live()) return; if (!S.printSpread) S.printSpread = {}; S.printSpread[n] = src; render(); },
        function (e) {
          if (seq !== _printSeq || !S.open) return;
          S.printErr = 'Could not draw pages ' + n + ' and ' + (n + 1) + ': ' + ((e && e.message) || e) + '.'; render();
        });
  }

  // Only plain article markup survives into the proposal.
  var RR_KEEP = { P: 1, H2: 1, H3: 1, UL: 1, OL: 1, LI: 1, B: 1, STRONG: 1, I: 1, EM: 1, BLOCKQUOTE: 1, BR: 1 };
  function rrClean(html) {
    if (typeof DOMParser === 'undefined') return String(html || '');
    var doc = new DOMParser().parseFromString('<div id="rr">' + String(html || '') + '</div>', 'text/html');
    var root = doc.getElementById('rr');
    (function walk(el) {
      Array.prototype.slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType === 3) return;
        if (n.nodeType !== 1) { el.removeChild(n); return; }
        walk(n);
        if (!RR_KEEP[n.tagName]) {
          while (n.firstChild) el.insertBefore(n.firstChild, n);
          el.removeChild(n);
        } else {
          while (n.attributes.length) n.removeAttribute(n.attributes[0].name);
        }
      });
    })(root);
    return root.innerHTML.replace(/<p>(\s|&nbsp;|<br>)*<\/p>/gi, '').replace(/>\s+</g, '><').trim();
  }

  /* v1.12.10 — the Reading rules panel lives in the print panel; every
     render redraws the print panel, so the panel is mounted again. */
  function mountReadingRules() {
    if (!S.printRR || !S.printRR.panel || S.printRR.html) return;
    var rrMount = qs(S.overlay, '.asf-print-rules');
    if (rrMount) S.printRR.panel.mount(rrMount);
  }

  /* v1.12.10 — Re-read through ix-transcribe, with the Reading rules panel. */
  var RR_FIELD_WORDS = { name: 'Title', subtitle: 'Subtitle', writerName: 'Writer', writerTitle: 'Writer title',
                         cowriterName: 'Co-writer', cowriterTitle: 'Co-writer title', teaser: 'Teaser', shortSummary: 'Short summary' };
  function rereadFromPrint() {
    var ps = S.printSource; if (!ps || (S.printRR && (S.printRR.busy || S.printRR.panel))) return;
    var T = window.IxTranscribe;
    if (!T || typeof T.panel !== 'function' || typeof T.readPdf !== 'function') {
      S.printRR = { busy: false, err: 'Nothing was read. The Transcriber engine (ix-transcribe v1.1.0) is not on this page.', html: '' }; render(); return;
    }
    if (!window.IxPdfPager || typeof window.IxPdfPager.render !== 'function') {
      S.printRR = { busy: false, err: 'The PDF viewer (ix-pdf-pager) is not loaded on this page.', html: '' }; render(); return;
    }
    var seq = _printSeq;
    var title = ps.printTitle || S.article.name || '';
    var pnl = T.panel({
      place: 'asf-reread',
      defaults: { kind: 'auto', headers: 'print', fields: 'body' },
      pdf: { url: ps.pdfUrl, pdfPage: ps.pdfPage || S.printPage, page: ps.page, issuePages: ps.issuePages, title: ps.issueName || '' },
      readLabel: 'Read it',
      onClick: function (e) {   // v1.12.11 — "show what was read"
        if (!e.target.closest('[data-asf-rrshow]') || !S.printRR || !S.printRR.partial) return;
        var p = S.printRR.partial;
        S.printRR = { busy: false, err: '', html: p.html, fields: p.fields, truncated: p.truncated, partial: true };
        render();
      },
      onCancel: function () { if (seq === _printSeq && S.open) { S.printRR = { busy: false, err: '', html: '' }; render(); } },
      onRead: function (rules) {
        if (seq !== _printSeq || !S.open) return;
        pnl.busy(true, 'Reading ' + rules.pagesLabel + '\u2026');
        T.readPdf({ url: ps.pdfUrl, pages: rules.pages, rules: rules, focus: title }).then(function (r) {
          if (seq !== _printSeq || !S.open) return;
          var html = rrClean(r.body || '');
          var fields = null;
          if (rules.fields === 'all') {
            var m = { name: r.title, subtitle: r.subtitle, writerName: r.writername, writerTitle: r.writertitle,
                      cowriterName: r.cowritername, cowriterTitle: r.cowritertitle, teaser: r.teaser, shortSummary: r.shortsummary };
            fields = {};
            Object.keys(m).forEach(function (k) { if (m[k]) fields[k] = m[k]; });
            if (!Object.keys(fields).length) fields = null;
          }
          if (r.continues && (stripTags(html).trim() || fields)) {   // v1.12.11: the article goes on past these pages
            var nx = (rules.lastPage || 0) + 1;
            var added = pnl.addPage(nx);
            S.printRR = { busy: false, err: '', html: '', panel: pnl, partial: { html: html, fields: fields, truncated: !!r.truncated } };
            pnl.busy(false);
            pnl.message('The article goes on past ' + esc(rules.pagesLabel) + '. ' +
              (added ? 'The next page is now chosen: check it and click <b>Read it</b> again. ' : 'Choose the page it continues on, then click <b>Read it</b> again. ') +
              'Or <button type="button" class="ixt-link" data-asf-rrshow>show what was read</button>.');
            render();
            return;
          }
          if (!stripTags(html).trim() && !fields) {
            S.printRR = { busy: false, err: 'The article "' + title + '" was not found on ' + rules.pagesLabel + '. Change the pages and read again.', html: '', panel: pnl };
            pnl.busy(false);
          } else {
            S.printRR = { busy: false, err: '', html: html, fields: fields, truncated: !!r.truncated };
          }
          render();
        }).catch(function (e) {
          if (seq !== _printSeq || !S.open) return;
          pnl.busy(false);
          S.printRR = { busy: false, err: 'Could not re-read from print: ' + ((e && e.message) || e) + '. Nothing changed.', html: '', panel: pnl };
          render();
        });
      }
    });
    S.printRR = { busy: false, err: '', html: '', panel: pnl };
    render();
  }

  /* v1.12.7 — a photo from the print page (ix-print-photo). One session
     per open form, made the first time the panel draws. */
  function printPhoto() {
    if (S.printPhoto) return S.printPhoto;
    if (!window.IxPrintPhoto || typeof window.IxPrintPhoto.session !== 'function') return null;
    var seq = _printSeq;
    S.printPhoto = window.IxPrintPhoto.session({
      onChange: function () { if (S.open && seq === _printSeq) render(); },
      cropSource: function () {
        var ps = S.printSource, n = S.printPage;
        if (!ps || !window.IxPdfPager || typeof window.IxPdfPager.render !== 'function') return null;   // falls back to the page on screen
        if (printSpreadOn(n) && window.IxPrintPhoto && window.IxPrintPhoto.stitch) {   // v1.12.8 — both pages, joined
          return Promise.all([window.IxPdfPager.render(ps.pdfUrl, n, RR_WIDTH), window.IxPdfPager.render(ps.pdfUrl, n + 1, RR_WIDTH)])
            .then(function (u) { return window.IxPrintPhoto.stitch(u); });
        }
        return window.IxPdfPager.render(ps.pdfUrl, n, RR_WIDTH);   // HC-P-CFP-12, the Re-read width
      },
      context: function () {
        var ps = S.printSource || {};
        return { title: (S.article && S.article.name) || ps.printTitle || '', issueName: ps.issueName || '', page: ps.page || '' };
      },
      sourceTag: 'ta-asf-v' + VERSION,
      onUsed: function (media) {
        if (!S.open || seq !== _printSeq) return;
        var AF = articleModule();
        var rec = { mediaId: media.mediaId, name: media.name, imageUrl: media.imageUrl, originalFilename: media.originalFilename };
        pageMediaAdd({ mediaId: media.mediaId, name: media.name, imageUrl: media.imageUrl, originalFilename: media.originalFilename,
                       mimeType: 'image/jpeg', sourceChannel: 'ai-generated' });
        if (articleFormActive() && AF && typeof AF.addPrintPhoto === 'function') {
          AF.addPrintPhoto(rec);
        } else {
          registerSessionMedia(rec);
          toast('Generated photo added to Images. Click Main on it to use it, then Save.', 'success');
        }
        if (S.printPhoto) S.printPhoto.reset();
        S.printOpen = false;
        render();
      }
    });
    return S.printPhoto;
  }
  function printPhotoReset() { if (S.printPhoto && S.printPhoto.mode !== 'idle') S.printPhoto.reset(); }

  function renderPrintPanel() {
    var ps = S.printSource || {}, n = S.printPage, mx = Number(ps.issuePages) || 0;
    var spread = printSpreadOn(n);   // v1.12.8
    var img = printShown(n);
    var pp = printPhoto();   // v1.12.7
    var selecting = !!(pp && pp.mode === 'select');
    var rr = S.printRR || {};
    var meta = [ps.issueName, ps.page ? 'printed p.' + ps.page : ''].filter(Boolean).join(' \u00B7 ');
    var page = S.printErr ? '<div class="asf-print-err">' + esc(S.printErr) + '</div>'
      : img ? '<div class="asf-print-pagewrap' + (pp ? pp.pageClass() : '') + '">' +
                '<img class="asf-print-img" src="' + img + '" alt="' + (spread ? 'Print pages ' + n + ' and ' + (n + 1) : 'Print page ' + n) + '"' +
                (selecting ? pp.imgAttrs() : ' data-asf-action="print-full"') + '></div>' +
              (pp ? pp.panelHtml({ fileName: 'print-photo-p' + n + '.jpg', usedNote: 'The generated photo was added to Images.' }) : '')
      : '<div class="asf-print-busy"><span class="asf-print-dots"><i></i><i></i><i></i></span>' + (spread ? 'Drawing pages ' + n + ' and ' + (n + 1) : 'Drawing page ' + n) + '\u2026</div>';
    var rrHtml;
    if (rr.busy) {
      rrHtml = '<div class="asf-print-busy"><span class="asf-print-dots"><i></i><i></i><i></i></span>Reading the article from print\u2026</div>';
    } else if (rr.panel && !rr.html) {   // v1.12.10 — the Reading rules panel
      rrHtml = (rr.err ? '<div class="asf-print-err">' + esc(rr.err) + '</div>' : '') + '<div class="asf-print-rules"></div>';
    } else if (rr.html || rr.fields) {
      rrHtml = (rr.truncated ? '<div class="asf-print-err">The reader ran out of room before the end of the article. The body below stops short: compare it with the print.</div>' : '') +
        (rr.partial === true ? '<div class="asf-print-err">This is only part of the article: it goes on past the pages that were read.</div>' : '') +
        '<div class="asf-print-rr-h">From print \u00B7 not applied yet</div>' +
        '<div class="asf-print-rr">' +   // v1.12.12 — one box: fields, a rule, the body
          (rr.fields ? '<dl class="asf-print-rr-f">' + Object.keys(rr.fields).map(function (k) {
            return '<div><dt>' + esc(RR_FIELD_WORDS[k] || k) + '</dt><dd>' + esc(rr.fields[k]) + '</dd></div>';
          }).join('') + '</dl>' : '') +
          (rr.fields && rr.html ? '<hr class="asf-print-rr-hr">' : '') +
          (rr.html ? (rr.fields ? '<div class="asf-print-rr-bl">Body</div>' : '') + '<div class="asf-print-rr-body">' + rr.html + '</div>' : '') +
        '</div>' +
        '<div class="asf-print-rr-bar"><button type="button" class="ix-btn ix-btn--primary" data-asf-action="print-use">' + (rr.fields ? 'Use these' : 'Use this as the body') + '</button>' +
        '<button type="button" class="ix-revert" data-asf-action="print-discard">Discard</button></div>';
    } else {
      rrHtml = (rr.err ? '<div class="asf-print-err">' + esc(rr.err) + '</div>' : '') +
        '<div class="asf-print-rr-bar"><button type="button" class="ix-btn ix-btn--secondary" data-asf-action="print-reread">Re-read from print</button>' +
        (spread ? '<span class="asf-print-two">Reads both pages of the spread</span>' : '') + '</div>';   // v1.12.8 — the tick moved to the page bar
    }
    return '' +
      '<div class="asf-raw-panel asf-print-panel">' +
        '<div class="asf-raw-head">' +
          '<span class="asf-raw-title">Print' + (meta ? ' \u00B7 ' + esc(meta) : '') + '</span>' +
          '<button type="button" class="asf-raw-close" data-asf-action="close-print">Close</button>' +
        '</div>' +
        '<div class="asf-raw-body">' +
          '<div class="asf-print-nav" style="flex-wrap:wrap">' +   // v1.12.7 — room for the photo button
            '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-asf-action="print-prev"' + (n <= 1 ? ' disabled' : '') + ' aria-label="Previous page">\u2039</button>' +
            '<span class="asf-print-num">' + (spread ? 'PDF pages ' + n + '\u2013' + (n + 1) : 'PDF page ' + n) + (mx ? ' of ' + mx : '') + '</span>' +
            '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-asf-action="print-next"' + (mx && n >= mx ? ' disabled' : '') + ' aria-label="Next page">\u203A</button>' +
            '<button type="button" class="ix-revert asf-print-fullbtn" data-asf-action="print-full">Open full size</button>' +
            '<label class="asf-print-two"><input type="checkbox" data-asf-action="print-two"' + (S.printTwo ? ' checked' : '') + (mx && n >= mx ? ' disabled' : '') + '> Show the spread</label>' +   // v1.12.8
            (img ? (pp ? pp.selectButton({ label: 'Select a photo on the page' })
                       : '<span class="asf-print-err" style="margin:0">Photo tools need ix-print-photo on this page</span>') : '') +   // v1.12.7
          '</div>' +
          page + rrHtml +
        '</div>' +
      '</div>';
  }

  function renderRawSourcePanel() {
    var raw = S.sourceBodyOriginal || '';
    return '' +
      '<div class="asf-raw-panel">' +
        '<div class="asf-raw-head">' +
          '<span class="asf-raw-title">Source \u00B7 as uploaded</span>' +
          '<button type="button" class="asf-raw-close"' +
            ' data-asf-action="close-raw-text">Close</button>' +
        '</div>' +
        '<div class="asf-raw-body">' +
          '<pre class="asf-raw-pre">' + esc(raw) + '</pre>' +
        '</div>' +
      '</div>';
  }

  // ─── v1.5.14 · Bundle-images sidebar rail ──────────────────────
  // Shows every image the article was opened with (S.bundleImageIds),
  // each with a Main / OG checkbox in the upper-right and a persistent
  // role tag once assigned. Inline insertion is NOT here — it happens
  // from inside the Trix body via the toolbar image button (that picker
  // excludes the Main image; OG + others allowed). a1 model: an image is
  // attached to the article only when it's Main, OG, or inserted inline.
  // v1.5.19 — scroll the rail into view and pulse it (focus-rail action
  // + auto-pulse on open when no Main is set). Pulse class lives in the
  // paired v1.5.19 CSS (.asf-rail-pulse keyframes). Re-trigger safe:
  // remove → reflow → add.
  function focusBundleRail(quiet) {
    // v1.5.20 — a collapsed rail auto-expands first so Change → is
    // never a no-op; re-render paints the open state, then pulse.
    // v1.9.2 — quiet mode pulses WITHOUT scrolling. Standing rule: a
    // control must never move the operator's view out from under them,
    // and the on-open nudge is not something they clicked.
    if (S.railCollapsed) { S.railCollapsed = false; render(); }
    var rail = document.getElementById('asf-bundle-rail');
    if (!rail) return;
    if (!quiet) {
      try { rail.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { rail.scrollIntoView(); }
    }
    rail.classList.remove('asf-rail-pulse');
    void rail.offsetWidth;
    rail.classList.add('asf-rail-pulse');
  }

  // v1.9.2 — the v1.5.19 note promised a pulse on open when no Main was
  // set; it was never wired, because until now a Main was always set.
  // Fires once per open, after paint, and never scrolls.
  // v1.10.0 — the strip lives in the main column now, so "Change" just
  // reopens it in place. Pulse only, never scroll.
  function pulseImageStrip() {
    var el = document.getElementById('asf-imgblk');
    if (!el) return;
    el.classList.remove('asf-rail-pulse');
    void el.offsetWidth;
    el.classList.add('asf-rail-pulse');
  }

  function maybePulseRailOnOpen() {
    if (S.railPulsedOnOpen || !needsMainChoice()) return;
    S.railPulsedOnOpen = true;
    setTimeout(pulseImageStrip, 60);   // v1.10.0 — the block, not the tray
  }

  function renderBundleRail() {
    if (S.assetType !== 'article') return '';
    // v1.10.0 — the tray is always present for an article. With no
    // candidates it is the way into the library, not an absence.
    var ids = Array.isArray(S.bundleImageIds) ? S.bundleImageIds : [];
    var all = hydrateAllMedia();
    var byId = {};
    all.forEach(function (m) { if (m.mediaId) byId[m.mediaId] = m; });

    var a = S.article || {};
    var collapsed = !!S.railCollapsed;   // v1.5.20 — chunk (b) collapse
    var owed    = needsMainChoice();
    // v1.10.0 — the tray reports; it assigns nothing. One read of the
    // role map drives every tag and the idle count.
    var roles   = imageRoleMap();
    var fromLib = ids.filter(function (id) {
      return S.libAdded && S.libAdded[id];
    }).length;

    var cards = ids.map(function (id) {
      var m = byId[id];
      if (!m || !m.imageUrl) return '';
      var r  = roles.map[id] || {};
      var isMain = !!r.main;
      var isOg   = !!r.og;
      var fn = m.originalFilename || m.name || id;
      // v1.5.20 — larger thumb (110px, CSS-sized); keep the resize
      // transform proportional.
      var thumbUrl = m.imageUrl + (m.imageUrl.indexOf('ucarecd') !== -1 ? '-/resize/220x/-/format/auto/' : '');
      var tags = '';
      if (isMain) tags += '<span class="asf-rail-tag asf-rail-tag--main">MAIN</span>';
      if (isOg)   tags += '<span class="asf-rail-tag asf-rail-tag--og">OG</span>';
      if (r.inline) tags += '<span class="asf-rail-tag asf-rail-tag--inline">IN BODY' +
                            (r.inline > 1 ? ' \u00D7' + r.inline : '') + '</span>';
      // v1.5.20 — chunk (b): image IS the selector. Filename is
      // HOVER-ONLY (overlay in the thumb + title attr); toggles move
      // to a RIGHT column; the always-visible filename row is gone.
      return '' +
        '<div class="asf-rail-card' + (isMain ? ' is-main' : '') + (isOg ? ' is-og' : '') +
             (r.idle ? ' is-idle' : '') + '">' +
          '<div class="asf-rail-thumb" style="background-image:url(\'' + esc(thumbUrl) + '\')"' +
               ' title="' + esc(fn) + '">' +
            '<span class="asf-rail-hoverfn">' + esc(fn) + '</span>' +
          '</div>' +
          '<div class="asf-rail-meta">' +
            '<div class="asf-rail-tags">' + (tags ||
              '<span class="asf-rail-tag asf-rail-tag--none">no role yet</span>') + '</div>' +
          '</div>' +
        '</div>';
    }).join('');

    return '' +
      '<div class="asf-rail' + (collapsed ? ' is-collapsed' : '') +
           (owed ? ' needs-main' : '') + '" id="asf-bundle-rail">' +
        '<div class="asf-rail-head">' +
          '<span class="asf-rail-title">This article\u2019s images</span>' +
          '<span class="asf-rail-count">' + ids.length + '</span>' +
          // v1.10.0 — the cancel link moved to the block that does the
          // assigning. A revert control in a panel that assigns nothing
          // would be pointing at someone else's work.
          // v1.5.35 — in a create-from-bundle article the rail is the ONLY
          // picker, and it had no upload at all. An uploaded file lands
          // here with live Main / OG toggles like any bundle image.
          renderUploadButton('upload-rail', 'interior-image',
                             '\u2B06 Upload image', 'asf-rail-upload') +
          '<button type="button" class="asf-rail-collapse" data-asf-action="rail-collapse"' +
            ' title="' + (collapsed ? 'Expand' : 'Collapse') + ' Bundle images">' +
            (collapsed ? '\u25B8' : '\u25BE') +
          '</button>' +
        '</div>' +
        '<div class="asf-rail-sub">' +
          (!ids.length ? 'nothing on this article yet'
            : fromLib
              ? (ids.length - fromLib) + ' from the bundle \u00B7 ' + fromLib + ' added from the library'
              : 'everything that came in with the bundle') +
        '</div>' +
        // v1.10.0 — the tray reports the open decision. Outside the
        // collapse, so a collapsed tray still shows it.
        (owed && ids.length
          ? '<div class="asf-rail-banner">No main image chosen. ' +
            'Pick one above the body \u2014 nothing is picked for you.</div>'
          : roles.idle.length
            ? '<div class="asf-rail-banner warn">' + roles.idle.length + ' photo' +
              (roles.idle.length === 1 ? ' has' : 's have') + ' no role yet. ' +
              'Each one should be main, social, or in the body.</div>'
            : '') +
        (collapsed ? '' :
          (ids.length
            ? '<div class="asf-rail-list">' + cards + '</div>'
            : '<div class="asf-rail-zero">Add images from the library, or upload one.</div>') +
          '<div class="asf-rail-actions">' +
            '<button type="button" class="asf-rail-add" data-asf-action="lib-open">' +
              'Add from library</button>' +
            '<span class="asf-rail-actions-hint">everything else in MEDIA</span>' +
          '</div>' +
          '<div class="asf-rail-foot">This tray reports; it assigns nothing. ' +
          'Main and OG are picked above the body. Body images come from the ' +
          'editor\u2019s image button, and show here on their own.</div>') +
      '</div>';
  }


  // Sidebar section primitive — emits header with conditional
  // Revert link (only when section dirty) + content slot. Uses
  // existing data-asf-action="cancel-section" contract so the
  // delegated handler + revertSection() pick it up without new
  // event wiring.
  function renderSideSection(sectionId, label, innerHtml) {
    var isDirty = !!(S.dirtySections && S.dirtySections[sectionId]);
    var headCls = 'asf-side-section-head';
    var sectCls = 'asf-side-section' + (isDirty ? ' has-dirty' : '');
    var revert  = isDirty
      ? '<button type="button" class="asf-side-section-cancel"' +
          ' data-asf-action="cancel-section"' +
          ' data-asf-section-id="' + esc(sectionId) + '">Revert</button>'
      : '';
    return '' +
      '<div class="' + sectCls + '" data-asf-side-section="' + esc(sectionId) + '">' +
        '<div class="' + headCls + '">' +
          '<span>' + esc(label) + '</span>' +
          revert +
        '</div>' +
        innerHtml +
      '</div>';
  }

  // S1 — Article type segmented control (no section-revert; this
  // is a render-time toggle on S.articleType, not a tracked field).
  // v1.5.31 — iterates CFG.articleTypes instead of hardcoding the
  // three segments and a literal disabled flag. CFG.articleTypes[].soon
  // is now the ONLY place a type is enabled or gated; previously the
  // literal here silently overrode it.
  var TYPE_SEG_LABELS = { 'standard': 'Std', 'photo-essay': 'Photo', 'video': 'Video' };
  function renderSideS1ArticleType() {
    var t = S.articleType || 'standard';
    var segs = '';
    for (var i = 0; i < CFG.articleTypes.length; i++) {
      var def      = CFG.articleTypes[i];
      var disabled = !!def.soon;
      var label    = TYPE_SEG_LABELS[def.id] || def.label;
      var c = 'asf-type-seg-item' + (t === def.id ? ' on' : '') + (disabled ? ' disabled' : '');
      segs += '<div class="' + c + '"' +
              (disabled ? '' : ' data-asf-action="set-article-type" data-asf-type="' + esc(def.id) + '"') +
              ' title="' + esc(def.label) + (disabled ? ' (coming soon)' : '') + '">' +
              esc(label) +
              '</div>';
    }
    return '' +
      '<div class="asf-side-section">' +
        '<div class="asf-side-section-head"><span>Article type</span></div>' +
        '<div class="asf-type-seg">' + segs + '</div>' +
      '</div>';
  }

  // ─── v1.5.31 · S8 — Photo essay gallery manager ──────────────
  //
  // Ordered thumbnail grid. The array in S.article.galleryMediaIds is
  // the source of truth for ORDER; MEDIA records are resolved out of
  // the DOM at render time so a stale id degrades to a placeholder
  // tile instead of throwing.
  //
  // The hero is a MEMBER of this set, not a slot taken out of it —
  // starring a tile fires setMainImageFromMedia() so every downstream
  // main-image consumer (newsletter tile, card, archives, OG) works
  // with zero special-casing. See header note C.
  function galleryIds() {
    var a = (S.article && S.article.galleryMediaIds) || [];
    return Object.prototype.toString.call(a) === '[object Array]' ? a : [];
  }

  // Always assign a NEW array — never mutate in place. S.originalValues
  // holds the opening reference; mutating it would make the section
  // permanently un-dirty and break Revert.
  function setGalleryIds(next) {
    setFieldValue('galleryMediaIds', next.slice());
  }

  // Starring a gallery tile routes through the SAME setter every other
  // article type uses, so main-image, main-image-media-id and both
  // derived transform URLs populate identically. No parallel
  // main-image path exists for photo essays.
  // v1.5.60 — THE HERO IS POSITION 0. There is no separate hero field.
  // heroMediaId() is the only reader; every writer moves the array.
  function heroMediaId() {
    return galleryIds()[0] || '';
  }

  // v1.5.60 — reconcile the main image to whatever now sits at index 0.
  // Called after EVERY gallery mutation (add / remove / move / star) so
  // main-image, main-image-media-id and both derived transform URLs can
  // never disagree with the array. Empty gallery clears the main image.
  function syncGalleryHero() {
    var id = heroMediaId();
    if (!id) {
      if (S.article) {
        S.article.mainImageMediaId = '';
        S.article.mainImageSrc     = '';
      }
      return true;
    }
    if (S.article && S.article.mainImageMediaId === id) return true;  // already in sync

    var all = hydrateAllMedia();
    var m = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].mediaId === id) { m = all[i]; break; }
    }
    if (!m) {
      warn('syncGalleryHero: MEDIA not found in DOM', id);
      toast('The first gallery image is no longer in MEDIA', 'error');
      return false;
    }
    return setMainImageFromMedia(m);
  }

  // v1.5.60 — starring promotes to the front. Same setter every other
  // article type uses for the main image, so nothing forks.
  function applyGalleryHero(mediaId) {
    var ids = galleryIds().slice();
    var at  = ids.indexOf(mediaId);
    if (at === -1) {
      warn('applyGalleryHero: id not in gallery', mediaId);
      return false;
    }
    if (at !== 0) {
      ids.splice(at, 1);
      ids.unshift(mediaId);
      setGalleryIds(ids);
    }
    return syncGalleryHero();
  }

  // v1.5.33 — wire form of the gallery: order preserved, hero removed.
  // The UI keeps showing the hero (galleryIds) — this is the payload
  // shape only. See header note.
  function galleryPayloadIds() {
    // v1.5.34 — type guard. Route 6 fires on galleryMediaIds existing,
    // not on the photoEssay flag, so a Std article must send nothing
    // even if gallery state survives from a type switch.
    if (S.articleType !== 'photo-essay') return [];

    // v1.5.49 — the hero is NOT filtered out any more. Every image the
    // operator picked ships, hero included: pick four, get four. The
    // hero is suppressed on the PAGE instead (al-article-image is
    // hidden for photo essays), which is where the duplicate actually
    // lived. See the v1.5.49 header note.
    return galleryIds();
  }

  // v1.5.34 — seed the gallery from the bundle on first switch into
  // photo-essay. No-op when the gallery already has content.
  function autofillGalleryFromBundle() {
    if (galleryIds().length) return false;
    var ids = Array.isArray(S.bundleImageIds) ? S.bundleImageIds : [];
    if (!ids.length) return false;

    var all  = hydrateAllMedia();
    var byId = {};
    for (var i = 0; i < all.length; i++) {
      if (all[i].mediaId) byId[all[i].mediaId] = all[i];
    }
    // Images only — a bundle text file has no imageUrl and belongs to
    // the RTE body path, not the gallery.
    var picked = [];
    for (var j = 0; j < ids.length && picked.length < CFG.limits.photoEssayImages; j++) {
      var m = byId[ids[j]];
      if (m && m.imageUrl) picked.push(ids[j]);
    }
    if (!picked.length) return false;

    setGalleryIds(picked);

    // v1.5.60 — the rail's auto-assigned Main is promoted to position 0
    // if it made it into the set; otherwise bundle order already put a
    // sensible image first and we just reconcile the main image to it.
    var mainId = (S.article && S.article.mainImageMediaId) || '';
    if (mainId && picked.indexOf(mainId) !== -1) applyGalleryHero(mainId);
    else                                         syncGalleryHero();
    return true;
  }

  function renderSideS8Gallery() {
    var ids   = galleryIds();
    var cap   = CFG.limits.photoEssayImages;
    var heroId = heroMediaId();   // v1.5.60 — always ids[0]
    var all   = hydrateAllMedia();
    var byId  = {};
    for (var i = 0; i < all.length; i++) byId[all[i].mediaId] = all[i];

    var tiles = '';
    for (var j = 0; j < ids.length; j++) {
      var id  = ids[j];
      var m   = byId[id];
      var isHero = (id === heroId);
      var name   = m ? (m.name || m.originalFilename || 'image') : 'Missing MEDIA';
      var thumb  = (m && m.imageUrl) ? faceUrl(m.imageUrl, 640, 640) : '';   // v1.12.42

      tiles +=
        '<div class="asf-gal-tile' + (isHero ? ' is-hero' : '') + (m ? '' : ' is-missing') + '"' +
             ' data-asf-gal-id="' + esc(id) + '" title="' + esc(name) + '">' +
          '<span class="asf-gal-ord">' + (j + 1) + '</span>' +
          (thumb
            ? '<img class="asf-gal-img" src="' + esc(thumb) + '" alt="' + esc(name) + '" loading="lazy">'
            : '<span class="asf-gal-missing">?</span>') +
          '<div class="asf-gal-tools">' +
            '<button type="button" class="asf-gal-btn asf-gal-btn--move"' +
              ' data-asf-action="gallery-move" data-asf-gal-id="' + esc(id) + '"' +
              ' data-asf-gal-dir="-1"' + (j === 0 ? ' disabled' : '') +
              ' title="Move earlier">\u25C0</button>' +
            // v1.5.60 — the star is a pick-one control, not a toggle.
            // There is always exactly one hero (position 1), so the
            // current hero's star is inert rather than un-starrable.
            '<button type="button" class="asf-gal-btn asf-gal-btn--hero' + (isHero ? ' on' : '') + '"' +
              ' data-asf-action="gallery-set-hero" data-asf-gal-id="' + esc(id) + '"' +
              // NOT the `disabled` attribute: ta-asf CSS v1.5.29 sets
              // .asf-gal-btn[disabled] { opacity:0.3 }, which would fade
              // the gold hero star to a THIRD of the others — the exact
              // inverse of what the star means. aria-disabled carries no
              // default styling, so .asf-gal-btn--hero.on { color:gold }
              // survives untouched and no CSS bump is needed. The click
              // handler already no-ops on the current hero.
              (isHero ? ' aria-disabled="true" style="cursor:default"' : '') +
              ' title="' + (isHero
                ? 'Hero \u2014 runs in the newsletter and as the social image'
                : 'Make this the hero (moves it to position 1)') + '">' +
              (isHero ? '\u2605' : '\u2606') +
            '</button>' +
            '<button type="button" class="asf-gal-btn asf-gal-btn--move"' +
              ' data-asf-action="gallery-move" data-asf-gal-id="' + esc(id) + '"' +
              ' data-asf-gal-dir="1"' + (j === ids.length - 1 ? ' disabled' : '') +
              ' title="Move later">\u25B6</button>' +
            '<button type="button" class="asf-gal-btn asf-gal-btn--rm"' +
              ' data-asf-action="gallery-remove" data-asf-gal-id="' + esc(id) + '"' +
              ' title="Remove from gallery">\u2715</button>' +
          '</div>' +
          (isHero ? '<span class="asf-gal-herotag">HERO</span>' : '') +
        '</div>';
    }

    var atCap = ids.length >= cap;
    var heroWarn = (ids.length && !heroId)
      ? '<div class="asf-gal-warn">No hero picked \u2014 star one image. It becomes the ' +
        'main image for the newsletter tile, article card and social share.</div>'
      : '';

    return '' +
      '<div class="asf-gal">' +
        '<div class="asf-gal-bar">' +
          '<span class="asf-gal-count' + (atCap ? ' at-cap' : '') + '">' +
            ids.length + ' / ' + cap +
          '</span>' +
          '<button type="button" class="asf-gal-add"' +
            ' data-asf-action="gallery-add"' + (atCap ? ' disabled' : '') + '>' +
            (atCap ? 'Gallery full' : '\uFF0B Add images') +
          '</button>' +
        '</div>' +
        (ids.length
          ? '<div class="asf-gal-grid">' + tiles + '</div>'
          : '<div class="asf-gal-empty">No images yet. \uFF0B Add images opens the ' +
            'MEDIA picker in multi-select.</div>') +
        heroWarn +
      '</div>';
  }

  // S2 — Scheduling: tentative newsletter (existing dropdown
  // machinery in renderAssignmentTile) + revenue type.
  // v1.8.1 — the revenue control, now live and offering the CMS's own
  // options. Ids come from TA_CONFIG.optionIds.revenueType so a changed
  // option is a config edit. Rendered inside Classifications, above
  // Customer; renderSideS2Scheduling is kept as a thin wrapper so any
  // caller that still asks for it gets nothing rather than an error.
  function renderRevenueTypeField() {
    var t   = window.TA_CONFIG || {};
    var ids = (t.optionIds && t.optionIds.revenueType) || {};
    var rev = curValRead('revenueType') || '';
    var opts = [{ value: '', label: '— none —' }];
    if (ids.paidArticle) opts.push({ value: ids.paidArticle, label: 'Paid Article' });
    if (ids.paidAd)      opts.push({ value: ids.paidAd,      label: 'Paid Ad' });
    if (ids.sponsorable) opts.push({ value: ids.sponsorable, label: 'Sponsorable' });

    // A value already on the record that is not one of the three — the
    // sixteen articles carrying a section name — is shown as-is rather
    // than silently swapped for blank. The operator can see it and fix it.
    var known = opts.some(function (o) { return o.value === rev; });
    if (rev && !known) opts.push({ value: rev, label: rev + '  (not a revenue type)' });

    var html = '';
    for (var i = 0; i < opts.length; i++) {
      html += '<option value="' + esc(opts[i].value) + '"' +
              (rev === opts[i].value ? ' selected' : '') + '>' +
              esc(opts[i].label) + '</option>';
    }
    var dirty = isDirtyKey('revenueType') ? ' dirty' : '';
    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">Revenue type</label>' +
        '<select class="asf-select' + dirty + '" data-asf-field="revenueType">' +
          html +
        '</select>' +
      '</div>';
  }

  // v1.8.1 — Scheduling is empty now that revenue type lives in
  // Classifications. Kept as a no-op so nothing that calls it breaks.
  function renderSideS2Scheduling() { return ''; }

  // v1.5.61 — renderSideNewsletterSelect() REMOVED. See header.

  // S3 — Credits beyond writers
  function renderSideS3Credits() {
    return '' +
      renderField({ field: 'photographer', label: 'Photographer',
                    value: curValRead('photographer') }) +
      renderSwitch({ field: 'showPhotoCredits', label: 'Show photo credits',
                     on: !!curValRead('showPhotoCredits') });
  }

  // S4 — CTA & banner. Banner statement (+ inline N/A) + CTA fields.
  function renderSideS4CtaBanner() {
    var bsV     = curValRead('bannerStatement');
    var bsDirty = isDirtyKey('bannerStatement') ? ' dirty' : '';
    var bsNA    = !!curValRead('bannerStatementNA');
    return '' +
      '<div class="asf-field">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">Banner statement</label>' +
          renderNAToggleInline('bannerStatementNA', bsNA) +
        '</div>' +
        '<input type="text" class="asf-input' + bsDirty + '"' +
          ' data-asf-field="bannerStatement"' +
          ' maxlength="' + (CFG.limits.bannerStatement) + '"' +
          ' value="' + esc(bsV) + '"' +
          (bsNA ? ' disabled' : '') + '>' +
        renderCharCounter('bannerStatement', bsV) +
      '</div>' +
      renderField({ field: 'ctaButton', label: 'Button label', value: curValRead('ctaButton') }) +
      renderField({ field: 'ctaText',   label: 'CTA text',     value: curValRead('ctaText') }) +
      renderField({ field: 'ctaUrl',    label: 'CTA URL',      value: curValRead('ctaUrl'),    mono: true });
  }

  // v1.8.0 — the banner statement, lifted out of the old CTA section.
  // Same control, same N/A toggle, same counter; it simply belongs with
  // the headline rather than with a button label.
  function renderMainBannerStatement() {
    var bsV     = curValRead('bannerStatement');
    var bsDirty = isDirtyKey('bannerStatement') ? ' dirty' : '';
    var bsNA    = !!curValRead('bannerStatementNA');
    return '' +
      '<div class="asf-field asf-main-banner">' +
        '<div class="asf-field-label-row">' +
          '<label class="asf-field-label">Banner statement</label>' +
          renderNAToggleInline('bannerStatementNA', bsNA) +
        '</div>' +
        '<input type="text" class="asf-input' + bsDirty + '"' +
          ' data-asf-field="bannerStatement"' +
          ' maxlength="' + (CFG.limits.bannerStatement) + '"' +
          ' value="' + esc(bsV) + '"' +
          (bsNA ? ' disabled' : '') + '>' +
        renderCharCounter('bannerStatement', bsV) +
      '</div>';
  }

  // S5 — References. No section-revert (refs write directly to
  // S.article via the picker). Wrapped in its own .asf-side-section
  // for visual consistency with the other sidebar groups.
  function renderSideS5References() {
    var a = S.article || {};
    return '' +
      '<div class="asf-side-section">' +
        '<div class="asf-side-section-head"><span>Classifications</span></div>' +
        renderUnlockedRef('Section',       a.sectionName,    'section') +
        renderRevenueTypeField() +
        renderUnlockedRef('Customer',      a.customerName,   'customer') +
        renderUnlockedRef('Product',       a.productName,    'product') +
        renderUnlockedRef('Newsletter Section', a.mnlsName || '', 'mnls') +
      '</div>';
  }

  // S6 — Identifiers
  function renderSideS6Identifiers() {
    return renderField({
      field: 'printIssueSource',
      label: 'Print issue source',
      value: curValRead('printIssueSource')
    });
  }

  // S7 — Video / audio URLs. Article-type-gated in a later pass;
  // for Chunk 1 they always render.
  function renderSideS7VideoAudio() {
    return '' +
      renderField({ field: 'videoUrl', label: 'Video URL', value: curValRead('videoUrl'), mono: true }) +
      renderField({ field: 'audioUrl', label: 'Audio URL', value: curValRead('audioUrl'), mono: true });
  }

  // S8 — Status line. Reuses computeRTP for the "X / Y ready" tally.
  function renderStatusLine(rtp) {
    var have = (rtp && typeof rtp.have === 'number') ? rtp.have : 0;
    var need = (rtp && typeof rtp.need === 'number') ? rtp.need : 0;
    var status = (S.article && S.article.status) || 'Draft';
    var countCls = (need > 0 && have >= need) ? ' complete' : '';
    return '' +
      '<div class="asf-status-line">' +
        '<span>Status · ' + esc(status) + '</span>' +
        '<span class="asf-rtp-count' + countCls + '">' + have + ' / ' + need + ' ready</span>' +
      '</div>';
  }

  // ─── v1.1.3 (Chunk 3) — Inline image picker (sidebar swap) ─────

  // Renders the picker that overlays the sections sidebar. Header
  // + tabs + bundle-grouped thumbnails. Filters MEDIA by tab status
  // + (optional) search string. Image insertion routes through
  // insertImageIntoBody() which uses Trix's attachment API.
  // v1.1.5 — header label varies by mode; thumbnail-click branches
  // in the picker-insert-image action handler below.
  function renderInlinePicker() {
    var pk          = S.inlinePicker || { mode: 'inline', tab: 'available', expandedBundles: {}, search: '' };
    var allMedia    = hydrateAllMedia();
    var availHash   = pickMediaStatusHash('available');
    var attachHash  = pickMediaStatusHash('attached');

    // v1.1.5 — lenient mediaType filter. Webflow Option fields can
    // render with varying casing ("image" vs "Image"); MIME-y values
    // ("image/jpeg") also exist in some fixtures. Accept anything
    // containing 'image' case-insensitively. As a final safety net,
    // accept records with no mediaType set but a non-empty imageUrl
    // (a strong signal that it's still an image).
    var imageMedia  = allMedia.filter(function (m) {
      var t = (m.mediaType || '').toLowerCase();
      if (t.indexOf('image') !== -1) return true;
      if (!t && m.imageUrl) return true;
      return false;
    });
    var availItems  = imageMedia.filter(function (m) {
      return statusMatches(m, availHash, 'Available');
    });
    var attachItems = imageMedia.filter(function (m) {
      return statusMatches(m, attachHash, 'Attached');
    });
    var activeItems = pk.tab === 'attached' ? attachItems : availItems;

    // v1.5.14: in INLINE mode, the Main image cannot be used inline (it's
    // the hero, shown separately). The OG image and every other image ARE
    // allowed inline. Filter out only the current Main.
    if (pk.mode === 'inline') {
      var mainId = (S.article && S.article.mainImageMediaId) || '';
      if (mainId) {
        activeItems = activeItems.filter(function (m) { return m.mediaId !== mainId; });
      }
    }

    // v1.1.5 — diagnostic log. Fires on every picker render
    // (open + tab switch + search). Keeps the log short so it
    // doesn't flood console; useful when troubleshooting empty
    // results in a new T-A.
    log('picker · diag · ' + pk.mode + ' mode · ' +
        'total=' + allMedia.length + ' · ' +
        'image-type=' + imageMedia.length + ' · ' +
        'available=' + availItems.length + ' · ' +
        'attached=' + attachItems.length +
        (allMedia[0] ? ' · first item:' : ''),
        allMedia[0] || null);

    // Search filter (applies after the diag log so the counts
    // above reflect the unfiltered totals).
    var searchTerm = (pk.search || '').trim().toLowerCase();
    if (searchTerm) {
      activeItems = activeItems.filter(function (m) {
        var hay = ((m.name || '') + ' ' + (m.originalFilename || '')).toLowerCase();
        return hay.indexOf(searchTerm) !== -1;
      });
    }

    // Group by bundle
    var bundleGroups = groupByBundle(activeItems);

    // v1.1.5 — header text per mode
    var headerLabel;
    var headerIcon;
    var isEvent = S.assetType === 'event';
    switch (pk.mode) {
      case 'main':   headerLabel = isEvent ? 'Pick event image' : 'Pick main image';   headerIcon = '🖼'; break;
      case 'og':     headerLabel = isEvent ? 'Pick social / OG image' : 'Pick OG image';   headerIcon = '🔗'; break;
      case 'gallery': headerLabel = 'Pick photo essay images'; headerIcon = '🖼'; break;
      default:       headerLabel = 'Insert inline image'; headerIcon = '⊕';
    }

    return '' +
      // Header
      '<div class="asf-picker-header" data-asf-picker-mode="' + esc(pk.mode) + '">' +
        '<span class="asf-picker-title">' +
          '<span class="asf-picker-title-icon">' + headerIcon + '</span> ' + esc(headerLabel) +
        '</span>' +
        '<span class="asf-picker-close" data-asf-action="close-inline-picker"' +
              ' title="Close picker (return to sections)">✕</span>' +
      '</div>' +

      // Tabs
      '<div class="asf-picker-tabs">' +
        '<button type="button" class="asf-picker-tab' +
          (pk.tab === 'available' ? ' on' : '') + '"' +
          ' data-asf-action="picker-set-tab" data-asf-picker-tab="available">' +
          'Available · ' + availItems.length +
        '</button>' +
        '<button type="button" class="asf-picker-tab' +
          (pk.tab === 'attached' ? ' on' : '') + '"' +
          ' data-asf-action="picker-set-tab" data-asf-picker-tab="attached">' +
          'Attached · ' + attachItems.length +
        '</button>' +
      '</div>' +

      // Search
      '<div class="asf-picker-search-wrap">' +
        '<input type="text" class="asf-picker-search"' +
          ' data-asf-picker-search="true"' +
          ' value="' + esc(pk.search || '') + '"' +
          ' placeholder="Filter by name or filename…">' +
      '</div>' +

      // Bundle list (scrolling region)
      '<div class="asf-picker-bundles">' +
        renderInlinePickerBundles(bundleGroups, pk) +
      '</div>' +

      // v1.1.9 — size/align controls appear AFTER an image is
      // selected (inline mode only), as a sticky actions panel at
      // the bottom of the picker. NOT shown upfront.
      ((pk.mode === 'inline' && pk.selectedMediaId)
        ? renderPickerSelectedActions(pk, allMedia)
        : '') +

      // v1.5.31 — multi-select confirm bar. Always visible in gallery
      // mode (even at zero picked) so the operator can see the running
      // count against the cap before committing.
      (pk.multi ? renderPickerMultiBar(pk) : '');
  }

  // v1.5.32 — In-place DOM patch for a multi-select toggle.
  //
  // WHY: render() rebuilds panel.innerHTML wholesale, which recreates
  // the picker's scroll container at scrollTop 0. At 40 candidate
  // images that meant every pick threw the operator back to the top.
  // Nothing about a selection toggle needs a re-render — the only
  // things that change are three classes, N badge labels and the
  // confirm bar text.
  //
  // Returns false if the expected nodes aren't found, so the caller
  // can fall back to render() rather than silently no-op.
  function patchMultiSelectDom() {
    if (!S.overlay) return false;
    var wrap = qs(S.overlay, '.asf-picker-thumbs.is-multi');
    if (!wrap) return false;

    var pk     = S.inlinePicker || {};
    var selIds = pk.selectedIds || [];
    var ordOf  = {};
    for (var i = 0; i < selIds.length; i++) ordOf[selIds[i]] = i + 1;

    // Every thumb in every expanded bundle — not just the clicked one.
    // Removing a pick renumbers everything after it.
    var thumbs = S.overlay.querySelectorAll('.asf-picker-thumbs.is-multi .asf-picker-thumb');
    for (var t = 0; t < thumbs.length; t++) {
      var el  = thumbs[t];
      var id  = el.getAttribute('data-asf-media-id');
      var chk = el.querySelector('.asf-picker-chk');
      if (el.className.indexOf('in-gallery') !== -1) continue;   // frozen, already attached
      var ord = id ? ordOf[id] : 0;
      if (ord) {
        if (el.className.indexOf('picked') === -1) el.className += ' picked';
        if (chk) chk.textContent = String(ord);
      } else {
        el.className = el.className.replace(/\s*\bpicked\b/g, '');
        if (chk) chk.textContent = '';
      }
    }

    // Confirm bar — count, headroom, button label + disabled state.
    var picked = selIds.length;
    var cap    = CFG.limits.photoEssayImages;
    var room   = cap - galleryIds().length;
    var cEl = qs(S.overlay, '.asf-picker-multibar-count strong');
    if (cEl) cEl.textContent = String(picked);
    var rEl = qs(S.overlay, '.asf-picker-multibar-room');
    if (rEl) {
      rEl.textContent = room <= 0
        ? 'gallery is full (' + cap + ')'
        : room + ' slot' + (room === 1 ? '' : 's') + ' left';
    }
    var bEl = qs(S.overlay, '.asf-picker-multibar .asf-picker-insert');
    if (bEl) {
      bEl.textContent = picked
        ? 'Add ' + picked + ' image' + (picked === 1 ? '' : 's')
        : 'Add images';
      if (picked) bEl.removeAttribute('disabled');
      else        bEl.setAttribute('disabled', 'disabled');
    }
    return true;
  }

  // v1.5.31 — sticky confirm bar for multi-select (gallery) mode.
  // Shows picked count, remaining headroom against the cap, and the
  // confirm / clear actions. Mirrors the inline-mode actions panel so
  // the two read as one component.
  function renderPickerMultiBar(pk) {
    var picked  = (pk.selectedIds || []).length;
    var already = galleryIds().length;
    var cap     = CFG.limits.photoEssayImages;
    var room    = cap - already;
    var full    = room <= 0;

    return '' +
      '<div class="asf-picker-multibar">' +
        '<div class="asf-picker-multibar-count">' +
          '<strong>' + picked + '</strong> selected' +
          '<span class="asf-picker-multibar-room">' +
            (full
              ? 'gallery is full (' + cap + ')'
              : room + ' slot' + (room === 1 ? '' : 's') + ' left') +
          '</span>' +
        '</div>' +
        '<div class="asf-picker-multibar-acts">' +
          '<button type="button" class="asf-picker-cancel"' +
            ' data-asf-action="picker-clear-multi">Clear</button>' +
          '<button type="button" class="asf-picker-insert"' +
            ' data-asf-action="picker-confirm-gallery"' +
            (picked ? '' : ' disabled') + '>' +
            (picked ? 'Add ' + picked + ' image' + (picked === 1 ? '' : 's') : 'Add images') +
          '</button>' +
        '</div>' +
      '</div>';
  }

  // v1.1.9 — Sticky actions panel shown once an image is selected
  // in inline mode. Holds the selected-image preview + size + align
  // controls + Insert / Cancel. This is the "configure AFTER select"
  // step Jeff asked for.
  function renderPickerSelectedActions(pk, allMedia) {
    var sel = null;
    for (var i = 0; i < allMedia.length; i++) {
      if (allMedia[i].mediaId === pk.selectedMediaId) { sel = allMedia[i]; break; }
    }
    if (!sel) return '';   // selection stale — grid click will reset

    var size   = pk.imgSize  || 'large';
    var align  = pk.imgAlign || 'center';
    var isFull = size === 'full';
    var name   = sel.name || sel.originalFilename || 'image';
    var thumb  = faceUrl(sel.imageUrl, 320, 320);

    var sizeBtns = [['small','33%'],['medium','50%'],['large','75%'],['full','100%']]
      .map(function (pair) {
        var v = pair[0], label = pair[1];
        return '<button type="button" class="asf-picker-size-btn' +
               (size === v ? ' active' : '') + '"' +
               ' data-asf-action="picker-set-img-size"' +
               ' data-asf-img-size="' + v + '">' + label + '</button>';
      }).join('');

    var alignBtns = [['left','\u25C0'],['center','\u25A0'],['right','\u25B6']]
      .map(function (pair) {
        var v = pair[0], icon = pair[1];
        return '<button type="button" class="asf-picker-align-btn' +
               (align === v ? ' active' : '') + '"' +
               ' data-asf-action="picker-set-img-align"' +
               ' data-asf-img-align="' + v + '"' +
               ' title="' + v + '">' + icon + '</button>';
      }).join('');

    var alignDisabled = isFull ? ' style="opacity:0.35;pointer-events:none;"' : '';

    return '' +
      '<div class="asf-picker-selected">' +
        '<div class="asf-picker-selected-head">' +
          '<div class="asf-picker-selected-thumb"' +
               ' style="background-image:url(' + esc(thumb) + ');"></div>' +
          '<div class="asf-picker-selected-name" title="' + esc(name) + '">' + esc(name) + '</div>' +
          '<button type="button" class="asf-picker-selected-cancel"' +
            ' data-asf-action="picker-cancel-selection" title="Deselect">✕</button>' +
        '</div>' +
        '<div class="asf-picker-imgctl">' +
          '<div class="asf-picker-imgctl-group">' +
            '<span class="asf-picker-imgctl-label">Size</span>' +
            '<div class="asf-picker-size-strip">' + sizeBtns + '</div>' +
          '</div>' +
          '<div class="asf-picker-imgctl-group"' + alignDisabled + '>' +
            '<span class="asf-picker-imgctl-label">Align</span>' +
            '<div class="asf-picker-align-strip">' + alignBtns + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="asf-picker-insert-confirm"' +
          ' data-asf-action="picker-confirm-insert">Insert image ✓</button>' +
      '</div>';
  }

  function renderInlinePickerBundles(groups, pk) {
    // groups = [{ id, label, items: [...] }, ..., { id: '__loose__', ... }]
    if (!groups.length || groups.every(function (g) { return !g.items.length; })) {
      return '<div class="asf-picker-empty">' +
        'No ' + (pk.tab === 'attached' ? 'attached' : 'available') +
        ' images match.' +
        (pk.search ? ' Try clearing the filter.' : '') +
      '</div>';
    }

    var html = '';
    for (var i = 0; i < groups.length; i++) {
      var g           = groups[i];
      if (!g.items.length) continue;
      var isLoose     = g.id === '__loose__';
      // Expanded by default; user toggles per-bundle.
      var collapsedKey  = g.id;
      var explicitlySet = pk.expandedBundles &&
                          Object.prototype.hasOwnProperty.call(pk.expandedBundles, collapsedKey);
      var expanded      = explicitlySet ? !!pk.expandedBundles[collapsedKey] : true;

      // Visual divider before the loose tray
      if (isLoose) {
        html += '<div class="asf-picker-loose-divider"></div>';
      }

      html += '<div class="asf-picker-bundle' + (expanded ? '' : ' collapsed') + '">' +
                '<div class="asf-picker-bundle-head"' +
                  ' data-asf-action="picker-toggle-bundle"' +
                  ' data-asf-bundle-id="' + esc(collapsedKey) + '">' +
                  '<span class="asf-picker-bundle-caret">' + (expanded ? '▼' : '▶') + '</span>' +
                  '<span class="asf-picker-bundle-label">' + esc(g.label) + '</span>' +
                  '<span class="asf-picker-bundle-count">' + g.items.length + '</span>' +
                '</div>' +
                (expanded ? renderInlinePickerThumbs(g.items) : '') +
              '</div>';
    }
    return html;
  }

  function renderInlinePickerThumbs(items) {
    var pk       = S.inlinePicker || {};
    var selId    = pk.selectedMediaId || null;
    // v1.5.31 — multi-select support. isMulti is false for every
    // pre-existing mode, so those render byte-identically to v1.5.30.
    var isMulti  = !!pk.multi;
    var selIds   = isMulti ? (pk.selectedIds || []) : [];
    var inGal    = {};
    if (isMulti) {
      var gids = galleryIds();
      for (var g = 0; g < gids.length; g++) inGal[gids[g]] = true;
    }

    var html = '<div class="asf-picker-thumbs' + (isMulti ? ' is-multi' : '') + '">';
    for (var i = 0; i < items.length; i++) {
      var m   = items[i];
      var alt = m.name || m.originalFilename || 'image';
      var src = m.imageUrl;
      if (!src) continue;
      // v1.1.7 — small Uploadcare preview transform so the picker
      // loads fast instead of pulling every MEDIA original.
      var thumbSrc = faceUrl(src, 320, 320);

      if (isMulti) {
        // Already-in-gallery tiles render DISABLED rather than hidden,
        // so the operator can see why a tile won't take instead of
        // hunting for an image that silently isn't in the list.
        var already = !!inGal[m.mediaId];
        var ord     = -1;
        for (var k = 0; k < selIds.length; k++) {
          if (selIds[k] === m.mediaId) { ord = k + 1; break; }
        }
        var picked = ord > 0;
        html += '<div class="asf-picker-thumb' +
                  (picked ? ' picked' : '') +
                  (already ? ' in-gallery' : '') + '"' +
                  (already ? '' : ' data-asf-action="picker-insert-image"' +
                                  ' data-asf-media-id="' + esc(m.mediaId) + '"') +
                  ' title="' + esc(alt) + (already ? ' \u2014 already in gallery' : '') + '">' +
                  '<img src="' + esc(thumbSrc) + '" alt="' + esc(alt) + '" loading="lazy">' +
                  '<span class="asf-picker-chk">' +
                    (already ? '\u2713' : (picked ? ord : '')) +
                  '</span>' +
                  '<span class="asf-picker-thumb-name">' + esc(alt) + '</span>' +
                '</div>';
        continue;
      }

      var isSel = selId && m.mediaId === selId;
      html += '<div class="asf-picker-thumb' + (isSel ? ' selected' : '') + '"' +
                ' data-asf-action="picker-insert-image"' +
                ' data-asf-media-id="' + esc(m.mediaId) + '"' +
                ' title="' + esc(alt) + '">' +
                '<img src="' + esc(thumbSrc) + '" alt="' + esc(alt) + '" loading="lazy">' +
                '<span class="asf-picker-thumb-name">' + esc(alt) + '</span>' +
              '</div>';
    }
    html += '</div>';
    return html;
  }

  // Hydrate every .media-wrapper[data-item] regardless of article
  // association. Same field shape as hydrateMedia, plus bundleId
  // + bundleLabel which the article-scoped hydrate doesn't read.
  function hydrateAllMedia() {
    var wraps = document.querySelectorAll('.media-wrapper[data-item]');
    var items = [];
    // v1.5.35 — session overlay FIRST. Rows Scenario B created during
    // this session exist in Webflow but not in the DOM this page was
    // painted from. Without this, an uploaded image is invisible to the
    // rail, the zones and the picker until a reload.
    // v1.11.13 — page-level rows first are skipped when the DOM or the
    // session already has the same id (dedupe at the end).
    if (Array.isArray(S.sessionMedia) && S.sessionMedia.length) {
      for (var sm = 0; sm < S.sessionMedia.length; sm++) {
        items.push(S.sessionMedia[sm]);
      }
    }
    var pageExtra = PAGE_MEDIA.slice();
    Array.prototype.forEach.call(wraps, function (el) {
      var d = el.dataset || {};
      var createdStr = (d.htmlCreated || '').trim();
      var createdMs  = createdStr ? (new Date(createdStr).getTime() || 0) : 0;
      items.push({
        mediaId:          (d.mediaId || '').trim(),
        name:             (d.mediaName || '').trim(),
        mediaType:        (d.mediaType || '').trim(),
        role:             (d.componentRole || '').trim(),
        status:           (d.status || '').trim(),
        articleId:        (d.articleId || '').trim(),
        customerId:       (d.customerId || '').trim(),
        productId:        (d.productId || '').trim(),
        imageUrl:         (d.imageUrl || '').trim(),
        slug:             (d.slug || '').trim(),
        sourceChannel:    (d.sourceChannel || '').trim(),
        originalFilename: (d.originalFilename || '').trim(),
        mimeType:         (d.mimeType || '').trim(),
        size:             (d.size || '').trim(),
        bundleId:         (d.bundleId || '').trim(),
        bundleLabel:      (d.bundleLabel || '').trim(),
        // v1.11.0 — MEDIA Caption / Alt Text, when the page carries them
        // (data-caption / data-alt-text on .media-wrapper).
        caption:          (d.caption || '').trim(),
        altText:          (d.altText || '').trim(),
        createdStr:       createdStr,
        createdMs:        createdMs
      });
    });
    if (pageExtra.length) {   // v1.11.13 — add page rows the DOM and session lack
      var seen = {};
      items.forEach(function (x) { if (x.mediaId) seen[x.mediaId] = true; });
      pageExtra.forEach(function (x) { if (!seen[x.mediaId]) items.push(x); });
    }
    items.sort(function (a, b) { return b.createdMs - a.createdMs; });
    return items;
  }

  // Pull a MEDIA status option hash from TA_CONFIG. Returns null
  // when TA_CONFIG isn't configured for status hashes — the
  // statusMatches helper then falls back to string comparison.
  function pickMediaStatusHash(key) {
    var t = window.TA_CONFIG;
    if (!t || !t.optionIds || !t.optionIds.mediaStatus) return null;
    return t.optionIds.mediaStatus[key] || null;
  }

  // Match either the option hash OR the display label, so the
  // picker still works in environments where TA_CONFIG hasn't
  // surfaced the hash map yet.
  function statusMatches(m, hash, label) {
    var s = (m.status || '').toLowerCase();
    if (hash && m.status === hash) return true;
    if (label && s === label.toLowerCase()) return true;
    return false;
  }

  // Group an items array by bundleId. Items without bundleId
  // collect into the "__loose__" group rendered last with a
  // divider. Each group is sorted within itself by createdMs
  // (already sorted by hydrateAllMedia, preserved here).
  function groupByBundle(items) {
    var map   = {};
    var order = [];
    var loose = { id: '__loose__', label: 'Loose tray · no bundle', items: [] };
    for (var i = 0; i < items.length; i++) {
      var m = items[i];
      var id = m.bundleId;
      if (!id) { loose.items.push(m); continue; }
      if (!map[id]) {
        map[id] = { id: id, label: m.bundleLabel || ('Bundle · ' + id.slice(0, 8)), items: [] };
        order.push(id);
      }
      map[id].items.push(m);
    }
    var groups = order.map(function (id) { return map[id]; });
    if (loose.items.length) groups.push(loose);
    return groups;
  }

  // Insert the picked MEDIA into the Trix editor at cursor position.
  // v1.1.8 — matches ta-rte v1.1.24 EXACTLY: builds a
  // <figure class="rte-inserted-image"> with data-img-size +
  // data-img-align + inline style, wrapped in a Trix HTML content
  // attachment. This preserves size/alignment (the v1.1.3 plain
  // image attachment lost both). The two editing paths now produce
  // identical body HTML.
  function insertImageIntoBody(media) {
    var trixEl = qs(S.overlay, 'trix-editor.asf-trix-editor, trix-editor.asf2-rte');   // v1.11.0
    if (!trixEl || !trixEl.editor) {
      warn('insertImageIntoBody: Trix editor not found — body may be in popout mode');
      toast('Open the body editor first', 'error');
      return false;
    }
    if (!media || !media.imageUrl) {
      warn('insertImageIntoBody: media missing imageUrl', media);
      return false;
    }

    var size  = (S.inlinePicker && S.inlinePicker.imgSize)  || 'large';
    var align = (S.inlinePicker && S.inlinePicker.imgAlign) || 'center';
    var style = buildFigureInlineStyle(size, align);
    var alt   = media.name || media.originalFilename || 'image';

    // Bare URL — no JS-side transform (matches RTE). Downstream
    // render / conditioning applies component-role transforms.
    // v1.11.2 — except HEIC / HEIF, which browsers other than Safari
    // cannot display: those get CFG.transforms.inlineConvert.
    var srcUrl = media.imageUrl;
    var heic = /image\/hei[cf]/i.test(media.mimeType || '') ||
               /\.hei[cf]$/i.test(media.originalFilename || media.name || '');
    if (heic && isUploadcareUrl(srcUrl)) srcUrl = applyUploadcareTransform(srcUrl, CFG.transforms.inlineConvert);
    var figureHTML =
      '<figure class="rte-inserted-image"' +
        ' data-img-size="' + esc(size) + '"' +
        ' data-img-align="' + esc(align) + '"' +
        ' style="' + esc(style) + '">' +
        '<img src="' + esc(srcUrl) + '"' +
          ' alt="' + esc(alt) + '"' +
          ' data-media-id="' + esc(media.mediaId || '') + '"' +
          ' data-component-role="' + esc(media.role || '') + '">' +
      '</figure>';

    // v1.2.8: restore the cursor captured when the picker opened so the
    // figure inserts at the operator's cursor (Trix collapses its
    // selection on blur / re-render). Offsets map because the body
    // content is unchanged while the picker is open. No-op if unset.
    var savedRange = S.inlinePicker && S.inlinePicker.savedRange;
    if (savedRange && typeof trixEl.editor.setSelectedRange === 'function') {
      try { trixEl.editor.setSelectedRange(savedRange); }
      catch (e) { warn('insertImageIntoBody: could not restore saved range', e); }
    }

    if (typeof window.Trix !== 'undefined' && window.Trix.Attachment) {
      try {
        var attachment = new window.Trix.Attachment({ content: figureHTML });
        trixEl.editor.insertAttachment(attachment);
        log('inserted image (figure attachment) · size=' + size + ' align=' + align,
            { url: media.imageUrl, mediaId: media.mediaId });
        return true;
      } catch (e) {
        warn('insertAttachment(content) failed; falling back to insertHTML', e);
      }
    }
    // Fallback path — insert the figure HTML directly.
    trixEl.editor.insertHTML(figureHTML);
    log('inserted image via insertHTML fallback · size=' + size + ' align=' + align,
        { url: media.imageUrl, mediaId: media.mediaId });
    return true;
  }

  // v1.1.8 — figure inline-style builder. Mirrors ta-rte v1.1.24's
  // buildFigureInlineStyle so output is byte-identical.
  function buildFigureInlineStyle(size, align) {
    var pct  = CFG.imgSizePct[size]   || CFG.imgSizePct.large;
    var algn = CFG.imgAlignCss[align] || CFG.imgAlignCss.center;
    return 'max-width:' + pct + ';' + algn;
  }

  // ─── v1.1.5 — Unified sidebar picker for main + OG image ───────
  //
  // openSidebarPickerForMode: shared entry point for "Pick main image"
  // and "Pick OG image" actions. Flips the same sidebar picker the
  // inline body editor uses, just with a different mode. The picker's
  // header label + thumbnail-click behavior branch on S.inlinePicker.mode.
  function openSidebarPickerForMode(mode) {
    // v1.2.8: capture the live Trix cursor BEFORE re-rendering into
    // picker mode, so an inline insert lands where the operator was
    // typing instead of at the top. main/og don't write into the body,
    // so only inline needs it. Graceful no-op if capture fails.
    var savedRange = null;
    if (mode === 'inline') {
      var tEl = qs(S.overlay, 'trix-editor.asf-trix-editor, trix-editor.asf2-rte');   // v1.11.0
      if (tEl && tEl.editor) {
        try { savedRange = tEl.editor.getSelectedRange(); } catch (e) {}
      }
    }
    // v1.5.31 — 'gallery' is the only multi-select mode.
    var isMulti = (mode === 'gallery');
    if (!S.inlinePicker) {
      S.inlinePicker = { open: true, mode: mode, tab: 'available', expandedBundles: {}, search: '', savedRange: savedRange };
    } else {
      S.inlinePicker.open = true;
      S.inlinePicker.mode = mode;
      S.inlinePicker.tab  = 'available';
      S.inlinePicker.search = '';
      if (mode === 'inline') S.inlinePicker.savedRange = savedRange;
    }
    S.inlinePicker.multi           = isMulti;
    S.inlinePicker.selectedIds     = [];
    S.inlinePicker.selectedMediaId = null;
    render();
  }

  // Set the main image from a picked MEDIA record. Updates the
  // in-overlay preview state (S.article.mainImageSrc + a synthetic
  // S.media entry so findMediaByRole('main-image') resolves), plus
  // mainImageMediaId for the save payload. In create mode the
  // actual CMS attach happens server-side when Scenario 104 is
  // extended to consume mainImageMediaId (HC-16 deferred).
  function setMainImageFromMedia(media) {
    if (!media || !media.imageUrl) {
      warn('setMainImageFromMedia: missing media or imageUrl', media);
      return false;
    }
    if (!S.article) S.article = {};

    // Visual state — RTP + Main image zone both read these
    // v1.3.5: store raw base URL only; Make SetVars own per-surface transforms.
    var rawUrl = stripUcTransforms(media.imageUrl);
    // v1.5.45 — capture the OUTGOING main BEFORE it is overwritten. This is
    // the whole basis for deciding whether the OG image was derived from it.
    var priorMainMediaId = S.article.mainImageMediaId || '';
    S.article.mainImageSrc     = rawUrl;
    S.article.mainImageMediaId = media.mediaId || '';
    // v1.5.20 — TRACKED alt seed (staleness fix). Previously: seed
    // once from media.name, never update — toggling Main across rail
    // images stranded the OLD image's filename as alt. Now: if the
    // current alt is exactly the value we auto-seeded, re-seed from
    // the new image; anything the operator typed is never touched.
    var altWasAuto = !S.article.mainImageAlt ||
                     (S.altSeededFrom && S.article.mainImageAlt === S.altSeededFrom);
    if (altWasAuto && media.name) {
      S.article.mainImageAlt = media.name;
      S.altSeededFrom        = media.name;
    }

    // Synthesize MEDIA entry so findMediaByRole('main-image') works
    // during this session (cleaner than special-casing the renderer).
    var synthetic = Object.assign({}, media, { role: 'main-image' });
    if (!Array.isArray(S.media)) S.media = [];
    S.media = S.media.filter(function (m) { return m.role !== 'main-image'; });
    S.media.push(synthetic);

    // Mark dirty so Save Draft picks up the change. originalValues
    // may not have mainImageSrc snapshotted (it wasn't in CFG.mainFields);
    // initialize a baseline so revert behaves predictably.
    if (!S.dirtyFields) S.dirtyFields = {};
    if (!S.originalValues) S.originalValues = {};
    var prior = S.originalValues.mainImageSrc || '';
    S.dirtyFields.mainImageSrc     = { from: prior, to: rawUrl };
    S.dirtyFields.mainImageMediaId = { from: '', to: media.mediaId || '' };

    // v1.5.45 — OG follows Main when it was DERIVED from it. Derived means
    // either no OG is set, or the OG points at the media row Main is being
    // replaced from (which is exactly what "Use as OG" produces). A separate
    // image chosen via Replace OG / Upload OG can never match the outgoing
    // main, so a deliberate operator choice is preserved.
    var ogMediaId  = S.article.ogImageMediaId || '';
    var ogIsDerived = !ogMediaId ||
                      (!!priorMainMediaId && ogMediaId === priorMainMediaId);
    // v1.11.10 — only articles and listings have an OG that follows the
    // main picture. On an ad the og slot is the sidebar creative, and an
    // event no longer has one.
    if (S.assetType === 'ad' || S.assetType === 'event') ogIsDerived = false;
    if (ogIsDerived) {
      var priorOgSrc = S.originalValues.ogImageSrc || '';
      S.article.ogImageSrc     = rawUrl;
      S.article.ogImageMediaId = media.mediaId || '';
      S.dirtyFields.ogImageSrc     = { from: priorOgSrc, to: rawUrl };
      S.dirtyFields.ogImageMediaId = { from: ogMediaId, to: media.mediaId || '' };
      // keep the synthetic og-image MEDIA entry in step with the new pick
      var synthOg = Object.assign({}, media, { role: 'og-image' });
      S.media = S.media.filter(function (m) { return m.role !== 'og-image'; });
      S.media.push(synthOg);
      log('OG followed Main (derived)', { mediaId: media.mediaId });
    }

    deriveDirtySections();
    log('main image set via sidebar picker', { mediaId: media.mediaId, url: rawUrl });
    return true;
  }

  // Set the OG image from a picked MEDIA record. Same shape as
  // setMainImageFromMedia but writes ogImageSrc / ogImageMediaId.
  function setOgImageFromMedia(media) {
    if (!media || !media.imageUrl) {
      warn('setOgImageFromMedia: missing media or imageUrl', media);
      return false;
    }
    if (!S.article) S.article = {};

    // v1.3.5: store raw base URL only; Make SetVars own per-surface transforms.
    var rawOg = stripUcTransforms(media.imageUrl);
    S.article.ogImageSrc     = rawOg;
    S.article.ogImageMediaId = media.mediaId || '';

    var synthetic = Object.assign({}, media, { role: 'og-image' });
    if (!Array.isArray(S.media)) S.media = [];
    S.media = S.media.filter(function (m) { return m.role !== 'og-image'; });
    S.media.push(synthetic);

    if (!S.dirtyFields) S.dirtyFields = {};
    if (!S.originalValues) S.originalValues = {};
    var priorOg = S.originalValues.ogImageSrc || '';
    S.dirtyFields.ogImageSrc     = { from: priorOg, to: rawOg };
    S.dirtyFields.ogImageMediaId = { from: '', to: media.mediaId || '' };

    deriveDirtySections();
    log('OG image set via sidebar picker', { mediaId: media.mediaId, url: rawOg });
    return true;
  }

  // v1.3.12 — Set the Splash image from a picked MEDIA record. Mirrors
  // setMain/Og but writes to dedicated splashImageSrc / splashImageMediaId.
  function setSplashImageFromMedia(media) {
    if (!media || !media.imageUrl) {
      warn('setSplashImageFromMedia: missing media or imageUrl', media);
      return false;
    }
    if (!S.article) S.article = {};

    var rawSp = stripUcTransforms(media.imageUrl);
    S.article.splashImageSrc     = rawSp;
    S.article.splashImageMediaId = media.mediaId || '';
    if (!S.article.splashImageAlt && media.name) {
      S.article.splashImageAlt = media.name;
    }

    var synthetic = Object.assign({}, media, { role: 'splash-image' });
    if (!Array.isArray(S.media)) S.media = [];
    S.media = S.media.filter(function (m) { return m.role !== 'splash-image'; });
    S.media.push(synthetic);

    if (!S.dirtyFields) S.dirtyFields = {};
    if (!S.originalValues) S.originalValues = {};
    var priorSp = S.originalValues.splashImageSrc || '';
    S.dirtyFields.splashImageSrc     = { from: priorSp, to: rawSp };
    S.dirtyFields.splashImageMediaId = { from: '', to: media.mediaId || '' };

    deriveDirtySections();
    log('Splash image set via sidebar picker', { mediaId: media.mediaId, url: rawSp });
    return true;
  }

  // ─── Helpers used by v1.1.0 renderers ──────────────────────────

  // Subtle inline N/A toggle pill. Uses existing data-asf-switch
  // contract so handleSwitch() catches it via delegated click —
  // no new event wiring needed.
  function renderNAToggleInline(field, on, labelText) {
    var label = labelText || 'N/A';
    var cls   = 'asf-na-toggle' + (on ? ' on' : '');
    return '<button type="button" class="' + cls + '"' +
           ' data-asf-switch="' + esc(field) + '"' +
           ' title="Toggle ' + esc(label) + '">' +
           '<span class="asf-na-box"></span>' + esc(label) +
           '</button>';
  }

  // Same precedence as commitCreateArticle's curVal: dirtyFields
  // wins, then S.article. Read-only (no writes here).
  function curValRead(k) {
    if (S.dirtyFields && Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) {
      return dirtyTo(k);
    }
    return (S.article && k in S.article) ? S.article[k] : '';
  }

  // v1.3.6: module-scope curVal. It was previously defined ONLY inside
  // commitCreateArticle, so commitCreateRE / commitCreateEV / commitCreateADS
  // threw "curVal is not defined" at their first validation line and never
  // POSTed to Scenario 104 — i.e. non-article ASFs never triggered Make.
  // Same impl as the article-local copy (returns undefined for a missing key).
  function curVal(k) {
    if (S.dirtyFields && Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) {
      return dirtyTo(k);
    }
    return S.article ? S.article[k] : undefined;
  }

  function isDirtyKey(k) {
    return !!(S.dirtyFields && Object.prototype.hasOwnProperty.call(S.dirtyFields, k));
  }

  // ───────────────────────────────────────────────────────────────
  //  RENDER · Topbar (LEGACY — kept as dead code, pruned in Chunk 4)
  // ───────────────────────────────────────────────────────────────

  // Display-only ref pill WITHOUT the diamond marker or lock icon. Renders
  // as a clickable styled input — clicking opens the CMS-ref picker for
  // that ref type (v1.0.4). Until Scenario G's updateArticleRef route
  // is built, the picker confirms with a payload-logged toast.
  // ─── v1.0.x legacy renderers removed in v1.1.4 Chunk 4 ──────────
  //   renderTopbar, renderTitleBar, renderReadinessTile,
  //   renderAssignmentTile, renderRTPPanel/Item/ImagePips/Pip,
  //   renderRow01, renderRowHeader, renderReadonlyInput, renderRow02,
  //   renderMetaSection, renderSectionIdentity/Positioning/Narrative/
  //   People/Refs — all replaced by v1.1.0 layout. Git history retains.

  // v1.11.10 — the state key each picker writes, so the picker can show
  // the gold border and cancel like every other field.
  var REF_FIELDS = {
    mnls:       { field: 'mnlsId',       nameField: 'mnlsName' },
    newsletter: { field: 'newsletterId', nameField: 'newsletterName' },
    customer:   { field: 'customerId',   nameField: 'customerName' },
    product:    { field: 'productId',    nameField: 'productName' },
    section:    { field: 'sectionId',    nameField: 'sectionName' }
  };
  function refNameKey(field) {
    for (var t in REF_FIELDS) if (REF_FIELDS.hasOwnProperty(t) && REF_FIELDS[t].field === field) return REF_FIELDS[t].nameField;
    return '';
  }
  function renderUnlockedRef(label, value, refType) {
    var clickable = !!refType;
    var rf = REF_FIELDS[refType] && REF_FIELDS[refType].field;
    var refDirty = !!(rf && isDirtyKey(rf));
    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">' + esc(label) +
          (clickable ? ' <span class="hint">(click to change)</span>' : '') +
          (rf ? fieldCancelLink(rf) : '') +
        '</label>' +
        '<input type="text" class="asf-input readonly' + (clickable ? ' clickable' : '') + (refDirty ? ' dirty' : '') + '"' +
          ' value="' + esc(value) + '" readonly' +
          (clickable ? ' data-asf-action="open-ref-picker" data-asf-ref-type="' + esc(refType) + '"' : '') +
          ' style="cursor:' + (clickable ? 'pointer' : 'default') + ';">' +
      '</div>';
  }

  function renderLockedRef(label, value) {
    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label"><span class="diamond">◆</span> ' + esc(label) + '</label>' +
        '<div class="asf-ref-locked-pill">' +
          '<span class="diamond-marker">◆</span>' +
          esc(value) +
          '<span class="lock-icon">🔒</span>' +
        '</div>' +
      '</div>';
  }

  // Generic text input with optional limit, charcounter, mono, readonly,
  // placeholder, required marker, hint suffix.
  function renderField(o) {
    o = o || {};
    var v = o.value == null ? '' : String(o.value);
    var lim = o.limit || 0;
    var len = v.length;
    var over = lim && len > lim;
    var near = lim && len > Math.floor(lim * 0.85) && !over;

    var cls = 'asf-input';
    if (o.readonly)        cls += ' readonly';
    if (o.mono)            cls += ' url';
    if (over)              cls += ' over';
    // v1.0.17 — apply .dirty at render so prefilled fields show gold
    // border immediately on open. Chunk C input handlers still toggle
    // the class on subsequent user edits; this just covers the
    // initial-render case for create-mode prefill (TD-186).
    if (o.field && S.dirtyFields &&
        Object.prototype.hasOwnProperty.call(S.dirtyFields, o.field)) {
      cls += ' dirty';
    }

    var reqMark  = o.req  ? '<span class="req">*</span>'  : '';
    var hintMark = o.hint ? '<span class="hint">' + esc(o.hint) + '</span>' : '';
    var counter = lim
      ? '<span class="asf-charcount' +
          (over ? ' over' : (near ? ' near' : '')) +
        '">' + leftText(len, lim) + '</span>'   // v1.12.20
      : '';

    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">' + esc(o.label) + ' ' + reqMark + ' ' + hintMark + autoFilledTag(o.field) + textFilledTag(o.field) + aiBadge(o.field) + fieldCancelLink(o.field) + '</label>' +
        '<input type="' + esc(o.type || 'text') + '" class="' + cls + '"' +
          ' data-asf-field="' + esc(o.field) + '"' +
          ' value="' + esc(v) + '"' +
          (o.readonly    ? ' readonly' : '') +
          (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') +
          (lim           ? ' maxlength="' + lim + '" data-asf-lim="' + lim + '"' : '') +   // v1.12.19: the limit itself
        '>' +
        counter +
      '</div>';
  }

  function renderTextarea(o) {
    o = o || {};
    var v = o.value == null ? '' : String(o.value);
    var lim = o.limit || 0;
    var len = v.length;
    var over = lim && len > lim;
    var near = lim && len > Math.floor(lim * 0.85) && !over;

    var reqMark = o.req ? '<span class="req">*</span>' : '';

    // v1.0.5: readonly mode renders the value as an auto-sizing div
    // instead of a clipped textarea. No counter — counter is an
    // editing-mode affordance only.
    if (o.readonly) {
      var emptyCls = v ? '' : ' empty';
      return '' +
        '<div class="asf-field">' +
          '<label class="asf-field-label">' + esc(o.label) + ' ' + reqMark + '</label>' +
          '<div class="asf-textarea-readout' + emptyCls + '" data-asf-field="' + esc(o.field) + '">' +
            (v ? esc(v) : '<span class="asf-readout-placeholder">—</span>') +
          '</div>' +
        '</div>';
    }

    var cls = 'asf-textarea';
    if (o.long) cls += ' long';
    if (over)   cls += ' over';
    // v1.0.17 — apply .dirty at render (see renderField note above).
    if (o.field && S.dirtyFields &&
        Object.prototype.hasOwnProperty.call(S.dirtyFields, o.field)) {
      cls += ' dirty';
    }

    // v1.2.9 — optional target-range counter (o.rangeMin): green in
    // rangeMin..limit, amber under, red over. Non-range callers unchanged.
    var rmin = o.rangeMin || 0;
    var cntCls = over ? 'over'
               : (rmin ? (len >= rmin ? 'inrange' : 'under')
                       : (near ? 'near' : ''));
    var cntLabel = rmin ? (rmin + '–' + lim) : ('' + lim);
    var counter = lim
      ? '<span class="asf-charcount ' + cntCls + '"' +
        ' data-counter-for="' + esc(o.field) + '"' +
        ' data-counter-max="' + lim + '"' +
        ' data-counter-min="' + rmin + '"' +
        ' data-counter-label="' + esc(cntLabel) + '">' + leftText(len, lim) + (rmin ? ' \u00b7 aim ' + cntLabel : '') + '</span>'   // v1.12.20
      : '';

    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">' + esc(o.label) + ' ' + reqMark +
          autoFilledTag(o.field) + textFilledTag(o.field) + aiBadge(o.field) +
          fieldCancelLink(o.field) + '</label>' +
        '<textarea class="' + cls + '" data-asf-field="' + esc(o.field) + '">' + esc(v) + '</textarea>' +
        counter +
      '</div>';
  }

  function renderSwitch(o) {
    var on = !!o.on;
    var rowCls = 'asf-switch-row' + (on ? ' on' : '');
    var swCls  = 'asf-switch'     + (on ? ' on' : '');
    // v1.0.17 — apply .dirty at render so prefilled switches show
    // gold-soft bg immediately on open (TD-186).
    if (o.field && S.dirtyFields &&
        Object.prototype.hasOwnProperty.call(S.dirtyFields, o.field)) {
      rowCls += ' dirty';
    }
    // v1.11.5 — optional top label, and the field cancel link
    // (standing rule: every edit gets a cancel back to the original).
    return '' +
      '<div class="asf-field">' +
        '<label class="asf-field-label">' + (o.topLabel ? esc(o.topLabel) : '&nbsp;') +
          fieldCancelLink(o.field) + '</label>' +
        '<div class="' + rowCls + '" data-asf-switch="' + esc(o.field) + '">' +
          '<span class="asf-switch-label">' + esc(o.label) + '</span>' +
          '<div class="' + swCls + '"></div>' +
        '</div>' +
      '</div>';
  }


  // ───────────────────────────────────────────────────────────────
  //  RENDER · Row 03 — Media (two-zone + OG preview)
  // ───────────────────────────────────────────────────────────────

  // ═══════════════════════════════════════════════════════════════
  //  BEHAVIOR · Chunk C
  //
  //  Delegated event handlers, action router, dirty tracking, save
  //  & publish flows, newsletter fetch, sessionStorage restore.
  //
  //  All listeners are attached ONCE in bindAll() on the overlay root;
  //  these functions resolve targets via closestEl() and data-attrs.
  // ═══════════════════════════════════════════════════════════════

  // ── Delegated routers ─────────────────────────────────────────
  // ─── v1.0.x legacy renderers removed in v1.1.4 Chunk 4 ──────────
  //   renderRow03 (replaced by renderMainOgZones), renderMainImageZone,
  //   renderInlineImagesZone (inline images go through Trix picker),
  //   renderOgBlock (replaced by renderOgZoneCompact),
  //   renderRow04 (body extracted; rest moved to sidebar),
  //   renderTechDrawer, renderFooter (replaced by renderActionBar).

  function onDelegatedClick(e) {
    if (!S.open) return;
    if (S.printOpen && S.printPhoto && S.printPhoto.handleClick(e)) return;   // v1.12.7
    if (articleTakes('click', e)) return;   // v1.11.0
    var t = e.target;

    // v1.0.4 — picker card click (highest priority when picker is open)
    if (S.picker.open) {
      var card = closestEl(t, '[data-asf-pick-id]');
      if (card) {
        pickerSelect(card.getAttribute('data-asf-pick-id'));
        return;
      }
      // Backdrop click — only fires if user clicks the dim area outside
      // the modal. The modal itself stops propagation via :not selector
      // on the data-asf-action, but we double-check by ignoring if the
      // click was inside .asf-pick-modal.
      if (closestEl(t, '.asf-pick-modal')) {
        // Allow action handlers (close button, confirm button) to run
        // via the normal action router below.
      } else if (closestEl(t, '.asf-pick-overlay')) {
        pickerClose();
        return;
      }
    }

    // Action takes priority — it's the most specific intent.
    var actionEl = closestEl(t, '[data-asf-action]');
    if (actionEl && !isDisabled(actionEl)) {
      var action = actionEl.getAttribute('data-asf-action');
      handleAction(action, actionEl, e);
      return;
    }

    // Switches (toggle controls) — both renderSwitch divs and the
    // bodyComplete custom button. RTP N/A and Manual rows are <label>
    // wrappers around checkboxes — let the native click → change
    // event handle those so the checkbox state is reliable.
    if (closestEl(t, '.asf-rtp-na, .asf-rtp-manual-toggle')) return;

    var switchEl = closestEl(t, '[data-asf-switch]');
    if (switchEl && !isDisabled(switchEl)) {
      handleSwitch(switchEl.getAttribute('data-asf-switch'), switchEl, e);
      return;
    }

    // Article type segments
    var typeEl = closestEl(t, '[data-asf-type]');
    if (typeEl && !isDisabled(typeEl)) {
      handleTypeChange(typeEl.getAttribute('data-asf-type'));
      return;
    }
  }

  // v1.3.16 — URL conditioner blur handler. On leaving a URL-type field
  // (data-asf-field in URL_FIELDS, or the new-customer 'website' input),
  // normalize the value: bare domain → https://, existing scheme kept,
  // empty left empty. Writes the corrected value back to the DOM and
  // re-runs the normal field-edit path so dirty-state stays accurate.
  function onDelegatedFocusOut(e) {
    if (!S.open) return;
    if (articleTakes('focusout', e)) return;   // v1.11.0
    var t = e.target;
    if (!t || !t.getAttribute) return;
    if (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA') return;
    if (t.readOnly || t.hasAttribute('readonly')) return;

    // Standard form URL fields (data-asf-field)
    var f = t.getAttribute('data-asf-field');
    if (f && URL_FIELDS[f]) {
      var norm = normalizeUrl(t.value);
      if (norm !== t.value) {
        t.value = norm;
        handleFieldEdit(f, t);   // re-run dirty tracking on corrected value
      }
      return;
    }
    // New-customer sub-screen website field (data-asf-newcust='website')
    var nck = t.getAttribute('data-asf-newcust');
    if (nck === 'website') {
      var nv = normalizeUrl(t.value);
      if (nv !== t.value) {
        t.value = nv;
        if (S.newCust) S.newCust.website = nv;
      }
    }
  }

  function onDelegatedInput(e) {
    if (!S.open) return;
    if (articleTakes('input', e)) return;   // v1.11.0
    var t = e.target;
    if (!t || !t.hasAttribute) return;

    // v1.0.4 — picker filter inputs
    if (t.hasAttribute('data-asf-pick-filter')) {
      pickerSetFilter(t.getAttribute('data-asf-pick-filter'), t.value);
      return;
    }

    // v1.10.0 — library modal search. Same re-focus dance as the inline
    // picker below: the render replaces the input, so put the cursor back.
    if (t.hasAttribute('data-asf-lib-search')) {
      libState().q = t.value || '';
      libState().last = null;
      render();
      setTimeout(function () {
        var q = qs(S.overlay, '[data-asf-lib-search]');
        if (q) {
          q.focus();
          try { q.setSelectionRange(q.value.length, q.value.length); } catch (_) {}
        }
      }, 0);
      return;
    }

    // v1.1.3 — inline image picker search input. Updates picker
    // state + re-renders the sidebar so the bundle list filters.
    if (t.hasAttribute('data-asf-picker-search')) {
      if (!S.inlinePicker) return;
      S.inlinePicker.search = t.value || '';
      render();
      // Re-focus the search input + restore cursor after render
      // so typing isn't interrupted by the sidebar rebuild.
      setTimeout(function () {
        var s = qs(S.overlay, '[data-asf-picker-search]');
        if (s) {
          s.focus();
          // Place cursor at end (best we can do across browsers
          // without persisting selection offsets)
          var v = s.value;
          try { s.setSelectionRange(v.length, v.length); } catch (_) {}
        }
      }, 0);
      return;
    }

    // v1.2.7 — new-customer form fields persist to S.newCust without a
    // re-render (keeps focus/cursor); no dirty tracking on this screen.
    if (t.hasAttribute('data-asf-newcust')) {
      var nck = t.getAttribute('data-asf-newcust');
      if (S.newCust) S.newCust[nck] = (t.type === 'checkbox') ? !!t.checked : t.value;
      return;
    }

    if (!t.hasAttribute('data-asf-field')) return;
    // v1.1.0 — accept contenteditable headlines (Title) in addition
    // to native INPUT / TEXTAREA. The handleFieldEdit helper now
    // reads .textContent when the element has contenteditable=true.
    var isCE = t.getAttribute('contenteditable') === 'true' ||
               t.isContentEditable === true;
    if (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA' && !isCE) return;
    if (t.readOnly || t.hasAttribute('readonly')) return;
    var field = t.getAttribute('data-asf-field');
    handleFieldEdit(field, t);
    // v1.3.5 — live char counter for any field in CFG.limits.
    var max = CFG.limits && CFG.limits[field];
    if (max) {
      var counter = document.querySelector('.asf-char-counter[data-counter-for="' + field + '"]');
      if (counter) {
        var len = (t.value == null ? (isCE ? (t.textContent || '') : '') : t.value).length;
        counter.textContent = leftText(len, max);   // v1.12.20
        counter.classList.remove('near', 'at');
        if (len >= max)              counter.classList.add('at');
        else if (len >= max * 0.85)  counter.classList.add('near');
      }
    }

    // v1.5.2 — range-style counter used by renderTextarea (Teaser, Short
    // Summary). Different class (.asf-charcount) + range-aware classes
    // (under / inrange / over). Title uses the .asf-char-counter path above;
    // these textareas were never wired to a live update until now.
    var rc = document.querySelector('.asf-charcount[data-counter-for="' + field + '"]');
    if (rc) {
      var rmax = parseInt(rc.getAttribute('data-counter-max'), 10) || 0;
      var rmin = parseInt(rc.getAttribute('data-counter-min'), 10) || 0;
      var rlabel = rc.getAttribute('data-counter-label') || ('' + rmax);
      var rlen = (t.value == null ? (isCE ? (t.textContent || '') : '') : t.value).length;
      rc.textContent = rmax ? leftText(rlen, rmax) + (rmin ? ' \u00b7 aim ' + rlabel : '') : rlen + ' / ' + rlabel;   // v1.12.20
      rc.classList.remove('under', 'inrange', 'over', 'near');
      if (rmax && rlen > rmax)            rc.classList.add('over');
      else if (rmin && rlen >= rmin)      rc.classList.add('inrange');
      else if (rmin)                      rc.classList.add('under');
      else if (rmax && rlen > rmax * 0.85) rc.classList.add('near');
    }
  }

  function onDelegatedChange(e) {
    if (!S.open) return;
    if (articleTakes('change', e)) return;   // v1.11.0
    var t = e.target;
    if (!t || !t.hasAttribute) return;

    // v1.0.4 — picker filter selects
    if (t.hasAttribute('data-asf-pick-filter')) {
      pickerSetFilter(t.getAttribute('data-asf-pick-filter'), t.value);
      return;
    }

    // v1.2.7 — new-customer Directory group: category cascade
    if (t.hasAttribute('data-asf-newcust-cat')) {
      handleNewCustCategory(t.getAttribute('data-asf-newcust-cat'), t);
      return;
    }
    // v1.2.7 — new-customer hide-from-directory toggle
    if (t.getAttribute && t.getAttribute('data-asf-newcust') === 'hideFromDirectory') {
      if (S.newCust) S.newCust.hideFromDirectory = !!t.checked;
      recomputeDirGate();
      return;
    }
    // v1.2.7 — new-customer select fields (customer type)
    if (t.tagName === 'SELECT' && t.hasAttribute('data-asf-newcust')) {
      if (S.newCust) S.newCust[t.getAttribute('data-asf-newcust')] = t.value;
      return;
    }

    // Newsletter select (and any future native selects)
    if (t.tagName === 'SELECT' && t.hasAttribute('data-asf-field')) {
      handleSelectChange(t.getAttribute('data-asf-field'), t);
      return;
    }

    // RTP N/A checkboxes (T2)
    if (t.tagName === 'INPUT' && t.hasAttribute('data-asf-rtp-na')) {
      handleRTPNAChange(t.getAttribute('data-asf-rtp-na'), !!t.checked);
      return;
    }

    // RTP manual checkboxes (T3)
    if (t.tagName === 'INPUT' && t.hasAttribute('data-asf-rtp-manual')) {
      handleRTPManualChange(t.getAttribute('data-asf-rtp-manual'), !!t.checked);
      return;
    }
  }

  function onDelegatedKeydown(e) {
    if (!S.open) return;
    // Cmd/Ctrl+S → save draft (only when at least one field is dirty
    // and we're not inside the RTE overlay).
    var key = e.key || '';
    // v1.10.0 — Escape closes the library modal before anything else
    // looks at the key. Sits above the bodyEditOpen guard because the
    // modal can be open with the body editor mounted behind it.
    if (key === 'Escape' && S.lib && S.lib.open) {
      e.preventDefault();
      S.lib.open = false; S.lib.sel = {}; S.lib.last = null;
      render();
      return;
    }
    // v1.11.0 — Article form: Cmd/Ctrl-S runs its one Save; Esc closes
    // its image popover before the overlay's own Esc sees it.
    if (articleTakes('keydown', e)) return;
    if (S.bodyEditOpen) return;
    var isSaveCombo = (e.metaKey || e.ctrlKey) && (key === 's' || key === 'S');
    if (isSaveCombo) {
      e.preventDefault();
      if (hasDirty()) commitSaveDraft();
      else toast('Nothing to save', 'info');
    }
  }

  // ── Action router ─────────────────────────────────────────────
  function handleAction(action, el, e) {
    switch (action) {

      // v1.3.0 — AI assist (create-mode Article)
      case 'ai-gen':   aiGenerate({ overwrite:false }); return;
      case 'ai-regen': aiGenerate({ overwrite:true });  return;
      case 'ai-undo':  aiUndoBody();                    return;

      // v1.2.6 — Ad-create customer-first gate
      case 'gate-continue': {
        var gsel = qs(S.overlay, '.asf-gate-select');
        var cid = gsel ? gsel.value : '';
        if (!cid) { toast('Pick an advertiser to continue', 'info'); return; }
        var custs = readCustomers();
        var picked = null;
        for (var gi = 0; gi < custs.length; gi++) {
          if (custs[gi].id === cid) { picked = custs[gi]; break; }
        }
        if (!picked) { toast('That advertiser was not found', 'error'); return; }
        S.article.customerId   = picked.id;
        S.article.customerName = picked.name;
        prefillAdFromCustomer(picked);
        S.adGateOpen = false;
        render();
        return;
      }
      case 'gate-new-customer':            // v1.2.7 · v1.6.0 via newCustOpen
        newCustOpen('ad');
        return;
      case 'picker-new-customer':          // v1.6.0 — article/ad ref picker
        newCustOpen('ref');
        return;
      case 'gate-cancel-new':              // v1.2.7 · v1.6.0 — UX-004 discard
        newCustCancel();
        return;
      case 'newcust-create':               // v1.2.7 — POST createEditCustomer
        commitCreateCustomer();
        return;

      // v1.6.0 — + New category, in situ
      case 'newcat-open': {
        var lvlO = el.getAttribute('data-asf-cat-level');
        if (el.getAttribute('data-blocked') === '1') {
          toast('Pick or create a Major category first', 'error');
          return;
        }
        NEWCAT_OPEN[lvlO] = true;
        repaintNewCatRow(lvlO);
        return;
      }
      case 'newcat-add':
        handleNewCatAdd(el.getAttribute('data-asf-cat-level'));
        return;
      case 'newcat-cancel': {
        var lvlC = el.getAttribute('data-asf-cat-level');
        NEWCAT_OPEN[lvlC] = false;
        repaintNewCatRow(lvlC);
        return;
      }

      // Close overlay (topbar X, footer Cancel)
      // v1.1.0 — sidebar S1 segmented control
      case 'set-article-type':
        // v1.5.48 — was a second, silent type writer: it set
        // S.articleType and re-rendered without touching photoEssay /
        // videoArticle, so the flag never reached the payload. Delegate
        // to the one real writer, which persists both flags through the
        // dirty pipeline and seeds the gallery from the bundle.
        handleTypeChange(el.getAttribute('data-asf-type'));
        return;

      // v1.1.3 (Chunk 3) — inline image picker actions.
      // v1.1.5 — these now serve all three modes (inline body insert,
      // main image pick, OG image pick) via S.inlinePicker.mode.
      case 'open-inline-image-picker':
        if (S.mode !== 'create') {
          // Picker is meaningful only when the body editor is
          // inline (create mode). Edit mode uses the popout body
          // editor which has no insertion point in the sidebar.
          toast('Inline image picker is available in create mode', 'info');
          return;
        }
        openSidebarPickerForMode('inline');
        return;

      case 'event-url-fetch':
        fetchEventFromUrl();
        return;
      case 're-url-fetch':   // v1.12.1
        fetchListingFromUrl();
        return;

      // v1.6.6 — ONE CLICK = CONDITION. Was: set a candidate URL and
      // wait for a separate 'event-condition-image' button, which is
      // the step operators missed and which shipped empty image keys
      // to Scenario 104. That second case is deleted; nothing renders
      // it any more.
      case 'event-pick-image':
        if (!S.autoFill) S.autoFill = {};
        var pickedImg = el.getAttribute('data-asf-image') || '';
        if (!pickedImg) return;
        conditionEventImage(pickedImg);
        return;

      case 'close-inline-picker':
        if (S.inlinePicker) S.inlinePicker.open = false;
        render();
        return;

      case 'picker-set-tab':
        var newTab = el.getAttribute('data-asf-picker-tab');
        if (newTab && S.inlinePicker && S.inlinePicker.tab !== newTab) {
          S.inlinePicker.tab = newTab;
          render();
        }
        return;

      case 'picker-toggle-bundle':
        var bid = el.getAttribute('data-asf-bundle-id');
        if (!bid || !S.inlinePicker) return;
        if (!S.inlinePicker.expandedBundles) S.inlinePicker.expandedBundles = {};
        var explicit = Object.prototype.hasOwnProperty.call(S.inlinePicker.expandedBundles, bid);
        var current  = explicit ? !!S.inlinePicker.expandedBundles[bid] : true;
        S.inlinePicker.expandedBundles[bid] = !current;
        render();
        return;

      // v1.1.8 — inline image size + alignment selection
      case 'picker-set-img-size':
        var newSize = el.getAttribute('data-asf-img-size');
        if (newSize && S.inlinePicker) {
          S.inlinePicker.imgSize = newSize;
          // Selecting full disables align; reset to center so the
          // saved value is sane if they later pick a non-full size.
          if (newSize === 'full') S.inlinePicker.imgAlign = 'center';
          render();
        }
        return;

      case 'picker-set-img-align':
        var newAlign = el.getAttribute('data-asf-img-align');
        if (newAlign && S.inlinePicker && S.inlinePicker.imgSize !== 'full') {
          S.inlinePicker.imgAlign = newAlign;
          render();
        }
        return;

      // v1.1.9 — click behavior branches by mode:
      //   inline → SELECT (stage) the image; size/align + Insert
      //            actions panel appears. picker-confirm-insert
      //            does the actual insertion.
      //   main/og → attach immediately (no size/align to configure).
      case 'picker-insert-image':
        var mediaId = el.getAttribute('data-asf-media-id');
        if (!mediaId) return;
        var pmMode = (S.inlinePicker && S.inlinePicker.mode) || 'inline';

        // v1.5.31 — multi-select branch. Guarded on .multi so no
        // pre-existing mode can reach it. Toggles membership and
        // enforces the cap against what is ALREADY in the gallery
        // plus what is staged, so the operator can never confirm an
        // over-cap batch.
        if (S.inlinePicker && S.inlinePicker.multi) {
          var msIds = (S.inlinePicker.selectedIds || []).slice();
          var msAt  = msIds.indexOf(mediaId);
          if (msAt !== -1) {
            msIds.splice(msAt, 1);
          } else {
            var msCap  = CFG.limits.photoEssayImages;
            var msRoom = msCap - galleryIds().length;
            if (msIds.length >= msRoom) {
              toast('Gallery cap is ' + msCap + ' images \u2014 ' +
                    (msRoom > 0 ? 'only ' + msRoom + ' slot' + (msRoom === 1 ? '' : 's') + ' left'
                                : 'no slots left'), 'error');
              return;
            }
            msIds.push(mediaId);
          }
          S.inlinePicker.selectedIds = msIds;
          // v1.5.32 — patch in place; render() only if the DOM shape
          // isn't what we expect. See patchMultiSelectDom docblock.
          if (!patchMultiSelectDom()) render();
          return;
        }

        if (pmMode === 'inline') {
          // Stage the selection — toggle off if re-clicking the same.
          if (S.inlinePicker.selectedMediaId === mediaId) {
            S.inlinePicker.selectedMediaId = null;
          } else {
            S.inlinePicker.selectedMediaId = mediaId;
          }
          render();
          return;
        }

        // main / og — attach immediately
        var allMedia = hydrateAllMedia();
        var picked = null;
        for (var pmI = 0; pmI < allMedia.length; pmI++) {
          if (allMedia[pmI].mediaId === mediaId) { picked = allMedia[pmI]; break; }
        }
        if (!picked) {
          warn('picker-insert-image: MEDIA not found in DOM', mediaId);
          return;
        }
        var pmOk   = false;
        var pmLabel = '';
        if (pmMode === 'main') {
          pmOk    = setMainImageFromMedia(picked);
          pmLabel = S.assetType === 'ad' ? 'Banner set to ' : S.assetType === 'event' ? 'Event image set to ' : 'Main image set to ';   // v1.11.10
        } else if (pmMode === 'splash') {
          pmOk    = setSplashImageFromMedia(picked);
          pmLabel = 'Splash image set to ';
        } else {
          pmOk    = setOgImageFromMedia(picked);
          pmLabel = S.assetType === 'ad' ? 'Sidebar set to ' : 'OG image set to ';   // v1.11.10
        }
        if (pmOk) {
          if (S.inlinePicker) S.inlinePicker.open = false;
          render();
          toast(pmLabel + (picked.name || picked.originalFilename || 'image'), 'success');
        }
        return;

      // v1.1.9 — confirm insertion of the staged inline image with
      // the chosen size/align.
      case 'picker-confirm-insert':
        if (!S.inlinePicker || !S.inlinePicker.selectedMediaId) return;
        var allMediaC = hydrateAllMedia();
        var pickedC = null;
        for (var pcI = 0; pcI < allMediaC.length; pcI++) {
          if (allMediaC[pcI].mediaId === S.inlinePicker.selectedMediaId) { pickedC = allMediaC[pcI]; break; }
        }
        if (!pickedC) {
          warn('picker-confirm-insert: staged MEDIA not found', S.inlinePicker.selectedMediaId);
          S.inlinePicker.selectedMediaId = null;
          render();
          return;
        }
        var okC = insertImageIntoBody(pickedC);
        if (okC) {
          S.inlinePicker.selectedMediaId = null;
          S.inlinePicker.open = false;
          render();
          toast('Inserted: ' + (pickedC.name || pickedC.originalFilename || 'image'), 'success');
        }
        return;

      // ─── v1.5.31 · Photo essay gallery actions ────────────────

      // Confirm a multi-select batch into the gallery, preserving
      // pick order. Appends; does not replace.
      case 'picker-confirm-gallery': {
        var cgIds = (S.inlinePicker && S.inlinePicker.selectedIds) || [];
        if (!cgIds.length) return;
        var cgNext = galleryIds().slice();
        var cgSeen = {};
        for (var cgA = 0; cgA < cgNext.length; cgA++) cgSeen[cgNext[cgA]] = true;
        var cgAdded = 0;
        for (var cgB = 0; cgB < cgIds.length; cgB++) {
          if (cgSeen[cgIds[cgB]]) continue;
          cgNext.push(cgIds[cgB]);
          cgSeen[cgIds[cgB]] = true;
          cgAdded++;
        }
        setGalleryIds(cgNext);
        // v1.5.60 — position 0 is the hero. Adding to a gallery that
        // already has one cannot displace it, because new ids append.
        // An add into an EMPTY gallery makes the first pick the hero.
        syncGalleryHero();
        S.inlinePicker.selectedIds = [];
        S.inlinePicker.open        = false;
        render();
        toast('Added ' + cgAdded + ' image' + (cgAdded === 1 ? '' : 's') + ' to the gallery', 'success');
        return;
      }

      case 'picker-clear-multi':
        if (S.inlinePicker) S.inlinePicker.selectedIds = [];
        if (!patchMultiSelectDom()) render();
        return;

      case 'gallery-add':
        if (galleryIds().length >= CFG.limits.photoEssayImages) {
          toast('Gallery is full (' + CFG.limits.photoEssayImages + ' images)', 'error');
          return;
        }
        openSidebarPickerForMode('gallery');
        return;

      case 'gallery-remove': {
        var grId = el.getAttribute('data-asf-gal-id');
        if (!grId) return;
        var grWasHero = (heroMediaId() === grId);
        var grNext = galleryIds().filter(function (x) { return x !== grId; });
        setGalleryIds(grNext);
        // v1.5.60 — there is no heroless state. Removing position 1
        // promotes the next image; the operator can restar any tile.
        // Silence here would be worse than a note, because the change
        // also moves the newsletter and social image.
        syncGalleryHero();
        if (grWasHero && grNext.length) {
          toast('Hero removed \u2014 the next image is now the hero', 'info');
        }
        render();
        return;
      }

      case 'gallery-move': {
        var gmId  = el.getAttribute('data-asf-gal-id');
        var gmDir = parseInt(el.getAttribute('data-asf-gal-dir'), 10);
        if (!gmId || !gmDir) return;
        var gmArr = galleryIds().slice();
        var gmAt  = gmArr.indexOf(gmId);
        var gmTo  = gmAt + gmDir;
        if (gmAt === -1 || gmTo < 0 || gmTo >= gmArr.length) return;
        gmArr[gmAt] = gmArr[gmTo];
        gmArr[gmTo] = gmId;
        setGalleryIds(gmArr);
        // v1.5.60 — the arrows can move an image into or out of
        // position 1, which IS the hero. Reconcile rather than let the
        // star and the main image disagree.
        var gmWasHero = (gmAt === 0 || gmTo === 0);
        syncGalleryHero();
        if (gmWasHero) toast('Hero changed \u2014 position 1 is the hero', 'info');
        render();
        return;
      }

      case 'gallery-set-hero': {
        var ghId = el.getAttribute('data-asf-gal-id');
        if (!ghId) return;
        if (heroMediaId() === ghId) return;   // v1.5.60 — already position 1
        if (applyGalleryHero(ghId)) {
          render();
          toast('Hero set \u2014 this is now the newsletter and social image', 'success');
        }
        return;
      }

      // v1.1.9 — deselect the staged inline image (back to grid).
      case 'picker-cancel-selection':
        if (S.inlinePicker) S.inlinePicker.selectedMediaId = null;
        render();
        return;

      case 'close-overlay':
        attemptClose();
        return;

      // (v1.0.2 — removed `nav-studio` and `nav-assembler` cases;
      //  the breadcrumb that emitted them is gone in the compact header.)

      // v1.1.4 — removed legacy action cases that referenced deleted
      // DOM:
      //   toggle-rtp           (RTP panel deleted; tally now in S8)
      //   focus-newsletter     (.assignment-row deleted; sidebar S2
      //                         hosts the newsletter dropdown directly)
      //   toggle-tech-drawer   (tech drawer surface deleted entirely)

      // Per-section cancel (sidebar Revert link). edit-section was
      // removed in v1.1.4 — the new layout has no inline edit-mode
      // for sections; all fields are always editable.
      case 'cancel-section':
        var cancelSec = el.getAttribute('data-asf-section-id');
        if (!cancelSec) return;
        revertSection(cancelSec);
        S.editingSection = null;
        render();
        return;

      // Body editor (Path 2 RTE handoff)
      case 'edit-body':
      case 'launch-body-editor':
        launchBodyEditor();
        return;

      // Save & publish
      case 'save-draft':
        commitSaveDraft();
        return;
      case 'keep-draft':   // v1.12.32
        keepDraft();
        return;

      // Image flows — v1.0.4 wires the picker. Upload via Uploadcare +
      // Scenario B. Generate stays as a placeholder until image-gen
      // endpoint is decided.
      // v1.1.5 — attach-main-from-media now opens the unified sidebar
      // picker instead of the legacy modal. Same for replace-main-image.
      case 'attach-main-from-media':
        openSidebarPickerForMode('main');
        return;
      // ── v1.5.14: Bundle-rail Main / OG checkboxes ──
      case 'focus-rail': {
        // v1.10.0 — "Change \u2192" and the empty-card click now open the
        // candidate strip, which sits directly under the zone that was
        // clicked. No scrolling: it is already on screen.
        S.stripCollapsed = false;
        render();
        pulseImageStrip();
        return;
      }
      case 'strip-toggle': {
        // A hand toggle writes the boolean, which then wins over the
        // derived value for the rest of this open.
        S.stripCollapsed = !stripIsCollapsed();
        render();
        return;
      }
      case 'rail-collapse': {
        // v1.5.20 — chunk (b): toggle the rail list closed/open.
        S.railCollapsed = !S.railCollapsed;
        render();
        return;
      }
      case 'toggle-provenance': {
        // v1.5.20 — chunk (d): ⓘ popover.
        S.provOpen = !S.provOpen;
        render();
        return;
      }
      case 'close-provenance': {
        S.provOpen = false;
        render();
        return;
      }
      // v1.5.25 — "See raw text" right-panel swap
      case 'see-raw-text': {
        if (!S.sourceBodyOriginal) return;   // link only shows when set, but guard anyway
        S.rawTextOpen = true;
        render();
        return;
      }
      case 'close-raw-text': {
        S.rawTextOpen = false;
        render();
        return;
      }
      // v1.5.27 — "Source metadata" right-panel swap
      case 'see-source-meta': {
        if (!S.sourceMetadata) return;   // link only shows when set, but guard anyway
        S.rawTextOpen    = false;        // the two panels share one column
        S.sourceMetaOpen = true;
        render();
        return;
      }
      // v1.11.8 — Compare with print (right-panel swap, like raw text)
      case 'see-print': {
        if (!S.printSource) return;
        S.rawTextOpen = false; S.sourceMetaOpen = false;
        S.printOpen = true;
        render(); loadPrintPage(S.printPage);
        return;
      }
      case 'close-print': { printPhotoReset(); S.printOpen = false; render(); return; }   // v1.12.7 — clears the box
      case 'print-prev':
      case 'print-next': {
        var mx = Number(S.printSource && S.printSource.issuePages) || 0;
        var np = S.printPage + (action === 'print-next' ? 1 : -1);
        if (np < 1 || (mx && np > mx)) return;
        printPhotoReset();   // v1.12.7 — a box belongs to its page
        S.printPage = np; render(); loadPrintPage(np);
        return;
      }
      case 'print-full': {
        if (window.IxPdfPager && S.printSource) {
          window.IxPdfPager.open({ url: S.printSource.pdfUrl, page: S.printPage,
            pages: Number(S.printSource.issuePages) || undefined, title: S.printSource.issueName || '' });
        }
        return;
      }
      case 'print-two': { S.printTwo = !S.printTwo; printPhotoReset(); render(); loadPrintPage(S.printPage); return; }   // v1.12.8 — the spread
      // v1.12.8 — Grab from print (ta-asf-article v1.0.13, Images area): the print panel, box on
      case 'print-grab': {
        if (!S.printSource) return;
        S.rawTextOpen = false; S.sourceMetaOpen = false;
        S.printOpen = true;
        render(); loadPrintPage(S.printPage);
        var gp = printPhoto();
        if (gp) gp.startSelect();
        return;
      }
      case 'print-reread': { rereadFromPrint(); return; }
      case 'print-use': {
        if (!S.printRR || !(S.printRR.html || S.printRR.fields)) return;
        var rrF = S.printRR.fields;   // v1.12.10
        if (rrF) applyPrefill(rrF);
        if (S.printRR.html) { S.article.bodyHtml = S.printRR.html; S.bodyFromReader = true; }   // v1.12.11
        S.printRR = { busy: false, err: '', html: '' };
        toast((rrF ? 'Fields filled from print. Each one\u2019s cancel puts it back.' : 'Body replaced from print. Cancel on the Body row puts the old body back.'), 'info');
        render();
        return;
      }
      case 'print-discard': { S.printRR = { busy: false, err: '', html: '' }; render(); return; }
      case 'close-source-meta': {
        S.sourceMetaOpen = false;
        render();
        return;
      }
      case 'rail-main': {
        // v1.5.15: pure single-select toggle driven by STATE, not el.checked.
        // The old code trusted the native checkbox state, which desynced when
        // you checked/unchecked across images (Main is ONE value but the boxes
        // are independent). Now: if this image is already Main, clear it;
        // otherwise make it Main (which inherently moves Main off any other
        // image, because render derives every box from mainImageMediaId).
        var rmId = el.getAttribute('data-media-id');
        var curMain = (S.article && S.article.mainImageMediaId) || '';
        if (curMain === rmId) {
          // Toggle OFF — this image was Main, clear it.
          if (S.article) { S.article.mainImageSrc = ''; S.article.mainImageMediaId = ''; }
          // v1.5.20 — clear an AUTO-SEEDED alt with it (operator-typed
          // alt is preserved; see setMainImageFromMedia tracked seed).
          if (S.article && S.altSeededFrom && S.article.mainImageAlt === S.altSeededFrom) {
            S.article.mainImageAlt = '';
            S.altSeededFrom        = '';
          }
          if (S.dirtyFields) { S.dirtyFields.mainImageSrc = { from: (S.originalValues && S.originalValues.mainImageSrc) || '', to: '' }; S.dirtyFields.mainImageMediaId = { from: '', to: '' }; }
          if (Array.isArray(S.media)) S.media = S.media.filter(function (x) { return x.role !== 'main-image'; });
          deriveDirtySections();
        } else {
          var rm = hydrateAllMedia().filter(function (x) { return x.mediaId === rmId; })[0];
          if (rm) setMainImageFromMedia(rm);   // moves Main here; render clears it elsewhere
        }
        render();
        return;
      }
      case 'lib-open': {
        var L0 = libState();
        L0.open = true; L0.sel = {}; L0.last = null; L0.q = '';
        render();
        setTimeout(function () {
          var q = qs(S.overlay, '[data-asf-lib-search]');
          if (q) q.focus();
        }, 0);
        return;
      }
      case 'lib-close': {
        var L1 = libState();
        L1.open = false; L1.sel = {}; L1.last = null;
        render();
        return;
      }
      case 'lib-backdrop': {
        // Only the dim area closes; a click inside the card is not a
        // backdrop click.
        if (el === e.target) { libState().open = false; render(); }
        return;
      }
      case 'lib-avail': { libState().availOnly = true;  libState().last = null; render(); return; }
      case 'lib-all':   { libState().availOnly = false; libState().last = null; render(); return; }
      case 'lib-pick':  { libClick(el, e); return; }
      case 'lib-add':   { libAddSelected(); return; }
      case 'rail-cancel-images': {
        // v1.9.2 — the standing cancel link. Reverts Main, OG and the
        // auto-seeded alt; touches nothing else the operator has edited.
        revertImageChoice();
        return;
      }
      case 'rail-og': {
        var roId = el.getAttribute('data-media-id');
        var curOg = (S.article && S.article.ogImageMediaId) || '';
        if (curOg === roId) {
          if (S.article) { S.article.ogImageSrc = ''; S.article.ogImageMediaId = ''; }
          if (S.dirtyFields) { S.dirtyFields.ogImageSrc = { from: (S.originalValues && S.originalValues.ogImageSrc) || '', to: '' }; S.dirtyFields.ogImageMediaId = { from: '', to: '' }; }
          if (Array.isArray(S.media)) S.media = S.media.filter(function (x) { return x.role !== 'og-image'; });
          deriveDirtySections();
        } else {
          var ro = hydrateAllMedia().filter(function (x) { return x.mediaId === roId; })[0];
          if (ro) setOgImageFromMedia(ro);
        }
        render();
        return;
      }
      case 'replace-main-image':
        openSidebarPickerForMode('main');
        return;
      case 'attach-og-from-media':         // v1.1.5 — new
        openSidebarPickerForMode('og');
        return;
      case 'ad-pick':                      // v1.12.24 (F3): the full-screen library, one click picks and closes
        pickAdPicture();
        return;
      case 'adx-more':                     // v1.12.27
        S.adxMore = !S.adxMore;
        render();
        return;
      case 'adx-revert-all':               // v1.12.27 — every field back to its saved value
        Object.keys(S.dirtyFields || {}).forEach(function (k) { revertField(k); });
        deriveDirtySections();
        render();
        return;
      case 'ad-type':                      // v1.12.24 (F1)
        setAdType(el.getAttribute('data-asf-v') || '');
        return;
      case 'attach-splash-from-media':     // v1.3.12 — splash
        openSidebarPickerForMode('splash');
        return;
      case 'replace-splash-image':         // v1.3.12 — splash
        openSidebarPickerForMode('splash');
        return;
      case 'preview-splash-image':         // v1.3.12 — splash
        if (S.article && S.article.splashImageSrc) {
          window.open(S.article.splashImageSrc, '_blank');
        }
        return;
      case 'attach-inline':
        pickerOpenMedia('interior-image');
        return;
      case 'insert-inline':
        // We already know the mediaId from the card. Direct attach,
        // no picker needed.
        var insMediaId = el.getAttribute('data-asf-media-id');
        if (insMediaId) {
          var insItem = null;
          for (var iI = 0; iI < S.media.length; iI++) {
            if (S.media[iI].mediaId === insMediaId) { insItem = S.media[iI]; break; }
          }
          if (insItem) fireAttachMedia(insItem, 'interior-image', null);
        }
        return;
      case 'replace-inline':
        // Open picker; on confirm, detach old then attach new.
        var oldMediaId = el.getAttribute('data-asf-media-id');
        pickerOpenMedia('interior-image', { replaceMediaId: oldMediaId });
        return;
      case 'view-inline':
        var viewId = el.getAttribute('data-asf-media-id');
        var viewItem = null;
        for (var iV = 0; iV < S.media.length; iV++) {
          if (S.media[iV].mediaId === viewId) { viewItem = S.media[iV]; break; }
        }
        if (viewItem && viewItem.imageUrl) {
          window.open(viewItem.imageUrl, '_blank');
        }
        return;
      case 'preview-main-image':
        var pmain = findMediaByRole('main-image');
        if (pmain && pmain.imageUrl) window.open(pmain.imageUrl, '_blank');
        else if (S.article.mainImageSrc) window.open(S.article.mainImageSrc, '_blank');
        return;
      case 'set-og-from-main':
        fireSetOgFromMain();
        return;
      // ── v1.5.35 · upload affordances ──
      case 'upload-main':
        openUploadPicker('main-image');
        return;
      case 'upload-og':
        openUploadPicker('og-image');
        return;
      case 'upload-rail':
        openUploadPicker('interior-image');
        return;
      case 'ev-ai-unlock': evAi().unlocked = true; render(); return;     // v1.12.39
      case 'ev-ai-lock':   evAi().unlocked = false; render(); return;    // v1.12.39
      case 'ev-ai-studio': evAiOpen(); return;                          // v1.12.39
      case 'upload-cancel': {
        var u = S.upload || {};
        if (u.abort) { try { u.abort.abort(); } catch (e) {} }
        else { setUploadBusy(null); render(); toast('Upload cancelled', 'info'); }
        return;
      }
      // v1.5.35 — per-field cancel link (standing rule).
      case 'revert-field': {
        var rf = el.getAttribute('data-asf-field-revert');
        if (rf) revertField(rf);
        return;
      }
      case 'generate-main': {
        // v1.5.30 — ta-image-gen owns this action. It binds a CAPTURE-phase
        // listener on document and calls stopPropagation(), so when that
        // module is loaded this case never runs. Reaching here therefore
        // means exactly one thing: the module is absent. Say so plainly
        // instead of the old "endpoint is decided" placeholder, which was
        // stale (TA_CONFIG.fluxGen has been configured since the Flux 2
        // worker shipped) and sent debugging in the wrong direction.
        var gen = window.InbxImageGen;
        if (gen && typeof gen.open === 'function') {
          // Defensive: module present but its listener didn't fire (e.g.
          // another handler swallowed the event first). Drive it directly.
          try { gen.open(); return; } catch (e) {
            warn('generate-main: InbxImageGen.open() threw — ' + e.message);
          }
        }
        toast('Image generator not loaded \u2014 add ta-image-gen to the page head', 'error');
        return;
      }

      // Picker (v1.0.4)
      case 'picker-close':
      case 'picker-backdrop':
        pickerClose();
        return;
      case 'picker-confirm':
        pickerConfirm();
        return;

      // CMS-ref pickers (TD-178) — invoked when readonly ref inputs are clicked
      case 'open-ref-picker':
        var refType = el.getAttribute('data-asf-ref-type');
        if (refType) pickerOpenRef(refType);
        return;

      default:
        warn('Unhandled action:', action);
    }
  }

  // ── Field input (text/textarea) ───────────────────────────────
  // ═══════════════════════════════════════════════════════════════
  //  v1.3.16 — URL CONDITIONER (normalize-on-blur)
  //  Webflow Link fields reject bare domains ("yahoo.com") — they need
  //  a scheme. An operator typing a bare domain crashed Scenario 104's
  //  createItem with BundleValidationError "Invalid URL". This
  //  normalizes URL-type fields when the operator leaves the input:
  //    • non-empty + no http(s):// scheme  → prepend "https://"
  //    • already has http:// or https://    → left untouched (no forced
  //      upgrade — some advertiser links are legitimately http)
  //    • empty                              → left empty (never write a
  //      scheme onto a blank, which would itself be an invalid value)
  //  Applies across all asset types. Visible to the operator (the input
  //  shows the corrected value immediately) per the Option-1 decision.
  //  Set of data-asf-field names treated as URLs:
  // ═══════════════════════════════════════════════════════════════
  var URL_FIELDS = {
    // Article
    ctaUrl: true, videoUrl: true, audioUrl: true,
    // Ad
    redirectLink: true, lbpPhotoLink: true,
    // RE
    propertyLink: true,
    // Event
    eventLink: true,
    // Customer (new-customer sub-screen uses data-asf-newcust 'website',
    // handled separately below)
    website: true, customerWebsite: true
  };
  function normalizeUrl(val) {
    if (val == null) return val;
    var v = String(val).trim();
    if (v === '') return '';                       // skip empties
    if (/^https?:\/\//i.test(v)) return v;         // leave existing scheme
    // also leave other explicit protocols (mailto:, tel:) alone
    if (/^[a-z][a-z0-9+.\-]*:/i.test(v)) return v;
    return 'https://' + v;                         // prepend default scheme
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.12.30 · LINK CHECK. urlProblem() says what is wrong with a link (after normalizeUrl), or '' when it is a
  //  whole address. Plausibility only: a host with a dot and an ending of 2+ letters, no spaces. It does not visit.
  // ═══════════════════════════════════════════════════════════════
  var URL_LABELS = {
    ctaUrl: 'Button link', videoUrl: 'Video link', audioUrl: 'Audio link',
    redirectLink: 'Where a click goes', lbpPhotoLink: 'Profile photo link',
    propertyLink: 'Property link', eventLink: 'Event link',
    website: 'Website', customerWebsite: 'Website'
  };
  function urlProblem(val) {
    var v = String(val == null ? '' : val).trim();
    if (!v) return '';
    if (/^(mailto|tel):/i.test(v)) return '';
    if (/\s/.test(v)) return 'has a space in it';
    if (!/^https?:\/\//i.test(v)) return 'is not a web address';
    var host = '';
    try { host = new URL(v).hostname || ''; } catch (e) { return 'is not a whole address'; }
    var parts = host.split('.');
    var end = parts[parts.length - 1] || '';
    if (parts.length < 2 || !parts[0] || !/^([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(end)) return 'needs an ending, like .com';
    if (/^www$/i.test(parts[0]) && parts.length < 3) return 'needs an ending, like .com';
    return '';
  }
  function urlKeyOf(el) {
    if (!el || !el.getAttribute) return '';
    var k = el.getAttribute('data-asf-field') || el.getAttribute('data-a2-f') || '';
    if (k && URL_FIELDS[k]) return k;
    return el.getAttribute('data-asf-newcust') === 'website' ? 'website' : '';
  }
  function urlInputs() {
    if (!S.overlay) return [];
    return qsa(S.overlay, 'input[data-asf-field],input[data-a2-f],textarea[data-asf-field],textarea[data-a2-f],input[data-asf-newcust="website"]')
      .filter(function (el) { return urlKeyOf(el) && !el.readOnly && !el.disabled && el.type !== 'hidden'; });
  }
  // Under each link field: nothing while typing, the problem when it is wrong, "Open ↗" when it is good.
  function decorateUrlFields() {
    var els = urlInputs();
    for (var i = 0; i < els.length; i++) {
      var el = els[i], k = urlKeyOf(el);
      var raw = String(el.value || '').trim(), norm = normalizeUrl(raw), pr = urlProblem(norm);
      var typing = el === document.activeElement;
      var bad = !!pr && !typing;
      var aid = el.nextElementSibling;
      if (!aid || !aid.classList || !aid.classList.contains('ix-url-aid')) {
        aid = document.createElement('div');
        aid.className = 'ix-url-aid';
        el.parentNode.insertBefore(aid, el.nextSibling);
      }
      var h = bad ? '<span class="ix-url-msg">This link ' + esc(pr) + '. Check it before saving.</span>'
        : (raw && !pr ? '<a class="ix-url-open" href="' + esc(norm) + '" target="_blank" rel="noopener noreferrer" tabindex="-1">Open \u2197</a>' : '');
      if (aid.__ixh !== h) { aid.innerHTML = h; aid.__ixh = h; }
      aid.style.display = h ? '' : 'none';
      if (el.classList.contains('ix-url-bad') !== bad) el.classList.toggle('ix-url-bad', bad);
    }
    ensureUrlStyles();
  }
  var urlTick = 0;
  function scheduleUrlDecorate() {
    if (urlTick) return;
    urlTick = (window.requestAnimationFrame || setTimeout)(function () { urlTick = 0; if (S.open) decorateUrlFields(); });
  }
  function watchUrlFields(root) {
    if (!root || root.__ixUrlWatch) return;
    root.__ixUrlWatch = true;
    ['input', 'focusin', 'focusout'].forEach(function (t) {
      root.addEventListener(t, function (e) { if (urlKeyOf(e.target)) scheduleUrlDecorate(); });
    });
    // The forms redraw their fields; a redraw gets its marks again.
    if (window.MutationObserver) new MutationObserver(scheduleUrlDecorate).observe(root, { childList: true, subtree: true });
  }
  // Save and Create: tidy every link (the same tidy as leaving the field), then stop on any that is not whole.
  function blockedByLinks() {
    var els = urlInputs(), i;
    for (i = 0; i < els.length; i++) {
      var raw = els[i].value;
      if (String(raw || '').trim() && normalizeUrl(raw) !== raw) {
        try { els[i].dispatchEvent(new FocusEvent('focusout', { bubbles: true })); } catch (e) {}
      }
    }
    els = urlInputs();   // a tidy may redraw the form
    var bad = [];
    for (i = 0; i < els.length; i++) {
      if (document.activeElement === els[i]) { try { els[i].blur(); } catch (e) {} }
      var pr = urlProblem(normalizeUrl(els[i].value));
      if (pr) bad.push({ el: els[i], text: (URL_LABELS[urlKeyOf(els[i])] || 'A link') + ' ' + pr });
    }
    decorateUrlFields();
    if (!bad.length) return false;
    try { bad[0].el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    toast('NOT SAVED: ' + bad.map(function (b) { return b.text; }).join('; ') + '. Fix the link (it is marked in salmon), then Save.', 'error');
    return true;
  }
  function ensureUrlStyles() {
    if (document.getElementById('asf-v11230-url')) return;
    var st = document.createElement('style');
    st.id = 'asf-v11230-url';
    st.textContent =
      '.ix-url-aid{display:block;margin-top:4px;font-size:12px;line-height:1.35;}' +
      '.ix-url-msg{color:var(--ix-salmon-ink,#A8361F);font-weight:600;}' +
      'a.ix-url-open{color:var(--ix-teal-deep,#16181D);font-weight:600;text-decoration:underline;text-underline-offset:2px;}' +
      'a.ix-url-open:hover{color:var(--ix-gold-deep,#8A6A1F);}' +
      '#asf-panel input.ix-url-bad[class],#asf-panel textarea.ix-url-bad[class],.asf2[class] input.ix-url-bad[class],input.ix-url-bad[class]{border:2px solid var(--ix-salmon,#E8927C) !important;background-color:var(--ix-salmon-ghost,#FDF0EC) !important;box-shadow:none !important;}';
    document.head.appendChild(st);
  }

  function handleFieldEdit(fieldName, inputEl) {
    if (!fieldName || !inputEl) return;
    // v1.1.0 — contenteditable (Title headline) reads .textContent
    // rather than .value. Boolean isContentEditable covers cases where
    // the attribute is present without an explicit "true" value.
    var isCE  = inputEl.getAttribute &&
                (inputEl.getAttribute('contenteditable') === 'true' ||
                 inputEl.isContentEditable === true);
    var current = isCE
      ? (inputEl.textContent != null ? inputEl.textContent : '')
      : inputEl.value;
    var original = S.originalValues[fieldName];

    if (fieldsEqual(current, original)) {
      delete S.dirtyFields[fieldName];
      inputEl.classList.remove('dirty');
    } else {
      S.dirtyFields[fieldName] = { from: original, to: current };
      inputEl.classList.add('dirty');
    }
    syncFieldCancel(inputEl, fieldName);   // v1.11.10
    if (fieldName === 'adSetName') syncAdNameFromSet();   // v1.12.2
    deriveDirtySections();
    refreshFooter();
    refreshSectionHeads();
    refreshDirtyStamp();

    // Live charcount update (count siblings within .asf-field).
    // Skipped for contenteditable — headline has no char counter.
    if (isCE) return;
    var field = closestEl(inputEl, '.asf-field');
    if (field) {
      var counter = qs(field, '.asf-charcount');
      if (counter) {
        var lim = parseInt(inputEl.getAttribute('data-asf-lim') || inputEl.getAttribute('maxlength'), 10);   // v1.12.19: maxlength is the limit
        var len = current.length;
        if (lim) {
          counter.textContent = leftText(len, lim);   // v1.12.20
          counter.classList.remove('over', 'near');
          if (len > lim) counter.classList.add('over');
          else if (len > Math.floor(lim * 0.85)) counter.classList.add('near');
        }
      }
    }
  }

  // ── Select change (newsletter, future selects) ────────────────
  function handleSelectChange(fieldName, selectEl) {
    // Generic select handling: treat like a text field.
    handleFieldEdit(fieldName, selectEl);
    // v1.11.5 — keep S.article in step so re-renders show the choice,
    // and apply the Hide Price default on a phase change.
    if (S.assetType === 'realestate' && (fieldName === 'listingPhase' || fieldName === 'listingStatus')) {
      if (S.article) S.article[fieldName] = selectEl.value;
      if (fieldName === 'listingPhase') reAfterPhaseChange();
      else render();
    }
  }

  // ── Switch / toggle handling ──────────────────────────────────
  //   Used by:
  //     • renderSwitch outputs (.asf-switch-row [data-asf-switch="..."])
  //     • bodyComplete custom button [data-asf-switch="bodyComplete"]
  //
  //   These are click-toggles; we flip the cached value, update the
  //   .on / .checked classes directly, and recompute dirty.
  function handleSwitch(fieldName, el, e) {
    if (!fieldName) return;
    if (e && e.preventDefault) e.preventDefault();

    // Current on-state derives from the class — fall back to original
    // article value if no class yet (first interaction).
    var wasOn;
    if (el.classList.contains('on') || el.classList.contains('checked')) {
      wasOn = true;
    } else if (el.classList.contains('off')) {
      wasOn = false;
    } else {
      wasOn = !!S.originalValues[fieldName];
      // Sync class to truth before we flip
      if (wasOn) el.classList.add('on');
    }
    var nowOn = !wasOn;

    // Apply class semantics. .asf-switch-row uses .on; the bodyComplete
    // button (.asf-complete-toggle) uses .checked. Toggle both keys to
    // cover both surfaces.
    if (nowOn) {
      el.classList.add('on');
      el.classList.add('checked');
    } else {
      el.classList.remove('on');
      el.classList.remove('checked');
    }
    // The inner switch knob (if present)
    var knob = qs(el, '.asf-switch');
    if (knob) {
      if (nowOn) knob.classList.add('on');
      else       knob.classList.remove('on');
    }
    // Update bodyComplete label content (it has icon + text baked in)
    if (fieldName === 'bodyComplete') {
      el.textContent = (nowOn ? '✓ ' : '○ ') + 'Body complete (HC-14)';
    }

    // Dirty bookkeeping
    var origOn = !!S.originalValues[fieldName];
    if (origOn === nowOn) {
      delete S.dirtyFields[fieldName];
      el.classList.remove('dirty');
    } else {
      S.dirtyFields[fieldName] = { from: origOn, to: nowOn };
      el.classList.add('dirty');
    }
    deriveDirtySections();

    // bodyComplete affects RTP (it's a T1 required item) — re-render
    // the RTP panel + footer + title bar. For simplicity, full render.
    // subTitleNA / bannerStatementNA also feed RTP via computeRTP.
    // v1.11.5 — a hand-set Hide Price is the operator's; the phase rule
    // no longer undoes it. Re-render so the cancel link appears/goes.
    if (fieldName === 'hidePrice') {
      S.reAutoHide = false;
      if (S.article) S.article.hidePrice = nowOn;
      render();
      return;
    }
    if (fieldName === 'bodyComplete' || fieldName === 'subTitleNA' || fieldName === 'bannerStatementNA') {
      // Mirror the new value back to S.article so computeRTP reflects it.
      S.article[fieldName] = nowOn;
      render();
    } else {
      refreshFooter();
      refreshSectionHeads();
      refreshDirtyStamp();
    }
  }

  // ── Article type segment ──────────────────────────────────────
  function handleTypeChange(typeId) {
    if (!typeId || typeId === S.articleType) return;
    var typeDef = null;
    for (var i = 0; i < CFG.articleTypes.length; i++) {
      if (CFG.articleTypes[i].id === typeId) { typeDef = CFG.articleTypes[i]; break; }
    }
    if (!typeDef) return;
    if (typeDef.soon) {
      toast('"' + typeDef.label + '" is coming soon', 'info');
      return;
    }
    S.articleType = typeId;

    // v1.5.31 — persist the choice. photoEssay / videoArticle were
    // hydrated, defaulted and in the save payload but had no writer
    // anywhere in the module; S.articleType was purely visual. Route
    // the write through the normal dirty pipeline so the change is
    // revertable and Save picks it up.
    setFieldValue('photoEssay',   typeId === 'photo-essay');
    setFieldValue('videoArticle', typeId === 'video');

    // v1.5.34 — bundle → gallery seed. Guarded on an empty gallery.
    var seeded = (typeId === 'photo-essay') ? autofillGalleryFromBundle() : false;

    render();

    if (seeded) {
      toast('Gallery filled with ' + galleryIds().length +
            ' bundle image' + (galleryIds().length === 1 ? '' : 's') +
            ' \u2014 star a different hero to change it', 'success');
    }
  }

  // v1.5.31 — small shared setter so type changes and gallery edits
  // mark dirty the same way a text input does.
  function setFieldValue(key, val) {
    if (!S.article) S.article = {};
    S.article[key] = val;
    var orig = (S.originalValues && key in S.originalValues) ? S.originalValues[key] : '';
    if (fieldsEqual(val, S.originalValues ? S.originalValues[key] : null)) {
      delete S.dirtyFields[key];
    } else {
      // v1.5.38 — MUST be {from, to}. A bare value reads as undefined
      // at every .to consumer and is silently dropped from the save
      // payload. See the v1.5.38 header note.
      S.dirtyFields[key] = { from: orig, to: val };
    }
    deriveDirtySections();
  }

  // v1.5.38 — tolerant reader for a dirty entry's new value. Every
  // writer should produce {from, to}; this keeps a future regression
  // from becoming another silent drop.
  function dirtyTo(k) {
    var e = S.dirtyFields ? S.dirtyFields[k] : null;
    if (e && typeof e === 'object' && 'to' in e) return e.to;
    return e;
  }

  // ── RTP toggles ───────────────────────────────────────────────
  function handleRTPNAChange(itemId, checked) {
    S.rtpNAState[itemId] = !!checked;
    // For subtitle / banner the NA state is also persisted on the
    // article (HC-12 / HC-13). Mirror to S.article so subsequent
    // re-renders are consistent. Save persists this to CMS.
    if (itemId === 'subtitle') {
      S.article.subTitleNA = !!checked;
      // Also mark the renderSwitch field as dirty if state changed
      // from the original article value.
      syncSwitchDirty('subTitleNA', !!checked);
    } else if (itemId === 'banner') {
      S.article.bannerStatementNA = !!checked;
      syncSwitchDirty('bannerStatementNA', !!checked);
    }
    // CTA has no article-side persistence — pure session state.
    render();
  }

  function handleRTPManualChange(itemId, checked) {
    S.rtpManualState[itemId] = !!checked;
    render();
  }

  function syncSwitchDirty(fieldName, nowOn) {
    var origOn = !!S.originalValues[fieldName];
    if (origOn === nowOn) {
      delete S.dirtyFields[fieldName];
    } else {
      S.dirtyFields[fieldName] = { from: origOn, to: nowOn };
    }
    deriveDirtySections();
  }

  // ── Section revert ────────────────────────────────────────────
  function revertSection(sectionId) {
    var fields = CFG.sectionFields[sectionId];
    if (!fields) return;
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      S.article[f] = S.originalValues[f];
      delete S.dirtyFields[f];
    }
    // Special: NA flags within the identity section affect RTP state.
    if (sectionId === 'identity') {
      S.rtpNAState.subtitle = !!S.originalValues.subTitleNA;
      S.rtpNAState.banner   = !!S.originalValues.bannerStatementNA;
    }
    deriveDirtySections();
  }

  // ── Incremental refresh helpers (avoid full re-render where safe) ──
  function refreshFooter() {
    var footer = qs(S.overlay, '.asf-footer');
    var rtp = rtpReadyState();
    if (footer) footer.outerHTML = renderFooter(rtp);
    // v1.1.0 — also refresh the new action bar (Save button state +
    // status line tally). Targeted swap so the contenteditable
    // headline doesn't lose cursor position on every keystroke.
    var actionBar = qs(S.overlay, '.asf-action-bar');
    if (actionBar) actionBar.outerHTML = renderActionBar(rtp);
    var statusLine = qs(S.overlay, '.asf-status-line');
    if (statusLine) statusLine.outerHTML = renderStatusLine(rtp);
    refreshAdxStatus();   // v1.12.27
  }

  function refreshSectionHeads() {
    // Add/remove a 'has-dirty' marker on each section head label.
    // Cheap operation — no full re-render.
    // v1.1.0: walks both legacy .asf-meta-section (kept until Chunk 4
    // prunes legacy renderers) AND new .asf-side-section sidebar
    // sections. Both use data-asf-section / data-asf-side-section.
    var heads = qsa(S.overlay, '.asf-meta-section');
    for (var i = 0; i < heads.length; i++) {
      var sec = heads[i].getAttribute('data-asf-section');
      if (S.dirtySections[sec]) heads[i].classList.add('has-dirty');
      else                       heads[i].classList.remove('has-dirty');
    }
    var sideHeads = qsa(S.overlay, '.asf-side-section');
    for (var j = 0; j < sideHeads.length; j++) {
      var sid = sideHeads[j].getAttribute('data-asf-side-section');
      if (!sid) continue;
      if (S.dirtySections[sid]) {
        sideHeads[j].classList.add('has-dirty');
        // Re-render is needed for the Revert link to appear/disappear,
        // since the link is conditional on has-dirty at render time.
        // Cheap full render keeps the contract simple in Chunk 1; can
        // micro-optimize in Chunk 4 if needed.
      } else {
        sideHeads[j].classList.remove('has-dirty');
      }
    }
  }

  // v1.0.2 — update the topbar dirty stamp without re-rendering.
  // Called from any handler that mutates dirty state (text input,
  // switch toggle, select change, newsletter revert, save success).
  function refreshDirtyStamp() {
    var stamp = qs(S.overlay, '.asf-hdr-dirty-stamp');
    if (!stamp) return;
    if (hasDirty()) {
      stamp.classList.add('on');
      stamp.classList.remove('off');
      stamp.innerHTML = '<span class="dot"></span>Editing · unsaved';
    } else {
      stamp.classList.remove('on');
      stamp.classList.add('off');
      stamp.innerHTML = '<span class="dot"></span>No changes';
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  SAVE & PUBLISH
  //
  //  Two paths share an endpoint (HC-15) distinguished by `op` in
  //  payload. Until HC-15 is set, both paths show a toast explaining
  //  what's missing and what would have been sent — useful for dev.
  // ═══════════════════════════════════════════════════════════════
  // ══════════════════════════════════════════════════════════════
  //  v1.5.39 · TOAST-TRUTH — verify the write, do not trust the reply
  //
  //  STANDING RULE. A success toast is earned by evidence of the write.
  //  { ok: true } is necessary and NOT sufficient: a Make scenario can
  //  return a hardcoded success literal from a Webhook Response while
  //  its update module wrote nothing at all. That is exactly what
  //  happened on 9 Aug 2026 — Scenario G reported SUCCESS on a save
  //  where every field fell through to its stored value.
  //
  //  So: Scenario G echoes the post-update fieldData, and ASF diffs it
  //  against what it sent, field by field. Success is toasted only when
  //  every sent field is confirmed present in the echo. Anything that
  //  did not persist is NAMED in a failure toast.
  //
  //  A field ASF sends that has no slug in ARTICLE_HYDRATE_MAP is
  //  reported as UNVERIFIABLE and counted as a failure, not waved
  //  through. Unverifiable is not the same as fine.
  // ══════════════════════════════════════════════════════════════

  // Fields ASF sends that updateAsset is not expected to write. Kept
  // explicit so the verifier never quietly forgives a real miss.
  // v1.5.46 — ogImageMediaId has no ARTICLES slug. 120 writes the OG
  // through main-image-for-og / og-image-url only; the media id is ASF
  // state, never a Webflow field. Skipping it here is the honest call —
  // it is not a write that failed, it is a write that was never asked for.
  var VERIFY_SKIP = { bodyHtml: 1, bodyStatus: 1, slug: 1, ogImageMediaId: 1, ogCropAt: 1 };   // ogCropAt v1.12.5
  // v1.12.24 (A4, F2) — an ad's picture id rides with its picture (img-main is what is checked).
  VERIFY_SKIP.bannerImageMediaId = 1; VERIFY_SKIP.sidebarImageMediaId = 1; VERIFY_SKIP.splashImageMediaId = 1;

  // v1.5.40 — gallery does NOT ride on updateAsset. Each image is
  // attached by its own attachComponent call, which stamps the MEDIA
  // role FIRST, then appends to the article, then responds with what it
  // actually wrote. One call, one confirmation, per image.
  // v1.5.60 — galleryHeroMediaId removed; it is no longer sent.
  var GALLERY_PAYLOAD_KEYS = { galleryMediaIds: 1 };

  /* v1.9.0 — rich text, reduced to its words. */
  function verifyRichText(v) {
    return String(v == null ? '' : v)
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function verifyNormalize(v) {
    if (v === null || v === undefined) return '';
    if (Array.isArray(v)) {
      return v.map(function (x) {
        return (x && typeof x === 'object') ? (x.id || x._id || '') : String(x);
      }).sort().join('|');
    }
    if (typeof v === 'object') return String(v.id || v._id || v.url || '');
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    return String(v).trim();
  }

  function verifySlugsFor(stateKey) {
    // v1.11.5 — RE edits verify against the RE map.
    var map = (S.assetType === 'realestate') ? RE_HYDRATE_MAP
            : (S.assetType === 'event') ? EV_HYDRATE_MAP          // v1.11.10
            : (S.assetType === 'ad') ? AD_VERIFY_MAP              // v1.11.10
            : ARTICLE_HYDRATE_MAP;
    var m = map[stateKey];
    if (!m) return [];
    return Array.isArray(m) ? m : [m];
  }

  /* Diff what we sent against the echoed record.
     Returns { ok, confirmed:[], failed:[{field,sent,got,why}] } */
  function verifySave(sentFields, echoed) {
    var out = { ok: false, confirmed: [], failed: [] };
    if (!echoed || typeof echoed !== 'object') {
      out.failed.push({ field: '*', why: 'no-echo' });
      return out;
    }
    for (var k in sentFields) {
      if (!Object.prototype.hasOwnProperty.call(sentFields, k)) continue;
      if (VERIFY_SKIP[k]) continue;

      // v1.9.1 — inlineMediaIds is a merge instruction, not a field.
      // Verified by containment: what we sent must now be in media-items.
      if (k === 'inlineMediaIds') {
        var wantIds = Array.isArray(sentFields[k]) ? sentFields[k] : [];
        if (!wantIds.length) { out.confirmed.push(k); continue; }
        var haveRaw = ('media-items' in echoed) ? echoed['media-items'] : null;
        if (haveRaw == null) {
          out.failed.push({ field: k, sent: wantIds, got: null, why: 'absent' });
          continue;
        }
        var have = (Array.isArray(haveRaw) ? haveRaw : [haveRaw]).map(function (x) {
          return (x && typeof x === 'object') ? String(x.id || x._id || '') : String(x);
        });
        var missing = wantIds.filter(function (id) { return have.indexOf(String(id)) === -1; });
        if (missing.length) {
          out.failed.push({ field: k, sent: wantIds, got: have,
                            why: 'inline images not attached: ' + missing.join(', ') });
        } else {
          out.confirmed.push(k);
        }
        continue;
      }

      // v1.11.10 — event dates are stored as one date-time; compare the
      // part this key holds, read back in the title's time zone.
      if (S.assetType === 'event' && EV_DATE_KEYS.indexOf(k) !== -1) {
        var back = eventDatesFrom(echoed)[k] || '';
        var sentD = String(sentFields[k] || '');
        if (back === sentD) out.confirmed.push(k);
        else out.failed.push({ field: k, sent: sentD, got: back, why: back ? 'mismatch' : 'absent' });
        continue;
      }
      if (S.assetType === 'event' && k === 'mainImageMediaId') {
        var mi = echoed['media-items'];
        var have2 = (Array.isArray(mi) ? mi : (mi ? [mi] : [])).map(function (x) { return (x && typeof x === 'object') ? String(x.id || '') : String(x); });
        if (!sentFields[k] || have2.indexOf(String(sentFields[k])) !== -1) out.confirmed.push(k);
        else out.failed.push({ field: k, sent: sentFields[k], got: have2, why: 'mismatch' });
        continue;
      }
      var slugs = verifySlugsFor(k);
      if (!slugs.length) {
        out.failed.push({ field: k, sent: sentFields[k], got: null, why: 'unmapped' });
        continue;
      }

      // v1.9.0 — rich text is compared by what it says, not how it is
      // marked up. Webflow normalises HTML on write, so a byte compare
      // calls a good save failed. Stripping tags still catches a body
      // that never landed, which is what the check is for.
      var rich = (k === 'bodyHtml');
      var want = rich ? verifyRichText(sentFields[k]) : verifyNormalize(sentFields[k]);
      var hit = false, saw = null, present = false;
      for (var i = 0; i < slugs.length; i++) {
        if (!(slugs[i] in echoed)) continue;
        present = true;
        saw = echoed[slugs[i]];
        if ((rich ? verifyRichText(saw) : verifyNormalize(saw)) === want) { hit = true; break; }
      }
      // v1.11.5 — a cleared field (or a switch turned off) comes back
      // ABSENT: Webflow omits empty fields from fieldData.
      if (!hit && !present && (want === '' || want === 'false')) hit = true;
      if (hit) out.confirmed.push(k);
      else out.failed.push({
        field: k, sent: sentFields[k], got: saw,
        why: present ? 'mismatch' : 'absent'
      });
    }
    out.ok = out.failed.length === 0;
    return out;
  }

  /* v1.5.40 — attach one gallery image and CONFIRM the stamp.
     Resolves { id, ok, roleWritten, inMediaItems }. Never throws;
     a failed item is reported, not swallowed. */
  function attachGalleryImage(mediaId) {
    var url  = CFG.tenant.makeStudio();
    var hash = CFG.tenant.roleHash('galleryImage');
    if (!hash) {
      return Promise.resolve({ id: mediaId, ok: false,
        why: 'TA_CONFIG.optionIds.componentRole.galleryImage missing' });
    }
    return fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        action:        'attachComponent',
        assetType:     'article',
        articleItemId: S.article.id,
        mediaItemId:   mediaId,
        componentRole: hash,
        titleSlug:     CFG.tenant.titleSlug(),
        taItemId:      CFG.tenant.taItemId(),
        asfVersion:    VERSION
      })
    })
    .then(function (r) { return r.text().then(function (t) { return { ok: r.ok, txt: t }; }); })
    .then(function (r) {
      var j = null;
      try { j = JSON.parse(r.txt); } catch (e) {}
      if (!r.ok || !j || j.ok !== true) {
        return { id: mediaId, ok: false,
                 why: (j && j.error) || String(r.txt).substr(0, 80) || 'no confirmation' };
      }
      // The role must be the one we asked for, echoed from the record
      // the scenario just wrote. A literal "ok" is not evidence.
      if (String(j.roleWritten || '') !== hash) {
        return { id: mediaId, ok: false, why: 'role not stamped (got "' +
                 (j.roleWritten || 'nothing') + '")' };
      }
      var inList = Array.isArray(j.mediaItems)
        ? j.mediaItems.map(function (x) { return (x && x.id) ? x.id : String(x); })
            .indexOf(mediaId) !== -1
        : false;
      if (!inList) return { id: mediaId, ok: false, why: 'not appended to media-items' };
      return { id: mediaId, ok: true, roleWritten: j.roleWritten };
    })
    .catch(function (e) { return { id: mediaId, ok: false, why: e.message }; });
  }

  // Sequential on purpose: each call read-modify-writes the same
  // media-items array, so parallel attaches lose entries.
  function attachGallerySequential(ids) {
    var results = [];
    return ids.reduce(function (chain, id) {
      return chain.then(function () {
        return attachGalleryImage(id).then(function (r) { results.push(r); });
      });
    }, Promise.resolve()).then(function () { return results; });
  }

  function verifyToast(res, sentCount) {
    // v1.11.0 — the Article form saves captions/alt first and leaves a
    // note here so one toast reports the whole Save.
    var extra = S.saveExtraNote || '';
    S.saveExtraNote = '';
    if (res.ok) {
      toast('Saved \u2014 ' + res.confirmed.length + ' field' +
            (res.confirmed.length === 1 ? '' : 's') + ' confirmed written' +
            (extra ? '; ' + extra : ''), 'success');
      return true;
    }
    var names = [], why = {};
    for (var i = 0; i < res.failed.length; i++) {
      names.push(res.failed[i].field);
      why[res.failed[i].why] = 1;
    }
    warn('SAVE NOT CONFIRMED \u2014 the scenario returned success but these ' +
         'fields are not in the echoed record', res.failed);
    var kinds = [];
    if (why.absent)      kinds.push('not written by the scenario');
    if (why.mismatch)    kinds.push('written with a different value');
    if (why.unmapped)    kinds.push('no slug mapping \u2014 cannot be verified');
    if (why['no-echo'])  kinds.push('scenario returned no record to check');
    toast('NOT SAVED: ' + names.slice(0, 6).join(', ') +
          (names.length > 6 ? ' +' + (names.length - 6) + ' more' : '') +
          ' \u2014 ' + kinds.join('; ') + '. See console.' +
          (extra ? ' (' + extra + ' \u2014 those did save.)' : ''), 'error');
    return false;
  }

  // v1.11.10 — changed keys an event or ad edit cannot send to G.
  function unsavableDirtyKeys() {
    var out = [];
    for (var k in S.dirtyFields) {
      if (!Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) continue;
      if (S.assetType === 'event' && !EVENT_G_KEYS[k] && k !== 'mainImageAlt') out.push(k);
      if (S.assetType === 'ad' && !AD_SAVE_KEYS[k] && !AD_SAVE_SKIP[k]) out.push(k);
    }
    return out;
  }

  function buildSavePayload(op) {
    var p = {
      // v1.5.0 (TD-216): edit-save contract for Scenario G updateAsset.
      action:    'updateAsset',
      assetType: S.assetType || 'article',
      itemId:    S.article.id || S.editAssetId || '',   // v1.5.9: race-proof
      titleSlug: CFG.tenant.titleSlug(),  // v1.5.1 — REQUIRED: Scenario G Data Store gate keys on this
      op:        op,                      // legacy / back-compat
      articleId: S.article.id || S.editAssetId || '',   // v1.5.9
      titleId:   S.article.mnlsId || null,
      version:   VERSION,
      fields:    {},                      // dirty-only; keyed by ASF STATE KEYS
      rtp:       {
        naState:     S.rtpNAState,
        manualState: S.rtpManualState
      },
      timestamp: new Date().toISOString()
    };
    // Only send fields the user actually changed (sparse payload).
    // Scenario G translates these state keys → Webflow slugs per type.
    for (var k in S.dirtyFields) {
      if (!Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) continue;
      if (op === 'save-draft' && GALLERY_PAYLOAD_KEYS[k]) continue;
      p.fields[k] = dirtyTo(k);
    }

    // v1.11.10 — EVENT: the keys G v8 takes. A change to any date or time
    // sends all four, so G works out the dt-* fields from a whole start
    // and end. The picture goes raw with its MEDIA id. No rtp.
    if (p.assetType === 'event') {
      var ef = {};
      Object.keys(p.fields).forEach(function (k) { if (EVENT_G_KEYS[k]) ef[k] = p.fields[k]; });
      if (EV_DATE_KEYS.some(function (k) { return k in ef; })) {
        EV_DATE_KEYS.forEach(function (k) { ef[k] = curVal(k) || ''; });
        // v1.12.9 — the pattern follows the dates; a stored Multiple stays.
        var isMulti = S.evPatternBase && S.evPatternBase === evPatternIdByLabel(EV_PATTERN_LABELS.multiple);
        var dp = isMulti ? '' : evDatePatternId();
        if (dp) ef.datePattern = dp;
      }
      if ('mainImageSrc' in ef || 'mainImageMediaId' in ef) {
        ef.mainImageSrc = stripUcTransforms(curVal('mainImageSrc') || '');
        ef.mainImageMediaId = curVal('mainImageMediaId') || '';
      }
      p.fields = ef;
      delete p.rtp;
      return p;
    }
    // v1.11.10 — AD: form keys renamed to the keys G v8 takes. A new
    // advertiser also sends the ad name it set and its name.
    if (p.assetType === 'ad') {
      var af = {};
      Object.keys(p.fields).forEach(function (k) {
        if (!AD_SAVE_KEYS[k]) return;
        var v = p.fields[k];
        if (/ImageSrc$/.test(k)) v = stripUcTransforms(v || '');
        af[AD_SAVE_KEYS[k]] = v;
      });
      if ('imageSrc' in af) {   // v1.12.24 (F2): the picture goes under the key of the ad's shape
        var esh = adShape(curVal('addType'));
        var ek = (esh && esh.key) || 'banner';
        af[ek + 'ImageSrc'] = af.imageSrc;
        af[ek + 'ImageMediaId'] = curVal('mainImageMediaId') || '';
        delete af.imageSrc;
      }
      if ('customerId' in af) {
        af.customerName = S.article.customerName || '';
        af.adName = composeAdName(S.article.customerName, curVal('adSetName')) || S.article.adName || '';   // v1.12.2
      }
      p.fields = af;
      delete p.rtp;
      return p;
    }

    // v1.11.5 — RE: dirty fields only, no Article image group. The
    // property image goes raw (as 104 writes it on create). Alt text
    // has no RE LISTINGS field. Price is cleaned for the Number field.
    if (p.assetType === 'realestate') {
      delete p.fields.mainImageAlt;
      delete p.fields.slug;
      if (Object.prototype.hasOwnProperty.call(p.fields, 'propertyPrice')) {
        p.fields.propertyPrice = cleanPrice(p.fields.propertyPrice);
      }
      if (Object.prototype.hasOwnProperty.call(p.fields, 'mainImageSrc')) {
        p.fields.mainImageSrc = stripUcTransforms(p.fields.mainImageSrc || '');
      }
      if (Object.prototype.hasOwnProperty.call(p.fields, 'hidePrice')) {
        p.fields.hidePrice = !!p.fields.hidePrice;
      }
      // v1.11.15 — Show phase tag goes to Webflow inverted.
      if (Object.prototype.hasOwnProperty.call(p.fields, 'showPhaseTag')) {
        p.fields.hidePhaseTag = !p.fields.showPhaseTag;
        delete p.fields.showPhaseTag;
      }
      delete p.rtp;
      return p;
    }

    // ── v1.5.44 — image group: ALWAYS SENT, TRANSFORM APPLIED ──
    // Scenario G 120 maps `main-image` as an object {url, alt}. An object
    // with an empty url CLEARS the image (proven by the old `main-image: {}`
    // mapping). Dirty-only would send that empty object on any save that
    // didn't touch the image, so the group rides on every save instead.
    //
    // The transforms live in CFG.transforms and are applied here rather
    // than in Make — Make's SetVar-built transform is what emitted a
    // malformed URL on empty input and failed the scenario.
    applyImageGroup(p.fields);

    // v1.9.0 — inline images in the body must stay attached to the
    // article. The retired updateArticleBody route scanned the HTML for
    // img[data-media-id] and merged them into media-items; that job moves
    // here. Sent only when the body itself is part of this save, so a
    // save that never touched the body leaves media-items alone.
    if (Object.prototype.hasOwnProperty.call(p.fields, 'bodyHtml')) {
      p.fields.inlineMediaIds = inlineMediaIdsFrom(p.fields.bodyHtml);
      if (!p.fields.bodyStatus) {
        var edited = ((CFG.tenant.cfg().optionIds || {}).bodyStatus || {}).edited || '';
        if (edited) p.fields.bodyStatus = edited;
      }
    }

    return p;
  }

  /* v1.9.0 — the MEDIA ids of images embedded in a body, deduped.
     Parsed in a detached element so the page is never touched. */
  function inlineMediaIdsFrom(html) {
    var out = [], seen = {};
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = html || '';
      var imgs = tmp.querySelectorAll('img[data-media-id]');
      for (var i = 0; i < imgs.length; i++) {
        var id = (imgs[i].getAttribute('data-media-id') || '').trim();
        if (id && !seen[id]) { seen[id] = true; out.push(id); }
      }
    } catch (e) { warn('inlineMediaIdsFrom failed', e); }
    // v1.11.0 — also read ids from Trix attachment data (see header).
    extractInlineMediaIds(html || '').forEach(function (id2) {
      if (!seen[id2]) { seen[id2] = true; out.push(id2); }
    });
    return out;
  }

  /* v1.5.44 — write the transformed image group into a payload fields bag.
     Mutates in place. No main image on the record => the whole group is
     OMITTED so Make leaves an imageless article alone. */
  function applyImageGroup(fields) {
    var a = S.article || {};
    var mainBase = stripUcTransforms(a.mainImageSrc || '');

    if (!mainBase) {
      delete fields.mainImageSrc;
      delete fields.mainImageAlt;
      delete fields.mainImageMediaId;
      delete fields.ogImageSrc;
      return;
    }

    // MAIN = OG unless the operator picked a dedicated social image.
    var ogBase = stripUcTransforms(a.ogImageSrc || '') || mainBase;

    fields.mainImageSrc     = applyUploadcareTransform(mainBase, '');   // v1.12.4: stored clean, sized where shown
    // v1.12.6 — no mainImageAlt: Scenario G no longer writes ARTICLES
    // alt-text-for-image. The Main alt saves on its MEDIA row (ta-asf-article).
    delete fields.mainImageAlt;
    fields.mainImageMediaId = a.mainImageMediaId || '';
    fields.ogImageSrc       = applyUploadcareTransform(ogBase,   ogTransform(a.ogCropAt));   // v1.12.5
  }
  // v1.12.5 — the OG crop at the editor's position ('Xp,Yp'), else smart_faces as before.
  function ogTransform(at) {
    var t = CFG.transforms.og;
    var m = /^(\d{1,3})p,(\d{1,3})p$/.exec(String(at || '').trim());
    if (!m || +m[1] > 100 || +m[2] > 100) return t;
    return t.replace(/(\/scale_crop\/\d+x\d+\/)[^\/]+\//, '$1' + m[1] + 'p,' + m[2] + 'p/');
  }

  // v1.11.12 — Webflow limit check and published:false reading.
  // v1.12.15 — the limits come from config/field-limits.json (P16).
  function limitText(h) {
    var d = document.createElement('div'); d.innerHTML = String(h || '');
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  var LIMITS = { state: 'idle', file: null, error: '', waiters: [], unmapped: {} };
  var LIMITS_PATH = 'config/field-limits.json';   // HC-P-A1-1 · where the inventory lives in the repo
  function limitsUrl() {
    var m = /^(https?:\/\/.*\/gh\/[^\/@]+\/[^\/@]+@[^\/]+\/)/.exec(SELF_SRC);
    if (m) return m[1] + LIMITS_PATH;
    return SELF_SRC ? SELF_SRC.replace(/[^\/]*$/, '') + LIMITS_PATH : '';
  }
  function loadLimits() {
    if (LIMITS.state === 'loading' || LIMITS.state === 'ready') return;
    var url = limitsUrl();
    if (!url) { LIMITS.state = 'error'; LIMITS.error = 'this page could not tell where ' + LIMITS_PATH + ' is'; flushLimitWaiters(); return; }
    LIMITS.state = 'loading';
    fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.types || !j.types.article) throw new Error('the file has no asset types');
      LIMITS.file = j; LIMITS.state = 'ready'; LIMITS.error = '';
      try { enforceLimits(); } catch (e) { warn('enforceLimits', e); }   // v1.12.19
      log('field limits loaded', url, j.builtAt || '');
      flushLimitWaiters();
      if (S.open) render();
    }).catch(function (e) {
      LIMITS.state = 'error'; LIMITS.error = (e && e.message) || String(e);
      warn('field limits did not load from ' + url, LIMITS.error);
      flushLimitWaiters();
    });
  }
  function flushLimitWaiters() {
    var w = LIMITS.waiters; LIMITS.waiters = [];
    w.forEach(function (fn) { try { fn(); } catch (e) { warn('field-limit waiter threw', e); } });
  }
  // v1.12.20 — the count goes down (Jeff, 28 Nov).
  function leftText(len, max) {
    var d = max - len;
    return d < 0 ? (-d).toLocaleString() + ' over' : d.toLocaleString() + ' left';
  }
  function leftClass(len, max) { return len >= max ? 'at' : (max - len) <= Math.max(3, Math.ceil(max * 0.15)) ? 'near' : ''; }
  function paintLeft(el) {
    var sp = el.__ixLeft; if (!sp) return;
    var max = parseInt(el.getAttribute('data-asf-lim'), 10) || 0, len = String(el.value || '').length;
    sp.textContent = leftText(len, max);
    sp.className = 'asf-left ' + leftClass(len, max);
  }
  function hasOwnCounter(el) {
    if (el.hasAttribute('data-a2-f')) return true;   // the Article form's rows carry their own count
    var f = closestEl(el, '.asf-field') || el.parentNode;
    return !!(f && f.querySelector && f.querySelector('.asf-charcount,.asf-char-counter,.asf-trix-charcount,.asf2-count'));
  }
  // v1.12.19 — Jeff, 28 Nov: a limit stops the typing, on every asset form.
  var _limToastAt = 0;
  function limToast(label, max) {
    var now = Date.now(); if (now - _limToastAt < 2500) return; _limToastAt = now;
    toast(label + ' is limited to ' + max.toLocaleString() + ' characters. Anything past that was not added.', 'info');
  }
  function limitByKey(k) {
    var l = limitsFor(S.assetType || 'article');
    for (var i = 0; i < l.length; i++) if (l[i].k === k) return l[i];
    return null;
  }
  function enforceLimits() {
    if (!S.overlay || LIMITS.state !== 'ready') return;
    limitsFor(S.assetType || 'article').forEach(function (d) {
      if (d.html) return;
      var els = S.overlay.querySelectorAll('[data-asf-field="' + d.k + '"],[data-a2-f="' + d.k + '"]');
      Array.prototype.forEach.call(els, function (el) {
        var ok = el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|url|email|tel|)$/.test(el.type || ''));
        if (!ok) return;
        if (el.getAttribute('maxlength') !== String(d.max)) el.setAttribute('maxlength', String(d.max));
        el.setAttribute('data-asf-lim', String(d.max));
        // v1.12.20 — a limited field with no counter of its own gets one under it
        if (!el.__ixLeft && !hasOwnCounter(el)) {
          var sp = document.createElement('span');
          sp.setAttribute('aria-live', 'polite');
          el.parentNode.insertBefore(sp, el.nextSibling);
          el.__ixLeft = sp;
          el.addEventListener('input', function () { paintLeft(el); });
        }
        paintLeft(el);
      });
    });
    bindLimitGuards();
  }
  function bindLimitGuards() {
    if (!S.overlay || S.overlay.__ixLimBound) return;
    S.overlay.__ixLimBound = true;
    // a paste past the limit: the browser cuts it at maxlength; say so
    S.overlay.addEventListener('paste', function (e) {
      var el = e.target;
      if (!el || !el.getAttribute) return;
      var max = parseInt(el.getAttribute('maxlength'), 10);
      if (!max || !el.hasAttribute('data-asf-lim')) return;
      var add = ((e.clipboardData || window.clipboardData) && (e.clipboardData || window.clipboardData).getData('text')) || '';
      var keep = String(el.value || '').length - Math.abs((el.selectionEnd || 0) - (el.selectionStart || 0));
      if (keep + add.length > max) {
        var k = el.getAttribute('data-asf-field') || el.getAttribute('data-a2-f');
        var d = limitByKey(k);
        limToast(d ? d.label : 'This field', max);
      }
    }, true);
    // rich text: a change that passes the limit is taken back
    document.addEventListener('trix-change', function (e) {
      var ed = e.target;
      if (!S.overlay || !ed || !S.overlay.contains(ed) || !ed.editor) return;
      var d = limitByKey(S.assetType === 'event' ? 'eventDescription' : 'bodyHtml');
      if (!d) return;
      var n = Math.max(0, ed.editor.getDocument().toString().length - 1);
      var prev = typeof ed.__ixLen === 'number' ? ed.__ixLen : null;
      if (n > d.max && prev !== null && n > prev && ed.__ixGood) {
        var snap = ed.__ixGood;
        setTimeout(function () { try { ed.editor.loadSnapshot(snap); } catch (x) { warn('limit undo', x); } }, 0);
        limToast(d.label, d.max);
        return;
      }
      ed.__ixLen = n;
      if (n <= d.max) ed.__ixGood = ed.editor.getSnapshot();
    }, true);
  }
  function whenLimits(fn) {
    if (LIMITS.state === 'ready' || LIMITS.state === 'error') { fn(); return; }
    LIMITS.waiters.push(fn); loadLimits();
  }
  function limitsReady() { return LIMITS.state === 'ready'; }
  function hydrateMapFor(type) {
    return type === 'ad' ? AD_HYDRATE_MAP : type === 'event' ? EV_HYDRATE_MAP
         : type === 'realestate' ? RE_HYDRATE_MAP : ARTICLE_HYDRATE_MAP;
  }
  // The form key that writes a Webflow slug, from the hydrate map.
  function keyForSlug(map, slug) {
    for (var k in map) {
      if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
      var v = map[k];
      if (v === slug || (Object.prototype.toString.call(v) === '[object Array]' && v.indexOf(slug) > -1)) return k;
    }
    return '';
  }
  // [{ k, slug, label, max, html, required }] for one asset type; [] until the file is in.
  function limitsFor(type) {
    type = type || S.assetType || 'article';
    if (LIMITS.state !== 'ready') return [];
    var t = (LIMITS.file.types || {})[type], map = hydrateMapFor(type), out = [];
    ((t && t.fields) || []).forEach(function (f) {
      if (f.enforce === false) return;
      var k = keyForSlug(map, f.slug);
      if (!k) {
        if (!LIMITS.unmapped[type + ':' + f.slug]) { LIMITS.unmapped[type + ':' + f.slug] = 1; log('field limit not on this form', type, f.slug, f.limit); }
        return;
      }
      // Webflow labels can carry marker symbols (e.g. an orange dot); the form shows the words only.
      var label = String(f.label || f.slug).replace(/^[^A-Za-z0-9]+/, '').trim() || f.slug;
      out.push({ k: k, slug: f.slug, label: label, max: f.limit, html: !!f.rich, required: !!f.required });
    });
    return out;
  }
  // { ready, error, over: [{ k, label, n, max }] } for the open form.
  function limitCheck() {
    if (LIMITS.state !== 'ready') return { ready: false, error: LIMITS.state === 'error' ? LIMITS.error : '', over: [] };
    var over = [];
    limitsFor(S.assetType || 'article').forEach(function (d) {
      var v = curVal(d.k); v = v == null ? '' : String(v);
      var n = d.html ? limitText(v).length : v.length;
      if (n > d.max) over.push({ k: d.k, slug: d.slug, label: d.label, n: n, max: d.max });
    });
    return { ready: true, error: '', over: over };
  }
  function overWebflowLimits() {
    return limitCheck().over.map(function (o) { return o.label + ' is ' + o.n + ' characters (limit ' + o.max + ')'; });
  }
  // True = Save must stop. Never lets a Save through without the check.
  function blockedByLimits() {
    if (LIMITS.state === 'loading' || LIMITS.state === 'idle') {
      loadLimits();
      toast('Checking Webflow\u2019s field limits first. Press Save again in a moment.', 'info');
      return true;
    }
    if (LIMITS.state === 'error') {
      var why = LIMITS.error;
      LIMITS.state = 'idle'; loadLimits();   // the next Save tries again
      toast('NOT SAVED: the field-limit list (' + LIMITS_PATH + ') could not be read (' + why + '), so the limits cannot be checked. Nothing was sent. Press Save again; if it keeps failing, tell Jeff.', 'error');
      return true;
    }
    var bad = overWebflowLimits();
    if (!bad.length) return false;
    toast('Too long for Webflow, which would refuse to publish it: ' + bad.join('; ') + '. Shorten, then Save.', 'error');
    return true;
  }
  function publishFail(j) {
    if (!j || j.published !== false) return '';
    return 'Webflow refused to publish it (' + (j.publishError || 'no reason given') +
      '). Usually a field is over its Webflow limit. Fix it and Save again.';
  }

  function commitSaveDraft() {
    if (S.saving) return;
    if (blockedByLinks()) return;   // v1.12.30

    // v1.0.10: create mode → goes through createArticle path instead
    // v1.2.0: dispatch by assetType
    if (S.mode === 'create') {
      if (blockedByLimits()) return;   // v1.11.12
      if (S.assetType === 'realestate') { commitCreateRE(); return; }
      if (S.assetType === 'event')      { commitCreateEV(); return; }
      if (S.assetType === 'ad')         { commitCreateADS(); return; }
      commitCreateArticle();
      return;
    }

    if (!hasDirty() && !hasRTPChange()) {
      toast('No changes to save', 'info');
      return;
    }
    if (blockedByLimits()) return;   // v1.11.12

    // v1.5.0 (TD-216): article edit-save is LIVE via Scenario G updateAsset.
    // ad/event/RE save-routes are not wired yet (pending write-slug
    // confirmation from the TD-211 hydrate test) — gate them with a clear
    // message rather than POSTing to a route that can't handle them.
    // v1.11.5 — RE edits save through Scenario G updateAsset (RE route).
    // v1.11.10 — events and ads save through Scenario G v8 too. A changed
    // field G does not take stops the save and is named, rather than
    // being dropped quietly.
    if (S.assetType === 'event' || S.assetType === 'ad') {
      var notSaved = unsavableDirtyKeys();
      if (notSaved.length) {
        toast('These changes cannot be saved yet: ' + notSaved.join(', ') + '. Cancel them, then save.', 'error');
        return;
      }
    }
    if (S.assetType === 'realestate' &&
        !curVal('listingPhase') && !String(curVal('propertyStatus') || '').trim()) {
      toast('Choose a Listing phase or write a Phase note', 'error');
      return;
    }

    var endpoint = CFG.tenant.makeStudio();  // Scenario G (lazy tenant read)
    if (!endpoint) {
      toast('Save unavailable — Scenario G (makeStudio) not configured', 'error');
      warn('commitSaveDraft: makeStudio endpoint missing');
      return;
    }

    var payload = buildSavePayload('save-draft');
    log('updateAsset payload → Scenario G', payload);

    S.saving = true;
    setSaveButtonState('saving');

    fetch(endpoint, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (body) {
        S.saving = false;
        // v1.11.12 — a refused publish is a failed save; edits stay dirty.
        var _gpf = publishFail(body);
        if (_gpf) { setSaveButtonState('idle'); render(); toast('Saved as a draft, but ' + _gpf, 'error'); return; }

        // v1.5.39 — TOAST-TRUTH. Do not believe the reply; check it.
        // body.article is Scenario G's echo of the post-update record,
        // keyed by Webflow slug.
        var echoed = (body && body.article) ? body.article : null;
        var vres   = verifySave(payload.fields, echoed);

        if (!vres.ok) {
          // The write did not land. Keep the form open, keep the user's
          // edits, keep them dirty, and say exactly what failed. Closing
          // here is how the previous version destroyed unsaved work while
          // claiming success.
          setSaveButtonState('idle');
          verifyToast(vres, Object.keys(payload.fields).length);
          render();
          return;
        }

        // Article write confirmed. Gallery is a separate, per-image
        // round trip that stamps the MEDIA role FIRST and echoes what it
        // wrote. Nothing is toasted until every image comes back
        // confirmed \u2014 stamp, then determine success, then display.
        var galleryIdsToAttach = [];
        if (S.dirtyFields && S.dirtyFields.galleryMediaIds) {
          var gv = dirtyTo('galleryMediaIds');
          if (Array.isArray(gv)) galleryIdsToAttach = gv.slice();
        }

        var adopt = function () {
          if (echoed && typeof echoed === 'object') {
            for (var k in echoed) {
              if (Object.prototype.hasOwnProperty.call(echoed, k)) {
                S.article[k] = echoed[k];
              }
            }
          }
          S.dirtyFields   = {};
          S.dirtySections = {};
          snapshotOriginals();
          render();
        };

        if (!galleryIdsToAttach.length) {
          adopt();
          verifyToast(vres, Object.keys(payload.fields).length);
        } else {
          setSaveButtonState('saving');
          toast('Attaching ' + galleryIdsToAttach.length +
                ' gallery image' + (galleryIdsToAttach.length === 1 ? '' : 's') +
                '\u2026', 'info');
          return attachGallerySequential(galleryIdsToAttach).then(function (rs) {
            var bad = rs.filter(function (r) { return !r.ok; });
            if (bad.length) {
              setSaveButtonState('idle');
              warn('gallery attach NOT confirmed', bad);
              toast('Article saved, but ' + bad.length + ' of ' + rs.length +
                    ' gallery image' + (rs.length === 1 ? '' : 's') +
                    ' did not attach \u2014 ' + bad[0].why + '. See console.', 'error');
              render();
              return;
            }
            adopt();
            toast('Saved \u2014 ' + vres.confirmed.length + ' field' +
                  (vres.confirmed.length === 1 ? '' : 's') + ' and ' + rs.length +
                  ' gallery image' + (rs.length === 1 ? '' : 's') +
                  ' confirmed written', 'success');
            closeAfterSuccess();
          });
        }
        // v1.5.6: announce the save so the Asset Workbench (or any
        // listener) can re-read fresh data. Fire BEFORE close.
        try {
          window.dispatchEvent(new CustomEvent('inbx:asset-saved', {
            detail: { assetType: S.assetType || 'article', itemId: S.article && S.article.id }
          }));
        } catch (e) { warn('asset-saved dispatch failed', e); }
        // v1.3.4: close ASF on save-draft success; error path keeps it
        // open. v1.5.39 — only a VERIFIED write reaches this line.
        closeAfterSuccess();
      })
      .catch(function (err) {
        S.saving = false;
        setSaveButtonState('idle');
        warn('save-draft failed', err);
        var sExtra = S.saveExtraNote || '';
        S.saveExtraNote = '';
        toast('Save failed — ' + (err && err.message ? err.message : 'unknown error') +
              (sExtra ? ' (' + sExtra + ' \u2014 those did save.)' : ''), 'error');
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.0.10 — Create Article (first save in create mode)
  //
  //  Posts to Scenario G (window.TA_CONFIG.makeStudio) with
  //  action: 'createArticle'. Carries the full S.article object
  //  as fields. On success, the Make scenario creates the Webflow
  //  CMS record and returns { ok: true, articleItemId: '<new id>' }.
  //  ASF then flips S.mode → 'edit' and stores the new id so
  //  subsequent saves use the normal save-draft path.
  //
  //  Make route to build: 'createArticle' on Scenario G. Until it
  //  exists, payload is logged + error toast surfaces.
  // ═══════════════════════════════════════════════════════════════
  // ═══════════════════════════════════════════════════════════════
  //  v1.3.15 — INLINE IMAGE MEDIA-ID EXTRACTION
  //  RTE-inserted inline images are real MEDIA records whose IDs live
  //  embedded in the body HTML as data-media-id="…" inside each
  //  <figure>. Scenario 104 needs these as a flat array so its new
  //  Route 4 (inline iterator) can flip each MEDIA to In Use, stamp
  //  component-role = Interior Image, and append it to the article's
  //  media-items forward link. We extract here (client-side, from the
  //  HTML we already hold in S) rather than have Make regex the HTML —
  //  reliable, and ASF already owns this string. De-duped; preserves
  //  first-seen order. Reusable across all asset-type commit paths.
  // ═══════════════════════════════════════════════════════════════
  function extractInlineMediaIds(html) {
    if (!html || typeof html !== 'string') return [];
    var ids = [];
    var seen = {};
    function add(id) {
      id = (id || '').trim();
      if (id && !seen[id]) { seen[id] = true; ids.push(id); }
    }
    // v1.5.17: ROOT CAUSE of the empty inlineMediaIds. Trix serializes the
    // inline image inside a data-trix-attachment JSON blob, and the quote
    // before the id is BACKSLASH-escaped entity form:
    //   data-media-id=\&quot;6a3ba24a8ecc55be14283a60\&quot;
    // The v1.5.15 reQuot expected =&quot; with NO backslash, so it matched
    // ZERO ids on real bodies → inlineMediaIds came through [] → Scenario 104
    // never flipped inlined MEDIA to In Use / stamped the article. Confirmed
    // against the live "Family Business" create payload (two inlined images,
    // both missed).
    //
    // Fix: anchor on the id itself. Webflow item ids are always 24-char
    // lowercase hex, so we match data-media-id = <optional backslash> <any
    // quote form> <24-hex id>. This is immune to the surrounding quote/escape
    // junk regardless of how Trix nests it. Quote forms covered:
    //   ="x"   =\"x\"   =&quot;x&quot;   =\&quot;x\&quot;   =&#39;x&#39;
    var reId = /data-media-id\s*=\s*\\?(?:&quot;|&#39;|["'])([0-9a-f]{24})/g;
    var m;
    while ((m = reId.exec(html)) !== null) add(m[1]);
    return ids;
  }

  function commitCreateArticle() {
    // v1.0.12: read field values from dirtyFields (the user-typed
    // values) with fallback to S.article. handleFieldEdit() writes
    // to dirtyFields, NOT to S.article, so reading S.article alone
    // misses everything the user typed.
    function curVal(k) {
      if (S.dirtyFields && Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) {
        return dirtyTo(k);
      }
      return S.article ? S.article[k] : undefined;
    }

    var currentName = curVal('name');
    if (!currentName || !String(currentName).trim()) {
      toast('Title is required to create an article', 'error');
      return;
    }
    var url = CFG.tenant.makeCreateAssets();

    var payload = {
      action:         'createAsset',     // v1.0.13: was 'createArticle'
      assetType:      'article',          // v1.0.13: selects Make router branch
      titleSlug:      CFG.tenant.titleSlug(),
      taItemId:       CFG.tenant.taItemId(),
      source:         'asf-v' + VERSION,
      // Full field set — Make scenario takes what it needs
      fields: {
        name:             currentName,
        slug:              curVal('slug'),
        subtitle:          curVal('subtitle'),
        bannerStatement:   curVal('bannerStatement'),
        teaser:            curVal('teaser'),
        shortSummary:      curVal('shortSummary'),
        printIssueSource:  curVal('printIssueSource'),
        ctaButton:         curVal('ctaButton'),
        ctaText:           curVal('ctaText'),
        ctaUrl:            curVal('ctaUrl'),
        writerName:        curVal('writerName'),
        writerTitle:       curVal('writerTitle'),
        cowriterName:      curVal('cowriterName'),
        cowriterTitle:     curVal('cowriterTitle'),
        photographer:      curVal('photographer'),
        showPhotoCredits:  curVal('showPhotoCredits'),
        hideWriterTitles:     !!curVal('hideWriterTitles'),       // v1.12.22: was never sent on create
        showBusinessInByline: !!curVal('showBusinessInByline'),   // v1.12.22: was never sent on create
        noByline:             !!curVal('noByline'),               // v1.12.22 (ASF Rethink A3)
        // v1.5.56 — subTitleNA / bannerStatementNA / bodyComplete are no
        // longer written. Delete sub-title-na-2, the banner N/A field and
        // body-complete-2 from the CMS only AFTER this is live, or saves
        // will 400 on fields ASF still sends.
        // v1.0.14: CMS refs — ref pickers write directly to S.article
        // (not to dirtyFields), so we read from S.article here. In
        // create mode the ref picker short-circuits the Scenario G
        // call; values just sit on S.article until they travel out
        // here on first save.
        // v1.7.2 — the section. Same pattern as every other ref here:
        // the picker writes to S.article, so read it from there.
        sectionId:         (S.article && S.article.sectionId)      || '',
        sectionName:       (S.article && S.article.sectionName)    || '',
        customerId:        (S.article && S.article.customerId)     || '',
        customerName:      (S.article && S.article.customerName)   || '',
        productId:         (S.article && S.article.productId)      || '',
        productName:       (S.article && S.article.productName)    || '',
        mnlsId:            (S.article && S.article.mnlsId)         || '',
        mnlsName:          (S.article && S.article.mnlsName)       || '',
        newsletterId:      (S.article && S.article.newsletterId)   || '',
        newsletterName:    (S.article && S.article.newsletterName) || '',
        newsletterDate:    (S.article && S.article.newsletterDate) || '',
        revenueType:       (S.article && S.article.revenueType)    || '',
        // v1.11.0 — Paid Article switch (ARTICLES paid-article). Scenario 104
        // maps it; the OBLIGATION is linked after create (S.afterCreate).
        isPaid:            !!curVal('isPaid'),
        // v1.0.15: body content from create-mode local body editor.
        // bodyHtml is the full RTE-edited HTML, bodyStatus reflects
        // whether the user actually edited (anything beyond empty
        // string).
        bodyHtml:          (S.article && S.article.bodyHtml)       || '',
        bodyStatus:        (S.article && S.article.bodyHtml && S.article.bodyHtml.replace(/<[^>]+>/g, '').trim()) ? 'Edited' : 'Empty',
        // v1.0.16: media flags + classification
        photoEssay:        curVal('photoEssay'),
        videoArticle:      curVal('videoArticle'),
        // v1.5.49 — Photo Essay gallery, ordered, hero INCLUDED.
        // Route 6 (104 v9.3) stamps every id here with the Gallery
        // Image role, which is what the article template's Polaroid
        // script filters on. The hero is deliberately in this list:
        // it must carry the Gallery Image role so it renders as the
        // first Polaroid. Route 2 also attaches it as the main image
        // and runs FIRST, so the gallery stamp is the surviving one.
        // The old comment here claimed the hero must be excluded to
        // avoid a double render — that is handled on the page now,
        // by hiding al-article-image on photo essays.
        // v1.5.60 — order IS the hero. ids[0] is the hero; no
        // separate key ships, and none is expected downstream.
        galleryMediaIds:    galleryPayloadIds(),
        videoUrl:          curVal('videoUrl') || '',
        audioUrl:          curVal('audioUrl') || '',
        searchType:        curVal('searchType') || '',
        // v1.1.5 — main + OG image picks. Currently consumed in
        // create mode by setMainImageFromMedia / setOgImageFromMedia
        // which set S.article.{mainImageSrc, mainImageMediaId,
        // ogImageSrc, ogImageMediaId}. Scenario 104 doesn't attach
        // these yet (HC-16 deferred); plumbed for forward
        // compatibility so the moment the scenario is extended, the
        // attach path works without further JS changes.
        mainImageMediaId:  (S.article && S.article.mainImageMediaId) || '',
        mainImageSrc:      (S.article && S.article.mainImageSrc)     || '',
        mainImageAlt:      curVal('mainImageAlt') || '',
        ogImageMediaId:    (S.article && S.article.ogImageMediaId)   || '',
        ogImageSrc:        (S.article && S.article.ogImageSrc)       || '',
        // v1.3.15 — inline body-image MEDIA ids for Scenario 104 Route 4.
        // Each is flipped to In Use + stamped component-role Interior
        // Image + appended to article.media-items (forward link) by 104.
        // Extracted from the RTE body HTML we already hold; de-duped.
        inlineMediaIds:    extractInlineMediaIds((S.article && S.article.bodyHtml) || ''),
        // v1.5.16 — id of the text/body MEDIA this article was built from.
        // Scenario 104's text route flips it to In Use, stamps component-role
        // articleBodyHtml, and links it to the article (media-items + ref).
        // Empty when the article wasn't created from a text MEDIA source.
        bodyMediaId:       S.bodyMediaId || ''
      }
    };
    log('createAsset payload', payload);

    if (!url) {
      toast('Create Assets endpoint not configured — add TA_CONFIG.makeCreateAssets', 'error');
      console.log('[ASF v' + VERSION + '] would POST createAsset →', payload);
      return;
    }

    S.saving = true;
    setSaveButtonState('saving');

    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j;
        try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) {
          // v1.0.13: surface what Make actually returned so we can debug
          console.warn('[ASF v' + VERSION + '] createAsset unexpected response:', body);
          throw new Error('Scenario 104 did not confirm createAsset — see console for raw response. Check the scenario\'s execution history in Make.com for the actual error.');
        }
        var newId = j.itemId || j.articleItemId || j.articleId || null;  // v1.0.13: prefer itemId
        var aPf = publishFail(j);   // v1.11.12
        if (!newId) {
          throw new Error('createAsset succeeded but no itemId returned in response');
        }

        // v1.0.12: BEFORE clearing dirtyFields, apply them to S.article
        // so the user's typed values persist into edit mode.
        if (S.dirtyFields) {
          for (var k in S.dirtyFields) {
            if (Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) {
              S.article[k] = dirtyTo(k);
            }
          }
        }

        // Flip to edit mode for subsequent saves
        S.article.id = newId;
        if (S.caller) { S.caller.created = newId; S.caller.name = S.article.name || ''; }   // v1.11.7
        draftDone('article', newId);   // v1.12.32
        S.mode = 'edit';
        S.saving = false;
        S.dirtyFields   = {};
        S.dirtySections = {};
        snapshotOriginals();
        render();
        var cExtra = S.saveExtraNote || '';
        S.saveExtraNote = '';
        // v1.11.0 — a paid article connects or creates its OBLIGATION
        // now that it has an id. Nothing closes until that answers.
        var cAfter = S.afterCreate;
        S.afterCreate = null;
        var cDone = function (r) {
          if (r && r.note) cExtra = cExtra ? cExtra + '; ' + r.note : r.note;
          if (aPf) {   // v1.11.12 — created, not published: say so, stay open
            setSaveButtonState('idle');
            render();
            toast('Article created as a draft, but ' + aPf + (cExtra ? ' (' + cExtra + ')' : ''), 'error');
            return false;
          }
          if (r && r.ok === false) {
            setSaveButtonState('idle');
            render();
            toast('Article created \u2014 drafted as "' + (S.article.name || 'Untitled') + '", but ' + r.error +
                  (cExtra ? ' (' + cExtra + ' \u2014 those did save.)' : ''), 'error');
            return false;
          }
          toast('Article created \u2014 drafted as "' + (S.article.name || 'Untitled') + '"' +
                (cExtra ? '; ' + cExtra : ''), 'success');
          return true;
        };
        var cAfterP = (typeof cAfter === 'function')
          ? Promise.resolve().then(function () { return cAfter(newId); }).catch(function (e) {
              return { ok: false, error: 'obligation step threw \u2014 ' + (e && e.message ? e.message : 'unknown') };
            })
          : Promise.resolve(null);
        return cAfterP.then(function (r) {
        // v1.11.7 — a failed OBLIGATION step keeps the form open, as before.
        if (r && r.ok === false) { cDone(r); return; }
        var _wbType = j.assetType || 'article';
        var _wbId   = newId;
        var hook = S.caller && S.caller.afterCreate;
        var noWb = !!(S.caller && S.caller.noWorkbench);
        if (S.caller) S.caller.afterCreate = null;   // runs once per create
        var hookP = (typeof hook === 'function')
          ? Promise.resolve().then(function () {
              return hook(newId, { name: S.article.name || '', assetType: _wbType });
            }).catch(function (e) {
              return { ok: false, error: 'the follow-up step threw \u2014 ' + (e && e.message ? e.message : 'unknown') };
            })
          : Promise.resolve(null);
        return hookP.then(function (h) {
        if (h && h.ok === false && aPf) { cDone(null); return; }   // v1.11.12 — publish refusal first; stay open
        if (h && h.ok === false) {
          // The article exists. Say what did not follow; the caller retries.
          if (r && r.note) cExtra = cExtra ? cExtra + '; ' + r.note : r.note;
          toast('Article created \u2014 drafted as "' + (S.article.name || 'Untitled') + '", but ' +
                (h.error || 'the follow-up step failed') + (cExtra ? ' (' + cExtra + ')' : ''), 'error');
        } else {
          var r2 = r ? { ok: r.ok, note: r.note } : null;
          if (h && h.note) r2 = { ok: true, note: (r2 && r2.note) ? r2.note + '; ' + h.note : h.note };
          if (!cDone(r2)) return;
        }
        // v1.3.17 — post-submit redirect to the Asset Workbench for the
        // just-created asset (decision: redirect to the thing you made).
        // v1.11.7: skipped when the caller asked (noWorkbench), so the
        // operator lands back where the form was opened from.
        setTimeout(function () {
          publicClose();
          if (noWb) return;
          if (window.InbxAssetWorkbench && typeof window.InbxAssetWorkbench.open === 'function') {
            window.InbxAssetWorkbench.open({ assetType: _wbType, assetId: _wbId });
          }
        }, 350);
        });
        });
      })
      .catch(function (err) {
        S.saving = false;
        setSaveButtonState('idle');
        warn('createAsset failed', err);
        var fExtra = S.saveExtraNote || '';
        S.saveExtraNote = '';
        toast('Create failed — ' + (err && err.message ? err.message : 'unknown error') +
              (fExtra ? ' (' + fExtra + ' \u2014 those did save.)' : ''), 'error');
      });
  }

  // v1.5.61 — commitPublishAndSlot() REMOVED. It was bound to
  // data-asf-action="publish"; nothing in this file ever rendered a
  // button with that action. Dead handler, stub endpoint, guarded on a
  // disabled dropdown. ASF has Save draft and Cancel only.

  function setSaveButtonState(state) {
    // v1.11.0 — the Article form draws its own Save.
    var AFs = articleModule();
    if (S.assetType === 'article' && AFs && AFs.onSaveState) {
      try { AFs.onSaveState(state); } catch (e) {}
    }
    // v1.5.61 — the 'publish' button never existed; only Save draft.
    // v1.11.5 — animated spinner while saving (standing rule: every
    // submission shows visible progress). The idle label is restored
    // from what the button said before, so "Create listing" stays.
    var btn = qs(S.overlay, '[data-asf-action="save-draft"]');
    if (state === 'saving') {
      if (btn) {
        if (!btn.getAttribute('data-asf-idle-label')) btn.setAttribute('data-asf-idle-label', btn.textContent);
        btn.disabled = true;
        btn.innerHTML = '<span class="asf-upload-spin"></span>' + (S.mode === 'create' ? 'Creating\u2026' : 'Saving\u2026');
      }
    } else {
      if (btn) {
        btn.disabled = false;
        btn.textContent = btn.getAttribute('data-asf-idle-label') || 'Save draft';
        btn.removeAttribute('data-asf-idle-label');
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  NEWSLETTER LIST (TD-176 / HC-16)
  //
  //  Fires on overlay open. While HC-16 is a placeholder, we fall
  // v1.5.61 — fetchNewsletters() REMOVED with HC-16.

  // ═══════════════════════════════════════════════════════════════
  //  sessionStorage RESTORE — post-RTE-reload
  //
  //  Flow: ASF → Edit body → writes sessionStorage → Studio launches
  //  InbxRTE → user saves → Scenario G runs → page reloads → this
  //  script re-initializes → restore() checks storage, finds a fresh
  //  context (< CFG.sessionRestoreMaxAge), and re-opens the ASF on
  //  the same article.
  // ═══════════════════════════════════════════════════════════════
  function tryRestore() {
    try {
      var raw = sessionStorage.getItem(CFG.sessionStorageKey);
      if (!raw) return;
      var ctx = JSON.parse(raw);
      // One-shot — always clear, so a stale key doesn't keep firing.
      sessionStorage.removeItem(CFG.sessionStorageKey);
      if (!ctx || !ctx.articleId) return;
      var age = Date.now() - (ctx.ts || 0);
      if (age > CFG.sessionRestoreMaxAge) {
        log('restore: context too old, skipping (age=' + age + 'ms)');
        return;
      }
      // Defer until the article wrapper is in the DOM. Webflow CMS
      // collections render server-side, so they're present at
      // DOMContentLoaded — but be defensive.
      var attempt = function (tries) {
        var wrap = document.querySelector('.articles-wrapper[data-article-id="' + ctx.articleId + '"]');
        if (wrap) {
          publicOpen({ articleId: ctx.articleId });
          // Inform the user this is a continuation.
          setTimeout(function () { toast('Body saved · returned to ASF', 'success'); }, 150);
          return;
        }
        if (tries < 20) setTimeout(function () { attempt(tries + 1); }, 100);
        else warn('restore: article wrapper never appeared for', ctx.articleId);
      };
      attempt(0);
    } catch (e) {
      warn('restore: sessionStorage read/parse failed', e);
    }
  }

  // Run restore on DOM-ready (or immediately if already ready).
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryRestore);
  } else {
    setTimeout(tryRestore, 0);
  }

  // ═══════════════════════════════════════════════════════════════
  //  v1.0.4 · PICKER · MEDIA-ATTACH · UPLOAD · REF-UPDATE
  //
  //  Generic searchable modal usable for two distinct jobs:
  //    kind='media' → pick a MEDIA item to attach to the article
  //    kind='ref'   → pick a CMS reference (MNLS / Newsletter / Customer
  //                   / Product) to replace the article's current ref
  //
  //  The picker is a SECOND overlay layered on top of ASF (z-index
  //  bumped above .asf-overlay), mounted as a child of S.overlay so it
  //  inherits the .ta-asf CSS-token scope. Clicking outside the modal
  //  or pressing Esc dismisses without confirming.
  //
  //  All write paths go through Scenario G via window.TA_CONFIG.makeStudio.
  //  Upload path goes through Uploadcare browser-direct upload, then
  //  notifies Scenario B (makeConditioner) so the MEDIA row is created
  //  and (optionally) auto-attached.
  // ═══════════════════════════════════════════════════════════════

  // ── Tenant collection hydrators (mirror Studio v1.3.7 patterns) ──
  function readCustomers() {
    var seen = {}, out = [];
    var els = document.querySelectorAll('.customers-wrapper[data-item]');
    for (var i = 0; i < els.length; i++) {
      var d = els[i].dataset;
      var id = (d.id || '').trim();
      var name = (d.name || '').trim();
      if (id && !seen[id]) { seen[id] = true; out.push({ id: id, name: name || id, raw: d }); }
    }
    return out.sort(byName);
  }
  function readProducts() {
    var seen = {}, out = [];
    var els = document.querySelectorAll('.products-wrapper[data-item]');
    for (var i = 0; i < els.length; i++) {
      var d = els[i].dataset;
      var id = (d.id || '').trim();
      var name = (d.name || '').trim();
      if (id && !seen[id]) { seen[id] = true; out.push({ id: id, name: name || id, raw: d }); }
    }
    return out.sort(byName);
  }
  // v1.7.0 — SECTIONS for the section picker. Same DOM-source pattern as
  // readCustomers/readProducts: a hidden Collection List paints the rows.
  // Filtered to this publisher, because a section belongs to one, and a
  // Retired section is not offered for new work.
  // v1.7.1 — the publisher name on this page, for the name half of the
  // match. Read from the customer rows, which carry it correctly.
  function asfPublisherName() {
    var el = document.querySelector('.customers-wrapper[data-publisher-name]');
    return el ? ((el.dataset.publisherName || '').trim()) : '';
  }
  function normPub(v) {
    return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  }

  // v1.11.10 — SECTIONS come from the Data Worker's /sections: this
  // title's rows plus the shared ones (title field blank). Webflow cannot
  // filter "this title or blank", so the page list could not do it.
  // Loaded once per open (the Worker caches for 10 minutes). No page
  // fallback: a failure is shown in the list, never an empty list.
  var SECS = { items: null, state: 'idle', error: '', seq: 0, legacy: { productField: null, mnlsField: null } };
  function loadSections() {
    var base = printApiUrl('/sections');                       // HC-P-S11-7
    var taId = CFG.tenant.taItemId ? CFG.tenant.taItemId() : '';
    if (!base) { SECS.state = 'error'; SECS.error = 'this page has no TA_CONFIG.sections or TA_CONFIG.planList address'; return; }
    if (!taId) { SECS.state = 'error'; SECS.error = 'this page has no TA_CONFIG.taItemId'; return; }
    var seq = ++SECS.seq;
    SECS.state = 'loading'; SECS.error = '';
    fetch(base + (base.indexOf('?') < 0 ? '?' : '&') + 'taId=' + encodeURIComponent(taId), { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.json().catch(function () { throw new Error('HTTP ' + r.status); }); })
      .then(function (j) {
        if (seq !== SECS.seq) return;
        if (!j || j.ok !== true || !Array.isArray(j.items)) throw new Error((j && j.error) || 'no list in the answer');
        SECS.items = j.items
          .filter(function (it) { return it && it.id && String(it.status || '').toLowerCase() !== 'retired'; })
          .map(function (it) {
            return { id: it.id, name: it.name || it.id, shared: !!it.shared,
                     blockType: it.blockType || null,                       // v1.11.11
                     product: it.product || null, mnls: it.mnls || null };  // v1.11.11
          });
        SECS.legacy = { productField: (j.legacy && j.legacy.productField) || null,      // v1.11.11
                        mnlsField: (j.legacy && j.legacy.mnlsField) || null };
        SECS.state = 'ready';
        resolveRefNames();
        if (S.open) render();
      })
      .catch(function (e) {
        if (seq !== SECS.seq) return;
        SECS.state = 'error'; SECS.error = (e && e.message) || String(e);
        warn('sections did not load', SECS.error);
        if (S.open) render();
      });
  }
  function readSections() { return (SECS.items || []).slice(); }   // Worker order (position, then name)
  function sectionsStatus() { return { state: SECS.state, error: SECS.error }; }
  function sectionsLegacy() { return { productField: SECS.legacy.productField, mnlsField: SECS.legacy.mnlsField }; }   // v1.11.11

  function readMnls() {
    // MNLS values are derived from each article's data-mnls-id / data-mnls-name
    var seen = {}, out = [];
    var els = document.querySelectorAll('.articles-wrapper[data-article-id]');
    for (var i = 0; i < els.length; i++) {
      var d = els[i].dataset;
      var id = (d.mnlsId || '').trim();
      var name = (d.mnlsName || '').trim();
      if (id && !seen[id]) { seen[id] = true; out.push({ id: id, name: name || id }); }
    }
    return out.sort(byName);
  }
  // v1.5.61 — readNewslettersForTitle() returns empty. It only ever
  // read the HC-16 stub, which is gone. Newsletter assignment is
  // Cadence Board's job; nothing in ASF picks a newsletter now.
  // Kept as a no-op so resolveRefNames' list lookups stay total.
  function readNewslettersForTitle() { return []; }
  function byName(a, b) { return (a.name || '').localeCompare(b.name || ''); }

  // v1.5.8: after webhook hydration (ids only), fill the *Name display
  // fields by looking each ref id up in its picker list. Safe no-op when
  // an id is absent or the list isn't loaded (leaves name blank + warns).
  function resolveRefNames() {
    var a = S.article || {};
    function setName(idKey, nameKey, list) {
      var id = a[idKey];
      if (!id) return;
      if (a[nameKey]) return;            // already named (e.g. just-picked)
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) { a[nameKey] = list[i].name; return; }
      }
      warn('resolveRefNames: ' + idKey + '=' + id + ' not found in list — name blank');
    }
    try {
      setName('sectionId',    'sectionName',    readSections());
      setName('productId',    'productName',    readProducts());
      setName('mnlsId',       'mnlsName',       readMnls());
      setName('customerId',   'customerName',   readCustomers());
      setName('newsletterId', 'newsletterName', readNewslettersForTitle());
    } catch (e) { warn('resolveRefNames failed', e); }
  }

  // ── MEDIA filtering for the picker ──────────────────────────────
  // Returns MEDIA items eligible for attachment in a given role.
  // Mirrors Studio v1.3.7 v1.2.2 filter rule:
  //   - status === 'Available' (not already attached anywhere)
  //   - kind matches the role's expected media kind (image vs other)
  //   - role-agnostic on the media side — the role is determined by the
  //     SLOT we're attaching to, not by the media's current role.
  function pickerEligibleMedia(role) {
    var imgKinds = { 'main-image': true, 'interior-image': true, 'og-image': true };
    var wantsImage = !!imgKinds[role];
    var out = [];
    for (var i = 0; i < S.media.length; i++) {
      var m = S.media[i];
      if (m.status !== 'Available') continue;
      if (wantsImage && m.mediaType && m.mediaType.toLowerCase().indexOf('image') < 0) continue;
      out.push(m);
    }
    return out;
  }

  // ── Filter application (called whenever filter inputs change) ───
  function applyPickerFilter() {
    var p = S.picker;
    var cf = (p.filterCustomer || '').toLowerCase();
    var pf = (p.filterProduct  || '').toLowerCase();
    var sf = (p.filterSearch   || '').toLowerCase().trim();
    p.items = p.allItems.filter(function (it) {
      if (cf && cf !== 'all' && String(it.customerId || '').toLowerCase() !== cf) return false;
      if (pf && pf !== 'all' && String(it.productId  || '').toLowerCase() !== pf) return false;
      if (sf) {
        var hay = (it.name || '').toLowerCase() + ' ' + (it.originalFilename || '').toLowerCase();
        if (hay.indexOf(sf) < 0) return false;
      }
      return true;
    });
  }

  // ═══════════════════════════════════════════════════════════════
  //  Picker control surface
  // ═══════════════════════════════════════════════════════════════
  function pickerOpenMedia(role, opts) {
    opts = opts || {};
    S.picker.open           = true;
    S.picker.kind           = 'media';
    S.picker.mediaRole      = role;
    S.picker.refType        = null;
    S.picker.title          = opts.title || ('Pick ' + (role === 'main-image' ? 'a main image' : role === 'og-image' ? 'an OG image' : 'an inline image'));
    S.picker.allItems       = pickerEligibleMedia(role);
    S.picker.items          = S.picker.allItems.slice();
    S.picker.selectedId     = null;
    S.picker.filterCustomer = '';
    S.picker.filterProduct  = '';
    S.picker.filterSearch   = '';
    S.picker.inFlight       = false;
    S.picker.onConfirm      = opts.onConfirm || null;
    S.picker.replaceMediaId = opts.replaceMediaId || null;
    render();
    setTimeout(focusPickerSearch, 50);
  }

  function pickerOpenRef(refType, opts) {
    opts = opts || {};
    var def = CFG.refTypes[refType];
    if (!def) { warn('pickerOpenRef: unknown refType', refType); return; }
    S.picker.open           = true;
    S.picker.kind           = 'ref';
    S.picker.refType        = refType;
    S.picker.mediaRole      = null;
    S.picker.title          = 'Change ' + def.label;
    var list;
    if (refType === 'newsletter')      list = readNewslettersForTitle();
    else if (refType === 'customer')   list = readCustomers();
    else if (refType === 'product')    list = readProducts();
    else if (refType === 'mnls')       list = readMnls();
    else if (refType === 'section')    list = readSections();
    else                                list = [];
    S.picker.allItems   = list;
    S.picker.items      = list.slice();
    S.picker.selectedId = null;
    S.picker.filterCustomer = '';
    S.picker.filterProduct  = '';
    S.picker.filterSearch   = '';
    S.picker.inFlight   = false;
    S.picker.onConfirm  = opts.onConfirm || null;
    render();
    setTimeout(focusPickerSearch, 50);
  }

  function pickerClose() {
    if (S.picker.inFlight) return; // don't dismiss mid-flight
    S.picker.open       = false;
    S.picker.kind       = null;
    S.picker.items      = [];
    S.picker.allItems   = [];
    S.picker.selectedId = null;
    S.picker.onConfirm  = null;
    render();
  }

  function pickerSelect(id) {
    if (S.picker.inFlight) return;
    S.picker.selectedId = id;
    render();
  }

  function pickerSetFilter(key, value) {
    if (S.picker.inFlight) return;
    if (key === 'customer') S.picker.filterCustomer = value;
    if (key === 'product')  S.picker.filterProduct  = value;
    if (key === 'search')   S.picker.filterSearch   = value;
    applyPickerFilter();
    // For text search we want incremental update — re-render the list
    // only (full render is acceptable here since picker is small).
    render();
    if (key === 'search') setTimeout(focusPickerSearch, 0);
  }

  function focusPickerSearch() {
    var el = qs(S.overlay, '.asf-pick-search');
    if (el && el.focus) {
      el.focus();
      try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {}
    }
  }

  function pickerConfirm() {
    var p = S.picker;
    if (p.inFlight) return;
    if (!p.selectedId) { toast('Pick an item first', 'info'); return; }
    var item = null;
    for (var i = 0; i < p.allItems.length; i++) {
      if (p.allItems[i].id === p.selectedId || p.allItems[i].mediaId === p.selectedId) { item = p.allItems[i]; break; }
    }
    if (!item) { warn('pickerConfirm: item not found in allItems'); return; }

    p.inFlight = true;
    render();

    if (p.kind === 'media') {
      fireAttachMedia(item, p.mediaRole, p.replaceMediaId);
    } else if (p.kind === 'ref') {
      fireUpdateRef(item, p.refType);
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  Attach / Detach MEDIA via Scenario G
  // ═══════════════════════════════════════════════════════════════
  function fireAttachMedia(item, role, replaceMediaId) {
    var mediaId = item.mediaId || item.id;

    // v1.3.6: in CREATE mode there is no article yet, so attaching via
    // Scenario G (which requires articleItemId) returns HTTP 500. In create
    // mode the persistent MEDIA attach is deferred to Scenario 104 (it flips
    // status→Attached + writes the back-ref on create). So set local state
    // only and return — never call Scenario G here.
    if (S.mode === 'create') {
      if (role === 'main-image')    setMainImageFromMedia(item);
      else if (role === 'og-image') setOgImageFromMedia(item);
      // interior-image: already embedded in bodyHtml; nothing to persist now.
      item.status = 'Attached';
      if (S.picker) S.picker.inFlight = false;
      var doneCreate = S.picker && S.picker.onConfirm;
      try { pickerClose(); } catch (e) {}
      toast('Image set — attaches on create', 'success');
      if (typeof doneCreate === 'function') doneCreate(item);
      render();
      return;
    }

    var roleKey = CFG.pickerRoleMap[role];
    var roleHash = CFG.tenant.roleHash(roleKey);
    var url = CFG.tenant.makeStudio();

    if (!roleHash) {
      S.picker.inFlight = false;
      render();
      toast('Missing componentRole hash for ' + role + ' — check TA_CONFIG.optionIds', 'error');
      return;
    }

    var payload = {
      action:        'attachComponent',
      attachKind:    roleKey,
      titleSlug:     CFG.tenant.titleSlug(),
      taItemId:      CFG.tenant.taItemId(),
      mediaItemId:   mediaId,
      articleItemId: S.article.id,
      componentRole: roleHash,
      source:        'asf-v' + VERSION
    };
    if (replaceMediaId) payload.replaceMediaItemId = replaceMediaId;

    log('attachComponent payload', payload);

    if (!url) {
      S.picker.inFlight = false;
      render();
      toast('makeStudio URL not configured in TA_CONFIG — see console for payload', 'error');
      console.log('[ASF v' + VERSION + '] would POST attachComponent →', payload);
      return;
    }

    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (body) {
        var ok = false;
        try { var j = JSON.parse(body); if (j && j.ok === true) ok = true; }
        catch (e) { /* not JSON */ }
        if (!ok) throw new Error('Scenario did not confirm (empty or non-{ok:true} response)');

        // Optimistic local update — flip item to Attached, set articleId.
        item.status    = 'Attached';
        item.articleId = S.article.id;
        if (role === 'main-image' || role === 'og-image') {
          S.article.mainImageSrc = stripUcTransforms(item.imageUrl) || S.article.mainImageSrc;
        }
        // Mark picker as done, close, re-render
        S.picker.inFlight = false;
        var done = S.picker.onConfirm;
        pickerClose();
        toast('Attached ' + (role === 'interior-image' ? 'inline image' : role.replace('-', ' ')), 'success');
        if (typeof done === 'function') done(item);
        // Re-hydrate MEDIA in case Scenario G changed other rows
        S.media = hydrateMedia(S.article.id);
        render();
      })
      .catch(function (err) {
        S.picker.inFlight = false;
        warn('attachComponent failed', err);
        toast('Attach failed — ' + (err && err.message ? err.message : 'unknown error'), 'error');
        render();
      });
  }

  function fireDetachMedia(mediaId, role) {
    var url = CFG.tenant.makeStudio();
    var payload = {
      action:        'detachComponent',
      titleSlug:     CFG.tenant.titleSlug(),
      taItemId:      CFG.tenant.taItemId(),
      mediaItemId:   mediaId,
      articleItemId: S.article.id,
      role:          role,
      source:        'asf-v' + VERSION
    };
    log('detachComponent payload', payload);
    if (!url) {
      toast('makeStudio URL not configured — see console for payload', 'error');
      console.log('[ASF v' + VERSION + '] would POST detachComponent →', payload);
      return;
    }
    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var ok = false;
        try { var j = JSON.parse(body); if (j && j.ok === true) ok = true; }
        catch (e) {}
        if (!ok) throw new Error('Scenario did not confirm');
        toast('Removed', 'success');
        S.media = hydrateMedia(S.article.id);
        if (role === 'main-image') {
          S.article.mainImageSrc = '';
          S.article.mainImageAlt = '';
        }
        render();
      })
      .catch(function (err) {
        warn('detachComponent failed', err);
        toast('Remove failed — ' + (err && err.message ? err.message : 'unknown error'), 'error');
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  CMS-ref update via Scenario G (TD-178)
  //  Make route to build: action='updateArticleRef', refField, refId.
  //  Until the route exists, this short-circuits with a placeholder toast.
  // ═══════════════════════════════════════════════════════════════
  function fireUpdateRef(item, refType) {
    var url = CFG.tenant.makeStudio();
    var f = REF_FIELDS[refType];
    if (!f) {
      S.picker.inFlight = false;
      render();
      toast('Unknown refType: ' + refType, 'error');
      return;
    }

    // v1.0.14: in create mode there's no article record yet, so we
    // skip the Scenario G call entirely. Write the ref locally; it'll
    // travel out with the createAsset payload on first Save Draft.
    if (S.mode === 'create') {
      // v1.11.10 — a pick shows gold on a new form too, as typing does.
      var origC = (S.originalValues && f.field in S.originalValues) ? (S.originalValues[f.field] || '') : '';
      if (!S.dirtyFields) S.dirtyFields = {};
      if (fieldsEqual(item.id, origC)) delete S.dirtyFields[f.field];
      else S.dirtyFields[f.field] = { from: origC, to: item.id };
      S.article[f.field] = item.id;
      S.article[f.nameField] = item.name;
      // v1.2.5 — picking the advertiser hydrates the WHOLE ad form from
      // the Customer record (read-only Local Business Profile + redirect
      // default) and locks the Ad name to the customer name.
      if (refType === 'customer' && S.assetType === 'ad') {
        prefillAdFromCustomer(item);
      }
      S.picker.inFlight = false;
      pickerClose();
      toast('Set ' + (CFG.refTypes[refType] && CFG.refTypes[refType].label || refType) + ' to "' + (item.name || item.id) + '"', 'success');
      render();
      return;
    }

    // v1.5.3: EDIT mode no longer fires a separate updateArticleRef call
    // (that route was never built and threw the red toast). Instead we set
    // the ref LOCALLY + mark it DIRTY, exactly like create mode — it then
    // commits through the working updateAsset route on the next Save Draft.
    // (Scenario G updateAsset maps major-nl-section / product /
    // associated-business-coc / associated-newsletter refs.)
    // v1.11.10 — measured against the saved value, so picking the saved
    // choice again clears the gold.
    var prevId = (S.originalValues && f.field in S.originalValues) ? (S.originalValues[f.field] || '') : (S.article[f.field] || '');
    S.article[f.field]     = item.id;
    S.article[f.nameField] = item.name;
    if (fieldsEqual(item.id, prevId)) delete S.dirtyFields[f.field];
    else S.dirtyFields[f.field] = { from: prevId, to: item.id };
    S.dirtySections = deriveDirtySections();
    if (refType === 'customer' && S.assetType === 'ad') {
      prefillAdFromCustomer(item);
    }
    S.picker.inFlight = false;
    pickerClose();
    toast('Set ' + (CFG.refTypes[refType] && CFG.refTypes[refType].label || refType) +
          ' to "' + (item.name || item.id) + '" — Save to commit', 'success');
    render();
    return;

    // ── (legacy updateArticleRef webhook path — retired v1.5.3, kept dead
    //     below for reference; unreachable due to the return above) ──
    /* eslint-disable no-unreachable */
    var payload = {
      action:        'updateArticleRef',
      titleSlug:     CFG.tenant.titleSlug(),
      taItemId:      CFG.tenant.taItemId(),
      articleItemId: S.article.id,
      refField:      f.field,
      refId:         item.id,
      refName:       item.name,
      source:        'asf-v' + VERSION
    };
    if (!url) {
      S.picker.inFlight = false;
      render();
      return;
    }
    fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var ok = false;
        try { var j = JSON.parse(body); if (j && j.ok === true) ok = true; }
        catch (e) {}
        if (!ok) throw new Error('retired');
        S.article[f.field] = item.id;
        S.article[f.nameField] = item.name;
        S.picker.inFlight = false;
        pickerClose();
        toast('Updated ' + CFG.refTypes[refType].label, 'success');
        render();
      })
      .catch(function (err) {
        S.picker.inFlight = false;
        warn('updateArticleRef failed', err);
        toast('Update failed — ' + (err && err.message ? err.message : 'unknown error'), 'error');
        render();
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  UPLOAD flow — Uploadcare browser-direct → Scenario B
  //
  //  1. User clicks Upload → file input
  //  2. POST file to Uploadcare Upload API (multipart, public key auth)
  //  3. Receive { file: <uuid> }
  //  4. POST uuid + context to Scenario B (makeConditioner) — Make
  //     creates the MEDIA row + (optionally) auto-attaches.
  //  5. On success → re-hydrate MEDIA, optionally trigger attach.
  // ═══════════════════════════════════════════════════════════════
  function ensureFileInput() {
    if (S.fileInput && S.fileInput.parentNode) return S.fileInput;
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;';
    inp.addEventListener('change', onFileInputChange);
    document.body.appendChild(inp);
    S.fileInput = inp;
    return inp;
  }

  // v1.5.35 — single entry point for every upload affordance. Clears the
  // inline-body target so a previous body upload can't leak its routing
  // into a Main / OG / rail upload.
  function openUploadPicker(role) {
    if (S.upload && S.upload.busy) {
      toast('An upload is already running \u2014 wait for it to finish', 'info');
      return;
    }
    var inp = ensureFileInput();
    inp.removeAttribute('data-asf-upload-target');
    inp.setAttribute('data-asf-upload-role', role || 'main-image');
    inp.click();
  }

  // v1.5.35 — revert ONE field to its opening value. Section Revert and
  // whole-form Cancel are unchanged; this is the field-level link the
  // standing rule asks for.
  // v1.11.10 — fields that travel together revert together.
  var REVERT_GROUPS = {
    mainImageSrc:   ['mainImageSrc', 'mainImageMediaId', 'mainImageAlt'],
    ogImageSrc:     ['ogImageSrc', 'ogImageMediaId'],
    splashImageSrc: ['splashImageSrc', 'splashImageMediaId', 'splashImageAlt'],
    adSetName:      ['adSetName', 'adName']   // v1.12.2
  };
  function revertField(field) {
    if (!field) return;
    if (!S.article) S.article = {};
    var had = Object.prototype.hasOwnProperty.call(S.dirtyFields || {}, field);
    var group = (REVERT_GROUPS[field] || [field]).slice();
    var nk = refNameKey(field);
    if (nk) group.push(nk);
    // Cancel on an ad's advertiser also restores what the pick filled in.
    if (field === 'customerId' && S.assetType === 'ad') {
      for (var pk in CUSTOMER_PREFILL_MAP) if (CUSTOMER_PREFILL_MAP.hasOwnProperty(pk)) group.push(pk);
      group.push('adName');
    }
    group.forEach(function (g) {
      S.article[g] = (S.originalValues && g in S.originalValues) ? S.originalValues[g] : '';
      if (S.dirtyFields) delete S.dirtyFields[g];
    });
    if (field === 'adSetName' && S.mode === 'create') syncAdNameFromSet();   // v1.12.2 — the heading follows
    // The picture's synthetic MEDIA row follows the reverted value.
    if (REVERT_GROUPS[field] && Array.isArray(S.media)) {
      var role = field === 'mainImageSrc' ? 'main-image' : field === 'ogImageSrc' ? 'og-image' : 'splash-image';
      S.media = S.media.filter(function (m) { return m.role !== role; });
    }
    // Provenance tags describe a value that no longer exists — drop them.
    if (S.textFilled) delete S.textFilled[field];
    if (S.aiFilled)   delete S.aiFilled[field];
    if (S.autoFill && S.autoFill.fields) delete S.autoFill.fields[field];
    // NA flags inside identity feed RTP state, same as revertSection.
    if (field === 'subTitleNA')        S.rtpNAState.subtitle = !!(S.originalValues || {}).subTitleNA;
    if (field === 'bannerStatementNA') S.rtpNAState.banner   = !!(S.originalValues || {}).bannerStatementNA;
    // v1.11.5 — cancelling the phase also cancels the Hide Price it
    // switched on; cancelling Hide Price ends the automatic state.
    if (field === 'listingPhase' && S.reAutoHide) {
      S.article.hidePrice = !!(S.originalValues || {}).hidePrice;
      if (S.dirtyFields) delete S.dirtyFields.hidePrice;
      S.reAutoHide = false;
    }
    if (field === 'hidePrice') S.reAutoHide = false;
    deriveDirtySections();
    render();
    if (had) toast('Reverted \u2014 ' + field, 'info');
  }

  /* v1.5.35 — styles for the markup this version introduces, injected so
     the release does not require a paired CSS bump. Idempotent. FOLD
     THESE INTO THE NEXT ta-asf CSS VERSION and delete this function.
     Colour values reference the same vars the rest of the module uses;
     the literal fallbacks are the INTERNAL Studio palette, not the
     publisher-facing brand. */
  function ensureAsfV35Styles() {
    if (document.getElementById('asf-v35-styles')) return;
    var css = [
      '.asf-textfill-tag{display:inline-block;margin-left:6px;padding:1px 6px;',
        'border-radius:9px;font-size:9px;letter-spacing:.06em;text-transform:uppercase;',
        'background:rgba(26,58,58,.08);color:var(--text-mid,#5a6a5a);vertical-align:middle;}',
      '.asf-field-cancel{margin-left:8px;padding:0;border:0;background:none;cursor:pointer;',
        'font-size:10px;line-height:1;text-decoration:underline;text-underline-offset:2px;',
        'color:var(--text-tiny,#8a948a);}',
      '.asf-field-cancel:hover{color:var(--gold,#C4A35A);}',
      '.asf-upload-busy{display:inline-flex;align-items:center;gap:8px;}',
      '.asf-upload-cancel{padding:0;border:0;background:none;cursor:pointer;font-size:10px;',
        'line-height:1;text-decoration:underline;text-underline-offset:2px;',
        'color:var(--text-tiny,#8a948a);}',
      '.asf-upload-cancel:hover{color:var(--gold,#C4A35A);}',
      '.asf-upload-spin{display:inline-block;width:10px;height:10px;margin-right:6px;',
        'border:2px solid rgba(196,163,90,.30);border-top-color:var(--gold,#C4A35A);',
        'border-radius:50%;vertical-align:-1px;animation:asfV35Spin .7s linear infinite;}',
      '@keyframes asfV35Spin{to{transform:rotate(360deg);}}',
      '.asf-mainog-secondary-btn.is-uploading,.asf-rail-upload.is-uploading{opacity:.75;cursor:default;}',
      '.asf-mainog-secondary-btn[disabled],.asf-rail-upload[disabled]{opacity:.45;cursor:not-allowed;}',
      '.asf-rail-upload{margin-left:auto;margin-right:6px;padding:3px 9px;border-radius:3px;',
        'border:0.5px solid var(--input-border,#e8e4d8);background:var(--cream-bg,#FAF9F5);',
        'cursor:pointer;font-size:10px;letter-spacing:.04em;color:var(--text-mid,#5a6a5a);}',
      '.asf-rail-upload:hover:not([disabled]){border-color:var(--gold,#C4A35A);',
        'color:var(--gold,#C4A35A);}',
      /* v1.11.10 — a changed picture slot carries the gold border */
      '.ta-asf .asf-mainog-card.dirty{box-shadow:0 0 0 2px var(--gold,#C4A35A);}',
      '.ta-asf .asf-mainog-head .asf-field-cancel{margin-left:auto;}',
      '.ta-asf .asf-input.readonly.dirty{border-style:solid;border-color:var(--gold,#C4A35A);}',
      /* v1.11.5 — RE option note line; select disabled look */
      '.asf-re-note{margin-top:4px;font-size:10.5px;line-height:1.35;color:var(--text-tiny,#8a948a);}',
      '.asf-re-note.is-err{color:#a4453a;}',
      '.ta-asf .asf-select[disabled]{opacity:.55;cursor:not-allowed;}'
    ].join('');
    var el = document.createElement('style');
    el.id = 'asf-v35-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  /* v1.9.2 — styles for the markup this version introduces, injected so
     the release does not require a paired CSS bump. Idempotent. FOLD
     THESE INTO THE NEXT ta-asf CSS VERSION and delete this function,
     alongside ensureAsfV35Styles.
     The pending border is an INSET shadow, not a real border, so turning
     it on never reflows the card it sits on. Gold is the internal Studio
     editing-state colour (ix-form-controls --ix-changed-border), not the
     publisher-facing brand. */
  /* v1.10.0 — styles for this version's markup, injected so the release
     needs no ta-asf CSS bump. The ONE thing that is NOT here is
     .ix-modal--wide: that is a shared modal size and belongs in
     ix-modals-v1.0.3.css, shipped alongside. FOLD THESE INTO THE NEXT
     ta-asf CSS VERSION with ensureAsfV35Styles and ensureAsfV92Styles. */
  function ensureAsfV110Styles() {
    if (document.getElementById('asf-v110-styles')) return;
    var css = [
      /* ── the left-column block ── */
      '.ta-asf .asf-imgblk{background:#fff;border:.5px solid var(--input-border);',
        'border-radius:6px;padding:13px;}',
      '.ta-asf .asf-imgblk.owed{box-shadow:inset 0 0 0 2px var(--gold,#C4A35A);}',
      '.ta-asf .asf-imgblk-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:2px;}',
      '.ta-asf .asf-imgblk-title{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.1em;',
        'text-transform:uppercase;color:var(--text-mid,#5a6a5a);}',
      '.ta-asf .asf-imgblk-state{font-size:11px;color:#8A6E2E;background:rgba(196,163,90,.12);',
        'border:1px solid var(--gold,#C4A35A);border-radius:999px;padding:2px 9px;}',
      '.ta-asf .asf-imgblk-state.done{color:#0F6E56;background:#E1F5EE;border-color:#5DCAA5;}',
      '.ta-asf .asf-imgblk-cancel{margin-left:auto;}',
      /* ── candidate strip ── */
      '.ta-asf .asf-strip-lab{display:flex;align-items:center;gap:8px;margin:13px 0 7px;',
        'font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;',
        'color:var(--text-light,#6B7280);}',
      '.ta-asf .asf-strip-rule{flex:1;height:1px;background:var(--input-border,#e8e4d8);}',
      '.ta-asf .asf-strip-hint{text-transform:none;letter-spacing:0;}',
      '.ta-asf .asf-strip-toggle{font:inherit;font-size:10px;border:1px solid var(--input-border,#e8e4d8);',
        'background:var(--cream-bg,#FAF9F5);color:var(--text-mid,#5a6a5a);border-radius:4px;',
        'padding:2px 9px;cursor:pointer;text-transform:none;letter-spacing:0;}',
      '.ta-asf .asf-strip-toggle:hover{border-color:var(--gold,#C4A35A);color:#8A6E2E;}',
      '.ta-asf .asf-strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px;}',
      '.ta-asf .asf-cand{border:1px solid rgba(26,58,58,.12);border-radius:8px;overflow:hidden;background:#fff;}',
      '.ta-asf .asf-cand.is-main{border-color:#C4A35A;box-shadow:inset 0 0 0 2px #C4A35A;}',
      '.ta-asf .asf-cand.is-og{border-color:#5DCAA5;box-shadow:inset 0 0 0 2px #5DCAA5;}',
      '.ta-asf .asf-cand.is-main.is-og{box-shadow:inset 0 0 0 2px #C4A35A,inset 0 0 0 4px #5DCAA5;}',
      '.ta-asf .asf-cand.is-idle{border-style:dashed;border-color:#EC7259;}',
      '.ta-asf .asf-cand-pic{height:64px;background:#E1E8F0 center/cover no-repeat;position:relative;}',
      '.ta-asf .asf-cand-fn{position:absolute;left:5px;bottom:4px;max-width:88%;overflow:hidden;',
        'text-overflow:ellipsis;white-space:nowrap;font-family:"DM Mono",monospace;font-size:8px;',
        'background:rgba(255,255,255,.88);color:#1A3A3A;padding:1px 5px;border-radius:3px;}',
      '.ta-asf .asf-cand-roles{display:flex;gap:3px;padding:5px;}',
      '.ta-asf .asf-cand-btn{flex:1;font:inherit;font-size:9.5px;font-weight:600;',
        'border:1px solid var(--input-border,#e8e4d8);background:var(--cream-bg,#FAF9F5);',
        'color:var(--text-mid,#5a6a5a);border-radius:4px;padding:3px 0;cursor:pointer;}',
      '.ta-asf .asf-cand-btn.main[aria-pressed="true"]{background:#C4A35A;border-color:#C4A35A;color:#3A2E12;}',
      '.ta-asf .asf-cand-btn.og[aria-pressed="true"]{background:#5DCAA5;border-color:#5DCAA5;color:#08372B;}',
      '.ta-asf .asf-cand-inline{padding:0 6px 6px;font-family:"DM Mono",monospace;font-size:8.5px;',
        'color:var(--text-light,#6B7280);}',
      '.ta-asf .asf-cand-inline.on{color:#1A3A3A;}',
      /* ── tray, now a report ── */
      '.asf-rail-sub{padding:7px 12px 0;font-family:"DM Mono",monospace;font-size:9px;',
        'letter-spacing:.06em;text-transform:uppercase;color:#888780;}',
      '.asf-rail-card.is-idle{border-style:dashed;border-color:#EC7259;}',
      '.asf-rail-tag--inline{background:rgba(26,58,58,.07);color:#1A3A3A;}',
      '.asf-rail-banner.warn{background:rgba(236,114,89,.10);border-color:#EC7259;}',
      '.asf-rail-zero{padding:14px 12px;font-size:11.5px;color:#888780;}',
      '.asf-rail-actions{display:flex;align-items:center;gap:8px;padding:0 10px 10px;}',
      '.asf-rail-add{font:inherit;font-size:11px;font-weight:600;border:1px solid #1A3A3A;',
        'background:#fff;color:#1A3A3A;border-radius:5px;padding:5px 11px;cursor:pointer;}',
      '.asf-rail-add:hover{background:#1A3A3A;color:#fff;}',
      '.asf-rail-actions-hint{font-family:"DM Mono",monospace;font-size:9px;color:#888780;}',
      /* ── library modal ── */
      '.asf-lib-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:11px 22px;',
        'border-bottom:1px solid #eee9dc;background:#FDFCF8;flex:0 0 auto;}',
      '.asf-lib-search{font:inherit;font-size:13px;border:1px solid #e8e4d8;border-radius:6px;',
        'padding:6px 10px;min-width:220px;background:#fff;}',
      '.asf-lib-seg{display:inline-flex;border:1px solid #e8e4d8;border-radius:6px;overflow:hidden;}',
      '.asf-lib-seg button{font:inherit;font-size:11.5px;font-weight:600;border:0;background:#fff;',
        'color:#5a6478;padding:6px 11px;cursor:pointer;}',
      '.asf-lib-seg button[aria-pressed="true"]{background:#1A3A3A;color:#fff;}',
      '.asf-lib-spacer{flex:1;}',
      '.asf-lib-hint{font-family:"DM Mono",monospace;font-size:10px;color:#8a8e9a;}',
      '.asf-lib-body{background:#FAF9F5;}',
      '.asf-lib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:11px;}',
      '.asf-lib-empty{grid-column:1/-1;color:#6B7280;font-size:13px;margin:6px 0;}',
      '.asf-lib{border:1px solid rgba(26,58,58,.14);border-radius:9px;overflow:hidden;background:#fff;',
        'cursor:pointer;text-align:left;font:inherit;padding:0;display:block;width:100%;}',
      '.asf-lib:focus-visible{outline:2px solid #C4A35A;outline-offset:2px;}',
      '.asf-lib.sel{border-color:#1A3A3A;box-shadow:inset 0 0 0 2px #1A3A3A;}',
      '.asf-lib[disabled]{opacity:.5;cursor:not-allowed;}',
      '.asf-lib.intray{border-color:#5DCAA5;}',
      '.asf-lib-pic{display:block;height:88px;background:#E1E8F0 center/cover no-repeat;position:relative;}',
      '.asf-lib-tick{position:absolute;top:6px;left:6px;width:18px;height:18px;border-radius:5px;',
        'background:rgba(255,255,255,.92);border:1px solid rgba(26,58,58,.25);display:flex;',
        'align-items:center;justify-content:center;font-size:12px;color:#1A3A3A;}',
      '.asf-lib.sel .asf-lib-tick{background:#1A3A3A;color:#fff;border-color:#1A3A3A;}',
      '.asf-lib-meta{display:block;padding:6px 8px 8px;}',
      '.asf-lib-fn{display:block;font-family:"DM Mono",monospace;font-size:9.5px;color:#5a6478;',
        'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.asf-lib-sub{display:block;font-size:9.5px;margin-top:4px;color:#0F6E56;}',
      '.asf-lib-sub.used{color:#8a8e9a;}',
      '.asf-lib-sub.have{color:#0F6E56;font-weight:600;}'
    ].join('');
    var el = document.createElement('style');
    el.id = 'asf-v110-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  function ensureAsfV92Styles() {
    if (document.getElementById('asf-v92-styles')) return;
    var css = [
      /* a pick that differs from how the form opened */
      '.asf-rail-card.is-pending{box-shadow:inset 0 0 0 2px var(--ix-changed-border,#C4A35A)!important;',
        'background:var(--ix-gold-glow,rgba(196,163,90,.10))!important;}',
      '.asf-mainog-card.has-image.is-pending{box-shadow:inset 0 0 0 2px var(--ix-changed-border,#C4A35A);',
        'border-radius:9px;}',
      /* the open decision */
      '.asf-rail-banner{margin:0 8px 8px;padding:6px 10px;border-radius:7px;',
        'background:var(--ix-gold-glow,rgba(196,163,90,.12));',
        'border:1px solid var(--ix-changed-border,#C4A35A);',
        'font-size:11px;line-height:1.35;color:var(--text-mid,#5a6a5a);}',
      '.asf-rail.needs-main{box-shadow:inset 0 0 0 1px rgba(196,163,90,.45);border-radius:11px;}',
      '.asf-mainog-card.empty.needs-pick{border-color:var(--ix-changed-border,#C4A35A);',
        'background:var(--ix-gold-glow,rgba(196,163,90,.07));}',
      /* cancel link sits at the right of the rail head, before Upload */
      '.asf-rail-cancel{margin-left:10px;}'
    ].join('');
    var el = document.createElement('style');
    el.id = 'asf-v92-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  function onFileInputChange(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var role = e.target.getAttribute('data-asf-upload-role') || 'main-image';
    // v1.1.9 — 'inline-body' target inserts the uploaded image into
    // the Trix body immediately (vs setting main image).
    var target = e.target.getAttribute('data-asf-upload-target') || '';
    fireUpload(f, role, target);
    // Reset so the same file can be picked again later
    e.target.value = '';
    e.target.removeAttribute('data-asf-upload-target');
  }

  // ── v1.5.35 · publisher context ──
  // ASF had no publisherId at all. Scenario B's browser-upload route
  // needs it for multi-tenant routing, which is a large part of why
  // the old ASF upload never produced a MEDIA row. Read from the same
  // DOM element ta-rte reads — never a literal, never TA_CONFIG-only.
  function asfPublisherId() {
    var c  = (CFG.upload || {});
    var el = document.querySelector(c.publisherSelector || '#title-admin-id');
    return (el && el.getAttribute(c.publisherAttr || 'data-pub')) || '';
  }

  function asfUploadHashes() {
    var t  = window.TA_CONFIG || {};
    var oi = t.optionIds || {};
    return {
      role:   oi.componentRole || {},
      status: oi.mediaStatus   || {},
      type:   oi.mediaType     || {}
    };
  }

  // Everything Scenario B needs, checked BEFORE any network call so a
  // misconfiguration reads as one plain sentence instead of a silent
  // Make failure fifteen seconds later.
  function uploadPreflight(role) {
    var h       = asfUploadHashes();
    var roleKey = CFG.pickerRoleMap[role] || 'mainImage';
    var missing = [];
    if (!CFG.tenant.uploadcareKey())   missing.push('TA_CONFIG.uploadcarePublicKey');
    if (!CFG.tenant.makeConditioner()) missing.push('TA_CONFIG.makeConditioner');
    if (!CFG.tenant.taItemId())        missing.push('TA_CONFIG.taItemId');
    // publisherId is NOT read by Scenario B route 5 (module 64 scopes on
    // title-admin). Sent for provenance only — never a blocker.
    if (!h.status.available)           missing.push('TA_CONFIG.optionIds.mediaStatus.available');
    if (!h.type.image)                 missing.push('TA_CONFIG.optionIds.mediaType.image');
    if (!h.role[roleKey])              missing.push('TA_CONFIG.optionIds.componentRole.' + roleKey);
    return missing;
  }

  function validateUploadFile(file) {
    var c = CFG.upload || {};
    if (!file) return 'No file selected.';
    var mime = (file.type || '').toLowerCase();
    var list = c.allowedMime || [];
    if (list.length && mime && list.indexOf(mime) === -1) {
      return 'That file type is not accepted (' + mime + '). Use JPG, PNG, WEBP, GIF, SVG or HEIC.';
    }
    if (c.maxBytes && file.size > c.maxBytes) {
      return 'That file is ' + (file.size / 1048576).toFixed(1) + ' MB — the limit is ' +
             Math.round(c.maxBytes / 1048576) + ' MB. Resize it and try again.';
    }
    return '';
  }

  // Human label for the componentRole the MEDIA row is created with.
  var UPLOAD_ROLE_LABELS = {
    'main-image':     'Main Image',
    'og-image':       'Main Image',
    'interior-image': 'Interior Image',
    'splash-image':   'Splash Ad',
    'gallery-image':  'Gallery Image'
  };

  function setUploadBusy(role, name, abort) {
    S.upload = { busy: !!role, role: role || null, name: name || '', abort: abort || null };
  }

  function fireUpload(file, role, target) {
    if (S.upload && S.upload.busy) {
      toast('An upload is already running — wait for it to finish', 'info');
      return;
    }

    var bad = validateUploadFile(file);
    if (bad) { toast(bad, 'error'); return; }

    var missing = uploadPreflight(role);
    if (missing.length) {
      toast('Cannot upload — missing: ' + missing.join(', '), 'error');
      warn('upload preflight failed', missing);
      return;
    }

    var controller   = null;
    var canonicalUrl = '';
    try { controller = new AbortController(); } catch (e) { controller = null; }
    setUploadBusy(role, file.name, controller);
    render();   // v1.11.1 — the busy state shows for body uploads too
    toast('Uploading ' + file.name + '\u2026', 'info');

    var pubKey = CFG.tenant.uploadcareKey();
    var form   = new FormData();
    form.append('UPLOADCARE_PUB_KEY', pubKey);
    form.append('UPLOADCARE_STORE', '1');
    form.append('file', file, file.name);

    var opts = { method: 'POST', body: form };
    if (controller) opts.signal = controller.signal;

    fetch('https://upload.uploadcare.com/base/', opts)
      .then(function (r) {
        if (!r.ok) throw new Error('Uploadcare HTTP ' + r.status);
        return r.json();
      })
      .then(function (j) {
        if (!j || !j.file) throw new Error('Uploadcare returned no file UUID');
        // LOCKED URL RULE: the canonical URL is host + '/' + uuid + '/'.
        // Transforms append straight to the UUID. Never insert a
        // filename segment — a filename between the UUID and '/-/'
        // breaks every downstream transform.
        var ucUrl = CFG.tenant.uploadcareBase().replace(/\/+$/, '') + '/' + j.file + '/';
        canonicalUrl = ucUrl;
        // Module 64 writes {{1.uploadcareUrl}} into a Webflow native Image
        // field, which rejects a URL with no image extension. So the WIRE
        // url carries the filename. The CANONICAL url we keep client-side
        // does not — transforms must append straight to the UUID.
        var safeName  = String(file.name || 'image').replace(/[^a-zA-Z0-9._-]/g, '_');
        var ucFileUrl = ucUrl + safeName;

        // v1.1.9 — inline-body target inserts immediately; Scenario B
        // still runs so the MEDIA row exists for reuse.
        // v1.11.1 — the body insert waits for Scenario B's mediaItemId
        // (below), so the photo carries its MEDIA id. See header.
        return notifyScenarioB(j.file, ucFileUrl, file, role, controller);
      })
      .then(function (resp) {
        setUploadBusy(null);

        // Register the new row in the session overlay so every surface
        // that reads hydrateAllMedia() can see it without a reload.
        var media = registerSessionMedia({
          mediaId:          resp.mediaItemId,
          name:             file.name,
          imageUrl:         canonicalUrl || resp.uploadcareUrl,
          originalFilename: file.name,
          mimeType:         file.type || '',
          size:             String(file.size || ''),
          role:             resp.componentRole || (UPLOAD_ROLE_LABELS[role] || '')
        });

        if (target === 'inline-body') {
          // v1.11.1 — insert now, with the confirmed MEDIA id.
          var okIns = insertImageIntoBody({
            imageUrl:         media.imageUrl,
            name:             file.name,
            originalFilename: file.name,
            mimeType:         file.type || '',     // v1.11.2 — HEIC conversion
            mediaId:          media.mediaId,
            role:             'interior-image'
          });
          if (S.open) render();
          toast(okIns ? 'Uploaded and placed in the body'
                      : 'Uploaded \u2014 MEDIA row created, but the body editor was not open to place it. It is in Images.',
                okIns ? 'success' : 'info');
          return;
        }

        // Put it straight into the slot the operator clicked from.
        if (role === 'main-image')      setMainImageFromMedia(media);
        else if (role === 'og-image')   setOgImageFromMedia(media);
        else if (role === 'splash-image') setSplashImageFromMedia(media);

        render();
        toast('Uploaded \u2014 MEDIA row created and ' +
              (role === 'og-image' ? 'set as OG image'
               : role === 'main-image' ? 'set as Main image'
               : (articleFormActive() ? 'added to Images' : 'added to Bundle images')), 'success');
      })
      .catch(function (err) {
        var aborted = err && (err.name === 'AbortError');
        setUploadBusy(null);
        render();
        if (aborted) { toast('Upload cancelled', 'info'); return; }
        warn('upload failed', err);
        toast('Upload failed \u2014 ' + (err && err.message ? err.message : 'unknown error') +
              (target === 'inline-body' ? '. Nothing was placed in the body.' : ''), 'error');
      });
  }

  // Add a Scenario-B-created MEDIA row to the session overlay and,
  // for article uploads, to the Bundle-images rail so it is pickable
  // as Main / OG exactly like a bundle image.
  function registerSessionMedia(m) {
    var rec = {
      mediaId:          m.mediaId || '',
      name:             m.name || '',
      mediaType:        'Image',
      role:             m.role || '',
      status:           'Available',
      articleId:        (S.article && S.article.id) || '',
      customerId:       (S.article && S.article.customerId) || '',
      productId:        (S.article && S.article.productId) || '',
      imageUrl:         m.imageUrl || '',
      slug:             '',
      sourceChannel:    'asf-upload',
      originalFilename: m.originalFilename || m.name || '',
      mimeType:         m.mimeType || '',
      size:             m.size || '',
      bundleId:         '',
      bundleLabel:      '',
      createdStr:       new Date().toISOString(),
      createdMs:        Date.now(),
      sessionUpload:    true
    };
    if (!Array.isArray(S.sessionMedia)) S.sessionMedia = [];
    S.sessionMedia = S.sessionMedia.filter(function (x) { return x.mediaId !== rec.mediaId; });
    S.sessionMedia.push(rec);

    // Rail membership: only for articles, only when the rail concept
    // is in play or this is the first image (which starts the rail).
    if (S.assetType === 'article' && rec.mediaId) {
      if (!Array.isArray(S.bundleImageIds)) S.bundleImageIds = [];
      if (S.bundleImageIds.indexOf(rec.mediaId) === -1) {
        S.bundleImageIds.push(rec.mediaId);
      }
    }
    return rec;
  }

  /* POST to Scenario B. Payload is the shape ta-rte v1.1.25 has been
     posting successfully since S11 — same keys, same hashes — plus
     additive ASF context a route is free to ignore.

     STRICT SUCCESS (standing rule): resolve only on an explicit
     confirmed-success signal in the BODY plus a mediaItemId. A 2xx,
     a followed redirect, or a bare "Accepted" prove the request was
     received, not that the write happened. */
  function notifyScenarioB(uploadcareUuid, uploadcareUrl, file, role, controller) {
    var url     = CFG.tenant.makeConditioner();
    var roleKey = CFG.pickerRoleMap[role] || 'mainImage';
    var h       = asfUploadHashes();
    var a       = S.article || {};
    var tcfg    = window.TA_CONFIG || {};

    var payload = {
      // ── canonical Route 5 keys (must match ta-rte) ──
      source:                   tcfg.asfUploadSource || (CFG.upload || {}).defaultSource || 'asf-upload',
      uploadcareUuid:           uploadcareUuid,
      uploadcareUrl:            uploadcareUrl,
      fileName:                 file.name,
      fileSize:                 file.size,
      mediaType:                'Image',
      componentRole:            UPLOAD_ROLE_LABELS[role] || 'Main Image',
      componentRoleHash:        h.role[roleKey] || '',
      mediaTypeHash:            h.type.image || '',
      mediaStatusAvailableHash: h.status.available || '',
      taItemId:                 CFG.tenant.taItemId(),
      titleSlug:                CFG.tenant.titleSlug(),
      publisherId:              asfPublisherId(),
      bundleId:                 (S.article && S.article.bundleId) || '',
      bundleLabel:              (S.article && S.article.bundleLabel) || '',

      // ── additive ASF context ──
      componentRoleKey:         roleKey,
      mimeType:                 file.type || '',
      articleItemId:            a.id || '',
      customerId:               a.customerId || '',
      productId:                a.productId || '',
      mnlsId:                   a.mnlsId || '',
      sourceChannel:            'asf-upload',
      asfVersion:               VERSION
    };
    log('Scenario B browser-upload payload', payload);

    if (!url) {
      console.log('[ASF v' + VERSION + '] would POST browser upload \u2192', payload);
      return Promise.reject(new Error('makeConditioner URL not configured — payload logged to console'));
    }

    var opts = {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    };
    if (controller) opts.signal = controller.signal;

    return fetch(url, opts)
      .then(function (r) {
        return r.text().then(function (txt) { return { ok: r.ok, status: r.status, txt: txt }; });
      })
      .then(function (res) {
        var j = null;
        try { j = JSON.parse(res.txt); } catch (e) { /* tolerate */ }

        if (!res.ok) {
          throw new Error((j && j.error) || ('Scenario B HTTP ' + res.status));
        }
        if (!j) {
          if (res.txt && res.txt.toLowerCase().indexOf('accepted') !== -1) {
            throw new Error('Scenario B returned "Accepted" with no body — the ' +
              'browser-upload route has no Webhook Response module, so the MEDIA ' +
              'row cannot be confirmed. Scenario defect: add a Webhook Response ' +
              'returning { success:true, mediaItemId, uploadcareUrl }.');
          }
          throw new Error('Scenario B returned non-JSON: ' + String(res.txt).substr(0, 120));
        }
        if (j.success !== true && j.ok !== true) {
          throw new Error(j.error || 'Scenario B reported failure.');
        }
        if (!j.mediaItemId) {
          throw new Error('Scenario B confirmed but returned no mediaItemId — ' +
            'nothing to attach. Check the Create MEDIA module output mapping.');
        }
        if (!j.uploadcareUrl) j.uploadcareUrl = uploadcareUrl;
        return j;
      });
  }

  // ═══════════════════════════════════════════════════════════════
  //  Set OG from main image — copy main image URL to OG slot.
  //  No picker; if there's no main image yet, prompt to attach one.
  // ═══════════════════════════════════════════════════════════════
  function fireSetOgFromMain() {
    var mainMedia = findMediaByRole('main-image');
    if (!mainMedia && !S.article.mainImageSrc) {
      toast('Attach a main image first', 'info');
      return;
    }
    // Reuse attach with role='og-image', mediaItemId=main image's mediaId
    if (mainMedia) {
      fireAttachMedia(mainMedia, 'og-image', null);
    } else {
      toast('Main image attached but no MEDIA row found — OG fallback uses main URL automatically', 'info');
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  PICKER · RENDER
  //  Mounted as a sibling inside .ta-asf (above .asf-overlay).
  //  Returns HTML string; render() concatenates it after the panel.
  // ═══════════════════════════════════════════════════════════════
  function renderPicker() {
    var p = S.picker;
    if (!p.open) return '';

    var headerHtml = '' +
      '<div class="asf-pick-head">' +
        '<div class="asf-pick-title">' + esc(p.title) + '</div>' +
        '<button type="button" class="asf-pick-close" aria-label="Close picker" data-asf-action="picker-close">×</button>' +
      '</div>';

    var filtersHtml = '';
    if (p.kind === 'media') {
      var customers = readCustomers();
      var products = readProducts();
      var custOpts = '<option value="all">All customers</option>' +
        customers.map(function (c) {
          var sel = c.id === p.filterCustomer ? ' selected' : '';
          return '<option value="' + esc(c.id) + '"' + sel + '>' + esc(c.name) + '</option>';
        }).join('');
      var prodOpts = '<option value="all">All products</option>' +
        products.map(function (pr) {
          var sel = pr.id === p.filterProduct ? ' selected' : '';
          return '<option value="' + esc(pr.id) + '"' + sel + '>' + esc(pr.name) + '</option>';
        }).join('');
      filtersHtml = '' +
        '<div class="asf-pick-filters">' +
          '<input type="text" class="asf-pick-search" placeholder="Search by name…"' +
            ' value="' + esc(p.filterSearch) + '" data-asf-pick-filter="search">' +
          '<select class="asf-pick-fsel" data-asf-pick-filter="customer">' + custOpts + '</select>' +
          '<select class="asf-pick-fsel" data-asf-pick-filter="product">' + prodOpts + '</select>' +
        '</div>';
    } else {
      // Ref picker: search box, plus the v1.6.0 create affordance.
      // Customer refs only, and only on ad + article — per Jeff, event and
      // real estate stay out even though they share this picker.
      var canCreate = (p.refType === 'customer') &&
                      (S.assetType === 'ad' || S.assetType === 'article');
      filtersHtml = '' +
        '<div class="asf-pick-filters">' +
          '<input type="text" class="asf-pick-search" placeholder="Search…"' +
            ' value="' + esc(p.filterSearch) + '" data-asf-pick-filter="search">' +
          (canCreate
            ? '<button type="button" class="asf-pick-btn primary asf-pick-new"' +
              ' data-asf-action="picker-new-customer">+ New customer</button>'
            : '') +
        '</div>';
    }

    var gridHtml;
    if (p.items.length === 0) {
      gridHtml = '<div class="asf-pick-empty">' +
        (p.kind === 'media'
          ? 'No available items match these filters. Try clearing the filters, or upload a new image.'
          : 'No items found.') +
      '</div>';
    } else if (p.kind === 'media') {
      gridHtml = '<div class="asf-pick-grid">' +
        p.items.map(function (m) { return renderPickerMediaCard(m); }).join('') +
      '</div>';
    } else {
      gridHtml = '<div class="asf-pick-list">' +
        p.items.map(function (it) { return renderPickerRefRow(it); }).join('') +
      '</div>';
    }

    var canConfirm = !!p.selectedId && !p.inFlight;
    var confirmLabel;
    if (p.inFlight) confirmLabel = 'Working…';
    else if (p.kind === 'media') confirmLabel = 'Attach selected';
    else confirmLabel = 'Use selected';

    var footHtml = '' +
      '<div class="asf-pick-foot">' +
        '<button type="button" class="asf-pick-btn ghost" data-asf-action="picker-close"' +
          (p.inFlight ? ' disabled' : '') + '>Cancel</button>' +
        '<button type="button" class="asf-pick-btn primary" data-asf-action="picker-confirm"' +
          (canConfirm ? '' : ' disabled') + '>' + esc(confirmLabel) + '</button>' +
      '</div>';

    return '' +
      '<div class="asf-pick-overlay" data-asf-action="picker-backdrop">' +
        '<div class="asf-pick-modal" role="dialog" aria-label="' + esc(p.title) + '">' +
          headerHtml +
          filtersHtml +
          '<div class="asf-pick-body">' + gridHtml + '</div>' +
          footHtml +
        '</div>' +
      '</div>';
  }

  function renderPickerMediaCard(m) {
    var p = S.picker;
    var isSelected = p.selectedId === (m.mediaId || m.id);
    var thumbHtml;
    var imageUrl = m.imageUrl || '';
    if (imageUrl) {
      thumbHtml = '<div class="asf-pick-thumb">' +
        '<img class="asf-pick-thumb-img" src="' + esc(faceUrl(imageUrl, 480, 300)) + '" alt="' + esc(m.name || '') + '" loading="lazy">' +
      '</div>';
    } else {
      thumbHtml = '<div class="asf-pick-thumb empty"><span>' + esc(m.mediaType || 'Media') + '</span></div>';
    }
    var customerProduct = '';
    if (m.customerName) customerProduct += esc(m.customerName);
    if (m.productName)  customerProduct += (customerProduct ? ' · ' : '') + esc(m.productName);
    return '' +
      '<div class="asf-pick-card' + (isSelected ? ' selected' : '') + '"' +
        ' data-asf-pick-id="' + esc(m.mediaId || m.id) + '">' +
        thumbHtml +
        '<div class="asf-pick-card-body">' +
          '<div class="asf-pick-card-name">' + esc(m.name || '(Untitled)') + '</div>' +
          (customerProduct ? '<div class="asf-pick-card-sub">' + customerProduct + '</div>' : '') +
        '</div>' +
      '</div>';
  }

  function renderPickerRefRow(it) {
    var p = S.picker;
    var isSelected = p.selectedId === it.id;
    var sub = '';
    if (it.issueNo) sub = 'Issue ' + esc(it.issueNo) + (it.date ? ' · ' + esc(it.date) : '');
    return '' +
      '<div class="asf-pick-row' + (isSelected ? ' selected' : '') + '" data-asf-pick-id="' + esc(it.id) + '">' +
        '<div class="asf-pick-row-name">' + esc(it.name || it.id) + '</div>' +
        (sub ? '<div class="asf-pick-row-sub">' + sub + '</div>' : '') +
        (isSelected ? '<div class="asf-pick-row-mark">✓</div>' : '') +
      '</div>';
  }

  // ═══════════════════════════════════════════════════════════════
  //  PUBLIC API — window.InbxASF
  //
  //  open({ articleId })       → mount + render (edit mode, returns true on success)
  //  open({ articleItemId })   → same (alias for Studio-side caller parity)
  //  open({ mode: 'create' })  → mount + render (create mode, blank state)
  //  open({ mode: 'create', prefill: { name, subtitle, teaser, ... } })
  //                            → create mode with caller-supplied field values
  //                              (v1.0.17 · TD-186 · used by Transcriber and
  //                              other intake surfaces to launch ASF with
  //                              parsed content already populated; null /
  //                              empty-string values are skipped, not faked)
  //  open({ mode: 'create', prefill: {...}, sourceImages: [url, url, ...] })
  //                            → also renders the T2 source-screenshots
  //                              strip in the main column so the operator
  //                              can cross-reference the parse against the
  //                              originals (v1.1.0)
  //  close()                   → unmount + reset state
  //  isOpen()                  → boolean
  //  version                   → '1.1.0'
  //
  //  _internal is exposed for Chunk C wiring + console debugging.
  //  Not part of the stable public contract; may change without notice.
  // ═══════════════════════════════════════════════════════════════
  // ═══════════════════════════════════════════════════════════════
  //  v1.3.14 — SWIPE / BACK-NAVIGATION GUARD
  //  An inadvertent horizontal trackpad swipe (or the browser Back
  //  gesture/button) while the overlay is open was unmounting the ASF
  //  and dropping the operator to the Dashboard, discarding the draft.
  //  CSS overscroll-behavior:contain on .ta-asf handles most browsers;
  //  this history trap is the belt-and-suspenders layer for the ones
  //  that ignore it (Safari back-gesture). SILENT: a Back event while
  //  open is simply re-trapped — the involuntary swipe does nothing.
  // ═══════════════════════════════════════════════════════════════
  // v1.12.21 — Chrome's "Leave site?" box while an open form holds unsaved edits (Jeff, 28 Nov; the IPP's rule).
  function asfHasUnsaved() {
    if (!S.open) return false;
    var AFc = articleModule();
    var articlePending = S.assetType === 'article' && AFc && AFc.hasPending && AFc.hasPending();
    return !!(hasDirty() || articlePending);
  }
  window.addEventListener('beforeunload', function (e) {
    var on = false;
    try { on = asfHasUnsaved(); } catch (x) { on = false; }
    if (!on) return;
    e.preventDefault();
    e.returnValue = '';   // Chrome shows its own words; a page cannot set them
    return '';
  });
  var _asfNavGuard = null;
  function asfInstallNavGuard() {
    if (_asfNavGuard) return;
    try { history.pushState({ asfOpen: true }, ''); } catch (e) { return; }
    _asfNavGuard = function () {
      // Back fired while ASF is open → re-push the trap, stay put.
      // Silent by design (no discard confirm) — the swipe is involuntary.
      try { history.pushState({ asfOpen: true }, ''); } catch (e) {}
    };
    window.addEventListener('popstate', _asfNavGuard);
  }
  function asfRemoveNavGuard() {
    if (!_asfNavGuard) return;
    window.removeEventListener('popstate', _asfNavGuard);
    _asfNavGuard = null;
    // v1.5.50 — history.back() REMOVED. Every popstate re-pushes a trap,
    // so the number of entries we added is unknown at close time and a
    // single back() is not reliably its inverse — it can step past our
    // own state onto a real entry and re-render the page underneath.
    // A leftover same-URL entry is harmless; an unpredictable navigation
    // in a close path is not.
  }

  // v1.4.0 (TD-211) — shared open() state setup, extracted so the async
  // ad/event/RE edit branch can reuse it before awaiting the webhook.
  // Contains everything between mode-set and mount(): state reset, ad gate,
  // source strip, inline-picker init, snapshotOriginals, and create-mode
  // prefill. Safe for edit (create-only blocks are guarded by mode checks).
  function _finishOpenSetup(params, mode, assetType) {
    S.mode             = mode;
    // v1.11.7 — caller hooks (Create from print). Per-open; reset on close.
    // v1.11.8 — the print this article came from (Create from print passes
    // it; an edit asks the Data Worker). Per-open; reset on close.
    S.bundleImageIds = [];   // v1.12.11: never carry the last article's photos into this one
    S.evAi = null;           // v1.12.39: the Event description's AI state starts fresh
    S.bodyFromReader = params.bodyFromReader === true;   // v1.12.11
    S.printSource = (params.printSource && params.printSource.pdfUrl) ? params.printSource : null;
    S.printOpen = false; S.printPage = S.printSource ? (Number(S.printSource.pdfPage) || Number(String(S.printSource.page == null ? '' : S.printSource.page).split('-')[0]) || 1) : 1;   // v1.11.9
    S.printImg = {}; S.printErr = ''; S.printTwo = false; S.printSpread = {};   // v1.12.8
    S.printRR = { busy: false, err: '', html: '' };
    if (S.printPhoto) S.printPhoto.destroy();   // v1.12.7
    S.printPhoto = null;
    if (assetType === 'article') loadSections();   // v1.11.10
    if (!S.printSource && mode === 'edit' && assetType === 'article') {
      lookupPrintSource(params.articleId || params.articleItemId || params.assetId);
    }
    S.caller = {
      afterCreate: (typeof params.afterCreate === 'function') ? params.afterCreate : null,
      onClosed:    (typeof params.onClosed === 'function')    ? params.onClosed    : null,
      noWorkbench: params.noWorkbench === true,
      created:     null,
      name:        ''
    };
    // v1.12.32 — opened from a draft (the Drafts tab): kept into it, deleted once the item is confirmed.
    S.draft = (mode === 'create' && params.draft && params.draft.id) ? { id: String(params.draft.id), kind: String(params.draft.kind || ''),
      allocId: String(params.draft.allocId || ''), itemKey: String(params.draft.itemKey || ''), pages: String(params.draft.pages || '') } : null;   // v1.12.40
    S.noPhoto = mode === 'create' && assetType === 'article' && params.noPhoto === true;   // v1.12.40
    S.draftPhotos = (S.draft && Array.isArray(params.draftPhotos)) ? params.draftPhotos.slice() : null;   // v1.12.38
    S.jumpOnOpen = String(params.jumpTo || '');
    /* v1.5.57 — do NOT clobber a hydrated article type.

       publicOpen() calls hydrateArticle() FIRST, which correctly seeds
       S.articleType from the photoEssay / videoArticle sentinels
       (v1.5.31). Then this function ran and hard-reset it to 'standard'
       on every open. Result: a Photo Essay opened with "Std" selected,
       every time, since v1.4.0.

       Nothing else caught it because the flag itself hydrated fine —
       photoEssay landed on S.article and saved correctly, and
       showPhotoCredits (which lives on S.article, not in this reset
       list) kept working. Only the toggle lied.

       Create mode still starts standard: there is nothing to hydrate. */
    if (mode !== 'edit' || !S.articleType) S.articleType = 'standard';
    S.rtpExpanded      = true;
    S.rtpNAState       = {};
    S.rtpManualState   = {};
    S.editingSection   = null;
    S.dirtyFields      = {};
    S.dirtySections    = {};
    S.bodyEditOpen     = false;
    S.saving           = false;
    S.techDrawerOpen   = false;
    S.listenersBound   = false;

    // v1.2.6 — Ad create starts at the customer-first gate: pick (or, when
    // the create-customer route lands, create) the advertiser before the
    // form. Skipped if a customer is already set (e.g. a caller pre-selects
    // one). Non-ad and edit flows never see the gate.
    S.adGateOpen = (assetType === 'ad' && mode === 'create' &&
                    !(S.article && S.article.customerId));
    // v1.2.7 — new-customer sub-screen state (lives within the gate)
    S.gateNewOpen   = false;
    S.newCust       = blankNewCustomer();
    S.newCustSaving = false;
    // v1.6.0 — create-customer is now reachable from the ref picker too.
    // ctx carries the per-caller success behaviour; modalOpen is the
    // ref-picker presentation.
    S.newCustCtx       = null;
    S.newCustModalOpen = false;

    // v1.1.0 — Source screenshots strip (T2). Caller (typically the
    // Transcriber) passes an array of image URLs so the operator can
    // cross-reference the parse against the originals. Omitted when
    // ASF is launched from any other entry surface.
    S.sourceImages = Array.isArray(params.sourceImages) ? params.sourceImages.slice() : null;

    // v1.1.3 — inline image picker state. Always starts closed.
    // Sidebar flips to picker mode when the body editor's "Insert
    // inline image" button fires open-inline-image-picker.
    // v1.1.5 — picker now supports multiple modes: 'inline', 'main',
    // 'og'. Header label + thumbnail-click behavior branch on mode.
    S.inlinePicker = {
      open:            false,
      mode:            'inline',      // 'inline' | 'main' | 'og'
      tab:             'available',   // 'available' | 'attached'
      expandedBundles: {},            // bundleId → true
      search:          '',
      // v1.1.8 — inline image insert size + alignment (RTE parity).
      // Only used in 'inline' mode. Defaults match the RTE.
      imgSize:         'large',       // small | medium | large | full
      imgAlign:        'center',      // left | center | right
      // v1.1.9 — staged selection. Inline mode: clicking a thumb
      // SELECTS it (sets this) and reveals the size/align + Insert
      // actions panel. Insert confirms. Main/OG modes don't stage —
      // they attach on click.
      selectedMediaId: null,
      // v1.5.31 — multi-select, behind a flag. Only mode 'gallery'
      // sets multi:true; every pre-existing mode takes the identical
      // single-select path it did in v1.5.30.
      multi:           false,
      selectedIds:     []
    };

    // Snapshot originals BEFORE first render (revert source + dirty compare).
    snapshotOriginals();

    // v1.0.17 — TD-186: apply create-mode prefill AFTER snapshotOriginals,
    // so prefilled values count as dirty (Cancel-section reverts to blank,
    // not to the prefilled value). Caller passes only the fields they
    // have a value for — unidentified fields stay blank for the publisher
    // to fill manually. No AI fallback inside ASF.
    if (mode === 'create' && params.prefill && typeof params.prefill === 'object') {
      applyPrefill(params.prefill);
    }
    // v1.12.32 — a draft kept from the form remembers its Article Format (the prefill holds its photoEssay / videoArticle).
    if (mode === 'create' && assetType === 'article' && params.draft && params.articleType && params.articleType !== 'standard') {
      S.articleType = String(params.articleType);
    }
    // v1.12.34 — a draft opens by the start screen's rules (headline, limits, section).
    if (mode === 'create' && assetType === 'article' && params.draft) {
      var fitO = { printTitle: String((params.printSource && params.printSource.printTitle) || ''), section: String(params.draftSection || '') };
      setTimeout(function () { draftFit(fitO, 0); }, 0);   // v1.12.35: after the form is marked open (it is not yet, here)
    }

    // v1.2.3 — resolve Bundles-cascade prefilledMediaIds into prefill
    // (Text → bodyHtml, Image → main/OG). Runs after applyPrefill so
    // resolved values count as dirty (and save). No-op when none passed.
    // v1.5.18 — pass params.prefilledMedia (the resolved MEDIA records from
    // ta-intake-manager v3.0.1). The resolver prefers it and falls back to
    // the page-DOM scrape when it's absent (older callers unaffected).
    if (mode === 'create' && Array.isArray(params.prefilledMediaIds) && params.prefilledMediaIds.length) {
      resolvePrefilledMediaIds(params.prefilledMediaIds, params.prefilledMedia);
    }

    // v1.12.31 — the start screen (ix-article-start). Set last, so a "files" start knows the headline.
    S.start = null; S.startSeq = 0;
    if (mode === 'create' && assetType === 'article' && params.start !== false && window.IxArticleStart) {
      if (params.start && typeof params.start === 'object') {
        S.start = { source: params.start.source || '', job: params.start.job || null, done: false };
      } else if ((params.prefill && typeof params.prefill === 'object') ||
                 (Array.isArray(params.prefilledMediaIds) && params.prefilledMediaIds.length)) {
        S.start = { source: 'files', done: false, mediaIds: (params.prefilledMediaIds || []).slice(), title: startTitle() };
      } else {
        S.start = { source: '', done: false };
      }
    }
  }
  /* v1.12.31 — the headline a prefilled article already has: its name, else the body's first heading or line. */
  function startTitle() {
    var a = S.article || {}, n = String(a.name || '').trim();
    if (n) return n;
    var h = String(a.bodyHtml || ''), m = h.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i) || h.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    return m ? stripTags(m[1]).replace(/\s+/g, ' ').trim().slice(0, 140) : '';
  }
  /* v1.12.31 — the start screen's "Fill in the form". */
  function startApply(p) {
    if (!S.open || S.mode !== 'create' || S.assetType !== 'article' || !S.start || S.start.done) return false;
    p = p || {};
    if (p.prefill && typeof p.prefill === 'object') applyPrefill(p.prefill);
    if (Array.isArray(p.prefilledMediaIds) && p.prefilledMediaIds.length) resolvePrefilledMediaIds(p.prefilledMediaIds, p.prefilledMedia);
    if (p.bodyFromReader === true) S.bodyFromReader = true;
    if (p.printSource && p.printSource.pdfUrl) {
      S.printSource = p.printSource; S.printOpen = false;
      S.printPage = Number(p.printSource.pdfPage) || Number(String(p.printSource.page == null ? '' : p.printSource.page).split('-')[0]) || 1;
    }
    if (p.printIssueSource && !String((S.article && S.article.printIssueSource) || '').trim()) applyPrefill({ printIssueSource: String(p.printIssueSource) });
    if (S.caller) {
      if (typeof p.afterCreate === 'function') S.caller.afterCreate = p.afterCreate;
      if (typeof p.onClosed === 'function') S.caller.onClosed = p.onClosed;
    }
    S.start.done = true;
    S.startSeq = (S.startSeq || 0) + 1;
    render();
    if (hasBundleRail() && !(S.article && S.article.mainImageMediaId)) setTimeout(pulseImageStrip, 350);
    log('startApply', { prefill: p.prefill ? Object.keys(p.prefill).length : 0, files: (p.prefilledMediaIds || []).length, print: !!(p.printSource && p.printSource.pdfUrl) });
    return true;
  }

  function publicOpen(params) {
    params = params || {};
    var mode = params.mode === 'create' ? 'create' : 'edit';
    var articleId = params.articleId || params.articleItemId;
    // v1.2.0 — asset type selects the variant. Default 'article'
    // keeps every existing caller working unchanged.
    var assetType = params.assetType || 'article';
    if (assetType !== 'article' && assetType !== 'realestate' && assetType !== 'event' && assetType !== 'ad') {
      warn('open(): unknown assetType "' + assetType + '" — falling back to article');
      assetType = 'article';
    }
    // v1.4.0 (TD-211): edit hydration now supported for all 4 types.
    //   - article → synchronous DOM hydrate (hydrateArticle)
    //   - ad/event/realestate → ASYNC webhook hydrate (Workbench Read)
    // assetId is the edit target for non-article; articleId for article.
    var editId = articleId || params.assetId;
    if (mode === 'edit' && !editId) {
      warn('open(): an item id (articleId/assetId) is required for edit mode');
      return false;
    }
    if (S.open) {
      warn('open(): already open; closing previous instance');
      publicClose();
    }

    S.assetType = assetType;   // v1.2.0
    // v1.11.0 — the Article module rebuilds when these move.
    S.openSeq       = (S.openSeq || 0) + 1;
    // v1.11.5 — RE: live Listing Phase / Record Status options.
    S.reAutoHide = false;
    S.reOpts     = null;
    S.autoFill   = null;   // v1.12.1 — a fill from the last form must not carry into this one
    S.adxMore = false; S.adxAutoSet = '';   // v1.12.27
    if (assetType === 'realestate') loadREOptions();
    if (assetType === 'ad') loadAdOptions();   // v1.12.24 (F1)
    S.evOpts = null; S.evPatternBase = '';                       // v1.12.9
    if (assetType === 'event') loadEVOptions();
    S.hydrated      = (mode !== 'edit');
    S.hydrateFailed = false;
    S.saveExtraNote = '';
    S._articleMissingToasted = false;

    // ── Hydrate or initialize ──
    // v1.4.0: ad/event/RE EDIT is async (webhook). Branch out and finish
    // inside the promise; all other paths stay synchronous as before.
    if (mode === 'edit') {
      // v1.5.11: never open an edit surface without a real id — that path
      // produced the "blank form on some articles" bug (empty id → 120
      // returns "Accepted" → parse fails → blank). Fail loudly instead.
      if (!editId || String(editId).trim() === '') {
        warn('open(): EDIT requested with empty editId — aborting (no blank form)');
        toast('Could not open editor — missing article id. Re-open from the asset.', 'error');
        return false;
      }
      // v1.5.5: ALL types hydrate from 120 Workbench Read (verified to
      // return asset.fieldData). Seed blank shape, hydrate, prefill.
      S.article = (assetType === 'realestate') ? blankRE()
                : (assetType === 'event')      ? blankEV()
                : (assetType === 'ad')         ? blankADS()
                : blankArticle();
      S.media       = [];
      S.mode        = mode;
      S.editAssetId = editId;   // v1.5.9: stable id set NOW (before async
                                // hydrate) so a fast Save still has itemId.
      _finishOpenSetup(params, mode, assetType);
      // Mount immediately in a loading-ish state, then prefill on resolve.
      mount();
      render();
      S.open = true;
      asfSnapshotReturn();   // v1.5.50 — before the overlay covers the page
    asfInstallNavGuard();
      hydrateAssetViaWebhook(assetType, editId).then(function (res) {
        if (!res) {
          S.hydrateFailed = true;   // v1.11.0
          if (S.open) render();
          toast('Could not load this ' + assetType + ' for editing', 'error');
          return;
        }
        // v1.5.3: in EDIT mode the hydrated values ARE the saved state, so
        // apply them then RE-SNAPSHOT originals + clear dirty — Revert now
        // reverts to the saved values (correct edit semantic), and the form
        // doesn't open pre-dirtied. (Create-mode prefill still treats values
        // as dirty; that path doesn't run here.)
        applyPrefill(res.fields);

        /* ── v1.5.59 · seed the type toggle on the ASYNC path too ───────
           Article EDIT resolves through this webhook branch, NOT through
           hydrateArticle(). So the v1.5.31 seeding — which lives inside
           hydrateArticle — never ran for articles, and the Article Type
           toggle opened "Std" on every edit no matter what the article
           was.

           The flag itself was always correct: the webhook returned
           photoEssay and applyPrefill wrote it to S.article, which is why
           the value saved fine and why the probe showed photoEssay=true
           beside articleType="standard". Only the toggle was blind.

           Worse, the operator could not correct it by hand:
           handleTypeChange() returns early when the clicked type equals
           S.articleType, so clicking "Std" on a mis-labelled Photo Essay
           was a silent no-op and the CMS kept its old value. That is why
           moving Test PE 003 back to Std did nothing. */
        seedArticleTypeFromFlags();

        // v1.11.10 — names (and an ad's advertiser profile) are filled in
        // BEFORE the snapshot, so a cancel puts them back too.
        resolveRefNames();
        if (assetType === 'ad') fillAdProfileOnOpen();

        S.dirtyFields   = {};
        S.dirtySections = {};
        S.hydrated      = true;   // v1.11.0 — before the snapshot bumps baseSeq
        snapshotOriginals();
        // v1.5.8: hydration set ref IDs only; resolve their display NAMES
        // from the picker lists so the fields render the selection.
        resolveRefNames();
        if (Array.isArray(res.media) && res.media.length) {
          // Normalize webhook media → ASF media shape (id + src + name).
          S.media = res.media.map(function (m) {
            var fd = m.fieldData || {};
            return {
              mediaId: m.id,
              id:      m.id,
              name:    fd.name || fd['media-name'] || fd['original-filename'] || '',
              // v1.5.5: live 120 uses `image-url` (Uploadcare). `image` is the
              // Webflow-hosted object {url}, used as fallback.
              src:     stripUcTransforms(fd['image-url'] || (fd.image && fd.image.url) || fd['media-uploadcare-link'] || ''),
              // v1.11.0 — the Article form edits these on the Images card.
              originalFilename: fd['original-filename'] || '',
              caption: fd.caption || '',
              altText: fd['alt-text'] || ''
            };
          });
        }
        render();
        log('open() · EDIT · ' + assetType + ' hydrated', { id: editId, fields: Object.keys(res.fields).length, media: S.media.length });
      });
      return true;
    }

    if (mode === 'create') {
      // v1.0.10: blank state, T-A + Title from TA_CONFIG
      // v1.2.0: blank shape depends on assetType
      S.article = (assetType === 'realestate') ? blankRE()
                : (assetType === 'event')      ? blankEV()
                : (assetType === 'ad')         ? blankADS()
                : blankArticle();
      S.media   = [];
      log('open() · CREATE MODE · ' + assetType, { taItemId: S.article.taItemId, titleName: S.article.titleName });
    } else {
      // article edit — synchronous DOM hydrate (known-good). Stale-prone
      // after save (bug #2 still open) but reliably populates the form.
      S.article = hydrateArticle(articleId);
      if (!S.article) {
        warn('open(): could not hydrate article', articleId);
        return false;
      }
      S.media   = hydrateMedia(articleId);
      log('open()', { articleId: articleId, name: S.article.name, mediaCount: S.media.length });
    }

    _finishOpenSetup(params, mode, assetType);
    mount();
    render();
    S.open = true;
    asfInstallNavGuard();   // v1.3.14 — trap Back/swipe while open

    // v1.10.0 — the on-open nudge points at the Article images block in
    // the main column, which is where picking happens now. Since v1.9.2
    // nothing is pre-assigned, so on a create from bundle this always
    // fires, which is the point.
    if (mode === 'create' && hasBundleRail() &&
        !(S.article && S.article.mainImageMediaId)) {
      setTimeout(pulseImageStrip, 350);   // after mount paint settles
    }

    return true;
  }

  /* ── v1.5.50 — remember the surface ASF was launched from ──────────
     Snapshot at open, restore at close, so Cancel/X behaves like the
     Workbench previewer: back to the same list, same asset type. */
  var ASF_RETURN_KEY = 'inbx.asf.returnTo';
  var _asfReturnTo = null;

  function asfActiveTaTab() {
    var el = document.querySelector('.w-tab-link[role="tab"].w--current');
    return el ? (el.getAttribute('data-w-tab') || '') : '';
  }

  function asfActiveClTab() {
    // v1.5.51 — primary: content-library's own read-only state surface.
    var api = window.InbxContentLibrary;
    if (api && typeof api.mainTab === 'string' && api.mainTab) return api.mainTab;

    // Fallback for content-library < v1.0.74, which published setters
    // only. Scrapes the key out of the active pill's inline onclick.
    // Markup-coupled by nature — hence the log, so a silent regression
    // to this path is visible rather than assumed.
    var pill = document.querySelector('.cl-mtab[data-active="true"]');
    if (!pill) return '';
    var m = /_clSetMain\(\s*['"]([a-z]+)['"]\s*\)/.exec(
      pill.getAttribute('onclick') || '');
    if (m) log('asset-library tab read via onclick fallback — ' +
                'content-library predates v1.0.74');
    return m ? m[1] : '';
  }

  function asfSnapshotReturn() {
    var snap = {
      taTab: asfActiveTaTab(),
      // Asset Library's asset-type tab (articles / ads / events /
      // realestate) — see asfActiveClTab().
      clTab: asfActiveClTab()
    };
    if (!snap.taTab && !snap.clTab) return;
    _asfReturnTo = snap;
    // Mirrored because a full re-render of the T-A page would drop the
    // in-memory copy, and that is exactly the case this fixes.
    try { sessionStorage.setItem(ASF_RETURN_KEY, JSON.stringify(snap)); } catch (e) {}
  }

  function asfRestoreReturn() {
    var snap = _asfReturnTo;
    if (!snap) {
      try { snap = JSON.parse(sessionStorage.getItem(ASF_RETURN_KEY) || 'null'); }
      catch (e) { snap = null; }
    }
    _asfReturnTo = null;
    try { sessionStorage.removeItem(ASF_RETURN_KEY); } catch (e) {}
    if (!snap) return;

    // T-A tab — CLICK it. Webflow tabs keep internal state; forcing
    // .w--current by hand leaves the panes out of sync.
    if (snap.taTab && asfActiveTaTab() !== snap.taTab) {
      var link = document.querySelector(
        '.w-tab-link[role="tab"][data-w-tab="' + snap.taTab + '"]');
      if (link) { try { link.click(); } catch (e) {} }
    }

    // Asset Library asset-type tab — via its own setter, which
    // re-renders the list as well as flipping the pill.
    if (snap.clTab && typeof window._clSetMain === 'function') {
      try { window._clSetMain(snap.clTab); } catch (e) {}
    }

    log('restored return surface', snap);
  }

  function publicClose() {
    if (!S.open) return;
    log('close()');
    S.afterCreate = null;                          // v1.11.0
    var AFx = articleModule();                     // v1.11.0
    if (AFx && AFx.onClose) { try { AFx.onClose(); } catch (e) {} }
    asfRemoveNavGuard();   // v1.3.14 — release Back/swipe trap
    unmount();
    S.open             = false;
    S.mode             = 'edit';  // v1.0.10: reset for next open
    S.article          = null;
    S.editAssetId      = null;   // v1.5.9
    S.media            = [];
    S.dirtyFields      = {};
    S.dirtySections    = {};
    S.editingSection   = null;
    S.bodyEditOpen     = false;
    S.sourceBodyOriginal = '';     // v1.5.25 — See raw text: drop the stashed source
    S.rawTextOpen        = false;  // v1.5.25 — panel returns to Bundle images next open
    S.sourceMetaOpen     = false;  // v1.5.27 — same for the Source-metadata panel
    S.printSource = null; S.printOpen = false; S.printImg = {}; S.printRR = null; S.printSpread = {};   // v1.11.8 · v1.12.8
    if (S.printPhoto) S.printPhoto.destroy();   // v1.12.7 — closes its Generate window too
    S.start = null;   // v1.12.31
    S.draft = null; S.jumpOnOpen = ''; S.keepingDraft = false; S.draftPhotos = null; S.noPhoto = false;   // v1.12.32, v1.12.38, v1.12.40
    S.pendingSection = '';   // v1.12.34
    S.printPhoto = null;
    _printSeq++;
    S.sourceMetadata     = null;   // v1.5.27 — parsed table is per-open, never leaks across articles
    S.aiFilled           = {};     // v1.5.29 — AI provenance badges are per-open
    // v1.5.35 — session upload overlay + text-parse provenance are per-open.
    // An in-flight upload is aborted rather than left to resolve into a
    // closed form.
    if (S.upload && S.upload.abort) { try { S.upload.abort.abort(); } catch (e) {} }
    S.upload             = { busy: false, role: null, name: '', abort: null };
    S.sessionMedia       = [];
    S.textFilled         = {};
    // v1.9.2 — image-choice state is per-open, like every other snapshot
    // above. Leaking the baseline would make the next article's untouched
    // picks read as pending.
    S.imageChoiceOpening = null;
    S.railPulsedOnOpen   = false;
    S.libAdded           = null;
    // v1.10.0 — strip collapse is tri-state: undefined means DERIVE it
    // from whether a Main is still owed. A hand toggle writes a boolean
    // and that wins for the rest of the open.
    S.stripCollapsed     = undefined;
    S.lib                = null;

    // v1.5.50 — last, after teardown, so the list re-render lands on a
    // page with no overlay left on it.
    asfRestoreReturn();

    // v1.11.7 — tell the caller, once, whether this open created anything.
    var cl = S.caller; S.caller = null;
    if (cl && typeof cl.onClosed === 'function') {
      try { cl.onClosed({ created: cl.created || null, name: cl.name || '' }); }
      catch (e) { warn('onClosed hook threw', e); }
    }
  }

  function publicIsOpen() { return !!S.open; }

  /* ═══ v1.12.32 · DRAFTS (ix-content /drafts) ═══════════════════ */
  var DRAFT_KIND = { article: 'article', event: 'event', realestate: 'listing' };
  var DRAFT_READBACK = [0, 3000, 8000];   // HC-P-C2-3
  function draftsBase() { return String((window.TA_CONFIG || {}).contentUrl || '').replace(/\/+$/, ''); }
  function draftsCall(path, body) {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('you are not signed in');
      return fetch(draftsBase() + path, { method: 'POST', credentials: 'omit', ixLabel: 'Drafts',
        headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    }).then(function (r) {
      return r.text().then(function (x) {
        var j = null; try { j = JSON.parse(x); } catch (e) {}
        if (!j) throw new Error('ix-content answered HTTP ' + r.status + ' with no JSON');
        if (!r.ok && r.status !== 207) throw new Error(j.error || ('ix-content answered HTTP ' + r.status));
        var one = (j.results || [])[0];
        if (one && one.ok === false) throw new Error(one.error || 'refused');
        return j;
      });
    });
  }
  function draftsTell() {
    try { if (window.IxRefresh && window.IxRefresh.emit) window.IxRefresh.emit('drafts:changed', {}); } catch (e) {}
    try { if (window.IxDraftJob && window.IxDraftJob.refreshCounts) window.IxDraftJob.refreshCounts(); } catch (e) {}
  }
  function draftPub() { return String(asfPublisherId() || (window.TA_CONFIG || {}).publisherId || '').trim(); }   // v1.12.33
  function canKeepDraft() {
    return !!(S.mode === 'create' && DRAFT_KIND[S.assetType] && draftsBase() && draftPub());   // drawn before S.open is set
  }
  /* Keep what is filled in as a draft. Values that differ from a blank record, the photos they name, the print source. */
  function keepDraft() {
    if (!S.open || !canKeepDraft() || S.saving || S.keepingDraft) return;
    var kind = DRAFT_KIND[S.assetType], cfg = window.TA_CONFIG || {};
    var cur = {}, k;
    for (k in S.article) if (Object.prototype.hasOwnProperty.call(S.article, k)) cur[k] = S.article[k];
    for (k in (S.dirtyFields || {})) if (Object.prototype.hasOwnProperty.call(S.dirtyFields, k)) cur[k] = dirtyTo(k);
    var blank = S.assetType === 'article' ? blankArticle() : S.assetType === 'event' ? blankEV() : blankRE();
    var skip = { id: 1, slug: 1, status: 1, created: 1, updated: 1 };
    var prefill = {};
    for (k in cur) {
      if (!Object.prototype.hasOwnProperty.call(cur, k) || skip[k]) continue;
      var v = cur[k];
      if (v == null || v === '' || (Array.isArray(v) && !v.length)) continue;
      if (JSON.stringify(v) === JSON.stringify(blank[k])) continue;
      prefill[k] = v;
    }
    if (!Object.keys(prefill).length) { toast('Nothing is filled in yet, so there is nothing to keep.', 'info'); return; }
    var ids = {};
    [cur.mainImageMediaId, cur.ogImageMediaId].concat(Array.isArray(cur.galleryMediaIds) ? cur.galleryMediaIds : []).forEach(function (id) { if (id) ids[id] = 1; });
    var media = hydrateAllMedia().filter(function (m) { return m && m.mediaId && ids[m.mediaId]; })
      .map(function (m) { return { mediaId: m.mediaId, imageUrl: m.imageUrl || '', name: m.name || '' }; });
    // v1.12.38 - the Article form keeps every photo in its tray, with the caption and alt text typed on its card.
    var AFk = S.assetType === 'article' ? articleModule() : null;
    if (AFk && typeof AFk.draftPhotos === 'function') {
      try { var dp = AFk.draftPhotos(); if (Array.isArray(dp) && dp.length) media = dp; } catch (e) { warn('keepDraft: draftPhotos failed', e); }
    }
    var noun = kind === 'listing' ? 'listing' : kind;
    var name = String(cur.name || cur.eventName || cur.propertyAddress || '').trim() || ('Untitled ' + noun);
    var data = { v: 1, kind: kind, fromForm: true, assetType: S.assetType, prefill: prefill, media: media,
                 printSource: S.printSource || null, bodyFromReader: !!S.bodyFromReader, articleType: S.articleType || '' };
    var row = { kind: kind, name: name, status: 'ok', needs: [], data: data, printIssue: String(cur.printIssueSource || '').split(/\r?\n/)[0].trim() || null };
    if (S.noPhoto && !cur.mainImageMediaId) data.noPhoto = true;   // v1.12.40
    if (S.draft && S.draft.id) {
      row.id = S.draft.id;
      if (S.draft.allocId) { row.allocId = S.draft.allocId; row.itemKey = S.draft.itemKey || null; row.pages = S.draft.pages || null; }   // v1.12.40
    }
    S.keepingDraft = true; render();
    draftsCall('/drafts/save', { taId: String(cfg.taItemId || ''), publisherId: draftPub(), rows: [row] }).then(function () {
      S.keepingDraft = false;
      S.dirtyFields = {}; S.dirtySections = {};   // nothing is lost: no "Leave site?" box, no close question
      toast('Kept as a draft in the Drafts tab. Nothing went to Webflow.', 'success');
      draftsTell();
      publicClose();
    }, function (e) {
      S.keepingDraft = false; render();
      toast('The draft was not kept (' + ((e && e.message) || e) + '). The form is still open; nothing is lost.', 'error');
    });
  }
  /* v1.12.34 — a draft opens by the start screen's rules: headline kept whole when it fits, limits, section. */
  function draftSet(k, v) {
    S.article[k] = v;
    var from = (k in S.originalValues) ? S.originalValues[k] : '';
    if (fieldsEqual(from, v)) delete S.dirtyFields[k]; else S.dirtyFields[k] = { from: from, to: v };
  }
  function fitText(v, max) {
    var cut = v.slice(0, max), m, end = -1, re = /[.!?]["\u201d\u2019)]?(?=\s|$)/g;
    while ((m = re.exec(cut))) end = m.index + m[0].length;
    if (end >= max * 0.5) return cut.slice(0, end).trim();
    var sp = cut.lastIndexOf(' ');
    return (sp > 0 ? cut.slice(0, sp) : cut.slice(0, max - 1)).replace(/[\s,;:\u2013\u2014-]+$/, '') + '.';
  }
  function draftFit(o, tries) {
    if (!S.open || S.mode !== 'create') return;
    if (LIMITS.state !== 'ready' && tries < 20) { setTimeout(function () { draftFit(o, tries + 1); }, 250); return; }
    var lim = {}, notes = [];
    limitsFor('article').forEach(function (d) { lim[d.k] = d; });
    var norm = function (x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
    var t = String(S.article.name || '').trim(), sub = String(S.article.subtitle || '').trim(), hl = lim.name ? lim.name.max : 0;
    if (t && sub && hl) {
      var fromPrint = o.printTitle && norm(o.printTitle) === norm(t + ' ' + sub);
      if (fromPrint || /[:\u2013\u2014-]$/.test(t)) {
        var whole = fromPrint ? o.printTitle.trim() : t + ' ' + sub;
        if (whole.length <= hl) { draftSet('name', whole); draftSet('subtitle', ''); notes.push('Headline kept whole, as printed (' + whole.length + ' of ' + hl + ').'); }
      }
    }
    Object.keys(lim).forEach(function (k) {
      var d = lim[k]; if (d.html || k === 'name') return;
      var v = S.article[k]; if (typeof v !== 'string' || v.length <= d.max) return;
      draftSet(k, fitText(v, d.max));
      notes.push(d.label + ' shortened to ' + d.max + ' characters at a sentence end: read it.');
    });
    deriveDirtySections();
    if (notes.length) toast(notes.join(' '), 'info');
    if (S.open) render();
  }
  /* A create from a draft succeeded: delete the draft once Webflow shows the item (TOAST-TRUTH). */
  function draftDone(type, itemId) {
    var d = S.draft; if (!d || !d.id || !itemId) return;
    S.draft = null;
    var noun = type === 'realestate' ? 'listing' : type, base = asfDataWorkerBase(), cfg = window.TA_CONFIG || {};
    var ta = String(cfg.taItemId || '').trim();
    function seen(i) {
      if (!base) return Promise.resolve(false);
      return new Promise(function (res) { setTimeout(res, DRAFT_READBACK[i]); }).then(function () {
        return fetch(base + '/asset?type=' + encodeURIComponent(type) + '&id=' + encodeURIComponent(itemId) + (/^[0-9a-f]{24}$/.test(ta) ? '&taId=' + ta : ''),
          { credentials: 'omit', ixQuiet: true }).then(function (r) { return r.json().catch(function () { return null; }); });
      }).then(function (j) {
        if (j && j.ok && j.asset) return true;
        return i + 1 < DRAFT_READBACK.length ? seen(i + 1) : false;
      }, function () { return i + 1 < DRAFT_READBACK.length ? seen(i + 1) : false; });
    }
    seen(0).then(function (ok) {
      if (!ok) {
        toast('The ' + noun + ' was created, but Webflow did not show it when read back' + (base ? '' : ' (this page has no Data Worker to read it)') +
              ', so its draft stays in the Drafts tab. Discard the draft there once you see the ' + noun + '.', 'error');
        return;
      }
      return draftsCall('/drafts/delete', { taId: ta, ids: [d.id], why: 'finished', itemId: itemId }).then(draftsTell, function (e) {
        toast('The ' + noun + ' was created, but its draft could not be removed from the Drafts tab (' + ((e && e.message) || e) + '). Discard it there.', 'error');
      });
    });
  }

  loadLimits();   // v1.12.15 — read config/field-limits.json once per page

  window.InbxASF = {
    open:    publicOpen,
    startApply: startApply,   // v1.12.31 — the start screen's Fill in the form
    addMedia: function (m) { var ok = pageMediaAdd(m); if (ok && S.open) render(); return ok; },   // v1.11.13
    close:   publicClose,
    isOpen:  publicIsOpen,
    version: VERSION,

    // Internal — Chunk C wiring. Read-only contract: do NOT mutate
    // S or CFG from outside the IIFE; use the public API. Exposed
    // for console-debug and integration tests only.
    _internal: {
      state:                S,
      cfg:                  CFG,
      render:               render,
      computeRTP:           computeRTP,
      rtpReadyState:        rtpReadyState,
      hydrateArticle:       hydrateArticle,
      hydrateMedia:         hydrateMedia,
      launchBodyEditor:     launchBodyEditor,
      // Chunk C
      toast:                toast,
      commitSaveDraft:      commitSaveDraft,
      snapshotOriginals:    snapshotOriginals,
      tryRestore:           tryRestore,
      // v1.5.12 — exposed so ta-image-gen (Scenario L handoff) and any
      // external surface can route a freshly-created MEDIA item through
      // the ASF's own lifecycle-correct main/og/splash setters instead
      // of writing S.article directly. Without these, ta-image-gen's
      // handToAsf fell to its direct-write fallback, mainImageMediaId
      // did not survive into the createAsset payload, and Scenario 104
      // PATCHed media-items with [null] → 400 / rollback / empty shell.
      // v1.11.0 — on the Article form a generated image joins the
      // tray (AI badge, unused until placed) instead of becoming Main.
      setMainImageFromMedia:   function (media) {
        var AFg = articleModule();
        if (articleFormActive() && AFg && AFg.addGeneratedImage) return AFg.addGeneratedImage(media);
        return setMainImageFromMedia(media);
      },
      setOgImageFromMedia:     setOgImageFromMedia,
      setSplashImageFromMedia: setSplashImageFromMedia,
      // v1.11.0 — what ta-asf-article reuses. Read-only for anyone else.
      articleBridge:           function () { return getArticleBridge(); }
    }
  };

  // v1.1.11 — preload the companion stylesheet now (page load), before
  // the operator clicks Create, so the overlay is styled the instant it
  // opens even if the head's CSS <link> is stale or missing.
  ensureStylesLoaded();
  ensureAsfV35Styles();
  ensureAsfV92Styles();   // v1.9.2 — pending border, rail banner, empty-pick prompt
  ensureAsfV110Styles();  // v1.10.0 — left-column block, strip, tray tags, library modal
    ensureAsfV47Styles();   // v1.5.35 — ships its own rules; no CSS bump required

  log('mounted · v' + VERSION + ' · Articles drawn by ' + ARTICLE_MODULE_FILE +
      (articleModule() ? ' (loaded)' : ' (not loaded yet — it may load after this file)'));
})();
