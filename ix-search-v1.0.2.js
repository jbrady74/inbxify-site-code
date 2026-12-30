/* ix-search-v1.0.2.js · INBXIFY · the title site's search (Print Front Page S1, 29 Dec 2026)
   v1.0.2 CLEAR FILTER, AND A RELOAD STARTS CLEAN. Jeff, 29 Dec: "need a clear filter and if reload page - should clear
     filter also". 1 · "Clear filter" shows in the filter box and above the results whenever a filter is set; it drops the
     filter and keeps the words. With words and a filter, the link that drops both reads "Clear all". 2 · Reloading the
     page drops the words and the filter. Coming back from a story still finds the search as it was.
     Pairs with ix-search-v1.0.1.css.
   v1.0.1 Category names lose their leading marker (the orange dot they carry in Webflow), as in the Directory
     (ix-directory clean()). The Worker is still asked with the name as stored. Nothing else changed.
   v1.0.0 One box that finds everything this title has published. Jeff, 29 Dec: articles (every past issue included, full
     text), upcoming events and Directory businesses, with a filter inside the box: what to show, then the section (for
     articles) or the category (for businesses). Homes for sale are left out.
     · WHERE. The shell's full-width slot (IXShell.span), just above the stories and the ads, inside the beige card. It
       stays under the navigation on every screen size. Runs on the pages listed in ON; today the front page only.
     · ANSWERS come from ix-issue-data (GET /search, v1.0.267 and later); nothing is searched in the browser and no story
       is downloaded. A late answer to an older question is dropped. If the answer does not come, the page says so.
     · RESULTS take the place of the stories; the ads stay. Clear (or Esc) brings the stories back, at the same place.
       A reader who opens a result and comes back finds the search as it was (kept in the browser's history entry,
       never in the address).
     Pairs with ix-search-v1.0.0.css, and with ix-front's css for the rows and cards.
     HARDCODING: HC-P-PFP1-5 the page's words (W); HC-P-PFP1-6 the pages it runs on (ON) and the typing pause (PAUSE). */
