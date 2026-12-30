/* ta-asset-workbench-v0.9.2.js
   ============================================================
   INBXIFY TA Studio — the Asset Preview (the screen View opens on the Content Library)
   Companion stylesheet: ta-asset-workbench-v0.9.0.css (unchanged; head link in manifests/ta.json)
   Needs: ix-nl-preview v1.0.1 (the shared tile engine), ix-info v1.0.2 (the ⓘ), ix-title-design v1.0.1 (the title's
          look from /site), ix-tokens-portal-look v1.0.6, ix-issue-data v1.0.250 (Data Worker: /asset fields=1,
          /list-preview), ix-shell v1.0.38 and ix-site-ads v1.0.18 on the ARTICLES Template (the article alone).

   v0.9.2 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — PHOTOS TRIMMED TO THE FACES (Jeff: "always"). The rows of small photos (IxUc.faces, ix-uc v1.1.0).

   v0.9.1 (14 Dec 2026, Asset Previews S2 · Test 1) — THE ARTICLE DRAWS. Jeff's Test 1: the article frame stayed on
     "Loading the article page…", then "did not draw". The console check showed the frame was not readable: Webflow's
     published pages refuse to be framed, even from the same address. The main area and the three Type sizes frames
     now load the page through IxNlPreview.page (ix-nl-preview v1.0.1): the HTML is fetched and written into the
     frame with the page's own address, so its scripts run as on the site and the page stays readable. A 404 says
     the article has no page yet. Nothing else changed; the CSS stays v0.9.0.

   v0.9.0 (13 Dec 2026, Asset Previews S2 · Build) — THE ASSET AS READERS SEE IT, IN THE ASSET FORM'S LOOK.
     Built to the mockup "Asset Preview · all four types v0.4" and Asset-Previews-Scoping-v0_2 (all twelve rulings and
     "Not in a plan", 13 Dec). The old sidebar, the Code Base box, the camelCase field guesses, the preview proxy and
     the Workbench's own copy of the article styles (.awb-article-render, HC-AWB-ART) are gone.
       · HEADER: the Asset Form's ink band: the type's mark, "<type> · Preview", the name, one status pill (Published,
         Draft, Archived or Not published), the standard ⓘ badge, then All fields, Close and Edit (gold).
       · ARTICLE MAIN AREA: the real ARTICLES page, framed directly (same address as TA Studio, no proxy; Jeff 13 Dec),
         in a frame named "ix-preview", so ix-shell v1.0.38 shows the article alone: no masthead, sidebars, ads or
         footer. Desktop, Tablet and Mobile tabs (1280, 768, 390 px), scaled to fit. "Open the live page" opens it.
         An article with no page yet says so in one line; the email and web issue boxes still work.
       · TYPE SIZES (Article): beside the device tabs. It swaps the right side for a table, one row per kind of text,
         its font and its size at 1280, 768 and 390, read off the real page in three hidden frames. A size that
         changes between widths is gold; the width on show is shaded; pointing at a row outlines that text.
       · RIGHT SIDE: "In the email" and "In the web issue", drawn by the Data Worker (/article-preview for an article,
         /list-preview for a listing or an event) with Compile's assemble() and newsletter-render, cut and scaled by
         ix-nl-preview. Articles switch between the title's own DESIGNS rows for the block (never a typed list);
         listings and events switch "As the lead" / "As a row" (and between designs when the title has more than one).
         The newest issue that holds the asset opens first and is named with an "in plan" tag; with no plan the box
         reads "Not in a newsletter yet · how it would look" (Jeff, 13 Dec).
       · LISTING AND EVENT MAIN AREA: they have no page of their own yet, so the screen draws the record in the
         title's look (fonts and colours from /site through ix-title-design; never typed in) from the same card facts
         the newsletter templates get, with a line naming where readers go.
       · AD: the ad alone on a plain stage at its true size (the shape's size from TA_CONFIG.elementTypes.ads); a text
         ad as The Find prints it (the Data Worker's /list-preview, kind txa). One line gives the size and where clicks
         go. No device tabs, no right side.
       · ALL FIELDS: slides in from the right. Every field on the record (Data Worker /asset fields=1: labels, option
         names and reference names from the schema), grouped in the type's form order; fields no group names follow
         under "More fields" in the collection's order, so nothing is ever left out. Empty fields say "empty".
         Pictures show as thumbnails. The Record group (ID, slug, dates, Draft, Archived) sits at the bottom.
       · ⓘ: the file and version, what the screen reads, the cut engine, where the title look comes from, and which
         editor Edit opens. Edit: Article form, the Event or Real Estate form, Ad Maker on that ad (as v0.8.16).
       · A Draft in Webflow is not done (Jeff, 13 Dec): the Content Library offers no View on it (content-library
         v1.0.100). If one is opened anyway, this screen says it is a Draft and shows nothing else but Edit.
     HARDCODING (provisional, see HC-Delta-Asset-Previews-S2): HC-P-AP2-3 GROUPS (the All fields groups per type),
     HC-P-AP2-4 WORDS, HC-P-AP2-5 DEVICES (1280, 768, 390), HC-P-AP2-6 KINDS (the Type sizes rows and the article page
     classes they read), HC-P-AP2-7 the article page path articles-blog-posts (as v0.3.1 PAGE_PATHS), HC-P-AP2-8 the
     Webflow collection names on the drawer, HC-P-AP2-9 the rail width 392 px (the mockup's).
   ============================================================ */
