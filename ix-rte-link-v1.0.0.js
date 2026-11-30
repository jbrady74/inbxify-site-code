// ix-rte-link-v1.0.0.js
/* ════════════════════════════════════════════════════════════════════
   ix-rte-link · v1.0.0 · Title Branding S2 · 30 Nov 2026

   The link box and the Button choice for any Trix editor. Used by the
   Article form's Body editor (ta-asf-article) and the pop-out editor
   (ta-rte). Replaces Trix's own link dialog and ta-rte v1.1.25's popover.

   What the writer gets (R8, R7)
     · Select words, press the link button or Cmd-K: the link box opens
       under the words. Address, Style (Link | Button), Apply, Cancel.
     · Click an existing link: the box shows its address with Edit,
       Remove, Open and Cancel.
     · Paste an address while words are selected: the words become a link.
     · Enter applies, Esc closes. Nothing is applied until Apply.
     · With no words selected, the box says to select the words first
       (no address is inserted as text).

   How the Button is kept
     In the editor the Button is a Trix text attribute, "ixCta", drawn as
     <ins> inside the link. Trix keeps only the address on a link, so a
     class cannot live in the editor. On the way out (save) toStored()
     turns it into <a class="ix-cta" href="…">; on the way in toEditor()
     turns <a class="ix-cta"> back into the <ins> form. Webflow keeps the
     class on a Rich Text save (Test 1, 29 Nov). The look comes from
     ix-article-body (the class and the editor's <ins> share one rule).

   API
     IxRteLink.version
     IxRteLink.register()            add the ixCta attribute to Trix. Call
                                     before any trix-editor is created.
     IxRteLink.attach(editorEl, opts) wire one trix-editor. opts.toolbar is
                                     the trix-toolbar (found from the
                                     editor's toolbar attribute if left out)
     IxRteLink.toStored(html)        editor HTML → HTML to save
     IxRteLink.toEditor(html)        saved HTML → HTML to load into Trix
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.IxRteLink && window.IxRteLink.version) return;

  var VERSION = '1.0.0';
  var ATTR = 'ixCta';
  var TAG = 'ins';
  var CTA_CLASS = 'ix-cta';
  var WORDS = {
    placeholder: 'Paste or type the address',
    style: 'Style', link: 'Link', button: 'Button',
    apply: 'Apply', cancel: 'Cancel', edit: 'Edit', remove: 'Remove', open: 'Open',
    selectFirst: 'Select the words first, then add the link.',
    bad: 'That does not look like a web address, email or phone number.'
  };

  function log(m) { try { console.log('[ix-rte-link] ' + m); } catch (e) {} }

  /* ── Trix attribute ── */
  function register() {
    var T = window.Trix;
    if (!T || !T.config || !T.config.textAttributes) return false;
    var ta = T.config.textAttributes;
    if (!ta[ATTR]) ta[ATTR] = { tagName: TAG, inheritable: false };
    // Trix reads bold from the computed weight. The Button's words are
    // drawn at 600, which Trix would take for bold on every load: words
    // inside the Button are never read as bold.
    if (ta.bold && typeof ta.bold.parser === 'function' && !ta.bold._ixRteLink) {
      var orig = ta.bold.parser;
      ta.bold.parser = function (el) { if (el && el.closest && el.closest(TAG)) return false; return orig.apply(this, arguments); };
      ta.bold._ixRteLink = true;
    }
    return true;
  }

  /* ── HTML in and out ── */
  function frag(html) { var d = document.createElement('div'); d.innerHTML = String(html || ''); return d; }
  function unwrap(el) { var p = el.parentNode; while (el.firstChild) p.insertBefore(el.firstChild, el); p.removeChild(el); }

  function toStored(html) {
    if (!html || html.indexOf('<' + TAG) < 0) return html || '';
    var d = frag(html);
    Array.prototype.slice.call(d.querySelectorAll(TAG)).forEach(function (ins) {
      var up = ins.parentNode && ins.parentNode.closest ? ins.parentNode.closest('a') : null;
      if (up) up.classList.add(CTA_CLASS);
      Array.prototype.forEach.call(ins.querySelectorAll('a'), function (a) { a.classList.add(CTA_CLASS); });
      unwrap(ins);
    });
    return d.innerHTML;
  }

  function toEditor(html) {
    if (!html || html.indexOf(CTA_CLASS) < 0) return html || '';
    var d = frag(html);
    Array.prototype.forEach.call(d.querySelectorAll('a.' + CTA_CLASS), function (a) {
      var ins = document.createElement(TAG);
      while (a.firstChild) ins.appendChild(a.firstChild);
      a.appendChild(ins);
      a.classList.remove(CTA_CLASS);
      if (!a.getAttribute('class')) a.removeAttribute('class');
    });
    return d.innerHTML;
  }

  /* ── addresses ── */
  function cleanUrl(v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
    if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) return 'mailto:' + v;
    if (/^\+?[\d\s().-]{7,}$/.test(v)) return 'tel:' + v.replace(/[^\d+]/g, '');
    if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(v)) return 'https://' + v;
    return null;
  }
  function looksLikeUrl(v) { v = String(v || '').trim(); return !/\s/.test(v) && /^(https?:\/\/|www\.)\S+\.\S+/i.test(v); }

  /* ── one editor ── */
  function attach(el, opts) {
    if (!el || el._ixRteLink) return;
    opts = opts || {};
    register();
    var st = { el: el, range: null, mode: '', box: null };
    el._ixRteLink = st;
    function ed() { return el.editor; }
    function toolbar() {
      if (opts.toolbar) return opts.toolbar;
      var id = el.getAttribute('toolbar');
      return id ? document.getElementById(id) : el.toolbarElement || null;
    }

    function attrsAt(range) {
      try { return ed().getDocument().getCommonAttributesAtRange(range) || {}; } catch (e) { return {}; }
    }
    // The whole run of one link around a position (public Trix API only)
    function linkRangeAt(pos) {
      var doc = ed().getDocument(), len = doc.getLength();
      var probe = attrsAt([pos, pos + 1]).href ? pos : (pos > 0 && attrsAt([pos - 1, pos]).href ? pos - 1 : -1);
      if (probe < 0) return null;
      var href = attrsAt([probe, probe + 1]).href, s = probe, e = probe + 1;
      while (s > 0 && attrsAt([s - 1, s]).href === href) s--;
      while (e < len && attrsAt([e, e + 1]).href === href) e++;
      return { range: [s, e], href: href, cta: !!attrsAt([s, e])[ATTR] };
    }
    // The run of the link that was clicked: same address and same words.
    // Read from the document, not from the cursor, which Trix may not have
    // moved yet when the click arrives.
    function linkRangeFor(a) {
      var href = a.getAttribute('href') || '', words = (a.textContent || '').trim();
      var doc = ed().getDocument(), text = doc.toString(), len = doc.getLength(), i = 0, best = null;
      while (i < len) {
        if (attrsAt([i, i + 1]).href === href) {
          var s = i, e = i + 1;
          while (e < len && attrsAt([e, e + 1]).href === href) e++;
          var hit = { range: [s, e], href: href, cta: !!attrsAt([s, e])[ATTR] };
          if (text.slice(s, e).trim() === words) return hit;
          if (!best) best = hit;
          i = e;
        } else i++;
      }
      return best;
    }

    /* the box */
    function close() {
      if (st.box) { st.box.remove(); st.box = null; }
      st.mode = '';
      document.removeEventListener('mousedown', outside, true);
      document.removeEventListener('keydown', keys, true);
    }
    function outside(e) { if (st.box && !st.box.contains(e.target)) close(); }
    function keys(e) {
      if (!st.box) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); try { el.focus(); } catch (x) {} }
    }
    function place(box) {
      var r = null;
      try { var s = window.getSelection(); if (s && s.rangeCount && el.contains(s.anchorNode)) r = s.getRangeAt(0).getBoundingClientRect(); } catch (e) {}
      if ((!r || (!r.width && !r.height)) && st.anchor) r = st.anchor.getBoundingClientRect();
      if (!r || (!r.width && !r.height)) r = el.getBoundingClientRect();
      var left = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - box.offsetWidth - 8));
      box.style.left = left + 'px';
      box.style.top = (r.bottom + window.scrollY + 8) + 'px';
    }
    function shell() {
      close();
      var b = document.createElement('div');
      b.className = 'ix-rte-link';
      b.setAttribute('role', 'dialog');
      document.body.appendChild(b);
      st.box = b;
      setTimeout(function () { document.addEventListener('mousedown', outside, true); document.addEventListener('keydown', keys, true); }, 0);
      return b;
    }
    function btn(cls, text, fn) {
      var x = document.createElement('button'); x.type = 'button'; x.className = cls; x.textContent = text;
      x.addEventListener('mousedown', function (e) { e.preventDefault(); });
      x.addEventListener('click', function (e) { e.preventDefault(); fn(); });
      return x;
    }

    function openEdit(href, cta, isExisting) {
      var b = shell(); st.mode = 'edit';
      var input = document.createElement('input');
      input.type = 'text'; input.className = 'ix-rte-link-in'; input.placeholder = WORDS.placeholder;
      input.value = href || ''; input.setAttribute('aria-label', WORDS.placeholder);
      var msg = document.createElement('div'); msg.className = 'ix-rte-link-msg';
      var row = document.createElement('div'); row.className = 'ix-rte-link-row';
      var lab = document.createElement('span'); lab.className = 'ix-rte-link-lab'; lab.textContent = WORDS.style;
      var seg = document.createElement('div'); seg.className = 'ix-rte-link-seg';
      var style = cta ? 'button' : 'link';
      var bL = btn('', WORDS.link, function () { style = 'link'; paintSeg(); });
      var bB = btn('', WORDS.button, function () { style = 'button'; paintSeg(); });
      function paintSeg() { bL.classList.toggle('on', style === 'link'); bB.classList.toggle('on', style === 'button'); }
      seg.appendChild(bL); seg.appendChild(bB); paintSeg();
      row.appendChild(lab); row.appendChild(seg);
      var act = document.createElement('div'); act.className = 'ix-rte-link-act';
      var apply = btn('ix-btn ix-btn--primary ix-rte-link-apply', WORDS.apply, doApply);
      act.appendChild(apply);
      if (isExisting) act.appendChild(btn('ix-btn ix-btn--ghost', WORDS.remove, doRemove));
      act.appendChild(btn('ix-revert ix-rte-link-cancel', WORDS.cancel, function () { close(); try { el.focus(); } catch (e) {} }));
      b.appendChild(input); b.appendChild(row); b.appendChild(msg); b.appendChild(act);
      function paintApply() { apply.disabled = !input.value.trim(); }
      input.addEventListener('input', function () { msg.textContent = ''; paintApply(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doApply(); } });
      paintApply();
      place(b);
      setTimeout(function () { input.focus(); input.select(); }, 0);

      function doApply() {
        var url = cleanUrl(input.value);
        if (!url) { msg.textContent = WORDS.bad; return; }
        var e = ed();
        e.setSelectedRange(st.range);
        e.activateAttribute('href', url);
        if (style === 'button') e.activateAttribute(ATTR); else e.deactivateAttribute(ATTR);
        e.setSelectedRange([st.range[1], st.range[1]]);
        close();
        try { el.focus(); } catch (x) {}
      }
    }

    function doRemove() {
      var e = ed();
      e.setSelectedRange(st.range);
      e.deactivateAttribute(ATTR);
      e.deactivateAttribute('href');
      e.setSelectedRange([st.range[1], st.range[1]]);
      close();
      try { el.focus(); } catch (x) {}
    }

    function openView(found) {
      var b = shell(); st.mode = 'view';
      var addr = document.createElement('a');
      addr.className = 'ix-rte-link-addr'; addr.href = found.href; addr.target = '_blank'; addr.rel = 'noopener';
      addr.textContent = found.href; addr.title = found.href;
      var tag = document.createElement('span'); tag.className = 'ix-rte-link-tag'; tag.textContent = found.cta ? WORDS.button : WORDS.link;
      var top = document.createElement('div'); top.className = 'ix-rte-link-row'; top.appendChild(tag); top.appendChild(addr);
      var act = document.createElement('div'); act.className = 'ix-rte-link-act';
      act.appendChild(btn('ix-btn ix-btn--ghost', WORDS.edit, function () { openEdit(found.href, found.cta, true); }));
      act.appendChild(btn('ix-btn ix-btn--ghost', WORDS.remove, doRemove));
      act.appendChild(btn('ix-btn ix-btn--ghost', WORDS.open + ' \u2197', function () { window.open(found.href, '_blank', 'noopener'); }));
      act.appendChild(btn('ix-revert ix-rte-link-cancel', WORDS.cancel, function () { close(); }));
      b.appendChild(top); b.appendChild(act);
      place(b);
    }

    function openFromSelection() {
      var e = ed(); if (!e) return;
      var r = e.getSelectedRange();
      var found = linkRangeAt(r[0]);
      if (found && (r[0] === r[1] || (r[0] >= found.range[0] && r[1] <= found.range[1]))) {
        st.range = found.range; openEdit(found.href, found.cta, true); return;
      }
      if (r[0] === r[1]) {
        var b = shell(); st.mode = 'hint';
        var m = document.createElement('div'); m.className = 'ix-rte-link-msg ix-rte-link-msg--hint'; m.textContent = WORDS.selectFirst;
        var act = document.createElement('div'); act.className = 'ix-rte-link-act';
        act.appendChild(btn('ix-revert ix-rte-link-cancel', WORDS.cancel, function () { close(); try { el.focus(); } catch (x) {} }));
        b.appendChild(m); b.appendChild(act); place(b);
        return;
      }
      st.range = [r[0], r[1]];
      var a = attrsAt(st.range);
      openEdit(a.href || '', !!a[ATTR], !!a.href);
    }

    /* toolbar link button: ours, not Trix's dialog */
    function bindToolbar() {
      var tb = toolbar(); if (!tb || tb._ixRteLink) return !!tb;
      var lb = tb.querySelector('[data-trix-attribute="href"], .trix-button--icon-link');
      if (!lb) return false;
      tb._ixRteLink = true;
      lb.removeAttribute('data-trix-action');
      lb.removeAttribute('data-trix-key');
      lb.title = 'Link (Cmd-K)';
      var stop = function (e) { if (e.target.closest && e.target.closest('[data-trix-attribute="href"], .trix-button--icon-link') === lb) { e.preventDefault(); e.stopImmediatePropagation(); } };
      tb.addEventListener('mousedown', stop, true);
      tb.addEventListener('click', function (e) { stop(e); if (e.target.closest && e.target.closest('[data-trix-attribute="href"], .trix-button--icon-link') === lb) openFromSelection(); }, true);
      // Trix's own dialog stays shut
      var dlg = tb.querySelector('[data-trix-dialog="href"]');
      if (dlg) dlg.style.display = 'none';
      return true;
    }
    if (!bindToolbar()) {
      el.addEventListener('trix-initialize', bindToolbar);
      setTimeout(bindToolbar, 0);
    }

    /* Cmd-K / Ctrl-K */
    el.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === 'k') {
        e.preventDefault(); e.stopImmediatePropagation(); openFromSelection();
      }
    }, true);

    /* paste an address onto selected words */
    el.addEventListener('paste', function (e) {
      var e2 = ed(); if (!e2) return;
      var r = e2.getSelectedRange(); if (r[0] === r[1]) return;
      var t = (e.clipboardData && e.clipboardData.getData('text/plain')) || '';
      if (!looksLikeUrl(t)) return;
      var url = cleanUrl(t); if (!url) return;
      e.preventDefault(); e.stopImmediatePropagation();
      e2.setSelectedRange(r);
      e2.activateAttribute('href', url);
      e2.setSelectedRange([r[1], r[1]]);
    }, true);

    /* click an existing link */
    el.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || !el.contains(a)) return;
      e.preventDefault();
      setTimeout(function () {
        var e2 = ed(); if (!e2) return;
        var r = e2.getSelectedRange();
        if (r[0] !== r[1]) return;                      // dragging a selection: no box
        var found = linkRangeFor(a);
        if (!found) return;
        st.range = found.range; st.anchor = a;
        openView(found);
      }, 0);
    });

    el.addEventListener('trix-blur', function () { /* the box stays until Cancel, Apply or a click outside */ });
    log('attached to ' + (el.id || el.getAttribute('input') || 'trix-editor'));
  }

  window.IxRteLink = { version: VERSION, register: register, attach: attach, toStored: toStored, toEditor: toEditor };
  register();
  document.addEventListener('trix-before-initialize', register);
  log('v' + VERSION + ' loaded');
})();
