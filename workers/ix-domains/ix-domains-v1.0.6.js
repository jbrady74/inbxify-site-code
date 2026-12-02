// ix-domains-v1.0.6.js
// v1.0.6 (2 Dec 2026, Local Domains S2c): THE DOMAIN LIST HAS ITS OWN 60-SECOND CLOCK.
//   Jeff, 2 Dec: a switch flip or Search Console change must show within a minute or two of publishing (his 29 Oct
//   rule: no standing delay after a CMS publish). The domain list (/domains: which title owns a hostname, Site Domain
//   Live, Search Console File) is now kept domainsSeconds (default 60) in each Worker copy and location; page owners
//   and sitemaps keep cacheSeconds (300) as before. With ix-issue-data v1.0.238 (a TITLES publish renews /domains in
//   every location), a published change reaches every title domain in about two minutes.
//   IX_CONFIG may set "domainsSeconds" (10 to 600); no setting change is needed. /health says 1.0.6.
//   HARDCODING (provisional): HC-P-LD2c-2 the default domainsSeconds 60.
//
// v1.0.5 header follows.
// v1.0.5 (2 Dec 2026, Local Domains S2c): A TRUE 5-MINUTE CLOCK, AND A FRESH READ WHEN GOOGLE ASKS FOR ITS FILE.
//   The S2 lesson: switch-on and the Search Console file waited up to ~20 minutes at a far Cloudflare location.
//   1 · The Data Worker reads this Worker keeps (the domain list, /site owners, sitemaps) now expire cacheSeconds after
//       they were FETCHED, everywhere. Until v1.0.4 a Worker copy that took the list from the location's edge cache
//       stamped it "fetched now", so a copy 4 min 59 s old could live another 5 minutes in each Worker copy. The
//       fetch time now travels with the edge-cache copy (header X-IX-At), and the edge copy itself is kept only for the
//       time it has left.
//   2 · A request for a Google verification file (/google<hex>.html) on a title domain that does not match the
//       title's stored "Search Console File" reads the domain list again with ?fresh=1 before answering (at most
//       once a minute per Worker copy), so Verify works as soon as the TITLES field is published. A google file that
//       still does not match answers 404 (was: a 302 to www.inbxify.com). Only the stored name is ever answered.
//   3 · GET /staff/domains (for Quill's Title domains panel, quill-onboarding v1.0.0) also answers publishers[]: each
//       publisher's Turnstile widgets with name and how many domains each holds (of 10), per title publisherId, and
//       readAt. Read-only, as before.
//   Still to know: the Data Worker keeps its own copy of /domains (its cacheSeconds, plus one stale answer while it
//   rebuilds). A change in Webflow can therefore take this Worker's 5 minutes plus the Data Worker's period to show.
//   Nothing else changed. /health says 1.0.5.
//
// v1.0.4 header follows.
// v1.0.4 (1 Dec 2026, Local Domains S2b): PAGES STREAM; THE OWNER IS READ FROM THE ADDRESS.
//   Jeff's timing, 1 Dec: an article on www.wyckoffliving.com took 2.0 s to its first byte, against 0.55 s through
//   www.inbxify.com. v1.0.3 waited for Webflow's whole page (about 1.5 s) before sending anything, because it read the
//   owner from the page's #ix-page tag. Now, for the four page types whose address names the item (an article, an
//   issue, a title home, a franchise page), the owner question goes to /site AT THE SAME TIME as the page is fetched,
//   and the page then streams to the reader as Webflow sends it; the canonical, og:url, structured data, sponsored
//   links and relative links are still written on the way. Directory and Past Issues pages (whose address does not
//   name the title) keep the v1.0.3 way. The same applies to inbxify.com title pages.
//   HARDCODING (provisional): HC-P-LD2-8 ADDRESS_KINDS, the path of each page type (ix-issue-data ARCHIVE_PATHS; the
//   franchise path still comes from /domains franchisePath).
//
// v1.0.3 header follows.
// v1.0.3 (1 Dec 2026, Local Domains S2b): ONE HOME PER PAGE. 301s FROM inbxify.com, SITEMAPS, SEARCH CONSOLE,
//   STRUCTURED DATA, SPONSORED LINKS, AND THE REGISTER DOMAIN ROUTE.
//
//   A · inbxify.com TITLE PAGES (new Workers routes, see DEPLOY below). A request for a title page on
//       www.inbxify.com or inbxify.com comes here. The page is fetched from the origin (same zone: it goes to Webflow
//       and runs no Worker, so there is no loop) and its owner read the S1 way (#ix-page, then /site).
//       · Owner's TITLES "Site Domain Live" on: 301 to the same path and query on the owner's domain.
//         Cache-Control max-age=86400, so a mistake can be undone within a day (Google treats it as permanent).
//       · Otherwise the page is answered here (bare inbxify.com: 301 to www, one hop), with B's structured data and
//         sponsored links added. Nothing else on the page changes.
//       · Never redirected: ?edit (the Webflow Editor), ?ix-stay=1 (staff checks), anything but GET.
//       · Anything that goes wrong answers the origin page untouched (fetch as it came). A fault here can slow a
//         page, never break it.
//       · www.inbxify.com/sitemap.xml: Webflow's sitemap without the pages of live titles (their pages are on their
//         own domains now). With no live title it is passed through untouched.
//       · Every other *.inbxify.com host and path is passed straight through (was: only www and bare), so a
//         subdomain proxied later never gets "not set up" from the */* route.
//   B · ON EVERY TITLE PAGE THIS WORKER ANSWERS (title domain or inbxify.com):
//       · Article pages get schema.org NewsArticle structured data (JSON-LD) in <head>: headline, image, dates,
//         author (the byline's writers, else the business), the title as publisher, the canonical address, and for
//         a paid article the buyer as sponsor. Read from /site?article= (ix-issue-data v1.0.235 headline, published,
//         updated). Doug's list for Magnolia (1 Dec): structured data and the sponsored tag.
//       · Paid articles (and franchise-sponsored ones): every link in the page that leaves our sites gets
//         rel="sponsored noopener" (Google's rule for paid links). Links the page draws later in the browser are
//         ix-shell's (v1.0.31 tags clicks; it does not set rel).
//   C · TITLE DOMAINS (as v1.0.2, plus):
//       · "/" keeps its query: /?subscribe=true reaches the title home with ?subscribe=true (v1.0.2 dropped it).
//       · /sitemap.xml: the title's own sitemap, from ix-issue-data /sitemap-pages (every public page of the
//         title), on this domain.
//       · /robots.txt names it: Sitemap: https://<domain>/sitemap.xml.
//       · /<the TITLES "Search Console File">: answers google-site-verification: <file>. Only that one stored name;
//         no other google*.html is ever answered (anyone could otherwise claim the site).
//       · The franchise path comes from /domains franchisePath (retires HC-P-LD1-5), else /product-library/.
//   D · STAFF ROUTES (workers.dev address only; a Memberstack staff login, checked by ix-members /whoami through
//       the MEMBERS service binding; allowed origins only):
//       · GET  /staff/domains            every title with a Site Domain: the Cloudflare custom hostname (status,
//                                         certificate), its Turnstile widget (the title's own, or the platform one),
//                                         Site Domain Live, Search Console File. For Quill's Title domains panel.
//       · POST /staff/register {title}   for one title (TITLES slug): 1 adds the Cloudflare custom hostname
//                                         (HTTP certificate check, the S2a lesson), 2 puts the title's domain on its
//                                         publisher's Turnstile widget (a new widget when the publisher has none or
//                                         every one holds 10 domains), 3 keeps the site key and secret in IX_KV
//                                         (ts-title:<TITLES slug>, ts-secret:<site key>, ts-pub:<PUBLISHERS id>), and
//                                         reads each back. Running it again is safe: what exists is left as it is.
//                                         The Memberstack Live Mode domain stays a manual step (no API); the answer
//                                         says so.
//       The Cloudflare API token (CF_API_TOKEN) is a secret on this Worker; nobody keeps a copy.
//
//   DEPLOY (all switches ship off; with every Site Domain Live off nothing is redirected):
//     Settings > Variables and Secrets: CF_API_TOKEN (secret). IX_CONFIG gains "cloudflare": { "zoneId", "accountId" }
//       and "allowedOrigins".
//     Settings > Bindings: IX_KV = the same KV namespace ix-issue-data uses; MEMBERS = service binding to ix-members.
//     Workers Routes (inbxify.com zone), each -> ix-domains, for www.inbxify.com AND inbxify.com:
//       /titles/*  /nl/*  /articles-blog-posts/*  /archives/*  /find/*  /product-library/*  /local-calendar/*
//       /library-calendar-events/*  /real-estate-library/*  and /sitemap.xml
//     The path list now lives in two places (these routes and ix-issue-data's title paths, HC-P-LD1-1): HC-P-LD2-3.
//     This Worker also checks the path itself, so a route added by mistake changes nothing.
//
//   Built on v1.0.2. Its S1 behaviour on title domains is unchanged apart from C.
//   HARDCODING (provisional): HC-P-LD2-3 the route list above; HC-P-LD2-4 the 301's 86400 s max-age; HC-P-LD2-5 the
//   Turnstile limit of 10 domains per widget (Cloudflare Free) and the widget name "inbxify · <publisher> · <n>";
//   HC-P-LD2-2 the IX_KV key names (shared with ix-issue-data v1.0.235).
//
// v1.0.2 header follows.
// v1.0.2 (27 Nov 2026, Local Domains S1): A HOSTNAME NOT ON THE KEPT LIST IS LOOKED UP AGAIN, AND A CHECK PAGE.
//   1 · When the hostname is not on the kept list, the list is read once more with ?fresh=1 (at most once a minute
//       per Worker copy), so a new or just-filled Site Domain works at once instead of after cacheSeconds.
//   2 · /ix-domains-check (workers.dev only): which hostname this browser is previewing, whether it is on the list,
//       every listed hostname and the list's problems. For testing; no title content.
// v1.0.1 (27 Nov 2026): the Data Worker is reached through a service binding named DATA.
// v1.0.0 (27 Nov 2026, Local Domains S1): a title's own domain, served from the one inbxify site.
//   Hostname -> title from /domains; "/" -> the title home; per-domain robots.txt; only the title page types in
//   /domains paths[] are served (else 302 to www.inbxify.com); the page's owner is read from #ix-page through /site
//   and a page of another title goes to that title's home; canonical and og:url are set to the local address and
//   absolute links to inbxify.com title pages are made relative; a franchise page without ?title= gets one.
//   Preview on the workers.dev address: /?ix-host=<title hostname> (cookie ix-host).
//
//   CONFIG (Worker variable IX_CONFIG, JSON, never committed). Every key optional:
//     { "origin": "https://www.inbxify.com",                          default HC-P-LD1-2
//       "dataWorker": "https://ix-issue-data.jeff-2cd.workers.dev",   default HC-P-LD1-3
//       "cacheSeconds": 300,                                          default HC-P-LD1-4
//       "domainsSeconds": 60,                                         v1.0.6, the domain list only (10 to 600)
//       "allowedOrigins": ["https://www.inbxify.com"],                v1.0.3, staff routes; default [origin]
//       "cloudflare": { "zoneId": "<inbxify.com zone id>", "accountId": "<account id>" } }   v1.0.3, staff routes
//   No hostname of any title is in this file. The domain list is TITLES "Site Domain".