(function () {
  'use strict';

  var VERSION = '0.9.2';
  var CSS_VERSION = '0.9.0';
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  function log()  { try { console.log.apply(console, ['[AssetPreview v' + VERSION + ']'].concat([].slice.call(arguments))); } catch (e) {} }
  function warn() { try { console.warn.apply(console, ['[AssetPreview v' + VERSION + ']'].concat([].slice.call(arguments))); } catch (e) {} }
  function CFG() { return window.TA_CONFIG || {}; }
  function NLP() { return window.IxNlPreview || null; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ── HC-P-AP2-4 · the words ──
  var WORDS = {
    preview: 'Preview',
    kinds: { article: 'article', realestate: 'Real Estate listing', event: 'Event', ad: 'Ad' },
    formats: { standard: 'Standard', photo: 'Photo essay', video: 'Video' },
    marks: { article: 'A', realestate: 'R', event: 'E', ad: 'Ad' },
    status: { published: 'Published', draft: 'Draft', archived: 'Archived', unpublished: 'Not published' },
    allFields: 'All fields', close: 'Close', edit: 'Edit',
    devices: { desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile' },
    typeSizes: 'Type sizes', openLive: 'Open the live page ↗',
    inEmail: 'In the email', inWeb: 'In the web issue', inPlan: 'in plan',
    notInPlan: 'Not in a newsletter yet · how it would look',
    lead: 'As the lead', row: 'As a row',
    loading: { article: 'Reading the article…', realestate: 'Reading the listing…', event: 'Reading the event…', ad: 'Reading the ad…' },
    drawing: 'Drawing the tile…', pageLoading: 'Loading the article page…',
    noPage: 'This article has no page on the site yet. It shows here once it is published.',
    pageFailed: 'The article page did not draw (ix-article not found on it).',
    isDraft: function (k) { return 'This ' + k + ' is a Draft in Webflow, so it has no preview. A Draft is not finished.'; },
    reach: function (k, link) {
      return '<b>No page of its own yet.</b> Readers who click this ' + k + ' in the newsletter go to ' +
        (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener"><b>' + esc(link.replace(/^https?:\/\//, '')) + '</b></a>' : '<b>no link yet</b>') +
        '. This is the ' + k + ' drawn in the title’s look, as its page would show it.';
    },
    listingWord: 'listing', eventWord: 'event',
    listingGo: 'View listing ↗', eventGo: 'Event details ↗',
    specs: { beds: 'BD', baths: 'BA', sqft: 'SQ FT' },
    clicksGo: 'Clicks go to', noClick: 'No click-through link',
    noDims: function (sh) { return 'TA_CONFIG has no size for the ' + sh + ' (elementTypes.ads), so it is shown at its picture’s own size.'; },
    noShape: 'This ad has no Ad Type, so its shape is unknown. It is shown at its picture’s own size.',
    noPicture: 'This ad has no picture (img-main).',
    tsHead: 'Type sizes', tsWhere: 'read from the page at each width', tsText: 'Text', tsFont: 'Font',
    tsNote: 'changes between widths. Point at a row to see that text in the article.',
    tsReading: 'Reading the page at 1280, 768 and 390…', tsNone: 'not on this article',
    empty: 'empty', moreFields: 'More fields', record: 'Record', pictures: 'Pictures',
    fieldsFailed: 'The fields could not be read: ',
    recordRows: { id: 'Item ID', slug: 'Slug', created: 'Created', published: 'Published', edited: 'Last edited', draft: 'Draft', archived: 'Archived' },
    yes: 'Yes', no: 'No', never: 'Not yet',
    infoTitle: 'Asset Preview',
    infoBlurb: 'The asset as readers see it. An article is its real page on the site, shown without the masthead, sidebars or ads. ' +
      'A listing or event has no page yet, so it is drawn in the title’s look from the same facts the newsletter uses. ' +
      'On the right, the email and web issue tiles are drawn by the newsletter’s own templates. All fields lists every field on the record.'
  };
  // HC-P-AP2-5 · the device tabs
  var DEVICES = [['desktop', 1280], ['tablet', 768], ['mobile', 390]];
  var RAIL_W = 392;   // HC-P-AP2-9
  var ARTICLE_PATH = '/articles-blog-posts/';   // HC-P-AP2-7
  // HC-P-AP2-8 · the Webflow collection names
  var COLL_NAMES = { article: 'ARTICLES', realestate: 'REAL ESTATE', event: 'EVENTS', ad: 'ADS' };
  // HC-P-AP2-6 · the Type sizes rows: the kinds of text and the ix-article classes they are read from
  var KINDS = [
    ['section', 'Section label', '.ixr-ts-name'],
    ['headline', 'Headline', '.ixr-h'],
    ['subtitle', 'Subtitle', '.ixr-sub'],
    ['byline', 'Byline', '.ixr-by-n'],
    ['body', 'Body', '.ixr-body p, .ixr-body > div'],
    ['header', 'Section header', '.ixr-body h2, .ixr-body h3'],
    ['caption', 'Caption', '.ixr-body figcaption, .ixr-gcap, .ixr-credit'],
    ['button', 'Button', 'a.ix-cta']
  ];
  // HC-P-AP2-3 · All fields, in each form's order. A field no group names goes under "More fields".
  var GROUPS = {
    article: [
      ['Where it runs', ['section', 'product', 'major-nl-section', 'associated-title', 'associated-newsletter', 'photo-essay-article', 'video-article']],
      ['Who pays', ['paid-article', 'associated-business-coc']],
      ['The words', ['name', 'sub-title', 'banner-statement', 'post-summary', 'short-article-summary', 'post-body', 'post-body-html', 'body-status']],
      ['Byline', ['writername', 'writertitle', 'co-writername', 'co-writertitle', 'no-byline', 'hide-writer-titles', 'show-business-in-byline', 'writer-name', 'writer-title']],
      ['Pictures', ['main-image-ulc-link---1-1-ratio', 'main-image-media-id', 'main-image-for-og', 'alt-text-for-image', 'media-items', 'image-tray', 'photographer', 'show-photo-credits']],
      ['Call to action', ['cta-button-text', 'cta-text', 'redirect-link']],
      ['Rarely used', ['video-url', 'audio-url', 'print-issue']]
    ],
    event: [
      ['The event', ['name', 'event-eyebrow', 'event-start', 'event-end', 'dt-time', 'dt-end-time', 'dt-date-override', 'event-description', 'event-link']],
      ['Place', ['event-location', 'venue-room', 'event-address', 'event-city', 'event-state', 'venue-zip']],
      ['Picture', ['img-main', 'media-items']],
      ['Where it runs', ['titles']]
    ],
    realestate: [
      ['The listing', ['name', 'property-price', 'hide-price', 'listing-phase', 'phase-note', 'hide-phase-tag', 'bedrooms', 'bathrooms', 'sq-ft', 'mls', 'property-description']],
      ['Agent', ['listing-agent-customer', 'brokerage', 'listing-link']],
      ['Picture', ['img-main', 'media-items']],
      ['Where it runs', ['titles']]
    ],
    ad: [
      ['The ad', ['name', 'add-type', 'img-main', 'redirect-link', 'short-title', 'short-text', 'txa-meta']],
      ['Who it is for', ['associated-advertiser', 'customer-name', 'titles', 'status']]
    ]
  };

  // ── state ──
  var S = freshState();
  function freshState() {
    return { open: false, overlay: null, type: 'article', id: '', loading: false, err: '', rec: null,
             dev: 'desktop', drawer: false, ts: false, tsData: null, tsBusy: false, tsHover: '',
             page: { url: '', state: '', frame: null }, cut: { email: {}, web: {} }, answers: {}, asks: {}, seq: 0, lastEsc: null };
  }

  // ── stylesheet backstop (the manifest links it in the head) ──
  function ensureStyles() {
    if (!SCRIPT_SRC) return;
    var want = 'ta-asset-workbench-v' + CSS_VERSION + '.css';
    var have = Array.prototype.some.call(document.querySelectorAll('link[rel="stylesheet"]'), function (l) { return l.href && l.href.indexOf(want) !== -1; });
    if (have) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = SCRIPT_SRC.replace(/[^\/]+$/, want);
    document.head.appendChild(l);
  }

  // ── the Data Worker ──
  function workerBase() {
    var c = CFG();
    return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, '');
  }
  function taId() { var t = String(CFG().taItemId || '').trim(); return /^[0-9a-f]{24}$/.test(t) ? t : ''; }
  function readAsset(type, id) {
    var b = workerBase();
    if (!b) return Promise.reject(new Error('TA_CONFIG.planBoard is not set on this page, so the Data Worker cannot be asked.'));
    var q = b + '/asset?type=' + encodeURIComponent(type) + '&id=' + encodeURIComponent(id) + (taId() ? '&taId=' + taId() : '') + '&fields=1';
    return fetch(q, { credentials: 'omit' }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) {}
        if (!j || j.ok !== true) throw new Error((j && j.error) || ('The Data Worker answered ' + r.status + '.'));
        if (!j.item) throw new Error('The Data Worker is older than v1.0.250 (no item facts on /asset).');
        return j;
      });
    });
  }

  // ── facts about the record ──
  function fd() { return (S.rec && S.rec.asset && S.rec.asset.fieldData) || {}; }
  function fieldRow(slug) { var f = (S.rec && S.rec.fields) || []; for (var i = 0; i < f.length; i++) if (f[i].slug === slug) return f[i]; return null; }
  function fieldText(slug) { var r = fieldRow(slug); return r ? String(r.text || '') : ''; }
  function statusOf() {
    var it = (S.rec && S.rec.item) || {};
    if (it.isArchived) return 'archived';
    if (it.isDraft) return 'draft';
    return it.lastPublished ? 'published' : 'unpublished';
  }
  function articleFormat() { var f = fd(); return f['photo-essay-article'] === true ? 'photo' : f['video-article'] === true ? 'video' : 'standard'; }
  function adShape() {
    var t = fieldText('add-type');
    return /^banner/i.test(t) ? 'banner' : /^sidebar/i.test(t) ? 'sidebar' : /^splash/i.test(t) ? 'splash' : /^text/i.test(t) ? 'text' : '';
  }
  function shapeDims(shape) {   // the same rule as Ad Maker's shapeDims: TA_CONFIG.elementTypes.ads
    var ads = CFG().elementTypes && CFG().elementTypes.ads, id = { banner: 'banner-ad', sidebar: 'sidebar-ad', splash: 'splash-ad' }[shape], row = null;
    if (!id) return null;
    if (Array.isArray(ads)) ads.forEach(function (r) { if (r && r.id === id) row = r; }); else if (ads && ads[id]) row = ads[id];
    if (!row) return null;
    var w = +row.w, h = +row.h;
    if (!(w > 0 && h > 0)) { var m = String(row.l || row.label || '').match(/(\d+)\s*[x×]\s*(\d+)/i); if (m) { w = +m[1]; h = +m[2]; } }
    return w > 0 && h > 0 ? { w: w, h: h } : null;
  }
  function kindLabel() {
    if (S.type === 'article') return WORDS.formats[articleFormat()] + ' ' + WORDS.kinds.article + ' · ' + WORDS.preview;
    if (S.type === 'ad') return (fieldText('add-type') || WORDS.kinds.ad) + ' · ' + WORDS.preview;
    return WORDS.kinds[S.type] + ' · ' + WORDS.preview;
  }
  function pageUrl() {
    var slug = String((S.rec && S.rec.asset && S.rec.asset.slug) || '').trim();
    return slug ? location.origin + ARTICLE_PATH + slug : '';
  }
  function editorName() {
    return S.type === 'article' ? 'the Article form (ta-asf-article)' : S.type === 'ad' ? 'Ad Maker on this ad (ta-admaker)'
      : 'the ' + (S.type === 'event' ? 'Event' : 'Real Estate') + ' form (ta-asf)';
  }

  // ── drawing ──
  function root() { return S.overlay && S.overlay.querySelector('[data-ap-root]'); }
  function render() {
    var r = root(); if (!r) return;
    if (S.loading || S.err) {
      r.innerHTML = '<div class="ap-wait' + (S.err ? ' is-bad' : '') + '">' + (S.err ? '' : '<span class="ap-spin" aria-hidden="true"></span>') +
        '<p>' + esc(S.err || WORDS.loading[S.type] || WORDS.loading.article) + '</p>' +
        (S.err ? '<button type="button" class="ap-b ap-b--ink" data-ap="close">' + esc(WORDS.close) + '</button>' : '') + '</div>';
      return;
    }
    var st = statusOf();
    r.innerHTML = bandHtml(st) + (st === 'draft' ? '<div class="ap-wait"><p>' + esc(WORDS.isDraft(S.type === 'realestate' ? WORDS.listingWord : S.type === 'event' ? WORDS.eventWord : S.type)) + '</p></div>' : bodyHtml()) + drawerHtml();
    if (st === 'draft') return;
    afterRender();
  }
  function bandHtml(st) {
    var a = S.rec.asset || {};
    var info = (window.IxInfo && typeof window.IxInfo.badge === 'function') ? window.IxInfo.badge({
      file: 'ta-asset-workbench-v' + VERSION + '.js', version: VERSION, title: WORDS.infoTitle, blurb: WORDS.infoBlurb,
      heading: 'What this screen reads',
      scenarios: [
        { name: 'Data Worker · GET /asset (ix-issue-data)', note: 'the record, its pictures and every field for All fields' }
      ].concat(S.type === 'ad' ? (adShape() === 'text' ? [{ name: 'Data Worker · POST /list-preview (kind txa)', note: 'the text ad as The Find prints it' }] : []) : [
        { name: 'Data Worker · POST ' + (S.type === 'article' ? '/article-preview' : '/list-preview'), note: 'the email and web issue tiles: Compile’s assemble() and newsletter-render, cut by ix-nl-preview v' + (NLP() ? NLP().version : '?') },
        { name: 'Title look · Data Worker /site', note: 'fonts and colours through ix-title-design' + (S.type === 'article' ? '; the article itself is its real ARTICLES page (ix-shell, ix-article)' : '') }
      ]).concat([{ name: 'Edit opens', note: editorName() }]),
      companions: 'ta-asset-workbench-v' + CSS_VERSION + '.css · ix-nl-preview v' + (NLP() ? NLP().version : 'not loaded') + ' · ix-info'
    }) : '';
    return '<header class="ap-band">' +
      '<span class="ap-mark' + (WORDS.marks[S.type].length > 1 ? ' is-two' : '') + '" aria-hidden="true">' + esc(WORDS.marks[S.type]) + '</span>' +
      '<div class="ap-band-t"><div class="ap-kl">' + esc(kindLabel()) + '</div><h1 class="ap-kn" title="' + esc(a.name) + '">' + esc(a.name || '—') + '</h1></div>' +
      '<span class="ap-pill is-' + st + '">' + esc(WORDS.status[st]) + '</span>' +
      '<span class="ap-info">' + info + '</span>' +
      '<div class="ap-acts">' +
        (st === 'draft' ? '' : '<button type="button" class="ap-b ap-b--ghost' + (S.drawer ? ' is-on' : '') + '" data-ap="fields" aria-expanded="' + (S.drawer ? 'true' : 'false') + '">' + esc(WORDS.allFields) + '</button>') +
        '<button type="button" class="ap-b ap-b--ghost" data-ap="close">' + esc(WORDS.close) + '</button>' +
        '<button type="button" class="ap-b ap-b--gold" data-ap="edit">' + esc(WORDS.edit) + '</button>' +
      '</div></header>';
  }
  function bodyHtml() {
    if (S.type === 'ad') return '<div class="ap-body is-one"><main class="ap-main"><div class="ap-stage" data-ap-stage></div></main></div>';
    var dev = DEVICES.map(function (d) {
      return '<button type="button" class="' + (S.dev === d[0] ? 'is-on' : '') + '" data-ap-dev="' + d[0] + '" aria-pressed="' + (S.dev === d[0]) + '">' + esc(WORDS.devices[d[0]]) + '</button>';
    }).join('');
    var bar = '<div class="ap-bar"><div class="ap-seg" role="group" aria-label="Screen">' + dev + '</div><span class="ap-dim" data-ap-dim></span>' +
      (S.type === 'article' ? '<button type="button" class="ap-tsb' + (S.ts ? ' is-on' : '') + '" data-ap="ts" aria-pressed="' + S.ts + '">' + esc(WORDS.typeSizes) + '</button>' +
        (pageUrl() ? '<a class="ap-open" href="' + esc(pageUrl()) + '" target="_blank" rel="noopener">' + esc(WORDS.openLive) + '</a>' : '') : '') + '</div>';
    var reach = S.type === 'article' ? '' : '<div class="ap-reach" data-ap-reach></div>';
    var cuts = '<div class="ap-cuts"' + (S.ts ? ' hidden' : '') + '>' + cutBox('email') + cutBox('web') + '</div>';
    var ts = S.type === 'article' ? '<div class="ap-ts" data-ap-ts' + (S.ts ? '' : ' hidden') + '></div>' : '';
    return '<div class="ap-body"><main class="ap-main">' + reach + bar + '<div class="ap-devbox" data-ap-devbox></div></main>' +
      '<aside class="ap-rail">' + ts + cuts + '</aside></div>';
  }
  function cutBox(sf) {
    return '<section class="ap-cutsec" data-ap-cut="' + sf + '"><div class="ap-rh"><h3>' + esc(sf === 'email' ? WORDS.inEmail : WORDS.inWeb) + '</h3><span class="ap-where" data-ap-where></span></div>' +
      '<div class="ap-cut"><div class="ap-segs" data-ap-segs></div><div class="ap-tile" data-ap-tile><p class="ap-msg">' + esc(WORDS.drawing) + '</p></div></div></section>';
  }
  function afterRender() {
    if (S.type === 'ad') { drawAd(); return; }
    drawMain();
    ['email', 'web'].forEach(drawCut);
    if (S.ts) drawTs();
  }

  // ── the main area ──
  function mainWidth() {
    var box = S.overlay && S.overlay.querySelector('[data-ap-devbox]');
    return box ? Math.max(300, box.parentNode.clientWidth - 48) : 800;
  }
  function devW() { for (var i = 0; i < DEVICES.length; i++) if (DEVICES[i][0] === S.dev) return DEVICES[i][1]; return 1280; }
  function setDim(s) {
    var el = S.overlay && S.overlay.querySelector('[data-ap-dim]'); if (!el) return;
    el.textContent = devW() + ' px wide' + (s < 0.999 ? ', shown at ' + Math.round(s * 100) + '%' : ', shown at full size');
  }
  function drawMain() {
    var box = S.overlay.querySelector('[data-ap-devbox]'); if (!box) return;
    if (S.type === 'article') return drawArticlePage(box);
    drawListMain(box);
  }
  function drawArticlePage(box) {
    var url = pageUrl();
    if (!url || statusOf() !== 'published') { box.innerHTML = '<p class="ap-msg ap-msg--page">' + esc(WORDS.noPage) + '</p>'; setDim(1); return; }
    var p = S.page;
    if (p.url === url && p.frame && box.contains(p.frame)) { fitPage(); return; }
    box.innerHTML = '<p class="ap-msg ap-msg--page" data-ap-pmsg>' + esc(WORDS.pageLoading) + '</p><div class="ap-dev" data-ap-dev-in></div>';
    var holder = box.querySelector('[data-ap-dev-in]');
    var fr = document.createElement('iframe');
    fr.name = 'ix-preview';   // ix-shell v1.0.38: the article alone; ix-perf-site counts nothing here
    fr.title = 'The article as readers see it';
    fr.setAttribute('scrolling', 'no');
    fr.setAttribute('tabindex', '-1');
    fr.className = 'ap-frame';
    fr.style.width = devW() + 'px';
    S.page = { url: url, state: 'loading', frame: fr };
    var mine = S.page;
    function begin() {
      var tries = 0;
      (function wait() {
        if (S.page !== mine || mine.state === 'none') return;
        var d = null; try { d = fr.contentDocument; } catch (e) { d = null; }
        var art = d && d.querySelector('.ixr-art');
        if (!art) {
          if (++tries < 60) { setTimeout(wait, 250); return; }
          mine.state = 'failed';
          var m = box.querySelector('[data-ap-pmsg]'); if (m) { m.textContent = WORDS.pageFailed; m.classList.add('is-bad'); }
          return;
        }
        mine.state = 'ready';
        var m2 = box.querySelector('[data-ap-pmsg]'); if (m2) m2.remove();
        try { d.addEventListener('load', function () { fitPage(); }, true); } catch (e) {}
        fitPage();
        [400, 1200, 3000, 6000].forEach(function (ms) { setTimeout(function () { if (S.page === mine) fitPage(); }, ms); });
        if (S.tsHover) hoverKind(S.tsHover);
      })();
    }
    holder.appendChild(fr);
    // v0.9.1: Webflow refuses to be framed, so the page is fetched and written into the frame (ix-nl-preview page()).
    if (!NLP() || !NLP().page) { mine.state = 'failed'; box.innerHTML = '<p class="ap-msg ap-msg--page is-bad">The preview engine (ix-nl-preview v1.0.1) is not on this page.</p>'; return; }
    NLP().page(fr, url).then(function (r) {
      if (S.page !== mine) return;
      if (!r.ok) {
        mine.state = 'none';
        box.innerHTML = '<p class="ap-msg ap-msg--page' + (r.status === 404 || r.status === 410 ? '' : ' is-bad') + '">' + esc(r.status === 404 || r.status === 410 ? WORDS.noPage : r.error) + '</p>';
        setDim(1); return;
      }
      begin();
    });
  }
  function fitPage() {
    var p = S.page, fr = p.frame; if (!fr || p.state !== 'ready') return;
    var holder = fr.parentNode; if (!holder) return;
    var W = devW();
    fr.style.width = W + 'px';
    var h = NLP() ? NLP().height(fr) : 0;
    if (!h) { try { h = fr.contentDocument.documentElement.scrollHeight; } catch (e) { h = 800; } }
    fr.style.height = h + 'px';
    var s = Math.min(1, mainWidth() / W);
    fr.style.transform = 'scale(' + s + ')';
    holder.style.width = Math.round(W * s) + 'px';
    holder.style.height = Math.round(h * s) + 'px';
    setDim(s);
  }

  // Listings and events: the record in the title's look, from the card facts the templates get.
  function drawListMain(box) {
    var ans = anyAnswer();
    var reach = S.overlay.querySelector('[data-ap-reach]');
    if (reach) reach.innerHTML = ans ? WORDS.reach(S.type === 'event' ? WORDS.eventWord : WORDS.listingWord, ans.readerLink || '') : '';
    if (!ans) { box.innerHTML = '<p class="ap-msg ap-msg--page">' + esc(WORDS.loading[S.type]) + '</p>'; setDim(1); return; }
    var it = ans.item;
    if (!it) { box.innerHTML = '<p class="ap-msg ap-msg--page is-bad">' + esc(ans.note || 'The Data Worker drew no card for this item.') + '</p>'; setDim(1); return; }
    var W = devW();
    var html = S.type === 'event' ? eventCard(it, W) : listingCard(it, W);
    box.innerHTML = '<div class="ap-dev ap-dev--card" data-ap-dev-in><div class="ap-tl ap-tl--' + S.dev + '" style="width:' + W + 'px">' + html + '</div></div>';
    var holder = box.querySelector('[data-ap-dev-in]'), inner = holder.firstChild;
    function fit() {
      var s = Math.min(1, mainWidth() / W);
      inner.style.transform = 'scale(' + s + ')';
      holder.style.width = Math.round(W * s) + 'px';
      holder.style.height = Math.round(inner.offsetHeight * s) + 'px';
      setDim(s);
    }
    fit();
    Array.prototype.forEach.call(inner.querySelectorAll('img'), function (i) { i.addEventListener('load', fit); });
  }
  function plainOf(html) {
    var d = document.createElement('div'); d.innerHTML = String(html || '').replace(/<!--[\s\S]*?-->/g, '');
    Array.prototype.forEach.call(d.querySelectorAll('br'), function (b) { b.replaceWith('\n'); });
    Array.prototype.forEach.call(d.querySelectorAll('p,div,li'), function (b) { b.append('\n'); });
    return (d.textContent || '').split(/\n+/).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  }
  function paras(html) { return plainOf(html).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }
  function eventCard(it, W) {
    var meta = [it.dtDow ? '<b>' + esc(it.dtDow) + '</b>' : '', esc([it.dtTime, it.dtEndTime].filter(Boolean).join(' – ')), esc(it.venue), esc(it.address)].filter(Boolean).join(' · ');
    return '<article class="ap-det">' +
      (it.eyebrow ? '<div class="ap-det-k">' + esc(it.eyebrow) + '</div>' : '') +
      (it.photoLead ? '<div class="ap-det-ph"><img src="' + esc(it.photoLead) + '" alt=""></div>' : '') +
      '<div class="ap-evh"><div class="ap-chip"><span class="mo">' + esc(String(it.dtMonth || '').toUpperCase()) + '</span><span class="dy">' + esc(it.dtDay) + '</span><span class="dw">' + esc(String(it.dtDow || '').slice(0, 3).toUpperCase()) + '</span></div>' +
      '<div><h2>' + esc(it.title) + '</h2><div class="ap-det-meta">' + meta + '</div></div></div>' +
      '<div class="ap-det-body">' + paras(it.teaser) + '</div>' +
      (anyAnswer().readerLink ? '<div class="ap-det-foot"><span></span><a class="ap-go" href="' + esc(anyAnswer().readerLink) + '" target="_blank" rel="noopener">' + esc(WORDS.eventGo) + '</a></div>' : '') +
      '</article>';
  }
  function listingCard(it, W) {
    var specs = [it.beds ? esc(it.beds) + ' ' + WORDS.specs.beds : '', it.baths ? esc(it.baths) + ' ' + WORDS.specs.baths : '', it.sqft ? esc(it.sqft) + ' ' + WORDS.specs.sqft : ''].filter(Boolean).join(' · ');
    return '<article class="ap-det">' +
      (it.photoLead || it.photo ? '<div class="ap-det-ph"><img src="' + esc(it.photoLead || it.photo) + '" alt="">' + (it.flag ? '<span class="ap-ptag">' + esc(String(it.flag).toUpperCase()) + '</span>' : '') + '</div>' : '') +
      (it.price ? '<div class="ap-price">' + esc(it.price) + '</div>' : '') +
      '<div class="ap-addr">' + esc(it.address) + '</div>' +
      (specs ? '<div class="ap-specs">' + specs + '</div>' : '') +
      '<div class="ap-det-body">' + paras(it.description) + '</div>' +
      '<div class="ap-det-foot"><span>' + (it.agent ? '<b>' + esc(it.agent) + '</b>' : '') + (it.agent && it.brokerage ? '<br>' : '') + esc(it.brokerage || '') + '</span>' +
      (anyAnswer().readerLink ? '<a class="ap-go" href="' + esc(anyAnswer().readerLink) + '" target="_blank" rel="noopener">' + esc(WORDS.listingGo) + '</a>' : '') + '</div>' +
      '</article>';
  }

  // ── the cuts on the right ──
  function cutKey(sf) {
    var c = S.cut[sf] || {};
    return (c.as || 'lead') + '|' + (c.designId || '');
  }
  function askFor(sf) {
    var c = S.cut[sf] || {}, key = cutKey(sf);
    if (S.answers[key] || S.asks[key]) return;
    var body, route;
    if (S.type === 'article') { route = 'article-preview'; body = { titleAdminId: taId(), articleId: S.id, designId: c.designId || '', fields: {} }; }
    else { route = 'list-preview'; body = { titleAdminId: taId(), kind: S.type === 'event' ? 'event' : 're', itemId: S.id, as: c.as || 'lead', designId: c.designId || '' }; }
    if (!NLP()) { S.answers[key] = { err: 'The preview engine (ix-nl-preview v1.0.1) is not on this page.' }; return; }
    var seq = S.seq;
    S.asks[key] = NLP().ask(route, body).then(function (x) {
      if (seq !== S.seq) return;
      delete S.asks[key];
      var a = x.ok ? x.json : { err: x.error };
      S.answers[key] = a;
      if (x.ok && !c.designId && a.designId) {   // the Worker's choice is the design this key stands for
        S.answers[(c.as || 'lead') + '|' + a.designId] = a;
        ['email', 'web'].forEach(function (k) { var cc = S.cut[k]; if (!cc.designId && (cc.as || 'lead') === (c.as || 'lead')) cc.designId = a.designId; });
      }
      if (S.type !== 'article' && S.type !== 'ad') drawMain();
      ['email', 'web'].forEach(drawCut);
    });
  }
  function anyAnswer() { var k = Object.keys(S.answers); for (var i = 0; i < k.length; i++) if (S.answers[k[i]] && !S.answers[k[i]].err) return S.answers[k[i]]; return null; }
  // A switch. The design the plan uses carries a gold dot (its name and "in plan" are in the box's heading too).
  function segBtn(attr, val, on, label, tag) {
    return '<button type="button" class="' + (on ? 'is-on' : '') + '" ' + attr + '="' + esc(val) + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(label + (tag ? ' \u00b7 ' + tag : '')) + '">' +
      (tag ? '<i class="ap-dot" aria-hidden="true"></i>' : '') + '<span>' + esc(label) + '</span></button>';
  }
  function drawCut(sf) {
    var sec = S.overlay && S.overlay.querySelector('[data-ap-cut="' + sf + '"]'); if (!sec) return;
    var c = S.cut[sf] || (S.cut[sf] = {});
    var a = S.answers[cutKey(sf)];
    if (!a) { askFor(sf); a = S.answers[cutKey(sf)]; }
    var ref = a && !a.err ? a : anyAnswer();
    // heading: the plan that holds it, or "Not in a newsletter yet"
    var where = sec.querySelector('[data-ap-where]');
    if (ref) where.innerHTML = ref.issueDesign ? esc(ref.issueDesign.issue || '') + '<i class="ap-tag">' + esc(WORDS.inPlan) + '</i>' : esc(WORDS.notInPlan);
    // switches
    var segs = sec.querySelector('[data-ap-segs]'), h = '';
    if (S.type !== 'article') {
      h += '<div class="ap-seg ap-seg--sm">' + segBtn('data-ap-as', 'lead', (c.as || 'lead') === 'lead', WORDS.lead, '') + segBtn('data-ap-as', 'row', c.as === 'row', WORDS.row, '') + '</div>';
    }
    var ds = (ref && ref.designs) || [];
    if (S.type === 'article' ? ds.length : ds.length > 1) {
      h += '<div class="ap-seg ap-seg--sm">' + ds.map(function (d) {
        var on = (c.designId || (ref && ref.designId)) === d.id;
        return segBtn('data-ap-design', d.id, on, d.name, ref.issueDesign && ref.issueDesign.designId === d.id ? WORDS.inPlan + ' \u00b7 ' + (ref.issueDesign.issue || '') : '');
      }).join('') + '</div>';
    }
    if (segs.innerHTML !== h) segs.innerHTML = h;
    // the tile
    var host = sec.querySelector('[data-ap-tile]');
    var msg = !a ? WORDS.drawing : a.err ? a.err : a.note && !(a[sf] && a[sf].html) ? a.note
      : !a[sf] ? 'Nothing came back for the ' + sf + ' tile.' : a[sf].error ? 'The ' + sf + ' tile could not be drawn: ' + a[sf].error : '';
    if (msg) { host.innerHTML = '<p class="ap-msg' + (a && (a.err || (a[sf] && a[sf].error)) ? ' is-bad' : '') + '">' + esc(msg) + '</p>'; return; }
    var old = host.querySelector(':scope > .ap-msg'); if (old) old.remove();
    var W = NLP().widths[sf][S.dev] || NLP().widths[sf].desktop;
    NLP().tile(host, a[sf].html, { width: W, fit: Math.max(200, host.clientWidth), title: sf === 'email' ? 'Email tile' : 'Web issue tile',
      onDraw: function (i) {
        var m = host.querySelector(':scope > .ap-miss');
        if (i.missing) { if (!m) { m = document.createElement('p'); m.className = 'ap-msg is-bad ap-miss'; m.textContent = 'The tile’s block markers were not found, so the tile cannot be shown.'; host.appendChild(m); } }
        else if (m) m.remove();
      } });
  }

  // ── the ad ──
  function drawAd() {
    var st = S.overlay.querySelector('[data-ap-stage]'); if (!st) return;
    var shape = adShape(), link = fieldText('redirect-link');
    var line = function (size) {
      return '<div class="ap-adline">' + (size ? esc(size) + ' · ' : '') + (link ? esc(WORDS.clicksGo) + ' <a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(link.replace(/^https?:\/\//, '')) + ' ↗</a>' : esc(WORDS.noClick)) + '</div>';
    };
    if (shape === 'text') {
      st.innerHTML = '<div class="ap-tile ap-tile--ad" data-ap-adtile><p class="ap-msg">' + esc(WORDS.drawing) + '</p></div>' + line('');
      if (!NLP()) { st.querySelector('[data-ap-adtile]').innerHTML = '<p class="ap-msg is-bad">The preview engine (ix-nl-preview v1.0.1) is not on this page.</p>'; return; }
      var seq = S.seq;
      NLP().ask('list-preview', { titleAdminId: taId(), kind: 'txa', itemId: S.id, as: 'lead' }).then(function (x) {
        if (seq !== S.seq) return;
        var host = S.overlay && S.overlay.querySelector('[data-ap-adtile]'); if (!host) return;
        var a = x.ok ? x.json : null;
        var msg = !x.ok ? x.error : !(a.web && a.web.html) ? (a.note || (a.web && a.web.error) || 'The Find drew nothing for this text ad.') : '';
        if (msg) { host.innerHTML = '<p class="ap-msg is-bad">' + esc(msg) + '</p>'; return; }
        host.innerHTML = '';
        NLP().tile(host, a.web.html, { width: NLP().widths.web.desktop, fit: Math.min(760, host.parentNode.clientWidth - 64), title: 'The text ad in The Find' });
      });
      return;
    }
    var src = fieldText('img-main');
    if (!src) { st.innerHTML = '<p class="ap-msg is-bad">' + esc(WORDS.noPicture) + '</p>' + line(''); return; }
    var d = shape ? shapeDims(shape) : null;
    var note = !shape ? WORDS.noShape : !d ? WORDS.noDims(fieldText('add-type')) : '';
    var max = Math.max(300, st.clientWidth - 64);
    var w = d ? d.w : 0, h = d ? d.h : 0, s = d ? Math.min(1, max / d.w) : 1;
    st.innerHTML = (note ? '<p class="ap-msg">' + esc(note) + '</p>' : '') +
      '<div class="ap-adbox"' + (d ? ' style="width:' + Math.round(w * s) + 'px;height:' + Math.round(h * s) + 'px"' : '') + '>' +
      '<img src="' + esc(src) + '" alt="' + esc((S.rec.asset || {}).name || '') + '"' + (d ? ' style="width:' + Math.round(w * s) + 'px;height:' + Math.round(h * s) + 'px"' : ' style="max-width:' + max + 'px"') + '></div>' +
      line(d ? w + ' × ' + h + ' px' + (s < 0.999 ? ' (shown at ' + Math.round(s * 100) + '%)' : '') : '');
  }

  // ── Type sizes ──
  function drawTs() {
    var box = S.overlay && S.overlay.querySelector('[data-ap-ts]'); if (!box) return;
    var head = '<div class="ap-rh"><h3>' + esc(WORDS.tsHead) + '</h3><span class="ap-where">' + esc(WORDS.tsWhere) + '</span></div>';
    if (statusOf() !== 'published' || !pageUrl()) { box.innerHTML = head + '<div class="ap-cut"><p class="ap-msg">' + esc(WORDS.noPage) + '</p></div>'; return; }
    if (!S.tsData) {
      box.innerHTML = head + '<div class="ap-cut"><p class="ap-msg">' + esc(WORDS.tsReading) + '</p></div>';
      if (!S.tsBusy) readTypeSizes();
      return;
    }
    var cols = DEVICES.map(function (d) { return d[0]; });
    var rows = KINDS.map(function (k) {
      var vals = cols.map(function (c) { return (S.tsData[c] || {})[k[0]] || null; });
      var have = vals.filter(Boolean);
      var font = have.length ? have[0].font : WORDS.tsNone;
      var sizes = vals.map(function (v) { return v ? v.size : null; });
      var jump = have.length > 1 && sizes.filter(function (x) { return x != null; }).some(function (x, i, a) { return x !== a[0]; });
      return '<tr data-ap-kind="' + k[0] + '"' + (S.tsHover === k[0] ? ' class="is-hl"' : '') + '><td><b>' + esc(k[1]) + '</b></td><td class="f" title="' + esc(font) + '">' + esc(font) + '</td>' +
        cols.map(function (c, i) { return '<td class="n' + (jump && sizes[i] != null ? ' is-jump' : '') + (c === S.dev ? ' is-cur' : '') + '">' + (sizes[i] == null ? '—' : sizes[i]) + '</td>'; }).join('') + '</tr>';
    }).join('');
    box.innerHTML = head + '<div class="ap-cut"><table class="ap-tst"><thead><tr><th>' + esc(WORDS.tsText) + '</th><th>' + esc(WORDS.tsFont) + '</th>' +
      DEVICES.map(function (d) { return '<th class="' + (d[0] === S.dev ? 'is-cur' : '') + '">' + d[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="ap-tsn"><span class="ap-dk" aria-hidden="true"></span> ' + esc(WORDS.tsNote) + '</p></div>';
  }
  function readTypeSizes() {
    S.tsBusy = true;
    var url = pageUrl(), seq = S.seq, out = {}, left = DEVICES.length;
    var park = document.createElement('div');
    park.setAttribute('aria-hidden', 'true');
    park.style.cssText = 'position:fixed;left:-20000px;top:0;width:1px;height:1px;overflow:hidden;visibility:hidden';
    document.body.appendChild(park);
    function done() {
      if (--left > 0) return;
      park.remove();
      if (seq !== S.seq) return;
      S.tsBusy = false; S.tsData = out; drawTs();
    }
    DEVICES.forEach(function (d) {
      var fr = document.createElement('iframe');
      fr.name = 'ix-preview'; fr.setAttribute('tabindex', '-1');
      fr.style.cssText = 'width:' + d[1] + 'px;height:900px;border:0';
      var tries = 0, finished = false;
      function read() {
        if (finished) return;
        var doc = null; try { doc = fr.contentDocument; } catch (e) {}
        if (!doc || !doc.querySelector('.ixr-art')) { if (++tries < 80) { setTimeout(read, 250); return; } finished = true; done(); return; }
        var ready = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
        ready.then(function () {
          if (finished) return; finished = true;
          var w = fr.contentWindow, row = {};
          KINDS.forEach(function (k) {
            var el = firstWithText(doc, k[2]); if (!el) return;
            var cs = w.getComputedStyle(el);
            var fam = String(cs.fontFamily || '').split(',')[0].replace(/["']/g, '').trim();
            var wt = parseInt(cs.fontWeight, 10) || 400;
            row[k[0]] = { size: Math.round(parseFloat(cs.fontSize) || 0), font: fam + (wt >= 600 ? ' · bold' : '') + (cs.fontStyle === 'italic' ? ' · italic' : '') };
          });
          out[d[0]] = row; done();
        });
      }
      park.appendChild(fr);
      if (!NLP() || !NLP().page) { finished = true; done(); return; }
      NLP().page(fr, url).then(function (r) { if (r.ok) setTimeout(read, 300); else { finished = true; done(); } });   // v0.9.1
    });
  }
  function firstWithText(doc, sel) {
    var list = doc.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) if (String(list[i].textContent || '').trim()) return list[i];
    return null;
  }
  function hoverKind(kind) {
    S.tsHover = kind || '';
    var fr = S.page.frame, doc = null;
    try { doc = fr && fr.contentDocument; } catch (e) {}
    if (doc) {
      var st = doc.getElementById('ap-ts-hl');
      if (!st) { st = doc.createElement('style'); st.id = 'ap-ts-hl'; (doc.head || doc.documentElement).appendChild(st); }
      var k = KINDS.filter(function (x) { return x[0] === kind; })[0];
      st.textContent = k ? k[2].split(',').map(function (s) { return s.trim() + ':not(:empty)'; }).join(',') + '{outline:3px solid #3550C8 !important;outline-offset:3px !important;border-radius:2px}' : '';
    }
    Array.prototype.forEach.call(S.overlay.querySelectorAll('tr[data-ap-kind]'), function (tr) { tr.classList.toggle('is-hl', tr.getAttribute('data-ap-kind') === kind); });
  }

  // ── All fields ──
  function drawerHtml() {
    return '<div class="ap-shade' + (S.drawer ? ' is-on' : '') + '" data-ap="fields-close"></div>' +
      '<aside class="ap-drawer' + (S.drawer ? ' is-on' : '') + '" aria-hidden="' + (S.drawer ? 'false' : 'true') + '" aria-label="' + esc(WORDS.allFields) + '">' +
      '<div class="ap-dh"><h3>' + esc(WORDS.allFields) + '</h3><span class="ap-dim">' + esc(fieldCount()) + '</span><button type="button" class="ap-b ap-b--line" data-ap="fields-close">' + esc(WORDS.close) + '</button></div>' +
      fieldsHtml() + '</aside>';
  }
  function fieldCount() {
    var f = (S.rec && S.rec.fields) || [];
    var n = f.length, e = f.filter(function (x) { return x.empty; }).length;
    return COLL_NAMES[S.type] + ' · ' + n + ' fields · ' + e + ' empty';
  }
  function fieldsHtml() {
    var f = (S.rec && S.rec.fields);
    if (!f) return '<div class="ap-dsec"><p class="ap-msg is-bad">' + esc(WORDS.fieldsFailed + ((S.rec && S.rec.fieldsError) || 'no fields came back.')) + '</p></div>';
    var used = {}, out = '';
    (GROUPS[S.type] || []).forEach(function (g) {
      var rows = g[1].map(function (slug) { var r = fieldRow(slug); if (r) used[slug] = true; return r; }).filter(Boolean);
      if (rows.length) out += groupHtml(g[0], rows);
    });
    var rest = f.filter(function (r) { return !used[r.slug] && r.slug !== 'slug'; });
    if (rest.length) out += groupHtml(WORDS.moreFields, rest);
    var media = (S.rec.media || []).map(function (m) { var mf = m.fieldData || {}; return { src: mf['image-url'] || mf.url || '', name: mf.name || '', id: m.id }; }).filter(function (m) { return m.src; });
    if (media.length) out += '<section class="ap-dsec"><h4>' + esc(WORDS.pictures) + ' <span>MEDIA</span></h4><div class="ap-thumbs">' +
      media.map(function (m) { return '<figure class="ap-th"><img src="' + esc(thumb(m.src)) + '" alt="" loading="lazy"><figcaption><b>' + esc(m.name) + '</b><span>' + esc(m.id) + '</span></figcaption></figure>'; }).join('') + '</div></section>';
    var it = S.rec.item || {}, R = WORDS.recordRows;
    out += '<section class="ap-dsec"><h4>' + esc(WORDS.record) + '</h4>' + [
      [R.id, it.id], [R.slug, (S.rec.asset || {}).slug], [R.created, when(it.createdOn)], [R.published, it.lastPublished ? when(it.lastPublished) : WORDS.never],
      [R.edited, when(it.lastUpdated)], [R.draft, it.isDraft ? WORDS.yes : WORDS.no], [R.archived, it.isArchived ? WORDS.yes : WORDS.no]
    ].map(function (r) { return rowHtml(r[0], r[1], !r[1]); }).join('') + '</section>';
    return out;
  }
  function groupHtml(title, rows) {
    return '<section class="ap-dsec"><h4>' + esc(title) + '</h4>' + rows.map(function (r) {
      if (r.images && r.images.length) {
        return '<div class="ap-fr"><b>' + esc(r.name) + '</b><span class="ap-thumbs ap-thumbs--in">' + r.images.map(function (u) { return '<img src="' + esc(thumb(u)) + '" alt="" loading="lazy">'; }).join('') + '</span></div>';
      }
      return rowHtml(r.name, r.text, r.empty);
    }).join('') + '</section>';
  }
  function rowHtml(k, v, empty) {
    return '<div class="ap-fr"><b>' + esc(k) + '</b><span class="' + (empty ? 'is-empty' : '') + '">' + esc(empty ? WORDS.empty : v) + '</span></div>';
  }
  function thumb(u) {
    u = String(u || '');
    var m = u.match(/^(https:\/\/[^\/]*ucarecd\.net\/[0-9a-f-]{36}\/)/i);
    if (m && S.type === 'article' && window.IxUc && IxUc.faces) return IxUc.faces(u, 384, 256);   // v0.9.2
    return m ? m[1] + '-/preview/320x320/-/format/auto/-/quality/lighter/' : u;
  }
  function when(v) {
    if (!v) return '';
    var d = new Date(v); if (isNaN(d.getTime())) return String(v);
    try { return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return d.toISOString(); }
  }
  function setDrawer(on) {
    S.drawer = !!on;
    if (!S.overlay) return;
    var sh = S.overlay.querySelector('.ap-shade'), dr = S.overlay.querySelector('.ap-drawer'), b = S.overlay.querySelector('[data-ap="fields"]');
    if (sh) sh.classList.toggle('is-on', S.drawer);
    if (dr) { dr.classList.toggle('is-on', S.drawer); dr.setAttribute('aria-hidden', S.drawer ? 'false' : 'true'); }
    if (b) { b.classList.toggle('is-on', S.drawer); b.setAttribute('aria-expanded', S.drawer ? 'true' : 'false'); }
  }

  // ── events ──
  function onClick(e) {
    var t = e.target; if (!t || !t.closest) return;
    var a = t.closest('[data-ap]');
    if (a) {
      var w = a.getAttribute('data-ap');
      if (w === 'close') { publicClose(); return; }
      if (w === 'edit') { launchEdit(); return; }
      if (w === 'fields') { setDrawer(!S.drawer); return; }
      if (w === 'fields-close') { setDrawer(false); return; }
      if (w === 'ts') {
        S.ts = !S.ts;
        a.classList.toggle('is-on', S.ts); a.setAttribute('aria-pressed', String(S.ts));
        var tsb = S.overlay.querySelector('[data-ap-ts]'), cuts = S.overlay.querySelector('.ap-cuts');
        if (tsb) tsb.hidden = !S.ts; if (cuts) cuts.hidden = S.ts;
        if (S.ts) drawTs(); else { hoverKind(''); ['email', 'web'].forEach(drawCut); }
        return;
      }
    }
    var dv = t.closest('[data-ap-dev]');
    if (dv) {
      S.dev = dv.getAttribute('data-ap-dev');
      Array.prototype.forEach.call(S.overlay.querySelectorAll('[data-ap-dev]'), function (b) { var on = b === dv; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      if (S.type === 'article') fitPage(); else drawMain();
      ['email', 'web'].forEach(drawCut);
      if (S.ts) drawTs();
      return;
    }
    var as = t.closest('[data-ap-as]');
    if (as) { var sfa = as.closest('[data-ap-cut]').getAttribute('data-ap-cut'); S.cut[sfa].as = as.getAttribute('data-ap-as'); drawCut(sfa); return; }
    var ds = t.closest('[data-ap-design]');
    if (ds) { var sfd = ds.closest('[data-ap-cut]').getAttribute('data-ap-cut'); S.cut[sfd].designId = ds.getAttribute('data-ap-design'); drawCut(sfd); return; }
  }
  function onOver(e) {
    if (!S.ts) return;
    var tr = e.target && e.target.closest && e.target.closest('tr[data-ap-kind]');
    var k = tr ? tr.getAttribute('data-ap-kind') : '';
    if (k !== S.tsHover) hoverKind(k);
  }
  var resizeT = null;
  function onResize() {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      if (!S.open || S.loading || S.err) return;
      if (S.type === 'ad') { drawAd(); return; }
      if (S.type === 'article') fitPage(); else drawMain();
      ['email', 'web'].forEach(drawCut);
    }, 120);
  }

  // Edit: the right editor for each type (ruling 10). An ad goes through Ad Maker (v0.8.16).
  var _lastEdit = null;
  function launchEdit() {
    var id = S.id, type = S.type;
    if (type === 'ad' && window.TaAdMaker && typeof window.TaAdMaker.openAd === 'function') { publicClose(); window.TaAdMaker.openAd(id); return; }
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') { warn('Edit: window.InbxASF is not on this page'); return; }
    _lastEdit = { assetType: type, assetId: id };
    publicClose();
    window.InbxASF.open({ mode: 'edit', assetType: type, articleId: id, assetId: id });
  }

  // ── mount ──
  function mount() {
    ensureStyles();
    Array.prototype.forEach.call(document.querySelectorAll('.ta-asset-workbench'), function (el) { try { el.remove(); } catch (e) {} });
    S.overlay = document.createElement('div');
    S.overlay.className = 'ta-asset-workbench ap-overlay';
    S.overlay.setAttribute('role', 'dialog');
    S.overlay.setAttribute('aria-modal', 'true');
    S.overlay.innerHTML = '<div class="ap-screen" data-ap-root></div>';
    document.body.appendChild(S.overlay);
    document.body.classList.add('awb-open');
    S.overlay.addEventListener('click', onClick);
    S.overlay.addEventListener('mouseover', onOver);
    window.addEventListener('resize', onResize);
    S.lastEsc = function (e) {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (S.drawer) { setDrawer(false); return; }
      publicClose();
    };
    document.addEventListener('keydown', S.lastEsc);
  }
  function unmount() {
    if (S.lastEsc) document.removeEventListener('keydown', S.lastEsc);
    window.removeEventListener('resize', onResize);
    if (S.overlay && S.overlay.parentNode) S.overlay.parentNode.removeChild(S.overlay);
    document.body.classList.remove('awb-open');
  }

  // ── public API (unchanged: InbxAssetWorkbench.open({ assetType, assetId })) ──
  var TYPE_OF = { article: 'article', articles: 'article', ad: 'ad', ads: 'ad', event: 'event', events: 'event', realestate: 'realestate', 're': 'realestate', 'real-estate': 'realestate' };
  function publicOpen(params) {
    params = params || {};
    var type = TYPE_OF[String(params.assetType || 'article').toLowerCase()] || 'article';
    var id = params.assetId || params.articleId || params.itemId;
    if (!id) { warn('open(): assetId required'); return false; }
    if (S.open) publicClose();
    var seq = S.seq + 1;
    S = freshState();
    S.seq = seq; S.open = true; S.type = type; S.id = id; S.loading = true;
    S.cut = { email: { as: 'lead' }, web: { as: 'lead' } };
    mount();
    render();
    log('open()', type, id);
    readAsset(type, id).then(function (j) {
      if (!S.open || S.seq !== seq) return;
      S.rec = { asset: j.asset, item: j.item, fields: j.fields || null, fieldsError: j.fieldsError || '', media: j.media || [] };
      S.loading = false;
      render();
    }).catch(function (e) {
      if (!S.open || S.seq !== seq) return;
      S.loading = false; S.err = (e && e.message) || String(e);
      render();
    });
    return true;
  }
  function publicClose() {
    if (!S.open) return;
    unmount();
    var seq = S.seq;
    S = freshState();
    S.seq = seq + 1;
  }
  function publicIsOpen() { return !!S.open; }

  // After the form saves the asset Edit opened, come back to it with fresh reads (as since v0.4.1).
  window.addEventListener('inbx:asset-saved', function (e) {
    var d = (e && e.detail) || {}, id = d.itemId;
    if (!id || !_lastEdit || _lastEdit.assetId !== id) return;
    var t = d.assetType || _lastEdit.assetType;
    _lastEdit = null;
    setTimeout(function () { publicOpen({ assetType: t, assetId: id }); }, 400);
  });

  window.InbxAssetWorkbench = {
    open: publicOpen, close: publicClose, isOpen: publicIsOpen, version: VERSION,
    _internal: { state: function () { return S; }, render: render }
  };
  ensureStyles();
  log('loaded · the Asset Preview · reads ' + (workerBase() || 'no Data Worker (TA_CONFIG.planBoard)') + ' · tiles by ix-nl-preview ' + (NLP() ? 'v' + NLP().version : '(not loaded yet)'));
})();