(function () {
  'use strict';
  var VERSION = '1.0.2', ON = ['home'], PAUSE = 200, SLOW = 350;
  var W = {
    ph: 'Search stories, events and businesses', phShort: 'Search', label: function (n) { return 'Search ' + n; },
    clearBox: 'Clear the search', filter: 'Filter', show: 'Show', section: 'Section', category: 'Category',
    types: [['', 'Everything'], ['articles', 'Articles'], ['events', 'Events'], ['businesses', 'Businesses']],
    allSections: 'All sections', allCategories: 'All categories',
    results: function (n) { return n + (n === 1 ? ' result' : ' results'); }, none: 'Nothing found', forQ: function (q) { return ' for \u201c' + q + '\u201d'; },
    inWhat: function (w) { return ' in ' + w; }, tip: 'Try fewer words, or check the spelling.', clear: 'Clear', clearFilter: 'Clear filter', clearAll: 'Clear all',
    all: function (n, what) { return 'Show all ' + n + ' ' + what.toLowerCase(); }, wait: 'Searching\u2026',
    off: 'The search is not answering right now.', offTip: 'Please try again in a minute.', again: 'Try again'
  };
  var ICON = {
    search: [['circle', { cx: 11, cy: 11, r: 7, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }], ['path', { d: 'm20 20-4-4', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round' }]],
    x: [['path', { d: 'M6 6l12 12M18 6 6 18', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round' }]],
    filter: [['path', { d: 'M3 5h18l-7 8v6l-4 2v-8Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }]]
  };
  var doc = document, started = false;
  function el(t, c, x) { var e = doc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function svg(name, cls) {
    var NS = 'http://www.w3.org/2000/svg', s = doc.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); if (cls) s.setAttribute('class', cls);
    ICON[name].forEach(function (p) { var n = doc.createElementNS(NS, p[0]); Object.keys(p[1]).forEach(function (k) { n.setAttribute(k, p[1][k]); }); s.appendChild(n); });
    return s;
  }
  function safe(u) { u = String(u || '').trim(); return /^(https?:)?\/\//i.test(u) || /^\/[^\/]/.test(u) ? u : ''; }
  function link(href, cls) { var h = safe(href), a = el(h ? 'a' : 'div', cls); if (h) a.href = h; return a; }
  function clean(s) { return String(s || '').replace(/^[^\p{L}\p{N}]+/u, '').replace(/\s+/g, ' ').trim(); }   // v1.0.1, as ix-directory
  function fold(s) { return Array.from(String(s)).map(function (c) { var f = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return c === '\u2019' || c === '\u2018' ? "'" : f.length === c.length ? f : c; }).join(''); }   // as ix-issue-data's searchFold

  function run(at) {
    var IX = window.IXShell, slug = (at && at.title) || '';
    var root = doc.getElementById('ix-root'), nav = root && root.querySelector('.ixs-nav'), paper = at && at.paper, span = at && at.span;
    if (started || !slug || !nav || !paper || !span || ON.indexOf(at.kind) < 0) return;
    started = true;
    var name = (at.site && at.site.title && at.site.title.name) || '';
    var st = { q: '', type: '', sub: '' }, words = [], lists = { sections: [], categories: [] }, asked = 0, back = 0;

    /* the bar */
    var wrap = el('div', 'ixf'); wrap.setAttribute('role', 'search');
    var box = el('label', 'ixf-search'); box.appendChild(svg('search', 'ixf-sico'));
    var q = el('input'); q.type = 'search'; q.autocomplete = 'off'; q.spellcheck = false; q.maxLength = 80; q.enterKeyHint = 'search'; q.setAttribute('aria-label', W.label(name));
    var qx = el('button', 'ixf-qx'); qx.type = 'button'; qx.hidden = true; qx.setAttribute('aria-label', W.clearBox); qx.appendChild(svg('x'));
    var fib = el('button', 'ixf-fib'); fib.type = 'button'; fib.setAttribute('aria-label', W.filter); fib.setAttribute('aria-expanded', 'false'); fib.appendChild(svg('filter'));
    box.appendChild(q); box.appendChild(qx); box.appendChild(fib); wrap.appendChild(box);
    function textLink(t, fn) { var b = el('button', 'ixf-x', t); b.type = 'button'; b.addEventListener('click', fn); return b; }
    function pill(l) {
      var b = el('label', 'ixf-pill'), t = el('span', 'ixf-pl', l), v = el('span', 'ixf-pv'), s = el('select');
      s.setAttribute('aria-label', l); b.appendChild(t); b.appendChild(v); b.appendChild(s); return { box: b, label: t, val: v, sel: s };
    }
    function opts(p, list, val) {
      p.sel.textContent = ''; p.val.textContent = val;
      list.forEach(function (o) { var x = el('option', null, o[1]); x.value = o[0]; p.sel.appendChild(x); if (o[0] === val) p.val.textContent = o[1]; });
      p.sel.value = val; p.box.classList.toggle('is-set', !!val);
    }
    var pop = el('div', 'ixf-pop'), P1 = pill(W.show), P2 = pill(W.section);
    pop.appendChild(P1.box); pop.appendChild(P2.box);
    var pc = textLink(W.clearFilter, clearFilter); pc.classList.add('ixf-pc'); pop.appendChild(pc); wrap.appendChild(pop);
    span.textContent = ''; span.classList.add('ixf-span'); span.appendChild(wrap); span.hidden = false;
    var res = el('section', 'ixf-res'); res.hidden = true; res.setAttribute('aria-live', 'polite'); paper.parentNode.insertBefore(res, paper.nextSibling);

    function place() { q.placeholder = window.innerWidth < 600 ? W.phShort : W.ph; stuck(); }
    function home() { span.style.position = 'static'; var y = span.getBoundingClientRect().top + window.scrollY - nav.offsetHeight; span.style.position = ''; return y; }   // the scroll at which the bar reaches the nav
    function stuck() { span.classList.toggle('ixf-stuck', window.scrollY > 0 && span.getBoundingClientRect().top <= nav.offsetHeight + 0.5); }
    window.addEventListener('scroll', stuck, { passive: true }); window.addEventListener('resize', place); place();

    function pills() {
      opts(P1, W.types, st.type);
      var biz = st.type === 'businesses'; P2.box.hidden = st.type === 'events';
      P2.label.textContent = biz ? W.category : W.section; P2.sel.setAttribute('aria-label', biz ? W.category : W.section);
      opts(P2, [['', biz ? W.allCategories : W.allSections]].concat((biz ? lists.categories : lists.sections).map(function (n) { return [n, clean(n)]; })), st.sub);
      qx.hidden = !q.value; fib.classList.toggle('is-set', !!(st.type || st.sub)); pc.hidden = !(st.type || st.sub);
    }
    function openPop(on) { if (on) ready(); wrap.classList.toggle('ixf-fopen', on); fib.setAttribute('aria-expanded', on ? 'true' : 'false'); }

    /* the questions */
    function ask(o) {
      var u = IX.worker + '/search?title=' + encodeURIComponent(slug);
      if (o.q) u += '&q=' + encodeURIComponent(o.q); if (o.type) u += '&type=' + o.type; if (o.sub) u += '&in=' + encodeURIComponent(o.sub); if (o.all) u += '&all=1';
      return fetch(u).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'no answer'); return j; });
    }
    var warmed = null;
    function ready() {                                                          // the filter's choices, asked once, when a reader first touches the bar
      if (warmed) return; warmed = ask({}).then(function (j) { lists = { sections: j.sections || [], categories: j.categories || [] }; pills(); }).catch(function () { warmed = null; });
    }

    /* the results */
    function mark(node, text) {
      text = String(text || ''); if (!words.length) { node.textContent = text; return node; }
      var f = fold(text), at0 = 0, m, r = new RegExp('(^|[^\\p{L}\\p{N}])(' + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gu');
      while ((m = r.exec(f))) {
        var s = m.index + m[1].length, e = s + m[2].length; while (e < f.length && /[\p{L}\p{N}]/u.test(f[e])) e++;
        node.appendChild(doc.createTextNode(text.slice(at0, s))); node.appendChild(el('mark', null, text.slice(s, e))); at0 = e; r.lastIndex = e;
      }
      node.appendChild(doc.createTextNode(text.slice(at0))); return node;
    }
    function article(a) {
      var r = link(a.url, 'ixfp-row'), p = el('div', 'ixfp-pic ixfp-row-pic'), src = safe(a.image);
      if (src) { var i = el('img'); i.src = src; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; p.appendChild(i); } r.appendChild(p);
      var t = el('div', 'ixfp-row-t'), e = el('p', 'ixfp-eb'), by = [a.section, a.date].filter(Boolean).join(' \u00b7 ');
      if (by) e.appendChild(el('span', 'ixfp-eb-n' + (a.spotlight ? ' ixfp-dot' : ''), by));
      t.appendChild(e); t.appendChild(mark(el('span', 'ixfp-h ixfp-row-h'), a.name)); if (a.text) t.appendChild(mark(el('span', 'ixfp-dek ixfp-row-d'), a.text));
      r.appendChild(t); return r;
    }
    function event(v) {
      var c = link(v.link, 'ixfp-ev'), b = el('div', 'ixfp-ev-d'), t = el('div', 'ixfp-ev-t'), where = [v.place, v.time].filter(Boolean).join(' \u00b7 ');
      b.appendChild(el('span', 'ixfp-ev-m', v.mon)); b.appendChild(el('span', 'ixfp-ev-n', v.day)); c.appendChild(b);
      t.appendChild(mark(el('span', 'ixfp-h ixfp-ev-h'), v.name)); if (where) t.appendChild(el('span', 'ixfp-ev-w', where)); c.appendChild(t); return c;
    }
    function business(b) {
      var c = link(b.url, 'ixf-b'), line = [b.place, b.phone].filter(Boolean).join(' \u00b7 ');
      c.appendChild(mark(el('span', 'ixf-b-n'), b.name)); if (b.kind) c.appendChild(mark(el('span', 'ixf-b-c'), clean(b.kind))); if (line) c.appendChild(el('span', 'ixf-b-p', line)); return c;
    }
    function title(text) {
      var top = el('div', 'ixf-top'), acts = el('div', 'ixf-acts'), f = !!(st.type || st.sub);
      if (f) acts.appendChild(textLink(W.clearFilter, clearFilter));
      if (st.q || !f) acts.appendChild(textLink(f ? W.clearAll : W.clear, clear));
      top.appendChild(el('h1', 'ixf-t', text)); top.appendChild(acts); return top;
    }
    function typeWord(t) { return W.types.filter(function (x) { return x[0] === t; })[0][1]; }
    function group(r, type, cls, make, part) {
      if (!part || !part.count) return;
      var word = typeWord(type), s = el('section', 'ixfp-sec'), h = el('div', 'ixfp-head'), g = el('div', cls), items = part.items || [];
      h.appendChild(el('h2', 'ixfp-h2', word)); h.appendChild(el('span', 'ixfp-count', String(part.count))); s.appendChild(h);
      items.forEach(function (i) { g.appendChild(make(i)); }); s.appendChild(g);
      if (items.length < part.count) {
        var b = el('button', 'ixf-all', W.all(part.count, word)), mine = asked; b.type = 'button';
        b.addEventListener('click', function () {
          b.disabled = true;
          ask({ q: st.q, type: type, sub: st.sub, all: true }).then(function (j) {
            if (mine !== asked) return; ((j[type] && j[type].items) || []).slice(items.length).forEach(function (i) { g.appendChild(make(i)); }); b.remove();
          }).catch(function () { b.disabled = false; });
        });
        s.appendChild(b);
      }
      r.appendChild(s);
    }
    function open() {                                                           // the stories give way to the results
      if (!res.hidden) return; back = window.scrollY; paper.style.display = 'none'; res.hidden = false;
    }
    function toTop() { var y = home(); if (window.scrollY > y) window.scrollTo(0, y); }
    function put(r) { res.textContent = ''; res.appendChild(r); res.classList.remove('ixf-wait'); open(); toTop(); stuck(); }
    function draw(j) {
      words = j.words || []; lists = { sections: j.sections || [], categories: j.categories || [] }; pills();
      var r = el('div', 'ixfp'), what = clean(st.sub) || (st.type ? typeWord(st.type) : '');
      r.appendChild(title((j.total ? W.results(j.total) : W.none) + (st.q ? W.forQ(st.q) : '') + (what ? W.inWhat(what) : '')));
      if (!j.total) r.appendChild(el('p', 'ixf-none', W.tip));
      group(r, 'articles', 'ixf-g2', article, j.articles); group(r, 'events', 'ixfp-ev-g', event, j.events); group(r, 'businesses', 'ixf-g3', business, j.businesses);
      put(r);
    }
    function failed() {
      var r = el('div', 'ixfp'), b = el('button', 'ixf-all', W.again); b.type = 'button'; b.addEventListener('click', go);
      r.appendChild(title(W.off)); r.appendChild(el('p', 'ixf-none', W.offTip)); r.appendChild(b); put(r);
    }
    function keep() { try { history.replaceState(Object.assign({}, history.state, { ixSearch: st.q || st.type || st.sub ? { q: st.q, type: st.type, sub: st.sub } : null }), ''); } catch (e) {} }
    function go() {
      var mine = ++asked; pills(); keep();
      if (!st.q && !st.type && !st.sub) {
        words = []; if (!res.hidden) { res.hidden = true; res.textContent = ''; paper.style.display = ''; window.scrollTo(0, back); stuck(); } return;
      }
      var slow = setTimeout(function () {
        if (mine !== asked) return; if (!res.hidden && res.firstChild) { res.classList.add('ixf-wait'); return; }
        var r = el('div', 'ixfp'); r.appendChild(title(W.wait)); put(r);
      }, SLOW);
      ask(st).then(function (j) { clearTimeout(slow); if (mine === asked) draw(j); })
        .catch(function (e) { clearTimeout(slow); try { console.warn('[ix-search] ' + (e && e.message)); } catch (x) {} if (mine === asked) failed(); });
    }
    function clear() { clearTimeout(tm); st.q = st.type = st.sub = q.value = ''; openPop(false); go(); }

    function clearFilter() { st.type = st.sub = ''; openPop(false); go(); }

    var tm;
    q.addEventListener('focus', ready);
    q.addEventListener('input', function () { qx.hidden = !q.value; clearTimeout(tm); tm = setTimeout(function () { var v = q.value.trim(); if (v !== st.q) { st.q = v; go(); } }, PAUSE); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); clear(); }
      if (e.key === 'Enter') { clearTimeout(tm); var v = q.value.trim(); if (v !== st.q) { st.q = v; go(); } q.blur(); }
    });
    qx.addEventListener('click', function (e) { e.preventDefault(); clearTimeout(tm); q.value = ''; st.q = ''; go(); q.focus({ preventScroll: true }); });
    fib.addEventListener('click', function (e) { e.preventDefault(); openPop(!wrap.classList.contains('ixf-fopen')); });
    wrap.addEventListener('keydown', function (e) { if (e.key === 'Escape' && e.target !== q && wrap.classList.contains('ixf-fopen')) { openPop(false); fib.focus(); } });
    P1.sel.addEventListener('change', function () { st.type = P1.sel.value; st.sub = ''; go(); });
    P2.sel.addEventListener('change', function () { st.sub = P2.sel.value; if (st.sub && !st.type) st.type = 'articles'; go(); });
    doc.addEventListener('click', function (e) { if (!wrap.contains(e.target)) openPop(false); });
    pills();
    var was = null; try { was = history.state && history.state.ixSearch; } catch (e) {}
    var how = null; try { how = performance.getEntriesByType('navigation')[0]; } catch (e) {}
    if (was && how && how.type === 'reload') { was = null; keep(); q.value = ''; }   // v1.0.2: a reload starts clean
    if (was && typeof was === 'object') { st.q = q.value = String(was.q || ''); st.type = W.types.some(function (t) { return t[0] === was.type; }) ? was.type : ''; st.sub = String(was.sub || ''); go(); }
    try { console.info('[ix-search] v' + VERSION); } catch (e) {}
  }

  doc.addEventListener('ixs:drawn', function (e) { run(e.detail || {}); });
  if (window.IXShell && window.IXShell.drawn) run(window.IXShell.drawn);       // this file loaded after the page was drawn
})();
