/* ta-print-lead-v1.0.0.js
   v1.0.0 (30 Dec 2026, Print Front Page S1, Jeff: "swapping the lead story by hand") THE FRONT PAGE'S LEAD STORY, PER PRINT ISSUE.
     · Only for a title with no current newsletter: its front page is built from print. Any other title sees nothing here.
     · Print Issues: the row of the issue on the front page now, and of each coming one, says which story leads, with
       Change. ta-print-issues v3.13.0 prints the
       line (lineHtml) and calls open(name).
     · The pop-up lists the issue's published, unpaid stories, longest first, and "Choose automatically" (the longest one
       with a photo). Nothing is kept until Save; ix-issue-data reads the choice back before it answers.
   NEEDS ix-issue-data v1.0.270, ta-print-lead v1.0.0.css, ix-modals, ix-buttons, TA_CONFIG.planList and taItemId.
   If the list cannot be read, no line shows and the console says why. HARDCODING: none. */
(function () {
  'use strict';
  if (window.TaPrintLead) return;
  var TAG = '[ta-print-lead]', L = null, M = null, loading = null;
  function cfg() { return window.TA_CONFIG || {}; }
  function base() { return String(cfg().planBoard || cfg().planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, ''); }   /* as ta-admaker workerBase */
  function taId() { var el = document.querySelector('.ta-item'); return String(cfg().taItemId || (el && (el.getAttribute('data-title-id') || el.getAttribute('title-admin-id') || el.getAttribute('data-title-admin-id'))) || '').trim(); }
  function key(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function token() {
    var m = window.$memberstackDom;
    if (!m || typeof m.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page'));
    return Promise.resolve(m.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in. Sign in and try again'); return t; });
  }
  function call(body) {
    if (!base() || !/^[0-9a-f]{24}$/.test(taId())) return Promise.reject(new Error('TA_CONFIG.planList or taItemId is not on this page'));
    return token().then(function (t) {
      var o = { method: body ? 'POST' : 'GET', credentials: 'omit', headers: { Authorization: 'Bearer ' + t } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.ixLabel = 'Lead story'; o.body = JSON.stringify(Object.assign({ taId: taId() }, body)); }
      return fetch(base() + '/print-lead' + (body ? '' : '?taId=' + encodeURIComponent(taId())), o);
    }).then(function (r) { return r.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (e) {}
      if (!j) throw new Error('ix-issue-data answered HTTP ' + r.status); if (!j.ok) throw new Error(j.error || 'ix-issue-data said no'); return j; }); });
  }
  function changed() { if (window.IxRefresh && window.IxRefresh.emit) window.IxRefresh.emit('print-lead:changed', {}); }
  function load() {
    if (loading) return loading;
    loading = call().then(function (j) { L = j; loading = null; (j.problems || []).forEach(function (p) { console.warn(TAG, p); }); changed(); return j; },
      function (e) { loading = null; console.warn(TAG, 'the lead stories could not be read: ' + ((e && e.message) || e)); throw e; });
    return loading;
  }
  function issue(name) { return L && L.print ? (L.issues || []).filter(function (x) { return x.key === key(name); })[0] || null : null; }
  /* the issue on the front page now, and the ones to come: an older issue leads nothing (issues are newest first) */
  function leads(I) { var now = L.issues.filter(function (x) { return x.up; })[0]; return !I.up || I === now; }
  function story(I, id) { return I.stories.filter(function (s) { return s.id === id; })[0] || null; }
  function lineHtml(name) {
    var I = issue(name); if (!I || !I.stories.length || !leads(I)) return '';
    var s = story(I, I.chosen || I.auto); if (!s) return '';
    return '<span class="tpi-meta tpl-line"><span class="tpl-name">Front page lead: ' + esc(s.name) + (I.chosen ? ' (your pick)' : '') + '</span>' +
      '<button type="button" class="tpl-go" data-tpl-open="' + esc(I.name) + '">Change</button></span>';
  }

  function dirty() { return M && (M.pick || null) !== (M.I.chosen || null); }
  function row(id, pic, title, meta) {
    var on = (M.pick || '') === id;
    return '<label class="tpl-row' + (on ? ' is-on' + (dirty() ? ' is-changed' : '') : '') + '"><input type="radio" name="tpl-lead" value="' + esc(id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="tpl-pic">' + pic + '</span><span class="tpl-mid"><span class="tpl-t">' + esc(title) + '</span><span class="tpl-m">' + esc(meta) + '</span></span></label>';
  }
  function img(s) { return s && s.image ? '<img src="' + esc(s.image) + '" alt="">' : 'No photo'; }
  function render() {
    var I = M.I, a = story(I, I.auto), ov = M.ov, was = ov.querySelector('.ix-modal-body'), top = was ? was.scrollTop : 0;
    ov.innerHTML = '<div class="ix-modal' + (M.busy ? ' is-locked' : '') + '" role="dialog" aria-modal="true" aria-label="Front page lead"><div class="ix-modal-bar"></div>' +
      '<div class="ix-modal-head"><div class="ix-modal-title-block"><h3 class="ix-modal-title">Front page lead, ' + esc(I.name) + '</h3></div></div>' +
      '<div class="ix-modal-body"><p class="tpl-say">The big story at the top of the front page' + (I.up ? '.' : ' from ' + esc(day(I.date)) + '.') + ' Paid stories cannot lead, so they are not listed.</p>' +
      '<div class="tpl-list" role="radiogroup" aria-label="Lead story">' +
        row('', img(a), 'Choose automatically', a ? 'The longest story with a photo: ' + a.name : 'The longest story with a photo') +
        I.stories.map(function (s) { return row(s.id, img(s), s.name, s.words.toLocaleString() + ' words'); }).join('') + '</div></div>' +
      '<div class="ix-modal-footer"><span class="tpl-err" role="alert">' + esc(M.err || '') + '</span><div class="ix-modal-footer-right">' +
        '<button type="button" class="ix-btn ix-btn--secondary" data-tpl-x="1">Cancel</button>' +
        '<button type="button" class="ix-btn ix-btn--primary ix-btn--gold" data-tpl-save="1"' + (dirty() && !M.busy ? '' : ' disabled') + '>' + (M.busy ? 'Saving\u2026' : 'Save') + '</button></div></div></div>';
    ov.querySelector('.ix-modal-body').scrollTop = top;
  }
  function day(d) { var p = String(d).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); }
  function close() { if (!M) return; document.removeEventListener('keydown', esckey); M.ov.remove(); var b = M.back; M = null; if (b && b.isConnected) b.focus(); }
  function esckey(e) { if (e.key === 'Escape' && M && !M.busy) close(); }
  function open(name) {
    var I = issue(name); if (!I || M) return;
    var ov = document.createElement('div'); ov.className = 'ix-overlay tpl-ov';
    M = { I: I, pick: I.chosen || '', ov: ov, err: '', busy: false, back: document.activeElement };
    document.body.appendChild(ov); render();
    ov.addEventListener('change', function (e) { if (!M || M.busy || e.target.name !== 'tpl-lead') return; M.pick = e.target.value; M.err = ''; render();
      var c = ov.querySelector('input:checked'); if (c) c.focus({ preventScroll: true }); });
    ov.addEventListener('click', function (e) {
      if (!M || M.busy) return;
      if (e.target.closest('[data-tpl-x]') || (e.target === ov && !dirty())) { close(); return; }
      if (e.target.closest('[data-tpl-save]') && dirty()) save();
    });
    document.addEventListener('keydown', esckey);
    var c = ov.querySelector('input:checked'); if (c) c.focus({ preventScroll: true });
  }
  function save() {
    var mine = M; M.busy = true; M.err = ''; render();
    call({ issue: M.I.key, articleId: M.pick || null }).then(function (j) {
      L.issues = L.issues.map(function (x) { return x.key === j.issue.key ? j.issue : x; });
      if (M === mine) close(); changed();
      var s = story(j.issue, j.issue.chosen || j.issue.auto);
      if (window.IxToast && window.IxToast.show) window.IxToast.show('\u201c' + (s ? s.name : '') + '\u201d leads the front page' + (j.issue.up ? '. Readers see it within a minute or two.' : ' from ' + day(j.issue.date) + '.'), 'ok');
    }).catch(function (e) { if (M !== mine) return; M.busy = false; M.err = 'Not saved: ' + ((e && e.message) || e) + ' Nothing was changed.'; render(); });
  }
  window.TaPrintLead = { version: '1.0.0', load: load, lineHtml: lineHtml, open: open };
})();