const VERSION = '1.0.6';
let lastFreshAt = 0;
let lastGoogleFreshAt = 0;                                  // v1.0.5
const GOOGLE_FILE = /^\/google[0-9a-f]{6,40}\.html$/i;  // v1.0.5
const DEFAULTS = {
  origin: 'https://www.inbxify.com',                       // HC-P-LD1-2
  dataWorker: 'https://ix-issue-data.jeff-2cd.workers.dev', // HC-P-LD1-3
  cacheSeconds: 300,                                        // HC-P-LD1-4
  domainsSeconds: 60,                                       // v1.0.6, HC-P-LD2c-2
};
const PREVIEW_PARAM = 'ix-host';
const PREVIEW_COOKIE = 'ix-host';
const FRANCHISE_DEFAULT = '/product-library/';              // used only when /domains has no franchisePath
const ADDRESS_KINDS = { '/articles-blog-posts/': 'article', '/nl/': 'issue', '/titles/': 'home' };   // HC-P-LD2-8
const MOVED_MAX_AGE = 86400;                                // HC-P-LD2-4
const TS = { perWidget: 10, title: 'ts-title:', secret: 'ts-secret:', pub: 'ts-pub:' };   // HC-P-LD2-5, HC-P-LD2-2
const CF_API = 'https://api.cloudflare.com/client/v4';
const memo = new Map();

