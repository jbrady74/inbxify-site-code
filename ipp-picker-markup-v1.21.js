/* ipp-picker-markup-v1.21.js */
/* v1.21 (15 Dec 2026, From the Archives S2 · Build, step 4): THE SHELF'S TWO TABS. Pairs ipp-picker-v1.88.js and
   ipp-picker-v1.44.css. IPP_PICKER_SHELF_MARKUP gains a tab row under the head: "Articles" and "From the Archives", each
   with a count the picker fills ([data-ipp-shelf-tab], [data-ipp-shelf-tabn]). Nothing else changes.
   HARDCODING: HC-P-FTA-10 the tab words. */
/* ============================================================
   ipp-picker-markup-v1.20.js — Picker markup strings
   CHANGELOG
     v1.20 (22 Oct 2026, Reserved Tiles Build S2 · Picker matches, notes).
       Pairs ipp-picker-v1.50.js and ipp-picker-v1.34.css.
       - THE RIGHT RAIL IS THE ARTICLES SHELF. IPP_PICKER_ALLOC_MARKUP
         (Allocations from Print: list, legend, fold) and
         IPP_PICKER_ALLOC_STRIP_MARKUP are gone. New
         IPP_PICKER_SHELF_MARKUP: head "Articles" with the ⓘ badge and a
         Refresh button, a target line (#ipp_shelfTarget, shown while a
         tile waits for a pick), a search box (#ipp_shelfQ), and the list
         (#ipp_shelfList) the picker fills in three groups.
       - THE PLACE BAR (#ipp_placeBar) is gone from the canvas: a target
         tile and the shelf's own line say what is being filled.
       - Content Controller and the canvas sections unchanged otherwise.
     v1.19 (19 Oct 2026, 106 Gap Interview S3 · greeting moves to Compile).
       Pairs ipp-picker-v1.42.js and CSS v1.30, both unchanged.
       - THE GREETING CARD IS GONE FROM THE PICKER (ruled by Jeff, 19 Oct:
         the greeting is a summary of the finished issue, and since the
         Picker no longer needs the first article chosen, a greeting
         written here can have the content change under it). It now
         lives on the Compile page (ipp-publish v2.26), written from the
         content as it stands, with a stale rule when a block changes
         after it. ipp-picker v1.42 already guards every greeting call on
         the card being absent (grCard() null: wireGreeting returns,
         grInput() null, EditState 'greeting' has no keys), so the script
         needs no change. The Content Controller still lists the Greeting
         block (always in the issue); its row no longer scrolls to a
         section.
       - Nothing else moves.
     v1.18 (19 Oct 2026, 106 Gap Interview S3 · greeting title). Pairs
       ipp-picker-v1.40.js and CSS v1.29, both unchanged.
       - THE TITLE IS REQUIRED (S2 ruling 1: it prints in the masthead of
         email and web where 122B carried its issue headline; supersedes
         the S1 "title optional" ruling). The label reads "Title ·
         masthead" with the same required mark as the paragraph and the
         short greeting; the placeholder says where it prints. The
         Worker's readiness rule (ix-issue-data v1.0.63), ipp-publish
         v2.21's greeting tile and ipp-layout v1.0.35 already count it;
         this file was the last one still calling it optional. Ids,
         limits, classes and the JS untouched.
     v1.17 (17 Oct 2026, 106 Gap Interview S2 · shadow plan). Pairs
       ipp-picker-v1.39.js; CSS v1.29 unchanged.
       - GREETING LENGTHS 50 / 600 / 140 (ruled 17 Oct, the publisher's
         working lengths; was 30 / 300 / 140 and cut a real paragraph).
         Labels read "50 chars", "550–600 chars", "140 chars"; the
         paragraph box is five rows so 600 characters show without
         scrolling. HC-P-S7-13.
     v1.16 (17 Oct 2026, 106 Gap Interview S1 · step 5). Pairs
       ipp-picker-v1.38.js unchanged and CSS v1.29.
       - THE GREETING CARD SAYS WHERE EACH PART GOES AND WHICH ARE
         REQUIRED (ruled 17 Oct; the Worker's readiness rule, ix-issue-
         data v1.0.61). Paragraph is labelled "Paragraph · web page",
         Super-short is "Short greeting · email", each with a required
         mark; Title is "Title · optional". Placeholders say the same.
         The super-short line no longer claims to be the preview: the
         email preview lives on Send Setup. Ids, limits, classes and the
         JS untouched. (v1.15's header was never bumped from v1.14; the
         file above this line was v1.15.)
     v1.14 (13 Oct 2026, IPP Build S16 · Catalog S2). Pairs
       ipp-picker-v1.37.js.
       - THE CONTENT CONTROLLER LIST IS EMPTY. No typed rows: the
         Picker draws one row per catalog entry (BOARD.catalog, side
         editorial, controller true) in catalog order. Until the plan
         is read the list says so.
       - CANVAS SECTIONS CARRY data-ipp-sec, the IX_CONFIG.sections key
         (articles, txa, re, events, greeting), which is how a catalog
         row finds the section it shows. The Greeting section also
         carries data-ipp-sec-block="GR" (HC-P-S16-1): the row whose
         labels name that block type is the Greeting, always ticked.
       - Nothing else changed. ids stay as they were.
     v1.13 (from v1.12, IPP Build S7 · Greeting last). Pairs
       ipp-picker-v1.25.js + ipp-picker-v1.20.css. Shell unchanged.
       - GREETING MOVES TO THE BOTTOM of the canvas, after Events. It is
         read first in the newsletter but written last: AI Generate reads
         the filled articles and events, so it can only run once they are
         in. Still a normal card; not draggable, not foldable.
       - AI GENERATE is a big square button on the left of the card body,
         with a line under it saying why it is off (#ipp_grGenWhy) and the
         Undo link. Title, Super-short and Paragraph sit to its right.
         Same ids as before.
       - Head keeps the title, the sub-line and Cancel + Save on the right.
       - Content Controller unchanged (Greeting stays listed; the picker
         keeps it on and locked).
     v1.12 (from v1.11, IPP Build S6 · layout B). Pairs
       ipp-picker-v1.24.js + ipp-picker-v1.19.css + ipp-shell-v1.11.js.
       - Rail card head: "Allocations from Print" (capital P) on one
         line, then the refresh button (the lock icon on a locked plan),
         then a collapse button. The version badge moves to its own line
         under the title, left-aligned.
       - NEW IPP_PICKER_ALLOC_STRIP_MARKUP: the 48px strip shown when the
         panel is collapsed. A button to open it again, the title running
         up the strip, and the dots of rows that still need you.
       - Canvas, Content Controller and Greeting unchanged.
     v1.11 (from v1.10, IPP Build S6 · Allocations ledger). Pairs
       ipp-picker-v1.23.js + ipp-picker-v1.18.css.
       - The rail card is the ledger: title "Allocations from print"
         with a refresh icon (a lock icon on a locked plan, shown by the
         picker), the list, and a four-entry legend at the bottom.
       - No focus chips (All, Articles, Events, Real Estate) and no
         "Show available assets" on the rail. Available assets stay in
         the slot panel that opens on a tile.
       - Canvas sections lose their focus attribute: clicking a section
         no longer narrows the list (IA20 withdrawn, S6 ruling 3).
       - Content Controller and Greeting unchanged.
     v1.10 (from v1.9). Pairs ipp-picker-v1.15.js + ipp-picker-v1.15.css.
       - The Greeting Title is a textarea like the other two, so all
         three boxes can be the same fixed height with their bottoms and
         counters level. Same id, same 30-character cap. The picker keeps
         every Greeting field to one line (no line breaks).
       - Nothing else changed.
     v1.9 (from v1.8, IA53: banners leave the Picker). Pairs
       ipp-picker-v1.13.js + ipp-picker-v1.12.css + ipp-shell-v1.8.js.
       - Banner Ads section (with the Splash Ad column) removed.
       - Content Controller "Banner Ads" row removed.
       - Nothing else changed.
     v1.8 (from v1.7, IPP Build S3 slice 2, pairs ipp-picker-v1.11.js +
       ipp-picker-v1.11.css + ipp-shell-v1.8.js):
       - One new line at the top of the canvas: the Place bar
         (#ipp_placeBar). It says which article is being placed and has
         Cancel. Hidden unless a Place is under way.
       - Nothing else changed. The Add tiles, the slot picker panel and
         the save bar's Save and Cancel all are drawn by the picker.
     v1.7 (from v1.6, IPP Build S2 slice 1, pairs ipp-picker-v1.9.js +
       ipp-picker-v1.9.css + ipp-shell-v1.6.js):
       - DEMO TILES REMOVED. Articles, Banner Ads, The Find, Real Estate
         and Events are now empty containers. ipp-picker v1.9 fills them
         from the plan board (Data Worker /plan-board), one tile per real
         NL-BLOCKS row. No typed article titles, customers or counts.
       - Section heads carry an empty count line the picker fills
         ("4 slots · 1 filled"), and data-ipp-focus, which says what the
         Allocations list narrows to when you click into the section:
         article, event, re, or "" (clears the focus).
       - Local Business Profile section removed. LBP is an Article's
         block type now (scoping v0.4); the Picker never shows FA, TS
         or LBP, and the Layout tab sets it.
       - Splash Ad column says plainly that it is not on the Picker yet,
         instead of a typed customer.
       - A rows-with-no-asset-type section (salmon, hidden unless the
         board names such rows) and a board message line at the top.
       - Content Controller: counts are empty spans the picker fills;
         the LBP item is gone. Greeting, Articles and Banner Ads start
         shown; the picker turns on (and locks) every section the plan
         has slots in.
       - NEW IPP_PICKER_ALLOC_MARKUP: the Allocations card for the right
         rail. Heading, Reload link, focus chips (ix-btn pill), the list,
         and the Show available assets link with its search.
       - Greeting section unchanged (it gains only).
     v1.6 and earlier: see ipp-picker-markup-v1.6.js.
   Markup strings for the Picker module (keeps the page Embed small).
   ============================================================ */
