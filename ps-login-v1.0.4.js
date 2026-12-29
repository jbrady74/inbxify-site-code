// ps-login-v1.0.4.js
// ============================================================
// INBXIFY · the /portal-login page · the one sign-in for everyone
//
// v1.0.4 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — WORDS ONLY.
//   Quill users, publishers and one day readers all sign in here, so no message says
//   "publisher portal" and the sample address is no longer a magazine's. Nothing else
//   changes. Goes with ps-login-embed-v1.0.1.html and ps-login-v1.0.3.css.
//
// v1.0.2 (29 Dec 2026, File Intake chat) — BACK TO THE PAGE YOU CAME FROM.
//   A staff page opened while signed out (TA Studio, IPP, Quill) now comes here as
//   /portal-login?return=<that page> (ix-signin-guard v1.0.0). Once signed in, by code or
//   because the person already was, they go back to that page. return is used only when it
//   is a path on this site (starts with one "/", not this page). Without it, nothing changes.
//   Same Embed, same CSS.
//
// v1.0.1 (2 Nov 2026, Publisher Portal S2) — ALREADY LOGGED IN, NO PORTAL.
//   Jeff opened the welcome email's link in a browser where he was already
//   logged in as himself (staff, no publisher). v1.0.0 jumped straight to
//   the code step and showed "no portal linked" there, which reads as a
//   broken page. Now, on load, a login with no portal stays on the email
//   step with a line naming the login and a "Log out" button; logging out
//   clears the line so another email can be used. After a code login the
//   no-portal message is unchanged. JS only: same Embed, same CSS.
//
// v1.0.0 (2 Nov 2026, Publisher Portal S2) — FIRST BUILD.
//   Passwordless login for publisher members, on our own form
//   (ps-login-embed-v1.0.0.html), styled by ps-login-v1.0.0.css.
//
//   WHY THE MEMBERSTACK DOM API AND NOT DATA ATTRIBUTES. The attribute
//   form (data-ms-form="passwordless-login") decides on its own when to
//   show step 2 and what errors say. Driving the same two Memberstack
//   calls from this file lets the page show the address the code went
//   to, say plainly why a code failed, offer "send a new code", and show
//   progress on every submit (standing rule). Same Memberstack feature,
//   same emails, same security.
//     1. $memberstackDom.sendMemberLoginPasswordlessEmail({ email })
//     2. $memberstackDom.loginMemberPasswordless({ passwordlessToken, email })
//
//   WHERE A MEMBER GOES AFTER LOGIN
//     a. The member's own Memberstack login redirect, if it is a
//        /publisher/ page (Add member in Quill sets it).
//     b. Else ix-members /whoami → the first publisher that lists them.
//     c. Else a plain message: logged in, but no portal is linked.
//   Someone already logged in who opens this page is sent on the same way.
//
//   The page must not be gated. Memberstack's own script must be on the
//   site (it is: site-wide head).
//
//   v1.0.3 (29 Dec 2026, File Intake · Photos and Split Stories Build 1)
//   Ruled by Jeff, 29 Dec: portal-login is the only sign-in page. A staff
//   login that arrives with no return page goes to Quill. It used to say
//   "no publisher portal is linked to this login". ix-members /whoami
//   already says who is staff (staff: true). A publisher's login still
//   goes to its portal, and ?return= still wins for everyone.
//
// HARDCODING (provisional ids, for the tracker)
//   HC-P-FIP-9  STAFF_HOME "/quill-admin", where a staff login lands.
//   HC-P-PP2-7  The ix-members URL, on the Embed as data-members-url.
//   HC-P-PP2-8  The page words, in the Embed and in MSG below.
//   HC-P-PP2-9  PORTAL_PREFIX "/publisher/" — same value as the
//               ix-members IX_CONFIG portalPath (HC-P-PP2-4).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.4';
  var STAFF_HOME = '/quill-admin';                                    // HC-P-FIP-9
  var PORTAL_PREFIX = '/publisher/';                                  // HC-P-PP2-9
  var MSG = {                                                          // HC-P-PP2-8
    emailBad: 'Enter a full email address, like you@example.com.',
    sendFail: 'We could not send a code to that address. Check it, or ask your inbxify contact.',
    codeBad: 'Enter the 6 digits from the email.',
    codeFail: 'That code did not work or has expired.',
    resent: 'A new code is on its way.',
    noPortal: 'You are logged in, but nothing is linked to this login yet. Ask your inbxify contact.',
    loggedAs: 'You are logged in as {email}, but nothing is linked to this login yet.', logOut: 'Log out',
    noMs: 'Login is not available right now. Refresh the page, and if it keeps happening, tell your inbxify contact.',
    sending: 'Sending your code…', checking: 'Checking…'
  };

  var root = document.getElementById('ps-login');
  if (!root) return;
  var $ = function (sel) { return root.querySelector(sel); };
  var stepEmail = $('[data-ps-step="email"]'), stepCode = $('[data-ps-step="code"]');
  var emailForm = $('#ps-login-email-form'), codeForm = $('#ps-login-code-form');
  var emailIn = $('#ps-login-email'), codeIn = $('#ps-login-code');
  var emailErr = $('#ps-login-email-err'), codeErr = $('#ps-login-code-err');
  var sentTo = $('#ps-login-sent-to'), note = $('#ps-login-note');
  var membersUrl = (root.getAttribute('data-members-url') || '').replace(/\/+$/, '');
  var backTo = (function () {                                         // v1.0.2
    var r = ''; try { r = new URLSearchParams(location.search).get('return') || ''; } catch (e) {}
    if (r.charAt(0) !== '/' || r.charAt(1) === '/' || r.charAt(1) === '\\') return '';
    if (r.split(/[?#]/)[0].replace(/\/+$/, '') === location.pathname.replace(/\/+$/, '')) return '';
    return r;
  })();
  var email = '';

  function ms() {                                                      // wait for Memberstack's script
    return new Promise(function (resolve, reject) {
      var t0 = Date.now();
      (function poll() {
        if (window.$memberstackDom) return resolve(window.$memberstackDom);
        if (Date.now() - t0 > 10000) return reject(new Error('no-memberstack'));
        setTimeout(poll, 100);
      })();
    });
  }
  function busy(form, on, label) {
    var b = form.querySelector('button[type="submit"]');
    if (!b) return;
    if (on) { b.dataset.label = b.textContent; b.textContent = label; b.setAttribute('aria-busy', 'true'); b.disabled = true; }
    else { b.textContent = b.dataset.label || b.textContent; b.removeAttribute('aria-busy'); b.disabled = false; }
  }
  function fail(input, out, text, linkResend) {
    input.setAttribute('aria-invalid', 'true');
    out.textContent = text;
    if (linkResend) {
      out.appendChild(document.createTextNode(' '));
      var a = document.createElement('button'); a.type = 'button'; a.className = 'ps-login-linkbtn'; a.textContent = 'Send a new code';
      a.style.color = 'inherit'; a.style.fontWeight = '600'; a.addEventListener('click', resend); out.appendChild(a);
    }
  }
  function clear(input, out) { input.removeAttribute('aria-invalid'); out.textContent = ''; }
  function show(step) {
    stepEmail.hidden = step !== 'email'; stepCode.hidden = step !== 'code';
    (step === 'email' ? emailIn : codeIn).focus();
  }

  async function portalPath(member) {
    var r = member && member.loginRedirect ? String(member.loginRedirect) : '';
    if (r.indexOf(PORTAL_PREFIX) === 0) return r;
    try {
      var dom = await ms(), token = dom.getMemberCookie ? await dom.getMemberCookie() : null;
      if (token && membersUrl) {
        var res = await fetch(membersUrl + '/whoami', { headers: { Authorization: 'Bearer ' + token } });
        var j = await res.json().catch(function () { return null; });
        if (j && j.ok && j.staff === true) return STAFF_HOME;             // v1.0.3
        if (j && j.ok && j.publishers && j.publishers.length) return j.publishers[0].portalPath;
      }
    } catch (e) {}
    return null;
  }
  async function onLoadLoggedIn(member) {                              // v1.0.1
    if (backTo) { location.replace(backTo); return; }                  // v1.0.2
    var p = await portalPath(member);
    if (p) { location.assign(p); return; }
    var mail = (member && member.auth && member.auth.email) || 'another account';
    var line = document.createElement('p'); line.className = 'ps-login-lede'; line.id = 'ps-login-as';
    line.textContent = MSG.loggedAs.replace('{email}', mail) + ' ';
    var out = document.createElement('button'); out.type = 'button'; out.className = 'ps-login-linkbtn'; out.textContent = MSG.logOut;
    out.addEventListener('click', async function () {
      try { var dom = await ms(); await dom.logout(); } catch (e) {}
      line.remove(); emailIn.value = ''; emailIn.focus();
    });
    line.appendChild(out);
    emailForm.parentNode.insertBefore(line, emailForm);
  }

  async function goOn(member) {
    if (backTo) { location.assign(backTo); return; }                   // v1.0.2
    var p = await portalPath(member);                                  // v1.0.3: one answer for both ways in
    if (p) { location.assign(p); return; }
    show('code'); fail(codeIn, codeErr, MSG.noPortal, false);
  }

  async function sendCode(isResend) {
    var dom = await ms();
    await dom.sendMemberLoginPasswordlessEmail({ email: email });
    if (isResend) note.textContent = MSG.resent;
  }
  async function resend() {
    note.textContent = ''; clear(codeIn, codeErr);
    try { await sendCode(true); } catch (e) { fail(codeIn, codeErr, MSG.sendFail, false); }
  }

  emailForm.addEventListener('submit', async function (ev) {
    ev.preventDefault(); clear(emailIn, emailErr);
    email = String(emailIn.value || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fail(emailIn, emailErr, MSG.emailBad, false); return; }
    busy(emailForm, true, MSG.sending);
    try { await sendCode(false); sentTo.textContent = email; codeIn.value = ''; note.textContent = ''; clear(codeIn, codeErr); show('code'); }
    catch (e) { fail(emailIn, emailErr, e && e.message === 'no-memberstack' ? MSG.noMs : MSG.sendFail, false); }
    finally { busy(emailForm, false); }
  });

  codeIn.addEventListener('input', function () { codeIn.value = codeIn.value.replace(/\D/g, '').slice(0, 6); if (codeIn.value.length === 6) clear(codeIn, codeErr); });

  codeForm.addEventListener('submit', async function (ev) {
    ev.preventDefault(); clear(codeIn, codeErr); note.textContent = '';
    var code = String(codeIn.value || '').replace(/\D/g, '');
    if (code.length !== 6) { fail(codeIn, codeErr, MSG.codeBad, false); return; }
    busy(codeForm, true, MSG.checking);
    try {
      var dom = await ms();
      var r = await dom.loginMemberPasswordless({ passwordlessToken: code, email: email });
      await goOn(r && r.data ? r.data.member : null);
    } catch (e) { fail(codeIn, codeErr, e && e.message === 'no-memberstack' ? MSG.noMs : MSG.codeFail, !(e && e.message === 'no-memberstack')); }
    finally { busy(codeForm, false); }
  });

  root.querySelector('[data-ps-resend]').addEventListener('click', resend);
  root.querySelector('[data-ps-back]').addEventListener('click', function () { clear(emailIn, emailErr); show('email'); });

  // already logged in? send them on.
  ms().then(function (dom) { return dom.getCurrentMember(); })
      .then(function (r) { if (r && r.data) onLoadLoggedIn(r.data); })
      .catch(function () {});
  root.setAttribute('data-ps-version', VERSION);
})();