export default {
  async fetch(request, env, ctx) {
    const cfg = config(env);
    const url = new URL(request.url);
    const originUrl = new URL(cfg.origin);
    const baseHost = originUrl.hostname.replace(/^www\./, '');
    const originHosts = [originUrl.hostname, baseHost];

    if (url.pathname === '/health') return json({ ok: true, version: VERSION, dataBinding: !!(env.DATA && env.DATA.fetch),
      membersBinding: !!(env.MEMBERS && env.MEMBERS.fetch), kv: !!env.IX_KV, cfToken: !!env.CF_API_TOKEN }, 200);

    // A · our own hosts
    if (url.hostname === baseHost || url.hostname.endsWith('.' + baseHost)) {
      if (!originHosts.includes(url.hostname)) return fetch(request);          // any other *.inbxify.com: untouched
      try {
        const r = await originRoute(request, url, cfg, env, ctx, originHosts);
        return r || fetch(request);
      } catch (e) {
        return fetch(request);                                                  // never break an inbxify.com page
      }
    }

    // Which hostname is being asked for (preview on workers.dev, else the real one).
    let host = url.hostname, setCookie = null;
    const preview = /\.workers\.dev$/i.test(url.hostname);
    if (preview) {
      if (url.pathname.startsWith('/staff/')) return staffRoute(request, url, cfg, env, ctx);   // D
      if (url.searchParams.has(PREVIEW_PARAM)) {
        const want = cleanHost(url.searchParams.get(PREVIEW_PARAM));
        url.searchParams.delete(PREVIEW_PARAM);
        const back = url.pathname + (url.search || '');
        const c = want ? PREVIEW_COOKIE + '=' + want + '; Path=/; Secure; SameSite=Lax'
                       : PREVIEW_COOKIE + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
        return new Response(null, { status: 302, headers: { Location: back, 'Set-Cookie': c, 'Cache-Control': 'no-store' } });
      }
      host = cookieOf(request, PREVIEW_COOKIE);
      if (url.pathname === '/ix-domains-check') {
        let d = null, err = '';
        try { d = await domains(cfg, ctx, env, host); } catch (e) { err = String((e && e.message) || e); }
        return json({ ok: !err, version: VERSION, previewing: host || null,
          listed: !!(d && d.domains.some(x => x.host === host)),
          hosts: d ? d.domains.map(x => x.host + ' -> ' + x.titleSlug + (x.live ? ' (live)' : '')) : [], problems: d ? d.problems || [] : [],
          dataVersion: d ? d.version || null : null, error: err || undefined }, 200);
      }
      if (!host) return text('ix-domains ' + VERSION + ' preview. Open /?' + PREVIEW_PARAM + '=<title hostname> to choose a title domain.', 200);
    }

    // 1 · the title that owns the hostname
    let dom;
    try { dom = await domains(cfg, ctx, env, host); }
    catch (e) { return text('This site is not available right now. Please try again in a moment.', 503,
      { 'X-IX-Domains-Error': String((e && e.message) || e).slice(0, 200) }); }
    let entry = dom.domains.find(d => d.host === host);
    if (!entry) {
      const www = dom.domains.find(d => d.host === 'www.' + host);
      if (www) return redirect('https://' + www.host + url.pathname + url.search, 301);
      return text('This site is not set up.', 404);
    }
    const local = preview ? url.origin : 'https://' + entry.host;
    if (request.method !== 'GET' && request.method !== 'HEAD') return text('Only GET is supported.', 405);

    const path = url.pathname;
    const franchisePrefix = franchiseOf(dom);
    if (path === '/robots.txt') return text('User-agent: *\nAllow: /\n\nSitemap: ' + local + '/sitemap.xml\n', 200, { 'Cache-Control': 'public, max-age=3600' });
    if (path === '/sitemap.xml') return titleSitemap(cfg, ctx, env, entry, local);                    // C
    if (GOOGLE_FILE.test(path)) {                                                                       // C, v1.0.5
      const asked = path.slice(1).toLowerCase();
      if (entry.searchConsole !== asked && Date.now() - lastGoogleFreshAt > 60000) {
        lastGoogleFreshAt = Date.now();
        try {
          const f = await freshDomains(cfg, ctx, env);
          const e2 = f && f.domains.find(d => d.host === entry.host);
          if (e2) entry = e2;
        } catch (e) { /* keep the entry we have */ }
      }
      if (entry.searchConsole && entry.searchConsole === asked) {
        return text('google-site-verification: ' + entry.searchConsole, 200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      }
      return text('Not found.', 404, { 'Cache-Control': 'no-store' });
    }
    if (path === '/' || path === '') return redirect(local + '/titles/' + encodeURIComponent(entry.titleSlug) + url.search, 302);   // v1.0.3: query kept
    const paths = Array.isArray(dom.paths) ? dom.paths : [];
    const prefix = paths.find(p => path.toLowerCase().startsWith(p));
    if (!prefix) return redirect(cfg.origin + path + url.search, 302);
    if (prefix === franchisePrefix && !url.searchParams.get('title')) {
      url.searchParams.set('title', entry.adminSlug || entry.titleSlug);
      return redirect(local + path + url.search, 302);
    }

    // fetch the page and check who owns it (v1.0.4: from the address, alongside the fetch, when it can)
    const guess = guessPage(url, franchisePrefix);
    const [res, early] = await Promise.all([
      fetch(cfg.origin + path + url.search, { method: 'GET', redirect: 'manual',
        headers: pick(request.headers, ['accept', 'accept-language', 'user-agent']) }),
      guess ? siteOf(cfg, ctx, env, guess) : Promise.resolve(null),
    ]);
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('Location');
      return redirect(loc ? localise(loc, cfg.origin, originHosts, paths, local) : cfg.origin + path + url.search, res.status);
    }
    const type = res.headers.get('Content-Type') || '';
    if (!/text\/html/i.test(type) || res.status !== 200) return passOn(res, request.method);

    let html = null, page = early;
    if (!page) { html = await res.text(); page = await pageOwner(cfg, ctx, env, html, url, franchisePrefix); }
    if (!page || !page.owner) return redirect(cfg.origin + path + url.search, 302);
    if (page.owner !== entry.titleSlug) {
      const theirs = dom.domains.find(d => d.titleSlug === page.owner);
      return redirect((theirs ? 'https://' + theirs.host : cfg.origin) + path + url.search, 302);
    }

    const canonical = 'https://' + entry.host + path + (page.kind === 'franchise' && page.titleParam ? '?title=' + encodeURIComponent(page.titleParam) : '');
    const headers = new Headers(res.headers);
    ['content-length', 'content-encoding', 'etag', 'last-modified'].forEach(h => headers.delete(h));
    headers.set('X-IX-Domains', VERSION);
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers });
    const ours = h => originHosts.includes(h) || h === entry.host || h === entry.host.replace(/^www\./, '');
    let rw = new HTMLRewriter()
      .on('link[rel="canonical"]', { element(el) { el.remove(); } })
      .on('meta[property="og:url"]', { element(el) { el.remove(); } })
      .on('head', { element(el) {
        el.append('<link rel="canonical" href="' + esc(canonical) + '">', { html: true });
        el.append('<meta property="og:url" content="' + esc(canonical) + '">', { html: true });
        const ld = jsonLd(page, canonical);
        if (ld) el.append('<script type="application/ld+json">' + ld + '</script>', { html: true });
      } })
      .on('a[href]', { element(el) {
        const h = el.getAttribute('href');
        const r = relative(h, originHosts, paths);
        if (r !== null) { el.setAttribute('href', r); return; }
        if (page.sponsored) sponsorRel(el, h, ours);
      } });
    return rw.transform(html === null ? new Response(res.body, { status: 200, headers }) : new Response(html, { status: 200, headers }));
  },
};

