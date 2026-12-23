// tools/build-logo.mjs
// ============================================================
// INBXIFY · publishes the CURRENT inbxify logo at addresses that never change (23 Dec 2026)
//
// Jeff: "if I come up with a new logo, I want to create a V1.9 and not do anything else."
//
// HOW A NEW LOGO GOES LIVE
//   Add a folder at the repo root named inbxify-logo-v<major>_<minor> (e.g. inbxify-logo-v1_9) and merge. Nothing else.
//   Every push to main runs tools/build-loaders.mjs --pages, which calls this file. It takes the HIGHEST version whose
//   files are all there and copies them to GitHub Pages without the version in the name:
//     https://jbrady74.github.io/inbxify-site-code/logo/inbxify-logo.svg         blue, for light grounds
//     https://jbrady74.github.io/inbxify-site-code/logo/inbxify-logo-white.svg   white, for blue or dark grounds
//     (and the same two as .png)   ·   logo/current.json says which version is live
//   head.css (Section 9) shows those on every page. Browsers keep a Pages file up to 10 minutes.
//
// WHICH ARTWORK: the "small" files (no chevrons), because the site shows the logo under 400px wide (HC-129 size rule).
// SAFETY: a folder that is missing a file, or whose SVG has a painted background, is skipped with a warning and the
//   next highest version stays live. It never stops the page lists from publishing.
// KEEP THE CANVAS: the site sizes the logo by its height, so draw a new version on the same canvas as v1.8
//   (viewBox 7538 x 1863.7) and the letters come out the same size.
// ============================================================
import fs from 'node:fs';
import path from 'node:path';

const PIECES = [
  ['inbxify-logo-small-v{v}.svg', 'inbxify-logo.svg'],
  ['inbxify-logo-small-white-v{v}.svg', 'inbxify-logo-white.svg'],
  ['inbxify-logo-small-v{v}.png', 'inbxify-logo.png'],
  ['inbxify-logo-small-white-v{v}.png', 'inbxify-logo-white.png']
];

function problem(dir, v) {
  for (const [from] of PIECES) {
    const f = path.join(dir, from.replace('{v}', v));
    if (!fs.existsSync(f) || !fs.statSync(f).size) return `${path.basename(f)} is missing`;
    if (f.endsWith('.svg')) {
      const t = fs.readFileSync(f, 'utf8');
      if (!/<svg[\s>]/.test(t) || !/viewBox=/.test(t)) return `${path.basename(f)} is not an SVG with a viewBox`;
      if (/<rect[^>]*width="100%"/.test(t)) return `${path.basename(f)} has a painted background; it must be transparent`;
    }
  }
  return null;
}

export function publishLogo(root, pagesDir) {
  const found = fs.readdirSync(root)
    .map((d) => /^inbxify-logo-v(\d+)_(\d+)$/.exec(d)).filter(Boolean)
    .sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  for (const m of found) {
    const v = `${m[1]}_${m[2]}`, dir = path.join(root, m[0]), why = problem(dir, v);
    if (why) { console.log(`::warning::inbxify logo v${m[1]}.${m[2]} NOT used: ${why}.`); continue; }
    const out = path.join(pagesDir, 'logo');
    fs.mkdirSync(out, { recursive: true });
    for (const [from, to] of PIECES) fs.copyFileSync(path.join(dir, from.replace('{v}', v)), path.join(out, to));
    fs.writeFileSync(path.join(out, 'current.json'), JSON.stringify({ version: `${m[1]}.${m[2]}`, folder: m[0] }) + '\n');
    console.log(`current inbxify logo: v${m[1]}.${m[2]} (${m[0]})`);
    return v;
  }
  console.log('::warning::no complete inbxify-logo-v*_* folder found; no logo published');
  return null;
}
