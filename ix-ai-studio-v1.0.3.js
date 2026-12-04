/* ix-ai-studio-v1.0.3.js */
/* ============================================================
   ix-ai-studio-v1.0.3.js — the AI studio (ASF Rethink B1, P17b)
   Companion stylesheet: ix-ai-studio-v1.0.3.css.

   v1.0.3 (4 Dec 2026, ASF Rethink B2; canvas "ASF B2 · AI studio everywhere mockup v0.1", board 2, Jeff "build")
     - THE PHOTO BESIDE THE ATTEMPTS. spec.picture = { url, note } puts the photo in a column on the left, with its
       note under it. Every write sends the photo with the words (read into a canvas, at most 1024 px on its long side,
       as JPEG); if the browser cannot read the photo, the model is given its address instead. Used for captions.
     - spec.field.max may now be 0 for a field with no limit on record: no meter, no "too long" mark, the header says
       "no limit". (Captions keep a soft aim from config/ai-studio.json, so this is a guard, not a path in use.)
     - THE RIGHT NOUN. The prompt says "event listing" for type 'event' (config "nouns"), not "article".
     - THE "MAKE IT STANDING" OFFER also shows above the attempts once it is due, so it is seen in the quiet view too.
     Nothing else changed.

   v1.0.2 (30 Nov 2026, Jeff in Test 3) — THE ATTEMPTS FIRST, THE EDITING TOOLS ONLY WHEN ASKED FOR.
     - The studio opens quiet: the attempts, each with Use this, and on the attempts head ✦ More attempts and
       Make changes. Nothing else.
     - Make changes opens the editing tools: Edit this and ✦ Go from here on each card, Compare, Write my own,
       Side by side, selecting words to Keep, and the "Ask for more" card. Hide changes closes them again (offered
       only while no draft is open; Clear draft closes the draft first).
     - A refine that comes back the same as the draft adds no "Your earlier draft" card and says so.

   v1.0.1 (30 Nov 2026, Jeff in Test 3) — ATTEMPTS FIRST; THE DRAFT ONLY WHEN YOU WANT TO CHANGE SOMETHING.
     - The attempts sit at the top, in the order they were written: Attempt 1 first. New ones (and their waiting cards)
       arrive at the end, just above where you asked for them.
     - Each card has Use this: it takes that attempt as it is, closes the studio and puts it in the field as a change
       (gold edge, purple glow, cancel). No draft needed.
     - The working draft opens only when you want to change something: Edit this (the old Use as draft), Keep on a
       selection, or Write my own. Clear draft empties and closes it. Refine the draft shows only while the draft is open;
       without it, New attempt is the main purple button.
     - The bottom bar's Use this draft shows only while the draft is open.
   v1.0.0 notes follow. Needs ix-ai v1.5.0 (IxAI.write: over-ask, measure, repair).
   Uses ix-save-rail v1.0.2 for its bottom bar when it is on the page.

   v1.0.0 (29 Nov 2026, chat "ASF - B1 - AI Studio"; mockup "ASF AI Studio mockups v0.1 · B1", boards 2 to 4,
   approved by Jeff 29 Nov):
     The studio takes over the screen for ONE words field. Its centre is the WORKING DRAFT, the only thing that can go
     into the field.
     - Opening writes two attempts from the article ("First try, from the article").
     - Keep: select words in any attempt; a small bar offers Keep, which puts them in the draft where the cursor was
       (at the end when the draft never had the cursor). Typing in the draft stops at the field's limit, and Keep
       refuses words that would take the draft past it.
     - Use as draft (on a card) replaces the draft with that attempt.
     - Steering: a typed or spoken ask (Chrome's own dictation, a short tone on start and stop) plus the one-tap
       buttons from config/ai-studio.json. They add to the ask; nothing is sent until a purple button is pressed.
     - ✦ Refine the draft rewrites the draft as asked; the draft before it is kept as a card ("Your earlier draft").
       ✦ New attempt writes two fresh ones. ✦ Go from here (on a card) continues from that attempt.
       ✦ Start over, new direction clears every attempt and drops them from what the AI is sent; the draft stays.
     - Every attempt is measured by code (IxAI.write: twice the options asked, counted, up to two repair rounds).
       One still too long after the repairs is marked red and cannot be used whole; its words can still be kept.
     - Each card says what was asked for it. Tick Compare on two cards for Side by side: words found in only one of
       the two are underlined.
     - Asking for the same thing twice in one studio offers to add it to the title's standing instruction for this
       field. The standing instruction shows under the header and can be edited there.
     - Close: when the draft holds words the field does not, it asks first. Every attempt is thrown away on close and
       nothing is saved anywhere. Use resolves with the draft; the caller puts it in the field as a change.

   API
     IxAIStudio.open(spec) -> Promise<{ text } | null>
       spec = {
         field:    { key, label, max, min (aim, optional), value (what the form holds now) },
         context:  'Caramel Apples · Wyckoff Living NOW',
         titleName:'Wyckoff Living NOW',
         prompt:   function (standingText) -> the shared prompt (house rules, the field's job, the standing
                   instruction, the article's facts). Called for every write, so an edited standing instruction counts.
         ask:      function (prompt, kind) -> Promise<string>   (optional; IxAIStudio.ask by default)
         standing: { text, isDefault, defaultText, save: function (text) -> Promise<{ text, isDefault }> }
         steering: [ { label, ask } ]   (optional; config/ai-studio.json by default)
         attempts: 2                    (optional; config attemptsPerCall by default)
         long:     true when the field is a paragraph (the teasers): a smaller face and taller cards
         useHint:  'Use puts it in the Headline as a change. Save on the form writes it.'
       }
     IxAIStudio.config() -> Promise<config/ai-studio.json, read from the same commit as this file>
     IxAIStudio.ask(prompt, kind) -> Promise<text>   (TA_CONFIG.anthropicProxy, the config's model)
     IxAIStudio.prompt({ cfg, type, key, titleName, standing, facts }) -> the shared prompt text
     IxAIStudio.standing.load(taId, type) / .save(taId, type, field, text)   (ix-content /ai/standing)
     IxAIStudio.marks.load(itemId) / .save(itemId, taId, set, clear)          (ix-content /ai/marks)
     IxAIStudio.hash(text) -> short hash of the folded text (what /ai/marks stores)

   HARDCODING (provisional, numbered at close): HC-P-B1-8 the studio's own words (button labels, card lines, the
   close question); HC-P-B1-9 the dictation language en-US and the two tones (880 Hz and 660 Hz, 90 ms);
   HC-P-B1-10 the hash kept for an AI mark: FNV-1a, 32 bits, as 8 hex digits, of the folded words.
   ============================================================ */
