// extract-client-v1.7.4.js
/* ============================================================
   extract-client-worker.js  (v1.7.4)
   v1.7.1 (6 Dec 2026, Ad Maker Build S11d) — A HEADSHOT IS ONE PERSON ALONE. Ruled (Jeff, 6 Dec): only a picture of one person
   alone, facing the camera, is a headshot. /site-pictures: kind "person" only for that; a named person working with someone
   (a patient, a client, the team) is kind work (or team), the label names them ("Emma Durazzo with a patient"), and person
   still carries the name and job the page gives. /sent-pictures: kind "person" only for one person alone facing the camera.
   Nothing else changed.
   v1.7.0 (5 Dec 2026, Ad Maker Build S11d · Send us your pictures) — POST /sent-pictures · the page guesses first.
   Ruled (Jeff, 5 Dec): each file a customer sends arrives with Our logo, A person or A picture already picked and a
   suggested description; a name and job title only when the file itself shows them, never guessed. ix-sales sends the
   small copy the page made of each picture: { business, files: [{ i, name, type, b64 }] } → { ok, pictures: [{ i, kind:
   logo | person | picture, label, person: { name, job } | null }], model }. One model call per batch (env.SITE_MODEL,
   else BRAND_MODEL). Nothing is saved. HARDCODING (provisional): HC-W-AMS11D-2 SENT_MAX_FILES 12, SENT_MAX_B64 2.8 MB,
   SENT_MAX_TOKENS 1500. Nothing else changed.
   v1.6.1 (5 Dec 2026, Ad Maker Build S11c, Test 3) — THE BRAND COLOUR READER NO LONGER FAILS ON A FOUND ANSWER. Carbon Health &
   Wellness: the model found #31BAAA and #215D8F but the reply did not parse ("bad JSON in reply (end_turn)": a quote inside
   the evidence, or words after the JSON). The reply is now read in three tries: as written; the first complete {…} (quotes
   and escapes respected); and, failing both, the found, main, accent and evidence values picked out one by one. An error
   now shows up to 200 characters of the reply, not 80. Nothing else changed.
   v1.6.0 (5 Dec 2026, Ad Maker Build S11b) — POST /site-pictures · the customer website's pictures.
   { url } → { ok, url, pages: [{ url, title }], pictures: [{ src, page, alt, kind, label, person, bytes, type }],
   seen, dropped, model }. Reads the home page and the same-site pages whose link or path says About, Team, Staff,
   People, Meet, Who we are, Gallery, Photos, Portfolio, Our work or Projects (Jeff, S11b: galleries in, blogs out;
   blog, news, post, article, category, tag, press and dated paths are never read). Every <img> on those pages is a
   candidate, with its alt and the words around it. Tiny, vector, animated, icon, logo and tracking pictures are left
   out, and each candidate is fetched once to check it is a real picture of a useful size. One model call looks at
   the pictures with their page words and keeps at most SP_MAX_KEEP (24, Jeff) worth offering for ads: each gets a
   kind (person, team, place, work, product, other), a short label, and, for a person, the name and job title ONLY
   when the page's own words say them (never guessed from a face). Nothing is saved: ix-sales stores the finds as
   "to check". env.SITE_MODEL overrides the model (default BRAND_MODEL). /health says 1.6.0.
   HARDCODING (provisional): HC-W-AMS11B-2 SP_PAGE_WORDS / SP_SKIP_PATH (which pages are read), SP_MAX_PAGES 6;
   HC-W-AMS11B-3 SP_MIN_BYTES 12000, SP_MIN_SIDE 160, SP_MAX_BYTES 5000000, SP_MAX_MODEL 30, SP_MAX_KEEP 24.
   Nothing else changed.
   v1.5.3 (30 Nov 2026) — claude-sonnet-4-5 was retired by Anthropic on 30 Nov 2026 ("model: claude-sonnet-4-5 was not found");
   every call to it now fails with HTTP 404. The default model is now claude-sonnet-5-5 (checked through the page's
   Anthropic proxy the same day: it answers). The brand read on Add client uses it (env.BRAND_MODEL still overrides). Nothing else changed.
   INBXIFY — Cloudflare Worker: POST /extract-client

   Purpose: the Add Client modal posts { url, categories }. This worker
   fetches the client's website server-side (no browser CORS limit),
   pulls the highest-fidelity signal it can (JSON-LD schema.org/
   Organization or LocalBusiness → OpenGraph meta → footer → cleaned
   body text), hands it to Claude for structured extraction, and
   returns client fields the modal drops straight into the form as
   dirty (gold) candidates for operator approval. Nothing auto-commits.

   Mirrors extract-event-worker.js exactly: same SSRF guard, same
   signal pipeline, same Claude call shape, same image collector.
   Only the field schema + system prompt differ.

   ── v1.1 changes ──
   1. FOOTER-SAFE TEXT: address/phone/social links usually live in the
      page footer, which was getting clipped by the old top-down
      text.slice(0, 6000) on any page of meaningful length. The footer
      is now extracted separately and always included, uncapped by the
      main body slice.
   2. SOCIAL LINK REGEX FALLBACK: every <a href> on the page is scanned
      directly for known social domains. If Claude's extraction misses
      a link that's plainly in the HTML, this backfills it — no longer
      solely dependent on the model finding it in truncated text.
   3. CATEGORY GUESS, CONSTRAINED TO A CLOSED LIST: caller now sends
      { categories: [...major category names...] } (the modal already
      has REF_DATA.majors loaded client-side — no new fetch needed).
      Claude must return one of those exact strings, or "", for
      majorCategory. This replaces free-text category guessing (which
      can't map cleanly to a Webflow reference ID) with an exact-match
      string the client can look up directly against REF_DATA.majors.

   ── v1.5.2 (29 Nov 2026, Title Branding S1, Jeff "yes") · one font-name check for every onboarding source ──
   Test 5 on theconnectionsnj.com found the site's self-hosted fonts by their file names
   ("LibreBaskerville-Italic", "PlayfairDisplay-Regular", "ButtercupSample") and checked them as written.
   1 · NEW ROUTE  POST /font-names { names: [..] } → { ok, fonts: [{ asked, family, faces, demo, status, label,
       entry?, closest?, closestWhy?, tests? }], catalog }. Any source's font names (the website read, a print
       PDF's embedded fonts, a page picture's match, the onboarding interview) go through it. A name is turned
       into its family and face first: PDF subset prefixes (ABCDEF+), file endings, CamelCase
       (LibreBaskerville -> Libre Baskerville, IBMPlexSans -> IBM Plex Sans), trailing face words (Regular, Bold,
       Italic, Light ...), file noise (PSMT, Std ...) and demo words (Sample, Demo, Trial: marked demo) are
       handled. Faces of one family are merged. Status as /publisher-brand; paid and failing fonts get the closest
       catalogue font (one model call).
   2 · /publisher-brand checks its three fonts through the same check (fontNamesCheck), so it answers families,
       not file names, and seen[] lists families.
   3 · FOOTER. A footer colour is taken only from a rule whose selector ENDS on the footer itself (footer,
       .site-footer, #footer); ".footer-right .cc_Go input.btn" (a button inside the footer) no longer counts.
   /logo, /brand-colours, /page-text and the Add Client read are unchanged.
   HARDCODING (provisional): HC-P-TB1-8 PB_FACE_WORDS / PB_DROP_WORDS / PB_DEMO_WORDS (how a font name is read).

   ── v1.5.1 (29 Nov 2026, Title Branding S1, Test 5 on theconnectionsnj.com) · /publisher-brand reads the theme ──
   Found on a WordPress site: the page loads 19 stylesheets and the site's own theme sheet is the 10th, so
   reading the first four in page order read only plugins, and every font came back empty. And WordPress prints
   its stock colour palette (--wp--preset--color--vivid-red, …) on every site, which the model took for brand.
   1 · Stylesheets are ranked before reading: the site's theme (/wp-content/themes/) first, then the site's
       other own sheets; plugin, wp-includes, framework (Bootstrap, animate, owl carousel, Font Awesome,
       dashicons) and CDN sheets are not read. Up to PB_CSS_MAX_FILES (8). One level of same-site @import in
       those sheets is followed.
   2 · Google Fonts families named in an @import inside the CSS count, as a <link> in the page does.
   3 · WordPress preset and global-style variables (--wp--preset--*, --wp--style--*, --wp--custom--*) are
       removed before colours are scored, so the WordPress stock palette is never proposed.
   Only /publisher-brand changed. /logo, /brand-colours, /page-text and the Add Client read are unchanged.
   HARDCODING (provisional): HC-P-TB1-7 PB_SHEET_SKIP (which stylesheets are not read) and PB_CSS_MAX_FILES 8.

   ── v1.5.0 (29 Nov 2026, Title Branding S1) · POST /publisher-brand · the publisher website read ──
   For onboarding (R11, R12, R14). { url } → the publisher's proposed brand:
     fonts   { heading, body, nav }: each { family, weight, from, status, label, entry?, closest?, tests? }.
             Read from the site's CSS (custom properties filled in) for headings, body text and the nav/header,
             else its Google Fonts link. No platform list filters them: fonts found on the website win.
             Each is checked against the font catalogue through the Data Worker (ix-issue-data v1.0.231
             /fonts and /fonts-check) and labelled "in catalogue", "free Google font, can add" (with the entry
             "Add to catalogue" would store), or "paid, closest match X" / "Google font that fails the tests,
             closest match X" (X from the catalogue, chosen by the model).
     colours { main, accent, highlight, accent2, paper, text, footer }: each { hex, why }. Main, Accent,
             Highlight and Second Accent are chosen by the model from colours used on the site or in its logo
             (never invented, checked against the candidates); Paper, Text and Footer are read from the CSS.
   One model call (env.BRAND_MODEL, as /brand-colours). Nothing is saved anywhere.
   NEEDS a service binding on this Worker: DATA → ix-issue-data. Without it the fonts answer "not checked".
   Not changed: /logo, /brand-colours (Add Client and Ad Maker), /page-text, the Add Client read, FONT_LIST
   (ads keep their own font list; the catalogue is for title and publisher brand only, Jeff 25 Nov).
   HARDCODING (provisional): HC-P-TB1-5 PB_NAV_SEL / PB_PAPER_SEL / PB_TEXT_SEL / PB_FOOTER_SEL (which CSS
   selectors count as nav, page, text and footer); HC-P-TB1-6 PB_MAX_TOKENS 1200. /health says 1.5.0.

   ── v1.4.5 (28 Nov 2026, Ad Maker Build S6) · POST /page-text ──
   For the Ad Maker text ad tool's "Draft it for me". { url } → { ok, url, title, description, text }:
   the page's title and meta description, then its readable words (footer first, as buildSignalText does),
   at most PAGE_TEXT_MAX characters. Same SSRF guard and fetch as the other routes; no model is called
   (the browser sends the words to the Anthropic proxy with the other sources). A page that cannot be read
   answers ok:false with the reason. HARDCODING: HC-P-AMS6-9 PAGE_TEXT_MAX 9000.

   ── v1.4.4 (8 Nov 2026) · prefill removed, HTTP errors say why ──
   The "{" assistant prefill from v1.4.2 is refused with HTTP 400 by
   current Claude models (prefill is not accepted on 4.6+ / 5.x). It is
   gone; the parse already copes with fences and prose. A non-2xx from
   the API now throws "HTTP <status>: <api error message>" instead of the
   bare status. /health says 1.4.4.

   ── v1.4.3 (8 Nov 2026) · brand colour reply cap raised ──
   BRAND_MAX_TOKENS 400 → 800. The answer is ~100 tokens; 800 leaves
   headroom for a longer evidence line (trimmed to 300 chars on our side,
   so nothing saved grows). /health says 1.4.3.

   ── v1.4.2 (8 Nov 2026) · brand colour parse reports the real reason ──
   askBrandModel sliced the model text between the first "{" and the last
   "}". When the reply had no "{" (prose, empty), or a "{" with no "}"
   (cut short by max_tokens), both indexes were -1, the slice was "", and
   JSON.parse("") threw "Unexpected end of JSON input" — a parser message
   that hid what the model said. Now: the model's stop_reason is read, a
   missing object says "reply cut short" or "no JSON in reply (stop): <first
   80 chars>", and bad JSON says so with the same preview. The
   token cap is now the named constant BRAND_MAX_TOKENS (HC register:
   platform constant beside the brand Worker limits, HC-P-SSB-10).
   /health says 1.4.2.

   ── v1.4.0 changes (SS-Fork B · Creative S7, 7 Nov 2026) ──
   v1.4.1 (7 Nov 2026): /logo rebuilds Uploadcare URLs as /uuid/<ops>/<filename>
      (ops after a filename answered 400). Also falls back to the raw file
      when the preview is refused.
   1. NEW ROUTE  POST /logo  { url }
        → { ok, host, via, w, h, lum, clear, transparent, light, opaquePixels }
      Reads a logo file server-side and answers its tone and
      transparency, so the T-A page never reads logo pixels in the
      browser again (the browser cannot: the CDN alias sends no CORS
      header for canvas read-back). Uploadcare URLs (the project alias
      uyluucdnr2.ucarecd.net and ucarecdn.com alike) are asked for a
      64px PNG preview (-/resize/64x/-/format/png/), so any source
      format works and the decode is tiny. Other hosts: the raw file,
      PNG only, capped at LOGO_MAX_BYTES. A small PNG decoder lives in
      this file (8/16-bit grey, grey+alpha, RGB, RGBA, palette + tRNS,
      non-interlaced). Used by ta-admaker v1.5.0+.
   2. /health says 1.4.1.

   ── v1.3.0 changes (SS-Fork B · Creative S5, 6 Nov 2026) ──
   1. BRAND FONTS. POST /brand-colours now also answers
        fonts: { heading: { family, weight } | null,
                 body:    { family, weight } | null,
                 seen: ['Roboto', …],        families on the site NOT on the list
                 evidence: 'one plain sentence' }
      Read deterministically from the website (no model call): the
      Google Fonts <link> families and their weights, then the CSS rules
      for h1/h2/h3 (heading) and body/p/html (body). A font is kept ONLY
      when it is on the platform font list (FONT_LIST below, the list
      that was HC-ARF-FONTS-01 in ta-adreformat v0.6.0; it moves here
      because the Worker is the one place that decides what is saved).
      A family not on the list, or none found, answers null and names
      the family in `seen`, so the Add Client form can say why.
      Weight: the rule's font-weight, else the heaviest weight the
      Google Fonts link declares for that family (heading) or 400 (body),
      else 700 / 400. Add Client (client-manager v1.4.11) saves the pair
      to CUSTOMERS Brand Font Heading / Brand Font Body as
      "<Family> <weight>", e.g. "Playfair Display 700".
   2. GET /health answers { ok, version, models }, like ix-adreformat.
   Nothing else changes: the colour answer and the website read are as
   v1.2.0.
   HARDCODED (provisional ids, S5 HC delta):
     HC-ARF-FONTS-01  FONT_LIST moves here from ta-adreformat v0.6.0
                      (mirrors the Webflow project fonts; update when
                      the project's fonts change).
     HC-P-SSB5-2      HEAD_SEL / BODY_SEL: which CSS selectors count as
                      heading and body rules. Platform rule.
     HC-P-SSB5-3      default weights 700 (heading) / 400 (body).

   ── v1.2.0 changes (SS-Fork B · Creative S2, 5 Nov 2026) ──
   1. NEW ROUTE  POST /brand-colours  { url, logoUrl?, name? }
      Reads the customer's website and logo and recommends two brand
      colours for the Ad Maker layouts:
        main   = the colour the brand panels are painted in
        accent = the button colour
      Signals, strongest first: logo colours (Claude vision on the
      logo image), CSS custom properties named brand/primary/accent,
      colours on buttons / header / nav, meta theme-color, then the
      most-used non-neutral colours across inline and linked CSS.
      Returns
        { ok:true, found:true,  main:'#346667', accent:'#F0E095', evidence:'…' }
        { ok:true, found:false, evidence:'why not' }
      Claude may only choose colours that appear in the candidate list
      or are plainly visible in the logo; it never invents one.
      found:false whenever the site gives no clear brand colour, so
      Jeff is asked (ruling 5 Nov: he steps in only when none is found).
   2. MODEL FROM CONFIG (HC-P-SSB-4 pattern): env.EXTRACT_MODEL and
      env.BRAND_MODEL override the built-in defaults. No redeploy to
      change model.
   The original route (any other path) is unchanged.

   Deploy:
     • wrangler deploy (module worker)
     • Secret:  wrangler secret put ANTHROPIC_API_KEY
     • Then set CM_CONFIG.extractClientUrl = this worker's URL.

   Response shape:
     { ok:true, source:'json-ld'|'og+text'|'text',
       fields:{ name, tagline, longDescription, services,
                address, address2, cityStZip,
                businessWebsite, businessPhone, businessEmail,
                facebook, instagram, tiktok, youtube, linkedin,
                x, pinterest, houzz, majorCategory },
       images:[...],          // ALL candidate images (logo picker)
       imageUrl:'' }          // back-compat: first/best guess

   Field keys are CAMELCASE wire names. The modal maps them to CMS
   slugs on its side (name→name, longDescription→long-description,
   cityStZip→city-st-zip, businessPhone→business-phone, etc.).
   majorCategory is handled specially client-side (exact-match lookup
   against REF_DATA.majors → id), not run through SCRAPE_FIELD_MAP.
   ============================================================ */

