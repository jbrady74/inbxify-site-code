// ix-issue-data-v1.0.233.js
// v1.0.233 (1 Dec 2026, Make credits): GET /intake, THE INTAKE POOL WITHOUT MAKE.
//   Scenario I (110 I Bundles_Read) answered the Intake pool for TA Studio at 10 Make credits a call; it used 40,009
//   credits in 30 days. /intake answers the same shape from the D1 copy (Webflow when the copy lacks a collection):
//   { ok, tenant { titleAdminId, titleSlug, name }, media, mediaExtra [], articles, ads, events, reListings, meta }.
//   Items are in Webflow's own shape (id, fieldData, isDraft, isArchived, createdOn, lastUpdated, lastPublished).
//   Only this title's rows, by the rules the callers already apply (HC-P-IW-1, INTAKE_REF): MEDIA title-admin,
//   ARTICLES associated-title, ADS / EVENTS / RE titles. Unlike Scenario I, there is no 100-row cap per collection.
//   ?titleSlug= (the TITLES-ADMIN item slug, as TA_CONFIG.titleSlug) or ?taId=; fresh=1 skips the Worker cache on
//   the Webflow path. Allowed origins only, like /media. meta.readFrom says d1, webflow or mixed.
//   Read by ix-intake-read v1.0.2. Nothing else changed.
// v1.0.232 (30 Nov 2026, ASF Rethink A4 · Pictures): THE PHOTO LIBRARY READS EVERY PHOTO OF THE TITLE.
//   The Article form's library and the ad form's picture picker were built from the MEDIA list Webflow prints on the
//   TITLES-ADMIN page, which stops at 100 rows. They now ask here (ix-media-library v1.0.0).
//   GET /media?taId= (the picker answer, not photo=1) gains on each item: caption, alt (MEDIA caption, alt-text) and
//   available (true when status is "Available"). New all=1: the title's images whatever their status (in use too),
//   so the library's "Everything" works; the answer says all: true. Without all=1 the answer is unchanged apart
//   from the three new keys (ipp-publish's Compile picker reads id, name, url, width, height only).
//   Nothing else changed.
// v1.0.231 (29 Nov 2026, Title Branding S1, Jeff 25 and 29 Nov): THE PUBLISHER BRAND, THE FONT CATALOGUE, LINK COLOURS
//   AND FONT CHAINS. Data only: no page changes until Title Branding S2.
//   1 · THE PUBLISHER BRAND. PUBLISHERS settings-json gains "brand" (stored the way "siteAds" and "labels" are; Jeff
//       25 Nov, O1). Its keys are context.title's: main accent highlight paper text accent2 footer (colours, any CSS
//       form), fontDisplay fontBody fontUi fontHeader (Google family names), logoOnMain (a picture address),
//       signoffRole. Example: "brand": { "main": "#142E2E", "fontBody": "Lora", "signoffRole": "Publisher" }.
//   2 · INHERITANCE, ONE VALUE AT A TIME. Each value is the title's TITLES field, else the publisher brand. There is
//       NO platform value (Jeff 29 Nov): a value empty in both places is named as missing, on both records, by /site
//       (problems) and by Compile (warnings), and newsletter-render still stops on it as before. Page Header Font
//       stays optional. /site, /splash, Compile (/assemble, /issue-data) and /article-preview all read the resolved
//       values (brandResolve / titleBrandOf), so the reskin reads resolved values from /site only.
//   3 · /site design gains: from { <key>: 'title'|'publisher'|'' }, chains { fontDisplay, fontBody, fontUi,
//       fontHeader: "'Family',<backup>" }, fonts { <key>: { family, inCatalog, class, backup } } and link
//       { article, newsletter }: { colour, hover, from, heavy, ratio, bg }. The existing keys keep their meaning.
//       Compile's context.title gains from, fontChains, link and fontHeader; newsletter-render v1.25.0 ignores them
//       (it reads only its TITLE_MAP keys). S2 makes the render Worker and the site shell use the chains.
//   4 · LINK COLOURS (R3, R5; HC-P-LNK-1). Per surface: the ARTICLES page (and editor) on its white tile #FFFFFF; the
//       newsletter (web and email) on Paper. Highlight, then Second Accent: the first that is neither Main nor Text
//       and reads at 4.5:1 or better on that background. Else Main with heavy:true (the heavier underline), and a
//       problem when even Main is under 4.5:1. Hover (Jeff 29 Nov): Main; when the link is Main, Main with 25% black.
//   5 · THE FONT CATALOGUE (R10, R13, R14). IX_KV "font-catalog" = { v, updatedAt, updatedBy, fonts: [{ family,
//       class serif|sans-serif, category (Google's), roles [display, body, ui], weights, italic, backup, source,
//       addedAt, addedBy }] }. The four tests run against Google itself: on Google Fonts (the css address lists the
//       faces it has; an unknown family answers 400), Body needs regular, italic and bold, the backup follows the
//       class (Google's font list gives the kind; class= overrides), and the role is clear (display and handwriting
//       faces are Display only; monospace fills no role). Not for ads (Jeff 25 Nov, O2).
//       A font that is not in the catalogue is a problem to catch at onboarding; met at Compile it is a warning
//       and the issue still goes out (Jeff 29 Nov). Its backup is today's role backup.
//   6 · ROUTES.
//       GET  /fonts                     public · the catalogue
//       GET  /fonts-check?family=[&class=]  public · the four tests, nothing written (extract-client v1.5.0 calls it)
//       POST /fonts-add { family, class? }  X-IX-Key or a staff login from an allowed origin · tests, then adds
//       GET  /fonts-seed[?extra=A,B]    public · every font named on TITLES (Display, Body, UI, Page Header) and on
//                                       PUBLISHERS brands, plus extra, each tested: the seed report (C3)
//       POST /fonts-seed                staff · the same, and adds every font that passes; failures are listed for Jeff
//   Nothing else changed.
//   HARDCODING (provisional): HC-P-TB1-1 TB (settings-json "brand", IX_KV "font-catalog", the brand keys);
//   HC-P-TB1-2 TB_BACKUP (the two email backups, equal to email-tokens-v21's font-fallback-serif/-sans);
//   HC-P-TB1-3 TB_ROLES (the role rules); HC-P-LNK-1 TB_LINK (pick order, 4.5:1, hover 25%, the two backgrounds);
//   HC-P-TB1-4 TB_GOOGLE (Google's css address and its public font list, which is not an official Google service).
// v1.0.230 (29 Nov 2026, ASF Rethink A3, Jeff "now"): EVERY PHOTO OF AN ARTICLE.
//   The Article form built "This article's photos" from the MEDIA list Webflow prints on the TITLES-ADMIN page, which
//   holds 100 rows at most (Jeff's console, 29 Nov: "MEDIA on page: 100"). A photo outside those 100 was left off the
//   tray without a word. The form now asks here, where every MEDIA row is read.
//   GET /media?taId=&photo=1&article=<ARTICLES id> adds to the photo facts answer:
//     article { id, ids: [MEDIA ids, in order], where: { <id>: ['Main', 'share image', 'body', 'gallery', 'linked',
//               'inset source'] }, missing: [{ id, where, why }], error }
//     items   gains every id in article.ids (url, caption, alt, recipe, as for ids=).
//   Which photos: Main (main-image-media-id), the body's data-media-id photos in body order, the gallery (media-items),
//   then every image MEDIA row whose reference to ARTICLES (found in the MEDIA schema, never typed) names the article,
//   newest first, then the two photos any inset photo among them was made from. Archived rows are left out of the tray
//   and listed in missing when the article still points at them; an id the article points at that MEDIA does not hold
//   is listed in missing too. The share image is matched by its Uploadcare file to a row already in the list.
//   The article must belong to this title (its TITLES reference names the TITLES item that points at taId, as
//   /recent-writers checks). Otherwise article.error says so and no photo is given.
//   Nothing else changed.
// v1.0.229 (28 Nov 2026, ASF Rethink A3 · The byline, Jeff): NO BYLINE, RECENT WRITERS, THE BYLINE FACTS.
//   1 · NO BYLINE (V3, Jeff 28 Nov). ARTICLES has a new switch, No Byline (slug no-byline, NO_BYLINE). When it is on,
//       the article prints no byline anywhere, though its writer fields are kept:
//         /assemble   f_author, f_authorTitle, f_coAuthor, f_coAuthorTitle and f_authorBusiness go empty, x_hasAuthor and
//                     x_hasCoAuthor 0 (so the email and web issue tiles print no byline)
//         EC_RULE     0, so x_isEC, the archives' expert flag and the cards' ec are off (the badge is part of the byline)
//         /site       byline.writers [], expert false, showBusiness false, and byline.none true, which tells ix-article
//                     v1.0.21+ not to fall back to the writer name Webflow binds on the page
//         cards       out.noByline true, out.writer and out.writerTitle null
//       The photo credit and the Sponsored line are not part of the byline and are unchanged.
//   2 · /article-preview takes no-byline (PREVIEW_SLUGS, HC-P-A2-3) and answers byline facts for the form's read-only
//       rows (V6): { customer, expert, expertOnClient, paid, label, labelFrom }. label is the publisher's Sponsored label,
//       else the platform token (paidLabelOf, the same words the tiles print). Nothing is typed here.
//   3 · GET /recent-writers?titleAdminId= (V4, Jeff 28 Nov). This title's writers, newest article first, each name once
//       with the title it last had, eight at most (RECENT_WRITERS_MAX, HC-P-A3-4). Only articles whose TITLES reference
//       is this title count, so no other title's or publisher's writers are ever offered. Co-writers count. Archived
//       articles and No byline articles are left out. Read from the cached list (no Webflow call per form). Same origin
//       rule as /article-issues. Answers { ok, writers: [{ name, title }], meta }.
//   Nothing else changed.
// v1.0.228 (28 Nov 2026, ASF Rethink A2 · The words, Jeff): THE ARTICLE FORM'S LIVE PREVIEW.
//   POST /article-preview (same origin rule as /preview; the body is JSON sent as text/plain so the browser needs no
//   pre-flight). The form sends its unsaved words, Section, byline, paid switch and Main photo as ARTICLES slugs
//   (PREVIEW_SLUGS, HC-P-A2-3). They are laid over the article as stored (a new article starts empty), and one block is
//   built by the same assemble() Compile uses and drawn by newsletter-render through the RENDER binding, with the title's
//   own email and web shells and the block markers (markBlocks). Nothing is written anywhere.
//   1 · The block type comes from the Section (as Compile fills it in). The version switches are every live DESIGNS row
//       of that type for this title (designChoicesOf, the Layout pool, house designs left out), by their DESIGNS names.
//   2 · Which version opens: the one asked for (designId); else the design of the newest issue that holds this article
//       (issueDesign, with the issue's name); else the title's one design for the type (soleDesignOf); else the first.
//   3 · The email body prints the Email teaser in full and the web body the Web teaser, exactly as /assemble does.
//   4 · A lone block that is not FA gives the shell no share picture, which the token file requires; the preview fills
//       ogImage with the issue's own (if any), else the article's photo, else the word "preview" (HC-P-A2-4). Preview only.
//   5 · articleUrl: the article's page on the site, when the article exists, for the form's page-head preview.
//   Nothing else changed.
//
// ix-issue-data-v1.0.226.js
// ix-issue-data-v1.0.227.js
// v1.0.227 (28 Nov 2026, ASF Rethink A1, Jeff "all yes"): CHANGES AFTER COMPILE AND AFTER RELEASE.
//   1 · RULING B. /plan-board plan.saved.assets lists every article, event, real estate listing and ad the plan's rows
//       hold: [{ kind, id, name, at }], at = the item's lastUpdated. ipp-publish v2.87 calls a compile out of date when
//       any of them changed after the compile, and names it. plan.saved.sig is unchanged, so no compile already made
//       turns stale on deploy, and /release-check and clone are unchanged.
//   2 · RULING D. GET /article-issues?titleAdminId=<id>&article=<ARTICLES id> (same origin rule as /plans): the plans of
//       this title whose rows hold the article, each { id, name, date, compiledAt, released, releasedAt, sent }.
//       sent = the plan's status is a locked one (as /plans' locked). The Article form warns before saving into one.
//   Nothing else changed.
//
// v1.0.226 header follows.
// v1.0.226 (28 Nov 2026, IPP Test & Distribution S1): THE AUDIENCE COMES FROM THE PUBLISHER. Built on v1.0.225 (ASF Rethink A1).
//   Ruled 27 Nov: one Mailchimp audience per publisher. The new PUBLISHERS field Mailchimp Settings (slug mailchimp-settings,
//   JSON { audienceId, audienceName, reminder, footer }) holds it. TITLES-ADMIN Send Settings now holds only the title's
//   optional tag and its reply-to: { tag: { id, name }, replyTo }. The v1.0.224 shape { mailchimp: { tagId, tagName } } is
//   still read; an audienceId on the title is ignored.
//   1 · /plan-board publish.send.settings.mailchimp = { audienceId, audienceName (from PUBLISHERS), tagId, tagName (from the
//       title) }, or null when the publisher has no audience; that also adds a problem naming the PUBLISHERS field.
//   2 · /test-note and /vendor-send read the settings the same way. Nothing else changed.
//
// v1.0.225 header follows.
// v1.0.225 (28 Nov 2026, ASF Rethink A1, Jeff): THE EMAIL TILE PRINTS THE EMAIL TEASER.
//   Ruling 28 Nov: an article has two teasers. The Web teaser (ARTICLES post-summary, 350 to 400 characters) is for the
//   web issue tile and the archive; the Email teaser (ARTICLES short-article-summary, up to 150 characters) is one
//   complete thought for the email tile, never cut and never ending in "…". Before, the email tile printed the long
//   teaser (cut at 397 + "…" past 400) and short-article-summary was printed by no newsletter block.
//   1 · /assemble email body: an article block's f_teaser is its Email teaser, in full, when it has one. With no Email
//       teaser it keeps the long teaser as before, and Compile names the article (2 below). The web body is unchanged
//       (f_teaser stays the Web teaser). f_teaserFull and f_shortSummary are unchanged on both bodies.
//   2 · /plan-board article facts carry emailTeaser (true when short-article-summary has text), so Compile's check
//       (ipp-publish v2.86) can list the articles in the email with no Email teaser.
//   Nothing else changed.
//
// v1.0.224 header follows.
// v1.0.224 (27 Nov 2026, IPP Test & Distribution S1, Jeff by voice): ONE MAILCHIMP AUDIENCE PER PUBLISHER, A TAG PER TITLE.
//   Ruling 27 Nov: each publisher has one Mailchimp audience (Mailchimp charges per contact per audience, so one person in
//   two audiences is paid for twice); each title's Send Settings picks that audience and, optionally, a tag in it (Doug's
//   Wyckoff readers carry "Wyckoff Living Now"; a publisher that sends one email to everyone picks no tag).
//   1 · Send Settings (TITLES-ADMIN send-settings) reads { mailchimp: { audienceId, audienceName, tagId, tagName }, replyTo }.
//       tagId is Mailchimp's numeric id for the tag (a static segment); a tagId that is not a number reads as no tag.
//   2 · /plan-board publish.send.settings.mailchimp carries tagId and tagName. No tag means the whole audience.
//   Nothing else changed.
//
// v1.0.223 header follows.
// v1.0.223 (27 Nov 2026, IPP Test & Distribution S1, Jeff by voice): THE APPROVAL NOTE GOES TO THE INBXIFY RELATIONSHIP EMAIL.
//   Business Email on PUBLISHERS is the publisher's public address (reader contact-form messages, the site's Advertise
//   link). The address inbxify uses to write to the publisher is the new required PUBLISHERS Email field
//   "inbxify Relationship Email" (slug inbxify-relationship-email). Changed from v1.0.222:
//   1 · /plan-board publish.send names it relationshipEmail (was businessEmail), fields.relationshipEmail
//       (was fields.businessEmail), and canTest needs it. A publisher without one gets a problem naming the field.
//   2 · POST /test-note sends the approval note to it, read here from PUBLISHERS, never from the page.
//   Nothing else changed. HC-P-MC1-8 now reads: the approval note goes to the inbxify Relationship Email only.
//
// v1.0.222 header follows.
// v1.0.222 (27 Nov 2026, IPP Test & Distribution S1 · Mailchimp build): THE TEST AND DISTRIBUTION DATA AND SENDS.
//   Built to Mailchimp-Schedule-Scoping v0.4 and Jeff's rulings of 24 and 25 Nov: the approval note and the vendor
//   email go out from this Worker through Resend (it already holds RESEND_API_KEY); Make handles only Mailchimp.
//   1 · /plan-board publish.send: businessEmail (PUBLISHERS business-email), seedEmails (PUBLISHERS seed-emails, JSON
//       [ { email, label } ], none allowed), testInboxes (IX_KV key test-inboxes, [ { email, service } ], one list for every
//       publisher), settings (TITLES-ADMIN send-settings, JSON { mailchimp: { audienceId, audienceName }, replyTo }),
//       fromName ("<Title name> | No. <issue number>", never the edition letter), canTest (Business Email and reply-to
//       both set), answer (the publisher's answer from the Portal), problems (each names where to set what is missing),
//       fields (the slugs the pages write, including NEWSLETTER mailchimp-campaign-id).
//   2 · POST /test-note (staff login or X-IX-Key; allowed origin): { n, subject, text }. Sends the approval note to the
//       publisher's Business Email only, read here from PUBLISHERS, never from the page; reply-to the title's reply-to;
//       from "<title>" <publisher slug>@MAIL_FROM_DOMAIN. Refused unless the issue is released.
//   3 · POST /vendor-send (staff login or X-IX-Key): { n, subject, text, to[], cc[], fileName?, sender? }. Sends the vendor
//       email with the vendor's file attached (the /email-html file with our open picture and click links, s=stirista).
//       Only addresses in IX_CONFIG.vendor (email, cc) and the title's reply-to are taken. Refused unless the issue is
//       released and its test was called good on the current compile.
//   4 · GET /test-review?n= (Portal: a member of the issue's publisher, or staff): the issue, the email as readers get
//       it (no open picture and no click links, so a look is not counted as a read), the test's sentAt and any answer.
//   5 · POST /test-answer (same login): { n, answer: "approved" | "changes", words }. Kept in IX_KV test-answer:<n> with
//       when, who and which test (forSentAt). Refused when no test was sent or the test is already called good.
//   HARDCODING: HC-P-TD1-1 the KV key test-inboxes; HC-P-TD1-2 the KV key test-answer:<n>; HC-P-TD1-3 the vendor email's
//   sender name "distribution" (IX_CONFIG.mail.vendorFrom overrides); HC-P-MC1-1 the from-name pattern; HC-P-MC1-6 both
//   emails from MAIL_FROM_DOMAIN. Needs the MEMBERS binding (as /customer-ads does), RESEND_API_KEY and MAIL_FROM_DOMAIN
//   (as /form does) and IX_KV. No new Worker settings.
//
// v1.0.221 header follows.
// v1.0.221 (27 Nov 2026, Local Domains S1): GET /domains, THE ONE LIST OF TITLE DOMAINS.
//   Jeff, 27 Nov: one list of title domains for every Worker (ix-domains now; ix-perf and the email click rule
//   next, built by the Performance Report chat). Only the title's own pages are served on its domain.
//   1 · GET /domains (public, read-only, any origin). Answer:
//         { ok, version, field, domains: [{ host, titleId, titleSlug, titleName, adminId, adminSlug, publisherId }],
//           paths: ["/titles/", ...], problems }
//       host is TITLES "Site Domain" (found by its display name, any case), cleaned to a bare lower-case hostname
//       (no scheme, path or port), e.g. www.wyckoffliving.com. A title with the field empty is left out. Two titles
//       naming the same host are BOTH left out and problems says so: a domain must never show the wrong title.
//   2 · paths: the page types a title domain may serve. IX_CONFIG.domains.titlePaths when set, else the default
//       below (HC-P-LD1-1): /titles/ /nl/ /articles-blog-posts/ /archives/ /find/ /product-library/
//       /local-calendar/ /library-calendar-events/ /real-estate-library/. A renamed template path (e.g. /events/)
//       is a change to IX_CONFIG, not to code.
//   3 · Reads TITLES and TITLES-ADMIN through the read switch like the other public pages (the D1 copy when "site"
//       is on "d1"), kept like a page (edge cache, cacheSeconds). ?fresh=1 reads again.
//   Nothing else changed. Kept pages rebuild on their first visit after this version (keyed by VERSION, v1.0.219).
//   /health says 1.0.221.
//
// v1.0.220 header follows.
// v1.0.220 (27 Nov 2026, ASF Rethink chat, Jeff): EVERY WEB LINK IN THE DOWNLOADED EMAIL GOES THROUGH OUR CLICK LINK, OURS TOO.
//   Jeff, 27 Nov: "Article links in the Stirista version must go through localtap with the stirista source and the UTMs,
//   and so must the masthead, franchise bands and Save the link." WLN-125A's Stirista file had 11 ad and event links on
//   localtap but left out every link to our own site: the 7 article links (splash.inbxify.com), the masthead, the
//   franchise bands and Save the link. v1.0.211 skipped them on purpose ("counted when the page opens"), but a page
//   open cannot say which sender the reader came from (utm_source is the title, not the list vendor).
//   - withClickLinks no longer skips our own site and its subdomains (splash.inbxify.com). Only links already on the
//     click-link host are left as they are. Phone, text and email links, and over-long links, are left as before.
//   - The link is wrapped whole, so its utm codes travel inside. A splash link keeps everything after &to= as the
//     destination (the splash page and ix-perf realDest both read it that way), so the article's utm codes still reach
//     the article.
//   - ix-perf v1.2.4 accepts these: its known-link check reads every link of the compiled email, ours included, and
//     its reports already name a splash link by the article it leads to (realDest, v1.2.2). No ix-perf change.
//   - Same for every sender (Stirista and Mailchimp files). The stored HTML on the NEWSLETTER item is not changed.
//   Nothing else changes. /health says 1.0.220.
//
// v1.0.219 header follows.
// v1.0.219 (27 Nov 2026, Sponsored Label S1): THE SITE ASKS ix-sales FOR EVERY LIVE SPONSOR SALE, AND A DEPLOY CLEARS KEPT PAGES.
//   1 · salesSponsors asks ix-sales /sponsors with all=1. Without it ix-sales leaves out sales whose "On the website" is
//       "Weeks in an issue", a choice made so the site could fall back to the story's issue sponsor. v1.0.218 removed
//       that fallback (Jeff, 27 Nov: always the current sponsor from the sale), so every live sale now counts.
//   2 · When a franchise page or a franchise article finds no live sale, problems says so, naming the franchise, so an
//       unsponsored page can be told apart from a failed read.
//   3 · Kept page copies (edge cache) are keyed by VERSION, so a new version never answers from an older build.
//
// v1.0.218 header follows.
// v1.0.218 (27 Nov 2026, Sponsored Label S1): ON THE SITE, A FRANCHISE IS SPONSORED ONLY BY ITS CURRENT SALE.
//   Jeff, 27 Nov: "ALWAYS the franchise's current sponsor from the sale. IF NONE, THEN IT'S NOT SPONSORED." Every
//   article of a sponsored franchise shows the current sponsor, old stories included (current, not the sponsor the
//   story first ran with). The sponsor on a story's newsletter block no longer counts on the site.
//   1 · /site?article=: article.sponsor is the live Franchise Sponsor sale for the article's franchise on this title
//       (ix-sales /sponsors, the same read the franchise page makes), with source 'sale'. No live sale: null. A paid
//       article is never sponsored. buildArticlePage no longer looks at the newest edition's block sponsor; it hands
//       the franchise's PRODUCT LIBRARY id (plId) to buildArticleSite.
//   2 · /site?franchise=: franchise.sponsor is the live sale only (the "newest edition whose block has a sponsor"
//       fallback goes).
//   3 · /site-ads sponsors: the sale only (step 2, the live issue's franchise stories, goes). The stand-in read of
//       SALES RECORDS when ix-sales cannot be asked stays, since it is also the sale.
//   The newsletter itself is unchanged: its sponsors still come from the Revenue Picker. Kept pages rebuild on their
//   first visit after this version. /health says 1.0.218. Nothing else changed.
//
// v1.0.217 header follows.
// ix-issue-data-v1.0.217.js
// v1.0.217 (26 Nov 2026, Sponsored Label S1): ONE SPONSOR PHRASE ON EVERY PAGE.
//   Jeff, 26 Nov (option A): a paid article and a franchise or block sponsor say the same thing, "Sponsored by
//   <name>" ("Presented by" goes). The words are the same paid label (PUBLISHERS settings-json labels.sponsored,
//   else the platform token label-sponsored, paidLabelOf).
//   1 · /site answers labels: { sponsored, sponsoredFrom } for every page (issue, article, franchise, archives,
//       directory); ix-article v1.0.20 and ix-franchise v1.1.7 print it on the sponsor line.
//   2 · /site-ads answers the same labels, so ix-site-ads v1.0.16 can rewrite the sponsor lines of older saved
//       issues and draw the line above the card.
//   3 · /assemble is unchanged: it already sends labelSponsored, and the templates now use it for sponsors too
//       (email/web FA and TS, EV cards).
//   Kept pages rebuild on their first visit after this version. /health says 1.0.217. Nothing else changed.
//
// v1.0.216 header follows.
// ix-issue-data-v1.0.216.js
// v1.0.216 (26 Nov 2026, Sponsored Label S1): THE ISSUE PAGE TITLE USES "·", SO CHROME SAVES THE WHOLE NAME.
//   Jeff, 26 Nov: Chrome's Save As (Cmd+S) on an issue page suggested only "Wyckoff Living NOW.html": Chrome cuts the
//   file name at the first "|" of the page title. Tested on WLN-910A: with "·" Chrome keeps the whole title.
//   1 · The OG title (the NEWSLETTERS OG Title the compile saves; the NEWSLETTERS Template's Title Tag is bound to it)
//       is now "<title name> · No. <issue no> · <date>", was "<title name> | No. <issue no> | <date>". It is also the
//       tab, search and share title, which change the same way. Issues already compiled keep their title until
//       they are compiled again.
//   HARDCODING (provisional): HC-P-SL1-2 the title's separator " · " and the word "No." (the "No." was already typed).
//   /health says 1.0.216. Nothing else changed.
//
// v1.0.215 header follows.
// ix-issue-data-v1.0.215.js
// v1.0.215 (26 Nov 2026, Sponsored Label S1, built on Image Links S4d's v1.0.214): THE PAID LABEL, WORKED OUT IN ONE PLACE.
//   Jeff's rulings, 25 and 26 Nov: a paid article reads "Sponsored by <customer>" ("Paid for by" goes) in the email,
//   the web issue and on the article page. The words are set per PUBLISHER, not per title. A publisher that sets
//   nothing gets the platform default. A franchise or block sponsor keeps "Presented by" (30 Oct): not touched here.
//   1 · paidLabelOf(): PUBLISHERS settings-json "labels": { "sponsored": "<words>" } (stored the way siteAds is,
//       Jeff 26 Nov), else the platform token label-sponsored from the title's token file chain (TITLES-ADMIN
//       email-tokens-file, ix/email-tokens-v24 or later: "Sponsored by"). Answers { words, from }, from =
//       publisher, platform or none. No words are typed in this file.
//   2 · /assemble (and everything built on assembleIssue): both bodies' context gain labelSponsored (the words) and
//       labelSponsoredFrom. newsletter-render v1.25.0 prints them as ctx.label-sponsored before the buyer's name.
//       A problem (bad JSON, a token chain with no label) is a warning only when the issue holds a paid block.
//   3 · /site?article=: a paid article's site.article.paid gains label and labelFrom, read the same way (the
//       title's TITLES-ADMIN, its publisher). ix-article v1.0.19 prints "<label> <buyer>". A sponsored article is
//       unchanged. Problems go to site.problems. The kept page copy refreshes when the page is next rebuilt.
//   /health says 1.0.215. Nothing else changed.
//   HARDCODING (provisional): HC-P-SL1-1 PAID_LABEL (the settings-json key "labels", the entry "sponsored" and
//   the token name label-sponsored). Closes HC-P-PAE-1 (the words typed into 13 templates).
//
// v1.0.214 (26 Nov 2026, Image Links S4d): ADS PICTURES ARE img-main ONLY; THE ONE-TIME ADS ROUTES ARE GONE.
//   Jeff, 26 Nov: every ADS picture is in img-main (backfill report 26 Nov: nothing left to write), Ad Maker
//   (ta-admaker v4.12.8, ix-sales v1.3.19) reads img-main, and the old picture fields are to be deleted.
//   1 · adPicture(fd, shape) answers img-main when the row's Ad Type is that shape, is House Ad or cannot be
//       told; else ''. There is no fallback to banner-ad-link, sidebar-ad-link or splash-ad-link--get.
//       adMainPicture(fd) is img-main. shapeContent and shapeContentAny read every picture shape through it.
//   2 · The splash takes up to two Splash house rows, oldest first, one picture each (img-main). The
//       splash-ad-link-2---get second picture is gone (it is now its own row, WLN House · Splash 2).
//   3 · /ads-image-backfill (report, ?do=rename, ?do=backfill), ADS_IMG_REPORT and ADS_RENAME are removed, with
//       their helpers. JOIN.ad loses bannerLink, splashLink and splashLink2; SITE_ADS loses sidebarLink; the
//       unused houseSplashOf() is removed. The settings check now asks only that ADS has img-main.
//   CLEANUP_KEY and WEBFLOW_WRITE_TOKEN are no longer needed by any ADS route; delete them once this is live.
//   HARDCODING: HC-P-IL4-1 and HC-P-IL4-3 deleted with their code; HC-P-IL4-2 closed (AD_PICTURE keeps img-main,
//   add-type and the type labels to shapes, as HC-P-URL1-1). /health says 1.0.214.
//
// v1.0.213 header follows.
// ix-issue-data-v1.0.213.js
// v1.0.213 (25 Nov 2026, Image Links S4): ADS pictures read img-main first; the rename and the backfill.
//   Jeff, 25 Nov: ADS gets one picture field, img-main; the row's Ad Type says what the picture is.
//   1 · Every ad picture read goes through adPicture(fd, shape): img-main when the row's Ad Type is that shape
//       (or the type cannot be told), else the old field of that shape (banner-ad-link, sidebar-ad-link,
//       splash-ad-link--get). adMainPicture(fd) is the row's one picture (img-main, else the first old field).
//       shapeContent, the Asset Library thumb, the Revenue pool, house banners, the email banner (f_adImage)
//       and the site ads all read through them. LBP reads are left alone (lbp-photo-link moves with the LBP).
//   2 · The splash takes up to two of the title's Splash house ad rows, oldest first, one picture each
//       (img-main, else splash-ad-link--get). With one such row that still holds splash-ad-link-2---get, that
//       picture is the second, until the backfill makes it its own row. /splash answers ads: [ ... ] (the
//       pictures in order) and still ad and ad2 for splash v3.6; the IPP splash board's image and image2 too.
//       timing also carries titleMs and pictureMs when the title's tokens have splash-title-ms and
//       splash-picture-ms (email tokens v22); both are optional, ms and msNoAd stay required.
//   3 · /ads-image-backfill?do=rename: every ADS row that is not a house ad and not an LBP is named
//       "<Customer> · <BA|SB|SPL|TXA> · <Mon YYYY>" (the month it was made), with v2, v3 for a second and third
//       of the same customer, shape and month, in the order they were made. Rows with no customer or no known
//       type are listed and left. Preview without write=1.
//   4 · /ads-image-backfill?do=backfill: img-main = the clean link (host kept) of the field matching the type
//       (house splash: splash-ad-link--get); media-items gains the MEDIA row holding the same file, and when
//       none does, one MEDIA row is made (Image, Available, the row's title, the customer, image-url clean).
//       The house splash's second picture becomes its own row "<name> 2" (same titles, house kind, Ad Type and
//       Redirect Link, no customer), and every house row's customer is cleared (Jeff, 25 Nov). Preview without
//       write=1. Writing needs X-Cleanup-Key = CLEANUP_KEY and WEBFLOW_WRITE_TOKEN, as /re-image-backfill did;
//       limit=<n> takes the first n rows. A value counts only when Webflow echoes it (TOAST-TRUTH). Draft and
//       live versions are both written; new rows are made live.
//   The report (no do=) is as v1.0.212. /health says 1.0.213.
//   HARDCODING (provisional): HC-P-IL4-2 AD_PICTURE (img-main, the old field per shape, the type labels to
//   shapes); HC-P-IL4-3 ADS_RENAME (the codes BA, SB, SPL, TXA and the name pattern); HC-P-IL4-1 stays.
//
// v1.0.212 header follows.
// ix-issue-data-v1.0.212.js
// v1.0.212 (25 Nov 2026, Image Links S4): GET /ads-image-backfill, THE ADS PICTURE REPORT (read-only).
//   Jeff, 25 Nov: ADS gets one picture field, img-main; the row's Ad Type (add-type) says what the picture is.
//   Before anything moves, this report shows every ADS row as it stands. It writes nothing; there is no write=1.
//   Reads, staged (draft) versions: ADS, CUSTOMERS, PUBLICATION PLAN, NL-BLOCKS (the home table when the
//   plan-board read switch is on d1, else Webflow), MEDIA (when IX_CONFIG.collections.media is set).
//   Per row: customer, active or not, the Ad Type label, house kind, LBP, which picture fields hold a picture,
//   each link's kind (clean, sized, file name, not Uploadcare), what img-main would get (the clean link of the
//   field that matches the type), and the MEDIA rows holding the same Uploadcare file.
//   Active = a customer's current-banner/sidebar/splash/text-ad pointer names the row, or an NL-BLOCKS row of a
//   plan dated 7 days ago or later holds it (asset-ad or asset-ad-sponsor). The 7 days is ADS_IMG_REPORT.activeDays.
//   Lists: rows with no type; rows with two or more pictures; rows whose picture doesn't match their type (incl. a
//   picture type with no picture, and a Text Ad holding a picture); every splash-ad-link-2---get value; LBP rows
//   (information only, S4 leaves them); house rows; links that are not Uploadcare; inactive non-house, non-LBP rows
//   grouped by customer (the delete review). Fields: Ad Type's field type, choices and Required; img-main if made;
//   the old picture fields' types; every Image field on ADS and how many rows fill it.
//   Nothing else changes; the old fields are still read exactly as in v1.0.211. /health says 1.0.212.
//   HARDCODING (provisional): HC-P-IL4-1 ADS_IMG_REPORT (type labels to shapes, the old fields per shape, the
//   7-day window). The report route and this constant go in a later version.
//
// v1.0.211 header follows.
// v1.0.211 (24 Nov 2026, Performance Report S5): OUR OWN CLICK LINKS IN THE DOWNLOADED EMAIL (/email-html).
//   Jeff, 24 Nov: the list vendor's own click links fail on phones, so clicks are counted by us (ix-perf v1.2.1 GET /r).
//   When the Worker variable CLICK_LINK_URL is set (https://localtap.link/r), GET /email-html rewrites every link of
//   the downloaded file THAT LEAVES OUR SITE to
//       <CLICK_LINK_URL>/<NEWSLETTER id>/<sender>/<the link, base64url>
//   The sender is the same s= value the open picture takes (stirista, mailchimp; "email" when none is named).
//   - Only http and https links whose site is not ours (ASM.urls.site's domain and its subdomains) are rewritten.
//     Links to our own pages are counted when the page opens, so they are left as they are. Phone, text and email
//     links are left as they are. A link already pointing at CLICK_LINK_URL is left as it is.
//   - The link itself is not changed: its utm codes travel inside, and ix-perf sends the reader to it as written.
//   - The stored HTML on the NEWSLETTER item is not changed. Only the file handed to the browser is. /link-check,
//     the web page and "View the email" in the IPP read the stored HTML and see the plain links.
//   - CLICK_LINK_URL blank, or not an https address: nothing is rewritten. Blanking it is the off switch; no deploy.
//   - The answer carries the header X-IX-Click-Links: "on <how many>", "none" or "off".
//   Deploy ix-perf v1.2.1 BEFORE setting CLICK_LINK_URL: an older ix-perf has no /r and every rewritten link would fail.
//   Built on v1.0.210. Nothing else changes.
//   HARDCODING: HC-P-PR5-11 the link shape above and the 2,400 character limit (a longer link is left as it is).
//   The address itself is NOT in the code: it is the Worker variable CLICK_LINK_URL.
// v1.0.210 (24 Nov 2026, Publisher Portal S12 · Build 2): THE REVENUE TAB'S DONE TICKS, AND EACH SECTION'S FRANCHISE, ON /plan-board.
//   Built on main's v1.0.208 (Content Home S16). Carries the two changes first written on the branch agent-pp12-build2 as
//   v1.0.207, v1.0.208 and v1.0.209; none was deployed, and main holds other files under v1.0.207 and v1.0.208.
//   The branch's v1.0.209 is retired.
//   1 · DONE TICKS (Jeff, S11, 23 Nov, ruling 5): one Done tick per Revenue pill, on the new NEWSLETTER field Revenue Done
//       (revenue-done, Plain text, a comma list such as "banners,splash,sponsors,skip:<franchise id>"). The IPP writes it through
//       Scenario 124 op nlmeta, as it writes clone-pending.
//       · /plan-board publish.fields.revenueDone: the slug (revenue-done, or IX_CONFIG.revenueDoneField); publish.types.revenueDone
//         its Webflow type, null with a warning while the field does not exist.
//       · each newsletter's values.revenueDone: the list, read as clonePending is (v1.0.132): split on commas, trimmed, blanks dropped.
//       Not changed, on purpose: a clone does not copy revenue-done (only IX_CONFIG.clone.nlCarry is copied), so a new issue starts
//       with every pill unticked; and revenue-done is not a stamp field, so a released issue refuses a Done write at the release
//       check like every other Revenue change.
//   2 · SECTION → FRANCHISE: the Sponsors pill lists every franchise the title sells (ix-sales /franchises, PRODUCT LIBRARY ids) and the
//       live sponsor sale per franchise (ix-sales /revenue, franchiseId). A slot's section is a SECTIONS row, which points at its
//       franchise through the SECTIONS Reference field to PRODUCT LIBRARY (the same field /site-ads reads). /plan-board
//       slots[].section gains franchiseId: that PRODUCT LIBRARY id, or null when the section names none. No new read.
//   Nothing else changes. /health says 1.0.210.
//   HARDCODING (provisional): HC-P-PP12-1 the default slug revenue-done (REVENUE_DONE_FIELD). The SECTIONS Reference field is found by
//   its target collection (C.franchises), not typed.
//
// v1.0.208 header follows.
// v1.0.208 (24 Nov 2026, Content Home S16 · phase 4b): THE TWO HOME TABLES ARE READ FROM D1 WHERE A ROW'S ID MAY NOT BE
//   WEBFLOW'S. Built on v1.0.207 (Image Links S3). Since ix-content v1.3.0, a table on its D1-first save path
//   (ALLOCATIONS since 23 Nov; NL-BLOCKS next) gives new rows an id of its own; the Webflow copy has another id (wf_id).
//   1 · The Compile hold ("<print item> has no article yet") names each print item from D1 by id (or wf_id), and asks
//       Webflow only when D1 has no such row. Before, it asked Webflow by the D1 id and said "A print item".
//   2 · /page-frame-backfill reads NL-BLOCKS from the D1 home table instead of listing every NL-BLOCKS item from Webflow
//       (Content Home S14 finding 10). An empty or unreachable table falls back to Webflow.
//   Neither depends on contentHome.reads. Nothing else changed.
//
// v1.0.207 (23 Nov 2026, Image Links S3): LISTINGS READ ONLY img-main; /re-image-backfill IS GONE.
//   The backfill ran 23 Nov: 15 listings filled, 30 writes (draft and published) all echoed back, and the check
//   after showed 15 clean img-main links, nothing left to fill, 8 listings with no picture. So:
//   1 · rePhotoOf() reads img-main only (JOIN.re.photo). RE_PHOTO_OLD and the fallback to property-image-link
//       are deleted. HC-P-IL3-1 closed.
//   2 · GET /re-image-backfill is deleted (one-time route, v1.0.206), with RIB and its helpers.
//   The Worker no longer reads property-image-link. Built on v1.0.206. Nothing else changes. /health says 1.0.207.
//
// v1.0.206 header follows.
// v1.0.206 (23 Nov 2026, Image Links S3): REAL ESTATE GETS img-main; /re-image-backfill.
//   REAL ESTATE holds the listing photo in property-image-link (Plain text). Uploadcare Raw Links scoping v0.3
//   ruled one new field, img-main ("Main image", Plain text, raw Uploadcare link only), as on EVENTS (S2).
//   1 · Every listing picture read goes through rePhotoOf(): img-main first, then property-image-link. Same places
//       as before: /plan-board listing thumb, the slot read (photo, thumb), and the email and web listing cards
//       (photo, photoLead, f_rePhoto, x_hasREPhoto). Before img-main is filled, the pictures come out exactly as in
//       v1.0.205. The old slug sits in RE_PHOTO_OLD (HC-P-IL3-1); the next version deletes it and this fallback.
//   2 · NEW GET /re-image-backfill (one-time, the next version deletes it). Reads every REAL ESTATE item, draft
//       and published, archived included (old issues still show their listings).
//         no write=1 → the report: does img-main exist on REAL ESTATE; does hero-image-link exist, and every
//         picture-like field on the collection; per field, how many links are clean, carry a size or a file
//         name, are not Uploadcare, or are empty; listings whose hero-image-link holds a picture the old field
//         doesn't; and what img-main would get. Writes nothing.
//         write=1 [&limit=N] → fills img-main with the clean link (host + photo id, ucBase) from
//         property-image-link. A link that is not Uploadcare is not written (listed instead). Needs
//         X-Cleanup-Key = CLEANUP_KEY and WEBFLOW_WRITE_TOKEN, as /event-image-backfill did. Checks every value
//         Webflow echoes back (TOAST-TRUTH). Refuses when img-main is not on REAL ESTATE yet.
//   Built on v1.0.205. Nothing else changes. /health says 1.0.206.
//   HARDCODING (provisional): HC-P-IL3-1 RE_PHOTO_OLD and RIB (the backfill's field names), both go next version.
//
// v1.0.205 header follows.
// v1.0.205 (23 Nov 2026, Image Links S2): EVENTS READ ONLY img-main; /event-image-backfill IS GONE.
//   The backfill ran 23 Nov: 26 events filled, 45 writes (draft and published) all echoed back, and the check
//   after showed 26 clean img-main links, nothing left to fill, 21 events with no picture. So:
//   1 · evPhotoOf() reads img-main only (JOIN.event.photo). EV_PHOTO_OLD and the fallback to
//       event-hero-image-ulc-link-ev-1-only and event-image-url are deleted. HC-P-IL2-1 closed.
//   2 · GET /event-image-backfill is deleted (one-time route, v1.0.202), with EIB and its helpers.
//   The Worker no longer reads either old EVENTS field, so Legacy Sunset can delete them once Make 104 and G
//   stop writing them. Built on v1.0.204 (Publisher Portal S10). Nothing else changes. /health says 1.0.205.
//
// v1.0.204 header follows.
// v1.0.204 (23 Nov 2026, Publisher Portal S10): A FRANCHISE IS NAMED BY ITS PRODUCT LIBRARY NAME.
//   Jeff, 23 Nov: wherever the site names a franchise it uses the product's Name. Three reads named it three
//   ways: /site-ads sponsors[slug].franchise and franchises[].name took Short Name first (a code on some rows:
//   "home", "ev", "fran"), and /site?franchise= took the SECTIONS name first. So one page said "Search Pet
//   Corner" while its sponsor line said "Pet Spotlight is presented by", and a Home Corner sponsor would have
//   read "home is presented by". All three now read PRODUCT LIBRARY Name first; the old sources stand in only
//   when Name is empty. franchises[].names (every name a franchise answers to, used to match past issues) is
//   unchanged. No new field, no new hardcode. Built on v1.0.203 (Image Links S1). /health says 1.0.204.
//
// v1.0.203 header follows.
// v1.0.203 (23 Nov 2026, Image Links S1): COMMENTS ONLY. The clean-email-art agreement with newsletter-render is
//   named on both sides (doc-maintenance review, 23 Nov, §PAIR). /assemble sends the email copy of f_franchiseArt
//   as a bare Uploadcare base (HC-P-IL1-4) because newsletter-render sizes only a bare base (HC-P-IL1-5). No code
//   changed. Built on v1.0.202 (Image Links S2). /health says 1.0.203.
//
// v1.0.202 header follows.
// v1.0.202 (23 Nov 2026, Image Links S2): EVENTS GET ONE PICTURE FIELD, img-main.
//   EVENTS holds one picture in two fields today: event-hero-image-ulc-link-ev-1-only ("Event Hero Image
//   (ULC)", the main one) and event-image-url ("Event Image URL", the same value). Uploadcare Raw Links
//   scoping v0.3 ruled one new field, img-main ("Main image", Plain text, raw Uploadcare link only).
//   1 · Every event picture read goes through evPhotoOf(): img-main first, then the hero field, then
//       Event Image URL. Same places as before: /plan-board event thumb, the slot read (photo, thumb),
//       and the email and web event cards (photo, photoLead, photoRow). Before img-main is filled, the
//       pictures come out exactly as in v1.0.201. The two old slugs sit in EV_PHOTO_OLD (HC-P-IL2-1);
//       the next version deletes them and this fallback.
//   2 · NEW GET /event-image-backfill (one-time, goes with v1.0.203). Reads every EVENTS item, draft and
//       published, archived included (old issues still show their events).
//         no write=1 → the report: does img-main exist on EVENTS; per field, how many links are clean,
//         carry a size or a file name, are not Uploadcare, or are empty; the pairs that disagree; events
//         where only Event Image URL holds the picture; and what img-main would get. Writes nothing.
//         Allowed origins or no key needed: it shows only links already on the public site.
//         write=1 [&limit=N] → fills img-main with the clean link (host + photo id, ucBase) from the hero
//         field, else from Event Image URL. A link that is not Uploadcare is not written (listed instead).
//         Needs X-Cleanup-Key = CLEANUP_KEY and WEBFLOW_WRITE_TOKEN, as /image-fields-cleanup. Checks every
//         value Webflow echoes back (TOAST-TRUTH). Refuses when img-main is not on EVENTS yet.
//   Built on v1.0.201. Nothing else changes. /health says 1.0.202.
//
// v1.0.201 header follows.
// v1.0.201 (23 Nov 2026, Image Links S1 · phase 1b): THE WORKER NO LONGER READS ARTICLES main-image.
//   Legacy Sunset S2 hand-off v0.2: every reader moves off the ARTICLES field main-image ("LEGACY: newsletters
//   only, do not use", a Webflow Image field) so Legacy Sunset S3 can delete it. Jeff said yes, 23 Nov.
//   The three fallbacks go. Each read main-image only when the Uploadcare Main link was empty:
//     1 · /plan-board article thumb (the IPP Picker's tiles): the Main link, card size, else none.
//     2 · /article and /site?article= image.src: the Main link, card size, else none.
//     3 · cardImage() (article cards on /site, /archives, franchise pages): the Main link, else none.
//   An article with no Main link now shows no picture in these places instead of the old Webflow copy.
//   Built on v1.0.200 (Content Home S14). Nothing else changes. /health says 1.0.201.
//
// v1.0.200 header follows.
// v1.0.200 (23 Nov 2026, Content Home S14): PF BACKFILL FINDS THE OLD ISSUES' ARTICLES IN THEIR SAVED PAGES.
//   Built on v1.0.199. Found by the S14 audit: 100 of Wyckoff Living NOW's 160 ARTICLES, all published, have no
//   latest-newsletter and no associated-newsletter. Legacy Sunset S2 deleted ARTICLES "♦️ NEWSLETTER", the only link
//   from a picker-era article to its issue; latest-newsletter is written only by /page-frame-backfill (daily, PF
//   Backfill scenario), which placed an article through NL-BLOCKS rows, associated-newsletter or the article's plan.
//   Picker-era issues have none of those, so their articles were never placed, and every daily run writes them empty.
//   So the article page's band has no issue line, and Past Issues cards before NL-BLOCKS list no headlines.
//   1 · A FOURTH SOURCE, LAST. Each newsletter's saved page (NEWSLETTER web HTML, else email HTML) is read for links to
//       articles (the article path, ARCHIVE_PATHS.article or IX_CONFIG.sitePaths.article, then the ARTICLES slug). An
//       article that NL-BLOCKS rows, associated-newsletter and its plan cannot place takes the newsletters whose saved
//       page links to it. Then the same rule as before: the newest edition that counts (date passed; compiled or
//       published). Articles the first three sources place are untouched, so the NL-BLOCKS path does not change.
//   2 · REPORT. report gains fromSavedPages (articles placed this way) and fromSavedPagesList [{ article, issue }]
//       (first 300).
//   3 · DRY RUN. GET /page-frame-backfill?report=1 from an allowed origin (e.g. the console on www.inbxify.com) answers
//       { ok, report } with no key and no batches. The route writes nothing either way: the PF Backfill scenario applies
//       the batches, as before. The keyed call (X-IX-Key) is unchanged.
//   /health says 1.0.200. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH14-8 the saved-page link rule (the article path from ARCHIVE_PATHS / sitePaths).
//
// ix-issue-data-v1.0.199.js header follows.
// ix-issue-data-v1.0.199.js
// v1.0.199 (23 Nov 2026, Image Links S1): THE PUBLISHER'S HEADSHOT IS A CIRCLE IN THE PICTURE ITSELF.
//   Jeff, 22 Nov: the headshot "should be a circle". v1.0.192 sent a square (scale_crop 240x240) and left the
//   circle to CSS. Outlook ignores border-radius, so there it showed square. ASM.uc.headshot now cuts the circle
//   in Uploadcare: -/scale_crop/160x160/smart_faces/-/border_radius/50p/-/format/png/
//   PNG keeps the corners clear on every background. 160 px covers the 50 px circle at three times.
//   Same fields as v1.0.192: /assemble publisherHeadshot, /site publisher.photo. HC-P-IL1-1 (headshot) changes.
//   Built on v1.0.198 (Content Home S14). Nothing of v1.0.198 or earlier changes. This replaces the Image Links
//   v1.0.195 file of 22 Nov, which was never committed or deployed; Content Home S14 shipped its own v1.0.195. /health says 1.0.199.
//
// v1.0.198 header follows.
// v1.0.198 (23 Nov 2026, Content Home S14 · phase 3, last route): /assemble (Compile) GOES ON THE READ SWITCH.
//   Built on v1.0.197. Scoping v0.4 §5 and ruling 3: home tables from D1; collections that stay in Webflow fresh from
//   Webflow, as today.
//   1 · THE SWITCH. Key "assemble" in KV contentHome.reads (it holds "webflow" today, so deploying changes nothing).
//         (no value) or "webflow"   exactly as v1.0.197
//         "d1"                      buildIssue's NL-BLOCKS come from the D1 home table for the newsletter's title
//                                   (plus rows with no title), instead of a full Webflow list of every publisher's
//                                   NL-BLOCKS. If the table is empty or D1 fails, Webflow's list as before.
//       Nothing else /assemble reads changes: NEWSLETTER and PLAN by id, articles, events and listings by id, and the
//       lists (titles, designs, ads, customers, sections, franchises ...) stay fresh from Webflow on every Compile
//       (ruling 3; "every compile reads fresh", 30 Oct). The planner's d1 copy is never turned on here.
//       /assemble's error answer and meta carry reads { route, value, from }; meta.readFrom names NL-BLOCKS' source.
//   2 · /read-compare?route=assemble&n=<NEWSLETTER id>&parentId=<PLAN id or the NEWSLETTER id> builds the issue twice
//       (Webflow's list, then the home table) and compares the assembled email and web bodies, counts and og. It writes
//       nothing: assembleIssue only reads.
//   With this, buildIssue no longer lists every NL-BLOCKS row on "d1"; only pageFrameBackfill (a one-time tool) does.
//   /health says 1.0.198. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH14-7 "assemble" joins the routes on the switch (extends HC-P-CH11-2).
//
// ix-issue-data-v1.0.197.js header follows.
// ix-issue-data-v1.0.197.js
// v1.0.197 (23 Nov 2026, Content Home S14): THE PUBLISHED-VERSION RULE ASKS THE DATES FIRST.
//   Built on v1.0.196. Found by the compare probe on "Chewy Molasses Cookies": a published item saved with changes it
//   has not published carries isDraft true in the Designer copy, though its published version is still on the site.
//   v1.0.195 read isDraft as "off the site" and left such an item out. The rule (pubState, HC-P-CH14-2) is now:
//     never published (no lastPublished)                          off
//     taken off the site (live_off_at at or after lastPublished)  off
//     changed since it was published (lastUpdated after lastPublished), whatever isDraft or isArchived say
//                                                                 Webflow's published item by id (missing there = off)
//     isDraft or isArchived, and unchanged since publishing       off
//     otherwise                                                   the copy
//   Nothing else changed. /health says 1.0.197.
//
// ix-issue-data-v1.0.196.js header follows.
// ix-issue-data-v1.0.196.js
// v1.0.196 (23 Nov 2026, Content Home S14): THE PUBLIC-PAGE COMPARE REPORTS EACH SIDE, AND CAN PROBE ONE ITEM.
//   Built on v1.0.195. Only /read-compare?route=site changes; no public page or read changes.
//   1 · Each build is run on its own. An error on one side no longer ends the compare: the answer carries
//       webflowError / d1Error { status, message }. Both sides answering the same status (e.g. 404, an item that is not
//       on the live site) counts as the same; one side failing, or different statuses, is one difference.
//   2 · &probe=1 on page=article or page=issue adds probe: the copy's row for that slug (id, isDraft, isArchived,
//       lastUpdated, lastPublished, liveOffAt, and the published-version rule's verdict: copy, webflow or off) and
//       Webflow's published item by that id (found, lastPublished, lastUpdated). Costs one Webflow call.
//   /health says 1.0.196. Nothing else changed.
//
// ix-issue-data-v1.0.195.js header follows.
// ix-issue-data-v1.0.195.js
// v1.0.195 (22 Nov 2026, Content Home S14 · phase 3, reads switch): THE PUBLIC PAGES GO ON THE READ SWITCH.
//   Built on v1.0.194. Nothing of v1.0.194 changes. Rulings (Jeff, 22 Nov): public pages read an item from the D1 copy
//   only when it has not changed since it was published, else that one item's published version from Webflow; and the
//   page rebuild after a publish is started by ix-content once its copy holds the new version (ix-content v1.2.3).
//   1 · THE SWITCH. One key, "site", in KV contentHome.reads, for every public builder: /site (title, ?issue=, ?article=,
//       ?franchise=), /archives, /directory, /site-ads, /article, /splash, /form's title read, /warm and /changed.
//         (no value) or "webflow"   exactly as v1.0.194
//         "d1"                      the reads in 2 and 3
//       The KV value holds "site":"webflow" today, so deploying this version changes nothing.
//   2 · WHAT "d1" READS. The change is in the Run's read layer (listAll, getItem, getMany, cachedList), not in the
//       builders, so every builder reads the same way:
//         NL-BLOCKS and ALLOCATIONS   the home tables (as /plan-board on "d1")
//         a read of what Webflow holds in the Designer (run.live off: plans, customers, sections, franchises, titles,
//         media ...)                  the copy, as it is
//         a read of the published site (run.live on: ARTICLES, NEWSLETTERS, ADS ...) the published-version rule:
//           draft, archived, never published, or taken off the site (ix-content's live_off_at, newer than its last
//           publish)                  left out, as Webflow's published list leaves it out
//           changed since it was published (lastUpdated after lastPublished)
//                                     that item's published version, from Webflow by id; when more items need it than
//                                     Webflow's published list has pages, the whole published list is read instead
//                                     (whichever costs fewer calls)
//           otherwise                 the copy (it holds exactly the published version)
//         a collection the copy does not hold   Webflow, as before
//       buildIssueSite skips its published ?slug= lookup on "d1" and finds the issue in the published list.
//       meta gains reads { route, value, from } and siteLive { <collection>: { copy, webflow, off, wholeList? } }.
//   3 · /changed takes X-IX-Key (ix-content's ISSUE_DATA_KEY) as well as ?key=<WARM_KEY>, and an item may carry
//       titleAdminId. When a page's build answers 404 (the item left the site), its kept copies are removed (this data
//       centre's cache, KV) and its title's page, Archives and Directory are rebuilt. A kept page whose background
//       rebuild answers 404 is also dropped, so an item taken off the site stops showing in other locations too.
//   4 · /read-compare?route=site&page=<title|issue|article|franchise|archives|directory|site-ads|splash|article-page>
//       builds one public page twice, Webflow only and then "d1", and lists every difference. Parameters: title=<slug>
//       (title, archives, directory, site-ads, franchise), issue=<NEWSLETTER slug>, article=<ARTICLES slug>,
//       franchise=<PRODUCT LIBRARY slug>, n=<NEWSLETTER id> (splash), slug=<ARTICLES slug> (article-page). The compare
//       writes no page copy.
//   /health says 1.0.195. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH14-1 "site" joins the routes on the switch (extends HC-P-CH11-2); HC-P-CH14-2 the
//   published-version rule above (Webflow's own lastUpdated, lastPublished, isDraft, isArchived; ix-content's
//   live_off_at); HC-P-CH14-3 /changed accepts X-IX-Key.
//
// ix-issue-data-v1.0.194.js header follows.
// v1.0.194 (22 Nov 2026, Content Home S13 · phase 3, reads switch): /quill-status AND /article-print GO ON THE READ SWITCH.
//   Built on v1.0.193 (Publisher Portal S10, branch agent-pp-s10-build1), which is built on v1.0.192 (Image Links S1).
//   Nothing of v1.0.193, v1.0.192 or v1.0.191 changes.
//   1 · THE SWITCH. Two more keys in KV contentHome.reads: "quill-status" and "article-print". For each:
//         (no value)  exactly as v1.0.193: every read from Webflow (neither used the D1 copy before)
//         "webflow"   the same as no value
//         "d1"        the reads in 2 and 3
//       The KV value holds "quill-status":"webflow" (an old placeholder) and no "article-print", so deploying this
//       version changes nothing.
//   2 · /quill-status with "d1": PUBLICATION PLANS, NEWSLETTERS and TITLES from the copy instead of Webflow's lists
//       (10-minute cache). Quill's status is a picture of every title, not a lock, so the copy is the right source.
//       Its answer is unchanged.
//   3 · /article-print with "d1": the ALLOCATIONS rows from the home table, instead of a full Webflow list. The print
//       items are still found by the article, and the answer is unchanged.
//   4 · Both answers' meta gain reads { route, value, from }, and copyAge when D1 answered.
//   5 · /read-compare covers both: ?route=quill-status (no id) and ?route=article-print&planId=<ARTICLES id> (the
//       compare's id parameter is named planId for every route; here it carries the article).
//   /quill-status's body moved into buildQuillStatus() and /article-print's into buildArticlePrint(), so the compare can
//   build each twice; both answers are unchanged. /health says 1.0.194. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH13-7 "quill-status" and "article-print" join the routes on the switch (extends
//   HC-P-CH11-2).
//
// ix-issue-data-v1.0.193.js header follows.
// v1.0.193 (22 Nov 2026, Publisher Portal S10 · Build 1): THE FRANCHISE SPONSOR COMES FROM THE SALE, EVERYWHERE ON THE SITE.
//   Rulings (Jeff, 15 and 19 Nov): a franchise sponsor comes from the Franchise Sponsor sale first, then the sponsor on
//   the franchise's story. One sponsor per franchise at a time; the sponsor is shown for the whole month its sale covers.
//   The franchise page read the story only (the sale read there was switched off in v1.0.118), so "Presented by" went
//   missing on a week the franchise ran no sponsored story, while /site-ads already drew the sale's banner.
//   1 · ONE READ, IN ix-sales. New helper salesSponsors(): GET /sponsors?title=<TITLES-ADMIN id> on ix-sales v1.3.11
//       through a new service binding SALES → ix-sales, signed with this Worker's IX_SERVICE_KEY (ix-sales already holds
//       the same value as ISSUE_DATA_KEY, so there is no new secret). ix-sales decides what is live: not Ended, sold on
//       the title, this month inside the record's run, one per franchise.
//   2 · /site-ads sponsors: the sale rung is that read. A sale that has not started yet, or whose run is over, no longer
//       counts (the old rung read any Active record). If the SALES binding or the key is missing, or ix-sales does not
//       answer, the old direct read of SALES RECORDS stands in and problems[] says so; it goes when the binding is proven.
//   3 · /site?franchise= franchise.sponsor: the sale's customer first (same read), else the story rule as before. So the
//       franchise page carries "Presented by" and the banner on every week of a month the sale covers.
//   Built on v1.0.192 (Image Links S1, Content Home S13); every v1.0.192 and v1.0.191 change is kept.
//   Past issues (rule 6) and the franchise page's banner follow /site-ads and need no page change. Nothing else changes.
//   BINDINGS: add SALES → ix-sales (Cloudflare, this Worker, Settings, Bindings, Service binding, name SALES).
//   HARDCODING: HC-P-PP10-5 the binding name SALES and the address https://ix-sales/sponsors. HC-P-CBS9-3 (SALES RECORDS
//   slugs known to two Workers) stays only for the stand-in read and retires with it.
// v1.0.192 (22 Nov 2026, Image Links S1): EVERY PICTURE THE WORKER HANDS OUT IS SIZED WHERE IT IS SHOWN.
//   Jeff's ruling, 22 Nov (WLN-124B closure, ruling 1): every Uploadcare link is stored clean (host and photo ID,
//   nothing after) and sized where it is shown, for every image field. Ruling 2: no clean-up project; ucBase() drops
//   any stored resize, crop or file name as the Worker reads. Found: the banner (lightBlock f_adImage) and the paid
//   ad went out as stored, so JH Renovations' and Kitchen Wise's banners loaded full size.
//   Built on S13's v1.0.191 (Jeff sequenced it: S13 first, this on top). Nothing of v1.0.191 changes.
//   1 · NEW RECIPES in ASM.uc (HC-P-IL1-1). Every one keeps the whole picture except headshot:
//         ad       -/preview/1400x1400/-/format/auto/-/quality/smart/   banners, sidebars, sponsor, paid, splash ads.
//                                                                       Whole artwork, never cropped, never enlarged.
//         art      -/preview/1400x1400/-/format/auto/-/quality/smart/   franchise art and wordmark, masthead art.
//         logo     -/preview/800x800/-/format/auto/-/quality/smart/     business, agent, title and splash logos, mascots.
//         headshot -/scale_crop/240x240/smart_faces/-/format/auto/-/quality/smart/
//                                                                       the publisher's headshot. Both surfaces show it
//                                                                       as a 50 px square (circle); email forces 50x50,
//                                                                       so a tall photo was squashed there until now.
//         icon     -/preview/256x256/-/format/png/                      the site's tab icon (favicon). PNG, not auto.
//   2 · THE FIELDS, from the code (HC-P-IL1-3). Each goes through ucSized(); a link that is not Uploadcare (a Webflow
//       asset, words in a text ad) comes back exactly as stored.
//       /assemble, light lane:  f_adImage (banner) · ad.
//       /assemble, heavy lane:  f_sponsorAd, f_paidAd · ad. f_authorLogo, f_reAgentLogo, TXA card logo,
//                               f_franchiseMascot · logo. f_franchiseWordmark · art (measured after sizing; the
//                               email band reads only its proportions, which a preview keeps).
//                               f_franchiseArt · see 3.
//                               Event photos (photo, photoLead, photoRow) and listing photos (photo, photoLead,
//                               f_rePhoto) now start from ucBase() too. Until now they only dropped a file name, so a
//                               stored resize stayed in front of the recipe; a link that is not Uploadcare got a
//                               recipe glued on. Same recipes as before (ev, evLead, evRow, re, reLead).
//       /assemble, context:     publisherHeadshot · headshot. masthead · art. title.logoOnMain · logo.
//       /site:                  title.logo · logo. title.favicon · icon. publisher.photo · headshot.
//       /site-ads, /site?article=, /site?franchise= (siteCustEntry):  banner, sidebar · ad (were card: a resize that
//                               could enlarge a small ad). House banners on /site-ads · ad.
//       /site?article=:         franchise art · art, mascot · logo, wordmark · art. business.logo · logo.
//       /site?franchise=:       franchise art · art, mascot · logo, wordmark · art.
//       /directory:             listings[].logo · logo.
//       /splash:                logo · logo; ad, ad2 · ad (splash-v3.6 still re-bases the logo to its own 920 wide).
//       /plan-board (IPP):      item thumbs: ad · ad, event and listing · card (as articles); in-article ad thumbs · ad;
//                               Revenue shelf banner, splash and current pictures · ad; the house splash · ad.
//       /customer-ads:          versions[].picture · ad (Clients tab and the Portal Ads board show it; neither writes it).
//   3 · FRANCHISE ART IN THE EMAIL STAYS BARE (HC-P-IL1-4). newsletter-render v1.23.0 sizeArtForEmail() sizes an
//       email <img> that has a height and no width to that height (Outlook, D197), and only when the src is a bare
//       Uploadcare base. Three email designs show franchise art that way. So /assemble sends f_franchiseArt clean
//       (ucBase, no recipe) in the email blocks and sized (art) in the web blocks. Email designs that give the art a
//       width (EV and TXA franchise headers, 552 and 568) take the clean original until the render Worker learns to
//       re-base a sized link.
//   NOT SIZED, on purpose: NEWSLETTER splash-ad-image on /plan-board (splash.newsletters[].current.image), the value
//       the IPP edits; /media?photo=1 (the crop panel needs the original); the one-time /image-fields-cleanup report.
//       Article photos are unchanged (sized since v1.0.123 and v1.0.166).
//   HARDCODING (provisional): HC-P-IL1-1 the five recipes; HC-P-IL1-2 the storage rule (clean link stored, sized at
//   delivery, ucBase on every read); HC-P-IL1-3 which field takes which recipe (this list); HC-P-IL1-4 email franchise
//   art sent bare for the render Worker. /health says 1.0.192.
//
// v1.0.191 header follows.
// v1.0.191 (22 Nov 2026, Content Home S13): /plans COUNTS A CLONE'S UNFINISHED ITEMS THE WAY THE IPP RAIL DOES.
//   Found in S13 Test 5 on WLN-910B: /plans said 36 items to confirm (the Pub Plans tab), the IPP rail banner said 41
//   (ipp-shell v1.52 cloneCount). Same rows, two counting rules. Jeff, 22 Nov: fix it in the Data Worker.
//   The IPP rule (ipp-shell v1.52, cloneCount, HC-P-SH36-2) is now the one rule:
//     - each copied token the rail knows counts once (a token it has no tab for is not counted), except:
//     - an "ad" token counts only while the row still holds its ad;
//     - a "sponsor" token counts once PER SECTION, not once per row (a section's sponsor is one decision);
//     - the NEWSLETTER's copied keys count once each, except "sponsors", which counts every section the issue has
//       (a non-ad slot with a section), and "spon:<section id>", which counts that section; a section is counted once
//       however many rows or keys name it.
//   How: /plans still finds which plans have anything unfinished with its quick per-row read (unchanged). For each such
//   plan, and only those, it now builds the plan's board (as /plan-board does, on the same read switch) and counts it
//   with cloneCountOf(), a line-for-line port of ipp-shell's cloneCount. Usually zero to two plans; on "d1" a board
//   costs about two Webflow calls. If a board cannot be built, that plan keeps the quick count and /plans warns.
//   cloneOpen is now total > 0 by the same rule (the rail's own test), so the tile and the banner always agree.
//   Nothing else changed. /health says 1.0.191.
//   HARDCODING (provisional): HC-P-CH13-6 the counting rule, ported from ipp-shell v1.52 (HC-P-SH36-2). If the rail's
//   rule changes, this function must change with it.
//
// v1.0.190 header follows.
// v1.0.190 (22 Nov 2026, Content Home S13 · phase 3, reads switch): /links, /greeting-context AND /release-check GO ON
//   THE READ SWITCH.
//   Content Home scoping §5d and §5f (ruled 9 Nov). /plan-board, /plans and /clone-rows are on "d1" (S11, S13 Tests 2 and 5).
//   1 · THE SWITCH. Three more keys in KV contentHome.reads: "links", "greeting-context", "release-check". For each:
//         (no value)  exactly as v1.0.189: every read from Webflow (none of the three used the D1 copy before)
//         "webflow"   the same as no value
//         "d1"        the reads in 2 to 4
//       None of the three keys is in the KV value today, so deploying this version changes nothing.
//   2 · /links with "d1": the plan board is built as /plan-board builds it on "d1": NL-BLOCKS and ALLOCATIONS from the
//       home tables for the plan's title, the staying collections from the copy, the PUBLICATION PLAN and its NEWSLETTER
//       fresh from Webflow by id (scoping ruling 3). The link probes and the 10-minute cached answer are unchanged.
//   3 · /greeting-context with "d1": the same board read as 2. Its answer is unchanged.
//   4 · /release-check with "d1": the NL-BLOCKS rows and the ALLOCATIONS print item it reads by id come from the home
//       tables. A row D1 does not hold is read from Webflow, as before. STILL FRESH FROM WEBFLOW BY ID: the PUBLICATION
//       PLAN (its planning status is the sent lock and the hold check) and the NEWSLETTER (its stamps are the release lock).
//       Those two are the lock itself, so they are never read from a copy. Why this is safe: since phase 2 every page
//       writes NL-BLOCKS and ALLOCATIONS through ix-content, which stores the row in D1 before it answers.
//       The 503 "Webflow is busy" answer and the time budget are unchanged.
//   5 · EVERY ANSWER SAYS WHERE IT CAME FROM. The three answers' meta gain reads { route, value, from }, and copyAge when
//       D1 answered. /links had no meta: it gains one beside its old fields (version, warnings, webflowCalls stay).
//   6 · /read-compare?route=greeting-context&planId=… builds that answer twice (Webflow only, then "d1") and lists every
//       difference. /links is not on the compare: its rows are the /plan-board read (route=plan-board compares it), and
//       its link probes give different answers from one minute to the next. /release-check is not on it either: its
//       answer is a yes or no on one save; Test 7 in the S13 closure checks it with real saves.
//   /greeting-context's body moved into buildGreetingContext() so the compare can build it twice; its answer is unchanged.
//   /health says 1.0.190. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH13-4 "links", "greeting-context", "release-check" join the routes on the switch
//   (extends HC-P-CH11-2); HC-P-CH13-5 the release check's two lock reads (PUBLICATION PLAN, NEWSLETTER) are never
//   switched to D1.
//
// v1.0.189 header follows.
// v1.0.189 (18 Nov 2026, Content Home S13 · phase 3, reads switch): /clone-rows GOES ON THE READ SWITCH, AND THE COMPARE
//   COVERS IT.
//   Content Home scoping §5d and §5f (ruled 9 Nov). /plan-board and /plans are on "d1" (S11, S13 Test 2). This is the next route.
//   1 · THE SWITCH. /clone-rows now reads KV contentHome.reads["clone-rows"], as /plan-board and /plans read theirs:
//         (no value)  exactly as v1.0.188: every read from Webflow (a clone never used the D1 copy before)
//         "webflow"   the same as no value
//         "d1"        the reads listed in 2
//       The KV value today holds "clone-rows":"webflow" (an old placeholder), so deploying this version changes nothing.
//   2 · /clone-rows with "d1":
//       - NL-BLOCKS: the source issue's rows come from ix-content's home table, read for the source plan's title only
//         (plansBlocks, the reader /plans uses). Before: every NL-BLOCKS row of every title, listed from Webflow.
//       - PUBLICATION PLANS (the first-edition check) and NEWSLETTERS (only when no row names its NEWSLETTER): from the copy.
//       - ADS, DESIGNS and the EVENTS the rows name: from the copy (an id the copy lacks is read from Webflow).
//       - STILL FRESH FROM WEBFLOW BY ID (scoping ruling 3): the source PUBLICATION PLAN, the source NEWSLETTER (its
//         compile stamp decides whether a clone is allowed), the target NEWSLETTER (the release lock) and the TITLES-ADMIN row.
//       - Any part D1 cannot answer falls back to Webflow, with a warning, as on the other switched routes.
//       The source plan is now read before its rows (the rows need the plan's title). One read later, no other change.
//   3 · THE ANSWER SAYS WHERE IT CAME FROM. /clone-rows meta gains reads { route, value, from } and copyAge, as
//       /plan-board and /plans (meta.source and meta.readFrom were already there). Nothing else in the answer changes,
//       so ix-content v1.2.2 (the only caller, /nl-blocks/clone) needs no change.
//   4 · /read-compare?route=clone-rows&planId=<source PLAN id> builds the clone answer twice (Webflow only, then "d1")
//       and lists every difference. Optional &newName= (default "READ-COMPARE"), &newDate=YYYY-MM-DD (default seven days
//       from today, UTC) and &edition=1. It writes nothing: a clone answer is only the rows a caller would create.
//       The answer's JSON-in-a-string parts (the batch, the NEWSLETTER fields) are opened before comparing, so a
//       difference names its row and field. A source that cannot be cloned (not the first edition, never compiled)
//       answers that refusal instead.
//   5 · /read-compare TREATS A LIST THAT IS A SET AS A SET (S11 finding 8). usedArticleIds is compared without regard
//       to order (the Picker only asks "is this article used"). Any other list of ids that holds the same ids in a
//       different order is now ONE difference marked "(order)", not one per position.
//   /health says 1.0.189. Nothing else changed.
//   HARDCODING (provisional): HC-P-CH13-1 "clone-rows" joins the routes on the switch (extends HC-P-CH11-2);
//   HC-P-CH13-2 the compare's default newName "READ-COMPARE" and its seven-day default date; HC-P-CH13-3 the list
//   names compared as sets (usedArticleIds).
// v1.0.188 (17 Nov 2026, Performance Report S4): THE EMAIL DOWNLOAD CARRIES OUR OPEN PICTURE.
//   Jeff, 17 Nov: count email opens ourselves, starting with the next Stirista send. ix-perf v1.1.5 answers
//   GET /o?n=<NEWSLETTER id>&s=<sender> with a 1 x 1 picture and stores one row per load.
//   GET /email-html (the file the Compile page downloads for the sender) now adds that picture just before </body>
//   (or at the end when the HTML has no </body>), when the Worker variable OPEN_PICTURE_URL is set:
//       <img src="<OPEN_PICTURE_URL>?n=<NEWSLETTER id>&s=<sender>" width="1" height="1" alt="" ...>
//   - sender is the optional &s= on /email-html (letters, digits, hyphens; lower case). Without it: "email".
//   - OPEN_PICTURE_URL not set, or not an https address: nothing is added and nothing else changes.
//   - A picture already in the HTML for this issue is not added twice.
//   - The stored NEWSLETTER fields are not touched: the picture is added to the download only, so the web page and
//     the size check are as before. The answer header X-IX-Open-Picture says "added", "already there" or "off".
//   HARDCODING: HC-P-PR4-10 the default sender word "email" and the picture's markup.
// v1.0.187 (16 Nov 2026, Performance Report S2 · build step 1): EVERY AD CARRIES WHO IT IS, AND TWO LINK FIXES.
//   The new site collector (ix-perf-site v1.0.0) counts ads on the page, so each ad on the web page must say which ad and
//   which advertiser it is, and which spot it sits in. The render keeps f_ fields as template fields, so these are new
//   fields only; templates that do not print them are unchanged.
//   1 · BANNERS AND HOUSE ADS (lightBlock): f_adId (the ADS item id), f_customerId (ADS customer-id, the same id the
//       email's utm_term carries) and f_slot ("BA-b<position>", or "HA-b<position>" for a house ad: the email's
//       utm_content code, so web and email name a spot the same way).
//   2 · TEXT ADS (txaCards): each card gains adId, customerId and slot ("TXA-b<position>").
//   3 · STORY ADS: a story block gains f_sponsorId, f_sponsorAdId, f_sponsorSlot ("SP-b<position>") and f_payerId,
//       f_paidAdId, f_paidSlot ("PA-b<position>"). activeBannerAds entries gain adId (the CUSTOMERS current banner's ADS id).
//   4 · FIX · THE SPONSOR'S BANNER OPENED THE STORY. Every story template links the sponsor banner to {{sponsorLink}},
//       falling back to {{link}} (the story) when it is empty, and no version of this Worker ever set f_sponsorLink. So on
//       WLN-123A and 123B the Wyckoff Veterinary Hospital banner under "Pet Corner is presented by" opened Meet Mila, in the
//       email and on the web, and Stirista's report counted those clicks as story clicks (FA-b24). f_sponsorLink is now the
//       sponsor's current banner redirect link, tagged utm_content=SP-b<position>&utm_term=<customer id>. A sponsor whose
//       current banner has no redirect link still falls back to the story (the templates' rule, unchanged).
//   5 · FIX · LISTING LINKS HAD NO TRACKING TAGS. On the Market links (f_reLink and every RE list card's link, including
//       the Zillow default) went out bare, so Stirista's report listed them with no issue or spot. They are now tagged like
//       every other web link, utm_content=RE-b<position>. Non-web links stay untagged (v1.0.182 rule).
//   6 · /site?issue= answers issue.id (the NEWSLETTER item id), so the collector can tie an issue-page visit to its issue.
//   ASM.utm gains sp: 'SP-b' and re: 'RE-b'. /health says 1.0.187. Nothing else changed.
//   HARDCODING: provisional HC-P-PR2-1 the two new utm_content codes SP-b and RE-b (platform, beside ASM.utm's others).
// v1.0.186 (15 Nov 2026, SS-Fork A · Mechanics S6): /site-ads ALSO ANSWERS houses[] (the current issue's placed house ads,
//   in issue order: kind, words, link, banner) for a past issue's house slots (ix-site-ads v1.0.13). v1.0.185 shipped without it.
// v1.0.185 (15 Nov 2026, SS-Fork A · Mechanics S6): /site-ads ANSWERS THE TITLE'S FRANCHISES, so a past issue's sponsor
//   slots can be filled from the current week (ix-site-ads v1.0.12, the 15 Nov ruling). franchises[] = { slug, name, arts[] }
//   for every franchise PRODUCT LIBRARY row this title's SECTIONS point at (arts = the file names of the section's art and the
//   row's art, which is what Legacy Sunset's capture writes into data-ls-art), plus the row's own name variants the new-path
//   render writes into data-ix-franchise. sponsors (keyed by slug, as v1.0.142) gains sponsorName (= advertiser). Nothing else
//   on /site-ads changes, except houses[]: the current issue's placed house ads in issue order (kind, words, link), so a
//   past issue's house slots can carry the current week's. /health says 1.0.185. HARDCODING: none new.
// v1.0.184 (15 Nov 2026, Content Home S11 · phase 3, reads switch): THE READ SWITCH, ONE TITLE PER READ, AND THE COMPARE.
//   Content Home scoping §5d and §5f (ruled 9 Nov): pages read working data from the D1 copy, and each route has a switch that
//   sends it back to Webflow at once. v1.0.175 moved /plan-board's ordinary read onto D1 with no switch; this build adds it.
//   1 · THE SWITCH. KV key contentHome.reads in IX_KV (namespace ix-config, shared with ix-content), a JSON object of
//       route: value. Read on every call of the routes below (KV cache 30 s). Three states per route:
//         (no value)  today's reads, exactly as v1.0.183 (the default; nothing changes when this version is deployed)
//         "d1"        everything the route can read from D1 comes from D1, including the read after a save (fresh=1)
//         "webflow"   everything from Webflow, as before v1.0.175 (the rollback)
//       Routes on the switch this version: plan-board, plans. Any other value, or a key that is not valid JSON, is ignored
//       with a warning and the route keeps today's reads. Every other route reads as before.
//   2 · /plan-board with "d1": NL-BLOCKS and ALLOCATIONS come from ix-content's home tables on fresh=1 too. Since phase 2
//       every page writes those two collections through ix-content, which stores the row in D1 before it answers, and no
//       Make scenario writes them (124 writes the NEWSLETTER only; 122 is off; 103B, 126 and 127 moved). The PUBLICATION
//       PLAN and its NEWSLETTER are still read fresh from Webflow by id on fresh=1 (scoping ruling 3), and so is any row
//       D1 does not hold. With no value, fresh=1 lists both from Webflow, as today.
//   3 · ONE TITLE PER READ. The home tables are read for the plan's title only (title_admin_id, found in the copy of
//       PUBLICATION PLANS), plus rows that carry no title yet, instead of every title's rows. A plan the copy does not hold
//       yet (made seconds ago) reads every row, as before. /plans reads by its titleAdminId.
//   4 · /plans with "d1": the clone checks (cloneFrom, cloneItems) read NL-BLOCKS from the home table for the title, not
//       a full Webflow list. With no value they read Webflow, as today.
//   5 · EVERY ANSWER SAYS WHERE IT CAME FROM. /plan-board and /plans meta gains:
//         source    'd1' (every part from D1), 'webflow' (none from D1) or 'mixed'; meta.readFrom still names each part
//         reads     { route, value, from } : the switch value in force and where it came from ('kv' | 'default')
//         copyAge   { lastFullCheck, minutes, lastWebhookChange } from ix-content's collections table, when D1 answered:
//                   the oldest nightly or backfill check over the copied collections, its age in minutes, and the newest
//                   webhook change. null when no part came from D1.
//   6 · GET /read-compare (allowed origins, as /plan-board). Builds one answer twice, Webflow only and then "d1", one
//       after the other, and lists every difference: ?route=plan-board&planId=… or ?route=plans&titleAdminId=….
//       Answer { ok, route, same, differenceCount, differences[{ path, webflow, d1 }] (first 300), webflowMeta, d1Meta }.
//       It reads Webflow in full once per call, like an old fresh board: a test tool, not for pages.
//   /plansRoute's body moved into buildPlans() so /read-compare can build it twice; its answer is unchanged.
//   /health says 1.0.184.
//   HARDCODING (provisional): HC-P-CH11-1 the KV key contentHome.reads (already ix-content's HC-P-CH1-5); HC-P-CH11-2 the
//   routes on the switch and their default (no value = today's reads); HC-P-CH11-3 the 300-difference cap on /read-compare.
// v1.0.183 (14 Nov 2026, PERFORMANCE REPORT S1): FIX FOR v1.0.182. Compile stopped on every issue with banner ads:
//   "Stopped while reading the issue's data · tagLink is not defined" (HTTP 422, nothing saved). v1.0.182 defined tagLink
//   inside assemble(), but banner and house-ad links are built in lightBlock(), a separate function that only received
//   tagFor as an argument. lightBlock now receives tagLink too (the same way tagFor always came in). No other change; the
//   v1.0.182 rule is unchanged: tel:, mailto: and sms: links get no tracking tags, web links are tagged as before.
//   Checked this time with a whole-file undefined-name scan (eslint no-undef), not only a syntax check. /health says
//   1.0.183. HARDCODING: none new.
// v1.0.182 (14 Nov 2026, PERFORMANCE REPORT S1): NO TRACKING TAGS ON PHONE AND EMAIL LINKS. The assembler added the issue's
//   UTM tags to every ad, text ad, event, paid-article and house-ad button link, whatever its kind, so a Call ad's link came
//   out as tel:2015551234?utm_source=…&utm_medium=email&… in the email and on the issue's web page (both print {{adLink}}),
//   and some phones will not dial a number with that tail. The v1.0.177 link check passed because /links checks the record's
//   own link, not the compiled one. Now a link with any scheme other than http: or https: (tel:, mailto:, sms:) is printed
//   exactly as the record holds it, with no tags (tagLink). Web links are tagged as before, character for character, and an
//   empty link behaves as before. Clicks on phone and email links are counted by the short link (PERFORMANCE REPORT Part 1),
//   not by tags. /link-check is unchanged (it only ever opened http(s) links). Built on the deployed v1.0.181 (Content Home
//   S9), kept whole. A PERFORMANCE REPORT build of this change numbered 1.0.180 collided with Content Home S7's v1.0.180 and
//   was never deployed; it is retired. /health says 1.0.182.
//   HARDCODING: none new. (The phone-number rule in callLink stays HC-P-PR1-1.)
// v1.0.181 (14 Nov 2026, Content Home S9): THE WORDS TAB CAN SAVE THE GREETING ROW THROUGH ix-content, so /plan-board names
//   the three greeting word fields. Jeff ruled (S9) that the Words tab's NL-BLOCKS writes (the greeting words and basis, once
//   Scenario 122 block-save gr; the copy marks and the done tick, once Scenario 124 fill, clear and flag) move onto ix-content
//   POST /nl-blocks/batch. The batch takes slug: value, so the page needs every slug it writes, and they come from here.
//   · blockFields gains greetingTitle, greetingParagraph, greetingSupershort (JOIN.block.greetTitle, .greetParagraph,
//     .greetSupershort: block-greeting-title, block-greeting-paragraph, block-greeting-supershort), each null when NL-BLOCKS
//     has no such field, as greetingDone and greetingBasis already are.
//   Nothing else changes. /health says 1.0.181.
//   HARDCODING: none new (the slugs were already in JOIN.block since v1.0.12).
// v1.0.180 (13 Nov 2026, Content Home S7): THE EDITORIAL PICKER CAN SAVE THROUGH ix-content, so /plan-board names the last
//   fields it writes and carries the version of each print item (ALLOCATIONS row). Jeff ruled (S7) that the Picker's Match and
//   print-item free move off Scenario 103B onto ix-content POST /allocations/batch, and its list writes off Scenario 127 onto
//   POST /nl-blocks/batch.
//   · blockFields.designJson: the NL-BLOCKS design-json slug (JOIN.block.designJson), where the Events and On the Market lists
//     are kept (evEvents and the listing key). The Picker now writes it as one field of the row's update.
//   · allocFields { plans, disposition }: the ALLOCATIONS slugs a print-item free writes (JOIN.alloc.plans, .disposition).
//     The article link keeps linkFields.article.
//   · allocations[].version: each print item's version in ix-content's home table allocations, read the way v1.0.176 reads
//     nl_blocks (one query per 90 ids, IX_DB). null when D1 does not hold the row; meta.versions.allocations says how many.
//   Nothing else changes. /health says 1.0.180.
//   HARDCODING: none new (HC-P-CH6-1 the 90-id query size now covers allocations too).
// v1.0.179 (13 Nov 2026, Content Home S6): /plan-board blockFields NAMES EVERY NL-BLOCKS FIELD LAYOUT WRITES, so the Layout
//   tab (ipp-layout v1.0.62) can send ix-content /nl-blocks/batch field writes without typing a single slug itself. Scenario
//   124 knew these slugs inside Make; the batch takes slug: value, so the page now needs them, and they come from here.
//   blockFields gains: plan, name, slotKey, position, type, assetType, endGroup (the JOIN.block slugs this Worker already
//   reads; name and position are Webflow's own field slugs, read as such everywhere in this file). design, pin, note,
//   allocation, listDone, greetingDone and greetingBasis are unchanged. Built on the deployed v1.0.177 (SS-Fork B Creative
//   S8), kept whole. v1.0.178 was never deployed and is retired. Nothing else changes. /health says 1.0.179.
//   HARDCODING: HC-P-CH6-2 the literal slugs 'name' and 'position' in blockFields (already literals across this file).
// v1.0.177 (13 Nov 2026, SS-Fork B Creative S8): a tel: link with a real number and a mailto: link with an address count
//   as working links on /links (callLink); nothing else changed.
// v1.0.176 (13 Nov 2026, Content Home S6): EVERY NL-BLOCKS ROW ON THE PLAN BOARD CARRIES ITS D1 VERSION, so the Layout tab
//   can save through ix-content POST /nl-blocks/batch, which refuses any op without the version the page read (S5 ruling 2).
//   · slots[].version, loose[].version and editions[].rows[].version: the row's version in ix-content's home table
//     nl_blocks, read with one query per 90 ids through the IX_DB binding (v1.0.175), on every read, fresh or not.
//     The rows themselves still come from where v1.0.175 reads them (D1 on an ordinary read, Webflow on fresh=1).
//   · No binding, a failed query, or a row D1 does not hold yet (made seconds ago): version null, never a guess.
//     meta.versions { source: 'd1' | 'none', found, missing, why } says which. Layout refuses to save a row with no
//     version and says why (no silent fallback).
//   · A version read here may be one behind Webflow for a few seconds after a Make (124) write; ix-content's re-read of
//     Webflow then answers the op stale and stores the new version, so nothing is overwritten.
//   Every other route and field is unchanged. /health says 1.0.176.
//   HARDCODING: HC-P-CH6-1 the 90-ids-per-statement batch (D1's bound-value limit, as d1Items).
// v1.0.175 (13 Nov 2026): THE PLAN BOARD READS THE D1 COPY, NOT THE WHOLE OF WEBFLOW. Webflow 429s had become the
//   norm (Jeff, 13 Nov: "nearly every time I open a page"). One fresh /plan-board on WLN-124B cost 29 Webflow calls,
//   against a limit of 120 a minute for this Worker's one key, shared by every IPP tab, Ad Maker, Compile and
//   ix-content's calls. Each board listed EVERY NL-BLOCKS and ALLOCATIONS row of every title, re-read six reference lists
//   and five schemas whenever fresh=1, and fetched each placed article, event and listing one by one.
//   1 · THE D1 COPY (binding IX_DB, the "ix-content" database; Content Home S5 ruling 10 Nov). ix-content keeps every
//       copied Webflow collection current in copy_items (webhooks within seconds, nightly check), and NL-BLOCKS and
//       ALLOCATIONS in their home tables. /plan-board and /plans now read from it (Run option d1):
//         · reference lists (ADS, CUSTOMERS, TITLES-ADMIN, DESIGNS, SECTIONS, PUBLISHERS, PUBLICATION PLANS, NEWSLETTER)
//           and placed ARTICLES, EVENTS and RE LISTINGS: from copy_items, fresh or not. An id the copy lacks (a row made
//           seconds ago) is read from Webflow by id.
//         · NL-BLOCKS and ALLOCATIONS: from the home tables on an ordinary read. On fresh=1 (the read after a save,
//           TOAST-TRUTH) they are still listed from Webflow, because Make's writes reach D1 only after ix-content's settle.
//         · the PUBLICATION PLAN and its NEWSLETTER item: from the copy on an ordinary read, from Webflow on fresh=1.
//         · schemas: the Worker's cache even on fresh=1 (a schema changes when Jeff edits a collection, not per save).
//       Anything D1 cannot answer (no binding, an error, a collection with no rows in the copy, live read mode) falls
//       back to Webflow exactly as before, and meta.readFrom says where each part came from. No other route uses D1:
//       /assemble, /release-check, the site routes and the Make routes read Webflow as before.
//   2 · A BUSY WEBFLOW IS WAITED ON LONGER BY THE PLANNER READS: PAGE_WAIT_CAP_MS 8 s -> 20 s (each wait still at most
//       3 s), so a short burst is ridden out quietly instead of answering 503. The pages retry quietly too (ipp-shell v1.48).
//   Expected: an ordinary board about 0 to 2 Webflow calls, a fresh one the plan, its NEWSLETTER and the two lists' pages.
//   NEEDS: a D1 binding on this Worker, variable IX_DB, database ix-content (Settings > Bindings). Without it nothing
//   changes except the longer wait. /health says 1.0.175 and d1: true|false.
//   HARDCODING: HC-P-RL-1 the planner wait cap 20 s (was HC-P-RC-3's 8 s); HC-P-RL-2 the binding name IX_DB.
// v1.0.174 (12 Nov 2026): THE PICKER'S ARTICLE TILE FACTS. Includes v1.0.173 (deploy this one in its place).
//   Every article asset /plan-board answers (slots[].asset where kind is 'article') gains:
//     customerId     the article's Customer (associated-business-coc), or null
//     writerTitle    writertitle, or null
//     paid           Paid Article (paid-article) is on
//     bylineBusiness Show Business in Byline (show-business-in-byline) is on
//   so the Editorial Picker tile (ipp-picker v1.72) shows Customer, Writer and title, and the two switches, and
//   can change the switches through Scenario G. Nothing else changes. /health says 1.0.174.
// v1.0.173 (12 Nov 2026): PAID IS DECIDED ON THE ARTICLE; A BANNER CAN BE PINNED IN PLACE.
//   1 · PAID FROM THE ARTICLE (Jeff, 12 Nov: "an article is either paid or not paid, and it will always remain so").
//       A story is paid when its ARTICLES Paid Article switch (paid-article) is on, and the buyer is the article's
//       Customer (associated-business-coc). NL-BLOCKS is-paid and paid-by-customer are no longer read anywhere:
//       /assemble (the email and web issue: x_isPaid, f_paidBy, f_paidAd, f_paidAdLink and the payer's banner
//       lookup) and /plan-board (slots[].inside, Layout's paid line) both follow the article. A paid article with
//       no Customer is warned and prints no ad. The article page (/site?article=) already read the article. So one
//       switch on the article covers the email, the web issue and the article page; the two NL-BLOCKS fields go
//       unused (retire them by hand when convenient). slots[].inside paid entries gain articleId.
//   2 · PIN IN PLACE. NL-BLOCKS gains a Switch, Pin in place (pin-in-place, HC-P-PIN-1). On a banner block it means
//       the web rotator leaves that banner in its spot, the way it leaves the Lead (Jeff, 12 Nov: fixed ad, fixed
//       slot). /assemble sends x_pinned on banner and house blocks (web-ba-banner-v4 marks the spot; ix-ba-rotate
//       v1.0.2 skips it). /plan-board answers slots[].pinned (true/false on ad slots, null elsewhere) and
//       blockFields.pin (the slug, or null with a warning when the field does not exist), so Layout can write it
//       through 124's flag op. Email is unaffected: it is sent in the saved order.
//   Every other route is unchanged. /health said 1.0.173 (now 1.0.174, see above).
//   HARDCODING: HC-P-PIN-1 the NL-BLOCKS slug pin-in-place.
// v1.0.172 (10 Nov 2026, Publisher Portal S8 · Ads Tab Build): /customer-ads IS FOR STAFF AND WORKERS ONLY, AND
//   ANSWERS MANY CUSTOMERS AT ONCE, WITH THEIR ARCHIVE AND RUN DATES WHEN ASKED.
//   1 · WHO MAY CALL (S8 ruling 1). An allowed origin alone is no longer enough. /customer-ads answers X-IX-Key (IX_KEY for Make, IX_SERVICE_KEY for
//       ix-sales through its service binding, v1.0.170's keyOk), or an allowed origin carrying a Memberstack login that ix-members
//       says is staff (client-manager v1.4.13 sends it). Publishers read their Ads tab through ix-sales GET /ads, which
//       checks the customers are theirs and then calls this route with the key. Needs the service binding
//       MEMBERS → ix-members on this Worker (same as ix-sales). OPTIONS answers the preflight the login header causes.
//   2 · MANY CUSTOMERS, ONE READ. ?customers=<id>,<id>,... (up to CUSTOMER_ADS_MAX, HC-P-PP8-1) answers
//       { customers: { <id>: <the one-customer answer> } } from one ADS list and one CUSTOMERS list, instead of one
//       full ADS read per customer. ?customer=<id> is unchanged.
//   3 · THE ARCHIVE ON REQUEST. ?archived=1 adds versions whose ADS Status reads Archived, each marked archived:true
//       (never selectable while archived). Without it nothing changes. Webflow-archived items stay out either way.
//   4 · RUN DATES. Every version carries runLog: { from, to } for its shape, read from the ADS Run Log field
//       (run-log, HC-P-PP8-2), a JSON object per shape written by ix-sales when a current-ad pointer moves. Empty or
//       unreadable is { from:null, to:null } and named in problems once per row. Nothing else reads Run Log.
//   Every other route is unchanged. /health says 1.0.172.
//   HARDCODING: HC-P-PP8-1 CUSTOMER_ADS_MAX = 200; HC-P-PP8-2 CURRENT_ADS.runLog = 'run-log' (ADS slug).
// v1.0.171 (10 Nov 2026, Content Home S4): A SENT ISSUE REFUSES WRITES AT /release-check.
//   Finding (Test 3, 9 Nov): the IPP shows a sent issue as "Sent · view only" because Scenario 108 sets the plan's
//   planning status to Locked when the issue goes current; /release-check tested only the release stamp on the
//   NEWSLETTER's step-state, and a sent issue can be without that stamp (WLN-123A is). So the IPP refused, but the
//   Worker let a write through, and so would 124. Now /release-check also answers 409 when the plan's planning status
//   is one of IX_CONFIG.lockedPlanStatuses (the same test holdRefusalOf uses): { sent:true, error:"<plan> has been
//   sent. It cannot be changed." }. Jeff confirmed (9 Nov) that no Make scenario writes a plan's NL-BLOCKS after 108
//   locks it, so nothing live loses a write. The IPP's own stamps on a released issue (stampsOnly) and the nlmeta
//   skip list still pass as before, because those returns come first. One helper, sentRefusalOf; nothing else changed.
//
// v1.0.170 (9 Nov 2026, Content Home S4): A SECOND KEY, FOR WORKERS.
//   ix-content now asks this Worker for the release lock (/release-check), the Default Layout (/catalog) and the clone
//   batch (/clone-rows), the calls Scenarios 124, 122 and 126 make today. Those routes are key-locked, and the Make
//   keychain's IX_KEY is not something a Worker can be handed (nobody keeps a copy of it). So every X-IX-Key check now
//   accepts EITHER env.IX_KEY (Make, 206, unchanged) OR env.IX_SERVICE_KEY, a new secret set only on this Worker and,
//   as ISSUE_DATA_KEY, on ix-content. One helper, keyOk(env, request), replaces the eight inline comparisons; a route
//   that answered 500 "IX_KEY is not set" now answers it only when neither secret is set. Nothing else changed: no
//   route, no read, no field, no /plan-board change (S3 ruling 5 holds; that bump still waits for WLN-124).
//   HC-P-CH4-6: the secret name IX_SERVICE_KEY. /health says 1.0.170.
//
// v1.0.169 (9 Nov 2026, Release Check Fix S2): THE PLANNER PAGES NEVER WAIT LONG ON A BUSY WEBFLOW, AND
//   /plan-board FINDS ITS NEWSLETTER DIRECTLY.
//   1 · SHORT WAITS ON THE PLANNER READS (HC-P-RC-3). /plan-board, /plans and /quill-status make their Run with a
//       wait cap: a Webflow 429 or 5xx is waited on for at most PAGE_WAIT_EACH_MS (3 s) a time and PAGE_WAIT_CAP_MS
//       (8 s) in all, instead of Retry-After up to 60 s, four times. Past the cap the route answers 503
//       "Webflow is busy right now. Try again in a moment." and the page shows it as an error that can be retried.
//       Every other route keeps the old waits (Compile, the Make scenarios, the public site).
//   2 · /plan-board's NEWSLETTER from the plan (HC-P-RC-2). splashBoardOf takes the plan already read by buildBoard
//       and reads the NEWSLETTER named in its newsletter-item-id, checking it points back at the plan. Only when the
//       field is empty or wrong does it fall back to the v1.0.117 list read (named in the warnings). This drops the
//       NEWSLETTER list, the two fresh re-reads and the 0.9 s pause from a normal board read.
//   NOT CHANGED, ON PURPOSE: /plans and /quill-status still read the NEWSLETTER list. They need every plan's
//   newsletter at once (a title's whole list, every title on Quill), so one list read beats one read per plan. The
//   CMS mirror is their fix. /health says 1.0.169.
// v1.0.168 (9 Nov 2026, Release Check Fix S1): /release-check ANSWERS FAST, AND NEVER WAITS ON A BUSY WEBFLOW.
//   What happened (8 Nov, WLN-124A): two Create from print runs made their articles and linked them, then Scenario 124's
//   module 150 (POST /release-check, timeout 30 s) timed out. Cloudflare showed wall time 29.98 s with 17 to 38 ms of CPU:
//   the Worker sat asleep. For a fill it read the NL-BLOCKS row, then newsletterOfPlan LISTED THE WHOLE NEWSLETTER
//   COLLECTION (every publisher) and read the NEWSLETTER again; Run.wfRaw retries a Webflow 429 or 5xx up to MAX_RETRIES,
//   sleeping Retry-After up to 60 s, so one 429 from the Create from print burst pushed the answer past Make's 30 s.
//   1 · THE PLAN NAMES ITS NEWSLETTER. /release-check now reads the PUBLICATION PLAN item and takes its newsletter-item-id
//       (Plain text, written by Scenario 126 at Add and Clone), then reads that one NEWSLETTER: two GETs in place of a full
//       list. The id is used only when that NEWSLETTER exists and its publication-plan points back at the plan. When the
//       field is empty, malformed, or points elsewhere, the old newsletterOfPlan list is the fallback, and meta.nlFrom and
//       a meta warning say so (nlFrom: 'plan-field' | 'list' | 'param' | 'none').
//   2 · A TIME BUDGET (HC-P-RC-1, RC_BUDGET_MS 20 s). The route's Run is made with noWait: a Webflow 429 or 5xx is never
//       slept on or retried here; it answers at once. Each Webflow fetch is cut off at the budget's end. Past the budget,
//       or on any 429 / 5xx, the answer is 503 { ok:false, released:false, checked:false, error:"Webflow is busy; the
//       release check could not run.", why, meta }. Scenario 124 v2.27 lets the write go ahead on anything but 409
//       (Jeff's ruling 1, 8 Nov: fail open; the IPP pages' own release lock is the first line, this check the backup).
//   3 · Every /release-check answer that did run carries checked:true.
//   4 · /plan-board slots[] carry name (the NL-BLOCKS item name, e.g. WLN-124A-b25), so Create from print v1.2.5 can name
//       the exact item in its by-hand fix. Nothing else in /plan-board changes.
//   Other routes still list NEWSLETTER (carried forward). Includes all of v1.0.167 (Inset Photo S4). /health says 1.0.168.
//   HARDCODING: HC-P-RC-1 RC_BUDGET_MS = 20000; HC-P-RC-2 PUBLICATION PLAN slug newsletter-item-id (JOIN.planBoard.nlItemId).
// v1.0.167 (9 Nov 2026, Inset Photo S4 · Build): EVERY CUT OF AN ARTICLE'S MAIN PHOTO FOLLOWS THE EDITOR'S FRAMING.
//   Spec: inbxify-inset-photo-mockup-v0_5.html (accepted in full 8 Nov), Inset-Photo-S3-Closure-v1_0.md rulings 2, 3, 5.
//   1 · FOUR SHAPES, THE ONES IN USE TODAY. /media?photo=1 shapes[] is Square (photo), Tall (photoTall), Wide (wide,
//       new, 3:2 at 1360x907, the cut the web and email centred stories and the site cards use today) and Share (og).
//       Each carries where[] words for the editor's pills. The whole photo (card) left the list: it has nothing to frame.
//   2 · A FRAME HAS A SIZE. image-recipe v2 stores crops.shapes[key] = { x, y, w, h }: the frame's left, top, width and
//       height as fractions of the photo. A frame that fills one full side is cut as before with the positioned
//       scale_crop ('-/scale_crop/WxH/Xp,Yp/', X and Y the frame's place in the room it can move). A smaller frame is
//       cut at the frame first ('-/crop/WxH/X,Y/' in the photo's own pixels, from crops.px), then filled to the shape
//       ('-/scale_crop/WxH/center/'). With no px the crop is written in percentages. v1 recipes ({x,y}, focus) are read
//       exactly as v1.0.166 read them. A shape with no frame stays automatic (Uploadcare's face finder), as before.
//   3 · NEW BLOCK FIELDS FOR THE TEMPLATES, so no template types its own cut: f_photoWide (Wide, 1360x907),
//       f_photoSide (Square, 800x800, the web side-photo size today) and f_photoSmall (Square, 240x240, Around Town
//       rows; automatic stays Uploadcare's smart crop as today). The two Squares follow the Square frame
//       (ASM.ucFrame). f_photo and f_photoTall are unchanged in name and size.
//   4 · THE SITE CARDS COME FROM THE WIDE FRAME. Archives article cards, the Archives issue card, the article page's
//       More stories and In case you missed it, and the franchise page rows used ucSized(card), the whole photo, which
//       the page then trimmed with CSS. They now take the positioned Wide cut (cardImage). The article page lead stays
//       the whole photo. The issue's archive image (og.archiveImage, written by 206) is the positioned Wide too; the
//       Archives route uses a stored archive image as given when it already carries a cut.
//   5 · PHOTO FACTS carry caption and alt (MEDIA caption, alt-text), so the Article form can show a tray photo that is
//       not on the page.
//   MEDIA recipes are read once per run by mediaRecipeMap (the cached MEDIA list), for /assemble and for /site.
//   HARDCODING: HC-P-INS4-6 (ASM.uc.wide, photoSide, photoSmall: today's template cuts, moved here from the templates),
//   HC-P-INS4-7 (ASM.ucShapes where[] words), HC-P-INS4-8 (FRAME_FULL, 0.995: a frame this close to a full side is
//   cut as full). HC-P-INS-6 extended (ucShapes now names Wide and drops card).
// v1.0.166 (8 Nov 2026, Inset Photo S2 · Build): CROPS THE EDITOR LINES UP, AND THE FACTS THE PHOTO TOOLS NEED.
//   Spec: Inset-Photo-and-Crops-Scoping-v0_4.md, mockup inbxify-inset-photo-mockup-v0_2.html (accepted in full).
//   1 · POSITIONED CROPS. MEDIA gains image-recipe (PlainText, JSON). When the article's Main MEDIA row
//       (ARTICLES main-image-media-id) holds crop positions, the newsletter block photos (f_photo, f_photoTall) and
//       the issue share image (/assemble og.ogImage, the first Feature Article's Main) are built with Uploadcare's
//       positioned crop '-/scale_crop/WxH/Xp,Yp/' instead of smart_faces. Xp,Yp is the crop window's place in the
//       room it has to move: 0p = left or top edge, 100p = right or bottom edge (Uploadcare docs, checked 8 Nov).
//       A shape the editor moved uses its own position; the rest centre on the focus point; with neither, the
//       recipe stays exactly as before (smart_faces). The recipe is used only when that MEDIA row's photo is the
//       same Uploadcare photo as the article's Main link, so a stale id can never crop the wrong picture.
//       MEDIA rows are read with the other compile facts (assemblerFacts), from the cached list; /assemble is
//       always fresh, so a moved crop shows at the next Compile.
//   2 · THE SHAPE LIST IS PUBLISHED, NOT RETYPED. GET /media?taId=<id>&photo=1 answers shapes[] for article
//       photos (key, label, w, h, whole), read from ASM.uc, so a new recipe added here shows in the browser's crop
//       panel with no browser change. ASM.ucShapes says which recipes each kind of photo uses (HC-P-INS-6).
//   3 · INSET DESIGN VALUES. The same answer carries inset { ringWidth, circleStart } from TITLES-ADMIN design-json
//       photo.insetRingWidth and photo.insetCircleStart (fractions of the base photo's width). A missing or
//       unreadable value is named in inset.missing; nothing is filled in.
//   4 · PHOTO FACTS. &ids=a,b,c answers items{} for those MEDIA rows: name, url, width, height, status, recipe;
//       and upload { publicKey, base } from IX_CONFIG.uploadcare, named in upload.missing when absent.
//   5 · WHERE A PHOTO IS USED. &usage=a,b&articleId=<id> answers usage{} : for each MEDIA id, every OTHER article
//       (any title: a photo can be reused) that uses it as Main (main-image-media-id), share image (main-image-for-og holds its photo),
//       gallery (media-items) or in the body (data-media-id). The ASF uses it to decide whether a replaced inset
//       photo may be archived, and to name the articles whose share image keeps an old framing (ruling 2A).
//   Nothing else changes. HARDCODING: HC-P-INS-6 (ASM.ucShapes: which recipes each photo kind shows, and their
//   labels). The positioned form of each recipe is built from ASM.uc itself (HC-P-M206-4 unchanged).
// v1.0.165 (7 Nov 2026, NL Publishing Status · rail dots, Jeff on WLN-123C): A LIST BLOCK'S DESIGN FOLLOWS ITS COUNT AT READ
//   TIME, WHATEVER PUT THEM OUT OF STEP. v1.0.164 re-fits the design when a clone drops events, but 123C was cloned before
//   it, and mid-clone the Picker offers no way to re-save the tile, so the Events job ("design doesn't fit the 1 event")
//   held Compile with nothing Jeff could do but add an event he does not want. Jeff: the design follows from the count,
//   nothing to choose, never a job. So /plan-board now fills it: for a list slot (events, listings, The Find) whose stored
//   design carries an item-count that differs from the items it holds, fillOf (v1.0.77's fill-in) names the DESIGNS row of
//   the same block type made for that count (this title's own row first, then a row with no title) as slot.fill.design
//   { from, to, name }. Everything v1.0.77 built then applies: Compile judges the filled design (its "doesn't fit" job no
//   longer fires), /assemble builds with it, Layout shows the fill-in and writes it on its next Save. The stored row is not
//   changed here (this Worker never writes). When no row is made for the count, nothing is filled and Compile's "no design
//   for N" job stands, which is a real job. Includes all of v1.0.164. /health says 1.0.165. HARDCODING: none new.
// v1.0.164 (7 Nov 2026, NL Publishing Status · rail dots): A CLONE RE-FITS A LIST BLOCK'S DESIGN WHEN IT DROPS EVENTS.
//   Jeff, 7 Nov (WLN-123C from 123A): the clone left the ended events behind (v1.0.132) but kept 123A's Events design,
//   made for the old count. The Picker said done (1 event, an allowed count); Compile said "the design doesn't fit the 1
//   event picked" and painted the Editorial Picker red; Layout showed "EV - 2 · from the count" over one item. Jeff: the
//   design of a list block follows from the count, nothing to choose, so a wrong design is never a job for him. Now, when
//   the clone drops events from a row, it sets the row's design to the DESIGNS row of the same block type whose item-count
//   is the new count (this title's own row first, then a row with no title), the rule the Picker applies on Save. When no
//   such row is live, the design is left as copied and the report says so (Compile's "no design for N" job then stands,
//   which is a real job). rows[].designRefit on the clone report names the change. /health says 1.0.164.
//   HARDCODING: none new (the slugs are JOIN.design; no counts are named).
// v1.0.163 (7 Nov 2026, SS-Fork A · Mechanics S5): THE NAV IS NEVER SERVED FROM THE PAGE CACHE (Jeff, 7 Nov: Sections
//   showed on one page and the old nav on the next). Every /site answer (title, issue, article, franchise) still comes from
//   the page cache, but siteRoute now puts the title's nav and sections on it from navCached(): the nav built by siteNav()
//   (site-nav from KV or the title's own lines, the {page:…} links, titleSectionPages), kept NAV_SECONDS (300) in the edge
//   cache under its own key, never in the page's KV record and never served stale: a miss builds it before answering. So a
//   nav edit, or a franchise added, shows on every page on the first visit after five minutes. Nothing else about the page
//   cache changes. buildSite uses the same helper. /health says 1.0.163. HARDCODING: HC-P-CB-40 NAV_SECONDS = 300.
// v1.0.162 (7 Nov 2026, SS-Fork A · Mechanics S5): /site CARRIES THE TITLE'S FRANCHISE PAGES, AND THE NAV CAN LIST THEM.
//   site.sections = [{ name, href }], the same list buildArchives has drawn since v1.0.146 (SECTIONS rows of this title that
//   point at a franchise PRODUCT LIBRARY row, then the title's own franchise rows), now built by one helper, titleSectionPages,
//   and read by both. PRODUCT LIBRARY rows are kept only when their TITLES-ADMIN reference is this title or empty (never
//   another publisher's). The nav grammar gains the target "sections": a line "Sections | sections" in the title's nav or the
//   platform nav (IX_KV site-nav) becomes { label, sections: [...] }, which ix-shell v1.0.27 draws as a drop-down; with no
//   pages the item is left out and problems[] says so. Nothing else changes. /health says 1.0.162. HC-W-S5-3: none new.
// v1.0.161 (6 Nov 2026, SS-Fork A · Mechanics S5): /archives articles[] carry expert (true when the
//   article's author is a CUSTOMERS record with expert-contributor on: EC_RULE, the same rule the article page's badge
//   uses). buildArchives now reads CUSTOMERS (staged) for it. Nothing else changes. HC-W-S5-2: none new (EC_RULE as before).
// v1.0.160 (6 Nov 2026, SS-Fork A · Mechanics S3, Test 3 on WLN-124A) — THE FIND'S ITEMS CARRY THEIR WORDS.
//   /plan-board slots[].items for a Find block (text-ad) were { id, name } only, so Layout showed the ADS row name and an empty
//   picture box. Each item now also has title (ADS short-title), text (ADS short-text as plain words, whole), business (the
//   customer's name, else ADS customer-name) and hasLink (ADS redirect-link filled). Events and listings are unchanged.
//   /health says 1.0.160.
// v1.0.159 (6 Nov 2026, SS-Fork A · Mechanics S3) — CURRENT ADS CARRY THEIR WORDS AND LINK.
//   /plan-board customers[].current.<shape> was { id, name, picture }. Each current row now also has
//   title (ADS short-title), text (ADS short-text as plain words) and link (ADS redirect-link), each ''
//   when empty. The Revenue Picker's Text ads shelf shows a customer's current text ad as headline and
//   copy from these, and a splash picked from a current row outside adPool keeps its link (the S2 finding
//   "link on customers[].current rows"). picture is unchanged. /health says 1.0.159.
// v1.0.158 (5 Nov 2026, SS-Fork A · Mechanics S1) — /customer-ads ANSWERS THE CUSTOMER'S SWITCHES.
//   The client page (client-manager) reads CUSTOMERS from the T-A page's DOM, and its switches came out
//   wrong: Graze Craze's Expert Contributor is on in Webflow but the page said No. /customer-ads with a
//   customer now also returns customer.switches = { <slug>: true|false } for every Switch field in the
//   CUSTOMERS schema, read from the record itself, so the page can stop trusting the DOM for them.
//   /health says 1.0.158.
// v1.0.157 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE FILL IS DONE AND GONE; /customer-ads SERVES THE ADD FORM.
//   1 · /current-ads-fill is removed. It ran once on 5 Nov 2026 (v1.0.156): 42 approvals on 41 ADS rows and
//       43 current-ad pointers on 36 customers, all 154 writes echoed by Webflow; the dry run after it found
//       nothing left to write. fillInventory and FILL_INVENTORY go with it. wfPatch stays (/image-fields-cleanup).
//       HC-P-SSA1-3 (the fill rule) retires with the route.
//   2 · GET /customer-ads with no customer answers only the option lists: approvalOptions per shape and
//       customerOptions (every CUSTOMERS Option field's choices, ids and names). The Add Client form
//       (client-manager v1.2.4) has no customer yet but needs the real Customer Type, Client Status and Profile
//       Status choices. With a customer, the answer is as before.
//   /health says 1.0.157.
// v1.0.156 (5 Nov 2026, SS-Fork A · Mechanics S1) — LBP RICH TEXT MARKS AN LBP TOO.
//   Ruled by Jeff: a row with LBP Teaser Text or LBP Rich Text filled is an LBP and is never used as an ad.
//   The v1.0.155 inventory showed LBP Rich Text's slug is short-text-link, and that Ad Type cannot mark an LBP
//   (it has no LBP choice; every LBP row is typed "Text Ad"). CURRENT_ADS.lbpFields (HC-P-SSA1-4) is now
//   lbp-photo-link, lbp-teaser-text and short-text-link. The only row this changes is the Placeholder's
//   "Academy of Holy Angels-Short", which the fill already skips. Nothing else changes. /health says 1.0.156.
// v1.0.155 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE FILL'S DRY RUN TAKES AN INVENTORY OF EVERY AD ROW.
//   Asked by Jeff: the LBP rule caught "Climate Plus Heating & Air", whose name has no LBP, so judge each row on
//   all its ad fields before the write. The dry run's report gains:
//     inventory[]  one entry per live, non-house ADS row: name, customer, Ad Type, Status, the four approvals,
//                  every ad field that is filled (by its Webflow name), whether the current rule calls it an LBP,
//                  and the shapes it holds under the current rule.
//     fieldSlugs   each inventoried field's Webflow name and its slug, read from the ADS schema, so no slug is
//                  guessed (LBP Rich Text and TXA Meta included).
//     combos       how many rows carry each set of filled ad fields.
//   The fields are read by Webflow type from the schema (text, rich text, link, image), leaving out the name,
//   slug, house-* fields, the customer copies and the self id (FILL_INVENTORY.skip). Nothing about what the fill
//   writes changes. /health says 1.0.155.
// v1.0.154 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE EMAIL READS THE CURRENT BANNER; LBP ROWS ARE NOT ADS.
//   Rulings (Jeff, 5 Nov): the email follows the same source as the site; ADS Status keeps one meaning,
//   "Archived" = a retired version; anything that is an LBP is not an ad of any shape and is never mapped;
//   the "Placeholder" customer is left out of the fill.
//   1 · THE EMAIL. /assemble's activeBannerAds (the paid article buyer's banner and the section sponsor's banner
//       printed inside an article, 206's f_paidAd and f_sponsorAd) is now each payer's or sponsor's current banner
//       (CUSTOMERS current-banner-ad), not "the first ADS row of type Banner whose Status is Available" (the rule
//       ported from 206 module 233). The sponsor's fallback to CUSTOMERS default-paid-ad-ulc-link is gone: no
//       current banner, no banner, and warnings name the customer. ADS Status and add-type are no longer read
//       here, and IX_CONFIG.options adTypeBanner / adStatusActive are no longer needed for it.
//       /plan-board's Layout preview of those ads (insideOf) reads the same way.
//   2 · LBP ROWS. An ADS row with an LBP field filled (lbp-photo-link or lbp-teaser-text) holds no ad shape: it is
//       never a version, never current, never approved by the cutoff and never placed on the site. Applied in
//       shapeContent, so every reader agrees. /current-ads-fill lists the rows it treats as LBP (lbpRows), and,
//       as a check on that rule, rows whose name says LBP but carry no LBP field (lbpByNameOnly).
//   3 · ARCHIVED VERSIONS. A row whose Status reads Archived is not offered by /customer-ads, not taken by the fill
//       and not shown on the site (shapeContent treats it as holding nothing).
//   4 · /current-ads-fill?skip=<CUSTOMERS id>[,<id>] leaves those customers' pointers alone (listed as skipped).
//   HARDCODING: HC-P-SSA1-4 the LBP fields (CURRENT_ADS.lbpFields); HC-P-SSA1-5 the Archived label
//   (CURRENT_ADS.archivedLabel), the platform-wide word (content-library HC-P-AL-4). /health says 1.0.154.
// v1.0.153 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE FILL TAKES THE NEWEST LIVE ROW; ADS STATUS IS NOT READ.
//   The v1.0.152 dry run showed why no pointer was found: ADS status is empty on 46 of the 50 non-house rows
//   and reads "Available" on the other 4; no row reads "Active". The customer field was never the gap (every
//   row with a shape has a customer). "Active" therefore means what the data can carry: live (published) and
//   not archived. An empty pointer now takes the customer's newest (createdOn) live, non-archived, non-house
//   ADS row of that shape whose approval reads Approved after the cutoff. CURRENT_ADS.activeLabel is retired;
//   HC-P-SSA1-3 is now "newest live row of the shape". statusSeen stays in the report. Nothing else changes.
//   /health says 1.0.153.
// v1.0.152 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE FILL FINDS EACH AD'S CUSTOMER; THE DRY RUN SAYS WHY.
//   Jeff's dry run of v1.0.151 found 46 approvals to write but 0 pointers: every customer "with none".
//   1 · An ADS row's customer (associated-advertiser) is read as a single id OR the first of a list, the way
//       adPoolOf has always read it (adCustomerOf). v1.0.151 read only a single id, so a list gave no customer.
//       Fixed everywhere v1.0.151 added a read: /site-ads placed rows, /customer-ads, /current-ads-fill.
//   2 · The dry run's report gains why: statusSeen (each ADS status label and how many non-house rows carry
//       it), adsWithNoCustomer, and per shape rowsWithShape, rowsActive (of those) and rowsWithCustomer.
//   Nothing else changes. /health says 1.0.152.
// v1.0.151 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE CUSTOMER'S CURRENT AD, ON EVERY SURFACE THAT READS ADS.
//   Rulings (Jeff, 5 Nov, supersede the 26 Sep "choose which Set at placement" rule): ADS is the library of
//   versions; CUSTOMERS holds the current ad per shape in four References to ADS (current-banner-ad,
//   current-sidebar-ad, current-splash-ad, current-text-ad); approval stays on ADS per shape and sits upstream
//   of placement; placements follow the customer; a missing sidebar is flagged, never blocked.
//   1 · /site-ads. Each placed banner row (NL-BLOCKS asset-ad) now only says WHICH CUSTOMER is placed (its ADS
//       associated-advertiser). The entry is built from that customer's current banner and current sidebar,
//       one entry per customer however many slots it holds (placements counts them). adId is the current
//       banner row (else the current sidebar row); sidebarAdId is the current sidebar row, so GA4 element_id
//       names the row actually shown, even when the current ad changes mid-week. noSidebar is true when the
//       customer has no current sidebar: the rail skips them and the next ad moves up (3 Nov rule).
//       The approval filter (v1.0.144) and the companion-sidebar chain (v1.0.142) are gone: only an approved
//       shape can be made current (the customer form), so the site does not check again. The franchise
//       sponsor's default-for-shape choice is gone too: a sponsor shows its current banner.
//   2 · /site?article= sponsor and paid, and /site?franchise= sponsor: the customer's current banner (and,
//       for paid, current sidebar). The paid article's placed row no longer wins; the customer's current ad does.
//       No current banner: ad is "" and warnings/problems say "no current banner".
//   3 · /plan-board customers[] gains current { banner, sidebar, splash, text }: each the current ADS row
//       { id, name, picture } or null, plus noSidebar. The Revenue Picker lists customers per pill by shape and
//       greys those without one (picking a greyed one writes a "Held for" note).
//   4 · GET /customer-ads?customer=<CUSTOMERS id> (allowed origins or X-IX-Key; read fresh, never cached). For
//       the customer form (client-manager v1.2.4): the four pointers and their current values, every version of
//       each shape newest first with its approval label and whether it can be selected, the ADS approval
//       options per shape (ids, so no hash is typed anywhere), and every CUSTOMERS Option field's choices.
//   5 · GET /current-ads-fill (one-time; remove after the run). Dry run by default. With write=1 (CLEANUP_KEY
//       and WEBFLOW_WRITE_TOKEN, as /image-fields-cleanup): (a) the cutoff, ruled 5 Nov: every live, non-house
//       ADS row gets Approved on each shape it holds whose approval field is empty; after this, empty means
//       "not approved yet", so new creative starts unapproved with no change to 104, 110K or the Reformatter;
//       (b) every CUSTOMERS row whose pointer for a shape is empty takes its newest (createdOn) live, non-house
//       ADS row of that shape whose status reads Active. Pointers already set are never overwritten, so the
//       route can be run again safely. Draft and published versions are both written; a field counts only
//       when Webflow echoes it (TOAST-TRUTH).
//   HARDCODING: HC-P-SSA1-1 CURRENT_ADS.shapes (pointer, approval and content slugs per shape); HC-P-SSA1-2
//   selectable = approval reads Approved; HC-P-SSA1-3 the fill rule (newest, status Active). HC-P-CBS9-1
//   (the site's approval gate) is withdrawn. Pages kept in KV rebuild on first visit. /health says 1.0.151.
// v1.0.150 (5 Nov 2026, Code-Built Site S9e) — SUBSCRIBE THROUGH /form. Jeff, 4 Nov (option B): the
//   reader pages' Subscribe window moves into ix-shell (v1.0.18) and leaves the old site-wide popup.
//   1 · POST /form takes kind "subscribe": email and a 5-digit zip, the same bot check (Turnstile),
//       honeypot, too-quick guard and five-an-hour limit as Contact. The Worker forwards it to the
//       subscribe scenario's webhook (SUBSCRIBE_HOOK, HC-P-CBS9e-3; env.SUBSCRIBE_HOOK overrides)
//       with the body that scenario already reads: { email, zip, website, publisher, title,
//       title_id } (publisher = PUBLISHERS contact name, title = TITLES name, title_id = the
//       TITLES-ADMIN item id). The page no longer supplies any of these; the Worker does, from
//       the title slug. Answer { ok: true, id: "subscribe" }.
//   2 · /site title gains adminId (the TITLES-ADMIN item id) and home, the title's always-current
//       address (ARCHIVE_PATHS.title + slug, "/titles/<slug>", which opens the current issue).
//       ix-shell v1.0.18 puts home in the address bar while the Bookmark how-to is open, so
//       Ctrl+D / Cmd+D saves the address that always opens the newest issue.
//   Contact is unchanged.
// ix-issue-data-v1.0.149.js
// v1.0.149 (4 Nov 2026, Code-Built Site S9d) — MISSED[] FROM FOUR TO SIX WEEKS BACK. Jeff, 4 Nov:
//   "In Case You Missed It" shows stories about 4 to 6 weeks old (the newest ones a reader has
//   likely just seen). missed[] is now this title's stories whose newest edition is 28 to 42 days
//   old, newest twelve. When that window holds fewer than three, the next older stories (up to
//   ARTICLE_MISSED_DAYS, 122) fill it to three, so the block is never thin. HC-P-CBS9d-1 is now
//   the window (ARTICLE_MISSED_FROM 28, ARTICLE_MISSED_TO 42) plus the fill limit (122).
//   ix-article v1.0.16 unchanged: it picks three at random from what is sent.
//   Everything else as v1.0.148. /health says 1.0.149.
// v1.0.148 (4 Nov 2026, Code-Built Site S9d) — "IN CASE YOU MISSED IT" ON /site?article=.
//   Jeff, 4 Nov: an article with no franchise page ends with past stories, none older than four
//   months. /site?article= (and /article) gain missed[]: up to ARTICLE_MISSED_POOL other published
//   articles whose newest edition is this title's and dated within ARTICLE_MISSED_DAYS of today,
//   newest first: { name, url, image, no, date }. The page (ix-article v1.0.16) picks three at
//   random, so readers see a changing set. Sent only when the article has no franchise ending
//   (no franchise, or a franchise that is not TS/FA); otherwise []. HC-P-CBS9d-1 (days 122),
//   HC-P-CBS9d-2 (pool 12). Everything else as v1.0.147. /health says 1.0.148.
// v1.0.147 (4 Nov 2026, Code-Built Site S9c) — THE TAB ICON ON /site.
//   /site title gains favicon: the TITLES field whose display name has "favicon" in it (any case,
//   spaces ignored), so no slug is typed (SITE_FIELDS.titleFaviconMatch, HC-P-CB-5). Image or link
//   fields both work. Empty or no such field: favicon is '' and problems[] says which. ix-shell v1.0.16
//   puts it in the browser tab on every page, so the per-template favicon embeds can go.
//   Everything else as v1.0.146. /health says 1.0.147.
// v1.0.146 (4 Nov 2026, Code-Built Site S9c) — SECTION PAGES ON /archives; SIZED AD PICTURES; NO EYEBROW.
//   1 · /archives answers sections[] { name, url }: each section label the page shows (the SECTIONS row
//       name, else the PRODUCT LIBRARY name, as franchiseOf) whose PRODUCT LIBRARY row is a franchise
//       (article-format Themed Spotlight or Feature Article; with no format set, the SECTIONS block type
//       starting TS or FA, the /site?franchise= rule) gets its franchise page:
//       /product-library/<PRODUCT LIBRARY slug>?title=<TITLES-ADMIN slug>. A SECTIONS row that names
//       titles is used only for this title. ix-archives v1.1.6 opens that page when the reader picks the
//       section; sections not listed keep filtering (Jeff, 4 Nov). General is not a franchise: no page.
//   2 · Every ad picture the site gets is sized at delivery, like article pictures (ASM.uc.card, 1400 wide,
//       format auto, quality smart): /site-ads ads[] and sponsors{} banner and sidebar, /site?article=
//       sponsor.ad and paid.ad, /site?franchise= sponsor.ad. Non-Uploadcare addresses pass unchanged.
//   3 · /site?franchise= sponsor gains customerId and adId (as the article's), so the page keeps the
//       sponsor out of the rail and list even before /site-ads answers.
//   4 · Placement settings no longer need "eyebrow" (unused since the franchise slot left, S9c);
//       when set it is still passed on.
//   Everything else as v1.0.145. /health says 1.0.146.
// v1.0.145 (3 Nov 2026, Code-Built Site S9) — THE HOUSE AD'S BUTTON FOLLOWS THE EMAIL RULE.
//   v1.0.144 read the house ad's Redirect Link, which house ads do not use, so the WLN Advertise ad
//   looked linkless. The newsletter (newsletter-render v1.13.1) takes the ADS House Button Link
//   (house-button-link), else the kind's default from the title's token file (ha-<kind>-href, e.g.
//   Advertise: mailto:{publisherEmail}?subject=Advertising%20in%20{titleName}). /site-ads now does the same,
//   so the block reads the same on web and email (standing rule):
//     house.link    house-button-link, else ha-<kind>-href filled with PUBLISHERS business-email and the
//                   TITLES name (a value missing: no link, and a problem says which)
//     house.button  house-button-text, else ha-<kind>-button
//     house.kind    the House Kind label, lower case
//   Token file: TITLES-ADMIN email-tokens-file, read through loadTokens (its extends chain).
//   Also: IX_CONFIG.collections.sales (SALES RECORDS) is now expected; the by-name search stays as backup.
//   Everything else as v1.0.144. /health says 1.0.145.
// v1.0.144 (3 Nov 2026, Code-Built Site S9) — SITE BANNERS SHOW ONLY WHEN APPROVED.
//   Ruling (Jeff, 3 Nov): the ADS approval fields gate every ad on the site, including the two banners that
//   already show at the end of article pages. One rule for the site.
//   1 · /site?article= sponsor.ad and paid.ad: the banner of an ad of that customer whose banner-approval
//       reads Approved (the paid article's own placed ad first, as before). The customer's
//       default-paid-ad-ulc-link is no longer a fallback on the site: it has no approval.
//   2 · /site?franchise= franchise.sponsor.ad: the same rule (what ix-franchise v1.1.1 shows today).
//   3 · No approved banner: ad is "" and the page shows the name line without a picture; the answer's
//       warnings say "no approved banner". The newsletter (/assemble) is unchanged.
//   Everything else as v1.0.143. /health says 1.0.144.
// v1.0.143 (3 Nov 2026, Code-Built Site S9) — NO COMPETITOR DATA ON THE SITE.
//   Ruling change (Jeff, 3 Nov, supersedes Site-Ad-Placement-Scoping v0.2 Q6): the site does not block
//   competitors. The rotator selects nothing; it only shuffles the ads the PubPlan chose for the week.
//   Conflicts are flagged in the Revenue Picker (not built yet). So:
//   1 · /site-ads ads[] and sponsors{} no longer carry category.
//   2 · /site?article= sponsor and paid no longer carry category (customerId stays: the page uses it to
//       keep the buyer's or sponsor's own ad from showing twice).
//   3 · HC-P-CBS9-2 (CUSTOMERS `section` read for blocking) is withdrawn.
//   Everything else as v1.0.142. /health says 1.0.143.
// v1.0.142 (3 Nov 2026, Code-Built Site S9 · Site Ads) — GET /site-ads AND /site-ads-drop.
//   1 · GET /site-ads?title=<TITLES or TITLES-ADMIN slug> (public). The week's ad set for the title's live
//       issue (TITLES current-newsletter, set by Scenario 108), as eligible items only:
//         ads[]      { adId, adName, customerId, advertiser, banner, sidebar, sidebarAdId, link, placements }
//                    one per ADS row placed in the issue (house ads left out). banner and sidebar are filled
//                    only when ADS banner-approval / sidebar-approval reads Approved (ruled 3 Nov: no
//                    temporary rule, no show-sidebar switch). The sidebar is the row's img-main (Sidebar Ad), else
//                    its companion-sidebar row's. category is the customer's CUSTOMERS `section` reference.
//         lead       the adId of the first ad in issue order (HC-P-ROT-1), null when that is a house ad.
//         sponsors   { <PRODUCT LIBRARY slug>: entry + { source, franchise, bandColor } }: an Active
//                    Franchise Sponsor sale on this title first (SALES RECORDS), else the sponsor on that
//                    franchise's story in the live issue (NL-BLOCKS asset-ad-sponsor).
//         house      the title's Advertise house ad (the last rung of the franchise sponsor ladder).
//         placement  PUBLISHERS settings-json "siteAds" with the title's TITLES-ADMIN settings-json "siteAds"
//                    on top: railRotating, inlineAfter, inlineCap, listEvery, label, eyebrow. Any key
//                    missing: placement is null, a problem names it, and the page shows no site ads.
//       The page (ix-site-ads) does the shuffle, no-repeat, blocking, move-up and GA4.
//       Cached for IX_CONFIG.cacheSeconds under a generation number; 60 s in the browser.
//   2 · GET or POST /site-ads-drop (X-IX-Key). Bumps the generation in IX_KV (key siteads-gen), so every
//       Worker copy of every title's ad set is thrown away. Scenario 108 calls it after promoting an issue.
//   3 · /site?article=: article.sponsor and article.paid gain customerId and category (for blocking);
//       article.paid gains adId, sidebar, sidebarAdId and banner (approved shapes only); article.franchise
//       gains slug. The end-of-article sponsor and paid banners are unchanged.
//   Pages kept in KV rebuild on their first visit after this version. /health says 1.0.142.
// v1.0.141 (3 Nov 2026, Writer Byline S1) — THE BYLINE SWITCHES REACH THE NEWSLETTER; BUSINESS IS THE SWITCH ALONE.
//   Writer byline review v0.1 (Jeff, 3 Nov): one writer treatment on every surface, and R5: "Why would we
//   ever show a business when the business switch is off? Why should business show/hide ever be dependent
//   on the writer?"
//   1 · /assemble (the newsletter blocks) now honours the two ARTICLES switches, as /site?article= does:
//         hide-writer-titles On        f_authorTitle and f_coAuthorTitle are sent empty
//         show-business-in-byline On   f_authorBusiness carries the Customer's name; Off sends it empty
//       The new email and web story templates (3 Nov) print the business line whenever it is filled, so
//       the old template rule (business only when the writer has no title) is gone with them.
//   2 · /site?article= byline.showBusiness is show-business-in-byline and nothing else. Being an Expert
//       Contributor no longer shows the business; it still sets byline.expert and x_isEC (the badge).
//   Pages kept in KV rebuild on their first visit after this version (rec.v !== VERSION). Nothing else
//   changes. /health says 1.0.141.
// v1.0.140 (2 Nov 2026, Publishing Status S2) — /quill-status NAMES THE NEXT ISSUE AND ITS STAGE.
//   Jeff (2 Nov): each Quill tile shows "Next issue:" with Not started, In progress (both red) or Set to
//   next (green). /quill-status titles[<id>] gains next:
//     next   the title's next issue: the soonest PUBLICATION PLAN of the title that is not locked
//            (IX_CONFIG.lockedPlanStatuses) and is dated after the current issue (after today when the
//            title has no current issue). { code, date, stage, why } or { stage: 'notStarted' }.
//            stage  notStarted  no such plan
//                   inProgress  a plan, but its newsletter is not set to go live (why: notSet), or is set
//                               but its issue is not released (why: notReleased; Scenario 108 skips it)
//                   set         its newsletter is at Publish Next as Current and its issue is released
//   current and live are unchanged. Nothing else changes. /health says 1.0.140.
// ix-issue-data-v1.0.139.js
// v1.0.139 (2 Nov 2026, Publishing Status S2) — GET /quill-status FOR THE QUILL HOME TILES.
//   Jeff (2 Nov): each title tile on the Quill home page shows its current issue (number and date) and
//   flags when nothing is set to go live. One call answers every title, so Quill makes one request.
//   GET /quill-status[?fresh=1] · allowed origins only (IX_CONFIG.allowedOrigins) · reads cached lists only
//   (TITLES, PUBLICATION PLANS, NEWSLETTERS and the NEWSLETTER schema).
//   Answer: { ok, titles: { <TITLES-ADMIN id>: { current, live } }, meta }
//     current  the title's current issue: TITLES current-newsletter (set by Scenario 108), reached through
//              the TITLES item whose titles-admin names this TITLES-ADMIN. { nlId, code, issueNo, date } or
//              null. code is the PUBLICATION PLAN name (e.g. WLN-123A); date is the plan's publication
//              (masthead) date, else the newsletter's publish-date, as YYYY-MM-DD.
//     live     the newsletter set to go live (Publishing Status = Publish Next as Current), soonest first,
//              for this title: { nlId, code, date, released } or null. null is what Quill flags.
//   A newsletter belongs to a title through its PUBLICATION PLAN's title-admin, else through its sector
//   (TITLES) and that TITLES item's titles-admin.
//   Nothing else changes. /health says 1.0.139.
// ix-issue-data-v1.0.138.js
// v1.0.138 (2 Nov 2026, Publishing Status S2) — THE STEP IS CALLED RELEASE, AND /plans SAYS WHETHER A PLAN IS RELEASED.
//   Jeff (2 Nov): the Pub Plans step bar calls the step "Release", the Compile page's word. "Set to go live"
//   on the Next card is offered only once the issue is released, and Scenario 108 checks the release too.
//   1 · /plans: the third publish step keeps its key (confirm) and is labelled Release. It is done when the
//       NEWSLETTER's publish-step-state holds a release stamp (release.at). The legacy final-send-authorized-at
//       no longer counts: only the release stamp says an issue is final. (A legacy newsletter at Ready to
//       Publish still reads Setup, Compile and Release done, as since v1.0.60.)
//   2 · /plans: plans[].publish gains released (true when the release stamp is set) and releasedAt. The Pub
//       Plans page reads released to enable "Set to go live" (issues-tab v1.0.60).
//   HARDCODING: the step label "Release" stays under HC-P-S20-1 (the five step keys and their labels).
//   Nothing else changes. /health says 1.0.138.
// ix-issue-data-v1.0.137.js
// v1.0.137 (1 Nov 2026, Publishing Status S2) — A CLONE KEEPS THE TITLE'S SEND DAY.
//   Found on WLN-123B (Publishing Status S1, open item 1): the clone wrote "Sends Sun, Nov 8, 9:00 AM",
//   the masthead day. WLN sends on Tuesday. Cause: v1.0.132 put the source's time of day on the new
//   issue's publication (masthead) date, so every clone sent on its masthead day.
//   1 · /clone-rows now keeps the source's GAP between its masthead date and its send day, as well as
//       its time of day. Source WLN-123A: masthead Sun Nov 1, sent Tue Nov 3, a gap of 2 days. New
//       issue masthead Sun Nov 8, so it sends Tue Nov 10 at the source's time, in the title's zone.
//       Masthead date: the source PUBLICATION PLAN publication-date, else its NEWSLETTER publish-date
//       (both calendar dates). Send day: the source send-time read in the title's zone
//       (title-timezone, else America/New_York). A title that sends on its masthead day has a gap of
//       0 and behaves as before. Nothing is typed per title: the source issue carries its own day.
//   2 · When the source has no masthead date, the old rule runs (masthead day) and a warning says so.
//   3 · The answer gains nlSendGapDays (the gap used, or null). The send time stays pink in Send Setup
//       until it is kept or changed, as before.
//   HARDCODING: HC-W-137-1 (provisional) the gap rule: the send day follows the source issue's gap,
//   not a title setting. A send-day field on the title (the Cadence tab) would replace it.
//   Nothing else changes. /health says 1.0.137.
// ix-issue-data-v1.0.136.js
// v1.0.136 (1 Nov 2026, Publishing Status on Pub Plans) — SET AS NEXT OWNS PUBLISH NEXT AS CURRENT.
//   Jeff (1 Nov, after WLN-123A was not promoted by Scenario 108): "Set as Next" sets the
//   NEWSLETTER Publishing Status to Publish Next as Current (Scenario 107 v6); Release, Unlock and
//   the vendor ticks no longer write the status (ipp-publish v2.70); Pub Plans shows each tile's
//   actual Publishing Status, a salmon flag when no issue is at Publish Next as Current, and a
//   salmon strip on any plan whose clone is not finished (issues-tab v1.0.56).
//   1 · /plans: plans[].publish gains statusLabel, the NEWSLETTER's Publishing Status exactly as the
//       CMS names it (null when empty). The status no longer outranks the ticks for Publish Next as
//       Current: it now means "set as next", not "the vendor has it". Ready to Publish keeps its
//       v1.0.60 meaning for older newsletters (nothing writes it now).
//   2 · /plans: plans[].cloneOpen (true while anything a clone copied is still unanswered) and
//       cloneItems (how many). Counted from the plan's NL-BLOCKS approval tokens and its NEWSLETTER
//       clone-pending keys, the way the IPP rail counts them: an ad token only when the row still
//       holds an ad, a sponsor token only when it holds a sponsor, "sponsors" once.
//   3 · THE OLD "yes" NO LONGER MEANS A COPIED ITEM. Found on WLN-123A (1 Nov): the IPP rail said
//       "Clone not finished · 1 copied item" on an original plan. Before v1.0.132 a clone wrote
//       needs-approval "yes"; v1.0.132 read "yes" as the row's ad and sponsor waiting. Every clone
//       since v1.0.132 writes tokens, so "yes" can only be left over from an older plan. pendingOf()
//       now reads it as nothing, everywhere (rail, Revenue, the Compile check of unapproved ads).
//       IX_CONFIG.clone.legacyYesPending: true brings the old reading back (HC-W-136-1).
//   Nothing else changes. /health says 1.0.136.
// v1.0.135 (31 Oct 2026, Clone Fix S2) — CLONE ONLY FROM THE FIRST EDITION, COMPILED AND CURRENT.
//   Jeff (Test 9 on WLN-123): requiring B compiled before C, C before D, is too restrictive. Every
//   new edition, and the next issue, is copied from the issue's first edition (A), and A must be
//   compiled AND current: nothing changed since that compile (rows or words; the same signature
//   the Compile tab's stale test uses, plan.saved.sig against compile.basisSig).
//   1 · /clone-rows refuses with 409 when the source is not the first edition of its issue
//       ("Editions are copied from WLN-123A, the first edition of this issue. Nothing was cloned."),
//       when it is not compiled (v1.0.134 words), or when it changed since its compile ("WLN-123A
//       changed after it was compiled. Compile it again, then clone. Nothing was cloned."). The
//       first edition is the one with the lowest edition-letter (PUBLICATION PLAN edition-letter;
//       the letter after the issue number in the name when that field is empty). A plan with no
//       issue-number is not checked for edition (a warning says so).
//       IX_CONFIG.clone.fromFirstEdition: false turns the edition rule off (HC-W-135-1).
//   2 · /plans answers each plan's cloneFrom: { ok, why, first } so the Pub Plans page offers
//       "Add edition" only on a first edition that may be cloned (issues-tab v1.0.54). Blocks are
//       read only when a compiled first edition is in the list.
//   Words: HC-W-135-2 (the two refusals above). Nothing else changes.
// v1.0.134 (31 Oct 2026, Clone Fix S2) — A CLONE STARTS FROM A FINISHED ISSUE, AND EVERYTHING IT CARRIES IS CONFIRMED.
//   Jeff's rulings (31 Oct): the issue you clone must be compiled first (Compile already refuses empty
//   slots, so nothing empty is ever copied); every slot, every section's sponsor (there is one, or
//   there is none) and the splash (paid or house) must be confirmed in the new issue.
//   1 · /clone-rows refuses with 409 when the source plan's NEWSLETTER has no compile stamp
//       (publish-step-state compile.at), when the source plan has no NEWSLETTER, or when it does not
//       load: "This issue has not been compiled. Compile it before you clone it or add an edition.
//       Nothing was cloned." (HC-W-134-3). It covers a clone and an edition (&edition=1) alike.
//       IX_CONFIG.clone.requireCompiled: false turns it off (HC-W-134-1).
//   2 · The new NEWSLETTER's clone-pending always holds "splash" and "sponsors", whatever the source
//       held (IX_CONFIG.clone.nlConfirmAlways, default ["splash","sponsors"], HC-W-134-2). Revenue
//       v1.7.2 reads "sponsors" as every section to confirm and writes back one "spon:<section id>"
//       per section still to answer. The answer gains nlPending (the keys written).
//   Needs: Scenario 126 to pass a 409 refusal on to the page (to be tested). Nothing else changes.
// v1.0.133 (31 Oct 2026, Clone Fix S2) — TWO SMALL CHANGES.
//   1 · THE BOARD NAMES THE CLONE-PENDING FIELD. /plan-board publish.fields
//       gains clonePending: the NEWSLETTER slug that holds the copied keys
//       still to confirm (IX_CONFIG.clone.nlPendingField, default
//       clone-pending; HC-P-CF1-1). publish.types.clonePending is its
//       Webflow type, and a warning is raised when NEWSLETTER has no such
//       field. The IPP tabs (Revenue's Splash first, then Words and Send
//       Setup) write the remaining keys back through Scenario 124 op nlmeta
//       and so must not type the slug themselves. The values were already
//       on the board (newsletters[].values.clonePending, v1.0.132).
//   2 · /ASSEMBLE ALWAYS READS FRESH. Compile could build from a copy up to
//       ten minutes old: once the cached copy had expired, the cache still
//       answered with it and rebuilt in the background, and Scenario 206
//       does not send fresh=1. /assemble now always runs fresh, whatever the
//       caller sends. /issue-data and the public pages keep the
//       stale-while-rebuild behaviour (v1.0.110).
//   Nothing else changes.
// ix-issue-data-v1.0.132.js
// v1.0.132 (31 Oct 2026, Clone Fix S1) — A CLONE COPIES THE WHOLE
//   NEWSLETTER, AND MARKS EVERY COPIED ITEM TO BE CONFIRMED.
//   Jeff, on WLN-123B (an edition of 123A): it came over with the
//   Editorial Picker articles only. Ruled 30 Oct: the entire newsletter
//   comes over, and each copied item waits (pink on the IPP) until he
//   keeps or deletes it. This reverses the 10 Oct edition ruling.
//   1 · /clone-rows no longer empties anything for an edition. &edition=1
//       now only names the mode in the answer. IX_CONFIG.clone.editionClear
//       and .editionClearLists are no longer read (a warning says so when
//       they are set). HC-P-S7-13 retires. Ended events are still left out
//       (ruled again 30 Oct), for an edition too; before, an edition
//       skipped that check because it emptied every event.
//   2 · WHAT EACH ROW STILL WAITS ON. The approval field (IX_CONFIG.clone.
//       ackField, default needs-approval, Plain text) now holds a comma
//       list of the copied items on that row, one token each:
//         article        asset-article
//         ad             asset-ad, a paid ad
//         house          asset-ad, a house ad
//         sponsor        asset-ad-sponsor
//         ev:<id>        each event (design-json evEvents, else asset-event)
//         re:<id>        each listing (reListings, else asset-re)
//         txa:<id>       each item of The Find (txaAds)
//         gr-title, gr-para, gr-short   the greeting words (GR row)
//         block          a layout-only row (asset type "other", not GR)
//       The old value "yes" (ackPending) still reads as "the paid ad or
//       sponsor on this row", so rows cloned before today keep working.
//       /plan-board: every slot gains pending: [tokens]; needsAck is now
//       true when the row waits on its ad or sponsor (what Revenue v1.6
//       approves), from either form. The Compile check of unapproved ads
//       (unapprovedIn) reads the same way.
//       KNOWN, UNTIL THE PAGES CATCH UP (Clone Fix Build 2): Revenue's
//       Approve empties the whole field, so approving a sponsor on an
//       article row also clears that article's token.
//   3 · THE NEWSLETTER ITEM. /clone-rows reads the source plan's
//       NEWSLETTER and returns the fields to copy onto the new one:
//         subject, preview, closing, volume, sectors, sendAt, splash
//       (splash = splash-ad-image, splash-sponsor-go-url,
//       splash-sponsor-name). sendAt keeps the source's time of day, in
//       the title's time zone (title-timezone, else America/New_York),
//       on the new issue's date (ruled 30 Oct). Empty fields are not
//       copied. Never copied: publish-date, send-zip-codes (126 writes
//       them), the send authorization, publish-step-state, the compiled
//       HTML, publishing-status. Each copied key is listed in the new
//       NEWSLETTER field clone-pending (Plain text, comma list; IX_CONFIG.
//       clone.nlPendingField). A field the NEWSLETTER collection does not
//       have is skipped with a warning.
//       New answer keys: nlSourceId, nlCarried [keys], nlCarryCount,
//       nlFieldDataJson (the fieldData object as JSON text, ready to sit
//       raw in a Make body, as planDesignJsonQuoted does), nlCarriedJson,
//       pendingCount (every token written), plus rows[].pending.
//       /plan-board: each newsletter's values gain clonePending [keys].
//   HARDCODING: HC-P-CF1-1 (provisional) the carry list and the
//   clone-pending slug, both overridable in IX_CONFIG.clone (nlCarry,
//   nlPendingField). HC-P-CF1-2 (provisional) the token names above.
//   Goes with Scenario 126 v2.13 (writes the NEWSLETTER fields).
// v1.0.131 (30 Oct 2026, Franchise Bands S2) — THE FRANCHISE BAND ON
//   NEWSLETTER BLOCKS. (1.0.130 is skipped: a rejected, never-committed
//   file of that name was handed over earlier and is void.)
//   Every story block (/assemble, both bodies) now carries its franchise's
//   band, read from PRODUCT LIBRARY the way the article page reads it:
//     f_franchiseMascot     franchise-mascot (image URL, '' when none)
//     f_franchiseWordmark   franchise-wordmark (image URL, '' when none)
//     f_franchiseWordmarkPx the wordmark's own size, "WxH" in pixels, read
//                           from the image file once and kept in the
//                           Cloudflare cache ('' when it cannot be read;
//                           a warning names the file). Email cannot scale
//                           a picture to a height, so render v1.23.0 works
//                           out its width from this.
//     f_franchiseBandColor  band-colour, as typed ('' when none)
//     f_franchiseLink       the franchise page: /product-library/<slug>
//                           ?title=<TITLES-ADMIN slug> (ARCHIVE_PATHS, or
//                           IX_CONFIG.sitePaths), as the article page links
//     f_franchiseLinkEmail  the same with this issue's UTM tags and
//                           utm_content=FR-b<position> (ASM.utm.fr)
//   Which PRODUCT LIBRARY item: the one the block's SECTIONS row points at
//   (the article page's rule; buildIssue attaches it as block.franchisePL),
//   else the design-json franchiseId item 206 already used. Nothing
//   publisher- or title-specific is read from PRODUCT LIBRARY.
//   f_franchiseArt (the old small art) is unchanged; the templates draw it
//   only when there is no band. Nothing else changed.
// ix-issue-data-v1.0.129.js
// v1.0.129 (29 Oct 2026, Image Fields S1, step 6) — A SEPARATE WRITE TOKEN.
//   The first trial write (limit=3) was refused by Webflow: WEBFLOW_TOKEN
//   has no cms:write scope. Nothing was written. Rather than widen the
//   Worker's everyday token, the clean-up writes with its own token,
//   WEBFLOW_WRITE_TOKEN: a Webflow site token with CMS read and write,
//   added as a Worker secret for the run only, then deleted from the Worker
//   and revoked in Webflow. Without it, writing is refused before any call.
//   WEBFLOW_TOKEN stays read-only and is still used for every read.
// v1.0.128 (29 Oct 2026, Image Fields S1, step 6) — CLEAN-UP ALTS.
//   The 1.0.127 dry run found that the 3 alts it would copy were file names
//   and that 9 alts had no MEDIA row (older articles, no main-image-media-id),
//   so they would be lost when alt-text-for-image is deleted. Jeff, 29 Oct:
//   1 · An alt that looks like a file name (an image extension, or an
//       Uploadcare photo ID inside it) is never copied (looksLikeFileName).
//   2 · No MEDIA ID, or a MEDIA ID that is not found: the MEDIA row is the
//       one whose image-url has the same photo as the article's Main link.
//       More than one such row: nothing is copied and the report says so.
//   3 · The report lists every article alt with its text and what the run
//       does with it (report.alts[].action: copy, file-name, already-on-media,
//       no-media-row, several-media-rows; via: media-id or photo).
//   Articles are handled exactly as 1.0.126.
// v1.0.127 (29 Oct 2026, Image Fields S1, step 6) — CLEAN-UP KEYS.
//   Jeff keeps no copy of IX_KEY (a Cloudflare secret cannot be read back),
//   so the clean-up no longer asks for it.
//   1 · The report (no write=1) needs no key. It reads and writes nothing
//       that is not already on the public site, and goes with the route.
//   2 · Writing needs the header X-Cleanup-Key equal to the Worker variable
//       CLEANUP_KEY: a word Jeff makes up, adds in Cloudflare just for the
//       run, and deletes after. With no CLEANUP_KEY set, writing is refused.
// v1.0.126 (29 Oct 2026, Image Fields S1, step 6) — ONE-TIME CLEAN-UP RUN.
//   GET /image-fields-cleanup   (keys: see v1.0.127).
//   Reads every ARTICLES item and every MEDIA item, draft and published.
//   For each article (not archived):
//     1 · Main link (main-image-ulc-link---1-1-ratio) stored clean: host +
//         photo ID only (ucBase). Links that are not Uploadcare are left
//         alone and named in the report.
//     2 · main-image-for-og rebuilt as the article's OWN OG photo + ASM.uc.og.
//         An OG photo that differs from Main is kept (the deliberate
//         overrides, named in the report); an empty or non-Uploadcare OG
//         is built from Main.
//     3 · alt-text-for-image copied onto the MEDIA row named by
//         main-image-media-id, only where that row's alt-text is empty.
//   Without write=1 it writes NOTHING and answers counts, the slugs it
//   cannot fix, and a sample (5 articles before/after, every alt copy).
//   With write=1 it PATCHes the draft and the published version of each
//   item that differs (as /page-frame-backfill; nothing is published), 100
//   per call, and counts a field written only when Webflow echoes the value
//   sent (TOAST-TRUTH). limit=N writes only the first N articles with
//   changes (and their MEDIA rows), for a trial.
//   Change from the plan: the Worker writes itself instead of a Make
//   scenario, so there is no blueprint to import and nothing to delete
//   after. This is the Worker's only Webflow write (wfPatch). It needs
//   WEBFLOW_TOKEN to have CMS write access.
//   Remove this route after the run and step 7.
// v1.0.125 (29 Oct 2026, Image Fields S1) — /site?article= CARRIES THE LEAD
//   PHOTO. v1.0.123 built image { src, alt, mediaId } for the article page
//   but only /article returned it: buildArticleSite copies the page's
//   fields one by one and image was not in its list. ix-article reads
//   /site?article=, so the live page kept showing Webflow's own copy of the
//   photo (found by Jeff's console check on meet-mila). site.article now
//   carries image too. Nothing else changes.
// v1.0.124 (29 Oct 2026, Image Fields S1) — PHOTO ESSAY PICTURES SIZED.
//   Jeff, 29 Oct: size the photo essay gallery at delivery too. Each gallery
//   picture on /article and /site?article= (gallery[].src) was the MEDIA
//   image-url as stored, which can be the full original upload, several to
//   a page. Now it goes through ucSized with the new recipe ASM.uc.gallery
//   '-/preview/1600x1600/-/format/auto/-/quality/smart/': the whole photo,
//   never cropped, at most 1600 on its longer side, never enlarged. The
//   same link serves the gallery grid and the lightbox.
//   /media (the Compile page's MEDIA picker) is NOT changed: ipp-publish
//   writes the url it gets, so that url must stay as stored; ipp-publish
//   already sizes its own thumbs.
//   HARDCODING: HC-P-IF1-1 now also covers ASM.uc.gallery.
// v1.0.123 (29 Oct 2026, Image Fields S1) — ARTICLE PICTURES SIZED HERE.
//   Ruled by Jeff 29 Oct: each article keeps one clean Main URL (host and
//   photo ID, nothing after), and every size is made where the picture is
//   shown. So every reader of the Main link must size it before the stored
//   links are cleaned. One helper, ucSized(url, recipe), keeps the host and
//   photo ID of any Uploadcare link and adds a named recipe from ASM.uc. It
//   works the same on today's links (with a stored resize or crop) and on
//   clean ones, so it is safe to deploy before and after the clean-up run.
//   A link that is not Uploadcare (the native Webflow copy) is passed on as
//   stored.
//   1 · NEW RECIPE ASM.uc.card '-/resize/1400x/-/format/auto/-/quality/smart/'
//       (the whole photo, 1400 wide; what 104 bakes into the Main link today).
//   2 · CARD SIZE ON: Studio and IPP thumbs (/plan-board items), Archives
//       article cards and issue cards, franchise "more" cards on the article
//       page, franchise page rows, and the archive-page-image /assemble gives
//       206 (it was the Main link as stored).
//   3 · /assemble share image built by the helper (same result for every
//       well-formed link). Article block photos (f_photo, f_photoTall) are
//       made from the photo ID, so a stored resize or crop is no longer
//       cropped a second time; f_photoSrc is now the clean base the block
//       templates add their own crop to. /compare will show these as
//       differences on issues saved before this version. That is expected.
//   4 · /article and /site?article= answer image: { src, alt, mediaId }:
//       the lead photo (Main link, card size; native copy if there is no
//       Main link) and its alt text from the MEDIA row named in
//       main-image-media-id. ix-article does not read it yet; it lets the
//       article page stop depending on native main-image (which the ARTICLES
//       Template's lead photo element is bound to today).
//   Native main-image fallbacks stay until Jeff deletes that field.
//   HARDCODING: HC-P-IF1-1 the card recipe (ASM.uc.card, with the other
//   ASM.uc recipes); HC-P-IF1-2 Uploadcare's CDN host names in UC_HOSTS.
// v1.0.122 (29 Oct 2026, Code-Built Site S7) — REBUILD ON CHANGE. Ruled by
//   Jeff over a scheduled warm: Webflow's "Collection item published" webhook
//   calls POST /changed?key=<WARM_KEY>, and the Worker rebuilds only the pages
//   that item affects, after answering Webflow at once:
//     ARTICLES item    its article page (site:a:<slug>), then its title's
//                      page, Archives and Directory
//     NEWSLETTERS item its issue page (site:i:<slug>), then its title's
//                      page and Archives, and the issue's own articles
//     anything else    nothing (pages rebuild on their next visit, as before)
//   A fix you publish shows on the next visit; a new article or issue is
//   built before anyone asks. GET /changed?key=..&article=<slug> or
//   &issue=<slug> does the same by hand (for Make, after a release).
//   Webflow's payload is read loosely (payload, payload.items[], or the item
//   itself), so either webhook shape works. Answers 202 with what it queued.
// v1.0.121 (29 Oct 2026, Code-Built Site S7) — /warm COVERS EVERY ARTICLE OF
//   THE TITLE. v1.0.120 took its article list from Archives, which leaves out
//   the current issue's articles (v1.0.100) and so missed pages readers open
//   most (Five Simple Wine Pairing Tips, 5 to 8 seconds cold). Now /warm reads
//   ARTICLES itself: every published article whose newest edition (latest-
//   newsletter, else associated-newsletter) belongs to the title, newest
//   first, current issue included. &offset= pages through long lists
//   (limit at most 150 per call, HC-P-CBS7-5). The answer names how many
//   articles the title has and the next offset, so a second call can finish.
// v1.0.120 (29 Oct 2026, Code-Built Site S7) — PAGES KEPT READY. Jeff: article
//   and other site pages waited 6 to 7 seconds. Each public answer (/site,
//   /article, /archives, /directory) lived only in the cache of one Cloudflare
//   location for 10 minutes, so the first reader in each location built the
//   page from Webflow, and every version bump made every page cold again.
//   1 · KV, ONE STORE FOR EVERY LOCATION. Each public answer is also kept in
//       Workers KV (binding IX_KV, already used for the nav and the form
//       counter) as { v, at, body }. A reader is answered from the local
//       cache, else from KV at once; when the KV copy is older than the cache
//       time (cacheSeconds, 600) or was built by another Worker version, it is
//       rebuilt in the background. Only a page nobody has ever asked for is
//       built while the reader waits. fresh=1 still rebuilds and rewrites both.
//   2 · NO MORE COLD PAGES AFTER A DEPLOY. Cache keys carry no version any
//       more (site:, site:a:, site:i:, site:f:, article:, archives:,
//       directory:). A copy from an older version is served and refreshed,
//       never thrown away. This is the last key change.
//   3 · ONE LIST READ PER RUN. Within one request a collection is listed from
//       Webflow once and a collection schema is read once (it was listed again
//       for every step that needed it).
//   4 · GET /warm?title=<slug>&key=<WARM_KEY>&limit=<n> builds and
//       stores the title's pages ahead of readers: the title, its Archives,
//       its Directory, the current issue page and its newest <n> articles
//       (default 40, at most 120) from the Archives list. Answers what it
//       built and anything that failed. Refuses without the Worker secret
//       WARM_KEY (Cloudflare: Settings, Variables and Secrets).
//       Run it after a compile or release; a Make step can call it later.
//   HARDCODING: HC-P-CBS7-5 the /warm defaults (40 articles, 120 at most).
// v1.0.119 (29 Oct 2026, Code-Built Site S7) — ARCHIVES: A ONE-DAY DATE RUN
//   TAKES THE TITLE'S DATE STYLE. An issue card shows its NEWSLETTER
//   issue-date-span when set (the page-frame writer's date run across
//   editions). A run of one day is just the plain date ("October 18, 2026"),
//   so older issues such as No. 122 kept the plain date while newer ones read
//   "Week of". Now a one-day run (no dash) gives way to the styled date; a run
//   across several days ("October 18 – 25, 2026") still shows as written.
//   Cache key archives119. Nothing else changes from v1.0.118.
// v1.0.118 (29 Oct 2026, Code-Built Site S7) — THE STANDING SPONSOR IS NO
//   LONGER READ FROM PRODUCT LIBRARY. Jeff: a PRODUCT LIBRARY item can be
//   shared by many publishers and titles, so a sponsor stored on it would
//   show on every title that runs the franchise. That breaks multi-tenancy.
//   v1.0.117 item 4 is withdrawn: the "Franchise Sponsor" field is not read,
//   and the franchise page and article sponsor are again the newest edition's
//   block sponsor, as in v1.0.116. The standing sponsor returns once its
//   home is ruled (a layer owned by one title). Everything else in v1.0.117
//   stays: Week-of dates, weather from the send day, the newsletter lookup.
// v1.0.117 (29 Oct 2026, Code-Built Site S7) — WEEK-OF DATES, WEATHER FROM THE
//   SEND DAY, THE NEWSLETTER NEVER GOES MISSING, THE STANDING FRANCHISE SPONSOR.
//   Accepted by Jeff on review v0.1 (“Week of” issue date, items 1 to 6).
//   1 · ISSUE DATE STYLE. TITLES gains an Option field “Issue date style”
//       (slug issue-date-style, HC-P-CBS7-2): “Date” or “Week of”. When a
//       title's choice is anything other than Date, the choice's own label is
//       put in front of the issue date. No word is typed here: the label is
//       Webflow's. Full month on the nameplates (email and web page through
//       ctx.publishDate, the OG title, /site issue.date and current.date);
//       short month (“Week of Nov 1, 2026”) where space is tight: the article
//       band (/site?article= latest.date), Archives (issues and articles) and
//       the franchise page's article rows. An empty field reads as Date.
//       The render context carries the choice as context.dateStyle.
//   2 · WEATHER FROM THE SEND DAY. The weather strip and the Compile weather
//       state start on the day the NEWSLETTER's Send Time falls on, in the
//       title's time zone (title-timezone), else the issue date as before.
//       A title that sends on its issue date sees no change.
//   3 · THE NEWSLETTER NEVER GOES MISSING FROM /plan-board. After a write
//       (Release, Unlock) Webflow's item list can briefly leave an item out,
//       and a fresh board then found no newsletter for the plan: every IPP
//       tab that reads the NEWSLETTER went blank (WLN-123A, 29 Oct). Now,
//       when the list has none for the plan, the full list is read again
//       after a short wait (fresh or not); an item that fails to load is
//       tried once more; and when there is still none, the board says so in
//       its warnings instead of answering as if the plan had no newsletter.
//   4 · THE STANDING FRANCHISE SPONSOR. PRODUCT LIBRARY gains a Reference
//       field to CUSTOMERS, “Franchise Sponsor” (found by its display name;
//       the only CUSTOMERS reference on PRODUCT LIBRARY also counts). When
//       set, it is the sponsor on the franchise page and on every article in
//       that franchise, ahead of the newest edition's block sponsor (the
//       rule until now). No end date: it stays until the field is cleared
//       (Jeff, 29 Oct: dates belong to the future OBLIGATION kind).
//   5 · Cache keys bumped (archives117, article117, site117*) so the new dates
//       show at once.
// v1.0.116 (29 Oct 2026, Code-Built Site S6g) — ARTICLE FRANCHISE CARRIES THE
//   MASCOT. The article answer's franchise object gains mascot, wordmark and
//   bandColor, read from the same PRODUCT LIBRARY fields as the franchise
//   page (HC-P-CB-38), so ix-article can draw the compact mascot band in
//   place of the full art. Cache keys site116a: → site116a:, article116: →
//   article116:. Nothing else changes.
// v1.0.115 (29 Oct 2026, Code-Built Site S6) — FRANCHISE TREATMENT 3 DATA.
//   site.franchise gains mascot (PRODUCT LIBRARY franchise-mascot image URL,
//   '' when none), wordmark (franchise-wordmark image URL, '' when none) and
//   bandColor (band-colour, a CSS colour string or ''): HC-P-CB-38. The shell
//   draws the badge band when mascot is set, else the art band. Cache key
//   site115f:. Nothing else changes.
// v1.0.114 (28 Oct 2026, Code-Built Site S6) — FRANCHISE PAGE v1.1 DATA.
//   site.franchise gains description (PRODUCT LIBRARY franchise-description,
//   plain text; empty when the field is missing or blank: HC-P-CB-34) and
//   each articles[] row gains dek (the first FRANCHISE_DEK_WORDS words of
//   the article's post-summary, HC-P-CB-35) and year (from its edition
//   date). Cache key site115f:. Nothing else changes.
// v1.0.113 (28 Oct 2026, Code-Built Site S6) — THE BYLINE IS A CHOICE.
//   Jeff: a byline is an editorial choice, not a rule. Two ARTICLES switches,
//   set on the Studio article form (and the redesigned ASF byline area):
//     hide-writer-titles        On hides ", Title" after both writers.
//     show-business-in-byline   On puts the Customer's name and logo under
//                               the writers; an Expert Contributor's
//                               business shows either way.
//   /site?article= byline gains:
//     showTitles    true unless hide-writer-titles is On
//     showBusiness  show-business-in-byline On, or expert
//   byline.business is still sent whenever the article has a Customer; the
//   page (ix-article v1.0.8+) draws it only when showBusiness is true.
//   Fields missing from the schema read as Off, so every existing article
//   renders as before (titles shown, business only for an EC).
//   Cache keys site116a: and article116:.
// v1.0.112 (28 Oct 2026, Code-Built Site S6) — THE FRANCHISE PAGE.
//   GET /site?franchise=<PRODUCT LIBRARY slug>[&title=<title key>]
//   Public, cached (key site115f:<slug>:<title>). The /site answer for the
//   title, plus site.franchise for the page script (ix-franchise):
//     { slug, name, format "TS"|"FA"|"", art (the franchise banner: the
//       SECTIONS section-art, else PRODUCT LIBRARY ulc-section-image-link),
//       sponsor { name, ad, link } | null (the sponsor on the block that
//       carried a franchise article in the newest edition that had one),
//       articles [{ name, url, image, no, date }] newest first, every
//       published article of this franchise that ran in this title,
//       FRANCHISE_MAX (60, HC-P-CB-31) at most; count = the full number }
//   The title: ?title= (a TITLES or TITLES-ADMIN slug, the /archives rule);
//   without it, the first title in the PRODUCT LIBRARY item's TITLES-ADMIN
//   multi-reference (the field is found from the schema). A franchise with
//   neither is a 409. Franchise articles are found as the article page's
//   "More" is: through the SECTIONS rows that point at the PRODUCT LIBRARY
//   item, kept when the article's newest edition belongs to the title.
//   The article page's franchise.url now carries ?title=<TITLES-ADMIN slug>
//   so a shared franchise opens in the right title's frame.
//
// v1.0.111 (28 Oct 2026, Code-Built Site S5) — WEBSITE SLUG ON /directory.
//   Jeff's curl of /directory?fields=1 on wyckoff-living-now found the
//   CUSTOMERS website field: slug contact-website (the Client Manager's
//   business-website is not the CMS slug). DIR_FIELDS.website now reads
//   contact-website (HC-P-CB-21 corrected). Cache key directory111: so
//   every title's Directory rebuilds with the website link. Nothing else
//   changes.
//
// ix-issue-data-v1.0.110.js
// v1.0.110 (28 Oct 2026, Code-Built Site S5) — STALE ANSWERS WHILE REBUILDING.
//   Jeff: Archives took too long to load. The wait was a cold build after
//   the edge cache expired (cacheSeconds): every reader who arrived first
//   paid for the whole Webflow walk. Now Run.cached keeps a second copy of
//   every cached answer for STALE_SECONDS (7 days, HC-P-CB-28). When the
//   fresh copy has expired, the stale copy is returned at once and the
//   rebuild runs in the background (ctx.waitUntil); the next reader gets
//   the fresh one. fresh=1 still forces a rebuild in the foreground.
//   Reaches every cached route: /site, /archives, /directory, /article,
//   /splash and the Studio routes. Nothing else changes.
//
// ix-issue-data-v1.0.109.js
// v1.0.109 (28 Oct 2026, Code-Built Site S5) — CONFIRMED CUSTOMERS SLUGS.
//   /directory?fields=1 on wyckoff-living-now showed website and place
//   unmatched. The real slugs come from the Client Manager form:
//   business-website, city-st-zip (then neighborhood), logo-initials.
//   DIR_FIELDS now carries the confirmed slug for each value (HC-P-CB-21
//   narrows from candidate lists to one slug each; the first-present rule
//   stays for place). Cache key directory109:. Nothing else changes.
//
// ix-issue-data-v1.0.108.js
// v1.0.108 (28 Oct 2026, Code-Built Site S5) — PAGE HEADER FONT.
//   Jeff, 28 Oct 2026 (plate band, Idea C): the page name on the site's
//   Accent band is set in the title's Page Header Font. New TITLES field
//   "Page Header Font", Plain text, slug page-header-font, holding a Google
//   font name (JOIN.titlePage.fontHeader, HC-P-CB-22). Optional.
//   /site (all three forms) adds design.fontHeader: the typed name, cleaned
//   like the other fonts; '' when empty or when the field does not exist.
//   Empty is not a problem: the shell falls back to the title's UI font.
//   Kept OUT of JOIN.titleDesign on purpose, so compile's context.title (and
//   the render Worker's empty-field check) is unchanged.
//   Includes v1.0.107 (/directory), first deployed with this one.
//   Cache keys site108:, site108i:, site108a: (/form shares site108:).
//
// ── v1.0.107 ──
// ix-issue-data-v1.0.107.js
// v1.0.107 (28 Oct 2026, Code-Built Site S5) — GET /directory.
//   The title's business directory, for the code-built Directory page
//   (retires JetBoost and directory-body-v5.6.js; fixes the 100-item
//   category cap, data reference 18I, because nothing is drawn by a
//   Webflow Collection List any more).
//   /directory?title=<TITLES slug | name | TITLES-ADMIN slug>[&fields=1][&fresh=1]
//     listings[]  one per CUSTOMERS item that
//                   · lists this title's TITLES-ADMIN in associated-titles,
//                   · has a Business Category (CUSTOMERS "section", the
//                     Bug Class #7 slug), and
//                   · is not switched to Hide from Directory;
//                 { id, slug, name, category, subcategory, tagline, phone,
//                   email, website, place, address, directions, logo,
//                   initials, socials {facebook, instagram, x, linkedin,
//                   youtube, pinterest, houzz}, services[], expert }
//                 sorted by name.
//     categories[] { name, count, subs [{ name, count }] } from the
//                 listings themselves, so every category in use shows and
//                 none past a cap is lost.
//     fieldMap    which CUSTOMERS slug each value came from (null = none
//                 found); warnings name anything missing.
//     fields      with &fields=1: every CUSTOMERS field (slug, type,
//                 display name), to confirm the map.
//   Slugs: each value is read from the first of its candidate slugs that
//   exists on CUSTOMERS (DIR_FIELDS, HC-P-CB-21). The Business Categories
//   collection is found from the CUSTOMERS "section" reference, so no
//   collection id is typed. The parent category is the customer's
//   parent-category-name, else the category item's own parent reference.
//   directions: a Google Maps search for "name, address" (HC-P-CB-21).
//   Cache key directory109:.
//
// ── v1.0.106 ──
// ix-issue-data-v1.0.106.js
// v1.0.106 (28 Oct 2026, Code-Built Site S4) — PHOTO ESSAY TREATMENT.
//   Jeff, 28 Oct 2026: a photo essay can be drawn in one of a few
//   treatments; Polaroid is the first. Each article chooses its own on the
//   Article form.
//   /site?article= (and /article) add to article:
//     treatment  for a photo essay, the treatment's name folded to a key
//                ('polaroid'), read by option LABEL from a Treatment Option
//                field on ARTICLES: the slug IX_CONFIG
//                articleTreatmentField names, else a field with slug
//                "treatment" when one exists. Blank or no field: the
//                default, 'polaroid' (DEFAULT_TREATMENT, HC-P-CB-20).
//                '' for any other format.
//   The Worker does not check the name against a list: the page knows
//   which treatments it can draw and falls back to its default.
//   Cache keys site106a: and article106:.
//
// ── v1.0.105 ──
// ix-issue-data-v1.0.105.js
// v1.0.105 (28 Oct 2026, Code-Built Site S4) — FORMAT, PAID, GALLERY.
//   Jeff's rulings, 28 Oct 2026:
//     R1 · An article's kind (Standard, Photo Essay, Video) is chosen first
//          on the Article form and never changes. The site follows it. The
//          old "count the photos" rule (MNA Master K-9, v1.14) is retired.
//     R2 · Only the ARTICLES Paid Article switch makes an article paid. A
//          Customer on an unpaid article only puts the company in the
//          byline. (D-CB-7 no longer decides paid for ARTICLES.)
//     R3 · A paid article carries a "Sponsored" label (the page draws it).
//     R4 · Expert Contributor follows the customer (EC_RULE, unchanged).
//     R5 · On a paid article page the buyer's ad comes right after the
//          byline; every other ad comes after it.
//   /site?article= (and /article) add to article:
//     format    'standard' | 'photo-essay' | 'video'
//     formatFrom  where it came from: 'format field' | 'switches' | 'none'
//       a · a Format Option field on ARTICLES, when IX_CONFIG
//           articleFormatField names it (or a field with slug "format"
//           exists), read by its option LABEL: Standard / Photo Essay /
//           Video (HC-P-CB-19);
//       b · else the two switches the Article form writes today:
//           photo-essay-article, video-article (JOIN.article.photoEssay,
//           .video; slugs from ta-asf ARTICLE_HYDRATE_MAP);
//       c · else 'standard'.
//     paid      { name, ad, link } when paid-article is on, else null.
//               name: the article's Customer (associated-business-coc).
//               ad: the asset-ad on the NL-BLOCKS row that carried this
//               article in its newest edition, when that ad belongs to the
//               same customer; else that customer's ADS with a banner;
//               else the customer's default-paid-ad-ulc-link. "" if none.
//               A paid article with no Customer answers { name: "", ad: "" }
//               and a warning.
//     gallery   [{ src, caption, alt }] for a photo essay: the MEDIA items in
//               ARTICLES media-items, in their saved order (the first is
//               the hero, D-2026-08-27b). src from MEDIA image-url, else
//               image; caption from MEDIA caption; alt from MEDIA alt-text.
//               The media-items field is found by the collection it points
//               at (MEDIA), so no slug is typed for it. [] otherwise.
//     warnings  plain sentences about anything missing.
//   sponsor is left null when the franchise sponsor is the same customer
//   as the buyer, so one customer's ad is never shown twice.
//   Cache keys site105a: and article105:.
//   Hardcoding: HC-P-CB-19 (format labels, two switch slugs, paid-article,
//   MEDIA caption / alt-text slugs).
//
// ── v1.0.104 ──
// ix-issue-data-v1.0.104.js
// v1.0.104 (28 Oct 2026, Code-Built Site S4) — THE BYLINE.
//   /site?article= (and /article) add byline:
//     byline { writers[], business, expert, photoCredit }
//       writers      one or two { name, title }: ARTICLES writername +
//                    writertitle, then co-writername + co-writertitle.
//                    Empty names are left out. The same atomic fields 206
//                    prints as f_author / f_authorTitle / f_coAuthor /
//                    f_coAuthorTitle (not the combined display fields).
//       business     { name, logo } of the CUSTOMERS row in ARTICLES
//                    associated-business-coc (JOIN.article.author), logo
//                    from logo-link; null when empty.
//       expert       true when that customer is an Expert Contributor
//                    (EC_RULE, the rule 206 prints x_isEC from).
//       photoCredit  ARTICLES photographer, only when show-photo-credits
//                    is on (206's x_showPhotoCredit rule); else "".
//   Cache keys site104a: and article104:.
//   Hardcoding: no new slugs; these are the slugs the 206 assembler in
//   this file already reads (buildIssue).
//
// ── v1.0.103 ──
// ix-issue-data-v1.0.103.js
// v1.0.103 (28 Oct 2026, Code-Built Site S4) — /site FOR AN ARTICLE PAGE.
//   The Article page's address is the ARTICLES slug
//   (/articles-blog-posts/<slug>). So /site also takes ?article=<slug>:
//     1 · finds the published ARTICLES item with that slug and builds the
//         same article facts /article gives (buildArticlePage): latest,
//         franchise, sponsor, more[];
//     2 · finds the article's title:
//           a · the ARTICLES Reference field that points at the TITLES
//               collection (found by the collection it points at, so no
//               field slug is typed); else
//           b · the TITLES-ADMIN of the article's newest edition
//               (NEWSLETTER titles-admin, JOIN.newsletter.title);
//     3 · builds the same answer as ?title= for that title (title, design,
//         publisher, current, nav, form, problems) and adds
//           article { slug, latest, franchise, sponsor, more[] }.
//   The newest edition is ARTICLES latest-newsletter; when that is empty,
//   associated-newsletter (the /archives rule since v1.0.97). This also
//   applies to /article. An article with neither has no issue line, and
//   problems[] says so.
//   Cache key site103a:<slug>. ?title= and ?issue= are unchanged.
//   No new hardcoding: every field is an existing JOIN entry or is found
//   by the collection it points at.
//
// ── v1.0.102 ──
// ix-issue-data-v1.0.102.js
// v1.0.102 (28 Oct 2026, Code-Built Site S3) — /site FOR AN ISSUE PAGE.
//   The Issue page's address is the NEWSLETTER slug (/nl/<slug>), not a title
//   slug, and the page carries no title data. So /site also takes
//   ?issue=<NEWSLETTER slug>:
//     1 · finds the published NEWSLETTER with that slug (Webflow's slug
//         filter; if Webflow ignores it, the full live list, never a guess);
//     2 · follows its TITLES-ADMIN reference (JOIN.newsletter.title) to the
//         title and builds the same answer as ?title= (title, design,
//         publisher, current, nav, form, problems);
//     3 · adds issue { slug, url, no, date, legacy, hasWeb }:
//           no      NEWSLETTER issue-no
//           date    NEWSLETTER publish-date, "MMMM D, YYYY"
//           legacy  NEWSLETTER uses-legacy (the switch that picks the old
//                   layout or the new web page on the Issue template);
//                   null when the field is not on the collection
//           hasWeb  NEWSLETTER web-render-html is filled
//         A switch that is off on an issue with no web page is named in
//         problems[] (the page would show nothing).
//   Cache key site102i:<slug>. ?title= is unchanged (cache key site101:).
//   New hardcoding row HC-P-CB-13: the NEWSLETTER field slugs uses-legacy
//   and web-render-html (JOIN.publish.html.web) read here.
//
// v1.0.101 (28 Oct 2026, Code-Built Site S2 fix) — NAV LINKS FROM THE PAGE'S OWN COLLECTION.
//   Jeff's /site check: Archives went to /archives/wyckoff and Directory to
//   /find/wyckoff-living-now. Both wrong. Each public page's address is its
//   own collection's item slug (Jeff, 28 Oct): /archives/<ARCHIVES item slug>,
//   /find/<DIRECTORIES item slug>. TITLES and TITLES-ADMIN slugs are not page
//   addresses. (My S2 test data had the two title slugs swapped, which hid it.)
//   New nav token {page:<collection slug>}: the collection whose slug is that
//   word (its URL folder: archives, find, titles ...) and the item in it that
//   belongs to this title; the link is /<slug>/<item slug>. Found two ways:
//     1 · a Reference field on TITLES or TITLES-ADMIN pointing into it;
//     2 · an item in it with a Reference to this TITLES or TITLES-ADMIN item
//         (needs the token to list the site's collections).
//   Nothing found: the nav item is left out and problems[] says why.
//   No collection IDs or field slugs typed; all read from Webflow.
//   IX_KV site-nav lines become  Archives | {page:archives}  and
//   Directory | {page:find}. Cache key renamed site101:.
//
// ix-issue-data-v1.0.100.js
// v1.0.100 (28 Oct 2026, Code-Built Site S2) — GET /site, POST /form,
//   and Archives leaves the current issue's articles out.
//   1 · GET /site?title=<page slug>. PUBLIC, read-only, cached for
//       cacheSeconds per title (key site100:). Everything the site shell
//       draws, so no Webflow page carries title data:
//         title     { name, slug, adminSlug, description, logo }
//                   description = the TITLES field named "Footer
//                   Description" (found by display name); logo = TITLES
//                   logo-on-main, else title-logo-url.
//         design    the TITLES design values (JOIN.titleDesign): seven
//                   colours as #RRGGBB, three font family names,
//                   signoffRole.
//         publisher { name, slug, person, photo, phone, email } from
//                   PUBLISHERS (name, slug, contact-name, business-phone,
//                   business-email) and TITLES-ADMIN
//                   publisher-headshot-ulc-link.
//         current   { url, no, date } of TITLES current-newsletter, or null.
//         nav[]     { label, href } or { label, action: contact|signin },
//                   from the title's TITLES site-nav lines when filled,
//                   else the platform default in IX_KV key "site-nav".
//                   One item per line: "Label | target". A target is
//                   contact, signin, or a link that may hold {current}
//                   {title} {admin} {publisher}. An item whose link has an
//                   empty value is left out and named in problems.
//         form      { siteKey } the Turnstile site key (TURNSTILE_SITE_KEY).
//         problems[] every required value that is missing, in words. The
//                   shell logs them; nothing is filled in silently.
//       The title is found the way /archives finds it: TITLES slug, name
//       written as a slug, or TITLES-ADMIN slug.
//   2 · POST /form (Contact only in S2). Body is JSON sent as text/plain.
//       Turned away before anything else: a filled honeypot (website), a
//       form sent less than 3 seconds after it opened, a failed Turnstile
//       check (TURNSTILE_SECRET), more than 5 sends an hour from one email
//       address (counted in IX_KV, form-rate:<hash>, one hour). Then the
//       Worker emails the title's publisher (PUBLISHERS business-email)
//       through Resend (RESEND_API_KEY), from "<publisher name>"
//       <publisher slug>@MAIL_FROM_DOMAIN, reply-to the reader. ok:true
//       only when Resend answers with a message id.
//       Replaces Make Scenario 903 (junked 27 Oct).
//   3 · /archives: articles[] leaves out every article whose edition
//       belongs to the current issue (ruled 27 Oct). Cache key archives100:.
//   NEW WORKER SETTINGS: TURNSTILE_SECRET (secret), RESEND_API_KEY (secret),
//   TURNSTILE_SITE_KEY (text), MAIL_FROM_DOMAIN (text). IX_KV key site-nav.
//   HARDCODING (provisional): HC-P-CB-5 SITE_FIELDS, HC-P-CB-6 FORM limits,
//   HC-P-CB-7 the Contact email's words, HC-P-CB-8 the KV key names.
// ── v1.0.99 ──
// ix-issue-data-v1.0.99.js
// v1.0.99 (27 Oct 2026) — /archives reads the issue number from the
//   NEWSLETTER issue-no field only, the same field the issue page uses.
//   It no longer reads PUBLICATION PLAN issue-number.
//   The archive cache key is renamed (archives99:) so every data centre
//   drops the answer cached before v1.0.98.
// ── v1.0.98 ──
// ix-issue-data-v1.0.98.js
// v1.0.98 (27 Oct 2026) — Archives cards for legacy issues; one current issue.
//   WHY. Staging showed cards with no headlines (issues built before the
//   new system have no NL-BLOCKS rows) and No. 122 missing (a stale
//   current-issue switch left on one of its editions).
//   1 · Headlines: when none of an issue's editions has NL-BLOCKS
//       articles, the card takes the published articles that point at
//       one of its editions (associated-newsletter or latest-newsletter)
//       or at one of its plans (publication-plan), the same sources the
//       backfill uses (HC-P-PK51-1). Articles without a franchise first,
//       then franchise columns, as the old Webflow card ordered them.
//   2 · Current issue is one issue: the one TITLES current-newsletter
//       points at; only when that is empty, the newest issue with the
//       current-issue switch on. Older switches left on are ignored.
// ── v1.0.97 ──
// ix-issue-data-v1.0.97.js
// v1.0.97 (27 Oct 2026) — Archives shows only issues readers have had.
//   Ruled 27 Oct (Jeff): an issue appears on Archives only after its
//   publish date, and never while it is the current issue.
//   1 · issues[]: edition A's day (publish-date + 5 hours, the 108 rule,
//       HC-P-PF2-5) must be on or before today on 108's clock. An issue
//       is current, and left out, when any of its editions has the
//       current-issue switch on (NEWSLETTER latest-newsletter, which 108
//       sets) or is the edition the title's TITLES current-newsletter
//       points at.
//   2 · articles[]: an article's edition is its latest-newsletter; when
//       that is empty (108 has not written it yet) its own
//       associated-newsletter. The edition must be this title's and its
//       day must have passed, as above. Current-issue articles stay.
//   HARDCODING: HC-P-AR1-7 the two current-issue slugs
//   (JOIN.pageFrame.current on NEWSLETTER, JOIN.titleSite.current on
//   TITLES).
// ── v1.0.96 ──
// ix-issue-data-v1.0.96.js
// v1.0.96 (27 Oct 2026) — /archives finds the title from the Archives
//   page's own slug, so the page needs no data line change. title= matches
//   a TITLES item by its slug, by its name written as a slug ("Wyckoff
//   Living NOW" -> wyckoff-living-now, the Archives page slug), or by its
//   TITLES-ADMIN item's slug. More than one match is an error, not a guess.
// ── v1.0.95 ──
// ix-issue-data-v1.0.95.js
// v1.0.95 (27 Oct 2026, Page Frame · article page in code) — GET /article.
//   PUBLIC, like /archives: no key, read-only, published items only,
//   cached for cacheSeconds per article. The article page script asks it
//   for everything the Webflow template cannot reach one reference away.
//   IN.  slug = the ARTICLES item's slug (the page's last path part).
//   OUT. { ok, latest, franchise, sponsor, more[], version }
//     latest     the newest edition the article ran in (latest-newsletter):
//                { no, date, url }; date is that edition's own date. null
//                when latest-newsletter is empty (the page keeps Webflow's
//                own issue line).
//     franchise  from the article's SECTIONS row: { name, format, art, url }
//                format "TS" | "FA" | "" read from PRODUCT LIBRARY
//                article-format (Themed Spotlight / Feature Article /
//                General, HC-P-PF2-1), else the SECTIONS block type's first
//                word; art = SECTIONS section-art, else PRODUCT LIBRARY
//                ulc-section-image-link (as 206 reads it); url = the
//                franchise page, /product-library/<PRODUCT LIBRARY slug>.
//                null when the article has no SECTIONS row.
//     sponsor    the sponsor set on the block that carried the article in
//                its newest edition (NL-BLOCKS asset-ad-sponsor, a
//                CUSTOMERS row): { name, ad, link } where ad is that
//                customer's first published ADS banner, else the customer's
//                default-paid-ad-ulc-link. null when no sponsor.
//                Replaces the Articles template's nine-slug sponsor map.
//     more[]     up to three other articles of the same SECTIONS row whose
//                newest edition is this title's, newest first:
//                { name, url, image, no, date }.
//   HARDCODING: HC-P-AR2-1 the franchise page path /product-library/
//   (IX_CONFIG.sitePaths.franchise overrides). HC-P-AR2-2 three in More.
// ── v1.0.94 ──
// ix-issue-data-v1.0.94.js
// v1.0.94 (27 Oct 2026, Page Frame · Archives in code) — GET /archives.
//   Ruled 27 Oct (Jeff): the Archives page is built in code, not in the
//   Designer. Webflow keeps the URL, the nav, Site Chrome and the footer;
//   the page script asks this route for the title's archive and draws it.
//   PUBLIC, like /splash: no key, read-only, published (live) items only,
//   cached for cacheSeconds per title.
//   IN.  title = the TITLES item's slug (or id), from the page's data line.
//   OUT. { ok, title:{name}, issues[], articles[], version }
//     issues[]   one card per issue: edition A only (editions grouped by
//                title-admin + issue number, A = first plan name, as the
//                page-frame writer groups them, HC-P-PF2-3). An A with
//                exclude-from-archive on is left out; that switch is read
//                here and nowhere else (the 27 Oct ruling: Archives
//                filters on it, the span and link writer never reads it).
//                { no, date, span, url, image, lead, more[] } where date is
//                the span text, or A's own date when the span is empty;
//                lead and more are A's articles in block order:
//                { name, url, franchise }. Newest first.
//     articles[] every published article whose latest-newsletter is one of
//                this title's published newsletters, newest edition first:
//                { name, url, image, franchise, no, date }.
//   Franchise label: the article's SECTIONS row name; else the name of the
//   PRODUCT LIBRARY row its reference field points at; else none.
//   HARDCODING: HC-P-AR1-1 the two page paths, /nl/ and
//   /articles-blog-posts/, read from IX_CONFIG.sitePaths when set
//   ({ newsletter, article }), these as the default. HC-P-AR1-2 the card
//   shows at most six articles (lead + five).
// ── v1.0.93 ──
// ix-issue-data-v1.0.93.js
// v1.0.93 (27 Oct 2026, Page Frame) — Scenario 108 is the trigger.
//   Ruled 27 Oct (Jeff): no separate daily scenario. 108 already promotes
//   the next edition the day before it sends; it now also asks for the
//   page-frame writes, with asOf = the promoted edition's date.
//   WHAT. /page-frame-backfill accepts asOf=YYYY-MM-DD. An edition counts
//   when its day is on or before asOf; without asOf, on or before today.
//   An edition's day is its publish-date plus 5 hours, read the way 108
//   reads it (formatDate(addHours(publish-date; 5); "YYYY-MM-DD")), so
//   the edition 108 promotes always counts in the same run.
//   HARDCODING: HC-P-PF2-5 the +5 hour day rule, copied from 108 module 22.
// ── v1.0.92 ──
// v1.0.92 (27 Oct 2026, Page Frame) — production rules; one daily writer.
//   Ruled 27 Oct (Jeff): design for production, not tests. Exclude from
//   Archive is Jeff's switch for hiding B and C on the Archives page and
//   nothing else; this Worker no longer reads it. An edition counts once
//   its date has passed, not when it compiles, so an article never points
//   at an edition nobody has received yet.
//   WHAT.
//   1 · /assemble no longer returns pageFrame. The two PF routes in 206
//       v1.47 find nothing to send; re-import 206 v1.46 to remove them.
//   2 · /page-frame-backfill is the one writer, run daily by the
//       PF Backfill scenario. An edition counts when it is not archived,
//       its publish-date has passed, and it has compiled HTML or is
//       published.
//   3 · Both versions of each item are written. The report reads the
//       draft (staged) and published (live) versions and answers a call
//       for each that differs: PATCH /items for the draft, PATCH
//       /items/live for the published version. Nothing is published, so
//       an unpublished edit someone has in progress is never pushed live.
//       batches [{ kind, version: 'draft'|'live', path, body, count }]
//   HARDCODING: HC-P-PF2-4 (the exclude slug) is retired.
// ── v1.0.91 ──
// v1.0.91 (27 Oct 2026, Page Frame) — older issues count.
//   WHY. The first backfill report counted 2 of 38 newsletters: issues
//   compiled before 206 v1.45 hold no web-render-html or email-render-html,
//   so WLN-101 to WLN-124A would have left Archives and the six 902A
//   articles would have been cleared instead of sent home.
//   WHAT. An edition counts when it is not archived, not excluded, and
//   EITHER has compiled HTML OR is published with a publish-date that has
//   passed. The date test keeps an edition created early (future date,
//   not compiled) out, which was the reason for the compiled test. Same
//   rule in pageFrame (/assemble) and /page-frame-backfill.
// ── v1.0.90 ──
// v1.0.90 (27 Oct 2026, Page Frame) — test issues never count; backfill.
//   WHY. The first live compile (WLN-902A, a test issue dated 22 Nov)
//   pointed six real articles at it as their newest edition. Test issues
//   carry Exclude from Archive (exclude-from-archive), so that switch now
//   decides: an excluded edition is never a date-run edition and never
//   an article's newest edition.
//   WHAT.
//   1 · pageFrame (on /assemble): compiling an excluded edition writes
//       nothing. Excluded or archived sibling editions do not count. An
//       article whose latest-newsletter points at an excluded, archived,
//       missing or not-yet-compiled edition is moved to this one.
//   2 · GET /page-frame-backfill  Header X-IX-Key. Writes nothing.
//       Recomputes both fields for every issue and article from scratch
//       and answers the PATCH bodies to send, 100 items per batch:
//         batches [{ kind: 'span'|'articles', path, body, count }]
//         report { newsletters, counted, spansToWrite, articlesToWrite,
//                  cleared, skippedDrafts, hiddenFromArchives[] }
//       An edition counts when it is not archived, not excluded, and has
//       compiled HTML (web or email). Editions are grouped by title +
//       issue-number through their plan; a newsletter with no plan or no
//       issue-number is its own group, so older issues keep a card.
//       An article's candidates are the editions whose plan holds an
//       NL-BLOCKS row for it, plus its own associated-newsletter and
//       publication-plan (older issues never wrote NL-BLOCKS rows, the
//       rule in HC-P-PK51-1). Newest by publish-date, ties to the later
//       name. No candidate clears the field.
//       hiddenFromArchives names the published, not-excluded newsletters
//       that would get no date run: what the Archives filter would hide.
//   HARDCODING: HC-P-PF2-4 the exclude-from-archive slug (JOIN.pageFrame).
// ── v1.0.89 ──
// v1.0.89 (27 Oct 2026, Page Frame) — issue date span and latest edition.
//   WHY. Archives shows only edition A, and its card names the whole run:
//   "No. 123 • October 1 – 15, 2026" (Jeff, 27 Oct). An article that ran
//   in several editions links back to the newest one (123C), not the
//   issue it was made for. Only editions that have compiled count: an
//   edition created early may still move or be dropped (ruled 27 Oct).
//   WHAT. /assemble gains pageFrame:
//     spanNlId, spanText   edition A's NEWSLETTER and its date run, from
//                          the publish-date of every compiled edition of
//                          this issue (same title + issue-number, the
//                          rule in HC-P-S12-2). This compile counts as
//                          compiled. Edition A is the issue's plan whose
//                          name sorts first. Left empty while A itself
//                          has not compiled, so Archives never shows a
//                          card whose page does not exist.
//     spanBody, spanPath   the PATCH 206 sends to Webflow's live-items
//                          endpoint; '' when A already holds that text.
//     articlesBody, articlesPath   latest-newsletter for each article in
//                          this issue whose newest edition is now this
//                          one. An article keeps its current value when
//                          that edition is newer (later publish-date, ties
//                          broken by the later name), so the order
//                          editions compile in does not matter. Only
//                          published articles are written (the live
//                          endpoint refuses drafts); the rest are counted
//                          in skippedDrafts.
//     counts { editions, compiled, articles, toWrite, skippedDrafts }
//   Nothing here can stop a compile: a failure is a meta warning and an
//   empty pageFrame.
//   HARDCODING: HC-P-PF2-2 the two field slugs (JOIN.pageFrame);
//   HC-P-PF2-3 edition A = first plan name of the issue, sorted.
// v1.0.88 (27 Oct 2026, Title Design S1) — the real TITLES slugs.
//   WHY. v1.0.87 read Main, Accent and Highlight from the slugs main,
//   accent and highlight. On TITLES those three fields are Primary Color
//   Swatch (slug primary-color), Secondary Color Swatch (secondary-color)
//   and Highlight Color (highlight-color-2), all Plain text (Jeff, 27 Oct).
//   Every compile would have stopped with "… is empty".
//   WHAT. JOIN.titleDesign main/accent/highlight read those slugs. /splash
//   accepts a colour in any CSS form (WLN's Primary Color Swatch holds an
//   hsla() value) through toHex(), the same function as render Worker
//   v1.22.1. Nothing else changed.
//   HARDCODING: HC-P-TD1-2 holds the corrected slugs.
// ============================================================
//
// ix-issue-data-v1.0.87.js
// v1.0.87 (26 Oct 2026, Title Design S1) — a title's look comes from TITLES.
//   WHY. Runbook 00b / Priority Work row 65: every title design value lives
//   on the TITLES record (title fields review v0.1, every row accepted).
//   WHAT.
//   1 · Compile: context.title carries the twelve design values typed on the
//       title's TITLES item (context.titleSite), read through JOIN.titleDesign:
//         main accent highlight paper text accent2 footer
//         fontDisplay fontBody fontUi logoOnMain signoffRole
//       Read only, passed as typed. The render Worker (v1.22.0) checks them,
//       stops the render naming any empty field, and mixes every other shade.
//       This Worker holds no design rule. Both bodies (email, web) get it.
//   2 · /splash: the splash colours start from the same TITLES values. The
//       title's colour fields set ink, accent, highlight, paper, text,
//       accent-2 and end-bg before the token chain resolves, and
//       mix(a, b, p) recipes resolve as the render Worker resolves them
//       (ix/email-tokens-v19). The legacy logo route finds the title's
//       TITLES item through its titles-admin reference. A title whose
//       TITLES colours are empty keeps today's behaviour (the files alone).
//   HARDCODING (provisional): HC-P-TD1-2 JOIN.titleDesign (the twelve TITLES
//   slugs) and SPLASH_TITLE_TOKENS (which of them /splash uses), the same
//   map as the render Worker's TITLE_MAP (HC-P-TD1-1).
// ============================================================
//
// ix-issue-data-v1.0.86.js
// v1.0.86 (26 Oct 2026, House Ads S1) — the DESIGNS switch is 'house-ad-2'.
//   WHY. v1.0.85's house.why showed Webflow gave the new "House Ad" switch
//   the slug house-ad-2 (a field once named house-ad existed, so Webflow
//   added -2; slugs cannot be changed after creation). JOIN.design.house now
//   reads house-ad-2. house.why stays: read only, and it explains an empty
//   answer for the next title too.
//   HARDCODING: HC-W-ID84-1 now holds 'house-ad-2'.
// ============================================================
//
// ix-issue-data-v1.0.85.js
// v1.0.85 (26 Oct 2026, House Ads S1) — /catalog says why house ads came back empty.
//   WHY. On WLN, v1.0.84's /catalog answered designField false and kinds []
//   although DESIGNS shows a "House Ad" switch set Yes on the three HA
//   designs. Rather than guess, /catalog now reports what it read.
//   WHAT. house.why = { designSlugWanted, designSwitches (every Switch on
//   DESIGNS, name and slug), designsMarked (live designs with the switch on),
//   adKindField (whether ADS has house-kind, and its option labels),
//   splashKindId, ads: { total, live, forTitle, liveForTitleWithKind,
//   splashForTitle }, sampleForTitle (up to 5 of this title's house records:
//   name, kind, draft, archived), houseNamedAds (up to 8 ADS records with
//   "house" in the name, any title: titles count, kind set, draft, archived) }.
//   Read only; nothing else changes.
// ============================================================
//
// ix-issue-data-v1.0.84.js
// v1.0.84 (26 Oct 2026, House Ads S1) — house ads as one tile per kind.
//   WHY. Mockup v0.3 (Jeff): every new plan starts with one house-ad tile per
//   House Kind the title has (Subscribe, Advertise, Bookmark, later Tell a
//   Neighbor), filled with that kind's newest published version. Removing one
//   is a normal choice. Revenue gets a House ads pill with a version picker.
//   An edition clone keeps its house ads as they were (ruled 26 Oct).
//   WHAT.
//   1 · DESIGNS gains a Switch, 'house-ad' (JOIN.design.house). Every design
//       choice now says house: true/false, so a house tile is offered only
//       house designs and a banner tile only banner designs. A house ad is
//       still a BA block holding an ADS record with a House Kind (D146).
//   2 · houseKindsOf(): the title's kinds, read from its live ADS records with
//       a House Kind other than Splash, in the ADS House Kind option order.
//       A kind exists for a title once its first live record exists; nothing
//       lists kinds in code. Each kind's versions are its records, newest
//       first by createdOn; the newest is the default (ruled 26 Oct).
//   3 · /catalog answers house { key, kinds, designField }. key is the
//       catalog entry that holds house ads: the first ad entry with a house
//       design (no key is typed). A Default Layout row may carry houseKind;
//       it resolves to that kind's default version and its row answers
//       houseKind, assetField 'asset-ad' and assetId <ad id>. Every other row
//       answers assetField 'slot-key', assetId 'slot-<position>', exactly
//       what Scenario 126 wrote by hand before v2.12. A second row of one
//       kind, or a kind with no live record, is dropped with a warning.
//   4 · /plan-board answers house { key, kinds, layout }: kinds with each
//       version's words (eyebrow, headline, copy, button text) for the
//       Revenue cards, and layout = the Default Layout's house rows (kind,
//       position, design) for Add back. adPool rows gain createdOn and the
//       house words.
//   5 · Clone: an edition keeps a house ad's asset-ad (paid ads still
//       clear); a full clone no longer marks a house-ad row for
//       acknowledgement (no one is billed).
//   6 · Compile: the typed kind list ['subscribe','bookmark','advertise'] is
//       gone (HC-P-M206-10 retired). Every House Kind option gets its own
//       flag, f_hk + the label in PascalCase (Subscribe -> f_hkSubscribe,
//       Tell a Neighbor -> f_hkTellANeighbor), and f_houseKind is the label as
//       a slug ('tell-a-neighbor'), so the three live kinds read exactly as
//       before.
//   HARDCODING: HC-W-ID84-1 the DESIGNS field slug 'house-ad' (same class as
//   HC-P-DW1-2, field slugs in JOIN).
//   Includes all of v1.0.83.
// ============================================================
//
// ix-issue-data-v1.0.83.js
// v1.0.83 (26 Oct 2026, November Build) — lead photos are never cropped.
//   WHY. Jeff: "we need to NOT cut off photos" — the 16:9 lead crop cut the
//   SOLD band off the bottom of 381 Pinewood's photo (the operator had already
//   cropped it from print, band included).
//   WHAT. photoLead (events and listings) is now the whole photo, scaled to
//   fit inside 1280x960 (Uploadcare preview), never cropped. Web shows it at
//   its own shape, at most 440px tall, on a mat (web-blocks-v70); email shows
//   it at its own shape. Row photos (photoRow, photo) still crop to 3:2.
//   HARDCODING: HC-W-ID83-1 the 1280x960 fit box.
// v1.0.82 (26 Oct 2026, November Build) — a lead item, then rows (Events and On the Market).
//   WHY. Proportions v0.3, option B, approved with 16:9 leads: the first event
//   and the first listing lead with a large photo on top; every other item is
//   a row with a 3:2 photo, the same size in both blocks. Replaces v1.0.81's
//   picture cards (x_pic, photoCard), which made events outweigh listings.
//   And the teaser showed raw <div> and <br>: event descriptions are stored
//   as formatted text.
//   WHAT.
//     Event cards: x_lead (1 on the first event), photoLead (16:9, 1280x720,
//       smart_faces), photoRow (3:2, 432x288, smart_faces), x_rowpic (1 on a
//       non-lead event with a photo), teaserShort now plain text (tags removed,
//       entities decoded, then cut at a word to 150 characters). x_pic and
//       photoCard are gone.
//     Listing cards: x_lead (1 on the first listing) and photoLead (16:9,
//       1280x720, smart). photo (3:2) stays for the rows.
//   Read by web-ev-cards-v7, email-ev-cards-v10, web-re-listing-v4 and
//   email-re-listing-v5. HARDCODING: HC-W-ID82-1 the lead and row crop sizes.
// v1.0.81 (26 Oct 2026, November Build) — events get picture cards.
//   WHY. Proportions review (mockup v0.1, option C, approved): two events read
//   as a footnote beside a full-width story. Ruled: events with pictures;
//   with 2 or 3 events every event with a photo is a picture card; with 4 or
//   more the first two are, the rest stay rows.
//   WHAT. Each event card gains three fields; nothing existing changes:
//     photoCard   the event photo cropped 3:2 (720x480, smart_faces), for the
//                 card's photo (photo stays the 800x800 square n1 uses)
//     teaserShort the description's first paragraph, cut at a word to 150
//                 characters with an ellipsis (email cannot clamp lines)
//     x_pic       1 when this card is a picture card, by the rule above
//   Read by web-ev-cards-v6 and email-ev-cards-v9; older templates ignore them.
//   HARDCODING: HC-W-ID81-1 the 3:2 crop size; HC-W-ID81-2 the 150-character
//   teaser; HC-W-ID81-3 the 2-or-3 / first-two rule.
// v1.0.80 (26 Oct 2026, November Build) — listings link to Zillow by default.
//   A LISTING WITH NO LINK OPENS ITS ZILLOW PAGE. Jeff: a neutral default,
//   so the newsletter never plugs an agent who isn't paying. When Listing
//   Link is empty, the card's link is Zillow's address search,
//   https://www.zillow.com/homes/<address>_rb/, which lands on the home's
//   own page when the address is unique. A filled Listing Link still wins.
//   HARDCODING: HC-W-ID80-1 the Zillow pattern; env RE_LINK_PATTERN
//   overrides it ({address} is replaced, URL-encoded), and RE_LINK_PATTERN
//   set to "none" turns the default off.
//   Nothing else changes from v1.0.79.
// v1.0.79 (26 Oct 2026, November Build) — the "Show phase tag" switch reaches the newsletter.
//   WHY. Jeff ticked Hide phase tag on November's six listings (their photos
//   already carry the print banner: SOLD, UNDER CONTRACT), yet email and web
//   still printed the phase chip above each address. The listing card's flag
//   (phase note, else the Listing Phase label) never read the switch.
//   WHAT. A listing whose hide-phase-tag Switch is on sends flag "" in its RE
//   card, so web-re-listing-v3 and email-re-listing-v4 drop the chip
//   ({{#flag}} sections). A phase note is a typed message, not the phase, so
//   it is dropped too: the switch means "print no tag on this listing".
//   Field slug: hide-phase-tag (Webflow RE, created 25 Oct; inverted so
//   older listings need no backfill).
// v1.0.78 (25 Oct 2026, November Build) — /publish-state.
//   WHY. "Meet The Dooners" was created as a Webflow draft that Webflow
//   refused to publish (sub-title over its 60-character limit). The
//   Allocator showed the row as matched but never went solid, and nothing
//   said why. Jeff ruled a safety net: the Allocator says "Not published".
//   GET /publish-state?type=article|event|re|ad&ids=a,b,c (up to 100 ids)
//   reads each item from Webflow's STAGED endpoint whatever readMode says
//   (the live endpoint cannot see a draft) and answers
//     { ok, type, states: { <id>: 'live' | 'draft' | 'changed' | 'missing' } }
//     live     published, and nothing changed since
//     draft    marked draft, or never published
//     changed  edited more than a minute after its last publish
//     missing  no such item
//   Origin-gated like /media. Never cached: it answers "right now".
//
// ix-issue-data-v1.0.77.js
// v1.0.77 (23 Oct 2026) — THE EMAIL TAKES WHAT THE PLAN CLEARLY MEANS
//   (Jeff, Reserved Tiles Build S4 → Compile "What's left" redesign).
//   Jeff: a type with only one design gets it automatically, with no
//   warning; problems should not reach Compile at all. Until now Layout
//   filled these in on screen and wrote them only on Layout's Save, so a
//   plan never saved on Layout reached Compile with untyped or design-less
//   article blocks ("It has no block type", "It has no design").
//   1 · FILL-INS, the same two rules Layout applies, now applied wherever
//       the email is built (/plan-board's compile facts, /preview and
//       /assemble):
//         · TYPE. An article block takes its article's type (the
//           article's Section type, when it is one of IX_CONFIG.layout.
//           articleTypes), whatever the block says or when it says
//           nothing. Layout's follow rule (ipp-layout v1.0.20).
//         · DESIGN. A block whose design is empty, missing or not made for
//           its type takes the one design its type may use for this
//           title, by Add's own rule (withDesigns): the title's
//           design-json types.<TYPE>.defaultDesign, else the single live
//           DESIGNS row with a web template that passes 206's guard.
//           More than one candidate, or designs made for counts: nothing
//           is filled and the block is reported as before.
//       Stored rows are not changed (this Worker never writes). /plan-
//       board keeps slot.blockType, slot.design and slot.designInfo as
//       stored, so Layout still shows the fill-in as its own automatic
//       change and writes it on Save. New: slot.fill { type, design }
//       (null when nothing is filled), each { from, to } with design.name.
//       slot.compile is judged on the filled-in values; a block whose
//       type was filled is no longer left out as an article-type
//       mismatch. /assemble answers filled[] { id, position, type,
//       design } and builds with the filled-in values.
//   2 · THE FIND'S THEME. A Find block's heading is now this issue's own
//       theme: the block's design-json txaKicker, typed on the Picker
//       (ipp-picker v1.57), read before the plan's and the title's
//       txaKicker and the "This Week" default (HC-P-M206-6 kept for old
//       plans). /plan-board: every TXA slot answers theme (the block's
//       txaKicker, else the plan's, else null; the title's and the
//       default do not count as a theme, ruled by Jeff) and themeFrom
//       ('block' | 'plan' | null). Compile lists a missing theme as a job
//       (ipp-publish v2.59); the block still compiles.
//   HARDCODING: HC-W-77-1 the Find block's label "TXA" for the theme read
//   (the same literal compileFactsOf already compares). No other new
//   literals. Includes all of v1.0.76.
// ============================================================
//
// ix-issue-data-v1.0.76.js
// v1.0.76 (23 Oct 2026) — Sectors are optional (Jeff, Reserved Tiles
//   Build S3 test run). SETUP_KEYS, the fields the Send Setup step
//   needs, drops 'sectors': the publish step reads "Setup: N of 4" and is
//   done without sectors. A filled sectors field is still read, shown
//   and sent to the vendor as before (PUB_KEYS unchanged). Pairs with
//   ipp-publish v2.55. Nothing else changes.
// v1.0.75 (22 Oct 2026) — Reserved Tiles, Worker side (Reserved Tiles
//   Build S1 · Allocator places, Picker matches; Reserved-Tiles-Scoping
//   v0.2 §5, build order step 2).
//   1 · NOTES ON SLOTS. NL-BLOCKS gains a Plain text field slot-note
//       (HC-P-RT-1, JOIN.block.note). Every /plan-board slot answers
//       note: the text, or null when empty. blockFields.note names the
//       slug so the Picker, Revenue and Compile write it through 124
//       fill / clear. Read the listDone way: when the field is missing
//       a warning names it and every note is null.
//   2 · HOLDS ON THE BOARD. /plan-board answers holds: [ { kind:'note',
//       slotId, position, tab, text } | { kind:'reserved', slotId,
//       position, tab, printTitle, allocationId } ] in position order.
//       A reserved hold is a tile with a print item and no article
//       (RT-9a). tab is 'revenue' for ad slots, else 'editorial', so
//       Compile can send Fill to the right page (RT-9).
//   3 · COMPILE REFUSES ON HOLDS (RT-9, RT-9a). buildIssue, the step
//       every compile and /issue-check runs first, throws 422 while any
//       note or reserved-without-article tile remains, naming each one:
//       "Note on article slot 6: “…”", "“Print title” has no article yet
//       (article slot 4)". Same class as the Around Town refusal.
//   4 · WRITES REFUSED AT THE SOURCE (/release-check, which 124 asks
//       before every batch). HC-W-75-1: the three sentences.
//       RT-4   fill or create of asset-allocation-id on a locked plan:
//              "<plan> is locked. A print item cannot be placed on it."
//       RT-8   fill or create of slot-note on a locked plan:
//              "<plan> is locked. A note cannot be placed on it."
//       RT-3   clear of asset-allocation-id on a row that holds an
//              article, unless the same batch also clears the article
//              (the Picker's own empty does both): "“<print title>” already
//              has an article matched on <plan>. Empty the tile on the
//              Picker first."
//   5 · THE SHELF ORDER (RT-9b). /plan-board answers shelf: {
//       usedArticleIds: [...] } — every article sitting in an NL-BLOCKS
//       row of any OTHER plan. The Picker lists this title's available
//       articles (ix-asset-list, as today) in three groups: name matches a
//       reserved tile's print title on this plan; not in usedArticleIds
//       (never used in an issue); the rest. Limit, by design: an article
//       that ran only on a legacy 106 issue has no NL-BLOCKS row and so
//       counts as never used.
//   6 · /plans is the "title plans" answer the scoping asked for (§5):
//       it already lists this title's plans with date, open and locked.
//       No new route.
//   Companions: ipp-picker v1.50, ipp-revenue v1.6.5, ipp-publish v2.53,
//   Scenario 124 v2.27 (slot-note fill/clear, move-note), 103B v1.4.2,
//   ta-cadence-board v0.7.18. HC-W-75-1 provisional; HC-P-RT-1 field slug.
// v1.0.74 (21 Oct 2026) — the word ranges have one home (106 Gap Interview
//   S10 · November real issue). WORD_RULES (HC-W-74-1) holds all six ranges
//   the Words tab shows (subject 20–50, preview 40–90, closing 1–105, title
//   1–49, short greeting 1–139, paragraph 550–600, with each one's label and
//   the NEWSLETTER or NL-BLOCKS field it measures). /plan-board answers them
//   as words.ranges = { subject:[min,max], … } plus words.labels, so
//   ipp-words v1.0.8 and ipp-publish v2.52 read them from the board and
//   type nothing. The v1.0.73 check at the nlmeta write (WORD_RANGES) now
//   derives from the same table for the three NEWSLETTER fields, so the
//   write refusal and the pages can never disagree. HC-W-73-1 retired into
//   HC-W-74-1. Nothing else changed.
// v1.0.73 (21 Oct 2026) — /release-check refuses by rule, not by lookup
//   (106 Gap Interview S9 · Legacy writers audit + Words guard).
//   1 · THE WORDS ARE CHECKED AT THE WRITE. Every Scenario 124 op nlmeta
//       batch that carries email-subject, email-preview or closing-note is
//       measured against WORD_RANGES (HC-W-73-1: subject 20–50, preview
//       40–90, closing 1–105 characters, whitespace folded the way the
//       Words tab folds it) and refused with 409 when a value misses:
//       { ok:false, words:[{field, label, length, min, max}], error:
//       "Subject line is 53 characters, needs 20 to 50." }. A blank value
//       counts as 0 and is refused too, so nothing can empty the closing.
//       The check runs before the release lookup and on every issue,
//       released or not, so the Words tab, Send Setup, a Make hand-run and
//       any scenario writing through 124 all meet the same door. The ranges
//       are typed here for now and must agree with ipp-words RANGE
//       (HC-P-WD1-1) and ipp-publish's Send Setup; a single source on
//       /plan-board is a later bump.
//   2 · SKIP LIST. Ops that never write a plan row are passed by rule
//       (SKIP_OPS, HC-W-73-2: article-section, which writes ARTICLES) with
//       200 { ok:true, released:false, skipped:true }, instead of reaching
//       the NL-BLOCKS lookup and falling open on a miss. nlmeta stamps
//       already pass by rule (STAMP_FIELDS, v1.0.71).
//   3 · The fail-open on a batch that names no row this Worker can find
//       (HC-W-70-1) now applies only to the plan ops (reorder, update,
//       create, delete, fill, clear, layout, clone, flag) when every id in
//       the batch misses NL-BLOCKS and no body carries publication-plan;
//       the answer carries warning and resolved:false as before.
// v1.0.72 (21 Oct 2026) — the words are part of the compile's basis (106
//   Gap Interview S8, ruled after the 901A incident: subject, preview and
//   closing changed on a released issue and the header stayed green).
//   /plan-board plan.saved now carries:
//     rowsSig   the v1.0.69 signature over the rows (unchanged meaning)
//     wordsSig  fnv1a over the NEWSLETTER's email-subject, email-preview
//               and closing-note (the greeting's three parts already move
//               the rows signature through the GR row's stamp)
//     sig       fnv1a(rowsSig + '|' + wordsSig): the stale test's basis.
//               ipp-publish v2.50 stores it as compile.basisSig and keeps
//               rowsSig as compile.basisRowsSig, so the header can say
//               whether the blocks or the words moved.
//   A changed subject, preview or closing after a compile therefore turns
//   the compile stale wherever the change came from (the Words tab, a Make
//   scenario, the Webflow editor); sends, sectors and send time still do
//   not (S6 ruling 2 narrowed to those). Ships with ipp-publish v2.50.
// v1.0.71 (21 Oct 2026) — the release lock covers the newsletter's words
//   and send settings (106 Gap Interview S8, found on 901A: the subject,
//   preview and closing changed on a released issue). Scenario 124's op
//   nlmeta writes the NEWSLETTER, and v1.0.70 let every nlmeta batch pass
//   because the IPP's own stamps travel on it. Now /release-check reads
//   an nlmeta batch's fields: a batch that writes ONLY stamp fields
//   (publish-step-state, publishing-status, final-send-authorized-at,
//   STAMP_FIELDS, HC-W-71-1) still passes, so release, Unlock and the
//   vendor ticks keep working on a released issue; a batch carrying any
//   other field (subject, preview, closing, sends, sectors, send time,
//   splash and the rest) is checked against the NEWSLETTER it names and
//   gets the 409 while the issue is released. The fail-open answer for an
//   unresolvable batch (HC-W-70-1) now applies only to batches that name
//   no row at all; an nlmeta batch always names its NEWSLETTER.
// v1.0.70 (21 Oct 2026) — /release-check learns to find the plan from a
//   Scenario 124 batch (106 Gap Interview S8). Nobody who calls 124 names
//   the plan it writes: the IPP tabs, 126 and 103B send op, batchId and a
//   batch of NL-BLOCKS row ids with their new values. So 124 cannot ask
//   "is this issue released?" with a plan id. Now it POSTs the batch:
//     POST /release-check   { op, batch }   (batch = {ops:[{id, body}]},
//                            as an object or as the JSON string 124 holds)
//   The Worker reads the first row id in the batch, looks that block up
//   (NL-BLOCKS, fresh) and takes its publication-plan; for a create or a
//   clone, where no row exists yet, it reads publication-plan out of the
//   first op's body. op "splash" names a NEWSLETTER id directly. It then
//   answers exactly as the GET form: 200 { ok:true, released:false } or
//   409 { ok:false, released:true, error: RELEASE_MSG }. When the batch
//   names nothing it can resolve (no id, no plan in the body, a row that
//   is gone) it answers 200 with resolved:false and a warning, so a
//   write never dies on a lookup miss — logged as HC-W-70-1 (fail open on
//   an unresolvable batch). POST is accepted on /release-check only; every
//   other route stays GET. The GET form (planId / nlId) is unchanged, and
//   Scenario 122 keeps using it (its webhook carries pubplanId).
// v1.0.69 (20 Oct 2026) — the release lock and the stale test (106 Gap
//   Interview S6 rulings 1, 2, 8; built in S7).
//   1 · /plan-board answers plan.saved = { at, rows, sig, what } — the
//       newest NL-BLOCKS row stamp for this plan (lastUpdated, else
//       createdOn), the row count, and sig = fnv1a over every row's
//       id + stamp, so an added, removed or edited row all change it.
//       The page stores sig and at on publish-step-state.compile
//       (basisSig, basisAt) and calls the compile stale when sig differs.
//       Rows only: the PLAN record and the NEWSLETTER (Send Setup) do not
//       move it (ruling 2). "what" is always 'blocks' today; the Worker
//       cannot tell which tab saved a row (Picker, Revenue and Layout all
//       write NL-BLOCKS through Scenario 124), so the stamp sentence
//       reads "plan saved", not "Layout saved".
//   2 · /plan-board publish.stamps = { check, compile, release } parsed
//       from the newsletter's publish-step-state, and publish.release =
//       { released, at, compileAt, nlId }. Shapes per S6 ruling 1:
//       check{fixes,at} compile{at,basisAt,basisSig,kb,links}
//       release{at,compileAt}. Bad JSON answers empty stamps and a warning.
//   3 · GET /release-check?planId=  (or ?nlId= / ?contextNlId=), key
//       locked like /clone-rows, read fresh. Answers 200
//       { ok:true, released:false, planId, nlId } or 409
//       { ok:false, released:true, at, error:"This issue is released.
//       Unlock it in the IPP first." }. This Worker writes nothing to
//       Webflow itself (every plan write is a Make scenario: 124 blocks
//       and nlmeta, 122 greeting, 126 hydrate and clone), so the lock
//       holds only when those scenarios call /release-check first and
//       stop on 409. Scenario 124 covers 126 and 103B's link route (they
//       write through it); 122 needs its own call.
//   4 · /clone-rows refuses with the same 409 when newNlId names a
//       released NEWSLETTER (clone into). Clone from a released issue is
//       allowed and unchanged; the copy's publish-step-state is written
//       by Scenario 126 when it creates the NEWSLETTER, not here, so 126
//       must leave that field empty on the copy.
//   5 · /plans: the Issues tab's confirm step is done when either the
//       legacy final-send-authorized-at or publish-step-state.release.at
//       is set, so a release recorded the new way shows on the pill.
//   HARDCODING: the 409 message text RELEASE_MSG (HC-W-69-1); the query
//   names planId / nlId / contextNlId (HC-W-69-2).
//
// v1.0.68 (20 Oct 2026) — the Words tab's basis (106 Gap Interview S4).
//   The greeting's stale rule was a timestamp (any block row saved after
//   the GR row). Jeff ruled it a content rule: the words depend on which
//   articles are in the issue and in what order, their content, the
//   events and The Find; never display ads, real estate or block designs.
//   1 · NL-BLOCKS greeting-basis (Plain text, GR row only) stores the
//       issue as it stood when the words were saved or kept: a JSON
//       string {v, a:[[id,hash,name,pos]], e:[[id,hash,name]],
//       f:[[id,hash,title]]} (BASIS_V = 1). Written by Scenario 122
//       block-save gr (grBasis), never by this Worker.
//   2 · Every /plan-board answers, on the GR slot, greeting.basis =
//       { hasField, stored, now, changes:[{kind, what, name, from, to}],
//       stale }. "now" is the same string computed from the records the
//       board just read; "changes" is the plain-English diff the Words
//       tab shows (moved 6 → 3, body edited, event added, Find changed).
//       stale is true only when a stored basis exists and differs.
//   3 · /greeting-context answers the same basis object, plus each
//       article's position so the prompt can favor positions 4 to 6.
//   HARDCODING: greeting-basis is a JOIN.block slug (HC-W-68-1); the hash
//   covers ARTICLES name, sub-title, banner-statement, post-summary,
//   post-body, EVENTS name, event-date-time, event-location, venue-room,
//   event-description, ADS short-title, short-text, all read by slug
//   (HC-W-68-2); names in the basis are cut at BASIS_NAME_MAX = 48
//   characters (HC-W-68-3).
//
// v1.0.67 (20 Oct 2026) — the Greeting tab (106 Gap Interview S4).
//   1 · NL-BLOCKS greeting-done (Switch) is read on the GR row:
//       slots[].greetingDone true / false, null when NL-BLOCKS has no
//       such field (a warning says so). blockFields gains greetingDone
//       (the slug) so ipp-greeting can write it through Scenario 124's
//       flag op, exactly as the Picker writes list-done. The PATCH moves
//       the GR row's updatedAt, which is the "done at" time; the stale
//       rule (v1.0.66 slots[].updatedAt) is unchanged.
//   2 · GET /greeting-context?planId=... (browser, allowedOrigins, like
//       /plan-board) answers the issue digest the greeting is written
//       from: articles (title, sub-title, full post-summary, post-body as
//       plain text cut at GC.bodyMax), events (name, when, venue, full
//       description), finds (TXA — The Find: short-title, short-text,
//       topic only), in page order. No real estate, no display ads.
//   HARDCODING: GC.bodyMax = 1500 (HC-W-67-1); the Find is the block
//   whose label is TXA (HC-W-67-2); ARTICLES post-body, sub-title,
//   banner-statement and EVENTS event-description are read by slug
//   (HC-W-67-3). greeting-done is a JOIN.block slug (HC-W-67-4).
//
// v1.0.66 (19 Oct 2026, 106 Gap Interview S3): every /plan-board slot
//   answers updatedAt (the NL-BLOCKS row's lastUpdated, else createdOn,
//   ISO). ipp-publish v2.26 reads it for the greeting's stale rule: the
//   greeting is written on the Compile page, from the finished content,
//   and a block saved after the greeting row means the greeting is older
//   than the issue. Nothing else changes. HARDCODING: none new.
//
// (v1.0.65 header follows)
// v1.0.65 (19 Oct 2026, 106 Gap Interview S3): /plans answers each plan's
//   sendAt (the newsletter's send time, JOIN.publish.sendAt), null when
//   there is no newsletter or no time. The Pub Plans tab (issues-tab
//   v1.0.43) shows it under the publication date. Jeff's ruling: two
//   dates, the masthead/publication date on the plan and the send time
//   on the edition's newsletter; both are shown.
//
// (v1.0.64 header follows)
// ix-issue-data-v1.0.64.js
// v1.0.64 (19 Oct 2026, 106 Gap Interview S3 · fixes, step 8) — THREE
//   ITEMS QUEUED THROUGH S3.
//   D15 · /plan-board designChoices now carries every block type the
//         catalog can add (every IX_CONFIG.catalog entry with blocks and an
//         add label), not only the types already in the plan plus
//         layout.articleTypes. ipp-layout v1.0.35+ draws "Not in this
//         issue" from designChoices against the plan's types, so with the
//         old key set the card could never list a type the plan lacked
//         (WLN-901A: RE and The Find absent, card absent). /catalog already
//         used the full set; /plan-board now matches it. A type with no
//         live design answers an empty pool, as before.
//   R13 · A story in a sponsored section may not sit in an Around Town
//         group (S3 ruling 13, hard rule). buildIssue walks the plan's
//         blocks in position order; inside a group (an opener kind per
//         IX_CONFIG.catalog opener:true, through the block whose end-group
//         is set) an article block whose section has a sponsor this issue
//         stops the build with 422 and the same sentence ipp-layout prints.
//         /issue-check answers it as wouldStop; /issue-data stops 206.
//         HC-P-GI3-1: the sentence words (platform copy).
//   C   · /plan-board answers customers[]: the title's own customers, for
//         the Sponsors shelf (a sponsor is a customer, not an ad, ruled
//         9 Oct). A customer is the title's when CUSTOMERS associated-titles
//         names this plan's TITLES-ADMIN (JOIN.customer.titles). Legacy
//         customers may have that field empty, so a customer whose live ADS
//         item names this title is included too, marked source:'ads'.
//         Shape: [{ id, name, source:'titles'|'ads', hasBanner }], by name.
//         ipp-revenue v1.7 builds the shelf from it (queued).
//   Includes all of v1.0.63. Nothing else changed.
//
// ix-issue-data-v1.0.63.js
// v1.0.63 (18 Oct 2026, 106 Gap Interview S3 · fixes, step 5) — TWO
//   RULINGS FROM THE S2 CLOSURE, ONE LINE EACH.
//   D14 · A section sponsor shows. Revenue's Sponsors tab (ipp-revenue
//         v1.5) writes NL-BLOCKS asset-ad-sponsor; the FA and TS templates
//         print "Sponsored by" and the sponsor's banner only when the
//         block's x_sponsored is 1, and that read only the block's
//         show-as-sponsored switch (the legacy 206 gate, slug corrected
//         in v1.0.x F-2), which nothing on the IPP sets. So a sponsor
//         placed on Revenue never printed (901A: Top Level Soccer on the
//         Sports Corner). x_sponsored is now 1 when the switch is on OR
//         asset-ad-sponsor names a customer. x_hasSponsor is unchanged.
//         The switch stays readable for legacy rows; nothing else gates
//         on it. Not covered: a sponsored story inside an Around Town
//         opener (web-at-opener / email-at-opener have no sponsor line);
//         ruling pending.
//   R1  · The Greeting Title is required (closure S2 ruling 1, supersedes
//         S1 ruling 2). A Greeting slot is filled only when title,
//         paragraph and short greeting all hold words. Matches ipp-publish
//         v2.21's tile (3 of 3 parts).
//   Includes all of v1.0.62. Nothing else changed.
//
// ix-issue-data-v1.0.62.js
// v1.0.62 (18 Oct 2026, 106 Gap Interview S3 · fixes, step 1) — FIVE
//   DEFECTS FROM THE WLN-901A SHADOW COMPILE (closure S2, D1 D3 D5 D6 D13).
//   D1 · counts.blocksInPlan no longer counts blocks in a notInEmail lane
//       (LW, SB). 206 said "22 of 23 blocks, 1 left out" while the
//       preflight said 22 of 22. The skipped entry keeps its line and
//       carries kind:'not-email', so ipp-publish v2.21 can name it.
//   D3 · NEWSLETTER publish-date is a calendar date (Webflow stores it at
//       midnight UTC). It is now formatted as the date written, with no
//       time-zone shift (fmtCalDate): publishDate, publishDateShort,
//       issueDateNumeric, publishYear and the OG title. 901A read
//       "October 17" for an 18 Oct issue. send-time stays an instant in
//       the title's zone (fmtDate, unchanged).
//   D5 · Event teasers and listing descriptions come from Webflow rich
//       text, which carries <!--block--> comments. Comments are stripped
//       before the text is sent (noComments); firstWords strips them too.
//       (The stray ">" on 901A's event is believed to come from this;
//       confirm against the compiled email.)
//   D6 · Rulings 18 Oct (Jeff): the Greeting Title is required and prints
//       in the masthead of email and web. ctx.issueTitle now reads the
//       Greeting block's title (block-greeting-title); the legacy
//       NEWSLETTER newsletter-greeting-title only when the block has none.
//       The greeting card opens with the TITLES-ADMIN greeting-salutation
//       in every issue, no conditions: new f_greetingSalutation on the
//       GR block; f_greetingTitle is the block's title alone (the
//       salutation fallback is gone). email-gr-publisher v4 and
//       web-gr-publisher v2 print f_greetingSalutation; email-shell v16
//       and the web shell print issueTitle in the masthead.
//   D13 · The email <title> was empty (122B's read "WLN-122B"). New
//       ctx.emailTitle = NEWSLETTER email-subject, for the shell's <title>
//       only. The 17 Oct rule that subject and preview appear nowhere in
//       the body stands; <title> is the document's name, not body copy.
//   /health says 1.0.62. Nothing else changes.
//   HARDCODING: none new. greeting-salutation (TITLES-ADMIN) and
//   email-subject (NEWSLETTER) are fields this Worker already reads
//   (HC-P-S7-8 class).
// ============================================================
// ix-issue-data-v1.0.61.js
// v1.0.61 (17 Oct 2026, 106 Gap Interview S1 · step 1) — THE ENVELOPE
//   STAYS OUT OF THE HTML; THE GREETING BLOCK OUTRANKS THE LEGACY FIELDS.
//   Rulings 17 Oct (Jeff): (1) Subject and preview are envelope fields.
//   They live on NEWSLETTER (Send Setup), go to the vendor and the mail
//   client, and appear nowhere in the email or web HTML. previewText is
//   now empty (the hidden preview block leaves email-shell v15); the
//   old chain email-preview → super-short-greeting → entry paragraph is
//   gone. (2) The preview is the web page's envelope too: og.ogDescription
//   = email-preview, and JOIN.publish.ogDescription = og-description, a
//   new NEWSLETTER plain-text field bound to the nl page's Open Graph
//   description. 206 v1.46 writes it; the compile-compare shows a third
//   OG row. (3) The Greeting block fills the greeting: short greeting in
//   the email, paragraph on the web page. f_greetingBody and
//   f_greetingSupershort read the block first and the legacy NEWSLETTER
//   fields only when the block is empty (v1.0.60 preferred legacy).
//   (4) Paragraph and short greeting are both required; the Greeting
//   readiness rule no longer passes on the title alone. Which half is
//   missing is named by ipp-publish v2.19 from slots[].greeting.
//   Eight lines changed, each marked v1.0.61. Nothing else moved.
//
// v1.0.60 (16 Oct 2026, IPP Build S20 · step 2) — THE PUBLISHING STATUS
//   OUTRANKS THE TICKS; COMPILE CARRIES THE "THINGS TO FIX" COUNT.
//   Rulings 16 Oct (Jeff): (1) seen on WLN-122B, a legacy plan in Next:
//   the band said "Vendor fully set up" (NEWSLETTER publishing-status
//   Publish Next as Current) while the pill said Compile, because a
//   legacy newsletter never gets the compile and vendor fields. The
//   Publishing Status is the older, wider truth and outranks the tick
//   fields: Publish Next as Current → vendor done (step "ready");
//   Ready to Publish → setup, compile and confirm done (step "vendor").
//   Draft or no status: the tick fields decide, as v1.0.59. (2) The
//   Compile step shows how much is left to fix: ipp-publish v2.18
//   records its pre-check count on publish-step-state.check =
//   { fixes, at } each time it checks; /plans answers it as the compile
//   step's n (of null) and checkedAt. A plan never opened on Publish
//   answers n null: nobody has looked.
//   1 · plansRoute also reads the NEWSLETTER schema (cached) for the
//       publishing-status option names, matched by label the way
//       publishBoardOf does (PUB_STATUS_LABELS, IX_CONFIG
//       .publishStatusLabels). No field or no match: no override, one
//       warning.
//   2 · publishStepOf takes the status key and the check record.
//   3 · Nothing else changes. /health says 1.0.60.
//   HARDCODING: none new. The status labels are HC-P-S7-16 (already in
//   the tracker); the check record's shape pairs with ipp-publish v2.18.
// ============================================================
// ix-issue-data-v1.0.59.js
// v1.0.59 (16 Oct 2026, IPP Build S20 · Issues tab publish-step pill) —
//   /plans SAYS WHERE EACH PLAN IS ON THE WAY OUT.
//   Ruling 15 Oct: each PubPlan tile on the T-A Issues tab shows the
//   Publish step the plan is on (Setup · Compile · Confirm · Vendor · Sent)
//   with the number that matters inside that step. One rule set, in one
//   place: this answer is read from the same NEWSLETTER fields the IPP
//   Publish tab reads, so the tile and the tab can never disagree.
//   1 · /plans joins each plan to its NEWSLETTER (the newsletter whose
//       publication-plan is the plan; the most recently updated one when
//       several point at it) and answers plan.publish:
//         { step, label, n, of, steps:[{ key, label, done, n, of }] }
//       step is the first step not done, in order (or "ready", or "sent"). null when the plan has no newsletter, or when
//       IX_CONFIG.collections.newsletter is not set (one warning).
//   2 · The step rules, the Publish tab's own (ipp-publish stepDone):
//         setup    the five Send Setup fields are filled (email-subject,
//                  email-preview, send-volume, send-sectors, send-time);
//                  n = how many are filled, of = 5. Zips live on the title
//                  and are not counted here.
//         compile  the newsletter has a compiled email (email-size-kb set).
//                  The live link check is not run here.
//         confirm  final-send-authorized-at is set.
//         vendor   publish-step-state.vendor.readyAt is set (fully set
//                  up); n = how many of the five vendor ticks are set,
//                  of = 5.
//         sent     the plan is locked (lockedPlanStatuses), which Scenario
//                  108 does on the send date.
//       Between vendor and sent the answer is step "ready" (label Ready):
//       the vendor has it fully set up and it goes on the send date. A
//       locked plan answers "sent" whatever its newsletter says. A
//       publish-step-state that is not JSON counts as empty and is named
//       in meta.warnings.
//   3 · Nothing else changes. /health says 1.0.59.
//   HARDCODING: HC-P-S20-1 the five step keys and their labels
//   (PUB_STEPS), paired with ipp-publish STEPS and the tile's pill — one
//   list in three places, same class as HC-057. HC-P-S20-2 the five
//   vendor tick keys (VENDOR_TICKS), paired with ipp-publish's tick list.
//   Setup fields come from JOIN.publish (HC-P-S7-16 class), nothing new.
// ============================================================
// v1.0.58 (16 Oct 2026, Data Worker S2 · catalog to KV, design swatch) —
//   THE CATALOG MOVES OUT OF THE CAPPED VARIABLE; A DESIGN CARRIES A COLOUR.
//   Rulings 16 Oct (S19): a Cloudflare text variable caps at 5.1 kB and
//   IX_CONFIG hit it; the block catalog gets its own home in Workers KV.
//   Per-design group colour: a swatch field on DESIGNS, passed on every
//   design choice; the Layout page already paints the panel from it.
//   1 · ONE CONFIG LOADER. loadConfig(env, fresh) replaces the sixteen
//       JSON.parse(env.IX_CONFIG) sites. It parses the variable, then, when
//       the Worker has a KV binding named IX_KV, reads the key "catalog"
//       from it (JSON, the same array IX_CONFIG.catalog held) and puts it
//       in cfg.catalog. KV first, variable as the fallback during the
//       migration: a missing KV key or an unbound IX_KV leaves the
//       variable's catalog in place; a KV value that is not a JSON array
//       is named in meta.warnings and the variable's catalog is used.
//       meta.catalogSource says which won: "kv", "variable" or "none".
//       fresh=1 reads KV with no edge cache; otherwise the read is cached
//       at the edge for cacheSeconds (as the Webflow lists are).
//   2 · DESIGNS swatch. JOIN.design.swatch = "swatch" (a Webflow Color
//       field; the value is a hex string). designInfo answers swatch (a
//       lower-case hex string, or null when the row has none or the field
//       does not exist). Every designChoices entry (/plan-board, /catalog
//       designs) and every born design (catalog entry design on both
//       routes) carry swatch. A value that is not a hex colour is named in
//       meta.warnings and answered as null. No field on DESIGNS: one
//       warning, every swatch null, nothing else changes.
//   3 · Nothing else changes. /health says 1.0.58.
//   HARDCODING: HC-P-DW2-1 the KV binding name IX_KV and the key name
//   "catalog" (platform infrastructure names, by design). HC-P-DW2-2 the
//   DESIGNS slug "swatch", same class as HC-P-DW1-2 (JOIN slugs). Retires
//   HC-P-CFG-1 (catalog in a capped text variable) once the KV key is set
//   and the variable's catalog is removed.
//   CONFIG: a KV namespace bound as IX_KV (Settings → Bindings → KV
//   namespace), key "catalog" = the JSON array. Optional until set.
// ============================================================
// v1.0.57 (15 Oct 2026, IPP Build S18 · Default Layout, fix list) — A CATALOG
//   ENTRY MAY SAY IT CAN SIT INSIDE A GROUP. Ruling 15 Oct: the render
//   Worker (newsletter-render v1.10.0 / v1.12.0) closes a group by itself
//   at the first block that is not a story, ad, spacer or divider, so the
//   Default Layout tab must refuse any other kind between an opener and
//   its end, and it must learn which kinds qualify from config.
//   1 · IX_CONFIG.catalog entries take an optional groupable: true.
//       catalogOf passes it through as groupable (false when absent) on
//       every answer that carries the catalog. An entry with blocks false
//       may not say it; the flag is dropped with a warning. An opener is
//       never groupable (a pair holds no pair); the flag is dropped with
//       a warning there too.
//   2 · Nothing else changes. Supersedes v1.0.56 (never deployed).
//   3 · /health says 1.0.57.
//   HARDCODING: none new. Which kinds open a group and which may sit in
//   one are config (IX_CONFIG.catalog), not code.
// ============================================================
// v1.0.56 (15 Oct 2026, superseded undeployed by v1.0.57)
// v1.0.56 (15 Oct 2026, IPP Build S18 · Default Layout, fix list) — A CATALOG
//   ENTRY MAY SAY IT OPENS A GROUP. Ruling 15 Oct: the Default Layout tab
//   draws a group as a pair (an opener row and its end row) with the rows
//   between indented, and it must know which kinds open a group without
//   naming any key in code.
//   1 · IX_CONFIG.catalog entries take an optional opener: true. catalogOf
//       passes it through as opener (false when absent) on every answer that
//       carries the catalog (/plan-board, /catalog). An entry with blocks
//       false may not open a group; opener is dropped with a warning.
//   2 · Nothing else changes: layout.rows, designs, the born design, the
//       end-of-run flag are as v1.0.55.
//   3 · /health says 1.0.56.
//   HARDCODING: none new. Which entries open a group is config
//   (IX_CONFIG.catalog), not code.
// ============================================================
// v1.0.55 (15 Oct 2026, IPP Build S18 · Default Layout) — A DEFAULT LAYOUT ROW
//   CARRIES A DESIGN PICK AND AN END-OF-RUN TICK. Shape agreed in S17:
//   { key, position, design, end }, JSON version 2 unchanged (both new
//   fields optional; a row without them means the born design and no end).
//   1 · /catalog: every entry that makes blocks answers designs:
//       [{ id, name, mine, itemCount }], the pool the Layout tab's dropdown
//       offers for that entry's add label (designChoicesOf, the title's own
//       rows first). So the Default Layout tab and the Layout tab name the
//       same designs. design (the born one) is unchanged.
//   2 · /catalog layout.rows: designId is the row's design when it is one
//       of the entry's designs, else the born design; a pick that no longer
//       fits is named in meta.warnings and the row is kept (not dropped).
//       Each row also answers endGroup (true when the stored row says
//       end: true), for Scenario 126 v2.8 to write end-group-here through
//       124 v2.24's create op.
//   3 · /health says 1.0.55.
//   HARDCODING: none new. The pool rule is designChoicesOf's (v1.0.34).
// ============================================================
// v1.0.54 (15 Oct 2026, IPP Build S17 · Catalog S3) — THE DEFAULT LAYOUT
//   FROM THE CATALOG. Rulings 15 Oct: the Default Layout stores catalog
//   keys (JSON version 2); Lead Banner Ad and LBP leave the palette; the
//   palette offers every catalog entry that makes blocks; the masthead
//   reads the title's name.
//   1 · NEW ROUTE /catalog?taId=<TITLES-ADMIN id>[&fresh=1]. Answers
//       either the IX key (Scenario 126) or an allowed Origin (the T-A
//       page), like /sections for the page and /block-designs for Make.
//         title     { id, name }
//         catalog   every IX_CONFIG.catalog entry (checked, as /plan-board)
//                   + sectionName (SECTIONS name through the title's, then
//                   the publisher's, design-json) + design (the born
//                   design for its add label, same rule as addTypes) +
//                   ids { blockType, assetType } (Webflow option ids for
//                   add and assetType; blockType "" when add is "")
//         layout    the title's default-layout-json resolved to rows:
//                     stored   'keys' (version 2) | 'names' (older) | 'none'
//                     rows     [{ position, key, name, blockType,
//                                 blockTypeHash, assetType, assetTypeHash,
//                                 designId, designName }] in order,
//                              positions renumbered 1..N
//                     dropped  [{ position, value, why }] entries left out
//                   A name resolves through each entry's defaultLayout
//                   list (case-insensitive). A key or name no entry has
//                   is dropped and named. A second block of a one-per-
//                   issue kind is dropped and named. An entry with
//                   blocks false (Splash) cannot be a row.
//       126 v2.6 writes layout.rows through 124; ta-default-layout
//       v1.0.17 draws its palette from catalog and migrates names to
//       keys through the same answer. No page or scenario types the list.
//   2 · VERSION was still '1.0.52' in v1.0.53; /health now says 1.0.54.
//   HARDCODING: JOIN.title.defaultLayout 'default-layout-json' (HC-P-S7-8
//   class: a field this Worker reads). HC-P-BC-1 unchanged.
//   Includes all of v1.0.53.
// ============================================================
//
// ix-issue-data-v1.0.53.js
// ============================================================
// v1.0.53 (13 Oct 2026, Allocator RE Events · 5, step 2: COUNTS AND DONE)
//   Spec Allocator-RE-Events v1.13, Section 7.4 and build order step 2.
//   Two new Webflow fields, both added by Jeff on 13 Oct: DESIGNS
//   item-count (Number) and NL-BLOCKS list-done (Switch). Read-only here,
//   as always; the Picker writes them through Scenario 124.
//   1 · DESIGNS item-count is read. designInfo and every designChoices
//       entry gain itemCount (a whole number, or null when the row has
//       none). A design made for a count is one whose itemCount is set;
//       the Picker sets a list block's design from how many items it
//       holds, and the counts it allows are the counts that have a
//       record. Nothing here names 1, 2, 4 or 6.
//   2 · NL-BLOCKS list-done is read. A list slot (events, listings, The
//       Find) answers listDone true or false; other slots answer null.
//       blockFields gains listDone (the slug), so the Picker can write it,
//       or null with a warning when NL-BLOCKS has no such field.
//   3 · The born design of a one-block kind (Content Controller tick,
//       Scenario 126's /block-designs) is unchanged in rule, but when
//       the rows that fit a type differ only by item-count, there is no
//       warning: that kind gets its design from the count on Save, so
//       "more than one row fits" is the intended state, not a fault.
//   HARDCODING: the two slugs join JOIN (HC-P-S7-8 class: field names
//   this Worker reads). No numbers.
//   Includes all of v1.0.52.
// ============================================================
//
// ix-issue-data-v1.0.52.js
// ============================================================
// v1.0.52 (13 Oct 2026, Controls Parity step 7) — COMPILE LEAVES OUT AN
// ARTICLE IN THE WRONG TYPE OF BLOCK
//   Ruled (Controls-Parity-Scoping v0.4 step 7): the pre-check lists the
//   mismatch; Compile skips the block and reports it, the same way it
//   treats a design made for another type. An article's type is its
//   Section's block-type (ruled 12 Oct).
//   1 · /plan-board: an article slot whose typeCheck.ok is false and that
//       would otherwise compile now answers
//         compile { state:'left-out', lane, why, kind:'article-type' }
//       why names the article's type, its Section and the block's type.
//       kind is new and appears only on this outcome.
//       slot.asset gains sectionName (the Section's name, or null).
//   2 · /assemble (what Compile runs): a heavy-lane block whose article's
//       Section type is known and differs from the block's type is
//       skipped. skipped[] entries for it carry kind:'article-type'.
//   Only labels in IX_CONFIG.layout.articleTypes are compared, on both
//   paths. An article with no Section, or a Section with no type, is not
//   a mismatch: it is flagged on Layout and the Picker and still
//   compiles. A block type outside articleTypes is never checked.
//   No new hardcoding (types come from SECTIONS and IX_CONFIG).
//   Includes all of v1.0.51.
// ============================================================
//
// ix-issue-data-v1.0.51.js
// ============================================================
// v1.0.51 (13 Oct 2026) — A PLAN SEES ONLY ITS OWN TITLE'S ALLOCATIONS
//   Fixes the cross-title read introduced in v1.0.15 (found in IPP Build
//   S4, 7 Oct; planned for v1.0.16 and never done). /plan-board counted an
//   ALLOCATIONS row as in the plan whenever its article, event or listing
//   sat in this plan's NL-BLOCKS, whatever title the row belonged to. So
//   when Title A's article was placed on Title B's plan, Title A's print
//   allocation showed on Title B's Picker, and emptying that slot made the
//   Picker write to Title A's ALLOCATIONS row through 103B.
//   Now, on /plan-board:
//     · The row's title is read from the ALLOCATIONS Reference field that
//       points at IX_CONFIG.collections.titles, found from the schema (the
//       field the Allocator's page list filters on). IX_CONFIG.
//       allocationsTitleField (a slug) overrides.
//     · A row whose title is set and is not this plan's title is left out,
//       on every path (recorded on the plan, held by a tile, or matched by
//       its asset). meta.warnings names how many were left out.
//     · A row with no title counts only when it is linked explicitly
//       (recorded on the plan, or held by a tile by its id). It is never
//       pulled in by its asset alone, because its owner cannot be proved.
//     · If ALLOCATIONS has no such field, nothing is matched by asset
//       alone, and meta.warnings says so. Explicit links still count.
//   The plan's own title is its title-admin (JOIN.planBoard.titleAdmin).
//   A plan with no title matches no row by asset.
//   No new hardcoding: the field is found from the schema.
//   Includes all of v1.0.50.
// ============================================================
//
// ix-issue-data-v1.0.50.js
// ============================================================
// v1.0.50 (ASF Where it runs, 13 Oct 2026) — A SECTION NAMES ITS
// OLD-PAGE PRODUCT AND MNLS
//   Ruled by Jeff (ASF mockup v0.1, all five accepted): the Article form
//   has one choice, the Section. Product Library and MNLS are filled
//   from it, only for the old newsletter page, and shown read-only.
//   GET /sections: each item gains
//     product  { id, name } or null   the PRODUCT LIBRARY row the Section
//                                     points at
//     mnls     { id, name } or null   that row's MNLS
//   and the answer gains legacy: { productField, mnlsField } (slugs, or
//   null when the link does not exist yet). The form fills Product
//   Library and MNLS only when productField is set, so nothing is
//   cleared before the SECTIONS field exists.
//   Found from the schema, not typed in: the SECTIONS Reference that
//   points at IX_CONFIG.collections.franchises (PRODUCT LIBRARY).
//   IX_CONFIG.sectionsProductField (a slug) overrides; two such fields
//   are named in meta.warnings and the first is used. MNLS is read from
//   that PRODUCT LIBRARY row's JOIN.franchise.mnls reference, and its
//   collection id comes from that field's own validation.
//   Retires with the old newsletter page, together with the SECTIONS
//   field.
//   HARDCODING
//     HC-P-ASF-1  JOIN.franchise.mnls = 'nl-section' (PRODUCT LIBRARY's
//                 MNLS reference). Retires with MNLS.
//   Includes all of v1.0.49.
// ============================================================
//
// ix-issue-data-v1.0.49.js
// ============================================================
// v1.0.49 (Controls Parity · S2, 12 Oct 2026) — TYPE COMES ONLY FROM THE SECTION
//   Ruled by Jeff: an article references a Section and its type always
//   comes from that Section. The ARTICLES block-type field is deleted, so
//   nothing on the article can disagree with its Section.
//   1 · slot.asset.type is gone. slot.asset.sectionType stays (the
//       Section's block-type label, or null).
//   2 · slot.typeCheck: { block, article, from, sectionType, ok, reason }.
//       article = the Section's type; from = 'section' or null; disagree
//       is gone. reason 'untyped-article' now means "no Section, or a
//       Section with no type".
//   3 · The ARTICLES schema is no longer read; no warning about its
//       block-type field.
//   HARDCODING: HC-P-CP-1 narrows to JOIN.sections.type ('block-type');
//   JOIN.article.type is removed.
//   Includes all of v1.0.48 otherwise.
// ============================================================
//
// ix-issue-data-v1.0.48.js
// ============================================================
// v1.0.48 (Controls Parity · S2 step 3, 12 Oct 2026) — article type.
//   Scoping: Controls-Parity-Scoping v0.4. Rulings of 12 Oct (Jeff):
//   the SECTION carries the block type (FA, TS, LBP); the article holds
//   its decided type; Layout never changes it; a mismatch is flagged.
//   Schema done the same day: SECTIONS block-type, ARTICLES block-type
//   (both Option fields, options FA, TS, LBP). Read-only, as always.
//
//   1 · /plan-board, article slots: slot.asset gains
//         type         the article's own block-type label, or null
//         sectionType  its Section's block-type label, or null
//       and the slot gains typeCheck (article slots holding an article):
//         { block, article, from, sectionType, ok, reason, disagree }
//         block     the block's type label ('' when untyped)
//         article   the decided type: the article's own, else its
//                   Section's (until the backfill writes every article)
//         from      'article' | 'section' | null
//         ok        true when article equals block; false when both are
//                   set and differ; null when either is missing
//         reason    null | 'mismatch' | 'untyped-article' | 'untyped-block'
//         disagree  true when the article's own type and its Section's
//                   type are both set and differ (shown, never decided)
//       Board gains typeMismatches: [block ids] where ok is false.
//       Labels are read by name, never by option id. A label that is not
//       in IX_CONFIG.layout.articleTypes is named in meta.warnings and
//       treated as missing, so a new option cannot slip through unseen.
//   2 · GET /sections: each item gains blockType (label or null), so the
//       Article form can set the type from the Section it picks.
//   3 · GET /sections, tenancy fix. A row with no title was shared by
//       EVERY title on the platform (HC-P-S11-2), so a second publisher
//       would have seen Bergen's Recipe Corner. SECTIONS now has a
//       publisher reference. A row whose publisher is set and is not
//       this title's publisher (TITLES-ADMIN associated-client) is left
//       out. The publisher field is found from the SECTIONS schema (the
//       Reference pointing at IX_CONFIG.collections.publishers), not
//       typed in. A row with no title and no publisher stays shared, and
//       meta.warnings names it.
//   HARDCODING
//     HC-P-CP-1  JOIN.article.type and JOIN.sections.type, both
//                'block-type'. Same class as HC-P-DW1-2 (slugs in JOIN).
//     HC-P-S11-2 amended: blank title = shared within the row's publisher.
//   Includes all of v1.0.47.
// ============================================================
//
// ix-issue-data-v1.0.47.js
// ============================================================
// v1.0.47 (Layout Preview · S2, 12 Oct 2026) — GET /preview
//   Layout's Preview ("Compile light", ruled 12 Oct): assemble and render
//   the issue exactly as Compile does, and save nothing.
//   GET /preview?contextNlId=&parentId=   Same origin rule as /plan-board
//   (IX_CONFIG.allowedOrigins); no key, because it writes nothing.
//   1 · Assembles with the same code /assemble gives 206, then renders
//       email and web through the RENDER binding with markBlocks on
//       (newsletter-render v1.19.0+), so the page can find each block.
//   2 · Answers { ok, version, at, email: { status, html, bytes, error },
//       web: { status, html, error }, weather, counts, skipped, meta }.
//       weather is newsletter-render's X-IX-Weather report for the email.
//       skipped lists the blocks Compile leaves out, with the reason.
//   3 · Always fresh plan and block reads (per-issue reads already are);
//       slow lists use the usual cache.
//   Writes nothing: no NEWSLETTER fields, no GitHub file, no archive.
//   Includes all of v1.0.46.
// ============================================================
//
// ix-issue-data-v1.0.46.js
// ============================================================
// v1.0.46 (Layout tiles · S1, 12 Oct 2026) — what you check when you open a tile.
//   Jeff, on Layout v1.0.9: an opened tile is for reviewing the content,
//   not the layout. For an event: the date and start time as a double
//   check, the venue, the first words of the description, the picture.
//   /plan-board now answers those facts, read and formatted exactly as
//   206 prints them, so what Layout shows is what the email will say.
//   Added, nothing removed or renamed:
//   1 · slots[].items[] for events: when ("Wed, Oct 21, 2026" in the
//       title's time zone), time ("7:00 PM"), endTime (dt-end-time as
//       typed), venue (built as 206 builds it), teaser (the first 24
//       words of event-description), hasLink.
//   2 · slots[].items[] for listings: price ("$849,000", or null when
//       hide-price is on or there is no price), priceHidden, beds,
//       baths, sqft, agent (CUSTOMERS name), brokerage, teaser (first
//       24 words of property-description), hasLink.
//   3 · slots[].asset for articles: dek (the first 24 words of
//       post-summary). For ads: hasLink (redirect-link is set).
//   4 · slots[].greeting.paragraph is already there; nothing new.
//   The time zone is TITLES-ADMIN title-timezone, else ASM.tzDefault,
//   the same rule /issue-data uses (HC-P-M206-5).
//   Includes all of v1.0.45.
// ============================================================
//
// v1.0.45 (Layout tiles · S1, 12 Oct 2026) — what a Layout tile shows.
//   Frame 6 v3 of the canvas "PubPlan Layout tab · S12 mockup" was
//   accepted on 12 Oct. Layout v1.0.8 draws each block as a tile with
//   art, an Expert Contributor badge and a strip for the ad inside an
//   article. Three facts it needs were not on /plan-board. All are
//   added; nothing is removed or renamed.
//   1 · slots[].asset.ec (articles only): true when the article's
//       business is a CUSTOMERS record with expert-contributor on. The
//       same EC_RULE 206 prints x_isEC from (v1.0.40), so the badge on
//       Layout and the badge in the email cannot disagree.
//       slots[].asset.writer (articles only): the writer's name, the
//       same field 206 prints as f_author. null when blank.
//   2 · slots[].items[].thumb (events and listings): the item's picture
//       link, read from the same fields shape() already reads for a
//       single asset. null when there is none.
//   3 · slots[].inside (article slots only): the ads that print inside
//       the article, in the order 206 prints them, or [] for none.
//         { kind: 'paid',    customer, thumb, prints }
//             is-paid is yes and paid-by-customer names someone. thumb
//             is that customer's first active banner (ADS list order),
//             as 206 module 233 finds it. prints is false when 206
//             will leave the ad out: no active banner with a redirect.
//         { kind: 'sponsor', customer, thumb, prints: true }
//             asset-ad-sponsor names someone. thumb is the sponsor's
//             first active banner, else the customer's
//             default-paid-ad-ulc-link, as f_sponsorAd.
//       Rules are read from IX_CONFIG.options (adTypeBanner,
//       adStatusActive) and the NL-BLOCKS is-paid option named
//       ASM.yesLabel, exactly as /issue-data reads them. No new ids.
//   HARDCODING: none new. HC-P-M206-11 (the yes label) and
//   HC-P-M206-12 (the is-paid slug) are reused.
//   Includes all of v1.0.44.
// ============================================================
//
// v1.0.44 (Block Catalog · S1, 12 Oct 2026) — Splash in the catalog.
//   Jeff, 12 Oct: Splash is another revenue entry. Splash is not an
//   NL-BLOCKS row (it lives on the NEWSLETTER items and ADS; /plan-board
//   already answers it as splash), so a catalog entry may now say
//   blocks: false:
//     labels must be empty and add must be "" (else named and left out)
//     assetType is not checked
//     on /plan-board its plan is null; Revenue keeps reading splash
//   An entry without blocks is true by default, so v1.0.43 entries are
//   read the same way. Includes all of v1.0.43.
// ============================================================
//
// ---- v1.0.43 header follows ----
// ix-issue-data-v1.0.43.js
// ============================================================
// v1.0.43 (Block Catalog · S1, 12 Oct 2026) — the block catalog.
//   Scoping: IPP-Block-Catalog-Scoping v0.2. Rulings BC-1 to BC-7 and
//   the four of 12 Oct (catalog in IX_CONFIG; untick with content
//   refuses; weather strip movable; Greeting is an ordinary catalog
//   entry, ticked per title through its Default Layout).
//   No page reads this yet. ipp-picker S2 is the first reader.
//
//   1 · NEW IX_CONFIG KEY catalog: one entry per kind of block, the one
//       list every page reads instead of typing its own. Platform level.
//         key            unique, lower case ("events")
//         name           plain name when the title's SECTIONS has none
//         side           editorial | revenue | fixed (fixed: never on
//                        the Picker; Divider, Spacer)
//         controller     true: a tick in the Content Controller
//         labels         the NL-BLOCKS block-type labels it covers
//                        (Articles covers FA, TS and LBP)
//         add            the block-type label a tick creates; "" for
//                        an article block, which is typed on Layout
//                        (Scenario 126 does the same, IA rule)
//         assetType      IX_CONFIG.assetTypes key for a new block
//         content        none | one | list
//         perIssue       one | many
//         defaultLayout  the Default Layout's names for it, until that
//                        tab uses labels (S3)
//       Keyed by key, not label: one Content Controller tick (Articles)
//       covers several labels, and a new article block has no label
//       until Layout types it.
//   2 · CHECKED, never guessed. Each entry is checked against
//       IX_CONFIG.blockTypes and .assetTypes (themselves checked against
//       the NL-BLOCKS option lists). A bad entry is named in
//       meta.warnings and left out. A block-type label no entry covers
//       is named, so a new type added to NL-BLOCKS is loud until it has
//       a catalog line. A label in two entries is named and left with
//       the first.
//   3 · /plan-board answers catalog: [ entry + {
//         sectionName   the title's SECTIONS name for its first label
//                       (plan, then title, then publisher design-json)
//         design        { id, name } a ticked-on block is born with,
//                       same rule as addTypes (title override, else the
//                       one design that fits); null when none or
//                       several, or when controller is false
//         plan          { blockIds, count, filledIds, ticked }
//       } ]. ticked is count > 0: the tick is read from the blocks, not
//       from an include-* field (BC-2). filledIds are the blocks holding
//       something (an asset, a list item, a print item, or Greeting
//       words); the Picker refuses an untick while any exist.
//       A plan block no entry covers is named in meta.warnings.
//       No catalog key: catalog is null and a warning says so.
//   HARDCODING
//     HC-P-BC-1  The catalog's field names and the values of side,
//                content and perIssue. Platform level. The entries
//                themselves are config (IX_CONFIG.catalog), not code.
//   Includes all of v1.0.42.
// ============================================================
//
// ---- v1.0.42 header follows ----
// ============================================================
// v1.0.42 (Modular 206 · S3, 12 Oct 2026) — the LW block is the switch.
//   Pairs ipp-layout v1.0.5 and ipp-publish v2.12. newsletter-render
//   v1.18.2 unchanged.
//   Before: the weather strip printed on every email whose title had a
//   location, whether or not the plan had an LW block; the block did
//   nothing. Jeff's design: pulling the LW block in puts weather in the
//   issue; removing it takes weather out.
//   1 · /assemble sends weather-lat and weather-lon only when the plan has
//       a block whose type is the weather block (WEATHER_LABEL, below).
//       Without one, both are blank and context.weather-off is 1, so
//       newsletter-render prints no strip (its X-IX-Weather header then
//       says no-place; the board's "off" is the true reason).
//   2 · /plan-board answers weather { label, blockIds, inPlan }. Each
//       publish.newsletters[].weather is { state: "off" } when the plan
//       has no weather block (nothing is fetched), else as in v1.0.41.
//   HARDCODING
//     HC-P-M206-14  WEATHER_LABEL: the weather block's NL-BLOCKS type is
//                   "LW", unless IX_CONFIG.weatherBlock names another.
//                   Platform level, same class as HC-P-S12-3 ('GR').
//   Includes all of v1.0.41.
// ============================================================
//
// ---- v1.0.41 header follows ----
// ============================================================
// v1.0.41 (Modular 206 · S3, 12 Oct 2026) — weather state and event dates.
//   Pairs newsletter-render v1.18.2 (v1.18.1 or later for weather).
//
//   1 · WEATHER STATE ON THE BOARD. /plan-board now answers, for each of
//       this plan's NEWSLETTER items (publish.newsletters[].weather), the
//       same weather state Compile will get: ready, too-far (with
//       availableOn, the first day the forecast can be fetched), past,
//       no-date, no-place or failed. Layout's weather tile and Publish's
//       Weather check read it. One rule in one place: the Worker asks
//       newsletter-render's /weather route (RENDER binding) with the
//       NEWSLETTER publish-date, the TITLES-ADMIN weather-lat, weather-lon
//       and title-timezone, and the title's token weather-days, the same
//       values a Compile sends. It never works the rule out itself.
//       Missing RENDER binding: state "unknown" with the reason.
//   2 · EVENT DATE ON EVERY EVENT. Each event in a block's list now
//       carries dtSort, the event-start as a full ISO time (blank when the
//       EVENTS item has no event-start). newsletter-render v1.18.2 sorts
//       the events of contiguous Events blocks by it (Jeff, 12 Oct 2026).
//       /assemble-diff will show dtSort as a difference against older
//       saves; that is this field, not drift.
//   Nothing else changed. Includes all of v1.0.40.
// ============================================================
//
// ---- v1.0.40 header follows ----
// ============================================================
// v1.0.40 (Modular 206 · S3, 12 Oct 2026) — the F-fixes.
//   206 v1.45 builds nothing itself now; it asks /assemble. So each fix
//   below is a Worker change only. 206 needs no edit.
//
//   F-1  RE photos. The listing photo now uses the same file-name strip
//        as article photos (RX.photo). 206's doubled-backslash version
//        never fired. Listing links with a file name now get a clean
//        Uploadcare size.
//   F-2  Sponsor flag. Reads show-as-sponsored, the live slug (data
//        reference §CORRECTIONS), not show-as-sponsored-2. Blocks marked
//        sponsored now show "Sponsored by" and the sponsor creative. If
//        NL-BLOCKS has no field by that slug, meta.warnings says so.
//   F-3  TXA and event cards. Nothing to change here: the Worker joins
//        the two lists as a real list. The missing comma lived only in
//        206's typed JSON, which v1.45 no longer builds. Closed.
//   F-4  Share title date. Formatted in the title's time zone, like
//        every other date in the issue (was UTC).
//   F-5  Expert Contributor badge. Customer-determined: shows only when
//        the article's business (associated-business-coc, a CUSTOMERS
//        record) has expert-contributor on. Was on every story.
//
//   /assemble-diff will now report these as differences against any
//   copy 206 v1.44 saved. That is the fixes showing, not drift.
//   Includes all of v1.0.39.
// ============================================================
//
// ---- v1.0.39 header follows ----
// ============================================================
// v1.0.39 (Modular 206 · Assembler port S2, 12 Oct 2026) — /assemble
//   answers in the shape 206 v1.45 posts and writes. Read-only.
//
//   WHY. Parity proven on WLN-998B: /assemble-diff found the Worker's
//   email, web, 12 blocks, share title and share image identical to what
//   206 v1.44 saved a minute earlier. 206 v1.45 drops its ~30 building
//   modules and calls /assemble instead. Make has no tidy way to turn a
//   parsed object back into JSON text, so the Worker hands over the two
//   render bodies as ready text.
//
//   1 · GET /assemble now answers
//         { ok, emailBody, webBody, og, counts, skipped, issue, meta }
//       emailBody, webBody  the bodies 206 posts to newsletter-render, as
//                           JSON text (were the objects email and web)
//       issue               the few facts 206's writing half reads:
//                           { nlId, name, publishDate, slug, titleName,
//                             githubPath } from the NEWSLETTER and
//                           TITLES-ADMIN records already read
//       og, counts, skipped unchanged.
//       Nothing else calls /assemble. /assemble-diff is unchanged.
//   2 · The F-fixes (F-1 to F-5) are still held back. Each now ships as a
//       Worker change alone; 206 needs no edit for any of them.
//   Includes all of v1.0.38.
// ============================================================
//
// ---- v1.0.38 header follows ----
// ============================================================
// v1.0.38 (Modular 206 · Assembler port S1, 12 Oct 2026) — first diff
//   result, and the link checker stops blaming good links.
//   Read-only, as always.
//
//   1 · F-5 found by /assemble-diff on WLN-999 (web identical, share
//       title and image identical, 20 of 20 blocks with the same
//       templates). The only difference besides the weather strip: 206
//       prints the "Expert Contributor" badge on every story, writers
//       who are not expert contributors included (Cathy Pecorelli, with
//       no business at all, has it). Module 201 writes
//         if(length(associated-business-coc) > 0 and
//            author.expert-contributor = true; 1; 0)
//       and Make answers 1 every time. Ported as it behaves, for parity:
//       x_isEC is 1 on every heavy block. The intended rule is kept in
//       EC_RULE below and goes live with the F-fixes after switch-over.
//       No reader is affected yet: 206 does not send real issues.
//   2 · Link check (/links and /link-check). A probe that fails because
//       of Cloudflare itself (the subrequest limit, seen on WLN-999 on
//       12 Oct as "Too many subrequests by single Worker invocation") is
//       the checker failing, not the site. It now answers
//         cls 'unchecked'   the checker could not open it
//       instead of 'dead'. The page offers It works on it.
//       /links also answers webflowCalls and probes, so the next time the
//       limit is hit the count says where the calls went.
//   HARDCODING
//     HC-P-M206-13  The text Cloudflare uses for its own limit errors,
//                   matched in CF_LIMIT_RX. Platform level.
//   Includes all of v1.0.37.
// ============================================================
//
// ---- v1.0.37 header follows ----
// ============================================================
// v1.0.37 (Modular 206 · Assembler port S1, 12 Oct 2026) — 206's
//   building half, ported. Read-only, as always: nothing here writes a
//   record, an image or a file.
//
//   WHY. Scenario 206 does two jobs: it builds each block's render payload
//   (the design merge, the event dates, the links, the guards) and it
//   writes the results (NEWSLETTER fields, publish, the GitHub archive).
//   The building moves here so the Layout tab can preview an unsaved
//   layout and 206 can shrink to receive, assemble, render, write. The
//   writing stays in 206.
//
//   1 · assemble(): 206 v1.44 modules 25320 to 213, in JavaScript. A
//       faithful port. Each line names the 206 module it mirrors. Lanes,
//       template codes and type labels come from IX_CONFIG.compile and the
//       NL-BLOCKS schema, the same source /plan-board's Compile tiles use,
//       so the pre-check and the assembler cannot disagree. No block-type,
//       is-paid or house-kind option id is typed in: options are read by
//       label from each collection's schema.
//   2 · NEW GET /assemble?contextNlId=&parentId=[&fresh=1]
//       Header X-IX-Key (the same key 206 sends to /issue-data).
//       Answers { ok, email, web, og, counts, skipped, meta }:
//         email, web  the exact bodies 206 posts to newsletter-render
//         og          { ogImage, ogTitle, archiveImage } (206 module 25321)
//         counts      { blocks, heavy, light, blocksInPlan, skipped }
//         skipped     [{ id, position, type, why }] blocks 206 leaves out,
//                     with the reason in plain words (206 drops them
//                     without saying)
//       206 does not call it yet. It switches over once /assemble-diff
//       says Identical (next session).
//   3 · NEW GET /assemble-diff?contextNlId=&parentId=[&fresh=1][&show=payload]
//       Same origin rule as /plan-board. The proof harness. Assembles,
//       renders email and web through the render Worker, and compares with
//       what 206 last saved on the NEWSLETTER:
//         web          byte for byte against web-render-html
//         email        byte for byte against email-render-html (the
//                      weather strip can differ if the forecast moved)
//         emailBlocks  per-block template and size against
//                      email-size-report (no weather in it)
//         og           share title and image against og-title and
//                      main-image-for-og
//       Each difference comes back as the text on both sides, line by line
//       (webHunks, emailHunks), up to 12 places. verdict says it in a line.
//       show=payload adds the assembled email body.
//       Run it right after a Compile of the same issue, with fresh=1.
//   NEEDS (dashboard, once)
//     Service binding RENDER → newsletter-render (Settings → Bindings).
//     A Worker cannot fetch another Worker on the same workers.dev
//     subdomain by address. /assemble does not need it; /assemble-diff
//     does, and says so plainly if it is missing.
//
//   FOUND IN 206 v1.44 (ported as they are, for parity; each gets its own
//   fix after parity, so the fix is a visible one-line change)
//     F-1  RE photos: modules 201 (f_rePhoto) and 259 (listing photo) write
//          the file-name regex with doubled backslashes. Make takes them
//          literally, so the regex looks for a backslash and never strips
//          a file name. Harmless while listing links have no file name.
//          Modules 227 and 248 write it correctly.
//     F-2  Sponsor flag: module 227 reads show-as-sponsored-2. The live
//          slug is show-as-sponsored (data reference §CORRECTIONS), so
//          x_sponsored is 0 on every block today.
//     F-3  Module 201 joins the TXA card list and the event card list with
//          no comma between them. A block with both would break 206's
//          JSON. Here they simply join.
//     F-4  Module 25321 formats the share title's date in UTC; every other
//          date uses the title's time zone. An issue dated near midnight
//          UTC can show different days in the title and the email.
//   WATCH (the diff settles these)
//     W-1  The share image is built with split(...; "/") and get(...; 2),
//          get(...; 3). Ported as host and uuid. og.image compares it.
//     W-2  Make's map() is read as leaving empty values out. Touches the
//          share image source and the banner-ad lookups.
//   DEVIATIONS (only where 206 itself would fail)
//     Unreadable design-json or skin JSON, raw backslashes or line breaks
//     in fields 206 does not escape: 206 stops or the render refuses the
//     JSON; here the value is kept and meta.warnings names it.
//
//   HARDCODING (provisional ids, for the doc-maintenance chat)
//     HC-P-M206-1   Site and splash addresses (206 module 25310). Same
//                   values 206 types today. Platform level.
//     HC-P-M206-2   Paths /articles-blog-posts/ and /nl/.
//     HC-P-M206-3   UTM medium and utm_content tags (FA-b, TXA-b, EV-b,
//                   PA-b, BA-b, HA-b).
//     HC-P-M206-4   Uploadcare sizes for share, photo, tall photo, event
//                   and listing images.
//     HC-P-M206-5   Default time zone America/New_York when a title has
//                   none. A title should always have one (candidate for
//                   required-at-source).
//     HC-P-M206-6   TXA kicker default "This Week" when no design-json
//                   names one.
//     HC-P-M206-7   Teaser cut at 400 characters (397 plus an ellipsis).
//     HC-P-M206-8   The share image is the first FA block's picture.
//     HC-P-M206-9   List guard codes ev, txa, re (206 module 201).
//     HC-P-M206-10  House-ad kinds subscribe, bookmark, advertise: the
//                   payload's own flag names. Read by ADS option label.
//     HC-P-M206-11  The yes option on is-paid and show-as-sponsored is the
//                   one labelled "true".
//     HC-P-M206-12  Field slugs in assemble(), copied from 206 v1.44's
//                   mappings. Same class as HC-P-DW1-2.
//     Retired by this port once 206 switches: 206's typed block-type ids
//     (modules 165, 231, 280, 301, 25320), is-paid id (227, 201) and
//     house-kind ids (301, HC-P-DP2S2-3).
//   Includes all of v1.0.36.
// ============================================================
//
// ix-issue-data-v1.0.36.js
// ============================================================
// v1.0.36 (IPP Build S12, 11 Oct 2026) — facts for the Layout tab.
//   Read-only, as always. Layout writes through Scenario 124 v2.20
//   (ops reorder, layout, fill).
//
//   1 · /plan-board plan gains issueNumber: the PUBLICATION PLAN's
//       issue-number, as text ('' when blank).
//   2 · /plan-board gains editions: the other plans of the same issue.
//       Same title (title-admin) and the same issue-number, this plan left
//       out. Ruled 11 Oct (Jeff): Layout changes to articles and sections
//       copy to every open edition of the issue; banner spots belong to
//       each edition and are never copied.
//         editions [{ id, name, date, planningStatus, locked,
//                     rows:[{ id, position, slotKey, assetType, blockType,
//                             design, endGroup, blockText }] }]
//       rows are that plan's NL-BLOCKS below loosePositionFrom, in position
//       order, shaped like slots (labels from IX_CONFIG, never ids).
//       editions is [] when the plan has no issue-number (meta.warnings
//       says so) or no other plan shares it. The plan list is the
//       10-minute cache; fresh=1 skips it. NL-BLOCKS is fresh, as before.
//   3 · /plan-board gains layout { articleTypes }: the block types an
//       article block may take, from IX_CONFIG.layout.articleTypes
//       (labels as in IX_CONFIG.blockTypes, e.g. ["FA","TS","LBP"]).
//       Without the key: [] and meta.warnings says so; Layout then shows
//       the type but cannot change it. A label with no option id in
//       IX_CONFIG.blockTypes is named in meta.warnings and left out.
//   4 · designChoices also answers every layout.articleTypes label, so a
//       block changed to TS can be offered the TS designs even when no TS
//       block is in the plan yet.
//   HARDCODING
//     HC-P-S12-1  JOIN.planBoard.issueNumber 'issue-number'. Same class as
//                 HC-P-DW1-2 (slugs in JOIN).
//     HC-P-S12-2  Siblings are matched by title + issue-number (the rule in
//                 the Issue + Edition model, 10 Oct). Written once, here.
//   Includes all of v1.0.35.
// ============================================================
//
// ix-issue-data-v1.0.35.js
// ============================================================
// v1.0.35 (IPP Build S11, 11 Oct 2026) — the ASF Section list.
//   Read-only, as always.
//
//   NEW GET /sections?taId=<TITLES-ADMIN id>[&fresh=1]  (same origin rule
//   as /media). The SECTIONS rows a title may use:
//     · rows whose title field holds this title, and
//     · rows whose title field is blank: a blank title means the section
//       is shared by every title (Jeff, 11 Oct).
//   Webflow cannot filter "this title or blank", which is why the T-A
//   page's Collection List could not do this job. ASF reads this route
//   instead of the page list.
//
//   WHICH FIELD SAYS WHO OWNS A ROW. Not typed in. The route reads the
//   SECTIONS schema and takes every Reference or Multi-reference field
//   that points at the TITLES-ADMIN collection (IX_CONFIG.collections.
//   titles). If there are two (the Designer shows title-admins, the data
//   reference lists title-admin), a row belongs to a title when either
//   names it, and is shared only when all are blank; meta.warnings says
//   so. IX_CONFIG.sectionsOwnerFields (a list of slugs) overrides the
//   search if that is ever wrong. The answer names the fields it used.
//
//   Answers { ok, taId, ownerFields:[{ slug, name, type }],
//     items:[{ id, name, slug, position, status, shared }], meta }.
//     Sorted by position (rows without one last), then name.
//     Draft and archived Webflow items are left out. status is the label
//     of the row's status option when SECTIONS has one, else null; ASF
//     leaves out "Retired" as it always has.
//   Needs IX_CONFIG.collections.sections and .titles (both already set).
//
//   HARDCODING
//     HC-P-S11-1  JOIN.sections: the position and status slugs on
//                 SECTIONS. Same class as HC-P-DW1-2.
//     HC-P-S11-2  Blank title = shared by every title. A rule, written
//                 once, here.
//   Includes all of v1.0.34.
// ============================================================
//
// ============================================================
// v1.0.34 header follows.
// ============================================================
// v1.0.34 (IPP Build S10, 11 Oct 2026) — facts for the Correct buttons.
//   Read-only, as always: this Worker reports, it never changes a record.
//   The page writes through Scenario G (records), 124 (plan rows), 122
//   (the greeting) and B (uploads).
//
//   1 · NEW GET /links?planId=<PUBLICATION PLAN id>[&fresh=1]  (same origin
//       rule as /plan-board). Every link in the issue, read from its
//       record before Compile: ad click links, article links, event links,
//       listing links. Each one is opened (the v1.0.29 probe: HEAD, then
//       GET when HEAD is refused; 8 s; 6 at a time; redirects followed)
//       and given a class:
//         works  any answer under 400
//         away   turned the checker away: 401, 403, 429, or no answer in
//                8 s. Most such sites open fine for a person.
//         dead   404 and every other 4xx, any 5xx, no such site, or not a
//                web address at all
//         none   the record has no link (not opened, not a failure)
//       Answers { ok, planId, checked, links:[{ group, kind, id, name,
//         key, url, status, cls, finalUrl, error, positions }], version }.
//         group  the slot's asset type (article, ad, event, re, text-ad)
//         kind   the record's own type (article, ad, event, re)
//         key    the field's state key, which Scenario G v6's updateAsset
//                takes (JOIN.links). The page never types a slug.
//       Cached 10 minutes per plan unless fresh=1. Max 80 links.
//   2 · NEW GET /media?taId=<TITLES-ADMIN id>[&fresh=1]  (same origin
//       rule). The title's own MEDIA images for the picture picker:
//         items [{ id, name, url, width, height }]  newest first
//       Only rows whose title-admin is this title, whose media-type is
//       "Image" and whose status is "Available" (labels read from the
//       MEDIA schema, never ids; IX_CONFIG.mediaLabels may rename them).
//       Also upload { publicKey, base, hashes:{ statusAvailable,
//       typeImage, roleMainImage }, publisherId, titleSlug } for a browser
//       upload to Scenario B, the same keys ASF sends. publicKey and base
//       come from IX_CONFIG.uploadcare; a missing one is named in
//       upload.missing and the page says so.
//       Needs IX_CONFIG.collections.media.
//   3 · /plan-board gains
//         designChoices { <block label>: [{ id, name }] }  for every label
//                  in this plan: the live DESIGNS rows that pass 206's own
//                  guard (template-file holds "email-<code>-", a web
//                  template is set) and whose block-type is that label
//                  when it has one: the title's own rows first (mine:
//                  true), then the rows for every title. The Correct
//                  window offers only these.
//         blockFields.design   the NL-BLOCKS design reference slug, for
//                  124's fill.
//         photoKeys { article, re, event }  the state keys Scenario G v6
//                  takes for a picture: { media, src } (event: src only;
//                  EVENTS has no MEDIA reference field).
//         items: listings gain mediaId (hero-image-media-item), events
//                  and listings keep photo.
//   4 · /issue-check lastCompile gains at: the NEWSLETTER's lastPublished.
//       206 publishes the newsletter when it saves a compile, and nothing
//       else on the IPP publishes it, so this is the time of the last
//       compile. The page compares it with the release and the vendor
//       send ("Compiled again after you confirmed").
//   HARDCODING
//     HC-P-S10-1  JOIN.links: the link field of each record type and its
//                 state key (ad redirect-link, article redirect-link,
//                 event event-link, listing listing-link). Same class as
//                 HC-P-DW1-2. Note: ASF's event map still reads
//                 event-redirect-link; the live field is event-link.
//     HC-P-S10-2  JOIN.media and JOIN.photo: MEDIA slugs (title-admin,
//                 media-type, status, component-role, image, image-url,
//                 pixel-width, pixel-height) and the picture state keys.
//     HC-P-S10-3  MEDIA labels "Image", "Available", "Main Image", used to
//                 find option ids by name. Overridable in
//                 IX_CONFIG.mediaLabels. Same class as HC-P-S7-16.
//     HC-P-S10-4  Link classes: which answers count as "turned away"
//                 (401, 403, 429, no answer in 8 s). Page rule, here once.
//   Includes all of v1.0.33.
// ============================================================
//
// ============================================================
// v1.0.33 (IPP Build S9, 11 Oct 2026) — facts for the new Compile step.
//   Read-only, as always: this Worker reports, it never changes a record
//   or an image. /plan-board slots gain what the Compile tiles need, and
//   the board gains a compile block. Nothing else changed.
//
//   1 · The pre-check of Scenario 206 v1.44's three tests, per slot:
//         compile { state, lane, why }
//           state  'compiles' | 'left-out' | 'not-email' | null
//           lane   'heavy' | 'light' | null
//           why    plain words when left out, else null
//       The tests, read from 206 v1.44's blueprint (modules 165, 280,
//       201, 301) on 11 Oct 2026:
//         a. The type is in a lane. Heavy: 165. Light: 280.
//         b. The design's template-file contains "email-<code>-", where
//            <code> is the type's label in lower case (201, 301).
//         c. Heavy lane only, it has content (201): EV at least one event,
//            TXA at least one ad, RE at least one listing, any other heavy
//            type an article. The light lane has no content test.
//       Lanes live in IX_CONFIG, not here (HC-P-S9-1):
//         "compile": { "heavy": [...], "light": [...], "notInEmail": [...],
//                      "codes": { "<label>": "<template code>" } }
//       Labels are the NL-BLOCKS block-type option names as Webflow shows
//       them (first word). codes is only for a label whose template code
//       differs (e.g. a renamed type). notInEmail types (SB) answer
//       'not-email' and never count as left out. Without the key every
//       slot answers compile null and meta.warnings says why. A lane label
//       that is no NL-BLOCKS option is named in meta.warnings.
//   2 · Design facts per slot, labels read from each collection's own
//       schema (never the 32-character ids):
//         blockLabel   the NL-BLOCKS block-type option name (first word)
//         designInfo   { id, name, label, template, templateWeb, missing }
//                      label = the DESIGNS block-type option name
//         designFits   true when designInfo.label equals blockLabel,
//                      false when both are set and differ, else null
//   3 · List items, for list slots (Events, Real Estate, Text Ad):
//         items  event   { id, name, start, photo }   start = event-start
//                re      { id, name, photo }          photo = has a picture
//                text-ad { id, name }
//                a reference to nothing: { id, missing: true }
//       Events and listings named only in design-json are now read too
//       (before, only the asset-event and asset-re fields were read).
//   4 · Article assets gain ogSrc: the article's
//       main-image-ulc-link---1-1-ratio, the field 206 module 25320 takes
//       for the share image and the archive image. null when empty.
//   5 · board.compile { configured, heavy, light, notInEmail, designAudit }
//       designAudit lists every live DESIGNS row whose label and
//       template-file disagree: [{ id, name, label, template }]. That has
//       happened once (Around Town recorded as GR, corrected to AT).
//   HARDCODING
//     HC-P-S9-1  The compile lanes, in IX_CONFIG.compile. They mirror 206's
//                gate lists (HC-P-S8-4) until 206 reads them too. By design.
//     HC-P-S9-2  New slugs: DESIGNS block-type; EVENTS event-start and
//                event-hero-image-ulc-link-ev-1-only; RE property-image-link;
//                ARTICLES main-image-ulc-link---1-1-ratio. Same class as
//                HC-P-DW1-2 (read from 206's own mappings).
//   Includes all of v1.0.32.
// ============================================================
//
// ============================================================
// v1.0.32 (10 Oct 2026) — newsletter status for Publish.
//   Ruled 10 Oct (Jeff): Publish writes the newsletter's Publishing
//   Status, and the Pub Plans tab colours Next by it.
//   /plan-board publish gains
//     fields.status / types.status / newsletters[].values.status
//                 NEWSLETTER publishing-status (the option id)
//     statusIds { draft, readyToPublish, publishNextAsCurrent }
//                 option ids read from the NEWSLETTER schema by label.
//                 A label not found is null and a warning; nothing is
//                 typed here.
//   IX_CONFIG KEY ADDED (optional; defaults shown)
//     publishStatusLabels { draft: "Draft", readyToPublish: "Ready to Publish",
//                           publishNextAsCurrent: "Publish Next as Current" }
//   HC-P-S7-16  those three default labels. Open, same class as HC-P-IPP2-2.
//   Includes all of v1.0.31.
// ============================================================
//
// ix-issue-data-v1.0.31.js
// ============================================================
// v1.0.31 (10 Oct 2026) — Add an edition.
//   Ruled 10 Oct (Jeff): an edition is the same issue sent again, a week
//   later or to other towns. It shares the issue's articles and layout;
//   its ads, sponsors, events, listings and greeting are its own.
//   /clone-rows gains  &edition=1. With it, every row is copied as a
//   clone copies it (position, block and asset type, design, section
//   text, articles), then these are emptied:
//     fields      IX_CONFIG.clone.editionClear
//                 default asset-ad, asset-ad-sponsor, paid-by-customer,
//                 asset-event, asset-re, block-greeting-title,
//                 block-greeting-paragraph, block-greeting-supershort
//     design-json IX_CONFIG.clone.editionClearLists
//                 default evEvents, reListings, txaAds
//   Nothing is marked for approval and no events are dropped: there is
//   nothing left to approve or drop. Without &edition=1 nothing changes.
//   HC-P-S7-13  the two edition defaults above (field slugs and
//               design-json keys). Open, same class as HC-P-S7-12.
// ============================================================
//
// ============================================================
// v1.0.30 (10 Oct 2026) — Submit to Vendor and Vendor Status, by hand.
//   Ruled 10 Oct (Jeff): for now step 4 is copy and paste (Jeff sends the
//   vendor email himself from Outlook) and step 5 is tick boxes he sets.
//   1 · publish.fields/types/values gain stepState ('publish-step-state',
//       existing Plain text field, "Publish-tab lifecycle storage"). The
//       page keeps its tick boxes there as JSON; no new field.
//   2 · publish.vendor { email, name, signoff } from IX_CONFIG.vendor (one
//       vendor for every title, a platform setting). Missing keys are null
//       and a warning; nothing about the vendor is typed in this Worker.
//   3 · NEW GET /email-html?n=<NEWSLETTER id>  (same origin rule as
//       /plan-board) answers the saved email HTML (email-render-html, else
//       web-render-html) as a download named <issue>-email.html, so the page
//       can hand Jeff the file to attach. 409 when nothing is saved yet.
//   Includes all of v1.0.29 (never deployed on its own).
//
// v1.0.29 (10 Oct 2026) — the Publish tab, steps 1 to 3.
//   Ruled 7 Jun (Δ-66) and 10 Oct (Jeff): the send settings are flat
//   NEWSLETTER fields edited on Publish; zip codes and the default
//   sectors are set once on the title (TITLES-ADMIN).
//   1 · /plan-board gains  publish {
//         fields { subject, preview, volume, sendAt, sectors, issueDate,
//                  authorizedAt, greetTitle, greetPara, greetShort, closing,
//                  ogImage, archiveImage }      NEWSLETTER slugs (JOIN.publish)
//         types  { same keys }                  Webflow field types from the
//                                               NEWSLETTER schema, null if
//                                               the field does not exist
//         title  { zips, sectorsDefault, has:{ zips, sectorsDefault } }
//                                               from TITLES-ADMIN (JOIN.publish.ta)
//         newsletters [{ id, name, slug, values:{ same keys } }]
//         error }
//       Same NEWSLETTER items the Splash tile already reads (no extra item
//       calls; one cached schema read). A field missing from a schema is a
//       warning and its type is null, so the page can say exactly which
//       field to create.
//   2 · NEW GET /link-check?n=<NEWSLETTER id>[&fresh=1]  (same origin rule as
//       /plan-board). Reads the newsletter's email-render-html, else its
//       web-render-html, takes every http(s) link (max 80, de-duplicated),
//       and asks each one (HEAD, then GET when HEAD is refused; 8 s each,
//       6 at a time, redirects followed). Answers
//         { ok, source:'email'|'web', checked, failed,
//           links:[{ url, text, status, ok, utm:{...} }], common:{ utm } }
//       utm holds every utm_* parameter on the link; common lists the ones
//       every link shares. Cached 10 minutes per newsletter unless fresh=1.
//   Slugs confirmed against WLN-998C on 10 Oct: email-subject,
//   email-preview, send-volume, send-time, publish-date,
//   final-send-authorized-at, newsletter-greeting-title,
//   entry-paragraph-for-each-newsletter, super-short-greeting, closing-note,
//   main-image-for-og, archive-page-image. NEW fields Jeff creates:
//   NEWSLETTER send-sectors; TITLES-ADMIN send-zip-codes,
//   send-sectors-default (all Plain text).
//
// v1.0.28 (9 Oct 2026) — section sponsors on Revenue.
//   Jeff, 9 Oct: a sponsor set on the PubPlan is for that issue only. On
//   the existing render path that is the block field asset-ad-sponsor
//   (a CUSTOMERS reference, as /issue-data has always read it): 206 v1.44
//   shows f_sponsorName from it, x_hasSponsor when it names someone, and
//   f_sponsorAd = the sponsor's active banner, else the customer's
//   default-paid-ad-ulc-link. So a section sponsor for one issue is that
//   field set on every block of the section in this issue.
//   1 · /plan-board slots answer
//         section   { id, name, from } — the slot's section, found exactly
//                   as /issue-data finds it for 206: the article's
//                   section, else the design-json cascade (block, plan,
//                   title, publisher; types.<TYPE>.sectionId). null when
//                   none. from = 'article' | 'block' | 'plan' | 'title' |
//                   'publisher'.
//         sponsor   { id, name } from asset-ad-sponsor, or null.
//   2 · adFields.sponsor  the NL-BLOCKS field to write ('asset-ad-sponsor').
//       The page types no field name.
//   3 · sponsorsMax  IX_CONFIG.sponsorsMax (a whole number), else null.
//       null means no cap. No number is typed into this Worker or the page.
//   4 · /issue-data activeBannerAds now covers this issue's sponsors as
//       well as its payers, so f_sponsorAd finds the sponsor's active
//       banner instead of falling back to default-paid-ad-ulc-link
//       (retirement scheduled, Sponsor & Paid §03).
//   A sectionId that is not in SECTIONS is a warning; the slot answers
//   section null. Nothing else changed.
//
// v1.0.27 (9 Oct 2026) — the Splash tile on Revenue.
//   /plan-board also answers
//     splash  { newsletters: [ { id, name, source, current, resolver } ],
//               house, fields, error }
//       newsletters  every NEWSLETTER whose publication-plan is this plan
//                    (normally one). Found in the cached list; when the
//                    cached list has none, the list is read fresh once,
//                    so a newsletter made a minute ago is still found.
//                    Each one is then read fresh, by id.
//       source       'paid' when the NEWSLETTER's splash-ad-image is set,
//                    else 'house' when the title has a Splash house ad,
//                    else 'none'. The same rule /splash uses.
//       current      { image, go, name } as typed on the NEWSLETTER now.
//       resolver     this Worker's own /splash?n=<id>. The page calls it
//                    with fresh=1 after a save so the splash page shows
//                    the change at once instead of after the cache time.
//       house        the title's Splash house ad as /splash picks it (most
//                    recently updated wins): { id, name, image, image2, go }
//                    or null.
//       fields       { image, go, name }: the NEWSLETTER field names to
//                    write, from JOIN.splash. The page types none.
//       error        why the newsletters could not be read, else null.
//   adPool entries also carry splash (splash-ad-link--get, null when
//   empty), so the shelf can offer ads that have a splash picture.
//   Nothing else changes.
//
// v1.0.26 (9 Oct 2026) — unapproved ads in the pre-compile check.
//   /issue-check also answers
//     unapproved  [{ position, id, name }] for every block whose
//                 approval field (IX_CONFIG.clone.ackField, default
//                 "needs-approval") still reads the pending value
//                 (IX_CONFIG.clone.ackPending, default "yes") AND holds
//                 an ad. name is the ad's name. Sorted by position.
//                 Empty list when there are none; on a wouldStop answer
//                 it is null (the data stops first).
//   Ruling (Jeff, 9 Oct 2026): an unapproved ad WARNS at Compile, it
//   does not block. Publish v1.5 shows the warning.
//   Nothing else changes.
//
// v1.0.25 (9 Oct 2026) — the Revenue tab's ad shelf (Revenue light).
//   /plan-board also answers
//     adPool    every ADS item for this plan's title (its 'titles'
//               reference holds the plan's TITLES-ADMIN id), not draft,
//               not archived, sorted by customer then name:
//               { id, name, customerId, customer, type, status,
//                 houseKind, house, banner, redirect }
//               type / status / houseKind are the option LABELS from
//               the ADS schema, never ids. house is true when the ad
//               has a House Kind. banner is 'banner-ad-link' (null when
//               empty: the page shows it but will not place it).
//     adFields  { ad, approval, approvalPending } — the NL-BLOCKS field
//               names the page writes: the ad reference ('asset-ad') and
//               the clone approval field (IX_CONFIG.clone.ackField,
//               default "needs-approval", pending value "yes"). The page
//               types neither.
//   No OBLIGATIONS yet (ruled 9 Oct: Revenue light first).
//   Nothing else changed.
// ============================================================
//
// v1.0.24 notes follow.
// ============================================================
// v1.0.24 (9 Oct 2026) — /clone-rows can write the real ids.
//   126 v2.3 swapped the tokens __NEWPLAN__ / __NEWNL__ with Make's
//   replace() and a /regex/g, which Make's editor would not parse.
//   /clone-rows now also takes
//     &newPlanId=<PLAN id>&newNlId=<NEWSLETTER id>
//   and, when they are given, writes them straight into every row body.
//   126 asks twice: once before anything is created (is there anything
//   to copy?) and once after the plan and newsletter exist (the batch,
//   with the real ids). No replace() in Make. Tokens remain the answer
//   when the ids are not given. Nothing else changed.
// ============================================================
//
// v1.0.23 (9 Oct 2026) — Clone, the new-model way.
//   Clone was legacy 103-CLONE, which copies the seven old picker
//   records and never writes NL-BLOCKS, so a clone had an empty Picker.
//   Clone now runs through Scenario 126 beside + Add a PubPlan, and
//   asks this Worker for the source issue's rows:
//     NEW GET /clone-rows?sourcePlanId=<PLAN id>&newName=<issue name>
//                        &newDate=<publication date>
//     Header X-IX-Key: <shared secret>   (Make keychain ix-issue-data)
//     -> { ok:true, mode:"clone", sourcePlan:{id,name,date},
//          rowCount, rows:[{position, blockType, assetType, needsAck, droppedEvents}],
//          dropped:[{position, eventId, name, lastDate}], undated:[...],
//          ackCount, planDesignJson, planDesignJsonQuoted, droppedJson,
//          batchLiteral, meta }
//   With no sourcePlanId the route answers { ok:true, mode:"add",
//   rowCount:0 } and does nothing, so 126 can call it on every run.
//
//   A clone is the WHOLE issue: every NL-BLOCKS field of every row is
//   copied as it stands (contents, designs, banners, Greeting words),
//   except
//     - identity: slug, self id, the print allocation link
//       (IX_CONFIG.clone.dropFields), name -> <newName>-b<position>,
//       publication-plan -> the new plan, newsletter -> the new
//       newsletter (when the source row had one), stage -> planning;
//     - EVENTS that have ended: an event whose last date (event-end,
//       else event-start) falls before newDate is left out of the row,
//       from design-json evEvents and from asset-event. The answer
//       names each one in `dropped`, so the page can say so. An event
//       with no date is kept and named in `undated`.
//   Rows holding an ad (asset-ad or asset-ad-sponsor) are written with
//   the approval field (IX_CONFIG.clone.ackField, default
//   "needs-approval") set to "yes": the new issue shows them salmon
//   until someone says yes, this ad runs again. If NL-BLOCKS has no such
//   field the clone still runs and meta.warnings says so.
//
//   The new plan and newsletter do not exist yet when 126 asks, so each
//   row body carries the tokens __NEWPLAN__ and __NEWNL__, which 126
//   replaces. batchLiteral is the 124 batch, already escaped to sit
//   inside a JSON string, because Make has no JSON-escape function.
//
//   /plan-board slots gain:
//     design     the row's DESIGNS id, or null (owed since IPP S7)
//     needsAck   true when the row's acknowledge field is "yes"
//
// IX_CONFIG KEY ADDED IN v1.0.23 (optional; defaults shown)
//   clone { dropFields: ["slug","self-nlb-item-id","asset-allocation-id"],
//           ackField: "needs-approval", ackPending: "yes",
//           eventLastDate: ["event-end","event-start"],
//           stageName: "planning" }   (stage option looked up by name)
//   HC-P-S7-12  the clone defaults above (field slugs). Open, same class
//               as HC-P-DW1-2.
// ============================================================
//
// ============================================================
// v1.0.22 (9 Oct 2026) — every hydrated row is born with its design.
//   Scenario 126 (Hydrate Issue on +Issue) made each row of a new issue
//   from the title's Default Layout, which names only a type and a
//   position, so every row was born with no design and 206 left the
//   single-design types out (WLN-998's Greeting, b2). 126 now asks:
//     NEW GET /block-designs?taId=<TITLES-ADMIN id>
//     Header X-IX-Key: <shared secret>   (Make holds it; same as 206)
//     -> { ok:true,
//          byHash: { "<NL-BLOCKS block-type option id>": "<DESIGNS id>" },
//          byType: { GR: { id, name }, EV: {...}, FA: null, ... },
//          meta }
//   Same lookup as v1.0.21's Add (withDesigns), unchanged: the title's
//   design-json types.<TYPE>.defaultDesign first, else the one live
//   DESIGNS row that fits the type. A type with several designs (FA, TS)
//   answers null: the Layout tab chooses those. byHash holds only the
//   types that resolved, so 126 maps with get() and an unresolved type
//   comes back empty, which 124 writes as no design, as before.
//   Every IX_CONFIG.blockTypes label is answered; no type is named here.
//   Nothing else changed.
//
// v1.0.21 (8 Oct 2026) — a list slot is born with its design.
//   /plan-board's addTypes entries for a typed section (EV, RE, TXA ...)
//   now also carry the design that block type always uses:
//     addTypes.<key> = { assetType, blockType, designId, designName }
//   designId/designName are null for an untyped section (Article: the
//   Layout tab chooses FA/TS/LBP and its design there).
//   How the design is found, per title, with nothing named in code:
//     1. The title's design-json types.<TYPE>.defaultDesign (a DESIGNS
//        item id), when set. The operator's override.
//     2. Otherwise the one DESIGNS row this title may use (titles empty
//        = every title, or naming this title; a row restricted to this
//        title beats a global one) that is live (not draft, not
//        archived), has a web-template-file, and whose template-file
//        passes Scenario 206's own guard: contains "email-<type>-".
//        The legacy EV Featured/List/Callout rows have no web template,
//        so EV resolves to the one Events row.
//   None or more than one candidate: designId null, and meta.warnings
//   names the candidates. The Picker then says the slot will have no
//   design. Read-only; nothing else changed.
//   HARDCODING: HC-P-S7-8 the DESIGNS slugs in JOIN.design (same class
//   as HC-P-DW1-2). HC-P-S7-9 the "email-<type>-" test copies 206's
//   guard (R2, D19); if the guard changes, this changes with it.
//   HC-P-S7-10 the design-json key types.<TYPE>.defaultDesign. Open.
//
// v1.0.20 (8 Oct 2026) — Create from print, P1.5 (compare with print).
//   NEW GET /article-print?articleId=<ARTICLES id>
//     -> { ok:true, items:[{ allocationId, printTitle, section, page,
//          pdfPage, pdfUrl, issueName, issuePages, byline }], meta }
//   The ALLOCATIONS rows whose asset-article names this article: the
//   print item(s) it was built from. The Asset Form uses it to show the
//   print page beside the body. Newest issue first. Empty items when the
//   article did not come from print. Same origin rule as /plan-board.
//   Read-only. Nothing else changed.
//
// INBXIFY · Cloudflare Worker · ix-issue-data
// One call returns every record an issue needs, already joined.
// Data Worker step 1 (D152). Replaces 206's per-row Webflow lookups.
//
// v1.0.19 (8 Oct 2026) — Create from print, P1. /plan-board's
//   allocations[] carry four more values the print review already writes
//   to ALLOCATIONS, so Create from print can match Intake files against
//   the printed article:
//     byline       ALLOCATIONS `byline`, "" when empty
//     imageCount   ALLOCATIONS `image-count`, 0 when empty
//     issueName    ALLOCATIONS `print-issue-name`, "" when empty
//     issuePages   ALLOCATIONS `print-issue-pages`, null when empty
//   Read-only. Nothing is removed or renamed. Field slugs join JOIN.alloc
//   (HC-P-IPP2-1, the existing ALLOCATIONS slug list).
//
// v1.0.18 (8 Oct 2026) — IPP Build S7, slice 4 (fill Events and Real
//   Estate from the Picker). /plan-board gives each list slot (asset type
//   whose slotAccepts value is "list") one more object, so the Picker can
//   write the list without wiping the block's design settings:
//     slots[].list  { key, ids, from, designJson, jsonOk }
//       key         the design-json key that holds the list, as 206 reads
//                   it: event "evEvents", re "reListings", text-ad "txaAds"
//                   (LIST_KEYS, HC-P-S7-7)
//       ids         the ids 206 will render, in order (same as listCount)
//       from        "design-json" | "reference" (the old single-reference
//                   fallback 206 still honours) | "none"
//       designJson  the block's design-json exactly as stored, "" if empty.
//                   Scenario 127 replaces the whole field on write, so the
//                   Picker sends this back with only the list key changed.
//       jsonOk      false when the stored design-json is not valid JSON.
//                   The Picker must not write over it.
//   listCount is unchanged. Nothing is removed or renamed.
//
// v1.0.17 (8 Oct 2026) — IPP Build S7 (Allocator catch-up). /plans also
//   answers `sections`, the same checked IX_CONFIG.sections list that
//   /plan-board answers, so the Allocator (ta-cadence-board v0.7.14) reads
//   lock AND sections from this Worker and nothing from a TA_CONFIG copy
//   (ruled 7 Oct: one source of truth).
//     sections   [{ key, label, assetType, allocationTypes }] or null with a
//                warning, exactly as /plan-board. Checked against the
//                ALLOCATIONS type options when IX_CONFIG.collections.
//                allocations is set; without it the list is still answered
//                and the check is skipped with a warning.
//   sectionsOf no longer warns about a section's assetType when
//   IX_CONFIG.assetTypes is absent (/plans does not require it; /plan-board
//   does, so nothing changes there). Nothing is removed or renamed.
//   No new hardcoding.
//
// v1.0.16 (7 Oct 2026) — IPP Build S6 (Allocations ledger). Nothing is
//   removed or renamed.
//   1 · A tile can hold a print item before its article exists (the hollow
//       green state). NL-BLOCKS gains a Plain text field 'asset-allocation-id'
//       holding the ALLOCATIONS item id. Plain text, not a Reference: NL-BLOCKS
//       has no Reference fields left (ruled 7 Oct 2026).
//         slots[].allocation  { id, printTitle, type } or null. A stored id
//                             that is not an ALLOCATIONS item answers
//                             { id, missing:true } and is named in
//                             meta.warnings.
//         allocations[]       an ALLOCATIONS row held by a tile of this plan
//                             through that field now counts as in the plan
//                             (the newsletter is the truth, as in v1.0.15).
//         placement           gains via: 'asset' when the linked article,
//                             event or listing sits in a tile, 'allocation'
//                             when a tile holds the row's id instead. The
//                             asset wins when both are true.
//         blockFields         { allocation: "asset-allocation-id" }. The IPP
//                             sends it as the assetField of Scenario 124's
//                             fill and clear ops; no slug is typed into the
//                             page. 124 v2.14 needs no change: fill and clear
//                             already take any field name and echo its value.
//       Missing field on NL-BLOCKS: named in meta.warnings, every allocation
//       field answers null, nothing else changes.
//   2 · One section list (S6 ruling 1). IX_CONFIG.sections, in order:
//         [{ "key": "articles", "label": "Articles", "assetType": "article",
//            "allocationTypes": ["article", "other"] }, ...]
//       Shared vocabulary only. It decides which rail section an allocation
//       sits in and nothing else: the Content Controller stays operator-set.
//         sections            the list, checked, or null with a warning
//         allocations[].sectionKey  the section whose allocationTypes holds
//                             the row's type; null when none does (print ads
//                             and house ads sit in no section, so the rail
//                             leaves them off with no exclusion list)
//       A type in two sections, a duplicate key, or an assetType that is not
//       in IX_CONFIG.assetTypes is named in meta.warnings. A type in two
//       sections answers sectionKey null (never guessed).
//   3 · Locked plans (S6 ruling 4). IX_CONFIG.lockedPlanStatuses, e.g.
//       ["Locked"]. /plan-board answers plan.locked; /plans answers locked on
//       every plan. true / false, or null with a warning when the key is not
//       set. Kept apart from openPlanStatuses, which decides what Assign
//       offers.
//   HARDCODING (provisional): 'asset-allocation-id' joins JOIN.block
//   (HC-P-IPP2-1 class). Section and lock values live in IX_CONFIG
//   (HC-P-DW1-1 class, by design).
//
// v1.0.15 (7 Oct 2026) — PLACED MEANS ALLOCATED. /plan-board's allocations
//   now also include an ALLOCATIONS row whose article sits in this plan's
//   NL-BLOCKS even when its publication-plans does not name the plan
//   (Inside This Issue on WLN-998). Same rule as the Allocator v0.7.11:
//   the newsletter is the truth. Such a row carries recorded:false; every
//   other row recorded:true. Nothing else changes.
// v1.0.14 (7 Oct 2026) — every /plan-board allocation carries `plans`: the
//   ids of ALL the PubPlans that ALLOCATIONS row is assigned to, not just
//   this one. The Picker needs it to free an allocation when a slot is
//   emptied: it writes the row's plans minus this plan back through 103B,
//   so the Allocator shows the row unassigned. Additive; nothing removed.
// v1.0.13 (6 Oct 2026) — IPP Build S4, slice 3 (Link). Nothing is removed
//   or renamed.
//   1 · /plan-board answers
//         linkFields         { article: "asset-article", event: "asset-event",
//                              re: "asset-re", ad: "asset-ad" }
//                            The ALLOCATIONS fields 103B `link` writes, from
//                            JOIN.alloc. The IPP sends these; no slug is
//                            typed into the page.
//         loosePositionFrom  IX_CONFIG.loosePositionFrom, the one place the
//                            loose-row position lives (IA10, ruled 6 Oct:
//                            Worker only, no TA_CONFIG copy).
//   2 · NEW GET /plans?titleAdminId=<TITLES-ADMIN id>[&fresh=1]
//         -> { ok:true, plans, loosePositionFrom, meta }
//       plans  this title's PUBLICATION PLAN rows, newest date first:
//                { id, name, date, planningStatus, open }
//              planningStatus is the option's name (no hashes).
//              open is true when that name is in IX_CONFIG.openPlanStatuses
//              (e.g. ["In Progress"]), false when not, and null for every
//              plan, with a warning, when the key is not set.
//              A name in openPlanStatuses that the schema does not have is
//              named in meta.warnings.
//       The Asset Library's Assign list and the Allocator read this
//       instead of page elements and typed numbers (closure S3 §07 item 1,
//       HC-P-IPP3-8, IA10). The plan list comes from the 10-minute cache;
//       fresh=1 skips it.
//       ACCESS  Same as /plan-board: only origins in IX_CONFIG.allowedOrigins.
//   HARDCODING: none new. The planning-status slug was already in
//   JOIN.planBoard (HC-P-IPP2-1 class).
//
// v1.0.12 (6 Oct 2026) — /plan-board gives what the IPP needs to write
//   (IPP Build S3, slice 2). Nothing is removed or renamed.
//   1 · writeIds  { assetType: { article: "<option id>", ... },
//                   blockType: { EV: "<option id>", RE: "<option id>", ... } }
//       The same IX_CONFIG.assetTypes and IX_CONFIG.blockTypes, turned
//       around (key -> option id). One-tap Add writes these through
//       Scenario 124 create, so no option id is typed into the IPP.
//       A key that appears twice in IX_CONFIG is named in meta.warnings
//       and left out (never guessed).
//   2 · The Greeting row. A slot whose block type is GR also answers
//       greeting { title, paragraph, supershort } from NL-BLOCKS
//       block-greeting-title, block-greeting-paragraph and
//       block-greeting-supershort. The IPP's Greeting card reads and
//       updates THIS row, instead of a hidden list the page never
//       rendered (which made every Greeting Save create a second GR row).
//       A missing field in the NL-BLOCKS schema is named in meta.warnings.
//   3 · addTypes (optional IX_CONFIG.addTypes, HC-P-IA-10). What a one-tap
//       Add makes in each Picker section, as asset type key and block
//       type label:
//         "addTypes": { "article": "", "event": "EV", "re": "RE" }
//       "" means the block type stays empty (an Article; the Layout tab
//       types it). Answered as addTypes: { article: { assetType:
//       "article", blockType: "" }, ... }. A key with no option id in
//       writeIds is left out and named in meta.warnings. Without the key
//       the answer is addTypes: null with a warning, and the IPP shows
//       no Add tile (it never guesses what to make).
//   4 · Paid on allocation lines. Each allocation also answers
//         customer      ALLOCATIONS suggested-customer (text), or null
//         paidOverride  "paid" | "not-paid" | null (paid-override)
//         paidNote      paid-note, or null
//         paid          the rule (D-CB-7): an Article with a Customer is
//                       paid; a hand override wins either way. The same
//                       rule the Allocator and the Intake Review use.
//   HARDCODING: the new slugs join JOIN.block and JOIN.alloc
//   (HC-P-IPP2-1, same class as HC-P-DW1-2). The rule's word "article"
//   is the Allocator's own type word (HC-P-IPP3-1, by design).
//
// v1.0.11 (6 Oct 2026) — /plan-board gives the title's page slug.
//   plan gains titleSlug: the TITLES-ADMIN record's slug, which is the
//   last part of its T-A page address (/title-admin/<slug>). The IPP's
//   Close Plan and Return builds its link from it instead of guessing
//   (the old guess, /title-admin?ta=<id>, answered 404). null, with a
//   warning, when the plan has no title. Nothing else changed.
//
// v1.0.10 (6 Oct 2026) — /plan-board names the title (IPP Build S2).
//   plan gains titleName: the TITLES-ADMIN record's name, read from the
//   cached TITLES-ADMIN list (fresh=1 refreshes it). The IPP header shows
//   it instead of a name typed into the page embed (HC-P-IPP2-6). A plan
//   with no title, or one pointing at a missing record, answers
//   titleName null and says so in meta.warnings.
//   Needs IX_CONFIG.collections.titles (already set). Nothing else changed.
//
// v1.0.9 (6 Oct 2026) — GET /plan-board for the IPP Picker (IPP Build S2,
//   slice 1, IA4). Scoping: IPP-Allocations-Scoping-v0_5.md §08.
//     GET /plan-board?planId=<PUBLICATION PLAN id>[&fresh=1]
//     -> { ok:true, plan, slots, loose, allocations, accepts, meta }
//   plan         { id, name, date, titleAdminId, planningStatus }
//                planningStatus is the option's name, read from the
//                PUBLICATION PLAN schema (no hashes typed here).
//   slots        NL-BLOCKS rows of this plan below loosePositionFrom, in
//                position order:
//                  { id, position, slotKey, assetType, blockType, endGroup,
//                    blockText, asset, listCount }
//                assetType  key from IX_CONFIG.assetTypes ("article", "ad",
//                           "text-ad", "re", "event", "other"), or null.
//                           A row with none, or with an option not in
//                           IX_CONFIG.assetTypes, is null and named in
//                           meta.warnings. Nothing is guessed (v0.4).
//                blockType  label from IX_CONFIG.blockTypes (FA, TS, LBP,
//                           ...), "" when the row has none (an untyped
//                           Article), null when the option is not in
//                           IX_CONFIG.blockTypes (warned).
//                asset      { kind, id, name, customer, thumb } or null.
//                           Read from the field IX_CONFIG.slotAccepts
//                           names for the row's asset type. customer is
//                           the article's Customer (associated-business-coc)
//                           or the ad's advertiser; null when none.
//                listCount  for asset types whose slotAccepts value is
//                           "list" (Events, Real Estate, Text Ad): how many
//                           items the row's list holds. null otherwise.
//   loose        NL-BLOCKS rows of this plan at loosePositionFrom or above:
//                  { id, position, asset: {kind, id, name, customer} | null }
//   allocations  ALLOCATIONS rows whose publication-plans include this plan,
//                minus hidden dispositions, in page order:
//                  { id, printTitle, section, page, pdfPage, pdfUrl, type,
//                    disposition, asset: {kind, id, name} | null,
//                    placement: {blockId, position, loose} | null }
//                type and disposition are the option names, written as
//                the page writes them ("print-ad", "not-for-newsletter").
//                asset null means no article is linked (a salmon line).
//                placement is the NL-BLOCKS row of this plan that holds
//                the linked asset, including inside an Events or RE list.
//   accepts      IX_CONFIG.slotAccepts, as stored.
//   writeIds     (v1.0.12) { assetType: {key: option id}, blockType: {label: option id} }
//   addTypes     (v1.0.12) { section key: { assetType, blockType } } or null
//   Freshness    NL-BLOCKS and ALLOCATIONS are listed fresh on every call.
//                Articles, events and listings are read by id, fresh.
//                ADS, CUSTOMERS and the schemas come from the 10-minute
//                cache; fresh=1 skips it.
//   ACCESS       Same as /issue-check: no X-IX-Key, only origins in
//                IX_CONFIG.allowedOrigins. Answers names and ids, never
//                article bodies.
//   Two checks for the BL to LBP rename (slice 0, item 3): a block-type
//   option whose name in Webflow differs from its IX_CONFIG.blockTypes
//   label, and an asset-type option missing from IX_CONFIG.assetTypes,
//   are both named in meta.warnings.
//   /issue-data, /issue-check and /splash are unchanged.
//
// v1.0.8 (4 Oct 2026) — GET /issue-check for the Compile button (Compile
//   Control S1, Priority Work rows 53 and 55).
//   The IPP's Publish view asks this route before anyone clicks Compile:
//     GET /issue-check?contextNlId=<NEWSLETTER id>&parentId=<PLAN id>
//     -> { ok:true, wouldStop, lastCompile, unpublished, unpublishedError,
//          notes, meta }
//   wouldStop    null, or { status, message }: the exact stop 206's first
//                step would hit. It runs the same buildIssue, through the
//                same cache, with the same ids, so the answer matches the
//                next compile (D207). Template problems are only found by
//                the render Worker, at compile time.
//   lastCompile  { sizeKb, limitKb, over } from the NEWSLETTER's
//                'email-size-kb' (written by 206, D218). sizeKb null means
//                never compiled. limitKb and over come from
//                IX_CONFIG.emailLimitBytes; without it both are null.
//   unpublished  [{ kind, name, id, state, positions }] for every record
//                the issue's blocks use, in the collections named by
//                IX_CONFIG.checkPublished. readMode is 'staged', so the
//                compile INCLUDES these edits; the record's own web page
//                does not show them until it is published.
//                  state 'draft'    never published, or set to draft:
//                                   its web page does not exist yet
//                  state 'edited'   changed since it was last published
//                  state 'archived' archived but still used
//                Without IX_CONFIG.checkPublished: unpublished null and
//                unpublishedError says so (never a silent empty list).
//   notes        the build's own warnings (meta.warnings): references that
//                point at nothing, bad design-json, and so on.
//   ACCESS: no X-IX-Key (a browser page cannot hold the secret). Only
//   origins listed in IX_CONFIG.allowedOrigins are answered; anything
//   else gets 403. This stops other web pages, not someone in a terminal.
//   The answer holds record names and ids, never field content.
//   Lists are read from the 10-minute cache like a compile, so an edit to
//   an ad or a customer can take up to cacheSeconds to show here.
//   /issue-data and /splash are unchanged.
//
// v1.0.7 (4 Oct 2026) — the splash times (Clean-Up S2).
//   /splash (both routes) also answers timing { ms, msNoAd } from the same
//   tokens file: splash-ms (the whole splash with an ad) and splash-ms-no-ad
//   (with none). Platform defaults in ix/email-tokens-v18.json: 6960 and
//   3000. Each must be whole milliseconds from 1000 to 20000. A problem
//   gives timing null and timingError; colours and ads are answered as
//   before. Nothing else changed.
//
// v1.0.6 (4 Oct 2026) — the splash page's colours (Clean-Up S2, HC-P-CU1-4).
//   /splash also answers colors: the title's splash colours, read from the
//   title's tokens file (TITLES-ADMIN 'email-tokens-file', the same file the
//   render Worker reads), merged with the files it extends and with every
//   '@name' resolved, exactly as the render Worker does it:
//     colors { bg, accent, ink, tileBg, tileBorder }
//       from splash-bg, splash-accent, splash-ink, splash-tile-bg,
//       splash-tile-border (platform defaults in ix/email-tokens-v17.json)
//   Each must be a hex colour (#abc or #aabbcc). If the field is empty, a
//   file cannot be read, or a colour is missing, colors is null and
//   colorsError says why; the logo and the ad are still answered, so a sold
//   splash ad still shows (in the splash page's neutral look).
//   GET /splash?logo=<url> (no n=) answers only colors, for the long links
//   legacy 106 still writes (they carry the logo, not the issue). The logo
//   is matched to a title by its Uploadcare id against TITLES-ADMIN
//   'title-masthead-ulc-link-for-splash' (what 106 writes) and TITLES
//   'title-logo-url'. Exactly one title must match. Remove this route
//   when 106 retires.
//   Nothing else changed.
//
// v1.0.5 (4 Oct 2026) — a second splash picture for house ads (D220).
//   /splash also answers ad2: the title's Splash house ad's
//   'splash-ad-link-2---get' (empty when not set, and always empty for a
//   paid splash ad). Splash v3.4 shows the first picture, then the second,
//   for half of the ad time each. Nothing else changed.
//
// v1.0.4 (4 Oct 2026) — GET /splash for the splash page (Clean-Up S1, D219).
//   Short splash links: an email link now carries only the issue id and the
//   destination (splash.inbxify.com/?n=<NEWSLETTER id>&to=...). The splash
//   page (v3.3) asks this route what to show:
//     GET /splash?n=<NEWSLETTER id>
//     -> { ok, logo, ad, su, sn, house, source }
//   logo   the title's TITLES 'title-logo-url'
//   ad     the picture: the issue's paid splash ad (NEWSLETTER
//          'splash-ad-image') when sold; otherwise the title's Splash house
//          ad (an ADS item whose 'house-kind' is IX_CONFIG.options
//          .houseKindSplash and whose 'titles' include this title; its
//          'splash-ad-link--get'); otherwise empty (masthead only)
//   su     where a tap goes: 'splash-sponsor-go-url' (paid) or the house
//          ad's 'redirect-link'
//   sn     the paid sponsor's name, or the publisher's name for a house ad
//   house  true for a house ad, so the page never labels it "Sponsored"
//   source 'paid' | 'house' | 'none'
//   Public and read-only: no X-IX-Key, because every value here is already
//   public (it used to travel in every email link). Answers are cached per
//   issue for cacheSeconds. Drafts and archived ADS are skipped; with more
//   than one Splash house ad for a title, the most recently updated wins.
//   /issue-data is unchanged.
//
// v1.0.3 (4 Oct 2026) — the title's TITLES item (Clean-Up S1, M1).
//   context.titleSite is the TITLES item whose 'titles-admin' reference
//   points at this issue's TITLES-ADMIN record (NEWSLETTER 'sector').
//   206 reads public title fields from it, starting with 'title-logo-url'
//   for the splash link. Required (D207): no matching item, or more than
//   one, stops the run with 422. TITLES is a cached list like the others,
//   so fresh=1 refreshes it. Needs IX_CONFIG.collections.titlesSite.
//   Nothing else changed.
//
// v1.0.2 (3 Oct 2026) — a section for blocks without an article (D182).
//   Events, RE and any other block with no article now get block.section
//   from the design-json cascade, so 206 reads their section art and name
//   exactly as it does for a story:
//     block design-json   sectionId, or types.<TYPE>.sectionId
//     plan design-json    types.<TYPE>.sectionId
//     title design-json   types.<TYPE>.sectionId
//     publisher design-json (field 'design-json', when PUBLISHERS has it)
//   <TYPE> is the block's type label (EV, RE, ...), read from
//   IX_CONFIG.blockTypes: { "<NL-BLOCKS block-type option id>": "EV", ... }.
//   A block with an article keeps its article's section. A sectionId that
//   is not in SECTIONS is a warning, not a failure. block.sectionFrom says
//   which level supplied it.
//   Nothing else changed.
//
// v1.0.1 (2 Oct 2026) — paging hardened. Collection size never limits
//   what the Worker sees.
//   1 · A list no longer trusts Webflow's reported total alone. It reads
//       the pages the total implies, then keeps reading while the last
//       page came back full. Only a short page ends a list.
//   2 · The ceiling rises from 5,000 to 10,000 items per listed
//       collection. Past it, the run fails with a plain message. It
//       never answers from part of a list.
//   Nothing else changed.
//
// v1.0.0 (2 Oct 2026) — first build. Decisions D153 to D159.
//
// REQUEST
//   GET /issue-data?contextNlId=<NEWSLETTER id>&parentId=<id>[&fresh=1]
//   Header  X-IX-Key: <shared secret>
//
//   Same two ids 206's webhook receives. parentId is used exactly as
//   206 v1.29 uses it: NL-BLOCKS are kept when `publication-plan`
//   equals parentId, and the PUBLICATION PLAN is parentId unless
//   parentId is the NEWSLETTER's own id, in which case it is the
//   NEWSLETTER's `publication-plan`.
//
//   fresh=1 skips every cache and refills it. Use it on the run
//   after an edit to DESIGNS, ADS, CUSTOMERS, SECTIONS, TITLES-ADMIN,
//   TITLES, PUBLISHERS or PRODUCT LIBRARY.
//
// RESPONSE (200)
//   {
//     ok: true,
//     context: {
//       newsletter, title, publisher, plan,     // Webflow items
//       titleSite,                              // TITLES item (v1.0.3)
//       franchises: [items],                    // PRODUCT LIBRARY items named
//                                               // by any design-json in play
//       activeBannerAds: [{bannerLink, advertiserId, redirectLink}]
//                                               // same shape as 206 module 233,
//                                               // limited to this issue's payers
//     },
//     blocks: [ NL-BLOCK item, plus, one level deep:
//       design, ad, article, section, author, sponsor, payer,
//       re, reAgent, events[], reListings[] (each with .agent and ._opt),
//       txaAds[] (each with .customer) ],
//     meta: { version, readMode, webflowCalls, retries, cached, ms,
//             blockCount, warnings }
//   }
//   Every record keeps Webflow's own shape (id, fieldData, ...). Field
//   names are never changed, so 206's expressions keep their field
//   names and only change where they read from (D153).
//   A reference that is blank, or points at a deleted item, comes back
//   as null (or is left out of a list) and is named in meta.warnings.
//   Blocks keep Webflow's list order, the order 206 has always seen.
//
// FAILURE (D156)
//   Webflow refusing (429) or failing (5xx) is retried with its
//   Retry-After, up to MAX_RETRIES times. If it still fails, the whole
//   response is an error: { ok:false, error, meta }. The Worker never
//   returns an issue with a block quietly missing. Absence (a deleted
//   item) is data; refusal is failure.
//
// CONFIG (Cloudflare dashboard → Settings → Variables and Secrets)
//   WEBFLOW_TOKEN   Secret. Webflow API token, CMS read.
//   IX_KEY          Secret. The value 206 sends in X-IX-Key.
//   IX_CONFIG       Plain text, JSON. Collection ids, two ADS option
//                   ids, cache seconds, read mode. Platform values
//                   (one Webflow site serves every publisher), not
//                   tenant values. HC-P-DW1-1.
//   IX_KV           KV namespace binding (Settings → Bindings). Key
//                   "catalog" holds the block catalog JSON array (v1.0.58).
//                   Optional: without it, IX_CONFIG.catalog is used.
//
// HARDCODING (provisional ids, for the doc-maintenance chat)
//   HC-P-DW1-1  Collection and option ids in IX_CONFIG. By design.
//   HC-P-DW1-2  Reference field slugs in JOIN below. Open.
//   HC-P-DW1-3  Cache lifetime in IX_CONFIG.cacheSeconds. By design.
//   HC-P-CU2-1  Token file address (repo, branch, templates/) typed in
//               TOKENS_CDN, the same as the render Worker's CDN. By design
//               (one platform repo).
//   HC-P-CU2-2  The splash token names in SPLASH_COLOR_TOKENS and
//               SPLASH_TIME_TOKENS, and the 1000-20000 ms range. By design
//               (platform names; values live in the token files).
//   HC-P-CC1-8  IX_CONFIG.emailLimitBytes repeats the render Worker's
//               EMAIL_WARN_BYTES (95 KB = 97280). Must be changed in both.
//               By design until the render Worker can answer it.
//   HC-P-CC1-9  The English kind names in CHECK_KINDS. By design (copy).
//   HC-P-DW2-1  KV binding name IX_KV and key name "catalog". By design
//               (platform infrastructure names). v1.0.58.
//   HC-P-DW2-2  DESIGNS slug "swatch" in JOIN. Same class as HC-P-DW1-2.
//
// IX_CONFIG KEYS ADDED IN v1.0.8 (all optional; /issue-check says what
// is missing rather than guessing)
//   allowedOrigins   ["https://inbxify.com","https://www.inbxify.com"]
//                    Without it /issue-check answers 403 to everyone.
//   checkPublished   ["articles","events","re","customers","ads"]
//                    Which kinds of record are checked for unpublished
//                    edits. Any of the keys in CHECK_KINDS.
//   emailLimitBytes  97280
//
// IX_CONFIG KEYS ADDED IN v1.0.9 (for /plan-board; it says what is
// missing rather than guessing)
//   collections.allocations   ALLOCATIONS collection id. Required.
//   assetTypes        { "<NL-BLOCKS asset-type option id>": "article", ... }
//                     One line per option. Keys used by the IPP:
//                     article, ad, text-ad, re, event, other. HC-P-IA-12.
//   slotAccepts       { "article": "asset-article", "ad": "asset-ad",
//                       "text-ad": "list", "re": "list", "event": "list",
//                       "other": "" }  HC-P-IA-4.
//   loosePositionFrom 900. Rows at or above it are loose rows. HC-P-IA-3.
//   hiddenDispositions ["held", "not-for-newsletter"]. HC-P-IA-5.
//   blockTypes        existing key; should now hold every block-type
//                     option, with LBP in place of BL.
//
// IX_CONFIG KEY ADDED IN v1.0.12 (optional; /plan-board says when it is missing)
//   addTypes          { "article": "", "event": "EV", "re": "RE" }  HC-P-IA-10.
//
// IX_CONFIG KEYS ADDED IN v1.0.16 (optional; the answer says when missing)
//   sections            [{ key, label, assetType, allocationTypes }]
//   lockedPlanStatuses  ["Locked"]
//
// HARDCODING ADDED IN v1.0.9 (provisional ids)
//   HC-P-IPP2-1  NL-BLOCKS slugs slot-key, end-group, block-text,
//                asset-type, and the ALLOCATIONS slugs in JOIN.alloc.
//                Same class as HC-P-DW1-2. Open.
//   HC-P-IPP2-2  Option names become keys by lower case and hyphens
//                ("Not for newsletter" -> "not-for-newsletter"), the way
//                the Allocator already writes them. By design.
// ============================================================

// v1.0.105: Format labels, folded (keyOf), to the site's three kinds. HC-P-CB-19.
const ARTICLE_FORMATS = { 'standard': 'standard', 'photo-essay': 'photo-essay', 'video': 'video' };
// v1.0.106: the photo essay treatment when the article names none. HC-P-CB-20.
const DEFAULT_TREATMENT = 'polaroid';
const VERSION = '1.0.233';   // v1.0.233 (GET /intake: the Intake pool without Make);   // v1.0.232 (/media: caption, alt, available; all=1);   // v1.0.231 (Title Branding S1: publisher brand, font catalogue, link colours, font chains);   // v1.0.230 (/media?photo=1&article=: every photo of an article);   // v1.0.229 (No byline; /recent-writers; byline facts on /article-preview);   // v1.0.228 (POST /article-preview);   // v1.0.227 (plan.saved.assets; /article-issues);   // v1.0.226 (the audience from PUBLISHERS Mailchimp Settings); v1.0.225 (the email tile prints the Email teaser);   // v1.0.224 (Send Settings: the title's tag in the publisher's audience);   // v1.0.223 (approval note to the inbxify Relationship Email);   // v1.0.222 (Test and Distribution: publish.send, /test-note, /vendor-send, /test-review, /test-answer);   // v1.0.221 (/domains: title domains from TITLES Site Domain);   // v1.0.220 (our own links go through the click link too);   // v1.0.219 (all live sponsor sales; kept pages keyed by version);   // v1.0.218 (site sponsor: the current sale only);   // v1.0.217 (site labels: one sponsor phrase);   // v1.0.216 (issue page title separator "·");   // v1.0.215 (paid label: PUBLISHERS settings-json labels.sponsored, else the platform token);   // v1.0.214 (ADS img-main only; one-time ADS routes gone);   // v1.0.213 (ADS img-main first; one splash picture per row; rename and backfill);   // v1.0.212 (/ads-image-backfill, read-only report);   // v1.0.211 (our click links on /email-html);   // v1.0.210 (revenue-done; section.franchiseId);   // v1.0.208 (Compile hold and PF backfill read the home tables from D1);   // v1.0.207 (REAL ESTATE read img-main only; /re-image-backfill removed);   // v1.0.206 (REAL ESTATE img-main read first; /re-image-backfill);   // v1.0.205 (EVENTS read img-main only; /event-image-backfill removed);   // v1.0.204 (a franchise is named by its PRODUCT LIBRARY Name everywhere on the site);   // v1.0.203 (comments: the email-art pair with newsletter-render);   // v1.0.202 (EVENTS img-main; /event-image-backfill);   // v1.0.201 (main-image no longer read);   // v1.0.200 (PF Backfill reads the saved pages); v1.0.199   // v1.0.199 (the headshot is cut as a circle);   // v1.0.198 (/assemble on the read switch); v1.0.197   // v1.0.197 (published-version rule: dates first); v1.0.196   // v1.0.196 (site compare: each side, probe);    // v1.0.195 (public pages on the read switch: "site");   // v1.0.194 (/quill-status and /article-print on the read switch);   // v1.0.193 (franchise sponsor from ix-sales /sponsors: /site-ads and /site?franchise=);   // v1.0.192 (every picture handed out is sized where it is shown);   // v1.0.191 (/plans counts a clone's items as the IPP rail does);   // v1.0.190   // v1.0.190 (/links, /greeting-context, /release-check on the read switch);   // v1.0.189 (/clone-rows on the read switch; compare covers it and reads sets as sets); v1.0.188 (open picture on /email-html);   // v1.0.187 (ad ids for the collector; sponsor link; RE tags; /site issue.id);   // v1.0.186 (/site-ads houses[]); v1.0.185 (franchises[]);   // v1.0.184 (contentHome.reads switch; one title per home read; /read-compare);   // v1.0.183 (lightBlock receives tagLink);   // v1.0.182 (no tracking tags on tel:, mailto: and other non-web links);   // v1.0.181 (blockFields names the greeting words)   // v1.0.180 (blockFields.designJson, allocFields, allocations[].version)   // v1.0.179 (blockFields names every field Layout writes)   // v1.0.177 (phone and email links count as working links on /links)   // v1.0.176 (D1 version on every NL-BLOCKS row of /plan-board)   // v1.0.175 (D1 copy for /plan-board and /plans; planner wait 20 s)   // v1.0.174 (article tile facts on /plan-board)   // v1.0.173 (paid from the article; pin in place)   // v1.0.172 (/customer-ads: staff login or key; customers=; archived=1; runLog); v1.0.171 (sent plans refuse at /release-check); v1.0.170 (IX_SERVICE_KEY, keyOk)   // v1.0.169 (planner reads wait 8 s at most; /plan-board NEWSLETTER from the plan);   // v1.0.168 (/release-check: plan's newsletter-item-id, no waits, 20 s budget; slot name);   // v1.0.167 (frames with a size; Wide; site cards from the Wide frame);   // v1.0.166 (positioned crops from MEDIA image-recipe; /media?photo=1);   // v1.0.165 (list design follows the count at read time);   // v1.0.164 (clone re-fits a list design to the kept count);   // v1.0.163 (nav never served from the page cache);   // v1.0.162 (/site sections[]; nav target sections);   // v1.0.161 (/archives articles[].expert);   // v1.0.160 (Find items carry title, text, business, hasLink);   // v1.0.159 (current rows carry title, text, link);   // v1.0.158 (/customer-ads returns the customer's switches);   // v1.0.157 (/current-ads-fill removed; /customer-ads without a customer gives the option lists);   // v1.0.156 (LBP Rich Text marks an LBP);   // v1.0.155 (fill dry run: inventory of every ad row's fields);   // v1.0.154 (email in-article ads read the current banner; LBP rows and Archived versions hold no shape; fill skip=);   // v1.0.153 (fill takes the newest live row of the shape; ADS status not read);   // v1.0.152 (ADS customer read as one id or the first of a list; fill report says why);   // v1.0.151 (current ad per shape on CUSTOMERS; /customer-ads; /current-ads-fill; site approval filter and companion chain retired);   // v1.0.150 (subscribe on /form; /site title.adminId and title.home);   // v1.0.149 (missed[] 4 to 6 weeks back);   // v1.0.148 (missed[] on /site?article=);   // v1.0.147 (/site title.favicon from TITLES);   // v1.0.146 (/archives sections[] with franchise pages; ad pictures sized; eyebrow optional);   // v1.0.145 (house button link and text as the email: house-button-link, else the token default);   // v1.0.144 (site banners only when Approved; no default-paid-ad fallback on the site);   // v1.0.143 (no competitor category on /site-ads or /site?article=);   // v1.0.142 (/site-ads, /site-ads-drop; customer ids on article sponsor and paid);   // v1.0.141 (byline switches on /assemble; business is the switch alone);   // v1.0.140 (/quill-status next);   // v1.0.139 (/quill-status);   // v1.0.138 (step labelled Release, release stamp only; /plans released);   // v1.0.137 (clone keeps the source's masthead-to-send gap);   // v1.0.136 (statusLabel, cloneOpen on /plans; PNAC no longer outranks the ticks; old "yes" is not a copied item);   // v1.0.135 (clone only from the first edition, compiled and current; /plans cloneFrom); v1.0.134 (clone only from a compiled issue; splash and sponsors always confirmed); v1.0.133 (publish.fields.clonePending; /assemble always fresh); v1.0.132 (clone copies everything, marks each copied item to confirm, copies the NEWSLETTER fields); v1.0.131 (franchise band fields on newsletter blocks); v1.0.129 (clean-up writes with its own temporary WEBFLOW_WRITE_TOKEN); v1.0.128 (clean-up alts: no file names, MEDIA found by photo, every alt listed); v1.0.127 (clean-up: report open, write behind CLEANUP_KEY); v1.0.126 (/image-fields-cleanup, one-time); v1.0.125 (/site?article= carries image); v1.0.124 (photo essay gallery sized: ASM.uc.gallery); v1.0.123 (article pictures sized at delivery: ucSized, ASM.uc.card, /article image); v1.0.122 (/changed: rebuild on publish); v1.0.121 (/warm reads every article of the title, offset); v1.0.120 (pages kept ready in KV, unversioned keys, one list read per run, /warm); v1.0.119 (Archives: one-day date run takes the date style); v1.0.118 (standing sponsor withdrawn: PRODUCT LIBRARY is shared across publishers); v1.0.117 (Week-of dates, weather from the send day, newsletter lookup kept, standing franchise sponsor);   // v1.0.116 (article franchise mascot, wordmark, band colour); v1.0.115 (franchise treatment 3: mascot, wordmark, band colour); v1.0.114 (franchise page v1.1: description, dek, year);   // v1.0.113 (byline switches: hide-writer-titles, show-business-in-byline);   // v1.0.112 (/site?franchise=, the franchise page);   // v1.0.111 (website slug contact-website on /directory);   // v1.0.110 (stale answers served while a rebuild runs);   // v1.0.109 (confirmed CUSTOMERS slugs on /directory);   // v1.0.108 (Page Header Font on /site);   // v1.0.107 (/directory);   // v1.0.106 (photo essay treatment);   // v1.0.105 (article format, paid, gallery);   // v1.0.104 (article byline);   // v1.0.103 (/site?article=<ARTICLES slug>);   // v1.0.102 (/site?issue=<NEWSLETTER slug>);   // v1.0.101 (nav {page:<collection>} links);   // v1.0.100   // v1.0.100 (/site, /form, Archives without current-issue articles);   // v1.0.99   // v1.0.99 (Archives: issue number from NEWSLETTER issue-no only);   // v1.0.98   // v1.0.98 (Archives: legacy-issue headlines; one current issue);   // v1.0.97   // v1.0.97 (Archives: date passed, not current; article edition falls back to associated-newsletter);   // v1.0.96   // v1.0.93 (asOf; 108 is the trigger);   // v1.0.92 (production rules: date passed; draft + live writes; /assemble pageFrame removed);   // v1.0.91 (older published issues count);   // v1.0.90 (test issues never count; /page-frame-backfill);   // v1.0.89 (/assemble pageFrame: issue date span, latest edition);   // v1.0.88 (real TITLES slugs for the three old colours; any CSS colour form on /splash);   // v1.0.87 (Title Design S1: context.title from TITLES, splash colours from TITLES);   // v1.0.86 (DESIGNS switch slug house-ad-2);   // v1.0.85 (/catalog house.why);   // v1.0.84 (house ads: kinds, versions, house designs, born-filled rows); v1.0.83 (lead photos whole, never cropped); v1.0.82 (lead item then rows: x_lead, photoLead, photoRow; plain teaser); v1.0.81 (Zillow default link for listings); v1.0.79 (hide-phase-tag clears the RE flag); v1.0.78 (/publish-state); v1.0.77 (fill-ins: article type and the one design; the Find's theme); v1.0.76 (sectors optional in the Setup step); v1.0.75 (Reserved Tiles: slot-note, holds, compile and write refusals, shelf usedArticleIds); v1.0.74 (word ranges on /plan-board, one table); v1.0.73 (/release-check: word ranges at the write, skip list); v1.0.72 (words in the compile basis);   // v1.0.71 (nlmeta gated except the stamp fields); v1.0.70 (/release-check reads a 124 batch); v1.0.69 (release lock: /release-check, plan.saved, publish.stamps); v1.0.68 (greeting-basis on the GR row; the content diff); v1.0.67 (greeting-done on the GR row; /greeting-context); v1.0.66 (slots[].updatedAt); v1.0.65 (sendAt on /plans); v1.0.64 (D15 designChoices full set; R13 Around Town refusal; customers[])
// v1.0.170 — the X-IX-Key header against both secrets: IX_KEY (Make, 206) or IX_SERVICE_KEY (ix-content).
function anyKey(env) { return !!(env.IX_KEY || env.IX_SERVICE_KEY); }
function keyOk(env, request) {
  const k = request.headers.get('X-IX-Key');
  return !!k && ((!!env.IX_KEY && k === env.IX_KEY) || (!!env.IX_SERVICE_KEY && k === env.IX_SERVICE_KEY));
}
// v1.0.42 — the weather block's type (HC-P-M206-14)
const weatherLabelOf = cfg => String((cfg && cfg.weatherBlock) || 'LW').trim().toUpperCase();
const WF = 'https://api.webflow.com/v2';
const PAGE = 100;          // Webflow v2 maximum per call
const MAX_PAGES = 100;     // a list past 10,000 items is an error, never a silent cap
const PARALLEL = 4;        // Webflow calls in flight at once
const MAX_RETRIES = 4;     // per call, on 429 or 5xx
const PAGE_WAIT_EACH_MS = 3000;   // v1.0.169, HC-P-RC-3: the longest single wait on a busy Webflow, planner reads
// v1.0.184 — the read switch (Content Home scoping §5f). HC-P-CH11-1, HC-P-CH11-2.
const READS_KV_KEY = 'contentHome.reads';
const READS_ROUTES = ['plan-board', 'plans', 'clone-rows', 'links', 'greeting-context', 'release-check', 'quill-status', 'article-print', 'site', 'assemble'];   // 'site' v1.0.195 (HC-P-CH14-1); 'assemble' v1.0.198 (HC-P-CH14-7);   // last two v1.0.194 (HC-P-CH13-7);   // 'clone-rows' v1.0.189 (HC-P-CH13-1); the last three v1.0.190 (HC-P-CH13-4)
const READS_VALUES = ['d1', 'webflow'];
async function readSwitch(env, route) {
  const out = { route, value: null, from: 'default' };
  if (!env.IX_KV || typeof env.IX_KV.get !== 'function') { out.why = 'IX_KV is not bound; today\'s reads are used.'; return out; }
  let raw = null;
  try { raw = await env.IX_KV.get(READS_KV_KEY, { type: 'text', cacheTtl: 30 }); }
  catch (e) { out.why = 'KV key ' + READS_KV_KEY + ' could not be read (' + ((e && e.message) || e) + '); today\'s reads are used.'; return out; }
  if (raw == null || raw === '') return out;
  let j = null;
  try { j = JSON.parse(raw); } catch (e) { out.why = 'KV key ' + READS_KV_KEY + ' is not valid JSON; today\'s reads are used.'; return out; }
  if (!j || typeof j !== 'object' || Array.isArray(j)) { out.why = 'KV key ' + READS_KV_KEY + ' is not a JSON object; today\'s reads are used.'; return out; }
  const v = j[route];
  if (v == null) return out;
  if (!READS_VALUES.includes(v)) { out.why = READS_KV_KEY + '.' + route + ' is "' + v + '", which is not d1 or webflow; today\'s reads are used.'; return out; }
  out.value = v; out.from = 'kv';
  return out;
}
// Run options for a switched route. null value = today's reads (d1 copy on, home tables from Webflow on fresh=1).
function readOpts(sw, base) {
  const o = Object.assign({}, base);
  if (sw.value === 'webflow') o.d1 = false;
  else { o.d1 = true; o.homeFresh = sw.value === 'd1'; }
  return o;
}
function readsMeta(sw) { return { route: sw.route, value: sw.value || 'today', from: sw.from }; }
// v1.0.195 — the public pages' switch ("site"). Sets run.siteD1 on "d1"; the answer's meta names it. HC-P-CH14-1.
async function siteSwitch(env, run) {
  const sw = await readSwitch(env, 'site');
  run.siteD1 = sw.value === 'd1' && !!env.IX_DB;
  run.reads = readsMeta(sw);
  if (sw.why) run.warn(sw.why);
  return sw;
}
// v1.0.189 — Run options for /clone-rows. Only "d1" turns the D1 reads on; no value and "webflow" are v1.0.188's reads.
function cloneReadOpts(sw) { return (sw && sw.value === 'd1') ? { d1: true, homeFresh: true } : {}; }
// v1.0.189 — a whole staying collection: from the copy when the route is on "d1", else Webflow's list (as before).
async function listOrCopy(run, name, collId) {
  if (run.homeFresh) {
    const rows = await run.d1List(collId);
    if (rows) { run.from(name, 'd1'); return rows; }
  }
  run.from(name, 'webflow');
  return run.listAll(collId);
}

const PAGE_WAIT_CAP_MS = 20000;   // v1.0.175 HC-P-RL-1 (was 8000)    // v1.0.169, HC-P-RC-3: the most a planner read waits in all before answering busy
const RC_BUDGET_MS = 20000;   // v1.0.168, HC-P-RC-1: /release-check answers inside this, well under Make's 30 s

// v1.0.6 — token files, read the way the render Worker reads them. HC-P-CU2-1.
const TOKENS_CDN = (file) => 'https://cdn.jsdelivr.net/gh/jbrady74/inbxify-site-code@main/templates/' +
  String(file).replace(/^\/+/, '').replace(/^templates\//, '');
// v1.0.6 — answer key -> token name. HC-P-CU2-2.
const SPLASH_COLOR_TOKENS = {
  bg: 'splash-bg', accent: 'splash-accent', ink: 'splash-ink',
  tileBg: 'splash-tile-bg', tileBorder: 'splash-tile-border',
};
// v1.0.7 — answer key -> token name, in milliseconds. HC-P-CU2-2.
const SPLASH_TIME_TOKENS = { ms: 'splash-ms', msNoAd: 'splash-ms-no-ad' };
// v1.0.213 — splash v3.7's fixed times (email tokens v22): the logo, then each picture. Optional: a title
// whose tokens lack them still gets ms and msNoAd, and the page uses its own NEUTRAL times for these.
const SPLASH_TIME_TOKENS_OPT = { titleMs: 'splash-title-ms', pictureMs: 'splash-picture-ms' };

// v1.0.18 — the design-json key each list asset type is stored under.
// 206's contract (data reference §14G): evEvents, reListings, txaAds.
// HC-P-S7-7. Same vocabulary eventIdsFor / reIdsFor already read.
const LIST_KEYS = { event: 'evEvents', re: 'reListings', 'text-ad': 'txaAds' };

// Which field holds which reference. Schema knowledge, read from
// 206 v1.29's own mappings on 2 Oct 2026. HC-P-DW1-2.
const JOIN = {
  block: {
    plan: 'publication-plan',
    design: 'design',
    ad: 'asset-ad',
    article: 'asset-article',
    sponsor: 'asset-ad-sponsor',
    payer: 'paid-by-customer',
    events: 'asset-event',
    re: 'asset-re',
    designJson: 'design-json',
    type: 'block-type',
    assetType: 'asset-type',     // v1.0.9
    slotKey: 'slot-key',         // v1.0.9
    endGroup: 'end-group',       // v1.0.9 (display name "end-group-here")
    blockText: 'block-text',     // v1.0.9
    greetTitle: 'block-greeting-title',           // v1.0.12
    greetParagraph: 'block-greeting-paragraph',   // v1.0.12
    greetSupershort: 'block-greeting-supershort', // v1.0.12
    allocation: 'asset-allocation-id',            // v1.0.16, Plain text: an ALLOCATIONS item id
    listDone: 'list-done',                        // v1.0.53, Switch: the Picker's Done tick for a list block
    greetDone: 'greeting-done',                   // v1.0.67, Switch: the Greeting tab's "newsletter is done" tick, on the GR row only (HC-W-67-4)
    greetBasis: 'greeting-basis',                 // v1.0.68, Plain text: the issue as it stood when the words were saved, on the GR row only (HC-W-68-1)
    note: 'slot-note',                            // v1.0.75, Plain text: a free-text note holding an empty slot (HC-P-RT-1)
    pin: 'pin-in-place',                          // v1.0.173, Switch: a banner the web rotator leaves in its spot (HC-P-PIN-1)
  },
  // v1.0.9 — ALLOCATIONS, as the Allocator writes it. HC-P-IPP2-1.
  alloc: { plans: 'publication-plans', printTitle: 'print-title', section: 'section',
           page: 'page', pdfPage: 'pdf-page', pdfUrl: 'print-pdf-url', type: 'type',
           disposition: 'disposition', article: 'asset-article', event: 'asset-event',
           re: 'asset-re', ad: 'asset-ad',
           customer: 'suggested-customer', paidOverride: 'paid-override', paidNote: 'paid-note',   // v1.0.12
           byline: 'byline', imageCount: 'image-count',                                             // v1.0.19
           issueName: 'print-issue-name', issuePages: 'print-issue-pages' },                        // v1.0.19
  // v1.0.9 — PUBLICATION PLAN fields the board answers.
  planBoard: { date: 'publication-date', titleAdmin: 'title-admin', status: 'planning-status',
               issueNumber: 'issue-number', editionLetter: 'edition-letter',
               nlItemId: 'newsletter-item-id' },   // nlItemId v1.0.168, HC-P-RC-2: Plain text, the plan's NEWSLETTER id (126 writes it)   // issueNumber v1.0.36, HC-P-S12-1; editionLetter v1.0.135
  newsletter: { title: 'sector', plan: 'publication-plan' },
  customer: { titles: 'associated-titles' },   // v1.0.64 — CUSTOMERS → TITLES-ADMIN refs; the Sponsors shelf scope
  title: { publisher: 'associated-client', designJson: 'design-json',
           defaultLayout: 'default-layout-json',                          // v1.0.54
           tokens: 'email-tokens-file',                                   // v1.0.6
           legacySplashLogo: 'title-masthead-ulc-link-for-splash' },      // v1.0.6, until 106 retires
  titlePage: { fontHeader: 'page-header-font' },   // v1.0.108, HC-P-CB-22: optional; NOT part of titleDesign (compile unchanged)
  titleSite: { titleAdmin: 'titles-admin', current: 'current-newsletter' },   // v1.0.3: TITLES -> TITLES-ADMIN; current v1.0.97, HC-P-AR1-7
  // v1.0.87 — the title's design values on its TITLES item (HC-P-TD1-2)
  titleDesign: { main: 'primary-color', accent: 'secondary-color', highlight: 'highlight-color-2', paper: 'paper',   // v1.0.88 slugs
                 text: 'text-color', accent2: 'second-accent', footer: 'footer-color',
                 fontDisplay: 'display-font', fontBody: 'body-font', fontUi: 'ui-font',
                 logoOnMain: 'logo-on-main', signoffRole: 'sign-off-role' },
  plan: { designJson: 'design-json' },
  pageFrame: { span: 'issue-date-span', latest: 'latest-newsletter',   // v1.0.89, HC-P-PF2-2
               articleNl: 'associated-newsletter',
               exclude: 'exclude-from-archive',
               current: 'latest-newsletter' },   // v1.0.97, HC-P-AR1-7: NEWSLETTER's current-issue switch (same slug as the ARTICLES field, different collection)   // v1.0.94: read by /archives only   // v1.0.90; exclude removed v1.0.92
  design: { template: 'template-file', templateWeb: 'web-template-file', titles: 'titles',
            type: 'block-type', itemCount: 'item-count', swatch: 'swatch',
            house: 'house-ad-2' },   // house v1.0.84, slug corrected v1.0.86, HC-W-ID84-1   // v1.0.21, HC-P-S7-8; type v1.0.33, HC-P-S9-2; itemCount v1.0.53; swatch v1.0.58, HC-P-DW2-2
  event: { start: 'event-start', photo: 'img-main' },   // v1.0.33, HC-P-S9-2; photo is img-main from v1.0.202 (HC-P-IL2-1), read through evPhotoOf()
  publisher: { designJson: 'design-json' },   // v1.0.2: read when the field exists
  article: { section: 'section', author: 'associated-business-coc',
             photoEssay: 'photo-essay-article', video: 'video-article', paid: 'paid-article',   // v1.0.105, HC-P-CB-19
             ogSrc: 'main-image-ulc-link---1-1-ratio',   // ogSrc v1.0.33, HC-P-S9-2; type removed v1.0.49
             mainMediaId: 'main-image-media-id', ogLink: 'main-image-for-og', body: 'post-body', gallery: 'media-items' },   // v1.0.166
  re: { agent: 'listing-agent-customer', photo: 'img-main' },   // photo v1.0.33; img-main from v1.0.206, read through rePhotoOf()
  ad: { customer: 'associated-advertiser', type: 'add-type', status: 'status',
        redirectLink: 'redirect-link',
        houseKind: 'house-kind', titles: 'titles',   // v1.0.214: bannerLink, splashLink, splashLink2 gone (Image Links S4d)
        eyebrow: 'house-eyebrow', headline: 'house-headline', copy: 'house-copy',
        buttonText: 'house-button-text' },          // v1.0.84, the Revenue house cards
  splash: { logo: 'title-logo-url', paidAd: 'splash-ad-image', paidGo: 'splash-sponsor-go-url',
            paidName: 'splash-sponsor-name' },                                       // v1.0.4
  publish: {                                                                             // v1.0.29
    subject: 'email-subject', preview: 'email-preview', volume: 'send-volume', sendAt: 'send-time',
    sectors: 'send-sectors', issueDate: 'publish-date', authorizedAt: 'final-send-authorized-at',
    greetTitle: 'newsletter-greeting-title', greetPara: 'entry-paragraph-for-each-newsletter',
    greetShort: 'super-short-greeting', closing: 'closing-note',
    ogImage: 'main-image-for-og', ogDescription: 'og-description', archiveImage: 'archive-page-image', stepState: 'publish-step-state',   // v1.0.30; ogDescription v1.0.61
    status: 'publishing-status',                                                       // v1.0.32
    ta: { zips: 'send-zip-codes', sectorsDefault: 'send-sectors-default' },
    html: { email: 'email-render-html', web: 'web-render-html' },
  },
  // v1.0.34 — the link on each record, with the ASF state key Scenario G
  // takes for it. HC-P-S10-1.
  links: {
    article: { slugs: ['redirect-link'], key: 'redirectLink' },
    ad:      { slugs: ['redirect-link'], key: 'redirectLink' },
    event:   { slugs: ['event-link'], key: 'eventLink' },   // "Event Link - GO", what 206 module 248 reads
    re:      { slugs: ['listing-link'], key: 'propertyLink' },
  },
  // v1.0.34 — MEDIA, and the picture keys Scenario G takes. HC-P-S10-2.
  media: { title: 'title-admin', type: 'media-type', status: 'status', role: 'component-role',
           image: 'image', imageUrl: 'image-url', width: 'pixel-width', height: 'pixel-height',
           caption: 'caption', alt: 'alt-text',   // caption, alt v1.0.105, HC-P-CB-19
           recipe: 'image-recipe' },              // v1.0.166
  reMedia: 'hero-image-media-item',
  // v1.0.35 — SECTIONS slugs the /sections route reads. HC-P-S11-1.
  sections: { position: 'position', status: 'status', type: 'block-type' },   // type v1.0.48, HC-P-CP-1
  franchise: { mnls: 'nl-section' },                                           // v1.0.50, HC-P-ASF-1
  photo: {
    article: { media: 'mainImageMediaId', src: 'mainImageSrc' },
    re:      { media: 'mainImageMediaId', src: 'mainImageSrc' },
    event:   { media: null, src: 'mainImageSrc' },
  },
};
const MEDIA_LABELS = { image: 'Image', available: 'Available', mainImage: 'Main Image' };   // v1.0.34, HC-P-S10-3

// v1.0.8 — kinds /issue-check can check, and where each sits on a joined
// block. HC-P-CC1-9 (the names are page copy).
const CHECK_KINDS = {
  articles:  { label: 'Article',    from: b => [b.article] },
  events:    { label: 'Event',      from: b => b.events || [] },
  re:        { label: 'Listing',    from: b => [b.re].concat(b.reListings || []) },
  customers: { label: 'Business',   from: b => [b.author, b.sponsor, b.payer, b.reAgent]
                 .concat((b.reListings || []).map(x => x.agent), (b.txaAds || []).map(x => x.customer)) },
  ads:       { label: 'Ad',         from: b => [b.ad].concat(b.txaAds || []) },
};

const REQUIRED_COLLECTIONS = ['newsletter', 'titles', 'titlesSite', 'publishers', 'plan', 'blocks',
  'designs', 'ads', 'articles', 'sections', 'customers', 'events', 're', 'franchises'];

// v1.0.58 — one config loader. The variable, then the catalog from KV.
// Returns null when IX_CONFIG is missing or not JSON (every route says so).
const KV_CATALOG_KEY = 'catalog';   // HC-P-DW2-1
async function loadConfig(env, fresh) {
  let cfg;
  try { cfg = JSON.parse(env.IX_CONFIG || ''); } catch (e) { return null; }
  if (!cfg || typeof cfg !== 'object') return null;
  cfg.catalogSource = Array.isArray(cfg.catalog) ? 'variable' : 'none';
  cfg.catalogNote = null;
  const kv = env.IX_KV;
  if (!kv || typeof kv.get !== 'function') return cfg;
  const ttl = Number(cfg.cacheSeconds) > 0 ? Number(cfg.cacheSeconds) : 600;
  let raw;
  try { raw = await kv.get(KV_CATALOG_KEY, fresh ? { type: 'text' } : { type: 'text', cacheTtl: Math.max(60, ttl) }); }
  catch (e) { cfg.catalogNote = 'IX_KV could not be read (' + ((e && e.message) || String(e)) + '); the catalog in IX_CONFIG is used.'; return cfg; }
  if (raw === null || raw === undefined) return cfg;   // no key yet: the variable stands
  let parsed;
  try { parsed = JSON.parse(raw); } catch (e) { cfg.catalogNote = 'IX_KV key "' + KV_CATALOG_KEY + '" is not valid JSON; the catalog in IX_CONFIG is used.'; return cfg; }
  if (!Array.isArray(parsed)) { cfg.catalogNote = 'IX_KV key "' + KV_CATALOG_KEY + '" is not a JSON array; the catalog in IX_CONFIG is used.'; return cfg; }
  cfg.catalog = parsed;
  cfg.catalogSource = 'kv';
  return cfg;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/health') return json({ ok: true, version: VERSION, d1: !!env.IX_DB }, 200);   // d1 v1.0.175
    if (url.pathname === '/form') {                                          // v1.0.100, public
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
      if (request.method !== 'POST') return siteOut({ ok: false, error: 'Only POST is supported on /form.' }, 405);
      return formRoute(env, ctx, request);
    }
    if (url.pathname === '/changed') return changedRoute(env, ctx, url, request);   // v1.0.122, GET or POST, needs WARM_KEY
    if (url.pathname === '/site-ads-drop') return siteAdsDropRoute(env, request);   // v1.0.142, GET or POST, X-IX-Key
    if (url.pathname === '/customer-ads') return customerAdsRoute(env, ctx, url, request);       // v1.0.172: X-IX-Key, or an allowed origin with a staff login
    if (['/test-note', '/vendor-send', '/test-review', '/test-answer'].includes(url.pathname)) return testDistRoute(env, ctx, url, request);   // v1.0.222
    if (url.pathname === '/article-preview') return articlePreviewRoute(env, ctx, url, request);   // v1.0.228, POST, browser
    if (['/fonts', '/fonts-check', '/fonts-add', '/fonts-seed'].includes(url.pathname)) return fontsRoute(env, ctx, url, request);   // v1.0.231
    if (request.method !== 'GET' && !(request.method === 'POST' && url.pathname === '/release-check')) return fail(405, 'Only GET is supported.');   // v1.0.70: POST on /release-check only
    if (url.pathname === '/splash') return splashRoute(env, ctx, url);       // v1.0.4, public
    if (url.pathname === '/archives') return archivesRoute(env, ctx, url);   // v1.0.94, public
    if (url.pathname === '/article') return articleRoute(env, ctx, url);     // v1.0.95, public
    if (url.pathname === '/site') return siteRoute(env, ctx, url);           // v1.0.100, public
    if (url.pathname === '/site-ads') return siteAdsRoute(env, ctx, url);    // v1.0.142, public
    if (url.pathname === '/domains') return domainsRoute(env, ctx, url);     // v1.0.221, public
    if (url.pathname === '/warm') return warmRoute(env, ctx, url);           // v1.0.120, needs IX_CONFIG.warmKey
    if (url.pathname === '/directory') return directoryRoute(env, ctx, url); // v1.0.107, public
    if (url.pathname === '/issue-check') return checkRoute(env, ctx, url, request);   // v1.0.8
    if (url.pathname === '/plan-board') return boardRoute(env, ctx, url, request);    // v1.0.9
    if (url.pathname === '/plans') return plansRoute(env, ctx, url, request);         // v1.0.13
    if (url.pathname === '/article-issues') return articleIssuesRoute(env, ctx, url, request);   // v1.0.227
    if (url.pathname === '/recent-writers') return recentWritersRoute(env, ctx, url, request);   // v1.0.229
    if (url.pathname === '/read-compare') return readCompareRoute(env, ctx, url, request);   // v1.0.184
    if (url.pathname === '/quill-status') return quillStatusRoute(env, ctx, url, request);   // v1.0.139
    if (url.pathname === '/article-print') return articlePrintRoute(env, ctx, url, request);   // v1.0.20
    if (url.pathname === '/block-designs') return blockDesignsRoute(env, ctx, url, request);   // v1.0.22
    if (url.pathname === '/clone-rows') return cloneRowsRoute(env, ctx, url, request);         // v1.0.23
    if (url.pathname === '/link-check') return linkCheckRoute(env, ctx, url, request);         // v1.0.29
    if (url.pathname === '/email-html') return emailHtmlRoute(env, ctx, url, request);         // v1.0.30
    if (url.pathname === '/links') return linksRoute(env, ctx, url, request);                  // v1.0.34
    if (url.pathname === '/intake') return intakeRoute(env, ctx, url, request);                // v1.0.233
    if (url.pathname === '/media') return mediaRoute(env, ctx, url, request);                  // v1.0.34
    if (url.pathname === '/publish-state') return publishStateRoute(env, ctx, url, request);   // v1.0.78
    if (url.pathname === '/sections') return sectionsRoute(env, ctx, url, request);            // v1.0.35
    if (url.pathname === '/assemble-diff') return assembleDiffRoute(env, ctx, url, request);    // v1.0.37
    if (url.pathname === '/preview') return previewRoute(env, ctx, url, request);              // v1.0.47
    if (url.pathname === '/catalog') return catalogRoute(env, ctx, url, request);              // v1.0.54
    if (url.pathname === '/greeting-context') return greetingContextRoute(env, ctx, url, request);   // v1.0.67
    if (url.pathname === '/release-check') return releaseCheckRoute(env, ctx, url, request);   // v1.0.69
    if (url.pathname === '/page-frame-backfill') return pageFrameBackfillRoute(env, ctx, url, request);   // v1.0.90
    if (url.pathname === '/image-fields-cleanup') return imageFieldsCleanupRoute(env, ctx, url, request);   // v1.0.126
    if (url.pathname !== '/issue-data' && url.pathname !== '/assemble') return fail(404, 'Unknown path. Use /site (?title=, ?issue=, ?article=), /domains, /form, /archives, /article, /issue-data, /assemble, /assemble-diff, /issue-check, /plan-board, /plans, /article-print, /block-designs, /clone-rows, /link-check, /links, /media, /sections, /catalog, /greeting-context, /release-check, /email-html or /splash.');

    if (!anyKey(env)) return fail(500, 'IX_KEY is not set on this Worker.');
    if (!keyOk(env, request)) return fail(401, 'Missing or wrong X-IX-Key header.');
    if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');

    let cfg;
    cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
    if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
    const C = cfg.collections || {};
    const missing = REQUIRED_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
    if (missing.length) return fail(500, 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.');

    const nlId = (url.searchParams.get('contextNlId') || '').trim();
    const parentId = (url.searchParams.get('parentId') || '').trim();
    if (!/^[0-9a-f]{24}$/.test(nlId)) return fail(400, 'Missing or malformed contextNlId.');
    if (!/^[0-9a-f]{24}$/.test(parentId)) return fail(400, 'Missing or malformed parentId.');

    const run = new Run(env, ctx, cfg, url.pathname === '/assemble' || url.searchParams.get('fresh') === '1');   // v1.0.133: Compile never builds from a cached copy
    if (url.pathname === '/assemble') {                                                          // v1.0.37
      const sw = await readSwitch(env, 'assemble');                                             // v1.0.198
      run.assembleHome = sw.value === 'd1' && !!env.IX_DB;
      run.reads = readsMeta(sw);
      if (sw.why) run.warn(sw.why);
      try { return await assembleKeyed(run, nlId, parentId); }
      catch (e) { return json({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502); }
    }
    try {
      const out = await buildIssue(run, nlId, parentId);
      return json(Object.assign({ ok: true }, out, { meta: run.meta(out.blocks.length) }), 200);
    } catch (e) {
      return json({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) },
        (e && e.status) || 502);
    }
  },
};

// ── Link check (v1.0.29) ─────────────────────────────────────
// Every link in the compiled email answers? Reads the newsletter's saved
// HTML; the page never sends URLs of its own.
const LINK_MAX = 80, LINK_TIMEOUT = 8000, LINK_PAR = 6;
async function linkCheckRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /link-check.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.newsletter || '')) return out({ ok: false, error: 'IX_CONFIG.collections.newsletter is not set.' }, 500);
  const nlId = (url.searchParams.get('n') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'Missing or malformed n (NEWSLETTER id).' }, 400);
  const fresh = url.searchParams.get('fresh') === '1';
  const cacheKey = new Request('https://ix-cache.local/link-check/' + nlId);
  if (!fresh) { try { const hit = await caches.default.match(cacheKey); if (hit) return out(Object.assign(await hit.json(), { cached: true }), 200); } catch (e) {} }
  const run = new Run(env, ctx, cfg, true);
  try {
    const item = await run.getItem('NEWSLETTER', C.newsletter, nlId);
    if (!item) return out({ ok: false, error: 'NEWSLETTER ' + nlId + ' was not found.' }, 404);
    const f = item.fieldData || {}, H = JOIN.publish.html;
    let source = 'email', html = String(f[H.email] || '');
    if (!html.trim()) { source = 'web'; html = String(f[H.web] || ''); }
    if (!html.trim()) return out({ ok: false, error: 'This newsletter has no compiled HTML yet. Compile first.' }, 409);
    const links = extractLinks(html).slice(0, LINK_MAX);
    const results = await pool(links, LINK_PAR, async l => Object.assign(l, await probe(l.url)));
    const common = commonUtm(results);
    const body = { ok: true, nlId, source, checked: results.length, failed: results.filter(r => !r.ok).length,
                   links: results, common, version: VERSION };
    try { ctx.waitUntil(caches.default.put(cacheKey, new Response(JSON.stringify(body), { headers: { 'Cache-Control': 'max-age=600' } }))); } catch (e) {}
    return out(body, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e) }, 502);
  }
}
// v1.0.30 — the saved email HTML as a file to attach.
// v1.0.188 — our open picture (ix-perf GET /o). Returns [html, 'added' | 'already there' | 'off'].
function withOpenPicture(html, base, nlId, sender) {
  const b = String(base || '').trim().replace(/[?#].*$/, '');
  if (!/^https:\/\/[A-Za-z0-9.-]+(\/[A-Za-z0-9._~\/-]*)?$/.test(b)) return [html, 'off'];
  const s = String(sender || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'email';          // HC-P-PR4-10
  if (html.indexOf(b + '?n=' + nlId) >= 0) return [html, 'already there'];
  const img = '<img src="' + b + '?n=' + nlId + '&amp;s=' + s + '" width="1" height="1" alt="" border="0" style="display:block;width:1px;height:1px;border:0;" />';
  const at = html.toLowerCase().lastIndexOf('</body>');
  return [at >= 0 ? html.slice(0, at) + img + html.slice(at) : html + img, 'added'];
}
// v1.0.211 — our own click links (ix-perf GET /r); v1.0.220 wraps links to our own site too. Returns [html, 'on <n>' | 'none' | 'off'].
function withClickLinks(html, base, nlId, sender) {
  const b = String(base || '').trim().replace(/[?#].*$/, '').replace(/\/+$/, '');
  if (!/^https:\/\/[A-Za-z0-9.-]+(\/[A-Za-z0-9._~\/-]*)?$/.test(b)) return [html, 'off'];
  const s = String(sender || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'email';
  let bHost = '';
  try { bHost = new URL(b).host.toLowerCase(); } catch (e) { return [html, 'off']; }   // v1.0.220: our own site is no longer skipped
  const b64u = t => { let bin = ''; new TextEncoder().encode(t).forEach(c => { bin += String.fromCharCode(c); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  let n = 0;
  const out = html.replace(/(<a\b[^>]*?\bhref\s*=\s*)(["'])([\s\S]*?)\2/gi, (all, pre, q, raw) => {
    const href = decodeEnt(raw.trim());
    if (!/^https?:\/\//i.test(href) || href.length > 2400 || /[\s<>"]/.test(href)) return all;                  // HC-P-PR5-11
    let host = '';
    try { host = new URL(href).host.toLowerCase(); } catch (e) { return all; }
    if (!host || host === bHost) return all;                                                                        // v1.0.220
    n += 1;
    return pre + q + b + '/' + nlId + '/' + s + '/' + b64u(href) + q;
  });
  return [out, n ? 'on ' + n : 'none'];
}
async function emailHtmlRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const cors = okO ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Expose-Headers': 'Content-Disposition, X-IX-Source, X-IX-Open-Picture, X-IX-Click-Links' } : {};
  const err = (status, message) => new Response(JSON.stringify({ ok: false, error: message }), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' }, cors) });
  if (!cfg) return err(500, 'IX_CONFIG is missing or is not valid JSON.');
  if (!okO) return err(403, 'This origin may not call /email-html.');
  if (!env.WEBFLOW_TOKEN) return err(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  const C = cfg.collections || {};
  const nlId = (url.searchParams.get('n') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return err(400, 'Missing or malformed n (NEWSLETTER id).');
  const run = new Run(env, ctx, cfg, true);
  try {
    const item = await run.getItem('NEWSLETTER', C.newsletter, nlId);
    if (!item) return err(404, 'NEWSLETTER ' + nlId + ' was not found.');
    const f = item.fieldData || {}, H = JOIN.publish.html;
    let source = 'email', html = String(f[H.email] || '');
    if (!html.trim()) { source = 'web'; html = String(f[H.web] || ''); }
    if (!html.trim()) return err(409, 'This newsletter has no compiled HTML yet. Compile first.');
    const name = String(f.name || nlId).replace(/[^A-Za-z0-9._-]+/g, '-') + '-email.html';
    const pic = withOpenPicture(html, env.OPEN_PICTURE_URL, nlId, url.searchParams.get('s'));                 // v1.0.188
    const ck = withClickLinks(pic[0], env.CLICK_LINK_URL, nlId, url.searchParams.get('s'));                   // v1.0.211
    return new Response(ck[0], { status: 200, headers: Object.assign({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin', 'Content-Disposition': 'attachment; filename="' + name + '"', 'X-IX-Source': source, 'X-IX-Open-Picture': pic[1], 'X-IX-Click-Links': ck[1] }, cors) });
  } catch (e) { return err(502, (e && e.message) || String(e)); }
}
function decodeEnt(s) { return String(s).replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"); }
function extractLinks(html) {
  const seen = new Set(), out = [], re = /<a\b[^>]*?href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = decodeEnt(m[2].trim());
    if (!/^https?:\/\//i.test(href) || seen.has(href)) continue;
    seen.add(href);
    const alt = (/alt\s*=\s*(["'])(.*?)\1/i.exec(m[3]) || [])[2] || '';
    const text = decodeEnt(m[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || alt).slice(0, 80);
    let utm = {};
    try { new URL(href).searchParams.forEach((v, k) => { if (/^utm_/i.test(k)) utm[k.toLowerCase()] = v; }); } catch (e) {}
    out.push({ url: href, text, utm });
  }
  return out;
}
async function probe(u) {
  const go = method => {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), LINK_TIMEOUT);
    return fetch(u, { method, redirect: 'follow', signal: ac.signal,
      headers: { 'User-Agent': 'inbxify-link-check/1.0 (+https://inbxify.com)' } }).finally(() => clearTimeout(t));
  };
  try {
    let r = await go('HEAD');
    if ([403, 405, 501].includes(r.status)) r = await go('GET');
    return { status: r.status, ok: r.status < 400, finalUrl: r.url && r.url !== u ? r.url : undefined };
  } catch (e) {
    const msg = (e && e.name === 'AbortError') ? 'no answer in 8 s' : ((e && e.message) || 'request failed');
    return { status: 0, ok: false, error: msg, unchecked: CF_LIMIT_RX.test(msg) || undefined };   // v1.0.38
  }
}
// v1.0.38 — errors that come from Cloudflare, not from the site. HC-P-M206-13
const CF_LIMIT_RX = /too many subrequests|subrequest|worker exceeded|exceeded (cpu|memory)|script will never generate a response/i;
async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}
function commonUtm(links) {
  if (!links.length) return { utm: {} };
  const first = links[0].utm || {}, utm = {};
  Object.keys(first).forEach(k => { if (links.every(l => (l.utm || {})[k] === first[k])) utm[k] = first[k]; });
  return { utm, tagged: links.filter(l => Object.keys(l.utm || {}).length).length };
}

// ── The plan board (v1.0.9) ─────────────────────────────────

const BOARD_COLLECTIONS = ['plan', 'blocks', 'articles', 'ads', 'customers', 'events', 're', 'allocations', 'titles'];
const LIST = 'list';

async function boardRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!allowed.length) return out({ ok: false, error: 'IX_CONFIG.allowedOrigins is not set, so /plan-board answers no one.' }, 403);
  if (!ok) return out({ ok: false, error: 'This origin may not call /plan-board.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = BOARD_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const gaps = [];
  if (!cfg.assetTypes || typeof cfg.assetTypes !== 'object' || !Object.keys(cfg.assetTypes).length) gaps.push('assetTypes');
  if (!cfg.slotAccepts || typeof cfg.slotAccepts !== 'object' || !Object.keys(cfg.slotAccepts).length) gaps.push('slotAccepts');
  if (!(Number(cfg.loosePositionFrom) > 0)) gaps.push('loosePositionFrom');
  if (!Array.isArray(cfg.hiddenDispositions)) gaps.push('hiddenDispositions');
  if (gaps.length) return out({ ok: false, error: 'IX_CONFIG is missing: ' + gaps.join(', ') + '.' }, 500);

  const planId = (url.searchParams.get('planId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(planId)) return out({ ok: false, error: 'Missing or malformed planId.' }, 400);

  const sw = await readSwitch(env, 'plan-board');                                          // v1.0.184
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', readOpts(sw, { waitCapMs: PAGE_WAIT_CAP_MS }));   // v1.0.169; d1 v1.0.175; switch v1.0.184
  if (sw.why) run.warn(sw.why);
  try {
    const board = await buildBoard(run, planId);
    delete board._recs;                                                                    // v1.0.34, internal
    const versions = await versionsInto(env, board);                                       // v1.0.176
    if (board.splash) (board.splash.newsletters || []).forEach(n => { n.resolver = url.origin + '/splash?n=' + n.id; });   // v1.0.27
    const copyAge = await run.copyAge();                                                   // v1.0.184
    return out(Object.assign({ ok: true }, board, { meta: Object.assign(run.meta(board.slots.length + board.loose.length), { versions, reads: readsMeta(sw), copyAge }) }), 200);   // versions v1.0.176; reads, copyAge v1.0.184
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.184 — GET /read-compare: one answer built from Webflow only, then from "d1", and every difference listed.
const COMPARE_CAP = 300;   // HC-P-CH11-3
async function readCompareRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, true);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /read-compare.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  if (!env.IX_DB) return out({ ok: false, error: 'This Worker has no IX_DB binding (database ix-content), so there is nothing to compare.' }, 500);
  const route = (url.searchParams.get('route') || 'plan-board').trim();
  const COMPARABLE = ['plan-board', 'plans', 'clone-rows', 'greeting-context', 'quill-status', 'article-print', 'site', 'assemble'];   // v1.0.190: links and release-check are not compared; last two v1.0.194; site v1.0.195
  if (!COMPARABLE.includes(route)) return out({ ok: false, error: 'route must be one of: ' + COMPARABLE.join(', ') + '.' }, 400);
  if (route === 'site') return siteCompare(env, ctx, url, cfg, out);           // v1.0.195
  if (route === 'assemble') return assembleCompare(env, ctx, url, cfg, out);   // v1.0.198
  const C = cfg.collections || {};
  const id = (url.searchParams.get(route === 'plans' ? 'titleAdminId' : 'planId') || '').trim();
  if (route !== 'quill-status' && !/^[0-9a-f]{24}$/.test(id)) return out({ ok: false, error: 'Missing or malformed ' + (route === 'plans' ? 'titleAdminId' : 'planId') + '.' }, 400);
  // v1.0.189 — route=clone-rows: planId is the source plan. HC-P-CH13-2 the default name and date.
  const cName = (url.searchParams.get('newName') || '').trim() || 'READ-COMPARE';
  let cDate = String(url.searchParams.get('newDate') || '').trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cDate)) cDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const cEdition = url.searchParams.get('edition') === '1';
  const build = async (value) => {
    const run = ['clone-rows', 'greeting-context', 'quill-status', 'article-print'].includes(route)   // v1.0.194: the two new routes
      ? new Run(env, ctx, cfg, true, Object.assign({ waitCapMs: PAGE_WAIT_CAP_MS }, cloneReadOpts({ value })))
      : new Run(env, ctx, cfg, true, readOpts({ value }, { waitCapMs: PAGE_WAIT_CAP_MS }));
    let body;
    if (route === 'plans') body = await buildPlans(run, cfg, C, id);
    else if (route === 'greeting-context') body = await buildGreetingContext(run, id);      // v1.0.190
    else if (route === 'quill-status') body = await buildQuillStatus(run, C);                 // v1.0.194
    else if (route === 'article-print') body = await buildArticlePrint(run, C, id);           // v1.0.194
    else if (route === 'clone-rows') body = cloneForCompare(await buildClone(run, id, cName, cDate, NEW_PLAN, NEW_NL, cEdition));
    else { body = await buildBoard(run, id); delete body._recs; }
    return { body, meta: Object.assign(run.meta(null), { copyAge: await run.copyAge() }) };
  };
  try {
    const w = await build('webflow');                      // one after the other, so the two never share Webflow's minute
    const d = await build('d1');
    const diffs = [];
    diffJson(w.body, d.body, route === 'plans' ? 'plans' : (route === 'clone-rows' ? 'clone' : (route === 'greeting-context' ? 'greeting' : (route === 'quill-status' ? 'quill' : (route === 'article-print' ? 'print' : 'board')))), diffs);
    return out({ ok: true, route, id, same: diffs.length === 0, differenceCount: diffs.length,
      differences: diffs.slice(0, COMPARE_CAP), truncated: diffs.length > COMPARE_CAP,
      webflowMeta: w.meta, d1Meta: d.meta, version: VERSION }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}
// v1.0.195 — /read-compare?route=site&page=…: one public page built from Webflow only, then from "d1". No page copy is
// written (run.noStore). The builders are the ones the public routes use; only the read layer differs.
const SITE_PAGES = {
  title:          { need: ['title'], key: q => 'site:' + q.title, build: (run, q, env) => buildSite(run, q.title, env) },
  issue:          { need: ['issue'], key: q => 'site:i:' + q.issue, build: (run, q, env) => buildIssueSite(run, q.issue, env) },
  article:        { need: ['article'], key: q => 'site:a:' + q.article, build: (run, q, env) => buildArticleSite(run, q.article, env) },
  franchise:      { need: ['franchise'], key: q => 'site:f:' + q.franchise + ':' + q.title, build: (run, q, env) => buildFranchiseSite(run, q.franchise, q.title, env) },
  archives:       { need: ['title'], key: q => 'archives:' + q.title, build: (run, q) => buildArchives(run, q.title) },
  directory:      { need: ['title'], key: q => 'directory:' + q.title, build: (run, q) => buildDirectory(run, q.title) },
  'site-ads':     { need: ['title'], key: q => 'siteads:' + q.title, build: (run, q, env) => buildSiteAds(run, q.title, env) },
  splash:         { need: ['n'], staged: true, key: q => 'splash:' + q.n, build: (run, q) => buildSplash(run, q.n) },
  'article-page': { need: ['slug'], key: q => 'article:' + q.slug, build: (run, q) => buildArticlePage(run, q.slug) },
};
async function siteCompare(env, ctx, url, cfg, out) {
  const page = (url.searchParams.get('page') || '').trim();
  const def = SITE_PAGES[page];
  if (!def) return out({ ok: false, error: 'page must be one of: ' + Object.keys(SITE_PAGES).join(', ') + '.' }, 400);
  const q = {};
  ['title', 'issue', 'article', 'franchise', 'n', 'slug'].forEach(k => { q[k] = (url.searchParams.get(k) || '').trim().toLowerCase(); });
  const miss = def.need.filter(k => !q[k]);
  if (miss.length) return out({ ok: false, error: 'page=' + page + ' needs ' + miss.join(' and ') + '.' }, 400);
  if (page === 'splash' && !/^[0-9a-f]{24}$/.test(q.n)) return out({ ok: false, error: 'n must be a NEWSLETTER id.' }, 400);
  const build = async (value) => {                        // v1.0.196: an error is an answer, not the end
    const run = new Run(env, ctx, cfg, true, { site: value === 'd1', noStore: true });
    run.live = !def.staged;
    run.reads = { route: 'site', value, from: 'compare' };
    let body = null, error = null;
    try { body = await def.build(run, q, env); }
    catch (e) { error = { status: (e && e.status) || 502, message: (e && e.message) || String(e) }; }
    let copyAge = null; try { copyAge = await run.copyAge(); } catch (_) {}
    return { body, error, meta: Object.assign(run.meta(null), { copyAge }) };
  };
  try {
    const w = await build('webflow');                      // one after the other, so the two never share Webflow's minute
    const d = await build('d1');
    const diffs = [];
    if (w.error || d.error) {
      if (!(w.error && d.error && w.error.status === d.error.status))
        diffs.push({ path: page, webflow: w.error ? 'error ' + w.error.status : 'built', d1: d.error ? 'error ' + d.error.status : 'built' });
    } else diffJson(w.body, d.body, page, diffs);
    let probe;
    if (url.searchParams.get('probe') === '1' && (page === 'article' || page === 'issue')) probe = await siteProbe(env, ctx, cfg, page === 'article' ? 'articles' : 'newsletter', page === 'article' ? q.article : q.issue);
    return out({ ok: true, route: 'site', page, id: def.key(q), same: diffs.length === 0, differenceCount: diffs.length,
      differences: diffs.slice(0, COMPARE_CAP), truncated: diffs.length > COMPARE_CAP,
      ...(w.error ? { webflowError: w.error } : {}), ...(d.error ? { d1Error: d.error } : {}), ...(probe ? { probe } : {}),
      webflowMeta: w.meta, d1Meta: d.meta, version: VERSION }, 200);
  } catch (e) {
    return out({ ok: false, route: 'site', page, error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}
// v1.0.198 — /read-compare?route=assemble: one issue assembled from Webflow's NL-BLOCKS list, then from the home table.
async function assembleCompare(env, ctx, url, cfg, out) {
  const nlId = (url.searchParams.get('n') || '').trim();
  const parentId = (url.searchParams.get('parentId') || nlId).trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'n must be a NEWSLETTER id.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(parentId)) return out({ ok: false, error: 'parentId must be a PLAN id or the NEWSLETTER id.' }, 400);
  const build = async (value) => {
    const run = new Run(env, ctx, cfg, true, { assembleHome: value === 'd1', noStore: true });
    run.reads = { route: 'assemble', value, from: 'compare' };
    let body = null, error = null;
    try { const { out: o } = await assembleIssue(run, nlId, parentId); body = { email: o.email, web: o.web, counts: o.counts, og: o.og }; }
    catch (e) { error = { status: (e && e.status) || 502, message: (e && e.message) || String(e) }; }
    return { body, error, meta: run.meta(null) };
  };
  try {
    const w = await build('webflow');
    const d = await build('d1');
    const diffs = [];
    if (w.error || d.error) {
      if (!(w.error && d.error && w.error.status === d.error.status))
        diffs.push({ path: 'assemble', webflow: w.error ? 'error ' + w.error.status : 'built', d1: d.error ? 'error ' + d.error.status : 'built' });
    } else diffJson(w.body, d.body, 'assemble', diffs);
    return out({ ok: true, route: 'assemble', id: nlId, same: diffs.length === 0, differenceCount: diffs.length,
      differences: diffs.slice(0, COMPARE_CAP), truncated: diffs.length > COMPARE_CAP,
      ...(w.error ? { webflowError: w.error } : {}), ...(d.error ? { d1Error: d.error } : {}),
      webflowMeta: w.meta, d1Meta: d.meta, version: VERSION }, 200);
  } catch (e) {
    return out({ ok: false, route: 'assemble', error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}

// v1.0.196 — one item as the copy holds it and as Webflow's published site holds it.
async function siteProbe(env, ctx, cfg, key, slug) {
  const collId = (cfg.collections || {})[key];
  const run = new Run(env, ctx, cfg, true, { site: true, noStore: true });
  run.live = false;
  const rows = (await run.d1List(collId)) || [];
  const it = rows.find(r => String(fdOf(r).slug || '').toLowerCase() === slug);
  if (!it) return { collection: key, slug, copy: null, note: 'No row in the copy has this slug.' };
  const copy = { id: it.id, isDraft: it.isDraft, isArchived: it.isArchived, lastUpdated: it.lastUpdated, lastPublished: it.lastPublished,
    liveOffAt: it.liveOffAt || null, rule: run.pubState(it) };
  let live = null;
  try { live = await run.wf('/collections/' + collId + '/items/' + it.id + '/live', true); } catch (e) { return { collection: key, slug, copy, webflowLive: { error: (e && e.message) || String(e) } }; }
  return { collection: key, slug, copy, webflowLive: live ? { found: true, lastPublished: live.lastPublished || null, lastUpdated: live.lastUpdated || null } : { found: false } };
}

// v1.0.189 — a clone answer with its JSON-in-a-string parts opened, so a difference names its row and field.
function cloneForCompare(c) {
  const o = Object.assign({}, c);
  const open = (t) => { try { return JSON.parse(t); } catch (e) { return t; } };
  try {
    const batch = JSON.parse(JSON.parse('"' + c.batchLiteral + '"'));
    o.ops = (batch.ops || []).map(op => ({ position: op.position, body: open(op.body) }));
  } catch (e) { o.ops = c.batchLiteral; }
  o.nlFieldData = open(c.nlFieldDataJson);
  o.planDesign = c.planDesignJson ? open(c.planDesignJson) : '';
  ['batchLiteral', 'nlFieldDataJson', 'nlCarriedJson', 'droppedJson', 'planDesignJson', 'planDesignJsonQuoted'].forEach(k => { delete o[k]; });
  return o;
}
const COMPARE_SETS = ['usedArticleIds'];   // HC-P-CH13-3: lists the pages use only as sets
// Differences between two JSON values. Arrays of objects with an id are matched by id, other arrays by position.
// v1.0.189 — a list named in COMPARE_SETS is compared as a set; any other list of ids in a different order is one difference.
function diffJson(a, b, path, out) {
  const short = v => { if (v === undefined) return '(absent)'; const t = JSON.stringify(v); return t && t.length > 160 ? t.slice(0, 157) + '...' : t; };
  if (a === b) return;
  const ta = Array.isArray(a) ? 'array' : (a === null ? 'null' : typeof a), tb = Array.isArray(b) ? 'array' : (b === null ? 'null' : typeof b);
  if (ta !== tb || (ta !== 'object' && ta !== 'array')) {
    if (JSON.stringify(a) !== JSON.stringify(b)) out.push({ path, webflow: short(a), d1: short(b) });
    return;
  }
  if (ta === 'array') {
    const byId = a.concat(b).every(x => x && typeof x === 'object' && !Array.isArray(x) && typeof x.id === 'string');
    const isId = x => typeof x === 'string' && /^[0-9a-f]{24}$/.test(x);
    if (a.length && b.length && a.every(isId) && b.every(isId)) {                // v1.0.189: a list of ids
      const sa = a.slice().sort(), sb = b.slice().sort();
      const sameSet = sa.length === sb.length && sa.every((x, i) => x === sb[i]);
      const key = path.slice(path.lastIndexOf('.') + 1).replace(/\[.*$/, '');
      if (sameSet) { if (!COMPARE_SETS.includes(key) && a.join(',') !== b.join(',')) out.push({ path: path + ' (order)', webflow: short(a), d1: short(b) }); return; }
      if (COMPARE_SETS.includes(key)) { out.push({ path, webflow: short(sa.filter(x => !sb.includes(x))) + ' only here', d1: short(sb.filter(x => !sa.includes(x))) + ' only here' }); return; }
    }
    if (byId) {
      const ma = new Map(a.map(x => [x.id, x])), mb = new Map(b.map(x => [x.id, x]));
      const order = a.map(x => x.id).join(',') === b.map(x => x.id).join(',');
      if (!order && ma.size === mb.size && [...ma.keys()].every(k => mb.has(k))) out.push({ path: path + ' (order)', webflow: short(a.map(x => x.id)), d1: short(b.map(x => x.id)) });
      new Set([...ma.keys(), ...mb.keys()]).forEach(k => diffJson(ma.get(k), mb.get(k), path + '[id=' + k + ']', out));
    } else {
      for (let i = 0; i < Math.max(a.length, b.length); i++) diffJson(a[i], b[i], path + '[' + i + ']', out);
    }
    return;
  }
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => diffJson(a[k], b[k], path + '.' + k, out));
}

// v1.0.176 — each NL-BLOCKS row's version in ix-content's home table (slots, loose, edition rows). Read-only.
async function versionsInto(env, board) {
  const rows = [].concat(board.slots || [], board.loose || [],
    ...((board.editions || []).map(e => e.rows || [])));
  rows.forEach(r => { r.version = null; });
  const ids = [...new Set(rows.map(r => r.id).filter(id => /^[0-9a-f]{24}$/.test(id || '')))];
  if (!env.IX_DB) return { source: 'none', found: 0, missing: ids.length, why: 'This Worker has no IX_DB binding (database ix-content), so no row carries a version.' };
  const v = new Map();
  try {
    for (let i = 0; i < ids.length; i += 90) {                                   // HC-P-CH6-1
      const part = ids.slice(i, i + 90);
      const r = await env.IX_DB.prepare('SELECT id, version FROM nl_blocks WHERE id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all();
      (r.results || []).forEach(x => v.set(x.id, Number(x.version)));
    }
  } catch (e) {
    return { source: 'none', found: 0, missing: ids.length, why: 'The D1 copy could not be read for versions (' + ((e && e.message) || e) + ').' };
  }
  rows.forEach(r => { if (v.has(r.id) && Number.isInteger(v.get(r.id))) r.version = v.get(r.id); });
  const missing = ids.filter(id => !v.has(id));
  // v1.0.180 — each print item's version in the allocations home table, for the Picker's Match and free
  const al = board.allocations || [];
  al.forEach(a => { a.version = null; });
  const aIds = [...new Set(al.map(a => a.id).filter(id => /^[0-9a-f]{24}$/.test(id || '')))];
  const av = new Map();
  let aWhy = '';
  try {
    for (let i = 0; i < aIds.length; i += 90) {                                 // HC-P-CH6-1
      const part = aIds.slice(i, i + 90);
      const r = await env.IX_DB.prepare('SELECT id, version FROM allocations WHERE id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all();
      (r.results || []).forEach(x => av.set(x.id, Number(x.version)));
    }
  } catch (e) { aWhy = 'The D1 copy could not be read for print item versions (' + ((e && e.message) || e) + ').'; }
  al.forEach(a => { if (av.has(a.id) && Number.isInteger(av.get(a.id))) a.version = av.get(a.id); });
  const aMissing = aIds.filter(id => !av.has(id)).length;
  return { source: 'd1', found: ids.length - missing.length, missing: missing.length,
           why: missing.length ? missing.length + ' row(s) are not in ix-content yet (made moments ago, or the nightly check has not run); they carry no version.' : '',
           allocations: { found: aIds.length - aMissing, missing: aMissing,
             why: aWhy || (aMissing ? aMissing + ' print item(s) are not in ix-content yet; they carry no version.' : '') } };
}

// v1.0.175 — a home table from D1 on an ordinary read; on fresh=1 (the read after a save) Webflow's list, as before.
// v1.0.184 — with "d1" (run.homeFresh) also on fresh=1; read for one title when taId is known.
async function homeOrList(run, table, collId, name, taId) {
  if (run.d1on && (!run.fresh || run.homeFresh)) {
    const rows = await run.d1Home(table, taId);
    if (rows) { run.from(name, taId ? 'd1 (one title)' : 'd1'); return rows; }
  }
  run.from(name, 'webflow');
  return run.listAll(collId);
}

async function buildBoard(run, planId) {
  const C = run.cfg.collections;
  const cfg = run.cfg;
  const B = JOIN.block, A = JOIN.alloc;

  // 1. Plan, rows and allocations fresh; slow lists and schemas cached.
  const taHint = await run.d1TitleOfPlan(C.plan, planId);                   // v1.0.184: read the home tables for this title only
  const [plan, blocksAll, allocAll, ads, customers, blockSchema, planSchema, allocSchema, titles, designs] = await Promise.all([
    run.getItem('PUBLICATION PLAN', C.plan, planId),
    homeOrList(run, 'nl_blocks', C.blocks, 'NL-BLOCKS', taHint),             // v1.0.175: D1 on an ordinary read; v1.0.184 title
    homeOrList(run, 'allocations', C.allocations, 'ALLOCATIONS', taHint),     // v1.0.175
    run.cachedList('ads', C.ads),
    run.cachedList('customers', C.customers),
    run.cachedSchema('blocks', C.blocks),
    run.cachedSchema('plan', C.plan),
    run.cachedSchema('allocations', C.allocations),
    run.cachedList('titles', C.titles),                       // v1.0.10
    /^[0-9a-f]{24}$/.test(C.designs || '') ? run.cachedList('designs', C.designs) : Promise.resolve(null),   // v1.0.21
  ]);
  if (!plan) throw httpErr(404, 'planId is not in the PUBLICATION PLAN collection.');
  // v1.0.28 — sections and the publisher, for each slot's section
  const [sectionsAll, publishersAll] = await Promise.all([
    /^[0-9a-f]{24}$/.test(C.sections || '') ? run.cachedList('sections', C.sections) : Promise.resolve([]),
    /^[0-9a-f]{24}$/.test(C.publishers || '') ? run.cachedList('publishers', C.publishers) : Promise.resolve([]),
  ]);
  if (!/^[0-9a-f]{24}$/.test(C.sections || '')) run.warn('IX_CONFIG.collections has no sections id; slots answer no section.');
  const adSchema = await run.cachedSchema('ads', C.ads);   // v1.0.25, option labels for the ad shelf
  noteAdsSchema(adSchema);                                 // v1.0.154: Archived versions hold no shape
  // v1.0.48 — SECTIONS option labels, for the article type (v1.0.49: Section only).
  const secSchema = /^[0-9a-f]{24}$/.test(C.sections || '') ? await run.cachedSchema('sections', C.sections) : null;
  const secOpts = optionMaps(secSchema);
  if (secSchema && !secOpts[JOIN.sections.type]) run.warn('SECTIONS has no Option field "' + JOIN.sections.type + '"; a Section\'s type cannot be read.');
  const secFrField = (((secSchema && secSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && f.validations && f.validations.collectionId === C.franchises) || {}).slug || '';   // v1.0.210
  // v1.0.33 — the DESIGNS schema, for its block-type labels.
  const designSchema = designs ? await run.cachedSchema('designs', C.designs) : null;

  const blockOpts = optionMaps(blockSchema);
  const planOpts = optionMaps(planSchema);
  const allocOpts = optionMaps(allocSchema);
  // v1.0.51 — which title owns an ALLOCATIONS row, found from the schema.
  const planTa = refId((plan.fieldData || {})[JOIN.planBoard.titleAdmin]);
  const allocTitleFields = (() => {
    const fs = (allocSchema && allocSchema.fields) || [];
    const isRef = f => f.type === 'Reference' || f.type === 'MultiReference';
    if (cfg.allocationsTitleField) {
      const hit = fs.filter(f => f.slug === cfg.allocationsTitleField);
      if (!hit.length) run.warn('IX_CONFIG.allocationsTitleField names "' + cfg.allocationsTitleField + '", which ALLOCATIONS does not have.');
      return hit;
    }
    return fs.filter(f => isRef(f) && f.validations && f.validations.collectionId === C.titles);
  })();
  if (!allocTitleFields.length) run.warn('ALLOCATIONS has no Reference field pointing at TITLES-ADMIN, so an allocation is never matched to this plan by its asset alone; only allocations recorded on the plan or held by a tile are listed.');
  if (!planTa) run.warn('This plan has no ' + JOIN.planBoard.titleAdmin + '; no allocation is matched to it by its asset alone.');
  const allocTitles = a => {
    const fd = a.fieldData || {}, ids = [];
    allocTitleFields.forEach(f => refIds(fd[f.slug]).forEach(id => { if (!ids.includes(id)) ids.push(id); }));
    return ids;
  };
  const assetTypes = cfg.assetTypes;
  const blockTypes = cfg.blockTypes || {};
  const accepts = cfg.slotAccepts;
  const looseFrom = Number(cfg.loosePositionFrom);
  const hidden = cfg.hiddenDispositions.map(keyOf);

  // 2. Config checks against Webflow's own option lists.
  configChecks(run, blockOpts, assetTypes, blockTypes, accepts);
  // v1.0.12 — the Greeting fields must exist on NL-BLOCKS.
  const blockSlugs = new Set(((blockSchema && blockSchema.fields) || []).map(f => f.slug));
  [B.greetTitle, B.greetParagraph, B.greetSupershort].forEach(slug => {
    if (!blockSlugs.has(slug)) run.warn('NL-BLOCKS has no field "' + slug + '"; the Greeting card cannot read or show it.');
  });
  // v1.0.16 — the field that holds a print item in a tile before its article exists.
  const hasAllocField = blockSlugs.has(B.allocation);
  if (!hasAllocField) run.warn('NL-BLOCKS has no field "' + B.allocation + '"; a tile cannot hold a print item without an article.');
  // v1.0.53 — the Done tick on a list block.
  const hasListDone = blockSlugs.has(B.listDone);
  const hasGreetDone = blockSlugs.has(B.greetDone);   // v1.0.67
  if (!hasGreetDone) run.warn('NL-BLOCKS has no field "' + B.greetDone + '"; the Greeting tab cannot mark the newsletter done.');
  const hasGreetBasis = blockSlugs.has(B.greetBasis);   // v1.0.68
  const greetWordSlug = (s) => blockSlugs.has(s) ? s : null;   // v1.0.181
  if (!hasGreetBasis) run.warn('NL-BLOCKS has no field "' + B.greetBasis + '"; the Words tab cannot tell whether the words are older than the issue.');
  if (!hasListDone) run.warn('NL-BLOCKS has no field "' + B.listDone + '"; the Picker cannot mark an Events or Real Estate list done, and Publish cannot check it.');
  const hasNote = blockSlugs.has(B.note);   // v1.0.75
  const hasPin = blockSlugs.has(B.pin);     // v1.0.173
  if (!hasPin) run.warn('NL-BLOCKS has no field "' + B.pin + '"; a banner cannot be pinned in place on the web.');
  if (!hasNote) run.warn('NL-BLOCKS has no field "' + B.note + '"; a slot cannot hold a note, and Compile cannot see one.');
  const noteOf = b => hasNote ? (String((b.fieldData || {})[B.note] || '').trim() || null) : null;   // v1.0.75
  const allocIdOf = b => {
    if (!hasAllocField) return '';
    const v = String((b.fieldData || {})[B.allocation] || '').trim();
    return /^[0-9a-f]{24}$/.test(v) ? v : '';
  };
  const allocById = index(allocAll);

  // 3. This plan's rows, in position order.
  const rows = blocksAll
    .filter(b => refId((b.fieldData || {})[B.plan]) === planId)
    .sort((a, b) => num(a.fieldData.position) - num(b.fieldData.position));
  const parsed = rows.map(b => parseDJ((b.fieldData || {})[B.designJson], 'block ' + b.id, run));

  // 4. This plan's allocations, minus hidden dispositions, in page order.
  // v1.0.15 - an article placed in this plan counts, recorded or not.
  const inPlan = new Set();
  rows.forEach(b => { const fd = b.fieldData || {};
    [B.article, B.events, B.re].forEach(f => refIds(fd[f]).forEach(id => inPlan.add(id))); });
  const heldIn = new Set();                                   // v1.0.16
  rows.forEach(b => { const id = allocIdOf(b); if (id) heldIn.add(id); });
  const recordedHere = a => refIds((a.fieldData || {})[A.plans]).includes(planId);
  const placedHere = a => { const fd = a.fieldData || {};
    return heldIn.has(a.id) ||
      [A.article, A.event, A.re].some(f => f && refIds(fd[f]).some(id => inPlan.has(id))); };
  // v1.0.51 — never another title's row; a row with no title only when
  // linked explicitly, never by its asset alone.
  let otherTitle = 0;
  const allocs = allocAll
    .filter(a => {
      const ts = allocTitles(a);
      if (ts.length && !ts.includes(planTa)) {
        if (recordedHere(a) || placedHere(a)) otherTitle++;
        return false;
      }
      if (recordedHere(a) || heldIn.has(a.id)) return true;
      return ts.length > 0 && !!planTa && placedHere(a);
    })
    .map(a => Object.assign({}, a, {
      _type: keyOf(optName(allocOpts, A.type, (a.fieldData || {})[A.type])),
      _disp: keyOf(optName(allocOpts, A.disposition, (a.fieldData || {})[A.disposition])),
    }))
    .filter(a => !hidden.includes(a._disp))
    .sort((a, b) => num(a.fieldData[A.page]) - num(b.fieldData[A.page]) ||
                    num(a.fieldData[A.pdfPage]) - num(b.fieldData[A.pdfPage]));
  if (otherTitle) run.warn(otherTitle + ' allocation' + (otherTitle === 1 ? ' belongs' : 's belong') +
    ' to another title and ' + (otherTitle === 1 ? 'is' : 'are') + ' not listed on this plan, though ' +
    (otherTitle === 1 ? 'its' : 'their') + ' asset is placed or recorded here.');

  // 5. Read every article, event and listing named anywhere, by id.
  const want = { articles: new Set(), events: new Set(), re: new Set() };
  rows.forEach(b => {
    const fd = b.fieldData || {};
    refIds(fd[B.article]).forEach(id => want.articles.add(id));
    refIds(fd[B.events]).forEach(id => want.events.add(id));
    refIds(fd[B.re]).forEach(id => want.re.add(id));
  });
  rows.forEach((b, i) => {                                    // v1.0.33: design-json lists too
    eventIdsFor(b.fieldData || {}, parsed[i]).forEach(id => want.events.add(id));
    reIdsFor(b.fieldData || {}, parsed[i]).forEach(id => want.re.add(id));
  });
  allocs.forEach(a => {
    const fd = a.fieldData || {};
    refIds(fd[A.article]).forEach(id => want.articles.add(id));
    refIds(fd[A.event]).forEach(id => want.events.add(id));
    refIds(fd[A.re]).forEach(id => want.re.add(id));
  });
  const [articles, events, reItems] = await Promise.all([
    run.getMany('ARTICLES', C.articles, [...want.articles]),
    run.getMany('EVENTS', C.events, [...want.events]),
    run.getMany('RE LISTINGS', C.re, [...want.re]),
  ]);
  const adsBy = index(ads), custBy = index(customers);

  const custName = (raw) => {
    const id = refId(Array.isArray(raw) ? raw[0] : raw);
    if (!id) return null;
    const c = custBy.get(id);
    return c ? String((c.fieldData || {}).name || '') : null;
  };
  // One asset reference, shaped for the page.
  const shape = (kind, raw, where) => {
    const id = refId(Array.isArray(raw) ? raw[0] : raw);
    if (!id) return null;
    let item = null;
    if (kind === 'article') item = articles.get(id);
    else if (kind === 'ad') item = adsBy.get(id);
    else if (kind === 'event') item = events.get(id);
    else if (kind === 're') item = reItems.get(id);
    if (!item) {
      run.warn(where + ': ' + kind + ' ' + id + ' was not found.');
      return { kind, id, name: null, customer: null, thumb: null, missing: true };
    }
    const f = item.fieldData || {};
    let customer = null, thumb = null;
    if (kind === 'article') {
      customer = custName(f[JOIN.article.author]);
      thumb = ucSized(f['main-image-ulc-link---1-1-ratio'], ASM.uc.card) || null;   // v1.0.123 sized; v1.0.201 no main-image fallback
    } else if (kind === 'ad') {
      customer = custName(f[JOIN.ad.customer]);
      thumb = ucSized(adMainPicture(f), ASM.uc.ad) || null;                                                        // v1.0.192 sized; v1.0.213 the row's picture
    } else if (kind === 're') {
      customer = custName(f[JOIN.re.agent]);
      thumb = ucSized(rePhotoOf(f), ASM.uc.card) || null;                                                          // v1.0.192 sized
    } else if (kind === 'event') {
      thumb = ucSized(evPhotoOf(f), ASM.uc.card) || null;                                                         // v1.0.192 sized; v1.0.202 evPhotoOf
    }
    const out = { kind, id, name: String(f.name || ''), customer, thumb };
    if (kind === 'article') out.ogSrc = String(f[JOIN.article.ogSrc] || '').trim() || null;   // v1.0.33
    if (kind === 'article') {                                                                 // v1.0.45: the EC badge
      const au = custBy.get(refId(Array.isArray(f[JOIN.article.author]) ? f[JOIN.article.author][0] : f[JOIN.article.author]));
      out.ec = EC_RULE(f, (au && au.fieldData) || {}) === 1;
      out.noByline = noByline(f);                                                             // v1.0.229
      out.writer = out.noByline ? null : (String(f.writername || '').trim() || null);         // the byline 206 prints as f_author
      out.writerTitle = out.noByline ? null : (String(f.writertitle || '').trim() || null);   // v1.0.174
      out.customerId = refId(Array.isArray(f[JOIN.article.author]) ? f[JOIN.article.author][0] : f[JOIN.article.author]) || null;   // v1.0.174
      out.paid = f[JOIN.article.paid] === true;                                               // v1.0.174
      out.bylineBusiness = f['show-business-in-byline'] === true;                             // v1.0.174, slug as /assemble
      out.dek = firstWords(f['post-summary'], 24);                                            // v1.0.46
      out.emailTeaser = !!String(f['short-article-summary'] || '').trim();                    // v1.0.225
      const sec = sectionsBy.get(refId(Array.isArray(f[JOIN.article.section]) ? f[JOIN.article.section][0] : f[JOIN.article.section]));
      out.sectionType = sec ? (firstWord(optName(secOpts, JOIN.sections.type, (sec.fieldData || {})[JOIN.sections.type])).toUpperCase() || null) : null;
      out.sectionName = sec ? (String((sec.fieldData || {}).name || '').trim() || null) : null;   // v1.0.52
    }
    if (kind === 'ad') out.hasLink = !!String(f[JOIN.ad.redirectLink] || '').trim();          // v1.0.46
    return out;
  };
  const FIELD_KIND = { [B.article]: 'article', [B.ad]: 'ad', [B.events]: 'event', [B.re]: 're' };

  // v1.0.28 — each slot's section and sponsor, as /issue-data finds them.
  const sectionsBy = index(sectionsAll || []);
  const bTa = byId(titles, refId((plan.fieldData || {})[JOIN.planBoard.titleAdmin]));
  const bPub = bTa ? byId(publishersAll || [], refId((bTa.fieldData || {})[JOIN.title.publisher])) : null;
  const bTitleDJ = bTa ? parseDJ((bTa.fieldData || {})[JOIN.title.designJson], 'TITLES-ADMIN', run) : {};
  const bPlanDJ = parseDJ((plan.fieldData || {})[JOIN.plan.designJson], 'PUBLICATION PLAN', run);
  const bPubDJ = bPub ? parseDJ((bPub.fieldData || {})[JOIN.publisher.designJson], 'PUBLISHERS', run) : {};
  const sectionOfSlot = (fd, dj, label, where) => {
    const art = articles.get(refId(Array.isArray(fd[B.article]) ? fd[B.article][0] : fd[B.article]));
    let id = null, from = null;
    if (art) { id = refId((art.fieldData || {})[JOIN.article.section]); from = id ? 'article' : null; }
    else {
      const f = sectionIdFor(label || '', [['block', dj, true], ['plan', bPlanDJ], ['title', bTitleDJ], ['publisher', bPubDJ]]);
      if (f) { id = f.id; from = f.level; }
    }
    if (!id) return null;
    const sec = sectionsBy.get(id);
    if (!sec) { run.warn(where + ': section ' + id + ' is not in SECTIONS.'); return null; }
    return { id, name: String((sec.fieldData || {}).name || ''), from, franchiseId: secFrField ? (refIds((sec.fieldData || {})[secFrField])[0] || null) : null };   // v1.0.210
  };
  const sponsorOfSlot = (fd) => {
    const id = refId(Array.isArray(fd[B.sponsor]) ? fd[B.sponsor][0] : fd[B.sponsor]);
    return id ? { id, name: custName(id) } : null;
  };

  // v1.0.45 — the ads that print inside an article, as /assemble finds them.
  // v1.0.154 — the customer's current banner (CUSTOMERS current-banner-ad), the site's rule. ADS Status,
  // add-type and default-paid-ad-ulc-link are no longer read.
  const adByLive = index((ads || []).filter(a => !a.isArchived));
  const firstBanner = { get(cid) {
    const c = cid ? custBy.get(cid) : null;
    const r = c ? currentRowsOf(c, adByLive, null).banner : null;
    return r ? { thumb: ucSized(shapeContent(fdOf(r), 'banner'), ASM.uc.ad) || null, redirect: String(fdOf(r)[JOIN.ad.redirectLink] || '').trim() } : null;
  } };
  const paidYes = (() => {
    const m = blockOpts[ASM.slugs.isPaid];
    if (!m) return null;
    return Object.keys(m).find(k => String(m[k]).trim().toLowerCase() === ASM.yesLabel) || null;
  })();
  const insideOf = (fd) => {
    const out = [];
    // v1.0.173 — paid is the article's (Paid Article + Customer); NL-BLOCKS is-paid is not read.
    const artId = refId(Array.isArray(fd[B.article]) ? fd[B.article][0] : fd[B.article]);
    const art = artId ? articles.get(artId) : null;
    const afdI = (art && art.fieldData) || {};
    if (afdI[JOIN.article.paid] === true) {
      const payer = refId(Array.isArray(afdI[JOIN.article.author]) ? afdI[JOIN.article.author][0] : afdI[JOIN.article.author]);
      const ad = payer ? (firstBanner.get(payer) || null) : null;
      out.push({ kind: 'paid', articleId: artId, customer: payer ? custName(payer) : '', thumb: ad ? ad.thumb : null, prints: !!(ad && ad.redirect) });
    }
    const sp = refId(Array.isArray(fd[B.sponsor]) ? fd[B.sponsor][0] : fd[B.sponsor]);
    if (sp) {
      const ad = firstBanner.get(sp) || null;
      out.push({ kind: 'sponsor', customer: custName(sp), thumb: (ad && ad.thumb) || null, prints: !!(ad && ad.thumb) });   // v1.0.154: no default-paid-ad fallback
    }
    return out;
  };

  // v1.0.33 — what the Compile pre-check needs.
  const CX = compileContext(run, cfg, blockOpts, designs, designSchema, { events, reItems, adsBy });
  CX.tz = String(((bTa && bTa.fieldData) || {})['title-timezone'] || '').trim() || ASM.tzDefault;   // v1.0.46
  CX.custName = custName;                                                                      // v1.0.46

  // 6. Slots and loose rows.
  // v1.0.77 — fill-ins: the article's type and the one design.
  const fillArt = articleTypeMap(cfg);
  const fillRawOf = {};
  Object.keys(blockTypes).forEach(id => { const l = blockTypes[id]; if (l && fillRawOf[l] === undefined) fillRawOf[l] = id; });
  const fillTaId = bTa ? bTa.id : '';
  const fillOf = (slot) => {
    const stored = String(slot.blockType || '');
    let label = stored, type = null, design = null;
    if (slot.assetType === 'article' && slot.asset && !slot.asset.missing) {
      const a = String(slot.asset.sectionType || '').toUpperCase();
      const want = a ? fillArt[a] : null;
      if (want && want.toUpperCase() !== stored.toUpperCase() && fillRawOf[want]) { type = { from: stored || null, to: want }; label = want; }
    }
    if (label && CX.configured && CX.laneOf(label) && CX.laneOf(label) !== 'not-email') {
      const code = CX.codeOf(label);
      if (!designFitsTpl(designs, slot.design, code)) {
        const row = soleDesignOf(designs, bTitleDJ, fillTaId, label, code);
        if (row && row.id !== slot.design) design = { from: slot.design || null, to: row.id, name: String((row.fieldData || {}).name || '').trim() || row.id };
      }
    }
    // v1.0.165 — a list block's design follows its count: a stored design made for another count is filled with the row made for this one.
    if (!design && designs && slot.design && Number.isInteger(slot.listCount) && slot.listCount > 0) {
      const D = JOIN.design, cur = byId(designs, slot.design), cf = (cur && cur.fieldData) || {};
      const cnt = v => { if (v === null || v === undefined || v === '') return null; const k = Number(v); return Number.isInteger(k) && k > 0 ? k : null; };
      const have = cnt(cf[D.itemCount]);
      if (cur && have !== null && have !== slot.listCount) {
        const fits = designs.filter(r => { const f = r.fieldData || {};
          return !r.isArchived && !r.isDraft && f[D.type] === cf[D.type] && cnt(f[D.itemCount]) === slot.listCount && String(f[D.templateWeb] || '').trim(); });
        const mine = fits.filter(r => refIds((r.fieldData || {})[D.titles]).indexOf(fillTaId) !== -1);
        const glob = fits.filter(r => !refIds((r.fieldData || {})[D.titles]).length);
        const row = mine[0] || glob[0] || null;
        if (row) design = { from: slot.design, to: row.id, name: String((row.fieldData || {}).name || '').trim() || row.id, why: 'count' };
      }
    }
    return (type || design) ? { type, design, rawType: type ? fillRawOf[type.to] : null } : null;
  };
  const slots = [], loose = [];
  const placedAt = new Map();    // asset id -> { blockId, position, loose }
  const place = (id, b, isLoose) => {
    if (!id || placedAt.has(id)) return;
    placedAt.set(id, { blockId: b.id, position: num(b.fieldData.position), loose: isLoose });
  };
  // v1.0.16 — ALLOCATIONS id -> the first tile of this plan holding it.
  const heldAt = new Map();
  const allocOf = (b, where) => {
    const id = allocIdOf(b);
    if (!id) return null;
    const pos = num(b.fieldData.position);
    if (!heldAt.has(id)) heldAt.set(id, { blockId: b.id, position: pos, loose: pos >= looseFrom });
    const a = allocById.get(id);
    if (!a) { run.warn(where + ': ' + B.allocation + ' ' + id + ' is not an ALLOCATIONS item.'); return { id, missing: true }; }
    const fd = a.fieldData || {};
    return { id, printTitle: String(fd[A.printTitle] || fd.name || ''),
             type: keyOf(optName(allocOpts, A.type, fd[A.type])) };
  };
  rows.forEach((b, i) => {
    const fd = b.fieldData || {};
    const pos = num(fd.position);
    const where = 'NL-BLOCKS ' + b.id + ' (position ' + fd.position + ')';
    const dj = parsed[i];

    if (pos >= looseFrom) {
      let asset = null;
      for (const field of [B.article, B.ad, B.events, B.re]) {
        const a = shape(FIELD_KIND[field], fd[field], where);
        if (a) { asset = { kind: a.kind, id: a.id, name: a.name, customer: a.customer }; break; }
      }
      const allocation = allocOf(b, where);                   // v1.0.16
      if (!asset && !allocation) run.warn(where + ' is a loose row with no asset.');
      else if (asset) place(asset.id, b, true);
      loose.push({ id: b.id, position: pos, asset, allocation });
      return;
    }

    const atRaw = String(fd[B.assetType] || '');
    let assetType = null;
    if (!atRaw) run.warn(where + ' has no asset type.');
    else if (!assetTypes[atRaw]) run.warn(where + ': asset-type option ' + atRaw + ' (' +
      (optName(blockOpts, B.assetType, atRaw) || 'unknown') + ') is not in IX_CONFIG.assetTypes.');
    else assetType = assetTypes[atRaw];

    const btRaw = String(fd[B.type] || '');
    let blockType = '';
    if (btRaw) {
      blockType = blockTypes[btRaw] || null;
      if (!blockType) run.warn(where + ': block-type option ' + btRaw + ' (' +
        (optName(blockOpts, B.type, btRaw) || 'unknown') + ') is not in IX_CONFIG.blockTypes.');
    }

    let asset = null, listCount = null, list = null;
    const field = assetType ? accepts[assetType] : undefined;
    if (assetType && field === undefined) run.warn('IX_CONFIG.slotAccepts has no entry for "' + assetType + '".');
    if (field === LIST) {
      let ids = [];
      if (assetType === 'event') ids = eventIdsFor(fd, dj);
      else if (assetType === 're') ids = reIdsFor(fd, dj);
      else ids = idList(dj && dj.txaAds);
      listCount = ids.length;
      ids.forEach(id => place(id, b, false));
      // v1.0.18 — what the Picker needs to write this list back safely
      const rawDJ = fd[B.designJson] == null ? '' : String(fd[B.designJson]);
      let jsonOk = true;
      if (rawDJ.trim()) { try { const v = JSON.parse(rawDJ); jsonOk = !!v && typeof v === 'object' && !Array.isArray(v); } catch (e) { jsonOk = false; } }
      const key = LIST_KEYS[assetType] || null;
      if (!key) run.warn('LIST_KEYS has no design-json key for list asset type "' + assetType + '".');
      const inDJ = key ? idList(dj && dj[key]).length : 0;
      list = { key, ids, from: inDJ ? 'design-json' : (ids.length ? 'reference' : 'none'), designJson: rawDJ, jsonOk };
    } else if (field) {
      const kind = FIELD_KIND[field];
      if (!kind) run.warn('IX_CONFIG.slotAccepts names "' + field + '", which is not an asset field this Worker reads.');
      else {
        asset = shape(kind, fd[field], where);
        if (asset) place(asset.id, b, false);
      }
    }

    const slot = {
      id: b.id,
      name: String(fd.name || ''),                            // v1.0.168: the NL-BLOCKS item name, for by-hand fixes
      position: pos,
      slotKey: String(fd[B.slotKey] || ''),
      assetType,
      blockType,
      endGroup: fd[B.endGroup] === true,
      blockText: String(fd[B.blockText] || ''),
      asset,
      listCount,
      listDone: field === LIST ? (hasListDone ? fd[B.listDone] === true : null) : null,   // v1.0.53
      note: noteOf(b),                                        // v1.0.75: the note holding this slot, or null
      pinned: assetType === 'ad' ? (hasPin && fd[B.pin] === true) : null,   // v1.0.173
      allocation: allocOf(b, where),                          // v1.0.16
      design: refId(fd[B.design]),                            // v1.0.23
      needsAck: waitsOnAd(fd[cloneCfg(cfg).ackField], cloneCfg(cfg)),   // v1.0.23; tokens v1.0.132
      pending: pendingOf(fd[cloneCfg(cfg).ackField], cloneCfg(cfg)),     // v1.0.132
      section: sectionOfSlot(fd, dj, blockType, where),        // v1.0.28
      sponsor: sponsorOfSlot(fd),                              // v1.0.28
      updatedAt: String(b.lastUpdated || b.createdOn || ''),   // v1.0.66: the row's own stamp, for the greeting's stale rule
    };
    if (list) slot.list = list;                               // v1.0.18
    if (assetType === 'article') slot.inside = insideOf(fd);   // v1.0.45
    const fill = fillOf(slot);                                 // v1.0.77
    slot.fill = fill ? { type: fill.type, design: fill.design } : null;
    compileFactsOf(CX, slot, fd, btRaw, list, dj, fill ? { btRaw: fill.rawType || btRaw, design: fill.design ? fill.design.to : slot.design } : null);   // v1.0.33, fill-ins v1.0.77
    // v1.0.77 — the Find's theme, this issue's own (HC-W-77-1).
    if (String(blockType || '').toUpperCase() === 'TXA' || (fill && fill.type && String(fill.type.to).toUpperCase() === 'TXA')) {
      const own = String((dj && dj.txaKicker) || '').trim(), pl = String((bPlanDJ && bPlanDJ.txaKicker) || '').trim();
      slot.theme = own || pl || null;
      slot.themeFrom = own ? 'block' : (pl ? 'plan' : null);
    }
    // v1.0.12 — the Greeting row carries its own words.
    if (blockType === 'GR') {
      slot.greeting = {
        title: String(fd[B.greetTitle] || ''),
        paragraph: String(fd[B.greetParagraph] || ''),
        supershort: String(fd[B.greetSupershort] || ''),
      };
      slot.greetingDone = hasGreetDone ? fd[B.greetDone] === true : null;   // v1.0.67
      slot.greeting.basis = { hasField: hasGreetBasis, stored: hasGreetBasis ? (String(fd[B.greetBasis] || '').trim() || null) : null, now: '', changes: [], stale: false };   // v1.0.68, filled in 6b
    }
    slots.push(slot);
  });

  // 6b. v1.0.68 — the words basis: the issue as the words see it, and the
  // diff against the basis stored when they were last saved or kept.
  basisOnBoard(slots, { articles, events, adsBy });

  // 7. Allocations, with their linked asset and where it sits.
  const sec = sectionsOf(run, cfg.sections, assetTypes, allocOpts);   // v1.0.16
  const allocations = allocs.map(a => {
    const fd = a.fieldData || {};
    const where = 'ALLOCATIONS ' + a.id + ' (page ' + fd[A.page] + ')';
    let asset = null;
    for (const [field, kind] of [[A.article, 'article'], [A.event, 'event'], [A.re, 're'], [A.ad, 'ad']]) {
      const s = shape(kind, fd[field], where);
      if (s) { asset = { kind: s.kind, id: s.id, name: s.name }; break; }
    }
    // v1.0.12 — paid: the rule (Article + Customer), or the hand override.
    const customer = String(fd[A.customer] || '').trim() || null;
    const ovr = String(fd[A.paidOverride] || '').trim().toLowerCase();
    const paidOverride = (ovr === 'paid' || ovr === 'not-paid') ? ovr : null;
    if (ovr && !paidOverride) run.warn(where + ': paid-override "' + ovr + '" is not "paid" or "not-paid"; the rule decides.');
    const paid = paidOverride ? paidOverride === 'paid' : (a._type === 'article' && !!customer);
    return {
      id: a.id,
      printTitle: String(fd[A.printTitle] || fd.name || ''),
      section: String(fd[A.section] || ''),
      page: fd[A.page] == null ? null : num(fd[A.page]),
      pdfPage: fd[A.pdfPage] == null ? null : num(fd[A.pdfPage]),
      pdfUrl: String(fd[A.pdfUrl] || ''),
      byline: String(fd[A.byline] || '').trim(),                    // v1.0.19
      imageCount: num(fd[A.imageCount]) || 0,                       // v1.0.19
      issueName: String(fd[A.issueName] || '').trim(),              // v1.0.19
      issuePages: fd[A.issuePages] == null ? null : (num(fd[A.issuePages]) || null),   // v1.0.19
      type: a._type,
      disposition: a._disp,
      plans: refIds(fd[A.plans]),                              // v1.0.14
      recorded: refIds(fd[A.plans]).includes(planId),          // v1.0.15
      asset,
      // v1.0.16 — via says what put it there: its asset, or the tile holding its id.
      placement: (asset && placedAt.get(asset.id)) ? Object.assign({ via: 'asset' }, placedAt.get(asset.id))
               : (heldAt.get(a.id) ? Object.assign({ via: 'allocation' }, heldAt.get(a.id)) : null),
      sectionKey: sec.keyFor(a._type),                         // v1.0.16
      customer, paidOverride,                                  // v1.0.12
      paidNote: String(fd[A.paidNote] || '').trim() || null,   // v1.0.12
      paid,                                                    // v1.0.12
    };
  });

  const writeIds = writeIdsOf(run, assetTypes, blockTypes);   // v1.0.12
  const pfd = plan.fieldData || {};
  // v1.0.10 — the title's own name, never one typed into a page.
  const taId = refId(pfd[JOIN.planBoard.titleAdmin]);
  const ta = taId ? byId(titles, taId) : null;
  if (!taId) run.warn('This PUBLICATION PLAN has no title-admin set.');
  else if (!ta) run.warn('TITLES-ADMIN ' + taId + ' (this plan\'s title) was not found.');
  const sb = await splashBoardOf(run, planId, ads, taId, plan);              // v1.0.29 (was inline); v1.0.169: plan
  const layoutTypes = layoutTypesOf(run, cfg, writeIds);                     // v1.0.36
  // v1.0.64 (D15) — every block type the catalog can add, so designChoices can say which types the plan lacks.
  const catalogAddLabels = (catalogOf(run, cfg, writeIds) || []).filter(e => e.blocks && e.add).map(e => e.add);
  const typeMismatches = typeChecksOf(run, slots, layoutTypes);              // v1.0.48
  // v1.0.52 — Compile leaves a mismatched article block out; say so here.
  slots.forEach(s => {
    const tc = s.typeCheck;
    if (!tc || tc.ok !== false || !s.compile || s.compile.state !== 'compiles') return;
    if (s.fill && s.fill.type) return;                                       // v1.0.77: the type follows the article
    s.compile = { state: 'left-out', lane: s.compile.lane, kind: 'article-type',
      why: typeWhy(tc.article, s.asset && s.asset.sectionName, tc.block) };
  });
  const wxLabel = weatherLabelOf(cfg);                                       // v1.0.42
  const wxIds = slots.filter(s => String(s.blockLabel || '').toUpperCase() === wxLabel).map(s => s.id);
  const board = {
    plan: {
      id: plan.id,
      name: String(pfd.name || ''),
      date: pfd[JOIN.planBoard.date] || null,
      titleAdminId: taId,
      titleName: ta ? (String((ta.fieldData || {}).name || '').trim() || null) : null,   // v1.0.10
      titleSlug: ta ? (String((ta.fieldData || {}).slug || '').trim() || null) : null,   // v1.0.11
      issueNumber: String(pfd[JOIN.planBoard.issueNumber] == null ? '' : pfd[JOIN.planBoard.issueNumber]).trim(),   // v1.0.36
      planningStatus: optName(planOpts, JOIN.planBoard.status, pfd[JOIN.planBoard.status]) || null,
      locked: lockedTest(run, cfg, planOpts)(optName(planOpts, JOIN.planBoard.status, pfd[JOIN.planBoard.status]) || null),   // v1.0.16
      saved: savedOf(rows),                                                                  // v1.0.69: the stale test's basis
    },
    slots, loose, allocations,
    sections: sec.list,                                  // v1.0.16
    blockFields: { plan: B.plan, name: 'name', slotKey: B.slotKey, position: 'position', type: B.type, assetType: B.assetType, endGroup: B.endGroup,   // v1.0.179
      allocation: B.allocation, design: B.design, designJson: B.designJson, listDone: hasListDone ? B.listDone : null, greetingDone: hasGreetDone ? B.greetDone : null, greetingBasis: hasGreetBasis ? B.greetBasis : null, note: hasNote ? B.note : null, pin: hasPin ? B.pin : null,
      greetingTitle: greetWordSlug(B.greetTitle), greetingParagraph: greetWordSlug(B.greetParagraph), greetingSupershort: greetWordSlug(B.greetSupershort) },   // v1.0.181 greeting words; v1.0.16, design v1.0.34, listDone v1.0.53, greetingDone v1.0.67, greetingBasis v1.0.68, note v1.0.75
    holds: holdsOf(slots),                                                   // v1.0.75: notes and reserved tiles that stop Compile (RT-9, RT-9a)
    shelf: { usedArticleIds: usedArticleIdsOf(blocksAll, planId) },        // v1.0.75: for the Picker's three-group shelf (RT-9b)
    accepts,
    writeIds,                                            // v1.0.12
    addTypes: withDesigns(run, addTypesOf(run, cfg.addTypes, writeIds), designs, ta),   // v1.0.12, designs v1.0.21
    linkFields: { article: A.article, event: A.event, re: A.re, ad: A.ad },   // v1.0.13
    allocFields: { plans: A.plans, disposition: A.disposition },             // v1.0.180: what a print-item free writes
    loosePositionFrom: Number(cfg.loosePositionFrom),                         // v1.0.13
    adPool: adPoolOf(run, ads, adSchema, taId, custName),                    // v1.0.25
    house: (() => {                                                           // v1.0.84
      const kinds = houseKindsOf(run, ads, adSchema, taId, cfg);
      const quiet = { warn: () => {} };                                       // the catalog's own warnings belong to /catalog
      const cat = catalogOf(quiet, cfg, writeIds) || [];
      return { kinds, layout: ta ? houseLayoutOf(run, ta.fieldData || {}, designs, cat, writeIds) : [] };
    })(),
    adFields: { ad: B.ad, sponsor: B.sponsor, approval: cloneCfg(cfg).ackField, approvalPending: cloneCfg(cfg).ackPending },   // v1.0.25, sponsor v1.0.28
    sponsorsMax: (Number.isInteger(cfg.sponsorsMax) && cfg.sponsorsMax > 0) ? cfg.sponsorsMax : null,   // v1.0.28
    splash: sb,                                                              // v1.0.27
    publish: await publishBoardOf(run, sb, ta, wxIds.length > 0),            // v1.0.29, weather v1.0.42
    weather: { label: wxLabel, blockIds: wxIds, inPlan: wxIds.length > 0 },  // v1.0.42
    compile: CX.summary(),                                                   // v1.0.33
    designChoices: designChoicesOf(run, CX, designs, taId, slots, layoutTypes.concat(catalogAddLabels)),   // v1.0.34, layout types v1.0.36, every catalog add label v1.0.64 (D15)
    customers: customersOf(run, customers, ads, taId),                      // v1.0.64 — the title's customers, for the Sponsors shelf; current{} v1.0.151
    editions: await editionsOf(run, cfg, planId, pfd, taId, blocksAll, planOpts, blockOpts),   // v1.0.36
    layout: { articleTypes: layoutTypes },                                   // v1.0.36
    typeMismatches,                                                          // v1.0.48
    catalog: catalogBoardOf(run, cfg, writeIds, slots, designs, ta,          // v1.0.43
      label => { const f = sectionIdFor(label, [['plan', bPlanDJ], ['title', bTitleDJ], ['publisher', bPubDJ]]);
                 const sec = f ? sectionsBy.get(f.id) : null;
                 return sec ? (String((sec.fieldData || {}).name || '').trim() || null) : null; }),
    photoKeys: JOIN.photo,                                                   // v1.0.34
    words: wordsBoardOf(),                                                   // v1.0.74 — the one table of word ranges (HC-W-74-1)
    _recs: { articles, events, reItems, adsBy },                             // v1.0.34, removed before answering
  };
  try { board.publish.send = await sendBoardOf(run, ta, bPub, board.plan, board.publish.release && board.publish.release.nlId); }   // v1.0.222
  catch (e) { board.publish.send = { problems: ['The send settings could not be read: ' + ((e && e.message) || e)] }; }
  wordsIntoSaved(board);                                                     // v1.0.72
  try { board.plan.saved.assets = assetStampsOf(board._recs, rows, B); }     // v1.0.227 ruling B
  catch (e) { run.warn('The items in this plan could not be listed for the stale test: ' + ((e && e.message) || e)); board.plan.saved.assets = null; }
  return board;
}
// v1.0.227 — every asset the plan's rows hold, with its last change, for Compile's stale test (ruling B).
function assetStampsOf(recs, rows, B) {
  const out = [], seen = new Set();
  const add = (kind, it) => {
    if (!it || !it.id || seen.has(it.id)) return;
    seen.add(it.id);
    const fd = it.fieldData || {};
    out.push({ kind, id: it.id, name: String(fd.name || '').trim() || null, at: String(it.lastUpdated || it.createdOn || '') || null });
  };
  ((recs && recs.articles) || []).forEach(it => add('article', it));
  ((recs && recs.events) || []).forEach(it => add('event', it));
  ((recs && recs.reItems) || []).forEach(it => add('re', it));
  const adsBy = recs && recs.adsBy;
  if (adsBy && typeof adsBy.get === 'function') {
    (rows || []).forEach(b => refIds((b.fieldData || {})[B.ad]).forEach(id => add('ad', adsBy.get(id))));
  }
  return out;
}

// v1.0.34 — the designs the Correct window may offer, per block label in
// this plan: 206's guard (template-file holds "email-<code>-" and a web
// template is set), live, and the DESIGNS block-type equal to the label
// when the row has one. The title's own rows first, then every title's.
function designChoicesOf(run, CX, designs, taId, slots, extra) {
  const out = {};
  if (!designs) return out;
  const D = JOIN.design;
  const labels = [...new Set(slots.map(s => s.blockLabel).concat(extra || []).filter(Boolean))];   // extra v1.0.36
  labels.forEach(label => {
    const needle = 'email-' + CX.codeOf(label) + '-';
    const ok = designs.filter(r => {
      const fd = r.fieldData || {};
      if (r.isArchived || r.isDraft) return false;
      if (!String(fd[D.templateWeb] || '').trim()) return false;
      if (String(fd[D.template] || '').toLowerCase().indexOf(needle) === -1) return false;
      const info = CX.designInfo(r.id);
      return !(info && info.label && info.label.toUpperCase() !== label.toUpperCase());
    });
    const mine = ok.filter(r => refIds((r.fieldData || {})[D.titles]).indexOf(taId) !== -1);
    const glob = ok.filter(r => !refIds((r.fieldData || {})[D.titles]).length);
    const shape = r => { const info = CX.designInfo(r.id);
      return { id: r.id, name: String((r.fieldData || {}).name || '').trim() || r.id, mine: mine.indexOf(r) !== -1,
               itemCount: info ? info.itemCount : null,         // itemCount v1.0.53
               swatch: info ? info.swatch : null,               // swatch v1.0.58
               house: (r.fieldData || {})[D.house] === true }; };   // v1.0.84
    const byName = (a, b) => a.name.localeCompare(b.name);
    const pool = mine.map(shape).sort(byName).concat(glob.map(shape).sort(byName));
    out[label] = pool;
    if (!pool.length) run.warn('No live DESIGNS row fits ' + label + ' blocks for this title; the Correct window has none to offer.');
  });
  return out;
}

// v1.0.48 — article type against block type. v1.0.49: the type is the
// article's Section's, always.
// v1.0.52 — the reason a mismatched article block is left out.
function typeWhy(article, sectionName, block) {
  const an = x => /^[AEFHILMNORSX]/i.test(x) ? 'an ' : 'a ';
  return 'Its article is ' + an(article) + article + ' story' + (sectionName ? ' (' + sectionName + ')' : '') +
    ', and this is ' + an(block) + block + ' block.';
}

function typeChecksOf(run, slots, layoutTypes) {
  const allowed = (layoutTypes || []).map(l => String(l).toUpperCase());
  const known = (v, what) => {
    if (!v) return null;
    if (allowed.length && allowed.indexOf(v) < 0) { run.warn(what + ' is "' + v + '", which is not in IX_CONFIG.layout.articleTypes; treated as untyped.'); return null; }
    return v;
  };
  const bad = [];
  slots.forEach(s => {
    if (s.assetType !== 'article' || !s.asset || s.asset.missing) return;
    const where = 'NL-BLOCKS ' + s.id;
    const secT = known(s.asset.sectionType, where + ': article ' + s.asset.id + ' Section type');
    const article = secT || null;                                      // v1.0.49: the Section decides
    const from = secT ? 'section' : null;
    const block = String(s.blockType || '').toUpperCase();
    let ok = null, reason = null;
    if (!block) reason = 'untyped-block';
    else if (!article) reason = 'untyped-article';
    else { ok = block === article; if (!ok) reason = 'mismatch'; }
    s.typeCheck = { block, article, from, sectionType: secT, ok, reason };
    if (ok === false) bad.push(s.id);
  });
  return bad;
}

// v1.0.36 — the block types an article block may take on Layout.
function layoutTypesOf(run, cfg, writeIds) {
  const raw = cfg.layout && cfg.layout.articleTypes;
  if (!Array.isArray(raw)) { run.warn('IX_CONFIG.layout.articleTypes is not set, so Layout cannot change an article block\'s type.'); return []; }
  const out = [];
  raw.map(x => String(x || '').trim()).filter(Boolean).forEach(l => {
    if (!(writeIds && writeIds.blockType && writeIds.blockType[l])) { run.warn('IX_CONFIG.layout.articleTypes names "' + l + '", which has no option id in IX_CONFIG.blockTypes; it is left out.'); return; }
    if (out.indexOf(l) < 0) out.push(l);
  });
  return out;
}

// v1.0.36 — the other editions of this issue: same title, same
// issue-number (HC-P-S12-2). Their rows, shaped like slots.
async function editionsOf(run, cfg, planId, pfd, taId, blocksAll, planOpts, blockOpts) {
  const P = JOIN.planBoard, B = JOIN.block;
  const issue = String(pfd[P.issueNumber] == null ? '' : pfd[P.issueNumber]).trim();
  if (!issue) { run.warn('This plan has no ' + P.issueNumber + ', so no other edition is found; Layout changes stay on this plan.'); return []; }
  if (!taId) return [];
  const plans = await run.cachedList('plans', cfg.collections.plan);
  const isLocked = lockedTest(run, cfg, planOpts);
  const looseFrom = Number(cfg.loosePositionFrom);
  const assetTypes = cfg.assetTypes || {}, blockTypes = cfg.blockTypes || {};
  return plans
    .filter(p => p.id !== planId && !p.isArchived)
    .filter(p => { const fd = p.fieldData || {}; return refId(fd[P.titleAdmin]) === taId && String(fd[P.issueNumber] == null ? '' : fd[P.issueNumber]).trim() === issue; })
    .map(p => {
      const fd = p.fieldData || {};
      const status = optName(planOpts, P.status, fd[P.status]) || null;
      const rows = blocksAll
        .filter(b => refId((b.fieldData || {})[B.plan]) === p.id && num((b.fieldData || {}).position) < looseFrom)
        .sort((a, b) => num(a.fieldData.position) - num(b.fieldData.position))
        .map(b => {
          const bf = b.fieldData || {};
          const bt = String(bf[B.type] || '');
          return { id: b.id, position: num(bf.position), slotKey: String(bf[B.slotKey] || ''),
                   assetType: assetTypes[String(bf[B.assetType] || '')] || null,
                   blockType: bt ? (blockTypes[bt] || null) : '',
                   design: refId(bf[B.design]), endGroup: bf[B.endGroup] === true,
                   blockText: String(bf[B.blockText] || '') };
        });
      return { id: p.id, name: String(fd.name || ''), date: fd[P.date] || null,
               planningStatus: status, locked: isLocked(status), rows };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

// ── Links, read from their records (v1.0.34) ────────────────
// HC-P-S10-4: what counts as turned away.
// v1.0.177: tel: with a real number (7 to 15 digits) and mailto: with an address are links that work without a web page
function callLink(u) {
  const v = String(u || '').trim();
  if (/^tel:/i.test(v)) { const d = v.slice(4).replace(/[^0-9]/g, ''); return d.length >= 7 && d.length <= 15 && /^tel:\+?[0-9\s().\-]+$/i.test(v); }
  if (/^mailto:/i.test(v)) return /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(v);
  return false;
}
function linkClass(r, url) {
  if (!url) return 'none';
  if (r.ok) return 'works';
  if (r.unchecked) return 'unchecked';   // v1.0.38: the checker failed, not the site
  if ([401, 403, 429].includes(r.status)) return 'away';
  if (r.status === 0 && /no answer/.test(String(r.error || ''))) return 'away';
  return 'dead';
}
async function linksRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /links.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = BOARD_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const planId = (url.searchParams.get('planId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(planId)) return out({ ok: false, error: 'Missing or malformed planId.' }, 400);
  const fresh = url.searchParams.get('fresh') === '1';
  const cacheKey = new Request('https://ix-cache.local/links/' + planId);
  if (!fresh) { try { const hit = await caches.default.match(cacheKey); if (hit) return out(Object.assign(await hit.json(), { cached: true }), 200); } catch (e) {} }
  const sw = await readSwitch(env, 'links');                                                // v1.0.190
  const run = new Run(env, ctx, cfg, fresh, cloneReadOpts(sw));
  if (sw.why) run.warn(sw.why);
  try {
    const board = await buildBoard(run, planId);
    const R = board._recs; delete board._recs;
    const recOf = (kind, id) => kind === 'article' ? R.articles.get(id) : kind === 'event' ? R.events.get(id)
      : kind === 're' ? R.reItems.get(id) : R.adsBy.get(id);
    const seen = new Map(), list = [];
    const add = (group, kind, id, position) => {
      if (!id) return;
      const k = kind + ':' + id;
      if (seen.has(k)) { const x = seen.get(k); if (x.positions.indexOf(position) < 0) x.positions.push(position); return; }
      const rec = recOf(kind, id); if (!rec) return;
      const f = rec.fieldData || {}, L = JOIN.links[kind];
      let link = '';
      for (const s of L.slugs) { const v = String(f[s] || '').trim(); if (v) { link = v; break; } }
      const x = { group, kind, id, name: String(f.name || ''), key: L.key, url: link, positions: [position] };
      seen.set(k, x); list.push(x);
    };
    (board.slots || []).forEach(s => {
      if (s.compile && s.compile.state === 'not-email') return;
      const g = s.assetType;
      if (s.asset && !s.asset.missing && (s.asset.kind === 'article' || s.asset.kind === 'ad')) add(g, s.asset.kind, s.asset.id, s.position);
      (s.items || []).forEach(it => {
        if (it.missing) return;
        const kind = g === 'event' ? 'event' : g === 're' ? 're' : 'ad';
        add(g, kind, it.id, s.position);
      });
    });
    const toCheck = list.filter(x => x.url).slice(0, LINK_MAX);
    if (list.filter(x => x.url).length > LINK_MAX) run.warn('More than ' + LINK_MAX + ' links; only the first ' + LINK_MAX + ' were opened.');
    const answers = new Map();
    const urls = [...new Set(toCheck.map(x => x.url))];
    await pool(urls, LINK_PAR, async u => {
      if (callLink(u)) { answers.set(u, { status: 0, ok: true }); return; }   // v1.0.177: a phone or email link is a working link; nothing to open
      if (!/^https?:\/\//i.test(u)) { answers.set(u, { status: 0, ok: false, error: 'not a web address' }); return; }
      answers.set(u, await probe(u));
    });
    list.forEach(x => {
      const a = x.url ? (answers.get(x.url) || { status: 0, ok: false, error: 'not opened (over the limit)' }) : { status: null, ok: null };
      x.status = a.status; x.finalUrl = a.finalUrl; x.error = a.error;
      x.cls = (x.url && !/^https?:\/\//i.test(x.url) && !callLink(x.url)) ? 'dead' : linkClass(a, x.url);
    });
    const body = { ok: true, planId, checked: urls.length, links: list, version: VERSION, warnings: run.meta(null).warnings,
                   webflowCalls: run.calls, probes: urls.length,   // v1.0.38 counts
                   meta: Object.assign(run.meta(list.length), { reads: readsMeta(sw), copyAge: await run.copyAge() }) };   // v1.0.190
    try { ctx.waitUntil(caches.default.put(cacheKey, new Response(JSON.stringify(body), { headers: { 'Cache-Control': 'max-age=600' } }))); } catch (e) {}
    return out(body, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}

// ── The title's MEDIA images (v1.0.34) ──────────────────────
// v1.0.81 — an event's teaser for a picture card: first paragraph, at most
// 150 characters, cut at a word (HC-W-ID81-2).
function shortTeaser(text) {
  let p = String(text || '');
  try { const j = JSON.parse(p); if (Array.isArray(j)) p = String(j[0] || ''); } catch (e) {}
  // v1.0.82: formatted text to plain — a paragraph or line break ends the first paragraph
  p = p.replace(/<\s*br\s*\/?>/gi, '\n').replace(/<\/\s*(p|div|li|h[1-6])\s*>/gi, '\n').replace(/<[^>]*>/g, ' ')
       .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'")
       .replace(/&ldquo;|&rdquo;/g, '"').replace(/&mdash;/g, '\u2014').replace(/&ndash;/g, '\u2013').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  p = p.split(/\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)[0] || '';
  if (p.length <= 150) return p;
  const cut = p.slice(0, 150), sp = cut.lastIndexOf(' ');
  return (sp > 90 ? cut.slice(0, sp) : cut).replace(/[\s,;:.\-]+$/, '') + '\u2026';
}

// v1.0.80 — a listing with no Listing Link opens its address on Zillow (HC-W-ID80-1).
function reDefaultLink(address, run) {
  const a = String(address || '').replace(/\s+/g, ' ').trim();
  if (!a) return '';
  const env = (run && run.env) || {};
  const pat = String(env.RE_LINK_PATTERN || 'https://www.zillow.com/homes/{address}_rb/');
  if (pat.toLowerCase() === 'none') return '';
  return pat.replace('{address}', encodeURIComponent(a).replace(/%20/g, '-').replace(/%2C/gi, ','));
}

// v1.0.78 — is each asset actually published? See the header.
async function publishStateRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, false);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /publish-state.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const COLL = { article: C.articles, event: C.events, re: C.re, ad: C.ads };
  const type = (url.searchParams.get('type') || '').trim();
  if (!(type in COLL)) return out({ ok: false, error: 'type must be article, event, re or ad.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(COLL[type] || '')) return out({ ok: false, error: 'IX_CONFIG.collections has no id for ' + type + '.' }, 500);
  const ids = [...new Set((url.searchParams.get('ids') || '').split(',').map(x => x.trim()).filter(x => /^[0-9a-f]{24}$/.test(x)))];
  if (!ids.length) return out({ ok: false, error: 'Missing ids.' }, 400);
  if (ids.length > 100) return out({ ok: false, error: 'At most 100 ids per call.' }, 400);
  const run = new Run(env, ctx, cfg, true);
  try {
    const states = {};
    await Promise.all(ids.map(async id => {
      const it = await run.wf('/collections/' + COLL[type] + '/items/' + id, true);   // staged, always
      if (!it) { states[id] = 'missing'; return; }
      const pub = it.lastPublished ? Date.parse(it.lastPublished) : 0;
      const upd = it.lastUpdated ? Date.parse(it.lastUpdated) : 0;
      if (it.isDraft || !pub) states[id] = 'draft';
      else if (upd && upd > pub + 60000) states[id] = 'changed';   // 60 s grace: Make publishes seconds after it updates
      else states[id] = 'live';
    }));
    return out({ ok: true, type, states, meta: run.meta(null) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

async function mediaRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /media.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.media || '')) return out({ ok: false, error: 'IX_CONFIG.collections.media is not set.' }, 500);
  if (!/^[0-9a-f]{24}$/.test(C.titles || '')) return out({ ok: false, error: 'IX_CONFIG.collections.titles is not set.' }, 500);
  const taId = (url.searchParams.get('taId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed taId.' }, 400);
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const M = JOIN.media, L = Object.assign({}, MEDIA_LABELS, cfg.mediaLabels || {});
    const [rows, schema, titles] = await Promise.all([
      run.cachedList('media', C.media), run.cachedSchema('media', C.media), run.cachedList('titles', C.titles)]);
    const ta = byId(titles, taId);
    if (!ta) return out({ ok: false, error: 'taId is not in the TITLES-ADMIN collection.' }, 404);
    if (url.searchParams.get('photo') === '1') return out(await photoFacts(run, url, rows, ta, taId, schema), 200);   // v1.0.166; schema v1.0.230
    const opts = optionMaps(schema);
    const idFor = (slug, label) => { const m = opts[slug] || {}; return Object.keys(m).find(o => keyOf(m[o]) === keyOf(label)) || null; };
    const typeImage = idFor(M.type, L.image), statusAvailable = idFor(M.status, L.available), roleMainImage = idFor(M.role, L.mainImage);
    if (!typeImage) run.warn('MEDIA media-type has no option "' + L.image + '".');
    if (!statusAvailable) run.warn('MEDIA status has no option "' + L.available + '".');
    if (!roleMainImage) run.warn('MEDIA component-role has no option "' + L.mainImage + '".');
    const all = url.searchParams.get('all') === '1';   // v1.0.232
    const items = rows.filter(r => {
      const f = r.fieldData || {};
      if (r.isArchived || r.isDraft) return false;
      if (refId(f[M.title]) !== taId) return false;
      if (typeImage && f[M.type] !== typeImage) return false;
      if (!all && statusAvailable && f[M.status] !== statusAvailable) return false;   // v1.0.232: all=1 keeps every status
      return true;
    }).map(r => {
      const f = r.fieldData || {};
      const img = String(f[M.imageUrl] || (f[M.image] && f[M.image].url) || '').trim();
      return { id: r.id, name: String(f.name || ''), url: img || null,
               width: f[M.width] == null ? null : Number(f[M.width]), height: f[M.height] == null ? null : Number(f[M.height]),
               caption: String(f[M.caption] || '').trim(), alt: String(f[M.alt] || '').trim(),          // v1.0.232
               available: !statusAvailable || f[M.status] === statusAvailable,                          // v1.0.232
               _at: String(r.lastUpdated || r.createdOn || '') };
    }).filter(x => x.url).sort((a, b) => b._at.localeCompare(a._at)).map(x => { delete x._at; return x; });
    const U = cfg.uploadcare || {}, tf = ta.fieldData || {};
    const upload = { publicKey: U.publicKey ? String(U.publicKey) : null, base: U.base ? String(U.base) : null,
      hashes: { statusAvailable, typeImage, roleMainImage },
      publisherId: refId(tf[JOIN.title.publisher]) || null, titleSlug: String(tf.slug || '').trim() || null, missing: [] };
    if (!upload.publicKey) upload.missing.push('IX_CONFIG.uploadcare.publicKey');
    if (!upload.base) upload.missing.push('IX_CONFIG.uploadcare.base');
    ['statusAvailable', 'typeImage', 'roleMainImage'].forEach(k => { if (!upload.hashes[k]) upload.missing.push('MEDIA option for ' + k); });
    return out({ ok: true, taId, all, items, upload, meta: run.meta(items.length) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.233 — GET /intake?titleSlug=|taId=[&fresh=1] (see header). The Intake pool Scenario I used to answer.
const INTAKE_REF = { media: JOIN.media.title, articles: 'associated-title', ads: JOIN.ad.titles, events: 'titles', reListings: 'titles' };   // HC-P-IW-1: Scenario I's live contract, the callers' tenant rules
async function intakeRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, false);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /intake.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const need = { titles: C.titles, media: C.media, articles: C.articles, ads: C.ads, events: C.events, re: C.re };
  const missing = Object.keys(need).filter(k => !/^[0-9a-f]{24}$/.test(need[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const slug = String(url.searchParams.get('titleSlug') || '').trim().toLowerCase();
  let taId = String(url.searchParams.get('taId') || '').trim();
  if (taId && !/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Malformed taId.' }, 400);
  if (!taId && !slug) return out({ ok: false, error: 'Give titleSlug or taId.' }, 400);
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', { d1: true });   // the D1 copy first, Webflow when it is missing
  try {
    const [titles, media, articles, ads, events, re] = await Promise.all([
      run.cachedList('titles', C.titles), run.cachedList('media', C.media), run.cachedList('articles', C.articles),
      run.cachedList('ads', C.ads), run.cachedList('events', C.events), run.cachedList('re', C.re)]);
    const ta = taId ? byId(titles, taId) : (titles || []).find(x => String(x.slug || (x.fieldData || {}).slug || '').toLowerCase() === slug);
    if (!ta) return out({ ok: false, error: taId ? 'taId is not in the TITLES-ADMIN collection.' : 'No TITLES-ADMIN item has the slug "' + slug + '".' }, 404);
    taId = ta.id;
    const mine = (rows, key) => (rows || []).filter(r => refIds((r.fieldData || {})[INTAKE_REF[key]]).includes(taId));
    const tf = ta.fieldData || {};
    const body = {
      ok: true,
      source: 'ix-issue-data /intake',
      tenant: { titleAdminId: taId, titleSlug: String(tf.slug || ta.slug || slug || ''), name: String(tf.name || '') },
      media: mine(media, 'media'),
      mediaExtra: [],
      articles: mine(articles, 'articles'),
      ads: mine(ads, 'ads'),
      events: mine(events, 'events'),
      reListings: mine(re, 'reListings'),
      meta: run.meta(null)
    };
    body.meta.readFrom = run.sourceOf();
    body.meta.counts = { media: body.media.length, articles: body.articles.length, ads: body.ads.length, events: body.events.length, reListings: body.reListings.length };
    return out(body, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}


// v1.0.166 — GET /media?taId=&photo=1[&ids=][&usage=&articleId=] (see header).
async function photoFacts(run, url, rows, ta, taId, mediaSchema) {
  const C = run.cfg.collections || {}, M = JOIN.media, AJ = JOIN.article;
  const list = k => String(url.searchParams.get(k) || '').split(',').map(x => x.trim()).filter(x => /^[0-9a-f]{24}$/.test(x)).slice(0, 60);
  const ids = list('ids'), useIds = list('usage');
  const articleId = String(url.searchParams.get('articleId') || '').trim();
  // Shapes, from ASM.uc.
  const shapes = ucShapeList(String(url.searchParams.get('kind') || 'article'));
  // The title's inset values (TITLES-ADMIN design-json photo.*). Reported, never filled.
  const tf = ta.fieldData || {};
  const dj = djOf(tf['design-json'], 'TITLES-ADMIN', run) || {};
  const ph = (dj && typeof dj.photo === 'object' && dj.photo) || {};
  const inset = { ringWidth: null, circleStart: null, missing: [] };
  [['ringWidth', 'insetRingWidth'], ['circleStart', 'insetCircleStart']].forEach(([k, key]) => {
    const n = Number(ph[key]);
    if (ph[key] == null || ph[key] === '' || isNaN(n) || n <= 0 || n >= 1) inset.missing.push('TITLES-ADMIN design-json photo.' + key);
    else inset[k] = n;
  });
  // Facts for the asked MEDIA rows.
  const byIdx = index(rows);
  const article = await articlePhotos(run, url, rows, byIdx, taId, mediaSchema);   // v1.0.230
  const baseOf = f => ucBase(f[M.imageUrl] || (f[M.image] && f[M.image].url) || '');
  const items = {};
  ids.concat(useIds, article ? article.ids : []).forEach(id => {
    if (items[id]) return;
    const r = byIdx.get(id);
    if (!r) { items[id] = { id, found: false }; return; }
    const f = r.fieldData || {};
    const raw = t(f[M.recipe]).trim();
    items[id] = { id, found: true, name: String(f.name || ''), url: String(f[M.imageUrl] || (f[M.image] && f[M.image].url) || '').trim() || null,
                  base: baseOf(f) || null,
                  width: f[M.width] == null ? null : Number(f[M.width]), height: f[M.height] == null ? null : Number(f[M.height]),
                  caption: String(f[M.caption] || ''), alt: String(f[M.alt] || ''),   // v1.0.167
                  status: f[M.status] || null, archived: !!r.isArchived, recipe: parseRecipe(raw), recipeRaw: raw,
                  recipeBad: !!raw && !parseRecipe(raw) };
  });
  // Where each asked photo is used, on this title's other articles.
  const usage = {};
  if (useIds.length) {
    if (!/^[0-9a-f]{24}$/.test(C.articles || '')) run.warn('IX_CONFIG.collections.articles is not set, so photo use is not checked.');
    else {
      const arts = await run.cachedList('articles', C.articles);
      const want = useIds.map(id => ({ id, base: items[id] && items[id].base ? items[id].base : '' }));
      want.forEach(w => { usage[w.id] = []; });
      arts.forEach(a => {
        if (a.id === articleId || a.isArchived) return;
        const f = a.fieldData || {};
        const main = refId(f[AJ.mainMediaId]), ogB = ucBase(f[AJ.ogLink]);
        const gal = refIds(f[AJ.gallery]);
        const body = t(f[AJ.body]);
        want.forEach(w => {
          const as = [];
          if (main === w.id) as.push('Main');
          if (w.base && ogB && ogB === w.base) as.push('share image');
          if (gal.includes(w.id)) as.push('gallery');
          if (body && body.indexOf('data-media-id="' + w.id + '"') > -1) as.push('body');
          if (as.length) usage[w.id].push({ articleId: a.id, name: String(f.name || ''), slug: String(f.slug || ''), as });
        });
      });
    }
  }
  // Where the composer uploads (IX_CONFIG.uploadcare), named when missing.
  const U = run.cfg.uploadcare || {};
  const upload = { publicKey: U.publicKey ? String(U.publicKey) : null, base: U.base ? String(U.base) : null, missing: [] };
  if (!upload.publicKey) upload.missing.push('IX_CONFIG.uploadcare.publicKey');
  if (!upload.base) upload.missing.push('IX_CONFIG.uploadcare.base');
  const res = { ok: true, taId, shapes, inset, items, usage, upload, meta: run.meta(Object.keys(items).length) };
  if (article) res.article = article;   // v1.0.230
  return res;
}

// v1.0.230 — every photo of one article, for the Article form's tray (see the header). null when not asked.
async function articlePhotos(run, url, rows, byIdx, taId, mediaSchema) {
  const id = String(url.searchParams.get('article') || '').trim();
  if (!id) return null;
  const out = { id, ids: [], where: {}, missing: [], error: null };
  if (!/^[0-9a-f]{24}$/.test(id)) { out.error = 'The article id is malformed.'; return out; }
  const C = run.cfg.collections || {}, M = JOIN.media, AJ = JOIN.article;
  const need = ['articles', 'titlesSite'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (need.length) { out.error = 'IX_CONFIG.collections is missing: ' + need.join(', ') + '.'; return out; }
  const [arts, titlesSite, aSchema] = await Promise.all([
    run.cachedList('articles', C.articles), run.cachedList('titlesSite', C.titlesSite), run.cachedSchema('ARTICLES', C.articles)]);
  const art = byId(arts, id);
  if (!art) { out.error = 'This article is not in the ARTICLES list yet. A new article has only the photos added in this visit.'; return out; }
  // The article belongs to this title, as /recent-writers checks.
  const site = titlesSite.filter(x => refIds((x.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(taId));
  const tf = ((aSchema && aSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && !/multi/i.test(String(f.type || '')) &&
    f.validations && f.validations.collectionId === C.titlesSite);
  if (site.length !== 1 || !tf) { out.error = site.length !== 1 ? 'This title has no single TITLES item, so the article\'s title cannot be checked.'
    : 'ARTICLES has no reference field to TITLES, so the article\'s title cannot be checked.'; return out; }
  const af = art.fieldData || {};
  if (refId(af[tf.slug]) !== site[0].id) { out.error = 'This article belongs to another title.'; return out; }
  // Image rows only, by the MEDIA type label (never an option id).
  const opts = optionMaps(mediaSchema), L = Object.assign({}, MEDIA_LABELS, run.cfg.mediaLabels || {});
  const tm = opts[M.type] || {}, typeImage = Object.keys(tm).find(o => keyOf(tm[o]) === keyOf(L.image)) || null;
  if (!typeImage) run.warn('MEDIA media-type has no option "' + L.image + '", so every linked MEDIA row is offered.');
  const isImage = r => !typeImage || (r.fieldData || {})[M.type] === typeImage;
  const urlOf = f => String(f[M.imageUrl] || (f[M.image] && f[M.image].url) || '').trim();
  const put = (mid, as) => {
    if (!mid) return;
    const w = out.where[mid] || (out.where[mid] = []);
    if (!w.includes(as)) w.push(as);
    if (out.ids.includes(mid)) return;
    const r = byIdx.get(mid);
    const why = !r ? 'MEDIA has no row with this id' : r.isArchived ? 'its MEDIA row is archived' : !urlOf(r.fieldData || {}) ? 'its MEDIA row has no picture' : '';
    if (why) { if (!out.missing.some(x => x.id === mid)) out.missing.push({ id: mid, where: w, why }); return; }
    out.ids.push(mid);
  };
  put(refId(af[AJ.mainMediaId]) || String(af[AJ.mainMediaId] || '').trim(), 'Main');
  const body = t(af[AJ.body]), re = /data-media-id="([0-9a-f]{24})"/g;
  let m; while ((m = re.exec(body))) put(m[1], 'body');
  refIds(af[AJ.gallery]).forEach(g => put(g, 'gallery'));
  // MEDIA rows that name this article, through any MEDIA reference to ARTICLES (found in the schema).
  const refs = ((mediaSchema && mediaSchema.fields) || []).filter(f => /reference/i.test(String(f.type || '')) &&
    f.validations && f.validations.collectionId === C.articles).map(f => f.slug);
  if (!refs.length) run.warn('MEDIA has no reference field to ARTICLES, so only the photos the article points at are found.');
  rows.filter(r => !r.isArchived && isImage(r) && refs.some(s => refIds((r.fieldData || {})[s]).includes(id)))
    .sort((a, b) => String(b.createdOn || '').localeCompare(String(a.createdOn || '')))
    .forEach(r => put(r.id, 'linked'));
  // The two photos each inset photo was made from.
  out.ids.slice().forEach(mid => {
    const rec = parseRecipe(t(((byIdx.get(mid) || {}).fieldData || {})[M.recipe]).trim());
    const src = rec && rec.composite && rec.composite.sources;
    if (src) [src.base, src.inset].forEach(x => { if (/^[0-9a-f]{24}$/.test(String(x || ''))) put(x, 'inset source'); });
  });
  // The share image, matched by its Uploadcare file to a photo already listed.
  const ogB = ucBase(af[AJ.ogLink]);
  if (ogB) { const hit = out.ids.find(mid => ucBase(urlOf((byIdx.get(mid) || {}).fieldData || {})) === ogB);
    if (hit) out.where[hit].push('share image'); }
  return out;
}

// v1.0.35 — the SECTIONS rows a title may use: its own and the shared
// ones (title field blank). See the header.
async function sectionsRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO) return out({ ok: false, error: 'This origin may not call /sections.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.sections || '')) return out({ ok: false, error: 'IX_CONFIG.collections.sections is not set.' }, 500);
  if (!/^[0-9a-f]{24}$/.test(C.titles || '')) return out({ ok: false, error: 'IX_CONFIG.collections.titles is not set.' }, 500);
  const taId = (url.searchParams.get('taId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed taId.' }, 400);
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const [rows, schema, titles] = await Promise.all([
      run.cachedList('sections', C.sections), run.cachedSchema('sections', C.sections), run.cachedList('titles', C.titles)]);
    if (!byId(titles, taId)) return out({ ok: false, error: 'taId is not in the TITLES-ADMIN collection.' }, 404);
    const fields = (schema && schema.fields) || [];
    const isRef = f => (f.type === 'Reference' || f.type === 'MultiReference');
    let owners;
    if (Array.isArray(cfg.sectionsOwnerFields) && cfg.sectionsOwnerFields.length) {
      owners = cfg.sectionsOwnerFields.map(slug => fields.find(f => f.slug === slug) || { slug, displayName: null, type: null });
      owners.filter(f => !f.type).forEach(f => run.warn('IX_CONFIG.sectionsOwnerFields names "' + f.slug + '", which SECTIONS does not have.'));
      owners = owners.filter(f => f.type);
    } else {
      owners = fields.filter(f => isRef(f) && f.validations && f.validations.collectionId === C.titles);
    }
    if (!owners.length) return out({ ok: false, error: 'SECTIONS has no Reference field pointing at TITLES-ADMIN, so ownership cannot be read. Set IX_CONFIG.sectionsOwnerFields.', meta: run.meta(null) }, 500);
    if (owners.length > 1) run.warn('SECTIONS has ' + owners.length + ' title fields (' + owners.map(f => f.slug).join(', ') +
      '). A row belongs to a title when any of them names it, and is shared only when all are blank.');
    const J = JOIN.sections, maps = optionMaps(schema);
    // v1.0.48 — the row's publisher, found from the schema, and this title's.
    const pubFields = /^[0-9a-f]{24}$/.test(C.publishers || '')
      ? fields.filter(f => isRef(f) && f.validations && f.validations.collectionId === C.publishers) : [];
    if (!pubFields.length) run.warn('SECTIONS has no Reference field pointing at PUBLISHERS; a row with no title is shared by every title on the platform.');
    const myPub = refId(((byId(titles, taId) || {}).fieldData || {})[JOIN.title.publisher]);
    if (pubFields.length && !myPub) run.warn('This title has no ' + JOIN.title.publisher + '; SECTIONS rows are not filtered by publisher.');
    // v1.0.50 — the old newsletter page's Product Library and MNLS, from the Section.
    const legacy = { productField: null, mnlsField: null };
    let prodBy = new Map(), mnlsBy = new Map(), mnlsSlug = null;
    if (/^[0-9a-f]{24}$/.test(C.franchises || '')) {
      let pf;
      if (cfg.sectionsProductField) {
        pf = fields.filter(f => f.slug === cfg.sectionsProductField);
        if (!pf.length) run.warn('IX_CONFIG.sectionsProductField names "' + cfg.sectionsProductField + '", which SECTIONS does not have.');
      } else {
        pf = fields.filter(f => isRef(f) && f.validations && f.validations.collectionId === C.franchises);
      }
      if (pf.length > 1) run.warn('SECTIONS has ' + pf.length + ' fields pointing at PRODUCT LIBRARY (' + pf.map(f => f.slug).join(', ') + '); using ' + pf[0].slug + '.');
      if (pf.length) {
        legacy.productField = pf[0].slug;
        const [plRows, plSchema] = await Promise.all([run.cachedList('franchises', C.franchises), run.cachedSchema('franchises', C.franchises)]);
        plRows.forEach(r => prodBy.set(r.id, r));
        const mf = ((plSchema && plSchema.fields) || []).find(f => f.slug === JOIN.franchise.mnls && isRef(f));
        const mColl = mf && mf.validations && mf.validations.collectionId;
        if (!mf) run.warn('PRODUCT LIBRARY has no Reference field "' + JOIN.franchise.mnls + '"; MNLS cannot be filled from a Section.');
        else if (!/^[0-9a-f]{24}$/.test(mColl || '')) run.warn('PRODUCT LIBRARY "' + JOIN.franchise.mnls + '" does not say which collection it points at; MNLS cannot be named.');
        else {
          legacy.mnlsField = mf.slug; mnlsSlug = mf.slug;
          (await run.cachedList('mnls', mColl)).forEach(r => mnlsBy.set(r.id, r));
        }
      } else {
        run.warn('SECTIONS has no reference to PRODUCT LIBRARY yet, so the Article form cannot fill Product Library and MNLS from a Section.');
      }
    } else {
      run.warn('IX_CONFIG.collections has no franchises (PRODUCT LIBRARY) id; Product Library and MNLS are not filled from a Section.');
    }
    const nameOf = (by, id) => { const r = id && by.get(id); return r ? { id, name: String((r.fieldData || {}).name || id) } : (id ? { id, name: id } : null); };
    const legacyOf = f => {                                                             // v1.0.50
      if (!legacy.productField) return { product: null, mnls: null };
      const pid = refId(Array.isArray(f[legacy.productField]) ? f[legacy.productField][0] : f[legacy.productField]);
      const prow = pid && prodBy.get(pid);
      if (pid && !prow) run.warn('SECTIONS row "' + (f.name || '') + '" points at a PRODUCT LIBRARY row that is not live (' + pid + ').');
      const mv = prow && mnlsSlug ? (prow.fieldData || {})[mnlsSlug] : null;
      const mid = refId(Array.isArray(mv) ? mv[0] : mv);
      return { product: nameOf(prodBy, pid), mnls: nameOf(mnlsBy, mid) };
    };
    const items = rows.filter(r => !r.isArchived && !r.isDraft).map(r => {
      const f = r.fieldData || {};
      const ids = [];
      owners.forEach(o => refIds(f[o.slug]).forEach(id => { if (!ids.includes(id)) ids.push(id); }));
      if (ids.length && !ids.includes(taId)) return null;
      const pubs = [];
      pubFields.forEach(o => refIds(f[o.slug]).forEach(id => { if (!pubs.includes(id)) pubs.push(id); }));
      if (myPub && pubs.length && !pubs.includes(myPub)) return null;                     // v1.0.48
      if (!ids.length && !pubs.length) run.warn('SECTIONS row "' + (f.name || r.id) + '" has no title and no publisher, so every title on the platform sees it.');
      const p = f[J.position];
      return { id: r.id, name: String(f.name || ''), slug: String(f.slug || r.slug || '') || null,
               position: (p == null || p === '' || isNaN(Number(p))) ? null : Number(p),
               status: (J.status in f) ? (optName(maps, J.status, f[J.status]) || null) : null,
               shared: ids.length === 0,
               blockType: firstWord(optName(maps, J.type, f[J.type])).toUpperCase() || null,   // v1.0.48
               ...legacyOf(f) };                                                                // v1.0.50
    }).filter(Boolean).sort((a, b) => {
      if (a.position !== b.position) {
        if (a.position == null) return 1;
        if (b.position == null) return -1;
        return a.position - b.position;
      }
      return a.name.localeCompare(b.name);
    });
    return out({ ok: true, taId, ownerFields: owners.map(f => ({ slug: f.slug, name: f.displayName || null, type: f.type })),
                 legacy, items, meta: run.meta(items.length) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.29 — the Publish tab (steps 1 to 3), from the NEWSLETTER items the
// Splash tile already read, plus the title's send settings. Never throws.
const PUB_KEYS = ['subject', 'preview', 'volume', 'sendAt', 'sectors', 'issueDate', 'authorizedAt',
  'greetTitle', 'greetPara', 'greetShort', 'closing', 'ogImage', 'archiveImage', 'stepState', 'status'];
const PUB_STATUS_LABELS = { draft: 'Draft', readyToPublish: 'Ready to Publish',
  publishNextAsCurrent: 'Publish Next as Current' };   // v1.0.32, HC-P-S7-16
async function publishBoardOf(run, sb, ta, weatherInPlan) {
  const P = JOIN.publish, C = run.cfg.collections;
  const fields = {}, types = {}, statusIds = { draft: null, readyToPublish: null, publishNextAsCurrent: null };
  PUB_KEYS.forEach(k => { fields[k] = P[k]; types[k] = null; });
  fields.clonePending = cloneCfg(run.cfg).nlPendingField; types.clonePending = null;   // v1.0.133: the pages write the remaining keys; they do not type the slug
  fields.revenueDone = revenueDoneField(run.cfg); types.revenueDone = null;   // v1.0.210: the Revenue tab's Done ticks
  const newsletters = ((sb && sb.newsletters) || []).map(n => {
    const e = n._pub || { slug: null, values: {} }; delete n._pub;
    return { id: n.id, name: n.name, slug: e.slug, values: e.values };
  });
  const tf = (ta && ta.fieldData) || {};
  const tv = k => { const v = tf[P.ta[k]]; return (v == null || String(v).trim() === '') ? null : String(v).trim(); };
  const title = { zips: tv('zips'), sectorsDefault: tv('sectorsDefault'),
                  has: { zips: P.ta.zips in tf, sectorsDefault: P.ta.sectorsDefault in tf } };
  let error = (sb && sb.error) || null;
  try {
    if (/^[0-9a-f]{24}$/.test(C.newsletter || '')) {
      const sch = await run.cachedSchema('NEWSLETTER', C.newsletter);
      const bySlug = {};
      ((sch && sch.fields) || []).forEach(f => { bySlug[f.slug] = f.type || null; });
      PUB_KEYS.forEach(k => {
        if (fields[k] in bySlug) types[k] = bySlug[fields[k]];
        else run.warn('NEWSLETTER has no field "' + fields[k] + '" (Publish, ' + k + ').');
      });
      if (fields.clonePending in bySlug) types.clonePending = bySlug[fields.clonePending];   // v1.0.133
      else run.warn('NEWSLETTER has no field "' + fields.clonePending + '" (clone pending), so copied words, send setup and splash cannot be confirmed.');
      if (fields.revenueDone in bySlug) types.revenueDone = bySlug[fields.revenueDone];   // v1.0.210
      else run.warn('NEWSLETTER has no field "' + fields.revenueDone + '" (Revenue Done), so the Revenue tab\'s Done ticks cannot be saved.');
      // v1.0.32 — the status option ids, by label.
      const opts = optionMaps(sch)[P.status] || {};
      const want = Object.assign({}, PUB_STATUS_LABELS, run.cfg.publishStatusLabels || {});
      Object.keys(want).forEach(k => {
        const id = Object.keys(opts).find(o => keyOf(opts[o]) === keyOf(want[k])) || null;
        statusIds[k] = id;
        if (!id) run.warn('NEWSLETTER publishing-status has no option "' + want[k] + '" (Publish, ' + k + ').');
      });
    }
  } catch (e) { error = error || ('NEWSLETTER schema: ' + ((e && e.message) || e)); }
  // v1.0.41 — each newsletter's weather state, from the values Compile sends
  try {
    let days = null;
    const tokFile = String(tf[JOIN.title.tokens] || '').trim();
    if (tokFile && newsletters.length && weatherInPlan !== false) {
      const problems = [];
      const tok = await loadTokens(tokFile, problems);
      if (tok) days = tok['weather-days'];
      problems.forEach(p => run.warn('Weather tile: ' + p));
    }
    await Promise.all(newsletters.map(async n => {
      n.weather = weatherInPlan === false ? { state: 'off' }                // v1.0.42: no LW block, nothing fetched
        : await weatherStateOf(run.env, tf, (n.values && sendDayOf(n.values.sendAt, String(tf['title-timezone'] || '').trim())) || (n.values && n.values.issueDate), days);   // v1.0.117: the send day
    }));
  } catch (e) { newsletters.forEach(n => { if (!n.weather) n.weather = { state: 'unknown', error: (e && e.message) || String(e) }; }); }
  const V = run.cfg.vendor || {};                                         // v1.0.30
  const vendor = { email: V.email ? String(V.email) : null, name: V.name ? String(V.name) : null, signoff: V.signoff ? String(V.signoff) : null };
  if (!vendor.email) run.warn('IX_CONFIG.vendor.email is not set, so Submit to Vendor has no address.');
  // v1.0.69 — the stamps, parsed once here; one NEWSLETTER per plan.
  const nl0 = newsletters.length ? newsletters[0] : null;
  const stamps = stampsOf(parseStepState(nl0 ? nl0.values.stepState : null, run, nl0 ? nl0.name : ''));
  const release = Object.assign(releaseOf(stamps), { nlId: nl0 ? nl0.id : null });
  if (newsletters.length > 1) run.warn('This plan has ' + newsletters.length + ' NEWSLETTER items; the stamps are read from "' + nl0.name + '" (a second newsletter on a plan is a data fault).');
  return { fields, types, statusIds, title, newsletters, vendor, stamps, release, error };
}

// v1.0.27 — the Splash tile: this plan's NEWSLETTER(s), what each shows
// now, and the title's house splash. Never throws: a failure is
// answered as error, so the banner slots still load.

async function splashBoardOf(run, planId, ads, taId, plan) {
  const C = run.cfg.collections, o = run.cfg.options || {};
  const S = JOIN.splash;
  const fields = { image: S.paidAd, go: S.paidGo, name: S.paidName };
  const hs = houseSplashRows(ads, taId, o.houseKindSplash);                  // v1.0.213: up to two rows, oldest first
  const h = hs.length ? hs[0].row : null;
  const hf = (h && h.fieldData) || {};
  const house = h ? { id: h.id, name: String(hf.name || ''), image: ucSized(hs[0].picture, ASM.uc.ad),   // v1.0.192 sized
                      image2: hs[1] ? ucSized(hs[1].picture, ASM.uc.ad) : null,
                      ids: hs.map(x => x.row.id).filter((v, i, a) => a.indexOf(v) === i),
                      go: String(hf[JOIN.ad.redirectLink] || '') || null } : null;
  if (!o.houseKindSplash) run.warn('IX_CONFIG.options.houseKindSplash is not set, so the Splash tile cannot name the house splash.');
  if (!/^[0-9a-f]{24}$/.test(C.newsletter || '')) {
    return { newsletters: [], house, fields, error: 'IX_CONFIG.collections.newsletter is not set.' };
  }
  try {
    // v1.0.169 — the plan names its NEWSLETTER (newsletter-item-id, written by Scenario 126): read that one item.
    let items = [];
    const named = plan ? String((plan.fieldData || {})[JOIN.planBoard.nlItemId] || '').trim() : '';
    if (/^[0-9a-f]{24}$/.test(named)) {
      const nl = await run.getItem('NEWSLETTER', C.newsletter, named);
      const back = nl ? refId((nl.fieldData || {})[JOIN.newsletter.plan]) : null;
      if (nl && (!back || back === planId)) items = [nl];
      else run.warn('The plan names NEWSLETTER ' + named + ' in ' + JOIN.planBoard.nlItemId + ', but ' +
        (nl ? 'that NEWSLETTER points at another plan' : 'that item was not found') + '; the NEWSLETTER list was read instead.');
    } else if (plan) {
      run.warn('The plan has no ' + JOIN.planBoard.nlItemId + '; the NEWSLETTER list was read instead.');
    }
    if (!items.length) {                                                         // the v1.0.117 list read, as a fallback
      const mine = list => (list || []).filter(n => refId((n.fieldData || {})[JOIN.newsletter.plan]) === planId);
      let found = mine(await run.cachedList('newsletter', C.newsletter));
      if (!found.length) found = mine(await run.listAll(C.newsletter));                // v1.0.117: fresh or not
      if (!found.length) { await new Promise(r => setTimeout(r, 900)); found = mine(await run.listAll(C.newsletter)); }   // v1.0.117: Webflow's list can lag a write
      const getTwice = async id => (await run.getItem('NEWSLETTER', C.newsletter, id)) ||
        (await new Promise(r => setTimeout(r, 600)), await run.getItem('NEWSLETTER', C.newsletter, id));   // v1.0.117
      items = (await Promise.all(found.map(n => getTwice(n.id)))).filter(Boolean);
    }
    if (!items.length) run.warn('No NEWSLETTER item points at this plan (' + JOIN.newsletter.plan + '), or it did not load. The publish tabs have nothing to read.');   // v1.0.117
    const newsletters = items.map(n => {
      const f = n.fieldData || {};
      const current = { image: String(f[S.paidAd] || '').trim() || null,
                        go: String(f[S.paidGo] || '').trim() || null,
                        name: String(f[S.paidName] || '').trim() || null };
      const P = JOIN.publish, vals = {};                                      // v1.0.29
      PUB_KEYS.forEach(k => { const v = f[P[k]]; vals[k] = (v == null || v === '') ? null : (typeof v === 'object' ? (v.url || null) : String(v)); });
      vals.clonePending = String(f[cloneCfg(run.cfg).nlPendingField] || '').split(',').map(t => t.trim()).filter(Boolean);   // v1.0.132
      vals.revenueDone = String(f[revenueDoneField(run.cfg)] || '').split(',').map(t => t.trim()).filter(Boolean);   // v1.0.210
      return { id: n.id, name: String(f.name || ''), current,
               source: current.image ? 'paid' : (house ? 'house' : 'none'),
               _pub: { slug: String(n.slug || f.slug || '') || null, values: vals } };
    }).sort((a, b) => a.name.localeCompare(b.name));
    return { newsletters, house, fields, error: null };
  } catch (e) {
    return { newsletters: [], house, fields, error: (e && e.message) || String(e) };
  }
}

// v1.0.25 — the title's ads for the Revenue tab. Draft and archived items
// are left out; everything else is answered with its labels, so the page
// can sort and show status without knowing any option id.
// v1.0.64 — the title's customers, for the Sponsors shelf. Scope is
// CUSTOMERS associated-titles; a customer whose live ADS item names the
// title counts too (legacy rows may have the field empty).
function customersOf(run, customers, ads, taId) {
  if (!taId) return [];
  const JC = JOIN.customer, JA = JOIN.ad;
  const viaAds = new Map();   // customerId -> has a banner picture
  (ads || []).filter(a => !a.isDraft && !a.isArchived)
    .filter(a => refIds((a.fieldData || {})[JA.titles]).includes(taId))
    .forEach(a => {
      const f = a.fieldData || {};
      const cid = refId(Array.isArray(f[JA.customer]) ? f[JA.customer][0] : f[JA.customer]);
      if (!cid) return;
      viaAds.set(cid, viaAds.get(cid) || !!adPicture(f, 'banner'));                 // v1.0.213
    });
  let sawField = false;
  const adBy = index((ads || []).filter(a => !a.isArchived));   // v1.0.151
  const out = (customers || []).filter(c => !c.isDraft && !c.isArchived).map(c => {
    const f = c.fieldData || {};
    if (Object.prototype.hasOwnProperty.call(f, JC.titles)) sawField = true;
    const mine = refIds(f[JC.titles]).includes(taId);
    if (!mine && !viaAds.has(c.id)) return null;
    // v1.0.151 · the customer's current ad per shape, for the Revenue pills (Banners, Splash, Text ads).
    // Each is { id, name, picture } (picture is the words for a text ad) or null. A customer with no
    // current ad of a pill's shape is still listed there, greyed; noSidebar flags the banner pair.
    const cur = currentRowsOf(c, adBy, null);
    const current = {};
    SHAPES.forEach(shape => { const r = cur[shape], rf = fdOf(r); current[shape] = r ? { id: r.id, name: String(rf.name || '').trim() || r.id,
      picture: ucSized(shapeContent(rf, shape), ASM.uc.ad),   // v1.0.192 sized (a text ad's words pass as stored)
      title: plainOf(String(rf['short-title'] || ''), 0), text: plainOf(String(rf['short-text'] || ''), 0),   // v1.0.159, HC-P-SSA1-1 slugs
      link: String(rf[JOIN.ad.redirectLink] || '').trim() } : null; });
    return { id: c.id, name: String(f.name || '').trim() || c.id, source: mine ? 'titles' : 'ads', hasBanner: !!current.banner || !!viaAds.get(c.id),
             current, noSidebar: !current.sidebar };
  }).filter(Boolean);
  out.sort((a, b) => a.name.localeCompare(b.name));
  if (!sawField) run.warn('No CUSTOMERS item carries "' + JC.titles + '"; customers[] is built from live ADS naming this title only.');
  if (!out.length) run.warn('No CUSTOMERS item is tied to this plan\'s title, so the Sponsors shelf has no one to offer.');
  return out;
}

function adPoolOf(run, ads, adSchema, taId, custName) {
  if (!taId) return [];
  noteAdsSchema(adSchema);                                                     // v1.0.213: the type tells the shape
  const maps = optionMaps(adSchema);
  const J = JOIN.ad;
  const pool = (ads || [])
    .filter(a => !a.isDraft && !a.isArchived)
    .filter(a => refIds((a.fieldData || {})[J.titles]).includes(taId))
    .map(a => {
      const f = a.fieldData || {};
      const custId = refId(Array.isArray(f[J.customer]) ? f[J.customer][0] : f[J.customer]);
      const houseKind = optName(maps, J.houseKind, f[J.houseKind]) || null;
      return {
        id: a.id,
        name: String(f.name || ''),
        customerId: custId || null,
        customer: custId ? custName(custId) : null,
        type: optName(maps, J.type, f[J.type]) || null,
        status: optName(maps, J.status, f[J.status]) || null,
        houseKind,
        house: !!houseKind,
        banner: ucSized(adPicture(f, 'banner'), ASM.uc.ad) || null,   // v1.0.192 sized; v1.0.213 img-main by type
        splash: ucSized(adPicture(f, 'splash'), ASM.uc.ad) || null,   // v1.0.27; v1.0.192 sized; v1.0.213
        redirect: String(f[J.redirectLink] || '').trim() || null,
        createdOn: String(a.createdOn || '') || null,                                   // v1.0.84
        houseWords: houseKind ? houseWordsOf(f) : null,                                 // v1.0.84
      };
    });
  pool.sort((x, y) => String(x.customer || '\uffff').localeCompare(String(y.customer || '\uffff')) ||
                      x.name.localeCompare(y.name));
  if (!pool.length) run.warn('No live ADS item names this plan\'s title, so the Revenue tab has no ads to offer.');
  return pool;
}

// ── House ads (v1.0.84) ─────────────────────────────────────
// A version's words, for the Revenue cards.
function houseWordsOf(f) {
  const J = JOIN.ad;
  return { eyebrow: String(f[J.eyebrow] || '').trim() || null, headline: String(f[J.headline] || '').trim() || null,
           copy: String(f[J.copy] || '').trim() || null, buttonText: String(f[J.buttonText] || '').trim() || null };
}

// The title's house-ad kinds, each with its versions newest first. A kind is
// any ADS House Kind option except Splash (IX_CONFIG.options.houseKindSplash)
// that has at least one live record naming this title. Order: the ADS option
// order. Default version: the newest by createdOn (ruled 26 Oct 2026).
function houseKindsOf(run, ads, adSchema, taId, cfg) {
  if (!taId) return [];
  const J = JOIN.ad;
  const kindMap = optionMaps(adSchema)[J.houseKind];
  if (!kindMap) { run.warn('ADS has no Option field "' + J.houseKind + '"; the title has no house-ad kinds.'); return []; }
  const splashId = String(((cfg && cfg.options) || {}).houseKindSplash || '');
  const by = {};
  (ads || []).forEach(a => {
    if (a.isDraft || a.isArchived) return;
    const f = a.fieldData || {};
    if (!refIds(f[J.titles]).includes(taId)) return;
    const id = String(f[J.houseKind] || '');
    if (!id || id === splashId || !kindMap[id]) return;
    (by[id] = by[id] || []).push({ id: a.id, name: String(f.name || '').trim() || a.id,
      createdOn: String(a.createdOn || '') || null, words: houseWordsOf(f) });
  });
  return Object.keys(kindMap).filter(id => by[id]).map(id => {
    const versions = by[id].sort((x, y) => String(y.createdOn || '').localeCompare(String(x.createdOn || '')) || x.name.localeCompare(y.name));
    return { kind: String(kindMap[id]).trim(), kindId: id, defaultId: versions[0].id, versions };
  });
}

// The catalog entry that holds house ads: the first entry making ad blocks
// that may use a house design. None when no DESIGNS row is marked house-ad.
function houseKeyOf(catalog) {
  const e = (catalog || []).find(x => x.blocks && x.assetType === 'ad' && (x.designs || []).some(d => d.house));
  return e ? e.key : null;
}

// The Default Layout's house rows, as stored: kind, tile number, design.
// The tile number is the row's place in the stored order, as the Default
// Layout tab numbers it; Add back on Revenue puts the tile there.
function houseLayoutOf(run, tfd, designs, cat, writeIds) {
  const raw = String((tfd || {})[JOIN.title.defaultLayout] || '').trim();
  if (!raw) return [];
  let parsed = null;
  try { parsed = JSON.parse(raw); } catch (e) { return []; }
  const blocks = (parsed && Array.isArray(parsed.blocks)) ? parsed.blocks.slice() : [];
  blocks.sort((a, b) => (typeof (a && a.position) === 'number' ? a.position : 1e9) - (typeof (b && b.position) === 'number' ? b.position : 1e9));
  const dById = index(designs || []);
  const out = [];
  blocks.forEach((b, i) => {
    const kind = String((b && b.houseKind) || '').trim();
    if (!kind) return;
    const id = String((b && b.design) || '').trim();
    const d = id ? dById.get(id) : null;
    const e = (cat || []).find(x => x.key === keyOf((b && (b.key || b.type)) || ''));
    out.push({ kind, position: i + 1, key: e ? e.key : null, designId: id || null,
               designName: d ? (String((d.fieldData || {}).name || '').trim() || id) : null,
               blockTypeHash: (e && e.add && writeIds) ? (writeIds.blockType[e.add] || '') : '',
               assetTypeHash: (e && writeIds) ? (writeIds.assetType[e.assetType] || '') : '' });
  });
  return out;
}

// ── The title's plans (v1.0.13) ─────────────────────────────

async function plansRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!allowed.length) return out({ ok: false, error: 'IX_CONFIG.allowedOrigins is not set, so /plans answers no one.' }, 403);
  if (!ok) return out({ ok: false, error: 'This origin may not call /plans.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.plan || '')) return out({ ok: false, error: 'IX_CONFIG.collections is missing: plan.' }, 500);
  if (!(Number(cfg.loosePositionFrom) > 0)) return out({ ok: false, error: 'IX_CONFIG is missing: loosePositionFrom.' }, 500);

  const taId = (url.searchParams.get('titleAdminId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed titleAdminId.' }, 400);

  const sw = await readSwitch(env, 'plans');                                              // v1.0.184
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', readOpts(sw, { waitCapMs: PAGE_WAIT_CAP_MS }));   // v1.0.169; switch v1.0.184
  if (sw.why) run.warn(sw.why);
  try {
    const got = await buildPlans(run, cfg, C, taId);                                        // v1.0.184: body moved, answer unchanged
    const copyAge = await run.copyAge();
    return out(Object.assign({ ok: true }, got, { meta: Object.assign(run.meta(got.plans.length), { reads: readsMeta(sw), copyAge }) }), 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.227 — the issues an article is in, and whether each is released or sent (ruling D). Same origin rule as /plans.
async function articleIssuesRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, false);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /article-issues.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.plan || '')) return out({ ok: false, error: 'IX_CONFIG.collections is missing: plan.' }, 500);
  const taId = (url.searchParams.get('titleAdminId') || '').trim();
  const artId = (url.searchParams.get('article') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed titleAdminId.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(artId)) return out({ ok: false, error: 'Missing or malformed article.' }, 400);
  const sw = await readSwitch(env, 'plans');
  const run = new Run(env, ctx, cfg, false, readOpts(sw, { waitCapMs: PAGE_WAIT_CAP_MS }));
  if (sw.why) run.warn(sw.why);
  try {
    const hasNl = /^[0-9a-f]{24}$/.test(C.newsletter || '');
    const [rows, schema, nlRows] = await Promise.all([
      run.cachedList('plans', C.plan),
      run.cachedSchema('plan', C.plan),
      hasNl ? run.cachedList('newsletters', C.newsletter) : Promise.resolve(null),
    ]);
    const blocks = /^[0-9a-f]{24}$/.test(C.blocks || '') ? await plansBlocks(run, C, taId) : [];
    const planIds = new Set();
    blocks.forEach(b => { const fd = b.fieldData || {};
      if (refIds(fd[JOIN.block.article]).includes(artId)) { const pid = refId(fd[JOIN.block.plan]); if (pid) planIds.add(pid); } });
    const P = JOIN.planBoard, maps = optionMaps(schema), isLocked = lockedTest(run, cfg, maps), nlByPlan = newslettersByPlan(nlRows);
    const issues = rows
      .filter(r => planIds.has(r.id) && refId((r.fieldData || {})[P.titleAdmin]) === taId)
      .map(r => {
        const fd = r.fieldData || {}, nl = nlByPlan[r.id] || null;
        const st = nl ? stampsOf(parseStepState((nl.fieldData || {})[JOIN.publish.stepState], run, String((nl.fieldData || {}).name || nl.id))) : {};
        const rel = releaseOf(st);
        return { id: r.id, name: String(fd.name || ''), date: fd[P.date] || null,
                 compiledAt: st.compile ? st.compile.at : null, released: rel.released, releasedAt: rel.at,
                 sent: isLocked(optName(maps, P.status, fd[P.status]) || null) };
      })
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    return out({ ok: true, article: artId, issues, meta: run.meta(issues.length) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.184 — /plans' answer, built on a given Run (so /read-compare can build it from each source).
async function buildPlans(run, cfg, C, taId) {
  const hasAlloc = /^[0-9a-f]{24}$/.test(C.allocations || '');   // v1.0.17
  const hasNl = /^[0-9a-f]{24}$/.test(C.newsletter || '');       // v1.0.59
  const [rows, schema, allocSchema, nlRows, nlSchema] = await Promise.all([
    run.cachedList('plans', C.plan),
    run.cachedSchema('plan', C.plan),
    hasAlloc ? run.cachedSchema('allocations', C.allocations) : Promise.resolve(null),
    hasNl ? run.cachedList('newsletters', C.newsletter) : Promise.resolve(null),   // v1.0.59
    hasNl ? run.cachedSchema('NEWSLETTER', C.newsletter) : Promise.resolve(null),  // v1.0.60
  ]);
  if (!hasAlloc) run.warn('IX_CONFIG.collections.allocations is not set, so the section types are not checked against ALLOCATIONS.');
  if (!hasNl) run.warn('IX_CONFIG.collections.newsletter is not set, so no plan carries a publish step (publish is null).');
  const nlByPlan = newslettersByPlan(nlRows);   // v1.0.59
  const statusKeyOf = publishStatusKeyFn(run, nlSchema);   // v1.0.60
  const maps = optionMaps(schema);
  const P = JOIN.planBoard;
  const statusNames = new Set(Object.values(maps[P.status] || {}));
  let openSet = null;
  if (Array.isArray(cfg.openPlanStatuses)) {
    openSet = new Set(cfg.openPlanStatuses.map(String));
    openSet.forEach(n => { if (!statusNames.has(n)) run.warn('IX_CONFIG.openPlanStatuses names "' + n + '", which is not a ' + P.status + ' option.'); });
  } else {
    run.warn('IX_CONFIG.openPlanStatuses is not set, so no plan is marked open (open is null).');
  }
  const isLocked = lockedTest(run, cfg, maps);   // v1.0.16
  // v1.0.135 — which plans may be cloned: the first edition of their issue, compiled and current
  const cloneFrom = {};
  let blocksAll = null;                                              // v1.0.136: read once, shared with cloneOpen
  try {
    const mine = rows.filter(r => refId((r.fieldData || {})[P.titleAdmin]) === taId);
    const firsts = [];
    mine.forEach(r => { const f0 = firstEditionOf(rows, r);
      if (!f0) cloneFrom[r.id] = { ok: false, why: 'no issue number', first: null };
      else if (f0.id !== r.id) cloneFrom[r.id] = { ok: false, why: 'not the first edition', first: String((f0.fieldData || {}).name || '') || null };
      else firsts.push(r); });
    const compiled = firsts.filter(r => { const nl = nlByPlan[r.id]; if (!nl) return false;
      const st = stampsOf(parseStepState((nl.fieldData || {})[JOIN.publish.stepState], run, String((nl.fieldData || {}).name || nl.id))); return !!(st.compile && st.compile.at); });
    firsts.forEach(r => { if (compiled.indexOf(r) < 0) cloneFrom[r.id] = { ok: false, why: 'not compiled', first: String((r.fieldData || {}).name || '') || null }; });
    if (compiled.length && /^[0-9a-f]{24}$/.test(C.blocks || '')) {
      blocksAll = blocksAll || await plansBlocks(run, C, taId);   // v1.0.184
      compiled.forEach(r => {
        const rws = blocksAll.filter(b => refId((b.fieldData || {})[JOIN.block.plan]) === r.id);
        const cur = compileCurrentOf(run, nlByPlan[r.id], rws);
        cloneFrom[r.id] = { ok: cur.ok, why: cur.ok ? '' : cur.why, first: String((r.fieldData || {}).name || '') || null };
      });
    } else compiled.forEach(r => { cloneFrom[r.id] = { ok: false, why: 'blocks not read', first: null }; });
  } catch (e) { run.warn('Which plans may be cloned could not be worked out: ' + ((e && e.message) || e)); }
  // v1.0.136 — what each plan still has to answer from a clone
  const cloneItems = {};
  try {
    if (/^[0-9a-f]{24}$/.test(C.blocks || '')) {
      blocksAll = blocksAll || await plansBlocks(run, C, taId);   // v1.0.184
      const cc = cloneCfg(cfg), B = JOIN.block, has = v => !(v == null || String(v).trim() === '');
      const mineIds = new Set(rows.filter(r => refId((r.fieldData || {})[P.titleAdmin]) === taId).map(r => r.id));
      blocksAll.forEach(b => {
        const fd = b.fieldData || {}, pid = refId(fd[B.plan]);
        if (!mineIds.has(pid)) return;
        pendingOf(fd[cc.ackField], cc).forEach(t => {
          if (t === 'ad' && !has(fd[B.ad])) return;
          if (t === 'sponsor' && !has(fd[B.sponsor])) return;
          cloneItems[pid] = (cloneItems[pid] || 0) + 1;
        });
      });
      mineIds.forEach(pid => {
        const nl = nlByPlan[pid]; if (!nl) return;
        const keys = String((nl.fieldData || {})[cc.nlPendingField] || '').split(',').map(t => t.trim()).filter(Boolean);
        if (keys.length) cloneItems[pid] = (cloneItems[pid] || 0) + keys.length;
      });
    } else run.warn('IX_CONFIG.collections.blocks is not set, so no plan shows an unfinished clone.');
  } catch (e) { run.warn('Unfinished clones could not be counted: ' + ((e && e.message) || e)); }
  // v1.0.191 — the IPP rail's count for each plan with anything unfinished (HC-P-CH13-6).
  for (const pid of Object.keys(cloneItems).filter(k => cloneItems[k] > 0)) {
    try {
      const board = await buildBoard(run, pid);
      delete board._recs;
      cloneItems[pid] = cloneCountOf(board);
    } catch (e) {
      run.warn('The unfinished clone on plan ' + pid + ' was counted roughly: its board could not be built (' + ((e && e.message) || e) + ').');
    }
  }
  const plans = rows
    .filter(r => refId((r.fieldData || {})[P.titleAdmin]) === taId)
    .map(r => {
      const fd = r.fieldData || {};
      const status = optName(maps, P.status, fd[P.status]) || null;
      return {
        id: r.id,
        name: String(fd.name || ''),
        date: fd[P.date] || null,
        planningStatus: status,
        open: openSet ? (!!status && openSet.has(status)) : null,
        locked: isLocked(status),                  // v1.0.16
        publish: hasNl ? publishStepOf(run, nlByPlan[r.id] || null, isLocked(status), statusKeyOf) : null,   // v1.0.59, status v1.0.60
        sendAt: sendAtOf(nlByPlan[r.id] || null),                                                           // v1.0.65
        cloneFrom: cloneFrom[r.id] || { ok: false, why: 'unknown', first: null },                           // v1.0.135
        cloneOpen: (cloneItems[r.id] || 0) > 0, cloneItems: cloneItems[r.id] || 0,                           // v1.0.136
      };
    })
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || b.name.localeCompare(a.name));
  const sec = sectionsOf(run, cfg.sections, cfg.assetTypes || {}, allocSchema ? optionMaps(allocSchema) : {});   // v1.0.17
  return { plans, sections: sec.list, loosePositionFrom: Number(cfg.loosePositionFrom) };
}

// v1.0.184 — /plans' NL-BLOCKS: the home table for the title with "d1", else Webflow's list (today).
async function plansBlocks(run, C, taId) {
  if (run.homeFresh) {
    const rows = await run.d1Home('nl_blocks', taId);
    if (rows) { run.from('NL-BLOCKS', 'd1 (one title)'); return rows; }
  }
  run.from('NL-BLOCKS', 'webflow');
  return run.listAll(C.blocks);
}

// v1.0.20 — the print item(s) an article was built from.
async function articlePrintRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!allowed.length) return out({ ok: false, error: 'IX_CONFIG.allowedOrigins is not set, so /article-print answers no one.' }, 403);
  if (!ok) return out({ ok: false, error: 'This origin may not call /article-print.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.allocations || '')) return out({ ok: false, error: 'IX_CONFIG.collections is missing: allocations.' }, 500);
  const articleId = (url.searchParams.get('articleId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(articleId)) return out({ ok: false, error: 'Missing or malformed articleId.' }, 400);
  const sw = await readSwitch(env, 'article-print');                                       // v1.0.194
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', cloneReadOpts(sw));
  if (sw.why) run.warn(sw.why);
  try {
    const got = await buildArticlePrint(run, C, articleId);                                   // v1.0.194: body moved, answer unchanged
    return out(Object.assign({ ok: true }, got, { meta: Object.assign(run.meta(got.items.length), { reads: readsMeta(sw), copyAge: await run.copyAge() }) }), 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}
// v1.0.194 — /article-print's answer, built on a given Run. "d1": the home table; otherwise Webflow's list, as before.
async function buildArticlePrint(run, C, articleId) {
  {
    const A = JOIN.alloc;
    const rows = await homeOrList(run, 'allocations', C.allocations, 'ALLOCATIONS', '');
    const items = rows
      .filter(a => refId((a.fieldData || {})[A.article]) === articleId)
      .map(a => {
        const fd = a.fieldData || {};
        return {
          allocationId: a.id,
          printTitle: String(fd[A.printTitle] || fd.name || ''),
          section: String(fd[A.section] || ''),
          page: fd[A.page] == null ? null : num(fd[A.page]),
          pdfPage: fd[A.pdfPage] == null ? null : num(fd[A.pdfPage]),
          pdfUrl: String(fd[A.pdfUrl] || ''),
          issueName: String(fd[A.issueName] || '').trim(),
          issuePages: fd[A.issuePages] == null ? null : (num(fd[A.issuePages]) || null),
          byline: String(fd[A.byline] || '').trim(),
          _at: String(a.lastUpdated || a.createdOn || ''),
        };
      })
      .sort((x, y) => y._at.localeCompare(x._at))
      .map(x => { delete x._at; return x; });
    return { items };
  }
}

// v1.0.16 — the one section list (S6 ruling 1). Checked against
// IX_CONFIG.assetTypes and the ALLOCATIONS type options; never guessed.
function sectionsOf(run, raw, assetTypes, allocOpts) {
  if (!Array.isArray(raw)) {
    run.warn('IX_CONFIG.sections is not set, so no allocation has a section (sectionKey is null).');
    return { list: null, keyFor: () => null };
  }
  const assetKeys = new Set(Object.values(assetTypes || {}));
  const allocTypeKeys = new Set(Object.values(allocOpts[JOIN.alloc.type] || {}).map(keyOf));
  const list = [], seen = new Set(), owner = new Map(), twice = new Set();
  raw.forEach((s, i) => {
    const key = keyOf(s && s.key);
    if (!key) { run.warn('IX_CONFIG.sections entry ' + (i + 1) + ' has no key; it is left out.'); return; }
    if (seen.has(key)) { run.warn('IX_CONFIG.sections has the key "' + key + '" twice; the second is left out.'); return; }
    seen.add(key);
    const assetType = String((s && s.assetType) || '');
    if (assetType && assetKeys.size && !assetKeys.has(assetType)) run.warn('IX_CONFIG.sections "' + key + '" names asset type "' + assetType + '", which is not in IX_CONFIG.assetTypes.');
    const types = (Array.isArray(s.allocationTypes) ? s.allocationTypes : []).map(keyOf).filter(Boolean);
    types.forEach(t => {
      if (allocTypeKeys.size && !allocTypeKeys.has(t)) run.warn('IX_CONFIG.sections "' + key + '" names allocation type "' + t + '", which is not an ALLOCATIONS type option.');
      if (owner.has(t) && owner.get(t) !== key) twice.add(t); else owner.set(t, key);
    });
    list.push({ key, label: String((s && s.label) || key), assetType: assetType || null, allocationTypes: types });
  });
  twice.forEach(t => run.warn('IX_CONFIG.sections puts allocation type "' + t + '" in more than one section; those rows answer sectionKey null.'));
  return { list, keyFor: t => (t && owner.has(t) && !twice.has(t)) ? owner.get(t) : null };
}

// v1.0.16 — a plan is locked when its planning-status is one of
// IX_CONFIG.lockedPlanStatuses (S6 ruling 4). null when the key is not set.
// v1.0.59 — where a plan is on the way out, read the Publish tab's way.
// HC-P-S20-1: the step list is paired with ipp-publish STEPS and the
// Issues tab pill. HC-P-S20-2: the vendor ticks pair with ipp-publish's.
const PUB_STEPS = [
  { key: 'setup',   label: 'Setup' },
  { key: 'compile', label: 'Compile' },
  { key: 'confirm', label: 'Release' },   // v1.0.138: the Compile page's word
  { key: 'vendor',  label: 'Vendor' },
  { key: 'sent',    label: 'Sent' },
];
const SETUP_KEYS = ['subject', 'preview', 'volume', 'sendAt'];   // JOIN.publish keys the Send Setup gate needs; v1.0.76 sectors optional
const VENDOR_TICKS = ['sentAt', 'receivedAt', 'testingAt', 'testOkAt', 'readyAt'];
const COMPILED_FIELD = 'email-size-kb';   // the same field lastCompileOf reads

// plan id → its newsletter (the most recently updated when several point at it)
function newslettersByPlan(nlRows) {
  const byPlan = {};
  (nlRows || []).forEach(n => {
    const pid = refId((n.fieldData || {})[JOIN.newsletter.plan]);
    if (!pid) return;
    const cur = byPlan[pid];
    if (!cur || String(n.lastUpdated || '') > String(cur.lastUpdated || '')) byPlan[pid] = n;
  });
  return byPlan;
}

// v1.0.60 — newsletter row → 'draft' | 'readyToPublish' | 'publishNextAsCurrent' | null
function publishStatusKeyFn(run, nlSchema) {
  const P = JOIN.publish;
  const opts = (nlSchema && optionMaps(nlSchema)[P.status]) || null;
  if (!opts) { run.warn('NEWSLETTER has no option field "' + P.status + '", so the Publishing Status cannot outrank the publish steps.'); return () => null; }
  const want = Object.assign({}, PUB_STATUS_LABELS, run.cfg.publishStatusLabels || {});
  const byId = {};
  Object.keys(opts).forEach(id => { const k = Object.keys(want).find(w => keyOf(want[w]) === keyOf(opts[id])); if (k) byId[id] = k; });
  const fn = nl => { const id = nl && nl.fieldData ? nl.fieldData[P.status] : null; return (id && byId[id]) || null; };
  fn.label = nl => { const id = nl && nl.fieldData ? nl.fieldData[P.status] : null; return (id && opts[id]) || null; };   // v1.0.136
  return fn;
}

// v1.0.65 — the newsletter's send time, or null
function sendAtOf(nl) {
  if (!nl) return null;
  const v = (nl.fieldData || {})[JOIN.publish.sendAt];
  return (v === null || v === undefined || String(v).trim() === '') ? null : String(v);
}

function publishStepOf(run, nl, locked, statusKeyOf) {
  if (!nl) return null;
  const fd = nl.fieldData || {};
  const P = JOIN.publish;
  const has = v => !(v === null || v === undefined || String(v).trim() === '');
  let vendor = {}, check = null, releaseAt = null;
  const rawState = fd[P.stepState];
  if (has(rawState)) {
    try {
      const o = JSON.parse(rawState);
      vendor = (o && typeof o === 'object' && o.vendor && typeof o.vendor === 'object') ? o.vendor : {};
      releaseAt = releaseOf(stampsOf(o)).at;   // v1.0.69
      const c = o && typeof o === 'object' ? o.check : null;   // v1.0.60: ipp-publish v2.18's pre-check record
      if (c && typeof c === 'object' && Number.isFinite(Number(c.fixes))) check = { fixes: Number(c.fixes), at: c.at || null };
    }
    catch (e) { run.warn('NEWSLETTER "' + String(fd.name || nl.id) + '": publish-step-state is not valid JSON; the vendor step reads as not started.'); }
  }
  const statusKey = statusKeyOf ? statusKeyOf(nl) : null;   // v1.0.60
  const setupN = SETUP_KEYS.filter(k => has(fd[P[k]])).length;
  const ticksN = VENDOR_TICKS.filter(k => has(vendor[k])).length;
  const doneOf = {
    setup:   setupN === SETUP_KEYS.length,
    compile: has(fd[COMPILED_FIELD]),
    confirm: !!releaseAt,   // v1.0.138: the release stamp only (final-send-authorized-at no longer counts)
    vendor:  has(vendor.readyAt),
    sent:    !!locked,
  };
  // v1.0.60: the Publishing Status outranks the ticks (ruled 16 Oct).
  // v1.0.136: Publish Next as Current now means "Set as Next", not "the vendor has it", so it no longer outranks.
  if (statusKey === 'readyToPublish') { doneOf.setup = doneOf.compile = doneOf.confirm = true; }
  const numOf = {
    setup:   { n: setupN, of: SETUP_KEYS.length },
    compile: { n: check ? check.fixes : null, of: null },   // things to fix, as last checked on Publish
    vendor:  { n: ticksN, of: VENDOR_TICKS.length },
  };
  const steps = PUB_STEPS.map(s => Object.assign({ key: s.key, label: s.label, done: !!doneOf[s.key] },
    numOf[s.key] ? { n: numOf[s.key].n, of: numOf[s.key].of } : { n: null, of: null }));
  const extra = { status: statusKey, statusLabel: statusKeyOf && statusKeyOf.label ? statusKeyOf.label(nl) : null, checkedAt: check ? check.at : null,   // v1.0.136
                  released: !!releaseAt, releasedAt: releaseAt || null };   // v1.0.138
  if (locked) { const last = steps[steps.length - 1]; return Object.assign({ step: last.key, label: last.label, n: null, of: null, steps }, extra); }
  const cur = steps.slice(0, -1).find(s => !s.done);
  if (!cur) return Object.assign({ step: 'ready', label: 'Ready', n: null, of: null, steps }, extra);   // vendor fully set up, goes on the send date
  return Object.assign({ step: cur.key, label: cur.label, n: cur.n, of: cur.of, steps }, extra);
}

function lockedTest(run, cfg, planMaps) {
  const P = JOIN.planBoard;
  if (!Array.isArray(cfg.lockedPlanStatuses)) {
    run.warn('IX_CONFIG.lockedPlanStatuses is not set, so no plan is marked locked (locked is null).');
    return () => null;
  }
  const names = new Set(Object.values(planMaps[P.status] || {}));
  const set = new Set(cfg.lockedPlanStatuses.map(String));
  set.forEach(n => { if (names.size && !names.has(n)) run.warn('IX_CONFIG.lockedPlanStatuses names "' + n + '", which is not a ' + P.status + ' option.'); });
  return status => !!status && set.has(status);
}

// v1.0.43 — the block catalog (IX_CONFIG.catalog), checked. See the header.
const CAT_SIDES = ['editorial', 'revenue', 'fixed'];          // HC-P-BC-1
const CAT_CONTENT = ['none', 'one', 'list'];                  // HC-P-BC-1
const CAT_PER = ['one', 'many'];                              // HC-P-BC-1
function catalogOf(run, cfg, writeIds) {
  const raw = cfg.catalog;
  if (!Array.isArray(raw)) {
    run.warn('No block catalog: IX_KV has no "' + KV_CATALOG_KEY + '" key and IX_CONFIG.catalog is not set, so no page can read the block catalog (catalog is null).');
    return null;
  }
  const out = [], keys = new Set(), owner = new Map(), dlOwner = new Map();
  raw.forEach((e, i) => {
    const at = 'IX_CONFIG.catalog entry ' + (i + 1);
    if (!e || typeof e !== 'object') { run.warn(at + ' is not an object; it is left out.'); return; }
    const key = keyOf(e.key);
    if (!key) { run.warn(at + ' has no key; it is left out.'); return; }
    const where = 'IX_CONFIG.catalog "' + key + '"';
    if (keys.has(key)) { run.warn(where + ' appears twice; the second is left out.'); return; }
    const bad = [];
    const side = String(e.side || '');
    if (!CAT_SIDES.includes(side)) bad.push('side "' + side + '" is not ' + CAT_SIDES.join(', '));
    const content = String(e.content || '');
    if (!CAT_CONTENT.includes(content)) bad.push('content "' + content + '" is not ' + CAT_CONTENT.join(', '));
    const perIssue = String(e.perIssue || '');
    if (!CAT_PER.includes(perIssue)) bad.push('perIssue "' + perIssue + '" is not ' + CAT_PER.join(', '));
    if (typeof e.controller !== 'boolean') bad.push('controller is not true or false');
    const blocks = e.blocks !== false;                                   // v1.0.44
    const labels = (Array.isArray(e.labels) ? e.labels : []).map(l => String(l || '').trim()).filter(Boolean);
    if (blocks && !labels.length) bad.push('labels is empty');
    if (!blocks && labels.length) bad.push('blocks is false but it names labels');
    labels.forEach(l => { if (!writeIds.blockType[l]) bad.push('label "' + l + '" has no option id in IX_CONFIG.blockTypes'); });
    const add = String(e.add == null ? '' : e.add).trim();
    if (add && !labels.includes(add)) bad.push('add "' + add + '" is not one of its labels');
    const assetType = String(e.assetType || '').trim();
    if (blocks && !writeIds.assetType[assetType]) bad.push('assetType "' + assetType + '" has no option id in IX_CONFIG.assetTypes');
    if (bad.length) { run.warn(where + ': ' + bad.join('; ') + '. It is left out.'); return; }
    keys.add(key);
    const mine = labels.filter(l => {
      if (owner.has(l)) { run.warn(where + ' names label "' + l + '", which "' + owner.get(l) + '" already covers; it stays with "' + owner.get(l) + '".'); return false; }
      owner.set(l, key); return true;
    });
    const dl = (Array.isArray(e.defaultLayout) ? e.defaultLayout : []).map(n => String(n || '').trim()).filter(Boolean).filter(n => {
      if (dlOwner.has(n)) { run.warn(where + ' names Default Layout "' + n + '", which "' + dlOwner.get(n) + '" already has; it stays with "' + dlOwner.get(n) + '".'); return false; }
      dlOwner.set(n, key); return true;
    });
    // v1.0.56 — an entry may open a group (the Default Layout draws it as a pair).
    let opener = e.opener === true;
    if (opener && !blocks) { run.warn(where + ' says opener: true but makes no block; opener is ignored.'); opener = false; }
    // v1.0.57 — an entry may sit inside a group (the render keeps it in the run).
    let groupable = e.groupable === true;
    if (groupable && !blocks) { run.warn(where + ' says groupable: true but makes no block; groupable is ignored.'); groupable = false; }
    if (groupable && opener) { run.warn(where + ' says both opener and groupable; a pair holds no pair, so groupable is ignored.'); groupable = false; }
    out.push({ key, name: String(e.name || '').trim() || key, side, controller: e.controller, blocks, opener, groupable,
               labels: mine, add, assetType, content, perIssue, defaultLayout: dl });
  });
  Object.keys(writeIds.blockType).forEach(l => {
    if (!owner.has(l)) run.warn('Block type "' + l + '" is in IX_CONFIG.blockTypes but no IX_CONFIG.catalog entry covers it, so no page offers it.');
  });
  return out;
}

// v1.0.43 — the catalog with this plan's blocks counted against it.
function catalogBoardOf(run, cfg, writeIds, slots, designs, ta, sectionNameOf) {
  const cat = catalogOf(run, cfg, writeIds);
  if (!cat) return null;
  const born = {};
  cat.forEach(e => { if (e.add && e.controller) born[e.key] = { assetType: e.assetType, blockType: e.add }; });   // only what a tick creates
  withDesigns(run, born, designs, ta);
  const covered = new Set();
  const out = cat.map(e => {
    if (!e.blocks) return Object.assign({}, e, { sectionName: null, design: null, plan: null });   // v1.0.44
    const mine = slots.filter(s => s.blockType
      ? e.labels.includes(s.blockType)
      : (e.add === '' && s.assetType === e.assetType));
    mine.forEach(s => covered.add(s.id));
    const filled = mine.filter(s => !!s.asset || (s.listCount || 0) > 0 || !!s.allocation ||
      (s.greeting && !!(String(s.greeting.title || '').trim() && s.greeting.paragraph.trim() && s.greeting.supershort.trim())));   // v1.0.63: title, paragraph (web) and short greeting (email) all required (S2 ruling 1)
    let sectionName = null;
    for (const l of e.labels) { sectionName = sectionNameOf(l); if (sectionName) break; }
    const b = born[e.key];
    return Object.assign({}, e, {
      sectionName,
      design: (b && b.designId) ? { id: b.designId, name: b.designName, swatch: b.designSwatch || null } : null,   // swatch v1.0.58
      plan: { blockIds: mine.map(s => s.id), count: mine.length, filledIds: filled.map(s => s.id), ticked: mine.length > 0 },
    });
  });
  slots.forEach(s => {
    if (!covered.has(s.id)) run.warn('Block ' + s.id + ' (position ' + s.position + ', type "' + (s.blockType || 'none') +
      '", asset type "' + (s.assetType || 'none') + '") is in no IX_CONFIG.catalog entry, so the Content Controller cannot count it.');
  });
  return out;
}

// v1.0.12 — what a one-tap Add makes in each Picker section.
function addTypesOf(run, raw, writeIds) {
  if (!raw || typeof raw !== 'object') {
    run.warn('IX_CONFIG.addTypes is not set, so the IPP cannot add slots.');
    return null;
  }
  const out = {};
  Object.keys(raw).forEach(key => {
    const label = String(raw[key] || '');
    if (!writeIds.assetType[key]) { run.warn('IX_CONFIG.addTypes names asset type "' + key + '", which has no option id in IX_CONFIG.assetTypes.'); return; }
    if (label && !writeIds.blockType[label]) { run.warn('IX_CONFIG.addTypes names block type "' + label + '" for "' + key + '", which has no option id in IX_CONFIG.blockTypes.'); return; }
    out[key] = { assetType: key, blockType: label };
  });
  return out;
}

// v1.0.21 — the design a typed Add slot is born with. See the header.
// v1.0.22 — the design each block type is born with, for Scenario 126.
async function blockDesignsRoute(env, ctx, url, request) {
  if (!anyKey(env)) return fail(500, 'IX_KEY is not set on this Worker.');
  if (!keyOk(env, request)) return fail(401, 'Missing or wrong X-IX-Key header.');
  if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  let cfg;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.titles || '')) return fail(500, 'IX_CONFIG.collections is missing: titles.');
  const taId = (url.searchParams.get('taId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return fail(400, 'Missing or malformed taId.');
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const [titles, designs] = await Promise.all([
      run.cachedList('titles', C.titles),
      /^[0-9a-f]{24}$/.test(C.designs || '') ? run.cachedList('designs', C.designs) : Promise.resolve(null),
    ]);
    const ta = byId(titles, taId);
    if (!ta) return fail(404, 'taId is not in the TITLES-ADMIN collection.');
    const blockTypes = cfg.blockTypes || {};
    if (!Object.keys(blockTypes).length) run.warn('IX_CONFIG.blockTypes is missing; no block type can be answered.');
    // One pseudo Add entry per block type, so the lookup is exactly v1.0.21's.
    const asks = {};
    Object.keys(blockTypes).forEach(hash => {
      const label = String(blockTypes[hash] || '').trim();
      if (label && !asks[label]) asks[label] = { assetType: null, blockType: label, hash };
    });
    withDesigns(run, asks, designs, ta);
    const byHash = {}, byType = {};
    Object.keys(blockTypes).forEach(hash => {
      const a = asks[String(blockTypes[hash] || '').trim()];
      if (!a) return;
      byType[a.blockType] = a.designId ? { id: a.designId, name: a.designName } : null;
      if (a.designId) byHash[hash] = a.designId;
    });
    return json({ ok: true, taId, byHash, byType, meta: run.meta(Object.keys(byHash).length) }, 200);
  } catch (e) {
    return json({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) },
      (e && e.status) || 502);
  }
}


// ── /catalog (v1.0.54) — the catalog for a title and its Default Layout as rows ──
async function catalogRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const okK = keyOk(env, request);   // v1.0.170: IX_KEY or IX_SERVICE_KEY
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!okO && !okK) return out({ ok: false, error: 'This origin may not call /catalog, and no X-IX-Key matched.' }, okO || origin ? 403 : 401);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.titles || '')) return out({ ok: false, error: 'IX_CONFIG.collections.titles is not set.' }, 500);
  const taId = (url.searchParams.get('taId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed taId.' }, 400);
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const hasDesigns = /^[0-9a-f]{24}$/.test(C.designs || '');
    const [titles, publishers, sections, designs, blockSchema, designSchema] = await Promise.all([
      run.cachedList('titles', C.titles),
      /^[0-9a-f]{24}$/.test(C.publishers || '') ? run.cachedList('publishers', C.publishers) : Promise.resolve([]),
      /^[0-9a-f]{24}$/.test(C.sections || '') ? run.cachedList('sections', C.sections) : Promise.resolve([]),
      hasDesigns ? run.cachedList('designs', C.designs) : Promise.resolve(null),
      /^[0-9a-f]{24}$/.test(C.blocks || '') ? run.cachedSchema('blocks', C.blocks) : Promise.resolve(null),      // v1.0.55
      hasDesigns ? run.cachedSchema('designs', C.designs) : Promise.resolve(null),                                 // v1.0.55
    ]);
    const ta = byId(titles, taId);
    if (!ta) return out({ ok: false, error: 'taId is not in the TITLES-ADMIN collection.', meta: run.meta(null) }, 404);
    // v1.0.84 — the title's house-ad kinds, from its live ADS records.
    const hasAds = /^[0-9a-f]{24}$/.test(C.ads || '');
    if (!hasAds) run.warn('IX_CONFIG.collections has no ads id; the title has no house-ad kinds.');
    const [adsAll, adSchema] = hasAds
      ? await Promise.all([run.cachedList('ads', C.ads), run.cachedSchema('ads', C.ads)])
      : [[], null];
    const designField = !!(designSchema && (designSchema.fields || []).some(f => f.slug === JOIN.design.house));
    if (hasDesigns && !designField) run.warn('DESIGNS has no field "' + JOIN.design.house + '" (a Switch), so no design is a house design and house tiles have no design to offer.');
    const tfd = ta.fieldData || {};
    const writeIds = writeIdsOf(run, cfg.assetTypes || {}, cfg.blockTypes || {});
    const cat = catalogOf(run, cfg, writeIds);
    if (!cat) return out({ ok: true, taId, title: { id: ta.id, name: String(tfd.name || '').trim() || null }, catalog: null, layout: null, meta: run.meta(0) }, 200);
    // v1.0.55 — the designs each entry may use: the Layout tab's own pool.
    const CX = compileContext(run, cfg, optionMaps(blockSchema), designs, designSchema, null);
    const choices = designChoicesOf(run, CX, designs, taId, [], cat.filter(e => e.blocks && e.add).map(e => e.add));

    // Section names: the title's design-json, then the publisher's.
    const pub = byId(publishers, refId(tfd[JOIN.title.publisher]));
    const tDJ = parseDJ(tfd[JOIN.title.designJson], 'TITLES-ADMIN', run);
    const pDJ = pub ? parseDJ((pub.fieldData || {})[JOIN.publisher.designJson], 'PUBLISHERS', run) : {};
    const sectionsBy = index(sections || []);
    const sectionNameOf = label => {
      const f = sectionIdFor(label, [['title', tDJ], ['publisher', pDJ]]);
      const sec = f ? sectionsBy.get(f.id) : null;
      return sec ? (String((sec.fieldData || {}).name || '').trim() || null) : null;
    };
    // Born designs for every entry that makes a typed block (Picker tick or Default Layout row).
    const born = {};
    cat.forEach(e => { if (e.blocks && e.add) born[e.key] = { assetType: e.assetType, blockType: e.add }; });
    withDesigns(run, born, designs, ta);

    const byKey = {};
    const catalog = cat.map(e => {
      let sectionName = null;
      for (const l of e.labels) { sectionName = sectionNameOf(l); if (sectionName) break; }
      const b = born[e.key];
      const row = Object.assign({}, e, {
        sectionName,
        design: (b && b.designId) ? { id: b.designId, name: b.designName, swatch: b.designSwatch || null } : null,   // swatch v1.0.58
        designs: (e.blocks && e.add) ? (choices[e.add] || []) : [],                                   // v1.0.55
        ids: e.blocks ? { blockType: e.add ? (writeIds.blockType[e.add] || '') : '', assetType: writeIds.assetType[e.assetType] || '' } : null,
      });
      byKey[e.key] = row;
      return row;
    });

    // v1.0.84 — house ads: which entry holds them, and the title's kinds.
    const houseKey = houseKeyOf(catalog);
    const kinds = houseKindsOf(run, adsAll, adSchema, taId, cfg);
    if (kinds.length && !houseKey) run.warn('The title has house ads (' + kinds.map(k => k.kind).join(', ') + ') but no ad entry in the catalog may use a house design, so the Default Layout cannot place them.');
    const kindOf = name => kinds.find(k => keyOf(k.kind) === keyOf(name)) || null;
    // v1.0.85 — what was read, so an empty answer can be explained.
    const houseWhy = () => {
      const JA = JOIN.ad, kindMap = optionMaps(adSchema)[JA.houseKind] || null;
      const splashId = String(((cfg && cfg.options) || {}).houseKindSplash || '');
      const all = adsAll || [], live = all.filter(a => !a.isDraft && !a.isArchived);
      const mine = all.filter(a => refIds((a.fieldData || {})[JA.titles]).includes(taId));
      const withKind = a => { const k = String((a.fieldData || {})[JA.houseKind] || ''); return !!k; };
      return {
        designSlugWanted: JOIN.design.house,
        designSwitches: ((designSchema && designSchema.fields) || []).filter(f => /switch|bool/i.test(String(f.type || '')))
          .map(f => ({ name: f.displayName || f.name || '', slug: f.slug, type: f.type })),
        designsMarked: (designs || []).filter(r => !r.isDraft && !r.isArchived && (r.fieldData || {})[JOIN.design.house] === true)
          .map(r => String((r.fieldData || {}).name || r.id)),
        adKindField: kindMap ? Object.values(kindMap) : null,
        splashKindId: splashId || null,
        ads: { total: all.length, live: live.length, forTitle: mine.length,
               liveForTitleWithKind: mine.filter(a => !a.isDraft && !a.isArchived && withKind(a)).length,
               splashForTitle: mine.filter(a => String((a.fieldData || {})[JA.houseKind] || '') === splashId).length },
        sampleForTitle: mine.filter(withKind).slice(0, 5).map(a => ({ name: String((a.fieldData || {}).name || a.id),
          kind: kindMap ? (kindMap[(a.fieldData || {})[JA.houseKind]] || '?') : String((a.fieldData || {})[JA.houseKind] || ''),
          draft: !!a.isDraft, archived: !!a.isArchived })),
        houseNamedAds: all.filter(a => /house/i.test(String((a.fieldData || {}).name || ''))).slice(0, 8)
          .map(a => ({ name: String((a.fieldData || {}).name || a.id), titles: refIds((a.fieldData || {})[JA.titles]).length,
                       kindSet: withKind(a), draft: !!a.isDraft, archived: !!a.isArchived })),
      };
    };
    const seenKind = new Set();

    // The title's Default Layout, resolved.
    const raw = String(tfd[JOIN.title.defaultLayout] || '').trim();
    let parsed = null, stored = 'none';
    if (raw) {
      try { parsed = JSON.parse(raw); } catch (e) { run.warn('TITLES-ADMIN ' + taId + ' default-layout-json is not valid JSON; the layout has no rows.'); parsed = null; }
    }
    const blocks = (parsed && Array.isArray(parsed.blocks)) ? parsed.blocks.slice() : [];
    if (parsed) stored = Number(parsed.version) >= 2 ? 'keys' : 'names';
    blocks.sort((a, b) => (typeof (a && a.position) === 'number' ? a.position : 1e9) - (typeof (b && b.position) === 'number' ? b.position : 1e9));
    const byName = new Map();
    cat.forEach(e => e.defaultLayout.forEach(n => byName.set(n.toLowerCase(), e.key)));
    const rows = [], dropped = [], seen = new Set();
    blocks.forEach((b, i) => {
      const pos = (b && typeof b.position === 'number') ? b.position : i + 1;
      const value = String((b && (b.key || b.type)) || '').trim();
      const drop = why => { dropped.push({ position: pos, value, why }); run.warn('Default Layout position ' + pos + ' ("' + value + '"): ' + why); };
      if (!value) { drop('the block has no key or type.'); return; }
      const key = byKey[keyOf(value)] ? keyOf(value) : byName.get(value.toLowerCase());
      const e = key ? byKey[key] : null;
      if (!e) { drop('no IX_CONFIG.catalog entry has this key or Default Layout name.'); return; }
      if (!e.blocks) { drop('"' + e.key + '" makes no NL-BLOCKS row.'); return; }
      if (e.perIssue === 'one' && seen.has(e.key)) { drop('"' + e.key + '" is one per issue and the layout already has one.'); return; }
      // v1.0.84 — a house row: its kind must be live for this title, once.
      const hkName = String((b && b.houseKind) || '').trim();
      let hk = null;
      if (hkName) {
        if (e.key !== houseKey) { drop('a ' + hkName + ' house ad cannot sit on "' + e.key + '", which may not use a house design.'); return; }
        hk = kindOf(hkName);
        if (!hk) { drop('the title has no live ADS house ad of kind "' + hkName + '".'); return; }
        if (seenKind.has(hk.kindId)) { drop('the layout already has a ' + hk.kind + ' house ad.'); return; }
        seenKind.add(hk.kindId);
      }
      seen.add(e.key);
      // v1.0.55 — the row's own design pick, when it is one of the entry's designs.
      let design = e.design ? { id: e.design.id, name: e.design.name } : null;
      const pick = String((b && b.design) || '').trim();
      if (hk) {                                                                       // v1.0.84
        const hd = e.designs.filter(x => x.house);
        const d = pick ? hd.find(x => x.id === pick) : null;
        design = d || (hd.length === 1 ? hd[0] : null);
        if (design) design = { id: design.id, name: design.name };
        if (pick && !d) run.warn('Default Layout position ' + pos + ' (' + hk.kind + ' house ad) picks design ' + pick + ', which is not a house design for this title; the row is born with ' + (design ? '"' + design.name + '"' : 'no design') + '.');
        else if (!design) run.warn('Default Layout position ' + pos + ' (' + hk.kind + ' house ad) has no design picked and the title has ' + hd.length + ' house designs; the row is born with no design.');
      } else if (pick) {
        const d = e.designs.find(x => x.id === pick);
        if (d) design = { id: d.id, name: d.name };
        else run.warn('Default Layout position ' + pos + ' ("' + value + '") picks design ' + pick + ', which is not one that "' + e.key + '" may use for this title; the row is born with ' + (design ? '"' + design.name + '"' : 'no design') + ' instead.');
      }
      rows.push({ position: rows.length + 1, key: e.key, name: e.sectionName || e.name,
                  blockType: e.add, blockTypeHash: e.ids.blockType, assetType: e.assetType, assetTypeHash: e.ids.assetType,
                  designId: design ? design.id : '', designName: design ? design.name : '',
                  endGroup: !!(b && b.end === true),
                  // v1.0.84 — what Scenario 126 v2.12 writes into the new row.
                  houseKind: hk ? hk.kind : '',
                  assetField: hk ? JOIN.block.ad : 'slot-key',
                  assetId: hk ? hk.defaultId : 'slot-' + (rows.length + 1) });
    });
    if (!rows.length) run.warn('TITLES-ADMIN ' + taId + ' has no usable Default Layout rows; a new plan starts empty.');
    return out({ ok: true, taId, title: { id: ta.id, name: String(tfd.name || '').trim() || null },
                 catalog, layout: { stored, rows, dropped },
                 house: { key: houseKey, kinds, designField, why: houseWhy() },                 // v1.0.84; why v1.0.85
                 meta: run.meta(rows.length) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// ── Clone (v1.0.23) ─────────────────────────────────────────

const CLONE_DEFAULTS = {
  dropFields: ['slug', 'self-nlb-item-id', 'asset-allocation-id'],
  ackField: 'needs-approval',
  ackPending: 'yes',
  eventLastDate: ['event-end', 'event-start'],
  stageName: 'planning',
  // v1.0.132 — editionClear / editionClearLists retired (an edition copies everything).
  nlCarry: ['subject', 'preview', 'closing', 'volume', 'sectors', 'sendAt', 'splash'],   // v1.0.132, HC-P-CF1-1
  nlPendingField: 'clone-pending',                                                         // v1.0.132, HC-P-CF1-1
  nlConfirmAlways: ['splash', 'sponsors'],   // v1.0.134, HC-W-134-2: marked on every clone, whatever the source held
  requireCompiled: true,                     // v1.0.134, HC-W-134-1: clone or edition only from a compiled issue
  fromFirstEdition: true,                    // v1.0.135, HC-W-135-1: clone or edition only from the issue's first edition
};
// v1.0.210 · the NEWSLETTER field that holds the Revenue tab's Done ticks (HC-P-PP12-1)
const REVENUE_DONE_FIELD = 'revenue-done';
function revenueDoneField(cfg) { const v = cfg && cfg.revenueDoneField; return (typeof v === 'string' && /^[a-z0-9-]+$/.test(v)) ? v : REVENUE_DONE_FIELD; }
function cloneCfg(cfg) {
  const c = (cfg && cfg.clone && typeof cfg.clone === 'object') ? cfg.clone : {};
  return {
    dropFields: Array.isArray(c.dropFields) ? c.dropFields : CLONE_DEFAULTS.dropFields,
    ackField: String(c.ackField || CLONE_DEFAULTS.ackField),
    ackPending: String(c.ackPending || CLONE_DEFAULTS.ackPending),
    legacyYesPending: c.legacyYesPending === true,   // v1.0.136
    stageName: String(c.stageName || CLONE_DEFAULTS.stageName),
    eventLastDate: Array.isArray(c.eventLastDate) && c.eventLastDate.length ? c.eventLastDate : CLONE_DEFAULTS.eventLastDate,
    retiredSet: ['editionClear', 'editionClearLists'].filter(k => k in c),                 // v1.0.132
    nlCarry: Array.isArray(c.nlCarry) ? c.nlCarry.map(String) : CLONE_DEFAULTS.nlCarry,
    nlPendingField: String(c.nlPendingField || CLONE_DEFAULTS.nlPendingField),
    nlConfirmAlways: Array.isArray(c.nlConfirmAlways) ? c.nlConfirmAlways.map(String) : CLONE_DEFAULTS.nlConfirmAlways,   // v1.0.134
    requireCompiled: c.requireCompiled === false ? false : CLONE_DEFAULTS.requireCompiled,                                // v1.0.134
    fromFirstEdition: c.fromFirstEdition === false ? false : CLONE_DEFAULTS.fromFirstEdition,                             // v1.0.135
  };
}
// v1.0.135 — the first edition of a plan's issue (same title, same issue-number); null when the plan has no issue-number.
function issueKeyOf(fd) { const PB = JOIN.planBoard; return refId(fd[PB.titleAdmin]) + '|' + String(fd[PB.issueNumber] == null ? '' : fd[PB.issueNumber]).trim(); }
function editionRankOf(p) {
  const fd = p.fieldData || {};
  const m = /\d+([A-Za-z]*)\s*$/.exec(String(fd.name || ''));   // the letter in the name first (WLN-123B), then the field
  if (m && m[1]) return m[1].toUpperCase();
  const l = String(fd[JOIN.planBoard.editionLetter] || '').trim().toUpperCase();
  return /^[A-Z]{1,2}$/.test(l) ? l : 'A';
}
function firstEditionOf(plans, plan) {
  const fd = plan.fieldData || {};
  if (!String(fd[JOIN.planBoard.issueNumber] == null ? '' : fd[JOIN.planBoard.issueNumber]).trim()) return null;
  const k = issueKeyOf(fd);
  const sibs = (plans || []).filter(p => !p.isArchived && issueKeyOf(p.fieldData || {}) === k);
  if (!sibs.some(p => p.id === plan.id)) sibs.push(plan);
  sibs.sort((a, b) => { const ra = editionRankOf(a), rb = editionRankOf(b);
    return (ra.length - rb.length) || ra.localeCompare(rb) || String((a.fieldData || {}).name || '').localeCompare(String((b.fieldData || {}).name || '')); });
  return sibs[0];
}
// v1.0.135 — compiled, and nothing changed since: the Compile tab's stale test (plan.saved.sig vs compile.basisSig).
function compileCurrentOf(run, nl, rows) {
  if (!nl) return { ok: false, why: 'not compiled' };
  const f = nl.fieldData || {};
  const st = stampsOf(parseStepState(f[JOIN.publish.stepState], run, String(f.name || nl.id)));
  if (!(st.compile && st.compile.at)) return { ok: false, why: 'not compiled' };
  if (!st.compile.basisSig) return { ok: false, why: 'changed' };   // a compile older than the stale test: compile again
  const P = JOIN.publish;
  const w = ['subject', 'preview', 'closing'].map(k => { const v = f[P[k]]; return (v == null || v === '') ? '' : (typeof v === 'object' ? (v.url || '') : String(v)); }).join('\u001f');
  const sig = fnv1a(String(savedOf(rows).rowsSig || '') + '|' + fnv1a(w));
  return sig === st.compile.basisSig ? { ok: true, why: '' } : { ok: false, why: 'changed' };
}
// v1.0.132 — what a row still waits on after a clone (HC-P-CF1-2).
// The old single value (ackPending, "yes") meant the row's paid ad or sponsor.
// v1.0.191 — a clone's unfinished items, counted as ipp-shell v1.52's cloneCount counts them (HC-P-CH13-6).
// The tokens the rail knows (ipp-shell v1.52 CL_OWN and CL_PREFIX, HC-P-SH36-1). A token it does not know is not counted.
const CLONE_TOKENS = ['article', 'ad', 'sponsor', 'splash', 'house', 'block', 'gr-title', 'gr-short', 'gr-para',
  'subject', 'preview', 'closing', 'volume', 'sectors', 'sendAt'];
const CLONE_PREFIXES = ['ev:', 're:', 'txa:', 'spon:'];
const cloneTokenKnown = t => CLONE_TOKENS.includes(t) || CLONE_PREFIXES.some(p => String(t).indexOf(p) === 0);
function cloneCountOf(board) {
  let total = 0;
  const spSecs = new Set(), secs = new Set();
  (board.slots || []).forEach(s => {
    if (s.assetType !== 'ad' && s.section && s.section.id) secs.add(s.section.id);
    (Array.isArray(s.pending) ? s.pending : []).forEach(t => {
      if (t === 'ad' && !(s.asset && s.asset.id)) return;               // the ad is already gone
      if (t === 'sponsor') { if (s.sponsor && s.sponsor.id && s.section && s.section.id) spSecs.add(s.section.id); return; }
      if (cloneTokenKnown(t)) total++;
    });
  });
  const nls = (board.publish && Array.isArray(board.publish.newsletters)) ? board.publish.newsletters : [];
  nls.forEach(n => {
    ((n && n.values && Array.isArray(n.values.clonePending)) ? n.values.clonePending : []).forEach(k => {
      if (k === 'sponsors') { secs.forEach(id => spSecs.add(id)); return; }
      if (k.indexOf('spon:') === 0) { spSecs.add(k.slice(5)); return; }
      if (cloneTokenKnown(k)) total++;
    });
  });
  return total + spSecs.size;
}
function pendingOf(v, cc) {
  const s = String(v == null ? '' : v).trim();
  if (!s) return [];
  if (s === cc.ackPending) return cc.legacyYesPending ? ['ad', 'sponsor'] : [];   // v1.0.136, HC-W-136-1
  return [...new Set(s.split(',').map(t => t.trim()).filter(Boolean))];
}
function waitsOnAd(v, cc) { const p = pendingOf(v, cc); return p.includes('ad') || p.includes('sponsor'); }
// v1.0.132 — the same local time of day on another date, in a time zone.
function sameTimeOn(srcIso, newDate, tz) {
  const d = new Date(srcIso);
  if (isNaN(d.getTime()) || !/^\d{4}-\d{2}-\d{2}$/.test(newDate)) return null;
  const p = partsIn(d, tz);
  const [Y, M, D] = newDate.split('-').map(Number);
  const want = Date.UTC(Y, M - 1, D, p.h, p.m, p.s);
  let t = want;
  for (let i = 0; i < 3; i++) {
    const q = partsIn(new Date(t), tz);
    const diff = want - Date.UTC(q.Y, q.M - 1, q.D, q.h, q.m, q.s);
    if (!diff) break;
    t += diff;
  }
  return new Date(t).toISOString();
}
// v1.0.139 — GET /quill-status: every title's current issue and its go-live newsletter, for Quill.
async function quillStatusRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      ok ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /quill-status.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const miss = ['plan', 'newsletter', 'titlesSite'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (miss.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + miss.join(', ') + '.' }, 500);
  const sw = await readSwitch(env, 'quill-status');                                        // v1.0.194
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', Object.assign({ waitCapMs: PAGE_WAIT_CAP_MS }, cloneReadOpts(sw)));   // v1.0.169; switch v1.0.194
  if (sw.why) run.warn(sw.why);
  try {
    const got = await buildQuillStatus(run, C);                                               // v1.0.194: body moved, answer unchanged
    return out(Object.assign({ ok: true }, got, { meta: Object.assign(run.meta(null), { reads: readsMeta(sw), copyAge: await run.copyAge() }) }), 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}
// v1.0.194 — /quill-status's answer, built on a given Run (so /read-compare can build it from each source).
async function buildQuillStatus(run, C) {
  {
    const [plans, nls, nlSchema, sites, planSchema] = await Promise.all([
      run.cachedList('plans', C.plan), run.cachedList('newsletters', C.newsletter),
      run.cachedSchema('NEWSLETTER', C.newsletter), run.cachedList('titlesSite', C.titlesSite),
      run.cachedSchema('plan', C.plan)]);                                   // v1.0.140
    const PB = JOIN.planBoard, TS = JOIN.titleSite;
    const statusKeyOf = publishStatusKeyFn(run, nlSchema);
    const planById = {};
    (plans || []).forEach(p => { planById[p.id] = p; });
    const taBySite = {}, titles = {};
    (sites || []).forEach(t => {
      const ta = refId(fdOf(t)[TS.titleAdmin]);
      if (!ta) return;
      taBySite[t.id] = ta;
      titles[ta] = titles[ta] || { current: null, live: null, _cur: refId(fdOf(t)[TS.current]) };
    });
    const nlById = {};
    (nls || []).forEach(n => { nlById[n.id] = n; });
    const facts = n => {
      const fd = fdOf(n), plan = planById[refId(fd[JOIN.newsletter.plan])] || null;
      const pd = plan ? fdOf(plan) : {};
      const day = calDay(pd[PB.date]) || calDay(fd[JOIN.publish.issueDate]);
      return { plan, ta: (plan && refId(pd[PB.titleAdmin])) || taBySite[refId(fd[JOIN.newsletter.title])] || '',
               code: (plan && pd.name) || '', date: day || null };
    };
    Object.keys(titles).forEach(ta => {
      const n = titles[ta]._cur ? nlById[titles[ta]._cur] : null;
      if (n) { const f = facts(n); titles[ta].current = { nlId: n.id, code: f.code || fdOf(n).name || '',
        issueNo: String(fdOf(n)['issue-no'] == null ? '' : fdOf(n)['issue-no']).trim(), date: f.date }; }
      delete titles[ta]._cur;
    });
    (nls || []).forEach(n => {
      if (statusKeyOf(n) !== 'publishNextAsCurrent') return;
      const f = facts(n);
      if (!f.ta) { run.warn('Newsletter ' + n.id + ' is set to go live but belongs to no title here.'); return; }
      titles[f.ta] = titles[f.ta] || { current: null, live: null };
      const prev = titles[f.ta].live;
      if (prev) run.warn('More than one newsletter is set to go live for TITLES-ADMIN ' + f.ta + '; the soonest is shown.');
      if (prev && prev.date && f.date && prev.date <= f.date) return;
      titles[f.ta].live = { nlId: n.id, code: f.code || fdOf(n).name || '', date: f.date,
                            released: releaseOf(stampsOf(parseStepState(fdOf(n)[JOIN.publish.stepState], run, fdOf(n).name))).released };
    });
    // v1.0.140 — the next issue and its stage
    const planMaps = optionMaps(planSchema);
    const isLocked = lockedTest(run, run.cfg, planMaps);   // v1.0.194: run.cfg (the body moved out of the route)
    const statusName = r => { const id = fdOf(r)[PB.status]; return (id && planMaps[PB.status] && planMaps[PB.status][id]) || id || ''; };
    const nlOfPlan = newslettersByPlan(nls);
    const today = new Date().toISOString().slice(0, 10);
    Object.keys(titles).forEach(ta => {
      const after = (titles[ta].current && titles[ta].current.date) || null;
      const cand = (plans || []).filter(r => {
        const f = fdOf(r);
        if (refId(f[PB.titleAdmin]) !== ta || isLocked(statusName(r))) return false;
        const d = calDay(f[PB.date]);
        if (!d) return false;
        return after ? d > after : d >= today;
      }).sort((a, b) => calDay(fdOf(a)[PB.date]) < calDay(fdOf(b)[PB.date]) ? -1 : 1);
      const r = cand[0];
      if (!r) { titles[ta].next = { stage: 'notStarted' }; return; }
      const n = nlOfPlan[r.id] || null;
      const pnac = !!n && statusKeyOf(n) === 'publishNextAsCurrent';
      const released = !!n && releaseOf(stampsOf(parseStepState(fdOf(n)[JOIN.publish.stepState], run, fdOf(n).name))).released;
      titles[ta].next = { planId: r.id, code: fdOf(r).name || '', date: calDay(fdOf(r)[PB.date]),
        stage: pnac && released ? 'set' : 'inProgress', why: pnac && released ? null : (pnac ? 'notReleased' : 'notSet') };
    });
    return { titles };
  }
}
// v1.0.137 — calendar-day helpers for the clone's send day (HC-W-137-1).
function calDay(v) {                       // a Webflow date (stored at midnight UTC) as YYYY-MM-DD, or ''
  if (v == null || String(v).trim() === '') return '';
  const s = String(v).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  return isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}
function dayGap(fromDay, toDay) {          // whole days from one YYYY-MM-DD to another
  const a = fromDay.split('-').map(Number), b = toDay.split('-').map(Number);
  return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
}
function addDays(day, n) {                 // YYYY-MM-DD plus n days
  const a = day.split('-').map(Number);
  return new Date(Date.UTC(a[0], a[1] - 1, a[2] + n)).toISOString().slice(0, 10);
}
const NEW_PLAN = '__NEWPLAN__', NEW_NL = '__NEWNL__';

async function cloneRowsRoute(env, ctx, url, request) {
  if (!anyKey(env)) return fail(500, 'IX_KEY is not set on this Worker.');
  if (!keyOk(env, request)) return fail(401, 'Missing or wrong X-IX-Key header.');
  if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  let cfg;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
  const C = cfg.collections || {};
  const missing = ['plan', 'blocks', 'events'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return fail(500, 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.');

  const sourcePlanId = (url.searchParams.get('sourcePlanId') || '').trim();
  if (!sourcePlanId) return json({ ok: true, mode: 'add', rowCount: 0 }, 200);
  if (!/^[0-9a-f]{24}$/.test(sourcePlanId)) return fail(400, 'Malformed sourcePlanId.');
  const newName = (url.searchParams.get('newName') || '').trim();
  if (!newName) return fail(400, 'Missing newName.');
  const newDate = String(url.searchParams.get('newDate') || '').trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) return fail(400, 'Missing or malformed newDate (YYYY-MM-DD first).');

  const newPlanId = (url.searchParams.get('newPlanId') || '').trim();   // v1.0.24
  const newNlId = (url.searchParams.get('newNlId') || '').trim();
  if (newPlanId && !/^[0-9a-f]{24}$/.test(newPlanId)) return fail(400, 'Malformed newPlanId.');
  if (newNlId && !/^[0-9a-f]{24}$/.test(newNlId)) return fail(400, 'Malformed newNlId.');

  const sw = await readSwitch(env, 'clone-rows');                                          // v1.0.189
  const run = new Run(env, ctx, cfg, true, cloneReadOpts(sw));   // a clone always reads fresh; "d1" v1.0.189
  if (sw.why) run.warn(sw.why);
  try {
    // v1.0.69 — never clone into a released NEWSLETTER (S6 ruling 8).
    if (newNlId && /^[0-9a-f]{24}$/.test(C.newsletter || '')) {
      const target = await run.getItem('NEWSLETTER', C.newsletter, newNlId);
      const rel = target ? releaseOf(stampsOf(parseStepState((target.fieldData || {})[JOIN.publish.stepState], run, String((target.fieldData || {}).name || newNlId)))) : { released: false, at: null };
      if (rel.released) return json({ ok: false, mode: 'clone', released: true, at: rel.at, nlId: newNlId, error: RELEASE_MSG, meta: run.meta(null) }, 409);
    }
    const edition = url.searchParams.get('edition') === '1';   // v1.0.31
    const out = await buildClone(run, sourcePlanId, newName, newDate, newPlanId || NEW_PLAN, newNlId || NEW_NL, edition);
    const copyAge = await run.copyAge();                                                   // v1.0.189
    return json(Object.assign({ ok: true, mode: edition ? 'edition' : 'clone' }, out, { meta: Object.assign(run.meta(out.rowCount), { reads: readsMeta(sw), copyAge }) }), 200);
  } catch (e) {
    return json({ ok: false, mode: 'clone', error: (e && e.message) || String(e), meta: run.meta(null) },
      (e && e.status) || 502);
  }
}

async function buildClone(run, sourcePlanId, newName, newDate, planRef, nlRef, edition) {
  const C = run.cfg.collections, B = JOIN.block;
  const cc = cloneCfg(run.cfg);
  const assetTypes = run.cfg.assetTypes || {};
  const blockTypes = run.cfg.blockTypes || {};
  // v1.0.189 — the plan first: its title says which rows to read from the home table when the route is on "d1".
  const plan = await run.getItem('PUBLICATION PLAN', C.plan, sourcePlanId);
  if (!plan) throw httpErr(404, 'sourcePlanId is not in the PUBLICATION PLAN collection.');
  const [blocksAll, blockSchema] = await Promise.all([
    plansBlocks(run, C, refId((plan.fieldData || {})[JOIN.planBoard.titleAdmin])),   // "d1": home table, one title; else Webflow's list
    run.cachedSchema('blocks', C.blocks),
  ]);
  if (cc.fromFirstEdition) {                                         // v1.0.135
    const first = firstEditionOf(await listOrCopy(run, 'plans', C.plan), plan);   // v1.0.189: the copy on "d1"
    if (!first) run.warn('The source plan has no ' + JOIN.planBoard.issueNumber + ', so its edition is not checked.');
    else if (first.id !== plan.id) throw httpErr(409, 'Editions are copied from ' + String((first.fieldData || {}).name || 'the first edition') + ', the first edition of this issue. Nothing was cloned.');   // HC-W-135-2
  }
  const slugs = new Set(((blockSchema && blockSchema.fields) || []).map(f => f.slug));
  const hasAck = slugs.has(cc.ackField);
  // The new issue is being planned, whatever stage the source reached.
  const stageOpts = optionMaps(blockSchema).stage || {};
  const stageId = Object.keys(stageOpts).find(id => keyOf(stageOpts[id]) === keyOf(cc.stageName)) || null;
  if (!stageId) run.warn('NL-BLOCKS stage has no option named "' + cc.stageName + '"; cloned rows keep the source stage.');
  if (!hasAck) run.warn('NL-BLOCKS has no field "' + cc.ackField + '"; copied items are not marked to confirm.');
  if (cc.retiredSet.length) run.warn('IX_CONFIG.clone.' + cc.retiredSet.join(' and .') + ' is no longer read: a clone copies everything (Clone Fix S1, 30 Oct).');
  // v1.0.84 — house ads: an edition keeps them, and no clone asks to acknowledge them.
  // v1.0.164 — the DESIGNS rows, so a row whose events were dropped can take the design made for its new count.
  const taId = refId((plan.fieldData || {})[JOIN.planBoard.titleAdmin]);
  const designRows = /^[0-9a-f]{24}$/.test(C.designs || '') ? await run.cachedList('designs', C.designs) : null;
  const designForCount = (oldId, n) => {
    const D = JOIN.design, old = byId(designRows, oldId);
    if (!old || !designRows) return { row: null, why: old ? 'DESIGNS is not configured' : 'the copied design is not a live DESIGNS row' };
    const of = old.fieldData || {}, type = of[D.type];
    const cnt = v => { if (v === null || v === undefined || v === '') return null; const k = Number(v); return Number.isInteger(k) && k > 0 ? k : null; };
    if (cnt(of[D.itemCount]) === n) return { row: old, why: '' };
    const fits = designRows.filter(r => { const f = r.fieldData || {};
      return !r.isArchived && !r.isDraft && f[D.type] === type && cnt(f[D.itemCount]) === n && String(f[D.templateWeb] || '').trim(); });
    const mine = fits.filter(r => refIds((r.fieldData || {})[D.titles]).indexOf(taId) !== -1);
    const glob = fits.filter(r => !refIds((r.fieldData || {})[D.titles]).length);
    const row = mine[0] || glob[0] || null;
    return { row, why: row ? '' : 'no live DESIGNS row of this type is made for ' + n };
  };
  const houseIds = new Set();
  if (/^[0-9a-f]{24}$/.test(C.ads || '')) {
    const [adsAll, adSchema] = await Promise.all([run.cachedList('ads', C.ads), run.cachedSchema('ads', C.ads)]);
    const kindMap = optionMaps(adSchema)[JOIN.ad.houseKind] || {};
    (adsAll || []).forEach(a => { const k = String(((a.fieldData || {})[JOIN.ad.houseKind]) || ''); if (k && kindMap[k]) houseIds.add(a.id); });
  } else run.warn('IX_CONFIG.collections has no ads id; house ads are cloned like paid ads.');
  const isHouseAd = v => { const id = refId(v); return !!id && houseIds.has(id); };

  const rows = blocksAll
    .filter(b => refId((b.fieldData || {})[B.plan]) === sourcePlanId)
    .sort((a, b) => num(a.fieldData.position) - num(b.fieldData.position));

  // Every event any row names, read by id, fresh.
  const parsed = rows.map(b => parseDJ((b.fieldData || {})[B.designJson], 'block ' + b.id, run));
  const evIds = new Set();
  rows.forEach((b, i) => eventIdsFor(b.fieldData || {}, parsed[i]).forEach(id => evIds.add(id)));
  const events = await run.getMany('EVENTS', C.events, [...evIds]);   // v1.0.132: an edition too
  const lastDateOf = ev => {
    const fd = (ev && ev.fieldData) || {};
    for (const f of cc.eventLastDate) { const v = String(fd[f] || '').trim(); if (v) return v.slice(0, 10); }
    return '';
  };
  const ended = id => { const ev = events.get(id); const d = ev ? lastDateOf(ev) : '';
    return d ? d < newDate : false; };

  const dropped = [], undated = [], summary = [], ops = [];
  let ackCount = 0, pendingCount = 0;
  rows.forEach((b, i) => {
    const src = b.fieldData || {};
    const pos = num(src.position);
    const fd = {};
    Object.keys(src).forEach(k => { if (!cc.dropFields.includes(k)) fd[k] = src[k]; });
    fd.name = newName + '-b' + (src.position == null ? pos : src.position);
    fd[B.plan] = planRef;
    if (refId(src.newsletter)) fd.newsletter = nlRef;
    if (stageId) fd.stage = stageId;
    delete fd[cc.ackField];

    // v1.0.132 — an edition copies everything, like any clone (the v1.0.31 emptying is gone).

    // Ended events stay behind.
    let gone = 0, designRefit = null;   // designRefit v1.0.164
    const ids = eventIdsFor(src, parsed[i]);
    ids.forEach(id => {
      const ev = events.get(id);
      if (ev && !lastDateOf(ev)) undated.push({ position: pos, eventId: id, name: String((ev.fieldData || {}).name || '') });
      if (ended(id)) { gone++; dropped.push({ position: pos, eventId: id,
        name: String(((ev && ev.fieldData) || {}).name || ''), lastDate: lastDateOf(ev) }); }
    });
    if (gone) {
      const dj = parsed[i];
      if (dj && (Array.isArray(dj.evEvents) || typeof dj.evEvents === 'string')) {
        const keep = idList(dj.evEvents).filter(id => !ended(id));
        fd[B.designJson] = JSON.stringify(Object.assign({}, dj, { evEvents: keep }));
      }
      const single = refIds(src[B.events]).filter(id => !ended(id));
      if (refIds(src[B.events]).length) {
        if (single.length) fd[B.events] = Array.isArray(src[B.events]) ? single : single[0];
        else delete fd[B.events];
      }
      // v1.0.164 — the design follows the count: re-fit it to the events kept.
      const keptN = eventIdsFor(fd, fd[B.designJson] ? (() => { try { return JSON.parse(fd[B.designJson]); } catch (e) { return null; } })() : null).length;
      const oldDesign = refId(src[B.design]);
      if (oldDesign && keptN > 0) {
        const fit = designForCount(oldDesign, keptN);
        if (fit.row && fit.row.id !== oldDesign) { fd[B.design] = fit.row.id; designRefit = { from: oldDesign, to: fit.row.id, count: keptN }; }
        else if (!fit.row) { designRefit = { from: oldDesign, to: null, count: keptN, why: fit.why };
          run.warn('Row ' + fd.name + ': ' + keptN + ' event(s) kept, but ' + fit.why + '; the copied design stays.'); }
      }
    }

    // v1.0.132 — every copied item on the row waits to be kept or deleted.
    const dj2 = fd[B.designJson] ? (() => { try { const v = JSON.parse(fd[B.designJson]); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch (e) { return null; } })() : null;
    const tokens = [];
    const adId = refId(fd[B.ad]);
    if (refId(fd[B.article])) tokens.push('article');
    if (adId) tokens.push(isHouseAd(fd[B.ad]) ? 'house' : 'ad');
    if (refId(fd[B.sponsor])) tokens.push('sponsor');
    eventIdsFor(fd, dj2).forEach(id => tokens.push('ev:' + id));
    reIdsFor(fd, dj2).forEach(id => tokens.push('re:' + id));
    idList(dj2 && dj2.txaAds).forEach(id => tokens.push('txa:' + id));
    if (String(fd[B.greetTitle] || '').trim()) tokens.push('gr-title');
    if (String(fd[B.greetParagraph] || '').trim()) tokens.push('gr-para');
    if (String(fd[B.greetSupershort] || '').trim()) tokens.push('gr-short');
    const at = assetTypes[String(src[B.assetType] || '')] || null;
    const bt = blockTypes[String(src[B.type] || '')] || null;
    if (!tokens.length && at === 'other' && String(bt || '').toUpperCase() !== 'GR') tokens.push('block');
    const holdsAd = tokens.includes('ad') || tokens.includes('sponsor');   // v1.0.84: a house ad bills no one
    if (tokens.length && hasAck) { fd[cc.ackField] = tokens.join(','); pendingCount += tokens.length; if (holdsAd) ackCount++; }

    summary.push({ position: pos, blockType: bt, assetType: at,
      needsAck: holdsAd && hasAck, pending: hasAck ? tokens : [], droppedEvents: gone, designRefit });   // designRefit v1.0.164
    ops.push({ position: pos, body: JSON.stringify({ isArchived: false, isDraft: true, fieldData: fd }) });
  });

  if (!rows.length) run.warn('The source issue has no NL-BLOCKS rows (a legacy issue?). Nothing to clone; use + Add a PubPlan.');
  const nl = await carryNewsletter(run, plan, rows, newDate, cc);   // v1.0.132
  const batch = JSON.stringify({ ops });
  return {
    sourcePlan: { id: plan.id, name: String((plan.fieldData || {}).name || ''),
                  date: (plan.fieldData || {})[JOIN.planBoard.date] || null },
    newName, newDate,
    rowCount: rows.length,
    rows: summary, dropped, undated, ackCount, pendingCount,   // pendingCount v1.0.132
    nlSourceId: nl.sourceId, nlCarried: nl.carried, nlCarryCount: nl.carried.length, nlPending: nl.pending || nl.carried,   // v1.0.132; nlPending v1.0.134
    nlSendGapDays: nl.sendGap == null ? null : nl.sendGap,   // v1.0.137
    nlFieldDataJson: JSON.stringify(nl.fieldData), nlCarriedJson: JSON.stringify(nl.carried),
    planDesignJson: String((plan.fieldData || {})[JOIN.plan.designJson] || ''),
    batchLiteral: JSON.stringify(batch).slice(1, -1),
    // Ready to sit raw in a Make JSON body (Make cannot escape JSON).
    planDesignJsonQuoted: JSON.stringify(String((plan.fieldData || {})[JOIN.plan.designJson] || '')),
    droppedJson: JSON.stringify(dropped),
  };
}

// v1.0.132 — the source NEWSLETTER's fields to copy onto the new one, and
// the clone-pending list that marks each one to confirm (HC-P-CF1-1).
async function carryNewsletter(run, plan, rows, newDate, cc) {
  const C = run.cfg.collections, P = JOIN.publish, S = JOIN.splash;
  const outv = { sourceId: null, fieldData: {}, carried: [], sendGap: null };
  if (!/^[0-9a-f]{24}$/.test(C.newsletter || '')) { run.warn('IX_CONFIG.collections.newsletter is not set; the newsletter fields are not copied.'); return outv; }
  const SLUGS = { subject: [P.subject], preview: [P.preview], closing: [P.closing], volume: [P.volume],
                  sectors: [P.sectors], sendAt: [P.sendAt], splash: [S.paidAd, S.paidGo, S.paidName] };
  // The source newsletter: the rows' own reference first, else by plan.
  let srcId = null;
  for (const b of rows) { const id = refId((b.fieldData || {}).newsletter); if (id) { srcId = id; break; } }
  if (!srcId) {
    const all = await listOrCopy(run, 'newsletters', C.newsletter);   // v1.0.189: the copy on "d1"
    const mine = (all || []).filter(n => refId((n.fieldData || {})[JOIN.newsletter.plan]) === plan.id);
    if (mine.length > 1) run.warn('More than one NEWSLETTER item points at the source plan; the first is copied.');
    srcId = mine.length ? mine[0].id : null;
  }
  if (!srcId) {
    if (cc.requireCompiled) throw httpErr(409, NOT_COMPILED_MSG);   // v1.0.134: no newsletter, so never compiled
    run.warn('The source plan has no NEWSLETTER item; its words and send setup are not copied.'); return outv;
  }
  const [src, sch] = await Promise.all([run.getItem('NEWSLETTER', C.newsletter, srcId), run.cachedSchema('NEWSLETTER', C.newsletter)]);
  if (!src) {
    if (cc.requireCompiled) throw httpErr(409, 'The source newsletter did not load, so its compile cannot be checked. Nothing was cloned.');   // v1.0.134
    run.warn('The source NEWSLETTER item ' + srcId + ' did not load; its words and send setup are not copied.'); return outv;
  }
  if (cc.requireCompiled) {                                             // v1.0.134 compiled; v1.0.135 and current
    const cur = compileCurrentOf(run, src, rows);
    if (!cur.ok) throw httpErr(409, cur.why === 'changed'
      ? String((plan.fieldData || {}).name || 'This issue') + ' changed after it was compiled. Compile it again, then clone. Nothing was cloned.'   // HC-W-135-2
      : NOT_COMPILED_MSG);
  }
  outv.sourceId = srcId;
  const have = new Set(((sch && sch.fields) || []).map(f => f.slug));
  const f = src.fieldData || {};
  const blank = v => v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) ? !v.length : (typeof v === 'object' && !v.url));
  let tz = null;
  cc.nlCarry.forEach(key => {
    const slugs = SLUGS[key];
    if (!slugs) { run.warn('IX_CONFIG.clone.nlCarry names "' + key + '", which this Worker does not know.'); return; }
    const missing = slugs.filter(sl => !have.has(sl));
    if (missing.length) { run.warn('NEWSLETTER has no field ' + missing.map(x => '"' + x + '"').join(', ') + '; ' + key + ' is not copied.'); return; }
    if (slugs.every(sl => blank(f[sl]))) return;
    if (key === 'sendAt') {
      if (tz === null) tz = '';
      return;   // handled below, once the title's zone is known
    }
    slugs.forEach(sl => { if (!blank(f[sl])) outv.fieldData[sl] = f[sl]; });
    outv.carried.push(key);
  });
  if (tz === '') {
    const taId = refId((plan.fieldData || {})[JOIN.planBoard.titleAdmin]);
    let zone = '';
    if (taId && /^[0-9a-f]{24}$/.test(C.titles || '')) {
      const ta = await run.getItem('TITLES-ADMIN', C.titles, taId);
      zone = String(((ta && ta.fieldData) || {})['title-timezone'] || '').trim();
    }
    zone = zone || ASM.tzDefault;
    // v1.0.137 — the send day keeps the source's gap after its masthead date (HC-W-137-1).
    const srcMast = calDay((plan.fieldData || {})[JOIN.planBoard.date]) || calDay(f[P.issueDate]);
    let sendDay = newDate, gap = null;
    if (srcMast) {
      let srcSend = '';
      try { srcSend = sendDayOf(f[P.sendAt], zone); } catch (e) { srcSend = ''; }
      if (/^\d{4}-\d{2}-\d{2}$/.test(srcSend)) { gap = dayGap(srcMast, srcSend); sendDay = addDays(newDate, gap); }
      else run.warn('The source send time "' + f[P.sendAt] + '" has no day; the send day is the new masthead date.');
    } else run.warn('The source plan has no ' + JOIN.planBoard.date + ' and its NEWSLETTER no ' + P.issueDate + '; the send day is the new masthead date.');
    outv.sendGap = gap;
    let v = null;
    try { v = sameTimeOn(f[P.sendAt], sendDay, zone); }
    catch (e) { run.warn('Time zone "' + zone + '" is not valid; the send time is moved in ' + ASM.tzDefault + '.'); v = sameTimeOn(f[P.sendAt], sendDay, ASM.tzDefault); }
    if (v) { outv.fieldData[P.sendAt] = v; outv.carried.push('sendAt'); }
    else run.warn('The source send time "' + f[P.sendAt] + '" is not a date; it is not copied.');
  }
  // Keep the carry order stable (nlCarry order).
  outv.carried = cc.nlCarry.filter(k => outv.carried.includes(k));
  // v1.0.134 — the splash and every section's sponsor are confirmed after every clone, empty or not (Jeff, 31 Oct).
  const marks = outv.carried.slice();
  cc.nlConfirmAlways.forEach(k => { if (!marks.includes(k)) marks.push(k); });
  outv.pending = marks;
  // Always written when the field exists, so Scenario 126's PATCH never sends an empty fieldData.
  if (have.has(cc.nlPendingField)) outv.fieldData[cc.nlPendingField] = marks.join(',');
  else run.warn('NEWSLETTER has no field "' + cc.nlPendingField + '"; the copied words and send setup are not marked to confirm.');
  return outv;
}

function withDesigns(run, addTypes, designs, ta) {
  if (!addTypes) return addTypes;
  const D = JOIN.design;
  let tdj = null;
  if (ta) {
    const raw = String((ta.fieldData || {})[JOIN.title.designJson] || '').trim();
    if (raw) { try { tdj = JSON.parse(raw); } catch (e) { run.warn('The title\'s design-json is not valid JSON; Add uses no design override.'); } }
  }
  if (designs === null) run.warn('IX_CONFIG.collections.designs is not set, so new list slots get no design.');
  const rows = designs || [];
  const taId = ta ? ta.id : '';
  Object.keys(addTypes).forEach(key => {
    const at = addTypes[key];
    at.designId = null; at.designName = null; at.designSwatch = null;   // designSwatch v1.0.58
    if (!at.blockType || !designs) return;
    const label = at.blockType;
    const set = (row) => { at.designId = row.id; at.designName = String((row.fieldData || {}).name || '').trim() || null;
                           const sw = String((row.fieldData || {})[D.swatch] || '').trim().toLowerCase();   // v1.0.58
                           at.designSwatch = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(sw) ? sw : null; };
    // 1. The title's own override.
    const ov = tdj && tdj.types && tdj.types[label] && tdj.types[label].defaultDesign;
    if (ov) {
      const row = byId(rows, String(ov));
      if (row && !row.isArchived && !row.isDraft) { set(row); return; }
      run.warn('The title\'s design-json names defaultDesign ' + ov + ' for ' + label + ', which is not a live DESIGNS row; looking it up instead.');
    }
    // 2. The one row that passes 206's guard for this type.
    const needle = 'email-' + label.toLowerCase() + '-';
    const ok = rows.filter(r => {
      const fd = r.fieldData || {};
      if (r.isArchived || r.isDraft) return false;
      if (!String(fd[D.templateWeb] || '').trim()) return false;
      return String(fd[D.template] || '').toLowerCase().indexOf(needle) !== -1;
    });
    const mine = ok.filter(r => refIds((r.fieldData || {})[D.titles]).indexOf(taId) !== -1);
    const glob = ok.filter(r => !refIds((r.fieldData || {})[D.titles]).length);
    const pool = mine.length ? mine : glob;
    if (pool.length === 1) { set(pool[0]); return; }
    // v1.0.53 — a set of rows made for counts: the design comes from the
    // count on Save, so a born design is not expected and nothing is wrong.
    const counts = pool.map(r => (r.fieldData || {})[D.itemCount]).filter(v => v !== null && v !== undefined && v !== '');
    if (pool.length > 1 && counts.length === pool.length && new Set(counts.map(Number)).size === pool.length) return;
    const names = pool.map(r => '"' + (String((r.fieldData || {}).name || '').trim() || r.id) + '"').join(', ');
    run.warn(pool.length
      ? 'More than one DESIGNS row fits block type ' + label + ' (' + names + '); new ' + label + ' slots get no design. Set types.' + label + '.defaultDesign in the title\'s design-json.'
      : 'No live DESIGNS row with a web template fits block type ' + label + ' for this title; new ' + label + ' slots get no design.');
  });
  return addTypes;
}

// v1.0.77 — the one design a block of this type may take for this title,
// by Add's own rule (withDesigns above): the title's design-json override,
// then the single live row with a web template that passes 206's guard.
// null when there is none, or more than one (designs made for counts
// included: their design comes from the count).
function soleDesignOf(designs, tdj, taId, label, code) {
  if (!designs || !label) return null;
  const D = JOIN.design;
  const ov = tdj && tdj.types && tdj.types[label] && tdj.types[label].defaultDesign;
  if (ov) {
    const row = byId(designs, String(ov));
    if (row && !row.isArchived && !row.isDraft) return row;
  }
  const needle = 'email-' + String(code || label).toLowerCase() + '-';
  const ok = designs.filter(r => {
    const fd = r.fieldData || {};
    if (r.isArchived || r.isDraft) return false;
    if (!String(fd[D.templateWeb] || '').trim()) return false;
    return String(fd[D.template] || '').toLowerCase().indexOf(needle) !== -1;
  });
  const mine = ok.filter(r => refIds((r.fieldData || {})[D.titles]).indexOf(taId) !== -1);
  const glob = ok.filter(r => !refIds((r.fieldData || {})[D.titles]).length);
  const pool = mine.length ? mine : glob;
  return pool.length === 1 ? pool[0] : null;
}
// v1.0.77 — a design id passes 206's guard for this label.
function designFitsTpl(designs, id, code) {
  if (!id) return false;
  const row = byId(designs || [], id);
  if (!row) return false;
  return String((row.fieldData || {})[JOIN.design.template] || '').toLowerCase().indexOf('email-' + String(code).toLowerCase() + '-') !== -1;
}
// v1.0.77 — the article types Layout may give an article block, keyed by
// upper case, answering the label as IX_CONFIG writes it.
function articleTypeMap(cfg) {
  const out = {};
  const raw = cfg && cfg.layout && Array.isArray(cfg.layout.articleTypes) ? cfg.layout.articleTypes : [];
  raw.map(x => String(x || '').trim()).filter(Boolean).forEach(l => { out[l.toUpperCase()] = l; });
  return out;
}

// v1.0.12 — IX_CONFIG turned around, for the IPP's writes. A key that
// two option ids share is named and left out; nothing is guessed.
function writeIdsOf(run, assetTypes, blockTypes) {
  const flip = (map, label) => {
    const out = {}, twice = new Set();
    Object.keys(map || {}).forEach(id => {
      const k = map[id];
      if (!k) return;
      if (out[k] !== undefined) twice.add(k);
      out[k] = id;
    });
    twice.forEach(k => {
      run.warn('IX_CONFIG.' + label + ' gives "' + k + '" to more than one option id; the IPP cannot write it.');
      delete out[k];
    });
    return out;
  };
  return { assetType: flip(assetTypes, 'assetTypes'), blockType: flip(blockTypes, 'blockTypes') };
}

// v1.0.9 — the config agrees with Webflow's option lists, or says where not.
function configChecks(run, blockOpts, assetTypes, blockTypes, accepts) {
  const atOpts = blockOpts[JOIN.block.assetType];
  if (!atOpts) run.warn('NL-BLOCKS has no Option field "' + JOIN.block.assetType + '".');
  else Object.keys(atOpts).forEach(id => {
    if (!assetTypes[id]) run.warn('asset-type option "' + atOpts[id] + '" (' + id + ') is not in IX_CONFIG.assetTypes.');
  });
  Object.values(assetTypes).forEach(k => {
    if (accepts[k] === undefined) run.warn('IX_CONFIG.slotAccepts has no entry for "' + k + '".');
  });
  const btOpts = blockOpts[JOIN.block.type] || {};
  Object.keys(btOpts).forEach(id => {
    const label = blockTypes[id];
    if (!label) run.warn('block-type option "' + btOpts[id] + '" (' + id + ') is not in IX_CONFIG.blockTypes.');
    else if (String(label).toUpperCase() !== String(btOpts[id]).split(/[\s·]/)[0].toUpperCase())
      run.warn('IX_CONFIG.blockTypes says "' + label + '" for ' + id + ', but Webflow calls it "' + btOpts[id] + '".');
  });
}

function optName(maps, slug, id) {
  if (id == null || id === '') return '';
  const m = maps[slug];
  return m ? (m[id] || '') : String(id);   // not an Option field: the stored text
}
function keyOf(name) {
  return String(name || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function num(v) { const n = Number(v); return isNaN(n) ? 0 : n; }

// ── The Compile pre-check facts (v1.0.33) ───────────────────
// Mirrors Scenario 206 v1.44's three tests. See the header.
function firstWord(name) { return String(name || '').trim().split(/[\s\u00b7]/)[0] || ''; }

function compileContext(run, cfg, blockOpts, designs, designSchema, lists) {
  const D = JOIN.design;
  const C = cfg.compile && typeof cfg.compile === 'object' ? cfg.compile : null;
  const arr = v => Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : [];
  const heavy = C ? arr(C.heavy) : [], light = C ? arr(C.light) : [], notInEmail = C ? arr(C.notInEmail) : [];
  const codes = (C && C.codes && typeof C.codes === 'object') ? C.codes : {};
  const up = x => String(x).toUpperCase();
  const configured = !!C && (heavy.length + light.length) > 0;
  if (!configured) run.warn('IX_CONFIG.compile is not set (heavy and light lanes), so slots answer compile null.');
  const btNames = Object.values(blockOpts[JOIN.block.type] || {}).map(n => up(firstWord(n)));
  if (configured) heavy.concat(light, notInEmail).forEach(l => {
    if (!btNames.includes(up(l))) run.warn('IX_CONFIG.compile names "' + l + '", which is no NL-BLOCKS block-type option.');
  });
  const dOpts = optionMaps(designSchema);
  const hasDType = !!(designSchema && ((designSchema.fields || []).some(f => f.slug === D.type)));
  if (designs && designSchema && !hasDType) run.warn('DESIGNS has no field "' + D.type + '"; designs answer no label.');
  // v1.0.53 — the item count a design is made for
  const hasDCount = !!(designSchema && ((designSchema.fields || []).some(f => f.slug === D.itemCount)));
  if (designs && designSchema && !hasDCount) run.warn('DESIGNS has no field "' + D.itemCount + '"; no design is made for a count, so list blocks cannot take a design from their count.');
  const countOf = v => { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isInteger(n) && n > 0 ? n : null; };
  // v1.0.58 — the colour a design paints its group with (DESIGNS swatch, a Color field)
  const hasDSwatch = !!(designSchema && ((designSchema.fields || []).some(f => f.slug === D.swatch)));
  if (designs && designSchema && !hasDSwatch) run.warn('DESIGNS has no field "' + D.swatch + '"; every design answers swatch null, so groups keep the page\'s default tint.');
  const swatchOf = (v, name) => {
    const t = String(v == null ? '' : v).trim().toLowerCase();
    if (!t) return null;
    if (/^#[0-9a-f]{6}$/.test(t) || /^#[0-9a-f]{3}$/.test(t) || /^#[0-9a-f]{8}$/.test(t)) return t;
    run.warn('DESIGNS "' + name + '" swatch "' + t + '" is not a hex colour; answered as null.');
    return null;
  };
  const designsBy = index(designs || []);
  const codeOf = label => String(codes[label] != null ? codes[label] : label).toLowerCase();
  const designInfo = id => {
    if (!id) return null;
    const d = designsBy.get(id);
    if (!d) return { id, missing: true };
    const f = d.fieldData || {};
    return { id, name: String(f.name || ''), label: hasDType ? (firstWord(optName(dOpts, D.type, f[D.type])) || null) : null,
             template: String(f[D.template] || '') || null, templateWeb: String(f[D.templateWeb] || '') || null,
             itemCount: hasDCount ? countOf(f[D.itemCount]) : null,   // v1.0.53
             swatch: hasDSwatch ? swatchOf(f[D.swatch], String(f.name || id)) : null,   // v1.0.58
             live: !d.isDraft && !d.isArchived, missing: false };
  };
  const designAudit = [];
  if (hasDType) (designs || []).forEach(d => {
    if (d.isArchived) return;
    const info = designInfo(d.id);
    if (!info.label || !info.template) return;
    if (!info.template.toLowerCase().includes('email-' + codeOf(info.label) + '-'))
      designAudit.push({ id: d.id, name: info.name, label: info.label, template: info.template });
  });
  return {
    configured, heavy, light, notInEmail, codeOf, designInfo, lists, blockOpts,
    laneOf(label) {
      const L = up(label);
      if (notInEmail.some(x => up(x) === L)) return 'not-email';
      if (heavy.some(x => up(x) === L)) return 'heavy';
      if (light.some(x => up(x) === L)) return 'light';
      return null;
    },
    summary() { return { configured, heavy, light, notInEmail, designAudit }; },
  };
}

// v1.0.46 — the first n words of a text, for review lines on Layout
function firstWords(v, n) {
  const w = noComments(v).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (!w.length) return null;
  return w.length > n ? w.slice(0, n).join(' ') + '\u2026' : w.join(' ');
}
function itemsOf(CX, assetType, ids) {
  const { events, reItems, adsBy } = CX.lists;
  return (ids || []).map(id => {
    const it = assetType === 'event' ? events.get(id) : assetType === 're' ? reItems.get(id) : adsBy.get(id);
    if (!it) return { id, missing: true };
    const f = it.fieldData || {};
    const o = { id, name: String(f.name || '') };
    if (assetType === 'event') { o.start = f[JOIN.event.start] || null; o.photo = !!evPhotoOf(f);   // v1.0.202 evPhotoOf
      o.thumb = ucSized(evPhotoOf(f), ASM.uc.card) || null;   // thumb v1.0.45; v1.0.192 sized; v1.0.202 evPhotoOf
      const tz = CX.tz || ASM.tzDefault, st = f[JOIN.event.start];                                            // v1.0.46
      o.when = fmtDate(st, 'ddd, MMM D, YYYY', tz) || null;
      o.time = fmtDate(st, 'h:mm A', tz) || null;
      o.endTime = String(f['dt-end-time'] || '').trim() || null;
      const venue = String(f['event-location'] || '').trim() +
        (String(f['venue-room'] || '').trim() ? ', ' + String(f['venue-room']).trim() : '') +
        (String(f['event-city'] || '').trim() ? ' \u00b7 ' + String(f['event-city']).trim() : '') +
        (String(f['event-state'] || '').trim() ? ', ' + String(f['event-state']).trim() : '');
      o.venue = venue.replace(/^[,\s\u00b7]+/, '') || null;
      o.teaser = firstWords(f['event-description'], 24);
      o.hasLink = !!String(f['event-link'] || '').trim(); }
    if (assetType === 're') { o.photo = !!rePhotoOf(f); o.mediaId = refId(f[JOIN.reMedia]) || null;   // mediaId v1.0.34
      o.thumb = ucSized(rePhotoOf(f), ASM.uc.card) || null;                                                       // thumb v1.0.45; v1.0.192 sized
      o.priceHidden = f['hide-price'] === true;                                                                   // v1.0.46
      o.price = (!o.priceHidden && num0(f['property-price']) > 0) ? '$' + fmtNumber0(f['property-price']) : null;
      o.beds = String(f.bedrooms == null ? '' : f.bedrooms).trim() || null;
      o.baths = String(f.bathrooms == null ? '' : f.bathrooms).trim() || null;
      o.sqft = String(f['sq-ft'] == null ? '' : f['sq-ft']).trim() || null;
      o.agent = CX.custName ? CX.custName(f[JOIN.re.agent]) : null;
      o.brokerage = String(f.brokerage || '').trim() || null;
      o.teaser = firstWords(f['property-description'], 24);
      o.hasLink = !!String(f['listing-link'] || '').trim(); }
    if (assetType === 'text-ad') { o.title = plainOf(String(f['short-title'] || ''), 0) || null;                   // v1.0.160
      o.text = plainOf(String(f['short-text'] || ''), 0) || null;
      o.business = (CX.custName ? CX.custName(refId(Array.isArray(f[JOIN.ad.customer]) ? f[JOIN.ad.customer][0] : f[JOIN.ad.customer])) : null) || String(f['customer-name'] || '').trim() || null;
      o.hasLink = !!String(f[JOIN.ad.redirectLink] || '').trim(); }
    return o;
  });
}

function compileFactsOf(CX, slot, fd, btRaw, list, dj, eff) {
  const stored = btRaw ? firstWord(optName(CX.blockOpts, JOIN.block.type, btRaw)) : '';
  slot.blockLabel = stored || null;
  slot.designInfo = CX.designInfo(slot.design);
  // v1.0.77 — judged on the filled-in type and design; stored values stay as read.
  const label = eff && eff.btRaw ? (firstWord(optName(CX.blockOpts, JOIN.block.type, eff.btRaw)) || stored) : stored;
  const diEff = eff && eff.design !== slot.design ? CX.designInfo(eff.design) : slot.designInfo;
  const dl = slot.designInfo && !slot.designInfo.missing ? slot.designInfo.label : null;
  slot.designFits = (label && dl) ? (label.toUpperCase() === dl.toUpperCase()) : null;
  if (list) slot.items = itemsOf(CX, slot.assetType, list.ids);
  // 206 reads a block's events, listings and ads by its type, whatever its
  // asset type says; so does the content test below.
  const U0 = label.toUpperCase();
  const typed = U0 === 'EV' ? itemsOf(CX, 'event', eventIdsFor(fd, dj))
              : U0 === 'RE' ? itemsOf(CX, 're', reIdsFor(fd, dj))
              : U0 === 'TXA' ? itemsOf(CX, 'text-ad', idList(dj && dj.txaAds)) : null;

  if (!CX.configured) { slot.compile = null; return; }
  const out = (state, lane, why) => { slot.compile = { state, lane, why: why || null }; };
  if (!label) return out('left-out', null, 'It has no block type.');
  const lane = CX.laneOf(label);
  if (lane === 'not-email') return out('not-email', null, null);
  if (!lane) return out('left-out', null, 'Compile does not take ' + label + ' blocks.');
  const di = diEff;                                                    // v1.0.77
  if (!di) return out('left-out', lane, 'It has no design.');
  if (di.missing) return out('left-out', lane, 'Its design is not in DESIGNS.');
  const code = CX.codeOf(label);
  if (!di.template || !di.template.toLowerCase().includes('email-' + code + '-'))
    return out('left-out', lane, 'Its design (' + (di.name || di.id) + ') is not a design for ' + label + ' blocks.');
  if (lane === 'heavy') {
    const found = (typed || []).filter(x => !x.missing).length;
    const U = label.toUpperCase();
    if (U === 'EV' && !found) return out('left-out', lane, 'No events are selected.');
    if (U === 'TXA' && !found) return out('left-out', lane, 'No ads are selected.');
    if (U === 'RE' && !found) return out('left-out', lane, 'No listings are selected.');
    if (U !== 'EV' && U !== 'TXA' && U !== 'RE' && !(slot.asset && !slot.asset.missing))
      return out('left-out', lane, 'No article is selected.');
  }
  return out('compiles', lane, null);
}

// ── The pre-compile check (v1.0.8) ──────────────────────────

async function checkRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!allowed.length) return out({ ok: false, error: 'IX_CONFIG.allowedOrigins is not set, so /issue-check answers no one.' }, 403);
  if (!ok) return out({ ok: false, error: 'This origin may not call /issue-check.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = REQUIRED_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);

  const nlId = (url.searchParams.get('contextNlId') || '').trim();
  const parentId = (url.searchParams.get('parentId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'Missing or malformed contextNlId.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(parentId)) return out({ ok: false, error: 'Missing or malformed parentId.' }, 400);

  // Same Run, same cache, same ids as 206's first step: no fresh=1.
  const run = new Run(env, ctx, cfg, false);
  let built;
  try {
    built = await buildIssue(run, nlId, parentId);
  } catch (e) {
    const status = (e && e.status) || 502;
    const message = (e && e.message) || String(e);
    // 4xx is data 206 would stop on; 5xx is Webflow or this Worker failing.
    if (status >= 400 && status < 500) {
      const nl = await run.getItem('newsletter', C.newsletter, nlId).catch(() => null);
      return out({ ok: true, wouldStop: { status, message }, lastCompile: lastCompileOf(nl, cfg),
                   unpublished: null, unpublishedError: 'Not checked: the data stops first.',
                   unapproved: null,
                   notes: run.warnings, meta: run.meta(null) }, 200);
    }
    return out({ ok: false, error: message, meta: run.meta(null) }, status);
  }

  const kinds = Array.isArray(cfg.checkPublished) ? cfg.checkPublished.filter(k => CHECK_KINDS[k]) : null;
  let unpublished = null, unpublishedError = null;
  if (!kinds || !kinds.length) {
    unpublishedError = 'IX_CONFIG.checkPublished is not set, so unpublished edits were not checked.';
  } else {
    unpublished = unpublishedIn(built.blocks, kinds);
  }
  return out({ ok: true, wouldStop: null, lastCompile: lastCompileOf(built.context.newsletter, cfg),
               unpublished, unpublishedError, unapproved: unapprovedIn(built.blocks, cfg),
               notes: run.warnings,
               meta: run.meta(built.blocks.length) }, 200);
}

function lastCompileOf(newsletter, cfg) {
  const raw = newsletter && newsletter.fieldData ? newsletter.fieldData['email-size-kb'] : null;
  const sizeKb = (raw === null || raw === undefined || raw === '') ? null : Number(raw);
  const limit = Number(cfg.emailLimitBytes) > 0 ? Number(cfg.emailLimitBytes) : null;
  const limitKb = limit ? Math.round(limit / 102.4) / 10 : null;
  return {
    at: (newsletter && newsletter.lastPublished) || null,                  // v1.0.34
    sizeKb: (sizeKb === null || isNaN(sizeKb)) ? null : sizeKb,
    limitKb,
    over: (limitKb && sizeKb !== null && !isNaN(sizeKb)) ? sizeKb > limitKb : null,
  };
}

// v1.0.26 — blocks still holding a cloned ad nobody has approved.
function unapprovedIn(blocks, cfg) {
  const cc = cloneCfg(cfg);
  return blocks
    .filter(b => b.ad && pendingOf((b.fieldData || {})[cc.ackField], cc).includes('ad'))   // tokens v1.0.132
    .map(b => ({ position: (b.fieldData || {}).position, id: b.ad.id,
                 name: String((b.ad.fieldData || {}).name || b.ad.id) }))
    .sort((a, b) => (Number(a.position) || 0) - (Number(b.position) || 0));
}

// A record's publish state, from Webflow's own item fields.
function publishState(item) {
  if (item.isArchived) return 'archived';
  if (item.isDraft || !item.lastPublished) return 'draft';
  const u = Date.parse(item.lastUpdated || ''), p = Date.parse(item.lastPublished || '');
  if (!isNaN(u) && !isNaN(p) && u - p > 1000) return 'edited';
  return null;
}

function unpublishedIn(blocks, kinds) {
  const byId = new Map();
  blocks.forEach(b => {
    const pos = (b.fieldData || {}).position;
    kinds.forEach(k => {
      CHECK_KINDS[k].from(b).filter(Boolean).forEach(item => {
        const state = publishState(item);
        if (!state) return;
        let row = byId.get(item.id);
        if (!row) {
          row = { kind: CHECK_KINDS[k].label, name: String((item.fieldData || {}).name || item.id),
                  id: item.id, state, positions: [] };
          byId.set(item.id, row);
        }
        if (pos !== undefined && pos !== null && !row.positions.includes(pos)) row.positions.push(pos);
      });
    });
  });
  const order = { draft: 0, archived: 1, edited: 2 };
  return [...byId.values()].sort((a, b) => order[a.state] - order[b.state] || a.kind.localeCompare(b.kind));
}

// ── The splash (v1.0.4) ─────────────────────────────────────

const SPLASH_COLLECTIONS = ['newsletter', 'titles', 'titlesSite', 'publishers', 'ads'];
const LEGACY_SPLASH_COLLECTIONS = ['titles', 'titlesSite'];   // v1.0.6

// v1.0.94 — GET /archives. See the v1.0.94 header.
const ARCHIVE_PATHS = { newsletter: '/nl/', article: '/articles-blog-posts/', franchise: '/product-library/', title: '/titles/' };   // HC-P-AR1-1, franchise HC-P-AR2-1, title v1.0.150 HC-P-CBS9e-4
// v1.0.107 · /directory. Candidate CUSTOMERS slugs, first one present wins. HC-P-CB-21.
const DIR_FIELDS = {
  category: ['section', 'business-category'],
  parentName: ['parent-category-name'],
  tagline: ['tagline'],                                                        // confirmed 28 Oct
  phone: ['business-phone'],                                                   // confirmed 28 Oct
  email: ['business-email'],                                                   // confirmed 28 Oct
  website: ['contact-website'],                                                // confirmed 28 Oct by Jeff's curl (/directory?fields=1)
  place: ['city-st-zip', 'neighborhood'],                                      // confirmed 28 Oct: "City, ST Zip", else Neighborhood
  address: ['address'],                                                        // confirmed 28 Oct (address-2 is not shown)
  logo: ['logo-link'],                                                         // confirmed 28 Oct
  initials: ['logo-initials'],                                                // confirmed 28 Oct
  facebook: ['facebook', 'facebook-link', 'facebook-url'],
  instagram: ['instagram', 'instagram-link', 'instagram-url'],
  x: ['x', 'twitter', 'x-twitter', 'x-link', 'twitter-link'],
  linkedin: ['linkedin', 'linkedin-link', 'linkedin-url'],
  youtube: ['youtube', 'youtube-link', 'youtube-url'],
  pinterest: ['pinterest', 'pinterest-link'],
  houzz: ['houzz', 'houzz-link'],
  hide: ['hide-from-directory', 'hide-from-the-directory', 'directory-hide'],
  expert: ['expert-contributor'],
  titles: ['associated-titles'],
};
const DIR_SERVICES = ['txa-services-1', 'txa-services-2', 'txa-services-3', 'txa-services-4', 'txa-services-5', 'txa-services-6'];
const DIR_DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=';   // HC-P-CB-21
async function directoryRoute(env, ctx, url) {
  const out = (obj, status, maxAge) => new Response(JSON.stringify(obj), {
    status, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8',
                       'Cache-Control': maxAge ? 'public, max-age=' + maxAge : 'no-store' } });
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const C = cfg.collections || {};
  const missing = ['titles', 'titlesSite', 'customers'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const key = (url.searchParams.get('title') || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return out({ ok: false, error: 'Missing or malformed title (the TITLES slug).' }, 400);
  const withFields = url.searchParams.get('fields') === '1';
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = await run.cached('directory:' + key, () => buildDirectory(run, key), 'directory');
    const body = Object.assign({}, value, { version: VERSION });
    if (!withFields) delete body.fields;
    return out(body, 200, run.ttl);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}
async function buildDirectory(run, key) {
  const C = run.cfg.collections;
  const warnings = [];
  const { tItem, ta } = await findSiteTitle(run, key);
  if (!ta) throw httpErr(409, 'TITLES "' + (fdOf(tItem).name || key) + '" has no TITLES-ADMIN reference.');
  const keep = run.live; run.live = false;
  let custs, schema;
  try { [custs, schema] = await Promise.all([run.listAll(C.customers), run.cachedSchema('CUSTOMERS', C.customers)]); }
  finally { run.live = keep; }
  const fields = ((schema && schema.fields) || []);
  const has = new Set(fields.map(f => f.slug));
  const fieldMap = {};
  Object.keys(DIR_FIELDS).forEach(k => { fieldMap[k] = DIR_FIELDS[k].find(sl => has.has(sl)) || null; });
  ['category', 'titles'].forEach(k => { if (!fieldMap[k]) warnings.push('CUSTOMERS has none of ' + DIR_FIELDS[k].join(', ') + '; the directory cannot be built without it.'); });
  ['tagline', 'phone', 'website', 'place', 'logo'].forEach(k => { if (!fieldMap[k]) warnings.push('CUSTOMERS has none of ' + DIR_FIELDS[k].join(', ') + ' (' + k + ').'); });
  const services = DIR_SERVICES.filter(sl => has.has(sl));
  // Business Categories, found from the CUSTOMERS category reference.
  const catField = fields.find(f => f.slug === fieldMap.category);
  const catColl = catField && catField.validations && catField.validations.collectionId;
  let catBy = new Map(), catParentSlug = null;
  if (/^[0-9a-f]{24}$/.test(catColl || '')) {
    const keepC = run.live; run.live = false;
    let cats = [], cSchema = null;
    try { [cats, cSchema] = await Promise.all([run.listAll(catColl), run.cachedSchema('BUSINESS CATEGORIES', catColl)]); }
    finally { run.live = keepC; }
    catBy = index(cats);
    const pf = ((cSchema && cSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && !/multi/i.test(String(f.type || '')) &&
      f.validations && f.validations.collectionId === catColl);
    catParentSlug = pf ? pf.slug : null;
  } else if (catField) warnings.push('CUSTOMERS ' + catField.slug + ' is not a Reference field.');
  const tx = v => String(v == null ? '' : v).trim();
  const link = v => { const u = tx(v && typeof v === 'object' ? v.url : v); return /^https?:\/\//i.test(u) ? u : (u && /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u) ? 'https://' + u : ''); };
  const get = (fd, k) => fieldMap[k] ? fd[fieldMap[k]] : undefined;
  const listings = [];
  let hidden = 0, noCat = 0;
  custs.forEach(c => {
    if (c.isArchived || c.isDraft) return;
    const fd = fdOf(c);
    if (!refIds(get(fd, 'titles')).includes(ta.id)) return;
    if (get(fd, 'hide') === true) { hidden++; return; }
    const catId = refId(Array.isArray(get(fd, 'category')) ? get(fd, 'category')[0] : get(fd, 'category'));
    const cat = catId ? catBy.get(catId) : null;
    if (!cat) { noCat++; return; }
    const cfd = fdOf(cat);
    const parent = catParentSlug ? catBy.get(refId(cfd[catParentSlug])) : null;
    const name = tx(fd.name);
    let category = tx(get(fd, 'parentName')) || (parent ? tx(fdOf(parent).name) : '');
    let subcategory = tx(cfd.name);
    if (!category) { category = subcategory; subcategory = ''; }
    const address = tx(get(fd, 'address')), place = tx(get(fd, 'place'));
    const where = [name, address || place].filter(Boolean).join(', ');
    const logo = get(fd, 'logo');
    listings.push({
      id: c.id, slug: tx(fd.slug), name, category, subcategory,
      tagline: tx(get(fd, 'tagline')), phone: tx(get(fd, 'phone')), email: tx(get(fd, 'email')),
      website: link(get(fd, 'website')), place: place || address, address,
      directions: (address || place) ? DIR_DIRECTIONS + encodeURIComponent(where) : '',
      logo: ucSized(link(logo), ASM.uc.logo), initials: tx(get(fd, 'initials')) || name.split(/\s+/).filter(w => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join(''),
      socials: ['facebook', 'instagram', 'x', 'linkedin', 'youtube', 'pinterest', 'houzz'].reduce((o, k) => { const u = link(get(fd, k)); if (u) o[k] = u; return o; }, {}),
      services: services.map(sl => tx(fd[sl])).filter(Boolean),
      expert: get(fd, 'expert') === true,
    });
  });
  listings.sort((a, b) => a.name.localeCompare(b.name));
  const catMap = new Map();
  listings.forEach(l => {
    const c = catMap.get(l.category) || { name: l.category, count: 0, subs: new Map() };
    c.count++;
    if (l.subcategory) c.subs.set(l.subcategory, (c.subs.get(l.subcategory) || 0) + 1);
    catMap.set(l.category, c);
  });
  const categories = Array.from(catMap.values()).sort((a, b) => a.name.localeCompare(b.name))
    .map(c => ({ name: c.name, count: c.count, subs: Array.from(c.subs.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(e => ({ name: e[0], count: e[1] })) }));
  if (hidden) warnings.push(hidden + ' customer(s) are switched to Hide from Directory and are left out.');
  if (noCat) warnings.push(noCat + ' customer(s) on this title have no Business Category and are left out.');
  return { ok: true, title: { name: tx(fdOf(tItem).name), slug: tx(fdOf(tItem).slug) }, count: listings.length,
           categories, listings, fieldMap, warnings,
           fields: fields.map(f => ({ slug: f.slug, type: f.type, name: f.displayName })) };
}

const ARTICLE_MORE_MAX = 3;                                                       // HC-P-AR2-2
const ARTICLE_MISSED_FROM = 28;                                                   // HC-P-CBS9d-1: the window, 4 to 6 weeks back (Jeff, 4 Nov)
const ARTICLE_MISSED_TO = 42;
const ARTICLE_MISSED_DAYS = 122;                                                  // HC-P-CBS9d-1: about four months (Jeff, 4 Nov)
const ARTICLE_MISSED_POOL = 12;                                                   // HC-P-CBS9d-2: the page picks three from these
const ARCHIVE_CARD_MAX = 6;                                                       // HC-P-AR1-2
async function archivesRoute(env, ctx, url) {
  const out = (obj, status, maxAge) => new Response(JSON.stringify(obj), {
    status, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8',
                       'Cache-Control': maxAge ? 'public, max-age=' + maxAge : 'no-store' } });
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const C = cfg.collections || {};
  const need = ['newsletter', 'titles', 'titlesSite', 'plan', 'blocks', 'articles'];
  const missing = need.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const key = (url.searchParams.get('title') || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return out({ ok: false, error: 'Missing or malformed title (the TITLES slug).' }, 400);
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = await run.cached('archives:' + key, () => buildArchives(run, key), 'archives');
    return out(Object.assign({}, value, { version: VERSION }), 200, run.ttl);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}

async function buildArchives(run, key) {
  const C = run.cfg.collections, P = JOIN.planBoard, F = JOIN.pageFrame, B = JOIN.block;
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const staged = async collId => { const keep = run.live; run.live = false;
    try { return await run.listAll(collId); } finally { run.live = keep; } };
  const [site, admins] = await Promise.all([staged(C.titlesSite), staged(C.titles)]);   // v1.0.96
  const adminBy = index(admins);
  const hits = site.filter(t => { const fd = fdOf(t), ta = adminBy.get(refId(fd[JOIN.titleSite.titleAdmin]));
    return t.id === key || String(fd.slug || '').toLowerCase() === key || keyOf(fd.name) === key ||
      (ta && String(fdOf(ta).slug || '').toLowerCase() === key); });
  if (!hits.length) throw httpErr(404, 'No TITLES item matches "' + key + '" by slug, by name, or by its TITLES-ADMIN slug.');
  if (hits.length > 1) throw httpErr(409, 'More than one TITLES item matches "' + key + '": ' + hits.map(h => fdOf(h).name).join(', ') + '.');
  const tItem = hits[0];
  const dStyle = await dateStylePrefix(run, tItem);   // v1.0.117
  const taId = refId(fdOf(tItem)[JOIN.titleSite.titleAdmin]);
  const curId = refId(fdOf(tItem)[JOIN.titleSite.current]);   // v1.0.97
  if (!taId) throw httpErr(422, 'TITLES "' + (fdOf(tItem).name || key) + '" has no ' + JOIN.titleSite.titleAdmin + ' reference.');

  const hasSections = /^[0-9a-f]{24}$/.test(C.sections || '');
  const hasFr = /^[0-9a-f]{24}$/.test(C.franchises || '');
  const hasCust = /^[0-9a-f]{24}$/.test(C.customers || '');   // v1.0.161
  const [nlsLive, plans, blocks, arts, sections, frRows, artSchema, custRows] = await Promise.all([
    run.listAll(C.newsletter), staged(C.plan), staged(C.blocks), run.listAll(C.articles),
    hasSections ? staged(C.sections) : [], hasFr ? staged(C.franchises) : [],
    hasFr ? run.wf('/collections/' + C.articles) : null,
    hasCust ? staged(C.customers) : []]);   // v1.0.161
  const custBy = index(custRows || []);   // v1.0.161

  // Franchise label for an article.
  const secBy = index(sections), frBy = index(frRows);
  const frField = ((artSchema && artSchema.fields) || []).find(f =>
    /reference/i.test(String(f.type || '')) && f.validations && f.validations.collectionId === C.franchises);
  const franchiseOf = fd => {
    const s = secBy.get(refId(fd[JOIN.article.section]));
    const sn = s ? String(fdOf(s).name || '').trim() : '';
    if (sn) return sn;
    const p = frField ? frBy.get(refId(fd[frField.slug])) : null;
    return p ? String(fdOf(p).name || '').trim() : '';
  };
  // v1.0.146 · the section labels that have a franchise page; v1.0.162: from titleSectionPages (shared with /site).
  const sectionPages = new Map();
  (await titleSectionPages(run, taId)).forEach(sp => sectionPages.set(sp.name, sp.href));
  const MR = await mediaRecipeMap(run);   // v1.0.167
  const imgOf = fd => cardImage(MR, fd);   // v1.0.167 the Wide frame (v1.0.123: whole photo)
  const imgField = v => String((v && typeof v === 'object' ? v.url : v) || '').trim();

  // This title's published newsletters.
  const planBy = index(plans);
  const nls = nlsLive.filter(n => !n.isArchived && refId(fdOf(n)[JOIN.newsletter.title]) === taId).map(n => {
    const fd = fdOf(n), plan = planBy.get(refId(fd[JOIN.newsletter.plan])), pfd = fdOf(plan);
    const date = fd[JOIN.publish.issueDate] || '';
    return { id: n.id, fd, plan: plan ? plan.id : null, slug: String(fd.slug || ''),
             name: String(fd.name || ''), sortName: String((plan && pfd.name) || fd.name || ''),
             no: String(fd['issue-no'] == null ? '' : fd['issue-no']).trim(),   // v1.0.99: NEWSLETTER issue-no only
             t: new Date(date || 0).getTime() || 0, own: styleDate(date, dStyle, true),   // v1.0.117: the title's date style, short month
             };
  });
  const nlBy = new Map(nls.map(n => [n.id, n]));
  // v1.0.97 — readers have had it: the day (108's rule) is on or before today.
  const dayOf = t => new Date(t + 5 * 3600 * 1000).toISOString().slice(0, 10);   // HC-P-PF2-5
  const today = dayOf(Date.now() - 5 * 3600 * 1000);
  const passed = n => !!(n && n.t && dayOf(n.t) <= today);
  const nlUrl = n => n.slug ? paths.newsletter + n.slug : '';

  // Published articles, by id.
  const artBy = new Map();
  arts.forEach(a => { if (a.isArchived || a.isDraft) return; const fd = fdOf(a);
    artBy.set(a.id, { fd, name: String(fd.name || '').trim(), slug: String(fd.slug || ''), franchise: franchiseOf(fd), image: imgOf(fd) }); });
  const artLink = a => ({ name: a.name, url: a.slug ? paths.article + a.slug : '', franchise: a.franchise });

  // Articles of each plan, in block (list) order.
  const artsOfPlan = new Map();
  blocks.forEach(b => { const bf = fdOf(b), pid = refId(bf[B.plan]); if (!pid) return;
    refIds(bf[B.article]).forEach(aid => { if (!artsOfPlan.has(pid)) artsOfPlan.set(pid, []);
      const l = artsOfPlan.get(pid); if (!l.includes(aid)) l.push(aid); }); });

  // One card per issue: edition A.
  const groups = new Map();
  nls.forEach(n => { const k = n.no ? 'no|' + n.no : 'nl|' + n.id;
    if (!groups.has(k)) groups.set(k, []); groups.get(k).push(n); });
  // v1.0.98 — one current issue: TITLES current-newsletter, else the newest switched-on edition.
  let curKey = null;
  groups.forEach((list, k) => { if (curId && list.some(n => n.id === curId)) curKey = k; });
  if (!curKey) { let best = null;
    groups.forEach((list, k) => list.forEach(n => { if (n.fd[F.current] === true && (!best || n.t > best.t)) { best = n; curKey = k; } })); }
  const curIds = new Set(curKey ? groups.get(curKey).map(n => n.id) : []);   // v1.0.100
  // v1.0.98 — articles that point at an edition or plan, for issues with no NL-BLOCKS rows.
  const artsByNl = new Map(), artsByPlanRef = new Map();
  const push = (m, k, id) => { if (!k) return; if (!m.has(k)) m.set(k, []); const l = m.get(k); if (!l.includes(id)) l.push(id); };
  artBy.forEach((a, id) => { push(artsByNl, refId(a.fd[F.articleNl]), id); push(artsByNl, refId(a.fd[F.latest]), id);
    push(artsByPlanRef, refId(a.fd[B.plan]), id); });
  const issues = [];
  groups.forEach((list, gk) => {
    list.sort((a, b) => a.sortName.localeCompare(b.sortName));
    const A = list[0];
    if (A.fd[F.exclude] === true) return;
    if (!passed(A) || gk === curKey) return;   // v1.0.97, one current issue v1.0.98
    let ids = (A.plan && artsOfPlan.get(A.plan)) || [];
    if (!ids.length) list.forEach(n => { if (n.plan && artsOfPlan.has(n.plan)) ids = ids.length ? ids : artsOfPlan.get(n.plan); });
    if (!ids.length) {   // v1.0.98 legacy issue
      const got = [];
      list.forEach(n => { (artsByNl.get(n.id) || []).concat(n.plan ? (artsByPlanRef.get(n.plan) || []) : [])
        .forEach(id => { if (!got.includes(id)) got.push(id); }); });
      ids = got.filter(id => !artBy.get(id).franchise).concat(got.filter(id => artBy.get(id).franchise));
    }
    const items = ids.map(id => artBy.get(id)).filter(a => a && a.name);
    const shown = items.slice(0, ARCHIVE_CARD_MAX).map(artLink);
    const lead = items[0];
    issues.push({
      no: A.no, t: A.t, url: nlUrl(A),
      date: (function () { const sp = String(A.fd[F.span] || '').trim(); return sp && /[\u2013-]/.test(sp) ? sp : A.own; })(),   // v1.0.119: a one-day run takes the styled date
      image: (function () {   // v1.0.167: a stored archive image that already carries a cut is used as given; else the lead's Wide
        const st = imgField(A.fd[JOIN.publish.archiveImage]);
        if (st && /\/-\/(crop|scale_crop)\//.test(st)) return st;
        if (lead && lead.image) return lead.image;
        return ucSized(st || imgField(A.fd[JOIN.publish.ogImage]) || '', ASM.uc.card);
      })(),
      lead: shown[0] || null, more: shown.slice(1),
    });
  });
  issues.sort((a, b) => (b.t - a.t) || String(b.no).localeCompare(String(a.no), undefined, { numeric: true }));
  issues.forEach(i => { delete i.t; });

  // Article library.
  const articles = [];
  artBy.forEach(a => {
    const n = nlBy.get(refId(a.fd[F.latest]) || refId(a.fd[F.articleNl]));   // v1.0.97 fallback
    if (!n || !a.name || !passed(n)) return;
    if (curIds.has(n.id)) return;   // v1.0.100: the current issue's articles are left out (ruled 27 Oct)
    const au = custBy.get(refId(Array.isArray(a.fd[JOIN.article.author]) ? a.fd[JOIN.article.author][0] : a.fd[JOIN.article.author]));   // v1.0.161
    articles.push(Object.assign(artLink(a), { image: a.image, no: n.no, date: n.own, t: n.t, expert: !!au && EC_RULE(a.fd, fdOf(au)) === 1 }));   // v1.0.161 expert
  });
  articles.sort((a, b) => (b.t - a.t) || a.name.localeCompare(b.name));
  articles.forEach(a => { delete a.t; });

  // v1.0.146 · only the labels this archive shows
  const shownLabels = new Set();
  articles.forEach(a => { if (a.franchise) shownLabels.add(a.franchise); });
  issues.forEach(i => [i.lead].concat(i.more || []).forEach(a => { if (a && a.franchise) shownLabels.add(a.franchise); }));
  const sectionsOut = [...shownLabels].filter(n => sectionPages.has(n)).sort((a, b) => a.localeCompare(b))
    .map(n => ({ name: n, url: sectionPages.get(n) }));
  return { ok: true, title: { name: String(fdOf(tItem).name || '') }, issues, articles, sections: sectionsOut };
}

// v1.0.95 — GET /article. See the v1.0.95 header.
async function articleRoute(env, ctx, url) {
  const out = (obj, status, maxAge) => new Response(JSON.stringify(obj), {
    status, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8',
                       'Cache-Control': maxAge ? 'public, max-age=' + maxAge : 'no-store' } });
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const C = cfg.collections || {};
  const need = ['newsletter', 'plan', 'blocks', 'articles', 'customers', 'ads'];
  const missing = need.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const slug = (url.searchParams.get('slug') || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,250}$/.test(slug)) return out({ ok: false, error: 'Missing or malformed slug (the ARTICLES slug).' }, 400);
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = await run.cached('article:' + slug, () => buildArticlePage(run, slug), 'article');   // v1.0.103 key
    const body = Object.assign({}, value, { version: VERSION });
    delete body.ta; delete body.tid;                                          // v1.0.103: /site?article= only
    return out(body, 200, run.ttl);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}

async function buildArticlePage(run, slug) {
  const C = run.cfg.collections, P = JOIN.planBoard, F = JOIN.pageFrame, B = JOIN.block;
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const staged = async collId => { const keep = run.live; run.live = false;
    try { return await run.listAll(collId); } finally { run.live = keep; } };
  const hasSections = /^[0-9a-f]{24}$/.test(C.sections || '');
  const hasFr = /^[0-9a-f]{24}$/.test(C.franchises || '');
  const [arts, nls, plans, tasAll] = await Promise.all([run.listAll(C.articles), run.listAll(C.newsletter), staged(C.plan), staged(C.titles)]);   // tasAll v1.0.112
  const MR = await mediaRecipeMap(run);   // v1.0.167
  const taSlugOf = id => { const t = index(tasAll).get(id); return t ? String(fdOf(t).slug || '').toLowerCase() : ''; };   // v1.0.112
  const art = arts.find(a => !a.isArchived && String(fdOf(a).slug || '').toLowerCase() === slug);
  if (!art) throw httpErr(404, 'No published ARTICLES item has the slug "' + slug + '".');
  const afd = fdOf(art);
  const planBy = index(plans), nlBy = index(nls.filter(n => !n.isArchived));
  const edition = n => {
    if (!n) return null;
    const fd = fdOf(n), plan = planBy.get(refId(fd[JOIN.newsletter.plan]));
    const date = fd[JOIN.publish.issueDate] || '';
    return { id: n.id, plan: plan ? plan.id : null, ta: refId(fd[JOIN.newsletter.title]),
             no: String(fd['issue-no'] == null ? '' : fd['issue-no']).trim(),   // v1.0.99: NEWSLETTER issue-no only
             date: fmtCalDate(date, 'MMMM D, YYYY'), raw: date, t: new Date(date || 0).getTime() || 0,   // raw v1.0.117
             url: fd.slug ? paths.newsletter + fd.slug : '' };
  };
  // v1.0.103: newest edition = latest-newsletter, else associated-newsletter (the /archives rule).
  const latestNl = edition(nlBy.get(refId(afd[F.latest])) || nlBy.get(refId(afd[F.articleNl])));
  const latest = latestNl ? { no: latestNl.no, date: styleDate(latestNl.raw, await dateStyleForAdmin(run, latestNl.ta), true), url: latestNl.url } : null;   // v1.0.117: the title's date style, short month

  // Franchise.
  let franchise = null, standingCustId = null, frPlId = null;   // standingCustId v1.0.117; frPlId v1.0.218
  const secId = refId(afd[JOIN.article.section]);
  if (hasSections && secId) {
    const [sections, secSchema] = await Promise.all([staged(C.sections), run.wf('/collections/' + C.sections)]);
    const sec = index(sections).get(secId);
    if (sec) {
      const sfd = fdOf(sec), secOpts = optionMaps(secSchema);
      let pl = null, plOpts = {};
      if (hasFr) {   // v1.0.117: also reads the standing sponsor
        const pf = ((secSchema && secSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) &&
          f.validations && f.validations.collectionId === C.franchises);
        const pid = pf ? refId(sfd[pf.slug]) : null;
        if (pid) {
          const [plRows, plSchema] = await Promise.all([staged(C.franchises), run.wf('/collections/' + C.franchises)]);
          pl = index(plRows).get(pid) || null;
          frPlId = pl ? pl.id : null;                                 // v1.0.218: buildArticleSite reads its sale
          plOpts = optionMaps(plSchema);
          // v1.0.118: no standing sponsor from PRODUCT LIBRARY (shared across publishers)
        }
      }
      const pfd = fdOf(pl);
      const fmtName = String(optName(plOpts, 'article-format', pfd['article-format']) || '').toLowerCase();
      const format = /themed/.test(fmtName) ? 'TS' : /feature/.test(fmtName) ? 'FA' : fmtName ? '' :
        (String(optName(secOpts, JOIN.sections.type, sfd[JOIN.sections.type]) || '').trim().split(/\s+/)[0] || '').toUpperCase().replace(/[^A-Z]/g, '');
      franchise = { name: String(sfd.name || pfd.name || '').trim(),
                    format: format === 'TS' || format === 'FA' ? format : '',
                    art: ucSized(sfd['section-art'] || pfd['ulc-section-image-link'] || '', ASM.uc.art),   // v1.0.192 sized
                    mascot: ucSizedImg(pfd[FRANCHISE_MASCOT], ASM.uc.logo), wordmark: ucSizedImg(pfd[FRANCHISE_WORDMARK], ASM.uc.art),   // v1.0.116; v1.0.192 sized
                    bandColor: String(pfd[FRANCHISE_BAND] || '').trim(),                                // v1.0.116
                    slug: String(pfd.slug || '').toLowerCase(),                                          // v1.0.142
                    url: pl && pfd.slug ? paths.franchise + pfd.slug + (latestNl && taSlugOf(latestNl.ta) ? '?title=' + encodeURIComponent(taSlugOf(latestNl.ta)) : '') : '' };   // ?title= v1.0.112
    }
  }

  // Sponsor: the franchise's standing sponsor (v1.0.117), else the block that carried this article in its newest edition.
  let sponsor = null, sponsorCustId = null, sponsorNoBanner = false;   // sponsorNoBanner v1.0.144
  // v1.0.218: the site's sponsor is the franchise's current sale only, read in buildArticleSite; no block sponsor here.
  if (false) {
    let custId = standingCustId;
    if (!custId) {
      const blocks = await staged(C.blocks);
      const blk = blocks.find(b => { const bf = fdOf(b);
        return refId(bf[B.plan]) === latestNl.plan && refIds(bf[B.article]).includes(art.id) && refId(bf[B.sponsor]); });
      custId = blk ? refId(fdOf(blk)[B.sponsor]) : null;
    }
    sponsorCustId = custId;
    if (custId) {
      const [custs, ads] = await Promise.all([staged(C.customers), run.listAll(C.ads)]);
      const e = siteCustEntry(custId, { adBy: index(ads.filter(a => !a.isArchived)), custBy: index(custs) });   // v1.0.151: current banner
      if (!e.banner) sponsorNoBanner = true;   // reported once warnings exists
      sponsor = { name: e.advertiser, ad: e.banner, link: e.link,
                  customerId: custId, adId: e.banner ? e.adId : null };   // v1.0.142; adId v1.0.151
      if (!sponsor.name && !sponsor.ad) sponsor = null;
    }
  }

  // More from this franchise, in this title.
  const more = [];
  if (secId && latestNl) {
    arts.forEach(a => {
      if (a.id === art.id || a.isArchived || a.isDraft) return;
      const fd = fdOf(a);
      if (refId(fd[JOIN.article.section]) !== secId || !fd.name || !fd.slug) return;
      const e = edition(nlBy.get(refId(fd[F.latest])) || nlBy.get(refId(fd[F.articleNl])));   // v1.0.103 fallback
      if (!e || e.ta !== latestNl.ta) return;
      more.push({ name: String(fd.name).trim(), url: paths.article + fd.slug,
                  image: cardImage(MR, fd),   // v1.0.167 the Wide frame   // v1.0.123 sized
                  no: e.no, date: e.date, t: e.t });
    });
    more.sort((a, b) => b.t - a.t || a.name.localeCompare(b.name));
    more.splice(ARTICLE_MORE_MAX);
    more.forEach(m => { delete m.t; });
  }
  // v1.0.148: In case you missed it, for an article with no franchise ending.
  const missed = [];
  if (latestNl && !(franchise && (franchise.format === 'TS' || franchise.format === 'FA'))) {
    const now = Date.now(), DAY = 86400000;
    const since = now - ARTICLE_MISSED_DAYS * DAY;
    const pool = [];
    arts.forEach(a => {
      if (a.id === art.id || a.isArchived || a.isDraft) return;
      const fd = fdOf(a);
      if (!fd.name || !fd.slug) return;
      const e = edition(nlBy.get(refId(fd[F.latest])) || nlBy.get(refId(fd[F.articleNl])));
      if (!e || e.ta !== latestNl.ta || !e.t || e.t < since) return;
      pool.push({ name: String(fd.name).trim(), url: paths.article + fd.slug,
                    image: cardImage(MR, fd),   // v1.0.167 the Wide frame
                    no: e.no, date: e.date, t: e.t });
    });
    pool.sort((a, b) => b.t - a.t || a.name.localeCompare(b.name));
    const age = m => (now - m.t) / DAY;
    const band = pool.filter(m => age(m) >= ARTICLE_MISSED_FROM && age(m) <= ARTICLE_MISSED_TO).slice(0, ARTICLE_MISSED_POOL);
    const fill = band.length >= ARTICLE_MORE_MAX ? [] :
      pool.filter(m => age(m) > ARTICLE_MISSED_TO).slice(0, ARTICLE_MORE_MAX - band.length);   // older first-come, to make three
    band.concat(fill).forEach(m => { delete m.t; missed.push(m); });
  }
  // v1.0.103: the article's own TITLES reference (the Reference field that
  // points at the TITLES collection), for /site?article=. Not sent by /article.
  let tid = null;
  if (/^[0-9a-f]{24}$/.test(C.titlesSite || '')) {
    const keepL = run.live; run.live = false;
    let aSchema = null;
    try { aSchema = await run.cachedSchema('ARTICLES', C.articles); } catch (e) { aSchema = null; } finally { run.live = keepL; }
    const tf = ((aSchema && aSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && !/multi/i.test(String(f.type || '')) &&
      f.validations && f.validations.collectionId === C.titlesSite);
    tid = tf ? refId(afd[tf.slug]) : null;
  }
  // v1.0.104: the byline.
  const tx = v => String(v == null ? '' : v).trim();
  const none = noByline(afd);                                                               // v1.0.229
  const writers = none ? [] : [[afd.writername, afd.writertitle], [afd['co-writername'], afd['co-writertitle']]]
    .map(w => ({ name: tx(w[0]), title: tx(w[1]) })).filter(w => w.name);
  let business = null, expert = false;
  const auId = refId(Array.isArray(afd[JOIN.article.author]) ? afd[JOIN.article.author][0] : afd[JOIN.article.author]);
  if (auId) {
    const keepB = run.live; run.live = false;
    let au = null;
    try { au = index(await run.listAll(C.customers)).get(auId) || null; } finally { run.live = keepB; }
    const ufd = fdOf(au);
    if (au && tx(ufd.name)) business = { name: tx(ufd.name), logo: ucSized(tx(ufd['logo-link']), ASM.uc.logo) };   // v1.0.192 sized
    expert = !!au && EC_RULE(afd, ufd) === 1;
  }
  const showTitles = afd['hide-writer-titles'] !== true;                                   // v1.0.113
  const showBusiness = !none && afd['show-business-in-byline'] === true;                  // v1.0.141: the switch alone (was: or expert); v1.0.229 none
  const byline = { writers, business, expert, showTitles, showBusiness, none, photoCredit: afd['show-photo-credits'] === true ? tx(afd.photographer) : '' };

  // v1.0.105: format, paid, gallery.
  const warnings = [];
  if (sponsorNoBanner && sponsor) warnings.push('The sponsor has no current banner (CUSTOMERS ' + CURRENT_ADS.shapes.banner.pointer + '), so no sponsor banner shows.');   // v1.0.151
  let aSch = null;
  { const keepS = run.live; run.live = false;
    try { aSch = await run.cachedSchema('ARTICLES', C.articles); } catch (e) { aSch = null; } finally { run.live = keepS; } }
  const aFields = (aSch && aSch.fields) || [];
  const hasSlug = sl => aFields.some(f => f.slug === sl);
  const A = JOIN.article;
  // Format (R1).
  let format = 'standard', formatFrom = 'none';
  const ffSlug = String(run.cfg.articleFormatField || (hasSlug('format') ? 'format' : '')).trim();
  const ff = ffSlug ? aFields.find(f => f.slug === ffSlug && f.type === 'Option') : null;
  if (ffSlug && !ff) warnings.push('IX_CONFIG.articleFormatField "' + ffSlug + '" is not an Option field on ARTICLES.');
  if (ff && afd[ff.slug]) {
    const lab = keyOf(optName(optionMaps({ fields: [ff] }), ff.slug, afd[ff.slug]));
    const hit = ARTICLE_FORMATS[lab];
    if (hit) { format = hit; formatFrom = 'format field'; }
    else warnings.push('ARTICLES Format option "' + lab + '" is not Standard, Photo Essay or Video.');
  }
  if (formatFrom === 'none') {
    const pe = hasSlug(A.photoEssay), vd = hasSlug(A.video);
    if (!pe) warnings.push('ARTICLES has no field "' + A.photoEssay + '".');
    if (!vd) warnings.push('ARTICLES has no field "' + A.video + '".');
    if (pe || vd) {
      formatFrom = 'switches';
      if (afd[A.photoEssay] === true) format = 'photo-essay';
      else if (afd[A.video] === true) format = 'video';
    }
  }
  // Paid (R2, R5).
  let paid = null;
  if (!hasSlug(A.paid)) warnings.push('ARTICLES has no field "' + A.paid + '".');
  if (afd[A.paid] === true) {
    paid = { name: business ? business.name : '', ad: '', link: '' };
    if (!auId) warnings.push('This article is paid but has no Customer.');
    else {
      const [custs2, ads2] = await Promise.all([staged(C.customers), run.listAll(C.ads)]);
      // v1.0.151: the buyer's current banner and sidebar (placements follow the customer), not the placed row.
      const e = siteCustEntry(auId, { adBy: index(ads2.filter(a => !a.isArchived)), custBy: index(custs2) });
      paid.ad = e.banner;
      paid.link = e.link;
      if (!paid.ad) warnings.push('This paid article\'s customer has no current banner (CUSTOMERS ' + CURRENT_ADS.shapes.banner.pointer + ').');
      paid.customerId = auId;   // v1.0.142; category dropped v1.0.143
      paid.adId = e.adId; paid.sidebar = e.sidebar; paid.sidebarAdId = e.sidebarAdId; paid.banner = e.banner;
    }
    if (sponsor && auId && sponsorCustId === auId) sponsor = null;   // one customer, one ad
  }
  // Gallery.
  const gallery = [];
  if (format === 'photo-essay') {
    const gf = aFields.find(f => /multi/i.test(String(f.type || '')) && f.validations && f.validations.collectionId === C.media);
    if (!/^[0-9a-f]{24}$/.test(C.media || '')) warnings.push('IX_CONFIG.collections.media is not set, so the photo essay has no photos.');
    else if (!gf) warnings.push('ARTICLES has no Multi-Reference field pointing at MEDIA.');
    else {
      const ids = refIds(afd[gf.slug]);
      if (ids.length) {
        const mBy = index(await staged(C.media));
        ids.forEach(id => {
          const m = mBy.get(id); if (!m) return;
          const mf = fdOf(m);
          const src = tx(mf[JOIN.media.imageUrl] || (mf[JOIN.media.image] && mf[JOIN.media.image].url) || '');
          if (src) gallery.push({ src: ucSized(src, ASM.uc.gallery), caption: tx(mf[JOIN.media.caption]), alt: tx(mf[JOIN.media.alt]) });
        });
      }
      if (!gallery.length) warnings.push('This photo essay has no photos in ' + gf.slug + '.');
    }
  }
  // v1.0.106: the photo essay's treatment.
  let treatment = '';
  if (format === 'photo-essay') {
    const tfSlug = String(run.cfg.articleTreatmentField || (hasSlug('treatment') ? 'treatment' : '')).trim();
    const tf = tfSlug ? aFields.find(f => f.slug === tfSlug && f.type === 'Option') : null;
    if (tfSlug && !tf) warnings.push('IX_CONFIG.articleTreatmentField "' + tfSlug + '" is not an Option field on ARTICLES.');
    treatment = (tf && afd[tf.slug]) ? keyOf(optName(optionMaps({ fields: [tf] }), tf.slug, afd[tf.slug])) : '';
    if (!treatment) treatment = DEFAULT_TREATMENT;
  }
  // v1.0.123: the lead photo, sized here, with its alt text from MEDIA.
  const mainLink = String(afd[JOIN.article.ogSrc] || '').trim();
  const image = { src: ucSized(mainLink, ASM.uc.card) || null,   // v1.0.201: no main-image fallback
                  alt: '', mediaId: refId(afd['main-image-media-id']) };
  if (image.mediaId && /^[0-9a-f]{24}$/.test(C.media || '')) {
    const mm = index(await staged(C.media)).get(image.mediaId);
    if (mm) image.alt = String(fdOf(mm)[JOIN.media.alt] || '').trim();
    else warnings.push('main-image-media-id names a MEDIA item that was not found.');
  }
  if (!image.src) warnings.push('This article has no main image.');
  return { ok: true, latest, franchise, sponsor, plId: frPlId, more, missed, byline, format, formatFrom, paid, gallery, treatment, warnings, image,   // plId v1.0.218
           ta: latestNl ? latestNl.ta : null, tid };
}

// ── v1.0.100 — GET /site and POST /form (Code-Built Site S2) ─────────
// See the v1.0.100 header. Platform words and limits, logged as
// hardcoding: HC-P-CB-5 (SITE_FIELDS), HC-P-CB-6 (FORM rules), HC-P-CB-7
// (the Contact email's words), HC-P-CB-8 (the KV key names).
const SITE_KV_NAV = 'site-nav';                                        // HC-P-CB-8
const SITE_FIELDS = {                                                  // HC-P-CB-5
  titleLogo: 'title-logo-url',          // TITLES
  titleNav: 'site-nav',                 // TITLES, Plain text, optional (empty = platform default)
  titleDescNames: ['footer description'],   // TITLES, found by display name
  titleFaviconMatch: 'favicon',         // TITLES, the field whose display name contains it (v1.0.147)
  adminPhoto: 'publisher-headshot-ulc-link',  // TITLES-ADMIN
  pubPerson: 'contact-name',            // PUBLISHERS
  pubPhone: 'business-phone',           // PUBLISHERS
  pubEmail: 'business-email',           // PUBLISHERS
};
const FORM = {                                                         // HC-P-CB-6
  minMs: 3000, perHour: 5, kinds: ['contact', 'subscribe'],   // v1.0.150: subscribe
  max: { name: 120, email: 200, phone: 40, company: 160, purpose: 60, message: 5000, page: 500, zip: 10 },   // v1.0.150: zip
};
const SUBSCRIBE_HOOK = 'https://hook.us1.make.com/t67jnl5pbt5wlgyly99nlhjjolit7ice';   // v1.0.150, HC-P-CBS9e-3: the subscribe scenario (was in body.js section 13)
const FORM_WORDS = {                                                   // HC-P-CB-7
  subject: (title, purpose, name) => title + ' website · ' + (purpose || 'Contact') + ' · ' + name,
  intro: (title) => 'Someone sent a message from the ' + title + ' website. Reply to this email to answer them.',
  labels: [['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['company', 'Company'], ['purpose', 'About'], ['page', 'Sent from']],
  message: 'Message',
};

// v1.0.122 · /changed — rebuild the pages a published item affects.
async function changedRoute(env, ctx, url, request) {
  const out = (obj, status) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  const cfg = await loadConfig(env, false);
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const wk = String(env.WARM_KEY || cfg.warmKey || '');
  const byKey = keyOk(env, request);                                            // v1.0.195: ix-content (X-IX-Key), HC-P-CH14-3
  if (!byKey && (!wk || url.searchParams.get('key') !== wk)) return out({ ok: false, error: 'Wrong or missing key.' }, 403);
  const C = cfg.collections || {};
  const jobs = [];   // { kind: 'article'|'issue', slug, ta? } or { kind: 'articleId'|'issueId', id, ta? }
  const art = (url.searchParams.get('article') || '').trim().toLowerCase();
  const iss = (url.searchParams.get('issue') || '').trim().toLowerCase();
  if (art) jobs.push({ kind: 'article', slug: art });
  if (iss) jobs.push({ kind: 'issue', slug: iss });
  if (request.method === 'POST') {
    let body = null;
    try { body = await request.json(); } catch (e) { body = null; }
    const p = (body && body.payload) || body || {};
    const items = Array.isArray(p.items) ? p.items : [p];
    items.forEach(it => {
      if (!it) return;
      const coll = String(it.collectionId || p.collectionId || '');
      const fd = it.fieldData || {};
      const slug = String(fd.slug || it.slug || '').toLowerCase();
      const id = String(it.id || it._id || '');
      const ta = /^[0-9a-f]{24}$/.test(String(it.titleAdminId || '')) ? String(it.titleAdminId) : '';   // v1.0.195: from ix-content
      if (coll && coll === C.articles) jobs.push(slug ? { kind: 'article', slug, ta } : { kind: 'articleId', id, ta });
      else if (coll && coll === C.newsletter) jobs.push(slug ? { kind: 'issue', slug, ta } : { kind: 'issueId', id, ta });
      else if (!coll && id) jobs.push({ kind: 'anyId', id });   // the payload names no collection: look the id up
    });
  }
  if (!jobs.length) return out({ ok: true, queued: [], note: 'Nothing to rebuild for this item.' }, 202);
  ctx.waitUntil((async () => {
    const run = new Run(env, ctx, cfg, true);   // fresh: rebuild and rewrite every copy
    run.live = true;
    await siteSwitch(env, run);                                                 // v1.0.195
    const once = new Set(), gone = new Set();
    // v1.0.195: a page that answers 404 has left the site; its kept copies go
    const go = async (k, name, fn) => { if (once.has(k)) return null; once.add(k); try { return await run.cached(k, fn, name); }
      catch (e) { if (e && e.status === 404) { gone.add(k); await run.forget(k, name).catch(() => {}); } return null; } };
    // v1.0.195: the TITLES slug (the key the title's pages are kept under) from a TITLES-ADMIN id, for a page that left
    // the site (no built page to read it from)
    const taSlug = async (ta) => { if (!ta) return ''; const keep = run.live; run.live = false;
      try { const it = await run.getItem('TITLES-ADMIN', C.titles, ta); const as = it ? String(fdOf(it).slug || '').toLowerCase() : '';
        if (!as) return '';
        const { tItem } = await findSiteTitle(run, as); return String(fdOf(tItem).slug || '').toLowerCase(); }
      catch (e) { return ''; } finally { run.live = keep; } };
    const titleRefresh = async (titleKey) => {
      if (!titleKey) return;
      await go('site:' + titleKey, 'site', () => buildSite(run, titleKey, env));
      await go('archives:' + titleKey, 'archives', () => buildArchives(run, titleKey));
      await go('directory:' + titleKey, 'directory', () => buildDirectory(run, titleKey));
    };
    const slugById = async (collId, id) => { const it = id ? await run.getItem('item', collId, id).catch(() => null) : null; return it ? String(fdOf(it).slug || '').toLowerCase() : ''; };
    for (const j of jobs) {
      if (j.kind === 'anyId') {
        const a = await run.wf('/collections/' + C.articles + '/items/' + j.id, true).catch(() => null);
        if (a) { j.kind = 'article'; j.slug = String(fdOf(a).slug || '').toLowerCase(); }
        else { const n = await run.wf('/collections/' + C.newsletter + '/items/' + j.id, true).catch(() => null);
          if (n) { j.kind = 'issue'; j.slug = String(fdOf(n).slug || '').toLowerCase(); } }
      }
      if (j.kind === 'articleId') { j.kind = 'article'; j.slug = await slugById(C.articles, j.id); }
      if (j.kind === 'issueId') { j.kind = 'issue'; j.slug = await slugById(C.newsletter, j.id); }
      if (!j.slug) continue;
      if (j.kind === 'article') {
        const s = await go('site:a:' + j.slug, 'site', () => buildArticleSite(run, j.slug, env));
        if (gone.has('site:a:' + j.slug)) await run.forget('article:' + j.slug, 'article').catch(() => {});   // v1.0.195: the /article copy too
        await titleRefresh((s && s.title && s.title.slug) || await taSlug(j.ta));   // v1.0.195: taSlug
      } else if (j.kind === 'issue') {
        const s = await go('site:i:' + j.slug, 'site', () => buildIssueSite(run, j.slug, env));
        const tk = (s && s.title && s.title.slug) || await taSlug(j.ta);           // v1.0.195: taSlug
        await titleRefresh(tk);
        // the issue's own articles: every published article whose newest edition is this issue
        try {
          const F = JOIN.pageFrame;
          const [arts, nls] = await Promise.all([run.listAll(C.articles), run.listAll(C.newsletter)]);
          const nl = nls.find(n => String(fdOf(n).slug || '').toLowerCase() === j.slug);
          if (nl) {
            const mine = arts.filter(a => !a.isArchived && !a.isDraft && fdOf(a).slug &&
              (refId(fdOf(a)[F.latest]) === nl.id || refId(fdOf(a)[F.articleNl]) === nl.id));
            for (const a of mine) { const sl = String(fdOf(a).slug).toLowerCase(); await go('site:a:' + sl, 'site', () => buildArticleSite(run, sl, env)); }
          }
        } catch (e) {}
      }
    }
  })());
  return out({ ok: true, queued: jobs.map(j => j.kind + ' ' + (j.slug || j.id)) }, 202);
}

// v1.0.120 · GET /warm — build and store a title's pages before readers ask.
async function warmRoute(env, ctx, url) {
  const out = (obj, status) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  const cfg = await loadConfig(env, true);
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const wk = String(env.WARM_KEY || cfg.warmKey || '');   // the Worker secret WARM_KEY (preferred), else IX_CONFIG.warmKey
  if (!wk) return out({ ok: false, error: 'The Worker secret WARM_KEY is not set, so /warm answers no one.' }, 403);
  if (url.searchParams.get('key') !== wk) return out({ ok: false, error: 'Wrong key.' }, 403);
  if (!env.IX_KV) return out({ ok: false, error: 'The KV binding IX_KV is not set on this Worker.' }, 500);
  const key = (url.searchParams.get('title') || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return out({ ok: false, error: 'Missing or malformed title (the page slug).' }, 400);
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 40, 1), 150);   // HC-P-CBS7-5
  const offset = Math.max(Number(url.searchParams.get('offset')) || 0, 0);   // v1.0.121
  const run = new Run(env, ctx, cfg, true);   // fresh: rebuild and rewrite every copy
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  const built = [], failed = [];
  const step = async (label, k, name, fn) => {
    const t = Date.now();
    try { const v = await run.cached(k, fn, name); built.push({ page: label, ms: Date.now() - t }); return v; }
    catch (e) { failed.push({ page: label, error: (e && e.message) || String(e) }); return null; }
  };
  const site = await step('title', 'site:' + key, 'site', () => buildSite(run, key, env));
  const arch = await step('archives', 'archives:' + key, 'archives', () => buildArchives(run, key));
  await step('directory', 'directory:' + key, 'directory', () => buildDirectory(run, key));
  const paths = Object.assign({}, ARCHIVE_PATHS, cfg.sitePaths || {});
  const slugOf = (u, pre) => { const s = String(u || ''); const i = s.indexOf(pre); return i < 0 ? '' : s.slice(i + pre.length).split(/[?#]/)[0].toLowerCase(); };
  const cur = site && site.current && slugOf(site.current.url, paths.newsletter);
  if (cur) await step('issue ' + cur, 'site:i:' + cur, 'site', () => buildIssueSite(run, cur, env));
  // v1.0.121 · every published article of this title, newest edition first (current issue included)
  const F = JOIN.pageFrame;
  let slugs = [];
  try {
    const found = await findSiteTitle(run, key);
    const taId = found.ta ? found.ta.id : null;
    const [arts, nls] = await Promise.all([run.listAll(cfg.collections.articles), run.listAll(cfg.collections.newsletter)]);
    const nlBy = new Map(nls.filter(n => !n.isArchived).map(n => [n.id, n]));
    const rows = [];
    arts.forEach(a => {
      if (a.isArchived || a.isDraft) return;
      const fd = fdOf(a), sl = String(fd.slug || '').toLowerCase();
      if (!sl) return;
      const n = nlBy.get(refId(fd[F.latest])) || nlBy.get(refId(fd[F.articleNl]));
      if (!n || refId(fdOf(n)[JOIN.newsletter.title]) !== taId) return;
      rows.push({ sl, t: new Date(fdOf(n)[JOIN.publish.issueDate] || 0).getTime() || 0 });
    });
    rows.sort((a, b) => b.t - a.t || a.sl.localeCompare(b.sl));
    slugs = rows.map(r => r.sl);
  } catch (e) { failed.push({ page: 'article list', error: (e && e.message) || String(e) }); }
  if (!slugs.length) {                                                           // fall back to the Archives list (v1.0.120)
    const add = a => { const sl = a && slugOf(a.url, paths.article); if (sl && !slugs.includes(sl)) slugs.push(sl); };
    ((arch && arch.issues) || []).forEach(it => { add(it.lead); (it.more || []).forEach(add); });
    ((arch && arch.articles) || []).forEach(add);
  }
  const batch = slugs.slice(offset, offset + limit);
  for (const sl of batch) {
    await step('article ' + sl, 'site:a:' + sl, 'site', () => buildArticleSite(run, sl, env));
  }
  const nextOffset = offset + batch.length < slugs.length ? offset + batch.length : null;
  return out({ ok: true, title: key, built: built.length, failed, articlesFound: slugs.length, offset, nextOffset, pages: built, meta: run.meta(null) }, 200);
}

function siteOut(obj, status, maxAge) {
  return new Response(JSON.stringify(obj), { status, headers: {
    'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': maxAge ? 'public, max-age=' + maxAge : 'no-store' } });
}

// v1.0.221 — /domains. See the v1.0.221 header.
const DOMAIN_FIELD_NAMES = ['site domain'];                                     // TITLES display name, any case
const DEFAULT_TITLE_PATHS = ['/titles/', '/nl/', '/articles-blog-posts/', '/archives/', '/find/', '/product-library/',
  '/local-calendar/', '/library-calendar-events/', '/real-estate-library/'];   // HC-P-LD1-1 (IX_CONFIG.domains.titlePaths overrides)
function cleanHost(v) {
  let h = String(v == null ? '' : v).trim().toLowerCase();
  h = h.replace(/^[a-z][a-z0-9+.-]*:\/\//, '').split(/[\/?#]/)[0].replace(/:\d+$/, '').replace(/\.$/, '');
  return /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(h) ? h : '';
}
function titlePathsOf(cfg, problems) {
  const c = cfg && cfg.domains && cfg.domains.titlePaths;
  if (c === undefined) return DEFAULT_TITLE_PATHS.slice();
  if (!Array.isArray(c)) { problems.push('IX_CONFIG.domains.titlePaths is not a list; the default paths are used.'); return DEFAULT_TITLE_PATHS.slice(); }
  const ok = c.map(x => String(x || '').trim().toLowerCase()).filter(x => /^\/[a-z0-9-]+\/$/.test(x));
  if (ok.length !== c.length) problems.push('IX_CONFIG.domains.titlePaths: entries must look like "/nl/"; ' + (c.length - ok.length) + ' left out.');
  return ok;
}
async function domainsRoute(env, ctx, url) {
  if (!env.WEBFLOW_TOKEN) return siteOut({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return siteOut({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const C = cfg.collections || {};
  const missing = ['titles', 'titlesSite'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return siteOut({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);
  try {
    const value = await run.cached('domains', () => buildDomains(run), 'domains');
    return siteOut(Object.assign({}, value, { version: VERSION }), 200, run.ttl);
  } catch (e) {
    return siteOut({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}
async function buildDomains(run) {
  const C = run.cfg.collections, problems = [];
  const keep = run.live; run.live = false;
  let site, admins, schema;
  try { [site, admins, schema] = await Promise.all([run.listAll(C.titlesSite), run.listAll(C.titles), run.cachedSchema('TITLES', C.titlesSite)]); }
  finally { run.live = keep; }
  const paths = titlePathsOf(run.cfg, problems);
  const f = ((schema && schema.fields) || []).find(x => DOMAIN_FIELD_NAMES.includes(String(x.displayName || '').trim().toLowerCase()));
  if (!f) { problems.push('TITLES has no field named "Site Domain", so no title has a domain.'); return { ok: true, field: null, domains: [], paths, problems }; }
  const adminBy = index(admins), rows = [];
  (site || []).filter(t => !t.isArchived && !t.isDraft).forEach(t => {
    const fd = fdOf(t), raw = String(fd[f.slug] == null ? '' : fd[f.slug]).trim();
    if (!raw) return;
    const host = cleanHost(raw);
    if (!host) { problems.push('TITLES "' + (fd.name || t.id) + '": Site Domain "' + raw + '" is not a hostname; left out.'); return; }
    const ta = adminBy.get(refId(fd[JOIN.titleSite.titleAdmin])) || null, afd = fdOf(ta);
    if (!ta) problems.push('TITLES "' + (fd.name || t.id) + '" has no ' + JOIN.titleSite.titleAdmin + ' reference.');
    rows.push({ host, titleId: String(t.id || ''), titleSlug: String(fd.slug || '').toLowerCase(), titleName: String(fd.name || ''),
                adminId: ta ? String(ta.id || '') : '', adminSlug: String(afd.slug || '').toLowerCase(),
                publisherId: refId(afd[JOIN.title.publisher]) || '' });
  });
  const count = new Map(); rows.forEach(r => count.set(r.host, (count.get(r.host) || 0) + 1));
  const domains = rows.filter(r => {
    if (count.get(r.host) === 1) return true;
    problems.push('Site Domain ' + r.host + ' is on more than one title (' + rows.filter(x => x.host === r.host).map(x => x.titleName).join(', ') + '); left out for all of them.');
    return false;
  });
  const seen = new Set(); const uniq = problems.filter(p => !seen.has(p) && seen.add(p));
  return { ok: true, field: f.slug, domains, paths, problems: uniq };
}

async function siteRoute(env, ctx, url) {
  if (!env.WEBFLOW_TOKEN) return siteOut({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return siteOut({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const need = ['titles', 'titlesSite', 'publishers', 'newsletter'];
  const missing = need.filter(k => !/^[0-9a-f]{24}$/.test((cfg.collections || {})[k] || ''));
  if (missing.length) return siteOut({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const issue = (url.searchParams.get('issue') || '').trim().toLowerCase();   // v1.0.102
  const article = (url.searchParams.get('article') || '').trim().toLowerCase();   // v1.0.103
  const franchise = (url.searchParams.get('franchise') || '').trim().toLowerCase();   // v1.0.112
  const key = (url.searchParams.get('title') || '').trim().toLowerCase();
  if (franchise) {                                                              // v1.0.112
    if (!/^[a-z0-9][a-z0-9-]{0,250}$/.test(franchise)) return siteOut({ ok: false, error: 'Malformed franchise (the PRODUCT LIBRARY slug).' }, 400);
    if (key && !/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return siteOut({ ok: false, error: 'Malformed title (the page slug).' }, 400);
    const needF = ['plan', 'blocks', 'articles', 'customers', 'ads', 'sections', 'franchises'];
    const missF = needF.filter(k => !/^[0-9a-f]{24}$/.test((cfg.collections || {})[k] || ''));
    if (missF.length) return siteOut({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missF.join(', ') + '.' }, 500);
  } else if (article) {                                                                // v1.0.103
    if (!/^[a-z0-9][a-z0-9-]{0,250}$/.test(article)) return siteOut({ ok: false, error: 'Malformed article (the ARTICLES slug).' }, 400);
    const needA = ['plan', 'blocks', 'articles', 'customers', 'ads'];
    const missA = needA.filter(k => !/^[0-9a-f]{24}$/.test((cfg.collections || {})[k] || ''));
    if (missA.length) return siteOut({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missA.join(', ') + '.' }, 500);
  } else if (issue) {
    if (!/^[a-z0-9][a-z0-9-]{0,160}$/.test(issue)) return siteOut({ ok: false, error: 'Malformed issue (the NEWSLETTER slug).' }, 400);
  } else if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return siteOut({ ok: false, error: 'Missing or malformed title (the page slug).' }, 400);
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = franchise                                                    // v1.0.112
      ? await run.cached('site:f:' + franchise + ':' + key, () => buildFranchiseSite(run, franchise, key, env), 'site')
      : article                                                                // v1.0.103
      ? await run.cached('site:a:' + article, () => buildArticleSite(run, article, env), 'site')
      : issue
      ? await run.cached('site:i:' + issue, () => buildIssueSite(run, issue, env), 'site')
      : await run.cached('site:' + key, () => buildSite(run, key, env), 'site');
    let out = Object.assign({}, value, { version: VERSION });
    if (out.ok && out.title && out.title.slug) {                                 // v1.0.163: the nav is never served from the page cache
      try {
        const nb = await navCached(run, env, out, fresh);
        out = Object.assign({}, out, { nav: nb.nav, navSource: nb.navSource, sections: nb.sections, navAt: nb.at });
      } catch (e) { /* the cached nav stands */ }
    }
    return siteOut(out, 200, run.ttl);
  } catch (e) {
    return siteOut({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}

// ── v1.0.142 · /site-ads (Code-Built Site S9 · Site Ads) ─────────────────────
// The week's ad set for one title, as eligible items. The page (ix-site-ads)
// does the shuffle, the no-repeat check, competitor blocking, the move-up and
// the GA4 events. This route only says what may show.
// HARDCODING (provisional, for the doc-maintenance chat)
//   HC-P-CBS9-1  Withdrawn in v1.0.151: the site no longer checks approval. Only an
//                approved shape can be made a customer's current ad (CURRENT_ADS).
//   HC-P-CBS9-2  Withdrawn in v1.0.143 (no competitor blocking on the site).
//   HC-P-CBS9-3  SALES RECORDS slugs read here as ix-sales reads them
//                (franchise, titles-sold, status Active, customer, product;
//                PRODUCT LIBRARY slot-shape label containing "sponsor").
//                Two Workers know the same contract until ix-sales serves it.
//   HC-P-CBS9-4  The house fallback is the title's ADS house ad whose House Kind
//                label contains "advertis" (the Advertise kind).
//   HC-P-CBS9-5  Browser cache 60 s on /site-ads (SITE_ADS.browserSeconds), so a
//                go-live reaches readers within about a minute.
//   HC-P-SAP-4   The 10-minute Worker copy (IX_CONFIG.cacheSeconds) is dropped by
//                bumping one generation number in IX_KV (SITE_ADS.genKey).
const SITE_ADS = {
  approvedLabel: 'approved',                                                  // HC-P-SSA1-2 (compared lower case)
  settingsField: 'settings-json', settingsKey: 'siteAds',                     // Tracker §SET
  settingsNeeded: ['railRotating', 'inlineAfter', 'inlineCap', 'listEvery', 'label'],   // eyebrow optional v1.0.146
  houseAdvertise: /advertis/i,                                                // HC-P-CBS9-4
  sales: { franchise: 'franchise', titles: 'titles-sold', status: 'status', customer: 'customer', product: 'product',
           active: 'active', collectionName: 'sales records' },               // HC-P-CBS9-3
  product: { shape: 'slot-shape', sponsorShape: /sponsor/i },                 // HC-P-CBS9-3
  genKey: 'siteads-gen',                                                      // HC-P-SAP-4
  browserSeconds: 60,                                                         // HC-P-CBS9-5
};

async function siteAdsGen(env) {
  try { return env.IX_KV ? String(await env.IX_KV.get(SITE_ADS.genKey, { type: 'text', cacheTtl: 30 }) || '0') : '0'; }
  catch (e) { return '0'; }
}

// GET /site-ads?title=<TITLES slug | TITLES-ADMIN slug>[&fresh=1] · public
async function siteAdsRoute(env, ctx, url) {
  if (!env.WEBFLOW_TOKEN) return siteOut({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const fresh = url.searchParams.get('fresh') === '1';
  const cfg = await loadConfig(env, fresh);
  if (!cfg) return siteOut({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const need = ['titles', 'titlesSite', 'publishers', 'newsletter', 'plan', 'blocks', 'ads', 'customers', 'articles', 'sections', 'franchises'];
  const missing = need.filter(k => !/^[0-9a-f]{24}$/.test((cfg.collections || {})[k] || ''));
  if (missing.length) return siteOut({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const key = (url.searchParams.get('title') || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return siteOut({ ok: false, error: 'Missing or malformed title (the page slug).' }, 400);
  const gen = await siteAdsGen(env);
  const run = new Run(env, ctx, cfg, fresh);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = await run.cached('siteads:' + key + ':g' + gen, () => buildSiteAds(run, key, env), 'siteads');
    return siteOut(Object.assign({}, value, { gen, version: VERSION }), 200, SITE_ADS.browserSeconds);
  } catch (e) {
    return siteOut({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}

// GET or POST /site-ads-drop · X-IX-Key · Scenario 108 calls it after it promotes the new current issue.
// Bumps the one generation number, so every Worker copy of every title's ad set is thrown away.
async function siteAdsDropRoute(env, request) {
  if (!anyKey(env)) return json({ ok: false, error: 'IX_KEY is not set on this Worker.' }, 500);
  if (!keyOk(env, request)) return json({ ok: false, error: 'Missing or wrong X-IX-Key header.' }, 401);
  if (!env.IX_KV) return json({ ok: false, error: 'IX_KV is not bound, so the ad set cannot be dropped.' }, 500);
  const gen = String(Date.now());
  try { await env.IX_KV.put(SITE_ADS.genKey, gen); }
  catch (e) { return json({ ok: false, error: 'IX_KV write failed: ' + ((e && e.message) || e) }, 502); }
  return json({ ok: true, dropped: true, gen, version: VERSION }, 200);
}

// ── v1.0.151 · the customer's current ad per shape (SS-Fork A · Mechanics S1) ──
// CUSTOMERS holds one current ADS row per shape. ADS holds the versions and
// the approval per shape. Only an approved shape can be made current (the
// customer form, client-manager v1.2.4), so nothing downstream checks again.
// HARDCODING (provisional, for the doc-maintenance chat)
//   HC-P-SSA1-1  CURRENT_ADS.shapes: per shape, the CUSTOMERS pointer slug, the
//                ADS approval slug, and the ADS fields that hold that shape (a
//                row has the shape when any of them is filled).
//   HC-P-SSA1-2  Selectable = the shape's approval field reads Approved
//                (SITE_ADS.approvedLabel). Empty, Pending and Sent back are not.
//                Rows from before the cutoff were given Approved once, by
//                /current-ads-fill, so empty now means "not approved yet".
//   HC-P-SSA1-3  The one-time fill: an empty pointer takes the customer's newest
//                (createdOn) live, non-archived, non-house ADS row of that shape
//                (v1.0.153: ADS status is not read; it is empty on most rows).
const CURRENT_ADS = {
  shapes: {
    banner:  { pointer: 'current-banner-ad',  approval: 'banner-approval',  has: ['img-main'] },   // v1.0.214: picture shapes read
    sidebar: { pointer: 'current-sidebar-ad', approval: 'sidebar-approval', has: ['img-main'] },   //   through adPicture(), which
    splash:  { pointer: 'current-splash-ad',  approval: 'splash-approval',  has: ['img-main'] },   //   checks the Ad Type
    text:    { pointer: 'current-text-ad',    approval: 'text-ad-approval', has: ['short-text', 'short-title'] },
  },                                                                          // HC-P-SSA1-1
  approvedName: 'Approved',                                                   // HC-P-SSA1-2 (the option written at the cutoff)
  lbpFields: ['lbp-photo-link', 'lbp-teaser-text', 'short-text-link'],   // v1.0.156: short-text-link is LBP Rich Text
                            // HC-P-SSA1-4: a row with one filled is an LBP, not an ad
  archivedLabel: 'archived',                                                  // HC-P-SSA1-5 (ADS Status, compared lower case)
  runLog: 'run-log',                                                          // HC-P-PP8-2 (v1.0.172, ADS Plain text, JSON per shape)
};
const CUSTOMER_ADS_MAX = 200;                                                 // HC-P-PP8-1 (v1.0.172)
const SHAPES = Object.keys(CURRENT_ADS.shapes);
// v1.0.152 · an ADS row's customer: one id, or the first of a list (as adPoolOf reads it).
function adCustomerOf(fd) { return refIds((fd || {})[JOIN.ad.customer])[0] || null; }

// v1.0.154 · an LBP row is not an ad; an Archived row is a retired version.
function isLbpRow(fd) { return CURRENT_ADS.lbpFields.some(k => String((fd || {})[k] || '').trim()); }
let ADS_STATUS_MAP = null;   // set by readers that have the ADS schema; without it Archived cannot be told
function isArchivedRow(fd) {
  const id = (fd || {})[JOIN.ad.status];
  if (!id || !ADS_STATUS_MAP) return false;
  return String(ADS_STATUS_MAP[id] || '').trim().toLowerCase() === CURRENT_ADS.archivedLabel;
}
function noteAdsSchema(schema) {
  const maps = optionMaps(schema);
  const m = maps[JOIN.ad.status]; if (m) ADS_STATUS_MAP = m;
  const ty = maps[AD_PICTURE.type]; if (ty) ADS_TYPE_MAP = ty;                // v1.0.213
}
// v1.0.214 (Image Links S4d) — one picture per ADS row, in img-main; the row's Ad Type says what it is.
// HC-P-IL4-2 is closed: the old picture fields are gone and nothing falls back to them.
const AD_PICTURE = {
  img: 'img-main', type: 'add-type',
  shapes: ['banner', 'sidebar', 'splash'],                                    // the shapes that are a picture
  shapeOfType: { 'banner ad': 'banner', 'sidebar ad': 'sidebar', 'splash ad': 'splash', 'text ad': 'text' },
};
let ADS_TYPE_MAP = null;   // set by noteAdsSchema; without it a row's shape cannot be told from its type
// The row's shape from its Ad Type: 'banner' | 'sidebar' | 'splash' | 'text', null for another type
// (House Ad, none), undefined when the type cannot be told (no schema read yet).
function adTypeShape(fd) {
  if (!ADS_TYPE_MAP) return undefined;
  const label = String(ADS_TYPE_MAP[(fd || {})[AD_PICTURE.type]] || '').trim().toLowerCase();
  return AD_PICTURE.shapeOfType[label] || null;
}
// The row's picture for one shape (as stored; callers size it where shown): img-main when the row's type is
// that shape, is not one of the four (House Ad: its one picture is its splash), or cannot be told; else ''.
function adPicture(fd, shape) {
  const img = String((fd || {})[AD_PICTURE.img] || '').trim();
  if (!img) return '';
  const ts = adTypeShape(fd);
  return (ts === undefined || ts === null || ts === shape) ? img : '';
}
// The row's one picture, whatever its shape (thumbs, house splash).
function adMainPicture(fd) { return String((fd || {})[AD_PICTURE.img] || '').trim(); }
// The title's Splash house rows, oldest first, one picture each, at most two (v1.0.214: no second picture field).
function houseSplashRows(ads, titleId, kindId) {
  if (!kindId || !titleId) return [];
  return (ads || []).filter(a => {
    const f = a.fieldData || {};
    return !a.isDraft && !a.isArchived && f[JOIN.ad.houseKind] === kindId &&
      refIds(f[JOIN.ad.titles]).includes(titleId) && !!adMainPicture(f);
  }).sort((a, b) => String(a.createdOn || '').localeCompare(String(b.createdOn || '')))
    .slice(0, 2).map(r => ({ row: r, picture: adMainPicture(r.fieldData || {}) }));
}
// The shape's content on an ADS row: the first filled field of that shape ('' when the row lacks it,
// is an LBP, or is Archived).
function shapeContent(fd, shape) {
  if (isLbpRow(fd) || isArchivedRow(fd)) return '';
  if (AD_PICTURE.shapes.includes(shape)) return adPicture(fd, shape);         // v1.0.214: img-main only
  const fields = CURRENT_ADS.shapes[shape].has;
  for (const k of fields) { const v = String((fd || {})[k] || '').trim(); if (v) return v; }
  return '';
}
// v1.0.172 · the shape's content even on an Archived row (for /customer-ads?archived=1 only).
function shapeContentAny(fd, shape) {
  if (isLbpRow(fd)) return '';
  if (AD_PICTURE.shapes.includes(shape)) return adPicture(fd, shape);         // v1.0.214
  for (const k of CURRENT_ADS.shapes[shape].has) { const v = String((fd || {})[k] || '').trim(); if (v) return v; }
  return '';
}
// v1.0.172 · the row's run dates for one shape, from Run Log. bad is set when the field holds text that is not the JSON.
function runLogOf(fd, shape) {
  const raw = String((fd || {})[CURRENT_ADS.runLog] || '').trim();
  const out = { from: null, to: null };
  if (!raw) return out;
  try {
    const j = JSON.parse(raw), s = j && j[shape];
    if (s && typeof s === 'object') { out.from = s.from || null; out.to = s.to || null; }
  } catch (e) { out.bad = true; }
  return out;
}
function shapeApproval(maps, fd, shape) {
  const slug = CURRENT_ADS.shapes[shape].approval;
  return String(optName(maps, slug, (fd || {})[slug]) || '').trim();
}
function shapeApproved(maps, fd, shape) {
  return shapeApproval(maps, fd, shape).toLowerCase() === SITE_ADS.approvedLabel;
}
// The customer's current ADS rows: { banner, sidebar, splash, text }, each the row or null.
// A pointer to a row that is archived, missing, or lacks that shape counts as empty (and says so).
function currentRowsOf(cust, adBy, problems) {
  const cfd = fdOf(cust), out = {};
  SHAPES.forEach(shape => {
    const id = refId(cfd[CURRENT_ADS.shapes[shape].pointer]);
    const row = id ? adBy.get(id) : null;
    if (id && (!row || row.isArchived)) {
      if (problems) problems.push('CUSTOMERS "' + (cfd.name || (cust && cust.id)) + '" ' + CURRENT_ADS.shapes[shape].pointer + ' points at an ADS row that is archived or not live.');
      out[shape] = null; return;
    }
    if (row && !shapeContent(fdOf(row), shape)) {
      if (problems) problems.push('CUSTOMERS "' + (cfd.name || cust.id) + '" ' + CURRENT_ADS.shapes[shape].pointer + ' points at "' + (fdOf(row).name || row.id) + '", which has no ' + shape + '.');
      out[shape] = null; return;
    }
    out[shape] = row || null;
  });
  return out;
}

// One customer as the site needs it: their current banner and current sidebar.
// adId is the current banner row (else the current sidebar row); sidebarAdId the
// current sidebar row, so GA4 element_id names the row actually shown.
function siteCustEntry(custId, ctx, problems) {
  const A = JOIN.ad;
  const cust = custId ? ctx.custBy.get(custId) : null;
  const cfd = fdOf(cust);
  const cur = cust ? currentRowsOf(cust, ctx.adBy, problems) : { banner: null, sidebar: null };
  const bfd = fdOf(cur.banner), sfd = fdOf(cur.sidebar);
  const banner = cur.banner ? shapeContent(bfd, 'banner') : '';
  const sidebar = cur.sidebar ? shapeContent(sfd, 'sidebar') : '';
  const main = cur.banner || cur.sidebar;
  return {
    adId: main ? main.id : null, adName: String(fdOf(main).name || '').trim(),
    customerId: custId || null, advertiser: String(cfd.name || '').trim(),
    banner: banner ? ucSized(banner, ASM.uc.ad) : '',      // v1.0.192: the ad recipe (was card)
    sidebar: sidebar ? ucSized(sidebar, ASM.uc.ad) : '', sidebarAdId: sidebar ? cur.sidebar.id : null,
    link: String(bfd[A.redirectLink] || '').trim() || String(sfd[A.redirectLink] || '').trim(),
    noSidebar: !sidebar,
  };
}

// The SALES RECORDS collection: IX_CONFIG.collections.sales, else found by its name on the site.
async function siteSalesCollection(run) {
  const C = run.cfg.collections;
  if (/^[0-9a-f]{24}$/.test(C.sales || '')) return C.sales;
  const keep = run.live; run.live = false;
  try {
    const sites = await run.cached('sites', () => run.wf('/sites'), 'sites');
    for (const st of ((sites && sites.sites) || [])) {
      const r = await run.cached('sitecolls:' + st.id, () => run.wf('/sites/' + st.id + '/collections'), 'collections');
      const hit = ((r && r.collections) || []).find(c => String(c.displayName || '').trim().toLowerCase() === SITE_ADS.sales.collectionName);
      if (hit) return hit.id;
    }
  } catch (e) { /* fall through */ }
  finally { run.live = keep; }
  return null;
}

// v1.0.193 · the title's live franchise sponsors, from ix-sales (GET /sponsors) through the SALES service binding.
// Answers [{ franchiseId, customerId, … }] or null when ix-sales could not be asked (problems says why). HC-P-PP10-5.
async function salesSponsors(env, taId, problems) {
  const say = m => { if (problems && !problems.includes(m)) problems.push(m); };
  if (!env.SALES || typeof env.SALES.fetch !== 'function') { say('The SALES service binding (to ix-sales) is not set on this Worker, so the live franchise sponsor was not read from ix-sales.'); return null; }
  if (!env.IX_SERVICE_KEY) { say('IX_SERVICE_KEY is not set on this Worker, so ix-sales was not asked for the live franchise sponsor.'); return null; }
  let res, j;
  try {
    res = await env.SALES.fetch(new Request('https://ix-sales/sponsors?all=1&title=' + encodeURIComponent(taId),   // all=1 v1.0.219
       { headers: { 'X-IX-Key': env.IX_SERVICE_KEY } }));
    j = await res.json().catch(() => null);
  } catch (e) { say('ix-sales could not be reached for the live franchise sponsor (' + ((e && e.message) || e) + ').'); return null; }
  if (!res.ok || !j || !j.ok || !Array.isArray(j.sponsors)) { say('ix-sales did not answer the live franchise sponsor (HTTP ' + res.status + (j && j.error ? ': ' + j.error : '') + ').'); return null; }
  (j.problems || []).forEach(say);
  return j.sponsors;
}

async function buildSiteAds(run, key, env) {
  const C = run.cfg.collections, B = JOIN.block, A = JOIN.ad, S = SITE_ADS;
  const problems = [];
  const staged = async collId => { const keep = run.live; run.live = false; try { return await run.listAll(collId); } finally { run.live = keep; } };
  const schemaOf = async (name, id) => { const keep = run.live; run.live = false; try { return await run.cachedSchema(name, id); } finally { run.live = keep; } };
  const { tItem, ta } = await findSiteTitle(run, key);
  if (!ta) throw httpErr(409, 'TITLES "' + key + '" has no TITLES-ADMIN reference.');
  const sfd = fdOf(tItem), afd = fdOf(ta);

  // Placement settings: PUBLISHERS settings-json siteAds, then the title's TITLES-ADMIN settings-json siteAds on top.
  const keep0 = run.live; run.live = false;
  let pub = null;
  try { const pid = refId(afd[JOIN.title.publisher]); pub = pid ? await run.getItem('PUBLISHERS', C.publishers, pid) : null; }
  finally { run.live = keep0; }
  const readSettings = (fd, where) => {
    const raw = String((fd || {})[S.settingsField] || '').trim();
    if (!raw) return null;
    try { const j = JSON.parse(raw); return (j && typeof j === 'object' && j[S.settingsKey] && typeof j[S.settingsKey] === 'object') ? j[S.settingsKey] : null; }
    catch (e) { problems.push(where + ' ' + S.settingsField + ' is not valid JSON.'); return null; }
  };
  const pubSet = readSettings(fdOf(pub), 'PUBLISHERS');
  const taSet = readSettings(afd, 'TITLES-ADMIN');
  let placement = Object.assign({}, pubSet || {}, taSet || {});
  const lacking = S.settingsNeeded.filter(k => placement[k] === undefined || placement[k] === null || placement[k] === '');
  if (!pub) problems.push('TITLES-ADMIN "' + (afd.name || key) + '" has no PUBLISHERS record.');
  if (lacking.length) {
    problems.push('Placement settings are missing ' + lacking.join(', ') + ' (PUBLISHERS ' + S.settingsField + ' "' + S.settingsKey +
      '", or the title\'s TITLES-ADMIN ' + S.settingsField + '). No site ads show until they are set.');
    placement = null;
  } else {
    placement.railRotating = Math.max(0, parseInt(placement.railRotating, 10) || 0);
    placement.inlineCap = Math.max(0, parseInt(placement.inlineCap, 10) || 0);
    placement.listEvery = Math.max(1, parseInt(placement.listEvery, 10) || 1);
    placement.inlineAfter = (Array.isArray(placement.inlineAfter) ? placement.inlineAfter : String(placement.inlineAfter).split(','))
      .map(n => parseInt(n, 10)).filter(n => n > 0);
    placement.label = String(placement.label);
    if (placement.eyebrow != null && placement.eyebrow !== '') placement.eyebrow = String(placement.eyebrow); else delete placement.eyebrow;   // v1.0.146 optional
    placement.source = taSet ? 'publisher + title' : 'publisher';
  }

  // The current issue: TITLES current-newsletter (Scenario 108 sets it).
  const curId = refId(sfd[JOIN.titleSite.current]);
  const nl = curId ? await run.getItem('NEWSLETTER', C.newsletter, curId) : null;
  if (!nl || nl.isArchived) problems.push(curId ? 'TITLES current-newsletter points at a NEWSLETTER that is not published.' : 'TITLES current-newsletter is empty.');
  const nfd = fdOf(nl);
  const planId = nl ? refId(nfd[JOIN.newsletter.plan]) : null;
  if (nl && !planId) problems.push('The current NEWSLETTER has no ' + JOIN.newsletter.plan + ' reference, so its ads cannot be found.');

  const [blocks, ads, adSchema, custs, plans] = await Promise.all([
    staged(C.blocks), run.listAll(C.ads), schemaOf('ADS', C.ads), staged(C.customers), staged(C.plan)]);
  const plan = planId ? index(plans).get(planId) : null;
  const maps = optionMaps(adSchema);
  noteAdsSchema(adSchema);                                 // v1.0.154
  const adFields = new Set(((adSchema && adSchema.fields) || []).map(f => f.slug));
  if (!adFields.has(AD_PICTURE.img))   // v1.0.214: img-main only
    problems.push('ADS has no field ' + AD_PICTURE.img + ', so no ad picture can show.');
  const custFields = new Set();
  custs.forEach(c => Object.keys(fdOf(c)).forEach(k => custFields.add(k)));
  if (custs.length && !custFields.has(CURRENT_ADS.shapes.banner.pointer) && !custFields.has(CURRENT_ADS.shapes.sidebar.pointer))
    problems.push('No CUSTOMERS row has ' + CURRENT_ADS.shapes.banner.pointer + ' or ' + CURRENT_ADS.shapes.sidebar.pointer + ' set yet, so no customer has a current ad.');
  const liveAds = ads.filter(a => !a.isArchived && !a.isDraft);
  const ectx = { adBy: index(liveAds), custBy: index(custs) };   // v1.0.151: the customer's current pointers decide
  const isHouse = a => !!optName(maps, A.houseKind, fdOf(a)[A.houseKind]);
  const onTitle = a => refIds(fdOf(a)[A.titles]).includes(ta.id);

  // Customers placed in the live issue, in issue order. A placed ADS row only says WHICH customer (v1.0.151);
  // the site shows that customer's current banner and sidebar. Lead = the first placed customer (HC-P-ROT-1);
  // a house ad first means no Lead.
  const placedBlocks = planId ? blocks.filter(b => refId(fdOf(b)[B.plan]) === planId && refId(fdOf(b)[B.ad]))
    .sort((a, b) => num(fdOf(a).position) - num(fdOf(b).position)) : [];
  const byCust = new Map(); let lead = null, first = true;
  placedBlocks.forEach(b => {
    const ad = ectx.adBy.get(refId(fdOf(b)[B.ad]));
    if (!ad) { if (first) first = false; return; }
    const house = isHouse(ad);
    const custId = house ? null : adCustomerOf(fdOf(ad));   // v1.0.152
    let entry = null;
    if (!house) {
      if (!custId) problems.push('ADS "' + (fdOf(ad).name || ad.id) + '" is placed but has no ' + A.customer + '.');
      else {
        if (!byCust.has(custId)) {
          const e = siteCustEntry(custId, ectx, problems);
          if (!e.adId) problems.push('"' + (e.advertiser || custId) + '" is placed but has no current banner or sidebar (CUSTOMERS ' +
            CURRENT_ADS.shapes.banner.pointer + ', ' + CURRENT_ADS.shapes.sidebar.pointer + '), so nothing of theirs shows.');
          else if (!e.banner) problems.push('"' + e.advertiser + '" has no current banner, so only their sidebar shows.');
          byCust.set(custId, e.adId ? Object.assign(e, { placements: 0 }) : null);
        }
        entry = byCust.get(custId);
        if (entry) entry.placements++;
      }
    }
    if (first) { first = false; if (entry) lead = entry.adId; }
  });
  const adsOut = [...byCust.values()].filter(Boolean);
  // v1.0.185 · the current issue's house ads, in issue order, for a past issue's house slots (ix-site-ads v1.0.13)
  const housesOut = [];
  placedBlocks.forEach(b => {
    const ad = ectx.adBy.get(refId(fdOf(b)[B.ad])); if (!ad || !isHouse(ad)) return;
    const hf = fdOf(ad), kind = keyOf(optName(maps, A.houseKind, hf[A.houseKind]) || '');
    housesOut.push({ adId: ad.id, kind, eyebrow: String(hf[A.eyebrow] || '').trim(), headline: String(hf[A.headline] || '').trim(),
      copy: String(hf[A.copy] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(), button: String(hf[A.buttonText] || '').trim(),
      link: String(hf['house-button-link'] || '').trim(), banner: ucSized(adPicture(hf, 'banner'), ASM.uc.ad) });   // v1.0.192 sized; v1.0.213
  });
  const noSide = adsOut.filter(a => a.noSidebar).map(a => a.advertiser);
  if (noSide.length) problems.push('No current sidebar yet (the rail skips them): ' + noSide.join(', ') + '.');

  // Franchise sponsors: an Active Franchise Sponsor sale first, else the sponsor on that franchise's story in the live issue.
  const sponsors = {};
  const [plRows, secRows, secSchema] = await Promise.all([staged(C.franchises), staged(C.sections), schemaOf('sections', C.sections)]);
  const plBy = index(plRows);
  const pf = ((secSchema && secSchema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && f.validations && f.validations.collectionId === C.franchises);
  const secToPl = new Map();
  if (pf) secRows.forEach(s => { const p = refId(fdOf(s)[pf.slug]); if (p) secToPl.set(s.id, p); });
  const addSponsor = (plId, custId, source) => {
    const pl = plBy.get(plId); const pfd = fdOf(pl);
    const slug = String(pfd.slug || '').toLowerCase();
    if (!slug || sponsors[slug]) return;
    const e = siteCustEntry(custId, ectx, problems);   // v1.0.151: the sponsor's current banner and sidebar
    if (!e.banner) problems.push('Franchise sponsor "' + (e.advertiser || custId) + '" has no current banner, so no sponsor banner shows.');
    sponsors[slug] = Object.assign(e, { source, franchise: String(pfd.name || pfd['short-name'] || '').trim(),   // v1.0.204: the product's Name
      sponsorName: e.advertiser,                                                                       // v1.0.185
      bandColor: String(pfd[FRANCHISE_BAND] || '').trim() });
  };
  // v1.0.185 · every franchise of this title, with the art file names a captured old issue carries (data-ls-art) and the
  // names a new-path render carries (data-ix-franchise), so a past issue's sponsor slots can be matched to a franchise.
  const fileName = u => { const v = String(u || '').trim(); if (!v) return ''; try { return decodeURIComponent(v.split('?')[0].split('/').pop()); } catch (e) { return v.split('?')[0].split('/').pop(); } };
  const frOut = new Map();
  const frAdd = (plId, sfd) => {
    const pl = plBy.get(plId); if (!pl || pl.isArchived) return;
    const pfd = fdOf(pl), slug = String(pfd.slug || '').toLowerCase(); if (!slug) return;
    const own = refIds(pfd.titles || pfd['title-admin'] || null);
    if (own.length && !own.includes(ta.id)) return;                                                  // another publisher's row
    let fr = frOut.get(slug);
    if (!fr) { fr = { slug, name: String(pfd.name || pfd['short-name'] || '').trim(), names: [], arts: [] }; frOut.set(slug, fr); }   // v1.0.204: the product's Name
    [pfd['short-name'], pfd.name, sfd && sfd.name].forEach(n => { n = String(n || '').trim(); if (n && !fr.names.includes(n)) fr.names.push(n); });
    [sfd && sfd['section-art'], pfd['ulc-section-image-link'], imgUrl(pfd[FRANCHISE_MASCOT]), imgUrl(pfd[FRANCHISE_WORDMARK])]
      .map(fileName).forEach(a => { if (a && !fr.arts.includes(a)) fr.arts.push(a); });
  };
  secRows.forEach(sr => { const plId = secToPl.get(sr.id); if (plId) frAdd(plId, fdOf(sr)); });
  plRows.forEach(pl => frAdd(pl.id, null));
  const franchises = [...frOut.values()];
  // 1 · the sale: ix-sales says who is live (v1.0.193); the direct read below only stands in when ix-sales cannot be asked
  const fromSales = await salesSponsors(env, ta.id, problems);
  if (fromSales) fromSales.forEach(sp => addSponsor(sp.franchiseId, sp.customerId, 'sale'));
  const salesId = fromSales ? null : await siteSalesCollection(run);
  if (fromSales) { /* read from ix-sales */ }
  else if (!salesId) problems.push('The SALES RECORDS collection was not found (IX_CONFIG.collections.sales or by name), so franchise sponsor sales are not read.');
  else {
    try {
      const [sales, salesSchema, plSchema] = await Promise.all([staged(salesId), schemaOf('SALES RECORDS', salesId), schemaOf('PRODUCT LIBRARY', C.franchises)]);
      const sm = optionMaps(salesSchema), pm = optionMaps(plSchema), SS = S.sales;
      sales.filter(r => !r.isArchived && !r.isDraft).forEach(r => {
        const f = fdOf(r);
        if (String(optName(sm, SS.status, f[SS.status]) || '').trim().toLowerCase() !== SS.active) return;
        if (!refIds(f[SS.titles]).includes(ta.id)) return;
        const plId = refId(f[SS.franchise]), custId = refId(f[SS.customer]);
        if (!plId || !custId) return;
        const prod = plBy.get(refId(f[SS.product]));
        if (!S.product.sponsorShape.test(String(optName(pm, S.product.shape, fdOf(prod)[S.product.shape]) || ''))) return;
        addSponsor(plId, custId, 'sale');
      });
    } catch (e) { problems.push('SALES RECORDS could not be read (' + ((e && e.message) || e) + ').'); }
  }
  // 2 · the live issue's franchise stories: v1.0.218, no longer a sponsor source (the sale only)
  if (false) {
    const arts = await run.listAll(C.articles);
    const artBy = index(arts);
    blocks.filter(b => refId(fdOf(b)[B.plan]) === planId && refId(fdOf(b)[B.sponsor])).forEach(b => {
      refIds(fdOf(b)[B.article]).forEach(aid => {
        const plId = secToPl.get(refId(fdOf(artBy.get(aid))[JOIN.article.section]));
        if (plId) addSponsor(plId, refId(fdOf(b)[B.sponsor]), 'issue');
      });
    });
  }

  // House fallback: the title's Advertise house ad, newest first.
  const houses = liveAds.filter(a => onTitle(a) && S.houseAdvertise.test(optName(maps, A.houseKind, fdOf(a)[A.houseKind]) || ''))
    .sort((a, b) => String(b.lastPublished || b.lastUpdated || '').localeCompare(String(a.lastPublished || a.lastUpdated || '')));
  let house = null;
  if (houses.length) {
    const hf = fdOf(houses[0]);
    const kind = keyOf(optName(maps, A.houseKind, hf[A.houseKind]) || '');
    let tok = null;
    const tokFile = String(afd[JOIN.title.tokens] || '').trim();
    if (tokFile) tok = await loadTokens(tokFile, problems);
    else problems.push('TITLES-ADMIN ' + JOIN.title.tokens + ' is empty, so the house ad has no default button link or words.');
    const fill = (pattern, vals) => { const p = String(pattern || '').trim(); if (!p) return ''; let miss = '';
      const out = p.replace(/\{(&?)([\w.-]+)\}/g, (m, raw, k) => { const v = String(vals[k] == null ? '' : vals[k]).trim();
        if (!v) { miss = miss || k; return ''; } return raw ? v : encodeURIComponent(v).replace(/%40/g, '@'); });
      if (miss) { problems.push('The house ad\'s default link needs ' + miss + ', which is empty.'); return ''; } return out; };
    const own = String(hf['house-button-link'] || '').trim();                                     // v1.0.145, as newsletter-render
    const link = own || fill(tok && tok['ha-' + kind + '-href'],
      { publisherEmail: fdOf(pub)[SITE_FIELDS.pubEmail], titleName: sfd.name });
    house = { adId: houses[0].id, kind, eyebrow: String(hf[A.eyebrow] || '').trim(), headline: String(hf[A.headline] || '').trim(),
              copy: String(hf[A.copy] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
              button: String(hf[A.buttonText] || '').trim() || String((tok && tok['ha-' + kind + '-button']) || '').trim(),
              link, banner: ucSized(adPicture(hf, 'banner'), ASM.uc.ad) };   // v1.0.192 sized; v1.0.213
    if (!link) problems.push('The house ad has no House Button Link and no default link, so its button is left off.');
  } else problems.push('This title has no ADS house ad of the Advertise kind, so the franchise sponsor slot has no last fallback.');

  const labLog = [];                                                              // v1.0.217: one sponsor phrase
  const lab = await paidLabelOf(fdOf(pub), afd[JOIN.title.tokens], labLog);
  labLog.forEach(p => problems.push('Sponsor label: ' + p));
  return { ok: true, title: { slug: String(sfd.slug || ''), adminSlug: String(afd.slug || '') },
           issue: nl ? { nlId: nl.id, code: String(fdOf(plan).name || nfd.name || '').trim() } : null,
           lead, ads: adsOut, sponsors, franchises, houses: housesOut, house, placement, problems,   // v1.0.185 franchises, houses
           labels: { sponsored: lab.words, sponsoredFrom: lab.from } };                     // v1.0.217
}

// The TITLES item a page slug names: its TITLES slug, its name written as
// a slug, or its TITLES-ADMIN slug (the /archives rule, v1.0.96).
async function findSiteTitle(run, key) {
  const C = run.cfg.collections;
  const keep = run.live; run.live = false;
  let site, admins;
  try { [site, admins] = await Promise.all([run.listAll(C.titlesSite), run.listAll(C.titles)]); }
  finally { run.live = keep; }
  const adminBy = index(admins);
  const hits = site.filter(t => { const fd = fdOf(t), ta = adminBy.get(refId(fd[JOIN.titleSite.titleAdmin]));
    return t.id === key || String(fd.slug || '').toLowerCase() === key || keyOf(fd.name) === key ||
      (ta && String(fdOf(ta).slug || '').toLowerCase() === key); });
  if (!hits.length) throw httpErr(404, 'No TITLES item matches "' + key + '" by slug, by name, or by its TITLES-ADMIN slug.');
  if (hits.length > 1) throw httpErr(409, 'More than one TITLES item matches "' + key + '": ' + hits.map(h => fdOf(h).name).join(', ') + '.');
  const tItem = hits[0];
  const ta = adminBy.get(refId(fdOf(tItem)[JOIN.titleSite.titleAdmin])) || null;
  return { tItem, ta };
}

// "Label | target" lines. target: contact, signin, or a link that may hold
// {current} {title} {admin} {publisher}. Blank lines and # lines are skipped.
function parseNav(text) {
  return String(text || '').split(/\r?\n/).map(l => l.trim()).filter(l => l && l[0] !== '#').map(l => {
    const i = l.indexOf('|');
    return i < 0 ? null : { label: l.slice(0, i).trim(), target: l.slice(i + 1).trim() };
  }).filter(x => x && x.label && x.target);
}

// v1.0.162 — the title's franchise pages, [{ name, href }], one list for /site (site.sections, the nav's Sections
// drop-down) and /archives (sectionPages). SECTIONS rows of this title that point at a franchise PRODUCT LIBRARY row
// come first, in SECTIONS order; then the title's own franchise rows not yet named. A PRODUCT LIBRARY row counts as
// a franchise when its article-format is themed/feature, else when its SECTIONS type is TS or FA (as v1.0.146).
async function titleSectionPages(run, taId) {
  const C = run.cfg.collections, out = [];
  if (!/^[0-9a-f]{24}$/.test(C.franchises || '') || !taId) return out;
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const hasSections = /^[0-9a-f]{24}$/.test(C.sections || '');
  const staged = async collId => { const keep = run.live; run.live = false; try { return await run.listAll(collId); } finally { run.live = keep; } };
  try {
    const keep = run.live; run.live = false;
    let plSchema, secSchema, tas;
    try { [plSchema, secSchema, tas] = await Promise.all([run.cachedSchema('franchises', C.franchises),
      hasSections ? run.cachedSchema('sections', C.sections) : null, run.listAll(C.titles)]); }
    finally { run.live = keep; }
    const [sections, frRows] = await Promise.all([hasSections ? staged(C.sections) : [], staged(C.franchises)]);
    const frBy = index(frRows);
    const taRow = index(tas).get(taId);
    const taSlug = taRow ? String(fdOf(taRow).slug || '').toLowerCase() : '';
    const plOpts = optionMaps(plSchema), secOpts = optionMaps(secSchema);
    const isRefTo = (schema, collId) => ((schema && schema.fields) || []).find(f =>
      /reference/i.test(String(f.type || '')) && f.validations && f.validations.collectionId === collId);
    const secTitle = isRefTo(secSchema, C.titles), secPl = isRefTo(secSchema, C.franchises), plTitle = isRefTo(plSchema, C.titles);
    const seen = new Set();
    const pageOf = (pl, sfd) => {
      const pfd = fdOf(pl), slug = String(pfd.slug || '').toLowerCase();
      if (!pl || pl.isArchived || !slug) return '';
      if (plTitle) { const owners = refIds(pfd[plTitle.slug]); if (owners.length && !owners.includes(taId)) return ''; }
      const fmt = String(optName(plOpts, 'article-format', pfd['article-format']) || '').toLowerCase();
      const typed = sfd ? (String(optName(secOpts, JOIN.sections.type, sfd[JOIN.sections.type]) || '').trim().split(/\s+/)[0] || '').toUpperCase() : '';
      const isFr = fmt ? /themed|feature/.test(fmt) : /^(TS|FA)$/.test(typed.replace(/[^A-Z]/g, ''));
      return isFr ? paths.franchise + slug + (taSlug ? '?title=' + encodeURIComponent(taSlug) : '') : '';
    };
    const add = (name, href) => { if (name && href && !seen.has(name)) { seen.add(name); out.push({ name, href }); } };
    if (secPl) sections.forEach(s => { const sfd = fdOf(s), name = String(sfd.name || '').trim();
      if (secTitle && refIds(sfd[secTitle.slug]).length && !refIds(sfd[secTitle.slug]).includes(taId)) return;
      add(name, pageOf(frBy.get(refId(sfd[secPl.slug])), sfd)); });
    frRows.forEach(p => add(String(fdOf(p).name || '').trim(), pageOf(p, null)));
  } catch (e) { /* no pages: callers carry on without them */ }
  return out;
}

// v1.0.163 — the nav for one title, kept NAV_SECONDS in the edge cache (never in the page's KV record, never
// served stale): a miss builds it before answering, so a nav edit shows on the first visit after the window.
const NAV_SECONDS = 300;                                                        // HC-P-CB-40: the nav's own window
async function navCached(run, env, site, fresh) {
  const slug = String(site.title.slug).toLowerCase();
  const cache = caches.default;
  const req = new Request('https://ix-issue-data.cache/nav/' + encodeURIComponent(slug));
  if (!fresh) { const hit = await cache.match(req); if (hit) return hit.json(); }
  const keep = run.live; run.live = false;
  let tItem, ta;
  try { ({ tItem, ta } = await findSiteTitle(run, slug)); } finally { run.live = keep; }
  const nb = await siteNav(run, env, tItem, ta, site.title, site.publisher || {}, site.current || null);
  const value = { nav: nb.nav, navSource: nb.navSource, sections: nb.sections, at: Date.now() };
  run.ctx.waitUntil(cache.put(req, new Response(JSON.stringify(value), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + NAV_SECONDS } })));
  return value;
}

// v1.0.163 — the nav and the Sections list, built on every serve (never from the page cache).
// title: { slug, adminSlug }; publisher: { slug }; current: { url } or null.
async function siteNav(run, env, tItem, ta, title, publisher, current) {
  const S = SITE_FIELDS, sfd = fdOf(tItem), problems = [];
  let navText = String((sfd[S.titleNav] || '')).trim(), navSource = 'title';
  if (!navText) {
    navSource = 'platform';
    try { navText = env.IX_KV ? String(await env.IX_KV.get(SITE_KV_NAV, { type: 'text', cacheTtl: 300 }) || '') : ''; }
    catch (e) { navText = ''; }
    if (!navText) problems.push('The platform nav (IX_KV key "' + SITE_KV_NAV + '") is empty or IX_KV is not bound.');
  }
  const tokens = { current: current ? current.url : '', title: title.slug, admin: title.adminSlug, publisher: publisher.slug };
  const navItems = parseNav(navText);
  const wantPages = [...new Set(navItems.map(it => (it.target.match(/\{page:([\w-]+)\}/gi) || [])
    .map(m => m.slice(6, -1).toLowerCase())).flat())];
  const pages = wantPages.length ? await sitePageLinks(run, wantPages, tItem, ta) : {};
  const sections = await titleSectionPages(run, ta ? ta.id : '');
  const nav = [];
  navItems.forEach(it => {
    const t = it.target.toLowerCase();
    if (t === 'contact' || t === 'signin') { nav.push({ label: it.label, action: t }); return; }
    if (t === 'sections') {
      if (!sections.length) { problems.push('Nav item "' + it.label + '" was left out: this title has no franchise pages.'); return; }
      nav.push({ label: it.label, sections }); return;
    }
    let empty = false, why = '';
    const href = it.target.replace(/\{([\w:-]+)\}/g, (m, k) => {
      const pg = /^page:(.+)$/i.exec(k);
      const v = pg ? (pages[pg[1].toLowerCase()] || {}).href : tokens[k];
      if (!v) { empty = true; if (pg) why = (pages[pg[1].toLowerCase()] || {}).why || ''; }
      return v || ''; });
    if (empty && why) { problems.push('Nav item "' + it.label + '" was left out: ' + why); return; }
    if (empty || !/^(\/|https?:)/i.test(href)) { problems.push('Nav item "' + it.label + '" was left out: its link ' + it.target + ' has an empty value.'); return; }
    nav.push({ label: it.label, href });
  });
  return { nav, navSource, sections, problems };
}

async function buildSite(run, key, env) {
  const C = run.cfg.collections, F = JOIN.pageFrame, S = SITE_FIELDS;
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const problems = [];
  const { tItem, ta } = await findSiteTitle(run, key);
  const sfd = fdOf(tItem), afd = fdOf(ta);
  if (!ta) problems.push('TITLES "' + (sfd.name || key) + '" has no ' + JOIN.titleSite.titleAdmin + ' reference.');
  const pubId = refId(afd[JOIN.title.publisher]);
  const keep = run.live; run.live = false;
  let pub = null, schema = null;
  try { [pub, schema] = await Promise.all([pubId ? run.getItem('PUBLISHERS', C.publishers, pubId) : null,
                                            run.cachedSchema('TITLES', C.titlesSite)]); }
  finally { run.live = keep; }
  const pfd = fdOf(pub);
  if (!pub) problems.push('TITLES-ADMIN "' + (afd.name || '') + '" has no PUBLISHERS record (' + JOIN.title.publisher + ').');

  // Fields found by display name, so a renamed slug does not break the page.
  const fields = (schema && schema.fields) || [];
  const byName = names => { const f = fields.find(x => names.includes(String(x.displayName || '').trim().toLowerCase())); return f ? f.slug : null; };
  const descSlug = byName(S.titleDescNames);
  const favSlug = (fields.find(x => String(x.displayName || '').toLowerCase().replace(/[^a-z0-9]/g, '').indexOf(S.titleFaviconMatch) >= 0) || {}).slug || null;   // v1.0.147
  const s = v => String(v == null ? '' : (typeof v === 'object' && v.url ? v.url : v)).trim();

  // Design values, as the render Worker reads them (TITLE_MAP). v1.0.231: the title's value, else the publisher
  // brand (PUBLISHERS settings-json "brand"); never a platform value. Missing in both places is a problem.
  const tb = titleBrandOf(sfd, pfd, await fontCatalogOf(env), problems);
  const td = tb.values, design = {};
  TB.colours.forEach(k => { design[k] = toHex(td[k]); });
  ['fontDisplay', 'fontBody', 'fontUi', 'fontHeader'].forEach(k => { design[k] = famClean(td[k]); });   // fontHeader v1.0.108: optional
  design.signoffRole = td.signoffRole || '';
  design.from = tb.from;          // v1.0.231: { main: 'title'|'publisher'|'' , ... }
  design.chains = tb.chains;      // v1.0.231: { fontDisplay: "'Lora',Georgia,serif", ... } from the font catalogue
  design.fonts = tb.fonts;        // v1.0.231: { fontBody: { family, inCatalog, class, backup }, ... }
  design.link = tb.link;          // v1.0.231: { article: { colour, hover, from, heavy, ratio, bg }, newsletter: {...} }

  // The current issue: TITLES current-newsletter (the /archives rule).
  let current = null;
  const curId = refId(sfd[JOIN.titleSite.current]);
  const nl = curId ? await run.getItem('NEWSLETTER', C.newsletter, curId) : null;
  if (nl && !nl.isArchived && fdOf(nl).slug) {
    const nfd = fdOf(nl);
    current = { url: paths.newsletter + nfd.slug, no: s(nfd['issue-no']),
                date: styleDate(nfd[JOIN.publish.issueDate] || '', await dateStylePrefix(run, tItem), false) };   // v1.0.117
  } else {
    problems.push(curId ? 'TITLES current-newsletter points at a NEWSLETTER that is not published.' : 'TITLES current-newsletter is empty.');
  }

  const title = {
    name: s(sfd.name), slug: s(sfd.slug), adminSlug: s(afd.slug),
    adminId: ta ? String(ta.id || '') : '',                                     // v1.0.150: TITLES-ADMIN item id (subscribe)
    home: s(sfd.slug) ? (paths.title || '/titles/') + s(sfd.slug) : '',         // v1.0.150: always the current issue (Bookmark)
    description: descSlug ? s(sfd[descSlug]) : '',
    logo: ucSized(s(td.logoOnMain) || s(sfd[S.titleLogo]), ASM.uc.logo),       // v1.0.192 sized; v1.0.231 logoOnMain may come from the publisher brand
    favicon: favSlug ? ucSized(s(sfd[favSlug]), ASM.uc.icon) : '',              // v1.0.147; v1.0.192 sized
  };
  if (!favSlug) problems.push('TITLES has no field with "' + S.titleFaviconMatch + '" in its name, so no tab icon.');
  else if (!title.favicon) problems.push('TITLES ' + favSlug + ' is empty, so no tab icon.');
  if (!descSlug) problems.push('TITLES has no field named "Footer Description".');
  if (!title.logo) problems.push('TITLES logo-on-main and ' + S.titleLogo + ' are both empty.');
  const publisher = {
    name: s(pfd.name), slug: s(pfd.slug), person: s(pfd[S.pubPerson]), photo: ucSized(s(afd[S.adminPhoto]), ASM.uc.headshot),   /* v1.0.192 sized */
    phone: s(pfd[S.pubPhone]), email: s(pfd[S.pubEmail]),
  };
  if (pub) ['person', 'phone', 'email'].forEach(k => { if (!publisher[k]) problems.push('PUBLISHERS ' + S['pub' + k[0].toUpperCase() + k.slice(1)] + ' is empty.'); });
  if (ta && !publisher.photo) problems.push('TITLES-ADMIN ' + S.adminPhoto + ' is empty.');

  const navBuilt = await siteNav(run, env, tItem, ta, title, publisher, current);   // v1.0.163
  navBuilt.problems.forEach(p => problems.push(p));
  const nav = navBuilt.nav, navSource = navBuilt.navSource, sectionsList = navBuilt.sections;
  const labLog = [];                                                              // v1.0.217: one sponsor phrase
  const lab = await paidLabelOf(pfd, afd[JOIN.title.tokens], labLog);
  labLog.forEach(p => problems.push('Sponsor label: ' + p));
  return { ok: true, title, design, publisher, current, nav, navSource, sections: sectionsList,   // v1.0.162 sections
           labels: { sponsored: lab.words, sponsoredFrom: lab.from },                       // v1.0.217
           form: { siteKey: String(env.TURNSTILE_SITE_KEY || '') }, problems };
}

// v1.0.102 — /site?issue=<NEWSLETTER slug>. See the v1.0.102 header.
const SITE_ISSUE_FIELDS = { legacy: 'uses-legacy' };                       // HC-P-CB-13
async function buildIssueSite(run, slug, env) {
  const C = run.cfg.collections;
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const exact = list => (list || []).filter(n => !n.isArchived && String(fdOf(n).slug || '').toLowerCase() === slug);
  let hits = run.siteD1 ? [] : exact(((await run.wf('/collections/' + C.newsletter + '/items/live?slug=' + encodeURIComponent(slug) + '&limit=10')) || {}).items);   // v1.0.195: "d1" finds it in the published list
  if (!hits.length) hits = exact(await run.listAll(C.newsletter));
  if (!hits.length) throw httpErr(404, 'No published NEWSLETTER has the slug "' + slug + '".');
  const nl = hits[0], nfd = fdOf(nl);
  const taId = refId(nfd[JOIN.newsletter.title]);
  if (!taId) throw httpErr(409, 'NEWSLETTER "' + (nfd.name || slug) + '" has no TITLES-ADMIN reference (' + JOIN.newsletter.title + ').');
  const keep = run.live; run.live = false;
  let ta, schema;
  try { [ta, schema] = await Promise.all([run.getItem('TITLES-ADMIN', C.titles, taId), run.cachedSchema('NEWSLETTER', C.newsletter)]); }
  finally { run.live = keep; }
  const taSlug = String(fdOf(ta).slug || '').toLowerCase();
  if (!taSlug) throw httpErr(409, 'NEWSLETTER "' + (nfd.name || slug) + '" points at a TITLES-ADMIN item that was not found.');
  const site = await buildSite(run, taSlug, env);
  const hasField = !!(((schema && schema.fields) || []).find(f => f.slug === SITE_ISSUE_FIELDS.legacy));
  const legacy = hasField ? nfd[SITE_ISSUE_FIELDS.legacy] === true : null;
  const hasWeb = String(nfd[JOIN.publish.html.web] || '').trim().length > 0;
  if (!hasField) site.problems.push('NEWSLETTER has no field with the slug ' + SITE_ISSUE_FIELDS.legacy + '.');
  if (legacy === false && !hasWeb) site.problems.push('NEWSLETTER "' + (nfd.name || slug) + '": ' + SITE_ISSUE_FIELDS.legacy +
    ' is off and ' + JOIN.publish.html.web + ' is empty, so its page has nothing to show.');
  site.issue = {
    slug, url: paths.newsletter + nfd.slug,
    id: String(nl.id || ''),                                                     // v1.0.187: the NEWSLETTER item id (collector)
    no: String(nfd['issue-no'] == null ? '' : nfd['issue-no']).trim(),
    date: styleDate(nfd[JOIN.publish.issueDate] || '', await dateStyleForAdmin(run, taId), false),   // v1.0.117: the title's date style, full month
    legacy, hasWeb,
  };
  if (!site.issue.no) site.problems.push('NEWSLETTER "' + (nfd.name || slug) + '" issue-no is empty.');
  return site;
}

// v1.0.103 — /site?article=<ARTICLES slug>. See the v1.0.103 header.
// v1.0.112 — the franchise page: the title's /site plus site.franchise.
const FRANCHISE_MAX = 60;                                                       // HC-P-CB-31
const FRANCHISE_DEK_WORDS = 40;                                                 // v1.0.114, HC-P-CB-35
const FRANCHISE_DESC = 'franchise-description';                                 // v1.0.114, HC-P-CB-34 (PRODUCT LIBRARY)
const FRANCHISE_MASCOT = 'franchise-mascot';                                     // v1.0.115, HC-P-CB-38 (PRODUCT LIBRARY, image)
const FRANCHISE_WORDMARK = 'franchise-wordmark';                                 // v1.0.115, HC-P-CB-38 (PRODUCT LIBRARY, image)
const FRANCHISE_BAND = 'band-colour';                                            // v1.0.115, HC-P-CB-38 (PRODUCT LIBRARY, colour)
function imgUrl(v) { return String((v && typeof v === 'object') ? (v.url || '') : (v || '')).trim(); }   // v1.0.115: Webflow image field or plain URL
async function buildFranchiseSite(run, plSlug, key, env) {
  const C = run.cfg.collections, F = JOIN.pageFrame, B = JOIN.block;
  const MR = await mediaRecipeMap(run);   // v1.0.167
  const paths = Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {});
  const staged = async collId => { const keep = run.live; run.live = false;
    try { return await run.listAll(collId); } finally { run.live = keep; } };
  const schemaOf = async (name, id) => { const keep = run.live; run.live = false;
    try { return await run.cachedSchema(name, id); } finally { run.live = keep; } };
  const isRef = f => /reference/i.test(String((f && f.type) || ''));
  const refTo = (schema, collId) => ((schema && schema.fields) || []).find(f => isRef(f) && f.validations && f.validations.collectionId === collId);

  const [plRows, plSchema, secRows, secSchema] = await Promise.all([
    staged(C.franchises), schemaOf('franchises', C.franchises), staged(C.sections), schemaOf('sections', C.sections)]);
  const pl = plRows.find(p => !p.isArchived && String(fdOf(p).slug || '').toLowerCase() === plSlug);
  if (!pl) throw httpErr(404, 'No PRODUCT LIBRARY item has the slug "' + plSlug + '".');
  const pfd = fdOf(pl), plOpts = optionMaps(plSchema);

  // The title.
  let titleKey = key, taIdWanted = null;
  if (!titleKey) {
    const tf = refTo(plSchema, C.titles);
    taIdWanted = tf ? (refIds(pfd[tf.slug])[0] || null) : null;
    if (!taIdWanted) throw httpErr(409, 'PRODUCT LIBRARY "' + plSlug + '" names no title (no ?title= and its TITLES-ADMIN reference is empty).');
    const tas = await staged(C.titles);
    const taRow = index(tas).get(taIdWanted);
    titleKey = taRow ? String(fdOf(taRow).slug || '').toLowerCase() : '';
    if (!titleKey) throw httpErr(409, 'PRODUCT LIBRARY "' + plSlug + '": its TITLES-ADMIN reference points at an item with no slug.');
  }
  const site = await buildSite(run, titleKey, env);
  const found = await findSiteTitle(run, titleKey);
  const taIdStr = found.ta ? found.ta.id : null;
  const dStyle = await dateStylePrefix(run, found.tItem);   // v1.0.117
  if (!taIdStr) throw httpErr(409, 'TITLES "' + titleKey + '" has no TITLES-ADMIN reference, so its articles cannot be found.');

  // The SECTIONS rows that point at this franchise (and at this title when SECTIONS names one).
  const pf = refTo(secSchema, C.franchises), st = refTo(secSchema, C.titles);
  const secs = secRows.filter(s => { const sf = fdOf(s);
    return pf && refId(sf[pf.slug]) === pl.id && (!st || !refIds(sf[st.slug]).length || refIds(sf[st.slug]).includes(taIdStr)); });
  const secIds = secs.map(s => s.id), secOpts = optionMaps(secSchema);
  const sfd = fdOf(secs[0]);
  const fmtName = String(optName(plOpts, 'article-format', pfd['article-format']) || '').toLowerCase();
  const format = /themed/.test(fmtName) ? 'TS' : /feature/.test(fmtName) ? 'FA' : fmtName ? '' :
    (String(optName(secOpts, JOIN.sections.type, sfd[JOIN.sections.type]) || '').trim().split(/\s+/)[0] || '').toUpperCase().replace(/[^A-Z]/g, '');
  const franchise = { slug: plSlug, name: String(pfd.name || sfd.name || pfd['short-name'] || '').trim(),   // v1.0.204: the product's Name first
                      format: format === 'TS' || format === 'FA' ? format : '',
                      art: ucSized(sfd['section-art'] || pfd['ulc-section-image-link'] || '', ASM.uc.art),   // v1.0.192 sized
                      description: String(pfd[FRANCHISE_DESC] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),   // v1.0.114
                      mascot: ucSizedImg(pfd[FRANCHISE_MASCOT], ASM.uc.logo), wordmark: ucSizedImg(pfd[FRANCHISE_WORDMARK], ASM.uc.art),   // v1.0.115; v1.0.192 sized
                      bandColor: String(pfd[FRANCHISE_BAND] || '').trim(),                                                    // v1.0.115
                      sponsor: null, articles: [], count: 0 };
  if (!secIds.length) site.problems.push('PRODUCT LIBRARY "' + plSlug + '" has no SECTIONS row in this title, so the page lists no articles.');

  // The articles: published, in one of those sections, newest edition in this title.
  const [arts, nls, plans] = await Promise.all([run.listAll(C.articles), run.listAll(C.newsletter), staged(C.plan)]);
  const planBy = index(plans), nlBy = index(nls.filter(n => !n.isArchived));
  const edition = n => {
    if (!n) return null;
    const fd = fdOf(n), plan = planBy.get(refId(fd[JOIN.newsletter.plan]));
    const date = fd[JOIN.publish.issueDate] || '';
    return { id: n.id, plan: plan ? plan.id : null, ta: refId(fd[JOIN.newsletter.title]),
             no: String(fd['issue-no'] == null ? '' : fd['issue-no']).trim(),
             date: styleDate(date, dStyle, true), t: new Date(date || 0).getTime() || 0,   // v1.0.117: the title's date style, short month
             year: date ? String(new Date(date).getUTCFullYear()) : '' };   // v1.0.114
  };
  const rows = [];
  arts.forEach(a => {
    if (a.isArchived || a.isDraft) return;
    const fd = fdOf(a);
    if (!secIds.includes(refId(fd[JOIN.article.section])) || !fd.name || !fd.slug) return;
    const e = edition(nlBy.get(refId(fd[F.latest])) || nlBy.get(refId(fd[F.articleNl])));
    if (!e || e.ta !== taIdStr) return;
    rows.push({ id: a.id, name: String(fd.name).trim(), url: paths.article + fd.slug,
                image: cardImage(MR, fd),   // v1.0.167 the Wide frame   // v1.0.123 sized
                no: e.no, date: e.date, t: e.t, plan: e.plan, year: e.year,
                dek: firstWords(fd['post-summary'], FRANCHISE_DEK_WORDS) });   // v1.0.114
  });
  rows.sort((a, b) => b.t - a.t || a.name.localeCompare(b.name));
  franchise.count = rows.length;

  // v1.0.117 · the standing sponsor wins; else the newest edition whose block carrying one of these articles has a sponsor.
  // v1.0.193 · the standing sponsor is the live Franchise Sponsor sale on this title (ix-sales), not a PRODUCT LIBRARY field
  const fromSales = await salesSponsors(env, taIdStr, site.problems);
  const saleHit = (fromSales || []).find(sp => sp.franchiseId === pl.id) || null;
  const standingId = saleHit ? saleHit.customerId : null;
  if (fromSales && !saleHit) site.problems.push('No live Franchise Sponsor sale for "' + (franchise.name || pl.id) + '" on this title this month (ix-sales), so it is not sponsored.');   // v1.0.219
  if (standingId || rows.length) {
    let custId = standingId;
    if (false) {                                          // v1.0.218: the sale only, no story fallback
      const blocks = await staged(C.blocks);
      const ids = rows.map(r => r.id);
      const byPlan = new Map();
      blocks.forEach(b => { const bf = fdOf(b); const p = refId(bf[B.plan]);
        if (p && refId(bf[B.sponsor]) && refIds(bf[B.article]).some(id => ids.includes(id))) byPlan.set(p, refId(bf[B.sponsor])); });
      const hit = rows.find(r => r.plan && byPlan.has(r.plan));
      custId = hit ? byPlan.get(hit.plan) : null;
    }
    if (custId) {
      const [custs, ads] = await Promise.all([staged(C.customers), run.listAll(C.ads)]);
      const e = siteCustEntry(custId, { adBy: index(ads.filter(x => !x.isArchived)), custBy: index(custs) });   // v1.0.151: current banner
      if (!e.banner) site.problems.push('The franchise sponsor has no current banner (CUSTOMERS ' + CURRENT_ADS.shapes.banner.pointer + '), so no sponsor banner shows.');
      const sp = { name: e.advertiser, ad: e.banner, link: e.link,
                   customerId: custId, adId: e.banner ? e.adId : null };   // v1.0.146, as the article's
      if (sp.name || sp.ad) { sp.source = standingId ? 'sale' : 'issue'; franchise.sponsor = sp; }   // source v1.0.193
    }
  }
  franchise.articles = rows.slice(0, FRANCHISE_MAX).map(r => ({ name: r.name, url: r.url, image: r.image, no: r.no, date: r.date, year: r.year, dek: r.dek }));   // year, dek v1.0.114
  site.franchise = franchise;
  return site;
}

async function buildArticleSite(run, slug, env) {
  const C = run.cfg.collections;
  const page = await buildArticlePage(run, slug);
  let site = null, via = '';
  if (page.tid) {                                         // a · the article's TITLES reference
    try { site = await buildSite(run, page.tid, env); via = 'TITLES'; }
    catch (e) { if (!e || e.status !== 404) throw e; }
  }
  if (!site && page.ta) {                                 // b · its newest edition's TITLES-ADMIN
    const keep = run.live; run.live = false;
    let ta = null;
    try { ta = await run.getItem('TITLES-ADMIN', C.titles, page.ta); } finally { run.live = keep; }
    const taSlug = String(fdOf(ta).slug || '').toLowerCase();
    if (taSlug) { site = await buildSite(run, taSlug, env); via = 'TITLES-ADMIN'; }
  }
  if (!site) throw httpErr(409, 'ARTICLES "' + slug + '" has no TITLES reference, and none of its newsletters names a title.');
  if (via === 'TITLES-ADMIN') site.problems.push('ARTICLES "' + slug + '": its TITLES reference is empty; the title was found from its newest newsletter.');
  if (!page.latest) site.problems.push('ARTICLES "' + slug + '": ' + JOIN.pageFrame.latest + ' and ' + JOIN.pageFrame.articleNl +
    ' are both empty or unpublished, so the plate has no issue line.');
  site.article = { slug, latest: page.latest, franchise: page.franchise, sponsor: page.sponsor, more: page.more, missed: page.missed || [], byline: page.byline,
                   format: page.format, formatFrom: page.formatFrom, paid: page.paid, gallery: page.gallery, treatment: page.treatment, warnings: page.warnings,
                   image: page.image };   // image v1.0.125   // byline v1.0.104; format, paid, gallery, warnings v1.0.105
  site.article.sponsor = null;                            // v1.0.218: the franchise's current sale, else not sponsored
  if (page.plId && !(page.paid && page.paid.name)) {
    const taId = site.title && site.title.adminId;
    const fromSales = taId ? await salesSponsors(env, taId, site.problems) : null;
    const hit = (fromSales || []).find(sp => sp.franchiseId === page.plId) || null;
    if (fromSales && !hit) site.problems.push('No live Franchise Sponsor sale for "' + ((page.franchise && page.franchise.name) || page.plId) + '" on this title this month (ix-sales), so it is not sponsored.');   // v1.0.219
    if (hit && hit.customerId) {
      const keep = run.live; run.live = false;
      let custs = [], ads = [];
      try { [custs, ads] = await Promise.all([run.listAll(C.customers), run.listAll(C.ads)]); } finally { run.live = keep; }
      const ce = siteCustEntry(hit.customerId, { adBy: index(ads.filter(a => !a.isArchived)), custBy: index(custs) });
      if (!ce.banner) site.problems.push('The franchise sponsor has no current banner (CUSTOMERS ' + CURRENT_ADS.shapes.banner.pointer + '), so no sponsor banner shows.');
      const sp = { name: ce.advertiser, ad: ce.banner, link: ce.link, customerId: hit.customerId, adId: ce.banner ? ce.adId : null, source: 'sale' };
      if (sp.name || sp.ad) site.article.sponsor = sp;
    }
  }
  if (page.paid) {                                        // v1.0.214: the paid label, as the email's
    const problems = [];
    let ta = null, pub = null;
    const keep = run.live; run.live = false;
    try {
      const taId = site.title && site.title.adminId;
      if (taId) { try { ta = await run.getItem('TITLES-ADMIN', C.titles, taId); } catch (e) { ta = null; } }
      const pid = ta ? refId(fdOf(ta)[JOIN.title.publisher]) : null;
      if (pid && /^[0-9a-f]{24}$/.test(C.publishers || '')) { try { pub = await run.getItem('PUBLISHERS', C.publishers, pid); } catch (e) { pub = null; } }
    } finally { run.live = keep; }
    if (!ta) problems.push('the title has no TITLES-ADMIN record, so the label cannot be read.');
    else if (!pub) problems.push('TITLES-ADMIN "' + (fdOf(ta).name || '') + '" has no PUBLISHERS record; the platform label is used.');
    const lab = ta ? await paidLabelOf(fdOf(pub), fdOf(ta)[JOIN.title.tokens], problems) : { words: '', from: 'none' };
    site.article.paid = Object.assign({}, page.paid, { label: lab.words, labelFrom: lab.from });
    problems.forEach(p => site.problems.push('Paid label: ' + p));
  }
  return site;
}

// v1.0.101 — { <collection slug>: { href } | { why } }: this title's page in
// each wanted collection. See the v1.0.101 header.
async function sitePageLinks(run, wanted, tItem, ta) {
  const C = run.cfg.collections, out = {};
  const keep = run.live;
  const meta = async id => { run.live = false; try { return await run.cachedSchema('collection', id); } catch (e) { return null; } };
  try {
    // 1 · Reference fields on TITLES and TITLES-ADMIN.
    const owners = [[tItem, C.titlesSite], [ta, C.titles]].filter(x => x[0]);
    for (const [item, collId] of owners) {
      const sch = await meta(collId);
      for (const f of ((sch && sch.fields) || [])) {
        const target = f.validations && f.validations.collectionId;
        if (!target || !/reference/i.test(f.type || '')) continue;
        const ref = fdOf(item)[f.slug];
        const id = Array.isArray(ref) ? ref[0] : ref;
        if (!id) continue;
        const tm = await meta(target);
        const cslug = String((tm && tm.slug) || '').toLowerCase();
        if (!wanted.includes(cslug) || (out[cslug] && out[cslug].href)) continue;
        run.live = true;
        const it = await run.getItem(cslug, target, id).catch(() => null);
        const islug = it && !it.isArchived && fdOf(it).slug;
        if (islug) out[cslug] = { href: '/' + cslug + '/' + islug };
      }
    }
    // 2 · Items in the wanted collection that point at this title.
    const left = wanted.filter(w => !(out[w] && out[w].href));
    if (left.length) {
      let colls = null, note = '';
      run.live = false;
      try {
        const sites = await run.cached('sites', () => run.wf('/sites'), 'sites');
        colls = [];
        for (const st of ((sites && sites.sites) || [])) {
          const r = await run.cached('sitecolls:' + st.id, () => run.wf('/sites/' + st.id + '/collections'), 'collections');
          ((r && r.collections) || []).forEach(c => colls.push(c));
        }
      } catch (e) { note = 'the Webflow token cannot list the site\'s collections (' + ((e && e.message) || e) + ').'; }
      const ids = [tItem && tItem.id, ta && ta.id].filter(Boolean);
      const has = v => Array.isArray(v) ? v.some(x => ids.includes(x)) : ids.includes(v);
      for (const w of left) {
        const coll = colls && colls.find(c => String(c.slug || '').toLowerCase() === w);
        if (!coll) { out[w] = { why: note || 'no Webflow collection has the slug "' + w + '".' }; continue; }
        run.live = true;
        let items = [];
        try { items = await run.listAll(coll.id); } catch (e) { out[w] = { why: 'the ' + (coll.displayName || w) + ' collection could not be read.' }; continue; }
        const hits = items.filter(it => !it.isArchived && !it.isDraft && Object.values(fdOf(it)).some(has));
        if (hits.length === 1 && fdOf(hits[0]).slug) out[w] = { href: '/' + w + '/' + fdOf(hits[0]).slug };
        else out[w] = { why: hits.length ? 'more than one ' + (coll.displayName || w) + ' item points at this title: ' +
          hits.map(h => fdOf(h).name || h.id).join(', ') + '.' : 'no published ' + (coll.displayName || w) + ' item points at this title.' };
      }
    }
  } finally { run.live = keep; }
  return out;
}

// POST /form · Contact (S2). Body: JSON sent as text/plain (no preflight).
async function formRoute(env, ctx, request) {
  const bad = (status, error, code) => siteOut({ ok: false, error, code: code || 'error', version: VERSION }, status);
  if (!env.TURNSTILE_SECRET) return bad(500, 'TURNSTILE_SECRET is not set on this Worker.', 'setup');
  if (!env.RESEND_API_KEY) return bad(500, 'RESEND_API_KEY is not set on this Worker.', 'setup');
  if (!env.MAIL_FROM_DOMAIN) return bad(500, 'MAIL_FROM_DOMAIN is not set on this Worker.', 'setup');
  if (!env.IX_KV) return bad(500, 'IX_KV is not bound, so sends cannot be counted.', 'setup');
  let b;
  try { b = JSON.parse(await request.text()); } catch (e) { return bad(400, 'The form body is not JSON.'); }
  const v = k => String((b && b[k]) == null ? '' : b[k]).trim();
  if (!FORM.kinds.includes(v('kind'))) return bad(400, 'Unknown form kind.');
  if (v('website')) return bad(400, 'Turned away.', 'guard');                          // honeypot
  if (!(Number(b.elapsed) >= FORM.minMs)) return bad(400, 'Sent too quickly.', 'guard');
  const f = {};
  for (const k of Object.keys(FORM.max)) { f[k] = v(k); if (f[k].length > FORM.max[k]) return bad(400, 'The ' + k + ' field is too long.', 'input'); }
  const isSub = v('kind') === 'subscribe';                                              // v1.0.150
  if (!isSub && !f.name) return bad(400, 'Please give your name.', 'input');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) return bad(400, 'Please give a working email address.', 'input');
  if (isSub && !/^\d{5}$/.test(f.zip)) return bad(400, 'Please give a 5-digit zip code.', 'input');
  if (!isSub && !f.message) return bad(400, 'Please write a message.', 'input');
  const key = v('title').toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(key)) return bad(400, 'Missing or malformed title.');

  // Turnstile.
  const ip = request.headers.get('CF-Connecting-IP') || '';
  let ts;
  try {
    const fd = new FormData();
    fd.append('secret', env.TURNSTILE_SECRET); fd.append('response', v('token')); if (ip) fd.append('remoteip', ip);
    ts = await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: fd })).json();
  } catch (e) { return bad(502, 'The bot check could not be reached.', 'guard'); }
  if (!ts || !ts.success) return bad(403, 'The bot check did not pass. Please try again.', 'guard');

  // Five sends an hour per address.
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(f.email.toLowerCase()))))
    .map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
  const rk = 'form-rate:' + hash;                                                          // HC-P-CB-8
  let count = 0;
  try { count = Number(await env.IX_KV.get(rk)) || 0; } catch (e) {}
  if (count >= FORM.perHour) return bad(429, 'Too many messages from this address. Please try again in an hour.', 'rate');

  // Where it goes: the title's publisher.
  const cfg = await loadConfig(env, false);
  if (!cfg) return bad(500, 'IX_CONFIG is missing or is not valid JSON.', 'setup');
  const run = new Run(env, ctx, cfg, false);
  run.live = true;
  await siteSwitch(env, run);                                                   // v1.0.195
  let site;
  try { site = await run.cached('site:' + key, () => buildSite(run, key, env), 'site'); }
  catch (e) { return bad((e && e.status) || 502, (e && e.message) || String(e), 'setup'); }
  let P = site.publisher || {}, T = site.title || {};

  // v1.0.150 · Subscribe: hand it to the subscribe scenario with the body it already reads.
  if (isSub) {
    if (!T.adminId) {                                    // a kept copy of /site from before v1.0.150
      try { site = await buildSite(run, key, env); P = site.publisher || {}; T = site.title || {}; }
      catch (e) { return bad((e && e.status) || 502, (e && e.message) || String(e), 'setup'); }
    }
    if (!T.adminId) return bad(500, 'This publication has no TITLES-ADMIN record, so the subscriber cannot be filed.', 'setup');
    try { await env.IX_KV.put(rk, String(count + 1), { expirationTtl: 3600 }); } catch (e) {}
    let st = 0;
    try {
      const r = await fetch(String(env.SUBSCRIBE_HOOK || SUBSCRIBE_HOOK), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: f.email, zip: f.zip, website: '', publisher: P.person || P.name || '',
                               title: T.name || '', title_id: T.adminId }) });
      st = r.status;
    } catch (e) { return bad(502, 'The subscribe service could not be reached.', 'send'); }
    if (!(st >= 200 && st < 300)) return bad(502, 'The subscribe service did not take it (' + st + ').', 'send');
    return siteOut({ ok: true, id: 'subscribe', version: VERSION }, 200);
  }

  if (!P.email) return bad(500, 'This publication has no Business Email on its PUBLISHERS record.', 'setup');
  if (!P.slug) return bad(500, 'This publication\'s PUBLISHERS record has no slug.', 'setup');

  try { await env.IX_KV.put(rk, String(count + 1), { expirationTtl: 3600 }); } catch (e) {}

  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rows = FORM_WORDS.labels.filter(([k]) => f[k]);
  const text = FORM_WORDS.intro(T.name) + '\n\n' + rows.map(([k, l]) => l + ': ' + f[k]).join('\n') +
    '\n\n' + FORM_WORDS.message + ':\n' + f.message + '\n';
  const html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">' +
    '<p>' + esc(FORM_WORDS.intro(T.name)) + '</p><table style="border-collapse:collapse">' +
    rows.map(([k, l]) => '<tr><td style="padding:3px 14px 3px 0;color:#666;white-space:nowrap">' + esc(l) +
      '</td><td style="padding:3px 0">' + esc(f[k]) + '</td></tr>').join('') +
    '</table><p style="margin:18px 0 4px;color:#666">' + esc(FORM_WORDS.message) + '</p><p style="margin:0;white-space:pre-wrap">' +
    esc(f.message) + '</p></div>';
  const fromName = String(P.name || T.name || 'Website').replace(/["<>\r\n]/g, '');
  let sent, status = 0;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: '"' + fromName + '" <' + P.slug + '@' + env.MAIL_FROM_DOMAIN + '>',
        to: [P.email], reply_to: f.email, subject: FORM_WORDS.subject(T.name, f.purpose, f.name), text, html }),
    });
    status = r.status;
    sent = await r.json().catch(() => null);
  } catch (e) { return bad(502, 'The email service could not be reached.', 'send'); }
  if (!(status >= 200 && status < 300) || !sent || !sent.id) {
    return bad(502, 'The email service did not take the message (' + status + (sent && sent.message ? ': ' + sent.message : '') + ').', 'send');
  }
  return siteOut({ ok: true, id: sent.id, to: P.person || P.name, version: VERSION }, 200);
}

async function splashRoute(env, ctx, url) {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json; charset=utf-8',
  };
  const out = (obj, status, maxAge) => new Response(JSON.stringify(obj), {
    status, headers: Object.assign({ 'Cache-Control': maxAge ? 'public, max-age=' + maxAge : 'no-store' }, cors),
  });
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  let cfg;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  const C = cfg.collections || {};
  const n = (url.searchParams.get('n') || '').trim();
  const logo = (url.searchParams.get('logo') || '').trim();
  const legacy = !n && !!logo;                                            // v1.0.6
  const missing = (legacy ? LEGACY_SPLASH_COLLECTIONS : SPLASH_COLLECTIONS)
    .filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  if (!legacy && !/^[0-9a-f]{24}$/.test(n)) return out({ ok: false, error: 'Missing or malformed n (NEWSLETTER id), and no logo.' }, 400);

  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  await siteSwitch(env, run);                                                   // v1.0.195
  try {
    const value = legacy
      ? await run.cached('splashlogo:' + (ucId(logo) || logo), () => buildLegacySplash(run, logo), 'splash')
      : await run.cached('splash:' + n, () => buildSplash(run, n), 'splash');
    return out(Object.assign({}, value, { version: VERSION }), 200, run.ttl);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), version: VERSION }, (e && e.status) || 502);
  }
}

async function buildSplash(run, n) {
  const C = run.cfg.collections;
  const o = run.cfg.options || {};
  const newsletter = await run.getItem('newsletter', C.newsletter, n);
  if (!newsletter) throw httpErr(404, 'n is not in the NEWSLETTER collection.');
  const [titles, titlesSite, publishers, ads] = await Promise.all([
    run.cachedList('titles', C.titles),
    run.cachedList('titlesSite', C.titlesSite),
    run.cachedList('publishers', C.publishers),
    run.cachedList('ads', C.ads),
  ]);
  const nfd = newsletter.fieldData || {};
  const title = byId(titles, refId(nfd[JOIN.newsletter.title]));
  if (!title) throw httpErr(422, 'This NEWSLETTER has no TITLE (sector), or it is not in TITLES-ADMIN.');
  const site = titlesSite.filter(t => refIds((t.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(title.id));
  if (site.length !== 1) throw httpErr(422, (site.length ? 'More than one' : 'No') + ' TITLES item points at TITLES-ADMIN ' + title.id + '.');
  const publisher = byId(publishers, refId((title.fieldData || {})[JOIN.title.publisher]));
  const logo = ucSized((site[0].fieldData || {})[JOIN.splash.logo], ASM.uc.logo);   // v1.0.192 sized
  const look = await splashColors(title, site[0], publisher);             // v1.0.6; TITLES item v1.0.87; publisher brand v1.0.231

  const paidAd = ucSized(nfd[JOIN.splash.paidAd], ASM.uc.ad);   // v1.0.192 sized
  if (paidAd) {
    return Object.assign({ ok: true, source: 'paid', logo, ads: [paidAd], ad: paidAd, ad2: '', house: false,
             su: String(nfd[JOIN.splash.paidGo] || ''), sn: String(nfd[JOIN.splash.paidName] || '') }, look);
  }

  if (!o.houseKindSplash) {
    return Object.assign({ ok: true, source: 'none', logo, ads: [], ad: '', ad2: '', su: '', sn: '', house: false,
             warning: 'IX_CONFIG.options.houseKindSplash is not set.' }, look);
  }
  const houses = houseSplashRows(ads, title.id, o.houseKindSplash);         // v1.0.213: up to two rows, oldest first
  if (houses.length) {
    const f = houses[0].row.fieldData || {};
    const pics = houses.map(x => ucSized(x.picture, ASM.uc.ad));
    return Object.assign({ ok: true, source: 'house', logo, ads: pics, ad: pics[0], ad2: pics[1] || '', house: true,
             su: String(f[JOIN.ad.redirectLink] || ''),
             sn: String(((publisher && publisher.fieldData) || {}).name || '') }, look);
  }
  return Object.assign({ ok: true, source: 'none', logo, ads: [], ad: '', ad2: '', su: '', sn: '', house: false }, look);
}

// v1.0.6 — legacy long links (106): colours only, matched by the logo.
async function buildLegacySplash(run, logo) {
  const C = run.cfg.collections;
  const [titles, titlesSite] = await Promise.all([
    run.cachedList('titles', C.titles),
    run.cachedList('titlesSite', C.titlesSite),
  ]);
  const want = ucId(logo) || logo;
  const same = (v) => { const s = String(v || '').trim(); return !!s && (ucId(s) || s) === want; };
  const ids = new Set();
  titles.forEach(t => { if (same((t.fieldData || {})[JOIN.title.legacySplashLogo])) ids.add(t.id); });
  titlesSite.forEach(t => {
    const f = t.fieldData || {};
    if (same(f[JOIN.splash.logo])) refIds(f[JOIN.titleSite.titleAdmin]).forEach(id => ids.add(id));
  });
  if (ids.size !== 1) throw httpErr(422, (ids.size ? 'More than one title' : 'No title') + ' has this logo.');
  const title = byId(titles, [...ids][0]);
  if (!title) throw httpErr(422, 'The TITLES item for this logo points at a TITLES-ADMIN record that does not exist.');
  const site = titlesSite.filter(t => refIds((t.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(title.id));   // v1.0.87
  return Object.assign({ ok: true, source: 'legacy' }, await splashColors(title, site.length === 1 ? site[0] : null));
}

// v1.0.6 — the title's splash colours from its tokens file chain.
// v1.0.7 — and its splash times, from the same read.
// Never throws: a problem gives colors (or timing) null with colorsError
// (or timingError), so the logo and any sold ad are still answered.
async function splashColors(title, siteItem, publisher) {
  const file = String((title.fieldData || {})[JOIN.title.tokens] || '').trim();
  if (!file) {
    const why = 'TITLES-ADMIN ' + title.id + ' has no ' + JOIN.title.tokens + '.';
    return { colors: null, colorsError: why, timing: null, timingError: why };
  }
  const problems = [];
  const tokens = await loadTokens(file, problems, splashTitleTokens(siteItem, publisher));   // v1.0.87; v1.0.231 brand
  if (!tokens) return { colors: null, colorsError: problems.join(' '), timing: null, timingError: problems.join(' ') };
  const out = { colorsFrom: file };

  const colors = {}, cBad = [];
  Object.keys(SPLASH_COLOR_TOKENS).forEach(k => {
    const name = SPLASH_COLOR_TOKENS[k];
    const v = String(tokens[name] || '').trim();
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) colors[k] = v;
    else cBad.push(name + (v ? ' is not a hex colour (' + v + ').' : ' is missing.'));
  });
  if (cBad.length) { out.colors = null; out.colorsError = file + ': ' + cBad.join(' '); }
  else out.colors = colors;

  const timing = {}, tBad = [];
  Object.keys(SPLASH_TIME_TOKENS).forEach(k => {
    const name = SPLASH_TIME_TOKENS[k];
    const v = String(tokens[name] == null ? '' : tokens[name]).trim();
    const n = Number(v);
    if (/^[0-9]+$/.test(v) && n >= 1000 && n <= 20000) timing[k] = n;
    else tBad.push(name + (v ? ' is not whole milliseconds from 1000 to 20000 (' + v + ').' : ' is missing.'));
  });
  if (tBad.length) { out.timing = null; out.timingError = file + ': ' + tBad.join(' '); }
  else {
    Object.keys(SPLASH_TIME_TOKENS_OPT).forEach(k => {                        // v1.0.213: optional, same range
      const v = String(tokens[SPLASH_TIME_TOKENS_OPT[k]] == null ? '' : tokens[SPLASH_TIME_TOKENS_OPT[k]]).trim();
      if (/^[0-9]+$/.test(v) && Number(v) >= 500 && Number(v) <= 20000) timing[k] = Number(v);
    });
    out.timing = timing;
  }
  return out;
}

// v1.0.6 — the render Worker's token merge: the title file, then each file
// it extends; merged platform, publisher, ..., title; '@name' followed.
// Any file that cannot be read: null, with the reason in problems.
async function loadTokens(titleFile, problems, overrides) {
  const get = async (f) => {
    try {
      const r = await fetch(TOKENS_CDN(f), { cf: { cacheTtl: 300, cacheEverything: true } });
      if (!r.ok) { problems.push('Token file ' + f + ' answered HTTP ' + r.status + '.'); return null; }
      return await r.json();
    } catch (e) { problems.push('Token file ' + f + ' could not be read: ' + String(e) + '.'); return null; }
  };
  const top = await get(titleFile);
  if (!top) return null;
  const parents = Array.isArray(top.extends) ? top.extends : [];
  const layers = await Promise.all(parents.map(get));
  if (layers.some(l => !l)) return null;
  const merged = {};
  [...layers, top].forEach(layer => Object.keys(layer).forEach(k => {
    if (k !== 'extends' && !k.startsWith('_')) merged[k] = layer[k];
  }));
  if (overrides) Object.keys(overrides).forEach(k => { merged[k] = overrides[k]; });   // v1.0.87: TITLES beats the files
  const out = {};
  const walk = (k, seen) => {
    if (Object.prototype.hasOwnProperty.call(out, k)) return out[k];
    const v = merged[k];
    // v1.0.87 — mix(a, b, p): a with p% of b, as the render Worker works it out
    const mm = typeof v === 'string' ? MIX_RE.exec(v.trim()) : null;
    if (mm) {
      const arg = (a) => {
        if (!a.startsWith('@')) return a;
        const ref = a.slice(1);
        if (seen.has(ref) || !Object.prototype.hasOwnProperty.call(merged, ref)) return '';
        return walk(ref, new Set([...seen, ref]));
      };
      return mixTwo(arg(mm[1]), arg(mm[2]), mm[3]);
    }
    if (typeof v !== 'string' || !v.startsWith('@')) return v;
    const ref = v.slice(1);
    if (seen.has(ref) || !Object.prototype.hasOwnProperty.call(merged, ref)) return '';
    seen.add(ref);
    return walk(ref, seen);
  };
  Object.keys(merged).forEach(k => { out[k] = walk(k, new Set([k])); });
  return out;
}

// v1.0.214 — the paid article's label (Sponsored Label S1). See the v1.0.214 header.
const PAID_LABEL = { settingsField: 'settings-json', settingsKey: 'labels', entry: 'sponsored', token: 'label-sponsored' };   // HC-P-SL1-1
async function paidLabelOf(pubFd, tokFile, problems) {
  let words = '', from = 'none';
  const raw = String((pubFd || {})[PAID_LABEL.settingsField] || '').trim();
  if (raw) {
    let j = null;
    try { j = JSON.parse(raw); }
    catch (e) { problems.push('PUBLISHERS ' + PAID_LABEL.settingsField + ' is not valid JSON, so the publisher\'s paid label is not read.'); }
    const l = (j && typeof j === 'object') ? j[PAID_LABEL.settingsKey] : undefined;
    if (l !== undefined && l !== null && (typeof l !== 'object' || Array.isArray(l))) {
      problems.push('PUBLISHERS ' + PAID_LABEL.settingsField + ' "' + PAID_LABEL.settingsKey + '" is not an object, so the publisher\'s paid label is not read.');
    } else if (l && l[PAID_LABEL.entry] !== undefined && l[PAID_LABEL.entry] !== null) {
      if (typeof l[PAID_LABEL.entry] !== 'string') problems.push('PUBLISHERS ' + PAID_LABEL.settingsField + ' ' + PAID_LABEL.settingsKey + '.' + PAID_LABEL.entry + ' is not text, so it is not read.');
      else { const w = l[PAID_LABEL.entry].replace(/\s+/g, ' ').trim(); if (w) { words = w; from = 'publisher'; } }
    }
  }
  if (!words) {
    const file = String(tokFile || '').trim();
    if (!file) problems.push('TITLES-ADMIN ' + JOIN.title.tokens + ' is empty, so the platform paid label (' + PAID_LABEL.token + ') cannot be read.');
    else {
      const tok = await loadTokens(file, problems);
      const w = String((tok && tok[PAID_LABEL.token]) || '').replace(/\s+/g, ' ').trim();
      if (w) { words = w; from = 'platform'; }
      else if (tok) problems.push('The token files from ' + file + ' have no ' + PAID_LABEL.token + ' (it needs a chain ending in ix/email-tokens-v24 or later).');
    }
  }
  return { words, from };
}

// v1.0.214 — both bodies of /assemble carry the paid label in their context.
async function paidLabelOnAssemble(run, data, out) {
  const problems = [];
  const c = (data && data.context) || {};
  const lab = await paidLabelOf(fdOf(c.publisher), fdOf(c.title)[JOIN.title.tokens], problems);
  [out && out.email, out && out.web].forEach(b => {
    if (b && b.context) { b.context.labelSponsored = lab.words; b.context.labelSponsoredFrom = lab.from; }
  });
  const anyPaid = [out && out.email, out && out.web].some(b => b && Array.isArray(b.blocks) && b.blocks.some(x => x && x.x_isPaid));
  if (anyPaid) problems.forEach(p => run.warn('Paid label: ' + p));
}

// v1.0.87 — the title's design values from its TITLES item, as typed.
function titleDesignOf(sfd) {
  const f = sfd || {}, out = {};
  Object.keys(JOIN.titleDesign).forEach(k => {
    const v = f[JOIN.titleDesign[k]];
    out[k] = v == null ? '' : String(typeof v === 'object' && v.url ? v.url : v).trim();
  });
  return out;
}

// v1.0.87 — the TITLES colours /splash lays over the token files. Only
// hex values are used; an empty or bad field leaves the files' value.
const SPLASH_TITLE_TOKENS = { main: 'ink', accent: 'accent', highlight: 'highlight', paper: 'paper',
                              text: 'text', accent2: 'accent-2', footer: 'end-bg' };
function splashTitleTokens(siteItem, publisher) {
  if (!siteItem) return null;
  const t = brandResolve(siteItem.fieldData, publisher ? publisher.fieldData : null, null).values, out = {};   // v1.0.231
  Object.keys(SPLASH_TITLE_TOKENS).forEach(k => { const hx = toHex(t[k]); if (hx) out[SPLASH_TITLE_TOKENS[k]] = hx; });   // v1.0.88
  return Object.keys(out).length ? out : null;
}

// v1.0.88 — any CSS colour a field may hold, as #RRGGBB: #rgb, #rrggbb,
// #rrggbbaa, rgb()/rgba(), hsl()/hsla(), comma or space syntax. Alpha is
// dropped (a title colour is solid). Anything else: ''.
function toHex(v) {
  const s = String(v == null ? '' : v).trim().toLowerCase();
  let m = /^#([0-9a-f]{3})$/.exec(s);
  if (m) return '#' + m[1].split('').map((c) => c + c).join('').toUpperCase();
  m = /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/.exec(s);
  if (m) return '#' + m[1].toUpperCase();
  m = /^(rgba?|hsla?)\(\s*([^)]*)\)$/.exec(s);
  if (!m) return '';
  const parts = m[2].replace(/\//g, ' ').split(/[\s,]+/).filter(Boolean);
  if (parts.length < 3) return '';
  const num = (p) => parseFloat(p);
  const hex2 = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  if (m[1].startsWith('rgb')) {
    const ch = parts.slice(0, 3).map((p) => (p.endsWith('%') ? num(p) * 2.55 : num(p)));
    if (ch.some((x) => !isFinite(x))) return '';
    return ('#' + ch.map(hex2).join('')).toUpperCase();
  }
  let h = num(parts[0]); const sat = num(parts[1]) / 100, lit = num(parts[2]) / 100;
  if (/turn$/.test(parts[0])) h *= 360;
  if (/rad$/.test(parts[0])) h = h * 180 / Math.PI;
  if (![h, sat, lit].every(isFinite)) return '';
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * lit - 1)) * sat, x = c * (1 - Math.abs((h / 60) % 2 - 1)), o = lit - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return ('#' + [r, g, b].map((n) => hex2((n + o) * 255)).join('')).toUpperCase();
}

// v1.0.87 — the render Worker's mix (v1.22.0), kept identical.
const MIX_RE = /^mix\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*,\s*([0-9]+(?:\.[0-9]+)?)\s*\)$/i;
function hex6(h) {
  const s = String(h || '').trim();
  let m = /^#([0-9a-f]{6})$/i.exec(s);
  if (m) return m[1];
  m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s);
  return m ? m[1] + m[1] + m[2] + m[2] + m[3] + m[3] : '';
}
function mixTwo(a, b, pct) {
  const x = hex6(a), y = hex6(b);
  const p = parseFloat(pct);
  if (!x || !y || !isFinite(p)) return '';
  const q = Math.max(0, Math.min(100, p)) / 100;
  const c = (h, o) => parseInt(h.slice(o, o + 2), 16);
  return '#' + [0, 2, 4].map(o => Math.round(c(x, o) * (1 - q) + c(y, o) * q)
    .toString(16).padStart(2, '0')).join('').toUpperCase();
}

// v1.0.6 — the Uploadcare id inside a picture address, or ''.
function ucId(u) {
  const m = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i.exec(String(u || ''));
  return m ? m[1].toLowerCase() : '';
}

// ── The issue ───────────────────────────────────────────────

// v1.0.198 — Compile's NL-BLOCKS: the home table for the title with "assemble":"d1", else Webflow's full list (as before).
async function assembleBlocks(run, C, taId) {
  if (run.assembleHome) {
    const ta = /^[0-9a-f]{24}$/.test(taId || '') ? taId : null;
    const rows = await run.d1Home('nl_blocks', ta);
    if (rows) { run.from('NL-BLOCKS', ta ? 'd1 (one title)' : 'd1'); return rows; }
  }
  run.from('NL-BLOCKS', 'webflow');
  return run.listAll(C.blocks);
}
async function buildIssue(run, nlId, parentId) {
  const C = run.cfg.collections;

  // 1. NEWSLETTER first: it names the TITLE and, sometimes, the PLAN.
  const newsletter = await run.getItem('newsletter', C.newsletter, nlId);
  if (!newsletter) throw httpErr(404, 'contextNlId is not in the NEWSLETTER collection.');
  const nfd = newsletter.fieldData || {};
  const planId = parentId === newsletter.id ? refId(nfd[JOIN.newsletter.plan]) : parentId;
  if (!planId) throw httpErr(422, 'This NEWSLETTER has no PUBLICATION PLAN set.');

  // 2. Everything that does not depend on the blocks, at once.
  //    Per-issue reads (PLAN, NL-BLOCKS) are always fresh.
  //    Slow-changing collections are cached lists.
  const [plan, blocksAll, titles, titlesSite, publishers, designs, ads, customers, sections, franchisesAll] =
    await Promise.all([
      run.getItem('plan', C.plan, planId),
      assembleBlocks(run, C, refId(nfd[JOIN.newsletter.title])),             // v1.0.198: the home table on "d1"
      run.cachedList('titles', C.titles),
      run.cachedList('titlesSite', C.titlesSite),
      run.cachedList('publishers', C.publishers),
      run.cachedList('designs', C.designs),
      run.cachedList('ads', C.ads),
      run.cachedList('customers', C.customers),
      run.cachedList('sections', C.sections),
      run.cachedList('franchises', C.franchises),
    ]);
  if (!plan) throw httpErr(404, 'The PUBLICATION PLAN ' + planId + ' is not in the PUBLICATION PLAN collection.');

  const title = byId(titles, refId(nfd[JOIN.newsletter.title]));
  if (!title) throw httpErr(422, 'This NEWSLETTER has no TITLE (sector), or it is not in TITLES-ADMIN.');
  // v1.0.3 — the TITLES item that points at this TITLES-ADMIN record.
  const siteMatches = titlesSite.filter(t => refIds((t.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(title.id));
  if (siteMatches.length !== 1) throw httpErr(422, siteMatches.length
    ? 'More than one TITLES item points at TITLES-ADMIN ' + title.id + ': ' + siteMatches.map(t => t.id).join(', ') + '.'
    : 'No TITLES item points at TITLES-ADMIN ' + title.id + ' (field titles-admin).');
  const titleSite = siteMatches[0];
  const publisher = byId(publishers, refId((title.fieldData || {})[JOIN.title.publisher]));
  if (!publisher) run.warn('The TITLE has no PUBLISHER, or it is not in PUBLISHERS.');

  // 3. This issue's blocks, in Webflow's list order, as 206 filters them.
  const rows = blocksAll.filter(b => refId((b.fieldData || {})[JOIN.block.plan]) === parentId);

  // 4. Parse each block's design-json once. 206 still parses it itself;
  //    the Worker only needs the lists of ids inside it.
  const parsed = rows.map(b => parseDJ((b.fieldData || {})[JOIN.block.designJson], 'block ' + b.id, run));

  // 5. Collect the per-issue ids, then read them by id, in parallel.
  const want = { articles: new Set(), events: new Set(), re: new Set() };
  rows.forEach((b, i) => {
    const fd = b.fieldData || {};
    const dj = parsed[i];
    refIds(fd[JOIN.block.article]).forEach(id => want.articles.add(id));
    eventIdsFor(fd, dj).forEach(id => want.events.add(id));
    reIdsFor(fd, dj).forEach(id => want.re.add(id));
    refIds(fd[JOIN.block.re]).forEach(id => want.re.add(id));
  });
  const [articles, events, reItems, reSchema] = await Promise.all([
    run.getMany('articles', C.articles, [...want.articles]),
    run.getMany('events', C.events, [...want.events]),
    run.getMany('re', C.re, [...want.re]),
    want.re.size ? run.cachedSchema('re', C.re) : Promise.resolve(null),
  ]);
  const reOptions = optionMaps(reSchema);

  // 5b. v1.0.2: the design-json cascade above the block, for sections.
  const titleDJc = parseDJ((title.fieldData || {})[JOIN.title.designJson], 'TITLES-ADMIN', run);
  const planDJc = parseDJ((plan.fieldData || {})[JOIN.plan.designJson], 'PUBLICATION PLAN', run);
  const pubDJc = publisher ? parseDJ((publisher.fieldData || {})[JOIN.publisher.designJson], 'PUBLISHERS', run) : {};
  const blockTypes = run.cfg.blockTypes || {};
  if (!Object.keys(blockTypes).length) run.warn('IX_CONFIG.blockTypes is missing; blocks without an article get no section.');
  const sectionsBy = index(sections);

  // 6. Join.
  const custBy = index(customers);
  const adsBy = index(ads);
  const blocks = rows.map((b, i) => {
    const fd = b.fieldData || {};
    const dj = parsed[i];
    const where = 'block ' + b.id + ' (position ' + fd.position + ')';
    const out = Object.assign({}, b);

    out.design = pick(index(designs), fd[JOIN.block.design], 'DESIGNS', where, run);
    out.ad = pick(adsBy, fd[JOIN.block.ad], 'ADS', where, run);

    const article = pick(articles, fd[JOIN.block.article], 'ARTICLES', where, run);
    out.article = article;
    const afd = (article && article.fieldData) || {};
    out.section = article ? pick(sectionsBy, afd[JOIN.article.section], 'SECTIONS', where, run) : null;
    out.sectionFrom = out.section ? 'article' : null;
    if (!article) {
      // v1.0.2: block, plan, title, publisher
      const label = blockTypes[String(fd[JOIN.block.type] || '')] || '';
      const found = sectionIdFor(label, [['block', dj, true], ['plan', planDJc], ['title', titleDJc], ['publisher', pubDJc]]);
      if (found) {
        out.section = pick(sectionsBy, found.id, 'SECTIONS', where, run);
        out.sectionFrom = out.section ? found.level : null;
      }
    }
    out.author = article ? pick(custBy, afd[JOIN.article.author], 'CUSTOMERS', where, run) : null;

    out.sponsor = pick(custBy, fd[JOIN.block.sponsor], 'CUSTOMERS', where, run);
    // v1.0.173 — paid is the article's: Paid Article on, the buyer is the article's Customer. NL-BLOCKS is-paid is not read.
    out.payer = null;
    if (article && afd[JOIN.article.paid] === true) {
      if (out.author) out.payer = out.author;
      else run.warn(where + ': its article is paid but has no Customer, so no buyer\'s ad prints with it.');
    }

    const reOne = pick(reItems, refIds(fd[JOIN.block.re])[0], 'RE LISTINGS', where, run);
    out.re = reOne;
    out.reAgent = reOne ? pick(custBy, (reOne.fieldData || {})[JOIN.re.agent], 'CUSTOMERS', where, run) : null;

    out.events = eventIdsFor(fd, dj)
      .map(id => pick(events, id, 'EVENTS', where, run)).filter(Boolean);

    out.reListings = reIdsFor(fd, dj)
      .map(id => pick(reItems, id, 'RE LISTINGS', where, run)).filter(Boolean)
      .map(item => Object.assign({}, item, {
        agent: pick(custBy, (item.fieldData || {})[JOIN.re.agent], 'CUSTOMERS', where, run),
        _opt: optionLabels(item, reOptions),
      }));

    out.txaAds = idList(dj && dj.txaAds)
      .map(id => pick(adsBy, id, 'ADS', where, run)).filter(Boolean)
      .map(item => Object.assign({}, item, {
        customer: pick(custBy, (item.fieldData || {})[JOIN.ad.customer], 'CUSTOMERS', where, run),
      }));

    return out;
  });

  // 6b. v1.0.64 — S3 ruling 13: a story in a sponsored section may not sit
  //     inside a group (Around Town). Same sentence as ipp-layout v1.0.35.
  //     HC-P-GI3-1: the words.
  refuseSponsoredInGroup(run, blocks, blockTypes);
  // 6c. v1.0.75 — RT-9 / RT-9a: no compile while a note or a reserved
  //     tile without an article remains.
  await refuseHolds(run, C, blocks);

  // 7. Context. PRODUCT LIBRARY items named anywhere in the design-json
  //    cascade (title, plan, blocks), so 206 can pick its franchise
  //    with the same id expression it uses today.
  const titleDJ = parseDJ((title.fieldData || {})[JOIN.title.designJson], 'TITLES-ADMIN', run);
  const planDJ = parseDJ((plan.fieldData || {})[JOIN.plan.designJson], 'PUBLICATION PLAN', run);
  const franchiseIds = new Set();
  [titleDJ, planDJ, ...parsed].forEach(dj => franchiseIdsIn(dj).forEach(id => franchiseIds.add(id)));
  const franchiseBy = index(franchisesAll);
  const franchises = [...franchiseIds].map(id => {
    const f = franchiseBy.get(id);
    if (!f) run.warn('PRODUCT LIBRARY item ' + id + ' is named in a design-json but does not exist.');
    return f;
  }).filter(Boolean);

  // The banners that print inside an article: each payer's and section sponsor's CURRENT banner
  // (CUSTOMERS current-banner-ad), the same source as the site (v1.0.154). One entry per customer, in the
  // shape 206 reads ({ bannerLink, advertiserId, redirectLink }). No current banner: no entry, and a warning.
  noteAdsSchema(await run.cachedSchema('ads', C.ads));
  const payerIds = new Set(blocks.map(b => b.payer && b.payer.id).filter(Boolean));   // v1.0.173: the paid articles' Customers
  rows.forEach(b => { const sp = refId((b.fieldData || {})[JOIN.block.sponsor]); if (sp) payerIds.add(sp); });   // v1.0.28 sponsors too
  const adByLive = index((ads || []).filter(a => !a.isArchived));
  const activeBannerAds = [];
  payerIds.forEach(cid => {
    const c = custBy.get(cid);
    const r = c ? currentRowsOf(c, adByLive, null).banner : null;
    const link = r ? shapeContent(fdOf(r), 'banner') : '';
    if (!link) { run.warn('"' + (fdOf(c).name || cid) + '" pays for or sponsors a story in this issue but has no current banner (CUSTOMERS ' +
      CURRENT_ADS.shapes.banner.pointer + '), so no banner prints inside that story.'); return; }
    activeBannerAds.push({ bannerLink: link, advertiserId: cid, redirectLink: String(fdOf(r)[JOIN.ad.redirectLink] || '').trim(), adId: String(r.id || '') });   // adId v1.0.187
  });

  // v1.0.131 — each block's franchise: the PRODUCT LIBRARY item its SECTIONS
  //   row points at (the article page's rule), for the franchise band.
  if (/^[0-9a-f]{24}$/.test(C.franchises || '') && /^[0-9a-f]{24}$/.test(C.sections || '')) {
    let plField = null;
    try {
      const secSchema = await run.cachedSchema('sections', C.sections);
      plField = ((secSchema && secSchema.fields) || []).find(f => /reference/i.test(String((f && f.type) || '')) &&
        f.validations && f.validations.collectionId === C.franchises) || null;
    } catch (e) { run.warn('SECTIONS schema could not be read, so newsletter blocks carry no franchise band: ' + String(e && e.message || e)); }
    if (!plField) run.warn('SECTIONS has no reference to PRODUCT LIBRARY, so newsletter blocks carry no franchise band from a section.');
    else blocks.forEach(b => {
      const id = b && b.section ? refId(fdOf(b.section)[plField.slug]) : '';
      const pl = id ? franchiseBy.get(id) : null;
      if (pl) b.franchisePL = pl;
    });
  }

  return {
    context: { newsletter, title, titleSite, publisher: publisher || null, plan, franchises, activeBannerAds,
               fontCatalog: await fontCatalogOf(run.env),   // v1.0.231
               dateStyle: await dateStylePrefix(run, titleSite) },   // v1.0.117
    blocks,
  };
}

// design-json lists, read the way 206 reads them:
//   events   = ifempty(designJson.evEvents; asset-event)
//   listings = ifempty(designJson.reListings; asset-re)
function eventIdsFor(fd, dj) {
  const fromDJ = idList(dj && dj.evEvents);
  return fromDJ.length ? fromDJ : refIds(fd[JOIN.block.events]);
}
function reIdsFor(fd, dj) {
  const fromDJ = idList(dj && dj.reListings);
  return fromDJ.length ? fromDJ : refIds(fd[JOIN.block.re]);
}
// v1.0.2: the first sectionId in the cascade for this block type.
// The block's own design-json may also name a plain sectionId.
function sectionIdFor(label, levels) {
  for (const [level, dj, own] of levels) {
    if (!dj || typeof dj !== 'object') continue;
    if (own && refId(dj.sectionId)) return { id: refId(dj.sectionId), level };
    const t = label && dj.types && dj.types[label];
    if (t && refId(t.sectionId)) return { id: refId(t.sectionId), level };
  }
  return null;
}

function franchiseIdsIn(dj) {
  if (!dj || typeof dj !== 'object') return [];
  const ids = [];
  if (refId(dj.franchiseId)) ids.push(refId(dj.franchiseId));
  if (dj.types && typeof dj.types === 'object') {
    Object.values(dj.types).forEach(t => { if (t && refId(t.franchiseId)) ids.push(refId(t.franchiseId)); });
  }
  return ids;
}

function parseDJ(raw, where, run) {
  if (raw == null || String(raw).trim() === '') return {};
  try {
    const v = JSON.parse(raw);
    return (v && typeof v === 'object') ? v : {};
  } catch (e) {
    run.warn('design-json on ' + where + ' is not valid JSON; 206 will fail on it too.');
    return {};
  }
}

// ── Webflow reads, paced and counted ────────────────────────

const KV_PAGES = ['site', 'article', 'archives', 'directory'];   // v1.0.120: the public answers kept in KV
const STALE_SECONDS = 7 * 24 * 3600;   // v1.0.110, HC-P-CB-28: how long an expired answer may still be served while a rebuild runs
class Run {
  constructor(env, ctx, cfg, fresh, opts) {
    this.env = env; this.ctx = ctx; this.cfg = cfg; this.fresh = fresh;
    this.noWait = !!(opts && opts.noWait);                    // v1.0.168: never sleep on a 429 or 5xx (/release-check)
    this.deadline = (opts && Number(opts.deadline)) || 0;
    this.waitCap = (opts && Number(opts.waitCapMs)) || 0;      // v1.0.169: total wait allowed on a busy Webflow (0 = old waits)
    this.waited = 0; this.waitStart = 0;     // v1.0.168: epoch ms; each Webflow fetch is cut off here
    this.live = cfg.readMode === 'live';
    this.ttl = Number(cfg.cacheSeconds) > 0 ? Number(cfg.cacheSeconds) : 600;
    this.calls = 0; this.retries = 0; this.cachedNames = []; this.warnings = [];
    this.active = 0; this.waiting = []; this.t0 = Date.now();
    this.memo = new Map();   // v1.0.120: one list read and one schema read per collection per request
    this.d1on = !!(opts && opts.d1) && !!env.IX_DB && cfg.readMode !== 'live';   // v1.0.175: the D1 copy, planner routes only
    this.readFrom = {};                                                          // v1.0.175: where each part came from
    this.homeFresh = !!(opts && opts.homeFresh) && this.d1on;                    // v1.0.184: home tables from D1 on fresh=1 too ("d1")
    this.siteD1 = !!(opts && opts.site) && !!env.IX_DB;                          // v1.0.195: public pages on "d1" (siteSwitch sets it too)
    this.noStore = !!(opts && opts.noStore);                                     // v1.0.195: /read-compare keeps no page copy
    this.reads = null; this.siteLive = {};                                       // v1.0.195: meta.reads, meta.siteLive
    this.assembleHome = !!(opts && opts.assembleHome) && !!env.IX_DB;            // v1.0.198: Compile's NL-BLOCKS from D1
    if (cfg.catalogNote) this.warn(cfg.catalogNote);   // v1.0.58, from loadConfig
  }

  warn(msg) { if (!this.warnings.includes(msg)) this.warnings.push(msg); }

  meta(blockCount) {
    return {
      version: VERSION,
      readMode: this.live ? 'live' : 'staged',
      catalogSource: this.cfg.catalogSource || 'none',   // v1.0.58: kv | variable | none
      fresh: this.fresh,
      webflowCalls: this.calls,
      readFrom: this.readFrom,   // v1.0.175
      source: this.sourceOf(),   // v1.0.184
      retries: this.retries,
      cached: this.cachedNames,
      ms: Date.now() - this.t0,
      blockCount,
      warnings: this.warnings,
      ...(this.reads ? { reads: this.reads } : {}),                                // v1.0.195
      ...(Object.keys(this.siteLive).length ? { siteLive: this.siteLive } : {}),   // v1.0.195
    };
  }

  async slot(fn) {
    while (this.active >= PARALLEL) await new Promise(r => this.waiting.push(r));
    this.active++;
    try { return await fn(); }
    finally { this.active--; const next = this.waiting.shift(); if (next) next(); }
  }

  async wf(path, allow404) {
    if (/^\/collections\/[0-9a-f]{24}$/.test(path)) {                     // v1.0.120: a schema is read once per request
      const mk = 'schema:' + path;
      if (!this.memo.has(mk)) { const p = this.wfRaw(path, allow404); this.memo.set(mk, p); p.catch(() => this.memo.delete(mk)); }
      return this.memo.get(mk);
    }
    return this.wfRaw(path, allow404);
  }

  async wfRaw(path, allow404) {
    for (let attempt = 0; ; attempt++) {
      const res = await this.slot(() => {
        this.calls++;
        const init = { headers: { Authorization: 'Bearer ' + this.env.WEBFLOW_TOKEN, 'accept-version': '2.0.0' } };
        if (!this.deadline) return fetch(WF + path, init);
        const left = this.deadline - Date.now();                // v1.0.168: a fetch never outlives the budget
        if (left <= 0) return Promise.reject(busyErr('the time budget ran out before ' + path));
        const ac = new AbortController(), t = setTimeout(() => ac.abort(), left);
        init.signal = ac.signal;
        return fetch(WF + path, init).then(r => { clearTimeout(t); return r; },
          e => { clearTimeout(t); throw (ac.signal.aborted ? busyErr('the time budget ran out on ' + path) : e); });
      });
      if (res.ok) return res.json();
      if (res.status === 404 && allow404) return null;
      if (this.noWait && (res.status === 429 || res.status >= 500)) {   // v1.0.168: answer now, never sleep
        this.retries++;
        throw busyErr('Webflow HTTP ' + res.status + ' on ' + path);
      }
      if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
        this.retries++;
        const ra = Number(res.headers.get('Retry-After'));
        let ms = ra > 0 ? Math.min(ra, 60) * 1000 : 1000 * Math.pow(2, attempt);
        if (this.waitCap) {                                        // v1.0.169: planner reads wait a little, then say busy
          ms = Math.min(ms, PAGE_WAIT_EACH_MS);
          if (!this.waitStart) this.waitStart = Date.now();         // the cap is wall time from the first wait,
          if (Date.now() + ms - this.waitStart > this.waitCap) throw pageBusyErr(res.status, path);   // so parallel reads share it
          this.waited += ms;
        }
        await sleep(ms);
        continue;
      }
      if (this.waitCap && (res.status === 429 || res.status >= 500)) throw pageBusyErr(res.status, path);   // v1.0.169
      const body = await res.text().catch(() => '');
      throw httpErr(res.status === 429 ? 503 : 502,
        'Webflow HTTP ' + res.status + ' on ' + path +
        (res.status === 429 ? ' (rate limit, after ' + MAX_RETRIES + ' retries)' : '') +
        (body ? ' · ' + body.slice(0, 200) : ''));
    }
  }

  async getItem(label, collId, id) {
    if (!id) return null;
    if (this.siteD1) {                                                           // v1.0.195: public pages on "d1"
      const got = await this.siteItem(label, collId, id);
      if (got !== undefined) return got;
    }
    if (this.d1on && !this.fresh) {                                              // v1.0.175: the copy first on an ordinary read
      const hit = await this.d1Item(collId, id);
      if (hit) { this.from(label, 'd1'); return hit; }
    }
    const item = await this.wf('/collections/' + collId + '/items/' + id + (this.live ? '/live' : ''), true);
    if (!item) this.warn(label + ' item ' + id + ' was not found (deleted or unpublished).');
    return item;
  }

  // Map id → item for the ids that exist. Blank ids never reach Webflow.
  async getMany(label, collId, ids) {
    const uniq = [...new Set(ids.filter(Boolean))];
    if (this.d1on && uniq.length) {                                             // v1.0.175: the copy, fresh or not; misses from Webflow
      const got = await this.d1Items(collId, uniq);
      if (got) {
        const m = new Map();
        got.forEach(it => m.set(it.id, it));
        const miss = uniq.filter(id => !m.has(id));
        const more = await Promise.all(miss.map(id => this.wf('/collections/' + collId + '/items/' + id, true).then(it => {
          if (!it) this.warn(label + ' item ' + id + ' was not found (deleted or unpublished).');
          return it;
        })));
        more.forEach(it => { if (it) m.set(it.id, it); });
        this.from(label, miss.length ? 'd1+webflow(' + miss.length + ')' : 'd1');
        return m;
      }
    }
    const items = await Promise.all(uniq.map(id => this.getItem(label, collId, id)));
    const m = new Map();
    items.forEach(it => { if (it) m.set(it.id, it); });
    return m;
  }

  // Every page, or an error. Never a partial list.
  // Webflow's total says how many pages to read at once. A short page is
  // the only thing that ends the list, so a wrong or missing total cannot
  // cut it off.
  async listAll(collId) {
    if (this.siteD1) {                                                           // v1.0.195: public pages on "d1"
      const rows = await this.siteList(collId);
      if (rows) return rows;
      this.from(this.collName(collId), 'webflow');
    }
    const mk = 'list:' + (this.live ? 'L:' : 'S:') + collId;   // v1.0.120
    if (this.memo.has(mk)) return this.memo.get(mk);   // within one request a list is read once, fresh or not
    const p = this.listAllRaw(collId);
    this.memo.set(mk, p);
    p.catch(() => this.memo.delete(mk));
    return p;
  }

  async listAllRaw(collId) {
    const base = '/collections/' + collId + '/items' + (this.live ? '/live' : '') + '?limit=' + PAGE + '&offset=';
    const tooBig = () => httpErr(502, 'Collection ' + collId + ' holds more than ' +
      (PAGE * MAX_PAGES) + ' items, the most this Worker reads. Nothing was answered from part of it.');
    const first = await this.wf(base + 0);
    const pagesOut = [first.items || []];
    const total = Number(first.pagination && first.pagination.total) || 0;
    const planned = Math.ceil(total / PAGE);
    if (planned > MAX_PAGES) throw tooBig();
    const offsets = [];
    for (let p = 1; p < planned; p++) offsets.push(p * PAGE);
    const more = await Promise.all(offsets.map(off => this.wf(base + off).then(r => r.items || [])));
    more.forEach(items => pagesOut.push(items));
    while (pagesOut[pagesOut.length - 1].length === PAGE) {
      if (pagesOut.length >= MAX_PAGES) throw tooBig();
      const r = await this.wf(base + pagesOut.length * PAGE);
      pagesOut.push(r.items || []);
    }
    const seen = new Set();
    return pagesOut.flat().filter(r => (seen.has(r.id) ? false : (seen.add(r.id), true)));
  }

  async cachedList(name, collId) {
    if (this.siteD1) return this.listAll(collId);                               // v1.0.195: D1 needs no cache
    if (this.d1on) {                                                             // v1.0.175: the copy, fresh or not
      const rows = await this.d1List(collId);
      if (rows) { this.from(name, 'd1'); return rows; }
    }
    return this.cached('list:' + collId, () => this.listAll(collId), name);
  }

  async cachedSchema(name, collId) {
    return this.cached('schema:' + collId, () => this.wf('/collections/' + collId), name + ' schema', this.d1on || this.siteD1);   // v1.0.175: cache even on fresh
  }

  // ── v1.0.175 · the D1 copy kept by ix-content (binding IX_DB). Every reader answers null when it cannot answer, and
  //    the caller falls back to Webflow. Rows come back in Webflow's own item shape.
  from(name, where) { this.readFrom[name] = where; }
  // v1.0.184 — 'd1' when every part came from D1 and Webflow was not called, 'webflow' when no part did, else 'mixed'.
  sourceOf() {
    const vals = Object.values(this.readFrom);
    const d1 = vals.filter(v => /^d1/.test(String(v))).length;
    if (!d1) return 'webflow';
    return (d1 === vals.length && !this.calls) ? 'd1' : 'mixed';
  }
  // v1.0.184 — how old the copy is: ix-content's collections table (last_full_check per copied collection, last_change).
  async copyAge() {
    if (!this.env.IX_DB || !Object.values(this.readFrom).some(v => /^d1/.test(String(v)))) return null;
    try {
      const r = await this.env.IX_DB.prepare('SELECT MIN(last_full_check) AS oldest, MAX(last_change) AS newest FROM collections').first();
      const oldest = (r && r.oldest) || null;
      const t = oldest ? Date.parse(oldest) : NaN;
      return { lastFullCheck: oldest, minutes: isNaN(t) ? null : Math.round((Date.now() - t) / 60000), lastWebhookChange: (r && r.newest) || null };
    } catch (e) { return { lastFullCheck: null, minutes: null, lastWebhookChange: null, why: 'ix-content\'s collections table could not be read (' + ((e && e.message) || e) + ').' }; }
  }
  // v1.0.184 — a plan's title from the copy of PUBLICATION PLANS; '' when the copy does not hold the plan.
  async d1TitleOfPlan(planColl, planId) {
    if (!this.d1on || !/^[0-9a-f]{24}$/.test(planColl || '') || !/^[0-9a-f]{24}$/.test(planId || '')) return '';
    try {
      const r = await this.env.IX_DB.prepare('SELECT title_admin_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(planColl, planId).first();
      return (r && /^[0-9a-f]{24}$/.test(r.title_admin_id || '')) ? r.title_admin_id : '';
    } catch (e) { this.d1Err(e); return ''; }
  }
  d1Err(e) { this.warn('The D1 copy could not be read (' + ((e && e.message) || e) + '); Webflow was read instead.'); this.d1on = false; this.siteD1 = false; this.assembleHome = false; return null; }
  copyItem(r) {
    let fd = {}; try { fd = JSON.parse(r.field_data || '{}'); } catch (e) { fd = {}; }
    const o = { id: r.item_id, fieldData: fd, isDraft: !!r.is_draft, isArchived: !!r.is_archived,
             createdOn: r.created_on || null, lastUpdated: r.last_updated || null, lastPublished: r.last_published || null };
    Object.defineProperty(o, 'liveOffAt', { value: r.live_off_at || null, enumerable: false });   // v1.0.195: ix-content v1.2.3, schema v1.3.0
    return o;
  }
  homeItem(r) {
    let fd = {}; try { fd = JSON.parse(r.fields || '{}'); } catch (e) { fd = {}; }
    return { id: r.id, fieldData: fd, isDraft: !!r.is_draft, isArchived: !!r.is_archived,
             createdOn: r.created_at || null, lastUpdated: r.wf_updated || r.updated_at || null };
  }
  async d1Has(collId) {                                                          // the copy holds this collection at all
    const k = 'd1has:' + collId;
    if (this.memo.has(k)) return this.memo.get(k);
    const p = this.env.IX_DB.prepare('SELECT 1 AS x FROM copy_items WHERE collection_id=? LIMIT 1').bind(collId).first()
      .then(r => !!r, e => { this.d1Err(e); return false; });
    this.memo.set(k, p);
    return p;
  }
  async d1List(collId) {
    if (!(this.d1on || this.siteD1) || !/^[0-9a-f]{24}$/.test(collId || '')) return null;   // siteD1 v1.0.195
    const k = 'd1list:' + collId;
    if (this.memo.has(k)) return this.memo.get(k);
    const p = (async () => {
      if (!(await this.d1Has(collId))) return null;
      try {
        const r = await this.env.IX_DB.prepare('SELECT * FROM copy_items WHERE collection_id=?').bind(collId).all();
        return (r.results || []).map(x => this.copyItem(x));
      } catch (e) { return this.d1Err(e); }
    })();
    this.memo.set(k, p);
    return p;
  }
  async d1Item(collId, id) {
    if (!(this.d1on || this.siteD1) || !(await this.d1Has(collId))) return null;   // siteD1 v1.0.195
    try {
      const r = await this.env.IX_DB.prepare('SELECT * FROM copy_items WHERE collection_id=? AND item_id=?').bind(collId, id).first();
      return r ? this.copyItem(r) : null;
    } catch (e) { return this.d1Err(e); }
  }
  async d1Items(collId, ids) {
    if (!(this.d1on || this.siteD1) || !(await this.d1Has(collId))) return null;   // siteD1 v1.0.195
    try {
      const out = [];
      for (let i = 0; i < ids.length; i += 90) {                                 // D1 caps bound values per statement
        const part = ids.slice(i, i + 90);
        const r = await this.env.IX_DB.prepare('SELECT * FROM copy_items WHERE collection_id=? AND item_id IN (' + part.map(() => '?').join(',') + ')')
          .bind(collId, ...part).all();
        (r.results || []).forEach(x => out.push(this.copyItem(x)));
      }
      return out;
    } catch (e) { return this.d1Err(e); }
  }
  // ── v1.0.195 · public pages on "d1" (siteD1). See the v1.0.195 header, point 2. HC-P-CH14-2.
  collName(collId) {                                                            // the IX_CONFIG.collections key, for meta
    const C = this.cfg.collections || {};
    return Object.keys(C).find(k => C[k] === collId) || String(collId || '');
  }
  homeTableOfColl(collId) {
    const C = this.cfg.collections || {};
    if (collId && collId === C.blocks) return 'nl_blocks';
    if (collId && collId === C.allocations) return 'allocations';
    return null;
  }
  // 'copy' the copy holds the published version · 'webflow' changed since published · 'off' not on the live site
  pubState(it) {                                                               // v1.0.197: dates first
    if (!it) return 'off';
    const pub = Date.parse(it.lastPublished || '');
    if (isNaN(pub)) return 'off';
    const offAt = Date.parse(it.liveOffAt || '');
    if (!isNaN(offAt) && offAt >= pub) return 'off';
    const upd = Date.parse(it.lastUpdated || '');
    if (!isNaN(upd) && upd > pub) return 'webflow';   // a saved, unpublished change sets isDraft on the copy; Webflow decides
    if (it.isDraft || it.isArchived) return 'off';
    return 'copy';
  }
  // A whole collection from D1, or null (Webflow decides). Memoised per request, per live/staged.
  async siteList(collId) {
    if (!/^[0-9a-f]{24}$/.test(collId || '')) return null;
    const home = this.homeTableOfColl(collId), name = this.collName(collId);
    const mk = 'sitelist:' + (home ? 'H:' : (this.live ? 'L:' : 'S:')) + collId;
    if (this.memo.has(mk)) return this.memo.get(mk);
    const live = this.live;
    const p = (async () => {
      if (home) {                                                               // every write is published (ix-content)
        const rows = await this.d1Home(home, null);
        if (rows) this.from(name, 'd1');
        return rows;
      }
      const rows = await this.d1List(collId);
      if (!rows) return null;
      if (!live) { this.from(name, 'd1'); return rows; }
      return this.publishedOf(collId, name, rows);
    })();
    this.memo.set(mk, p);
    p.catch(() => this.memo.delete(mk));
    return p;
  }
  // The published list from the copy: 'copy' rows as they are, 'webflow' rows swapped for Webflow's published item,
  // 'off' rows left out. Order kept. Fewer calls wins: one per changed item, or Webflow's whole published list.
  async publishedOf(collId, name, rows) {
    const st = { copy: 0, webflow: 0, off: 0 };
    const ask = [];
    rows.forEach(it => { const s = this.pubState(it); if (s === 'copy') st.copy++; else if (s === 'webflow') ask.push(it.id); else st.off++; });
    const swap = new Map();
    if (ask.length) {
      const pages = Math.max(1, Math.ceil(rows.length / PAGE));
      if (ask.length > pages) {
        st.wholeList = true;
        const keep = this.live; this.live = true;
        let all;
        try { all = await this.listAllRaw(collId); } finally { this.live = keep; }
        const by = new Map(all.map(x => [x.id, x]));
        ask.forEach(id => { if (by.has(id)) swap.set(id, by.get(id)); });
      } else {
        const got = await Promise.all(ask.map(id => this.wf('/collections/' + collId + '/items/' + id + '/live', true)));
        got.forEach(it => { if (it && it.id) swap.set(it.id, it); });
      }
      st.webflow = swap.size;
      st.off += ask.length - swap.size;                                         // not on the live site after all
    }
    this.siteLive[name] = st;
    this.from(name, ask.length ? 'd1+webflow(' + swap.size + ')' : 'd1');
    const askSet = new Set(ask);
    return rows.filter(it => (askSet.has(it.id) ? swap.has(it.id) : this.pubState(it) === 'copy')).map(it => swap.get(it.id) || it);
  }
  // One item: the answer, null (not on the live site), or undefined (Webflow decides).
  async siteItem(label, collId, id) {
    const home = this.homeTableOfColl(collId);
    if (home) {
      try {
        const r = await this.env.IX_DB.prepare('SELECT * FROM ' + home + ' WHERE id=?').bind(id).first();
        if (r) { this.from(label, 'd1'); return this.homeItem(r); }
      } catch (e) { this.d1Err(e); }
      return undefined;
    }
    const it = await this.d1Item(collId, id);
    if (!it) return undefined;                                                  // not in the copy
    if (!this.live) { this.from(label, 'd1'); return it; }
    const s = this.pubState(it);
    if (s === 'copy') { this.from(label, 'd1'); return it; }
    if (s === 'off') { this.from(label, 'd1'); this.warn(label + ' item ' + id + ' was not found (deleted or unpublished).'); return null; }
    return undefined;                                                           // changed since published: Webflow's live item
  }
  // v1.0.195 — remove a page's kept copies (this data centre's cache, both modes; KV for public pages).
  async forget(key, name) {
    const cache = caches.default;
    for (const mode of ['live/', 'staged/']) {
      const base = 'https://ix-issue-data.cache/' + VERSION + '/' + mode + encodeURIComponent(key);   // VERSION v1.0.219
      await cache.delete(new Request(base)).catch(() => false);
      await cache.delete(new Request(base + '?stale=1')).catch(() => false);
    }
    if (this.env.IX_KV && KV_PAGES.includes(name)) for (const m of ['live:', 'staged:']) await this.env.IX_KV.delete('pg:' + m + key).catch(() => {});
  }

  // v1.0.190 — one home-table row by id: from D1 when the route is on "d1", else (or when D1 lacks it) Webflow by id.
  async getHome(table, label, collId, id) {
    if (this.homeFresh && ['nl_blocks', 'allocations'].includes(table) && /^[0-9a-f]{24}$/.test(id || '')) {
      try {
        const r = await this.env.IX_DB.prepare('SELECT * FROM ' + table + ' WHERE id=?').bind(id).first();
        if (r) { this.from(label, 'd1'); return this.homeItem(r); }
      } catch (e) { this.d1Err(e); }
    }
    return this.getItem(label, collId, id);
  }
  // v1.0.208 · one home row by its id or its Webflow id, from D1 first whatever the read switch says; null if neither has it.
  async homeById(table, label, collId, id) {
    if (this.env.IX_DB && ['nl_blocks', 'allocations'].includes(table) && /^[0-9a-f]{24}$/.test(id || '')) {
      try {
        const r = await this.env.IX_DB.prepare('SELECT * FROM ' + table + ' WHERE id=? OR wf_id=? LIMIT 1').bind(id, id).first();
        if (r) { this.from(label, 'd1'); return this.homeItem(r); }
      } catch (e) { this.d1Err(e); }
    }
    try { return await this.getItem(label, collId, id); } catch (e) { return null; }
  }
  // v1.0.208 · every row of a home table from D1, whatever the read switch says; null when the table is empty or unreachable.
  async homeAllRows(table, label) {
    if (!this.env.IX_DB || !['nl_blocks', 'allocations'].includes(table)) return null;
    try {
      const r = await this.env.IX_DB.prepare('SELECT * FROM ' + table).all();
      const rows = r.results || [];
      if (!rows.length) return null;
      this.from(label, 'd1');
      return rows.map(x => this.homeItem(x));
    } catch (e) { this.d1Err(e); return null; }
  }
  async d1Home(table, taId) {                                                   // nl_blocks or allocations; v1.0.184: one title
    if (!(this.d1on || this.siteD1 || this.assembleHome) || !['nl_blocks', 'allocations'].includes(table)) return null;   // siteD1 v1.0.195; assembleHome v1.0.198
    try {
      const n = await this.env.IX_DB.prepare('SELECT COUNT(*) AS n FROM ' + table).first();
      if (!n || !Number(n.n)) return null;                                       // never backfilled: Webflow decides
      const r = /^[0-9a-f]{24}$/.test(taId || '')
        ? await this.env.IX_DB.prepare('SELECT * FROM ' + table + " WHERE title_admin_id=? OR title_admin_id='' OR title_admin_id IS NULL").bind(taId).all()
        : await this.env.IX_DB.prepare('SELECT * FROM ' + table).all();
      return (r.results || []).map(x => this.homeItem(x));
    } catch (e) { return this.d1Err(e); }
  }

  // Cloudflare Cache API, per data centre (D154). fresh=1 skips the read
  // but still refills, so the next run is warm.
  async cached(key, produce, name, keepOnFresh) {   // keepOnFresh v1.0.175
    if (this.noStore) return produce();                                        // v1.0.195: /read-compare
    const cache = caches.default;
    const base = 'https://ix-issue-data.cache/' + VERSION + '/' + (this.live ? 'live/' : 'staged/') + encodeURIComponent(key);   // VERSION v1.0.219
    const req = new Request(base);
    const stale = new Request(base + '?stale=1');   // v1.0.110: the same answer kept for STALE_SECONDS
    const kv = KV_PAGES.includes(name) && this.env.IX_KV ? this.env.IX_KV : null;   // v1.0.120: public pages also live in KV
    const kvKey = 'pg:' + (this.live ? 'live:' : 'staged:') + key;
    const putAll = async (v) => {
      const body = JSON.stringify(v);
      await cache.put(req, new Response(body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + this.ttl } }));
      await cache.put(stale, new Response(body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + STALE_SECONDS } }));
      if (kv) await kv.put(kvKey, JSON.stringify({ v: VERSION, at: Date.now(), body: v }));
    };
    if (!this.fresh || keepOnFresh) {
      const hit = await cache.match(req);
      if (hit) { this.cachedNames.push(name); return hit.json(); }
      if (kv) {                                                               // v1.0.120: every location shares the KV copy
        let rec = null;
        try { rec = await kv.get(kvKey, { type: 'json' }); } catch (e) { rec = null; }
        if (rec && rec.body !== undefined) {
          const old = (Date.now() - Number(rec.at || 0)) > this.ttl * 1000 || rec.v !== VERSION;
          this.cachedNames.push(name + (old ? ' (kv, refreshing)' : ' (kv)'));
          if (old) this.ctx.waitUntil((async () => { try { await putAll(await produce()); }
            catch (e) { if (e && e.status === 404) await this.forget(key, name).catch(() => {}); } })());   // v1.0.195: gone from the site
          else this.ctx.waitUntil(cache.put(req, new Response(JSON.stringify(rec.body), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + this.ttl } })).catch(() => {}));
          return rec.body;
        }
      }
      // v1.0.110 · fresh copy expired: answer at once from the stale copy and rebuild in the background,
      // so a reader never waits for a cold build. Only the first reader after a fresh copy ever did.
      const old = await cache.match(stale);
      if (old) {
        this.cachedNames.push(name + ' (stale, refreshing)');
        this.ctx.waitUntil((async () => {
          try { await putAll(await produce()); }   // v1.0.120: KV too
          catch (e) { if (e && e.status === 404) await this.forget(key, name).catch(() => {}); }   // v1.0.195: gone from the site
        })());
        return old.json();
      }
    }
    const value = await produce();
    this.ctx.waitUntil(putAll(value).catch(() => {}));   // v1.0.120: local cache, stale copy and KV
    return value;
  }
}

// ── Assembler (v1.0.37, Modular 206 · Assembler port S1) ────
// Scenario 206 v1.44's block building, in JavaScript. A faithful port:
// every rule reads as 206 reads it today, quirks included, so the output
// can be proved identical before 206 is switched over. Quirks found in
// 206 are listed in the header (F-1 to F-4) and are fixed only after
// parity, one at a time, so each fix is its own visible change.
//
// Pure: assemble() takes the /issue-data answer plus the schema facts and
// returns the two render payloads. It reads nothing and writes nothing.

const ASM = {
  // 206 module 25310 (V-URL endpoints). HC-P-M206-1
  urls: { site: 'https://www.inbxify.com', splash: 'https://splash.inbxify.com' },
  // 206 modules 227, 25311. HC-P-M206-2
  paths: { article: '/articles-blog-posts/', issue: '/nl/' },
  // 206 modules 31, 227, 244, 248, 301. HC-P-M206-3
  utm: { medium: 'email', fa: 'FA-b', txa: 'TXA-b', ev: 'EV-b', pa: 'PA-b', ba: 'BA-b', ha: 'HA-b', fr: 'FR-b', sp: 'SP-b', re: 'RE-b' },   // sp, re v1.0.187 (HC-P-PR2-1)   // fr v1.0.131: the franchise band link
  // Uploadcare sizes 206 appends. HC-P-M206-4
  uc: {
    og: '-/scale_crop/2400x1260/smart_faces/-/format/jpeg/-/quality/better/',
    card: '-/resize/1400x/-/format/auto/-/quality/smart/',
    gallery: '-/preview/1600x1600/-/format/auto/-/quality/smart/',   // v1.0.124 photo essay: whole photo, never cropped (HC-P-IF1-1)   // v1.0.123 whole photo, 1400 wide: thumbs, cards, article lead photo (HC-P-IF1-1)
    photo: '-/scale_crop/1296x1296/smart_faces/-/format/auto/-/quality/smart/',
    photoTall: '-/scale_crop/1040x1300/smart_faces/-/format/auto/-/quality/smart/',
    ev: '-/scale_crop/800x800/smart_faces/-/format/auto/-/quality/smart/',
    evLead: '-/preview/1280x960/-/format/auto/-/quality/smart/',   // v1.0.83 whole photo, never cropped (HC-W-ID83-1)
    evRow:  '-/scale_crop/432x288/smart_faces/-/format/auto/-/quality/smart/',
    reLead: '-/preview/1280x960/-/format/auto/-/quality/smart/',   // v1.0.83 whole photo
    re: '-/scale_crop/1200x800/smart/-/format/auto/-/quality/smart/',
    // v1.0.167 — the cuts the web and email templates typed themselves until now
    // (HC-P-INS4-6): Wide is the centred stories' 3:2 and the site cards; photoSide
    // the web side-photo square; photoSmall the Around Town row thumbnail.
    wide: '-/scale_crop/1360x907/smart_faces/-/format/auto/-/quality/smart/',
    photoSide: '-/scale_crop/800x800/smart_faces/-/format/auto/-/quality/smart/',
    photoSmall: '-/scale_crop/240x240/smart/-/format/auto/-/quality/smart/',
    // v1.0.192 — every other picture the Worker hands out (HC-P-IL1-1). Whole picture, never enlarged, except headshot.
    ad: '-/preview/1400x1400/-/format/auto/-/quality/smart/',         // banners, sidebars, sponsor, paid and splash ads
    art: '-/preview/1400x1400/-/format/auto/-/quality/smart/',        // franchise art and wordmark, masthead art
    logo: '-/preview/800x800/-/format/auto/-/quality/smart/',         // logos and mascots
    headshot: '-/scale_crop/160x160/smart_faces/-/border_radius/50p/-/format/png/',   // v1.0.199: a 50 px circle on both surfaces, cut here so Outlook shows a circle too
    icon: '-/preview/256x256/-/format/png/',                          // the site's tab icon
  },
  // v1.0.167 — a cut that follows another shape's frame (same proportions).
  ucFrame: { photoSide: 'photo', photoSmall: 'photo' },
  // v1.0.166 — which recipes each kind of photo is shown through, in the
  // crop panel's order, with the panel's words. Sizes are read from uc
  // above, never typed here. HC-P-INS-6.
  // v1.0.167 — the four frames in use today, with where each is cut (HC-P-INS4-7).
  ucShapes: {
    article: [['photo', 'Square', 'Web side-photo stories; Around Town rows'],
              ['photoTall', 'Tall', 'Email side-photo stories'],
              ['wide', 'Wide', 'Web and email centred stories; Archives, franchise and More stories cards'],
              ['og', 'Share', 'When the link is shared; the issue share image']],
    event: [['evLead', 'Lead (whole photo)'], ['ev', 'Square'], ['evRow', 'Row']],
    re: [['reLead', 'Lead (whole photo)'], ['re', 'Listing']],
  },
  tzDefault: 'America/New_York',   // HC-P-M206-5 (206 modules 248, 25311)
  txaKickerDefault: 'This Week',   // HC-P-M206-6 (206 module 201)
  dekMax: 400, dekCut: 397,        // HC-P-M206-7 (206 module 227)
  ogType: 'FA',                    // HC-P-M206-8 (206 module 25320): first FA block's picture
  // 206 module 201's list guards: template code, the list it needs. HC-P-M206-9
  listGuards: [['ev', 'ev'], ['txa', 'txa'], ['re', 're']],
  // v1.0.84 — HC-P-M206-10 retired: every ADS House Kind option gets its own
  // flag (f_hk + the label in PascalCase); no kind list is typed here.
  // The yes option on NL-BLOCKS is-paid and show-as-sponsored, by label. HC-P-M206-11
  yesLabel: 'true',
  // Slugs that differ from what the reader would guess. HC-P-M206-12
  // F-2 fixed (v1.0.40): the live slug is show-as-sponsored (data
  // reference §CORRECTIONS). 206 v1.44 read show-as-sponsored-2.
  slugs: { sponsored: 'show-as-sponsored', isPaid: 'is-paid', houseKind: 'house-kind' },
};

// F-5 fixed (v1.0.40). Customer-determined: the article's business is a
// CUSTOMERS record (JOIN.article.author = associated-business-coc, read
// into b.author) with expert-contributor on. 206 v1.44 answered 1 always.
const NO_BYLINE = 'no-byline';   // v1.0.229: ARTICLES switch, on = no byline prints anywhere (Jeff, 28 Nov, V3)
const RECENT_WRITERS_MAX = 8;    // v1.0.229: HC-P-A3-4, recent writers offered on the article form (Jeff, 28 Nov, V4)
const noByline = afd => !!afd && afd[NO_BYLINE] === true;
const EC_RULE = (afd, au) => (!noByline(afd) && len(afd[JOIN.article.author]) > 0 && au['expert-contributor'] === true) ? 1 : 0;   // v1.0.229: none with No byline

// Regexes exactly as written in 206's expressions, parsed the way Make
// parses "/pattern/flags". The RE one is F-1: its doubled backslashes
// match a literal backslash, so it never strips a file name.
const RX206 = {
  photo: '/\\/[a-zA-Z0-9_-]+\\.(jpg|jpeg|png|gif|webp)$/i',        // modules 227, 248
  rePhoto: '/\\\\/[a-zA-Z0-9_-]+\\\\.(jpg|jpeg|png|gif|webp)$/i',  // modules 201, 259 (F-1)
};

// ── Make's functions, as 206 uses them ──
function mkRegex(s) {
  const m = /^\/(.*)\/([gimsuy]*)$/s.exec(s);
  return m ? new RegExp(m[1], m[2]) : null;
}
// F-1 fixed (v1.0.40): listing photos use the same strip as article photos.
// RX206.rePhoto stays above as the record of what 206 v1.44 did.
const RX = { photo: mkRegex(RX206.photo), rePhoto: mkRegex(RX206.photo) };
function t(v) { return v == null ? '' : (typeof v === 'object' ? '' : String(v)); }   // {{x}} in text
function q(v) { return t(v).replace(/"/g, "'"); }   // replace(x; '/"/g'; "'")
// v1.0.123 — one way to size an Uploadcare picture where it is shown.
// ucBase keeps https://<host>/<photo ID>/ and drops everything after it
// (a stored resize, crop or file name). '' when the link is not Uploadcare.
// ucSized adds a recipe; a link that is not Uploadcare comes back as stored.
const UC_HOSTS = /(^|\.)(ucarecd\.net|ucarecdn\.com)$/i;   // HC-P-IF1-2: Uploadcare's CDN hosts
const UC_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function ucBase(v) {
  const s = t(v).trim();
  const m = /^https?:\/\/([^\/?#]+)\/([^\/?#]+)/i.exec(s);
  if (!m || !UC_HOSTS.test(m[1]) || !UC_ID.test(m[2])) return '';
  return 'https://' + m[1].toLowerCase() + '/' + m[2].toLowerCase() + '/';
}
// v1.0.202 — the event's picture. v1.0.205: img-main only (JOIN.event.photo); the old fields are not read.
function evPhotoOf(f) { return t((f || {})[JOIN.event.photo]).trim(); }
function rePhotoOf(f) { return t((f || {})[JOIN.re.photo]).trim(); }   // v1.0.207 img-main only
function ucSized(v, recipe) { const b = ucBase(v); return b ? b + (recipe || '') : t(v).trim(); }
// v1.0.192 — the clean link (host and photo ID) with no recipe; a link that is not Uploadcare comes back as stored.
function ucClean(v) { return ucBase(v) || t(v).trim(); }
// v1.0.192 — a Webflow image field ({ url }) or a plain link, sized.
function ucSizedImg(v, recipe) { return ucSized(imgUrl(v), recipe); }
// v1.0.166 — positioned crops (see header).
function ucShapeList(kind) {
  return (ASM.ucShapes[kind] || []).map(([key, label, where]) => {
    const r = ASM.uc[key] || '';
    const m = /\/scale_crop\/(\d+)x(\d+)\//.exec(r);
    return m ? { key, label, where: where || '', w: Number(m[1]), h: Number(m[2]), whole: false } : { key, label, where: where || '', whole: true };
  }).filter(x => ASM.uc[x.key]);
}
function parseRecipe(v) {
  const s = t(v).trim();
  if (!s) return null;
  try { const o = JSON.parse(s); return (o && typeof o === 'object') ? o : null; } catch (e) { return null; }
}
function clamp01(v) { const n = Number(v); return isNaN(n) ? 0.5 : Math.max(0, Math.min(1, n)); }
const FRAME_FULL = 0.995;   // HC-P-INS4-8: a frame this close to a full side is cut as full
function pct(v) { return Math.max(0, Math.min(100, Math.round(Number(v) * 100))); }
// v1.0.167 — how one frame of a recipe cuts this photo, for a sw x sh shape.
// { room: {x,y} }  the positioned scale_crop (full side), 0..1 each way;
// { crop: '-/crop/…/' } cut at the frame first, then fill the shape;
// null             the recipe says nothing for it: automatic.
// v2 frame { x, y, w, h } (fractions of the photo); v1 frame { x, y } (room) and v1 focus read as v1.0.166 did.
function frameCut(recipe, fk, sw, sh) {
  const c = recipe && recipe.crops;
  if (!c || typeof c !== 'object') return null;
  const own = c.shapes && c.shapes[fk];
  if (own && own.w != null && own.h != null && own.x != null && own.y != null) {
    const w = clamp01(own.w), h = clamp01(own.h);
    if (!(w > 0) || !(h > 0)) return null;
    const x = Math.max(0, Math.min(1 - w, Number(own.x) || 0)), y = Math.max(0, Math.min(1 - h, Number(own.y) || 0));
    if (w >= FRAME_FULL || h >= FRAME_FULL) {
      return { room: { x: w < FRAME_FULL ? x / (1 - w) : 0.5, y: h < FRAME_FULL ? y / (1 - h) : 0.5 } };
    }
    const W = Number(c.px && c.px.w), H = Number(c.px && c.px.h);
    if (W > 0 && H > 0) {
      return { crop: '-/crop/' + Math.max(1, Math.round(w * W)) + 'x' + Math.max(1, Math.round(h * H)) + '/' +
                     Math.round(x * W) + ',' + Math.round(y * H) + '/' };
    }
    return { crop: '-/crop/' + Math.max(1, pct(w)) + 'px' + Math.max(1, pct(h)) + 'p/' + pct(x / (1 - w)) + 'p,' + pct(y / (1 - h)) + 'p/' };
  }
  if (own && own.x != null && own.y != null) return { room: { x: clamp01(own.x), y: clamp01(own.y) } };
  const f = c.focus, px = c.px;
  if (!f || f.x == null || f.y == null || !px || !(Number(px.w) > 0) || !(Number(px.h) > 0)) return null;
  const W = Number(px.w), H = Number(px.h), a = sw / sh;
  let w, h;
  if (W / H > a) { h = H; w = H * a; } else { w = W; h = W / a; }
  const fx = clamp01(f.x) * W - w / 2, fy = clamp01(f.y) * H - h / 2;
  return { room: { x: W - w > 0 ? Math.max(0, Math.min(W - w, fx)) / (W - w) : 0.5,
                   y: H - h > 0 ? Math.max(0, Math.min(H - h, fy)) / (H - h) : 0.5 } };
}
const SCALE_CROP_ALG = /(\/scale_crop\/\d+x\d+\/)[^\/]+\//;
function ucCropped(base, key, recipe) {
  const r = ASM.uc[key] || '';
  if (!base) return '';
  const m = /\/scale_crop\/(\d+)x(\d+)\/[^\/]+\//.exec(r);
  const cut = m ? frameCut(recipe, ASM.ucFrame[key] || key, Number(m[1]), Number(m[2])) : null;
  if (!cut) return base + r;
  if (cut.room) return base + r.replace(SCALE_CROP_ALG, '$1' + pct(cut.room.x) + 'p,' + pct(cut.room.y) + 'p/');
  return base + cut.crop + r.replace(SCALE_CROP_ALG, '$1center/');
}
// v1.0.167 — MEDIA rows that hold an image-recipe, by id, with their photo. Read once per run.
async function mediaRecipeMap(run) {
  if (run._mediaRecipes) return run._mediaRecipes;
  const C = run.cfg.collections || {};
  const media = new Map();
  const rows = /^[0-9a-f]{24}$/.test(C.media || '') ? await run.cachedList('media', C.media) : null;
  if (!rows) run.warn('IX_CONFIG.collections.media is not set, so every crop stays automatic.');
  (rows || []).forEach(r => {
    const f = r.fieldData || {};
    const recipe = parseRecipe(f[JOIN.media.recipe]);
    if (!recipe) return;
    media.set(r.id, { recipe, base: ucBase(f[JOIN.media.imageUrl] || (f[JOIN.media.image] && f[JOIN.media.image].url) || '') });
  });
  run._mediaRecipes = media;
  return media;
}
// v1.0.167 — the recipe of an article's Main MEDIA row from a recipe map (same photo only), and the site card cut.
function recipeFor(MR, afd) {
  const id = refId(afd && afd[JOIN.article.mainMediaId]);
  const rec = id && MR ? MR.get(id) : null;
  if (!rec || !rec.recipe) return null;
  const a = ucBase(afd[JOIN.article.ogSrc]);
  return (a && rec.base && a === rec.base) ? rec.recipe : null;
}
function cardImage(MR, fd) {
  const b = ucBase(fd[JOIN.article.ogSrc]);
  if (b) return ucCropped(b, 'wide', recipeFor(MR, fd));
  return String(t(fd[JOIN.article.ogSrc]) || '').trim();   // v1.0.201: no main-image fallback
}
// The recipe of an article's Main MEDIA row, only when that row holds the
// same Uploadcare photo as the article's Main link.
function mainRecipe(F, afd) { return recipeFor(F && F.media, afd); }   // v1.0.167: one rule, recipeFor
// v1.0.62 (D5) — Webflow rich text carries <!--block--> comments; they never belong in text sent to a template.
function noComments(v) { return t(v).replace(/<!--[\s\S]*?-->/g, ''); }
function blank(v) { return v == null || v === '' || (Array.isArray(v) && !v.length); }
function ifempty(a, b) { return blank(a) ? b : a; }
function len(v) { if (v == null) return 0; if (Array.isArray(v)) return v.length; return typeof v === 'object' ? 0 : String(v).length; }
function contains(s, sub) { return t(s).includes(sub); }
function gp(obj, path) {   // get(obj; "a.b") and dotted mapping paths
  if (obj == null) return undefined;
  let cur = obj;
  for (const k of String(path).split('.')) { if (cur == null || typeof cur !== 'object') return undefined; cur = cur[k]; }
  return cur;
}
// map(array; key; filterKey; filterValue). Empty values are left out.
// (W-2: if Make keeps them, the share image can differ; the diff checks it.)
function mmap(arr, key, fkey, fval) {
  return (Array.isArray(arr) ? arr : [])
    .filter(x => fkey == null || (gp(x, fkey) != null && String(gp(x, fkey)) === String(fval)))
    .map(x => gp(x, key)).filter(v => v != null && v !== '');
}
function first(a) { return Array.isArray(a) && a.length ? a[0] : ''; }
function encodeURL(v) { return encodeURIComponent(t(v)); }
function fmtNumber0(n) {   // formatNumber(n; 0; "."; ",")
  const s = Math.round(Number(n)).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function num0(v) { const n = Number(v); return isNaN(n) ? 0 : n; }

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY3 = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
function partsIn(d, tz) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric',
    day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'short' });
  const o = {};
  f.formatToParts(d).forEach(x => { o[x.type] = x.value; });
  return { Y: +o.year, M: +o.month, D: +o.day, h: (+o.hour) % 24, m: +o.minute, s: +o.second,
           ms: d.getUTCMilliseconds(), dow: DAY3[o.weekday] };
}
// formatDate(date; "MMMM D, YYYY"; tz), Moment tokens as Make takes them.
function fmtDate(v, fmt, tz, run) {
  if (v == null || v === '') return '';
  const d = new Date(v);
  if (isNaN(d.getTime())) return '';
  let p;
  try { p = partsIn(d, tz || 'UTC'); }
  catch (e) { if (run) run.warn('Time zone "' + tz + '" is not valid; dates were formatted in UTC.'); p = partsIn(d, 'UTC'); }
  const pad = (n, w) => String(n).padStart(w || 2, '0');
  const h12 = p.h % 12 === 0 ? 12 : p.h % 12;
  return String(fmt).replace(/\[([^\]]*)\]|YYYY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|ss|SSS|A|a/g, (m, lit) => {
    if (lit != null) return lit;
    switch (m) {
      case 'YYYY': return String(p.Y);
      case 'MMMM': return MONTHS[p.M - 1];
      case 'MMM': return MONTHS[p.M - 1].slice(0, 3);
      case 'MM': return pad(p.M);
      case 'M': return String(p.M);
      case 'dddd': return DAYS[p.dow];
      case 'ddd': return DAYS[p.dow].slice(0, 3);
      case 'DD': return pad(p.D);
      case 'D': return String(p.D);
      case 'HH': return pad(p.h);
      case 'H': return String(p.h);
      case 'hh': return pad(h12);
      case 'h': return String(h12);
      case 'mm': return pad(p.m);
      case 'ss': return pad(p.s);
      case 'SSS': return pad(p.ms, 3);
      case 'A': return p.h < 12 ? 'AM' : 'PM';
      case 'a': return p.h < 12 ? 'am' : 'pm';
    }
    return m;
  });
}
// v1.0.62 (D3) — a calendar date, formatted as written. Webflow stores a
// date-only field at midnight UTC; shifting it into the title's zone moved
// an 18 Oct issue to "October 17". Date tokens only; time tokens read 00:00.
function fmtCalDate(v, fmt) {
  if (v == null || v === '') return '';
  const d = new Date(v);
  if (isNaN(d.getTime())) return '';
  return fmtDate(d, fmt, 'UTC');
}
function fdOf(item) { return (item && item.fieldData) || {}; }
// v1.0.117 · the issue date in the title's style. prefix '' = plain date.
function styleDate(v, prefix, short) {
  const d = fmtCalDate(v, prefix && short ? 'MMM D, YYYY' : 'MMMM D, YYYY');
  return d && prefix ? prefix + ' ' + d : d;
}
// v1.0.117 · the TITLES item's “Issue date style” as a prefix: '' for Date or empty, else the option's label.
const DATE_STYLE_FIELD = 'issue-date-style';                                      // v1.0.117, HC-P-CBS7-2 (TITLES, Option)
async function dateStylePrefix(run, titleSiteItem) {
  const id = fdOf(titleSiteItem)[DATE_STYLE_FIELD];
  if (id == null || id === '') return '';
  let schema = null;
  const keep = run.live; run.live = false;
  try { schema = await run.cachedSchema('TITLES', run.cfg.collections.titlesSite); }
  catch (e) { run.warn('TITLES schema did not load, so the issue date style is read as Date.'); return ''; }
  finally { run.live = keep; }
  const label = String(optName(optionMaps(schema), DATE_STYLE_FIELD, id) || '').trim();
  return !label || keyOf(label) === 'date' ? '' : label;
}
// v1.0.117 · the same, from a TITLES-ADMIN id (the TITLES item that points at it).
async function dateStyleForAdmin(run, taId) {
  if (!taId) return '';
  const keep = run.live; run.live = false;
  let rows = [];
  try { rows = await run.cachedList('titlesSite', run.cfg.collections.titlesSite); } catch (e) { rows = []; }
  finally { run.live = keep; }
  const hit = (rows || []).find(t => refIds(fdOf(t)[JOIN.titleSite.titleAdmin]).includes(taId));
  return hit ? dateStylePrefix(run, hit) : '';
}
// v1.0.117 · the calendar day (YYYY-MM-DD) a send time falls on in the title's zone, or ''.
function sendDayOf(sendAt, tz) {
  if (!sendAt) return '';
  const d = new Date(sendAt);
  if (isNaN(d.getTime())) return '';
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); }   // HC-P-CBS7-3: zone when the title has none
  catch (e) { return d.toISOString().slice(0, 10); }
}
// json:ParseJSON of a design-json (206 modules 220, 221, 222). An empty
// field is {}. Unreadable JSON stops 206; here it is {} and a warning.
function djOf(raw, where, run) {
  if (raw == null || String(raw).trim() === '') return {};
  if (typeof raw === 'object') return raw;
  try { const v = JSON.parse(raw); return v && typeof v === 'object' ? v : {}; }
  catch (e) { run.warn(where + ': design-json is not valid JSON; read as {}. (206 would stop here.)'); return {}; }
}
// A JSON value 206 pastes raw into its payload (skin, djTitle, djIssue).
function rawJson(raw, where, run) {
  if (raw == null || String(raw).trim() === '') return {};
  if (typeof raw === 'object') return raw;
  try { return JSON.parse(raw); }
  catch (e) { run.warn(where + ' is not valid JSON; sent as {}. (206 would fail the render here.)'); return {}; }
}
function sortByPosition(rows, key) {   // sort(...; "asc"; key), stable
  return rows.map((r, i) => [r, i])
    .sort((a, b) => (num0(gp(a[0], key)) - num0(gp(b[0], key))) || (a[1] - b[1]))
    .map(x => x[0]);
}

// Schema facts the assembler needs, read once per run. Labels, never ids.
async function assemblerFacts(run) {
  const C = run.cfg.collections;
  const [blockSchema, adSchema, secSchema, fillDesigns, mediaRows] = await Promise.all([
    run.cachedSchema('blocks', C.blocks), run.cachedSchema('ads', C.ads),
    /^[0-9a-f]{24}$/.test(C.sections || '') ? run.cachedSchema('sections', C.sections) : Promise.resolve(null),   // v1.0.52
    /^[0-9a-f]{24}$/.test(C.designs || '') ? run.cachedList('designs', C.designs) : Promise.resolve(null),         // v1.0.77
    mediaRecipeMap(run),               // v1.0.167: one reader for /assemble and /site
  ]);
  const media = mediaRows;   // v1.0.167: Map id -> { recipe, base }
  // v1.0.52 — an article's type is its Section's block-type; only the
  // labels in IX_CONFIG.layout.articleTypes are compared.
  const secOpts = optionMaps(secSchema);
  const articleTypes = ((run.cfg.layout && Array.isArray(run.cfg.layout.articleTypes)) ? run.cfg.layout.articleTypes : [])
    .map(x => String(x || '').trim().toUpperCase()).filter(Boolean);
  if (!articleTypes.length) run.warn('IX_CONFIG.layout.articleTypes is not set, so Compile does not check articles against their block type.');
  if (secSchema && !secOpts[JOIN.sections.type]) run.warn('SECTIONS has no Option field "' + JOIN.sections.type + '"; Compile cannot read an article\'s type.');
  const blockOpts = optionMaps(blockSchema);
  const adOpts = optionMaps(adSchema);
  const CX = compileContext(run, run.cfg, blockOpts, null, null, null);
  if (!CX.configured) throw httpErr(500, 'IX_CONFIG.compile (heavy and light lanes) is not set, so nothing can be assembled.');
  const yesOf = slug => {
    const m = blockOpts[slug];
    if (!m) { run.warn('NL-BLOCKS has no Option field "' + slug + '"; it reads as no on every block, as in 206 v1.44.'); return null; }
    const id = Object.keys(m).find(k => String(m[k]).trim().toLowerCase() === ASM.yesLabel);
    if (!id) run.warn('NL-BLOCKS ' + slug + ' has no option named "' + ASM.yesLabel + '" (found: ' + Object.values(m).join(', ') + '); it reads as no.');
    return id || null;
  };
  const kindMap = adOpts[ASM.slugs.houseKind] || {};
  if (!adOpts[ASM.slugs.houseKind]) run.warn('ADS has no Option field "' + ASM.slugs.houseKind + '"; house ads get no kind.');
  return {
    CX, blockOpts, media,                                                                  // media v1.0.166
    isPaidYes: yesOf(ASM.slugs.isPaid),
    sponsoredYes: yesOf(ASM.slugs.sponsored),
    houseKindOf: id => (id && kindMap[id]) ? keyOf(kindMap[id]) : '',                   // v1.0.84: any kind, as a slug
    hkFlags: kind => {                                                                     // v1.0.84
      const o = {};
      Object.values(kindMap).forEach(n => {
        const pascal = String(n).trim().split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('');
        if (pascal) o['f_hk' + pascal] = keyOf(n) === kind && kind ? '1' : '';
      });
      return o;
    },
    labelOf: raw => raw ? firstWord(optName(blockOpts, JOIN.block.type, raw)) : '',
    articleTypes,                                                                         // v1.0.52
    designs: fillDesigns || null,                                                         // v1.0.77
    articleTypeLabel: articleTypeMap(run.cfg),                                            // v1.0.77
    sectionTypeOf: sec => {                                                               // v1.0.52
      const v = sec ? firstWord(optName(secOpts, JOIN.sections.type, (fdOf(sec))[JOIN.sections.type])).toUpperCase() : '';
      return v && articleTypes.includes(v) ? v : '';
    },
  };
}

// The two render payloads, from one /issue-data answer.
//   data   { context, blocks } as buildIssue answers
//   F      assemblerFacts(run)
// Answers { email, web, og, counts, skipped, filled }.   // filled v1.0.77
function assemble(run, data, F) {
  const c = data.context;
  const nl = c.newsletter, nfd = fdOf(nl), tfd = fdOf(c.title), pfd = fdOf(c.plan);
  const ufd = fdOf(c.publisher), sfd = fdOf(c.titleSite);
  const tz = ifempty(tfd['title-timezone'], ASM.tzDefault);
  const djT = djOf(tfd['design-json'], 'TITLES-ADMIN', run);        // 220
  const djI = djOf(pfd['design-json'], 'PUBLICATION PLAN', run);    // 221
  const utmBase = '?utm_source=' + encodeURL(tfd.name) + '&utm_medium=' + ASM.utm.medium +
                  '&utm_campaign=' + encodeURL(pfd.name);           // 31
  const utmAmp = utmBase.split('?').join('&');                      // 25319
  const tagFor = link => (contains(link, '?') ? utmAmp : utmBase);
  // v1.0.182: tags only on web links. A link with another scheme (tel:, mailto:, sms:) is printed as the record holds it.
  const webLink = link => { const v = t(link).trim(); return !/^[a-z][a-z0-9+.\-]*:/i.test(v) || /^https?:/i.test(v); };
  const tagLink = (link, tail) => (webLink(link) ? t(link) + tagFor(link) + tail : t(link).trim());
  const ads = c.activeBannerAds || [];
  const site = ASM.urls.site;

  // v1.0.77 — fill-ins: an article block takes its article's type; a block
  // with no design for its type takes the one its type may use.
  const filled = [];
  const EFF = new Map();
  const taIdA = c.title ? c.title.id : '';
  data.blocks.forEach(b => {
    const fd = fdOf(b);
    const stored = F.labelOf(fd[JOIN.block.type]);
    let label = stored, type = null, design = null, D = b.design;
    if (b.article && b.article.id && b.sectionFrom === 'article') {
      const at = F.sectionTypeOf(b.section);
      const want = at ? F.articleTypeLabel[at] : null;
      if (want && want.toUpperCase() !== String(stored).toUpperCase()) { type = { from: stored || null, to: want }; label = want; }
    }
    const lane = label ? F.CX.laneOf(label) : null;
    if (label && lane && lane !== 'not-email' && F.designs) {
      const code = F.CX.codeOf(label);
      if (!designFitsTpl(F.designs, b.design && b.design.id, code)) {
        const row = soleDesignOf(F.designs, djT, taIdA, label, code);
        if (row) { D = row; design = { from: (b.design && b.design.id) || null, to: row.id, name: String((row.fieldData || {}).name || '').trim() || row.id }; }
      }
    }
    EFF.set(b, { label, design: D });
    if (type || design) filled.push({ id: b.id, position: fd.position == null ? null : fd.position, type, design });
  });
  const effLabel = b => (EFF.get(b) || {}).label || '';

  // 25320, 25321 — the share image and title
  const sortedRows = sortByPosition(data.blocks, 'fieldData.position');
  const ogRow = first(sortedRows
    .filter(b => effLabel(b).toUpperCase() === ASM.ogType)   // v1.0.77: filled-in type
    .filter(b => { const v = gp(b, 'article.fieldData.' + JOIN.article.ogSrc); return v != null && v !== ''; }));
  const ogSrc = ogRow ? t(gp(ogRow, 'article.fieldData.' + JOIN.article.ogSrc)) : '';
  // W-1 (206): host and uuid, then the OG recipe. v1.0.123: by ucSized. v1.0.166: positioned when the Main MEDIA row says so.
  const ogBase = ucBase(ogSrc);
  const ogImage = ogSrc ? (ogBase ? ucCropped(ogBase, 'og', mainRecipe(F, fdOf(ogRow && ogRow.article))) : ucSized(ogSrc, ASM.uc.og)) : '';
  const og = {
    ogImage,
    ogTitle: t(tfd.name) + ' \u00b7 No. ' + t(nfd['issue-no']) + ' \u00b7 ' + styleDate(nfd['publish-date'], c.dateStyle || '', false),   // v1.0.216: "·" (Chrome cuts a saved file's name at "|", HC-P-SL1-2)   // v1.0.117: the title's date style   // v1.0.62 (D3): calendar date, no zone shift
    archiveImage: ogSrc ? (ogBase ? ucCropped(ogBase, 'wide', mainRecipe(F, fdOf(ogRow && ogRow.article))) : ucSized(ogSrc, ASM.uc.card)) : '',   // v1.0.167 the Wide frame (v1.0.123: whole photo)
    ogDescription: t(nfd[JOIN.publish.preview]),   // v1.0.61: the email preview is the web page's envelope too; 206 writes it to og-description
  };

  // v1.0.42 — the LW block switches the weather strip on
  const wxLabel = weatherLabelOf(run.cfg);
  const hasWeather = data.blocks.some(b => String(effLabel(b) || '').trim().split(/\s+/)[0].toUpperCase() === wxLabel);
  const heavy = [], light = [], skipped = [];
  data.blocks.forEach(b => {
    const fd = fdOf(b);
    const label = effLabel(b);                                           // v1.0.77: filled-in type
    const lane = label ? F.CX.laneOf(label) : null;
    const pos = fd.position;
    const skip = (why, kind) => skipped.push(Object.assign({ id: b.id, position: pos == null ? null : pos, type: label || null, why }, kind ? { kind } : {}));   // kind v1.0.52
    if (lane === 'not-email') return skip('This type is not in the email.', 'not-email');   // v1.0.62 (D1): named kind
    if (!lane) return skip(label ? 'Compile does not take ' + label + ' blocks.' : 'It has no block type.');
    const D = fdOf((EFF.get(b) || {}).design);                          // v1.0.77: filled-in design
    const code = F.CX.codeOf(label);
    const tpl = t(D[JOIN.design.template]).toLowerCase();

    if (lane === 'light') {
      // 301 guard
      if (!tpl.includes('email-' + code + '-')) return skip('Its design is not a design for ' + label + ' blocks.');
      light.push(lightBlock(b, fd, D, F, tfd, nfd, tagFor, tagLink));   // v1.0.183: tagLink passed in
      return;
    }

    // heavy lane: 162 to 201
    const dj = djOf(fd[JOIN.block.designJson], 'block ' + b.id, run);   // 222
    const blockLabel = code.toUpperCase();                               // 231
    const txaCards = (b.txaAds || []).map(ad => {                        // 241, 244
      const af = fdOf(ad);
      const link = tagLink(af['redirect-link'], '&utm_content=' + ASM.utm.txa + t(pos));   // v1.0.182
      return { logo: q(ucSized(gp(ad, 'customer.fieldData.logo-link'), ASM.uc.logo)), business: q(af['customer-name']),
               title: q(af['short-title']), body: q(af['short-text']), meta: q(af['txa-meta']), link: q(link),
               adId: q(ad && ad.id), customerId: q(af['customer-id']), slot: q(ASM.utm.txa + t(pos)) };   // v1.0.187: the collector's ad markers
    });
    const evN = (b.events || []).length;                                 // v1.0.81 (kept for a count-based rule later)
    const evCards = (b.events || []).map((ev, evI) => {                  // 246, 248, 249
      const ef = fdOf(ev);
      // v1.0.192 — from the photo ID (ucBase), so a stored resize no longer stays in front of the recipe;
      // a link that is not Uploadcare goes out as stored, with no recipe glued on.
      const photoRaw = evPhotoOf(ef), photoBase = ucBase(photoRaw);   // v1.0.202 evPhotoOf
      const evPic = r => len(photoRaw) > 0 ? (photoBase ? photoBase + r : photoRaw) : '';
      const venue = t(ef['event-location']) +
        (len(ef['venue-room']) > 0 ? ', ' + t(ef['venue-room']) : '') +
        (len(ef['event-city']) > 0 ? ' · ' + t(ef['event-city']) : '') +
        (len(ef['event-state']) > 0 ? ', ' + t(ef['event-state']) : '');
      const link = len(ef['event-link']) > 0
        ? tagLink(ef['event-link'], '&utm_content=' + ASM.utm.ev + t(pos)) : '';   // v1.0.182
      const at = f => fmtDate(ef[JOIN.event.start], f, tz, run);
      return {
        title: q(ef.name), eyebrow: q(ef['event-eyebrow']),
        dtDay: q(at('D')), dtDow: q(at('dddd')), dtMonth: q(at('MMM')), dtTime: q(at('h:mm A')),
        dtEndTime: q(ef['dt-end-time']), address: q(ef['event-address']),
        x_hasEndTime: len(ef['dt-end-time']) > 0 ? 1 : 0,
        venue: q(venue), teaser: q(noComments(ef['event-description'])), link: q(link),   // v1.0.62 (D5): comments out
        photo: evPic(ASM.uc.ev),
        x_hasPhoto: len(photoRaw) > 0 ? 1 : 0,
        teaserShort: q(shortTeaser(noComments(ef['event-description']))),   // v1.0.81; v1.0.82 plain text
        x_lead: evI === 0 ? 1 : 0,                                                  // v1.0.82
        photoLead: evPic(ASM.uc.evLead),
        photoRow: evPic(ASM.uc.evRow),
        x_rowpic: (evI > 0 && len(photoRaw) > 0) ? 1 : 0,
        x_hasTeaser: len(ef['event-description']) > 0 ? 1 : 0,
        x_hasEyebrow: len(ef['event-eyebrow']) > 0 ? 1 : 0,
        dtSort: isoOf(ef[JOIN.event.start]),   // v1.0.41: render sorts merged runs by it
      };
    });
    const reCards = (b.reListings || []).map((l, reI) => {               // 256, 259
      const lf = fdOf(l);
      return {
        address: q(lf.name),
        flag: lf['hide-phase-tag'] === true ? '' : q(ifempty(lf['phase-note'], len(lf['listing-phase']) > 0 ? gp(l, '_opt.listing-phase') : '')),   // v1.0.79
        price: lf['hide-price'] === true ? '' : (num0(lf['property-price']) > 0 ? '$' + fmtNumber0(lf['property-price']) : ''),
        beds: q(lf.bedrooms), baths: q(lf.bathrooms), sqft: q(lf['sq-ft']),
        description: q(noComments(lf['property-description'])).replace(/\n/g, ' '),   // v1.0.62 (D5): comments out
        agent: q(gp(l, 'agent.fieldData.name')), brokerage: q(lf.brokerage),
        photo: ucSized(rePhotoOf(lf), ASM.uc.re),                  // v1.0.192 from the photo ID (was: file name dropped only)
        photoLead: ucSized(rePhotoOf(lf), ASM.uc.reLead),          // v1.0.82; v1.0.192 from the photo ID
        x_lead: reI === 0 ? 1 : 0,                                                                                    // v1.0.82
        link: (u => q(len(u) > 0 ? tagLink(u, '&utm_content=' + ASM.utm.re + t(pos)) : ''))(t(lf['listing-link']) || t(reDefaultLink(lf.name, run))),   // v1.0.80 Zillow when empty; v1.0.187 tagged
      };
    });

    // 201 guard: any one of the four
    const art = b.article, afd = fdOf(art);
    const hasCode = cd => tpl.includes('email-' + cd + '-');
    const lists = { ev: evCards.length, txa: txaCards.length, re: reCards.length };
    const passes = (hasCode(code) && len(art && art.id) > 0) ||
      ASM.listGuards.some(([cd, key]) => hasCode(cd) && lists[key] > 0);
    if (!passes) {
      const want = ASM.listGuards.find(([cd]) => cd === code);
      return skip(!hasCode(code) ? 'Its design is not a design for ' + label + ' blocks.'
        : want ? 'Nothing is selected in it.' : 'No article is selected.');
    }
    // v1.0.52 — an article whose Section type differs from the block's.
    if (art && art.id && b.sectionFrom === 'article' && F.articleTypes.includes(String(label).toUpperCase())) {
      const at = F.sectionTypeOf(b.section);
      if (at && at !== String(label).toUpperCase())
        return skip(typeWhy(at, String(fdOf(b.section).name || '').trim() || null, String(label).toUpperCase()), 'article-type');
    }

    // 224 — the PRODUCT LIBRARY item for the franchise banner
    const typeKey = blockLabel + '.franchiseId';
    const fid = ifempty(gp(dj.types, typeKey), ifempty(dj.franchiseId, ifempty(gp(djI.types, typeKey),
      ifempty(djI.franchiseId, ifempty(gp(djT.types, typeKey), '')))));
    const fr = len(fid) > 0 ? (first(mmap(c.franchises, 'fieldData', 'id', fid)) || {}) : {};

    // 227 — resolved values
    const payerId = b.payer ? b.payer.id : null;   // v1.0.173: set only for a paid article
    const isPaid = !!payerId;
    const firstAd = (key, advId) => t(first(mmap(ads, key, 'advertiserId', advId)));
    const payerRedirect = payerId ? firstAd('redirectLink', payerId) : '';
    const summary = afd['post-summary'];
    const d = {
      sponsored: ((!!F.sponsoredYes && fd[ASM.slugs.sponsored] === F.sponsoredYes) || !!(b.sponsor && b.sponsor.id)) ? 1 : 0,   // v1.0.63 (D14): the switch, or a section sponsor set on Revenue
      dek: len(summary) > ASM.dekMax ? t(summary).substring(0, ASM.dekCut) + '…' : t(summary),
      linkUrl: ASM.urls.splash + '/?n=' + t(nl && nl.id) + '&to=' + site + ASM.paths.article + t(afd.slug) +
               utmBase + '&utm_content=' + ASM.utm.fa + t(pos),
      dekFull: t(summary),
      linkDirect: site + ASM.paths.article + t(afd.slug),
      paidBy: isPaid ? t(gp(b, 'payer.fieldData.name')) : '',
      paidAdImage: (isPaid && len(payerRedirect) > 0) ? ucSized(firstAd('bannerLink', payerId), ASM.uc.ad) : '',   // v1.0.192 sized
      paidAdLink: (isPaid && len(payerRedirect) > 0)
        ? tagLink(payerRedirect, '&utm_content=' + ASM.utm.pa + t(pos) + '&utm_term=' + t(payerId)) : '',   // v1.0.182
      photoBase: ucBase(afd[JOIN.article.ogSrc]) || t(afd[JOIN.article.ogSrc]).replace(RX.photo, '/'),   // v1.0.123 from the photo ID
      recipe: mainRecipe(F, afd),   // v1.0.166
    };
    const sec = fdOf(b.section), sp = fdOf(b.sponsor), re = fdOf(b.re), ag = fdOf(b.reAgent), au = fdOf(b.author);
    const sponsorId = b.sponsor ? b.sponsor.id : null;
    const sponsorRedirect = sponsorId ? firstAd('redirectLink', sponsorId) : '';   // v1.0.187: the sponsor's own link (fix 4)
    const frName = ifempty(sec.name, fr.name);
    // v1.0.131 — the franchise band: the section's PRODUCT LIBRARY item, else the design-json one
    const bandFd = len(fdOf(b.franchisePL).slug) > 0 ? fdOf(b.franchisePL) : fr;
    const frLink = len(bandFd.slug) > 0
      ? site + Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {}).franchise + t(bandFd.slug) +
        '?title=' + encodeURIComponent(t(tfd.slug).toLowerCase())
      : '';
    heavy.push({
      skin: rawJson(sec.skin, 'SECTIONS skin (block ' + b.id + ')', run),
      listings: reCards,
      cards: txaCards.concat(evCards),   // F-3 closed (v1.0.40): a real list here; the missing comma was in 206's typed JSON only
      template: q(D[JOIN.design.template]),
      templateWeb: q(D[JOIN.design.templateWeb]),
      blockType: q(blockLabel),
      position: pos,
      x_endGroup: gp(fd, JOIN.block.endGroup) ? 1 : 0,
      f_headline: q(afd.name),
      f_flag: q(afd['banner-statement']),
      f_subhead: q(afd['sub-title']),
      f_teaser: q(d.dek),
      f_teaserFull: q(d.dekFull),
      f_linkDirect: d.linkDirect,
      f_paidBy: q(d.paidBy),
      f_photoSrc: d.photoBase,
      f_photo: len(d.photoBase) > 0 ? ucCropped(d.photoBase, 'photo', d.recipe) : '',           // v1.0.166 positioned when set
      f_photoTall: len(d.photoBase) > 0 ? ucCropped(d.photoBase, 'photoTall', d.recipe) : '',
      f_photoWide: len(d.photoBase) > 0 ? ucCropped(d.photoBase, 'wide', d.recipe) : '',           // v1.0.167 web and email centred stories
      f_photoSide: len(d.photoBase) > 0 ? ucCropped(d.photoBase, 'photoSide', d.recipe) : '',      // v1.0.167 web side-photo stories (Square frame)
      f_photoSmall: len(d.photoBase) > 0 ? ucCropped(d.photoBase, 'photoSmall', d.recipe) : '',    // v1.0.167 Around Town rows (Square frame)
      f_photoCredit: q(afd.photographer),
      f_author: noByline(afd) ? '' : q(afd.writername),                                          // v1.0.229 No byline
      f_authorTitle: (noByline(afd) || afd['hide-writer-titles'] === true) ? '' : q(afd.writertitle),                 // v1.0.141
      f_coAuthor: noByline(afd) ? '' : q(afd['co-writername']),
      f_coAuthorTitle: (noByline(afd) || afd['hide-writer-titles'] === true) ? '' : q(afd['co-writertitle']),       // v1.0.141
      f_authorBusiness: (!noByline(afd) && afd['show-business-in-byline'] === true) ? q(au.name) : '',              // v1.0.141: the switch alone
      f_authorLogo: q(ucSized(au['logo-link'], ASM.uc.logo)),   // v1.0.192 sized
      f_rubric: q(fd.rubric),
      f_txaKicker: q(ifempty(dj.txaKicker, ifempty(gp(djI.types, 'txaKicker'), ifempty(djI.txaKicker,   // v1.0.77: the block's own theme first
        ifempty(gp(djT.types, 'txaKicker'), ifempty(djT.txaKicker, ASM.txaKickerDefault)))))),
      f_ctaText: q(afd['cta-button-text']),
      f_articleUrl: q(afd['redirect-link']),
      f_shortSummary: q(afd['short-article-summary']),
      f_link: q(d.linkUrl),
      f_sponsorName: q(sp.name),
      f_sponsorAd: q(sponsorId ? ucSized(firstAd('bannerLink', sponsorId), ASM.uc.ad) : ''),   // v1.0.154: current banner only, no default-paid-ad fallback; v1.0.192 sized
      f_sponsorLink: q(len(sponsorRedirect) > 0 ? tagLink(sponsorRedirect, '&utm_content=' + ASM.utm.sp + t(pos) + '&utm_term=' + t(sponsorId)) : ''),   // v1.0.187 fix 4
      f_sponsorId: q(sponsorId || ''), f_sponsorAdId: q(sponsorId ? firstAd('adId', sponsorId) : ''), f_sponsorSlot: q(ASM.utm.sp + t(pos)),   // v1.0.187
      f_payerId: q(payerId || ''), f_paidAdId: q(payerId ? firstAd('adId', payerId) : ''), f_paidSlot: q(ASM.utm.pa + t(pos)),          // v1.0.187
      f_franchiseName: q(frName),
      // PAIR (HC-P-IL1-4 with HC-P-IL1-5): the EMAIL copy of f_franchiseArt must stay a bare Uploadcare base (no recipe).
      // newsletter-render v1_24_1+ sizeArtForEmail() sizes only a bare base on a width-tagged <img>, and leaves any link
      // that already carries a recipe alone, with no warning. Add a recipe here and the email art goes out full size.
      // The web copy is sized below (blocks.map, ASM.uc.art). Change one side, change the other.
      f_franchiseArt: q(ucClean(ifempty(sec['section-art'], fr['ulc-section-image-link']))),      // v1.0.192 clean here; the web blocks get ASM.uc.art below (HC-P-IL1-4)
      f_franchiseMascot: q(ucSizedImg(bandFd[FRANCHISE_MASCOT], ASM.uc.logo)),                     // v1.0.131; v1.0.192 sized
      f_franchiseWordmark: q(ucSizedImg(bandFd[FRANCHISE_WORDMARK], ASM.uc.art)),                  // v1.0.131; v1.0.192 sized
      f_franchiseWordmarkPx: '',                                                                    // v1.0.131: filled by wordmarkSizes()
      f_franchiseBandColor: q(String(bandFd[FRANCHISE_BAND] || '').trim()),                         // v1.0.131
      f_franchiseLink: frLink,                                                                      // v1.0.131
      f_franchiseLinkEmail: frLink ? frLink + utmAmp + '&utm_content=' + ASM.utm.fr + t(pos) : '',  // v1.0.131
      f_reAddress: q(re.name),
      f_rePhoto: ucSized(rePhotoOf(re), ASM.uc.re),        // v1.0.192 from the photo ID (was: file name dropped only)
      f_reLink: q(len(re['listing-link']) > 0 ? tagLink(re['listing-link'], '&utm_content=' + ASM.utm.re + t(pos)) : ''),   // v1.0.187 fix 5
      f_rePrice: re['hide-price'] === true ? '' : (num0(re['property-price']) > 0 ? '$' + fmtNumber0(re['property-price']) : ''),
      f_reBeds: q(re.bedrooms),
      f_reBaths: q(re.bathrooms),
      f_reSqft: q(re['sq-ft']),
      f_reBrokerage: q(re.brokerage),
      f_reAgent: q(ag.name),
      f_reAgentLogo: q(ucSized(ag['business-logo-ulc-link'], ASM.uc.logo)),   // v1.0.192 sized
      x_sponsored: d.sponsored,
      x_hasPhoto: len(afd[JOIN.article.ogSrc]) > 0 ? 1 : 0,
      x_hasAuthor: (!noByline(afd) && len(afd.writername) > 0) ? 1 : 0,   // v1.0.229
      x_showPhotoCredit: afd['show-photo-credits'] === true ? 1 : 0,
      x_hasCoAuthor: (!noByline(afd) && len(afd['co-writername']) > 0) ? 1 : 0,   // v1.0.229
      x_isEC: EC_RULE(afd, au),   // F-5 fixed (v1.0.40)
      x_hasREPhoto: rePhotoOf(re) ? 1 : 0,
      x_hasAgent: len(ag.name) > 0 ? 1 : 0,
      x_hasFranchise: len(frName) > 0 ? 1 : 0,
      f_paidAd: d.paidAdImage,
      f_paidAdLink: d.paidAdLink,
      x_isPaid: isPaid ? 1 : 0,
      f_evCount: evCards.length,
      x_evCount: evCards.length,
      x_hasSponsor: len(sp.name) > 0 ? 1 : 0,
    });
  });

  // 210 — both lanes, in position order (heavy first on a tie, as merge() does)
  const blocks = sortByPosition(heavy.concat(light), 'position');

  // 25311 — the render context
  const lbl = k => q(ifempty(gp(djI.labels, k), gp(djT.labels, k)));
  const theme = k => q(gp(djI.theme, k));
  const pd = nfd['publish-date'];
  // v1.0.62 (D6) — the Greeting block's title is the masthead line; legacy NEWSLETTER field only when the block has none
  const grBlock = data.blocks.find(b => F.CX.codeOf(effLabel(b) || '') === 'gr');
  const grTitle = grBlock ? t(fdOf(grBlock)[JOIN.block.greetTitle]) : '';
  const ctx = {
    ogImage: og.ogImage,
    titleName: q(tfd.name),
    titleTagline: q(tfd['title-tagline']),
    masthead: q(ucSized(sfd['email-masthead-url'], ASM.uc.art)),   // v1.0.192 sized
    publisherName: q(ufd.name),
    publisherPerson: q(ufd['contact-name']),
    publisherPhone: q(ufd['business-phone']),
    publisherPhoneTel: t(ufd['business-phone']).replace(/[^0-9+]/g, ''),
    publisherHeadshot: q(ucSized(tfd['publisher-headshot-ulc-link'], ASM.uc.headshot)),   // v1.0.192 sized
    issueNo: q(nfd['issue-no']),
    issueTitle: q(ifempty(grTitle, nfd[JOIN.publish.greetTitle])),   // v1.0.62 (D6): Greeting block title, legacy field as fallback
    emailTitle: q(nfd[JOIN.publish.subject]),   // v1.0.62 (D13): the email <title> only; never body copy
    publishDate: q(styleDate(pd, c.dateStyle || '', false)),   // v1.0.62 (D3): calendar date; v1.0.117: the title's date style, full month
    utm: q(utmBase),
    previewText: q(''),   // v1.0.61: subject and preview are envelope fields and appear nowhere in the HTML; email-shell v15 drops the token
    publishDateShort: q(fmtCalDate(pd, 'MMM D')),   // v1.0.62 (D3)
    issueDateNumeric: fmtCalDate(pd, 'M.DD'),   // v1.0.62 (D3)
    publishYear: q(fmtCalDate(pd, 'YYYY')),   // v1.0.62 (D3)
    issueUrl: q(site + ASM.paths.issue + t(nfd.slug)),
    bgColor: q(tfd['nl-background']),
    themeAccent: theme('accent'),
    themeBg: theme('background'),
    closingNote: q(nfd['closing-note']),
    themeOrnament: theme('ornament'),
    themeMasthead: theme('mastheadArt'),
    lblAroundTown: lbl('aroundTown'),
    lblAroundTownEyebrow: lbl('aroundTownEyebrow'),
    aroundTownTeaser: lbl('aroundTownTeaser'),
    lblPartners: lbl('partners'),
    lblReadStory: lbl('readStory'),
    postmarkTop: lbl('postmarkTop'),
    postmarkBottom: lbl('postmarkBottom'),
    postmarkCenter: lbl('postmarkCenter'),
    'weather-lat': hasWeather ? q(tfd['weather-lat']) : '',   // v1.0.42: only with an LW block
    'weather-lon': hasWeather ? q(tfd['weather-lon']) : '',
    'weather-off': hasWeather ? '' : '1',
    'weather-tz': q(tfd['title-timezone']),
    'weather-date': q(sendDayOf(nfd[JOIN.publish.sendAt], tz) || pd),   // v1.0.117: the send day, else the issue date
    publisherEmail: q(ufd['business-email']),
    title: compileTitleOf(run, sfd, ufd, c.fontCatalog),   // v1.0.87, Title Design S1; v1.0.192 logo sized; v1.0.231 publisher brand, chains, link
    djTitle: rawJson(tfd['design-json'], 'TITLES-ADMIN design-json', run),
    djIssue: rawJson(pfd['design-json'], 'PUBLICATION PLAN design-json', run),
  };

  // 212, 213 — the two bodies. Same blocks, same context.
  const clone = v => JSON.parse(JSON.stringify(v));
  return {
    // v1.0.225 — the email tile prints the Email teaser (short-article-summary) in full when the article has one
    email: { surface: 'email', shell: t(tfd['shell-template']), tokens: t(tfd[JOIN.title.tokens]), context: ctx,
             blocks: blocks.map(b => (b && String(b.f_shortSummary || '').trim()) ? Object.assign({}, b, { f_teaser: b.f_shortSummary }) : b) },
    web: { surface: 'web', shell: t(tfd['web-shell-template']), tokens: t(tfd[JOIN.title.tokens]), context: clone(ctx),
           blocks: clone(blocks).map(b => (b && b.f_franchiseArt) ? Object.assign(b, { f_franchiseArt: ucSized(b.f_franchiseArt, ASM.uc.art) }) : b) },   // v1.0.192 (HC-P-IL1-4)
    og,
    counts: { blocks: blocks.length, heavy: heavy.length, light: light.length,
              blocksInPlan: data.blocks.length - skipped.filter(s => s.kind === 'not-email').length,   // v1.0.62 (D1): a not-email block is not a block the email could hold
              skipped: skipped.length },
    skipped: sortByPosition(skipped, 'position'),
    filled: sortByPosition(filled, 'position'),                         // v1.0.77
  };
}

// 262 to 301 — the light lane: ads, greeting, weather, dividers, spacers.
function lightBlock(b, fd, D, F, tfd, nfd, tagFor, tagLink) {   // v1.0.183: + tagLink
  const pos = fd.position;
  const ad = fdOf(b.ad);                                  // 280
  const redirect = ad['redirect-link'];
  const kind = F.houseKindOf(ad[ASM.slugs.houseKind]);
  const button = ad['house-button-link'];
  return {
    template: q(D[JOIN.design.template]),
    templateWeb: q(D[JOIN.design.templateWeb]),
    blockType: q(fd[JOIN.block.type]),   // 206 sends the option id here, not a label
    position: pos,
    x_endGroup: gp(fd, JOIN.block.endGroup) ? 1 : 0,
    x_pinned: fd[JOIN.block.pin] === true ? 1 : 0,   // v1.0.173: the web rotator leaves this banner in its spot
    f_adImage: q(ucSized(adPicture(ad, 'banner'), ASM.uc.ad)),   // v1.0.192 sized (was as stored); v1.0.213 img-main by type
    f_adLink: q(len(redirect) > 0
      ? tagLink(redirect, '&utm_content=' + ASM.utm.ba + t(pos) + '&utm_term=' + t(ad['customer-id'])) : ''),   // v1.0.182
    f_adName: q(ad['customer-name']),
    f_adId: q((b.ad && b.ad.id) || ''),                                   // v1.0.187: the collector's ad markers
    f_customerId: q(ad['customer-id']),                                   // v1.0.187
    f_slot: q((kind ? ASM.utm.ha : ASM.utm.ba) + t(pos)),                 // v1.0.187: the email's utm_content code
    f_greetingTitle: q(fd[JOIN.block.greetTitle]),              // v1.0.62 (D6): the block's title alone; no salutation fallback
    f_greetingSalutation: q(tfd['greeting-salutation']),         // v1.0.62 (D6): the card's opening line, every issue
    f_greetingBody: q(ifempty(fd[JOIN.block.greetParagraph], nfd['entry-paragraph-for-each-newsletter'])),      // v1.0.61: the block outranks the legacy NEWSLETTER field
    f_greetingSupershort: q(ifempty(fd[JOIN.block.greetSupershort], nfd['super-short-greeting'])),            // v1.0.61: same
    f_blockText: q(fd[JOIN.block.blockText]),
    f_houseKind: kind,
    ...F.hkFlags(kind),                                     // v1.0.84: f_hkSubscribe, f_hkBookmark, f_hkAdvertise, f_hkTellANeighbor ...
    f_houseEyebrow: q(ad['house-eyebrow']),
    f_houseHeadline: q(ad['house-headline']),
    f_houseCopy: q(ad['house-copy']),
    f_houseButtonText: q(ad['house-button-text']),
    f_houseButtonLink: q(len(button) > 0
      ? tagLink(button, '&utm_content=' + ASM.utm.ha + t(pos)) : ''),   // v1.0.182
    f_houseArt1: q(ad['house-art-1']),
    f_houseArt2: q(ad['house-art-2']),
    f_houseArt3: q(ad['house-art-3']),
    f_rubric: q(fd.rubric),
    x_sold: len(fd[JOIN.block.ad]) > 0 ? 1 : 0,
  };
}

// ── /assemble and /assemble-diff (v1.0.37) ──────────────────

// The render Worker, through the service binding RENDER (Cloudflare
// dashboard → this Worker → Settings → Bindings → Service binding,
// name RENDER, service newsletter-render). A Worker cannot fetch another
// Worker on the same workers.dev subdomain by its address.
async function renderVia(env, body) {
  if (!env.RENDER || typeof env.RENDER.fetch !== 'function') {
    throw httpErr(500, 'The service binding RENDER is not set on this Worker. Add it: Settings → Bindings → Service binding, name RENDER, service newsletter-render.');
  }
  const res = await env.RENDER.fetch('https://newsletter-render/render', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  return { status: res.status, html: await res.text(),
           bytes: res.headers.get('X-IX-Email-Bytes'), blocks: res.headers.get('X-IX-Email-Blocks'),
           weather: res.headers.get('X-IX-Weather') };                                       // weather v1.0.47
}

// GET /preview?contextNlId=&parentId=  (v1.0.47) Layout's Preview. Same
// origin rule as /plan-board. Assembles and renders both surfaces with
// block markers; writes nothing.
// v1.0.67 — the issue digest the greeting is written from (106 Gap S4).
// Browser route, same origin rule as /plan-board. Reads the board, then
// shapes the article, event and Find records it already fetched.
// v1.0.68 — the words basis (see the header). Pure functions over the
// records the board already fetched; nothing here calls Webflow.
const BASIS_V = 1;
const BASIS_NAME_MAX = 48;   // HC-W-68-3
// ── v1.0.69 · release lock and the stale test ──────────────────────
const RELEASE_MSG = 'This issue is released. Unlock it in the IPP first.';   // HC-W-69-1
const NOT_COMPILED_MSG = 'This issue has not been compiled. Compile it before you clone it or add an edition. Nothing was cloned.';   // v1.0.134, HC-W-134-3
const RELEASE_ID_PARAMS = ['planId', 'nlId', 'contextNlId'];                  // HC-W-69-2

// publish-step-state → object ({} when empty or not JSON; a warning names the newsletter)
function parseStepState(raw, run, name) {
  if (raw == null || String(raw).trim() === '') return {};
  try { const o = JSON.parse(String(raw)); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; }
  catch (e) { if (run) run.warn('NEWSLETTER "' + String(name || '') + '": publish-step-state is not valid JSON; its stamps read as empty.'); return {}; }
}
// The three stamps the header reads, each null when absent (S6 ruling 1 shapes).
function stampsOf(o) {
  const obj = k => (o && typeof o === 'object' && o[k] && typeof o[k] === 'object') ? o[k] : null;
  const str = v => (v == null || String(v).trim() === '') ? null : String(v);
  const c = obj('check'), m = obj('compile'), r = obj('release');
  return {
    check:   c ? { fixes: Number.isFinite(Number(c.fixes)) ? Number(c.fixes) : null, at: str(c.at) } : null,
    compile: m ? { at: str(m.at), basisAt: str(m.basisAt), basisSig: str(m.basisSig),
                   kb: Number.isFinite(Number(m.kb)) ? Number(m.kb) : null,
                   links: (m.links && typeof m.links === 'object') ? m.links : null } : null,
    release: r ? { at: str(r.at), compileAt: str(r.compileAt) } : null,
  };
}
function releaseOf(stamps) {
  const r = stamps && stamps.release;
  const at = r && r.at ? r.at : null;
  return { released: !!at, at, compileAt: at ? (r.compileAt || null) : null };
}
// The plan's rows as saved: newest stamp, count and a signature over every row.
function savedOf(rows) {
  const stampOf = b => String(b.lastUpdated || b.createdOn || '');
  let at = '';
  const parts = (rows || []).map(b => { const t = stampOf(b); if (t > at) at = t; return b.id + ':' + t; }).sort();
  const rowsSig = parts.length ? fnv1a(parts.join('|')) : null;
  return { at: at || null, rows: (rows || []).length, sig: rowsSig, rowsSig, wordsSig: null, what: 'blocks' };
}
// v1.0.72 — fold the newsletter's words into plan.saved.sig once the publish block is built.
function wordsIntoSaved(board) {
  const sv = board && board.plan && board.plan.saved; if (!sv) return;
  const nl = (((board.publish || {}).newsletters) || [])[0], v = (nl && nl.values) || {};
  const w = ['subject', 'preview', 'closing'].map(k => String(v[k] == null ? '' : v[k])).join('\u001f');
  sv.wordsSig = fnv1a(w);
  sv.sig = fnv1a(String(sv.rowsSig || '') + '|' + sv.wordsSig);
}
// plan id → its NEWSLETTER, the newest when several point at it; null when none.
async function newsletterOfPlan(run, C, planId) {
  const mine = list => (list || []).filter(n => refId((n.fieldData || {})[JOIN.newsletter.plan]) === planId);
  let found = mine(await run.cachedList('newsletter', C.newsletter));
  if (!found.length) found = mine(await run.listAll(C.newsletter));
  if (!found.length) return null;
  found.sort((a, b) => String(b.lastUpdated || '').localeCompare(String(a.lastUpdated || '')));
  return found[0];
}

const STAMP_FIELDS = [JOIN.publish.stepState, JOIN.publish.status, JOIN.publish.authorizedAt];   // HC-W-71-1: the NEWSLETTER fields the IPP may write while released
// v1.0.74 — THE ONE TABLE OF WORD RANGES (HC-W-74-1). Keyed the way the
// Words tab names its cards. field = the CMS field the words live in
// (NEWSLETTER for the inbox and closing words, written by 124 nlmeta;
// NL-BLOCKS on the GR row for the greeting, written by 122). /plan-board
// answers it as words.ranges and words.labels; the pages read it there.
const WORD_RULES = {
  subject:    { field: JOIN.publish.subject,  label: 'Subject line',   min: 20,  max: 50  },
  preview:    { field: JOIN.publish.preview,  label: 'Preview text',   min: 40,  max: 90  },
  closing:    { field: JOIN.publish.closing,  label: 'Closing',        min: 1,   max: 105 },
  title:      { field: JOIN.block.greetTitle, label: 'Greeting title', min: 1,   max: 49  },
  supershort: { field: JOIN.block.greetSupershort, label: 'Short greeting', min: 1,   max: 139 },
  paragraph:  { field: JOIN.block.greetParagraph, label: 'Greeting paragraph', min: 550, max: 600 },
};
const wordsBoardOf = () => {
  const ranges = {}, labels = {};
  Object.keys(WORD_RULES).forEach(k => { ranges[k] = [WORD_RULES[k].min, WORD_RULES[k].max]; labels[k] = WORD_RULES[k].label; });
  return { ranges, labels };
};
// The ranges checked on every nlmeta write (v1.0.73), by NEWSLETTER field:
// derived from WORD_RULES, so the write and the pages share one source.
const WORD_RANGES = {};
Object.keys(WORD_RULES).forEach(k => { const r = WORD_RULES[k]; if (r.field === JOIN.publish.subject || r.field === JOIN.publish.preview || r.field === JOIN.publish.closing) WORD_RANGES[r.field] = { label: r.label, min: r.min, max: r.max }; });
const SKIP_OPS = ['article-section'];                                     // HC-W-73-2: 124 ops that write no plan row
const foldWords = v => String(v == null ? '' : v).replace(/\s*[\r\n]+\s*/g, ' ').replace(/[ \t]+/g, ' ').trim();   // as ipp-words fold()
// The word fields a batch carries that miss their range; [] when all fit.
function badWordsOf(values) {
  const out = [];
  Object.keys(values || {}).forEach(k => {
    const r = WORD_RANGES[k]; if (!r) return;
    const n = foldWords(values[k]).length;
    if (n < r.min || n > r.max) out.push({ field: k, label: r.label, length: n, min: r.min, max: r.max });
  });
  return out;
}
const wordsMsg = bad => bad.map(w => w.label + (w.length ? ' is ' + w.length + ' characters' : ' is empty') + ', needs ' + w.min + ' to ' + w.max + '.').join(' ');

// v1.0.70 — the plan a Scenario 124 batch writes: the first op's row (its
// publication-plan), else the first op's body (a create or clone carries
// the plan reference in fieldData), or, for op splash, the NEWSLETTER id.
async function planOfBatch(run, C, batch) {
  const ops = batch.ops || [], op = batch.op;
  const idOf = o => (o && typeof o === 'object' && /^[0-9a-f]{24}$/.test(String(o.id || '').trim())) ? String(o.id).trim() : '';
  const bodyPlan = o => {
    let b = o && o.body;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { return ''; } }
    const fd = b && typeof b === 'object' ? (b.fieldData || b.fields || b) : null;
    const p = fd ? refId(fd[JOIN.block.plan]) : null;
    return p && /^[0-9a-f]{24}$/.test(p) ? p : '';
  };
  if (SKIP_OPS.indexOf(op) >= 0) return { skip: true };                   // v1.0.73: passes by rule, never by lookup (HC-W-73-2)
  if (op === 'splash') { const id = ops.map(idOf).find(Boolean); return id ? { nlId: id } : { why: 'op splash with no NEWSLETTER id' }; }
  if (op === 'nlmeta') {                                                   // v1.0.71: the IPP's stamps pass; words and send settings do not
    const id = ops.map(idOf).find(Boolean);
    if (!id) return { why: 'op nlmeta with no NEWSLETTER id' };
    const others = [], values = {};
    for (const o of ops) {
      let b = o && o.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
      const fd = b && typeof b === 'object' ? (b.fieldData || b.fields || {}) : {};
      Object.keys(fd).forEach(k => { if (STAMP_FIELDS.indexOf(k) < 0 && others.indexOf(k) < 0) others.push(k); if (WORD_RANGES[k]) values[k] = fd[k]; });   // v1.0.73: keep the word values for the range check
    }
    return others.length ? { nlId: id, fields: others, values } : { stampsOnly: true };
  }
  if (!/^[0-9a-f]{24}$/.test(C.blocks || '')) return { why: 'IX_CONFIG.collections.blocks is not set' };
  for (const o of ops) {                                                   // a row that exists: read its plan
    const id = idOf(o); if (!id) continue;
    const row = await run.getHome('nl_blocks', 'NL-BLOCKS', C.blocks, id);   // v1.0.190: the home table on "d1"
    const p = row ? refId((row.fieldData || {})[JOIN.block.plan]) : null;
    if (p) return { planId: p };
  }
  for (const o of ops) { const p = bodyPlan(o); if (p) return { planId: p }; }   // a row being created: the plan is in its body
  return { why: 'no op names an existing NL-BLOCKS row or carries publication-plan' };
}

// v1.0.168 — the plan's NEWSLETTER from the plan's own newsletter-item-id (HC-P-RC-2): one GET of the plan,
// one of the NEWSLETTER. Used only when that NEWSLETTER exists and points back at the plan; otherwise the
// v1.0.69 list lookup (newsletterOfPlan), named in the warnings. Returns { nl, from } with from
// 'plan-field' | 'list' | 'none'.
async function newsletterForCheck(run, C, planId) {
  if (/^[0-9a-f]{24}$/.test(C.plan || '')) {
    const plan = await run.getItem('PUBLICATION PLAN', C.plan, planId);
    const id = plan ? String((plan.fieldData || {})[JOIN.planBoard.nlItemId] || '').trim() : '';
    if (/^[0-9a-f]{24}$/.test(id)) {
      const nl = await run.getItem('NEWSLETTER', C.newsletter, id);
      const back = nl ? refId((nl.fieldData || {})[JOIN.newsletter.plan]) : null;
      if (nl && (!back || back === planId)) return { nl, from: 'plan-field' };
      run.warn('PUBLICATION PLAN ' + planId + ' names NEWSLETTER ' + id + ' in ' + JOIN.planBoard.nlItemId + ', but ' +
        (nl ? 'that NEWSLETTER points at another plan' : 'that item was not found') + '; the NEWSLETTER list was read instead.');
    } else if (plan) {
      run.warn('PUBLICATION PLAN ' + planId + ' has no ' + JOIN.planBoard.nlItemId + '; the NEWSLETTER list was read instead.');
    }
  }
  const n = await newsletterOfPlan(run, C, planId);
  return { nl: n, from: n ? 'list' : 'none' };
}

// GET /release-check?planId=  (or ?nlId= / ?contextNlId=), or
// POST /release-check { op, batch } (v1.0.70). Key locked, for the Make
// scenarios that write a plan; reads the NEWSLETTER fresh.
// v1.0.168: answers inside RC_BUDGET_MS and never sleeps on a busy Webflow;
// busy or out of time = 503 { checked:false }, which 124 v2.27 lets through.
async function releaseCheckRoute(env, ctx, url, request) {
  if (!anyKey(env)) return fail(500, 'IX_KEY is not set on this Worker.');
  if (!keyOk(env, request)) return fail(401, 'Missing or wrong X-IX-Key header.');
  if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  const t0 = Date.now();
  const cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
  const C = cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.newsletter || '')) return fail(500, 'IX_CONFIG.collections is missing: newsletter.');
  let planId = (url.searchParams.get('planId') || '').trim();
  let nlParam = (url.searchParams.get('nlId') || url.searchParams.get('contextNlId') || '').trim();
  let batch = null;                                                       // v1.0.70: the POST form carries a 124 batch
  if (request.method === 'POST') {
    let body = null;
    try { body = await request.json(); } catch (e) { return fail(400, 'The body is not JSON. Send { op, batch }.'); }
    if (!body || typeof body !== 'object') return fail(400, 'Send { op, batch }.');
    batch = { op: String(body.op || '').trim(), ops: [] };
    let b = body.batch;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { return fail(400, 'batch is not JSON.'); } }
    batch.ops = b && Array.isArray(b.ops) ? b.ops : Array.isArray(b) ? b : [];
    if (!planId && !nlParam && !batch.ops.length) return fail(400, 'The batch has no ops.');
  }
  if (!planId && !nlParam && !batch) return fail(400, 'Missing planId or nlId.');
  if (planId && !/^[0-9a-f]{24}$/.test(planId)) return fail(400, 'Malformed planId.');
  if (nlParam && !/^[0-9a-f]{24}$/.test(nlParam)) return fail(400, 'Malformed nlId.');
  const deadline = t0 + RC_BUDGET_MS;
  const sw = await readSwitch(env, 'release-check');                                       // v1.0.190
  const run = new Run(env, ctx, cfg, true, Object.assign({ noWait: true, deadline }, cloneReadOpts(sw)));     // v1.0.168; switch v1.0.190
  if (sw.why) run.warn(sw.why);
  let nlFrom = nlParam ? 'param' : 'none';
  const meta = () => Object.assign(run.meta(null), { nlFrom, budgetMs: RC_BUDGET_MS, reads: readsMeta(sw) });   // reads v1.0.190
  const busy = why => json({ ok: false, released: false, checked: false, planId: planId || null, nlId: null,
    error: 'Webflow is busy; the release check could not run.', why, meta: meta() }, 503);
  const work = (async () => {
    let nlId = nlParam;
    if (!planId && !nlId && batch) {                                        // v1.0.70: find the plan the batch writes
      const found = await planOfBatch(run, C, batch);
      if (found.skip) return json({ ok: true, released: false, checked: true, skipped: true, op: batch.op, planId: null, nlId: null, meta: meta() }, 200);   // v1.0.73: HC-W-73-2
      if (found.stampsOnly) return json({ ok: true, released: false, checked: true, stampsOnly: true, planId: null, nlId: null, meta: meta() }, 200);   // v1.0.71: the IPP's own stamps on a released issue
      if (found.values) {                                                   // v1.0.73: the words meet their ranges at the write, released or not (HC-W-73-1)
        const bad = badWordsOf(found.values);
        if (bad.length) return json({ ok: false, released: false, checked: true, words: bad, nlId: found.nlId, planId: null, error: wordsMsg(bad), meta: meta() }, 409);
      }
      if (!found.planId && !found.nlId) return json({ ok: true, released: false, checked: true, resolved: false, planId: null, nlId: null, warning: found.why || 'The batch names no row or plan this Worker can resolve.', meta: meta() }, 200);   // HC-W-70-1: fail open
      planId = found.planId || ''; nlId = found.nlId || '';
      if (nlId) nlFrom = 'param';
    }
    // v1.0.75 — RT-3, RT-4, RT-8: print items and notes are refused at the write (HC-W-75-1).
    if (batch && planId) {
      const held = await holdRefusalOf(run, C, planId, batch);
      if (held) return json({ ok: false, released: false, checked: true, hold: true, planId, nlId: nlId || null, error: held, meta: meta() }, 409);
    }
    // v1.0.171 — a sent issue (plan status in lockedPlanStatuses) refuses every write, stamp or no stamp.
    if (planId) {
      const sentMsg = await sentRefusalOf(run, C, planId);
      if (sentMsg) return json({ ok: false, released: false, sent: true, checked: true, planId, nlId: nlId || null, error: sentMsg, meta: meta() }, 409);
    }
    let nl = null;
    if (!nlId) {                                                            // v1.0.168: the plan names its NEWSLETTER
      const f = await newsletterForCheck(run, C, planId);
      nlFrom = f.from; nl = f.nl; nlId = nl ? nl.id : null;
    }
    // A plan with no NEWSLETTER yet (a new plan) is not released.
    if (!nlId) return json({ ok: true, released: false, checked: true, planId: planId || null, nlId: null, meta: meta() }, 200);
    if (!nl) nl = await run.getItem('NEWSLETTER', C.newsletter, nlId);
    if (!nl) return fail(404, 'nlId is not in the NEWSLETTER collection.');
    const fd = nl.fieldData || {};
    const rel = releaseOf(stampsOf(parseStepState(fd[JOIN.publish.stepState], run, String(fd.name || nlId))));
    const pid = planId || refId(fd[JOIN.newsletter.plan]) || null;
    if (rel.released) return json({ ok: false, released: true, checked: true, at: rel.at, compileAt: rel.compileAt, planId: pid, nlId, error: RELEASE_MSG, meta: meta() }, 409);
    if (!planId && pid) {                                                   // v1.0.171: the nlId form reaches the plan through the NEWSLETTER
      const sentMsg = await sentRefusalOf(run, C, pid);
      if (sentMsg) return json({ ok: false, released: false, sent: true, checked: true, planId: pid, nlId, error: sentMsg, meta: meta() }, 409);
    }
    return json({ ok: true, released: false, checked: true, planId: pid, nlId, meta: meta() }, 200);
  })();
  let timer = null;
  const outOfTime = new Promise(res => { timer = setTimeout(() => res('time'), Math.max(0, deadline - Date.now())); });
  try {
    const r = await Promise.race([work, outOfTime]);
    if (r === 'time') { work.catch(() => {}); return busy('No answer inside ' + Math.round(RC_BUDGET_MS / 1000) + ' s.'); }
    return r;
  } catch (e) {
    if (e && e.busy) return busy(e.message);
    return json({ ok: false, checked: false, error: (e && e.message) || String(e), meta: meta() }, (e && e.status) || 502);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8);
}
function basisName(v) { v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); return v.length > BASIS_NAME_MAX ? v.slice(0, BASIS_NAME_MAX - 1).trim() + '\u2026' : v; }
function basisOf(slots, R) {
  const a = [], e = [], f = [];
  const seenEv = new Set(), seenTx = new Set();
  (slots || []).slice().sort((x, y) => Number(x.position) - Number(y.position)).forEach(s => {
    const label = String(s.blockLabel || '').toUpperCase();
    if (s.assetType === 'article' && s.asset && !s.asset.missing) {
      const rec = R.articles && R.articles.get(s.asset.id), fd = (rec && rec.fieldData) || {};
      const text = [fd.name, fd['sub-title'], fd['banner-statement'], fd['post-summary'], fd['post-body']].map(v => plainOf(v, 0)).join('\u001f');   // HC-W-68-2
      a.push([s.asset.id, fnv1a(text), basisName(fd.name || s.asset.name), Number(s.position)]);
    } else if ((s.assetType === 'event' || label === 'EV') && Array.isArray(s.items)) {
      s.items.forEach(it => { if (it.missing || seenEv.has(it.id)) return; seenEv.add(it.id);
        const rec = R.events && R.events.get(it.id), fd = (rec && rec.fieldData) || {};
        const text = [fd.name, fd['event-date-time'], fd['event-location'], fd['venue-room'], fd['event-description']].map(v => plainOf(v, 0)).join('\u001f');   // HC-W-68-2
        e.push([it.id, fnv1a(text), basisName(fd.name || it.name)]); });
    } else if (label === 'TXA' && Array.isArray(s.items)) {   // HC-W-67-2: The Find
      s.items.forEach(it => { if (it.missing || seenTx.has(it.id)) return; seenTx.add(it.id);
        const rec = R.adsBy && R.adsBy.get(it.id), fd = (rec && rec.fieldData) || {};
        const text = [fd['short-title'], fd['short-text']].map(v => plainOf(v, 0)).join('\u001f');   // HC-W-68-2
        f.push([it.id, fnv1a(text), basisName(fd['short-title'] || it.name)]); });
    }
  });
  return JSON.stringify({ v: BASIS_V, a, e, f });
}
function parseBasis(str) {
  if (!str) return null;
  try { const o = JSON.parse(str); return (o && Number(o.v) === BASIS_V && Array.isArray(o.a)) ? { a: o.a, e: o.e || [], f: o.f || [] } : null; }
  catch (e) { return null; }
}
// The plain-English diff, old → new. kind: added | removed | moved | edited.
function basisDiff(stored, now) {
  const out = [];
  const sets = [['article', stored.a, now.a, true], ['event', stored.e, now.e, false], ['find', stored.f, now.f, false]];
  sets.forEach(([what, was, is, ordered]) => {
    const wasBy = new Map((was || []).map(r => [r[0], r])), isBy = new Map((is || []).map(r => [r[0], r]));
    (is || []).forEach(r => {
      const w = wasBy.get(r[0]);
      if (!w) { out.push({ kind: 'added', what, name: r[2], to: ordered ? r[3] : null }); return; }
      if (ordered && Number(w[3]) !== Number(r[3])) out.push({ kind: 'moved', what, name: r[2], from: Number(w[3]), to: Number(r[3]) });
      if (w[1] !== r[1]) out.push({ kind: 'edited', what, name: r[2] });
    });
    (was || []).forEach(w => { if (!isBy.has(w[0])) out.push({ kind: 'removed', what, name: w[2], from: ordered ? w[3] : null }); });
  });
  return out;
}
function basisOnBoard(slots, R) {
  const gr = (slots || []).filter(s => s.greeting && s.greeting.basis)[0];
  if (!gr) return null;
  const b = gr.greeting.basis;
  b.now = basisOf(slots, R);
  const stored = parseBasis(b.stored);
  if (b.stored && !stored) b.unreadable = true;   // a basis from another version, or hand-edited
  b.changes = stored ? basisDiff(stored, parseBasis(b.now)) : [];
  b.stale = !!(stored && b.changes.length);
  return b;
}

const GC = { bodyMax: 1500 };   // HC-W-67-1: characters of article body per article
function plainOf(v, max) {
  let x = noComments(v).replace(/<(br|\/p|\/li|\/h[1-6]|\/div)[^>]*>/gi, '\n').replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, '\u2019').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
  if (max && x.length > max) { const cut = x.slice(0, max), sp = cut.lastIndexOf(' '); x = (sp > max * 0.6 ? cut.slice(0, sp) : cut).trim() + '\u2026'; }
  return x;
}
async function greetingContextRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /greeting-context.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const planId = (url.searchParams.get('planId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(planId)) return out({ ok: false, error: 'Missing or malformed planId.' }, 400);
  const sw = await readSwitch(env, 'greeting-context');                                     // v1.0.190
  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1', cloneReadOpts(sw));
  if (sw.why) run.warn(sw.why);
  try {
    const got = await buildGreetingContext(run, planId);                                      // v1.0.190: body moved, answer unchanged
    const n = got.counts.articles + got.counts.events + got.counts.finds;
    return out(Object.assign({ ok: true }, got, { meta: Object.assign(run.meta(n), { reads: readsMeta(sw), copyAge: await run.copyAge() }) }), 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}
// v1.0.190 — /greeting-context's answer, built on a given Run (so /read-compare can build it from each source).
async function buildGreetingContext(run, planId) {
  {
    const board = await buildBoard(run, planId);
    const R = board._recs || {}; delete board._recs;
    const articles = [], events = [], finds = [];
    const seenEv = new Set(), seenTx = new Set();
    (board.slots || []).slice().sort((a, b) => Number(a.position) - Number(b.position)).forEach(s => {
      const label = String(s.blockLabel || '').toUpperCase();
      if (s.assetType === 'article' && s.asset && !s.asset.missing && R.articles) {
        const rec = R.articles.get(s.asset.id), f = (rec && rec.fieldData) || {};
        articles.push({ position: s.position, title: String(f.name || s.asset.name || ''), subTitle: String(f['sub-title'] || '').trim() || null,   // HC-W-67-3
          banner: String(f['banner-statement'] || '').trim() || null, summary: plainOf(f['post-summary'], 0) || null,
          body: plainOf(f['post-body'], GC.bodyMax) || null, writer: s.asset.writer || null, section: s.asset.sectionName || null });
      } else if ((s.assetType === 'event' || label === 'EV') && Array.isArray(s.items) && R.events) {
        s.items.forEach(it => { if (it.missing || seenEv.has(it.id)) return; seenEv.add(it.id);
          const rec = R.events.get(it.id), f = (rec && rec.fieldData) || {};
          events.push({ position: s.position, name: it.name, when: it.when || null, time: it.time || null, venue: it.venue || null,
            description: plainOf(f['event-description'], GC.bodyMax) || null }); });   // HC-W-67-3
      } else if (label === 'TXA' && Array.isArray(s.items) && R.adsBy) {   // HC-W-67-2: The Find
        s.items.forEach(it => { if (it.missing || seenTx.has(it.id)) return; seenTx.add(it.id);
          const rec = R.adsBy.get(it.id), f = (rec && rec.fieldData) || {};
          finds.push({ position: s.position, title: String(f['short-title'] || it.name || ''), text: plainOf(f['short-text'], GC.bodyMax) || null }); });
      }
    });
    const plan = board.plan || {};
    const grs = (board.slots || []).filter(s => s.greeting && s.greeting.basis)[0];   // v1.0.68
    return { plan: { id: planId, titleName: plan.titleName || null, date: plan.date || null }, articles, events, finds,
      basis: grs ? grs.greeting.basis : null,   // v1.0.68
      counts: { articles: articles.length, events: events.length, finds: finds.length }, bodyMax: GC.bodyMax };
  }
}

async function previewRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /preview.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = REQUIRED_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const nlId = (url.searchParams.get('contextNlId') || '').trim();
  const parentId = (url.searchParams.get('parentId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'Missing or malformed contextNlId.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(parentId)) return out({ ok: false, error: 'Missing or malformed parentId.' }, 400);

  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const { out: A } = await assembleIssue(run, nlId, parentId);
    const em = Object.assign({}, A.email, { markBlocks: true });
    const wb = Object.assign({}, A.web, { markBlocks: true });
    const [re, rw] = await Promise.all([renderVia(env, em), renderVia(env, wb)]);
    const errOf = r => {
      if (r.status === 200) return null;
      try { const j = JSON.parse(r.html); return j.error || ('render answered ' + r.status); } catch (e) { return 'render answered ' + r.status; }
    };
    let weather = null;
    try { weather = re.weather ? JSON.parse(re.weather) : null; } catch (e) { weather = null; }
    return out({
      ok: true, version: VERSION, at: new Date().toISOString(),
      email: { status: re.status, html: re.status === 200 ? re.html : '', bytes: re.bytes ? Number(re.bytes) : null, error: errOf(re) },
      web: { status: rw.status, html: rw.status === 200 ? rw.html : '', error: errOf(rw) },
      weather, counts: A.counts, skipped: A.skipped, filled: A.filled,   // filled v1.0.77
      meta: run.meta(A.counts.blocksInPlan),
    }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// ── /article-preview (v1.0.228, ASF Rethink A2) ──────────────
// The Article form's live preview. POST (text/plain JSON, so the browser sends it with no pre-flight):
//   { titleAdminId, articleId?, fields: { <ARTICLES slug>: value }, designId?, nlId? }
// The form's unsaved words (only the slugs in PREVIEW_SLUGS) are laid over the article as stored, then ONE block is
// built by the same assemble() Compile uses and drawn by newsletter-render with the title's own shells and block
// markers. Nothing is written anywhere. Same origin rule as /preview.
// Answers { ok, label, sectionName, designs: [{ id, name }], designId, issueDesign: { designId, issue } | null,
//           email: { html, error }, web: { html, error }, articleUrl, note }.
const PREVIEW_SLUGS = ['name', 'sub-title', 'banner-statement', 'post-summary', 'short-article-summary',   // HC-P-A2-3
  'writername', 'writertitle', 'co-writername', 'co-writertitle', 'photographer', 'show-photo-credits',
  'hide-writer-titles', 'show-business-in-byline', 'no-byline', 'paid-article', 'cta-button-text', 'redirect-link',   // v1.0.229 no-byline
  'main-image-ulc-link---1-1-ratio', 'main-image-media-id', 'section', 'associated-business-coc'];
async function articlePreviewRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, false);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /article-preview.' }, 403);
  if (request.method !== 'POST') return out({ ok: false, error: 'Only POST is supported on /article-preview.' }, 405);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = REQUIRED_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  let body;
  try { body = JSON.parse(await request.text()); } catch (e) { return out({ ok: false, error: 'The body is not JSON.' }, 400); }
  body = body && typeof body === 'object' ? body : {};
  const taId = String(body.titleAdminId || '').trim();
  const artId = String(body.articleId || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed titleAdminId.' }, 400);
  if (artId && !/^[0-9a-f]{24}$/.test(artId)) return out({ ok: false, error: 'Malformed articleId.' }, 400);
  const fields = body.fields && typeof body.fields === 'object' ? body.fields : {};

  const run = new Run(env, ctx, cfg, false);
  try {
    const [titles, titlesSite, publishers, designs, sections, customers, ads, franchisesAll, designSchema, blockSchema, article] = await Promise.all([
      run.cachedList('titles', C.titles),
      run.cachedList('titlesSite', C.titlesSite),
      run.cachedList('publishers', C.publishers),
      run.cachedList('designs', C.designs),
      run.cachedList('sections', C.sections),
      run.cachedList('customers', C.customers),
      run.cachedList('ads', C.ads),
      run.cachedList('franchises', C.franchises),
      run.cachedSchema('designs', C.designs),
      run.cachedSchema('blocks', C.blocks),
      artId ? run.getItem('articles', C.articles, artId) : Promise.resolve(null),
    ]);
    const ta = byId(titles, taId);
    if (!ta) return out({ ok: false, error: 'titleAdminId is not in the TITLES-ADMIN collection.' }, 404);
    if (artId && !article) return out({ ok: false, error: 'articleId is not in the ARTICLES collection.' }, 404);
    const tfd = fdOf(ta);
    const siteMatches = titlesSite.filter(t => refIds((t.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(ta.id));
    if (siteMatches.length !== 1) return out({ ok: false, error: siteMatches.length
      ? 'More than one TITLES item points at this TITLES-ADMIN record.' : 'No TITLES item points at this TITLES-ADMIN record.' }, 422);
    const titleSite = siteMatches[0];
    const publisher = byId(publishers, refId(tfd[JOIN.title.publisher]));

    // The article as stored, with the form's words laid over it.
    const afd = Object.assign({}, fdOf(article));
    Object.keys(fields).forEach(k => { if (PREVIEW_SLUGS.indexOf(k) > -1) afd[k] = fields[k]; });
    const art = { id: artId || 'preview', fieldData: afd };   // assemble takes an article block only when its article has an id
    const slug = String(fdOf(article).slug || '').trim();
    const base = { ok: true, version: VERSION, label: '', sectionName: '', designs: [], designId: null, issueDesign: null,
                   email: null, web: null, note: '',
                   articleUrl: (article && slug) ? ASM.urls.site + ASM.paths.article + slug : '' };

    { const cu = refId(afd[JOIN.article.author]) ? (index(customers).get(refId(afd[JOIN.article.author])) || null) : null;   // v1.0.229: the facts even with no tile
      await bylineFactsOn(base, afd, cu, (afd[JOIN.article.paid] === true && cu) ? cu : null, ta, publisher); }
    const F = await assemblerFacts(run);
    const section = byId(sections, refId(afd[JOIN.article.section]));
    base.sectionName = section ? String(fdOf(section).name || '').trim() : '';
    if (!section) return out(Object.assign(base, { note: 'Choose a Section to see the tiles. The Section decides the block.' }), 200);
    const st = F.sectionTypeOf(section);
    const label = st ? (F.articleTypeLabel[st] || st) : '';
    base.label = label;
    if (!label) return out(Object.assign(base, { note: 'The Section "' + base.sectionName + '" has no block type, so no tile can be drawn.' }), 200);
    const code = F.CX.codeOf(label);

    // Every live design of this block type for this title: the version switches.
    const CX = compileContext(run, cfg, optionMaps(blockSchema), designs, designSchema, null);
    const pool = ((designChoicesOf(run, CX, designs, taId, [], [label]) || {})[label] || []).filter(d => !d.house);
    base.designs = pool.map(d => ({ id: d.id, name: d.name }));
    if (!pool.length) return out(Object.assign(base, { note: 'No live design fits ' + label + ' blocks for this title.' }), 200);

    // The newest issue that holds this article: its block's design opens first.
    if (artId && /^[0-9a-f]{24}$/.test(C.blocks || '') && /^[0-9a-f]{24}$/.test(C.plan || '')) {
      try {
        const [rows, plans] = await Promise.all([plansBlocks(run, C, taId), run.cachedList('plans', C.plan)]);
        const hits = rows.filter(b => refIds(fdOf(b)[JOIN.block.article]).includes(artId))
          .map(b => { const p = byId(plans, refId(fdOf(b)[JOIN.block.plan])); return { b, p, date: p ? String(fdOf(p)[JOIN.planBoard.date] || '') : '' }; })
          .filter(x => x.p && pool.some(d => d.id === refId(fdOf(x.b)[JOIN.block.design])))
          .sort((a, b) => b.date.localeCompare(a.date));
        if (hits.length) base.issueDesign = { designId: refId(fdOf(hits[0].b)[JOIN.block.design]), issue: String(fdOf(hits[0].p).name || '').trim() };
      } catch (e) { run.warn('The issues that hold this article could not be read: ' + ((e && e.message) || e)); }
    }
    const want = String(body.designId || '').trim();
    const sole = soleDesignOf(designs, parseDJ(tfd[JOIN.title.designJson], 'TITLES-ADMIN', run), taId, label, code);
    const chosen = (want && pool.some(d => d.id === want)) ? want
      : base.issueDesign ? base.issueDesign.designId
      : (sole && pool.some(d => d.id === sole.id)) ? sole.id : pool[0].id;
    base.designId = chosen;

    // One block, joined the way buildIssue joins an article block.
    const custBy = index(customers);
    const author = refId(afd[JOIN.article.author]) ? (custBy.get(refId(afd[JOIN.article.author])) || null) : null;
    const payer = (afd[JOIN.article.paid] === true && author) ? author : null;
    await bylineFactsOn(base, afd, author, payer, ta, publisher);   // v1.0.229
    let franchisePL = null;
    try {
      const secSchema = await run.cachedSchema('sections', C.sections);
      const plField = ((secSchema && secSchema.fields) || []).find(f => /reference/i.test(String((f && f.type) || '')) &&
        f.validations && f.validations.collectionId === C.franchises) || null;
      const plId = plField ? refId(fdOf(section)[plField.slug]) : '';
      franchisePL = plId ? (index(franchisesAll).get(plId) || null) : null;
    } catch (e) { run.warn('SECTIONS schema could not be read, so the preview carries no franchise band.'); }
    const activeBannerAds = [];
    if (payer) {
      const r = currentRowsOf(payer, index((ads || []).filter(a => !a.isArchived)), null).banner;
      const link = r ? shapeContent(fdOf(r), 'banner') : '';
      if (link) activeBannerAds.push({ bannerLink: link, advertiserId: payer.id, redirectLink: String(fdOf(r)[JOIN.ad.redirectLink] || '').trim(), adId: String(r.id || '') });
    }
    const block = { id: 'preview', fieldData: { position: 1 }, design: byId(designs, chosen), article: art,
                    section, sectionFrom: 'article', author, payer, sponsor: null, ad: null, re: null, reAgent: null,
                    events: [], reListings: [], txaAds: [], franchisePL };
    const data = { context: { newsletter: { id: '', fieldData: {} }, title: ta, titleSite, publisher: publisher || null,
                              plan: { id: '', fieldData: {} }, franchises: [], activeBannerAds,
                              fontCatalog: await fontCatalogOf(run.env),   // v1.0.231
                              dateStyle: await dateStylePrefix(run, titleSite) },
                   blocks: [block] };
    const A = assemble(run, data, F);
    if (!A.counts.heavy) {
      const why = (A.skipped[0] && A.skipped[0].why) || 'The block could not be built.';
      return out(Object.assign(base, { note: why }), 200);
    }
    await wordmarkSizes(run, A);
    await paidLabelOnAssemble(run, data, A);
    // The shells need the issue's share picture; a lone preview block has none of its own when it is not FA. HC-P-A2-4.
    const pic = A.og.ogImage || String(afd[JOIN.article.ogSrc] || '').trim() || 'preview';
    [A.email, A.web].forEach(b => { if (!String(b.context.ogImage || '').trim()) b.context.ogImage = pic; });
    const em = Object.assign({}, A.email, { markBlocks: true });
    const wb = Object.assign({}, A.web, { markBlocks: true });
    const [re, rw] = await Promise.all([renderVia(env, em), renderVia(env, wb)]);
    const errOf = r => {
      if (r.status === 200) return null;
      try { const j = JSON.parse(r.html); return j.error || ('render answered ' + r.status); } catch (e) { return 'render answered ' + r.status; }
    };
    base.email = { html: re.status === 200 ? re.html : '', error: errOf(re) };
    base.web = { html: rw.status === 200 ? rw.html : '', error: errOf(rw) };
    base.meta = run.meta(1);
    return out(base, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.229 — the byline facts the article form shows read-only (V6). Never typed: the label is paidLabelOf's.
async function bylineFactsOn(base, afd, author, payer, ta, publisher) {
  const problems = [];
  const lab = await paidLabelOf(fdOf(publisher), fdOf(ta)[JOIN.title.tokens], problems);
  const cfd = fdOf(author);
  base.byline = {
    none: noByline(afd),
    customer: author ? String(cfd.name || '').trim() : '',
    expertOnClient: !!author && cfd['expert-contributor'] === true,
    expert: !!author && EC_RULE(afd, cfd) === 1,
    paid: payer ? String(fdOf(payer).name || '').trim() : '',
    label: lab.words, labelFrom: lab.from, problems,
  };
}

// v1.0.229 — GET /recent-writers?titleAdminId= : this title's writers, newest article first (V4).
async function recentWritersRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, false);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /recent-writers.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = ['articles', 'titles', 'titlesSite'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const taId = (url.searchParams.get('titleAdminId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(taId)) return out({ ok: false, error: 'Missing or malformed titleAdminId.' }, 400);
  const run = new Run(env, ctx, cfg, false);
  try {
    const [titlesSite, arts, schema] = await Promise.all([
      run.cachedList('titlesSite', C.titlesSite),
      run.cachedList('articles', C.articles),
      run.cachedSchema('ARTICLES', C.articles),
    ]);
    const sites = titlesSite.filter(t => refIds((t.fieldData || {})[JOIN.titleSite.titleAdmin]).includes(taId));
    if (sites.length !== 1) return out({ ok: false, error: sites.length
      ? 'More than one TITLES item points at this TITLES-ADMIN record.' : 'No TITLES item points at this TITLES-ADMIN record.' }, 422);
    const tf = ((schema && schema.fields) || []).find(f => /reference/i.test(String(f.type || '')) && !/multi/i.test(String(f.type || '')) &&
      f.validations && f.validations.collectionId === C.titlesSite);
    if (!tf) return out({ ok: false, error: 'ARTICLES has no reference field to TITLES, so the title\'s articles cannot be found.' }, 500);
    const siteId = sites[0].id, tx = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    const mine = arts.filter(a => !a.isArchived && refId((a.fieldData || {})[tf.slug]) === siteId && !noByline(a.fieldData || {}))
      .sort((a, b) => String(b.createdOn || '').localeCompare(String(a.createdOn || '')));
    const seen = new Set(), writers = [];
    for (const a of mine) {
      const f = a.fieldData || {};
      for (const w of [[f.writername, f.writertitle], [f['co-writername'], f['co-writertitle']]]) {
        const name = tx(w[0]); if (!name) continue;
        const k = name.toLowerCase(); if (seen.has(k)) continue;
        seen.add(k); writers.push({ name, title: tx(w[1]) });
        if (writers.length >= RECENT_WRITERS_MAX) break;
      }
      if (writers.length >= RECENT_WRITERS_MAX) break;
    }
    return out({ ok: true, writers, meta: run.meta(writers.length) }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// v1.0.41 — a date as a full ISO time for sorting, or '' when it is not a date.
function isoOf(v) {
  if (v == null || v === '') return '';
  const d = new Date(v);
  return isNaN(d.getTime()) ? '' : d.toISOString();
}

// v1.0.41 — the weather state Compile will meet, asked of newsletter-render
// (its /weather route holds the rule). Never throws.
async function weatherStateOf(env, tf, issueDate, days) {
  const lat = String(tf['weather-lat'] == null ? '' : tf['weather-lat']).trim();
  const lon = String(tf['weather-lon'] == null ? '' : tf['weather-lon']).trim();
  if (!lat || !lon) return { state: 'no-place' };
  if (!issueDate || !/^\d{4}-\d{2}-\d{2}/.test(String(issueDate))) return { state: 'no-date' };
  if (!env.RENDER || typeof env.RENDER.fetch !== 'function') {
    return { state: 'unknown', error: 'The service binding RENDER is not set on this Worker.' };
  }
  const q = new URLSearchParams({ lat, lon, date: String(issueDate) });
  const tz = String(tf['title-timezone'] == null ? '' : tf['title-timezone']).trim();
  if (tz) q.set('tz', tz);
  if (days != null && String(days).trim() !== '') q.set('days', String(days).trim());
  try {
    const res = await env.RENDER.fetch('https://newsletter-render/weather?' + q.toString());
    const r = await res.json();
    const out = { state: r.state || (r.ok ? 'ready' : 'failed') };
    ['date', 'availableOn', 'today', 'error'].forEach(k => { if (r[k]) out[k] = String(r[k]); });
    if (out.state === 'ready' && !out.date) out.date = String(issueDate).slice(0, 10);
    return out;
  } catch (e) {
    return { state: 'unknown', error: 'newsletter-render /weather: ' + ((e && e.message) || String(e)) };
  }
}

// Where two texts first and last differ. Prefix and suffix are the same.
function diffRegion(a, b, keep) {
  a = String(a == null ? '' : a); b = String(b == null ? '' : b);
  if (a === b) return { same: true, chars: a.length };
  const n = Math.min(a.length, b.length);
  let i = 0; while (i < n && a.charCodeAt(i) === b.charCodeAt(i)) i++;
  let j = 0; while (j < n - i && a.charCodeAt(a.length - 1 - j) === b.charCodeAt(b.length - 1 - j)) j++;
  const k = keep || 600;
  return {
    same: false, workerChars: a.length, storedChars: b.length, firstDiffAt: i,
    line: a.slice(0, i).split('\n').length,
    before: a.slice(Math.max(0, i - 200), i),
    worker: a.slice(i, a.length - j).slice(0, k), workerRegionChars: a.length - j - i,
    stored: b.slice(i, b.length - j).slice(0, k), storedRegionChars: b.length - j - i,
    after: a.slice(a.length - j, a.length - j + 120),
  };
}

// Line by line, each place the two differ (up to max), so one run shows
// every difference rather than only the first.
function lineHunks(a, b, max) {
  const A = String(a || '').split('\n'), B = String(b || '').split('\n');
  const LOOK = 40, out = [];
  let i = 0, j = 0;
  while (i < A.length && j < B.length && out.length < max) {
    if (A[i] === B[j]) { i++; j++; continue; }
    let best = null;
    for (let s = 1; s <= 2 * LOOK && !best; s++) {
      for (let k = 0; k <= s; k++) {
        const l = s - k;
        if (k > LOOK || l > LOOK) continue;
        if (i + k < A.length && j + l < B.length && A[i + k] === B[j + l] && A[i + k].trim() !== '') { best = [k, l]; break; }
      }
    }
    const wk = best ? A.slice(i, i + best[0]) : A.slice(i, i + 3);
    const st = best ? B.slice(j, j + best[1]) : B.slice(j, j + 3);
    const h = { workerLine: i + 1, storedLine: j + 1 };
    if (wk.length === 1 && st.length === 1) h.inLine = diffRegion(wk[0], st[0], 300);
    else { h.worker = wk.map(x => x.slice(0, 300)); h.stored = st.map(x => x.slice(0, 300)); }
    out.push(h);
    if (!best) { h.resynced = false; break; }
    i += best[0]; j += best[1];
  }
  return out;
}

function sizeReportDiff(workerJson, storedJson) {
  let w = [], s = [];
  try { w = JSON.parse(workerJson || '[]'); } catch (e) { w = []; }
  try { s = JSON.parse(storedJson || '[]'); } catch (e) { s = []; }
  const rows = [];
  for (let i = 0; i < Math.max(w.length, s.length); i++) {
    const a = w[i] || null, b = s[i] || null;
    if (!a || !b || a.t !== b.t || a.b !== b.b) rows.push({ i, worker: a, stored: b });
  }
  return { same: rows.length === 0, workerBlocks: w.length, storedBlocks: s.length, differ: rows };
}

async function assembleIssue(run, nlId, parentId) {
  const data = await buildIssue(run, nlId, parentId);
  const F = await assemblerFacts(run);
  const out = assemble(run, data, F);
  await wordmarkSizes(run, out);   // v1.0.131
  await paidLabelOnAssemble(run, data, out);   // v1.0.214
  return { data, out };
}

// v1.0.131 — every franchise wordmark's own size, "WxH", on both bodies.
async function wordmarkSizes(run, out) {
  const lists = [out && out.email && out.email.blocks, out && out.web && out.web.blocks].filter(Array.isArray);
  const urls = new Set();
  lists.forEach(l => l.forEach(b => { if (b && b.f_franchiseWordmark) urls.add(b.f_franchiseWordmark); }));
  const sizes = new Map();
  await Promise.all([...urls].map(async (u) => {
    try {
      const px = await run.cached('imgpx:' + u, async () => {
        const r = await imagePx(u);
        if (!r) throw new Error('size not readable');
        return r;
      }, 'image size');
      if (px && px.w > 0 && px.h > 0) sizes.set(u, px.w + 'x' + px.h);
    } catch (e) {
      run.warn('The franchise wordmark ' + u + ' could not be measured (' + String(e && e.message || e) + '); the email band shows the franchise name in words.');
    }
  }));
  lists.forEach(l => l.forEach(b => { if (b && b.f_franchiseWordmark) b.f_franchiseWordmarkPx = sizes.get(b.f_franchiseWordmark) || ''; }));
}

// v1.0.131 — a picture's pixel size from the start of its file: PNG, GIF,
// JPEG, WebP or SVG. null when the format or the file cannot be read.
async function imagePx(url) {
  const res = await fetch(url, { headers: { Range: 'bytes=0-65535' }, cf: { cacheTtl: 86400, cacheEverything: true } });
  if (!res.ok && res.status !== 206) throw new Error('HTTP ' + res.status);
  const b = new Uint8Array(await res.arrayBuffer());
  const u16 = (i) => (b[i] << 8) | b[i + 1], l16 = (i) => b[i] | (b[i + 1] << 8);
  const u32 = (i) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
  const l24 = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
  const ascii = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (b.length >= 24 && b[0] === 0x89 && ascii(1, 3) === 'PNG') return { w: u32(16), h: u32(20) };
  if (b.length >= 10 && ascii(0, 4) === 'GIF8') return { w: l16(6), h: l16(8) };
  if (b.length >= 30 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') {
    const kind = ascii(12, 4);
    if (kind === 'VP8 ') return { w: l16(26) & 0x3fff, h: l16(28) & 0x3fff };
    if (kind === 'VP8L') return { w: 1 + (((b[22] & 0x3f) << 8) | b[21]), h: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)) };
    if (kind === 'VP8X') return { w: 1 + l24(24), h: 1 + l24(27) };
    return null;
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { w: u16(i + 7), h: u16(i + 5) };
      i += 2 + u16(i + 2);
    }
    return null;
  }
  const text = new TextDecoder().decode(b.slice(0, 4096));
  const svg = /<svg\b[^>]*>/i.exec(text);
  if (svg) {
    const attr = (n) => { const m = new RegExp('\\s' + n + '\\s*=\\s*["\']([^"\']+)["\']', 'i').exec(svg[0]); return m ? m[1] : ''; };
    const w = parseFloat(attr('width')), h = parseFloat(attr('height'));
    if (w > 0 && h > 0 && !/%/.test(attr('width') + attr('height'))) return { w: Math.round(w), h: Math.round(h) };
    const vb = attr('viewBox').trim().split(/[\s,]+/).map(Number);
    if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) return { w: Math.round(vb[2]), h: Math.round(vb[3]) };
  }
  return null;
}

// GET /assemble?contextNlId=&parentId=[&fresh=1]   Header X-IX-Key.
// What 206 will call in place of its building half. Writes nothing.
async function assembleKeyed(run, nlId, parentId) {
  const { data, out } = await assembleIssue(run, nlId, parentId);
  // v1.0.39: the shape 206 v1.45 reads. Bodies as text; issue facts for
  // modules 214 (NEWSLETTER update), 26008 (answer) and 25317 (archive).
  const nl = data.context.newsletter, nfd = fdOf(nl), tfd = fdOf(data.context.title);
  return json({
    ok: true,
    emailBody: JSON.stringify(out.email),
    webBody: JSON.stringify(out.web),
    og: out.og,
    counts: out.counts,
    skipped: out.skipped,
    filled: out.filled,                                                 // v1.0.77
    issue: {
      nlId: nl && nl.id,
      name: nfd.name || '',
      publishDate: nfd['publish-date'] || '',
      slug: nfd.slug || '',
      titleName: tfd.name || '',
      githubPath: tfd['github-output-path'] || '',
    },
    meta: run.meta(out.counts.blocksInPlan),
  }, 200);
}

// ── v1.0.126 — GET /image-fields-cleanup (Image Fields S1, step 6) ─────
// See the v1.0.126 and v1.0.127 headers. One-time run. Writing needs X-Cleanup-Key.
//   no write=1 → reports what it would change; writes nothing.
//   write=1 [&limit=N] → writes, then checks every field Webflow echoes.
const IFC = { main: JOIN.article.ogSrc, og: 'main-image-for-og', alt: 'alt-text-for-image',
              mediaId: 'main-image-media-id' };   // existing slugs (HC-P-S9-2); alt-text-for-image goes in step 7

async function imageFieldsCleanupRoute(env, ctx, url, request) {
  if (request.method !== 'GET') return fail(405, 'Use GET.');
  if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  const write = url.searchParams.get('write') === '1';
  if (write) {                                                             // v1.0.127
    const k = String(env.CLEANUP_KEY || '').trim();
    if (!k) return fail(403, 'Writing is off: add the Worker variable CLEANUP_KEY first (delete it after the run).');
    if (request.headers.get('X-Cleanup-Key') !== k) return fail(401, 'Missing or wrong X-Cleanup-Key header.');
    if (!String(env.WEBFLOW_WRITE_TOKEN || '').trim()) return fail(403, 'Writing is off: add the Worker secret WEBFLOW_WRITE_TOKEN (a Webflow token with CMS write) first.');   // v1.0.129
  }
  const cfg = await loadConfig(env, true);
  if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
  const limRaw = url.searchParams.get('limit');
  const limit = limRaw == null || limRaw === '' ? Infinity : Number(limRaw);
  if (!(limit === Infinity || (Number.isInteger(limit) && limit >= 1))) return fail(400, 'limit must be a whole number, 1 or more.');
  const run = new Run(env, ctx, cfg, true);
  try {
    const plan = await imageFieldsCleanupPlan(run);
    if (!write) return json({ ok: true, dryRun: true, report: plan.report, sample: plan.sample, meta: run.meta(null) }, 200);
    const written = await imageFieldsCleanupWrite(run, plan, limit);
    return json({ ok: written.unconfirmed === 0 && !written.errors.length, dryRun: false, report: plan.report,
                  written, meta: run.meta(null) }, 200);
  } catch (e) {
    return json({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

async function imageFieldsCleanupPlan(run) {
  const C = run.cfg.collections || {};
  if (!/^[0-9a-f]{24}$/.test(C.articles || '')) throw httpErr(500, 'IX_CONFIG.collections.articles is not set.');
  if (!/^[0-9a-f]{24}$/.test(C.media || '')) throw httpErr(500, 'IX_CONFIG.collections.media is not set.');
  const both = async collId => {                       // draft and published versions, as /page-frame-backfill
    const keep = run.live;
    run.live = false; const draft = await run.listAll(collId);
    run.live = true; let live = [];
    try { live = await run.listAll(collId); } finally { run.live = keep; }
    return { draft, liveBy: new Map(live.map(i => [i.id, i])) };
  };
  const [AR, MD] = await Promise.all([both(C.articles), both(C.media)]);
  const mediaDraft = new Map(MD.draft.map(m => [m.id, m]));
  const str = v => t(v).trim();
  const mediaByPhoto = new Map();                               // v1.0.128: photo ID → MEDIA rows
  MD.draft.forEach(m => {
    if (m.isArchived) return;
    const b = ucBase(str(fdOf(m)[JOIN.media.imageUrl]));
    if (!b) return;
    if (!mediaByPhoto.has(b)) mediaByPhoto.set(b, []);
    mediaByPhoto.get(b).push(m);
  });

  // The clean Main link and the OG built from the article's own OG photo.
  const want = fd => {
    const main = str(fd[IFC.main]), og = str(fd[IFC.og]);
    const mb = ucBase(main), ogb = ucBase(og);
    const out = {}, why = {};
    if (!main) why.main = 'none';
    else if (!mb) why.main = 'not-uploadcare';
    else if (mb === main) why.main = 'clean';
    else { out[IFC.main] = mb; why.main = 'fixed'; }
    const src = ogb || mb;
    if (!src) why.og = 'none';
    else {
      const w = src + ASM.uc.og;
      why.og = w === og ? 'ok' : (ogb ? 'fixed' : 'from-main');
      if (w !== og) out[IFC.og] = w;
      if (ogb && mb && ogb !== mb) why.override = true;
    }
    return { out, why };
  };

  const rep = { articles: 0, main: { clean: 0, fixed: 0, none: 0, notUploadcare: 0 },
                og: { ok: 0, fixed: 0, fromMain: 0, none: 0 }, overrides: [], noMain: [], mainNotUploadcare: [],
                altsToCopy: 0, alts: [], articlesDraftToWrite: 0, articlesLiveToWrite: 0,
                mediaDraftToWrite: 0, mediaLiveToWrite: 0 };
  const art = { draft: [], live: [] }, med = { draft: [], live: [] }, sample = { articles: [] };
  AR.draft.forEach(a => {
    if (a.isArchived) return;
    rep.articles++;
    const fd = fdOf(a), slug = String(fd.slug || a.id);
    const d = want(fd);
    rep.main[d.why.main === 'not-uploadcare' ? 'notUploadcare' : d.why.main]++;
    rep.og[d.why.og === 'from-main' ? 'fromMain' : d.why.og]++;
    if (d.why.override) rep.overrides.push(slug);
    if (d.why.main === 'none') rep.noMain.push(slug);
    if (d.why.main === 'not-uploadcare') rep.mainNotUploadcare.push(slug + ' · ' + str(fd[IFC.main]).slice(0, 80));
    if (Object.keys(d.out).length) {
      art.draft.push({ id: a.id, slug, fieldData: d.out });
      if (sample.articles.length < 5) sample.articles.push({ slug,
        mainBefore: str(fd[IFC.main]), mainAfter: d.out[IFC.main] || '(unchanged)',
        ogBefore: str(fd[IFC.og]), ogAfter: d.out[IFC.og] || '(unchanged)' });
    }
    const lv = AR.liveBy.get(a.id);
    if (lv) { const l = want(fdOf(lv)); if (Object.keys(l.out).length) art.live.push({ id: a.id, slug, fieldData: l.out }); }

    // The article's alt goes onto its Main MEDIA row, only where that row has none.
    const alt = str(fd[IFC.alt]);
    if (!alt) return;
    const row = { slug, alt, action: '', via: '', mediaId: null };
    rep.alts.push(row);
    if (looksLikeFileName(alt)) { row.action = 'file-name'; return; }
    let mid = refId(fd[IFC.mediaId]), m = mid && mediaDraft.get(mid);
    if (m) row.via = 'media-id';
    else {                                                      // v1.0.128: find the row by its photo
      const pb = ucBase(str(fd[IFC.main]));
      const hits = pb ? (mediaByPhoto.get(pb) || []) : [];
      if (hits.length > 1) { row.action = 'several-media-rows'; row.mediaId = hits.map(h => h.id).join(','); return; }
      m = hits[0] || null;
      if (m) row.via = 'photo';
    }
    if (!m) { row.action = 'no-media-row'; return; }
    row.mediaId = m.id;
    const mAlt = str(fdOf(m)[JOIN.media.alt]);
    if (mAlt) { row.action = 'already-on-media' + (mAlt === alt ? ' (same)' : ' (different, MEDIA kept: ' + mAlt.slice(0, 80) + ')'); return; }
    row.action = 'copy';
    rep.altsToCopy++;
    med.draft.push({ id: m.id, slug, fieldData: { [JOIN.media.alt]: alt } });
    const ml = MD.liveBy.get(m.id);
    if (ml && !str(fdOf(ml)[JOIN.media.alt])) med.live.push({ id: m.id, slug, fieldData: { [JOIN.media.alt]: alt } });
  });
  rep.articlesDraftToWrite = art.draft.length; rep.articlesLiveToWrite = art.live.length;
  rep.mediaDraftToWrite = med.draft.length; rep.mediaLiveToWrite = med.live.length;
  return { C, art, med, report: rep, sample };
}

// v1.0.128 — an alt that is really a file name: an image extension, or an Uploadcare photo ID.
function looksLikeFileName(v) {
  const s = t(v).trim();
  return /\.(jpe?g|png|gif|webp|heic|heif|tiff?|avif|bmp)(\b|$)/i.test(s) ||
         /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(s);
}

async function imageFieldsCleanupWrite(run, plan, limit) {
  const C = plan.C;
  // limit counts articles: the first N articles with any change, their MEDIA rows with them.
  const order = [];
  [...plan.art.draft, ...plan.art.live, ...plan.med.draft, ...plan.med.live].forEach(x => { if (!order.includes(x.slug)) order.push(x.slug); });
  const keep = new Set(order.slice(0, limit === Infinity ? order.length : limit));
  const pick = list => list.filter(x => keep.has(x.slug));
  const jobs = [['articles', 'draft', C.articles, pick(plan.art.draft)], ['articles', 'live', C.articles, pick(plan.art.live)],
                ['media', 'draft', C.media, pick(plan.med.draft)], ['media', 'live', C.media, pick(plan.med.live)]];
  const out = { articlesIncluded: keep.size, sent: 0, confirmed: 0, unconfirmed: 0, unconfirmedItems: [], errors: [], byJob: [] };
  for (const [kind, version, collId, items] of jobs) {
    let sent = 0, ok = 0;
    for (let i = 0; i < items.length; i += 100) {
      const part = items.slice(i, i + 100);
      const path = '/collections/' + collId + '/items' + (version === 'live' ? '/live' : '');
      sent += part.length; out.sent += part.length;
      let res;
      try { res = await wfPatch(run, path, { items: part.map(x => ({ id: x.id, fieldData: x.fieldData })) }); }
      catch (e) { out.errors.push(kind + ' ' + version + ': ' + ((e && e.message) || e)); out.unconfirmed += part.length; continue; }
      const back = new Map(((res && res.items) || []).map(it => [it.id, fdOf(it)]));
      part.forEach(x => {     // TOAST-TRUTH: a field counts only when Webflow echoes the value sent
        const f = back.get(x.id);
        const good = f && Object.keys(x.fieldData).every(k => String(f[k] == null ? '' : f[k]) === String(x.fieldData[k]));
        if (good) { ok++; out.confirmed++; }
        else { out.unconfirmed++; out.unconfirmedItems.push(kind + ' ' + version + ' · ' + x.slug); }
      });
    }
    out.byJob.push({ kind, version, sent, confirmed: ok });
  }
  return out;
}

// ── v1.0.151 · GET /customer-ads (SS-Fork A · Mechanics S1) ─────────────────
// For the customer form (client-manager v1.2.4). Read fresh every time (it is
// opened to make a change), staged versions, so new creative shows before it is
// published. Allowed origins or X-IX-Key, as /catalog. Writes nothing.
//   GET /customer-ads?customer=<CUSTOMERS item id>
// Answers:
//   customer        { id, name }
//   pointers        { banner: 'current-banner-ad', ... }  the CUSTOMERS slugs to write (through 114)
//   approvalFields  { banner: 'banner-approval', ... }    the ADS slugs the Approve action writes (through 110G)
//   approvalOptions { banner: [{ id, name }], ... }       the ADS choices, so no hash is typed anywhere
//   current         { banner: <ADS id> | null, ... }      what the customer holds now
//   versions        { banner: [ { id, name, picture, approval, selectable, status, createdOn } ], ... }
//                   every live (not archived), non-house ADS row of this customer holding that shape,
//                   newest first. approval is the label ('' when empty); selectable is approval Approved.
//   customerOptions { <CUSTOMERS slug>: [{ id, name }] } every Option field on CUSTOMERS, for the form's
//                   choices (the form shows Webflow's choices and sends the option id).
//   problems        []
// v1.0.157 · the option lists /customer-ads gives, with or without a customer.
function customerOptionLists(custSchema) {
  const o = {};
  ((custSchema && custSchema.fields) || []).forEach(f => {
    if (f.type === 'Option' && f.validations && Array.isArray(f.validations.options))
      o[f.slug] = f.validations.options.map(x => ({ id: x.id, name: x.name }));
  });
  return o;
}
function customerAdsApprovalOptions(adSchema) {
  const maps = optionMaps(adSchema), o = {};
  SHAPES.forEach(shape => { const m = maps[CURRENT_ADS.shapes[shape].approval] || {}; o[shape] = Object.keys(m).map(id => ({ id, name: m[id] })); });
  return o;
}
async function customerAdsRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, true);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const okK = keyOk(env, request);   // v1.0.172: IX_KEY or IX_SERVICE_KEY
  const out = (obj, status) => new Response(JSON.stringify(Object.assign(obj, { version: VERSION })), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' },
      okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
  if (request.method === 'OPTIONS')                                           // v1.0.172: the login header causes a preflight
    return new Response(null, { status: 204, headers: okO ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization, X-IX-Key', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : { 'Vary': 'Origin' } });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (request.method !== 'GET') return out({ ok: false, error: 'Use GET.' }, 405);
  if (!okK) {                                                                 // v1.0.172: staff login, or nothing
    if (!okO) return out({ ok: false, error: 'This origin may not call /customer-ads, and no X-IX-Key matched.' }, origin ? 403 : 401);
    const auth = request.headers.get('Authorization') || '';
    if (!/^Bearer\s+\S+/i.test(auth)) return out({ ok: false, error: 'Not logged in: /customer-ads needs a staff login (no Memberstack token was sent).' }, 401);
    if (!env.MEMBERS || typeof env.MEMBERS.fetch !== 'function') return out({ ok: false, error: 'The MEMBERS service binding (to ix-members) is not set on this Worker.' }, 500);
    let r, j = null;
    try { r = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth } })); j = await r.json().catch(() => null); }
    catch (e) { return out({ ok: false, error: 'ix-members did not answer: ' + ((e && e.message) || e) }, 502); }
    if (!r.ok || !j || !j.ok) return out({ ok: false, error: (j && j.error) || 'The login check failed.' }, r && r.status === 401 ? 401 : 403);
    if (!j.staff) return out({ ok: false, error: 'Only inbxify staff may call /customer-ads. Publishers read their ads through ix-sales /ads.' }, 403);
  }
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = ['customers', 'ads'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const withArchived = url.searchParams.get('archived') === '1';             // v1.0.172
  const custId = (url.searchParams.get('customer') || '').trim();
  const many = (url.searchParams.get('customers') || '').split(',').map(s => s.trim()).filter(Boolean);   // v1.0.172
  if (custId && !/^[0-9a-f]{24}$/.test(custId)) return out({ ok: false, error: 'Malformed customer (a CUSTOMERS item id).' }, 400);
  if (many.some(id => !/^[0-9a-f]{24}$/.test(id))) return out({ ok: false, error: 'Malformed customers (a comma list of CUSTOMERS item ids).' }, 400);
  if (many.length > CUSTOMER_ADS_MAX) return out({ ok: false, error: 'At most ' + CUSTOMER_ADS_MAX + ' customers per call.' }, 400);
  if (!custId && !many.length) {                                              // v1.0.157: the option lists only (the Add form)
    const run0 = new Run(env, ctx, cfg, true); run0.live = false;
    try {
      const [adSchema, custSchema] = await Promise.all([run0.wf('/collections/' + C.ads), run0.wf('/collections/' + C.customers)]);
      return out({ ok: true, customer: null, approvalOptions: customerAdsApprovalOptions(adSchema),
                   customerOptions: customerOptionLists(custSchema), problems: [] }, 200);
    } catch (e) { return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502); }
  }
  const run = new Run(env, ctx, cfg, true);
  run.live = false;                                                          // staged: new creative shows before it is published
  try {
    const [ads, adSchema, custSchema] = await Promise.all([run.listAll(C.ads), run.wf('/collections/' + C.ads), run.wf('/collections/' + C.customers)]);
    noteAdsSchema(adSchema);                                                 // v1.0.154
    const ctxA = { maps: optionMaps(adSchema), adSchema, custSchema, ads, withArchived,
      adFields: new Set(((adSchema && adSchema.fields) || []).map(f => f.slug)),
      custFields: new Set(((custSchema && custSchema.fields) || []).map(f => f.slug)) };
    if (custId) {
      const cust = await run.getItem('CUSTOMERS', C.customers, custId);
      if (!cust) return out({ ok: false, error: 'CUSTOMERS item ' + custId + ' was not found.' }, 404);
      return out(Object.assign({ ok: true }, customerAdsOf(ctxA, cust, custId)), 200);
    }
    const want = new Set(many), byId = {}, problems = [];                    // v1.0.172: many customers, one read each list
    (await run.listAll(C.customers)).forEach(c => { if (want.has(c.id)) byId[c.id] = c; });
    const customers = {};
    many.forEach(id => {
      if (!byId[id]) { problems.push('CUSTOMERS item ' + id + ' was not found.'); return; }
      customers[id] = customerAdsOf(ctxA, byId[id], id);
    });
    return out({ ok: true, customers, approvalOptions: customerAdsApprovalOptions(adSchema), problems }, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}
// v1.0.172 · one customer's answer (the v1.0.158 shape, plus archived and runLog on each version).
function customerAdsOf(X, cust, custId) {
  const problems = [], A = JOIN.ad, maps = X.maps;
  const pointers = {}, approvalFields = {}, approvalOptions = {}, current = {}, versions = {};
  const cfd = fdOf(cust);
  SHAPES.forEach(shape => {
    const S = CURRENT_ADS.shapes[shape];
    pointers[shape] = S.pointer; approvalFields[shape] = S.approval;
    if (!X.custFields.has(S.pointer)) problems.push('CUSTOMERS has no field ' + S.pointer + '.');
    if (!X.adFields.has(S.approval)) problems.push('ADS has no field ' + S.approval + ', so no ' + shape + ' can be approved or selected.');
    const m = maps[S.approval] || {};
    approvalOptions[shape] = Object.keys(m).map(id => ({ id, name: m[id] }));
    current[shape] = refId(cfd[S.pointer]);
    versions[shape] = [];
  });
  if (!X.adFields.has(CURRENT_ADS.runLog)) problems.push('ADS has no field ' + CURRENT_ADS.runLog + ', so no run dates can be shown.');
  const isHouse = a => !!optName(maps, A.houseKind, fdOf(a)[A.houseKind]);
  X.ads.filter(a => !a.isArchived && !isHouse(a) && adCustomerOf(fdOf(a)) === custId)   // v1.0.152
    .sort((x, y) => String(y.createdOn || '').localeCompare(String(x.createdOn || '')))
    .forEach(a => {
      const fd = fdOf(a), archived = isArchivedRow(fd);
      if (archived && !X.withArchived) return;
      let badLog = false;
      SHAPES.forEach(shape => {
        const picture = ucSized(archived ? shapeContentAny(fd, shape) : shapeContent(fd, shape), ASM.uc.ad);   // v1.0.192 sized (words pass as stored)
        if (!picture) return;
        const approval = shapeApproval(maps, fd, shape), runLog = runLogOf(fd, shape);
        if (runLog.bad) { badLog = true; delete runLog.bad; }
        versions[shape].push({ id: a.id, name: String(fd.name || '').trim() || a.id, picture, approval,
          selectable: !archived && approval.toLowerCase() === SITE_ADS.approvedLabel, archived, runLog,
          status: optName(maps, A.status, fd[A.status]) || '', createdOn: a.createdOn || null, draft: !!a.isDraft });
      });
      if (badLog) problems.push('ADS "' + (fd.name || a.id) + '" Run Log is not valid JSON; its run dates are shown as unknown.');
    });
  SHAPES.forEach(shape => {
    const id = current[shape];
    if (id && !versions[shape].some(v => v.id === id && !v.archived))
      problems.push(CURRENT_ADS.shapes[shape].pointer + ' points at an ADS row that is archived, a house ad, another customer\'s, or has no ' + shape + '.');
  });
  const switches = {};                                                       // v1.0.158
  ((X.custSchema && X.custSchema.fields) || []).forEach(f => { if (f.type === 'Switch') switches[f.slug] = cfd[f.slug] === true; });
  return { customer: { id: cust.id, name: String(cfd.name || '').trim(), switches },
           pointers, approvalFields, approvalOptions, current, versions, customerOptions: customerOptionLists(X.custSchema), problems };
}

// v1.0.126 — the Worker's one Webflow write: a bulk PATCH, retried on 429 and 5xx like reads.
async function wfPatch(run, path, body) {
  for (let attempt = 0; ; attempt++) {
    const res = await run.slot(() => {
      run.calls++;
      return fetch(WF + path, { method: 'PATCH', body: JSON.stringify(body), headers: {
        Authorization: 'Bearer ' + String(run.env.WEBFLOW_WRITE_TOKEN || '').trim(), 'accept-version': '2.0.0', 'Content-Type': 'application/json' } });   // v1.0.129
    });
    if (res.ok) return res.json();
    if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
      run.retries++;
      const ra = Number(res.headers.get('Retry-After'));
      await sleep(ra > 0 ? Math.min(ra, 60) * 1000 : 1000 * Math.pow(2, attempt));
      continue;
    }
    const txt = await res.text().catch(() => '');
    throw httpErr(502, 'Webflow HTTP ' + res.status + ' on PATCH ' + path + (txt ? ' · ' + txt.slice(0, 300) : ''));
  }
}

// v1.0.90 — GET /page-frame-backfill. See the v1.0.90 header.
async function pageFrameBackfillRoute(env, ctx, url, request) {
  if (url.searchParams.get('report') === '1') {                                 // v1.0.200: dry run from an allowed origin
    const origin = request.headers.get('Origin') || '';
    const cfg = await loadConfig(env, true);
    const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
    const okO = !!origin && allowed.includes(origin);
    const out = (obj, status) => new Response(JSON.stringify(obj), { status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store', 'Vary': 'Origin' }, okO ? { 'Access-Control-Allow-Origin': origin } : {}) });
    if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
    if (!okO) return out({ ok: false, error: 'This origin may not call /page-frame-backfill?report=1.' }, 403);
    const run = new Run(env, ctx, cfg, true);
    try { const r = await pageFrameBackfill(run, ''); return out({ ok: true, report: r.report, meta: run.meta(null), version: VERSION }, 200); }
    catch (e) { return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502); }
  }
  if (!anyKey(env)) return fail(500, 'IX_KEY is not set on this Worker.');
  if (!keyOk(env, request)) return fail(401, 'Missing or wrong X-IX-Key header.');
  if (!env.WEBFLOW_TOKEN) return fail(500, 'WEBFLOW_TOKEN is not set on this Worker.');
  const cfg = await loadConfig(env, true);
  if (!cfg) return fail(500, 'IX_CONFIG is missing or is not valid JSON.');
  const run = new Run(env, ctx, cfg, true);
  const asOf = (url.searchParams.get('asOf') || '').trim();                               // v1.0.93
  if (asOf && !/^\d{4}-\d{2}-\d{2}$/.test(asOf)) return fail(400, 'asOf must be YYYY-MM-DD.');
  try { return json(Object.assign({ ok: true }, await pageFrameBackfill(run, asOf), { meta: run.meta(null) }), 200); }
  catch (e) { return json({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502); }
}

async function pageFrameBackfill(run, asOf) {
  const C = run.cfg.collections || {}, P = JOIN.planBoard, F = JOIN.pageFrame, B = JOIN.block;
  const DATE = JOIN.publish.issueDate, H = JOIN.publish.html;
  const both = async collId => {                       // draft and published versions
    const keep = run.live;
    run.live = false; const draft = await run.listAll(collId);
    run.live = true; let live = [];
    try { live = await run.listAll(collId); } finally { run.live = keep; }
    return { draft, liveBy: new Map(live.map(i => [i.id, i])) };
  };
  const [NL, plans, blocks, AR] = await Promise.all([
    both(C.newsletter), run.listAll(C.plan),
    run.homeAllRows('nl_blocks', 'NL-BLOCKS').then(r => r || run.listAll(C.blocks)),   // v1.0.208: D1 home table first
    both(C.articles)]);
  const dayOf = t => new Date(t + 5 * 3600 * 1000).toISOString().slice(0, 10);   // HC-P-PF2-5, as 108 reads it
  const cutoff = asOf || dayOf(Date.now() - 5 * 3600 * 1000);   // today, on 108's clock
  const nls = NL.draft.filter(n => !n.isArchived).map(n => {
    const fd = fdOf(n), lv = NL.liveBy.get(n.id);
    return { id: n.id, name: String(fd.name || ''), plan: refId(fd[JOIN.newsletter.plan]),
             t: new Date(fd[DATE] || 0).getTime() || 0, date: fd[DATE] || '',
             span: String(fd[F.span] || ''), liveSpan: lv ? String(fdOf(lv)[F.span] || '') : null,
             published: !!(n.lastPublished && !n.isDraft && lv),
             compiled: !!(String(fd[H.web] || '').trim() || String(fd[H.email] || '').trim()),
             linked: savedPageSlugs(run, fd[H.web] || fd[H.email]) };   // v1.0.200
  });
  NL.draft.length = 0; NL.liveBy.clear();
  const nlBy = new Map(nls.map(n => [n.id, n]));
  const counts = n => !!(n && n.t && dayOf(n.t) <= cutoff && (n.compiled || n.published));
  const later = (a, b) => a.t !== b.t ? a.t > b.t : a.name.localeCompare(b.name) > 0;
  const planBy = new Map(plans.map(p => [p.id, p]));
  const nlsOfPlan = new Map();
  nls.forEach(n => { if (n.plan) { if (!nlsOfPlan.has(n.plan)) nlsOfPlan.set(n.plan, []); nlsOfPlan.get(n.plan).push(n); } });

  // 1 · Group editions into issues.
  const groups = new Map();
  nls.forEach(n => {
    const p = n.plan && planBy.get(n.plan), pfd = fdOf(p);
    const issue = p ? String(pfd[P.issueNumber] == null ? '' : pfd[P.issueNumber]).trim() : '';
    const ta = p ? refId(pfd[P.titleAdmin]) : null;
    const key = (issue && ta) ? ta + '|' + issue : 'nl|' + n.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ n, sortName: String((p && pfd.name) || n.name) });
  });

  // 2 · Date runs on edition A.
  const fmt = (t, k) => fmtCalDate(new Date(t).toISOString(), k);
  const spanOf = (a, z) => {
    if (fmt(a, 'YYYY-MM-DD') === fmt(z, 'YYYY-MM-DD')) return fmt(a, 'MMMM D, YYYY');
    if (fmt(a, 'YYYY-MM') === fmt(z, 'YYYY-MM')) return fmt(a, 'MMMM D') + ' \u2013 ' + fmt(z, 'D, YYYY');
    if (fmt(a, 'YYYY') === fmt(z, 'YYYY')) return fmt(a, 'MMMM D') + ' \u2013 ' + fmt(z, 'MMMM D, YYYY');
    return fmt(a, 'MMMM D, YYYY') + ' \u2013 ' + fmt(z, 'MMMM D, YYYY');
  };
  const span = { draft: [], live: [] }, spanned = new Set(), firsts = new Set();
  groups.forEach(list => {
    list.sort((a, b) => a.sortName.localeCompare(b.sortName));
    const A = list[0].n;
    firsts.add(A.id);
    const ts = list.map(x => x.n).filter(counts).map(n => n.t).sort((a, b) => a - b);
    if (!counts(A) || !ts.length) return;
    const text = spanOf(ts[0], ts[ts.length - 1]);
    spanned.add(A.id);
    const item = { id: A.id, fieldData: { [F.span]: text } };
    if (A.span !== text) span.draft.push(item);
    if (A.published && A.liveSpan !== text) span.live.push(item);
  });

  // 3 · Each article's newest edition.
  const nlsOfArticle = new Map();
  const add = (aid, n) => { if (!aid || !n) return; if (!nlsOfArticle.has(aid)) nlsOfArticle.set(aid, new Set()); nlsOfArticle.get(aid).add(n.id); };
  blocks.forEach(b => {
    const bf = fdOf(b), pid = refId(bf[B.plan]);
    if (!pid || !nlsOfPlan.has(pid)) return;
    refIds(bf[B.article]).forEach(aid => nlsOfPlan.get(pid).forEach(n => add(aid, n)));
  });
  // v1.0.200 — the fourth source, last: newsletters whose saved page links to the article.
  const artBySlug = new Map();
  AR.draft.forEach(a => { const sl = String(fdOf(a).slug || '').toLowerCase(); if (sl && !a.isArchived) artBySlug.set(sl, a.id); });
  const fromPages = new Map();
  nls.forEach(n => (n.linked || []).forEach(sl => { const aid = artBySlug.get(sl); if (!aid) return;
    if (!fromPages.has(aid)) fromPages.set(aid, new Set()); fromPages.get(aid).add(n.id); }));
  const pagesList = [];
  const art = { draft: [], live: [] };
  let cleared = 0;
  AR.draft.forEach(a => {
    if (a.isArchived) return;
    const fd = fdOf(a), lv = AR.liveBy.get(a.id);
    add(a.id, nlBy.get(refId(fd[F.articleNl])));
    (nlsOfPlan.get(refId(fd[B.plan])) || []).forEach(n => add(a.id, n));
    let best = null;
    (nlsOfArticle.get(a.id) || new Set()).forEach(id => { const n = nlBy.get(id); if (counts(n) && (!best || later(n, best))) best = n; });
    if (!best && fromPages.has(a.id)) {                                          // v1.0.200: only when nothing else places it
      fromPages.get(a.id).forEach(id => { const n = nlBy.get(id); if (counts(n) && (!best || later(n, best))) best = n; });
      if (best) pagesList.push({ article: String(fd.slug || ''), issue: best.name });
    }
    const want = best ? best.id : null;
    const item = { id: a.id, fieldData: { [F.latest]: want } };
    let changed = false;
    if (refId(fd[F.latest]) !== want) { art.draft.push(item); changed = true; }
    if (lv && refId(fdOf(lv)[F.latest]) !== want) { art.live.push(item); changed = true; }
    if (changed && !want) cleared++;
  });

  const batches = [];
  const chunk = (kind, version, collId, items) => { for (let i = 0; i < items.length; i += 100) {
    const part = items.slice(i, i + 100);
    batches.push({ kind, version, path: '/collections/' + collId + '/items' + (version === 'live' ? '/live' : ''),
                   body: JSON.stringify({ items: part }), count: part.length });
  } };
  chunk('span', 'draft', C.newsletter, span.draft);
  chunk('span', 'live', C.newsletter, span.live);
  chunk('articles', 'draft', C.articles, art.draft);
  chunk('articles', 'live', C.articles, art.live);
  const hidden = nls.filter(n => firsts.has(n.id) && n.published && !spanned.has(n.id)).map(n => n.name).sort();
  return { batches, report: { asOf: cutoff, newsletters: nls.length, counted: nls.filter(counts).length, issues: groups.size,
    laterEditions: nls.length - firsts.size,
    spansDraft: span.draft.length, spansLive: span.live.length,
    articlesDraft: art.draft.length, articlesLive: art.live.length, cleared,
    fromSavedPages: pagesList.length, fromSavedPagesList: pagesList.slice(0, 300),   // v1.0.200
    hiddenFromArchives: hidden } };
}
// v1.0.200 — ARTICLES slugs linked from a newsletter's saved page (web, else email HTML). HC-P-CH14-8.
function savedPageSlugs(run, html) {
  const h = String(html || '');
  if (!h) return [];
  const base = String(Object.assign({}, ARCHIVE_PATHS, run.cfg.sitePaths || {}).article || '/articles-blog-posts/');
  const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(esc + '([a-z0-9][a-z0-9-]*)', 'gi');
  const out = new Set();
  let m; while ((m = re.exec(h))) out.add(m[1].toLowerCase());
  return [...out];
}

// GET /assemble-diff?contextNlId=&parentId=[&fresh=1][&show=payload]
// Same origin rule as /plan-board. Assembles here, renders both surfaces
// through the render Worker, and compares with what 206 last saved on the
// NEWSLETTER. Run it right after a Compile of the same issue. Writes
// nothing.
async function assembleDiffRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  let cfg = null;
  cfg = await loadConfig(env, url.searchParams.get('fresh') === '1');
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const ok = !!origin && allowed.includes(origin);
  const out = (obj, status) => new Response(JSON.stringify(obj, null, 1), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Vary': 'Origin' }, ok ? { 'Access-Control-Allow-Origin': origin } : {}),
  });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (!ok) return out({ ok: false, error: 'This origin may not call /assemble-diff.' }, 403);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const C = cfg.collections || {};
  const missing = REQUIRED_COLLECTIONS.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) return out({ ok: false, error: 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.' }, 500);
  const nlId = (url.searchParams.get('contextNlId') || '').trim();
  const parentId = (url.searchParams.get('parentId') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'Missing or malformed contextNlId.' }, 400);
  if (!/^[0-9a-f]{24}$/.test(parentId)) return out({ ok: false, error: 'Missing or malformed parentId.' }, 400);

  const run = new Run(env, ctx, cfg, url.searchParams.get('fresh') === '1');
  try {
    const { data, out: A } = await assembleIssue(run, nlId, parentId);
    const [em, wb] = await Promise.all([renderVia(env, A.email), renderVia(env, A.web)]);
    const nfd = fdOf(data.context.newsletter);
    const H = JOIN.publish.html;
    const stored = { email: nfd[H.email] || '', web: nfd[H.web] || '' };
    const updated = data.context.newsletter.lastUpdated || null;
    const ageMin = updated ? Math.round((Date.now() - Date.parse(updated)) / 60000) : null;
    const report = {
      ok: true,
      version: VERSION,
      issue: t(nfd.name),
      storedSaved: updated, storedAgeMinutes: ageMin,
      verdict: null,
      web: wb.status === 200 ? diffRegion(wb.html, stored.web) : { renderStatus: wb.status, error: wb.html.slice(0, 800) },
      email: em.status === 200 ? diffRegion(em.html, stored.email) : { renderStatus: em.status, error: em.html.slice(0, 800) },
      emailBlocks: em.status === 200 ? sizeReportDiff(em.blocks, nfd['email-size-report']) : null,
      emailBytes: { worker: em.bytes ? Number(em.bytes) : null, storedKb: nfd['email-size-kb'] == null ? null : nfd['email-size-kb'] },
      og: {
        title: { worker: A.og.ogTitle, stored: t(nfd['og-title']), same: A.og.ogTitle === t(nfd['og-title']) },
        image: { worker: A.og.ogImage, stored: t(nfd[JOIN.publish.ogImage]), same: A.og.ogImage === t(nfd[JOIN.publish.ogImage]) },
        description: { worker: A.og.ogDescription, stored: t(nfd[JOIN.publish.ogDescription]), same: A.og.ogDescription === t(nfd[JOIN.publish.ogDescription]) },   // v1.0.61
        archiveSource: A.og.archiveImage,
      },
      counts: A.counts,
      skipped: A.skipped,
      filled: A.filled,                                                 // v1.0.77
    };
    if (wb.status === 200 && !report.web.same) report.webHunks = lineHunks(wb.html, stored.web, 12);
    if (em.status === 200 && !report.email.same) report.emailHunks = lineHunks(em.html, stored.email, 12);
    const parts = [];
    if (!report.web.same) parts.push('web');
    if (!report.email.same) parts.push('email');
    if (report.emailBlocks && !report.emailBlocks.same) parts.push('email block sizes');
    if (!report.og.title.same) parts.push('share title');
    if (!report.og.image.same) parts.push('share image');
    report.verdict = parts.length ? 'Differs: ' + parts.join(', ') + '.' : 'Identical to what 206 saved.';
    if (url.searchParams.get('show') === 'payload') report.payload = A.email;
    report.meta = run.meta(A.counts.blocksInPlan);
    return out(report, 200);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e), meta: run.meta(null) }, (e && e.status) || 502);
  }
}

// ── Shaping ─────────────────────────────────────────────────

function optionMaps(schema) {
  const maps = {};
  ((schema && schema.fields) || []).forEach(f => {
    if (f.type === 'Option' && f.validations && Array.isArray(f.validations.options)) {
      const m = {};
      f.validations.options.forEach(o => { m[o.id] = o.name; });
      maps[f.slug] = m;
    }
  });
  return maps;
}

function optionLabels(item, maps) {
  const out = {};
  const fd = item.fieldData || {};
  Object.keys(maps).forEach(slug => {
    const v = fd[slug];
    out[slug] = (v && maps[slug][v]) || '';
  });
  return out;
}

function index(rows) {
  if (rows instanceof Map) return rows;
  const m = new Map();
  (rows || []).forEach(r => m.set(r.id, r));
  return m;
}

function byId(rows, id) { return id ? (index(rows).get(id) || null) : null; }

// Look up one reference. Blank: null, silently (an unsold slot is normal).
// Set but missing: null, and a warning naming the block.
function pick(map, raw, label, where, run) {
  const id = refId(Array.isArray(raw) ? raw[0] : raw);
  if (!id) return null;
  const hit = index(map).get(id);
  if (!hit) run.warn(where + ': ' + label + ' item ' + id + ' was not found.');
  return hit || null;
}

// A reference comes back as a bare id or an object with .id
function refId(v) {
  if (!v) return null;
  if (typeof v === 'string') return v.trim() || null;
  if (typeof v === 'object' && v.id) return String(v.id);
  return null;
}
function refIds(v) {
  if (!v) return [];
  if (Array.isArray(v)) return v.map(refId).filter(Boolean);
  const one = refId(v);
  return one ? [one] : [];
}
// design-json lists may hold ids as strings, or as a comma-separated string
function idList(v) {
  if (!v) return [];
  if (typeof v === 'string') return v.split(',').map(s => s.trim()).filter(Boolean);
  return refIds(v);
}

// ── HTTP helpers ────────────────────────────────────────────

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }
// v1.0.168 — Webflow busy, or the time budget gone: /release-check answers 503 at once.
function busyErr(message) { const e = httpErr(503, message); e.busy = true; return e; }
// v1.0.169 — a planner read that ran out of waiting.
function pageBusyErr(status, path) { const e = httpErr(503, 'Webflow is busy right now. Try again in a moment. (Webflow HTTP ' + status + ' on ' + path + ')'); e.busy = true; return e; }

// v1.0.64 — S3 ruling 13. An opener kind (IX_CONFIG.catalog opener: true)
// opens a group that runs through the block whose end-group is set. An
// article block in that run whose block names a sponsor stops the build.
function refuseSponsoredInGroup(run, blocks, blockTypes) {
  const cat = Array.isArray(run.cfg.catalog) ? run.cfg.catalog : [];
  const openers = new Set();
  cat.forEach(e => { if (e && e.opener === true && e.blocks !== false) (Array.isArray(e.labels) ? e.labels : []).forEach(l => openers.add(String(l || '').trim().toUpperCase())); });
  if (!openers.size) return;   // nothing opens a group in this config
  const ordered = blocks.slice().sort((a, b) => (Number((a.fieldData || {}).position) || 0) - (Number((b.fieldData || {}).position) || 0));
  let open = false;
  ordered.forEach(b => {
    const fd = b.fieldData || {};
    const label = String(blockTypes[String(fd[JOIN.block.type] || '')] || '').toUpperCase();
    if (openers.has(label)) { open = fd[JOIN.block.endGroup] !== true; return; }
    if (!open) return;
    if (b.article && b.sponsor) {
      const story = String((b.article.fieldData || {}).name || '').trim() || ('position ' + fd.position);
      const section = b.section ? (String((b.section.fieldData || {}).name || '').trim() || 'its section') : 'its section';
      throw httpErr(422, '\u201c' + story + '\u201d is in Around Town, but ' + section + ' is sponsored this issue. Move it to its own tile.');   // HC-P-GI3-1
    }
    if (fd[JOIN.block.endGroup] === true) open = false;
  });
}

// ── Reserved Tiles (v1.0.75) ────────────────────────────────
// A hold is anything that stops Compile until someone acts on it: a note
// on a slot (RT-9) or a reserved tile with no article (RT-9a).
function holdTabOf(slot) { return slot.assetType === 'ad' ? 'revenue' : 'editorial'; }
function holdSlotName(slot) { return (slot.assetType === 'ad' ? 'ad' : 'article') + ' slot ' + slot.position; }
function holdsOf(slots) {
  const out = [];
  (slots || []).slice().sort((a, b) => Number(a.position) - Number(b.position)).forEach(s => {
    if (s.note) out.push({ kind: 'note', slotId: s.id, position: s.position, tab: holdTabOf(s), text: s.note });
    if (s.allocation && !s.allocation.missing && !(s.asset && !s.asset.missing))
      out.push({ kind: 'reserved', slotId: s.id, position: s.position, tab: holdTabOf(s), printTitle: s.allocation.printTitle || 'Untitled', allocationId: s.allocation.id });
  });
  return out;
}
// Every article sitting in an NL-BLOCKS row of another plan (RT-9b, group 2 test).
function usedArticleIdsOf(blocksAll, planId) {
  const used = new Set();
  (blocksAll || []).forEach(b => {
    const fd = b.fieldData || {};
    if (refId(fd[JOIN.block.plan]) === planId) return;
    refIds(fd[JOIN.block.article]).forEach(id => used.add(id));
  });
  return [...used];
}
// buildIssue: 422 while any hold remains. Names every one.
async function refuseHolds(run, C, blocks) {
  const B = JOIN.block;
  const notes = [], reservedIds = [], reserved = [];
  (blocks || []).slice().sort((a, b) => num((a.fieldData || {}).position) - num((b.fieldData || {}).position)).forEach(b => {
    const fd = b.fieldData || {};
    const isAd = !!refId(fd[B.ad]) || (run.cfg.assetTypes || {})[String(fd[B.assetType] || '')] === 'ad';
    const kind = isAd ? 'ad' : 'article';
    const note = String(fd[B.note] || '').trim();
    if (note) notes.push('Note on ' + kind + ' slot ' + fd.position + ': \u201c' + note + '\u201d');
    const allocId = String(fd[B.allocation] || '').trim();
    if (/^[0-9a-f]{24}$/.test(allocId) && !b.article) { reservedIds.push(allocId); reserved.push({ id: allocId, position: fd.position }); }
  });
  if (!notes.length && !reserved.length) return;
  let titles = new Map();
  if (reservedIds.length && /^[0-9a-f]{24}$/.test(C.allocations || '')) {           // v1.0.208: D1 first (the id may be D1's own)
    for (const id of reservedIds) { if (!titles.has(id)) { const a = await run.homeById('allocations', 'ALLOCATIONS', C.allocations, id); if (a) titles.set(id, a); } }
  }
  const lines = notes.concat(reserved.map(r => {
    const a = titles.get(r.id), fd = (a && a.fieldData) || {};
    const t = String(fd[JOIN.alloc.printTitle] || fd.name || '').trim() || 'A print item';
    return '\u201c' + t + '\u201d has no article yet (article slot ' + r.position + ')';
  }));
  const n = lines.length;
  throw httpErr(422, (n === 1 ? 'One thing holds this issue: ' : n + ' things hold this issue: ') + lines.join('; ') + '. Fill, move or delete each one, then compile.');   // HC-W-75-1
}
// /release-check: the sentence that refuses a 124 batch, or null.
// v1.0.171 — the sent-issue refusal: the plan's planning status is one of IX_CONFIG.lockedPlanStatuses (what Scenario
// 108 sets when the issue goes current). The message, or null. A plan this Worker cannot read is not refused here.
async function sentRefusalOf(run, C, planId) {
  if (!/^[0-9a-f]{24}$/.test(planId || '') || !/^[0-9a-f]{24}$/.test(C.plan || '')) return null;
  const [plan, planSchema] = await Promise.all([run.getItem('PUBLICATION PLAN', C.plan, planId), run.cachedSchema('plan', C.plan)]);
  if (!plan) return null;
  const maps = optionMaps(planSchema);
  const status = optName(maps, JOIN.planBoard.status, (plan.fieldData || {})[JOIN.planBoard.status]) || null;
  if (!lockedTest(run, run.cfg, maps)(status)) return null;
  const planName = String((plan.fieldData || {}).name || '').trim() || 'This issue';
  return planName + ' has been sent. It cannot be changed.';
}

async function holdRefusalOf(run, C, planId, batch) {
  const B = JOIN.block;
  const ops = batch.ops || [], op = batch.op;
  if (op !== 'fill' && op !== 'clear' && op !== 'create') return null;
  const fieldOf = o => String((o && (o.assetField || o.field)) || '').trim();
  const touchesAlloc = ops.some(o => fieldOf(o) === B.allocation);
  const touchesNote = ops.some(o => fieldOf(o) === B.note);
  if (!touchesAlloc && !touchesNote) return null;
  const [plan, planSchema] = await Promise.all([run.getItem('PUBLICATION PLAN', C.plan, planId), run.cachedSchema('plan', C.plan)]);
  if (!plan) return null;
  const maps = optionMaps(planSchema);
  const status = optName(maps, JOIN.planBoard.status, (plan.fieldData || {})[JOIN.planBoard.status]) || null;
  const planName = String((plan.fieldData || {}).name || '').trim() || 'This plan';
  if (lockedTest(run, run.cfg, maps)(status)) {
    if ((op === 'fill' || op === 'create') && touchesAlloc) return planName + ' is locked. A print item cannot be placed on it.';   // RT-4
    if ((op === 'fill' || op === 'create') && touchesNote) return planName + ' is locked. A note cannot be placed on it.';         // RT-8
  }
  if (op === 'clear' && touchesAlloc && /^[0-9a-f]{24}$/.test(C.blocks || '')) {                                                   // RT-3
    const clearsArticle = new Set(ops.filter(o => fieldOf(o) === B.article).map(o => String(o.id || '').trim()));
    for (const o of ops) {
      if (fieldOf(o) !== B.allocation) continue;
      const id = String(o.id || '').trim();
      if (!/^[0-9a-f]{24}$/.test(id) || clearsArticle.has(id)) continue;
      const row = await run.getHome('nl_blocks', 'NL-BLOCKS', C.blocks, id);   // v1.0.190: the home table on "d1"
      const fd = (row && row.fieldData) || {};
      if (!refId(fd[B.article])) continue;
      const allocId = String(fd[B.allocation] || '').trim();
      let t = 'This print item';
      if (/^[0-9a-f]{24}$/.test(allocId) && /^[0-9a-f]{24}$/.test(C.allocations || '')) {
        const a = await run.getHome('allocations', 'ALLOCATIONS', C.allocations, allocId), afd = (a && a.fieldData) || {};   // v1.0.190
        t = String(afd[JOIN.alloc.printTitle] || afd.name || '').trim() || t;
      }
      return '\u201c' + t + '\u201d already has an article matched on ' + planName + '. Empty the tile on the Picker first.';
    }
  }
  return null;
}

// ============================================================
// v1.0.231 — TITLE BRANDING S1: THE FONT CATALOGUE, THE PUBLISHER BRAND, LINK COLOURS AND FONT CHAINS.
// See the v1.0.231 header at the top of the file.
// ============================================================

// HC-P-TB1-1 · where things live. The brand sits in PUBLISHERS settings-json under "brand" (Jeff, 25 Nov), the way
// "siteAds" and "labels" do. The catalogue sits in IX_KV under "font-catalog" (Jeff, 18 Nov, R13).
const TB = {
  settingsField: 'settings-json', brandKey: 'brand', catalogKey: 'font-catalog',
  // The brand's keys are context.title's keys (JOIN.titleDesign) plus fontHeader (TITLES Page Header Font).
  colours: ['main', 'accent', 'highlight', 'paper', 'text', 'accent2', 'footer'],
  fonts: ['fontDisplay', 'fontBody', 'fontUi'],
  texts: ['logoOnMain', 'signoffRole'],
  roleOf: { fontDisplay: 'display', fontBody: 'body', fontUi: 'ui', fontHeader: 'display' },
  // The TITLES field names, for messages a person reads (the render Worker's TITLE_MAP names, HC-118).
  fieldName: { main: 'Primary Color Swatch', accent: 'Secondary Color Swatch', highlight: 'Highlight Color', paper: 'Paper',
               text: 'Text Color', accent2: 'Second Accent', footer: 'Footer Color', fontDisplay: 'Display Font',
               fontBody: 'Body Font', fontUi: 'UI Font', logoOnMain: 'Logo on Main', signoffRole: 'Sign-off Role',
               fontHeader: 'Page Header Font' },
};
// HC-P-TB1-2 · the email backups a catalogue entry is given when it is added. The same values as the platform token
// file (templates/ix/email-tokens-v21.json font-fallback-serif / font-fallback-sans), so nothing changes visually.
const TB_BACKUP = { serif: 'Georgia,serif', 'sans-serif': 'Avenir,Arial,sans-serif' };
// HC-P-TB1-3 · the role rules. Google's own category decides the class; script and display faces are Display only;
// Body needs regular, italic and bold; UI needs regular. A monospace face fills no role.
const TB_ROLES = {
  classOf: { serif: 'serif', 'sans-serif': 'sans-serif', display: null, handwriting: null, monospace: null },
  displayOnly: ['display', 'handwriting'],
  bodyFaces: ['400', '400i', '700'],
  uiFaces: ['400'],
};
// HC-P-LNK-1 · the link colour pick (R3) and the hover (Jeff, 29 Nov).
const TB_LINK = { order: ['highlight', 'accent2'], minRatio: 4.5, hoverDarken: 25,
                  surfaces: { article: { bg: '#FFFFFF', what: 'the white tile on the ARTICLES page (and the editor)' },
                              newsletter: { bg: 'paper', what: 'Paper, the newsletter on web and email' } } };
const TB_GOOGLE = { css: 'https://fonts.googleapis.com/css?family=', meta: 'https://fonts.google.com/metadata/fonts',
                    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' };

const famKey = s => String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, '');
const famClean = v => String(v == null ? '' : v).replace(/["'`]/g, '').split(',')[0].replace(/[^A-Za-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();

// ---- the catalogue ------------------------------------------------------------
// IX_KV "font-catalog" = { v: 1, updatedAt, fonts: [entry] }
// entry = { family, class: 'serif'|'sans-serif', category, roles: ['display','body','ui'], weights: [400,700],
//           italic: true, backup: 'Georgia,serif', source: 'seed'|'website'|'staff', addedAt, addedBy }
async function fontCatalogOf(env) {
  const out = { fonts: [], byKey: new Map(), note: '' };
  if (!env || !env.IX_KV || typeof env.IX_KV.get !== 'function') { out.note = 'IX_KV is not bound, so the font catalogue cannot be read.'; return out; }
  let raw = null;
  try { raw = await env.IX_KV.get(TB.catalogKey, { type: 'text', cacheTtl: 60 }); }
  catch (e) { out.note = 'IX_KV "' + TB.catalogKey + '" could not be read (' + ((e && e.message) || e) + ').'; return out; }
  if (!raw) { out.note = 'The font catalogue (IX_KV "' + TB.catalogKey + '") is empty.'; return out; }
  let j; try { j = JSON.parse(raw); } catch (e) { out.note = 'IX_KV "' + TB.catalogKey + '" is not valid JSON.'; return out; }
  const list = Array.isArray(j) ? j : (j && Array.isArray(j.fonts) ? j.fonts : []);
  list.forEach(e => { if (e && e.family) { out.fonts.push(e); out.byKey.set(famKey(e.family), e); } });
  out.updatedAt = (j && j.updatedAt) || '';
  return out;
}
async function fontCatalogWrite(env, fonts, who) {
  const sorted = fonts.slice().sort((a, b) => String(a.family).localeCompare(String(b.family)));
  await env.IX_KV.put(TB.catalogKey, JSON.stringify({ v: 1, updatedAt: new Date().toISOString(), updatedBy: who || '', fonts: sorted }));
  return sorted;
}

// ---- the publisher brand ----------------------------------------------------
function publisherBrandOf(pubFd, problems) {
  const raw = String((pubFd || {})[TB.settingsField] || '').trim();
  if (!raw) return {};
  let j; try { j = JSON.parse(raw); }
  catch (e) { if (problems) problems.push('PUBLISHERS ' + TB.settingsField + ' is not valid JSON, so the publisher brand is not read.'); return {}; }
  const b = j && j[TB.brandKey];
  if (b == null) return {};
  if (typeof b !== 'object' || Array.isArray(b)) { if (problems) problems.push('PUBLISHERS ' + TB.settingsField + ' "' + TB.brandKey + '" is not an object, so it is not read.'); return {}; }
  const out = {};
  Object.keys(b).forEach(k => { const v = b[k]; if (v != null && typeof v !== 'object') out[k] = String(v).trim(); });
  return out;
}

// ---- inheritance: the title's TITLES value, else the publisher brand. No platform value (Jeff, 29 Nov). ----
// Answers { values, from, missing } — values keyed as context.title (plus fontHeader); from[k] 'title'|'publisher'|''.
function brandResolve(sfd, pubFd, problems) {
  const t = titleDesignOf(sfd), b = publisherBrandOf(pubFd, problems);
  const ph = (sfd || {})[JOIN.titlePage.fontHeader];
  t.fontHeader = ph == null ? '' : String(ph).trim();
  const values = {}, from = {}, missing = [];
  Object.keys(t).forEach(k => {
    const tv = t[k], bv = b[k] == null ? '' : b[k];
    const ok = v => TB.colours.includes(k) ? !!toHex(v) : !!String(v || '').trim();
    if (ok(tv)) { values[k] = tv; from[k] = 'title'; }
    else if (ok(bv)) { values[k] = bv; from[k] = 'publisher'; }
    else { values[k] = ''; from[k] = ''; if (k !== 'fontHeader') missing.push(k); }
  });
  return { values, from, missing };
}
function brandMissingText(k) {
  return TB.fieldName[k] + ' is missing: set it on the title\'s TITLES record (' + JOIN.titleDesign[k] +
         ') or in the publisher\'s PUBLISHERS ' + TB.settingsField + ' "' + TB.brandKey + '" (' + k + ').';
}

// ---- font chains: the family, then its catalogue backup ----------------------------------------
function fontChainsOf(values, from, cat, problems) {
  const chains = {}, fonts = {};
  ['fontDisplay', 'fontBody', 'fontUi', 'fontHeader'].forEach(k => {
    const fam = famClean(values[k]);
    if (!fam) { chains[k] = ''; return; }
    const role = TB.roleOf[k], e = cat && cat.byKey.get(famKey(fam));
    const where = from[k] === 'publisher' ? 'the publisher brand' : 'the TITLES record';
    let backup;
    if (e) {
      backup = e.backup || TB_BACKUP[e.class] || '';
      if (Array.isArray(e.roles) && !e.roles.includes(role))
        problems.push(TB.fieldName[k] + ' ' + e.family + ' (from ' + where + ') is not cleared for ' + role + ' text in the font catalogue (it may be: ' + (e.roles.join(', ') || 'nothing') + ').');
    } else {
      backup = role === 'ui' ? TB_BACKUP['sans-serif'] : TB_BACKUP.serif;   // today's role backups, as the render Worker uses
      problems.push(TB.fieldName[k] + ' ' + fam + ' (from ' + where + ') is not in the font catalogue. It should have been added at onboarding. The issue still goes out.');
    }
    chains[k] = "'" + (e ? e.family : fam) + "'" + (backup ? ',' + backup : '');
    fonts[k] = { family: e ? e.family : fam, inCatalog: !!e, class: e ? e.class : '', backup };
  });
  return { chains, fonts };
}

// ---- link colours (R3, R5) --------------------------------------------------------
function tbLum(hex) {
  const h = toHex(hex); if (!h) return null;
  const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function tbRatio(a, b) {
  const x = tbLum(a), y = tbLum(b); if (x == null || y == null) return 0;
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function tbMix(a, b, p) {   // a with p% of b, as the render Worker's mix()
  const A = toHex(a), B = toHex(b); if (!A || !B) return '';
  const ch = (h, i) => parseInt(h.substr(i, 2), 16);
  return ('#' + [1, 3, 5].map(i => Math.round(ch(A, i) * (100 - p) / 100 + ch(B, i) * p / 100).toString(16).padStart(2, '0')).join('')).toUpperCase();
}
function linkColoursOf(values, problems) {
  const hex = k => toHex(values[k]);
  const main = hex('main'), text = hex('text'), out = {};
  Object.keys(TB_LINK.surfaces).forEach(s => {
    const sf = TB_LINK.surfaces[s], bg = sf.bg === 'paper' ? hex('paper') : sf.bg;
    if (!bg || !main) { out[s] = null; return; }
    let pick = null;
    for (const k of TB_LINK.order) {
      const h = hex(k); if (!h || h === main || h === text) continue;
      const r = tbRatio(h, bg);
      if (r >= TB_LINK.minRatio) { pick = { colour: h, from: k, heavy: false, ratio: +r.toFixed(2) }; break; }
    }
    if (!pick) {
      const r = tbRatio(main, bg);
      pick = { colour: main, from: 'main', heavy: true, ratio: +r.toFixed(2) };
      if (r < TB_LINK.minRatio) problems.push('Links on ' + sf.what + ': Main ' + main + ' reads at ' + r.toFixed(2) + ':1 on ' + bg + ', under ' + TB_LINK.minRatio + ':1, and neither Highlight nor Second Accent reads clearly either.');
    }
    pick.hover = pick.from === 'main' ? tbMix(main, '#000000', TB_LINK.hoverDarken) : main;
    pick.bg = bg;
    out[s] = pick;
  });
  return out;
}

// ---- everything a surface needs, in one call --------------------------------------
// sfd: TITLES fieldData; pubFd: PUBLISHERS fieldData; cat: fontCatalogOf(); problems: an array (or run.warnings).
function titleBrandOf(sfd, pubFd, cat, problems) {
  const r = brandResolve(sfd, pubFd, problems);
  r.missing.forEach(k => problems.push(brandMissingText(k)));
  const f = fontChainsOf(r.values, r.from, cat, problems);
  const link = linkColoursOf(r.values, problems);
  return { values: r.values, from: r.from, missing: r.missing, chains: f.chains, fonts: f.fonts, link };
}

// ---- the four tests -----------------------------------------------------------
async function googleMeta(family) {
  try {
    const r = await fetch(TB_GOOGLE.meta, { headers: { 'User-Agent': TB_GOOGLE.ua }, cf: { cacheTtl: 86400, cacheEverything: true } });
    if (!r.ok) return { error: 'Google\'s font list answered HTTP ' + r.status + '.' };
    const txt = (await r.text()).replace(/^\)\]\}'\s*/, '');
    const j = JSON.parse(txt);
    const list = j.familyMetadataList || [];
    const hit = list.find(x => famKey(x.family) === famKey(family));
    return hit ? { family: hit.family, category: String(hit.category || '').toLowerCase().replace(/\s+/g, '-') } : { family: '', category: '' };
  } catch (e) { return { error: 'Google\'s font list could not be read (' + ((e && e.message) || e) + ').' }; }
}
async function googleFaces(family) {
  const all = [];
  for (let w = 100; w <= 900; w += 100) all.push(String(w), w + 'i');
  const url = TB_GOOGLE.css + encodeURIComponent(family).replace(/%20/g, '+') + ':' + all.join(',');
  let r;
  try { r = await fetch(url, { headers: { 'User-Agent': TB_GOOGLE.ua }, cf: { cacheTtl: 86400 } }); }
  catch (e) { return { error: 'Google Fonts could not be reached (' + ((e && e.message) || e) + ').' }; }
  if (r.status === 400 || r.status === 404) return { found: false, faces: [] };
  if (!r.ok) return { error: 'Google Fonts answered HTTP ' + r.status + '.' };
  const css = await r.text(), faces = new Set();
  const re = /@font-face\s*\{([^}]*)\}/g; let m;
  while ((m = re.exec(css))) {
    const st = /font-style:\s*(italic|normal)/i.exec(m[1]), wt = /font-weight:\s*(\d{3})/i.exec(m[1]);
    if (wt) faces.add(wt[1] + (st && st[1].toLowerCase() === 'italic' ? 'i' : ''));
  }
  return { found: faces.size > 0, faces: [...faces].sort() };
}
// Answers { family, tests: [{ test, pass, why }], passes, entry } — entry is what "Add to catalogue" would store.
async function fontCheck(family, opts) {
  const o = opts || {}, asked = famClean(family);
  const res = { family: asked, tests: [], passes: false, entry: null };
  if (!asked) { res.tests.push({ test: 'name', pass: false, why: 'No font name was given.' }); return res; }
  const [meta, g] = await Promise.all([googleMeta(asked), googleFaces(asked)]);
  const fam = (meta && meta.family) || asked;
  res.family = fam;
  // 1 · on Google Fonts
  if (g.error) res.tests.push({ test: 'google', pass: false, why: g.error });
  else res.tests.push({ test: 'google', pass: !!g.found, why: g.found ? 'On Google Fonts: ' + g.faces.join(' ') + '.' : fam + ' is not a Google font (a paid or private font).' });
  if (!g.found) return res;
  const faces = g.faces;
  // class and roles
  let category = (meta && meta.category) || '';
  const forced = o.class === 'serif' || o.class === 'sans-serif' ? o.class : '';
  let cls = forced || TB_ROLES.classOf[category] || '';
  const roles = [];
  if (TB_ROLES.displayOnly.includes(category)) { roles.push('display'); if (!cls) cls = 'serif'; }
  else if (cls) {
    roles.push('display');
    if (TB_ROLES.bodyFaces.every(f => faces.includes(f))) roles.push('body');
    if (TB_ROLES.uiFaces.every(f => faces.includes(f))) roles.push('ui');
  }
  // 2 · Body needs regular, italic and bold (reported for every font, so a Display-only font says why)
  const bodyOk = TB_ROLES.bodyFaces.every(f => faces.includes(f));
  res.tests.push({ test: 'body', pass: roles.includes('body'), why: bodyOk
    ? (roles.includes('body') ? 'Has regular, italic and bold, so it can be Body.' : 'Has regular, italic and bold, but a ' + (category || 'font of unknown kind') + ' face cannot be Body.')
    : 'Missing ' + TB_ROLES.bodyFaces.filter(f => !faces.includes(f)).map(f => f === '400i' ? 'italic' : f === '700' ? 'bold' : 'regular').join(' and ') + ', so it cannot be Body.' });
  // 3 · a sensible email backup
  const backup = TB_BACKUP[cls] || '';
  res.tests.push({ test: 'backup', pass: !!backup, why: backup ? 'Email backup: ' + backup + '.'
    : (meta && meta.error ? meta.error + ' ' : '') + 'Could not tell whether ' + fam + ' is serif or sans-serif. Add it with class=serif or class=sans-serif.' });
  // 4 · the role is clear
  res.tests.push({ test: 'role', pass: roles.length > 0, why: roles.length ? 'May be: ' + roles.join(', ') + '.' : 'A ' + (category || 'font of unknown kind') + ' fills no role here.' });
  res.passes = res.tests.filter(t => t.test !== 'body').every(t => t.pass);   // Body is a role, not a gate
  if (res.passes) res.entry = { family: fam, class: cls, category: category || '', roles, weights: [...new Set(faces.map(f => parseInt(f, 10)))].sort((a, b) => a - b),
                                italic: faces.some(f => /i$/.test(f)), backup, source: o.source || 'staff', addedAt: new Date().toISOString(), addedBy: o.by || '' };
  return res;
}

// ---- who may write: X-IX-Key, or an allowed origin carrying a staff login (as /customer-ads, v1.0.172) ----
async function tbStaff(env, request, cfg) {
  if (keyOk(env, request)) return { ok: true, who: 'key' };
  const origin = request.headers.get('Origin') || '';
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  if (!origin || !allowed.includes(origin)) return { ok: false, status: origin ? 403 : 401, error: 'This origin may not write the font catalogue, and no X-IX-Key matched.' };
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/i.test(auth)) return { ok: false, status: 401, error: 'Not logged in: writing the font catalogue needs a staff login.' };
  if (!env.MEMBERS || typeof env.MEMBERS.fetch !== 'function') return { ok: false, status: 500, error: 'The MEMBERS service binding (to ix-members) is not set on this Worker.' };
  let r, j = null;
  try { r = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth } })); j = await r.json().catch(() => null); }
  catch (e) { return { ok: false, status: 502, error: 'ix-members did not answer: ' + ((e && e.message) || e) }; }
  if (!r.ok || !j || !j.ok) return { ok: false, status: r && r.status === 401 ? 401 : 403, error: (j && j.error) || 'The login check failed.' };
  if (!j.staff) return { ok: false, status: 403, error: 'Only inbxify staff may write the font catalogue.' };
  return { ok: true, who: String(j.email || j.id || 'staff') };
}
function tbOut(request, cfg, obj, status) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin',
              'Access-Control-Allow-Origin': origin && allowed.includes(origin) ? origin : '*' };
  return new Response(JSON.stringify(Object.assign(obj, { version: VERSION })), { status, headers: h });
}

// ---- the routes -------------------------------------------------------------------
// GET  /fonts                 public · the catalogue
// GET  /fonts-check?family=   public · the four tests, nothing written (extract-client calls it)
// POST /fonts-add             staff  · { family, class? } tests and adds
// GET  /fonts-seed            public · report: every font on TITLES and PUBLISHERS brands (+ ?extra=A,B), tested
// POST /fonts-seed            staff  · the same, and adds every font that passes
async function fontsRoute(env, ctx, url, request) {
  const cfg = await loadConfig(env, false);
  const p = url.pathname, m = request.method;
  if (m === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': request.headers.get('Origin') || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-IX-Key', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } });
  if (p === '/fonts') {
    const cat = await fontCatalogOf(env);
    return tbOut(request, cfg, { ok: true, count: cat.fonts.length, updatedAt: cat.updatedAt || '', fonts: cat.fonts, note: cat.note }, 200);
  }
  if (p === '/fonts-check') {
    const fam = url.searchParams.get('family') || '';
    const [cat, res] = await Promise.all([fontCatalogOf(env), fontCheck(fam, { class: url.searchParams.get('class') || '' })]);
    const inCat = cat.byKey.get(famKey(res.family)) || cat.byKey.get(famKey(fam)) || null;
    return tbOut(request, cfg, Object.assign({ ok: true, inCatalog: !!inCat, catalogEntry: inCat }, res), 200);
  }
  if (p === '/fonts-add') {
    if (m !== 'POST') return tbOut(request, cfg, { ok: false, error: 'Use POST.' }, 405);
    const st = await tbStaff(env, request, cfg);
    if (!st.ok) return tbOut(request, cfg, { ok: false, error: st.error }, st.status);
    if (!env.IX_KV) return tbOut(request, cfg, { ok: false, error: 'IX_KV is not bound, so the catalogue cannot be written.' }, 500);
    let body = {}; try { body = await request.json(); } catch (e) {}
    const res = await fontCheck(body.family, { class: body.class || '', source: body.source === 'website' ? 'website' : 'staff', by: st.who });
    if (!res.passes) return tbOut(request, cfg, Object.assign({ ok: false, added: false, error: res.family + ' did not pass the tests, so it was not added.' }, res), 422);
    const cat = await fontCatalogOf(env);
    const had = cat.byKey.get(famKey(res.entry.family));
    const fonts = cat.fonts.filter(e => famKey(e.family) !== famKey(res.entry.family)).concat([had ? Object.assign({}, res.entry, { addedAt: had.addedAt, addedBy: had.addedBy, source: had.source }) : res.entry]);
    await fontCatalogWrite(env, fonts, st.who);
    return tbOut(request, cfg, Object.assign({ ok: true, added: !had, updated: !!had }, res), 200);
  }
  if (p === '/fonts-seed') {
    const write = m === 'POST';
    let who = '';
    if (write) {
      const st = await tbStaff(env, request, cfg);
      if (!st.ok) return tbOut(request, cfg, { ok: false, error: st.error }, st.status);
      if (!env.IX_KV) return tbOut(request, cfg, { ok: false, error: 'IX_KV is not bound, so the catalogue cannot be written.' }, 500);
      who = st.who;
    } else if (m !== 'GET') return tbOut(request, cfg, { ok: false, error: 'Use GET for the report or POST to add.' }, 405);
    if (!cfg) return tbOut(request, cfg, { ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
    const C = cfg.collections || {};
    const lack = ['titlesSite', 'publishers'].filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
    if (lack.length) return tbOut(request, cfg, { ok: false, error: 'IX_CONFIG.collections is missing: ' + lack.join(', ') + '.' }, 500);
    const run = new Run(env, ctx, cfg, true);
    const [titles, pubs] = await Promise.all([run.listAll(C.titlesSite), run.listAll(C.publishers)]);
    const found = new Map();   // key -> { family, usedBy: [] }
    const note = (fam, by) => { const f = famClean(fam); if (!f) return; const k = famKey(f);
      if (!found.has(k)) found.set(k, { family: f, usedBy: [] }); found.get(k).usedBy.push(by); };
    (titles || []).filter(t => !t.isArchived).forEach(t => { const fd = fdOf(t), nm = 'TITLES ' + (fd.name || t.id);
      ['fontDisplay', 'fontBody', 'fontUi'].forEach(k => note(fd[JOIN.titleDesign[k]], nm + ' · ' + TB.fieldName[k]));
      note(fd[JOIN.titlePage.fontHeader], nm + ' · Page Header Font'); });
    (pubs || []).filter(x => !x.isArchived).forEach(x => { const b = publisherBrandOf(fdOf(x), null), nm = 'PUBLISHERS ' + (fdOf(x).name || x.id) + ' brand';
      ['fontDisplay', 'fontBody', 'fontUi', 'fontHeader'].forEach(k => note(b[k], nm + ' · ' + k)); });
    String(url.searchParams.get('extra') || '').split(',').forEach(f => note(f, 'asked on the address (extra)'));
    const cat = await fontCatalogOf(env);
    const rows = [];
    for (const f of found.values()) {
      const inCat = cat.byKey.get(famKey(f.family));
      if (inCat) { rows.push({ family: inCat.family, usedBy: f.usedBy, status: 'in catalogue', entry: inCat }); continue; }
      const res = await fontCheck(f.family, { source: 'seed', by: who });
      rows.push({ family: res.family, usedBy: f.usedBy, status: res.passes ? (write ? 'added' : 'passes, would be added') : 'fails, not added: tell Jeff', tests: res.tests, entry: res.entry });
    }
    if (write) {
      const add = rows.filter(r => r.status === 'added').map(r => r.entry);
      const keep = cat.fonts.filter(e => !add.some(a => famKey(a.family) === famKey(e.family)));
      await fontCatalogWrite(env, keep.concat(add), who);
    }
    rows.sort((a, b) => a.family.localeCompare(b.family));
    return tbOut(request, cfg, { ok: true, wrote: write, count: rows.length,
      passes: rows.filter(r => /added|passes/.test(r.status)).length, fails: rows.filter(r => /^fails/.test(r.status)).length,
      already: rows.filter(r => r.status === 'in catalogue').length, rows, note: cat.note }, 200);
  }
  return tbOut(request, cfg, { ok: false, error: 'Unknown fonts route.' }, 404);
}

// The compile's context.title: the twelve resolved values (what the render Worker checks), the logo sized,
// and beside them (ignored by today's render Worker) from, fontChains and link for S2. Problems become warnings.
function compileTitleOf(run, sfd, ufd, cat) {
  const probs = [];
  const tb = titleBrandOf(sfd, ufd, cat || { fonts: [], byKey: new Map() }, probs);
  probs.forEach(p => run.warn('Title brand: ' + p));
  const out = {};
  Object.keys(JOIN.titleDesign).forEach(k => { out[k] = tb.values[k] || ''; });
  out.logoOnMain = ucSized(out.logoOnMain, ASM.uc.logo);
  out.fontHeader = tb.values.fontHeader || '';
  out.from = tb.from; out.fontChains = tb.chains; out.link = tb.link;
  return out;
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function fail(status, message) { return json({ ok: false, error: message }, status); }

// ============================================================
// v1.0.222 — IPP TEST AND DISTRIBUTION (Mailchimp Schedule scoping v0.4, rulings 24 and 25 Nov 2026).
//   The send block on /plan-board (publish.send), the two emails sent through Resend (/test-note, /vendor-send),
//   and the Publisher Portal's approval page (/test-review, /test-answer).
// ============================================================
const TD = {
  fields: { sendSettings: 'send-settings',          // TITLES-ADMIN, JSON { tag: { id, name }, replyTo } (v1.0.226; mailchimp.tagId/tagName still read)
            seedEmails: 'seed-emails',              // PUBLISHERS, JSON [ { email, label } ]
            mailchimpSettings: 'mailchimp-settings', // PUBLISHERS, JSON { audienceId, audienceName, reminder, footer } (v1.0.226)
            relationshipEmail: 'inbxify-relationship-email',   // PUBLISHERS, required: where inbxify writes to the publisher (v1.0.223; Business Email stays the public one)
            campaignId: 'mailchimp-campaign-id' },  // NEWSLETTER, written by the IPP beside publish-step-state.test (ruled 25 Nov)
  kvInboxes: 'test-inboxes',                        // HC-P-TD1-1: IX_KV key, [ { email, service } ], one list for every publisher
  kvAnswer: id => 'test-answer:' + id,              // HC-P-TD1-2: IX_KV key per NEWSLETTER, the publisher's answer
  vendorLocal: 'distribution',                      // HC-P-TD1-3: the vendor email's sender name before @MAIL_FROM_DOMAIN (IX_CONFIG.mail.vendorFrom overrides)
  maxText: 20000, maxWords: 4000, maxAddresses: 10,
  answers: ['approved', 'changes'],
};
const TD_EMAIL_RX = /^[^@\s"<>,;()]+@[^@\s"<>,;()]+\.[^@\s"<>,;()]+$/;
const tdStr = v => (v == null ? '' : String(v)).trim();
const tdEmail = v => { const s = tdStr(v).toLowerCase(); return TD_EMAIL_RX.test(s) ? s : null; };
function tdParse(raw) {
  const s = tdStr(raw);
  if (!s) return { empty: true, value: null };
  try { return { empty: false, value: JSON.parse(s) }; } catch (e) { return { empty: false, bad: true, value: null }; }
}
// The title's Send Settings (TITLES-ADMIN send-settings).
// v1.0.226: the audience belongs to the publisher (PUBLISHERS mailchimp-settings); the title keeps its tag and reply-to
// (TITLES-ADMIN send-settings). Ruled 27 Nov: one Mailchimp audience per publisher, an optional tag per title.
function tdPubMailchimpOf(pf, pubName, problems) {
  const p = tdParse(pf[TD.fields.mailchimpSettings]);
  if (p.empty) { problems.push('PUBLISHERS "' + pubName + '" has no Mailchimp audience. Set Mailchimp Settings on the publisher\'s record.'); return null; }
  if (p.bad || !p.value || typeof p.value !== 'object' || Array.isArray(p.value)) { problems.push('Mailchimp Settings on PUBLISHERS "' + pubName + '" is not valid JSON.'); return null; }
  const v = p.value;
  if (!/^[0-9a-f]{6,20}$/i.test(tdStr(v.audienceId))) { problems.push('Mailchimp Settings on PUBLISHERS "' + pubName + '" has no audienceId.'); return null; }
  return { audienceId: tdStr(v.audienceId), audienceName: tdStr(v.audienceName) || null };
}
function tdSettingsOf(tf, taName, problems, pf, pubName) {
  const out = { mailchimp: null, replyTo: null };
  const aud = pf ? tdPubMailchimpOf(pf, tdStr(pubName) || '(no name)', problems) : null;
  const p = tdParse(tf[TD.fields.sendSettings]);
  if (p.bad || (!p.empty && (!p.value || typeof p.value !== 'object' || Array.isArray(p.value)))) {
    problems.push('Send Settings on TITLES-ADMIN "' + taName + '" is not valid JSON. Set the tag and reply-to again in Studio.');
    if (aud) out.mailchimp = Object.assign({}, aud, { tagId: null, tagName: null });
    return out;
  }
  const v = p.value || {};
  const t = (v.tag && typeof v.tag === 'object') ? v.tag : ((v.mailchimp && typeof v.mailchimp === 'object') ? v.mailchimp : {});
  const tagId = /^[0-9]+$/.test(tdStr(t.id != null ? t.id : t.tagId)) ? Number(tdStr(t.id != null ? t.id : t.tagId)) : null;
  if (aud) out.mailchimp = Object.assign({}, aud, { tagId, tagName: tagId ? (tdStr(t.name != null ? t.name : t.tagName) || null) : null });
  out.replyTo = tdEmail(v.replyTo);
  if (!out.replyTo) problems.push('TITLES-ADMIN "' + taName + '" has no reply-to. Set it in Send Settings in Studio.');
  return out;
}
// The publisher's seed emails (PUBLISHERS seed-emails). None is allowed.
function tdSeedsOf(pf, pubName, problems) {
  const p = tdParse(pf[TD.fields.seedEmails]);
  if (p.empty) return [];
  if (p.bad || !Array.isArray(p.value)) { problems.push('Seed Emails on PUBLISHERS "' + pubName + '" is not a JSON list. Fix it in Quill.'); return []; }
  const seen = new Set(), out = [];
  p.value.forEach(s => {
    const e = tdEmail(s && typeof s === 'object' ? s.email : s);
    if (!e) { problems.push('PUBLISHERS "' + pubName + '" has a seed email that is not an email address: ' + JSON.stringify(s).slice(0, 80) + '.'); return; }
    if (seen.has(e)) return; seen.add(e);
    out.push({ email: e, label: s && typeof s === 'object' ? (tdStr(s.label) || null) : null });
  });
  return out;
}
// Your test inboxes (IX_KV test-inboxes).
async function tdInboxesOf(env, problems) {
  if (!env.IX_KV || typeof env.IX_KV.get !== 'function') { problems.push('IX_KV is not bound, so your test inboxes cannot be read.'); return []; }
  let raw = null;
  try { raw = await env.IX_KV.get(TD.kvInboxes, { type: 'text', cacheTtl: 60 }); }
  catch (e) { problems.push('KV key ' + TD.kvInboxes + ' could not be read (' + ((e && e.message) || e) + ').'); return []; }
  if (raw == null) { problems.push('KV key ' + TD.kvInboxes + ' is not set in ix-config, so no test inboxes are listed.'); return []; }
  const p = tdParse(raw);
  if (p.bad || !Array.isArray(p.value)) { problems.push('KV key ' + TD.kvInboxes + ' is not a JSON list.'); return []; }
  const seen = new Set(), out = [];
  p.value.forEach(s => {
    const e = tdEmail(s && typeof s === 'object' ? s.email : s);
    if (!e || seen.has(e)) return; seen.add(e);
    out.push({ email: e, service: s && typeof s === 'object' ? (tdStr(s.service) || null) : null });
  });
  return out;
}
// HC-P-MC1-1: "<Title name> | No. <issue number>", never the edition letter.
function tdFromName(titleName, issueNumber) {
  const no = tdStr(issueNumber).replace(/[A-Za-z]+$/, '');
  return tdStr(titleName) + (no ? ' | No. ' + no : '');
}
async function tdAnswerOf(env, nlId) {
  if (!nlId || !env.IX_KV || typeof env.IX_KV.get !== 'function') return null;
  try { const raw = await env.IX_KV.get(TD.kvAnswer(nlId), { type: 'text' }); const p = tdParse(raw); return (p.value && typeof p.value === 'object') ? p.value : null; }
  catch (e) { return null; }
}
// /plan-board publish.send
async function sendBoardOf(run, ta, pub, plan, nlId) {
  const problems = [];
  const tf = (ta && ta.fieldData) || {}, pf = (pub && pub.fieldData) || {};
  const taName = tdStr(tf.name) || '(no name)', pubName = tdStr(pf.name) || '(no name)';
  const settings = ta ? tdSettingsOf(tf, taName, problems, pub ? pf : null, pubName) : { mailchimp: null, replyTo: null };
  let relationshipEmail = null;
  if (!pub) problems.push('This title has no PUBLISHERS record, so there is no inbxify Relationship Email to send the approval note to.');
  else { relationshipEmail = tdEmail(pf[TD.fields.relationshipEmail]); if (!relationshipEmail) problems.push('PUBLISHERS "' + pubName + '" has no inbxify Relationship Email. Set it on the publisher\'s record in Quill.'); }
  const seedEmails = pub ? tdSeedsOf(pf, pubName, problems) : [];
  const testInboxes = await tdInboxesOf(run.env, problems);
  return {
    fields: TD.fields,
    publisher: pub ? { id: pub.id, name: pubName } : null,
    relationshipEmail, seedEmails, testInboxes, settings,
    fromName: tdFromName(plan && plan.titleName, plan && plan.issueNumber),
    canTest: !!(relationshipEmail && settings.replyTo),
    answer: await tdAnswerOf(run.env, nlId),
    problems,
  };
}

// ---- who is calling: a staff login, a publisher member, or Make with X-IX-Key ----
async function tdWho(env, request) {
  if (keyOk(env, request)) return { ok: true, who: { staff: true, key: true, email: null, memberId: null, publishers: [] } };
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/i.test(auth)) return { ok: false, status: 401, error: 'Not signed in (no Memberstack login was sent).' };
  if (!env.MEMBERS || typeof env.MEMBERS.fetch !== 'function') return { ok: false, status: 500, error: 'The MEMBERS service binding (to ix-members) is not set on this Worker.' };
  let r, j = null;
  try { r = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth } })); j = await r.json().catch(() => null); }
  catch (e) { return { ok: false, status: 502, error: 'ix-members did not answer: ' + ((e && e.message) || e) }; }
  if (!r.ok || !j || !j.ok) return { ok: false, status: r && r.status === 401 ? 401 : 403, error: (j && j.error) || 'The login check failed.' };
  return { ok: true, who: { staff: !!j.staff, key: false, email: tdStr(j.email) || null, memberId: tdStr(j.memberId) || null,
                            publishers: (Array.isArray(j.publishers) ? j.publishers : []).map(p => tdStr(p && p.id)).filter(Boolean) } };
}
// ---- one issue's records: NEWSLETTER, PUBLICATION PLAN, TITLES-ADMIN, PUBLISHERS ----
async function tdContextOf(run, nlId) {
  const C = run.cfg.collections || {};
  const nl = await run.getItem('NEWSLETTER', C.newsletter, nlId);
  if (!nl) { const e = new Error('NEWSLETTER ' + nlId + ' was not found.'); e.status = 404; throw e; }
  const nf = nl.fieldData || {};
  const planId = refId(nf[JOIN.newsletter.plan]);
  const plan = planId ? await run.getItem('PUBLICATION PLAN', C.plan, planId) : null;
  const pfd = (plan && plan.fieldData) || {};
  const taId = refId(pfd[JOIN.planBoard.titleAdmin]);
  const ta = taId ? await run.getItem('TITLES-ADMIN', C.titles, taId) : null;
  const tf = (ta && ta.fieldData) || {};
  const pubId = refId(tf[JOIN.title.publisher]);
  const pub = pubId ? await run.getItem('PUBLISHERS', C.publishers, pubId) : null;
  const step = parseStepState(nf[JOIN.publish.stepState], run, nf.name);
  const titleName = tdStr(tf.name) || null;
  const issueNumber = tdStr(pfd[JOIN.planBoard.issueNumber]);
  return { nl, nf, plan, ta, tf, pub, pf: (pub && pub.fieldData) || {}, step, titleName, issueNumber,
           fromName: tdFromName(titleName, issueNumber) };
}
function tdB64(str) {
  const bytes = new TextEncoder().encode(String(str));
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
// Plain words to a simple HTML body: line breaks kept, web addresses made links.
function tdHtmlOf(text) {
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const body = esc(text).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"]/g, u => '<a href="' + u + '">' + u + '</a>');
  return '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#222;white-space:pre-wrap">' + body + '</div>';
}
async function tdResend(env, payload) {
  let status = 0, sent = null;
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    status = r.status; sent = await r.json().catch(() => null);
  } catch (e) { return { ok: false, status: 502, error: 'The email service (Resend) could not be reached.' }; }
  if (!(status >= 200 && status < 300) || !sent || !sent.id)
    return { ok: false, status: 502, error: 'The email service (Resend) did not take the message (' + status + (sent && sent.message ? ': ' + sent.message : '') + ').' };
  return { ok: true, id: sent.id };
}
const tdSplit = v => tdStr(v).split(/[,;\s]+/).map(tdEmail).filter(Boolean);

// /test-note, /vendor-send, /test-review, /test-answer
async function testDistRoute(env, ctx, url, request) {
  const origin = request.headers.get('Origin') || '';
  const cfg = await loadConfig(env, true);
  const allowed = (cfg && Array.isArray(cfg.allowedOrigins)) ? cfg.allowedOrigins : [];
  const okO = !!origin && allowed.includes(origin);
  const path = url.pathname;
  const method = path === '/test-review' ? 'GET' : 'POST';
  const cors = okO ? { 'Access-Control-Allow-Origin': origin } : {};
  const out = (obj, status) => new Response(JSON.stringify(Object.assign(obj, { version: VERSION })), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' }, cors) });
  if (request.method === 'OPTIONS')
    return new Response(null, { status: 204, headers: okO ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': method + ', OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-IX-Key', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : { 'Vary': 'Origin' } });
  if (!cfg) return out({ ok: false, error: 'IX_CONFIG is missing or is not valid JSON.' }, 500);
  if (request.method !== method) return out({ ok: false, error: 'Use ' + method + ' on ' + path + '.' }, 405);
  if (!okO && !keyOk(env, request)) return out({ ok: false, error: 'This origin may not call ' + path + ', and no X-IX-Key matched.' }, origin ? 403 : 401);
  if (!env.WEBFLOW_TOKEN) return out({ ok: false, error: 'WEBFLOW_TOKEN is not set on this Worker.' }, 500);
  const a = await tdWho(env, request);
  if (!a.ok) return out({ ok: false, error: a.error }, a.status);
  const who = a.who;
  const staffOnly = path === '/test-note' || path === '/vendor-send';
  if (staffOnly && !who.staff) return out({ ok: false, error: 'Only inbxify staff may send from the IPP.' }, 403);
  let body = {};
  if (method === 'POST') {
    try { body = await request.json(); } catch (e) { return out({ ok: false, error: 'The body is not JSON.' }, 400); }
    if (!body || typeof body !== 'object') body = {};
  }
  const nlId = tdStr(method === 'GET' ? url.searchParams.get('n') : body.n);
  if (!/^[0-9a-f]{24}$/.test(nlId)) return out({ ok: false, error: 'Missing or malformed n (NEWSLETTER id).' }, 400);
  const run = new Run(env, ctx, cfg, true);
  run.live = false;                                                     // the IPP writes the staged item
  let X;
  try { X = await tdContextOf(run, nlId); }
  catch (e) { return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502); }
  if (!X.pub) return out({ ok: false, error: 'This issue\'s title has no PUBLISHERS record.' }, 409);
  if (!who.staff && !who.publishers.includes(X.pub.id)) return out({ ok: false, error: 'This issue belongs to another publisher.' }, 403);
  const test = (X.step.test && typeof X.step.test === 'object') ? X.step.test : {};
  const released = !!(X.step.release && X.step.release.at);
  const H = JOIN.publish.html;
  const fileHtml = () => { const h = String(X.nf[H.email] || ''); return h.trim() ? h : String(X.nf[H.web] || ''); };

  if (path === '/test-note') {
    if (!env.RESEND_API_KEY || !env.MAIL_FROM_DOMAIN) return out({ ok: false, error: 'RESEND_API_KEY or MAIL_FROM_DOMAIN is not set on this Worker.' }, 500);
    if (!released) return out({ ok: false, error: 'This issue is not released. Release it on Compile before the test.' }, 409);
    const problems = [];
    const settings = tdSettingsOf(X.tf, tdStr(X.tf.name), problems, X.pf, tdStr(X.pf.name));
    const to = tdEmail(X.pf[TD.fields.relationshipEmail]);
    if (!to) return out({ ok: false, error: 'PUBLISHERS "' + tdStr(X.pf.name) + '" has no inbxify Relationship Email. Set it on the publisher\'s record in Quill.' }, 409);
    if (!settings.replyTo) return out({ ok: false, error: problems.find(m => /reply-to/.test(m)) || 'This title has no reply-to.' }, 409);
    const subject = tdStr(body.subject), text = String(body.text == null ? '' : body.text);
    if (!subject || subject.length > 200) return out({ ok: false, error: 'The note needs a subject of 1 to 200 characters.' }, 400);
    if (!text.trim() || text.length > TD.maxText) return out({ ok: false, error: 'The note needs words (at most ' + TD.maxText + ' characters).' }, 400);
    if (!tdStr(X.pf.slug)) return out({ ok: false, error: 'PUBLISHERS "' + tdStr(X.pf.name) + '" has no slug, so the note has no sender address.' }, 409);
    const fromName = (X.titleName || tdStr(X.pf.name) || 'inbxify').replace(/["<>\r\n]/g, '');
    const r = await tdResend(env, { from: '"' + fromName + '" <' + tdStr(X.pf.slug) + '@' + env.MAIL_FROM_DOMAIN + '>',
      to: [to], reply_to: settings.replyTo, subject, text, html: tdHtmlOf(text) });
    if (!r.ok) return out({ ok: false, error: r.error, step: 'note' }, r.status);
    return out({ ok: true, id: r.id, to, replyTo: settings.replyTo, at: new Date().toISOString() }, 200);
  }

  if (path === '/vendor-send') {
    if (!env.RESEND_API_KEY || !env.MAIL_FROM_DOMAIN) return out({ ok: false, error: 'RESEND_API_KEY or MAIL_FROM_DOMAIN is not set on this Worker.' }, 500);
    if (!released) return out({ ok: false, error: 'This issue is not released. Release it on Compile first.' }, 409);
    if (!test.goodAt) return out({ ok: false, error: 'The test has not been called good. Call it good on Test first.' }, 409);
    if (test.compileAt && X.step.compile && X.step.compile.at && test.compileAt !== X.step.compile.at)
      return out({ ok: false, error: 'The test was of an older compile. Send the test again and call it good first.' }, 409);
    const problems = [];
    const settings = tdSettingsOf(X.tf, tdStr(X.tf.name), problems, X.pf, tdStr(X.pf.name));
    const V = cfg.vendor || {};
    const may = new Set(tdSplit(V.email).concat(tdSplit(V.cc), settings.replyTo ? [settings.replyTo] : []));
    const to = (Array.isArray(body.to) ? body.to : []).map(tdEmail);
    const cc = (Array.isArray(body.cc) ? body.cc : []).map(tdEmail);
    if (!to.length) return out({ ok: false, error: 'The vendor email needs at least one To address.' }, 400);
    if (to.length + cc.length > TD.maxAddresses) return out({ ok: false, error: 'At most ' + TD.maxAddresses + ' addresses.' }, 400);
    const off = to.concat(cc).filter(e => !e || !may.has(e));
    if (off.length) return out({ ok: false, error: 'Only the vendor addresses (IX_CONFIG.vendor) and the title\'s reply-to may be used. Not allowed: ' + off.map(e => e || '(not an email)').join(', ') + '.' }, 400);
    const subject = tdStr(body.subject), text = String(body.text == null ? '' : body.text);
    if (!subject || subject.length > 200) return out({ ok: false, error: 'The vendor email needs a subject of 1 to 200 characters.' }, 400);
    if (!text.trim() || text.length > TD.maxText) return out({ ok: false, error: 'The vendor email needs words (at most ' + TD.maxText + ' characters).' }, 400);
    const html0 = fileHtml();
    if (!html0.trim()) return out({ ok: false, error: 'This newsletter has no compiled HTML yet. Compile first.' }, 409);
    const sender = tdStr(body.sender).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'stirista';   // HC-P-PUB82-1 until Send Settings names the vendor
    const pic = withOpenPicture(html0, env.OPEN_PICTURE_URL, nlId, sender);
    const ck = withClickLinks(pic[0], env.CLICK_LINK_URL, nlId, sender);
    const fileName = (tdStr(body.fileName) || (tdStr(X.nf.name) || nlId) + '-' + sender + '.html').replace(/[^A-Za-z0-9._-]+/g, '-').slice(0, 120);
    const local = tdStr((cfg.mail || {}).vendorFrom).toLowerCase().replace(/[^a-z0-9._-]/g, '') || TD.vendorLocal;
    const fromName = tdStr(V.signoff || 'inbxify').replace(/["<>\r\n]/g, '') || 'inbxify';
    const r = await tdResend(env, { from: '"' + fromName + '" <' + local + '@' + env.MAIL_FROM_DOMAIN + '>',
      to, cc: cc.length ? cc : undefined, reply_to: settings.replyTo || undefined, subject, text, html: tdHtmlOf(text),
      attachments: [{ filename: fileName, content: tdB64(ck[0]) }] });
    if (!r.ok) return out({ ok: false, error: r.error, step: 'vendor' }, r.status);
    return out({ ok: true, id: r.id, to, cc, file: fileName, openPicture: pic[1], clickLinks: ck[1], at: new Date().toISOString() }, 200);
  }

  if (path === '/test-review') {
    const html = fileHtml();
    const P = JOIN.publish;
    return out({ ok: true,
      issue: { id: nlId, name: tdStr(X.nf.name) || null, titleName: X.titleName, fromName: X.fromName, issueNumber: X.issueNumber || null,
               sendAt: tdStr(X.nf[P.sendAt]) || null, subject: tdStr(X.nf[P.subject]) || null, preview: tdStr(X.nf[P.preview]) || null },
      publisher: { id: X.pub.id, name: tdStr(X.pf.name) || null },
      test: { sentAt: test.sentAt || null, goodAt: test.goodAt || null },
      html: html.trim() ? html : null,                                  // no open picture and no click links: a look is not a read
      answer: await tdAnswerOf(env, nlId) }, 200);
  }

  if (path === '/test-answer') {
    if (!env.IX_KV || typeof env.IX_KV.put !== 'function') return out({ ok: false, error: 'IX_KV is not bound, so the answer cannot be kept.' }, 500);
    if (!test.sentAt) return out({ ok: false, error: 'No test has been sent for this issue yet.' }, 409);
    if (test.goodAt) return out({ ok: false, error: 'This test has already been called good, so it no longer takes an answer.' }, 409);
    const answer = tdStr(body.answer).toLowerCase();
    if (!TD.answers.includes(answer)) return out({ ok: false, error: 'answer must be "approved" or "changes".' }, 400);
    const words = String(body.words == null ? '' : body.words).trim();
    if (answer === 'changes' && !words) return out({ ok: false, error: 'Say what to change.' }, 400);
    if (words.length > TD.maxWords) return out({ ok: false, error: 'At most ' + TD.maxWords + ' characters.' }, 400);
    const rec = { answer, words: answer === 'changes' ? words : (words || null), at: new Date().toISOString(),
                  by: who.email, memberId: who.memberId, staff: who.staff, forSentAt: test.sentAt };
    try { await env.IX_KV.put(TD.kvAnswer(nlId), JSON.stringify(rec)); }
    catch (e) { return out({ ok: false, error: 'The answer could not be kept (' + ((e && e.message) || e) + ').' }, 502); }
    return out({ ok: true, answer: rec }, 200);
  }
  return out({ ok: false, error: 'Unknown path.' }, 404);
}