(function () {
  'use strict';
  var VERSION = '1.0.3', FILE = 'ix-ai-studio-v1.0.3.js';
  if (window.IxAIStudio && window.IxAIStudio.VERSION) { try { console.warn('[ix-ai-studio] ' + window.IxAIStudio.VERSION + ' already loaded; ' + FILE + ' skipped'); } catch (e) {} return; }
  var SELF_SRC = (document.currentScript && document.currentScript.src) || '';
  var CFG_PATH = 'config/ai-studio.json';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fold(v) { return String(v == null ? '' : v).replace(/\s*[\r\n]+\s*/g, ' ').replace(/[ \t]{2,}/g, ' ').trim(); }
  function TA() { return window.TA_CONFIG || {}; }
  function warn() { try { console.warn.apply(console, ['[ix-ai-studio]'].concat([].slice.call(arguments))); } catch (e) {} }

  // ── the config file (same commit as this script, like ta-asf's field limits) ──
  var CFGP = null;
  function cfgUrl() {
    var m = /^(https?:\/\/.*\/gh\/[^\/@]+\/[^\/@]+@[^\/]+\/)/.exec(SELF_SRC);
    if (m) return m[1] + CFG_PATH;
    return SELF_SRC ? SELF_SRC.replace(/[^\/]*$/, '') + CFG_PATH : '';
  }
  function config() {
    if (CFGP) return CFGP;
    var url = cfgUrl();
    if (!url) return Promise.reject(new Error('this page could not tell where ' + CFG_PATH + ' is'));
    CFGP = fetch(url, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(CFG_PATH + ' answered HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.fields) throw new Error(CFG_PATH + ' has no fields'); return j; })
      .catch(function (e) { CFGP = null; throw e; });
    return CFGP;
  }

  // ── the model call, through the page's Anthropic proxy ──
  function ask(prompt) {
    var proxy = String(TA().anthropicProxy || '');
    if (!proxy) return Promise.reject(new Error('AI writing is not set up on this page (TA_CONFIG.anthropicProxy is missing).'));
    return config().then(function (cfg) {
      var maxT = cfg.maxTokens || 3000;
      return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: cfg.model, max_tokens: maxT, messages: [{ role: 'user', content: prompt }] }) })
        .then(function (r) { return r.text().then(function (t) {
          var b = null; try { b = JSON.parse(t); } catch (e) {}
          if (!r.ok) throw new Error((b && b.error && (b.error.message || b.error)) || ('the AI service answered HTTP ' + r.status));
          if (b && b.stop_reason === 'max_tokens') throw new Error('the answer ran past ' + maxT + ' tokens and was cut off');
          return ((b && b.content) || []).filter(function (c) { return c.type === 'text'; }).map(function (c) { return c.text; }).join('');
        }); });
    });
  }

  // v1.0.3 — the photo, sent with the words. Read once per studio; a photo the browser cannot read goes by address.
  function pictureData(url) {
    return new Promise(function (resolve) {
      var img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          var k = Math.min(1, 1024 / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.naturalWidth * k)); cv.height = Math.max(1, Math.round(img.naturalHeight * k));
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: cv.toDataURL('image/jpeg', 0.85).split(',')[1] } });
        } catch (e) { resolve({ type: 'image', source: { type: 'url', url: url } }); }
      };
      img.onerror = function () { resolve({ type: 'image', source: { type: 'url', url: url } }); };
      img.src = url;
    });
  }
  function askWithPicture(url, holder) {
    return function (prompt) {
      if (!holder.p) holder.p = pictureData(url);
      var proxy = String(TA().anthropicProxy || '');
      if (!proxy) return Promise.reject(new Error('AI writing is not set up on this page (TA_CONFIG.anthropicProxy is missing).'));
      return Promise.all([config(), holder.p]).then(function (r) {
        var cfg = r[0], pic = r[1], maxT = cfg.maxTokens || 3000;
        return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: cfg.model, max_tokens: maxT, messages: [{ role: 'user', content: [pic, { type: 'text', text: prompt }] }] }) })
          .then(function (res) { return res.text().then(function (t) {
            var b = null; try { b = JSON.parse(t); } catch (e) {}
            if (!res.ok) throw new Error((b && b.error && (b.error.message || b.error)) || ('the AI service answered HTTP ' + res.status));
            if (b && b.stop_reason === 'max_tokens') throw new Error('the answer ran past ' + maxT + ' tokens and was cut off');
            return ((b && b.content) || []).filter(function (x) { return x.type === 'text'; }).map(function (x) { return x.text; }).join('');
          }); });
      });
    };
  }

  // ── the shared prompt for one field ──
  // o.key: one field (its job and standing instruction lead). o.keys: several fields written in one call; each field's
  // job and standing instruction then travel as that field's own prompt (IxAI.write fields[].prompt), not here.
  function buildPrompt(o) {
    var cfg = o.cfg || {}, fc = ((cfg.fields || {})[o.type || 'article'] || {})[o.key] || {};
    var noun = ((cfg.nouns || {})[o.type || 'article']) || 'article';   // v1.0.3
    var where = (o.titleName || 'a local newsletter') + ', a local newsletter';
    var lead = o.keys && o.keys.length
      ? 'You write parts of an ' + noun + ' that runs in ' + where + '. Each part has its own job and its own standing instruction for this title, given with the part below.\n\n'
      : 'You write ' + (fc.job || ('the ' + (fc.label || o.key).toLowerCase() + '.')) + ' The ' + noun + ' runs in ' + where + '.\n\n' +
        'Standing instruction for this title (follow it unless the editor asks otherwise): ' + (o.standing || fc.standing || '') + '\n\n';
    return lead + 'House rules:\n' + (cfg.house || []).map(function (r) { return '- ' + r; }).join('\n') + '\n\n' +
      'THE ' + noun.toUpperCase() + '\n' + (o.facts || '') + '\n';
  }

  // ── ix-content: standing instructions and AI marks (staff, signed with the Memberstack login) ──
  function contentUrl() { return String(TA().contentUrl || '').replace(/\/+$/, ''); }
  function token() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.resolve('');
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { return t || ''; }, function () { return ''; });
  }
  function call(method, path, body) {
    var base = contentUrl();
    if (!base) return Promise.reject(new Error('TA_CONFIG.contentUrl (ix-content) is not set on this page'));
    return token().then(function (t) {
      var h = { 'Content-Type': 'application/json' }; if (t) h.Authorization = 'Bearer ' + t;
      return fetch(base + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
      if (!r.ok || !j || !j.ok) throw new Error((j && (j.error || j.why)) || ('ix-content answered HTTP ' + r.status));
      return j;
    }); });
  }
  var standing = {
    load: function (taId, type) { return call('GET', '/ai/standing?taId=' + encodeURIComponent(taId) + '&type=' + encodeURIComponent(type || 'article')).then(function (j) { var o = {}; (j.rows || []).forEach(function (r) { o[r.field] = r.text; }); return o; }); },
    save: function (taId, type, field, text) { return call('POST', '/ai/standing', { taId: taId, type: type || 'article', field: field, text: text || '' }); }
  };
  var marks = {
    load: function (itemId) { return call('GET', '/ai/marks?itemId=' + encodeURIComponent(itemId)).then(function (j) { var o = {}; (j.rows || []).forEach(function (r) { o[r.field] = r.hash; }); return o; }); },
    save: function (itemId, taId, set, clear) { return call('POST', '/ai/marks', { itemId: itemId, taId: taId || '', set: set || [], clear: clear || [] }); }
  };
  // FNV-1a, 32 bits, of the folded text, as 8 hex digits
  function hash(text) {
    var s = fold(text), h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  // ════════════════════════════════════════════════════════════
  //  THE STUDIO
  // ════════════════════════════════════════════════════════════
  var S = null;   // the open studio

  function F() { return S.spec.field; }
  function maxOf() { return F().max || 0; }
  function minOf() { return F().min || 0; }
  function fitOf(t) { var n = fold(t).length; if (maxOf() && n > maxOf()) return 'long'; if (minOf() && n < minOf()) return 'short'; return ''; }
  function rangeTxt() { return minOf() ? minOf() + '–' + maxOf() : String(maxOf()); }
  function q(sel) { return S && S.el ? S.el.querySelector(sel) : null; }
  function qa(sel) { return S && S.el ? Array.prototype.slice.call(S.el.querySelectorAll(sel)) : []; }
  function plural(label) { var l = String(label || '').toLowerCase(); return /s$/.test(l) ? l : l + 's'; }
  function draftNow() { var t = q('[data-st-draft]'); return t ? t.value : (S.draftOpen ? S.draft : ''); }

  // what the editor is asking for right now: the one-tap buttons on, then the typed words
  function askParts() {
    var parts = [];
    S.steering.forEach(function (b, i) { if (S.chips[i]) parts.push({ key: 'b:' + b.label.toLowerCase(), label: b.label, ask: b.ask }); });
    var typed = fold(S.typed);
    if (typed) parts.push({ key: 't:' + typed.toLowerCase().replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim(), label: typed, ask: typed.charAt(0).toUpperCase() + typed.slice(1) + (/[.?!]$/.test(typed) ? '' : '.') });
    return parts;
  }
  function askedLine(parts) { return parts.map(function (p, i) { return i === 0 && p.key.charAt(0) === 'b' ? p.label : (p.key.charAt(0) === 'b' ? p.label.toLowerCase() : p.label); }).join(', '); }

  // ── writing ──
  function earlierBlock() {
    var list = S.atts.filter(function (a) { return !a.draftCard; }).slice(0, 8).map(function (a) { return '- “' + a.text + '”'; });
    return list.length ? '\n\nEarlier attempts in this session. Write versions that differ from these:\n' + list.join('\n') + '\n' : '';
  }
  function run(kind, base) {
    if (S.busy) return;
    var parts = askParts(), note = parts.map(function (p) { return p.ask; }).join(' ');
    var draft = fold(draftNow());
    if (kind === 'refine' && !draft) { S.err = 'Put some words in the draft first: Keep words from an attempt, use one as the draft, or type.'; paint(); return; }
    var count = kind === 'refine' ? 1 : (S.spec.attempts || S.cfg.attemptsPerCall || 2);
    var extra = '';
    if (S.direction) extra += '\n\nThe editor’s direction for this field: ' + S.direction + '\n';
    if (kind === 'refine') extra += '\n\nThe editor’s working draft: “' + draft + '”\nRewrite this draft as the editor asks below. Keep what the editor did not ask to change. If the editor asks for nothing, tighten and improve it.\n';
    else if (kind === 'go') extra += '\n\nBuild on this earlier attempt as the editor asks below, keeping its idea: “' + base.text + '”\n';
    else extra += earlierBlock();
    var label = F().label, prompt = S.spec.prompt(S.standing.text) + extra;
    var field = { key: 'v', label: label, min: minOf(), max: maxOf(), count: count };
    var how = kind === 'first' ? 'First try, from the article' : kind === 'refine' ? 'Refine the draft' : kind === 'go' ? 'went on from ' + base.name : kind === 'start' ? 'Start over' : 'New attempt';
    var asked = askedLine(parts);
    // count the asks (the "twice" offer) and clear the steering for the next ask
    parts.forEach(function (p) { S.asks[p.key] = (S.asks[p.key] || 0) + 1; if (S.asks[p.key] >= 2 && !S.offered[p.key] && !S.offer) S.offer = p; });
    S.chips = {}; S.typed = ''; var ti = q('[data-st-typed]'); if (ti) ti.value = '';
    S.err = ''; S.busy = { kind: kind, count: count, stage: 'Writing, then counting each against ' + rangeTxt() };
    paint();
    var spec = { fields: [field], prompt: prompt, ask: S.spec.ask || S.askPic || ask };   // v1.0.3: the photo too
    window.IxAI.write(spec, ['v'], note, function (n) {
      if (!S) return; S.busy.stage = n === 0 ? 'Sent back to fit ' + rangeTxt() : 'Sent back once more to fit ' + rangeTxt(); paint();
    }).then(function (out) {
      if (!S) return;
      var texts = (out.v || []).map(fold).filter(Boolean);
      if (!texts.length) throw new Error('nothing came back');
      if (kind === 'refine') {
        if (texts[0] === draft) { S.busy = null; S.err = 'The AI gave back your draft unchanged. Ask for something different, then Refine the draft again.'; paint(); return; }   // v1.0.2
        S.atts.push({ id: ++S.seq, name: 'Your earlier draft', draftCard: true, line: (asked ? 'Kept when you asked: ' + asked : 'Kept') + ' \u00b7 Refine the draft', text: draft });   // v1.0.1: in order
        setDraft(texts[0]);
      } else {
        texts.forEach(function (t) {                       // v1.0.1: in order, Attempt 1 first
          var n = ++S.n;
          S.atts.push({ id: ++S.seq, name: 'Attempt ' + n, line: kind === 'first' ? how : (asked ? 'You asked: ' + asked + ' · ' + how : how), text: t });
        });
      }
      S.busy = null; paint();
    }).catch(function (e) {
      if (!S) return;
      S.busy = null; S.err = 'The AI did not answer: ' + ((e && e.message) || e) + '. Nothing changed; try again.'; paint();
    });
  }

  // ── the draft ──
  function setDraft(v, caretAt) {
    S.draft = String(v || '');
    if (S.draft) S.draftOpen = true;   // v1.0.1
    if (S.draftOpen) S.tools = true;   // v1.0.2
    var t = q('[data-st-draft]');
    if (t) { t.value = S.draft; grow(t); if (caretAt != null) { try { t.focus(); t.setSelectionRange(caretAt, caretAt); } catch (e) {} } }
    S.caret = caretAt != null ? { s: caretAt, e: caretAt } : null;
    paintDraftMeter(); paintRail();
  }
  function keepSel() {
    var k = S.keep; if (!k) return;
    var add = fold(k.text); hideKeep();
    if (!add) return;
    var d = draftNow(), s = S.caret ? Math.min(S.caret.s, d.length) : d.length, e = S.caret ? Math.min(S.caret.e, d.length) : d.length;
    var left = d.slice(0, s), right = d.slice(e);
    var pre = left && !/\s$/.test(left) ? ' ' : '', suf = right && !/^[\s,.;:!?)]/.test(right) ? ' ' : '';
    var next = (left + pre + add + suf + right).replace(/[ ]{2,}/g, ' ');
    if (maxOf() && fold(next).length > maxOf()) {
      S.err = 'Keeping “' + add + '” would make the draft ' + fold(next).length + ' characters, over the ' + maxOf() + ' limit. Cut the draft first, then Keep.';
      paint(); return;
    }
    S.err = '';
    S.draftOpen = true;                                     // v1.0.1: Keep opens the draft
    var at = (left + pre + add).length;
    setDraft(next, at);
    paint();
    var t = q('[data-st-draft]'); if (t) { try { t.focus(); t.setSelectionRange(at, at); } catch (e) {} S.caret = { s: at, e: at }; }
  }
  function hideKeep() { S.keep = null; var b = q('[data-st-keepbar]'); if (b) b.hidden = true; }
  function onMouseUp(e) {
    if (!S || S.busyKeep || !S.tools) return;   // v1.0.2: Keep is an editing tool
    if (e.target.closest && e.target.closest('[data-st-keepbar]')) return;
    setTimeout(function () {
      if (!S) return;
      var sel = window.getSelection ? window.getSelection() : null, txt = sel ? String(sel) : '';
      if (!sel || !txt.trim() || sel.rangeCount < 1) { hideKeep(); return; }
      var node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentNode);
      var host = node && node.closest ? node.closest('[data-st-text]') : null;
      var node2 = sel.focusNode && (sel.focusNode.nodeType === 1 ? sel.focusNode : sel.focusNode.parentNode);
      if (!host || !node2 || host !== (node2.closest && node2.closest('[data-st-text]'))) { hideKeep(); return; }
      var r = sel.getRangeAt(0).getBoundingClientRect(), box = S.el.getBoundingClientRect();
      var words = fold(txt).split(' ').filter(Boolean).length;
      S.keep = { text: txt };
      var bar = q('[data-st-keepbar]');
      bar.querySelector('[data-st-keepn]').textContent = words + (words === 1 ? ' word' : ' words');
      bar.hidden = false;
      var top = r.top - box.top - bar.offsetHeight - 8; if (top < 70) top = r.bottom - box.top + 8;
      var left = Math.max(12, Math.min(r.left - box.left, box.width - bar.offsetWidth - 12));
      bar.style.top = top + 'px'; bar.style.left = left + 'px';
    }, 0);
  }
  function grow(t) { if (!t) return; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }

  // ── voice: Chrome's own dictation, as in Ad Maker ──
  function tone(hz) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      S.ac = S.ac || new AC(); var o = S.ac.createOscillator(), g = S.ac.createGain();
      o.frequency.value = hz; g.gain.value = 0.08; o.connect(g); g.connect(S.ac.destination); o.start(); o.stop(S.ac.currentTime + 0.09);   // HC-P-B1-9
    } catch (e) {}
  }
  function mic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { S.err = 'This browser cannot take dictation. Type it, or use the Mac’s dictation key.'; paint(); return; }
    if (S.rec) { S.rec.stop(); return; }
    var base = S.typed ? S.typed.replace(/\s+$/, '') + ' ' : '';
    var rec = new SR(); rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;   // HC-P-B1-9
    rec.onresult = function (ev) { var txt = ''; for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript; S.typed = base + txt; var ti = q('[data-st-typed]'); if (ti) ti.value = S.typed; paintAsks(); };
    rec.onend = function () { if (!S) return; S.rec = null; tone(660); paint(); };
    rec.onerror = function (ev) { if (!S) return; S.rec = null; if (ev && ev.error && ev.error !== 'no-speech' && ev.error !== 'aborted') S.err = 'Dictation stopped: ' + ev.error; paint(); };
    S.rec = rec; tone(880); rec.start(); paint();
  }

  // ── standing instruction ──
  function saveStanding(text) {
    if (!S.spec.standing || typeof S.spec.standing.save !== 'function') { S.err = 'Standing instructions cannot be saved from this page.'; paint(); return Promise.resolve(false); }
    S.standBusy = true; paint();
    return S.spec.standing.save(text).then(function (r) {
      if (!S) return false;
      S.standing = { text: (r && r.text) || S.standing.defaultText, isDefault: !!(r && r.isDefault), defaultText: S.standing.defaultText };
      S.standBusy = false; S.standEdit = false; S.flash = 'Saved for every ' + F().label.toLowerCase() + ' studio on ' + (S.spec.titleName || 'this title') + '.';
      paint(); return true;
    }, function (e) {
      if (!S) return false;
      S.standBusy = false; S.err = 'The standing instruction was NOT saved: ' + ((e && e.message) || e); paint(); return false;
    });
  }
  function acceptOffer() {
    var p = S.offer; if (!p) return;
    var cur = fold(S.standing.text), add = p.ask;
    var next = cur ? cur + (/[.?!]$/.test(cur) ? ' ' : '. ') + add : add;
    S.offered[p.key] = 1; S.offer = null;
    saveStanding(next);
  }

  // ── closing ──
  function close(force) {
    if (!S) return;
    var d = fold(draftNow());
    if (!force && d && d !== fold(F().value)) { S.confirm = 'close'; paint(); return; }
    done(null);
  }
  function use() {
    var d = fold(draftNow());
    if (!S.draftOpen || !d || S.busy || (maxOf() && d.length > maxOf())) return;
    done({ text: d });
  }
  function done(out) {
    if (!S) return;
    if (S.rec) { try { S.rec.abort(); } catch (e) {} }
    var r = S.resolve, el = S.el;
    document.removeEventListener('mouseup', onMouseUp, true);
    document.removeEventListener('keydown', onKey, true);
    S = null;
    el.classList.remove('is-open');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 160);
    document.documentElement.classList.remove('ixst-lock');
    r(out);
  }
  function onKey(e) {
    if (!S) return;
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      if (S.keep) { hideKeep(); return; }
      if (S.confirm) { S.confirm = null; paint(); return; }
      if (S.standEdit) { S.standEdit = false; paint(); return; }
      if (S.view === 'compare') { S.view = 'all'; paint(); return; }
      close(false); return;
    }
    if (e.key === 'Enter' && e.target && e.target.hasAttribute && e.target.hasAttribute('data-st-typed')) { e.preventDefault(); run('new'); return; }
    if (e.key === 'Enter' && e.target && e.target.hasAttribute && e.target.hasAttribute('data-st-draft') && !S.spec.long) { e.preventDefault(); }
  }

  // ── markup ──
  function shell() {
    var f = F();
    return '<div class="ixst-dlg" role="dialog" aria-modal="true" aria-label="' + esc('AI studio: ' + f.label) + '">' +
      '<header class="ixst-head"><span class="ix-ai-icon ixst-mark" aria-hidden="true"></span>' +
        '<div class="ixst-ttl"><div class="ixst-eyebrow">AI studio</div><h1 class="ixst-h">' + esc(f.label) + '</h1></div>' +
        '<span class="ixst-ctx">' + esc([S.spec.context, (minOf() ? 'aim ' + rangeTxt() + ' characters' : maxOf() ? 'up to ' + maxOf() + ' characters' : 'no limit')].filter(Boolean).join(' · ')) + '</span>' +
        '<button type="button" class="ixst-closebtn" data-st="close">Close studio</button></header>' +
      '<div class="ixst-stand" data-st-stand></div>' +
      '<div class="ixst-body" data-st-body></div>' +
      '<div class="ixst-keep" data-st-keepbar hidden><span data-st-keepn></span><button type="button" data-st="keep">Keep</button><span class="ixst-keep-h">into the draft at the cursor</span></div>' +
      '<div class="ixst-confirm" data-st-confirm hidden></div>' +
      '<div class="ixst-rail" data-st-rail></div>' +
      '</div>';
  }
  function standHTML() {
    var st = S.standing, who = 'Standing for ' + (S.spec.titleName || 'this title') + ' ' + plural(F().label);
    if (S.standEdit) {
      return '<b class="ixst-stand-k">' + esc(who) + '</b>' +
        '<textarea class="ixst-stand-ed" data-st-standed rows="2" maxlength="2000">' + esc(st.text) + '</textarea>' +
        '<div class="ixst-stand-acts"><button type="button" class="ixst-btn ixst-btn--ink" data-st="stand-save"' + (S.standBusy ? ' disabled' : '') + '>' + (S.standBusy ? 'Saving…' : 'Save for this title') + '</button>' +
        '<button type="button" class="ixst-btn ixst-btn--ghost" data-st="stand-cancel">Cancel</button>' +
        (!st.isDefault ? '<button type="button" class="ixst-btn ixst-btn--ghost" data-st="stand-default">Use the platform default</button>' : '') + '</div>';
    }
    return '<b class="ixst-stand-k">' + esc(who) + '</b><span class="ixst-stand-v">' + esc(st.text || 'None yet.') + '</span>' +
      (st.isDefault ? '<span class="ixst-stand-tag">platform default</span>' : '') +
      (S.flash ? '<span class="ixst-stand-flash" role="status">' + esc(S.flash) + '</span>' : '') +
      '<button type="button" class="ixst-link" data-st="stand-edit">Edit</button>';
  }
  function meterHTML(text) {
    var n = fold(text).length, max = maxOf(), min = minOf(), ft = fitOf(text);
    if (!max) return '<div class="ixst-meter"><div class="ixst-mw"><span>' + n + ' characters · no limit</span></div></div>';   // v1.0.3
    var pct = max ? Math.min(100, n * 100 / max) : 0;
    var cls = !n ? '' : ft === 'long' ? ' is-bad' : ft === 'short' ? ' is-short' : ' is-ok';
    return '<div class="ixst-meter' + cls + '"><div class="ixst-bar">' + (min ? '<i class="ixst-aim" style="left:' + (min * 100 / max).toFixed(2) + '%"></i>' : '') + '<i class="ixst-fill" style="width:' + pct.toFixed(1) + '%"></i></div>' +
      '<div class="ixst-mw"><span>' + n + ' of ' + max + (min ? ' · aim ' + rangeTxt() : '') + ' · typing stops at ' + max + '</span><b>' + (max - n) + ' left</b></div></div>';
  }
  function cardMark(t) {
    var n = fold(t).length, ft = fitOf(t);
    if (!maxOf()) return '<div class="ixst-fit is-ok">' + n + ' characters</div>';   // v1.0.3
    if (ft === 'long') return '<div class="ixst-fit is-bad">✕ ' + n + ' of ' + maxOf() + ' · too long to use as it is</div>';
    if (ft === 'short') return '<div class="ixst-fit is-short">' + n + ' of ' + rangeTxt() + ' · short of the aim</div>';
    return '<div class="ixst-fit is-ok">✓ ' + n + ' of ' + (minOf() ? rangeTxt() : maxOf()) + '</div>';
  }
  function cardHTML(a) {
    var cmp = !!S.cmp[a.id], ft = fitOf(a.text);
    return '<article class="ixst-card' + (cmp ? ' is-cmp' : '') + '" data-st-card="' + a.id + '">' +
      '<div class="ixst-card-h"><b>' + esc(a.name) + '</b>' + (S.tools ? '<label class="ixst-cmp"><input type="checkbox" data-st-cmp="' + a.id + '"' + (cmp ? ' checked' : '') + '> Compare</label>' : '') + '</div>' +
      '<div class="ixst-card-l">' + esc(a.line) + '</div>' +
      '<div class="ixst-card-t" data-st-text="' + a.id + '">' + esc(a.text) + '</div>' +
      cardMark(a.text) +
      cardActs(a, ft) + '</article>';
  }
  // v1.0.1: Use this takes the attempt as it is; Edit this opens it in the draft; Go from here asks for more like it
  function cardActs(a, ft) {
    var no = ft === 'long' || S.busy ? ' disabled' : '';
    var take = '<button type="button" class="ixst-btn ixst-btn--ink ixst-btn--take" data-st="take" data-id="' + a.id + '"' + no + '>Use this</button>';
    if (!S.tools) return '<div class="ixst-card-a">' + take + '</div>';   // v1.0.2: quiet until Make changes
    return '<div class="ixst-card-a">' + take +
      '<button type="button" class="ixst-btn ixst-btn--line" data-st="use-att" data-id="' + a.id + '"' + (S.busy ? ' disabled' : '') + '>Edit this</button>' +
      '<button type="button" class="ix-ai-btn ix-ai-btn--quiet ixst-btn ixst-btn--ai-q" data-st="go" data-id="' + a.id + '"' + (S.busy ? ' disabled' : '') + '>Go from here</button></div>';
  }
  function placeholderHTML(i) {
    return '<article class="ixst-card is-wait" aria-busy="true"><div class="ixst-card-h"><b>' + (S.busy.kind === 'refine' ? 'Refining your draft' : 'Attempt ' + (S.n + i + 1)) + '</b></div>' +
      '<div class="ixst-card-l is-ai">' + esc(S.busy.stage) + '</div><div class="ixst-shim"><i></i><i></i><i></i></div></article>';
  }
  function asksText() { var p = askParts(); return p.length ? 'Asks for: ' + askedLine(p) : 'Nothing asked yet: the buttons below write from the article and the standing instruction.'; }
  function draftHTML() {                                   // v1.0.1: only while the draft is open
    var f = F(), cur = fold(f.value);
    return '<section class="ixst-draftcard">' +
      '<div class="ixst-dh"><h2 class="ixst-h2">Working draft</h2><span class="ixst-sub">This is what goes into the ' + esc(f.label) + '</span>' +
        '<span class="ixst-cur">In the form now: <b>' + (cur ? esc(cur) : 'nothing yet') + '</b></span>' +
        '<button type="button" class="ixst-link ixst-clear" data-st="draft-clear">Clear draft</button></div>' +
      '<textarea class="ixst-draft' + (S.spec.long ? ' is-long' : '') + '" data-st-draft rows="1"' + (maxOf() ? ' maxlength="' + maxOf() + '"' : '') + ' placeholder="Keep words from an attempt, or type" aria-label="Working draft"></textarea>' +
      '<div data-st-dmeter></div>' +
      '</section>';
  }
  function steerHTML() {
    var f = F();
    var chips = S.steering.map(function (b, i) {
      return '<button type="button" class="ixst-chip' + (S.chips[i] ? ' is-on' : '') + '" data-st="chip" data-i="' + i + '" aria-pressed="' + (!!S.chips[i]) + '">' + (S.chips[i] ? '✓ ' : '') + esc(b.label) + '</button>';
    }).join('');
    var offer = S.offer ? '<div class="ixst-offer" role="status"><b>You’ve asked for “' + esc(S.offer.label) + '” twice in this studio.</b>' +
      '<span>Add it to the standing instruction for ' + esc(S.spec.titleName || 'this title') + ' ' + esc(plural(f.label)) + '? Every ' + esc(f.label.toLowerCase()) + ' studio for this title will use it from now on.</span>' +
      '<div class="ixst-offer-v">Becomes: ' + esc(fold(S.standing.text) ? fold(S.standing.text) + (/[.?!]$/.test(fold(S.standing.text)) ? ' ' : '. ') : '') + '<b>' + esc(S.offer.ask) + '</b></div>' +
      '<div class="ixst-row"><button type="button" class="ixst-btn ixst-btn--ink" data-st="offer-yes">Make it standing</button><button type="button" class="ixst-btn ixst-btn--line" data-st="offer-no">Not now</button></div></div>' : '';
    var start = S.confirm === 'start' ? '<div class="ixst-offer is-start"><b>Start over clears all ' + S.atts.length + ' attempt' + (S.atts.length === 1 ? '' : 's') + '.</b>' +
      '<span>The AI forgets them and everything you asked.' + (S.draftOpen ? ' Your draft stays on screen, and the AI does not see it unless you press Refine the draft.' : '') + '</span>' +
      '<label class="ixst-lab" for="ixst-dir">New direction</label><input id="ixst-dir" class="ixst-in" data-st-dir type="text" placeholder="For example: lead with the recipe, not the shop" value="' + esc(S.dirDraft || '') + '">' +
      '<div class="ixst-row"><button type="button" class="ix-ai-btn ixst-btn ixst-btn--ai" data-st="start-go">Start over</button><button type="button" class="ixst-btn ixst-btn--line" data-st="start-no">Keep working</button></div></div>' : '';
    var dis = S.busy ? ' disabled' : '';
    return '<section class="ixst-steercard">' +
      '<div class="ixst-dh"><h2 class="ixst-h2">Ask for more</h2><span class="ixst-sub">' + (S.draftOpen ? 'Refine the draft, or write new attempts' : 'Write new attempts, or press Edit this on a card to change one') + '</span></div>' +
      '<div class="ixst-steer"><label class="ixst-steerbox"><span class="ixst-sr">What to change</span><input type="text" class="ixst-in" data-st-typed placeholder="Tell it what to change, or say it" value="' + esc(S.typed) + '"></label>' +
        '<button type="button" class="ixst-mic' + (S.rec ? ' is-on' : '') + '" data-st="mic" aria-label="' + (S.rec ? 'Stop listening' : 'Say it instead of typing') + '">' +
        (S.rec ? '<i class="ixst-stop"></i>' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path></svg>') + '</button></div>' +
      (S.rec ? '<div class="ixst-listen" role="status">Listening. Press the square to stop.</div>' : '') +
      '<div class="ixst-chips">' + chips + '</div><div class="ixst-asks" data-st-asks>' + esc(asksText()) + '</div>' +
      '<div class="ixst-acts">' +
        (S.draftOpen ? '<button type="button" class="ix-ai-btn ixst-btn ixst-btn--ai" data-st="refine"' + dis + '>Refine the draft</button>' +
                       '<button type="button" class="ix-ai-btn ix-ai-btn--quiet ixst-btn ixst-btn--ai-q" data-st="new"' + dis + '>New attempt</button>'
                     : '<button type="button" class="ix-ai-btn ixst-btn ixst-btn--ai" data-st="new"' + dis + '>New attempt</button>') +
        '<button type="button" class="ix-ai-btn ix-ai-btn--quiet ixst-btn ixst-btn--ai-q ixst-btn--wide" data-st="start"' + dis + '>Start over, new direction</button>' +
        (S.busy ? '<span class="ixst-busy" role="status">' + esc(S.busy.stage) + '…</span>' : '') + '</div>' +
      (S.err ? '<div class="ixst-err" role="alert">' + esc(S.err) + '</div>' : '') + offer + start +
      '</section>';
  }
  function attsHTML() {
    var n = S.atts.length, nc = Object.keys(S.cmp).length;
    var waits = S.busy && S.busy.kind !== 'refine' ? Array.apply(null, Array(S.busy.count)).map(function (x, i) { return placeholderHTML(i); }) : S.busy ? [placeholderHTML(0)] : [];
    var cards = S.atts.map(cardHTML).concat(waits).join('');   // v1.0.1: in order, the waiting cards at the end
    return '<section class="ixst-atts"><div class="ixst-ah"><h2 class="ixst-h2">Attempts · ' + n + '</h2>' +
      (S.tools
        ? '<span class="ixst-sub">Use this takes one as it is. To change one, press Edit this, or select words and press Keep. All are thrown away when the studio closes.</span>' +
          '<span class="ixst-ah-r">' + (S.draftOpen ? '' : '<button type="button" class="ixst-link ixst-hide" data-st="tools-off">Hide changes</button>') +
          (S.draftOpen ? '' : '<button type="button" class="ixst-btn ixst-btn--line ixst-sbs" data-st="draft-open">Write my own</button>') +
          '<button type="button" class="ixst-btn ixst-btn--line ixst-sbs" data-st="compare"' + (nc === 2 ? '' : ' disabled') + '>Side by side \u00b7 ' + nc + '</button></span></div>'
        : '<span class="ixst-sub">Use this takes one as it is. To change one, press Make changes. All are thrown away when the studio closes.</span>' +   // v1.0.2
          '<span class="ixst-ah-r"><button type="button" class="ix-ai-btn ix-ai-btn--quiet ixst-btn ixst-btn--ai-q ixst-sbs" data-st="new"' + (S.busy ? ' disabled' : '') + '>More attempts</button>' +
          '<button type="button" class="ixst-btn ixst-btn--line ixst-sbs" data-st="tools-on">Make changes</button></span></div>' +
          (S.err ? '<div class="ixst-err" role="alert">' + esc(S.err) + '</div>' : '')) +
      (cards ? '<div class="ixst-grid' + (S.spec.long ? ' is-long' : '') + '">' + cards + '</div>' : '<p class="ixst-none">No attempts yet. Press New attempt below.</p>') + '</section>';
  }
  function uniqueMarked(a, b) {
    var words = {}; fold(b).toLowerCase().split(' ').forEach(function (w) { var t = w.replace(/[^a-z0-9']/g, ''); if (t) words[t] = 1; });
    return fold(a).split(' ').map(function (w) { var t = w.toLowerCase().replace(/[^a-z0-9']/g, ''); return t && !words[t] ? '<u>' + esc(w) + '</u>' : esc(w); }).join(' ');
  }
  function compareHTML() {
    var ids = Object.keys(S.cmp).map(Number), A = S.atts.filter(function (x) { return x.id === ids[0]; })[0], Bb = S.atts.filter(function (x) { return x.id === ids[1]; })[0];
    if (!A || !Bb) { S.view = 'all'; return allHTML(); }
    var pair = [A, Bb].sort(function (x, y) { return x.id - y.id; });   // v1.0.1: the earlier one on the left
    function col(x, other) {
      return '<section class="ixst-cmpcol"><b class="ixst-cmpn">' + esc(x.name) + '</b><div class="ixst-card-l">' + esc(x.line) + '</div>' +
        '<div class="ixst-cmpt' + (S.spec.long ? ' is-long' : '') + '" data-st-text="' + x.id + '">' + uniqueMarked(x.text, other.text) + '</div>' + cardMark(x.text) +
        cardActs(x, fitOf(x.text)) + '</section>';
    }
    var d = fold(draftNow());
    var strip = !S.draftOpen ? '' : '<div class="ixst-cmpdraft"><b>Working draft</b><span class="ixst-cmpdraft-v' + (d ? '' : ' is-none') + (S.spec.long ? ' is-long' : '') + '">' + (d ? esc(d) : 'Empty: Keep words from either attempt') + '</span>' +
      '<span class="ixst-cmpdraft-n">' + fold(d).length + ' of ' + maxOf() + ' \u00b7 ' + (maxOf() - fold(d).length) + ' left</span></div>';
    return '<div class="ixst-cmphead"><button type="button" class="ixst-link ixst-back" data-st="back">‹ All attempts</button><h2 class="ixst-h2 ixst-h2--big">Side by side</h2>' +
      '<span class="ixst-sub">Words found in only one of the two are underlined. Select any words and Keep them.</span></div>' +
      (S.err ? '<div class="ixst-err" role="alert">' + esc(S.err) + '</div>' : '') +
      '<div class="ixst-cmpgrid">' + col(pair[0], pair[1]) + col(pair[1], pair[0]) + '</div>' + strip;
  }
  // v1.0.3 — the "make it standing" offer, above the attempts while the tools are closed
  function quietOfferHTML() {
    if (S.tools || !S.offer) return '';
    var f = F();
    return '<div class="ixst-offer ixst-offer--top" role="status"><b>You’ve asked for “' + esc(S.offer.label) + '” twice in this studio.</b>' +
      '<span>Add it to the standing instruction for ' + esc(S.spec.titleName || 'this title') + ' ' + esc(plural(f.label)) + '? Every ' + esc(f.label.toLowerCase()) + ' studio for this title will use it from now on.</span>' +
      '<div class="ixst-row"><button type="button" class="ix-ai-btn ixst-btn ixst-btn--ai" data-st="offer-yes">Make it standing</button><button type="button" class="ixst-btn ixst-btn--line" data-st="offer-no">Not now</button></div></div>';
  }
  function allHTML() { return quietOfferHTML() + attsHTML() + (S.draftOpen ? draftHTML() : '') + (S.tools ? steerHTML() : ''); }   // v1.0.2: the tools only after Make changes
  // v1.0.3 — the photo column (spec.picture)
  function withPicture(inner) {
    var p = S.spec.picture;
    if (!p || !p.url) return inner;
    return '<div class="ixst-split"><aside class="ixst-pic"><img src="' + esc(p.url) + '" alt="' + esc(p.alt || 'The photo this ' + F().label.toLowerCase() + ' is for') + '">' +
      (p.note ? '<p class="ixst-pic-n">' + esc(p.note) + '</p>' : '') + '</aside><div class="ixst-main">' + inner + '</div></div>';
  }
  function confirmHTML() {
    var d = fold(draftNow()), cur = fold(F().value);
    return '<div class="ixst-cbox" role="alertdialog" aria-modal="true" aria-label="Close without using the draft?"><h2 class="ixst-h2">Close without using the draft?</h2>' +
      '<p>“' + esc(d) + '” and the ' + S.atts.length + ' attempt' + (S.atts.length === 1 ? '' : 's') + ' are thrown away. The ' + esc(F().label) + ' stays ' + (cur ? '“' + esc(cur) + '”' : 'empty') + '. Nothing is saved anywhere.</p>' +
      '<div class="ixst-row"><button type="button" class="ixst-btn ixst-btn--line" data-st="confirm-no">Back to the studio</button><button type="button" class="ixst-btn ixst-btn--ink" data-st="confirm-yes">Close and throw away</button></div></div>';
  }
  function railHTML() {
    var d = fold(draftNow()), n = d.length, ft = fitOf(d), lbl = F().label;
    if (!S.draftOpen) {                                                                   // v1.0.1
      var nd = '<b>Pick an attempt</b>&nbsp;&nbsp;' + esc('Use this puts it in the ' + lbl + ' as a change. Save on the form writes it.' + (S.tools ? '' : ' To change one first, press Make changes.'));
      if (window.IxSaveRail && typeof window.IxSaveRail.html === 'function') return window.IxSaveRail.html({ key: 'ixst', attr: 'data-st', note: nd, cancel: { label: 'Close without using', act: 'close' } });
      return '<div class="ixst-ownrail"><div class="ixst-ownrail-n">' + nd + '</div><button type="button" class="ixst-btn ixst-btn--ghostgold" data-st="close">Close without using</button></div>';
    }
    var head = !n ? 'The draft is empty' : ft === 'long' ? 'Draft is ' + (n - maxOf()) + ' over' : ft === 'short' ? 'Draft is short of the aim · ' + n + ' of ' + rangeTxt() : 'Draft fits · ' + n + ' of ' + (minOf() ? rangeTxt() : maxOf());
    var note = '<b>' + esc(head) + '</b>&nbsp;&nbsp;' + esc(S.spec.useHint || ('Use puts it in the ' + lbl + ' as a change. Save on the form writes it.'));
    var dis = !n || ft === 'long' || !!S.busy;
    if (window.IxSaveRail && typeof window.IxSaveRail.html === 'function') {
      return window.IxSaveRail.html({ key: 'ixst', attr: 'data-st', note: note, cancel: { label: 'Close without using', act: 'close' }, save: { label: 'Use this draft', act: 'use', disabled: dis } });
    }
    return '<div class="ixst-ownrail"><div class="ixst-ownrail-n">' + note + '</div><button type="button" class="ixst-btn ixst-btn--ghostgold" data-st="close">Close without using</button>' +
      '<button type="button" class="ixst-btn ixst-btn--save" data-st="use"' + (dis ? ' disabled' : '') + '>Use this draft</button></div>';
  }

  // ── paint ──
  function paint() {
    if (!S) return;
    var st = q('[data-st-stand]'), h = standHTML(); if (st && st.__ixh !== h) { st.innerHTML = h; st.__ixh = h; }
    var body = q('[data-st-body]');
    var keepDraftFocus = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-st-draft');
    var tFocus = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-st-typed');
    var dFocus = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-st-dir');
    var sel = keepDraftFocus ? { s: document.activeElement.selectionStart, e: document.activeElement.selectionEnd } : null;
    S.draft = draftNow();
    var bh = withPicture(S.view === 'compare' ? compareHTML() : allHTML());   // v1.0.3
    if (body.__ixh !== bh) {        // compared with what was written: innerHTML never reads back the same string
      body.__ixh = bh;
      var top = body.scrollTop;
      body.innerHTML = bh;
      body.scrollTop = top;
      var t = q('[data-st-draft]');
      if (t) { t.value = S.draft; grow(t); if (keepDraftFocus) { try { t.focus(); t.setSelectionRange(sel.s, sel.e); } catch (e) {} } }
      if (tFocus) { var ti = q('[data-st-typed]'); if (ti) { ti.focus(); try { ti.setSelectionRange(ti.value.length, ti.value.length); } catch (e) {} } }
      if (dFocus) { var di = q('[data-st-dir]'); if (di) di.focus(); }
    }
    paintDraftMeter(); paintRail();
    var cf = q('[data-st-confirm]');
    if (cf) { cf.hidden = S.confirm !== 'close'; var ch = S.confirm === 'close' ? confirmHTML() : ''; if (cf.innerHTML !== ch) cf.innerHTML = ch; }
    S.el.classList.toggle('is-busy', !!S.busy);
  }
  function paintDraftMeter() { var m = q('[data-st-dmeter]'); if (m) { var h = meterHTML(draftNow()); if (m.innerHTML !== h) m.innerHTML = h; } }
  function paintRail() { var r = q('[data-st-rail]'); if (r) { var h = railHTML(); if (r.__ixh !== h) { r.innerHTML = h; r.__ixh = h; } } }
  function paintAsks() { var a = q('[data-st-asks]'); if (a) a.textContent = asksText(); }

  // ── events ──
  function wire() {
    S.el.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-st]');
      if (!el || el.disabled) return;
      var a = el.getAttribute('data-st'), id = Number(el.getAttribute('data-id'));
      var att = id ? S.atts.filter(function (x) { return x.id === id; })[0] : null;
      if (a === 'close') { close(false); return; }
      if (a === 'use') { use(); return; }
      if (a === 'tools-on') { S.tools = true; S.err = ''; paint(); return; }                                   // v1.0.2
      if (a === 'tools-off') { if (!S.draftOpen) { S.tools = false; S.cmp = {}; S.chips = {}; S.typed = ''; S.confirm = null; S.err = ''; hideKeep(); paint(); } return; }
      if (a === 'keep') { keepSel(); return; }
      if (a === 'refine') { S.confirm = null; run('refine'); return; }
      if (a === 'new') { S.confirm = null; run('new'); return; }
      if (a === 'start') { S.confirm = S.confirm === 'start' ? null : 'start'; paint(); var di = q('[data-st-dir]'); if (di) di.focus(); return; }
      if (a === 'start-no') { S.confirm = null; paint(); return; }
      if (a === 'start-go') {
        var dir = fold((q('[data-st-dir]') || {}).value || S.dirDraft);
        S.atts = []; S.cmp = {}; S.asks = {}; S.offer = null; S.direction = dir; S.dirDraft = ''; S.confirm = null; S.view = 'all';
        run('start'); return;
      }
      if (a === 'chip') { var i = Number(el.getAttribute('data-i')); if (S.chips[i]) delete S.chips[i]; else S.chips[i] = 1; paint(); return; }
      if (a === 'mic') { mic(); return; }
      if (a === 'take' && att) { if (fitOf(att.text) !== 'long' && !S.busy) done({ text: fold(att.text) }); return; }   // v1.0.1
      if (a === 'use-att' && att) { S.err = ''; S.draftOpen = true; setDraft(att.text, att.text.length); paint(); var te = q('[data-st-draft]'); if (te) { try { te.focus(); te.setSelectionRange(att.text.length, att.text.length); } catch (x) {} te.scrollIntoView({ block: 'center', behavior: 'smooth' }); } return; }
      if (a === 'draft-open') { S.draftOpen = true; S.tools = true; paint(); var to = q('[data-st-draft]'); if (to) { to.focus(); to.scrollIntoView({ block: 'center', behavior: 'smooth' }); } return; }
      if (a === 'draft-clear') { S.draft = ''; S.draftOpen = false; S.caret = null; paint(); return; }
      if (a === 'go' && att) { run('go', att); return; }
      if (a === 'compare') { if (Object.keys(S.cmp).length === 2) { S.view = 'compare'; paint(); } return; }
      if (a === 'back') { S.view = 'all'; paint(); return; }
      if (a === 'offer-yes') { acceptOffer(); return; }
      if (a === 'offer-no') { if (S.offer) S.offered[S.offer.key] = 1; S.offer = null; paint(); return; }
      if (a === 'stand-edit') { S.standEdit = true; S.flash = ''; paint(); var se = q('[data-st-standed]'); if (se) se.focus(); return; }
      if (a === 'stand-cancel') { S.standEdit = false; paint(); return; }
      if (a === 'stand-save') { var v = fold((q('[data-st-standed]') || {}).value || ''); saveStanding(v); return; }
      if (a === 'stand-default') { saveStanding(''); return; }
      if (a === 'confirm-no') { S.confirm = null; paint(); return; }
      if (a === 'confirm-yes') { done(null); return; }
    });
    S.el.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute && t.hasAttribute('data-st-cmp')) {
        var id = Number(t.getAttribute('data-st-cmp'));
        if (t.checked) { S.cmp[id] = Date.now(); var keys = Object.keys(S.cmp); if (keys.length > 2) { keys.sort(function (x, y) { return S.cmp[x] - S.cmp[y]; }); delete S.cmp[keys[0]]; } }
        else delete S.cmp[id];
        paint();
      }
    });
    S.el.addEventListener('input', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-st-draft')) {
        if (!S.spec.long && /[\r\n]/.test(t.value)) { var cp = t.selectionStart; t.value = t.value.replace(/\r?\n|\r/g, ' '); try { t.setSelectionRange(cp, cp); } catch (x) {} }
        S.draft = t.value; S.caret = { s: t.selectionStart, e: t.selectionEnd }; grow(t); paintDraftMeter(); paintRail(); return;
      }
      if (t.hasAttribute('data-st-typed')) { S.typed = t.value; paintAsks(); return; }
      if (t.hasAttribute('data-st-dir')) { S.dirDraft = t.value; return; }
    });
    ['keyup', 'click', 'select', 'focusout'].forEach(function (ev) {
      S.el.addEventListener(ev, function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute('data-st-draft')) S.caret = { s: t.selectionStart, e: t.selectionEnd }; }, true);
    });
    document.addEventListener('mouseup', onMouseUp, true);
    document.addEventListener('keydown', onKey, true);
  }

  function open(spec) {
    if (S) return Promise.reject(new Error('The AI studio is already open'));
    if (!spec || !spec.field || !spec.field.key || spec.field.max == null || typeof spec.prompt !== 'function') return Promise.reject(new Error('ix-ai-studio: spec needs field { key, label, max } and prompt()'));   // v1.0.3: max 0 = no limit
    if (!window.IxAI || typeof window.IxAI.write !== 'function') return Promise.reject(new Error('ix-ai v1.5.0 (IxAI.write) is not on this page'));
    return config().then(function (cfg) {
      return new Promise(function (resolve) {
        var el = document.createElement('div');
        el.className = 'ixst ix-own';
        var st = spec.standing || {};
        S = { spec: spec, cfg: cfg, el: el, resolve: resolve, steering: spec.steering || cfg.steering || [], draft: '', caret: null, typed: '', chips: {},
          draftOpen: false, tools: false, atts: [], n: 0, seq: 0, cmp: {}, view: 'all', busy: null, err: '', asks: {}, offered: {}, offer: null, confirm: null, direction: '', dirDraft: '',
          standing: { text: st.text || '', isDefault: st.isDefault !== false, defaultText: st.defaultText || st.text || '' }, standEdit: false, standBusy: false, flash: '', keep: null, rec: null };
        if (spec.picture && spec.picture.url && !spec.ask) S.askPic = askWithPicture(spec.picture.url, {});   // v1.0.3
        el.innerHTML = shell();
        document.body.appendChild(el);
        document.documentElement.classList.add('ixst-lock');
        wire(); paint();
        requestAnimationFrame(function () { el.classList.add('is-open'); });
        if (spec.autoFirst !== false) run('first');
      });
    });
  }

  window.IxAIStudio = { VERSION: VERSION, FILE: FILE, open: open, isOpen: function () { return !!S; }, config: config, ask: ask, prompt: buildPrompt,
    standing: standing, marks: marks, hash: hash, fold: fold };
  try { console.log('[ix-ai-studio] ' + FILE + ' ready'); } catch (e) {}
})();
