// tools/build-demos.mjs
// ============================================================
// INBXIFY · publishes the CURRENT sales demo pages at addresses that never change (25 Dec 2026, 🪶 QUILL - Proposal Deck S1)
//
// Jeff, 25 Dec: the demo must be in the templates in Quill and within each prospect. A publisher opens it without signing in.
//
// HOW A NEW VERSION GOES LIVE
//   Add demos/ix-demo-<key>-v<major>.<minor>.<patch>.html and merge. The highest version of each key is copied, on every push
//   to main (tools/build-loaders.mjs --pages calls this file), to GitHub Pages without the version in the address:
//     https://jbrady74.github.io/inbxify-site-code/demo/<key>/
//     https://jbrady74.github.io/inbxify-site-code/demo/current.json   [{ key, name, version, date }], read by quill-demos
//   name = the page's <title>; date = its <meta name="inbxify:date">.
// THE PAGES ARE PUBLIC. Invented content only. A demo with a publisher's own stories needs a private link, not this folder.
// SAFETY: a file with no title is skipped with a warning; a problem here never stops the page lists from publishing.
// ============================================================
import fs from 'node:fs';
import path from 'node:path';

export function publishDemos(root, pagesDir) {
  try {
    const dir = path.join(root, 'demos'), best = new Map(); if (!fs.existsSync(dir)) return [];
    for (const f of fs.readdirSync(dir)) {
      const m = /^ix-demo-([a-z0-9-]+)-v(\d+)\.(\d+)\.(\d+)\.html$/.exec(f); if (!m) continue;
      const n = m.slice(2).map(Number), html = fs.readFileSync(path.join(dir, f), 'utf8'), title = (/<title>([^<]+)<\/title>/.exec(html) || [])[1];
      if (!title) { console.log(`::warning::demo ${f} NOT used: it has no title.`); continue; }
      const was = best.get(m[1]), d = was ? n.map((x, i) => x - was.n[i]).find((x) => x) || 0 : 1;
      if (d > 0) best.set(m[1], { n, html, name: title.trim(), date: (/<meta name="inbxify:date" content="(\d{4}-\d\d-\d\d)">/.exec(html) || [])[1] || '' });
    }
    const list = [...best].map(([key, x]) => ({ key, name: x.name, version: x.n.join('.'), date: x.date })), out = path.join(pagesDir, 'demo');
    fs.mkdirSync(out, { recursive: true });
    for (const [key, x] of best) { fs.mkdirSync(path.join(out, key), { recursive: true }); fs.writeFileSync(path.join(out, key, 'index.html'), x.html); }
    fs.writeFileSync(path.join(out, 'current.json'), JSON.stringify(list) + '\n');
    list.forEach((x) => console.log(`current demo: ${x.key} v${x.version}`));
    return list;
  } catch (e) { console.log(`::warning::the demos were not published: ${e.message}`); return []; }
}
