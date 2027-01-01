// quill-prospecting-v1.1.5.js
// v1.1.5 (31 Dec 2026): Jeff: Portal goes "where you have the all publishers button", and the way back is "a left arrow and it's above"
//   the name, as on other pages. ← All publishers is .qh-back (quill-home css v2.0.3); Portal ↗ sits at the right of the name on every step
//   and left the Titles step, where Members stays.
// v1.1.4 (30 Dec 2026): version line only, to go with quill-prospecting-v1.1.3.css (list headings now dark enough to read).
// v1.1.3 (30 Dec 2026): the Record dot also reads Home's publisher list, so a publisher with a record is never shown without one.
// v1.1.1 and v1.1.2 (30 Dec 2026): version lines only, to go with quill-prospecting-v1.1.3.css (typed values to tokens; darker sortable headings). No behaviour change.
// v1.1.0 (30 Dec 2026, Quill Reorganization S1): ONE PAGE A PUBLISHER. Jeff (30 Dec, on the mockup "Proposed Quill"): "I like the new proposed
//   quill. You should build that."
//   · THE LIST holds every publisher: the ones here, and any PUBLISHERS record with no page yet (Add page makes one). Status is worked out,
//     never typed: Live = a live title in TITLES-ADMIN; Signed = the sales step Contract signed is done; else Prospect. Next step comes from
//     the sales steps. Filters by status; every column sorts.
//   · A PUBLISHER'S PAGE has six steps in working order (STAGES), each with its tools down the left: Overview, Research, Coverage, Proposal,
//     Onboarding, Titles. Every tool that was a tab is there, unchanged. Onboarding and Titles are quieter until they are in play.
//   · COVERAGE: Footprint, Find zips and Groups are one tool with a switch, so changing zips no longer leaves the publisher. Launch list and Final
//     counts are quill-launch v1.0.0, as are Order form and Checklist.
//   · CREATE PUBLISHER RECORD opens in Onboarding (it was a card on Overview). It still makes the PUBLISHERS record only, not the titles.
//   · TITLES: the live titles as Home shows them, Members and Portal ↗.
//   · Vendors, FAQs and Assumptions moved to Library and Settings (quill-shelf v1.0.0): QuillPublishers.mode(). Same screens, same state.
//   · A click inside another file's box (.qp-part, [data-qla-root]) is left to that file.
//   Needs quill-home v2.1.0, quill-shelf v1.0.0 (the list-and-panel layout), quill-sales v1.0.2, quill-onboarding v1.1.0. Worker unchanged.
//   HARDCODING (provisional): HC-P-QRO-7 STAGES: the six steps, their tools, names and order; HC-P-QRO-8 the three statuses.
// v1.0.77, below, was the last version with ten tabs.
// v1.0.77 (25 Dec 2026): the page title and the info badge say Publishers, as the top tab does (quill-home v2.0.7). Words only: the tab key stays "prospecting".
// v1.0.76 (25 Dec 2026, 🪶 QUILL - Prospect Issue Review S1): Fill from website keeps adKinds (quill-print-revenue v1.0.6: what each advertiser counts as).
// v1.0.75 (25 Dec 2026, 🪶 QUILL - Prospect Issue Review S1): a read keeps where each ad sits on its page (bx), for quill-print-revenue v1.0.2.
// v1.0.74 (24 Dec 2026, written by 🪶 QUILL - Prospect Issue Review S1): PRINT REVENUE. Jeff, 24 Dec (voice): "the whole point of doing the
//   12-month look back is to get an accurate sense of revenue… across all 30, because they get discounts as they go."
//   · A Print revenue tab after Content. Everything on it is quill-print-revenue-v1.0.0.js; here are the hooks: the tab, its unsaved
//     dot, and what it borrows (QuillRevenue.host).
//   · readIssue: one way to read an issue's PDF, used by Add an issue and by the run over every title. With a rate card saved, a
//     read's ads are measured as it goes, so it is saved with the card's sizes.
//   · PDFs over 8 MB: a PDF comes through ix-prospect v1.0.29's /vl/fetch-pdf (up to 95 MB), or the older route without it.
//   · Fill from website no longer drops the articles per send, the rate card or the joined advertisers from the prospect.
//   · Assumptions: Issues read at once; Model that measures ads.
// v1.0.73 (24 Dec 2026, written by 🪶 QUILL - Prospect Issue Review S1): QUILL GETS THE MISSING PDFs ITSELF. Jeff, 24 Dec (voice): "So you
//   need me to go get the 12 Warren PDFs. That was the whole point of you getting them." When the Content tab opens and issues
//   have no PDF, Quill looks for each by the file name it was read from: first in the prospect's back-issue links, then on the
//   publisher's website (home page, its publication pages, the title's own page), gets it through /vl/fetch-file (up to 8 MB)
//   and keeps it with the issue. Once each time the page is loaded. The drop band shows only for what it could not get.
//   Same Worker (ix-prospect v1.0.28) and CSS (v1.0.72). HC-P-PR-7: PDF_HUB_RE, the words of a page that leads to issues, and
//   PDF_PAGES, the most pages read in one search (40).
// v1.0.72 (24 Dec 2026, written by 🪶 QUILL - Prospect Issue Review S1): THE REVIEW IS A SURFACE OF ITS OWN, AND THE PDF IS KEPT. Jeff,
//   24 Dec, on v1.0.71: "just data and fields puked on the page… we should see the pdf viewer without having to press another
//   button". Needs ix-prospect v1.0.28; the surface is quill-issue-review-v1.1.0.js.
//   · A click anywhere on an issue's row opens its review, which takes the whole panel (the prospect's name and tabs step aside).
//   · The row of raw count fields is gone. Counts are corrected on the review: its tiles, or typed in its header.
//   · A read keeps its PDF. Issues without one are listed in a band: drop all their PDFs at once; each is matched by the file
//     name it was read from, or else by the year and month in its name when one issue fits.
// v1.0.71 (24 Dec 2026; v1.0.70 was never merged; written by 🪶 QUILL - Prospect Issue Review S1): PRINT ISSUES ARE REVIEWED AND CONFIRMED. Jeff, 24 Dec (voice),
//   PR-1 to PR-7. Needs ix-prospect v1.0.27 with schema v1.0.15; new reads place jumps best with ix-print-parse v1.2.6.
//   · Content tab: each issue says Confirmed or Unconfirmed and opens its review (Review). Only the hooks are here: the
//     screen, the tiles and the counting are quill-issue-review-v1.0.1.js. A finished read opens straight into its review,
//     while its PDF is at hand for the pictures.
//   · Weekly and biweekly uses CONFIRMED issues only, and names the print titles that have none (PR-6).
//   · One counting rule: countItems is gone, a new read's counts come from its tiles, as they do in the review.
//   · FIXED: saving a typed count sent the issue back without its page detail, and the Worker then dropped it. A typed count
//     now changes only the counts; it wins over the tiles; clearing it goes back to the tiles.
//   · Reading an issue that is already here asks once before it replaces the read and its review.
//   · An issue row opens with the chevron at its right end, as every table does. The ⓘ companions are current again.
// v1.0.69 (24 Dec 2026, written by 🪶 QUILL - Proposal Deck S1): the Notes tab also shows the sales step notes, tagged Sales steps
//   (QuillSales.html(P, 'notes')), between its own note and the attachments. Only the hook is here.
// v1.0.68 (24 Dec 2026, written by 🪶 QUILL - Proposal Deck S1): SALES STEPS, AND INTEL IN THE STANDARD NOTES STYLE. Jeff, 24 Dec (voice).
//   · A Sales steps tab, second after Overview, in place of Communication History (never built). Only the hook is here:
//     the tab, its unsaved dot, and QuillSales.html(P). Everything on it is quill-sales-v1.0.0.js.
//   · Intel items are drawn by ix-timeline-v1.0.0.js: bold date, bold category, source, the words indented. Nothing about how
//     they are added, edited, filtered or saved changed.
// v1.0.67 (23 Dec 2026, written by 🪶 QUILL - Proposal Deck S1): THE PROPOSALS TAB IS NOW DECKS. Jeff approved the picture, 23 Dec.
//   Only the hook is here: the tab's name, its unsaved dot, and QuillDecks.html(P). Everything on it is quill-decks-v1.0.0.js.
// v1.0.66 (23 Dec 2026): ADD-ON ROUTES STAND ON THEIR OWN; NO MORE RED OVALS. Jeff, 23 Dec (voice), on attaching the
//   Wyckoff breakout to Bergen Neighbors (all 5 of its zips are outside the main footprint): "Let add-on routes stand on
//   their own." A route whose zip is not in the main footprint is now tickable as its own place: it counts in a
//   newsletter only when ticked, never as "Not placed", and replaces nothing. Routes in a main-footprint zip still
//   replace that zip's whole-zip line in the newsletter they are ticked into (v1.0.65). The Add-on footprints card says
//   "outside the main footprint · count on their own" in plain ink, and its headers read In main footprint and Remove.
//   And: "fix that red oval thing with the remove… a design that's overriding it". The class "red" on Quill's red links
//   and menu items collides with the site's own Webflow class "red" (a red pill). Prospecting now uses qpr-danger.
// v1.0.65 (23 Dec 2026): ADD-ON FOOTPRINTS (needs ix-prospect v1.0.25 and schema v1.0.14). Jeff's rulings via Quill
//   Controller C1, 23 Dec:
//   1. A publisher has one main footprint plus any number of add-on footprints, each its own group from its own vendor
//      list, kept separate. Footprint tab: the main footprint, then "Add-on footprints": each with its list, routes,
//      zips and post-hygiene, and Remove (asks in place); "Attach a saved group" (gold border while chosen, Attach,
//      Cancel). The main footprint cannot also be an add-on.
//   2. Add-ons replace; they never add places. In the Scenarios tick table each add-on route sits under its zip,
//      marked with the add-on's name. Ticking any route of a zip into a newsletter takes that zip's whole-zip line out
//      of THAT newsletter, and the zip's row says so ("6 routes from Wyckoff breakout replace the whole zip in Wyckoff
//      Living"); ticking the whole zip back in takes that newsletter's routes of the zip out. Other newsletters keep
//      the whole zip. A route sits in at most one newsletter per scenario's newsletter, as lines do.
//   3. Totals count only what is placed: the chosen routes, never routes and the whole zip together. An unticked
//      route is not "Not placed"; a whole zip whose routes are placed elsewhere is not "Not placed" either.
//   · A route whose zip is not in the main footprint shows greyed under "Not in the main footprint", untickable.
//   · The prospects table's Available Emails (Post) stays the main footprint. Print coverage uses the main footprint.
// v1.0.64 (23 Dec 2026): PROSPECTS TABLE COUNTS THE FOOTPRINT. Jeff, 23 Dec: "Change the source from Scenario to the
//   Footprint or whatever is above a Scenario. Change its name to 'Available Emails (Post)'". The column is now the
//   footprint group's post-hygiene emails (all its lines), and "Before hygiene" the same footprint before the cut.
//   No footprint: "—". (The prospect page's own header still shows the assigned plan.)
// v1.0.63 (23 Dec 2026): EMAILS IN PLAN FROM PRINT COVERAGE. Jeff, 23 Dec: "why is Emails in Plan showing 0 for renna,
//   when we have Print Title assignments". The plan only counted print titles linked to scenarios, or a scenario's
//   towns; Renna has neither. Now, when neither exists, the plan is the print titles' saved coverage: every footprint
//   line ticked to at least one print title, a shared line counted once. The tooltip says "from print coverage".
// v1.0.62 (23 Dec 2026): ATTACHMENTS ON THE NOTE. Jeff, 23 Dec (voice): "on the note, I want to be able to either add
//   an attachment or paste something in for saving" (R2 storage chosen; needs ix-prospect v1.0.24 with FILES bound and
//   schema v1.0.13). The Notes tab gains Attachments under the note: drop a file, choose one (any type, up to 25 MB),
//   or paste (⌘V) a picture or text anywhere on the tab outside the note box. Each item shows its name, size, date and
//   who added it; a file opens in a new tab on click; pasted text shows in place (Show all for long text). Remove asks
//   once in place (Remove? Yes · Cancel). Saving happens on drop or paste; nothing waits for a Save button.
//   Also: the Publisher tile no longer shows "For print titles (saved to Intel)" (Jeff, 23 Dec: "I thought that was
//   supposed to go away"); those values still save to Intel and show there.
// v1.0.61 (22 Dec 2026): Jeff, 22 Dec: "Remove the print titles on this tile". The Publisher tile on Overview no longer
//   lists the print titles the website gave (the Print titles card below it and the Print titles tab show them).
// v1.0.60 (22 Dec 2026): THE CHART IS TRANSPOSED. Jeff, 22 Dec: "MAYBE THE BETTER WAY IS TO TRANSPOSE IT SO IT CAN
//   SCROLL UP AND DOWN INFINITELY". Print titles now run down the left, one row each (largest email avails first),
//   with two horizontal bars side by side: print circulation (grey, "circ. unknown" when blank) and post-hygiene email
//   avails (blue), each with its value at the bar's end. The 5K, 8K and 10K dashed lines run top to bottom, labelled
//   above the first row. Any number of titles: the chart just gets taller; nothing scrolls sideways.
// v1.0.59 (22 Dec 2026): PRINT CIRCULATION BESIDE EMAIL AVAILS. Jeff, 22 Dec: "IT SHOULD BE A SIDE-BY-SIDE BAR (NOT
//   STACKED) EACH SHOWING PRINT CIRC (IF KNOWN) VS EMAIL AVAIL". Each print title now has two bars side by side:
//   print circulation (the title's Circulation on Intel / Overview; no bar and "circ. not known" when blank) and
//   post-hygiene email avails. Both carry their value; one shared scale; a legend names the two. The dashed 5K, 8K and
//   10K lines and the largest-first order stay on email avails.
// v1.0.58 (22 Dec 2026): THE CHART HOLDS 30 TITLES. Jeff, 22 Dec: "DOES THAT DESIGN WORK WITH 30 TITLES? WE DO NOT NEED
//   DIAGONAL LABELS - TWO LINE HORIZONTAL CENTER JUSTIFIED IS GOOD". It did not: 30 bars left 36px each. Now the bars
//   run in rows of at most 12 (still largest first, row after row), every row on the same scale and the same bar
//   width, so a bar in row 2 compares with one in row 1. Labels are horizontal, centred under the bar, on up to two
//   lines (a longer name ends in …; the full name is in the bar's tooltip).
// v1.0.57 (22 Dec 2026): PRINT COVERAGE IS ORGANIZED BY PRINT TITLE. Jeff, 22 Dec: "THE LOWER TABLE SHOULD BE
//   ORGANIZED BY TITLE - NOT TOWN… WITH THE PILLS BEING THE TOWN NAME AND ZIP". The row-per-town table and the chip grid
//   above it are replaced by ONE table, a row per print title: Print title (its menu: rename, clear, remove) · Zips ·
//   Post-hygiene · Towns, one pill per line ("Berkeley Heights 07922", amber when another title has it too, × takes
//   it off) and "+ Add" to tick more footprint lines from a menu (lines in no title first). A last row lists the lines
//   in no print title; clicking one picks its titles. "+ Add print title" sits under the table. Same save rail.
//   · A BAR CHART above the table (Jeff, 22 Dec: "EACH TITLE IS ON X-AXIS AND THE EMAIL AVAILS ON Y… DOTTED LINES AT
//     5, 8 AND 10K, LABELED… EACH BAR HAS ITS VALUE SHOWN"): one bar per print title, post-hygiene emails of its
//     ticked zips (unsaved ticks included), the value above each bar, dashed lines at 5K, 8K and 10K with labels.
//   · Bars and table rows run from the largest avails to the smallest ("NOT ALPHABETICAL"); lines in no title last.
// v1.0.56 (22 Dec 2026): TABLES FIT THEIR CONTENT. Jeff, 22 Dec, on the Footprint lines table: "FIX THIS ALIGNMENT AND
//   CHANGE YOUR TABLE DESIGN RULES TO PROHIBIT… MASSIVELY OVERSIZED COLUMNS AND CUTOFF HEADERS". The table stretched to
//   the card, so its last column swallowed the spare width while Post-hygiene (plan) was cut off. Now:
//   · ixStatic tables (Footprint lines, Print coverage, Overview Print titles) size each column to its content: no
//     percentage widths, the table is as wide as it needs to be, never wider. Headers never wrap or cut.
//   · The other list tables in Prospecting (.qpr-sclist) follow the same rule in CSS.
//   · Number columns: header and values right-aligned together.
// v1.0.55 (22 Dec 2026): PRINT COVERAGE FROM THE WEBSITE, AND HOUSE TABLES. Jeff, 22 Dec: "the Print Titles page did not
//   keep the assignments I made… now I WANT AI TO MINE THE WEBSITE FOR THIS… AND I NEED BETTER TABLE ALIGNMENT".
//   · Print titles tab, Print coverage band: "Assign from the website". Quill reads the publisher's site and media kits
//     (the Fill from website reader, nothing about the publisher is changed), takes the towns each print title serves,
//     and ticks every footprint line in those towns: by town name, by a zip the site gives, or, for towns still not
//     found, by an AI zip lookup (named in the note as "check these"). Ticks are ADDED to what is there; nothing is
//     saved until Save coverage on the gold rail. Titles the site lists that are not print titles here are named.
//   · A print title whose saved zips are not lines of the current footprint (the footprint was rebuilt or changed)
//     says so under its chip: "N saved zips not in this footprint", so saved work is never silently invisible.
//   · The Overview's Print titles table and the Print coverage table are drawn in the house ix-table markup
//     (ix-table-v1.1.0.css): one cell box for header and value, numbers right-aligned on both, fixed column widths.
// v1.0.54 (22 Dec 2026): THE PUBLISHER RECORD DOT SEES EVERY PUBLISHERS ROW. Jeff, 22 Dec: "Bergen and connection both
//   have publisher records, and it's still showing red… we have a fail", and the column "should also be called
//   Publisher Record". The dot only knew records Quill made or linked. Quill now reads every PUBLISHERS row
//   (ix-prospect v1.0.23, GET /vl/cms/publishers) and matches a prospect by name (case, punctuation, "the", "test" and
//   plural s ignored) or by website. Green = a record exists (the tooltip names it and how it matched); red = none.
//   A matched prospect no longer offers Create publisher record. If the list cannot be read (older Worker, no
//   WEBFLOW_TOKEN) the dot falls back to Quill's own records. Column renamed Publisher Record.
// v1.0.53 (22 Dec 2026): TENTATIVE MATCHES BY ZIP. Jeff, 22 Dec: "Can it also lookup and match tentatively on zip
//   codes?" Build footprint from print titles now matches three ways: by town name (as before); by zip, when a title's
//   towns include a 5-digit zip; and, for towns still not found, the AI looks up each town's zips (state from the
//   publisher's address) and Quill takes the list's lines for those zips. The AI lookups are TENTATIVE: amber, each
//   with a tick (on by default) so you can drop any before Make footprint. This also catches list lines whose town is
//   blank or spelled differently. A line with no town in the list takes the title's town name.
// v1.0.52 (22 Dec 2026): THE FOOTPRINT BUILDS ITSELF FROM THE PRINT TITLES. Jeff, 22 Dec (voice): "create the footprint
//   for, in Renna's case… 30 or 35 towns and zip codes… just take the titles and then assign the appropriate zip codes
//   to them", and "how I see it and get to it when I'm in this prospects list". A prospect with no footprint gets a
//   "Build footprint from print titles" card on its Footprint tab: pick a vendor list, and Quill matches every print
//   title's towns (typed on Print titles, else read from the website) to that list's towns. It shows, per title, the
//   towns found with their zips and the towns not in the list. Make footprint saves one group ("<publisher> footprint"),
//   sets it as the footprint and gives each print title its towns' lines as coverage, in one pass. Towns not found are
//   left out and named. Reached from the prospects table (Footprint column "Not chosen · Build") and the Overview's
//   Print titles card. A prospect that already has a footprint is not touched.
// v1.0.51 (22 Dec 2026): ADD READS THE SITE, AND THE LIST SHOWS THE RECORD. Jeff, 22 Dec: "since you already asked me
//   for the URL… why wouldn't we just proactively do that?" and "on the table… you see whether… the publisher record
//   exists or not… a green dot or a red dot". Add prospect with a website now runs Fill from website at once (same
//   blank-fill and To decide rules; nothing goes to Webflow). The prospects table gains a Record column: green dot when
//   a PUBLISHERS record was created or linked, red when there is none.
// v1.0.50 (22 Dec 2026): THE COUNTS CAN BE TYPED. Jeff, 22 Dec (flipbooks with downloads off are read page by page in
//   Chrome and counted, so the numbers must land in Quill by hand, and anyone can correct the reader): an opened issue
//   row shows every count as a field: ads by size (full, half, third, quarter, eighth, strip, other), text ads by
//   category (one per line, "Dining Guide: 58"), real estate listings, agents, calendar events, event announcements,
//   house ads. A changed field gets the gold edge; the house save rail saves them with the typed articles. A saved
//   change marks the issue's counts "corrected by hand" (who and when), beside the source it came from.
// v1.0.49 (22 Dec 2026): THE PROSPECTS LIST ON IX-TABLE. Jeff, 22 Dec: "Headers should never be truncated. we need
//   alignment between Headers and the values. delete the subtext in Assigned Post Hygiene column. And what does that
//   header even mean. Is it doing double duty? … if we have an ix-table series … then use it."
//   · The list is now an IxTable (ix-table v1.1.0, already on the page): header and value share one column class, so
//     numbers and their headers both sit right; widths are declared once; every header shows in full.
//   · Columns: Publisher · Footprint · Print titles · Scenarios · Emails in plan · Before hygiene · ⋯ · ›.
//     "Assigned · Post-hygiene (plan)" did double duty (which towns, and which count). It is now "Emails in plan": the
//     post-hygiene emails in the towns assigned to newsletters. Where the number comes from (linked print titles, or
//     the scenario) is the cell's tooltip, not a line under it. "Before hygiene" is the same towns before the cut.
//   · Add prospect and Edit name and website are a small form card above the table (they no longer sit inside a row).
//   · The ⋯ menu opens beside its button, outside the table's scroll box, so it is never clipped.
// v1.0.48 (22 Dec 2026): ONE READER. Needs ix-print-parse v1.2.4 and its address on the page
//   (QUILL_CONFIG.printParseWorker, else TA_CONFIG.printParseWorker, else the Assumption "Page reader address").
//   Jeff, 22 Dec: "we should use only one reader". The Content tab's Count from a PDF and Capture from screen no longer
//   ask the AI with their own words: every page goes to the Allocator's page reader (ix-print-parse /read-page), the same
//   rules, at the same settings, as an uploaded issue. Pages with homes also go to /extract re-page for the agents.
//   · Ads by size now as the Allocator sizes them: full, half, THIRD, quarter, eighth, strip. House ads are left out.
//   · Real estate: editorial listings plus homes in agents' ads; agents named from the homes read.
//   · Events: entries in event calendars only. Articles and ads that announce an event are kept apart as
//     "event announcements" (shown in the details, not counted) until Jeff rules on them.
//   · NEW Text ads (Jeff, 22 Dec): a directory of businesses (dining guide, camps guide) counts each entry as a text ad,
//     with the guide's heading as its category. Shown as its own column; categories in the details.
//   · NEW Ads inside ads: an ad holding several businesses' mini-ads (a shopping centre) is one ad of its size, and
//     the number of businesses inside is noted in the details.
//   · The Assumption "Pages per AI request" is retired (the reader takes one page at a time).
// v1.0.47 (22 Dec 2026): DELETE PROSPECT ALSO DELETES THE PUBLISHERS RECORD QUILL MADE. Needs ix-prospect v1.0.22. Jeff,
//   22 Dec: "if we're going to delete a prospect, we need to remove those records. Any CMS records we created." The
//   confirm says so by name; a record that was only linked stays and the confirm says that too. When Webflow refuses
//   (the record has titles or portal members) nothing is deleted and the reason shows.
// v1.0.46 (22 Dec 2026): CREATE PUBLISHER RECORD, built. Needs ix-prospect v1.0.21 with the WEBFLOW_TOKEN secret.
//   Jeff, 22 Dec: "let's build it now". Rulings: publisher only (no titles for now); the record goes live at once.
//   · ⋯ → Create publisher record opens a card on Overview listing exactly what goes into PUBLISHERS: the tile's
//     PUBLISHERS fields plus the slug and the inbxify relationship email (a shared Assumption, typed once). Business
//     phone, business email and the relationship email are required by the collection; a missing one is named and
//     Create stays off until it is there (fill it on the tile, or type the email on the card).
//   · Create live in PUBLISHERS writes it. If PUBLISHERS already has that name, nothing is written: the card lists the
//     match with Link to this one.
//   · Once made (or linked) the tile shows "Publisher record: <name> · live since <date>" and the menu item is gone.
// v1.0.45 (20 Dec 2026): CONTENT TAB REBUILT FROM A BLANK PAGE (v1.0.44's version is withdrawn). Needs ix-prospect v1.0.19 +
//   schema v1.0.12. Jeff, 20 Dec, the agreed spec and nothing else:
//   1 · PRINT ISSUE FACTS, one row per print issue: Articles (typed by Jeff, his judgment); Ads counted by size (full,
//     half, quarter, eighth, smaller); Real estate: separate listings and agents named; Events: strict calendar entries
//     only (an article that mentions a date is not an event). A short summary table; a row opens to its details.
//     Count from PDF / Capture from screen fills ads, real estate and events; articles stay typed.
//   2 · WEEKLY AND BIWEEKLY SIDE BY SIDE: one input, current-issue articles per send. For the issue it shows the sends
//     the issue covers each way (weeks in its months), the articles that uses, and whether the issue has enough.
//     Underneath, listed and left blank for now: events per send, real estate per send, archive articles per send.
//     No monthly.
//   Edits use the house save rail (gold edges, Save / Cancel).
//   Withdrawn from v1.0.44: the 12-month grid, title assumptions, AT(), the Per title table on Assumptions, the article
//   length rules.
//   Jeff, 20 Dec, same day: "we never use the full Footprint email avail - the Footprint is merely a filtering mechanism.
//   What each title needs to use is the assignment of towns within the set Footprint to titles, currently under Scenarios."
//   · The prospects list and the prospect header now give the ASSIGNED number: the sum of the print titles' scenario
//     newsletters where titles are linked, else the scenario with the most placed (named). The footprint's own total is
//     shown only as "to choose from".
//   · Each title's Content grid shows its assigned audience from its linked scenario newsletter.
// v1.0.43 (20 Dec 2026): FILL BLANKS ONLY; DISAGREEMENTS COME FOR A DECISION. Jeff, 20 Dec: "I will likely use BOTH read from
//   website and screenshots. We need to ensure we do not overwrite the entire set of fields but only fill in ones that are
//   blank. And if there is a disagreement between an observed value and one already filled in - bring that for
//   adjudication." One merge (pubMerge) serves Fill from website and Read a screenshot alike:
//   · a blank field takes the observed value (gold, as a proposal);
//   · the same value (ignoring case, spacing, punctuation, https://www.) is left alone;
//   · a different value is NOT written: it goes to "To decide" on the tile, showing what is saved and what was seen and
//     where, with Keep and Use. Undecided items keep the saved value when you Save publisher.
//   · This covers the PUBLISHERS fields, the address, each person's role / email / phone, and each print title's
//     circulation, frequency and towns. Notes are added to, never replaced.
//   · Fill from website no longer writes the publisher fields, address or people itself: Save details keeps what the site
//     says about print titles and back issues, then hands the rest to the merge.
// v1.0.42 (20 Dec 2026): THE PUBLISHER TILE MIRRORS PUBLISHERS; SCREENSHOT TRANSCRIBER. Jeff, 20 Dec: the Overview publisher
//   tile "needs to show the same fields as is in Publisher CMS Collection but limited to those fields we can glean from
//   either a web URL OR … a transcriber that accepts a paste of a screenshot … that adds more info" (a Vicinity masthead).
//   · PUB_FIELDS: the PUBLISHERS fields that a website or a screenshot can tell us, in the CMS's own order and names, each
//     carrying its Webflow slug for the day a prospect becomes a publisher record (HC-P-QPR4-1). Kept in profile.pub.
//     Fields with no outside source (Memberstack ids, Mailchimp, seeds, folders, switches) are left out on purpose.
//   · The tile shows those fields as one grid, then Address, People, Print titles from the website, Back issues, PDF folder.
//   · Read a screenshot: paste or drop a picture (masthead, contact page, media kit page). The AI fills the PUBLISHERS
//     fields it can read, the address and the people, and for each print title it names: circulation, towns, frequency,
//     and distribution / next issue / deadlines as notes. Everything lands as a proposal: changed fields gold, the house
//     save rail appears, Save writes the tile and the print-title facts (Intel) together; Cancel puts it all back.
//   · Edit: the same fields typed by hand, same rail.
//   · Fill from website now also asks for the contact name, scheduler, logo, YouTube and TikTok; it fills empty fields
//     and keeps anything already typed or read from a screenshot.
// v1.0.41 (20 Dec 2026): THE PAGE TITLE LIKE ONBOARDING. Jeff, 20 Dec: "I want the word Prospecting, just like it looks like
//   Onboarding, with the V, whatever version it is, there." The page opens with the ps-shell title row: "Prospecting" in
//   the serif heading with the ⓘ version badge beside it; the badge leaves the tab row. (The tab look itself is now
//   shared: quill-performance-v1.2.5.css gives every Quill page Prospecting's small-capital tabs.)
// v1.0.40 (20 Dec 2026): ASSUMPTIONS TAB; ISSUE HISTORY. Needs ix-prospect v1.0.18 + schema v1.0.11.
//   Jeff, 20 Dec (voice): "use a uniform set of analysis rules across multiple publishers … all I'm really doing in Quill
//   is storing my assumptions … they can be tucked into workers if they need to be, but they need to also be at minimum
//   reported on Quill as my prospecting assumptions, and possibly editable"; and look back 12 months of each title's
//   issues to see the real publishing pattern (Vicinity: monthly, with combined Summer and Winter issues), because the
//   period an issue has to last changes what a weekly newsletter needs.
//   · ASSUMPTIONS (fourth top tab, beside FAQs): every rule the prospecting work uses, with its value, what uses it and
//     why. Quill-side rules are editable and the code reads them from here (ASSUME_DEFS gives the defaults); rules that
//     live in a Worker are listed read-only with the value in use. Saved with the gold rail (ix-prospect settings key
//     "assumptions").
//   · ISSUE HISTORY (Intel): paste screenshots of the publisher's Issuu shelf (or paste a list); the AI reads each cover's
//     title, issue name and the months it covers; issues are matched to print titles. Each title gets a month strip
//     for the look-back window, its issue count, its longest period in weeks and a pattern line, with "Use as
//     frequency". Saved with Intel (profile.issues).
// v1.0.39 (20 Dec 2026): THE GOLD SAVE RAIL ON INTEL AND PRINT COVERAGE; PUBLISHER DETAILS BACK ON OVERVIEW.
//   Jeff, 20 Dec: "bring the publisher information back from Intel and put it back on the overview as the first set of
//   tiles"; and the Intel page must use our consistent save method: "the gold bar to appear, not to be fixed, but to
//   appear when we have dirty cells". Intel and Print coverage now use ix-save-rail (the house gold bar, fixed to the
//   bottom of the window) and it is drawn only while something is changed; the Save/Cancel buttons inside the pages are
//   gone. Typing that makes the page clean again takes the rail away.
// v1.0.38 (20 Dec 2026): INTEL TAB; SLIM OVERVIEW; PRINT TITLES WITHOUT A FOOTPRINT. Jeff, 20 Dec (voice):
//   "a new tab called Intel … things we find like the media kits and what it's telling us … circulation sizes pulled
//   out specifically … or leaving it at a place where I can edit … intel from conversations … about prices they
//   charge … a pretty flexible opener that lists these things, possibly categorized"; "the overview … should show the
//   publisher's name and titles"; "the titles should come up next to Overview"; titles from a screenshot rather than
//   mining.
//   · Tabs (by key now): Overview · Print titles · Intel · Footprint · Scenarios · Proposals · Notes · Communication
//     History.
//   · OVERVIEW: one card of print titles (name, frequency, circulation, towns, coverage). The publisher details moved
//     to Intel.
//   · INTEL: Publisher details (Fill from website, Drive folder) · Print titles table you can edit (circulation,
//     frequency, towns, notes) · Media kits ("Read media kits": PDFs the website links to are read and proposed into the
//     table and as intel items) · Intel items (category, what was learned, source; filter by category; add, edit,
//     delete). Everything you change is gold until Save intel; Cancel puts it back. Stored on the prospect's profile.
//   · PRINT TITLES works before a footprint is chosen: the import (a screenshot of the titles page, pasted words or a web
//     address) proposes print titles; coverage rows appear once a footprint is chosen.
// v1.0.37 (20 Dec 2026): TOWNS FOR EVERY PRINT TITLE. Needs ix-prospect v1.0.17. Jeff, 20 Dec: some titles came back with
//   their towns and some without; "if we're going to show the cities and towns that they serve, we should try to be
//   consistent". Fill from website now reads up to 8 of the site's pages, picking first any page whose link names one
//   of the print titles (found or already here), then contact, about and the like; and it reads up to 4 of the site's
//   own PDFs that look like media kits, flyers, rate cards or coverage maps (ix-prospect /vl/fetch-file), which is where
//   publishers list each title's towns. Every title is asked for its towns; a title whose towns were not found says so
//   in the review ("towns not found") instead of showing nothing.
// v1.0.36 (20 Dec 2026): PRINT TITLES MATCH BY NAME, LOOSELY. Jeff, 20 Dec: Fill from website called "Suburban Essex" and
//   "Livingston" new although "Suburban Essex Magazine" and "Inside Livingston" were already there. Names now match when
//   they are the same after dropping filler words (TITLE_FILLER: the, magazine, inside, of, and, …) and punctuation, or
//   when every remaining word of one is in the other. The review says "matches <existing name>" and nothing is added for
//   it. The same matching is used when the import proposes coverage.
// v1.0.35 (20 Dec 2026): PUBLISHER MINER. Needs ix-prospect v1.0.16 + schema v1.0.10.
//   Jeff, 20 Dec: give the publisher's website and fill the prospect's record; the main aim is finding the back issues
//   (Issuu, flipbooks, PDFs) for a 12-month PDF analysis of every title. Ruled: miner first, then the issue list, then
//   the PDF Analysis tab; PDFs live in a Google Drive folder per prospect.
//   · ⋯ "Fill from website" (and the Overview's Publisher panel): Quill reads the home page and up to 5 of its own
//     pages that look like contact, about, advertising, magazines or past issues (through ix-prospect /vl/fetch-page),
//     collects links to flipbook hosts (FLIP_HOSTS) and PDFs, and the AI (MINE_MODEL) proposes: address, phone, emails,
//     contacts, print titles with the towns each names, social pages and where the back issues live.
//   · The proposal shows for review (nothing saved yet). Save details stores it on the prospect; "Also add print
//     titles" makes the ones not already there (no coverage yet).
//   · Overview gains a Publisher panel: address, phone, emails, contacts, back-issue links, and the prospect's Google
//     Drive folder for PDFs (paste its link once).
//   HARDCODING (provisional): HC-P-QPR3-1 FLIP_HOSTS; HC-P-QPR3-2 MINE_MODEL + prompt; HC-P-QPR3-3 the page-picking words
//   and the 5-page limit.
// v1.0.34 (19 Dec 2026): FOOTPRINT · PRINT TITLES · SCENARIOS AS THEIR OWN TABS. Needs ix-prospect v1.0.15 + schema v1.0.9.
//   Jeff, 19 Dec: the footprint narrows a vendor list to this publisher's zips; then the zips each print magazine covers
//   today (a fact); then scenarios, the sales options for how newsletters could combine the footprint's zips. "Go with
//   your proposal": coverage lives on each print title; a scenario may put a zip in two newsletters (amber); the
//   footprint stays a chosen group.
//   · Prospect tabs: Overview · Footprint · Print titles · Scenarios · Proposals · Notes · Communication History.
//     Sales Planning and its step 3 ("Make print titles from a scenario") are gone: coverage feeds scenarios now.
//   · FOOTPRINT: choose the group (as before) and see its lines: Town · Zip · routes · Post-hygiene · Pre-hygiene.
//   · PRINT TITLES: the import (web address, words, pictures) proposes each magazine's coverage; one row per footprint
//     line with tags for every print title covering it (click to tick titles on or off); each title is a box with its
//     full name and total (Rename, Remove); + Add print title. Changes are gold until Save coverage (Discard puts them
//     back). Shared lines are amber. Print titles with no coverage yet that were linked to a scenario or a group get a
//     one-click "Copy their zips". Towns a title covers that are not in the footprint are listed.
//   · SCENARIOS: as before, plus "+ New scenario from print titles" (one newsletter per print title, its coverage
//     ticked).
// v1.0.33 (19 Dec 2026): PRINT TITLES TAKE THEIR ZIPS FROM THE SCENARIO. Needs ix-prospect v1.0.14.
//   Jeff, 19 Dec: "Why is assigning this important, when I just went through the assignor table". Print titles typed in by
//   hand before a scenario existed were not linked to it, so "Zips from" asked for a group.
//   · Step 3 now LINKS hand-made print titles whose names match the scenario's newsletters (case and spaces ignored) and
//     makes only the rest. The button says what it will do: "Link 4 print titles", "Link 2, make 1".
//   · "Zips from" on a hand-made print title also lists the saved scenarios' newsletters ("Scenario A · Inside
//     Livingston"); pick one and Save to link it. A newsletter with the same name as the title is listed first.
// v1.0.32 (19 Dec 2026): IMPORT COVERAGE, SHARED LINES, A DENSE LIST VIEW. Needs ix-prospect v1.0.13.
//   Jeff, 19 Dec: "I want to be able to provide you with a URL or a pasted pic, and have you create Titles and mine the page
//   to provide a selection of zip codes and propose the zip assignment to the Title. With Renna Media as the goal. This
//   also means we need the ability to more densely display Town, Zip-Route, Post-Hygiene Count and 30 titles."
//   Then: "We have to allow multi assign with future adjudication manually using Routes. Inside Livingston mag and another
//   both serve Livingston for Vicinity Media."
//   · IMPORT (Sales Planning, step 2): "Import print titles from a page or picture". Give a web address (read through
//     ix-prospect /vl/fetch-page), paste the page's words, and/or paste or drop pictures (screenshots of a coverage page).
//     The AI (Anthropic proxy, IMP_MODEL) finds each print title and the towns it covers and places the footprint's lines
//     under every title that covers their town. The result is a NEW, UNSAVED scenario ("Imported · <source>"), opened in the
//     List view: review it, then Save scenario; step 3 "Make print titles" then makes the titles as before. Towns a title
//     covers that are not in the footprint are listed under the import band, with a link to Groups to add them.
//   · SHARED LINES: a line may sit in more than one newsletter. Ticks no longer move a line, they add or remove it. A shared
//     line is marked amber; each newsletter counts it in full, and a "Shared" tile shows how much is counted twice. Settling
//     a shared zip by routes comes later.
//   · LIST VIEW: one row per line — Town · Zip · routes · Post-hygiene · Print titles (the names of every newsletter the
//     line is in; click to tick them on or off in a menu). Above it, each newsletter is a chip with its full name and total
//     (click for print titles, Type a name, Remove). Columns or List is chosen per scenario; List opens first when a scenario
//     has more than 4 newsletters. With more than 6 newsletters the scenario's header shows one summary tile instead of one
//     tile each.
//   HARDCODING (provisional): HC-P-QPR2-x IMP_MODEL, the import prompt (IMP_SYSTEM, impPrompt), the 4 / 6 newsletter
//   thresholds, picture downscale 1,800 px.
// v1.0.31 (19 Dec 2026): ONE CONTROL PER NEWSLETTER COLUMN, FULL NAME SHOWN. Jeff: "I want to see the full name of the
//   Print Title. no overflow visible. this is a crappy UX". The typed box, the separate ▾ and the × are replaced by one
//   button that shows the whole name (it wraps onto a second or third line, never cut off) with a caret. Clicking it
//   opens one menu: the prospect's print titles (pick one), "Type a name" (opens a wrapping box on the spot: Enter or
//   click away keeps it, Esc puts it back), and "Remove this newsletter". A changed name gets the gold border.
// v1.0.30 (19 Dec 2026): PICK A NEWSLETTER NAME FROM THE TITLES. Jeff: "I'd like the Newsletter selector to provide a
//   drop-down of Titles if they exist on the page as well as a typed in one". Each newsletter column head in a scenario
//   keeps its typed name box and gains a ▾ when titles exist: it lists the titles of every prospect whose footprint is
//   this scenario's group (the same titles the prospect's Titles panel shows, read from ix-prospect, not the CMS).
//   Also (Jeff, 19 Dec): a prospect's titles are called "Print titles" everywhere on screen, so they are not confused
//   with the TITLES collection a publisher gets on signing. Code names and Worker routes are unchanged.
//   Picking one fills the name, marked changed in gold like typing; a title already naming another column is shown
//   "in use" but can still be picked. Typing works as before. Nothing new is saved: the name is the newsletter's name.
// v1.0.29 (19 Dec 2026): NO MESSAGE LINE ABOVE THE PROSPECT'S NAME. Jeff: "Get rid of this message thing above the
//   prospects name". Inside a prospect, messages show as a small dark toast at the bottom right; a success clears itself
//   after 4 s, a problem stays until Dismiss. Messages are cleared when you open a prospect, go back, or change tabs, so a
//   message from one place (e.g. Saved the FAQ) no longer follows you somewhere else. Companion CSS v1.0.31.
// v1.0.28 (19 Dec 2026): THE PROSPECT'S FOUR TABS, NAMED.
//   Jeff, 19 Dec: "Tab 1 - Overview (default); Tab 2 - Sales Planning (move the scenario stuff here for now);
//   Tab 3 - Notes (move the note here - and delete from [the top]); Tab 4 - Communication History".
//   · Overview (opens first): four read-only panels — Footprint (group, post- and pre-hygiene), Scenarios (each with its
//     letter, name and newsletters' post-hygiene), Titles (each with where its zips come from and its post-hygiene),
//     Note (its first lines). Each panel's link opens the tab where it is changed.
//   · Sales Planning: Footprint, Scenarios and Titles (steps 1 to 3), as before.
//   · Notes: the note, read or edit (Save, Cancel). It is gone from under the name, and "+ Add a note" is gone from the
//     facts line. ⋯ Add note / Edit note opens this tab.
//   · Communication History: not built yet.
//   Jeff, 19 Dec: "Add between tab 2 and 3 a new tab: Proposals" — Proposals is tab 3 (not built yet); Notes is 4,
//   Communication History 5.
//
// v1.0.27 (19 Dec 2026): SPEAK THE FAQ; IMPROVE BOTH; THE PROSPECT AS ITS OWN BLOCK WITH FOUR TABS.
//   Jeff, 19 Dec (voice): "allow me to speak the prompt as opposed to type it in. Speak the FAQ, speak the answer. And
//   ask you to come up with better wording of the FAQ and better wording of the answer."
//   · A microphone button beside Question and beside Answer: speak, the words land in the box (Chrome's own dictation,
//     a short tone on start and stop); press again to stop.
//   · "Improve both" (purple): two suggestions, each a better question with a better answer, from what is in the boxes;
//     Use this puts both in the card as changes. "Write or refine the answer" still opens the full studio.
//   "when we open the prospect … the prospects, vendor list, FAQs row … should be hidden … some ceremony around the
//   actual prospect itself, maybe with an entire field background … a new set of tabs inside … a placeholder of 4 tabs
//   using our tab system."
//   · With a prospect open, the top tab row is hidden; "← Prospects" sits above a white block holding the prospect:
//     name, facts, note, then four level-1 tabs (Tab 1 to Tab 4, names to come). Tab 1 holds Footprint, Scenarios and
//     Titles; the others say "Not built yet". Messages show at the top of the block.
//
// v1.0.26 (19 Dec 2026): FAQs, THE THIRD TAB.
//   Jeff, 19 Dec (voice): "a third subtab next to vendors, which is FAQs … FAQs that I can copy and paste into sales
//   decks … enter them with questions and answers … an AI affordance [like] pub planning, where I can type something in
//   and then you can refine it". Needs ix-prospect v1.0.12 (faqs). Loads ix-ai v1.5.0 and ix-ai-studio v1.0.5 (the IPP
//   Words studio) on Quill.
//   · Tabs: PROSPECTS · VENDORS · FAQS.
//   · The list: number, question (bold), answer; Copy on each (question, then answer); Copy all (numbered); ⋯ Edit,
//     Move up, Move down, Delete FAQ.
//   · Add FAQ / Edit opens a card with Question (300 max) and Answer (4,000 max), gold when changed; Save FAQ and Cancel
//     on the gold save rail (ix-save-rail, Quill Rules §5).
//   · ✦ beside the question and "✦ Write or refine the answer" open the AI studio: attempts from your words, Refine,
//     steering chips (Shorter, Plainer, Answer first, More confident, For a slide). Use puts the words in the card as a
//     change; Save FAQ writes them. The studio calls the same Anthropic proxy as T-A: QUILL_CONFIG.anthropicProxy.
//   · The studio's standing instruction for FAQs lives in this session only (not stored).
//
// v1.0.25 (19 Dec 2026): HOUSE TABS; "ADD PROSPECT"; CREATE PUBLISHER RECORD (NOT BUILT YET); NO NOTE IN THE LIST.
//   Jeff, 19 Dec (voice): "do we already have a sub tab design to use in Quill? If so, we should just use it" — yes:
//   ix-header §U's two levels. Level 1 (Prospects, Vendors): Josefin capitals 12, 1.4px tracking, light text, the open
//   tab in ink with the 3px coral bar (--ix-here), 28px gap, one hairline. Level 2 (Vendor lists, Find zips, Groups):
//   one joined set of 160 x 36 segments, white, the open one ink. Copied as values here because Quill loads ps-shell,
//   not ix-header (Quill Rules §5); tokens from ix-tokens-portal-look.
//   "the button should be add prospect, not add publisher. The drop down should say create a publisher record. And
//   that kind of takes you from prospecting to a sale." — Add prospect; Delete prospect; the ⋯ menus gain "Create
//   publisher record", shown as not built yet (lighter, hollow ring) until what it creates is settled.
//   "I don't need the note in the publisher name. That's busy." — the Prospects list no longer shows the note; it stays
//   on the prospect's page.
//
// v1.0.24 (19 Dec 2026): TWO TABS — PROSPECTS AND VENDORS.
//   Jeff, 19 Dec (voice): "The subtab will only have two tabs. One is called prospects, the other one will have vendors.
//   And then find zips, groups will go under vendors."
//   · The bar: PROSPECTS · VENDORS. Vendors opens a second row under the bar — Vendor lists · Find zips · Groups —
//     a square three-part switch; Vendors remembers which of the three was open last.
//
// v1.0.23 (19 Dec 2026): ONE SLIM HEADER.
//   Jeff, 19 Dec: "You see prospecting in the top, then you see prospecting, then a really shitty looking tab system,
//   then you see prospects, then you finally see what you're getting at. The spacing is awful."
//   · The big "Prospecting" title is gone (Quill's own tab row already says PROSPECTING).
//   · One bar: the four sub-tabs in small capitals on the left (active one underlined); on the right the counts and
//     Refresh, then the ⓘ version badge. Messages ("Note saved…", errors) show in that same spot with Dismiss.
//   · The post-hygiene key line is gone from the header; every number column still says "Post-hygiene (plan)" and
//     "Pre-hygiene", and hovering those headings explains them.
//   · Prospect page: "← Prospects" small above the name (no second copy of the name), then the name, the facts line,
//     the note. Links there no longer pick up the site's large serif link style.
//
// v1.0.22 (19 Dec 2026): THE PROSPECT PAGE HEADER, REDONE.
//   Jeff, 19 Dec: "Improve this design - it is a bad UX. for one - the breadcrumb should not push the NAME to the right!"
//   · Breadcrumb on its own small line: "Prospects / <name>" ("Prospects" goes back to the list).
//   · The name on its own line at the left edge; ⋯ at the right (Edit name and website, Add/Edit note, Delete
//     publisher). Edit name and website opens two fields in place, with Save and Cancel.
//   · One facts line under the name: website (opens in a new tab, shown without https:// and the end slash), the
//     footprint's post-hygiene, scenarios, titles; "+ Add a note" when there is no note.
//   · The note: a quiet block under the facts (thin rule on its left, text up to 760 px wide), "NOTE · Edit note"
//     above the text. Editing gives the box under the label, Save and Cancel under it.
//   · Footprint step: the group's note no longer squeezes into that line (it stays on Groups); the line reads
//     "<post-hygiene> post-hygiene · <pre> pre-hygiene · Change zips in Groups".
//
// v1.0.21 (19 Dec 2026): A NOTE ON EACH PROSPECT (publisher), as well as on each group.
//   Jeff, 19 Dec, on the Prospects ⋯ menu: "dont see note". Publishers already keep notes in ix-prospect (no Worker
//   change for this part). Prospects list: the note's first line in grey under the publisher name; ⋯ has Add note /
//   Edit note, which opens the prospect's page with the note box. Prospect page: the Note sits under the heading
//   (Edit note / + Add a note; box gold when changed, Save, Cancel).
//
// v1.0.20 (19 Dec 2026): bold cells on Groups, Vendor lists, Find zips and the scenario tick table use qpr-b, not b.
//   Jeff's screenshot (19 Dec) showed the Groups rows pushed out of line by the live page's styling of td.b, as
//   Prospects was on 8 Dec. Nothing else changes.
//
// v1.0.19 (19 Dec 2026, Quill Prospecting S2) — A NOTE ON EACH GROUP.
//   Jeff, 19 Dec: "add the ability to add a Note to the Email Grouping affordance". Needs ix-prospect v1.0.11.
//   · Groups: a group with a note shows its first line in grey under the group name (the whole note on hover).
//   · Open a group: the Note sits above the Add box — the text with "Edit note", or "+ Add a note". Editing gives a
//     box (gold border once it differs from what is saved), Save and Cancel; up to 2,000 characters; emptying it and
//     saving removes the note. The ⋯ menu also has Add note / Edit note.
//   · The note follows the group onto a prospect's Footprint step.
//
// v1.0.18 (13 Dec 2026, Quill Prospecting S2) — POST-HYGIENE IS THE PLANNING NUMBER.
//   Jeff, 13 Dec: "We need the Email Avails to be the adjusted - post-hygiene - numbers! We need to show BOTH! but do
//   the count on the post-hygiene! We use Post-Hygiene to Plan! We need to make this CLEAR!"
//   · Everywhere in Prospecting the main number is "Post-hygiene (plan)", bold, first; "Pre-hygiene" sits beside it in
//     grey. A list delivered post-hygiene has no pre-hygiene figure, so that cell shows "—".
//   · Every total, tile, "Not placed", footprint line, group and scenario picker, note and Copy as text counts
//     post-hygiene. Vendor lists show both columns too.
//   · A key line under the tabs: post-hygiene = what we plan on; pre-hygiene = the vendor's count before the N% cut.
//   ("Actual available" is the old name for post-hygiene and is gone.)
//
// v1.0.17 (13 Dec 2026, Quill Prospecting S2) — USE A SCENARIO FOR THE TITLES.
//   Step 3 on a prospect's page: "Make titles from" a saved scenario of this footprint (select, gold when chosen),
//   "Make N titles" and Cancel; the names to be made are listed. One title per newsletter, named after it. Needs
//   ix-prospect v1.0.10. A title made this way shows "From Scenario A · <name>" in place of a group, and its zips,
//   email avails and actual come from that scenario's saved ticks, so it follows the scenario; its chevron lists the
//   towns and zips. Newsletters that already have a title from the same scenario are skipped. A deleted scenario or
//   a removed newsletter is named on the title row. Titles linked to a group work as before.
//
// v1.0.16 (12 Dec 2026, Quill Prospecting S2) — PROSPECTS FIRST; WORK INSIDE A PROSPECT.
//   Jeff, 12 Dec (voice): "let's bring prospects to be the tab number 1 … that's the starting point … I'm going after
//   Bergen Neighbors Media, and now I want to work inside that prospect to create scenarios." Needs ix-prospect v1.0.9.
//   · Tabs: Prospects, Vendor lists, Find zips, Groups. The Scenarios tab is gone; Prospects opens first.
//   · The Prospects list: Publisher, Footprint, Email avails (the footprint's), Scenarios, Titles, ⋯, chevron.
//     Clicking a publisher opens its page.
//   · A prospect's page: ← All prospects, the name and website, then three steps —
//     1 Footprint: the group holding the publisher's zips (select, gold when changed, Save / Cancel; stored on the
//       publisher). No group yet → a link to Find zips.
//     2 Scenarios: the scenario rows for that footprint, as before (tiles, tick table, Save / Discard per scenario).
//     3 Titles: the titles and their linked groups, as before.
//   · Leaving the page, or changing the footprint, waits while a scenario has unsaved changes.
//   Next (not built): "Use this scenario" makes the titles from a scenario's newsletters.
//
// v1.0.15 (8 Dec 2026, Quill Prospecting S1) — SCENARIO LETTERS.
//   Jeff, 8 Dec: "we need eyebrows SCENARIO A, SCENARIO B for order since we allow custom names". Each scenario row
//   has a small caps label above its name: Scenario A, B, C … in list order (oldest first, new ones last), then AA,
//   AB after Z. The letter is the row's place in the list, not stored, so deleting B makes C the new B.
//
// v1.0.14 (8 Dec 2026, Quill Prospecting S1) — ONE ROW PER SCENARIO, NEWSLETTERS AS TILES.
//   Jeff, 8 Dec, on v1.0.13: the summary table plus block headers was "repetitive and confusing". Now there is one
//   list: each scenario is one row — name (and Save changes / Discard changes under it when it has changes), then its
//   newsletters side by side as tiles (name, email avails, zips and actual), then a muted Not placed tile, ⋯, chevron.
//   The rows line up, so scenarios compare by reading down. The chevron opens the tick table under that row. The
//   separate summary table and "Show only this one" are gone; Open all / Close all stay.
//   · Prospects: bold cells use class qpr-b, not b. Something on the live page restyles td.b and pushed those cells
//     out of line (the white strips in Jeff's screenshots).
//
// v1.0.13 (8 Dec 2026, Quill Prospecting S1) — SCENARIOS STACKED, EACH WITH ITS OWN SAVE.
//   Jeff, 8 Dec: "New Scenario … would be below the current - we do not want to CLEAR the current for the new, we
//   need separate actions for that - discard, etc."; "not sure the bottom save rail will work"; "save multiple
//   scenarios and see them all or individually".
//   · Under the footprint: a summary of every scenario (one row per newsletter; the name jumps to that scenario),
//     then one block per scenario, stacked. Each block's header: name, a one-line summary, ⋯ (Rename, Duplicate,
//     Show only this one, Delete), the chevron (far right) to open or close it. Open all / Close all.
//   · + New scenario (below the last block) adds a new, unsaved block with its name field ready; nothing above changes.
//     Duplicate also adds the copy below. A new block is stored only when you press Save scenario; Discard drops it.
//   · Changes stay inside their own block: gold border on the block and the changed cells; Save changes and
//     Discard changes in the block header. Several blocks can hold changes at once. The fixed save bar is gone.
//   · Prospects: the publisher and title rows paint their hover and open colour on the whole row, so a cell pushed out
//     of line on the live page no longer leaves a white strip (Jeff's screenshot, 8 Dec). Actual available column 160 px.
//
// ============================================================
// INBXIFY — Quill · Prospecting tab (Vendor lists, Find zips, Groups, Scenarios, Prospects)
//
// v1.0.12 (8 Dec 2026, Quill Prospecting S1) — SCENARIOS: SPLIT A FOOTPRINT INTO NEWSLETTERS.
//   Jeff, 8 Dec: the first group is the footprint (it discards most of a vendor list); title groups are the result
//   of the analysis. In between, a canvas: "a table of zip codes and town names", newsletters 1 to N, "nothing more
//   than a tick mark, and then just the calculations are behind", duplicated (Jeff's proposal, Doug's) and looked at
//   "in a summary fashion". Needs ix-prospect v1.0.8 (scenarios).
//   · New sub-tab Scenarios, between Groups and Prospects. Step 1 Footprint (a saved group). Step 2 Scenario: a select
//     of this footprint's scenarios, ⋯ (Rename, Duplicate, Delete), New scenario (starts with two newsletters), and
//     Compare all N.
//   · The table: one row per town and zip of the footprint (its routes travel with it), newsletters across (names
//     are typed in the column heads; × removes one, + Newsletter adds one). A tick puts the row in that newsletter; a
//     row is in at most one; ticking a ticked cell takes it out. Totals underneath: zips, email avails, actual.
//     A line under the table counts rows in no newsletter against the footprint total.
//   · Changes are staged: changed cells and names show the gold border; a save bar (bottom right) has Save scenario
//     and Cancel. Switching scenario or making a new one waits until the changes are saved or cancelled.
//   · Compare: every scenario of the footprint stacked, one row per newsletter (zips, avails, actual), with rows in
//     no newsletter.
//   · The numbers are worked out here from the footprint group, so a scenario follows the group.
//   Later (not built): turn a chosen scenario's newsletters into title groups.
//
// v1.0.11 header follows.
// v1.0.11 (8 Dec 2026, Quill Prospecting S1) — THE PROSPECTS TAB, FIRST SLICE.
//   Jeff, 8 Dec: publishers, their titles, and each title's Zip Code Email Avails; a title's avails come from a
//   linked saved group (never zips typed twice). Content Analysis and Cadence Ideas come in later rounds.
//   Needs ix-prospect v1.0.7 (prospect_publishers, prospect_titles).
//   · Prospects lists publishers: name, website, titles, email avails and actual available (the sum of the linked
//     groups; a group linked to two titles counts twice), ⋯ (Edit name and website, Add title, Delete publisher),
//     chevron. Add publisher opens a row at the top (Save, Cancel); after saving, its Add title row opens.
//   · An opened publisher lists its titles: name, linked group (a select; a change shows the gold border with Save
//     and Cancel until saved), zips, avails, actual, ⋯ (Rename title, Open its group, Remove title). A title with a
//     group opens with its chevron to show the group's town lines, read only, and "Change these zips in Groups".
//   · Deletes use the confirm block in the ⋯ menu. Deleting a publisher or title never touches a group.
//
// v1.0.10 header follows.
// v1.0.10 (8 Dec 2026, Quill Prospecting S1) — A PROPER DELETE CONFIRM IN THE ⋯ MENU.
//   Jeff, 8 Dec: the second-click text ran out of the menu with no button shape. Delete list / Delete group now turns
//   the menu item into a confirm block inside the menu: a short question, a red Delete button (90 × 30 px, padded)
//   and a Cancel link that closes the menu. The delete runs only from that button.
//
// v1.0.9 header follows.
// v1.0.9 (8 Dec 2026, Quill Prospecting S1) — DELETE A LIST FROM A ⋯ MENU, AS FOR GROUPS.
//   Jeff, 8 Dec (screenshot, Delete this list marked): the opened list row no longer carries a Remove column. Each
//   list row has a ⋯ before its chevron with Find zips in this list and Delete list (click twice). The Counts column
//   is wide enough for its heading (90 px).
//
// v1.0.8 header follows.
// v1.0.8 (8 Dec 2026, Quill Prospecting S1) — GROUPS AS JEFF SHAPED THEM ON THE VENDOR LISTS PAGE (v2.0 to v2.2).
//   · Find zips, dark bar: a second line names the towns ticked (Closter 1 · Haworth 2) and a Show ticked only /
//     Show all rows switch that lists only the ticked rows, whatever the search says.
//   · After Save as group or Add to group, Groups opens on that group, the lines that gained rows are opened, and the
//     new rows are lit (pale gold) for 8 seconds; the status line says what was added and the new total.
//   · An opened group: one line per town AND zip, showing the zip number (a town in two zips is two lines; Jeff: never
//     several zips in a line). A line made of routes opens with the chevron; a one-row line shows its zip and route.
//   · Add box at the top of an opened group: type a zip or town (several, separated by commas); up to 12 matching rows
//     of the group's list not already in it are offered; click one to add it (POST /vl/groups/<id>/add), lit, with
//     the box kept and focused for the next.
//   · × on a row (shown on hover): click once for "Remove", again to take it out (POST /vl/groups/<id>/update
//     remove, ix-prospect v1.0.6).
//   · Rename group, Copy as text and Delete group move to a ⋯ menu on the group's row (Jeff: not front and centre).
//     Rename edits the name in place (Save, Cancel; Enter, Esc).
//
// v1.0.7 header follows.
// v1.0.7 (8 Dec 2026, Quill Prospecting S1) — RENAME A GROUP; CHANGE TOWNS IN GROUPS.
//   Jeff, 8 Dec: on Groups, after opening a group, rename it, and change towns there.
//   · Rename group (link beside Copy as text): the name becomes a gold-bordered field with Save and Cancel.
//   · Click a town in an opened group: on a town row it changes every row of that town in the group; on an opened
//     zip row, that row only. Save / Cancel, Enter / Esc. ix-prospect v1.0.5 POST /vl/groups/<id>/update stores it on
//     the group and in route_towns, so Find zips shows it too.
//
// v1.0.6 header follows.
// v1.0.6 (8 Dec 2026, Quill Prospecting S1) — AN OPENED GROUP SHOWS ONE ROW PER TOWN, WITH A CHEVRON.
//   Jeff, 8 Dec: the town subtotals and the rows under them read as repeated (Harrington Park's one zip showed twice);
//   routes will be unusual, so use chevrons to expand and contract.
//   · An opened group lists one row per town: zips (or the zip itself when the town has one row), routes, avails,
//     actual available. A town with more than one row has the chevron at the far right; clicking the row opens its
//     zips and routes under it (indented), clicking again closes it. A one-row town has no chevron and no repeat.
//   · Towns open closed.
//
// v1.0.5 header follows.
// v1.0.5 (8 Dec 2026, Quill Prospecting S1) — THE LIST PICKER ON ITS OWN ROW; TICKS ARE NEVER THROWN AWAY.
//   Jeff, 8 Dec: reaching for the search box he changed the list by mistake, and every tick was cleared.
//   · Find zips: step 1 "Vendor list" is its own white band (picker 520 px, gold border once chosen, no "Choose a list"
//     once one is chosen), 28 px above a wide rounded search bar with a magnifier, styled apart.
//   · Ticks belong to their list: changing the list keeps each list's ticks and brings them back on return.
//   · Ticks are saved in this browser (localStorage "qpr-ticks", listId -> row places) as they change, so a reload or a
//     slip keeps them. Saving or adding to a group, or Clear all ticks, empties that list's ticks. Needs ix-prospect
//     v1.0.4 (rows in a fixed order).
//   HARDCODING (provisional): HC-P-QPR1-10 the localStorage key "qpr-ticks".
//
// v1.0.4 header follows.
// v1.0.4 (8 Dec 2026, Quill Prospecting S1) — ADD TO A SAVED GROUP.
//   Jeff, 8 Dec: add to a group later. The dark bar on Find zips now also offers "Add to a saved group…" (the groups
//   saved from the list being searched, with their avails) and Add to group (POST /vl/groups/<id>/add, ix-prospect
//   v1.0.3). A zip and route already in the group is not added twice; the status line says how many were added and
//   skipped. The chosen group's box takes the gold border. Hidden when no group comes from this list.
//
// v1.0.3 header follows.
// v1.0.3 (8 Dec 2026, Quill Prospecting S1) — TICKS FIXED, TOWN EDITABLE, ALTERNATIVE TOWN, TOWN SUBTOTALS.
//   Jeff, 8 Dec: "I ticked off all of the Westwood zips, you only grabbed one"; 07675's routes are River Vale or Old
//   Tappan, not Westwood proper. Needs ix-prospect v1.0.2 (route_towns).
//   · TICKS: a row's key is now its own place in the list (the 5th value). v1.0.2 keyed rows by zip and route, so rows
//     sharing both (a list read before routes were split) collapsed into one tick.
//   · TOWN: click a town on Find zips to change it (gold-bordered field, Save, Cancel; Enter saves, Esc cancels). The
//     town is kept by ix-prospect for that zip and route (POST /vl/route-towns) and shown, in italics, in every list.
//     Clearing it, or typing the list's own town, goes back to the list's town. Search reads the town as shown.
//   · UPLOAD: an optional "Alternative town" column (guessed from a heading starting "Alt" or holding "alternat").
//     Its cell, when filled, wins over the Town column and the zip's town.
//   · GROUPS: saved with the town as shown, ordered by town; an opened group shows a subtotal row per town first.
//
// v1.0.2 header follows.
// v1.0.2 (8 Dec 2026, Quill Prospecting S1) — A ZIP CELL THAT CARRIES ITS CARRIER ROUTE IS SPLIT.
//   Jeff, 8 Dec (Stirista sheet): rows like "07675-C013" hold the zip and the carrier route in one cell. v1.0.1 kept
//   only the digits, so every route row became a "Whole zip" row of 07675 (and "7675-C013" became 76750). Now:
//   · fixZip takes the digits before any dash or space (07675-1234 -> 07675; 7675-C013 -> 07675).
//   · routeIn reads a route after the zip: a letter and three digits (C013, R002, B001, H001), with a dash, space,
//     slash or underscore between, or none. A Carrier route column, when matched, wins over the zip cell.
//   · The preview shows the split route; the summary says how many rows carry a route.
//   HARDCODING (provisional): HC-P-QPR1-9 the route pattern (letter + 3 digits, USPS carrier route form).
//
// v1.0.1 header follows.
// v1.0.1 (8 Dec 2026, Quill Prospecting S1) — THE TOWN COMES FROM THE ZIP.
//   Jeff, 8 Dec: on import, fill in the town that goes with each zip. Needs ix-prospect v1.0.1 (zip_towns).
//   · Upload preview: rows with no town show the town ix-prospect knows for the zip (GET /vl/towns), in italics with
//     "from zip" in the heading, so the match is visible before saving. A town in the file is kept.
//   · After saving, the status line says how many rows had their town filled from the zip, and how many zips are
//     still without a town (not in zip_towns).
//   · Lists read before v1.0.1 keep whatever town they were stored with.
//
// v1.0.0 header follows.
// v1.0.0 (8 Dec 2026, Quill Prospecting S1) — VENDOR LISTS IN QUILL.
//   Jeff, 3 Dec: upload the current files from each list vendor, see them, search them, tick zips (Closter, Demarest,
//   Haworth …), group them for a prospect and see the sum of avails. Jeff, 8 Dec: build it into Quill now. This is the
//   artifact page "Quill · Vendor Lists" v1.1 moved into Quill, with its store moved to the ix-prospect Worker (D1).
//   Registers into quill-home v2.0.2+ as the Prospecting tab (window.QuillShell / window.QUILL_TABS).
//   · SUB-TABS. Vendor lists (opens first) · Find zips · Groups · Prospects (grey: publishers and titles, not built).
//   · VENDOR LISTS: one row per uploaded file, shared by every publisher. Upload vendor list opens the upload window:
//       vendor (ix-prospect vendors table) · list date · audience (audiences table; "Type my own…" adds one, offered
//       from then on, Jeff 3 Dec) · counts post- or pre-hygiene · a CSV or Excel file · column match (zip, avails,
//       town, carrier route; guessed from the headings, changeable) · preview and totals · Save list.
//       Rows are sent 2,000 at a time with a progress bar; the list shows only when every row is stored.
//       A list's chevron opens its column match, Find zips in this list, and Delete (asks twice).
//   · FIND ZIPS: choose a list, search zips or towns (several at once, separated by commas), tick rows (or all shown),
//       a dark bar keeps zips, email avails and actual available. Name the group and Save as group.
//   · GROUPS: every saved group, its totals, its zips when opened, Copy as text, Delete (asks twice).
//   · Pre-hygiene counts are cut by ix-prospect's preCut (default 25%) for actual available.
//   · ⓘ on the title row (IxInfo.badge).
//   Companion CSS: quill-prospecting-v1.0.11.css (with quill-performance-v1.2.0.css for the sub-tabs, status, table).
//   Excel files are read with SheetJS 0.18.5, loaded from cdnjs only when an Excel file is dropped.
//   HARDCODING (provisional): HC-P-QPR1-4 the ix-prospect address default (QUILL_CONFIG.prospectUrl overrides);
//   HC-P-QPR1-5 the column-guess patterns and the zip-state ranges (stateOf); HC-P-QPR1-6 the SheetJS address;
//   HC-P-QPR1-7 the words (W).

(function () {
  'use strict';
  var FILE = 'quill-prospecting-v1.1.5.js', VERSION = '1.1.5';
  var QC = window.QUILL_CONFIG || {};
  var CFG = {
    url: String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, ''),     // HC-P-QPR1-4
    xlsx: 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',                         // HC-P-QPR1-6
    send: 2000, page: 100
  };
  var W = {                                                                                                // HC-P-QPR1-7
    title: 'Publishers', notBuilt: 'Not built yet.',
    prospects: 'Prospect publishers, their print titles, zip avails, content analysis and cadence ideas, from the Prospecting mockup v0.9.',
    noLogin: 'Not logged in: sign in to Quill again.',
    reading: 'Reading vendor lists…',
    noLists: 'No vendor lists yet. Use Upload vendor list.',
    noGroups: 'No groups yet. Tick zips in Find zips and save them as a group.'
  };

  var S = { el: null, api: null, mode: 'pages', pFil: 'All', sub: 'prospects', fpStage: null, faqs: [], fq: null, fqStanding: '', faqMissing: false, fqSugg: null, fqBusy: false, mic: '', pTab: 'sales', mkSc: '', iw: null, ifil: '', iedit: '', iadd: false, meta: { vendors: [], audiences: [], preCut: 0.25 }, lists: [], groups: [], rows: {}, scens: [], scGroup: '', scW: {}, scOpen: {}, scNewKeys: [], scSeq: 0, scRen: '', scView: {}, cov: null, mine: null, imp: { open: false, url: '', text: '', imgs: [], busy: false, out: [], note: '', res: null }, pubs: [], openPub: '', openTitle: '', pAdd: false, pEdit: '', tAdd: '', tEdit: '', tg: {}, fv: {},
    openList: '', openGroup: '', gNote: '', gNoteDraft: '', pNote: '', pNoteDraft: '', openTowns: {}, rt: {}, flash: {}, gq: {}, menu: '', sugg: [], loading: false, error: '', note: '', noteBad: false,
    F: { list: '', q: '', page: 0, picked: {}, shown: [], byList: {}, restored: {}, only: false } };
  var IMP = null;

  var reg = { key: 'prospecting', draw: draw };
  if (window.QuillShell && window.QuillShell.register) window.QuillShell.register(reg.key, reg.draw);
  else (window.QUILL_TABS = window.QUILL_TABS || []).push(reg);

  // ── v1.1.0: the six steps of a publisher's page (HC-P-QRO-7). A tool's key is its old tab key ──
  var STAGES = [
    { k: 'overview', name: 'Overview', tools: [['sales', 'Timeline'], ['ov', 'Publisher details'], ['notes', 'Notes and files']] },
    { k: 'research', name: 'Research', tools: [['pt', 'Print titles'], ['content', 'Issue content'], ['rev', 'Print revenue'], ['intel', 'Intel']] },
    { k: 'coverage', name: 'Coverage', tools: [['fp', 'Available areas'], ['sc', 'Scenarios'], ['ll', 'Launch list'], ['fc', 'Final counts']] },
    { k: 'proposal', name: 'Proposal', tools: [['prop', 'Pricing and decks'], ['of', 'Order form']] },
    { k: 'onboarding', name: 'Onboarding', tools: [['mk', 'Create publisher'], ['ck', 'Checklist'], ['dom', 'Title domains'], ['aud', 'Send areas'], ['iss', 'Past issues']] },
    { k: 'titles', name: 'Titles', tools: [['tl', 'Live titles']] }];
  var LAUNCH = { ll: 'list', fc: 'counts', of: 'order', ck: 'check' }, ONB = { dom: 'domains', aud: 'audience', iss: 'issues' };
  function stageOf(tab) { return STAGES.filter(function (g) { return g.tools.some(function (x) { return x[0] === tab; }); })[0] || STAGES[0]; }
  function inPage() { return S.mode === 'pages' && !!(S.openPub && pubById(S.openPub)) && (S.sub === 'prospects' || S.sub === 'find' || S.sub === 'groups'); }
  function openPage(id, tab) { S.sub = 'prospects'; S.pTab = tab || 'sales'; S.iw = null; S.note = ''; S.menu = ''; S.openPub = id; S.fpStage = null; S.scOpen = {}; paintView(); paintStatus(); window.scrollTo(0, 0); }
  window.QuillPublishers = {
    mode: function (m, sub) {                    // 'pages' = the Publishers tab; 'shelf' = Library or Settings shows one of the shared screens
      if (!S.el) return;
      if (m === 'shelf') { if (S.mode !== 'shelf') S.back = S.sub; S.mode = 'shelf'; S.menu = ''; showSub(sub); paintStatus(); return; }
      if (S.mode === 'shelf') { S.mode = 'pages'; S.menu = ''; showSub(S.back === 'find' || S.back === 'groups' ? S.back : 'prospects'); if (!S.openPub && S.sub !== 'prospects') showSub('prospects'); paintStatus(); }
    },
    open: function (p) {                         // from Home: a PUBLISHERS row { id, name }
      var go = function () { var P = S.pubs.filter(function (x) { var q = rosterOf(x); return q && q.id === p.id; })[0];
        if (P) openPage(P.id); else { S.openPub = ''; S.pFil = 'All'; showSub('prospects'); note(esc(p.name) + ' has no page yet. Press Add page on its row.'); } };
      if (S.loading || !S.pubs.length) S.openWant = go; else go();
    }
  };
  window.addEventListener('quill:roster', function () { if (S.el && S.mode === 'pages' && S.sub === 'prospects' && (!S.openPub ? !S.pAdd && !S.pEdit && !S.menu : S.pTab === 'tl')) paintView(); });

  // ── helpers ──────────────────────────────────────────────
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return (Number(n) || 0).toLocaleString('en-US'); }
  function day(d) { if (!d) return ''; var x = new Date(String(d).length === 10 ? d + 'T12:00' : d); return isNaN(x) ? '' : x.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function colg(ws) { return '<colgroup>' + ws.map(function (w) { return '<col' + (w ? ' style="width:' + w + 'px"' : '') + '>'; }).join('') + '</colgroup>'; }
  function msg(n, t) { return '<tr class="qpf-msg"><td colspan="' + n + '">' + esc(t) + '</td></tr>'; }
  function actualOf(a, pre) { return pre ? Math.round(a * (1 - S.meta.preCut)) : a; }
  function preV(a, pre) { return pre ? fmt(a) : '—'; }                                            // v1.0.18: no pre figure for a post list
  var POST = '<span title="What we plan on: the vendor’s count after the hygiene cut.">Post-hygiene (plan)</span>',
      PRE = '<span title="The vendor’s count before the hygiene cut (— when the list came post-hygiene).">Pre-hygiene</span>';
  function stateOf(z) {                                                                                     // HC-P-QPR1-5
    var p = +String(z).slice(0, 3);
    if (p >= 70 && p <= 89) return 'NJ'; if (p >= 150 && p <= 196) return 'PA'; if (p >= 100 && p <= 149) return 'NY';
    if (p >= 60 && p <= 69) return 'CT'; if (p >= 197 && p <= 199) return 'DE'; return 'Other';
  }
  function keyOf(r) { return String(r[4]); }                                                // v1.0.3: the row's own place
  function rtKey(r) { return r[0] + '|' + (r[2] || ''); }
  function townShown(r) { return S.rt[rtKey(r)] || r[1] || ''; }
  function listById(id) { for (var i = 0; i < S.lists.length; i++) if (S.lists[i].id === id) return S.lists[i]; return null; }
  function note(html, bad) { S.note = html || ''; S.noteBad = !!bad; paintStatus(); }

  // ── calls ────────────────────────────────────────────────
  function token() {
    var t = S.api && S.api.token ? S.api.token() : (window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null);
    return Promise.resolve(t).catch(function () { return null; });
  }
  function call(path, body) {
    return token().then(function (tok) {
      if (!tok) throw new Error(W.noLogin);
      return fetch(CFG.url + path, body
        ? { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
        : { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' })
        .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
          if (!j) throw new Error('ix-prospect answered HTTP ' + r.status + ', not JSON.');
          if (!r.ok || j.ok === false) { var er = new Error(j.error || ('ix-prospect HTTP ' + r.status)); if (j.existing) er.existing = j.existing; throw er; }   // v1.0.46: existing PUBLISHERS matches
          return j;
        }); });
    }).catch(function (e) {
      if (e && e.name === 'TypeError') throw new Error('ix-prospect could not be reached (' + CFG.url + '). Is the Worker deployed?');
      throw e;
    });
  }

  function load() {
    S.loading = true; S.error = ''; paintStatus();
    return Promise.all([call('/vl/meta'), call('/vl/lists'), call('/vl/groups'), call('/vl/route-towns'), call('/vl/prospects'), call('/vl/scenarios'), call('/vl/faqs').catch(function () { return { faqs: null }; }), call('/vl/settings/assumptions').catch(function () { return { value: null, missing: true }; })])
      .then(function (a) { S.meta = { vendors: a[0].vendors || [], audiences: a[0].audiences || [], preCut: a[0].preCut == null ? 0.25 : a[0].preCut };
        S.lists = a[1].lists || []; S.groups = a[2].groups || []; S.rt = a[3].map || {}; S.pubs = a[4].publishers || []; S.scens = a[5].scenarios || []; S.faqMissing = a[6].faqs == null; S.faqs = a[6].faqs || []; S.assume = a[7].value || {}; S.assumeMissing = !!a[7].missing; S.assumeAt = a[7].updatedAt || ''; })
      .catch(function (e) { S.error = (e && e.message) || String(e); })
      .then(function () { S.loading = false; paint(); if (S.openWant) { var ow = S.openWant; S.openWant = null; ow(); } loadSteps();
        call('/vl/cms/publishers').then(function (j) { S.cmsPubs = j.publishers || []; }, function () { S.cmsPubs = null; }).then(function () { if (!S.openPub) paintView(); });   // v1.0.54
      });
  }
  function loadSteps() { if (!window.QuillSales || !window.QuillSales.state) return;                      // v1.1.0: next step and signed, for the list and the page
    Promise.all(S.pubs.map(function (P) { return window.QuillSales.state(P); })).then(function () { if (S.mode === 'pages' && S.sub === 'prospects' && !S.openPub && !S.pAdd && !S.pEdit && !S.menu) paintView(); }); }
  function roster() { return (window.QuillShell && window.QuillShell.roster && window.QuillShell.roster()) || []; }
  function rosterOf(P) {                                                                               // v1.1.0: its PUBLISHERS row, with its titles
    var c = P.profile && P.profile.cms, L = roster(), m; if (c && c.publisherId) { m = L.filter(function (x) { return x.id === c.publisherId; })[0]; if (m) return m; }
    var pr = pubRecord(P), k = recKey(pr ? pr.name : P.name); return L.filter(function (x) { return k && recKey(x.name) === k; })[0] || null;
  }
  function liveTitles(R) { return ((R && R.titles) || []).filter(function (t) { return t.status === 'live'; }); }
  function peek(P) { return (window.QuillSales && window.QuillSales.peek && window.QuillSales.peek(P)) || null; }
  function statusOf(P) { var R = rosterOf(P), k = peek(P); return liveTitles(R).length ? 'Live' : k && k.signed ? 'Signed' : 'Prospect'; }   // HC-P-QRO-8
  function pill(st) { return '<span class="qpr-st qpr-st-' + st.toLowerCase() + '">' + st + '</span>'; }
  function recKey(v) { return String(v || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(function (w) { return w && ['the', 'inc', 'llc', 'co', 'test', 'demo'].indexOf(w) < 0; })
    .map(function (w) { return w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; }).join(''); }
  function recHost(u) { var h = String(u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0]; return /\./.test(h) ? h : ''; }
  function pubRecord(P) {                                                                             // v1.0.54: { name, how } or null
    var c = P.profile && P.profile.cms; if (c && c.publisherId) return { name: c.name || '', how: c.linked ? 'linked in Quill' : 'made in Quill' };
    var L = S.cmsPubs || [], k = recKey(P.name), h = recHost(P.website), m;
    m = L.filter(function (x) { return k && recKey(x.name) === k; })[0]; if (m) return { name: m.name, how: 'matched by name' };
    m = L.filter(function (x) { return h && recHost(x.website) === h; })[0]; if (m) return { name: m.name, how: 'matched by website' };
    m = roster().filter(function (x) { return k && recKey(x.name) === k; })[0]; if (m) return { name: m.name, how: 'matched by name' };   // v1.1.3: Home's own list, when the Worker's is not read (it stops a second record being offered)
    return null;
  }
  function loadRows(id) {
    if (S.rows[id]) return Promise.resolve(S.rows[id]);
    return call('/vl/lists/' + id + '/rows').then(function (j) { S.rows[id] = (j.rows || []).map(function (r, i) { return [r[0], r[1], r[2], r[3], i]; }); return S.rows[id]; });
  }

  // ── frame ────────────────────────────────────────────────
  function draw(panel, api) {
    S.api = api; S.el = panel;
    panel.classList.add('qpf', 'qpr');
    panel.innerHTML =
      '<div class="ps-titlerow"><h1>' + esc(W.title) + '</h1>' + infoBadge() + '<span class="sp"></span><div class="qpf-status" id="qpr-status"></div></div>' +   // v1.1.0: no tabs here; the shared screens are in Library and Settings
      '<div class="qpr-subnav" id="qpr-subnav" role="tablist" aria-label="Vendors" hidden>' +
        '<button type="button" data-sub="lists">Vendor lists</button><button type="button" data-sub="find">Find zips</button><button type="button" data-sub="groups">Groups</button></div>' +
      '<div id="qpr-view"></div>' +
      impHtml();
    panel.addEventListener('click', onClick);
    panel.addEventListener('change', onChange);
    panel.addEventListener('input', onInput);
    panel.addEventListener('paste', function (e) {                                                    // v1.0.32: a picture pasted while Import is open
      var ih = S.ih && S.ih.open, ps = S.pw && S.pw.shot; if (!S.imp.open && !ih && !ps) return; var fs = [];
      Array.prototype.forEach.call((e.clipboardData && e.clipboardData.items) || [], function (it) { if (it.kind === 'file' && /^image\//.test(it.type)) fs.push(it.getAsFile()); });
      if (fs.length) { e.preventDefault(); if (ps) pshotAdd(fs); else if (ih) ihAddFiles(fs); else impAddFiles(fs); }   // v1.0.42: publisher screenshot first   // v1.0.40: issue history too
    });
    panel.addEventListener('paste', function (e) {                                                    // v1.0.62: paste onto the Notes tab
      if (S.pTab !== 'notes' || !S.openPub || S.imp.open || (S.ih && S.ih.open) || (S.pw && S.pw.shot)) return;
      var tg = e.target; if (tg && (tg.tagName === 'TEXTAREA' || tg.tagName === 'INPUT' || tg.isContentEditable)) return;
      var P = pubById(S.openPub); if (!P) return; var items = [], cd = e.clipboardData || {};
      Array.prototype.forEach.call(cd.items || [], function (it) { if (it.kind === 'file') { var f = it.getAsFile(); if (f) items.push({ file: f }); } });
      if (!items.length) { var tx = cd.getData && cd.getData('text/plain'); if (tx && tx.trim()) items.push({ text: tx }); }
      if (items.length) { e.preventDefault(); attUpload(P, items); }
    });
    panel.addEventListener('dragover', function (e) { if (e.target.closest && e.target.closest('#qpr-impdrop, #qpr-ihdrop, #qpr-pshotdrop, #qpr-attdrop, #qpr-pdfdrop')) e.preventDefault(); });
    panel.addEventListener('drop', function (e) { if (S.pTab === 'notes' && e.target.closest && e.target.closest('#qpr-attdrop')) { e.preventDefault(); var P = pubById(S.openPub); if (P) attUpload(P, Array.prototype.map.call(e.dataTransfer.files || [], function (f) { return { file: f }; })); } });   // v1.0.62
    panel.addEventListener('drop', function (e) { if (S.pw && S.pw.shot && e.target.closest && e.target.closest('#qpr-pshotdrop')) { e.preventDefault(); pshotAdd(e.dataTransfer.files); } });   // v1.0.42
    panel.addEventListener('drop', function (e) { if (S.ih && S.ih.open && e.target.closest && e.target.closest('#qpr-ihdrop')) { e.preventDefault(); ihAddFiles(e.dataTransfer.files); } });
    panel.addEventListener('drop', function (e) { var P = pubById(S.openPub); if (P && e.target.closest && e.target.closest('#qpr-pdfdrop')) { e.preventDefault(); pdfDrop(P, e.dataTransfer.files); } });   // v1.0.72
    panel.addEventListener('drop', function (e) { if (S.imp.open && e.target.closest && e.target.closest('#qpr-impdrop')) { e.preventDefault(); impAddFiles(e.dataTransfer.files); } });
    wireImp();
    showSub('prospects');
    load();
  }

  function showSub(k) {                                                                               // v1.0.24
    if (k === 'vendors') k = S.vSub || 'lists';
    if (k === 'lists' || k === 'find' || k === 'groups') S.vSub = k;
    S.sub = k;
    var top = k === 'prospects' || k === 'faqs' || k === 'assume' ? k : 'vendors';
    S.el.querySelectorAll('[data-top]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-top') === top); });
    S.el.querySelectorAll('#qpr-subnav [data-sub]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-sub') === k); });
    var sn = $('qpr-subnav'); if (sn) sn.hidden = top !== 'vendors' || inPage();
    paintView();
  }

  function infoBadge() {
    if (!window.IxInfo || !window.IxInfo.badge) return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Quill · Publishers',
      blurb: 'Vendor lists: each list vendor’s zip file (CSV or Excel) with its vendor, audience, list date and hygiene, shared by ' +
        'every publisher. Find zips searches one list; tick zips and carrier routes and save them as a named group with its ' +
        'totals. A row with no town gets the town for its zip on import. Pre-hygiene counts are cut by ix-prospect’s preCut (25% unless set) for post-hygiene (the planning number). Vendors and ' +
        'audiences live in ix-prospect’s tables; an audience typed on upload is kept for next time. The list holds every publisher. Status is worked out: Live has a live title, Signed has the sales step Contract signed done, the rest are prospects. A publisher’s page runs in six steps, from research to live titles.',
      scenarios: [
        { name: 'ix-prospect /vl/meta, /vl/lists, /vl/groups', note: 'vendors, audiences, lists, groups (staff login)' },
        { name: 'ix-prospect POST /vl/lists …/rows …/done', note: 'upload: the list, its rows 2,000 at a time, then the totals' },
        { name: 'ix-members /whoami', note: 'ix-prospect checks the login is staff' } ],
      heading: 'Pathways',
      companions: 'quill-prospecting-v1.1.4.css · quill-shelf v1.0.0 (layout) · quill-launch v1.0.0 (css v1.0.1) · quill-onboarding v1.1.0 · quill-issue-review v1.1.8 · quill-print-revenue v1.0.21 · quill-sales v1.0.2 · quill-decks v1.2.2 · ix-prospect v1.0.30 · ix-print-parse v1.2.6 · quill-home v2.1.1 · quill-performance-v1.2.8.css (tabs, table) · ix-save-rail v1.0.3 · ps-shell-v1.0.3.css · ix-info v1.0.2'
    });
  }

  // ── painting ─────────────────────────────────────────────
  function paint() { paintStatus(); paintView(); }

  function paintStatus() {
    paintToast();                                                                                     // v1.0.29: in a prospect, messages are a small toast, not a line above the name
    var el = $('qpr-status'); if (!el) return;
    if (S.note) { el.innerHTML = '<span class="' + (S.noteBad ? 'qpr-err' : '') + '"><span class="qpf-dot ' + (S.noteBad ? 'bad' : 'ok') + '"></span>' + S.note + '</span><a data-act="clearnote">Dismiss</a>'; return; }
    if (S.loading) { el.innerHTML = '<span><span class="qpf-dot off"></span>' + esc(W.reading) + '</span>'; return; }
    if (S.error) { el.innerHTML = '<span class="qpr-err"><span class="qpf-dot bad"></span>' + esc(S.error) + '</span><a data-act="refresh">Refresh</a>'; return; }
    var tot = S.lists.reduce(function (a, L) { return a + (L.complete ? actualOf(L.total, L.pre) : 0); }, 0);
    el.innerHTML = '<span><span class="qpf-dot ok"></span><b>' + S.lists.length + '</b> vendor ' + (S.lists.length === 1 ? 'list' : 'lists') +
      ' · <b>' + S.groups.length + '</b> ' + (S.groups.length === 1 ? 'group' : 'groups') + '</span><span>' + fmt(tot) + ' post-hygiene</span><a data-act="refresh">Refresh</a>';
  }

  var toastTimer = 0;
  function paintToast() {                                                                             // v1.0.29
    if (!S.el) return;
    var tb = S.el.querySelector('.qpr-toast');
    var on = S.el.classList.contains('qpr-inpros') && !!S.note;
    if (!on) { if (tb) tb.remove(); return; }
    if (!tb) { tb = document.createElement('div'); tb.className = 'qpr-toast'; S.el.appendChild(tb); }
    tb.className = 'qpr-toast' + (S.noteBad ? ' bad' : '');
    tb.innerHTML = '<span class="qpf-dot ' + (S.noteBad ? 'bad' : 'ok') + '"></span><span>' + S.note + '</span><a data-act="clearnote">Dismiss</a>';
    clearTimeout(toastTimer);
    if (!S.noteBad) { var was = S.note; toastTimer = setTimeout(function () { if (S.note === was) { S.note = ''; paintStatus(); } }, 4000); }   // HC-P-QPR2: 4 s, errors stay
  }

  function paintView() {
    var v = $('qpr-view'); if (!v) return;
    if (S.el) S.el.classList.toggle('qpr-inpros', inPage());   // v1.1.0
    var sn = $('qpr-subnav'); if (sn && inPage()) sn.hidden = true;
    if (S.sub === 'prospects') { v.innerHTML = vProspects(); if (!(S.openPub && pubById(S.openPub))) mountProspects(); paintStatus(); var vid = $('qpr-rdvid'); if (vid && S.rd && S.rd.cap && vid.srcObject !== S.rd.cap) vid.srcObject = S.rd.cap; if (window.QuillIssueReview) window.QuillIssueReview.after(); afterTool(); return; }   // v1.0.44: the capture preview
    if (S.sub === 'faqs') { v.innerHTML = vFaqs(); return; }
    if (S.sub === 'assume') { v.innerHTML = vAssume(); return; }                                           // v1.0.40                                              // v1.0.26
    if (S.sub === 'groups') { toolBox(v).innerHTML = vGroups(); if (S.openGroup) drawSugg(); return; }   // v1.0.8
    if (S.sub === 'find') { drawFind(); return; }
    v.innerHTML = vLists();
  }

  function toolBox(v) {                          // v1.1.0: Find zips and Groups draw inside the open publisher's page
    if (!inPage()) return v; var P = pubById(S.openPub); v.innerHTML = page(P, 'fp', areaSwitch(S.sub) + '<div id="qpr-tool"></div></div>'); return $('qpr-tool');
  }
  function areaSwitch(on) {
    return '<div class="qpr-subnav qpr-areas" role="tablist" aria-label="Available areas"><button type="button" data-ptab="fp"' + (on === 'fp' ? ' class="on"' : '') + '>Footprint</button><button type="button" data-sub="find"' + (on === 'find' ? ' class="on"' : '') + '>Find zips</button><button type="button" data-sub="groups"' + (on === 'groups' ? ' class="on"' : '') + '>Groups</button></div>';
  }
  function vLists() {
    var body = S.lists.map(function (L) {
      var op = S.openList === L.id;
      return '<tr class="qpf-r' + (op ? ' op' : '') + '" data-list="' + esc(L.id) + '"><td class="qpr-b">' + esc(L.vendor) + (L.complete ? '' : ' <span class="qpr-bad">· unfinished</span>') + '</td>' +
        '<td>' + esc(L.audience) + '</td><td>' + day(L.date) + '</td><td><span class="qpr-pill ' + (L.pre ? 'pre' : 'post') + '">' + (L.pre ? 'Pre' : 'Post') + '</span></td>' +
        '<td>' + esc(L.states.join(', ')) + '</td><td class="n qpr-b">' + fmt(L.zips) + '</td><td class="n">' + fmt(L.rows) + '</td><td class="n qpr-b">' + fmt(actualOf(L.total, L.pre)) + '</td><td class="n m">' + preV(L.total, L.pre) + '</td>' +
        '<td class="m">' + esc(L.file) + '</td><td>' + day(L.uploaded) + '</td>' +
        '<td class="qpr-mcell"><button type="button" class="qpr-mbtn" data-menu="' + esc(L.id) + '" aria-label="More for this list">⋯</button>' +   // v1.0.9
          (S.menu === L.id ? '<div class="qpr-menu"><button type="button" data-use="' + esc(L.id) + '">Find zips in this list</button><button type="button" class="qpr-danger" data-del-list="' + esc(L.id) + '">Delete list</button></div>' : '') +
        '</td><td class="chev"><i></i></td></tr>' +
        (op ? '<tr class="qpr-open"><td colspan="13"><div class="qpr-sub">' +
          '<div><h4>Columns matched on upload</h4>' + (L.map ? L.map.split(' · ').map(function (m) { return '<div>' + esc(m) + '</div>'; }).join('') : '<div class="m">Not recorded</div>') + '</div>' +
          '<div><h4>Use it</h4><div><a class="qpr-lk" data-use="' + esc(L.id) + '">Find zips in this list</a></div><div class="m">Uploaded by ' + esc(L.uploadedBy || 'staff') + '</div></div>' +
          '</div></td></tr>' : '');
    }).join('');
    return '<div class="qpf-tool"><span class="qpf-lab">One row per uploaded vendor file. Shared by every publisher.</span><span class="sp"></span>' +
      '<button type="button" class="qpf-btn" data-act="upload" ' + (S.error ? 'disabled' : '') + '>Upload vendor list</button></div>' +
      '<div class="qpf-tbl"><table class="qpf-t">' + colg([110, 130, 100, 70, 70, 60, 60, 200, 110, 0, 100, 44, 36]) +
      '<thead><tr class="qpf-h"><th>Vendor</th><th>Audience</th><th>List date</th><th>Counts</th><th>States</th><th class="n">Zips</th><th class="n">Rows</th><th class="n">' + POST + '</th><th class="n">' + PRE + '</th><th>File</th><th>Uploaded</th><th></th><th class="chev"></th></tr></thead>' +
      '<tbody>' + (body || msg(13, S.loading ? W.reading : W.noLists)) + '</tbody></table></div>';
  }

  function groupNoteBlock(G) {                                                                        // v1.0.19
    if (S.gNote === G.id) {
      var ch = S.gNoteDraft !== (G.note || '');
      return '<div class="qpr-gnote ed"><span class="qpr-gnl">Note</span><textarea id="qpr-gnote" class="qpr-gnta' + (ch ? ' set' : '') + '" maxlength="2000" placeholder="Anything to remember about this group: where the list came from, what to check, who it is for.">' + esc(S.gNoteDraft) + '</textarea>' +
        '<span class="qpr-gnact"><button type="button" class="qpf-btn" data-gnote-save="' + esc(G.id) + '">Save</button><a class="qpr-lk" data-gnote-cx>Cancel</a></span></div>';
    }
    return G.note ? '<div class="qpr-gnote"><span class="qpr-gnl">Note</span><span class="qpr-gntx">' + esc(G.note) + '</span><a class="qpr-lk" data-gnote="' + esc(G.id) + '">Edit note</a></div>'
                  : '<div class="qpr-gnote empty"><a class="qpr-lk" data-gnote="' + esc(G.id) + '">+ Add a note</a></div>';
  }
  function vGroups() {                                                                               // v1.0.8
    var body = S.groups.map(function (G) {
      var op = S.openGroup === G.id, picks = G.picks || [];
      var zips = {}; picks.forEach(function (p) { zips[p.z] = 1; });
      var fk = function (p) { return p.z + '|' + (p.r || ''); };
      var rm = function (p) { return '<button type="button" class="qpr-rm" data-grm="' + esc(G.id) + '" data-z="' + esc(p.z) + '" data-r="' + esc(p.r || '') + '" title="Remove this row from the group">×</button>'; };
      return '<tr class="qpf-r' + (op ? ' op' : '') + '" data-group="' + esc(G.id) + '"><td class="qpr-b qpr-gname">' + esc(G.name) +
          (G.note && !op ? '<span class="qpr-gnote1" title="' + esc(G.note) + '">' + esc(G.note.split('\n')[0]) + '</span>' : '') + '</td>' +
        '<td>' + esc(G.vendor + ' · ' + G.audience + ' · ' + day(G.listDate)) + '</td><td class="n">' + Object.keys(zips).length + '</td>' +
        '<td class="n">' + picks.filter(function (p) { return p.r; }).length + '</td><td class="n qpr-b">' + fmt(G.actual) + '</td><td class="n m">' + preV(G.avails, G.pre) + '</td>' +
        '<td>' + day(G.saved) + '</td><td class="qpr-mcell"><button type="button" class="qpr-mbtn" data-menu="' + esc(G.id) + '" aria-label="More for this group">⋯</button>' +
          (S.menu === G.id ? '<div class="qpr-menu"><button type="button" data-rename="' + esc(G.id) + '">Rename group</button><button type="button" data-gnote="' + esc(G.id) + '">' + (G.note ? 'Edit note' : 'Add note') + '</button><button type="button" data-copy="' + esc(G.id) + '">Copy as text</button><button type="button" class="qpr-danger" data-del-group="' + esc(G.id) + '">Delete group</button></div>' : '') +
        '</td><td class="chev"><i></i></td></tr>' +
        (op ? '<tr class="qpr-open"><td colspan="9">' + groupNoteBlock(G) + '<div class="qpr-gadd"><input data-gadd="' + esc(G.id) + '" value="' + esc(S.gq[G.id] || '') + '" placeholder="Add to this group: type a zip or town (07624, Demarest)" autocomplete="off"><span class="qpf-lab">Click a row below to add it.</span></div>' +
          '<div class="qpr-sugg" id="qpr-sugg"></div></td></tr>' +
          '<tr class="qpf-subh"><td>Town</td><td>Zip · carrier route</td><td></td><td></td><td class="n">' + POST + '</td><td class="n">' + PRE + '</td><td></td><td></td><td></td></tr>' +
          byTown(picks, G.pre).map(function (x) {
            var mine = picks.filter(function (p) { return (p.t || '') === x.t && p.z === x.zip; }), one = mine.length === 1, k = G.id + '|' + x.zip + '|' + x.t, tOpen = !one && !!S.openTowns[k];
            var lit = mine.some(function (p) { return S.flash[fk(p)]; });
            var zr = esc(x.zip) + ' · ' + (one ? esc(mine[0].r || 'Whole zip') : (x.r ? x.r + (x.r === 1 ? ' route' : ' routes') : x.n + ' rows'));
            return '<tr class="qpf-sub qpr-bytown' + (one ? '' : ' qpr-tgo') + (tOpen ? ' op' : '') + (lit ? ' qpr-new' : '') + '"' + (one ? '' : ' data-town="' + esc(k) + '"') + '><td class="qpr-gtown" data-gid="' + esc(G.id) + '" data-gt="' + esc(x.t) + '" data-gtz="' + esc(x.zip) + '" title="Click to change this town">' + esc(x.t || 'No town') + '<span class="qpr-pen">✎</span></td><td>' + zr +
              '</td><td></td><td></td><td class="n qpr-b">' + fmt(x.act) + '</td><td class="n m">' + preV(x.a, G.pre) + '</td><td></td><td>' + (one ? rm(mine[0]) : '') + '</td><td class="chev">' + (one ? '' : '<i></i>') + '</td></tr>' +
              (tOpen ? mine.map(function (p) { return '<tr class="qpf-sub qpr-pk' + (S.flash[fk(p)] ? ' qpr-new' : '') + '"><td class="qpr-gtown" data-gid="' + esc(G.id) + '" data-gz="' + esc(p.z) + '" data-gr="' + esc(p.r || '') + '" data-gt0="' + esc(p.t) + '" title="Click to change the town for this row">' + esc(p.t) + '<span class="qpr-pen">✎</span></td><td>' + esc(p.z) + ' · ' + esc(p.r || 'Whole zip') + '</td><td></td><td></td><td class="n qpr-b">' + fmt(actualOf(p.a, G.pre)) + '</td><td class="n m">' + preV(p.a, G.pre) + '</td><td></td><td>' + rm(p) + '</td><td></td></tr>'; }).join('') : '');
          }).join('') + (picks.length ? '' : '<tr class="qpf-msg"><td colspan="9">No rows yet. Use the Add box above.</td></tr>') : '');
    }).join('');
    return '<div class="qpf-tool"><span class="qpf-lab">Zips you ticked and saved under a name, such as a prospect title. Open a group to add or remove rows.</span></div>' +
      '<div class="qpf-tbl"><table class="qpf-t">' + colg([0, 240, 70, 90, 200, 120, 110, 44, 36]) +
      '<thead><tr class="qpf-h"><th>Group</th><th>From list</th><th class="n">Zips</th><th class="n">Routes</th><th class="n">' + POST + '</th><th class="n">' + PRE + '</th><th>Saved</th><th></th><th class="chev"></th></tr></thead>' +
      '<tbody>' + (body || msg(9, S.loading ? W.reading : W.noGroups)) + '</tbody></table></div>';
  }


  // ── find zips ────────────────────────────────────────────
  function drawFind() {
    var F = S.F, ready = S.lists.filter(function (L) { return L.complete; });
    var opts = ready.map(function (L) { return '<option value="' + esc(L.id) + '"' + (L.id === F.list ? ' selected' : '') + '>' +
      esc(L.vendor + ' · ' + L.audience + ' · ' + day(L.date) + ' · ' + (L.pre ? 'pre' : 'post') + '-hygiene') + '</option>'; }).join('');
    toolBox($('qpr-view')).innerHTML =
      '<div class="qpr-step1"><b>1</b><span class="qpr-step1t">Vendor list</span><select class="qpr-sel' + (F.list ? ' set' : '') + '" id="qpr-flist">' + (F.list ? '' : '<option value="">Choose a list</option>') + opts + '</select>' +
      '<span class="qpf-lab">Changing the list keeps each list’s ticks.</span></div>' +
      '<div class="qpr-srch"><input class="qpr-search" id="qpr-fq" placeholder="Search zips or towns, separated by commas: 07624, Demarest, Haworth" value="' + esc(F.q) + '"><span class="qpf-lab" id="qpr-fnote"></span></div>' +
      '<div class="qpf-tbl"><table class="qpf-t">' + colg([44, 0, 110, 140, 200, 130]) +
      '<thead><tr class="qpf-h"><th class="qpr-mid"><input type="checkbox" id="qpr-fall" aria-label="Tick all shown"></th><th>Town</th><th>Zip code</th><th>Carrier route</th><th class="n">' + POST + '</th><th class="n">' + PRE + '</th></tr></thead>' +
      '<tbody id="qpr-frows"></tbody></table></div>' +
      '<div class="qpr-pager" id="qpr-pager"></div>' +
      '<div class="qpr-pick" id="qpr-pick" hidden><span><b id="qpr-pn"></b><i id="qpr-pl"></i></span><span><b id="qpr-pact"></b><i>post-hygiene (plan)</i></span><span class="qpr-pre"><b id="qpr-pa"></b><i>pre-hygiene</i></span><span class="sp"></span>' +
      '<input id="qpr-pname" placeholder="Group name, e.g. BNM · Northern Valley"><button type="button" class="qpf-btn qpr-light" data-act="savegroup">Save as group</button><span class="qpr-or" id="qpr-por">or</span><select class="qpr-sel qpr-addsel" id="qpr-padd"></select><button type="button" class="qpf-btn qpr-light" data-act="addgroup" id="qpr-paddgo" disabled>Add to group</button><a class="qpr-lk light" data-act="clearpick">Clear all ticks</a>' +
      '<div class="qpr-row2"><span>Ticked:</span><span class="qpr-tw" id="qpr-ptowns"></span><button type="button" data-act="only" aria-pressed="' + (F.only ? 'true' : 'false') + '">' + (F.only ? 'Show all rows' : 'Show ticked only') + '</button></div></div>';
    drawFindRows();
  }

  function drawFindRows() {
    var F = S.F, tb = $('qpr-frows'); if (!tb) return;
    if (!F.list) { tb.innerHTML = msg(6, S.lists.length ? 'Choose a list to search it.' : 'Upload a vendor list first.'); $('qpr-pager').innerHTML = ''; drawPick(); return; }
    var L = listById(F.list);
    if (!L) { F.list = ''; drawFindRows(); return; }
    if (!S.rows[F.list]) {
      tb.innerHTML = msg(6, 'Reading the list…');
      var want = F.list;
      loadRows(want).then(function () { if (S.F.list === want) drawFindRows(); }, function (e) { tb.innerHTML = msg(6, 'The list could not be read: ' + ((e && e.message) || e)); });
      return;
    }
    restoreTicks();                                                                                 // v1.0.5
    var terms = F.q.split(/[,;\n]+/).map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
    var all = S.rows[F.list];
    var hit = F.only ? all.filter(function (r) { return !!F.picked[keyOf(r)]; }) : terms.length ? all.filter(function (r) { return terms.some(function (t) {
      if (!/^\d+$/.test(t)) return townShown(r).toLowerCase().indexOf(t) >= 0;
      return r[0].indexOf(t) === 0 || (t.length === 4 && r[0] === '0' + t);   // 7624 finds 07624 (a lost leading zero)
    }); }) : all;
    var pages = Math.max(1, Math.ceil(hit.length / CFG.page)); F.page = Math.min(F.page, pages - 1);
    var shown = hit.slice(F.page * CFG.page, F.page * CFG.page + CFG.page);
    tb.innerHTML = shown.map(function (r) { var k = keyOf(r), on = !!F.picked[k];
      return '<tr class="qpf-r flat qpr-row' + (on ? ' qpr-picked' : '') + '" data-k="' + esc(k) + '"><td class="qpr-mid"><input type="checkbox" data-pick="' + esc(k) + '"' + (on ? ' checked' : '') + '></td>' +
        '<td class="qpr-town' + (S.rt[rtKey(r)] ? ' set' : '') + '" data-tk="' + esc(k) + '" title="Click to change the town">' + esc(townShown(r)) + '<span class="qpr-pen">✎</span></td><td class="qpr-b">' + esc(r[0]) + '</td><td>' + esc(r[2] || 'Whole zip') + '</td><td class="n qpr-b">' + fmt(actualOf(r[3], L.pre)) + '</td><td class="n m">' + preV(r[3], L.pre) + '</td></tr>';
    }).join('') || msg(6, 'Nothing in this list matches.');
    $('qpr-fnote').textContent = fmt(hit.length) + ' of ' + fmt(all.length) + ' rows';
    $('qpr-fall').checked = shown.length > 0 && shown.every(function (r) { return !!F.picked[keyOf(r)]; });
    $('qpr-pager').innerHTML = pages > 1 ? '<button type="button" class="qpf-btn ghost" data-pg="-1"' + (F.page ? '' : ' disabled') + '>Previous</button><span>Page ' + (F.page + 1) + ' of ' + pages +
      '</span><button type="button" class="qpf-btn ghost" data-pg="1"' + (F.page < pages - 1 ? '' : ' disabled') + '>Next</button>' : '';
    F.shown = shown; drawPick();
  }

  function drawPick() {
    var p = $('qpr-pick'); if (!p) return;
    var L = listById(S.F.list), rs = Object.keys(S.F.picked).map(function (k) { return S.F.picked[k]; });
    p.hidden = !rs.length; if (!rs.length) return;
    var same = S.groups.filter(function (G) { return G.listId === S.F.list; }), sel = $('qpr-padd'), keep = sel.value;   // v1.0.4
    sel.innerHTML = '<option value="">Add to a saved group…</option>' + same.map(function (G) { return '<option value="' + esc(G.id) + '">' + esc(G.name) + ' · ' + fmt(G.actual) + ' post-hygiene</option>'; }).join('');
    sel.value = same.some(function (G) { return G.id === keep; }) ? keep : '';
    [sel, $('qpr-paddgo'), $('qpr-por')].forEach(function (x) { x.hidden = !same.length; });
    sel.classList.toggle('set', !!sel.value); $('qpr-paddgo').disabled = !sel.value;
    var tw = {}; rs.forEach(function (r) { var t = townShown(r) || 'No town'; tw[t] = (tw[t] || 0) + 1; });   // v1.0.8
    $('qpr-ptowns').textContent = Object.keys(tw).sort().map(function (t) { return t + ' ' + tw[t]; }).join(' · ');
    var zips = {}; rs.forEach(function (r) { zips[r[0]] = 1; });
    var nz = Object.keys(zips).length, nr = rs.filter(function (r) { return r[2]; }).length;
    $('qpr-pn').textContent = nz; $('qpr-pl').textContent = (nz === 1 ? 'zip' : 'zips') + (nr ? ' · ' + nr + ' routes' : '');
    $('qpr-pa').textContent = L && L.pre ? fmt(rs.reduce(function (a, r) { return a + r[3]; }, 0)) : '—';
    $('qpr-pact').textContent = fmt(rs.reduce(function (a, r) { return a + actualOf(r[3], L && L.pre); }, 0));
  }

  // v1.0.5: ticks kept per list, and in this browser.
  var TKEY = 'qpr-ticks';                                                                         // HC-P-QPR1-10
  function readTicks() { try { return JSON.parse(localStorage.getItem(TKEY) || '{}') || {}; } catch (e) { return {}; } }
  function saveTicks() {
    var all = readTicks(); if (S.F.list) S.F.byList[S.F.list] = S.F.picked;
    Object.keys(S.F.byList).forEach(function (id) { var ks = Object.keys(S.F.byList[id]); if (ks.length) all[id] = ks; else delete all[id]; });
    try { localStorage.setItem(TKEY, JSON.stringify(all)); } catch (e) { /* storage off: ticks live until the page closes */ }
  }
  function switchList(id) {
    if (S.F.list) S.F.byList[S.F.list] = S.F.picked;
    S.F.list = id; S.F.page = 0; S.F.picked = S.F.byList[id] || {};
  }
  function restoreTicks() {
    var id = S.F.list; if (!id || S.F.restored[id] || !S.rows[id]) return;
    S.F.restored[id] = true;
    if (Object.keys(S.F.picked).length) return;
    var ks = readTicks()[id] || [], rows = S.rows[id];
    ks.forEach(function (k) { var r = rows[+k]; if (r) S.F.picked[k] = r; });
    S.F.byList[id] = S.F.picked;
  }
  function clearTicks() { S.F.picked = {}; if (S.F.list) S.F.byList[S.F.list] = S.F.picked; saveTicks(); }

  function togglePick(k, on) {
    var all = S.rows[S.F.list] || [], r = null;
    for (var i = 0; i < all.length; i++) if (keyOf(all[i]) === k) { r = all[i]; break; }
    if (!r) return;
    if (on) S.F.picked[k] = r; else delete S.F.picked[k];
    saveTicks();
  }

  // v1.0.7: rename a group; change towns inside a group.
  function groupById(id) { for (var i = 0; i < S.groups.length; i++) if (S.groups[i].id === id) return S.groups[i]; return null; }
  function updateGroup(id, body, okText) {
    return call('/vl/groups/' + id + '/update', body).then(function (j) {
      S.groups = S.groups.map(function (G) { return G.id === j.group.id ? j.group : G; });
      (body.towns || []).forEach(function (x) { S.rt[x.z + '|' + x.r] = x.t; });
      note(okText(j.group)); paintView();
    }, function (e) { note('Nothing was changed: ' + esc((e && e.message) || e), true); paintView(); });
  }
  function renameGroup(a) {                                                                          // v1.0.8: in the name cell
    var G = groupById(a.getAttribute('data-rename')); if (!G) return;
    S.menu = ''; paintView();
    var td = S.el.querySelector('tr[data-group="' + G.id + '"] td.qpr-gname'); if (!td) return;
    td.innerHTML = '<input class="qpr-tin qpr-tin-w" value="' + esc(G.name) + '" data-gid="' + esc(G.id) + '"><a class="qpr-lk" data-rsave>Save</a><a class="qpr-lk" data-gcx>Cancel</a>';
    var i = td.querySelector('input'); i.focus(); i.select();
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') saveRename(td); if (e.key === 'Escape') paintView(); });
  }
  function saveRename(td) {
    var i = td.querySelector('input'), v = i.value.trim(); if (!v) { i.focus(); return; }
    updateGroup(i.getAttribute('data-gid'), { name: v }, function (G) { return 'Group renamed to <b>' + esc(G.name) + '</b>.'; });
  }
  function editGroupTown(td) {
    var cur = td.hasAttribute('data-gt') ? td.getAttribute('data-gt') : td.getAttribute('data-gt0');
    td.innerHTML = '<input class="qpr-tin" value="' + esc(cur) + '"><a class="qpr-lk" data-gsave>Save</a><a class="qpr-lk" data-gcx>Cancel</a>';
    var i = td.querySelector('input'); i.focus(); i.select();
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') saveGroupTown(td); if (e.key === 'Escape') paintView(); });
  }
  function saveGroupTown(td) {
    var v = td.querySelector('input').value.trim(); if (!v) { td.querySelector('input').focus(); return; }
    var G = groupById(td.getAttribute('data-gid')); if (!G) return;
    var picks = td.hasAttribute('data-gt')
      ? G.picks.filter(function (p) { return (p.t || '') === td.getAttribute('data-gt') && p.z === td.getAttribute('data-gtz'); })   // v1.0.8: one town in one zip
      : G.picks.filter(function (p) { return p.z === td.getAttribute('data-gz') && (p.r || '') === td.getAttribute('data-gr'); });
    var towns = picks.map(function (p) { return { z: p.z, r: p.r || '', t: v }; });
    updateGroup(G.id, { towns: towns }, function (g) { return 'Town set to <b>' + esc(v) + '</b> on ' + towns.length + (towns.length === 1 ? ' row' : ' rows') + ' of ' + esc(g.name) + '.'; });
  }

  // v1.0.8: open Groups on a group with its new rows lit; the Add box; × to remove.
  var flashTimer = null;
  function showGroup(id, keys) {
    S.openGroup = id; S.flash = {}; keys.forEach(function (k) { S.flash[k] = true; });
    var G = groupById(id);
    if (G) G.picks.forEach(function (p) { if (S.flash[p.z + '|' + (p.r || '')]) S.openTowns[id + '|' + p.z + '|' + (p.t || '')] = true; });
    S.F.only = false; showSub('groups');
    clearTimeout(flashTimer); flashTimer = setTimeout(function () { S.flash = {}; if (S.sub === 'groups') paintView(); }, 8000);
  }
  function drawSugg() {
    var G = groupById(S.openGroup), box = $('qpr-sugg'); if (!G || !box) return;
    var q = (S.gq[G.id] || '').trim(); if (!q) { box.innerHTML = ''; S.sugg = []; return; }
    if (!listById(G.listId)) { box.innerHTML = '<div class="qpr-sgmsg">The list this group came from has been deleted, so nothing can be added.</div>'; return; }
    if (!S.rows[G.listId]) {
      box.innerHTML = '<div class="qpr-sgmsg">Reading the list…</div>';
      loadRows(G.listId).then(function () { if (S.openGroup === G.id) drawSugg(); }, function () { box.innerHTML = '<div class="qpr-sgmsg">The list could not be read.</div>'; });
      return;
    }
    var have = {}; G.picks.forEach(function (p) { have[p.z + '|' + (p.r || '')] = 1; });
    var terms = q.split(/[,;\n]+/).map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean);
    var hit = S.rows[G.listId].filter(function (r) { return !have[r[0] + '|' + (r[2] || '')] && terms.some(function (t) {
      if (!/^\d+$/.test(t)) return townShown(r).toLowerCase().indexOf(t) >= 0;
      return r[0].indexOf(t) === 0 || (t.length === 4 && r[0] === '0' + t); }); });
    S.sugg = hit.slice(0, 12);
    box.innerHTML = S.sugg.length ? S.sugg.map(function (r, i) { return '<button type="button" class="qpr-sg" data-sg="' + i + '"><span>' + esc(townShown(r)) + '</span><span>' + esc(r[0]) + '</span><span>' + esc(r[2] || 'Whole zip') + '</span><span class="a">' + fmt(r[3]) + '</span><b>+ Add</b></button>'; }).join('') +
      (hit.length > S.sugg.length ? '<div class="qpr-sgmsg">' + (hit.length - S.sugg.length) + ' more match. Type more to narrow it.</div>' : '')
      : '<div class="qpr-sgmsg">Nothing to add: no match in the list, or every match is already in the group.</div>';
  }
  function addFromSugg(i) {
    var G = groupById(S.openGroup), r = S.sugg[i]; if (!G || !r) return;
    var p = { z: r[0], t: townShown(r), r: r[2] || '', a: r[3] };
    call('/vl/groups/' + G.id + '/add', { picks: [p] }).then(function (j) {
      S.groups = S.groups.map(function (g) { return g.id === j.group.id ? j.group : g; });
      S.flash = {}; S.flash[p.z + '|' + p.r] = true; S.openTowns[G.id + '|' + p.z + '|' + p.t] = true;
      clearTimeout(flashTimer); flashTimer = setTimeout(function () { S.flash = {}; if (S.sub === 'groups') paintView(); }, 8000);
      note('Added ' + esc(p.t + ' ' + p.z + (p.r ? ' ' + p.r : '')) + ' to <b>' + esc(j.group.name) + '</b>: now ' + fmt(j.group.actual) + ' post-hygiene.');
      paintView();
      var inp = S.el.querySelector('[data-gadd="' + G.id + '"]'); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }, function (e) { note('Nothing was added: ' + esc((e && e.message) || e), true); });
  }
  function removePick(btn) {
    if (!btn.classList.contains('sure')) { btn.classList.add('sure'); btn.textContent = 'Remove'; return; }
    var gid = btn.getAttribute('data-grm'), z = btn.getAttribute('data-z'), r = btn.getAttribute('data-r');
    btn.textContent = '…';
    updateGroup(gid, { remove: [{ z: z, r: r }] }, function (g) { return 'Removed ' + esc(z + (r ? ' ' + r : '')) + ' from <b>' + esc(g.name) + '</b>: now ' + fmt(g.actual) + ' post-hygiene.'; });
  }

  function addToGroup(btn) {                                                                       // v1.0.4
    var gid = $('qpr-padd').value; if (!gid) return;
    var rs = Object.keys(S.F.picked).map(function (k) { var r = S.F.picked[k]; return { z: r[0], t: townShown(r), r: r[2] || '', a: r[3] }; });
    btn.disabled = true; btn.textContent = 'Adding…';
    call('/vl/groups/' + gid + '/add', { picks: rs }).then(function (j) {
      S.groups = S.groups.map(function (G) { return G.id === j.group.id ? j.group : G; });
      var keys = rs.map(function (p) { return p.z + '|' + p.r; }); clearTicks();
      note(j.added ? 'Added ' + j.added + (j.added === 1 ? ' row' : ' rows') + ' to <b>' + esc(j.group.name) + '</b>: now ' + fmt(j.group.actual) + ' post-hygiene.' +
        (j.skipped ? ' ' + j.skipped + ' already in it, not added twice.' : '') + ' The new rows are lit below.'
        : 'Every ticked row is already in <b>' + esc(j.group.name) + '</b>.');
      btn.textContent = 'Add to group'; showGroup(j.group.id, keys);
    }, function (e) { note('Nothing was added: ' + esc((e && e.message) || e), true); btn.disabled = false; btn.textContent = 'Add to group'; });
  }
  function saveGroup(btn) {
    var nameEl = $('qpr-pname'), name = nameEl.value.trim();
    if (!name) { nameEl.focus(); nameEl.placeholder = 'Name the group first'; return; }
    var rs = Object.keys(S.F.picked).map(function (k) { var r = S.F.picked[k]; return { z: r[0], t: townShown(r), r: r[2] || '', a: r[3] }; })
      .sort(function (a, b) { return (a.t + a.z + a.r).localeCompare(b.t + b.z + b.r); });
    btn.disabled = true; btn.textContent = 'Saving…';
    call('/vl/groups', { name: name, listId: S.F.list, picks: rs }).then(function (j) {
      S.groups.unshift(j.group); clearTicks();
      note('Saved group <b>' + esc(j.group.name) + '</b>: ' + fmt(j.group.actual) + ' post-hygiene (plan), ' + (j.group.pre ? fmt(j.group.avails) : '—') + ' pre-hygiene.');
      btn.disabled = false; btn.textContent = 'Save as group';
      showGroup(j.group.id, rs.map(function (p) { return p.z + '|' + p.r; }));
    }, function (e) { note('The group was not saved: ' + esc((e && e.message) || e), true); btn.disabled = false; btn.textContent = 'Save as group'; });
  }

  // ── events ───────────────────────────────────────────────
  // ── Prospects (v1.0.11) ──────────────────────────────────
  // Publishers Jeff is pursuing, their titles, and each title's avails from a linked saved group (Jeff, 8 Dec).
  function groupTotals(gid) { var G = gid ? groupById(gid) : null; return G ? { a: G.avails, act: G.actual, pre: G.pre, z: uniqZips(G.picks) } : null; }
  function uniqZips(picks) { var z = {}; (picks || []).forEach(function (p) { z[p.z] = 1; }); return Object.keys(z).length; }
  function pubById(id) { for (var i = 0; i < S.pubs.length; i++) if (S.pubs[i].id === id) return S.pubs[i]; return null; }
  function titleById(id) { for (var i = 0; i < S.pubs.length; i++) for (var j = 0; j < S.pubs[i].titles.length; j++) if (S.pubs[i].titles[j].id === id) return S.pubs[i].titles[j]; return null; }
  function titleSrcOpts(P, T, sel) {                                                                  // v1.0.33: scenario newsletters, then groups
    var loose = function (x) { return String(x || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
    var mine = P.footprintId ? S.scens.filter(function (x) { return x.groupId === P.footprintId; }) : [], same = [], other = [];
    mine.forEach(function (sc, i) { ((sc.data && sc.data.newsletters) || []).forEach(function (n) {
      var v = 'sc:' + sc.id + '|' + n.id, o = '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>Scenario ' + scLetter(i) + ' · ' + esc(n.name || 'Unnamed') + (loose(n.name) === loose(T.name) ? ' (same name)' : '') + '</option>';
      (loose(n.name) === loose(T.name) ? same : other).push(o); }); });
    var sco = same.concat(other).join('');
    return '<option value="">No group linked</option>' + (sco ? '<optgroup label="From a scenario">' + sco + '</optgroup><optgroup label="From a group">' : '') +
      S.groups.map(function (G) { return '<option value="' + esc(G.id) + '"' + (G.id === sel ? ' selected' : '') + '>' + esc(G.name) + ' · ' + fmt(G.actual) + ' post-hygiene</option>'; }).join('') + (sco ? '</optgroup>' : '');
  }
  function groupOpts(sel) {
    return '<option value="">No group linked</option>' + S.groups.map(function (G) { return '<option value="' + esc(G.id) + '"' + (G.id === sel ? ' selected' : '') + '>' + esc(G.name) + ' · ' + fmt(G.actual) + ' post-hygiene</option>'; }).join('');
  }
  function fin(id, orig, ph) {                                                                      // a field that keeps what was typed
    var v = S.fv.hasOwnProperty(id) ? S.fv[id] : orig;
    return '<input class="qpr-in qpr-fin' + (v !== orig ? ' set' : '') + '" id="' + id + '" value="' + esc(v) + '" placeholder="' + esc(ph) + '">';
  }
  function clearFv(ids) { ids.forEach(function (k) { delete S.fv[k]; }); }
  function fpGroup(P) { return P && P.footprintId ? groupById(P.footprintId) : null; }
  function vProspects() {
    var OP = S.openPub && pubById(S.openPub); if (OP) return vProspect(OP);                          // v1.0.16
    var EP = S.pEdit && pubById(S.pEdit), form = '';                                                  // v1.0.49: forms above the table
    if (S.pAdd) form = '<div class="qpr-ovcard qpr-pform"><div class="qpr-povh"><span>Add publisher</span></div><div class="qpr-pformr">' + fin('qpr-npname', '', 'Publisher name') + fin('qpr-npweb', '', 'Website (optional)') +
      '<button type="button" class="qpf-btn" data-p-save>Save</button><a class="qpr-lk" data-p-cx>Cancel</a></div></div>';
    else if (EP) form = '<div class="qpr-ovcard qpr-pform"><div class="qpr-povh"><span>Edit name and website</span></div><div class="qpr-pformr">' + fin('qpr-pename', EP.name, 'Publisher name') + fin('qpr-peweb', EP.website, 'Website') +
      '<button type="button" class="qpf-btn" data-pe-save="' + esc(EP.id) + '">Save</button><a class="qpr-lk" data-pe-cx>Cancel</a></div></div>';
    return '<div class="qpf-tool"><span class="qpr-fils" role="group" aria-label="Show">' + ['All', 'Prospect', 'Signed', 'Live'].map(function (f) { return '<button type="button" data-pfil="' + f + '" aria-pressed="' + (S.pFil === f) + '"' + (S.pFil === f ? ' class="on"' : '') + '>' + f + '</button>'; }).join('') + '</span><span class="sp"></span>' +
      '<button type="button" class="qpf-btn" data-p-add ' + (S.error || S.pAdd ? 'disabled' : '') + '>Add publisher</button></div>' + form +
      '<div class="qpr-plist" id="qpr-plist"><div id="qpr-ptable"></div>' + (S.menu && pubById(S.menu) ? pubMenu(pubById(S.menu)) : '') + '</div>';
  }
  function pubMenu(P) {
    return '<div class="qpr-menu qpr-menufloat" id="qpr-pmenu"><button type="button" data-pedit="' + esc(P.id) + '">Edit name and website</button><button type="button" data-pnote="' + esc(P.id) + '">' + (P.notes ? 'Edit note' : 'Add note') + '</button>' +
      '<button type="button" data-mine="' + esc(P.id) + '">Fill from website</button>' + (pubRecord(P) ? '' : '<button type="button" data-pmake="' + esc(P.id) + '">Create publisher record</button>') +
      '<button type="button" class="qpr-danger" data-del-pub="' + esc(P.id) + '">Delete prospect</button></div>';
  }
  function mountProspects() {                                                                       // v1.0.49: the list as an IxTable
    var host = $('qpr-ptable'); if (!host) return;
    if (!window.IxTable) { host.innerHTML = '<div class="qpr-scmsg">The table component (ix-table) did not load.</div>'; return; }
    var rows = S.pubs.map(function (P) {
      var G = fpGroup(P), pl = planFor(P), nsc = P.footprintId ? S.scens.filter(function (x) { return x.groupId === P.footprintId; }).length : 0;
      var rc = pubRecord(P);
      return { id: P.id, name: P.name, rec: !!rc, recT: rc ? 'Publisher record: ' + rc.name + ' (' + rc.how + ')' : (S.cmsPubs ? 'No publisher record' : 'No publisher record made in Quill (the PUBLISHERS list could not be read)'), fp: G ? G.name : (P.footprintId ? 'group deleted' : 'Not chosen'), titles: P.titles.length, scen: nsc,
        st: statusOf(P), next: (function () { var k = peek(P); return k ? k.next : ''; })(),
        plan: G ? G.actual : null, planFrom: G ? 'footprint ' + G.name : '', pre: G ? G.pre : null, preA: G ? G.avails : null };   // v1.0.64: the footprint, not a scenario
    });
    var have = {}; S.pubs.forEach(function (P) { var R = rosterOf(P); if (R) have[R.id] = 1; });         // v1.1.0: PUBLISHERS with no page here yet
    if (!S.loading && !S.error) roster().forEach(function (R) { if (!have[R.id]) rows.push({ id: 'cms:' + R.id, name: R.name, rec: true, recT: 'Publisher record: ' + R.name, fp: '', titles: 0, scen: 0, plan: null, planFrom: '', pre: null, preA: null, st: liveTitles(R).length ? 'Live' : 'Prospect', next: '', adopt: R.id }); });
    rows = rows.filter(function (r) { return S.pFil === 'All' || r.st === S.pFil; });
    if (S.ptab) { try { S.ptab.destroy(); } catch (e) {} }
    S.ptab = window.IxTable.create(host, {
      id: 'qpr-prospects', zebra: true, pageSize: 0, minWidth: 980, noun: ['publisher', 'publishers'],
      columns: [
        { key: 'name', label: 'Publisher', w: 214, type: 'strong', sortable: true },
        { key: 'st', label: 'Status', w: 112, type: 'text', sortable: true, html: function (r) { return pill(r.st); } },
        { key: 'next', label: 'Next step', w: 200, type: 'text', sortable: true, text: function (r) { return r.next || '—'; } },
        { key: 'rec', label: 'Record', w: 86, type: 'text', sortable: true, html: function (r) { return '<span class="qpr-recdot ' + (r.rec ? 'on' : 'off') + '" title="' + esc(r.recT) + '"></span>'; } },
        { key: 'fp', label: 'Footprint', w: 180, type: 'text', sortable: true, html: function (r) { return r.adopt ? '—' : r.fp === 'Not chosen' ? 'Not chosen · <a class="qpr-lk" data-fbgo="' + esc(r.id) + '">Build</a>' : esc(r.fp); } },
        { key: 'titles', label: 'Print titles', w: 104, type: 'number', sortable: true, text: function (r) { return r.titles ? String(r.titles) : '—'; } },
        { key: 'scen', label: 'Scenarios', w: 100, type: 'number', sortable: true, text: function (r) { return r.scen ? String(r.scen) : '—'; } },
        { key: 'plan', label: 'Available Emails (Post)', w: 184, type: 'number', sortable: true, text: function (r) { return r.plan != null ? fmt(r.plan) : '—'; }, title: function (r) { return r.plan != null ? 'Post-hygiene emails in the ' + r.planFrom : 'No footprint yet'; } },
        { key: 'preA', label: 'Before hygiene', w: 130, type: 'number', sortable: true, text: function (r) { return r.plan != null ? String(preV(r.preA, r.pre)).replace(/<[^>]+>/g, '') : '—'; }, title: function () { return 'The same footprint before the hygiene cut'; } },
        { key: 'go', label: '', w: 92, fixed: true, type: 'action', html: function (r) { return r.adopt ? '<button type="button" class="qpr-adopt" data-padopt="' + esc(r.adopt) + '">Add page</button>' : '<button type="button" class="qpr-mbtn" data-menu="' + esc(r.id) + '" aria-label="More for this publisher">⋯</button><span class="qpr-go" aria-hidden="true">›</span>'; } }
      ],
      rows: rows,
      words: { empty: S.loading ? 'Reading…' : S.pFil !== 'All' ? 'No publisher has this status.' : 'No publishers yet. Use Add publisher.', noMatch: 'No publishers.' },
      onRender: function (root) {
        Array.prototype.forEach.call(root.querySelectorAll('tr[data-ixtb-row]'), function (tr) { var rid = tr.getAttribute('data-ixtb-row'); if (rid.indexOf('cms:') === 0) return; tr.setAttribute('data-pub', rid); tr.classList.add('qpr-prow'); });
        var m = $('qpr-pmenu'), b = S.menu && root.querySelector('[data-menu="' + S.menu + '"]'), box = $('qpr-plist');
        if (m && b && box) { var rb = b.getBoundingClientRect(), rr = box.getBoundingClientRect(); m.style.top = (rb.bottom - rr.top + 4) + 'px'; m.style.right = (rr.right - rb.right) + 'px'; }
      }
    });
  }
  function scSource(T) {                                                                            // v1.0.17
    var sc = scenById(T.scenarioId); if (!sc) return { gone: 'scenario deleted' };
    var nl = (sc.data.newsletters || []).filter(function (n) { return n.id === T.newsletterId; })[0];
    var G = groupById(sc.groupId); if (!nl) return { sc: sc, gone: 'newsletter removed' }; if (!G) return { sc: sc, gone: 'footprint group deleted' };
    var lines = scenLinesAll(G).filter(function (L) { return asgHas(sc.data, L.key, nl.id); }), z = {}, a = 0, act = 0;   // v1.0.65
    lines.forEach(function (L) { z[L.zip] = 1; a += L.a; act += L.act; });
    var same = S.scens.filter(function (x) { return x.groupId === sc.groupId; }), idx = same.indexOf(sc);
    return { sc: sc, nl: nl, lines: lines, z: Object.keys(z).length, a: a, act: act, pre: G.pre, letter: scLetter(idx < 0 ? 0 : idx) };
  }
  function scTitleRow(T) {
    var src = scSource(T), ok = !src.gone, tOp = S.openTitle === T.id && ok, ren = S.tEdit === T.id;
    var r = '<tr class="qpf-sub qpr-trow' + (ok ? ' qpr-tgo' : '') + (tOp ? ' op' : '') + '" data-title="' + esc(T.id) + '">' +
      (ren ? '<td class="qpr-formacts">' + fin('qpr-tename', T.name, 'Print title name') + '<button type="button" class="qpf-btn" data-te-save="' + esc(T.id) + '">Save</button><a class="qpr-lk" data-te-cx>Cancel</a></td>'
           : '<td class="qpr-b">' + esc(T.name) + '</td>') +
      '<td class="qpr-gcell">' + (src.sc ? '<span class="qpr-from">From Scenario ' + (src.letter || '') + ' · ' + esc(src.sc.name) + '</span>' : '') + (src.gone ? ' <span class="qpr-bad">' + src.gone + '</span>' : '') + '</td>' +
      '<td class="n">' + (ok ? src.z : '') + '</td><td class="n qpr-b">' + (ok ? fmt(src.act) : '') + '</td><td class="n m">' + (ok ? preV(src.a, src.pre) : '') + '</td>' +
      '<td class="qpr-mcell"><button type="button" class="qpr-mbtn" data-menu="' + esc(T.id) + '" aria-label="More for this title">⋯</button>' +
        (S.menu === T.id ? '<div class="qpr-menu"><button type="button" data-tren="' + esc(T.id) + '">Rename print title</button><button type="button" class="qpr-danger" data-del-title="' + esc(T.id) + '">Remove print title</button></div>' : '') +
      '</td><td class="chev">' + (ok ? '<i></i>' : '') + '</td></tr>';
    if (tOp) r += src.lines.map(function (L) {
      return '<tr class="qpf-sub qpr-pk"><td>' + esc(L.t || 'No town') + '</td><td>' + esc(L.zip) + (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : '') + '</td><td></td><td class="n qpr-b">' + fmt(L.act) + '</td><td class="n m">' + preV(L.a, src.pre) + '</td><td></td><td></td></tr>';
    }).join('') + (src.lines.length ? '' : '<tr class="qpf-sub qpr-pk"><td colspan="7" class="m">No lines are ticked into this newsletter yet.</td></tr>');
    return r;
  }
  function titleRows(P) {
      var sub = P.titles.map(function (T) {
        if (T.scenarioId) return scTitleRow(T);                                                       // v1.0.17
        var staged = S.tg.hasOwnProperty(T.id), gsel = staged ? S.tg[T.id] : T.groupId, g = groupTotals(T.groupId), gone = T.groupId && !g;
        var tOp = S.openTitle === T.id && g, ren = S.tEdit === T.id;
        var r = '<tr class="qpf-sub qpr-trow' + (g ? ' qpr-tgo' : '') + (tOp ? ' op' : '') + '" data-title="' + esc(T.id) + '">' +
          (ren ? '<td class="qpr-formacts">' + fin('qpr-tename', T.name, 'Print title name') + '<button type="button" class="qpf-btn" data-te-save="' + esc(T.id) + '">Save</button><a class="qpr-lk" data-te-cx>Cancel</a></td>'
               : '<td class="qpr-b">' + esc(T.name) + '</td>') +
          '<td class="qpr-gcell"><select class="qpr-sel qpr-tgsel' + (staged ? ' set' : '') + '" data-tg="' + esc(T.id) + '">' + titleSrcOpts(P, T, gsel) + '</select>' +
            (staged ? '<a class="qpr-lk" data-tg-save="' + esc(T.id) + '">Save</a><a class="qpr-lk" data-tg-cx="' + esc(T.id) + '">Cancel</a>' : (gone ? '<span class="qpr-bad">group deleted</span>' : '')) + '</td>' +
          '<td class="n">' + (g ? g.z : '') + '</td><td class="n qpr-b">' + (g ? fmt(g.act) : '') + '</td><td class="n m">' + (g ? preV(g.a, g.pre) : '') + '</td>' +
          '<td class="qpr-mcell"><button type="button" class="qpr-mbtn" data-menu="' + esc(T.id) + '" aria-label="More for this title">⋯</button>' +
            (S.menu === T.id ? '<div class="qpr-menu"><button type="button" data-tren="' + esc(T.id) + '">Rename print title</button>' + (g ? '<button type="button" data-gotogroup="' + esc(T.groupId) + '">Open its group</button>' : '') + '<button type="button" class="qpr-danger" data-del-title="' + esc(T.id) + '">Remove print title</button></div>' : '') +
          '</td><td class="chev">' + (g ? '<i></i>' : '') + '</td></tr>';
        if (tOp) {
          var G = groupById(T.groupId);
          r += byTown(G.picks || [], G.pre).map(function (x) {
            var mine = (G.picks || []).filter(function (p) { return (p.t || '') === x.t && p.z === x.zip; });
            var zr = esc(x.zip) + ' · ' + (mine.length === 1 ? esc(mine[0].r || 'Whole zip') : (x.r ? x.r + ' routes' : x.n + ' rows'));
            return '<tr class="qpf-sub qpr-pk"><td>' + esc(x.t || 'No town') + '</td><td>' + zr + '</td><td></td><td class="n qpr-b">' + fmt(x.act) + '</td><td class="n m">' + preV(x.a, G.pre) + '</td><td></td><td></td></tr>';
          }).join('') + '<tr class="qpf-sub qpr-pk"><td colspan="7"><a class="qpr-lk" data-gotogroup="' + esc(T.groupId) + '">Change these zips in Groups</a></td></tr>';
        }
        return r;
      }).join('');
      sub += S.tAdd === P.id
        ? '<tr class="qpf-sub qpr-form"><td>' + fin('qpr-tname', '', 'Print title name') + '</td><td class="qpr-gcell"><select class="qpr-sel qpr-tgsel' + (S.fv['qpr-tgroup'] ? ' set' : '') + '" id="qpr-tgroup">' + groupOpts(S.fv['qpr-tgroup'] || '') + '</select></td>' +
          '<td colspan="5" class="qpr-formacts"><button type="button" class="qpf-btn" data-t-save="' + esc(P.id) + '">Save</button><a class="qpr-lk" data-t-cx>Cancel</a></td></tr>'
        : '<tr class="qpf-sub"><td colspan="7"><a class="qpr-lk" data-t-add="' + esc(P.id) + '">+ Add print title</a></td></tr>';
      return sub;
  }
  function siteLabel(u) { return String(u || '').replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, ''); }
  function prospectHead(P, G) {                                                                       // v1.0.22
    var nsc = G ? S.scens.filter(function (x) { return x.groupId === G.id; }).length : 0, nt = P.titles.length;
    var editing = S.pEdit === P.id;
    var R = rosterOf(P), Q = window.QuillShell || {};
    var h = '<div class="qpr-pghd"><button type="button" class="qh-back" data-pback>← All publishers</button><div class="ps-titlerow">' + (editing
        ? '<div class="qpr-pedit">' + fin('qpr-pename', P.name, 'Publisher name') + fin('qpr-peweb', P.website, 'Website') +
          '<button type="button" class="qpf-btn" data-pe-save="' + esc(P.id) + '">Save</button><a class="qpr-lk" data-pe-cx>Cancel</a></div>'
        : '<h1>' + esc(P.name) + '</h1>' + infoBadge() + pill(statusOf(P))) +
      '<span class="qpr-mwrap"><button type="button" class="qpr-mbtn" data-menu="' + esc(P.id) + '" aria-label="More for this publisher">⋯</button>' +
        (S.menu === P.id ? '<div class="qpr-menu"><button type="button" data-pedit="' + esc(P.id) + '">Edit name and website</button><button type="button" data-pnote="' + esc(P.id) + '">' + (P.notes ? 'Edit note' : 'Add note') + '</button><button type="button" data-mine="' + esc(P.id) + '">Fill from website</button>' + (pubRecord(P) ? '' : '<button type="button" data-pmake="' + esc(P.id) + '">Create publisher record</button>') + '<button type="button" class="qpr-danger" data-del-pub="' + esc(P.id) + '">Delete prospect</button></div>' : '') +
      '</span><span class="sp"></span>' + (R && Q.portalLink ? Q.portalLink(R) : '') + '</div>';
    var facts = [];
    if (P.website) facts.push('<a class="qpr-site" href="' + esc(/^https?:/i.test(P.website) ? P.website : 'https://' + P.website) + '" target="_blank" rel="noopener">' + esc(siteLabel(P.website)) + '</a>');
    var pl = planFor(P);                                                                              // v1.0.44: the assigned towns are the plan; the footprint only filters
    facts.push(!G ? 'No footprint yet' : pl ? '<b>' + fmt(pl.act) + '</b> post-hygiene assigned (' + esc(pl.from) + ') · ' + fmt(G.actual) + ' in the footprint to choose from' : 'Nothing assigned yet · ' + fmt(G.actual) + ' in the footprint to choose from');
    facts.push(nsc + (nsc === 1 ? ' scenario' : ' scenarios'));
    facts.push(nt + (nt === 1 ? ' print title' : ' print titles'));
    h += '<div class="qpr-pfacts">' + facts.map(function (f) { return '<span>' + f + '</span>'; }).join('<span class="dot">·</span>') + '</div></div>';
    return h;
  }
  // v1.0.62: attachments and pasted things on the note (ix-prospect v1.0.24, R2)
  function attLoad(P) { S.att = S.att || {}; if (S.att[P.id] && S.att[P.id].files) return; S.att[P.id] = { files: null, busy: '' };
    call('/vl/prospects/publishers/' + P.id + '/files').then(function (j) { S.att[P.id].files = j.files || []; }, function (e) { S.att[P.id].files = []; S.att[P.id].err = (e && e.message) || String(e); }).then(function () { paintView(); }); }
  function attSize(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; }
  function attBlock(P) { return attachBlock(P); }
  function attachBlock(P) {
    attLoad(P); var A = S.att[P.id];
    var h = '<div class="qpr-att"><div class="qpr-atth"><span class="qpr-pnl">Attachments</span>' + (A.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i></i></span> ' + esc(A.busy) + '</span>' : '') + '</div>' +
      '<label class="qpr-attdrop" id="qpr-attdrop"><input type="file" id="qpr-attfile" multiple hidden>Drop a file here, paste a picture or text (⌘V), or <span class="qpr-lk">choose a file</span><span class="m"> · up to 25 MB each</span></label>';
    if (A.err) h += '<div class="qpr-bad">' + esc(A.err) + '</div>';
    if (!A.files) h += '<div class="m">Loading…</div>';
    else if (!A.files.length) h += '<div class="m qpr-attnone">Nothing attached yet.</div>';
    else h += '<div class="qpr-attlist">' + A.files.map(function (f) {
      var meta = '<span class="m">' + (f.kind === 'text' ? 'pasted text · ' + fmt(f.size) + ' characters' : attSize(f.size)) + ' · ' + esc(day(f.at)) + (f.by ? ' · ' + esc(f.by) : '') + '</span>';
      var rm = S.attRm === f.id ? '<span class="qpr-attrm">Remove? <a class="qpr-lk qpr-danger" data-attrm-go="' + esc(f.id) + '">Yes</a> · <a class="qpr-lk" data-attrm-cx>Cancel</a></span>' : '<a class="qpr-lk qpr-danger" data-attrm="' + esc(f.id) + '">Remove</a>';
      if (f.kind === 'text') { var open = S.attOpen === f.id, long = (f.text || '').length > 400;
        return '<div class="qpr-attrow txt"><div class="qpr-attn"><b>' + esc(f.name) + '</b> ' + meta + rm + '</div><pre class="qpr-atttx' + (open || !long ? ' open' : '') + '">' + esc(open || !long ? f.text : f.text.slice(0, 400) + '…') + '</pre>' +
          (long ? '<a class="qpr-lk" data-attshow="' + esc(f.id) + '">' + (open ? 'Show less' : 'Show all') + '</a>' : '') + '</div>'; }
      return '<div class="qpr-attrow"><div class="qpr-attn"><a class="qpr-lk qpr-attopen" data-attopen="' + esc(f.id) + '"><b>' + esc(f.name) + '</b></a> ' + meta + rm + '</div></div>';
    }).join('') + '</div>';
    return h + '</div>';
  }
  function attUpload(P, items) {                                                                      // items: [{ file } | { text }]
    var A = S.att[P.id]; if (!A || !items.length) return;
    var big = items.filter(function (x) { return x.file && x.file.size > 25 * 1024 * 1024; }); if (big.length) { note(esc(big.map(function (x) { return x.file.name; }).join(', ')) + ': files can be up to 25 MB.', true); items = items.filter(function (x) { return big.indexOf(x) < 0; }); if (!items.length) return; }
    var n = 0; A.busy = 'Saving ' + items.length + (items.length === 1 ? ' item…' : ' items…'); paintView();
    token().then(function (tok) {
      return items.reduce(function (pr, x) { return pr.then(function () {
        var isT = x.text != null, name = isT ? '' : (x.file.name || ('Pasted picture ' + new Date().toLocaleString())),
          u = CFG.url + '/vl/prospects/publishers/' + P.id + '/files?kind=' + (isT ? 'text' : 'file') + (name ? '&name=' + encodeURIComponent(name) : '');
        return fetch(u, { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': isT ? 'text/plain' : (x.file.type || 'application/octet-stream') }, body: isT ? x.text : x.file })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status)); A.files.unshift(j.file); n++; }); });
      }); }, Promise.resolve());
    }).then(function () { note('Saved ' + n + (n === 1 ? ' attachment' : ' attachments') + ' to <b>' + esc(P.name) + '</b>.'); },
      function (e) { note('Could not save: ' + esc((e && e.message) || e) + (n ? ' (' + n + ' saved before this)' : '') + '.', true); })
      .then(function () { A.busy = ''; paintView(); });
  }
  function attOpen(fid) {
    var w = window.open('', '_blank'); if (w) w.document.write('<p style="font:14px sans-serif">Opening…</p>');
    token().then(function (tok) { return fetch(CFG.url + '/vl/files/' + fid + '/raw', { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' }); })
      .then(function (r) { if (!r.ok) return r.json().then(function (j) { throw new Error(j.error || ('HTTP ' + r.status)); }); return r.blob(); })
      .then(function (b) { var url = URL.createObjectURL(b); if (w) w.location.href = url; else window.location.href = url; })
      .catch(function (e) { if (w) w.close(); note('Could not open it: ' + esc((e && e.message) || e) + '.', true); });
  }
  function attClick(t, P) {
    if (!P) return false;
    var ao = t.closest('[data-attopen]'); if (ao) { attOpen(ao.getAttribute('data-attopen')); return true; }
    var as = t.closest('[data-attshow]'); if (as) { var id = as.getAttribute('data-attshow'); S.attOpen = S.attOpen === id ? '' : id; paintView(); return true; }
    var ar = t.closest('[data-attrm]'); if (ar) { S.attRm = ar.getAttribute('data-attrm'); paintView(); return true; }
    if (t.closest('[data-attrm-cx]')) { S.attRm = ''; paintView(); return true; }
    var ag = t.closest('[data-attrm-go]'); if (ag) { var fid = ag.getAttribute('data-attrm-go'), A = S.att[P.id]; S.attRm = ''; A.busy = 'Removing…'; paintView();
      call('/vl/files/' + fid + '/delete', {}).then(function () { A.files = A.files.filter(function (f) { return f.id !== fid; }); }, function (e) { note('Could not remove it: ' + esc((e && e.message) || e) + '.', true); }).then(function () { A.busy = ''; paintView(); });
      return true; }
    return false;
  }
  function pubNoteBlock(P) {                                                                          // v1.0.22
    if (S.pNote === P.id) {
      var ch = S.pNoteDraft !== (P.notes || '');
      return '<div class="qpr-pnote ed"><div class="qpr-pnl">Note</div><textarea id="qpr-pnote" class="qpr-gnta' + (ch ? ' set' : '') + '" maxlength="2000" placeholder="Anything to remember about this prospect: who you spoke to, what they said, what is next.">' + esc(S.pNoteDraft) + '</textarea>' +
        '<div class="qpr-gnact"><button type="button" class="qpf-btn" data-pnote-save="' + esc(P.id) + '">Save</button><a class="qpr-lk" data-pnote-cx>Cancel</a></div></div>';
    }
    if (!P.notes) return '<div class="qpr-pnote empty"><div class="qpr-pntx m">No note yet.</div><a class="qpr-lk" data-pnote="' + esc(P.id) + '">+ Add a note</a></div>';
    return '<div class="qpr-pnote"><div class="qpr-pnl">Note<span class="dot">·</span><a class="qpr-lk" data-pnote="' + esc(P.id) + '">Edit note</a></div><div class="qpr-pntx">' + esc(P.notes) + '</div></div>';
  }
  // ── v1.0.35: publisher miner ─────────────────────────────
  var FLIP_HOSTS = ['issuu.com', 'flipsnack.com', 'yumpu.com', 'joomag.com', 'fliphtml5.com', 'calameo.com', 'publuu.com', 'heyzine.com', 'anyflip.com', 'flipbookpdf.net', 'flipbuilder.com', 'paperturn-view.com', 'readymag.com'];   // HC-P-QPR3-1
  // v1.0.40: Jeff's prospecting assumptions. Defaults here; saved values (Assumptions tab) win. kind: num | text | list | note
  var ASSUME_DEFS = [
    { k: 'lookbackMonths', label: 'Look-back', kind: 'num', unit: 'months', def: 12, used: 'Issue history', why: 'How far back to read each print title’s issues.' },
    { k: 'weeksPerMonth', label: 'Weeks in a month', kind: 'num', unit: 'weeks', def: 4.33, used: 'Issue history', why: 'Turns the months an issue covers into weeks, to compare with a weekly newsletter.' },
    { k: 'articlesPerNewsletter', label: 'Articles per weekly newsletter', kind: 'num', unit: 'articles', def: 6, used: 'Issue history, PDF analysis (next)', why: 'Feature articles one weekly newsletter needs; with the period it tells how much an issue must supply.' },
    { k: 'printParseUrl', label: 'Page reader address', kind: 'text', def: '', used: 'Content (count from PDF or capture)', why: 'The ix-print-parse Worker the Allocator uses. Only needed when the page does not already set printParseWorker.' },
    { k: 'readMaxPages', label: 'Most pages read per issue', kind: 'num', unit: 'pages', def: 160, used: 'Content (count from PDF)', why: 'A guard against reading the wrong file.' },
    { k: 'issuesAtOnce', label: 'Issues read at once', kind: 'num', unit: 'issues', def: 2, used: 'Print revenue', why: 'How many issues the run over every title reads side by side (1 to 4). More is faster, until the AI service pushes back.' },
    { k: 'measureModel', label: 'Model that measures ads', kind: 'text', def: 'claude-sonnet-5-5', used: 'Print revenue, Content', why: 'Finds each ad’s edges on its page and copies the rate sheet. The same model the Allocator’s ad boxes use.' },
    { k: 'combinedIssues', label: 'Combined issues', kind: 'text', def: 'A combined issue (e.g. Summer, Dec/Jan) covers every month it names; its period runs until the next issue comes out.', used: 'Issue history', why: 'How a skipped or doubled month is read.' },
    { k: 'planningNumber', label: 'Planning number', kind: 'text', def: 'Post-hygiene is the planning number; pre-hygiene is shown beside it in grey.', used: 'Footprint, Print titles, Scenarios', why: 'Every total is on post-hygiene.' },
    { k: 'titleFiller', label: 'Words ignored when matching title names', kind: 'list', def: ['the', 'a', 'an', 'magazine', 'magazines', 'mag', 'inside', 'of', 'and', 'news', 'newsletter', 'edition', 'monthly'], used: 'Fill from website, Import, Media kits, Issue history', why: '“Suburban Essex” matches “Suburban Essex Magazine”.' },
    { k: 'mineMaxPages', label: 'Website pages read', kind: 'num', unit: 'pages', def: 8, used: 'Fill from website', why: 'Pages naming a print title first, then contact, about and the like.' },
    { k: 'mineMaxPdfs', label: 'Website PDFs read', kind: 'num', unit: 'PDFs', def: 4, used: 'Fill from website', why: 'Media kits, flyers and coverage maps on the publisher’s own site.' },
    { k: 'relationEmail', label: 'inbxify relationship email', kind: 'text', def: '', used: 'Create publisher record', why: 'Goes into PUBLISHERS inbxify-relationship-email for every new publisher.' },
    { k: 'aiModel', label: 'AI model', kind: 'text', def: 'claude-sonnet-4-6', used: 'Fill from website, Import, Media kits, Issue history', why: 'The model the Anthropic proxy is asked to use.' },
    { k: 'preHygieneCut', label: 'Pre-hygiene cut', kind: 'worker', used: 'Groups, Footprint (ix-prospect /vl/meta)', why: 'The share taken off pre-hygiene to estimate post-hygiene when a list has no post-hygiene figure. Lives in the Worker: change it there.' }
  ];
  function A(k) { var d = ASSUME_DEFS.filter(function (x) { return x.k === k; })[0], v = S.assume && S.assume[k]; return v === undefined || v === null || v === '' ? (d ? d.def : undefined) : v; }
  var MINE_MODEL = 'claude-sonnet-4-6';                                                                // HC-P-QPR3-2 (now A('aiModel'))
  var MINE_PAGE_RE = /contact|about|advertis|media.?kit|rate|magazine|publication|our.?titles|titles|issues?|digital|edition|archive|read.?online|flip|coverage|distribution|area|towns/i;   // HC-P-QPR3-3
  var MINE_PDF_RE = /media.?kit|rate|flyer|coverage|distribution|map|advertis|towns|area/i;          // HC-P-QPR3-5
  var MINE_MAX_PAGES = 8, MINE_MAX_PDFS = 4;                                                         // HC-P-QPR3-3
  var TITLE_FILLER = ['the', 'a', 'an', 'magazine', 'magazines', 'mag', 'inside', 'of', 'and', 'news', 'newsletter', 'edition', 'monthly'];   // HC-P-QPR3-4
  function titleWords(n) { var F = A('titleFiller') || TITLE_FILLER; return String(n || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(function (w) { return w && F.indexOf(w) < 0; }); }
  function titleMatch(name, list) {                                                                   // v1.0.36: the existing print title this name means, or null
    var a = titleWords(name); if (!a.length) return null;
    var exact = null, part = null;
    list.forEach(function (T) { var b = titleWords(T.name); if (!b.length) return;
      if (a.join(' ') === b.join(' ')) { exact = exact || T; return; }
      var inB = a.every(function (w) { return b.indexOf(w) >= 0; }), inA = b.every(function (w) { return a.indexOf(w) >= 0; });
      if ((inB || inA) && !part) part = T; });
    return exact || part;
  }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; } }
  function isFlip(u) { var h = hostOf(u); return FLIP_HOSTS.some(function (x) { return h === x || h.slice(-(x.length + 1)) === '.' + x; }) || /\.pdf(\?|$)/i.test(u); }
  // ── v1.0.42: the publisher tile, in PUBLISHERS' own fields ──
  var PUB_FIELDS = [                                                                                 // HC-P-QPR4-1: PUBLISHERS fields an outside source can tell us
    { k: 'name', label: 'Publisher name', slug: 'name' }, { k: 'contactName', label: 'Contact name', slug: 'contact-name' },
    { k: 'phone', label: 'Business phone', slug: 'business-phone' }, { k: 'email', label: 'Business email', slug: 'business-email', mail: 1 },
    { k: 'website', label: 'Website', slug: 'member-s-website', url: 1 }, { k: 'scheduler', label: 'Online scheduler', slug: 'online-scheduler', url: 1 },
    { k: 'logo', label: 'Publisher logo', slug: 'publisher-logo-ulc-link', url: 1, img: 1 },
    { k: 'instagram', label: 'Instagram', slug: 'instagram', url: 1 }, { k: 'facebook', label: 'Facebook', slug: 'facebook', url: 1 },
    { k: 'linkedin', label: 'LinkedIn', slug: 'linkedin', url: 1 }, { k: 'x', label: 'X Twitter', slug: 'x-twitter', url: 1 },
    { k: 'youtube', label: 'You Tube', slug: 'you-tube', url: 1 }, { k: 'tiktok', label: 'TikTok', slug: 'tiktok', url: 1 }];
  function pubSaved(P) {                                                                             // what is saved, with older profiles read into the same shape
    var pf = P.profile || {}, so = pf.social || {}, v = {}, p = pf.pub || {};
    var old = { name: pf.name || P.name || '', contactName: '', phone: pf.phone || '', email: (pf.emails || [])[0] || '', website: P.website || '', scheduler: '', logo: '',
      instagram: so.instagram || '', facebook: so.facebook || '', linkedin: so.linkedin || '', x: so.x || so.twitter || '', youtube: so.youtube || '', tiktok: so.tiktok || '' };
    PUB_FIELDS.forEach(function (f) { v[f.k] = p[f.k] != null ? String(p[f.k]) : old[f.k]; });
    return { pub: v, address: pf.address || '', contacts: JSON.parse(JSON.stringify(pf.contacts || [])), ti: {} };
  }
  function pubWork(P) { if (!S.pw || S.pw.pid !== P.id) { var b = pubSaved(P); S.pw = { pid: P.id, pub: b.pub, address: b.address, contacts: b.contacts, ti: {}, edit: false, shot: null, found: '', conf: [] }; } return S.pw; }
  function pubSig(x) { var t = {}; Object.keys(x.ti || {}).forEach(function (k) { var r = {}; Object.keys(x.ti[k]).forEach(function (f) { if (x.ti[k][f]) r[f] = x.ti[k][f]; }); if (Object.keys(r).length) t[k] = r; });
    return JSON.stringify({ pub: x.pub, address: x.address, contacts: (x.contacts || []).map(function (c) { return [c.name || '', c.role || '', c.email || '', c.phone || '']; }), ti: t }); }
  function pubDirty(P) { return !!(S.pw && S.pw.pid === P.id && (pubSig(S.pw) !== pubSig(pubSaved(P)) || S.pw.conf.length)); }
  function pubRail(P) {
    if (!window.IxSaveRail || !pubDirty(P)) return '';
    var W = S.pw, b = pubSaved(P), n = PUB_FIELDS.filter(function (f) { return W.pub[f.k] !== b.pub[f.k]; }).length + (W.address !== b.address ? 1 : 0), nt = Object.keys(W.ti).length;
    var nc = W.contacts.length - b.contacts.length, bits = [];
    if (n) bits.push(n + (n === 1 ? ' field' : ' fields')); if (nc > 0) bits.push(nc + (nc === 1 ? ' new person' : ' new people')); else if (JSON.stringify(W.contacts) !== JSON.stringify(b.contacts)) bits.push('the people');
    if (nt) bits.push('facts for ' + nt + (nt === 1 ? ' print title' : ' print titles') + ' (Intel)');
    var und = W.conf.filter(function (c) { return !c.pick; }).length;
    return window.IxSaveRail.html({ key: 'pub', attr: 'data-prail', note: (bits.length ? 'Save keeps ' + bits.join(', ') + ' for ' + esc(P.name) + '.' : 'Nothing changes until you choose.') + (und ? ' ' + und + (und === 1 ? ' disagreement is' : ' disagreements are') + ' undecided and will keep the saved value.' : ''),
      cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save publisher', act: 'save' } });
  }
  function paintPubRail(P) { var r = $('qpr-prail'); if (r) r.innerHTML = pubRail(P); }
  // v1.0.46: Create publisher record — what goes into PUBLISHERS, then write it live
  var MK_FIELDS = [['name', 'Publisher name', 'name'], ['contactName', 'Contact name', 'contact-name'], ['phone', 'Business phone', 'business-phone', 1], ['email', 'Business email', 'business-email', 1],
    ['website', 'Website', 'member-s-website'], ['scheduler', 'Online scheduler', 'online-scheduler'], ['logo', 'Publisher logo', 'publisher-logo-ulc-link'], ['instagram', 'Instagram', 'instagram'], ['facebook', 'Facebook', 'facebook'],
    ['linkedin', 'LinkedIn', 'linkedin'], ['x', 'X Twitter', 'x-twitter'], ['youtube', 'You Tube', 'you-tube'], ['tiktok', 'TikTok', 'tiktok']];   // HC-P-QPR4-1 (same list as PUB_FIELDS)
  function mkSlug(v) { return String(v || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }
  function mkCard(P) {
    var K = S.mk; if (!K || K.pid !== P.id || (P.profile && P.profile.cms)) return '';
    var v = pubSaved(P).pub, mail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/, miss = [];
    if (!v.phone) miss.push('Business phone'); if (!mail.test(v.email || '')) miss.push('Business email'); if (!mail.test(K.rel)) miss.push('inbxify relationship email');
    var h = '<div class="qpr-ovcard qpr-mk"><div class="qpr-povh"><span>Create publisher record · goes live in PUBLISHERS</span><a class="qpr-lk" data-mk-cx>Cancel</a></div>' +
      '<div class="qpr-mkg">' + MK_FIELDS.map(function (f) { var val = v[f[0]] || '', bad = f[3] && (f[0] === 'email' ? !mail.test(val) : !val);
        return '<div class="qpr-mkr' + (bad ? ' bad' : '') + '"><span class="qpr-pfl">' + esc(f[1]) + '</span><span class="qpr-mkv">' + (val ? esc(val) : (f[3] ? 'required' : '<span class="m">—</span>')) + '</span></div>'; }).join('') +
      '<div class="qpr-mkr"><span class="qpr-pfl">Slug</span><span class="qpr-mkv">' + esc(mkSlug(v.name)) + '</span></div>' +
      '<div class="qpr-mkr' + (mail.test(K.rel) ? '' : ' bad') + '"><span class="qpr-pfl">inbxify relationship email</span><span class="qpr-mkv"><input class="qpr-in' + (K.rel !== (A('relationEmail') || '') ? ' set' : '') + '" id="qpr-mkrel" value="' + esc(K.rel) + '" placeholder="required"></span></div></div>';
    if (K.existing && K.existing.length) h += '<div class="qpr-pconf"><div class="qpr-pubk">PUBLISHERS already has</div>' + K.existing.map(function (x) { return '<div class="qpr-pcr qpr-mkx"><span class="qpr-pcl">' + esc(x.name) + '</span><span class="m">' + esc(x.slug) + '</span><span></span><span class="qpr-pca"><button type="button" class="qpf-btn ghost" data-mk-link="' + esc(x.id) + '">Link to this one</button></span></div>'; }).join('') + '<div class="qpr-pubsrc">Nothing was written. Link to the existing record, or change the publisher name on the tile and try again.</div></div>';
    h += '<div class="qpr-impact">' + (K.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i></i></span> Writing to Webflow…</span>' : '<button type="button" class="qpf-btn" data-mk-go' + (miss.length ? ' disabled' : '') + '>Create live in PUBLISHERS</button>') +
      (miss.length ? '<span class="qpr-mkmiss">Needed first: ' + esc(miss.join(', ')) + (miss.length && miss.indexOf('inbxify relationship email') < 0 || miss.length > 1 ? '. Fill the publisher fields with Edit on the tile below.' : '.') + '</span>' : '') + '</div>' +
      '<div class="qpr-pubsrc">Writes the publisher only; titles are made in Onboarding. Unsaved edits on the tile are not included: save them first.</div></div>';
    return h;
  }
  function mkRun(P, linkTo) {
    var K = S.mk, v = pubSaved(P).pub; K.busy = true; K.existing = null; paintView();
    var fields = {}; MK_FIELDS.forEach(function (f) { fields[f[0]] = v[f[0]] || ''; }); fields.relationEmail = K.rel;
    call('/vl/cms/publisher', linkTo ? { prospectId: P.id, linkTo: linkTo } : { prospectId: P.id, fields: fields }).then(function (j) {
      P.profile = j.profile; S.mk = null; S.pw = null; note(j.linked ? 'Linked to ' + esc(j.item.name) + ' in PUBLISHERS.' : 'Made ' + esc(j.item.name) + ' in PUBLISHERS, live.' + (j.selfId === false ? ' Its own id field could not be written; fill it in Webflow.' : ''));
    }).catch(function (e) { K.busy = false; if (e && e.existing) K.existing = e.existing; note((e && e.existing ? '' : 'Not made: ') + esc((e && e.message) || e) + (e && e.existing ? '' : '.'), true); }).then(function () { paintView(); });
  }
  function mkClick(t) {
    var P = pubById(S.openPub); if (!P || !S.mk) return false;
    if (t.closest('[data-mk-cx]')) { S.mk = null; paintView(); return true; }
    if (t.closest('[data-mk-go]')) { mkRun(P); return true; }
    var l = t.closest('[data-mk-link]'); if (l) { mkRun(P, l.getAttribute('data-mk-link')); return true; }
    return false;
  }
  function pubPanel(P) {
    var pf = P.profile || {}, M = S.mine && S.mine.pid === P.id ? S.mine : null;
    if (M) return mineReview(P, M);
    var W = S.pw && S.pw.pid === P.id ? S.pw : null, base = pubSaved(P), cur = W || base, ed = W && W.edit, shot = W && W.shot;
    var link = function (u, t) { return '<a class="qpr-lk" href="' + esc(/^https?:/i.test(u) ? u : 'https://' + u) + '" target="_blank" rel="noopener">' + esc(t || siteLabel(u)) + '</a>'; };
    var cms = pf.cms;
    var h = '<div class="qpr-pubp' + (W && pubDirty(P) ? ' op' : '') + '"><div class="qpr-povh"><span>Publisher' + (cms ? ' <span class="qpr-cmsok">Publisher record: ' + esc(cms.name) + (cms.linked ? ' · linked ' : ' · live since ') + esc(String(cms.at || '').slice(0, 10)) + '</span>' : '') + '</span><span class="qpr-pubacts">' +
      (shot ? '' : '<a class="qpr-lk" data-pshot>Read a screenshot</a>') +
      (P.website ? '<a class="qpr-lk" data-mine="' + esc(P.id) + '">' + (pf.source ? 'Fill again from website' : 'Fill from website') + '</a>' : '') +
      (ed ? '<a class="qpr-lk" data-pedit-cx>Cancel</a>' : '<a class="qpr-lk" data-pedit2>Edit</a>') + '</span></div>';
    if (shot) h += '<div class="qpr-impf"><label class="qpr-impl">Screenshot</label><div class="qpr-impdrop" id="qpr-pshotdrop">' +
      shot.imgs.map(function (im, i) { return '<span class="qpr-impimg"><img src="data:' + im.mime + ';base64,' + im.base64 + '" alt=""><button type="button" data-pshotx="' + i + '" title="Remove this picture">×</button></span>'; }).join('') +
      '<span class="qpr-impdh">Paste a screenshot here (⌘V) or drop it: a masthead, a contact page, a media kit page. Several pictures are fine.</span></div>' +
      '<div class="qpr-impact">' + (shot.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i></i></span> Reading the screenshot…</span>' : '<button type="button" class="qpf-btn" data-pshot-run>Read it</button><a class="qpr-lk" data-pshot-cx>Cancel</a>') + '</div></div>';
    h += '<div class="qpr-pubf">' + PUB_FIELDS.map(function (f) {
      var v = cur.pub[f.k] || '', ch = W && v !== base.pub[f.k];
      var val = ed ? '<input class="qpr-in qpr-pfin' + (ch ? ' set' : '') + '" data-pf="' + f.k + '" value="' + esc(v) + '">'
        : !v ? '<span class="m">—</span>' : f.img ? '<a href="' + esc(v) + '" target="_blank" rel="noopener"><img class="qpr-plogo" src="' + esc(v) + '" alt=""></a>'
        : f.mail ? '<a class="qpr-lk" href="mailto:' + esc(v) + '">' + esc(v) + '</a>' : f.url ? link(v) : esc(v);
      return '<div class="qpr-pft' + (ch ? ' set' : '') + '"><span class="qpr-pfl">' + esc(f.label) + '</span><span class="qpr-pfv">' + val + '</span></div>';
    }).join('') + '</div>';
    var row = function (k, v, ch) { return '<div class="qpr-pubr' + (ch ? ' set' : '') + '"><span class="qpr-pubk">' + k + '</span><span class="qpr-pubv">' + (v || '<span class="m">—</span>') + '</span></div>'; };
    var bc = {}; base.contacts.forEach(function (c) { bc[String(c.name || c.email).toLowerCase()] = 1; });
    h += '<div class="qpr-pubg">' +
      row('Address', ed ? '<input class="qpr-in qpr-pfin qpr-pfaddr' + (W.address !== base.address ? ' set' : '') + '" data-pf="address" value="' + esc(cur.address) + '">' : esc(cur.address), W && cur.address !== base.address) +
      row('People', cur.contacts.map(function (c, i) { var nw = W && !bc[String(c.name || c.email).toLowerCase()];
        return '<span class="qpr-pperson' + (nw ? ' set' : '') + '">' + esc(c.name || '') + (c.role ? ' <span class="m">' + esc(c.role) + '</span>' : '') + (c.email ? ' · ' + esc(c.email) : '') + (c.phone ? ' · ' + esc(c.phone) : '') +
          (ed || nw ? ' <a class="qpr-lk qpr-danger" data-pcx="' + i + '" title="Take this person off">×</a>' : '') + '</span>'; }).join('')) +
      row('Back issues', (pf.backIssues || []).map(function (b) { return (b.title ? esc(b.title) + ': ' : '') + link(b.url, siteLabel(b.url) + (b.kind === 'pdf' ? ' (PDF)' : '')); }).join('<br>')) +
      '</div>';
    var tk = W ? Object.keys(W.ti) : [];
    if (false && tk.length) h += '<div class="qpr-pti"><div class="qpr-pubk">For print titles (saved to Intel)</div>' + tk.map(function (id) { var T = P.titles.filter(function (x) { return x.id === id; })[0], r = W.ti[id];
      return '<div class="qpr-ptir set"><b>' + esc(T ? T.name : id) + '</b>' + ['circulation', 'frequency', 'towns', 'notes'].filter(function (f) { return r[f]; }).map(function (f) { return '<span><i>' + f + '</i> ' + esc(r[f]) + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
    if (W && W.conf.length) h += '<div class="qpr-pconf"><div class="qpr-pubk">To decide · ' + W.conf.length + (W.conf.length === 1 ? ' disagreement' : ' disagreements') + '</div>' +
      W.conf.map(function (c, i) {
        return '<div class="qpr-pcr' + (c.pick ? ' done' : '') + '"><span class="qpr-pcl">' + esc(c.label) + '</span>' +
          '<span class="qpr-pcv' + (c.pick === 'keep' ? ' on' : '') + '"><i>Saved</i>' + esc(c.saved) + '</span>' +
          '<span class="qpr-pcv' + (c.pick === 'use' ? ' on' : '') + '"><i>' + esc(c.from) + '</i>' + esc(c.seen) + '</span>' +
          '<span class="qpr-pca"><button type="button" class="qpf-btn ghost' + (c.pick === 'keep' ? ' on' : '') + '" data-pck="' + i + '">Keep</button><button type="button" class="qpf-btn ghost' + (c.pick === 'use' ? ' on' : '') + '" data-pcu="' + i + '">Use</button></span></div>';
      }).join('') + '</div>';
    if (W && W.found) h += '<div class="qpr-pubsrc">' + esc(W.found) + '</div>';
    h += driveRow(P, pf) +
      (pf.source ? '<div class="qpr-pubsrc">Website read ' + esc(siteLabel((pf.source && pf.source.url) || P.website)) + (P.profileAt ? ' on ' + esc(String(P.profileAt).slice(0, 10)) : '') + (pf.notes ? ' · ' + esc(pf.notes) : '') + '</div>' : '') +
      (pf.pubAt ? '<div class="qpr-pubsrc">Publisher fields last saved ' + esc(String(pf.pubAt).slice(0, 10)) + (pf.pubFrom ? ' (' + esc(pf.pubFrom) + ')' : '') + '.</div>' : '') + '</div>';
    return h + '<div class="qpr-railslot" id="qpr-prail">' + pubRail(P) + '</div>';
  }
  function pshotAdd(files) { imgsToB64(files, function (im) { if (S.pw && S.pw.shot) { S.pw.shot.imgs.push(im); paintView(); } }); }
  function imgsToB64(files, cb) {
    Array.prototype.forEach.call(files || [], function (f) { if (!/^image\//.test(f.type)) return;
      var r = new FileReader(); r.onload = function () { var img = new Image(); img.onload = function () {
        var sc = Math.min(1, 2000 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb({ mime: 'image/jpeg', base64: c.toDataURL('image/jpeg', 0.9).split(',')[1] }); }; img.src = r.result; }; r.readAsDataURL(f); });
  }
  function pshotRun(P) {
    var W = pubWork(P), sh = W.shot; if (!sh.imgs.length) { note('Paste a screenshot first.', true); return; }
    if (!aiProxyReady()) return; sh.busy = true; paintView();
    var content = sh.imgs.map(function (im) { return { type: 'image', source: { type: 'base64', media_type: im.mime, data: im.base64 } }; });
    content.push({ type: 'text', text: 'These pictures come from the print publisher ' + P.name + ' (a masthead, a contact page, a media kit page or similar). Their print titles: ' + (P.titles.map(function (T) { return T.name; }).join('; ') || 'none listed') + '.\n' +
      'SCREENSHOT TASK. Read only what is printed; leave anything not shown empty; never guess or build a web address that is not printed.\n' +
      'publisher: the business\'s details. contactName: the person who runs the business (publisher, owner, founder or CEO) if one is named. phone and email: the main business ones. website, scheduler (an online booking link), logo (only a printed image address), instagram, facebook, linkedin, x, youtube, tiktok: addresses or handles as printed.\n' +
      'address: the business address as one line. contacts: every person named, with role as printed, and email or phone if printed beside them.\n' +
      'titles: for each print title the pictures speak about (the masthead\'s own title counts), its name as printed, circulation as printed (e.g. "32,000"), towns it is delivered to, frequency if stated, and notes: how it is distributed and any next issue, advertising deadline or in-home dates, in one short line.\n' +
      'Return JSON only: {"publisher":{"name":"","contactName":"","phone":"","email":"","website":"","scheduler":"","logo":"","instagram":"","facebook":"","linkedin":"","x":"","youtube":"","tiktok":""},"address":"","contacts":[{"name":"","role":"","email":"","phone":""}],"titles":[{"name":"","circulation":"","towns":[],"frequency":"","notes":""}],"note":""}' });
    fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: A('aiModel'), max_tokens: 4000, system: 'You read screenshots and answer with JSON only.', messages: [{ role: 'user', content: content }] }) })
      .then(function (res) { return res.text().then(function (t) { var d; try { d = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer in JSON'); }
        if (!res.ok) throw new Error((d && d.error && (d.error.message || d.error)) || ('HTTP ' + res.status));
        var raw = ((d.content || []).filter(function (b) { return b.type === 'text'; })[0] || {}).text || '', a = raw.indexOf('{'), b = raw.lastIndexOf('}'); if (a < 0) throw new Error('nothing could be read'); return JSON.parse(raw.slice(a, b + 1)); }); })
      .then(function (j) {
        var r = pubMerge(P, { pub: j.publisher || {}, address: j.address, contacts: j.contacts, titles: j.titles }, 'Screenshot'), got = r.got, miss = r.miss;
        W.shot = null; W.from = 'screenshot';
        W.found = pubFoundLine('the screenshot', r) + (j.note ? ' ' + j.note : '');
        note(pubNoteLine('the screenshot', r));
      }).catch(function (e) { sh.busy = false; note('Could not read the screenshot: ' + esc((e && e.message) || e) + '.', true); })
      .then(function () { paintView(); });
  }
  // v1.0.43: one merge for every outside source — blanks take the value; a disagreement waits for a decision
  function normV(v) { return String(v || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[^a-z0-9]+/g, ''); }
  function pubMerge(P, obs, from) {
    var W = pubWork(P), got = [], miss = [], nconf = 0;
    var seen = function (key, label, cur, val, set) {                                               // returns nothing; fills a blank, or files a disagreement
      val = String(val || '').trim(); if (!val) return;
      if (!String(cur || '').trim()) { set(val); got.push(label); return; }
      if (normV(cur) === normV(val)) return;
      var old = W.conf.filter(function (c) { return c.key === key; })[0];
      if (old) { if (normV(old.seen) === normV(val)) return; W.conf.splice(W.conf.indexOf(old), 1); }
      W.conf.push({ key: key, label: label, saved: String(cur), seen: val, from: from, pick: '' }); nconf++;
    };
    var pp = obs.pub || {};
    PUB_FIELDS.forEach(function (f) { seen('pub.' + f.k, f.label, W.pub[f.k], String(pp[f.k] || '').slice(0, 300), function (v) { W.pub[f.k] = v; }); });
    seen('address', 'Address', W.address, String(obs.address || '').slice(0, 300), function (v) { W.address = v; });
    var have = {}, np = 0; W.contacts.forEach(function (c) { have[String(c.name || c.email).toLowerCase()] = c; });
    (obs.contacts || []).forEach(function (c) { if (!c || !(c.name || c.email)) return; var k = String(c.name || c.email).toLowerCase(), o = have[k];
      if (o) { [['role', 'role'], ['email', 'email'], ['phone', 'phone']].forEach(function (f) { seen('contact.' + k + '.' + f[0], (o.name || o.email) + ' · ' + f[1], o[f[0]], String(c[f[0]] || '').slice(0, 120), function (v) { o[f[0]] = v; }); }); }
      else if (W.contacts.length < 40) { var nc = { name: String(c.name || '').slice(0, 120), role: String(c.role || '').slice(0, 120), email: String(c.email || '').slice(0, 120), phone: String(c.phone || '').slice(0, 60) }; W.contacts.push(nc); have[k] = nc; np++; } });
    if (np) got.push(np + (np === 1 ? ' person' : ' people'));
    var sti = (P.profile || {}).titleIntel || {};
    (obs.titles || []).forEach(function (x) { if (!x || !x.name) return; var T = titleMatch(x.name, P.titles); if (!T) { miss.push(x.name); return; }
      var r = W.ti[T.id] = W.ti[T.id] || {}, was = sti[T.id] || {}, cur = function (f) { return r[f] != null ? r[f] : (was[f] || ''); };
      [['circulation', 'circulation', 60], ['frequency', 'frequency', 60], ['towns', 'towns', 1500]].forEach(function (f) {
        var v = f[0] === 'towns' ? (x.towns || []).join(', ') : x[f[0]];
        seen('ti.' + T.id + '.' + f[0], T.name + ' · ' + f[1], cur(f[0]), String(v || '').slice(0, f[2]), function (val) { r[f[0]] = val; }); });
      var nt = String(x.notes || '').trim(); if (nt && cur('notes').indexOf(nt) < 0) { r.notes = (cur('notes') ? cur('notes') + ' · ' : '') + nt.slice(0, 600); got.push(T.name + ' notes'); }
      if (!Object.keys(r).length) delete W.ti[T.id]; });
    return { got: got, miss: miss, conf: nconf };
  }
  function pubFoundLine(src, r) {
    return (r.got.length ? 'Filled from ' + src + ': ' + r.got.join(', ') + '.' : 'Nothing blank was filled from ' + src + '.') +
      (r.conf ? ' ' + r.conf + (r.conf === 1 ? ' value disagrees' : ' values disagree') + ' with what is saved: see To decide.' : '') +
      (r.miss.length ? ' Not one of their print titles: ' + r.miss.join(', ') + '.' : '');
  }
  function pubNoteLine(src, r) { return r.got.length || r.conf ? 'Read ' + src + '. Check the gold fields' + (r.conf ? ' and decide the disagreements' : '') + ', then Save publisher.' : 'Read ' + src + '; it added nothing new.'; }
  function pubDecide(P, i, pick) {
    var W = pubWork(P), c = W.conf[i]; if (!c) return; c.pick = pick; var v = pick === 'use' ? c.seen : c.saved, k = c.key.split('.');
    if (k[0] === 'pub') W.pub[k[1]] = v;
    else if (k[0] === 'address') W.address = v;
    else if (k[0] === 'contact') { var who = W.contacts.filter(function (x) { return String(x.name || x.email).toLowerCase() === k.slice(1, -1).join('.'); })[0]; if (who) who[k[k.length - 1]] = v; }
    else if (k[0] === 'ti') { var r = W.ti[k[1]] = W.ti[k[1]] || {}, was = (((P.profile || {}).titleIntel || {})[k[1]] || {})[k[2]] || ''; if (v === was) delete r[k[2]]; else r[k[2]] = v; if (!Object.keys(r).length) delete W.ti[k[1]]; }
  }
  function pubSave(P, btn) {
    if (intelDirty(P)) { note('Save or cancel the Intel changes first; this saves print-title facts too.', true); return true; }
    var W = S.pw, full = JSON.parse(JSON.stringify(P.profile || {})), pub = {};
    PUB_FIELDS.forEach(function (f) { var v = String(W.pub[f.k] || '').trim(); if (v) pub[f.k] = v; });
    full.pub = pub; full.address = W.address.trim(); full.contacts = W.contacts; full.pubAt = new Date().toISOString(); full.pubFrom = W.from || 'typed';
    var ti = full.titleIntel = full.titleIntel || {}; Object.keys(W.ti).forEach(function (id) { ti[id] = Object.assign({}, ti[id] || {}, W.ti[id]); });
    btn.disabled = true; btn.textContent = 'Saving…';
    call('/vl/prospects/publishers/' + P.id + '/profile', { profile: full }).then(function (j) { P.profile = j.profile; S.pw = null; S.iw = null; note('Publisher saved.'); paintView(); })
      .catch(function (e) { btn.disabled = false; btn.textContent = 'Save publisher'; note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
    return true;
  }
  function pubClick(t) {
    var P = pubById(S.openPub); if (!P) return false;
    if (t.closest('[data-pshot]')) { pubWork(P).shot = { imgs: [], busy: false }; paintView(); return true; }
    if (t.closest('[data-pshot-cx]')) { if (S.pw) S.pw.shot = null; paintView(); return true; }
    var sx = t.closest('[data-pshotx]'); if (sx && S.pw && S.pw.shot) { S.pw.shot.imgs.splice(+sx.getAttribute('data-pshotx'), 1); paintView(); return true; }
    if (t.closest('[data-pshot-run]')) { pshotRun(P); return true; }
    if (t.closest('[data-pedit-cx]')) { S.pw = null; paintView(); return true; }
    if (t.closest('[data-pedit2]')) { pubWork(P).edit = true; paintView(); return true; }
    var pc = t.closest('[data-pcx]'); if (pc) { pubWork(P).contacts.splice(+pc.getAttribute('data-pcx'), 1); paintView(); return true; }
    var pr = t.closest('[data-prail]'), a = pr && pr.getAttribute('data-prail');
    var pk = t.closest('[data-pck]'), pu = t.closest('[data-pcu]');
    if (pk || pu) { pubDecide(P, +(pk || pu).getAttribute(pk ? 'data-pck' : 'data-pcu'), pk ? 'keep' : 'use'); paintView(); return true; }
    if (a === 'cancel') { S.pw = null; note('Publisher changes put back.'); paintView(); return true; }
    if (a === 'save') return pubSave(P, pr);
    return false;
  }
  function driveRow(P, pf) {
    var u = (pf && pf.driveFolder) || '';
    if (S.driveEdit === P.id) return '<div class="qpr-pubr"><span class="qpr-pubk">PDF folder</span><span class="qpr-pubv qpr-drv"><input class="qpr-in" id="qpr-drive" value="' + esc(u) + '" placeholder="https://drive.google.com/drive/folders/…"><button type="button" class="qpf-btn" data-drive-save="' + esc(P.id) + '">Save</button><a class="qpr-lk" data-drive-cx>Cancel</a></span></div>';
    return '<div class="qpr-pubr"><span class="qpr-pubk">PDF folder</span><span class="qpr-pubv">' + (u ? '<a class="qpr-lk" href="' + esc(u) + '" target="_blank" rel="noopener">Open the Google Drive folder</a> · ' : '') + '<a class="qpr-lk" data-drive="' + esc(P.id) + '">' + (u ? 'Change' : 'Add the Google Drive folder link') + '</a></span></div>';
  }
  function mineReview(P, M) {
    if (M.busy) return '<div class="qpr-pubp op"><div class="qpr-povh"><span>Publisher</span></div><div class="qpr-impbusy"><span class="qpr-prog"><i></i></span> ' + esc(M.step || 'Reading the website…') + '</div></div>';
    var pf = M.prop, lo = function (x) { return String(x || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
    var newT = (pf.titles || []).filter(function (t) { return t.name && !titleMatch(t.name, P.titles); });   // v1.0.36
    var li = function (k, v) { return '<div class="qpr-pubr"><span class="qpr-pubk">' + k + '</span><span class="qpr-pubv">' + (v || '<span class="m">not found</span>') + '</span></div>'; };
    return '<div class="qpr-pubp op"><div class="qpr-povh"><span>Publisher · proposed from ' + esc(siteLabel(P.website)) + '</span></div>' +
      '<div class="qpr-pubg">' + li('Name on the site', esc(pf.name || '')) + li('Address', esc(pf.address || '')) + li('Phone', esc(pf.phone || '')) + li('Emails', esc((pf.emails || []).join(', '))) +
      li('People', (pf.contacts || []).map(function (c) { return esc((c.name || '') + (c.role ? ' (' + c.role + ')' : '') + (c.email ? ' · ' + c.email : '') + (c.phone ? ' · ' + c.phone : '')); }).join('<br>')) +
      li('Print titles', (pf.titles || []).map(function (t) { return '<b>' + esc(t.name) + '</b>' + (function () { var m = titleMatch(t.name, P.titles); return m ? ' <span class="m">' + (lo(m.name) === lo(t.name) ? 'already here' : 'matches ' + esc(m.name)) + '</span>' : ' <span class="qpr-new">new</span>'; })() + ((t.towns || []).length ? ' · ' + esc(t.towns.join(', ')) : ' · <span class="m">towns not found</span>'); }).join('<br>')) +
      li('Back issues', (pf.backIssues || []).map(function (b) { return esc((b.title ? b.title + ': ' : '') + b.url); }).join('<br>')) +
      li('Pages read', M.pages.map(function (u) { return esc(u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')); }).join(', ')) + '</div>' +
      (pf.notes ? '<div class="qpr-pubsrc">' + esc(pf.notes) + '</div>' : '') +
      '<div class="qpr-pubsrc">Save details keeps the print titles and back issues. The publisher fields, address and people are then filled only where blank; anything that disagrees with what is saved comes to you to decide.</div>' +
      '<div class="qpr-mineact">' + (newT.length ? '<label class="qpr-chk"><input type="checkbox" id="qpr-minet" checked> Also add ' + newT.length + (newT.length === 1 ? ' print title' : ' print titles') + ': ' + esc(newT.map(function (t) { return t.name; }).join(', ')) + '</label>' : '') +
      '<button type="button" class="qpf-btn" data-mine-save="' + esc(P.id) + '">Save details</button><a class="qpr-lk" data-mine-cx>Cancel</a></div></div>';
  }
  function mineRun(P, opts) {                                                                         // v1.0.55: opts.cov = towns for Print coverage only
    if (!P.website) { note('Add the website first: ⋯ Edit name and website.', true); return; }
    if (!aiProxyReady()) return;
    var start = /^https?:/i.test(P.website) ? P.website : 'https://' + P.website, host = hostOf(start);
    var cov = opts && opts.cov;
    S.mine = { pid: P.id, busy: true, step: 'Reading ' + siteLabel(start) + '…', pages: [] }; if (!cov) S.pTab = 'ov'; else S.covMine = 'Reading the website…'; paintView();
    var pages = [];
    call('/vl/fetch-page', { url: start }).then(function (home) {
      pages.push(home);
      var pick = [], seen = {}; seen[home.url] = 1;
      var known = P.titles.map(function (T) { return titleWords(T.name); }).filter(function (w) { return w.length; });
      var namesTitle = function (L) { var w = titleWords(L.text + ' ' + decodeURIComponent(L.href.split('/').pop() || '').replace(/[-_]/g, ' ')); return known.some(function (k) { return k.every(function (x) { return w.indexOf(x) >= 0; }); }) || /magazine/i.test(L.text); };
      var ok = function (L) { return !seen[L.href] && hostOf(L.href) === host && !/\.(pdf|jpe?g|png|gif|zip)(\?|$)/i.test(L.href); };
      (home.links || []).forEach(function (L) { if (pick.length < A('mineMaxPages') && ok(L) && namesTitle(L)) { seen[L.href] = 1; pick.push(L.href); } });   // pages about a title first
      (home.links || []).forEach(function (L) { if (pick.length < A('mineMaxPages') && ok(L) && MINE_PAGE_RE.test(L.text + ' ' + L.href)) { seen[L.href] = 1; pick.push(L.href); } });
      S.mine.step = 'Reading ' + (pick.length + 1) + ' pages of ' + siteLabel(start) + '…'; paintView();
      return Promise.all(pick.map(function (u) { return call('/vl/fetch-page', { url: u }).catch(function () { return null; }); }));
    }).then(function (more) {
      more.forEach(function (x) { if (x) pages.push(x); });
      var pdfs = [], pseen = {};                                                                     // v1.0.37: the site's own media kits and flyers
      pages.forEach(function (pg) { (pg.links || []).forEach(function (L) { if (pdfs.length < A('mineMaxPdfs') && !pseen[L.href] && hostOf(L.href) === host && /\.pdf(\?|$)/i.test(L.href) && MINE_PDF_RE.test(L.text + ' ' + L.href)) { pseen[L.href] = 1; pdfs.push(L.href); } }); });
      S.mine.step = pdfs.length ? 'Reading ' + pdfs.length + (pdfs.length === 1 ? ' media kit' : ' media kits and flyers') + '…' : S.mine.step; paintView();
      return Promise.all(pdfs.map(function (u) { return call('/vl/fetch-file', { url: u }).catch(function () { return null; }); })).then(function (files) { return files.filter(Boolean); });
    }).then(function (files) {
      var flips = [], fseen = {}; pages.forEach(function (pg) { (pg.links || []).forEach(function (L) { if (isFlip(L.href) && !fseen[L.href]) { fseen[L.href] = 1; flips.push(L.text ? L.text + ' → ' + L.href : L.href); } }); });
      S.mine.step = 'Picking out the details…'; S.mine.pages = pages.map(function (x) { return x.url; }).concat(files.map(function (f) { return f.url; })); paintView();
      var src = pages.map(function (pg) { return '<page url="' + pg.url + '" title="' + String(pg.title || '').replace(/"/g, "'") + '">\n' + String(pg.text || '').slice(0, 12000) + '\n</page>'; }).join('\n');
      var prompt = 'These are pages from a local print publisher\'s website.\n' + src + '\n\nLINKS TO FLIPBOOKS OR PDFS FOUND ON THESE PAGES:\n' + (flips.slice(0, 120).join('\n') || '(none)') +
        '\n\nTASK. Pick out the publisher\'s details. Use only what the pages say; leave a field empty or a list empty when it is not there; never guess. ' +
        'titles: every print magazine or newspaper the publisher puts out, with the towns or areas each one serves, and how often it comes out if stated. Look for each title\'s towns in every page and attached PDF (media kits and flyers usually list them); give every title the same treatment; if a title\'s towns are not stated anywhere, leave its towns empty and name it in notes. ' +
        'backIssues: where past issues can be read (a flipbook profile, single issues, PDFs), from the links above or the pages; kind is "profile" for a page listing many issues, "issue" for one issue, "pdf" for a PDF file; add the title it belongs to when clear. ' +
        '\nReturn JSON only: {"name":"","address":"","phone":"","emails":[],"contacts":[{"name":"","role":"","email":"","phone":""}],"titles":[{"name":"","towns":[],"frequency":""}],"social":{"facebook":"","instagram":"","linkedin":"","x":"","youtube":"","tiktok":""},"contactName":"","scheduler":"","logo":"","backIssues":[{"title":"","url":"","kind":"profile"}],"notes":"one short sentence on anything missing or uncertain"}';
      var content = files.map(function (f) { return { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.base64 }, title: f.url.split('/').pop() }; });   // v1.0.37
      content.push({ type: 'text', text: (files.length ? 'The PDFs above are from the same website (' + files.map(function (f) { return f.url.split('/').pop(); }).join(', ') + ').\n' : '') + prompt });
      return fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: A('aiModel'), max_tokens: 6000, system: 'You read websites and answer with JSON only.', messages: [{ role: 'user', content: content }] }) })
        .then(function (res) { return res.text().then(function (t) {
          var data; try { data = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer in JSON (HTTP ' + res.status + ')'); }
          if (!res.ok) throw new Error((data && data.error && (data.error.message || data.error)) || ('the AI answered HTTP ' + res.status));
          var raw = ((data.content || []).filter(function (b) { return b.type === 'text'; })[0] || {}).text || '', a = raw.indexOf('{'), b = raw.lastIndexOf('}');
          if (a < 0 || b < a) throw new Error('the AI gave no details'); return JSON.parse(raw.slice(a, b + 1));
        }); });
    }).then(function (pf) {
      pf.emails = (pf.emails || []).filter(Boolean).slice(0, 20); pf.contacts = (pf.contacts || []).filter(function (c) { return c && (c.name || c.email); }).slice(0, 30);
      pf.titles = (pf.titles || []).filter(function (t) { return t && t.name; }).slice(0, 60);
      if (cov) { S.mine = null; S.covMine = 'Matching towns…'; paintView(); return covFromSite(P, pf); }   // v1.0.55
      pf.backIssues = (pf.backIssues || []).filter(function (b) { return b && /^https?:/i.test(b.url || ''); }).slice(0, 80);
      pf.source = { url: start, pages: S.mine.pages, at: new Date().toISOString() };
      if (P.profile) ['driveFolder', 'intel', 'titleIntel', 'kits', 'issues', 'pubAt', 'pubFrom', 'cadence', 'rateCard', 'adJoins', 'adKinds'].forEach(function (k) { if (P.profile[k]) pf[k] = P.profile[k]; });   // v1.0.38: keep what was added by hand
      var so = pf.social || {};                                                                     // v1.0.43: what the site says about the business goes through the merge
      pf.observed = { pub: { name: pf.name, contactName: pf.contactName, phone: pf.phone, email: (pf.emails || [])[0], website: P.website, scheduler: pf.scheduler, logo: pf.logo,
        instagram: so.instagram, facebook: so.facebook, linkedin: so.linkedin, x: so.x, youtube: so.youtube, tiktok: so.tiktok }, address: pf.address, contacts: pf.contacts };
      S.mine.busy = false; S.mine.prop = pf; note('Read ' + S.mine.pages.length + (S.mine.pages.length === 1 ? ' page' : ' pages') + '. Check the details, then Save details.');
    }).catch(function (e) { S.mine = null; note('Could not fill from the website: ' + esc((e && e.message) || e) + '.', true); })
      .then(function () { S.covMine = ''; paintView(); });
  }
  function mineClick(t) {
    var mn = t.closest('[data-mine]'); if (mn) { S.menu = ''; var Pm = pubById(mn.getAttribute('data-mine')); if (Pm) mineRun(Pm); return true; }
    if (t.closest('[data-mine-cx]')) { S.mine = null; paintView(); return true; }
    var ms = t.closest('[data-mine-save]'); if (ms) {
      var P = pubById(ms.getAttribute('data-mine-save')), pf = S.mine && S.mine.prop; if (!P || !pf) return true;
      var addT = $('qpr-minet') && $('qpr-minet').checked, lo = function (x) { return String(x || '').toLowerCase().replace(/\s+/g, ' ').trim(); }, have = {};
      var items = addT ? pf.titles.filter(function (x) { return !titleMatch(x.name, P.titles); }).map(function (x) { return { name: String(x.name).slice(0, 120), keys: [] }; }) : [];
      ms.disabled = true; ms.textContent = 'Saving…';
      var obs = pf.observed, keep = P.profile || {}, toSave = JSON.parse(JSON.stringify(pf)); delete toSave.observed;   // v1.0.43: the business details stay as saved; the merge proposes
      toSave.pub = keep.pub || pubSaved(P).pub; toSave.address = keep.address || ''; toSave.contacts = keep.contacts || [];
      ['name', 'phone', 'emails', 'social', 'contactName', 'scheduler', 'logo'].forEach(function (k) { if (keep.pub) { if (keep[k] != null) toSave[k] = keep[k]; else delete toSave[k]; } });
      call('/vl/prospects/publishers/' + P.id + '/profile', { profile: toSave }).then(function (j) {
        P.profile = j.profile; P.profileAt = j.profileAt || '';
        return items.length ? call('/vl/prospects/publishers/' + P.id + '/coverage', { items: items }).then(function (k) { P.titles = k.titles; }) : null;
      }).then(function () { S.mine = null; S.pw = null; var r = pubMerge(P, obs || {}, 'Website'); S.pw.from = 'website'; S.pw.found = pubFoundLine('the website', r); if (r.got.length || r.conf) { note(pubNoteLine('the website', r)); paintView(); return; } note('Saved the details' + (items.length ? ' and added ' + items.length + (items.length === 1 ? ' print title' : ' print titles') : '') + '.'); paintView(); })
        .catch(function (e) { ms.disabled = false; ms.textContent = 'Save details'; note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
      return true;
    }
    var dv = t.closest('[data-drive]'); if (dv) { S.driveEdit = dv.getAttribute('data-drive'); paintView(); focusSoon('qpr-drive'); return true; }
    if (t.closest('[data-drive-cx]')) { S.driveEdit = ''; paintView(); return true; }
    var dsv = t.closest('[data-drive-save]'); if (dsv) {
      var Pd = pubById(dsv.getAttribute('data-drive-save')), u = ($('qpr-drive').value || '').trim();
      if (u && !/^https:\/\/drive\.google\.com\//.test(u)) { note('That is not a Google Drive link.', true); return true; }
      var np = JSON.parse(JSON.stringify(Pd.profile || {})); np.driveFolder = u;
      call('/vl/prospects/publishers/' + Pd.id + '/profile', { profile: np }).then(function (j) { Pd.profile = j.profile; S.driveEdit = ''; note(u ? 'Folder link saved.' : 'Folder link removed.'); paintView(); })
        .catch(function (e) { note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
      return true;
    }
    return false;
  }
  function ixStatic(cols, rows, cls) {                                                               // v1.0.55: house ix-table markup, drawn once
    return '<div class="ix-table-wrap ix-own qpr-ixs' + (cls ? ' ' + cls : '') + '"><div class="ix-table-box ix-table--zebra"><div class="ixtb-scroll"><table class="ix-table"><thead><tr>' +   // v1.0.56: no % widths; columns fit their content
      cols.map(function (c) { return '<th class="ixtb-h' + (c.num ? ' ixtb-num' : '') + '">' + esc(c.label) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr' + (r.cls ? ' class="' + r.cls + '"' : '') + '>' + r.cells.map(function (h, i) { return '<td class="ixtb-c' + (cols[i].num ? ' ixtb-num' : '') + (r.tdc && r.tdc[i] ? ' ' + r.tdc[i] : '') + '">' + h + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div></div></div>';
  }
  function prospectOverview(P, G) {                                                                  // v1.0.38: name and print titles only
    var ti = (P.profile && P.profile.titleIntel) || {};
    var rows = P.titles.map(function (T) {
      var x = ti[T.id] || {}, site = siteTitle(P, T), towns = x.towns || (site && site.towns && site.towns.join(', ')) || '', freq = x.frequency || (site && site.frequency) || '';
      var cov = (T.coverage || []).length && G ? covTotals(G, T.coverage) : null;
      return { cells: ['<b>' + esc(T.name) + '</b>', freq ? esc(freq) : '<span class="m">—</span>', x.circulation ? esc(x.circulation) : '<span class="m">—</span>', towns ? esc(towns) : '<span class="m">—</span>', (cov ? fmt(cov.act) + ' <span class="m">· ' + cov.zips + (cov.zips === 1 ? ' zip' : ' zips') + '</span>' : '<span class="m">no coverage yet</span>')] };
    });
    return pubPanel(P) + '<div class="qpr-ovcard"><div class="qpr-povh"><span>Print titles</span>' + (!G && P.titles.length ? '<a class="qpr-lk" data-fbgo="' + esc(P.id) + '">Build footprint from these towns</a> · ' : '') + '<a class="qpr-lk" data-ptab="pt">Print titles</a></div>' +   // v1.0.39: publisher details first
      (P.titles.length ? ixStatic([{ label: 'Print title', w: 200 }, { label: 'Frequency', w: 110 }, { label: 'Circulation', w: 110, num: true }, { label: 'Towns', w: 360 }, { label: 'Coverage (post-hygiene)', w: 190, num: true }], rows, 'qpr-ovix')
        : '<div class="qpr-povs">No print titles yet. Add them on the Print titles tab, from a screenshot of the publisher’s titles page or by typing them.</div>') + '</div>';
  }
  function siteTitle(P, T) { var l = (P.profile && P.profile.titles) || []; return titleMatch(T.name, l.map(function (x) { return { name: x.name, towns: x.towns, frequency: x.frequency }; })); }
  // ── v1.0.44: the plan is the towns assigned to newsletters, never the whole footprint ──
  function planFor(P) {
    var G = fpGroup(P); if (!G) return null;
    var linked = P.titles.map(function (T) { return T.scenarioId ? scSource(T) : null; }).filter(function (x) { return x && !x.gone; });
    if (linked.length) { var a = 0, act = 0; linked.forEach(function (x) { a += x.a; act += x.act; }); return { a: a, act: act, pre: G.pre, from: linked.length + (linked.length === 1 ? ' print title' : ' print titles') }; }
    var lines = scenLinesAll(G), best = null;                                                     // v1.0.65
    S.scens.filter(function (x) { return x.groupId === G.id; }).forEach(function (sc, i) { var t = scenTotals(lines, sc.data), a = 0, act = 0;
      Object.keys(t.by).forEach(function (k) { a += t.by[k].a; act += t.by[k].act; }); if (act && (!best || act > best.act)) best = { a: a, act: act, pre: G.pre, from: 'Scenario ' + scLetter(i) + ' · ' + sc.name }; });
    if (best) return best;
    var keys = {}; P.titles.forEach(function (T) { (T.coverage || []).forEach(function (k) { keys[k] = 1; }); });   // v1.0.63: print coverage
    var ct = covTotals(G, Object.keys(keys)); return ct.n ? { a: ct.a, act: ct.act, pre: G.pre, from: 'print coverage (' + P.titles.filter(function (T) { return (T.coverage || []).length; }).length + ' print titles)' } : null;
  }
  // ── v1.0.45: Content — print issue facts, then weekly and biweekly side by side ──
  var AD_SIZES = [['full', 'Full'], ['half', 'Half'], ['third', 'Third'], ['quarter', 'Quarter'], ['eighth', 'Eighth'], ['strip', 'Strip'], ['smaller', 'Other']];   // HC-P-QPR4-2: the Allocator's sizes (ix-print-parse AD_SIZES) + Other
  var CAD = [['weekly', 'Weekly', 7], ['biweekly', 'Biweekly', 14]];                                                          // HC-P-QPR4-4: the two cadences, days between sends
  function readsOf(P) { return (S.reads && S.reads[P.id]) || null; }
  function loadReads(P) {
    if (!S.reads) S.reads = {}; if (S.reads[P.id] || S.readsBusy === P.id) return;
    S.readsBusy = P.id;
    call('/vl/prospects/publishers/' + P.id + '/reads').then(function (j) { S.reads[P.id] = j.reads || []; setTimeout(function () { pdfAuto(P); }, 0); })
      .catch(function (e) { S.reads[P.id] = []; S.readsErr = (e && e.message) || String(e); })
      .then(function () { S.readsBusy = ''; paintView(); });
  }
  function sumO(o) { return Object.keys(o || {}).reduce(function (t, k) { return t + (+o[k] || 0); }, 0); }
  function issueWeeks(r) { return Math.round((r.covers || [r.month]).length * (+A('weeksPerMonth') || 4.33) * 10) / 10; }
  function cadWork(P) { var c = ((P.profile || {}).cadence) || {}; if (!S.cw || S.cw.pid !== P.id) S.cw = { pid: P.id, perSend: c.perSend != null ? String(c.perSend) : '', pick: '' }; return S.cw; }
  function cadDirty(P) { var W = S.cw; if (!W || W.pid !== P.id) return false; var c = ((P.profile || {}).cadence) || {};
    return W.perSend !== (c.perSend != null ? String(c.perSend) : ''); }
  function artOf(r) { return r.counts && r.counts.articles != null && typeof r.counts.articles !== 'object' ? String(r.counts.articles) : ''; }
  function confirmed(r) { return !!r.confirmedAt; }                                                   // v1.0.71 (PR-6)
  function reviewHost() {                                                                            // what quill-issue-review borrows from here
    window.QuillIssueReview.host({ call: call, note: note, paint: paintView, pdfjs: loadPdfJs, sizes: AD_SIZES, sizesOf: window.QuillRevenue ? window.QuillRevenue.sizesOf : null, month: ymLabel,
      title: function (P, id) { var T = P.titles.filter(function (x) { return x.id === id; })[0]; return T ? T.name : '?'; }, saved: putRead, pdfGet: pdfGet, pdfPut: pdfPut, pdfComing: function (rid) { return !!(S.pdfUp && S.pdfUp.wait && S.pdfUp.wait[rid]); } });
  }
  function revenueHost() {                                                                           // v1.0.74: what quill-print-revenue borrows from here
    if (!window.QuillRevenue) return; reviewHost();
    window.QuillRevenue.host({ call: call, note: note, paint: paintView, A: A, month: ymLabel, addMonth: ymAdd, pdfjs: loadPdfJs, pdfGet: pdfGet, pdfFrom: pdfFetch, readsOf: readsOf, saved: putRead, titleWords: titleWords, hostOf: hostOf,
      current: function () { return S.pTab === 'rev' ? pubById(S.openPub) : null; }, shown: function (P) { return S.sub === 'prospects' && S.openPub === P.id && S.pTab === 'rev' && !!$('qrv'); },
      readIssue: function (P, T, month, file, say) { return readIssue(P, T, { month: month, covers: [month], pdf: file, name: file.name, imgs: [], step: say }); } });
  }
  function putRead(P, read) { var L = (S.reads && S.reads[P.id]) || []; S.reads[P.id] = L.map(function (r) { return r.id === read.id ? Object.assign({}, read, { items: undefined, pieces: undefined, pdf: r.pdf || read.pdf }) : r; }); }
  // v1.0.72: an issue's PDF, kept in ix-prospect
  function pdfCall(path, opt) {
    return token().then(function (tok) { if (!tok) throw new Error(W.noLogin); opt = opt || {}; return fetch(CFG.url + path, { method: opt.body ? 'POST' : 'GET', cache: 'no-store', body: opt.body, headers: Object.assign({ Authorization: 'Bearer ' + tok }, opt.body ? { 'Content-Type': 'application/pdf' } : {}) }); })
      .then(function (r) { if (r.ok) return r; return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(/Unknown route/.test(j.error || '') ? 'the ix-prospect Worker needs v1.0.28' : j.error || 'ix-prospect HTTP ' + r.status); }); });
  }
  function pdfGet(path) { return pdfCall(path).then(function (r) { return r.arrayBuffer(); }); }
  function pdfPut(P, r, file) { return pdfCall('/vl/prospects/publishers/' + P.id + '/reads/' + r.id + '/pdf', { body: file }).then(function () { S.reads[P.id] = (S.reads[P.id] || []).map(function (x) { return x.id === r.id ? Object.assign({}, x, { pdf: true }) : x; }); window.QuillIssueReview.kept(r.id); }); }
  function pdfMatch(list, name) {                                                                    // the issue a file belongs to, or null
    var n = String(name).toLowerCase(), l = list.filter(function (r) { return (r.source || '').replace(/ \+ capture$/, '').toLowerCase() === 'pdf ' + n; }); if (l.length === 1) return l[0];
    var m = n.match(/(20\d\d)[-_. ]?(0[1-9]|1[0-2])(?!\d)/); l = m ? (l.length ? l : list).filter(function (r) { return r.month === m[1] + '-' + m[2]; }) : []; return l.length === 1 ? l[0] : null;
  }
  function pdfDrop(P, files) {
    if (S.pdfUp) return; var list = (readsOf(P) || []).filter(function (r) { return !r.pdf; }), jobs = [], lost = [];
    Array.prototype.forEach.call(files || [], function (f) { var r = pdfMatch(list, f.name); if (r) { list.splice(list.indexOf(r), 1); jobs.push([r, f]); } else lost.push(f.name); });
    var n = 0, bad = [], U = S.pdfUp = { pid: P.id, n: 0, of: jobs.length };
    var next = function () { var j = jobs[n]; if (!j) return Promise.resolve(); U.n = n + 1; paintView(); return pdfPut(P, j[0], j[1]).catch(function (e) { bad.push(j[1].name + ' (' + ((e && e.message) || e) + ')'); }).then(function () { n++; return next(); }); };
    next().then(function () { S.pdfUp = null; var ok = jobs.length - bad.length; note((ok ? 'Kept ' + ok + (ok === 1 ? ' PDF' : ' PDFs') + ' with ' + (ok === 1 ? 'its issue.' : 'their issues.') : '') + (lost.length ? ' No issue fits ' + esc(lost.join(', ')) + '. Open that issue and drop its PDF there.' : '') + (bad.length ? ' Not kept: ' + esc(bad.join(', ')) + '.' : ''), !!(lost.length || bad.length)); paintView(); });
  }
  // v1.0.73: the missing PDFs, from the publisher's own website
  var PDF_HUB_RE = /publication|issue|archive|edition|magazine|newspaper|read.?online/i, PDF_PAGES = 40;   // HC-P-PR-7
  function pdfName(r) { return ((r.source || '').match(/^PDF (.+?\.pdf)( \+ capture)?$/i) || [])[1] || ''; }
  function fileOf(u) { try { return decodeURIComponent(new URL(u).pathname.split('/').pop() || '').toLowerCase(); } catch (e) { return ''; } }
  function pdfFind(P, list) {                                                                        // -> { read id: address }
    var got = {}, want = {}, read = 0, seen = {}; list.forEach(function (r) { want[pdfName(r).toLowerCase()] = r; });
    var take = function (u) { var r = want[fileOf(u)]; if (r && !got[r.id]) got[r.id] = u; }, left = function () { return list.filter(function (r) { return !got[r.id]; }); };
    ((P.profile || {}).backIssues || []).forEach(function (b) { take(b.url || ''); });
    if (!left().length || !P.website) return Promise.resolve(got);
    var start = /^https?:/i.test(P.website) ? P.website : 'https://' + P.website, host = hostOf(start), queue = [[start, 0]]; seen[start] = 1;
    var step = function () {
      if (!queue.length || read >= PDF_PAGES || !left().length) return Promise.resolve(got);
      queue.sort(function (a, b) { return b[1] - a[1]; }); var u = queue.shift()[0]; read++;
      return call('/vl/fetch-page', { url: u }).catch(function () { return { links: [] }; }).then(function (pg) {
        var names = {}; left().forEach(function (r) { names[r.titleId] = 1; }); var known = P.titles.filter(function (T) { return names[T.id]; }).map(function (T) { return titleWords(T.name); }).filter(function (w) { return w.length; });
        (pg.links || []).forEach(function (L) {
          var h = String(L.href || '').split('#')[0]; if (/\.pdf(\?|$)/i.test(h)) return take(h);
          if (seen[h] || hostOf(h) !== host || /\.(jpe?g|png|gif|zip)(\?|$)/i.test(h)) return;
          var w = titleWords(L.text + ' ' + fileOf(h).replace(/[-_]/g, ' ')), rank = known.some(function (k) { return k.every(function (x) { return w.indexOf(x) >= 0; }); }) ? 2 : PDF_HUB_RE.test(L.text + ' ' + h) ? 1 : 0;
          if (rank) { seen[h] = 1; queue.push([h, rank]); }
        });
        return step();
      });
    };
    return step();
  }
  function pdfFetch(u, name) {                                                                       // v1.0.74: streamed, up to 95 MB; the older route when the Worker has no /vl/fetch-pdf
    return pdfCall('/vl/fetch-pdf?url=' + encodeURIComponent(u)).then(function (r) { return r.arrayBuffer(); }, function (e) {
      if (!/needs v1/.test((e && e.message) || '')) throw e;
      return call('/vl/fetch-file', { url: u }).then(function (j) { var b = atob(j.base64), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; });
    }).then(function (buf) { var h = new Uint8Array(buf, 0, Math.min(4, buf.byteLength)); if (String.fromCharCode.apply(null, h) !== '%PDF') throw new Error('the website did not send a PDF'); return new File([buf], name, { type: 'application/pdf' }); });
  }
  function pdfAuto(P) {
    S.pdfTried = S.pdfTried || {}; if (S.pdfTried[P.id] || S.pdfUp) return;
    var list = (readsOf(P) || []).filter(function (r) { return r.pdf === false && pdfName(r); }).sort(function (a, b) { return a.month < b.month ? 1 : -1; }); if (!list.length) return;
    S.pdfTried[P.id] = 1; var U = S.pdfUp = { pid: P.id, n: 0, of: list.length, look: true, wait: {} }, ok = 0, bad = []; list.forEach(function (r) { U.wait[r.id] = 1; }); bandPaint(P);
    var off = function (r, good) { delete U.wait[r.id]; window.QuillIssueReview.kept(r.id, good); };
    pdfFind(P, list).then(function (got) {
      U.look = false; list.forEach(function (r) { if (!got[r.id]) off(r, false); }); var jobs = list.filter(function (r) { return got[r.id]; }); U.of = jobs.length;
      var next = function (i) {
        var r = jobs[i]; if (!r) return; U.n = i + 1; bandPaint(P);
        return pdfFetch(got[r.id], pdfName(r)).then(function (f) { return pdfPut(P, r, f); }).then(function () { ok++; off(r); }, function (e) { bad.push(pdfName(r) + ' (' + ((e && e.message) || e) + ')'); off(r, false); }).then(function () { return next(i + 1); });
      };
      return next(0);
    }).catch(function (e) { bad.push((e && e.message) || String(e)); }).then(function () {
      S.pdfUp = null; bandPaint(P); if (ok || bad.length) note((ok ? 'Got ' + ok + (ok === 1 ? ' PDF' : ' PDFs') + ' from the publisher’s website and kept ' + (ok === 1 ? 'it with its issue.' : 'each with its issue.') : '') + (bad.length ? ' Not kept: ' + esc(bad.join(', ')) + '.' : ''), !!bad.length);
    });
  }
  function bandPaint(P) { var e = $('qpr-pbandw'); if (e && S.openPub === P.id) e.innerHTML = pdfBandIn(P, readsOf(P) || []); }
  function pdfBand(P, R) { return '<div id="qpr-pbandw">' + pdfBandIn(P, R) + '</div>'; }
  function pdfBandIn(P, R) {
    var n = R.filter(function (r) { return !r.pdf && /^PDF /.test(r.source || ''); }).length, U = S.pdfUp && S.pdfUp.pid === P.id ? S.pdfUp : null; if (!n && !U) return '';
    if (U && U.look) return '<div class="qpr-pband"><b>Finding the PDFs of ' + U.of + (U.of === 1 ? ' issue…' : ' issues…') + '</b><span>On the publisher’s website. You can open an issue meanwhile.</span></div>';
    if (U) return '<div class="qpr-pband"><b>' + (U.wait ? 'Getting' : 'Keeping') + ' PDF ' + U.n + ' of ' + U.of + '…</b><span class="qpr-pbar"><i style="width:' + Math.round(U.n / Math.max(1, U.of) * 100) + '%"></i></span><span>Stay on this page until it finishes.</span></div>';
    return '<label class="qpr-pband" id="qpr-pdfdrop"><b>' + (n === 1 ? '1 issue has no PDF to show' : n + ' issues have no PDF to show') + '</b><span>Quill did not find ' + (n === 1 ? 'it' : 'them') + ' on the publisher’s website. Drop ' + (n === 1 ? 'its PDF' : 'their PDFs') + ' here, all together, or click to choose them. Each goes to its own issue by its file name. You do this once.</span><input type="file" accept="application/pdf" multiple id="qpr-pdfs" hidden></label>';
  }
  function vContent(P) {
    if (!window.QuillIssueReview) return '<div class="qpr-scmsg">The issue review file (quill-issue-review) is not loaded on this page.</div>';
    reviewHost();
    loadReads(P);
    var R = readsOf(P), J = S.rd && S.rd.pid === P.id ? S.rd : null, W = cadWork(P);
    var h = '<div class="qpr-intelbar"><span class="qpf-lab">1 · Print issue facts</span>' + (J ? '' : '<a class="qpr-lk" data-rd-open>Add an issue</a>') + '</div>';
    if (J) h += readForm(P, J);
    if (!R) return h + '<div class="qpr-scmsg">' + (S.readsErr ? 'Could not load the issues: ' + esc(S.readsErr) + ' (needs ix-prospect v1.0.19).' : 'Loading…') + '</div>';
    var tname = function (id) { var T = P.titles.filter(function (x) { return x.id === id; })[0]; return T ? T.name : '?'; };
    var list = R.slice().sort(function (a, b) { return tname(a.titleId).localeCompare(tname(b.titleId)) || (a.month < b.month ? -1 : 1); });
    if (!list.length) h += '<div class="qpr-povs">No print issues yet. Use Add an issue.</div>';
    else {
      h += pdfBand(P, R) + '<div class="qpr-scwrap"><table class="qpr-sct qpr-ctbl"><thead><tr><th>Print title</th><th>Issue</th><th class="n">Weeks</th><th>Review</th><th class="n">Articles</th><th class="n">Ads</th><th class="n">Text ads</th><th class="n">Real estate listings</th><th class="n">Agents</th><th class="n">Events</th><th></th></tr></thead><tbody>' +
        list.map(function (r) {
          var c = r.counts || {}, a = artOf(r), num = function (v) { return '<td class="n">' + (v == null || v === '' ? '—' : v) + '</td>'; };
          return '<tr class="qpr-crow' + (W.pick === r.id ? ' pk' : '') + '" data-rd-review="' + esc(r.id) + '"><td class="qpr-b" title="' + esc(tname(r.titleId)) + '">' + esc(tname(r.titleId)) + '</td><td>' + esc(r.label || ymLabel(r.month)) + ((r.covers || []).length > 1 ? ' <span class="m">(' + r.covers.length + ' months)</span>' : '') + '</td>' + num(issueWeeks(r)) +
            '<td><span class="qpr-cst' + (confirmed(r) ? ' ok' : '') + '">' + (confirmed(r) ? 'Confirmed' : window.QuillIssueReview.dirty(P.id, r.id) ? 'Unsaved' : 'Unconfirmed') + '</span></td>' +
            num(a) + num(c.ads ? sumO(c.ads) : null) + num(c.textAds ? sumO(c.textAds) : null) + num(c.re ? c.re.listings : null) + num(c.re ? c.re.agents : null) + num(c.events) +
            '<td class="qpr-cact"><button type="button" class="qpf-btn ghost">' + (confirmed(r) ? 'Open' : 'Review') + '</button><a class="qpr-lk qpr-danger" data-rd-del="' + esc(r.id) + '">Delete</a></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    // 2 · weekly and biweekly
    var ready = list.filter(confirmed), pick = ready.filter(function (r) { return r.id === W.pick; })[0] || ready[ready.length - 1];
    var none = []; list.forEach(function (r) { var n = tname(r.titleId); if (none.indexOf(n) < 0 && !ready.some(function (x) { return x.titleId === r.titleId; })) none.push(n); });
    h += '<div class="qpr-intelbar qpr-cad2"><span class="qpf-lab">2 · Weekly and biweekly</span></div>';
    if (none.length) h += '<div class="qpr-povs qpr-cnone">No confirmed issues for ' + esc(none.join(', ')) + '. Open an issue with Review and confirm it.</div>';
    if (!pick) return h + (list.length ? '' : '<div class="qpr-povs">Add a print issue first.</div>') + cadRail(P);
    var art = +artOf(pick) || 0, per = +W.perSend || 0, wk = issueWeeks(pick), c0 = ((P.profile || {}).cadence) || {};
    h += '<div class="qpr-cadin"><label>Issue<select class="qpr-sel" id="qpr-cpick">' + ready.map(function (r) { return '<option value="' + esc(r.id) + '"' + (r === pick ? ' selected' : '') + '>' + esc(tname(r.titleId) + ' · ' + (r.label || ymLabel(r.month))) + '</option>'; }).join('') + '</select></label>' +
      '<label>Current-issue articles per send<input class="qpr-in qpr-cnum' + (W.perSend !== (c0.perSend != null ? String(c0.perSend) : '') ? ' set' : '') + '" type="number" min="0" id="qpr-cper" value="' + esc(W.perSend) + '"></label></div>';
    h += '<div class="qpr-cadg">' + CAD.map(function (cd) {
      var sends = Math.max(1, Math.round(wk * 7 / cd[2] * 10) / 10), need = Math.round(per * sends * 10) / 10, fits = art ? Math.floor(art / sends * 10) / 10 : 0;
      var verdict = !art ? 'This issue has no articles counted.' : !per ? 'Set articles per send.' : need <= art ? 'Enough: uses ' + need + ' of ' + art + ' articles.' : 'Short by ' + Math.round((need - art) * 10) / 10 + ' articles.';
      return '<div class="qpr-cadc"><div class="qpr-povh"><span>' + cd[1] + '</span></div>' +
        '<div class="qpr-cadr"><span>Sends from this issue</span><b>' + sends + '</b></div>' +
        '<div class="qpr-cadr"><span>Current-issue articles per send</span><b>' + (per || '—') + '</b></div>' +
        '<div class="qpr-cadr"><span>Articles needed</span><b>' + (per ? need : '—') + '</b></div>' +
        '<div class="qpr-cadr"><span>Articles in the issue</span><b>' + (art || '—') + '</b></div>' +
        '<div class="qpr-cadr"><span>Most per send the issue allows</span><b>' + (art ? fits : '—') + '</b></div>' +
        '<div class="qpr-cadv' + (art && per && need > art ? ' bad' : '') + '">' + verdict + '</div>' +
        '<div class="qpr-cadnf"><span class="qpr-pubk">Not filled in yet</span><div>Events per send</div><div>Real estate per send</div><div>Archive articles per send</div></div></div>';
    }).join('') + '</div>';
    return h + cadRail(P);
  }
  function cadRail(P) {
    if (!window.IxSaveRail || !cadDirty(P)) return '<div class="qpr-railslot" id="qpr-crail"></div>';
    return '<div class="qpr-railslot" id="qpr-crail">' + window.IxSaveRail.html({ key: 'cad', attr: 'data-crail2', note: 'Save keeps the articles per send for ' + esc(P.name) + '.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save', act: 'save' } }) + '</div>';
  }
  function cadSave(P, btn) {
    var W = S.cw, jobs = [];
    var c0 = ((P.profile || {}).cadence) || {};
    if (W.perSend !== (c0.perSend != null ? String(c0.perSend) : '')) jobs.push(function () { var full = JSON.parse(JSON.stringify(P.profile || {})); full.cadence = Object.assign({}, c0, { perSend: W.perSend === '' ? null : +W.perSend });
      return call('/vl/prospects/publishers/' + P.id + '/profile', { profile: full }).then(function (j) { P.profile = j.profile; }); });
    btn.disabled = true; btn.textContent = 'Saving…';
    var run = function (i) { return i >= jobs.length ? Promise.resolve() : jobs[i]().then(function () { return run(i + 1); }); };
    run(0).then(function () { var pk = W.pick; S.cw = null; cadWork(P).pick = pk; note('Saved.'); paintView(); })
      .catch(function (e) { btn.disabled = false; btn.textContent = 'Save'; note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
  }
  function ymLabel(m) { return MON[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4); }
  function readForm(P, J) {
    var tops = '<option value="">Choose the print title</option>' + P.titles.map(function (T) { return '<option value="' + esc(T.id) + '"' + (J.tid === T.id ? ' selected' : '') + '>' + esc(T.name) + '</option>'; }).join('');
    return '<div class="qpr-ovcard qpr-rdf"><div class="qpr-povh"><span>Add an issue</span></div>' +
      '<div class="qpr-rdgrid"><label>Print title<select class="qpr-sel' + (J.tid ? ' set' : '') + '" id="qpr-rdt">' + tops + '</select></label>' +
      '<label>Issue month<input class="qpr-in' + (J.month ? ' set' : '') + '" type="month" id="qpr-rdm" value="' + esc(J.month) + '"></label>' +
      '<label>Covers through (combined issue)<input class="qpr-in' + (J.thru ? ' set' : '') + '" type="month" id="qpr-rdu" value="' + esc(J.thru) + '"></label>' +
      '<label>Articles (your count)<input class="qpr-in' + (J.art ? ' set' : '') + '" type="number" min="0" id="qpr-rda" value="' + esc(J.art) + '"></label></div>' +
      '<div class="qpr-rdsrc"><span class="m">Ads, real estate and events:</span><label class="qpf-btn ghost qpr-rdfile">Count from a PDF<input type="file" accept="application/pdf" id="qpr-rdpdf" hidden></label>' +
      (J.cap ? '<button type="button" class="qpf-btn" data-rd-snap>Capture page</button><a class="qpr-lk" data-rd-stop>Stop sharing</a>' : '<button type="button" class="qpf-btn ghost" data-rd-cap>Capture from screen</button>') +
      '<span class="qpr-rdinfo">' + (J.pdfName ? esc(J.pdfName) + (J.pdfPages ? ' · ' + J.pdfPages + ' pages' : '') : '') + (J.imgs.length ? (J.pdfName ? ' · ' : '') + J.imgs.length + (J.imgs.length === 1 ? ' page captured' : ' pages captured') : '') + '</span></div>' +
      (J.cap ? '<div class="qpr-rdcap"><video id="qpr-rdvid" autoplay muted playsinline></video><span class="m">Page through the issue in the shared tab; press Capture page for each page or spread.</span></div>' : '') +
      (J.imgs.length ? '<div class="qpr-rdthumbs">' + J.imgs.map(function (im, i) { return '<span class="qpr-impimg"><img src="data:' + im.mime + ';base64,' + im.base64 + '" alt=""><button type="button" data-rd-x="' + i + '" title="Remove">×</button></span>'; }).join('') + '</div>' : '') +
      '<div class="qpr-impact">' + (J.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i style="width:' + Math.round((J.done || 0) * 100) + '%"></i></span> ' + esc(J.step || 'Counting…') + '</span>'
        : (J.over && J.over === J.tid + J.month ? '<span class="qpr-rdover">' + esc(ymLabel(J.month)) + ' is already here. Going on replaces its read, its tiles and its confirmation.</span>' : '') + '<button type="button" class="qpf-btn" data-rd-run>' + (J.over && J.over === J.tid + J.month ? 'Replace it' : J.pdf || J.imgs.length ? 'Count and add' : 'Add') + '</button><a class="qpr-lk" data-rd-cx>Cancel</a>') + '</div></div>';
  }
  function parserBase() { var QC = window.QUILL_CONFIG || {}, TC = window.TA_CONFIG || {}; return String(QC.printParseWorker || TC.printParseWorker || A('printParseUrl') || '').replace(/\/+$/, ''); }
  function parserCall(base, path, body) {
    var tries = 0;
    var go = function () { return fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
        if (j && j.ok) return j;
        if (tries++ < 2 && (!j || /429|50[0234]|overloaded/i.test(String(r.status) + ' ' + (j && j.reason || j && j.error || '')))) return new Promise(function (ok) { setTimeout(ok, 1500 * tries); }).then(go);
        throw new Error((j && (j.reason || j.error)) || ('page reader HTTP ' + r.status)); }); }); };
    return go();
  }
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (ok, bad) { var sc = document.createElement('script'); sc.src = PDFJS + '/pdf.min.js';
      sc.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + '/pdf.worker.min.js'; ok(window.pdfjsLib); }; sc.onerror = function () { bad(new Error('pdf.js did not load')); }; document.head.appendChild(sc); });
  }
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174';                                 // HC-P-QPR4-3: the PDF renderer
  function pdfPages(file, onStep) {
    return loadPdfJs().then(function (lib) { return file.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; }); }).then(function (doc) {
      var n = Math.min(doc.numPages, +A('readMaxPages') || 160), out = [], i = 0;
      var next = function () { if (i >= n) return Promise.resolve(out); i++; onStep(i, n);
        return doc.getPage(i).then(function (pg) { var vp0 = pg.getViewport({ scale: 1 }), sc = Math.min(2, 1400 / vp0.width), vp = pg.getViewport({ scale: sc }), c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
          return pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise.then(function () { out.push({ pt: [vp0.width, vp0.height], mime: 'image/jpeg', base64: c.toDataURL('image/jpeg', 0.78).split(',')[1] }); return next(); }); }); };
      return next();
    });
  }
  function readItem(pg) {                                                                            // what is kept of a page; v1.0.71: also its printed number and where its articles jump
    var R = pg.read || {};
    return { page: pg.page, pr: R.printedPageNumber || undefined, kind: R.pageKind, agents: pg.agents || [], blocks: (R.blocks || []).map(function (b) { return { kind: b.kind, title: b.title, advertiser: b.advertiser, adSize: b.adSize, house: b.house, itemCount: b.itemCount,
      textAdCount: b.textAdCount, textAdCategory: b.textAdCategory, containsAds: b.containsAds, announcesEvent: b.announcesEvent, m: b.m || undefined, bx: b.bx || undefined, q: b.q || undefined, cont: b.continuesOnNextPage || undefined, on: b.continuedOn || undefined, from: b.continuedFrom || undefined, jt: b.jumpTitle || undefined }; }) };
  }
  function fromAds(pages) {                                                                          // an ad that shows homes names its agent when the page's agents could not be read
    var o = []; pages.forEach(function (pg) { if (pg.agents) return; ((pg.read && pg.read.blocks) || []).forEach(function (b) { if (b.kind === 'ad' && !b.house && b.showsListings && b.advertiser) o.push(b.advertiser); }); }); return o;
  }
  function readRun(P) {
    var J = S.rd; if (!J.tid) { note('Choose the print title.', true); return; } if (!/^\d{4}-\d{2}$/.test(J.month)) { note('Give the issue month.', true); return; }
    var T = P.titles.filter(function (x) { return x.id === J.tid; })[0], counting = !!(J.pdf || J.imgs.length);
    var here = (readsOf(P) || []).filter(function (r) { return r.titleId === J.tid && r.month === J.month; })[0];   // v1.0.71: ask before a read is replaced
    if (here && J.over !== J.tid + J.month) { J.over = J.tid + J.month; paintView(); return; }
    var covers = [J.month]; if (/^\d{4}-\d{2}$/.test(J.thru) && J.thru > J.month) { var m = J.month; while (m < J.thru && covers.length < 12) { m = ymAdd(m, 1); covers.push(m); } }
    readStop();
    J.busy = true; J.done = 0; J.step = counting ? 'Opening the PDF…' : 'Saving…'; paintView();
    readIssue(P, T, { month: J.month, covers: covers, pdf: J.pdf, name: J.pdfName, imgs: J.imgs.slice(), art: J.art, replace: !!here, step: function (t, f) { J.step = t.charAt(0).toUpperCase() + t.slice(1) + '…'; if (f != null) J.done = f; paintView(); } }).then(function (o) {
      var c = o.read.counts; cadWork(P).pick = o.read.id; S.rd = null;
      if (counting) window.QuillIssueReview.open(P, o.read, { pdf: J.pdf, imgs: J.imgs.slice() });    // v1.0.71: straight into the review, with its pictures
      note(counting ? 'Read ' + o.n + ' pages: ' + sumO(c.ads) + ' ads, ' + sumO(c.textAds) + ' text ads, ' + c.re.listings + ' real estate listings, ' + c.events + ' events. Check the pages, then confirm the issue.' + (o.why ? ' Its PDF was not kept: ' + esc(o.why) + '.' : '') : 'Issue added.', !!o.why);
    }).catch(function (e) { J.busy = false; note('Could not add the issue: ' + esc((e && e.message) || e) + '.', true); }).then(function () { paintView(); });
  }
  function readIssue(P, T, o) {                                                                      // v1.0.74: o = { month, covers, pdf, name, imgs, art, replace, step } -> { read, n, why }
    var counting = !!(o.pdf || o.imgs.length), step = o.step || function () {}, QR = window.QuillRevenue;
    return (o.pdf ? pdfPages(o.pdf, function (i, n) { step('turning page ' + i + ' of ' + n + ' into a picture', i / n * 0.2); }) : Promise.resolve([])).then(function (fromPdf) {
      var imgs = fromPdf.concat(o.imgs), base = parserBase(), out = [], i = 0, done = 0, priced = !!QR && !!QR.sizesOf(P);   // v1.0.48: the Allocator's reader
      if (counting && !base) throw new Error('the page reader address is not set (QUILL_CONFIG.printParseWorker, or the Assumption "Page reader address")');
      var one = function (k) { var im = imgs[k], pg = { page: k + 1 };
        return parserCall(base, '/read-page', { pdfPage: k + 1, image: im.base64, mediaType: im.mime, titleName: T ? T.name : '' }).then(function (j) {
          pg.read = j.read || j; var bl = (pg.read.blocks || []), more = [];
          if (priced) more.push(QR.measureRead(P, bl, im.base64, im.pt, k + 1, imgs.length));
          if (bl.some(function (x) { return x.kind === 're-listings' || x.showsListings; })) more.push(parserCall(base, '/extract', { kind: 're-page', pdfPage: k + 1, image: im.base64, mediaType: im.mime, titleName: T ? T.name : '', issueName: o.month, issueYear: +o.month.slice(0, 4), phases: [] })
            .then(function (x) { pg.agents = (x.items || []).map(function (it) { return it.agentName || it.brokerage; }).filter(Boolean); }, function () { pg.agents = null; }));
          return Promise.all(more);
        }).then(function () { out[k] = pg; if (k < fromPdf.length) im.base64 = ''; done++; step('reading page ' + done + ' of ' + imgs.length, 0.2 + 0.8 * done / imgs.length); });
      };
      var lane = function () { if (i >= imgs.length) return Promise.resolve(); var k = i++; return one(k).then(lane); };
      return Promise.all([lane(), lane(), lane()]).then(function () { return { pages: out, n: imgs.length }; });
    }).then(function (res) {
      var QI = window.QuillIssueReview, items = res.pages.map(readItem), typed = {}; if (o.art != null && o.art !== '') typed.articles = +o.art;
      var c = QI.counts(counting ? QI.fromRead(items, { agentList: fromAds(res.pages) }) : [], typed); if (counting) c.reader = 'ix-print-parse (the Allocator page reader)';
      step('saving', 1);
      return call('/vl/prospects/publishers/' + P.id + '/reads', { read: { titleId: T.id, month: o.month, covers: o.covers, label: '', pages: res.n, source: o.pdf ? 'PDF ' + o.name + (o.imgs.length ? ' + capture' : '') : o.imgs.length ? 'capture' : 'typed', counts: c, items: items }, replace: !!o.replace }).then(function (j) {
        S.reads[P.id] = (S.reads[P.id] || []).filter(function (r) { return !(r.titleId === T.id && r.month === o.month); }); S.reads[P.id].push(j.read);
        if (o.pdf) step('keeping the PDF');
        return (o.pdf ? pdfPut(P, j.read, o.pdf).then(function () { return ''; }, function (e) { return (e && e.message) || String(e); }) : Promise.resolve('')).then(function (why) { return { read: j.read, n: res.n, why: why }; });
      });
    });
  }
  function readCap() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { note('This browser cannot share a tab. Use Chrome.', true); return; }
    navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: false }).then(function (st) {
      if (!S.rd) { st.getTracks().forEach(function (t) { t.stop(); }); return; }
      S.rd.cap = st; st.getVideoTracks()[0].addEventListener('ended', function () { if (S.rd) { S.rd.cap = null; paintView(); } }); paintView();
    }).catch(function () { note('Sharing was not started.', true); });
  }
  function readStop() { if (S.rd && S.rd.cap) { S.rd.cap.getTracks().forEach(function (t) { t.stop(); }); S.rd.cap = null; } }
  function readSnap() {
    var v = $('qpr-rdvid'); if (!v || !v.videoWidth) { note('The shared tab is not showing yet.', true); return; }
    var sc = Math.min(1, 1800 / v.videoWidth), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * sc); c.height = Math.round(v.videoHeight * sc); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    S.rd.imgs.push({ mime: 'image/jpeg', base64: c.toDataURL('image/jpeg', 0.82).split(',')[1] }); paintView();
  }
  function readClick(t) {
    var P = pubById(S.openPub); if (!P) return false; if (t.closest('#qpr-pdfdrop')) return true;
    if (t.closest('[data-rd-open]')) { S.rd = { pid: P.id, tid: P.titles.length === 1 ? P.titles[0].id : '', month: '', thru: '', art: '', pdf: null, pdfName: '', imgs: [], cap: null, busy: false }; paintView(); return true; }
    var cr = t.closest('[data-crail2]'), ca = cr && cr.getAttribute('data-crail2');
    if (ca === 'cancel') { var pk = S.cw && S.cw.pick; S.cw = null; cadWork(P).pick = pk || ''; paintView(); return true; }
    if (ca === 'save') { cadSave(P, cr); return true; }
    if (!t.closest('[data-rd-del]')) {var rv = t.closest('[data-rd-review]'); if (rv) { var R0 = (readsOf(P) || []).filter(function (r) { return r.id === rv.getAttribute('data-rd-review'); })[0]; if (R0) window.QuillIssueReview.open(P, R0); return true; } }
    if (!S.rd && !t.closest('[data-rd-del]')) return false;
    if (t.closest('[data-rd-cx]')) { readStop(); S.rd = null; paintView(); return true; }
    if (t.closest('[data-rd-cap]')) { readCap(); return true; }
    if (t.closest('[data-rd-stop]')) { readStop(); paintView(); return true; }
    if (t.closest('[data-rd-snap]')) { readSnap(); return true; }
    var x = t.closest('[data-rd-x]'); if (x) { S.rd.imgs.splice(+x.getAttribute('data-rd-x'), 1); paintView(); return true; }
    if (t.closest('[data-rd-run]')) { readRun(P); return true; }
    var d = t.closest('[data-rd-del]'); if (d) { var rid = d.getAttribute('data-rd-del');
      if (!d.classList.contains('sure')) { d.classList.add('sure'); d.textContent = 'Delete?'; return true; }
      call('/vl/prospects/publishers/' + P.id + '/reads/' + rid + '/delete', {}).then(function () { S.reads[P.id] = (S.reads[P.id] || []).filter(function (r) { return r.id !== rid; }); window.QuillIssueReview.forget(rid); note('Read deleted.'); paintView(); })
        .catch(function (e) { note('Not deleted: ' + esc((e && e.message) || e) + '.', true); }); return true; }
    return false;
  }
  function readChange(e) {
    var P0 = pubById(S.openPub);
    if (P0 && e.target.id === 'qpr-cpick') { cadWork(P0).pick = e.target.value; paintView(); return true; }
    if (P0 && e.target.id === 'qpr-pdfs') { pdfDrop(P0, e.target.files); return true; }
    if (!S.rd) return false; var id = e.target.id, J = S.rd;
    if (id === 'qpr-rdpdf') { var f = e.target.files[0]; if (f) { J.pdf = f; J.pdfName = f.name; J.pdfPages = 0; loadPdfJs().then(function (lib) { return f.arrayBuffer().then(function (b) { return lib.getDocument({ data: b }).promise; }); }).then(function (doc) { if (S.rd === J) { J.pdfPages = doc.numPages; paintView(); } }).catch(function () {}); paintView(); } return true; }
    var map = { 'qpr-rdt': 'tid', 'qpr-rdm': 'month', 'qpr-rdu': 'thru', 'qpr-rda': 'art' }; if (!map[id]) return false;
    J[map[id]] = e.target.value; e.target.classList.toggle('set', !!e.target.value); return true;
  }
  // ── v1.0.38: Intel ───────────────────────────────────────
  var INTEL_KEYS = ['intel', 'titleIntel', 'kits', 'issues'];                                                  // only these are edited on Intel; the rest of the profile is the miner's
  function intelPart(pf) { pf = pf || {}; return { intel: JSON.parse(JSON.stringify(pf.intel || [])), titleIntel: JSON.parse(JSON.stringify(pf.titleIntel || {})), kits: pf.kits ? JSON.parse(JSON.stringify(pf.kits)) : null, issues: pf.issues ? JSON.parse(JSON.stringify(pf.issues)) : null }; }
  function intelWork(P) { if (!S.iw || S.iw.pid !== P.id) S.iw = { pid: P.id, prof: intelPart(P.profile) }; return S.iw.prof; }
  function normTI(ti) { var o = {}; Object.keys(ti || {}).sort().forEach(function (k) { var r = {}; Object.keys(ti[k] || {}).sort().forEach(function (f) { if (ti[k][f]) r[f] = ti[k][f]; }); if (Object.keys(r).length) o[k] = r; }); return o; }   // v1.0.39: empty fields do not count
  function intelSig(x) { return JSON.stringify({ intel: x.intel || [], titleIntel: normTI(x.titleIntel), kits: x.kits || null, issues: x.issues || null }); }
  function intelDirty(P) { if (!S.iw || S.iw.pid !== P.id) return false; return intelSig(intelPart(P.profile)) !== intelSig(S.iw.prof); }
  function vIntel(P) {
    var W = intelWork(P), saved = P.profile || {}, sti = saved.titleIntel || {}, dirty = intelDirty(P);
    var h = '<div class="qpr-intelbar"><span class="qpf-lab">What we know about ' + esc(P.name) + ': media kits, circulation and what you learn in conversations. The publisher’s details are on Overview.</span></div>';
    // print titles table
    var fld = function (T, f, ph, wide) { var v = (W.titleIntel[T.id] || {})[f] || '', was = (sti[T.id] || {})[f] || '';
      return wide ? '<textarea class="qpr-in qpr-ti' + (v !== was ? ' set' : '') + '" rows="1" data-ti="' + esc(T.id) + '|' + f + '" placeholder="' + esc(ph) + '">' + esc(v) + '</textarea>'
        : '<input class="qpr-in qpr-ti' + (v !== was ? ' set' : '') + '" data-ti="' + esc(T.id) + '|' + f + '" value="' + esc(v) + '" placeholder="' + esc(ph) + '">'; };
    h += '<div class="qpr-ovcard"><div class="qpr-povh"><span>Print titles</span></div>' + (P.titles.length ? '<table class="qpr-sct qpr-sclist qpr-titbl"><thead><tr><th>Print title</th><th>Circulation</th><th>Frequency</th><th>Towns</th><th>Notes</th></tr></thead><tbody>' +
      P.titles.map(function (T) { var st = siteTitle(P, T) || {};
        return '<tr><td class="qpr-b">' + esc(T.name) + '</td><td>' + fld(T, 'circulation', 'e.g. 22,000') + '</td><td>' + fld(T, 'frequency', st.frequency || 'e.g. monthly') + '</td><td>' + fld(T, 'towns', (st.towns || []).join(', ') || 'towns', true) + '</td><td>' + fld(T, 'notes', 'anything else', true) + '</td></tr>'; }).join('') +
      '</tbody></table>' : '<div class="qpr-povs">No print titles yet.</div>') + '</div>';
    h += issueSection(P, W);                                                                         // v1.0.40
    // media kits
    var kits = intelKits(P);
    h += '<div class="qpr-ovcard"><div class="qpr-povh"><span>Media kits</span>' + (kits.length && !S.kitBusy ? '<a class="qpr-lk" data-kits-read>' + ((W.kits || {}).at ? 'Read them again' : 'Read media kits') + '</a>' : '') + '</div>' +
      (S.kitBusy ? '<div class="qpr-impbusy"><span class="qpr-prog"><i></i></span> ' + esc(S.kitBusy) + '</div>' : '') +
      (kits.length ? kits.map(function (u) { return '<div class="qpr-kit"><a class="qpr-lk" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(decodeURIComponent(u.split('/').pop())) + '</a></div>'; }).join('') +
        ((W.kits || {}).at ? '<div class="qpr-pubsrc">Read ' + esc(String(W.kits.at).slice(0, 10)) + '. What they said is in the table above and in the intel below (source: media kit).</div>' : '<div class="qpr-pubsrc">Read media kits proposes circulation, frequency and towns for each print title, and adds rates, ad sizes and deadlines as intel. Check them, then Save intel.</div>')
        : '<div class="qpr-povs">No media kits found yet. Fill from website collects the PDFs the site links to.</div>') + '</div>';
    // intel items
    var cats = []; W.intel.forEach(function (it) { if (it.cat && cats.indexOf(it.cat) < 0) cats.push(it.cat); });
    var shown = W.intel.filter(function (it) { return !S.ifil || it.cat === S.ifil; });
    var savedIds = {}; (saved.intel || []).forEach(function (it) { savedIds[it.id] = JSON.stringify(it); });
    h += '<div class="qpr-ovcard"><div class="qpr-povh"><span>Intel</span></div>' +
      '<div class="ixtl-bar">' + (cats.length ? '<button type="button" class="ixtl-pill' + (S.ifil ? '' : ' on') + '" data-ifil="">All (' + W.intel.length + ')</button>' + cats.map(function (c) { var n = W.intel.filter(function (it) { return it.cat === c; }).length; return '<button type="button" class="ixtl-pill' + (S.ifil === c ? ' on' : '') + '" data-ifil="' + esc(c) + '">' + esc(c) + ' (' + n + ')</button>'; }).join('') : '') +
        '<span class="sp"></span>' + (S.iadd ? '' : '<button type="button" class="ixtl-b out" data-intel-add>Add intel</button>') + '</div>' +
      (S.iadd ? intelForm(null, cats) : '') +
      (shown.length ? window.IxTimeline.html(shown.map(function (it) {                                       // v1.0.68: the standard notes style
        var ed = S.iedit === it.id;
        return { id: it.id, kind: 'note', date: String(it.at || '').slice(0, 10), noDate: 'No date', title: it.cat || 'Other', sub: ed ? '' : it.src, text: ed ? '' : it.text, set: savedIds[it.id] !== JSON.stringify(it), form: ed ? intelForm(it, cats) : '',
          acts: ed ? '' : '<button type="button" class="ixtl-a" data-iedit="' + esc(it.id) + '">Edit</button><button type="button" class="ixtl-a" data-idel="' + esc(it.id) + '">Delete</button>' };
      })) : (S.iadd ? '' : '<div class="qpr-povs">Nothing yet. Add what you learn: prices they charge, circulation, who decides, what they think of digital.</div>')) + '</div>';
    return h + '<div class="qpr-railslot" id="qpr-irail">' + (dirty ? intelRail(P) : '') + '</div>';
  }
  function intelRail(P) {                                                                             // v1.0.39: the house gold rail, only while changed
    if (!window.IxSaveRail) return '';
    var W = intelWork(P), base = intelPart(P.profile), nT = 0, nI = 0;
    var nw = normTI(W.titleIntel), nb = normTI(base.titleIntel); Object.keys(nw).concat(Object.keys(nb)).filter(function (k, i, a) { return a.indexOf(k) === i; }).forEach(function (k) { if (JSON.stringify(nw[k] || {}) !== JSON.stringify(nb[k] || {})) nT++; });
    var was = {}; base.intel.forEach(function (it) { was[it.id] = JSON.stringify(it); });
    W.intel.forEach(function (it) { if (was[it.id] !== JSON.stringify(it)) nI++; }); nI += base.intel.filter(function (it) { return !W.intel.some(function (x) { return x.id === it.id; }); }).length;
    var bits = []; if (nT) bits.push(nT + (nT === 1 ? ' print title' : ' print titles')); if (nI) bits.push(nI + (nI === 1 ? ' intel item' : ' intel items'));
    return window.IxSaveRail.html({ key: 'intel', attr: 'data-irail', note: 'Save keeps the changes to ' + (bits.join(' and ') || 'the intel') + ' for ' + esc(P.name) + '.',
      cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save intel', act: 'save' } });
  }
  function paintIntelRail(P) { var slot = $('qpr-irail'); if (slot) slot.innerHTML = intelDirty(P) ? intelRail(P) : ''; }
  function intelForm(it, cats) {
    return '<div class="qpr-iform"><datalist id="qpr-icl">' + ['Prices', 'Rates', 'Circulation', 'Ad sizes', 'Deadlines', 'People', 'Competitors', 'Digital', 'Other'].concat(cats).filter(function (c, i, a) { return a.indexOf(c) === i; }).map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>' +
      '<input class="qpr-in" id="qpr-icat" list="qpr-icl" placeholder="Category (optional)" value="' + esc(it ? it.cat || '' : '') + '">' +
      '<input class="qpr-in" id="qpr-isrc" placeholder="Source, e.g. call with the publisher" value="' + esc(it ? it.src || '' : '') + '">' +
      '<textarea class="qpr-in" id="qpr-itx" rows="3" placeholder="What you learned">' + esc(it ? it.text : '') + '</textarea>' +
      '<span class="qpr-ifact"><button type="button" class="qpf-btn" data-iform-ok="' + esc(it ? it.id : '') + '">' + (it ? 'Done' : 'Add') + '</button><a class="qpr-lk" data-iform-cx>Cancel</a></span></div>';
  }
  function intelKits(P) {
    var pf = P.profile || {}, out = [];
    (pf.backIssues || []).forEach(function (b) { if (/\.pdf(\?|$)/i.test(b.url) && out.indexOf(b.url) < 0) out.push(b.url); });
    ((pf.source && pf.source.pages) || []).forEach(function (u) { if (/\.pdf(\?|$)/i.test(u) && out.indexOf(u) < 0) out.push(u); });
    return out.slice(0, 6);
  }
  function kitsRead(P) {
    if (!aiProxyReady()) return;
    var kits = intelKits(P); if (!kits.length) return;
    S.kitBusy = 'Reading ' + kits.length + (kits.length === 1 ? ' media kit…' : ' media kits…'); paintView();
    Promise.all(kits.map(function (u) { return call('/vl/fetch-file', { url: u }).catch(function () { return null; }); })).then(function (files) {
      files = files.filter(Boolean); if (!files.length) throw new Error('none of the PDFs could be read');
      S.kitBusy = 'Picking out circulation, rates and towns…'; paintView();
      var content = files.map(function (f) { return { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.base64 }, title: f.url.split('/').pop() }; });
      content.push({ type: 'text', text: 'These are media kits and flyers from ' + P.name + ' (' + files.map(function (f) { return f.url.split('/').pop(); }).join(', ') + '). Their print titles: ' + P.titles.map(function (T) { return T.name; }).join('; ') + '.\n' +
        'Pick out, using only what the PDFs say (never guess): for each print title, its circulation (copies or homes, as written), frequency, and the towns it serves; then every other useful fact for selling to this publisher (ad rates and sizes, discounts, deadlines, readership claims, distribution method), each as one short item with a category (Rates, Ad sizes, Deadlines, Circulation, Distribution, Readers, Other) and the file it came from.\n' +
        'Return JSON only: {"titles":[{"name":"","circulation":"","frequency":"","towns":[]}],"items":[{"cat":"","text":"","file":""}]}' });
      return fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: A('aiModel'), max_tokens: 6000, system: 'You read media kits and answer with JSON only.', messages: [{ role: 'user', content: content }] }) })
        .then(function (res) { return res.text().then(function (t) { var d; try { d = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer in JSON'); }
          if (!res.ok) throw new Error((d && d.error && (d.error.message || d.error)) || ('HTTP ' + res.status));
          var raw = ((d.content || []).filter(function (b) { return b.type === 'text'; })[0] || {}).text || '', a = raw.indexOf('{'), b = raw.lastIndexOf('}'); return JSON.parse(raw.slice(a, b + 1)); }); });
    }).then(function (j) {
      var W = intelWork(P), nT = 0, nI = 0, now = new Date().toISOString();
      (j.titles || []).forEach(function (x) { var T = titleMatch(x.name, P.titles); if (!T) return; var r = W.titleIntel[T.id] = W.titleIntel[T.id] || {};
        if (x.circulation && !r.circulation) { r.circulation = String(x.circulation).slice(0, 60); nT++; }
        if (x.frequency && !r.frequency) r.frequency = String(x.frequency).slice(0, 60);
        if ((x.towns || []).length && !r.towns) r.towns = x.towns.join(', ').slice(0, 1500); });
      (j.items || []).forEach(function (x) { if (!x || !x.text) return; W.intel.push({ id: 'I' + Date.now().toString(36) + (nI++), cat: String(x.cat || 'Other').slice(0, 40), text: String(x.text).slice(0, 2000), src: 'Media kit' + (x.file ? ': ' + String(x.file).slice(0, 80) : ''), at: now }); });
      W.kits = { at: now, files: kits };
      note('Read the media kits: ' + nI + (nI === 1 ? ' item' : ' items') + (nT ? ', circulation for ' + nT + (nT === 1 ? ' title' : ' titles') : '') + '. Check them, then Save intel.');
    }).catch(function (e) { note('Could not read the media kits: ' + esc((e && e.message) || e) + '.', true); })
      .then(function () { S.kitBusy = ''; paintView(); });
  }
  function intelClick(t) {
    var P = pubById(S.openPub); if (!P || S.pTab !== 'intel') return false;
    if (t.closest('[data-kits-read]')) { kitsRead(P); return true; }
    if (t.closest('[data-ih-open]')) { S.ih = { pid: P.id, open: true, imgs: [], text: '', busy: false }; paintView(); return true; }   // v1.0.40: issue history
    if (t.closest('[data-ih-cx]')) { S.ih = null; paintView(); return true; }
    if (t.closest('[data-ih-run]')) { ihRun(P); return true; }
    var ihx = t.closest('[data-ihx]'); if (ihx && S.ih) { S.ih.imgs.splice(+ihx.getAttribute('data-ihx'), 1); paintView(); return true; }
    var ihf = t.closest('[data-ihfreq]'); if (ihf) { var Wf = intelWork(P), tid = ihf.getAttribute('data-ihfreq'), st = issueStats(((Wf.issues && Wf.issues.list) || []).filter(function (x) { return x.tid === tid; }), P);
      var r0 = Wf.titleIntel[tid] = Wf.titleIntel[tid] || {}; r0.frequency = st.pattern.slice(0, 160); paintView(); return true; }
    var fl = t.closest('[data-ifil]'); if (fl) { S.ifil = fl.getAttribute('data-ifil'); paintView(); return true; }
    if (t.closest('[data-intel-add]')) { S.iadd = true; S.iedit = ''; paintView(); focusSoon('qpr-itx'); return true; }
    var ie = t.closest('[data-iedit]'); if (ie) { S.iedit = ie.getAttribute('data-iedit'); S.iadd = false; paintView(); focusSoon('qpr-itx'); return true; }
    if (t.closest('[data-iform-cx]')) { S.iadd = false; S.iedit = ''; paintView(); return true; }
    var ok = t.closest('[data-iform-ok]'); if (ok) {
      var tx = ($('qpr-itx').value || '').trim(); if (!tx) { $('qpr-itx').focus(); return true; }
      var W = intelWork(P), id = ok.getAttribute('data-iform-ok'), rec = { cat: ($('qpr-icat').value || '').trim().slice(0, 40), src: ($('qpr-isrc').value || '').trim().slice(0, 120), text: tx.slice(0, 2000) };
      if (id) W.intel.forEach(function (it) { if (it.id === id) { it.cat = rec.cat; it.src = rec.src; it.text = rec.text; } });
      else W.intel.unshift({ id: 'I' + Date.now().toString(36), cat: rec.cat, src: rec.src, text: rec.text, at: new Date().toISOString() });
      S.iadd = false; S.iedit = ''; paintView(); return true;
    }
    var dl = t.closest('[data-idel]'); if (dl) {
      if (!dl.hasAttribute('data-sure')) { dl.setAttribute('data-sure', '1'); dl.textContent = 'Click again to delete'; return true; }
      var W2 = intelWork(P), did = dl.getAttribute('data-idel'); W2.intel = W2.intel.filter(function (it) { return it.id !== did; }); paintView(); return true;
    }
    var ir = t.closest('[data-irail]'), irA = ir && ir.getAttribute('data-irail');                   // v1.0.39: rail buttons
    if (irA === 'cancel') { S.iw = null; S.iadd = false; S.iedit = ''; note('Intel changes put back.'); paintView(); return true; }
    if (irA === 'save') return intelSave(P, ir);
    if (t.closest('[data-intel-cx]')) { S.iw = null; S.iadd = false; S.iedit = ''; note('Intel changes put back.'); paintView(); return true; }
    var sv = t.closest('[data-intel-save]'); if (sv) return intelSave(P, sv);
    return false;
  }
  function intelSave(P, sv) {
    {
      var W3 = intelWork(P); Object.keys(W3.titleIntel).forEach(function (k) { var r = W3.titleIntel[k]; Object.keys(r).forEach(function (f) { if (!r[f]) delete r[f]; }); if (!Object.keys(r).length) delete W3.titleIntel[k]; });
      sv.disabled = true; sv.textContent = 'Saving…';
      var full = JSON.parse(JSON.stringify(P.profile || {})); INTEL_KEYS.forEach(function (k) { if (W3[k]) full[k] = W3[k]; else delete full[k]; });   // merge onto the latest profile
      call('/vl/prospects/publishers/' + P.id + '/profile', { profile: full }).then(function (j) { P.profile = j.profile; S.iw = null; note('Intel saved.'); paintView(); })
        .catch(function (e) { sv.disabled = false; sv.textContent = 'Save intel'; note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
      return true;
    }
  }
  function toolDirty(P, k) {
    var L = LAUNCH[k]; if (L) return !!window.QuillLaunch && window.QuillLaunch.dirty(P.id, L);
    return (k === 'pt' && covDirty(P)) || (k === 'intel' && intelDirty(P)) || (k === 'ov' && pubDirty(P)) || (k === 'content' && (cadDirty(P) || (!!window.QuillIssueReview && window.QuillIssueReview.dirty(P.id)))) || (k === 'rev' && !!window.QuillRevenue && window.QuillRevenue.dirty(P.id)) || (k === 'sales' && !!window.QuillSales && window.QuillSales.dirty(P.id)) || (k === 'prop' && !!window.QuillDecks && window.QuillDecks.dirty(P.id));
  }
  function page(P, tab, body) {                                                                        // v1.1.0: name, six steps, tools at the left, one tool at the right
    var g = stageOf(tab), st = statusOf(P), tool = g.tools.filter(function (x) { return x[0] === tab; })[0];
    return prospectHead(P, fpGroup(P)) +
      '<nav class="qpf-tabs qpr-ptabs" aria-label="Steps">' + STAGES.map(function (x, i) {
        var quiet = (st === 'Prospect' && i > 3) || (st !== 'Live' && i === 5);
        return '<button type="button" class="qpf-tab' + (x === g ? ' on' : quiet ? ' qpr-quiet' : '') + '" data-pstage="' + x.k + '"' + (x === g ? ' aria-current="page"' : '') + '><i>' + (i + 1) + '</i>' + x.name + (x.tools.some(function (y) { return toolDirty(P, y[0]); }) ? ' ·' : '') + '</button>'; }).join('') + '</nav>' +
      '<div class="qsh-grid"><nav class="qsh-rail" aria-label="' + esc(g.name) + '">' + g.tools.map(function (x) { return '<button type="button" data-ptab="' + x[0] + '"' + (x[0] === tab ? ' class="on" aria-current="true"' : '') + '>' + esc(x[1]) + (toolDirty(P, x[0]) ? ' ·' : '') + '</button>'; }).join('') + '</nav>' +
      '<div class="qsh-panel qpr-pblock"><h2 class="qsh-h">' + esc(tool[1]) + '</h2>' + body + '</div>';   // body ends by closing the panel
  }
  function afterTool() {                                                                              // v1.1.0: another file's box, put back after each paint
    var P = S.openPub && pubById(S.openPub), slot = S.el && S.el.querySelector('[data-qpr-slot]'); if (!P || !slot || !window.QuillShell || !window.QuillShell.part) return;
    var R = rosterOf(P); window.QuillShell.part('onboarding', slot);
    if (window.QuillOnboarding) window.QuillOnboarding.show(slot.getAttribute('data-qpr-slot'), { id: R.id, name: R.name, ids: R.titles.map(function (t) { return t.id; }) });
  }
  function vMake(P) {                                                                                 // v1.1.0: Onboarding, first tool
    var rc = pubRecord(P), k = peek(P), h = '';
    if (!(k && k.signed)) h += '<p class="qpr-say">Starts when the contract is signed. Mark <b>Contract signed</b> on the <a class="qpr-lk" data-ptab="sales">Timeline</a> when it is.</p>';
    h += rc ? '<p class="qpr-say"><b>The publisher record is made:</b> ' + esc(rc.name) + ' (' + esc(rc.how) + ').</p>' : mkCard(P) || '<p><button type="button" class="qpf-btn" data-pmake="' + esc(P.id) + '">Create publisher record</button></p>';
    return h + '<p class="qpr-say m">Creating the title records from the Launch list is not built yet. For now they are added in Webflow, from the Onboarding Runbook.</p>';
  }
  function vLive(P) {                                                                                 // v1.1.0: Titles
    var R = rosterOf(P), Q = window.QuillShell || {};
    if (!R) return '<p class="qpr-say">No publisher record yet, so there are no titles to show. It is made in Onboarding.</p>';
    return '<div class="qpr-tlacts"><button type="button" class="qh-mem-btn" data-qpr-members>Members</button></div>' +
      (R.titles.length ? '<div class="qh-tiles">' + R.titles.map(Q.tile).join('') + '</div>' : '<p class="qpr-say">This publisher has no titles in TITLES-ADMIN yet.</p>');
  }
  function vProspect(P) {
    if (S.pTab === 'content' && window.QuillIssueReview && window.QuillIssueReview.isOpen(P)) { reviewHost(); return window.QuillIssueReview.html(P); }   // v1.0.72: the review is its own surface
    return page(P, S.pTab, vTool(P));
  }
  function vTool(P) {                                                                                 // v1.0.16
    var G = fpGroup(P), staged = S.fpStage !== null, sel = staged ? S.fpStage : (P.footprintId || '');
    var gopts = '<option value="">' + (sel ? 'No footprint' : 'Choose a group') + '</option>' + S.groups.map(function (g) { return '<option value="' + esc(g.id) + '"' + (g.id === sel ? ' selected' : '') + '>' + esc(g.name) + ' · ' + fmt(g.actual) + ' post-hygiene</option>'; }).join('');
    var html = '';
    if (LAUNCH[S.pTab]) return (window.QuillLaunch ? window.QuillLaunch.html(P, LAUNCH[S.pTab]) : '<div class="qpr-scmsg">The file quill-launch is not loaded on this page.</div>') + '</div>';   // v1.1.0
    if (ONB[S.pTab]) { var Ro = rosterOf(P); return (Ro && Ro.titles.length ? '<div class="qsh-slot" data-qpr-slot="' + ONB[S.pTab] + '"></div>' : '<p class="qpr-say">This publisher has no titles in TITLES-ADMIN yet. This opens once it does.</p>') + '</div>'; }
    if (S.pTab === 'mk') return vMake(P) + '</div>';
    if (S.pTab === 'tl') return vLive(P) + '</div>';
    if (S.pTab === 'ov') return html + prospectOverview(P, G) + '</div>';
    if (S.pTab === 'intel') return html + vIntel(P) + '</div>';
    if (S.pTab === 'content') return html + vContent(P) + '</div>';
    if (S.pTab === 'rev') { revenueHost(); loadReads(P); return html + (window.QuillRevenue && window.QuillIssueReview ? window.QuillRevenue.html(P) : '<div class="qpr-scmsg">The Print revenue file (quill-print-revenue) is not loaded on this page.</div>') + '</div>'; }   // v1.0.74
    if (S.pTab === 'prop') return html + (window.QuillDecks ? window.QuillDecks.html(P) : '<div class="qpr-scmsg">The Decks file (quill-decks) is not loaded on this page.</div>') + '</div>';
    if (S.pTab === 'notes') return html + pubNoteBlock(P) + (window.QuillSales ? window.QuillSales.html(P, 'notes') : '') + attachBlock(P) + '</div>';                   // v1.0.62
    if (S.pTab === 'sales') return html + (window.QuillSales ? window.QuillSales.html(P) : '<div class="qpr-scmsg">The Sales steps file (quill-sales) is not loaded on this page.</div>') + '</div>';
    if (S.pTab === 'pt') return html + vPrintTitles(P, staged ? null : G) + '</div>';
    if (S.pTab === 'fp') {
      html += areaSwitch('fp') + '<div class="qpr-step1"><span class="qpr-step1t">Footprint</span><select class="qpr-sel' + (staged ? ' set' : '') + '" id="qpr-fp">' + gopts + '</select>' +
        (staged ? '<button type="button" class="qpf-btn" data-fp-save>Save</button><a class="qpr-lk" data-fp-cx>Cancel</a>'
                : '<span class="qpf-lab">' + (G ? '<b>' + fmt(G.actual) + '</b> post-hygiene · ' + preV(G.avails, G.pre) + ' pre-hygiene · <a class="qpr-lk" data-gotogroup="' + esc(G.id) + '">Change zips in Groups</a>' : (S.groups.length ? 'Pick the group that holds this publisher’s zips, then Save.' : 'No groups yet: build one in <a class="qpr-lk" data-sub="find">Find zips</a>.')) + '</span>') + '</div>';
      if (G && !staged) html += aoCard(P, G) + footprintLines(G);                                     // v1.0.65: add-ons
      if (!G && !staged) html += fbCard(P);                                                         // v1.0.52
      return html + '</div>';
    }
    if (!G || staged) return html + '<div class="qpr-scmsg">' + (staged ? 'Save the footprint first (Footprint tab).' : 'Choose a footprint first: Footprint tab.') + '</div></div>';
    return html + scenSection(G) + '</div>';
  }
  function pcall(path, body, done) {
    return call(path, body).then(done, function (e) { note('Nothing was saved: ' + esc((e && e.message) || e), true); });
  }
  function focusSoon(id) { setTimeout(function () { var i = $(id); if (i) i.focus(); }, 0); }
  function prospectsClick(t) {
    if (fbClick(t)) return true;                                                                     // v1.0.52
    if (S.pTab === 'notes' && attClick(t, pubById(S.openPub))) return true;                          // v1.0.62
    if (S.pTab === 'fp' && aoClick(t, pubById(S.openPub))) return true;                              // v1.0.65
    var pt = t.closest('[data-ptab]'); if (pt) { S.pTab = pt.getAttribute('data-ptab'); S.note = ''; paintView(); paintStatus(); return true; }   // v1.0.27
    var pmk = t.closest('[data-pmake]'); if (pmk) { S.menu = ''; S.openPub = pmk.getAttribute('data-pmake'); S.pTab = 'mk'; S.mk = { pid: S.openPub, rel: A('relationEmail') || '', busy: false, existing: null }; paintView(); return true; }   // v1.0.46
    var pn = t.closest('[data-pnote]'); if (pn) {                                                       // v1.0.21
      var pnid = pn.getAttribute('data-pnote'), Pn = pubById(pnid); if (!Pn) return true;
      if (S.openPub !== pnid) { S.openPub = pnid; S.fpStage = null; S.scOpen = {}; }
      S.menu = ''; S.pTab = 'notes'; S.pNote = pnid; S.pNoteDraft = Pn.notes || ''; paintView();
      setTimeout(function () { var ta = $('qpr-pnote'); if (ta) { ta.focus(); ta.selectionStart = ta.selectionEnd = ta.value.length; } }, 0); return true;
    }
    if (t.closest('[data-pnote-cx]')) { S.pNote = ''; S.pNoteDraft = ''; paintView(); return true; }
    var pns = t.closest('[data-pnote-save]'); if (pns) {
      var psid = pns.getAttribute('data-pnote-save'); pns.disabled = true; pns.textContent = 'Saving…';
      pcall('/vl/prospects/publishers/' + psid + '/update', { notes: S.pNoteDraft }, function (j) {
        var P = pubById(psid); P.notes = j.publisher.notes; S.pNote = ''; S.pNoteDraft = '';
        note(P.notes ? 'Note saved on <b>' + esc(P.name) + '</b>.' : 'Note removed from <b>' + esc(P.name) + '</b>.'); paintView();
      }).then(function () { pns.disabled = false; });
      return true;
    }
    if (t.closest('.qpr-pnote')) return true;
    if (t.closest('[data-pback]')) {                                                                  // v1.0.16
      if (scAnyDirty()) { note('Save or discard the changes in this prospect’s scenarios first.', true); return true; }
      S.note = ''; S.openPub = ''; S.fpStage = null; S.mkSc = ''; S.tAdd = ''; S.pNote = ''; S.pNoteDraft = ''; paintView(); paintStatus(); return true;
    }
    if (t.closest('[data-fp-cx]')) { S.fpStage = null; paintView(); return true; }
    if (t.closest('[data-mk-cx]')) { S.mkSc = ''; paintView(); return true; }                        // v1.0.17
    var mkg = t.closest('[data-mk-go]'); if (mkg) {
      var mpid = S.openPub, msc = scenById(S.mkSc); if (!msc) return true;
      if (scDirty(msc.id)) { note('Save or discard the changes to that scenario first.', true); return true; }
      mkg.disabled = true; mkg.textContent = 'Making…';
      pcall('/vl/prospects/publishers/' + mpid + '/from-scenario', { scenarioId: msc.id }, function (j) {
        var P = pubById(mpid), lk = j.linked || [], lid = {}; lk.forEach(function (T) { lid[T.id] = T; });
        P.titles = P.titles.map(function (T) { return lid[T.id] || T; }); j.titles.forEach(function (T) { P.titles.push(T); }); P.titles.sort(function (a, b) { return a.name.localeCompare(b.name); });
        var bits = []; if (lk.length) bits.push('linked ' + lk.length); if (j.titles.length) bits.push('made ' + j.titles.length);
        S.mkSc = ''; note((bits.length ? bits.join(' and ').replace(/^./, function (c) { return c.toUpperCase(); }) + ((lk.length + j.titles.length) === 1 ? ' print title' : ' print titles') : 'Nothing to do') + ' from <b>' + esc(msc.name) + '</b>' + (j.skipped ? '; ' + j.skipped + ' already there.' : '.')); paintView();
      }).then(function () { mkg.disabled = false; });
      return true;
    }
    var fps = t.closest('[data-fp-save]'); if (fps) {
      if (scAnyDirty()) { note('Save or discard the changes in this prospect’s scenarios first.', true); return true; }
      var fpid = S.openPub; fps.disabled = true; fps.textContent = 'Saving…';
      pcall('/vl/prospects/publishers/' + fpid + '/footprint', { groupId: S.fpStage }, function (j) {
        var P = pubById(fpid); P.footprintId = j.publisher.footprintId; if (j.publisher.addOns) P.addOns = j.publisher.addOns; S.fpStage = null; S.scOpen = {};
        var G = fpGroup(P); note(G ? 'Footprint for <b>' + esc(P.name) + '</b>: ' + esc(G.name) + ', ' + fmt(G.actual) + ' post-hygiene.' : 'Footprint cleared.'); paintView();
      }).then(function () { fps.disabled = false; });
      return true;
    }
    var pfl = t.closest('[data-pfil]'); if (pfl) { S.pFil = pfl.getAttribute('data-pfil'); paintView(); return true; }   // v1.1.0
    var pad = t.closest('[data-padopt]'); if (pad) {                                                     // v1.1.0: a page for a PUBLISHERS row that has none
      var R0 = roster().filter(function (x) { return x.id === pad.getAttribute('data-padopt'); })[0], C0 = R0 && (S.cmsPubs || []).filter(function (x) { return recKey(x.name) === recKey(R0.name); })[0]; if (!R0) return true;
      pad.disabled = true; pad.textContent = 'Adding…';
      pcall('/vl/prospects/publishers', { name: R0.name, website: (C0 && C0.website) || '' }, function (j) { j.publisher.titles = j.publisher.titles || []; S.pubs.push(j.publisher); S.pubs.sort(function (a, b) { return a.name.localeCompare(b.name); }); openPage(j.publisher.id); })
        .then(function () { pad.disabled = false; pad.textContent = 'Add page'; });
      return true;
    }
    if (t.closest('[data-qpr-members]')) { var Rm = rosterOf(pubById(S.openPub)); if (Rm) window.QuillShell.members(Rm); return true; }
    var qr = t.closest('[data-qh-route]'); if (qr) { var hf = qr.getAttribute('data-qh-route'); if (hf && hf.indexOf('/{slug}') < 0) window.QuillShell.route(qr, hf); return true; }
    if (t.closest('[data-p-add]')) { S.pAdd = true; paintView(); focusSoon('qpr-npname'); return true; }
    if (t.closest('[data-p-cx]')) { clearFv(['qpr-npname', 'qpr-npweb']); S.pAdd = false; paintView(); return true; }
    if (t.closest('[data-p-save]')) {
      var n = $('qpr-npname').value.trim(); if (!n) { $('qpr-npname').focus(); return true; }
      pcall('/vl/prospects/publishers', { name: n, website: $('qpr-npweb').value.trim() }, function (j) {
        j.publisher.titles = []; S.pubs.push(j.publisher); S.pubs.sort(function (a, b) { return a.name.localeCompare(b.name); });
        clearFv(['qpr-npname', 'qpr-npweb']); S.pAdd = false; S.openPub = j.publisher.id; S.pTab = 'ov'; S.fpStage = null; paintView();
        if (j.publisher.website) mineRun(j.publisher);                                                // v1.0.51: read the site at once
        else { note('Added <b>' + esc(j.publisher.name) + '</b>. Choose its footprint.'); focusSoon('qpr-fp'); }
      });
      return true;
    }
    var pe = t.closest('[data-pedit]'); if (pe) { S.menu = ''; S.pEdit = pe.getAttribute('data-pedit'); paintView(); focusSoon('qpr-pename'); return true; }
    if (t.closest('[data-pe-cx]')) { clearFv(['qpr-pename', 'qpr-peweb']); S.pEdit = ''; paintView(); return true; }
    var pes = t.closest('[data-pe-save]'); if (pes) {
      var id = pes.getAttribute('data-pe-save'), nm = $('qpr-pename').value.trim(); if (!nm) { $('qpr-pename').focus(); return true; }
      pcall('/vl/prospects/publishers/' + id + '/update', { name: nm, website: $('qpr-peweb').value.trim() }, function (j) {
        var P = pubById(id); P.name = j.publisher.name; P.website = j.publisher.website; clearFv(['qpr-pename', 'qpr-peweb']); S.pEdit = ''; note('Saved <b>' + esc(P.name) + '</b>.'); paintView();
      });
      return true;
    }
    var ta = t.closest('[data-t-add]'); if (ta) { S.menu = ''; S.tAdd = ta.getAttribute('data-t-add'); S.openPub = S.tAdd; paintView(); focusSoon('qpr-tname'); return true; }
    if (t.closest('[data-t-cx]')) { clearFv(['qpr-tname', 'qpr-tgroup']); S.tAdd = ''; paintView(); return true; }
    var ts = t.closest('[data-t-save]'); if (ts) {
      var pid = ts.getAttribute('data-t-save'), tn = $('qpr-tname').value.trim(); if (!tn) { $('qpr-tname').focus(); return true; }
      pcall('/vl/prospects/titles', { publisherId: pid, name: tn, groupId: $('qpr-tgroup').value }, function (j) {
        var P = pubById(pid); P.titles.push(j.title); P.titles.sort(function (a, b) { return a.name.localeCompare(b.name); });
        clearFv(['qpr-tname', 'qpr-tgroup']); S.tAdd = ''; note('Added print title <b>' + esc(j.title.name) + '</b>' + (j.title.groupId ? ', linked to its group.' : '. Link a group to see its avails.')); paintView();
      });
      return true;
    }
    var tr = t.closest('[data-tren]'); if (tr) { S.menu = ''; S.tEdit = tr.getAttribute('data-tren'); paintView(); focusSoon('qpr-tename'); return true; }
    if (t.closest('[data-te-cx]')) { clearFv(['qpr-tename']); S.tEdit = ''; paintView(); return true; }
    var tes = t.closest('[data-te-save]'); if (tes) {
      var tid = tes.getAttribute('data-te-save'), tnm = $('qpr-tename').value.trim(); if (!tnm) { $('qpr-tename').focus(); return true; }
      pcall('/vl/prospects/titles/' + tid + '/update', { name: tnm }, function (j) { titleById(tid).name = j.title.name; clearFv(['qpr-tename']); S.tEdit = ''; note('Renamed to <b>' + esc(j.title.name) + '</b>.'); paintView(); });
      return true;
    }
    var tgs = t.closest('[data-tg-save]'); if (tgs) {
      var gtid = tgs.getAttribute('data-tg-save'), val = S.tg[gtid];
      if (/^sc:/.test(val || '')) {                                                                    // v1.0.33: link to a scenario newsletter
        var pr = val.slice(3).split('|');
        pcall('/vl/prospects/titles/' + gtid + '/source', { scenarioId: pr[0], newsletterId: pr[1] }, function (j) {
          S.pubs.forEach(function (P) { P.titles = P.titles.map(function (T) { return T.id === gtid ? j.title : T; }); }); delete S.tg[gtid];
          note('<b>' + esc(j.title.name) + '</b> now takes its zips from the scenario.'); paintView();
        });
        return true;
      }
      pcall('/vl/prospects/titles/' + gtid + '/update', { groupId: val }, function (j) {
        titleById(gtid).groupId = j.title.groupId; delete S.tg[gtid];
        var G = groupById(j.title.groupId); note(G ? 'Linked <b>' + esc(j.title.name) + '</b> to ' + esc(G.name) + ': ' + fmt(G.actual) + ' post-hygiene.' : 'Unlinked the group from <b>' + esc(j.title.name) + '</b>.'); paintView();
      });
      return true;
    }
    var tgc = t.closest('[data-tg-cx]'); if (tgc) { delete S.tg[tgc.getAttribute('data-tg-cx')]; paintView(); return true; }
    var gg = t.closest('[data-gotogroup]'); if (gg) { S.menu = ''; S.openGroup = gg.getAttribute('data-gotogroup'); showSub('groups'); return true; }
    var dpg = t.closest('[data-del-pub-go]'); if (dpg) {
      var dpid = dpg.getAttribute('data-del-pub-go'); dpg.disabled = true; dpg.textContent = 'Deleting…';
      call('/vl/prospects/publishers/' + dpid + '/delete', {}).then(function (j) { S.pubs = S.pubs.filter(function (P) { return P.id !== dpid; }); S.menu = ''; S.openPub = '';
        note('Prospect deleted' + (j.cms === 'deleted' ? ', and its PUBLISHERS record' : j.cms === 'kept-linked' ? '; the PUBLISHERS record it was linked to stays' : '') + '. Groups are untouched.'); paintView(); })
        .catch(function (e) { dpg.disabled = false; dpg.textContent = 'Delete'; note('Nothing was deleted: ' + esc((e && e.message) || e), true); });
      return true;
    }
    var dp = t.closest('[data-del-pub]'); if (dp) { var dP = pubById(dp.getAttribute('data-del-pub')), dc = dP && dP.profile && dP.profile.cms;   // v1.0.47
      confirmIn(dp, 'Delete this prospect and its print titles?' + (dc ? (dc.linked ? ' The PUBLISHERS record it is linked to (' + dc.name + ') stays.' : ' This also deletes ' + dc.name + ' from PUBLISHERS in Webflow.') : '') + ' Groups stay.', 'data-del-pub-go', dp.getAttribute('data-del-pub')); return true; }
    var dtg = t.closest('[data-del-title-go]'); if (dtg) {
      var dtid = dtg.getAttribute('data-del-title-go'); dtg.disabled = true; dtg.textContent = 'Removing…';
      pcall('/vl/prospects/titles/' + dtid + '/delete', {}, function () { S.pubs.forEach(function (P) { P.titles = P.titles.filter(function (T) { return T.id !== dtid; }); }); S.menu = ''; note('Print title removed. Its group is untouched.'); paintView(); });
      return true;
    }
    var dt = t.closest('[data-del-title]'); if (dt) { confirmIn(dt, 'Remove this print title? Its group stays.', 'data-del-title-go', dt.getAttribute('data-del-title')); return true; }
    if (t.closest('.qpr-form,select,input')) return true;
    var trw = t.closest('tr[data-title]'); if (trw) { var otid = trw.getAttribute('data-title'); S.openTitle = S.openTitle === otid ? '' : otid; paintView(); return true; }
    var pr = t.closest('tr[data-pub]'); if (pr && !S.pEdit) { openPage(pr.getAttribute('data-pub')); return true; }
    return false;
  }

  // ── Scenarios (v1.0.13: each scenario is its own block, stacked) ──
  // Jeff, 8 Dec: a new scenario goes below the current one, it does not clear it; save several and see them all or
  // one at a time; each scenario has its own Save and Discard (the page-wide save bar is gone).
  function scenById(id) { for (var i = 0; i < S.scens.length; i++) if (S.scens[i].id === id) return S.scens[i]; return null; }
  function scenLines(G) {
    return byTown(G.picks || [], G.pre).map(function (x) { return { key: x.zip + '|' + x.t, t: x.t, zip: x.zip, r: x.r, n: x.n, a: x.a, act: x.act }; });
  }
  // v1.0.65: add-on footprints
  function aoGroups(P) { return ((P && P.addOns) || []).map(groupById).filter(Boolean); }
  function pubOfGroup(G) { var P = pubById(S.openPub); if (P && P.footprintId === G.id) return P; return S.pubs.filter(function (x) { return x.footprintId === G.id; })[0] || null; }
  function scenLinesAll(G) {                                                                          // the main lines, each zip's add-on routes under it
    var main = scenLines(G), aos = aoGroups(pubOfGroup(G)); S.aoIx = null; if (!aos.length) return main;
    var mz = {}, ix = { main: {}, routes: {}, zipOf: {}, isRoute: {} }; main.forEach(function (L) { (mz[L.zip] = mz[L.zip] || []).push(L); (ix.main[L.zip] = ix.main[L.zip] || []).push(L.key); ix.zipOf[L.key] = L.zip; });
    var routes = {}, outside = [];
    aos.forEach(function (A) { (A.picks || []).forEach(function (p) {
      var act = actualOf(p.a, A.pre), L = { key: 'ao|' + A.id + '|' + p.z + '|' + (p.r || ''), t: (mz[p.z] && mz[p.z][0].t) || p.t || '', zip: p.z, route: p.r || '', r: 0, n: 1, a: !!A.pre === !!G.pre ? p.a : (G.pre ? Math.round(act / (1 - S.meta.preCut)) : act), act: act, ao: { id: A.id, name: A.name }, inMain: !!mz[p.z] };
      if (L.inMain) { (routes[p.z] = routes[p.z] || []).push(L); (ix.routes[p.z] = ix.routes[p.z] || []).push(L.key); ix.zipOf[L.key] = p.z; ix.isRoute[L.key] = A.name; } else outside.push(L); }); });
    Object.keys(routes).forEach(function (z) { routes[z].sort(function (a, b) { return a.route.localeCompare(b.route); }); });
    var out = []; main.forEach(function (L, i) { out.push(L); var nx = main[i + 1]; if ((!nx || nx.zip !== L.zip) && routes[L.zip]) out = out.concat(routes[L.zip]); });
    outside.sort(function (a, b) { return (a.t + a.zip + a.route).localeCompare(b.t + b.zip + b.route); });
    S.aoIx = ix; return out.concat(outside);
  }
  function aoRemove(d, key, id) { var c = asg(d, key), i = c.indexOf(id); if (i < 0) return; c.splice(i, 1); if (!c.length) delete d.assign[key]; else d.assign[key] = c.length === 1 ? c[0] : c; }
  function aoEnforce(d, key, added) {                                                                 // a route in a newsletter takes the whole zip out of it, and back
    var ix = S.aoIx; if (!ix || !added.length) return; var z = ix.zipOf[key]; if (!z) return;
    var other = ix.isRoute[key] ? (ix.main[z] || []) : (ix.routes[z] || []);
    other.forEach(function (k2) { added.forEach(function (id) { aoRemove(d, k2, id); }); });
  }
  function asg(d, key) { var v = ((d && d.assign) || {})[key]; return !v ? [] : (Array.isArray(v) ? v.slice() : [v]); }   // v1.0.32: one id or several
  function asgHas(d, key, id) { return asg(d, key).indexOf(id) >= 0; }
  function asgSet(d, key, ids) {
    var order = (d.newsletters || []).map(function (n) { return n.id; }), seen = {};
    ids = ids.filter(function (x) { if (seen[x] || order.indexOf(x) < 0) return false; seen[x] = 1; return true; }).sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
    var prev = asg(d, key), added = ids.filter(function (x) { return prev.indexOf(x) < 0; });          // v1.0.65
    if (!ids.length) delete d.assign[key]; else d.assign[key] = ids.length === 1 ? ids[0] : ids;
    aoEnforce(d, key, added);
  }
  function asgToggle(d, key, id) { var c = asg(d, key), i = c.indexOf(id); if (i >= 0) c.splice(i, 1); else c.push(id); asgSet(d, key, c); }
  function scenTotals(lines, data) {
    var out = {}, none = { lines: 0, a: 0, act: 0 }, shared = { lines: 0, a: 0, act: 0 }, placed = 0;
    (data.newsletters || []).forEach(function (n) { out[n.id] = { lines: 0, zips: {}, r: 0, a: 0, act: 0 }; });
    var repl = {}, routed = {};                                                                       // v1.0.65: zips whose routes are placed, per newsletter
    lines.forEach(function (L) { if (L.ao && L.inMain) asg(data, L.key).forEach(function (x) { (repl[x] = repl[x] || {})[L.zip] = 1; routed[L.zip] = 1; }); });
    lines.forEach(function (L) {
      var ids = asg(data, L.key).filter(function (x) { return out[x] && (L.ao || !(repl[x] && repl[x][L.zip])); });
      if (!ids.length) { if (!L.ao && !routed[L.zip]) { none.lines++; none.a += L.a; none.act += L.act; } return; }
      ids.forEach(function (x) { var o = out[x]; o.lines++; o.zips[L.zip] = 1; o.r += L.r; o.a += L.a; o.act += L.act; });
      placed += L.a; if (ids.length > 1) { shared.lines++; shared.a += L.a * (ids.length - 1); shared.act += L.act * (ids.length - 1); }
    });
    return { by: out, none: none, shared: shared, placed: placed };
  }
  function copyData(d) { d = JSON.parse(JSON.stringify(d || {})); d.newsletters = d.newsletters || []; d.assign = d.assign || {}; return d; }
  function nlId() { S.nlSeq = (S.nlSeq || 0) + 1; return 'n' + Date.now().toString(36) + S.nlSeq; }
  function scKeys() {                                                     // saved scenarios of this footprint, then new ones
    var k = S.scens.filter(function (x) { return x.groupId === S.scGroup; }).map(function (x) { return x.id; });
    return k.concat(S.scNewKeys.filter(function (n) { return S.scW[n] && S.scW[n].groupId === S.scGroup; }));
  }
  function scWork(k) {                                                    // the working copy (staged changes live here)
    if (!S.scW[k]) { var s = scenById(k); if (!s) return null; S.scW[k] = { name: s.name, groupId: s.groupId, data: copyData(s.data) }; }
    return S.scW[k];
  }
  function scIsNew(k) { return !scenById(k); }
  function scDirty(k) {
    if (scIsNew(k)) return true;
    var s = scenById(k), w = S.scW[k]; if (!w) return false;
    return w.name !== s.name || JSON.stringify(w.data) !== JSON.stringify(copyData(s.data));
  }
  function scAnyDirty() { return scKeys().some(scDirty); }
  function scDrop(k) { delete S.scW[k]; delete S.scOpen[k]; if (S.scRen === k) S.scRen = ''; S.scNewKeys = S.scNewKeys.filter(function (x) { return x !== k; }); }
  function scAddNew(name, data) {
    var k = 'new' + (++S.scSeq); S.scNewKeys.push(k);
    S.scW[k] = { name: name, groupId: S.scGroup, data: data }; S.scOpen[k] = true; S.scRen = k; return k;
  }

  function scLetter(i) { var L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; return i < 26 ? L[i] : L[Math.floor(i / 26) - 1] + L[i % 26]; }
  function scCard(k, G, lines, idx) {
    var w = scWork(k), s = scenById(k), saved = s ? copyData(s.data) : { newsletters: [], assign: {} }, D = w.data, T = scenTotals(lines, D);
    var open = !!S.scOpen[k], dirty = scDirty(k), isNew = !s, ren = S.scRen === k || isNew, mk = 'sc:' + k;
    var nameCh = !s || w.name !== s.name;
    var many = D.newsletters.length > 6;                                                               // v1.0.32
    var tiles = many ? '<div class="qpr-tile"><div class="l">' + D.newsletters.length + ' newsletters</div><div class="v">' + fmt(lines.reduce(function (a, L) { return a + (asg(D, L.key).length ? L.act : 0); }, 0)) + '</div><div class="s">placed, each line once</div></div>' :
      D.newsletters.map(function (n) { var o = T.by[n.id], z = Object.keys(o.zips).length;
        return '<div class="qpr-tile"><div class="l" title="' + esc(n.name) + '">' + esc(n.name || 'Unnamed') + '</div><div class="v">' + fmt(o.act) + '</div><div class="s">' + z + (z === 1 ? ' zip' : ' zips') + ' · ' + preV(o.a, G.pre) + ' pre</div></div>'; }).join('') +
      (T.shared.lines ? '<div class="qpr-tile shared"><div class="l">Shared</div><div class="v">' + fmt(T.shared.act) + '</div><div class="s">' + T.shared.lines + (T.shared.lines === 1 ? ' line' : ' lines') + ' counted twice or more</div></div>' : '') +
      '<div class="qpr-tile none' + (T.none.lines ? '' : ' zero') + '"><div class="l">Not placed</div><div class="v">' + (T.none.lines ? fmt(T.none.act) : '0') + '</div><div class="s">' + (T.none.lines ? T.none.lines + (T.none.lines === 1 ? ' line' : ' lines') : 'every line placed') + '</div></div>';
    var head = '<div class="qpr-scch" data-sc-tog="' + esc(k) + '"><div class="qpr-scn"><span class="qpr-scbrow">Scenario ' + scLetter(idx) + '</span>' +
      (ren ? '<input class="qpr-in qpr-fin qpr-scname' + (nameCh ? ' set' : '') + '" id="qpr-scn-' + esc(k) + '" data-scname="' + esc(k) + '" value="' + esc(w.name) + '" placeholder="Scenario name">'
           : '<span class="qpr-scnm" title="' + esc(w.name) + '">' + esc(w.name) + '</span>') +
      '<span class="qpr-scact"' + (dirty ? '' : ' hidden') + '><button type="button" class="qpf-btn" data-sc-save="' + esc(k) + '">' + (isNew ? 'Save scenario' : 'Save changes') + '</button>' +
        '<a class="qpr-lk" data-sc-cx="' + esc(k) + '">' + (isNew ? 'Discard' : 'Discard changes') + '</a></span></div>' +
      '<div class="qpr-tiles">' + tiles + '</div>' +
      '<span class="qpr-mwrap"><button type="button" class="qpr-mbtn" data-menu="' + esc(mk) + '" aria-label="More for this scenario">⋯</button>' +
        (S.menu === mk ? '<div class="qpr-menu">' + (isNew ? '' : '<button type="button" data-sc-ren="' + esc(k) + '">Rename scenario</button>') +
          '<button type="button" data-sc-dup="' + esc(k) + '">Duplicate scenario</button>' +
          (isNew ? '' : '<button type="button" class="qpr-danger" data-del-scen="' + esc(k) + '">Delete scenario</button>') + '</div>' : '') + '</span>' +
      '<span class="qpr-scchev' + (open ? ' op' : '') + '"><i></i></span></div>';
    if (!open) return '<div class="qpr-scc' + (dirty ? ' dirty' : '') + '" id="qpr-scc-' + esc(k) + '">' + head + '</div>';
    var nls = D.newsletters, tnames = scTitleNames(G);                                                // v1.0.30
    var view = S.scView[k] || (nls.length > 4 ? 'list' : 'cols');                                     // v1.0.32
    var vbar = '<div class="qpr-scvbar"><span class="qpr-scvl">View</span><a class="qpr-scv' + (view === 'cols' ? ' on' : '') + '" data-scview="' + esc(k) + '|cols">Columns</a><a class="qpr-scv' + (view === 'list' ? ' on' : '') + '" data-scview="' + esc(k) + '|list">List</a>' +
      (T.shared.lines ? '<span class="qpr-shnote"><i></i>' + T.shared.lines + (T.shared.lines === 1 ? ' line is' : ' lines are') + ' in more than one newsletter. They count in each; settle them by routes later.</span>' : '') + '</div>';
    if (view === 'list') return scListCard(k, G, lines, D, saved, T, head, dirty, vbar);
    var th = '<tr><th class="qpr-sct-town">Town</th><th class="qpr-sct-zip">Zip · routes</th><th class="n qpr-sct-av">Post-hygiene</th>' +
      nls.map(function (n) { var sn = saved.newsletters.filter(function (x) { return x.id === n.id; })[0], ch = !sn || sn.name !== n.name;
        if (S.nlEdit === k + '|' + n.id)                                                                // v1.0.31: typing a name
          return '<th class="qpr-sct-nl"><textarea class="qpr-nlname qpr-nlta' + (ch ? ' set' : '') + '" rows="2" maxlength="120" data-sc="' + esc(k) + '" data-nl="' + esc(n.id) + '" aria-label="Newsletter name">' + esc(n.name) + '</textarea></th>';
        return '<th class="qpr-sct-nl"><button type="button" class="qpr-nlhead' + (ch ? ' set' : '') + '" data-sc="' + esc(k) + '" data-nlpick="' + esc(n.id) + '" aria-label="Newsletter ' + esc(n.name) + ': change or remove">' +
          '<span class="t">' + esc(n.name || 'Unnamed') + '</span><i class="car"></i></button></th>'; }).join('') +
      '<th class="qpr-sct-add"><button type="button" class="qpf-btn ghost" data-nl-add="' + esc(k) + '">+ Newsletter</button></th></tr>';
    var outHead = false;
    var body = lines.map(function (L) {
      var cur = D.assign[L.key] || '', was = saved.assign[L.key] || '';
      var hh = '';
      if (L.ao && !L.inMain && !outHead) { hh = '<tr class="qpr-aoouth"><td colspan="' + (4 + nls.length) + '">Add-on routes outside the main footprint · each counts on its own when ticked</td></tr>'; outHead = true; }   // v1.0.66
      if (L.ao) return hh + '<tr class="qpr-aor' + (asg(D, L.key).length > 1 ? ' qpr-shr' : '') + '"><td><span class="qpr-aorl">' + (L.inMain ? '↳ Route ' : esc(L.t || 'No town') + ' · route ') + esc(L.route || '—') + '</span> <span class="qpr-aotag">' + esc(L.ao.name) + '</span></td><td>' + esc(L.zip) + (L.route ? ' · ' + esc(L.route) : '') + '</td><td class="n">' + fmt(L.act) + '</td>' +
        nls.map(function (n) { var on = asgHas(D, L.key, n.id), wason = asgHas(saved, L.key, n.id), ch = on !== wason;
          return '<td class="qpr-cell' + (ch ? ' ch' : '') + '"><button type="button" class="qpr-tick' + (on ? ' on' : '') + '" data-sc="' + esc(k) + '" data-cell="' + esc(L.key) + '" data-to="' + esc(n.id) + '" aria-pressed="' + on + '" aria-label="' + esc(L.t + ' route ' + L.route + ' in ' + n.name) + '"></button></td>'; }).join('') + '<td></td></tr>';
      return '<tr' + (asg(D, L.key).length > 1 ? ' class="qpr-shr"' : '') + '><td class="qpr-b">' + esc(L.t || 'No town') + aoReplNote(L, lines, D, nls) + '</td><td>' + esc(L.zip) + (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : '') + '</td><td class="n qpr-b">' + fmt(L.act) + '</td>' +
        nls.map(function (n) { var on = asgHas(D, L.key, n.id), wason = asgHas(saved, L.key, n.id), ch = on !== wason;
          return '<td class="qpr-cell' + (ch ? ' ch' : '') + '"><button type="button" class="qpr-tick' + (on ? ' on' : '') + '" data-sc="' + esc(k) + '" data-cell="' + esc(L.key) + '" data-to="' + esc(n.id) + '" aria-pressed="' + on + '" aria-label="' + esc(L.t + ' in ' + n.name) + '"></button></td>'; }).join('') + '<td></td></tr>';
    }).join('');
    var foot = [['Zips', function (o) { return Object.keys(o.zips).length; }], [POST, function (o) { return fmt(o.act); }], [PRE, function (o) { return preV(o.a, G.pre); }]].map(function (r, i) {
      return '<tr class="qpr-sctot' + (i === 1 ? ' big' : '') + '"><td colspan="3">' + r[0] + '</td>' + nls.map(function (n) { return '<td class="n">' + r[1](T.by[n.id]) + '</td>'; }).join('') + '<td></td></tr>';
    }).join('');
    return '<div class="qpr-scc op' + (dirty ? ' dirty' : '') + '" id="qpr-scc-' + esc(k) + '">' + head + vbar +
      '<div class="qpr-scwrap"><table class="qpr-sct"><thead>' + th + '</thead><tbody>' + body + '</tbody><tfoot>' + foot + '</tfoot></table></div>' +
      '<div class="qpr-scnone">' + (T.none.lines ? '<b>' + T.none.lines + '</b> ' + (T.none.lines === 1 ? 'line is' : 'lines are') + ' in no newsletter: ' + fmt(T.none.act) + ' post-hygiene.' : 'Every line is in a newsletter.') + ' Footprint total ' + fmt(G.actual) + ' post-hygiene.</div></div>';
  }

  function aoReplNote(L, lines, D, nls) {                                                             // v1.0.65: "6 routes from X replace the whole zip in Y"
    if (L.ao || !S.aoIx || !(S.aoIx.routes[L.zip] || []).length) return '';
    var bits = []; nls.forEach(function (n) { var rs = lines.filter(function (R) { return R.ao && R.inMain && R.zip === L.zip && asgHas(D, R.key, n.id); });
      if (rs.length) { var names = {}; rs.forEach(function (R) { names[R.ao.name] = 1; }); bits.push(rs.length + (rs.length === 1 ? ' route' : ' routes') + ' from ' + Object.keys(names).join(', ') + ' replace the whole zip in ' + (n.name || 'Unnamed')); } });
    return bits.length ? '<div class="qpr-aonote">' + esc(L.t + ' ' + L.zip) + ': ' + esc(bits.join('; ')) + '</div>' : '';
  }
  function nlChip(k, n, saved, T, G) {                                                               // v1.0.32: a newsletter in List view
    var sn = saved.newsletters.filter(function (x) { return x.id === n.id; })[0], ch = !sn || sn.name !== n.name, o = T.by[n.id], z = Object.keys(o.zips).length;
    var ctl = S.nlEdit === k + '|' + n.id
      ? '<textarea class="qpr-nlname qpr-nlta' + (ch ? ' set' : '') + '" rows="2" maxlength="120" data-sc="' + esc(k) + '" data-nl="' + esc(n.id) + '" aria-label="Newsletter name">' + esc(n.name) + '</textarea>'
      : '<button type="button" class="qpr-nlhead' + (ch ? ' set' : '') + '" data-sc="' + esc(k) + '" data-nlpick="' + esc(n.id) + '" aria-label="Newsletter ' + esc(n.name) + ': change or remove"><span class="t">' + esc(n.name || 'Unnamed') + '</span><i class="car"></i></button>';
    return '<div class="qpr-nlchip">' + ctl + '<div class="qpr-nlct"><b>' + fmt(o.act) + '</b> post-hygiene · ' + z + (z === 1 ? ' zip' : ' zips') + '</div></div>';
  }
  function scListCard(k, G, lines, D, saved, T, head, dirty, vbar) {                                 // v1.0.32
    var nls = D.newsletters, byId = {}; nls.forEach(function (n) { byId[n.id] = n; });
    var chips = '<div class="qpr-nlchips">' + nls.map(function (n) { return nlChip(k, n, saved, T, G); }).join('') +
      '<div class="qpr-nlchip add"><button type="button" class="qpf-btn ghost" data-nl-add="' + esc(k) + '">+ Newsletter</button></div></div>';
    var body = lines.map(function (L) {
      var ids = asg(D, L.key), was = asg(saved, L.key), ch = !!scenById(k) && ids.slice().sort().join(',') !== was.slice().sort().join(',');   // a new scenario is all new: no per-row gold
      var pills = ids.length ? ids.map(function (x) { return '<span class="qpr-tpill">' + esc((byId[x] || {}).name || 'Unnamed') + '</span>'; }).join('') : '<span class="qpr-tpill none">Not placed</span>';
      return '<tr class="' + (L.ao ? 'qpr-aor' : '') + (ids.length > 1 ? ' qpr-shr' : '') + '"><td class="' + (L.ao ? '' : 'qpr-b') + '">' + (L.ao ? '<span class="qpr-aorl">' + (L.inMain ? '↳ Route ' : esc(L.t || 'No town') + ' · route ') + esc(L.route || '—') + '</span> <span class="qpr-aotag">' + esc(L.ao.name) + '</span>' : esc(L.t || 'No town') + aoReplNote(L, lines, D, nls)) + '</td><td>' + esc(L.zip) + (L.ao ? (L.route ? ' · ' + esc(L.route) : '') : (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : '')) + '</td><td class="n' + (L.ao ? '' : ' qpr-b') + '">' + fmt(L.act) + '</td>' +
        '<td class="qpr-asgc' + (ch ? ' ch' : '') + '"><button type="button" class="qpr-asg" data-sc="' + esc(k) + '" data-asg="' + esc(L.key) + '" aria-label="Print titles for ' + esc(L.t) + '">' + pills + '<i class="car"></i></button></td></tr>';
    }).join('');
    return '<div class="qpr-scc op' + (dirty ? ' dirty' : '') + '" id="qpr-scc-' + esc(k) + '">' + head + vbar + chips +
      '<div class="qpr-scwrap"><table class="qpr-sct qpr-sclist"><thead><tr><th class="qpr-sct-town">Town</th><th class="qpr-sct-zip">Zip · routes</th><th class="n qpr-sct-av">Post-hygiene</th><th class="qpr-sct-asg">Print titles</th></tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="qpr-scnone">' + (T.none.lines ? '<b>' + T.none.lines + '</b> ' + (T.none.lines === 1 ? 'line is' : 'lines are') + ' in no newsletter: ' + fmt(T.none.act) + ' post-hygiene.' : 'Every line is in a newsletter.') + ' Footprint total ' + fmt(G.actual) + ' post-hygiene.</div></div>';
  }
  function openAsgMenu(btn) {                                                                         // v1.0.32: tick a line's newsletters
    var td = btn.closest('td'), old = td.querySelector('.qpr-nlmenu'); closeNlMenus(); if (old) return;
    var k = btn.getAttribute('data-sc'), key = btn.getAttribute('data-asg'), w = scWork(k); if (!w) return;
    var m = document.createElement('div'); m.className = 'qpr-menu qpr-nlmenu qpr-asgmenu';
    m.innerHTML = '<div class="qpr-nlmh">In these newsletters</div>' + w.data.newsletters.map(function (n) { var on = asgHas(w.data, key, n.id);
      return '<button type="button" class="qpr-asgt' + (on ? ' on' : '') + '" data-asgt="' + esc(n.id) + '"><i></i>' + esc(n.name || 'Unnamed') + '</button>'; }).join('') +
      (w.data.newsletters.length ? '' : '<div class="qpr-nlmh">No newsletters yet: use + Newsletter.</div>') +
      '<div class="qpr-nlsep"></div><button type="button" data-asgclr>Not placed</button>';
    m.setAttribute('data-sc', k); m.setAttribute('data-key', key); td.appendChild(m);
  }
  // ── import coverage (v1.0.32) ────────────────────────────
  var IMP_MODEL = 'claude-sonnet-4-6';                                                                // HC-P-QPR2-x
  var IMP_SYSTEM = 'You read a print publisher\'s coverage material (web page text, pasted text, or pictures of a coverage page or map) and place zip lines under the print titles (magazines) that cover them. Answer with JSON only, no other words.';
  function impPrompt(lines, src, nimg) {
    return 'FOOTPRINT LINES (index | town | zip):\n' + lines.map(function (L, i) { return i + ' | ' + (L.t || '') + ' | ' + L.zip; }).join('\n') +
      '\n\nSOURCE: ' + (nimg ? nimg + (nimg === 1 ? ' picture above' : ' pictures above') + (src ? ' and the text below' : '') : 'the text below') + '.\n' + (src || '') +
      '\n\nTASK. Find every print title (magazine) the source names and the towns or areas each one covers. Use each title name exactly as the source writes it.' +
      ' Put each footprint line under EVERY title whose coverage includes the line\'s town: a town may belong to several titles; list it under each (do not choose one).' +
      ' Match town names loosely (Township, Twp, Borough, Boro, Village, upper or lower case, hyphens; a neighbourhood such as Short Hills goes with the line whose town it is part of only if that line\'s town is named that way).' +
      ' A line no title covers stays out. List every town a title covers that matches no footprint line.' +
      '\nReturn exactly: {"titles":[{"name":"...","lines":[0,4,7]}],"outside":[{"title":"...","town":"..."}],"note":"one short sentence on anything uncertain, or empty"}';
  }
  function impBand(G) {
    var I = S.imp, h = '<div class="qpr-impb' + (I.open ? ' op' : '') + '"><div class="qpr-imph"><span class="qpr-impt">Import print titles</span>' +
      '<span class="qpf-lab">From a web address, pasted words, or pictures of a coverage page. Proposes each magazine’s coverage below (matched to print titles you already have by name). Nothing is saved until Save coverage.</span>' +
      (I.open ? '' : '<button type="button" class="qpf-btn ghost" data-impopen>Import from a page or picture</button>') + '</div>';
    if (I.open) {
      h += '<div class="qpr-impf"><label class="qpr-impl" for="qpr-impurl">Web address</label><input class="qpr-in qpr-impurl' + (I.url ? ' set' : '') + '" id="qpr-impurl" value="' + esc(I.url) + '" placeholder="https://… a page listing the magazines and their towns">' +
        '<label class="qpr-impl" for="qpr-imptxt">Or paste the words</label><textarea class="qpr-gnta qpr-imptxt' + (I.text ? ' set' : '') + '" id="qpr-imptxt" rows="4" placeholder="Paste a coverage list, e.g. Inside Livingston: Livingston, Roseland, Essex Fells…">' + esc(I.text) + '</textarea>' +
        '<label class="qpr-impl">Or pictures</label><div class="qpr-impdrop" id="qpr-impdrop">' +
          (I.imgs.length ? I.imgs.map(function (im, i) { return '<span class="qpr-impimg"><img src="data:' + im.mime + ';base64,' + im.base64 + '" alt=""><button type="button" data-impx="' + i + '" title="Remove this picture">×</button></span>'; }).join('') : '') +
          '<span class="qpr-impdh">Paste a picture here (⌘V) or drop it here, or <label class="qpr-lk" for="qpr-impfile">choose a file</label><input type="file" id="qpr-impfile" accept="image/*" multiple hidden></span></div>' +
        '<div class="qpr-impact">' + (I.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i></i></span> Reading and matching towns to the footprint…</span>'
          : '<button type="button" class="qpf-btn" data-imprun>Read and propose</button><a class="qpr-lk" data-impcx>Cancel</a>') + '</div></div>';
    }
    if (I.res && !I.open) h += '<div class="qpr-impres"><b>Proposed:</b> ' + esc(I.res) + (I.note ? ' <span class="m">' + esc(I.note) + '</span>' : '') + ' <a class="qpr-lk" data-impclr>Dismiss</a></div>';
    if (I.out && I.out.length && !I.open) {
      var by = {}; I.out.forEach(function (o) { var t = String(o.title || 'Unnamed'); (by[t] = by[t] || []).push(String(o.town || '')); });
      h += '<div class="qpr-impout"><b>Not in the footprint (' + I.out.length + (I.out.length === 1 ? ' town' : ' towns') + '):</b> ' +
        Object.keys(by).map(function (t) { return '<span class="qpr-impot"><i>' + esc(t) + ':</i> ' + by[t].map(esc).join(', ') + '</span>'; }).join(' ') +
        (G ? ' <a class="qpr-lk" data-gotogroup="' + esc(G.id) + '">Add their zips in Groups</a>' : '') + '</div>';
    }
    return h + '</div>';
  }
  function impAddFiles(files) {
    Array.prototype.forEach.call(files || [], function (f) {
      if (!/^image\//.test(f.type)) return;
      var r = new FileReader(); r.onload = function () {
        var img = new Image(); img.onload = function () {
          var sc = Math.min(1, 1800 / Math.max(img.width, img.height)), c = document.createElement('canvas');   // HC-P-QPR2-x
          c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          S.imp.imgs.push({ mime: 'image/jpeg', base64: c.toDataURL('image/jpeg', 0.88).split(',')[1] }); paintView();
        }; img.src = r.result;
      }; r.readAsDataURL(f);
    });
  }
  function impRun(G) {
    var I = S.imp, url = I.url.trim(), text = I.text.trim();
    if (!url && !text && !I.imgs.length) { note('Give a web address, paste the words, or add a picture first.', true); return; }
    if (!aiProxyReady()) return;
    var lines = G ? scenLines(G) : [], srcName = url ? (function () { try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return 'web page'; } })() : (I.imgs.length ? (I.imgs.length === 1 ? 'picture' : I.imgs.length + ' pictures') : 'pasted words');
    I.busy = true; paintView();
    (url ? call('/vl/fetch-page', { url: url }) : Promise.resolve(null)).then(function (page) {
      var content = I.imgs.map(function (im) { return { type: 'image', source: { type: 'base64', media_type: im.mime, data: im.base64 } }; });
      var src = (page ? '<page url="' + page.url + '" title="' + String(page.title || '').replace(/"/g, "'") + '">\n' + page.text + '\n</page>\n' : '') + (text ? '<pasted>\n' + text.slice(0, 30000) + '\n</pasted>\n' : '');
      content.push({ type: 'text', text: impPrompt(lines, src, I.imgs.length) });
      return fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: A('aiModel'), max_tokens: 8000, system: IMP_SYSTEM, messages: [{ role: 'user', content: content }] }) })
        .then(function (res) { return res.text().then(function (t) {
          var data; try { data = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer in JSON (HTTP ' + res.status + ')'); }
          if (!res.ok) throw new Error((data && data.error && (data.error.message || data.error)) || ('the AI answered HTTP ' + res.status));
          var raw = ((data.content || []).filter(function (b) { return b.type === 'text'; })[0] || {}).text || '', a = raw.indexOf('{'), b = raw.lastIndexOf('}');
          if (a < 0 || b < a) throw new Error('the AI gave no list of titles');
          var j; try { j = JSON.parse(raw.slice(a, b + 1)); } catch (e) { throw new Error('the AI\'s list could not be read' + (data.stop_reason === 'max_tokens' ? ' (it ran out of room: try fewer titles at a time)' : '')); }
          return j;
        }); });
    }).then(function (j) {
      var seen = {}, titles = (Array.isArray(j.titles) ? j.titles : []).filter(function (t) { var n = String(t && t.name || '').trim(); if (!n || seen[n.toLowerCase()]) return false; seen[n.toLowerCase()] = 1; return true; });
      if (!titles.length) throw new Error('no print titles were found in what you gave');
      var P = pubById(S.openPub), C = covWork(P), lo = function (x) { return String(x || '').toLowerCase().replace(/\s+/g, ' ').trim(); }, nNew = 0, nMatch = 0;   // v1.0.34: into coverage
      titles.forEach(function (t) {
        var nm = String(t.name).trim().slice(0, 120), hit = titleMatch(nm, covList(P)), tid;
        if (hit) { tid = hit.id; nMatch++; } else { tid = 'new' + (++S.scSeq); C.newT.push({ id: tid, name: nm }); nNew++; }
        C.map[tid] = (Array.isArray(t.lines) ? t.lines : []).map(function (i) { var L = lines[+i]; return L && L.key; }).filter(Boolean);
      });
      var covered = {}, multi = {}; Object.keys(C.map).forEach(function (tid) { (C.map[tid] || []).forEach(function (k) { if (covered[k]) multi[k] = 1; covered[k] = 1; }); });
      var T = { none: { lines: lines.filter(function (L) { return !covered[L.key]; }).length }, shared: { lines: Object.keys(multi).length } };
      I.open = false; I.imgs = []; I.url = ''; I.text = ''; I.out = Array.isArray(j.outside) ? j.outside.slice(0, 200) : []; I.note = String(j.note || '').slice(0, 300);
      I.res = titles.length + (titles.length === 1 ? ' print title' : ' print titles') + ' (' + nMatch + ' you had, ' + nNew + ' new), ' + (lines.length - T.none.lines) + ' of ' + lines.length + ' lines covered' + (T.shared.lines ? ', ' + T.shared.lines + ' shared' : '') + '. Check the coverage below, then Save coverage.';
      note('Proposed coverage from ' + esc(srcName) + '. It is not saved yet.');
    }).catch(function (e) { note('Nothing was proposed: ' + esc((e && e.message) || e) + '.', true); })
      .then(function () { I.busy = false; paintView(); });
  }

  // ── v1.0.34: footprint lines and print coverage ─────────
  // v1.0.52: build the footprint from the print titles' towns
  function fbNorm(t) { return String(t || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(township|twp|borough|boro|city of|village of|town of)\b/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function fbTownsOf(P, T, given) { var x = (((P.profile || {}).titleIntel) || {})[T.id] || {}, site = siteTitle(P, T), raw = given != null ? given : (x.towns || (site && site.towns && site.towns.join(', ')) || ''), out = [], seen = {};
    raw.replace(/\(([^)]*)\)/g, function (m, inner) { raw += ',' + inner; return ''; });
    raw.replace(/\([^)]*\)/g, '').split(/[,;\n\/]| and /).forEach(function (t) { t = t.trim(); var k = fbNorm(t); if (k && !seen[k]) { seen[k] = 1; out.push(t); } }); return out; }
  function covFromSite(P, pf) {                                                                       // v1.0.55
    var G = fpGroup(P); if (!G) { note('Choose a footprint first (Footprint tab).', true); return; }
    var rows = (G.picks || []).map(function (p) { return [p.z, p.t || '', p.r || '', p.a]; });
    var site = pf.titles.map(function (x) { return { name: x.name, towns: x.towns || [] }; }), used = {};
    var townsOf = function (T) { var m = titleMatch(T.name, site); if (!m) return ''; used[m.name] = 1; return (m.towns || []).join(', '); };
    var plan = fbPlan(P, rows, townsOf);
    return fbLookup(P, plan).then(function () {
      var C = covWork(P), added = 0, tent = [], miss = [], none = [];
      plan.titles.forEach(function (x) {
        var have = {}; (C.map[x.T.id] || []).forEach(function (k) { have[k] = 1; });
        x.found.forEach(function (e) { if (e.how === 'lookup') tent.push(e.t + ' (' + x.T.name + ')'); e.rows.forEach(function (r) { var k = r[0] + '|' + (r[1] || ''); if (!have[k]) { have[k] = 1; added++; } }); });
        if (!x.found.length && !x.missing.length) none.push(x.T.name);
        x.missing.forEach(function (t) { miss.push(t + ' (' + x.T.name + ')'); });
        C.map[x.T.id] = Object.keys(have);
      });
      var extra = site.filter(function (x) { return !used[x.name]; }).map(function (x) { return x.name; });
      note('From the website: <b>' + added + '</b> ' + (added === 1 ? 'line' : 'lines') + ' ticked. Check them, then Save coverage.' +
        (tent.length ? ' Matched by a zip lookup, check these: ' + esc(tent.join(', ')) + '.' : '') +
        (miss.length ? ' Not in the footprint: ' + esc(miss.join(', ')) + '.' : '') +
        (none.length ? ' The site gives no towns for ' + esc(none.join(', ')) + '.' : '') +
        (extra.length ? ' The site also lists ' + esc(extra.join(', ')) + ' (not a print title here; + Add print title to add it).' : ''));
      S.covMine = ''; paintView();
    });
  }
  function fbLists() { return S.lists.filter(function (L) { return L.complete !== false; }).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }); }
  function fbPlan(P, rows, townsFn) {                                                                         // v1.0.53: entries with rows; picks are built at Make
    var idx = {}, byZip = {}; rows.forEach(function (r) { var k = fbNorm(townShown(r)); if (k) (idx[k] = idx[k] || []).push(r); (byZip[r[0]] = byZip[r[0]] || []).push(r); });
    return { byZip: byZip, titles: P.titles.map(function (T) {
      var found = [], missing = [];
      fbTownsOf(P, T, townsFn ? townsFn(T) : null).forEach(function (t) {
        var zm = t.match(/^\s*(\d{5})\s*$/), rs = zm ? byZip[zm[1]] : idx[fbNorm(t)];
        if (rs) found.push({ t: t, rows: rs, how: zm ? 'zip' : 'name', on: true }); else missing.push(t);
      });
      return { T: T, found: found, missing: missing };
    }) };
  }
  function fbZipsOf(e) { var z = {}; e.rows.forEach(function (r) { z[r[0]] = 1; }); return Object.keys(z).sort(); }
  function fbBuild(plan) {
    var picks = {}; plan.titles.forEach(function (x) { var keys = {};
      x.found.forEach(function (e) { if (!e.on) return; e.rows.forEach(function (r) { var tn = townShown(r) || e.t; picks[rtKey(r)] = { z: r[0], t: tn, r: r[2] || '', a: r[3] }; keys[r[0] + '|' + tn] = 1; }); });
      x.keys = Object.keys(keys); });
    return Object.keys(picks).map(function (k) { return picks[k]; });
  }
  function fbLookup(P, plan) {                                                                       // v1.0.53: the AI names each missing town's zips
    var miss = {}; plan.titles.forEach(function (x) { x.missing.forEach(function (t) { miss[t] = 1; }); });
    var towns = Object.keys(miss); if (!towns.length) return Promise.resolve();
    var QC = window.QUILL_CONFIG || {}, TC = window.TA_CONFIG || {}; if (!TC.anthropicProxy && !QC.anthropicProxy) return Promise.resolve();
    aiProxyReady();
    var addr = String((P.profile && (P.profile.address || (P.profile.pub || {}).address)) || ''), st = (addr.match(/\b([A-Z]{2})\s+\d{5}/) || [])[1] || '';
    var prompt = 'ZIP LOOKUP. For each US town below' + (st ? ' (state ' + st + ' unless it says otherwise)' : '') + ', give the 5-digit USPS zip codes that deliver mail to it. Answer with JSON only: {"towns":{"<town exactly as given>":["07481"]}}. Give [] when you do not know.\n\n' + towns.join('\n');
    return fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: A('aiModel'), max_tokens: 2000, system: 'You know US zip codes and answer with JSON only.', messages: [{ role: 'user', content: prompt }] }) })
      .then(function (res) { return res.json(); }).then(function (d) {
        var txt = ((d && d.content) || []).map(function (c) { return c.text || ''; }).join(''), m = txt.match(/\{[\s\S]*\}/), j = m ? JSON.parse(m[0]) : {}, Z = j.towns || {};
        plan.titles.forEach(function (x) { x.missing = x.missing.filter(function (t) {
          var rs = []; (Z[t] || []).forEach(function (z) { (plan.byZip[String(z).trim()] || []).forEach(function (r) { rs.push(r); }); });
          if (!rs.length) return true; x.found.push({ t: t, rows: rs, how: 'lookup', on: true }); return false; }); });
      }).catch(function (e) { note('The zip lookup did not answer (' + esc((e && e.message) || e) + '); name matches are shown.', true); });
  }
  function fbCard(P) {
    if (!P.titles.length) return '<div class="qpr-ovcard"><div class="qpr-povh"><span>Build footprint from print titles</span></div><div class="qpr-povs">Add the print titles and their towns first (Print titles tab, or Fill from website).</div></div>';
    var L = fbLists(); if (!L.length) return '<div class="qpr-ovcard"><div class="qpr-povh"><span>Build footprint from print titles</span></div><div class="qpr-povs">Upload a vendor list first (Library, Vendor lists).</div></div>';
    var B = S.fb && S.fb.pid === P.id ? S.fb : (S.fb = { pid: P.id, list: L[0].id, plan: null, busy: false });
    var opts = L.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === B.list ? ' selected' : '') + '>' + esc(x.vendor + ' · ' + x.audience + ' · ' + day(x.date)) + '</option>'; }).join('');
    var h = '<div class="qpr-ovcard qpr-fb"><div class="qpr-povh"><span>Build footprint from print titles</span></div>' +
      '<div class="qpr-fbr"><span class="qpf-lab">Vendor list</span><select class="qpr-sel" id="qpr-fblist">' + opts + '</select>' +
      '<button type="button" class="qpf-btn" data-fb-match' + (B.busy ? ' disabled' : '') + '>' + (B.busy ? 'Matching…' : (B.plan ? 'Match again' : 'Match towns')) + '</button></div>';
    if (B.plan) {
      var picks = fbBuild(B.plan), nz = {}; picks.forEach(function (p) { nz[p.z] = 1; });
      h += '<table class="qpr-sct qpr-sclist"><thead><tr><th>Print title</th><th class="n">Towns found</th><th>Found (zips)</th><th>Not in this list</th></tr></thead><tbody>' +
        B.plan.titles.map(function (x) { return '<tr><td class="qpr-b">' + esc(x.T.name) + '</td><td class="n">' + x.found.length + '</td><td>' + (x.found.length ? x.found.map(function (f, fi) { var zz = esc(fbZipsOf(f).join(', '));
          return f.how === 'lookup' ? '<label class="qpr-fbt"><input type="checkbox" data-fb-tent="' + esc(x.T.id) + '|' + fi + '"' + (f.on ? ' checked' : '') + '> ' + esc(f.t) + ' <span class="m">' + zz + ' · by zip lookup, check</span></label>'
            : f.how === 'zip' ? esc(townShown(f.rows[0]) || 'No town') + ' <span class="m">' + zz + ' · by zip</span>'
            : esc(f.t) + ' <span class="m">' + zz + '</span>'; }).join('; ') : '<span class="m">none — no towns typed for this title</span>') + '</td><td>' + (x.missing.length ? '<span class="qpr-bad">' + esc(x.missing.join(', ')) + '</span>' : '<span class="m">—</span>') + '</td></tr>'; }).join('') +
        '</tbody></table><div class="qpr-fbr"><span class="qpf-lab"><b>' + Object.keys(nz).length + '</b> zips · ' + picks.length + ' lines. Amber towns were matched by a zip lookup: untick any that are wrong. Towns not in the list are left out.</span><span class="sp"></span>' +
        (picks.length ? '<button type="button" class="qpf-btn" data-fb-make' + (B.busy ? ' disabled' : '') + '>Make footprint and assign coverage</button>' : '') + '<a class="qpr-lk" data-fb-cx>Cancel</a></div>';
    }
    return h + '</div>';
  }
  function fbClick(t) {
    var P = pubById(S.openPub);
    if (t.closest('[data-fbgo]')) { S.openPub = t.closest('[data-fbgo]').getAttribute('data-fbgo'); S.pTab = 'fp'; S.menu = ''; paintView(); return true; }
    if (!P) return false;
    if (t.closest('[data-fb-cx]')) { S.fb = null; paintView(); return true; }
    if (t.closest('[data-fb-match]')) { var B = S.fb; B.list = $('qpr-fblist').value; B.busy = true; paintView();
      loadRows(B.list).then(function (rows) { B.plan = fbPlan(P, rows); return fbLookup(P, B.plan); }, function (e) { note('The list could not be read: ' + esc((e && e.message) || e), true); }).then(function () { B.busy = false; paintView(); });
      return true; }
    var ft = t.closest('[data-fb-tent]'); if (ft && S.fb && S.fb.plan) { var q = ft.getAttribute('data-fb-tent').split('|'), xt = S.fb.plan.titles.filter(function (x) { return x.T.id === q[0]; })[0];   // v1.0.53
      if (xt && xt.found[+q[1]]) { xt.found[+q[1]].on = ft.checked; paintView(); } return true; }
    if (t.closest('[data-fb-make]')) { var B2 = S.fb; if (!B2 || !B2.plan) return true; B2.busy = true; paintView();
      var gName = P.name + ' footprint', picks = fbBuild(B2.plan).sort(function (a, b) { return (a.t + a.z + a.r).localeCompare(b.t + b.z + b.r); });
      call('/vl/groups', { name: gName, listId: B2.list, picks: picks }).then(function (j) { S.groups.unshift(j.group);
        return call('/vl/prospects/publishers/' + P.id + '/footprint', { groupId: j.group.id }); })
      .then(function (j) { P.footprintId = j.publisher.footprintId;
        var items = B2.plan.titles.map(function (x) { return { titleId: x.T.id, keys: x.keys }; });
        return call('/vl/prospects/publishers/' + P.id + '/coverage', { items: items }); })
      .then(function (k) { P.titles = k.titles; var G = fpGroup(P), miss = []; B2.plan.titles.forEach(function (x) { miss = miss.concat(x.missing); });
        S.fb = null; S.cov = null; note('Footprint for <b>' + esc(P.name) + '</b>: ' + esc(G ? G.name : gName) + (G ? ', ' + fmt(G.actual) + ' post-hygiene' : '') + '. Coverage set for ' + items0(B2) + '.' + (miss.length ? ' Not in the list: ' + esc(miss.join(', ')) + '.' : '')); paintView(); },
        function (e) { B2.busy = false; note('Stopped: ' + esc((e && e.message) || e) + '. Anything saved before this stays.', true); paintView(); });
      return true; }
    return false;
  }
  function items0(B) { var n = B.plan.titles.filter(function (x) { return x.keys.length; }).length; return n + (n === 1 ? ' print title' : ' print titles'); }
  function aoCard(P, G) {                                                                             // v1.0.65
    var aos = aoGroups(P), mainZ = {}; (G.picks || []).forEach(function (p) { mainZ[p.z] = 1; });
    var avail = S.groups.filter(function (x) { return x.id !== G.id && (P.addOns || []).indexOf(x.id) < 0; });
    var rows = aos.map(function (A) {
      var z = {}, out = {}, rt = 0; (A.picks || []).forEach(function (p) { z[p.z] = 1; if (!mainZ[p.z]) out[p.z] = 1; if (p.r) rt++; });
      var rm = S.aoRm === A.id ? '<span class="qpr-attrm">Remove this add-on? <a class="qpr-lk qpr-danger" data-ao-rm-go="' + esc(A.id) + '">Yes</a> · <a class="qpr-lk" data-ao-rm-cx>Cancel</a></span>' : '<a class="qpr-lk qpr-danger" data-ao-rm="' + esc(A.id) + '">Remove</a>';
      return { cells: ['<b>' + esc(A.name) + '</b>', esc([A.vendor, A.audience, A.listDate ? day(A.listDate) : ''].filter(Boolean).join(' · ')), String(Object.keys(z).length), String(rt), '<b>' + fmt(A.actual) + '</b>',
        Object.keys(z).length - Object.keys(out).length + ' of ' + Object.keys(z).length + (Object.keys(out).length ? '<span class="m"> · ' + Object.keys(out).length + ' outside, count on their own</span>' : ''), rm] };
    });
    var st = S.aoStage && S.aoStage.pid === P.id ? S.aoStage.g : '';
    var add = avail.length ? '<div class="qpr-aoadd"><span class="qpf-lab">Attach a saved group as an add-on</span><select class="qpr-sel' + (st ? ' set' : '') + '" id="qpr-aosel"><option value="">Choose a group…</option>' +
      avail.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === st ? ' selected' : '') + '>' + esc(x.name + ' · ' + fmt(x.actual) + ' post-hygiene') + '</option>'; }).join('') + '</select>' +
      (st ? '<button type="button" class="qpf-btn" data-ao-attach' + (S.aoBusy ? ' disabled' : '') + '>' + (S.aoBusy ? 'Attaching…' : 'Attach') + '</button><a class="qpr-lk" data-ao-cx>Cancel</a>' : '') + '</div>' : '<div class="qpf-lab">Save a group from another list (Groups, above) to attach it as an add-on.</div>';
    return '<div class="qpr-ovcard qpr-aocard"><div class="qpr-povh"><span>Add-on footprints</span></div><div class="qpr-povs">Special lists (for example carrier-route breakouts) kept separate from the main footprint. A route in a zip of the main footprint replaces that zip\'s whole-zip line in the newsletters you tick it into; a route anywhere else counts on its own.</div>' +
      (rows.length ? ixStatic([{ label: 'Add-on' }, { label: 'List' }, { label: 'Zips', num: true }, { label: 'Routes', num: true }, { label: 'Post-hygiene', num: true }, { label: 'In main footprint' }, { label: 'Remove' }], rows, 'qpr-aoix') : '<div class="m">No add-ons yet.</div>') + add + '</div>';
  }
  function aoClick(t, P) {
    if (!P) return false;
    if (t.closest('[data-ao-cx]')) { S.aoStage = null; paintView(); return true; }
    var r = t.closest('[data-ao-rm]'); if (r) { S.aoRm = r.getAttribute('data-ao-rm'); paintView(); return true; }
    if (t.closest('[data-ao-rm-cx]')) { S.aoRm = ''; paintView(); return true; }
    var rg = t.closest('[data-ao-rm-go]'); if (rg) { var gid = rg.getAttribute('data-ao-rm-go'); S.aoRm = ''; S.aoBusy = true; paintView();
      pcall('/vl/prospects/publishers/' + P.id + '/addons', { groupId: gid, remove: true }, function (j) { P.addOns = j.publisher.addOns || []; note('Add-on removed from <b>' + esc(P.name) + '</b>. Routes from it that were ticked in scenarios no longer count.'); }).then(function () { S.aoBusy = false; paintView(); });
      return true; }
    if (t.closest('[data-ao-attach]')) { var g = S.aoStage && S.aoStage.g; if (!g) return true; S.aoBusy = true; paintView();
      pcall('/vl/prospects/publishers/' + P.id + '/addons', { groupId: g }, function (j) { P.addOns = j.publisher.addOns || []; S.aoStage = null; var A = groupById(g); note('<b>' + esc(A ? A.name : 'The group') + '</b> is now an add-on of ' + esc(P.name) + '. Its routes show under their zips in Scenarios.'); }).then(function () { S.aoBusy = false; paintView(); });
      return true; }
    return false;
  }
  function footprintLines(G) {
    var lines = scenLines(G);
    return '<div class="qpr-fptbl">' + ixStatic([{ label: 'Town' }, { label: 'Zip · routes' }, { label: 'Post-hygiene (plan)', num: true }, { label: 'Pre-hygiene', num: true }],   // v1.0.56
      lines.map(function (L) { return { cells: ['<b>' + esc(L.t || 'No town') + '</b>', esc(L.zip) + (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : ''), '<b>' + fmt(L.act) + '</b>', '<span class="m">' + preV(L.a, G.pre) + '</span>'] }; }), 'qpr-fpix') +
      '</div><div class="qpr-scnone">' + lines.length + (lines.length === 1 ? ' line' : ' lines') + ' · ' + fmt(G.actual) + ' post-hygiene. Zips are added or removed in Groups.</div>';
  }
  function covSavedMap(P) { var m = {}; P.titles.forEach(function (T) { m[T.id] = (T.coverage || []).slice(); }); return m; }
  function covWork(P) {
    if (!S.cov || S.cov.pid !== P.id) S.cov = { pid: P.id, map: covSavedMap(P), newT: [], names: {} };
    P.titles.forEach(function (T) { if (!S.cov.map[T.id]) S.cov.map[T.id] = (T.coverage || []).slice(); });
    return S.cov;
  }
  function covList(P) { var C = covWork(P); return P.titles.map(function (T) { return { id: T.id, name: C.names[T.id] || T.name, saved: T }; }).concat(C.newT.map(function (n) { return { id: n.id, name: n.name, isNew: true }; })); }
  function covDirty(P) {
    if (!S.cov || S.cov.pid !== P.id) return false;
    if (S.cov.newT.length) return true;
    return P.titles.some(function (T) { return (S.cov.map[T.id] || []).slice().sort().join(',') !== (T.coverage || []).slice().sort().join(','); });
  }
  function covHas(C, tid, key) { return (C.map[tid] || []).indexOf(key) >= 0; }
  function covToggle(C, tid, key) { var a = C.map[tid] = C.map[tid] || [], i = a.indexOf(key); if (i >= 0) a.splice(i, 1); else a.push(key); }
  function covTotals(G, keys) { var set = {}; (keys || []).forEach(function (k) { set[k] = 1; }); var o = { z: {}, a: 0, act: 0, n: 0 };
    scenLines(G).forEach(function (L) { if (set[L.key]) { o.z[L.zip] = 1; o.a += L.a; o.act += L.act; o.n++; } }); o.zips = Object.keys(o.z).length; return o; }
  function covFromSource(T) {                                                                         // keys a title had through a scenario or a group
    if (T.scenarioId) { var src = scSource(T); return src.lines ? src.lines.map(function (L) { return L.key; }) : []; }
    var G = T.groupId && groupById(T.groupId); return G ? scenLines(G).map(function (L) { return L.key; }) : [];
  }
  function vPrintTitles(P, G) {
    var C = covWork(P), list = covList(P), lines = G ? scenLines(G) : [], dirty = covDirty(P), byId = {};   // v1.0.38: G may be null
    list.forEach(function (t) { byId[t.id] = t; });
    var h = impBand(G, 'cov');
    var copyable = P.titles.filter(function (T) { return !(T.coverage || []).length && !(C.map[T.id] || []).length && covFromSource(T).length; });
    if (copyable.length) h += '<div class="qpr-covcopy"><span>' + copyable.map(function (T) { return '<b>' + esc(T.name) + '</b>'; }).join(', ') + (copyable.length === 1 ? ' has' : ' have') + ' no coverage yet but ' + (copyable.length === 1 ? 'was' : 'were') + ' linked to a scenario or group.</span><button type="button" class="qpf-btn ghost" data-covcopy>Copy their zips</button></div>';
    var shared = 0, none = 0;
    var rows = lines.map(function (L) {
      var ids = list.filter(function (t) { return covHas(C, t.id, L.key); }).map(function (t) { return t.id; });
      var was = P.titles.filter(function (T) { return (T.coverage || []).indexOf(L.key) >= 0; }).map(function (T) { return T.id; });
      var ch = ids.slice().sort().join(',') !== was.slice().sort().join(',');
      if (ids.length > 1) shared++; if (!ids.length) none++;
      var pills = ids.length ? ids.map(function (x) { return '<span class="qpr-tpill">' + esc(byId[x].name) + '</span>'; }).join('') : '<span class="qpr-tpill none">No print title</span>';
      return { cls: ids.length > 1 ? 'qpr-shr' : '', tdc: ['', '', '', 'qpr-asgc' + (ch ? ' ch' : '')], cells: ['<b>' + esc(L.t || 'No town') + '</b>', esc(L.zip) + (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : ''), '<b>' + fmt(L.act) + '</b>',
        '<button type="button" class="qpr-asg" data-covasg="' + esc(L.key) + '" aria-label="Print titles for ' + esc(L.t) + '">' + pills + '<i class="car"></i></button>'] };
    });
    var chips = list.map(function (t) {
      var tt = G ? covTotals(G, C.map[t.id]) : { act: 0, zips: 0 }, ch = t.isNew || (C.map[t.id] || []).slice().sort().join(',') !== ((t.saved && t.saved.coverage) || []).slice().sort().join(',');
      var ctl = S.tEdit === t.id
        ? '<input class="qpr-in qpr-fin qpr-covren" id="qpr-tename" value="' + esc(t.name) + '"><span class="qpr-covrenact"><button type="button" class="qpf-btn" data-covren-save="' + esc(t.id) + '">Save</button><a class="qpr-lk" data-te-cx>Cancel</a></span>'
        : '<button type="button" class="qpr-nlhead' + (ch ? ' set' : '') + '" data-covt="' + esc(t.id) + '"><span class="t">' + esc(t.name) + '</span><i class="car"></i></button>';
      var lk = {}; lines.forEach(function (L) { lk[L.key] = 1; }); var gone = (C.map[t.id] || []).filter(function (k) { return !lk[k]; });   // v1.0.55
      return '<div class="qpr-nlchip">' + ctl + '<div class="qpr-nlct"><b>' + fmt(tt.act) + '</b> post-hygiene · ' + tt.zips + (tt.zips === 1 ? ' zip' : ' zips') + '</div>' +
        (G && gone.length ? '<div class="qpr-nlct qpr-bad" title="' + esc(gone.map(function (k) { return k.replace('|', ' '); }).join(', ')) + '">' + gone.length + ' saved ' + (gone.length === 1 ? 'zip' : 'zips') + ' not in this footprint</div>' : '') + '</div>';
    }).join('') + '<div class="qpr-nlchip add">' + (S.covAdd ? '<input class="qpr-in qpr-covren" id="qpr-covnew" placeholder="Print title name"><span class="qpr-covrenact"><button type="button" class="qpf-btn" data-covadd-go>Add</button><a class="qpr-lk" data-covadd-cx>Cancel</a></span>'
      : '<button type="button" class="qpf-btn ghost" data-covadd>+ Add print title</button>') + '</div>';
    // v1.0.57: one row per print title, towns as pills
    var lineBy = {}, holders = {}; lines.forEach(function (L) { lineBy[L.key] = L; holders[L.key] = list.filter(function (t) { return covHas(C, t.id, L.key); }).length; });
    var pillOf = function (L, tid) { return '<span class="qpr-tpill qpr-lpill' + (holders[L.key] > 1 ? ' shr' : '') + '" title="' + esc(fmt(L.act)) + ' post-hygiene' + (L.r ? ' · ' + L.r + (L.r === 1 ? ' route' : ' routes') : '') + '">' + esc((L.t || 'No town') + ' ' + L.zip) +
      (tid ? '<button type="button" class="x" data-covrm="' + esc(tid + '|' + L.key) + '" aria-label="Take ' + esc(L.t) + ' off">×</button>' : '') + '</span>'; };
    var actOf = {}; list.forEach(function (t) { actOf[t.id] = G ? covTotals(G, C.map[t.id]).act : 0; });   // largest avails first (Jeff, 22 Dec)
    var ord = list.slice().sort(function (a, b) { return actOf[b.id] - actOf[a.id] || a.name.localeCompare(b.name); });
    var trows = ord.map(function (t) {
      var keys = (C.map[t.id] || []).filter(function (k) { return lineBy[k]; }).sort(function (a, b) { return (lineBy[a].t + lineBy[a].zip).localeCompare(lineBy[b].t + lineBy[b].zip); });
      var tt = G ? covTotals(G, C.map[t.id]) : { act: 0, zips: 0 }, ch = t.isNew || (C.map[t.id] || []).slice().sort().join(',') !== ((t.saved && t.saved.coverage) || []).slice().sort().join(',');
      var gone = (C.map[t.id] || []).filter(function (k) { return !lineBy[k]; });
      var nameCell = S.tEdit === t.id
        ? '<input class="qpr-in qpr-fin qpr-covren" id="qpr-tename" value="' + esc(t.name) + '"><span class="qpr-covrenact"><button type="button" class="qpf-btn" data-covren-save="' + esc(t.id) + '">Save</button><a class="qpr-lk" data-te-cx>Cancel</a></span>'
        : '<button type="button" class="qpr-tname" data-covt="' + esc(t.id) + '"><b>' + esc(t.name) + '</b><i class="car"></i></button>' + (G && gone.length ? '<div class="qpr-bad qpr-gone" title="' + esc(gone.map(function (k) { return k.replace('|', ' '); }).join(', ')) + '">' + gone.length + ' saved ' + (gone.length === 1 ? 'zip' : 'zips') + ' not in this footprint</div>' : '');
      return { tdc: ['qpr-tcell', '', '', 'qpr-asgc' + (ch ? ' ch' : '')], cells: [nameCell, String(tt.zips), '<b>' + fmt(tt.act) + '</b>',
        '<div class="qpr-pills">' + keys.map(function (k) { return pillOf(lineBy[k], t.id); }).join('') + (G ? '<button type="button" class="qpr-addl" data-covaddl="' + esc(t.id) + '">+ Add</button>' : '') + '</div>'] };
    });
    var free = lines.filter(function (L) { return !holders[L.key]; });
    if (G && free.length) trows.push({ cls: 'qpr-freer', tdc: ['qpr-tcell', '', '', 'qpr-asgc'], cells: ['<span class="m">In no print title</span>', String(free.length), '<b>' + fmt(free.reduce(function (a, L) { return a + L.act; }, 0)) + '</b>',
      '<div class="qpr-pills">' + free.map(function (L) { return '<button type="button" class="qpr-tpill qpr-lpill none" data-covasg="' + esc(L.key) + '">' + esc((L.t || 'No town') + ' ' + L.zip) + '</button>'; }).join('') + '</div>'] });
    var tiC = (P.profile && P.profile.titleIntel) || {};
    var chart = G && list.length ? covChart(ord.map(function (t) { return { name: t.name, v: actOf[t.id], c: circNum((tiC[t.id] || {}).circulation) }; })) : '';
    var addT = '<div class="qpr-covaddt">' + (S.covAdd ? '<input class="qpr-in qpr-covren" id="qpr-covnew" placeholder="Print title name"><span class="qpr-covrenact"><button type="button" class="qpf-btn" data-covadd-go>Add</button><a class="qpr-lk" data-covadd-cx>Cancel</a></span>'
      : '<button type="button" class="qpf-btn ghost" data-covadd>+ Add print title</button>') + '</div>';
    h += '<div class="qpr-scc op' + (dirty ? ' dirty' : '') + '"><div class="qpr-covh"><span class="qpr-covht">Print coverage</span><span class="qpf-lab">Which footprint zips each of ' + esc(P.name) + '’s print magazines covers today. A zip can be in several (amber); settle those by routes later.</span>' +
      (G && P.website ? '<span class="sp"></span><button type="button" class="qpf-btn ghost" data-covmine' + (S.covMine ? ' disabled' : '') + '>' + (S.covMine ? esc(S.covMine) : 'Assign from the website') + '</button>' : '') +   // v1.0.55
      '</div>' +

      (shared ? '<div class="qpr-scvbar"><span class="qpr-shnote"><i></i>' + shared + (shared === 1 ? ' line is' : ' lines are') + ' covered by more than one print title.</span></div>' : '') +
      chart + (G ? ixStatic([{ label: 'Print title' }, { label: 'Zips', num: true }, { label: 'Post-hygiene', num: true }, { label: 'Towns (town and zip)' }], trows, 'qpr-covix') + addT +
      '<div class="qpr-scnone">' + (none ? '<b>' + none + '</b> ' + (none === 1 ? 'line is' : 'lines are') + ' in no print title. ' : 'Every line is in a print title. ') + 'Footprint total ' + fmt(G.actual) + ' post-hygiene.</div>'
        : ixStatic([{ label: 'Print title' }], list.map(function (t) { return { cells: ['<b>' + esc(t.name) + '</b>'] }; }), 'qpr-covix') + addT + '<div class="qpr-scnone">Choose a footprint (Footprint tab) to tick which zips each print title covers.</div>') + '</div>' +
      (dirty && window.IxSaveRail ? window.IxSaveRail.html({ key: 'cov', attr: 'data-crail', note: 'Save keeps the print titles and the zips each covers.',   // v1.0.39: the gold rail, only while changed
        cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save coverage', act: 'save' } }) : '');
    return h;
  }
  function circNum(v) {                                                                               // v1.0.59: "32,000", "32K", "about 12,500 copies" -> number, or null
    var m = String(v == null ? '' : v).replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([kK])?/); if (!m) return null; var n = parseFloat(m[1]) * (m[2] ? 1000 : 1); return n > 0 ? Math.round(n) : null; }
  function covWrap(name, max) {                                                                      // v1.0.58: two centred lines, … past that
    var w = String(name).split(/\s+/), l1 = '', l2 = '', i = 0;
    while (i < w.length && (l1 + (l1 ? ' ' : '') + w[i]).length <= max) { l1 += (l1 ? ' ' : '') + w[i]; i++; }
    if (!l1) { l1 = w[0].slice(0, max - 1) + '…'; i = 1; }
    while (i < w.length && (l2 + (l2 ? ' ' : '') + w[i]).length <= max) { l2 += (l2 ? ' ' : '') + w[i]; i++; }
    if (i < w.length) l2 = (l2 ? l2 : w[i]).slice(0, max - 1).replace(/\s+$/, '') + '…';
    return [l1, l2];
  }
  function covChart(bars) {                                                                          // v1.0.60: titles down the left, bars across
    var refs = [5000, 8000, 10000], max = Math.max.apply(null, bars.map(function (b) { return Math.max(b.v, b.c || 0); }).concat([11000])) * 1.1;
    var labW = 240, padR = 56, W = 1040, plotW = W - labW - padR, top = 34, rowH = 40, bh = 14, H = top + rowH * bars.length + 24;
    var x = function (v) { return labW + v / max * plotW; };
    var k = function (v) { return v >= 1000 ? (Math.round(v / 100) / 10).toString().replace(/\.0$/, '') + 'K' : String(v); };
    var step = max > 60000 ? 20000 : max > 30000 ? 10000 : 5000, g = '', bot = top + rowH * bars.length;
    for (var tv = 0; tv <= max; tv += step) { if (refs.indexOf(tv) < 0) g += '<line x1="' + x(tv) + '" x2="' + x(tv) + '" y1="' + top + '" y2="' + bot + '" class="gl"/>'; g += '<text x="' + x(tv) + '" y="' + (bot + 16) + '" class="xa">' + k(tv) + '</text>'; }
    bars.forEach(function (b, i) { if (i % 2) g += '<rect x="0" y="' + (top + i * rowH) + '" width="' + W + '" height="' + rowH + '" class="zb"/>'; });
    refs.forEach(function (v) { g += '<line x1="' + x(v) + '" x2="' + x(v) + '" y1="' + (top - 8) + '" y2="' + bot + '" class="rl r' + v + '"/><text x="' + x(v) + '" y="' + (top - 14) + '" class="rlt">' + k(v) + '</text>'; });
    bars.forEach(function (b, i) {
      var y0 = top + i * rowH + (rowH - bh * 2 - 3) / 2, yc = y0, ye = y0 + bh + 3, L = covWrap(b.name, 30);
      g += '<text x="' + (labW - 12) + '" y="' + (top + i * rowH + rowH / 2 + (L[1] ? -2 : 4)) + '" class="yl"><tspan x="' + (labW - 12) + '">' + esc(L[0]) + '</tspan>' + (L[1] ? '<tspan x="' + (labW - 12) + '" dy="13">' + esc(L[1]) + '</tspan>' : '') + '<title>' + esc(b.name) + '</title></text>';
      if (b.c) g += '<rect x="' + labW + '" y="' + yc + '" width="' + (x(b.c) - labW) + '" height="' + bh + '" class="bar bc"><title>' + esc(b.name) + ' print circulation: ' + fmt(b.c) + '</title></rect><text x="' + (x(b.c) + 6) + '" y="' + (yc + bh - 3) + '" class="bv">' + k(b.c) + '</text>';
      else g += '<text x="' + (labW + 6) + '" y="' + (yc + bh - 3) + '" class="bn">circ. unknown</text>';
      g += '<rect x="' + labW + '" y="' + ye + '" width="' + Math.max(0, x(b.v) - labW) + '" height="' + bh + '" class="bar be"><title>' + esc(b.name) + ' post-hygiene emails: ' + fmt(b.v) + '</title></rect><text x="' + (x(b.v) + 6) + '" y="' + (ye + bh - 3) + '" class="bv">' + (b.v >= 1000 ? k(b.v) : fmt(b.v)) + '</text>';
    });
    g += '<line x1="' + labW + '" x2="' + labW + '" y1="' + top + '" y2="' + bot + '" class="ax"/>';
    return '<div class="qpr-covchart"><div class="qpr-covcht">Print circulation vs email avails per print title<span class="lg"><i class="sw bc"></i>Print circulation<i class="sw be"></i>Post-hygiene email avails</span><span>Largest email avails first · dashed lines at 5K, 8K and 10K</span></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="img" aria-label="Print circulation and email avails per print title">' + g + '</svg></div>';
  }
  function openCovMenu(btn, kind) {                                                                   // kind 'asg' (a line) or 't' (a title)
    var box = btn.closest('td') || btn.closest('.qpr-nlchip'), old = box.querySelector('.qpr-nlmenu'); closeNlMenus(); if (old) return;
    var P = pubById(S.openPub); if (!P) return; var C = covWork(P), m = document.createElement('div');
    if (kind === 'addl') {                                                                             // v1.0.57: tick lines for one title
      var at = btn.getAttribute('data-covaddl'), G0 = fpGroup(P), ls = G0 ? scenLines(G0) : [], who = function (k) { return covList(P).filter(function (x) { return x.id !== at && covHas(C, x.id, k); }).map(function (x) { return x.name; }); };
      ls.sort(function (a, b) { var wa = who(a.key).length ? 1 : 0, wb = who(b.key).length ? 1 : 0; return wa - wb || (a.t + a.zip).localeCompare(b.t + b.zip); });
      m.className = 'qpr-menu qpr-nlmenu qpr-asgmenu qpr-addmenu'; m.setAttribute('data-tid', at);
      m.innerHTML = '<div class="qpr-nlmh">Towns for ' + esc((covList(P).filter(function (x) { return x.id === at; })[0] || {}).name || '') + '</div>' + ls.map(function (L) { var on = covHas(C, at, L.key), w = who(L.key);
        return '<button type="button" class="qpr-asgt' + (on ? ' on' : '') + '" data-covpick="' + esc(L.key) + '"><i></i>' + esc((L.t || 'No town') + ' ' + L.zip) + (w.length ? ' <span class="m">· ' + esc(w.join(', ')) + '</span>' : '') + '</button>'; }).join('');
    } else if (kind === 'asg') {
      var key = btn.getAttribute('data-covasg'); m.className = 'qpr-menu qpr-nlmenu qpr-asgmenu'; m.setAttribute('data-key', key);
      m.innerHTML = '<div class="qpr-nlmh">Covered by</div>' + covList(P).map(function (t) { var on = covHas(C, t.id, key);
        return '<button type="button" class="qpr-asgt' + (on ? ' on' : '') + '" data-covtick="' + esc(t.id) + '"><i></i>' + esc(t.name) + '</button>'; }).join('') +
        (covList(P).length ? '' : '<div class="qpr-nlmh">No print titles yet: use + Add print title.</div>');
    } else {
      var tid = btn.getAttribute('data-covt'); m.className = 'qpr-menu qpr-nlmenu'; m.setAttribute('data-tid', tid);
      m.innerHTML = '<button type="button" data-covren="' + esc(tid) + '">Rename print title</button><button type="button" data-covclear="' + esc(tid) + '">Clear its zips</button><button type="button" class="qpr-danger" data-covdel="' + esc(tid) + '">Remove print title</button>';
    }
    box.appendChild(m);
  }
  function covClick(t) {
    var P = pubById(S.openPub); if (!P) return false;
    if (t.closest('[data-covmine]')) { if (!S.covMine) mineRun(P, { cov: true }); return true; }      // v1.0.55
    var cad = t.closest('[data-covaddl]'); if (cad) { openCovMenu(cad, 'addl'); return true; }          // v1.0.57
    var cpk = t.closest('[data-covpick]'); if (cpk) { var tidp = cpk.closest('.qpr-nlmenu').getAttribute('data-tid'); covToggle(covWork(P), tidp, cpk.getAttribute('data-covpick')); paintView();
      var nb2 = S.el.querySelector('[data-covaddl="' + tidp.replace(/"/g, '\\"') + '"]'); if (nb2) openCovMenu(nb2, 'addl'); return true; }
    var crm = t.closest('[data-covrm]'); if (crm) { var q = crm.getAttribute('data-covrm'), ix = q.indexOf('|'); covToggle(covWork(P), q.slice(0, ix), q.slice(ix + 1)); paintView(); return true; }
    var ca = t.closest('[data-covasg]'); if (ca) { openCovMenu(ca, 'asg'); return true; }
    var ct = t.closest('[data-covt]'); if (ct) { openCovMenu(ct, 't'); return true; }
    var tk = t.closest('[data-covtick]'); if (tk) {
      var key = tk.closest('.qpr-nlmenu').getAttribute('data-key'); covToggle(covWork(P), tk.getAttribute('data-covtick'), key); paintView();
      var nb = S.el.querySelector('[data-covasg="' + key.replace(/"/g, '\\"') + '"]'); if (nb) openCovMenu(nb, 'asg'); return true;
    }
    var cc = t.closest('[data-covclear]'); if (cc) { covWork(P).map[cc.getAttribute('data-covclear')] = []; closeNlMenus(); paintView(); return true; }
    var cr = t.closest('[data-covren]'); if (cr) { closeNlMenus(); S.tEdit = cr.getAttribute('data-covren'); paintView(); focusSoon('qpr-tename'); return true; }
    var crs = t.closest('[data-covren-save]'); if (crs) {
      var rid = crs.getAttribute('data-covren-save'), nm = ($('qpr-tename').value || '').trim(); if (!nm) return true;
      var C0 = covWork(P), nt = C0.newT.filter(function (x) { return x.id === rid; })[0];
      if (nt) { nt.name = nm; S.tEdit = ''; paintView(); return true; }
      pcall('/vl/prospects/titles/' + rid + '/update', { name: nm }, function (j) { titleById(rid).name = j.title.name; S.tEdit = ''; note('Renamed to <b>' + esc(j.title.name) + '</b>.'); paintView(); });
      return true;
    }
    var cd = t.closest('[data-covdel]'); if (cd) {
      var did = cd.getAttribute('data-covdel'), C1 = covWork(P);
      if (C1.newT.some(function (x) { return x.id === did; })) { C1.newT = C1.newT.filter(function (x) { return x.id !== did; }); delete C1.map[did]; closeNlMenus(); paintView(); return true; }
      if (!cd.hasAttribute('data-sure')) { cd.setAttribute('data-sure', '1'); cd.textContent = 'Click again to remove it'; return true; }
      closeNlMenus();
      pcall('/vl/prospects/titles/' + did + '/delete', {}, function () { P.titles = P.titles.filter(function (T) { return T.id !== did; }); delete C1.map[did]; note('Print title removed.'); paintView(); });
      return true;
    }
    if (t.closest('[data-covadd]')) { S.covAdd = true; paintView(); focusSoon('qpr-covnew'); return true; }
    if (t.closest('[data-covadd-cx]')) { S.covAdd = false; paintView(); return true; }
    if (t.closest('[data-covadd-go]')) {
      var nn = ($('qpr-covnew').value || '').trim(); if (!nn) { $('qpr-covnew').focus(); return true; }
      var C2 = covWork(P), nid = 'new' + (++S.scSeq); C2.newT.push({ id: nid, name: nn.slice(0, 120) }); C2.map[nid] = []; S.covAdd = false; paintView(); return true;
    }
    var cr0 = t.closest('[data-crail]'), crA = cr0 && cr0.getAttribute('data-crail');               // v1.0.39: rail buttons
    if (crA === 'cancel') { S.cov = null; note('Coverage changes put back.'); paintView(); return true; }
    if (t.closest('[data-cov-cx]')) { S.cov = null; note('Coverage changes discarded.'); paintView(); return true; }
    if (t.closest('[data-covcopy]')) {
      var C3 = covWork(P); P.titles.forEach(function (T) { if (!(T.coverage || []).length && !(C3.map[T.id] || []).length) C3.map[T.id] = covFromSource(T); });
      note('Copied. Check them, then Save coverage.'); paintView(); return true;
    }
    var sv = crA === 'save' ? cr0 : t.closest('[data-cov-save]'); if (sv) {
      var C4 = covWork(P), items = [];
      P.titles.forEach(function (T) { var k = C4.map[T.id] || []; if (k.slice().sort().join(',') !== (T.coverage || []).slice().sort().join(',')) items.push({ titleId: T.id, keys: k }); });
      C4.newT.forEach(function (n) { items.push({ name: n.name, keys: C4.map[n.id] || [] }); });
      if (!items.length) { S.cov = null; paintView(); return true; }
      sv.disabled = true; sv.textContent = 'Saving…';
      pcall('/vl/prospects/publishers/' + P.id + '/coverage', { items: items }, function (j) { P.titles = j.titles; S.cov = null; note('Coverage saved for ' + items.length + (items.length === 1 ? ' print title.' : ' print titles.')); paintView(); });
      return true;
    }
    return false;
  }

  function scenSection(G) {                                                // v1.0.16: step 2 on a prospect's page
    S.scGroup = G.id;
    var lines = scenLinesAll(G), keys = scKeys();                                                   // v1.0.65
    var html = '<div class="qpr-schd"><span class="qpr-step1t">Scenarios</span><span class="qpf-lab">' + (keys.length ? 'Ways of splitting the footprint into newsletters. Open a row to tick lines in or out.' : 'None yet. Add one to split the footprint into newsletters.') + '</span><span class="sp"></span>' +
      (keys.length > 1 ? '<a class="qpr-lk" data-sc-all="1">Open all</a><a class="qpr-lk" data-sc-all="0">Close all</a>' : '') + '</div>';
    html += keys.map(function (k, i) { return scCard(k, G, lines, i); }).join('');
    var Pp = pubById(S.openPub), withCov = Pp ? Pp.titles.filter(function (T) { return (T.coverage || []).length; }) : [];   // v1.0.34
    html += '<div class="qpr-scnew"><button type="button" class="qpf-btn ghost" data-sc-new>+ New scenario</button>' +
      (withCov.length ? '<button type="button" class="qpf-btn ghost" data-sc-fromcov>+ New scenario from print titles</button>' : '') +
      '<span class="qpf-lab">' + (withCov.length ? 'From print titles: one newsletter per print title (' + withCov.length + '), its coverage ticked. Then merge, split and rename.' : 'Adds a new scenario below. Save print coverage to start one from the print titles.') + '</span></div>';
    return html;
  }
  function scTitleNames(G) {                                                                          // v1.0.30
    var seen = {}, out = [];
    if (G) S.pubs.forEach(function (P) { if (P.footprintId === G.id) (P.titles || []).forEach(function (T) { var n = String(T.name || '').trim(); if (n && !seen[n.toLowerCase()]) { seen[n.toLowerCase()] = 1; out.push(n); } }); });
    return out.sort(function (a, b) { return a.localeCompare(b); });
  }
  function closeNlMenus(keep) { if (S.el) S.el.querySelectorAll('.qpr-nlmenu').forEach(function (m) { if (m !== keep) m.remove(); }); }
  function openNlMenu(btn) {                                                                          // v1.0.30
    var th = btn.closest('th') || btn.closest('.qpr-nlchip'), old = th.querySelector('.qpr-nlmenu'); closeNlMenus(); if (old) return;
    var k = btn.getAttribute('data-sc'), nlid = btn.getAttribute('data-nlpick'), w = scWork(k); if (!w) return;
    var s0 = scenById(k), G = groupById((s0 && s0.groupId) || w.groupId || S.scGroup), names = scTitleNames(G);
    var used = {}; w.data.newsletters.forEach(function (n) { if (n.id !== nlid) used[String(n.name).trim().toLowerCase()] = 1; });
    var m = document.createElement('div'); m.className = 'qpr-menu qpr-nlmenu';
    m.innerHTML = (names.length ? '<div class="qpr-nlmh">Print titles</div>' + names.map(function (nm) { var u = used[nm.toLowerCase()];
      return '<button type="button" data-nlset="' + esc(nm) + '"' + (u ? ' class="u"' : '') + '>' + esc(nm) + (u ? ' <i>in use</i>' : '') + '</button>'; }).join('') + '<div class="qpr-nlsep"></div>' : '') +
      '<button type="button" data-nltype="' + esc(nlid) + '" data-sc="' + esc(k) + '">Type a name</button>' +
      '<button type="button" class="qpr-danger" data-nl-x="' + esc(nlid) + '" data-sc="' + esc(k) + '">Remove this newsletter</button>';
    m.setAttribute('data-sc', k); m.setAttribute('data-nl', nlid); th.appendChild(m);
  }
  function scFocusName(k) { focusSoon('qpr-scn-' + k); }
  function scenariosClick(t) {
    var cell = t.closest('[data-cell]'); if (cell) {
      var w = scWork(cell.getAttribute('data-sc')), ck = cell.getAttribute('data-cell'), to = cell.getAttribute('data-to');
      asgToggle(w.data, ck, to);                                                                    // v1.0.32: add or remove, never move
      paintView(); return true;
    }
    var np = t.closest('[data-nlpick]'); if (np) { openNlMenu(np); return true; }                    // v1.0.30
    var sv = t.closest('[data-scview]'); if (sv) { var pv = sv.getAttribute('data-scview').split('|'); S.scView[pv[0]] = pv[1]; paintView(); return true; }   // v1.0.32
    var ab = t.closest('[data-asg]'); if (ab) { openAsgMenu(ab); return true; }
    var at = t.closest('[data-asgt]'), ac = !at && t.closest('[data-asgclr]'); if (at || ac) {
      var am = (at || ac).closest('.qpr-nlmenu'), ak = am.getAttribute('data-sc'), akey = am.getAttribute('data-key'), aw = scWork(ak); if (!aw) return true;
      if (at) asgToggle(aw.data, akey, at.getAttribute('data-asgt')); else asgSet(aw.data, akey, []);
      paintView(); if (at) { var nb = S.el.querySelector('[data-asg="' + akey.replace(/"/g, '\\"') + '"][data-sc="' + ak + '"]'); if (nb) openAsgMenu(nb); }
      return true;
    }
    if (t.closest('[data-impopen]')) { S.imp.open = true; S.imp.res = null; paintView(); focusSoon('qpr-impurl'); return true; }
    if (t.closest('[data-impcx]')) { S.imp.open = false; S.imp.imgs = []; S.imp.url = ''; S.imp.text = ''; paintView(); return true; }
    if (t.closest('[data-impclr]')) { S.imp.res = null; S.imp.out = []; S.imp.note = ''; paintView(); return true; }
    var ix = t.closest('[data-impx]'); if (ix) { S.imp.imgs.splice(+ix.getAttribute('data-impx'), 1); paintView(); return true; }
    if (t.closest('[data-imprun]')) { impRun(fpGroup(pubById(S.openPub))); return true; }   // v1.0.38: a footprint is optional   // v1.0.34: the prospect's footprint
    var ns = t.closest('[data-nlset]'); if (ns) {                                                    // v1.0.31
      var mm = ns.closest('.qpr-nlmenu'), wk = scWork(mm.getAttribute('data-sc')), nid = mm.getAttribute('data-nl'), val = ns.getAttribute('data-nlset');
      closeNlMenus(); if (wk) wk.data.newsletters.forEach(function (n) { if (n.id === nid) n.name = val; }); paintView(); return true;
    }
    var nty = t.closest('[data-nltype]'); if (nty) {                                                 // v1.0.31
      var tk = nty.getAttribute('data-sc'), tid = nty.getAttribute('data-nltype'), tw = scWork(tk); closeNlMenus(); if (!tw) return true;
      var before = (tw.data.newsletters.filter(function (n) { return n.id === tid; })[0] || {}).name || '';
      S.nlEdit = tk + '|' + tid; paintView();
      var ta = S.el.querySelector('textarea.qpr-nlta'); if (!ta) return true;
      ta.focus(); ta.select();
      var done = false, finish = function (undo) { if (done) return; done = true;
        if (undo) tw.data.newsletters.forEach(function (n) { if (n.id === tid) n.name = before; });
        else tw.data.newsletters.forEach(function (n) { if (n.id === tid && !String(n.name).trim()) n.name = before; });
        S.nlEdit = ''; setTimeout(paintView, 120); };
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); finish(false); } if (e.key === 'Escape') finish(true); });
      ta.addEventListener('blur', function () { finish(false); });
      return true;
    }
    var na = t.closest('[data-nl-add]'); if (na) { var wa = scWork(na.getAttribute('data-nl-add')); wa.data.newsletters.push({ id: nlId(), name: 'Newsletter ' + (wa.data.newsletters.length + 1) }); paintView(); return true; }
    var nx = t.closest('[data-nl-x]'); if (nx) {
      var wx = scWork(nx.getAttribute('data-sc')), id = nx.getAttribute('data-nl-x');
      wx.data.newsletters = wx.data.newsletters.filter(function (x) { return x.id !== id; });
      Object.keys(wx.data.assign).forEach(function (k2) { asgSet(wx.data, k2, asg(wx.data, k2).filter(function (x) { return x !== id; })); });
      paintView(); return true;
    }
    var cx = t.closest('[data-sc-cx]'); if (cx) {
      var kc = cx.getAttribute('data-sc-cx');
      if (scIsNew(kc)) { scDrop(kc); note('New scenario discarded.'); } else { delete S.scW[kc]; if (S.scRen === kc) S.scRen = ''; note('Changes discarded.'); }
      paintView(); return true;
    }
    var sv = t.closest('[data-sc-save]'); if (sv) {
      var ks = sv.getAttribute('data-sc-save'), ws = scWork(ks), nm = (ws.name || '').trim();
      if (!nm) { note('Name the scenario before saving it.', true); scFocusName(ks); return true; }
      sv.disabled = true; sv.textContent = 'Saving…';
      if (scIsNew(ks)) {
        pcall('/vl/scenarios', { name: nm, groupId: ws.groupId, data: ws.data }, function (j) {
          var open = S.scOpen[ks]; scDrop(ks); S.scens.push(j.scenario); if (open) S.scOpen[j.scenario.id] = true;
          note('Saved <b>' + esc(j.scenario.name) + '</b>.'); paintView();
        }).then(function () { sv.disabled = false; });
      } else {
        pcall('/vl/scenarios/' + ks + '/update', { name: nm, data: ws.data }, function (j) {
          S.scens = S.scens.map(function (x) { return x.id === j.scenario.id ? j.scenario : x; }); delete S.scW[ks]; if (S.scRen === ks) S.scRen = '';
          note('Saved <b>' + esc(j.scenario.name) + '</b>.'); paintView();
        }).then(function () { sv.disabled = false; });
      }
      return true;
    }
    if (t.closest('[data-sc-fromcov]')) {                                                            // v1.0.34
      var Pc = pubById(S.openPub), dd = { newsletters: [], assign: {} };
      Pc.titles.filter(function (T) { return (T.coverage || []).length; }).forEach(function (T) { var nid = nlId(); dd.newsletters.push({ id: nid, name: T.name.slice(0, 80) });
        T.coverage.forEach(function (k) { asgSet(dd, k, asg(dd, k).concat([nid])); }); });
      var kf = scAddNew('From print titles', dd); S.scView[kf] = 'list'; paintView(); scFocusName(kf);
      setTimeout(function () { var el = $('qpr-scc-' + kf); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      return true;
    }
    if (t.closest('[data-sc-new]')) {
      var k0 = scAddNew('', { newsletters: [{ id: nlId(), name: 'Newsletter 1' }, { id: nlId(), name: 'Newsletter 2' }], assign: {} });
      paintView(); scFocusName(k0);
      setTimeout(function () { var el = $('qpr-scc-' + k0); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      return true;
    }
    var dup = t.closest('[data-sc-dup]'); if (dup) {
      S.menu = ''; var src = scWork(dup.getAttribute('data-sc-dup'));
      var kd = scAddNew((src.name || 'Scenario') + ' (copy)', copyData(src.data));
      note('Copy added below. Give it its own name, then Save scenario.'); paintView(); scFocusName(kd);
      setTimeout(function () { var el = $('qpr-scc-' + kd); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      return true;
    }
    var rn = t.closest('[data-sc-ren]'); if (rn) { S.menu = ''; var kr = rn.getAttribute('data-sc-ren'); scWork(kr); S.scRen = kr; S.scOpen[kr] = S.scOpen[kr] || false; paintView(); scFocusName(kr); return true; }
    var only = t.closest('[data-sc-only]'); if (only) {
      S.menu = ''; var ko = only.getAttribute('data-sc-only'); S.scOpen = {}; S.scOpen[ko] = true; paintView();
      setTimeout(function () { var el = $('qpr-scc-' + ko); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      return true;
    }
    var all = t.closest('[data-sc-all]'); if (all) { var on = all.getAttribute('data-sc-all') === '1'; S.scOpen = {}; if (on) scKeys().forEach(function (k) { S.scOpen[k] = true; }); paintView(); return true; }
    var dsg = t.closest('[data-del-scen-go]'); if (dsg) {
      var did = dsg.getAttribute('data-del-scen-go'); dsg.disabled = true; dsg.textContent = 'Deleting…';
      pcall('/vl/scenarios/' + did + '/delete', {}, function () { S.scens = S.scens.filter(function (x) { return x.id !== did; }); scDrop(did); S.menu = ''; note('Scenario deleted.'); paintView(); });
      return true;
    }
    var ds = t.closest('[data-del-scen]'); if (ds) { confirmIn(ds, 'Delete this scenario? The footprint group stays.', 'data-del-scen-go', ds.getAttribute('data-del-scen')); return true; }
    var tog = t.closest('[data-sc-tog]'); if (tog && !t.closest('input,button,a,.qpr-menu')) {
      var kt = tog.getAttribute('data-sc-tog'); if (S.scOpen[kt]) delete S.scOpen[kt]; else S.scOpen[kt] = true; paintView(); return true;
    }
    return false;
  }

  // ── FAQs (v1.0.26) ───────────────────────────────────────
  // Jeff, 19 Dec (voice): sales FAQs to copy into decks; type rough words and refine them with the AI studio.
  var FAQ_STANDING = 'Answer the way Jeff would on a sales call with a publisher: lead with the answer in one plain sentence, then at most two short sentences of why or how. Specific, confident, never salesy.';
  var FAQ_STEER = [{ label: 'Shorter', ask: 'Make it shorter.' }, { label: 'Plainer', ask: 'Use plainer words a publisher would use.' },
    { label: 'Answer first', ask: 'Put the direct answer in the first sentence.' }, { label: 'More confident', ask: 'Make it more confident; drop hedging words.' },
    { label: 'For a slide', ask: 'Make it fit a slide: one short sentence, then one line of support.' }];
  function faqById(id) { for (var i = 0; i < S.faqs.length; i++) if (S.faqs[i].id === id) return S.faqs[i]; return null; }
  function faqDirty() { if (!S.fq) return false; var o = S.fq.id === 'new' ? { question: '', answer: '' } : (faqById(S.fq.id) || {}); return S.fq.question !== (o.question || '') || S.fq.answer !== (o.answer || ''); }
  function faqRail() {
    if (!S.fq || !window.IxSaveRail) return '';
    var q = S.fq.question.trim(), d = faqDirty();
    return window.IxSaveRail.html({ key: 'fq', attr: 'data-fq',
      ready: { items: [{ label: 'Question', ok: !!q }, { label: 'Answer', ok: !!S.fq.answer.trim(), soft: true }] },
      note: S.fq.id === 'new' ? 'Save adds this FAQ at the end of the list.' : 'Save keeps these words for every deck.',
      cancel: { label: 'Cancel', act: 'cancel' }, save: { label: 'Save FAQ', act: 'save', disabled: !q || !d } });
  }
  function micBtn(k) {                                                                               // v1.0.27
    var on = S.mic === k;
    return '<button type="button" class="qpr-mic' + (on ? ' on' : '') + '" data-fqmic="' + k + '" title="' + (on ? 'Stop' : 'Speak the ' + k) + '" aria-label="' + (on ? 'Stop speaking' : 'Speak the ' + k) + '"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2z"/></svg>' + (on ? '<span>Stop</span>' : '') + '</button>';
  }
  function faqSuggHtml() {
    if (!S.fqSugg || !S.fqSugg.length) return '';
    return '<div class="qpr-fqsugg"><div class="qpr-fql">Suggestions<span class="dot">·</span><a class="qpr-lk" data-fqsugg-x>Close</a></div>' + S.fqSugg.map(function (x, i) {
      return '<div class="qpr-fqs"><div class="qpr-fqsn">' + (i + 1) + '</div><div class="qpr-faqb"><div class="qpr-faq-q">' + esc(x.question) + '</div><div class="qpr-faq-a">' + esc(x.answer) + '</div></div>' +
        '<button type="button" class="qpf-btn" data-fqsugg="' + i + '">Use this</button></div>';
    }).join('') + '</div>';
  }
  var REC = null, TONE = null;
  function tone(hz) { try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; TONE = TONE || new AC(); var o = TONE.createOscillator(), g = TONE.createGain();
    o.frequency.value = hz; g.gain.value = 0.06; o.connect(g); g.connect(TONE.destination); o.start(); o.stop(TONE.currentTime + 0.09); } catch (e) {} }
  function micStop() { if (REC) { try { REC.stop(); } catch (e) {} } }
  function micStart(k) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { note('This browser cannot take dictation. Use Chrome.', true); return; }
    if (REC) { var was = S.mic; micStop(); if (was === k) return; }
    var rec = new SR(), base = (S.fq[k] || '').replace(/\s+$/, ''), heard = '';
    rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = function (ev) { var fin = '', tmp = ''; for (var i = 0; i < ev.results.length; i++) { var r = ev.results[i]; if (r.isFinal) fin += r[0].transcript; else tmp += r[0].transcript; }
      heard = (fin + tmp).trim(); if (!S.fq) return; S.fq[k] = base + (base && heard ? ' ' : '') + heard;
      var el = $(k === 'question' ? 'qpr-fq-q' : 'qpr-fq-a'); if (el) { el.value = S.fq[k]; el.classList.add('set'); } faqPaintRail(); };
    rec.onerror = function (ev) { if (ev.error === 'not-allowed') note('The browser has not been allowed to use the microphone.', true); };
    rec.onend = function () { if (REC === rec) { REC = null; S.mic = ''; tone(660); paintView(); } };
    REC = rec; S.mic = k; tone(880); rec.start(); paintView();
  }
  function aiProxyReady() {
    var QC = window.QUILL_CONFIG || {}, TC = window.TA_CONFIG || {};
    if (!TC.anthropicProxy && QC.anthropicProxy) window.TA_CONFIG = Object.assign({}, TC, { anthropicProxy: QC.anthropicProxy });
    if ((window.TA_CONFIG || {}).anthropicProxy) return true;
    note('AI is not set up on Quill yet: add anthropicProxy to QUILL_CONFIG on the page (the same address as TA_CONFIG.anthropicProxy).', true); return false;
  }
  function faqBoth() {
    if (!S.fq || S.fqBusy || !aiProxyReady()) return;
    var q = S.fq.question.trim(), a = S.fq.answer.trim();
    if (!q && !a) { note('Say or type the question or the answer first.', true); return; }
    micStop();
    var prompt = faqPrompt('answer', S.fqStanding).split('\n\nWrite the answer')[0] +
      '\n\nImprove both the question and the answer of this FAQ. The question is asked the way a publisher would ask it, short. The answer follows the standing instruction.\n' +
      'The editor\u2019s question: \u201c' + (q || '(none yet; write one that the answer answers)') + '\u201d\nThe editor\u2019s answer: \u201c' + (a || '(none yet; answer only with what any publisher would agree is true)') + '\u201d\n\n' +
      'Give two different versions. Reply with JSON only, no commentary: [{"question": "...", "answer": "..."}, {"question": "...", "answer": "..."}]';
    S.fqBusy = true; S.fqSugg = null; paintView();
    window.IxAIStudio.ask(prompt).then(function (txt) {
      var m = String(txt || '').match(/\[[\s\S]*\]/), arr = m ? JSON.parse(m[0]) : [];
      arr = (arr || []).filter(function (x) { return x && (x.question || x.answer); }).slice(0, 3).map(function (x) { return { question: String(x.question || '').trim(), answer: String(x.answer || '').trim() }; });
      if (!arr.length) throw new Error('nothing came back');
      S.fqSugg = arr;
    }).catch(function (e) { note('AI: ' + esc((e && e.message) || String(e)), true); })
      .then(function () { S.fqBusy = false; paintView(); });
  }
  function faqEditCard() {
    var o = S.fq.id === 'new' ? { question: '', answer: '' } : (faqById(S.fq.id) || {});
    var qch = S.fq.question !== (o.question || ''), ach = S.fq.answer !== (o.answer || '');
    var ai = !!(window.IxAIStudio && window.IxAI);
    return '<div class="qpr-faq ed" id="qpr-fqcard"><div class="qpr-fql">Question</div>' +
      '<div class="qpr-fqrow"><input id="qpr-fq-q" class="qpr-in' + (qch ? ' set' : '') + '" maxlength="300" placeholder="As a publisher would ask it, e.g. What does it cost us?" value="' + esc(S.fq.question) + '">' +
        micBtn('question') + (ai ? '<button type="button" class="ix-ai-icon" data-fqai="question" title="Write or refine the question with AI" aria-label="Write or refine the question with AI"></button>' : '') + '</div>' +
      '<div class="qpr-fql">Answer</div>' +
      '<div class="qpr-fqrow top"><textarea id="qpr-fq-a" class="qpr-gnta qpr-fqta' + (ach ? ' set' : '') + '" maxlength="4000" placeholder="Speak or type it roughly; the AI can tidy it.">' + esc(S.fq.answer) + '</textarea>' + micBtn('answer') + '</div>' +
      '<div class="qpr-fqai">' + (ai ? '<button type="button" class="ix-ai-btn' + (S.fqBusy ? ' is-busy' : '') + '" data-fqboth' + (S.fqBusy ? ' disabled' : '') + '>' + (S.fqBusy ? 'Improving both…' : 'Improve both') + '</button>' +
        '<button type="button" class="ix-ai-btn ix-ai-btn--quiet" data-fqai="answer">Write or refine the answer</button>' : '<span class="qpf-lab">AI is not loaded on this page.</span>') + '</div>' +
      faqSuggHtml() + '</div>';
  }
  // ── v1.0.40: Assumptions ─────────────────────────────────
  function assumeWork() { if (!S.aw) S.aw = JSON.parse(JSON.stringify(S.assume || {})); return S.aw; }
  function assumeVal(d, src) { var v = src[d.k]; return v === undefined || v === null || v === '' ? d.def : v; }
  function assumeDirty() { if (!S.aw) return false; return ASSUME_DEFS.some(function (d) { return d.kind !== 'worker' && d.kind !== 'note' && JSON.stringify(assumeVal(d, S.aw)) !== JSON.stringify(assumeVal(d, S.assume || {})); }); }
  function vAssume() {
    var W = assumeWork(), dirty = assumeDirty();
    var rows = ASSUME_DEFS.map(function (d) {
      var v = assumeVal(d, W), was = assumeVal(d, S.assume || {}), ch = JSON.stringify(v) !== JSON.stringify(was), isDef = JSON.stringify(v) === JSON.stringify(d.def), ctl;
      if (d.kind === 'worker') ctl = '<span class="qpr-asv">' + esc(d.k === 'preHygieneCut' ? Math.round((S.meta.preCut || 0) * 100) + '%' : '') + '</span><span class="m"> in the Worker</span>';
      else if (d.kind === 'num') ctl = '<input class="qpr-in qpr-asin' + (ch ? ' set' : '') + '" type="number" step="any" data-as="' + d.k + '" value="' + esc(v) + '"> <span class="m">' + esc(d.unit || '') + '</span>';
      else if (d.kind === 'list') ctl = '<textarea class="qpr-in qpr-asin wide' + (ch ? ' set' : '') + '" rows="2" data-as="' + d.k + '">' + esc((v || []).join(', ')) + '</textarea>';
      else ctl = '<textarea class="qpr-in qpr-asin wide' + (ch ? ' set' : '') + '" rows="2" data-as="' + d.k + '">' + esc(v) + '</textarea>';
      return '<tr><td class="qpr-b">' + esc(d.label) + (d.kind !== 'worker' && !isDef ? ' <a class="qpr-lk qpr-asdef" data-asdef="' + d.k + '">Default</a>' : '') + '</td><td>' + ctl + '</td><td class="m">' + esc(d.used) + '</td><td class="qpr-aswhy">' + esc(d.why) + '</td></tr>';
    }).join('');
    return '<div class="qpr-assume"><p class="qpf-lab">The rules the prospecting work uses, the same for every publisher. Change a value here and Quill uses it from then on. Rules that live in a Worker are shown with the value in use, to change there.' + (S.assumeAt ? ' Last saved ' + esc(String(S.assumeAt).slice(0, 10)) + '.' : '') + '</p>' +
      (S.assumeMissing ? '<div class="qpr-scmsg">Saving needs ix-prospect v1.0.18 and schema v1.0.11. Until then the defaults below are used.</div>' : '') +
      '<table class="qpr-sct qpr-sclist qpr-astbl"><thead><tr><th>Rule</th><th>Value</th><th>Used by</th><th>Why</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      (dirty && window.IxSaveRail ? window.IxSaveRail.html({ key: 'assume', attr: 'data-arail', note: 'Save changes the prospecting assumptions for every publisher.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save assumptions', act: 'save' } }) : '');
  }
  function assumeInput(el) {
    var k = el.getAttribute('data-as'), d = ASSUME_DEFS.filter(function (x) { return x.k === k; })[0], W = assumeWork(), raw = el.value;
    W[k] = d.kind === 'num' ? (raw === '' ? null : +raw) : d.kind === 'list' ? raw.split(',').map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean) : raw;
    el.classList.toggle('set', JSON.stringify(assumeVal(d, W)) !== JSON.stringify(assumeVal(d, S.assume || {})));
    var has = !!S.el.querySelector('[data-arail]'), need = assumeDirty(); if (has !== need) paintView();
  }
  function assumeClick(t) {
    var df = t.closest('[data-asdef]'); if (df) { var W = assumeWork(); delete W[df.getAttribute('data-asdef')]; paintView(); return true; }
    var r = t.closest('[data-arail]'), act = r && r.getAttribute('data-arail');
    if (act === 'cancel') { S.aw = null; note('Assumptions put back.'); paintView(); return true; }
    if (act === 'save') {
      var out = {}; ASSUME_DEFS.forEach(function (d) { if (d.kind === 'worker') return; var v = assumeVal(d, S.aw || {}); if (JSON.stringify(v) !== JSON.stringify(d.def)) out[d.k] = v; });
      r.disabled = true; r.textContent = 'Saving…';
      call('/vl/settings/assumptions', { value: out }).then(function (j) { S.assume = j.value || {}; S.assumeAt = j.updatedAt || ''; S.aw = null; note('Assumptions saved.'); paintView(); })
        .catch(function (e) { r.disabled = false; r.textContent = 'Save assumptions'; note('Not saved: ' + esc((e && e.message) || e) + '.', true); });
      return true;
    }
    return false;
  }
  // ── v1.0.40: Issue history ───────────────────────────────
  function ymAdd(ym, n) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return y + '-' + (m < 9 ? '0' : '') + (m + 1); }
  function ymDiff(a, b) { return (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5, 7) - +a.slice(5, 7)); }
  function nowYm() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() < 9 ? '0' : '') + (d.getMonth() + 1); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function issueStats(list, P) {                                                                       // list: issues of one title
    var L = A('lookbackMonths') || 12, wpm = A('weeksPerMonth') || 4.33, end = nowYm(), start = ymAdd(end, -(L - 1));
    var its = list.filter(function (x) { return (x.months || []).some(function (m) { return m >= start && m <= end; }); }).sort(function (a, b) { return (a.months[0] || '').localeCompare(b.months[0] || ''); });
    var periods = its.map(function (x, i) { var nx = its[i + 1]; var gap = nx ? ymDiff(x.months[0], nx.months[0]) : Math.max(x.months.length, 1); return Math.max(gap, 1); });
    var longest = periods.length ? Math.max.apply(null, periods) : 0, combined = its.filter(function (x) { return (x.months || []).length > 1; });
    var monthly = its.length - combined.length;
    var pat = its.length ? its.length + (its.length === 1 ? ' issue' : ' issues') + ' in ' + L + ' months' + (combined.length ? ' (' + monthly + ' single-month, ' + combined.map(function (x) { return x.label || x.months.map(function (m) { return MON[+m.slice(5, 7) - 1]; }).join('/'); }).join(', ') + ' combined)' : '') : '';
    return { start: start, end: end, L: L, its: its, longestWeeks: Math.round(longest * wpm), pattern: pat };
  }
  function issueSection(P, W) {
    var I = S.ih && S.ih.pid === P.id ? S.ih : null, iss = (W.issues && W.issues.list) || [], L = A('lookbackMonths') || 12;
    var h = '<div class="qpr-ovcard"><div class="qpr-povh"><span>Issue history · last ' + L + ' months</span>' + (I && I.open ? '' : '<a class="qpr-lk" data-ih-open>' + (iss.length ? 'Read again' : 'Read issues from a screenshot') + '</a>') + '</div>';
    if (I && I.open) {
      h += '<div class="qpr-impf"><label class="qpr-impl">Pictures</label><div class="qpr-impdrop" id="qpr-ihdrop">' +
        I.imgs.map(function (im, i) { return '<span class="qpr-impimg"><img src="data:' + im.mime + ';base64,' + im.base64 + '" alt=""><button type="button" data-ihx="' + i + '" title="Remove this picture">×</button></span>'; }).join('') +
        '<span class="qpr-impdh">Paste screenshots of their Issuu shelf here (⌘V), or drop them. Scroll the shelf back ' + L + ' months; several pictures are fine.</span></div>' +
        '<label class="qpr-impl" for="qpr-ihtxt">Or paste a list</label><textarea class="qpr-gnta" id="qpr-ihtxt" rows="3" placeholder="e.g. Vicinity Magazine – October 2025 …">' + esc(I.text) + '</textarea>' +
        '<div class="qpr-impact">' + (I.busy ? '<span class="qpr-impbusy"><span class="qpr-prog"><i></i></span> Reading the covers…</span>' : '<button type="button" class="qpf-btn" data-ih-run>Read issues</button><a class="qpr-lk" data-ih-cx>Cancel</a>') + '</div></div>';
    }
    if (!iss.length) return h + (I && I.open ? '' : '<div class="qpr-povs">No issues read yet. On Issuu, open the publisher’s shelf (issuu.com/' + esc(((P.profile || {}).backIssues || []).map(function (b) { var m = /issuu\.com\/([^/?#]+)/.exec(b.url); return m ? m[1] : ''; }).filter(Boolean)[0] || '…') + '), take screenshots back ' + L + ' months, and paste them here.</div>') + '</div>';
    var stats0 = issueStats([], P), months = []; for (var i = 0; i < stats0.L; i++) months.push(ymAdd(stats0.start, i));
    var head = '<div class="qpr-ihrow qpr-ihhead"><span class="qpr-ihn"></span>' + months.map(function (m) { return '<span class="qpr-ihm">' + MON[+m.slice(5, 7) - 1] + (m.slice(5, 7) === '01' || m === months[0] ? '<i>' + m.slice(2, 4) + '</i>' : '') + '</span>'; }).join('') + '</div>';
    var rows = P.titles.map(function (T) {
      var mine = iss.filter(function (x) { return x.tid === T.id; }), st = issueStats(mine, P), cell = {};
      st.its.forEach(function (x, ix) { (x.months || []).forEach(function (m, j) { cell[m] = { x: x, first: j === 0, n: x.months.length, ix: ix }; }); });
      var ti = (W.titleIntel || {})[T.id] || {};
      return '<div class="qpr-ihrow"><span class="qpr-ihn qpr-b">' + esc(T.name) + '</span>' + months.map(function (m) { var c = cell[m];
          return c ? '<span class="qpr-ihm on' + (c.n > 1 ? ' comb' : '') + (c.ix % 2 ? ' alt' : '') + '" title="' + esc(c.x.label || '') + '">' + (c.first ? esc(c.n > 1 ? (c.x.label || '').split(' ')[0].slice(0, 7) : MON[+m.slice(5, 7) - 1]) : '') + '</span>' : '<span class="qpr-ihm off">—</span>'; }).join('') +
        '</div><div class="qpr-ihsub"><span class="qpr-ihs">' + (st.its.length ? esc(st.pattern) + ' · longest period ' + st.longestWeeks + ' weeks' + (ti.frequency === st.pattern ? '' : ' · <a class="qpr-lk" data-ihfreq="' + esc(T.id) + '">Use as frequency</a>') : '<span class="m">no issues found</span>') + '</span></div>';
    }).join('');
    var orphan = iss.filter(function (x) { return !x.tid; });
    return h + '<div class="qpr-ih">' + head + rows + '</div>' + (orphan.length ? '<div class="qpr-pubsrc">Not matched to a print title: ' + esc(orphan.map(function (x) { return x.title + ' ' + (x.label || ''); }).join('; ')) + '</div>' : '') +
      '<div class="qpr-pubsrc">Read ' + esc(String(W.issues.at || '').slice(0, 10)) + '. A shaded run is one issue covering several months. Periods use ' + (A('weeksPerMonth') || 4.33) + ' weeks a month (Settings, Prospecting rules).</div></div>';
  }
  function ihAddFiles(files) {
    Array.prototype.forEach.call(files || [], function (f) { if (!/^image\//.test(f.type)) return;
      var r = new FileReader(); r.onload = function () { var img = new Image(); img.onload = function () {
        var sc = Math.min(1, 1800 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        if (S.ih) { S.ih.imgs.push({ mime: 'image/jpeg', base64: c.toDataURL('image/jpeg', 0.88).split(',')[1] }); paintView(); } }; img.src = r.result; }; r.readAsDataURL(f); });
  }
  function ihRun(P) {
    var I = S.ih; if (!I.imgs.length && !I.text.trim()) { note('Paste a screenshot or a list first.', true); return; }
    if (!aiProxyReady()) return;
    var L = A('lookbackMonths') || 12, end = nowYm(), start = ymAdd(end, -(L - 1));
    I.busy = true; paintView();
    var content = I.imgs.map(function (im) { return { type: 'image', source: { type: 'base64', media_type: im.mime, data: im.base64 } }; });
    content.push({ type: 'text', text: (I.text.trim() ? '<pasted>\n' + I.text.trim().slice(0, 20000) + '\n</pasted>\n' : '') +
      'These show a print publisher\'s back issues (an Issuu shelf or a list). Today is ' + end + '. The publisher\'s print titles: ' + P.titles.map(function (T) { return T.name; }).join('; ') + '.\n' +
      'List every issue you can read: the title as printed, the issue name as printed (e.g. "October 2025", "Summer 2025", "Dec/Jan 2026"), and the calendar months it covers as YYYY-MM (a combined issue covers every month it names; a season covers its usual months: Summer = Jun, Jul, Aug unless the cover says otherwise; Winter = Dec, Jan unless it says otherwise). Only issues between ' + start + ' and ' + end + '. Do not guess an issue you cannot read.\n' +
      'Return JSON only: {"issues":[{"title":"","label":"","months":["YYYY-MM"]}],"note":""}' });
    fetch(window.TA_CONFIG.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: A('aiModel'), max_tokens: 6000, system: 'You read magazine covers and lists and answer with JSON only.', messages: [{ role: 'user', content: content }] }) })
      .then(function (res) { return res.text().then(function (t) { var d; try { d = JSON.parse(t); } catch (e) { throw new Error('the AI did not answer in JSON'); }
        if (!res.ok) throw new Error((d && d.error && (d.error.message || d.error)) || ('HTTP ' + res.status));
        var raw = ((d.content || []).filter(function (b) { return b.type === 'text'; })[0] || {}).text || '', a = raw.indexOf('{'), b = raw.lastIndexOf('}'); return JSON.parse(raw.slice(a, b + 1)); }); })
      .then(function (j) {
        var W = intelWork(P), got = (j.issues || []).filter(function (x) { return x && (x.months || []).length; }).map(function (x) {
          var T = titleMatch(x.title, P.titles); return { tid: T ? T.id : '', title: String(x.title || '').slice(0, 120), label: String(x.label || '').slice(0, 60), months: x.months.filter(function (m) { return /^\d{4}-\d{2}$/.test(m); }).slice(0, 12) }; });
        if (!got.length) throw new Error('no issues could be read');
        var touched = {}; got.forEach(function (x) { touched[x.tid || ('?' + x.title)] = 1; });
        var keep = ((W.issues && W.issues.list) || []).filter(function (x) { return !touched[x.tid || ('?' + x.title)]; });
        W.issues = { at: new Date().toISOString(), list: keep.concat(got) };
        S.ih = null; note('Read ' + got.length + (got.length === 1 ? ' issue' : ' issues') + (j.note ? ' · ' + esc(j.note) : '') + '. Check them, then Save intel.');
      }).catch(function (e) { I.busy = false; note('Could not read the issues: ' + esc((e && e.message) || e) + '.', true); })
      .then(function () { paintView(); });
  }
  function vFaqs() {
    if (S.faqMissing) return '<div class="qpr-scmsg">FAQs need ix-prospect v1.0.12. Deploy it, then Refresh.</div>';
    var editing = S.fq, html = '<div class="qpf-tool"><span class="qpf-lab">Questions and answers for sales decks. Copy one to paste it into a deck, or Copy all.</span><span class="sp"></span>' +
      (S.faqs.length ? '<button type="button" class="qpf-btn ghost" data-fqcopyall>Copy all</button>' : '') +
      '<button type="button" class="qpf-btn" data-fqadd' + (editing ? ' disabled' : '') + '>Add FAQ</button></div>';
    var list = S.faqs.map(function (f, i) {
      if (editing && editing.id === f.id) return faqEditCard();
      return '<div class="qpr-faq"><div class="qpr-faqn">' + (i + 1) + '</div><div class="qpr-faqb"><div class="qpr-faq-q">' + esc(f.question) + '</div>' +
        '<div class="qpr-faq-a">' + (f.answer ? esc(f.answer) : '<span class="m">No answer yet.</span>') + '</div></div>' +
        '<div class="qpr-faqx"><button type="button" class="qpf-btn ghost qpr-fqcopy" data-fqcopy="' + esc(f.id) + '">Copy</button>' +
        '<span class="qpr-mwrap"><button type="button" class="qpr-mbtn" data-menu="' + esc(f.id) + '" aria-label="More for this FAQ">⋯</button>' +
          (S.menu === f.id ? '<div class="qpr-menu"><button type="button" data-fqedit="' + esc(f.id) + '">Edit</button>' +
            (i > 0 ? '<button type="button" data-fqmove="' + esc(f.id) + '" data-dir="up">Move up</button>' : '') +
            (i < S.faqs.length - 1 ? '<button type="button" data-fqmove="' + esc(f.id) + '" data-dir="down">Move down</button>' : '') +
            '<button type="button" class="qpr-danger" data-del-faq="' + esc(f.id) + '">Delete FAQ</button></div>' : '') + '</span></div></div>';
    }).join('');
    if (editing && editing.id === 'new') list += faqEditCard();
    if (!list) list = '<div class="qpr-scmsg">' + (S.loading ? esc(W.reading) : 'No FAQs yet. Use Add FAQ.') + '</div>';
    return html + '<div class="qpr-faqs">' + list + '</div><div id="qpr-fqrail">' + faqRail() + '</div>';
  }
  function faqPaintRail() { var r = $('qpr-fqrail'); if (r) r.innerHTML = faqRail(); }
  function faqCopy(btn, txt) {
    navigator.clipboard.writeText(txt).then(function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1600); },
      function () { note('The browser blocked copying. Select the text and copy it yourself.', true); });
  }
  function faqPrompt(key, standing) {
    var q = S.fq.question.trim(), a = S.fq.answer.trim();
    var p = 'You write the sales FAQ for inbxify, a managed newsletter publishing platform for local print publishers. ' +
      'Each question and answer is pasted into a sales deck that a publisher (the owner of community magazines or papers) will read.\n\n' +
      'Standing instruction: ' + (standing || FAQ_STANDING) + '\n\nRules:\n' +
      '- Use only facts in the editor\u2019s words below. Never invent a number, price, name, date or result.\n' +
      '- American English. Plain, confident words a publisher would use.\n- No em dashes. No exclamation marks. No emoji.\n\n';
    if (key === 'answer') return p + 'Write the answer to this question: \u201c' + (q || '(no question yet)') + '\u201d\n' + (a ? 'The editor\u2019s words for the answer so far: \u201c' + a + '\u201d\n' : 'The editor has written no answer yet; work from the question alone and keep to what any publisher would agree is true.\n');
    return p + 'Write the question the way a publisher would ask it, short and in their words. The editor\u2019s words: \u201c' + (q || '(none yet)') + '\u201d\n' + (a ? 'The answer it goes with: \u201c' + a + '\u201d\n' : '');
  }
  function faqStudio(key) {
    var QC = window.QUILL_CONFIG || {}, TC = window.TA_CONFIG || {};
    if (!TC.anthropicProxy && QC.anthropicProxy) window.TA_CONFIG = Object.assign({}, TC, { anthropicProxy: QC.anthropicProxy });   // the same proxy T-A uses
    if (!aiProxyReady()) return;
    var label = key === 'answer' ? 'Answer' : 'Question';
    window.IxAIStudio.open({
      field: { key: 'faq-' + key, label: label, max: key === 'answer' ? 0 : 160, value: S.fq[key] || '' },
      context: key === 'answer' ? (S.fq.question.trim() || 'New FAQ') : 'Sales FAQ',
      titleName: 'inbxify sales FAQs', long: key === 'answer', firstLine: 'First try, from your words', steering: FAQ_STEER,
      prompt: function (standingText) { return faqPrompt(key, standingText); },
      standing: { text: S.fqStanding || FAQ_STANDING, isDefault: !S.fqStanding, defaultText: FAQ_STANDING,
        save: function (t) { S.fqStanding = t && t !== FAQ_STANDING ? t : ''; return Promise.resolve({ text: S.fqStanding || FAQ_STANDING, isDefault: !S.fqStanding }); } },
      useHint: 'Use puts it in the ' + label + ' as a change. Save FAQ on the bar writes it.'
    }).then(function (res) {
      if (res && res.text != null && S.fq) { S.fq[key] = String(res.text); paintView(); }
    }).catch(function (e) { note('AI: ' + esc((e && e.message) || String(e)), true); });
  }
  function faqsClick(t) {
    if (t.closest('[data-fqadd]')) { if (S.fq) return true; S.fq = { id: 'new', question: '', answer: '' }; paintView(); focusSoon('qpr-fq-q');
      setTimeout(function () { var c = $('qpr-fqcard'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30); return true; }
    var fe = t.closest('[data-fqedit]'); if (fe) { S.menu = ''; var f = faqById(fe.getAttribute('data-fqedit')); if (!f) return true;
      if (S.fq && faqDirty()) { note('Save or cancel the FAQ you are editing first.', true); paintView(); return true; }
      S.fq = { id: f.id, question: f.question, answer: f.answer }; paintView(); focusSoon('qpr-fq-a'); return true; }
    var ai = t.closest('[data-fqai]'); if (ai) { micStop(); faqStudio(ai.getAttribute('data-fqai')); return true; }
    var mic = t.closest('[data-fqmic]'); if (mic) { micStart(mic.getAttribute('data-fqmic')); return true; }            // v1.0.27
    if (t.closest('[data-fqboth]')) { faqBoth(); return true; }
    if (t.closest('[data-fqsugg-x]')) { S.fqSugg = null; paintView(); return true; }
    var sg = t.closest('[data-fqsugg]'); if (sg) { var x = S.fqSugg && S.fqSugg[+sg.getAttribute('data-fqsugg')]; if (x && S.fq) { if (x.question) S.fq.question = x.question; if (x.answer) S.fq.answer = x.answer; S.fqSugg = null; paintView(); } return true; }
    var act = t.closest('[data-fq]'); if (act) {
      var a = act.getAttribute('data-fq');
      if (a === 'cancel') { micStop(); S.fq = null; S.fqSugg = null; paintView(); return true; }
      if (a === 'save') {
        if (!S.fq || !S.fq.question.trim()) return true;
        var fq = S.fq, path = fq.id === 'new' ? '/vl/faqs' : '/vl/faqs/' + fq.id + '/update';
        act.disabled = true; act.textContent = 'Saving…';
        pcall(path, { question: fq.question, answer: fq.answer }, function (j) {
          if (fq.id === 'new') S.faqs.push(j.faq); else S.faqs = S.faqs.map(function (x) { return x.id === j.faq.id ? j.faq : x; });
          micStop(); S.fq = null; S.fqSugg = null; note('Saved the FAQ <b>' + esc(j.faq.question) + '</b>.'); paintView();
        }).then(function () { act.disabled = false; });
        return true;
      }
      return true;
    }
    var cp = t.closest('[data-fqcopy]'); if (cp) { var fc = faqById(cp.getAttribute('data-fqcopy')); if (fc) faqCopy(cp, fc.question + '\n' + fc.answer); return true; }
    var ca = t.closest('[data-fqcopyall]'); if (ca) { faqCopy(ca, S.faqs.map(function (f, i) { return (i + 1) + '. ' + f.question + '\n' + f.answer; }).join('\n\n')); return true; }
    var mv = t.closest('[data-fqmove]'); if (mv) { S.menu = '';
      pcall('/vl/faqs/' + mv.getAttribute('data-fqmove') + '/move', { dir: mv.getAttribute('data-dir') }, function (j) { S.faqs = j.faqs; paintView(); }); return true; }
    var dg = t.closest('[data-del-faq-go]'); if (dg) { var did = dg.getAttribute('data-del-faq-go'); dg.disabled = true; dg.textContent = 'Deleting…';
      pcall('/vl/faqs/' + did + '/delete', {}, function () { S.faqs = S.faqs.filter(function (x) { return x.id !== did; }); S.menu = ''; note('FAQ deleted.'); paintView(); }); return true; }
    var dl = t.closest('[data-del-faq]'); if (dl) { confirmIn(dl, 'Delete this FAQ?', 'data-del-faq-go', dl.getAttribute('data-del-faq')); return true; }
    return false;
  }

  function notMine(t) { var b = t && t.closest && t.closest('.qp-part'); return !!((b && b !== S.el) || (t && t.closest && t.closest('[data-qla-root]'))); }   // v1.1.0: another file's box
  function onClick(e) {
    var t = e.target; if (notMine(t)) return;
    if (inPage()) {                                                                                    // v1.1.0: steps and tools work from Find zips and Groups too
      var ps = t.closest('[data-pstage]'), pt0 = t.closest('[data-ptab]');
      if (ps || pt0) { S.sub = 'prospects'; S.note = ''; S.menu = ''; S.pTab = ps ? STAGES.filter(function (g) { return g.k === ps.getAttribute('data-pstage'); })[0].tools[0][0] : pt0.getAttribute('data-ptab'); paintView(); paintStatus(); return; }
      if (S.sub !== 'prospects' && t.closest('.qpr-pghd')) { S.sub = 'prospects'; S.pTab = 'fp'; }
    }
    if (!t.closest('.qpr-nlmenu') && !t.closest('[data-nlpick]') && !t.closest('[data-asg]') && !t.closest('[data-covasg]') && !t.closest('[data-covt]')) closeNlMenus();   // v1.0.30, v1.0.32
    var sub = t.closest('[data-sub]'); if (sub) { S.note = ''; showSub(sub.getAttribute('data-sub')); return; }
    var go = t.closest('[data-sub-go]'); if (go) { S.note = ''; showSub(go.getAttribute('data-sub-go')); paintStatus(); return; }
    var act = t.closest('[data-act]');
    if (act) {
      var a = act.getAttribute('data-act');
      if (a === 'refresh') { S.rows = {}; load(); }
      else if (a === 'clearnote') note('');
      else if (a === 'upload') openImp();
      else if (a === 'savegroup') saveGroup(act);
      else if (a === 'addgroup') addToGroup(act);
      else if (a === 'clearpick') { clearTicks(); drawFindRows(); }
      else if (a === 'only') { S.F.only = !S.F.only; S.F.page = 0; drawFind(); }
      return;
    }
    var use = t.closest('[data-use]'); if (use) { S.menu = ''; switchList(use.getAttribute('data-use')); showSub('find'); return; }
    if (t.closest('[data-mcx]')) { S.menu = ''; paintView(); return; }                              // v1.0.10
    var dlg = t.closest('[data-del-list-go]'); if (dlg) { delList(dlg); return; }
    var dgg = t.closest('[data-del-group-go]'); if (dgg) { delGroup(dgg); return; }
    var dl = t.closest('[data-del-list]'); if (dl) { delList(dl); return; }
    var mb = t.closest('[data-menu]'); if (mb) { S.menu = S.menu === mb.getAttribute('data-menu') ? '' : mb.getAttribute('data-menu'); paintView(); return; }   // v1.0.8
    var sg = t.closest('[data-sg]'); if (sg) { addFromSugg(+sg.getAttribute('data-sg')); return; }
    var gm = t.closest('[data-grm]'); if (gm) { removePick(gm); return; }
    if (S.menu && !t.closest('.qpr-menu')) { S.menu = ''; paintView(); return; }
    if (S.sub === 'prospects' && S.openPub && (mineClick(t) || mkClick(t) || pubClick(t) || readClick(t) || intelClick(t) || covClick(t) || scenariosClick(t))) return;   // v1.0.35: miner   // v1.0.34: coverage first                              // v1.0.16
    if (S.sub === 'faqs' && faqsClick(t)) return;
    if (S.sub === 'assume' && assumeClick(t)) return;                                                 // v1.0.40                                                     // v1.0.26
    if (S.sub === 'prospects' && prospectsClick(t)) return;
    var dg = t.closest('[data-del-group]'); if (dg) { delGroup(dg); return; }
    var cp = t.closest('[data-copy]'); if (cp) { copyGroup(cp); return; }
    var pg = t.closest('[data-pg]'); if (pg) { S.F.page += +pg.getAttribute('data-pg'); drawFindRows(); return; }
    var li = t.closest('tr[data-list]'); if (li) { var id = li.getAttribute('data-list'); S.openList = S.openList === id ? '' : id; paintView(); return; }
    var gt = t.closest('td.qpr-gtown'); if (gt && !t.closest('.qpr-tin,[data-gsave],[data-gcx]')) { editGroupTown(gt); return; }   // v1.0.7
    if (t.closest('[data-gsave]')) { saveGroupTown(t.closest('td')); return; }
    var rn = t.closest('[data-rename]'); if (rn) { renameGroup(rn); return; }
    var gn = t.closest('[data-gnote]'); if (gn) {                                                        // v1.0.19
      var gnid = gn.getAttribute('data-gnote'), Gn = groupById(gnid); if (!Gn) return;
      S.menu = ''; S.openGroup = gnid; S.gNote = gnid; S.gNoteDraft = Gn.note || ''; paintView();
      setTimeout(function () { var ta = $('qpr-gnote'); if (ta) { ta.focus(); ta.selectionStart = ta.selectionEnd = ta.value.length; } }, 0); return;
    }
    if (t.closest('[data-gnote-cx]')) { S.gNote = ''; S.gNoteDraft = ''; paintView(); return; }
    var gns = t.closest('[data-gnote-save]'); if (gns) {
      var gsid = gns.getAttribute('data-gnote-save'); gns.disabled = true; gns.textContent = 'Saving…';
      pcall('/vl/groups/' + gsid + '/note', { note: S.gNoteDraft }, function (j) {
        S.groups = S.groups.map(function (x) { return x.id === j.group.id ? j.group : x; });
        S.gNote = ''; S.gNoteDraft = ''; note(j.group.note ? 'Note saved on <b>' + esc(j.group.name) + '</b>.' : 'Note removed from <b>' + esc(j.group.name) + '</b>.'); paintView();
      }).then(function () { gns.disabled = false; });
      return;
    }
    if (t.closest('.qpr-gnote')) return;
    if (t.closest('[data-rsave]')) { saveRename(t.closest('td')); return; }
    if (t.closest('[data-gcx]')) { paintView(); return; }
    if (t.closest('.qpr-tin')) return;
    var tw = t.closest('tr[data-town]'); if (tw) { var tk = tw.getAttribute('data-town'); if (S.openTowns[tk]) delete S.openTowns[tk]; else S.openTowns[tk] = true; paintView(); return; }   // v1.0.6
    if (t.closest('.qpr-gadd')) return;
    var gr = t.closest('tr[data-group]'); if (gr && !t.closest('input,button,a')) { var gid = gr.getAttribute('data-group'); S.openGroup = S.openGroup === gid ? '' : gid; paintView(); return; }
    var tc = t.closest('td.qpr-town'); if (tc && !t.closest('.qpr-tin,[data-tsave],[data-tcx]')) { editTown(tc); return; }   // v1.0.3
    if (t.closest('[data-tsave]')) { saveTown(t.closest('td')); return; }
    if (t.closest('[data-tcx]')) { drawFindRows(); return; }
    var row = t.closest('tr[data-k]');
    if (row && !t.matches('input') && !t.closest('td.qpr-town')) { var cb = row.querySelector('[data-pick]'); cb.checked = !cb.checked; togglePick(cb.getAttribute('data-pick'), cb.checked); row.classList.toggle('qpr-picked', cb.checked); drawPick(); }
  }
  function onChange(e) {
    if (notMine(e.target)) return;
    if (e.target && e.target.id === 'qpr-attfile') { var Pa = pubById(S.openPub); if (Pa) attUpload(Pa, Array.prototype.map.call(e.target.files || [], function (f) { return { file: f }; })); e.target.value = ''; return; }   // v1.0.62
    var t = e.target;
    if (readChange(e)) return;                                                                          // v1.0.44
    if (t.id === 'qpr-flist') { switchList(t.value); drawFind(); return; }
    if (t.id === 'qpr-impfile') { impAddFiles(t.files); t.value = ''; return; }                       // v1.0.32
    if (t.hasAttribute && t.hasAttribute('data-pick')) { togglePick(t.getAttribute('data-pick'), t.checked); t.closest('tr').classList.toggle('qpr-picked', t.checked); drawPick(); return; }
    if (t.id === 'qpr-padd') { t.classList.toggle('set', !!t.value); $('qpr-paddgo').disabled = !t.value; return; }
    var tgs = t.getAttribute && t.getAttribute('data-tg');                                             // v1.0.11: stage a title's group
    if (tgs) { var T0 = titleById(tgs); if (T0 && t.value !== (T0.groupId || '')) S.tg[tgs] = t.value; else delete S.tg[tgs]; paintView(); return; }
    if (t.id === 'qpr-tgroup') { t.classList.toggle('set', !!t.value); S.fv['qpr-tgroup'] = t.value; return; }
    if (t.id === 'qpr-mksc') { S.mkSc = t.value; paintView(); return; }                              // v1.0.17
    if (t.id === 'qpr-aosel') { var Pz = pubById(S.openPub); S.aoStage = t.value && Pz ? { pid: Pz.id, g: t.value } : null; paintView(); return; }   // v1.0.65
    if (t.id === 'qpr-fp') {                                                                        // v1.0.16: stage the footprint
      var P0 = pubById(S.openPub); S.fpStage = (P0 && t.value === (P0.footprintId || '')) ? null : t.value; paintView(); return;
    }
    if (t.id === 'qpr-fall') { (S.F.shown || []).forEach(function (r) { togglePick(keyOf(r), t.checked); }); drawFindRows(); }   // togglePick saves
  }
  var qTimer = null;
  function onInput(e) {
    if (notMine(e.target)) return;
    if ((e.target.id === 'qpr-fq-q' || e.target.id === 'qpr-fq-a') && S.fq) {                       // v1.0.26
      var fk = e.target.id === 'qpr-fq-q' ? 'question' : 'answer', fo = S.fq.id === 'new' ? {} : (faqById(S.fq.id) || {});
      S.fq[fk] = e.target.value; e.target.classList.toggle('set', S.fq[fk] !== (fo[fk] || '')); faqPaintRail(); return;
    }
    if (e.target.id === 'qpr-pnote') {                                                                 // v1.0.21
      S.pNoteDraft = e.target.value; var Px = pubById(S.pNote);
      e.target.classList.toggle('set', !Px || S.pNoteDraft !== (Px.notes || '')); return;
    }
    if (e.target.id === 'qpr-gnote') {                                                                 // v1.0.19
      S.gNoteDraft = e.target.value; var Gx = groupById(S.gNote);
      e.target.classList.toggle('set', !Gx || S.gNoteDraft !== (Gx.note || '')); return;
    }
    if (e.target.getAttribute && e.target.getAttribute('data-as')) { assumeInput(e.target); return; }   // v1.0.40
    if (e.target.id === 'qpr-ihtxt' && S.ih) { S.ih.text = e.target.value; return; }
    if (e.target.id === 'qpr-mkrel' && S.mk) { S.mk.rel = e.target.value.trim(); e.target.classList.toggle('set', S.mk.rel !== (A('relationEmail') || ''));
      clearTimeout(S.mkT); S.mkT = setTimeout(function () { var pos = e.target.selectionStart; paintView(); var n = $('qpr-mkrel'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }, 600); return; }   // v1.0.46
    var Pc = pubById(S.openPub); if (Pc && e.target.id === 'qpr-cper') { cadWork(Pc).perSend = e.target.value; e.target.classList.add('set');   // v1.0.45: articles per send
      clearTimeout(S.cT); S.cT = setTimeout(function () { var a = document.activeElement, on = a && a.id === 'qpr-cper'; paintView(); var n = on && $('qpr-cper'); if (n) n.focus(); }, 500); return; }
    var pfA = e.target.getAttribute && e.target.getAttribute('data-pf'); if (pfA && S.pw) {             // v1.0.42: publisher fields
      var Pp = pubById(S.openPub); if (!Pp) return; var bp = pubSaved(Pp), v = e.target.value.slice(0, 300);
      if (pfA === 'address') { S.pw.address = v; e.target.classList.toggle('set', v !== bp.address); } else { S.pw.pub[pfA] = v; e.target.classList.toggle('set', v !== bp.pub[pfA]); }
      var tile = e.target.closest('.qpr-pft'); if (tile) tile.classList.toggle('set', e.target.classList.contains('set'));
      paintPubRail(Pp); return;
    }
    var tiA = e.target.getAttribute && e.target.getAttribute('data-ti'); if (tiA) {                    // v1.0.38: Intel print-title fields
      var Pi = pubById(S.openPub); if (!Pi) return; var Wi = intelWork(Pi), pr = tiA.split('|'), r = Wi.titleIntel[pr[0]] = Wi.titleIntel[pr[0]] || {};
      r[pr[1]] = e.target.value.slice(0, pr[1] === 'towns' || pr[1] === 'notes' ? 1500 : 60);
      var was = (((Pi.profile || {}).titleIntel || {})[pr[0]] || {})[pr[1]] || ''; e.target.classList.toggle('set', r[pr[1]] !== was);
      paintIntelRail(Pi);                                                                            // v1.0.39: the rail comes and goes with changes
      return;
    }
    if (e.target.id === 'qpr-impurl') { S.imp.url = e.target.value; e.target.classList.toggle('set', !!e.target.value.trim()); return; }   // v1.0.32
    if (e.target.id === 'qpr-imptxt') { S.imp.text = e.target.value; e.target.classList.toggle('set', !!e.target.value.trim()); return; }
    var tg0 = e.target, nlid = tg0.getAttribute && tg0.getAttribute('data-nl'), snk = tg0.getAttribute && tg0.getAttribute('data-scname');   // v1.0.13
    if (nlid || snk) {
      var k = snk || tg0.getAttribute('data-sc'), w = scWork(k), sv0 = scenById(k); if (!w) return;
      if (snk) { w.name = tg0.value; tg0.classList.toggle('set', !sv0 || sv0.name !== tg0.value); }
      else {
        w.data.newsletters.forEach(function (n) { if (n.id === nlid) n.name = tg0.value; });
        var sn = sv0 && (sv0.data.newsletters || []).filter(function (x) { return x.id === nlid; })[0];
        tg0.classList.toggle('set', !sn || sn.name !== tg0.value);
      }
      var card = $('qpr-scc-' + k), d = scDirty(k);
      if (card) { card.classList.toggle('dirty', d); var act = card.querySelector('.qpr-scact'); if (act) act.hidden = !d; }
      return;
    }
    if (e.target.classList && e.target.classList.contains('qpr-fin')) { e.target.classList.toggle('set', !!e.target.value.trim()); S.fv[e.target.id] = e.target.value; }   // v1.0.11: kept across repaints
    var ga = e.target.getAttribute && e.target.getAttribute('data-gadd');                          // v1.0.8
    if (ga) { S.gq[ga] = e.target.value; clearTimeout(qTimer); qTimer = setTimeout(drawSugg, 150); return; }
    if (e.target.id === 'qpr-fq') { S.F.q = e.target.value; S.F.page = 0; clearTimeout(qTimer); qTimer = setTimeout(drawFindRows, 150); }
  }

  // v1.0.3: change a row's town; kept by ix-prospect for its zip and route.
  function rowByKey(k) { var all = S.rows[S.F.list] || []; for (var i = 0; i < all.length; i++) if (keyOf(all[i]) === k) return all[i]; return null; }
  function editTown(td) {
    var r = rowByKey(td.getAttribute('data-tk')); if (!r) return;
    td.innerHTML = '<input class="qpr-tin" value="' + esc(townShown(r)) + '"><a class="qpr-lk" data-tsave>Save</a><a class="qpr-lk" data-tcx>Cancel</a>';
    var i = td.querySelector('input'); i.focus(); i.select();
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') saveTown(td); if (e.key === 'Escape') drawFindRows(); });
  }
  function saveTown(td) {
    var r = rowByKey(td.getAttribute('data-tk')); if (!r) return;
    var v = td.querySelector('input').value.trim(), town = v === r[1] ? '' : v;
    td.innerHTML = '<span class="m">Saving…</span>';
    call('/vl/route-towns', { zip: r[0], route: r[2] || '', town: town }).then(function (j) {
      if (j.town) S.rt[rtKey(r)] = j.town; else delete S.rt[rtKey(r)];
      drawFindRows();
    }, function (e) { note('The town was not saved: ' + esc((e && e.message) || e), true); drawFindRows(); });
  }
  function byTown(picks, pre) {                                                                     // v1.0.8: town AND zip
    var m = {}, out = [];
    picks.forEach(function (p) { var k = (p.t || '') + '|' + p.z; if (!m[k]) { m[k] = { t: p.t || '', zip: p.z, r: 0, n: 0, a: 0, act: 0 }; out.push(m[k]); }
      m[k].n++; if (p.r) m[k].r++; m[k].a += p.a; m[k].act += actualOf(p.a, pre); });
    return out.sort(function (a, b) { return a.t.localeCompare(b.t) || a.zip.localeCompare(b.zip); });
  }


  function confirmIn(a, q, attr, id) {                                                             // v1.0.10
    var d = document.createElement('div'); d.className = 'qpr-mconfirm';
    d.innerHTML = '<div class="q">' + esc(q) + '</div><div class="acts"><button type="button" class="qpr-mdel" ' + attr + '="' + esc(id) + '">Delete</button><a class="qpr-lk" data-mcx>Cancel</a></div>';
    a.replaceWith(d);
  }
  function delList(a) {
    if (!a.hasAttribute('data-del-list-go')) { confirmIn(a, 'Delete this list? Groups made from it keep their numbers.', 'data-del-list-go', a.getAttribute('data-del-list')); return; }
    var id = a.getAttribute('data-del-list-go'); a.disabled = true; a.textContent = 'Deleting…';
    call('/vl/lists/' + id + '/delete', {}).then(function () {
      S.lists = S.lists.filter(function (L) { return L.id !== id; }); delete S.rows[id]; S.openList = ''; S.menu = '';
      if (S.F.list === id) { clearTicks(); S.F.list = ''; } delete S.F.byList[id];
      note('List deleted.');  paintView();
    }, function (e) { note('The list was not deleted: ' + esc((e && e.message) || e), true); });
  }
  function delGroup(a) {
    if (!a.hasAttribute('data-del-group-go')) { confirmIn(a, 'Delete this group?', 'data-del-group-go', a.getAttribute('data-del-group')); return; }
    var id = a.getAttribute('data-del-group-go'); a.disabled = true; a.textContent = 'Deleting…';
    call('/vl/groups/' + id + '/delete', {}).then(function () {
      S.groups = S.groups.filter(function (G) { return G.id !== id; }); S.openGroup = ''; S.menu = ''; note('Group deleted.'); paintView();
    }, function (e) { note('The group was not deleted: ' + esc((e && e.message) || e), true); });
  }
  function copyGroup(a) {
    var G = null; S.groups.forEach(function (g) { if (g.id === a.getAttribute('data-copy')) G = g; }); if (!G) return;
    var txt = G.name + '\n' + G.vendor + ' · ' + G.audience + ' · ' + day(G.listDate) + '\nTown\tZip\tRoute\tPost-hygiene (plan)\tPre-hygiene\n' +
      G.picks.map(function (p) { return [p.t, p.z, p.r || 'Whole zip', actualOf(p.a, G.pre), G.pre ? p.a : ''].join('\t'); }).join('\n') +
      '\nTotal\t\t\t' + G.actual + '\t' + (G.pre ? G.avails : '');
    navigator.clipboard.writeText(txt).then(function () { a.textContent = 'Copied'; }, function () { a.textContent = 'Copy blocked by the browser'; });
  }

  // ── upload window ────────────────────────────────────────
  function impHtml() {
    return '<div class="qpr-ov" id="qpr-imp" hidden><div class="qpr-mod" role="dialog" aria-modal="true" aria-labelledby="qpr-imph">' +
      '<div class="qpr-mhd"><h2 id="qpr-imph">Upload a vendor list</h2><button type="button" class="qpr-x" data-close aria-label="Close">×</button></div>' +
      '<div class="qpr-mbd">' +
        '<div class="qpr-step"><b>1</b><div class="qpr-grid">' +
          '<label>Vendor<select class="qpr-sel" id="qpr-ivendor"></select></label>' +
          '<label>List date<input class="qpr-in" id="qpr-idate" type="date"></label>' +
          '<label>Audience<span class="qpr-aud"><select class="qpr-sel" id="qpr-iaud"></select><input class="qpr-in" id="qpr-iaudx" placeholder="Type the audience" hidden></span></label>' +
          '<label>Counts are<span class="qpr-seg" id="qpr-ihyg"><button type="button" data-v="post" aria-pressed="true">Post-hygiene</button><button type="button" data-v="pre" aria-pressed="false">Pre-hygiene</button></span></label>' +
        '</div></div>' +
        '<div class="qpr-step"><b>2</b><label class="qpr-drop" id="qpr-idrop"><input type="file" id="qpr-ifile" accept=".csv,.txt,.xlsx,.xls" hidden><span id="qpr-idropt"></span></label></div>' +
        '<div class="qpr-step" id="qpr-is3" hidden><b>3</b><div class="qpr-s3"><div class="qpr-stepti">Match the file’s columns</div><div class="qpr-map" id="qpr-imap"></div>' +
          '<div class="qpf-tbl"><table class="qpf-t">' + colg([110, 0, 130, 140]) + '<thead><tr class="qpf-h"><th>Zip code</th><th id="qpr-ithtown">Town</th><th>Carrier route</th><th class="n">Email count</th></tr></thead><tbody id="qpr-iprev"></tbody></table></div>' +
          '<div class="qpr-sum" id="qpr-isum"></div></div></div>' +
      '</div>' +
      '<div class="qpr-mft"><a class="qpr-lk" data-close>Cancel</a><button type="button" class="qpf-btn" id="qpr-igo" disabled>Save list</button></div>' +
    '</div></div>';
  }

  function wireImp() {
    var ov = $('qpr-imp');
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-close]')) { e.stopPropagation(); ov.hidden = true; } });
    $('qpr-ifile').addEventListener('change', function (e) { readFile(e.target.files[0]); });
    var drop = $('qpr-idrop');
    ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
    drop.addEventListener('drop', function (e) { readFile(e.dataTransfer.files[0]); });
    $('qpr-imap').addEventListener('change', function (e) { var k = e.target.getAttribute('data-k'); if (k) { IMP.map[k] = +e.target.value; e.target.classList.toggle('set', +e.target.value >= 0); impCheck(); } });
    ['qpr-ivendor', 'qpr-idate', 'qpr-iaudx'].forEach(function (id) { $(id).addEventListener('input', function () { $(id).classList.toggle('set', !!$(id).value); impCheck(); }); });
    $('qpr-iaud').addEventListener('change', function () {
      var s = $('qpr-iaud'); s.classList.toggle('set', !!s.value);
      $('qpr-iaudx').hidden = s.value !== '__type'; if (!$('qpr-iaudx').hidden) $('qpr-iaudx').focus(); impCheck();
    });
    $('qpr-ihyg').addEventListener('click', function (e) { var v = e.target.getAttribute('data-v'); if (v) setHyg(v); });
    $('qpr-igo').addEventListener('click', saveList);
  }

  function openImp() {
    IMP = { grid: null, head: [], map: null, hyg: 'post', file: '', towns: {}, asking: false };
    $('qpr-ivendor').innerHTML = '<option value="">Choose</option>' + S.meta.vendors.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('');
    $('qpr-iaud').innerHTML = '<option value="">Choose</option>' + S.meta.audiences.map(function (a) { return '<option>' + esc(a.name) + '</option>'; }).join('') + '<option value="__type">Type my own…</option>';
    ['qpr-ivendor', 'qpr-iaud', 'qpr-idate', 'qpr-iaudx'].forEach(function (id) { $(id).value = ''; $(id).classList.remove('set'); });
    $('qpr-iaudx').hidden = true; $('qpr-ifile').value = ''; setHyg('post');
    $('qpr-idrop').classList.remove('has'); $('qpr-idropt').innerHTML = '<b>Drop a CSV or Excel file here</b>, or click to choose one';
    $('qpr-is3').hidden = true; impCheck(); $('qpr-imp').hidden = false;
  }
  function audVal() { return $('qpr-iaud').value === '__type' ? $('qpr-iaudx').value.trim() : $('qpr-iaud').value; }
  function setHyg(v) { IMP.hyg = v; $('qpr-ihyg').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)); }); }

  function parseCSV(text) {
    var out = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',' || c === '\t') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); out.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); out.push(row); }
    return out.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }
  function fixZip(v) {                                                                           // v1.0.2
    var t = String(v == null ? '' : v).trim(), m = t.match(/^(\d{3,5})(?!\d)/);
    var d = m ? m[1] : t.replace(/\D/g, '').slice(0, 5); return d.length >= 3 ? ('00000' + d).slice(-5) : '';
  }
  function routeIn(v) { var m = String(v == null ? '' : v).trim().match(/^\d{3,5}\s*[-–_\/ ]?\s*([A-Za-z]\d{3})$/); return m ? m[1].toUpperCase() : ''; }   // HC-P-QPR1-9
  function routeOf(r) { var m = IMP.map; return (m.route >= 0 ? String(r[m.route] || '').trim().toUpperCase() : '') || routeIn(r[m.zip]); }
  function toNum(v) { var d = String(v == null ? '' : v).replace(/[^\d.]/g, ''); return d === '' ? null : Math.round(+d); }

  function buildRows() {
    var ok = [], bad = 0, m = IMP.map;
    IMP.grid.forEach(function (r) {
      var z = fixZip(r[m.zip]), a = toNum(r[m.avails]);
      if (!z || a == null) { bad++; return; }
      ok.push([z, (m.alt >= 0 && String(r[m.alt] || '').trim()) || (m.town >= 0 ? String(r[m.town] || '').trim() : ''), routeOf(r), a]);   // v1.0.3: Alternative town wins
    });
    return { ok: ok, bad: bad };
  }
  function impCheck() {
    var ready = 0;
    if (IMP && IMP.grid && IMP.map.zip >= 0 && IMP.map.avails >= 0) {
      var b = buildRows(), m = IMP.map; ready = b.ok.length;
      var prev = IMP.grid.slice(0, 6), need = [];
      prev.forEach(function (r) { var z = fixZip(r[m.zip]); if (z && !((m.alt >= 0 && String(r[m.alt] || '').trim()) || (m.town >= 0 && String(r[m.town] || '').trim())) && !(z in IMP.towns)) need.push(z); });
      if (need.length && !IMP.asking) {                                                                    // v1.0.1
        IMP.asking = true;
        call('/vl/towns?zips=' + need.join(',')).then(function (j) { need.forEach(function (z) { IMP.towns[z] = (j.towns || {})[z] || ''; }); },
          function () { need.forEach(function (z) { IMP.towns[z] = ''; }); }).then(function () { IMP.asking = false; impCheck(); });
      }
      $('qpr-ithtown').textContent = m.town >= 0 ? 'Town' : 'Town (from zip)';
      $('qpr-iprev').innerHTML = prev.map(function (r) { var z = fixZip(r[m.zip]), a = toNum(r[m.avails]);
        var ft = (m.alt >= 0 && String(r[m.alt] || '').trim()) || (m.town >= 0 ? String(r[m.town] || '').trim() : ''), tz = z && !ft ? (z in IMP.towns ? (IMP.towns[z] || 'not known') : '…') : '';
        return '<tr><td class="' + (z ? '' : 'qpr-bad') + '">' + esc(z || r[m.zip] || 'missing') + '</td><td>' + (ft ? esc(ft) : '<i class="qpr-fromzip">' + esc(tz) + '</i>') + '</td><td>' + esc(routeOf(r) || 'Whole zip') +
          '</td><td class="n ' + (a == null ? 'qpr-bad' : 'b') + '">' + (a == null ? 'missing' : fmt(a)) + '</td></tr>'; }).join('');
      var zips = {}, st = {}; b.ok.forEach(function (x) { zips[x[0]] = 1; st[stateOf(x[0])] = 1; });
      $('qpr-isum').innerHTML = '<b>' + fmt(b.ok.length) + '</b> rows ready, ' + fmt(Object.keys(zips).length) + ' zips in ' + esc(Object.keys(st).sort().join(', ')) + ', ' +
        fmt(b.ok.reduce(function (s, x) { return s + x[3]; }, 0)) + ' emails.' +
        (b.ok.some(function (x) { return x[2]; }) ? ' ' + fmt(b.ok.filter(function (x) { return x[2]; }).length) + ' rows carry a carrier route.' : '') + (b.bad ? ' ' + fmt(b.bad) + ' row' + (b.bad === 1 ? '' : 's') + ' skipped for a missing zip or count.' : '');
    } else if (IMP && IMP.grid) { $('qpr-iprev').innerHTML = ''; $('qpr-isum').innerHTML = 'Match Zip code and Email count to continue.'; }
    $('qpr-igo').disabled = !($('qpr-ivendor').value && $('qpr-idate').value && audVal() && ready);
  }
  function takeGrid(grid, name) {
    if (!grid.length) { $('qpr-idropt').innerHTML = '<b>That file has no rows.</b> Choose another.'; return; }
    IMP.head = grid.shift().map(function (h) { return String(h).trim(); }); IMP.grid = grid; IMP.file = name;
    function f(re) { for (var i = 0; i < IMP.head.length; i++) if (re.test(IMP.head[i])) return i; return -1; }
    function f2(re, not) { for (var i = 0; i < IMP.head.length; i++) if (re.test(IMP.head[i]) && !not.test(IMP.head[i])) return i; return -1; }
    IMP.map = { zip: f(/zip|postal/i), avails: f(/avail|count|email|records|qty|total|quantity/i), town: f2(/town|city|place|muni/i, /^alt|alternat/i), route: f(/route|crrt|carrier/i), alt: f(/^alt|alternat/i) };   // v1.0.3: alt   // HC-P-QPR1-5
    $('qpr-idrop').classList.add('has');
    $('qpr-idropt').innerHTML = '<b>' + esc(name) + '</b> · ' + fmt(grid.length) + ' rows, ' + IMP.head.length + ' columns · click to choose another';
    $('qpr-imap').innerHTML = [['zip', 'Zip code', 1], ['avails', 'Email count', 1], ['town', 'Town', 0], ['route', 'Carrier route', 0], ['alt', 'Alternative town', 0]].map(function (x) {
      var k = x[0];
      return '<label>' + x[1] + (x[2] ? ' *' : '') + '<select class="qpr-sel' + (IMP.map[k] >= 0 ? ' set' : '') + '" data-k="' + k + '"><option value="-1">' + (x[2] ? 'Choose column' : 'Not in file') + '</option>' +
        IMP.head.map(function (h, i) { return '<option value="' + i + '"' + (IMP.map[k] === i ? ' selected' : '') + '>' + esc(h || 'Column ' + (i + 1)) + '</option>'; }).join('') + '</select></label>';
    }).join('');
    $('qpr-is3').hidden = false; impCheck();
  }
  function needXLSX() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = CFG.xlsx; s.onload = function () { res(window.XLSX); }; s.onerror = rej; document.head.appendChild(s); });
  }
  function readFile(file) {
    if (!file) return;
    if (/\.xlsx?$/i.test(file.name)) {
      $('qpr-idropt').innerHTML = 'Reading ' + esc(file.name) + '…';
      Promise.all([needXLSX(), file.arrayBuffer()]).then(function (a) {
        var wb = a[0].read(a[1]), ws = wb.Sheets[wb.SheetNames[0]];
        takeGrid(a[0].utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' }), file.name);
      }, function () { $('qpr-idropt').innerHTML = '<b>The Excel reader did not load.</b> Save the sheet as CSV and drop that instead.'; });
    } else file.text().then(function (t) { takeGrid(parseCSV(t), file.name); });
  }

  function saveList() {
    var btn = $('qpr-igo'); btn.disabled = true;
    var rows = buildRows().ok, names = { zip: 'Zip code', avails: 'Email count', town: 'Town', route: 'Carrier route', alt: 'Alternative town' };
    var st = {}; rows.forEach(function (r) { st[stateOf(r[0])] = 1; });
    var meta = { vendor: $('qpr-ivendor').value, audience: audVal(), date: $('qpr-idate').value, pre: IMP.hyg === 'pre', file: IMP.file,
      map: Object.keys(names).filter(function (k) { return IMP.map[k] >= 0; }).map(function (k) { return IMP.head[IMP.map[k]] + ' → ' + names[k]; }).join(' · '),
      states: Object.keys(st).sort() };
    $('qpr-imp').hidden = true;
    var bar = function (done) { return 'Saving <b>' + esc(meta.vendor) + '</b> list: ' + fmt(done) + ' of ' + fmt(rows.length) + ' rows <span class="qpr-prog"><span style="width:' + Math.round(done / rows.length * 100) + '%"></span></span>'; };
    note(bar(0)); var id = '';
    call('/vl/lists', meta).then(function (j) {
      id = j.id;
      if (j.audienceAdded) S.meta.audiences.push({ name: meta.audience, fixed: false });
      var i = 0;
      function next() {
        if (i >= rows.length) return call('/vl/lists/' + id + '/done', {});
        var part = rows.slice(i, i + CFG.send);
        return call('/vl/lists/' + id + '/rows', { rows: part }).then(function () { i += part.length; note(bar(i)); return next(); });
      }
      return next();
    }).then(function (j) {
      var L = j.list; S.lists = S.lists.filter(function (x) { return x.id !== L.id; }); S.lists.unshift(L);
      S.lists.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      delete S.rows[L.id];                                                     // v1.0.1: read back, towns filled by ix-prospect
      S.openList = L.id;
      note('Saved: ' + esc(L.vendor + ' · ' + L.audience) + ', ' + fmt(L.zips) + ' zips, ' + fmt(actualOf(L.total, L.pre)) + ' post-hygiene' + (L.pre ? ' (' + fmt(L.total) + ' pre-hygiene)' : '') + '.' +
        (j.townsFilled ? ' Town filled from the zip on ' + fmt(j.townsFilled) + ' rows.' : '') +
        (j.townsMissing ? ' <span class="qpr-bad">' + fmt(j.townsMissing) + ' rows have a zip with no known town.</span>' : ''));
      showSub('lists');
    }, function (e) {
      note('The list did not finish saving: ' + esc((e && e.message) || e) + (id ? '. It shows as unfinished; delete it and upload again.' : ''), true);
      load();
    });
  }

  // ── v1.1.0: what quill-launch reads: saved scenarios, each newsletter with its places and real carrier routes ──
  if (window.QuillLaunch) window.QuillLaunch.host = {
    source: function (P) { var G = fpGroup(P); return G ? { vendor: G.vendor, audience: G.audience, listDate: G.listDate } : {}; },
    scenarios: function (P) {
      var G = fpGroup(P); if (!G) return []; var lines = scenLinesAll(G);
      return S.scens.filter(function (x) { return x.groupId === G.id; }).map(function (sc, i) {
        return { id: sc.id, label: 'Scenario ' + scLetter(i) + ' · ' + sc.name, newsletters: ((sc.data && sc.data.newsletters) || []).map(function (n) {
          var by = {}, order = [], sum = 0, rts = 0;
          lines.filter(function (L) { return asgHas(sc.data, L.key, n.id); }).forEach(function (L) {
            var k = L.zip + '|' + (L.t || ''); if (!by[k]) { by[k] = { zip: L.zip, town: L.t || '', routes: [] }; order.push(k); } sum += L.act;
            if (L.route) by[k].routes.push(L.route); else (G.picks || []).forEach(function (p) { if (p.z === L.zip && (p.t || '') === L.t && p.r) by[k].routes.push(p.r); });
          });
          var z = {}; order.forEach(function (k) { z[by[k].zip] = 1; rts += by[k].routes.length; });
          return { id: n.id, name: n.name || 'Unnamed', emails: sum, zips: Object.keys(z).length, routes: rts, places: order.map(function (k) { by[k].routes.sort(); return by[k]; }) };
        }) };
      });
    }
  };
})();