window.IPP_PICKER_CC_MARKUP = `<h4>Content Controller</h4>
<div class="ipp-cc-list"><div class="ipp-cc-wait">Reading the plan…</div></div>`;

window.IPP_PICKER_CANVAS_MARKUP = `
      <div class="ipp-board-msg" id="ipp_boardMsg" role="status">Reading this plan…</div>

      <section class="ipp-cat-section ipp-cat-untyped" id="ippCatUntyped" hidden>
        <div class="ipp-cat-head">
          <h5>Rows with no asset type</h5>
          <span class="ipp-ct"><span class="ipp-muted">The Picker can't place these in a section. Nothing is guessed.</span></span>
        </div>
        <div class="ipp-untyped-list" id="ipp_untypedList"></div>
      </section>

      <section class="ipp-cat-section ipp-cat-articles" id="ippCatArticles" data-ipp-sec="articles">
        <div class="ipp-cat-head">
          <h5>Articles</h5>
          <span class="ipp-ct" data-ipp-sec-count="articles"></span>
        </div>
        <div class="ipp-cat-tiles" id="ipp_artTiles"></div>
      </section>

      <!-- ─── THE FIND (Text Ad) ───────────────────────────────── -->
      <section class="ipp-cat-section ipp-cat-txa" id="ippCatTXA" data-ipp-sec="txa" hidden>
        <div class="ipp-cat-head">
          <h5>The Find</h5>
          <span class="ipp-ct" data-ipp-sec-count="txa"></span>
          <span class="ipp-done-host" data-ipp-sec-done="txa" hidden></span>
        </div>
        <div class="ipp-list-tiles" id="ipp_txaTiles"></div>
      </section>

      <!-- ─── REAL ESTATE ──────────────────────────────────────── -->
      <section class="ipp-cat-section ipp-cat-re" id="ippCatRE" data-ipp-sec="re" hidden>
        <div class="ipp-cat-head">
          <h5>Real Estate</h5>
          <span class="ipp-ct" data-ipp-sec-count="re"></span>
          <span class="ipp-done-host" data-ipp-sec-done="re" hidden></span>
        </div>
        <div class="ipp-list-tiles" id="ipp_reTiles"></div>
      </section>

      <!-- ─── EVENTS ───────────────────────────────────────────── -->
      <section class="ipp-cat-section ipp-cat-events" id="ippCatEvents" data-ipp-sec="events" hidden>
        <div class="ipp-cat-head">
          <h5>Events</h5>
          <span class="ipp-ct" data-ipp-sec-count="events"></span>
          <span class="ipp-done-host" data-ipp-sec-done="events" hidden></span>
        </div>
        <div class="ipp-list-tiles" id="ipp_evTiles"></div>
      </section>
      <!-- The Greeting card moved to the Compile page in v1.19 (ipp-publish v2.26). -->
      `;

