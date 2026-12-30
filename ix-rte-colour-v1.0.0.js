// ix-rte-colour-v1.0.0.js
/* ════════════════════════════════════════════════════════════════════
   ix-rte-colour · v1.0.0 · 30 Dec 2026 · File Intake · Photos and Split Stories Build 1

   "Font colour" for a Trix editor: the title's own colours and nothing
   else (Jeff, 30 Dec). Used by the Article form's Body editor
   (ta-asf-article v1.0.66).

   What the writer gets
     · An "A Font colour" button after Link. Its bar shows the colour of
       the words the cursor is in.
     · A menu headed with the title's name: Text ("back to normal"), Main,
       Highlight, Accent, Second accent. A colour too light to read on the
       page is shown, and used, a shade deep enough to read
       (ix-title-design v1.0.2, 4.5 to 1).
     · Words that are a link or a Button keep the link's own colour.

   How a colour is kept
     In the editor a colour is a Trix text attribute drawn as a plain HTML
     tag (TAGS below), the way ix-rte-link keeps the Button. toStored()
     turns it into <span class="ix-c-highlight">; toEditor() turns it back.
     The name is saved, never the hex, so the words follow the title's
     colour if it changes. ix-article-body v1.0.3 colours the class and the
     editor's tag with one rule. Newsletters print article words without
     colour, as they do bold.

   §PAIR ix-article-body: TAGS and the ix-c- classes are the same there.

   API
     IxRteColour.version
     IxRteColour.register()              before any trix-editor is created
     IxRteColour.attach(editorEl, opts)  opts.toolbar, opts.titleName()
     IxRteColour.toStored(html) / .toEditor(html)

   HARDCODING: HC-P-FIP-13 (the four colours offered and the tag each uses
   in the editor).
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxRteColour && window.IxRteColour.version) return;

  var VERSION = '1.0.0';
  // HC-P-FIP-13 · platform rule. key = the title design's own key (ix-title-design COLOURS). The tags carry no bold or
  // italic of their own, because Trix reads both from the drawn text.
  var COLS = [
    { key: 'main',      attr: 'ixColMain',      tag: 'samp', label: 'Main' },
    { key: 'highlight', attr: 'ixColHighlight', tag: 'kbd',  label: 'Highlight' },
    { key: 'accent',    attr: 'ixColAccent',    tag: 'data', label: 'Accent' },
    { key: 'accent2',   attr: 'ixColAccent2',   tag: 'bdi',  label: 'Second accent' }
  ];
  var CLS = 'ix-c-';
  var WORDS = {
    button: 'Font colour', text: 'Text', normal: 'back to normal', deep: 'deepened to read',
    none: 'This title’s colours have not loaded, so only Text is here.',
    empty: 'No words are selected. The colour starts where you type.',
    of: '’s colours'
  };

  function register() {
    var T = window.Trix, ta = T && T.config && T.config.textAttributes;
    if (!ta) return false;
    COLS.forEach(function (c) { if (!ta[c.attr]) ta[c.attr] = { tagName: c.tag, inheritable: true }; });
    return true;
  }

  function frag(html) { var d = document.createElement('div'); d.innerHTML = String(html || ''); return d; }
  function swap(el, to) { while (el.firstChild) to.appendChild(el.firstChild); el.parentNode.replaceChild(to, el); }

  function toStored(html) {
    html = html || '';
    if (!COLS.some(function (c) { return html.indexOf('<' + c.tag) > -1; })) return html;
    var d = frag(html);
    COLS.forEach(function (c) {
      Array.prototype.slice.call(d.querySelectorAll(c.tag)).forEach(function (el) {
        var s = document.createElement('span'); s.className = CLS + c.key; swap(el, s);
      });
    });
    return d.innerHTML;
  }
  function toEditor(html) {
    html = html || '';
    if (html.indexOf(CLS) < 0) return html;
    var d = frag(html);
    COLS.forEach(function (c) {
      Array.prototype.slice.call(d.querySelectorAll('.' + CLS + c.key)).forEach(function (el) { swap(el, document.createElement(c.tag)); });
    });
    return d.innerHTML;
  }

  /* ── one editor ── */
  function attach(el, opts) {
    if (!el || el._ixRteColour) return;
    opts = opts || {};
    var tb = opts.toolbar, group = tb && tb.querySelector('.trix-button-group--text-tools');
    if (!group) return;                                    // the toolbar is not drawn yet: call again
    el._ixRteColour = true;
    var menu = null;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'ix-rte-col-btn'; btn.tabIndex = -1;
    btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
    btn.title = 'Colour the selected words';
    btn.innerHTML = '<span class="ix-rte-col-a">A</span>' + WORDS.button;
    var link = group.querySelector('[data-trix-attribute="href"]');
    group.insertBefore(btn, link ? link.nextSibling : null);

    function active() { var e = el.editor; return e ? COLS.filter(function (c) { return e.attributeIsActive(c.attr); })[0] || null : null; }
    function paint() {
      var c = active();
      btn.querySelector('.ix-rte-col-a').style.borderBottomColor = c ? 'var(--ix-t-read-' + c.key + ')' : 'var(--ix-t-text)';
    }
    function pick(c) {
      var e = el.editor;
      el.focus();
      e.recordUndoEntry('Font colour');
      COLS.forEach(function (x) { if (x !== c && e.attributeIsActive(x.attr)) e.deactivateAttribute(x.attr); });
      // words of several colours: none is "active", so each is taken off the whole range first
      var r = e.getSelectedRange();
      if (r[0] !== r[1]) COLS.forEach(function (x) { if (x !== c) e.deactivateAttribute(x.attr); });
      if (c) e.activateAttribute(c.attr);
      close(); paint();
    }
    function close() {
      if (menu) { menu.remove(); menu = null; }
      btn.setAttribute('aria-expanded', 'false');
      document.removeEventListener('mousedown', outside, true);
      document.removeEventListener('keydown', keys, true);
      document.removeEventListener('scroll', moved, true);
    }
    function moved(e) { if (menu && !menu.contains(e.target) && e.target !== el) close(); }   // the menu is fixed to the window
    function outside(e) { if (menu && !menu.contains(e.target) && !btn.contains(e.target)) close(); }
    function keys(e) { if (menu && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); el.focus(); } }
    function open() {
      var D = (window.IxTitleDesign && window.IxTitleDesign.design) || null, cur = active();
      var read = (window.IxTitleDesign && window.IxTitleDesign.readable) || {};
      menu = document.createElement('div');
      menu.className = 'ix-rte-col'; menu.setAttribute('role', 'menu');
      var h = document.createElement('div'); h.className = 'ix-rte-col-h';
      h.textContent = (opts.titleName ? opts.titleName() : 'This title') + WORDS.of;
      menu.appendChild(h);
      var rows = [{ key: 'text', label: WORDS.text, note: WORDS.normal, hex: 'var(--ix-t-text)', c: null }];
      COLS.forEach(function (c) { if (D && D[c.key]) rows.push({ key: c.key, label: c.label, note: read[c.key] && read[c.key].deepened ? WORDS.deep : '', hex: 'var(--ix-t-read-' + c.key + ')', c: c }); });
      rows.forEach(function (r) {
        var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.setAttribute('data-ix-col', r.key);
        b.setAttribute('aria-checked', r.c === cur ? 'true' : 'false');
        var s = document.createElement('i'), n = document.createElement('b'), t = document.createElement('span');
        s.style.background = r.hex; n.style.color = r.hex; n.textContent = r.label; t.textContent = r.note;
        b.appendChild(s); b.appendChild(n); b.appendChild(t);
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });      // the editor keeps its selected words
        b.addEventListener('click', function (e) { e.preventDefault(); pick(r.c); });
        menu.appendChild(b);
      });
      var rg = el.editor.getSelectedRange(), says = rows.length < 2 ? WORDS.none : rg[0] === rg[1] ? WORDS.empty : '';
      if (says) { var p = document.createElement('p'); p.textContent = says; menu.appendChild(p); }
      document.body.appendChild(menu);
      var q = btn.getBoundingClientRect();
      menu.style.left = Math.max(8, Math.min(q.left, document.documentElement.clientWidth - menu.offsetWidth - 8)) + 'px';
      menu.style.top = (q.bottom + 6) + 'px';
      btn.setAttribute('aria-expanded', 'true');
      document.addEventListener('mousedown', outside, true);
      document.addEventListener('keydown', keys, true);
      document.addEventListener('scroll', moved, true);
    }
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    btn.addEventListener('click', function (e) { e.preventDefault(); if (menu) close(); else open(); });
    el.addEventListener('trix-selection-change', paint);
    el.addEventListener('trix-attributes-change', paint);
    paint();
  }

  window.IxRteColour = { version: VERSION, register: register, attach: attach, toStored: toStored, toEditor: toEditor };
  try { console.log('[ix-rte-colour] v' + VERSION + ' loaded'); } catch (e) {}
})();
