/* ipp-words-v1.4.0.js */
/* v1.4.0 (17 Dec 2026, Jeff by voice): THE STANDARD PREVIEW. The preview text becomes the title's standing appeal, and the
   subject line stays the weekly hook. The standing line lives on TITLES-ADMIN "Standard preview" (slug standard-preview,
   ix-issue-data v1.0.264 publish.title.standardPreview); for Wyckoff Living Now it is "Local, made for Wyckoff. The people,
   places and plans that make our town home."
   1 · THE PREVIEW ROW HAS THREE CHOICES in its tools, three fixed buttons side by side:
       Standard        puts the title's Standard preview in the box. No AI.
       Variant         opens the AI studio on the preview with a note: write versions of the Standard preview that keep
                       its opening sentence word for word and change the rest to fit this issue's date and season (the
                       holidays, a storm, back to school), naming no article, event or listing.
       This issue      opens the AI studio on the preview as before: written from what is in the issue.
   2 · "Back to standard" sits under them whenever the box holds anything other than the Standard preview.
   3 · A small "Standard" tag sits beside the row's name while the box holds the Standard preview.
   4 · A title with no Standard preview: Standard and Variant are off, and their tip says where to set it. This issue
       works as before.
   A cloned issue now starts with the Standard preview in place and not pink (the Data Worker does that). Nothing else
   changes. Companion: ipp-words-v1.1.3.css.
   HARDCODING: HC-P-WD140-1 the three button words (Standard, Variant, This issue), "Back to standard" and the Variant note's wording. */
/* v1.3.3 (11 Dec 2026, Month Plan S2): USE GREETING PER TITLE. When the title's TITLES-ADMIN switch Use Greeting is off
   (ix-issue-data v1.0.246, /plan-board greeting.use false) and the plan has no Greeting block, the three greeting rows,
   the top card and the header say "This title does not use a greeting." instead of asking for the block. Nothing else
   changes. CSS stays v1.1.2.
   HARDCODING: HC-P-WD133-1 the words "This title does not use a greeting." */
/* v1.3.2 (11 Dec 2026, Month Plan S2): NO GREETING BLOCK NO LONGER BLOCKS THE WHOLE SAVE. Jeff, on TAW-101C (a plan
   with no Greeting block): the tab let him type the three greeting parts and Keep the subject and preview, then every
   Save answered "Can't save · This plan has no Greeting block" and nothing saved. Now, with no Greeting block:
   the greeting title, short greeting and greeting paragraph are read-only and say where to add the block; the subject
   line, preview text and closing save as usual (they live on the NEWSLETTER, not the block); Keep all as written keeps
   and saves them. Nothing else changes. CSS stays ipp-words-v1.1.2.css.
   HARDCODING: HC-P-WD132-1 the words "Needs a Greeting block. Add it on the Editorial Picker." */
/* v1.3.1 (5 Dec 2026, IPP Words Redesign S1 follow-up): THE PUBLISHER'S DEFAULT VOICE. Ruling (5 Dec): the Words voice
   lives in one place, the studio's standing instruction per title, and the publisher's setting is its default. A part's
   instruction is now, in order: the title's own (ix-content /ai/standing, title id), else the publisher's (the same table
   under the publisher's id, from /plan-board plan.publisherId, ix-issue-data v1.0.242), else the platform default
   (config/ai-studio.json). The studio (v1.0.5) offers "Save for every <publisher> title" beside "Save for this title".
   Without plan.publisherId (an older Data Worker) the tab works as v1.3.0. Companion: ipp-words-v1.1.2.css. */
/* v1.3.0 (5 Dec 2026, IPP Words Redesign S1; canvas "IPP Words Redesign S1 · mockup v0.1", Jeff "build" on 5 Dec):
   SIX ROWS, ONE STUDIO, ONE GOLD RAIL. Jeff (4 Dec): the tab worked but was annoying, with too many boxes for "what's
   current", "what we'll do" and "copy this into that", a second surface for "write it all again", and no reliable way to
   say "I'm not touching this part". Rulings (4 and 5 Dec): Keep as is on each part plus Keep all as written on the rail
   (saves in one go); → with no choice leaves a part unanswered; Copied is its own pink pill until answered; the Words
   voice lives in one place, the studio's standing instruction per title and part (the publisher setting is its
   default, not built yet: see the closure).
   1 · ONE ROW PER PART, in the order the reader meets them (subject line, preview text, greeting title, short greeting,
       greeting paragraph, closing), in the Article form's row look: the part's name and where it prints; the words in
       one box that is always there to type in, with a meter that counts down (maxlength from the Worker's ranges); one
       status pill; the tools. The three cards, their Edit / Cancel / Save, the Save all strip, the AI leads band and the
       old AI window are gone. The box shows the words Save will write: there are no proposed or copy-into boxes.
   2 · PILLS: pink Copied (from the clone, not yet answered); green Kept; blue Changed (waiting to save; AI words also
       get the gold edge and the purple glow); grey Empty; red Over or Short. A saved part in range shows no pill; AI words
       carry a small purple ✦ AI by the name after Save, until a hand edit (ix-content /ai/marks on the NEWSLETTER,
       fields wd_<part>).
   3 · THE ✦ ON A ROW opens the AI studio (ix-ai-studio v1.0.4) on that part alone. The engine still sees the set: the
       other five as they stand, the kept-apart check (subject and preview), the issue digest and the house rules. An
       empty part shows "✦ Write the …"; a part over its range shows "✦ Make it fit" (the first ask is "make it fit").
   4 · ✦ WRITE ALL SIX opens the same studio, paged "Part 1 of 6". One call writes the six as a set; you answer each
       part with Use this, Keep as is (green, moves on) or → (leaves it as it was). Back to the tab puts every answer on
       its row. Nothing is saved in the studio.
   5 · KEEP AS IS on a copied row turns it green Kept. The row's cancel link puts it back.
   6 · THE GOLD RAIL (ix-save-rail v1.0.3) at the bottom: the ring and what's left (each part jumps to its row), what
       Save will do in words ("Saves: subject line changed (✦ AI) · preview text kept. Still copied: …"), Keep all N as
       written (or "Keep the other N as written"), Cancel changes and Save. Save writes every changed or kept part in one
       go: the NEWSLETTER parts (ix-content /newsletter/write, op nlmeta), then the Greeting block (ix-content
       /nl-blocks/batch, one update). Each part saves on its own terms: an untouched empty part never holds Save back
       (14 Nov). Keep all as written keeps every copied part, saves everything waiting with it, and ticks the newsletter
       done when it is not. While the issue has changed since the words were done, any Save re-stamps the greeting.
   7 · A CLASH between the subject line and the preview text (the same issue item in both) is named on the preview row
       once the issue has been read for the studio. It does not stop Save.
   8 · The done tick, the stale chips, the locks, the "couldn't load" state, the saves and their read-backs are v1.2.4's.
   Needs: ix-ai-studio v1.0.4 (+ CSS), ix-ai v1.5.0, ix-save-rail v1.0.3 (+ CSS), config/ai-studio.json fields.newsletter,
   ix-content v1.7.4 (asset type newsletter for /ai/standing), ipp-words-v1.1.0.css.
   HARDCODING (provisional, numbered at close): HC-P-WDR-1 the row words (pills, rail sentences, button labels);
   HC-P-WDR-2 the pink and blue pill colours; HC-P-WDR-3 the AI mark field names wd_<part>. Retired: HC-P-WD1-2 WD_MODEL
   (the studio's config model), HC-P-WD1-4 FIELD_PROMPT (now config fields.newsletter.<part>.job), HC-P-WD1-9 the leads
   band (gone), HC-P-WD114-1 (the rail's words replace it), HC-P-WD110-2 the card clone lines. */
/* v1.2.4 (1 Dec 2026, Make Credits · Worker Moves S2; Jeff ruled Path A): THE NEWSLETTER WORDS SAVE THROUGH ix-content, NOT
   SCENARIO 124. The subject line, preview text, closing and their clone answers (op nlmeta) go to ix-content
   POST /newsletter/write (v1.6.0), signed with the staff login, whenever the page names ix-content (PP_WEBHOOKS.content,
   already set for the Greeting block). Make 124 is used only on a page that does not name ix-content. The console says
   which ("[ipp-words] NEWSLETTER nlmeta → ix-content /newsletter/write" or "→ Scenario 124"). The reply keeps 124's
   shape; a refusal (released, sent, a word out of range) shows ix-content's sentence, which is the Data Worker's. The
   fresh read of the plan still judges the save, as before. Nothing else changed. */
/* v1.2.3 (30 Nov 2026, Jeff on WLN-910A: "DONT SEE PURPLE"): the Words tab's AI buttons take the shared AI look
   (ix-ai-assist v1.0.0, ruled in Ad Maker Build S6: every AI button is purple with ✦). Write the words and Write them
   again are .ix-ai-btn (filled purple); each card's Write is .ix-ai-btn--quiet (purple outline). Their ✨ goes: the
   ✦ comes from ix-ai-assist. manifests/ipp.json now loads ix-ai-assist-v1.0.0.css. Nothing else changed. */
/* v1.2.2 (22 Nov 2026, Jeff on WLN-124B: "Words clears entries at some point ... only some of the Words are cleared"): A
   NEWSLETTER THAT DID NOT LOAD IS NEVER SHOWN AS "NOT WRITTEN". The subject line, preview text and closing live on the
   NEWSLETTER item; the title, short greeting and paragraph live on the Greeting block. When one plan read came back without
   the NEWSLETTER, the inbox and end cards said "Not written yet" and "subject line missing" though every word was saved.
   Now, when the page names a NEWSLETTER and the board does not hold it (nlFail):
   1 · the header and the band say "Couldn't load this issue's newsletter. Reload the page (Cmd+R)." in red;
   2 · the inbox and end cards read "Couldn't load. Reload the page." under each part, their state says "Couldn't load",
       and their Write and Edit are hidden, so nothing can be written over words that are only unseen;
   3 · those three parts raise no "missing" problem; AI writing stays off with the same sentence.
   "No newsletter linked to this plan." is kept for a page that names no NEWSLETTER at all. ipp-shell v1.52 reads the board
   once more first, so this shows only after two misses. Nothing else changed. CSS stays ipp-words-v1.0.5.css.
   HARDCODING: HC-P-WD122-1 the new words (NL_FAIL, NL_FAIL_PART, NL_FAIL_STATE). */
/* v1.2.1 (14 Nov 2026, Content Home S9, Jeff on WLN-910A: "You have to save all in each major tile - should be able to save
   individually"): A CARD SAVES WHAT YOU CHANGED, EVEN WHEN ITS OTHER BOXES ARE EMPTY. Before, a card's Save stayed off until
   every box on it was filled and in range, so a new title could not be saved until the short greeting and paragraph were
   written too. Now:
   1 · Save turns on when every box you changed on the card is filled and in range. Boxes you did not touch do not count.
   2 · Save writes only the boxes you changed (the top card's update carries only those words, plus the basis stamp and any
       copy marks answered; the inbox and end cards already sent only the changed parts). Save all follows the same rule.
   3 · Strict lengths still hold for every box saved: a changed box outside its range keeps Save off and turns salmon. An
       untouched empty box keeps its own salmon "missing" state, and Compile still waits until all six are written.
   Keep as written is unchanged (it re-sends the saved words). Everything else is v1.2.0. CSS stays ipp-words-v1.0.5.css.
   HARDCODING: none new. */
/* v1.2.0 (14 Nov 2026, Content Home S9, Jeff ruled yes to S9 question 1): THE GREETING ROW SAVES THROUGH ix-content.
   Until now the Words tab wrote the NL-BLOCKS Greeting (GR) row through Make: the words and the basis stamp through
   Scenario 122 block-save gr, then the copy marks through Scenario 124 fill or clear, then the done tick through 124 flag.
   Each was a separate write, each judged by re-reading the plan up to four times, and none moved the row's version in
   ix-content's D1 home, so a Layout save straight after a Words save could meet a stale row (S6 ruling 4).
   1 · ONE UPDATE ON THE GREETING ROW. A top-card Save (and Keep as written, and the quiet re-stamp after another card is
       saved while stale, v1.0.7) sends ONE op to POST {PP_WEBHOOKS.content}/nl-blocks/batch, signed with the staff login:
       { op: 'update', id: <GR row>, version: <the version /plan-board read>, fields: { the three words, greeting-basis,
       the copy marks still owed } }. Every slug comes from /plan-board (blockFields.greetingTitle, greetingParagraph,
       greetingSupershort, greetingBasis; adFields.approval), never from this file. The plan is read fresh first, so the
       basis and the version are today's.
   2 · THE DONE TICK is the same kind of op with one field, blockFields.greetingDone, true or false.
   3 · TOAST-TRUTH from the echoed row: every field the op carried must come back as sent (words folded as the tab folds
       them). The fresh read after the save only repaints. The four-try read-back stays for the NEWSLETTER parts only.
   4 · STALE: when the row changed since it was read, nothing is sent; the page re-reads, keeps every word and Keep in the
       cards, rings the top card gold, and says the S6 words ("Someone else changed this plan" / "We added their change and
       kept yours. Look over the card with the gold ring, then Save again."). The ring clears on the next Save or Cancel.
   5 · LOCKS: a sent, released or held issue gets ix-content's own sentence in an error toast, which stays.
   6 · The inbox and end cards (subject, preview, closing) stay on Scenario 124 nlmeta: they live on the NEWSLETTER, not
       NL-BLOCKS. Scenario 122 is no longer called from this tab. The ⓘ heading reads "Writes through".
   Needs ix-issue-data v1.0.181 (blockFields names the greeting words), ix-content v1.2.2, Memberstack on the page.
   CSS stays ipp-words-v1.0.5.css (the ring style is injected, #ipp-wd-ring-css).
   HARDCODING: HC-P-WD120-1 the stale words (the S6 words, as HC-P-L62-5); HC-P-WD120-2 the part-to-blockFields map
   (title greetingTitle, supershort greetingSupershort, paragraph greetingParagraph). */