window.IPP_PICKER_SHELF_MARKUP = `
  <div class="ipp-al-head">
    <h4 class="ipp-al-title">Articles</h4>
    <button type="button" class="ipp-al-hbtn ipp-al-reload" data-ipp-al-reload aria-label="Refresh the shelf" title="Refresh">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
    </button>
    <span class="ipp-al-hbtn ipp-al-lock" data-ipp-al-lock hidden role="img" aria-label="This plan is locked" title="This plan is locked">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
    </span>
  </div>
  <div class="ipp-al-subtitle"><span class="ipp-al-info" data-ipp-al-info></span></div>
  <div class="ipp-shelf-tabs" role="tablist" aria-label="What the shelf shows">
    <button type="button" class="ipp-shelf-tab is-on" role="tab" aria-selected="true" data-ipp-shelf-tab="articles">Articles <span class="ipp-shelf-tabn" data-ipp-shelf-tabn="articles"></span></button>
    <button type="button" class="ipp-shelf-tab" role="tab" aria-selected="false" data-ipp-shelf-tab="archives">From the Archives <span class="ipp-shelf-tabn" data-ipp-shelf-tabn="archives"></span></button>
  </div>
  <div class="ipp-shelf-target" id="ipp_shelfTarget" role="status" hidden></div>
  <div class="ipp-shelf-hint">Click an empty slot, then pick an article here.</div>
  <input type="search" class="ipp-al-search ipp-shelf-q" id="ipp_shelfQ" placeholder="Search this title’s articles" aria-label="Search articles" autocomplete="off">
  <div class="ipp-al-list ipp-shelf-list" id="ipp_shelfList" aria-live="polite"></div>
`;
