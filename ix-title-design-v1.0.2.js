// ix-title-design-v1.0.2.js
/* v1.0.2 (30 Dec 2026, File Intake · Photos and Split Stories Build 1): also writes --ix-t-read-main, -highlight,
   -accent and -accent2: the title's colours, dark enough to read as words. For coloured words in a story
   (ix-article-body v1.0.3, ix-rte-colour v1.0.0). IxTitleDesign.readable says which were darkened. */
/* ════════════════════════════════════════════════════════════════════
   ix-title-design · v1.0.1 · Title Branding S3 · 1 Dec 2026

   v1.0.1 · THE BUTTON'S COLOURS (Jeff, 1 Dec 2026). /site design.link.button
     (ix-issue-data v1.0.237+) becomes four variables:
       --ix-t-cta-fill  --ix-t-cta-hover  --ix-t-cta-text  --ix-t-cta-hover-text
     The fill is the publisher's Button colour (PUBLISHERS settings-json
     brand.button), else the article link colour; the words are white or
     black, whichever reads better. With no button on /site (an older
     Worker) the four are cleared and ix-article-body falls back to the
     link colour and white words, as in v1.0.0.

   v1.0.0 · Title Branding S2 · 30 Nov 2026

   One job: put a title's design on the page.
     1. Ask the Data Worker's /site for the title's resolved design
        (each value is the title's TITLES value, else the publisher brand;
        S1, ix-issue-data v1.0.231+).
     2. Write it as CSS variables on <html>.
     3. Load only that title's fonts, from one Google Fonts address built
        from the family names (R10). No fixed font list.

   Used by
     · TITLES-ADMIN Template (manifest ta.json): the Article form's Body
       editor (ta-asf-article) and the pop-out editor (ta-rte).
     · ix-shell on the site pages: the shell already fetches /site, so it
       hands its answer to IxTitleDesign.apply() instead of setting its
       own variables. One code path sets the variables everywhere.
     · The TA Reskin's module sessions (reads only, from here).

   Variables written on <html>
     --ix-t-main  --ix-t-accent  --ix-t-highlight  --ix-t-paper
     --ix-t-text  --ix-t-accent2 --ix-t-footer                (hex)
     --ix-t-font-display --ix-t-font-body --ix-t-font-ui
     --ix-t-font-header                                       (chains, from
                                                               design.chains)
     --ix-t-link --ix-t-link-hover --ix-t-link-line            (article: the
                                                               white tile and
                                                               the editor)
     --ix-t-nl-link --ix-t-nl-link-hover --ix-t-nl-link-line   (newsletter,
                                                               on Paper)
     --ix-t-cta-fill --ix-t-cta-hover --ix-t-cta-text
     --ix-t-cta-hover-text                                     (the Button,
                                                               v1.0.1)
   The line values point at --ix-link-line or --ix-link-line-heavy, which
   ix-article-body / web-blocks define (2px and 3px, HC-P-LNK-2). The
   numbers live in CSS only.

   No platform default (S1 ruling, 29 Nov): a value missing on both the
   title and the publisher is left unset and named in the console.

   API
     IxTitleDesign.version
     IxTitleDesign.load(slug)  → Promise<design|null>  fetch + apply
     IxTitleDesign.apply(design)                         apply a design you
                                                         already have
     IxTitleDesign.design                                last applied
     IxTitleDesign.ready       → Promise<design|null>   the automatic load
   Event: document 'ix:title-design' { detail: design } after each apply.
   <html> gets class ix-td-ready after the first apply.

   Automatic load: TA_CONFIG.titleSlug, else the slug in /title-admin/<slug>.
   Site pages (no TA_CONFIG, no /title-admin/ path) do nothing on their own;
   ix-shell calls apply().
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxTitleDesign && window.IxTitleDesign.version) return;

  var VERSION = '1.0.2';
  var WORKER = 'https://ix-issue-data.jeff-2cd.workers.dev';
  var FONT_LINK_ID = 'ix-title-fonts';
  // Google Fonts faces asked for every family. A face a family lacks is
  // skipped by Google, so one list serves serif and sans alike.
  var FACES = '400,400i,500,600,600i,700,700i';

  var COLOURS = { main: '--ix-t-main', accent: '--ix-t-accent', highlight: '--ix-t-highlight', paper: '--ix-t-paper',
                  text: '--ix-t-text', accent2: '--ix-t-accent2', footer: '--ix-t-footer' };
  var FONTS = { fontDisplay: '--ix-t-font-display', fontBody: '--ix-t-font-body',
                fontUi: '--ix-t-font-ui', fontHeader: '--ix-t-font-header' };

  function warn(m) { try { console.warn('[ix-title-design] ' + m); } catch (e) {} }
  function log(m) { try { console.log('[ix-title-design] ' + m); } catch (e) {} }

  function slugFromPage() {
    var c = window.TA_CONFIG || {};
    if (c.titleSlug) return String(c.titleSlug).trim();
    var m = location.pathname.match(/\/title-admin\/([^\/?#]+)/i);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function setLink(s, prefix, l) {
    if (!l || !l.colour) { warn('no ' + (prefix === '--ix-t-nl-link' ? 'newsletter' : 'article') + ' link colour on /site'); return; }
    s.setProperty(prefix, l.colour);
    if (l.hover) s.setProperty(prefix + '-hover', l.hover);
    s.setProperty(prefix + '-line', l.heavy ? 'var(--ix-link-line-heavy)' : 'var(--ix-link-line)');
  }

  // v1.0.1: the Button. Cleared when /site has none, so a title switched to
  // on the same page never keeps the last title's Button.
  var CTA = { fill: '--ix-t-cta-fill', hover: '--ix-t-cta-hover', text: '--ix-t-cta-text', hoverText: '--ix-t-cta-hover-text' };
  function setButton(s, b) {
    Object.keys(CTA).forEach(function (k) {
      if (b && b[k]) s.setProperty(CTA[k], b[k]); else s.removeProperty(CTA[k]);
    });
  }

  // v1.0.2: the colours writers may put on words in a story (ix-rte-colour, ix-article-body v1.0.3). Each is the
  // title's own colour, darkened only as far as it must be to read at 4.5 to 1 (WCAG AA) on white and on the title's
  // light paper. HC-P-FIP-14.
  var READ = ['main', 'highlight', 'accent', 'accent2'], READ_MIN = 4.5;
  function rgb(h) {
    var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(h || '').trim()); if (!m) return null;
    var x = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    return [0, 2, 4].map(function (i) { return parseInt(x.substr(i, 2), 16); });
  }
  function lum(c) {
    var v = c.map(function (n) { n /= 255; return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function setReadable(s, d) {
    var paper = rgb(d.paper), ground = paper && lum(paper) > 0.7 ? lum(paper) : 1;
    api.readable = {};
    READ.forEach(function (k) {
      var c = rgb(d[k]), name = '--ix-t-read-' + k;
      if (!c) { if (d[k]) s.setProperty(name, d[k]); else s.removeProperty(name); return; }
      for (var f = 100, x = c; f > 0; f--) {
        x = c.map(function (n) { return Math.round(n * f / 100); });
        if ((ground + 0.05) / (lum(x) + 0.05) >= READ_MIN) break;
      }
      var hex = '#' + x.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
      s.setProperty(name, hex);
      api.readable[k] = { hex: hex, deepened: f < 100 };
    });
  }

  function loadFonts(d) {
    var fams = [d.fontDisplay, d.fontBody, d.fontUi, d.fontHeader]
      .map(function (f) { return String(f || '').trim(); })
      .filter(function (f, i, a) { return f && a.indexOf(f) === i; });
    if (!fams.length) return;
    var href = 'https://fonts.googleapis.com/css?family=' +
      fams.map(function (f) { return f.replace(/ /g, '+') + ':' + FACES; }).join('|') + '&display=swap';
    var l = document.getElementById(FONT_LINK_ID);
    if (l && l.getAttribute('href') === href) return;
    if (!l) { l = document.createElement('link'); l.id = FONT_LINK_ID; l.rel = 'stylesheet'; document.head.appendChild(l); }
    l.setAttribute('href', href);
  }

  function apply(d) {
    if (!d || typeof d !== 'object') return null;
    var s = document.documentElement.style, missing = [];
    Object.keys(COLOURS).forEach(function (k) { if (d[k]) s.setProperty(COLOURS[k], d[k]); else missing.push(k); });
    var ch = d.chains || {};
    Object.keys(FONTS).forEach(function (k) {
      var v = ch[k] || (d[k] ? "'" + d[k] + "'" : '');
      if (v) s.setProperty(FONTS[k], v); else missing.push(k);
    });
    var lk = d.link || {};
    setLink(s, '--ix-t-link', lk.article);
    setLink(s, '--ix-t-nl-link', lk.newsletter);
    setButton(s, lk.button);
    setReadable(s, d);   // v1.0.2
    loadFonts(d);
    if (missing.length) warn('missing on both the title and the publisher: ' + missing.join(', '));
    api.design = d;
    document.documentElement.classList.add('ix-td-ready');
    try { document.dispatchEvent(new CustomEvent('ix:title-design', { detail: d })); } catch (e) {}
    return d;
  }

  function load(slug) {
    slug = String(slug || '').trim();
    if (!slug) return Promise.resolve(null);
    return fetch(WORKER + '/site?title=' + encodeURIComponent(slug), { credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.design) { warn('/site gave no design for "' + slug + '"'); return null; }
        log('v' + VERSION + ' · ' + ((j.title && j.title.name) || slug) + ' · body ' + (j.design.fontBody || '?') +
            ' · link ' + ((j.design.link && j.design.link.article && j.design.link.article.colour) || '?') +
            ' · button ' + ((j.design.link && j.design.link.button && j.design.link.button.fill) || 'link colour'));
        return apply(j.design);
      })
      .catch(function (e) { warn('/site did not load for "' + slug + '": ' + e.message); return null; });
  }

  var api = { version: VERSION, load: load, apply: apply, design: null, readable: {}, ready: null };
  window.IxTitleDesign = api;

  var auto = slugFromPage();
  api.ready = auto ? load(auto) : Promise.resolve(null);
  log('v' + VERSION + ' loaded' + (auto ? ' · title ' + auto : ' · waiting for apply()'));
})();
