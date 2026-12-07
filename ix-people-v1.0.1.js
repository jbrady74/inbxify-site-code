/* ix-people-v1.0.1.js · INBXIFY ix series · the client record's People tab
   v1.0.1 (7 Dec 2026, Ad Maker Build S11d) — NOTHING SAVES ON A CLICK. Found in Test (Ed Kalpagian): clicking one of their
   pictures tagged it at once and the panel blanked to reload. Adding a photo (picking one, or uploading a file) and "Not
   them" are now changes like the boxes: an added photo shows in Photos of them edged gold with "To add", one taken off is
   dimmed with "To take off", each with Undo; the line beside Save counts them; Save writes everything (the details, the
   headshot, then each photo), Cancel puts it all back. After a save the panel stays as it is while it reads again. No
   confirm box for Not them (Cancel undoes it). CSS v1.0.2.
   v1.0.0 (7 Dec 2026, Ad Maker Build S11d) — ONE PLACE TO KEEP A PERSON. Ruled (Jeff, 7 Dec): sorting pictures (Pieces, To
   check) and managing a person are different jobs. The People tab holds each of the customer's people: name, job title,
   email, phone, bio and credentials, photos of them, and their headshot, chosen only from photos of them. A headshot found
   for someone who already has one (on their website, or sent by the customer) is offered here, not on Pieces. Mockup
   "S11d · To check cards, and the People tab" (People board), ruled "build" by Jeff on 7 Dec.
   · Left: one card per person (headshot, name, job title, "Another headshot found" when one is waiting), + Add a person.
   · Right: the chosen person. Boxes edged gold once changed; Save writes them (ix-sales /pieces/update), the Cancel link
     puts them back, and the line beside Save says what will change. Photos of them: the headshot edged blue; clicking
     another marks it gold and Save makes it the headshot. + Add a photo: their other pictures here (tag one at once) or a
     file (Uploadcare, then Scenario B, then tagged). A photo can be untagged ("Not them"), except the headshot.
   · Ads they appear in is left out until Ad Maker records which people an ad used (it keeps a job's parts only in the
     browser today).
   Needs ix-sales v1.3.48 (/people/fields, /people/photo, /pieces/update email/phone/bio/head), Webflow fields PEOPLE Email,
   Phone, Bio and MEDIA People (multi-reference to PEOPLE); a missing field is named on the tab, never guessed.
   API: window.IxPeople.tab.mount(el, { customerId, customerName, personId?, onCount(n) }) → { reload, open(personId) };
        window.IxPeople.tab.count(customerId) → Promise<number> (people with a headshot waiting).
   CSS ix-people-v1.0.2.css (v1.0.1). HARDCODING: HC-P-AMS11D-9 W (the tab's words).
*/
(function () {
  'use strict';
  var VERSION = '1.0.1';
  var W = {                                                                           // HC-P-AMS11D-9
    people: 'People', at: '{n} at {c}', one: '1 at {c}', none: 'No people yet. Keep a headshot on the Pieces tab, or add a person here.',
    add: '+ Add a person', addSub: 'Name, then a photo of them', addName: 'Their name', addJob: 'Job title', make: 'Add person', making: 'Adding…',
    madeHow: 'People are made on the Pieces tab when a headshot is kept, or here. One row per person.',
    pick: 'Choose a person on the left.', name: 'Name', job: 'Job title', email: 'Email', phone: 'Phone', bio: 'Bio and credentials',
    useLine: 'Ad Maker can put these in an ad: name, job title, bio, and their email or phone as the call to action.',
    noField: '{f} is not on PEOPLE yet. Add a {t} field named "{f}" in Webflow to keep it.',
    noTag: 'MEDIA has no People field yet, so only the headshot shows here. Add a Multi-reference field named "People" (to PEOPLE) on MEDIA in Webflow.',
    head: 'Headshot', headFrom: 'Headshot', noHead: 'No headshot yet. Add a photo of them below.',
    found: 'Another headshot found', offerSite: 'Another headshot of {n} was found on their website', offerSent: '{n}’s company sent another headshot',
    offerSub: 'It is in the photos below. Use it as the headshot, or keep the one there is.', use: 'Use as headshot', keepCur: 'Keep current',
    photos: 'Photos of {n}', photosSub: '{k} · click one to make it the headshot', headNow: 'Headshot now', willBe: 'New headshot',
    notThem: 'Not them', toAdd: 'To add', toOff: 'To take off', undo: 'Undo', addedN: '{k} photo added', addedNs: '{k} photos added', offN: '{k} photo taken off', offNs: '{k} photos taken off', pickHint: 'Click a picture to add it. Save keeps it.', picked: 'Will be added', addPhoto: '+ Add a photo', addPhotoSub: 'Upload, or pick one of their pictures',
    others: 'Their other pictures', othersNone: 'No other pictures for this customer.', upload: 'Upload a file', uploading: 'Uploading…', close: 'Close',
    save: 'Save', saving: 'Saving…', cancel: 'Cancel', changes: '{n} change: {w}', changesN: '{n} changes: {w}',
    takeOff: 'Take off this customer', del: 'Delete', delAsk: 'Delete {n}? This cannot be undone.', takeAsk: 'Take {n} off this customer? The person stays for the publisher.',
    noLogin: 'No Memberstack login on this page, so people cannot be changed.', saved: 'Saved.', sent: 'Sent by the customer', site: 'From their website'
  };
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function toast(m, k) { if (window.IxToast && window.IxToast.show) window.IxToast.show(m, k || 'ok'); else console[k === 'err' ? 'warn' : 'log']('[ix-people] ' + m); }
  function ucId(u) { var m = String(u || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i); return m ? m[0].toLowerCase() : ''; }
  function host(u) { var b = String(cfg().uploadcareBase || '').replace(/\/+$/, ''), id = ucId(u); return b && id ? b + '/' + id + '/' : String(u || ''); }
  function pic(u, size) { var h = host(u); return window.IxUc && window.IxUc.sized ? window.IxUc.sized(h, size || 'thumb') : h; }
  function token() {
    return new Promise(function (res) { var n = 0; (function wait() { var ms = window.$memberstackDom;
      if (ms && ms.getMemberCookie) { Promise.resolve(ms.getMemberCookie()).then(function (t) { res(t || ''); }, function () { res(''); }); return; }
      if (++n > 40) { res(''); return; } setTimeout(wait, 150); })(); });
  }
  function publisherId() {
    if (cfg().publisherId) return String(cfg().publisherId);
    var tae = document.querySelector('#title-admin-id[data-pub]'), tp = tae ? String(tae.getAttribute('data-pub') || '').trim() : '';
    if (/^[0-9a-f]{24}$/.test(tp)) return tp;
    var el = document.querySelector('.customers-wrapper[data-publisher-id]'), p = el ? String(el.getAttribute('data-publisher-id') || '').trim() : '';
    return /^[0-9a-f]{24}$/.test(p) ? p : '';
  }
  function sales(path, body) {
    var u = String(cfg().salesUrl || '').replace(/\/+$/, ''); if (!u) return Promise.reject(new Error('TA_CONFIG.salesUrl (ix-sales) is not on this page.'));
    return token().then(function (t) {
      if (!t) throw new Error(W.noLogin);
      return fetch(u + path, { method: body ? 'POST' : 'GET', headers: Object.assign({ Authorization: 'Bearer ' + t }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined, credentials: 'omit', cache: 'no-store' });
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.ok === false) throw new Error((j && j.error) || ('ix-sales answered HTTP ' + r.status)); return j; }); });
  }
  function assetList(type, full) {
    var u = String(cfg().assetListUrl || '').replace(/\/+$/, ''), ta = cfg().taItemId;
    if (!u || !ta) return Promise.reject(new Error('TA_CONFIG.assetListUrl or taItemId is missing.'));
    return fetch(u + '/list?type=' + type + '&title=' + encodeURIComponent(ta) + '&fresh=1' + (full ? '&full=' + encodeURIComponent(full) : ''), { credentials: 'omit', cache: 'no-store' })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('ix-asset-list answered HTTP ' + r.status)); return j; }); });
  }
  function scenarioB(uuid, url, name, custId, custName) {
    var c = cfg(); if (!c.makeConditioner) return Promise.reject(new Error('TA_CONFIG.makeConditioner (Scenario B) is missing.'));
    return fetch(c.makeConditioner, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      action: 'createMediaFromBrowserUpload', uploadcareUuid: uuid, uploadcareUrl: url, originalFilename: name, mimeType: 'image/jpeg',
      titleSlug: c.titleSlug || '', taItemId: c.taItemId || '', componentRole: 'other', customerId: custId, customerName: custName || '', autoAttach: false,
      sourceChannel: 'reformatter', source: 'ix-people-v' + VERSION }) })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.ok !== true || !(j.mediaId || j.mediaItemId)) throw new Error('Scenario B did not confirm the MEDIA row for ' + name + '.'); return j.mediaId || j.mediaItemId; }); });
  }
  function upload(file) {
    var key = cfg().uploadcarePublicKey; if (!key) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing.'));
    var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', key); fd.append('UPLOADCARE_STORE', 'auto'); fd.append('file', file, file.name || 'photo');
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.file) throw new Error('The upload did not land on Uploadcare.'); return { uuid: j.file, url: host('https://ucarecdn.com/' + j.file + '/') }; });
  }
  function refIds(v) { return (Array.isArray(v) ? v : v ? [v] : []).map(function (x) { return x && x.id ? x.id : x; }).filter(Boolean); }
  function refersTo(fd, id) { return Object.keys(fd || {}).some(function (k) { return refIds(fd[k]).indexOf(id) > -1; }); }
  var AD_PIC_NAME = /-(banner|sidebar|splash)-\d{4}-\d{2}-\d{2}(-v\d+)?(\.png)?$/i;

  // ── data ─────────────────────────────────────────────────────────
  function load(T, quiet) {   // v1.0.1: quiet keeps the panel on screen while it reads again
    var pub = publisherId(); T.err = ''; if (!quiet) { T.loaded = false; draw(T); }
    if (!pub) { T.err = 'This page has no publisher id, so the people cannot be read.'; T.loaded = true; draw(T); return Promise.resolve(); }
    return sales('/people/fields?publisher=' + encodeURIComponent(pub)).then(function (j) { T.F = j.people || {}; T.mp = j.mediaPeople || ''; })
      .catch(function (e) { T.err = 'The PEOPLE fields could not be read: ' + e.message; T.F = {}; })
      .then(function () {
        return Promise.all([
          assetList('person', T.F.bio || '').catch(function (e) { T.err = T.err || e.message; return null; }),
          assetList('media').catch(function (e) { T.err = T.err || e.message; return null; }),
          sales('/finds?publisher=' + encodeURIComponent(pub) + '&customer=' + encodeURIComponent(T.cust)).catch(function () { return null; }),
          sales('/pictures/link?publisher=' + encodeURIComponent(pub) + '&customer=' + encodeURIComponent(T.cust)).catch(function () { return null; })
        ]);
      }).then(function (r) {
        var F = T.F;
        if (r[0]) { if (!F.name) { var fs = r[0].fields || [], by = function (re) { var x = fs.filter(function (f) { return re.test(String(f.name || '').trim()); })[0]; return x ? x.slug : ''; }; F.name = by(/^name$/i) || 'name'; F.job = by(/^job ?title$/i); F.customer = by(/^customer$/i); F.head = r[0].headshotField || ''; }
          T.people = (r[0].items || []).filter(function (it) { return !it.isArchived && refIds((it.fieldData || {})[F.customer]).indexOf(T.cust) > -1; })
            .sort(function (a, b) { return String(nm(T, a)).localeCompare(String(nm(T, b))); }); }
        if (r[1]) T.media = (r[1].items || []).filter(function (it) { var f = it.fieldData || {}; return !it.isArchived && urlOf(it) && refersTo(f, T.cust) && !AD_PIC_NAME.test(String(f.name || '')); });
        T.finds = (r[2] && r[2].finds) || []; T.pics = r[3] || null;
        if (!T.sel || !byId(T.people, T.sel)) T.sel = T.people.length ? T.people[0].id : '';
        T.loaded = true; count(T); draw(T);
      });
  }
  function byId(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0] || null; }
  function nm(T, p) { return ((p && p.fieldData) || {})[T.F.name || 'name'] || ''; }
  function val(T, p, k) { var s = T.F[k]; return s ? String(((p && p.fieldData) || {})[s] || '') : ''; }
  function urlOf(m) { var f = (m && m.fieldData) || {}; return f['image-url'] || (f.image && f.image.url) || ''; }
  function headId(T, p) { var id = refIds(((p && p.fieldData) || {})[T.F.head])[0]; if (id) return id; var hu = p && p.headshotUrl, m = hu && T.media.filter(function (x) { return ucId(urlOf(x)) && ucId(urlOf(x)) === ucId(hu); })[0]; return m ? m.id : ''; }
  function tagged(T, p, m) { return T.mp && refIds((m.fieldData || {})[T.mp]).indexOf(p.id) > -1; }
  function photosOf(T, p) {   // the pictures they are tagged in (and any waiting to be added), the headshot first
    var h = headId(T, p), add = ((T.edits[p.id] || {}).add) || {}, list = T.media.filter(function (m) { return m.id === h || tagged(T, p, m) || add[m.id]; });
    return list.sort(function (a, b) { return (b.id === h) - (a.id === h); });
  }
  function offerOf(T, pid) {
    var s = ((T.pics && T.pics.kept) || []).filter(function (k) { return k.offerPersonId === pid && k.offerStatus === 'open'; })[0];
    if (s) return { src: 'sent', id: s.id, url: 'https://ucarecdn.com/' + s.uuid + '/', mediaId: s.mediaId || '' };
    var w = (T.finds || []).filter(function (f) { return f.offerPersonId === pid && f.offerStatus === 'open'; })[0];
    return w ? { src: 'site', id: w.id, url: w.url, mediaId: w.mediaId || '' } : null;
  }
  function count(T) { var n = T.people.filter(function (p) { return offerOf(T, p.id); }).length; if (T.o.onCount) T.o.onCount(n); return n; }

  // ── drawing ──────────────────────────────────────────────────────
  function draw(T) {
    var h = '<div class="ixpp">';
    if (!T.loaded) { T.el.innerHTML = h + '<p class="ixpp-muted">Reading the people…</p></div>'; return; }
    if (T.err) h += '<div class="ixpp-err">' + esc(T.err) + '</div>';
    h += '<div class="ixpp-cols"><div class="ixpp-list"><div class="ixpp-hd"><b>' + W.people + '</b> <span class="ixpp-muted">' + esc(fill(T.people.length === 1 ? W.one : W.at, { n: T.people.length, c: T.o.customerName || 'this customer' })) + '</span></div>';
    T.people.forEach(function (p) {
      var on = p.id === T.sel, of = offerOf(T, p.id), job = val(T, p, 'job');
      h += '<button type="button" class="ixpp-card' + (on ? ' is-on' : '') + '" data-a="sel" data-id="' + esc(p.id) + '"><span class="ixpp-face">' + (p.headshotUrl ? '<img src="' + esc(pic(p.headshotUrl)) + '" alt="">' : '') + '</span>' +
        '<span class="ixpp-who"><b>' + esc(nm(T, p) || 'Person') + '</b>' + (job ? '<span class="ixpp-muted">' + esc(job) + '</span>' : '') + (of ? '<span class="ixpp-pill">' + W.found + '</span>' : '') + '</span></button>';
    });
    if (!T.people.length) h += '<p class="ixpp-muted">' + W.none + '</p>';
    if (T.adding) h += '<div class="ixpp-addf"><label>' + W.addName + '<input class="ixpp-in' + (T.add.name ? ' is-changed' : '') + '" data-add="name" value="' + esc(T.add.name || '') + '" maxlength="120"></label>' +
      '<label>' + W.addJob + '<input class="ixpp-in' + (T.add.job ? ' is-changed' : '') + '" data-add="job" value="' + esc(T.add.job || '') + '" maxlength="120"></label>' +
      '<div class="ixpp-row"><button type="button" class="ixpp-btn is-dark" data-a="make"' + (String(T.add.name || '').trim() && !T.busy.make ? '' : ' disabled') + '>' + (T.busy.make ? W.making : W.make) + '</button><a href="#" class="ixpp-cancel" data-a="addCancel">' + W.cancel + '</a></div></div>';
    else h += '<button type="button" class="ixpp-addp" data-a="add"><b>' + W.add + '</b><span class="ixpp-muted">' + W.addSub + '</span></button>';
    h += '<p class="ixpp-muted ixpp-small">' + W.madeHow + '</p></div>';
    h += '<div class="ixpp-main">' + (T.sel ? person(T, byId(T.people, T.sel)) : '<p class="ixpp-muted">' + W.pick + '</p>') + '</div></div></div>';
    var keep = document.activeElement, kAttr = keep && T.el.contains(keep) ? (keep.getAttribute('data-e') || keep.getAttribute('data-add')) : '', pos = kAttr && keep.selectionStart;
    T.el.innerHTML = h;
    if (kAttr) { var back = T.el.querySelector('[data-e="' + kAttr + '"],[data-add="' + kAttr + '"]'); if (back) { back.focus(); try { back.setSelectionRange(pos, pos); } catch (e) {} } }
  }
  var FIELDS = [['name', 'name', 'PlainText'], ['job', 'job', 'PlainText'], ['email', 'email', 'Email'], ['phone', 'phone', 'Phone'], ['bio', 'bio', 'PlainText']];
  function edits(T) { return T.edits[T.sel] || (T.edits[T.sel] = {}); }
  function changed(T, p) {   // [{k, label}] of what Save will write
    var e = T.edits[p.id] || {}, out = [];
    FIELDS.forEach(function (x) { if (e[x[0]] != null && e[x[0]] !== val(T, p, x[0])) out.push(W[x[0]]); });
    if (e.head && e.head !== headId(T, p)) out.push(W.head);
    var na = Object.keys(e.add || {}).length, nr = Object.keys(e.off || {}).length;   // v1.0.1
    if (na) out.push(fill(na === 1 ? W.addedN : W.addedNs, { k: na })); if (nr) out.push(fill(nr === 1 ? W.offN : W.offNs, { k: nr }));
    return out;
  }
  function person(T, p) {
    if (!p) return '';
    var e = T.edits[p.id] || {}, busy = T.busy.save || T.busy.del, n = nm(T, p) || 'this person', first = String(e.name != null ? e.name : n).split(' ')[0];
    var hid = headId(T, p), newHead = e.head && e.head !== hid ? byId(T.media, e.head) : null, big = newHead ? urlOf(newHead) : p.headshotUrl;
    var h = '<div class="ixpp-top"><div class="ixpp-big"><span class="ixpp-bigimg' + (newHead ? ' is-changed' : '') + '">' + (big ? '<img src="' + esc(pic(big, 'card')) + '" alt="">' : '') + '</span>' +
      '<span class="ixpp-muted ixpp-small">' + esc(newHead ? W.willBe : big ? W.headFrom : W.noHead) + '</span></div><div class="ixpp-fields">';
    FIELDS.forEach(function (x) {
      var k = x[0], slug = T.F[k], v = e[k] != null ? e[k] : val(T, p, k), ch = e[k] != null && e[k] !== val(T, p, k) ? ' is-changed' : '';
      if (!slug && k !== 'name') { h += '<div class="ixpp-f"><b>' + W[k] + '</b><span class="ixpp-muted ixpp-small">' + esc(fill(W.noField, { f: W[k] === W.bio ? 'Bio' : W[k], t: x[2] === 'PlainText' ? 'Plain text' : x[2] })) + '</span></div>'; return; }
      h += '<label class="ixpp-f' + (k === 'bio' ? ' is-top' : '') + '"><b>' + W[k] + '</b>' + (k === 'bio'
        ? '<textarea class="ixpp-in' + ch + '" data-e="' + k + '" rows="3" maxlength="2000">' + esc(v) + '</textarea>'
        : '<input class="ixpp-in' + ch + '" data-e="' + k + '" value="' + esc(v) + '" maxlength="' + (k === 'email' ? 200 : 120) + '"' + (k === 'email' ? ' type="email"' : k === 'phone' ? ' type="tel"' : '') + '>') + '</label>';
    });
    h += '<p class="ixpp-muted ixpp-small">' + W.useLine + '</p></div></div>';
    var of = offerOf(T, p.id);
    if (of) h += '<div class="ixpp-offer"><span class="ixpp-oimg"><img src="' + esc(pic(of.url)) + '" alt=""></span><div class="ixpp-grow"><b>' + esc(fill(of.src === 'site' ? W.offerSite : W.offerSent, { n: first })) + '</b><div class="ixpp-small">' + W.offerSub + '</div></div>' +
      '<button type="button" class="ixpp-btn is-dark" data-a="offerUse"' + (T.busy.offer ? ' disabled' : '') + '>' + W.use + '</button><button type="button" class="ixpp-btn" data-a="offerKeep"' + (T.busy.offer ? ' disabled' : '') + '>' + W.keepCur + '</button></div>';
    var ph = photosOf(T, p), pick = e.head || hid;
    h += '<div class="ixpp-sec"><div class="ixpp-hd"><b>' + esc(fill(W.photos, { n: first })) + '</b> <span class="ixpp-muted">' + esc(fill(W.photosSub, { k: ph.length })) + '</span></div>';
    if (!T.mp) h += '<p class="ixpp-muted ixpp-small">' + W.noTag + '</p>';
    h += '<div class="ixpp-photos">' + ph.map(function (m) {
      var isNow = m.id === hid, isNew = m.id === pick && !isNow, adding = !!(e.add && e.add[m.id]), off = !!(e.off && e.off[m.id]);   // v1.0.1
      var cls = isNow ? ' is-now' : isNew ? ' is-changed' : adding ? ' is-adding' : off ? ' is-off' : '';
      var cap = isNow ? W.headNow : isNew ? W.willBe : adding ? W.toAdd : off ? W.toOff : String((m.fieldData || {}).name || '').replace(/\.(png|jpe?g|webp)$/i, '');
      var link = adding ? '<a href="#" class="ixpp-not" data-a="unadd" data-id="' + esc(m.id) + '">' + W.undo + '</a>' : off ? '<a href="#" class="ixpp-not" data-a="unoff" data-id="' + esc(m.id) + '">' + W.undo + '</a>' : (!isNow && !isNew && T.mp ? '<a href="#" class="ixpp-not" data-a="untag" data-id="' + esc(m.id) + '">' + W.notThem + '</a>' : '');
      return '<div class="ixpp-ph' + (off ? ' is-off' : '') + '"><button type="button" class="ixpp-thumb' + cls + '" data-a="head" data-id="' + esc(m.id) + '" aria-pressed="' + (m.id === pick ? 'true' : 'false') + '"' + (off ? ' disabled' : '') + '><img src="' + esc(pic(urlOf(m))) + '" alt=""></button>' +
        '<span class="ixpp-cap' + (isNow ? ' is-now' : (isNew || adding || off) ? ' is-new' : '') + '">' + esc(cap) + '</span>' + link + '</div>';
    }).join('') +
      (T.mp ? '<button type="button" class="ixpp-addph" data-a="addPhoto"><b>' + W.addPhoto + '</b><span class="ixpp-muted">' + W.addPhotoSub + '</span></button>' : '') + '</div>';
    if (T.picking) {
      var others = T.media.filter(function (m) { return !(m.id === hid || tagged(T, p, m)) && !/logo/i.test(String((m.fieldData || {}).name || '')); });   // v1.0.1: picked ones stay, marked
      h += '<div class="ixpp-pickbox"><div class="ixpp-row"><b>' + W.others + '</b><span class="ixpp-muted">' + W.pickHint + '</span><span class="ixpp-grow"></span><label class="ixpp-btn ixpp-up">' + (T.busy.up ? W.uploading : W.upload) + '<input type="file" accept="image/*" data-up="1" hidden></label><a href="#" class="ixpp-cancel" data-a="pickClose">' + W.close + '</a></div>' +
        '<div class="ixpp-photos">' + (others.length ? others.map(function (m) { var on = !!(e.add && e.add[m.id]); return '<div class="ixpp-ph"><button type="button" class="ixpp-thumb' + (on ? ' is-adding' : '') + '" data-a="tag" data-id="' + esc(m.id) + '" aria-pressed="' + on + '"><img src="' + esc(pic(urlOf(m))) + '" alt=""></button><span class="ixpp-cap' + (on ? ' is-new' : '') + '">' + esc(on ? W.picked : String((m.fieldData || {}).name || '').replace(/\.(png|jpe?g|webp)$/i, '')) + '</span></div>'; }).join('') : '<p class="ixpp-muted">' + W.othersNone + '</p>') + '</div></div>';
    }
    h += '</div>';
    var ch = changed(T, p);
    h += '<div class="ixpp-bar"><button type="button" class="ixpp-btn is-dark" data-a="save"' + (ch.length && !busy ? '' : ' disabled') + '>' + (T.busy.save ? W.saving : W.save) + '</button>' +
      (ch.length ? '<a href="#" class="ixpp-cancel" data-a="cancel">' + W.cancel + '</a><span class="ixpp-chg">' + esc(fill(ch.length === 1 ? W.changes : W.changesN, { n: ch.length, w: ch.join(', ') })) + '</span>' : '') +
      '<span class="ixpp-grow"></span><button type="button" class="ixpp-btn" data-a="takeOff"' + (busy ? ' disabled' : '') + '>' + W.takeOff + '</button><button type="button" class="ixpp-btn" data-a="del"' + (busy ? ' disabled' : '') + '>' + W.del + '</button></div>';
    return h;
  }

  // ── actions ──────────────────────────────────────────────────────
  function onClick(T, ev) {
    var b = ev.target.closest('[data-a]'); if (!b || !T.el.contains(b)) return;
    var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'); if (b.tagName === 'A') ev.preventDefault();
    if (a === 'sel') { T.sel = id; T.picking = false; draw(T); return; }
    if (a === 'add') { T.adding = true; T.add = {}; draw(T); return; }
    if (a === 'addCancel') { T.adding = false; T.add = {}; draw(T); return; }
    if (a === 'make') return make(T);
    if (a === 'head') { var e = edits(T), p = byId(T.people, T.sel); if (id === headId(T, p)) delete e.head; else e.head = id; draw(T); return; }
    if (a === 'cancel') { delete T.edits[T.sel]; draw(T); return; }
    if (a === 'save') return save(T);
    if (a === 'addPhoto') { T.picking = true; draw(T); return; }
    if (a === 'pickClose') { T.picking = false; draw(T); return; }
    if (a === 'tag' || a === 'unadd') { var ea = edits(T); ea.add = ea.add || {}; if (ea.add[id]) { delete ea.add[id]; if (ea.head === id) delete ea.head; } else ea.add[id] = 1; draw(T); return; }   // v1.0.1: a change, not a save
    if (a === 'untag') { var eo = edits(T); eo.off = eo.off || {}; eo.off[id] = 1; if (eo.head === id) delete eo.head; draw(T); return; }
    if (a === 'unoff') { var eu = edits(T); if (eu.off) delete eu.off[id]; draw(T); return; }
    if (a === 'offerUse' || a === 'offerKeep') return answer(T, a === 'offerUse');
    if (a === 'takeOff' || a === 'del') return remove(T, a);
  }
  function onInput(T, ev) {
    var t = ev.target;
    if (t.hasAttribute('data-e')) { var k = t.getAttribute('data-e'), p = byId(T.people, T.sel); edits(T)[k] = t.value; t.classList.toggle('is-changed', t.value !== val(T, p, k)); bar(T); return; }   // never redraw here: a redraw on blur would swallow the click that caused it
    if (t.hasAttribute('data-add')) { T.add[t.getAttribute('data-add')] = t.value; t.classList.toggle('is-changed', !!t.value); var mk = T.el.querySelector('[data-a="make"]'); if (mk) mk.disabled = !String(T.add.name || '').trim(); return; }
    if (t.hasAttribute('data-up') && t.files && t.files[0]) return addFile(T, t.files[0]);
  }
  function bar(T) {   // the Save line follows typing without redrawing the boxes
    var p = byId(T.people, T.sel), ch = changed(T, p), sv = T.el.querySelector('[data-a="save"]'); if (sv) sv.disabled = !ch.length;
    var b = T.el.querySelector('.ixpp-bar'); if (!b) return;
    var c = b.querySelector('.ixpp-cancel'), l = b.querySelector('.ixpp-chg');
    if (ch.length && !c) { sv.insertAdjacentHTML('afterend', '<a href="#" class="ixpp-cancel" data-a="cancel">' + W.cancel + '</a><span class="ixpp-chg"></span>'); l = b.querySelector('.ixpp-chg'); }
    if (!ch.length) { if (c) c.remove(); if (l) l.remove(); return; }
    l.textContent = fill(ch.length === 1 ? W.changes : W.changesN, { n: ch.length, w: ch.join(', ') });
  }
  function save(T) {
    var p = byId(T.people, T.sel), e = T.edits[p.id] || {}, body = { publisher: publisherId(), kind: 'person', id: p.id };
    FIELDS.forEach(function (x) { if (e[x[0]] != null && e[x[0]] !== val(T, p, x[0])) body[x[0]] = e[x[0]]; });
    var adds = Object.keys(e.add || {}), offs = Object.keys(e.off || {}), pub = publisherId();   // v1.0.1: photos ride with Save
    if (e.head && e.head !== headId(T, p)) body.head = e.head;
    if (body.name != null && !String(body.name).trim()) { toast('The name cannot be empty.', 'err'); return; }
    T.busy.save = true; draw(T);
    var steps = adds.map(function (mid) { return { mediaId: mid, add: true }; }).concat(offs.map(function (mid) { return { mediaId: mid, add: false }; }));
    var first = steps.filter(function (x) { return x.add; });   // tag before a new headshot is set from them; untag after
    var last = steps.filter(function (x) { return !x.add; });
    var run1 = function (list) { return list.reduce(function (pr, x) { return pr.then(function () { return sales('/people/photo', { publisher: pub, personId: p.id, mediaId: x.mediaId, add: x.add }); }); }, Promise.resolve()); };
    var hasField = Object.keys(body).length > 3;
    return run1(first).then(function () { return hasField ? sales('/pieces/update', body) : null; }).then(function () { return run1(last); })
      .then(function () { delete T.busy.save; delete T.edits[p.id]; T.picking = false; toast(W.saved); return load(T, true); })
      .catch(function (er) { delete T.busy.save; toast(er.message, 'err'); draw(T); });
  }
  function make(T) {
    var name = String(T.add.name || '').trim(); if (!name) return;
    T.busy.make = true; draw(T);
    return sales('/people/create', { publisher: publisherId(), customerId: T.cust, name: name, job: String(T.add.job || '').trim() }).then(function (j) {
      delete T.busy.make; T.adding = false; T.add = {}; T.sel = j.personId; T.picking = !j.existed;
      toast(j.existed ? name + ' is already here.' : name + ' added. Add a photo of them.'); return load(T, true);
    }).catch(function (er) { delete T.busy.make; toast(er.message, 'err'); draw(T); });
  }
  function tag(T, mediaId, add) {
    T.busy.tag = true; draw(T);
    return sales('/people/photo', { publisher: publisherId(), personId: T.sel, mediaId: mediaId, add: add }).then(function () { delete T.busy.tag; if (add) T.picking = false; return load(T); })
      .catch(function (er) { delete T.busy.tag; toast(er.message, 'err'); draw(T); });
  }
  function addFile(T, file) {
    var p = byId(T.people, T.sel); T.busy.up = true; draw(T);
    return upload(file).then(function (u) { return scenarioB(u.uuid, u.url, nm(T, p) || file.name || 'photo', T.cust, T.o.customerName); })
      .then(function (mid) { var e = edits(T); e.add = e.add || {}; e.add[mid] = 1; if (!p.headshotUrl) e.head = mid;   // v1.0.1: the upload waits for Save, like a picked photo
        delete T.busy.up; return load(T, true); })
      .catch(function (er) { delete T.busy.up; toast(er.message, 'err'); draw(T); });
  }
  function answer(T, use) {
    var of = offerOf(T, T.sel); if (!of) return;
    T.busy.offer = true; draw(T);
    var call = of.src === 'site' ? sales('/finds/offer', { publisher: publisherId(), findId: of.id, use: !!use }) : sales('/pictures/offer', { publisher: publisherId(), fileId: of.id, use: !!use });
    return call.then(function () { delete T.busy.offer; return load(T, true); }).catch(function (er) { delete T.busy.offer; toast(er.message, 'err'); draw(T); });
  }
  function remove(T, a) {
    var p = byId(T.people, T.sel), n = nm(T, p) || 'this person';
    if (!window.confirm(fill(a === 'del' ? W.delAsk : W.takeAsk, { n: n }))) return;
    T.busy.del = true; draw(T);
    return sales(a === 'del' ? '/pieces/delete' : '/pieces/update', a === 'del' ? { publisher: publisherId(), kind: 'person', id: p.id } : { publisher: publisherId(), kind: 'person', id: p.id, takeOff: true })
      .then(function () { delete T.busy.del; T.sel = ''; toast(a === 'del' ? 'Deleted.' : 'Taken off this customer.'); return load(T, true); })
      .catch(function (er) { delete T.busy.del; toast(er.message, 'err'); draw(T); });
  }

  function mountTab(el, o) {
    var T = { el: el, o: o || {}, cust: (o || {}).customerId, sel: (o || {}).personId || '', people: [], media: [], finds: [], pics: null, F: {}, mp: '', edits: {}, busy: {}, add: {}, adding: false, picking: false, loaded: false, err: '' };
    el.__ixPeople = T;
    el.addEventListener('click', function (e) { onClick(T, e); });
    el.addEventListener('input', function (e) { onInput(T, e); });
    el.addEventListener('change', function (e) { onInput(T, e); });
    load(T);
    return { reload: function () { return load(T); }, open: function (pid) { T.sel = pid; T.picking = false; draw(T); } };
  }
  function countFor(customerId) {   // people with a headshot waiting, for the tab's badge
    var pub = publisherId(); if (!pub || !customerId) return Promise.resolve(0);
    var T = { el: document.createElement('div'), o: {}, cust: customerId, people: [], media: [], finds: [], pics: null, F: {}, mp: '', edits: {}, busy: {}, loaded: false };
    return load(T).then(function () { return T.people.filter(function (p) { return offerOf(T, p.id); }).length; }).catch(function () { return 0; });
  }
  window.IxPeople = { version: VERSION, tab: { mount: mountTab, count: countFor } };
})();