/* v1.1.7 (12 Nov 2026, Jeff on WLN-124A: "the AI for writing in IPP sucks; don't we have rules for how to generate subject
   & preview without repeating the topics in each?"): THE SUBJECT AND THE PREVIEW NEVER SHARE AN ITEM, AND CODE CHECKS IT.
   The rules were in the prompt; two things defeated them. (1) A part's Regenerate never saw the subject chosen in the
   window, only saved words (fixed in ix-ai v1.4.1, which this file needs for the check below; with an older ix-ai the
   new spec keys are ignored and nothing breaks). (2) The preview prompt said "names items the subject did not lead
   with", which allows repeating every other item the subject names.
   1. KEEP APART: subject and preview carry apart (each names the other, HC-P-WD7-1) and the spec gives ix-ai shared(a, b),
      the issue items both texts name. An item is matched by its distinctive words: the significant words of its title
      and subtitle (articles), name (events) or title (The Find) that no other item in this issue uses, singular and
      possessive folded ("books" = "book", "children's" = "children"). Words of the title's own name and the plain words
      (HC-P-WD1-9) never count. Words shared by two items are dropped so "holiday" in two titles matches neither.
   2. PROMPTS: the preview names only items the subject does not name at all and finishes the subject's thought; subject
      and preview are sentence case (capital on the first word and proper names only); a neighbour profile in the issue
      is named in the subject, not necessarily first (Jeff, 11 Oct). Copy only; HC-P-WD1-4 holds the prompts.
   CSS stays ipp-words-v1.0.5.css. HARDCODING: HC-P-WD7-1 the apart pairs (subject, preview). */
/* v1.1.6 (7 Nov 2026, same session, Jeff on WLN-123C): MOVEMENT WHILE KEEP AS WRITTEN RUNS, AND THE TICK HAS ITS LABEL BACK.
   Keep as written works (Test on 123C passed). Two finishes: (1) while it runs, the gold strip shows a spinner and says
   "Keeping N as written…" (the strip used to say "Saving 2 cards, one after the other…", Save all's words); (2) the done
   tick's label came off with the verdict sentence in v1.1.4, so the row read as a bare tick. It now says "Marked done",
   the state of the tick, which is not a verdict on the tab; the header still is. Styles injected (#ipp-wd-spin-css).
   CSS stays ipp-words-v1.0.5.css. HARDCODING: none new. */
/* v1.1.5 (7 Nov 2026, same session, Jeff on WLN-123C): KEEP AS WRITTEN IS ONE WRITE, AND THE HEADER CANNOT SAY DONE EARLY.
   v1.1.4's Keep as written saved the inbox card, then the closing card, each writing the NEWSLETTER clone-pending field from
   its own fresh read: two writes to one field in a row, and the first read-back came back short, so the run stopped with
   both cards open and gold while the header already said "Every part written" (it counted only unanswered parts).
   1. Keep as written writes the inbox and closing answers in ONE nlmeta write, then the greeting through Keep's stamp.
   2. The header counts every copied part until its answer is saved ("N to confirm"), kept-but-unsaved included.
   3. When a read-back comes back short, the card says what the plan still lists, so the cause is visible.
   CSS stays ipp-words-v1.0.5.css. HARDCODING: none new. */
/* v1.1.4 (7 Nov 2026, NL Publishing Status · rail dots, Jeff on WLN-123C): ONE COMMAND ON TOP, SURGERY ON THE CARDS.
   Jeff clicked "Keep these words" on the top card: it went green and said "The newsletter is done." while three copied parts
   (subject, preview, closing) sat pink under it, because that button answered only the greeting's copies and "Keep all 3"
   in the header answered the rest. Two keeps, one tab, and a verdict sentence over items still waiting. Now:
   1. The top card carries no verdict. Done shows only the stamp ("Done Nov 7, 8:43 AM · Undo"); the tab header is the one
      verdict ("N to confirm", then "Every part written"). The tick stays for the not-done state only: Compile reads the
      done flag ("Mark the newsletter done first"), so it is still the gate that opens the words.
   2. One button, "Keep as written", on the top card. It answers every copied part still waiting, on every card, in one
      run (the greeting through Keep's stamp, the inbox and closing through their own writes), then ticks the newsletter
      done if it is not. Its label counts what is waiting: "Keep all N as written", or "Keep the other N as written" once
      some were answered by hand. It hides when nothing waits, and it greys out while a card holds an unsaved edit, with
      the hint "Save or cancel the open card first". The stale row's Keep is the same button. "Keep all" leaves the header.
   3. The cards keep their own Keep, Delete, Edit and Save for surgical changes; a hand change never forces the rest by hand.
   CSS stays ipp-words-v1.0.5.css. HARDCODING: HC-P-WD114-1 the button's words. */
/* v1.1.3 (1 Nov 2026, Publishing Status S1, Jeff on WLN-123B): ONE WORDS CARD, EACH FACT AND ACTION ONCE.
   Before, two cards sat over the word cards: the done card and the Words band. Stale, the page said "the issue changed" three
   times (header, done card heading and paragraph, band "older than the issue"), offered Write them again twice, offered hand
   editing three ways (band "Edit by hand", each card's Edit, the paragraph), and showed a tick box that could not be clicked.
   Jeff ruled: one card for every state; built without a mockup.
   Now the done card is the only card and changes with the state:
     · Not done: the tick, "Mark the newsletter done", one line "Tick when the picks and layout are final. This opens the words."
     · Done, nothing written: "The newsletter is done.", the stamp with Undo, Write the words and Type them by hand.
     · Done and written: the same, with Write them again. Edit by hand is gone; each word card's Edit is the way in.
     · Stale: no tick box. Heading "Changed since <when it was done>", the change chips, Keep these words and Write them again.
       The paragraph and the "Changed since" label inside the chips row are gone.
     · The no-Greeting / no-done-field / no-newsletter messages are unchanged.
   The header status is unchanged and stays the one place that says the state. The band's "Written · N of 6" line and the
   "Opens when the newsletter is marked done above." line are gone (the header says what is left to write; each word card shows
   its own problems). The band now only shows when it holds the AI leads or the Save all strip.
   Behaviour, saves and the clone Keep/Delete flow do not change. Styles injected (#ipp-wd-merge-css); CSS stays
   ipp-words-v1.0.5.css. HARDCODING: HC-P-WD113-1 the new words ("Mark the newsletter done", the one-line instruction,
   "Changed since"). */
/* v1.1.2 (31 Oct 2026, Clone Fix S2): "KEEP THESE WORDS" ANSWERS THE COPY TOO. Jeff on WLN-123B: he clicked Keep these words, it saved, and the copied title and short greeting stayed pink. That button re-stamps the saved greeting against the issue, and it sent no answer for the copied parts (it also dropped any Keep waiting on the card). Keeping the words as they are is keeping the copy, so it now answers every copied part of the greeting (title, short greeting, paragraph) in the same Save: the GR row's copy marks are written after the stamp lands, read back fresh, and the pink clears only when the read shows them gone. Nothing else changes. CSS stays ipp-words-v1.0.5.css. */
/* v1.1.1 (31 Oct 2026, Clone Fix S2): NO WORDS ON A PINK PART. Jeff: "Copied by Clone. Keep or delete." is not needed on every tile; the pink and the two links say it. A pink part now shows only Keep and Delete. The gold states keep their words ("Keeps on Save", "Changes on Save", the Delete-to-replace line). Nothing else changes. CSS stays ipp-words-v1.0.5.css. */
/* v1.1.0 (31 Oct 2026, Clone Fix S2, Build 2 step 2): KEEP OR CHANGE THE WORDS A CLONE COPIED.
   The accepted clone-confirm mockup (v0.2), Words view. A clone copies the six parts:
     subject, preview, closing   NEWSLETTER keys in clone-pending (ix-issue-data v1.0.132/133)
     title, short greeting, paragraph   GR row tokens gr-title, gr-short, gr-para
   WHAT YOU SEE. A copied part not yet answered is pink (ix-confirm, ix-form-controls v1.2.0) with
   "Copied by Clone. Keep or delete." and the links Keep and Delete under it.
     · Keep: the part turns gold, "Keeps on Save", with Delete and Cancel beside it. The card opens
       so its Save is in reach.
     · Delete: the box empties and opens for new words ("Copied words removed. Write new ones.").
       The part cannot be saved empty: the Worker refuses an empty or out-of-range subject, preview
       or closing at the write (ix-issue-data v1.0.73, S10 ruling), and the title, short greeting and
       paragraph are required by Compile. So on Words, Delete means "replace", and Save stays off
       until the new words fit, as for any edit. Cancel puts the copied words back, pink.
     · Typing in a pink part answers it too ("Changes on Save").
   The header reads "N to confirm" with a Keep all N link (ipp-shell v1.31); Keep all keeps every
   pink part and opens their cards. Each card's Save writes its answers; Save all still covers
   several cards.
   Keep and Delete work before "The newsletter is done" is ticked: answering a copy is not writing.
   WHAT SAVE WRITES.
     · In the inbox / At the end (Scenario 124 op nlmeta): only the parts that changed, plus the
       NEWSLETTER's remaining clone-pending keys (slug from the board, publish.fields.clonePending),
       in one write. The plan is read fresh first. A Keep alone writes only the keys.
       (Change: a card Save used to resend every part of the card; now only the changed ones.)
     · At the top: the words through Scenario 122 as before when any changed, then the GR row's
       remaining tokens through Scenario 124 fill (the approval field, adFields.approval) or a clear.
       A Keep alone writes only the tokens.
     · Success only when a fresh read shows the words and the answered keys gone (TOAST-TRUTH).
   Needs ix-issue-data v1.0.133, ipp-shell v1.31+, ix-form-controls v1.2.0, ipp-words-v1.0.5.css.
   HARDCODING: HC-P-WD110-1 (provisional) the part-to-token map (title gr-title, supershort
   gr-short, paragraph gr-para), the Worker's token names (HC-P-CF1-2). HC-P-WD110-2 the new words. */
