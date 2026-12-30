/* ix-shell-v1_0_54.js
   v1.0.54 (30 Dec 2026, Print Front Page S1, Jeff by voice): SECTIONS SPINS TOO. Picking a section in the drop-down closes
     the drop-down and swaps the arrow beside "Sections" for the ring every other nav item shows while its page loads.
     (The ring used to sit on the picked line, inside a drop-down that closed as the mouse left it.) A phone is
     unchanged: its bar names the section and carries the ring. Pairs with ix-shell-v1_0_35.css.
   ix-shell-v1_0_53.js
   v1.0.53 (29 Dec 2026, Past Flipbooks S1, Jeff by voice): that page's tab reads "Past Issues" on every title, and its
     name on a phone too. It now holds print editions as well as newsletters.
   v1.0.52 (17 Dec 2026, Page Identifier, Jeff): the Past Issues list's tab reads "Newsletter Archive" (agreed by voice),
          replacing v1.0.51's "Past Newsletters". Nothing else changed. Pairs with ix-shell-v1_0_34.css (unchanged).

   ix-shell-v1_0_51.js
   v1.0.51 (17 Dec 2026, Page Identifier, Jeff by voice): THE TAB'S WORDS FOR THE NEWSLETTER PAGES.
          · A past newsletter (NEWSLETTERS, not the current one) reads "Past Issue", singular.
          · The Past Issues list (ARCHIVES, Newsletters and Print views) reads "Past Newsletters", so the list is not
            mistaken for one issue. The Articles view still reads "Articles".
          · The nav and the phone bar keep "Current Issue" and "Past Issues".
          · IXShell.plate() now sets the tab from the page's own view, whatever name the page script passes.
          Words in PAGES (HC-P-CB-9). Pairs with ix-shell-v1_0_34.css (unchanged).

   ix-shell-v1_0_50.js
   v1.0.50 (17 Dec 2026, Page Identifier, Jeff by voice: "we lost the date"): THE ISSUE'S WEEK IS BACK, IN THE MASTHEAD.
          On the issue page (NEWSLETTERS), current or past, the issue's date ("Week of December 13, 2026", the title's
          Issue date style) sits in the masthead under the logo, above the hanging tab, in Accent capitals. Desktop and
          phone. The masthead grows to keep the tab's gap. Every other page is unchanged.
          Pairs with ix-shell-v1_0_34.css.

   ix-shell-v1_0_49.js
   v1.0.49 (17 Dec 2026, Page Identifier, Jeff picked B on the canvas "Issue page under the tab"): THE ISSUE PAGE'S GOLD BAND
          BECOMES A THIN GOLD EDGE. On the issue page (NEWSLETTERS) the band under the tab is an 18px Accent strip at the
          newsletter's width, a third of the old band: ceremony on top of the newsletter, and a break between the green
          masthead and the green nameplate. The current issue's strip carries no words (the tab says "Current Issue"; the
          date is in the nameplate under the headline). A past issue's strip carries only "Current issue →" at the right.
          The date no longer shows in the band at all. The article page's band is unchanged.
          Pairs with ix-shell-v1_0_33.css.

   ix-shell-v1_0_48.js
   v1.0.48 (17 Dec 2026, Page Identifier, Jeff by voice): THE TAB ON EVERY PAGE BUT HOME. The issue page (NEWSLETTERS) and
          the article page (ARTICLES) now take the hanging tab too, like Archives, Directory and franchise pages: no
          gold rule and no Standard preview in their masthead. The tab names the nav item the page lights:
          "Current Issue" on the current issue, "Past Issues" on any other issue, "Articles" on an article.
          Their gold bands stay as the top of the card, because they carry working parts: the article band keeps
          "Back to the issue" and the date; a past issue keeps its date and "Current issue →". The current issue's band
          now shows the date alone, centred, since the tab already says "Current Issue".
          Only the title's front page (home) keeps the logo, rule and Standard preview.
          Pairs with ix-shell-v1_0_32.css.

   ix-shell-v1_0_47.js
   v1.0.47 (17 Dec 2026, Page Identifier, Jeff by voice): SECTIONS GO BACK TO WORDS AND THE ART BAND RETURNS.
          The franchise page's tab now reads the franchise's name in the same words style as Directory and Past Issues
          (no mascot or wordmark in the tab: the art came in at different sizes). The franchise art band of v1.0.11
          (mascot badge, wordmark, standfirst; or the art band) is back at the top of the card, under the tab, as
          before v1.0.46. A franchise with no art: the tab alone, and ix-franchise draws the standfirst.
          Pairs with ix-shell-v1_0_31.css.

   ix-shell-v1_0_46.js
   v1.0.46 (17 Dec 2026, Page Identifier, Jeff picked D from canvas "Page Identifier Options"): THE HANGING TAB.
          On Past Issues / Articles (ARCHIVES), the Directory (DIRECTORIES) and every franchise page (PRODUCT LIBRARY)
          the masthead no longer carries the gold rule and the Standard preview, and the gold Accent band at the top
          of the card is gone. The page is named by a rounded tab, outlined in Accent, that hangs off the masthead's
          bottom edge (a 2px Accent line), centred, half above and half below it.
            Word tab (Archives, Directory): the nav item this page lights ("Past Issues", "Articles", "Directory"),
              in capitals with wide letter-spacing, a light tint of Main on Main. Archives' IXShell.plate(name) now
              rewords the tab when the view changes.
            Franchise tab: no "Sections" word. The franchise's own art: the mascot in a round badge, then the
              wordmark picture (else the art picture, else the name in the display face), on the franchise's own
              band colour, shrunk to fit. The standfirst moves to the page (ix-franchise draws it when no mascot
              band is on the page, v1.1.1).
          Jeff, 17 Dec: the tab is always the same height on every page, word or art: 72px desktop, 52px phone
          (991px and under). Only its width changes with the words.
          The title's front page (home), the issue page (NEWSLETTERS) and the article page (ARTICLES) are unchanged:
          logo, rule, Standard preview, and their own bands. (v1.0.48: issue and article pages take the tab too.)
          The card has no band above it now, so on tab pages the paper (and span, and rail) round their own top corners.
          The phone bar's page name (right of Menu) is unchanged.
          HARDCODING: HC-P-SH46-1 the page kinds that take the tab (TAB_KINDS); HC-P-SH46-2 the tab's sizes (CSS).
          Pairs with ix-shell-v1_0_30.css.

   ix-shell-v1_0_45.js
   v1.0.45 (17 Dec 2026, Jeff picked D1 at 18px): THE GOLD RULE GOES BACK UNDER THE LOGO ON DESKTOP. Desktop order is now
          logo, rule, then the whole Standard preview in italic 18px, 10px under the rule. Phone (991px and under) gets
          the same order (Jeff, 17 Dec): logo, rule, then the kicker in cream capitals 10px under the rule, no italic
          line. Same on every reader page.
          Pairs with ix-shell-v1_0_29.css.

   ix-shell-v1_0_44.js
   v1.0.44 (17 Dec 2026, Jeff): THE DESKTOP MASTHEAD LINE IS ONE ITALIC LINE ABOVE THE RULE (Option B). Jeff, on the live
          v1.0.43 look: desktop shows the whole Standard preview as one italic line between the logo and the rule, 4px
          closer to the logo than the mockup, and the masthead 4px shorter. The gold capitals and the second line under
          the rule are gone. Phone (991px and under) is unchanged: only the kicker, in the logo's colour, between the logo
          and the rule. Same on every reader page (one plate). Pairs with ix-shell-v1_0_28.css.

   ix-shell-v1_0_43.js
   v1.0.43 (17 Dec 2026, Jeff): THE STANDARD PREVIEW IN THE MASTHEAD. The title's standing line (TITLES-ADMIN Standard
          preview, /site title.standardPreview, ix-issue-data v1.0.265), for Wyckoff "Local, made for Wyckoff. The people,
          places and plans that make our town home.", now sits in the masthead on every reader page. Its first sentence
          is the kicker ("Local, made for Wyckoff", the end mark dropped); the rest is the line.
          Desktop (Jeff approved Option C): under the rule, the kicker in Accent capitals in the header font, the line
          in italic body type under it.
          Phone, 991px and under (Jeff picked M4): only the kicker, in the logo's colour (--ixs-on), between the logo
          and the rule; the line is not shown.
          A title with no Standard preview draws neither. Pairs with ix-shell-v1_0_27.css.
          HARDCODING: HC-P-SH43-1 the split at the first sentence's end mark.

   ix-shell-v1_0_42.js
   v1.0.42 (15 Dec 2026, Title Front Page S2) v1.0.41 renumbered: v1.0.41 was changed after it was pushed (the "Home" label
          below), so it ships under a new number. Content as v1.0.41 below. Pairs with ix-shell-v1_0_26.css.

   ix-shell-v1_0_41.js
   v1.0.41 (15 Dec 2026, Title Front Page S2 · after the live look) THE HOME PAGE HAS NO BAND.
          Jeff, 15 Dec: "we don't need the gold thing that says front page … it should just basically be obvious that
          this is the page." On kind "home" the Accent band row is not drawn at all, so the masthead leads straight into
          the card. The column carries the class ixs-col--home, which ix-front-v1.0.1.css uses to widen the home page
          (1320) and round the card's top corners. Every other page is unchanged. Pairs with ix-shell-v1_0_26.css
          (unchanged). The page's name (the phone bar's label) reads "Home", to match the nav's Home item.
          HC-P-TFP2-3: the words "Home" and "Opening the front page".

   ix-shell-v1_0_40.js
   v1.0.40 (15 Dec 2026, Title Front Page S2 · Build) THE TITLE HOME IS THE FRONT PAGE.
          Ruled 15 Dec (Title Front Page S1, rule 1): the title's home address (e.g. wyckoffliving.com, which ix-domains
          sends to /titles/<slug>) no longer forwards to the current issue. It is a page like the others:
          1 · kind "home" asks /site?title=<slug>&front=1 (ix-issue-data v1.0.252), which adds front{} to the usual answer,
              and runs the page script registered for "home" (ix-front v1.0.0) through IXShell.page, as Archives does.
              No page script: the plain "could not load" message, as for any page.
          2 · The forward and its wait are gone: forwardHome and HOME_WAIT_MS (HC-P-PM-1, retired). The page counter
              still counts the home: the drawn signal ("ixs:drawn", IXShell.drawn) goes out once the front page has
              drawn, with kind "home" and the title slug, as on every page. ix-perf-site is unchanged.
          3 · A window asked for on the address (?subscribe=true and the others) now opens on the front page itself.
          4 · The band reads "Front Page" (PAGES.home), with no second line. The home still never draws from the kept
              copy of /site: the stories are always read fresh (a front page must never show last week for a moment).
          Pairs with ix-shell-v1_0_26.css (unchanged). Load ix-title-design-v1.0.1.js before this file, as before.
          HARDCODING (provisional): HC-P-TFP2-3 the band words "Front Page" and the wait words (PAGES.home).

   ix-shell-v1_0_39.js
   v1.0.39 (15 Dec 2026, Performance metrics chat) THE TITLE HOME IS COUNTED.
          Jeff, 15 Dec: "we need to count it." The title home (TITLES Template, the address a reader types, e.g.
          wyckoffliving.com) sends the reader straight on to the current issue, so the page counter (ix-perf-site)
          never heard the page was drawn and counted nothing. Now, just before forwarding, the shell sends the usual
          drawn signal ("ixs:drawn", IXShell.drawn) with kind "home". ix-perf-site counts one page view of kind
          "home" (the Worker already knows the kind; Quill shows it as "Home" on the Site screen) and sends it with
          keepalive, so it survives the forward. If the counter has not loaded yet, the shell waits for it, at most
          HOME_WAIT_MS (800 ms), then forwards anyway. Pairs with manifests/site-title.json now loading
          ix-perf-site-v1.0.1.js after this file. ix-shell-v1_0_26.css unchanged. Nothing else changed.

   ix-shell-v1_0_38.js
   v1.0.38 (13 Dec 2026, Asset Previews S2 · Build) THE ASSET PREVIEW SEES THE ARTICLE ALONE.
          Jeff, 13 Dec: the Asset Preview frames the real ARTICLES page, "but I'd prefer not to see it with the
          masthead and sidebars". When this page sits in a frame named "ix-preview" (the name the Asset Preview and
          the Article form's preview give their frames; ix-perf-site already counts nothing there), the shell draws
          the page as always and then shows only the paper column: the title switcher strip, the nav (masthead), the
          plate, the band ("Back to the issue" and the date), the Lead and full-width slots, the rail and the footer
          stay hidden, the column sits at the top of the frame, and no window (Subscribe, Contact, Sign in) opens.
          <html> gets class ixs-preview and IXShell.preview is true, so ix-site-ads draws nothing either. Readers
          never meet this: a page opened any other way, "Open the live page" included, is unchanged.
          Pairs with ix-shell-v1_0_26.css (unchanged; the few preview rules are inline). Nothing else changed.

   ix-shell-v1_0_37.js
   v1.0.37 (2 Dec 2026, Local Domains S3, from PERFORMANCE REPORT S5) CLICKS TO OUR OWN TITLE DOMAINS ARE NOT TAGGED.
          /site now hands out ownHosts[] (ix-issue-data v1.0.241): every title domain we serve. A link to one of them
          (www. or bare) is left untagged, like inbxify.com and its subdomains, so a switcher click from one title's
          domain to a sister title's domain is not counted as leaving our sites. Pairs with ix-shell-v1_0_26.css
          (unchanged).

   ix-shell-v1_0_36.js
   v1.0.36 (2 Dec 2026, Local Domains S3) THE TITLE SWITCHER (mockup Title-Switcher-Mockup-v0_1, Jeff accepted A and C).
          The publisher turns it on (PUBLISHERS "Show title switcher"); /site then hands out switcher[] (ix-issue-data
          v1.0.240): the publisher's live titles { name, href, about, here }, at least two, else none and nothing drawn.
          A · THE PUBLISHER STRIP (.ixs-tsw), above the nav on every page. Desktop: the publisher's name on the left, every title
              on the right, this one bold with an Accent underline. It scrolls away; the nav stays fixed as before.
              Phone: one row, the publisher's name and "Our titles" with an arrow; a tap opens the list in place.
          C · "MORE FROM <PUBLISHER>" at the top of the footer: one card per OTHER title (name, its Footer
              Description cut to two lines), equal cards, three to a row, left first; stacked on a phone.
          Clicks on both carry the spot "switcher" (data-ix-spot); a link to another title's own domain is tagged
          like any link that leaves the page. Strip clicks give the usual click feedback (ring, busy bar).
          Pairs with ix-shell-v1_0_26.css. Load ix-title-design-v1.0.0.js before this file, as before.
          HARDCODING (provisional): HC-P-LD3-3 the words "Our titles" and "More from <publisher>" (WORDS).

   ix-shell-v1_0_35.js
   v1.0.35 (1 Dec 2026, Local Domains S2b) A CLICK ON THE WEB PAGE COUNTS AS WEB, NOT EMAIL.
          Jeff, 1 Dec: the issue's web page reuses the newsletter's own links, so an ad click there arrived at the
          advertiser tagged utm_medium=email. Now a link that leaves our sites and carries utm_medium=email is
          changed to utm_medium=web at the moment it is clicked on a page; its other tags (source, campaign, the
          block code in utm_content, utm_term) stay as compiled, so the advertiser sees the same campaign and spot,
          marked as a website click. Links with no tags get the v1.0.31 tags as before. Nothing else changed.
          Pairs with ix-shell-v1_0_25.css (unchanged).

   ix-shell-v1_0_34.js
   v1.0.34 (1 Dec 2026, Local Domains S2b) ON A PHONE, A WINDOW OPENS AS A PLAIN PAGE, SO SAFARI HANDLES THE KEYBOARD.
          Jeff, 1 Dec: v1.0.33 (moving the form to the tapped field) hid the cursor and still did not bring Comments
          and Send above the keyboard. Safari only does this itself on a page that scrolls normally, not inside a
          pinned window. So on phones (max-width 991px) Contact, Subscribe and Sign in now open as a plain page:
          the rest of the site is hidden while it is open, the page goes to the top, the heading with its X stays
          at the top as the page scrolls, and Safari moves whatever field is tapped (and the cursor) above the
          keyboard on its own. Closing returns to the same spot on the page.
          Built on v1.0.32: v1.0.33's form scrolling is gone, and so is v1.0.32's sizing of the window to the
          visible screen (no longer needed). Phones still get no cursor on opening, so the keyboard comes only
          when a field is tapped. Desktop windows are unchanged. Pairs with ix-shell-v1_0_25.css.

   ix-shell-v1_0_32.js
   v1.0.32 (1 Dec 2026, Local Domains S2b) THE WINDOWS WORK ON A PHONE WITH THE KEYBOARD OPEN.
          Jeff, 1 Dec (Test 1 on the phone): with the keyboard up, the Contact window could not be scrolled to its
          fields ("you can't even type in name"); v1.0.31's pinned heading made it worse. Safari does not shrink the
          window for the keyboard: the keyboard covered the lower part and the form scrolled behind it.
          1 · PHONES (max-width 991px, the CSS phone width): every window (Contact, Subscribe, Sign in) fills the
              part of the screen Safari really shows, from the top down to the keyboard. It is measured from
              window.visualViewport and measured again whenever the keyboard opens or closes or the phone turns.
              The heading with its X stays at the top; only the form below it scrolls (ix-shell-v1_0_24.css).
          2 · On phones a window no longer puts the cursor in its first box when it opens, so the keyboard comes
              up only when a field is tapped. Desktop still focuses the first box.
          Desktop windows are unchanged. Pairs with ix-shell-v1_0_24.css (the X drawn as two centred lines).

   ix-shell-v1_0_31.js
   v1.0.31 (1 Dec 2026, Local Domains S2b) THREE FIXES FROM THE WYCKOFF LIVE CHECKS, AND CLICK TAGS.
          1 · A WINDOW ASKED FOR ON THE TITLE HOME IS KEPT. /titles/<slug>?subscribe=true (and contact, bookmark,
              signin) jumped to the current issue and forgot the window. The jump now carries ?<word>=true onto
              the current issue's address, and that page opens the window.
          2 · THE WINDOW CAN BE CLOSED ON A PHONE (Jeff, 1 Dec: Contact had no X on the phone). The window's
              heading, with its X, now stays at the top of the window while the form scrolls, and the window is
              sized to the screen Safari actually shows (ix-shell-v1_0_23.css). A tap on the dimmed page above
              the window also closes it, as on desktop.
          3 · CLICK TAGS ON EVERY LINK THAT LEAVES OUR SITES (Jeff, 1 Dec: "robust analytics that give us
              attribution for any click", "exhaustive"). At the moment of the click, a link to another site gets
              utm_source = the title's name, utm_medium = web, utm_campaign = this page (its #ix-page key),
              utm_content = the spot clicked (CLICK_SPOTS: banner-ad, sidebar-ad, article-text,
              directory-listing, menu, footer, else the page kind). One rule for every page and every link,
              including links drawn later (ads, Directory, events). Links that already carry utm_source are left
              as they are (the newsletter's own tags). Links to inbxify.com, its subdomains and this page's own
              host are not tagged. Phone, email and text links are not touched.
          Pairs with ix-shell-v1_0_23.css. Load ix-title-design-v1.0.0.js before this file, as before.
          HARDCODING (provisional): HC-P-LD2-6 CLICK_SPOTS (the spot names and the classes they are read from).

   ix-shell-v1_0_30.js
   v1.0.30 (30 Nov 2026, Title Branding S2) ONE CODE PATH FOR THE TITLE'S LOOK.
          1 · The shell hands its /site design to ix-title-design v1.0.0
              (IxTitleDesign.apply), which writes the title's colours, font
              chains and link colours as --ix-t-* variables and loads only
              the title's fonts. The editors on TITLES-ADMIN use the same
              file, so the page and the editors read one set of variables.
          2 · The shell's own font names (--ixs-ui, --ixs-display,
              --ixs-body, --ixs-head) now come from /site design.chains:
              a sans-serif Body gets a sans-serif backup, not Georgia
              (closes the S1 hand-off "ix-shell Georgia backup for Body").
          3 · Without ix-title-design on the page the shell still sets its
              own variables and loads the fonts as v1.0.29 did, and says so
              in the console.
          Pairs with ix-shell-v1_0_22.css (unchanged). Load
          ix-title-design-v1.0.0.js before this file.

   ix-shell-v1_0_29.js
   v1.0.29 (23 Nov 2026, Content Home S14) AN ARTICLE IN NO ISSUE GOES TO THE CURRENT ISSUE (Jeff, 23 Nov).
          The article band was empty when the article has no newest edition
          (/site?article= article.latest empty): no way back, no date. It now
          shows "Go to Current Issue" with the drawn back arrow, linked to the
          title's current issue (site.current.url), centred, no date. When
          the title has no current issue either, the band stays empty as
          before. Words: PAGES.article.toCurrent (HC-P-CH14-9). Articles with
          an issue are unchanged. VERSION now says 1.0.29 (v1.0.28 still said
          1.0.27). Pairs with ix-shell-v1_0_22.css (unchanged).

   ix-shell-v1_0_28.js
   v1.0.28 (7 Nov 2026, SS-Fork A · Mechanics S5) THE FOOTER, FIXED (Jeff, 7 Nov,
          "the footer is very fucked"). Three things:
            1 · The links column lists the nav items only, in the nav's own
                words and order. A Sections item is skipped: its franchise
                pages are not spilled into the column as sixteen flat links.
            2 · Sign in / Log out leaves the links column for the base line,
                as small text after the © line (reads Log out when a member
                is signed in, signinState as before).
            3 · The publisher card stacks its lines: company, phone, email,
                each on its own line. The " · " between phone and email is
                gone (it dangled when the email wrapped). CSS v1.0.22 gives
                the phone and email the card's own face and size so the
                page's global link style cannot restyle them.
          Nothing else changes. Pairs with ix-shell-v1_0_22.css.
          HARDCODING: none new.
   v1.0.27 (7 Nov 2026, SS-Fork A · Mechanics S5) SECTIONS DROP-DOWN; SIGN IN
          LEAVES THE NAV FOR THE FOOTER (Jeff, 7 Nov). A nav item that
          carries sections[] (ix-issue-data v1.0.162, the nav line
          "Sections | sections") is drawn as a drop-down: on the row, a
          button with a chevron that opens a panel of the title's franchise
          pages under the bar (click to open, Escape or a click elsewhere
          to close; hover opens it on a mouse); in the phone menu, the same
          item is an accordion that unfolds its pages in place. The lit
          item: on a franchise page the Sections item lights when the page
          is one of its own. Sign in / Log out: never on the row or in the
          phone menu now; the footer's links column draws it last, reading
          Log out when a member is signed in (signinState as before).
          Nothing else changes. Pairs with ix-shell-v1_0_21.css.
          HARDCODING: none new.
   v1.0.26 (6 Nov 2026, SS-Fork A · Mechanics S5) WHICH NAV ITEM IS LIT, TWO
          MORE CASES (Jeff, 6 Nov). When no nav item's address is this page's:
            a past issue   the item whose address is the Archives page with
                           no #view (Past issues) is lit;
            an article     the item whose #view is "articles" (Articles) is
                           lit, else the Archives item.
          Before, nothing was lit on either page (their addresses match no
          nav item). The current issue, Archives, Directory and franchise
          pages are unchanged. Pairs with ix-shell-v1_0_20.css (unchanged).
   v1.0.25 (6 Nov 2026, SS-Fork A · Mechanics S5) THE ISSUE PAGE'S BAND (Jeff,
          canvas "Current issue top · three versions v0.1", V1 and its past
          issue board, accepted). The band on the issue page is a split band
          like the article's, at the newsletter's width (CSS v1.0.20):
            current issue  "Current issue" at the left, "Week of <date>" at
                           the right (the issue's date, as the article band
                           prints it);
            a past issue   the date at the left, "Current issue →" at the
                           right, a link to the title's current issue
                           (site.current.url; no link when /site has none).
          Current means this page's address is site.current.url (samePath).
          Words: PAGES.issue (HC-P-CB-9). Pairs with ix-shell-v1_0_20.css.
   v1.0.24 (6 Nov 2026, SS-Fork A · Mechanics S5) THE ISSUE PAGE GETS THE LEAD
          (Jeff, 6 Nov): the Lead's banner sits between the masthead and the
          "Current issue" band on the issue page too, outside the narrow
          newsletter column, as on every other page. The shell now fires the
          drawn signal on the issue page once /site answers (the content is
          hosted at start), so ix-site-ads v1.0.8 can fill the lead slot. The
          issue's own banners (ix-ba-rotate) are untouched. Pairs with
          ix-shell-v1_0_19.css (unchanged).
   v1.0.23 (6 Nov 2026, SS-Fork A · Mechanics S5) THE ISSUE PAGE GETS THE
          MASTHEAD (Jeff, 6 Nov). The band on the issue page (NEWSLETTERS)
          now reads "Current issue" with no sub line (PAGES.issue.name and
          sub; HC-P-CB-9): the issue number and date are in the newsletter's
          own No. ring. The shell no longer skips the plate there (the CSS
          showed none for .ixs-col--bare; ix-shell-v1_0_19.css shows it). No
          Lead on the issue page, as before (ix-site-ads never runs there).
          Pairs with ix-shell-v1_0_19.css.
   v1.0.22 (6 Nov 2026, SS-Fork A · Mechanics S5) THE MASTHEAD SPLITS FROM THE
          BAND, ON EVERY PAGE (Jeff, 6 Nov). The column is now: the masthead
          (.ixs-plate: logo and rule) as a full-width strip under the nav
          with no top, left or right padding; then the Lead slot (.ixs-lead)
          on the page colour with padding; then the Accent band in its own
          node (.ixs-bandrow) at the column's normal width, the top of the
          card; then span, paper, rail. The band is drawn exactly as before
          (page name, article Back link and date, franchise art or mascot)
          and moved out of the plate. IXShell.plate() rewords it where it now
          lives. No switch, no attribute: every page. v1.0.21 (the per-page
          trial) is withdrawn. Pairs with ix-shell-v1_0_18.css (v1_0_17 was
          never installed).
   v1.0.20 (6 Nov 2026, SS-Fork A · Mechanics S5) THE LEAD SLOT MOVES INSIDE
          THE CARD (Jeff, 6 Nov, on seeing v1.0.19 live: "nav, then the
          masthead, then the gold bar, then the Lead"). Rule 1 of the v0.5
          spec is reverted (spec v0.6): the Lead slot (.ixs-lead) now sits
          right under the plate, on the paper, before the span slot: the
          column is plate, lead, span, paper, rail. The Lead's banner is the
          first thing under the gold band on every page, at every width.
          Nothing else changes. Pairs with ix-shell-v1_0_15.css.
          HARDCODING: HC-P-SA4-1 (amended) the Lead slot's place, under the
          plate inside the card, is a platform rule, not per title.
   v1.0.19 (6 Nov 2026, SS-Fork A · Mechanics S5 · Site ads build to the v0.5
          rules) TWO SLOTS FOR THE PAGE'S ADS (Site-Ads-Placement-Rules-v0_5):
          1 · THE LEAD SLOT (rule 1). Every column opens with an empty
              <div class="ixs-lead" hidden> ABOVE the card (above the plate),
              on the plain page background. ix-site-ads v1.0.6 fills it with
              the Lead's banner when nobody paid or sponsored the page, and
              shows it; the same slot on every page, at every width. The
              issue page (NEWSLETTERS) never uses it. CSS: ix-shell-v1_0_14.css
              (the slot's spacing, and its row in the rail grid).
          2 · THE SPAN SLOT (rule 5, franchise pages). An empty
              <div class="ixs-span" hidden> between the plate and the paper,
              on the paper colour, the full width of the card even when the
              rail shows: a page script may put content there that must run
              across the whole card (ix-franchise v1.1.5 puts "Presented by",
              the sponsor's banner slot, the tool row and the hero there, so
              the rail starts under the hero, beside the one-per-line
              stories). Hidden when empty, so every other page looks as before.
          The drawn signal (detail and IXShell.drawn) now carries lead and
          span; IXShell.lead and IXShell.span return the two elements.
          Pairs with ix-shell-v1_0_14.css. (The lead slot's place above the
          card was reverted the same day: v1.0.20.)
   v1.0.18 (5 Nov 2026, S9e) SUBSCRIBE AND BOOKMARK MOVE INTO THE SHELL (Jeff,
          4 Nov, option B), so the old site-wide popup code can be retired.
          1 · SUBSCRIBE. The shell's own window (canvas "ix-shell Subscribe
              window · review v0.1", boards 1, 2 and 4): the offer line,
              Email, Zip code (5 digits), the Subscribe button, the privacy
              line; the same bot check (Turnstile), honeypot and too-quick
              guard as Contact. It posts kind "subscribe" to the Worker's
              /form (ix-issue-data v1.0.150+), which files it with the
              subscribe scenario. Done reads "Check your inbox." (the
              scenario sends a confirm link), not board 3's "You're on the
              list." Opened by any [data-subscribe="true"] (the Subscribe
              house ad's button), by ?subscribe=true, or IXShell.open('subscribe').
          2 · BOOKMARK HOW-TO. The panel stays the newsletter's own (web-ha
              templates); the shell now opens and closes it ([data-bookmark],
              [data-bookmark-close], a click on the dark surround, Escape,
              ?bookmark=true). While it opens, the address bar is set to the
              title's always-current address (/site title.home, Worker
              v1.0.150+), so Ctrl+D / Cmd+D or Add to Home Screen saves the
              address that always opens the newest issue, not this week's.
              A computer the shell cannot name (Chromebook, Linux) gets the
              Windows line (Ctrl+D), not all four.
          3 · LINKS THAT OPEN A WINDOW. ?subscribe=true, ?bookmark=true,
              ?contact=true and ?signin=true open that window once the page
              has its /site answer. The shell takes the word out of the
              address as soon as it loads, before the old site-wide code
              (body.js sections 13, 14, 17, 19) can see it, and its clicks
              on [data-subscribe] / [data-bookmark] stop there, so the old
              popups never open as well while that code is still on the site.
          New words: WORDS.subscribe (HC-P-CB-9); the four link words
          ASKS (HC-P-CBS9e-2). CSS unchanged (ix-shell-v1_0_13.css).
   v1.0.17 (4 Nov 2026, S9d) ONE PAGE, TWO NAV ITEMS (Jeff, 4 Nov: "Current
          issue, Past issues, Articles"). A nav link may carry a #view after
          its address, e.g. the title's nav line
          "Articles | {page:archives}#articles" (the Worker passes the #
          through untouched). Three changes:
          1 · WHICH ITEM IS LIT. An item is "here" when its address AND its
              #view match the page; when no item matches the #view, the
              address alone decides (as v1.0.16). So on Archives "Past
              issues" is lit with no #view and "Articles" with #articles.
          2 · SAME-PAGE CLICKS. A nav or footer link to this same address
              with another #view no longer reloads: the shell swaps the
              #view in place (no history step, as the Archives tabs do),
              closes the phone menu, goes to the top and tells the page
              (hashchange). The lit item follows.
          3 · IXShell.plate(name, sub) lets a page script reword the band
              (plain bands only, not franchise art), and IXShell.here()
              re-lights the nav after a page changes its own #view; the
              page fires "ixs:view" on document, which does the same.
   v1.0.16 (4 Nov 2026, S9c) THE TAB (Jeff, 4 Nov): every page readers see
          shows the title's name and icon in the browser tab, from /site, so
          no template needs its own favicon embed. Tab text: the title's
          name (site.title.name); on an article "<page title> · <name>".
          Icon: site.title.favicon (ix-issue-data v1.0.147+, TITLES); with an
          older Worker the icon is left as the page has it.
   v1.0.15 (3 Nov 2026, Code-Built Site S9b · Site Ads): the right rail and the
     drawn signal. Pairs with ix-shell-v1_0_12.css and ix-site-ads-v1_0_0.
     1 · THE RAIL. Every column gets an empty <aside class="ixs-rail" hidden>
         after the paper. ix-site-ads fills it at 1080px and wider and shows
         it; the CSS then sets the paper and the rail side by side under the
         plate (the plate and paper stay one card; the rail sits on the page
         colour, its top level with the paper's). An article keeps its 760
         reading column; the rail is added beside it. A page with no
         approved sidebars keeps the rail hidden and looks exactly as
         v1.0.14. The issue page never gets a rail (its banners rotate
         inside the issue, ix-ba-rotate).
     2 · THE DRAWN SIGNAL. When a page script's promise settles with the page
         drawn (the article: when ix-article has laid it out), the shell
         fires "ixs:drawn" on document with detail { kind, site, paper, rail,
         title } and keeps the same object at IXShell.drawn, so a script
         loaded later still finds it. Fired once per page. title is the
         TITLES slug from /site. Not fired on the issue page, Home, or when
         the page did not draw.
     3 · IXShell.rail is the rail element (null before start).
   v1.0.14 (29 Oct 2026, Image Fields S1): two fixes on article pages.
     1 · CHANGES SHOW ON THE FIRST VISIT. The article was laid out from the
         copy of /site kept in the browser from the reader's last visit, and
         never laid out again when the fresh answer came, so any change
         (lead photo, byline, sponsor) showed one visit late. Found when
         Meet Mila kept Webflow's photo after the Worker sent the Uploadcare
         one. Now the article waits for the fresh answer; the kept copy
         still draws the nav, plate and colours at once, and is used for the
         article only when /site fails. The words stay under the loading bar
         meanwhile, as v1.0.13 (the Worker keeps pages ready, so this is
         normally well under a second).
     2 · THE ASSET WORKBENCH PREVIEW. The Workbench frames the page through
         inbxify-preview-proxy, at <proxy>/?url=<real address>, so the page's
         own address had no slug: /site?article= went out blank (400) and the
         preview showed no photo, plate or byline. The shell now takes the
         page address from that url parameter when the page is served from
         another origin (pageUrl). Used for the slug, ?title= and the
         current-page check in the nav. Hardcoded: the parameter name
         (HC-P-IF1-4), the proxy's contract.
   v1.0.13 (29 Oct 2026, Code-Built Site S7): the article's raw words never
     show while the page data is still coming. v1.0.12 showed them after 6
     seconds whatever happened, so a slow first build (Magnolia, about 10
     seconds) showed the old unstyled layout for several seconds before the
     real design. Now they show only when /site fails, when the article
     layout fails, or after 20 seconds (HC-P-CBS7-1, was 6). The loading bar
     stays up until then. Pages are now kept ready by the Data Worker
     (ix-issue-data v1.0.120+), so a reader rarely waits at all. Pairs with
     ix-shell-v1_0_11.css (unchanged; its 6-second rule covers only a shell
     that never starts).
   v1.0.12 (29 Oct 2026, Code-Built Site S7): no raw page while loading.
     1 · Before the shell starts, Webflow's own markup is hidden by the CSS
         (ix-shell-v1_0_11.css: html without .ixs-on). The shell adds
         .ixs-on to <html> the moment it starts, so from then on the page
         behaves exactly as v1.0.11. If this script never runs, the CSS
         shows the page anyway after 6 seconds.
     2 · Article page: the server text is still moved into the paper at
         once (search engines and the fallback keep it), but it stays
         hidden under the loading bar (.ixs-paper--wait) until ix-article
         has laid it out. It is shown as soon as the layout finishes, when
         /site fails (the words then show as they are, as before), or after
         6 seconds whatever happens (HC-P-CBS7-1). This reverses the
         v1.0.2 "nothing is hidden" choice for the waiting moment only.
     3 · VERSION reads 1.0.12 (it had been left at 1.0.9).
     Pairs with ix-shell-v1_0_11.css.
   v1.0.11 (29 Oct 2026, Code-Built Site S6): franchise treatment 3, the
     mascot band. When the Worker (v1.0.115+) carries site.franchise.mascot,
     the band becomes .ixs-band--mascot: the mascot in a round badge that
     straddles the plate rule and the band, the wordmark (site.franchise.
     wordmark, else the franchise name in the display face) and the
     standfirst (site.franchise.description) to its right, left aligned;
     centred and stacked on phones. site.franchise.bandColor, when set,
     fills the band and the badge (the art's own colour); the text turns
     light on a dark colour. No mascot: the art band of v1.0.10. No art
     either: the Accent band. Pairs with ix-shell-v1_0_10.css.
   v1.0.10 (28 Oct 2026, Code-Built Site S6): the franchise art band.
     On a franchise page whose Worker answer carries site.franchise.art,
     the Accent band is replaced by the art (.ixs-band--art): the franchise
     art, scaled to the band's height, never cropped, on the title's paper
     colour, with the franchise name as a hidden h1 for readers and search
     engines. Franchises without art keep the Accent band exactly as v1.0.9
     drew it (plate, then the section's name, then paper: the frame rule
     holds everywhere). Before /site answers, a franchise page's band is
     empty rather than the literal "{franchise}". Pairs with
     ix-shell-v1_0_9.css (or v1_0_8: the art band then falls back to its
     own inline sizing). Jeff: mockup D, 28 Oct 2026.
   v1.0.9 (28 Oct 2026, Code-Built Site S6): the franchise page
     (data-kind="franchise"). The page line carries data-title = the
     PRODUCT LIBRARY slug (the page's own last path part when absent); the
     title comes from ?title=<TITLES or TITLES-ADMIN slug> on the address
     (the article page's "See more" link carries it), else the Worker's
     choice. The shell asks /site?franchise=<slug>&title=<key> (Worker
     v1.0.112+), paints the franchise name on the Accent band with the
     title's name under it, and hands site.franchise to the page script
     (ix-franchise). The remembered logo (v1.0.8) is keyed by that title.
     Pairs with ix-shell-v1_0_7.css (unchanged).
   v1.0.8 (28 Oct 2026, Code-Built Site S5): the title's logo and name are
     remembered in the browser on their own (localStorage ixs-logo:<title>)
     each time /site answers, on any page of the title. A page whose line
     carries no data-logo (Archives: the ARCHIVES field TITLE is plain text
     holding the TITLES id, so the CMS cannot bind the logo) draws the
     remembered logo at once when the reader has seen any page of the
     title before. A first-ever visit still waits for /site. Pairs with
     ix-shell-v1_0_7.css (unchanged).
   v1.0.7 (28 Oct 2026, Code-Built Site S5, Jeff's phone review):
     1 · The masthead logo shows at once. The page line may carry
         data-logo (the TITLES logo on Main, from the page's own CMS
         binding) and data-name; the plate draws them before /site answers,
         and /site's values replace them when they differ. No cache needed
         on a first visit.
     2 · The phone menu sits above everything the page hosts (nav z-index
         raised; the menu panel and dim get their own stacking).
     3 · A hosted page (the old issue layout) is clipped to the paper: it
         can no longer push past the card's edge.
   v1.0.6 (28 Oct 2026, Code-Built Site S5): the shell's modal is opened
     to page scripts: IXShell.modal(title, sub) returns { body, close,
     onClose(fn) }. Archives and the Directory use it on phones for the
     search and filter sheets. Nothing else changes.
   v1.0.5 (28 Oct 2026, Code-Built Site S5): click feedback on every shell
     link that leaves the page (nav, phone menu, footer, logo, Back links):
     the link gets a small drawn Accent ring after its words and the nav
     shows a thin Accent line travelling along its top until the next page
     paints. Nothing to load: the ring and the line are CSS. Cleared on
     pageshow (Back button / bfcache) and by an 8-second fail-safe.
   -- v1.0.4 notes --
   INBXIFY · Site shell · every public title page drawn in code.
   Pairs with ix-shell-v1_0_4.css. Needs ix-issue-data v1.0.108+ (design.fontHeader;
   older Workers still work, the band then uses the UI font).
   Code-Built Site S2, 28 Oct 2026. v1.0.1: S3. v1.0.2: S4. v1.0.3 and v1.0.4: S5, 28 Oct 2026.

   v1.0.4 · THE DIRECTORY PAGE (data-kind="directory")
     The band reads "Local Business Directory" over "Local businesses ·
     <title name>". The page script ix-directory draws the paper. Nothing
     else changes from v1.0.3.

   v1.0.3 · THE PLATE BAND (Idea C, Jeff 28 Oct 2026)
     The plate is two rows: the logo and Accent dot rule on Main, then an
     Accent band across the full width with the page name (capitals, the
     title's Page Header Font) and the short line under it, in Main.
     Page Header Font: TITLES "Page Header Font" (design.fontHeader); empty
     = the title's UI font. Loaded from Google Fonts with the other fonts.
     Article band: "Back to the issue" on the left, the issue's date on the
     right, same size and weight; no issue number (a reader from the email
     already knows the issue; the date tells a later visitor how old it is).
     Phones: two centred lines, the way back on top. No link when the issue
     has no address; the date alone, centred.
     Issue page: unchanged. The new web page has no shell plate (the
     issue's own nameplate, circle and watermark are the plate). The old
     layout gets the band with "No. 122" and the date.
     THE BACK ARROW: every Back link is drawn by one helper (backLink, also
     IXShell.back(href, text) for page scripts): a small drawn arrow,
     centred on the letters by flex, whatever the font. No typed arrow
     character anywhere (fonts draw it at different heights).

   v1.0.2 · THE ARTICLE PAGE (data-kind="article")
     The ARTICLES template keeps four bound Webflow elements inside one
     Div (the server text: headline, writer, main image, body), so search
     engines read the words. #ix-page names that Div in data-content.
     The shell moves it into the paper at once, before the Worker answers,
     so the reader sees the words straight away. The article page script
     (ix-article) then lays it out. If the Worker or the page script fails,
     the words stay on the paper; nothing is hidden.
     Plate (A1 A): logo, Accent dot rule, then one line: "No. 122 · October
     11, 2026" on the left, "Back to the issue" in Accent on the right
     (two centred lines on phones, M3 A). The issue is the article's newest
     edition (/site?article= article.latest). No issue line when there is
     none. Column 760 on paper (A2 A). No nav label on an article (M4 A).
     The title is found from the article: /site?article=<the page's slug>.

   v1.0.1 · THE ISSUE PAGE (data-kind="issue")
     The Issue template keeps its Webflow content: the new web page (the
     Embed bound to Web Render HTML) and the old layout, one of them shown
     by the NEWSLETTER uses-legacy switch (conditional visibility). The page
     code names three things, so no Webflow class is typed in this file:
       data-content  the element that holds both (moved into the paper)
       data-web      what marks the new web page inside it
       data-legacy   the old layout inside it
     The shell moves data-content into its paper at once (no waiting for
     the Worker) and looks at what Webflow left showing:
       new web page  no shell plate (the issue's own nameplate is the
                     plate), no paper card;
       old layout    the standard plate: logo, dot rule, "No. 122", date;
       neither       a plain message, and the reason in the console.
     The title is found from the issue: /site?issue=<the page's slug>.
     If the switch and what Webflow shows disagree, the console says so.
     A hosted page keeps its own styles (ix-shell-v1_0_2.css).

   WHAT IT DRAWS (into <div id="ix-root">, the only element on the page)
     Nav (N1 A)        one centred row; the current page in Accent.
     Phone nav (N2 A)  ☰ Menu on the left, the current page on the right;
                       the menu opens as a full-width panel under the bar,
                       page behind dimmed, tap outside closes.
     Plate             logo on Main, Accent dot rule, page name, short line.
     Paper             the page's own content, drawn by its page script.
     Footer (FT B)     logo + description; page links; the publisher with
                       photo, phone, email and "Advertise with us" (opens
                       Contact with Advertising chosen); © line, Powered by.
     Contact (C1, C2)  one column, publisher strip on top; Turnstile;
                       honest Sent and Didn't send states.
     Sign in (SI)      email + password through Memberstack; no title or
                       publisher name. After sign in Memberstack's own
                       redirect for the member is followed; with none, the
                       page reloads where it was. Signed in, the nav item
                       reads Log out.
     Loading (L1 A)    nav and plate at once, Accent progress bar and grey
                       lines on paper until the content arrives.

   THE PAGE (body custom code, before this script)
     <div id="ix-page" hidden data-kind="archives"></div>
     data-kind  archives | directory | home | issue | article
     data-title optional; the page's own last path part when absent.
     Home (data-kind="home") is the title's front page (v1.0.40, ix-front).

   PAGE SCRIPTS
     IXShell.page(kind, function (paper, site) { ...; return promise; })
     The shell shows its loader until the promise settles; a rejected
     promise shows a plain message in the paper. IXShell.worker is the
     data Worker's address.

   EVERY VALUE COMES FROM /site (TITLES, TITLES-ADMIN, PUBLISHERS, the
   platform nav). Nothing is typed per title. Missing values are named in
   the browser console ([ix-shell]) and left out, never made up.
   A copy of the /site answer is kept in the browser (localStorage) so a
   return visit draws at once; it is refreshed on every visit. Home never
   uses the copy.

   HARDCODING (provisional, Code-Built Site S2)
     HC-P-CB-2  the Worker address (WORKER).
     HC-P-CB-3  the 991px phone break (PHONE, matches the CSS).
     HC-P-CB-9  the words on the shell (WORDS) and the page names (PAGES).
     HC-P-CB-12 Turnstile's script address; the Contact purposes (WORDS.purposes).
*/
(function () {
  'use strict';
  if (window.IXShell) return;

  var VERSION = '1.0.53';
  var TAB_KINDS = { archives: 1, directory: 1, franchise: 1, issue: 1, article: 1 };   // v1.0.48: every page but home                  // HC-P-SH46-1 · v1.0.46: pages named by the hanging tab
  var REVEAL_MS = 20000;   // HC-P-CBS7-1 · v1.0.13: longest the article words stay hidden while /site is still answering (was 6000)
  var WORKER = 'https://ix-issue-data.jeff-2cd.workers.dev';                    // HC-P-CB-2
  var PHONE = 991;                                                               // HC-P-CB-3
  var TURNSTILE = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';   // HC-P-CB-12
  var STORE = 'ixs-site:';
  var LOGO = 'ixs-logo:';   // v1.0.8: the title's logo and name, keyed by title slug
  var ASKS = ['subscribe', 'bookmark', 'contact', 'signin'];                    // v1.0.18, HC-P-CBS9e-2: ?<word>=true opens that window
  var asked = (function () {   // v1.0.18: read and remove at once, before the old site-wide code looks
    try {
      var u = new URL(location.href), got = null;
      ASKS.forEach(function (k) { if (u.searchParams.get(k) === 'true') { if (!got) got = k; u.searchParams.delete(k); } });
      if (got && window.history && history.replaceState) history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      return got;
    } catch (e) { return null; }
  })();
  var WORDS = {                                                                  // HC-P-CB-9
    menu: 'Menu',
    ourTitles: 'Our titles',                                                     // v1.0.36
    more: function (pub) { return 'More from ' + pub; },                         // v1.0.36
    closeMenu: 'Close menu',
    close: 'Close',
    logout: 'Log out',
    newsletter: 'The newsletter',
    publisher: 'Publisher',
    advertise: 'Advertise with us',
    rights: function (year, title, pub) { return '\u00a9 ' + year + ' ' + title + (pub ? ' \u00b7 ' + pub : ''); },
    powered: 'Powered by INBXIFY',
    poweredHref: 'https://inbxify.com',
    failed: 'This page could not load. Please refresh in a moment.',
    contact: {
      title: 'Get in touch', name: 'Name', email: 'Email', phone: 'Phone', company: 'Company',
      namePh: 'Your full name', emailPh: 'you@example.com', phonePh: '(201) 555-0123', companyPh: 'Optional',
      about: 'What can we help with?', comments: 'Comments', commentsPh: 'Tell us a little more',
      send: 'Send', sending: 'Sending', again: 'Try again',
      needName: 'Please give your name.', needEmail: 'Please give a working email address.', needMsg: 'Please write a message.',
      waitCheck: 'One moment: the bot check is still running. Press Send again in a few seconds.',
      sentH: 'Thanks, it\u2019s on its way.',
      sentP: function (who, email) { return (who || 'The publisher') + ' will reply to ' + email + ', usually within a day.'; },
      failH: 'That didn\u2019t send.',
      failP: 'Nothing reached us. What you typed is still here. Try again, or email ',
      checkH: 'Check the form.'
    },
    purposes: ['Advertising', 'Story idea', 'General question', 'Other'],        // HC-P-CB-12
    advertising: 'Advertising',
    subscribe: {                                                                 // v1.0.18
      title: 'Subscribe',
      lead: function (name) { return 'Get ' + name + ' in your inbox. It\u2019s free.'; },
      email: 'Email', emailPh: 'you@example.com', zip: 'Zip code', zipPh: '5 digits',
      fine: 'We never share your email. Unsubscribe from any issue.',
      go: 'Subscribe', going: 'Sending', again: 'Try again',
      needEmail: 'Enter a full email address, like name@example.com.',
      needZip: 'Enter your 5-digit zip code.',
      doneH: 'Check your inbox.',
      doneP: function (name, email) { return 'We sent a link to ' + email + '. Click it to confirm, and ' + name + ' will start arriving.'; },
      failH: 'That didn\u2019t go through.',
      failP: 'Nothing was sent. What you typed is still here. Please try again in a moment.'
    },
    signin: {
      title: 'Sign in', email: 'Email', password: 'Password', go: 'Sign in', going: 'Signing in',
      forgot: 'Forgot your password?', show: 'Show password', hide: 'Hide password',
      noMs: 'Sign in is not available right now. Please try again in a moment.',
      bad: 'That email and password did not match. Please try again.',
      failH: 'Sign in didn\u2019t work.'
    }
  };
  var PAGES = {                                                                  // HC-P-CB-9
    archives: { name: 'Past Issues', sub: 'Every issue of {name}', tab: 'Past Issues', wait: 'Loading the archive' },   // v1.0.51 tab
    directory: { name: 'Local Business Directory', sub: 'Local businesses \u00b7 {name}', wait: 'Loading the directory' },   // v1.0.4
    home: { name: 'Home', sub: '', wait: 'Opening the front page' },   // v1.0.40, HC-P-TFP2-3; v1.0.41 name Home (the phone bar's label)
    issue: { name: 'Current issue', pastName: 'Past Issue', date: '{date}',   // v1.0.51 pastName
             toCurrent: 'Current issue \u2192', wait: 'Opening the issue',   // v1.0.25: split band; v1.0.23: no sub
             none: 'This issue\u2019s web page is not ready yet.' },      // v1.0.1
    article: { name: '', date: '{date}', back: 'Back to the issue', toCurrent: 'Go to Current Issue', wait: 'Opening the article',   // toCurrent v1.0.29   // v1.0.12 wait   // v1.0.3: no issue number; arrow drawn
               none: 'This article could not be found on the page.' },    // v1.0.2
    franchise: { name: '{franchise}', sub: '{name}', wait: 'Loading the section' }   // v1.0.9
  };

  var doc = document, root, pageEl, kind, slug, site = null, pages = {}, ran = false;
  var titleKey = '';   // v1.0.9: ?title= on a franchise page
  var nodes = {};
  var hosted = '';   // v1.0.1 issue: 'web' | 'legacy' | 'none'; v1.0.2 article: 'article' | 'none'
  var siteFailed = false;
  var articleReady = false;   // v1.0.14: the article is laid out from the fresh /site answer (or after /site fails), never the kept copy
  var PREVIEW = (function () { try { return window.name === 'ix-preview'; } catch (e) { return false; } })();   // v1.0.38: the Asset Preview's frame
  var PROXY_PARAM = 'url';    // HC-P-IF1-4 · v1.0.14: inbxify-preview-proxy serves a page at <proxy>/?url=<real address>
  function pageUrl() {        // v1.0.14: the page's real address, also inside the Workbench preview
    try {
      var p = new URLSearchParams(location.search).get(PROXY_PARAM);
      if (p) {
        var u = new URL(p);
        if (/^https?:$/.test(u.protocol) && u.origin !== location.origin) return u;
      }
    } catch (e) {}
    return new URL(location.href);
  }
  var waitTimer = null;   // v1.0.12: article reveal fail-safe   // v1.0.2: /site did not answer (article pages still lay out their words)

  /* ── helpers ── */
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safeHref(u) { u = String(u || '').trim(); return /^(https?:|mailto:|tel:|\/)/i.test(u) ? u : ''; }
  function link(cls, href, text) { var h = safeHref(href); var a = el(h ? 'a' : 'span', cls, text); if (h) a.href = h; return a; }
  function btn(cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; }
  function svg(path, vb) {
    var s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', vb || '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = path; return s;
  }
  function issueOf() {   // v1.0.2: the issue page's issue, or an article's newest edition
    return (site && (site.issue || (site.article && site.article.latest))) || {};
  }
  function fill(t) {
    var i = issueOf();
    return String(t || '').replace('{name}', (site && site.title && site.title.name) || '')
      .replace('{franchise}', (site && site.franchise && site.franchise.name) || '')   // v1.0.9
      .replace('{no}', i.no || '').replace('{date}', i.date || '');
  }
  /* v1.0.3 · one Back link everywhere: drawn arrow, centred on the letters */
  var ARROW = '<path d="M17 7H2M7 1.5 1.5 7 7 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  function backLink(href, text, cls) {
    var a = link('ixs-back' + (cls ? ' ' + cls : ''), href, null);
    a.appendChild(svg(ARROW, '0 0 18 14'));
    a.appendChild(el('span', null, text));
    return a;
  }
  function isPhone() { return window.matchMedia('(max-width:' + PHONE + 'px)').matches; }
  function warn(m) { try { console.warn('[ix-shell] ' + m); } catch (e) {} }
  function samePath(href) {
    var a = String(href || '').replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase();
    var b = pageUrl().pathname.replace(/\/+$/, '').toLowerCase();   // v1.0.14
    return !!a && a === b;
  }
  function lock(on) { doc.documentElement.classList.toggle('ixs-lock', !!on); }

  /* ── colours and fonts from /site ── */
  function applyDesign(d) {
    if (!d) return;
    var shared = !!(window.IxTitleDesign && typeof window.IxTitleDesign.apply === 'function');   // v1.0.30
    if (shared) window.IxTitleDesign.apply(d);
    else warn('ix-title-design is not on this page: the shell sets the title\'s look itself (no link colours).');
    var ch = d.chains || {};                                                                       // v1.0.30
    if (ch.fontUi) root.style.setProperty('--ixs-ui', ch.fontUi);
    if (ch.fontDisplay) root.style.setProperty('--ixs-display', ch.fontDisplay);
    if (ch.fontBody) root.style.setProperty('--ixs-body', ch.fontBody);
    if (ch.fontHeader || ch.fontUi) root.style.setProperty('--ixs-head', ch.fontHeader || ch.fontUi);
    if (shared) return;   // colours and fonts were written and loaded by ix-title-design
    var s = doc.documentElement.style;
    var map = { main: '--ix-t-main', accent: '--ix-t-accent', highlight: '--ix-t-highlight', paper: '--ix-t-paper',
                text: '--ix-t-text', accent2: '--ix-t-accent2', footer: '--ix-t-footer' };
    Object.keys(map).forEach(function (k) { if (d[k]) s.setProperty(map[k], d[k]); });
    var fam = function (f, fb) { return f ? "'" + f + "', " + fb : fb; };
    root.style.setProperty('--ixs-ui', ch.fontUi || fam(d.fontUi, "'Avenir Next', Avenir, 'Segoe UI', Arial, sans-serif"));
    root.style.setProperty('--ixs-display', ch.fontDisplay || fam(d.fontDisplay, "Georgia, 'Times New Roman', serif"));
    root.style.setProperty('--ixs-body', ch.fontBody || fam(d.fontBody, "Georgia, 'Times New Roman', serif"));
    root.style.setProperty('--ixs-head', ch.fontHeader || ch.fontUi || fam(d.fontHeader || d.fontUi, "'Avenir Next', Avenir, 'Segoe UI', Arial, sans-serif"));   // v1.0.3: Page Header Font, else UI
    var list = [d.fontDisplay, d.fontBody, d.fontUi, d.fontHeader].filter(Boolean)
      .filter(function (f, i, a) { return a.indexOf(f) === i; })
      .map(function (f) { return f.replace(/ /g, '+') + ':400,500,600,700'; });
    if (list.length && !doc.getElementById('ixs-fonts')) {
      var l = el('link'); l.id = 'ixs-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css?family=' + list.join('|') + '&display=swap';
      doc.head.appendChild(l);
    }
  }

  /* ── nav ── */
  function drawNav() {
    var nav = nodes.nav;
    nav.textContent = '';
    nav.classList.remove('ixs-open');
    var row = el('nav', 'ixs-row'); row.setAttribute('aria-label', 'Main');
    var bar = el('div', 'ixs-bar');
    var mbtn = btn('ixs-mbtn');
    mbtn.setAttribute('aria-expanded', 'false');
    mbtn.appendChild(svg('<path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'));
    mbtn.appendChild(doc.createTextNode(WORDS.menu));
    var here = el('span', 'ixs-pc-name');
    bar.appendChild(mbtn); bar.appendChild(here);
    var menu = el('div', 'ixs-menu'); menu.id = 'ixs-menu'; mbtn.setAttribute('aria-controls', 'ixs-menu');
    var dim = el('div', 'ixs-dim'); dim.setAttribute('aria-hidden', 'true');
    nav.appendChild(row); nav.appendChild(bar); nav.appendChild(menu); nav.appendChild(dim);

    var items = (site && site.nav) || [];
    var hereLabel = '', hereItem = hereOf(items);                               // v1.0.17
    items.forEach(function (it) {
      if (it.action === 'signin' || it.action === 'logout') return;              // v1.0.27: sign in lives in the footer
      var isHere = !!hereItem && it === hereItem;
      if (isHere) hereLabel = it.label;
      [row, menu].forEach(function (host) {
        var cls = host === row ? 'ixs-it' : 'ixs-mi';
        var node;
        if (it.sections && it.sections.length) {                                 // v1.0.27: the Sections drop-down
          var wrap = el('div', host === row ? 'ixs-dd' : 'ixs-mdd');
          node = btn(cls + ' ixs-ddb', it.label);
          node.setAttribute('aria-haspopup', 'true'); node.setAttribute('aria-expanded', 'false');
          node.appendChild(svg('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'));
          var pane = el('div', host === row ? 'ixs-ddp' : 'ixs-mddp');
          it.sections.forEach(function (sp) {
            var a = link(host === row ? 'ixs-ddi' : 'ixs-mddi', sp.href, sp.name);
            if (samePath(sp.href)) { a.classList.add('ixs-here'); a.setAttribute('aria-current', 'page'); }
            pane.appendChild(a);
          });
          wrap.appendChild(node); wrap.appendChild(pane);
          if (isHere) node.classList.add('ixs-here');
          host.appendChild(wrap);
          return;
        }
        if (it.href) { node = link(cls, it.href, it.label); if (isHere) node.setAttribute('aria-current', 'page'); }
        else { node = btn(cls, it.label); node.setAttribute('data-ixs-action', it.action); }
        if (isHere) node.classList.add('ixs-here');
        host.appendChild(node);
      });
    });
    here.textContent = hereLabel || (site && PAGES[kind] ? fill(PAGES[kind].name) : '');

    signinState();
  }

  /* ── v1.0.36 · the title switcher strip (A) ── */
  function switcherList() {
    var l = (site && Array.isArray(site.switcher)) ? site.switcher : [];
    l = l.filter(function (x) { return x && x.name && safeHref(x.href); });
    return l.length >= 2 ? l : [];
  }
  function drawStrip() {
    var st = nodes.strip; if (!st) return;
    st.textContent = '';
    st.classList.remove('ixs-open');
    var list = switcherList();
    st.hidden = !list.length;
    if (!list.length) return;
    var inner = el('div', 'ixs-tsw-in');
    var pub = (site.publisher && site.publisher.name) || '';
    inner.appendChild(el('span', 'ixs-tsw-p', pub));
    var row = el('nav', 'ixs-tsw-l'); row.setAttribute('aria-label', pub ? WORDS.more(pub) : WORDS.ourTitles);
    var tog = btn('ixs-stog', WORDS.ourTitles);
    tog.setAttribute('aria-expanded', 'false'); tog.setAttribute('aria-controls', 'ixs-spane');
    tog.appendChild(svg('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'));
    var pane = el('div', 'ixs-spane'); pane.id = 'ixs-spane';
    list.forEach(function (x) {
      [row, pane].forEach(function (host) {
        var a = link('', x.href, x.name);
        if (x.here) { a.classList.add('ixs-here'); a.setAttribute('aria-current', 'page'); }
        host.appendChild(a);
      });
    });
    inner.appendChild(row); inner.appendChild(tog);
    st.appendChild(inner); st.appendChild(pane);
  }
  function wireStrip() {
    var st = nodes.strip;
    st.addEventListener('click', function (e) {
      if (!e.target.closest('.ixs-stog')) return;
      var on = !st.classList.contains('ixs-open');
      st.classList.toggle('ixs-open', on);
      var b = st.querySelector('.ixs-stog'); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !st.classList.contains('ixs-open')) return;
      st.classList.remove('ixs-open');
      var b = st.querySelector('.ixs-stog'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); }
    });
  }

  /* v1.0.17 · the item this page is: address and #view, else address alone */
  function viewOf(href) { var i = String(href || '').indexOf('#'); return i < 0 ? '' : String(href).slice(i + 1).toLowerCase(); }
  function hereOf(items) {
    var now = String(location.hash || '').replace(/^#/, '').toLowerCase();
    var same = items.filter(function (it) { return it.href && samePath(it.href); });
    if (!same.length) {                                                           // v1.0.27: a franchise page lights Sections
      var dd = items.filter(function (it) { return it.sections && it.sections.some(function (sp) { return samePath(sp.href); }); })[0];
      if (dd) return dd;
    }
    var hit = same.filter(function (it) { return viewOf(it.href) === now; })[0]
        || same.filter(function (it) { return !viewOf(it.href); })[0]
        || same[0] || null;
    if (hit) return hit;
    // v1.0.26 · pages no nav item names: a past issue lights Past issues, an article lights Articles
    var arch = items.filter(function (it) { return it.href && /archives/i.test(it.href); });
    if (kind === 'article') return arch.filter(function (it) { return viewOf(it.href) === 'articles'; })[0] || arch[0] || null;
    if (kind === 'issue') return arch.filter(function (it) { return !viewOf(it.href); })[0] || arch[0] || null;
    return null;
  }
  function relight() { if (site && nodes.nav) { var open = nodes.nav.classList.contains('ixs-open'); drawNav(); if (open) menuOpen(true); } }

  /* Nav events: attached once; the nav's contents are redrawn freely. */
  function menuOpen(on) {
    var nav = nodes.nav, b = nav.querySelector('.ixs-mbtn');
    nav.classList.toggle('ixs-open', !!on);
    if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function wireNav() {
    var nav = nodes.nav;
    function ddClose() { nav.querySelectorAll('.ixs-dd.ixs-on, .ixs-mdd.ixs-on').forEach(function (d) {
      d.classList.remove('ixs-on'); var b = d.querySelector('.ixs-ddb'); if (b) b.setAttribute('aria-expanded', 'false'); }); }
    nav.addEventListener('click', function (e) {
      var ddb = e.target.closest('.ixs-ddb');                                     // v1.0.27: the Sections drop-down
      if (ddb) { var d = ddb.parentNode, on = d.classList.contains('ixs-on'); ddClose(); if (!on) { d.classList.add('ixs-on'); ddb.setAttribute('aria-expanded', 'true'); } return; }
      if (!e.target.closest('.ixs-ddp')) ddClose();
      if (e.target.closest('.ixs-mbtn')) { menuOpen(!nav.classList.contains('ixs-open')); return; }
      if (e.target.closest('.ixs-dim')) { menuOpen(false); return; }
      var a = e.target.closest('[data-ixs-action]');
      if (a) { e.preventDefault(); menuOpen(false); act(a.getAttribute('data-ixs-action')); return; }
      if (e.target.closest('.ixs-menu a')) menuOpen(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') ddClose();                                          // v1.0.27
      if (e.key !== 'Escape' || !nav.classList.contains('ixs-open')) return;
      menuOpen(false);
      var b = nav.querySelector('.ixs-mbtn'); if (b) b.focus();
    });
    window.addEventListener('resize', function () { if (!isPhone()) menuOpen(false); });
    doc.addEventListener('click', function (e) { if (!nav.contains(e.target)) ddClose(); });   // v1.0.27
    nav.addEventListener('mouseenter', function (e) {                                          // v1.0.27: a mouse opens the row's drop-down on hover
      var d = e.target.closest && e.target.closest('.ixs-dd'); if (!d || isPhone() || d.querySelector('.ixs-ddb.ixs-going')) return;   // v1.0.54: stays shut while the page loads
      d.classList.add('ixs-on'); d.querySelector('.ixs-ddb').setAttribute('aria-expanded', 'true');
    }, true);
    nav.addEventListener('mouseleave', function (e) {
      var d = e.target.closest && e.target.closest('.ixs-dd'); if (!d || isPhone()) return;
      d.classList.remove('ixs-on'); d.querySelector('.ixs-ddb').setAttribute('aria-expanded', 'false');
    }, true);
  }

  /* ── click feedback (v1.0.5) ──
     Any shell link that leaves this page: nav row, phone menu, footer,
     logo, Back links. Skipped for modified clicks (new tab), other
     targets, mailto/tel, and links to the page we are already on. */
  var GO_MS = 8000;                                                              // HC-P-CB-25
  var goTimer = null, goLink = null;
  function going(a) {
    goDone();
    var dd = a.closest('.ixs-dd');                                              // v1.0.54: a section: "Sections" carries the ring, in the arrow's place
    if (dd) { dd.classList.remove('ixs-on'); dd.querySelector('.ixs-ddb').setAttribute('aria-expanded', 'false'); }
    goLink = dd ? dd.querySelector('.ixs-ddb') : a;
    goLink.classList.add('ixs-going');
    var ring = el('span', 'ixs-ring'); ring.setAttribute('aria-hidden', 'true');
    goLink.appendChild(ring);
    nodes.nav.classList.add('ixs-nav--busy');
    var pn = nodes.nav.querySelector('.ixs-pc-name');
    if (pn && isPhone()) {   // phone: the bar names where we are going and carries the ring (the menu has closed)
      pn.setAttribute('data-was', pn.textContent); pn.textContent = a.textContent;
      var r2 = el('span', 'ixs-ring'); r2.setAttribute('aria-hidden', 'true'); pn.appendChild(r2);
    }
    goTimer = setTimeout(goDone, GO_MS);
  }
  function goDone() {
    if (goTimer) { clearTimeout(goTimer); goTimer = null; }
    if (goLink) {
      goLink.classList.remove('ixs-going');
      var r = goLink.querySelector('.ixs-ring'); if (r) r.remove();
      goLink = null;
    }
    nodes.nav.classList.remove('ixs-nav--busy');
    var pn = nodes.nav.querySelector('.ixs-pc-name');
    if (pn && pn.hasAttribute('data-was')) { pn.textContent = pn.getAttribute('data-was'); pn.removeAttribute('data-was'); }   // also drops its ring
  }
  function wireGoing() {
    root.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest('a[href]');
      if (!a || !root.contains(a)) return;
      if (!a.closest('.ixs-tsw, .ixs-nav, .ixs-foot, .ixs-plate, .ixs-band, .ixs-back, .ixs-logo')) return;   // v1.0.36 strip
      if (a.target && a.target !== '_self') return;
      var h = a.getAttribute('href') || '';
      if (/^(mailto:|tel:|#)/i.test(h)) return;
      if (samePath(h)) {                                                        // v1.0.17: another view of this page
        e.preventDefault();
        menuOpen(false);
        var v = viewOf(h), u = location.pathname + location.search + (v ? '#' + v : '');
        if (String(location.hash || '').replace(/^#/, '').toLowerCase() !== v) {
          try { history.replaceState(null, '', u); } catch (x) {}
          try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (x) { window.dispatchEvent(new Event('hashchange')); }
        }
        window.scrollTo(0, 0);
        relight();
        return;
      }
      going(a);
    });
    window.addEventListener('hashchange', relight);                            // v1.0.17
    doc.addEventListener('ixs:view', relight);                                  // v1.0.17
    window.addEventListener('pageshow', goDone);
    window.addEventListener('pagehide', goDone);
  }

  function act(action, opts) {
    if (action === 'contact') openContact(opts || {});
    else if (action === 'signin') openSignin();
    else if (action === 'logout') logout();
    else if (action === 'subscribe') openSubscribe();                          // v1.0.18
    else if (action === 'bookmark') openHowto(findHowto(null));                 // v1.0.18
  }
  function runAsk() {   // v1.0.18: the window a ?<word>=true link asked for, once /site has answered
    if (PREVIEW) return;                                                       // v1.0.38: no window in the preview frame
    if (!asked || !site) return;
    var a = asked; asked = null;
    if (a !== 'bookmark') { act(a); return; }
    var tries = 0;
    (function look() { var p = findHowto(null); if (p) { openHowto(p); return; } if (++tries < 40) setTimeout(look, 250); })();   // the issue arrives after /site
  }

  /* ── plate ── */
  function earlyTitle() {   // v1.0.7: what the page itself knows before /site answers
    var g = function (a) { return ((pageEl && pageEl.getAttribute(a)) || '').trim(); };
    var t = { logo: g('data-logo'), name: g('data-name') };
    if (!t.logo && !t.name && kind !== 'issue' && kind !== 'article') {   // v1.0.8: the remembered logo (Archives)
      var lk = kind === 'franchise' ? titleKey : slug;   // v1.0.9: a franchise page's title is on the address
      if (lk) { try { var r = JSON.parse(localStorage.getItem(LOGO + lk) || 'null'); if (r && r.logo) t = r; } catch (e) {} }
    }
    return t;
  }
  function rememberLogo(s) {   // v1.0.8: keep the title's logo for pages the CMS cannot bind it on
    var t = s && s.title; if (!t || !t.slug || !safeHref(t.logo)) return;
    try { localStorage.setItem(LOGO + String(t.slug).toLowerCase(), JSON.stringify({ logo: t.logo, name: t.name || '' })); } catch (e) {}
  }
  function logoNode(cls) {
    var t = (site && site.title) || earlyTitle();
    var href = site && site.current && site.current.url;
    var a = link(cls, href, null);
    if (safeHref(t.logo)) { var i = el('img'); i.src = t.logo; i.alt = t.name || ''; a.appendChild(i); }
    else if (t.name) a.appendChild(el('span', 'ixs-logo-t', t.name));
    return a;
  }
  function splitStd(v) {                                                    // v1.0.43, HC-P-SH43-1: first sentence = the kicker
    v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); if (!v) return null;
    var m = /^(.*?)[.!?](?:\s+|$)(.*)$/.exec(v);
    return m && m[1] ? { kick: m[1].trim(), rest: m[2].trim(), full: v } : { kick: v, rest: '', full: v };
  }
  function drawPlate() {
    var p = nodes.plate, def = PAGES[kind] || {};
    p.textContent = '';
    p.appendChild(logoNode('ixs-logo'));
    if (TAB_KINDS[kind]) {                                                     // v1.0.46: no rule, no line, no band
      if (kind === 'issue' && site && issueOf().date) p.appendChild(el('div', 'ixs-pdate', fill(def.date)));   // v1.0.50: the week, in the masthead
      p.appendChild(drawTab());
      var f = kind === 'franchise' && site && site.franchise;                  // v1.0.47: the franchise art band is back
      if (f && (safeHref(f.mascot) || safeHref(f.art)) && nodes.bandRow) {
        nodes.bandRow.style.display = '';
        var fb = el('div', 'ixs-band'); placeBand(fb);
        if (safeHref(f.mascot)) drawMascotBand(fb, f); else drawArtBand(fb, f);
      } else if (kind === 'issue' || kind === 'article') {                       // v1.0.48: their bands stay (date, Back, Current issue →)
        nodes.bandRow.style.display = '';
        var ib = el('div', 'ixs-band'); placeBand(ib);
        if (kind === 'article') drawArticleBand(ib, def); else drawIssueBand(ib, def);
        if (!ib.firstChild && kind !== 'issue') { nodes.bandRow.textContent = ''; nodes.bandRow.style.display = 'none'; }   // v1.0.49: the issue's edge shows empty
      } else if (nodes.bandRow) { nodes.bandRow.textContent = ''; nodes.bandRow.style.display = 'none'; }
      return;
    }
    var sp = splitStd(site && site.title && site.title.standardPreview);   // v1.0.43
    var r = el('div', 'ixs-rule'); r.setAttribute('aria-hidden', 'true'); p.appendChild(r);
    if (sp) {                                                                // v1.0.45: both under the rule (D1)
      p.appendChild(el('div', 'ixs-std', sp.full));                         // desktop: the whole line
      p.appendChild(el('div', 'ixs-kick ixs-kick--top', sp.kick));          // phone: the kicker
    }
    if (kind === 'home') {                                                     // v1.0.41: no band on the front page
      if (nodes.bandRow) { nodes.bandRow.textContent = ''; nodes.bandRow.style.display = 'none'; }
      return;
    }
    var band = el('div', 'ixs-band');   // v1.0.3: the Accent band (Idea C)
    placeBand(band);                    // v1.0.22
    if (kind === 'article') { drawArticleBand(band, def); return; }
    if (kind === 'issue') { drawIssueBand(band, def); return; }   // v1.0.25
    if (kind === 'franchise' && site && site.franchise && safeHref(site.franchise.mascot)) { drawMascotBand(band, site.franchise); return; }   // v1.0.11
    if (kind === 'franchise' && site && site.franchise && safeHref(site.franchise.art)) { drawArtBand(band, site.franchise); return; }   // v1.0.10
    band.appendChild(el('h1', 'ixs-name', site ? fill(def.name) : (kind === 'issue' || kind === 'franchise' ? '' : def.name || '')));   // v1.0.10: no "{franchise}" before /site
    band.appendChild(el('div', 'ixs-sub', site ? fill(def.sub) : ''));
  }
  /* v1.0.46 · the hanging tab: one height on every page; words, or the franchise's own art */
  function tabLabel() {
    if (!site) return '';
    if (kind === 'franchise') return (site.franchise && site.franchise.name) || '';   // v1.0.47: the franchise's name, in words
    if (kind === 'issue') {                                                    // v1.0.51: one past newsletter is "Past Issue"
      var cur = site.current && safeHref(site.current.url);
      if (cur && !samePath(cur)) return PAGES.issue.pastName;
    }
    var it = hereOf(site.nav || []);
    if (kind === 'archives' && !(it && viewOf(it.href) === 'articles')) return PAGES.archives.tab;   // v1.0.51; v1.0.52: the list is "Newsletter Archive"
    return (it && !(it.sections && it.sections.length) && it.label) || fill((PAGES[kind] || {}).name);
  }
  function drawTab() {                                                          // v1.0.47: words on every tab page
    var t = el('div', 'ixs-tab');
    t.appendChild(el('h1', 'ixs-tab-t', tabLabel()));
    return t;
  }
  /* v1.0.22 · the band lives in its own row under the Lead slot, not in the plate */
  function placeBand(band) {
    if (nodes.bandRow) { nodes.bandRow.textContent = ''; nodes.bandRow.appendChild(band); }
    else nodes.plate.appendChild(band);
  }
  /* v1.0.10 · franchise art band: the art takes the Accent band's slot */
  function drawArtBand(band, f) {
    band.classList.add('ixs-band--art');
    bandColor(band, f);
    var i = el('img', 'ixs-art'); i.src = f.art; i.alt = f.name || ''; i.decoding = 'async';
    band.appendChild(i);
    band.appendChild(el('h1', 'ixs-name ixs-sr', f.name || ''));
  }
  /* v1.0.11 · treatment 3: badge, wordmark, standfirst */
  function drawMascotBand(band, f) {
    band.classList.add('ixs-band--art'); band.classList.add('ixs-band--mascot');
    bandColor(band, f);
    var m = el('img', 'ixs-mascot'); m.src = f.mascot; m.alt = ''; m.decoding = 'async';
    band.appendChild(m);
    var t = el('div', 'ixs-mascot-t'); band.appendChild(t);
    if (safeHref(f.wordmark)) {
      var w = el('img', 'ixs-wordmark'); w.src = f.wordmark; w.alt = f.name || ''; w.decoding = 'async';
      t.appendChild(w);
      t.appendChild(el('h1', 'ixs-name ixs-sr', f.name || ''));
    } else {
      t.appendChild(el('h1', 'ixs-name ixs-name--mascot', f.name || ''));
    }
    if (f.description) t.appendChild(el('p', 'ixs-stand', f.description));
  }
  /* the band takes the art's own colour when the franchise names one (HC-P-CB-38);
     a dark colour turns the band's text light */
  function bandColor(band, f) {
    var c = String(f.bandColor || '').trim();
    if (!/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%]+\)|[a-z]{3,20})$/i.test(c)) return;
    band.style.setProperty('--ixs-band-bg', c);
    var h = c.charAt(0) === '#' ? c.slice(1) : '';
    if (h.length === 3) h = h.split('').map(function (x) { return x + x; }).join('');
    if (h.length >= 6) {
      var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
      if ((r * 299 + g * 587 + b * 114) / 1000 < 128) band.classList.add('ixs-band--dark');
    }
  }

  /* v1.0.3 · article band: the way back on the left, the issue's date on the right */
  function drawArticleBand(band, def) {
    band.classList.add('ixs-band--split');
    var i = issueOf();
    if (!site) return;
    if (safeHref(i.url)) band.appendChild(backLink(i.url, def.back, 'ixs-bt'));
    else {
      band.classList.add('ixs-band--one');
      var cur = site.current && safeHref(site.current.url);                     // v1.0.29: in no issue
      if (cur && !i.date) { band.appendChild(backLink(cur, def.toCurrent, 'ixs-bt')); return; }
    }
    if (i.date) band.appendChild(el('span', 'ixs-bt ixs-bdate', fill(def.date)));
  }

  /* v1.0.25 · the issue page's band: current issue, or a past one with a way to the current */
  function drawIssueBand(band, def) {                                           // v1.0.49: option B, the thin gold edge
    band.classList.add('ixs-band--edge');
    if (!site) return;
    var cur = site.current && safeHref(site.current.url);
    if (cur && !samePath(cur)) band.appendChild(link('ixs-bt ixs-bcur', cur, def.toCurrent));   // a past issue: the way to the current one
  }

  /* ── loading ── */
  function drawWait() {
    var w = el('div', 'ixs-wait'); w.setAttribute('role', 'status');
    w.appendChild(el('span', 'ixs-wait-bar'));
    w.appendChild(el('span', 'ixs-wait-t', (PAGES[kind] && PAGES[kind].wait) || ''));
    [60, 44, 52].forEach(function (pc) { var s = el('div', 'ixs-sk'); s.style.width = pc + '%'; w.appendChild(s); });
    nodes.paper.textContent = '';
    nodes.paper.appendChild(w);
  }
  function message(text, linkHref, linkText) {
    nodes.paper.textContent = '';
    var m = el('p', 'ixs-msg', text);
    if (safeHref(linkHref) && linkText) { m.appendChild(doc.createTextNode(' ')); m.appendChild(link('', linkHref, linkText)); }
    nodes.paper.appendChild(m);
  }

  /* ── footer ── */
  function drawFooter() {
    var f = nodes.foot, t = site.title || {}, p = site.publisher || {};
    f.textContent = '';
    var others = switcherList().filter(function (x) { return !x.here; });     // v1.0.36: C, the footer band
    if (others.length) {
      var mo = el('div', 'ixs-more'); mo.setAttribute('data-ix-spot', 'switcher');
      mo.appendChild(el('p', 'ixs-fh', p.name ? WORDS.more(p.name) : WORDS.ourTitles));
      var mg = el('div', 'ixs-more-g');
      others.forEach(function (x) {
        var card = link('ixs-card', x.href, '');
        card.appendChild(el('b', null, x.name));
        if (x.about) card.appendChild(el('span', null, x.about));
        mg.appendChild(card);
      });
      mo.appendChild(mg); f.appendChild(mo);
    }
    var g = el('div', 'ixs-fgrid');
    var c1 = el('div');
    c1.appendChild(logoNode('ixs-flogo'));
    if (t.description) c1.appendChild(el('p', 'ixs-about', t.description));
    var c2 = el('div');
    c2.appendChild(el('p', 'ixs-fh', WORDS.newsletter));
    var lk = el('div', 'ixs-flinks');
    var si = null;
    (site.nav || []).forEach(function (it) {
      if (it.action === 'signin' || it.action === 'logout') { si = it; return; }      // v1.0.28: drawn on the base line
      if (it.sections) return;                                                        // v1.0.28: the Sections item stays in the nav
      if (it.href) lk.appendChild(link('', it.href, it.label));
      else { var b = btn('', it.label); b.setAttribute('data-ixs-action', it.action); lk.appendChild(b); }
    });
    c2.appendChild(lk);
    var c3 = el('div');
    c3.appendChild(el('p', 'ixs-fh', WORDS.publisher));
    var pc = el('div', 'ixs-pc');
    if (safeHref(p.photo)) { var av = el('img', 'ixs-av'); av.src = p.photo; av.alt = p.person || ''; av.loading = 'lazy'; pc.appendChild(av); }
    var who = el('div');
    if (p.person) who.appendChild(el('div', 'ixs-pn', p.person));
    var pr = el('div', 'ixs-pr');                                                     // v1.0.28: one line each, no separator
    if (p.name) pr.appendChild(el('div', 'ixs-prl', p.name));
    if (p.phone) { var ph = el('div', 'ixs-prl'); ph.appendChild(link('', 'tel:' + p.phone.replace(/[^\d+]/g, ''), p.phone)); pr.appendChild(ph); }
    if (p.email) { var em = el('div', 'ixs-prl'); em.appendChild(link('', 'mailto:' + p.email, p.email)); pr.appendChild(em); }
    who.appendChild(pr); pc.appendChild(who); c3.appendChild(pc);
    var cta = btn('ixs-cta', WORDS.advertise); cta.setAttribute('data-ixs-adv', '1'); c3.appendChild(cta);
    g.appendChild(c1); g.appendChild(c2); g.appendChild(c3);
    f.appendChild(g);
    var base = el('div', 'ixs-base');
    var bl = el('span', 'ixs-bl');                                                     // v1.0.28: © line, then Sign in / Log out
    bl.appendChild(el('span', null, WORDS.rights(new Date().getFullYear(), t.name || '', p.name || '')));
    if (si) { var sb = btn('ixs-fsign', si.label); sb.setAttribute('data-ixs-action', 'signin'); bl.appendChild(sb); }
    base.appendChild(bl);
    var pw = link('', WORDS.poweredHref, WORDS.powered); pw.target = '_blank'; pw.rel = 'noopener';
    base.appendChild(pw);
    f.appendChild(base);
    signinState();                                                                     // v1.0.27: Log out when signed in
    f.onclick = function (e) {
      if (e.target.closest('[data-ixs-adv]')) { openContact({ purpose: WORDS.advertising }); return; }
      var a = e.target.closest('[data-ixs-action]');
      if (a) { e.preventDefault(); act(a.getAttribute('data-ixs-action')); }
    };
  }

  /* ── modals ── */
  var openModalEl = null, lastFocus = null;
  function modal(titleText, subText) {
    closeModal();
    lastFocus = doc.activeElement;
    var scrim = el('div', 'ixs-scrim');
    var m = el('div', 'ixs-modal');
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    var head = el('div', 'ixs-mh');
    var h = el('h2', 'ixs-mt', titleText); h.id = 'ixs-mt-' + Date.now(); m.setAttribute('aria-labelledby', h.id);
    head.appendChild(h);
    if (subText) head.appendChild(el('div', 'ixs-ms', subText));
    var x = btn('ixs-x', '\u00d7'); x.setAttribute('aria-label', WORDS.close);
    x.addEventListener('click', closeModal);
    head.appendChild(x);
    var body = el('div', 'ixs-mb');
    m.appendChild(head); m.appendChild(body); scrim.appendChild(m);
    scrim.addEventListener('mousedown', function (e) { if (e.target === scrim) closeModal(); });
    scrim.addEventListener('touchend', function (e) { if (e.target === scrim) { e.preventDefault(); closeModal(); } });   // v1.0.31: phones
    root.appendChild(scrim);
    openModalEl = scrim;
    if (isPhone()) {                                                               // v1.0.34: a plain page on phones
      scrim._sheetY = window.scrollY || 0;
      doc.documentElement.classList.add('ixs-sheet');
      window.scrollTo(0, 0);
    } else lock(true);
    return body;
  }
  /* v1.0.34 · phones get the window as a plain page (ix-shell-v1_0_25.css, html.ixs-sheet) */
  function isPhone() { try { return window.matchMedia('(max-width: 991px)').matches; } catch (e) { return false; } }
  function closeModal() {
    if (!openModalEl) return;
    if (openModalEl._onClose) openModalEl._onClose();
    openModalEl.parentNode && openModalEl.parentNode.removeChild(openModalEl);
    var wasSheet = doc.documentElement.classList.contains('ixs-sheet'), backY = openModalEl._sheetY || 0;   // v1.0.34
    openModalEl = null; lock(false);
    if (wasSheet) { doc.documentElement.classList.remove('ixs-sheet'); window.scrollTo(0, backY); }
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openModalEl) closeModal(); });

  function field(host, label, input, req) {
    var w = el('div', 'ixs-f');
    var l = el('label', 'ixs-fl', label + (req ? ' *' : ''));
    input.id = 'ixs-' + Math.random().toString(36).slice(2, 9); l.htmlFor = input.id;
    w.appendChild(l); w.appendChild(input);
    var err = el('span', 'ixs-ferr'); err.hidden = true; w.appendChild(err);
    input._err = err;
    host.appendChild(w);
    return input;
  }
  function input(type, ph, auto) { var i = el('input', 'ixs-in'); i.type = type; if (ph) i.placeholder = ph; if (auto) i.autocomplete = auto; return i; }
  function setErr(i, msg) { i.classList.toggle('ixs-err', !!msg); i._err.textContent = msg || ''; i._err.hidden = !msg; }
  function busy(b, on, word) {
    b.disabled = !!on; b.classList.toggle('ixs-busy', !!on);
    if (on) { b.textContent = word; var d = el('span', 'ixs-dots'); d.innerHTML = '<i></i><i></i><i></i>'; b.appendChild(d); }
  }

  /* Contact (C1 A, C2 A) */
  var tsLoad = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (tsLoad) return tsLoad;
    tsLoad = new Promise(function (res, rej) {
      var s = el('script'); s.src = TURNSTILE; s.async = true;
      s.onload = function () { window.turnstile ? res(window.turnstile) : rej(new Error('Turnstile did not start')); };
      s.onerror = function () { tsLoad = null; rej(new Error('Turnstile did not load')); };
      doc.head.appendChild(s);
    });
    return tsLoad;
  }
  function pubStrip(host) {
    var p = (site && site.publisher) || {}, role = (site && site.design && site.design.signoffRole) || '';
    if (!p.person && !p.phone && !p.email) return;
    var s = el('div', 'ixs-strip');
    if (safeHref(p.photo)) { var av = el('img', 'ixs-av'); av.src = p.photo; av.alt = ''; s.appendChild(av); }
    var t = el('div');
    t.appendChild(el('b', null, (p.person || p.name || '') + (p.person && role ? ', ' + role : '')));
    t.appendChild(el('span', null, [p.phone, p.email].filter(Boolean).join(' \u00b7 ')));
    s.appendChild(t); host.appendChild(s);
  }
  function openContact(opts) {
    if (!site) return;
    var W = WORDS.contact, P = site.publisher || {};
    var body = modal(W.title, (site.title && site.title.name) || '');
    var opened = Date.now(), token = null, widget = null;
    pubStrip(body);
    var form = el('div');
    var note = el('div', 'ixs-note'); note.hidden = true; form.appendChild(note);
    var r1 = el('div', 'ixs-two'), r2 = el('div', 'ixs-two');
    var fName = field(r1, W.name, input('text', W.namePh, 'name'), true);
    var fEmail = field(r1, W.email, input('email', W.emailPh, 'email'), true);
    var fPhone = field(r2, W.phone, input('tel', W.phonePh, 'tel'));
    var fCo = field(r2, W.company, input('text', W.companyPh, 'organization'));
    form.appendChild(r1); form.appendChild(r2);
    form.appendChild(el('span', 'ixs-fl', W.about));
    var chips = el('div', 'ixs-chips'); chips.setAttribute('role', 'radiogroup'); chips.setAttribute('aria-label', W.about);
    var purpose = opts.purpose || '';
    WORDS.purposes.forEach(function (p) {
      var c = btn('ixs-chip', p); c.setAttribute('role', 'radio'); c.setAttribute('aria-checked', p === purpose ? 'true' : 'false');
      c.addEventListener('click', function () {
        purpose = purpose === p ? '' : p;
        Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-checked', x.textContent === purpose ? 'true' : 'false'); });
      });
      chips.appendChild(c);
    });
    form.appendChild(chips);
    var ta = el('textarea', 'ixs-in'); ta.placeholder = W.commentsPh;
    var fMsg = field(form, W.comments, ta, true);
    var hp = input('text', '', 'off'); hp.tabIndex = -1; hp.name = 'website';
    var hpw = el('div', 'ixs-hp'); hpw.setAttribute('aria-hidden', 'true'); hpw.appendChild(hp); form.appendChild(hpw);
    var ts = el('div', 'ixs-ts'); form.appendChild(ts);
    var go = btn('ixs-go', W.send); form.appendChild(go);
    body.appendChild(form);
    if (!isPhone()) setTimeout(function () { try { fName.focus({ preventScroll: true }); } catch (e) {} }, 30);   // v1.0.32

    var siteKey = site.form && site.form.siteKey;
    if (!siteKey) warn('No Turnstile site key in /site (TURNSTILE_SITE_KEY on the Worker). Contact cannot send.');
    else loadTurnstile().then(function (T) {
      if (!ts.isConnected) return;
      widget = T.render(ts, { sitekey: siteKey, appearance: 'interaction-only',
        callback: function (t) { token = t; }, 'expired-callback': function () { token = null; },
        'error-callback': function () { token = null; } });
    }).catch(function (e) { warn(e.message); });
    openModalEl._onClose = function () { if (widget != null && window.turnstile) { try { window.turnstile.remove(widget); } catch (e) {} } };

    function showNote(h, text, mail) {
      note.textContent = '';
      note.appendChild(el('b', null, h));
      var p = el('p', null, text);
      if (mail) { p.appendChild(link('', 'mailto:' + mail, mail)); p.appendChild(doc.createTextNode('.')); }
      note.appendChild(p); note.hidden = false;
    }
    go.addEventListener('click', function () {
      note.hidden = true;
      var name = fName.value.trim(), email = fEmail.value.trim(), msg = fMsg.value.trim();
      setErr(fName, name ? '' : W.needName);
      setErr(fEmail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : W.needEmail);
      setErr(fMsg, msg ? '' : W.needMsg);
      if (!name || fEmail.classList.contains('ixs-err') || !msg) return;
      if (!token) { showNote(W.checkH, W.waitCheck); return; }
      busy(go, true, W.sending);
      var payload = { kind: 'contact', title: (site.title && site.title.slug) || slug, name: name, email: email,
        phone: fPhone.value.trim(), company: fCo.value.trim(), purpose: purpose, message: msg,
        website: hp.value, elapsed: Date.now() - opened, token: token, page: location.href };
      fetch(WORKER + '/form', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload), credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
        .then(function (j) {
          if (j && j.ok && j.id) {
            body.textContent = '';
            var d = el('div', 'ixs-done'); d.setAttribute('role', 'status');
            d.appendChild(el('b', null, W.sentH));
            d.appendChild(el('p', null, W.sentP(j.to || P.person, email)));
            body.appendChild(d);
            return;
          }
          throw new Error((j && j.error) || 'No answer');
        })
        .catch(function (e) {
          warn('Contact did not send: ' + (e && e.message));
          busy(go, false); go.textContent = W.again;
          showNote(W.failH, W.failP, P.email || '');
          token = null;
          if (widget != null && window.turnstile) { try { window.turnstile.reset(widget); } catch (x) {} }
        });
    });
  }

  /* Subscribe (v1.0.18; canvas boards 1, 2, 4) */
  function openSubscribe() {
    if (!site) return;
    var W = WORDS.subscribe, name = (site.title && site.title.name) || '';
    var body = modal(W.title, name);
    var opened = Date.now(), token = null, widget = null;
    var form = el('div');
    var note = el('div', 'ixs-note'); note.hidden = true; form.appendChild(note);
    var lead = el('p', null, W.lead(name)); lead.style.cssText = 'margin:0 0 18px;font:400 16px/1.5 var(--ixs-ui);color:var(--ixs-text-c)';
    form.appendChild(lead);
    var fEmail = field(form, W.email, input('email', W.emailPh, 'email'), true);
    var zi = input('text', W.zipPh, 'postal-code'); zi.inputMode = 'numeric'; zi.maxLength = 5; zi.style.width = '160px';
    zi.addEventListener('input', function () { zi.value = zi.value.replace(/\D/g, '').slice(0, 5); });
    var fZip = field(form, W.zip, zi, true);
    var hp = input('text', '', 'off'); hp.tabIndex = -1; hp.name = 'website';
    var hpw = el('div', 'ixs-hp'); hpw.setAttribute('aria-hidden', 'true'); hpw.appendChild(hp); form.appendChild(hpw);
    var ts = el('div', 'ixs-ts'); form.appendChild(ts);
    var go = btn('ixs-go', W.go); form.appendChild(go);
    var fine = el('p', null, W.fine); fine.style.cssText = 'margin:14px 0 0;text-align:center;font:400 13px/1.4 var(--ixs-ui);color:#5E6662';
    form.appendChild(fine);
    body.appendChild(form);
    if (!isPhone()) setTimeout(function () { try { fEmail.focus({ preventScroll: true }); } catch (e) {} }, 30);   // v1.0.32

    var siteKey = site.form && site.form.siteKey;
    if (!siteKey) warn('No Turnstile site key in /site (TURNSTILE_SITE_KEY on the Worker). Subscribe cannot send.');
    else loadTurnstile().then(function (T) {
      if (!ts.isConnected) return;
      widget = T.render(ts, { sitekey: siteKey, appearance: 'interaction-only',
        callback: function (t) { token = t; }, 'expired-callback': function () { token = null; },
        'error-callback': function () { token = null; } });
    }).catch(function (e) { warn(e.message); });
    openModalEl._onClose = function () { if (widget != null && window.turnstile) { try { window.turnstile.remove(widget); } catch (e) {} } };

    function showNote(h, text) {
      note.textContent = '';
      note.appendChild(el('b', null, h)); note.appendChild(el('p', null, text));
      note.hidden = false;
    }
    go.addEventListener('click', function () {
      note.hidden = true;
      var email = fEmail.value.trim(), zip = fZip.value.trim();
      setErr(fEmail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : W.needEmail);
      setErr(fZip, /^\d{5}$/.test(zip) ? '' : W.needZip);
      if (fEmail.classList.contains('ixs-err') || fZip.classList.contains('ixs-err')) return;
      if (!token) { showNote(WORDS.contact.checkH, WORDS.contact.waitCheck.replace('Send', W.go)); return; }
      busy(go, true, W.going);
      var payload = { kind: 'subscribe', title: (site.title && site.title.slug) || slug, email: email, zip: zip,
        website: hp.value, elapsed: Date.now() - opened, token: token, page: location.href };
      fetch(WORKER + '/form', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload), credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
        .then(function (j) {
          if (j && j.ok) {
            body.textContent = '';
            var d = el('div', 'ixs-done'); d.setAttribute('role', 'status');
            d.appendChild(el('b', null, W.doneH));
            d.appendChild(el('p', null, W.doneP(name, email)));
            body.appendChild(d);
            return;
          }
          throw new Error((j && j.error) || 'No answer');
        })
        .catch(function (e) {
          warn('Subscribe did not send: ' + (e && e.message));
          busy(go, false); go.textContent = W.again;
          showNote(W.failH, W.failP);
          token = null;
          if (widget != null && window.turnstile) { try { window.turnstile.reset(widget); } catch (x) {} }
        });
    });
  }

  /* Bookmark how-to (v1.0.18; the panel is the newsletter's own, web-ha templates) */
  var howtoFocus = null;
  function deviceKey() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/.test(ua)) return 'android';
    if (/Mac/.test(ua)) return 'mac';
    return 'win';   // Windows, and computers it cannot name (Chromebook, Linux): Ctrl+D
  }
  function findHowto(from) {
    var ad = from && from.closest ? from.closest('.nlw-ha') : null;
    return (ad && ad.querySelector('[data-bookmark-howto]')) || doc.querySelector('[data-bookmark-howto]');
  }
  function openHowto(panel) {
    if (!panel) return false;
    var home = site && site.title && site.title.home;   // Worker v1.0.150+: the always-current address
    if (home && !new URLSearchParams(location.search).get(PROXY_PARAM)) {
      try { var u = new URL(home, location.origin); if (u.origin === location.origin) history.replaceState(history.state, '', u.pathname); } catch (e) {}
    }
    var key = deviceKey(), lines = panel.querySelectorAll('[data-os]'), shown = 0;
    Array.prototype.forEach.call(lines, function (l) { l.hidden = l.getAttribute('data-os') !== key || !l.textContent.trim(); if (!l.hidden) shown++; });
    if (!shown) Array.prototype.forEach.call(lines, function (l) { l.hidden = !l.textContent.trim(); });
    howtoFocus = doc.activeElement;
    panel.hidden = false;
    var c = panel.querySelector('[data-bookmark-close]'); if (c) { try { c.focus(); } catch (e) {} }
    return true;
  }
  function closeHowto(panel) {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    if (howtoFocus && howtoFocus.focus) { try { howtoFocus.focus(); } catch (e) {} }
    howtoFocus = null;
  }
  /* v1.0.31 · click tags on links that leave our sites (see header 3) */
  var CLICK_SPOTS = [                                                              // HC-P-LD2-6, first match wins
    ['[data-ix-spot]', null], ['.ixsa-spot--banner', 'banner-ad'], ['.ixsa-spot', 'sidebar-ad'],
    ['.ix-article-body', 'article-text'], ['.ixd-card', 'directory-listing'], ['.ixd', 'directory'],
    ['.ixs-nav', 'menu'], ['.ixs-foot', 'footer']
  ];
  function clickTag(a) {
    try {
      var href = a.getAttribute('href') || '';
      if (!/^https?:\/\//i.test(href)) return;
      var u = new URL(href, location.href), h = u.hostname.toLowerCase();
      if (h === location.hostname.toLowerCase() || h === 'inbxify.com' || /\.inbxify\.com$/.test(h)) return;
      var bare = h.replace(/^www\./, '');                                         // v1.0.37: our title domains
      var own = (site && Array.isArray(site.ownHosts)) ? site.ownHosts : [];
      for (var k = 0; k < own.length; k++) { if (String(own[k]).toLowerCase().replace(/^www\./, '') === bare) return; }
      if (u.searchParams.has('utm_source')) {                                     // v1.0.35: the newsletter's own tags
        if ((u.searchParams.get('utm_medium') || '').toLowerCase() === 'email') { u.searchParams.set('utm_medium', 'web'); a.setAttribute('href', u.toString()); }
        return;
      }
      var spot = '';
      for (var i = 0; i < CLICK_SPOTS.length && !spot; i++) {
        var hit = a.closest(CLICK_SPOTS[i][0]);
        if (hit) spot = CLICK_SPOTS[i][1] || hit.getAttribute('data-ix-spot') || '';
      }
      var t = (site && site.title && site.title.name) || titleKey || '';
      if (!t) return;
      u.searchParams.set('utm_source', t);
      u.searchParams.set('utm_medium', 'web');
      u.searchParams.set('utm_campaign', String(slug || kind || 'page'));
      u.searchParams.set('utm_content', spot || String(kind || 'page'));
      a.setAttribute('href', u.toString());
    } catch (e) { /* a link we cannot read is left as it is */ }
  }
  ['click', 'auxclick'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a) clickTag(a);
    }, true);
  });

  // Capture phase on window: these clicks stop here, so the old site-wide code never sees them.
  window.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var sb = t.closest('[data-subscribe="true"]');
    if (sb) { if (!site) return; e.preventDefault(); e.stopPropagation(); openSubscribe(); return; }   // before /site: the link reloads with ?subscribe=true
    var bk = t.closest('[data-bookmark="true"]');
    if (bk) { var p = findHowto(bk); if (!p) return; e.preventDefault(); e.stopPropagation(); openHowto(p); return; }
    var bc = t.closest('[data-bookmark-close]');
    if (bc) { e.preventDefault(); e.stopPropagation(); closeHowto(bc.closest('[data-bookmark-howto]')); return; }
    var bp = t.closest('[data-bookmark-howto]');
    if (bp && t === bp) { e.stopPropagation(); closeHowto(bp); }
  }, true);
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeHowto(doc.querySelector('[data-bookmark-howto]:not([hidden])'));
  });

  /* Sign in (SI A) through Memberstack */
  function ms() { return window.$memberstackDom || null; }
  function whenMs(cb) {
    var n = 0;
    (function poll() { if (ms()) return cb(ms()); if (++n > 50) return cb(null); setTimeout(poll, 100); })();
  }
  function signinState() {
    whenMs(function (M) {
      if (!M || !M.getCurrentMember) return;
      M.getCurrentMember().then(function (res) {
        if (!res || !res.data) return;
        root.querySelectorAll('[data-ixs-action="signin"]').forEach(function (b) {
          b.textContent = WORDS.logout; b.setAttribute('data-ixs-action', 'logout');
        });
      }).catch(function () {});
    });
  }
  function logout() {
    var M = ms(); if (!M) return;
    M.logout().then(function () { location.reload(); }).catch(function () { location.reload(); });
  }
  function openSignin() {
    var W = WORDS.signin;
    var body = modal(W.title, '');
    var note = el('div', 'ixs-note'); note.hidden = true; body.appendChild(note);
    var fE = field(body, W.email, input('email', 'you@example.com', 'email'));
    var pw = el('div', 'ixs-pw');
    var fP = input('password', '', 'current-password');
    pw.appendChild(fP);
    var eye = btn('ixs-eye'); eye.setAttribute('aria-label', W.show);
    var eyeOpen = '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/>';
    var eyeShut = eyeOpen + '<path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
    eye.appendChild(svg(eyeOpen));
    eye.addEventListener('click', function () {
      var show = fP.type === 'password'; fP.type = show ? 'text' : 'password';
      eye.textContent = ''; eye.appendChild(svg(show ? eyeShut : eyeOpen));
      eye.setAttribute('aria-label', show ? W.hide : W.show);
    });
    pw.appendChild(eye);
    field(body, W.password, pw);
    fP.id = pw.id; pw.removeAttribute('id');
    var go = btn('ixs-go', W.go); body.appendChild(go);
    var fine = el('div', 'ixs-fine'); var fg = btn('', W.forgot); fine.appendChild(fg); body.appendChild(fine);
    if (!isPhone()) setTimeout(function () { try { fE.focus({ preventScroll: true }); } catch (e) {} }, 30);   // v1.0.32
    function fail(text) { note.textContent = ''; note.appendChild(el('b', null, W.failH)); note.appendChild(el('p', null, text)); note.hidden = false; }
    fg.addEventListener('click', function () {
      var M = ms(); if (!M || !M.openModal) { fail(W.noMs); return; }
      closeModal(); M.openModal('FORGOT_PASSWORD');
    });
    function submit() {
      note.hidden = true;
      var M = ms(); if (!M || !M.loginMemberEmailPassword) { fail(W.noMs); return; }
      busy(go, true, W.going);
      M.loginMemberEmailPassword({ email: fE.value.trim(), password: fP.value })
        .then(function (res) {
          var d = (res && res.data) || {};
          var to = safeHref(d.redirect || (d.member && d.member.loginRedirect) || '');
          if (to && to !== '/' && !samePath(to)) location.href = to; else location.reload();
        })
        .catch(function (e) { busy(go, false); go.textContent = W.go; fail((e && e.message) || W.bad); });
    }
    go.addEventListener('click', submit);
    [fE, fP].forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); }); });
  }

  /* ── issue page: host the Webflow content (v1.0.1) ── */
  function shown(n) { return !!n && !n.closest('.w-condition-invisible'); }
  function hostIssue() {
    var get = function (a) { return ((pageEl && pageEl.getAttribute(a)) || '').trim(); };
    var sel = { content: get('data-content'), web: get('data-web'), legacy: get('data-legacy') };
    var missing = Object.keys(sel).filter(function (k) { return !sel[k]; });
    var box = null;
    if (missing.length) warn('#ix-page needs data-' + missing.join(', data-') + ' on the Issue page.');
    else { try { box = doc.querySelector(sel.content); } catch (e) { warn('data-content is not a valid selector.'); } }
    if (!box) {
      if (!missing.length) warn('Nothing on the page matches data-content "' + sel.content + '".');
      hosted = 'none';
    } else {
      var web = null, old = null;
      try { web = box.querySelector(sel.web); old = box.querySelector(sel.legacy); } catch (e) { warn('data-web or data-legacy is not a valid selector.'); }
      hosted = shown(web) ? 'web' : shown(old) ? 'legacy' : 'none';
    }
    var col = nodes.paper.parentNode;
    col.classList.toggle('ixs-col--bare', hosted === 'web');
    nodes.paper.textContent = '';
    if (hosted === 'none') {
      if (box) warn('Neither the new web page nor the old layout is showing for this issue.');
      message(PAGES.issue.none);
      return;
    }
    box.classList.add('ixs-host');
    nodes.paper.classList.add('ixs-paper--host');
    nodes.paper.appendChild(box);
  }
  /* v1.0.2 · article page: host the server text at once */
  function hostArticle() {
    var sel = ((pageEl && pageEl.getAttribute('data-content')) || '').trim();
    var box = null;
    if (!sel) warn('#ix-page needs data-content on the Article page.');
    else { try { box = doc.querySelector(sel); } catch (e) { warn('data-content is not a valid selector.'); } }
    nodes.paper.parentNode.classList.add('ixs-col--read');
    nodes.paper.textContent = '';
    if (!box) {
      if (sel) warn('Nothing on the page matches data-content "' + sel + '".');
      hosted = 'none';
      message(PAGES.article.none);
      return;
    }
    hosted = 'article';
    box.classList.add('ixs-host');
    nodes.paper.classList.add('ixs-paper--host', 'ixs-paper--article', 'ixs-paper--wait');   // v1.0.12
    var w = el('div', 'ixs-wait ixs-wait--article'); w.setAttribute('role', 'status');      // v1.0.12
    w.appendChild(el('span', 'ixs-wait-bar'));
    w.appendChild(el('span', 'ixs-wait-t', PAGES.article.wait));
    [60, 44, 52].forEach(function (pc) { var s = el('div', 'ixs-sk'); s.style.width = pc + '%'; w.appendChild(s); });
    nodes.paper.appendChild(w);
    nodes.paper.appendChild(box);
    waitTimer = setTimeout(function () { warn('The article took over ' + (REVEAL_MS / 1000) + 's to lay out; showing the words as they are.'); reveal(); }, REVEAL_MS);
  }
  /* v1.0.12 · show the article's words: layout done, /site failed, or the fail-safe */
  function reveal() {
    if (waitTimer) { clearTimeout(waitTimer); waitTimer = null; }
    if (!nodes.paper) return;
    nodes.paper.classList.remove('ixs-paper--wait');
    var w = nodes.paper.querySelector(':scope > .ixs-wait--article');
    if (w) w.parentNode.removeChild(w);
  }
  function checkIssue() {
    var i = site && site.issue;
    if (!i || i.legacy == null || hosted === 'none') return;
    var want = i.legacy ? 'legacy' : 'web';
    if (want !== hosted) warn('NEWSLETTER uses-legacy is ' + (i.legacy ? 'on' : 'off') + ' but the page shows the ' +
      (hosted === 'web' ? 'new web page' : 'old layout') + '. Check the conditional visibility on the Issue template.');
  }

  /* ── /site ── */
  function storeKey() { return STORE + (kind === 'issue' || kind === 'article' ? kind + ':' : kind === 'franchise' ? 'franchise:' + titleKey + ':' : '') + slug; }   // v1.0.2; franchise v1.0.9
  function readStore() { try { var v = localStorage.getItem(storeKey()); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function writeStore(v) { try { localStorage.setItem(storeKey(), JSON.stringify(v)); } catch (e) {} }
  function fetchSite() {
    var q = (kind === 'issue' ? 'issue=' : kind === 'article' ? 'article=' : kind === 'franchise' ? 'franchise=' : 'title=') + encodeURIComponent(slug);   // v1.0.1, v1.0.2, v1.0.9
    if (kind === 'home') q += '&front=1';                                       // v1.0.40: the front page's stories, events and listings
    if (kind === 'franchise' && titleKey) q += '&title=' + encodeURIComponent(titleKey);   // v1.0.9
    return fetch(WORKER + '/site?' + q, { credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); })
      .then(function (res) {
        if (!res.body || !res.body.ok) throw new Error((res.body && res.body.error) || ('HTTP ' + res.status));
        (res.body.problems || []).forEach(warn);
        return res.body;
      });
  }
  /* v1.0.16 · the browser tab: the title's name and icon */
  function setTab(s) {
    var t = s && s.title;
    if (!t) return;
    var name = String(t.name || '').trim();
    if (name) {
      if (kind === 'article') {
        var now = String(doc.title || '').trim();
        if (now.indexOf(name) < 0) doc.title = now ? now + ' \u00b7 ' + name : name;
      } else doc.title = name;
    }
    var icon = safeHref(t.favicon);
    if (!icon) return;
    ['icon', 'apple-touch-icon'].forEach(function (rel) {
      var links = doc.querySelectorAll('link[rel="' + rel + '"], link[rel="shortcut ' + rel + '"]');
      if (!links.length) { var l = doc.createElement('link'); l.rel = rel; doc.head.appendChild(l); links = [l]; }
      Array.prototype.forEach.call(links, function (l) { l.removeAttribute('type'); l.href = icon; });
    });
  }
  function useSite(s) {
    site = s;
    rememberLogo(s);   // v1.0.8
    setTab(s);         // v1.0.16
    applyDesign(s.design);
    drawNav(); drawStrip(); drawPlate(); drawFooter();                         // v1.0.36 drawStrip
    if (kind === 'issue') checkIssue();   // v1.0.1
  }

  /* v1.0.15 · tell ix-site-ads (and anything else) the page is drawn */
  var drawnSent = false;
  function drawn() {
    if (drawnSent || !site) return;
    drawnSent = true;
    var d = { kind: kind, site: site, paper: nodes.paper, rail: nodes.rail || null,
              lead: nodes.lead || null, span: nodes.span || null,                 // v1.0.19
              title: (site.title && (site.title.slug || site.title.adminSlug)) || titleKey || '' };
    if (window.IXShell) window.IXShell.drawn = d;
    try { doc.dispatchEvent(new CustomEvent('ixs:drawn', { detail: d })); } catch (e) { warn('Could not send the drawn signal (' + (e && e.message) + ').'); }
  }

  /* ── running the page ── */
  function runPage() {
    if (ran || (!site && !(kind === 'article' && siteFailed))) return;   // v1.0.2
    if (kind === 'issue') { ran = true; drawn(); return; }   // v1.0.1: content hosted at start; v1.0.24: tell ix-site-ads
    if (kind === 'article') {                      // v1.0.2: the page script lays out the hosted text
      if (hosted !== 'article' || !pages.article || !articleReady) return;   // v1.0.14: not from the kept copy
      ran = true;
      var pa;
      try { pa = Promise.resolve(pages.article(nodes.paper, site)); } catch (e) { pa = Promise.reject(e); }
      pa.then(function () { reveal(); drawn(); }, function (e) { warn('The article layout did not finish (' + (e && e.message) + '). The words stay as they are.'); reveal(); });   // v1.0.12
      return;
    }
    var fn = pages[kind];
    if (!fn) return;
    ran = true;
    var paper = el('div');
    var p;
    try { p = Promise.resolve(fn(paper, site)); } catch (e) { p = Promise.reject(e); }
    p.then(function () { nodes.paper.textContent = ''; nodes.paper.appendChild(paper); drawn(); })
     .catch(function (e) { warn('The ' + kind + ' page did not load (' + (e && e.message) + ').'); message(WORDS.failed); });
  }

  /* v1.0.38 · in the Asset Preview's frame: only the paper column shows */
  function previewOnly() {
    doc.documentElement.classList.add('ixs-preview');
    [nodes.strip, nodes.nav, nodes.plate, nodes.lead, nodes.span, nodes.bandRow, nodes.rail, nodes.foot].forEach(function (n) {
      if (n) n.style.setProperty('display', 'none', 'important');
    });
    var st = el('style');
    st.textContent = 'html.ixs-preview #ix-root .ixs-col{margin-top:0 !important;margin-bottom:0 !important}' +
      'html.ixs-preview #ix-root .ixs-main{padding-top:0 !important}';
    (doc.head || doc.documentElement).appendChild(st);
  }

  function start() {
    doc.documentElement.classList.add('ixs-on');   // v1.0.12: the CSS stops hiding Webflow's markup
    root = doc.getElementById('ix-root');
    if (!root) { root = el('div'); root.id = 'ix-root'; doc.body.insertBefore(root, doc.body.firstChild); }
    pageEl = doc.getElementById('ix-page');
    kind = ((pageEl && pageEl.getAttribute('data-kind')) || '').trim().toLowerCase();
    slug = ((pageEl && pageEl.getAttribute('data-title')) || '').trim().toLowerCase() ||
      (pageUrl().pathname.split('/').filter(Boolean).pop() || '').toLowerCase();   // v1.0.14
    try { titleKey = (pageUrl().searchParams.get('title') || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, ''); } catch (e) { titleKey = ''; }   // v1.0.9
    if (!PAGES[kind]) { warn('Unknown or missing data-kind on #ix-page ("' + kind + '").'); }

    root.textContent = '';
    nodes.strip = el('div', 'ixs-tsw'); nodes.strip.hidden = true;          // v1.0.36: the title switcher (A)
    nodes.strip.setAttribute('data-ix-spot', 'switcher');
    nodes.nav = el('header', 'ixs-nav');
    var main = el('main', 'ixs-main');
    var col = el('div', 'ixs-col' + (kind === 'home' ? ' ixs-col--home' : '') + (TAB_KINDS[kind] ? ' ixs-col--tab' : ''));   // v1.0.41; v1.0.46
    nodes.plate = el('div', 'ixs-plate' + (TAB_KINDS[kind] ? ' ixs-plate--tab' : ''));   // v1.0.46
    nodes.paper = el('div', 'ixs-paper');
    nodes.rail = el('aside', 'ixs-rail'); nodes.rail.hidden = true;   // v1.0.15: ix-site-ads fills and shows it
    nodes.rail.setAttribute('aria-label', 'Local partners');
    nodes.lead = el('div', 'ixs-lead'); nodes.lead.hidden = true;     // v1.0.19: the Lead's banner; v1.0.20: under the plate, inside the card
    nodes.span = el('div', 'ixs-span'); nodes.span.hidden = true;     // v1.0.19: full-card-width content under the plate (rule 5)
    nodes.bandRow = el('div', 'ixs-bandrow');                         // v1.0.22: the band, the top of the card
    col.appendChild(nodes.plate); col.appendChild(nodes.lead); col.appendChild(nodes.bandRow); col.appendChild(nodes.span); col.appendChild(nodes.paper); col.appendChild(nodes.rail); main.appendChild(col);
    nodes.foot = el('footer', 'ixs-foot'); nodes.foot.hidden = true;
    root.appendChild(nodes.strip); root.appendChild(nodes.nav); root.appendChild(main); root.appendChild(nodes.foot);
    if (PREVIEW) previewOnly();                                                // v1.0.38
    wireStrip();                                                               // v1.0.36
    wireNav();
    wireGoing();                                                               // v1.0.5
    drawPlate();
    if (kind === 'issue') hostIssue(); else if (kind === 'article') hostArticle(); else drawWait();   // v1.0.1, v1.0.2

    var cached = kind === 'home' ? null : readStore();
    if (cached) { useSite(cached); nodes.foot.hidden = false; runPage(); runAsk(); }   // v1.0.18 runAsk
    else { drawNav(); }
    fetchSite().then(function (s) {
      writeStore(s);
      articleReady = true;   // v1.0.14
      useSite(s); nodes.foot.hidden = false;
      runPage();
      runAsk();                                                                // v1.0.18
    }).catch(function (e) {
      warn('/site did not load (' + (e && e.message) + ').');
      articleReady = true;   // v1.0.14: lay out from the kept copy if there is one, else as before
      if (site && kind === 'article') { runPage(); if (!ran) reveal(); return; }
      if (!site && kind === 'article') { nodes.plate.hidden = true; nodes.bandRow.hidden = true; siteFailed = true; runPage(); if (!ran) reveal(); return; }   // v1.0.12 reveal   // v1.0.2: the words stay, laid out
      if (!site) message(WORDS.failed);
    });
    window.addEventListener('load', function () {
      if (site && !ran && kind !== 'issue' && kind !== 'article' && !pages[kind]) { warn('No page script registered for "' + kind + '".'); message(WORDS.failed); }
    });
  }

  window.IXShell = {
    version: VERSION,
    worker: WORKER,
    preview: PREVIEW,                                                // v1.0.38: the Asset Preview's frame
    drawn: null,                                                     // v1.0.15: set when the page is drawn
    get rail() { return nodes.rail || null; },                       // v1.0.15
    get lead() { return nodes.lead || null; },                       // v1.0.19
    get span() { return nodes.span || null; },                       // v1.0.19
    page: function (k, fn) { pages[String(k).toLowerCase()] = fn; runPage(); },
    open: function (action, opts) { act(action, opts); },
    here: function () { relight(); },                                  // v1.0.17
    plate: function (name, sub) {                                     // v1.0.17: reword a plain band
      var tt = nodes.plate && nodes.plate.querySelector('.ixs-tab-t');  // v1.0.46: the tab takes the name; no line under it
      if (tt) { tt.textContent = tabLabel(); return true; }               // v1.0.51: the tab names itself from the view
      var b = nodes.bandRow && nodes.bandRow.querySelector('.ixs-band:not(.ixs-band--art)');   // v1.0.22
      if (!b) return false;
      var h = b.querySelector('.ixs-name'), u = b.querySelector('.ixs-sub');
      if (h && name != null) h.textContent = name;
      if (u && sub != null) u.textContent = sub;
      return true;
    },
    navItem: function (view) {                                        // v1.0.17: this page's nav item for a #view, or null
      var v = String(view || '').toLowerCase();
      return ((site && site.nav) || []).filter(function (it) { return it.href && samePath(it.href) && viewOf(it.href) === v; })[0] || null;
    },
    back: function (href, text) { return backLink(href, text); },   // v1.0.3: the one Back link
    modal: function (titleText, subText) {                           // v1.0.6: the shell's modal for page scripts
      var body = modal(titleText, subText), scrim = openModalEl;
      return { body: body, close: function () { if (openModalEl === scrim) closeModal(); },
               onClose: function (fn) { scrim._onClose = fn; } };
    }
  };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})();
