/* ta-asf-article-v1.0.66.js */
/* ============================================================
   ta-asf-article-v1.0.66.js
   INBXIFY TA Studio — the Article form of the ASF (create and edit)

   v1.0.66 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — TWO COLUMNS, LESS HEIGHT (Jeff, 30 Dec; mockup
   "ASF in two columns" v0.1, accepted).
       · Sections 1, 2, 3, 5 and 6: what every article needs on the left, what is only sometimes needed on the right.
         No Field / Value / Status / Tools head and no hint line; the hint is on hover. A pill shows only for Missing,
         Done, AI and over. A changed field has its gold edge and a "cancel" at the end of its row.
       · 1: Where it runs beside Who pays; the sponsorship note is in the heading line; the old page is one line.
       · 2: the count sits under the label. One ✦ per field: outlined where the words came from print, and pressing it
         is the "change with AI" step. Address, Audio link and Revenue type moved here, so Section 7 is gone.
       · 3: "Print the writer's name" is a tick box in the head. Unticked, the section closes to one line and keeps what
         was typed. Name and title share a row, the co-writer is right under the writer, and the Expert badge and
         Sponsored label are beside the previews only.
       · 5: headers with AI, Read as, the raw text and the source details are in a column beside the editor.
       · 6: "Add a button readers can click" is a tick box in the head; off is one line.
       · Font colour in the body editor: the title's own colours (ix-rte-colour v1.0.0).
       · Pictures and Video keep their rows and look.
     Pairs ta-asf-article v1.0.36 (CSS), ix-rte-colour v1.0.0, ix-article-body v1.0.3, ix-title-design v1.0.2.
     HARDCODING: HC-P-FIP-13 and -14 are in ix-rte-colour and ix-title-design.

   v1.0.65 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — A DRAFT'S RED LINE GOES WHERE IT SAYS.
       · Jeff, 30 Dec: "Take one from print" opened the form and not Compare. Since v1.0.53 the hand-off (S.jumpOnOpen)
         waited for the form to be drawn by looking for the form's root INSIDE the root, which never matches. So no red
         line on a draft card ever went to its spot: Pictures, Body, Headline, Compare. It now looks at the root itself.
     HARDCODING: none new.

   v1.0.64 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — READ FROM PRINT IS ON THE PHOTO.
       · Jeff, 30 Dec: "Caption fail". v1.0.63 put the button, its progress and its errors in the Pictures head row, out
         of sight from the card with the empty caption. Now a card whose caption is empty has "Read it from print" right
         under the box, and the progress, the reason it failed with "Try again", or "Nothing printed for this photo"
         shows in the same place. One press still reads for every empty caption. The head-row button and the result
         lines stay.
       · Words that could not be checked against the PDF's own text are filled and say "check the spelling"
         (ix-print-captions v1.0.1), instead of being thrown away and called missing.
     Pairs ix-print-captions v1.0.1. HARDCODING: none new.

   v1.0.63 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — READ CAPTIONS FROM PRINT.
       · Asked for by Jeff, 30 Dec (Jim Parks's caption is on the page, not in the publisher's text file). A purple button
         in the Pictures tools reads the article's printed pages once (ix-print-captions v1.0.0) and fills the empty
         captions, as normal changes: gold edge, cancel, "from print". Shown only when the article has its printed page.
       · It never replaces a caption. Where print says something else, a line under the photos' heading gives both and
         "Use the printed words". The line also says how many were filled, already match, and have none in print.
       · An empty caption box says "No caption yet". "No caption in print" is said only after the page was read.
     Pairs ix-print-captions v1.0.0. HARDCODING: none new here (HC-P-FIP-12 is in ix-print-captions).

   v1.0.62 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The photo cards and the Insert photo menu (IxUc.faces, ix-uc v1.1.0).

   v1.0.61 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — THE ARTICLE FORMAT BAR STAYS IN VIEW.
       · Jeff, 29 Dec: "Article format must stay sticky under the new Article div". The bar pins just under the form's
         header row while the form scrolls. pinTops() (was byPinTop) measures both, whenever the bar or the byline is
         painted and when the window changes size: --a2-head-h is the header row, --a2-pin-top is the line under the bar.
         The byline preview, its marquee and the body toolbar pin at --a2-pin-top, so they stop under the bar.
     Pairs ta-asf-article-v1.0.34.css. HARDCODING: none new.

   v1.0.60 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — A PHOTO OFF THE PAGE, OR NO PHOTO.
       · A photo cut from the printed page (Compare with print v1.0.10, "Use this photo") joins Images as a real photo:
         no AI mark, and its own words. A generated one keeps the AI mark. Main only when there is none, as before.
       · "No: run without a photo" in Compare, or "Run without a photo" on the draft's card, sets S.noPhoto (ta-asf
         v1.12.40): the checklist then says "Photo: not needed" instead of asking for a Main and a share photo.
         Make Main on any photo brings the usual rules back.
       · jumpTo 'compare:photo' (the draft card's "Take the photo off the printed page") opens Compare already looking
         for the photo.
     Pairs ta-asf v1.12.40, ix-print-compare v1.0.10. CSS unchanged: ta-asf-article-v1.0.33.css. HARDCODING: none new.

   v1.0.59 (14 Dec 2026, Asset Previews S2 · Test 1) — THE ARTICLE PAGE HEAD DRAWS AGAIN.
     Webflow's published pages refuse to be framed, even by TA Studio on the same address (found in the Asset
     Preview's Test 1: the frame was not readable). The page-head preview and the byline bench's article page now load
     through IxNlPreview.page (ix-nl-preview v1.0.1): the page's HTML is fetched and written into the frame with its
     own address, so the page's scripts run as on the site and the form can read it. The frame's first, blank load is
     skipped. A page that answers 404 says the article has no page yet. Nothing else changed. CSS unchanged (v1.0.33).

   v1.0.58 (13 Dec 2026, Asset Previews S2 · Build; scoping v0.2 build need 2) — ONE PREVIEW ENGINE, SHARED.
     The tile engine the Live preview, the byline bench and Compare with print use now lives in the ix module
     ix-nl-preview v1.0.0 (window.IxNlPreview), so the Asset Preview (ta-asset-workbench v0.9.0) draws its email and
     web issue tiles with the same code. This form asks the Data Worker through IxNlPreview.ask and cuts tiles with
     IxNlPreview.isolate, .hide, .height and .crop; its panel, its words and its behaviour are unchanged. Load
     ix-nl-preview-v1.0.0.js before this file (manifests/ta.json). Without it the preview says so and draws nothing.
     The page head preview frame is named "ix-preview" as before; ix-shell v1.0.38 now shows only the article in it.
     CSS unchanged: ta-asf-article-v1.0.33.css. Nothing else changed.

   v1.0.57 (4 Dec 2026, ASF Rethink B2; canvas board 4, Jeff "build"; ruled 4 Dec: Ad Maker's clean-up tools, finding
     marks by contrast in a box, and upscaling; no brightness or colour) — CLEAN UP ON THE PHOTO SCREEN.
     Pairs ix-photo-compose v1.0.3 and ix-picture-cleanup v1.0.0 (+ their CSS). CSS unchanged: ta-asf-article-v1.0.33.css.
       · Photo and crops gets a Clean up tab (ix-photo-compose o.cleanup). It opens ix-picture-cleanup on that photo;
         its Crops tab comes back here with nothing saved.
       · "Use the cleaned copy" saves a NEW MEDIA photo (the original is never changed) and puts it in the original's
         place on this article: next to it in the tray, as Main and/or OG when the original was, and in the photo
         essay's gallery. Its caption and alt text are the original's. The original stays in the tray, marked
         Unused, until it is taken out. A photo inside the body keeps the original; the toast says so.
       · Nothing is written to the article until Save, as with every photo change.
     Nothing else changed.

   v1.0.56 (4 Dec 2026, ASF Rethink B2; canvas "ASF B2 · AI studio everywhere mockup v0.1", boards 1 and 2, Jeff
     "build"; Jeff: "if they're captions, you use them and you make them evident … over time I might want to create
     captions"). Pairs ta-asf-article-v1.0.33.css, ix-ai-studio v1.0.3 and config/ai-studio.json fields.article.caption.
       · THE CAPTION ✦ ON EVERY PHOTO CARD. A card with no caption shows a purple "Write a caption" button; a card with
         a caption (from print or typed) shows the quiet square ✦ beside its "from print" tag. Nothing is written for
         you: the box stays as it is until you press one.
       · Either opens the AI studio on that photo's caption, with the photo on the left. The studio sends the photo with
         the headline, the body and where the photo runs, and writes inside the caption's soft aim (200, config).
       · Use this puts the caption in the box as a change: gold edge, purple glow on the card, "AI" by the label, cancel.
         Save writes it to the photo's MEDIA row. After Save the small AI mark stays until a hand edit (ix-content
         /ai/marks on the article, field cap_<photo id>).
       · The title's standing instruction for captions, and the "make it standing" offer, work as on the words fields
         (one per field per title, ix-content /ai/standing, field "caption").
       · The caption box's hint reads "No caption in print" (was "only if printed").
     Nothing else changed.

   v1.0.55 (4 Dec 2026, ASF Rethink B2) — KEEP AS DRAFT KEEPS CAPTIONS AND ALT TEXT (carried in from C2).
     Pairs ta-asf v1.12.38 and ix-drafts v1.0.3. CSS unchanged: ta-asf-article-v1.0.32.css.
       · draftPhotos() (on window.InbxASFArticle): every photo in the tray, in tray order, each with its caption, alt
         text and "from print" mark as they are on the card now. ta-asf's Keep as draft stores this list.
       · A draft opened with Finish brings the list back (S.draftPhotos): each photo joins the tray, and its caption
         and alt text show as unsaved changes (gold edge, cancel), so Save writes them to the photo's MEDIA row. A
         photo with kept alt text is not sent to the AI again.
     Nothing else changed.

   v1.0.54 (3 Dec 2026, ASF Rethink A6 · Article kinds) — THE FORM FOLLOWS THE ARTICLE FORMAT; "READ AS" ON THE BODY.
     Pairs ta-asf v1.12.37 (Video article no longer "soon") and ix-save-rail v1.0.3 (the reminder item). Needs
     ix-content v1.7.3 for "Always read <section> as …" (the rest works without it). Rulings (Jeff, 3 Dec; canvas
     "ASF A6 · Article kinds mockup v0.1"):
       · VIDEO ARTICLE. A new chapter, Video, shows only on a video article, between Byline and Pictures: the video
         link (required, on the what's-left list as "Add the video link") and a line under it saying whether the site
         can play it (YouTube, Vimeo, a video file: plays; anything else: "may not play", Save still goes ahead). The
         Main photo is the poster. The video link is gone from Rarely used; the audio link stays there. Chapter numbers
         follow what is shown.
       · SWITCHING KIND KEEPS WHAT NO LONGER APPLIES, HIDDEN AND UNSAVED (ruling A). Leaving Video article puts a typed
         video link aside; leaving Photo essay puts a changed gallery aside. Neither is saved while the article is
         another kind, and switching back brings it back. The kind band says what is kept ("Kept, not used while this
         is a Standard article: the video link."). Cancel changes forgets what was put aside.
       · THE BODY IS OPTIONAL on a photo essay and on a video article (only Standard asks for it).
       · A PHOTO ESSAY'S GALLERY PHOTO WITH NO CAPTION IS A STRONG REMINDER, NOT A STOP: dark red "!" with "Reminder"
         on the rail's list, outside the missing count ("✓ Complete · 1 reminder"), and Save asks once: "… has no
         caption. Add captions / Save anyway".
       · READ AS (Body chapter). A dropdown of the Transcriber's reading kinds (Let the reader decide, Article, Recipe,
         Steps / how-to, Q&A, Numbered list) and "Read the body again as …": from the print page when the article has
         one (ta-asf S.printSource; up to 4 pages while the reader says it goes on), otherwise from the body as it is
         (reshaped, no words added). The new body replaces the old one; "cancel body" puts the old one back. With a
         Section chosen, "Always read <section> as <kind>" saves that section's reading in ix-content
         (/sections/reading), read back before the box shows it ticked; the drafting job (ix-draft-job v1.3.2) reads
         that section's print pages the same way. The dropdown starts on the section's reading.
     HARDCODING: HC-P-A6-4 which keys each kind keeps aside (video: videoUrl; photo essay: galleryMediaIds) and what
       each kind requires; HC-P-A6-5 the hosts the site plays (YouTube, Vimeo, .mp4/.webm/.mov, as ix-article
       videoSource); HC-P-A6-6 the words of the Video chapter, the kept line, the reminder question and Read as; up to
       4 print pages for a read.

   v1.0.53 (3 Dec 2026, ASF Rethink C2 · Drafts tab) — KEEP AS DRAFT ON THE RAIL; A DRAFT OPENS WHERE IT NEEDS YOU.
     Pairs ta-asf v1.12.32.
       · A new article's gold rail gains "Keep as draft" (ghost, at the left of the right-hand buttons). It keeps what
         is filled in as a draft in the Drafts tab (ta-asf keepDraft); nothing goes to Webflow. Not on an edit, and
         not on the start screen.
       · The Drafts tab's red items open the form at their spot (ix-drafts v1.0.0): ta-asf hands over jumpTo, and once
         the form is drawn the first time it goes there ('f:<field>' and 'ch:<chapter>' as the rail's what's-left
         list does, 'compare' opens Compare with print).
     Nothing else changes. HARDCODING: none new (the words are HC-P-C2-4).

   v1.0.52 (2 Dec 2026, ASF Rethink A5b, Jeff: "Is the article a true rendering of what it looks like online? I
     don't think it is.") — COMPARE SHOWS THE REAL ARTICLE PAGE. Ruled: the right side of Compare with print is
     the title's real article page, as the form's Preview → Web draws it. Compare is handed:
       · page(): the article page's address, from the same Data Worker /article-preview answer the Email tile
         uses (one ask per open, shared by both views);
       · pagePrepare(doc): what Preview does to the live page: keeps the article column only, puts in the form's
         current headline, deck and byline, and the current Main photo when it changed. It returns the
         headline, the body and the Main photo's elements, so Compare can draw its marks and tags on them.
     A new article that was never saved has no page yet; Compare says so and shows its simple view.
     Needs ix-print-compare v1.0.5. Nothing else changes.

   v1.0.51 (2 Dec 2026, ASF Rethink A5b · Compare with Print) — COMPARE WITH PRINT IS FULL SCREEN.
     Ruled (Jeff, 2 Dec; canvas "ASF Start Screen mockups v0.1 · A5", board 5):
       · The save rail gains "Compare with print", after Preview Email and Web. It shows only when the article
         has a print source (ta-asf S.printSource: an allocation, found on edit through /article-print, or a
         PDF uploaded on the start screen in this session). It opens ix-print-compare v1.0.0 full screen.
       · THE OLD PANEL IS RETIRED. The "Compare with print →" link beside See raw text is gone, and the form
         no longer draws ta-asf's print panel beside the body. Grab from print (Images) now opens the full
         screen ready to draw a photo box. ta-asf's renderPrintPanel stays in ta-asf until its next bump.
       · What the screen changes is a normal change: "Use printed words" sets the body or the headline here
         (gold edge, cancel, Save); "Add to article" goes through addPrintPhoto, as Grab from print did.
       · The Email tile view asks the Data Worker's /article-preview, as the Preview panel does. No Make read.
     Needs ix-print-compare v1.0.0, ix-pdf-pager v1.2.0 and ix-print-photo v1.0.2. Without ix-print-compare
     the button is not shown. Pairs ta-asf-article-v1.0.32.css (unchanged).
     HARDCODING: none new here (the screen's own are HC-PC-1 to 5 in ix-print-compare).

   v1.0.50 (2 Dec 2026, ASF Rethink A5) — the Sponsorship row asks ix-sales for article obligations by name
   (GET /obligations?kind=article). ix-sales v1.3.27 leaves them out of the default list, so sends stay sends
   everywhere else. Needs ix-sales v1.3.27. No other change.

   v1.0.49 (2 Dec 2026, ASF Rethink A5) — PART OF A SPONSORSHIP.
     Ruled (Jeff, 2 Dec): an article that comes with a franchise sponsorship (Explore Joy sponsors the travel
     section and writes its travel article) is recorded through OBLIGATIONS, not Paid. No new ARTICLES field.
       · Who pays opens with a note: if the writer's business sponsors this article's franchise, leave Paid and
         Customer blank and pick the sponsorship below. Paid is only for an article bought on its own.
       · NEW row "Sponsorship": the open Article obligations on this title whose sales record is a franchise
         sponsorship (ix-sales GET /sales and GET /obligations, the staff login; no Make read). Each reads
         "<customer> · <franchise> sponsorship · <due month>". On an edit, the one already linked to this article
         is shown.
       · Save links the picked obligation to the article (Scenario G linkObligation, as the paid path does), or
         unhooks the old one (unlinkObligation). Paid stays off, so there is no second "Sponsored by" label and no
         ad inside the tile; the franchise band carries the sponsorship.
       · With Paid on, the row reads "Not needed" and is off. Optional otherwise; it never stops Save.
     Needs TA_CONFIG.salesUrl (the ix-sales Worker, already set for the Clients tab). The sponsorship's article
     obligations are made by ix-sales when the sale is entered (separate build: a sponsorship sale's "articles").
     HARDCODING: HC-P-A5-5 the note's words; HC-P-A5-6 an obligation counts as a sponsorship article when its
     sale has a franchise and its type or slot shape reads "Article".

   v1.0.48 (2 Dec 2026, ASF Rethink A5) — the start screen is told the form's field limits (ctx.limit(key)), from
     config/field-limits.json through limitsFor(), so it can keep a printed headline whole when it fits (Jeff, 2 Dec).

   v1.0.47 (2 Dec 2026, ASF Rethink A5, Test 1 nits) — THE START SCREEN SITS UNDER THE BAND, AT ITS WIDTH.
     Jeff: "the window is too far down on page and should be same width as the [band] above". The form's root
     keeps 180 px at its foot for the rail; on the start screen that space sat between the band and the steps.
     On the start screen the root's foot is 16 px, and the start screen takes the root's side margins
     (--ix-sp-32) with the rail's 180 px under it instead, so its edges line up with the band's.

   v1.0.46 (2 Dec 2026, ASF Rethink A5 · Start screen) — A NEW ARTICLE OPENS ON ITS START SCREEN.
     Ruled (Jeff, 2 Dec, canvas "ASF Start Screen mockups v0.1 · A5"):
       · While ta-asf's S.start is not done, the New Article Record shows the start screen (ix-article-start
         v1.0.0) in place of the sections: the header row and Close form as always, the band, then the steps. It
         sits beside the form's root, like the rail, so the page's surface reset leaves its colours alone.
       · The save rail says what the step needs. Save is off until the form is filled in; on step 3 the rail's
         gold button reads "Fill in the form →" and is the step's one way on. Cancel changes stays off (nothing
         has changed yet). Cmd+S does nothing on the start screen.
       · When the start screen hands over (InbxASF.startApply), the form is drawn fresh with everything in it,
         exactly as an open with those values drew it before.
       · THE BAND IS THE ARTICLE FORMAT (Jeff, 2 Dec): its small label reads "Article Format" (was "This is a"),
         and the menu and its note say Article Format. Choices unchanged: Standard article, and Photo essay and
         Video article once A6 makes them choosable.
     Needs ta-asf v1.12.31 and ix-article-start v1.0.0. Without ix-article-start the form opens as before.
     HARDCODING: none new (the start screen's words are HC-P-A5-4 in ix-article-start).

   v1.0.45 (1 Dec 2026, ASF Rethink A4; Jeff: "use the nice standard article … and make that a drop down … with a
     chevron") — THE KIND NAME IS THE DROPDOWN. v1.0.44's white select box is gone. The band shows the kind exactly as
     before (the large serif "Standard article") with a gold chevron beside it; clicking the name opens a short dark
     menu under it with the kinds that can be chosen (the current one ticked; a kind marked soon is left out).
     Clicking outside or Escape closes it and changes nothing. Picking another kind is a change: the band's gold
     border, "Changed. Save writes the new kind." with cancel, counted on the save bar, as in v1.0.44.
     Pairs ta-asf-article-v1.0.32.css. Nothing else changed.

   v1.0.44 (1 Dec 2026, ASF Rethink A4 · Test 8; Jeff: "I just would like a straight drop-down … I should only cancel
     if I change its type … if video article is not available, just don't even show up") — THE KIND IS A PLAIN DROPDOWN.
     The band reads "This is a [Standard article ▾]": the platform's standard dropdown, always there, no change link.
     Opening it and closing it without a new pick changes nothing and asks for nothing. Only kinds that can be chosen
     are listed (a kind marked soon, Video article today, is left out; the article's own kind is always listed).
     Picking another kind is a change: gold border, "Changed. Save writes the new kind." with cancel, counted on the
     save bar as before. LINKS: Save calls ta-asf blockedByLinks() first (ta-asf v1.12.30), so a link that is not a
     whole address stops the Save before any caption is written. Pairs ta-asf-article-v1.0.32.css. Nothing else changed.

   v1.0.43 (1 Dec 2026, ASF Rethink A4; Jeff: "have standard article with a change link with a drop down to take it to
     photo or to video. You don't need to show them if it's a standard article") — THE KIND BAND, QUIETER.
     The band shows only the article's kind ("This is a Standard article") and a small change link. change opens one
     dropdown in its place listing every kind (a kind that comes later is listed, not choosable). Picking another kind
     is a change like any field: the dropdown keeps the choice with a gold border, the band says "Changed. Save writes
     the new kind." with cancel, and the save bar counts it ("type"). A new article opens with the dropdown. The
     Photo essay / Video article buttons beside the name are gone. Pairs ta-asf-article-v1.0.32.css. Nothing else
     changed.

   v1.0.42 (1 Dec 2026; raised by Make Credits · Worker Moves S1) — NO AI ALT CALL BEFORE THE SAVED ALT IS KNOWN.
     On every Article edit open, the Main photo reached the tray before the article-photos answer, with an empty alt
     (alt lives on MEDIA, not on the ARTICLE), so runAltQueue() asked the AI; the answer then filled the alt from MEDIA
     and the AI's sentence was thrown away: a paid call per open, 0 changes. runAltQueue() now waits while an existing
     article's photos are being read (artPhotos state '' or 'loading'); the answer's render queues it again. A new
     article ('new') and a read error keep the old behaviour. The rule stays: AI only for a photo whose saved alt is
     empty. Pairs ta-asf-article-v1.0.32.css. Nothing else changed.

   v1.0.41 (1 Dec 2026, ASF Rethink A4, Jeff's Test 2 rulings by voice). Pairs ta-asf-article-v1.0.32.css.
     1 · THE ALT AND CAPTION BOXES SHOW THE WHOLE SENTENCE. It is as wide as the card and grows down with its words; nothing
         scrolls inside it (the standing rule). Enter is blocked and a pasted line break becomes a space.
     2 · NO MAIN OR OG ON THE PHOTO SCREEN. Main and OG are set only on the cards; the photo screen is for viewing
         and cropping, with Cancel and Use these crops.
     3 · THE PICTURES TOOLS ARE IN THE SECTION 4 HEAD ROW: + Add from library, ✦ Generate image, Upload (and Grab
         from print when there is a print page). The line under the photos keeps only its note.
     4 · SECTION STATUS SPELLED OUT, EVERY SECTION: a green "All requirements met" or a salmon "N requirements
         missing" (one fixed width), which is a button that jumps to the first missing item. The call to action
         still reads "Off" when it is off.
   HARDCODING (provisional): HC-P-A4-9 the section status words.

   INBXIFY TA Studio — the Article form of the ASF (create and edit)

   v1.0.40 (1 Dec 2026, ASF Rethink A4; Jeff by voice, 1 Dec) — THE PHOTO SCREEN. Pairs ix-photo-compose v1.0.2.
     1 · Clicking a photo, or its "Photo and crops" button (was "Adjust crops"), opens one screen headed with the
         photo's own name ("Photo 2 · Chef Maria at the stove"), labelled "Photo and crops" above it, on the whole
         photo with no cut picked.
     2 · ‹ › keep any crop changes and move to the next photo; Cancel changes on the rail still undoes them.
   CSS unchanged: ta-asf-article-v1.0.31.css.

   INBXIFY TA Studio — the Article form of the ASF (create and edit)

   v1.0.39 (1 Dec 2026, ASF Rethink A4 · Pictures, Jeff's Test 1 rulings)
   Pairs ta-asf-article-v1.0.31.css and ix-photo-compose v1.0.1 (+ its CSS).
     1 · ONE SCREEN FOR A PHOTO. Clicking a photo opens Adjust Crops (ix-photo-compose v1.0.1, redesigned on board 6)
         with Make Main and Make OG in its footer and ‹ › between this article's photos. The separate dark viewer is
         gone ("very small photo, gigantic space"). Adjust crops on the card opens the same screen.
     2 · "Add an inset to this photo" replaces "Make inset photo" (Jeff, option A): the card you press stays the big
         photo. The two photo buttons now stack, one per line, so the words fit.
     3 · ALT TEXT IS WRITTEN FOR YOU. Every photo of the article with no alt text gets one from the AI (the inset
         photo's route, IxPhotoCompose.altFor), one at a time, as soon as the form has the photo: on open (old
         articles too), after an upload, after the library. It is a pending change with the ✦ mark; Save writes it to
         the photo's MEDIA row. The "○ needed" warning is gone.
     4 · ALT TEXT IS HIDDEN, quietly viewable (Jeff, 1 Dec): one small grey line on the card ("Alt text ✦ · view"),
         which opens the box to read or edit it. The what's-left list jumps there and opens it.
   HARDCODING (provisional): HC-P-A4-6 the alt line words ("Alt text", "writing…", "could not be written").

   INBXIFY TA Studio — the Article form of the ASF (create and edit)

   v1.0.38 (30 Nov 2026, ASF Rethink A4 · Pictures; mockup "ASF Pictures mockups v0.1 · A4", Jeff "build", 30 Nov)
   Pairs ta-asf-article-v1.0.30.css, ix-media-library v1.0.0 (+ its CSS), ix-issue-data v1.0.232, ta-asf v1.12.24.
     1 · ONE ROW OF PHOTOS. The Main and OG slots above the photos are gone (Jeff asked why photos showed twice).
         Every photo of the article is one card in one row of equal cards.
     2 · MAIN AND OG ON THE CARD. Two pills under each photo are both the tag and the button: lit gold "★ Main" and
         lit "OG · follows Main" / "OG · own choice" say this photo has the role; "Make Main" / "Make OG" move it here.
         Main can only be moved (it is a Must); OG follows Main until another photo is made OG; clicking a lit
         "OG · own choice" puts OG back to following Main. A card whose role changed has the gold edge and a cancel.
     3 · NAMES IN WORDS. A photo is "Photo <n> · <its caption, else its alt text, about six words>", or "Photo <n>".
         The file name shows only on hover (Jeff, 30 Nov). Used on the cards, the what's-left list ("Alt text for
         Photo 3 (In body 2)"), the change list and the crop and inset panels.
     4 · A PHOTO IT CAN'T SHOW is its own card in the row, saying where the article uses it and why; no MEDIA id.
     5 · THE VIEWER. Clicking a photo opens it full size (IxMediaLibrary.view) with ‹ ›, Make Main, Make OG and
         Adjust crops.
     6 · THE LIBRARY. "+ Add from library" opens the full-screen library (IxMediaLibrary.open): every photo of the
         title from the Data Worker (no 100-row cap), 160 px tiles, several at once.
     7 · "Generate image" is a purple ✦ button (ix-ai-btn), like every AI button.
     8 · Clean-up (B1 §6): the retired "Generate from body" strip code (renderAi, aiSummary, THINK) is gone, and the
         CSS drops the dead ink-rail (.asf2-rail…) and strip rules.
   HARDCODING (provisional): HC-P-A4-3 the name words ("Photo", "In body", "can't be shown").

   INBXIFY TA Studio — the Article form of the ASF (create and edit)

   v1.0.37 (30 Nov 2026, ASF Rethink B1; Jeff) — "Change headline with AI" (and the subtitle and banner versions)
     is purple with the ✦ (ix-ai-btn ix-ai-btn--quiet), like every AI button. Lock again stays plain. Built on
     v1.0.36 (Title Branding S2); CSS unchanged (v1.0.29).

   v1.0.36 (30 Nov 2026, Title Branding S2) — THE BODY IS WRITTEN IN THE TITLE'S LOOK.
   Pairs ta-asf-article-v1.0.29.css, ix-title-design v1.0.0, ix-article-body v1.0.0 (CSS),
   ix-rte-link v1.0.0 (+ its CSS). Everything else is v1.0.35 unchanged.
     1 · The Body editor carries class "ix-article-body": the same rules as the ARTICLES page,
         on the title's fonts and colours (ix-title-design reads /site for the page's title).
         Spectral and Fraunces are gone from the editor (closes HC-P-RTE-1 for this form).
     2 · Links: the title's link colour, 2px underline, hover colour; Webflow's site-wide link
         font no longer reaches them (closes HC-P-RTE-2 for this form).
     3 · The link box (ix-rte-link): opens under the selected words from the link button or
         Cmd-K; a click on a link shows its address with Edit, Remove, Open, Cancel; pasting
         an address onto selected words makes a link (R8). Trix's own link dialog is not used.
     4 · The Button (R7): Style Link | Button in the link box. Saved as <a class="ix-cta">;
         the editor holds it as <ins> inside the link (IxRteLink.toStored / toEditor at the
         three places the body passes between the form and the editor).
     5 · Without ix-rte-link on the page the form behaves as v1.0.35 (Trix's own dialog).

   v1.0.35 (29 Nov 2026, ASF Rethink B1 · AI Studio; mockup "ASF AI Studio mockups v0.1 · B1" approved by Jeff 29 Nov)
   Pairs ta-asf-article-v1.0.26.css, ta-asf v1.12.23, ix-ai v1.5.0, ix-ai-studio v1.0.0 (+ its CSS and
   config/ai-studio.json), ix-save-rail v1.0.2, ix-content v1.4.0.
     1 · THE PURPLE ✦ ON EVERY WORDS ROW (headline, subtitle, banner statement, Web teaser, Email teaser) opens the AI
         studio for that field, with its limit from config/field-limits.json. Use puts the studio's draft in the field as
         a change (gold edge, cancel); Save writes it.
     2 · THE PRINT FIELDS KEEP THEIR SOURCE WORDS (Jeff, 29 Nov; HC-021 re-read). Headline, subtitle and banner statement
         hold what print or the file says. Their ✦ is off (dashed) until "Change … with AI" is pressed on that row;
         "Lock again" turns it off. A field that was empty when the form opened is open from the start.
     3 · THE TEASERS ARE WRITTEN FROM THE BODY when they are empty (Jeff, 29 Nov): once per open, as soon as the body has
         words and the limits are read, both in one call, measured by code. Never over words already there.
     4 · AI WORDS ARE MARKED. A change holding AI words has a purple glow beside its gold edge and the pill "AI · check
         it". Once saved, a small purple "AI" mark stays by the label until the words are edited by hand (the hash of
         the saved words is kept in ix-content /ai/marks).
     5 · ONE-TAP TOOLS beside the ✦: ✦ Make it fit (a field over its limit, or a teaser outside its aim; on the print
         fields only once unlocked) and ✦ Write from web teaser (on the Email teaser, when the Web teaser has words).
     6 · THE "AI assist · Generate from body" STRIP IS RETIRED (Jeff, 29 Nov). Its section headers are now their own
         purple button, ✦ Add section headers, in the Body section's head, with Undo headers.
     7 · THE SAVE RAIL IS THE GOLD ix-save-rail (Jeff, 29 Nov: "do in B1"). Same words, the readiness ring and what's
         left (✓ done, red ○ missing; each item jumps to its field or ticks), Preview Email and Web, Cancel changes,
         Save. The save-anyway box opens above it as before.
   HARDCODING (provisional): HC-P-B1-11 the three print fields; HC-P-B1-12 the teasers are written once the body has 200
   characters, 1.5 s after the last change; HC-P-B1-13 the body sent to the model is cut at 12,000 characters.
   v1.0.34 header follows.

   v1.0.34 (29 Nov 2026, ASF Rethink A3) — THE ⓘ SHOWS THE RUNNING VERSION; THE LIT PREVIEW BUTTON STAYS READABLE.
   Pairs ta-asf-article-v1.0.25.css.
     1 · VERSION was a typed '1.0.30' that v1.0.31 to v1.0.33 never bumped, so the ⓘ said 1.0.30 while 1.0.33 ran
         (Jeff's screenshot, 29 Nov). It is now read from this file's own name as the page loaded it; the typed value
         is only the fall-back, and is this version.
     2 · CSS v1.0.25: under the mouse, the lit rail button (Email or Web) took the dark hover fill with its dark words,
         so it read as blank. A lit button keeps its white fill.
   Nothing else changed.
   v1.0.33 header follows.

   v1.0.33 (29 Nov 2026, ASF Rethink A3, Jeff "fix Preview panel") — THE FORM MAKES ROOM FOR THE PREVIEW PANEL.
   Pairs ta-asf-article-v1.0.24.css. The Preview panel (A2's panel B, 784 px, fixed at the right) lay over the form, so
   it hid the right of the pinned byline boxes and the Status and Tools columns. While it is open the form now carries
   asf2--pv and the CSS narrows the form beside it; the pinned boxes and the panel are measured again for the new
   width. On a window too narrow to fit both (HC-P-A3-10) the panel still lies over the form, as before. Pairs
   ix-issue-data v1.0.230+, as v1.0.31 did.
   v1.0.32 header follows.

   v1.0.32 (29 Nov 2026, ASF Rethink A3, Jeff) — "SECTION", AND CANCEL CHANGES THAT ALWAYS CANCELS. Same CSS
   (ta-asf-article-v1.0.23.css). Pairs ix-issue-data v1.0.230, as v1.0.31 did.
     1 · The form's words say "Section 1", not "chapter 1" (Jeff: change the word "Chapter" to "Section").
     2 · Cancel changes put the form's values back but could leave a box showing the old typing: a field that still had
         the focus was skipped by the repaint (it never rewrites the box you are typing in), so its words stayed on
         screen and the next key made the change again. Cancel now takes the focus out of the form first and repaints
         every box. Also: the body editor's reloaded text is taken as the saved body, so reloading it no longer counts
         as a change; an opened co-writer row that holds nothing closes again.
   v1.0.31 header follows.

   v1.0.31 (29 Nov 2026, ASF Rethink A3, Jeff "now") — EVERY PHOTO OF THE ARTICLE. Same CSS (ta-asf-article-v1.0.23.css).
   Pairs ix-issue-data v1.0.230. "This article's photos" was built from the MEDIA list Webflow prints on the page, which
   holds 100 rows at most (Jeff's console, 29 Nov: "MEDIA on page: 100"), so an article's older photos were left off
   without a word. On open the form now asks the Data Worker (GET /media?photo=1&article=) for every photo of the
   article: Main, the body's photos, the gallery, every MEDIA row linked to the article, and the photos its inset photos
   were made from. They join the tray with their captions, alt text and crops. A photo the article points at that
   MEDIA does not hold (or holds archived) is named under the tray head with where it is used, never dropped quietly;
   so is a failed read. A new article has only the photos added in this visit. Nothing else changed.

   v1.0.30 header follows.

   v1.0.30 (28 Nov 2026, ASF Rethink A3, Test 1c passed) — THE EMAIL AND WEB BOXES ARE ONE HEIGHT. Same CSS
   (ta-asf-article-v1.0.23.css). Jeff, 28 Nov: "make the two email and web the same height". Both white areas take
   the taller one's height, each byline centred in its own; when a box shows a message instead (No byline, loading),
   the two boxes still match. Nothing else changed.

   v1.0.29 header follows.

   v1.0.29 (28 Nov 2026, ASF Rethink A3, Test 1c) — ONLY THE BYLINE BAND SHOWS. Same CSS (ta-asf-article-v1.0.23.css).
   Jeff's screenshot, 28 Nov: grey bars beside the pinned email and web previews. The cut hid what was above and below
   the byline but not what was beside it (the email shell's margins, the page's columns). Each frame is now clipped to
   the band itself (clip-path), across the tile or the article column, shown at real size (never enlarged), and the
   white box around it is exactly as wide as the band, centred on the cream ground.
   Nothing else changed.

   v1.0.28 header follows.

   v1.0.28 (28 Nov 2026, ASF Rethink A3, Test 1b) — THE REAL PREVIEWS PIN, CUT TO THE BYLINE; PHOTO CREDIT TO
   PICTURES. Pairs ta-asf-article-v1.0.23.css. Jeff, 28 Nov: what must stay in view is the email and the web as
   readers see them ("that is what changes"), not the big drawn byline; and the photo credit belongs in chapter 4.
     1 · The bench pins under the form's header row while chapter 3 scrolls, and leaves with the chapter. Each box is
         now cut to the byline itself (the email's data-ix-cut="byline" cell, the page's .ixr-by), across its own
         words and shown at its real size (never enlarged), centred. Not the headline:
         the headline doesn't change in this chapter, and with it the pair would be taller than the screen.
         When nothing prints, the box says why (No byline, or no writer yet).
     2 · The drawn marquee is gone: the real previews replace it. Its facts stay, beside the two boxes in the pinned
         strip: Badge and Sponsored.
     3 · Photo credit (the photographer and Show/Hide) moves to chapter 4, Pictures, at the top, beside the photos
         it prints under (Jeff, 28 Nov).
     Nothing else changed.

   v1.0.27 header follows.

   v1.0.27 (28 Nov 2026, ASF Rethink A3, Test 1 passed) — THE BYLINE STAYS IN VIEW; THE CEREMONY 20% SMALLER. Pairs
   ta-asf-article-v1.0.22.css. Jeff, 28 Nov: "dial it back" about 20%, and keep the byline fixed at the top while the
   settings under it scroll. The marquee pins under the form's header row while chapter 3 scrolls, and leaves with the
   chapter. This file measures the header row (byPinTop) so the pinned byline sits just under it. The sizes are CSS.
   Nothing else changed.

   v1.0.26 header follows.

   v1.0.26 (28 Nov 2026, ASF Rethink A3 · The byline) — THE BYLINE CHAPTER. Pairs ta-asf-article-v1.0.21.css, ta-asf
   v1.12.22 (No byline saved and read back), ix-issue-data v1.0.229 (No byline, the byline facts, /recent-writers),
   ix-article v1.0.21 (its byline drawing for the preview) and the six A3 email templates (data-ix-cut marks). Jeff's
   rulings: R1–R7 (25 Nov, Scoping v1.0) and mockup v0.2's V1–V7 (28 Nov, all accepted).
     1 · ONE PATH, IN A1'S ROWS (V1, R4). Chapter 3 opens with the marquee, then the bench, then A · Who wrote it,
         B · What prints under the name, C · Also credited, as rows like the other chapters.
     2 · THE MARQUEE (R2). The byline at reading size, as it will print: the Expert badge, "By", the writers, their
         titles and the business line, with three facts beside it (Badge, Sponsored, Photo). Form tokens, not the
         title's look: the real look is in the bench under it.
     3 · THE LIVE BENCH (R3, V2 option 2). Two boxes always on screen in the chapter: the real email tile (the title's
         own template through /article-preview, the same answer panel B uses) and the real article page, each cut from
         the top of the headline to the bottom of the byline (or the subtitle, or the headline, with No byline). The
         email cut reads the A3 templates' marks (data-ix-cut="head" / "sub" / "byline", HC-P-A3-2); a template without them says so, never the whole tile instead. The
         page box redraws the byline with ix-article's own code (V7). A new article has no page yet, and its box says so.
     4 · NO BYLINE (R8, V3). "A byline | No byline" is the first row. No byline (ARTICLES no-byline) greys the writer
         rows and the tiles, lifts Writer from the what's-left list (shown done: "not needed"), and prints nothing.
         The Sponsored line still prints on a paid article, and a note says so.
     5 · RECENT WRITERS (V4). This title's writers, newest first, eight at most, from the Data Worker. One click fills
         the writer and the title.
     6 · TITLES AND BUSINESS LINE (R5). Two equal tiles, each showing its exact words, struck through when hidden;
         Business line is greyed with no Customer and says where to set one.
     7 · CHECKS AT THE FIELD (R6, V5). Prints twice, a typed "By", all capitals (writer and co-writer), an uneven
         two-writer stack, a badge with no business. Each under its field with one-click fixes; the chapter head
         counts them; they never stop Save and are not on the what's-left list.
     8 · READ-ONLY ROWS (R7, V6). The Expert badge (from the client record) and the Sponsored label (the publisher's
         words, else the platform's, from the Data Worker; nothing typed here), each saying where it changes.
     9 · Panel B's article page head follows byline edits too (V7).
     Saves: ta-asf v1.12.22 sends noByline. Nothing else changed.

   v1.0.25 header follows.

   v1.0.25 (28 Nov 2026, ASF Rethink A2, Test 4) — THE WHOLE ARTICLE, ITS COLUMN ONLY. Pairs ta-asf-article-v1.0.20.css
   (unchanged). Jeff, 28 Nov: the page head showed the whole page (grey strip where the ads sit, at 56%) and stopped at
   the photo, so the article could not be read further.
     1 · WHY. The head was measured to the top of the share row, which this file had already hidden; a hidden row
         measures 0, the size came out below zero, and the preview fell back to the whole page without saying so.
     2 · The share row, the story and everything else in the article column now stay. The picture is the article
         column (.ixr-tile) from the top of the article area (its band and sponsor line, if any) to the column's end:
         centred, at the panel's full width, the whole story. The panel scrolls down it like a page.
     3 · Never a silent fall-back: when the column (or a tile's block) cannot be found, the picture's place says so.
     4 · The pictures are measured again as late photos and ads arrive (each picture load in the frame, and at 0.5 s,
         1.5 s and 4 s), so the bottom of the story is never cut.
     Nothing else changed.

   v1.0.24 header follows.

   ta-asf-article-v1.0.24.js

   v1.0.24 (28 Nov 2026, ASF Rethink A2, Test 4) — THE TILE ALONE, FULL WIDTH; THE PANEL SCROLLS LIKE A PAGE. Pairs
   ta-asf-article-v1.0.20.css. Jeff, 28 Nov: the sign-off ("Thanks for reading…") still showed, the fourth time; use the
   width; the web width equals the email width; the article head centred, with no empty space where the site's ads sit.
     1 · WHY THE SIGN-OFF STAYED. The email shell holds the blocks and the sign-off as rows of one table. Reading it, the
         browser wraps the rows in a tbody and leaves the start marker outside it, so the cut kept the whole tbody,
         sign-off included. Now everything before the start marker and after the end marker is hidden at every level
         up to their common parent, and every sibling above that. Checked against the real email-shell-v1 and
         web-shell-v6 templates, not hand-made samples.
     2 · CROPPED TO THE BLOCK. Each tile is shown from the box the block itself takes on its page (the range between
         its markers), not the shell around it; the page head from the article column (from its top band to above the
         share row), not the page around it. No empty margins, no space where the site's ads sit.
     3 · ONE FULL WIDTH. Every picture (email tile, web tile, page head) is scaled to the panel's full width, so the web
         width equals the email width and both use the room. The panel scrolls up and down like a page when the
         pictures are taller than it (Jeff, 28 Nov: yes); nothing scrolls inside a picture.
     Nothing else changed.

   v1.0.23 header follows.

   ta-asf-article-v1.0.23.js

   v1.0.23 (28 Nov 2026, ASF Rethink A2, Test 3 passed) — THE PREVIEW USES THE WIDTH; EMAIL AND WEB THE SAME WIDTH.
   Pairs ta-asf-article-v1.0.19.css and ta-asf v1.12.21. Jeff, 28 Nov: widen the preview itself (about 15%)
   and show Email and Web at the same width.
     1 · The tile is cut to the block alone. When the block markers sat under different parents, every child of their
         common parent was kept, so the issue's closing note ("Thanks for reading…") came along and took height. Now
         only what lies between the markers is kept.
     2 · One display width for Email and Web: the most that lets every view fit the panel's height, never wider than
         the panel. Both views are built and laid out at once (the one not shown sits off to the side, unseen), so both
         are measured from the start and switching never changes the width.
     Nothing else changed.

   v1.0.22 header follows.

   ta-asf-article-v1.0.22.js

   v1.0.22 (28 Nov 2026, ASF Rethink A2, Test 3) — THE PREVIEW SURVIVES SWITCHING; ITS BUTTONS ARE ON THE RAIL. Needs
   ta-asf-article-v1.0.18.css. Jeff, 28 Nov: switching Email and Web back and forth shrank the tiles (40%, then 12%, then
   a grey column); the two buttons sat in a curious place, and belong in the save rail; the panel 40% wider.
     1 · Switching keeps every frame: the email tile, the web tile and the article page head are each built once and
         only shown or hidden, so nothing reloads on a switch.
     2 · Each frame is measured by its own content (the frame is set to 1 px high for the reading, in the same moment),
         not by its scrolled height, which could never get smaller once a frame had been made tall.
     3 · The article page head is measured only once it is drawn and cut to its head; until then it says it is loading.
     4 · "Preview: Email · Web" moves from under The words to the ink rail, left of Cancel changes. Pressing the lit one
         again closes the preview.
     5 · The panel is 784 px wide (was 560).
     Nothing else changed.

   v1.0.21 header follows.

   ta-asf-article-v1.0.21.js

   v1.0.21 (28 Nov 2026, ASF Rethink A2 · The words) — METERS, BOXES THAT GROW DOWN, THE SHARE PHOTO LINE, THE LIVE
   PREVIEW. Needs ta-asf-article-v1.0.17.css, ix-issue-data v1.0.228 (the preview) and ix-perf-site v1.0.1 on the site
   (a preview frame is not a reader). ta-asf v1.12.20 unchanged. Jeff's rulings, 28 Nov: the seed's scope; the version
   switch shows every version ("Left, right, center"); the preview is panel B, over the right of the form; the meters
   as mocked ("good").
     1 · THE SHARE PHOTO LINE FROM THE START. "Choose a share photo" is on the list from the start with a red circle,
         and turns into a green check when a Main photo is chosen (the share photo follows Main unless changed).
     2 · METERS. Every limited words row (headline, subtitle, banner statement, Web teaser, Email teaser) has a bar
         under its field: it fills as you type, gold in the last 15 per cent, red at the limit; the two teasers shade
         their aim (350–400, 120–150) and fill gold under it and green in it. Under the bar: "N of M" and the aim on the
         left, "N left" on the right. The count leaves the Tools column. Typing still stops at the limit (ta-asf).
     3 · NOTHING SCROLLS INSIDE A BOX. Headline, subtitle and banner statement are one-line boxes that grow downward
         instead of scrolling sideways: Enter is blocked and a pasted line break becomes a space.
     4 · THE LIVE PREVIEW (P1, P20; ruling b, mockup B). "See it as readers will · Email preview · Web preview" under
         The words opens a panel over the right of the form, under its header row and above the rail. Show: Email or
         Web. Version: every live design of the article's block type for this title, by its DESIGNS name; the one the
         newest issue holding this article uses opens first and is tagged with that issue. Screen: Desktop, Tablet,
         Phone (HC-P-A2-1). The tiles are the real templates (ix-issue-data /article-preview, Compile's own assemble
         and newsletter-render), cut to the one block and scaled to fit, with nothing scrolling inside the panel. Web
         adds the article page head: the real page, cut to its head, with the typed headline, subtitle and Main photo
         swapped in as you type. The preview asks again 0.6 s after typing stops (HC-P-A2-5). Close preview, or
         Close form, ends it. Nothing in the preview is written anywhere.
     Saves are unchanged.

   v1.0.20 header follows.

   ta-asf-article-v1.0.20.js

   v1.0.20 (28 Nov 2026, ASF Rethink A1) — THE LIST SHOWS EVERYTHING, AND IT STOPS SAVE. Needs ta-asf v1.12.20 and
   ta-asf-article-v1.0.16.css. Jeff, 28 Nov (Test 5): the list "did not prevent save", counted wrongly, and must show
   done items with a green check and missing ones with a red open circle.
     1 · The list shows every item, in form order: a green check for done, a red open circle for missing. Edit pass
         (and Sponsor OK when paid) is a box you tick; ticked it shows the green check.
     2 · The rail reads "N missing" (red) or "Complete" (green check), never "things before this is complete".
     3 · SAVE IS STOPPED by a missing item:
         · a new article cannot be saved until nothing is missing (the 28 Nov rule: an unfinished article never goes
           into Webflow; drafts come with C1 and C2);
         · an existing article cannot be saved with something missing that was there when it opened (emptying the
           headline, removing the Main photo). Items already missing when it opened do not block fixing other things.
         Save opens the list and the toast says how many are missing.
     Nothing else changed.

   v1.0.19 header follows.

   v1.0.19 (28 Nov 2026, ASF Rethink A1) — THE COUNT GOES DOWN. Needs ta-asf v1.12.20 and ta-asf-article-v1.0.15.css.
   Jeff, 28 Nov: "count down from remaining in a visible way." Each row's count reads what is left ("23 left"), gold in
   the last 15 per cent, red at "0 left"; a value already over reads "N over". The two teasers add their aim
   ("38 left · aim 350–400" until the Web teaser reaches 350). The body's count does the same against its limit from
   the limits file (15,000), not the old 20,000 guide. Nothing else changed.

   v1.0.18 header follows.

   v1.0.18 (28 Nov 2026, ASF Rethink A1) — THE HEADLINE IS HELD TO 60; TYPING STOPS AT EVERY LIMIT. Needs ta-asf
   v1.12.19. Jeff, 28 Nov: every ruled limit is enforced, by not letting more be typed. The headline's ruled cap (60,
   CFG.limits.title, confirmed in v1.0.3) now comes from config/field-limits.json like every other limit, and its row
   shows a count (n / 60). ta-asf v1.12.19 puts maxlength on every limited row (headline, subtitle, banner statement,
   both teasers, the call-to-action fields when limited) and stops the body at its limit. counterSpec takes every
   limit from the file, not only the keys CFG.limits already named. Nothing else changed.

   v1.0.17 header follows.

   v1.0.17 (28 Nov 2026, ASF Rethink A1) — CHANGES AFTER APPROVAL. Needs ix-issue-data v1.0.227 for 2; ta-asf v1.12.18
   and ta-asf-article-v1.0.14.css. Jeff, 28 Nov ("all yes"):
     1 · RULING A. On a paid article opened with Sponsor OK ticked, changing its words (headline, subtitle, banner
         statement, either teaser, body, call to action) or its pictures (Main, share photo, captions, alt text, crops,
         gallery, kind) clears Sponsor OK, and the list says why. Putting the changes back restores it. Ticking it again
         by hand (the sponsor approved the change) keeps it ticked.
     2 · RULING D. An article already in an issue that is released or sent still saves, but Save first says so in the
         rail: "This article is in WLN-124, already sent. Saving changes its web page now; the email readers got stays
         as it was." with Save anyway and cancel. The rail's middle names those issues while the form is open. Reads
         the Data Worker's /article-issues (v1.0.227); with an older Worker nothing is shown and Save works as before.
     Nothing else changed.

   v1.0.16 header follows.

   v1.0.16 (28 Nov 2026, ASF Rethink A1) — ROWS, THE INK RAIL, WEB AND EMAIL TEASER, THE FULLER LIST. Needs
   ta-asf v1.12.18 and ta-asf-article-v1.0.13.css. Jeff's rulings of 28 Nov (rows mockup "no changes"; rail A;
   "What a finished article needs" v0.1; Web teaser and Email teaser).
     1 · ROWS. Where it runs, The words, Byline, Call to action and Rarely used show every field as one row:
         name and a short hint · the field · a status pill (Done, Missing, Optional, N over, Not needed, Off) ·
         tools (AI mark, count, cancel). Pairs are gone; each field has its own row. Banner statement moves up
         to The words. Pictures stay as tiles and the Body stays full width.
     2 · WEB TEASER AND EMAIL TEASER. Teaser is now "Web teaser" (web issue tile and archive) and Short summary
         is "Email teaser" (the email tile, one complete thought). Both are needed. Same fields, same saves.
         ix-issue-data v1.0.225 prints the Email teaser on the email tile.
     3 · THE FULLER WHAT'S-LEFT LIST (HC-P-A1-8): Section, Headline, Web teaser, Email teaser, Writer, Main photo,
         Share photo, alt text on every photo in use, Body, Edit pass; Customer, Obligation and Sponsor OK when
         paid; the three call-to-action fields when it is on; every field within Webflow's limits.
     4 · PICTURES NEVER FOLD AWAY. The photo cards (with their alt boxes) always show. A Main photo that is not
         in this article's photos still needs alt text, and the list says so.
     5 · THE INK RAIL (rail A). The finish card becomes one full-width ink bar at the bottom: ring and count on
         the left, the change count, then Cancel changes and Save. What's left opens upward from its left end.
     Saves are unchanged; Save still writes to Webflow until C1 and C2 build the drafts rule of 28 Nov.

   v1.0.15 header follows.

   v1.0.15 (27 Nov 2026, ASF Rethink A1) — CANCEL BESIDE SAVE; THE TOP ROW STAYS. Needs ta-asf v1.12.17 and
   ta-asf-article-v1.0.12.css. Jeff, 27 Nov: Cancel and Save together on the bottom bar; Cancel more prominent;
   the top row fixed.
     · The finish bar (still fixed at the bottom right) ends with two equal buttons, Cancel changes then Save.
       Cancel changes is always there; it is greyed until something has changed, and puts the form back to how it
       opened. The small text link is gone. Show what's left stays under the count.
     · The header row (Edit Article Record, ⓘ, ✕) stays at the top of the screen while the form scrolls.
     Nothing else changed.

   v1.0.14 (27 Nov 2026, ASF Rethink A1) — THE FORM SHELL. Needs ta-asf v1.12.15 and ta-asf-article-v1.0.11.css.
     Spec: ASF-Rethink-Scoping-v0_3.md (P3, P8, P9, P11, P12, P14, P15, P16) and "ASF rethink mockup v0.5".
     The fields, their save paths and their behaviour are unchanged. What changes is where they sit:
     1 · FULL WIDTH. The form uses the whole window (the panel's 1480 px cap is lifted for this form only).
         The page grows with its content; nothing scrolls inside a box.
     2 · SIX CHAPTERS, top to bottom (P3): 1 Where it runs and who pays · 2 The words · 3 Byline · 4 Pictures ·
         5 Body · 6 Rarely used. The existing fields move into them as they are; A2, A3 and A4 rebuild the
         insides of The words, Byline and Pictures. Each chapter head says Done or how many things are left in it.
     3 · THE KIND BAND (P12) at the top: "This is a Standard article", with Photo essay and Video article beside it.
         On a new article the kind is chosen there (Standard and Photo essay, as the Format select did); Video
         article is shown, not offered, until A6. On an existing article the kind is shown, with a small Change
         link that keeps today's ability to correct it (gold and cancel like every field).
     4 · THE FINISH BAR (P8, P9, P11, P14, P15), fixed at the bottom right: a progress ring and "N things before
         this is complete", a what's-left list whose items jump to their field, a small Cancel changes link that
         puts the form back to how it opened, and Save. The old top bar (crumb, ticks, Cancel, Save) is gone; its
         ticks are the list's items. Sponsor OK and Edit pass stay as ticks on the list.
         What's left: a headline; every field within its Webflow limit (one item per field over, from
         config/field-limits.json through ta-asf); a Main photo (a gallery on a photo essay); alt text on every
         photo the article uses; Sponsor OK; Edit pass. The CTA is no longer counted (it sits in Rarely used).
         Saving before the article is complete is allowed, as before.
     5 · SAVE CHECKS THE LIMITS FIRST, before captions and alt go to MEDIA, so an over-limit field means nothing
         at all is sent. The toast names each field and its count (ta-asf), and the what's-left list opens.
     6 · NO INTERNAL IDS on the form: where a name is missing, the form says so in words instead of showing the
         record's id (photo names, Section, Customer, Product Library, MNLS, obligations, revenue type).
     7 · NO BOXES THAT SCROLL: the teaser, short summary, CTA text and the AI strip grow with their text.
     8 · See raw text, Source metadata, Compare with print and the body's photo picker open beside the body
         (chapter 5), no longer in place of the photos.
     9 · CALL TO ACTION IS ITS OWN CHAPTER (6), ruled by Jeff 27 Nov: one switch, "Add a call to action". Off, the
         article has none and nothing is asked. On, the button label, the link and the text all have to be filled
         in, and each empty one is on the what's-left list. Switching it off on an article that had one empties the
         three fields (gold, with cancel). The switch is the form's own: on when any of the three holds words.
         Rarely used is chapter 7.

   v1.0.13 (11 Nov, Grab from print) — Jeff, 11 Nov. Needs ta-asf v1.12.8.
     · The Images area's disabled "Print pages" placeholder (kept since
       24 Sept for a visual matcher that was never built) is replaced by
       "Grab from print", styled like Add from library and Generate
       image. It shows only when the article has a print page, and opens
       the print panel with the photo box already on (ta-asf print-grab).
     · Compare with print on the Body row stays, for checking the words.
     · The visual matcher's print-match line on a photo card (printMatchOf)
       is untouched; it still shows nothing until something sets it.

   v1.0.12 (11 Nov, Print Photo on Edit Article) — A PHOTO MADE FROM THE
   PRINT PAGE BECOMES MAIN WHEN THERE IS NONE. Needs ta-asf v1.12.7 and
   ix-print-photo v1.0.0. Spec: Print-Photo-Edit-Article-Scoping-v0_1.md,
   decision 2 (Jeff, 11 Nov).
     · New addPrintPhoto(media), called by ta-asf's print panel after
       Scenario L confirms the MEDIA row. The photo joins Images with the
       AI badge. If the article has no Main and is not a Photo Essay, it
       becomes Main: pending, gold, until Save; the Main row's cancel
       puts it back. If a Main is already set, the photo only joins
       Images and the toast says to click Main on it.
     · addGeneratedImage (ta-image-gen's hand-off) is unchanged: that
       photo still joins Images unused (ruled 24 Sept).

   v1.0.11 (8 Nov, Inset Photo S2 · Build) — INSET PHOTOS AND MOVABLE
   CROPS ON THE IMAGES TRAY. Spec: Inset-Photo-and-Crops-Scoping-v0_4.md
   and inbxify-inset-photo-mockup-v0_2.html (C1 to C8 accepted). Needs
   ix-photo-compose v1.0.0 (JS + CSS), ta-asf v1.12.5,
   ta-asf-article-v1.0.9.css, ix-issue-data v1.0.166, Scenario B and
   Scenario G blueprints of 8 Nov, MEDIA field image-recipe.
     1 · Every photo card gets two actions under it: Adjust crops, and
         Make inset photo (Edit inset photo on an inset photo). Both
         open ix-photo-compose.
     2 · Crop positions are held here until Save, then written to the
         photo's MEDIA row (image-recipe) through Scenario G
         updateMediaText (setRecipe / imageRecipe), one row per call,
         beside its caption and alt. A card with moved crops gets the
         gold border and its own cancel.
     3 · The share image follows. The OG photo's crop position is sent
         to ta-asf as ogCropAt, which writes it into main-image-for-og.
         The crop panel names other articles that use the photo as their
         share image; they keep the old framing until each is saved
         (Jeff, 8 Nov, 2A).
     4 · A new inset photo is its own MEDIA row (made by the composer
         through Scenario B). It joins the tray and becomes Main
         (pending, gold, until Save). The two photos in it show
         "In inset photo" and count as used.
     5 · Rebuilding: the composite it replaces is set to Archived
         through Scenario K after the article's Save is verified. The
         bar says so in one line with a "keep it" link. When the old one
         is used anywhere else (another article's Main, share image,
         gallery or body, or this article's body or gallery), it is not
         archived and the line says where.
     6 · A card whose recipe names a source photo that no longer exists
         says it can no longer be rebuilt.
   The photo facts (shapes, recipes, title ring values, where photos are
   used) come from the Data Worker's /media?photo=1.

   v1.0.10 (29 Oct, Code-Built Site S6g) — THE BYLINE CHOICES ARE ON THE
   FORM. Group 3 People gains two switches under the writers: Hide
   Writer Titles (ARTICLES hide-writer-titles) and Show Business in
   Byline (ARTICLES show-business-in-byline). The site follows them
   (ix-article v1.0.8+, Worker v1.0.113+). They were on the old Studio
   edit form (ta-studio v1.4.12) and not here, which is where articles
   are edited. Needs ta-asf v1.12.3 (hydrate, slugs, dirty sections).

   v1.0.9 (13 Oct, ASF Where it runs) — THE SECTION IS THE ONE CHOICE.
   Needs ta-asf v1.11.11, ta-asf-article-v1.0.7.css, ix-issue-data
   v1.0.50. SPEC: inbxify-asf-where-it-runs-mockup-v0_1.html, all five
   changes accepted by Jeff 13 Oct.
     1 · Group 1 is "Where it runs": the Section first and larger, its
         type (FA, TS, LBP) as a read-only tag beside it, from the
         Section only. No type is picked anywhere.
     2 · The Product Library dropdown is gone. Product Library and MNLS
         are filled from the Section when it changes and shown
         read-only under "Old newsletter page". Filled only when the
         Data Worker says SECTIONS has its PRODUCT LIBRARY link
         (B.sectionsLegacy().productField), so nothing is cleared
         before that field exists. Cancel on the Section puts all three
         back. mnlsId is now a key this form owns (saved like product).
     3 · Customer, Paid and Obligation are their own group, "Who pays".
     4 · No Section is allowed. The form says, in salmon, that the
         Picker can then only place the article in a slot with no type.
     5 · The article format dropdown (Standard, Photo essay) moves into
         "Where it runs" and is labelled Format, so "Type" only ever
         means FA, TS or LBP.
     Also (Jeff, 13 Oct: "use this proposed, the font sizes and the
     compactness"): in the facts column each label sits to the left of
     its field, one row per field; labels and group heads use the
     mockup's sizes (CSS only). Groups renumbered: Words 4, Main/OG &
     body 5, Images 6.

   v1.0.8 (11 Oct, IPP Build S11) — PRODUCT LIBRARY IS BACK, SECTIONS
   COME FROM THE DATA WORKER. Needs ta-asf v1.11.10. CSS unchanged.
     · Product Library sits under Section in Placement. Options are the
       page's PRODUCT LIBRARY rows (ta-asf readProducts). It travels as
       productId: Scenario 104 v10.x writes product on create (and fills
       MNLS from the product when none is picked), Scenario G writes it
       on a full article save. Gold border and cancel like every field.
     · Section options come from ta-asf, which now reads the Data
       Worker's /sections (this title's rows plus the shared ones). While
       they load the list says so; if they fail it says why, instead of
       showing an empty list that looks like "no sections".
     · Every dropdown repaints its options when its list changes (it
       used to repaint only when the chosen value was missing), so a
       list that arrives after the form opened shows up. The chosen
       value, its gold border and its cancel are kept.

   SPEC: inbxify-asf-mockup-v0_10.html (build spec, 24 Sept 2026).
   If this file and the mockup disagree, this file is wrong.

   v1.0.7 (8 Oct, Create from print P1.5) — COMPARE WITH PRINT.
     Needs ta-asf v1.11.8 and ta-asf-article-v1.0.6.css.
     · "Compare with print \u2192" joins See raw text and Source metadata
       on the Body row whenever the article has a print source (ta-asf
       S.printSource: passed by Create from print, or found through the
       Data Worker's /article-print on edit).
     · It swaps the Images column for ta-asf's print panel
       (B.renderPrintPanel): the printed page, page turn, Open full size,
       and Re-read the body from print. The panel and its actions live in
       ta-asf; this file only shows the link and the swap.
     · An older ta-asf without renderPrintPanel: no link, nothing breaks.

   v1.0.6 (25 Sept) — nothing looks broken when nothing has changed
     (Jeff, live test). Built from the repo's v1.0.5.
     · "change" / "pick" on the Main and OG previews always does
       something visible: it scrolls Images into view and says what to
       do next — click Main (or OG) on the photo you want, or, when the
       article has only one photo, add another first (focus lands on
       Add from library). v1.0.5 only opened Images, which was often
       already open, so the click seemed to do nothing.
     · With nothing changed, Save reads "No changes"; Save and Cancel
       explain on hover that they light up once something is edited.

   v1.0.5 (25 Sept) — the upload helper's steps 2 and 3 corrected
     after reading Scenario B's upload route (modules 64–67): the MEDIA
     item points at a web-ready copy (resized, compressed, format per
     browser), Webflow keeps its own copy, and the item is named after
     the file with the IMG___ prefix — not "plus a short code".

   v1.0.4 (25 Sept) — Upload explains itself first (Jeff, 25 Sept).
     Both Upload buttons (Images and the body toolbar) open a short
     helper before the file picker: what files are accepted and how
     big (read from ta-asf's upload settings), where the file is kept,
     what Scenario B files it as, and where it ends up. "Choose a
     file" then opens ta-asf's own picker, unchanged. A per-browser
     "Don't show this again" switch skips it; "About uploads" under
     Images always reopens it.

   v1.0.3 (24 Sept) — the body section matches v1.10.0 in full:
     · "See raw text →" and "Source metadata →" on the Body row, right
       above the editor (v1.0.1–1.0.2 had them in the group header)
     · "↑ Upload" in the toolbar puts a new photo straight into the
       body, through ta-asf's own upload path (Scenario B); the photo
       also joins Images
     · the toolbar stays pinned at the top while the body scrolls
     · the body is typed like the published page (Spectral 18/1.95,
       Fraunces headings 28/24/22) and grows with its text
     · character count under the editor (n / 20,000)
     · clicking the Main preview opens the photo full size
   Needs ta-asf-article-v1.0.5.css.

   v1.0.2 (24 Sept) — the body editor has Trix's FULL toolbar again,
   as v1.10.0 had it: bold, italic, strike, link, heading, quote,
   code, bullets, numbers, indent, undo/redo. Customised the same way
   v1.10.0 customizeTrixToolbar() did: the file-tools group removed
   (photos come from Images), H2 and H3 added to the block tools, and
   the Image button (this article's photos) added to the text tools.
   v1.0.1 had replaced the toolbar with a six-button sketch from the
   mockup, which dropped formatting v1.10.0 offered. Needs
   ta-asf-article-v1.0.4.css.

   v1.0.1 (24 Sept) — replaces v1.0.0. One change: captions and alt
   text go to Scenario G one MEDIA row per call (updateMediaText with
   mediaId / setCaption / caption / setAltText / altText at the top
   level). Each reply returns the written row as fieldData and is
   checked; rows that confirm stay saved if a later one fails, and the
   toast names which did and did not. Matches the Scenario G blueprint
   of 24 Sept (modules 300–303). v1.0.0 sent every row in one call,
   which that blueprint does not accept.

   WHAT THIS FILE IS
     ta-asf (v1.11.0+) owns the overlay, the save routes, hydration,
     uploads, the library modal, the pickers, the new-customer path
     and AI assist. When the asset type is Article it hands the panel
     to this module, which draws the reordered three-column form and
     runs everything the mockup added:
       · Facts / Words / Images columns, dense, coloured group heads
       · readiness as ticks in the top bar
       · one tray holding every image of this article; Main and OG
         are set ONLY with the buttons on each Images card
       · captions and alt text edited on the card, saved to MEDIA
       · Images collapses to a rail, and reopens by itself whenever
         a photo becomes unused
       · one Save for everything; gold border + "cancel" on every
         changed field; top-bar Cancel reverts all

   THE CONTRACT WITH ta-asf
     window.InbxASFArticle = { connect, render, handle, save,
                               hasPending, onSaveState, onClose,
                               addGeneratedImage, version }
     ta-asf calls connect(bridge) once, then render(panel) every time
     it would have repainted the Article form. render() builds the
     form once per open (and once per saved baseline) and after that
     only PATCHES it, so the body editor, focus, scroll and the More
     panel survive every repaint.
     ta-asf offers every overlay event to handle(type, e) first. A
     true return means this module handled it.

   STATE
     All article values live on the ta-asf state object (S.article,
     S.dirtyFields). This module writes both the same way ta-asf's
     own setters do, so createAsset / updateAsset read exactly what
     is on screen. Dirty entries are always { from, to } (v1.5.38).
     Caption and alt edits are held here until Save, then written to
     MEDIA through Scenario G's updateMediaText route.

   CSS: ta-asf-article-v1.0.1.css + ix-form-controls-v1.1.0.css.
   Root markup: <div class="asf2 ix-dense ix-surface-scope">.
   Class names are the mockup's. No inline styles.

   MULTI-TENANT: every option list comes from the page or TA_CONFIG.
   Hardcoded values are listed in HC below with provisional ids.
   ============================================================ */
(function () {
  'use strict';

  // v1.0.34 — read from this file's name (…/ta-asf-article-vX.Y.Z.js); the typed value is only the fall-back.
  var VERSION = (function () {
    try {
      var src = (document.currentScript && document.currentScript.src) || '';
      var m = /ta-asf-article-v(\d+\.\d+\.\d+)\.js/.exec(src);
      if (m) return m[1];
    } catch (e) {}
    return '1.0.65';
  })();

  /* ── HC · provisional hardcoding entries (doc-maintenance chat
        assigns real numbers). Each is a platform constant, never a
        publisher or title value. ─────────────────────────────── */
  var HC = {
    // HC-P-FMB1-1 · print-match confidence below which a card says
    // "check". Platform constant until Jeff rules it per title.
    printMatchCheckBelow: 75,
    // HC-P-AAB1-1 · Paid switch on. ARTICLES paid-article is live
    // (24 Sept). Set false to hide the obligation flow in one place.
    paidLive: true,
    // HC-P-AAB1-2 · Uploadcare preview used for card and slot photos.
    thumbTransform: '-/preview/640x640/-/format/auto/-/quality/smart/',
    // HC-P-AAB1-5 · body character guide, carried unchanged from
    // v1.10.0 (renderMainBodyInline maxChars).
    bodyMaxChars: 20000,
    // HC-P-AAB1-3 · target lengths carried unchanged from v1.10.0
    // (renderMainTeaser / renderMainShortSummary). Maximums come from
    // ta-asf CFG.limits; these are the lower edge of the green band.
    teaserMin: 350,
    shortSummaryMin: 120,
    // HC-P-A1-8 · what a finished Standard article needs (Jeff's rulings, 28 Nov, sheet v0.1). Platform rule,
    // not tenant data. Customer and Obligation are needed when Paid is on; the call to action when it is on.
    needs: { sectionId: 1, name: 1, teaser: 1, shortSummary: 1, writerName: 1 },
    // HC-P-A2-1 · the preview's screen widths: the site's own (desktop 1280, tablet 768, phone 390); email is 640 wide
    // on desktop and tablet, 390 on a phone.
    pvWidths: { email: { desktop: 640, tablet: 640, phone: 390 }, web: { desktop: 1280, tablet: 768, phone: 390 } },
    // HC-P-A2-5 · how long after the last keystroke the preview asks again (ms).
    pvWaitMs: 600,
    // HC-P-A3-2 · §PAIR with the six A3 email templates: the marks the byline bench cuts the email tile by.
    byMarks: { attr: 'data-ix-cut', head: 'head', sub: 'sub', byline: 'byline' },
    // HC-P-A3-3 · the room kept above the headline and below the byline in the bench (frame px).
    byPad: 10,
    // HC-P-B1-12 · the teasers are written from the body once it has this many characters, this long after the last change.
    aiAutoMinBody: 200,
    aiAutoWaitMs: 1500,
    // HC-P-B1-13 · the body sent to the model is cut here.
    aiBodyCut: 12000
  };

  var B = null;          // bridge from ta-asf
  var S = null;          // ta-asf state (B.state)
  var PENDING_ARCHIVE = null;   // v1.0.11 — { mediaId, articleId, name } until the article's Save is verified
  var PENDING_MARKS = null;     // v1.0.35 — { set, clear, taId } AI marks to write once the article's Save is verified

  /* ── Field definitions. Order = order on screen (mockup v0.10). ──
     key = the ta-asf state key. Nothing here is tenant data. */
  // v1.0.16 — one row per field (Jeff, 28 Nov). hint = the short line under the name.
  var FACT_GROUPS = [
    { n: '1', title: 'Where it runs', where: true, fields: [
      { key: 'sectionId', label: 'Section', hint: 'decides the block', kind: 'section', opts: 'section', req: true },
      { key: 'printIssueSource', label: 'Print source', hint: 'record keeping', kind: 'text' }
    ]},
    { n: '2', title: 'Who pays', fields: [
      // Paid is the question that matters (ruled 24 Sept). Paid + Customer
      // leads to an OBLIGATION: connect an open one or create one.
      { key: 'isPaid', label: 'Paid', hint: 'who pays', kind: 'switch', text: 'Paid article' },
      { key: 'customerId', label: 'Customer', hint: 'needed when paid', kind: 'select', opts: 'customer' },
      { key: 'obligationId', label: 'Obligation', hint: 'needed when paid', kind: 'select', opts: 'obligation' },
      { key: 'sponsorshipId', label: 'Sponsorship', hint: 'part of a sponsor\u2019s package', kind: 'select', opts: 'sponsorship' }   // v1.0.49
    ]},
    { n: '3', title: 'People', fields: [
      { key: 'noByline', label: 'Byline', hint: 'a choice, never a rule', kind: 'switch', text: 'No byline' },   // v1.0.26
      { key: 'writerName', label: 'Writer', hint: 'the \u201cBy\u201d line', kind: 'text', req: true },
      { key: 'writerTitle', label: 'Writer title', hint: 'under the name', kind: 'text' },
      { key: 'cowriterName', label: 'Co-writer', hint: 'second byline', kind: 'text' },
      { key: 'cowriterTitle', label: 'Co-writer title', hint: 'under the co-writer', kind: 'text' },
      { key: 'photographer', label: 'Photographer', hint: 'photo credit', kind: 'text' },
      // v1.0.10 · the byline is a choice, never a rule (Jeff, 28 Oct)
      { key: 'showPhotoCredits', label: 'Photo credits', hint: 'print the photographer', kind: 'switch', text: 'Show' },
      { key: 'hideWriterTitles', label: 'Writer titles', hint: 'in the byline', kind: 'switch', text: 'Hide writer titles' },
      { key: 'showBusinessInByline', label: 'Business', hint: 'in the byline', kind: 'switch', text: 'Show business' }
    ]}
  ];
  // v1.0.14 — the call to action is its own chapter (Jeff, 27 Nov)
  var CTA_FIELDS = [
    { key: 'ctaButton', label: 'Button label', hint: 'the words on the button', kind: 'text', req: true },
    { key: 'ctaUrl', label: 'Link', hint: 'where the button goes', kind: 'text', req: true },
    { key: 'ctaText', label: 'Text beside the button', hint: 'one or two lines', kind: 'textarea', req: true }
  ];
  var CTA_KEYS = ['ctaButton', 'ctaUrl', 'ctaText'];
  var MORE = [
    { key: 'slug', label: 'Address', hint: 'the page address, set on create', kind: 'text' },
    // Unused today; kept reachable, not in the way (ruled 24 Sept).
    { key: 'revenueType', label: 'Revenue type', hint: 'not used today', kind: 'select', opts: 'revenue' },
    { key: 'audioUrl', label: 'Audio link', hint: 'a recording of this story', kind: 'text' }
  ];
  var WORDS = [
    { key: 'name', label: 'Headline', hint: 'every tile and the page', kind: 'line', req: true, cls: 'asf2-headline' },   // v1.0.21 grows down
    { key: 'subtitle', label: 'Subtitle', hint: 'under the headline', kind: 'line' },
    { key: 'bannerStatement', label: 'Banner statement', hint: 'the small flag above the headline', kind: 'line' },   // v1.0.16: up from Rarely used
    // v1.0.16 — Web teaser and Email teaser (Jeff, 28 Nov). Same fields as Teaser and Short summary.
    { key: 'teaser', label: 'Web teaser', hint: 'web issue tile and archive', kind: 'textarea', req: true },
    { key: 'shortSummary', label: 'Email teaser', hint: 'the email tile, one complete thought', kind: 'textarea', req: true }
  ];

  // Every article key this form edits and therefore owns the dirty
  // entry for. Image keys are owned through the roles model below.
  var FIELD_KEYS = [
    'name', 'subtitle', 'teaser', 'shortSummary',
    'printIssueSource', 'sectionId', 'productId', 'mnlsId', 'customerId', 'isPaid', 'revenueType',
    'writerName', 'writerTitle', 'cowriterName', 'cowriterTitle',
    'photographer', 'showPhotoCredits', 'hideWriterTitles', 'showBusinessInByline',   // v1.0.10
    'noByline',                                                                        // v1.0.26
    'ctaButton', 'ctaUrl', 'ctaText', 'slug', 'bannerStatement',
    'videoUrl', 'audioUrl', 'photoEssay', 'videoArticle', 'galleryMediaIds'
  ];
  var BOOL_KEYS = { isPaid: 1, showPhotoCredits: 1, photoEssay: 1, videoArticle: 1, hideWriterTitles: 1, showBusinessInByline: 1, noByline: 1 };   // v1.0.10; v1.0.26 noByline
  var IMAGE_KEYS = ['mainImageSrc', 'mainImageMediaId', 'ogImageSrc', 'ogImageMediaId', 'mainImageAlt'];
  var NAME_KEYS = { sectionId: 'sectionName', productId: 'productName', customerId: 'customerName' };
  var NAME_LIST = { sectionId: 'section', productId: 'product', customerId: 'customer' };

  // Plain words for the pending list and the AI strip.
  var LABELS = {
    name: 'headline', subtitle: 'subtitle', teaser: 'web teaser', shortSummary: 'email teaser',   // v1.0.16
    printIssueSource: 'print source', sectionId: 'section', productId: 'product', mnlsId: 'MNLS', customerId: 'customer', revenueType: 'revenue type',
    writerName: 'writer', writerTitle: 'writer title', cowriterName: 'co-writer',
    cowriterTitle: 'co-writer title', photographer: 'photographer', showPhotoCredits: 'credits',
    hideWriterTitles: 'hide writer titles', showBusinessInByline: 'show business in byline',   // v1.0.10
    noByline: 'no byline',   // v1.0.26
    ctaButton: 'CTA label', ctaUrl: 'CTA URL', ctaText: 'CTA text', slug: 'address',
    bannerStatement: 'banner', videoUrl: 'video URL', audioUrl: 'audio URL',
    galleryMediaIds: 'gallery', bodyHtml: 'body'
  };

  var AI_BADGE = '<span class="ix-ai-badge ix-ai-badge--sm" role="img" aria-label="Filled by AI \u2014 review before publishing" title="Filled by AI \u2014 review before publishing">' +
    '<svg class="ix-ai-badge__glyph" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path class="ix-ai-star ix-ai-star--lg" d="M6 1.6 L7.05 4.95 L10.4 6 L7.05 7.05 L6 10.4 L4.95 7.05 L1.6 6 L4.95 4.95 Z"/>' +
    '<path class="ix-ai-star ix-ai-star--md" d="M12.1 7.2 L12.75 9.25 L14.8 9.9 L12.75 10.55 L12.1 12.6 L11.45 10.55 L9.4 9.9 L11.45 9.25 Z"/>' +
    '<path class="ix-ai-star ix-ai-star--sm" d="M4.3 11.2 L4.75 12.6 L6.15 13.05 L4.75 13.5 L4.3 14.9 L3.85 13.5 L2.45 13.05 L3.85 12.6 Z"/></svg></span>';

  /* ── Per-open module state. Reset whenever ta-asf opens a new form
        (S.openSeq changes). ────────────────────────────────────── */
  var M = null;
  function freshM(seq) {
    return {
      seq: seq,
      token: null,
      base: {},            // article values the form opened with (or last saved)
      baseType: 'standard',
      baseRoles: { main: '', og: null },
      roles: { main: '', og: null },     // og null = OG follows Main
      imgBase: {},         // mediaId -> { caption, alt } as opened / last saved
      imgText: {},         // mediaId -> { caption, alt } current
      aiImages: {},        // mediaId -> true for generated images
      altAi: {},           // v1.0.39 mediaId -> 'busy' | 'done' | 'fail' (alt text written by AI this open)
      pcap: { busy: false, err: '', done: null }, capPrint: {},   // v1.0.63 the last read of the printed page; mediaId -> the words it filled
      capAi: {},           // v1.0.56 mediaId -> true while the caption holds words from the AI studio, until a hand edit
      altOpen: {},         // v1.0.39 mediaId -> true while the card's alt box is open
      traySeeded: false,
      trayPref: null,      // null = automatic; true / false = operator's choice
      lastUnused: null,
      popOpen: false,
      savedRange: null,
      trixTouched: false,
      trixBaseline: null,  // editor HTML of the opening body, once Trix has it
      lastBodyFromTrix: null,
      inlineSig: '',
      savingMedia: false,
      cssChecked: false,
      // OBLIGATION link (the OBLIGATION holds the reference to the article)
      obl: { base: '', cur: '', list: [], loadedFor: null, loading: false, err: '', baseKnown: false },
      spo: { base: '', cur: '', list: [], loaded: false, loading: false, err: '' },   // v1.0.49
      modalOpen: false,
      // v1.0.11 — photo facts from the Data Worker, and crop recipes.
      photo: { facts: null, asked: '', loading: false, err: '' },
      artPhotos: { state: '', ids: [], where: {}, missing: [], err: '' },   // v1.0.31 — every photo of the article (Data Worker)
      recBase: {},         // mediaId -> recipe as opened / last saved (object or null)
      recCur: {},          // mediaId -> recipe now (object or null)
      ogAtBase: null,      // the OG crop position the article opened with (null = not yet known)
      archive: null,       // { oldId, newId, keep, usedBy: [], checking, err }
      composites: {},      // mediaId -> true for inset photos made this session
      leftOpen: false,     // v1.0.14 — the finish bar's what's-left list is open
      kindOpen: false,     // v1.0.14 — Change was pressed on the kind band (edit only)
      kindMenu: false,     // v1.0.45 — the kind menu is open
      limitsAsked: false,  // v1.0.14 — asked ta-asf to repaint once the field limits are in
      spManual: false,     // v1.0.17 — Sponsor OK was ticked or unticked by hand on this open
      spCleared: false,    // v1.0.17 — Sponsor OK was cleared because the words or pictures changed (ruling A)
      issues: null,        // v1.0.17 — { state, list } the issues this article is in (ruling D)
      issueAsk: false,     // v1.0.17 — Save is waiting for "Save anyway"
      issueOk: false,      // v1.0.17 — "Save anyway" was pressed on this open
      kept: {},            // v1.0.54 — values put aside by a kind change (ruling A), by key
      remAsk: false,       // v1.0.54 — Save is waiting on the caption reminder
      remOk: false,        // v1.0.54 — "Save anyway" was pressed for it on this open
      ra: { k: null, busy: false, err: '', rows: null, loadErr: '', loading: false, saving: false, saveErr: '' },   // v1.0.54 Read as
      pv: freshPv(),       // v1.0.21 — the live preview
      by: freshBy(),       // v1.0.26 — the byline chapter
      ai: { lock: null, lockAt: {}, busy: {}, autoTried: {}, autoT: 0, saved: {}, savedFor: '', standing: null, standingErr: '' }   // v1.0.35
    };
  }

  /* ════════════════════════════════════════════════════════════
     SMALL HELPERS
     ════════════════════════════════════════════════════════════ */
  function esc(s) { return B.esc(s); }
  function A() { return S.article || (S.article = {}); }
  function clone(v) { return (v && typeof v === 'object') ? JSON.parse(JSON.stringify(v)) : v; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function eqVal(k, a, b) {
    if (k === 'galleryMediaIds') return JSON.stringify(a || []) === JSON.stringify(b || []);
    if (BOOL_KEYS[k]) return !!a === !!b;
    return B.fieldsEqual(a, b);
  }
  function rootEl() { return S.overlay ? S.overlay.querySelector('.asf2') : null; }
  function q(sel) { var r = rootEl(); return r ? r.querySelector(sel) : null; }
  function qa(sel) { var r = rootEl(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }
  function scroller() { return S.overlay ? S.overlay.querySelector('.asf-overlay') : null; }
  function trixEl() { return q('trix-editor.asf2-rte'); }
  function isPhotoEssay() { return S.articleType === 'photo-essay'; }
  function isVideo() { return S.articleType === 'video'; }   // v1.0.54

  /* ════════════════════════════════════════════════════════════
     MEDIA LOOKUP — the tray only ever shows this article's images.
     A record is resolved from the page's MEDIA rows (plus this
     session's uploads), then from the edit hydrate, then from the
     article's own main / OG URL.
     ════════════════════════════════════════════════════════════ */
  var IDX = null;   // per-patch memo; cleared on every patch and event
  function mediaIndex() {
    if (IDX) return IDX;
    var map = {};
    // Several rows can carry one id (the hydrated row and the synthetic
    // Main / OG row ta-asf keeps for readiness). Merge; never blank a value.
    (S.media || []).forEach(function (m) {
      var id = m.mediaId || m.id;
      if (!id) return;
      var prev = map[id] || {};
      map[id] = {
        id: id,
        fn: prev.fn || m.originalFilename || m.name || '',
        url: prev.url || m.imageUrl || m.src || '',
        caption: prev.caption || m.caption || '',
        alt: prev.alt || m.altText || '',
        role: prev.role || (m.role && m.role !== 'main-image' && m.role !== 'og-image' ? m.role : ''),
        printMatch: prev.printMatch || m.printMatch || null,
        captionFromPrint: !!(prev.captionFromPrint || m.captionFromPrint)
      };
    });
    B.hydrateAllMedia().forEach(function (m) {
      if (!m.mediaId) return;
      var prev = map[m.mediaId] || {};
      map[m.mediaId] = {
        id: m.mediaId,
        fn: m.originalFilename || m.name || prev.fn || '',
        url: m.imageUrl || prev.url || '',
        caption: (m.caption != null && m.caption !== '') ? m.caption : (prev.caption || ''),
        alt: (m.altText != null && m.altText !== '') ? m.altText : (prev.alt || ''),
        role: m.role || prev.role || '',
        printMatch: m.printMatch || prev.printMatch || null,
        captionFromPrint: !!(m.captionFromPrint || prev.captionFromPrint)
      };
    });
    // v1.0.55 — photos of a kept draft: their address, name and "from print" mark (the words come in ensureImgText).
    (Array.isArray(S.draftPhotos) ? S.draftPhotos : []).forEach(function (d) {
      var id = d && (d.mediaId || d.id);
      if (!id) return;
      var prev = map[id];
      if (prev) { prev.url = prev.url || d.imageUrl || ''; prev.fn = prev.fn || d.name || ''; prev.captionFromPrint = prev.captionFromPrint || !!d.captionFromPrint; return; }
      if (d.imageUrl) map[id] = { id: id, fn: d.name || '', url: d.imageUrl, caption: '', alt: '', role: '', printMatch: null, captionFromPrint: !!d.captionFromPrint };
    });
    // v1.0.31 — photos the Data Worker found that the page's MEDIA list (100 rows at most) does not hold.
    var fi = (M.photo.facts && M.photo.facts.items) || {};
    (M.artPhotos.ids || []).forEach(function (id) {
      var it = fi[id];
      if (!it || !it.found || !it.url) return;
      var prev = map[id];
      if (prev) { prev.url = prev.url || it.url; prev.fn = prev.fn || it.name || '';
        prev.caption = prev.caption || it.caption || ''; prev.alt = prev.alt || it.alt || ''; return; }
      map[id] = { id: id, fn: it.name || '', url: it.url, caption: it.caption || '', alt: it.alt || '', role: '' };
    });
    var a = A(), b = M.base;
    [[b.mainImageMediaId, b.mainImageSrc], [b.ogImageMediaId, b.ogImageSrc],
     [a.mainImageMediaId, a.mainImageSrc], [a.ogImageMediaId, a.ogImageSrc]].forEach(function (p) {
      if (p[0] && !map[p[0]] && p[1]) map[p[0]] = { id: p[0], fn: '', url: p[1], caption: '', alt: '', role: '' };
    });
    IDX = map;
    return map;
  }

  function thumbUrl(url) {
    if (!url) return '';
    return B.applyUploadcareTransform(url, HC.thumbTransform);
  }

  // Print match is read, never invented. Nothing sets printMatch until
  // the visual matcher ships; until then no line is shown (ruled 24 Sept).
  function printMatchOf(rec) {
    var p = rec && rec.printMatch;
    if (!p || p.page == null || p.conf == null) return null;
    return { page: p.page, conf: +p.conf };
  }

  // Inline images, in body order, read back out of the body.
  function inlineOrder() {
    var html = A().bodyHtml || '';
    var ids = [];
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = html;
      var imgs = tmp.querySelectorAll('img[data-media-id]');
      for (var i = 0; i < imgs.length; i++) {
        var id = (imgs[i].getAttribute('data-media-id') || '').trim();
        if (id) ids.push(id);
      }
    } catch (e) {}
    if (!ids.length) ids = B.extractInlineMediaIds(html);   // serialized-attachment fallback
    return ids;
  }

  function trayIds() {
    var idx = mediaIndex();
    return (S.bundleImageIds || []).filter(function (id) { return idx[id] && idx[id].url; });
  }

  function ensureImgText(id, rec) {
    if (own(M.imgBase, id)) return;
    var alt = rec.alt || '';
    if (!alt && id === M.baseRoles.main) alt = M.base.mainImageAlt || '';
    M.imgBase[id] = { caption: rec.caption || '', alt: alt };
    M.imgText[id] = { caption: rec.caption || '', alt: alt };
    // v1.0.55 — a kept draft's caption and alt text come back as unsaved changes (Save writes them to MEDIA).
    var dp = draftPhoto(id);
    if (dp) {
      if (dp.caption != null && String(dp.caption) !== '') M.imgText[id].caption = String(dp.caption);
      if (dp.alt != null && String(dp.alt) !== '') M.imgText[id].alt = String(dp.alt);
    }
  }
  function draftPhoto(id) {
    var list = Array.isArray(S.draftPhotos) ? S.draftPhotos : [];
    for (var i = 0; i < list.length; i++) if (list[i] && (list[i].mediaId || list[i].id) === id) return list[i];
    return null;
  }
  /* v1.0.55 — what Keep as draft stores: every photo in the tray with the words on its card now. */
  function draftPhotos() {
    if (!M) return [];
    var idx = mediaIndex();
    return trayIds().map(function (id) {
      var rec = idx[id] || {}, tx = M.imgText[id] || {};
      return { mediaId: id, imageUrl: rec.url || '', name: rec.fn || '',
               caption: String(tx.caption != null ? tx.caption : (rec.caption || '')),
               alt: String(tx.alt != null ? tx.alt : (rec.alt || '')),
               captionFromPrint: !!rec.captionFromPrint };
    });
  }
  function imgChanged(id, f) {
    var a = M.imgText[id], b = M.imgBase[id];
    if (!a || !b) return false;
    return String(a[f] || '') !== String(b[f] || '');
  }

  /* ════════════════════════════════════════════════════════════
     v1.0.11 — PHOTO FACTS, RECIPES, INSET PHOTOS
     ════════════════════════════════════════════════════════════ */
  function PC() { return window.IxPhotoCompose || null; }
  function recipe(id) { return own(M.recCur, id) ? M.recCur[id] : null; }
  function recipeKey(r) { return r ? JSON.stringify(r) : ''; }
  function cropsChanged(id) {
    if (!own(M.recCur, id)) return false;
    return recipeKey((M.recCur[id] || {}).crops || null) !== recipeKey((M.recBase[id] || {}).crops || null);
  }
  function compositeOf(id) { var r = recipe(id); return r && r.composite && r.composite.sources ? r.composite : null; }
  function shapes() { return (M.photo.facts && M.photo.facts.shapes) || []; }
  function factItem(id) { var f = M.photo.facts; return f && f.items ? f.items[id] || null : null; }
  // Photos used inside an inset photo that is in this tray.
  function insetSources() {
    var out = {};
    trayIds().forEach(function (id) {
      var c = compositeOf(id);
      if (c) { if (c.sources.base) out[c.sources.base] = id; if (c.sources.inset) out[c.sources.inset] = id; }
    });
    return out;
  }
  function canRebuild(id) {
    var c = compositeOf(id); if (!c) return false;
    var idx = mediaIndex();
    return [c.sources.base, c.sources.inset].every(function (sid) {
      var fi = factItem(sid);
      return (idx[sid] && idx[sid].url) || (fi && fi.found && fi.url);
    });
  }
  // Read the facts for every tray photo (and the sources of inset photos).
  function loadPhotoFacts(force) {
    if (!PC()) { M.photo.err = 'ix-photo-compose is not on this page.'; return; }
    var ids = trayIds().slice();
    Object.keys(M.recCur).forEach(function (id) {
      var c = compositeOf(id);
      if (c) [c.sources.base, c.sources.inset].forEach(function (x) { if (x && ids.indexOf(x) < 0) ids.push(x); });
    });
    var sig = ids.slice().sort().join(',');
    if (!force && (M.photo.loading || sig === M.photo.asked)) return;
    M.photo.loading = true; M.photo.asked = sig;
    var seq = M.seq;
    PC().facts({ ids: ids, label: 'Photo facts' }).then(function (f) {
      if (!M || M.seq !== seq) return;
      M.photo.loading = false; M.photo.err = '';
      takeFacts(f);
      // A source of a newly read inset photo may still be unread.
      var again = false;
      Object.keys(M.recCur).forEach(function (id) {
        var c = compositeOf(id);
        if (c) [c.sources.base, c.sources.inset].forEach(function (x) { if (x && !factItem(x)) again = true; });
      });
      if (M.ogAtBase === null) M.ogAtBase = ogAtOpened();
      IDX = null;
      if (again) loadPhotoFacts(false);
      B.render();
    }).catch(function (e) {
      if (!M || M.seq !== seq) return;
      M.photo.loading = false; M.photo.err = (e && e.message) || String(e);
      B.render();
    });
  }
  // v1.0.31 — the facts answer joins what the form knows; recipes are read once per photo.
  function takeFacts(f) {
    M.photo.facts = mergeFacts(M.photo.facts, f);
    Object.keys(f.items || {}).forEach(function (id) {
      var it = f.items[id];
      if (!it.found || own(M.recBase, id)) return;
      M.recBase[id] = it.recipe ? clone(it.recipe) : null;
      M.recCur[id] = it.recipe ? clone(it.recipe) : null;
    });
  }
  // v1.0.31 — every photo of the article, from the Data Worker (ix-issue-data v1.0.230), since the page's MEDIA list
  // stops at 100 rows. Read once per open; a new article has no photos stored yet.
  function artPhotosUrl() {
    var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {};
    var ta = (B.cfg.tenant && B.cfg.tenant.taItemId) ? B.cfg.tenant.taItemId() : (c.taItemId || '');
    if (!c.planList || !ta) return '';
    return String(c.planList).replace(/\/plans(\?.*)?$/, '/media') + '?taId=' + encodeURIComponent(ta) +
      '&photo=1&article=' + encodeURIComponent(A().id || '');
  }
  function loadArticlePhotos() {
    var P = M.artPhotos;
    if (P.state) return;
    if (!A().id) { P.state = 'new'; return; }
    var url = artPhotosUrl();
    if (!url) { P.state = 'error'; P.err = 'TA_CONFIG.planList or the title id is not set'; return; }
    P.state = 'loading';
    var mine = M;
    fetch(url, { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { r: r, j: j }; }); })
      .then(function (x) {
        if (M !== mine) return;
        var j = x.j, ar = j && j.article;
        if (!j || !j.ok) { P.state = 'error'; P.err = (j && j.error) || ('the Data Worker answered ' + x.r.status); B.render(); return; }
        if (!ar) { P.state = 'error'; P.err = 'the Data Worker did not answer the article\u2019s photos; it needs ix-issue-data v1.0.230'; B.render(); return; }
        if (ar.error) { P.state = 'error'; P.err = ar.error; B.render(); return; }
        takeFacts(j);
        // A photo shown before this answer (Main from the article's own link) opened with no caption or alt: fill the
        // empty, untouched ones from MEDIA.
        Object.keys(j.items || {}).forEach(function (id) {
          var it = j.items[id];
          if (!it.found || !own(M.imgBase, id)) return;
          ['caption', 'alt'].forEach(function (k) {
            if (!M.imgBase[id][k] && !imgChanged(id, k) && it[k]) { M.imgBase[id][k] = it[k]; M.imgText[id][k] = it[k]; }
          });
        });
        P.state = 'ready'; P.ids = ar.ids || []; P.where = ar.where || {}; P.missing = ar.missing || [];
        if (!Array.isArray(S.bundleImageIds)) S.bundleImageIds = [];
        P.ids.forEach(function (id) { if (S.bundleImageIds.indexOf(id) === -1) S.bundleImageIds.push(id); });
        IDX = null;
        if (M.ogAtBase === null) M.ogAtBase = ogAtOpened();
        loadPhotoFacts(false);
        B.render();
      })
      .catch(function (e) { if (M !== mine) return; P.state = 'error'; P.err = (e && e.message) || String(e); B.render(); });
  }
  // The line under the tray head: still reading, could not read, or the photos the article points at that MEDIA lacks.
  function artPhotosNoteHTML() {
    var P = M.artPhotos, out = '';
    if (P.state === 'loading') out = '<p class="asf2-note">Finding every photo of this article\u2026</p>';
    else if (P.state === 'error') out = '<p class="asf2-tnote">Not every photo of this article may be shown: ' + esc(P.err) + '.</p>';
    return out;   // v1.0.38: a photo it can't show is its own card in the row (missingCardHTML), never a line with its id
  }
  function mergeFacts(prev, f) {
    if (!prev) return f;
    var out = clone(f);
    out.items = Object.assign({}, prev.items || {}, f.items || {});
    return out;
  }
  // The OG photo's crop position as ta-asf will write it ('' = automatic).
  function ogAtNow() {
    var og = effOg();
    if (!og || !PC() || !M.photo.facts) return '';
    return PC().alignFor(recipe(og), 'og', shapes());
  }
  // The same, for the roles and recipes the form opened with (the baseline).
  function ogAtOpened() {
    var og = M.baseRoles.og || M.baseRoles.main;
    if (!og || !PC() || !M.photo.facts) return '';
    return PC().alignFor(own(M.recBase, og) ? M.recBase[og] : null, 'og', shapes());
  }

  /* ════════════════════════════════════════════════════════════
     BASELINE — what Cancel returns to and what gold is measured
     against. Taken when the form is built for an open, and again
     after every confirmed save (ta-asf bumps S.baseSeq).
     ════════════════════════════════════════════════════════════ */
  function takeBaseline() {
    var a = A();
    var base = {};
    FIELD_KEYS.concat(IMAGE_KEYS).concat(['bodyHtml', 'sectionName', 'productName', 'mnlsName', 'customerName'])
      .forEach(function (k) { base[k] = clone(own(a, k) ? a[k] : (BOOL_KEYS[k] ? false : (k === 'galleryMediaIds' ? [] : ''))); });
    M.base = base;
    M.baseType = S.articleType || 'standard';
    M.baseRoles = normRoles(base.mainImageMediaId, base.ogImageMediaId);
    M.roles = clone(M.baseRoles);
    M.trixBaseline = null;
    M.lastBodyFromTrix = null;
    M.ctaBase = hasCta(base);                  // v1.0.14
    M.ctaOn = M.ctaBase || hasCta(a);
    M.okAtOpen = null;                         // v1.0.20: recorded on the first full paint after this baseline
    // Dirty entries for keys this form owns are rebuilt from the new
    // baseline; anything a prefill or AI pass wrote stays as a value.
    reconcileAll();
  }
  function normRoles(main, og) {
    main = main || '';
    og = og || '';
    return { main: main, og: (!og || og === main) ? null : og };
  }

  // Seed the tray for this open: bundle images, every image the article
  // already carries, Main, OG, inline and gallery. Order kept, no dups.
  function seedTray() {
    if (M.traySeeded) return;
    M.traySeeded = true;
    var ids = (S.bundleImageIds || []).slice();
    function add(id) { if (id && ids.indexOf(id) === -1) ids.push(id); }
    var idx = mediaIndex();
    (S.media || []).forEach(function (m) {
      var id = m.mediaId || m.id;
      if (id && idx[id] && idx[id].url) add(id);
    });
    add(M.base.mainImageMediaId);
    add(M.base.ogImageMediaId);
    (Array.isArray(S.draftPhotos) ? S.draftPhotos : []).forEach(function (d) {   // v1.0.55 — a kept draft's photos
      var id = d && (d.mediaId || d.id);
      if (id && idx[id] && idx[id].url) add(id);
    });
    inlineOrder().forEach(add);
    (M.base.galleryMediaIds || []).forEach(add);
    S.bundleImageIds = ids;
  }

  /* ════════════════════════════════════════════════════════════
     DIRTY MODEL
     ════════════════════════════════════════════════════════════ */
  function setDirty(k, from, to) {
    if (!S.dirtyFields) S.dirtyFields = {};
    if (eqVal(k, from, to)) delete S.dirtyFields[k];
    else S.dirtyFields[k] = { from: clone(from), to: clone(to) };
  }
  function reconcileKey(k) { setDirty(k, M.base[k], A()[k]); }
  function reconcileAll() {
    FIELD_KEYS.forEach(reconcileKey);
    reconcileBody();
    if (isPhotoEssay()) M.roles.main = A().mainImageMediaId || '';
    applyRoles();
    B.deriveDirtySections();
    sponsorRule();   // v1.0.17
  }
  // v1.0.17 — ruling A: a change to what the sponsor approved clears Sponsor OK.
  var SPONSOR_WORDS = ['name', 'subtitle', 'bannerStatement', 'teaser', 'shortSummary', 'ctaButton', 'ctaUrl', 'ctaText', 'galleryMediaIds'];
  function sponsorSeenChanged() {
    var d = S.dirtyFields || {};
    if (SPONSOR_WORDS.some(function (k) { return own(d, k); }) || own(d, 'bodyHtml')) return true;
    if ((S.articleType || 'standard') !== M.baseType) return true;
    if (mainChanged() || ogChanged()) return true;
    return trayIds().some(function (id) { return imgChanged(id, 'caption') || imgChanged(id, 'alt') || cropsChanged(id); });
  }
  function sponsorRule() {
    var was = !!(S.originalManual || {})['sponsor-ok'];
    M.spCleared = false;
    if (!was || !A().isPaid || M.spManual) return;
    var ch = sponsorSeenChanged();
    if (!S.rtpManualState) S.rtpManualState = {};
    S.rtpManualState['sponsor-ok'] = !ch;
    M.spCleared = ch;
  }
  function reconcileBody() {
    var cur = A().bodyHtml || '';
    var base = M.base.bodyHtml || '';
    var same = (cur === base) || (M.trixBaseline != null && cur === M.trixBaseline);
    if (same) {
      if (S.dirtyFields) delete S.dirtyFields.bodyHtml;
    } else {
      setDirty('bodyHtml', base, cur);
    }
  }
  function bodyChanged() { return !!(S.dirtyFields && S.dirtyFields.bodyHtml); }

  function rolesEqual(a, b) { return (a.main || '') === (b.main || '') && (a.og || null) === (b.og || null); }
  function mainChanged() { return (M.roles.main || '') !== (M.baseRoles.main || ''); }
  function ogChanged() { return (M.roles.og || null) !== (M.baseRoles.og || null); }
  function effOg() { return M.roles.og || M.roles.main || ''; }

  /* ── v1.0.38 · names in words (A4): "Photo 2 · Chef Maria at the stove"; the file name only on hover ── */
  function photoNo(id) { var i = trayIds().indexOf(id); return i > -1 ? i + 1 : 0; }
  function cutWords(t) {
    if (window.IxMediaLibrary && IxMediaLibrary.words) return IxMediaLibrary.words(t);
    var w = String(t || '').replace(/\s+/g, ' ').trim().split(' ');
    return w[0] ? w.slice(0, 6).join(' ') + (w.length > 6 ? '\u2026' : '') : '';
  }
  function photoName(id, short) {
    var n = photoNo(id), tx = M.imgText[id] || {}, rec = mediaIndex()[id] || {};
    var head = n ? 'Photo ' + n : 'Photo';
    if (short) return head;
    var w = cutWords(tx.caption != null ? tx.caption : rec.caption) || cutWords(tx.alt != null ? tx.alt : rec.alt);
    return w ? head + ' \u00B7 ' + w : head;
  }
  // Where the article uses a photo, in words: Main, OG, In body 2, In the gallery.
  function photoWhere(id) {
    var w = [], a = A();
    if (!isPhotoEssay() && id === (M.roles.main || a.mainImageMediaId || '')) w.push('Main');
    else if (id === effOg()) w.push('OG');
    inlineOrder().forEach(function (x, j) { if (x === id) w.push('In body ' + (j + 1)); });
    if (isPhotoEssay() && (a.galleryMediaIds || []).indexOf(id) > -1) w.push('In the gallery');
    return w.join(', ');
  }

  // Write the roles model onto the article fields ta-asf saves.
  function applyRoles() {
    var a = A(), b = M.base;
    var idx = null;
    function urlOf(id) {
      if (!id) return '';
      if (!idx) idx = mediaIndex();
      var r = idx[id];
      return r && r.url ? B.stripUcTransforms(r.url) : '';
    }
    if (!isPhotoEssay()) {
      if (!mainChanged()) {
        a.mainImageMediaId = b.mainImageMediaId;
        a.mainImageSrc = b.mainImageSrc;
      } else {
        a.mainImageMediaId = M.roles.main;
        a.mainImageSrc = urlOf(M.roles.main);
      }
    }
    if (rolesEqual(M.roles, M.baseRoles) && !isPhotoEssay()) {
      a.ogImageMediaId = b.ogImageMediaId;
      a.ogImageSrc = b.ogImageSrc;
    } else if (!ogChanged() && (a.mainImageMediaId || '') === (b.mainImageMediaId || '')) {
      a.ogImageMediaId = b.ogImageMediaId;
      a.ogImageSrc = b.ogImageSrc;
    } else {
      var og = effOg();
      a.ogImageMediaId = og;
      a.ogImageSrc = og ? (urlOf(og) || (og === a.mainImageMediaId ? a.mainImageSrc : '')) : '';
    }
    // v1.0.11 — the share image's crop position (ta-asf v1.12.5 ogCropAt).
    // Known only once the photo facts are in; until then nothing changes.
    if (M.ogAtBase !== null) {
      a.ogCropAt = ogAtNow();
      setDirty('ogCropAt', M.ogAtBase, a.ogCropAt);
    } else if (S.dirtyFields) delete S.dirtyFields.ogCropAt;
    // Main alt on the ARTICLE mirrors the Main card's alt, but only once
    // the operator has moved Main or edited that alt. Otherwise the saved
    // article alt stands untouched.
    var mid = a.mainImageMediaId || '';
    if (mainChanged() || (mid && imgChanged(mid, 'alt'))) {
      a.mainImageAlt = (mid && M.imgText[mid]) ? (M.imgText[mid].alt || '') : '';
    } else {
      a.mainImageAlt = b.mainImageAlt;
    }
    IMAGE_KEYS.forEach(function (k) { setDirty(k, b[k], a[k]); });
    // computeRTP and findMediaByRole read synthetic role rows.
    var media = (S.media || []).filter(function (m) { return m.role !== 'main-image' && m.role !== 'og-image'; });
    if (a.mainImageMediaId || a.mainImageSrc) media.push({ mediaId: a.mainImageMediaId, imageUrl: a.mainImageSrc, role: 'main-image' });
    if (a.ogImageMediaId || a.ogImageSrc) media.push({ mediaId: a.ogImageMediaId, imageUrl: a.ogImageSrc, role: 'og-image' });
    S.media = media;
  }

  function tickChanged(id) {
    return !!(S.rtpManualState || {})[id] !== !!(S.originalManual || {})[id];
  }

  // Everything Save would write, as plain names.
  function changeList() {
    var out = [];
    var d = S.dirtyFields || {};
    FIELD_KEYS.forEach(function (k) {
      if (!own(d, k)) return;
      if (k === 'photoEssay' || k === 'videoArticle') return;
      out.push(LABELS[k] || k);
    });
    if (own(d, 'photoEssay') || own(d, 'videoArticle')) out.push('type');
    if (bodyChanged()) out.push('body');
    if (!isPhotoEssay() && mainChanged()) out.push('main image');
    if (ogChanged()) out.push('OG image');
    var idx = mediaIndex();
    Object.keys(M.imgText).forEach(function (id) {
      var fn = photoName(id, true);   // v1.0.38: names in words
      if (imgChanged(id, 'caption')) out.push(fn + ' caption');
      if (imgChanged(id, 'alt')) out.push(fn + ' alt');
    });
    Object.keys(M.recCur).forEach(function (id) {
      if (cropsChanged(id)) out.push(photoName(id, true) + ' crops');
    });
    if (archiveWillRun()) out.push('archive the old inset photo');
    if (M.obl.cur !== M.obl.base) out.push('obligation');
    if (M.spo.cur !== M.spo.base) out.push('sponsorship');   // v1.0.49
    if (tickChanged('sponsor-ok')) out.push('sponsor OK');
    if (tickChanged('edit-pass')) out.push('edit pass');
    return out;
  }
  function mediaTextItems() {
    var items = [], ids = Object.keys(M.imgText);
    Object.keys(M.recCur).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    ids.forEach(function (id) {
      var c = imgChanged(id, 'caption'), l = imgChanged(id, 'alt'), r = cropsChanged(id);   // r v1.0.11
      if (!c && !l && !r) return;
      var it = { mediaId: id, setCaption: c, setAltText: l, setRecipe: r };
      if (c) it.caption = M.imgText[id].caption || '';
      if (l) it.altText = M.imgText[id].alt || '';
      if (r) it.imageRecipe = recipeOut(M.recCur[id]);
      items.push(it);
    });
    return items;
  }
  // A recipe as stored: '' when it holds nothing.
  function recipeOut(r) {
    if (!r) return '';
    var o = clone(r);
    if (!o.crops) delete o.crops;
    if (!o.crops && !o.composite) return '';
    o.v = o.v || 1;
    return JSON.stringify(o);
  }
  function articleHasChanges() {
    var d = S.dirtyFields || {};
    for (var k in d) if (own(d, k)) return true;
    return tickChanged('sponsor-ok') || tickChanged('edit-pass');
  }

  /* ════════════════════════════════════════════════════════════
     v1.0.9 — THE SECTION, AND WHAT FOLLOWS FROM IT
     ════════════════════════════════════════════════════════════ */
  function sectionRow(id) {
    if (!id) return null;
    return B.readSections().filter(function (s) { return s.id === id; })[0] || null;
  }
  function legacyOn() {
    return !!(B.sectionsLegacy && B.sectionsLegacy().productField);
  }
  // Product Library and MNLS follow the Section, for the old newsletter
  // page only. Not touched until SECTIONS has its PRODUCT LIBRARY link.
  function deriveLegacy() {
    if (!legacyOn()) return;
    var a = A(), sec = sectionRow(a.sectionId);
    if (a.sectionId && !sec) return;                // list not loaded: leave them alone
    var p = sec && sec.product, m = sec && sec.mnls;
    a.productId = p ? p.id : ''; a.productName = p ? p.name : '';
    a.mnlsId = m ? m.id : '';    a.mnlsName = m ? m.name : '';
    reconcileKey('productId'); reconcileKey('mnlsId');
  }
  function paintWhere() {
    var a = A(), sec = sectionRow(a.sectionId), st = B.sectionsStatus ? B.sectionsStatus() : { state: 'ready' };
    var type = sec ? (sec.blockType || '') : '';
    var tag = q('[data-a2-ttag]');
    if (tag) {
      var tt = !a.sectionId ? 'Not set' : (sec ? (type || 'No type') : '\u2026');
      if (tag.textContent !== tt) tag.textContent = tt;
      tag.classList.toggle('is-unset', !type && !(a.sectionId && !sec));
      tag.title = a.sectionId && sec && !type ? 'This Section has no type yet. Set it in SECTIONS.' : 'Comes from the Section';
    }
    var why = q('[data-a2-why]');
    if (why) {
      var bad = !a.sectionId || (sec && !type);
      var h = !a.sectionId
        ? 'No Section yet. It can be saved, but the Picker can only place it in a slot with no type.'
        : !sec ? (st.state === 'error' ? 'Sections did not load, so the type is not known.' : 'Loading the Section\u2026')
        : !type ? 'This Section has no type, so the Picker can only place it in a slot with no type.'
        : 'Goes in ' + (/^[AEFHILMNORSX]/.test(type) ? 'an ' : 'a ') + esc(type) + ' block.';
      if (why.innerHTML !== h) why.innerHTML = h;
      why.classList.toggle('is-bad', !!bad);
    }
    var lg = q('[data-a2-legacy]');
    if (lg) {
      lg.hidden = !legacyOn() && !a.productId && !a.mnlsId;
      var pn = q('[data-a2-lg="product"]'), mn = q('[data-a2-lg="mnls"]');
      // Names: the article's own, else the Section's when it is the same row.
      var sp = sec && sec.product && sec.product.id === a.productId ? sec.product.name : '';
      var sm = sec && sec.mnls && sec.mnls.id === a.mnlsId ? sec.mnls.name : '';
      var pv = a.productId ? (a.productName || sp || 'Set, name not loaded') : '(empty)';   // v1.0.14: no ids
      var mv = a.mnlsId ? (a.mnlsName || sm || 'Set, name not loaded') : '(empty)';
      if (pn && pn.textContent !== pv) pn.textContent = pv;
      if (mn && mn.textContent !== mv) mn.textContent = mv;
      var d = S.dirtyFields || {};
      if (pn) pn.classList.toggle('is-changed', own(d, 'productId'));
      if (mn) mn.classList.toggle('is-changed', own(d, 'mnlsId'));
      var note = q('[data-a2-lgnote]');
      var nt = legacyOn() ? 'filled from the Section' : 'Sections not linked yet';
      if (note && note.textContent !== nt) note.textContent = nt;
    }
  }

  /* ════════════════════════════════════════════════════════════
     OPTIONS — from the page, never from constants
     ════════════════════════════════════════════════════════════ */
  function optionsFor(kind) {
    var a = A();
    var list, cur, curName;
    if (kind === 'articleType') {
      return (B.cfg.articleTypes || []).map(function (t) {
        return { value: t.id, label: t.label.replace(/\s+Article$/i, '') + (t.soon ? ' (soon)' : ''), disabled: !!t.soon };
      });
    }
    if (kind === 'revenue') {
      var ids = ((B.cfg.tenant.cfg() || {}).optionIds || {}).revenueType || {};
      var rev = a.revenueType || '';
      var ro = [{ value: '', label: '\u2014 none \u2014' }];
      if (ids.paidArticle) ro.push({ value: ids.paidArticle, label: 'Paid Article' });
      if (ids.paidAd)      ro.push({ value: ids.paidAd,      label: 'Paid Ad' });
      if (ids.sponsorable) ro.push({ value: ids.sponsorable, label: 'Sponsorable' });
      if (rev && !ro.some(function (o) { return o.value === rev; })) ro.push({ value: rev, label: 'A value that is not a revenue type' });   // v1.0.14: no ids
      return ro;
    }
    var lead = '\u2014 none \u2014';
    if (kind === 'section') {
      list = B.readSections(); cur = a.sectionId; curName = a.sectionName;
      // v1.0.8 — the list comes from the Data Worker; say what is happening.
      var st = B.sectionsStatus ? B.sectionsStatus() : { state: 'ready', error: '' };
      if (st.state === 'loading' && !list.length) lead = 'Loading sections\u2026';
      if (st.state === 'error') lead = 'Sections did not load: ' + st.error;
    }
    else if (kind === 'product') { list = B.readProducts ? B.readProducts() : []; cur = a.productId; curName = a.productName; }
    else if (kind === 'customer') { list = B.readCustomers(); cur = a.customerId; curName = a.customerName; }
    else return [];
    var opts = [{ value: '', label: lead }];
    var found = false;
    list.forEach(function (it) {
      if (it.id === cur) found = true;
      opts.push({ value: it.id, label: it.name });
    });
    if (cur && !found) opts.push({ value: cur, label: curName || 'Saved choice, not in this list' });   // v1.0.14: no ids
    if (kind === 'customer') opts.push({ value: '__new__', label: '+ New customer\u2026' });
    return opts;
  }
  function optionsHTML(kind) {
    return optionsFor(kind).map(function (o) {
      return '<option value="' + esc(o.value) + '"' + (o.disabled ? ' disabled' : '') + '>' + esc(o.label) + '</option>';
    }).join('');
  }

  /* ════════════════════════════════════════════════════════════
     MARKUP — mirrors mockup v0.10 exactly
     ════════════════════════════════════════════════════════════ */
  // v1.0.16 — a field is one row: name and hint · the field · status · tools (Jeff, 28 Nov).
  function fieldHTML(d) {
    var cs = counterSpec(d.key), ctl;
    if (d.kind === 'readonly') {
      ctl = '<div class="asf2-readonly" data-a2-ro="' + d.key + '"></div>';
    } else if (d.kind === 'select') {
      ctl = '<select class="ix-picker-input" data-a2-f="' + d.key + '" data-a2-opts="' + d.opts + '">' + (d.opts === 'obligation' || d.opts === 'sponsorship' ? '' : optionsHTML(d.opts)) + '</select>';
    } else if (d.kind === 'switch') {
      ctl = '<label class="ix-switch" data-a2-sw="' + d.key + '"><input type="checkbox" data-a2-f="' + d.key + '"><span class="ix-switch-track"></span><span>' + esc(d.text) + '</span></label>';
    } else if (d.kind === 'line') {   // v1.0.21 — one line that grows downward; Enter blocked
      ctl = '<textarea class="ix-picker-input asf2-grow asf2-line' + (d.cls ? ' ' + d.cls : '') + '" rows="1" data-a2-f="' + d.key + '"' + (cs ? ' maxlength="' + cs.max + '"' : '') + '></textarea>';
    } else if (d.kind === 'textarea') {
      ctl = '<textarea class="ix-picker-input asf2-grow" rows="1" data-a2-f="' + d.key + '"' + (cs ? ' maxlength="' + cs.max + '"' : '') + '></textarea>';   // v1.0.14: grows, never scrolls; v1.0.18 stops at its limit
    } else {
      ctl = '<input type="text" class="ix-picker-input' + (d.cls ? ' ' + d.cls : '') + '" data-a2-f="' + d.key + '"' +
        (cs && cs.hard ? ' maxlength="' + cs.max + '"' : '') + '>';
    }
    return '<div class="asf2-row" data-a2-row="' + d.key + '">' +
      '<div class="asf2-row-n"><div class="asf2-row-l">' + esc(d.label) + (d.req ? ' <span class="ix-field-req">*</span>' : '') +
        '<span data-a2-ai="' + d.key + '"></span>' + (AI_WORDS.indexOf(d.key) > -1 ? '<span data-a2-aimark="' + d.key + '"></span>' : '') + '</div>' +   // v1.0.35
        (d.hint ? '<div class="asf2-row-h">' + esc(d.hint) + '</div>' : '') + '</div>' +
      '<div class="asf2-row-c">' + ctl + (cs ? meterHTML(d.key) : '') + '</div>' +
      '<div class="asf2-row-s"><span class="asf2-pill" data-a2-st="' + d.key + '"></span></div>' +
      '<div class="asf2-row-t">' + (AI_WORDS.indexOf(d.key) > -1 ? '<span class="asf2-aitools" data-a2-aitools="' + d.key + '"></span>' : '') +   // v1.0.35
        (d.kind === 'readonly' ? '' : '<button type="button" class="ix-revert" data-a2-revert="' + d.key + '" hidden>cancel</button>') +
      '</div></div>';
  }
  // v1.0.66 — a field in the two-column sections: name (and count) · the field · ✦ · status or cancel.
  function req(k, on) { return '<span class="ix-field-req" data-a2-req="' + k + '"' + (on ? '' : ' hidden') + '> *</span>'; }
  function tailHTML(k, noPill) {
    return '<div class="asf2-f-t">' + (noPill ? '' : '<span class="asf2-pill" data-a2-st="' + k + '"></span>') +
      '<button type="button" class="ix-revert" data-a2-revert="' + k + '" hidden>cancel</button></div>';
  }
  function boxHTML(d) {
    var cs = counterSpec(d.key);
    if (d.kind === 'select') return '<select class="ix-picker-input" id="asf2-i-' + d.key + '" data-a2-f="' + d.key + '" data-a2-opts="' + d.opts + '">' + (d.opts === 'obligation' || d.opts === 'sponsorship' ? '' : optionsHTML(d.opts)) + '</select>';
    if (d.kind === 'line' || d.kind === 'textarea') return '<textarea class="ix-picker-input asf2-grow' + (d.kind === 'line' ? ' asf2-line' : '') + (d.cls ? ' ' + d.cls : '') + '" id="asf2-i-' + d.key + '" rows="1" data-a2-f="' + d.key + '"' + (cs ? ' maxlength="' + cs.max + '"' : '') + '></textarea>';
    return '<input type="text" class="ix-picker-input" id="asf2-i-' + d.key + '" data-a2-f="' + d.key + '"' + (d.ph ? ' placeholder="' + esc(d.ph) + '"' : '') + '>';
  }
  function f2(d) {
    var ai = AI_WORDS.indexOf(d.key) > -1, cs = counterSpec(d.key);
    return '<div class="asf2-f' + (ai ? ' asf2-f--ai' : '') + '" data-a2-row="' + d.key + '">' +
      '<div class="asf2-f-l"' + (d.hint ? ' title="' + esc(d.hint) + '"' : '') + '><label for="asf2-i-' + d.key + '">' + esc(d.label) + '</label>' + req(d.key, d.req) +
        '<span data-a2-ai="' + d.key + '"></span>' + (ai ? '<span data-a2-aimark="' + d.key + '"></span>' : '') +
        (cs ? '<span class="asf2-f-left" data-a2-left="' + d.key + '"></span>' : '') + (ai ? '<span class="asf2-f-more" data-a2-aimore="' + d.key + '"></span>' : '') + '</div>' +
      '<div class="asf2-f-c">' + boxHTML(d) + (cs ? meterHTML(d.key) : '') + '</div>' +
      (ai ? '<span class="asf2-f-ai" data-a2-aitools="' + d.key + '"></span>' : '') + tailHTML(d.key) + '</div>';
  }
  function colHTML(title, body, extra) { return '<div class="asf2-col2"><div class="asf2-col2-h"><b>' + esc(title) + '</b>' + (extra || '') + '</div>' + body + '</div>'; }
  function whereHTML() {
    var W = FACT_GROUPS[0].fields, P = FACT_GROUPS[1].fields.filter(function (d) { return d.kind === 'select'; });
    return '<div class="asf2-two asf2-two--even">' +
      colHTML('Where it runs',
        '<div class="asf2-f" data-a2-row="sectionId"><div class="asf2-f-l" title="Decides the block"><label for="asf2-i-sectionId">Section</label>' + req('sectionId', true) + '<span data-a2-ai="sectionId"></span></div>' +
          '<div class="asf2-f-c asf2-secrow">' + boxHTML(W[0]).replace('ix-picker-input', 'ix-picker-input asf2-sec') + '<span class="asf2-ttag" data-a2-ttag title="Comes from the Section"></span></div>' + tailHTML('sectionId') +
          '<div class="asf2-why" data-a2-why></div></div>' + f2(W[1]) +
        '<div class="asf2-f asf2-f--old" data-a2-legacy><div class="asf2-f-l">Old page</div><div class="asf2-f-w">Product Library <b data-a2-lg="product"></b><i>\u00b7</i>MNLS <b data-a2-lg="mnls"></b><i>\u00b7</i><span data-a2-lgnote></span></div></div>') +
      colHTML('Who pays',
        '<div class="asf2-f" data-a2-row="isPaid"><div class="asf2-f-l">Paid</div><div class="asf2-f-c"><label class="asf2-tick" data-a2-sw="isPaid"><input type="checkbox" data-a2-f="isPaid">This article was bought on its own</label></div>' + tailHTML('isPaid', true) + '</div>' +
        P.map(f2).join(''), '<span class="asf2-col2-n"><b>Writer\u2019s business sponsors the franchise?</b> Leave Paid off and pick the Sponsorship.</span>') + '</div>';   // HC-P-A5-5
  }
  function wordsHTML() {
    var must = WORDS.filter(function (d) { return d.req; }), some = WORDS.filter(function (d) { return !d.req; });
    return '<div class="asf2-two">' + colHTML('Every article needs these', must.map(f2).join('')) +
      colHTML('Only sometimes', some.map(f2).join('') + [MORE[0], MORE[2], MORE[1]].map(f2).join('')) + '</div>';
  }
  function ctaHTML() {
    return '<div class="asf2-two" data-a2-ctabox>' + colHTML('', f2(CTA_FIELDS[0]) + f2(CTA_FIELDS[1])) + colHTML('', f2(CTA_FIELDS[2])) + '</div>';
  }
  // v1.0.66 — the tick box in a section's head (Byline, Call to action): unticked, the section is one line.
  function headTick(id) {
    if (id === 'byline') return '<label class="asf2-tick" data-a2-hassw><input type="checkbox" data-a2-act="by-has">Print the writer\u2019s name</label>' + byRevert('noByline') + '<span class="asf2-ch-q" data-a2-by-says></span>';
    if (id === 'cta') return '<label class="asf2-tick" data-a2-ctasw><input type="checkbox" data-a2-act="cta">Add a button readers can click</label><button type="button" class="ix-revert" data-a2-act="cta-cancel" hidden>cancel</button>';
    return '';
  }
  function rowsHTML(list) {
    return '<div class="asf2-rows"><div class="asf2-row asf2-row--hd" aria-hidden="true"><span>Field</span><span>Value</span><span>Status</span><span>Tools</span></div>' +
      list.map(fieldHTML).join('') + '</div>';
  }
  // v1.10.0 counters: subtitle and banner are hard caps (maxlength);
  // teaser and short summary show a target band.
  function counterSpec(k) {
    var L = Object.assign({}, B.cfg.limits || {});
    // v1.0.14 — the maximum comes from Webflow's own limit (config/field-limits.json) once it is in.
    (B.limitsFor ? B.limitsFor('article') : []).forEach(function (d) { L[d.k] = d.max; });   // v1.0.18: every limit in the file
    if (k === 'name' && (L.name || L.title)) return { max: L.name || L.title, hard: true };   // v1.0.18: typing stops at 60   // v1.0.18: the headline (60); not cut while typing, so a pasted headline shows whole
    if (k === 'subtitle' && L.subtitle) return { max: L.subtitle, hard: true };
    if (k === 'bannerStatement' && L.bannerStatement) return { max: L.bannerStatement, hard: true };
    if (k === 'teaser' && L.teaser) return { max: L.teaser, min: HC.teaserMin };
    if (k === 'shortSummary' && L.shortSummary) return { max: L.shortSummary, min: HC.shortSummaryMin };
    return null;
  }
  // v1.0.19 — the count goes down (Jeff, 28 Nov)
  function leftText(len, max) { var d = max - len; return d < 0 ? (-d).toLocaleString() + ' over' : d.toLocaleString() + ' left'; }
  function leftClass(len, max, min) {
    if (len > max || len === max) return ' at';
    if ((max - len) <= Math.max(3, Math.ceil(max * 0.15))) return min && len >= min ? ' inrange' : ' near';
    return min ? (len >= min ? ' inrange' : ' under') : '';
  }
  // v1.0.21 — the meter: a bar under the field, "N of M" and the aim on the left, what is left on the right.
  function meterHTML(k) { return '<div class="asf2-meter" data-a2-meter="' + k + '"><i class="asf2-meter-fill"></i></div>'; }   // v1.0.66: the count is under the label
  function paintCounter(k, v) {
    var m = q('[data-a2-meter="' + k + '"]'), t = q('[data-a2-left="' + k + '"]'), sp = counterSpec(k);
    if (!m || !t || !sp) return;
    var n = String(v || '').length, max = sp.max, cls = leftClass(n, max, sp.min).trim();   // 'at' 'near' 'under' 'inrange' or ''
    if (n === max) cls = sp.min ? 'inrange' : '';                                           // exactly full is not a fault
    var mc = 'asf2-meter' + (cls ? ' is-' + cls : ''), tc = 'asf2-f-left' + (cls ? ' is-' + cls : '');
    if (m.className !== mc) m.className = mc;
    if (t.className !== tc) t.className = tc;
    var pc = Math.max(0, Math.min(100, max ? n * 100 / max : 0)).toFixed(2) + '%';
    if (m.firstChild.style.width !== pc) m.firstChild.style.width = pc;
    var w = leftText(n, max) + (sp.min ? ' \u00b7 aim ' + sp.min + '\u2013' + max : '');
    if (t.textContent !== w) t.textContent = w;
  }
  // v1.0.14 — the six chapters (P3). n = the number on screen; id = the jump target.
  var CHAPTERS = [
    { n: 1, id: 'where',    title: 'Where it runs and who pays', q: 'Decides the block and the label readers see' },
    { n: 2, id: 'words',    title: 'The words',                  q: 'What a reader meets first' },
    { n: 3, id: 'byline',   title: 'Byline',                     q: 'Who wrote it and how the name prints' },
    { n: 4, id: 'video',    title: 'Video',                      q: 'Only on a video article. The link that plays' },   // v1.0.54
    { n: 4, id: 'pictures', title: 'Pictures',                   q: 'This article’s photos. Main, share image, captions and alt text' },
    { n: 5, id: 'body',     title: 'Body',                       q: 'The story. Grows with the text' },
    { n: 6, id: 'cta',      title: 'Call to action',             q: 'Optional. A button readers can click' }
  ];
  function chapterHTML(c, body, cls) {
    return '<section class="asf2-ch' + (cls ? ' ' + cls : '') + '" data-a2-ch="' + c.id + '" aria-label="' + esc(c.title) + '">' +
      '<div class="asf2-ch-h"><span class="asf2-ch-n">' + c.n + '</span><h2 class="asf2-ch-t">' + esc(c.title) + '</h2>' +
        (headTick(c.id) || '<span class="asf2-ch-q">' + esc(c.q) + '</span>') + (c.id === 'byline' ? '<span class="asf2-ch-c" data-a2-by-count></span>' : '') +   // v1.0.26
        (c.id === 'pictures' ? '<span class="asf2-ch-tools" data-a2-pictools></span>' : '') +   // v1.0.41 the Pictures tools
        '<button type="button" class="asf2-ch-s" data-a2-chs="' + c.id + '" disabled></button></div>' +   // v1.0.41 a button: jumps to the first missing item
      '<div class="asf2-ch-b">' + body + '</div></section>';
  }
  function ch(id) { return CHAPTERS.filter(function (c) { return c.id === id; })[0]; }
  // v1.0.54 — the Video chapter's row (HC-P-A6-6)
  var VIDEO_ROWS = [{ key: 'videoUrl', label: 'Video link', hint: 'YouTube, Vimeo or a video file', kind: 'text', req: true }];

  function rootHTML() {
    return '<div class="asf2 asf2-shell ix-dense ix-surface-scope" data-a2-root="' + M.seq + '">' +
      '<div class="asf2-kind" data-a2-kind></div>' +
      chapterHTML(ch('where'), whereHTML(), 'asf2-ch--two') +
      chapterHTML(ch('words'), wordsHTML(), 'asf2-ch--two') +
      chapterHTML(ch('byline'), bylineChapterHTML(), 'asf2-ch--two asf2-ch--by') +   // v1.0.26
      chapterHTML(ch('video'), rowsHTML(VIDEO_ROWS) + '<div class="asf2-vcheck" data-a2-vcheck></div>', 'asf2-ch--rows asf2-ch--video') +   // v1.0.54
      chapterHTML(ch('pictures'),
        '<div class="asf2-rows asf2-by-rows asf2-pc-rows">' + photoCreditRowHTML() + '</div>' +   // v1.0.28: moved from Byline
        '<div data-a2-gallery></div>' +   // v1.0.38: the Main and OG slots are gone (one row of photos)
        '<div class="asf2-traybox" data-a2-traycol></div>') +
      chapterHTML(ch('body'),
        '<div class="asf2-bodygrid" data-a2-bodygrid><div class="asf2-bodymain">' +
          '<div data-a2-srcshots>' + (B.renderSourceScreenshots() || '') + '</div>' +
          '<div class="asf2-body" data-a2-body>' + bodyInnerHTML() + '</div></div>' +
        '<div class="asf2-bodyside"><div class="asf2-bodyside-in">' +
          '<div class="asf2-col2-h"><b>Only sometimes</b><button type="button" class="ix-revert" data-a2-revert="bodyHtml" hidden>cancel body</button></div>' +
          '<div class="asf2-hdrs" data-a2-hdrs></div>' +       // v1.0.35 Add section headers
          '<div class="asf2-readas" data-a2-readas></div>' +   // v1.0.54 Read as
          '<div class="asf2-srclinks" data-a2-srclinks></div>' +
          '<div class="asf2-side" data-a2-side hidden></div>' +
        '</div></div></div>', 'asf2-ch--two') +
      chapterHTML(ch('cta'), ctaHTML(), 'asf2-ch--two asf2-ch--cta') +
      pvHTML() +          // v1.0.21
    '</div>';            // v1.0.35: the save rail is drawn beside the form root (finishHTML in build), outside its paint scope
  }

  // v1.0.14 — the finish bar (P8, P9, P11, P14, P15). Fixed at the bottom right.
  var RING_C = 106.8;   // 2 * pi * 17, the ring's circumference
  // v1.0.35 — the gold ix-save-rail (Jeff, 29 Nov). The host keeps the save-anyway box; the rail itself is drawn by
  // IxSaveRail.html() in renderRail(), every time the bar changes.
  // It sits beside the .asf2 root, not inside it: the root's ix-surface-scope clears every background inside it, which
  // would take the gold off the rail. oq() finds the rail's parts.
  function oq(sel) { return S.overlay ? S.overlay.querySelector(sel) : null; }
  function finishHTML() {
    return '<div class="asf2-railhost" data-a2-railhost data-a2-finish role="region" aria-label="Save">' +
      '<div class="asf2-ask" data-a2-ask hidden></div>' +   // v1.0.17 ruling D
      '<div data-a2-rail></div>' +
    '</div>';
  }
  function openLeft() { if (window.IxSaveRail) IxSaveRail.open('asf', 'left'); }
  function renderRail(list) {
    var host = oq('[data-a2-rail]');
    if (!host) return;
    if (!window.IxSaveRail) { var miss = '<div class="asf2-railmiss">The save rail (ix-save-rail-v1.0.2.js) is not on this page, so Save is not shown.</div>'; if (host.innerHTML !== miss) host.innerHTML = miss; return; }
    if (startOn()) {   // v1.0.46 — the start screen's rail
      var IS = window.IxArticleStart, ready = IS.isReady();
      var sh = IxSaveRail.html({ key: 'asf', attr: 'data-a2-act',
        note: '<span class="asf2-dirtycount">' + esc(IS.railNote()) + '</span>',
        cancel: { label: 'Cancel changes', act: 'cancel-all', disabled: true },
        save: ready ? { label: 'Fill in the form \u2192', act: 'start-go', disabled: false } : { label: 'Save', act: 'save', disabled: true } });
      if (host.__ixh !== sh) { host.innerHTML = sh; host.__ixh = sh; }
      return;
    }
    list = list || checks();
    var changes = changeList(), n = changes.length;
    var busy = !!(S.saving || M.savingMedia), checking = !!(archiveLive() && M.archive.checking), idle = !n && S.mode !== 'create';
    var items = list.map(function (x) {
      return { label: x.text + (x.tick ? (x.ok ? ' (click to untick)' : ' (click when done)') : ''), ok: !!x.ok, remind: !!x.remind,   // v1.0.54
        act: x.tick ? 'tick' : (x.jump ? 'jump' : ''), v: x.tick || x.jump || null };
    });
    var locked = lockedIssues();
    var note = '<span class="asf2-dirtycount" title="' + esc(changes.join(', ')) + '">' + esc(n ? n + (n === 1 ? ' change \u00B7 Save writes it' : ' changes \u00B7 Save writes them') : 'No changes yet') + '</span>' +
      (locked.length ? '<span class="asf2-issues">' + esc('In ' + locked.map(function (x) { return x.name + (x.sent ? ' (sent)' : ' (released)'); }).join(', ')) + '</span>' : '') +
      archiveLineHTML();
    var pvb = function (s, l) { var on = pvOn() && M.pv.surface === s; return '<button type="button" class="ix-sr-btn ix-sr-btn--ghost asf2-pvb' + (on ? ' is-on' : '') + '" data-a2-pv-open="' + s + '" aria-pressed="' + on + '">' + l + '</button>'; };
    var h = IxSaveRail.html({
      key: 'asf', attr: 'data-a2-act',
      ready: { items: items },
      note: note,
      before: '<span class="asf2-rail-pv-l">Preview</span>' + pvb('email', 'Email') + pvb('web', 'Web') +
        (compareOn() ? '<span class="asf2-rail-sep" aria-hidden="true" style="width:1px;height:28px;background:currentColor;opacity:.3;margin:0 4px"></span>' +
          '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" data-a2-act="compare">Compare with print</button>' : ''),   // v1.0.51
      cancel: { label: 'Cancel changes', act: 'cancel-all', disabled: busy || !n },
      save: { label: busy ? 'Saving\u2026' : (n ? 'Save \u00B7 ' + n : (idle ? 'No changes' : 'Save')), act: 'save', disabled: busy || idle || checking }
    });
    if (S.mode === 'create' && B.canKeepDraft && B.canKeepDraft()) {   // v1.0.53 — Keep as draft, beside Cancel (HC-P-C2-4)
      var kb = '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" data-a2-act="keep-draft"' + (busy || S.keepingDraft ? ' disabled' : '') +
        ' title="Keeps what is filled in, in the Drafts tab. Nothing goes to Webflow.">' + (S.keepingDraft ? 'Keeping\u2026' : 'Keep as draft') + '</button>';
      h = h.replace(/(<button[^>]*data-a2-act="cancel-all")/, kb + '$1');
    }
    if (host.__ixh !== h) { host.innerHTML = h; host.__ixh = h; }   // compared with what was written, not innerHTML: a rewrite between mousedown and mouseup loses the click
  }

  // v1.0.14 — the kind band (P12).
  function kindName(id) {
    var t = (B.cfg.articleTypes || []).filter(function (x) { return x.id === id; })[0];
    var base = t ? t.label.replace(/\s+Article$/i, '') : 'Standard';
    base = base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();       // "Photo essay"
    return id === 'photo-essay' ? base : base + ' article';                 // "Standard article", "Video article"
  }
  function renderKind() {
    var host = q('[data-a2-kind]');
    if (!host) return;
    var cur = S.articleType || 'standard', changed = cur !== M.baseType;
    var create = S.mode === 'create', open = !!M.kindMenu;
    // v1.0.45 — the name is the dropdown: serif name + chevron; a short menu of the kinds that can be chosen.
    var kinds = (B.cfg.articleTypes || []).filter(function (t) { return !t.soon || t.id === cur || t.id === M.baseType; });
    var menu = open ? '<div class="asf2-kind-menu" role="listbox" aria-label="Article Format">' + kinds.map(function (t) {
        var on = t.id === cur;
        return '<button type="button" role="option" aria-selected="' + on + '" class="asf2-kind-opt' + (on ? ' is-on' : '') + '" data-a2-kind-pick="' + esc(t.id) + '">' +
          '<i aria-hidden="true">' + (on ? '\u2713' : '') + '</i>' + esc(kindName(t.id)) + '</button>';
      }).join('') + '</div>' : '';
    var note = changed ? 'Changed. Save writes the new Article Format. <button type="button" class="ix-revert asf2-kind-link" data-a2-revert="_type">cancel</button>'
      : (create ? 'Click the name to choose another Article Format. The form follows it.' : '');
    var h = '<div class="asf2-kind-on"><span class="asf2-kind-ic" aria-hidden="true">' + (cur === 'photo-essay' ? '▦' : cur === 'video' ? '▶' : '¶') + '</span>' +
        '<div class="asf2-kind-dd"><div class="asf2-kind-l">Article Format</div>' +
        '<button type="button" class="asf2-kind-btn' + (open ? ' is-open' : '') + '" data-a2-act="kind-menu" aria-haspopup="listbox" aria-expanded="' + open + '">' +
          '<span class="asf2-kind-n">' + esc(kindName(cur)) + '</span><span class="asf2-kind-chev" aria-hidden="true"></span></button>' +
        menu + '</div></div>' +
      (note ? '<div class="asf2-kind-note">' + note + '</div>' : '') + keptLineHTML(cur);   // v1.0.54
    if (host.__ixh !== h) { host.innerHTML = h; host.__ixh = h; }
    host.classList.toggle('is-changed', changed);
    ensureKindStyles();
    watchKindMenu();
    paintKindParts();   // v1.0.54
    pinTops();          // v1.0.61
  }
  function closeKindMenu() { if (M.kindMenu) { M.kindMenu = false; renderKind(); } }
  var kindWatch = false;
  function watchKindMenu() {   // a click anywhere else, or Escape, closes the menu without a change
    if (kindWatch) return;
    kindWatch = true;
    document.addEventListener('mousedown', function (e) {
      if (!M.kindMenu) return;
      var host = q('[data-a2-kind]');
      if (host && e.target && host.contains(e.target) && e.target.closest('.asf2-kind-dd')) return;
      closeKindMenu();
    }, true);
    window.addEventListener('keydown', function (e) {   // Escape closes the menu only, not the form
      if (!M.kindMenu || e.key !== 'Escape') return;
      e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
      closeKindMenu();
    }, true);
  }
  /* ═══ v1.0.54 · ASF Rethink A6 — the form follows the kind; Read as ═══════════════════ */
  var KIND_KEEP = { video: ['videoUrl'], 'photo-essay': ['galleryMediaIds'] };   // HC-P-A6-4
  // Ruling A: what no longer applies is put aside (not saved) and comes back when the kind does.
  function keepForKind(from, to) {
    var a = A();
    Object.keys(KIND_KEEP).forEach(function (kind) {
      KIND_KEEP[kind].forEach(function (k) {
        if (from === kind && to !== kind && !eqVal(k, a[k], M.base[k])) { M.kept[k] = clone(a[k]); a[k] = clone(M.base[k]); reconcileKey(k); }
        if (to === kind && from !== kind && own(M.kept, k)) { a[k] = M.kept[k]; delete M.kept[k]; reconcileKey(k); }
      });
    });
    B.deriveDirtySections();
    B.render();
  }
  function keptLineHTML(cur) {
    var a = A(), what = [];
    var vid = own(M.kept, 'videoUrl') ? M.kept.videoUrl : a.videoUrl;
    if (cur !== 'video' && String(vid || '').trim()) what.push('the video link');
    var gal = own(M.kept, 'galleryMediaIds') ? M.kept.galleryMediaIds : a.galleryMediaIds;
    var gn = (gal || []).length;
    if (cur !== 'photo-essay' && gn) what.push('the gallery (' + gn + ' photo' + (gn === 1 ? '' : 's') + ')');
    if (!what.length) return '';
    var back = Object.keys(M.kept).length ? ' Switch back and it returns as you left it.' : '';
    return '<div class="asf2-kind-kept">Kept, not used while this is a' + (/^[aeiou]/i.test(kindName(cur)) ? 'n ' : ' ') + esc(kindName(cur)) + ': ' + esc(what.join(' and ')) + '.' + back + '</div>';
  }
  function paintKindParts() {
    var vch = q('[data-a2-ch="video"]');
    if (vch) { var hide = !isVideo(); if (vch.hidden !== hide) vch.hidden = hide; }
    var i = 0;
    qa('[data-a2-ch]').forEach(function (sec) {   // the numbers follow what is shown
      if (sec.hidden) return;
      i++;
      var n = sec.querySelector('.asf2-ch-n');
      if (n && n.textContent !== String(i)) n.textContent = String(i);
    });
    paintVideoCheck();
    renderReadAs();
    ensureA6Styles();
  }
  // HC-P-A6-5 — what the article page can play (ix-article videoSource)
  function videoKind(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) return 'bad';
    if (/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)[\w-]{6,}/i.test(u)) return 'YouTube video';
    if (/vimeo\.com\/(?:video\/)?\d+/i.test(u)) return 'Vimeo video';
    if (/\.(mp4|webm|mov)(\?|#|$)/i.test(u)) return 'Video file';
    return 'other';
  }
  function paintVideoCheck() {
    var el = q('[data-a2-vcheck]');
    if (!el) return;
    var vk = videoKind(A().videoUrl), h;
    if (!vk) h = '<p class="asf2-vc-n">Paste the video\u2019s link. YouTube, Vimeo and video files (.mp4, .webm, .mov) play on the page.</p>';
    else if (vk === 'bad' || vk === 'other') h = '<p class="asf2-vc-w">! This link may not play on the page. YouTube, Vimeo and video files (.mp4, .webm, .mov) play in place; Save still goes ahead.</p>';
    else h = '<p class="asf2-vc-ok">\u2713 ' + esc(vk) + '. It plays on the page.</p>';
    h += '<p class="asf2-vc-n">The Main photo is the poster: it shows before Play is pressed. Choose it in Pictures.</p>';
    if (el.innerHTML !== h) el.innerHTML = h;
  }

  // Read as: the Transcriber's reading kinds (its own list when it is on the page).
  var READ_KINDS = [['auto', 'Let the reader decide'], ['article', 'Article'], ['recipe', 'Recipe'], ['steps', 'Steps / how-to'], ['qa', 'Q&A'], ['numbered', 'Numbered list']];
  var READ_MAX_PAGES = 4;   // HC-P-A6-6, as the drafting job
  function readKinds() { var T = window.IxTranscribe; return (T && T.choices && T.choices.kind) || READ_KINDS; }
  function readLabel(k) { var hit = readKinds().filter(function (x) { return x[0] === k; })[0]; return hit ? hit[1] : k; }
  function raPub() { var el = document.querySelector('#title-admin-id[data-pub]'); return String((el && el.getAttribute('data-pub')) || (window.TA_CONFIG || {}).publisherId || '').trim(); }
  function raBase() { return String((window.TA_CONFIG || {}).contentUrl || '').replace(/\/+$/, ''); }
  function raCall(path, body) {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('you are not signed in');
      var o = { method: body ? 'POST' : 'GET', credentials: 'omit', ixQuiet: !body, headers: { Authorization: 'Bearer ' + t } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); o.ixLabel = 'Section reading'; }
      return fetch(raBase() + path, o);
    }).then(function (r) {
      return r.text().then(function (x) {
        var j = null; try { j = JSON.parse(x); } catch (e) {}
        if (!j) throw new Error('ix-content answered HTTP ' + r.status + ' with no JSON');
        if (!r.ok || j.ok === false) throw new Error(j.error || ('ix-content answered HTTP ' + r.status));
        return j;
      });
    });
  }
  function loadReadings() {
    var ra = M.ra, seq = M.seq;
    if (ra.rows || ra.loading || !raBase() || !/^[0-9a-f]{24}$/i.test(raPub())) return;
    ra.loading = true;
    raCall('/sections/reading?publisherId=' + encodeURIComponent(raPub())).then(function (j) {
      if (!M || M.seq !== seq) return;
      var rows = {};
      (j.rows || []).forEach(function (r) { if (r.sectionId && r.kind) rows[r.sectionId] = r.kind; });
      ra.rows = rows; ra.loadErr = ''; ra.loading = false;
      renderReadAs();
    }, function (e) {
      if (!M || M.seq !== seq) return;
      ra.loading = false; ra.loadErr = (e && e.message) || String(e);
      renderReadAs();
    });
  }
  function sectionKind() { var id = A().sectionId; return (M.ra.rows && id && M.ra.rows[id]) || 'auto'; }
  function raKind() { return M.ra.k || sectionKind(); }
  function renderReadAs() {
    var host = q('[data-a2-readas]');
    if (!host) return;
    var ra = M.ra, a = A(), k = raKind(), sk = sectionKind(), sec = String(a.sectionName || '').trim();
    var ps = S.printSource, hasPrint = !!(ps && ps.pdfUrl), hasBody = !!bodyText();
    var src = hasPrint ? 'Reads the print page again' + (ps.issueName ? ' (' + ps.issueName + ')' : '') + '.'
      : hasBody ? 'Reshapes the body as it is now; no words are added.' : 'There is no body or print page to read yet.';
    var h = '<div class="asf2-ra-row"><label class="asf2-ra-l" for="asf2-ra-k">Read as</label>' +
      '<select id="asf2-ra-k" class="ix-picker-input asf2-ra-k' + (ra.k && ra.k !== sk ? ' ix-picker-input--changed' : '') + '" data-a2-readas-k' + (ra.busy ? ' disabled' : '') + '>' +
        readKinds().map(function (c) { return '<option value="' + esc(c[0]) + '"' + (c[0] === k ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join('') + '</select>' +
      '<button type="button" class="ix-btn ix-btn--secondary asf2-ra-go" data-a2-act="readas-go"' + (ra.busy || (!hasPrint && !hasBody) ? ' disabled' : '') + '>' +
        esc(ra.busy ? 'Reading\u2026' : 'Read the body again') + '</button>' +
      (ra.k && ra.k !== sk && !ra.busy ? '<button type="button" class="ix-revert asf2-ra-x" data-a2-act="readas-cancel">cancel</button>' : '') + '</div>' +
      '<div class="asf2-ra-notes"><p>' + esc(src) + ' The new body replaces the old one; \u201ccancel body\u201d puts the old one back.</p>';
    if (sk !== 'auto' && sec) h += '<p><b>' + esc(sec) + '</b> reads as <b>' + esc(readLabel(sk)) + '</b>. Its print pages are drafted that way too.</p>';
    if (a.sectionId && sec && ra.rows && !(k === 'auto' && sk === 'auto')) {
      h += '<label class="asf2-ra-always"><input type="checkbox" data-a2-readas-always' + (sk === k ? ' checked' : '') + (ra.saving ? ' disabled' : '') + '> ' +
        esc(k === 'auto' ? 'Stop reading ' + sec + ' as ' + readLabel(sk) : 'Always read ' + sec + ' as ' + readLabel(k)) + (ra.saving ? ' \u2026' : '') + '</label>';
    }
    if (ra.loadErr) h += '<p class="asf2-ra-err">How sections read could not be loaded (' + esc(ra.loadErr) + '). Read the body again still works.</p>';
    if (ra.saveErr) h += '<p class="asf2-ra-err">NOT SAVED: ' + esc(ra.saveErr) + '</p>';
    if (ra.err) h += '<p class="asf2-ra-err">' + esc(ra.err) + '</p>';
    h += '</div>';
    if (host.__ixh !== h) { host.innerHTML = h; host.__ixh = h; }
  }
  function saveSectionReading(on) {
    var ra = M.ra, a = A(), seq = M.seq, k = raKind();
    var kind = on ? k : 'auto';
    if (k === 'auto' && on) kind = 'auto';
    if (k === 'auto' && !on) { renderReadAs(); return; }
    ra.saving = true; ra.saveErr = ''; renderReadAs();
    raCall('/sections/reading', { publisherId: raPub(), sectionId: a.sectionId, sectionName: String(a.sectionName || '').trim(), kind: kind }).then(function (j) {
      if (!M || M.seq !== seq) return;
      var got = j.row ? j.row.kind : 'auto';   // TOAST-TRUTH: what ix-content read back
      ra.rows = ra.rows || {};
      if (got === 'auto') delete ra.rows[a.sectionId]; else ra.rows[a.sectionId] = got;
      ra.saving = false; ra.k = null;
      B.toast(got === 'auto' ? (a.sectionName + ' is back to \u201cLet the reader decide\u201d.') : (a.sectionName + ' now always reads as ' + readLabel(got) + '.'), 'success');
      renderReadAs();
    }, function (e) {
      if (!M || M.seq !== seq) return;
      ra.saving = false; ra.saveErr = (e && e.message) || String(e);
      renderReadAs();
    });
  }
  function readBodyAgain() {
    var ra = M.ra, T = window.IxTranscribe, seq = M.seq, k = raKind();
    if (ra.busy) return;
    if (!T || typeof T.readPdf !== 'function' || typeof T.readText !== 'function') { ra.err = 'Nothing was read: the Transcriber (ix-transcribe) is not on this page.'; renderReadAs(); return; }
    var rules = { kind: k, headers: 'print', fields: 'body' };
    var ps = S.printSource, title = String(A().name || (ps && ps.printTitle) || '').trim();
    var run;
    if (ps && ps.pdfUrl) {
      var first = Number(S.printPage) || Number(ps.pdfPage) || 1, mx = Number(ps.issuePages) || 0;
      var go = function (pages) {
        return T.readPdf({ url: ps.pdfUrl, pages: pages, rules: rules, focus: title }).then(function (r) {
          var nx = pages[pages.length - 1] + 1;
          if (r && r.continues && pages.length < READ_MAX_PAGES && (!mx || nx <= mx)) return go(pages.concat([nx]));
          return r;
        });
      };
      run = go([first]);
    } else if (bodyText()) {
      run = T.readText({ html: A().bodyHtml || '', rules: rules, focus: title });
    } else { ra.err = 'There is no body or print page to read yet.'; renderReadAs(); return; }
    ra.busy = true; ra.err = ''; renderReadAs();
    run.then(function (r) {
      if (!M || M.seq !== seq) return;
      ra.busy = false;
      var html = String((r && r.body) || '').trim();
      if (!B.stripTags(html).trim()) { ra.err = 'Nothing was read, so the body is unchanged.'; renderReadAs(); return; }
      A().bodyHtml = html;
      S.bodyFromReader = true;
      B.render();
      B.toast('Body read again as ' + readLabel(k) + (r.truncated ? ', but the read ran out of room: check the end' : '') + '. \u201ccancel body\u201d puts the old body back.', r.truncated ? 'error' : 'success');
    }, function (e) {
      if (!M || M.seq !== seq) return;
      ra.busy = false; ra.err = 'Could not read the body again: ' + ((e && e.message) || e) + '. Nothing changed.';
      renderReadAs();
    });
  }
  function ensureA6Styles() {
    if (document.getElementById('asf2-v1054-a6')) return;
    var st = document.createElement('style');
    st.id = 'asf2-v1054-a6';
    st.textContent =
      '.asf2[class] .asf2-kind-kept{margin-top:8px;padding:8px 12px;border-radius:var(--ix-radius-sm,6px);background:var(--ix-gold-light) !important;color:var(--ix-text-dark);font-size:var(--ix-fs-small,13px);}' +
      '.asf2[class] .asf2-pcap{margin:4px 0 14px;padding:10px 14px;border-radius:var(--ix-radius-sm,6px);background:var(--ix-blue-ghost) !important;}' +   // v1.0.63
      '.asf2[class] .asf2-pcap p{margin:0 !important;font-family:var(--ix-font-body) !important;font-size:var(--ix-fs-body) !important;line-height:1.5 !important;color:var(--ix-text-dark) !important;}' +
      '.asf2[class] .asf2-pcap.is-bad{background:var(--ix-danger-pale) !important;}.asf2[class] .asf2-pcap.is-bad p{color:var(--ix-danger-deep) !important;}' +
      '.asf2[class] .asf2-pcap .ix-revert{font-size:inherit;}' +
      '.asf2[class] .asf2-pcapc{margin:6px 0 0 !important;font-family:var(--ix-font-body) !important;font-size:var(--ix-fs-sm,12px) !important;line-height:1.4 !important;color:var(--ix-text-dark) !important;}.asf2[class] .asf2-pcapc.is-bad{color:var(--ix-danger-deep) !important;}' +   // v1.0.64
      '.asf2[class] .asf2-pcapc-btn{width:100% !important;justify-content:center;margin-top:6px !important;height:30px !important;min-height:30px !important;}' +
      '.asf2[class] .asf2-vcheck{padding:4px 0 8px;}' +
      '.asf2[class] .asf2-vcheck p{margin:4px 0;font-size:var(--ix-fs-small,13px);}' +
      '.asf2[class] .asf2-vc-ok{color:var(--ix-ok);font-weight:600;}' +
      '.asf2[class] .asf2-vc-w{color:var(--ix-danger);font-weight:600;}' +
      '.asf2[class] .asf2-vc-n{color:var(--ix-text-mid);}' +
      '.asf2[class] .asf2-ra-always{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:var(--ix-fs-body,14px);cursor:pointer;}' +
      '.asf2[class] .asf2-ra-err{color:var(--ix-danger) !important;font-weight:600;}';
    document.head.appendChild(st);
  }

  function ensureKindStyles() {   // v1.0.45 — the serif name as the dropdown
    if (document.getElementById('asf2-v1045-kind')) return;
    var st = document.createElement('style');
    st.id = 'asf2-v1045-kind';
    st.textContent =
      '.asf2[class] .asf2-kind-dd{position:relative;}' +
      '.asf2[class] .asf2-kind-btn{display:inline-flex;align-items:center;gap:12px;padding:0 !important;margin:0;border:0 !important;background:transparent !important;color:inherit !important;cursor:pointer;text-align:left;}' +
      '.asf2[class] .asf2-kind-btn .asf2-kind-n{border-bottom:1px dashed transparent;}' +
      '.asf2[class] .asf2-kind-btn:hover .asf2-kind-n{border-bottom-color:var(--ix-ink-text);}' +
      '.asf2[class] .asf2-kind-btn:focus-visible{outline:2px solid var(--ix-gold);outline-offset:4px;}' +
      '.asf2[class] .asf2-kind-chev{flex:none;width:11px;height:11px;margin-top:-7px;border-right:2.5px solid var(--ix-gold);border-bottom:2.5px solid var(--ix-gold);transform:rotate(45deg);transition:transform .15s ease,margin .15s ease;}' +
      '.asf2[class] .asf2-kind-btn.is-open .asf2-kind-chev{transform:rotate(-135deg);margin-top:5px;}' +
      '.asf2[class] .asf2-kind-menu{position:absolute;left:0;top:calc(100% + 8px);z-index:50;min-width:240px;padding:6px;border-radius:var(--ix-radius,8px);' +
        'background:var(--ix-ink-deep,#16181D) !important;border:1px solid var(--ix-ink-lift,#3A3D45);box-shadow:0 12px 28px rgba(0,0,0,.35);}' +
      '.asf2[class] .asf2-kind-opt{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px !important;border:0 !important;border-radius:6px;background:transparent !important;' +
        'color:var(--ix-text-invert,#fff) !important;font-family:var(--ix-font-display);font-size:19px;font-weight:600;text-align:left;cursor:pointer;white-space:nowrap;}' +
      '.asf2[class] .asf2-kind-opt i{width:14px;font-style:normal;color:var(--ix-gold);font-family:var(--ix-font-body);font-size:14px;}' +
      '.asf2[class] .asf2-kind-opt:hover,.asf2[class] .asf2-kind-opt:focus-visible{background:var(--ix-ink-lift,#3A3D45) !important;outline:none;}' +
      '.asf2[class] .asf2-kind-note .asf2-kind-link{margin-left:6px;}';
    document.head.appendChild(st);
  }

  function loadingHTML(msg) {
    return '<div class="asf2 asf2-shell ix-dense ix-surface-scope" data-a2-root="' + M.seq + '">' +
      '<p class="asf2-note asf2-loading">' + esc(msg) + '</p></div>';
  }

  // v1.0.36 · the body between the form (saved form) and the editor (Trix form). The Button is
  // <a class="ix-cta"> when saved and <ins> inside the link in the editor (ix-rte-link).
  function toEditorHtml(h) { h = window.IxRteLink ? window.IxRteLink.toEditor(h) : h; return window.IxRteColour ? window.IxRteColour.toEditor(h) : h; }
  function toStoredHtml(h) { h = window.IxRteLink ? window.IxRteLink.toStored(h) : h; return window.IxRteColour ? window.IxRteColour.toStored(h) : h; }

  function bodyInnerHTML() {
    var tb = 'a2-trix-toolbar-' + M.seq, inp = 'a2-trix-input-' + M.seq;
    // Empty on purpose: Trix fills it with its full default toolbar,
    // then customizeToolbar() makes the v1.10.0 changes.
    var bar = '<trix-toolbar id="' + tb + '" class="asf2-rtebar"></trix-toolbar>';
    if (!B.isTrixAvailable()) {
      B.ensureTrixLoaded();
      return bar + '<div class="asf2-rte" data-a2-trix-wait>Loading the body editor\u2026</div>';
    }
    B.registerTrixHeadings();
    if (window.IxRteLink) window.IxRteLink.register();   // v1.0.36: the Button attribute, before Trix reads the body
    if (window.IxRteColour) window.IxRteColour.register();   // v1.0.66: the title's colours
    return bar +
      '<input type="hidden" id="' + inp + '" value="' + esc(toEditorHtml(A().bodyHtml || '')) + '">' +
      '<trix-editor input="' + inp + '" toolbar="' + tb + '" class="asf2-rte ix-article-body" placeholder="Start writing the article body\u2026"></trix-editor>' +
      '<div class="asf2-body-foot"><span class="asf2-trixcount" data-a2-trixcount></span></div>';
  }
  // v1.10.0 body counter (renderMainBodyInline / refreshTrixFooter).
  function paintBodyCount() {
    var c = q('[data-a2-trixcount]');
    if (!c) return;
    var lim = (B.limitsFor ? B.limitsFor('article') : []).filter(function (d) { return d.k === 'bodyHtml'; })[0];
    var len = B.stripTags(A().bodyHtml || '').length, max = lim ? lim.max : HC.bodyMaxChars;   // v1.0.19: the file's limit (15,000)
    c.textContent = leftText(len, max);
    c.className = 'asf2-trixcount' + (len > max ? ' over' : leftClass(len, max) === ' near' ? ' near' : len === max ? ' over' : '');
    var box = q('[data-a2-body]');
    if (box) box.classList.toggle('is-over', len > max);
  }

  // v1.10.0 customizeTrixToolbar(), on this form's toolbar. Idempotent.
  function customizeToolbar() {
    var tb = q('trix-toolbar.asf2-rtebar');
    if (!tb || tb.querySelector('[data-a2-act="imgpop"]')) return;
    var text = tb.querySelector('.trix-button-group--text-tools');
    if (!text) return;                                   // not populated yet
    var files = tb.querySelector('.trix-button-group--file-tools');
    if (files) files.remove();                           // photos come from Images
    var block = tb.querySelector('.trix-button-group--block-tools');
    if (block && !block.querySelector('[data-trix-attribute="heading2"]')) {
      var mk = function (attr, label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'trix-button asf2-trix-head';
        b.setAttribute('data-trix-attribute', attr);
        b.title = label; b.textContent = label; b.tabIndex = -1;
        return b;
      };
      var h3 = mk('heading3', 'H3'), h2 = mk('heading2', 'H2');
      block.insertBefore(h3, block.firstChild);
      block.insertBefore(h2, h3);
    }
    if (window.IxRteColour && trixEl()) window.IxRteColour.attach(trixEl(), { toolbar: tb, titleName: aiTitleName });   // v1.0.66
    var img = document.createElement('button');
    img.type = 'button';
    img.className = 'asf2-rtebtn asf2-rtebtn--img';
    img.setAttribute('data-a2-act', 'imgpop');
    img.setAttribute('aria-haspopup', 'true');
    img.setAttribute('aria-expanded', 'false');
    img.title = 'Place one of this article\u2019s photos';
    img.textContent = '\uD83D\uDDBC Image';
    text.appendChild(img);
    var up = document.createElement('button');
    up.type = 'button';
    up.className = 'asf2-rtebtn asf2-rtebtn--up';
    up.setAttribute('data-a2-act', 'upload-body');
    up.title = 'Upload a new photo straight into the body';
    up.textContent = '\u2191 Upload';
    text.appendChild(up);
    var hint = document.createElement('span');
    hint.className = 'asf2-rtehint';
    hint.textContent = 'click where the photo goes, then Image';
    tb.appendChild(hint);
    var pop = document.createElement('div');
    pop.className = 'asf2-pop';
    pop.setAttribute('data-a2-pop', '');
    pop.hidden = true;
    tb.appendChild(pop);
  }

  /* ════════════════════════════════════════════════════════════
     BUILD / PATCH
     ════════════════════════════════════════════════════════════ */
  function tokenNow() {
    return [S.openSeq || 0, S.baseSeq || 0, S.hydrated ? 1 : 0, S.hydrateFailed ? 1 : 0, S.mode, S.startSeq || 0, startOn() ? 1 : 0].join(':');
  }
  /* v1.0.46 — the start screen is up while ta-asf's S.start is not done. */
  function startOn() { return !!(S && S.start && !S.start.done && S.mode === 'create' && window.IxArticleStart); }
  function startCtx() {
    return { seq: S.openSeq, start: S.start,
      done: function (p) { if (B.startApply) B.startApply(p || {}); else if (S.start) { S.start.done = true; B.render(); } },
      close: function () { B.publicClose(); },
      rail: function () { renderRail(); },
      limit: function (k) { var d = (B.limitsFor ? B.limitsFor('article') : []).filter(function (x) { return x.k === k; })[0]; return d ? d.max : 0; } };   // v1.0.48
  }
  function buildStart(panel) {
    panel.classList.add('asf2-panel--full');
    panel.classList.add('asf2-panel--article');
    panel.innerHTML = '<div data-a2-cx>' + B.renderContextBar() + '</div>' +
      '<div class="asf2 asf2-shell ix-dense ix-surface-scope" data-a2-root="' + M.seq + '" style="padding-bottom:var(--ix-sp-16,16px)"><div class="asf2-kind" data-a2-kind></div></div>' +
      '<div class="asf2-starthost" data-a2-start style="margin:0 var(--ix-sp-32,32px) 180px"></div>' + finishHTML();
    var root = rootEl();
    if (root) root.addEventListener('mousedown', onMouseDown);
    renderKind();
    window.IxArticleStart.mount(panel.querySelector('[data-a2-start]'), startCtx());
    renderRail();
  }

  function render(panel) {
    if (!B) return;
    if (!M || M.seq !== S.openSeq) M = freshM(S.openSeq);
    var tok = tokenNow();
    var root = panel.querySelector('.asf2[data-a2-root="' + M.seq + '"]');
    if (!root || M.token !== tok) build(panel, tok);
    else patch(panel);
    /* v1.0.53 — opened from a draft's red item: go there once the form is drawn. */
    if (S.jumpOnOpen && S.hydrated && !startOn() && (rootEl() || panel).getAttribute('data-a2-root') === String(M.seq)) {
      var jt = S.jumpOnOpen; S.jumpOnOpen = '';
      setTimeout(function () {
        if (!S.open) return;
        if (jt === 'compare:photo') { if (compareOn()) openCompare(false, true); else { jumpTo('ch:pictures'); B.toast('This draft has no stored print page, so a photo cannot be taken off it. Upload one, or run it without a photo.', 'error'); } }   // v1.0.60
        else if (jt === 'compare') { if (compareOn()) openCompare(false); else jumpTo('ch:words'); }
        else jumpTo(jt);
      }, 450);
    }
  }

  function build(panel, tok) {
    var prevBase = M.token && M.token.split(':')[1];
    M.token = tok;
    M.popOpen = false;

    if (!S.hydrated || S.hydrateFailed) {
      panel.innerHTML = '<div data-a2-cx>' + B.renderContextBar() + '</div>' +
        loadingHTML(S.hydrateFailed ? 'Could not load this article. Close and open it again.' : 'Loading the article\u2026');
      return;
    }
    if (startOn()) { buildStart(panel); return; }   // v1.0.46
    // A new baseline after a confirmed save: what was saved is now the
    // opening state for captions and alt too.
    if (prevBase && prevBase !== String(S.baseSeq || 0)) {
      M.imgBase = clone(M.imgText);
      M.recBase = clone(M.recCur);   // v1.0.11
      M.ogAtBase = null;             // re-read from the recipes below
      M.archive = null;
      M.composites = {};
    }

    takeBaseline();
    seedTray();
    if (M.photo.facts && M.ogAtBase === null) M.ogAtBase = ogAtOpened();   // v1.0.11
    loadPhotoFacts(false);
    loadArticlePhotos();   // v1.0.31
    panel.classList.add('asf2-panel--full');   // v1.0.14 — full width for this form
    panel.classList.add('asf2-panel--article'); // v1.0.15 — its header row stays at the top
    panel.innerHTML = '<div data-a2-cx>' + B.renderContextBar() + '</div>' + rootHTML() + finishHTML();   // v1.0.35
    var root = rootEl();
    root.addEventListener('mousedown', onMouseDown);
    bindTrix();
    if (M.pv) { M.pv.shown = { email: '', web: '' }; M.pv.page = { url: '', state: '', el: null }; }   // v1.0.21: new markup, new frames
    if (M.by) { M.by.shown = ''; M.by.fr = null; M.by.page = { url: '', state: '', el: null }; }        // v1.0.26: the same for the bench
    pvBind();
    patch(panel);
    pvPaint();
    if (!pvOn()) { M.pv.sig = JSON.stringify(pvPayload()); pvAsk(); }   // v1.0.26: the bench asks once the form is built
    checkCss();
    if (A().isPaid && A().customerId) loadObligations();
    loadSponsorships();   // v1.0.49
    loadReadings();       // v1.0.54
  }

  function patch(panel) {
    var sc = scroller(), top = sc ? sc.scrollTop : 0;
    IDX = null;
    var cx = panel.querySelector('[data-a2-cx]');
    if (cx) {
      var cxh = B.renderContextBar();
      if (cx.innerHTML !== cxh) cx.innerHTML = cxh;
    }
    if (!S.hydrated || S.hydrateFailed) return;
    if (startOn()) { renderKind(); renderRail(); return; }   // v1.0.46: the start screen paints itself
    if (!trixEl() && B.isTrixAvailable()) {
      var box = q('[data-a2-body]');
      if (box) { box.innerHTML = bodyInnerHTML(); bindTrix(); }
    }
    loadPhotoFacts(false);   // v1.0.11: only when the tray's photos changed
    reconcileAll();
    syncBodyFromState();
    syncFields();
    renderGallery();
    renderLeadAndTray();
    renderKind();      // v1.0.14
    renderCta();       // v1.0.14
    renderByline();    // v1.0.26
    renderTicks();
    renderBar();
    aiAfterPatch();    // v1.0.35
    growAll();         // v1.0.14
    if (M.popOpen) renderPop();
    if (sc) sc.scrollTop = top;
  }

  function checkCss() {
    if (M.cssChecked) return;
    M.cssChecked = true;
    var g = oq('.ix-save-rail');   // v1.0.35: the gold rail is fixed only when ix-save-rail's CSS is on the page
    if (!window.IxSaveRail || (g && window.getComputedStyle(g).position !== 'fixed')) {
      B.warn('ix-save-rail is not on the page \u2014 the Article form has no Save bar');
      B.toast('The save bar is missing \u2014 add ix-save-rail-v1.0.2.js and .css (and ta-asf-article-v1.0.26.css) to the page', 'error');
    }
    if (!window.IxAIStudio || !window.IxAI || !IxAI.write) B.warn('AI studio not on the page: ' + aiWhyNot());
  }

  var OPT_SIG = (typeof WeakMap === 'function') ? new WeakMap() : { get: function () { return null; }, set: function () {} };
  function syncFields() {
    var a = A();
    qa('[data-a2-f]').forEach(function (el) {
      var k = el.getAttribute('data-a2-f');
      var ch, v;
      if (k === '_type') {
        v = S.articleType || 'standard';
        ch = v !== M.baseType;
        if (el.value !== v) el.value = v;
        el.classList.toggle('ix-picker-input--changed', ch);
      } else if (k === 'obligationId') {
        syncObligationSelect(el);
        ch = M.obl.cur !== M.obl.base;
        el.classList.toggle('ix-picker-input--changed', ch);
      } else if (k === 'sponsorshipId') {   // v1.0.49
        syncSponsorSelect(el);
        ch = M.spo.cur !== M.spo.base;
        el.classList.toggle('ix-picker-input--changed', ch);
      } else if (el.type === 'checkbox') {
        el.checked = !!a[k];
        ch = own(S.dirtyFields || {}, k);
        var sw = el.closest('.ix-switch');
        if (sw) sw.classList.toggle('ix-switch--changed', ch);
        var tk = el.closest('.asf2-tick'); if (tk) tk.classList.toggle('is-changed', ch);   // v1.0.66
        if (k === 'isPaid') {
          el.disabled = !HC.paidLive;
          if (sw) sw.title = HC.paidLive ? '' : 'Paid articles arrive with OBLIGATIONS \u2014 not in the CMS yet';
        }
      } else {
        v = a[k] == null ? '' : String(a[k]);
        ch = own(S.dirtyFields || {}, k);
        if (el.tagName === 'SELECT') {
          var kind = el.getAttribute('data-a2-opts');
          var forCust = kind === 'obligation' && el.getAttribute('data-a2-for') !== (a.customerId || '');
          if (kind === 'obligation') {
            if (forCust || !Array.prototype.some.call(el.options, function (o) { return o.value === v; })) {
              el.innerHTML = optionsHTML(kind);
              el.setAttribute('data-a2-for', a.customerId || '');
            }
          } else {
            // v1.0.8 — repaint whenever the list itself changed.
            var oh = optionsHTML(kind);
            if (OPT_SIG.get(el) !== oh) { el.innerHTML = oh; OPT_SIG.set(el, oh); }
          }
          if (el.value !== v) el.value = v;
        } else if (document.activeElement !== el && el.value !== v) {
          el.value = v;
        }
        el.classList.toggle('ix-picker-input--changed', ch);
        paintCounter(k, el.value);
        if (k === 'slug') { el.readOnly = true; el.placeholder = 'made from the headline when you save'; }   // v1.10.0: slug is never edited here
      }
      var rv = q('[data-a2-revert="' + k + '"]');
      if (rv) { rv.hidden = !ch; var fr = rv.closest('.asf2-f'); if (fr) fr.classList.toggle('is-changed', ch); }   // v1.0.66
    });
    qa('[data-a2-ai]').forEach(function (sp) {
      var k = sp.getAttribute('data-a2-ai');
      var on = !!(S.aiFilled && S.aiFilled[k]) && AI_WORDS.indexOf(k) < 0;   // v1.0.35: the words fields carry the purple AI mark instead
      var tf = !on && !!(S.textFilled && S.textFilled[k]);
      var h = on ? ' ' + AI_BADGE : tf ? ' <span class="asf2-tcap-src" title="Read from the uploaded document text">from text</span>' : '';
      if (sp.innerHTML !== h) sp.innerHTML = h;
    });
    var sl = q('[data-a2-srclinks]');
    if (sl) {
      var lh = (S.sourceBodyOriginal ? '<button type="button" class="ix-revert" data-asf-action="' + (S.rawTextOpen ? 'close-raw-text' : 'see-raw-text') + '">' + (S.rawTextOpen ? 'Close the raw text' : 'See the raw text') + '</button>' : '') +
               (S.sourceMetadata ? '<button type="button" class="ix-revert" data-asf-action="' + (S.sourceMetaOpen ? 'close-source-meta' : 'see-source-meta') + '">' + (S.sourceMetaOpen ? 'Close the source details' : 'See the source details') + '</button>' : '');   // v1.0.51: Compare with print moved to the rail
      if (sl.innerHTML !== lh) sl.innerHTML = lh;
    }
    paintWhere();                                              // v1.0.9
    paintBodyCount();
    var bch = bodyChanged();
    var box = q('[data-a2-body]');
    if (box) box.classList.toggle('is-changed', bch);
    var rb = q('[data-a2-revert="bodyHtml"]');
    if (rb) rb.hidden = !bch;
    if (M && M.ai) { paintAiTools(); paintAiMarks(); }   // v1.0.35: a hand edit ends the AI glow at once
  }


  /* ── Photo essay: the gallery order strip (v1.10.0 control) ── */
  function renderGallery() {
    var host = q('[data-a2-gallery]');
    if (!host) return;
    var html = isPhotoEssay() ? B.renderSideS8Gallery() : '';
    if (host.innerHTML !== html) host.innerHTML = html;
  }

  /* ── Ticks ── */
  function placedCount() {
    var inl = inlineOrder(), ids = trayIds(), n = 0;
    var gal = isPhotoEssay() ? (A().galleryMediaIds || []) : [];
    var og = effOg();
    var src = insetSources();   // v1.0.11
    ids.forEach(function (id) {
      if (id === M.roles.main || id === og || inl.indexOf(id) > -1 || gal.indexOf(id) > -1 || src[id] || archiveAccounted(id)) n++;
    });
    return { total: ids.length, placed: n, unused: ids.length - n };
  }
  // v1.0.14 — what's left before the article is complete. Each item knows its chapter and where to jump.
  //   { ch, text, jump, ok }   jump: 'f:<key>' a field, 'alt:<mediaId>' a photo's alt, 'ch:<id>' a chapter.
  //   A tick item carries tick: '<id>' and toggles in the list.
  function usedPhotoIds() {
    var a = A(), out = [], seen = {};
    function add(id) { if (id && !seen[id]) { seen[id] = 1; out.push(id); } }
    if (!isPhotoEssay()) add(M.roles.main || a.mainImageMediaId);
    add(effOg());
    inlineOrder().forEach(add);
    (isPhotoEssay() ? (a.galleryMediaIds || []) : []).forEach(add);
    var tray = trayIds();
    return out.filter(function (id) { return tray.indexOf(id) > -1; });
  }
  // v1.0.16 — HC-P-A1-8: what a finished Standard article needs (Jeff, 28 Nov).
  function needed(k) {
    var a = A();
    if (HC.needs[k]) return !(k === 'writerName' && A().noByline);   // v1.0.26: No byline lifts Writer
    if (k === 'customerId' || k === 'obligationId') return !!a.isPaid;
    if (CTA_KEYS.indexOf(k) > -1) return !!M.ctaOn;
    if (k === 'videoUrl') return isVideo();   // v1.0.54
    return false;
  }
  function valueOf(k) {
    if (k === 'obligationId') return M.obl.cur || '';
    if (k === 'sponsorshipId') return M.spo.cur || '';   // v1.0.49
    var v = A()[k];
    return v == null ? '' : String(v).trim();
  }
  function bodyText() { return String(B.stripTags(A().bodyHtml || '') || '').replace(/\u00a0/g, ' ').trim(); }
  function checks() {
    var a = A(), list = [], idx = mediaIndex();
    var ids = trayIds();
    function need(chap, k, text) { list.push({ ch: chap, text: text, jump: 'f:' + k, ok: !!valueOf(k) }); }
    need('where', 'sectionId', 'Choose the Section');
    if (a.isPaid) {
      need('where', 'customerId', 'Choose the customer who pays');
      need('where', 'obligationId', 'Connect or create the obligation');
    }
    need('words', 'name', 'Write the headline');
    need('words', 'teaser', 'Write the web teaser');
    need('words', 'shortSummary', 'Write the email teaser');
    var lc = B.limitCheck ? B.limitCheck() : { ready: true, over: [], error: '' };
    if (!lc.ready) {
      list.push({ ch: 'words', text: lc.error ? 'The field limits could not be read (' + lc.error + ')' : 'Reading Webflow\u2019s field limits\u2026', jump: '', ok: false });
      if (!M.limitsAsked && B.whenLimits) { M.limitsAsked = true; B.whenLimits(function () { if (M) B.render(); }); }
    } else if (!lc.over.length) {
      list.push({ ch: 'words', text: 'Every field within its limit', jump: '', ok: true });
    } else {
      lc.over.forEach(function (o) {
        list.push({ ch: chapterOf(o.k), text: formLabel(o.k, o.label) + ' is ' + o.n + ' characters, ' + (o.n - o.max) + ' over its limit of ' + o.max, jump: 'f:' + o.k, ok: false });
      });
    }
    if (a.noByline) list.push({ ch: 'byline', text: 'Writer: not needed (No byline)', jump: 'f:noByline', ok: true });   // v1.0.26
    else need('byline', 'writerName', 'Add the writer');
    if (isVideo()) need('video', 'videoUrl', 'Add the video link');   // v1.0.54
    if (isPhotoEssay()) {
      list.push({ ch: 'pictures', text: 'Add photos to the gallery', jump: 'ch:pictures', ok: (a.galleryMediaIds || []).length > 0 });
    } else {
      var hasMain = !!(M.roles.main || a.mainImageMediaId || a.mainImageSrc);
      if (S.noPhoto && !hasMain && !isVideo()) list.push({ ch: 'pictures', text: 'Photo: not needed (this story runs without one)', jump: 'ch:pictures', ok: true });   // v1.0.60
      else {
      list.push({ ch: 'pictures', text: isVideo() ? 'Choose a Main photo (the poster)' : 'Choose a Main photo', jump: 'ch:pictures', ok: hasMain });   // v1.0.54
      // v1.0.21 — listed from the start (Jeff, 28 Nov): red until a Main photo is chosen; the share photo follows Main unless changed
      list.push({ ch: 'pictures', text: 'Choose a share photo', jump: 'ch:pictures', ok: hasMain && !!(effOg() || a.ogImageSrc || a.mainImageSrc) });   // v1.0.21: from the start
      }
    }
    var used = usedPhotoIds();
    used.forEach(function (id) {
      var tx = M.imgText[id] || {}, rec = idx[id] || {};
      var wh = photoWhere(id);   // v1.0.38: names in words
      list.push({ ch: 'pictures', text: 'Alt text for ' + photoName(id, true) + (wh ? ' (' + wh + ')' : ''), jump: 'alt:' + id, ok: !!String(tx.alt || '').trim() });
    });
    // v1.0.16 — a Main photo that is not among this article's photos still needs its alt text
    var mainId = M.roles.main || a.mainImageMediaId || '';
    if (!isPhotoEssay() && (mainId || a.mainImageSrc) && used.indexOf(mainId) < 0) {
      var mAlt = !!String(a.mainImageAlt || '').trim();
      list.push({ ch: 'pictures', text: mAlt ? 'Alt text for the Main photo' : 'Alt text for the Main photo: add it from the library, then write it on its card', jump: 'ch:pictures', ok: mAlt });
    }
    if (!isPhotoEssay() && !isVideo()) list.push({ ch: 'body', text: 'Write the body', jump: 'f:bodyHtml', ok: !!bodyText() });
    else if (bodyText()) list.push({ ch: 'body', text: 'Body (optional on a ' + (isVideo() ? 'video article' : 'photo essay') + ')', jump: 'f:bodyHtml', ok: true });   // v1.0.54
    if (isPhotoEssay()) {   // v1.0.54 — a strong reminder, never a stop
      (a.galleryMediaIds || []).forEach(function (id, gi) {
        if (String((M.imgText[id] || {}).caption || '').trim()) return;
        list.push({ ch: 'pictures', text: 'Caption for gallery photo ' + (gi + 1), jump: 'alt:' + id, ok: false, remind: true });
      });
    }
    if (M.ctaOn) {
      CTA_FIELDS.forEach(function (d) {
        list.push({ ch: 'cta', text: 'Call to action: ' + d.label.toLowerCase(), jump: 'f:' + d.key, ok: !!valueOf(d.key) });
      });
    }
    var ticks = [['edit-pass', 'Edit pass']];
    if (a.isPaid) ticks.unshift(['sponsor-ok', M.spCleared ? 'Sponsor OK (cleared: the words or pictures changed since the sponsor approved)' : 'Sponsor OK']);   // ruled 28 Nov: Sponsor OK only when paid; v1.0.17 ruling A
    ticks.forEach(function (t) {
      list.push({ ch: '', text: t[1], tick: t[0], ok: !!(S.rtpManualState || {})[t[0]] });
    });
    return list;
  }
  // v1.0.16 — the form's own name for a field (Web teaser, not Webflow's Post Summary)
  function formLabel(k, fallback) {
    var all = WORDS.concat(FACT_GROUPS[0].fields, FACT_GROUPS[1].fields, FACT_GROUPS[2].fields, CTA_FIELDS, MORE);
    var d = all.filter(function (x) { return x.key === k; })[0];
    return d ? d.label : (k === 'bodyHtml' ? 'Body' : fallback);
  }
  function itemKey(x) { return x.tick ? 't:' + x.tick : (x.jump || '') + '|' + (/ over its limit /.test(x.text) ? 'limit' : x.text); }
  // v1.0.20 — what stops Save: on a new article anything missing; on an edit, anything missing that was done when it opened.
  function saveBlockers() {
    var left = checks().filter(function (x) { return !x.ok && !x.remind; });   // v1.0.54: a reminder never stops Save
    if (S.mode === 'create') return left;
    var was = M.okAtOpen || {};
    return left.filter(function (x) { return was[itemKey(x)]; });
  }
  function chapterOf(k) {
    if (k === 'bodyHtml') return 'body';
    if (CTA_KEYS.indexOf(k) > -1) return 'cta';
    if (k === 'videoUrl') return 'video';   // v1.0.54
    
    if (k in BYLINE_KEYS) return 'byline';
    if (k === 'sectionId' || k === 'printIssueSource' || k === 'customerId' || k === 'obligationId' || k === 'sponsorshipId') return 'where';
    return 'words';
  }
  // v1.0.16 — a row's status pill.
  function fieldStatus(k, over) {
    var a = A();
    // v1.0.26 — the byline chapter's rows
    var NN = { t: 'Not needed', c: 'opt' };
    if (k === 'noByline') return { t: a.noByline ? 'No byline' : 'Byline', c: 'opt' };
    if (a.noByline && (k === 'writerName' || k === 'writerTitle' || k === 'cowriterName' || k === 'cowriterTitle' || k === '_co')) return NN;
    if (k === '_co') return { t: 'Optional', c: 'opt' };
    if (k === 'photographer') return !valueOf(k) ? { t: 'Optional', c: 'opt' } : { t: a.showPhotoCredits ? 'Shown' : 'Hidden', c: 'opt' };
    if (BOOL_KEYS[k]) {
      var on = !!a[k];
      return k === 'isPaid' ? { t: on ? 'Paid' : 'Not paid', c: 'opt' } : { t: on ? 'On' : 'Off', c: 'opt' };
    }
    if ((k === 'customerId' || k === 'obligationId') && !a.isPaid) return { t: 'Not needed', c: 'opt' };
    if (k === 'sponsorshipId') return a.isPaid ? { t: 'Not needed', c: 'opt' } : (M.spo.cur ? { t: 'Linked', c: 'ok' } : { t: 'Optional', c: 'opt' });   // v1.0.49
    if (over[k]) return { t: (over[k].n - over[k].max) + ' over', c: 'bad' };
    if (M.ai && M.ai.busy[k] === 'auto') return { t: 'AI writing\u2026', c: 'ai' };            // v1.0.35
    if (AI_WORDS.indexOf(k) > -1 && valueOf(k) && aiUnsaved(k)) return { t: 'AI \u00b7 check it', c: 'ai' };
    if (!valueOf(k)) return needed(k) ? { t: 'Missing', c: 'todo' } : { t: 'Optional', c: 'opt' };
    return { t: 'Done', c: 'ok' };
  }
  var BYLINE_KEYS = { writerName: 1, writerTitle: 1, cowriterName: 1, cowriterTitle: 1, noByline: 1 };   // v1.0.28: photographer is in Pictures

  function renderTicks() {
    var fin = oq('[data-a2-finish]');
    if (!fin) return;
    var list = checks(), left = list.filter(function (x) { return !x.ok && !x.remind; });   // v1.0.54
    // v1.0.20 — what was done when this form opened (an edit may not lose it)
    var lcR = B.limitCheck ? B.limitCheck() : { ready: true };
    if (!M.okAtOpen && S.hydrated && lcR.ready) { M.okAtOpen = {}; list.forEach(function (x) { if (x.ok) M.okAtOpen[itemKey(x)] = 1; }); }
    // v1.0.16 — each row's status pill
    var over = {};
    (B.limitCheck ? (B.limitCheck().over || []) : []).forEach(function (o) { over[o.k] = o; });
    qa('[data-a2-st]').forEach(function (el) {
      var st = fieldStatus(el.getAttribute('data-a2-st'), over);
      if (el.textContent !== st.t) el.textContent = st.t;
      var cls = 'asf2-pill is-' + st.c;
      if (el.className !== cls) el.className = cls;
      var row = el.closest('.asf2-row,.asf2-f');
      if (row) row.classList.toggle('is-over', st.c === 'bad');
    });
    ['customerId', 'obligationId'].forEach(function (k) { var r = q('[data-a2-req="' + k + '"]'); if (r) r.hidden = !needed(k); });   // v1.0.66
    // chapter heads: Done, or how many things are left in that chapter
    CHAPTERS.forEach(function (c) {
      var el = q('[data-a2-chs="' + c.id + '"]');
      if (!el) return;
      var mine = left.filter(function (x) { return x.ch === c.id; }), n = mine.length;
      var off = c.id === 'cta' && !M.ctaOn;
      // v1.0.41 — spelled out (Jeff, Test 2); a missing count is a button to the first missing item
      var txt = off ? 'Not needed' : n ? n + (n === 1 ? ' requirement missing' : ' requirements missing') : 'All requirements met';
      if (el.textContent !== txt) el.textContent = txt;
      var bad = mine.some(function (x) { return / over its limit /.test(x.text); });
      var cls = 'asf2-ch-s ' + (off ? 'is-opt' : bad ? 'is-bad' : n ? 'is-todo' : 'is-ok');
      if (el.className !== cls) el.className = cls;
      var jt = (!off && n && mine[0].jump) ? mine[0].jump : '';
      if ((el.getAttribute('data-a2-jump') || '') !== jt) { if (jt) el.setAttribute('data-a2-jump', jt); else el.removeAttribute('data-a2-jump'); }
      el.disabled = !jt;
      el.title = jt ? 'Go to the first missing item' : '';
    });
    renderRail(list);   // v1.0.35
  }
  /* ── v1.0.17 · ruling D: the issues this article is in ── */
  function issuesUrl() {
    var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {};
    var ta = (B.cfg.tenant && B.cfg.tenant.taItemId) ? B.cfg.tenant.taItemId() : (c.taItemId || '');
    if (!c.planList || !ta) return '';
    return String(c.planList).replace(/\/plans(\?.*)?$/, '/article-issues') + '?titleAdminId=' + encodeURIComponent(ta);
  }
  function loadIssues() {
    var id = A().id || '';
    if (M.issues || S.mode === 'create' || !id) return;
    var url = issuesUrl();
    if (!url) { M.issues = { state: 'off', list: [] }; return; }
    M.issues = { state: 'loading', list: [] };
    var mine = M;
    fetch(url + '&article=' + encodeURIComponent(id), { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (M !== mine) return;
        // an older Worker answers 404 or no list: show nothing, save as before
        M.issues = (j && j.ok && Array.isArray(j.issues)) ? { state: 'ready', list: j.issues } : { state: 'off', list: [] };
        paintIssues();
      })
      .catch(function () { if (M === mine) { M.issues = { state: 'off', list: [] }; paintIssues(); } });
  }
  function lockedIssues() {
    return (M.issues && M.issues.state === 'ready' ? M.issues.list : []).filter(function (x) { return x && (x.sent || x.released); });
  }
  function issuesSentence(list) {
    var names = list.map(function (x) { return x.name || 'an issue'; });
    var nm = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    var anySent = list.some(function (x) { return x.sent; });
    return anySent
      ? 'This article is in ' + nm + ', already sent. Saving changes its web page now; the email readers got stays as it was.'
      : 'This article is in ' + nm + ', already released. Saving changes its web page now; the email file keeps the old version until the issue is unlocked on Compile and compiled again.';
  }
  function paintIssues() {
    if (!M) return;
    loadIssues();
    var list = lockedIssues();
    var box = oq('[data-a2-ask]');   // v1.0.35: beside the form root, with the rail
    if (!box) return;
    if (M.remAsk) {   // v1.0.54 — the caption reminder's question (HC-P-A6-6)
      var rl = remindersLeft();
      if (!rl.length) M.remAsk = false;
      else {
        var rh = '<p class="asf2-ask-t">' + esc(rl.length === 1 ? rl[0].text.replace(/^Caption for g/, 'G') + ' has no caption.' : rl.length + ' gallery photos have no caption.') +
          ' A photo essay reads best with a caption on every photo.</p>' +
          '<div class="asf2-ask-b"><button type="button" class="asf2-askbtn" data-a2-act="rem-fix">Add captions</button>' +
          '<button type="button" class="asf2-askcancel" data-a2-act="rem-save">Save anyway</button></div>';
        if (box.innerHTML !== rh) box.innerHTML = rh;
        box.hidden = false;
        return;
      }
    }
    var show = !!(M.issueAsk && list.length);
    var h = show ? '<p class="asf2-ask-t">' + esc(issuesSentence(list)) + '</p>' +
      '<div class="asf2-ask-b"><button type="button" class="asf2-askbtn" data-a2-act="ask-save">Save anyway</button>' +
      '<button type="button" class="asf2-askcancel" data-a2-act="ask-cancel">cancel</button></div>' : '';
    if (box.innerHTML !== h) box.innerHTML = h;
    box.hidden = !show;
  }

  function remindersLeft() { return checks().filter(function (x) { return x.remind && !x.ok; }); }   // v1.0.54

  /* ── The finish bar's Save, Cancel changes and change count (was the top bar) ── */
  function renderBar() {
    paintIssues();   // v1.0.17
    pvSchedule();    // v1.0.21
    renderRail();    // v1.0.35: Save, Cancel changes and the change count are on the gold rail
  }

  // v1.0.14 — the call-to-action chapter.
  function hasCta(o) { return CTA_KEYS.some(function (k) { return !!String((o && o[k]) || '').trim(); }); }
  function renderCta() {
    var sw = q('[data-a2-act="cta"]'), box = q('[data-a2-ctabox]'), cx = q('[data-a2-act="cta-cancel"]');
    if (!sw || !box) return;
    sw.checked = !!M.ctaOn;
    var ch = !!M.ctaOn !== !!M.ctaBase;
    var w = q('[data-a2-ctasw]'); if (w) w.classList.toggle('is-changed', ch);
    q('[data-a2-ch="cta"]').classList.toggle('is-shut', !M.ctaOn);   // v1.0.66: off is one line
    if (cx) cx.hidden = !ch;
    box.hidden = !M.ctaOn;
  }
  function setCta(on) {
    M.ctaOn = !!on;
    if (!on) CTA_KEYS.forEach(function (k) { if (String(A()[k] || '')) setField(k, ''); });
    renderCta(); renderTicks(); renderBar();
    if (on) { var f = q('[data-a2-f="ctaButton"]'); if (f) f.focus(); }
  }
  function cancelCta() {
    CTA_KEYS.forEach(function (k) { if (!B.fieldsEqual(A()[k], M.base[k])) revertKey(k); });
    M.ctaOn = M.ctaBase;
    renderCta(); renderTicks(); renderBar();
  }

  // v1.0.14 — boxes grow with their text; nothing scrolls inside a box.
  function grow(el) {
    if (!el || el.tagName !== 'TEXTAREA') return;
    el.style.height = 'auto';
    el.style.height = (el.scrollHeight + 4) + 'px';
  }
  function growAll() { qa('textarea.asf2-grow').forEach(grow); }

  // v1.0.14 — a what's-left item takes you to its field.
  function jumpTo(target) {
    var m = /^(f|alt|ch):(.+)$/.exec(target || '');
    if (!m) return;
    var el = null, focus = null;
    if (m[1] === 'alt' || (m[1] === 'ch' && m[2] === 'pictures')) {
      if (trayShut()) openTray(true);
    }
    if (m[1] === 'f') {
      if (m[2] === 'bodyHtml') { el = q('[data-a2-body]'); focus = trixEl(); }
      else {
        el = q('[data-a2-f="' + m[2] + '"]');
        if (m[2] === 'noByline') el = q('[data-a2-ch="byline"]');
        focus = el;
      }
    } else if (m[1] === 'alt') {
      if (!M.altOpen[m[2]]) { M.altOpen[m[2]] = true; B.render(); }   // v1.0.39 the alt box opens first
      el = q('[data-a2-img-f="' + m[2] + ':alt"]'); focus = el;
    } else {
      el = q('[data-a2-ch="' + m[2] + '"]');
    }
    if (!el) el = q('[data-a2-ch="' + (m[1] === 'alt' ? 'pictures' : 'words') + '"]');
    if (!el) return;
    var box = el.closest('.asf2-row,.asf2-f') || el.closest('.ix-field') || el;   // v1.0.16 rows
    if (box.scrollIntoView) box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    box.classList.remove('asf2-flash'); void box.offsetWidth; box.classList.add('asf2-flash');
    if (focus && focus.focus) setTimeout(function () { try { focus.focus({ preventScroll: true }); } catch (e) { focus.focus(); } }, 350);
  }

  /* ── Main / OG previews and the Images column ── */
  function trayShut() {
    var pc = placedCount();
    var u = pc.unused;
    // Ruled 24 Sept: Images reopens whenever a photo becomes unused,
    // even if the operator had collapsed it.
    if (M.lastUnused !== null && u > M.lastUnused) M.trayPref = null;
    M.lastUnused = u;
    return false;   // v1.0.16: Pictures never fold away; the alt boxes always show (Jeff, 28 Nov)
  }

  function imgFill(url, w, h) {   // v1.0.62: trimmed to the faces
    return url ? '<img class="asf2-imgfill" src="' + esc(window.IxUc && IxUc.faces ? IxUc.faces(url, w, h) : thumbUrl(url)) + '" alt="" loading="lazy">' : '';
  }



  // v1.0.41 — the Pictures tools, in the Section 4 head row.
  function picToolsHTML() {
    var up = S.upload || {};
    return '<button type="button" class="ix-btn ix-btn--secondary" data-a2-act="lib">+ Add from library</button>' +
      '<button type="button" class="ix-btn ix-ai-btn" data-asf-action="generate-main">Generate image</button>' +
      '<button type="button" class="ix-btn ix-btn--secondary" data-a2-act="upload-help" data-a2-target="tray"' + (up.busy ? ' disabled' : '') + '>' + (up.busy ? 'Uploading\u2026' : 'Upload') + '</button>' +
      (up.busy ? '<button type="button" class="ix-revert" data-asf-action="upload-cancel">cancel</button>' : '') +
      (compareOn() ? '<button type="button" class="ix-btn ix-btn--secondary" data-a2-act="compare-grab" title="Box a photo on the printed page, then find its source or generate a similar one">Grab from print</button>' : '') +   // v1.0.51
      pcapBtnHTML();   // v1.0.63
  }
  /* v1.0.63 — the captions printed beside the photos (ix-print-captions). */
  function pcapOn() { return !!(M && S.printSource && S.printSource.pdfUrl && window.IxPrintCaptions && trayIds().length); }
  function pcapBtnHTML() {
    if (!pcapOn()) return '';
    var no = IxPrintCaptions.why(), b = M.pcap.busy;
    return '<button type="button" class="ix-btn ix-ai-btn" data-a2-act="cap-print"' + (no || b ? ' disabled' : '') + ' title="' +
      esc(no ? 'Not available: ' + no : 'Reads this article\u2019s printed page and fills the empty captions. Captions already here are not replaced.') + '">' +
      (b ? 'Reading the page\u2026' : M.pcap.err ? 'Try the page again' : 'Read captions from print') + '</button>';
  }
  function pcapRead() {
    if (!pcapOn() || M.pcap.busy) return;
    var mine = M, idx = mediaIndex();
    var photos = trayIds().map(function (id) { return { id: id, url: (idx[id] || {}).url || '' }; });
    M.pcap = { busy: true, err: '', done: null }; B.render();
    IxPrintCaptions.read({ source: S.printSource, alsoPages: S.draft && S.draft.pages, title: A().name || S.printSource.printTitle || '', photos: photos }).then(function (r) {
      if (M !== mine) return;
      var d = { filled: [], same: 0, diff: [], none: 0, unsure: r.unsure || {} }, tray = trayIds();
      photos.forEach(function (p) {
        if (tray.indexOf(p.id) < 0 || !M.imgText[p.id]) return;
        var w = r.captions[p.id], now = String(M.imgText[p.id].caption || '').trim();
        if (!w) { d.none++; if (!now) d['no_' + p.id] = true; }
        else if (!now) { pcapPut(p.id, w); d.filled.push(p.id); }
        else if (IxPrintCaptions.same(now, w)) d.same++;
        else d.diff.push({ id: p.id, w: w });
      });
      M.pcap = { busy: false, err: '', done: d }; B.render();
    }).catch(function (e) {
      if (M !== mine) return;
      M.pcap = { busy: false, err: (e && e.message) || String(e), done: null }; B.render();
    });
  }
  /* v1.0.64 — the same read, on the card whose caption is empty. */
  function pcapCardHTML(id, tx) {
    if (!pcapOn()) return '';
    var p = M.pcap, d = p.done;
    if (String(tx.caption || '').trim()) {
      return d && d.unsure[id] && M.capPrint[id] === tx.caption ? '<p class="asf2-pcapc" role="status">Read off the page\u2019s picture: check the spelling.</p>' : '';
    }
    var no = IxPrintCaptions.why();
    var b = function (t) { return '<button type="button" class="ix-btn ix-ai-btn asf2-pcapc-btn" data-a2-act="cap-print"' + (no ? ' disabled' : '') + ' title="Reads this article\u2019s printed page and fills every empty caption. Captions already here are not replaced.">' + t + '</button>'; };
    if (no) return b('Read it from print') + '<p class="asf2-pcapc is-bad">Not available: ' + esc(no) + '.</p>';
    if (p.busy) return '<p class="asf2-pcapc" role="status">Reading the printed page\u2026</p>';
    if (p.err) return '<p class="asf2-pcapc is-bad" role="alert">The printed page was not read: ' + esc(p.err) + '.</p>' + b('Try again');
    if (d && d['no_' + id]) return '<p class="asf2-pcapc" role="status">Nothing printed for this photo was found.</p>' + b('Read the page again');
    return b('Read it from print');
  }
  function pcapPut(id, w) { M.capPrint[id] = w; delete M.capAi[id]; setImgText(id + ':caption', w); }
  function pcapUse(id) {
    var d = M.pcap.done, x = d && d.diff.filter(function (y) { return y.id === id; })[0]; if (!x) return;
    pcapPut(id, x.w); d.diff = d.diff.filter(function (y) { return y.id !== id; }); d.filled.push(id); B.render();
  }
  function pcapNoteHTML() {
    var p = M.pcap; if (!p || p.busy) return '';
    if (p.err) return '<div class="asf2-pcap is-bad" role="alert"><p>The printed page was not read: ' + esc(p.err) + '. Nothing changed.</p></div>';
    var d = p.done; if (!d) return '';
    var tray = trayIds(), no = function (id) { return tray.indexOf(id) + 1; }, bits = [];
    var fl = d.filled.filter(function (id) { return no(id) > 0; });
    bits.push(fl.length ? 'filled ' + fl.length + ' caption' + (fl.length === 1 ? '' : 's') + ' (photo ' + fl.map(no).sort(function (a, b) { return a - b; }).join(', ') + ')' : 'nothing to fill');
    if (d.same) bits.push(d.same + ' already match' + (d.same === 1 ? 'es' : ''));
    if (d.none) bits.push(d.none + ' with no caption found in print');
    return '<div class="asf2-pcap" role="status"><p>From the printed page: ' + bits.join(' \u00b7 ') + '.' + (fl.length ? ' Check the new words, then Save.' : '') + '</p>' +
      d.diff.filter(function (x) { return no(x.id) > 0; }).map(function (x) {
        return '<p>Photo ' + no(x.id) + ' says \u201c' + esc((M.imgText[x.id] || {}).caption) + '\u201d here and \u201c' + esc(x.w) + '\u201d in print. ' +
          '<button type="button" class="ix-revert" data-a2-act="cap-print-use" data-v="' + esc(x.id) + '">Use the printed words</button></p>';
      }).join('') + '</div>';
  }
  function renderLeadAndTray() {
    var tools = q('[data-a2-pictools]');
    if (tools) { var th = picToolsHTML(); if (tools.__ixh !== th) { tools.innerHTML = th; tools.__ixh = th; } }   // compare with the last string written (B1 §3.2)
    var tray = q('[data-a2-traycol]');   // v1.0.38: no Main / OG slots above the row
    if (!tray) return;
    var idx = mediaIndex();
    var ids = trayIds();
    ids.forEach(function (id) { ensureImgText(id, idx[id]); });
    setTimeout(runAltQueue, 0);   // v1.0.39 alt text for photos without it

    var panelHtml = (S.inlinePicker && S.inlinePicker.open) ? B.renderInlinePicker()
      : (S.rawTextOpen && S.sourceBodyOriginal) ? B.renderRawSourcePanel()
      : (S.sourceMetaOpen && S.sourceMetadata) ? B.renderSourceMetaPanel()
      : null;
    // v1.0.14 — raw text, source metadata, print and the body photo picker open beside the body (chapter 5).
    var side = q('[data-a2-side]'), bg = q('[data-a2-bodygrid]');
    if (side) {
      var sh = panelHtml === null ? '' : panelHtml;
      if (side.innerHTML !== sh) side.innerHTML = sh;
      side.hidden = panelHtml === null;
      if (bg) bg.classList.toggle('is-split', panelHtml !== null);
    }
    var shut = trayShut();
    var pc = placedCount();
    var html;
    if (shut) {
      html = '<button type="button" class="asf2-tray-line" data-a2-tray="open" aria-expanded="false">' + pc.total + (pc.total === 1 ? ' photo' : ' photos') + ', all placed \u00B7 <u>Show the photos</u></button>' + artPhotosNoteHTML();   // v1.0.31
    } else {
      html = trayOpenHTML(ids, idx, pc);
    }
    if (tray.innerHTML === html) return;
    // Keep the operator's place when a repaint lands mid-typing.
    var ae = document.activeElement, keep = null;
    if (ae && tray.contains(ae) && ae.hasAttribute('data-a2-img-f')) {
      keep = { k: ae.getAttribute('data-a2-img-f'), s: ae.selectionStart, e: ae.selectionEnd };
    }
    tray.innerHTML = html;
    qa('[data-a2-traycol] textarea.asf2-grow').forEach(grow);   // v1.0.41 the alt box shows all its words
    if (keep) {
      var el = tray.querySelector('[data-a2-img-f="' + keep.k + '"]');
      if (el) { el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (e) {} }
    }
  }

  /* ── v1.0.39 · alt text: written by AI for every photo without one, hidden on the card ── */
  function altLineHTML(id, tx, altCh) {
    var st = M.altAi[id], has = !!String(tx.alt || '').trim(), open = !!M.altOpen[id];
    var word = st === 'busy' ? 'Alt text \u00B7 writing\u2026'
      : st === 'fail' && !has ? 'Alt text \u00B7 could not be written'
      : 'Alt text';
    var line = '<div class="asf2-altline"><span>' + word + (st === 'done' && has ? ' ' + AI_BADGE : '') + '</span>' +
      (st === 'fail' && !has ? '<button type="button" class="ix-revert" data-a2-act="alt-retry" data-a2-img="' + esc(id) + '">try again</button>' : '') +
      (st !== 'busy' ? '<button type="button" class="ix-revert" data-a2-act="alt-view" data-a2-img="' + esc(id) + '">' + (open ? 'hide' : (has ? 'view' : 'write it')) + '</button>' : '') +
      (altCh ? '<button type="button" class="ix-revert" data-a2-revimg="' + esc(id) + ':alt">cancel</button>' : '') + '</div>';
    if (!open) return line;
    // v1.0.41 — the whole sentence shows: as wide as the card, grows down, never scrolls; one line of text (Enter blocked)
    return line + '<div class="ix-field asf2-altbox"><textarea rows="1" class="ix-picker-input asf2-grow asf2-line' + (altCh ? ' ix-picker-input--changed' : '') + '" data-a2-img-f="' + esc(id) + ':alt" placeholder="describe the photo" aria-label="Alt text">' + esc(tx.alt) + '</textarea></div>';
  }
  function altHeadline() { return A().name || ''; }
  var altQueueBusy = false;
  function runAltQueue() {
    if (!M || altQueueBusy) return;
    var pc = PC();
    if (!pc || !pc.altFor || !(window.TA_CONFIG && TA_CONFIG.anthropicProxy)) return;
    // v1.0.42 — an existing article: wait for its photos' saved caption and alt (the answer's render re-queues this).
    var ps = (M.artPhotos && M.artPhotos.state) || '';
    if (A().id && (ps === '' || ps === 'loading')) return;
    var idx = mediaIndex();
    var next = trayIds().filter(function (id) {
      var tx = M.imgText[id];
      return tx && !String(tx.alt || '').trim() && !M.altAi[id] && idx[id] && idx[id].url;
    })[0];
    if (!next) return;
    var seq = M.seq, rec = idx[next];
    M.altAi[next] = 'busy'; altQueueBusy = true;
    B.render();
    pc.altFor({ url: rec.url, headline: altHeadline(), caption: (M.imgText[next] && M.imgText[next].caption) || '' })
      .then(function (alt) {
        altQueueBusy = false;
        if (!M || M.seq !== seq) return;
        var tx = M.imgText[next];
        if (tx && !String(tx.alt || '').trim()) { tx.alt = alt; M.altAi[next] = 'done'; } else M.altAi[next] = 'done';
        B.render(); runAltQueue();
      })
      .catch(function (e) {
        altQueueBusy = false;
        if (!M || M.seq !== seq) return;
        M.altAi[next] = 'fail';
        B.log && B.log('alt text not written for ' + next + ': ' + ((e && e.message) || e));
        B.render(); runAltQueue();
      });
  }

  // v1.0.38 (A4) — the where-words the Data Worker gives a photo it cannot show.
  var WHERE_WORDS = { 'Main': 'Main', 'share image': 'OG', 'body': 'the body', 'gallery': 'the gallery', 'linked': 'linked to the article', 'inset source': 'an inset photo' };
  function missingCardHTML(x, n) {
    var where = (x.where || []).map(function (w) { return WHERE_WORDS[w] || w; });
    var inBody = (x.where || []).indexOf('body') > -1;
    return '<div class="asf2-tcard is-missing">' +
      '<div class="asf2-thead"><span class="asf2-tno is-grey">' + n + '</span><span class="asf2-tname">Photo ' + n + ' · can’t be shown</span></div>' +
      '<div class="asf2-tthumb asf2-tthumb--msg">The article uses this photo' + (where.length ? ' (' + esc(where.join(', ')) + ')' : '') + ', but ' + esc(String(x.why || 'it could not be read').replace(/\.$/, '')) + '.</div>' +
      '<p class="asf2-tmiss">' + (inBody ? 'Take it out of the body, or add the picture again with Upload.' : 'Choose another photo for its place, or add the picture again with Upload.') + ' Nothing is dropped without a word.</p>' +
      (inBody ? '<div class="asf2-tacts"><button type="button" class="asf2-tact" data-a2-jump="ch:body">Find it in the body</button></div>' : '') +
      '</div>';
  }

  function trayOpenHTML(ids, idx, pc) {
    var inl = inlineOrder(), gal = isPhotoEssay() ? (A().galleryMediaIds || []) : [];
    var og = effOg(), mainId = M.roles.main || '', miss = (M.artPhotos && M.artPhotos.missing) || [];
    var html = '<div class="asf2-group">' +
      '<div class="asf2-tray-head"><span class="asf2-tray-title">This article’s photos</span><span class="asf2-tray-sum">' + pc.total + ' · ' + pc.placed + ' placed' +
      (pc.unused ? ' · <span class="bad">' + pc.unused + ' unused</span>' : '') +
      (miss.length ? ' · ' + miss.length + ' can’t be shown' : '') + '</span>' +
      ((!isPhotoEssay() && !mainId && ids.length) ? '<span class="asf2-tray-ask">Choose a Main photo: press Make Main on its card.</span>' : '') +
      '</div>' + artPhotosNoteHTML() + pcapNoteHTML() +
      '<div class="asf2-tlist">';
    ids.forEach(function (id, i) {
      var rec = idx[id], tx = M.imgText[id];
      var isMain = !isPhotoEssay() && id === mainId, isOg = id === og, follows = isOg && !M.roles.og;
      var galPos = gal.indexOf(id);
      var stat = '';
      inl.forEach(function (x, j) { if (x === id) stat += '<span class="asf2-tag asf2-tag--inline">In body ' + (j + 1) + '</span>'; });
      if (galPos > -1) stat += '<span class="asf2-tag asf2-tag--inline">Gallery ' + (galPos + 1) + '</span>';
      var comp = compositeOf(id), srcOf = insetSources()[id], leaving = archiveLeaving(id), elsewhere = archiveElsewhere(id);   // v1.0.11
      if (comp) stat += '<span class="asf2-tag asf2-tag--inset">Inset photo</span>';
      if (srcOf) stat += '<span class="asf2-tag asf2-tag--ininset">In inset photo</span>';
      if (leaving) stat += '<span class="asf2-tag asf2-tag--arch">Will be archived</span>';
      if (elsewhere) stat += '<span class="asf2-tag asf2-tag--inline">Used elsewhere</span>';
      var unused = !isMain && !isOg && inl.indexOf(id) < 0 && galPos < 0 && !srcOf && !leaving && !elsewhere;
      if (unused) stat += '<span class="asf2-tag asf2-tag--unused">Unused</span>';
      if (isMain && (A().showPhotoCredits) && String(A().photographer || '').trim()) stat += '<span class="asf2-tag">Photo credit prints here</span>';
      var cropCh = cropsChanged(id), roleCh = roleMoved(id), newMain = isMain && !!M.composites[id] && mainChanged();
      var capCh = imgChanged(id, 'caption'), altCh = imgChanged(id, 'alt');
      var pm = printMatchOf(rec), low = pm && pm.conf < HC.printMatchCheckBelow;
      var match = pm ? '<div class="asf2-tmatch' + (low ? ' low' : '') + '" title="How closely this file matches the photo printed on that page">Print p.' + esc(pm.page) + ' · ' + pm.conf + '% match' + (low ? ' · check' : '') + '</div>' : '';
      var mainPill = '<button type="button" class="asf2-pill asf2-pill--main' + (isMain ? ' is-on' : '') + '" data-a2-role="main" data-a2-img="' + esc(id) + '" aria-pressed="' + isMain + '"' +
        (isPhotoEssay() ? ' disabled title="The hero follows the gallery"' : (isMain ? ' title="Main is a Must: choose another photo’s Make Main to move it"' : '')) + '>' +
        (isMain ? '★ Main' : 'Make Main') + '</button>';
      var ogPill = '<button type="button" class="asf2-pill asf2-pill--og' + (isOg ? (follows ? ' is-follow' : ' is-on') : '') + '" data-a2-role="og" data-a2-img="' + esc(id) + '" aria-pressed="' + isOg + '"' +
        (isOg && follows ? ' title="OG follows Main until you make another photo OG"' : (isOg ? ' title="Click to make OG follow Main again"' : '')) + '>' +
        (isOg ? (follows ? 'OG · follows Main' : 'OG · own choice') : 'Make OG') + '</button>';
      var capAiNow = !!(M.capAi[id] && capCh);   // v1.0.56 — AI words on the card, not saved yet
      html += '<div class="asf2-tcard' + (unused ? ' is-unused' : '') + ((cropCh || newMain || roleCh || capAiNow) ? ' is-pending' : '') + (capAiNow ? ' is-ai' : '') + (leaving ? ' is-leaving' : '') + '" data-a2-card="' + esc(id) + '">' +
        '<div class="asf2-thead" title="' + esc(rec.fn || '') + '"><span class="asf2-tno">' + (i + 1) + '</span>' +
          '<span class="asf2-tname">' + esc(photoName(id)) + (M.aiImages[id] ? ' ' + AI_BADGE : '') + '</span>' +
          (roleCh ? '<button type="button" class="ix-revert" data-a2-act="roles-cancel">cancel</button>' : '') +
          (cropCh ? '<button type="button" class="ix-revert" data-a2-revcrop="' + esc(id) + '">cancel crops</button>' : '') + '</div>' +
        '<button type="button" class="asf2-tthumb" data-a2-view="' + esc(id) + '" title="' + esc((rec.fn ? rec.fn + ' · ' : '') + 'Open full size') + '" aria-label="Open ' + esc(photoName(id, true)) + ' full size">' + imgFill(rec.url, 480, 300) + '</button>' +
        '<div class="asf2-pills">' + mainPill + ogPill + '</div>' +
        '<div class="asf2-tstat">' + stat + '</div>' +
        '<div class="ix-field"><div class="ix-field-label asf2-caplabel"><span>Caption</span>' +
          ((rec.captionFromPrint && !capCh) || (M.capPrint[id] && M.capPrint[id] === tx.caption) ? '<span class="asf2-tcap-src">from print</span>' : '') +
          capMarkHTML(id, capCh) +
          '<button type="button" class="ix-revert" data-a2-revimg="' + esc(id) + ':caption"' + (capCh ? '' : ' hidden') + '>cancel</button>' +
          capBtnHTML(id, tx) + '</div>' +   // v1.0.56 the caption ✦
          '<textarea rows="1" class="ix-picker-input asf2-grow asf2-line asf2-capbox' + (capCh ? ' ix-picker-input--changed' : '') + '" data-a2-img-f="' + esc(id) + ':caption" placeholder="' + (M.pcap.done && M.pcap.done['no_' + id] ? 'No caption in print' : 'No caption yet') + '" aria-label="Caption">' + esc(tx.caption) + '</textarea>' + pcapCardHTML(id, tx) + '</div>' +   // v1.0.41 grows, never cut off · v1.0.64
        altLineHTML(id, tx, altCh) +   // v1.0.39 alt text hidden, quietly viewable
        match + photoActsHTML(id, comp, ids) + '</div>';
    });
    miss.forEach(function (x, j) { html += missingCardHTML(x, ids.length + j + 1); });
    html += '</div><div class="asf2-tray-foot">' +   // v1.0.41: the tools moved to the Section 4 head row
      '<p class="asf2-note">Only this article\u2019s photos. Captions and alt text save to each MEDIA record. Unused photos are flagged, never blocked. ' +
        '<button type="button" class="ix-revert" data-a2-act="upload-about">About uploads</button></p></div></div>';
    return html;
  }

  /* ── v1.0.11 · the two photo actions under each card ── */
  function photoActsHTML(id, comp, ids) {
    var why = !PC() ? 'ix-photo-compose is not on this page'
      : M.photo.err ? 'Photo facts did not load: ' + M.photo.err
      : !M.photo.facts ? 'Loading the photo facts\u2026' : '';
    var cropT = why ? ' disabled title="' + esc(why) + '"' : '';
    var second;
    if (comp) {
      var ok = canRebuild(id);
      second = '<button type="button" class="asf2-tact" data-a2-photo="edit" data-a2-img="' + esc(id) + '"' +
        (why ? ' disabled title="' + esc(why) + '"' : (!ok ? ' disabled title="A photo it was made from is gone"' : '')) + '>Edit inset photo</button>';
    } else {
      var lone = ids.length < 2;
      second = '<button type="button" class="asf2-tact" data-a2-photo="inset" data-a2-img="' + esc(id) + '"' +
        (why ? ' disabled title="' + esc(why) + '"' : (lone ? ' disabled title="Add another photo to this article first"' : '')) + '>Add an inset to this photo</button>';   // v1.0.39 (Jeff, option A)
    }
    return '<div class="asf2-tacts"><button type="button" class="asf2-tact" data-a2-photo="crops" data-a2-img="' + esc(id) + '"' + cropT + '>Photo and crops</button>' + second   /* v1.0.40 */ + '</div>' +
      (comp && M.photo.facts && !canRebuild(id) ? '<p class="asf2-tnote">A photo it was made from is gone, so it can no longer be rebuilt.</p>' : '');
  }

  /* ── v1.0.11 · archiving the inset photo a rebuild replaced ── */
  function archiveSetupMissing() {
    var c = (B.cfg.tenant.cfg && B.cfg.tenant.cfg()) || {};
    var miss = [];
    if (!c.makeAttachFiles) miss.push('TA_CONFIG.makeAttachFiles');
    if (!(c.wfColl && c.wfColl.media)) miss.push('TA_CONFIG.wfColl.media');
    return miss;
  }
  function archiveLive() { var x = M.archive; return !!(x && x.newId && M.roles.main === x.newId); }
  function archiveWillRun() { var x = M.archive; return archiveLive() && !x.keep && !x.checking && !x.err && !x.usedBy.length; }
  function archiveLeaving(id) { return archiveWillRun() && M.archive.oldId === id; }
  function archiveElsewhere(id) { return archiveLive() && M.archive.oldId === id && !M.archive.checking && M.archive.usedBy.length > 0; }
  function archiveAccounted(id) { return archiveLeaving(id) || archiveElsewhere(id); }
  function startArchiveCheck(oldId, newId) {
    var x = M.archive = { oldId: oldId, newId: newId, keep: false, usedBy: [], checking: true, err: '' };
    var miss = archiveSetupMissing();
    if (miss.length) { x.checking = false; x.err = 'Scenario K is not set up on this page (' + miss.join(', ') + '), so the old inset photo stays Available.'; return; }
    if (inlineOrder().indexOf(oldId) > -1) x.usedBy.push('in this article\u2019s body');
    if ((A().galleryMediaIds || []).indexOf(oldId) > -1) x.usedBy.push('in this article\u2019s gallery');
    var seq = M.seq;
    PC().facts({ usage: [oldId], articleId: A().id || '', fresh: true, label: 'Where the old inset photo is used' }).then(function (f) {
      if (!M || M.seq !== seq || M.archive !== x) return;
      ((f.usage || {})[oldId] || []).forEach(function (u) {
        x.usedBy.push(u.as.join(' and ') + ' on \u201C' + (u.name || u.slug || u.articleId) + '\u201D');
      });
      x.checking = false;
      B.render();
    }).catch(function (e) {
      if (!M || M.seq !== seq || M.archive !== x) return;
      x.checking = false;
      x.err = 'Could not check where the old inset photo is used (' + ((e && e.message) || e) + '), so it stays Available.';
      B.render();
    });
  }
  function archiveLineHTML() {
    var x = M.archive;
    if (!archiveLive()) return '';
    if (x.checking) return '<span class="asf2-archmsg">Checking where the old inset photo is used\u2026</span>';
    if (x.err) return '<span class="asf2-archmsg is-kept">' + esc(x.err) + '</span>';
    if (x.usedBy.length) return '<span class="asf2-archmsg is-kept">The old inset photo stays Available. It is used ' + esc(x.usedBy.join('; ')) + '.</span>';
    if (x.keep) return '<span class="asf2-archmsg is-kept">The old inset photo stays Available. <button type="button" class="ix-revert" data-a2-arch="archive">archive it</button></span>';
    return '<span class="asf2-archmsg">The old inset photo will be archived. <button type="button" class="ix-revert" data-a2-arch="keep">keep it</button></span>';
  }

  /* ── v1.0.11 · opening the composer and the crop panel ── */
  function photoRec(id) {
    var idx = mediaIndex(), rec = idx[id] || {}, fi = factItem(id) || {};
    return { id: id, url: rec.url || fi.url || '', name: photoName(id), file: rec.fn || fi.name || '',   // v1.0.38
             alt: (M.imgText[id] && M.imgText[id].alt) || rec.alt || '',
             w: fi.width || (compositeOf(id) && compositeOf(id).output ? compositeOf(id).output.w : null),
             h: fi.height || (compositeOf(id) && compositeOf(id).output ? compositeOf(id).output.h : null) };
  }
  function roleWord(id) {
    var w = [];
    if (id === (A().mainImageMediaId || '')) w.push('Main');
    if (id === effOg()) w.push('OG');
    return w.join(' \u00B7 ');
  }
  function crumbText() { return 'Article \u00B7 ' + (A().name || 'untitled'); }
  function openCropsFor(id) {
    if (!PC() || !M.photo.facts) return;
    var ph = photoRec(id), seq = M.seq;
    var go = function (others) {
      if (!M || M.seq !== seq) return;
      var ids = trayIds(), at = ids.indexOf(id);
      PC().openCrops({
        photo: ph, recipe: recipe(id), title: ph.name, crumb: 'Photo and crops \u00B7 ' + crumbText(), sub: roleWord(id),   // v1.0.40
        shapes: shapes(), otherShareArticles: others,
        cleanup: window.IxPictureCleanup ? { open: function () { openCleanupFor(id); } } : null,   // v1.0.57 the Clean up tab
        // v1.0.41 — Main and OG are set on the cards only (Jeff, Test 2)
        nav: ids.length > 1 && at > -1 ? {
          label: 'Photo ' + (at + 1) + ' of ' + ids.length,
          prev: function () { openCropsFor(ids[(at - 1 + ids.length) % ids.length]); },
          next: function () { openCropsFor(ids[(at + 1) % ids.length]); }
        } : null,
        onUse: function (cr) {
          if (!M || M.seq !== seq) return;
          var r = clone(recipe(id)) || { v: 1 };
          if (cr) r.crops = cr; else delete r.crops;
          M.recCur[id] = (r.crops || r.composite) ? r : null;
          B.render();
        }
      });
    };
    PC().facts({ usage: [id], articleId: A().id || '', label: 'Where this photo is used' }).then(function (f) {
      var list = ((f.usage || {})[id] || []).filter(function (u) { return u.as.indexOf('share image') > -1; })
        .map(function (u) { return '\u201C' + (u.name || u.slug) + '\u201D'; });
      go(list);
    }).catch(function () { go([]); });
  }
  /* ── v1.0.57 · Clean up (board 4): a cleaned copy takes the original's place on this article ── */
  function openCleanupFor(id) {
    if (!window.IxPictureCleanup) { B.toast('ix-picture-cleanup is not on this page, so photos cannot be cleaned here.', 'error'); return; }
    var ph = photoRec(id), seq = M.seq;
    ph.caption = (M.imgText[id] && M.imgText[id].caption) || '';
    window.IxPictureCleanup.open({
      photo: { id: id, url: ph.url, name: ph.file || ph.name, alt: ph.alt, caption: ph.caption },
      title: ph.name, crumb: 'Photo and crops \u00B7 ' + crumbText(), articleId: A().id || '',
      onBack: function () { if (M && M.seq === seq) openCropsFor(id); },
      onCancel: function () {},
      onSaved: function (res) {
        if (!M || M.seq !== seq) return;
        B.registerSessionMedia({ mediaId: res.mediaId, name: res.name, imageUrl: res.url, originalFilename: res.name, caption: res.caption, altText: res.alt });
        var at = S.bundleImageIds.indexOf(id);
        if (S.bundleImageIds.indexOf(res.mediaId) < 0) S.bundleImageIds.splice(at > -1 ? at + 1 : S.bundleImageIds.length, 0, res.mediaId);
        M.recBase[res.mediaId] = clone(res.recipe); M.recCur[res.mediaId] = clone(res.recipe);
        M.imgBase[res.mediaId] = { caption: res.caption, alt: res.alt }; M.imgText[res.mediaId] = { caption: res.caption, alt: res.alt };
        if (M.photo.facts && M.photo.facts.items) M.photo.facts.items[res.mediaId] = { id: res.mediaId, found: true, name: res.name, url: res.url, width: res.w, height: res.h, recipe: clone(res.recipe) };
        var moved = [];
        if (!isPhotoEssay() && (M.roles.main || A().mainImageMediaId || '') === id) { M.roles.main = res.mediaId; moved.push('Main'); }
        if (M.roles.og === id) { M.roles.og = res.mediaId; moved.push('OG'); }
        if (isPhotoEssay()) {
          var gal = (A().galleryMediaIds || []).slice(), gi = gal.indexOf(id);
          if (gi > -1) { gal[gi] = res.mediaId; setField('galleryMediaIds', gal); moved.push('the gallery'); }
        }
        if (M.roles.og && M.roles.og === M.roles.main) M.roles.og = null;
        IDX = null;
        B.render();
        var inBody = inlineOrder().indexOf(id) > -1;
        B.toast('Cleaned copy saved to MEDIA' + (moved.length ? ' and set as ' + moved.join(' and ') : ', next to the original') + '. Press Save to put it on the article.' +
          (inBody ? ' The photo in the body still uses the original: take it out and put the copy in.' : ''), 'success');
      }
    });
  }
  function openComposerFor(id, mode) {
    if (!PC() || !M.photo.facts) return;
    var comp = mode === 'edit' ? compositeOf(id) : null;
    var baseId = comp ? comp.sources.base : id;
    var ids = trayIds().slice();
    if (comp && comp.sources.inset && ids.indexOf(comp.sources.inset) < 0) ids.push(comp.sources.inset);
    var choices = ids.filter(function (x) { return x !== baseId && x !== id; }).map(photoRec).filter(function (r) { return r.url; });
    var n = 1;
    trayIds().forEach(function (x) { if (compositeOf(x)) n++; });
    var seq = M.seq;
    PC().openComposer({
      mode: comp ? 'edit' : 'new', base: photoRec(baseId), choices: choices, recipe: comp ? recipe(id) : null,
      alt: comp ? photoRec(id).alt : '', caption: comp ? ((M.imgText[id] && M.imgText[id].caption) || '') : '',
      crumb: crumbText(), headline: A().name || '', articleId: A().id || '', facts: M.photo.facts, nextNumber: n,
      onSaved: function (res) {
        if (!M || M.seq !== seq) return;
        var oldMain = A().mainImageMediaId || '';
        B.registerSessionMedia({ mediaId: res.mediaId, name: res.name, imageUrl: res.url, originalFilename: res.name, caption: res.caption, altText: res.alt });
        if (S.bundleImageIds.indexOf(res.mediaId) < 0) S.bundleImageIds.push(res.mediaId);
        M.composites[res.mediaId] = true;
        M.recBase[res.mediaId] = clone(res.recipe); M.recCur[res.mediaId] = clone(res.recipe);
        M.imgBase[res.mediaId] = { caption: res.caption, alt: res.alt }; M.imgText[res.mediaId] = { caption: res.caption, alt: res.alt };
        M.photo.facts.items[res.mediaId] = { id: res.mediaId, found: true, name: res.name, url: res.url, width: res.w, height: res.h, recipe: clone(res.recipe) };
        if (!isPhotoEssay()) {
          if (M.roles.og === id) M.roles.og = res.mediaId;
          M.roles.main = res.mediaId;
          if (M.roles.og === M.roles.main) M.roles.og = null;
        }
        IDX = null;
        if (comp) startArchiveCheck(id, res.mediaId);
        else if (M.archive && M.archive.newId === oldMain) M.archive = null;
        B.render();
        B.toast('Inset photo saved to MEDIA and set as Main \u2014 press Save to put it on the article', 'success');
      }
    });
  }

  /* ── Body image popover: this article's images only ── */
  function renderPop() {
    var pop = q('[data-a2-pop]');
    if (!pop) return;
    var idx = mediaIndex(), inl = inlineOrder(), ids = trayIds();
    pop.innerHTML = '<div class="asf2-pop-head">This article\u2019s images<span>goes where the cursor is</span></div>' +
      (ids.length ? '<div class="asf2-pop-grid">' + ids.map(function (id) {
        var rec = idx[id], j = inl.indexOf(id);
        return '<button type="button" class="asf2-pop-item" data-a2-insert="' + esc(id) + '"><div>' + imgFill(rec.url, 280, 124) + '</div><span>' +
          (j > -1 ? 'in body ' + (j + 1) + ' \u00B7 ' : '') + esc(rec.fn || id) + '</span></button>';
      }).join('') + '</div>' : '') +
      '<div class="asf2-pop-foot"><span class="ix-chip-group">' + sizeChips() + '</span></div>' +
      '<div class="asf2-pop-foot"><span class="ix-chip-group">' + alignChips() + '</span></div>' +
      '<div class="asf2-pop-foot">Not here? <button type="button" class="ix-revert" data-asf-action="lib-open">Add from library</button></div>';
  }
  function sizeChips() {
    var cur = (S.inlinePicker && S.inlinePicker.imgSize) || 'large';
    return Object.keys(B.cfg.imgSizePct || {}).map(function (k) {
      return '<button type="button" class="ix-chip" data-a2-size="' + k + '" aria-pressed="' + (k === cur) + '">' + k + '</button>';
    }).join('');
  }
  function alignChips() {
    var size = (S.inlinePicker && S.inlinePicker.imgSize) || 'large';
    var cur = (S.inlinePicker && S.inlinePicker.imgAlign) || 'center';
    return Object.keys(B.cfg.imgAlignCss || {}).map(function (k) {
      return '<button type="button" class="ix-chip" data-a2-align="' + k + '" aria-pressed="' + (k === cur) + '"' + (size === 'full' ? ' disabled' : '') + '>' + k + '</button>';
    }).join('');
  }
  function setPop(open) {
    M.popOpen = !!open;
    var pop = q('[data-a2-pop]'), btn = q('[data-a2-act="imgpop"]');
    if (open) renderPop();
    if (pop) pop.hidden = !open;
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  /* ════════════════════════════════════════════════════════════
     BODY EDITOR (inline Trix; popout retired for Articles, 24 Sept)
     ════════════════════════════════════════════════════════════ */
  function bindTrix() {
    var t = trixEl();
    if (!t || t._a2Bound) return;
    t._a2Bound = true;
    t.addEventListener('trix-initialize', function () {
      if ((A().bodyHtml || '') === (M.base.bodyHtml || '')) M.trixBaseline = t.innerHTML;
      M.lastBodyFromTrix = A().bodyHtml || '';
    });
    t.addEventListener('trix-change', onTrixChange);
    t.addEventListener('trix-initialize', customizeToolbar);
    setTimeout(customizeToolbar, 0);
    // v1.0.36: the link box and the Button (ix-rte-link). Binds the toolbar's link button itself.
    if (window.IxRteLink) window.IxRteLink.attach(t, { toolbar: q('trix-toolbar.asf2-rtebar') });
    t.addEventListener('trix-focus', function () { M.trixTouched = true; });
    // The editor's own file drop would bypass MEDIA entirely.
    t.addEventListener('trix-file-accept', function (e) { e.preventDefault(); B.toast('Add photos through Images \u2014 Upload or Add from library', 'info'); });
  }

  function onTrixChange(e) {
    var html = e.target.innerHTML || '';
    var a = A();
    a.bodyHtml = (M.trixBaseline != null && html === M.trixBaseline) ? (M.base.bodyHtml || '') : toStoredHtml(html);   // v1.0.36
    M.lastBodyFromTrix = a.bodyHtml;
    reconcileBody();
    B.deriveDirtySections();
    syncFields();
    renderBar();
    paintBodyCount();
    var sig = inlineOrder().join('|');
    if (sig !== M.inlineSig) {
      M.inlineSig = sig;
      renderLeadAndTray();
      renderTicks();
      if (M.popOpen) renderPop();
    }
  }

  // AI, Undo headers and cancel change the body from outside the editor.
  function syncBodyFromState() {
    var t = trixEl();
    if (!t || !t.editor) return;
    var want = A().bodyHtml || '';
    if (M.lastBodyFromTrix === null || want === M.lastBodyFromTrix) return;
    M.lastBodyFromTrix = want;
    try { t.editor.loadHTML(toEditorHtml(want)); } catch (err) { B.warn('body reload failed', err); }   // v1.0.36
    // v1.0.32 — back to the saved body (Cancel changes): the editor's own form of it is the saved body.
    if (want === (M.base.bodyHtml || '')) M.trixBaseline = t.innerHTML;
  }

  function onMouseDown(e) {
    var b = e.target.closest && e.target.closest('[data-a2-act="imgpop"],[data-a2-act="upload-body"]');
    if (!b) return;
    e.preventDefault();          // keep the editor's selection alive
    var t = trixEl();
    if (t && t.editor) {
      try {
        var len = t.editor.getDocument().getLength();
        M.savedRange = M.trixTouched ? t.editor.getSelectedRange() : [Math.max(0, len - 1), Math.max(0, len - 1)];
      } catch (err) { M.savedRange = null; }
    }
  }

  /* ── Upload helper (v1.0.4) ───────────────────────────────── */
  var UPLOAD_HELP_KEY = 'inbx.asf.uploadHelp.hidden';
  function helpHidden() { try { return localStorage.getItem(UPLOAD_HELP_KEY) === '1'; } catch (e) { return false; } }
  function setHelpHidden(on) { try { if (on) localStorage.setItem(UPLOAD_HELP_KEY, '1'); else localStorage.removeItem(UPLOAD_HELP_KEY); } catch (e) {} }

  function startUpload(target, forceHelp) {
    if (S.upload && S.upload.busy) { B.toast('An upload is already running \u2014 wait for it or cancel it', 'info'); return; }
    if (!forceHelp && helpHidden()) { chooseFile(target); return; }
    openUploadHelp(target, false);
  }

  // Opens ta-asf's own file picker (its upload-rail action) from inside
  // the operator's click, so the browser allows the file dialog.
  function chooseFile(target) {
    if (target === 'body') uploadIntoBody();
    var trig = S.overlay && S.overlay.querySelector('[data-a2-upload-trigger]');
    if (!trig) {
      trig = document.createElement('button');
      trig.type = 'button';
      trig.hidden = true;
      trig.setAttribute('data-a2-upload-trigger', '');
      trig.setAttribute('data-asf-action', 'upload-rail');
      S.overlay.appendChild(trig);           // outside .asf2, so ta-asf handles it
    }
    trig.click();
  }

  function typeLabels() {
    var seen = {}, out = [];
    ((B.cfg.upload || {}).allowedMime || []).forEach(function (m) {
      var k = String(m).toLowerCase().replace(/^image\//, '');
      k = (k === 'jpeg' || k === 'jpg') ? 'JPG' : (k === 'svg+xml') ? 'SVG' : (k === 'heic' || k === 'heif') ? 'HEIC / HEIF' : k.toUpperCase();
      if (!seen[k]) { seen[k] = true; out.push(k); }
    });
    return out;
  }

  function openUploadHelp(target, infoOnly) {
    closeModal();
    var u = B.cfg.upload || {};
    var mb = u.maxBytes ? Math.round(u.maxBytes / 1048576) : null;
    var title = (B.cfg.tenant.titleSlug() || '').toUpperCase() || 'this title';
    var row = function (n, head, text) {
      return '<div class="ix-modal-row"><span class="ix-modal-row-icon">' + n + '</span>' +
        '<div class="ix-modal-row-info"><div class="ix-modal-row-title">' + head + '</div>' +
        '<div class="ix-modal-row-meta">' + text + '</div></div></div>';
    };
    var last = target === 'body'
      ? row('4', 'Placed in the body, at your cursor',
          'As soon as Scenario B confirms the MEDIA item, the photo goes where your cursor was, carrying that item\u2019s id. ' +
          'HEIC photos are shown converted to JPEG so every browser can display them. It also appears under Images.')
      : row('4', 'Added to this article\u2019s Images',
          'It shows under Images marked Unused until you make it Main or OG or place it in the body. ' +
          'Saving the article links it. If you never use it, it stays Available in the library for later.');
    var host = document.createElement('div');
    host.className = 'ix-overlay';
    host.setAttribute('data-a2-modal', '1');
    host.innerHTML =
      '<div class="ix-modal" role="dialog" aria-modal="true" aria-labelledby="a2-up-t">' +
        '<div class="ix-modal-bar"></div>' +
        '<div class="ix-modal-head"><div class="ix-modal-title-block">' +
          '<h2 class="ix-modal-title" id="a2-up-t">' + (target === 'body' ? 'Upload a photo into the body' : 'Upload a photo') + '</h2>' +
          '<div class="ix-modal-sub">what happens to your file</div>' +
        '</div></div>' +
        '<div class="ix-modal-body">' +
          row('1', 'Checked here first',
            esc(typeLabels().join(', ')) + (mb ? ' \u00B7 up to ' + mb + ' MB' : '') +
            '. Anything else is refused before it uploads, with a message saying why.') +
          row('2', 'Stored on Uploadcare',
            'Uploadcare is the image host. Your original is kept there as you sent it. The MEDIA item points at a web-ready copy of it: ' +
            'resized and compressed for the site, in whichever format each browser shows best (so HEIC shows too). Webflow also keeps its own copy.') +
          row('3', 'Filed as a MEDIA item by Scenario B',
            'Scenario B (the file handler) creates one MEDIA item: named after your file (prefixed IMG___), ' +
            'type Image, role Interior Image, status Available, belonging to ' + esc(title) + '. It takes a few seconds; you can cancel while it uploads.') +
          last +
        '</div>' +
        '<div class="ix-modal-footer">' +
          '<span class="ix-modal-footer-info"><label class="ix-switch"><input type="checkbox" data-a2m-hide' + (helpHidden() ? ' checked' : '') + '>' +
            '<span class="ix-switch-track"></span><span>Don\u2019t show this again on this computer</span></label></span>' +
          '<span class="ix-modal-footer-right">' +
            '<button type="button" class="ix-btn ix-btn--ghost" data-a2m="close">' + (infoOnly ? 'Close' : 'Cancel') + '</button>' +
            (infoOnly ? '' : '<button type="button" class="ix-btn ix-btn--primary" data-a2m="choose">Choose a file</button>') +
          '</span></div>' +
      '</div>';
    host.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-a2m-hide')) setHelpHidden(e.target.checked);
    });
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a2m]');
      if (!b && e.target !== host) return;
      var choose = b && b.getAttribute('data-a2m') === 'choose';
      closeModal();
      if (choose) chooseFile(target);
    });
    (S.overlay || document.body).appendChild(host);
    M.modalOpen = true;
    var f = host.querySelector('[data-a2m="choose"]') || host.querySelector('[data-a2m="close"]');
    if (f) f.focus();
  }

  // v1.10.0 "↑ Upload": ta-asf's file input with the inline-body target.
  // fireUpload inserts at the saved cursor, then Scenario B makes the
  // MEDIA row, which registerSessionMedia also adds to Images.
  function uploadIntoBody() {
    if (S.upload && S.upload.busy) return;          // ta-asf says so itself
    if (!S.inlinePicker) S.inlinePicker = {};
    S.inlinePicker.savedRange = M.savedRange;
    // ta-asf's upload-rail handler runs after this and clears the target;
    // mark the file input for the body once it has.
    setTimeout(function () {
      if (S.fileInput) S.fileInput.setAttribute('data-asf-upload-target', 'inline-body');
    }, 0);
  }

  function insertInline(id) {
    var rec = mediaIndex()[id];
    if (!rec || !rec.url) { B.toast('That image has no file to place', 'error'); return; }
    if (!S.inlinePicker) S.inlinePicker = {};
    S.inlinePicker.savedRange = M.savedRange;
    var ok = B.insertImageIntoBody({ imageUrl: rec.url, name: rec.fn, originalFilename: rec.fn, mediaId: id, role: rec.role || '' });
    setPop(false);
    if (ok) B.toast('Placed in the body', 'success');
  }

  /* ════════════════════════════════════════════════════════════
     EDITS
     ════════════════════════════════════════════════════════════ */
  function setField(k, v) {
    var a = A();
    if (k === '_type') { var prevK = S.articleType || 'standard'; B.handleTypeChange(v); if ((S.articleType || 'standard') !== prevK) keepForKind(prevK, S.articleType || 'standard'); syncFields(); renderKind(); return; }   // renders when accepted; v1.0.54 keeps aside
    if (k === 'customerId' && v === '__new__') {
      var sel = q('[data-a2-f="customerId"]');
      if (sel) sel.value = a.customerId || '';
      B.pickerOpenRef('customer');                                  // near matches, then + New customer
      return;
    }
    if (k === 'obligationId') { setObligation(v); return; }
    if (k === 'sponsorshipId') { M.spo.cur = v || ''; syncFields(); renderBar(); return; }   // v1.0.49
    if (BOOL_KEYS[k]) v = !!v;
    if (k === 'isPaid' && !v && M.obl.base && M.obl.cur === M.obl.base) {
      var box = q('[data-a2-f="isPaid"]');
      if (box) box.checked = true;               // nothing changes until the warning is answered
      openPaidOffWarning();
      return;
    }
    a[k] = v;
    if (k === 'isPaid') {
      M.obl.cur = v ? M.obl.base : '';
      if (v) loadObligations();
      M.spo.cur = v ? '' : M.spo.base;   // v1.0.49: a paid article is not part of a sponsorship
    }
    if (k === 'customerId') {
      M.obl.cur = (v && v === M.base.customerId && a.isPaid) ? M.obl.base : '';
      if (a.isPaid) loadObligations();
    }
    if (NAME_KEYS[k]) {
      var hit = optionsFor(NAME_LIST[k])
        .filter(function (o) { return o.value === v; })[0];
      a[NAME_KEYS[k]] = v ? (hit ? hit.label : '') : '';
    }
    if (k === 'sectionId') deriveLegacy();                     // v1.0.9
    if (S.aiFilled && S.aiFilled[k]) delete S.aiFilled[k];
    reconcileKey(k);
    B.deriveDirtySections();
    syncFields();
    renderByline();   // v1.0.26
    renderTicks();
    renderBar();
  }

  function revertKey(k) {
    var a = A();
    if (k === '_type') {
      var curK = S.articleType || 'standard';   // v1.0.54
      if (curK !== M.baseType) { B.handleTypeChange(M.baseType); keepForKind(curK, M.baseType); }
      a.photoEssay = M.base.photoEssay; a.videoArticle = M.base.videoArticle;
      reconcileKey('photoEssay'); reconcileKey('videoArticle');
      M.kindOpen = false; M.kindMenu = false;   // v1.0.14; v1.0.45
      B.render();
      return;
    }
    if (k === 'bodyHtml') {
      a.bodyHtml = M.base.bodyHtml || '';
      var st = B.aiAssistState(); st.bodyUndo = null;
      B.render();
      return;
    }
    if (k === '_main') { M.roles.main = M.baseRoles.main; if (M.roles.og === M.roles.main) M.roles.og = null; M.archive = null; B.render(); return; }
    if (k === '_og') { M.roles.og = M.baseRoles.og; B.render(); return; }
    if (k === 'obligationId') { M.obl.cur = M.obl.base; syncFields(); renderBar(); return; }
    if (k === 'sponsorshipId') { M.spo.cur = M.spo.base; syncFields(); renderBar(); return; }   // v1.0.49
    if (k === 'isPaid' || k === 'customerId') { M.obl.cur = M.obl.base; }
    a[k] = clone(M.base[k]);
    if (NAME_KEYS[k]) a[NAME_KEYS[k]] = M.base[NAME_KEYS[k]] || '';
    if (k === 'sectionId') {                                   // v1.0.9 — the Section's cancel puts all three back
      ['productId', 'productName', 'mnlsId', 'mnlsName'].forEach(function (x) { a[x] = clone(M.base[x]) || ''; });
      reconcileKey('productId'); reconcileKey('mnlsId');
    }
    if (S.aiFilled) delete S.aiFilled[k];
    if (S.textFilled) delete S.textFilled[k];
    reconcileKey(k);
    B.deriveDirtySections();
    syncFields();
    renderByline();   // v1.0.26
    renderTicks();
    renderBar();
    if (k === 'galleryMediaIds') B.render();
  }

  function cancelAll() {
    // v1.0.32 — a box that keeps the focus is never repainted, so take the focus out of the form first.
    var ae = document.activeElement, root = rootEl();
    if (ae && root && root.contains(ae) && ae.blur) { try { ae.blur(); } catch (e) {} }
    var a = A();
    FIELD_KEYS.forEach(function (k) { a[k] = clone(M.base[k]); });
    ['sectionName', 'productName', 'mnlsName', 'customerName'].forEach(function (k) { a[k] = M.base[k] || ''; });
    M.obl.cur = M.obl.base;
    S.articleType = M.baseType;
    a.bodyHtml = M.base.bodyHtml || '';
    M.roles = clone(M.baseRoles);
    M.imgText = clone(M.imgBase);
    M.recCur = clone(M.recBase);   // v1.0.11
    M.archive = null;
    S.rtpManualState = clone(S.originalManual || {});
    M.spManual = false; M.spCleared = false;   // v1.0.17
    S.aiFilled = {};
    var st = B.aiAssistState(); st.done = false; st.error = ''; st.bodyUndo = null;
    M.trayPref = null;
    M.kept = {}; M.remAsk = false; M.ra.k = null; M.ra.err = '';   // v1.0.54
    M.kindOpen = false; M.kindMenu = false;   // v1.0.14; v1.0.45
    M.ctaOn = M.ctaBase;  // v1.0.14
    if (M.by && !(M.base.cowriterName || M.base.cowriterTitle)) M.by.coOpen = false;   // v1.0.32
    B.render();
    B.toast(S.mode === 'create' ? 'Back to how this form opened' : 'Reverted to the saved version', 'info');
  }

  // v1.0.38 (A4) — the two pills on each card. Main is a Must, so it is only ever moved, never switched off.
  // OG follows Main (null) until another photo is made OG; clicking a lit "OG · own choice" follows Main again.
  function clickRole(role, id) {
    if (role === 'main') {
      if (isPhotoEssay() || M.roles.main === id) return;
      M.roles.main = id;
      if (M.roles.og === M.roles.main) M.roles.og = null;
    } else {
      if (M.roles.og === id) M.roles.og = null;
      else if (id === effOg()) return;
      else M.roles.og = (id === M.roles.main) ? null : id;
    }
    B.render();
  }
  // A card's role is different from how the form opened.
  function roleMoved(id) {
    var wasMain = id === (M.baseRoles.main || ''), wasOg = id === (M.baseRoles.og || M.baseRoles.main || '');
    var isMain = id === (M.roles.main || ''), isOg = id === effOg();
    var ownWas = id === (M.baseRoles.og || ''), ownNow = id === (M.roles.og || '');
    return wasMain !== isMain || wasOg !== isOg || ownWas !== ownNow;
  }
  function cancelRoles() {
    M.roles.main = M.baseRoles.main; M.roles.og = M.baseRoles.og; M.archive = null;
    B.render();
  }


  /* ── v1.0.38 · the library (IxMediaLibrary.open): every photo of the title, from the Data Worker ── */
  function openLibrary() {
    if (!(window.IxMediaLibrary && IxMediaLibrary.open)) { B.toast('The photo library (ix-media-library) is not on this page.', 'error'); return; }
    var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {};
    IxMediaLibrary.open({
      title: 'Add photos to this article',
      sub: (c.titleName || c.titleSlug || 'This title') + ' \u00B7 every photo of the title, newest first',
      multi: true, inUse: trayIds(),
      pickWord: function (n) { return n ? 'Add ' + n + ' to this article' : 'Add to this article'; },
      onPick: function (items) {
        var added = 0;
        items.forEach(function (it) {
          if (trayIds().indexOf(it.id) > -1) return;
          B.registerSessionMedia({ mediaId: it.id, name: it.name, imageUrl: it.url, originalFilename: it.name,
                                   caption: it.caption, altText: it.alt });
          // The photo's saved caption and alt text (from the Data Worker) are its opening values, not changes.
          if (!own(M.imgBase, it.id)) {
            M.imgBase[it.id] = { caption: it.caption || '', alt: it.alt || '' };
            M.imgText[it.id] = { caption: it.caption || '', alt: it.alt || '' };
          }
          if (!Array.isArray(S.bundleImageIds)) S.bundleImageIds = [];
          if (S.bundleImageIds.indexOf(it.id) === -1) S.bundleImageIds.push(it.id);
          if (!S.libAdded) S.libAdded = {};
          S.libAdded[it.id] = true;
          added++;
        });
        IDX = null;
        loadPhotoFacts(false);
        B.render();
        B.toast(added + (added === 1 ? ' photo' : ' photos') + ' added to this article', 'success');
      }
    });
  }

  function setImgText(key, v) {
    var p = key.split(':'), id = p[0], f = p[1];
    if (!M.imgText[id]) return;
    M.imgText[id][f] = v;
    var ch = imgChanged(id, f);
    var el = q('[data-a2-img-f="' + key + '"]');
    if (el) el.classList.toggle('ix-picker-input--changed', ch);
    var rv = q('[data-a2-revimg="' + key + '"]');
    if (rv) rv.hidden = !ch;
    if (f === 'alt') applyRoles();
    renderTicks();
    renderBar();
  }
  function revertImgText(key) {
    var p = key.split(':'), id = p[0], f = p[1];
    if (!M.imgText[id] || !M.imgBase[id]) return;
    var wasPrint = f === 'caption' && !!M.capPrint[id]; if (wasPrint) delete M.capPrint[id];   // v1.0.63
    if (f === 'caption' && M.capAi[id]) { delete M.capAi[id]; B.render(); }   // v1.0.56
    M.imgText[id][f] = M.imgBase[id][f];
    var el = q('[data-a2-img-f="' + key + '"]');
    if (el) el.value = M.imgText[id][f];
    setImgText(key, M.imgText[id][f]);
    if (wasPrint) B.render();
  }

  function toggleTick(id) {
    if (!S.rtpManualState) S.rtpManualState = {};
    S.rtpManualState[id] = !S.rtpManualState[id];
    if (id === 'sponsor-ok') { M.spManual = true; M.spCleared = false; }   // v1.0.17
    renderTicks();
    renderBar();
  }

  // v1.0.6 — "change" / "pick" on a preview: open Images, bring it into
  // view, and say what to do next.
  function guideToImages(role) {
    openTray(true);
    var col = q('[data-a2-traycol]');
    if (col && col.scrollIntoView) col.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    var n = trayIds().length, word = role === 'og' ? 'OG' : 'Main';
    if (isPhotoEssay() && role === 'main') {
      B.toast('In a Photo Essay the Main photo is the first gallery photo \u2014 reorder the gallery to change it', 'info');
    } else if (n > 1) {
      B.toast('Click ' + word + ' on the photo you want in Images', 'info');
    } else {
      B.toast('This article has one photo. Add another (Add from library or Upload), then click its ' + word + ' button', 'info');
      var add = q('[data-a2-pictools] [data-a2-act="lib"]');
      if (add) add.focus();
    }
  }

  function openTray(open) {
    M.trayPref = !!open;
    renderLeadAndTray();
    if (open && window.innerWidth <= 1180) {
      var tc = q('[data-a2-traycol]');
      if (tc && tc.scrollIntoView) tc.scrollIntoView({ block: 'nearest' });
    }
  }

  /* ════════════════════════════════════════════════════════════
     OBLIGATION — Paid + Customer (ruled 24 Sept)
     The OBLIGATION holds the reference to the article. Scenario G
     lists this customer's Open Article obligations (Title-Admin empty
     or this title) plus the one already linked to this article.
     Connect / create / unhook are pending until Save.
     ════════════════════════════════════════════════════════════ */
  function oblIds() {
    var oi = (B.cfg.tenant.cfg() || {}).optionIds || {};
    return { status: oi.obligationStatus || {}, type: oi.obligationType || {} };
  }
  function oblConfigMissing() {
    var o = oblIds(), miss = [];
    if (!o.type.article) miss.push('TA_CONFIG.optionIds.obligationType.article');
    ['open', 'assigned'].forEach(function (k) { if (!o.status[k]) miss.push('TA_CONFIG.optionIds.obligationStatus.' + k); });
    if (!B.cfg.tenant.makeStudio()) miss.push('TA_CONFIG.makeStudio');
    return miss;
  }
  function statusWord(hash) {
    var st = oblIds().status;
    for (var k in st) if (own(st, k) && st[k] === hash) return k;
    return '';
  }

  function loadObligations() {
    var a = A(), cust = a.customerId || '';
    if (!HC.paidLive || !a.isPaid || !cust) { syncFields(); renderBar(); return; }
    if (M.obl.loadedFor === cust || M.obl.loading) return;
    var miss = oblConfigMissing();
    if (miss.length) { M.obl.err = 'missing ' + miss.join(', '); M.obl.loadedFor = cust; syncFields(); return; }
    var o = oblIds();
    M.obl.loading = true; M.obl.err = '';
    syncFields();
    var seq = M.seq;
    postG({
      action: 'listObligations',
      customerId: cust,
      titleAdminId: B.cfg.tenant.taItemId(),
      articleItemId: a.id || '',
      obligationType: o.type.article,
      statusOpen: o.status.open,
      statusAssigned: o.status.assigned
    }).then(function (j) {
      if (!M || M.seq !== seq) return;
      M.obl.loading = false;
      M.obl.loadedFor = cust;
      if (!j || j.ok !== true || !Array.isArray(j.items)) {
        M.obl.list = [];
        M.obl.err = (j && j.error) || 'Scenario G did not return a list';
      } else {
        M.obl.list = j.items.filter(function (x) { return x && x.id; });
        var aid = A().id || '';
        if (!M.obl.baseKnown && aid && cust === (M.base.customerId || '')) {
          var linked = M.obl.list.filter(function (x) { return x.articleId === aid; })[0];
          M.obl.base = linked ? linked.id : '';
          if (M.obl.cur === '' && A().isPaid) M.obl.cur = M.obl.base;
          M.obl.baseKnown = true;
        }
      }
      syncFields(); renderBar();
    }).catch(function (err) {
      if (!M || M.seq !== seq) return;
      M.obl.loading = false; M.obl.loadedFor = cust; M.obl.list = [];
      M.obl.err = err && err.message ? err.message : 'request failed';
      syncFields();
    });
  }

  function syncObligationSelect(el) {
    var a = A();
    var dis = !HC.paidLive || !a.isPaid || !a.customerId || M.obl.loading || !!M.obl.err;
    var opts;
    if (!HC.paidLive || !a.isPaid) opts = [['', 'Only when paid']];
    else if (!a.customerId) opts = [['', 'Pick a customer first']];
    else if (M.obl.loading) opts = [['', 'Looking up obligations\u2026']];
    else if (M.obl.err) opts = [['', 'Could not load obligations \u2014 ' + M.obl.err]];
    else {
      opts = [['', '\u2014 none \u2014']];
      M.obl.list.forEach(function (x) {
        var w = statusWord(x.status);
        opts.push([x.id, (x.name || 'Unnamed obligation') + (w && w !== 'open' ? ' (' + w + ')' : '')]);   // v1.0.14: no ids
      });
      opts.push(['__new__', '+ New obligation']);
    }
    var html = opts.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('');
    if (el.innerHTML !== html) el.innerHTML = html;
    var v = dis ? '' : M.obl.cur;
    if (el.value !== v) el.value = v;
    el.disabled = dis;
    el.title = M.obl.err ? M.obl.err : '';
  }

  function setObligation(v) {
    M.obl.cur = v || '';
    syncFields();
    renderBar();
  }

  /* v1.0.49 — Part of a sponsorship: open Article obligations on this title from franchise sponsorship sales. */
  function spoPublisher() {
    var el = document.querySelector('#title-admin-id');
    return (el && el.getAttribute('data-pub')) || '';
  }
  function loadSponsorships() {
    if (!M || M.spo.loaded || M.spo.loading) return;
    var base = String((window.TA_CONFIG && window.TA_CONFIG.salesUrl) || '').replace(/\/+$/, ''), pub = spoPublisher(), ta = B.cfg.tenant.taItemId();
    if (!base || !pub || !ta) { M.spo.loaded = true; M.spo.err = !base ? 'TA_CONFIG.salesUrl is not set' : !pub ? 'this page has no publisher (#title-admin-id data-pub)' : 'no title'; syncFields(); return; }
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') { M.spo.loaded = true; M.spo.err = 'Memberstack is not on this page'; syncFields(); return; }
    M.spo.loading = true; syncFields();
    var seq = M.seq, aid = A().id || '';
    Promise.resolve(ms.getMemberCookie()).then(function (tok) {
      var h = { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' };
      var get = function (p) { return fetch(base + p, h).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-sales answered HTTP ' + r.status)); return j; }); }); };
      return Promise.all([get('/sales?publisher=' + encodeURIComponent(pub)), get('/obligations?kind=article&publisher=' + encodeURIComponent(pub) + '&title=' + encodeURIComponent(ta))]);
    }).then(function (res) {
      if (!M || M.seq !== seq) return;
      var sales = {};
      ((res[0] && res[0].sales) || []).forEach(function (x) { if (x && x.id && x.franchiseId) sales[x.id] = x; });
      var isArt = function (o) { return /^article/i.test(String(o.type || '')) || /^article/i.test(String(o.shape || '')); };   // HC-P-A5-6
      M.spo.list = ((res[1] && res[1].obligations) || []).filter(function (o) {
        return o && o.id && sales[o.salesId] && isArt(o) && (o.articleId ? o.articleId === aid : /open/i.test(String(o.status || '')));
      }).map(function (o) {
        var sl = sales[o.salesId];
        return { id: o.id, articleId: o.articleId || '', name: [o.customer || sl.customer || 'Sponsor', (sl.franchise || 'franchise') + ' sponsorship', o.dueMonth ? 'due ' + o.dueMonth : ''].filter(Boolean).join(' \u00b7 ') };
      });
      var linked = aid ? M.spo.list.filter(function (x) { return x.articleId === aid; })[0] : null;
      if (linked) { M.spo.base = linked.id; if (!M.spo.cur) M.spo.cur = linked.id; }
      M.spo.loading = false; M.spo.loaded = true;
      syncFields(); renderBar();
    }).catch(function (e) {
      if (!M || M.seq !== seq) return;
      M.spo.loading = false; M.spo.loaded = true; M.spo.err = (e && e.message) || 'could not be read';
      syncFields();
    });
  }
  function syncSponsorSelect(el) {
    var a = A(), opts, dis = !!a.isPaid || M.spo.loading || !!M.spo.err;
    if (a.isPaid) opts = [['', 'Not with a paid article']];
    else if (M.spo.loading || !M.spo.loaded) opts = [['', 'Looking up sponsorships\u2026']];
    else if (M.spo.err) opts = [['', 'Could not read sponsorships \u2014 ' + M.spo.err]];
    else if (!M.spo.list.length) opts = [['', '\u2014 no open sponsorship articles on this title \u2014']];
    else { opts = [['', '\u2014 not part of a sponsorship \u2014']]; M.spo.list.forEach(function (x) { opts.push([x.id, x.name]); }); }
    var html = opts.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('');
    if (el.innerHTML !== html) el.innerHTML = html;
    var v = dis ? '' : M.spo.cur;
    if (el.value !== v) el.value = v;
    el.disabled = dis;
    el.title = M.spo.err || '';
  }
  function spoName(id) { var x = M.spo.list.filter(function (o) { return o.id === id; })[0]; return x ? x.name : id; }
  /* Save: link the picked sponsorship obligation, unhook the old one. TOAST-TRUTH: each step confirmed. */
  function runSponsor(articleId) {
    var base = M.spo.base, cur = M.spo.cur;
    if (cur === base) return Promise.resolve({ ok: true, note: '' });
    var o = oblIds(), steps = [];
    if (base) steps.push(function () {
      return postG({ action: 'unlinkObligation', obligationId: base, articleItemId: articleId, statusOpen: o.status.open }).then(function (j) {
        var w = j && j.obligation;
        if (j.ok !== true || !w || w.id !== base || (w.articleId || '') !== '' || w.status !== o.status.open) throw new Error('unhook of ' + spoName(base) + ' not confirmed');
        return 'unhooked sponsorship ' + spoName(base);
      });
    });
    if (cur) steps.push(function () {
      return postG({ action: 'linkObligation', obligationId: cur, articleItemId: articleId, titleAdminId: B.cfg.tenant.taItemId(), statusAssigned: o.status.assigned }).then(function (j) {
        var w = j && j.obligation;
        if (j.ok !== true || !w || w.id !== cur || w.articleId !== articleId || w.status !== o.status.assigned) throw new Error('link to ' + spoName(cur) + ' not confirmed');
        return 'linked to sponsorship ' + spoName(cur);
      });
    });
    var notes = [];
    return steps.reduce(function (p, fn) { return p.then(function () { return fn().then(function (n) { notes.push(n); }); }); }, Promise.resolve())
      .then(function () { M.spo.base = M.spo.cur; return { ok: true, note: notes.join('; ') }; })
      .catch(function (err) { return { ok: false, note: notes.join('; '), error: err && err.message ? err.message : 'failed' }; });
  }
  function runLinks(articleId) {   // v1.0.49: the paid obligation, then the sponsorship
    return runObligation(articleId).then(function (r1) {
      if (!r1.ok) return r1;
      return runSponsor(articleId).then(function (r2) {
        return { ok: r2.ok, note: [r1.note, r2.note].filter(Boolean).join('; '), error: r2.error };
      });
    });
  }

  function oblName(id) {
    var x = M.obl.list.filter(function (o) { return o.id === id; })[0];
    return x ? (x.name || id) : id;
  }

  /* Paid off while linked: warn first (ruled 24 Sept). */
  function openPaidOffWarning() {
    closeModal();
    var host = document.createElement('div');
    host.className = 'ix-overlay';
    host.setAttribute('data-a2-modal', '1');
    host.innerHTML =
      '<div class="ix-modal" role="dialog" aria-modal="true" aria-labelledby="a2-paidoff-t">' +
        '<div class="ix-modal-bar"></div>' +
        '<div class="ix-modal-head"><div class="ix-modal-title-block">' +
          '<h2 class="ix-modal-title" id="a2-paidoff-t">Turn Paid off?</h2>' +
          '<div class="ix-modal-sub">this article is linked to an obligation</div>' +
        '</div></div>' +
        '<div class="ix-modal-body"><p>This article fulfils <b>' + esc(oblName(M.obl.base)) + '</b>. ' +
          'If you turn Paid off, Save will unhook the article and set that obligation back to Open, ' +
          'so it can be used by another article. Nothing changes until you press Save.</p></div>' +
        '<div class="ix-modal-footer"><span class="ix-modal-footer-right">' +
          '<button type="button" class="ix-btn ix-btn--ghost" data-a2m="keep">Keep paid</button>' +
          '<button type="button" class="ix-btn ix-btn--primary" data-a2m="off">Turn off</button>' +
        '</span></div>' +
      '</div>';
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a2m]');
      if (!b && e.target !== host) return;
      var off = b && b.getAttribute('data-a2m') === 'off';
      closeModal();
      if (off) {
        A().isPaid = false;
        M.obl.cur = '';
        reconcileKey('isPaid');
        B.deriveDirtySections();
        syncFields(); renderTicks(); renderBar();
      }
    });
    (S.overlay || document.body).appendChild(host);
    M.modalOpen = true;
    var f = host.querySelector('[data-a2m="keep"]');
    if (f) f.focus();
  }
  function closeModal() {
    if (!S || !S.overlay) return;
    Array.prototype.forEach.call(S.overlay.querySelectorAll('[data-a2-modal]'), function (n) { n.remove(); });
    if (M) M.modalOpen = false;
  }

  function postG(payload) {
    var url = B.cfg.tenant.makeStudio();
    payload.titleSlug = B.cfg.tenant.titleSlug();
    payload.taItemId = B.cfg.tenant.taItemId();
    payload.asfVersion = B.version;
    payload.moduleVersion = VERSION;
    B.log(payload.action + ' \u2192 Scenario G', payload);
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = JSON.parse(t); } catch (e) {}
          if (!r.ok) throw new Error('HTTP ' + r.status + ((j && j.error) ? ' \u00B7 ' + j.error : ''));
          if (!j) throw new Error('Scenario G returned no JSON for ' + payload.action);
          return j;
        });
      });
  }

  /* Run the pending obligation change for articleId. Resolves
     { ok, note } and never throws. TOAST-TRUTH: each step must come
     back with the record as written. */
  function runObligation(articleId) {
    var base = M.obl.base, cur = M.obl.cur;
    if (cur === base) return Promise.resolve({ ok: true, note: '' });
    var o = oblIds(), a = A();
    var steps = [];
    if (base) steps.push(function () {
      return postG({ action: 'unlinkObligation', obligationId: base, articleItemId: articleId, statusOpen: o.status.open })
        .then(function (j) {
          var w = j && j.obligation;
          if (j.ok !== true || !w || w.id !== base || (w.articleId || '') !== '' || w.status !== o.status.open)
            throw new Error('unhook of ' + oblName(base) + ' not confirmed');
          return 'unhooked ' + oblName(base) + ' (back to Open)';
        });
    });
    if (cur === '__new__') steps.push(function () {
      var name = (a.customerName || 'Customer') + ' \u2014 Article \u2014 ' + (a.name || 'Untitled');
      return postG({
        action: 'createObligation', name: name, customerId: a.customerId,
        titleAdminId: B.cfg.tenant.taItemId(), articleItemId: articleId,
        obligationType: o.type.article, statusAssigned: o.status.assigned
      }).then(function (j) {
        var w = j && j.obligation;
        if (j.ok !== true || !w || !w.id || w.articleId !== articleId || w.status !== o.status.assigned)
          throw new Error('new obligation not confirmed');
        M.obl.list.push({ id: w.id, name: w.name || name, status: w.status, articleId: articleId });
        M.obl.cur = w.id;
        return 'created obligation ' + (w.name || name);
      });
    });
    else if (cur) steps.push(function () {
      return postG({
        action: 'linkObligation', obligationId: cur, articleItemId: articleId,
        titleAdminId: B.cfg.tenant.taItemId(), statusAssigned: o.status.assigned
      }).then(function (j) {
        var w = j && j.obligation;
        if (j.ok !== true || !w || w.id !== cur || w.articleId !== articleId || w.status !== o.status.assigned)
          throw new Error('link to ' + oblName(cur) + ' not confirmed');
        return 'linked to ' + oblName(cur);
      });
    });
    var notes = [];
    return steps.reduce(function (p, fn) {
      return p.then(function () { return fn().then(function (n) { notes.push(n); }); });
    }, Promise.resolve()).then(function () {
      M.obl.base = M.obl.cur;
      return { ok: true, note: notes.join('; ') };
    }).catch(function (err) {
      B.warn('obligation step failed', err);
      return { ok: false, note: notes.join('; '), error: err && err.message ? err.message : 'failed' };
    });
  }

  /* ════════════════════════════════════════════════════════════
     EVENTS — ta-asf offers every overlay event here first
     ════════════════════════════════════════════════════════════ */
  function handle(type, e) {
    if (!B || !S || !M) return false;
    IDX = null;
    var t = e.target;
    if (type === 'keydown') {
      var key = e.key || '';
      if ((e.metaKey || e.ctrlKey) && (key === 's' || key === 'S')) {
        if (S.lib && S.lib.open) return false;
        e.preventDefault();
        save();
        return true;
      }
      if (key === 'Enter' && e.target && e.target.classList && e.target.classList.contains('asf2-line')) { e.preventDefault(); return true; }   // v1.0.21
      if (key === 'Escape' && M.modalOpen) {
        e.preventDefault(); e.stopPropagation();
        closeModal();
        return true;
      }
      if (key === 'Escape' && M.popOpen) {
        e.preventDefault(); e.stopPropagation();
        setPop(false);
        return true;
      }
      return false;
    }
    if (!t || !t.closest || !(t.closest('.asf2') || t.closest('[data-a2-railhost]'))) {   // v1.0.35: the rail is beside the root
      if (type === 'click' && M.popOpen) setPop(false);
      return false;
    }

    if (type === 'click') {
      var vw = t.closest('[data-a2-view]');   // v1.0.38 a card's photo opens the viewer
      if (vw && rootEl() && rootEl().contains(vw)) { openCropsFor(vw.getAttribute('data-a2-view')); return true; }   // v1.0.39 one screen
      var el = t.closest('[data-a2-act],[data-a2-revert],[data-a2-revimg],[data-a2-role],[data-a2-tray],[data-a2-tick],[data-a2-insert],[data-a2-size],[data-a2-align],[data-a2-photo],[data-a2-revcrop],[data-a2-arch],[data-a2-jump],[data-a2-kind-pick],[data-a2-pv-open],[data-a2-pv-s],[data-a2-pv-w],[data-a2-pv-d],[data-a2-by]');
      if (M.popOpen && !t.closest('[data-a2-pop]') && !(el && el.getAttribute('data-a2-act') === 'imgpop')) setPop(false);
      if (!el || el.disabled) return false;
      var act = el.getAttribute('data-a2-act');
      if (act === 'start-go') { if (startOn()) window.IxArticleStart.go(); return true; }   // v1.0.46
      if (act === 'compare' || act === 'compare-grab') { openCompare(act === 'compare-grab'); return true; }   // v1.0.51
      if (act === 'save') { save(); return true; }
      if (act === 'keep-draft') { if (B.keepDraft) B.keepDraft(); return true; }   // v1.0.53
      if (act === 'cancel-all') { cancelAll(); return true; }
      if (act === 'ask-save') { M.issueOk = true; M.issueAsk = false; paintIssues(); save(); return true; }   // v1.0.17
      if (act === 'ask-cancel') { M.issueAsk = false; paintIssues(); return true; }                         // v1.0.17
      if (act === 'rem-save') { M.remOk = true; M.remAsk = false; paintIssues(); save(); return true; }       // v1.0.54
      if (act === 'rem-fix') { var rl0 = remindersLeft()[0]; M.remAsk = false; paintIssues(); if (rl0) jumpTo(rl0.jump); return true; }   // v1.0.54
      if (act === 'readas-go') { readBodyAgain(); return true; }                                              // v1.0.54
      if (act === 'readas-cancel') { M.ra.k = null; M.ra.err = ''; renderReadAs(); return true; }             // v1.0.54
      if (act === 'pv-close') { pvClose(); return true; }                                     // v1.0.21
      if (el.hasAttribute('data-a2-pv-open')) { var so = el.getAttribute('data-a2-pv-open'); if (pvOn() && M.pv.surface === so) pvClose(); else pvOpen(so); return true; }
      if (el.hasAttribute('data-a2-pv-s')) { M.pv.surface = el.getAttribute('data-a2-pv-s'); pvPaint(); return true; }
      if (el.hasAttribute('data-a2-pv-w')) { M.pv.screen = el.getAttribute('data-a2-pv-w'); pvPaint(); return true; }
      if (el.hasAttribute('data-a2-pv-d')) { M.pv.designId = el.getAttribute('data-a2-pv-d'); clearTimeout(M.pv.timer); M.pv.sig = JSON.stringify(pvPayload()); pvPaintHead(); pvAsk(); return true; }
      if (el.hasAttribute('data-a2-by')) {                                                     // v1.0.26 the byline chapter
        var bya = el.getAttribute('data-a2-by'), byv = el.getAttribute('data-a2-v');
        if (bya === 'has' || bya === 'titles' || bya === 'biz' || bya === 'credit') { bySet(bya, byv); return true; }
        if (bya === 'rec') { byPickRecent(+byv); return true; }
        if (bya === 'co-add') { M.by.coOpen = true; renderByline(); var cin = q('[data-a2-f="cowriterName"]'); if (cin) cin.focus(); return true; }
        if (bya === 'co-remove') { M.by.coOpen = false; setField('cowriterName', ''); setField('cowriterTitle', ''); renderByline(); return true; }
        if (bya === 'w-cancel') { revertKey('writerName'); revertKey('writerTitle'); return true; }        // v1.0.66 one row, one cancel
        if (bya === 'co-cancel') { M.by.coOpen = false; revertKey('cowriterName'); revertKey('cowriterTitle'); renderByline(); return true; }
        if (bya === 'credit-cancel') { revertKey('showPhotoCredits'); revertKey('photographer'); return true; }
        return byFix(bya);
      }
      if (act === 'by-has') { bySet('has', el.checked ? '1' : '0'); return true; }              // v1.0.66
      if (act === 'cta') { setCta(el.checked); return true; }                                 // v1.0.14
      if (act === 'cta-cancel') { cancelCta(); return true; }                                 // v1.0.14
      if (act === 'left') { openLeft(); return true; }                                        // v1.0.14; v1.0.35 the rail's list
      if (act === 'jump') { jumpTo(el.getAttribute('data-v')); return true; }               // v1.0.35 what's left, on the rail
      if (act === 'tick') { toggleTick(el.getAttribute('data-v')); return true; }            // v1.0.35
      if (act === 'studio') { var sk = el.getAttribute('data-v'); if (aiLocked(sk)) aiSetLock(sk, false); openStudio(sk); return true; }          // v1.0.35 the AI studio
      if (act === 'cap-print') { pcapRead(); return true; }                                  // v1.0.63
      if (act === 'cap-print-use') { pcapUse(el.getAttribute('data-v')); return true; }      // v1.0.63
      if (act === 'cap-studio') { openCapStudio(el.getAttribute('data-v')); return true; }  // v1.0.56 the caption studio
      if (act === 'fit') { aiOneTap(el.getAttribute('data-v'), 'fit'); return true; }
      if (act === 'from-web') { aiOneTap('shortSummary', 'web'); return true; }
      if (act === 'headers') { if (B.aiAddHeaders) B.aiAddHeaders(); return true; }
      if (act === 'headers-undo') { if (B.aiUndoBody) B.aiUndoBody(); return true; }
      if (el.hasAttribute('data-a2-jump')) { jumpTo(el.getAttribute('data-a2-jump')); return true; }   // v1.0.14
      if (act === 'kind-menu') { M.kindMenu = !M.kindMenu; renderKind(); return true; }   // v1.0.45
      if (el.hasAttribute('data-a2-kind-pick')) {   // v1.0.14; v1.0.45 closes the menu, and the same kind is no change
        var pick = el.getAttribute('data-a2-kind-pick');
        M.kindMenu = false;
        if (pick !== (S.articleType || 'standard')) setField('_type', pick); else renderKind();
        return true;
      }
      if (act === 'imgpop') { setPop(!M.popOpen); return true; }
      if (act === 'lib') { openLibrary(); return true; }                                     // v1.0.38 the full-screen library
      if (act === 'roles-cancel') { cancelRoles(); return true; }                            // v1.0.38
      if (act === 'alt-view') { var av = el.getAttribute('data-a2-img'); M.altOpen[av] = !M.altOpen[av]; B.render(); return true; }   // v1.0.39
      if (act === 'alt-retry') { delete M.altAi[el.getAttribute('data-a2-img')]; runAltQueue(); return true; }                         // v1.0.39
      if (act === 'upload-body') { startUpload('body', false); return true; }
      if (act === 'upload-help') { startUpload('tray', false); return true; }
      if (act === 'upload-about') { openUploadHelp('tray', true); return true; }
      if (el.hasAttribute('data-a2-revert')) { revertKey(el.getAttribute('data-a2-revert')); return true; }
      if (el.hasAttribute('data-a2-revimg')) { revertImgText(el.getAttribute('data-a2-revimg')); return true; }
      if (el.hasAttribute('data-a2-photo')) {   // v1.0.11
        var pa = el.getAttribute('data-a2-photo'), pid = el.getAttribute('data-a2-img');
        if (pa === 'crops') openCropsFor(pid); else openComposerFor(pid, pa === 'edit' ? 'edit' : 'new');
        return true;
      }
      if (el.hasAttribute('data-a2-revcrop')) {
        var rid = el.getAttribute('data-a2-revcrop');
        M.recCur[rid] = clone(M.recBase[rid] || null);
        B.render();
        return true;
      }
      if (el.hasAttribute('data-a2-arch')) {
        if (M.archive) M.archive.keep = el.getAttribute('data-a2-arch') === 'keep';
        B.render();
        return true;
      }
      if (el.hasAttribute('data-a2-role')) { clickRole(el.getAttribute('data-a2-role'), el.getAttribute('data-a2-img')); return true; }
      if (el.hasAttribute('data-a2-for')) { guideToImages(el.getAttribute('data-a2-for')); return true; }
      if (el.hasAttribute('data-a2-tray')) { openTray(el.getAttribute('data-a2-tray') === 'open'); return true; }
      if (el.hasAttribute('data-a2-tick')) { toggleTick(el.getAttribute('data-a2-tick')); return true; }
      if (el.hasAttribute('data-a2-insert')) { insertInline(el.getAttribute('data-a2-insert')); return true; }
      if (el.hasAttribute('data-a2-size') || el.hasAttribute('data-a2-align')) {
        if (!S.inlinePicker) S.inlinePicker = {};
        if (el.hasAttribute('data-a2-size')) {
          S.inlinePicker.imgSize = el.getAttribute('data-a2-size');
          if (S.inlinePicker.imgSize === 'full') S.inlinePicker.imgAlign = 'center';
        } else {
          S.inlinePicker.imgAlign = el.getAttribute('data-a2-align');
        }
        renderPop();
        return true;
      }
      return false;
    }

    if (type === 'input') {
      if (t.hasAttribute('data-a2-img-f')) {
        if (t.tagName === 'TEXTAREA' && /[\r\n]/.test(t.value)) { var cq = t.selectionStart; t.value = t.value.replace(/\r?\n|\r/g, ' '); try { t.setSelectionRange(cq, cq); } catch (x) {} }   // v1.0.41
        var hk = t.getAttribute('data-a2-img-f');
        if (/:caption$/.test(hk) && M.capAi[hk.split(':')[0]]) { delete M.capAi[hk.split(':')[0]]; var hc = t.closest('.asf2-tcard'); if (hc) hc.classList.remove('is-ai'); }   // v1.0.56 a hand edit
        setImgText(hk, t.value); grow(t); return true;
      }
      if (t.hasAttribute('data-a2-f') && t.tagName !== 'SELECT' && t.type !== 'checkbox') {
        if (t.classList.contains('asf2-line') && /[\r\n]/.test(t.value)) {   // v1.0.21: a pasted line break becomes a space
          var cp = t.selectionStart; t.value = t.value.replace(/\r?\n|\r/g, ' '); try { t.setSelectionRange(cp, cp); } catch (x) {}
        }
        setField(t.getAttribute('data-a2-f'), t.value);
        grow(t);   // v1.0.14
        if (t.getAttribute('data-a2-f') === 'videoUrl') paintVideoCheck();   // v1.0.54
        return true;
      }
      return !!t.closest('trix-editor');
    }

    if (type === 'change') {
      if (t.hasAttribute('data-a2-readas-k')) { M.ra.k = t.value; M.ra.err = ''; renderReadAs(); return true; }        // v1.0.54
      if (t.hasAttribute('data-a2-readas-always')) { saveSectionReading(t.checked); return true; }                   // v1.0.54
      if (t.hasAttribute('data-a2-f')) {
        setField(t.getAttribute('data-a2-f'), t.type === 'checkbox' ? t.checked : t.value);
        return true;
      }
      return !!t.hasAttribute('data-a2-img-f');
    }

    if (type === 'focusout') {
      var f = t.getAttribute && t.getAttribute('data-a2-f');
      if (f && B.urlFields[f] && !t.readOnly) {
        var norm = B.normalizeUrl(t.value);
        if (norm !== t.value) { t.value = norm; setField(f, norm); }
        return true;
      }
      return !!f || !!(t.hasAttribute && t.hasAttribute('data-a2-img-f'));
    }
    return false;
  }


  /* ════════════════════════════════════════════════════════════
     v1.0.35 · THE AI STUDIO ON THE WORDS (ASF Rethink B1, Jeff's rulings 29 Nov)
       · The purple ✦ on each words row opens the studio (ix-ai-studio) for that field, with its limit.
       · Headline, subtitle and banner statement keep the words from print or the file: their ✦ is off until
         "Change … with AI" is pressed (HC-021 as re-read 29 Nov). A field that was empty when the form opened is open.
       · Web and Email teasers that are empty are written from the body without a click, once per open, never over
         words already there.
       · A change holding AI words carries a purple glow beside the gold edge; once saved, a small purple ✦ AI mark
         stays by the label until the words are edited by hand (ix-content /ai/marks).
       · Make it fit and Write from web teaser are one-tap tools; their result lands as a change with its cancel link.
     ════════════════════════════════════════════════════════════ */
  var AI_PRINT = { name: 1, subtitle: 1, bannerStatement: 1 };          // HC-P-B1-11 · the fields that keep their source words
  var AI_WORDS = ['name', 'subtitle', 'bannerStatement', 'teaser', 'shortSummary'];
  var AI_AUTO = ['teaser', 'shortSummary'];                              // written from the body when empty (Jeff, 29 Nov)
  function aiFold(v) { return window.IxAIStudio ? IxAIStudio.fold(v) : String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function aiReady() { return !!(window.IxAI && IxAI.write && window.IxAIStudio && IxAIStudio.open); }
  function aiWhyNot() {
    if (!window.IxAI || !IxAI.write) return 'ix-ai v1.5.0 is not on this page';
    if (!window.IxAIStudio) return 'ix-ai-studio is not on this page';
    if (!(window.TA_CONFIG && TA_CONFIG.anthropicProxy)) return 'TA_CONFIG.anthropicProxy is not set on this page';
    return '';
  }
  function aiTitleName() {
    var cfg = window.TA_CONFIG || {}, el = document.querySelector('[data-title-name]');
    var n = String(cfg.titleName || (el && el.getAttribute('data-title-name')) || A().titleName || A().titleAdminName || '').trim();
    var slug = String(cfg.titleSlug || (B.cfg.tenant && B.cfg.tenant.titleSlug ? B.cfg.tenant.titleSlug() : '') || '').trim();
    if (n && !(slug && n === slug) && !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(n)) return n;
    return slug ? slug.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ') : 'this title';
  }
  function aiTaId() { var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {}; return (B.cfg.tenant && B.cfg.tenant.taItemId) ? B.cfg.tenant.taItemId() : (c.taItemId || ''); }
  function aiLabel(k) { return formLabel(k, k); }
  function aiSpec(k) { var cs = counterSpec(k) || {}; return { max: cs.max || 0, min: cs.min || 0 }; }
  // the article's facts for the model (HC-P-B1-10: the body is cut at 12,000 characters)
  function aiFacts(skip) {
    var a = A(), lines = [];
    if (a.sectionName) lines.push('Section: ' + a.sectionName);
    AI_WORDS.forEach(function (k) { if (k === skip) return; var v = aiFold(a[k]); if (v) lines.push(aiLabel(k) + ' (as it stands now): ' + v); });
    if (!a.noByline && aiFold(a.writerName)) lines.push('Writer: ' + aiFold(a.writerName) + (aiFold(a.writerTitle) ? ', ' + aiFold(a.writerTitle) : ''));
    if (a.isPaid && a.customerName) lines.push('Sponsored by: ' + a.customerName);
    var body = bodyText(); if (body.length > HC.aiBodyCut) body = body.slice(0, HC.aiBodyCut) + ' [the rest of the body is not shown]';
    return lines.join('\n') + '\n\nBody:\n' + body;
  }
  function aiCfg() { return window.IxAIStudio ? IxAIStudio.config() : Promise.reject(new Error(aiWhyNot())); }
  // the title's standing instructions (ix-content), once per open; a failed read falls back to the platform defaults
  function aiStanding() {
    if (M.ai.standing) return Promise.resolve(M.ai.standing);
    var ta = aiTaId();
    if (!ta || !(window.TA_CONFIG && TA_CONFIG.contentUrl)) { M.ai.standing = {}; return Promise.resolve(M.ai.standing); }
    return IxAIStudio.standing.load(ta, 'article').then(function (o) { M.ai.standing = o || {}; return M.ai.standing; },
      function (e) { B.warn('standing instructions not read', e); M.ai.standingErr = (e && e.message) || String(e); M.ai.standing = {}; return M.ai.standing; });
  }
  function aiLocked(k) { return !!(AI_PRINT[k] && M.ai.lock && M.ai.lock[k]); }
  function aiOver(k) {
    var sp = aiSpec(k), n = aiFold(A()[k]).length;
    if (!n || !sp.max) return false;
    return n > sp.max || (sp.min && n < sp.min);
  }

  // ── the Tools column of each words row ──
  function paintAiTools() {
    var why = aiWhyNot();
    AI_WORDS.forEach(function (k) {
      var host = q('[data-a2-aitools="' + k + '"]');
      if (!host) return;
      var busy = M.ai.busy[k], locked = aiLocked(k), lab = aiLabel(k);
      // v1.0.66 — one ✦. Outlined while the words are the printed ones: pressing it is the "change with AI" step.
      var says = busy ? 'AI is writing' : why ? 'AI is not available: ' + why : (locked ? 'Change the ' : 'Write the ') + lab.toLowerCase() + ' with AI';
      var h = '<button type="button" class="ix-ai-icon asf2-ai-open' + (locked ? ' is-locked' : '') + (busy ? ' is-busy' : '') + '" data-a2-act="studio" data-v="' + k + '"' +
        (why || busy ? ' disabled' : '') + ' aria-label="' + esc(says) + '" title="' + esc(says) + '"></button>';
      if (host.innerHTML !== h) host.innerHTML = h;
      var more = q('[data-a2-aimore="' + k + '"]'), g = '', off = busy || why ? ' disabled' : '';
      if (!locked && aiOver(k)) g += '<button type="button" class="asf2-ailink" data-a2-act="fit" data-v="' + k + '"' + off + '>' + (busy === 'fit' ? 'Fitting\u2026' : '\u2726 Make it fit') + '</button>';
      if (k === 'shortSummary' && aiFold(A().teaser)) g += '<button type="button" class="asf2-ailink" data-a2-act="from-web" data-v="' + k + '"' + off + '>' + (busy === 'web' ? 'Writing\u2026' : '\u2726 From the web teaser') + '</button>';
      if (more && more.innerHTML !== g) more.innerHTML = g;
    });
  }
  // what the form holds that AI wrote: unsaved (glow) or saved and untouched since (mark)
  function aiUnsaved(k) { return !!(S.aiFilled && S.aiFilled[k] && own(S.dirtyFields || {}, k)); }
  function aiSavedMark(k) { var h = M.ai.saved[k]; return !!(h && window.IxAIStudio && IxAIStudio.hash(A()[k]) === h && aiFold(A()[k])); }
  function paintAiMarks() {
    AI_WORDS.forEach(function (k) {
      var row = q('[data-a2-row="' + k + '"]');
      if (row) row.classList.toggle('asf2-row--ai', aiUnsaved(k));
      var sp = q('[data-a2-aimark="' + k + '"]');
      if (sp) {
        var on = aiUnsaved(k) || aiSavedMark(k), h = on ? '<span class="asf2-aimark" title="' + (aiUnsaved(k) ? 'Written by AI, not saved yet: check it before you save' : 'Written by AI and saved. The mark goes when the words are edited by hand.') + '">AI</span>' : '';
        if (sp.innerHTML !== h) sp.innerHTML = h;
      }
    });
  }

  // ── after each paint: the locks, the saved marks, the teasers written from the body ──
  function aiAfterPatch() {
    if (!S.hydrated || S.hydrateFailed) return;
    if (!M.ai.lock) {
      M.ai.lock = {}; M.ai.lockAt = {};
      Object.keys(AI_PRINT).forEach(function (k) { M.ai.lock[k] = !!aiFold(A()[k]); M.ai.lockAt[k] = M.ai.lock[k]; });
    }
    var id = A().id || '';
    if (id && M.ai.savedFor !== id && window.IxAIStudio && window.TA_CONFIG && TA_CONFIG.contentUrl) {
      M.ai.savedFor = id;
      IxAIStudio.marks.load(id).then(function (o) { if (!M || A().id !== id) return; M.ai.saved = o || {}; paintAiMarks(); }, function (e) { B.warn('AI marks not read', e); });
    }
    clearTimeout(M.ai.autoT);
    M.ai.autoT = setTimeout(aiAutoTeasers, HC.aiAutoWaitMs);
    paintAiTools(); paintAiMarks(); paintHeaders();
  }
  function aiAutoTeasers() {
    if (!M || !S || !S.hydrated || aiWhyNot()) return;
    if (B.limitCheck && !B.limitCheck().ready) return;
    if (bodyText().length < HC.aiAutoMinBody) return;
    var keys = AI_AUTO.filter(function (k) { return !aiFold(A()[k]) && !M.ai.autoTried[k] && !M.ai.busy[k] && aiSpec(k).max; });
    if (!keys.length) return;
    keys.forEach(function (k) { M.ai.autoTried[k] = true; M.ai.busy[k] = 'auto'; });
    renderTicks(); paintAiTools();
    Promise.all([aiCfg(), aiStanding()]).then(function (r) {
      var cfg = r[0], st = r[1], fc = (cfg.fields && cfg.fields.article) || {};
      var fields = keys.map(function (k) { var sp = aiSpec(k), f = fc[k] || {};
        return { key: k, label: aiLabel(k), min: sp.min, max: sp.max, count: 1, prompt: 'This is ' + (f.job || aiLabel(k)) + ' Standing instruction for this title: ' + (st[k] || f.standing || '') }; });
      var prompt = IxAIStudio.prompt({ cfg: cfg, titleName: aiTitleName(), keys: keys, facts: aiFacts(null) });
      return IxAI.write({ fields: fields, prompt: prompt, ask: IxAIStudio.ask }, keys, '');
    }).then(function (out) {
      if (!M) return;
      keys.forEach(function (k) {
        M.ai.busy[k] = '';
        var t = aiFold((out[k] || [])[0]);
        if (t && !aiFold(A()[k])) aiPut(k, t);      // never over words typed meanwhile
      });
      aiRepaint();
    }).catch(function (e) {
      if (!M) return;
      keys.forEach(function (k) { M.ai.busy[k] = ''; });
      B.toast('The teasers were not written from the body: ' + ((e && e.message) || e) + '. Use the purple ✦ on each to try again.', 'error');
      aiRepaint();
    });
  }
  // AI words into a field: a change like any other (gold edge, cancel), marked as AI (purple glow)
  function aiPut(k, text) {
    var sp = aiSpec(k);
    if (sp.max && text.length > sp.max) { B.toast(aiLabel(k) + ' came back ' + (text.length - sp.max) + ' over its limit of ' + sp.max + ' and was not used.', 'error'); return false; }
    setField(k, text);
    if (!S.aiFilled) S.aiFilled = {};
    S.aiFilled[k] = true;
    var el = q('[data-a2-f="' + k + '"]');
    if (el && document.activeElement !== el) { el.value = text; grow(el); }
    return true;
  }
  function aiRepaint() { syncFields(); renderTicks(); renderBar(); paintAiTools(); paintAiMarks(); }

  // ── the studio ──
  function openStudio(k) {
    if (aiLocked(k) || M.ai.busy[k]) return;
    var why = aiWhyNot(); if (why) { B.toast('AI is not available: ' + why, 'error'); return; }
    var sp = aiSpec(k);
    if (!sp.max) { B.toast('The ' + aiLabel(k).toLowerCase() + '’s limit is not read yet; try again in a moment.', 'info'); return; }
    M.ai.busy[k] = 'studio'; paintAiTools();
    Promise.all([aiCfg(), aiStanding()]).then(function (r) {
      var cfg = r[0], st = r[1], f = ((cfg.fields && cfg.fields.article) || {})[k] || {}, ta = aiTaId(), title = aiTitleName();
      var def = f.standing || '';
      return IxAIStudio.open({
        field: { key: k, label: aiLabel(k), max: sp.max, min: sp.min, value: A()[k] || '' },
        context: [aiFold(A().name) || 'New article', title].join(' · '),
        titleName: title,
        long: k === 'teaser' || k === 'shortSummary',
        prompt: function (standingText) {
          return IxAIStudio.prompt({ cfg: cfg, type: 'article', key: k, titleName: title, standing: standingText, facts: aiFacts(k) }) +
            (aiFold(A()[k]) ? '\nThe ' + aiLabel(k).toLowerCase() + ' in the form now: “' + aiFold(A()[k]) + '” (the editor is looking for something better).\n' : '');
        },
        standing: { text: st[k] || def, isDefault: !st[k], defaultText: def,
          save: function (text) {
            if (!ta) return Promise.reject(new Error('this page has no TA_CONFIG.taItemId'));
            var t = aiFold(text), store = t && t !== def ? t : '';
            return IxAIStudio.standing.save(ta, 'article', k, store).then(function () {
              if (store) M.ai.standing[k] = store; else delete M.ai.standing[k];
              return { text: store || def, isDefault: !store };
            });
          } },
        useHint: 'Use puts it in the ' + aiLabel(k) + ' as a change. Save on the form writes it.'
      });
    }).then(function (res) {
      if (!M) return;
      M.ai.busy[k] = '';
      if (res && res.text != null) aiPut(k, aiFold(res.text));
      aiRepaint();
    }).catch(function (e) {
      if (!M) return;
      M.ai.busy[k] = ''; aiRepaint();
      B.toast('The AI studio did not open: ' + ((e && e.message) || e), 'error');
    });
  }
  // ── v1.0.56 · the caption studio (boards 1 and 2) ──
  function capField(id) { return /^[A-Za-z0-9]{1,36}$/.test(id) ? 'cap_' + id : ''; }   // the /ai/marks field for a photo's caption
  function capSavedMark(id) {
    var k = capField(id), h = k && M.ai.saved[k], t = (M.imgText[id] || {}).caption;
    return !!(h && window.IxAIStudio && aiFold(t) && IxAIStudio.hash(t) === h);
  }
  function capMarkHTML(id, capCh) {
    var un = !!(M.capAi[id] && capCh), sv = !capCh && capSavedMark(id);
    if (!un && !sv) return '';
    return '<span class="asf2-aimark" title="' + (un ? 'Written by AI, not saved yet: check it before you save' : 'Written by AI and saved. The mark goes when the caption is edited by hand.') + '">AI</span>';
  }
  function capBtnHTML(id, tx) {
    var why = aiWhyNot(), busy = !!M.ai.busy['cap:' + id], has = !!aiFold(tx && tx.caption);
    var dis = why || busy ? ' disabled' : '', tip = why ? 'AI is not available: ' + why : busy ? 'The studio is open' : (has ? 'Open the AI studio on this caption' : 'Write a caption with AI: the studio sees this photo and the article');
    return has
      ? '<button type="button" class="ix-ai-icon asf2-capai' + (busy ? ' is-busy' : '') + '" data-a2-act="cap-studio" data-v="' + esc(id) + '"' + dis + ' aria-label="Rewrite this caption with AI" title="' + esc(tip) + '"></button>'
      : '<button type="button" class="ix-btn ix-ai-btn asf2-capai asf2-capai--write' + (busy ? ' is-busy' : '') + '" data-a2-act="cap-studio" data-v="' + esc(id) + '"' + dis + ' title="' + esc(tip) + '">Write a caption</button>';
  }
  function capPicUrl(url) {   // the studio sends at most 1024 px; ask Uploadcare for that size when the address is a raw one
    var u = String(url || '');
    return /ucarecd(n\.com|\.net)\/[0-9a-f-]{36}\/$/i.test(u) ? u + '-/preview/1024x1024/-/format/jpeg/' : u;
  }
  function capFacts(id) {
    var rec = mediaIndex()[id] || {}, tx = M.imgText[id] || {}, lines = [];
    lines.push('Photo: ' + photoName(id, true));
    var where = photoWhere(id); if (where) lines.push('Where it runs in the article: ' + where);
    if (aiFold(tx.alt)) lines.push('Its alt text: ' + aiFold(tx.alt));
    if (rec.captionFromPrint) lines.push('Its caption came from the printed page.');
    return lines.join('\n');
  }
  function openCapStudio(id) {
    var bk = 'cap:' + id;
    if (!M.imgText[id] || M.ai.busy[bk]) return;
    var why = aiWhyNot(); if (why) { B.toast('AI is not available: ' + why, 'error'); return; }
    var rec = mediaIndex()[id] || {};
    if (!rec.url) { B.toast('This photo has no address yet, so the studio cannot see it.', 'error'); return; }
    M.ai.busy[bk] = 'studio'; B.render();
    Promise.all([aiCfg(), aiStanding()]).then(function (r) {
      var cfg = r[0], st = r[1], f = ((cfg.fields && cfg.fields.article) || {}).caption || {}, ta = aiTaId(), title = aiTitleName();
      var def = f.standing || '', cur = aiFold(M.imgText[id].caption);
      return IxAIStudio.open({
        field: { key: 'caption', label: f.label || 'Caption', max: Number(f.max) || 0, min: 0, value: M.imgText[id].caption || '' },
        context: [photoName(id, true), aiFold(A().name) || 'New article', title].join(' · '),
        titleName: title,
        picture: { url: capPicUrl(rec.url), note: 'The AI sees this photo, the headline and the body. It writes only what the article says or the photo plainly shows.' },
        prompt: function (standingText) {
          return IxAIStudio.prompt({ cfg: cfg, type: 'article', key: 'caption', titleName: title, standing: standingText, facts: aiFacts(null) }) +
            '\nTHE PHOTO (shown with this message)\n' + capFacts(id) + '\n' +
            (cur ? '\nThe caption on the card now: “' + cur + '” (the editor is looking for something better).\n' : '');
        },
        standing: { text: st.caption || def, isDefault: !st.caption, defaultText: def,
          save: function (text) {
            if (!ta) return Promise.reject(new Error('this page has no TA_CONFIG.taItemId'));
            var t = aiFold(text), store = t && t !== def ? t : '';
            return IxAIStudio.standing.save(ta, 'article', 'caption', store).then(function () {
              if (store) M.ai.standing.caption = store; else delete M.ai.standing.caption;
              return { text: store || def, isDefault: !store };
            });
          } },
        useHint: 'Use puts it in this photo’s caption as a change. Save on the form writes it to the photo.'
      });
    }).then(function (res) {
      if (!M) return;
      M.ai.busy[bk] = '';
      if (res && res.text != null && M.imgText[id]) {
        setImgText(id + ':caption', aiFold(res.text));
        M.capAi[id] = true;
      }
      B.render();
    }).catch(function (e) {
      if (!M) return;
      M.ai.busy[bk] = ''; B.render();
      B.toast('The AI studio did not open: ' + ((e && e.message) || e), 'error');
    });
  }

  // ── one-tap tools ──
  function aiOneTap(k, kind) {
    if (M.ai.busy[k] || aiLocked(k)) return;
    var why = aiWhyNot(); if (why) { B.toast('AI is not available: ' + why, 'error'); return; }
    var sp = aiSpec(k), cur = aiFold(A()[k]), web = aiFold(A().teaser);
    if (!sp.max) return;
    M.ai.busy[k] = kind; paintAiTools();
    Promise.all([aiCfg(), aiStanding()]).then(function (r) {
      var cfg = r[0], st = r[1], f = ((cfg.fields && cfg.fields.article) || {})[k] || {};
      var base = IxAIStudio.prompt({ cfg: cfg, type: 'article', key: k, titleName: aiTitleName(), standing: st[k] || f.standing || '', facts: aiFacts(k) });
      var extra = kind === 'fit'
        ? '\nThe ' + aiLabel(k).toLowerCase() + ' now (' + cur.length + ' characters): “' + cur + '”\nMake it fit its range. Keep its meaning, its facts and as much of its wording as the range allows.\n'
        : '\nThe web teaser: “' + web + '”\nWrite the email teaser from it: one complete thought, never cut off, built from the web teaser and the article.\n';
      return IxAI.write({ fields: [{ key: k, label: aiLabel(k), min: sp.min, max: sp.max, count: 1 }], prompt: base + extra, ask: IxAIStudio.ask }, [k], '');
    }).then(function (out) {
      if (!M) return;
      M.ai.busy[k] = '';
      var t = aiFold((out[k] || [])[0]);
      if (!t) throw new Error('nothing came back');
      if (aiPut(k, t)) B.toast(aiLabel(k) + (kind === 'fit' ? ' made to fit: ' : ' written: ') + t.length + ' characters. Check it; cancel puts the old words back.', 'success');
      aiRepaint();
    }).catch(function (e) {
      if (!M) return;
      M.ai.busy[k] = ''; aiRepaint();
      B.toast((kind === 'fit' ? 'Make it fit' : 'Write from web teaser') + ' did not work: ' + ((e && e.message) || e) + '. Nothing changed.', 'error');
    });
  }
  function aiSetLock(k, on) { if (!M.ai.lock) return; M.ai.lock[k] = !!on; paintAiTools(); renderTicks(); }

  // ── section headers: their own purple button on the Body (Jeff, 29 Nov) ──
  function paintHeaders() {
    var host = q('[data-a2-hdrs]');
    if (!host) return;
    var ok = !!(B.aiAddHeaders && B.aiAssistEligible && B.aiAssistEligible()), st = B.aiAssistState ? B.aiAssistState() : {};
    var hasBody = !!bodyText(), busy = !!(st.hdrBusy);
    var msg = busy ? 'Adding section headers…'
      : st.hdrError ? 'Not added: ' + st.hdrError
      : st.hdrRan ? (st.hdrAuthor ? 'None added: the article has its own headers.' : st.hdrIn ? 'Added ' + st.hdrIn + ' header' + (st.hdrIn === 1 ? '' : 's') + '.' : 'No headers were added.') : '';
    var h = '<button type="button" class="ix-ai-btn asf2-aibtn asf2-aibtn--hdr' + (busy ? ' is-busy' : '') + '" data-a2-act="headers"' + (!ok || !hasBody || busy ? ' disabled' : '') +
      ' title="' + esc(!ok ? 'Not available: ta-generate or ta-asf v1.12.23 is not on this page' : !hasBody ? 'Write the body first' : 'Adds section headers to the body; cancel body takes them out') + '">Add section headers</button>' +
      (st.bodyUndo != null && !busy ? '<button type="button" class="asf2-aibtn asf2-aibtn--quiet" data-a2-act="headers-undo">Undo headers</button>' : '') +
      (msg ? '<span class="asf2-hdr-msg">' + esc(msg) + '</span>' : '');
    if (host.innerHTML !== h) host.innerHTML = h;
  }

  // ── saved AI marks: prepared at Save, written once the save is verified ──
  function aiMarksForSave() {
    var set = [], clear = [];
    AI_WORDS.forEach(function (k) {
      if (!own(S.dirtyFields || {}, k)) return;
      if (S.aiFilled && S.aiFilled[k] && aiFold(A()[k])) set.push({ field: k, hash: IxAIStudio.hash(A()[k]) });
      else if (M.ai.saved[k]) clear.push(k);
    });
    trayIds().forEach(function (id) {   // v1.0.56 — captions written in the studio
      var ck = capField(id); if (!ck || !imgChanged(id, 'caption')) return;
      var t = (M.imgText[id] || {}).caption;
      if (M.capAi[id] && aiFold(t)) set.push({ field: ck, hash: IxAIStudio.hash(t) });
      else if (M.ai.saved[ck]) clear.push(ck);
    });
    return set.length || clear.length ? { set: set, clear: clear, taId: aiTaId() } : null;
  }
  window.addEventListener('inbx:asset-saved', function (e) {
    var d = (e && e.detail) || {}, p = PENDING_MARKS; PENDING_MARKS = null;
    if (!p || d.assetType !== 'article' || !d.itemId || !window.IxAIStudio) return;
    IxAIStudio.marks.save(d.itemId, p.taId, p.set, p.clear).then(null, function (err) {
      try { console.warn('[ta-asf-article] AI marks not written for ' + d.itemId, err); } catch (x) {}
    });
  });

  /* ════════════════════════════════════════════════════════════
     SAVE — one Save for everything (ruled 24 Sept, C1 rule: a
     multi-field record written through a Make scenario).
       1. captions / alt  → Scenario G updateMediaText (MEDIA)
       2. the article     → ta-asf commitSaveDraft (updateAsset or
                            createAsset), which verifies and toasts
     Step 2 does not run if step 1 is not confirmed.
     ════════════════════════════════════════════════════════════ */
  function save() {
    if (!B || S.saving || M.savingMedia) return;
    if (!S.hydrated) return;
    if (startOn()) return;   // v1.0.46: nothing to save on the start screen
    // v1.0.14 — Webflow's limits first, so an over-limit field means nothing at all is sent (not even captions).
    if (B.blockedByLimits && B.blockedByLimits()) { renderTicks(); openLeft(); return; }
    if (B.blockedByLinks && B.blockedByLinks()) { renderTicks(); return; }   // v1.0.44 — a link that is not whole stops it here
    var items = mediaTextItems();
    var art = articleHasChanges();
    var oblChange = M.obl.cur !== M.obl.base || M.spo.cur !== M.spo.base;   // v1.0.49: the sponsorship counts too
    if (!items.length && !art && !oblChange && S.mode !== 'create') { B.toast('Nothing to save', 'info'); return; }
    // v1.0.20 — a missing item stops Save (Jeff, 28 Nov)
    var stop = saveBlockers();
    if (stop.length) {
      renderTicks(); openLeft();
      B.toast('NOT SAVED: ' + stop.length + ' missing \u2014 ' + stop.slice(0, 3).map(function (x) { return x.text; }).join('; ') + (stop.length > 3 ? '; and more' : '') + '. They are marked with a red circle in the list.', 'error');
      return;
    }
    // v1.0.54 — the caption reminder asks once before Save
    if (!M.remOk && remindersLeft().length) { M.remAsk = true; M.issueAsk = false; paintIssues(); return; }
    // v1.0.17 — ruling D: say so before saving an article that is in a released or sent issue
    if (lockedIssues().length && !M.issueOk) { M.issueAsk = true; paintIssues(); return; }
    if (S.mode === 'create' && !String(A().name || '').trim()) {
      B.toast('Headline is required to create an article', 'error');
      var h = q('[data-a2-f="name"]'); if (h) h.focus();
      return;
    }
    if (oblChange && (M.obl.cur || M.spo.cur) && oblConfigMissing().length) {
      B.toast('NOT SAVED: obligation settings missing \u2014 ' + oblConfigMissing().join(', '), 'error');
      return;
    }
    // v1.0.11 — archive the replaced inset photo once the article's Save is verified.
    PENDING_MARKS = window.IxAIStudio ? aiMarksForSave() : null;   // v1.0.35
    PENDING_ARCHIVE = archiveWillRun() ? { mediaId: M.archive.oldId, articleId: A().id || '', name: (mediaIndex()[M.archive.oldId] || {}).fn || M.archive.oldId } : null;
    var notes = [];
    var step1 = items.length ? saveMediaText(items) : Promise.resolve({ ok: true, count: 0 });
    step1.then(function (res) {
      if (!res.ok) return;
      if (res.count) notes.push(res.count + ' caption/alt/crop change' + (res.count === 1 ? '' : 's') + ' confirmed on MEDIA');

      if (S.mode === 'create') {
        // The article must exist before an obligation can point at it.
        if (oblChange) {
          S.afterCreate = function (newId) {
            return runLinks(newId).then(function (r) {
              if (r.ok) return { ok: true, note: r.note };
              return { ok: false, note: r.note, error: 'obligation NOT saved \u2014 ' + r.error + '. The article was created; press Save to try the obligation again.' };
            });
          };
        }
        saveArticle(notes.join('; '));
        return;
      }

      var step2 = oblChange ? (M.savingMedia = true, renderBar(), runLinks(A().id)) : Promise.resolve({ ok: true, note: '' });
      step2.then(function (r) {
        M.savingMedia = false;
        if (!r.ok) {
          B.toast('NOT SAVED: ' + r.error + (notes.concat(r.note ? [r.note] : []).length ? ' (' + notes.concat(r.note ? [r.note] : []).join('; ') + ' \u2014 those did save.)' : '') + ' The article was not saved.', 'error');
          syncFields(); renderBar();
          return;
        }
        if (r.note) notes.push(r.note);
        if (art) { saveArticle(notes.join('; ')); return; }
        B.toast('Saved \u2014 ' + notes.join('; '), 'success');
        try { window.dispatchEvent(new CustomEvent('inbx:asset-saved', { detail: { assetType: 'article', itemId: A().id } })); } catch (e) {}
        setTimeout(B.publicClose, 350);
      });
    });
  }

  function saveArticle(note) {
    S.saveExtraNote = note || '';
    B.commitSaveDraft();
    renderBar();
  }

  function sameRecipe(a, b) {
    var x = String(a == null ? '' : a).trim(), y = String(b == null ? '' : b).trim();
    if (!x || !y) return !x && !y;
    try { return JSON.stringify(JSON.parse(x)) === JSON.stringify(JSON.parse(y)); } catch (e) { return false; }
  }

  // One MEDIA row per call, in order. Scenario G echoes the row it wrote
  // ({{fieldData}}), so a caption with quotes comes back as valid JSON.
  // Rows that confirm are saved even if a later one fails, and the toast
  // says exactly which did and did not.
  function saveMediaText(items) {
    if (!B.cfg.tenant.makeStudio()) {
      B.toast('NOT SAVED: captions and alt \u2014 Scenario G (makeStudio) is not configured', 'error');
      return Promise.resolve({ ok: false });
    }
    M.savingMedia = true;
    renderBar();
    var confirmed = 0, failed = [];
    function same(a, b) { return String(a == null ? '' : a).trim() === String(b == null ? '' : b).trim(); }
    return items.reduce(function (p, it) {
      return p.then(function () {
        return postG({
          action: 'updateMediaText', articleItemId: A().id || '',
          mediaId: it.mediaId,
          setCaption: !!it.setCaption, caption: it.setCaption ? (it.caption || '') : '',
          setAltText: !!it.setAltText, altText: it.setAltText ? (it.altText || '') : '',
          setRecipe: !!it.setRecipe, imageRecipe: it.setRecipe ? (it.imageRecipe || '') : ''   // v1.0.11
        }).then(function (j) {
          var e = (j && Array.isArray(j.items)) ? j.items[0] : null;
          var md = (e && e.media) || {};
          if (!j || j.ok !== true || !e || e.mediaId !== it.mediaId) {
            if (it.setCaption) failed.push({ mediaId: it.mediaId, field: 'caption', why: (j && j.error) || 'no record returned' });
            if (it.setAltText) failed.push({ mediaId: it.mediaId, field: 'alt', why: (j && j.error) || 'no record returned' });
            if (it.setRecipe) failed.push({ mediaId: it.mediaId, field: 'crops', why: (j && j.error) || 'no record returned' });
            return;
          }
          if (it.setRecipe) {   // v1.0.11 — compared as JSON; '' must come back empty
            if (sameRecipe(md['image-recipe'], it.imageRecipe)) { confirmed++; M.recBase[it.mediaId] = clone(M.recCur[it.mediaId] || null); }
            else failed.push({ mediaId: it.mediaId, field: 'crops', why: 'mismatch (is the Scenario G blueprint of 8 Nov imported?)', got: md['image-recipe'] });
          }
          var base = M.imgBase[it.mediaId];
          if (it.setCaption) {
            if (same(md.caption, it.caption)) { confirmed++; if (base) base.caption = it.caption; }
            else failed.push({ mediaId: it.mediaId, field: 'caption', why: 'mismatch', got: md.caption });
          }
          if (it.setAltText) {
            if (same(md['alt-text'], it.altText)) { confirmed++; if (base) base.alt = it.altText; }
            else failed.push({ mediaId: it.mediaId, field: 'alt', why: 'mismatch', got: md['alt-text'] });
          }
        }).catch(function (err) {
          if (it.setCaption) failed.push({ mediaId: it.mediaId, field: 'caption', why: err && err.message });
          if (it.setAltText) failed.push({ mediaId: it.mediaId, field: 'alt', why: err && err.message });
        });
      });
    }, Promise.resolve()).then(function () {
      M.savingMedia = false;
      renderLeadAndTray();
      if (failed.length) {
        B.warn('updateMediaText NOT CONFIRMED', failed);
        var idx = mediaIndex();
        B.toast('NOT SAVED: ' + failed.slice(0, 4).map(function (f) {
          return ((idx[f.mediaId] && idx[f.mediaId].fn) || f.mediaId) + ' ' + f.field;
        }).join(', ') + (failed.length > 4 ? ' +' + (failed.length - 4) + ' more' : '') +
          (confirmed ? ' (' + confirmed + ' other caption/alt change' + (confirmed === 1 ? '' : 's') + ' did save)' : '') +
          '. The article was not saved. See console.', 'error');
        renderBar();
        return { ok: false };
      }
      renderBar();
      return { ok: true, count: confirmed };
    });
  }


  /* ════════════════════════════════════════════════════════════
     v1.0.21 — THE LIVE PREVIEW (ASF Rethink A2; Jeff, 28 Nov: B, the panel over the form)
     The tiles come from the real templates: the Data Worker's POST /article-preview lays the form's words over the
     article and runs Compile's own assemble() and newsletter-render, with block markers. Here the answer is shown in
     a frame at the screen's width, cut down to the one tile, and scaled to fit the panel. The article page head is the
     real article page (same site), cut down to its head, with the typed headline, subtitle and Main photo swapped in.
     Nothing in the preview is written anywhere.
     ════════════════════════════════════════════════════════════ */
  // HC-P-A2-2 · the ARTICLES slug of each form key the preview sends (the same slugs ta-asf ARTICLE_HYDRATE_MAP reads).
  var PV_SLUGS = {
    name: 'name', subtitle: 'sub-title', bannerStatement: 'banner-statement', teaser: 'post-summary',
    shortSummary: 'short-article-summary', writerName: 'writername', writerTitle: 'writertitle',
    cowriterName: 'co-writername', cowriterTitle: 'co-writertitle', photographer: 'photographer',
    showPhotoCredits: 'show-photo-credits', hideWriterTitles: 'hide-writer-titles',
    showBusinessInByline: 'show-business-in-byline', noByline: 'no-byline', isPaid: 'paid-article', ctaButton: 'cta-button-text',   // v1.0.26 noByline
    mainImageSrc: 'main-image-ulc-link---1-1-ratio', mainImageMediaId: 'main-image-media-id',
    sectionId: 'section', customerId: 'associated-business-coc'
  };
  var PV_SCREENS = [['desktop', 'Desktop'], ['tablet', 'Tablet'], ['phone', 'Phone']];

  function freshPv() {
    return { open: false, surface: 'email', screen: 'desktop', designId: '', sig: '', asked: '', seq: 0, busy: false,
             res: null, err: '', timer: null, shown: { email: '', web: '' }, page: { url: '', state: '', el: null } };
  }
  function pvOn() { return !!(M && M.pv && M.pv.open); }
  function pvWanted() { return pvOn() || benchOn(); }   // v1.0.26: the byline bench reads the same answer
  function NLP() { return window.IxNlPreview || null; }   // v1.0.58: the shared engine (ix-nl-preview)
  // v1.0.59 · the real article page into frame fr: fetched and written in (Webflow refuses to be framed). onFail(text).
  function pvLoadPage(fr, url, onFail) {
    if (!NLP() || !NLP().page) { onFail('The preview engine (ix-nl-preview v1.0.1) is not on this page.'); return; }
    NLP().page(fr, url).then(function (r) {
      if (r.ok) return;
      onFail(r.status === 404 || r.status === 410 ? 'The article has no page on the site yet. Its head shows here once it is published.' : r.error);
    });
  }
  function pvUrl() {
    var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {};
    return c.planList ? String(c.planList).replace(/\/plans(\?.*)?$/, '/article-preview') : '';
  }
  function pvWidth(surface, screen) {
    var t = HC.pvWidths[surface] || HC.pvWidths.web;
    return t[screen] || t.desktop;
  }
  function pvPayload() {
    var a = A(), f = {};
    Object.keys(PV_SLUGS).forEach(function (k) {
      var v = a[k];
      f[PV_SLUGS[k]] = BOOL_KEYS[k] ? !!v : (v == null ? '' : String(v));
    });
    return {
      titleAdminId: (B.cfg.tenant && B.cfg.tenant.taItemId) ? B.cfg.tenant.taItemId() : '',
      articleId: S.mode === 'create' ? '' : (a.id || ''),
      designId: M.pv.designId || '',
      fields: f
    };
  }
  // Called after every edit. Asks again 0.6 s after the typing stops, only when what would be sent changed.
  function pvSchedule() {
    if (!pvWanted()) return;
    pvApplyHead();
    byApplyPage();   // v1.0.26
    var sig = JSON.stringify(pvPayload());
    if (sig === M.pv.sig) return;
    M.pv.sig = sig;
    clearTimeout(M.pv.timer);
    M.pv.timer = setTimeout(pvAsk, HC.pvWaitMs);
  }
  function pvAsk() {
    if (!pvWanted()) return;
    var url = pvUrl();
    if (!url) { M.pv.err = 'TA_CONFIG.planList is not set, so the preview has no Data Worker to ask.'; pvPaint(); renderByline(); return; }
    if (!NLP()) { M.pv.err = 'The preview engine (ix-nl-preview v1.0.0) is not on this page, so no tile can be drawn.'; pvPaint(); renderByline(); return; }   // v1.0.58
    var mine = M, seq = ++M.pv.seq, body = pvPayload();
    M.pv.busy = true; M.pv.asked = JSON.stringify(body); pvPaintHead();
    NLP().ask(url, body)   // v1.0.58: the shared engine asks
      .then(function (x) {
        if (M !== mine || seq !== M.pv.seq) return;
        M.pv.busy = false;
        if (!x.ok) {
          M.pv.err = x.error;
        } else {
          x.j = x.json;
          M.pv.err = ''; M.pv.res = x.j;
          if (x.j.designId) M.pv.designId = x.j.designId;   // the Worker's choice stands (a new Section brings new versions)
          M.pv.sig = JSON.stringify(pvPayload());   // designId may have been filled in
        }
        pvPaint();
        renderByline();   // v1.0.26: the bench and the byline facts
        renderTicks();    // v1.0.26: the badge and label pills read the facts
      })
      .catch(function (e) {
        if (M !== mine || seq !== M.pv.seq) return;
        M.pv.busy = false; M.pv.err = 'The preview could not be fetched (' + ((e && e.message) || e) + ').';
        pvPaint();
        renderByline();   // v1.0.26
      });
  }
  function pvOpen(surface) {
    if (!M.pv) M.pv = freshPv();
    var was = M.pv.open;
    M.pv.open = true;
    if (surface) M.pv.surface = surface;
    pvPaint();
    if (!was) { M.pv.sig = JSON.stringify(pvPayload()); pvAsk(); }   // the first ask goes at once
  }
  function pvClose() {
    if (!M || !M.pv) return;
    clearTimeout(M.pv.timer);
    var keep = { res: M.pv.res, err: M.pv.err, designId: M.pv.designId, sig: M.pv.sig, seq: M.pv.seq };   // v1.0.26: the bench keeps the answer
    M.pv = freshPv();
    Object.keys(keep).forEach(function (k) { M.pv[k] = keep[k]; });
    pvPaint();
  }
  function pvBtn(attr, val, on, label, cls) {
    return '<button type="button" class="asf2-pv-b' + (cls ? ' ' + cls : '') + (on ? ' is-on' : '') + '" ' + attr + '="' + esc(val) + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(label) + '"><span>' + esc(label) + '</span></button>';
  }
  // The panel's controls and words. The frames inside the stage are kept and only swapped when their HTML changes.
  function pvPaintHead() {
    var host = q('[data-a2-pv]');
    if (!host) return;
    var pv = M.pv, res = pv.res || {};
    var st = host.querySelector('[data-a2-pv-state]');
    var stt = pv.busy ? 'Updating…' : 'Follows your typing. Nothing here is saved.';
    if (st && st.textContent !== stt) st.textContent = stt;
    var ctl = host.querySelector('[data-a2-pv-ctl]');
    if (!ctl) return;
    var designs = res.designs || [], idd = res.issueDesign || null;
    var h = '<div class="asf2-pv-row"><span class="asf2-pv-l">Show</span><div class="asf2-pv-seg">' +
        pvBtn('data-a2-pv-s', 'email', pv.surface === 'email', 'Email') + pvBtn('data-a2-pv-s', 'web', pv.surface === 'web', 'Web') + '</div></div>' +
      '<div class="asf2-pv-row"><span class="asf2-pv-l">Version</span><div class="asf2-pv-seg">' +
        (designs.length ? designs.map(function (d) {
          var tag = idd && idd.designId === d.id ? '<i class="asf2-pv-tag">in ' + esc(idd.issue || 'its issue') + '</i>' : '';
          return pvBtn('data-a2-pv-d', d.id, (pv.designId || res.designId) === d.id, d.name, 'is-wide').replace('</button>', tag + '</button>');
        }).join('') : '<span class="asf2-pv-none">' + (pv.res ? 'No versions' : 'Loading…') + '</span>') + '</div></div>' +
      '<div class="asf2-pv-row"><span class="asf2-pv-l">Screen</span><div class="asf2-pv-seg">' +
        PV_SCREENS.map(function (s) { return pvBtn('data-a2-pv-w', s[0], pv.screen === s[0], s[1]); }).join('') + '</div></div>';
    var note = '';
    if (res.label) note = (res.sectionName ? esc(res.sectionName) + ' is ' : 'This is ') + (/^[AEFHILMNORSX]/.test(res.label) ? 'an ' : 'a ') + esc(res.label) + ' block.' +
      (idd ? ' In ' + esc(idd.issue || 'its issue') + ' it runs as ' + esc(((designs.filter(function (d) { return d.id === idd.designId; })[0]) || {}).name || 'the tagged version') + '.' : ' It is in no issue yet.');
    h += '<p class="asf2-pv-note">' + note + '</p>';
    if (ctl.innerHTML !== h) ctl.innerHTML = h;
  }
  function pvPaint() {
    // v1.0.33 — the form makes room for the panel; when that changes the form's width, measure again.
    var root = rootEl();
    if (root && root.classList.contains('asf2--pv') !== pvOn()) {
      root.classList.toggle('asf2--pv', pvOn());
      setTimeout(function () { if (!M) return; if (pvOn()) pvFit(); pinTops(); if (benchOn()) byFit(); }, 0);
    }
    var host = q('[data-a2-pv]');
    var strip = S.overlay ? Array.prototype.slice.call(S.overlay.querySelectorAll('[data-a2-pv-open]')) : [];   // v1.0.35: on the rail, beside the root
    strip.forEach(function (b) {
      var on = pvOn() && M.pv.surface === b.getAttribute('data-a2-pv-open');
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!host) return;
    host.hidden = !pvOn();
    if (!pvOn()) { host.querySelector('[data-a2-pv-stage]').innerHTML = ''; return; }
    pvTop();
    pvPaintHead();
    var stage = host.querySelector('[data-a2-pv-stage]'), pv = M.pv, res = pv.res;
    var msg = pv.err ? pv.err : !res ? 'Drawing the tile…' : (res.note || '');
    var surf = res && res[pv.surface];
    if (!msg && !surf) msg = 'Nothing came back for the ' + pv.surface + ' tile.';
    if (!msg && surf && surf.error) msg = 'The ' + pv.surface + ' tile could not be drawn: ' + surf.error;
    var mEl = stage.querySelector('[data-a2-pv-smsg]');
    if (msg) {
      stage.innerHTML = '<p class="asf2-pv-msg' + (pv.err || (surf && surf.error) ? ' is-bad' : '') + '" data-a2-pv-smsg>' + esc(msg) + '</p>';
      pv.shown = { email: '', web: '' }; pv.page = { url: '', state: '', el: null };
      return;
    }
    if (mEl) { stage.innerHTML = ''; pv.shown = { email: '', web: '' }; pv.page = { url: '', state: '', el: null }; }
    // v1.0.23 — both views are built and laid out (the one not shown sits off to the side), so both are measured
    ['email', 'web'].forEach(function (sf) { if (res[sf] && res[sf].html) pvTile(stage, sf, res[sf].html); });
    pvPage(stage);
    Array.prototype.forEach.call(stage.querySelectorAll('.asf2-pv-box'), function (b) {
      var on = b.hasAttribute('data-a2-pv-page') ? pv.surface === 'web' : b.getAttribute('data-a2-pv-f') === pv.surface;
      b.classList.toggle('is-off', !on); b.hidden = false;
    });
    pvFit();
  }
  // One tile frame per surface; the other surface's frame is taken out.
  function pvTile(stage, surface, html) {
    var box = stage.querySelector('[data-a2-pv-f="' + surface + '"]');
    if (!box) {
      box = document.createElement('div');
      box.className = 'asf2-pv-box'; box.setAttribute('data-a2-pv-f', surface);
      box.innerHTML = '<div class="asf2-pv-cap">' + (surface === 'email' ? 'Email tile' : 'Web issue tile') + '<span data-a2-pv-scale></span></div><div class="asf2-pv-clip"></div>';
      var page = stage.querySelector('[data-a2-pv-page]');
      stage.insertBefore(box, page || null);   // built email first, then web; the page head stays last. Never moved (a moved frame reloads)
    }
    if (M.pv.shown[surface] === html) return;
    M.pv.shown[surface] = html;
    var clip = box.querySelector('.asf2-pv-clip');
    var fr = document.createElement('iframe');
    fr.className = 'asf2-pv-if is-next';
    fr.setAttribute('title', surface === 'email' ? 'Email tile preview' : 'Web tile preview');
    fr.setAttribute('sandbox', 'allow-same-origin');   // the tile's own markup only: readable here, no scripts run in it
    fr.name = 'ix-preview';
    fr.setAttribute('scrolling', 'no');
    fr.setAttribute('tabindex', '-1');
    fr.style.width = pvWidth(surface, M.pv.screen) + 'px';
    fr.addEventListener('load', function () {
      var ok = false;
      try { fr.__pvMarks = isolateTile(fr.contentDocument); ok = !!fr.__pvMarks; } catch (e) { ok = false; }
      if (!ok) B.warn('preview: the block markers were not found; showing the whole ' + surface + ' page');
      Array.prototype.forEach.call(clip.querySelectorAll('iframe'), function (o) { if (o !== fr) o.remove(); });
      fr.classList.remove('is-next');
      pvRefits(fr);   // v1.0.25
    });
    clip.appendChild(fr);
    fr.srcdoc = html;
  }
  // v1.0.58 — the shared engine cuts the tile (ix-nl-preview: isolate, hide). Same rule as before.
  function isolateTile(doc) { return NLP() ? NLP().isolate(doc) : null; }
  function hideEl(c) { if (NLP()) NLP().hide(c); else if (c && c.style && !/^(STYLE|SCRIPT|LINK|META|TITLE|HEAD)$/.test(c.tagName)) c.style.setProperty('display', 'none', 'important'); }
  // The article page head: the real page, cut to the part above the share row, words swapped in. Web only.
  function pvPage(stage) {
    var pv = M.pv, res = pv.res || {};
    var box = stage.querySelector('[data-a2-pv-page]');
    if (!box) {   // v1.0.23: built on either view; shown on Web
      box = document.createElement('div');
      box.className = 'asf2-pv-box'; box.setAttribute('data-a2-pv-page', '');
      box.innerHTML = '<div class="asf2-pv-cap">Article page head<span data-a2-pv-scale></span></div><div class="asf2-pv-clip"></div>';
      stage.appendChild(box);
    }
    var clip = box.querySelector('.asf2-pv-clip');
    if (!res.articleUrl) {
      var t = '<p class="asf2-pv-msg">The article page exists once the article is saved. Its head shows here after that.</p>';
      if (clip.innerHTML !== t) clip.innerHTML = t;
      pv.page = { url: '', state: 'none', el: null };
      return;
    }
    if (pv.page.url === res.articleUrl && pv.page.el && clip.contains(pv.page.el)) return;
    clip.innerHTML = '<p class="asf2-pv-msg asf2-pv-waitmsg">Loading the article page\u2026</p>';   // v1.0.22: shown until the head is ready
    var fr = document.createElement('iframe');
    fr.className = 'asf2-pv-if';
    fr.setAttribute('title', 'Article page head preview');
    fr.name = 'ix-preview';   // ix-perf-site v1.0.1 counts nothing in a frame of this name
    fr.setAttribute('scrolling', 'no');
    fr.setAttribute('tabindex', '-1');
    fr.style.width = pvWidth('web', pv.screen) + 'px';
    pv.page = { url: res.articleUrl, state: 'loading', el: fr };
    var mine = M;
    fr.addEventListener('load', function () {
      var tries = 0;
      (function wait() {
        if (M !== mine || !pvOn() || pv.page.el !== fr) return;
        var doc = null;
        try { doc = fr.contentDocument; } catch (e) { doc = null; }
        if (doc && doc.URL === 'about:blank') return;   // v1.0.59: the frame's first, blank load; the page is written in next
        if (!doc) { pv.page.state = 'blocked'; clip.innerHTML = '<p class="asf2-pv-msg is-bad">The article page is on another address, so it cannot be shown here.</p>'; pvFit(); return; }
        var art = doc.querySelector('.ixr-art');
        if (!art) { if (++tries < 40) { setTimeout(wait, 250); return; } pv.page.state = 'missing'; clip.innerHTML = '<p class="asf2-pv-msg is-bad">The article page did not draw its head (ix-article not found on it).</p>'; pvFit(); return; }
        isolateHead(doc, art);
        pv.page.state = 'ready';
        pvApplyHead();
        pvRefits(fr);   // v1.0.25
      })();
    });
    clip.appendChild(fr);
    pvLoadPage(fr, res.articleUrl, function (t) {   // v1.0.59
      if (pv.page.el !== fr) return;
      pv.page.state = 'missing'; clip.innerHTML = '<p class="asf2-pv-msg is-bad">' + B.esc(t) + '</p>'; pvFit();
    });
  }
  function isolateHead(doc, art) {
    var host = art.closest('.ixr') || art.parentNode;
    for (var el = host; el && el !== doc.body && el !== doc.documentElement; el = el.parentElement) {
      var up = el.parentElement;
      if (!up) break;
      el.setAttribute('data-ixpv-keep', '');
      Array.prototype.forEach.call(up.children, function (c) { if (c !== el) hideEl(c); });
    }
    // anything the site adds later at the top of the page (a pop-up, a banner) stays hidden too
    var st = doc.createElement('style');
    st.textContent = 'body > :not([data-ixpv-keep]):not(script):not(style):not(link){display:none !important}';
    (doc.head || doc.documentElement).appendChild(st);
    // v1.0.25 — the share row, the story and the tail stay: the whole article column is shown
    doc.documentElement.style.setProperty('overflow', 'hidden', 'important');
  }
  // Swap the typed words and the Main photo into the page head. Instant: no Worker call.
  function pvApplyHead() {
    var pv = M && M.pv;
    if (!pv || !pv.open || pv.surface !== 'web' || pv.page.state !== 'ready' || !pv.page.el) return;
    var doc = null;
    try { doc = pv.page.el.contentDocument; } catch (e) { return; }
    var art = doc && doc.querySelector('.ixr-art');
    if (!art) return;
    var a = A();
    applyWordsTo(doc, art);    // v1.0.26: shared with the bench
    applyBylineTo(doc, art);   // v1.0.26 (V7): the byline follows too
    if (!isPhotoEssay() && mainChanged()) {
      var img = art.querySelector('.ixr-fig img, img.ixr-img');
      var src = thumbUrl(a.mainImageSrc || '');
      if (img && src && img.getAttribute('src') !== src) {
        img.removeAttribute('srcset'); img.removeAttribute('sizes');
        var pic = img.closest('picture'); if (pic) Array.prototype.forEach.call(pic.querySelectorAll('source'), function (s) { s.remove(); });
        img.setAttribute('src', src);
        img.addEventListener('load', pvFit, { once: true });
      }
    }
    pvFit();
  }
  // Each frame at the screen's real width, its height read from its own content, then all of it scaled to fit.
  // v1.0.22 — only the frames on show; each read with the frame set to 1 px, so a tall frame never reads tall again.
  function contentH(fr) { return NLP() ? NLP().height(fr) : 0; }   // v1.0.58: the shared engine measures
  // v1.0.25 — measure again as late photos and ads arrive, so the bottom is never cut
  function pvRefits(fr) {
    pvFit();
    [500, 1500, 4000].forEach(function (ms) { setTimeout(function () { if (M && pvOn()) pvFit(); }, ms); });
    try {
      var d = fr.contentDocument, t = null;
      if (d && !d.__a2pvLoads) {
        d.__a2pvLoads = true;
        d.addEventListener('load', function () { if (t) return; t = setTimeout(function () { t = null; if (M && pvOn()) pvFit(); }, 120); }, true);
      }
    } catch (e) {}
  }
  // v1.0.24 — the box to show from each frame, in the frame's own pixels: a tile's block (the range between its
  // markers); the article head (the article column, from its top band to above the share row). null = the whole page.
  function cropOf(fr, isPage) {
    var doc = null;
    try { doc = fr.contentDocument; } catch (e) { return null; }
    if (!doc || !doc.body) return null;
    var rc = null;
    if (isPage) {
      var art = doc.querySelector('.ixr-art');
      if (!art) return null;
      var col = art.closest('.ixr-tile') || art, host = art.closest('.ixr') || col;
      var cr = col.getBoundingClientRect(), hr = host.getBoundingClientRect();
      var top = Math.min(hr.top, cr.top);   // v1.0.25: from the article area's top (band, sponsor line) to the column's end
      rc = { x: cr.left, y: top, w: cr.width, h: cr.bottom - top };
    } else {
      fr.__nlpMarks = fr.__pvMarks;   // v1.0.58: the shared engine's crop reads the same markers
      rc = NLP() ? NLP().crop(fr) : null;
      if (!rc) return null;
    }
    if (!rc || !(rc.w > 20) || !(rc.h > 20)) return null;
    return rc;
  }
  // Every picture at the panel's full width (so web equals email); the panel scrolls like a page when they are taller.
  function pvFit() {
    if (!pvOn()) return;
    var host = q('[data-a2-pv]'), stage = host && host.querySelector('[data-a2-pv-stage]');
    if (!stage) return;
    var cs = window.getComputedStyle(stage);
    var D = Math.max(120, stage.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
    Array.prototype.forEach.call(stage.querySelectorAll('.asf2-pv-box'), function (b) {
      var isPage = b.hasAttribute('data-a2-pv-page');
      var fr = b.querySelector('.asf2-pv-clip > iframe:not(.is-next)') || b.querySelector('.asf2-pv-clip > iframe');
      var clip = b.querySelector('.asf2-pv-clip');
      var wait = isPage && fr && M.pv.page.state !== 'ready';
      b.classList.toggle('is-wait', !!wait);
      if (!fr || wait) { if (clip) { clip.style.width = ''; clip.style.height = ''; } return; }
      var w = pvWidth(isPage ? 'web' : (b.getAttribute('data-a2-pv-f') || 'web'), M.pv.screen);
      var frames = Array.prototype.slice.call(b.querySelectorAll('iframe'));
      frames.forEach(function (f) { if (f.style.width !== w + 'px') f.style.width = w + 'px'; });
      var full = contentH(fr) || 200;
      frames.forEach(function (f) { f.style.height = full + 'px'; });
      var rc = cropOf(fr, isPage);
      var miss = b.querySelector('.asf2-pv-miss');
      if (!rc) {   // v1.0.25 — say so; never show the whole page instead
        if (!miss) { miss = document.createElement('p'); miss.className = 'asf2-pv-msg is-bad asf2-pv-miss'; clip.appendChild(miss); }
        miss.textContent = isPage ? 'The article column was not found on its page, so the head cannot be shown.' : 'The tile\u2019s block markers were not found, so the tile cannot be shown.';
        frames.forEach(function (f) { f.style.visibility = 'hidden'; });
        clip.style.width = ''; clip.style.height = '';
        return;
      }
      if (miss) miss.remove();
      frames.forEach(function (f) { if (!f.classList.contains('is-next')) f.style.visibility = ''; });
      var s = D / rc.w;
      frames.forEach(function (f) { f.style.transform = 'scale(' + s + ') translate(' + (-rc.x) + 'px,' + (-rc.y) + 'px)'; });
      clip.style.width = Math.round(D) + 'px'; clip.style.height = Math.round(rc.h * s) + 'px';
      var sc = b.querySelector('[data-a2-pv-scale]');
      var t = ' \u00b7 ' + w + ' px ' + (isPage ? 'page' : 'screen') + ', shown at ' + Math.round(s * 100) + '%';
      if (sc && sc.textContent !== t) sc.textContent = t;
    });
  }
  // The panel sits under the form's fixed header row and above the rail.
  function pvTop() {
    var host = q('[data-a2-pv]'), cx = S.overlay && S.overlay.querySelector('[data-a2-cx]');
    if (!host || !cx) return;
    var top = Math.max(0, Math.round(cx.getBoundingClientRect().bottom));
    if (host.style.top !== top + 'px') { host.style.top = top + 'px'; pvFit(); }
  }
  function pvBind() {
    var sc = scroller();
    if (sc && !sc.__a2pv) { sc.__a2pv = true; sc.addEventListener('scroll', function () { if (pvOn()) pvTop(); }, { passive: true }); }
    if (!window.__a2pvResize) { window.__a2pvResize = true; window.addEventListener('resize', function () { if (M && pvOn()) { pvTop(); pvFit(); } if (M) pinTops(); if (M && benchOn()) byFit(); }); }   // v1.0.26 bench; v1.0.27 pin
  }
  function pvHTML() {
    return '<aside class="asf2-pv" data-a2-pv hidden aria-label="Preview">' +
      '<div class="asf2-pv-h"><h2 class="asf2-pv-t">Preview</h2><span class="asf2-pv-st" data-a2-pv-state></span>' +
        '<button type="button" class="asf2-pv-x" data-a2-act="pv-close">Close preview</button></div>' +
      '<div class="asf2-pv-ctl" data-a2-pv-ctl></div>' +
      '<div class="asf2-pv-stage" data-a2-pv-stage></div></aside>';
  }

  /* ════════════════════════════════════════════════════════════
     v1.0.26 — THE BYLINE CHAPTER (ASF Rethink A3; Jeff, 28 Nov: R1–R7 and V1–V7, all accepted)
     One path, top to bottom: the marquee (the byline at reading size, with the badge, the Sponsored line and the photo
     credit beside it), the live bench (the real email tile and the real article page, each cut to the headline and
     byline), then A · Who wrote it (A byline | No byline, writer, title, co-writer), B · What prints under the name
     (the Titles and Business line tiles, each showing its exact words), C · Also credited (photo credit; the Expert
     badge and the Sponsored label read-only). Checks sit under the field they are about, each with a one-click fix;
     the chapter head counts them; they never stop Save. The bench shares the preview's one Data Worker answer
     (M.pv.res); nothing here is written anywhere until Save.
     ════════════════════════════════════════════════════════════ */
  function freshBy() {
    return { coOpen: null, shown: '', fr: null, page: { url: '', state: '', el: null }, pageNote: '',
             recent: { state: '', list: [], err: '' } };
  }
  function byFacts() { return (M.pv && M.pv.res && M.pv.res.byline) || null; }
  function byNone() { return !!A().noByline; }
  function byCoShown() { var a = A(); return !byNone() && (!!M.by.coOpen || !!String(a.cowriterName || '').trim() || !!String(a.cowriterTitle || '').trim()); }
  function byNorm(s) { return String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, ''); }
  function byTitleCase(s) { return String(s || '').toLowerCase().replace(/(^|[\s\-'.])([a-z])/g, function (m, p, c) { return p + c.toUpperCase(); }); }

  // What prints, worked out once from the form; every surface on the form reads it.
  function byModel() {
    var a = A(), f = byFacts() || {}, none = byNone();
    var tx = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); };
    var titles = !a.hideWriterTitles;
    var cust = a.customerId ? (tx(a.customerName) || tx(f.customer)) : '';
    var writers = none ? [] : [[a.writerName, a.writerTitle], byCoShown() ? [a.cowriterName, a.cowriterTitle] : ['', '']]
      .map(function (w) { return { name: tx(w[0]), title: titles ? tx(w[1]) : '' }; }).filter(function (w) { return w.name; });
    return {
      none: none, writers: writers, titles: titles, cust: cust,
      biz: (!none && a.showBusinessInByline && cust) ? cust : '',
      expert: !none && !!a.customerId && !!f.expertOnClient,
      paid: (a.isPaid && cust) ? cust : '',
      credit: (a.showPhotoCredits && tx(a.photographer)) ? tx(a.photographer) : ''
    };
  }
  // The byline object ix-article draws (the Data Worker's /site shape), from the form's unsaved values.
  function byForPage() {
    var m = byModel();
    return { none: m.none, writers: m.writers.map(function (w) { return { name: w.name, title: w.title }; }),
             business: m.cust ? { name: m.cust } : null, expert: m.expert, showTitles: m.titles, showBusiness: !!m.biz };
  }

  /* ── V5 · the checks, at the field they are about. They warn; they never stop Save. ── */
  function byChecks() {
    var a = A(), m = byModel(), out = { name: [], co: [], title: [], tiles: [] };
    if (m.none) {
      return out;
    }
    function nameChecks(v, list, sfx) {
      var n = String(v || '').trim();
      if (/^by\s/i.test(n)) list.push({ k: 'warn', t: '“By” is added for you. As typed it prints “By By …”.', a: [['Remove “By”', 'fix-by' + sfx]] });
      if (n.length > 3 && n === n.toUpperCase() && /[A-Z]/.test(n)) list.push({ k: 'info', t: 'Names print exactly as typed. This one is all capitals.', a: [['Fix capitals', 'fix-caps' + sfx]] });
    }
    nameChecks(a.writerName, out.name, '');
    if (byCoShown()) nameChecks(a.cowriterName, out.co, '-co');
    if (m.biz && m.titles) {
      var b = byNorm(m.biz);
      [['writerTitle', 'clear-title'], ['cowriterTitle', 'clear-cotitle']].forEach(function (p) {
        var t = byNorm(a[p[0]]);
        if (!t || (p[0] === 'cowriterTitle' && !byCoShown())) return;
        if (t.indexOf(b) > -1 || b.indexOf(t) > -1)
          out.title.push({ k: 'warn', t: 'This prints twice. The ' + (p[0] === 'writerTitle' ? 'writer’s' : 'co-writer’s') + ' title is the business name, and the business line is on.',
                           a: [['Clear the title', p[1]], ['Hide business line', 'hide-biz']] });
      });
    }
    if (byCoShown() && String(a.cowriterName || '').trim() && m.titles && !!String(a.writerTitle || '').trim() !== !!String(a.cowriterTitle || '').trim())
      out.tiles.push({ k: 'info', t: 'Uneven stack: one writer shows a title, the other does not.', a: [['Hide all titles', 'hide-titles']] });
    if (m.expert && !m.biz)
      out.tiles.push({ k: 'info', t: 'The Expert Contributor badge prints with no business under the name, so readers see the badge but not who the expert works for.', a: [['Show business line', 'show-biz']] });
    return out;
  }
  function byChecksHTML(list) {
    return list.map(function (x) {
      var acts = (x.a || []).map(function (b) { return '<button type="button" data-a2-by="' + b[1] + '">' + esc(b[0]) + '</button>'; }).join('');
      return '<div class="asf2-by-chk is-' + x.k + '"><span class="asf2-by-chk-m">' + esc(x.t) + '</span>' + (acts ? '<span class="asf2-by-chk-a">' + acts + '</span>' : '') + '</div>';
    }).join('');
  }
  function byFix(fx) {
    var a = A();
    if (fx === 'fix-by') setField('writerName', String(a.writerName || '').trim().replace(/^by\s+/i, ''));
    else if (fx === 'fix-by-co') setField('cowriterName', String(a.cowriterName || '').trim().replace(/^by\s+/i, ''));
    else if (fx === 'fix-caps') setField('writerName', byTitleCase(a.writerName));
    else if (fx === 'fix-caps-co') setField('cowriterName', byTitleCase(a.cowriterName));
    else if (fx === 'clear-title') setField('writerTitle', '');
    else if (fx === 'clear-cotitle') setField('cowriterTitle', '');
    else if (fx === 'hide-biz') setField('showBusinessInByline', false);
    else if (fx === 'show-biz') setField('showBusinessInByline', true);
    else if (fx === 'hide-titles') setField('hideWriterTitles', true);
    else return false;
    syncFields(); renderByline();
    return true;
  }
  // The publisher's Sponsored label, from the Data Worker. Never typed here.
  function byLabel() { var f = byFacts(); return (f && f.label) || ''; }

  /* ── markup ── */
  function byRow(key, label, hint, ctl, opts) {
    opts = opts || {};
    return '<div class="asf2-row' + (opts.cls ? ' ' + opts.cls : '') + '" data-a2-row="' + key + '">' +
      '<div class="asf2-row-n"><div class="asf2-row-l">' + esc(label) + (opts.req ? ' <span class="ix-field-req">*</span>' : '') +
        (opts.ai ? '<span data-a2-ai="' + key + '"></span>' : '') + '</div>' +
        (hint ? '<div class="asf2-row-h">' + esc(hint) + '</div>' : '') + '</div>' +
      '<div class="asf2-row-c">' + ctl + '</div>' +
      '<div class="asf2-row-s"><span class="asf2-pill" data-a2-st="' + key + '"></span></div>' +
      '<div class="asf2-row-t">' + (opts.tools || '') + '</div></div>';
  }
  function bySeg(name, a, b) {
    return '<div class="asf2-by-seg" data-a2-by-seg="' + name + '" role="group">' +
      '<button type="button" data-a2-by="' + name + '" data-a2-v="1">' + esc(a) + '</button>' +
      '<button type="button" data-a2-by="' + name + '" data-a2-v="0">' + esc(b) + '</button></div>';
  }
  function byText(key, big, ph) {
    return '<input type="text" class="ix-picker-input' + (big ? ' asf2-by-big' : '') + '" data-a2-f="' + key + '" autocomplete="off"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>';
  }
  function byRevert(key) { return '<button type="button" class="ix-revert" data-a2-revert="' + key + '" hidden>cancel</button>'; }
  // v1.0.28 — the photo credit row, now in chapter 4
  function photoCreditRowHTML() {
    return byRow('photographer', 'Photo credit', 'prints under the Main photo', '<div class="asf2-by-inl">' + byText('photographer', false, 'Photographer\u2019s name') + bySeg('credit', 'Show', 'Hide') + '</div>',
      { ai: true, tools: '<button type="button" class="ix-revert" data-a2-by="credit-cancel" hidden>cancel</button>' });
  }
  function bylineChapterHTML() {
    return '<div class="asf2-by-bench" data-a2-by-bench>' +   // v1.0.28: pinned; the marquee is gone
        ['email', 'web'].map(function (s) {
          return '<div class="asf2-by-bx" data-a2-by-bx="' + s + '"><div class="asf2-by-cap"><i class="asf2-by-live" aria-hidden="true"></i>' +
            (s === 'email' ? 'Email · as it prints' : 'Web · the article page') + '<span class="asf2-by-capd" data-a2-by-capd="' + s + '"></span></div>' +
            '<div class="asf2-by-clip" data-a2-by-clip="' + s + '"></div><p class="asf2-by-msg" data-a2-by-msg="' + s + '" hidden></p></div>';
        }).join('') + '<div class="asf2-by-facts" data-a2-by-facts></div></div>' +
      '<div class="asf2-two asf2-by-rows">' + colHTML('Every byline needs these',
        '<div class="asf2-f asf2-f--pair" data-a2-row="writerName"><div class="asf2-f-l" title="The name after \u201cBy\u201d"><label for="asf2-i-writerName">Writer</label>' + req('writerName', true) + '<span data-a2-ai="writerName"></span></div>' +
          byName('writerName', 'Writer', 'Name', true) + byName('writerTitle', 'Writer title', 'Title, if any: Physician, Library Director\u2026') +
          '<div class="asf2-f-t"><span class="asf2-pill" data-a2-st="writerName"></span><button type="button" class="ix-revert" data-a2-by="w-cancel" hidden>cancel</button></div>' +
          '<div class="asf2-f-chk" data-a2-by-chk="name"></div><div class="asf2-f-chk" data-a2-by-chk="title"></div></div>' +
        '<div data-a2-by-co></div>' +
        '<div class="asf2-f asf2-f--rec"><div class="asf2-f-l">Recent writers</div><div class="asf2-by-recent" data-a2-by-recent></div></div>') +
      colHTML('Only sometimes', byLine('titles', 'Title line', 'hideWriterTitles', 'One choice for both writers') + byLine('biz', 'Business line', 'showBusinessInByline', 'The article\u2019s Customer, from Section 1') +
        '<div data-a2-by-chk="tiles"></div>') + '</div>';
  }
  function byName(key, label, ph, big) {
    return '<input type="text" class="ix-picker-input asf2-by-r' + (big ? ' asf2-by-big' : '') + '" id="asf2-i-' + key + '" data-a2-f="' + key + '" aria-label="' + label + '" placeholder="' + esc(ph) + '" autocomplete="off">';
  }
  // v1.0.66 — a line under the name: its exact words, then Show or Hide.
  function byLine(name, label, key, tip) {
    return '<div class="asf2-f asf2-f--line" data-a2-row="' + key + '"><div class="asf2-f-l" title="' + esc(tip) + '">' + label + '</div>' +
      '<div class="asf2-by-smp" data-a2-by-smp="' + name + '"></div>' + byRevert(key) + bySeg(name, 'Show', 'Hide') + '</div>';
  }
  function byCoHTML() {
    if (!byCoShown()) return '<div class="asf2-f asf2-f--pair" data-a2-row="_co"><div class="asf2-f-l">Co-writer</div><div><button type="button" class="asf2-by-add" data-a2-by="co-add">+ Add a co-writer</button></div><div></div>' +
      '<div class="asf2-f-t"><button type="button" class="ix-revert" data-a2-by="co-cancel" hidden>cancel</button></div></div>';
    return '<div class="asf2-f asf2-f--pair" data-a2-row="cowriterName"><div class="asf2-f-l"><label for="asf2-i-cowriterName">Co-writer</label><span data-a2-ai="cowriterName"></span></div>' +
      byName('cowriterName', 'Co-writer', 'Name', true) + byName('cowriterTitle', 'Co-writer title', 'Title, if any') +
      '<div class="asf2-f-t"><button type="button" class="ix-revert" data-a2-by="co-cancel" hidden>cancel</button><button type="button" class="ix-revert" data-a2-by="co-remove">remove</button></div>' +
      '<div class="asf2-f-chk" data-a2-by-chk="co"></div></div>';
  }

  /* ── painting ── */
  // v1.0.27 — the pinned byline sits just under the form's header row (its height varies with the title's name).
  // v1.0.61 — and under the Article Format bar, which is pinned too.
  function pinTops() {
    var cx = S.overlay && S.overlay.querySelector('[data-a2-cx]'), r = rootEl(), k = q('[data-a2-kind]');
    if (!cx || !r) return;
    var set = function (name, n) { var v = Math.round(n) + 'px'; if (r.style.getPropertyValue(name) !== v) r.style.setProperty(name, v); };
    var gap = k ? parseFloat(getComputedStyle(k).getPropertyValue('--a2-kind-gap')) || 0 : 0;
    var h = cx.getBoundingClientRect().height;
    set('--a2-head-h', h);
    set('--a2-pin-top', h + (k ? k.getBoundingClientRect().height + gap * 2 : 0));
  }
  function renderByline() {
    if (!q('[data-a2-by-bench]')) return;   // v1.0.28
    pinTops();   // v1.0.27, v1.0.61
    var a = A(), m = byModel(), f = byFacts(), ck = byChecks();
    // co-writer rows (built only when they change shape, so typing keeps focus)
    var co = q('[data-a2-by-co]'), want = byCoShown() ? 'open' : 'shut';
    if (co && co.getAttribute('data-a2-state') !== want) {
      var fid = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-a2-f');
      co.innerHTML = byCoHTML(); co.setAttribute('data-a2-state', want);
      syncFields();
      if (fid === 'cowriterName') { var ci = q('[data-a2-f="cowriterName"]'); if (ci) ci.focus(); }
    }
    // v1.0.28 — the facts beside the pinned previews (the marquee is gone)
    var fx = q('[data-a2-by-facts]'), h;
    var lab = byLabel();
    var spT = !m.paid ? 'Not paid' : !f ? 'Checking\u2026' : lab ? lab + ' ' + m.paid : 'No Sponsored label found';
    // v1.0.66 — the only place these two show; where each is set is on hover
    var ecT = !a.customerId ? 'none, no Customer' : !f ? 'checking\u2026' : m.expert ? 'Expert Contributor' : 'none';
    var spB = m.paid && f && !lab;
    h = '<div class="asf2-by-fact" title="' + esc(m.cust ? 'Set on ' + m.cust + '\u2019s client record (Clients tab, Expert Contributor)' : 'Comes from the Customer in Section 1') + '">Expert badge: <b>' + esc(ecT) + '</b></div>' +
      '<div class="asf2-by-fact' + (spB ? ' is-bad' : '') + '" title="' + esc(f && lab ? (f.labelFrom === 'publisher' ? 'The publisher\u2019s own words' : 'The platform words; the publisher has none of its own') : 'Paid is set in Section 1') + '">Sponsored label: <b>' +
      esc(!a.isPaid ? 'none, not a paid article' : !m.cust ? 'none yet, pick the Customer in Section 1' : spB && f.problems && f.problems.length ? 'not found: ' + f.problems[0] : spT) + '</b></div>';
    if (fx && fx.innerHTML !== h) fx.innerHTML = h;
    // A · the choice
    var D = S.dirtyFields || {}, sec3 = q('[data-a2-ch="byline"]'), hb = q('[data-a2-act="by-has"]'), hw = q('[data-a2-hassw]'), hr = q('[data-a2-revert="noByline"]'), say = q('[data-a2-by-says]');
    if (sec3) sec3.classList.toggle('is-shut', m.none);
    if (hb) hb.checked = !m.none;
    if (hw) hw.classList.toggle('is-changed', own(D, 'noByline'));
    if (hr) hr.hidden = !own(D, 'noByline');
    var sy = !m.none ? '' : 'No name prints under the headline. Anything typed here is kept.' + (m.paid ? ' \u201c' + (lab || 'Sponsored by') + ' ' + m.paid + '\u201d still prints at the foot of the story.' : '');
    if (say && say.textContent !== sy) say.textContent = sy;
    [['w-cancel', 'writerName', 'writerTitle'], ['co-cancel', 'cowriterName', 'cowriterTitle']].forEach(function (p) {
      var b = q('[data-a2-by="' + p[0] + '"]'), ch = own(D, p[1]) || own(D, p[2]); if (!b) return;
      b.hidden = !ch; b.closest('.asf2-f').classList.toggle('is-changed', ch);
    });
    // recent writers
    var rc = q('[data-a2-by-recent]');
    if (rc) {
      byLoadRecent();
      var R = M.by.recent, rh = '';
      if (!m.none) {
        if (R.state === 'ready' && R.list.length) rh = R.list.map(function (w, i) {
            return '<button type="button" class="asf2-by-rp" data-a2-by="rec" data-a2-v="' + i + '" title="' + esc(w.name + (w.title ? ' · ' + w.title : '')) + '">' + esc(w.name) + (w.title ? ' <em>· ' + esc(w.title) + '</em>' : '') + '</button>';
          }).join('');
        else if (R.state === 'ready') rh = '<span class="asf2-by-recent-l">No writers on this title yet</span>';
        else if (R.state === 'loading') rh = '<span class="asf2-by-recent-l">Reading this title’s recent writers…</span>';
        else if (R.state === 'error') rh = '<span class="asf2-by-recent-l is-bad">Recent writers could not be read: ' + esc(R.err) + '</span>';
      }
      if (rc.innerHTML !== rh) rc.innerHTML = rh;
    }
    // B · the two tiles
    var tw = [a.writerTitle, byCoShown() ? a.cowriterTitle : ''].map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    byPaintSmp('titles', tw.length ? '<span class="asf2-by-s1">' + esc(tw.join(' · ')) + '</span>' : '<span class="asf2-by-s0">No title typed</span>', !m.titles);
    byPaintSmp('biz', m.cust ? '<span class="asf2-by-s2">' + esc(m.cust) + '</span>' : '<span class="asf2-by-s0">Needs a Customer in Section 1</span>', !(a.showBusinessInByline && m.cust));
    byPaintSeg('titles', m.titles ? '1' : '0', own(S.dirtyFields || {}, 'hideWriterTitles'), m.none);
    byPaintSeg('biz', (a.showBusinessInByline && m.cust) ? '1' : '0', own(S.dirtyFields || {}, 'showBusinessInByline'), m.none || !m.cust);
    [['hideWriterTitles', 'titles'], ['showBusinessInByline', 'biz']].forEach(function (p) { var b = q('[data-a2-revert="' + p[0] + '"]'); if (b) b.hidden = !own(D, p[0]); });
    // the photo credit (in Pictures)
    byPaintSeg('credit', a.showPhotoCredits ? '1' : '0', own(S.dirtyFields || {}, 'showPhotoCredits'), false);
    var pc = q('[data-a2-by="credit-cancel"]'); if (pc) pc.hidden = !(own(S.dirtyFields || {}, 'showPhotoCredits') || own(S.dirtyFields || {}, 'photographer'));
    // the checks, at their fields, and the count in the chapter head
    [['name', ck.name], ['co', ck.co], ['title', ck.title], ['tiles', ck.tiles]].forEach(function (p) {
      var box = q('[data-a2-by-chk="' + p[0] + '"]'); if (!box) return;
      var hh = byChecksHTML(p[1]); if (box.innerHTML !== hh) box.innerHTML = hh;
    });
    var n = ck.name.length + ck.co.length + ck.title.length + ck.tiles.length;
    var cc = q('[data-a2-by-count]'), ct = n ? n + (n === 1 ? ' check to look at' : ' checks to look at') : '';
    if (cc) { if (cc.textContent !== ct) cc.textContent = ct; cc.classList.toggle('is-on', !!n); }
    byPaintBench();
  }
  function byPaintSeg(name, v, changed, dis) {
    var g = q('[data-a2-by-seg="' + name + '"]'); if (!g) return;
    g.classList.toggle('is-changed', !!changed);
    Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-a2-v') === v;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !!dis;
    });
  }
  function byPaintSmp(name, html, struck) {
    var s = q('[data-a2-by-smp="' + name + '"]'); if (!s) return;
    if (s.innerHTML !== html) s.innerHTML = html;
    s.classList.toggle('is-struck', !!struck);
  }
  function bySet(name, v) {
    if (name === 'has') setField('noByline', v === '0');
    else if (name === 'titles') setField('hideWriterTitles', v === '0');
    else if (name === 'biz') setField('showBusinessInByline', v === '1');
    else if (name === 'credit') setField('showPhotoCredits', v === '1');
    renderByline();
  }

  /* ── V4 · recent writers on this title (ix-issue-data v1.0.229 GET /recent-writers) ── */
  function byRecentUrl() {
    var c = (B.cfg.tenant && B.cfg.tenant.cfg) ? (B.cfg.tenant.cfg() || {}) : {};
    var ta = (B.cfg.tenant && B.cfg.tenant.taItemId) ? B.cfg.tenant.taItemId() : (c.taItemId || '');
    if (!c.planList || !ta) return '';
    return String(c.planList).replace(/\/plans(\?.*)?$/, '/recent-writers') + '?titleAdminId=' + encodeURIComponent(ta);
  }
  function byLoadRecent() {
    var R = M.by.recent;
    if (R.state) return;
    var url = byRecentUrl();
    if (!url) { R.state = 'error'; R.err = 'TA_CONFIG.planList or the title id is not set'; return; }
    R.state = 'loading';
    var mine = M;
    fetch(url, { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { r: r, j: j }; }); })
      .then(function (x) {
        if (M !== mine) return;
        if (x.j && x.j.ok && Array.isArray(x.j.writers)) { R.state = 'ready'; R.list = x.j.writers; }
        else { R.state = 'error'; R.err = (x.j && x.j.error) || ('the Data Worker answered ' + x.r.status + (x.r.status === 404 ? '; it needs ix-issue-data v1.0.229' : '')); }
        renderByline();
      })
      .catch(function (e) { if (M !== mine) return; R.state = 'error'; R.err = (e && e.message) || String(e); renderByline(); });
  }
  function byPickRecent(i) {
    var w = (M.by.recent.list || [])[i]; if (!w) return;
    setField('writerName', w.name); setField('writerTitle', w.title || '');
    syncFields(); renderByline();
  }

  /* ── V2 · the live bench: the real email tile and the real article page, cut to the headline and byline ── */
  function benchOn() { return !!q('[data-a2-by-bench]'); }
  function byMsg(s, t, bad) {
    var p = q('[data-a2-by-msg="' + s + '"]'); if (!p) return;
    p.hidden = !t; if (p.textContent !== (t || '')) p.textContent = t || '';
    p.classList.toggle('is-bad', !!bad);
  }
  function byPaintBench() {
    if (!benchOn()) return;
    var pv = M.pv, res = pv.res;
    // the caption: the version, and the issue it runs in
    var cd = q('[data-a2-by-capd="email"]');
    if (cd) {
      var d = res && (res.designs || []).filter(function (x) { return x.id === (pv.designId || res.designId); })[0];
      var t = d ? d.name + (res.issueDesign && res.issueDesign.designId === d.id ? ' · in ' + (res.issueDesign.issue || 'its issue') : '') : '';
      if (cd.textContent !== t) cd.textContent = t;
    }
    // email
    var clip = q('[data-a2-by-clip="email"]');
    var msg = pv.err ? pv.err : !res ? 'Drawing the email tile…' : (res.note || '');
    var surf = res && res.email;
    if (!msg && (!surf || !surf.html)) msg = surf && surf.error ? 'The email tile could not be drawn: ' + surf.error : 'Nothing came back for the email tile.';
    if (msg) { byMsg('email', msg, !!pv.err || !!(surf && surf.error)); if (clip) { clip.innerHTML = ''; clip.style.height = ''; } M.by.shown = ''; M.by.fr = null; }
    else if (clip && M.by.shown !== surf.html) {
      M.by.shown = surf.html;
      var fr = document.createElement('iframe');
      fr.className = 'asf2-by-if is-next'; fr.name = 'ix-preview';
      fr.setAttribute('title', 'Email byline preview'); fr.setAttribute('sandbox', 'allow-same-origin');
      fr.setAttribute('scrolling', 'no'); fr.setAttribute('tabindex', '-1');
      fr.style.width = HC.pvWidths.email.desktop + 'px';
      fr.addEventListener('load', function () {
        try { fr.__pvMarks = isolateTile(fr.contentDocument); } catch (e) { fr.__pvMarks = null; }
        Array.prototype.forEach.call(clip.querySelectorAll('iframe'), function (o) { if (o !== fr) o.remove(); });
        fr.classList.remove('is-next'); M.by.fr = fr;
        byRefits(fr);
      });
      clip.appendChild(fr);
      fr.srcdoc = surf.html;
    }
    // web: the article page head
    var wclip = q('[data-a2-by-clip="web"]');
    if (wclip) {
      if (!res) { byMsg('web', pv.err ? '' : 'Waiting for the preview…', false); }
      else if (!res.articleUrl) { byMsg('web', 'The article page exists once the article is saved. Until then only the email shows here.', false); wclip.innerHTML = ''; wclip.style.height = ''; M.by.page = { url: '', state: 'none', el: null }; }
      else if (M.by.page.url !== res.articleUrl || !M.by.page.el || !wclip.contains(M.by.page.el)) byLoadPage(wclip, res.articleUrl);
    }
    byApplyPage();
    byFit();
  }
  function byLoadPage(wclip, url) {
    wclip.innerHTML = '';
    byMsg('web', 'Loading the article page…', false);
    var fr = document.createElement('iframe');
    fr.className = 'asf2-by-if'; fr.name = 'ix-preview';   // ix-perf-site v1.0.1 counts nothing in a frame of this name
    fr.setAttribute('title', 'Article page byline preview'); fr.setAttribute('scrolling', 'no'); fr.setAttribute('tabindex', '-1');
    fr.style.width = HC.pvWidths.web.desktop + 'px';
    M.by.page = { url: url, state: 'loading', el: fr };
    var mine = M;
    fr.addEventListener('load', function () {
      var tries = 0;
      (function wait() {
        if (M !== mine || M.by.page.el !== fr) return;
        var doc = null;
        try { doc = fr.contentDocument; } catch (e) { doc = null; }
        if (doc && doc.URL === 'about:blank') return;   // v1.0.59: the frame's first, blank load
        if (!doc) { M.by.page.state = 'blocked'; byMsg('web', 'The article page is on another address, so it cannot be shown here.', true); return; }
        var art = doc.querySelector('.ixr-art');
        if (!art) { if (++tries < 40) { setTimeout(wait, 250); return; } M.by.page.state = 'missing'; byMsg('web', 'The article page did not draw its head (ix-article not found on it).', true); return; }
        isolateHead(doc, art);
        M.by.page.state = 'ready';
        byMsg('web', '', false);
        byApplyPage();
        byRefits(fr);
      })();
    });
    wclip.appendChild(fr);
    pvLoadPage(fr, url, function (t) { if (M.by.page.el !== fr) return; M.by.page.state = 'missing'; byMsg('web', t, true); });   // v1.0.59
  }
  // V7 · the page's own byline drawing (ix-article v1.0.21 window.IXArticle.byline), fed the form's unsaved byline.
  function applyBylineTo(doc, art) {
    var win = doc && doc.defaultView, X = win && win.IXArticle;
    if (!X || typeof X.byline !== 'function') return 'The article page needs ix-article v1.0.21 to follow byline edits; until then it shows the saved byline.';
    var bl = byForPage(), sig = JSON.stringify(bl);
    if (art.__a2bySig === sig) return '';
    art.__a2bySig = sig;
    var old = art.querySelector('.ixr-by'), el = X.byline(bl);
    if (old && el) old.parentNode.replaceChild(el, old);
    else if (old) old.remove();
    else if (el) {
      var after = art.querySelector('.ixr-sub') || art.querySelector('.ixr-h');
      if (after) after.parentNode.insertBefore(el, after.nextSibling); else art.insertBefore(el, art.firstChild);
    }
    return '';
  }
  function applyWordsTo(doc, art) {
    var a = A();
    var h = art.querySelector('.ixr-h');
    if (h && h.textContent !== String(a.name || '')) h.textContent = String(a.name || '');
    var subT = String(a.subtitle || '').trim(), sub = art.querySelector('.ixr-sub');
    if (subT && !sub && h) { sub = doc.createElement('div'); sub.className = 'ixr-sub'; h.parentNode.insertBefore(sub, h.nextSibling); }
    if (sub) { if (subT) { if (sub.textContent !== subT) sub.textContent = subT; sub.style.removeProperty('display'); } else hideEl(sub); }
  }
  function byApplyPage() {
    var p = M.by.page;
    if (!p || p.state !== 'ready' || !p.el) return;
    var doc = null;
    try { doc = p.el.contentDocument; } catch (e) { return; }
    var art = doc && doc.querySelector('.ixr-art');
    if (!art) return;
    applyWordsTo(doc, art);
    M.by.pageNote = applyBylineTo(doc, art);
    byMsg('web', M.by.pageNote, false);
  }
  function byRefits(fr) {
    byFit();
    [500, 1500, 4000].forEach(function (ms) { setTimeout(function () { if (M && benchOn()) byFit(); }, ms); });
    try {
      var d = fr.contentDocument, t = null;
      if (d && !d.__a2byLoads) {
        d.__a2byLoads = true;
        d.addEventListener('load', function () { if (t) return; t = setTimeout(function () { t = null; if (M && benchOn()) byFit(); }, 120); }, true);
      }
    } catch (e) {}
  }
  // The band to show from each frame: from the top of the headline to the bottom of the byline (or of the
  // subtitle / headline when no byline prints), across the tile or the article column. In the frame's own pixels.
  function byCrop(fr, isPage) {
    var doc = null;
    try { doc = fr.contentDocument; } catch (e) { return { err: 'blocked' }; }
    if (!doc || !doc.body) return null;
    var pad = HC.byPad, head, end, col;
    if (isPage) {
      var art = doc.querySelector('.ixr-art'); if (!art) return { err: 'column' };
      col = (art.closest('.ixr-tile') || art).getBoundingClientRect();
      head = art.querySelector('.ixr-by');                     // v1.0.28: the byline only
      if (!head) return { err: 'none' };
      end = head;
    } else {
      var mk = fr.__pvMarks;
      if (!mk || !mk.a || !mk.z) return { err: 'block' };
      var r = doc.createRange(); r.setStartAfter(mk.a); r.setEndBefore(mk.z);
      col = r.getBoundingClientRect();
      if (!doc.querySelector('[' + HC.byMarks.attr + '="' + HC.byMarks.head + '"]')) return { err: 'marks' };
      head = doc.querySelector('[' + HC.byMarks.attr + '="' + HC.byMarks.byline + '"]');   // v1.0.28: the byline only
      if (!head) return { err: 'none' };
      end = head;
    }
    var hr = head.getBoundingClientRect(), er = end.getBoundingClientRect();
    var top = Math.max(col.top, hr.top - pad), bot = Math.min(col.bottom, Math.max(er.bottom, hr.bottom) + pad);
    if (!(col.width > 20) || !(bot - top > 10)) return null;
    // v1.0.28 — across the byline's own words (not the whole tile), so it can show at its real size
    var tr = null;
    try { var rg = doc.createRange(); rg.selectNodeContents(head); tr = rg.getBoundingClientRect(); } catch (e) { tr = null; }
    var x = col.left, w = col.width;   // v1.0.29: the whole tile or column wide; the clip below hides what is beside it
    if (tr && tr.width > 20 && tr.width + 6 * pad < w) { var cx = tr.left + tr.width / 2; x = Math.max(col.left, cx - w / 2); }
    return { x: x, y: top, w: w, h: bot - top };
  }
  function byFit() {
    if (!benchOn()) return;
    var shown = [];   // v1.0.30: { clip, fr, h, t } for each box that shows a band, made one height below
    [['email', M.by.fr], ['web', M.by.page.state === 'ready' ? M.by.page.el : null]].forEach(function (p) {
      var clip = q('[data-a2-by-clip="' + p[0] + '"]'), fr = p[1];
      if (!clip || !fr || !clip.contains(fr)) return;
      var isPage = p[0] === 'web';
      var w = isPage ? HC.pvWidths.web.desktop : HC.pvWidths.email.desktop;
      if (fr.style.width !== w + 'px') fr.style.width = w + 'px';
      fr.style.height = (contentH(fr) || 200) + 'px';
      var rc = byCrop(fr, isPage);
      if (!rc || rc.err) {   // never the whole page instead: say so
        fr.style.visibility = 'hidden'; clip.style.height = '';
        if (rc && rc.err === 'none') {   // v1.0.28: nothing prints, and that is the truth, not a fault
          var bm = byModel();
          byMsg(p[0], bm.none ? 'No byline prints.' : !bm.writers.length ? 'No writer yet, so no byline prints.' : 'Updating\u2026', false);
          return;
        }
        byMsg(p[0], !rc ? 'The byline could not be measured on this ' + (isPage ? 'page.' : 'tile.')
          : rc.err === 'marks' ? 'This email version has no byline marks yet, so the byline cannot be cut out. Point its DESIGNS row at the A3 template (email-… with data-ix-cut).'
          : rc.err === 'block' ? 'The tile’s block markers were not found, so the tile cannot be shown.'
          : 'The article column was not found on its page.', true);
        return;
      }
      byMsg(p[0], isPage ? M.by.pageNote : '', false);
      fr.style.visibility = '';
      var box = clip.parentNode, D = Math.round(((box && box.clientWidth) || 330) * 0.9) || 300;           // v1.0.29: 90% of the box at most
      var s = Math.min(1, D / rc.w), ox = 0;                                                                      // v1.0.28: real size
      clip.style.width = Math.round(rc.w * s) + 'px';                                                             // v1.0.29: the clip is as wide as what it shows, centred by CSS
      var t = 'scale(' + s + ') translate(' + (-rc.x) + 'px,' + (-rc.y) + 'px)';
      var fw = parseFloat(fr.style.width) || w, fh = parseFloat(fr.style.height) || 0;   // v1.0.29: nothing beside the band shows
      fr.style.clipPath = 'inset(' + Math.max(0, rc.y) + 'px ' + Math.max(0, fw - rc.x - rc.w) + 'px ' + Math.max(0, fh - rc.y - rc.h) + 'px ' + Math.max(0, rc.x) + 'px)';
      shown.push({ clip: clip, fr: fr, h: Math.round(rc.h * s), t: t });
    });
    // v1.0.30 — one height for both white areas, each band centred in its own
    var H = 0;
    shown.forEach(function (x) { H = Math.max(H, x.h); });
    shown.forEach(function (x) {
      var oy = Math.round((H - x.h) / 2);
      x.fr.style.transform = 'translate(0,' + oy + 'px) ' + x.t;
      x.clip.style.height = H + 'px';
    });
    // and the two boxes match even when one shows a message instead of a band
    var bx = qa('[data-a2-by-bx]');
    bx.forEach(function (b) { b.style.minHeight = ''; });
    var BH = 0;
    bx.forEach(function (b) { BH = Math.max(BH, b.offsetHeight); });
    if (BH) bx.forEach(function (b) { b.style.minHeight = BH + 'px'; });
  }

  /* ════════════════════════════════════════════════════════════
     HOOKS ta-asf calls
     ════════════════════════════════════════════════════════════ */
  function connect(bridge) {
    B = bridge;
    S = bridge.state;
  }
  function hasPending() { return !!(M && S && S.hydrated && changeList().length); }
  function onSaveState() { if (M) renderBar(); }
  function onClose() {
    if (window.IxArticleStart && typeof window.IxArticleStart.onClose === 'function') { try { window.IxArticleStart.onClose(); } catch (e) {} }   // v1.0.46
    if (M && M.pv) clearTimeout(M.pv.timer); M = null;
  }

  // ta-image-gen hands its result to setMainImageFromMedia. On the
  // Article form that result joins the tray instead (ruled 24 Sept):
  // AI badge, unused until the operator places it.
  function addGeneratedImage(media) {
    if (!media || !media.mediaId) return false;
    B.registerSessionMedia({ mediaId: media.mediaId, name: media.name || '', imageUrl: media.imageUrl || '', originalFilename: media.name || '' });
    if (M) M.aiImages[media.mediaId] = true;
    B.render();
    setTimeout(function () { B.toast('Generated image added to Images \u2014 unused until you place it', 'success'); }, 60);
    return true;
  }

  /* v1.0.51 — Compare with print, full screen (ix-print-compare). The screen reads the form through get() and
     changes it only through set() and addPrintPhoto(), so every change is a normal one. */
  function compareOn() { return !!(S && S.printSource && S.printSource.pdfUrl && window.IxPrintCompare); }
  function compareGet() {
    var a = A(), idx = mediaIndex(), out = [], seen = {}, n = 0;
    var add = function (id, role) {
      if (!id || seen[id]) return;
      var m = idx[id]; if (!m || !m.url) return;
      seen[id] = 1; out.push({ id: id, url: m.url, role: role, n: ++n });
    };
    add(M && M.roles ? M.roles.main : a.mainImageMediaId, 'main');
    inlineOrder().forEach(function (id) { add(id, 'inline'); });
    var lim = counterSpec('name');
    return { name: a.name || '', subtitle: a.subtitle || '', writerName: a.writerName || '', cowriterName: a.cowriterName || '',
             bodyHtml: a.bodyHtml || '', headlineMax: (lim && lim.max) || 0, photos: out };
  }
  function compareSet(k, v) {
    if (k === 'name') { setField('name', String(v == null ? '' : v)); B.render(); return; }
    if (k === 'bodyHtml') {
      A().bodyHtml = String(v == null ? '' : v);
      IDX = null;
      reconcileBody();
      B.deriveDirtySections();
      B.render();   // syncBodyFromState() loads it into the editor
    }
  }
  var cmpAsk = null;   // v1.0.52 — one /article-preview ask per Compare open, shared by the Email tile and the page
  function compareAsk() {
    if (cmpAsk) return cmpAsk;
    var url = pvUrl();
    if (!url) return (cmpAsk = Promise.resolve({ err: 'TA_CONFIG.planList is not set, so the preview has no Data Worker to ask.' }));
    if (!M.pv) M.pv = freshPv();
    if (!NLP()) return (cmpAsk = Promise.resolve({ err: 'The preview engine (ix-nl-preview v1.0.0) is not on this page.' }));   // v1.0.58
    cmpAsk = NLP().ask(url, pvPayload())   // v1.0.58: the shared engine asks
      .then(function (x) {
        if (!x.ok) return { err: x.error };
        if (x.json.designId) M.pv.designId = x.json.designId;
        return { j: x.json };
      });
    return cmpAsk;
  }
  function comparePreview() {
    return compareAsk().then(function (x) {
      if (x.err) return { html: '', err: x.err };
      var e = x.j.email || {};
      return { html: e.html || '', err: e.error ? 'The Email tile could not be drawn: ' + e.error : '' };
    });
  }
  function comparePage() {
    return compareAsk().then(function (x) { return x.err ? { url: '', err: x.err } : { url: x.j.articleUrl || '', err: '' }; });
  }
  // v1.0.52 — the live page as Preview → Web draws it, with the form's current words; returns the parts Compare marks.
  function comparePagePrepare(doc) {
    var art = doc && doc.querySelector('.ixr-art');
    if (!art) return null;
    isolateHead(doc, art);
    doc.documentElement.style.removeProperty('overflow');
    applyWordsTo(doc, art);
    applyBylineTo(doc, art);
    var img = art.querySelector('.ixr-fig img, img.ixr-img');
    var a = A();
    if (img && !isPhotoEssay() && mainChanged()) {
      var src = thumbUrl(a.mainImageSrc || '');
      if (src && img.getAttribute('src') !== src) {
        img.removeAttribute('srcset'); img.removeAttribute('sizes');
        var pic = img.closest('picture'); if (pic) Array.prototype.forEach.call(pic.querySelectorAll('source'), function (s) { s.remove(); });
        img.setAttribute('src', src);
      }
    }
    return { art: art, head: art.querySelector('.ixr-h'), body: art.querySelector('.ixr-body'), mainImg: img };
  }
  function openCompare(grab, find) {   // v1.0.60: find = look for the photo at once
    if (!compareOn()) return false;
    cmpAsk = null;   // v1.0.52: a fresh ask for each open (the words may have changed)
    if (M.pv && M.pv.open) pvClose();
    return window.IxPrintCompare.open({
      source: S.printSource, startPage: S.printPage, grab: !!grab, find: !!find,
      get: compareGet, set: compareSet, addPhoto: addPrintPhoto,
      hasPhotos: function () { return trayIds().length > 0; }, noPhoto: S.mode === 'create' ? runWithoutPhoto : null,   // v1.0.60
      preview: comparePreview, isolate: isolateTile,
      page: comparePage, pagePrepare: comparePagePrepare,   // v1.0.52
      sourceTag: 'ta-asf-article-v' + VERSION,
      onClose: function () { if (B) B.render(); }
    });
  }

  /* v1.0.12 — a photo made from the print page (ta-asf v1.12.7 print
     panel, ix-print-photo). Main only when there is none. */
  function runWithoutPhoto() {   // v1.0.60
    S.noPhoto = true;
    B.render();
    B.toast('This story runs without a photo. The form no longer asks for one.', 'success');
  }
  function addPrintPhoto(media) {
    if (!media || !media.mediaId) return false;
    var cutOut = media.fromPrint === true;   // v1.0.60: the printed photo itself, not a generated one
    B.registerSessionMedia({ mediaId: media.mediaId, name: media.name || '', imageUrl: media.imageUrl || '', originalFilename: media.originalFilename || media.name || '' });
    var madeMain = false;
    if (M) {
      if (!cutOut) M.aiImages[media.mediaId] = true;
      if (!isPhotoEssay() && !M.roles.main) {
        M.roles.main = media.mediaId;
        if (M.roles.og === M.roles.main) M.roles.og = null;
        madeMain = true;
      }
    }
    IDX = null;
    B.render();
    setTimeout(function () {
      B.toast(madeMain
        ? (cutOut ? 'The photo from the printed page' : 'Generated photo') + ' was added to Images and set as Main \u2014 press Save to put it on the article'
        : (cutOut ? 'The photo from the printed page' : 'Generated photo') + ' was added to Images \u2014 click Main on it to use it, then Save', 'success');
    }, 60);
    return true;
  }

  /* v1.0.11 — the replaced inset photo is archived only after ta-asf
     announces a VERIFIED article save (inbx:asset-saved fires before the
     form closes). Scenario K's archive route; mediaPatched must be 1. */
  window.addEventListener('inbx:asset-saved', function (ev) {
    var p = PENDING_ARCHIVE, d = (ev && ev.detail) || {};
    if (!p || (d.assetType && d.assetType !== 'article')) return;
    if (p.articleId && d.itemId && d.itemId !== p.articleId) return;
    PENDING_ARCHIVE = null;
    var c = (B && B.cfg.tenant.cfg && B.cfg.tenant.cfg()) || window.TA_CONFIG || {};
    fetch(c.makeAttachFiles, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, ixLabel: 'Archive old inset photo',
      body: JSON.stringify({ mode: 'archive', mediaIds: [p.mediaId], titleSlug: c.titleSlug || null, mediaCollId: (c.wfColl || {}).media || '', assetType: 'article' })
    }).then(function (r) {
      return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { ok: r.ok, j: j }; });
    }).then(function (x) {
      if (x.ok && x.j && x.j.ok === true && Number(x.j.mediaPatched) === 1) {
        if (B) B.toast('The old inset photo (' + p.name + ') is archived. It can be set back to Available any time.', 'success');
      } else {
        throw new Error((x.j && x.j.error) || 'Scenario K did not confirm it');
      }
    }).catch(function (e) {
      if (B) B.toast('NOT ARCHIVED: the old inset photo (' + p.name + ') is still Available \u2014 ' + ((e && e.message) || e) + '. The article itself saved.', 'error');
    });
  });

  window.InbxASFArticle = {
    version: VERSION,
    connect: connect,
    render: render,
    handle: handle,
    save: save,
    hasPending: hasPending,
    onSaveState: onSaveState,
    onClose: onClose,
    addGeneratedImage: addGeneratedImage,
    addPrintPhoto: addPrintPhoto,   // v1.0.12
    draftPhotos: draftPhotos,       // v1.0.55
    openCompare: openCompare,       // v1.0.51
    // Read-only, for console checks and tests. Never write through it.
    _debug: function () { return M; }
  };

  // ta-asf may already be open (script order on the page). Repaint.
  try {
    if (window.InbxASF && window.InbxASF.isOpen && window.InbxASF.isOpen() &&
        window.InbxASF._internal && window.InbxASF._internal.render) {
      window.InbxASF._internal.render();
    }
  } catch (e) {}
})();
