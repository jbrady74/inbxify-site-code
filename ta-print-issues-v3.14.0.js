/* ta-print-issues-v3.14.0.js
   ════════════════════════════════════════════════════════════════
   INBXIFY T-A — THE ALLOCATOR (the list of issues; was "Print Issues")
   Companions: ta-print-issues-v3.3.0.css
               ta-print-editions-v1.1.0.js (the print edition's half of each row, the switches, Check ads)
               ta-print-parse-v1.2.0.css  (upload modal + review-
                                           drafts strip; unchanged)
               ta-print-review-v1.5.4.js  (Print Issue · Intake Review)
               ta-cadence-board-v0.7.36.js (Print Issue · Allocator)

   ── v3.14.0 (30 Dec 2026, Allocator Check Ads S1; names and row ruled by Jeff, 30 Dec) — THE ALLOCATOR ──
   · The tab and this list are called The Allocator. Its three screens: Intake Review, Allocate, Check ads. Words only: the
     tab's data-w-tab stays PrintIssue. Replaces the 29 Sept names.
   · One row, two halves, on one fixed grid under column headings: newsletters (undecided, allocated, state), then the print
     edition (issue date, readers, ads linked, one ads button), drawn by ta-print-editions v1.1.0. The progress bar is gone:
     the two counts say the same.
   · Past issues moved in from Quill are listed with the rest, in their month, and a year that only they have gets its tab.
     They have nothing to allocate, so their row opens nothing. They show for a title with no print schedule too.
   · Check ads opens in place of the list.
   Without ta-print-editions the right half is empty and the rest works as before. HARDCODING: none new.

   ── v3.13.0 (30 Dec 2026, Print Front Page S1) — THE FRONT PAGE'S LEAD, ON THE ISSUE'S ROW ──
   For a title with no newsletter, an issue's row says which story leads the front page, with Change (ta-print-lead
   v1.0.0 owns the line and the pop-up). Any other title, or a page without that file: the row is as before.

   ── v3.12.1 (30 Dec 2026, Jeff) — the issue date may be left blank: it is then the 1st of the issue's month
   (ix-content v1.7.13 fills it in). Only the hint under the field changes.

   ── v3.12.0 (29 Dec 2026, Past Flipbooks S1) — THE PRINT ISSUE'S OWN DATE ──
   "Read the PDF" also asks for the issue date: the day readers may open the print edition on the title's Past Issues page.
   It is typed, never guessed, and may be left blank (then readers do not see the issue until it is dated in Quill). It is
   kept by ta-print-editions v1.0.0 when reading starts. The print schedule is unchanged ({ name, y, m }).

   ── v3.11.2 (28 Dec 2026) — MADE PLANS ARE SHOWN, NOT JUMPED OVER ──
   Found on the WLN January import (28 Dec): WLN-127A/127B existed but were not sent, so the window started at 128 and
   Jeff's dates landed on 128A/128B (doubling 3 and 10 Jan) and on a 129 nobody wanted. Now the first issue suggested
   is the one after the newest SENT plan, even when it already has plans; its made editions show "already made · kept
   as is" and are not made again. Whether a plan exists is also checked against every plan the Data Worker lists for
   the title, not only those printed on the page. ix-content v1.7.9 also refuses a second plan on one date and edition.

   ── v3.11.1 (11 Dec 2026) — THE PRINT ISSUE IS TYPED, NOT PICKED ──
   Jeff, 11 Dec: "We need to get rid of this rigid drop-down of available print issues. I need January 2027 and it's
   not there. I should be able to type it in simply." The "Which planned issue is this?" drop-down (schedule only, plus
   "Not on the calendar…") is replaced by one text box:
     · filled in with the likely issue: the row's issue when opened from a row; otherwise the first open issue on the
       schedule after the newest one with a PDF, or else the month after it (e.g. January 2027);
     · the schedule's open issues are offered as you type (a datalist); any name can be typed;
     · a name already with a PDF or a review is refused at the box (red line, Read the PDF stays off);
     · THE SUGGESTED ISSUE NUMBER follows the newest sent (locked) plan, then skips numbers already made (it used the
       highest number on the page, so a test plan like WLN-910A made it suggest 911);
     · a name not on the schedule is ADDED to it when Read the PDF is pressed (ix-content POST /titles-admin/print-plan,
       as + Add print issue; read back before the PDF is read), with its month and year shown under the box and read
       from the name when it says e.g. "January 2027". So a typed issue still gets its row on Print Issues and its
       month on the Month Plan, which reads the month from the print issue's name.
   HARDCODING: none new (the month list and the 2020 to 2100 year range are HC-P-C1-7's).

   ── v3.11.0 (11 Dec 2026, Month Plan S2) — THE UPLOAD MAKES EVERY EDITION OF EACH ISSUE ──
   Ruled (Jeff, 11 Dec, claude/Month-Plan-S2-Clone-Scoping-v0_2.md): a print import makes all of an issue's editions,
   not only A, so the Month Plan can place banners in every edition at once; each later edition is then filled from its
   A on Pub Plans (issues-tab v1.0.65, ix-content v1.7.5 /nl-blocks/fill). How many: the title's new TITLES-ADMIN field
   Editions per Issue (2 for Wyckoff's A and B, 4 for A to D), read from ix-issue-data v1.0.243 /plans
   title.editionsPerIssue when the window opens. Nothing is guessed: when the field is empty the window says so and
   suggests no plans; they can still be added by hand.
     · "Newsletter plans this issue feeds" lists one row per edition, grouped by issue: the issue number once (it
       changes every edition of that issue), the edition letter, its date and what will happen. A date typed on one
       edition suggests the next edition's date a week later, until that one is typed itself.
     · "+ add an issue" adds the next issue with all its editions; "+ add an edition" adds the next letter to the last
       issue; × takes one edition out.
     · Every edition is made through ix-content POST /nl-blocks/hydrate from the Default Layout, with its own letter
       (TOAST-TRUTH as before: the echo must hold the name, number and label sent).
   Retires HC-P-C1-4 (edition letter A only). HARDCODING (provisional): HC-P-MP2-1 editions are lettered A, B, C… in
   order up to Editions per Issue; HC-P-MP2-2 the next edition's date is suggested 7 days after the one before.

   ── v3.10.7 (3 Dec 2026, ASF Rethink C2) — DRAFT THIS ISSUE MOVES TO THE ALLOCATOR ──
   Jeff (3 Dec): the drafting job's buttons belong on the Allocator ("Draft items" for the issue, "Draft" on each row;
   ta-cadence-board v0.7.51). The issue row's "Draft this issue" is gone. The count line still opens the Drafts tab.
   Nothing else changes. HARDCODING: none new.

   ── v3.10.6 (3 Dec 2026, ASF Rethink C2) — THE COUNT OPENS THE DRAFTS; DRAFT THIS ISSUE ──
   Ruled (Jeff, 3 Dec):
     · The drafting job's line on an issue row ("12 drafted · 3 need you") is a link. It opens Content Library's
       Drafts tab with that print issue picked (ix-drafts v1.0.0 openDrafts; the type with drafts for the issue,
       Articles first). While the job runs ("Drafting 6 of 15…") the line stays plain words.
     · "Draft this issue" sits on the row when its Intake Review was sent but closed without Finish, so the job never
       ran for it: the row has items, it has a print issue name, no review is waiting to resume, and ix-draft-job
       v1.2.0 says draftable (no run finished here, none running or queued, no drafts counted). It starts the job for
       the issue (IxDraftJob.start), exactly as Finish would; the corner chip shows how it goes.
   The two controls stop the row's own click (they are buttons inside it). Nothing else changes.
   HARDCODING: none new (the button's words are the ruling's).

   ── v3.10.5 (3 Dec 2026, ASF Rethink C1b) — THE DRAFTING JOB'S COUNT ON THE ISSUE ROW ──
   Ruled (Jeff, 3 Dec): until C2's Drafts tab exists, the drafting job's results show as a count on the issue's row.
   A parsed issue's row gains one line under its meta: "12 drafted · 3 need you · 2 linked", or "Drafting 6 of
   15…" while the job runs (ix-draft-job v1.0.0, IxDraftJob.line). The row redraws when the job says something
   changed ('draft-job:changed' on the page bus). No line when nothing was drafted or the job is not on the page.
   Nothing else changes. HARDCODING: none new (the words are ix-draft-job's, HC-P-C1b-6).

   ── v3.10.4 (3 Dec 2026, ASF Rethink C1) — THE ADD PRINT ISSUE TITLE IN INK, NOT ORANGE ──
   The site's heading and paragraph styles reached into the window (an orange serif title, a serif note). The window's
   title, note and labels now set their own colour and font. Nothing else changes. HARDCODING: none new.

   ── v3.10.3 (3 Dec 2026, ASF Rethink C1) — THE ADD PRINT ISSUE WINDOW, PROPERLY LAID OUT ──
   Jeff (3 Dec): the window's formatting was "juvenile". It is now a compact 440px card in the Publisher Portal look:
   title and one-line note stacked at the top, Name full width, Month and Year side by side on one grid at equal
   heights, and a footer with the Cancel link and Add on the right. Its own classes (tpi-ai-*), so it no longer
   borrows the upload window's. Nothing else changes. HARDCODING: none new.

   ── v3.10.2 (3 Dec 2026, ASF Rethink C1) — EVERY ISSUE SHOWS; BLANK ISSUES CAN COME OFF THE SCHEDULE ──
   Jeff (3 Dec) did not want "12 issues planned for 2026", "2 of 12 published issues parsed" or the Show next issue /
   Hide upcoming buttons: they are gone, and the list always shows every issue on the schedule for the year. And: "we
   should just delete everything that's blank from October back to January 2026". A row with no PDF and no Intake
   Review now has a tick box; tick one or more and a bar offers "Remove from schedule" (with a Cancel link). It calls
   ix-content POST /titles-admin/print-plan/remove (v1.7.2), which publishes and reads back; the list updates with no
   reload. Ticked rows carry the gold border. Only the schedule changes. HARDCODING: none new.

   ── v3.10.1 (3 Dec 2026, ASF Rethink C1) — ADD THE NEXT PRINT ISSUE ──
   Jeff (3 Dec): "we should just always have the ability to add the next Print Issue whenever I want" (Wyckoff's
   schedule held only 2026, so January 2027 could not be uploaded into). The header gains "+ Add print issue": a
   small window with the name, month and year, filled with the month after the last one on the schedule (the name
   follows the month and year until you type your own). Add writes it to the title's print schedule through ix-content
   POST /titles-admin/print-plan (v1.7.1), which publishes and reads it back; the list then shows it at once (the year
   switcher gains the new year), with no reload. A name already on the schedule is refused and nothing is written.
   v3.10.0 was never merged; everything in it is here. HARDCODING: none new (HC-P-C1-6 is ix-content's).

   ── v3.10.0 (3 Dec 2026, ASF Rethink C1) — THE UPLOAD MAKES THE ISSUE'S NEWSLETTER PLANS ──
   Ruled (Jeff, 3 Dec): when a print PDF comes in, the upload asks which newsletter plans this print issue feeds and
   makes the ones that do not exist yet. For now Jeff types them ("something that's just for me to basically type in
   is a good place to do it now"); it gets smarter once the Quill Prospecting / onboarding work stores the title's
   decided schedule on TITLES-ADMIN. Only A plans are made (each B is cloned from its finished A later, ruled 3 Dec).
     · Step 1 of the Upload window gains "Newsletter plans this issue feeds": one row per plan, its issue number
       and its publication date. It starts with one row holding the next number after the title's highest plan
       (read from the Pub Plans list on this page, as "+ Add PubPlan" does); "+ add a plan" adds the number after.
       A row whose plan already exists says "already made · kept as is". × takes a row out. No rows = no plans.
     · Read the PDF first makes each new plan through ix-content POST /nl-blocks/hydrate, the route the Pub Plans
       page's "+ Add PubPlan" uses (the Default Layout's blocks come with it), one at a time, then reads the PDF.
       TOAST-TRUTH: a plan counts as made only when ix-content's echo holds the name and numbers sent. A failure
       stops before the read, names the plan and why, and keeps the rows; Read again makes the rest.
     · New plans show on the Pub Plans tab and the Allocator after a refresh (both read the list Webflow drew on
       this page). The reading screen says so.
   Needs TA_CONFIG.contentUrl (already set for the Allocator) and the title's short code (data-ta-short, which the
   Pub Plans page already uses). HARDCODING: HC-P-C1-4 edition letter A on every plan made here; HC-P-C1-5 the words.

   ── v3.9.3 (9 Nov 2026, Content Home S3) — THE UPLOAD GATE ASKS FOR
      ix-content, NOT 103B ──
   The Intake Review and the Allocator write ALLOCATIONS through the
   Worker ix-content now (TA_CONFIG.contentUrl). The gate that refuses an
   upload whose review could not create rows checks that address instead
   of TA_CONFIG.makeSlateWriter, and the ⓘ names ix-content. Nothing else
   changed.
               ix-refresh-helper-v1.1.0.js (page bus + write ledger;
                                           load BEFORE this file)
               ix-info-v1.0.1.js          (the ⓘ badge; optional)
               ix-lightbox-v1.1.0.js      (page zoom, in the review)

   ── v3.9.2 · STEP B-1 · ADS ARE NOT DECISIONS (ruled 29 Sept) ──
   September showed "38 undecided" when 24 of the 38 were print and
   house ads. Ads are a record of what printed, never assigned, so the
   undecided / allocated counts and the progress bar now cover content
   only, and the row's meta line adds "· N ads". Read from data-type on
   the hidden rows, and from the ledger for rows just sent.

   ── v3.9.1 · ONE ISSUE, ONE ROW, EVEN WHEN A SEND STOPPED (defect fix) ──
   Live 29 Sept: a Send that stopped on row 3 left September 2026 - T
   twice on the list, once as an issue with 3 items and once as a
   review "not on the calendar". Both were true (the 3 rows exist and
   the draft was kept) and the list showed them as two issues.
     · A saved review whose source matches an issue that already has
       rows now joins THAT row. The row keeps its counts and opens the
       Allocator; it also wears the gold border, says "Send stopped ·
       Intake Review not finished", and carries its own Resume review
       and Discard. It never appears in the in-progress box.
     · Issue rows are div role=button now (they can hold buttons),
       with Enter and Space to open.

   ── v3.9.0 · EVERY REVIEW BELONGS TO A PLANNED ISSUE, OR SAYS WHY NOT ──
   Ruled 29 Sept, after a header upload was named "AUGUST 1" and could
   not be fixed:
     · UPLOAD ASKS WHICH PLANNED ISSUE FIRST. The upload modal's name
       field is a picker of this title's planned issues, newest first,
       plus "Not on the calendar…", which reveals a name field. A row's
       own Upload PDF comes preset to that row; the header Upload
       starts on "Choose the planned issue…". Issues that already have
       a PDF or a review are listed but disabled, with the reason.
       Read the PDF stays disabled until an issue is named.
     · IXPrintIssues.planOptions(exceptKey) exposes the same list to
       the Intake Review (v1.5.0), whose header can re-pick the issue.
     · DISCARD ON EVERY IN REVIEW TILE. A small Discard text link; the
       tile then asks "Discard this Intake Review?" with Discard and
       Keep. The discard is checked by re-reading the saved-review
       list: the tile goes only when the Worker no longer has it.
       While asking, the tile does not resume on a stray click.
     · 'print-review:closed' (Intake Review v1.5.0) updates that
       review's name, pages checked and saved time at once, so a
       re-picked review lands in its row without waiting.
     · In review tiles are div role=button (they now hold a link),
       with Enter and Space to resume.

   ── v3.8.2 · UNFINISHED REVIEWS GET THEIR OWN BOX (29 Sept) ──
   Asked 29 Sept: in-review tiles need ceremony, as the old strip had.
     · Reviews that match no planned issue sit in the gold-bordered
       box the old strip used (.tpi-dr, ta-print-parse css, no CSS
       change), headed "Intake Review · in progress", above the
       planned rows. The box is the separating line.
     · Every In review tile, boxed or in its own issue's row, carries a
       gold border, so the state reads the same wherever it appears.
       Inline-important, because the list renders inside
       .publisher-wrapper (cascade law).

   ── v3.8.1 · A REVIEW IN PROGRESS IS ALWAYS AT THE TOP (defect fix) ──
   v3.8.0 put a saved review that matches no planned issue under "Not
   on the calendar", which sits below every planned row. Live on 29
   Sept the Wyckoff Oct26-test review (saved as "AUGUST 1") went to
   the bottom of a twelve-row list and read as lost. Unfinished work
   is never buried: an unmatched review now leads the list, above the
   planned rows, marked "not on the calendar". Matched reviews stay in
   their own issue's row. Nothing else changes.

   ── v3.8.0 · PRINT ISSUES · ONE ROW, ONE CLICK, ITS STAGE (29 Sept) ──
   Naming ruled 29 Sept. The tab holds three surfaces, and each names
   itself and its family:
       Print Issues                     THIS surface, the list
       Print Issue · Intake Review      ta-print-review
       Print Issue · Allocator          ta-cadence-board
   The Designer tab label becomes "Issues" under the rail group
   "01 Print Issues" (label only; data-w-tab stays "PrintIssue").
     · Header title: Print Issues.
     · EACH ISSUE ROW OPENS ITS STAGE. No PDF: Upload PDF. PDF read,
       review not finished: the row says IN REVIEW with pages checked
       and when it was saved, and opens the Intake Review where it was
       left. Finished: the row opens the Allocator, as before.
     · "Reviews in progress" FOLDS INTO THE ROWS. A saved review is
       matched to its planned issue by source, then by name; one that
       matches no planned issue leads the list (v3.8.1). With no schedule at all, saved reviews
       still show, in the strip, because there are no rows to join.
     · Inside an issue, the crumb is only "‹ Print Issues", small, above
       the Allocator. The issue name is the Allocator's own title now,
       so it is not repeated here (title first, flush left, UX-016).
     · A slot with a saved review is never hidden as "upcoming".
     · ⓘ: title and blurb use the new names. Upload-modal copy says
       "Intake Review" wherever it said "the review", and no longer
       names a stale review filename.

   ── v3.7.0 · THE ISSUE LIST REDRAWS ITSELF (29 Sept) ──
   The issue list was read from the hidden SLATE rows Webflow
   rendered at page load, so after the review's Finish (or a board
   save) it could only be right after a full page reload. Now it
   follows the tab-wide rule from ix-refresh-helper v1.1.0: A
   CONFIRMED WRITE OUTRANKS ANY READ THAT HAS NOT CAUGHT UP WITH IT.
     · harvest() reads the page, then lays the ledger over it: a
       row's confirmed disposition and plans replace the page's, a
       deleted row is not counted, and rows the page does not have
       yet (just written by the review) are counted from the ledger,
       under their own issue. Nothing here settles the ledger: the
       board reads every field and does that; this file only reads.
     · It listens on the page bus. 'slate:written' (review Finish,
       board save or delete) re-reads and redraws. 'print-review:
       finished' drops that draft from "Reviews in progress" at once,
       then re-asks the Worker. It answers 'slate:listening?', which
       is what lets the review's Finish stop reloading the page.
     · ⓘ: the header carries IxInfo.badge() (standing rule, 29 Sept).

   ── v3.6.0 · THE MODAL ENDS AT EXTRACT · THE REVIEW IS A SURFACE ──
   Ruled 27 Sept: the review opens in place of the issue board
   inside the Print Issues tab; the upload modal only uploads and
   reads. Step A of the build plan.

     · The modal keeps steps 1–2: choose the PDF, read every page,
       stitch, extract events and listings. When extraction is done
       it hands the whole run to IXPrintReview.open() and closes.
       The review step, its tables, the page viewer and the 103B
       write path have MOVED to ta-print-review-v1.0.0.js.
     · The PDF is STORED at upload: the raw file goes to Uploadcare
       while the pages are being read, and the cover goes while the
       stitch runs, so a resumed review can render its pages and the
       write path no longer uploads anything. Both URLs travel in
       the handoff. A failed store costs later page viewing, never
       the review itself: the live pdf.js document is handed over
       too, and the console says what failed.
     · "Continue without this page": the failed-pages step gains a
       third choice. The pages that read are kept, the failed ones
       are skipped, and the stitch runs on what exists (the Worker
       already drops the gaps). Whatever was printed on a skipped
       page can be added in the review with "Add an item".
     · REVIEWS IN PROGRESS. The issue list asks the Worker for this
       title's saved drafts (GET /drafts?title=) and shows each one
       in a strip above the calendar: name, source, pages checked,
       when it was saved, and a Resume button that opens the review
       exactly as it was left. Uploading a PDF that already has a
       draft is stopped with the same choice: resume it, or discard
       the draft and read again. Never both.
     · HANDOFF CONTRACT (to IXPrintReview.open): { key, issueName,
       source, pages, taId, pdfUrl, coverUrl, folio, phases, items,
       pdf }. folio maps pdfPage → printedPageNumber from the page
       reads. Items keep the v3.5.2 shape; if a stitch item carries
       maybeContinues { reasons: [..] } (Worker v1.3.0, meaning "may
       continue the item before it"), it becomes continues
       { prevId, why } on the row — the review shows the join offer
       only where that evidence exists.
     · If ta-print-review is not on the page, the run stops with a
       message instead of pretending: there is no review step here
       to fall back to.
     · Deferred from Step A: the ix-progress "Check Make" wording on
       Worker calls — that fix needs the ix-progress source.

   ── v3.5.2 · SEE THE ACTUAL PAGES ──
   Asked 27 Sept: a way to look at the printed page while reviewing.
   The in-modal page viewer this added has moved to the review
   surface (v3.6.0), where the pages live now.

   ── v3.5.1 · EVERY AD KEPT · LISTINGS IN ADS · HOUSE ADS ──
   Rulings (Jeff, 27 Sept), before v3.5.0 was deployed. Needs
   ix-print-parse v1.1.1. v3.5.0 was never deployed: discard it.
     · Listings shown in an ad are read as RE items (any status), the
       ad's agent as the suggested Agent. Ads with only statistics
       give none. Homes sold long ago are still read; untick later.
     · Every print ad is kept; the publisher's own ads are house ads.
       (Their sections render in the review surface since v3.6.0.)
     · Ads are NOT written to SLATE in this version (103B v1.3,
       build step B, adds them).

   ── v3.5.0 · EVENTS AND LISTINGS, ITEM BY ITEM (Allocator step 1) ──
   Spec: Allocator-RE-Events-Spec v1.10, build step 1 (Parser).
   Needs ix-print-parse v1.1.0 (/extract, new stitch types).
     · Two row types: Events page and RE page — ONE row per page.
     · After the stitch, /extract reads the items on those pages and
       the event announced by any flagged article or ad.
     · Listing Phase is matched against the LIVE options from the
       ix-asset-list Worker (TA_CONFIG.assetListUrl). No word list
       lives here.
     · A failed page read for items does not stop the run.
     · Nothing is created or updated for events or listings yet
       (steps 3–4). SLATE gained the Events page / RE page type
       options on 27 Sept, but 103B v1.2 maps type through fixed
       ids and does not know them, so those rows are still written
       as "other" — by the review surface now. 103B v1.3 ends that.

   HARDCODED (provisional, logged):
     · HC-P-AL-1 — "Sold" is the phase that hides price by default.
       Platform rule (ruled 26 Sept). Lives in the review surface
       since v3.6.0; nothing here reads it.
     · HC-TPI-PDFJS — the pdf.js 3.11.174 cdnjs URL. Platform
       library pin; TA_CONFIG.pdfjsUrl overrides it (here and in
       ta-print-review).

   ── v3.4.1 · A PARSED ISSUE IS NEVER HIDDEN ──
   An issue with rows is work in hand, whatever its date: isFuture()
   returns false as soon as a slot has an issue attached. Hiding
   still applies to genuinely empty future months. The year shown
   opens on the newest year that has a parsed issue.

   ── v3.4.0 · CUSTOMER, NOT ADVERTORIAL · RANGE SELECT · NO SCROLL JUMP ──
   Every editorial piece is an Article; what makes one paid is its
   Customer (SLATE `suggested-customer`, read back by 103B v1.2).
   Shift-click ranges, Cmd/Ctrl toggles. Redraws restore scroll.

   ── v3.3.x · UPLOAD IS LIVE ──
   v3.3.0 introduced the three-step modal and the write order (cover
   first, then row 1 alone, checked — TOAST-TRUTH — then the rest).
   v3.3.1 kept the chosen file on screen; v3.3.2 removed the doubled
   filename; v3.3.3 let a failed page keep the run alive with Retry;
   v3.3.4 gave the long stitch a clock and a moving stripe.
   DUPLICATES: a PDF whose filename already has SLATE rows is
   refused before reading, with the row count. Future slots can
   upload. Off-calendar Upload PDF in the header.

   CONFIG. Upload renders disabled, naming what is missing, unless
   TA_CONFIG carries printParseWorker, makeSlateWriter,
   uploadcarePublicKey and taItemId. No tenant value lives here.

   Mounts in the `PrintIssue` pane, ABOVE the Print Issue Slate Plan.

   ── v3.2.3 · THE SURFACE NAME IS A VARIABLE ──
   SURFACE holds the name once; the header, the fallback and the
   breadcrumb read it.

   ── v3.2.2 · HEADER RENAMED · "Print Issue Allocator" ──
   The naming hierarchy:
       01 Print Issues          the object   (rail group, ta-chrome)
          Allocator             the tool     (Designer tab label)
          Print Issue Allocator the surface  (this header)
   `data-w-tab` is still "PrintIssue" and must stay that way —
   ta-chrome's RAIL_GROUPS keys on it. Do not tidy it to match a
   label.

   ── v3.2.0 · IT WEARS THE CANONICAL HEADER ──
   IxHeader.render / IxHeader.refreshBtn / IxTabs.l1. Hard
   dependency: ix-header and ix-refresh-helper load BEFORE this
   file; if either is missing the header degrades, never throws.

   ── v3.1.0 · MATCH ON SOURCE, NOT ON A NAME TYPED SIXTEEN TIMES ──
   A plan entry may carry a source (the PDF filename). Matched on
   source first, then name, then nothing. Unmatched issues show
   under "Not on the calendar" and are never dropped.

   ── v3.0.x · THE PLAN IS THE SCHEDULE ──
   print-issue-plan-json on TITLES-ADMIN, bound as data-issue-plan.
   Real publishing systems store a schedule, they do not compute
   one. The attribute is found wherever it is bound, but never the
   wrong title's: data-id must match this title when several render.

   ── FAIL-SAFE ──
   No pane, no frequency, an unmatched name: returns false or falls
   back and changes nothing. Never throws.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var VERSION = '3.14.0';

  /* v3.2.3 — the surface name, once. Read by headHtml() for both
     the canonical header and its fallback, and by the breadcrumb
     back-button. NOT tenant data: this is the name of the tool,
     the same on every title. The per-title name is the SUBTITLE,
     which ix-header resolves on its own from the live TITLE. */
  var SURFACE = 'The Allocator';
  var TAG = '[print-issues v' + VERSION + ']';

  /* v3.3.0 — the upload gate is uploadGate(), in PARSE below. It is
     derived from config, not a constant. */

  var MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];

  var S = {
    parsed: [],        /* issues found in the DOM */
    orphans: [],       /* parsed but matching no planned issue */
    tick: {},          /* v3.10.2 — blank issues ticked for removal, by name */
    rmBusy: false,
    rmErr: '',
    plan: [],          /* the schedule, as stored */
    planned: false,    /* false when no plan is set — say so, do not fake one */
    drafts: [],        /* v3.6.0 — saved reviews from the Worker */
    discard: null,     /* v3.9.0 — key being asked about */
    discardBusy: null, /* v3.9.0 — key being discarded */
    discardErr: {},    /* v3.9.0 — key -> why it failed */
    year: null,
    show: 'past',      /* 'past' | 'next' | 'all' */
    picked: null,
    root: null,
    boardHost: null
  };

  // ══════════════════════════════════════════════════════════
  // CONFIG
  // ══════════════════════════════════════════════════════════

  function cfg() { return window.TA_CONFIG || {}; }

  /* THE PLAN IS THE SCHEDULE. Read, never computed.

     [{ "name": "September 2026", "y": 2026, "m": 9 }]

     `m` is 1-based, because a human writing this by hand in Webflow
     will write 9 for September. Only `name` is required — y/m are
     for sorting and for knowing what is in the past, and an entry
     without them still renders, just at the end of its year. */
  /* This title's TITLES-ADMIN id. .ta-item is the element that
     already anchors tenancy for every other surface on the page. */
  function titleAdminId() {
    var el = document.querySelector('.ta-item');
    if (!el) return '';
    return (el.getAttribute('data-title-id') ||
            el.getAttribute('title-admin-id') ||
            el.getAttribute('data-title-admin-id') || '').trim();
  }

  /* Find the plan wherever it is bound, but never take the wrong
     title's. A Collection List filtered by PUBLISHER renders one
     element per title, so "the first one" is a tenancy breach that
     looks like data. */
  function planSource() {
    var all = document.querySelectorAll('[data-issue-plan]');
    if (!all.length) return null;

    var mine = titleAdminId();
    if (mine) {
      for (var i = 0; i < all.length; i++) {
        var id = (all[i].getAttribute('data-id') ||
                  all[i].getAttribute('data-title-id') || '').trim();
        if (id && id === mine) return all[i];
      }
    }

    /* One candidate and no id to match on is unambiguous. */
    if (all.length === 1) return all[0];

    console.error(TAG, all.length + ' elements carry data-issue-plan and none ' +
                       'matches this title (' + (mine || 'no id found') + '). ' +
                       'Refusing to guess \u2014 bind data-id alongside it.');
    return null;
  }

  function readPlan() {
    var el = planSource();
    var raw = (el && el.getAttribute('data-issue-plan')) || cfg().printIssuePlan || '';
    raw = String(raw).trim();

    if (!raw) {
      console.warn(TAG, 'no data-issue-plan found on any element \u2014 no schedule ' +
                        'to show. Bind print-issue-plan-json to data-issue-plan.');
      return { plan: [], ok: false };
    }

    var arr;
    try { arr = JSON.parse(raw); }
    catch (e) {
      /* A malformed plan is louder than a missing one: something was
         set and it is wrong, which is worse than nothing being set. */
      console.error(TAG, 'print-issue-plan-json will not parse \u2014 ' +
                         'no schedule shown.', e.message);
      return { plan: [], ok: false, bad: true };
    }
    if (!arr || !arr.length) return { plan: [], ok: false };

    var out = [];
    arr.forEach(function (e, i) {
      if (!e || !e.name) {
        console.warn(TAG, 'plan entry ' + i + ' has no name \u2014 skipped.');
        return;
      }
      var y = parseInt(e.y, 10);
      var m = parseInt(e.m, 10);
      out.push({
        k:      (y || 0) + '-' + (m || 0) + '-' + e.name,
        label:  String(e.name),
        y:      y || null,
        m:      (m >= 1 && m <= 12) ? m - 1 : null,   /* to 0-based internally */
        sub:    e.sub ? String(e.sub) : '',
        /* The reliable key. Optional, because an entry is written
           before its PDF exists and cannot know the filename yet. */
        source: e.source ? String(e.source).trim() : ''
      });
    });
    return { plan: out, ok: out.length > 0 };
  }

  // ══════════════════════════════════════════════════════════
  // READ
  // ══════════════════════════════════════════════════════════

  function attr(el, n) { return (el.getAttribute(n) || '').trim(); }

  /* Tolerant on the three attributes added Sep 5 only. A name bound
     slightly differently still renders, and the console says which
     alias answered — a blank page teaches nothing. The two
     pre-existing attributes are read strictly, because the board
     already depends on those exact names. */
  function attrAny(el, names) {
    for (var i = 0; i < names.length; i++) {
      var v = attr(el, names[i]);
      if (v) return { v: v, k: names[i] };
    }
    return { v: '', k: null };
  }
  var A_NAME  = ['data-issue-name', 'data-print-issue-name'];
  var A_PAGES = ['data-issue-pages', 'data-print-issue-pages'];
  var A_ON    = ['data-parsed-on', 'data-parsed'];

  /* v3.7.0 — the ledger (ix-refresh-helper v1.1.0), read only. */
  function ledger() {
    var X = window.IxRefresh;
    return (X && X.pending && X.pendingAll) ? X : null;
  }

  function harvest() {
    var rows = document.querySelectorAll('.slate-item');
    var by = {}, order = [], seen = {};
    var X = ledger(), onPage = {};

    Array.prototype.forEach.call(rows, function (el) {
      if (!attr(el, 'data-name')) return;          /* an unbound row is not a row */

      /* v3.7.0 — a confirmed write outranks the page */
      var sid = attr(el, 'data-slate-id');
      if (sid) onPage[sid] = 1;
      var pend = (X && sid) ? X.pending('slate', sid) : null;
      if (pend && pend._deleted) return;

      var src = attr(el, 'data-source');
      var key = src || '\u2014 no source \u2014';

      if (!by[key]) {
        var nm = attrAny(el, A_NAME), pg = attrAny(el, A_PAGES), on = attrAny(el, A_ON);
        [['name', nm], ['pages', pg], ['parsed', on]].forEach(function (p) {
          if (p[1].k && !seen[p[0]]) seen[p[0]] = p[1].k;
        });
        by[key] = {
          source: src, name: nm.v, named: !!nm.v,
          pages: parseInt(pg.v, 10) || 0,
          parsed: on.v,
          cover: attr(el, 'data-cover-url'),
          items: 0, alloc: 0, park: 0, del: 0, und: 0, ads: 0
        };
        order.push(key);
      }

      var I = by[key];
      I.items++;
      if (!I.cover) I.cover = attr(el, 'data-cover-url');

      var d = attr(el, 'data-disposition').toLowerCase();
      var hasPlan = el.querySelectorAll('.slate-plan').length > 0;
      if (pend && pend['disposition'] != null) d = String(pend['disposition']).toLowerCase();
      if (pend && pend['publication-plans']) hasPlan = pend['publication-plans'].length > 0;
      var ty = (pend && pend['type']) ? String(pend['type']).toLowerCase() : attr(el, 'data-type').toLowerCase();
      if (ty === 'print-ad' || ty === 'house-ad') I.ads++;   /* v3.9.2 */
      else tally(I, d, hasPlan);
    });

    /* v3.7.0 — rows confirmed on this page that the page does not list
       yet (a review just finished). Counted under their own issue. */
    if (X) {
      var mine = taId();
      X.pendingAll('slate').forEach(function (e) {
        var f = e.fields || {};
        if (onPage[e.id] || f._deleted) return;
        if (!f['name'] && !f['print-title']) return;   /* a partial record is not a row */
        if (mine && f['title-admin'] && f['title-admin'] !== mine) return;
        var src = String(f['source'] || '');
        var key = src || '\u2014 no source \u2014';
        if (!by[key]) {
          var nm = String(f['print-issue-name'] || '');
          by[key] = {
            source: src, name: nm, named: !!nm,
            pages: parseInt(f['print-issue-pages'], 10) || 0,
            parsed: String(f['parsed-on'] || ''),
            cover: String(f['cover-url'] || ''),
            items: 0, alloc: 0, park: 0, del: 0, und: 0, ads: 0
          };
          order.push(key);
        }
        var I = by[key];
        I.items++;
        if (!I.cover && f['cover-url']) I.cover = String(f['cover-url']);
        var fty = String(f['type'] || '').toLowerCase();
        if (fty === 'print-ad' || fty === 'house-ad') I.ads++;   /* v3.9.2 */
        else tally(I, String(f['disposition'] || 'undecided').toLowerCase(),
                   (f['publication-plans'] || []).length > 0);
      });
    }

    var found = Object.keys(seen).map(function (k) { return k + '=' + seen[k]; });
    if (found.length) console.log(TAG, 'issue attributes read:', found.join(' '));
    return order.map(function (k) { return by[k]; });
  }

  function tally(I, d, hasPlan) {
    if (d === 'not-for-newsletter') I.del++;
    else if (d === 'held')          I.park++;
    else if (hasPlan)               I.alloc++;
    else                            I.und++;
  }

  // ══════════════════════════════════════════════════════════
  // SLOTS
  // ══════════════════════════════════════════════════════════

  /* Slots ARE the plan, filtered to the year. No arithmetic — an
     entry exists or it does not. */
  function slotsFor(year) {
    return S.plan.filter(function (e) { return e.y === year; });
  }

  /* Every year the plan mentions, newest first. A year with no
     entries has no tab, because there is nothing to show in it. */
  function planYears() {
    var seen = {}, out = [];
    S.plan.forEach(function (e) { if (e.y && !seen[e.y]) { seen[e.y] = 1; out.push(e.y); } });
    out.sort(function (a, b) { return b - a; });
    return out;
  }

  function norm(s) { return String(s || '').toLowerCase().replace(/[\s.,]/g, ''); }

  /* Never on parsed-on: an issue READ in August can be the September
     issue, and dating it by when it was read would file it wrong.

     SOURCE FIRST. It is the PDF filename — one value per parse, on
     every row, never hand-typed, and already what harvest() groups
     on. Name is the fallback for a slot whose PDF does not exist
     yet, and it is display-only once a source is present.

     Two passes, not one: every source match is taken BEFORE any name
     match is considered. Otherwise a slot earlier in the year could
     claim an issue by a loose name match and leave the slot that
     names its source exactly with nothing. */
  function attach(slots) {
    var used = {};
    slots.forEach(function (s) { s.issue = null; });

    slots.forEach(function (s) {
      if (!s.source) return;
      for (var i = 0; i < S.parsed.length; i++) {
        if (used[i]) continue;
        if (norm(S.parsed[i].source) === norm(s.source)) {
          s.issue = S.parsed[i]; used[i] = 1; return;
        }
      }
    });

    slots.forEach(function (s) {
      if (s.issue) return;
      for (var i = 0; i < S.parsed.length; i++) {
        var I = S.parsed[i];
        if (used[i] || !I.named) continue;
        if (norm(I.name) === norm(s.label)) { s.issue = I; used[i] = 1; return; }
      }
    });

    /* Anything unmatched is shown, not dropped. A rename or a typo
       must never make an issue disappear. */
    /* v3.14.0: an issue planned in another year is on the calendar; it shows under its own year */
    S.orphans = S.parsed.filter(function (I, i) {
      return !used[i] && !S.plan.some(function (e) { return e.y !== S.year && ((e.source && norm(e.source) === norm(I.source)) || (I.named && norm(e.label) === norm(I.name))); });
    });

    /* v3.9.1 — a saved review of a PDF that already has rows (a Send
       that stopped) belongs to that issue, on its row. */
    var dUsed = {};
    S.parsed.forEach(function (I) {
      I.draft = null;
      for (var i = 0; i < S.drafts.length; i++) {
        if (dUsed[i]) continue;
        if (I.source && norm(S.drafts[i].source) === norm(I.source)) { I.draft = S.drafts[i]; dUsed[i] = 1; return; }
      }
    });

    /* v3.8.0 — a saved review joins its issue row. Source first, then
       name, same two passes as issues; only slots with no issue yet. */
    slots.forEach(function (s) { s.draft = null; });
    slots.forEach(function (s) {
      if (s.issue || !s.source) return;
      for (var i = 0; i < S.drafts.length; i++) {
        if (dUsed[i]) continue;
        if (norm(S.drafts[i].source) === norm(s.source)) { s.draft = S.drafts[i]; dUsed[i] = 1; return; }
      }
    });
    slots.forEach(function (s) {
      if (s.issue || s.draft) return;
      for (var i = 0; i < S.drafts.length; i++) {
        if (dUsed[i]) continue;
        if (S.drafts[i].issueName && norm(S.drafts[i].issueName) === norm(s.label)) {
          s.draft = S.drafts[i]; dUsed[i] = 1; return;
        }
      }
    });
    S.orphanDrafts = S.drafts.filter(function (_, i) { return !dUsed[i]; });
    return slots;
  }

  /* An entry with no month cannot be placed in time, so it is never
     treated as future — it shows rather than hides.
     v3.4.1 — nor is an issue that has been parsed. Rows on the slot
     mean work in hand, and work in hand is never hidden. */
  function isFuture(s) {
    if (s.issue) return false;
    if (s.draft) return false;          /* v3.8.0 — work in hand */
    if (s.y == null || s.m == null) return false;
    var n = new Date();
    return s.y > n.getFullYear() || (s.y === n.getFullYear() && s.m > n.getMonth());
  }

  // ══════════════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════════════

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c];
    });
  }

  function fmtDate(raw) {
    var d = new Date(raw);
    if (isNaN(d.getTime())) return raw || '';
    /* Webflow stores UTC. Without an explicit zone this renders a day
       early for anyone west of it — the same offset that hits the
       masthead and the splash. */
    try {
      return d.toLocaleDateString('en-US',
        { month: 'short', day: 'numeric', timeZone: cfg().titleTimezone || 'America/New_York' });
    } catch (e) { return raw; }
  }

  /* v3.6.0 — a saved-draft time, date and clock. */
  function fmtWhen(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var h = d.getHours(), ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12;
    return fmtDate(iso) + ', ' + h + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' + ap;
  }

  function progHtml(I) {
    return '<span class="tpi-prog">' +   /* v3.14.0: no bar, the counts say it */
      '<span class="tpi-n ' + (I.und ? 'tpi-n--open' : 'tpi-n--mute') + '">' +
        '<b>' + I.und + '</b><span>UNDECIDED</span></span>' +
      '<span class="tpi-n ' + (I.alloc ? 'tpi-n--done' : 'tpi-n--mute') + '">' +
        '<b>' + I.alloc + '</b><span>ALLOCATED</span></span>' +
      '</span>';
  }

  function filledHtml(I, label) {
    var done = I.und === 0;
    var d = I.draft;
    /* v3.9.1 — a div, so a stopped Send can carry its own buttons. */
    return '<div class="tpi-sl tpi-sl--parsed" data-tpi-open="' + esc(I.source) + '" role="button" tabindex="0"' +
             ' style="cursor:pointer' + (d ? ';border:2px solid var(--ix-gold, #C4A35A) !important' : '') + '">' +
      '<span class="tpi-cv">' +
        (I.cover ? '<img src="' + esc(I.cover) + '" alt="">' : 'COVER') + '</span>' +
      '<span class="tpi-mid">' +
        '<span class="tpi-mn">' + esc(I.named ? I.name : (label || I.source)) + '</span>' +
        '<span class="tpi-meta">' + esc(I.source) +
          (I.pages ? ' \u00b7 ' + I.pages + 'pp' : '') +
          ' \u00b7 ' + I.items + ' item' + (I.items === 1 ? '' : 's') +
          (I.ads ? ' \u00b7 ' + I.ads + ' ad' + (I.ads === 1 ? '' : 's') : '') +
          (I.parsed ? ' \u00b7 parsed ' + esc(fmtDate(I.parsed)) : '') +
        '</span>' +
        draftLineHtml(I) +   /* v3.10.5 */
        (window.TaPrintLead ? window.TaPrintLead.lineHtml(I.named ? I.name : (label || I.source)) : '') +   /* v3.13.0 */
        (d ? '<span class="tpi-meta" style="color:var(--ix-gold-ink, #8A6E2E) !important">Review not finished \u00b7 ' + (d.checked || 0) + ' of ' + (d.pages || '?') + ' pages checked' +
               (d.savedAt ? ' \u00b7 saved ' + esc(fmtWhen(d.savedAt)) : '') + '</span>' : '') +
        (d && S.discardErr[d.key] ? '<span class="tpi-meta" style="color:var(--ix-salmon-ink, #C0432B) !important">' +
               esc(S.discardErr[d.key]) + '</span>' : '') +
      '</span>' +
      progHtml(I) +
      (d ? stoppedActs(d)
         : '<span class="tpi-st ' + (done ? 'tpi-st--done' : 'tpi-st--open') + '">' +
             (done ? 'Complete' : 'Open') + '</span>' + editionCells([I.named ? I.name : '', label, I.source]) +
           '<span class="tpi-chev">\u203A</span>') +
    '</div>';
  }

  /* v3.14.0 — the print edition's half of a row (ta-print-editions), or nothing */
  function PE() { return window.TaPrintEditions && window.TaPrintEditions.cells ? window.TaPrintEditions : null; }
  function editionCells(names) { return PE() ? PE().cells(names) : ''; }
  function listed() {   /* every issue this page already has a row for, whatever its year */
    var o = S.plan.map(function (e) { return e.label; });
    S.parsed.forEach(function (I) { o.push(I.named ? I.name : I.source); });
    S.drafts.forEach(function (d) { if (d.issueName) o.push(d.issueName); });
    return o;
  }

  /* v3.10.5 — the drafting job's count for this issue (ix-draft-job), in ink, not orange.
     v3.10.6 — the count is a link to the Drafts tab; Draft this issue when the job never ran for a sent review. */
  function draftLineHtml(I) {
    var J = window.IxDraftJob;
    if (!J || typeof J.line !== 'function') return '';
    var nm = J.line(I.name) ? I.name : (I.named ? I.name : I.source);
    var t = J.line(I.name) || (I.named ? '' : J.line(I.source));
    var running = /^Drafting/.test(t || '');
    var canOpen = !!(window.IxDrafts && typeof window.IxDrafts.openDrafts === 'function');
    if (t && !running && canOpen) {
      return '<span class="tpi-meta tpi-dj"><button type="button" data-tpi-drafts="' + esc(nm) + '" title="Open the Drafts tab for this issue"' +
        ' style="border:0 !important;background:transparent !important;padding:0 !important;margin:0 !important;font:inherit;font-weight:600 !important;' +
        'color:#22252B !important;text-decoration:underline !important;text-underline-offset:2px;cursor:pointer">' + esc(t) + ' \u2192</button></span>';
    }
    if (t) return '<span class="tpi-meta tpi-dj" style="color:#22252B !important;font-weight:600">' + esc(t) + '</span>';
    /* v3.10.7: Draft this issue is on the Allocator now (ta-cadence-board v0.7.51, Draft items). */
    return '';
  }

  /* v3.9.1 — Resume and Discard for a stopped Send, on the issue row. */
  function stoppedActs(d) {
    var hasReview = !!(window.IXPrintReview && window.IXPrintReview.resume);
    if (S.discardBusy === d.key) return '<span class="tpi-act"><span class="tpi-meta">Discarding\u2026</span></span>';
    if (S.discard === d.key) {
      return '<span class="tpi-act tpi-act--wide">' +
        '<span class="tpi-meta">Discard this Intake Review? The rows already sent stay.</span>' +
        '<button type="button" class="ix-btn ix-btn--danger" data-tpi-discard-yes="' + esc(d.key) + '">Discard</button>' +
        '<button type="button" class="ix-revert" data-tpi-discard-no="1">Keep</button></span>';
    }
    return '<span class="tpi-st tpi-st--open">Stopped</span><span class="tpi-act">' +
      '<button type="button" class="ix-revert" data-tpi-discard="' + esc(d.key) + '">Discard</button>' +
      (hasReview ? '<button type="button" class="ix-btn ix-btn--primary ix-btn--gold" data-tpi-resume="' +
                     esc(d.key) + '">Resume review</button>' : '') +
      '</span>';
  }

  function emptyHtml(s) {
    var fut = isFuture(s);
    var why = uploadWhy();
    var off = !!why;
    var on = !!S.tick[s.label];   /* v3.10.2 */
    return '<div class="tpi-sl tpi-sl--empty' + (fut ? ' tpi-sl--future' : '') + (on ? ' tpi-sl--tick' : '') + '">' +
      '<span class="tpi-cv"><input type="checkbox" class="tpi-tk" data-tpi-tick="' + esc(s.label) + '"' +
        (on ? ' checked' : '') + (S.rmBusy ? ' disabled' : '') +
        ' title="Tick to remove this blank issue from the schedule" aria-label="Tick ' + esc(s.label) + '"></span>' +
      '<span class="tpi-mid">' +
        '<span class="tpi-mn">' + esc(s.label) +
          (s.sub ? ' <span class="tpi-meta">' + esc(s.sub) + '</span>' : '') + '</span>' +
        '<span class="tpi-meta">' + (fut ? 'not published yet'
          : PE() && PE().has(s.label) ? 'Past issue, not allocated'
          : s.source ? esc(s.source) + ' \u2014 not parsed yet'
          : 'no PDF uploaded') + '</span>' +
      '</span>' +
      '<span class="tpi-st tpi-st--none">' + (fut ? 'Upcoming' : 'Empty') + '</span>' +
      (editionCells([s.label]) ||   /* v3.14.0: a past issue moved in from Quill for this month */
      '<span class="tpi-act"><button type="button" class="ix-btn ix-btn--primary tpi-up"' +
        (off ? ' disabled title="' + esc(why) + '"' : '') +
        ' data-tpi-up="' + esc(s.k) + '">Upload PDF</button></span>') +
    '</div>';
  }

  /* v3.8.0 — an issue whose PDF is read and whose Intake Review is
     not finished. The whole row resumes the review. */
  function inReviewHtml(d, label, offCal) {
    var hasReview = !!(window.IXPrintReview && window.IXPrintReview.resume);
    var name = label || d.issueName || d.source || 'Untitled review';
    var asking = S.discard === d.key, busy = S.discardBusy === d.key;
    var err = S.discardErr[d.key] || '';
    var act = busy
      ? '<span class="tpi-meta">Discarding\u2026</span>'
      : asking
        ? '<span class="tpi-meta">Discard this Intake Review?</span>' +
          '<button type="button" class="ix-btn ix-btn--danger" data-tpi-discard-yes="' + esc(d.key) + '">Discard</button>' +
          '<button type="button" class="ix-revert" data-tpi-discard-no="1">Keep</button>'
        : '<button type="button" class="ix-revert" data-tpi-discard="' + esc(d.key) + '">Discard</button>' +
          '<span class="ix-btn ix-btn--primary ix-btn--gold">Resume review</span>';
    /* v3.9.0 — a div, because it now holds buttons. Resume is the
       tile; asking or discarding switches that off. */
    var resumable = hasReview && !asking && !busy;
    return '<div class="tpi-sl tpi-sl--parsed tpi-sl--review"' +
             (resumable ? ' data-tpi-resume="' + esc(d.key) + '" role="button" tabindex="0"' : '') +
             ' style="border:2px solid var(--ix-gold, #C4A35A) !important;cursor:' + (resumable ? 'pointer' : 'default') + '"' +
             (hasReview ? '' : ' title="ta-print-review is not loaded on this page"') + '>' +
      '<span class="tpi-cv">PDF</span>' +
      '<span class="tpi-mid">' +
        '<span class="tpi-mn">' + esc(name) + '</span>' +
        '<span class="tpi-meta">' + esc(d.source || '') +
          (d.pages ? ' \u00b7 ' + d.pages + 'pp' : '') +
          ' \u00b7 ' + (d.checked || 0) + ' of ' + (d.pages || '?') + ' pages checked' +
          (d.savedAt ? ' \u00b7 saved ' + esc(fmtWhen(d.savedAt)) : '') +
          (offCal ? ' \u00b7 not on the calendar' : '') +
        '</span>' +
        (err ? '<span class="tpi-meta" style="color:var(--ix-salmon-ink, #C0432B) !important">' + esc(err) + '</span>' : '') +
      '</span>' +
      (asking ? '' : '<span class="tpi-st tpi-st--open">In review</span>') +
      '<span class="tpi-act' + (asking ? ' tpi-act--wide' : '') + '">' + act + '</span>' +
    '</div>';
  }

  /* v3.9.0 — discard, verified by re-reading the list. */
  function discardReview(key) {
    if (!key || S.discardBusy) return;
    S.discardBusy = key; S.discard = null; delete S.discardErr[key];
    render();
    deleteDraft(key)
      .catch(function () { return null; })
      .then(function () { return fetchDrafts(); })
      .then(function () {
        S.discardBusy = null;
        var still = S.drafts.some(function (d) { return d.key === key; });
        if (still) S.discardErr[key] = 'Not discarded: the saved review is still there. Try again.';
        render();
      });
  }

  /* v3.6.0 — saved reviews, above the calendar. One place, one
     behavior: every draft for this title appears here, whether or
     not a slot or a parsed issue matches it. */
  function draftsStripHtml() {
    if (!S.drafts.length) return '';
    var hasReview = !!(window.IXPrintReview && window.IXPrintReview.resume);
    return '<div class="tpi-dr">' +
      '<span class="tpi-dr-h">In review</span>' +
      S.drafts.map(function (d) {
        return '<div class="tpi-dr-row">' +
          '<span class="tpi-dr-mn">' + esc(d.issueName || d.source || 'Untitled review') + '</span>' +
          '<span class="tpi-dr-meta">' + esc(d.source || '') +
            (d.pages ? ' \u00b7 ' + d.pages + ' pages' : '') +
            ' \u00b7 ' + (d.checked || 0) + ' checked' +
            (d.savedAt ? ' \u00b7 saved ' + esc(fmtWhen(d.savedAt)) : '') + '</span>' +
          '<span class="tpi-dr-act">' +
            (hasReview
              ? '<button type="button" class="ix-btn ix-btn--primary ix-btn--gold" data-tpi-resume="' +
                  esc(d.key) + '">Resume review</button>'
              : '<span class="tpi-dr-why">ta-print-review is not loaded on this page</span>') +
          '</span>' +
        '</div>';
      }).join('') +
      '</div>';
  }

  /* v3.3.0 — upload for an issue the schedule does not list. */
  function upHeadBtn() {
    var why = uploadWhy();
    return '<button type="button" class="ix-btn ix-btn--secondary tpi-up-h" data-tpi-up=""' +
      (why ? ' disabled title="' + esc(why) + '"' : '') + '>Upload PDF</button>';
  }

  function hasHeader() { return !!(window.IxHeader && window.IxHeader.render); }

  /* v3.7.0 — the ⓘ (standing rule, 29 Sept). Absent ix-info: nothing. */
  function infoBadge() {
    if (!(window.IxInfo && window.IxInfo.badge)) return '';
    return window.IxInfo.badge({
      file: 'ta-print-issues-v' + VERSION + '.js',
      version: VERSION,
      title: SURFACE,
      blurb: 'One row per print issue. No PDF yet: Upload PDF reads it page by page. In review: the row reopens its ' +
             'Intake Review where it was left. Sent: the row opens Allocate, where its stories go to newsletters. On the ' +
             'right is the issue\u2019s print edition for readers: its date, whether readers can open it, and its ads. Find ads ' +
             'reads every page with AI; Check ads opens them for a person to check. Allocating never waits for the ads.',
      scenarios: [
        { name: 'ix-content \u00b7 /allocations/batch', note: 'used by the Intake Review and Allocate to write ALLOCATIONS rows, Webflow first, then D1 (TA_CONFIG.contentUrl)' },
        { name: 'ix-content \u00b7 /editions', note: 'the print editions, their dates, page pictures, ads and switches' },
        { name: 'inbxify-anthropic-proxy', note: 'the AI that finds the ads' }
      ],
      companions: 'ta-print-issues-v3.3.0.css \u00b7 ta-print-editions v1.1.0 \u00b7 ix-edition-ads v1.1.0 \u00b7 ix-ad-finder v1.0.2 \u00b7 ix-print-parse Worker (page reads, drafts) \u00b7 ix-refresh-helper v1.1.0'
    });
  }

  function headHtml(right, extra) {
    if (!hasHeader()) {
      return '<div class="tpi-head"><h2 class="tpi-h2">' + esc(SURFACE) + '</h2>' +
             (extra || '') + '<span class="tpi-sp"></span>' + (right || '') + addIssueBtn() + upHeadBtn() + infoBadge() + '</div>';
    }
    return window.IxHeader.render({
      icon:  '\uD83D\uDCF0',            /* newspaper — the print issue itself */
      title: SURFACE,
      actions: [
        extra || '',
        right  || '',
        addIssueBtn(),   /* v3.10.1 */
        upHeadBtn(),
        window.IxHeader.refreshBtn({ attr: 'data-tpi-refresh' }),
        infoBadge()
      ]
    });
  }

  /* IxRefresh owns disable + spinner + restore, so no surface
     re-implements a loading state. */
  function wireRefresh() {
    var btn = S.root && S.root.querySelector('[data-tpi-refresh]');
    if (!btn) return;
    if (window.IxRefresh && window.IxRefresh.wire) {
      window.IxRefresh.wire(btn, function () {
        var read = readPlan();
        S.plan = read.plan; S.planned = read.ok;
        S.parsed = harvest();
        fetchDrafts();
        if (PE()) PE().load();   /* v3.14.0 */
        render();
      });
    } else {
      btn.addEventListener('click', function () { S.parsed = harvest(); fetchDrafts(); render(); });
    }
  }

  function render() {
    if (!S.root) return;
    if (S.picked) { showBoard(); return; }

    if (!S.planned) { renderNoPlan(); return; }

    var slots = attach(slotsFor(S.year)).slice().reverse();   /* newest first */
    var future = slots.filter(isFuture);

    /* v3.10.2 — every issue on the schedule shows; no counts, no show/hide (Jeff, 3 Dec). */
    var shown = slots;
    var blank = function (x) { return !x.issue && !x.draft; };
    Object.keys(S.tick).forEach(function (k) {   /* a tick on a row that is gone or no longer blank drops */
      if (!slots.some(function (x) { return x.label === k && blank(x); })) delete S.tick[k];
    });
    var nTick = Object.keys(S.tick).length;

    var years = planYears();
    if (PE()) PE().years(listed()).forEach(function (y) { if (years.indexOf(y) < 0) years.push(y); });   /* v3.14.0 */
    years.sort(function (a, b) { return b - a; });

    /* v3.14.0 — past issues with no row of their own go in at their month */
    var rows = shown.map(function (x) { return { m: x.m, html: x.issue ? filledHtml(x.issue, x.label) : x.draft ? inReviewHtml(x.draft, x.label) : emptyHtml(x) }; });
    if (PE()) PE().past(listed(), S.year).forEach(function (p) {
      var at = 0; while (at < rows.length && (rows[at].m == null || rows[at].m >= p.m)) at++;
      rows.splice(at, 0, { m: p.m, html: PE().pastRow(p.e) });
    });

    S.root.innerHTML =
      '<style>' +
      '.tpi-root .tpi-tk{width:16px;height:16px;margin:0;cursor:pointer;accent-color:#C4A35A}' +
      '.tpi-root .tpi-sl--tick{box-shadow:inset 0 0 0 2px #C4A35A}' +
      '.tpi-root .tpi-rmbar{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:10px 14px;border:2px solid #C4A35A;border-radius:8px;background:#FAF6EE;font-size:13px;color:#22252B}' +
      '.tpi-root .tpi-rmbar .tpi-sp{flex:1}' +
      '.tpi-root .tpi-rmerr{margin:0 0 12px;padding:8px 12px;border-radius:8px;background:#FBECEA;color:#A8322D;font-size:13px}' +
      '</style>' +
      headHtml('', '') +
      (PE() ? PE().top() : '') +   /* v3.14.0 — the two switches */

      /* v3.10.2 — ticked blank issues come off the schedule in one go. */
      (nTick
        ? '<div class="tpi-rmbar">' +
            (S.rmBusy
              ? '<span>Removing ' + nTick + ' issue' + (nTick === 1 ? '' : 's') + ' from the schedule\u2026</span>'
              : '<span><b>' + nTick + '</b> blank issue' + (nTick === 1 ? '' : 's') + ' ticked: ' +
                  esc(Object.keys(S.tick).join(', ')) + '</span>' +
                '<span class="tpi-sp"></span>' +
                '<button type="button" class="ix-revert" data-tpi-rm-cancel="1">Cancel</button>' +
                '<button type="button" class="ix-btn ix-btn--primary" data-tpi-rm="1">Remove from schedule</button>') +
          '</div>'
        : '') +
      (S.rmErr ? '<div class="tpi-rmerr">' + esc(S.rmErr) + '</div>' : '') +


      /* Year tabs are CHANNEL tabs — the same row Asset Library and
         Newsletters use — not a third kind invented here. */
      (years.length > 1 && window.IxTabs
        ? window.IxTabs.l1(years.map(function (y) {
            return { key: String(y), label: String(y) };
          }), String(S.year), 'data-tpi-yr')
        : years.length > 1
          ? '<div class="tpi-yr">' + years.map(function (y) {
              return '<button type="button" class="tpi-yb' + (y === S.year ? ' tpi-yb--on' : '') +
                     '" data-tpi-yr="' + y + '">' + y + '</button>';
            }).join('') + '</div>'
          : '') +

      /* v3.8.2 — unfinished work leads, in its own box, whether or not
         it is planned. The box is the separating line. */
      ((S.orphanDrafts || []).length
        ? '<div class="tpi-dr"><span class="tpi-dr-h">Intake Review \u00b7 in progress</span>' +
            '<div class="tpi-list" style="margin:0">' +
              S.orphanDrafts.map(function (d) { return inReviewHtml(d, '', !S.plan.some(function (e) { return norm(e.label) === norm(d.issueName); })); }).join('') +
            '</div>' +
          '</div>'
        : '') +

      /* v3.8.0 — one row per issue, opening its stage. */
      (PE() && rows.length ? PE().head() : '') +
      '<div class="tpi-list">' + rows.map(function (x) { return x.html; }).join('') + '</div>' +

      /* Named but matching no slot. Shown rather than dropped — a
         rename must never make an issue disappear. */
      (S.orphans.length
        ? '<div class="tpi-orph"><span class="tpi-orph-h">Not on the calendar</span>' +
          '<span class="tpi-orph-w">No planned issue in ' + S.year + ' names this ' +
            'source or matches this name. Add <code>\"source\"</code> to the plan entry ' +
            '\u2014 it is the reliable key, because the filename is written once per ' +
            'parse and the name is repeated on every row.</span>' +
          S.orphans.map(function (I) { return filledHtml(I); }).join('') + '</div>'
        : '') +
      '<div data-tpe-rail></div>';

    if (PE()) PE().drawn();
    wireRefresh();
    if (S.boardHost) S.boardHost.hidden = true;
  }

  /* A missing schedule is a stated absence, not an empty page. It
     names the field and shows the shape the value takes, because the
     next thing the operator does is go and write one. */
  function pastOnlyHtml() {   /* v3.14.0 — a title with no schedule can still have past issues */
    var l = PE() ? PE().past(listed()) : [];
    return (l.length ? '<div style="height:18px"></div>' + PE().head() + '<div class="tpi-list">' + l.map(function (p) { return PE().pastRow(p.e); }).join('') + '</div>' : '') + '<div data-tpe-rail></div>';
  }
  function renderNoPlan() {
    S.root.innerHTML =
      headHtml('', '') +
      (PE() ? PE().top() : '') +
      draftsStripHtml() +
      '<div class="tpi-noplan">' +
        '<b>No publishing schedule set for this title.</b>' +
        '<span>Print issues are a schedule, not a frequency \u2014 five a year, a skipped ' +
          'August and a Christmas double issue are all normal. So the schedule is stored ' +
          'rather than calculated.</span>' +
        '<span>Set <code>print-issue-plan-json</code> on TITLES-ADMIN and bind it as ' +
          '<code>data-issue-plan</code> on any element \u2014 <code>ta-title-src</code> ' +
          'is the natural one. If several titles render, bind <code>data-id</code> ' +
          'beside it so the right plan is picked.</span>' +
        '<pre>[\n' +
        '  { "name": "January 2026",  "y": 2026, "m": 1 },\n' +
        '  { "name": "February 2026", "y": 2026, "m": 2 }\n' +
        ']</pre>' +
      '</div>' + pastOnlyHtml();
    if (PE()) PE().drawn();
    wireRefresh();
    if (S.boardHost) S.boardHost.hidden = true;
  }

  function showBoard() {
    var I = null;
    for (var i = 0; i < S.parsed.length; i++)
      if (S.parsed[i].source === S.picked) I = S.parsed[i];
    if (!I) { S.picked = null; render(); return; }

    /* v3.8.0 — back link only, small, above the Allocator. The issue
       name is the Allocator's own title (UX-016: title first). */
    S.root.innerHTML =
      '<div class="tpi-crumb">' +
        '<button type="button" class="tpi-back" data-tpi-back="1">\u2039 ' + esc(SURFACE) + '</button>' +
      '</div>';

    if (S.boardHost) S.boardHost.hidden = false;
  }

  // ══════════════════════════════════════════════════════════
  // SELECTION — published, not passed
  // ══════════════════════════════════════════════════════════

  function publish(source) {
    window.IX_PRINT_ISSUE = source || null;
    try {
      document.dispatchEvent(new CustomEvent('ix:print-issue-change',
        { detail: { source: source || null } }));
    } catch (e) {
      var ev = document.createEvent('Event');
      ev.initEvent('ix:print-issue-change', true, true);
      document.dispatchEvent(ev);
    }
  }

  // ══════════════════════════════════════════════════════════
  // DRAFTS  (v3.6.0)
  // Saved reviews live in the ix-print-parse Worker's KV. This file
  // only LISTS them; the review surface owns their content.
  // ══════════════════════════════════════════════════════════

  function fetchDrafts() {
    var base = workerBase(), tid = taId();
    if (!base || !/^[0-9a-f]{24}$/.test(tid)) { S.drafts = []; return Promise.resolve(); }
    return fetch(base + '/drafts?title=' + encodeURIComponent(tid))
      .then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (j) {
        var next = (j && j.ok === true && j.drafts) ? j.drafts : [];
        next.sort(function (a, b) { return String(b.savedAt || '').localeCompare(String(a.savedAt || '')); });
        var changed = JSON.stringify(next) !== JSON.stringify(S.drafts);
        S.drafts = next;
        if (changed && !S.picked) render();
      })
      .catch(function (e) {
        console.warn(TAG, 'could not list saved reviews: ' + (e.message || e));
      });
  }

  /* Same rule the review uses: 24-hex title id, colon, then the
     source with anything outside [A-Za-z0-9:_.-] as a dash. */
  function draftKeyFor(source) {
    var tail = String(source || 'issue').replace(/[^A-Za-z0-9:_.\-]+/g, '-').slice(0, 170);
    return taId() + ':' + (tail || 'issue');
  }
  function draftFor(source) {
    var key = draftKeyFor(source);
    for (var i = 0; i < S.drafts.length; i++) if (S.drafts[i].key === key) return S.drafts[i];
    return null;
  }
  /* v3.9.0 — the planned issues, newest first, each saying whether it
     is already taken by a parsed PDF or by another review. Shared with
     the Intake Review through IXPrintIssues.planOptions. */
  function planOptions(exceptKey) {
    var out = S.plan.slice().sort(function (a, b) {
      return ((b.y || 0) - (a.y || 0)) || ((b.m == null ? -1 : b.m) - (a.m == null ? -1 : a.m));
    }).map(function (e) {
      var why = '';
      for (var i = 0; i < S.parsed.length && !why; i++) {
        var I = S.parsed[i];
        if ((e.source && norm(I.source) === norm(e.source)) || (I.named && norm(I.name) === norm(e.label))) why = 'already has a PDF';
      }
      for (var j = 0; j < S.drafts.length && !why; j++) {
        var d = S.drafts[j];
        if (d.key === exceptKey) continue;
        if ((e.source && norm(d.source) === norm(e.source)) || (d.issueName && norm(d.issueName) === norm(e.label))) why = 'in review';
      }
      return { label: e.label, source: e.source || '', taken: !!why, why: why };
    });
    return out;
  }

  function deleteDraft(key) {
    return fetch(workerBase() + '/draft?key=' + encodeURIComponent(key), { method: 'DELETE' })
      .then(function (r) { return r.json().catch(function () { return null; }); });
  }

  // ══════════════════════════════════════════════════════════
  // PARSE  (v3.3.0)
  // PDF → page images → ix-print-parse → hand off to the review
  // ══════════════════════════════════════════════════════════

  /* HC-TPI-PDFJS · the pdf.js build is a platform library pin, not
     tenant data. Override per deployment with TA_CONFIG.pdfjsUrl.
     3.x is the last line with a UMD build (window.pdfjsLib); 4.x is
     ES-module only and cannot be loaded with a plain script tag. */
  var PDFJS_DEFAULT   = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var RENDER_WIDTH    = 1400;   /* px sent to the reader per page */
  var JPEG_QUALITY    = 0.85;
  var READ_CONCURRENCY = 4;     /* pages read at once */
  var READ_RETRIES    = 1;      /* one retry per page before the run fails */
  var STITCH_TIMEOUT_MS = 5 * 60 * 1000;
  var STITCH_LINES = [
    'Matching continued pages to the article they belong to',
    'Separating editorial from advertising',
    'Reading titles, sections and bylines',
    'Counting the photos in each item',
    'Putting the items in page order'
  ];

  /* v3.4.0 — Article | Other. Paid is the Customer, not a type.
     v3.5.0 — plus Events page and RE page (one row per listings page).
     v3.6.0 — used only to validate the stitch's `type`; the chips
     that edited it live in the review surface now. */
  var TYPE_OPTS = [
    { v: 'article',     l: 'Article' },
    { v: 'other',       l: 'Other' },
    { v: 'events-page', l: 'Events' },
    { v: 're-page',     l: 'RE' }
  ];

  /* v3.5.1 — the two ad kinds. */
  var AD_TYPE_OPTS = [
    { v: 'print-ad', l: 'Print ad' },
    { v: 'house-ad', l: 'House' }
  ];

  /* v3.5.0 — item extraction */
  var EXTRACT_CONCURRENCY = 3;
  var EXTRACT_RETRIES     = 1;
  var EXTRACT_TIMEOUT_MS  = 4 * 60 * 1000;

  function taId() { return String(cfg().taItemId || titleAdminId() || '').trim(); }

  /* Everything the flow needs, named. An empty list means ready.
     The writer's address stays in the gate although the WRITE happens
     in the review: an upload whose review cannot create rows is a
     dead end better refused at the door. v3.9.3: ix-content, not 103B. */
  function uploadGate() {
    var c = cfg(), miss = [];
    if (!c.printParseWorker)    miss.push('TA_CONFIG.printParseWorker');
    if (!c.contentUrl)          miss.push('TA_CONFIG.contentUrl (ix-content)');
    if (!c.uploadcarePublicKey) miss.push('TA_CONFIG.uploadcarePublicKey');
    if (!taId())                miss.push('TA_CONFIG.taItemId');
    if (!(window.IXPrintReview && window.IXPrintReview.open))
                                miss.push('ta-print-review (the Intake Review) on this page');
    return miss;
  }
  function uploadWhy() {
    var m = uploadGate();
    return m.length ? 'Upload needs ' + m.join(', ') + '.' : '';
  }

  function slugify(s) {
    return String(s || '').toLowerCase()
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  /* ── pdf.js, loaded once, only when someone uploads ── */
  var pdfjsP = null;
  function loadPdfjs() {
    if (window.pdfjsLib && window.pdfjsLib.getDocument) return Promise.resolve(window.pdfjsLib);
    if (pdfjsP) return pdfjsP;
    var src = cfg().pdfjsUrl || PDFJS_DEFAULT;
    pdfjsP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = function () {
        var L = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
        if (!L || !L.getDocument) { pdfjsP = null; rej(new Error('pdf.js loaded but exposed nothing')); return; }
        L.GlobalWorkerOptions.workerSrc = src.replace(/pdf(\.min)?\.js$/, 'pdf.worker$1.js');
        window.pdfjsLib = L;
        res(L);
      };
      s.onerror = function () { pdfjsP = null; rej(new Error('pdf.js failed to load from ' + src)); };
      document.head.appendChild(s);
    });
    return pdfjsP;
  }

  /* One page to a base64 JPEG. White fill first: a transparent page
     encodes black in JPEG. The canvas is released straight after. */
  function renderPage(pdf, n) {
    return pdf.getPage(n).then(function (page) {
      var v1 = page.getViewport({ scale: 1 });
      var vp = page.getViewport({ scale: RENDER_WIDTH / v1.width });
      var cv = document.createElement('canvas');
      cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
      return page.render({ canvasContext: ctx, viewport: vp }).promise.then(function () {
        var b64 = cv.toDataURL('image/jpeg', JPEG_QUALITY).split(',')[1];
        page.cleanup(); cv.width = 0; cv.height = 0;
        return b64;
      });
    });
  }

  function workerBase() { return String(cfg().printParseWorker || '').replace(/\/+$/, ''); }

  function postWorker(path, body, signal) {
    return fetch(workerBase() + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: signal
    }).then(function (r) {
      return r.json().catch(function () { throw new Error(path + ' returned HTTP ' + r.status + ' with no JSON'); });
    }).then(function (j) {
      if (!j || j.ok !== true) throw new Error((j && j.reason) || (path + ' failed'));
      return j;
    });
  }

  function readOnePage(run, pdf, n, tries) {
    if (run.cancelled) return Promise.reject(new Error('cancelled'));
    return renderPage(pdf, n).then(function (b64) {
      if (n === 1) run.coverB64 = b64;
      return postWorker('/read-page', {
        pdfPage: n, mediaType: 'image/jpeg', image: b64, titleName: cfg().titleName || ''
      });
    }).then(function (j) { return j.read; }, function (e) {
      if (run.cancelled || tries <= 0) throw e;
      return readOnePage(run, pdf, n, tries - 1);
    });
  }

  /* v3.3.3 — UNUSED, kept: readPages() replaced it because this pool
     stops on the first failure. Retained rather than deleted.
     Fixed-width pool. Stops launching on the first failure and
     rejects with it — a manifest missing a page is not a manifest. */
  function pool(n, limit, fn) {
    return new Promise(function (res, rej) {
      var next = 1, active = 0, done = 0, out = new Array(n), dead = false;
      function launch() {
        while (!dead && active < limit && next <= n) {
          (function (i) {
            active++;
            fn(i).then(function (v) {
              out[i - 1] = v; active--; done++;
              if (done === n) res(out); else launch();
            }, function (e) { dead = true; rej(e); });
          })(next++);
        }
      }
      if (!n) res(out); else launch();
    });
  }

  // ══════════════════════════════════════════════════════════
  // UPLOADCARE  (v3.6.0 — both stores happen DURING the run)
  // ══════════════════════════════════════════════════════════

  function b64ToBlob(b64) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return new Blob([u], { type: 'image/jpeg' });
  }

  function ucUpload(fileOrBlob, name) {
    var c = cfg(), fd = new FormData();
    fd.append('UPLOADCARE_PUB_KEY', c.uploadcarePublicKey);
    fd.append('UPLOADCARE_STORE', '1');
    fd.append('file', fileOrBlob, name);
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.file) throw new Error('Uploadcare returned no file id');
        var base = String(c.uploadcareBase || 'https://ucarecdn.com').replace(/\/$/, '');
        return base + '/' + j.file + '/';
      });
  }

  /* The raw PDF, started as soon as the file opens. Runs while the
     pages are being read; the handoff waits on it. */
  function startPdfStore(run) {
    run.pdfUrlP = ucUpload(run.file, run.source)
      .catch(function (e) {
        console.warn(TAG, 'the PDF could not be stored (' + (e.message || e) +
                          '). The review works now; a RESUMED review will not show pages.');
        return '';
      });
  }

  /* The cover, started once the reads are done (page 1's JPEG is in
     hand by then). Runs while the stitch runs. */
  function startCoverStore(run) {
    if (!run.coverB64) { run.coverUrlP = Promise.resolve(''); return; }
    run.coverUrlP = ucUpload(b64ToBlob(run.coverB64),
                             'COVER___' + run.source.replace(/\.pdf$/i, '') + '.jpg')
      .catch(function (e) {
        console.warn(TAG, 'the cover could not be stored: ' + (e.message || e));
        return '';
      });
  }



  /* ══════════════════════════════════════════════════════════
     v3.10.1 — ADD THE NEXT PRINT ISSUE TO THE TITLE'S SCHEDULE
     ══════════════════════════════════════════════════════════ */
  function addIssueBtn() {
    var why = !contentUrl() ? 'TA_CONFIG.contentUrl (ix-content) is not set on this page' : (!taId() ? 'TA_CONFIG.taItemId is not set' : '');
    return '<button type="button" class="ix-btn ix-btn--secondary tpi-add-h" data-tpi-addissue=""' +
      (why ? ' disabled title="' + esc(why) + '"' : '') + '>+ Add print issue</button>';
  }
  function nextScheduleMonth() {
    var last = null;
    S.plan.forEach(function (e) { if (e.y != null && e.m != null && (!last || e.y > last.y || (e.y === last.y && e.m > last.m))) last = { y: e.y, m: e.m }; });
    var d = new Date();
    if (!last) return { y: d.getFullYear(), m: d.getMonth() };   /* 0-based month */
    return last.m === 11 ? { y: last.y + 1, m: 0 } : { y: last.y, m: last.m + 1 };
  }
  var AI = null;   /* the Add print issue window's state */
  function openAddIssue() {
    var n = nextScheduleMonth();
    AI = { y: n.y, m: n.m, name: MONTHS[n.m] + ' ' + n.y, typed: false, busy: false, err: '' };
    var ov = document.createElement('div');
    ov.className = 'ix-overlay tpi-ai-ov';
    ov.innerHTML = '<div class="tpi-ai" role="dialog" aria-modal="true" aria-label="Add print issue"></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', onAiClick);
    ov.addEventListener('input', onAiInput);
    ov.addEventListener('change', onAiInput);
    renderAi();
    var f = ov.querySelector('[data-ai-name]'); if (f) f.focus();
  }
  function closeAi() { var ov = document.querySelector('.tpi-ai-ov'); if (ov) ov.parentNode.removeChild(ov); AI = null; }
  var AI_CSS =
    '.tpi-ai-ov{display:flex;align-items:center;justify-content:center}' +
    '.tpi-ai{width:440px;max-width:calc(100vw - 32px);background:#fff;border-radius:12px;box-shadow:0 20px 50px rgba(34,37,43,.22);' +
      'font-family:Sen,system-ui,sans-serif;color:#22252B;overflow:hidden}' +
    '.tpi-ai-hd{padding:22px 24px 14px}' +
    '.tpi-ai .tpi-ai-t{margin:0!important;font-family:Newsreader,Georgia,serif!important;font-size:22px!important;font-weight:600!important;line-height:1.2!important;letter-spacing:-.01em;color:#22252B!important}' +
    '.tpi-ai .tpi-ai-s{margin:4px 0 0!important;font-family:Sen,system-ui,sans-serif!important;font-size:13px!important;line-height:1.4!important;color:#5A5E66!important}' +
    '.tpi-ai-bd{padding:6px 24px 20px;display:grid;grid-template-columns:1fr 112px;gap:14px 12px}' +
    '.tpi-ai-f{display:flex;flex-direction:column;gap:6px;min-width:0}.tpi-ai-f--w{grid-column:1 / -1}' +
    '.tpi-ai .tpi-ai-l{font-family:"Josefin Sans",Sen,sans-serif;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5A5E66}' +
    '.tpi-ai-i{box-sizing:border-box;width:100%;height:40px;padding:0 12px;border:1px solid #D9D2C3;border-radius:8px;background:#fff;' +
      'font:inherit;font-size:14px;color:#22252B;outline:none}' +
    '.tpi-ai-i:focus{border-color:#C4A35A;box-shadow:0 0 0 3px rgba(196,163,90,.2)}' +
    'select.tpi-ai-i{appearance:none;-webkit-appearance:none;padding-right:32px;cursor:pointer;' +
      'background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%235A5E66%27 stroke-width=%271.5%27/%3E%3C/svg%3E") no-repeat right 12px center}' +
    '.tpi-ai-err{grid-column:1 / -1;padding:8px 12px;border-radius:8px;background:#FBECEA;color:#A8322D;font-size:13px}' +
    '.tpi-ai-ft{display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:14px 24px;border-top:1px solid #EEE8DC;background:#FAF6EE}' +
    '.tpi-ai-x{background:none;border:0;padding:0;font:inherit;font-size:13px;color:#5A5E66;text-decoration:underline;cursor:pointer}' +
    '.tpi-ai-go{height:36px;padding:0 20px;border:0;border-radius:8px;background:#22252B;color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer}' +
    '.tpi-ai-go:disabled{opacity:.5;cursor:default}';
  function renderAi() {
    var m = document.querySelector('.tpi-ai-ov .tpi-ai'); if (!m || !AI) return;
    m.innerHTML = '<style>' + AI_CSS + '</style>' +
      '<div class="tpi-ai-hd"><h3 class="tpi-ai-t">Add print issue</h3>' +
        '<p class="tpi-ai-s">Adds it to this title’s print schedule.</p></div>' +
      '<div class="tpi-ai-bd">' +
        '<label class="tpi-ai-f tpi-ai-f--w"><span class="tpi-ai-l">Name</span>' +
          '<input class="tpi-ai-i" data-ai-name="1" value="' + esc(AI.name) + '" maxlength="60"></label>' +
        '<label class="tpi-ai-f"><span class="tpi-ai-l">Month</span>' +
          '<select class="tpi-ai-i" data-ai-m="1">' + MONTHS.map(function (mn, i) { return '<option value="' + i + '"' + (i === AI.m ? ' selected' : '') + '>' + mn + '</option>'; }).join('') + '</select></label>' +
        '<label class="tpi-ai-f"><span class="tpi-ai-l">Year</span>' +
          '<input class="tpi-ai-i" data-ai-y="1" inputmode="numeric" maxlength="4" value="' + AI.y + '"></label>' +
        (AI.err ? '<div class="tpi-ai-err">' + esc(AI.err) + '</div>' : '') +
      '</div>' +
      '<div class="tpi-ai-ft"><button type="button" class="tpi-ai-x" data-ai-cancel="1">Cancel</button>' +
        '<button type="button" class="tpi-ai-go" data-ai-add="1"' + (AI.busy ? ' disabled' : '') + '>' + (AI.busy ? 'Adding…' : 'Add') + '</button></div>';
  }
  function onAiInput(e) {
    var t = e.target; if (!AI) return;
    if (t.hasAttribute('data-ai-name')) { AI.name = t.value; AI.typed = true; return; }
    if (t.hasAttribute('data-ai-m')) AI.m = parseInt(t.value, 10);
    if (t.hasAttribute('data-ai-y')) { var y = parseInt(t.value, 10); if (y) AI.y = y; else return; }
    if (!AI.typed) { AI.name = MONTHS[AI.m] + ' ' + AI.y; var f = document.querySelector('[data-ai-name]'); if (f) f.value = AI.name; }
  }
  function onAiClick(e) {
    var t = e.target.closest && e.target.closest('[data-ai-cancel],[data-ai-add]');
    if (!t) { if (e.target.classList && e.target.classList.contains('tpi-ai-ov')) closeAi(); return; }
    if (t.hasAttribute('data-ai-cancel')) { closeAi(); return; }
    if (!AI || AI.busy) return;
    var name = String(AI.name || '').trim();
    if (!name) { AI.err = 'Give the print issue a name.'; renderAi(); return; }
    if (S.plan.some(function (x) { return norm(x.label) === norm(name); })) { AI.err = '“' + name + '” is already on the print schedule.'; renderAi(); return; }
    AI.busy = true; AI.err = ''; renderAi();
    var mine = AI;
    memberToken().then(function (tok) {
      return fetch(contentUrl() + '/titles-admin/print-plan', { method: 'POST', credentials: 'omit', ixLabel: 'Add print issue',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ taId: taId(), name: name, y: mine.y, m: mine.m + 1 }) });
    }).then(function (res) {
      return res.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (er) {} if (!j) throw new Error('ix-content answered HTTP ' + res.status); return j; });
    }).then(function (j) {
      if (AI !== mine) return;
      if (!j.ok || !Array.isArray(j.plan)) throw new Error(j.error || 'ix-content did not add it');
      var el = planSource();   /* the page's copy of the schedule, so the list shows it now */
      if (el) el.setAttribute('data-issue-plan', JSON.stringify(j.plan)); else window.TA_CONFIG && (window.TA_CONFIG.printIssuePlan = JSON.stringify(j.plan));
      var read = readPlan(); S.plan = read.plan; S.planned = read.ok;
      S.year = mine.y; S.show = 'all';   /* the new issue is in the future: show it */
      closeAi(); render();
      if (window.IxToast && window.IxToast.show) window.IxToast.show(name + ' added to the print schedule (read back from Webflow)' + (j.published === false ? '. It publishes with the next Webflow publish.' : '.'), 'ok');
    }).catch(function (er) {
      if (AI !== mine) return;
      mine.busy = false; mine.err = 'Not added: ' + ((er && er.message) || er) + '. Nothing was changed.'; renderAi();
    });
  }

  /* v3.10.2 — take the ticked blank issues off the title's print schedule */
  function removeTicked() {
    var names = Object.keys(S.tick);
    if (!names.length || S.rmBusy) return;
    if (!contentUrl() || !taId()) { S.rmErr = 'Not removed: TA_CONFIG.contentUrl or taItemId is not set on this page.'; render(); return; }
    S.rmBusy = true; S.rmErr = ''; render();
    memberToken().then(function (tok) {
      return fetch(contentUrl() + '/titles-admin/print-plan/remove', { method: 'POST', credentials: 'omit', ixLabel: 'Remove print issues',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ taId: taId(), names: names }) });
    }).then(function (res) {
      return res.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (er) {} if (!j) throw new Error('ix-content answered HTTP ' + res.status); return j; });
    }).then(function (j) {
      if (!j.ok || !Array.isArray(j.plan)) throw new Error(j.error || 'ix-content did not remove them');
      var el = planSource();
      if (el) el.setAttribute('data-issue-plan', JSON.stringify(j.plan)); else window.TA_CONFIG && (window.TA_CONFIG.printIssuePlan = JSON.stringify(j.plan));
      var read = readPlan(); S.plan = read.plan; S.planned = read.ok;
      if (planYears().indexOf(S.year) < 0 && planYears().length) S.year = planYears()[0];
      S.tick = {}; S.rmBusy = false; render();
      if (window.IxToast && window.IxToast.show) window.IxToast.show(names.length + ' issue' + (names.length === 1 ? '' : 's') +
        ' removed from the print schedule (read back from Webflow)' + (j.published === false ? '. It publishes with the next Webflow publish.' : '.'), 'ok');
    }).catch(function (er) {
      S.rmBusy = false; S.rmErr = 'Not removed: ' + ((er && er.message) || er) + '. Nothing was changed.'; render();
    });
  }

  /* ══════════════════════════════════════════════════════════
     v3.10.0 — THE NEWSLETTER PLANS THIS PRINT ISSUE FEEDS (ASF Rethink C1)
     v3.11.0 — EVERY EDITION OF EACH ISSUE (Month Plan S2): the title's Editions per Issue (TITLES-ADMIN, read from
     ix-issue-data /plans title.editionsPerIssue) sets how many plans each issue gets: A, B, C… (HC-P-MP2-1).
     ══════════════════════════════════════════════════════════ */
  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var ED_GAP_DAYS = 7;   /* HC-P-MP2-2: the next edition's date is suggested a week after the one before */
  function taShort() {
    var el = document.querySelector('[data-ta-short]');
    return el ? String(el.getAttribute('data-ta-short') || '').trim().toUpperCase() : '';
  }
  /* The plans on this page, as the Pub Plans list shows them: "WLN-127B" → { stem: 127, label: "127B" }. */
  function pagePlans() {
    var out = [];
    Array.prototype.forEach.call(document.querySelectorAll('.pubplan-name'), function (el) {
      var raw = (el.textContent || '').trim(), m = raw.match(/^(.+)-(\d+)([A-Za-z0-9-]*)$/);
      if (m) out.push({ name: raw.toUpperCase(), stem: parseInt(m[2], 10), label: (m[2] + m[3]).toUpperCase() });
    });
    return out;
  }
  /* v3.11.1 — the next issue number follows the newest SENT (locked) plan, then skips numbers already made. The highest
     number on the page is not used: test plans such as WLN-910A would make every suggestion 911 (Jeff, 11 Dec). */
  function nextPlanNumber() {
    if (P && P.nextNum) return P.nextNum;
    var max = 0; pagePlans().forEach(function (p) { if (p.stem > max) max = p.stem; });
    return max ? max + 1 : 0;
  }
  function nextFromPlans(list) {
    var stem = function (n) { var m = String(n || '').match(/-(\d+)[A-Za-z0-9-]*$/); return m ? parseInt(m[1], 10) : 0; };
    var sent = 0, made = {};
    (list || []).forEach(function (p) { var k = stem(p.name); if (!k) return; made[k] = 1; if (p.locked && k > sent) sent = k; });
    if (!sent) return 0;
    var n = sent + 1; while (made[n]) n++;
    return n;
  }
  function planLabel(r) { return r.num + r.L; }
  function planName(r) { var sh = taShort(); return (sh ? sh + '-' : '') + planLabel(r); }
  function planExists(r) {
    if (!r.num) return false;
    var n = planName(r).toUpperCase();
    return pagePlans().some(function (p) { return p.name === n; }) || P.plansMade.indexOf(planName(r)) > -1;
  }
  function run0Made() { return P.plansMade && P.plansMade.length; }
  function addDaysIso(iso, n) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n)).toISOString().slice(0, 10) : '';
  }
  var _gid = 0;
  /* One issue's editions: A, B, … up to the title's Editions per Issue (one edition when it is not set). */
  function issueRows(num) {
    var n = P.ePI || 1, g = ++_gid, out = [];
    for (var i = 0; i < n; i++) out.push({ g: g, num: num ? String(num) : '', L: LETTERS[i], date: '', auto: i > 0, err: '' });
    return out;
  }
  function groupOf(g) { return P.plans.filter(function (r) { return r.g === g; }); }
  function isFirstOfGroup(i) { return i === 0 || P.plans[i - 1].g !== P.plans[i].g; }
  /* A date typed on one edition suggests the dates after it in the same issue, until those are typed themselves. */
  function suggestDates(g) {
    var rows = groupOf(g);
    for (var i = 1; i < rows.length; i++) if (rows[i].auto && rows[i - 1].date) rows[i].date = addDaysIso(rows[i - 1].date, ED_GAP_DAYS);
  }
  function planStateHtml(r) {
    if (r.err) return '<span class="tpi-pl-bad">' + esc(r.err) + '</span>';
    if (!r.num) return '<span class="tpi-pl-mute">Type the issue number</span>';
    if (planExists(r)) return '<span class="tpi-pl-ok">' + esc(planName(r)) + ' · already made · kept as is</span>';
    return '<span class="tpi-pl-mute">' + esc(planName(r)) + ' · made when you press Read the PDF</span>';
  }
  function ePIHtml() {
    if (P.ePI === undefined) return '<p class="tpi-pz-hint">Reading how many editions this title sends per issue…</p>';
    if (P.ePI === null) return '<p class="tpi-pl-bad tpi-pl-note">Editions per Issue is not set for this title (TITLES-ADMIN collection, field Editions per Issue). No plans are suggested. ' +
      'Add them by hand below, or set the field and open this window again.' + (P.ePIWhy ? ' (' + esc(P.ePIWhy) + ')' : '') + '</p>';
    return '';
  }
  function pzPlansHtml() {
    var rows = P.plans.map(function (r, i) {
      var made = planExists(r), first = isFirstOfGroup(i);
      return '<div class="tpi-pl-row' + (first && i ? ' tpi-pl-row--new' : '') + '">' +
        (first
          ? '<label class="tpi-pl-cell"><span class="tpi-pl-k">Issue</span><input class="ix-picker-input tpi-pl-num" inputmode="numeric" data-pz-pnum="' + i + '" value="' + esc(r.num) + '"' +
              (groupOf(r.g).some(planExists) ? ' disabled' : '') + ' aria-label="Issue number"></label>'
          : '<span class="tpi-pl-cell tpi-pl-cell--blank" aria-hidden="true"></span>') +
        '<span class="tpi-pl-cell"><span class="tpi-pl-k">Edition</span><span class="tpi-pl-ed">' + esc(r.L) + '</span></span>' +
        '<label class="tpi-pl-cell"><span class="tpi-pl-k">Date</span><input type="date" class="ix-picker-input tpi-pl-date" data-pz-pdate="' + i + '" value="' + esc(r.date) + '"' + (made ? ' disabled' : '') + ' aria-label="Publication date of edition ' + esc(r.L) + '"></label>' +
        '<span class="tpi-pl-st">' + planStateHtml(r) + '</span>' +
        '<button type="button" class="tpi-pl-x" data-pz-prm="' + i + '" aria-label="Take edition ' + esc(r.L) + ' out">×</button>' +
      '</div>';
    }).join('');
    return '<style>' +
      '.tpi-pl{margin:4px 0 14px}.tpi-pl-row{display:flex;align-items:center;gap:10px;height:40px}.tpi-pl-row--new{margin-top:6px;border-top:1px solid #F1ECE2}' +
      '.tpi-pl-cell{display:flex;align-items:center;gap:6px;flex:none}.tpi-pl-row>.tpi-pl-cell:nth-child(1){width:118px}.tpi-pl-row>.tpi-pl-cell:nth-child(2){width:86px}.tpi-pl-row>.tpi-pl-cell:nth-child(3){width:196px}' +
      '.tpi-pl-k{flex:none;font-size:12px;color:#5A5E66;width:34px}.tpi-pl-row>.tpi-pl-cell:nth-child(2) .tpi-pl-k{width:46px}' +
      '.tpi-pl-ed{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;box-sizing:border-box;border:1px solid #D9D3C7;border-radius:6px;font-weight:700;font-size:13px}' +
      '.tpi-pl input.tpi-pl-num,.tpi-pl input.tpi-pl-date{height:30px!important;min-height:0!important;min-width:0!important;padding:0 8px!important;box-sizing:border-box!important;font-size:13px!important}' +
      '.tpi-pl input.tpi-pl-num{width:72px!important}.tpi-pl input.tpi-pl-date{width:150px!important}' +
      '.tpi-pl-st{flex:1;min-width:0;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.tpi-pl-ok{color:#0F5C3F}.tpi-pl-mute{color:#5A5E66}.tpi-pl-bad{color:#C2271A}.tpi-pl-note{font-size:12px;line-height:1.45;margin:4px 0 8px}' +
      '.tpi-pl-x{width:28px;height:28px;border:0;background:transparent;color:#5A5E66;font-size:18px;cursor:pointer}' +
      '.tpi-pl-adds{display:flex;gap:18px}.tpi-pl-add{border:0;background:transparent;color:#3550C8;font-size:13px;padding:4px 0;cursor:pointer}' +
    '</style>' +
    '<label class="tpi-pz-lab">Newsletter plans this issue feeds</label>' +
    '<div class="tpi-pl">' + ePIHtml() +
      (P.ePI === undefined ? '' : (rows || '<p class="tpi-pz-hint">No plans will be made. Add one if this issue feeds a newsletter that has no plan yet.</p>') +
      '<div class="tpi-pl-adds"><button type="button" class="tpi-pl-add" data-pz-padd="1">+ add an issue</button>' +
        (P.plans.length ? '<button type="button" class="tpi-pl-add" data-pz-pedd="1">+ add an edition</button>' : '') + '</div>' +
      '<p class="tpi-pz-hint">Every edition is made from the Default Layout' + (P.ePI ? ' (' + P.ePI + ' per issue, from Editions per Issue)' : '') +
        '. The Month Plan can then place banners in each one. Each later edition is filled from its A on Pub Plans, once A is compiled.</p>') +
    '</div>';
  }
  function contentUrl() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the request cannot be signed'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in. Sign in and try again'); return t; });
  }
  function hydrate(body) {
    var u = contentUrl();
    if (!u) return Promise.reject(new Error('TA_CONFIG.contentUrl (ix-content) is not set on this page'));
    return memberToken().then(function (t) {
      return fetch(u + '/nl-blocks/hydrate', { method: 'POST', credentials: 'omit', ixLabel: 'Make newsletter plan',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) });
    }).then(function (res) {
      return res.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (e) {} if (!j) throw new Error('ix-content answered HTTP ' + res.status); return j; });
    });
  }
  /* Make every new plan, one at a time, then read. A failure stops before the read. */
  function makePlansThenRead() {
    var run = P;
    if (!pzReady()) return;
    var todo = run.plans.filter(function (r) { return r.num && !planExists(r); });
    var bad = run.plans.filter(function (r) { return r.num && !planExists(r) && !/^\d{4}-\d{2}-\d{2}$/.test(r.date); });
    if (bad.length) { bad.forEach(function (r) { r.err = 'Give ' + planName(r) + ' its publication date'; }); run.error = 'Each new plan needs its publication date.'; renderPz(); return; }
    var names = run.plans.filter(function (r) { return r.num; }).map(planName);
    if (names.some(function (n, i) { return names.indexOf(n) !== i; })) { run.error = 'The same plan is listed twice.'; renderPz(); return; }
    if (!todo.length) { startRead(); return; }
    if (!taShort()) { run.error = 'This title has no short code on the page (data-ta-short), so the plans cannot be named. Make them on the Pub Plans tab instead, or take the rows out.'; renderPz(); return; }
    var ta = taId(), m = pzEl(), rb = m && m.querySelector('[data-pz-read]');
    if (rb) { rb.disabled = true; rb.textContent = 'Making plans…'; }
    var chain = Promise.resolve(true);
    todo.forEach(function (r) {
      chain = chain.then(function (ok) {
        if (!ok || !live(run)) return false;
        var label = planLabel(r), name = planName(r);
        return hydrate({ taId: ta, issueName: name, issueNumber: Number(r.num), issueLabel: label, edition: '', publicationDate: r.date, editionLetter: r.L })
          .then(function (j) {
            if (j.ok === false) throw new Error(String(j.error || 'ix-content refused').replace(/\.+\s*$/, ''));
            var fd = j.fieldData || {};
            var got = { name: String(fd.name || '').trim(), num: String(fd['issue-number'] == null ? '' : fd['issue-number']).trim(), lab: String(fd['issue-number-display'] || '').trim() };
            if (got.name !== name || got.num !== String(Number(r.num)) || got.lab !== label)
              throw new Error('ix-content stored "' + got.name + '" (number ' + got.num + ', label ' + got.lab + '), not what was sent. Check it on the Pub Plans tab before trying again');
            run.plansMade.push(name); r.err = '';
            return true;
          })
          .catch(function (e) { r.err = name + ' was not made: ' + ((e && e.message) || e); run.error = r.err + '. Nothing was read; the plans made so far are kept. Fix it and press Read the PDF again.'; return false; });
      });
    });
    chain.then(function (ok) {
      if (!live(run)) return;
      if (ok) startRead(); else renderPz();
    });
  }

  /* ── State for one upload. Reset on every open. ── */
  var P = {};

  function openParse(slotKey) {
    var gate = uploadGate();
    if (gate.length) { alert(uploadWhy()); return; }
    var slot = null;
    for (var i = 0; i < S.plan.length; i++) if (S.plan[i].k === slotKey) slot = S.plan[i];
    P = {
      phase: 'pick', cancelled: false, handoff: false,
      file: null, source: '', pages: 0, done: 0,
      issueName: slot ? slot.label : null, issueNameOrig: slot ? slot.label : '', issueTyped: !!slot, newM: null, newY: null,   /* v3.11.1: null = suggest */
      expectSource: slot ? slot.source : '',
      coverB64: '',
      items: [], error: '', dupe: 0, draftHit: null, skipped: [],
      plans: [], ePI: undefined, ePIWhy: '',   /* v3.11.0: filled once Editions per Issue is read */
      plansMade: []
    };
    mountPz();
    renderPz();
    readEditions(P);   /* v3.11.0 */
  }

  /* v3.11.0 — the title's Editions per Issue (ix-issue-data /plans title.editionsPerIssue), then the first issue's rows. */
  function readEditions(run) {
    var base = String(cfg().planList || '').trim(), ta = taId();
    function done(n, why) {
      if (!live(run)) return;
      run.ePI = n; run.ePIWhy = why || '';
      var nx = run.nextNum || nextPlanNumber();
      if (!run.plans.length && n && nx) run.plans = issueRows(nx);
      renderPz();
    }
    if (!base || !/^[0-9a-f]{24}$/.test(ta)) { done(null, 'TA_CONFIG.planList or the title id is not on this page'); return; }
    fetch(base + (base.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta) + '&fresh=1', { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) { done(null, (j && j.error) || 'the Data Worker did not answer'); return; }
        if (!j.title) { done(null, 'the Data Worker is older than v1.0.243'); return; }
        run.nextNum = nextFromPlans(j.plans);   /* v3.11.1 */
        var n = Number(j.title.editionsPerIssue);
        done(Number.isInteger(n) && n >= 1 && n <= 26 ? n : null, '');
      })
      .catch(function (e) { done(null, (e && e.message) || String(e)); });
  }

  /* The run object is captured by every async step, so a closed or
     reopened modal can never be written to by the run before it.
     v3.6.0 — a run that handed its PDF to the review must not
     destroy it on the way out. */
  function closePz() {
    P.cancelled = true;
    if (!P.handoff) destroyPdf(P);
    var ov = document.querySelector('.tpi-pz-ov');
    if (ov) ov.parentNode.removeChild(ov);
  }

  function live(run) { return !run.cancelled && P === run; }

  function destroyPdf(run) {
    if (run.pdf) { try { run.pdf.destroy(); } catch (e) {} run.pdf = null; }
  }

  function startRead() {
    var run = P;
    if (!run.file) return;
    var dupes = S.parsed.filter(function (I) { return norm(I.source) === norm(run.file.name); });
    if (dupes.length) { run.dupe = dupes[0].items; renderPz(); return; }
    /* v3.6.0 — a saved review of this PDF wins over a fresh read. */
    var hit = draftFor(run.file.name);
    if (hit && !run.draftIgnored) { run.draftHit = hit; renderPz(); return; }
    if (!String(run.issueName).trim()) { run.error = 'Type which print issue this is first.'; renderPz(); return; }
    var taken = issueTaken(run.issueName);
    if (taken) { run.error = '“' + String(run.issueName).trim() + '” ' + taken + '.'; renderPz(); return; }
    if (!onSchedule(run.issueName)) {   /* v3.11.1: add a typed issue to the print schedule first */
      if (run.scheduling) return;
      run.scheduling = true; run.error = ''; pzSyncRead();
      var rb = pzEl() && pzEl().querySelector('[data-pz-read]'); if (rb) { rb.disabled = true; rb.textContent = 'Adding to the print schedule…'; }
      ensureScheduled(run).then(function () {
        run.scheduling = false; if (!live(run)) return;
        if (window.IxToast && window.IxToast.show) window.IxToast.show(String(run.issueName).trim() + ' added to the print schedule (read back from Webflow).', 'ok');
        startRead();
      }).catch(function (e) {
        run.scheduling = false; if (!live(run)) return;
        run.error = 'Not added to the print schedule: ' + ((e && e.message) || e) + '. Nothing was read or changed.'; renderPz();
      });
      return;
    }

    run.source = run.file.name; run.error = ''; run.reads = []; run.fails = {}; run.skipped = [];
    run.phase = 'reading'; run.done = 0;
    startPdfStore(run);
    if (run.editionDate && window.TaPrintEditions) window.TaPrintEditions.date({ taId: taId(), name: run.issueName, date: run.editionDate });   /* v3.12.0 */
    renderPz();

    loadPdfjs().then(function (L) {
      return run.file.arrayBuffer().then(function (buf) { return L.getDocument({ data: buf }).promise; });
    }).then(function (doc) {
      if (!live(run)) { try { doc.destroy(); } catch (x) {} return; }
      run.pdf = doc; run.pages = doc.numPages;
      var all = []; for (var n = 1; n <= run.pages; n++) all.push(n);
      readPages(run, all);
    }).catch(function (e) {
      if (!live(run)) return;
      run.phase = 'error'; run.error = String(e.message || e); renderPz();
    });
  }

  /* Reads the listed pages. Never rejects: a page that fails after
     its retry is recorded in run.fails and the rest carry on. */
  function readPages(run, list) {
    run.phase = 'reading';
    run.done = run.pages - list.length - run.skipped.length;
    renderPz();
    var i = 0;
    function worker() {
      if (!live(run) || i >= list.length) return Promise.resolve();
      var n = list[i++];
      return readOnePage(run, run.pdf, n, READ_RETRIES).then(function (r) {
        run.reads[n - 1] = r; delete run.fails[n]; run.done++;
        if (live(run)) progPz();
      }, function (e) {
        run.fails[n] = String(e.message || e).replace(/^page \d+:\s*/i, '');
      }).then(worker);
    }
    var lanes = [];
    for (var k = 0; k < Math.min(READ_CONCURRENCY, list.length); k++) lanes.push(worker());
    Promise.all(lanes).then(function () {
      if (!live(run)) return;
      if (Object.keys(run.fails).length) { run.phase = 'readfail'; renderPz(); return; }
      startCoverStore(run);
      stitchNow(run);
    });
  }

  function retryFailed() {
    var run = P;
    var list = Object.keys(run.fails).map(Number).sort(function (a, b) { return a - b; });
    if (list.length && run.pdf) readPages(run, list);
  }

  /* v3.6.0 — ruled 27 Sept: pages that keep failing can be skipped.
     The stitch runs on the reads that exist (the Worker drops the
     gaps), and anything printed on a skipped page can be added in
     the review with "Add an item". */
  function skipFailed() {
    var run = P;
    var list = Object.keys(run.fails).map(Number).sort(function (a, b) { return a - b; });
    if (!list.length) return;
    run.skipped = run.skipped.concat(list);
    run.fails = {};
    if (!run.reads.filter(Boolean).length) {
      run.phase = 'error';
      run.error = 'Every page failed to read, so there is nothing to continue with.';
      renderPz(); return;
    }
    startCoverStore(run);
    stitchNow(run);
  }

  /* v3.3.4 — clock and rotating line while the stitch runs. */
  function stopTick(run) { if (run.tick) { clearInterval(run.tick); run.tick = null; } }
  function startTick(run) {
    stopTick(run);
    run.t0 = Date.now();
    run.tick = setInterval(function () {
      if (!live(run) || (run.phase !== 'stitching' && run.phase !== 'extracting')) { stopTick(run); return; }
      var m = pzEl(); if (!m) return;
      var sec = Math.floor((Date.now() - run.t0) / 1000);
      var clk = m.querySelector('[data-pz-clock]');
      if (clk) clk.textContent = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
      if (run.phase === 'extracting') return;   /* v3.5.0 — its line is set per job */
      var ln = m.querySelector('[data-pz-line]');
      if (ln) ln.textContent = STITCH_LINES[Math.floor(sec / 8) % STITCH_LINES.length] + '\u2026';
    }, 1000);
  }

  function stitchNow(run) {
    run.phase = 'stitching'; run.error = ''; renderPz();
    startTick(run);
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, STITCH_TIMEOUT_MS);
    postWorker('/stitch', { reads: run.reads, titleName: cfg().titleName || '' },
               ctl ? ctl.signal : undefined).then(function (j) {
      clearTimeout(timer); stopTick(run);
      if (!live(run)) return;
      var stem = slugify(run.source.replace(/\.pdf$/i, '')).slice(0, 24);
      var seen = {};
      run.items = j.items.map(function (it) {
        var base = (stem + '-' + slugify(it.name)).slice(0, 80).replace(/-+$/, '');
        var slug = base, k = 2;
        while (seen[slug]) slug = base + '-' + (k++);
        seen[slug] = 1;
        var t = it.type === 'advertorial' ? 'article' : it.type;
        var v = { name: it.name || '', section: it.section || '', byline: it.byline || '',
                  customer: it.customer || '',
                  /* v3.5.1 — ad types are valid too (their own sections) */
                  type: TYPE_OPTS.concat(AD_TYPE_OPTS).some(function (o) { return o.v === t; }) ? t : 'other' };
        var ev = (it.event === 'article' || it.event === 'ad') ? it.event : 'none';
        return {
          orig: v, cur: { name: v.name, section: v.section, byline: v.byline,
                          customer: v.customer, type: v.type },
          include: true, page: it.page, span: it.pagesSpanned || String(it.page),
          images: it.imageCount || 0, conf: it.confidence || 'high', note: it.note || '',
          slug: slug,
          /* v3.5.0 */
          pdfPage: Number(it.pdfPage) || 0,
          pdfPages: (it.pdfPages && it.pdfPages.length ? it.pdfPages : [it.pdfPage]).map(Number).filter(Boolean),
          event: ev, itemCount: Number(it.itemCount) || 0,
          alsoEvent: ev === 'article',        /* spec: article ticked, ad unticked */
          found: null, open: true,
          /* v3.5.1 */
          listings: it.listings === 'ad' ? 'ad' : 'none',
          adSize: it.adSize || '',
          /* v3.6.0 — join evidence (Worker v1.3.0: maybeContinues
             means "may continue the item before this one"). */
          _mc: it.maybeContinues && it.maybeContinues.reasons ? it.maybeContinues : null
        };
      });
      /* Resolve the evidence now that every item has its slug. */
      run.items.forEach(function (it, i) {
        if (it._mc && i > 0) {
          it.continues = { prevId: run.items[i - 1].slug,
                           why: (it._mc.reasons || []).join('; ') };
        }
        delete it._mc;
      });
      /* v3.5.0 — the PDF stays open: extraction and its retries need it. */
      extractAll(run);
    }, function (e) {
      clearTimeout(timer); stopTick(run);
      if (!live(run)) return;
      run.phase = 'stitchfail';
      run.error = (e && e.name === 'AbortError')
        ? 'No answer after ' + (STITCH_TIMEOUT_MS / 60000) + ' minutes, so the request was stopped.'
        : String(e.message || e);
      renderPz();
    });
  }

  // ══════════════════════════════════════════════════════════
  // v3.5.0 — EXTRACT: the items on listings pages, and the events
  // announced by articles and ads. Read-only: nothing is written.
  // ══════════════════════════════════════════════════════════

  function issueYear(run) {
    var m = String(run.issueName || '').match(/\b(19|20)\d\d\b/) ||
            String(run.source || '').match(/\b(19|20)\d\d\b/) ||
            String(run.source || '').match(/(?:^|[^0-9])(2\d)(?:[^0-9]|$)/);
    if (!m) return new Date().getFullYear();
    var y = m[0].replace(/[^0-9]/g, '');
    return y.length === 2 ? 2000 + Number(y) : Number(y);
  }

  /* Live Listing Phase labels, from the ix-asset-list Worker's
     `options` map. Never a word list in code (spec v1.8). */
  function loadPhases(run) {
    var base = String(cfg().assetListUrl || '').replace(/\/+$/, '');
    if (!base) return Promise.resolve({ labels: [], why: 'TA_CONFIG.assetListUrl is not set on this page' });
    return fetch(base + '/list?type=realestate&title=' + encodeURIComponent(taId()))
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      }); })
      .then(function (j) {
        var m = (j.options && j.options['listing-phase']) || null;
        if (!m) return { labels: [], why: 'the asset list returned no listing-phase options' };
        return { labels: Object.keys(m).map(function (k) { return String(m[k]); }), why: '' };
      })
      .catch(function (e) { return { labels: [], why: String(e.message || e) }; });
  }

  /* v3.5.1 — a row can need more than one kind of read (an ad can
     announce an event AND show homes). Each found item is tagged
     _k 'event' or 're'. */
  function jobsFor(it) {
    var t = it.orig.type;
    if (t === 'events-page') return it.pdfPages.map(function (n) { return { kind: 'events', pdfPage: n }; });
    if (t === 're-page')     return it.pdfPages.map(function (n) { return { kind: 're', pdfPage: n }; });
    var jobs = [];
    if (it.event !== 'none' && it.pdfPage) {
      jobs.push({ kind: 'event-in-block', pdfPage: it.pdfPage, blockName: it.orig.name, blockKind: it.event });
    }
    if (it.listings === 'ad' && it.pdfPage) {
      jobs.push({ kind: 're-in-block', pdfPage: it.pdfPage, blockName: it.orig.name });
    }
    return jobs;
  }
  function jobIsRe(job) { return job.kind === 're' || job.kind === 're-in-block'; }

  function extractOne(run, job, tries) {
    if (!live(run)) return Promise.reject(new Error('cancelled'));
    return renderPage(run.pdf, job.pdfPage).then(function (b64) {
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, EXTRACT_TIMEOUT_MS);
      var body = {
        kind: job.kind, pdfPage: job.pdfPage, mediaType: 'image/jpeg', image: b64,
        titleName: cfg().titleName || '', issueName: String(run.issueName || '').trim(),
        issueYear: issueYear(run)
      };
      if (job.kind === 'event-in-block') { body.blockName = job.blockName; body.blockKind = job.blockKind; }
      if (job.kind === 're-in-block') body.blockName = job.blockName;
      if (jobIsRe(job)) body.phases = (run.phases && run.phases.labels) || [];
      return postWorker('/extract', body, ctl ? ctl.signal : undefined)
        .then(function (j) { clearTimeout(timer); return j; },
              function (e) {
                clearTimeout(timer);
                if (e && e.name === 'AbortError') throw new Error('no answer after ' + (EXTRACT_TIMEOUT_MS / 60000) + ' minutes');
                throw e;
              });
    }).catch(function (e) {
      if (!live(run) || tries <= 0) throw e;
      return extractOne(run, job, tries - 1);
    });
  }

  /* Runs one row's jobs and stores the result on it. Never rejects. */
  function extractRow(run, it) {
    var jobs = jobsFor(it);
    it.found = { items: [], errors: [], defaults: null, busy: true };
    return jobs.reduce(function (chain, job) {
      return chain.then(function () {
        if (!live(run)) return;
        run.xNow = { name: it.orig.name, pdfPage: job.pdfPage };
        updateXLine(run);
        return extractOne(run, job, EXTRACT_RETRIES).then(function (j) {
          (j.items || []).forEach(function (x) {
            x.pdfPage = job.pdfPage; x._k = jobIsRe(job) ? 're' : 'event';
            it.found.items.push(x);
          });
          if (j.pageDefaults && !it.found.defaults) it.found.defaults = j.pageDefaults;
        }, function (e) {
          it.found.errors.push({ pdfPage: job.pdfPage, why: String(e.message || e) });
        });
      });
    }, Promise.resolve()).then(function () {
      it.found.busy = false;
      run.xDone++;
      updateXLine(run);
    });
  }

  function extractAll(run) {
    var rows = run.items.filter(function (it) { return jobsFor(it).length; });
    run.phase = 'extracting'; run.xDone = 0; run.xTotal = rows.length; run.xNow = null;
    run.phases = null;
    if (!rows.length) { finish(run); return; }
    renderPz();
    startTick(run);
    var needPhases = rows.some(function (it) { return jobsFor(it).some(jobIsRe); });
    (needPhases ? loadPhases(run) : Promise.resolve({ labels: [], why: '' })).then(function (ph) {
      run.phases = ph;
      var i = 0;
      function lane() {
        if (!live(run) || i >= rows.length) return Promise.resolve();
        return extractRow(run, rows[i++]).then(lane);
      }
      var lanes = [];
      for (var k = 0; k < Math.min(EXTRACT_CONCURRENCY, rows.length); k++) lanes.push(lane());
      return Promise.all(lanes);
    }).then(function () {
      stopTick(run);
      if (!live(run)) return;
      finish(run);
    });
  }

  function updateXLine(run) {
    var m = pzEl(); if (!m || run.phase !== 'extracting') return;
    var ln = m.querySelector('[data-pz-xline]');
    if (ln) ln.textContent = run.xNow
      ? 'Reading the items in \u201c' + run.xNow.name + '\u201d (PDF page ' + run.xNow.pdfPage + ')\u2026'
      : 'Starting\u2026';
    var ct = m.querySelector('[data-pz-xcount]');
    if (ct) ct.textContent = run.xDone + ' of ' + run.xTotal + ' done';
  }

  // ══════════════════════════════════════════════════════════
  // v3.6.0 — HAND OFF. The stores settle, then the review opens
  // with everything the run learned, PDF included, and the modal
  // closes. Nothing is written to SLATE here any more.
  // ══════════════════════════════════════════════════════════

  function finish(run) {
    if (!run.phases) run.phases = { labels: [], why: '' };
    run.phase = 'finish'; renderPz();
    Promise.all([
      run.pdfUrlP  || Promise.resolve(''),
      run.coverUrlP || Promise.resolve('')
    ]).then(function (urls) {
      if (!live(run)) return;
      handOff(run, urls[0], urls[1]);
    });
  }

  function handOff(run, pdfUrl, coverUrl) {
    if (!(window.IXPrintReview && window.IXPrintReview.open)) {
      run.phase = 'error';
      run.error = 'ta-print-review is not on this page, so the Intake Review cannot open. ' +
                  'Nothing was written; add the script and read the PDF again.';
      renderPz(); return;
    }
    var folio = {};
    (run.reads || []).forEach(function (r, i) {
      if (r && r.printedPageNumber != null) folio[i + 1] = r.printedPageNumber;
    });
    var ok = window.IXPrintReview.open({
      key: draftKeyFor(run.source),
      issueName: String(run.issueName).trim(),
      source: run.source,
      pages: run.pages,
      taId: taId(),
      pdfUrl: pdfUrl || '',
      coverUrl: coverUrl || '',
      folio: folio,
      phases: run.phases,
      items: run.items,
      pdf: run.pdf
    });
    if (ok === false) {
      run.phase = 'error';
      run.error = 'The Intake Review refused to open (see the console). Nothing was written.';
      renderPz(); return;
    }
    run.handoff = true;         /* the review owns the PDF now */
    closePz();
    setTimeout(fetchDrafts, 2500);   /* the review's first save lands about now */
    console.log(TAG, 'handed ' + run.items.length + ' rows to the review \u00b7 pdf ' +
                (pdfUrl ? 'stored' : 'NOT stored') + ' \u00b7 cover ' + (coverUrl ? 'stored' : 'NOT stored'));
  }

  /* Back to step 1 with the file and name kept. */
  function startOver() {
    var run = P;
    destroyPdf(run);
    run.phase = 'pick'; run.error = ''; run.reads = []; run.fails = {}; run.skipped = [];
    run.items = []; run.done = 0; run.coverB64 = ''; run.draftHit = null; run.draftIgnored = false;
    renderPz();
  }

  // ── Modal ──────────────────────────────────────────────────

  function mountPz() {
    var old = document.querySelector('.tpi-pz-ov');
    if (old) old.parentNode.removeChild(old);
    var ov = document.createElement('div');
    ov.className = 'ix-overlay tpi-pz-ov';
    ov.innerHTML = '<div class="ix-modal tpi-pz-modal" role="dialog" aria-modal="true"></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', onPzClick);
    ov.addEventListener('input', onPzInput);
    ov.addEventListener('change', onPzChange);
  }

  function pzEl() { return document.querySelector('.tpi-pz-modal'); }

  function progPz() {
    var m = pzEl(); if (!m) return;
    if (P.phase !== 'reading') return;   /* the clock owns the other labels */
    var tot = P.pages;
    var bar = m.querySelector('.tpi-pz-bar i');
    var txt = m.querySelector('.tpi-pz-prog-t');
    if (bar) bar.style.width = tot ? (P.done / tot * 100).toFixed(1) + '%' : '0%';
    if (txt) txt.textContent = 'Read ' + P.done + ' of ' + (tot || '\u2026') + ' pages';
  }

  function renderPz() {
    var m = pzEl(); if (!m) return;
    var title = 'Upload print issue', sub = '', body = '', foot = '';
    var cancel = '<button type="button" class="ix-revert" data-pz-cancel="1">Cancel</button>';

    if (P.phase === 'pick') {
      sub = 'Step 1 of 2 \u00b7 choose the PDF';
      body = pzIssueHtml() + pzPlansHtml() +
        '<label class="tpi-pz-lab">Print PDF</label>' +
        '<input type="file" accept="application/pdf,.pdf" data-pz-file="1" class="tpi-pz-file">' +
        (P.file ? '<p class="tpi-pz-hint" data-pz-kept="1">Using <b>' + esc(P.file.name) +
          '</b>. Choose again to change it.</p>' : '') +
        (P.expectSource ? '<p class="tpi-pz-hint">The schedule expects <b>' + esc(P.expectSource) + '</b>.</p>' : '') +
        (P.dupe ? '<div class="ix-modal-banner tpi-pz-warn">This PDF already has ' + P.dupe +
          ' rows. Delete them in Allocate before reading it again.</div>' : '') +
        (P.draftHit ? '<div class="ix-modal-banner tpi-pz-warn">An Intake Review of this PDF is in progress' +
          (P.draftHit.savedAt ? ' (saved ' + esc(fmtWhen(P.draftHit.savedAt)) + ', ' +
            (P.draftHit.checked || 0) + ' pages checked)' : '') +
          '. Reading it again would start over.' +
          '<span class="tpi-pz-dr-btns">' +
            '<button type="button" class="ix-btn ix-btn--primary ix-btn--gold" data-pz-resume="1">Resume that Intake Review</button>' +
            '<button type="button" class="ix-revert" data-pz-discard="1">Discard it and read again</button>' +
          '</span></div>' : '') +
        (P.error ? '<div class="ix-modal-banner tpi-pz-warn">' + esc(P.error) + '</div>' : '');
      foot = cancel + '<button type="button" class="ix-btn ix-btn--primary" data-pz-read="1"' +
        (pzReady() ? '' : ' disabled') + '>Read the PDF</button>';
    }
    else if (P.phase === 'stitching') {
      sub = 'Step 2 of 2 \u00b7 putting the items together';
      var el0 = P.t0 ? Math.floor((Date.now() - P.t0) / 1000) : 0;
      body = '<div class="tpi-pz-prog"><span class="tpi-pz-bar tpi-pz-bar--busy"><i></i></span>' +
        '<span class="tpi-pz-prog-t" data-pz-clock="1">' + Math.floor(el0 / 60) + ':' +
          ('0' + (el0 % 60)).slice(-2) + '</span></div>' +
        '<p class="tpi-pz-hint"><b>' + P.reads.filter(Boolean).length + ' of ' + P.pages +
          ' pages read' + (P.skipped.length ? ' (' + P.skipped.length + ' skipped)' : '') + '.</b> ' +
          '<span data-pz-line="1">' + STITCH_LINES[0] + '\u2026</span></p>' +
        '<p class="tpi-pz-hint">This is one long step, usually one to three minutes. ' +
          'It stops on its own after ' + (STITCH_TIMEOUT_MS / 60000) + ' minutes.</p>';
      foot = cancel;
    }
    else if (P.phase === 'extracting') {
      sub = 'Step 2 of 2 \u00b7 reading events and listings';
      var el1 = P.t0 ? Math.floor((Date.now() - P.t0) / 1000) : 0;
      body = '<div class="tpi-pz-prog"><span class="tpi-pz-bar tpi-pz-bar--busy"><i></i></span>' +
        '<span class="tpi-pz-prog-t" data-pz-clock="1">' + Math.floor(el1 / 60) + ':' +
          ('0' + (el1 % 60)).slice(-2) + '</span></div>' +
        '<p class="tpi-pz-hint"><b>Items put together.</b> <span data-pz-xline="1">' +
          (P.phases === null ? 'Reading the Listing Phase options\u2026' : 'Starting\u2026') + '</span></p>' +
        '<p class="tpi-pz-hint"><span data-pz-xcount="1">' + (P.xDone || 0) + ' of ' + (P.xTotal || 0) +
          ' done</span>. Each listings page and each event in an article or ad is read again, closely. ' +
          'Usually under a minute each.</p>';
      foot = cancel;
    }
    else if (P.phase === 'reading') {
      sub = 'Step 2 of 2 \u00b7 reading';
      body = '<div class="tpi-pz-prog"><span class="tpi-pz-bar"><i></i></span>' +
        '<span class="tpi-pz-prog-t"></span></div>' +
        (run0Made() ? '<p class="tpi-pz-hint"><b>Newsletter plans made: ' + esc(P.plansMade.join(', ')) + '.</b> They show on the Pub Plans tab and in Allocate after a refresh.</p>' : '') +
        '<p class="tpi-pz-hint">Each page is read as an image. This takes a few minutes for a full issue. ' +
        'The PDF itself is stored at the same time, so a half-finished Intake Review can show its pages later.</p>';
      foot = cancel;
    }
    else if (P.phase === 'finish') {
      sub = 'Opening the Intake Review';
      body = '<div class="tpi-pz-prog"><span class="tpi-pz-bar tpi-pz-bar--busy"><i></i></span>' +
        '<span class="tpi-pz-prog-t">Storing the PDF and cover\u2026</span></div>' +
        '<p class="tpi-pz-hint">Everything is read. The stored copies let a half-finished Intake Review ' +
          'show its pages later; the Intake Review opens the moment they land.</p>';
      foot = cancel;
    }
    else if (P.phase === 'readfail') {
      var failed = Object.keys(P.fails).map(Number).sort(function (a, b) { return a - b; });
      sub = 'Some pages could not be read';
      body = '<p><b>' + (P.pages - failed.length - P.skipped.length) + ' of ' + P.pages + ' pages read.</b> ' +
        'These failed after one retry:</p>' +
        '<ul class="tpi-pz-fails">' + failed.map(function (n) {
          return '<li>Page ' + n + ': ' + esc(P.fails[n]) + '</li>';
        }).join('') + '</ul>' +
        '<p class="tpi-pz-hint">The pages that worked are kept. Retry reads only the failed pages. ' +
          'Continue skips them \u2014 anything printed there can be added in the review.</p>';
      foot = cancel +
        '<button type="button" class="ix-btn ix-btn--ghost" data-pz-over="1">Start over</button>' +
        '<button type="button" class="ix-btn ix-btn--secondary" data-pz-skip="1">Continue without ' +
          (failed.length === 1 ? 'this page' : 'these ' + failed.length + ' pages') + '</button>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-pz-retry="1">Retry ' +
          failed.length + ' page' + (failed.length === 1 ? '' : 's') + '</button>';
    }
    else if (P.phase === 'stitchfail') {
      sub = 'Could not put the items together';
      body = '<div class="ix-modal-banner tpi-pz-warn">' + esc(P.error) + '</div>' +
        '<p class="tpi-pz-hint">All page reads are kept. Try again repeats only this step.</p>';
      foot = cancel +
        '<button type="button" class="ix-btn ix-btn--secondary" data-pz-over="1">Start over</button>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-pz-restitch="1">Try again</button>';
    }
    else if (P.phase === 'error') {
      sub = 'Stopped';
      body = '<div class="ix-modal-banner tpi-pz-warn">' + esc(P.error) + '</div>' +
        '<p class="tpi-pz-hint">Nothing was written to SLATE.</p>';
      foot = '<button type="button" class="ix-revert" data-pz-close="1">Close</button>' +
        '<button type="button" class="ix-btn ix-btn--secondary" data-pz-over="1">Start over</button>';
    }

    /* v3.4.0 — keep the modal body where the operator left it. */
    var oldBody = m.querySelector('.ix-modal-body');
    var keepTop = oldBody && P.phase === P._lastPhase ? oldBody.scrollTop : 0;
    P._lastPhase = P.phase;

    m.innerHTML =
      '<div class="ix-modal-bar"></div>' +
      '<div class="ix-modal-head"><div class="ix-modal-title-block">' +
        '<h3 class="ix-modal-title">' + esc(title) + '</h3>' +
        '<div class="ix-modal-sub">' + esc(sub) + '</div>' +
      '</div></div>' +
      '<div class="ix-modal-body">' + body + '</div>' +
      (foot ? '<div class="ix-modal-footer"><span class="tpi-sp"></span>' +
        '<span class="ix-modal-footer-right">' + foot + '</span></div>' : '');
    var newBody = m.querySelector('.ix-modal-body');
    if (newBody && keepTop) newBody.scrollTop = keepTop;
    progPz();
  }

  /* v3.9.0 — which planned issue this PDF is.
     v3.11.1 — TYPED, NOT PICKED (Jeff, 11 Dec: "I should be able to type it in simply"). One text box, filled in with
     the issue this upload most likely is, with the schedule's open issues offered as you type. A name already on the
     schedule is used as is. A new name is ADDED to the print schedule (TITLES-ADMIN print-issue-plan-json, the same
     ix-content route as + Add print issue) when Read the PDF is pressed, with the month and year shown under the box
     (read from the name when it says e.g. "January 2027"), so the issue still has its row on Print Issues and its
     month for the Month Plan. A name that already has a PDF or a review is refused at the box. */
  function issueTaken(name) {
    var n = norm(name), hit = null;
    if (!n) return null;
    planOptions('').forEach(function (o) { if (!hit && o.taken && norm(o.label) === n) hit = o.why; });
    if (!hit) S.parsed.forEach(function (I) { if (!hit && I.named && norm(I.name) === n) hit = 'already has a PDF'; });
    return hit;
  }
  function onSchedule(name) { var n = norm(name); return !!n && S.plan.some(function (x) { return norm(x.label) === n; }); }
  /* The likely next issue: the first open issue on the schedule after the newest with a PDF; else the month after it. */
  function suggestIssue() {
    var dated = S.plan.filter(function (x) { return x.y && x.m != null; }).sort(function (a, b) { return (a.y - b.y) || (a.m - b.m); });
    var newest = null;
    planOptions('').forEach(function (o) { if (!o.taken) return; dated.forEach(function (x) { if (norm(x.label) === norm(o.label) && (!newest || x.y * 12 + x.m > newest.y * 12 + newest.m)) newest = x; }); });
    var after = newest ? newest.y * 12 + newest.m : -1;
    var open = dated.filter(function (x) { return x.y * 12 + x.m > after && !issueTaken(x.label); })[0];
    if (open) return open.label;
    if (!newest) return '';
    var nx = newest.y * 12 + newest.m + 1;
    return MONTHS[nx % 12] + ' ' + Math.floor(nx / 12);
  }
  function monthOfName(name) {
    var m = /^\s*([A-Za-z]+)\.?\s+(\d{4})\b/.exec(String(name || ''));
    if (!m) return null;
    var i = -1; MONTHS.forEach(function (mn, k) { if (mn.toLowerCase().indexOf(m[1].toLowerCase()) === 0 && m[1].length >= 3) i = k; });
    return i < 0 ? null : { m: i, y: +m[2] };
  }
  function pzReady() {
    return !!(P.file && !P.dupe && !P.draftHit && String(P.issueName || '').trim() && !issueTaken(P.issueName));
  }
  function pzSyncRead() {
    var m = pzEl(); var rb = m && m.querySelector('[data-pz-read]');
    if (rb) rb.disabled = !pzReady();
  }
  function pzIssueStateHtml() {
    var name = String(P.issueName || '').trim();
    if (!name) return '<p class="tpi-pz-hint">Type the print issue’s name, e.g. January 2027.</p>';
    var taken = issueTaken(name);
    if (taken) return '<p class="tpi-pz-hint" style="color:#C2271A">“' + esc(name) + '” ' + esc(taken) + '. Type another name.</p>';
    if (onSchedule(name)) return '<p class="tpi-pz-hint" style="color:#0F5C3F">On the print schedule.</p>';
    if (P.newM == null) { var g = monthOfName(name); var now = new Date(); P.newM = g ? g.m : now.getMonth(); P.newY = g ? g.y : now.getFullYear(); }
    return '<style>.tpi-ist{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:6px 0 2px;font-size:12px;color:#5A5E66}' +
        '.tpi-ist select,.tpi-ist input{height:30px;box-sizing:border-box;border:1px solid #D9D3C7;border-radius:6px;padding:0 8px;font:13px inherit;color:#22252B;background:#fff}' +
        '.tpi-ist select{width:130px}.tpi-ist input{width:72px}</style>' +
      '<div class="tpi-ist"><span>Not on the print schedule yet. Read the PDF adds it for</span>' +
      '<select data-pz-nm="1" aria-label="Month">' +
        MONTHS.map(function (mn, i) { return '<option value="' + i + '"' + (i === P.newM ? ' selected' : '') + '>' + mn + '</option>'; }).join('') + '</select>' +
      '<input data-pz-ny="1" inputmode="numeric" aria-label="Year" value="' + esc(P.newY) + '"></div>';
  }
  function pzIssueHtml() {
    if (P.issueName == null || (P.issueName === '' && !P.issueTyped)) P.issueName = suggestIssue();
    var opts = planOptions('').filter(function (o) { return !o.taken; });
    return '<label class="tpi-pz-lab" for="pz-issue">Which print issue is this?</label>' +
      '<span class="tpi-pz-f"><input class="ix-picker-input" id="pz-issue" data-pz-issue="1" list="pz-issue-list" autocomplete="off" value="' +
        esc(P.issueName) + '" placeholder="e.g. January 2027"></span>' +
      '<datalist id="pz-issue-list">' + opts.map(function (o) { return '<option value="' + esc(o.label) + '"></option>'; }).join('') + '</datalist>' +
      '<div data-pz-ist="1">' + pzIssueStateHtml() + '</div>' +
      '<label class="tpi-pz-lab" for="pz-edate">Issue date</label>' +                                   /* v3.12.0 */
      '<span class="tpi-pz-f"><input class="ix-picker-input" type="date" id="pz-edate" data-pz-edate="1" value="' + esc(P.editionDate || '') + '"></span>' +
      '<p class="tpi-pz-hint">Readers can open the print edition from this day. Blank: the 1st of its month.</p>';
  }
  /* v3.11.1 — a typed issue that is not on the schedule is added to it before the PDF is read. */
  function ensureScheduled(run) {
    var name = String(run.issueName || '').trim();
    if (onSchedule(name)) return Promise.resolve();
    var y = parseInt(run.newY, 10), m = run.newM;
    if (!(y >= 2020 && y <= 2100) || m == null) return Promise.reject(new Error('give the new issue its month and year (2020 to 2100)'));
    return memberToken().then(function (tok) {
      return fetch(contentUrl() + '/titles-admin/print-plan', { method: 'POST', credentials: 'omit', ixLabel: 'Add print issue',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ taId: taId(), name: name, y: y, m: m + 1 }) });
    }).then(function (res) {
      return res.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (er) {} if (!j) throw new Error('ix-content answered HTTP ' + res.status); return j; });
    }).then(function (j) {
      if (!j.ok || !Array.isArray(j.plan)) throw new Error(j.error || 'ix-content did not add it to the print schedule');
      if (!j.plan.some(function (e) { return e && norm(e.name) === norm(name); })) throw new Error('the print schedule read back from Webflow does not hold “' + name + '”');
      var el = planSource();
      if (el) el.setAttribute('data-issue-plan', JSON.stringify(j.plan)); else if (window.TA_CONFIG) window.TA_CONFIG.printIssuePlan = JSON.stringify(j.plan);
      var read = readPlan(); S.plan = read.plan; S.planned = read.ok;
    });
  }

  function onPzInput(e) {
    var t = e.target;
    if (t.hasAttribute('data-pz-pnum') || t.hasAttribute('data-pz-pdate')) {   /* v3.10.0: no redraw while typing */
      var r = P.plans[+t.getAttribute(t.hasAttribute('data-pz-pnum') ? 'data-pz-pnum' : 'data-pz-pdate')];
      if (!r) return;
      if (t.hasAttribute('data-pz-pnum')) {
        var num = t.value.replace(/[^0-9]/g, ''); if (t.value !== num) t.value = num;
        groupOf(r.g).forEach(function (x) { x.num = num; x.err = ''; });   /* v3.11.0: the issue's editions share its number */
      } else {
        r.date = t.value; r.auto = false;
        var was = groupOf(r.g).map(function (x) { return x.date; });
        suggestDates(r.g);                                                  /* v3.11.0 */
        groupOf(r.g).forEach(function (x, k) {
          if (x.date === was[k]) return;
          var el = pzEl() && pzEl().querySelector('[data-pz-pdate="' + P.plans.indexOf(x) + '"]'); if (el) el.value = x.date;
        });
      }
      r.err = ''; P.error = '';
      groupOf(r.g).forEach(function (x) {
        var el = pzEl() && pzEl().querySelector('[data-pz-pdate="' + P.plans.indexOf(x) + '"]');
        var st = el && el.closest('.tpi-pl-row') && el.closest('.tpi-pl-row').querySelector('.tpi-pl-st');
        if (st) st.innerHTML = planStateHtml(x);
      });
      return;
    }
    if (t.hasAttribute('data-pz-issue')) {   /* v3.11.1: typed; the line under the box updates, the box is not redrawn */
      P.issueName = t.value; P.issueTyped = true; P.error = ''; P.newM = null; P.newY = null;
      P.expectSource = ''; for (var k = 0; k < S.plan.length; k++) if (norm(S.plan[k].label) === norm(t.value)) P.expectSource = S.plan[k].source || '';
      var st = pzEl() && pzEl().querySelector('[data-pz-ist]'); if (st) st.innerHTML = pzIssueStateHtml();
      pzSyncRead();
      return;
    }
    if (t.hasAttribute('data-pz-edate')) { P.editionDate = t.value; return; }   /* v3.12.0 */
    if (t.hasAttribute('data-pz-ny')) { P.newY = t.value.replace(/[^0-9]/g, ''); if (t.value !== P.newY) t.value = P.newY; return; }
  }

  function onPzChange(e) {
    var t = e.target;
    if (t.hasAttribute('data-pz-nm')) { P.newM = parseInt(t.value, 10); return; }   /* v3.11.1 */
    /* v3.3.1 — no renderPz() here. A redraw replaces the input and
       the browser shows it empty. Update the dependents in place. */
    if (t.hasAttribute('data-pz-file')) {
      P.file = (t.files && t.files[0]) || null; P.dupe = 0; P.error = '';
      P.draftHit = null; P.draftIgnored = false;
      var m = pzEl();
      pzSyncRead();
      var kept = m && m.querySelector('[data-pz-kept]');
      if (kept) kept.parentNode.removeChild(kept);
      var warn = m && m.querySelector('.tpi-pz-warn');
      if (warn) warn.parentNode.removeChild(warn);
      return;
    }
  }

  function onPzClick(e) {
    var t = e.target.closest && e.target.closest(
      '[data-pz-cancel],[data-pz-close],[data-pz-read],[data-pz-retry],[data-pz-over],[data-pz-restitch],' +
      '[data-pz-skip],[data-pz-resume],[data-pz-discard],[data-pz-padd],[data-pz-pedd],[data-pz-prm]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-pz-cancel') || t.hasAttribute('data-pz-close')) { closePz(); return; }
    if (t.hasAttribute('data-pz-read'))   { makePlansThenRead(); return; }   /* v3.10.0 */
    if (t.hasAttribute('data-pz-padd')) {   /* v3.10.0 */
      var last = P.plans.length ? parseInt(P.plans[P.plans.length - 1].num, 10) : 0;
      var nx = last ? last + 1 : (nextPlanNumber() || '');
      P.plans = P.plans.concat(issueRows(nx)); renderPz(); return;   /* v3.11.0: every edition of the issue */
    }
    if (t.hasAttribute('data-pz-pedd') && P.plans.length) {   /* v3.11.0: one more edition on the last issue */
      var lr = P.plans[P.plans.length - 1], li = LETTERS.indexOf(lr.L) + 1;
      if (li < LETTERS.length) P.plans.push({ g: lr.g, num: lr.num, L: LETTERS[li], date: lr.date ? addDaysIso(lr.date, ED_GAP_DAYS) : '', auto: true, err: '' });
      renderPz(); return;
    }
    if (t.hasAttribute('data-pz-prm')) { P.plans.splice(+t.getAttribute('data-pz-prm'), 1); P.error = ''; renderPz(); return; }   /* v3.10.0 */
    if (t.hasAttribute('data-pz-retry'))  { retryFailed(); return; }
    if (t.hasAttribute('data-pz-skip'))   { skipFailed(); return; }
    if (t.hasAttribute('data-pz-over'))   { startOver(); return; }
    if (t.hasAttribute('data-pz-restitch')) { stitchNow(P); return; }
    /* v3.6.0 — the draft-hit choices */
    if (t.hasAttribute('data-pz-resume')) {
      var key = P.draftHit && P.draftHit.key;
      closePz();
      if (key && window.IXPrintReview) window.IXPrintReview.resume(key);
      return;
    }
    if (t.hasAttribute('data-pz-discard')) {
      var run = P, hit = run.draftHit;
      if (!hit) return;
      deleteDraft(hit.key).then(function () {
        if (!live(run)) return;
        S.drafts = S.drafts.filter(function (d) { return d.key !== hit.key; });
        run.draftHit = null; run.draftIgnored = true;
        startRead();
      });
      return;
    }
  }

  // ══════════════════════════════════════════════════════════
  // MOUNT
  // ══════════════════════════════════════════════════════════

  function pane() {
    return document.querySelector('div.w-tab-pane[data-w-tab="PrintIssue"]') ||
           document.querySelector('div.tab-pane-printissue');
  }

  function mount() {
    var p = pane();
    if (!p) return false;
    if (p.dataset.tpiMounted) return true;

    /* NOT `p` — mount() already binds that to the pane, and shadowing
       it here silently replaced the DOM node with a plan object. */
    var read = readPlan();
    S.plan    = read.plan;
    S.planned = read.ok;
    S.parsed = harvest();

    /* Land on the year the operator is most likely to want: the
       current one if the plan covers it, otherwise the latest it
       does cover. */
    var ys = planYears(), now = new Date().getFullYear();
    /* v3.4.1 — open on the newest year that holds a parsed issue,
       so the issue just read is on screen without a click. */
    var py = 0;
    S.parsed.forEach(function (I) {
      var m = String(I.name || '').match(/(20\d\d)/);
      var y = m ? parseInt(m[1], 10) : 0;
      if (y > py) py = y;
    });
    S.year = (py && ys.indexOf(py) > -1) ? py
           : (ys.indexOf(now) > -1 ? now : (ys[0] || now));

    /* Two children, one visible at a time. The board finds
       [data-ix-board] first in its own findHost chain, so creating it
       here is the whole handoff — no import either way. */
    S.root = document.createElement('div');
    S.root.className = 'tpi-root';

    S.boardHost = document.createElement('div');
    S.boardHost.setAttribute('data-ix-board', '');
    S.boardHost.hidden = true;

    p.insertBefore(S.boardHost, p.firstChild);
    p.insertBefore(S.root, p.firstChild);

    /* v3.14.0 — Check ads opens here, in place of the list */
    if (PE()) {
      S.adsHost = document.createElement('div');
      S.adsHost.className = 'ix-own';
      S.adsHost.hidden = true;
      p.insertBefore(S.adsHost, S.boardHost);
      PE().bind({
        root: S.root, host: S.adsHost, name: SURFACE,
        visible: function () { return !S.picked && !S.root.hidden && S.root.offsetParent !== null; },
        redraw: function () { if (!S.picked) render(); }
      });
      S.root.addEventListener('change', function (e) { PE().change(e.target); });
      S.root.addEventListener('input', function (e) { if (e.target.type === 'date') PE().change(e.target); });
    }

    p.addEventListener('click', function (e) {
      if (S.adsHost && S.adsHost.contains(e.target)) return;                      /* v3.14.0 */
      if (PE() && S.root.contains(e.target) && PE().click(e)) return;
      var t = e.target.closest &&
              e.target.closest('[data-tpi-discard],[data-tpi-discard-yes],[data-tpi-discard-no],' +
                               '[data-tpi-drafts],[data-tpl-open],' +   /* v3.10.6, v3.13.0 */
                               '[data-tpi-open],[data-tpi-back],[data-tpi-yr],[data-tpi-show],[data-tpi-up],[data-tpi-resume],[data-tpi-addissue],[data-tpi-tick],[data-tpi-rm],[data-tpi-rm-cancel]');
      if (!t) return;
      e.preventDefault();
      /* v3.10.6 — the drafting line opens the Drafts tab */
      if (t.hasAttribute('data-tpi-drafts')) { e.stopPropagation(); if (window.IxDrafts && window.IxDrafts.openDrafts) window.IxDrafts.openDrafts({ issue: t.getAttribute('data-tpi-drafts') }); return; }
      /* v3.13.0 — the front page's lead story */
      if (t.hasAttribute('data-tpl-open')) { e.stopPropagation(); window.TaPrintLead.open(t.getAttribute('data-tpl-open')); return; }
      /* v3.9.0 — discard asks first */
      if (t.hasAttribute('data-tpi-discard'))     { S.discard = t.getAttribute('data-tpi-discard'); render(); return; }
      if (t.hasAttribute('data-tpi-discard-no'))  { S.discard = null; render(); return; }
      if (t.hasAttribute('data-tpi-discard-yes')) { discardReview(t.getAttribute('data-tpi-discard-yes')); return; }
      if (t.hasAttribute('data-tpi-addissue')) { if (!t.disabled) openAddIssue(); return; }   /* v3.10.1 */
      /* v3.10.2 — tick blank issues, remove them from the schedule */
      if (t.hasAttribute('data-tpi-tick')) { if (S.rmBusy) return; var tk = t.getAttribute('data-tpi-tick');
                                             if (S.tick[tk]) delete S.tick[tk]; else S.tick[tk] = 1; S.rmErr = ''; render(); return; }
      if (t.hasAttribute('data-tpi-rm-cancel')) { S.tick = {}; S.rmErr = ''; render(); return; }
      if (t.hasAttribute('data-tpi-rm')) { removeTicked(); return; }
      if (t.hasAttribute('data-tpi-up')) { if (!t.disabled) openParse(t.getAttribute('data-tpi-up')); return; }
      /* v3.6.0 — resume a saved review */
      if (t.hasAttribute('data-tpi-resume')) {
        if (!t.disabled && window.IXPrintReview && window.IXPrintReview.resume) {
          window.IXPrintReview.resume(t.getAttribute('data-tpi-resume'));
        }
        return;
      }
      if (t.hasAttribute('data-tpi-back')) { S.picked = null; publish(null); render(); return; }
      if (t.hasAttribute('data-tpi-yr'))   { S.year = parseInt(t.getAttribute('data-tpi-yr'), 10);
                                             S.show = 'past'; render(); return; }
      if (t.hasAttribute('data-tpi-show')) { S.show = t.getAttribute('data-tpi-show');
                                             render(); return; }
      S.picked = t.getAttribute('data-tpi-open');
      publish(S.picked);
      render();
    });

    /* v3.9.0 — In review tiles are role=button divs */
    p.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target;
      if (!t || !t.hasAttribute) return;
      if (t.hasAttribute('data-tpi-resume')) {
        e.preventDefault();
        if (window.IXPrintReview && window.IXPrintReview.resume) window.IXPrintReview.resume(t.getAttribute('data-tpi-resume'));
        return;
      }
      /* v3.9.1 — issue rows are role=button divs too */
      if (t.hasAttribute('data-tpi-open') && t.getAttribute('role') === 'button') {
        e.preventDefault();
        S.picked = t.getAttribute('data-tpi-open'); publish(S.picked); render();
      }
    });

    p.dataset.tpiMounted = '1';
    listen();
    render();
    if (PE()) PE().load(taId());   /* v3.14.0 */
    fetchDrafts();   /* v3.6.0 — async; re-renders when the list lands */
    if (window.TaPrintLead) window.TaPrintLead.load().catch(function () {});   /* v3.13.0 */
    console.log(TAG, 'mounted \u00b7 ' + S.plan.length + ' planned issue(s) across ' +
                planYears().length + ' year(s) \u00b7 ' +
                S.parsed.length + ' parsed from ' +
                document.querySelectorAll('.slate-item').length + ' slate rows' +
                (S.orphans.length ? ' \u00b7 ' + S.orphans.length + ' off-calendar' : ''));
    return true;
  }

  /* v3.7.0 — the page bus. Redraw from what was written; never reload. */
  function listen() {
    var X = window.IxRefresh;
    if (!(X && X.on)) {
      console.warn(TAG, 'ix-refresh-helper v1.1.0 is not loaded before this file \u2014 ' +
                        'the list will not redraw after the Intake Review or Allocate saves.');
      return;
    }
    X.on('slate:listening?', function () {});
    /* v3.10.5 — the drafting job moved on: redraw the list (not while an issue is open). */
    X.on('draft-job:changed', function () { if (!S.picked && !Object.keys(S.tick).length) render(); });
    /* v3.13.0 — the lead stories were read, or one was changed */
    X.on('print-lead:changed', function () { if (!S.picked) render(); });
    X.on('slate:written', function () {
      S.parsed = harvest();
      if (S.picked) showBoard(); else render();
    });
    /* v3.9.0 — a review closed: take its name and progress now */
    X.on('print-review:closed', function (d) {
      if (!d || !d.key) return;
      S.drafts.forEach(function (x) {
        if (x.key !== d.key) return;
        if (d.issueName != null) x.issueName = d.issueName;
        if (d.checked != null) x.checked = d.checked;
        if (d.savedAt) x.savedAt = d.savedAt;
      });
      if (!S.picked) render();
      setTimeout(fetchDrafts, 1500);   /* after the review's last save lands */
    });
    X.on('print-review:finished', function (d) {
      var key = d && d.key;
      if (key) S.drafts = S.drafts.filter(function (x) { return x.key !== key; });
      if (!S.picked) render();
      fetchDrafts();
    });
  }

  /* The pane and its rows are Webflow-rendered, so they may not be
     there on DOMContentLoaded. Same retry shape the board uses; gives
     up rather than spinning. */
  function boot() {
    if (mount()) return;
    var tries = 0;
    var iv = setInterval(function () {
      if (mount() || ++tries > 30) {
        clearInterval(iv);
        if (tries > 30) console.warn(TAG, 'gave up \u2014 no PrintIssue pane found.');
      }
    }, 200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.IXPrintIssues = {
    version: VERSION,
    refresh: function () { S.parsed = harvest(); fetchDrafts(); if (PE()) PE().load(); render(); },
    issues:  function () { return S.parsed.slice(); },
    plan:    function () { return S.plan.slice(); },
    drafts:  function () { return S.drafts.slice(); },
    /* v3.9.0 — for the Intake Review's planned-issue picker */
    planOptions: planOptions
  };
})();