// ---- A · inbxify.com title pages -------------------------------------------------------------------------------

async function originRoute(request, url, cfg, env, ctx, originHosts) {
  if (request.method !== 'GET') return null;                                    // HEAD, POST ...: untouched
  const bare = url.hostname !== originHosts[0];
  const path = url.pathname;

  if (path === '/sitemap.xml') {
    if (bare) return redirect(cfg.origin + path + url.search, 301);
    const dom = await domains(cfg, ctx, env, '');
    if (!dom.anyLive) return null;
    return originSitemap(cfg, ctx, env, dom);
  }

  let dom;
  try { dom = await domains(cfg, ctx, env, ''); } catch (e) { return null; }
  const paths = Array.isArray(dom.paths) ? dom.paths : [];
  if (!paths.some(p => path.toLowerCase().startsWith(p))) return null;          // not a title page: untouched
  const stay = url.searchParams.has('edit') || url.searchParams.get('ix-stay') === '1';

  const guess = guessPage(url, franchiseOf(dom));                               // v1.0.4
  const early = guess ? await siteOf(cfg, ctx, env, guess) : null;
  const liveEarly = early && early.owner ? dom.domains.find(d => d.titleSlug === early.owner && d.live) : null;
  if (liveEarly && !stay) {                                                     // v1.0.4: no page fetch at all
    return new Response(null, { status: 301, headers: { Location: 'https://' + liveEarly.host + path + url.search,
      'Cache-Control': 'public, max-age=' + MOVED_MAX_AGE, 'X-IX-Domains': VERSION } });
  }
  const res = await fetch(cfg.origin + path + url.search, {
    method: 'GET', redirect: 'manual',
    headers: pick(request.headers, ['accept', 'accept-language', 'user-agent', 'cookie']),
  });
  const type = res.headers.get('Content-Type') || '';
  if (res.status !== 200 || !/text\/html/i.test(type)) {
    if (bare) return redirect(cfg.origin + path + url.search, 301);
    return null;
  }
  let html = null, page = early;
  if (!page) { html = await res.text(); page = await pageOwner(cfg, ctx, env, html, url, franchiseOf(dom)); }
  const live = page && page.owner ? dom.domains.find(d => d.titleSlug === page.owner && d.live) : null;
  if (live && !stay) {
    return new Response(null, { status: 301, headers: { Location: 'https://' + live.host + path + url.search,
      'Cache-Control': 'public, max-age=' + MOVED_MAX_AGE, 'X-IX-Domains': VERSION } });
  }
  if (bare) return redirect(cfg.origin + path + url.search, 301);
  const headers = new Headers(res.headers);
  ['content-length', 'content-encoding', 'etag'].forEach(h => headers.delete(h));
  headers.set('X-IX-Domains', VERSION);
  const body = () => html === null ? res.body : html;
  if (!page || !page.owner) return new Response(body(), { status: 200, headers });
  const canonical = cfg.origin + path + (page.kind === 'franchise' && page.titleParam ? '?title=' + encodeURIComponent(page.titleParam) : '');
  const ours = h => originHosts.includes(h) || dom.domains.some(d => d.host === h);
  return new HTMLRewriter()
    .on('head', { element(el) {
      const ld = jsonLd(page, canonical);
      if (ld) el.append('<script type="application/ld+json">' + ld + '</script>', { html: true });
    } })
    .on('a[href]', { element(el) { if (page.sponsored) sponsorRel(el, el.getAttribute('href'), ours); } })
    .transform(new Response(body(), { status: 200, headers }));
}

