/* ta-print-editions-v1.0.0.js
   v1.0.0 (29 Dec 2026, Past Flipbooks S1) A NEW PRINT IMPORT JOINS THE TITLE'S PRINT EDITIONS BY ITSELF.
     · The issue date typed in "Read the PDF" (ta-print-issues v3.12.0) is kept with ix-content as soon as reading starts.
     · When an Intake Review finishes (IxRefresh "print-review:finished"), the issue and its stored PDF join the list, and
       this browser makes its page pictures while Jeff works on. If the page is closed first nothing is lost: Quill,
       Onboarding, Past issues shows the issue with "Make pages".
     · Readers see it only when the title's print editions are switched on (Quill) and its date has come.
     A failure here never stops the import; it says so in one line.
   NEEDS ix-content v1.7.11, ix-edition-maker v1.0.0, ix-refresh-helper. TA_CONFIG.contentUrl. HARDCODING: HC-P-PF1-14 the words. */
(function () {
  'use strict';
  if (window.TaPrintEditions) return;
  function api() { return String((window.TA_CONFIG || {}).contentUrl || '').replace(/\/+$/, ''); }
  function token() { var m = window.$memberstackDom; return m && typeof m.getMemberCookie === 'function' ? Promise.resolve(m.getMemberCookie()) : Promise.resolve(null); }
  function say(t, kind) { if (window.IxToast && window.IxToast.show) window.IxToast.show(t, kind || 'ok'); }
  function why(e) { return (e && e.message) || String(e); }
  function join(o) { var M = window.IxEditionMaker; return api() && M ? M.post(api(), token, '/editions/join', o) : Promise.reject(new Error('ix-content or ix-edition-maker is not on this page')); }
  function date(o) {   // { taId, name, date }
    if (!o || !o.date) return Promise.resolve(null);
    return join({ taId: o.taId, name: String(o.name || '').trim(), date: o.date }).catch(function (e) {
      console.warn('[ta-print-editions] date not kept: ' + why(e)); say('The issue date was not kept: ' + why(e) + ' Set it in Quill, Onboarding, Past issues.', 'error'); });
  }
  function finished(d) {
    if (!d || !d.taId || !d.issueName || !d.pdfUrl) return;
    join({ taId: d.taId, name: d.issueName, url: d.pdfUrl }).then(function (j) {
      if (j.edition.rev) return null;
      return window.IxEditionMaker.make({ id: j.edition.id, api: api(), token: token }).then(function (x) {
        say(d.issueName + ' is in the print archive, ' + x.edition.pages + ' pages.' + (x.edition.date ? '' : ' It still needs its issue date (Quill, Onboarding, Past issues).')); });
    }).catch(function (e) { console.warn('[ta-print-editions] ' + why(e)); say(d.issueName + ' is not in the print archive yet: ' + why(e) + ' Finish it in Quill, Onboarding, Past issues.', 'error'); });
  }
  window.TaPrintEditions = { version: '1.0.0', date: date, finished: finished };
  if (window.IxRefresh && window.IxRefresh.on) window.IxRefresh.on('print-review:finished', finished);
  else console.warn('[ta-print-editions] ix-refresh-helper is not on this page before this file.');
})();