/* v1.0.9 (23 Oct 2026): THE TAB HEADER. Jeff's ruling: every tab opens with one header (ipp-shell v1.28 draws it: title, badge, one line, status). Words' own head (the "Words" title and the two-line lede) is no longer drawn; the header's line says it shorter. Words now has a version badge like every other tab (IxInfo), and hands the header its status: "Mark the newsletter done first", "The issue changed after the words were written", "N of 6 still to write" in red, or "Every part written" in green. Nothing else changes. Needs ipp-shell v1.28. CSS stays ipp-words-v1.0.4.css. */
/* v1.0.8 (21 Oct 2026, 106 Gap Interview S10): THE RANGES COME FROM THE
   WORKER. The six ranges (subject, preview, closing, title, short greeting,
   paragraph) are no longer typed here; ix-issue-data v1.0.74 answers them on
   /plan-board as words.ranges and words.labels, and this tab reads them from
   the shared board on every paint (RANGE is filled from the board; nothing
   is typed as a fallback). The card rule lines, the counts, the input
   maxlength, the AI field specs and every range check use the same numbers.
   When the board carries no ranges (the Worker is behind), every count reads
   "Ranges not answered by the Worker (needs ix-issue-data v1.0.74)", the
   card state says the same, and Save, Save all and the AI writer stay off
   until a reload finds them (Jeff ruled "Save off", S10). HC-P-WD1-1 loses
   its RANGE numbers (they live in the Worker as HC-W-74-1); HC-P-WD8-1 is
   the no-ranges sentence. Body tag only; CSS v1.0.4 unchanged.
   v1.0.7 (20 Oct 2026, 106 Gap Interview S5): saving any card clears the
   stale band. The basis stamp only travelled with the top card (Scenario
   122 block-save carries grBasis); the inbox and end cards save through
   Scenario 124 nlmeta, which carries nothing, so writing a new subject and
   saving it left "The issue changed after you marked it done" red with no
   way out but Keep or Write again (Jeff, S5). Rule now: once the band is
   red, a Save on any card is the review. After an inbox or end card saves
   while stale, save() re-sends the saved greeting words with today's
   basis (the Keep path, quietly); the toast says "stamped". If that
   second write does not read back, the top card says so and offers Keep.
   Band copy gains "or edit any card and save." Body tag only.
   v1.0.6 (20 Oct 2026, 106 Gap Interview S5): three small things.
     1 THE LEADS LINE NO LONGER MATCHES THE COMMUNITY'S OWN NAME. leadsOf()
       keyed every item on its first three words after a typed skip list
       ("with, from, meet, week, town, living, news"), so a subject that
       opened with "Wyckoff" was shown as leading with whatever article
       named Wyckoff. The skip list now comes from the title's own name
       (ctx.plan.titleName, "Wyckoff Living Now" → wyckoff, living, now)
       plus a short list of plain words; the typed "town, living, news"
       are gone (one hardcode retired, HC-P-WD1-9 holds the plain words).
     2 THE PICKER'S LIST CHANGES COUNT AS UNSAVED. unsavedElsewhere() now
       counts pending().lists (ipp-picker v1.44), so added or reordered
       events and listings block "The newsletter is done" like a slot
       change does.
     3 THE WORDS DOT IS PAINTED BY COMPILE. Ruled by Jeff (S5, 20 Oct):
       ipp-publish v2.38 paints every rail dot from its own Compile tiles,
       each of which names the tab that fixes it, so a red on Compile and
       a red on the tab are one fact. This file no longer calls IPP.dot.
   Companion stylesheet: ipp-words-v1.0.4.css (unchanged).
   ---- v1.0.5 header follows ----
/* ============================================================
   ipp-words-v1.0.5.js — the Words tab of the IPP
   Companion stylesheet: ipp-words-v1.0.4.css (the Save all strip)
   v1.0.5 (20 Oct 2026, 106 Gap Interview S4, ruling 3a): ONE SAVE FOR
   SEVERAL CARDS. After "Write them again" fills two or three cards the
   second step was easy to miss: each card needed its own Save and the
   only cue was a line of small text inside the card. The review stop
   stays (Use fills, Save writes; the six parts go through two scenarios,
   so Use is not one atomic act), but when more than one card holds
   unsaved words the band grows a gold strip: "Unsaved words in 3 cards"
   with "Undo all" and "Save all · 3 cards". Save all runs the card saves
   in page order (inbox and end through 124 nlmeta, top through 122
   block-save gr), one after the other, each read back; one toast at the
   end names the cards that read back ("Words saved · 3 cards · Read back
   from the plan"). It stops at the first card that fails and that card
   shows why. Save all is off until every unsaved card is in range, the
   same rule as a card's own Save. Each card keeps its Save and Cancel.
   The strip also appears for hand edits across cards. The card line after
   a fill now says "Read it once more, then Save here or Save all above."
   save() returns a Promise (true when read back) so Save all can chain.
   v1.0.4 kept below.
   v1.0.4 (20 Oct 2026): takes ix-ai v1.3.0's partial result. The modal
   answers only the parts given a new version; the tab fills those,
   opens only their cards, and leaves every other part untouched. The
   Use label is "Use" ("Use · 2 new parts" is the modal's own wording).
   Needs ix-ai v1.3.0.
   v1.0.3 kept below.
   v1.0.3 (20 Oct 2026, Jeff: "why can't I trigger the AI inside this
   box"): a Write button on every card head. It opens the same modal
   with only that card's parts (ix-ai takes any subset of fields); the
   shared prompt names the other saved parts as fixed, so what it writes
   does not repeat them. "Use these" fills that card for Save. The band's
   "Write them again" still does all six.
   v1.0.2 kept below.
   v1.0.2 (20 Oct 2026, Jeff's second run on 901A):
     1. The proxy's model refuses an assistant prefill ("This model does
        not support assistant message prefill"), so ask() sends the user
        turn only; ix-ai v1.2.1's forgiving parser and quoted error stay.
     2. The tab shows the same red Compile shows (Jeff: the tab and the
        board must agree). When a part is missing or outside its range,
        the band turns salmon and names it ("Written 5 of 6 · closing
        missing"; "preview is 101 characters, needs 40 to 90"), and the
        card holding the gap carries the salmon edge and head. The rail
        dot was already salmon; now the page is too.
   v1.0.1 kept below.
   v1.0.1 (20 Oct 2026, Jeff's first session on 901A):
     1. The inbox ranges follow the mail clients, not the old prompt:
        subject 20 to 50 (Litmus best practice 50; Gmail mobile shows
        35 to 40), preview 40 to 90 (iPhone shows about 90; Gmail
        shares the line with the subject). Title stays under 50: the
        web issue bar on a phone holds about 26 characters a line, two
        lines. ipp-publish v2.36 checks the same ranges on Send Setup
        and Compile (HC-P-WD1-1 updated).
     2. The model answer was not readable ("the answer was not the JSON
        asked for"): ask(prompt, kind) now prefills the assistant turn
        with "{" on json calls (ix-ai v1.2.1 passes the kind) and allows
        4,000 output tokens; the subject prompt says the first 35
        characters carry the hook.
     3. niceDate reads a Webflow date at UTC midnight as the calendar
        day (the modal said "Oct 17" for the Oct 18 issue).
   v1.0.0 kept below.
   Succeeds ipp-greeting v1.0.1 (retired). Mockup: ipp-words-tab-mockup
   v0.1 (20 Oct 2026, 106 Gap Interview S4), Jeff: grouping, keep the
   inbox strip, strict lengths, build.

   What it is
   The Greeting tab grown to the six parts a reader meets, written
   together once the newsletter is done, so each pulls the reader to a
   different part of the issue (Jeff's Greetings and Closings process):
     In the inbox   subject line, preview text        NEWSLETTER (124 nlmeta)
     At the top     title, short greeting, paragraph  GR row (122 block-save gr)
     At the end     closing                           NEWSLETTER (124 nlmeta)
   Three cards, grouped by where the words print, each with its own
   Edit, Cancel and Save; a changed box carries the gold border; counts
   show only while editing and go salmon outside the range; Save stays
   off until every box in that card is in range. The inbox card shows a
   mail-client strip (sender, subject, preview) that follows the boxes.

   The done tick (as v1.0.1): NL-BLOCKS greeting-done on the GR row,
   through Scenario 124's flag op. The tick opens the words. Undo clears it.

   The stale rule is a content rule now (Jeff, 20 Oct 2026). The Data
   Worker v1.0.68 stores nothing itself: when the words are saved or
   kept, this tab sends grBasis, the Worker's description of the issue as
   it stands (ordered articles with a content hash, events, The Find),
   with the 122 block-save; the Worker answers, on every board read,
   whether today's issue differs from that stored basis and how
   (greeting.basis.changes: moved 6 → 3, body edited, event added, Find
   changed). Display ads, real estate and block designs never count.
   While stale the tick is off; "Keep these words" re-stamps the basis
   and "Write them again" opens the session with the changes in the
   prompt. With no stored basis (nothing written yet) nothing is stale.

   One session writes all six (ix-ai v1.2.0, six fields in three
   groups) so the vary rule can hold across the set: no two parts lead
   with the same item. The rules, from Jeff's prompt and ruling 5:
     1 the paragraph opens with something from the middle of the page
       (positions 4 to 6), so the reader has a reason to scroll;
     2 the feature (position 1) is always mentioned, never first;
     3 community news items come next in priority;
     4 spread the items across subject, preview, paragraph, title and
       short greeting; vary the concepts; never two parts on one item;
     5 always positive, publisher's voice, a light seasonal note tied to
       the issue date, no weather claims the facts do not give;
     6 strict lengths, checked in code here and in the modal.
   After a session the band shows which item each part leads with
   (session-only, nothing stored).

   Needs: ipp-shell v1.23 (the 'words' view), ix-ai v1.2.0,
   ix-issue-data v1.0.74 (words.ranges on /plan-board; greeting.basis on the GR slot, blockFields.
   greetingBasis, /greeting-context with basis), Scenario 124 (op flag
   and op nlmeta), Scenario 122 block-save gr with grBasis mapped to
   NL-BLOCKS greeting-basis, PP_WEBHOOKS.anthropicProxy.

   HARDCODING (tracker rows)
     HC-P-WD1-1  KEYS and GROUPS (the six parts and their three cards).
                 The RANGE numbers left this file in v1.0.8: they are
                 answered by ix-issue-data on /plan-board (HC-W-74-1)
     HC-P-WD8-1  the no-ranges sentence (v1.0.8)
     HC-P-WD1-2  WD_MODEL 'claude-sonnet-4-6' (HC-P-GR1-2)
     HC-P-WD1-3  WD_COUNT 2/2/3/3/2/2 and WD_TONES (title and short
                 greeting: Warm/Playful/Straight; paragraph: Warm/Straight)
     HC-P-WD1-4  HOUSE_RULES and FIELD_PROMPT text live here (per-title
                 versions on TITLES-ADMIN later)
     HC-P-WD1-5  the done card, band and card wording
     HC-P-WD1-6  the Worker route /greeting-context, from PP_WEBHOOKS.planBoard's origin
     HC-P-WD1-7  the mid-page window: positions 4 to 6, else the last
                 half of the articles (MID_FROM = 4)
     HC-P-WD1-8  the NEWSLETTER values come from board.publish
                 (subject, preview, closing) by their Worker keys
   ============================================================ */