async function originSitemap(cfg, ctx, env, dom) {
  const res = await fetch(cfg.origin + '/sitemap.xml', { method: 'GET' });
  if (!res.ok) return null;
  const xml = await res.text();
  const drop = new Set();
  for (const d of dom.domains.filter(x => x.live)) {
    const sm = await kept(cfg, ctx, env, 'sitemap:' + d.titleSlug, cfg.dataWorker + '/sitemap-pages?title=' + encodeURIComponent(d.titleSlug));
    (sm.pages || []).forEach(p => drop.add(String(p.path || '').toLowerCase()));
  }
  let removed = 0;
  const out = xml.replace(/<url>[\s\S]*?<\/url>\s*/g, block => {
    const m = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/);
    if (!m) return block;
    let p = '';
    try { p = new URL(m[1].replace(/&amp;/g, '&')).pathname.toLowerCase(); } catch (e) { return block; }
    if (drop.has(p)) { removed++; return ''; }
    return block;
  });
  return new Response(out, { status: 200, headers: { 'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600', 'X-IX-Domains': VERSION + ' sitemap -' + removed } });
}

// ---- C · the title's own sitemap ---------------------------------------------------------------------------------

async function titleSitemap(cfg, ctx, env, entry, local) {
  let sm;
  try { sm = await kept(cfg, ctx, env, 'sitemap:' + entry.titleSlug, cfg.dataWorker + '/sitemap-pages?title=' + encodeURIComponent(entry.titleSlug)); }
  catch (e) { return text('The sitemap is not available right now.', 503, { 'X-IX-Domains-Error': String((e && e.message) || e).slice(0, 200) }); }
  const rows = (sm.pages || []).map(p => '  <url><loc>' + xmlEsc(local + p.path) + '</loc>' +
    (/^\d{4}-\d{2}-\d{2}$/.test(p.lastmod || '') ? '<lastmod>' + p.lastmod + '</lastmod>' : '') + '</url>');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    rows.join('\n') + '\n</urlset>\n';
  return new Response(xml, { status: 200, headers: { 'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600', 'X-IX-Domains': VERSION } });
}

// ---- B · the page's owner, structured data and sponsored links ---------------------------------------------------

async function pageOwner(cfg, ctx, env, html, url, franchisePrefix) {
  const tag = (html.match(/<[a-z][^>]*\bid\s*=\s*["']ix-page["'][^>]*>/i) || [''])[0];
  if (!tag) return null;
  const kind = attr(tag, 'data-kind').toLowerCase();
  const key = (attr(tag, 'data-title') || url.pathname.split('/').filter(Boolean).pop() || '').trim().toLowerCase();
  const titleParam = (url.searchParams.get('title') || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!key) return null;
  const q = (kind === 'issue' ? 'issue=' : kind === 'article' ? 'article=' : kind === 'franchise' ? 'franchise=' : 'title=')
    + encodeURIComponent(key) + (kind === 'franchise' && titleParam ? '&title=' + encodeURIComponent(titleParam) : '');
  let site = null;
  try { site = await kept(cfg, ctx, env, 'site:' + q, cfg.dataWorker + '/site?' + q); } catch (e) { return null; }
  const owner = site && site.ok === true && site.title && site.title.slug ? String(site.title.slug).toLowerCase() : null;
  const art = site && site.article;
  const sponsored = !!(art && ((art.paid && (art.paid.name || art.paid.customerId)) || art.sponsor));
  return { kind, key, titleParam, owner, site, sponsored };
}

// v1.0.4 · the page type and key from the address alone, or null (then the page's #ix-page tag is read).
function guessPage(url, franchisePrefix) {
  const p = url.pathname.toLowerCase();
  const titleParam = (url.searchParams.get('title') || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  let kind = null, rest = '';
  if (p.startsWith(franchisePrefix)) { kind = 'franchise'; rest = p.slice(franchisePrefix.length); }
  else for (const pre of Object.keys(ADDRESS_KINDS)) if (p.startsWith(pre)) { kind = ADDRESS_KINDS[pre]; rest = p.slice(pre.length); break; }
  const key = rest.replace(/\/+$/, '');
  if (!kind || !/^[a-z0-9][a-z0-9-]{0,250}$/.test(key)) return null;
  return { kind, key, titleParam };
}
async function siteOf(cfg, ctx, env, g) {
  const q = (g.kind === 'issue' ? 'issue=' : g.kind === 'article' ? 'article=' : g.kind === 'franchise' ? 'franchise=' : 'title=')
    + encodeURIComponent(g.key) + (g.kind === 'franchise' && g.titleParam ? '&title=' + encodeURIComponent(g.titleParam) : '');
  let site = null;
  try { site = await kept(cfg, ctx, env, 'site:' + q, cfg.dataWorker + '/site?' + q); } catch (e) { return null; }
  const owner = site && site.ok === true && site.title && site.title.slug ? String(site.title.slug).toLowerCase() : null;
  if (!owner) return null;
  const art = site.article;
  const sponsored = !!(art && ((art.paid && (art.paid.name || art.paid.customerId)) || art.sponsor));
  return { kind: g.kind, key: g.key, titleParam: g.titleParam, owner, site, sponsored };
}

function jsonLd(page, canonical) {
  if (!page || page.kind !== 'article' || !page.site || !page.site.article) return '';
  const s = page.site, a = s.article, t = s.title || {};
  if (!a.headline) return '';
  const iso = v => { const d = new Date(v || 0); return isNaN(d.getTime()) || d.getTime() <= 0 ? undefined : d.toISOString(); };
  const by = a.byline || {};
  const writers = (by.writers || []).filter(w => w && w.name).map(w => ({ '@type': 'Person', name: w.name }));
  const author = writers.length ? writers : (by.business && by.business.name ? [{ '@type': 'Organization', name: by.business.name }] : undefined);
  const o = {
    '@context': 'https://schema.org', '@type': 'NewsArticle',
    headline: String(a.headline).slice(0, 110),
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    url: canonical,
    image: a.image && a.image.src ? [a.image.src] : undefined,
    datePublished: iso(a.published), dateModified: iso(a.updated) || iso(a.published),
    author,
    publisher: t.name ? { '@type': 'Organization', name: t.name, logo: t.logo ? { '@type': 'ImageObject', url: t.logo } : undefined } : undefined,
    isAccessibleForFree: true,
  };
  if (a.paid && a.paid.name) o.sponsor = { '@type': 'Organization', name: a.paid.name };
  else if (a.sponsor && a.sponsor.name) o.sponsor = { '@type': 'Organization', name: a.sponsor.name };
  return JSON.stringify(o).replace(/</g, '\\u003c');
}

function sponsorRel(el, href, ours) {
  if (!href || !/^https?:\/\//i.test(href)) return;
  let h = '';
  try { h = new URL(href).hostname.toLowerCase(); } catch (e) { return; }
  if (!h || ours(h)) return;
  const rel = new Set(String(el.getAttribute('rel') || '').toLowerCase().split(/\s+/).filter(Boolean));
  rel.add('sponsored'); rel.add('noopener');
  el.setAttribute('rel', Array.from(rel).join(' '));
}

function franchiseOf(dom) {
  const f = String((dom && dom.franchisePath) || '').toLowerCase();
  return /^\/[a-z0-9-]+\/$/.test(f) ? f : FRANCHISE_DEFAULT;
}

// ---- D · staff routes (Quill's Title domains panel) ---------------------------------------------------------------

async function staffRoute(request, url, cfg, env, ctx) {
  const origin = request.headers.get('Origin') || '';
  const okO = !!origin && cfg.allowedOrigins.includes(origin);
  const cors = okO ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Vary': 'Origin' } : { 'Vary': 'Origin' };
  const out = (obj, status) => new Response(JSON.stringify(Object.assign({ version: VERSION }, obj)), { status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors) });
  if (request.method === 'OPTIONS') return new Response(null, { status: okO ? 204 : 403, headers: cors });
  if (!okO) return out({ ok: false, error: 'This origin may not call the staff routes.' }, 403);
  try {
    await needStaff(request, env);
    if (url.pathname === '/staff/domains' && request.method === 'GET') return out(await staffDomains(cfg, ctx, env), 200);
    if (url.pathname === '/staff/register' && request.method === 'POST') {
      let b = {};
      try { b = await request.json(); } catch (e) { return out({ ok: false, error: 'The body is not JSON.' }, 400); }
      return out(await register(cfg, ctx, env, String(b.title || '').trim().toLowerCase()), 200);
    }
    return out({ ok: false, error: 'Unknown staff route. Use GET /staff/domains or POST /staff/register.' }, 404);
  } catch (e) {
    return out({ ok: false, error: (e && e.message) || String(e) }, (e && e.status) || 502);
  }
}

async function needStaff(request, env) {
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/i.test(auth)) throw httpErr(401, 'Not logged in: no Memberstack token was sent.');
  if (!(env.MEMBERS && env.MEMBERS.fetch)) throw httpErr(500, 'The MEMBERS service binding (ix-members) is not set on ix-domains.');
  const r = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth, Accept: 'application/json' } }));
  let me = null;
  try { me = await r.json(); } catch (e) { me = null; }
  if (!r.ok || !me) throw httpErr(r.status === 401 ? 401 : 502, (me && me.error) || 'The login could not be checked (ix-members ' + r.status + ').');
  if (me.staff !== true) throw httpErr(403, 'Only inbxify staff can manage title domains.');
  return me;
}