const VERSION = '1.7.4';
const PB_MAX_TOKENS = 1200;   // v1.5.0, HC-P-TB1-6
const PAGE_TEXT_MAX = 9000;   // HC-P-AMS6-9
const MODEL = 'claude-haiku-4-5-20251001';        // default; env.EXTRACT_MODEL overrides (v1.2.0)
const BRAND_MODEL = 'claude-sonnet-5-5';   // v1.5.3: claude-sonnet-4-5 retired 30 Nov 2026          // default; env.BRAND_MODEL overrides (v1.2.0)
const ALLOW_ORIGINS = ['*']; // tighten to your Webflow origin(s) if desired

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '*';
    const allow = ALLOW_ORIGINS.includes('*') ? (origin || '*')
                : (ALLOW_ORIGINS.includes(origin) ? origin : ALLOW_ORIGINS[0]);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(allow) });
    if (request.method === 'GET' && /\/health\/?$/.test(new URL(request.url).pathname)) {   // v1.3.0
      return json({ ok:true, version: VERSION, models: { extract: env.EXTRACT_MODEL || MODEL, brand: env.BRAND_MODEL || BRAND_MODEL } }, 200, allow);
    }
    if (request.method !== 'POST')    return json({ ok:false, error:'POST only' }, 405, allow);

    let body;
    try { body = await request.json(); } catch { return json({ ok:false, error:'Invalid JSON body' }, 400, allow); }

    // v1.7.0 — files a customer sends (Ad Maker S11d)
    if (/\/sent-pictures\/?$/.test(new URL(request.url).pathname)) return sentPictures(body, env, allow);
    // v1.6.0 — the customer website's pictures (Ad Maker S11b)
    if (/\/site-pictures\/?$/.test(new URL(request.url).pathname)) return sitePictures(body, env, allow);
    // v1.5.2 — one font-name check for every onboarding source
    if (/\/font-names\/?$/.test(new URL(request.url).pathname)) return fontNamesRoute(body, env, allow);
    // v1.5.0 — the publisher website read (Title Branding S1)
    if (/\/publisher-brand\/?$/.test(new URL(request.url).pathname)) return publisherBrand(body, env, allow);
    // v1.4.5 — the readable words of a page, for the text ad tool
    if (/\/page-text\/?$/.test(new URL(request.url).pathname)) return pageText(body, allow);
    // v1.4.0 — logo tone route
    if (/\/logo\/?$/.test(new URL(request.url).pathname)) return logoTone(body, allow);
    // v1.2.0 — brand colour route
    if (/\/brand-colou?rs\/?$/.test(new URL(request.url).pathname)) return brandColours(body, env, allow);
    const url = (body && body.url ? String(body.url) : '').trim();
    const categories = Array.isArray(body && body.categories)
      ? body.categories.filter(function (c) { return typeof c === 'string' && c.trim(); }).slice(0, 200)
      : [];
    if (!url) return json({ ok:false, error:'Missing url' }, 400, allow);

    // ---- SSRF guard ----
    let u;
    try { u = new URL(url); } catch { return json({ ok:false, error:'Invalid URL' }, 400, allow); }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return json({ ok:false, error:'URL must be http(s)' }, 400, allow);
    if (isBlockedHost(u.hostname)) return json({ ok:false, error:'Host not allowed' }, 400, allow);

    // ---- fetch the page ----
    let html;
    try {
      const res = await fetch(u.toString(), {
        headers: { 'User-Agent': 'INBXIFY-ClientExtractor/1.0 (+https://inbxify.com)', 'Accept': 'text/html,*/*' },
        redirect: 'follow'
      });
      if (!res.ok) return json({ ok:false, error:'Page returned HTTP ' + res.status }, 502, allow);
      html = await res.text();
    } catch { return json({ ok:false, error:'Could not fetch the page' }, 502, allow); }

    // ---- extract signals ----
    const jsonld = extractJsonLdOrg(html);
    const og     = extractMeta(html);
    const text   = buildSignalText(html);      // v1.1: footer-safe, see below
    const images = collectImages(html, jsonld, og, u);
    const socialFallback = extractSocialLinksFromHtml(html); // v1.1: deterministic backfill

    // ---- Claude structured extraction ----
    const key = env.ANTHROPIC_API_KEY;
    if (!key) return json({ ok:false, error:'ANTHROPIC_API_KEY not configured' }, 500, allow);

    let fields;
    try { fields = await callClaude(key, { jsonld, og, text, categories }, env.EXTRACT_MODEL || MODEL); }
    catch (e) { return json({ ok:false, error:'Extraction model error: ' + (e && e.message ? e.message : 'unknown') }, 502, allow); }

    // v1.1: backfill any social field Claude left blank from the regex scan.
    ['facebook','instagram','tiktok','youtube','linkedin','x','pinterest','houzz'].forEach(function (k) {
      if (!fields[k] && socialFallback[k]) fields[k] = socialFallback[k];
    });

    // Force the operator-pasted URL as the canonical business website.
    // Claude may parse a different on-page link; the URL you pasted wins.
    fields.businessWebsite = u.toString();

    return json({
      ok: true,
      source: jsonld ? 'json-ld' : (og.title ? 'og+text' : 'text'),
      fields,
      images,                     // ALL candidate images, best-guess first (logo picker)
      imageUrl: images[0] || ''   // back-compat: first/best guess
    }, 200, allow);
  }
};

/* ---------------- helpers ---------------- */

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
}
function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json' }, cors(origin))
  });
}

function isBlockedHost(host) {
  host = (host || '').toLowerCase();
  if (!host) return true;
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return true;
  // literal IPv4
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    const p = host.split('.').map(Number);
    if (p[0] === 10) return true;
    if (p[0] === 127) return true;
    if (p[0] === 0) return true;
    if (p[0] === 169 && p[1] === 254) return true;          // link-local / cloud metadata
    if (p[0] === 192 && p[1] === 168) return true;
    if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return true;
  }
  if (host === '::1' || host.startsWith('fc') || host.startsWith('fd')) return true; // IPv6 loopback / ULA
  return false;
}

function extractJsonLdOrg(html) {
  // Prefer Organization / LocalBusiness (and subtypes like Restaurant,
  // Store, ProfessionalService) over generic types.
  const blocks = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
  const candidates = [];
  for (const block of blocks) {
    const inner = block.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '').trim();
    let data;
    try { data = JSON.parse(inner); } catch { continue; }
    const push = (x) => { if (x && typeof x === 'object') candidates.push(x); };
    if (Array.isArray(data)) data.forEach(push);
    else { push(data); if (Array.isArray(data['@graph'])) data['@graph'].forEach(push); }
  }
  const isOrg = (c) => {
    const t = c['@type'];
    const types = Array.isArray(t) ? t : [t];
    return types.some(x => typeof x === 'string' &&
      /(organization|localbusiness|store|restaurant|professionalservice|corporation|company)/i.test(x));
  };
  return candidates.find(isOrg) || null;
}

function extractMeta(html) {
  const meta = (prop) => {
    const re = new RegExp('<meta[^>]+(?:property|name)=["\']' + prop + '["\'][^>]+content=["\']([^"\']*)["\']', 'i');
    const m = html.match(re); if (m) return decodeEntities(m[1]);
    const re2 = new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]+(?:property|name)=["\']' + prop + '["\']', 'i');
    const m2 = html.match(re2); return m2 ? decodeEntities(m2[1]) : '';
  };
  const titleTag = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  return {
    title:       meta('og:title') || decodeEntities(titleTag).trim(),
    description: meta('og:description') || meta('description'),
    image:       meta('og:image') || meta('twitter:image'),
    siteName:    meta('og:site_name')
  };
}

function collectImages(html, jsonld, og, baseUrl) {
  // Return EVERY candidate image, best-guess first. For a business site
  // the logo is usually the JSON-LD logo or an <img> with "logo" in its
  // src/alt/class, so those are bubbled to the front. Operator picks.
  const out = [];
  const seen = new Set();
  const add = (raw) => {
    if (!raw || typeof raw !== 'string') return;
    raw = raw.trim();
    if (!raw || /^data:/i.test(raw)) return;          // skip inline data URIs
    let abs;
    try { abs = new URL(raw, baseUrl).toString(); } catch { return; }
    if (seen.has(abs)) return;
    seen.add(abs);
    out.push(abs);
  };

  // priority 1: JSON-LD logo
  if (jsonld && jsonld.logo) {
    const lg = jsonld.logo;
    if (typeof lg === 'string') add(lg);
    else if (Array.isArray(lg)) lg.forEach(x => add(typeof x === 'string' ? x : (x && x.url)));
    else if (lg.url) add(lg.url);
  }
  // priority 2: JSON-LD image
  if (jsonld && jsonld.image) {
    const i = jsonld.image;
    if (typeof i === 'string') add(i);
    else if (Array.isArray(i)) i.forEach(x => add(typeof x === 'string' ? x : (x && x.url)));
    else if (i.url) add(i.url);
  }
  // priority 3: any <img> that looks like a logo (src/alt/class contains "logo")
  const allImgTags = html.match(/<img\b[^>]*>/gi) || [];
  const logoTags = allImgTags.filter(t => /logo/i.test(t));
  for (const tag of logoTags) {
    add((tag.match(/\bsrc=["']([^"']+)["']/i) || [])[1]);
    add((tag.match(/\bdata-src=["']([^"']+)["']/i) || [])[1]);
  }
  // priority 4: OG / twitter image, then link rel=image_src
  add(og.image);
  const linkSrc = (html.match(/<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i) || [])[1];
  add(linkSrc);

  // then every remaining <img>: src, common lazy attrs, first srcset entry
  for (const tag of allImgTags) {
    add((tag.match(/\bsrc=["']([^"']+)["']/i) || [])[1]);
    add((tag.match(/\bdata-src=["']([^"']+)["']/i) || [])[1]);
    add((tag.match(/\bdata-lazy-src=["']([^"']+)["']/i) || [])[1]);
    const ss = (tag.match(/\bsrcset=["']([^"']+)["']/i) || [])[1];
    if (ss) add(ss.split(',')[0].trim().split(/\s+/)[0]);
    if (out.length >= 24) break;
  }
  return out.slice(0, 16);
}

