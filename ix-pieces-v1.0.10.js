/* ix-pieces-v1.0.10.js · INBXIFY ix series · the customer page's Pieces tab
   v1.0.10 (7 Dec 2026, Ad Maker Build S11d) — CHOOSE A PERSON'S HEADSHOT. Found in Test 1: after "Use this headshot instead"
   there was no way back. The person editor now has a Headshot row: the customer's pictures (logos left out) as small tiles,
   the current one marked; clicking another marks it gold as a change, the big picture shows it, Save makes it their
   headshot (ix-sales v1.3.47, /pieces/update head) and Cancel puts it back. The old headshot returns to Pictures.
   CSS v1.0.5. HARDCODING: none.
   v1.0.9 (7 Dec 2026, Ad Maker Build S11d) — A HEADSHOT SHOWS ONCE. Found in Test 1 (Allison Maslin): a picture kept as a
   person's headshot also showed under Pictures. Pictures now leaves out any picture a person here uses as their headshot
   (the MEDIA row a PEOPLE field points to, or the same image address). CSS v1.0.4 unchanged. HARDCODING: none.
   v1.0.8 (6 Dec 2026, Ad Maker Build S11d) — TO CHECK: WHAT IT IS; ONE PERSON, ONE HEADSHOT. Mockup "S11d · To check cards:
   Headshot, Picture, Logo", ruled by Jeff on 6 Dec (rules 1-4; job title editable on the card; Keep all keeps every card as
   shown, guesses included). CSS v1.0.4. Needs ix-sales v1.3.46 (schema v1.12.0) and extract-client v1.7.1.
   · Each To check card: the picture whole, "What it is" (Headshot, Picture, Logo; the guess has a dashed edge, a choice is
     filled), the boxes for that kind (Headshot: their name, job title; Picture: what it shows, and the page; Logo: its name,
     and the page), one line saying exactly what Keep will do, then Keep and Drop. A Headshot with no name cannot be kept.
   · Rule 1: one PEOPLE row per person per customer (names matched without case or punctuation). Rule 2: only Headshot makes
     a person. Rule 4: a headshot of someone already here with a headshot is kept as a Picture and offered on the person
     ("1 more headshot" on the tile; opening the person shows both with Use this headshot instead / Keep this one); someone
     here without a headshot gets it as their headshot.
   · Keep all keeps every card as its line says, in order, never making a person twice; the line under To check says what it
     will make. Logo keeps are the trimmed copy (Uploadcare -/trim/), the original untouched; a kept picture whose Kind is
     changed to Logo is trimmed by ix-sales.
   HARDCODING: HC-P-AMS11D-7 W gains the card's words; TRIM '-/trim/' (HC-P-AMS11D-8, as ix-sales).
   v1.0.7 (5 Dec 2026, Ad Maker Build S11d; Jeff, on Kitchen Wise Closet Wise's 5:1 wordmark) — LOGOS ON A CHECKERBOARD. Every logo
   (the customer record's Logo and Light logo, and any kept picture whose Kind is Logo, on its tile and in the open editor) is
   drawn on a checkerboard instead of the cream stage, so a transparent logo reads as transparent and a white background shows
   as white. Every kept tile is one fixed size (name and kind on one line each, cut with "…"); the picture is never cropped.
   CSS v1.0.3. Nothing else changed.
   v1.0.6 (5 Dec 2026, Ad Maker Build S11d) — SEND US YOUR PICTURES, THE STAFF SIDE. Mockup "S11c step 3 · Send us your pictures"
   (Pieces frame), ruled by Jeff on 5 Dec. CSS v1.0.2. Needs ix-sales v1.3.44.
   · A "Their own pictures" box under Brand colours: one link per customer, no end date (ix-sales /pictures/link).
     No link yet: "Ask <customer> for pictures" makes it and opens the email, ready to edit in place (To from the customer
     record, Subject, Message); Send email sends it in the publisher's name, replies to the publisher (as approval emails
     go); Cancel closes it unsent. With a link out: "Pictures link out · Copy link" (so the publisher can send it himself),
     "link not opened yet" or when it was opened, when and to whom it was emailed, the last send (how many files, who, their
     note), and Turn off this link (asks first). Emailing again is a different-looking button ("Email it again").
     Setup that is missing (IX_CONFIG on ix-sales) shows in the box, and no link is made.
   · Kept tiles say where each piece came from: "Sent by the customer" (green) or "From their website".
   · A headshot sent for a person already on PEOPLE (same name) does not replace theirs: the person's tile says "Sent headshot
     waiting", and the person opens with the sent picture beside theirs: "Use the sent headshot instead" or "Keep this one"
     (ix-sales /pictures/offer).
   HARDCODING: HC-P-AMS11D-7 W gains the box's words. Nothing else changed.
   v1.0.5 (5 Dec 2026, Ad Maker Build S11c, Test 3; Jeff: "I want to see what those colours are all the time") — THE BRAND COLOURS
   ROW IS ALWAYS THERE. Under the Website bar it shows the saved colours (two squares with their codes), or "None saved yet".
   Look at their website again still adds the website's colours beside them, with Cancel and Use these colours when they
   differ; Cancel goes back to the saved view. Nothing else changed.
   v1.0.4 (5 Dec 2026, Ad Maker Build S11c) — ONE BUTTON LOOKS AT THEIR WEBSITE AGAIN FOR PICTURES AND BRAND COLOURS. Ruled (Jeff,
   5 Dec): when a client says "I updated my website", one button inside the client does both. The Website bar's button is now
   "Look at their website again" ("Look at their website" the first time). It reads the pictures (as before: new ones wait
   under To check) and, at the same time, asks extract-client's brand-colours route (o.brandUrl) for the colours. Under the
   bar: the colours found beside the saved ones. Same colours: "Brand colours unchanged". Different: "Use these colours"
   and Cancel; nothing is saved until Use these colours is clicked, which calls o.onUseColours(main, accent, evidence)
   (client-manager v1.4.25 writes them through Scenario 114 and checks the echo). Nothing found: says so; the saved colours
   stay. API adds options website, brandMain, brandAccent, brandUrl, onUseColours. HARDCODING: none.
   v1.0.3 (5 Dec 2026, Ad Maker Build S11c · step 1) — NEW CUSTOMERS' WEBSITES ARE READ ON THEIR OWN. window.IxPieces.readSite(customerId)
   starts ix-sales POST /finds/read and answers its Promise. The page keeps one read per customer at a time: a second call while one
   runs gets the same Promise, so Add client's read and the tab's Read their website again never run twice at once. A tab opened
   while a read runs shows "Reading their website…" and fills in when it ends. client-manager v1.4.22 calls it after Add client.
   Nothing else changed.
   v1.0.2 (5 Dec 2026) — Jeff: Ad Maker showed 2 of the 3 pictures the tab showed. The third was BA-004's finished banner, whose MEDIA
   name has no .png ending, so AD_PIC_NAME let it through here (Ad Maker leaves it out by the ad's own picture). AD_PIC_NAME no
   longer needs .png. Names show without Scenario B's IMG___ prefix, as Ad Maker shows them (the stored name is unchanged).
   v1.0.1 (5 Dec 2026, Test 8) — the pictures were blank. ix-sales keeps a find's copy as https://ucarecdn.com/<id>/, which this
   Uploadcare project does not serve; its pictures live on TA_CONFIG.uploadcareBase. Every picture shown, and the address given
   to Scenario B on Keep, now uses that host (pic()), sized through IxUc (thumb) when it is on the page.
   v1.0.0 (5 Dec 2026, Ad Maker Build S11b · step 3). Mockup "S11b step 3 · Customer page Pieces tab", ruled yes (Jeff, 5 Dec).
   One tab per customer for every part Ad Maker can use:
   · Website: when it was last read, the outcome (or "Website refuses automated reads"), and Read their website again
     (ix-sales POST /finds/read).
   · To check: pictures found on the website (ix-sales GET /finds), each with Keep (Keep as person for a named person)
     and Drop; Keep all and Drop the rest. The label can be changed before keeping; it becomes the picture's name.
     Keep makes the MEDIA row through Scenario B (createMediaFromBrowserUpload, the picture already on Uploadcare),
     then for a person the PEOPLE row (ix-sales POST /people/create, Source "Their website"), then marks the find kept.
   · Kept: Logo (from the customer record), People (PEOPLE rows, ix-asset-list type=person) and Pictures (MEDIA rows of
     the customer, ix-asset-list type=media; finished-ad pictures left out as Ad Maker does). A piece opens in place:
     Name (and Job title for a person), Kind for a picture (MEDIA Component Role), Save, Cancel, Take off this customer,
     Delete (ix-sales /pieces/update, /pieces/delete). A changed field gets the gold edge.
   · + Add a picture: a file to Uploadcare, then Scenario B, as Ad Maker's + Add a picture.
   API: window.IxPieces.tab.mount(el, { customerId, customerName, logo, logoLight, onCount(n), website, brandMain, brandAccent, brandUrl,
   onUseColours(main, accent, evidence) → Promise }) (v1.0.4 options); window.IxPieces.readSite(customerId) (v1.0.3).
   NEEDS: TA_CONFIG.salesUrl (ix-sales v1.3.39), .assetListUrl (ix-asset-list v1.4.0), .makeConditioner (Scenario B),
   .taItemId, .titleSlug, .uploadcarePublicKey; a Memberstack login. CSS ix-pieces-v1.0.5.css (v1.0.10).
   HARDCODING (provisional): HC-P-AMS11B-12 KIND_ROLE (find kind → MEDIA role key: person → headshot, else other) and
   ROLE_CHOICES (the kinds offered for a kept picture: Headshot, Logo, Other, by Component Role label);
   AD_PIC_NAME (finished-ad pictures, as ta-admaker HC-P-AMS11B-8). */
