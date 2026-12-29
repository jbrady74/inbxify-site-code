/* ix-split-story-v1.0.0.js
   ============================================================
   INBXIFY · ix component series · IS THE NEXT PAGE PART OF THE STORY BEFORE IT?

   v1.0.0 (29 Dec 2026, File Intake · Photos and Split Stories Build 1). NEW.
   The case: January 2027, p34 "NYC Marathon Runners" (by Lynn Bruggemann, 5 photos) and p35 "Marathon Photos"
   (no byline, 4 photos) are one story, printed as two items. Ruled by Jeff, 29 Dec. Intake Review and the
   Allocator ask the same question of the same code, so they can never disagree.

   IxSplitStory.check({ prev, next, titles, ignore }) -> null, or { word, folder, why }
     prev, next: { title, byline, images, page, folder, score }   folder and score: the Intake folder its draft
                 matched, when there is a draft (the Allocator); left out before drafting (Intake Review)
     titles:     every article headline of the issue, to tell a story's own word from one the issue repeats
     ignore:     words never to count (the magazine's own name)
   It says yes when either holds:
     A · both items truly matched the same Intake folder;
     B · the next item has no byline, is mostly photos, and its headline shares a story word with the one before.
   Whether the two items are on following pages is the caller's to check. Nothing is ever joined by this file.

   HARDCODING (provisional, HC-Delta-File-Intake-Photos-Build-1)
     HC-P-FIP-1  "mostly photos" is 2 photos or more (the page read gives a photo count, not a word count)
     HC-P-FIP-2  words that never link two stories (GENERIC); a word in 3 headlines or more is the issue's, not a story's
     HC-P-FIP-3  a true folder match is a score of 0.35 (Create from print's own floor, HC-P-CFP-8)
   ============================================================ */
(function () {
  'use strict';
  if (window.IxSplitStory) return;
  var VERSION = '1.0.0';
  var MIN_PHOTOS = 2;                                                                    // HC-P-FIP-1
  var MAX_SEEN = 2, MIN_LEN = 4;                                                         // HC-P-FIP-2
  var MATCHED = 0.35;                                                                    // HC-P-FIP-3
  var GENERIC = {};
  ('photo picture image gallery snapshot meet page continued story stories more about from with your their this that ' +
   'news local community event winter spring summer fall autumn january february march april june july august september ' +
   'october november december monday tuesday wednesday thursday friday saturday sunday holiday year annual month week ' +
   'section issue feature corner spotlight').split(' ').forEach(function (w) { GENERIC[stem(w)] = 1; });     // HC-P-FIP-2

  function stem(w) { return w.length > 4 ? w.replace(/(?:'s|s)$/, '') : w; }
  function words(s) {   // [{ stem, shown }]
    var seen = {}, out = [];
    String(s || '').replace(/[\u2018\u2019]/g, "'").split(/[^A-Za-z0-9\u00C0-\u024F']+/).forEach(function (raw) {
      var shown = raw.replace(/^'+|'+$/g, ''), w = stem(shown.toLowerCase());
      if (w.length < MIN_LEN || /^\d+$/.test(w) || GENERIC[w] || seen[w]) return;
      seen[w] = 1; out.push({ stem: w, shown: shown });
    });
    return out;
  }
  function sharedWord(a, b, titles, ignore) {
    var skip = {}, df = {};
    words([].concat(ignore || []).join(' ')).forEach(function (w) { skip[w.stem] = 1; });
    (titles || []).forEach(function (t) { words(t).forEach(function (w) { df[w.stem] = (df[w.stem] || 0) + 1; }); });
    var inB = {}; words(b).forEach(function (w) { inB[w.stem] = 1; });
    var hits = words(a).filter(function (w) { return inB[w.stem] && !skip[w.stem] && (df[w.stem] || 0) <= MAX_SEEN; });
    hits.sort(function (x, y) { return y.stem.length - x.stem.length; });
    return hits.length ? hits[0].shown : '';
  }
  function photosWord(n) { return n + ' photo' + (n === 1 ? '' : 's'); }

  function check(o) {
    o = o || {};
    var a = o.prev || {}, b = o.next || {};
    if (!a.title || !b.title) return null;
    var noBy = !String(b.byline || '').trim(), n = Number(b.images) || 0;
    var folder = a.folder && b.folder && a.folder === b.folder ? String(a.folder) : '';
    if (folder && Number(a.score) >= MATCHED && Number(b.score) >= MATCHED) {
      return { word: '', folder: folder, why: 'Both match the same Intake folder, \u201c' + folder + '\u201d.' };
    }
    if (!noBy || n < MIN_PHOTOS) return null;
    var word = sharedWord(a.title, b.title, o.titles, o.ignore);
    if (!word) return null;
    return { word: word, folder: '', why: '\u201c' + String(b.title).trim() + '\u201d has no byline, is mostly photos (' + n + '), and both headlines say \u201c' + word + '\u201d.' };
  }

  window.IxSplitStory = { version: VERSION, check: check, sharedWord: sharedWord, photosWord: photosWord };
})();