// v1.1: pull the footer out of the raw HTML *before* stripping tags, so
// it survives regardless of how long the rest of the page is. If there's
// no <footer> element, fall back to a div/section carrying a footer-ish
// class or id — most site builders (Wix, Squarespace, WP themes) use one
// of these even without a semantic <footer> tag.
function extractFooterHtml(html) {
  var m = html.match(/<footer\b[\s\S]*?<\/footer>/i);
  if (m) return m[0];
  m = html.match(/<(?:div|section)[^>]+(?:class|id)=["'][^"']*footer[^"']*["'][\s\S]*?<\/(?:div|section)>/i);
  return m ? m[0] : '';
}

// v1.1: build the text signal sent to Claude — footer content is
// extracted and included in full (uncapped), then the general body is
// appended up to the remaining budget. This guarantees address/phone/
// social content in the footer isn't lost to truncation on long pages.
function buildSignalText(html) {
  var footerHtml = extractFooterHtml(html);
  var footerText = footerHtml ? htmlToText(footerHtml).slice(0, 2500) : '';
  var bodyText = htmlToText(html).slice(0, 6000);
  if (!footerText) return bodyText;
  return 'FOOTER CONTENT (often contains address/phone/social links):\n' +
    footerText + '\n\nPAGE BODY:\n' + bodyText;
}

// v1.1: deterministic fallback — scan every <a href> on the raw page
// for known social domains, independent of Claude/text truncation.
// Used only to backfill fields Claude left blank.
function extractSocialLinksFromHtml(html) {
  var out = { facebook:'', instagram:'', tiktok:'', youtube:'', linkedin:'', x:'', pinterest:'', houzz:'' };
  var domainMap = [
    ['facebook',  /facebook\.com\/[^\s"'<>]+/i],
    ['instagram', /instagram\.com\/[^\s"'<>]+/i],
    ['tiktok',    /tiktok\.com\/[^\s"'<>]+/i],
    ['youtube',   /youtube\.com\/[^\s"'<>]+/i],
    ['linkedin',  /linkedin\.com\/[^\s"'<>]+/i],
    ['x',         /(?:x\.com|twitter\.com)\/[^\s"'<>]+/i],
    ['pinterest', /pinterest\.com\/[^\s"'<>]+/i],
    ['houzz',     /houzz\.com\/[^\s"'<>]+/i]
  ];
  var hrefs = html.match(/href=["']([^"']+)["']/gi) || [];
  for (var i = 0; i < hrefs.length; i++) {
    var raw = (hrefs[i].match(/href=["']([^"']+)["']/i) || [])[1] || '';
    for (var j = 0; j < domainMap.length; j++) {
      var key = domainMap[j][0], re = domainMap[j][1];
      if (!out[key] && re.test(raw)) {
        var m = raw.match(re);
        out[key] = 'https://' + m[0].replace(/^https?:\/\//i, '');
      }
    }
  }
  return out;
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeEntities(s) {
  return String(s || '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/gi, "'");
}

async function callClaude(key, signals, model) {
  var hasCategories = Array.isArray(signals.categories) && signals.categories.length > 0;

  const system =
    'You extract structured business/advertiser data from a web page for a local community ' +
    'newsletter directory. Output ONLY a JSON object — no prose, no markdown, no code fences. ' +
    'Keys (all required, use "" when unknown — NEVER invent or guess a value): ' +
    'name, tagline, longDescription, services, address, address2, cityStZip, ' +
    'businessWebsite, businessPhone, businessEmail, ' +
    'facebook, instagram, tiktok, youtube, linkedin, x, pinterest, houzz, majorCategory. Rules: ' +
    'name = the business/organization name as it would appear in a directory (e.g. "Paton Law Firm"). ' +
    'tagline = a short single-line slogan or positioning phrase if present (e.g. "Trusted family law since 1998"); else "". ' +
    'longDescription = 2-4 plain-text sentences describing what the business does; no marketing fluff, no first person. ' +
    'services = a comma-separated list of the business\'s actual services/specialties. Make a genuine effort: if ' +
    'a bulleted or itemized list exists, use it; if not, infer 3-6 concrete services from the description and page ' +
    'text (e.g. a law firm\'s "About" paragraph mentioning divorce and custody work still yields "Divorce, Custody"). ' +
    'Only leave "" if the page truly gives no basis to infer any services. ' +
    'address = street line only (e.g. "12 Main St"); no city/state/zip. Check FOOTER CONTENT first if present — ' +
    'addresses are very commonly placed there. ' +
    'address2 = suite/floor/unit if present (e.g. "Suite 200"); else "". ' +
    'cityStZip = the city, 2-letter state, and 5-digit ZIP on one line (e.g. "Wyckoff, NJ 07481"); else "". Check ' +
    'FOOTER CONTENT first if present. ' +
    'businessPhone = primary phone in (NNN) NNN-NNNN format if US; else as written; else "". ' +
    'businessEmail = primary contact email; else "". ' +
    'For each social key, return the FULL profile URL for that exact platform if linked anywhere on the page — ' +
    'check FOOTER CONTENT first, social icons are very commonly placed there — else "". ' +
    'facebook=facebook.com, instagram=instagram.com, tiktok=tiktok.com, youtube=youtube.com, ' +
    'linkedin=linkedin.com, x=x.com or twitter.com, pinterest=pinterest.com, houzz=houzz.com. ' +
    'Do not put a social URL in the wrong key. Do not fabricate handles. ' +
    'Leave businessWebsite as "" — the caller overrides it with the canonical URL. ' +
    (hasCategories
      ? 'majorCategory = choose EXACTLY ONE string from the ALLOWED CATEGORIES list provided below that best ' +
        'fits this business — copy it byte-for-byte, case-sensitive. If nothing in the list clearly fits, return "". ' +
        'Never return a category that is not verbatim in the list.'
      : 'majorCategory = leave "" (no allowed-category list was provided).') + ' ' +
    'Prefer JSON-LD Organization/LocalBusiness data when present; fall back to meta/text.';

  const user =
    'JSON-LD Organization (may be null):\n' + JSON.stringify(signals.jsonld) + '\n\n' +
    'OpenGraph/meta:\n' + JSON.stringify(signals.og) + '\n\n' +
    (hasCategories ? 'ALLOWED CATEGORIES (pick one verbatim, or ""):\n' + JSON.stringify(signals.categories) + '\n\n' : '') +
    'Page text (footer prioritized, then body, truncated):\n' + signals.text;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: model || MODEL,
      max_tokens: 1024,
      system: system,
      messages: [{ role: 'user', content: user }]
    })
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  const clean = txt.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
  let parsed;
  try { parsed = JSON.parse(clean); } catch { throw new Error('model did not return valid JSON'); }

  const keys = ['name','tagline','longDescription','services',
                'address','address2','cityStZip',
                'businessWebsite','businessPhone','businessEmail',
                'facebook','instagram','tiktok','youtube','linkedin','x','pinterest','houzz',
                'majorCategory'];
  const out = {};
  keys.forEach(k => { out[k] = (parsed[k] == null) ? '' : String(parsed[k]); });

  // Guard: if a majorCategory came back that isn't verbatim in the
  // allowed list, drop it rather than risk a bad client-side ID lookup.
  if (hasCategories && out.majorCategory && signals.categories.indexOf(out.majorCategory) === -1) {
    out.majorCategory = '';
  }
  return out;
}


/* =================================================================
   v1.2.0 — BRAND COLOURS
   ================================================================= */

const UA = 'INBXIFY-ClientExtractor/1.2 (+https://inbxify.com)';
const CSS_MAX_FILES = 4;          // linked stylesheets read per site
const CSS_MAX_BYTES = 400000;     // per stylesheet
const TOP_CANDIDATES = 24;        // colours handed to the model
const BRAND_MAX_TOKENS = 800;     // v1.4.3: brand colour reply cap, was 400 (platform constant; HC register)

async function brandColours(body, env, allow) {
  const url = String((body && body.url) || '').trim();
  const logoUrl = String((body && body.logoUrl) || '').trim();
  const name = String((body && body.name) || '').trim();
  let fonts = emptyFonts('No website to read fonts from.');   // v1.3.0
  const notFound = (why) => json({ ok:true, found:false, main:'', accent:'', evidence: why, fonts }, 200, allow);

  const key = env.ANTHROPIC_API_KEY;
  if (!key) return json({ ok:false, error:'ANTHROPIC_API_KEY not configured' }, 500, allow);

  // ---- website ----
  let html = '', base = null, siteNote = '';
  if (url) {
    let u = null;
    try { u = new URL(/^https?:\/\//i.test(url) ? url : 'https://' + url); } catch { u = null; }
    if (u && (u.protocol === 'http:' || u.protocol === 'https:') && !isBlockedHost(u.hostname)) {
      try {
        const res = await fetch(u.toString(), { headers: { 'User-Agent': UA, 'Accept': 'text/html,*/*' }, redirect: 'follow' });
        if (res.ok) { html = await res.text(); base = new URL(res.url || u.toString()); }
        else siteNote = 'Website returned HTTP ' + res.status + '.';
      } catch { siteNote = 'Website could not be reached.'; }
    } else siteNote = 'Website address is not usable.';
  } else siteNote = 'No website on the customer.';

  // ---- colour candidates from the site ----
  let cands = [], theme = '';
  if (html) {
    const css = [];
    (html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).forEach(b => css.push(b.replace(/<\/?style[^>]*>/gi, '')));
    const inline = (html.match(/style=["'][^"']*["']/gi) || []).join(';');
    const links = [];
    (html.match(/<link[^>]+>/gi) || []).forEach(tag => {
      if (!/rel=["'][^"']*stylesheet/i.test(tag)) return;
      const m = tag.match(/href=["']([^"']+)["']/i); if (!m) return;
      try { const h = new URL(decodeEntities(m[1]), base); if (!isBlockedHost(h.hostname)) links.push(h.toString()); } catch {}
    });
    // site's own stylesheets first, framework CDNs last
    links.sort((a, b) => cdnScore(a) - cdnScore(b));
    for (const href of links.slice(0, CSS_MAX_FILES)) {
      try {
        const r = await fetch(href, { headers: { 'User-Agent': UA, 'Accept': 'text/css,*/*' } });
        if (r.ok) css.push((await r.text()).slice(0, CSS_MAX_BYTES));
      } catch {}
    }
    const tm = html.match(/<meta[^>]+name=["'](?:theme-color|msapplication-TileColor)["'][^>]*content=["']([^"']+)["']/i)
            || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*name=["'](?:theme-color|msapplication-TileColor)["']/i);
    theme = tm ? normHex(tm[1]) : '';
    cands = scoreColours(css.join('\n'), inline, theme);
    fonts = siteFonts(html, css.join('\n'));   // v1.3.0
  }

  // ---- logo ----
  let logo = logoUrl;
  if (!logo && html) {
    const jl = extractJsonLdOrg(html);
    const lg = jl && jl.logo ? (typeof jl.logo === 'string' ? jl.logo : (jl.logo.url || '')) : '';
    if (lg) { try { logo = new URL(lg, base).toString(); } catch {} }
  }
  if (logo && /\.svg(\?|$)/i.test(logo)) logo = '';   // vision cannot read SVG

  if (!cands.length && !logo) return notFound((siteNote ? siteNote + ' ' : '') + 'No colours to read and no logo image.');

  // ---- model ----
  const model = env.BRAND_MODEL || BRAND_MODEL;
  let out;
  try { out = await askBrandModel(key, model, { name, cands, theme, siteNote, logo }); }
  catch (e) {
    if (logo) { try { out = await askBrandModel(key, model, { name, cands, theme, siteNote, logo: '' }); } catch (e2) { out = null; } }
    if (!out) return json({ ok:false, error:'Brand colour model error: ' + (e && e.message ? e.message : 'unknown') }, 502, allow);
  }

  const main = normHex(out.main), accent = normHex(out.accent);
  const evidence = String(out.evidence || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  if (!out.found || !main) return notFound(evidence || 'No clear brand colour on the website or logo.');
  return json({ ok:true, found:true, main, accent: accent || '', evidence, fonts }, 200, allow);
}

// ── v1.3.0 — brand fonts, read from the site without a model ──────────────
// HC-ARF-FONTS-01: the platform font list (the Webflow project's loaded
// Google fonts plus installed custom fonts). Only these can be saved.
const FONT_LIST = [
  'Abril Fatface', 'Bebas Neue', 'Bevan', 'Castoro', 'CastoroTitling',
  'DM Mono', 'DM Sans', 'DM Serif Display', 'DM Serif Text', 'EB Garamond',
  'Francois One', 'Fraunces', 'Graduate', 'Hammersmith One',
  'Instrument Sans', 'Instrument Serif', 'Inter', 'Kaushan Script',
  'Libre Baskerville', 'Libre Caslon Display', 'Libre Caslon Text',
  'Manrope', 'Montecarlo', 'Neuemontreal', 'Nunito', 'Oxford Laqy',
  'Parisienne', 'Playfair Display', 'Playfair Display SC', 'Poppins',
  'Roboto Serif', 'Rosarivo', 'Sedgwick Ave', 'SF Pro Display',
  'Spectral', 'Spectral SC', 'Tenor Sans', 'Work Sans'
];
const FONT_KEY = new Map(FONT_LIST.map(f => [f.toLowerCase().replace(/\s+/g, ''), f]));
const HEAD_SEL = /(^|[\s,>+~])(h1|h2|h3|\.h1|\.h2|\.h3|\.heading[\w-]*|\.title[\w-]*|\.display[\w-]*)(\b|[\s,.:>#[{])/i;   // HC-P-SSB5-2
const BODY_SEL = /(^|[\s,>+~])(html|body|p|\.body[\w-]*|\.paragraph[\w-]*|\.text[\w-]*)(\b|[\s,.:>#[{])/i;
const HEAD_WEIGHT_DEFAULT = 700, BODY_WEIGHT_DEFAULT = 400;                   // HC-P-SSB5-3
const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'inherit', 'initial', 'unset']);

function emptyFonts(why) { return { heading: null, body: null, seen: [], evidence: why }; }
function listedFont(fam) { return FONT_KEY.get(String(fam || '').toLowerCase().replace(/\s+/g, '')) || null; }
function familiesOf(decl) {
  return String(decl || '').split(',').map(f => f.trim().replace(/^["']|["']$/g, '').replace(/\s*!important/i, '').trim())
    .filter(f => f && !GENERIC.has(f.toLowerCase()) && !/^var\(/i.test(f));
}
function weightOf(v) {
  const t = String(v || '').trim().toLowerCase();
  if (!t) return 0;
  if (t === 'bold') return 700; if (t === 'normal') return 400; if (t === 'bolder') return 800; if (t === 'lighter') return 300;
  const n = parseInt(t, 10); return (n >= 100 && n <= 900) ? n : 0;
}
// Google Fonts links: family=Playfair+Display:wght@400;700&family=DM+Sans:ital,wght@0,400;0,700
function googleFonts(html) {
  const out = new Map();   // family -> Set(weights)
  (html.match(/fonts\.googleapis\.com\/css2?\?[^"'\s>]+/gi) || []).forEach(u => {
    const q = decodeEntities(u).replace(/\+/g, ' ');
    (q.match(/family=([^&]+)/gi) || []).forEach(part => {
      const spec = decodeURIComponent(part.slice(7));
      const [fam, axes] = spec.split(':');
      const ws = new Set();
      (String(axes || '').match(/\d{3}/g) || []).forEach(w => ws.add(+w));
      const key = fam.trim();
      if (!out.has(key)) out.set(key, new Set());
      ws.forEach(w => out.get(key).add(w));
    });
  });
  return out;
}
// Rules in the CSS: { selector, family: decl, weight }
function cssRules(css) {
  const rules = [];
  const clean = String(css || '').replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /([^{}]+)\{([^{}]*)\}/g; let m;
  while ((m = re.exec(clean))) {
    const sel = m[1].trim(), body = m[2];
    if (/^@/.test(sel)) continue;
    const ff = /font-family\s*:\s*([^;]+)/i.exec(body);
    const fw = /font-weight\s*:\s*([^;]+)/i.exec(body);
    const fs = /\bfont\s*:\s*([^;]+)/i.exec(body);   // shorthand: weight … family
    let family = ff ? ff[1] : '';
    let weight = fw ? weightOf(fw[1]) : 0;
    if (!family && fs) { const parts = fs[1].split('/').pop().split(/\s+(?=[^,]*$)/); family = parts[parts.length - 1]; if (!weight) { const w = fs[1].match(/\b(bold|[1-9]00)\b/i); if (w) weight = weightOf(w[1]); } }
    if (family) rules.push({ sel, families: familiesOf(family), weight });
  }
  return rules;
}
function siteFonts(html, css) {
  const g = googleFonts(html), rules = cssRules(css + '\n' + ((html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).join('\n')));
  const seen = new Set();
  // A rule that names a font NOT on the list answers null for that slot (the
  // site chose a font the platform cannot draw); only a site whose CSS says
  // nothing falls back to the Google Fonts link.
  const pick = (selRx, defWeight, heaviest) => {
    let saidSomething = false;
    for (const r of rules) {
      if (!selRx.test(r.sel)) continue;
      if (r.families.length) saidSomething = true;
      for (const fam of r.families) {
        const listed = listedFont(fam);
        if (!listed) { seen.add(fam); continue; }
        let weight = r.weight;
        if (!weight && heaviest && g.has(fam)) { const ws = [...g.get(fam)].filter(w => w >= 600); if (ws.length) weight = Math.max(...ws); }
        if (!weight && g.has(fam) && g.get(fam).size) { const ws = [...g.get(fam)]; weight = heaviest ? Math.max(...ws) : (ws.includes(400) ? 400 : Math.min(...ws)); }
        return { family: listed, weight: weight || defWeight, from: 'css' };
      }
    }
    return saidSomething ? { miss: true } : null;
  };
  let heading = pick(HEAD_SEL, HEAD_WEIGHT_DEFAULT, true);
  let body = pick(BODY_SEL, BODY_WEIGHT_DEFAULT, false);
  // Fall back to the Google Fonts link alone when the CSS names no listed font.
  const gl = [...g.keys()].map(f => ({ raw: f, listed: listedFont(f) }));
  gl.forEach(x => { if (!x.listed) seen.add(x.raw); });
  const listedG = gl.filter(x => x.listed);
  if (body && body.miss) body = null; else if (!body && listedG.length) { const x = listedG[0]; body = { family: x.listed, weight: 400, from: 'link' }; }
  if (heading && heading.miss) heading = null; else if (!heading && listedG.length) {
    const other = listedG.find(x => !body || x.listed !== body.family) || listedG[0];
    const ws = [...g.get(other.raw)].filter(w => w >= 600);
    heading = { family: other.listed, weight: ws.length ? Math.max(...ws) : HEAD_WEIGHT_DEFAULT, from: 'link' };
  }
  const say = f => f ? f.family + ' ' + f.weight + (f.from === 'link' ? ' (from the font link)' : '') : 'none on the platform list';
  const evidence = ('Heading ' + say(heading) + '; body ' + say(body) + (seen.size ? '; not on the list: ' + [...seen].slice(0, 6).join(', ') : '') + '.').slice(0, 300);
  return { heading: heading ? { family: heading.family, weight: heading.weight } : null,
           body: body ? { family: body.family, weight: body.weight } : null,
           seen: [...seen].slice(0, 12), evidence };
}

function cdnScore(href) {
  return /(googleapis|gstatic|bootstrapcdn|jsdelivr|cdnjs|unpkg|fontawesome|wp-includes|elementor\/assets|squarespace-cdn\.com\/universal|parastorage)/i.test(href) ? 1 : 0;
}

function normHex(v) {
  v = String(v || '').trim();
  let m = v.match(/^#?([0-9a-f]{6})$/i);
  if (m) return '#' + m[1].toUpperCase();
  m = v.match(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  if (m) return ('#' + m[1] + m[1] + m[2] + m[2] + m[3] + m[3]).toUpperCase();
  m = v.match(/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i);
  if (m) return '#' + [m[1], m[2], m[3]].map(n => Math.max(0, Math.min(255, +n)).toString(16).padStart(2, '0')).join('').toUpperCase();
  return '';
}
function hsl(hex) {
  const r = parseInt(hex.substr(1, 2), 16) / 255, g = parseInt(hex.substr(3, 2), 16) / 255, b = parseInt(hex.substr(5, 2), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { s, l };
}
function isNeutral(hex) { const { s, l } = hsl(hex); return s < 0.12 || l > 0.94 || l < 0.06; }

// Counts every colour in the CSS, with where it was used. Neutrals
// (greys, near-white, near-black) are dropped: they are never a brand.
function scoreColours(css, inline, theme) {
  const map = {};
  const add = (hex, ctx, w) => {
    if (!hex || isNeutral(hex)) return;
    const c = map[hex] || (map[hex] = { hex, uses: 0, score: 0, where: {} });
    c.uses++; c.score += w; if (ctx) c.where[ctx] = (c.where[ctx] || 0) + 1;
  };
  const colourRe = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\([^)]*\)/gi;
  // custom properties
  (css.match(/--[\w-]+\s*:\s*[^;}{]+/g) || []).forEach(decl => {
    const nm = decl.split(':')[0].toLowerCase();
    const brandish = /(brand|primary|accent|secondary|main|theme|color-?1|color_?1[0-9]?)/.test(nm);
    (decl.match(colourRe) || []).forEach(c => add(normHex(c), brandish ? 'brand variable ' + nm.trim() : '', brandish ? 6 : 1));
  });
  // rules: selector-aware
  const ruleRe = /([^{}@]+)\{([^{}]*)\}/g; let m, n = 0;
  while ((m = ruleRe.exec(css)) && n < 20000) {
    n++;
    const sel = m[1].toLowerCase(), body = m[2];
    const ctx = /(btn|button|cta|wp-block-button)/.test(sel) ? 'buttons'
              : /(header|nav|menu|topbar|masthead)/.test(sel) ? 'header'
              : /(^|[\s,])a([\s:,.]|$)|link/.test(sel) ? 'links'
              : /(h1|h2|h3|heading|title)/.test(sel) ? 'headings'
              : /footer/.test(sel) ? 'footer' : '';
    const w = ctx === 'buttons' ? 5 : ctx === 'header' ? 4 : ctx === 'headings' ? 3 : ctx === 'links' ? 2 : 1;
    (body.match(/(?:^|;)\s*(?:background(?:-color)?|color|border(?:-color)?|fill)\s*:[^;]+/gi) || []).forEach(d => {
      (d.match(colourRe) || []).forEach(c => add(normHex(c), ctx, w));
    });
  }
  (inline.match(colourRe) || []).forEach(c => add(normHex(c), 'inline styles', 1));
  if (theme) add(theme, 'theme-color meta', 6);
  return Object.values(map).sort((a, b) => b.score - a.score).slice(0, TOP_CANDIDATES)
    .map(c => ({ hex: c.hex, uses: c.uses, where: Object.keys(c.where).sort((a, b) => c.where[b] - c.where[a]).slice(0, 3) }));
}

async function askBrandModel(key, model, sig) {
  const system =
    'You choose two brand colours for a small local business, for newsletter ads. ' +
    'MAIN is painted as a large panel behind white or dark text, so it should be the strongest, most recognisable brand colour (usually from the logo or the site header/buttons). ' +
    'ACCENT is a button colour that stands out against MAIN (often a lighter or contrasting brand colour). ' +
    'Rules: choose only colours that appear in the CANDIDATES list or are plainly visible in the LOGO image. Never invent a colour. ' +
    'Ignore colours that look like a website template or plugin default rather than the brand (for example a stock link blue used once). ' +
    'If there is no clear brand colour, return found:false. If there is a clear MAIN but no sensible ACCENT, return accent as "". ' +
    'EVIDENCE: one plain sentence, under 200 characters, saying where each colour came from (for example "Logo teal #346667 also on header and buttons (14 uses); accent #F0E095 on the call-to-action button"). ' +
    'Reply with JSON only: {"found":true|false,"main":"#RRGGBB","accent":"#RRGGBB","evidence":"..."}';
  const text =
    'Business: ' + (sig.name || '(unknown)') + '\n' +
    (sig.siteNote ? 'Website note: ' + sig.siteNote + '\n' : '') +
    (sig.theme ? 'theme-color meta: ' + sig.theme + '\n' : '') +
    'CANDIDATES (non-neutral colours from the website CSS, strongest first; uses = times used; where = where used):\n' +
    JSON.stringify(sig.cands) + '\n' +
    (sig.logo ? 'The LOGO image is attached.' : 'No logo image is available.');
  const content = [];
  if (sig.logo) content.push({ type: 'image', source: { type: 'url', url: sig.logo } });
  content.push({ type: 'text', text });
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: BRAND_MAX_TOKENS, system, messages: [{ role: 'user', content }] })
  });
  if (!res.ok) {   // v1.4.4: carry the API's own reason
    let why = ''; try { const e = await res.json(); why = (e && e.error && e.error.message) || ''; } catch {}
    throw new Error('HTTP ' + res.status + (why ? ': ' + why.slice(0, 120) : ''));
  }
  const data = await res.json();
  const stop = data.stop_reason || '?';
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  const clean = txt.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
  // v1.4.2: say what the model actually did instead of parsing an empty slice.
  const a = clean.indexOf('{'), b = clean.lastIndexOf('}');
  if (a < 0 || b <= a) {
    throw new Error(stop === 'max_tokens'
      ? 'reply cut short (' + BRAND_MAX_TOKENS + ' tokens)'
      : 'no JSON in reply (' + stop + '): ' + clean.slice(0, 80));
  }
  const j = brandParse(clean, a, b);   // v1.6.1: three tries
  if (!j) throw new Error('bad JSON in reply (' + stop + '): ' + clean.slice(0, 200));
  // Guard: a chosen colour must be a candidate or come with a logo.
  const ok = (h) => !h || sig.logo || sig.cands.some(c => c.hex === normHex(h)) || normHex(h) === sig.theme;
  if (!ok(j.main)) return { found:false, evidence:'The suggested colour was not found on the website.' };
  if (!ok(j.accent)) j.accent = '';
  return j;
}
// v1.6.1 · read the brand colour reply: as written, the first balanced {…}, else the four values one by one
function brandParse(clean, a, b) {
  try { return JSON.parse(clean.slice(a, b + 1)); } catch {}
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let i = a; i < clean.length; i++) {
    const ch = clean[i];
    if (inStr) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true; else if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) { end = i; break; } }
  }
  if (end > a) { try { return JSON.parse(clean.slice(a, end + 1)); } catch {} }
  const f = clean.match(/"found"\s*:\s*(true|false)/i), m = clean.match(/"main"\s*:\s*"(#?[0-9a-f]{6})"/i);
  if (!f) return null;
  const ac = clean.match(/"accent"\s*:\s*"(#?[0-9a-f]{6})"/i), ev = clean.match(/"evidence"\s*:\s*"([\s\S]*?)"\s*[,}]/);
  return { found: f[1].toLowerCase() === 'true' && !!m, main: m ? m[1] : '', accent: ac ? ac[1] : '', evidence: ev ? ev[1].replace(/\\"/g, '"').slice(0, 280) : '' };
}

// ── v1.4.0 · /logo · tone and transparency of a logo file, read server-side ──
// POST { url } → { ok, host, transparent, light, lum, clear, w, h, via }
// Uploadcare URLs are asked for a 64px PNG preview (-/resize/64x/-/format/png/),
// which keeps alpha and makes the decode trivial. Other hosts: the raw file,
// PNG only, capped at LOGO_MAX_BYTES. No browser CORS involved.
const LOGO_MAX_BYTES = 3000000;          // raw PNG cap for non-Uploadcare hosts (HC-P-SSB7-4)
const LOGO_PREVIEW_OPS = '-/resize/64x/-/format/png/';
const LOGO_LIGHT_LUM = 0.5;             // mean luminance of opaque pixels above this = light logo
const LOGO_CLEAR_MIN = 0.02;            // > 2% clear pixels = transparent file

// v1.4.1: an Uploadcare URL may already carry a filename (/uuid/name.png) or operations
// (/uuid/-/preview/…/). Operations must sit between the UUID and the filename, so the URL
// is rebuilt as /uuid/<ops>/<filename>; appending ops after a filename made Uploadcare answer 400.
function uploadcarePreview(url) {
  const u = new URL(url);
  const m = u.pathname.match(/^\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?(.*)$/i);
  if (!m) return url.replace(/\/+$/, '') + '/' + LOGO_PREVIEW_OPS;
  const rest = m[2].replace(/(^|\/)-\/[^/]+\/(?:[^/]+\/)*?(?=(?:-\/)|$)/g, '$1');   // drop existing -/op/…/ groups
  const tail = rest.split('/').filter(Boolean).filter(x => x !== '-');
  const filename = tail.length ? tail[tail.length - 1] : '';
  return u.origin + '/' + m[1] + '/' + LOGO_PREVIEW_OPS + (filename ? encodeURIComponent(decodeURIComponent(filename)) : '');
}
async function logoTone(body, allow) {
  const url = (body && body.url ? String(body.url) : '').trim();
  if (!/^https?:\/\//i.test(url)) return json({ ok: false, error: 'url must be http(s)' }, 400, allow);
  let host = ''; try { host = new URL(url).host; } catch { return json({ ok: false, error: 'bad url' }, 400, allow); }
  const uc = /(^|\.)ucarecd\.net$|(^|\.)ucarecdn\.com$/i.test(host);
  const fetchUrl = uc ? uploadcarePreview(url) : url;
  let res;
  try { res = await fetch(fetchUrl, { headers: { 'User-Agent': UA }, cf: { cacheTtl: 3600 } }); }
  catch (e) { return json({ ok: false, error: 'fetch failed: ' + (e && e.message), host }, 502, allow); }
  if (!res.ok && uc && fetchUrl !== url) {   // v1.4.1: preview refused → try the file itself (PNG only)
    try { res = await fetch(url, { headers: { 'User-Agent': UA }, cf: { cacheTtl: 3600 } }); } catch (e) { return json({ ok: false, error: 'fetch failed: ' + (e && e.message), host }, 502, allow); }
  }
  if (!res.ok) return json({ ok: false, error: 'host answered ' + res.status, host }, 502, allow);
  const len = +res.headers.get('content-length') || 0;
  if (len > LOGO_MAX_BYTES) return json({ ok: false, error: 'file too large to read (' + len + ' bytes)', host }, 413, allow);
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.length > LOGO_MAX_BYTES) return json({ ok: false, error: 'file too large to read', host }, 413, allow);
  let png;
  try { png = await decodePng(buf); }
  catch (e) { return json({ ok: false, error: uc ? 'preview was not a PNG: ' + (e && e.message) : 'only PNG files can be read on this host (' + (e && e.message) + ')', host, via: uc ? 'uploadcare-preview' : 'raw' }, 422, allow); }
  let sum = 0, n = 0, clear = 0, total = png.w * png.h, d = png.rgba;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) { clear++; continue; }
    const v = [d[i], d[i + 1], d[i + 2]].map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    sum += 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; n++;
  }
  const lum = n ? sum / n : 0, clearF = total ? clear / total : 0;
  return json({ ok: true, host, via: uc ? 'uploadcare-preview' : 'raw', w: png.w, h: png.h, lum: +lum.toFixed(3), clear: +clearF.toFixed(3), transparent: clearF > LOGO_CLEAR_MIN, light: lum > LOGO_LIGHT_LUM, opaquePixels: n }, 200, allow);
}

// Minimal PNG decoder: 8-bit (and 16-bit, high byte) grey / grey+alpha / RGB / RGBA / palette (+tRNS), non-interlaced.
async function decodePng(buf) {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) throw new Error('not a PNG');
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let p = 8, w = 0, h = 0, depth = 0, ctype = 0, interlace = 0, idat = [], plte = null, trns = null;
  while (p + 8 <= buf.length) {
    const len = dv.getUint32(p), type = String.fromCharCode(buf[p + 4], buf[p + 5], buf[p + 6], buf[p + 7]), s = p + 8;
    if (type === 'IHDR') { w = dv.getUint32(s); h = dv.getUint32(s + 4); depth = buf[s + 8]; ctype = buf[s + 9]; interlace = buf[s + 12]; }
    else if (type === 'PLTE') plte = buf.subarray(s, s + len);
    else if (type === 'tRNS') trns = buf.subarray(s, s + len);
    else if (type === 'IDAT') idat.push(buf.subarray(s, s + len));
    else if (type === 'IEND') break;
    p = s + len + 4;
  }
  if (!w || !h) throw new Error('no IHDR');
  if (interlace) throw new Error('interlaced PNG');
  if (depth !== 8 && depth !== 16) throw new Error('bit depth ' + depth);
  if (w * h > 4000000) throw new Error('too many pixels');
  const chans = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ctype]; if (!chans) throw new Error('colour type ' + ctype);
  const bps = (depth / 8) * chans, stride = w * bps;
  const total = idat.reduce((a, c) => a + c.length, 0), z = new Uint8Array(total); let o = 0; for (const c of idat) { z.set(c, o); o += c.length; }
  const raw = await inflate(z);
  if (raw.length < (stride + 1) * h) throw new Error('truncated image data');
  const img = new Uint8Array(stride * h);
  let prev = new Uint8Array(stride), q = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[q++], line = img.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bps ? line[x - bps] : 0, b = prev[x], c = x >= bps ? prev[x - bps] : 0, r = raw[q + x];
      let v;
      if (f === 0) v = r; else if (f === 1) v = r + a; else if (f === 2) v = r + b; else if (f === 3) v = r + ((a + b) >> 1);
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v = r + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      else throw new Error('filter ' + f);
      line[x] = v & 255;
    }
    q += stride; prev = line;
  }
  const rgba = new Uint8Array(w * h * 4), step = depth / 8;
  for (let i = 0; i < w * h; i++) {
    const s = i * bps, t = i * 4;
    if (ctype === 6) { rgba[t] = img[s]; rgba[t + 1] = img[s + step]; rgba[t + 2] = img[s + 2 * step]; rgba[t + 3] = img[s + 3 * step]; }
    else if (ctype === 2) { rgba[t] = img[s]; rgba[t + 1] = img[s + step]; rgba[t + 2] = img[s + 2 * step]; rgba[t + 3] = trns && depth === 8 && trns.length >= 6 && img[s] === trns[1] && img[s + 1] === trns[3] && img[s + 2] === trns[5] ? 0 : 255; }
    else if (ctype === 4) { rgba[t] = rgba[t + 1] = rgba[t + 2] = img[s]; rgba[t + 3] = img[s + step]; }
    else if (ctype === 0) { rgba[t] = rgba[t + 1] = rgba[t + 2] = img[s]; rgba[t + 3] = trns && depth === 8 && trns.length >= 2 && img[s] === trns[1] ? 0 : 255; }
    else { const k = img[s]; rgba[t] = plte ? plte[k * 3] : 0; rgba[t + 1] = plte ? plte[k * 3 + 1] : 0; rgba[t + 2] = plte ? plte[k * 3 + 2] : 0; rgba[t + 3] = trns && k < trns.length ? trns[k] : 255; }
  }
  return { w, h, rgba };
}
async function inflate(z) {
  const ds = new DecompressionStream('deflate');
  const out = new Response(new Blob([z]).stream().pipeThrough(ds));
  return new Uint8Array(await out.arrayBuffer());
}

// v1.4.5 · POST /page-text { url } → the page's readable words (no model call)
async function pageText(body, allow) {
  const raw = String((body && body.url) || '').trim();
  if (!raw) return json({ ok:false, error:'Missing url' }, 400, allow);
  let u;
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { return json({ ok:false, error:'Invalid URL' }, 400, allow); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return json({ ok:false, error:'URL must be http(s)' }, 400, allow);
  if (isBlockedHost(u.hostname)) return json({ ok:false, error:'Host not allowed' }, 400, allow);
  let html, finalUrl = u.toString();
  try {
    const res = await fetch(u.toString(), { headers: { 'User-Agent': 'INBXIFY-ClientExtractor/1.0 (+https://inbxify.com)', 'Accept': 'text/html,*/*' }, redirect: 'follow' });
    if (!res.ok) return json({ ok:false, error:'The website answered HTTP ' + res.status }, 502, allow);
    html = await res.text(); finalUrl = res.url || finalUrl;
  } catch { return json({ ok:false, error:'The website could not be reached' }, 502, allow); }
  const og = extractMeta(html);
  const t = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const text = decodeEntities(buildSignalText(html)).slice(0, PAGE_TEXT_MAX);
  return json({ ok:true, url: finalUrl, title: decodeEntities(og.title || t).trim(), description: decodeEntities(og.description || '').trim(), text }, 200, allow);
}

// ── v1.5.0 · POST /publisher-brand · the publisher website read (Title Branding S1) ──────────────────
// { url } → { ok, url, fonts: { heading, body, nav }, seen, colours: { main, accent, highlight, accent2, paper, text,
//   footer }, evidence, catalog }. Each font: { family, weight, from: 'css'|'link', status, label, entry?, closest?,
//   tests? } where status is
//     'in-catalogue'      label "in catalogue"
//     'google-can-add'    label "free Google font, can add"                   entry = what "Add to catalogue" stores
//     'google-fails'      label "Google font that fails the tests, closest match X"
//     'paid'              label "paid, closest match X"
// Each colour: { hex, why } ('' when not found). Main, Accent, Highlight and Second Accent are chosen by the model
// from colours used on the site (or plainly in the logo); Paper, Text and Footer are read straight from the CSS.
// The catalogue and the four tests live in the Data Worker (ix-issue-data /fonts, /fonts-check) and are reached
// through the service binding DATA. Nothing is saved: the Quill Onboarding screen shows the proposal.
const PB_NAV_SEL = /(^|[\s,>+~])(nav|header|\.nav[\w-]*|\.navbar[\w-]*|\.menu[\w-]*|\.header[\w-]*)(\b|[\s,.:>#[{])/i;   // HC-P-TB1-5
const PB_PAPER_SEL = /^(html|body|:root)$/i, PB_TEXT_SEL = /^(html|body|p|:root)$/i, PB_FOOTER_SEL = /(^|[\s>+~])(footer|[a-z]*[.#][\w-]*footer[\w-]*)([.#:\[][^\s>+~]*)?$/i;   // v1.5.2: the selector ends on the footer itself
const PB_ROLES = ['heading', 'body', 'nav'];
const PB_CSS_MAX_FILES = 8;                                                                                   // v1.5.1, HC-P-TB1-7
const PB_SHEET_SKIP = /\/wp-content\/plugins\/|\/wp-includes\/|bootstrap|animate(\.min)?\.css|owl\.carousel|font-?awesome|dashicons|googleapis|gstatic|jsdelivr|cdnjs|unpkg|bootstrapcdn|elementor\/assets|squarespace-cdn\.com\/universal|parastorage/i;   // v1.5.1, HC-P-TB1-7
const pbSheetRank = h => /\/wp-content\/themes\//i.test(h) ? 0 : 1;

async function publisherBrand(body, env, allow) {
  const raw = String((body && body.url) || '').trim();
  if (!raw) return json({ ok:false, error:'Missing url' }, 400, allow);
  let u;
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { return json({ ok:false, error:'Invalid URL' }, 400, allow); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return json({ ok:false, error:'URL must be http(s)' }, 400, allow);
  if (isBlockedHost(u.hostname)) return json({ ok:false, error:'Host not allowed' }, 400, allow);

  // ---- the page and its stylesheets (as /brand-colours reads them) ----
  let html = '', base = null;
  try {
    const res = await fetch(u.toString(), { headers: { 'User-Agent': UA, 'Accept': 'text/html,*/*' }, redirect: 'follow' });
    if (!res.ok) return json({ ok:false, error:'The website answered HTTP ' + res.status }, 502, allow);
    html = await res.text(); base = new URL(res.url || u.toString());
  } catch { return json({ ok:false, error:'The website could not be reached' }, 502, allow); }
  const css = [];
  (html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).forEach(b => css.push(b.replace(/<\/?style[^>]*>/gi, '')));
  const links = [];
  (html.match(/<link[^>]+>/gi) || []).forEach(tag => {
    if (!/rel=["'][^"']*stylesheet/i.test(tag)) return;
    const m = tag.match(/href=["']([^"']+)["']/i); if (!m) return;
    try { const h = new URL(decodeEntities(m[1]), base); if (!isBlockedHost(h.hostname) && !/fonts\.googleapis\.com/i.test(h.hostname)) links.push(h.toString()); } catch {}
  });
  // v1.5.1: the site's own sheets only, its theme first; one level of same-site @import followed
  const own = links.filter(h => !PB_SHEET_SKIP.test(h)).sort((a, b) => pbSheetRank(a) - pbSheetRank(b));
  const queue = own.slice(0, PB_CSS_MAX_FILES), seenSheets = new Set(queue);
  for (let i = 0; i < queue.length && i < PB_CSS_MAX_FILES * 2; i++) {
    const href = queue[i];
    try {
      const r = await fetch(href, { headers: { 'User-Agent': UA, 'Accept': 'text/css,*/*' } });
      if (!r.ok) continue;
      const text = (await r.text()).slice(0, CSS_MAX_BYTES);
      css.push(text);
      if (i < PB_CSS_MAX_FILES) (text.match(/@import\s+(?:url\()?\s*["']?([^"')\s;]+)/gi) || []).forEach(m => {
        const u2 = (m.match(/@import\s+(?:url\()?\s*["']?([^"')\s;]+)/i) || [])[1];
        try { const h = new URL(u2, href); if (h.host === base.host && !PB_SHEET_SKIP.test(h.toString()) && !seenSheets.has(h.toString())) { seenSheets.add(h.toString()); queue.push(h.toString()); } } catch {}
      });
    } catch {}
  }
  const allCss = css.join('\n');
  const brandCss = allCss.replace(/--wp--(?:preset|style|custom)--[\w-]+\s*:[^;}]*;?/gi, '');   // v1.5.1: no WordPress stock palette
  const rules = pbRules(allCss);

  // ---- fonts ----
  const g = googleFonts(html + '\n' + allCss.replace(/[)]/g, ' ')), seen = new Set();   // v1.5.1: @import in CSS counts
  const found = {};
  found.heading = pbPickFont(rules, HEAD_SEL, g, true);
  found.body = pbPickFont(rules, BODY_SEL, g, false);
  found.nav = pbPickFont(rules, PB_NAV_SEL, g, false);
  const gl = [...g.keys()];
  if (!found.body && gl.length) found.body = { family: gl[0], weight: 400, from: 'link' };
  if (!found.heading && gl.length) { const o = gl.find(f => !found.body || f !== found.body.family) || gl[0]; const ws = [...g.get(o)].filter(w => w >= 600); found.heading = { family: o, weight: ws.length ? Math.max(...ws) : HEAD_WEIGHT_DEFAULT, from: 'link' }; }
  if (!found.nav && found.body) found.nav = Object.assign({}, found.body, { from: found.body.from + ' (same as body)' });
  rules.forEach(r => r.families.forEach(f => seen.add(f)));
  gl.forEach(f => seen.add(f));

  // ---- the catalogue and the tests, through the shared font-name check (v1.5.2) ----
  const roleNames = PB_ROLES.map(k => found[k] && found[k].family).filter(Boolean);
  const chk = await fontNamesCheck(env, roleNames, { match: false });
  const catalog = chk.catalog;
  const fonts = {}, needMatch = [];
  PB_ROLES.forEach(k => {
    const f = found[k]; if (!f) { fonts[k] = null; return; }
    const p = pbFamilyOf(f.family);
    const row = chk.fonts.find(r => r.asked.includes(f.family)) || {};
    const o = { family: row.family || p.family, asked: f.family, weight: f.weight || p.weight, italic: p.italic, from: f.from,
                status: row.status || 'unchecked', label: row.label || 'not checked' };
    if (row.entry) o.entry = row.entry;
    if (row.tests) o.tests = row.tests;
    if (row.demo) o.demo = true;
    if (o.status === 'paid' || o.status === 'google-fails') needMatch.push(k);
    fonts[k] = o;
  });
  { const fam = new Map(); [...seen].forEach(n => { const p = pbFamilyOf(n); if (p.family) fam.set(p.family.toLowerCase(), p.family); }); seen.clear(); fam.forEach(v => seen.add(v)); }   // v1.5.2: families

  // ---- colours: Paper, Text and Footer straight from the CSS ----
  const colours = {};
  const read = (sel, props, what) => { const r = pbRuleColour(rules, sel, props); return r ? { hex: r.hex, why: what + ' (' + r.sel + ' { ' + r.prop + ' })' } : null; };
  colours.paper = read(PB_PAPER_SEL, ['background-color', 'background'], 'Page background') || { hex: '#FFFFFF', why: 'The site sets no page background, so its pages show white.' };
  colours.text = read(PB_TEXT_SEL, ['color'], 'Body text colour') || { hex: '', why: 'The site sets no body text colour.' };
  colours.footer = read(PB_FOOTER_SEL, ['background-color', 'background'], 'Footer background') || { hex: '', why: 'No footer background found.' };

  // ---- brand colours and closest matches: one model call ----
  const cands = scoreColours(brandCss, (html.match(/style=["'][^"']*["']/gi) || []).join(';'), '');   // v1.5.1: brandCss
  const tm = html.match(/<meta[^>]+name=["']theme-color["'][^>]*content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*name=["']theme-color["']/i);
  const theme = tm ? normHex(tm[1]) : '';
  let logo = '';
  const jl = extractJsonLdOrg(html);
  const lg = jl && jl.logo ? (typeof jl.logo === 'string' ? jl.logo : (jl.logo.url || '')) : '';
  if (lg) { try { logo = new URL(lg, base).toString(); } catch {} }
  if (logo && /\.svg(\?|$)/i.test(logo)) logo = '';
  ['main', 'accent', 'highlight', 'accent2'].forEach(k => { colours[k] = { hex: '', why: '' }; });
  let evidence = '';
  const key = env.ANTHROPIC_API_KEY;
  if (!key) evidence = 'ANTHROPIC_API_KEY is not set, so brand colours and closest matches were not chosen.';
  else if (cands.length || logo || needMatch.length) {
    try {
      const sig = { cands, theme, logo, paper: colours.paper.hex,
        paid: needMatch.map(k => fonts[k].family), catalog: catalog.fonts.map(e => ({ family: e.family, class: e.class, roles: e.roles })) };
      const out = await askPublisherModel(key, env.BRAND_MODEL || BRAND_MODEL, sig);
      const okHex = h => { const n = normHex(h); return n && (sig.logo || n === theme || cands.some(c => c.hex === n)) ? n : ''; };
      ['main', 'accent', 'highlight', 'accent2'].forEach(k => { const c = (out.colours || {})[k] || {}; const hx = okHex(c.hex);
        colours[k] = { hex: hx, why: hx ? String(c.why || '').slice(0, 200) : (c.hex ? 'The suggested colour was not found on the site.' : String(c.why || 'Not found.').slice(0, 200)) }; });
      evidence = String(out.evidence || '').slice(0, 300);
      needMatch.forEach(k => { const f = fonts[k]; const m = (out.matches || {})[f.family] || {};
        const hit = catalog.fonts.find(e => String(e.family).toLowerCase() === String(m.family || '').toLowerCase());
        f.closest = hit ? hit.family : ''; f.closestWhy = hit ? String(m.why || '').slice(0, 160) : 'No catalogue font was offered.';
        f.label = f.label + ', closest match ' + (f.closest || 'none in the catalogue'); });
    } catch (e) {
      evidence = 'Brand colour model error: ' + ((e && e.message) || 'unknown');
      needMatch.forEach(k => { fonts[k].label = (fonts[k].status === 'paid' ? 'paid' : 'Google font that fails the tests') + ', closest match not chosen (model error)'; });
    }
  }
  return json({ ok:true, url: base.toString(), fonts, seen: [...seen].slice(0, 16), colours, evidence,
                catalog: { count: catalog.count, note: catalog.note } }, 200, allow);
}

// CSS rules with custom properties filled in: [{ sel, decl: { prop: value }, families, weight }]
function pbRules(css) {
  const clean = String(css || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@(?:import|charset|namespace)[^;{}]*;/gi, '');   // v1.5.1: statements before a rule
  const vars = {};
  (clean.match(/--[\w-]+\s*:\s*[^;{}]+/g) || []).forEach(d => { const i = d.indexOf(':'); vars[d.slice(0, i).trim()] = d.slice(i + 1).trim(); });
  const fill = (v, depth) => String(v || '').replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/g, (m, n, fb) => {
    const x = vars[n] != null ? vars[n] : (fb || ''); return depth > 3 ? x : fill(x, (depth || 0) + 1); });
  const rules = [];
  const re = /([^{}]+)\{([^{}]*)\}/g; let m;
  while ((m = re.exec(clean))) {
    const selAll = m[1].trim(); if (/^@/.test(selAll)) continue;
    const decl = {};
    m[2].split(';').forEach(p => { const i = p.indexOf(':'); if (i > 0) decl[p.slice(0, i).trim().toLowerCase()] = fill(p.slice(i + 1).replace(/!important/i, '').trim()); });
    let family = decl['font-family'] || '', weight = weightOf(decl['font-weight']);
    if (!family && decl.font) { const parts = decl.font.split('/').pop().split(/\s+(?=[^,]*$)/); family = parts[parts.length - 1]; if (!weight) { const w = decl.font.match(/\b(bold|[1-9]00)\b/i); if (w) weight = weightOf(w[1]); } }
    selAll.split(',').forEach(sel => rules.push({ sel: sel.trim(), decl, families: family ? familiesOf(family) : [], weight }));
  }
  return rules;
}
function pbPickFont(rules, selRx, g, heaviest) {
  for (const r of rules) {
    if (!selRx.test(r.sel) || !r.families.length) continue;
    const fam = r.families[0];
    let weight = r.weight;
    const gk = [...g.keys()].find(k => k.toLowerCase() === fam.toLowerCase());
    if (!weight && gk && g.get(gk).size) { const ws = [...g.get(gk)]; weight = heaviest ? Math.max(...ws) : (ws.includes(400) ? 400 : Math.min(...ws)); }
    return { family: fam, weight: weight || (heaviest ? HEAD_WEIGHT_DEFAULT : BODY_WEIGHT_DEFAULT), from: 'css' };
  }
  return null;
}
// The last rule (the one the page shows) whose single selector matches and sets one of props to a colour.
function pbRuleColour(rules, selRx, props) {
  let hit = null;
  for (const r of rules) {
    if (!selRx.test(r.sel)) continue;
    for (const p of props) {
      const v = r.decl[p]; if (!v) continue;
      const c = (v.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\([^)]*\)/i) || [])[0];
      const hx = c ? normHex(c) : (/^(white)$/i.test(v.trim()) ? '#FFFFFF' : /^(black)$/i.test(v.trim()) ? '#000000' : '');
      if (hx) { hit = { hex: hx, sel: r.sel, prop: p }; break; }
    }
  }
  return hit;
}

async function askPublisherModel(key, model, sig) {
  const system =
    'You read a local print publisher\'s website and propose its brand for a weekly email newsletter. ' +
    'COLOURS: choose four. MAIN is the strongest brand colour, used for the nameplate and headlines on the page background, so it must be dark enough to read on it. ' +
    'ACCENT is the second brand colour (rules, badges). HIGHLIGHT is a lively colour for small flags and bands. ACCENT2 is a further brand colour if the site has one, else "". ' +
    'Choose only colours in the CANDIDATES list, the theme-color, or plainly visible in the LOGO. Never invent one. Ignore template or plugin defaults (a stock link blue used once). ' +
    'For each colour give a short "why" saying where it came from. ' +
    'FONTS: for each name in PAID (fonts the platform cannot load), choose the closest font from CATALOG by look (serif or sans-serif first, then proportions and mood), and say why in under 15 words. ' +
    'Reply with JSON only: {"colours":{"main":{"hex":"#RRGGBB","why":"..."},"accent":{...},"highlight":{...},"accent2":{...}},"matches":{"<paid name>":{"family":"<CATALOG family>","why":"..."}},"evidence":"one sentence"}';
  const text =
    'Page background: ' + (sig.paper || 'unknown') + '\n' + (sig.theme ? 'theme-color: ' + sig.theme + '\n' : '') +
    'CANDIDATES (non-neutral colours from the site CSS, strongest first):\n' + JSON.stringify(sig.cands) + '\n' +
    'PAID: ' + JSON.stringify(sig.paid) + '\nCATALOG: ' + JSON.stringify(sig.catalog) + '\n' +
    (sig.logo ? 'The LOGO image is attached.' : 'No logo image is available.');
  const content = [];
  if (sig.logo) content.push({ type: 'image', source: { type: 'url', url: sig.logo } });
  content.push({ type: 'text', text });
  let res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: PB_MAX_TOKENS, system, messages: [{ role: 'user', content }] }) });
  if (!res.ok && sig.logo) {   // a logo the API cannot fetch: try once without it
    res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: PB_MAX_TOKENS, system, messages: [{ role: 'user', content: [{ type: 'text', text: text.replace('The LOGO image is attached.', 'No logo image is available.') }] }] }) });
    sig.logo = '';
  }
  if (!res.ok) { let why = ''; try { const e = await res.json(); why = (e && e.error && e.error.message) || ''; } catch {} throw new Error('HTTP ' + res.status + (why ? ': ' + why.slice(0, 120) : '')); }
  const data = await res.json();
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error(data.stop_reason === 'max_tokens' ? 'reply cut short (' + PB_MAX_TOKENS + ' tokens)' : 'no JSON in reply: ' + txt.slice(0, 80));
  try { return JSON.parse(txt.slice(a, b + 1)); } catch { throw new Error('bad JSON in reply: ' + txt.slice(0, 80)); }
}

// ── v1.5.2 · font names: one check for every source (website, print PDF, page picture, interview) ─────────────
// A name as a source gives it ("LibreBaskerville-Italic", "ABCDEF+PlayfairDisplay-Bold", "Libre Baskerville",
// "ButtercupSample") is turned into its family ("Libre Baskerville", "Playfair Display", "Buttercup") and its face
// ({ weight: 400, italic: true }), then checked against the font catalogue through the Data Worker.
const PB_FACE_WORDS = { thin: 100, hairline: 100, extralight: 200, ultralight: 200, light: 300, regular: 400, normal: 400, book: 400,
  medium: 500, semibold: 600, demibold: 600, bold: 700, extrabold: 800, ultrabold: 800, black: 900, heavy: 900 };   // HC-P-TB1-8
const PB_ITALIC_WORDS = ['italic', 'it', 'oblique', 'ital'];
const PB_DROP_WORDS = ['psmt', 'ps', 'mt', 'std', 'lt', 'ot', 'web', 'webfont', 'variable', 'vf'];           // file-name noise, HC-P-TB1-8
const PB_DEMO_WORDS = ['sample', 'demo', 'trial', 'personaluse', 'personal', 'free'];                         // a demo copy of a paid font
function pbFamilyOf(raw) {
  let s = String(raw == null ? '' : raw).trim().replace(/^["']|["']$/g, '');
  s = s.replace(/^[A-Z]{6}\+/, '');                                       // PDF subset prefix ABCDEF+
  s = s.replace(/\.(woff2?|ttf|otf|eot)$/i, '');
  // split CamelCase into words, keeping runs of capitals (IBMPlexSans -> IBM Plex Sans)
  const spaced = s.replace(/[-_]+/g, ' ').replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim();
  const words = spaced.split(' ');
  let weight = 0, italic = false, demo = false;
  // strip trailing style, noise and demo words; a joined word such as "BoldItalic" is split above
  while (words.length > 1) {
    const w = words[words.length - 1].toLowerCase();
    if (PB_FACE_WORDS[w]) {
      words.pop();
      const pre = words.length > 1 ? words[words.length - 1].toLowerCase() : '';   // Semi Bold, Extra Bold, Extra Light
      const joined = ['extra', 'ultra', 'semi', 'demi'].includes(pre) ? PB_FACE_WORDS[pre + w] : 0;
      if (joined) words.pop();
      if (!weight) weight = joined || PB_FACE_WORDS[w];
      continue;
    }
    if (PB_ITALIC_WORDS.includes(w)) { italic = true; words.pop(); continue; }
    if (PB_DROP_WORDS.includes(w)) { words.pop(); continue; }
    if (PB_DEMO_WORDS.includes(w)) { demo = true; words.pop(); continue; }
    break;
  }
  // a second pass for joined faces like "SemiBold" that split into "Semi Bold" (handled) or "Extrabold" (handled)
  const family = words.join(' ').replace(/\s+/g, ' ').trim();
  return { asked: String(raw == null ? '' : raw), family, weight: weight || 400, italic, demo };
}
// names: [string]; opts.match: also choose the closest catalogue font for any that cannot be used (one model call)
async function fontNamesCheck(env, names, opts) {
  const o = opts || {};
  const catalog = { count: 0, fonts: [], note: '' };
  const parsed = (names || []).map(pbFamilyOf).filter(p => p.family);
  const families = new Map();   // family key -> { family, faces: [], asked: [], demo }
  parsed.forEach(p => { const k = p.family.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!families.has(k)) families.set(k, { family: p.family, faces: [], asked: [], demo: false });
    const f = families.get(k); f.asked.push(p.asked); f.demo = f.demo || p.demo;
    const face = p.weight + (p.italic ? 'i' : ''); if (!f.faces.includes(face)) f.faces.push(face); });
  const out = [];
  if (!env.DATA || typeof env.DATA.fetch !== 'function') {
    catalog.note = 'The DATA service binding (to ix-issue-data) is not set on extract-client, so no font can be checked against the catalogue.';
    families.forEach(f => out.push(Object.assign({}, f, { status: 'unchecked', label: 'not checked: ' + catalog.note })));
    return { fonts: out, catalog };
  }
  try { const r = await env.DATA.fetch(new Request('https://ix-issue-data/fonts')); const j = await r.json(); catalog.fonts = (j && j.fonts) || []; catalog.count = catalog.fonts.length; if (j && j.note) catalog.note = j.note; }
  catch (e) { catalog.note = 'The font catalogue could not be read (' + ((e && e.message) || e) + ').'; }
  await Promise.all([...families.values()].map(async f => {
    let c = {};
    try { const r = await env.DATA.fetch(new Request('https://ix-issue-data/fonts-check?family=' + encodeURIComponent(f.family))); c = await r.json(); }
    catch (e) { c = { error: (e && e.message) || String(e) }; }
    const row = Object.assign({}, f);
    if (c.inCatalog) { row.family = c.catalogEntry.family; row.status = 'in-catalogue'; row.label = 'in catalogue'; row.entry = c.catalogEntry; }
    else if (c.passes) { row.family = c.family || f.family; row.status = 'google-can-add'; row.label = 'free Google font, can add'; row.entry = c.entry; row.tests = c.tests; }
    else if (c.tests && c.tests.length && c.tests[0].test === 'google' && c.tests[0].pass) { row.family = c.family || f.family; row.status = 'google-fails'; row.tests = c.tests; row.label = 'Google font that fails the tests'; }
    else if (c.tests) { row.status = 'paid'; row.tests = c.tests; row.label = 'paid' + (f.demo ? ' (the site uses a demo copy)' : ''); }
    else { row.status = 'unchecked'; row.label = 'not checked: ' + (c.error || 'no answer'); }
    out.push(row);
  }));
  out.sort((a, b) => (names || []).findIndex(n => a.asked.includes(n)) - (names || []).findIndex(n => b.asked.includes(n)));
  if (o.match) {
    const need = out.filter(r => r.status === 'paid' || r.status === 'google-fails');
    if (need.length && catalog.fonts.length && env.ANTHROPIC_API_KEY) {
      try {
        const m = await askClosestFonts(env.ANTHROPIC_API_KEY, env.BRAND_MODEL || BRAND_MODEL, need.map(r => r.family), catalog.fonts);
        need.forEach(r => { const x = (m || {})[r.family] || {}; const hit = catalog.fonts.find(e => String(e.family).toLowerCase() === String(x.family || '').toLowerCase());
          r.closest = hit ? hit.family : ''; r.closestWhy = hit ? String(x.why || '').slice(0, 160) : 'No catalogue font was offered.';
          r.label += ', closest match ' + (r.closest || 'none in the catalogue'); });
      } catch (e) { need.forEach(r => { r.label += ', closest match not chosen (model error: ' + ((e && e.message) || e) + ')'; }); }
    }
  }
  return { fonts: out, catalog };
}
async function askClosestFonts(key, model, paid, catalogFonts) {
  const system = 'For each font name in PAID (fonts the platform cannot load), choose the closest font from CATALOG by look ' +
    '(serif or sans-serif first, then proportions and mood), and say why in under 15 words. Choose only CATALOG families. ' +
    'Reply with JSON only: {"<paid name>":{"family":"<CATALOG family>","why":"..."}}';
  const text = 'PAID: ' + JSON.stringify(paid) + '\nCATALOG: ' + JSON.stringify(catalogFonts.map(e => ({ family: e.family, class: e.class, roles: e.roles })));
  const res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: 600, system, messages: [{ role: 'user', content: [{ type: 'text', text }] }] }) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('no JSON in reply');
  return JSON.parse(txt.slice(a, b + 1));
}
// POST /font-names { names: [..] } → { ok, fonts: [{ asked: [..], family, faces, demo, status, label, entry?, closest?, closestWhy?, tests? }], catalog }
async function fontNamesRoute(body, env, allow) {
  const names = Array.isArray(body && body.names) ? body.names.filter(n => typeof n === 'string' && n.trim()).slice(0, 40) : [];
  if (!names.length) return json({ ok:false, error:'Send { names: ["Font name", ...] }' }, 400, allow);
  const r = await fontNamesCheck(env, names, { match: true });
  return json({ ok:true, fonts: r.fonts, catalog: { count: r.catalog.count, note: r.catalog.note } }, 200, allow);
}


// ── v1.6.0 · POST /site-pictures · the customer website's pictures (Ad Maker S11b) ─────────────────────
const SP_PAGE_WORDS = /\b(about|about-us|our-story|who-we-are|team|our-team|staff|our-staff|people|meet|meet-the-team|gallery|galleries|photos|photo-gallery|portfolio|our-work|projects)\b/i;   // HC-W-AMS11B-2
const SP_SKIP_PATH = /\/(blog|blogs|news|post|posts|article|articles|category|categories|tag|tags|press|events?|author|feed|wp-json|cart|checkout|account|login)(\/|$)|\/\d{4}\/\d{2}\//i;   // HC-W-AMS11B-2
const SP_MAX_PAGES = 6, SP_MIN_BYTES = 12000, SP_MIN_SIDE = 160, SP_MAX_BYTES = 5000000, SP_MAX_MODEL = 30, SP_MAX_KEEP = 24, SP_MAX_TOKENS = 4000;   // HC-W-AMS11B-3
const SP_SKIP_IMG = /(sprite|icon|favicon|logo|pixel|spacer|blank|loader|spinner|badge|placeholder|avatar-default|gravatar|emoji|arrow|chevron|social|facebook|instagram|twitter|linkedin|youtube|tiktok|pinterest|yelp|google-?review|bbb|payment|visa|mastercard)/i;

async function spFetch(url, accept, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms || 9000);
  try { return await fetch(url, { headers: { 'User-Agent': UA, 'Accept': accept }, redirect: 'follow', signal: ctl.signal }); }
  finally { clearTimeout(t); }
}
function spHost(h) { return String(h || '').toLowerCase().replace(/^www\./, ''); }
function spAttr(tag, name) { const m = tag.match(new RegExp('\\b' + name + '\\s*=\\s*("([^"]*)"|\'([^\']*)\')', 'i')); return m ? decodeEntities(m[2] != null ? m[2] : m[3]) : ''; }
function spText(html) { return decodeEntities(String(html || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); }
function spBestSrc(tag) {
  const ss = spAttr(tag, 'srcset') || spAttr(tag, 'data-srcset');
  if (ss) {
    let best = '', bw = -1;
    ss.split(',').forEach(part => { const bits = part.trim().split(/\s+/); const w = parseFloat((bits[1] || '').replace(/[^\d.]/g, '')) || 0; if (bits[0] && w >= bw) { bw = w; best = bits[0]; } });
    if (best) return best;
  }
  return spAttr(tag, 'data-src') || spAttr(tag, 'data-lazy-src') || spAttr(tag, 'data-original') || spAttr(tag, 'src');
}
function spPageLinks(html, base) {
  const out = []; const seen = new Set();
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi; let m;
  while ((m = re.exec(html))) {
    const href = spAttr('<a ' + m[1] + '>', 'href'); if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) continue;
    let u; try { u = new URL(href, base); } catch { continue; }
    if (spHost(u.hostname) !== spHost(base.hostname) || !/^https?:$/.test(u.protocol)) continue;
    u.hash = ''; const key = u.origin + u.pathname.replace(/\/$/, '');
    if (seen.has(key) || u.pathname === '/' || u.pathname === '' || SP_SKIP_PATH.test(u.pathname)) continue;
    const words = spText(m[2]).slice(0, 80);
    if (!SP_PAGE_WORDS.test(u.pathname.replace(/[_\/]/g, ' ').replace(/-/g, '-')) && !SP_PAGE_WORDS.test(words.toLowerCase().replace(/\s+/g, '-'))) continue;
    seen.add(key); out.push(u.toString());
  }
  return out.slice(0, SP_MAX_PAGES);
}
// v1.7.4 (7 Dec 2026, Ad Maker Build S11d) — A PICTURE BEHIND AN IMAGE RESIZER IS READ AT ITS REAL SIZE. Found on Ed
//   Kalpagian Insurance Agency: Ed's own portrait is shown through a resizer at 100 pixels wide (ephemera.mirus.io/imgr/
//   100x0/https://storage.googleapis.com/...), with the original file's address inside it, and was skipped as too small.
//   An address that carries another full address (in its path, or as url=/src=/image= in its query) is now read from the
//   inner address, and its width and height on the page no longer rule it out (the file's own size still does). The home
//   page's share picture (og:image) is a candidate too, unwrapped the same way. Nothing else changed.
function spUnwrap(u) {   // the original behind an image resizer, or null
  const p = u.pathname + u.search, m = p.match(/\/(https?:\/\/.+)$/i) || p.match(/\/(https?%3A%2F%2F.+)$/i);
  let inner = m ? m[1] : '';
  if (!inner) for (const k of ['url', 'src', 'image', 'img', 'u']) { const v = u.searchParams.get(k); if (v && /^https?:\/\//i.test(v)) { inner = v; break; } }
  if (!inner) return null;
  try { if (/%3A%2F%2F/i.test(inner)) inner = decodeURIComponent(inner); const x = new URL(inner); return /^https?:$/.test(x.protocol) && !isBlockedHost(x.hostname) ? x : null; } catch { return null; }
}
function spOgImage(html, pageUrl) {   // v1.7.4: the page's share picture
  const t = (html.match(/<meta\b[^>]*(?:property|name)\s*=\s*["']og:image["'][^>]*>/i) || [])[0]; if (!t) return null;
  const raw = spAttr(t, 'content'); if (!raw) return null;
  let u; try { u = new URL(raw.trim(), pageUrl); } catch { return null; }
  u = spUnwrap(u) || u; if (!/^https?:$/.test(u.protocol) || isBlockedHost(u.hostname) || /\.(svg|gif|ico)(\?|$)/i.test(u.pathname) || SP_SKIP_IMG.test(u.pathname)) return null;
  const title = (html.match(/<meta\b[^>]*(?:property|name)\s*=\s*["']og:title["'][^>]*>/i) || [])[0];
  return { src: u.toString(), alt: 'The page\u2019s share picture' + (title ? ': ' + spAttr(title, 'content').slice(0, 120) : ''), near: '' };
}
function spImages(html, pageUrl) {
  const out = []; const re = /<img\b[^>]*>/gi; let m;
  while ((m = re.exec(html))) {
    const tag = m[0]; const raw = spBestSrc(tag); if (!raw || /^data:/i.test(raw)) continue;
    let u; try { u = new URL(raw.trim(), pageUrl); } catch { continue; }
    const inner = spUnwrap(u); if (inner) u = inner;   // v1.7.4
    if (!/^https?:$/.test(u.protocol) || isBlockedHost(u.hostname)) continue;
    const alt = spAttr(tag, 'alt'), title = spAttr(tag, 'title'), cls = spAttr(tag, 'class') + ' ' + spAttr(tag, 'id');
    if (/\.(svg|gif|ico)(\?|$)/i.test(u.pathname) || SP_SKIP_IMG.test(u.pathname + ' ' + cls + ' ' + alt)) continue;
    const w = parseInt(spAttr(tag, 'width'), 10) || 0, h = parseInt(spAttr(tag, 'height'), 10) || 0;
    if (!inner && ((w && w < SP_MIN_SIDE) || (h && h < SP_MIN_SIDE))) continue;   // v1.7.4: a resized copy's page size says nothing about the file
    const before = spText(html.slice(Math.max(0, m.index - 600), m.index)).slice(-160);
    const after = spText(html.slice(m.index + tag.length, m.index + tag.length + 900)).slice(0, 260);
    out.push({ src: u.toString(), alt: (alt || title).slice(0, 160), near: (before + ' | ' + after).slice(0, 420) });
  }
  const og = spOgImage(html, pageUrl); if (og && !out.some(o => o.src.replace(/[?#].*$/, '') === og.src.replace(/[?#].*$/, ''))) out.push(og);   // v1.7.4
  return out;
}
// v1.7.3 (7 Dec 2026, Ad Maker Build S11d) — THE PICTURES WE DOWNLOADED ARE THE ONES THE MODEL SEES. Found on Ed Kalpagian
//   Insurance Agency: the picture model was given each picture's web address and fetched it again itself; that site lets
//   this Worker in and turned the model away ("Unable to download the file"), and one refused picture failed the whole read.
//   Each picture checked here is now sent as its own bytes (up to SP_B64_MAX each, SP_B64_BUDGET in all); any beyond that
//   go as an address, and if the model still cannot download one, the read is asked again without those. Nothing else changed.
const SP_B64_MAX = 3500000, SP_B64_BUDGET = 18000000;   // HC-W-AMS11D-3 · bytes before base64; the model takes 5 MB per image, 32 MB per request
function spB64(buf) { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
async function spProbe(c) {
  try {
    const r = await spFetch(c.src, 'image/*', 8000);
    if (!r.ok) return null;
    const type = String(r.headers.get('content-type') || '').toLowerCase().split(';')[0].trim();
    if (!/^image\/(jpeg|jpg|png|webp)$/.test(type)) { try { r.body && r.body.cancel(); } catch {} return null; }
    const buf = await r.arrayBuffer();
    if (buf.byteLength < SP_MIN_BYTES || buf.byteLength > SP_MAX_BYTES) return null;
    return Object.assign({}, c, { src: r.url || c.src, bytes: buf.byteLength, type: type === 'image/jpg' ? 'image/jpeg' : type, buf: buf.byteLength <= SP_B64_MAX ? buf : null });   // v1.7.3: keep the bytes
  } catch { return null; }
}
// v1.7.2 (7 Dec 2026, Ad Maker Build S11d) — A SLOW WEBSITE IS WAITED FOR. Found on Ed Kalpagian Insurance Agency
//   (edkalpagian.com loads in a browser; the picture read said "could not be reached" while the colours read, which has no
//   time limit, got through). The home page now gets 25 seconds and one more try (with or without www.) before giving up,
//   and the answer says which it was: too slow, refused (HTTP status), or not reached. Nothing else changed.
async function sitePictures(body, env, allow) {
  const raw = String((body && body.url) || '').trim();
  if (!raw) return json({ ok:false, error:'Missing url' }, 400, allow);
  let u;
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { return json({ ok:false, error:'Invalid URL' }, 400, allow); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return json({ ok:false, error:'URL must be http(s)' }, 400, allow);
  if (isBlockedHost(u.hostname)) return json({ ok:false, error:'Host not allowed' }, 400, allow);
  const key = env.ANTHROPIC_API_KEY; if (!key) return json({ ok:false, error:'ANTHROPIC_API_KEY not configured' }, 500, allow);
  let home, homeUrl;
  { const alt = new URL(u.toString()); alt.hostname = /^www\./i.test(alt.hostname) ? alt.hostname.slice(4) : 'www.' + alt.hostname;   // v1.7.2
    let why = 'The website could not be reached', got = null;
    for (const t of [u, alt]) {
      try { const r = await spFetch(t.toString(), 'text/html,*/*', 25000); if (!r.ok) { why = 'The website refused the read (HTTP ' + r.status + ')'; continue; } got = r; break; }
      catch (e) { why = e && e.name === 'AbortError' ? 'The website was too slow to answer (over 25 seconds)' : 'The website could not be reached'; }
    }
    if (!got) return json({ ok:false, error: why }, 502, allow);
    home = await got.text(); homeUrl = new URL(got.url || u.toString()); }
  const titleOf = h => decodeEntities(((h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim()).slice(0, 120);
  const pages = [{ url: homeUrl.toString(), title: titleOf(home), html: home }];
  const more = await Promise.all(spPageLinks(home, homeUrl).map(async p => { try { const r = await spFetch(p, 'text/html,*/*', 9000); if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) return null; const h = await r.text(); return { url: r.url || p, title: titleOf(h), html: h }; } catch { return null; } }));
  more.forEach(p => { if (p && !pages.some(q => q.url === p.url)) pages.push(p); });
  const cands = []; const seen = new Set();
  pages.forEach(p => spImages(p.html, p.url).forEach(c => { const k = c.src.replace(/[?#].*$/, ''); if (seen.has(k)) return; seen.add(k); cands.push(Object.assign(c, { page: p.url })); }));
  const seenN = cands.length;
  const probed = [];
  for (let i = 0; i < cands.length && probed.length < SP_MAX_MODEL; i += 6) {
    (await Promise.all(cands.slice(i, i + 6).map(spProbe))).forEach(x => { if (x && probed.length < SP_MAX_MODEL) probed.push(x); });
  }
  const outPages = pages.map(p => ({ url: p.url, title: p.title }));
  if (!probed.length) return json({ ok:true, url: homeUrl.toString(), pages: outPages, pictures: [], seen: seenN, dropped: seenN, model: '' }, 200, allow);
  const model = env.SITE_MODEL || env.BRAND_MODEL || BRAND_MODEL;
  let picks;
  let budget = SP_B64_BUDGET; probed.forEach(c => { if (c.buf && c.buf.byteLength <= budget) { c.b64 = spB64(c.buf); budget -= c.buf.byteLength; } c.buf = null; });   // v1.7.3
  try { picks = await askSiteModel(key, model, homeUrl, probed); }
  catch (e) {
    if (!/download/i.test(String(e && e.message)) || !probed.some(c => !c.b64)) return json({ ok:false, error:'The picture model failed: ' + ((e && e.message) || 'unknown') }, 502, allow);
    const sent = probed.filter(c => c.b64);   // v1.7.3: ask again with the pictures we hold the bytes of
    try { const again = await askSiteModel(key, model, homeUrl, sent); picks = again.map(p => Object.assign({}, p, { i: probed.indexOf(sent[Number(p && p.i)]) })); }
    catch (e2) { return json({ ok:false, error:'The picture model failed: ' + ((e2 && e2.message) || 'unknown') }, 502, allow); }
  }
  const pictures = [];
  (picks || []).forEach(p => {
    const c = probed[Number(p && p.i)]; if (!c || !p.keep || pictures.some(x => x.src === c.src) || pictures.length >= SP_MAX_KEEP) return;
    const person = p.person && String(p.person.name || '').trim() ? { name: String(p.person.name).trim().slice(0, 80), job: String(p.person.job || '').trim().slice(0, 80) } : null;
    pictures.push({ src: c.src, page: c.page, alt: c.alt, kind: ['person', 'team', 'place', 'work', 'product', 'other'].indexOf(p.kind) > -1 ? p.kind : 'other', label: String(p.label || '').trim().slice(0, 60) || 'Picture', person, bytes: c.bytes, type: c.type });
  });
  return json({ ok:true, url: homeUrl.toString(), pages: outPages, pictures, seen: seenN, dropped: seenN - pictures.length, model }, 200, allow);
}
async function askSiteModel(key, model, home, cands) {
  const system =
    'You sort the pictures found on a small local business\u2019s website, for building that business\u2019s newsletter ads. ' +
    'Each picture comes with the page it is on, its alt text and the words near it. ' +
    'KEEP a picture when an ad could use it: a real person who works there, the team, the shop or place, their work, their products. ' +
    'DROP stock-looking filler, logos, icons, screenshots, maps, graphics made of words, adverts for other companies, and near-duplicates (keep the best one). ' +
    'Keep at most ' + SP_MAX_KEEP + '. ' +
    'kind is one of person, team, place, work, product, other. kind is person ONLY for one person alone in the picture, a portrait or headshot facing the camera; a person with anyone else (a patient, a client, colleagues) is work or team. ' +
    'label is 2 to 6 plain words saying what it shows (for a person alone: their name if known, else "Staff member"; for a named person in a scene, say who and what, e.g. "Emma Durazzo with a patient"). ' +
    'person: ONLY when the page\u2019s own words (alt text or nearby words) name the main person in the picture, give {"name":"...","job":"..."} with the job title if those words say it, else "" (also for a named person in a scene). ' +
    'Never guess a name from a face or from the business name. If unsure, person is null. ' +
    'Reply with JSON only: {"pictures":[{"i":0,"keep":true,"kind":"person","label":"...","person":{"name":"...","job":"..."}|null}]}, one entry per picture, in order.';
  const content = [{ type: 'text', text: 'Website: ' + home.toString() + '\nPictures follow, each after its note.' }];
  cands.forEach((c, i) => {
    content.push({ type: 'text', text: 'Picture ' + i + ' · page ' + c.page + (c.alt ? ' · alt: ' + c.alt : '') + (c.near ? ' · words near it: ' + c.near : '') });
    content.push({ type: 'image', source: c.b64 ? { type: 'base64', media_type: c.type, data: c.b64 } : { type: 'url', url: c.src } });   // v1.7.3: our bytes first
  });
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: SP_MAX_TOKENS, system, messages: [{ role: 'user', content }] })
  });
  if (!res.ok) { let why = ''; try { const e = await res.json(); why = (e && e.error && e.error.message) || ''; } catch {} throw new Error('HTTP ' + res.status + (why ? ': ' + why.slice(0, 160) : '')); }
  const data = await res.json();
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim().replace(/^```json\s*/i, '').replace(/```\s*$/i, '');
  const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error(data.stop_reason === 'max_tokens' ? 'reply cut short' : 'no JSON in reply: ' + txt.slice(0, 80));
  let j; try { j = JSON.parse(txt.slice(a, b + 1)); } catch { throw new Error('bad JSON in reply: ' + txt.slice(0, 80)); }
  return Array.isArray(j.pictures) ? j.pictures : [];
}

// ── v1.7.0 · POST /sent-pictures · files a customer sends on its "Send us your pictures" page (Ad Maker S11d) ─────
// { business, files: [{ i, name, type, b64 }] } → { ok, pictures: [{ i, kind: logo|person|picture, label, person: { name, job } | null }], model }
// One model call for the batch. b64 is a small copy the page made (the original goes to Uploadcare untouched).
const SENT_MAX_FILES = 12, SENT_MAX_B64 = 2800000, SENT_MAX_TOKENS = 1500;   // HC-W-AMS11D-2
async function sentPictures(body, env, allow) {
  const key = env.ANTHROPIC_API_KEY; if (!key) return json({ ok:false, error:'ANTHROPIC_API_KEY not configured' }, 500, allow);
  const business = String((body && body.business) || '').trim().slice(0, 120);
  const files = (Array.isArray(body && body.files) ? body.files : []).filter(f => f && typeof f.b64 === 'string' && f.b64.length > 100 && f.b64.length <= SENT_MAX_B64 && /^image\/(jpeg|png|webp|gif)$/.test(String(f.type || ''))).slice(0, SENT_MAX_FILES);
  if (!files.length) return json({ ok:false, error:'Send { business, files: [{ i, name, type, b64 }] } with at least one jpeg, png, webp or gif.' }, 400, allow);
  const model = env.SITE_MODEL || env.BRAND_MODEL || BRAND_MODEL;
  const system =
    'A small local business is sending files to the local publisher who makes its newsletter ads. Sort each file. ' +
    'kind is one of: logo (the business’s own logo or wordmark, alone), person (one person alone, facing the camera: a headshot or portrait; a person with anyone else is a picture), picture (anything else: the team, the place, their work, a product). ' +
    'label: 2 to 6 plain words saying what it shows, written for the business owner to check (for example "Logo", "Owner at the front desk", "Kitchen with island", "Team outside the shop"). ' +
    'person: ONLY when kind is person AND the person’s name is written in the picture itself (a caption, a name tag, a sign) or in the file name, give {"name":"...","job":"..."} with the job title only if it is written there too, else "". ' +
    'Never guess a name from a face or from the business name. Otherwise person is null. ' +
    'Reply with JSON only: {"pictures":[{"i":0,"kind":"picture","label":"...","person":null}]}, one entry per file, in order.';
  const content = [{ type: 'text', text: 'Business: ' + (business || 'unknown') + '\nFiles follow, each after its note.' }];
  files.forEach((f, n) => {
    content.push({ type: 'text', text: 'File ' + (f.i != null ? f.i : n) + ' · file name: ' + String(f.name || '').slice(0, 140) });
    content.push({ type: 'image', source: { type: 'base64', media_type: f.type, data: f.b64 } });
  });
  let res;
  try { res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: SENT_MAX_TOKENS, system, messages: [{ role: 'user', content }] }) }); }
  catch (e) { return json({ ok:false, error:'The picture model could not be reached' }, 502, allow); }
  if (!res.ok) { let why = ''; try { const e = await res.json(); why = (e && e.error && e.error.message) || ''; } catch {} return json({ ok:false, error:'The picture model failed: HTTP ' + res.status + (why ? ': ' + why.slice(0, 160) : '') }, 502, allow); }
  const data = await res.json();
  const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim().replace(/^```json\s*/i, '').replace(/```\s*$/i, '');
  let j = null; const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
  if (a > -1 && b > a) { try { j = JSON.parse(txt.slice(a, b + 1)); } catch { j = null; } }
  if (!j || !Array.isArray(j.pictures)) return json({ ok:false, error:'The picture model gave no list: ' + txt.slice(0, 200) }, 502, allow);
  const ids = files.map((f, n) => (f.i != null ? f.i : n));
  const pictures = j.pictures.filter(p => p && ids.some(x => String(x) === String(p.i))).map(p => {
    const kind = ['logo', 'person', 'picture'].indexOf(p.kind) > -1 ? p.kind : 'picture';
    const person = kind === 'person' && p.person && String(p.person.name || '').trim() ? { name: String(p.person.name).trim().slice(0, 80), job: String(p.person.job || '').trim().slice(0, 80) } : null;
    return { i: p.i, kind, label: String(p.label || '').trim().slice(0, 80) || (kind === 'logo' ? 'Logo' : 'Picture'), person };
  });
  return json({ ok:true, pictures, model }, 200, allow);
}