async function staffDomains(cfg, ctx, env) {
  const d = await kept(cfg, ctx, env, 'domains', cfg.dataWorker + '/domains?fresh=1', true);
  const problems = (d.problems || []).slice();
  const cfOk = !!(env.CF_API_TOKEN && cfg.cloudflare.zoneId);
  if (!cfOk) problems.push('CF_API_TOKEN or IX_CONFIG.cloudflare.zoneId is missing, so the Cloudflare status cannot be read.');
  const rows = [];
  for (const e of d.domains || []) {
    const row = { title: e.titleSlug, titleName: e.titleName, publisher: e.publisherName, host: e.host, live: !!e.live,
                  searchConsole: e.searchConsole || '', hostname: null, turnstile: null };
    if (cfOk) {
      try { const h = await cfHostname(env, cfg, e.host); row.hostname = h ? { status: h.status, certificate: (h.ssl && h.ssl.status) || '', id: h.id } : { status: 'not added' }; }
      catch (x) { row.hostname = { status: 'unknown', error: x.message }; }
    }
    let key = '';
    try { key = env.IX_KV ? String((await env.IX_KV.get(TS.title + e.titleSlug)) || '') : ''; } catch (x) { key = ''; }
    row.turnstile = key ? { widget: 'title', siteKey: key } : { widget: 'platform' };
    row.publisherId = e.publisherId || '';                                                            // v1.0.5
    rows.push(row);
  }
  // v1.0.5 · each publisher's Turnstile widgets (name, how many of TS.perWidget domains), for the panel's publisher band.
  const publishers = [];
  const seenP = new Set();
  for (const e of d.domains || []) {
    if (!e.publisherId || seenP.has(e.publisherId)) continue;
    seenP.add(e.publisherId);
    const p = { id: e.publisherId, name: e.publisherName || '', widgets: [] };
    let keys = [];
    try { keys = env.IX_KV ? JSON.parse((await env.IX_KV.get(TS.pub + e.publisherId)) || '[]') : []; } catch (x) { keys = []; }
    for (const k of keys) {
      if (!cfOk || !cfg.cloudflare.accountId) { p.widgets.push({ siteKey: k, name: '', count: null, max: TS.perWidget }); continue; }
      try { const w = await cfWidget(env, cfg, k); p.widgets.push({ siteKey: k, name: (w && w.name) || '', count: ((w && w.domains) || []).length, max: TS.perWidget }); }
      catch (x) { p.widgets.push({ siteKey: k, name: '', count: null, max: TS.perWidget, error: x.message }); }
    }
    publishers.push(p);
  }
  return { ok: true, titles: rows, publishers, problems, readAt: new Date().toISOString() };
}