(function () {
  'use strict';
  var VERSION = '1.4.0', FILE = 'ipp-words-v1.4.0.js', VIEW = 'words', MOUNTED = 'data-words-mounted';

  // ── constants ───────────────────────────────────────────────
  var GR = 'GR';                                                            // the Greeting block type (HC-P-S16-1 class)
  var KEYS = ['subject', 'preview', 'title', 'supershort', 'paragraph', 'closing'];                         // HC-P-WD1-1
  var GROUPS = { inbox: ['subject', 'preview'], top: ['title', 'supershort', 'paragraph'], end: ['closing'] };
  var GROUP_ORDER = ['inbox', 'top', 'end'];
  var GR_KEYS = GROUPS.top, NL_KEYS = ['subject', 'preview', 'closing'];
  var RANGE = null;                                                        // v1.0.8: filled from the board (words.ranges, ix-issue-data v1.0.74); never typed here
  var NO_RANGES = 'Ranges not answered by the Worker (needs ix-issue-data v1.0.74)';   // HC-P-WD8-1
  function syncRanges() {                                                  // v1.0.8: true when the board carries all six ranges
    var b = boardData(), r = b && b.words && b.words.ranges, ok = !!r && KEYS.every(function (k) { return Array.isArray(r[k]) && r[k].length === 2 && r[k][1] > 0; });
    RANGE = ok ? r : null; return ok;
  }
  var LABEL = { subject: 'Subject line', preview: 'Preview text', title: 'Greeting title', supershort: 'Short greeting', paragraph: 'Greeting paragraph', closing: 'Closing' };   // v1.3.0: the row names (the mockup's)
  var WHERE = { subject: 'the inbox', preview: 'under the subject in the inbox', title: 'prints in the masthead', supershort: 'prints in the email', paragraph: 'prints on the web page', closing: 'the last line before the footer' };
  var WD_APART = { subject: ['preview'], preview: ['subject'] };              // v1.1.7, HC-P-WD7-1: parts that never share an item
  var WD_COUNT = { subject: 2, preview: 2, title: 3, supershort: 3, paragraph: 2, closing: 2 };            // HC-P-WD1-3
  var WD_TONES = { title: ['Warm', 'Playful', 'Straight'], supershort: ['Warm', 'Playful', 'Straight'], paragraph: ['Warm', 'Straight'] };
  var MID_FROM = 4;                                                         // HC-P-WD1-7
  var TRIES = 4, GAP_MS = 2500;                                             // the read-back wait (HC-P-IPP3-3)
  var HOUSE_RULES = [                                                       // HC-P-WD1-4
    'Written in the publisher\u2019s voice: warm, neighbourly, plain English, speaking to local readers. Always positive. Use only the facts given; never invent names, dates, places, numbers or weather.',
    'The six parts work as a set and the reader meets them in this order: subject line, preview text, title, short greeting, paragraph, closing. Their job is to pull the reader into the issue. Spread the items across them: no two parts open with the same item, and together they should name as many different items as they naturally can.',
    'Articles are numbered in page order. Position 1 is the feature the reader sees first anyway; it is always mentioned, but never as the first thing said in any part. Favor the articles in the middle of the page (positions ' + MID_FROM + ' to 6 when there are that many) for the openings, so the reader has a reason to scroll. Community news items come next in priority. Events get one mention somewhere in the set.',
    'A light seasonal note tied to the issue date is welcome where it fits; make no claim about the weather that the facts do not give.',
    'The Find, when listed, is a paid listing: you may mention its topic, never sell it.',
    'No emoji, no hashtags, no exclamation marks in the paragraph or the closing; one exclamation mark is allowed in the closing only if it is natural.',
    'Lengths are checked by code and rejected outside the range. Count characters.'
  ];
  // ── helpers (the IPP conventions) ───────────────────────────
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function fold(v) { return String(v == null ? '' : v).replace(/\s*[\r\n]+\s*/g, ' ').replace(/[ \t]+/g, ' ').trim(); }
  function hooks() { return window.PP_WEBHOOKS || {}; }
  function workerBase() { var pb = hooks().planBoard || ''; return pb.replace(/\/plan-board.*$/, ''); }   // HC-P-WD1-6
  function boardData() { return (window.IPP && IPP.board && typeof IPP.board.data === 'function') ? IPP.board.data() : null; }
  function reload() { return (window.IPP && IPP.board && IPP.board.load) ? IPP.board.load({ fresh: true }) : Promise.resolve(null); }
  function planLocked() { var b = boardData(); return !!(b && b.plan && b.plan.locked); }
  function grSlot() { var b = boardData(); return ((b && b.slots) || []).filter(function (s) { return s.blockLabel === GR || s.blockType === GR; })[0] || null; }
  function doneField() { var b = boardData(); return (b && b.blockFields && b.blockFields.greetingDone) || ''; }
  function basisField() { var b = boardData(); return (b && b.blockFields && b.blockFields.greetingBasis) || ''; }
  function nlId() { var seen = {}, out = []; Array.prototype.forEach.call(document.querySelectorAll('.newsletter-source [data-nl-id]'), function (el) { var id = (el.getAttribute('data-nl-id') || '').trim(); if (id && !seen[id]) { seen[id] = 1; out.push(id); } }); return out.length === 1 ? out[0] : ''; }
  function pubBoard() { var b = boardData(); return b && b.publish ? b.publish : null; }
  function pubRow() { var p = pubBoard(), nl = nlId(); if (!p || !nl) return null; for (var i = 0; i < (p.newsletters || []).length; i++) if (p.newsletters[i].id === nl) return p.newsletters[i]; return null; }   // HC-P-WD1-8
  function stdPreview() { var p = pubBoard(), t = p && p.title; return t && t.standardPreview ? fold(t.standardPreview) : ''; }   // v1.4.0
  function stdWhy() { var p = pubBoard(), t = p && p.title; return t && t.has && t.has.standardPreview === false ? 'TITLES-ADMIN has no Standard preview field yet (Plain text, slug standard-preview).' : 'This title has no Standard preview. Set it on the title\u2019s TITLES-ADMIN record (Standard preview).'; }
  function isStd(k) { var s = stdPreview(); return k === 'preview' && !!s && fold(val(k)) === s; }
  function variantNote() {                                                  // v1.4.0, HC-P-WD140-1
    var s = stdPreview(), m = /^(.*?[.!?])\s/.exec(s + ' '), open = m ? m[1] : s;
    return 'Write versions of this title\u2019s standard preview: \u201c' + s + '\u201d. Keep the opening \u201c' + open + '\u201d word for word. Change the rest so it fits this issue\u2019s date and season (a holiday, the weather the facts give, back to school, a town event season). Keep the same warm appeal about why a local reader should open it. Name no article, event, listing or business from the issue.';
  }
  function nlFieldSlug(k) { var p = pubBoard(); return p && p.fields ? (p.fields[k] || '') : ''; }
  function nlFieldMissing(k) { var p = pubBoard(); return !!(p && p.types && p.types[k] === null); }
  function canvas() { return document.querySelector('.ipp-view[data-view="' + VIEW + '"] .ipp-canvas'); }
  function page() { var c = canvas(); return c ? c.querySelector('[data-wd-page]') : null; }
  function field(k) { var p = page(); return p ? p.querySelector('[data-wd-field="' + k + '"]') : null; }
  function groupOf(k) { for (var g in GROUPS) if (GROUPS[g].indexOf(k) >= 0) return g; return ''; }
  function niceDate(v) { var sv = String(v || ''), m = sv.match(/^(\d{4}-\d\d-\d\d)(?:T00:00:00(?:\.000)?Z)?$/); var d = new Date(m ? m[1] + 'T12:00:00' : sv); return isNaN(d) ? sv : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }   // v1.0.1: a Webflow date at UTC midnight is a calendar day
  function when(iso) { var d = new Date(iso || ''); return isNaN(d) ? '' : d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function toast(t, kind, detail) { if (window.IxToast && IxToast.show) IxToast.show(t, kind, detail ? { detail: detail } : undefined); else console.warn('[ipp-words] ' + t + (detail ? ' \u00b7 ' + detail : '')); }
  function inRange(k, v) { var r = RANGE && RANGE[k]; if (!r) return false; var n = fold(v).length; return n >= r[0] && n <= r[1]; }   // v1.0.8: no ranges, nothing fits
  function rangeTxt(k) { var r = RANGE && RANGE[k]; if (!r) return '?'; return r[0] > 1 ? r[0] + '\u2013' + r[1] : '' + r[1]; }

  // ── state ───────────────────────────────────────────────────
  var W = { ring: {}, cpSeen: 0, keep: {}, draft: {}, ai: {}, seen: {}, marks: {}, marksFor: '', missing: {}, saving: '', keepRun: 0, aiBusy: false, doneBusy: false, doneMsg: '', note: '', noteKind: '', ctx: null, shared: null };   // v1.3.0: ai = the AI words a part holds; seen = Keep as is on a part that was not copied (shown, nothing to save)

  // ── v1.1.0 what a clone copied ─────────────────────────────
  var GR_TOK = { title: 'gr-title', supershort: 'gr-short', paragraph: 'gr-para' };   // HC-P-WD110-1
  function nlPendingNow() { var r = pubRow(); return r && r.values && Array.isArray(r.values.clonePending) ? r.values.clonePending : []; }
  function grPendingNow() { var gs = grSlot(); return gs && Array.isArray(gs.pending) ? gs.pending : []; }
  function copied(k) { return GR_TOK[k] ? grPendingNow().indexOf(GR_TOK[k]) >= 0 : nlPendingNow().indexOf(k) >= 0; }
  function hasDraft(k) { return Object.prototype.hasOwnProperty.call(W.draft, k); }
  function pinkKey(k) { return copied(k) && !W.keep[k] && !hasDraft(k); }
  function answered(k) { return copied(k) && (!!W.keep[k] || hasDraft(k)); }
  function pinkKeys() { return KEYS.filter(pinkKey); }
  var NO_GR = 'Needs a Greeting block. Add it on the Editorial Picker.';   // HC-P-WD132-1
  function grUsed() { var b = boardData(), g = b && b.greeting; return !(g && g.use === false); }   // v1.3.3
  function noGrText() { return grUsed() ? NO_GR : 'This title does not use a greeting.'; }   // HC-P-WD133-1
  function noGr(k) { return GR_KEYS.indexOf(k) >= 0 && !grSlot(); }        // v1.3.2: a greeting part with nowhere to save
  function dropNoGr() { GR_KEYS.forEach(function (k) { if (noGr(k)) { delete W.draft[k]; delete W.keep[k]; delete W.ai[k]; } }); }
  function cpSlug() { var p = pubBoard(); return (p && p.fields && p.fields.clonePending) || ''; }
  function approvalField() { var b = boardData(); return (b && b.adFields && b.adFields.approval) || ''; }

  // ── v1.2.0 — the Greeting row through ix-content POST /nl-blocks/batch ──
  var STALE_LINE = 'Changed elsewhere. Look it over, then Save again.';                         // HC-P-WD120-1 (S6 ruling 3 words, as HC-P-L62-5)
  var STALE_HEAD = 'Someone else changed this plan', STALE_DETAIL = 'We added their change and kept yours. Look over the card with the gold ring, then Save again.';
  var GR_BF = { title: 'greetingTitle', supershort: 'greetingSupershort', paragraph: 'greetingParagraph' };   // HC-P-WD120-2
  function contentUrl() { return String(hooks().content || '').replace(/\/+$/, ''); }
  function bfSlug(k) { var b = boardData(); return (b && b.blockFields && b.blockFields[k]) || ''; }
  function versionWhy() { var b = boardData(), v = b && b.meta && b.meta.versions; return (v && v.why) || 'the plan data carries no row versions (it needs ix-issue-data v1.0.176 or later with its D1 binding)'; }
  function normV(v) { if (v === false || v == null || v === '') return ''; if (Array.isArray(v)) return v.slice().sort().join(','); return String(v).trim(); }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the save cannot be signed. Nothing was sent.'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('You are not signed in (no Memberstack login on this page). Nothing was sent.'); return t; });
  }
  // One op, one batch. Resolves { status, body, res } (res = the op's result); rejects only when no answer came back.
  function sendOne(op, label) {
    var taId = ((boardData() || {}).plan || {}).titleAdminId || '';
    return memberToken().then(function (tok) {
      return fetch(contentUrl() + '/nl-blocks/batch', {
        method: 'POST', credentials: 'omit', ixLabel: label,
        headers: { 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json' },
        body: JSON.stringify({ taId: taId, ops: [op] })
      }).then(function (r) {
        return r.text().then(function (t) { var b = null; try { b = JSON.parse(t); } catch (e) { b = null; } b = b || {}; return { status: r.status, body: b, res: Array.isArray(b.results) ? (b.results[0] || null) : null }; });
      });
    });
  }
  // o = { words: {title, supershort, paragraph} | null, ans: [parts answered], done: true | false | undefined, label }
  // Resolves { ok:true } | { ok:false, stale:true } | { ok:false, lock:true, error } | { ok:false, why } ; rejects on a
  // fault before anything was sent, or when no answer came back (then the fresh read shows what landed).
  function grSave(o) {
    return reload().then(function () {
      var gs = grSlot(); if (!gs) throw new Error('this plan has no Greeting block');
      if (!contentUrl()) throw new Error('this page has no PP_WEBHOOKS.content address (ix-content). Nothing was sent.');
      if (!Number.isInteger(gs.version)) throw new Error('the Greeting block carries no version, so ix-content cannot check it: ' + versionWhy() + '. Reload the page and try again. Nothing was sent.');
      var fields = {}, checks = [], missing = [];
      if (o.words) {
        GR_KEYS.filter(function (k) { return Object.prototype.hasOwnProperty.call(o.words, k); }).forEach(function (k) { var s = bfSlug(GR_BF[k]); if (!s) missing.push('blockFields.' + GR_BF[k]); else { fields[s] = o.words[k]; checks.push([LABEL[k].toLowerCase(), s, o.words[k], true]); } });
        var basis = (gs.greeting && gs.greeting.basis) || null, now = basis ? basis.now : '';
        if (now && typeof now !== 'string') now = JSON.stringify(now);
        if (basisField() && now) { fields[basisField()] = now; checks.push(['the basis stamp', basisField(), now]); }
      }
      if (o.ans && o.ans.length) {
        var af = approvalField();
        if (!af) missing.push('adFields.approval');
        else {
          var gone = o.ans.map(function (k) { return GR_TOK[k]; }), pend = grPendingNow(), rest = pend.filter(function (t) { return gone.indexOf(t) < 0; });
          if (rest.length !== pend.length) { fields[af] = rest.join(','); checks.push(['the copy marks', af, rest.join(',')]); }
        }
      }
      if (o.done === true || o.done === false) { var df = doneField(); if (!df) missing.push('blockFields.greetingDone'); else { fields[df] = o.done; checks.push(['the done tick', df, o.done]); } }
      if (missing.length) throw new Error('the plan data does not name ' + missing.join(', ') + ' (ix-issue-data v1.0.181 or later). Nothing was sent.');
      if (!Object.keys(fields).length) return { ok: true, nothing: true };
      return sendOne({ op: 'update', id: gs.id, version: gs.version, fields: fields }, o.label || 'Words save').then(function (a) {
        var b = a.body, res = a.res;
        if (res && res.stale) return { ok: false, stale: true };
        if (b.released || b.hold || b.issueSent) return { ok: false, lock: true, error: (typeof b.error === 'string' && b.error.trim()) || 'This issue cannot be changed.' };
        if (!(a.status === 200 || a.status === 207) || !res || res.error || !res.ok || !res.row) {
          var why = (res && res.error) || (typeof b.error === 'string' && b.error.trim()) || ('ix-content answered HTTP ' + a.status);
          return { ok: false, why: why };
        }
        var fd = res.row.fields || {}, bad = '';
        checks.forEach(function (ck) { if (bad) return; var got = fd[ck[1]]; if (ck[3] ? fold(got) !== fold(ck[2]) : normV(got) !== normV(ck[2])) bad = 'did not store ' + ck[0]; });
        return bad ? { ok: false, why: 'the Greeting block ' + bad } : { ok: true };
      }, function (e) {
        throw new Error('ix-content gave no answer (' + ((e && e.message) || 'the request failed') + '). Reload to see what landed');
      });
    }).then(function (r) {
      if (r && r.nothing) return r;
      return reload().then(function () { return r; }, function () { return r; });   // repaint only; the echo has judged
    });
  }
  function saved() {
    var g = (grSlot() || {}).greeting || {}, r = pubRow(), v = (r && r.values) || {}, o = {};
    GR_KEYS.forEach(function (k) { o[k] = fold(g[k]); });
    NL_KEYS.forEach(function (k) { o[k] = fold(v[k]); });
    return o;
  }
  function val(k) { return Object.prototype.hasOwnProperty.call(W.draft, k) ? W.draft[k] : saved()[k]; }
  function dirty(g) { return Object.keys(W.draft).filter(function (k) { return !g || groupOf(k) === g; }); }
  function pick(o, ks) { var r = {}; ks.forEach(function (k) { r[k] = o[k]; }); return r; }   // v1.2.1
  function writtenKeys() { var s = saved(); return KEYS.filter(function (k) { return !!s[k]; }); }

  // the facts every paint reads
  var NL_FAIL = 'Couldn\u2019t load this issue\u2019s newsletter. Reload the page (Cmd+R).', NL_FAIL_PART = 'Couldn\u2019t load. Reload the page.', NL_FAIL_STATE = 'Couldn\u2019t load';   // v1.2.2, HC-P-WD122-1
  function nlFailNow() { return !!boardData() && !!nlId() && !pubRow(); }   // v1.2.2: the page names a NEWSLETTER the board did not bring
  function nlKey(k) { return GROUPS.inbox.indexOf(k) >= 0 || GROUPS.end.indexOf(k) >= 0; }   // v1.2.2: the parts kept on the NEWSLETTER
  function facts() {
    var hasRanges = syncRanges(), nlFail = nlFailNow();                                           // v1.0.8
    var gs = grSlot(), flag = gs ? gs.greetingDone : null, basis = (gs && gs.greeting && gs.greeting.basis) || null;
    var written = writtenKeys(), empty = written.length === 0;
    var isStale = !!(basis && basis.stale) && !empty;
    var sv = saved(), problems = [];                                      // v1.0.2: what Compile would call red
    if (!hasRanges) problems.push({ key: 'subject', text: NO_RANGES });   // v1.0.8: one line, on the inbox card
    KEYS.forEach(function (k) { var v = sv[k]; if (!hasRanges) return; if (nlFail && nlKey(k)) return; if (!v) problems.push({ key: k, text: LABEL[k].toLowerCase() + ' missing' }); else if (!inRange(k, v)) problems.push({ key: k, text: LABEL[k].toLowerCase() + ' is ' + v.length + ' characters, needs ' + rangeTxt(k).replace('\u2013', ' to ') }); });
    return { gs: gs, flag: flag, basis: basis, written: written, empty: empty, stale: isStale, changes: (basis && basis.changes) || [], problems: problems,
      done: flag === true && !isStale, noField: !!gs && flag === null, noBasis: !!gs && !(basis && basis.hasField), locked: planLocked(), nl: !!pubRow(), nlFail: nlFail, ranges: hasRanges };   // ranges v1.0.8
  }

  // ── the done tick (v1.2.0: one update op on the GR row's greeting-done, through ix-content) ──
  function flagSave(on) {
    if (!grSlot()) return Promise.reject(new Error('this plan has no Greeting block'));
    return grSave({ done: !!on, label: on ? 'Words · mark done' : 'Words · undo done' });
  }
  function unsavedElsewhere() {
    var L = window.IPP && IPP.layout, P = window.IPP && IPP.picker, out = [];
    try { if (L && L.pending && L.pending().length) out.push('Layout has unsaved changes.'); } catch (e) {}
    try { if (P && P.pending) { var p = P.pending(), c = (p.adds || []).length + Object.keys(p.fills || {}).length + Object.keys(p.clears || {}).length + Object.keys(p.removes || {}).length + Object.keys(p.links || {}).length + Object.keys(p.holds || {}).length + Object.keys(p.lists || {}).length; if (c) out.push('The Editorial Picker has unsaved changes.'); } } catch (e) {}   // v1.0.6: lists too (ipp-picker v1.44)
    return out.join(' ');
  }
  function tick(on) {
    var f = facts();
    if (W.doneBusy || W.saving || W.aiBusy) return;
    if (f.locked) { toast('This plan is locked', 'info', 'The words cannot change.'); return; }
    var elsewhere = unsavedElsewhere(); if (elsewhere && on) { W.doneMsg = elsewhere + ' Save or cancel them first.'; paint(); return; }
    if (f.stale && on) { W.doneMsg = 'Keep the words or write them again; that marks the newsletter done again.'; paint(); return; }
    W.doneBusy = true; W.doneMsg = on ? 'Marking it done\u2026' : 'Undoing\u2026'; paint();
    flagSave(on).then(function (res) {
      W.doneBusy = false; W.doneMsg = '';
      if (res && res.ok) { toast(on ? 'Newsletter marked done' : 'Done tick removed', 'ok', on ? 'The words can be written now.' : 'Write the words when the newsletter is done.'); paint(true); return; }   // v1.2.0: judged from the echoed row
      if (res && res.stale) { toast(STALE_HEAD, 'err', 'We added their change. Look it over, then tick again.'); W.doneMsg = STALE_LINE; paint(true); return; }
      if (res && res.lock) { toast('Not saved', 'err', res.error + (/Nothing was sent/.test(res.error) ? '' : ' Nothing was sent.')); paint(true); return; }
      W.doneMsg = 'The tick did not save: ' + ((res && res.why) || 'no result came back') + '.'; paint();
    }).catch(function (e) { W.doneBusy = false; W.doneMsg = 'The tick did not save: ' + ((e && e.message) || e) + '.'; paint(); });
  }

  // ── the issue digest and the prompt ────────────────────────
  function fetchContext() {
    var b = boardData(), planId = b && b.plan && b.plan.id, base = workerBase();
    if (!planId) return Promise.reject(new Error('the plan has not been read yet'));
    if (!base) return Promise.reject(new Error('this page has no PP_WEBHOOKS.planBoard address, so the issue digest cannot be read'));
    return fetch(base + '/greeting-context?planId=' + encodeURIComponent(planId), { method: 'GET', credentials: 'omit' }).then(function (r) {
      return r.text().then(function (t) {
        var o = null; try { o = JSON.parse(t); } catch (e) {}
        if (!r.ok || !o || o.ok !== true) throw new Error((o && o.error) || ('the Data Worker answered HTTP ' + r.status + ' to /greeting-context (v1.0.68 needed)'));
        return o;
      });
    });
  }
  function midWindow(n) { return n >= MID_FROM + 1 ? [MID_FROM, Math.min(6, n)] : [Math.max(2, Math.ceil(n / 2) + 1), n]; }   // HC-P-WD1-7: positions 4 to 6, else the back half
  function digestText(ctx) {
    var out = [], n = ctx.articles.length, mw = midWindow(n);
    out.push('Articles in this issue, in page order (position 1 is the feature; the middle of the page is ' + (n > 1 ? 'positions ' + mw[0] + ' to ' + mw[1] : 'position 1') + '):');
    if (!n) out.push('- none');
    ctx.articles.forEach(function (a, i) {
      out.push('');
      out.push((i + 1) + '. ' + (a.title || 'Untitled') + (a.subTitle ? ' \u2014 ' + a.subTitle : '') + (a.section ? ' [' + a.section + ']' : '') + (i === 0 ? ' (the feature)' : (i + 1 >= mw[0] && i + 1 <= mw[1]) ? ' (middle of the page)' : ''));
      if (a.writer) out.push('   By: ' + a.writer);
      if (a.banner) out.push('   Flag: ' + a.banner);
      if (a.summary) out.push('   Summary: ' + a.summary);
      if (a.body) out.push('   Story: ' + a.body.replace(/\n+/g, ' '));
    });
    out.push(''); out.push('Events in this issue:');
    if (!ctx.events.length) out.push('- none');
    ctx.events.forEach(function (e) {
      out.push('- ' + (e.name || 'Untitled') + [e.when, e.time, e.venue].filter(Boolean).map(function (x) { return ' (' + x + ')'; }).join('') + (e.description ? ': ' + e.description.replace(/\n+/g, ' ') : ''));
    });
    if (ctx.finds && ctx.finds.length) {
      out.push(''); out.push('The Find (a paid listing in this issue):');
      ctx.finds.forEach(function (f) { out.push('- ' + (f.title || 'Untitled') + (f.text ? ': ' + f.text.replace(/\n+/g, ' ') : '')); });
    }
    return out.join('\n');
  }
  function changesText(changes) {
    return (changes || []).map(function (c) {
      var w = c.what === 'find' ? 'The Find' : c.what;
      if (c.kind === 'moved') return c.name + ' moved from position ' + c.from + ' to ' + c.to;
      if (c.kind === 'added') return w + ' added: ' + c.name + (c.to ? ' (position ' + c.to + ')' : '');
      if (c.kind === 'removed') return w + ' removed: ' + c.name;
      return c.name + (c.what === 'find' ? ' (The Find)' : c.what === 'event' ? ' (event)' : '') + ' was edited';
    });
  }
  function sharedPrompt(ctx, f, only) {                                   // only: the keys being written (v1.0.3), else all six
    var b = boardData(), plan = (b && b.plan) || {}, name = ctx.plan.titleName || plan.titleName || 'the newsletter';
    var r = pubRow(), sendAt = r && r.values ? r.values.sendAt : '';
    var cur = saved(), have = KEYS.filter(function (k) { return cur[k] && (!only || only.indexOf(k) < 0); }), redo = KEYS.filter(function (k) { return cur[k] && only && only.indexOf(k) >= 0; });
    return 'Write the words that carry a reader into this issue of a local community newsletter: the subject line and preview text in the inbox, the title, short greeting and paragraph at the top, and the closing at the end.\n\n' +
      'Newsletter: ' + name + '\n' +
      ((ctx.plan.date || plan.date) ? 'Issue date: ' + niceDate(ctx.plan.date || plan.date) + '\n' : '') +
      (sendAt ? 'Email goes out: ' + niceDate(sendAt) + '\n' : '') +
      'Today: ' + niceDate(new Date().toISOString()) + '\n' +
      '\n' + digestText(ctx) +
      (f && f.stale && f.changes.length ? '\n\nSince the words were last written the issue changed: ' + changesText(f.changes).join('; ') + '. The new words must fit the issue as it stands now.' : '') +
      (have.length ? (only ? '\n\nThese parts are already written and stay as they are; the parts you write must not lead with the items they lead with: ' : '\n\nThe current words, for reference (write new ones, do not repeat them): ') + have.map(function (k) { return LABEL[k] + ': \u201c' + cur[k] + '\u201d'; }).join(' ') : '') +
      (redo.length ? '\n\nBeing rewritten (do not repeat): ' + redo.map(function (k) { return LABEL[k] + ': \u201c' + cur[k] + '\u201d'; }).join(' ') : '') +
      '\n\nRules:\n' + HOUSE_RULES.map(function (r) { return '- ' + r; }).join('\n') + '\n';
  }
  function gate(f) {                                                        // '' when the session may open
    if (f.locked) return 'This plan is locked.';
    if (!f.ranges) return NO_RANGES + '.';                                  // v1.0.8
    if (!f.gs) return 'This plan has no Greeting block.';
    if (f.nlFail) return NL_FAIL;                                          // v1.2.2
    if (!f.nl) return 'This plan has no newsletter linked, so the subject, preview and closing have nowhere to save.';
    if (!hooks().anthropicProxy) return 'AI writing is not set up on this page (PP_WEBHOOKS.anthropicProxy).';
    if (!f.done && !f.stale && !f.noField) return 'Mark the newsletter done first.';
    return '';
  }

  // which item each part leads with (the first named item in its text); session-only
  var SKIP_WORDS = ['with', 'from', 'that', 'this', 'your', 'their', 'meet', 'week'];   // v1.0.6, HC-P-WD1-9: plain words that never key a lead

  // v1.1.7: which issue items two texts both name (ix-ai's shared()). An item is known by its distinctive words: significant
  // words of its own name that no other item in this issue uses (singular and possessive folded). Session-only.
  function sharedItems(ctx) {
    var b = boardData(), plan = (b && b.plan) || {};
    var stem = function (w) { w = w.replace(/'s$/, '').replace(/'$/, ''); return w.length > 4 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; };
    var words = function (t) { return String(t || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).map(stem).filter(Boolean); };
    var skip = {}; SKIP_WORDS.concat(words((ctx.plan && ctx.plan.titleName) || plan.titleName || '')).forEach(function (w) { skip[stem(w)] = 1; });
    var items = [];
    (ctx.articles || []).forEach(function (a) { items.push({ name: a.title || 'an article', text: [a.title, a.subTitle].join(' ') }); });
    (ctx.events || []).forEach(function (e) { items.push({ name: e.name || 'an event', text: e.name }); });
    (ctx.finds || []).forEach(function (f) { items.push({ name: f.title || 'The Find', text: f.title }); });
    var uses = {};
    items.forEach(function (it) { var seen = {}; it.keys = words(it.text).filter(function (w) { return w.length > 3 && !skip[w]; }).filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; }); it.keys.forEach(function (w) { uses[w] = (uses[w] || 0) + 1; }); });
    items.forEach(function (it) { it.keys = it.keys.filter(function (w) { return uses[w] === 1; }); });
    var named = function (t) { var set = {}; words(t).forEach(function (w) { set[w] = 1; }); return items.filter(function (it) { return it.keys.some(function (w) { return set[w]; }); }); };
    return function (a, b) { var A = named(a); if (!A.length) return []; var B = named(b); return A.filter(function (it) { return B.indexOf(it) >= 0; }).map(function (it) { return it.name; }); };
  }

  // ── saves ───────────────────────────────────────────────────
  // NEWSLETTER: Scenario 124 op nlmeta, as Send Setup saves; read back the values
  function saveNl(keys, sent, ans) {                                     // v1.1.0: keys = the parts that changed; ans = the copied parts answered
    ans = ans || [];
    if (!contentUrl() && !String(hooks().blockWriter || '')) return Promise.reject(new Error('this page names neither ix-content (PP_WEBHOOKS.content) nor Scenario 124 (PP_WEBHOOKS.blockWriter)'));   // v1.2.4
    if (ans.length && !cpSlug()) return Promise.reject(new Error('the plan data does not name the clone-pending field (publish.fields.clonePending, Data Worker v1.0.133)'));
    return (ans.length ? reload() : Promise.resolve()).then(function () {   // v1.1.0: the keys as they are now
    var row = pubRow();
    if (!row) throw new Error('the plan data has no newsletter for this plan');
    var fd = {}, missing = keys.filter(function (k) { return !nlFieldSlug(k) || nlFieldMissing(k); });
    if (missing.length) throw new Error('NEWSLETTER has no field for ' + missing.map(function (k) { return LABEL[k].toLowerCase(); }).join(', ') + ' (the Worker names ' + missing.map(nlFieldSlug).join(', ') + ')');
    keys.forEach(function (k) { fd[nlFieldSlug(k)] = sent[k]; });
    if (ans.length) { var rest = nlPendingNow().filter(function (t) { return ans.indexOf(t) < 0; }); fd[cpSlug()] = rest.length ? rest.join(',') : null; }
    if (!Object.keys(fd).length) return { ok: true };
    var batchId = 'wdn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    var ops = [{ id: row.id, body: JSON.stringify({ fieldData: fd }) }];
    return nlWrite('nlmeta', ops, batchId, 'Words save').then(function (b) {   // v1.2.4: ix-content, else 124
      if (b && b.op && b.op !== 'nlmeta') throw new Error('The NEWSLETTER writer does not know op nlmeta');
      var res = (b && b.results && b.results[0]) || null;
      if (!res || res.ok !== true || !res.id) throw new Error((res && (res.error || res.err)) || 'Webflow refused the write');
      if (res.warning) { try { console.warn('[ipp-words] ' + res.warning); } catch (x) {} }
    }).then(function () {
      var tries = 0;
      var check = function () {
        tries++;
        return new Promise(function (r) { setTimeout(r, GAP_MS); }).then(reload).then(function () {
          var s = saved(), still = ans.filter(function (k) { return nlPendingNow().indexOf(k) >= 0; }), same = keys.every(function (k) { return s[k] === sent[k]; }) && !still.length;   // v1.1.0 the keys too; v1.1.5 what the plan still lists
          if (same) return { ok: true };
          if (tries < TRIES) return check();
          return { ok: false, still: still.map(function (k) { return LABEL[k].toLowerCase(); }) };
        });
      };
      return check();
    });
    });
  }
  // v1.2.4 — one NEWSLETTER write: ix-content POST /newsletter/write when the page names ix-content, else Scenario 124.
  // Resolves the reply body ({ batchId, op, results }); rejects with the writer's own sentence on a refusal.
  function nlWrite(op, ops, batchId, label) {
    var cx = contentUrl();
    if (cx) {
      try { console.info('[ipp-words] NEWSLETTER ' + op + ' → ix-content /newsletter/write'); } catch (x) {}
      var taId = ((boardData() || {}).plan || {}).titleAdminId || '';
      return memberToken().then(function (tok) {
        return fetch(cx + '/newsletter/write', {
          method: 'POST', credentials: 'omit', ixLabel: label,
          headers: { 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json' },
          body: JSON.stringify({ taId: taId, op: op, batchId: batchId, ops: ops })
        });
      }).then(function (r) {
        return r.text().then(function (t) {
          var b = null; try { b = JSON.parse(t); } catch (x) { b = null; }
          if (!r.ok) throw new Error((b && typeof b.error === 'string' && b.error.trim()) || ('ix-content answered HTTP ' + r.status + ' to op ' + op));
          if (!b) throw new Error('ix-content sent a reply that is not JSON (op ' + op + ')');
          return b;
        });
      });
    }
    var url = String(hooks().blockWriter || '');
    if (!url) return Promise.reject(new Error('this page names neither ix-content (PP_WEBHOOKS.content) nor Scenario 124 (PP_WEBHOOKS.blockWriter)'));
    try { console.info('[ipp-words] NEWSLETTER ' + op + ' → Scenario 124'); } catch (x) {}
    var u = url + (url.indexOf('?') < 0 ? '?' : '&') + 'op=' + op + '&batchId=' + encodeURIComponent(batchId) + '&batch=' + encodeURIComponent(JSON.stringify({ ops: ops }));
    return fetch(u, { method: 'GET', credentials: 'omit' }).then(function (r) {
      return r.text().then(function (t) {
        if (!r.ok) throw new Error('Scenario 124 answered HTTP ' + r.status + ' to op ' + op);
        var b; try { b = JSON.parse(t); } catch (x) { throw new Error('Scenario 124 sent a reply that is not JSON (op ' + op + ')'); }
        return b;
      });
    });
  }
  // ── v1.3.0 · the AI studio on one part, or on all six ──────
  function studioCfg() {
    if (!window.IxAIStudio || typeof IxAIStudio.config !== 'function') return Promise.reject(new Error('the AI studio (ix-ai-studio v1.0.4) is not on this page'));
    return IxAIStudio.config().then(function (c) { var f = c && c.fields && c.fields.newsletter; if (!f || !KEYS.every(function (k) { return f[k] && f[k].job; })) throw new Error('config/ai-studio.json has no fields.newsletter for the six parts'); return f; });
  }
  function taId() { return ((boardData() || {}).plan || {}).titleAdminId || ''; }
  function pubId() { var p = ((boardData() || {}).plan || {}); return /^[0-9a-f]{24}$/.test(p.publisherId || '') ? p.publisherId : ''; }   // v1.3.1
  function pubName() { return ((boardData() || {}).plan || {}).publisherName || ''; }
  function standingOf(id) {
    if (!id || !IxAIStudio.standing) return Promise.resolve({});
    return IxAIStudio.standing.load(id, 'newsletter').catch(function (e) { try { console.warn('[ipp-words] standing instructions not read: ' + ((e && e.message) || e)); } catch (x) {} return {}; });
  }
  function standingLoad() {                                                  // v1.3.1: the title's own, then the publisher's
    return Promise.all([standingOf(taId()), standingOf(pubId())]).then(function (r) { return { title: r[0], pub: r[1] }; });
  }
  function jobOf(cf, k) { return String(cf[k].job).replace('{mid}', MID_FROM + ' to 6'); }
  function fieldSpec(k, cf, stand) {
    var r = (RANGE && RANGE[k]) || [0, 0], st = stand && stand[k] != null ? stand[k] : cf[k].standing;
    return { key: k, label: LABEL[k], min: r[0] > 1 ? r[0] : 0, max: r[1], count: WD_COUNT[k], tones: WD_TONES[k] || null, value: val(k),
      prompt: jobOf(cf, k) + (st ? ' Standing instruction for this title (follow it unless the editor asks otherwise): ' + st : ''), apart: WD_APART[k] || null };
  }
  function openStudio(keys, start, firstNote, firstLine) {   // firstLine v1.4.0
    var f = facts();
    if (W.aiBusy || W.saving || W.doneBusy) return;
    var g = gate(f); if (g) { toast('Not ready to write', 'info', g); return; }
    if (!window.IxAIStudio || typeof IxAIStudio.open !== 'function') { toast('The AI studio is not on this page', 'err', 'ix-ai-studio-v1.0.4.js is missing from the body.'); return; }
    if (!window.IxAI || typeof IxAI.write !== 'function') { toast('The AI engine is not on this page', 'err', 'ix-ai-v1.5.0.js is missing from the body.'); return; }
    W.aiBusy = true; note('Reading the issue…', ''); paint();
    Promise.all([fetchContext(), studioCfg(), standingLoad()]).then(function (r) {
      var ctx = r[0], cf = r[1], stand = r[2].title, pstand = r[2].pub, t = taId(), pid = pubId(), pname = pubName(), b = boardData(), plan = (b && b.plan) || {};
      if (!ctx.articles.length && !ctx.events.length) throw new Error('the issue has no articles or events yet; the words are written from them');
      W.ctx = ctx; W.shared = sharedItems(ctx); W.aiBusy = false; note('', ''); paint();
      var pages = keys.map(function (k) {
        var plat = cf[k].standing || '', hasP = Object.prototype.hasOwnProperty.call(pstand, k), dflt = hasP ? pstand[k] : plat, dFrom = hasP ? 'publisher' : 'platform';
        var has = Object.prototype.hasOwnProperty.call(stand, k), rg = RANGE[k];
        return { field: { key: k, label: LABEL[k], short: cf[k].short || LABEL[k], min: rg[0] > 1 ? rg[0] : 0, max: rg[1], value: fold(val(k)), long: k === 'paragraph', hint: WHERE[k] },
          current: { text: fold(val(k)), pill: pillOf(k) },
          standing: { text: has ? stand[k] : dflt, isDefault: !has, defaultText: dflt, defaultFrom: dFrom, from: has ? 'title' : dFrom,
            save: function (text) { return IxAIStudio.standing.save(t, 'newsletter', k, text).then(function () { if (text) stand[k] = text; else delete stand[k]; var d2 = Object.prototype.hasOwnProperty.call(pstand, k) ? pstand[k] : plat; return { text: text || d2, isDefault: !text }; }); },
            publisher: pid ? { name: pname || 'publisher', text: hasP ? pstand[k] : '', platformText: plat,
              save: function (text) { return IxAIStudio.standing.save(pid, 'newsletter', k, text).then(function () { if (text) pstand[k] = text; else delete pstand[k]; }); } } : null } };
      });
      return IxAIStudio.open({
        pages: pages, start: Math.max(0, keys.indexOf(start)), setName: 'Write all six', titleName: ctx.plan.titleName || plan.titleName || '',
        context: [ctx.plan.titleName, ctx.plan.date ? niceDate(ctx.plan.date) + ' issue' : ''].filter(Boolean).join(' · '),
        firstNote: firstNote || '', firstLine: firstLine || 'First try, from the issue', setLine: 'First try, written with the other parts as one set',
        engine: {
          fields: function (st) { var s2 = {}; KEYS.forEach(function (k) { s2[k] = st && st[k] != null ? st[k] : (Object.prototype.hasOwnProperty.call(stand, k) ? stand[k] : Object.prototype.hasOwnProperty.call(pstand, k) ? pstand[k] : null); }); return KEYS.map(function (k) { return fieldSpec(k, cf, s2); }); },
          prompt: function (ks) { return sharedPrompt(ctx, facts(), ks && ks.length < KEYS.length ? ks : null); },
          shared: W.shared,
          values: function (ans) { var o = {}; KEYS.forEach(function (k) { o[k] = ans[k] && ans[k].text != null ? ans[k].text : fold(val(k)); }); return o; }
        }
      });
    }).then(function (out) {
      W.aiBusy = false;
      if (!out || !out.answers) { paint(); return; }
      Object.keys(out.answers).forEach(function (k) {
        var a = out.answers[k]; if (KEYS.indexOf(k) < 0 || !a) return;
        if (a.keep) { if (!hasDraft(k)) { if (copied(k)) W.keep[k] = true; else W.seen[k] = true; } }   // keeps what the row shows now, an unsaved change included
        else if (a.text != null) { set(k, a.text); delete W.keep[k]; delete W.seen[k]; if (hasDraft(k)) W.ai[k] = fold(a.text); }
      });
      paint(true);
    }).catch(function (e) { W.aiBusy = false; note('The AI studio did not open: ' + ((e && e.message) || e) + '.', 'err'); paint(); });
  }

  // ── v1.3.0 · the state of each part ────────────────────────
  var PILL = { copied: 'Copied', kept: '✓ Kept', changed: 'Changed', empty: 'Empty', over: 'Over', short: 'Short', lost: 'Couldn’t load', noRange: 'No range' };   // HC-P-WDR-1
  function isAi(k) { return hasDraft(k) && !!W.ai[k] && W.ai[k] === fold(val(k)); }
  function fitOf(k, v) { var r = RANGE && RANGE[k], n = fold(v).length; if (!r) return ''; return n > r[1] ? 'over' : n && n < r[0] ? 'short' : ''; }
  function pillOf(k) {
    var f = facts(), v = fold(val(k));
    if (f.nlFail && nlKey(k)) return { label: PILL.lost, tone: 'bad', key: 'lost' };
    if (!f.ranges) return { label: PILL.noRange, tone: 'bad', key: 'norange' };
    if (pinkKey(k)) return { label: PILL.copied, tone: 'copied', key: 'copied' };
    if (W.keep[k] && copied(k)) return { label: PILL.kept, tone: 'ok', key: 'kept' };
    if (hasDraft(k)) { if (!v) return { label: PILL.empty, tone: 'quiet', key: 'empty' }; var ft = fitOf(k, v); if (ft) return { label: PILL[ft], tone: 'bad', key: ft }; return { label: PILL.changed, tone: 'changed', key: 'changed' }; }
    if (W.seen[k]) return { label: PILL.kept, tone: 'ok', key: 'seen' };
    if (!v) return { label: PILL.empty, tone: 'quiet', key: 'empty' };
    var ft2 = fitOf(k, v); if (ft2) return { label: PILL[ft2], tone: 'bad', key: ft2 };
    return null;
  }
  function clashOf(k) {                                                     // the kept-apart check (subject and preview), on the later part
    if (!W.shared || !WD_APART[k]) return null;
    for (var i = 0; i < WD_APART[k].length; i++) {
      var o = WD_APART[k][i]; if (KEYS.indexOf(o) > KEYS.indexOf(k)) continue;
      var a = fold(val(k)), b = fold(val(o)); if (!a || !b) continue;
      var names = []; try { names = W.shared(a, b) || []; } catch (e) { names = []; }
      if (names.length) return { other: o, names: names };
    }
    return null;
  }
  function note(t, kind) { W.note = t || ''; W.noteKind = kind || ''; }
  function marksLoad() {
    var nl = nlId(); if (!nl || W.marksFor === nl || !window.IxAIStudio || !IxAIStudio.marks) return;
    W.marksFor = nl;
    IxAIStudio.marks.load(nl).then(function (o) { var m = {}; KEYS.forEach(function (k) { if (o && o['wd_' + k]) m[k] = o['wd_' + k]; }); W.marks = m; paint(); }, function () {});   // HC-P-WDR-3
  }
  function markedAi(k) { var h = W.marks[k], v = saved()[k]; return !!h && !!v && !hasDraft(k) && window.IxAIStudio && IxAIStudio.hash && IxAIStudio.hash(v) === h; }
  function marksSave(aiKeys, handKeys) {                                   // best-effort: the ✦ AI mark after Save
    var nl = nlId(); if (!nl || !window.IxAIStudio || !IxAIStudio.marks || (!aiKeys.length && !handKeys.length)) return;
    var set = aiKeys.map(function (k) { return { field: 'wd_' + k, hash: IxAIStudio.hash(saved()[k] || '') }; });
    var clear = handKeys.map(function (k) { return 'wd_' + k; });
    aiKeys.forEach(function (k) { W.marks[k] = set.filter(function (x) { return x.field === 'wd_' + k; })[0].hash; });
    handKeys.forEach(function (k) { delete W.marks[k]; });
    IxAIStudio.marks.save(nl, taId(), set, clear).catch(function (e) { try { console.warn('[ipp-words] the AI marks were not saved: ' + ((e && e.message) || e)); } catch (x) {} });
  }

  // ── the boxes ───────────────────────────────────────────────
  function set(k, v) { if (noGr(k)) return; v = fold(v); if (v === saved()[k]) delete W.draft[k]; else W.draft[k] = v; delete W.missing[k]; }
  function input(el) {
    var k = el.getAttribute('data-wd-field');
    if (/[\r\n]/.test(el.value)) { var at = el.selectionStart; el.value = el.value.replace(/\r\n|[\r\n]/g, ' '); try { el.setSelectionRange(at, at); } catch (e) {} }
    set(k, el.value); delete W.seen[k]; if (!copied(k)) delete W.keep[k]; else if (hasDraft(k)) delete W.keep[k];
    grow(el); paint();
  }
  function grow(t) { if (!t || t.tagName !== 'TEXTAREA') return; t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }
  function keepPart(k) { if (planLocked() || !copied(k)) return; delete W.draft[k]; delete W.ai[k]; W.keep[k] = true; paint(true); }
  function cancelPart(k) { delete W.draft[k]; delete W.keep[k]; delete W.ai[k]; delete W.seen[k]; delete W.missing[k]; paint(true); }
  function cancelAll() { W.draft = {}; W.keep = {}; W.ai = {}; W.seen = {}; W.missing = {}; W.ring = {}; note('', ''); paint(true); }
  function keepAll() { if (planLocked() || W.saving) return; pinkKeys().forEach(function (k) { W.keep[k] = true; }); paint(true); }   // the header's action (stage only)
  function pendingKeys() { return KEYS.filter(function (k) { return hasDraft(k) || (W.keep[k] && copied(k)); }); }
  function jump(k) { var fe = field(k); if (!fe) return; try { fe.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} fe.focus({ preventScroll: true }); }

  // ── saves: one Save for every part waiting ──────────────────
  // o.keepRun = how many copied parts Keep all as written answered; o.thenTick = tick the newsletter done after
  function saveParts(o) {
    o = o || {};
    if (W.saving || W.aiBusy || W.doneBusy) return Promise.resolve(false);
    var f = facts();
    if (f.locked) { toast('This plan is locked', 'info', 'The words cannot change.'); return Promise.resolve(false); }
    if (!f.gs) dropNoGr();   // v1.3.2: the greeting parts have nowhere to go; the rest still saves
    var d = dirty(), bad = d.filter(function (k) { return !inRange(k, val(k)); });
    W.missing = {};
    if (bad.length) {
      bad.forEach(function (k) { W.missing[k] = true; });
      note('Not saved: ' + bad.map(function (k) { return LABEL[k].toLowerCase() + ' needs ' + rangeTxt(k).replace('–', ' to ') + ' characters' + (fold(val(k)) ? ' (now ' + fold(val(k)).length + ')' : ''); }).join('; ') + '.', 'err');
      paint(); jump(bad[0]); return Promise.resolve(false);
    }
    var nlCh = d.filter(nlKey), grCh = d.filter(function (k) { return GR_KEYS.indexOf(k) >= 0; });
    var nlAns = NL_KEYS.filter(answered), grAns = GR_KEYS.filter(answered), stamp = !!f.stale;
    if (!nlCh.length && !grCh.length && !nlAns.length && !grAns.length && !stamp) return Promise.resolve(false);
    if ((nlCh.length || nlAns.length) && !f.nl) { note(f.nlFail ? NL_FAIL : 'This plan has no newsletter linked, so the subject, preview and closing have nowhere to save.', 'err'); paint(); return Promise.resolve(false); }
    var sent = {}; KEYS.forEach(function (k) { sent[k] = fold(val(k)); });
    var aiKeys = d.filter(isAi), handKeys = d.filter(function (k) { return !isAi(k); });
    W.saving = 'all'; W.keepRun = o.keepRun || 0; note(o.keepRun ? 'Keeping ' + plural(o.keepRun, 'part') + ' as written, then reading back…' : 'Saving, then reading back…', ''); paint();
    var nlStep = (nlCh.length || nlAns.length) ? saveNl(nlCh, sent, nlAns) : Promise.resolve({ ok: true });
    return nlStep.then(function (r1) {
      if (!r1 || !r1.ok) return { stop: 'nl', r: r1 };
      nlCh.concat(nlAns).forEach(function (k) { delete W.draft[k]; delete W.keep[k]; });
      if (!grCh.length && !grAns.length && !stamp) return { ok: true };
      var words = null, sv = saved();
      if (grCh.length || stamp) { words = {}; GR_KEYS.forEach(function (k) { if (grCh.indexOf(k) >= 0) words[k] = sent[k]; else if (stamp) words[k] = sv[k]; }); }
      return grSave({ words: words, ans: grAns, label: o.keepRun ? 'Words · keep as written' : 'Words · save' }).then(function (r2) {
        if (r2 && r2.ok) { grCh.concat(grAns).forEach(function (k) { delete W.draft[k]; delete W.keep[k]; }); return { ok: true }; }
        return { stop: 'gr', r: r2 };
      });
    }).then(function (res) {
      W.saving = ''; W.keepRun = 0;
      var savedKeys = d.filter(function (k) { return !hasDraft(k); });
      marksSave(aiKeys.filter(function (k) { return savedKeys.indexOf(k) >= 0; }), handKeys.filter(function (k) { return savedKeys.indexOf(k) >= 0; }));
      savedKeys.forEach(function (k) { delete W.ai[k]; });
      if (res.ok) {
        W.ring = {}; W.seen = {}; note('', '');
        toast(o.keepRun ? 'Kept as written' : 'Words saved', 'ok', o.keepRun ? 'Every copied part is answered.' : 'Read back from the plan.');
        var f2 = facts();
        if (o.thenTick && !f2.done && !f2.noField && !f2.stale && f2.gs) tick(true); else paint(true);
        return true;
      }
      var r = res.r || {};
      if (res.stop === 'nl') note((r.still && r.still.length ? 'The words were sent, but the plan still lists ' + r.still.join(', ') + ' as copied' : 'The words were sent, but the plan does not show them yet') + '. Your words are kept here; press Save again in a minute.', 'unverified');
      else if (r.stale) { W.ring.top = true; note(STALE_LINE, 'err'); toast(STALE_HEAD, 'err', STALE_DETAIL.replace('the card with the gold ring', 'the greeting rows')); }
      else if (r.lock) { note(r.error, 'err'); toast('Not saved', 'err', r.error + (/Nothing was sent/.test(r.error) ? '' : ' Nothing was sent.')); }
      else note('Not saved: ' + (r.why || 'no result came back') + '. Your words are kept here.', 'err');
      paint(true); return false;
    }).catch(function (e) { W.saving = ''; W.keepRun = 0; note('The words did not send: ' + ((e && e.message) || e) + '. Your words are kept here.', 'err'); paint(); return false; });
  }
  // Keep all as written (7 Nov ruling, on the rail since v1.3.0): every copied part still waiting is kept, everything
  // waiting is saved in the same go, then the newsletter is ticked done.
  var KW = { all: 'Keep all {n} as written', other: 'Keep the other {n} as written', busy: 'Keeping…' };   // HC-P-WDR-1
  function kwLabel(n) { return (W.cpSeen > n ? KW.other : KW.all).replace('{n}', n); }
  function keepAsWritten() {
    if (planLocked() || W.saving || W.aiBusy || W.doneBusy) return;
    var f = facts(), ks = pinkKeys();
    if (!ks.length && !f.stale) return;
    ks.forEach(function (k) { W.keep[k] = true; });
    saveParts({ keepRun: ks.length, thenTick: true });
  }

  // ── markup ──────────────────────────────────────────────────
  function placeholder(k) {
    return { subject: 'What the inbox shows as the subject', preview: 'The grey line after the subject in the inbox', title: 'The heading over the greeting; it prints in the masthead', supershort: 'One line; it prints in the email', paragraph: 'The greeting readers see on the web page', closing: 'The last line before the footer' }[k];
  }
  function rowHtml(k) {
    var multi = !(k === 'subject' || k === 'title');
    var ctl = multi
      ? '<textarea class="ix-picker-input ipp-wd-in" id="ipp_wd_' + k + '" data-wd-field="' + k + '" rows="' + (k === 'paragraph' ? 4 : 1) + '" placeholder="' + esc(placeholder(k)) + '"></textarea>'
      : '<input type="text" class="ix-picker-input ipp-wd-in" id="ipp_wd_' + k + '" data-wd-field="' + k + '" placeholder="' + esc(placeholder(k)) + '">';
    return '<div class="ipp-wd-row" data-wd-row="' + k + '">' +
      '<div class="ipp-wd-rn"><label class="ipp-wd-l" for="ipp_wd_' + k + '">' + esc(LABEL[k]) + '<span class="ipp-wd-aimk" data-wd-aimk="' + k + '" title="Written by AI and saved" hidden>AI</span>' + (k === 'preview' ? '<span class="ipp-wd-stdmk" data-wd-stdmk title="The title\u2019s standard preview" hidden>Standard</span>' : '') + '</label><span class="ipp-wd-where">' + esc(WHERE[k]) + '</span></div>' +
      '<div class="ipp-wd-rc">' + ctl + '<div class="ipp-wd-meter" data-wd-meter="' + k + '"></div><p class="ipp-wd-rmsg" data-wd-rmsg="' + k + '" hidden></p></div>' +
      '<div class="ipp-wd-rs" data-wd-pill="' + k + '"></div>' +
      '<div class="ipp-wd-rt" data-wd-tools="' + k + '"></div>' +
    '</div>';
  }
  function html() {
    return '<div class="ipp-wd-page ipp-wd-v13" data-wd-page>' +
      '<section class="ipp-wd-done" data-wd-done>' +
        '<button type="button" class="ipp-wd-tick" data-wd-tick role="checkbox" aria-checked="false" aria-label="The newsletter is done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>' +
        '<div class="ipp-wd-dt"><h3 class="ipp-wd-dh" data-wd-done-h></h3><p class="ipp-wd-dp" data-wd-done-p></p><p class="ipp-wd-dm" data-wd-done-m hidden></p></div>' +
        '<div class="ipp-wd-dside"><div class="ipp-wd-stamp" data-wd-done-stamp></div>' +
          '<button type="button" class="ix-btn ix-ai-btn ipp-wd-ai" data-wd-ai>Write all six</button></div>' +
        '<div class="ipp-wd-diff" data-wd-diff hidden><span class="ipp-wd-chips" data-wd-chips></span>' +
          '<div class="ipp-wd-dacts"><button type="button" class="ix-btn ix-btn--secondary ipp-wd-keep" data-wd-keep>Keep as written</button></div></div>' +
      '</section>' +
      '<p class="ipp-wd-note" data-wd-note hidden></p>' +
      '<div class="ipp-wd-cols" aria-hidden="true"><span>Part</span><span>Words</span><span>Status</span><span>Tools</span></div>' +
      '<div class="ipp-wd-rows">' + KEYS.map(rowHtml).join('') + '</div>' +
      '<p class="ipp-wd-foot-note" data-wd-lock hidden></p>' +
      '<div class="ipp-wd-railhost" data-wd-railhost></div>' +
    '</div>';
  }

  // ── paint ───────────────────────────────────────────────────
  function chip(c) {
    var w = c.what === 'find' ? 'The Find' : c.what === 'event' ? 'event' : '';
    var t = c.kind === 'moved' ? '<b>' + esc(c.name) + '</b> moved ' + c.from + ' → ' + c.to
      : c.kind === 'added' ? (w ? w + ' added: ' : 'added: ') + '<b>' + esc(c.name) + '</b>' + (c.to ? ' (position ' + c.to + ')' : '')
      : c.kind === 'removed' ? (w ? w + ' removed: ' : 'removed: ') + '<b>' + esc(c.name) + '</b>'
      : '<b>' + esc(c.name) + '</b>' + (w ? ' (' + w + ')' : '') + ' edited';
    return '<span class="ipp-wd-chg">' + t + '</span>';
  }
  function put(el, h) { if (el && el.__ixh !== h) { el.innerHTML = h; el.__ixh = h; } }   // compare with what was written (B1 lesson: a rewrite between mousedown and mouseup loses the click)
  function meterHtml(k, v) {
    var r = RANGE && RANGE[k]; if (!r) return '<span class="ipp-wd-mt is-bad">' + esc(NO_RANGES) + '</span>';
    var n = fold(v).length, pct = Math.min(100, n * 100 / r[1]), ft = fitOf(k, v);
    var txt = ft === 'over' ? (n - r[1]) + ' over' : ft === 'short' ? (r[0] - n) + ' short of ' + r[0] : (r[1] - n) + ' left';
    return '<span class="ipp-wd-bar' + (ft ? ' is-bad' : n ? ' is-ok' : '') + '"><i style="width:' + pct.toFixed(1) + '%"></i></span><span class="ipp-wd-mt' + (ft ? ' is-bad' : '') + '">' + txt + '</span>';
  }
  function toolsHtml(k, f, g, busy) {
    if (f.locked || (f.nlFail && nlKey(k))) return '';
    var v = fold(val(k)), ft = fitOf(k, v), dis = (g || busy) ? ' disabled' : '', ttl = g ? ' title="' + esc(g) + '"' : '', out = '';
    if (k === 'preview') {                                                  // v1.4.0: Standard, Variant, This issue
      var s = stdPreview(), sdis = !s || busy ? ' disabled' : '', stt = !s ? stdWhy() : 'Put in the title\u2019s standard preview';
      var vdis = !s ? ' disabled' : dis, vtt = !s ? stdWhy() : (g || 'AI versions of the standard preview for this issue\u2019s date and season');
      out += '<div class="ipp-wd-pv" role="group" aria-label="Preview text choices">' +
        '<button type="button" class="ipp-wd-pvb' + (isStd(k) ? ' is-on' : '') + '" data-wd-pv="std"' + sdis + ' title="' + esc(stt) + '">Standard</button>' +
        '<button type="button" class="ipp-wd-pvb is-ai" data-wd-pv="var"' + vdis + ' title="' + esc(vtt) + '">Variant</button>' +
        '<button type="button" class="ipp-wd-pvb is-ai" data-wd-pv="issue"' + dis + ' title="' + esc(g || 'AI preview written from what is in this issue') + '">This issue</button></div>';
      if (s && !isStd(k)) out += '<button type="button" class="ix-revert ipp-wd-backstd" data-wd-pv="std"' + (busy ? ' disabled' : '') + '>Back to standard</button>';
    }
    else if (!v) out += '<button type="button" class="ix-btn ix-btn--sm ix-ai-btn ipp-wd-aiw" data-wd-studio="' + k + '"' + dis + ttl + '>Write the ' + esc(LABEL[k].toLowerCase()) + '</button>';
    else if (ft === 'over') out += '<button type="button" class="ix-btn ix-btn--sm ix-ai-btn ipp-wd-aiw" data-wd-studio="' + k + '" data-wd-fit="1"' + dis + ttl + '>Make it fit</button>';
    else out += '<button type="button" class="ix-ai-icon ipp-wd-aii" data-wd-studio="' + k + '" aria-label="' + esc('Open the AI studio on the ' + LABEL[k].toLowerCase()) + '"' + dis + (g ? ttl : ' title="Open the AI studio on this part"') + '></button>';
    if (pinkKey(k)) out += '<button type="button" class="ix-btn ix-btn--sm ipp-wd-keepas" data-wd-ckeep="' + k + '"' + (busy ? ' disabled' : '') + '>Keep as is</button>';
    if (hasDraft(k) || (W.keep[k] && copied(k)) || W.seen[k]) out += '<button type="button" class="ix-revert ipp-wd-rcancel" data-wd-rcancel="' + k + '"' + (W.saving ? ' disabled' : '') + '>' + (W.keep[k] || W.seen[k] ? 'undo keep' : 'cancel') + '</button>';
    return out;
  }
  function railHtml(f) {
    if (!window.IxSaveRail || typeof IxSaveRail.html !== 'function') return '';
    var busy = !!W.saving || W.aiBusy || W.doneBusy, pend = pendingKeys(), pinkN = f.locked ? 0 : pinkKeys().length;
    var items = KEYS.map(function (k) { var p = pillOf(k); return { label: LABEL[k] + (p ? ' · ' + p.label.replace('✓ ', '') : ''), ok: !!fold(val(k)) && !p ? true : !!(p && (p.key === 'kept' || p.key === 'seen' || p.key === 'changed')), act: 'jump', v: k }; });
    var saves = [], still = [];
    KEYS.forEach(function (k) {
      var l = LABEL[k].toLowerCase();
      if (hasDraft(k)) saves.push(l + (fold(val(k)) ? ' changed' + (isAi(k) ? ' (✦ AI)' : '') : ' cleared'));
      else if (W.keep[k] && copied(k)) saves.push(l + ' kept');
      else if (pinkKey(k)) still.push(l);
    });
    var txt = f.locked ? '<b>Read-only.</b>&nbsp;&nbsp;This plan is locked; the words cannot change.'
      : W.saving ? '<b>' + esc(W.note || 'Saving…') + '</b>'
      : saves.length ? '<b>Saves:</b> ' + esc(saves.join(' · ')) + (still.length ? '.&nbsp;&nbsp;<b>Still copied:</b> ' + esc(still.join(' · ')) : '') + (f.stale ? '.&nbsp;&nbsp;Stamps the greeting against the issue as it stands.' : '')
      : f.stale ? '<b>The issue changed since the words were done.</b>&nbsp;&nbsp;Keep as written stamps them as they are, or ✦ Write all six.'
      : still.length ? '<b>Nothing to save yet.</b>&nbsp;&nbsp;Still copied: ' + esc(still.join(' · ')) + '.'
      : '<b>Nothing to save.</b>&nbsp;&nbsp;Type in a part, use its ✦, or ✦ Write all six.';
    var before = (pinkN && !f.locked) ? '<button type="button" class="ix-sr-btn ix-sr-btn--ghost ipp-wd-kw" data-wd-act="keepall"' + (busy ? ' disabled' : '') + ' title="' + esc(pend.length ? 'Keeps the copied parts and saves them with your changes, in one go' : 'Keeps every copied part and saves, in one go') + '">' + esc(W.saving && W.keepRun ? KW.busy : kwLabel(pinkN)) + '</button>' : '';
    return IxSaveRail.html({ key: 'ippwd', attr: 'data-wd-act', ready: { items: items }, note: txt, before: before,
      cancel: { label: 'Cancel changes', act: 'cancel-all', disabled: busy || !pend.length },
      save: { label: W.saving ? 'Saving…' : 'Save', act: 'save', disabled: busy || f.locked || (!pend.length && !f.stale) || !f.ranges } });
  }
  function paint(values) {
    var c = canvas(), p = page(); if (!c || !p) return;
    if (!grSlot()) dropNoGr();
    var f = facts(), at = when(f.gs ? f.gs.updatedAt : '');
    var busy = !!W.saving || W.aiBusy || W.doneBusy;
    var waiting = !f.done && !f.stale && !f.noField && !!f.gs;
    var g = gate(f);
    // the done card
    var dc = p.querySelector('[data-wd-done]'), tk = p.querySelector('[data-wd-tick]');
    dc.className = 'ipp-wd-done' + (f.done ? ' is-done' : '') + (f.stale ? ' is-stale' : '') + (W.doneBusy ? ' is-busy' : '');
    tk.setAttribute('aria-checked', f.done ? 'true' : 'false');
    tk.disabled = !f.gs || f.locked || busy || f.noField || f.stale;
    tk.title = f.stale ? 'Keep the words or write them again; that marks the newsletter done again.' : f.noField ? 'The plan data has no done field yet.' : f.done ? 'Undo marks the newsletter not done' : 'Tick when editorial and revenue picks are final and the layout is set';
    var h = p.querySelector('[data-wd-done-h]'), dp = p.querySelector('[data-wd-done-p]'), m = p.querySelector('[data-wd-done-m]'), stamp = p.querySelector('[data-wd-done-stamp]'), diff = p.querySelector('[data-wd-diff]');
    if (!f.gs) { h.textContent = grUsed() ? 'This plan has no Greeting block.' : 'This title does not use a greeting.'; dp.textContent = grUsed() ? 'The subject line, preview text and closing still save. Add the Greeting block on the Editorial Picker to write the greeting.' : 'The subject line, preview text and closing save as usual.'; put(stamp, ''); }
    else if (f.noField) { h.textContent = 'The plan data has no done field.'; dp.textContent = 'NL-BLOCKS needs a Switch field, greeting-done. Until then the words can be written without the tick.'; put(stamp, ''); }
    else if (f.stale) { h.textContent = at ? 'Changed since ' + at : 'Changed since the words were done'; dp.textContent = ''; put(stamp, ''); }
    else if (f.done) { h.textContent = 'Marked done'; dp.textContent = f.noBasis ? 'NL-BLOCKS has no greeting-basis field yet, so the stale check is off.' : ''; put(stamp, (at ? 'Done ' + esc(at) : 'Done') + (f.locked ? '' : ' <button type="button" class="ix-revert ipp-wd-undo-done" data-wd-untick>Undo</button>')); }
    else { h.textContent = 'Mark the newsletter done'; dp.textContent = 'Tick when the picks and layout are final. This opens the words.'; put(stamp, ''); }
    m.hidden = !W.doneMsg; m.textContent = W.doneMsg || '';
    dp.hidden = !dp.textContent;
    diff.hidden = !f.stale;
    if (f.stale) put(p.querySelector('[data-wd-chips]'), f.changes.slice(0, 6).map(chip).join('') + (f.changes.length > 6 ? '<span class="ipp-wd-chg">and ' + (f.changes.length - 6) + ' more</span>' : ''));
    var keep = p.querySelector('[data-wd-keep]'); if (keep) { keep.disabled = busy || f.locked; keep.textContent = W.saving && W.keepRun ? KW.busy : 'Keep as written'; }
    var ai = p.querySelector('[data-wd-ai]');
    if (ai) { ai.hidden = f.locked || waiting; ai.disabled = !!g || busy; ai.title = g || 'Opens the AI studio on all six parts, one part at a time'; ai.textContent = W.aiBusy ? 'Reading the issue…' : 'Write all six'; if (f.locked || waiting) ai.style.setProperty('display', 'none', 'important'); else ai.style.removeProperty('display'); }
    // the tab header (v1.0.9)
    var pinkN = f.locked ? 0 : pinkKeys().length, copN = f.locked ? 0 : KEYS.filter(copied).length;
    if (pinkN > W.cpSeen) W.cpSeen = pinkN;
    if (window.IPP && IPP.head && copN) IPP.head('words', { badge: wdInfo(), tone: 'bad', status: copN + ' to confirm' + (copN > pinkN ? ' · ' + (copN - pinkN) + ' keep on Save' : ''), action: null });
    else if (window.IPP && IPP.head) {
      var left = KEYS.length - f.written.length;
      IPP.head('words', { badge: wdInfo(), action: null,
        tone: f.nlFail ? 'bad' : !f.gs || !f.nl ? '' : (f.stale || (!f.done && !f.noField) || left ? 'bad' : 'ok'),
        status: f.nlFail ? NL_FAIL : !f.gs ? (grUsed() ? 'This plan has no Greeting block.' : 'This title does not use a greeting.') : !f.nl ? 'No newsletter linked to this plan.'
              : f.stale ? 'The issue changed after the words were written'
              : (!f.done && !f.noField) ? 'Mark the newsletter done first'
              : left ? left + ' of ' + KEYS.length + ' still to write' : 'Every part written' });
    }
    // the note under the done card
    var nt = p.querySelector('[data-wd-note]'); if (nt) { var showN = !!W.note && !W.saving; nt.hidden = !showN; nt.textContent = showN ? W.note : ''; nt.className = 'ipp-wd-note' + (W.noteKind ? ' is-' + W.noteKind : ''); }
    // the rows
    KEYS.forEach(function (k) {
      var row = p.querySelector('[data-wd-row="' + k + '"]'), fe = field(k); if (!row || !fe) return;
      var lost = f.nlFail && nlKey(k);
      if (values) fe.value = lost ? '' : val(k);
      var off = noGr(k);
      if (off && values) fe.value = '';
      if (lost) fe.placeholder = NL_FAIL_PART; else fe.placeholder = off ? noGrText() : placeholder(k);
      fe.readOnly = f.locked || !!W.saving || waiting || lost || W.aiBusy || off;
      if (RANGE) fe.maxLength = RANGE[k][1]; else fe.removeAttribute('maxlength');
      grow(fe);
      var v = fold(fe.value), pl = pillOf(k), cl = clashOf(k);
      row.className = 'ipp-wd-row' + (hasDraft(k) || (W.keep[k] && copied(k)) ? ' is-dirty' : '') + (isAi(k) ? ' is-ai' : '') + (pinkKey(k) && !f.locked ? ' is-pink' : '') + (pl && pl.tone === 'bad' ? ' is-bad' : '') + (W.missing[k] ? ' is-missing' : '') + (waiting && !copied(k) ? ' is-waiting' : '') + (W.ring.top && GR_KEYS.indexOf(k) >= 0 ? ' is-ring' : '');
      put(p.querySelector('[data-wd-meter="' + k + '"]'), lost ? '' : meterHtml(k, v));
      put(p.querySelector('[data-wd-pill="' + k + '"]'), pl ? '<span class="ipp-wd-pill is-' + pl.tone + (pl.key === 'changed' && isAi(k) ? ' is-ai' : '') + '">' + esc(pl.label) + '</span>' : '');
      put(p.querySelector('[data-wd-tools="' + k + '"]'), off ? '' : toolsHtml(k, f, g, busy));
      var mk = p.querySelector('[data-wd-aimk="' + k + '"]'); if (mk) mk.hidden = !markedAi(k) || isStd(k);
      if (k === 'preview') { var sm = p.querySelector('[data-wd-stdmk]'); if (sm) sm.hidden = !isStd(k); }   // v1.4.0
      var rm = p.querySelector('[data-wd-rmsg="' + k + '"]');
      if (rm) { var msg = cl ? 'Names the same item as the ' + LABEL[cl.other].toLowerCase() + ': ' + cl.names.join(', ') + '.' : ''; rm.hidden = !msg; rm.textContent = msg; }
    });
    var lk = p.querySelector('[data-wd-lock]'); if (lk) { lk.hidden = !f.locked; lk.textContent = f.locked ? 'This plan is locked; the words are read-only.' : ''; }
    put(p.querySelector('[data-wd-railhost]'), railHtml(f));
  }

  // ── mount and events ────────────────────────────────────────
  function mount() {
    var c = canvas(); if (!c || c.getAttribute(MOUNTED) === '1') return;
    c.innerHTML = html(); c.setAttribute(MOUNTED, '1');
    c.addEventListener('click', function (e) {
      var t = e.target, el;
      if ((el = t.closest('[data-wd-tick]'))) { e.preventDefault(); tick(facts().done ? false : true); return; }
      if ((el = t.closest('[data-wd-untick]'))) { e.preventDefault(); tick(false); return; }
      if ((el = t.closest('[data-wd-ai]'))) { e.preventDefault(); openStudio(KEYS, KEYS[0]); return; }
      if ((el = t.closest('[data-wd-studio]'))) { e.preventDefault(); if (el.disabled) return; var sk = el.getAttribute('data-wd-studio'); openStudio([sk], sk, el.hasAttribute('data-wd-fit') ? 'Make it fit: keep what it says and its tone, and bring it inside the range.' : ''); return; }
      if ((el = t.closest('[data-wd-pv]'))) {                                // v1.4.0
        e.preventDefault(); if (el.disabled || planLocked()) return;
        var pv = el.getAttribute('data-wd-pv');
        if (pv === 'std') { var s0 = stdPreview(); if (!s0) return; set('preview', s0); delete W.ai.preview; delete W.keep.preview; delete W.seen.preview; paint(true); }
        else if (pv === 'var') { if (stdPreview()) openStudio(['preview'], 'preview', variantNote(), 'First try, versions of the standard preview'); }
        else openStudio(['preview'], 'preview', '');
        return;
      }
      if ((el = t.closest('[data-wd-keep]'))) { e.preventDefault(); keepAsWritten(); return; }
      if ((el = t.closest('[data-wd-ckeep]'))) { e.preventDefault(); keepPart(el.getAttribute('data-wd-ckeep')); return; }
      if ((el = t.closest('[data-wd-rcancel]'))) { e.preventDefault(); cancelPart(el.getAttribute('data-wd-rcancel')); return; }
      if ((el = t.closest('[data-wd-act]'))) {
        if (el.disabled) return;
        var a = el.getAttribute('data-wd-act');
        if (a === 'save') { e.preventDefault(); saveParts({}); return; }
        if (a === 'cancel-all') { e.preventDefault(); cancelAll(); return; }
        if (a === 'keepall') { e.preventDefault(); keepAsWritten(); return; }
        if (a === 'jump') { jump(el.getAttribute('data-v')); return; }
      }
    });
    c.addEventListener('input', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-wd-field')) input(e.target); });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-wd-field')) e.preventDefault(); });   // one line; a line break breaks the render
    marksLoad();
    paint(true);
  }
  function redraw() {
    var c = canvas(); if (!c || c.getAttribute(MOUNTED) !== '1') return;
    var a = document.activeElement, typing = a && a.hasAttribute && a.hasAttribute('data-wd-field');
    paint(!dirty().length && !typing);
  }
  document.addEventListener('ipp:ready', mount);
  document.addEventListener('ipp:view', function (e) { if (e.detail && e.detail.view === VIEW) { mount(); redraw(); } });
  document.addEventListener('ipp:board', function () { if (W.saving || W.doneBusy) return; W.doneMsg = ''; Object.keys(W.keep).forEach(function (k) { if (!copied(k)) delete W.keep[k]; }); mount(); marksLoad(); redraw(); });   // a Keep answered elsewhere goes
  document.addEventListener('ipp:head-action', function (e) { if (e && e.detail && e.detail.view === VIEW && e.detail.key === 'keepall') keepAll(); });
  if (document.querySelector('[data-ipp-root]')) mount();

  // the version badge, as every tab has (v1.0.9)
  function wdInfo() {
    if (!window.IxInfo || typeof IxInfo.badge !== 'function') return '';
    return IxInfo.badge({ file: FILE, version: VERSION, title: 'Words',
      blurb: 'The subject line, preview text, greeting title, short greeting, greeting paragraph and closing: one row each, in the order the reader meets them.\n\n' +
             'Tick “The newsletter is done” when the picks and the layout are final. That opens the words. If an article, its order, an event or The Find changes afterwards, the words are marked stale.\n\n' +
             'Type in a row, or press its ✦ to open the AI studio on that part. ✦ Write all six opens the studio on every part, one at a time. A pink Copied part came from the clone: Keep as is keeps it. The gold bar at the bottom says what Save will write; Save writes every changed or kept part in one go. The ranges come from the Data Worker.',
      heading: 'Writes through',
      scenarios: [{ name: 'ix-content · POST /nl-blocks/batch', note: 'the Greeting block: one update with its version carries the title, short greeting, paragraph, basis stamp and copy marks; the done tick is its own update (PP_WEBHOOKS.content)' },
                  { name: 'ix-content · POST /newsletter/write', note: 'the NEWSLETTER: op nlmeta for the subject line, preview text, closing and their clone answers, read back from the plan (PP_WEBHOOKS.content). Scenario 124 only on a page that does not name ix-content' },
                  { name: 'ix-content · /ai/standing, /ai/marks', note: 'the standing instruction per title and part (asset type newsletter, ix-content v1.7.4; under the title id, else the publisher id) and the ✦ AI mark on saved AI words' }],
      companions: 'ipp-words-v1.1.0.css · ix-ai-studio v1.0.4 · ix-ai v1.5.0 · ix-save-rail v1.0.3 · config/ai-studio.json · ix-info v1.0.2 · pathways: ix-issue-data /plan-board, /greeting-context; ix-content v1.7.4' });
  }
  window.IppWords = { version: VERSION, file: FILE, facts: facts, pending: function () { return dirty().concat(Object.keys(W.keep).filter(function (k) { return copied(k) && !hasDraft(k); })); }, pinkCount: function () { return pinkKeys().length; }, keepAll: keepAll };
  try { console.log('[ipp-words] ' + FILE + ' ready'); } catch (e) {}
})();
