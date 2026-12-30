/* ix-uc-v1.1.0.js
   INBXIFY · ix-uc · Uploadcare pictures sized where they are shown.

   v1.1.0 (30 Dec 2026, File Intake · Photos and Split Stories Build 1) — IxUc.faces: previews of photos trimmed so the faces stay in (Jeff: "always").

   v1.0.0 (29 Oct 2026, Image Fields S1). Jeff's ruling (29 Oct): each asset
   keeps one clean Main URL (host and photo ID, nothing after) and every size
   is made where the picture is shown. This is the browser's one place for
   that, the twin of the Data Worker's ucSized and ASM.uc (ix-issue-data
   v1.0.123+). Every T-A and IPP file that shows a stored picture link asks
   here instead of adding its own recipe.

     IxUc.base(url)          https://<host>/<photo ID>/ with everything after
                             the photo ID dropped (a stored resize, an old
                             crop, a file name). '' when the link is not an
                             Uploadcare link.
     IxUc.sized(url, name)   base + the named recipe. A link that is not
                             Uploadcare (a Webflow-hosted copy) comes back as
                             given, so callers never lose a picture.
     IxUc.faces(url, w, h)   v1.1.0. The photo filling a w x h box, trimmed so the
                             faces stay in (no face: from the middle). A crop
                             someone set on the link is kept, and the faces are
                             found inside it. Ask for twice the box, for sharp
                             screens. For previews of photos only: never ads,
                             logos, printed pages or anything a reader sees.
     IxUc.recipes            the recipe names and values (a copy).

   Works the same on today's links (with a stored size) and on clean ones.
   Load it once, early in the page body (before any file that uses it).

   HARDCODING (provisional, Image Fields S1):
     HC-P-IF1-3  RECIPES below. card must equal the Worker's ASM.uc.card.
     HC-P-IF1-2  Uploadcare's CDN host names (same list as the Worker).
*/
(function () {
  'use strict';
  var VERSION = '1.1.0';
  var RECIPES = {
    thumb: '-/preview/480x480/-/format/auto/-/quality/smart/',   // tiles and lists: whole photo, at most 480, never enlarged
    card:  '-/resize/1400x/-/format/auto/-/quality/smart/'       // previews and cards: whole photo, 1400 wide (= Worker ASM.uc.card)
  };
  var HOSTS = /(^|\.)(ucarecd\.net|ucarecdn\.com)$/i;
  var ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var warned = {};

  function base(url) {
    var s = String(url == null ? '' : url).trim();
    var m = /^https?:\/\/([^\/?#]+)\/([^\/?#]+)/i.exec(s);
    if (!m || !HOSTS.test(m[1]) || !ID.test(m[2])) return '';
    return 'https://' + m[1].toLowerCase() + '/' + m[2].toLowerCase() + '/';
  }
  function sized(url, name) {
    var b = base(url);
    if (!b) return String(url == null ? '' : url).trim();
    if (!Object.prototype.hasOwnProperty.call(RECIPES, name)) {
      if (!warned[name]) { warned[name] = 1; try { console.warn('[ix-uc] No recipe named "' + name + '"; showing the photo unsized.'); } catch (e) {} }
      return b;
    }
    return b + RECIPES[name];
  }
  // v1.1.0 — trimmed to the faces. A stored crop, turn or overlay stays; a stored size alone is dropped.
  var KEEP = /^(crop|scale_crop|rotate|flip|mirror|overlay)\//i, DROP = /^(format|quality|progressive)\//i;
  function faces(url, w, h) {
    var b = base(url), s = String(url == null ? '' : url).trim();
    if (!b) return s;
    var i = s.indexOf('/-/'), ops = i < 0 ? [] : s.slice(i + 3).split('/-/').map(function (o) { return o.replace(/\/?$/, '/'); });
    var held = ops.some(function (o) { return KEEP.test(o); }) ? ops.filter(function (o) { return !DROP.test(o); }) : [];
    return b + held.map(function (o) { return '-/' + o; }).join('') +
      '-/scale_crop/' + Math.round(w) + 'x' + Math.round(h) + '/smart_faces/-/format/auto/-/quality/smart/';
  }
  // A picture Uploadcare cannot trim (a drawing file) falls back to the whole picture, once.
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG' || t.__ixucWhole || !/\/smart_faces\//.test(t.src) || !base(t.src)) return;
    t.__ixucWhole = true; e.stopImmediatePropagation();
    t.src = base(t.src) + RECIPES.thumb;
  }, true);
  var copy = {}; Object.keys(RECIPES).forEach(function (k) { copy[k] = RECIPES[k]; });
  window.IxUc = { version: VERSION, base: base, sized: sized, faces: faces, recipes: copy };
})();
