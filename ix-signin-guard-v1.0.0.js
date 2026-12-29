/* ix-signin-guard-v1.0.0.js */
/* ============================================================
   ix-signin-guard-v1.0.0.js
   INBXIFY · ix component series · SIGNED OUT GOES TO SIGN IN

   v1.0.0 (29 Dec 2026, File Intake chat) — NEW.
     Jeff, 29 Dec: on TA Studio, signed out, the page "just returns blank"; "just take me to the login page,
     wherever that is", on every staff page (TA Studio, IPP and Quill: "All of them").
     · On load it waits for Memberstack (the site-wide head script), then asks who is signed in.
     · Nobody signed in, or a member with no login cookie (an old session the Workers refuse as "login not valid"):
       the page goes to /portal-login?return=<this page>. ps-login v1.0.2 sends the person back to that page
       once they are signed in.
     · Memberstack never answers: the page is left alone and a bar at the top says sign-in could not be checked,
       with Sign in and Refresh. Nothing is hidden or blanked by this file.
     · Inside a frame it does nothing (a page shown inside another page is not sent away).
     It does not check staff or publisher access: each page and Worker still does that.

   LOADED BY the head lists of manifests/ta.json, ipp.json and quill.json, before any other script.

   API
     IxSigninGuard.version
     IxSigninGuard.check() -> Promise<'in' | 'out' | 'unknown'>   (runs once on load by itself)

   HARDCODING (provisional ids; the doc-maintenance chat numbers them)
     HC-P-SIG-1  LOGIN_PATH '/portal-login' (the same page ps-shell and ps-login use, HC-P-PP4-3)
     HC-P-SIG-2  WAIT_MS 10000: how long to wait for Memberstack (the same as ps-login)
     HC-P-SIG-3  the bar's words (W)
   ============================================================ */
(function () {
  'use strict';
  if (window.IxSigninGuard) return;
  var VERSION = '1.0.0', TAG = '[ix-signin-guard]';
  var LOGIN_PATH = '/portal-login';                                    // HC-P-SIG-1
  var WAIT_MS = 10000;                                                 // HC-P-SIG-2
  var W = {                                                            // HC-P-SIG-3
    unknown: 'Sign-in could not be checked, so this page may not load.',
    signIn: 'Sign in', refresh: 'Refresh'
  };

  function here() { return location.pathname + location.search + location.hash; }
  function loginUrl() { return LOGIN_PATH + '?return=' + encodeURIComponent(here()); }
  function goSignIn() { location.replace(loginUrl()); }

  function ms() {
    return new Promise(function (resolve, reject) {
      var t0 = Date.now();
      (function poll() {
        if (window.$memberstackDom) return resolve(window.$memberstackDom);
        if (Date.now() - t0 > WAIT_MS) return reject(new Error('no-memberstack'));
        setTimeout(poll, 100);
      })();
    });
  }

  function bar() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', bar); return; }
    if (document.getElementById('ix-signin-bar')) return;
    var b = document.createElement('div');
    b.id = 'ix-signin-bar';
    b.setAttribute('role', 'alert');
    b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100000;display:flex;align-items:center;gap:14px;' +
      'padding:10px 20px;background:#22252B;color:#FFFFFF;font:600 14px/1.3 Sen,system-ui,sans-serif';
    var t = document.createElement('span'); t.textContent = W.unknown; t.style.flex = '1';
    var a = document.createElement('a'); a.href = loginUrl(); a.textContent = W.signIn;
    a.style.cssText = 'color:#22252B;background:#C4A35A;padding:8px 16px;border-radius:6px;text-decoration:none';
    var r = document.createElement('button'); r.type = 'button'; r.textContent = W.refresh;
    r.style.cssText = 'color:#FFFFFF;background:transparent;border:1px solid #9A9EA6;padding:8px 16px;border-radius:6px;font:inherit;cursor:pointer';
    r.addEventListener('click', function () { location.reload(); });
    b.appendChild(t); b.appendChild(a); b.appendChild(r);
    document.body.appendChild(b);
  }

  var once = null;
  function check() {
    if (once) return once;
    once = ms().then(function (dom) {
      return Promise.resolve(dom.getCurrentMember()).then(function (res) {
        var member = res && res.data;
        if (!member) return 'out';
        if (typeof dom.getMemberCookie !== 'function') return 'in';
        return Promise.resolve(dom.getMemberCookie()).then(function (c) { return c ? 'in' : 'out'; });
      });
    }).then(function (state) {
      if (state === 'out') { console.info(TAG, 'signed out: going to', LOGIN_PATH); goSignIn(); }
      return state;
    }).catch(function (e) {
      console.warn(TAG, 'could not check sign-in:', (e && e.message) || e);
      bar();
      return 'unknown';
    });
    return once;
  }

  window.IxSigninGuard = { version: VERSION, check: check };
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  if (!framed) check();
})();
