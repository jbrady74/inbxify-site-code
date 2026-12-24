/* ix-timeline-v1.0.0.js
   INBXIFY · THE STANDARD WAY TO SHOW NOTES AND TRACKING LISTS (24 Dec 2026, 🪶 QUILL - Proposal Deck S1)
   Jeff, 24 Dec (voice): one standard display for notes, with "more ceremony that makes it clear from one entry to the other …
   padding, indentation, bold facing"; perfected on the sales steps, then used on Intel and any other tracking list.
   Picture approved 24 Dec. First users: quill-sales (Sales steps), quill-prospecting (Intel).

   ONE ENTRY. A bold date in its own column · a marker on a line · a bold title · a small line for the source · the words,
   indented · actions at the right · a rule and even space before the next one.

     IxTimeline.html([ {
       id:    'n1',                 // data-tl on the entry
       kind:  'done' | 'note' | 'next' | 'later',     // green check · gold dot · the boxed next one · grey, still to come
       date:  '2026-12-09',         // or '' ; noDate: words to show when a finished entry has none
       mark:  '4',                  // in the marker, for next and later
       tag:   'NEXT STEP',          // small line above the title
       title: 'First contact made', pill: '<span …>' (HTML), sub: 'Call with …', text: 'plain text, line breaks kept',
       acts:  '<button class="ixtl-a" …>Edit</button>',   // HTML, the caller's own
       form:  '…',                  // HTML under the title (boxes to fill in)
       set:   true                  // changed and not saved: gold edge
     } ])
   Plain text is escaped here; pill, acts and form are the caller's HTML. The caller handles every click.
   Classes for the caller's own parts: ixtl-a (text button), ixtl-b (button; ixtl-b out), ixtl-in (box; set = changed, bad),
   ixtl-do (a row of boxes), ixtl-bar (the row above), ixtl-pill (filter; on).
   NEEDS ix-timeline-v1.0.0.css and ix-tokens. HARDCODING: none (the words are the caller's). */
(function () {
  'use strict';
  if (window.IxTimeline) return;
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function date(d, none) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? M[m[2] - 1] + ' ' + Number(m[3]) + '<small>' + m[1] + '</small>' : none ? '<small>' + esc(none) + '</small>' : ''; }
  function entry(e, i, all) {
    return '<li class="ixtl-e ' + e.kind + (i ? '' : ' first') + (i === all.length - 1 ? ' last' : '') + (e.set ? ' set' : '') + '" data-tl="' + esc(e.id) + '"><div class="ixtl-d">' + date(e.date, e.noDate) + '</div>' +
      '<div class="ixtl-m"><i>' + (e.kind === 'done' ? '✓' : esc(e.mark || '')) + '</i></div><div class="ixtl-c">' + (e.tag ? '<div class="ixtl-t">' + esc(e.tag) + '</div>' : '') +
      '<h4>' + esc(e.title) + (e.pill || '') + '</h4>' + (e.sub ? '<div class="ixtl-s">' + esc(e.sub) + '</div>' : '') + (e.text ? '<div class="ixtl-x">' + esc(e.text) + '</div>' : '') + (e.form || '') + '</div>' +
      '<div class="ixtl-as">' + (e.acts || '') + '</div></li>';
  }
  window.IxTimeline = { VERSION: '1.0.0', html: function (list) { return '<ol class="ixtl ix-own">' + list.map(entry).join('') + '</ol>'; } };
})();