async function register(cfg, ctx, env, titleSlug) {
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(titleSlug)) throw httpErr(400, 'Missing or malformed title (the TITLES slug).');
  if (!env.CF_API_TOKEN) throw httpErr(500, 'CF_API_TOKEN is not set on ix-domains.');
  if (!cfg.cloudflare.zoneId || !cfg.cloudflare.accountId) throw httpErr(500, 'IX_CONFIG.cloudflare needs zoneId and accountId.');
  if (!env.IX_KV) throw httpErr(500, 'IX_KV is not bound on ix-domains.');
  memo.delete('domains');
  const d = await kept(cfg, ctx, env, 'domains', cfg.dataWorker + '/domains?fresh=1', true);
  const e = (d.domains || []).find(x => x.titleSlug === titleSlug);
  if (!e) throw httpErr(404, 'TITLES "' + titleSlug + '" has no Site Domain (or it is on more than one title). Fill it in Webflow first.');
  if (!e.publisherId) throw httpErr(409, 'TITLES "' + e.titleName + '" has no publisher (TITLES-ADMIN), so its Turnstile widget cannot be chosen.');
  const steps = [];

  // 1 · the custom hostname, HTTP certificate check
  let h = await cfHostname(env, cfg, e.host);
  if (h) steps.push({ step: 'Custom hostname', ok: true, note: 'Already added (' + h.status + ', certificate ' + ((h.ssl && h.ssl.status) || '?') + ').' });
  else {
    await cf(env, 'POST', '/zones/' + cfg.cloudflare.zoneId + '/custom_hostnames',
      { hostname: e.host, ssl: { method: 'http', type: 'dv', settings: { min_tls_version: '1.2' } } });
    h = await cfHostname(env, cfg, e.host);
    steps.push({ step: 'Custom hostname', ok: !!h, note: h ? 'Added (' + h.status + '). It turns Active once the domain\'s CNAME points at the fallback origin.' : 'Added, but it did not read back. Check SSL/TLS > Custom Hostnames.' });
  }

  // 2 · the publisher's Turnstile widget (the registrable name covers www)
  const want = e.host.replace(/^www\./, '');
  let siteKey = String((await env.IX_KV.get(TS.title + titleSlug)) || '');
  let widget = siteKey ? await cfWidget(env, cfg, siteKey).catch(() => null) : null;
  if (widget && !(widget.domains || []).includes(want)) widget = null;
  if (!widget) {
    let keys = [];
    try { keys = JSON.parse((await env.IX_KV.get(TS.pub + e.publisherId)) || '[]'); } catch (x) { keys = []; }
    for (const k of keys) {
      const w = await cfWidget(env, cfg, k).catch(() => null);
      if (!w) continue;
      if ((w.domains || []).includes(want)) { widget = w; break; }
      if ((w.domains || []).length < TS.perWidget) {
        await cf(env, 'PUT', '/accounts/' + cfg.cloudflare.accountId + '/challenges/widgets/' + k,
          { name: w.name, mode: w.mode || 'managed', domains: (w.domains || []).concat([want]) });
        widget = await cfWidget(env, cfg, k);
        break;
      }
    }
    if (!widget) {
      const n = keys.length + 1;
      const made = await cf(env, 'POST', '/accounts/' + cfg.cloudflare.accountId + '/challenges/widgets',
        { name: ('inbxify · ' + (e.publisherName || e.publisherId) + ' · ' + n).slice(0, 254), mode: 'managed', domains: [want] });
      widget = made && made.sitekey ? await cfWidget(env, cfg, made.sitekey) : null;
      if (widget) { keys.push(widget.sitekey); await env.IX_KV.put(TS.pub + e.publisherId, JSON.stringify(keys)); }
    }
  }
  if (!widget || !widget.sitekey || !widget.secret) throw httpErr(502, 'The Turnstile widget could not be made or read back.');
  await env.IX_KV.put(TS.secret + widget.sitekey, widget.secret);
  await env.IX_KV.put(TS.title + titleSlug, widget.sitekey);
  const backKey = String((await env.IX_KV.get(TS.title + titleSlug)) || '');
  const backSecret = !!(await env.IX_KV.get(TS.secret + widget.sitekey));
  steps.push({ step: 'Turnstile', ok: backKey === widget.sitekey && backSecret && (widget.domains || []).includes(want),
    note: '"' + widget.name + '" covers ' + (widget.domains || []).join(', ') + ' (' + (widget.domains || []).length + ' of ' + TS.perWidget + ').' });
  steps.push({ step: 'Memberstack', ok: null, note: 'Manual: add ' + e.host + ' to Memberstack Live Mode domains (no API).' });
  return { ok: steps.every(s => s.ok !== false), title: titleSlug, host: e.host, steps,
           widget: { name: widget.name, siteKey: widget.sitekey, domains: widget.domains || [] } };
}