(function () {
  'use strict';
  var VERSION = '1.0.10';
  var TRIM = '-/trim/';                                                              // HC-P-AMS11D-8 · v1.0.8
  var READS = {};   // v1.0.3: customerId → the running /finds/read Promise
  var KIND_ROLE = { person: 'headshot' };                                            // HC-P-AMS11B-12
  var ROLE_CHOICES = [['Headshot', 'Headshot'], ['Logo', 'Logo'], ['Other', 'Picture']];   // [Component Role label, shown as]
  var AD_PIC_NAME = /-(banner|sidebar|splash)-\d{4}-\d{2}-\d{2}(-v\d+)?(\.png)?$/i;   // v1.0.2: .png optional
  var KIND_WORD = { person: 'Person', team: 'Team', place: 'The place', work: 'Their work', product: 'Product', other: 'Other' };
  var W = {
    website: 'Website', noSite: 'No website on the customer record.', never: 'Not read yet.', reading: 'Reading their website… (up to a minute or two)',
    readAgain: 'Look at their website again', readFirst: 'Look at their website', refused: 'Website refuses automated reads', addByHand: 'Add their pictures by hand with + Add a picture below.',
    toCheck: 'To check', toCheckSub: 'from their website · keep what an ad could use', none: 'Nothing waiting.', keepAll: 'Keep all', dropRest: 'Drop the rest',
    keep: 'Keep', keepPerson: 'Keep as person', drop: 'Drop', kept: 'Kept', keptSub: 'what Ad Maker offers under Parts to put in · click one to change it',
    logo: 'Logo', people: 'People', pictures: 'Pictures', noLogo: 'No logo file on the customer record.', noPeople: 'No people yet.', noPics: 'No pictures yet.',
    addPic: '+ Add a picture', addPicSub: 'Drop or choose a file', name: 'Name', job: 'Job title', kind: 'Kind', save: 'Save', cancel: 'Cancel',
    takeOff: 'Take off this customer', del: 'Delete', delAsk: 'Delete {n}? This cannot be undone.', takeAsk: 'Take {n} off this customer? It stays for the publisher.',
    noLogin: 'No Memberstack login on this page, so the pieces cannot be changed.', custFile: 'Customer file', fromSite: 'From their website',
    // v1.0.6 · Send us your pictures (HC-P-AMS11D-7)
    sent: 'Sent by the customer', own: 'Their own pictures', ownSub: 'a page where {c} sends its logo, people and pictures, no login',
    ask: 'Ask {c} for pictures', making: 'Making the link…', linkOut: 'Pictures link out', copy: 'Copy link', copied: 'Link copied.',
    notOpened: 'link not opened yet', opened: 'link opened {d}', emailed: 'emailed to {to} {d}', lastOff: 'The last link was turned off {d}.',
    off: 'Turn off this link', offAsk: 'Turn off the pictures link for {c}? It stops working at once. You can make a new one later.', offDone: 'The pictures link is off.',
    email: 'Send email', emailAgain: 'Email it again', to: 'To', subject: 'Subject', message: 'Message', sendMail: 'Send email', sending: 'Sending…',
    fromLine: 'From: {from}, as approval emails go. Replies go to {reply}.', noReply: 'From: {from}. PUBLISHERS has no Business Email, so replies go to inbxify.',
    mailed: 'Email sent to {to}.', lastSend: 'Last sent {d} by {who}: {n}', failedPart: ' ({f} did not arrive)', noteFor: 'Their note: ',
    // v1.0.8 · To check cards and offers
    whatIs: 'What it is', kHead: 'Headshot', kPic: 'Picture', kLogo: 'Logo', fName: 'Their name', fJob: 'Job title', fShows: 'What it shows', fLogo: 'Name', from: 'From: {p}',
    pNew: 'Keep makes a new person: {n}, with this as their headshot.', pOffer: '{n} is already a person here. Keep saves this as a Picture, and their card offers it as their headshot.',
    pAttach: '{n} is already a person here, with no headshot. Keep makes this their headshot.', pNeed: 'Add their name to keep a headshot.', pPic: 'Keep saves a Picture.',
    pLogo: 'Keep saves a Logo, trimmed of empty edges; the original stays on Uploadcare.', allLine: 'Keep all {n} makes {what}.', allOnce: 'Nobody is made twice.',
    more: '1 more headshot', offerSite: 'From their website', offerSent: 'Sent by the customer',
    waiting: 'Sent headshot waiting', offerH: 'Another headshot of {n}', useSent: 'Use this headshot instead', keepOld: 'Keep this one', headRow: 'Headshot', headHint: 'Click a picture to make it their headshot', used: 'The sent headshot is on {n} now.', kept2: 'Kept the headshot {n} had.'
  };
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function toast(m, k) { if (window.IxToast && window.IxToast.show) window.IxToast.show(m, k || 'ok'); else console[k === 'err' ? 'warn' : 'log']('[ix-pieces] ' + m); }
  function host(u) { var b = String(cfg().uploadcareBase || '').replace(/\/+$/, ''), id = ucId(u); return b && id ? b + '/' + id + '/' : String(u || ''); }   // v1.0.1
  function pic(u) { var h = host(u); return window.IxUc && window.IxUc.sized ? window.IxUc.sized(h, 'thumb') : h; }
  function ucId(u) { var m = String(u || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i); return m ? m[0].toLowerCase() : ''; }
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
  function assetList(type) {
    var u = String(cfg().assetListUrl || '').replace(/\/+$/, ''), ta = cfg().taItemId;
    if (!u || !ta) return Promise.reject(new Error('TA_CONFIG.assetListUrl or taItemId is missing.'));
    return fetch(u + '/list?type=' + type + '&title=' + encodeURIComponent(ta) + '&fresh=1', { credentials: 'omit', cache: 'no-store' })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('ix-asset-list answered HTTP ' + r.status)); return j; }); });
  }
  function scenarioB(uuid, url, name, role, custId, custName, mime) {
    var c = cfg(); if (!c.makeConditioner) return Promise.reject(new Error('TA_CONFIG.makeConditioner (Scenario B) is missing.'));
    return fetch(c.makeConditioner, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      action: 'createMediaFromBrowserUpload', uploadcareUuid: uuid, uploadcareUrl: url, originalFilename: name, mimeType: mime || 'image/jpeg',
      titleSlug: c.titleSlug || '', taItemId: c.taItemId || '', componentRole: role || 'other', customerId: custId, customerName: custName || '', autoAttach: false,
      sourceChannel: 'reformatter', source: 'ix-pieces-v' + VERSION }) })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.ok !== true || !(j.mediaId || j.mediaItemId)) throw new Error('Scenario B did not confirm the MEDIA row for ' + name + '.'); return j.mediaId || j.mediaItemId; }); });
  }
  function upload(file) {
    var key = cfg().uploadcarePublicKey; if (!key) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing.'));
    var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', key); fd.append('UPLOADCARE_STORE', 'auto'); fd.append('file', file, file.name || 'picture');
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.file) throw new Error('The upload did not land on Uploadcare.'); return { uuid: j.file, url: host('https://ucarecdn.com/' + j.file + '/') }; });
  }
  function refersTo(fdata, id) { return Object.keys(fdata || {}).some(function (k) { var v = fdata[k]; if (Array.isArray(v)) return v.some(function (x) { return (x && x.id) === id || x === id; }); return v === id || (v && typeof v === 'object' && v.id === id); }); }

  // ── one mounted tab ──
  function mountTab(el, o) {
    var T = { el: el, o: o || {}, cust: (o || {}).customerId, read: null, finds: [], media: [], people: [], peopleSlugs: {}, roleMap: {}, edits: {}, open: '', busy: {}, reading: false, err: '', loaded: false, pics: null, mail: null, pick: {} };   // v1.0.6: pics, mail · v1.0.8: pick (kind chosen per find)
    el.__ixPieces = T;
    el.addEventListener('click', function (e) { onClick(T, e); });
    el.addEventListener('input', function (e) { onInput(T, e); });
    el.addEventListener('change', function (e) { onInput(T, e); });
    load(T);
    if (READS[T.cust]) follow(T, READS[T.cust], false);   // v1.0.3: a read started elsewhere (Add client) is still running
    return { reload: function () { load(T); } };
  }
  // v1.0.3 · one read per customer at a time, shared by Add client and the tab
  function startRead(customerId) {
    var cid = String(customerId || '');
    if (!/^[0-9a-f]{24}$/.test(cid)) return Promise.reject(new Error('Missing or malformed customer id.'));
    if (READS[cid]) return READS[cid];
    var p = sales('/finds/read', { publisher: publisherId(), customerId: cid });
    READS[cid] = p;
    p.then(function () { delete READS[cid]; }, function () { delete READS[cid]; });
    return p;
  }
  function follow(T, p, say) {
    T.reading = true; T.err = ''; draw(T);
    return p.then(function (j) { T.read = j.read; T.finds = j.finds || []; T.reading = false;
      if (say) toast(j.read && j.read.status === 'ok' ? (j.read.added ? j.read.added + ' new picture' + (j.read.added === 1 ? '' : 's') + ' to check.' : 'No new pictures on their website.') : (j.read && j.read.error) || 'The website was not read.', j.read && j.read.status === 'ok' ? 'ok' : 'err');
      count(T); draw(T); })
      .catch(function (e) { T.reading = false; T.err = 'The website was not read: ' + e.message; draw(T); });
  }
  function load(T) {
    var pub = publisherId(); T.loaded = false; draw(T);
    if (!pub) { T.err = 'This page has no publisher id, so the pieces cannot be read.'; T.loaded = true; draw(T); return; }
    Promise.all([
      sales('/finds?publisher=' + encodeURIComponent(pub) + '&customer=' + encodeURIComponent(T.cust)).catch(function (e) { T.err = e.message; return null; }),
      assetList('media').catch(function (e) { T.err = e.message; return null; }),
      assetList('person').catch(function (e) { T.err = T.err || e.message; return null; }),
      sales('/pictures/link?publisher=' + encodeURIComponent(pub) + '&customer=' + encodeURIComponent(T.cust)).catch(function (e) { return { ok: false, problems: ['The pictures link could not be read: ' + e.message] }; })   // v1.0.6
    ]).then(function (r) {
      if (r[0]) { T.read = r[0].read; T.finds = r[0].finds || []; }
      T.pics = r[3] || null;   // v1.0.6
      if (r[1]) { T.roleMap = (r[1].options || {})['component-role'] || {};
        T.media = (r[1].items || []).filter(function (it) { var f = it.fieldData || {}, u = f['image-url'] || (f.image && f.image.url); return !it.isArchived && u && refersTo(f, T.cust) && !AD_PIC_NAME.test(String(f.name || '')); }); }
      if (r[2]) { var fs = r[2].fields || [], by = function (re) { var x = fs.filter(function (f) { return re.test(String(f.name || '').trim()); })[0]; return x ? x.slug : ''; };
        T.peopleSlugs = { name: by(/^name$/i) || 'name', job: by(/^job ?title$/i), cust: by(/^customer$/i) };
        T.people = (r[2].items || []).filter(function (it) { var v = (it.fieldData || {})[T.peopleSlugs.cust]; return !it.isArchived && (Array.isArray(v) ? v.indexOf(T.cust) > -1 : v === T.cust); }); }
      T.loaded = true; count(T); draw(T);
    });
  }
  function waiting(T) { return T.finds.filter(function (f) { return f.status === 'to-check'; }); }
  function count(T) { if (T.o.onCount) try { T.o.onCount(waiting(T).length); } catch (e) {} }
  function urlKey(u) { var id = ucId(u); return id || String(u || '').split('?')[0]; }
  function headsOf(T) {   // v1.0.9: media ids and image addresses used as headshots by this customer's people
    var ids = {}, urls = {};
    (T.people || []).forEach(function (p) { if (p.headshotUrl) urls[urlKey(p.headshotUrl)] = 1; var fd = p.fieldData || {}; Object.keys(fd).forEach(function (k) { var v = fd[k]; if (typeof v === 'string' && /^[0-9a-f]{24}$/.test(v)) ids[v] = 1; }); });
    delete urls['']; return { ids: ids, urls: urls };
  }
  function roleLabel(T, id) { return T.roleMap[id] || ''; }
  function draw(T) {
    var h = '<div class="ixpc">';
    if (!T.loaded) { T.el.innerHTML = h + '<p class="ixpc-muted">Reading the pieces…</p></div>'; return; }
    if (T.err) h += '<div class="ixpc-err">' + esc(T.err) + '</div>';
    // website
    var rd = T.read, bad = rd && rd.status === 'refused';
    h += '<div class="ixpc-site' + (bad ? ' is-bad' : '') + '"><div class="ixpc-site-t"><b>' + W.website + '</b> ';
    if (rd && rd.site) h += '<span class="ixpc-muted">' + esc(String(rd.site).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + '</span>';
    h += '<div class="ixpc-site-s">';
    if (T.reading) h += esc(W.reading);
    else if (!rd) h += esc(W.never);
    else if (rd.status === 'ok') h += 'Read ' + esc(when(rd.at)) + ' · ' + (rd.pages || []).length + ' page' + ((rd.pages || []).length === 1 ? '' : 's') + ' · ' + rd.found + ' picture' + (rd.found === 1 ? '' : 's') + ' found · ' + waiting(T).length + ' to check' + (rd.error ? ' · ' + esc(rd.error) : '');
    else if (bad) h += esc(W.refused) + ' (' + esc(String(rd.error || '').replace(/^Website refuses automated reads /, '').replace(/\.$/, '')) + ') · ' + esc(when(rd.at)) + '. ' + esc(W.addByHand);
    else if (rd.status === 'no-site') h += esc(W.noSite);
    else h += 'Not read: ' + esc(rd.error || 'the website could not be read') + ' · ' + esc(when(rd.at));
    h += '</div></div><button type="button" class="ixpc-btn" data-a="read"' + (T.reading ? ' disabled' : '') + '>' + esc(rd ? W.readAgain : W.readFirst) + '</button></div>';
    h += brandRow(T);   // v1.0.4
    h += picsBox(T);    // v1.0.6
    // to check
    var wl = waiting(T);
    h += '<div class="ixpc-sec"><div class="ixpc-head"><b>' + W.toCheck + '</b> <span class="ixpc-muted">' + wl.length + ' ' + esc(W.toCheckSub) + '</span><span class="ixpc-grow"></span>';
    if (wl.length) h += '<button type="button" class="ixpc-btn" data-a="dropRest"' + (T.busy.all ? ' disabled' : '') + '>' + W.dropRest + '</button><button type="button" class="ixpc-btn is-dark" data-a="keepAll"' + (T.busy.all ? ' disabled' : '') + '>' + (T.busy.all ? 'Keeping…' : W.keepAll + ' ' + wl.length) + '</button>';
    h += '</div>';
    if (wl.length) h += '<p class="ixpc-muted ixpc-allline">' + esc(allLine(T)) + '</p>';   // v1.0.8
    if (!wl.length) h += '<p class="ixpc-muted">' + W.none + '</p>';
    else { h += '<div class="ixpc-grid">'; plans(T).forEach(function (x) { h += card(T, x.f, x.pl); });   // v1.0.8
      h += '</div>'; }
    h += '</div>';
    // kept
    h += '<div class="ixpc-sec"><div class="ixpc-head"><b>' + W.kept + '</b> <span class="ixpc-muted">' + esc(W.keptSub) + '</span></div>';
    var logos = (T.o.logo ? tile(T, 'logo', 'logo', T.o.logo, W.logo, W.custFile) : '') + (T.o.logoLight ? tile(T, 'logo', 'logoLight', T.o.logoLight, 'Light logo', W.custFile) : '');
    h += grp(W.logo, logos || '<p class="ixpc-muted">' + W.noLogo + '</p>');
    var sl = T.peopleSlugs;
    var S = sources(T);   // v1.0.6
    h += grp(W.people, T.people.length ? T.people.map(function (p) { var f = p.fieldData || {}; return tile(T, 'person', p.id, p.headshotUrl || '', f[sl.name] || 'Person', (sl.job && f[sl.job]) || 'Person', S.person[p.id], !!offerFor(T, p.id)); }).join('') : '<p class="ixpc-muted">' + W.noPeople + '</p>');   // v1.0.8: an offer shows as "1 more headshot"
    var heads = headsOf(T);   // v1.0.9: a person's headshot is not also a Picture
    h += grp(W.pictures, T.media.filter(function (m) { var f = m.fieldData || {}; return !heads.ids[m.id] && !heads.urls[urlKey(f['image-url'] || (f.image && f.image.url))]; }).map(function (m) { var f = m.fieldData || {}; return tile(T, 'media', m.id, f['image-url'] || (f.image && f.image.url), tidy(f.name) || 'Picture', roleLabel(T, f['component-role']) || 'Picture', S.media[m.id]); }).join('') +
      '<button type="button" class="ixpc-tile ixpc-add" data-a="add"' + (T.busy.add ? ' disabled' : '') + '><b>' + (T.busy.add ? 'Saving…' : W.addPic) + '</b><small>' + W.addPicSub + '</small></button>');
    h += '</div>';
    if (T.open) h += editor(T);
    T.el.innerHTML = h + '</div>';
    Array.prototype.forEach.call(T.el.querySelectorAll('textarea[data-m]'), fit);   // v1.0.6: the message box shows all its words
  }
  function grp(k, body) { return '<div class="ixpc-grp"><b class="ixpc-k">' + esc(k) + '</b><div class="ixpc-strip">' + body + '</div></div>'; }
  function tile(T, kind, id, url, name, sub, src, more) {   // v1.0.6: src 'sent' | 'site' → where it came from · v1.0.8: more = a headshot waiting
    var on = T.open === kind + ':' + id, chk = kind === 'logo' || (kind === 'media' && sub === 'Logo');   // v1.0.7: logos on a checkerboard
    var tag = more ? '<span class="ixpc-src is-more">' + esc(W.more) + '</span>' : src === 'sent' ? '<span class="ixpc-src is-sent">' + esc(W.sent) + '</span>' : src === 'site' ? '<span class="ixpc-src">' + esc(W.fromSite) + '</span>' : '';
    return '<button type="button" class="ixpc-tile' + (on ? ' is-open' : '') + (more ? ' is-more' : '') + '" data-a="' + (kind === 'logo' ? 'none' : 'open') + '" data-k="' + kind + '" data-id="' + esc(id) + '">' +
      '<span class="ixpc-img sm' + (chk ? ' is-check' : '') + '">' + (url ? '<img src="' + esc(ucId(url) ? pic(url) : url) + '" alt="" loading="lazy">' : '') + '</span><b title="' + esc(name) + '">' + esc(name) + '</b><small title="' + esc(sub) + '">' + esc(sub) + '</small>' + (tag || '<span class="ixpc-src is-none"></span>') + '</button>';
  }
  function editor(T) {
    var p = T.open.split(':'), kind = p[0], id = p[1], row, f, sl = T.peopleSlugs, cur;
    if (kind === 'person') { row = T.people.filter(function (x) { return x.id === id; })[0]; f = row && row.fieldData || {}; cur = { name: f[sl.name] || '', job: (sl.job && f[sl.job]) || '', head: row ? headOf(T, row) : '' }; }   // v1.0.10: head
    else { row = T.media.filter(function (x) { return x.id === id; })[0]; f = row && row.fieldData || {}; cur = { name: tidy(f.name), role: roleLabel(T, f['component-role']) || 'Other' }; }
    if (!row) return '';
    var e = T.edits[T.open] || {}, v = function (k) { return e[k] != null ? e[k] : cur[k]; }, ch = function (k) { return e[k] != null && e[k] !== cur[k] ? ' is-changed' : ''; };
    var url = kind === 'person' ? (e.head && e.head !== cur.head ? mediaUrl(T, e.head) : row.headshotUrl) : (f['image-url'] || (f.image && f.image.url));   // v1.0.10: shows a chosen headshot
    var h = '<div class="ixpc-ed"><div class="ixpc-img lg' + (kind === 'media' && cur.role === 'Logo' ? ' is-check' : '') + '">' + (url ? '<img src="' + esc(ucId(url) ? pic(url) : url) + '" alt="">' : '') + '</div><div class="ixpc-edf">';
    var of = kind === 'person' ? offerFor(T, id) : null;   // v1.0.6: a sent headshot waiting for this person
    if (of) h += '<div class="ixpc-offer"><span class="ixpc-img lg"><img src="' + esc(pic(of.url)) + '" alt=""></span><div><b>' + esc(fill(W.offerH, { n: cur.name || 'this person' })) + '</b><div class="ixpc-muted">' + esc(of.src === 'site' ? W.offerSite : W.offerSent) + '</div>' +
      '<div class="ixpc-row" style="margin-top:8px"><button type="button" class="ixpc-btn is-dark" data-a="offerUse" data-id="' + esc(of.src + ':' + of.id) + '"' + (T.busy.offer ? ' disabled' : '') + '>' + W.useSent + '</button><button type="button" class="ixpc-btn" data-a="offerKeep" data-id="' + esc(of.src + ':' + of.id) + '"' + (T.busy.offer ? ' disabled' : '') + '>' + W.keepOld + '</button></div></div></div>';
    h += '<label><b>' + W.name + '</b><input class="ixpc-in' + ch('name') + '" data-e2="name" value="' + esc(v('name')) + '"></label>';
    if (kind === 'person') h += '<label><b>' + W.job + '</b><input class="ixpc-in' + ch('job') + '" data-e2="job" value="' + esc(v('job')) + '"></label>' + headRow(T, v('head'), cur.head);   // v1.0.10
    else h += '<label><b>' + W.kind + '</b><select class="ixpc-in' + ch('role') + '" data-e2="role">' + ROLE_CHOICES.map(function (r) { return '<option value="' + esc(r[0]) + '"' + (v('role') === r[0] ? ' selected' : '') + '>' + esc(r[1]) + '</option>'; }).join('') + '</select></label>';
    var dirty = Object.keys(e).some(function (k) { return e[k] !== cur[k]; }), busy = T.busy.ed;
    h += '<div class="ixpc-row"><button type="button" class="ixpc-btn is-dark" data-a="save"' + (dirty && !busy ? '' : ' disabled') + '>' + (busy === 'save' ? 'Saving…' : W.save) + '</button>' +
      '<a href="#" class="ixpc-cancel" data-a="cancel">' + W.cancel + '</a><span class="ixpc-grow"></span>' +
      '<button type="button" class="ixpc-btn" data-a="takeOff"' + (busy ? ' disabled' : '') + '>' + W.takeOff + '</button>' +
      '<button type="button" class="ixpc-btn is-del" data-a="del"' + (busy ? ' disabled' : '') + '>' + W.del + '</button></div></div></div>';
    return h;
  }
  // v1.0.10 · a person's headshot, chosen from the customer's pictures
  function mediaUrl(T, mid) { var m = T.media.filter(function (x) { return x.id === mid; })[0], f = m && m.fieldData || {}; return f['image-url'] || (f.image && f.image.url) || ''; }
  function headOf(T, p) {
    var fd = p.fieldData || {}, ids = {}; Object.keys(fd).forEach(function (k) { var v = fd[k]; if (typeof v === 'string' && /^[0-9a-f]{24}$/.test(v)) ids[v] = 1; });
    var m = T.media.filter(function (x) { return ids[x.id]; })[0] || (p.headshotUrl ? T.media.filter(function (x) { return urlKey(mediaUrl(T, x.id)) === urlKey(p.headshotUrl); })[0] : null);
    return m ? m.id : '';
  }
  function headRow(T, pick, now) {
    var list = T.media.filter(function (m) { return roleLabel(T, (m.fieldData || {})['component-role']) !== 'Logo'; });
    if (!list.length) return '';
    return '<div class="ixpc-heads"><b>' + W.headRow + '</b><div><div class="ixpc-muted">' + W.headHint + '</div><div class="ixpc-headlist">' + list.map(function (m) {
      var on = m.id === pick, cls = (m.id === now ? ' is-now' : '') + (on && m.id !== now ? ' is-changed' : '');
      return '<button type="button" class="ixpc-head' + cls + '" data-a="head" data-id="' + esc(m.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(tidy((m.fieldData || {}).name)) + '"><img src="' + esc(pic(mediaUrl(T, m.id))) + '" alt=""></button>';
    }).join('') + '</div></div></div>';
  }
  function tidy(n) { return String(n || '').replace(/^IMG_+/i, '').replace(/\.(png|jpe?g|webp)$/i, '').trim(); }   // v1.0.2: as Ad Maker shows names
  function when(iso) { try { return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } }
  function pageWord(u) { try { var p = new URL(u).pathname.replace(/\/$/, '').split('/').pop() || 'home'; return p.replace(/[-_]+/g, ' ').replace(/^\w/, function (c) { return c.toUpperCase(); }); } catch (e) { return ''; } }
  function onInput(T, e) {
    var t = e.target;
    if (t.hasAttribute('data-e')) { T.edits[t.getAttribute('data-e')] = t.value; t.classList.add('is-changed'); if (e.type === 'change') draw(T); return; }
    if (t.hasAttribute('data-m')) { if (T.mail) { T.mail[t.getAttribute('data-m')] = t.value; t.classList.toggle('is-changed', t.value !== T.mail['_' + t.getAttribute('data-m')]); if (t.tagName === 'TEXTAREA') fit(t); } return; }   // v1.0.6: the message box grows, never scrolls
    if (t.hasAttribute('data-e2')) { var o = T.edits[T.open] || (T.edits[T.open] = {}); o[t.getAttribute('data-e2')] = t.value; if (e.type === 'change' || t.tagName === 'SELECT') draw(T); }
  }
  function onClick(T, e) {
    var b = e.target.closest('[data-a]'); if (!b || !T.el.contains(b) || b.disabled) return;
    var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'); e.preventDefault();
    if (a === 'read') return readSite(T);
    if (a === 'brandUse') return useColours(T);                       // v1.0.4
    if (a === 'brandNo') { T.brand = null; draw(T); return; }          // v1.0.4
    if (a === 'kind') { T.pick[id] = b.getAttribute('data-k'); delete T.edits['f:' + id]; draw(T); return; }   // v1.0.8
    if (a === 'keep') return keep(T, find(T, id)).then(function () { draw(T); count(T); });
    if (a === 'drop') return mark(T, find(T, id), 'dropped').then(function () { draw(T); count(T); });
    if (a === 'keepAll') return keepAll(T).then(function () { draw(T); count(T); });   // v1.0.8
    if (a === 'dropRest') { var d = waiting(T); return d.reduce(function (p, f) { return p.then(function () { return mark(T, f, 'dropped'); }); }, Promise.resolve()).then(function () { draw(T); count(T); }); }
    if (a === 'open') { var k = b.getAttribute('data-k') + ':' + id; T.open = T.open === k ? '' : k; draw(T); return; }
    if (a === 'head') { var hd = T.edits[T.open] || (T.edits[T.open] = {}); hd.head = id; draw(T); return; }   // v1.0.10
    if (a === 'cancel') { delete T.edits[T.open]; T.open = ''; draw(T); return; }
    if (a === 'save') return saveEdit(T);
    if (a === 'takeOff' || a === 'del') return removeOpen(T, a);
    if (a === 'add') return addPic(T);
    if (a === 'picAsk') return picMake(T);                              // v1.0.6
    if (a === 'picCopy') return picCopy(T);
    if (a === 'picOff') return picOff(T);
    if (a === 'picMail') { picDraft(T); draw(T); return; }
    if (a === 'picMailNo') { T.mail = null; draw(T); return; }
    if (a === 'picSend') return picSend(T);
    if (a === 'offerUse' || a === 'offerKeep') return offerAnswer(T, id, a === 'offerUse');
  }
  function find(T, id) { return T.finds.filter(function (f) { return f.id === id; })[0]; }
  function readSite(T) { lookColours(T); return follow(T, startRead(T.cust), true); }   // v1.0.3: through the shared read; v1.0.4: colours too
  // v1.0.4 · brand colours from their website, beside the saved ones; saved only on Use these colours
  function hex(v) { var m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i); return m ? '#' + m[1].toUpperCase() : ''; }
  function lookColours(T) {
    var o = T.o, site = String(o.website || (T.read && T.read.site) || '').trim();
    if (!o.brandUrl || !site) { T.brand = null; return; }
    T.brand = { state: 'finding' }; draw(T);
    fetch(o.brandUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: /^https?:\/\//i.test(site) ? site : 'https://' + site, logoUrl: '', name: o.customerName || '' }) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'The colour reader answered HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'The colour reader did not answer.');
        var main = hex(j.main), accent = hex(j.accent), ev = String(j.evidence || '').replace(/\s+/g, ' ').trim().slice(0, 280);
        if (!(j.found && main)) { T.brand = { state: 'none', evidence: ev }; draw(T); return; }
        var same = main === hex(o.brandMain) && accent === hex(o.brandAccent);
        T.brand = { state: same ? 'same' : 'new', main: main, accent: accent, evidence: ev }; draw(T);
      })
      .catch(function (e) { T.brand = { state: 'error', err: (e && e.message) || 'Failed.' }; draw(T); });
  }
  function sw(v) { return '<i style="display:inline-block;width:20px;height:20px;border:1px solid rgba(0,0,0,.15);vertical-align:-5px;margin-right:4px;' + (v ? 'background:' + esc(v) + ' !important' : 'background:repeating-linear-gradient(45deg,#f1ede2 0 4px,#fff 4px 8px) !important') + '"></i>'; }
  function pair(a, b) { return sw(a) + '<span class="ixpc-muted">' + esc(a || 'none') + '</span>&nbsp;&nbsp;' + sw(b) + '<span class="ixpc-muted">' + esc(b || 'none') + '</span>'; }
  function brandRow(T) {
    var b = T.brand || { state: 'saved' };   // v1.0.5: always shown
    var sm = hex(T.o.brandMain), sa = hex(T.o.brandAccent);
    var h = '<div class="ixpc-site" style="margin-top:-6px"><div class="ixpc-site-t"><b>Brand colours</b> <div class="ixpc-site-s">';
    if (b.state === 'saved') h += (sm || sa) ? 'Saved · ' + pair(sm, sa) : 'None saved yet. Look at their website to find them.';
    else if (b.state === 'finding') h += 'Finding their brand colours…';
    else if (b.state === 'same') h += 'Unchanged · ' + pair(b.main, b.accent);
    else if (b.state === 'none') h += 'No clear brand colours on their website. The saved ones stay.';
    else if (b.state === 'error') h += 'Could not check: ' + esc(b.err);
    else if (b.state === 'used') h += 'Saved · ' + pair(b.main, b.accent);
    else h += 'On their website: ' + pair(b.main, b.accent) + ' &nbsp;·&nbsp; saved now: ' + pair(hex(T.o.brandMain), hex(T.o.brandAccent)) + (b.err ? ' · <span style="color:#C2271A">' + esc(b.err) + '</span>' : '');
    h += '</div></div>';
    if (b.state === 'new' || b.state === 'saving') h += '<div class="ixpc-row"><button type="button" class="ixpc-btn" data-a="brandNo"' + (b.state === 'saving' ? ' disabled' : '') + '>Cancel</button>' +
      '<button type="button" class="ixpc-btn is-dark" data-a="brandUse"' + (b.state === 'saving' ? ' disabled' : '') + '>' + (b.state === 'saving' ? 'Saving…' : 'Use these colours') + '</button></div>';
    return h + '</div>';
  }
  function useColours(T) {
    var b = T.brand; if (!b || b.state !== 'new' || typeof T.o.onUseColours !== 'function') return;
    b.state = 'saving'; b.err = ''; draw(T);
    Promise.resolve().then(function () { return T.o.onUseColours(b.main, b.accent, b.evidence || 'Found on their website.'); })
      .then(function () { T.o.brandMain = b.main; T.o.brandAccent = b.accent; b.state = 'used'; toast('Brand colours saved.'); draw(T); })
      .catch(function (e) { b.state = 'new'; b.err = 'Not saved: ' + ((e && e.message) || e); draw(T); });
  }
  function mark(T, f, st, ids) {
    if (!f) return Promise.resolve(); T.busy[f.id] = st === 'kept' ? 'keep' : 'drop'; draw(T);
    return sales('/finds/mark', Object.assign({ publisher: publisherId(), findId: f.id, status: st }, ids || {}))
      .then(function () { f.status = st; delete T.busy[f.id]; }).catch(function (e) { delete T.busy[f.id]; toast(e.message, 'err'); });
  }
  // ── v1.0.8 · To check: What it is (Headshot, Picture, Logo), one person one PEOPLE row, logos trimmed ──
  function guessKind(f) { return f.kind === 'person' ? 'headshot' : 'picture'; }
  function kindOf(T, f) { return T.pick[f.id] || guessKind(f); }
  function nameOf(T, f) {
    var e = T.edits['f:' + f.id]; if (e != null) return e;
    var k = kindOf(T, f);
    if (k === 'headshot') return (f.person && f.person.name) || '';
    if (k === 'logo') return (T.o.customerName || 'Their') + ' logo';
    return f.label || '';
  }
  function jobOf(T, f) { var e = T.edits['j:' + f.id]; return e != null ? e : ((f.person && f.person.job) || ''); }
  function personByName(T, n) { var k = key(n), sl = T.peopleSlugs; return T.people.filter(function (p) { return key((p.fieldData || {})[sl.name]) === k; })[0] || null; }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  // what Keep will do with f, given names already taken earlier in the same pass (Keep all)
  function planOf(T, f, taken) {
    var k = kindOf(T, f), n = String(nameOf(T, f)).trim();
    if (k === 'logo') return { k: 'logo', n: n };
    if (k === 'picture') return { k: 'picture', n: n };
    if (!n) return { k: 'needName', n: '' };
    var p = personByName(T, n);
    if (p) return p.headshotUrl ? { k: 'offer', n: n, person: p } : { k: 'attach', n: n, person: p };
    if (taken && taken[key(n)]) return { k: 'offer', n: n };
    return { k: 'new', n: n };
  }
  function planNote(pl) {
    if (pl.k === 'new') return { t: fill(W.pNew, { n: pl.n }), c: 'ok' };
    if (pl.k === 'offer') return { t: fill(W.pOffer, { n: pl.n }), c: 'warn' };
    if (pl.k === 'attach') return { t: fill(W.pAttach, { n: pl.n }), c: 'ok' };
    if (pl.k === 'needName') return { t: W.pNeed, c: 'need' };
    if (pl.k === 'logo') return { t: W.pLogo, c: 'ok' };
    return { t: W.pPic, c: 'ok' };
  }
  function plans(T) { var taken = {}; return waiting(T).map(function (f) { var pl = planOf(T, f, taken); if (pl.k === 'new') taken[key(pl.n)] = 1; return { f: f, pl: pl }; }); }
  function allLine(T) {
    var ps = plans(T), n = { people: 0, pics: 0, logos: 0, offers: 0 };
    ps.forEach(function (x) { var k = x.pl.k; if (k === 'new') n.people++; else if (k === 'logo') n.logos++; else { n.pics++; if (k === 'offer') n.offers++; } });
    var parts = []; if (n.people) parts.push(n.people + (n.people === 1 ? ' person' : ' people') + ' (each with a headshot)'); if (n.pics) parts.push(n.pics + (n.pics === 1 ? ' picture' : ' pictures')); if (n.logos) parts.push(n.logos + (n.logos === 1 ? ' logo' : ' logos'));
    return fill(W.allLine, { n: ps.length, what: parts.join(' and ') || 'nothing' }) + (n.offers || n.people ? ' ' + W.allOnce : '');
  }
  function card(T, f, pl) {
    var id = esc(f.id), busy = T.busy[f.id], k = kindOf(T, f), chosen = !!T.pick[f.id], nt = planNote(pl);
    var kinds = [['headshot', W.kHead], ['picture', W.kPic], ['logo', W.kLogo]].map(function (x) {
      var on = x[0] === k; return '<button type="button" class="ixpc-kind' + (on ? (chosen ? ' is-on' : ' is-guess') : '') + '" data-a="kind" data-id="' + id + '" data-k="' + x[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (busy ? ' disabled' : '') + '>' + x[1] + '</button>';
    }).join('');
    var n = nameOf(T, f), nEd = T.edits['f:' + f.id] != null, l1 = k === 'headshot' ? W.fName : k === 'logo' ? W.fLogo : W.fShows;
    var h = '<div class="ixpc-card ixpc-tc' + (busy ? ' is-busy' : '') + '"><div class="ixpc-img' + (k === 'logo' ? ' is-check' : '') + '"><img src="' + esc(pic(f.url)) + '" alt="" loading="lazy"></div>' +
      '<span class="ixpc-what">' + W.whatIs + '</span><div class="ixpc-kinds">' + kinds + '</div>' +
      '<label class="ixpc-f">' + l1 + '<input class="ixpc-in' + (nEd ? ' is-changed' : '') + '" data-e="f:' + id + '" maxlength="120" value="' + esc(n) + '"></label>';
    if (k === 'headshot') h += '<label class="ixpc-f">' + W.fJob + '<input class="ixpc-in' + (T.edits['j:' + f.id] != null ? ' is-changed' : '') + '" data-e="j:' + id + '" maxlength="120" value="' + esc(jobOf(T, f)) + '"></label>';
    else h += '<div class="ixpc-f ixpc-from">' + esc(fill(W.from, { p: pageWord(f.page) || 'their website' })) + '</div>';
    h += '<div class="ixpc-plan is-' + nt.c + '">' + esc(nt.t) + '</div>' +
      '<div class="ixpc-row"><button type="button" class="ixpc-btn is-keep" data-a="keep" data-id="' + id + '"' + (busy || pl.k === 'needName' ? ' disabled' : '') + '>' + (busy === 'keep' ? 'Keeping…' : W.keep) + '</button>' +
      '<button type="button" class="ixpc-btn" data-a="drop" data-id="' + id + '"' + (busy ? ' disabled' : '') + '>' + W.drop + '</button></div></div>';
    return h;
  }
  // keep one find as its plan says; taken (Keep all) maps a name made earlier in this pass to its new person id
  function keep(T, f, taken) {
    if (!f || f.status !== 'to-check') return Promise.resolve();
    var pl = planOf(T, f, taken), k = pl.k === 'needName' ? 'picture' : pl.k, name = String(pl.n || f.label || 'Picture').trim();
    if (pl.k === 'needName') name = f.label || 'Picture';
    T.busy[f.id] = 'keep'; draw(T);
    var url = host(f.url), role = k === 'logo' ? 'logo' : (k === 'new' || k === 'attach') ? 'headshot' : 'other';
    if (k === 'logo') url = trimUrl(url);
    var sl = T.peopleSlugs;
    return scenarioB(ucId(f.url), url, name, role, T.cust, T.o.customerName, 'image/jpeg').then(function (mediaId) {
      if (k === 'new') return sales('/people/create', { publisher: publisherId(), customerId: T.cust, name: name, job: String(jobOf(T, f)).trim(), mediaId: mediaId, source: 'Their website' }).then(function (j) {
        if (j.existed) return mark(T, f, 'kept', { mediaId: mediaId, offerPersonId: j.personId });   // made by someone else meanwhile: offered, never twice
        var row = { id: j.personId, fieldData: {}, headshotUrl: url }; row.fieldData[sl.name] = name; T.people.push(row);
        if (taken) taken[key(name)] = j.personId;
        return mark(T, f, 'kept', { mediaId: mediaId, personId: j.personId });
      });
      if (k === 'offer' || k === 'attach') {
        var pid = pl.person ? pl.person.id : (taken && taken[key(name)]);
        if (!pid) return mark(T, f, 'kept', { mediaId: mediaId });
        return mark(T, f, 'kept', { mediaId: mediaId, offerPersonId: pid }).then(function () {
          if (k === 'attach') return sales('/finds/offer', { publisher: publisherId(), findId: f.id, use: true }).then(function () { if (pl.person) pl.person.headshotUrl = url; });
        });
      }
      return mark(T, f, 'kept', { mediaId: mediaId });
    }).then(function () { delete T.busy[f.id]; delete T.pick[f.id]; delete T.edits['f:' + f.id]; delete T.edits['j:' + f.id]; if (!taken) return reloadAll(T); })
      .catch(function (e) { delete T.busy[f.id]; toast('Not kept: ' + e.message, 'err'); draw(T); });
  }
  function keepAll(T) {
    var taken = {}, list = waiting(T).slice();
    T.busy.all = true; draw(T);
    return list.reduce(function (p, f) { return p.then(function () { return keep(T, f, taken); }); }, Promise.resolve())
      .then(function () { delete T.busy.all; return reloadAll(T); });
  }
  function reloadAll(T) {   // the finds (offers live there) and the kept pieces
    return sales('/finds?publisher=' + encodeURIComponent(publisherId()) + '&customer=' + encodeURIComponent(T.cust)).then(function (j) { T.finds = j.finds || T.finds; }).catch(function () {}).then(function () { return reloadKept(T); });
  }
  function trimUrl(u) { u = String(u || ''); if (!ucId(u) || u.indexOf(TRIM) > -1) return u; return u.replace(/\/?$/, '/') + TRIM; }
  function reloadKept(T) {
    return Promise.all([assetList('media').catch(function () { return null; }), assetList('person').catch(function () { return null; })]).then(function (r) {
      if (r[1]) { T.people = (r[1].items || []).filter(function (it) { var v = (it.fieldData || {})[T.peopleSlugs.cust]; return Array.isArray(v) ? v.indexOf(T.cust) > -1 : v === T.cust; }); }
      if (r[0]) { T.roleMap = (r[0].options || {})['component-role'] || T.roleMap; T.media = (r[0].items || []).filter(function (it) { var f = it.fieldData || {}, u = f['image-url'] || (f.image && f.image.url); return !it.isArchived && u && refersTo(f, T.cust) && !AD_PIC_NAME.test(String(f.name || '')); }); }
      draw(T);
    });
  }
  function saveEdit(T) {
    var p = T.open.split(':'), e = T.edits[T.open] || {}, body = { publisher: publisherId(), kind: p[0], id: p[1] };
    if (e.name != null) body.name = e.name; if (e.job != null) body.job = e.job; if (e.role != null) body.role = e.role; if (e.head != null) body.head = e.head;   // v1.0.10
    T.busy.ed = 'save'; draw(T);
    return sales('/pieces/update', body).then(function () { delete T.busy.ed; delete T.edits[T.open]; T.open = ''; toast('Saved.'); return reloadKept(T); })
      .catch(function (er) { delete T.busy.ed; toast(er.message, 'err'); draw(T); });
  }
  function removeOpen(T, a) {
    var p = T.open.split(':'), kind = p[0], id = p[1], row = (kind === 'person' ? T.people : T.media).filter(function (x) { return x.id === id; })[0];
    var nm = row ? String((row.fieldData || {})[kind === 'person' ? T.peopleSlugs.name : 'name'] || 'this piece') : 'this piece';
    if (!window.confirm(fill(a === 'del' ? W.delAsk : W.takeAsk, { n: nm }))) return;
    T.busy.ed = a; draw(T);
    return sales(a === 'del' ? '/pieces/delete' : '/pieces/update', a === 'del' ? { publisher: publisherId(), kind: kind, id: id } : { publisher: publisherId(), kind: kind, id: id, takeOff: true })
      .then(function () { delete T.busy.ed; T.open = ''; toast(a === 'del' ? 'Deleted.' : 'Taken off this customer.'); return reloadKept(T); })
      .catch(function (er) { delete T.busy.ed; toast(er.message, 'err'); draw(T); });
  }
  function addPic(T) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.style.display = 'none';
    inp.addEventListener('change', function () { var fl = inp.files && inp.files[0]; inp.remove(); if (!fl) return;
      T.busy.add = true; draw(T);
      var nm = ((T.o.customerName || 'Customer') + ' - ' + (fl.name || 'picture')).replace(/[^A-Za-z0-9._ -]+/g, '-');
      upload(fl).then(function (u) { return scenarioB(u.uuid, u.url, nm, 'other', T.cust, T.o.customerName, fl.type || 'image/jpeg'); })
        .then(function () { delete T.busy.add; toast('The picture is one of the customer’s pieces now.'); return reloadKept(T); })
        .catch(function (e) { delete T.busy.add; toast('The picture was not saved: ' + e.message, 'err'); draw(T); }); });
    document.body.appendChild(inp); inp.click();
  }
  // ── v1.0.6 · Send us your pictures: the staff side ──
  function sources(T) {
    var o = { media: {}, person: {} };
    (T.finds || []).forEach(function (f) { if (f.status === 'kept') { if (f.mediaId) o.media[f.mediaId] = 'site'; if (f.personId) o.person[f.personId] = 'site'; } });
    ((T.pics && T.pics.kept) || []).forEach(function (k) { if (k.mediaId) o.media[k.mediaId] = 'sent'; if (k.personId && k.offerStatus !== 'used') o.person[k.personId] = 'sent'; });
    return o;
  }
  function offerFor(T, personId) {   // v1.0.8: a headshot waiting from a send or from the website
    var s = ((T.pics && T.pics.kept) || []).filter(function (k) { return k.offerPersonId === personId && k.offerStatus === 'open'; })[0];
    if (s) return { src: 'sent', id: s.id, url: 'https://ucarecdn.com/' + s.uuid + '/' };
    var w = (T.finds || []).filter(function (f) { return f.offerPersonId === personId && f.offerStatus === 'open'; })[0];
    return w ? { src: 'site', id: w.id, url: w.url } : null;
  }
  function day(iso) { try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); } catch (e) { return ''; } }
  function fit(t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px'; }
  function rowsFor(v) { return Math.max(4, String(v || '').split('\n').length + 1); }
  function picsBox(T) {
    var P = T.pics, c = T.o.customerName || 'this customer', h = '<div class="ixpc-pics"><div class="ixpc-pics-h"><b>' + W.own + '</b> <span class="ixpc-muted">\u00b7 ' + esc(fill(W.ownSub, { c: c })) + '</span></div>';
    if (!P) return h + '<p class="ixpc-muted">Reading\u2026</p></div>';
    (P.problems || []).forEach(function (p) { h += '<div class="ixpc-err">' + esc(p) + '</div>'; });
    var L = P.link, on = L && L.on, busy = T.busy.pic;
    if (!on) {
      if (L && L.offAt) h += '<p class="ixpc-muted">' + esc(fill(W.lastOff, { d: day(L.offAt) })) + '</p>';
      return h + '<div class="ixpc-row"><button type="button" class="ixpc-btn is-dark" data-a="picAsk"' + (busy || (P.problems || []).length ? ' disabled' : '') + '>' + esc(busy === 'make' ? W.making : fill(W.ask, { c: c })) + '</button></div></div>';
    }
    h += '<div class="ixpc-row"><span>' + esc(W.linkOut) + ' \u00b7 </span><button type="button" class="ixpc-linkb" data-a="picCopy">' + W.copy + '</button><span class="ixpc-grow"></span>' +
      '<button type="button" class="ixpc-btn is-del" data-a="picOff"' + (busy ? ' disabled' : '') + '>' + W.off + '</button></div>';
    var st = [L.openedAt ? fill(W.opened, { d: day(L.lastOpenedAt || L.openedAt) }) : W.notOpened];
    if (L.emailedAt) st.push(fill(W.emailed, { to: L.emailedTo, d: day(L.emailedAt) }));
    h += '<div class="ixpc-muted">' + esc(st.join(' \u00b7 ')) + '</div>';
    var s0 = (P.sends || [])[0];
    if (s0) h += '<div class="ixpc-lastsend">' + esc(fill(W.lastSend, { d: day(s0.at), who: s0.by || 'the customer', n: s0.files + (s0.files === 1 ? ' file' : ' files') }) + (s0.failed ? fill(W.failedPart, { f: s0.failed }) : '')) +
      (s0.note ? '<div class="ixpc-note">' + esc(W.noteFor + s0.note) + '</div>' : '') + '</div>';
    if (T.mail) {
      var M = T.mail, ch = function (k) { return M[k] !== M['_' + k] ? ' is-changed' : ''; };
      h += '<div class="ixpc-mail"><label><span>' + W.to + '</span><input class="ixpc-in' + ch('to') + '" data-m="to" type="email" value="' + esc(M.to) + '"></label>' +
        '<label><span>' + W.subject + '</span><input class="ixpc-in' + ch('subject') + '" data-m="subject" maxlength="200" value="' + esc(M.subject) + '"></label>' +
        '<label><span>' + W.message + '</span><textarea class="ixpc-in' + ch('message') + '" data-m="message" maxlength="4000" rows="' + rowsFor(M.message) + '">' + esc(M.message) + '</textarea></label>' +
        '<label><span></span><span class="ixpc-muted">+ the "' + esc(P.draft.button) + '" button and the link</span></label></div>' +
        '<div class="ixpc-row"><button type="button" class="ixpc-btn is-dark" data-a="picSend"' + (busy ? ' disabled' : '') + '>' + esc(busy === 'mail' ? W.sending : W.sendMail) + '</button>' +
        '<button type="button" class="ixpc-btn" data-a="picMailNo"' + (busy ? ' disabled' : '') + '>' + W.cancel + '</button>' +
        '<span class="ixpc-muted">' + esc(P.draft.replyTo ? fill(W.fromLine, { from: P.draft.fromName, reply: P.draft.replyTo }) : fill(W.noReply, { from: P.draft.fromName })) + '</span></div>';
    } else h += '<div class="ixpc-row"><button type="button" class="ixpc-btn' + (L.emailedAt ? '' : ' is-dark') + '" data-a="picMail"' + (busy ? ' disabled' : '') + '>' + (L.emailedAt ? W.emailAgain : W.email) + '</button></div>';
    return h + '</div>';
  }
  function picDraft(T) { var d = (T.pics && T.pics.draft) || {}; T.mail = { to: d.to || '', subject: d.subject || '', message: d.message || '', _to: d.to || '', _subject: d.subject || '', _message: d.message || '' }; }
  function picBody(T, extra) { return Object.assign({ publisher: publisherId(), customerId: T.cust }, extra || {}); }
  function picMake(T) {
    T.busy.pic = 'make'; draw(T);
    return sales('/pictures/link', picBody(T)).then(function (j) { delete T.busy.pic; T.pics = j; picDraft(T); draw(T); })
      .catch(function (e) { delete T.busy.pic; toast('The link was not made: ' + e.message, 'err'); draw(T); });
  }
  function picCopy(T) {
    var u = T.pics && T.pics.link && T.pics.link.url; if (!u) return;
    var ok = function () { toast(W.copied); }, no = function () { window.prompt('Copy the link:', u); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, no); else no();
  }
  function picOff(T) {
    if (!window.confirm(fill(W.offAsk, { c: T.o.customerName || 'this customer' }))) return;
    T.busy.pic = 'off'; draw(T);
    return sales('/pictures/link/off', picBody(T)).then(function (j) { delete T.busy.pic; T.pics = j; T.mail = null; toast(W.offDone); draw(T); })
      .catch(function (e) { delete T.busy.pic; toast(e.message, 'err'); draw(T); });
  }
  function picSend(T) {
    var M = T.mail; if (!M) return;
    T.busy.pic = 'mail'; draw(T);
    return sales('/pictures/link/email', picBody(T, { to: M.to, subject: M.subject, message: M.message })).then(function (j) { delete T.busy.pic; T.pics = j; T.mail = null; toast(fill(W.mailed, { to: j.sentTo || M.to })); draw(T); })
      .catch(function (e) { delete T.busy.pic; toast('Not sent: ' + e.message, 'err'); draw(T); });
  }
  function offerAnswer(T, ref, use) {   // v1.0.8: ref 'sent:<file id>' or 'site:<find id>'
    var src = String(ref).split(':')[0], fileId = String(ref).slice(src.length + 1);
    var p = T.open.split(':'), row = T.people.filter(function (x) { return x.id === p[1]; })[0], nm = row ? String((row.fieldData || {})[T.peopleSlugs.name] || '') : '';
    T.busy.offer = true; draw(T);
    return sales(src === 'site' ? '/finds/offer' : '/pictures/offer', src === 'site' ? { publisher: publisherId(), findId: fileId, use: !!use } : { publisher: publisherId(), fileId: fileId, use: !!use }).then(function () {
      delete T.busy.offer; toast(fill(use ? W.used : W.kept2, { n: nm || 'this person' }));
      return sales('/pictures/link?publisher=' + encodeURIComponent(publisherId()) + '&customer=' + encodeURIComponent(T.cust)).then(function (j) { T.pics = j; }).catch(function () {}).then(function () { return reloadAll(T); });
    }).catch(function (e) { delete T.busy.offer; toast(e.message, 'err'); draw(T); });
  }
  function tabCount(customerId) {
    var pub = publisherId(); if (!pub) return Promise.resolve(0);
    return sales('/finds?publisher=' + encodeURIComponent(pub) + '&customer=' + encodeURIComponent(customerId)).then(function (j) { return (j.finds || []).filter(function (f) { return f.status === 'to-check'; }).length; }).catch(function () { return 0; });
  }
  window.IxPieces = { VERSION: VERSION, tab: { mount: mountTab, count: tabCount }, readSite: startRead };   // v1.0.3 readSite
  console.log('[ix-pieces v' + VERSION + '] ready');
})();
