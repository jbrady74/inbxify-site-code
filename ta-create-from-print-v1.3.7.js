/* ta-create-from-print-v1.3.7.js
   ════════════════════════════════════════════════════════════════
   ta-create-from-print-v1.3.7.js
   INBXIFY TA Studio · Create from print (P1 + P2)

   v1.3.7 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The matched folder's photos (IxUc.faces, ix-uc v1.1.0).

   v1.3.6 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — CAPTIONS FROM THE PUBLISHER'S TEXT FILE.
     Ruled (Jeff, 29 Dec): drafts fill photo captions from the publisher's text file. They sit in its notes
     (MEDIA source-metadata, notes), as lines "Photo: <which>" then "Caption: <words>".
       · captionsFor(images, texts) returns { captions: { mediaId: words }, left: [words] }. A caption goes to the photo
         whose file name carries the words after "Photo:" (else the caption's own names). One photo each, and only
         when one photo is clearly the best. A caption with no "Photo:" line goes in only when the folder holds one
         photo. The rest come back in left, to be shown to a person: never a guess.
       · The words are the publisher's own; only doubled spaces are closed up.
       · photoMatch's folders carry captions from it, and captionsLeft. A caption already on the photo wins.
       · openDraft hands a new draft's captions to the form. They were kept on the draft but never passed on. They
         show as unsaved changes; Save writes them to MEDIA.
     HARDCODING: HC-P-FIP-10 the words that start a line: Photo, Image or Picture, and Caption (CAP_PHOTO, CAP_WORDS);
       at least half the words after "Photo:" must be in the file name (CAP_MIN).

   v1.3.5 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — ONE PHOTO MATCH FOR A STORY.
     Ruled (Jeff, 29 Dec): a draft takes every photo in its folder, never a guess between two folders, and Match
     photos again on a draft card uses the same rule. Two public additions, one fix:
       · photoMatch(allocation, files): the folder(s) whose photos belong to this print item, from the same ranking
         the palette uses. { state: 'one' | 'two' | 'none', folders: [{ label, key, score, ids, media, captions }],
         textFolder }. 'one' takes every photo of the folder (and loose photos named after the story), in file-name
         order. 'two' when a second folder fits nearly as well: the person picks. A folder that holds only photos
         counts when its name carries the headline (the drafting job used to see only folders with a text file).
       · openDraft also opens a draft kept from the form when it belongs to a print item, so the finished article is
         linked to that item (it was not), and passes on "runs without a photo" (noPhoto).
     HARDCODING: HC-P-FIP-4 a second folder is a rival within 0.12 of the best (RIVAL_WITHIN), unless only the best
       one carries the printed headline exactly; a folder with photos must carry 0.6 of the headline when another
       folder already holds the story's text.

   v1.3.4 (3 Dec 2026, ASF Rethink C2) — openDraft hands the print item's section to the form (draftSection), and
     the form (ta-asf v1.12.34) applies the start screen's rules to a draft: headline kept whole when it fits,
     teasers within their limits, the section picked by name. Nothing else changes.

   v1.3.3 (3 Dec 2026, ASF Rethink C2 · Drafts tab) — A DRAFT OPENS THE FORM WITH THIS FILE'S WRITE-BACK.
     Ruled (Jeff, 3 Dec): Finish on an article draft opens the full form, filled in from the draft; the print item's
     link goes through this file's write-back (allocation id = the draft's allocId). One public addition:
       · openDraft({ draft, jumpTo, onDone }): opens the Asset Form on a new article with no start screen (the job
         already did its match), filled from draft.data (prefill with the Print source, the Intake files, the print
         page for Compare with print) and the draft (ta-asf v1.12.32 deletes it once the article is confirmed). When
         the article is created, startWrite links the print item exactly as Build does: retries, the palette for a
         failure, the fix by hand. A draft with no print item (kept from the form) has no write-back.
     Nothing else changes. HARDCODING: none new.

   v1.3.2 (3 Dec 2026, ASF Rethink C1b · The drafting job) — THE MATCH CAN RUN WITHOUT A PALETTE.
     The drafting job (ix-draft-job v1.0.0) drafts a whole print issue after Intake Review's Finish and must find
     each article's Intake files the way Create from print does. Two functions are now public, and nothing the
     palette or the start screen does changes:
       · filesFrom(answer): the Intake pool answer (Data Worker /intake or Scenario I) as this file's file list,
         this title's waiting files only. loadPool uses it.
       · rank(allocation, files): the same ranking match() makes (headline, byline, photo count, the key word,
         the boilerplate and rarity weights), for one print item, with no state left behind and no picture pass.
         Returns { top: { label, score, reasons, hasText } | null, proposal: [file ids], found, textIds, imageIds }.
     match() is split in two (rankCore, then the picture pass) so both use one ranking. HARDCODING: none new.

   v1.3.1 (2 Dec 2026, ASF Rethink A5b · Compare with Print) — AN UPLOADED PDF IS A PRINT SOURCE.
     A job from the start screen may carry localPdf { key, pages, name } (ix-article-start v1.0.4): a PDF the
     user uploaded, open in ix-pdf-pager under its local key. With no stored print PDF, the form's print
     source is that file (plain: true, so it reads "Your PDF", not an issue), and Compare with print works
     in this session. A print item linked to the upload still wins. Nothing is written for it: the key
     lives only in this page. Nothing else changes.

   v1.3.0 (2 Dec 2026, ASF Rethink A5 · Start screen) — THE PALETTE MOVES INTO THE FORM.
     Ruled (Jeff, 2 Dec): every new article starts on the New Article Record form's start screen, and
     Create from print's own palette is retired. This file keeps everything behind it: the Intake pool and
     the headline match, the "is there already an article?" check, the picture pass, and the write-back
     (link the print item, fill the Picker tile, retry, say how to fix by hand).
       · open(job) (the Allocator's Create, the Picker's cfp_alloc address) no longer draws the palette. It
         opens the Asset Form with start: { source: 'print', job }, so the start screen opens at step 2
         with this print item picked. Needs ta-asf v1.12.31 and ix-article-start v1.0.0. With an older
         ta-asf (no startApply) it falls back to the v1.2.16 palette, unchanged.
       · attach(job, onChange): the start screen's engine. The same state as the palette (pool, ranked,
         proposal, picked, existing), with no palette: every change calls onChange. job.noLink: an upload,
         screenshots or picked pages, not linked to a print item; matched against Intake and existing articles
         by the headline read, and nothing is written back. job.upload: not from print at all (no Print source,
         no print page in the form).
       · build({ linkOnly: true }): the form already holds the words and files; only the print link is added.
       · build({ prefill }) in the form: hands the words, the ticked files, the print source and the
         write-back hooks to the open form (InbxASF.startApply) instead of opening a second form.
       · The palette is mounted only after Save, to show the link and tile steps (and their fixes), exactly
         as before. A form closed before Save leaves nothing behind.
       · titleScore(a, b): the headline likeness used for "is there already an article", for the start
         screen's upload-to-print match.
     HARDCODING: none new.
   Companion CSS: ta-create-from-print-v1.1.0.css (unchanged; the write
   panel's few rules are injected by this file, like the v1.2.0 block)
   Needs ix-print-photo v1.0.1 (JS; CSS v1.0.0) on the page.
   Needs ix-transcribe v1.1.2 and ix-pdf-pager v1.1.0 for Build with text.

   v1.2.16 (1 Dec 2026) — the Intake pool (Scenario I, 10 Make credits a
     call) is read through ix-intake-read-v1.0.0.js: no call from a robot
     browser, one answer per title per minute shared with the other
     panels, 12 calls per tab in 5 minutes at most. Opening reads the
     shared answer; Try again reads fresh. Old direct call if the helper
     is not on the page.

   v1.2.15 (18 Nov, Content Home S12) — Headers = Add, and the reader still
     returned a long body with no header (ix-transcribe v1.1.2 headersMissing):
     the toast says so when the form opens, so it is never silent.
     HARDCODING: none.

   v1.2.14 (18 Nov, Content Home S12) — PAGES YOU CAN SEE; NOTHING CUT SHORT.
     Jeff (18 Nov, Test 1 on "Meet the Rojas Family"): the panel said the
     print item had no stored PDF page and offered only page 8, though the
     palette itself shows "PDF pages 8–9 · printed p.8"; choosing pages was
     guesswork.
     · The panel is given the palette's own first PDF page (startPage),
       so the pages carry their printed numbers and the warning goes.
     · ix-transcribe v1.1.1's page picker replaces From/To and add a page.
     · If the reader says the article goes on past the chosen pages,
       nothing is built: the next page is chosen for you and the panel
       says so, with "Read and build" again or "Build with what was read".
     · The Asset Form is told the body came from the reader
       (bodyFromReader), so its own AI assist leaves the headers alone and
       only fills empty fields: the Headers rule you set is the only one.
     HARDCODING: none new.

   v1.2.13 (17 Nov, Content Home S12) — READING RULES BEFORE THE READ;
   EVERY PAGE OF THE PRINT ITEM.
     Jeff (17 Nov): the user sets the transcription rules after picking
     the source; an article can run past two pages; recipes, steps and
     numbered items must come out whole.
     · Build with text only (and Build from photos and the print text)
       now opens ix-transcribe's Reading rules panel in the palette:
       Kind, Headers, Fields, and Pages. Pages starts at the print item's
       whole printed range (8–11 reads four pages, not two), shown with
       the PDF pages and thumbnails; + add a page for a jump; View pages
       opens the page-turner. "Read and build" reads with those rules and
       opens the Asset Form filled in. cancel closes the panel and puts
       its choices back.
     · If the reader runs out of room the toast says where it stopped and
       the form still opens with what was read, so nothing is dropped
       quietly. A failed read creates nothing; the panel stays open with
       Build with no text beside it.
     · The photo matcher reads the print item's whole printed range too
       (up to 6 pages, HC-P-CFP-26); it read only the first two before.
     · The reader code moved into ix-transcribe (readPdf); HC-P-CFP-25
       (the draw width) is now HC-IXT-3 there.
     HARDCODING: HC-P-CFP-24 the button words (unchanged); HC-P-CFP-26 the
     photo matcher's page cap, 6.

   v1.2.12 (17 Nov, Content Home S12) — BUILD WITH TEXT ONLY: THE
   TRANSCRIBER READS THE PRINT PAGE.
     Jeff (17 Nov): use the Transcriber engine; the no-files button read
     wrongly ("with no files" opened a blank form, and the text is on the
     print page). Gardener News will use this often.
     · When no ticked file carries text (nothing ticked, or photos only),
       Build reads the article off the print page with the Transcriber
       engine (ix-transcribe, the same prompt the Transcriber uses). It
       sends the print item's page (both pages when the print item spans
       two, or when Show the spread is on), the print title so only that
       article is taken, and the PDF's own text layer when it has one, to
       spell names exactly. The Asset Form then opens with title, writer,
       teaser, short summary and body filled in, the ticked photos as
       before, and Compare with print alongside. You check it and Save.
     · Button words: "Build with text only" (nothing ticked), "Build from
       N photo(s) and the print text" (photos only), "Build the article
       from N file(s)" (a text file ticked: unchanged, nothing is read).
     · While it reads, the button says "Reading the print page…" and the
       palette stays open. If the read fails, nothing is created and the
       toast says why, with "Build with no text" offered so you can still
       open the form and type it.
     HARDCODING: HC-P-CFP-24 the button words (updated). The engine's own
     values are ix-transcribe's (HC-IXT-1, HC-IXT-2).

   v1.2.11 (16 Nov, Content Home S12) — BUILD WITH NO INTAKE FILES.
     Jeff's ruling (16 Nov): a photo is not always required; Create from
     print MUST let you build an article with no Intake files. Found in
     S12 Test 4: with nothing in Intake for "A Peek Into Peptides" the
     Build button stayed disabled ("Build the article from 0 files") and
     there was no way forward.
     · Build is always on. With no files ticked it reads "Build the
       article with no files" and opens the Asset Form in create mode with
       no prefilled media, the print page alongside (Compare with print,
       as before), so the words can be typed or pasted from the page.
       The link back to the print item and the tile fill run the same way.
     · Ticking files works exactly as before.
     HARDCODING: HC-P-CFP-24 the button words for no files.

   v1.2.10 (16 Nov, Content Home S12) — THE TILE FILL GOES THROUGH ix-content, NOT SCENARIO 124.
     Found in S12: this was the last page still writing NL-BLOCKS through
     Scenario 124 (TA_CONFIG.makeBlockWriter, op fill). Jeff said yes to
     moving it (16 Nov), so 124's tile routes can be switched off.
     · FILL. The plan is read fresh first (/plan-board, which carries each
       tile's version). A tile already holding the article passes; a tile
       gone or holding another article stops, as before. Then ONE update to
       ix-content POST /nl-blocks/batch: the tile's article field (from the
       board, accepts.article) with the version just read, signed with the
       staff login. Webflow first, then D1, as every other tile write.
     · TOAST-TRUTH. Filled only when the row ix-content stored holds the
       article. A changed tile (stale) is tried again after a fresh read.
       A released or sent issue stops with ix-content's sentence (the same
       release check 124 made). Any other refusal stops, naming it.
     · No Make queue any more, so the "Make queued the fill" outcome and
       the 410 / "Accepted" handling are gone; the messages name ix-content
       where they named Scenario 124.
     · Deleted, uncalled after this change: send(), sendOne(), batchUrl(),
       BATCH_URL_CEILING. TA_CONFIG.makeBlockWriter is no longer read here.
     Nothing else changes. HARDCODING: none new.

   v1.2.9 (13 Nov, Content Home S6) — OPEN THE CREATE FORM FROM THE ADDRESS.
     The Picker's "+ New event" / "+ New listing" (ipp-picker v1.76) open
     this page in a new tab as ?asf_new=event or ?asf_new=realestate. On
     load the parameter is taken off the address and the ASF opens in
     create mode for that type (InbxASF.open). When the form closes
     after a create, a toast says to go back to the plan tab, whose
     shelf re-reads on its own. Any other value of asf_new is ignored
     with a toast. Nothing else changes. HC-P-CFP-19: the types accepted
     (event, realestate; article and ad are allowed by the ASF but no
     caller sends them yet, so they are not accepted here).

   v1.2.8 (11 Nov, Grab from print + the spread) — SHOW THE SPREAD.
     Jeff's photo crossed two pages and the box could only take one.
     · The page bar gains a "Show the spread" tick. With it on, the page
       you are viewing and the next are drawn side by side as one picture
       (IxPrintPhoto.stitch), so Missing photo can box across the gutter.
       Turn to the left-hand page first (ruled 11 Nov).
     · Turning it on or off clears a box in progress. Open full size
       opens the left-hand page.

   v1.2.7 (11 Nov, Print Photo on Edit Article) — THE PHOTO TOOLS MOVE
     OUT TO ix-print-photo. Spec: Print-Photo-Edit-Article-Scoping-v0_1.md
     (decisions 1 to 5 YES, Jeff 11 Nov).
     · "Missing photo? Select it on the page", the box, Find the source,
       Save the crop, the Generate window, the prompt, the Flux call and
       Scenario L's createGeneratedMedia now live in ix-print-photo, so
       the Edit Article print panel can use the same code. This file
       keeps one session (S.pp) and what happens after Use this photo:
       the photo joins the palette's Generated group, ticked, and
       InbxASF.addMedia registers it with the Asset Form, as before.
     · The Generate prompt now asks for each person's build, with arms
       and hands to match (ix-print-photo v1.0.0). Nothing else the
       operator sees changes.
     · Their CSS left this file's injected block for
       ix-print-photo-v1.0.0.css; the v1.2.2 page-fit and text-tile
       rules stay injected here (pageCss).
     · If ix-print-photo is not on the page, the page bar says so in
       place of the Missing photo button. Everything else still works.
     HARDCODING
       HC-P-CFP-20 to 22 move to ix-print-photo with their ids.
       LOOKUP_URL (the old Google Images address, unused since v1.2.1)
       is removed. HC-P-CFP-16 stays here for the picture pass only.

   v1.2.6 (9 Nov, Content Home S3) — THE LINK GOES TO ix-content, NOT 103B.
     Make before break (Jeff, 9 Nov): Webflow stays the master; ix-content
     writes the print item's asset field in Webflow, publishes, stores the
     row in D1 and answers with the row as stored.
     · Both link paths (after an article is built, and Link existing
       articles) post to TA_CONFIG.contentUrl + /allocations/batch, signed
       with the staff member's Memberstack token.
     · The version each link sends is read from ix-content just before the
       write (quietly, no progress card). A link writes one field the
       operator has just chosen, and v1.2.5's ruling stands: writing the
       same value again is safe, so each retry reads the version again.
     · The asset- field rule 103B enforced stays here: only a Reference
       field whose slug starts "asset-" may be linked (ix-content checks
       the field exists and is a Reference).
     · A refusal ix-content gives before sending (wrong title, bad field)
       stops at once; a row changed since the read is retried; an answer
       that may or may not have landed is retried, because the same value
       is written again.
     Retries, messages and the fill (124) are unchanged.

   v1.2.5 (8 Nov) — A FAILED WRITE IS RETRIED, THEN EXPLAINED IN FULL.
     What happened (8 Nov, WLN-124A): two runs created their articles and
     linked them, then Scenario 124 answered HTTP 500 (its release check
     timed out; fixed in Scenario 124 v2.27 and the Data Worker's Release Check Fix). The page
     said "Article created, but linked, but the tile was not filled", and
     "Try the link again" re-sent the link that had already landed.
     Jeff's rulings, 8 Nov:
       1 · THE PAGE RETRIES ONLY THE FAILED STEP ITSELF. The steps are
           link (103B), fill (124) and read (the Data Worker shows both).
           A failed step is tried again on its own after 3, 10 and 30 s,
           4 tries in all, with a working panel that counts down. Link and
           fill write the same value again, so a resend is safe.
           Never resent: a Make 410 or plain-text "Accepted" (Make may still
           run the queued copy) and a 409 refusal. A Webflow refusal on the
           fill reads the plan once first: a deleted tile or one now holding
           another article stops at once. After the last try the plan is read
           to say what the tile holds now; if the write landed after all, it
           is a success.
       2 · EVERY FAILURE SAYS what failed, what was and was not written,
           and the exact fix by hand: collection, item, field and value
           (NL-BLOCKS item name from /plan-board slots[].name, from the Data Worker's Release Check Fix; until then the row is named by tile and item id;
           ALLOCATIONS item by print title; field from linkFields.article /
           accepts.article). Cases: link failed, tile not filled, released
           (Unlock on Compile, then Place article), tile gone, tile taken,
           queued (Check the plan again), read-back lag (refresh the Picker).
           The old fail() prefix that doubled the wording is gone; the Asset
           Form's own toast gets one clause.
       3 · ONCE AN ARTICLE EXISTS: one button named for the step ("Fill the
           tile again", "Link it again", "Check the plan again") tries once
           more; Cancel becomes "Back to the Picker" (or "Back to the
           Allocator"). The Picker's Article ready · Place article (ipp-picker
           v1.53+) is named in the fix as the faster way.
     Success leads with what was done: "Placed “…” in tile 25 of WLN-124A,
     and linked it to its print item." Linking an existing article runs the
     same steps. The palette gets its ⓘ badge (system-wide standard).
     HARDCODING (provisional)
       HC-P-CFP-23 RETRY_PAUSES 3, 10, 30 s (4 tries); the fix wording.
       (The seed proposed HC-P-CFP-22; that id is taken by v1.2.4.)

   v1.2.4 (25 Oct) — THE PROMPT DESCRIBES THE PHOTO IN FULL.
     Jeff's first real test: the prompt was too thin, and Flux filled the
     gaps wrongly — a foyer opening onto another foyer with no outdoors,
     the arriving grandfather with no coat, the grandmother indoors in a
     huge coat, and on another run the woman arriving instead of greeting.
     Jeff had to write the detail by hand.
       · Claude now writes a long, exhaustive prompt (150-230 words):
         every person by position in the frame (left/centre/right,
         foreground/background), which way they face, back to camera or
         not, apparent age, skin tone, hair and every item of clothing
         including outerwear; who is inside and who is outside, who is
         arriving and who is greeting; what each person holds and does;
         what is seen through every door and window; the room's
         architecture, floor, props and where the light comes from.
       · max_tokens 600 → 1400 so a long prompt is never cut off.
       · "Rewrite the prompt" removed (Jeff, 25 Oct): you edit the prompt
         in the box and Generate uses it; the button only wiped your edits.
     HARDCODING (provisional)
       HC-P-CFP-22 prompt length 150-230 words; max_tokens 1400.

   v1.2.3 (25 Oct) — GENERATE WINDOW SIZING; GENERATED PHOTO REACHES THE FORM.
     1. Both photos in the Generate window fill their frames at the same
        scale. They used to show at the crop's own pixel size, so a small
        crop came up as a postage stamp.
     2. The prompt box grows to fit the whole prompt, with no scrolling
        inside it; the print photo's frame gives up the room.
     3. "Use this photo" hands the new MEDIA row to the Asset Form
        (InbxASF.addMedia, ta-asf v1.11.13+), so it is in Add from library
        without a page reload. Build already passes it with its URL;
        ta-asf v1.11.13 now registers it, so it lands in the tray.

   v1.2.2 (25 Oct) — NO SCROLLING TO REACH WHAT MATTERS; READABLE TEXT.
     Jeff: the Missing photo button sat below the page, off screen, and
     the text files were squeezed into small squares.
     1. The whole print page fits its column (no scroll), and "Missing
        photo? Select it on the page" sits in the page bar at the top,
        always in view; gold and primary when print shows more photos
        than were found.
     2. Text files take the full width of the files column, at 15px, with
        up to ~900 characters shown. Photos keep their square tiles.
     3. The tick no longer covers the first letters of a text file.

   v1.2.1 (25 Oct) — FIRST REAL RUN OF v1.2.0, FOUR FIXES.
     1. GENERATE DREW A DIFFERENT SCENE. The prompt told Claude "do NOT
        copy it: change the arrangement, props and people", so a family
        greeting at a front door by a Christmas tree came back as a kitchen
        table. Jeff wants a SIMILAR photo. The prompt now recreates the same
        scene — subject, action, setting, props, season, light, framing —
        with only the people made generic and any text or logos removed.
        Claude also returns what it sees, shown above the prompt, so every
        prompt can be traced to the photo.
     2. GENERATE NOW HAS ITS OWN WINDOW. Large modal over the palette: the
        print crop on the left, what Claude sees + the editable prompt, and
        the result on the right, with a moving placeholder while Flux works
        and the image appearing in its place. Use this photo closes it and
        ticks the photo in the palette.
     3. FIND THE SOURCE DID NOTHING (Google opened and sat there; pasting
        into Google Images is not dependable). The crop is now uploaded to
        Uploadcare (TA_CONFIG.uploadcarePublicKey) and Google Lens opens
        with it already searched (lens.google.com/uploadbyurl).
     4. THE DOONERS GUESS STILL PICKED MILA. In a small pool "meet" was as
        rare as "dooners", and ties went to the first word, so the gate
        demanded "meet". Generic headline words (meet, new, best, guide,
        tips, ways, how, why…) now weigh nothing, and ties go to the
        longer word. window.InbxCreateFromPrint.debug() prints the ranking.
     HARDCODING (provisional)
       HC-P-CFP-21 GENERIC headline word list; Google Lens URL.

   v1.2.0 (24 Oct) — MISSING PHOTOS: FIND THE SOURCE OR GENERATE ONE.
     D-CB-16/17 (Cadence-Board-Scoping v0.2 §07): a photo in print with no
     counterpart in the upload — usually designer-sourced stock — goes to
     Buy or Generate, never back to the publisher.
       · "Missing photo? Select it on the page" under the print page.
         Drag a box around the photo; the crop is cut from the page image.
       · FIND THE SOURCE copies the crop to the clipboard and opens Google
         Images in a new tab; Cmd+V there runs a reverse image search,
         whose results name the agency page to license it from. "Save the
         crop" downloads it for TinEye or any other lookup. No API key.
       · GENERATE A SIMILAR ONE shows the crop to Claude (PIC_MODEL via
         TA_CONFIG.anthropicProxy), which writes a Flux prompt for a photo
         doing the same job — subject, setting, season, mood — in the house
         photographic style, explicitly NOT a copy of the stock image. The
         prompt is editable; Generate runs the fluxgen Worker
         (TA_CONFIG.fluxGen) at the crop's shape. "Use this photo" makes
         an Available MEDIA row through Scenario L (TA_CONFIG.
         makeGenerateMedia, action createGeneratedMedia, provenance
         ai-flux-2-pro + prompt + "similar to print"), then ticks it here,
         so Build hands it to the form like any Intake photo.
     Styles for this block are injected by this file (no CSS bump).
     HARDCODING (provisional)
       HC-P-CFP-20 Flux long edge 1440, aspect clamp 1:2..2:1, grid 16;
                   minimum crop 40 px; Google Images URL for the lookup.

   v1.1.5 (24 Oct) — v1.1.4 STILL GUESSED MILA. Why: the four Dooner
     photos were loose files ("Dooner cover photo", "Dooner dogs"…), each
     counted as its own bundle, so "dooner" looked common (5 bundles)
     and the rarity weighting worked against the right word.
       · Rarity is now counted over bundles that hold TEXT only — the
         stories competing for the headline — not over loose photos.
       · The guess must contain the headline's most distinctive word.
         A text bundle that misses it (Mila has no "Dooners") has its
         headline score halved, so a shared "Meet" can never win.
       · Photo-only bundles and loose photos can no longer be "My guess".
         Instead, any of them whose file name matches the headline
         (60%+ on the distinctive words) is ticked alongside the guess,
         reason "File name matches the headline"; the picture pass then
         confirms or questions them as before.
     HARDCODING (provisional)
       HC-P-CFP-19 gate penalty 0.5; photo file-name match 0.6.

   v1.1.4 (24 Oct) — THE GUESS GOES BY THE DISTINCTIVE WORDS.
     "Meet The Dooners" was matched to the "Meet Mila" bundle: every
     headline word counted the same, so "Meet" alone made Mila and the
     Dooners score 0.5 each, and Lynn Bruggemann writes both columns.
     Ruled by Jeff 24 Oct: match on the distinctive words, fuzzily;
     common words like "Meet" must not decide it.
       · Each headline word is weighted by how rare it is in this
         title's Intake pool (inverse document frequency over each
         bundle's label, file names and text openings, squared). A word in many
         bundles ("meet", "neighbors") weighs almost nothing; a word in
         one ("dooners", "mila") carries the match.
       · Fuzzy: a word matches another at 80%+ letter similarity after a
         trailing "s" is dropped, scored by that similarity, so
         Dooner / Dooners / Dooners' all match.
       · The v1.1.1 boilerplate words and the title's own name still
         count zero. Weights and the byline / photo terms are unchanged.
     HARDCODING (provisional)
       HC-P-CFP-18 FUZZY_MIN 0.8, IDF floor 0.05.

   v1.1.3 (24 Oct) — THE PALETTE NOW REALLY HIDES WHEN THE FORM OPENS.
     "Build the article" opened the Asset Form underneath the palette,
     so it looked as if nothing happened. The palette is an .ix-overlay,
     and ix-modals v1.0.3 gives .ix-overlay display:flex !important at
     z-index 99999; hide() set display:none without !important, so it
     lost and the palette stayed on top of the form (z-index 10000).
     hide() now sets display none with !important and show() removes it.
     Found on the first real run (WLN November 2026, Meet The Dooners).

   v1.1.2 (13 Oct) — "SET IT ON THE ARTICLE" FROM THE PICKER.
     Ruled by Jeff 13 Oct: the Section is set only on the Article form.
     The Picker (ipp-picker v1.34) shows an article with no Section as
     "No Section · Set it on the article". When the ASF is not on the
     PubPlan page, that link comes here:
       ?ipp_edit=<ARTICLES id>&ipp_ret=<plan page path>
     This file opens that article in the ASF (mode edit) and, when the
     form closes (saved or not), goes back to ipp_ret. The return is
     same-site only (safeReturn). Nothing else in this file changed.
     No new hardcoding.

   v1.1.1 (8 Oct) — three faults from the first live run ("Dear Wyckoff
     Living Readers", p.5):
     1. OPENED ON THE COVER. Rows from issues built the old way have no
        pdf-page, and the palette fell straight to page 1. It now falls
        back to the printed page, exactly as the Allocator's own page
        button does (pdfPage, else page, else 1) — for the view, the
        picture pass and the printSource handed to the ASF.
     2. PHOTO CHECK REFUSED: "media_type should be image/jpeg, png, gif
        or webp". Intake images can arrive as other types (image/jpg,
        heic, avif, an untyped blob). Every candidate is now redrawn to
        a JPEG no wider than PIC_IMG_W before it is sent, which also
        keeps the request small. One image that cannot be drawn is left
        out; it no longer sinks the whole check.
     3. WRONG BUNDLE ("CAFS_July 2026", "Headline close to print"). The
        Word exports all begin with the publication's own name, so a
        printed headline containing that name ("Dear Wyckoff Living
        Readers") looked close to every bundle. Words that open most
        bundles in the pool (in 3+ bundles and 40%+ of them), and the
        words of TA_CONFIG.titleName when set, are now ignored when
        comparing headlines. Data-driven; no title is named in code.
     HARDCODING (provisional)
       HC-P-CFP-17 PIC_IMG_W 1024 px, JPEG quality 0.85; boilerplate
                   threshold 3 bundles and 40% of bundles.

   v1.1.0 (8 Oct) — P2 · THE PICTURE PASS. After the text match proposes
     a bundle, the palette shows the print page and the candidate photos
     to Claude (TA_CONFIG.anthropicProxy, PIC_MODEL) and asks which of
     those photos actually appear in the printed article and which is the
     lead. It SHARPENS the text proposal, never overrides it:
       · a candidate image the model says is in print, and was not already
         proposed, is added and ticked, reason "appears in print";
       · the one it calls the lead is noted ("lead photo in print");
       · a proposed image the model says is NOT on the page keeps its tick
         (the operator decides) but its reason says "not seen on this page";
       · the "Print shows N, M found" line now counts what the model saw,
         so a real shortfall is honest.
     The pass runs once, on the pages the print item spans (its pdfPage,
     plus the next if the print item lists two). It is best-effort: no
     proxy, no pager, an error or a slow reply all leave the text proposal
     exactly as it was, with a small "couldn't check the photos" note. A
     tiny "Re-check photos" link reruns it. Nothing is sent to build until
     the operator clicks, as before.
     HARDCODING (provisional)
       HC-P-CFP-16 PIC_MODEL 'claude-sonnet-4-6' (the model ta-image-gen
                   uses for vision), PIC_W 1200 px page render, PIC_MAX 12
                   candidate images per call.

   v1.0.3 (8 Oct) — LINK EXISTING ARTICLES, A WHOLE ISSUE AT ONCE.
     Jeff, yes: the October 2026 issue was built the old way, so about
     15 print items have articles nothing points at. One Create at a time
     is too slow for that.
       InbxCreateFromPrint.linkMany({ rows, linkedIds, issueName, onDone })
         rows       [{ id, printTitle, page }]  print items with no article
         linkedIds  article ids already linked to some print item (left
                    out, so one article is never linked twice)
         onDone     ({ linked: [{ allocId, articleId }] }) after a save
     The panel reads this title's articles (the same check v1.0.2 does for
     one row), pairs each print item with its best article, strongest
     pairs first, each article used once. Pairs scoring STRONG_AT or
     better start ticked. Each row's dropdown offers its other candidates
     or "No match". Anything changed from the first guess turns gold;
     "Back to the matches" undoes it. Two rows naming the same article
     stop the save and say which. Save sends one 103B "link" batch (the
     route the Picker and Create use), checks every row's read-back
     (written value = the article), and closes only when all landed.
     Rows that failed stay ticked with their reason, for Try again.
     HARDCODING (provisional)
       HC-P-CFP-15 STRONG_AT 0.9 (start ticked), LM_CHOICES 5 per row,
                   batch URL ceiling 1800 (same as the Picker).

   v1.0.2 (8 Oct) — LOOK FOR THE ARTICLE BEFORE BUILDING ONE.
     LIVE (Jeff, October 2026 issue): Create on "Meet Frank And Carol
     Floriani" offered to build an article that already exists. The
     October articles were made the old way, before print items could
     point at them, so the row's Asset exists cell is empty even though
     the article is there.
     Ruling 6 Oct: a title match against an unlinked allocation offers
     to link it. Now the palette checks first:
       · It reads this title's articles from the asset-list Worker
         (TA_CONFIG.assetListUrl, /list?type=article, fresh) and scores
         each name against the printed headline, both ways round.
       · Matches (up to 3) show at the top of the files column: name,
         date, Draft if a draft, and "Link this one". Linking sends the
         same 103B link (and, from a Picker tile, the 124 fill) with the
         same read-back, then closes. No article is built.
       · "None of these, build a new one" puts the matches away.
       · No assetListUrl, or the list fails: the palette says the check
         did not run, and building still works.
     HARDCODING (provisional)
       HC-P-CFP-14 EXISTING_AT 0.6 match floor, EXISTING_MAX 3 shown;
                   'associated-title' as the ARTICLES title reference.

   v1.0.1 (8 Oct, P1.5) — the Asset Form gets the print page too. The
     palette passes open({ printSource }) so "Compare with print" is
     there from the first moment of a new article (ta-asf v1.11.8).
     Older ta-asf ignores the extra key. Nothing else changed.

   v1.0.0 (8 Oct) — first build.
   Scope: Create-From-Print-Scoping-v0_1.md (8 Oct 2026)

   WHAT IT DOES
     One Create action for a printed item that has no article yet.
     The print item is the answer key. Intake is the content. Nothing
     from print is poured into the article.

       1. Match    Propose the Intake files that belong to this item
                   (text match only in P1: title, byline, photo count).
       2. Confirm  The print page large on the left, the proposed files
                   large on the right, ticked. Untick, tick, and add
                   misses from "Show more from Intake".
       3. Build    Open the ASF seeded from the ticked files, exactly as
                   Intake's "make an article from these" does.
       4. Write    When the article is created: Scenario 103B links the
                   print item to it; from a Picker tile, Scenario 124
                   puts it in that tile. Read back from the Data Worker.
       5. Return   Back to where Create was clicked.

   ENTRY POINTS
     · Allocator row (same page):
         InbxCreateFromPrint.open({ allocation: {...}, origin:'allocator',
                                    onDone: fn })
     · Picker tile (plan page): the Picker sends the operator here with
         ?cfp_alloc=<allocation id>&cfp_plan=<plan id>&cfp_slot=<NL-BLOCKS id>
         &cfp_ret=<plan page path>
       This file reads those on load, reads the plan board for the
       allocation, and opens the palette. The params are removed from the
       address bar at once so a reload does not reopen it.

   NEEDS ON THE T-A PAGE
     TA_CONFIG.makeBundles      Scenario I (the Intake pool)
     TA_CONFIG.contentUrl       ix-content (the link, v1.2.6)
     TA_CONFIG.makeBlockWriter  no longer read (v1.2.10: the fill goes through contentUrl)
     TA_CONFIG.planBoard        Data Worker /plan-board, full URL. If
                                absent, derived from TA_CONFIG.planList
                                (/plans -> /plan-board), HC-P-CFP-6.
     TA_CONFIG.taItemId         the title, to keep the pool to its files
     ta-asf v1.11.7+            for afterCreate / onClosed / noWorkbench
     ix-pdf-pager v1.0.0+       to render the print page
     Data Worker v1.0.19+       for byline and image count on allocations

   HARDCODING (provisional ids; the doc chat allocates real numbers)
     HC-P-CFP-2  ALSO_POSSIBLE = 3 bundles ranked under the proposal
     HC-P-CFP-3  the pool is the title's waiting files (not attached,
                 not archived). Platform rule.
     HC-P-CFP-4  palette wording (module strings below)
     HC-P-CFP-5  PRINT_W = 1100 px render width for the print page
     HC-P-CFP-6  /plans -> /plan-board when TA_CONFIG.planBoard is unset
     HC-P-CFP-7  LINK_FIELD_FALLBACK 'asset-article', used only when no
                 plan board names linkFields.article (Allocator path)
     HC-P-CFP-8  match weights 0.6 title / 0.25 byline / 0.15 photos,
                 PROPOSE_AT 0.35
     HC-P-CFP-9  MEDIA option-id fallbacks, the same documented values
                 ta-cadence-board uses; TA_CONFIG.optionIds wins
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.InbxCreateFromPrint) return;

  var VERSION = '1.3.7';
  var FILE = 'ta-create-from-print-v1.3.7.js';
  var LINK_PREFIX = 'asset-';               // HC-P-CFP-18 (103B's linkPrefix, moved here)
  var PIC_IMG_W = 1024, PIC_JPEG_Q = 0.85, BOILER_MIN = 3, BOILER_SHARE = 0.4;   // HC-P-CFP-17
  var PIC_MODEL = 'claude-sonnet-4-6', PIC_W = 1200, PIC_MAX = 12;   // HC-P-CFP-16
  var STRONG_AT = 0.9, LM_CHOICES = 5;   // HC-P-CFP-15
  var EXISTING_AT = 0.6, EXISTING_MAX = 3;   // HC-P-CFP-14
  var ART_TITLE_FIELD = 'associated-title';  // HC-P-CFP-14
  var TAG = '[cfp v' + VERSION + ']';

  var ALSO_POSSIBLE = 3;                    // HC-P-CFP-2
  var PRINT_W = 1100;                       // HC-P-CFP-5
  var LINK_FIELD_FALLBACK = 'asset-article';// HC-P-CFP-7
  var W_TITLE = 0.6, W_BYLINE = 0.25, W_PHOTOS = 0.15, PROPOSE_AT = 0.35;   // HC-P-CFP-8
  var RESULT_KEY = 'ix.cfp.result';         // read by ipp-picker v1.30 on return

  var MEDIA_TYPE_HASH = {                   // HC-P-CFP-9
    image: 'be8534c8e7579ff07ffbd6032f3a4bf7',
    video: '37581cd40911a2cc7b5f2913e3aeba71',
    audio: '97bef53fbe76af04c395e1d9e0419de1',
    text:  '5332c884efac157407557cf3efd387b7'
  };
  var MEDIA_STATUS_HASH = {
    attached: '33d44ad5cec9780f6aacd259c4a44fbc',
    archived: '57a4f54ecb4035d3c5b706222e82dee5'
  };
  var STOP = { the:1, a:1, an:1, and:1, of:1, to:1, in:1, for:1, on:1, at:1, with:1, by:1, is:1, are:1, our:1, your:1, from:1 };

  /* ── helpers ─────────────────────────────────────────────── */
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function optId(group, key, fallback) {
    var m = (cfg().optionIds && cfg().optionIds[group]) || {};
    return m[key] || fallback;
  }
  function kindOf(fd) {
    var raw = (fd && fd['media-type']) || '';
    if (raw === optId('mediaType', 'text', MEDIA_TYPE_HASH.text)) return 'text';
    if (raw === optId('mediaType', 'image', MEDIA_TYPE_HASH.image)) return 'image';
    if (raw === optId('mediaType', 'video', MEDIA_TYPE_HASH.video)) return 'video';
    if (raw === optId('mediaType', 'audio', MEDIA_TYPE_HASH.audio)) return 'audio';
    return 'other';
  }
  function isWaiting(fd) {
    var st = fd && fd.status;
    return st !== optId('mediaStatus', 'attached', MEDIA_STATUS_HASH.attached) &&
           st !== optId('mediaStatus', 'archived', MEDIA_STATUS_HASH.archived);
  }
  function plainText(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html || '');
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function parseMeta(raw) {
    if (!raw) return {};
    if (typeof raw === 'object') return raw;
    try { var o = JSON.parse(raw); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  // v1.2.1 — headline words that never identify a story.   HC-P-CFP-21
  var GENERIC = { meet:1, new:1, best:1, top:1, guide:1, tips:1, ways:1, how:1, why:1, what:1, when:1, where:1, who:1,
    all:1, about:1, more:1, get:1, make:1, can:1, will:1, you:1, my:1, we:1, us:1, this:1, that:1, it:1, its:1, i:1,
    do:1, dont:1, s:1, part:1, one:1, two:1, three:1, five:1, ten:1, things:1, need:1, know:1, look:1, inside:1 };
  function words(s) {
    return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ')
      .trim().split(' ').filter(function (w) { return w && !STOP[w]; });
  }
  // Share of the printed title's words found in s. 1 = every word.
  function titleSim(printTitle, s) {
    var p = words(printTitle), q = words(s);
    if (!p.length || !q.length) return 0;
    if (p.join(' ') === q.join(' ')) return 1;
    var set = {}; q.forEach(function (w) { set[w] = 1; });
    var hit = p.filter(function (w) { return set[w]; }).length;
    return hit / p.length;
  }
  // v1.1.1 — the PDF page to open: the stored pdf-page, else the printed
  // page (issues built before pdf-page existed), else the cover. Same
  // order as the Allocator's own page button.
  function startPage(al) {
    al = al || {};
    return Number(al.pdfPage) || Number(String(al.page == null ? '' : al.page).split('-')[0]) || 1;
  }
  // v1.1.1 — headline similarity that ignores boilerplate words.
  // v1.1.4 — rarity-weighted, fuzzy headline match. S.idf holds each
  // word's weight for this pool (built in match()); words missing from
  // it are as rare as they come. Ignored words weigh nothing.
  var FUZZY_MIN = 0.8, IDF_FLOOR = 0.05;   // HC-P-CFP-18
  function stem(w) { return w.length > 3 ? w.replace(/'?s$/, '') : w; }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, prev = [], cur, i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function wordSim(a, b) {
    a = stem(a); b = stem(b);
    if (a === b) return 1;
    if (a.length < 4 || b.length < 4) return 0;   // short words must match exactly
    var r = 1 - lev(a, b) / Math.max(a.length, b.length);
    return r >= FUZZY_MIN ? r : 0;
  }
  function idfOf(w) {
    if (GENERIC[w]) return 0;   // v1.2.1
    var t = S && S.idf;
    if (!t) return 1;
    var k = stem(w);
    return t.w[k] != null ? t.w[k] : t.max;
  }
  function titleSimX(printTitle, s, ignore) {
    ignore = ignore || {};
    var p = words(printTitle).filter(function (w) { return !ignore[w]; });
    var q = words(s).filter(function (w) { return !ignore[w]; });
    if (!p.length || !q.length) return 0;
    if (p.join(' ') === q.join(' ')) return 1;
    var tot = 0, got = 0;
    p.forEach(function (w) {
      var wt = idfOf(w), best = 0;
      q.forEach(function (x) { var m = wordSim(w, x); if (m > best) best = m; });
      tot += wt; got += wt * best;
    });
    if (!tot) {   // v1.2.1 — every word generic: fall back to plain share
      var hit = 0; p.forEach(function (w) { if (q.some(function (x) { return wordSim(w, x) > 0; })) hit++; });
      return hit / p.length;
    }
    return got / tot;
  }
  var GATE_PENALTY = 0.5, PHOTO_NAME_MIN = 0.6;   // HC-P-CFP-19
  function hasText(g) { return g.files.some(function (f) { return f.kind === 'text'; }); }
  // The headline's most distinctive word (highest weight), after ignores.
  function keyWord(printTitle, ignore) {
    var best = '', bw = -1;
    words(printTitle).forEach(function (w) {
      if (ignore && ignore[w]) return;
      var x = idfOf(w); if (x > bw || (x === bw && w.length > best.length)) { bw = x; best = w; }   // v1.2.1 ties → longer
    });
    return best;
  }
  function hasWord(heads, w) {
    if (!w) return true;
    return heads.some(function (h) { return words(h).some(function (x) { return wordSim(w, x) > 0; }); });
  }
  function groupHeads(g) {
    var heads = [g.label];
    g.files.forEach(function (f) {
      if (f.kind !== 'text') { heads.push(f.name); return; }
      if (f.meta.title) heads.push(f.meta.title);
      heads.push(f.text.slice(0, 140));
    });
    return heads;
  }
  function buildIdf(groups) {
    var df = {}, n = groups.length || 1;
    groups.forEach(function (g) {
      var seen = {};
      groupHeads(g).forEach(function (h) { words(h).forEach(function (w) { seen[stem(w)] = 1; }); });
      for (var k in seen) df[k] = (df[k] || 0) + 1;
    });
    var w = {}, max = Math.log(n + 1);
    // Squared, so a word in one bundle clearly outweighs one in a few.
    for (var k in df) { var v = Math.max(IDF_FLOOR, Math.log((n + 1) / (df[k] + 0.5))); w[k] = v * v; }
    return { w: w, max: Math.max(max * max, IDF_FLOOR) };
  }
  function boilerplate(groups) {
    var ig = {};
    var c = cfg();
    words(c.titleName || c.title || '').forEach(function (w) { ig[w] = 1; });
    if (groups.length >= BOILER_MIN) {
      var df = {};
      groups.forEach(function (g) {
        var seen = {};
        g.files.forEach(function (f) {
          if (f.kind !== 'text') return;
          words(f.text.slice(0, 140)).forEach(function (w) { seen[w] = 1; });
        });
        for (var w in seen) df[w] = (df[w] || 0) + 1;
      });
      for (var k in df) if (df[k] >= BOILER_MIN && df[k] / groups.length >= BOILER_SHARE) ig[k] = 1;
    }
    return ig;
  }
  function lastName(byline) {
    var w = words(byline);
    return w.length ? w[w.length - 1] : '';
  }
  function boardUrl() {
    var c = cfg();
    if (c.planBoard) return c.planBoard;
    if (c.planList) return String(c.planList).replace(/\/plans(\?.*)?$/, '/plan-board');   // HC-P-CFP-6
    return '';
  }
  function getJSON(url) {
    return fetch(url, { method: 'GET', credentials: 'omit' }).then(function (r) {
      return r.text().then(function (t) {
        var j; try { j = JSON.parse(t); } catch (e) { throw new Error('the reply was not JSON (HTTP ' + r.status + ')'); }
        if (!r.ok || (j && j.ok === false)) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      });
    });
  }
  function readBoard(planId) {
    var base = boardUrl();
    if (!base) return Promise.reject(new Error('this page has no TA_CONFIG.planBoard (or planList) address for the Data Worker'));
    return getJSON(base + (base.indexOf('?') < 0 ? '?' : '&') + 'planId=' + encodeURIComponent(planId) + '&fresh=1');
  }
  // v1.2.10: batchUrl() and sendOne() (Scenario 124 calls) are deleted.


  /* ── state ───────────────────────────────────────────────── */
  var S = null;
  function fresh(job) {
    return {
      job: job,                 // { allocation, planId, slotId, returnUrl, origin, onDone }
      board: job.board || null, // plan board, Picker path
      pool: { loading: true, error: '', files: [], groups: [] },
      ranked: [],               // [{ group, score, reasons }]
      proposal: {},             // id -> true, the guess
      picked: {},               // id -> true, what the operator has now
      reasons: {},              // id -> short reason
      found: 0,                 // proposed photos
      showMore: false, q: '',
      page: startPage(job.allocation),
      pageImg: {}, pageErr: '',
      pic: { state: 'idle', err: '', inPrint: {}, lead: '', note: {} },   // v1.1.0 picture pass
      anchor: null,
      write: null,              // last write-back result
      existing: { loading: true, err: '', items: [], dismissed: false },   // v1.0.2
      root: null
    };
  }

  /* ── 1 · the pool and the match ──────────────────────────── */
  function loadPool(fresh) {
    var url = cfg().makeBundles;
    if (!url) { S.pool = { loading: false, error: 'This page has no TA_CONFIG.makeBundles address (Scenario I), so Intake cannot be read.', files: [], groups: [] }; draw(); return; }
    if (!cfg().titleSlug) { S.pool = { loading: false, error: 'TA_CONFIG.titleSlug is missing, so Intake cannot be read.', files: [], groups: [] }; draw(); return; }
    (window.IxIntakeRead   // v1.2.16
      ? window.IxIntakeRead.read({ url: url, titleSlug: cfg().titleSlug, fresh: !!fresh, who: 'Scenario I', reason: 'create-from-print' })
      : fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titleSlug: cfg().titleSlug }) })
          .then(function (r) { if (!r.ok) throw new Error('Scenario I answered HTTP ' + r.status); return r.json(); }))
      .then(function (d) {
        if (!d || d.ok !== true) throw new Error('Scenario I did not answer ok');
        var files = filesFrom(d);   // v1.3.2
        S.pool = { loading: false, error: '', files: files, groups: groupFiles(files) };
        match();
        draw();
      })
      .catch(function (e) {
        S.pool = { loading: false, error: 'Could not read Intake: ' + ((e && e.message) || e) + '. Try again.', files: [], groups: [] };
        draw();
      });
  }
  /* v1.3.2 — the Intake answer as this file's list: this title's waiting files. */
  function filesFrom(d) {
    var tenant = cfg().taItemId || (d.tenant && d.tenant.titleAdminId) || '';
    var all = [].concat(Array.isArray(d.media) ? d.media : [], Array.isArray(d.mediaExtra) ? d.mediaExtra : []);
    var files = [];
    all.forEach(function (m) {
      var fd = (m && m.fieldData) || {};
      if (!m || !m.id) return;
      if (tenant && fd['title-admin'] !== tenant) return;   // this title's files only
      if (!isWaiting(fd)) return;                           // HC-P-CFP-3
      var meta = parseMeta(fd['source-metadata']);
      var html = fd['html-content'] || '';
      files.push({
        id: m.id, kind: kindOf(fd), name: fd.name || fd['original-filename'] || 'File',
        imageUrl: fd['image-url'] || (fd.image && fd.image.url) || '',
        html: html, text: kindOf(fd) === 'text' ? plainText(html).slice(0, 600) : '',
        meta: meta, metaRaw: fd['source-metadata'] || '',
        bundleId: fd['bundle-id'] || '', bundleLabel: fd['bundle-label'] || '',
        fd: fd
      });
    });
    return files;
  }
  // v1.0.2 — is there already an article for this print item?
  function refList(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v.map(function (x) { return (x && x.id) || x; });
    return [(v && v.id) || v];
  }
  function loadExisting() {
    var base = cfg().assetListUrl, ta = cfg().taItemId;
    if (!base || !ta) { S.existing = { loading: false, err: 'The check for an existing article did not run (no TA_CONFIG.assetListUrl).', items: [], dismissed: false }; draw(); return; }
    var url = String(base).replace(/\/+$/, '') + '/list?type=article&title=' + encodeURIComponent(ta) + '&fresh=1';
    fetch(url, { method: 'GET' }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) {}
        if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      });
    }).then(function (j) {
      if (!S) return;
      var pt = S.job.allocation.printTitle;
      var items = (j.items || []).filter(function (it) {
        return refList((it.fieldData || {})[ART_TITLE_FIELD]).indexOf(ta) >= 0 && !it.isArchived;
      }).map(function (it) {
        var name = String((it.fieldData || {}).name || '');
        var sc = (titleSim(pt, name) + titleSim(name, pt)) / 2;
        return { id: it.id, name: name, score: sc, isDraft: !!it.isDraft, at: it.createdOn || it.lastUpdated || '' };
      }).filter(function (x) { return x.name && x.score >= EXISTING_AT; })
        .sort(function (a, b) { return b.score - a.score; }).slice(0, EXISTING_MAX);
      S.existing = { loading: false, err: '', items: items, dismissed: false, truncated: !!j.truncated };
      draw();
    }).catch(function (e) {
      if (!S) return;
      S.existing = { loading: false, err: 'The check for an existing article failed (' + ((e && e.message) || e) + '). You can still build one.', items: [], dismissed: false };
      draw();
    });
  }
  function existingHtml() {
    var X = S.existing;
    if (!X || X.dismissed) return '';
    if (X.loading) return '<div class="cfp-exist cfp-exist--quiet"><span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>Checking for an article that already exists\u2026</div>';
    if (X.err) return '<div class="cfp-exist cfp-exist--quiet">' + esc(X.err) + '</div>';
    if (!X.items.length) return '';
    var rows = X.items.map(function (it) {
      var d = it.at ? String(it.at).slice(0, 10) : '';
      return '<div class="cfp-exist-row"><span class="cfp-exist-name">' + esc(it.name) + '</span>' +
        '<span class="cfp-exist-meta">' + esc([d, it.isDraft ? 'Draft' : ''].filter(Boolean).join(' \u00b7 ')) + '</span>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-cfp-link="' + esc(it.id) + '">Link this one</button></div>';
    }).join('');
    return '<div class="cfp-exist"><div class="cfp-exist-h">' +
      (X.items.length === 1 ? 'This article may already exist.' : 'One of these articles may already be this one.') +
      ' Link it instead of building a new one.</div>' + rows +
      '<button type="button" class="ix-revert" data-cfp-nolink>None of these, build a new one</button></div>';
  }
  function linkExisting(id) {
    var it = (S.existing.items || []).filter(function (x) { return x.id === id; })[0];
    if (!it || (S.write && S.write.busy)) return;
    if (S.inForm) {   // v1.3.0: the start screen's "Use that article": close the form, show the link steps
      S.linking = true;
      if (window.InbxASF && window.InbxASF.isOpen && window.InbxASF.isOpen()) window.InbxASF.close();
      S.linking = false; S.asfOpen = false;
      show();
    }
    startWrite(id, it.name, 'link');   // v1.2.5: the same steps, retries and messages as a new article
  }

  function groupFiles(files) {
    var by = {}, out = [];
    files.forEach(function (f) {
      var k = f.bundleId ? 'b:' + f.bundleId : 'f:' + f.id;
      if (!by[k]) { by[k] = { key: k, label: f.bundleId ? (f.bundleLabel || f.bundleId) : f.name, loose: !f.bundleId, files: [] }; out.push(by[k]); }
      by[k].files.push(f);
    });
    var order = { text: 1, image: 2, video: 3, audio: 4, other: 5 };
    out.forEach(function (g) { g.files.sort(function (a, b) { return (order[a.kind] || 9) - (order[b.kind] || 9); }); });
    return out;
  }
  function scoreGroup(g, al) {
    var heads = groupHeads(g);   // v1.1.4
    var t = 0; heads.forEach(function (h) { t = Math.max(t, titleSimX(al.printTitle, h, S.ignore)); });
    if (t < 0.99 && !hasWord(heads, S.key)) t *= GATE_PENALTY;   // v1.1.5
    var by = 0, ln = lastName(al.byline);
    if (ln) {
      g.files.forEach(function (f) {
        if (f.kind !== 'text') return;
        var hay = words((f.meta.byLine || '') + ' ' + f.text.slice(0, 400)).join(' ');
        if ((' ' + hay + ' ').indexOf(' ' + ln + ' ') >= 0) by = 1;
      });
    }
    var imgs = g.files.filter(function (f) { return f.kind === 'image'; }).length;
    var ph = 0, want = Number(al.imageCount) || 0;
    if (want && imgs) ph = 1 - Math.min(1, Math.abs(want - imgs) / Math.max(want, imgs));
    var score = W_TITLE * t + W_BYLINE * by + W_PHOTOS * ph;
    var reasons = [];
    if (t >= 0.99) reasons.push('Same headline as print');
    else if (t >= 0.5) reasons.push('Headline close to print');
    if (by) reasons.push('Byline matches (' + al.byline + ')');
    if (want && imgs) reasons.push(imgs + ' photo' + (imgs === 1 ? '' : 's') + ' here, print shows ' + want);
    return { group: g, score: score, title: t, byline: by, photos: imgs, reasons: reasons };
  }
  function match() { rankCore(); runPicturePass(); }   // v1.3.2: one ranking for the palette and rank()
  function rankCore() {
    var al = S.job.allocation;
    S.ignore = boilerplate(S.pool.groups);   // v1.1.1
    S.idf = buildIdf(S.pool.groups.filter(hasText));   // v1.1.5 — stories only
    S.key = keyWord(al.printTitle, S.ignore);           // v1.1.5
    var scored = S.pool.groups.map(function (g) { return scoreGroup(g, al); });
    // v1.1.5 — only bundles with text can be the guess; photo-only ones follow.
    S.ranked = scored.filter(function (r) { return hasText(r.group); })
      .sort(function (a, b) { return b.score - a.score; })
      .concat(scored.filter(function (r) { return !hasText(r.group); }).sort(function (a, b) { return b.title - a.title; }));
    S.proposal = {}; S.reasons = {}; S.found = 0;
    var top = S.ranked[0];
    if (top && top.score >= PROPOSE_AT) {
      top.group.files.forEach(function (f) {
        S.proposal[f.id] = true;
        S.reasons[f.id] = f.kind === 'text'
          ? (top.reasons.filter(function (r) { return /headline|byline/i.test(r); }).join(' · ') || 'Text in the best-matching bundle')
          : 'In the bundle that matches print';
        if (f.kind === 'image') S.found++;
      });
    }
    // v1.1.5 — photos whose file name carries the headline's words.
    if (top && top.score >= PROPOSE_AT) {
      S.ranked.forEach(function (r) {
        if (hasText(r.group) || r.title < PHOTO_NAME_MIN || !hasWord(groupHeads(r.group), S.key)) return;
        r.group.files.forEach(function (f) {
          if (f.kind !== 'image' || S.proposal[f.id]) return;
          S.proposal[f.id] = true; S.reasons[f.id] = 'File name matches the headline'; S.found++;
        });
      });
    }
    S.picked = {}; for (var k in S.proposal) S.picked[k] = true;
    if (!top || top.score < PROPOSE_AT) S.showMore = true;
  }
  /* v1.3.2 — the ranking for one print item, with no palette. S is lent to rankCore and put back
     straight away (it is synchronous), so an open palette or start screen is not touched. */
  function rank(allocation, files) {
    var keep = S, out = null;
    try {
      S = fresh({ allocation: allocation || {} });
      S.pool = { loading: false, error: '', files: files || [], groups: groupFiles(files || []) };
      rankCore();
      var top = S.ranked[0], ids = Object.keys(S.proposal);
      var by = {}; (files || []).forEach(function (f) { by[f.id] = f; });
      out = {
        top: top ? { label: top.group.label, score: top.score, reasons: top.reasons.slice(), hasText: hasText(top.group) } : null,
        proposal: ids, found: S.found,
        textIds: ids.filter(function (id) { return by[id] && by[id].kind === 'text'; }),
        imageIds: ids.filter(function (id) { return by[id] && by[id].kind === 'image'; })
      };
    } finally { S = keep; }
    return out;
  }

  /* v1.3.5 — the folder(s) whose photos belong to this print item. The same ranking as rank(). */
  var RIVAL_WITHIN = 0.12;   // HC-P-FIP-4
  function fileOrder(a, b) {
    var x = String((a.fd && a.fd['original-filename']) || a.name || ''), y = String((b.fd && b.fd['original-filename']) || b.name || '');
    return x.localeCompare(y, 'en', { numeric: true, sensitivity: 'base' });
  }
  /* v1.3.6 — which caption in the text file belongs to which photo.   HC-P-FIP-10 */
  var CAP_PHOTO = /^\s*(?:photo|image|picture)\s*#?\d*\s*:\s*(.*)$/i;
  var CAP_WORDS = /^\s*(?:(?:photo|image|picture)\s+)?captions?\s*#?\d*\s*:\s*(.*)$/i;
  var CAP_MIN = 0.5;
  function capPairs(notes) {   // [{ photo: 'which' or '', caption }]
    var out = [], photo = '', lines = String(notes || '').split(/\r\n|\r|\n/);
    for (var i = 0; i < lines.length; i++) {
      var c = CAP_WORDS.exec(lines[i]), p = c ? null : CAP_PHOTO.exec(lines[i]);
      if (p) { photo = p[1].trim(); continue; }
      if (!c) continue;
      var t = c[1];
      if (!t.trim() && lines[i + 1] && !CAP_WORDS.test(lines[i + 1]) && !CAP_PHOTO.test(lines[i + 1])) t = lines[++i];
      t = t.replace(/\s+/g, ' ').trim();
      if (t) out.push({ photo: photo, caption: t });
      photo = '';
    }
    return out;
  }
  function capName(f) {   // the file's own name: no order and stock numbers, no ending
    return String((f.fd && f.fd['original-filename']) || String(f.name || '').replace(/^IMG_+/, ''))
      .replace(/\.[a-z0-9]{2,5}(?:-[0-9a-f-]{36})?\s*$/i, '').replace(/^\s*\d+\s*-\s*\d{5,}\s*-\s*/, '');
  }
  function captionsFor(images, texts) {
    var caps = {}, left = [], pairs = [];
    images = images || [];
    images.forEach(function (f) { var c = String((f.fd && f.fd.caption) || (f.meta && f.meta.caption) || '').trim(); if (c) caps[f.id] = c; });
    (texts || []).forEach(function (f) { pairs = pairs.concat(capPairs(f.meta && f.meta.notes)); });
    if (!pairs.length) return { captions: caps, left: left };
    var set = function (s) { var o = {}; words(s).forEach(function (w) { o[w] = 1; }); return o; };
    var names = images.map(function (f) { return set(capName(f)); });
    var own = function (s) {   // the words that tell these photos apart
      return Object.keys(set(s)).filter(function (w) { return images.length < 2 || !names.every(function (n) { return n[w]; }); });
    };
    var share = function (list, n) { return list.length ? list.filter(function (w) { return n[w]; }).length / list.length : 0; };
    var hits = [];
    pairs.forEach(function (p, i) {
      if (!p.photo) return;
      var a = own(p.photo), b = own(p.caption);
      var sc = names.map(function (n) { var x = share(a, n), y = share(b, n); return { x: x, y: y, v: x >= CAP_MIN || (!a.length && y >= CAP_MIN) ? x * 10 + y : 0 }; });
      var top = 0; sc.forEach(function (s) { top = Math.max(top, s.v); });
      var best = []; sc.forEach(function (s, k) { if (top > 0 && s.v === top) best.push(k); });
      if (best.length === 1) hits.push({ i: i, k: best[0], v: top });
    });
    var usedPair = {}, usedPic = {};
    hits.sort(function (a, b) { return b.v - a.v; }).forEach(function (h, n) {
      if (usedPic[h.k]) return;
      if (hits.some(function (o, m) { return m !== n && o.k === h.k && o.v === h.v; })) return;   // two captions claim it equally
      usedPic[h.k] = usedPair[h.i] = 1;
      if (!caps[images[h.k].id]) caps[images[h.k].id] = pairs[h.i].caption;
    });
    if (images.length === 1 && pairs.length === 1 && !pairs[0].photo) { usedPair[0] = 1; if (!caps[images[0].id]) caps[images[0].id] = pairs[0].caption; }
    pairs.forEach(function (p, i) { if (!usedPair[i] && left.indexOf(p.caption) < 0) left.push(p.caption); });
    return { captions: caps, left: left };
  }
  function photoMatch(allocation, files) {
    var keep = S, out = { state: 'none', folders: [], textFolder: '' };
    try {
      S = fresh({ allocation: allocation || {} });
      S.pool = { loading: false, error: '', files: files || [], groups: groupFiles(files || []) };
      rankCore();
      var imgs = function (g) { return g.files.filter(function (f) { return f.kind === 'image' && f.imageUrl; }); };
      var named = function (r) { return r.title >= PHOTO_NAME_MIN && hasWord(groupHeads(r.group), S.key); };
      var texts = S.ranked.filter(function (r) { return hasText(r.group) && r.score >= PROPOSE_AT; });
      var textTop = texts.length ? texts[0] : null;
      if (textTop) out.textFolder = textTop.group.loose ? '' : textTop.group.label;
      var textOnly = !!(textTop && !imgs(textTop.group).length);
      var ok = S.ranked.filter(function (r) {
        if (r.group.loose || !imgs(r.group).length) return false;
        if (textOnly) return named(r);
        return hasText(r.group) ? r.score >= PROPOSE_AT : named(r);
      }).sort(function (a, b) { return b.score - a.score; });
      var loose = [];
      S.ranked.forEach(function (r) { if (r.group.loose && named(r)) loose = loose.concat(imgs(r.group)); });
      var top = ok[0] || null, picked = [];
      if (top) {
        picked = ok.filter(function (r) {
          return r === top || (r.score >= top.score - RIVAL_WITHIN && !(top.title >= 0.99 && r.title < 0.99));
        });
      }
      var texts0 = function (g) { return g ? g.files.filter(function (f) { return f.kind === 'text'; }) : []; };
      var pack = function (label, key, score, list, group) {
        list = list.slice().sort(fileOrder);
        var tx = texts0(group), cf = captionsFor(list, tx.length ? tx : texts0(textTop && textTop.group));   // v1.3.6
        return { label: label, key: key, score: Math.round(score * 100) / 100, ids: list.map(function (f) { return f.id; }), captions: cf.captions, captionsLeft: cf.left,
                 media: list.map(function (f) { return { id: f.id, mediaType: 'image', imageUrl: f.imageUrl, htmlContent: '', sourceMetadata: f.metaRaw || '', name: f.name || '' }; }) };
      };
      if (picked.length > 1) {
        out.state = 'two';
        out.folders = picked.slice(0, 2).map(function (r) { return pack(r.group.label, r.group.key, r.score, imgs(r.group), r.group); });
      } else if (top) {
        out.state = 'one';
        out.folders = [pack(top.group.label, top.group.key, top.score, imgs(top.group).concat(loose), top.group)];
      } else if (loose.length) {
        out.state = 'one';
        out.folders = [pack('', 'loose', 0, loose)];
      }
    } finally { S = keep; }
    return out;
  }

  // v1.1.0 — how many of the printed photos we can account for. After the
  // picture pass this is what the model saw; before it, the proposed images.
  function picFound() {
    if (S.pic.state === 'done') {
      var n = 0; for (var k in S.pic.inPrint) if (S.pic.inPrint[k]) n++; return n;
    }
    var m = 0; for (var k2 in S.proposal) { var f = fileById(k2); if (f && f.kind === 'image') m++; }
    return m;
  }

  var PIC_TYPES = { 'image/jpeg': 1, 'image/png': 1, 'image/gif': 1, 'image/webp': 1 };
  function dataUrlToPart(u) {
    var m = /^data:(image\/[a-z0-9.+-]+);base64,(.*)$/i.exec(u || '');
    if (!m) return null;
    var t = m[1].toLowerCase(); if (t === 'image/jpg') t = 'image/jpeg';
    return PIC_TYPES[t] ? { type: 'image', source: { type: 'base64', media_type: t, data: m[2] } } : null;
  }

  // Best-effort picture pass. Candidates: every image in the proposed
  // bundle, plus any image in the next-best bundles, capped. It only ever
  // adds to, or annotates, the text proposal.
  function runPicturePass() {
    var al = S.job.allocation, proxy = cfg().anthropicProxy;
    var top = S.ranked[0];
    if (!top || top.score < PROPOSE_AT) { S.pic.state = 'idle'; return; }
    if (!proxy || !window.IxPdfPager || typeof window.IxPdfPager.render !== 'function' || !al.pdfUrl) {
      S.pic.state = 'skip'; S.pic.err = 'couldn\u2019t check the photos (no PDF viewer or proxy)'; return;
    }
    // Candidate images: proposed bundle first, then the next two ranked.
    var cands = [], seen = {};
    function addImgs(g) { g.files.forEach(function (f) { if (f.kind === 'image' && f.imageUrl && !seen[f.id] && cands.length < PIC_MAX) { seen[f.id] = 1; cands.push(f); } }); }
    addImgs(top.group);
    for (var i = 1; i < S.ranked.length && cands.length < PIC_MAX; i++) addImgs(S.ranked[i].group);
    if (!cands.length) { S.pic.state = 'skip'; return; }

    var pages = itemPages(al, PIC_PAGE_CAP);   // v1.2.13: the whole printed range (was the first two pages)

    S.pic.state = 'busy'; S.pic.err = ''; draw();
    var seq = ++S.picSeq;
    Promise.all(pages.map(function (n) { return window.IxPdfPager.render(al.pdfUrl, n, PIC_W); }))
      .then(function (pageUrls) {
        return Promise.all(cands.map(function (f) { return fetchImagePart(f.imageUrl); })).then(function (candParts) {
          return { pageUrls: pageUrls, candParts: candParts };
        });
      })
      .then(function (bits) {
        if (seq !== S.picSeq || !S) return;
        var content = [];
        content.push({ type: 'text', text: 'PRINTED PAGE' + (bits.pageUrls.length > 1 ? 'S' : '') + ' of the article headlined "' + (al.printTitle || '') + '":' });
        bits.pageUrls.forEach(function (u) { var p = dataUrlToPart(u); if (p) content.push(p); });
        content.push({ type: 'text', text: 'CANDIDATE PHOTOS, numbered:' });
        bits.candParts.forEach(function (p, i) { if (p) { content.push({ type: 'text', text: 'Photo ' + (i + 1) + ':' }); content.push(p); } });
        content.push({ type: 'text', text:
          'For THIS article only (ignore other articles and ads on the page), say which candidate photos appear in the printed article, and which one is the lead (largest / at the top). ' +
          'Return ONLY JSON: {"inPrint":[numbers],"lead":number|null}. A photo counts as in print only if you can see it in this article on the page. If none, inPrint is [] and lead is null.' });
        var system = 'You compare candidate photos against a printed magazine page and report which appear in one named article. You answer only with the JSON asked for.';
        return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: PIC_MODEL, max_tokens: 400, system: system, messages: [{ role: 'user', content: content }] }) })
          .then(function (r) { return r.text().then(function (t) {
            var j; try { j = JSON.parse(t); } catch (e) { throw new Error('the proxy did not answer in JSON (HTTP ' + r.status + ')'); }
            if (!r.ok) throw new Error((j && j.error && (j.error.message || j.error)) || ('HTTP ' + r.status));
            return { j: j, cands: cands };
          }); });
      })
      .then(function (res) {
        if (seq !== S.picSeq || !S) return;
        var raw = ((res.j && res.j.content) || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
        var m = raw.match(/\{[\s\S]*\}/); var parsed = null;
        if (m) { try { parsed = JSON.parse(m[0]); } catch (e) { parsed = null; } }
        if (!parsed || !Array.isArray(parsed.inPrint)) throw new Error('the answer was not the JSON asked for');
        applyPicture(res.cands, parsed);
        S.pic.state = 'done'; draw();
      })
      .catch(function (e) {
        if (seq !== S.picSeq || !S) return;
        S.pic.state = 'skip'; S.pic.err = 'couldn\u2019t check the photos (' + ((e && e.message) || e) + ')'; draw();
      });
  }

  function applyPicture(cands, parsed) {
    S.pic.inPrint = {}; S.pic.lead = ''; S.pic.note = {};
    var inset = {};
    (parsed.inPrint || []).forEach(function (n) { var f = cands[Number(n) - 1]; if (f) { inset[f.id] = 1; S.pic.inPrint[f.id] = 1; } });
    var lead = Number(parsed.lead); var leadF = (lead >= 1) ? cands[lead - 1] : null;
    if (leadF) S.pic.lead = leadF.id;
    cands.forEach(function (f) {
      if (inset[f.id]) {
        if (!S.proposal[f.id]) { S.proposal[f.id] = true; S.picked[f.id] = true; }   // add a photo the text pass missed
        S.reasons[f.id] = (f.id === S.pic.lead) ? 'Lead photo in print' : 'Appears in print';
      } else if (S.proposal[f.id]) {
        S.pic.note[f.id] = 'not seen on this page';   // keep the tick; flag it
      }
    });
  }

  // v1.1.1 — every candidate is redrawn as a JPEG no wider than
  // PIC_IMG_W, whatever type it arrived as. If the browser cannot draw
  // it, the raw file is used only when its type is one Claude accepts.
  function blobToDataUrl(b) {
    return new Promise(function (res) {
      var fr = new FileReader();
      fr.onload = function () { res(String(fr.result)); };
      fr.onerror = function () { res(''); };
      fr.readAsDataURL(b);
    });
  }
  function redrawJpeg(b) {
    return new Promise(function (res) {
      var u, img = new Image(), done = false;
      function fin(v) { if (done) return; done = true; try { URL.revokeObjectURL(u); } catch (e) {} res(v); }
      try { u = URL.createObjectURL(b); } catch (e) { return res(''); }
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          if (!w || !h) return fin('');
          var k = Math.min(1, PIC_IMG_W / w);
          var cv = document.createElement('canvas');
          cv.width = Math.round(w * k); cv.height = Math.round(h * k);
          var cx = cv.getContext && cv.getContext('2d');
          if (!cx) return fin('');
          cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
          cx.drawImage(img, 0, 0, cv.width, cv.height);
          fin(cv.toDataURL('image/jpeg', PIC_JPEG_Q));
        } catch (e) { fin(''); }
      };
      img.onerror = function () { fin(''); };
      setTimeout(function () { fin(''); }, 15000);
      img.src = u;
    });
  }
  function fetchImagePart(url) {
    return fetch(url, { mode: 'cors' }).then(function (r) {
      if (!r.ok) return null;
      return r.blob().then(function (b) {
        return redrawJpeg(b).then(function (j) {
          var part = dataUrlToPart(j);
          if (part) return part;
          return blobToDataUrl(b).then(dataUrlToPart);   // null if the type is not accepted
        });
      });
    }).catch(function () { return null; });
  }

  /* ── print page ──────────────────────────────────────────── */
  // v1.2.8 — the spread: this page and the next, side by side.
  function spreadOn(n) {
    var max = Number(S.job.allocation.issuePages) || 0;
    return !!S.spread && (!max || n < max);
  }
  function shownPage(n) { return spreadOn(n) ? (S.pageSpread && S.pageSpread[n]) : S.pageImg[n]; }
  function loadPage(n) {
    var al = S.job.allocation;
    if (!al.pdfUrl) { S.pageErr = 'This print item has no stored PDF (print-pdf-url on ALLOCATIONS).'; draw(); return; }
    if (!window.IxPdfPager || typeof window.IxPdfPager.render !== 'function') {
      S.pageErr = 'The PDF viewer (ix-pdf-pager) is not loaded on this page.'; draw(); return;
    }
    if (shownPage(n)) { draw(); return; }
    S.pageErr = '';
    var job = S;
    function one(k) {
      if (S.pageImg[k]) return Promise.resolve(S.pageImg[k]);
      return window.IxPdfPager.render(al.pdfUrl, k, PRINT_W).then(function (src) { if (S === job) S.pageImg[k] = src; return src; });
    }
    if (!spreadOn(n)) {
      one(n).then(function () { if (S === job) draw(); }, function (e) {
        if (S !== job) return;
        S.pageErr = 'Could not draw page ' + n + ': ' + ((e && e.message) || e) + '.'; draw();
      });
      return;
    }
    if (!window.IxPrintPhoto || typeof window.IxPrintPhoto.stitch !== 'function') {
      S.pageErr = 'The spread needs ix-print-photo v1.0.1 on this page.'; draw(); return;
    }
    Promise.all([one(n), one(n + 1)])
      .then(function (u) { return window.IxPrintPhoto.stitch(u); })
      .then(function (src) { if (S !== job) return; if (!S.pageSpread) S.pageSpread = {}; S.pageSpread[n] = src; draw(); },
        function (e) {
          if (S !== job) return;
          S.pageErr = 'Could not draw pages ' + n + ' and ' + (n + 1) + ': ' + ((e && e.message) || e) + '.'; draw();
        });
  }

  /* ── drawing ─────────────────────────────────────────────── */
  function pickedCount() { var n = 0; for (var k in S.picked) if (S.picked[k]) n++; return n; }
  function changed() {
    var k;
    for (k in S.picked) if (!!S.picked[k] !== !!S.proposal[k]) return true;
    for (k in S.proposal) if (!!S.picked[k] !== !!S.proposal[k]) return true;
    return false;
  }
  function tileHtml(f, reason) {
    var on = !!S.picked[f.id], chg = on !== !!S.proposal[f.id];
    var pnote = (S.pic && S.pic.note && S.pic.note[f.id]) ? S.pic.note[f.id] : '';
    if (pnote) reason = (reason ? reason + ' \u00b7 ' : '') + pnote;
    var face;
    if (f.kind === 'image' && f.imageUrl) {
      face = '<img class="cfp-img" src="' + esc(window.IxUc && IxUc.faces ? IxUc.faces(f.imageUrl, 344, 344) : f.imageUrl) + '" alt="" loading="lazy">' +
             '<button type="button" class="cfp-zoom" data-cfp-zoom="' + esc(f.id) + '" aria-label="Open full size" title="Open full size">\u2922</button>';
    } else if (f.kind === 'text') {
      var t = f.meta.title || '';
      face = '<div class="cfp-txt">' + (t ? '<b>' + esc(t) + '</b>' : '') + '<span>' + esc(f.text.slice(0, 900)) + (f.text.length > 900 ? '\u2026' : '') + '</span></div>';
    } else {
      face = '<div class="cfp-txt cfp-txt--other"><b>' + esc(f.kind.toUpperCase()) + '</b><span>' + esc(f.name) + '</span></div>';
    }
    return '<div class="cfp-tile' + (f.kind === 'image' && f.imageUrl ? '' : ' cfp-tile--text') + (on ? ' is-on' : '') + (chg ? ' cfp-tile--changed' : '') + '" data-cfp-tile="' + esc(f.id) + '" role="checkbox" aria-checked="' + on + '" tabindex="0">' +
      '<div class="cfp-face">' + face + '<span class="cfp-tick" aria-hidden="true">' + (on ? '\u2713' : '') + '</span></div>' +
      '<div class="cfp-cap"><span class="cfp-kind">' + esc(f.kind === 'text' ? 'TXT' : f.kind === 'image' ? 'IMG' : 'FILE') + '</span>' +
      '<span class="cfp-why" title="' + esc(reason || f.name) + '">' + esc(reason || f.name) + '</span></div>' +
    '</div>';
  }
  function proposalHtml() {
    var p = S.pool;
    if (p.loading) return '<div class="cfp-busy"><span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>Matching Intake files to this article\u2026</div>';
    if (p.error) return '<div class="cfp-err">' + esc(p.error) + ' <button type="button" class="ix-revert" data-cfp-retry>Try again</button></div>';
    var al = S.job.allocation, top = S.ranked[0];
    var ids = Object.keys(S.proposal);
    if (!ids.length) {
      return '<div class="cfp-none">No waiting Intake files look like this article. Pick them under Show more from Intake.</div>';
    }
    var want = Number(al.imageCount) || 0;
    var pf = picFound();
    var picLine = S.pic.state === 'busy'
        ? '<div class="cfp-picbar"><span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>Checking the photos against the print page\u2026</div>'
      : S.pic.state === 'skip'
        ? '<div class="cfp-picbar cfp-picbar--note">' + esc(S.pic.err || 'couldn\u2019t check the photos') + ' <button type="button" class="ix-revert" data-cfp-recheck>Re-check photos</button></div>'
      : S.pic.state === 'done'
        ? '<div class="cfp-picbar cfp-picbar--ok">Checked the photos against the print. <button type="button" class="ix-revert" data-cfp-recheck>Re-check</button></div>'
        : '';
    var head = '<div class="cfp-guess"><b>My guess:</b> ' + esc(top.group.loose ? 'one loose file' : 'bundle \u201c' + top.group.label + '\u201d') +
      (top.reasons.length ? ' \u00b7 ' + esc(top.reasons.join(' \u00b7 ')) : '') + '</div>' + picLine +
      (want && pf < want ? '<div class="cfp-short">Print shows ' + want + ' photo' + (want === 1 ? '' : 's') + '. ' + pf + ' found. Look under Show more from Intake for the rest.</div>' : '');
    var shownIds = {};
    var tileFiles = top.group.files.slice();
    tileFiles.forEach(function (f) { shownIds[f.id] = 1; });
    // v1.1.0 — photos the picture pass added from other bundles show here too
    S.pool.files.forEach(function (f) {
      if (f.kind === 'image' && S.proposal[f.id] && !shownIds[f.id]) { shownIds[f.id] = 1; tileFiles.push(f); }
    });
    var tiles = tileFiles.map(function (f) { return tileHtml(f, S.reasons[f.id]); }).join('');
    return head + '<div class="cfp-grid">' + tiles + '</div>';
  }
  function moreHtml() {
    if (!S.showMore || S.pool.loading || S.pool.error) return '';
    var q = S.q.trim().toLowerCase(), topKey = S.ranked[0] && S.proposal[(S.ranked[0].group.files[0] || {}).id] ? S.ranked[0].group.key : '';
    var rows = S.ranked.filter(function (r) { return r.group.key !== topKey; });
    if (q) rows = rows.filter(function (r) {
      var hay = (r.group.label + ' ' + r.group.files.map(function (f) { return f.name + ' ' + (f.meta.title || '') + ' ' + f.text.slice(0, 200); }).join(' ')).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    var body = rows.length ? rows.map(function (r, i) {
      var tag = (!q && i < ALSO_POSSIBLE && r.score > 0) ? '<span class="cfp-also">Also possible</span>' : '';
      return '<div class="cfp-group"><div class="cfp-group-h">' + tag + '<span>' + esc(r.group.loose ? 'Loose file' : r.group.label) + '</span>' +
        '<span class="cfp-group-n">' + r.group.files.length + ' file' + (r.group.files.length === 1 ? '' : 's') + '</span></div>' +
        '<div class="cfp-grid">' + r.group.files.map(function (f) { return tileHtml(f, ''); }).join('') + '</div></div>';
    }).join('') : '<div class="cfp-none">' + (q ? 'No waiting file matches \u201c' + esc(S.q) + '\u201d.' : 'No other waiting files in Intake.') + '</div>';
    return '<div class="cfp-more"><div class="cfp-more-h"><span class="cfp-eyebrow">More from Intake</span>' +
      '<input type="search" class="cfp-q" data-cfp-q placeholder="Search Intake files" value="' + esc(S.q) + '"></div>' + body + '</div>';
  }
  function printHtml() {
    var al = S.job.allocation, n = S.page, max = Number(al.issuePages) || 0;
    var spread = spreadOn(n), img = shownPage(n);   // v1.2.8
    return '<div class="cfp-pnav">' +
        '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-cfp-page="-1"' + (n <= 1 ? ' disabled' : '') + ' aria-label="Previous page">\u2039</button>' +
        '<span class="cfp-pnum">' + (spread ? 'PDF pages ' + n + '\u2013' + (n + 1) : 'PDF page ' + n) + (max ? ' of ' + max : '') + (al.page ? ' \u00b7 printed p.' + esc(al.page) : '') + '</span>' +
        '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-cfp-page="1"' + (max && n >= max ? ' disabled' : '') + ' aria-label="Next page">\u203a</button>' +
        '<button type="button" class="ix-revert cfp-full" data-cfp-full>Open full size</button>' +
        '<label class="cfp-spread" style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer;white-space:nowrap">' +
          '<input type="checkbox" data-cfp-spread' + (S.spread ? ' checked' : '') + (max && n >= max ? ' disabled' : '') + '> Show the spread</label>' +   // v1.2.8
        gapSelBtn() +
      '</div>' +
      '<div class="cfp-page' + ppPageClass() + '">' +
        (S.pageErr ? '<div class="cfp-err">' + esc(S.pageErr) + '</div>'
         : img ? '<img src="' + img + '" alt="' + (spread ? 'Print pages ' + n + ' and ' + (n + 1) : 'Print page ' + n) + '"' + (ppSelecting() ? ppImgAttrs() : ' data-cfp-full') + '>'
         : '<div class="cfp-busy"><span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>' + (spread ? 'Drawing pages ' + n + ' and ' + (n + 1) : 'Drawing page ' + n) + '\u2026</div>') +
      '</div>' + gapHtml();
  }
  function draw() {
    if (S && S.inForm && !S.root) { if (typeof S.onChange === 'function') { try { S.onChange(); } catch (e) { console.warn(TAG, 'onChange threw', e); } } return; }   // v1.3.0
    if (!S || !S.root) return;
    var al = S.job.allocation, n = pickedCount();
    var meta = [al.issueName, al.page ? 'p.' + al.page : '', al.section, al.byline ? 'By ' + al.byline : '',
                al.imageCount ? al.imageCount + ' photo' + (al.imageCount === 1 ? '' : 's') + ' in print' : '']
               .filter(Boolean).join(' \u00b7 ');
    var keepQ = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-cfp-q');
    var bodyEl = S.root.querySelector('.cfp-files'), scroll = bodyEl ? bodyEl.scrollTop : 0;
    S.root.innerHTML =
      '<div class="ix-modal ix-modal--wide cfp-modal" role="dialog" aria-modal="true" aria-label="Create from print">' +
        '<div class="cfp-head">' + infoBadge() +
          '<div class="cfp-eyebrow">Create from print \u00b7 check the files</div>' +
          '<div class="cfp-title">' + esc(al.printTitle || 'Untitled print item') + '</div>' +
          '<div class="cfp-sub">' + esc(meta) + '</div>' +
        '</div>' +
        '<div class="cfp-body">' +
          '<section class="cfp-print"><div class="cfp-eyebrow">The print</div>' + printHtml() + '</section>' +
          '<section class="cfp-files">' + existingHtml() + '<div class="cfp-eyebrow">Files from Intake \u00b7 tick the ones that belong</div>' +
            proposalHtml() +
            (S.pool.loading || S.pool.error ? '' :
              '<button type="button" class="ix-revert cfp-more-btn" data-cfp-more>' + (S.showMore ? 'Hide the other Intake files' : 'Show more from Intake') + '</button>') +
            moreHtml() +
          '</section>' +
        '</div>' + writeHtml() + (S.rules ? '<div class="cfp-rules" style="padding:0 20px 12px"></div>' : '') +
        '<div class="cfp-foot">' +
          '<span class="cfp-count">' + n + ' file' + (n === 1 ? '' : 's') + ' ticked' +
            (changed() ? ' \u00b7 <button type="button" class="ix-revert" data-cfp-reset>Back to my guess</button>' : '') + '</span>' +
          '<span class="cfp-sp"></span>' +
          '<button type="button" class="ix-revert" data-cfp-cancel>' + esc(backLabel()) + '</button>' +
          '<button type="button" class="ix-btn ix-btn--primary cfp-go" data-cfp-go>' +   /* v1.2.11: always on */
            (S.write && S.write.articleId && S.write.mode !== 'link' ? 'Article created'
              : goWords()) + '</button>' +   /* HC-P-CFP-24 */
          (S.readFailed || S.rules ? '<button type="button" class="ix-revert" data-cfp-blank>Build with no text</button>' : '') +
        '</div>' +
      '</div>';
    var b2 = S.root.querySelector('.cfp-files'); if (b2) b2.scrollTop = scroll;
    if (keepQ) { var qi = S.root.querySelector('[data-cfp-q]'); if (qi) { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); } }
    if (S.rules || (S.write && ((S.write.articleId && S.write.mode !== 'link') || S.write.busy))) { var go = S.root.querySelector('[data-cfp-go]'); if (go) go.disabled = true; }
    if (S.rules) { var rl = S.root.querySelector('.cfp-rules'); if (rl) S.rules.mount(rl); }   // v1.2.13
  }

  /* ── v1.2.0 · missing photos · v1.2.7: the tools live in ix-print-photo ── */
  // One ix-print-photo session per open palette. Its select box, Find the
  // source, Generate window and Scenario L call are shared with the Edit
  // Article print panel (ta-asf v1.12.7). What happens after Use this
  // photo stays here: the photo joins the Generated group, ticked.
  function pp() {
    if (!S) return null;
    if (S.pp) return S.pp;
    if (!window.IxPrintPhoto || typeof window.IxPrintPhoto.session !== 'function') return null;
    S.pp = window.IxPrintPhoto.session({
      onChange: function () { draw(); },
      cropSource: function (img) { return img.src; },   // the page as drawn here (PRINT_W)
      context: function () {
        var al = (S && S.job && S.job.allocation) || {};
        return { title: al.printTitle || '', issueName: al.issueName || '', page: al.page || '' };
      },
      sourceTag: 'create-from-print-v' + VERSION,
      onUsed: ppUsed
    });
    return S.pp;
  }
  function ppSelecting() { var s = S && S.pp; return !!(s && s.mode === 'select'); }
  function ppPageClass() { var s = S && S.pp; return s ? s.pageClass() : ''; }
  function ppImgAttrs()  { var s = S && S.pp; return s ? s.imgAttrs() : ''; }
  function pageCss() {
    if (document.getElementById('cfp-page-css')) return;
    var st = document.createElement('style'); st.id = 'cfp-page-css';
    st.textContent =
      /* v1.2.2 — the page fits its column; no scrolling */
      '.cfp-modal .cfp-print{overflow:hidden;}' +
      '.cfp-modal .cfp-pnav{flex-wrap:wrap;flex:0 0 auto;}' +
      '.cfp-modal .cfp-pnum{min-width:0;}' +
      '.cfp-modal .cfp-full{margin-left:auto;}' +
      '.cfp-modal .cfp-page{flex:1 1 0;min-height:0;display:flex;align-items:flex-start;justify-content:center;}' +
      '.cfp-modal .cfp-page img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;}' +
      '.cfp-modal .ixpp-panel{flex:0 0 auto;max-height:45%;overflow:auto;}' +
      '.cfp-modal .ixpp-crop{max-height:140px;}' +
      /* v1.2.2 — text files full width and readable */
      '.cfp-modal .cfp-tile--text{grid-column:1/-1;width:auto;}' +
      '.cfp-modal .cfp-tile--text .cfp-face{width:auto;height:auto;max-height:260px;overflow:hidden;}' +
      '.cfp-modal .cfp-tile--text .cfp-txt{height:auto;padding:12px 16px 14px 46px;font-size:15px;line-height:1.5;color:var(--ix-text-dark,#1A3A3A);}' +
      '.cfp-modal .cfp-tile--text .cfp-txt b{font-size:17px;margin-bottom:6px;}' +
      '.cfp-modal .cfp-tile--text .cfp-tick{top:12px;left:12px;}' +
      '.cfp-modal .cfp-why{font-size:12px;}';
    document.head.appendChild(st);
  }
  // v1.2.2 — always in view, in the page bar.
  function gapSelBtn() {
    var s = pp();
    if (!s) return '<span class="cfp-err">Photo tools need ix-print-photo on this page</span>';
    var want = Number(S.job.allocation.imageCount) || 0;
    var short = want && picFound() < want;
    return s.selectButton({ label: 'Missing photo? Select it on the page', primary: !!short });
  }
  function gapHtml() {
    var s = S && S.pp; if (!s) return '';
    return s.panelHtml({ fileName: 'print-photo-p' + S.page + '.jpg', usedNote: 'A generated photo was added and ticked.' });
  }
  function ppUsed(media) {
    if (!S) return;
    var f = { id: media.mediaId, kind: 'image', name: media.name, imageUrl: media.imageUrl,
              html: '', text: '', meta: {}, metaRaw: '', bundleId: '', bundleLabel: '', fd: {} };
    S.pool.files.push(f);
    // v1.2.3 — tell the Asset Form, so Add from library has it without a reload.
    try {
      if (window.InbxASF && typeof window.InbxASF.addMedia === 'function') {
        window.InbxASF.addMedia({ mediaId: f.id, name: f.name, imageUrl: f.imageUrl, originalFilename: media.originalFilename,
                                  mimeType: 'image/jpeg', sourceChannel: 'ai-generated' });
      } else console.warn(TAG, 'ta-asf has no addMedia (needs v1.11.13+); the photo shows in Add from library after a reload');
    } catch (e) { console.warn(TAG, 'addMedia failed', e); }
    S.pool.groups.unshift({ key: 'gen:' + f.id, label: 'Generated', loose: true, files: [f] });
    S.proposal[f.id] = true; S.picked[f.id] = true; S.reasons[f.id] = 'Generated to stand in for the print photo';
    toast('Added the generated photo and ticked it.', 'success');
  }

  /* ── ticks (click, Shift-click range, Cmd/Ctrl-click) ───────── */
  function visibleIds() {
    return Array.prototype.map.call(S.root.querySelectorAll('[data-cfp-tile]'), function (el) { return el.getAttribute('data-cfp-tile'); });
  }
  function toggle(id, e) {
    var to = !S.picked[id];
    if (e && e.shiftKey && S.anchor && S.anchor !== id) {
      var ids = visibleIds(), a = ids.indexOf(S.anchor), b = ids.indexOf(id);
      if (a >= 0 && b >= 0) {
        to = !!S.picked[S.anchor];
        var lo = Math.min(a, b), hi = Math.max(a, b);
        for (var i = lo; i <= hi; i++) { if (to) S.picked[ids[i]] = true; else delete S.picked[ids[i]]; }
        draw(); return;
      }
    }
    if (to) S.picked[id] = true; else delete S.picked[id];
    S.anchor = id;
    draw();
  }
  function fileById(id) {
    var f = S.pool.files; for (var i = 0; i < f.length; i++) if (f[i].id === id) return f[i];
    return null;
  }

  /* ── 3 · build: open the ASF seeded from the ticked files ──── */
  /* v1.2.12 — which ticked files carry text, and the button words. */
  function pickedIds() { return Object.keys(S.picked).filter(function (k) { return S.picked[k]; }); }
  function hasTextFile(ids) { return ids.some(function (id) { var f = fileById(id); return !!(f && f.kind !== 'image'); }); }
  function goWords() {
    var ids = pickedIds(), n = ids.length;
    if (!n) return 'Build with text only';
    if (!hasTextFile(ids)) return 'Build from ' + n + ' photo' + (n === 1 ? '' : 's') + ' and the print text';
    return 'Build the article from ' + n + ' file' + (n === 1 ? '' : 's');
  }
  /* v1.2.13 — the print item's whole printed range, as PDF pages. */
  var PIC_PAGE_CAP = 6;   /* HC-P-CFP-26 */
  function itemPages(al, cap) {
    var start = startPage(al), mx = Number(al.issuePages) || 0;
    var m = String(al.page == null ? '' : al.page).match(/^\s*(\d+)\s*(?:[-\u2013\u2014]\s*(\d+))?/);
    var span = (m && m[2] && Number(m[2]) > Number(m[1])) ? Number(m[2]) - Number(m[1]) : 0;
    var out = [];
    for (var i = 0; i <= span && out.length < (cap || 99); i++) { if (!mx || start + i <= mx) out.push(start + i); }
    return out.length ? out : [start];
  }
  function openRules() {
    var al = S.job.allocation;
    if (!window.IxTranscribe || typeof window.IxTranscribe.panel !== 'function') { toast('Nothing was read. The Transcriber engine (ix-transcribe v1.1.0) is not on this page. Refresh; if it persists, it is missing from manifests/ta.json.', 'err'); return; }
    if (!al.pdfUrl) { toast('This print item has no stored PDF, so its words cannot be read. Use Build with no text and type them in the form.', 'err'); S.readFailed = true; draw(); return; }
    var job0 = S.job;
    S.rules = window.IxTranscribe.panel({
      place: 'create-from-print',
      defaults: { kind: 'auto', headers: 'print', fields: 'all' },
      pdf: { url: al.pdfUrl, pdfPage: startPage(al), page: al.page, issuePages: al.issuePages, title: al.issueName || '' },   // v1.2.14: the palette's own first page
      readLabel: 'Read and build',
      onCancel: function () { if (S && S.job === job0) { S.rules = null; draw(); } },
      onRead: function (rules) {
        if (!S || S.job !== job0) return;
        S.rules.busy(true, 'Reading ' + rules.pagesLabel + '\u2026 (10 to 60 seconds)');
        S.readFailed = false;
        window.IxTranscribe.readPdf({ url: al.pdfUrl, pages: rules.pages, rules: rules, focus: al.printTitle || '' }).then(function (r) {
          if (!S || S.job !== job0) return;
          if (!r || !(r.title || r.body)) throw new Error('the reader found no article headed \u201c' + (al.printTitle || '') + '\u201d on ' + rules.pagesLabel);
          if (r.truncated) toast('The reader ran out of room before the end of the article. The form has everything it read; compare the end of the body with the print and add the rest.', 'err');
          if (r.continues) {   // v1.2.14: the article goes on past the chosen pages
            S.lastRead = r;
            var nx = (rules.lastPage || 0) + 1;
            var added = S.rules.addPage(nx);
            S.rules.busy(false);
            S.rules.message('The article goes on past ' + esc(rules.pagesLabel) + '. ' +
              (added ? 'The next page is now chosen: check it and click <b>Read and build</b> again. ' : 'Choose the page it continues on, then click <b>Read and build</b> again. ') +
              'Or <button type="button" class="ixt-link" data-cfp-useread>build with what was read</button>.');
            return;
          }
          S.rules = null; S.lastRead = null;
          if (r.headersMissing) toast('You chose Add headers, but the reader added none. Add them in the body (H2), or Cancel and read again.', 'err');   // v1.2.15
          build({ prefill: toPrefill(r) });
        }).catch(function (e) {
          if (!S || S.job !== job0) return;
          if (S.rules) S.rules.busy(false);
          S.readFailed = true; draw();
          toast('Nothing was created. The print could not be read: ' + ((e && e.message) || 'unknown error') + '. Try again, or use Build with no text and type it in the form.', 'err');
        });
      }
    });
    draw();
  }
  function toPrefill(r) {
    return { name: r.title || '', subtitle: r.subtitle || '', writerName: r.writername || '', writerTitle: r.writertitle || '',
             cowriterName: r.cowritername || '', cowriterTitle: r.cowritertitle || '', teaser: r.teaser || '',
             shortSummary: r.shortsummary || '', bodyHtml: r.body || '' };
  }

  function build(opt) {
    opt = opt || {};
    var ids = pickedIds();   // v1.2.11: none is allowed
    if (S.rules) return;
    if (!opt.noRead && !opt.prefill && !hasTextFile(ids)) { openRules(); return; }   // v1.2.13: the user sets the reading rules first
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') { toast('The Asset Form is not loaded on this page. Refresh and try again.', 'err'); return; }
    var v = String(window.InbxASF.version || '').split('.').map(Number);
    var hooksOk = v[0] > 1 || (v[0] === 1 && (v[1] > 11 || (v[1] === 11 && (v[2] || 0) >= 7)));
    if (!hooksOk) { toast('The Asset Form here is v' + window.InbxASF.version + '. Create from print needs ta-asf v1.11.7 or later to link the article back.', 'err'); return; }
    var prefilledMedia = ids.map(function (id) {
      var f = fileById(id) || { id: id, kind: 'other', imageUrl: '', html: '', metaRaw: '' };
      return { id: f.id, mediaType: f.kind, imageUrl: f.imageUrl, htmlContent: f.html, sourceMetadata: f.metaRaw };
    });
    S.write = null;   // v1.0.2 — a failed link attempt does not carry over
    S.asfOpen = true; // v1.2.5 — afterAsf finishes a write that lands while the form is closing
    if (S.inForm) return buildInForm(ids, prefilledMedia, opt);   // v1.3.0
    hide();
    var ok = false;
    try {
      ok = window.InbxASF.open({
        mode: 'create', assetType: 'article',
        prefilledMediaIds: ids, prefilledMedia: prefilledMedia,
        prefill: opt.prefill || undefined,   // v1.2.12: the words read off the print page
        bodyFromReader: !!opt.prefill,       // v1.2.14: the Headers rule was set in the reader; AI assist leaves headers alone
        tenantId: cfg().taItemId || null,
        noWorkbench: true,
        printSource: {   // v1.0.1 — Compare with print in the form
          pdfUrl: S.job.allocation.pdfUrl, pdfPage: startPage(S.job.allocation), issuePages: S.job.allocation.issuePages,
          issueName: S.job.allocation.issueName, page: S.job.allocation.page, printTitle: S.job.allocation.printTitle
        },
        afterCreate: function (newId, meta) { return startWrite(newId, meta && meta.name, 'build'); },
        onClosed: function (info) { afterAsf(info); }
      });
    } catch (e) { ok = false; console.error(TAG, 'ASF open threw', e); }
    if (ok === false) { S.asfOpen = false; show(); toast('The Asset Form would not open. Nothing was created.', 'err'); }
  }

  /* v1.3.0 — the form is already open (the start screen): hand it everything at once. */
  function printSourceOf() {
    var al = S.job.allocation, lp = S.job.localPdf;
    if ((S.job.upload || !al.pdfUrl) && lp && lp.key && /^local:/.test(lp.key)) {   // v1.3.1 — the uploaded PDF
      return { pdfUrl: lp.key, pdfPage: 1, issuePages: Number(lp.pages) || 0, issueName: lp.name || 'Your PDF', page: '', printTitle: al.printTitle || '', plain: true };
    }
    if (S.job.upload || !al.pdfUrl) return null;   // an upload or shots: no print page, unless linked
    return { pdfUrl: al.pdfUrl, pdfPage: startPage(al), issuePages: al.issuePages, issueName: al.issueName, page: al.page, printTitle: al.printTitle };
  }
  function buildInForm(ids, prefilledMedia, opt) {
    var link = !S.job.noLink;
    if (opt.linkOnly) { ids = []; prefilledMedia = []; }   // the form already holds the words and files (Intake, Bundles, Canvas)
    var ok = window.InbxASF.startApply({
      prefilledMediaIds: ids, prefilledMedia: prefilledMedia,
      prefill: opt.prefill || undefined,
      bodyFromReader: !!opt.prefill,
      printSource: printSourceOf(),
      printIssueSource: S.job.upload ? '' : (S.job.allocation.issueName || ''),
      afterCreate: link ? function (newId, meta) { return startWrite(newId, meta && meta.name, 'build'); } : null,
      onClosed: function (info) { afterAsf(info); }
    });
    if (ok === false) { S.asfOpen = false; toast('The form would not take the article. Nothing was created.', 'err'); }
    return ok;
  }

  /* ── 4 · write back (v1.2.5: retries the failed step, says exactly how to fix by hand) ── */
  // Steps, in order: link (ix-content since v1.2.6, the print item names the article), then from a Picker tile
  // fill (124, the tile holds the article) and read (the Data Worker shows both).
  // Each step is tried, and a failed step is tried again on its own after 3, 10 and 30 s.
  // Fill and link write the same value again, so a resend is safe.
  // Never resent: a 409 refusal (released or sent). v1.2.10: no Make queue any more.
  var RETRY_PAUSES = [3, 10, 30];   // HC-P-CFP-23: seconds between automatic tries (4 tries in all)
  var writeSeq = 0;
  function P(v) { return Promise.resolve(v); }
  function q(s) { return '\u201c' + s + '\u201d'; }
  function wNew(articleId, name, mode) {
    return { seq: ++writeSeq, articleId: articleId, name: String(name || '').trim(), mode: mode,
             linked: false, filled: false, placed: false, ok: null, msg: '',
             step: '', attempt: 0, busy: false, waitUntil: 0, fail: null, causes: [] };
  }
  function live(w) { return !!(S && S.write === w); }
  function artName(w) { return w.name ? q(w.name) : 'the new article (ARTICLES item ' + w.articleId + ')'; }
  function linkField() { return (S.board && S.board.linkFields && S.board.linkFields.article) || LINK_FIELD_FALLBACK; }
  function tileField() { return S.board && S.board.accepts && S.board.accepts.article; }
  function slotOf(b, id) { return ((b && b.slots) || []).filter(function (s) { return s.id === id; })[0] || null; }
  function allocOf(b, id) { return ((b && b.allocations) || []).filter(function (a) { return a.id === id; })[0] || null; }
  // What the page knows about the tile, for the messages.
  function tileFacts() {
    var b = S.board || {}, s = slotOf(b, S.job.slotId) || {};
    var plan = (b.plan && b.plan.name) || 'this plan';
    var pos = s.position != null && s.position !== '' ? s.position : '';
    return { plan: plan, pos: pos, tile: pos !== '' ? 'tile ' + pos : 'its tile',
             row: s.name || '', rowRef: (s.name ? s.name : 'the row for ' + (pos !== '' ? 'tile ' + pos : 'this tile')) + ' (item id ' + S.job.slotId + ')' };
  }
  function stepWord(step) { return step === 'link' ? 'link' : step === 'fill' ? 'tile fill' : 'plan read'; }
  function retryOut(step, cause) { return { ok: false, how: 'retry', step: step, cause: cause }; }
  function stopOut(step, kind, cause, extra) { var o = { ok: false, how: 'stop', step: step, kind: kind, cause: cause }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function queuedOut(step, cause) { return { ok: false, how: 'queued', step: step, cause: cause }; }

  /* v1.2.6 — ix-content: the ALLOCATIONS writer. */
  function contentUrl() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the write cannot be signed'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in to Memberstack'); return t; });
  }
  // Every row's version for this title, read just before a link. Quiet: a read, not a submission.
  function allocVersions(token) {
    var ta = String(cfg().taItemId || '').trim();
    return fetch(contentUrl() + '/allocations?taId=' + encodeURIComponent(ta) + '&archived=1',
      { headers: { Authorization: 'Bearer ' + token }, ixQuiet: true, credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) {
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status));
        var v = {}; (j.rows || []).forEach(function (x) { v[x.id] = x.version; }); return v;
      }); });
  }
  // One batch of links. Resolves { status, j, token } or rejects with the reason.
  function postLinks(links, label) {
    var ta = String(cfg().taItemId || '').trim(), tok;
    return memberToken().then(function (t) { tok = t; return allocVersions(t); }).then(function (ver) {
      var ops = links.map(function (l) {
        var f = {}; f[l.field] = l.assetId;
        return { op: 'update', id: l.id, version: ver[l.id], fields: f };
      });
      return fetch(contentUrl() + '/allocations/batch', {
        method: 'POST', credentials: 'omit', ixLabel: label,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ taId: ta, ops: ops })
      });
    }).then(function (r) { return r.text().then(function (t) {
      var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
      return { status: r.status, j: j };
    }); });
  }

  // v1.2.10 — one NL-BLOCKS batch (the tile fill). Resolves { status, j } or rejects with the reason.
  function postBlocks(ops, label) {
    var ta = String(cfg().taItemId || '').trim();
    return memberToken().then(function (t) {
      return fetch(contentUrl() + '/nl-blocks/batch', {
        method: 'POST', credentials: 'omit', ixLabel: label,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
        body: JSON.stringify({ taId: ta, ops: ops })
      });
    }).then(function (r) { return r.text().then(function (t) {
      var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
      return { status: r.status, j: j };
    }); });
  }

  var STEP = {
    link: function (w) {
      var al = S.job.allocation, field = linkField();
      if (!contentUrl()) return P(stopOut('link', 'config', 'this page has no TA_CONFIG.contentUrl (ix-content) in its head code'));
      if (String(field).indexOf(LINK_PREFIX) !== 0) return P(stopOut('link', 'field', 'the field ' + q(field) + ' is not an ' + LINK_PREFIX + ' field'));
      return postLinks([{ id: al.id, field: field, assetId: w.articleId }], 'Link print item').then(function (x) {
        var res = x.j && Array.isArray(x.j.results) ? x.j.results[0] : null;
        if (x.status === 401 || x.status === 403) return stopOut('link', 'refused', 'ix-content refused the write: ' + ((x.j && x.j.error) || 'not allowed'));
        if (!res) return retryOut('link', 'ix-content sent back no result' + (x.j && x.j.error ? ' (' + x.j.error + ')' : ' (HTTP ' + x.status + ')'));
        if (res.stale) return retryOut('link', 'the print item changed just before the write');
        if (!res.sent && res.error) return stopOut('link', 'refused', 'ix-content refused the write: ' + res.error);
        if (!res.row || String((res.row.fields || {})[field] || '') !== String(w.articleId))
          return retryOut('link', res.error ? 'Webflow ' + res.error : 'the print item does not hold the article after the write');
        w.linked = true;
        return { ok: true };
      }, function (e) { return retryOut('link', 'ix-content could not be reached (' + ((e && e.message) || 'the request failed') + ')'); });
    },
    fill: function (w) {
      var field = tileField();
      if (!contentUrl()) return P(stopOut('fill', 'config', 'this page has no TA_CONFIG.contentUrl (ix-content) in its head code'));
      if (!field || field === 'list') return P(stopOut('fill', 'nofield', 'the plan data does not say which NL-BLOCKS field holds an article'));
      // v1.2.10: a fresh read first, for the tile's version and what it holds now
      return checkPlan(w).then(function (f) {
        if (!f) return retryOut('fill', 'the Data Worker could not read the plan before the fill');
        var o = factsOutcome(w, f); if (o) return o;
        if (f.inTile) { w.filled = true; return { ok: true }; }
        var s = slotOf(S.board, S.job.slotId);
        if (!s || !Number.isInteger(s.version)) return retryOut('fill', 'the plan read carries no version for ' + tileFacts().tile);
        var fd = {}; fd[field] = w.articleId;
        return postBlocks([{ op: 'update', id: s.id, version: s.version, fields: fd }], 'Fill the tile').then(function (x) {
          var j = x.j || {}, res = Array.isArray(j.results) ? j.results[0] : null;
          if (x.status === 401 || x.status === 403) return stopOut('fill', 'refused', 'ix-content refused the write: ' + (j.error || 'not allowed'));
          if (j.released || j.issueSent || j.hold) return stopOut('fill', 'released', 'ix-content refused the write: ' + (j.error || 'the plan is released'));
          if (!res) return retryOut('fill', 'ix-content sent back no result' + (j.error ? ' (' + j.error + ')' : ' (HTTP ' + x.status + ')'));
          if (res.stale) return retryOut('fill', 'the tile changed just before the write');
          if (!res.sent && res.error) return stopOut('fill', 'refused', 'ix-content refused the write: ' + res.error);
          if (!res.row || String((res.row.fields || {})[field] || '') !== String(w.articleId))
            return retryOut('fill', res.error ? 'Webflow ' + res.error : 'the tile does not hold the article after the write');
          w.filled = true;
          return { ok: true };
        }, function (e) { return retryOut('fill', 'ix-content could not be reached (' + ((e && e.message) || 'the request failed') + ')'); });
      });
    },
    read: function (w) {
      return checkPlan(w).then(function (f) {
        if (!f) return retryOut('read', 'the Data Worker could not read the plan');
        if (f.inTile && f.linked) { w.placed = true; return { ok: true }; }
        var o = factsOutcome(w, f); if (o && o.how === 'stop') return o;
        return retryOut('read', 'the plan read does not show ' + (!f.linked ? 'the link' : 'the article in ' + tileFacts().tile) + ' yet');
      });
    }
  };
  function nextStep(step) {
    if (step === 'link') return S.job.slotId ? 'fill' : null;
    if (step === 'fill') return S.job.planId ? 'read' : null;
    return null;
  }
  // Read the plan fresh: what the tile and the print item hold now. null when the read fails.
  function checkPlan(w) {
    if (!S.job.planId) return P(null);
    return readBoard(S.job.planId).then(function (b) {
      if (!live(w)) return null;
      S.board = b;
      var s = S.job.slotId ? slotOf(b, S.job.slotId) : null, a = allocOf(b, S.job.allocation.id);
      return { gone: !!S.job.slotId && !s, holds: s && s.asset && s.asset.id ? s.asset : null,
               inTile: !!(s && s.asset && s.asset.id === w.articleId), linked: !!(a && a.asset && a.asset.id === w.articleId),
               locked: !!(b.plan && b.plan.locked) };
    }, function () { return null; });
  }
  // A plan read that settles the tile: it is gone, holds another article, or already holds ours.
  function factsOutcome(w, f) {
    if (!f) return null;
    if (f.linked) w.linked = true;
    if (f.gone) return stopOut('fill', 'gone', tileFacts().tile + ' is no longer on ' + tileFacts().plan);
    if (f.inTile) { w.filled = true; return null; }
    if (f.holds) return stopOut('fill', 'taken', tileFacts().tile + ' now holds ' + q(f.holds.name || f.holds.id), { holds: f.holds });
    return null;
  }

  // Run from one step to the end, one try per step. Resolves to the first failure or { ok:true }.
  function runFrom(w, step, attempt) {
    if (!live(w)) return P({ ok: false, how: 'closed' });
    if (attempt === 1) w.causes = [];   // each step counts its own tries
    w.step = step; w.attempt = attempt; w.busy = true; w.waitUntil = 0; w.fail = null; paintWrite();
    return STEP[step](w).then(function (o) {
      if (!live(w)) return { ok: false, how: 'closed' };
      if (!o.ok) { o.attempt = attempt; return o; }
      if (step === 'fill' && w.filled && !S.job.planId) w.placed = true;
      var n = nextStep(step);
      return n ? runFrom(w, n, 1) : { ok: true };
    }, function (e) { return retryOut(step, (e && e.message) || String(e)); });
  }
  // A failed step, tried again on its own after each pause, then the rest.
  function retryLoop(w, o) {
    if (!live(w) || o.ok || o.how !== 'retry') return P(o);
    if (o.attempt > RETRY_PAUSES.length) return P(o);
    w.causes.push(o.cause);
    var secs = RETRY_PAUSES[o.attempt - 1];
    w.busy = true; w.step = o.step; w.waitUntil = Date.now() + secs * 1000; w.attempt = o.attempt; paintWrite();
    return new Promise(function (res) { setTimeout(res, secs * 1000); }).then(function () {
      return runFrom(w, o.step, o.attempt + 1);
    }).then(function (o2) { return retryLoop(w, o2); });
  }
  // The end of a run: success, or the message and one button.
  function settle(w, o) {
    if (!live(w) || o.how === 'closed') return P(o);
    if (o.ok) { done(w); return P(o); }
    if (o.how === 'retry') w.causes.push(o.cause);
    var after = (o.how === 'retry' && o.step !== 'read') ? checkPlan(w) : P(null);
    return after.then(function (f) {
      if (!live(w)) return o;
      if (f && f.linked) w.linked = true;
      if (f && f.inTile && f.linked) { w.filled = true; w.placed = true; done(w); return { ok: true }; }   // it landed after all
      if (f && o.step === 'link' && f.linked) {                                                             // the link landed after all
        if (!S.job.slotId) { done(w); return { ok: true }; }
        return runFrom(w, 'fill', 1).then(function (o2) { return retryLoop(w, o2); }).then(function (o3) { return settle(w, o3); });
      }
      var o2 = (o.how === 'retry' && o.step === 'fill' && factsOutcome(w, f)) || o;
      w.busy = false; w.waitUntil = 0; w.ok = false;
      w.fail = failText(w, o2, f);
      draw();
      return o2;
    });
  }
  function done(w) {
    w.busy = false; w.waitUntil = 0; w.fail = null; w.ok = true;
    if (S.job.slotId) w.placed = true;
    var t = tileFacts();
    w.msg = w.placed
      ? 'Placed ' + artName(w) + ' in ' + t.tile + ' of ' + t.plan + ', and linked it to its print item.'
      : 'Linked ' + artName(w) + ' to its print item ' + q(S.job.allocation.printTitle || '') + '.';
    if (S.asfOpen) { draw(); return; }   // the form is still closing; afterAsf finishes
    finish(w.msg);
  }

  // Start the writes for a new or found article. Resolves after the FIRST try of each step,
  // with what the Asset Form should say; any retries carry on in the palette.
  function startWrite(newId, name, mode) {
    var w = wNew(newId, name, mode);
    S.write = w;
    return runFrom(w, 'link', 1).then(function (o) {
      if (!live(w)) return { ok: true };
      if (o.ok) { done(w); return { ok: true, note: w.placed ? 'placed in ' + tileFacts().tile + ' and linked to its print item' : 'linked to its print item' }; }
      if (o.how === 'retry') {
        retryLoop(w, o).then(function (o2) { return settle(w, o2); });
        return { ok: true, note: (o.step === 'link' ? 'it is not linked to its print item yet' : 'it is not in ' + tileFacts().tile + ' yet') +
                 '. Trying again by itself; the next screen shows how it goes' };
      }
      return settle(w, o).then(function (o2) {
        if (o2 && o2.ok) return { ok: true, note: w.placed ? 'placed in ' + tileFacts().tile : 'linked to its print item' };
        return { ok: false, error: shortWhy(w, o2) };
      });
    });
  }
  // One plain clause for the Asset Form's own toast ("Article created ..., but <this>").
  // The technical cause stays on the next screen, with the fix (Jeff, 8 Nov: plain words in the toast).
  function shortWhy(w, o) {
    var t = tileFacts(), next = '. The next screen says how to fix it';
    if (o.step === 'link') return 'it could not be linked to its print item' + next;
    if (o.kind === 'released') return 'it could not go in ' + t.tile + ' because ' + t.plan + ' is released' + next;
    if (o.kind === 'gone') return t.tile + ' is no longer on the plan, so it was not placed' + next;
    if (o.kind === 'taken') return t.tile + ' already holds another article, so it was not placed' + next;
    if (o.how === 'queued') return 'Make has not confirmed it is in ' + t.tile + ' yet. The next screen lets you check';
    return 'it could not go in ' + t.tile + next;
  }
  // The button's own try: just that step, then the rest.
  function manualStep(step) {
    var w = S && S.write; if (!w || w.busy) return;
    runFrom(w, step, 1).then(function (o) { return settle(w, o); });
  }

  // The message: what failed, what was and was not written, and the exact fix by hand.
  function failText(w, o, f) {
    var t = tileFacts(), al = S.job.allocation, origin = S.job.origin;
    // A plan read that came up short after a queued write: say which write is missing, not "read lag".
    if (o.step === 'read' && !w.linked) o = { ok: false, how: 'retry', step: 'link', cause: 'the plan read does not show the link' };
    else if (o.step === 'read' && S.job.slotId && !w.filled) o = { ok: false, how: 'retry', step: 'fill', cause: 'the plan read does not show the article in ' + t.tile };
    var made = w.mode === 'link' ? 'Found the existing article ' + artName(w) + ' (ARTICLES item ' + w.articleId + ').'
                                 : 'Created the article ' + artName(w) + ' (ARTICLES item ' + w.articleId + ').';
    var linkLine = w.linked ? 'Linked: the print item ' + q(al.printTitle || al.id) + ' names the article.'
                            : 'Not linked: the print item ' + q(al.printTitle || al.id) + ' does not name the article yet.';
    var tries = (w.causes.length > 1) ? ' Tried ' + w.causes.length + ' times, ' + RETRY_PAUSES.slice(0, w.causes.length - 1).join(', ') + ' s apart.' : '';
    var lastCause = w.causes.length ? w.causes[w.causes.length - 1] : o.cause;
    var byHandLink = 'In Webflow, open the ALLOCATIONS collection, item ' + q(al.printTitle || al.id) + ' (item id ' + al.id + '). ' +
      'Set the reference field ' + linkField() + ' to the article ' + artName(w) + '. Publish the item.';
    var byHandFill = 'In Webflow, open the NL-BLOCKS collection, item ' + t.rowRef + ', ' + t.tile + ' of ' + t.plan + '. ' +
      'Set the reference field ' + (tileField() && tileField() !== 'list' ? tileField() : LINK_FIELD_FALLBACK) + ' to the article ' + artName(w) + '. Publish the item.';
    var picker = origin === 'picker' && S.job.slotId
      ? 'Or go back to the Picker: ' + t.tile + ' shows Article ready; press Place article on it.' : '';
    var checked = !f ? (S.job.planId && o.step !== 'read' ? 'The plan could not be read to check.' : '')
      : (S.job.slotId ? 'Checked the plan just now: ' + t.tile + (f.holds ? ' holds ' + q(f.holds.name || f.holds.id) : ' is empty') + '.' : '');
    var x = { head: '', lines: [made], fix: [], button: null };

    if (o.step === 'link') {
      x.head = 'The print item was not linked.';
      x.lines.push(linkLine);
      x.lines.push('Cause: ' + (o.how === 'retry' ? lastCause : o.cause) + '.' + (o.how === 'retry' ? tries : ''));
      if (S.job.slotId) x.lines.push('Not written: ' + t.tile + ' of ' + t.plan + '. Create fills the tile only after the link.');
      if (o.how === 'queued') {
        x.head = 'Make queued the link and may still run it.';
        x.lines.push('Nothing is confirmed yet, and the link is not sent again so it cannot run twice.');
        if (S.job.planId) {
          x.fix.push('Wait a minute, then press Check the plan again.');
          x.button = { label: 'Check the plan again', act: 'read' };
        } else {
          x.fix.push('Wait a minute, then look at the print item on the Allocator. If it still has no article: ' + byHandLink);
          x.button = { label: 'Link it again', act: 'link' };
        }
      } else if (o.kind === 'config') {
        x.fix.push(byHandLink);
      } else {
        x.fix.push(byHandLink);
        if (S.job.slotId) x.fix.push(byHandFill);
        x.button = { label: 'Link it again', act: 'link' };
      }
      if (picker && S.job.slotId) x.fix.push('Once the link is in, the Picker shows Article ready on ' + t.tile + '; Place article fills it.');
      return x;
    }
    x.lines.push(linkLine);
    if (o.kind === 'released') {
      x.head = t.tile.charAt(0).toUpperCase() + t.tile.slice(1) + ' was not filled: ' + t.plan + ' is released.';
      x.lines.push('ix-content refused the write, so nothing was written to the tile.');
      x.fix.push('On the IPP, open Compile and press Unlock first.');
      x.fix.push('Then go back to the Picker and press Place article on ' + t.tile + '.');
      return x;
    }
    if (o.kind === 'gone') {
      x.head = o.cause.charAt(0).toUpperCase() + o.cause.slice(1) + '.';
      x.lines.push('Its NL-BLOCKS row was deleted while the article was being made, so nothing was written.');
      x.fix.push('Go back to the Picker, click an empty article tile, and pick ' + artName(w) + ' from the shelf (it is in the group that matches a print item).');
      return x;
    }
    if (o.kind === 'taken') {
      x.head = o.cause.charAt(0).toUpperCase() + o.cause.slice(1) + '.';
      x.lines.push('Nothing was overwritten.');
      x.fix.push('Go back to the Picker and place ' + artName(w) + ' in another article tile, or empty ' + t.tile + ' first and press Place article on it.');
      return x;
    }
    if (o.how === 'queued') {
      x.head = 'Make queued the tile fill and may still run it.';
      x.lines.push('Cause: ' + o.cause + '. Nothing is confirmed yet, and the fill is not sent again so it cannot run twice.');
      x.fix.push('Wait a minute, then press Check the plan again.');
      x.fix.push('If ' + t.tile + ' is still empty: ' + byHandFill);
      x.button = { label: 'Check the plan again', act: 'read' };
      return x;
    }
    if (o.step === 'read') {
      x.head = 'Both writes were confirmed, but the plan read does not show them yet.';
      x.lines.push('ix-content sent back the article id for both writes. The Data Worker still shows the old state after ' + Math.max(1, w.causes.length) + ' reads.');
      x.fix.push('Go back to the Picker and refresh the page. ' + t.tile.charAt(0).toUpperCase() + t.tile.slice(1) + ' should hold ' + artName(w) + '.');
      x.fix.push('If it does not: ' + byHandFill);
      x.button = { label: 'Check the plan again', act: 'read' };
      return x;
    }
    // fill: config, no field, refused, or out of tries
    x.head = t.tile.charAt(0).toUpperCase() + t.tile.slice(1) + ' was not filled.';
    x.lines.push('Cause: ' + (o.how === 'retry' ? lastCause : o.cause) + '.' + (o.how === 'retry' ? tries : '') + (checked ? ' ' + checked : ''));
    x.fix.push(byHandFill);
    if (picker) x.fix.push(picker);
    if (o.kind !== 'config' && o.kind !== 'nofield') x.button = { label: 'Fill the tile again', act: 'fill' };
    return x;
  }

  // The panel over the foot: working state while trying, the message when it stops.
  function writeHtml() {
    var w = S.write;
    if (!w) return '';
    if (w.busy) {
      var what = w.step === 'link' ? 'Linking the print item to ' + artName(w)
               : w.step === 'fill' ? 'Placing ' + artName(w) + ' in ' + tileFacts().tile
               : 'Reading the plan back to confirm';
      var when = w.waitUntil ? '<span data-cfp-wcount>' + countText(w) + '</span>'
               : (w.attempt > 1 ? 'try ' + w.attempt + ' of ' + (RETRY_PAUSES.length + 1) : '');
      return '<div class="cfp-wpanel ix-modal-banner ix-modal-banner--info" role="status" aria-live="polite">' +
        '<span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="ix-modal-banner-text"><strong>' + esc(what) + '\u2026</strong>' + (when ? ' <span class="cfp-wwhen">' + when + '</span>' : '') + '</span></div>';
    }
    if (!w.fail) return '';
    var x = w.fail;
    return '<div class="cfp-wpanel cfp-wpanel--fail ix-modal-banner ix-modal-banner--alert" role="alert">' +
      '<div class="cfp-wbody">' +
        '<div class="cfp-whead">' + esc(x.head) + '</div>' +
        x.lines.map(function (l) { return '<div class="cfp-wline">' + esc(l) + '</div>'; }).join('') +
        (x.fix.length ? '<div class="cfp-wfixh">To fix it by hand</div>' + x.fix.map(function (l) { return '<div class="cfp-wfix">' + esc(l) + '</div>'; }).join('') : '') +
      '</div>' +
      (x.button ? '<button type="button" class="ix-btn ix-btn--primary cfp-wbtn" data-cfp-wact="' + esc(x.button.act) + '">' + esc(x.button.label) + '</button>' : '') +
    '</div>';
  }
  function countText(w) {
    var s = Math.max(0, Math.ceil((w.waitUntil - Date.now()) / 1000));
    return 'Try ' + w.attempt + ' failed: ' + (w.causes[w.causes.length - 1] || 'no answer') + '. Try ' + (w.attempt + 1) + ' of ' + (RETRY_PAUSES.length + 1) + ' in ' + s + ' s.';
  }
  var tick = null;
  function paintWrite() {
    if (!S || !S.root) return;
    draw();
    if (tick) { clearInterval(tick); tick = null; }
    var w = S.write;
    if (w && w.busy && w.waitUntil) tick = setInterval(function () {
      if (!S || S.write !== w || !w.waitUntil) { clearInterval(tick); tick = null; return; }
      var el = S.root && S.root.querySelector('[data-cfp-wcount]'); if (el) el.textContent = countText(w);
    }, 1000);
  }
  function writeCss() {
    if (document.getElementById('cfp-write-css')) return;
    var st = document.createElement('style'); st.id = 'cfp-write-css';
    st.textContent =
      '.cfp-modal .cfp-head{position:relative;}' +
      '.cfp-modal .cfp-info{position:absolute;top:16px;right:24px;}' +
      '.cfp-modal .cfp-wpanel{flex:0 0 auto;margin:0 !important;border-radius:0 !important;padding:12px 24px !important;display:flex;align-items:center;gap:16px;}' +
      '.cfp-modal .cfp-wpanel--fail{align-items:flex-start;max-height:38vh;overflow:auto;}' +
      '.cfp-modal .cfp-wbody{flex:1 1 auto;min-width:0;font-size:13px;line-height:1.45;}' +
      '.cfp-modal .cfp-whead{font-size:15px;font-weight:600;margin:0 0 4px;}' +
      '.cfp-modal .cfp-wline{margin:2px 0;}' +
      '.cfp-modal .cfp-wfixh{margin:8px 0 2px;font-family:var(--ix-font-mono,"DM Mono",monospace);font-size:11px;letter-spacing:.08em;text-transform:uppercase;}' +
      '.cfp-modal .cfp-wfix{margin:2px 0;padding-left:10px;border-left:3px solid var(--ix-gold,#C4A35A);}' +
      '.cfp-modal .cfp-wbtn{flex:0 0 220px;align-self:center;}' +
      '.cfp-modal .cfp-wwhen{font-weight:400;}';
    document.head.appendChild(st);
  }

  /* ── 5 · return ──────────────────────────────────────────── */
  function afterAsf(info) {
    if (!S) return;
    S.asfOpen = false;
    if (S.inForm && S.linking) return;                                                       // v1.3.0: Use that article closed the form
    if (S.inForm && (!info || !info.created || S.job.noLink)) {                              // v1.3.0: nothing to link; there is no palette to go back to
      var jb = S.job, made = info && info.created;
      close();
      if (jb.origin === 'picker' && jb.returnUrl) { window.location.href = jb.returnUrl; return; }
      if (typeof jb.onDone === 'function') { try { jb.onDone(made ? { created: made, msg: null } : { cancelled: true }); } catch (e) {} }
      return;
    }
    if (!info || !info.created) { show(); return; }   // nothing created: back to the palette, ticks intact
    var w = S.write;
    if (w && w.articleId === info.created && w.ok === true) { finish(w.msg); return; }
    if (!w || w.articleId !== info.created) {          // the hook never ran (e.g. the form stayed open first): start now
      show();
      startWrite(info.created, info.name, 'build');
      return;
    }
    if (!w.name && info.name) w.name = info.name;
    show();
  }
  function finish(msg) {
    var job = S.job, articleId = (S.write && S.write.articleId) || null;
    close();
    if (job.origin === 'picker' && job.returnUrl) {
      try { sessionStorage.setItem(RESULT_KEY, JSON.stringify({ at: Date.now(), msg: msg, allocId: job.allocation.id })); } catch (e) {}
      window.location.href = job.returnUrl;
      return;
    }
    if (typeof job.onDone === 'function') { try { job.onDone({ msg: msg, articleId: articleId }); } catch (e) {} }
  }
  // Cancel before an article exists; "Back to the Picker / Allocator" after. The article stays either way.
  function cancel() {
    var job = S.job, w = S.write, made = !!(w && w.articleId);
    close();
    if (job.origin === 'picker' && job.returnUrl) { window.location.href = job.returnUrl; return; }
    if (typeof job.onDone === 'function') {
      // The Allocator records articleId as a confirmed link, so it is passed only when the link landed.
      try { job.onDone(made && w.linked ? { articleId: w.articleId, msg: null } : { cancelled: true, created: made ? w.articleId : null }); } catch (e) {}
    }
  }
  function backLabel() {
    if (!(S.write && S.write.articleId)) return 'Cancel';
    return S.job.origin === 'picker' ? 'Back to the Picker' : S.job.origin === 'allocator' ? 'Back to the Allocator' : 'Close';
  }

  /* ── ⓘ badge (system-wide standard) ─────────────────────── */
  function infoBadge() {
    if (!window.IxInfo || typeof window.IxInfo.badge !== 'function') return '';
    return '<span class="cfp-info">' + window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Create from print',
      blurb: 'Makes the article for a print item that has none. The print page sits on the left; the Intake files that look like ' +
             'this story sit on the right, ticked. Untick, tick or add files, then Build opens the Asset Form with them.\n\n' +
             'When the article is created, ix-content links the print item to it and, from a Picker tile, ix-content puts it in ' +
             'that tile; the plan is then read back from the Data Worker, and only that read counts as done. A step that fails is ' +
             'tried again on its own after 3, 10 and 30 seconds. If it still fails, the panel says what was and was not written and ' +
             'exactly how to fix it by hand, with one button to try that step again. The article is never lost: Back to the Picker ' +
             'leaves it there, and the Picker offers Place article.',
      scenarios: [
        { name: 'Scenario I \u00b7 Bundles read', note: 'the Intake pool (TA_CONFIG.makeBundles)' },
        { name: 'ix-content \u00b7 /allocations/batch', note: 'link: the print item names its article, written to Webflow then D1 (TA_CONFIG.contentUrl) \u2014 v1.1.0 or later' },
        { name: 'ix-content \u00b7 /nl-blocks/batch', note: 'fill: the Picker tile holds the article, one update with the tile\u2019s version, Webflow then D1, refused when the issue is released or sent (TA_CONFIG.contentUrl) \u2014 v1.2.0 or later (v1.2.10; was Scenario 124)' },
        { name: 'Scenario L \u00b7 Generated media', note: 'a generated photo becomes an Available MEDIA row (TA_CONFIG.makeGenerateMedia)' },
        { name: 'Data Worker \u00b7 ix-issue-data', note: '/plan-board, read fresh on open and after the writes (TA_CONFIG.planBoard) \u2014 tile names from the Release Check Fix build' },
        { name: 'ix-asset-list Worker', note: 'this title\u2019s articles, for Link this one (TA_CONFIG.assetListUrl)' }],
      companions: 'ta-create-from-print-v1.1.0.css \u00b7 ix-print-photo v1.0.0+ (Missing photo: select, Find the source, Generate) \u00b7 ta-asf v1.11.13+ (afterCreate, onClosed) \u00b7 ix-pdf-pager \u00b7 ix-modals (banner) \u00b7 ix-info \u00b7 ' +
                  'pathways: inbxify-anthropic-proxy (picture pass, Generate prompt), fluxgen Worker (Generate), ix-issue-data /plan-board, ' +
                  'ix-asset-list /list, ix-content /allocations/batch and /nl-blocks/batch \u00b7 returns to ipp-picker v1.53+ (Place article)'
    }) + '</span>';
  }

  /* ── overlay ─────────────────────────────────────────────── */
  function toast(msg, tone) {
    if (window.IxToast && typeof window.IxToast.show === 'function') { try { window.IxToast.show(msg, tone || 'info'); return; } catch (e) {} }
    console.log(TAG, msg);
  }
  function mount() {
    var o = document.createElement('div');
    o.className = 'ix-overlay cfp-overlay';
    document.body.appendChild(o);
    S.root = o;
    o.addEventListener('click', onClick);
    o.addEventListener('keydown', onKey);
    o.addEventListener('mousedown', function (e) { if (S && S.pp) S.pp.handleMouseDown(e); });   // v1.2.7
    pageCss();
    writeCss();   // v1.2.5
    o.addEventListener('input', function (e) {
      if (!e.target.hasAttribute('data-cfp-q')) return;
      S.q = e.target.value; draw();
    });
    document.body.classList.add('cfp-lock');
  }
  // v1.1.3 — !important, because .ix-overlay sets display:flex !important.
  function hide() { if (S && S.root) S.root.style.setProperty('display', 'none', 'important'); document.body.classList.remove('cfp-lock'); }
  function show() {
    if (S && !S.root && S.inForm) mount();   // v1.3.0: the palette exists only for the write-back
    if (S && S.root) { S.root.style.removeProperty('display'); document.body.classList.add('cfp-lock'); draw(); }
  }
  function close() {
    if (tick) { clearInterval(tick); tick = null; }   // v1.2.5
    if (S && S.pp) S.pp.destroy();   // v1.2.7 — closes the Generate window too
    if (S && S.root && S.root.parentNode) S.root.parentNode.removeChild(S.root);
    document.body.classList.remove('cfp-lock');
    S = null;
  }
  function onKey(e) {
    var t = e.target.closest && e.target.closest('[data-cfp-tile]');
    if (t && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggle(t.getAttribute('data-cfp-tile'), e); return; }
    if (e.key === 'Escape') cancel();
  }
  function onClick(e) {
    var t = e.target;
    if (t.closest('[data-cfp-zoom]')) {
      e.stopPropagation();
      var f = fileById(t.closest('[data-cfp-zoom]').getAttribute('data-cfp-zoom'));
      if (f && window.InbxLightbox && window.InbxLightbox.open) window.InbxLightbox.open(f.imageUrl, { caption: f.name });
      return;
    }
    var tile = t.closest('[data-cfp-tile]');
    if (tile) { toggle(tile.getAttribute('data-cfp-tile'), e); return; }
    var pg = t.closest('[data-cfp-page]');
    if (pg) { if (S.pp && S.pp.mode !== 'idle') S.pp.reset(); S.page = Math.max(1, S.page + Number(pg.getAttribute('data-cfp-page'))); draw(); loadPage(S.page); return; }   // v1.2.8 — a box belongs to its page
    if (t.closest('[data-cfp-full]')) {
      var al = S.job.allocation;
      if (window.IxPdfPager && al.pdfUrl) window.IxPdfPager.open({ url: al.pdfUrl, page: S.page, pages: Number(al.issuePages) || undefined, title: al.issueName || '' });
      return;
    }
    // v1.2.8 — the spread
    if (t.closest('[data-cfp-spread]')) { S.spread = !S.spread; if (S.pp && S.pp.mode !== 'idle') S.pp.reset(); draw(); loadPage(S.page); return; }
    // v1.2.0 — missing photos · v1.2.7: ix-print-photo handles its own buttons
    if (S.pp && S.pp.handleClick(e)) return;
    var lk = t.closest('[data-cfp-link]');
    if (lk) { linkExisting(lk.getAttribute('data-cfp-link')); return; }
    if (t.closest('[data-cfp-nolink]')) { S.existing.dismissed = true; draw(); return; }
    if (t.closest('[data-cfp-recheck]')) { S.pic = { state:'idle', err:'', inPrint:{}, lead:'', note:{} }; runPicturePass(); return; }
    if (t.closest('[data-cfp-more]')) { S.showMore = !S.showMore; draw(); return; }
    if (t.closest('[data-cfp-reset]')) { S.picked = {}; for (var k in S.proposal) S.picked[k] = true; draw(); return; }
    if (t.closest('[data-cfp-retry]')) { S.pool.loading = true; draw(); loadPool(true); return; }
    var wa = t.closest('[data-cfp-wact]');                                           // v1.2.5
    if (wa) { manualStep(wa.getAttribute('data-cfp-wact')); return; }
    if (t.closest('[data-cfp-cancel]')) { cancel(); return; }
    if (t.closest('[data-cfp-go]')) { build(); return; }
    if (t.closest('[data-cfp-blank]')) { S.readFailed = false; S.rules = null; build({ noRead: true }); return; }   // v1.2.12
    if (t.closest('[data-cfp-useread]') && S.lastRead) { var lr = S.lastRead; S.rules = null; S.lastRead = null; build({ prefill: toPrefill(lr) }); return; }   // v1.2.14
  }

  /* ── public open ─────────────────────────────────────────── */
  /* v1.3.0 — the start screen's engine: the same state, no palette. */
  function attach(job, onChange) {
    if (!job || !job.allocation) return null;
    if (S) close();
    S = fresh(job);
    S.picSeq = 0;
    S.inForm = true;
    S.onChange = onChange || null;
    if (job.allocation.printTitle) loadExisting();
    else S.existing = { loading: false, err: '', items: [], dismissed: false };
    loadPool();
    return engine();
  }
  function engine() {
    return {
      state: function () { return S; },
      fileById: fileById,
      pickedIds: pickedIds,
      toggle: function (id) { if (S) { S.picked[id] = !S.picked[id]; draw(); } },
      reset: function () { if (S) { S.picked = {}; for (var k in S.proposal) S.picked[k] = true; draw(); } },
      retryPool: function () { if (S) { S.pool.loading = true; draw(); loadPool(true); } },
      dismissExisting: function () { if (S) { S.existing.dismissed = true; draw(); } },
      linkExisting: linkExisting,
      build: function (opt) { return S ? build(Object.assign({ noRead: true }, opt || {})) : false; },
      detach: function () { if (S && S.inForm && !S.root) { var jb = S.job; S = null; return jb; } return null; }
    };
  }
  function startSupported() {
    var A = window.InbxASF;
    return !!(A && typeof A.startApply === 'function' && typeof A.open === 'function');
  }
  function open(job) {
    if (!job || !job.allocation || !job.allocation.id) { toast('Create from print needs a print item.', 'err'); return false; }
    if (startSupported() && (!job.allocation.type || job.allocation.type === 'article')) {   // v1.3.0: the start screen, at step 2
      if (S) close();
      var ok = window.InbxASF.open({ mode: 'create', assetType: 'article', tenantId: cfg().taItemId || null, noWorkbench: true,
        start: { source: 'print', job: job } });
      if (ok === false) toast('The Asset Form would not open. Nothing was created.', 'err');
      return ok !== false;
    }
    if (job.allocation.type && job.allocation.type !== 'article') {
      toast('Create from print builds articles for now. This print item is \u201c' + job.allocation.type + '\u201d.', 'err');
      return false;
    }
    if (S) close();
    S = fresh(job);
    S.picSeq = 0;
    mount(); draw();
    loadExisting();   // v1.0.2
    loadPool();
    loadPage(S.page);
    return true;
  }

  /* v1.3.3 — Finish on an article draft (the Drafts tab, ix-drafts v1.0.0). */
  function openDraft(o) {
    o = o || {};
    var d = o.draft || {}, data = d.data || {}, ps = data.printSource || {};
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') { toast('The Asset Form is not loaded on this page. Refresh and try again.', 'err'); return false; }
    if (S) close();
    var issue = String(ps.issueName || data.printIssueSource || d.printIssue || '');
    var al = { id: d.allocId || '', type: 'article', pdfUrl: ps.pdfUrl || '', pdfPage: ps.pdfPage, issuePages: ps.issuePages,
               issueName: issue, page: ps.page, printTitle: ps.printTitle || d.name || '' };
    var link = !!d.allocId, ff = data.fromForm === true;   // v1.3.5: ff, a draft kept from the form
    if (ff) (Array.isArray(data.media) ? data.media : []).forEach(function (m) {
      if (m && m.mediaId && typeof window.InbxASF.addMedia === 'function') { try { window.InbxASF.addMedia({ mediaId: m.mediaId, imageUrl: m.imageUrl, name: m.name || '' }); } catch (e) {} }
    });
    S = fresh({ allocation: al, origin: 'drafts', noLink: !link, onDone: typeof o.onDone === 'function' ? o.onDone : null });
    S.inForm = true; S.asfOpen = true;
    S.pool.loading = false; S.existing.loading = false;
    var capList = ff ? (Array.isArray(data.media) ? data.media : []) : Object.keys(data.captions || {}).map(function (id) {   // v1.3.6
      var m = (data.prefilledMedia || []).filter(function (x) { return x && x.id === id; })[0] || {};
      return { mediaId: id, imageUrl: m.imageUrl || '', name: m.name || '', caption: data.captions[id], alt: '' };
    }).filter(function (m) { return m.imageUrl; });
    var prefill = {}, k;
    for (k in (data.prefill || {})) prefill[k] = data.prefill[k];
    if (issue && !prefill.printIssueSource) prefill.printIssueSource = issue;
    var ok = false;
    try {
      ok = window.InbxASF.open({
        mode: 'create', assetType: 'article', start: false, tenantId: cfg().taItemId || null, noWorkbench: true,
        prefill: prefill, prefilledMediaIds: data.prefilledMediaIds || [], prefilledMedia: data.prefilledMedia || [],
        bodyFromReader: data.bodyFromReader === true, printSource: ps.pdfUrl ? ps : null,
        draft: { id: d.id, kind: 'article', allocId: d.allocId || '', itemKey: d.itemKey || '', pages: d.pages || '' },   // v1.3.5: kept on Keep as draft
        jumpTo: o.jumpTo || '', draftSection: ff ? '' : String(data.section || ''),   // v1.3.4
        articleType: ff ? (data.articleType || '') : '', draftPhotos: capList,   // v1.3.5, v1.3.6
        noPhoto: data.noPhoto === true,
        afterCreate: link ? function (newId, meta) { return startWrite(newId, meta && meta.name, 'build'); } : null,
        onClosed: function (info) { afterAsf(info); }
      });
    } catch (e) { ok = false; console.error(TAG, 'ASF open threw', e); }
    if (ok === false) { S = null; toast('The Asset Form would not open. The draft is unchanged.', 'err'); return false; }
    return true;
  }

  /* ── Picker entry: read the address on load ──────────────── */
  function safeReturn(r) {
    r = String(r || '');
    return (r.charAt(0) === '/' && r.charAt(1) !== '/') ? r : '';   // same site only
  }
  // v1.1.2 — the Picker's "Set it on the article": open the form, then go back.
  function bootEdit(p) {
    var artId = p.get('ipp_edit'), ret = safeReturn(p.get('ipp_ret'));
    ['ipp_edit', 'ipp_ret'].forEach(function (k) { p.delete(k); });
    try {
      var qs = p.toString();
      history.replaceState(history.state, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    } catch (e) {}
    var tries = 0;
    (function wait() {
      if (window.InbxASF && typeof window.InbxASF.open === 'function') {
        window.InbxASF.open({ mode: 'edit', assetType: 'article', assetId: artId, articleId: artId,
          onClosed: function () { if (ret) window.location.href = ret; } });
        return;
      }
      if (tries++ > 50) { toast('The article form did not load on this page, so the article could not be opened.', 'err'); return; }
      setTimeout(wait, 100);
    })();
  }
  // v1.2.9 — the Picker's "+ New event" / "+ New listing": the create form, in its own tab.
  var ASF_NEW_TYPES = { event: 'event', realestate: 'listing' };   // HC-P-CFP-19
  function bootNew(p) {
    var t = String(p.get('asf_new') || ''); p.delete('asf_new');
    try {
      var qs = p.toString();
      history.replaceState(history.state, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    } catch (e) {}
    if (!ASF_NEW_TYPES[t]) { toast('This page was asked to create \u201c' + t + '\u201d, which it cannot. Nothing was opened.', 'err'); return; }
    var tries = 0;
    (function wait() {
      if (window.InbxASF && typeof window.InbxASF.open === 'function') {
        window.InbxASF.open({ mode: 'create', assetType: t,
          onClosed: function (r) {
            if (r && r.created) toast('The ' + ASF_NEW_TYPES[t] + ' is created. Go back to the plan tab: its shelf shows it.', 'ok');
          } });
        return;
      }
      if (tries++ > 50) { toast('The create form did not load on this page, so nothing was opened.', 'err'); return; }
      setTimeout(wait, 100);
    })();
  }
  function boot() {
    var p; try { p = new URLSearchParams(window.location.search); } catch (e) { return; }
    if (p.get('ipp_edit')) { bootEdit(p); return; }                 // v1.1.2
    if (p.get('asf_new')) { bootNew(p); return; }                   // v1.2.9
    var allocId = p.get('cfp_alloc'); if (!allocId) return;
    var planId = p.get('cfp_plan') || '', slotId = p.get('cfp_slot') || '', ret = safeReturn(p.get('cfp_ret'));
    ['cfp_alloc', 'cfp_plan', 'cfp_slot', 'cfp_ret'].forEach(function (k) { p.delete(k); });
    try {
      var qs = p.toString();
      history.replaceState(history.state, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    } catch (e) {}
    var go = function () {
      if (!planId) { toast('Create from print was opened without a plan.', 'err'); return; }
      readBoard(planId).then(function (b) {
        var al = (b.allocations || []).filter(function (a) { return a.id === allocId; })[0];
        if (!al) { toast('That print item is no longer on the plan. Nothing was opened.', 'err'); if (ret) window.location.href = ret; return; }
        open({ allocation: al, planId: planId, slotId: slotId, returnUrl: ret, origin: 'picker', board: b });
      }, function (e) {
        toast('Can\u2019t reach the data worker. Try again. (' + ((e && e.message) || e) + ')', 'err');
      });
    };
    // TA_CONFIG and the ASF load in the page body; wait for both.
    var tries = 0;
    (function wait() {
      if ((window.TA_CONFIG && window.InbxASF) || tries++ > 50) { go(); return; }
      setTimeout(wait, 100);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  /* ── v1.0.3 · Link existing articles (a whole issue) ─────── */
  var L = null;
  function lmScoreLabel(sc) { return sc >= 0.99 ? 'Same title' : sc >= 0.8 ? 'Close' : 'Possible'; }
  function lmArticle(id) { var a = L.arts; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function lmInit(arts) {
    var taken = {};
    (L.linkedIds || []).forEach(function (id) { taken[id] = 1; });
    L.arts = arts.filter(function (a) { return !taken[a.id]; });
    var pairs = [];
    L.rows.forEach(function (r) {
      r.cands = L.arts.map(function (a) {
        return { id: a.id, score: (titleSim(r.printTitle, a.name) + titleSim(a.name, r.printTitle)) / 2 };
      }).filter(function (c) { return c.score >= EXISTING_AT; })
        .sort(function (x, y) { return y.score - x.score; }).slice(0, LM_CHOICES);
      r.cands.forEach(function (c) { pairs.push({ r: r, c: c }); });
    });
    pairs.sort(function (x, y) { return y.c.score - x.c.score; });
    var usedRow = {}, usedArt = {};
    L.base = {};
    pairs.forEach(function (p) {
      if (usedRow[p.r.id] || usedArt[p.c.id]) return;
      usedRow[p.r.id] = 1; usedArt[p.c.id] = 1;
      L.base[p.r.id] = { art: p.c.id, on: p.c.score >= STRONG_AT };
    });
    L.rows.forEach(function (r) { if (!L.base[r.id]) L.base[r.id] = { art: '', on: false }; });
    L.cur = JSON.parse(JSON.stringify(L.base));
  }
  function lmScore(r, artId) { for (var i = 0; i < r.cands.length; i++) if (r.cands[i].id === artId) return r.cands[i].score; return 0; }
  function lmDupes() {
    var seen = {}, d = {};
    L.rows.forEach(function (r) {
      var c = L.cur[r.id]; if (!c.on || !c.art) return;
      if (seen[c.art]) { d[r.id] = seen[c.art]; d[seen[c.art].id] = r; } else seen[c.art] = r;
    });
    return d;
  }
  function lmToSend() { return L.rows.filter(function (r) { var c = L.cur[r.id]; return c.on && c.art; }); }
  function lmChanged(r) { var a = L.cur[r.id], b = L.base[r.id]; return a.on !== b.on || a.art !== b.art; }
  function lmDraw() {
    if (!L || !L.root) return;
    var body;
    if (L.loading) body = '<div class="cfp-busy"><span class="cfp-stars" aria-hidden="true"><i></i><i></i><i></i></span>Reading this title\u2019s articles and pairing them with the print\u2026</div>';
    else if (L.err) body = '<div class="cfp-err">' + esc(L.err) + '</div>';
    else {
      var dup = lmDupes();
      body = '<table class="cfp-lm-tbl"><thead><tr><th></th><th>Pg</th><th>Printed title</th><th>Existing article</th><th>Match</th></tr></thead><tbody>' +
        L.rows.map(function (r) {
          var c = L.cur[r.id], sc = c.art ? lmScore(r, c.art) : 0, fail = L.fails[r.id];
          var opts = '<option value=""' + (c.art ? '' : ' selected') + '>No match</option>' + r.cands.map(function (k) {
            var a = lmArticle(k.id) || {};
            var meta = [a.at ? String(a.at).slice(0, 10) : '', a.isDraft ? 'Draft' : ''].filter(Boolean).join(' \u00b7 ');
            return '<option value="' + esc(k.id) + '"' + (k.id === c.art ? ' selected' : '') + '>' + esc(a.name + (meta ? '  (' + meta + ')' : '')) + '</option>';
          }).join('');
          return '<tr class="' + (lmChanged(r) ? 'cfp-lm--changed' : '') + (fail ? ' cfp-lm--fail' : '') + '">' +
            '<td><input type="checkbox" data-lm-on="' + esc(r.id) + '"' + (c.on ? ' checked' : '') + (c.art ? '' : ' disabled') + ' aria-label="Link this row"></td>' +
            '<td class="cfp-lm-pg">' + esc(r.page == null ? '' : r.page) + '</td>' +
            '<td class="cfp-lm-pt">' + esc(r.printTitle) + '</td>' +
            '<td><select class="cfp-lm-sel' + (lmChanged(r) ? ' ix-picker-input--changed' : '') + '" data-lm-art="' + esc(r.id) + '"' + (r.cands.length ? '' : ' disabled') + '>' + opts + '</select>' +
              (dup[r.id] ? '<div class="cfp-lm-warn">Also chosen for p.' + esc(dup[r.id].page) + ' \u201c' + esc(dup[r.id].printTitle) + '\u201d</div>' : '') +
              (fail ? '<div class="cfp-lm-warn">Not linked: ' + esc(fail) + '</div>' : '') + '</td>' +
            '<td class="cfp-lm-sc">' + (c.art ? lmScoreLabel(sc) : (r.cands.length ? '' : 'Nothing close')) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    var n = L.loading || L.err ? 0 : lmToSend().length;
    var dupN = L.loading || L.err ? 0 : Object.keys(lmDupes()).length;
    var anyChg = !L.loading && !L.err && L.rows.some(lmChanged);
    L.root.innerHTML =
      '<div class="ix-modal ix-modal--wide cfp-modal cfp-lm" role="dialog" aria-modal="true" aria-label="Link existing articles">' +
        '<div class="cfp-head"><div class="cfp-eyebrow">Allocator \u00b7 link existing articles</div>' +
          '<div class="cfp-title">' + esc(L.issueName || 'This issue') + '</div>' +
          '<div class="cfp-sub">' + L.rows.length + ' print item' + (L.rows.length === 1 ? ' has' : 's have') +
            ' no article linked. Strong matches start ticked; check the rest.' + (L.truncated ? ' The article list came back incomplete, so some may be missing.' : '') + '</div></div>' +
        '<div class="cfp-lm-body">' + body + '</div>' +
        '<div class="cfp-foot">' +
          '<span class="cfp-count">' + (L.busy ? 'Linking\u2026' : n + ' to link') +
            (anyChg && !L.busy ? ' \u00b7 <button type="button" class="ix-revert" data-lm-reset>Back to the matches</button>' : '') + '</span>' +
          (dupN ? '<span class="cfp-wfail">One article is chosen for two print items. Pick one.</span>' : '') +
          '<span class="cfp-sp"></span>' +
          '<button type="button" class="ix-revert" data-lm-cancel>Cancel</button>' +
          '<button type="button" class="ix-btn ix-btn--primary cfp-go" data-lm-save' + (n && !dupN && !L.busy ? '' : ' disabled') + '>' +
            (Object.keys(L.fails).length ? 'Try again: link ' : 'Link ') + n + ' article' + (n === 1 ? '' : 's') + '</button>' +
        '</div></div>';
  }
  function lmClose() {
    if (L && L.root && L.root.parentNode) L.root.parentNode.removeChild(L.root);
    document.body.classList.remove('cfp-lock');
    L = null;
  }
  function lmSave() {
    var rows = lmToSend();
    if (!rows.length || Object.keys(lmDupes()).length) return;
    if (!contentUrl()) { L.err = 'This page has no TA_CONFIG.contentUrl (ix-content), so nothing can be linked.'; lmDraw(); return; }   // v1.2.6
    if (String(L.linkField).indexOf(LINK_PREFIX) !== 0) { L.err = 'The field \u201c' + L.linkField + '\u201d is not an ' + LINK_PREFIX + ' field, so nothing can be linked.'; lmDraw(); return; }
    var ops = rows.map(function (r) { return { id: r.id, field: L.linkField, assetId: L.cur[r.id].art }; });
    // v1.2.6: ix-content takes at most 50 ops a call (HC-P-CH3-2); one call per 50, in order.
    var chunks = [];
    for (var ci = 0; ci < ops.length; ci += 50) chunks.push(ops.slice(ci, ci + 50));
    L.busy = true; L.fails = {}; lmDraw();
    var linked = [];
    var seq = Promise.resolve();
    chunks.forEach(function (ch) {
      seq = seq.then(function () {
        return postLinks(ch, 'Link articles').then(function (x) {
          var res = (x.j && x.j.results) || [];
          if (!res.length) throw new Error((x.j && x.j.error) || ('ix-content answered HTTP ' + x.status));
          ch.forEach(function (op, k) {
            var r0 = null;
            for (var i = 0; i < res.length; i++) if (Number(res[i].i) === k) r0 = res[i];
            var why = !r0 ? 'no result came back'
              : r0.stale ? 'the print item changed just before the write; try again'
              : !r0.row ? (r0.error || 'not written')
              : String((r0.row.fields || {})[op.field] || '') !== String(op.assetId) ? (r0.error || 'the print item does not hold the article after the write') : '';
            if (why) L.fails[op.id] = why; else linked.push({ allocId: op.id, articleId: op.assetId });
          });
        }, function (e) {
          ch.forEach(function (op) { L.fails[op.id] = (e && e.message) || 'the request failed'; });
        }).catch(function (e) {
          ch.forEach(function (op) { L.fails[op.id] = (e && e.message) || 'the request failed'; });
        });
      });
    });
    seq.then(function () {
      if (!L) return;
      L.busy = false;
      var done = L.onDone, nOk = linked.length, nBad = Object.keys(L.fails).length;
      if (linked.length) {
        // Linked rows leave the panel; failed ones stay ticked.
        var ok = {}; linked.forEach(function (x) { ok[x.allocId] = 1; });
        L.rows = L.rows.filter(function (r) { return !ok[r.id]; });
      }
      if (typeof done === 'function') { try { done({ linked: linked }); } catch (e) {} }
      if (!nBad) { lmClose(); toast('Linked ' + nOk + ' article' + (nOk === 1 ? '' : 's') + ' to ' + (nOk === 1 ? 'its print item.' : 'their print items.'), 'ok'); return; }
      lmDraw();
      toast((nOk ? nOk + ' linked, but ' : 'Nothing was linked. ') + nBad + ' failed. They are still ticked for Try again.', 'err');
    });
  }
  function lmClick(e) {
    var t = e.target;
    if (t.closest('[data-lm-cancel]')) { if (!L.busy) lmClose(); return; }
    if (t.closest('[data-lm-reset]')) { L.cur = JSON.parse(JSON.stringify(L.base)); lmDraw(); return; }
    if (t.closest('[data-lm-save]')) { lmSave(); return; }
  }
  function lmChange(e) {
    var t = e.target, id;
    if ((id = t.getAttribute('data-lm-on'))) { L.cur[id].on = !!t.checked; lmDraw(); return; }
    if ((id = t.getAttribute('data-lm-art'))) {
      L.cur[id].art = t.value; L.cur[id].on = !!t.value; lmDraw(); return;
    }
  }
  function linkMany(o) {
    o = o || {};
    var rows = (o.rows || []).filter(function (r) { return r && r.id; });
    if (!rows.length) { toast('Every print item already has an article linked.', 'info'); return false; }
    var base = cfg().assetListUrl, ta = cfg().taItemId;
    if (L) lmClose();
    L = { rows: rows.map(function (r) { return { id: r.id, printTitle: String(r.printTitle || ''), page: r.page }; }),
          linkedIds: o.linkedIds || [], issueName: o.issueName || '', onDone: o.onDone,
          linkField: o.linkField || LINK_FIELD_FALLBACK, loading: true, err: '', fails: {}, busy: false, arts: [] };
    var ov = document.createElement('div');
    ov.className = 'ix-overlay cfp-overlay';
    document.body.appendChild(ov); L.root = ov;
    document.body.classList.add('cfp-lock');
    ov.addEventListener('click', lmClick);
    ov.addEventListener('change', lmChange);
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape' && L && !L.busy) lmClose(); });
    lmDraw();
    if (!base || !ta) { L.loading = false; L.err = 'This page has no TA_CONFIG.assetListUrl, so the title\u2019s articles cannot be read.'; lmDraw(); return true; }
    fetch(String(base).replace(/\/+$/, '') + '/list?type=article&title=' + encodeURIComponent(ta) + '&fresh=1', { method: 'GET' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = JSON.parse(t); } catch (e) {}
          if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('HTTP ' + r.status));
          return j;
        });
      })
      .then(function (j) {
        if (!L) return;
        var arts = (j.items || []).filter(function (it) {
          return refList((it.fieldData || {})[ART_TITLE_FIELD]).indexOf(ta) >= 0 && !it.isArchived;
        }).map(function (it) {
          return { id: it.id, name: String((it.fieldData || {}).name || ''), isDraft: !!it.isDraft, at: it.createdOn || it.lastUpdated || '' };
        }).filter(function (a) { return a.name; });
        L.truncated = !!j.truncated;
        lmInit(arts);
        L.loading = false; lmDraw();
      })
      .catch(function (e) {
        if (!L) return;
        L.loading = false; L.err = 'Could not read this title\u2019s articles: ' + ((e && e.message) || e) + '. Nothing was linked.'; lmDraw();
      });
    return true;
  }

  function titleScore(a, b) { a = String(a || ''); b = String(b || ''); return (a && b) ? (titleSim(a, b) + titleSim(b, a)) / 2 : 0; }   // v1.3.0
  window.InbxCreateFromPrint = { open: open, attach: attach, titleScore: titleScore, linkMany: linkMany, version: VERSION, file: FILE,
    filesFrom: filesFrom, rank: rank,   // v1.3.2 — for the drafting job
    captionsFor: captionsFor,           // v1.3.6
    photoMatch: photoMatch,             // v1.3.5 — the drafting job and Match photos again
    openDraft: openDraft,               // v1.3.3 — the Drafts tab's Finish
    _internal: { titleSim: titleSim, scoreGroup: scoreGroup, groupFiles: groupFiles },
    // v1.2.1 — what the guess was based on, for the open palette.
    debug: function () {
      if (!S || !S.ranked) { console.log(TAG, 'no palette open'); return; }
      console.log(TAG, 'key word:', S.key);
      console.table(S.ranked.slice(0, 10).map(function (r) {
        return { bundle: r.group.label, text: hasText(r.group), score: +r.score.toFixed(2), headline: +r.title.toFixed(2), byline: r.byline, photos: r.photos };
      }));
    } };
})();