async function cfHostname(env, cfg, host) {
  const r = await cf(env, 'GET', '/zones/' + cfg.cloudflare.zoneId + '/custom_hostnames?hostname=' + encodeURIComponent(host));
  return Array.isArray(r) ? (r.find(x => x.hostname === host) || null) : null;
}
async function cfWidget(env, cfg, siteKey) {
  return cf(env, 'GET', '/accounts/' + cfg.cloudflare.accountId + '/challenges/widgets/' + encodeURIComponent(siteKey));
}
async function cf(env, method, path, body) {
  const r = await fetch(CF_API + path, { method, headers: Object.assign({ Authorization: 'Bearer ' + env.CF_API_TOKEN },
    body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  if (!r.ok || !j || j.success !== true) {
    const why = j && Array.isArray(j.errors) && j.errors.length ? j.errors.map(x => x.message).join('; ') : 'HTTP ' + r.status;
    throw httpErr(502, 'Cloudflare ' + method + ' ' + path.replace(/\/(zones|accounts)\/[0-9a-f]+/, '/$1/…') + ': ' + why);
  }
  return j.result;
}

// ---- the Data Worker reads, kept cacheSeconds --------------------------------------------------------------------

async function domains(cfg, ctx, env, host) {
  let v = await kept(cfg, ctx, env, 'domains', cfg.dataWorker + '/domains');
  if (!v || v.ok !== true || !Array.isArray(v.domains)) throw new Error('No domain list from the Data Worker.');
  const listed = h => v.domains.some(d => d.host === h || d.host === 'www.' + h);
  if (host && !listed(host) && Date.now() - lastFreshAt > 60000) {
    lastFreshAt = Date.now();
    try {
      const f = await freshDomains(cfg, ctx, env);
      if (f) v = f;
    } catch (e) { /* keep the list we have */ }
  }
  return v;
}

// v1.0.5 · the domain list read again from the Data Worker (?fresh=1); it replaces this Worker copy's and the
// location's edge copy, with a new fetch time.
async function freshDomains(cfg, ctx, env) {
  memo.delete('domains');
  const f = await kept(cfg, ctx, env, 'domains', cfg.dataWorker + '/domains?fresh=1', true);
  return f && f.ok === true && Array.isArray(f.domains) ? f : null;
}

async function kept(cfg, ctx, env, key, address, skipCache) {
  const secs = key === 'domains' ? cfg.domainsSeconds : cfg.cacheSeconds;   // v1.0.6: the domain list has its own clock
  const now = Date.now(), ttl = secs * 1000;
  const m = memo.get(key);
  if (m && now - m.at < ttl && !skipCache) return m.value;
  const cache = caches.default;
  const req = new Request('https://ix-domains.cache/' + VERSION + '/' + encodeURIComponent(key));
  const hit = skipCache ? null : await cache.match(req);
  if (hit) {                                                    // v1.0.5: the copy keeps the time it was fetched
    const at = Number(hit.headers.get('X-IX-At')) || 0;
    if (at > 0 && at <= now && now - at < ttl) { const value = await hit.json(); memo.set(key, { at, value }); return value; }
    // no fetch time (a copy written before v1.0.5 cannot exist: the key carries VERSION) or past its time: read again
  }
  let value;
  try {
    const r0 = new Request(address, { headers: { Accept: 'application/json' } });
    const r = (env.DATA && env.DATA.fetch) ? await env.DATA.fetch(r0) : await fetch(r0);
    const body = await r.text();
    try { value = JSON.parse(body); } catch (x) { throw new Error('Data Worker answered ' + r.status + ', not JSON: ' + body.slice(0, 80)); }
    if (!r.ok || !value || value.ok !== true) throw new Error('Data Worker answered ' + r.status + (value && value.error ? ': ' + value.error : ''));
  } catch (e) {
    if (m) return m.value;
    throw e;
  }
  memo.set(key, { at: now, value });
  ctx.waitUntil(cache.put(req, new Response(JSON.stringify(value), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=' + secs, 'X-IX-At': String(now) } })).catch(() => {}));
  return value;
}

// ---- helpers -----------------------------------------------------------------------------------------------------

function config(env) {
  let c = {};
  try { c = env.IX_CONFIG ? (typeof env.IX_CONFIG === 'string' ? JSON.parse(env.IX_CONFIG) : env.IX_CONFIG) : {}; } catch (e) { c = {}; }
  const origin = /^https:\/\/[a-z0-9.-]+$/i.test(String(c.origin || '')) ? String(c.origin) : DEFAULTS.origin;
  const dataWorker = /^https:\/\/[a-z0-9.-]+$/i.test(String(c.dataWorker || '')) ? String(c.dataWorker) : DEFAULTS.dataWorker;
  const cacheSeconds = Number(c.cacheSeconds) > 0 ? Number(c.cacheSeconds) : DEFAULTS.cacheSeconds;
  const ds = Number(c.domainsSeconds);
  const domainsSeconds = ds >= 10 && ds <= 600 ? ds : DEFAULTS.domainsSeconds;   // v1.0.6
  const allowedOrigins = Array.isArray(c.allowedOrigins) && c.allowedOrigins.length ? c.allowedOrigins.map(String) : [origin];
  const cl = c.cloudflare || {};
  const hex = v => /^[0-9a-f]{32}$/i.test(String(v || '')) ? String(v) : '';
  return { origin, dataWorker, cacheSeconds, domainsSeconds, allowedOrigins, cloudflare: { zoneId: hex(cl.zoneId), accountId: hex(cl.accountId) } };
}

function cleanHost(v) {
  let h = String(v == null ? '' : v).trim().toLowerCase();
  h = h.replace(/^[a-z][a-z0-9+.-]*:\/\//, '').split(/[\/?#]/)[0].replace(/:\d+$/, '').replace(/\.$/, '');
  return /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(h) ? h : '';
}

function cookieOf(request, name) {
  const all = request.headers.get('Cookie') || '';
  const hit = all.split(/;\s*/).find(p => p.startsWith(name + '='));
  return hit ? cleanHost(decodeURIComponent(hit.slice(name.length + 1))) : '';
}

function attr(tag, name) {
  const m = tag.match(new RegExp('\\s' + name + '\\s*=\\s*("([^"]*)"|\'([^\']*)\')', 'i'));
  return m ? (m[2] !== undefined ? m[2] : m[3] || '') : '';
}

function relative(href, originHosts, paths) {
  if (!href || !/^https?:\/\//i.test(href)) return null;
  let u;
  try { u = new URL(href); } catch (e) { return null; }
  if (!originHosts.includes(u.hostname.toLowerCase())) return null;
  if (!paths.some(p => u.pathname.toLowerCase().startsWith(p))) return null;
  return u.pathname + u.search + u.hash;
}

function localise(loc, origin, originHosts, paths, local) {
  try {
    const u = new URL(loc, origin);
    if (originHosts.includes(u.hostname.toLowerCase()) && paths.some(p => u.pathname.toLowerCase().startsWith(p))) {
      return local + u.pathname + u.search + u.hash;
    }
    return u.toString();
  } catch (e) { return origin; }
}

function pick(h, names) {
  const out = new Headers();
  names.forEach(n => { const v = h.get(n); if (v) out.set(n, v); });
  return out;
}

function passOn(res, method) {
  const headers = new Headers(res.headers);
  headers.set('X-IX-Domains', VERSION);
  return new Response(method === 'HEAD' ? null : res.body, { status: res.status, headers });
}

function redirect(to, status) {
  return new Response(null, { status: status || 302, headers: { Location: to, 'Cache-Control': 'no-store', 'X-IX-Domains': VERSION } });
}

function text(body, status, extra) {
  return new Response(body, { status, headers: Object.assign({ 'Content-Type': 'text/plain; charset=utf-8', 'X-IX-Domains': VERSION }, extra || {}) });
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function xmlEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
