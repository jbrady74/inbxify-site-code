// ps-review-v1.0.17.js
// ============================================================
// INBXIFY · the advertiser review page (www.inbxify.com/review?t=<token>)
//
// v1.0.17 (3 Dec 2026, Ad Maker Build S9). CSS v1.0.17. NO GUESSING ON A PROOF SET. Rulings (Jeff, 3 Dec, both pages):
//   · Every proof needs its own clicked answer. Nothing is filled in for a proof nobody answered (replaces the 3 Dec
//     rule that an unanswered proof counts as "Not approved, but save"). The bar counts proofs ("1 of 2 decided");
//     Submit (Doug's page) and Send to Doug (the client's page) light up only when every proof has an answer and the
//     set has its one pick (Approve this one to run, or use with changes).
//   · Moving the pick clears, never moves: picking a second proof to run clears the first proof's choice; that card
//     goes grey with "Choose again" until a choice is clicked on it. No other choice changes by itself.
//   · The publisher's Submit plays the finish moment (ix-celebrate v1.0.0, now on the review page's list).
// v1.0.16 (3 Dec 2026, Ad Maker Build S8 · Test 5b). CSS v1.0.16 (same rules as v1.0.15).
//   Ruling (Jeff, 3 Dec): what the publisher's client reads must speak of the publisher (person and company), never inbxify
//   or an unnamed "us". Client page: "tell {first} what to change"; thank-you "Thank you, Sam." with "{person} at
//   {company} has your answers and will be in touch." The publisher's own page keeps its inbxify words.
//
// v1.0.15 (3 Dec 2026, Ad Maker Build S8). CSS v1.0.15.
//   · Ruling (Jeff, Test 4): the client page's bottom bar is not needed. Send to Doug moves into the name card under
//     the ads, with Cancel and one line saying what is left ("1 of 2 decided", "Add your name, then send"). The name
//     is the last thing filled in, so the button sits beside it. The publisher's page keeps its bar.
//
// v1.0.14 (3 Dec 2026, Ad Maker Build S8). CSS v1.0.14.
//   · The client's page takes the publisher page's layout: one column, the name box below the ads, and one bar fixed
//     at the bottom of the screen ("1 of 2 decided", Cancel, Send to Doug). Send lights up only when every ad has a
//     choice and the name is filled in. The side panel is gone.
//   · "Select one" sits under each picture, above its choices, and the choices are indented a little (CSS).
//   · Fix: typing a name no longer lit Send while a set was still without its pick (the name box used an older test).
//
// v1.0.13 (3 Dec 2026, Ad Maker Build S8, Test 3). CSS v1.0.13.
//   · A proof that is not the pick is no longer faded (CSS): it stays at full strength; its tag says what happens to it.
//   · The headings of the client note and the client card read in ink, not the site's orange (CSS).
//   · The publisher's instructions match the four choices: "Approve one to run, or one to use with changes first.
//     Any other you leave is saved."
//   · The client card says when the client answered: "Client link made December 2 · your client answered December 3."
//
// v1.0.12 (3 Dec 2026, Ad Maker Build S8). CSS stays v1.0.11. Needs ix-sales v1.3.29.
//   Ruled (Jeff, 3 Dec): every proof of a set offers four choices, on the client's page and on the publisher's page alike:
//     Approve this one to run · I want to use this one, but want changes first · Not approved, but save for potential
//     future use · Not approved, delete it.
//   · One pick a set (approve, or use with changes). Choosing a pick on another proof moves it there.
//   · Only the pick is required: a proof left unanswered is saved (it reads "Saved, not approved").
//   · The publisher's page drops "Approve for future use" on proof sets (ruled); a single ad keeps its three choices.
//   · The client's answers, keep and delete included, are filled in on the publisher's page; nothing is deleted until
//     the publisher submits.
//
// v1.0.11 (2 Dec 2026, Ad Maker Build S8, Jeff's run of the client link). CSS stays v1.0.11. THE CLIENT'S PAGE:
//   · A proof set asks one thing: approve the one you want to run. Each proof (Banner A, Banner B) carries
//     "Approve this one to run" and "Ask for changes on this one". One choice a set: choosing on another proof moves it,
//     and the others read "Not chosen". No separate "Pick this one" step.
//   The publisher's page is unchanged from v1.0.10.
//
// v1.0.10 (2 Dec 2026, Ad Maker Build S8, Jeff's phone review of the approval page). CSS v1.0.11. THE PUBLISHER'S PAGE:
//   · Header: "Ready for your OK" on its own line (serif); under it the business name, smaller and sans serif, and the ad
//     types under that (e.g. "Banner A and B"). The publisher's logo is smaller (CSS).
//   · The instructions say what must be done, and nothing obvious: "There are 2 banners here: Banner A and Banner B.
//     Choose one to run now, or ask for changes on one." No "Nothing changes until you click Submit", no "Goes to
//     inbxify when you click Submit".
//   · Proofs are named by shape: Banner A, Banner B (not Proof A).
//   · ONE Submit: the "Your decision" panel and every card's own Cancel and Submit are gone. A bar fixed along the bottom
//     of the screen (on a phone too) holds "1 of 2 decided", a Cancel link once anything is chosen, and Submit, which
//     lights up only when every ad (every set, by its one pick) has a choice. Deciding some now and the rest later is
//     no longer offered.
//   The client's page is unchanged.
//
// v1.0.9 (2 Dec 2026, Ad Maker Build S8): SEVERAL PROOFS OF ONE SHAPE, AND THE CLIENT'S HOP. CSS v1.0.10. Needs ix-sales v1.3.28.
//   Rulings (Jeff, 2 Dec, canvas "Ad Maker S8 · Several proofs per shape", text and voice):
//   · THE PUBLISHER'S PAGE. Two or more proofs of one shape are one set card: each proof side by side (Proof A, B …).
//     One decision a set: on one proof, Approve and make current, or Ask for changes on it (a note). With one made
//     current, any other proof can be ticked "Approve for future use"; the rest are kept by inbxify as not approved
//     (each card says so). A single ad keeps its three choices. "Approve and hold" reads "Approve for future use".
//   · Send to your client: inbxify never writes to the publisher's client. The card makes a client link
//     (ix-sales POST /review/<token>/ask) and opens his own email program with it, or copies it; he adds the address.
//     Once the client has answered, the page says so and the client's pick is filled in. The publisher keeps it or
//     changes it; nothing is final until he submits.
//   · THE CLIENT'S PAGE. A set shows its proofs side by side with "Pick this one"; the picked proof gets the usual
//     Looks good / Ask for changes. One answer a set. A link the publisher has decided on, or taken back, says it is
//     closed.
//   HARDCODING: HC-P-PP8-9 (the page's words) gains W.set, W.ap.set, W.ap.client, W.ap.ask.
//
// v1.0.8 (28 Nov 2026, Ad Maker Build S6): A TEXT AD SHOWS AS ITS FIND CARD. ix-sales v1.3.25 sends a text item's
//   words (text { title, body, meta }); the card shows the business, the title, the blurb and the meta line, as
//   readers see it in The Find. A text item with no words still shows its name, as before. CSS v1.0.8 styles it.
// v1.0.7 (28 Nov 2026, Ad Maker Build S6): THE TWO SUBMITS ARE ONE BUTTON IN TWO PLACES. Jeff, 28 Nov (Test 8): the card's
//   Submit and the panel's Submit behaved differently. Both now take their state from one place, apState(): on and
//   off together (off until every chosen card is ready, and while sending), both read "Sending…" while the decision
//   goes, and any error shows under both. Typing a send-back note updates both. Both still send every chosen card.
// v1.0.6 (28 Nov 2026, Ad Maker Build S6): the approval page's words match the rest of the platform, and the chosen
//   card can be submitted where it is. Rulings (Jeff, 28 Nov, on Test 7):
//   · "Approve it and run it" reads "Approve and make current"; "Approve it and hold it" reads "Approve and hold" (the
//     words Ad Maker and the Portal use). The decision panel's line for it reads the same.
//   · The button that sends the decision reads "Submit" (was "Send"), in the panel and on the card.
//   · The chosen card's line ("Goes to inbxify when you click Submit.") ends with Cancel and, to its right, Submit,
//     so the decision is sent from the card without going to the panel. Submit is off until the card is ready
//     (a send-back needs its note). Both Submits send every chosen card, as the panel's did.
//   HARDCODING: HC-P-PP8-9 (the page's words) changes as above. CSS v1.0.6 adds the card's button group.
// v1.0.5 (24 Nov 2026, Ad Maker Build S3): a stopped approval link (ix-sales v1.3.14 answers closed:true: the ad
//   was deleted or the link withdrawn) shows one centred card, "This link is closed", with no choices. It showed the
//   open page before. HARDCODING: HC-P-PP8-9 gains W.ap.closedH, .closed. CSS v1.0.5 is a version only.
// v1.0.4 (22 Nov 2026, Ad Maker Build S3): version only. CSS v1.0.4 centres every end message (Thank you, link
//   used, link expired, not found, could not load) on the page. They sat in the left column of the two-column page.
// v1.0.3 (18 Nov 2026, Ad Maker Build S3) — THE PUBLISHER'S APPROVAL, BY EMAIL LINK.
//   The same page now also opens an inbxify "Send for approval" link (ix-sales v1.3.9 answers kind:"approval").
//   Rulings (Jeff, 18 Nov): approval is by email for now, the link opens with no login, and offers Approve and make
//   current, Approve and hold, or Send back with a note; the same ix-sales path as a Portal decision.
//   · One card per ad: the picture, what is running now for that shape (when there is one), then the three choices
//     top to bottom. Send back opens a note box (required). A chosen card gets the gold border and its own Cancel.
//   · Choices stage until Send (the fixed panel on the right): the card says so. Send posts
//     /review/<token>/decide; each choice is written through Scenario G and 114 and logged.
//   · After Send: a short centred page that says what was done. A link that was already used says what was decided.
//   · An expired approval link offers an email to the inbxify person who sent it.
//   The advertiser page (kind "advertiser") is unchanged. CSS v1.0.3.
//   HARDCODING: HC-P-PP8-9 gains W.ap (the approval page's words).
// v1.0.2 (10 Nov 2026, Publisher Portal S8, live test step 9, Jeff's rethink) — ONE MESSAGE, ONE BOX.
//   Ask for changes → the mic (or Type instead) → the transcript opens in a large pop-up, editable, with photos
//   or files under it → Done. That text is the whole message to the publisher: no "what we heard" beside "what
//   to change", no step 3, no summary. The card folds to "Changes noted" with Edit and Cancel. The mic gives a
//   short tone on start and on stop (Jeff, from the test). Approve now says it goes with Send. Thanks page is
//   centred and short. Sends change = the text, like = '' (ix-sales /answer unchanged). CSS v1.0.2.
//   Pair with ix-sales v1.3.4 (transcribe answers the transcript only, no summary: the slow part is gone).
// v1.0.1 (10 Nov 2026, Publisher Portal S8, live test step 9) — TO MOCKUP v0.3 (accepted 10 Nov).
//   The page is two columns: the ads on the left, the send panel fixed on the right (each ad's state, name, Send).
//   Header is one line plus the link note, the publisher named once. "Ask for changes" opens three numbered steps
//   across the card: 1 Say it or type it → Here's what we heard (fixed, word for word); 2 Any changes you want to
//   make (editable, pre-filled with the summary); 3 Anything else, optional (what you like or don't, photos or files).
//   "Done with this <shape>" folds the card to one line with Edit and Cancel. Dropped: "Fix anything we got wrong",
//   the collapsed verbatim block, the four look-alike links. CSS v1.0.1.
// v1.0.0 (10 Nov 2026, Publisher Portal S8 · Ads Tab Build) — FIRST BUILD,
//   from advertiser review page mockup v0.2 (accepted 9 Nov).
//
// WHAT IT IS
//   The page a publisher's "Ask the advertiser" link opens. No login: the
//   token in the link is the key, and ix-sales answers only while the link
//   is live (14 days). The advertiser sees the publisher's logo, one card
//   per ad (the real picture), and answers each one: Looks good, or Ask
//   for changes. Changes are said out loud first (the microphone), typed
//   as a fallback, with photos or files attached. "Here is what we heard"
//   shows the transcript's two notes (You like / Change), both editable.
//   Every answered card gets the gold border and its own Cancel (the
//   standing editing rule); the send bar carries the name and Send. The
//   publisher's OK still decides everything: the answer is input.
//   Expired link: a plain page with a button that opens the advertiser's
//   own email program addressed to the publisher's Business Email.
//
// DATA (ix-sales v1.3.1, origin + token)
//   GET  /review/<token>              the publisher, title, customer, items
//   POST /review/<token>/transcribe   the recording → { said, like, change }
//   POST /review/<token>/file         multipart file → { url, name }
//   POST /review/<token>/answer       { name, items[] }
//   POST /review/<token>/decide       { items:[{adId, shape, action, note}] }   (v1.0.3, an approval link)
//
// THE PAGE (Webflow static page /review, no Memberstack)
//   <div id="ps-review" data-sales-url="https://ix-sales…workers.dev"
//        data-inbxify-logo="<inbxify wordmark url>"></div>
//   plus this file and ps-review-v1.0.5.css. Fonts: Newsreader, Sen,
//   Josefin Sans (the portal's).
//
// HARDCODING (provisional ids, for the tracker)
//   HC-P-PP8-9   W: every word on the page.
//   HC-P-PP8-10  recording: audio/webm (audio/mp4 on Safari), 4 minutes
//                at most (REC_MAX_MS); files 20 MB at most (ix-sales caps too).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.17', FILE = 'ps-review-v' + VERSION + '.js';
  var REC_MAX_MS = 4 * 60 * 1000;
  var BOX = null;                                                        // v1.0.2: which ad's message box is open                                        // HC-P-PP8-10
  var W = {                                                              // HC-P-PP8-9
    powered: 'Powered by',
    loading: 'Opening your ads\u2026',
    h1: 'Your ads for {title}',
    lede: '{person} would like your OK on {n}. Approve each one, or tell {first} what to change.',
    one: '1 ad', many: '{n} ads',
    ledeSmall: 'This link is only for you \u00b7 works until {until}.',
    where: { banner: 'In the newsletter email and on the website', sidebar: 'Beside the stories on the website', splash: 'On the page readers land on from the email', text: 'In the newsletter email' },
    approve: 'Looks good, approve it', change: 'Ask for changes',
    approved: 'You approved this {shape}. It goes to {first} when you click Send.', asking: 'You are asking for changes.',
    stApproved: 'Approved', stChanges: 'Changes',
    cancel: 'Cancel',
    tell: 'Tell {first} what to change', tellSub: 'Talk it through, the way you would on the phone. Say what you like too.',
    tap: 'Tap to start talking', listening: 'Listening, {t}. Tap to finish.', working: 'Writing down what you said\u2026',
    typeInstead: 'Type instead', talkInstead: 'Talk instead', addFiles: 'Add photos or files', again: 'Say it again',
    typeLabel: 'What to change, and what you like', done: 'Done with this {shape}',
    s1: 'Say it, or type it', s1sub: 'Talk it through the way you would on the phone. We write it down for you.', s1type: 'Tell {first} what to change, in your own words.',
    s1heard: 'Here\u2019s what we heard', s1heardSub: 'Word for word. Nothing to do here.',
    s2: 'Any changes you want to make', s2sub: 'This is what {first} will act on. Edit it if we got anything wrong.', s2wait: 'Fills in once we have heard you.',
    s3: 'Anything else', s3opt: 'optional', s3sub: 'What you like or don\u2019t like, and photos or files to go with it.', s3ph: 'What you like, or don\u2019t',
    typePh: 'For example: use the new photo and make the hours bigger',
    folded: 'Changes noted.', edit: 'Edit',
    boxH: 'Here\u2019s what we heard', boxHtyped: 'Tell {first} what to change', boxSub: 'Edit anything you like. This is the message {first} gets.', boxSubTyped: 'In your own words. This is the message {first} gets.',
    boxDone: 'Done',
    panelH: 'Your answers', notYet: 'Not answered yet', describing: 'Describing changes\u2026', namePh: 'So {first} knows who answered',
    hintWorking: 'Finish the change you are describing, then click Done on that ad.', hintStart: 'Approve an ad, or ask for changes, to get started.',
    heard: 'Here is what we heard', heardSub: 'Fix anything we got wrong. This is what {first} will see.',
    like: 'You like', changeL: 'Change', verbatim: 'What you said, word for word',
    noHear: 'We could not hear anything. Try again, or type instead.',
    noMic: 'Your browser cannot record here. Type instead.',
    micDenied: 'The microphone was not allowed. Type instead, or allow it in your browser settings.',
    fileAdded: 'Added. It goes to {first} with your answer.', fileFail: 'That file did not upload: {msg}', fileBig: 'That file is too big (20 MB at most).',
    remove: 'Remove {name}',
    barReady: '{parts}', barNone: 'Nothing ready to send', parts: { ok: '{n} approved', chg: '{n} with changes' },
    barWorking: 'Finish the change you are describing first.',
    barLeft: '{n} still without an answer. You can send now and {first} will see that.', barLeft1: '1 ad still without an answer. You can send now and {first} will see that.',
    yourName: 'Your name', pickOne: 'Select one',   // v1.0.14
    again: 'Choose again: the pick moved to {name}.',   // v1.0.17
    cli: { left: '{done} of {n} decided', ready: 'Every ad has a choice', name: 'Add your name, then send', none: 'Choose what to do with the ad' },   // v1.0.14: the bottom bar
    send: 'Send to {first}', sending: 'Sending\u2026',
    thanks: 'Thank you{name}.',   // v1.0.16
    thanksLine: { approve: '{shape}: approved', change: '{shape}: changes asked for', none: '{shape}: no answer' },
    thanksNote: '{person} at {company} has your answers and will be in touch. You can close this page.',   // v1.0.16
    alreadyH: 'You already answered', already: 'This link was answered by {who}. If something changed, ask {first} for a new link.',
    expiredH: 'This link has expired', expired: 'Links to review ads work for {days} days. Ask {person} at {company} for a new one.',
    emailBtn: 'Email {first} for a new link', emailUnder: 'Opens your email with a short note to {email}. Change it before you send if you like.',
    emailSubj: 'New link to review our ads for {title}', emailBody: 'Hi {first},\n\nThe link to review the {customer} ads has expired. Could you send me a new one?\n\nThanks',
    noEmail: '{company} has no contact email set up yet, so ask them the way you usually reach them.',
    badH: 'This link is not one we made', bad: 'Check the link in your email and try again, or ask the publisher who sent it for a new one.',
    failH: 'Something went wrong', fail: 'The page could not load your ads: {msg}',
    sendFail: 'Your answers did not send: {msg}',
    needName: 'Add your name to send.',
    // v1.0.9 · the client's page, a proof set
    set: { head: '{shape} · {n} to choose from', sub: 'Approve the one you want to run, or the one you want to use with changes. Any other you leave is saved.', proof: '{shape} {L}',
      ok: 'Approve this one to run', chg: 'I want to use this one, but want changes first', keep: 'Not approved, but save for potential future use', del: 'Not approved, delete it',
      notChosen: 'Saved, not approved', keepT: 'Saved, not approved', delT: 'Will be deleted', needPick: 'Approve one {shape} to run, or choose one to use with changes.',   // v1.0.10: Banner A pick: 'Pick this one', picked: 'Picked',
      ledeSet: '{person} would like your OK. Where there are several of one ad, approve the one you want to run, or ask for changes on one.', barPick: '{shape} {L} · ', notPicked: 'Pick a proof' },
    closedH: 'This link is closed', closed: '{person} has already decided on these ads, or closed the link. You do not need to do anything.',
    // v1.0.3 · the publisher's approval page (an inbxify "Send for approval" link)
    ap: {
      h1: 'Ready for your OK', loading: 'Opening the ad\u2026',   // v1.0.10: the business name and ad types sit under it
      lede: 'Choose what to do with {n}.', one: 'this ad', many: 'each of these {n} ads',
      ledeSet: 'There are {n} {shapes} here: {names}. Approve one to run, or one to use with changes first. Any other you leave is saved.',   // v1.0.10
      ledeOne: 'There is 1 ad here.', ledeMany: 'There are {n} ads here.',
      ledeSmall: 'This link works until {until}.',
      barLeft: '{done} of {n} decided', barReady: 'Every ad has a choice', barNone: 'Choose what to do with the ad',
      running: 'Running now', nothingRunning: 'No {shape} is running for {customer} now.',
      opts: {
        'approve-current': ['Approve and make current', 'It becomes the {shape} that runs for {customer}.', 'It replaces the {shape} running now.'],
        'approve-hold': ['Approve for future use', 'It is ready to run later. Nothing changes for readers now.', 'The {shape} running now keeps running.'],
        'send-back': ['Send it back with a note', 'Say what to change. inbxify fixes it and sends it again.', '']
      },
      noteLabel: 'What should change?', notePh: 'For example: use the new phone number and make the hours bigger',
      staged: 'Goes to inbxify when you click Submit.', cancel: 'Cancel',
      st: { 'approve-current': 'Approve and make current', 'approve-hold': 'Approve for future use', 'send-back': 'Send back', 'not-approved': 'Not approved', none: 'Not chosen yet', needNote: 'Needs a note' },
      panelH: 'Your decision', send: 'Submit', sending: 'Sending\u2026',
      hintStart: 'Choose what to do with the ad to get started.', hintNote: 'Add a note to the ad you are sending back.',
      left: 'You can send now and decide the rest later with the same link.',
      doneH: 'Thank you{name}.', doneNote: 'inbxify has your decision. You can close this page.',
      doneLine: { 'approve-current': '{shape}: approved, and it is the one that runs now', 'approve-hold': '{shape}: approved for future use', 'send-back': '{shape}: sent back with your note', 'not-approved': '{shape}: not approved, saved for future use', 'delete': '{shape}: not approved, deleted' },
      // v1.0.9 · a proof set
      set: { head: '{shape}', sub: '', proof: '{shape} {L}',   // v1.0.10: Banner A, Banner B
        cur: 'Approve this one to run', curSub: 'It runs now, in place of the {shape} running now.', curSubNone: 'It becomes the {shape} that runs for {customer}.',
        chg: 'I want to use this one, but want changes first', chgSub: 'Say what to change. inbxify fixes it and sends it again.',
        keep: 'Not approved, but save for potential future use', keepSub: 'Kept by inbxify. It never runs.',
        del: 'Not approved, delete it', delSub: 'Deleted when you submit. This cannot be undone.',
        tag: { cur: 'Runs now', chg: 'Changes asked', keep: 'Saved, not approved', del: 'Will be deleted', fut: 'For future use', not: 'Saved, not approved' },
        stPick: 'Proof {L}: {what}', stNone: 'Choose one proof', hintSet: 'Choose one {shape} proof to make current or to ask for changes on.' },
      // v1.0.9 · the publisher's client
      ask: { h: 'Want your client to pick first?', sub: 'Send these proofs to your client. inbxify never writes to them: the email goes from you. Their answer comes back to you, filled in here, and you confirm it.',
        btn: 'Send to your client', making: 'Making the link…', open: 'Open in my email', copy: 'Copy the link', copied: 'Link copied', under: 'Opens your email program with the link and a short note. Add your client’s address, then send it.',
        sent: 'Client link made {on}', waiting: ' · not answered yet.', answered: ' · your client answered {on}.', fail: 'The client link was not made: {msg}' },
      client: { h: '{who} answered on {on}', sub: 'Their choice is filled in below. Keep it or change it, then Submit. Nothing is final until you do.',
        approve: '{name}: approve this one to run.', change: '{name}: use it, with changes first.', keep: '{name}: not approved, save for future use.', delete: '{name}: not approved, delete it.', changes: 'Changes: ' },
      failLine: '{shape}: not saved. {msg}', sendFail: 'Your decision did not send: {msg}',
      cheerH: 'Decision sent', cheerSub: '{customer} · {n} ad{s} decided',   // v1.0.17: the finish moment
      closedH: 'This link is closed', closed: 'This ad is no longer waiting for your decision. You do not need to do anything.', closedMore: 'Questions? Write to {to}.',
      usedH: 'This link has been used', used: 'Here is what was decided{on}.', usedMore: 'If something changed, reply to the email this link came in.',
      expiredH: 'This link has expired', expired: 'Approval links work for {days} days. Ask inbxify for a new one.',
      emailBtn: 'Email inbxify for a new link', emailSubj: 'New approval link for {customer}', emailBody: 'Hi,\n\nThe approval link for the {customer} ad has expired. Could you send me a new one?\n\nThanks'
    }
  };
  var MIC = '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  var root, cfg, token, D = null, A = {}, who = '', page = 'open', rec = null, toastT = null, sendErr = '', sending = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function day(v) { if (!v) return ''; var d = new Date(v); return isNaN(d) ? String(v).slice(0, 10) : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }
  function first() { return (D && D.publisher && (D.publisher.person || '').split(' ')[0]) || (D && D.publisher && D.publisher.company) || 'the publisher'; }
  function toast(t) { clearTimeout(toastT); var w = root.querySelector('#ps-rv-toast'); if (!w) return; w.innerHTML = '<div class="ps-rv-toast" role="status">' + esc(t) + '</div>'; toastT = setTimeout(function () { w.innerHTML = ''; }, 2600); }

  // ── calls ───────────────────────────────────────────────────
  async function api(path, o) {
    o = o || {};
    var init = { method: o.method || 'GET', headers: {} };
    if (o.json !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(o.json); }
    else if (o.body !== undefined) { init.body = o.body; if (o.type) init.headers['Content-Type'] = o.type; }
    if (o.headers) Object.keys(o.headers).forEach(function (k) { init.headers[k] = o.headers[k]; });
    var res, j = null;
    try { res = await fetch(cfg.salesUrl + path, init); } catch (e) { return { status: 0, ok: false, json: { error: 'No answer from the server. Check your connection and try again.' } }; }
    try { j = await res.json(); } catch (e) { j = { error: 'The server sent an answer that could not be read (HTTP ' + res.status + ').' }; }
    return { status: res.status, ok: res.ok && !!(j && j.ok), json: j || {} };
  }

  // ── drawing ─────────────────────────────────────────────────
  function art(it) {
    var p = it.picture || '';
    if (/^https?:\/\//.test(p)) return '<img class="ps-rv-img s-' + esc(it.shape) + '" src="' + esc(p) + '" alt="' + esc(it.label + ': ' + it.name) + '">';
    var t = it.text;   // v1.0.8: a text ad as its Find card
    if (it.shape === 'text' && t && (t.title || t.body)) return '<div class="ps-rv-txa"><span class="biz">' + esc(D.customer || it.name) + '</span><b>' + esc(t.title || '') + '</b><p>' + esc(t.body || '') + '</p>' + (t.meta ? '<span class="meta">' + esc(t.meta) + '</span>' : '') + '</div>';
    return '<div class="ps-rv-textad"><b>' + esc(it.name) + '</b><div>' + esc(p) + '</div></div>';
  }
  function files(it, a) { return a.files.length ? '<div class="ps-rv-files">' + a.files.map(function (f, i) { return '<span class="ps-rv-chip"><span class="th"></span>' + esc(f.name) + '<button type="button" data-rmf="' + esc(it.key) + '|' + i + '" aria-label="' + esc(fill(W.remove, { name: f.name })) + '">\u00d7</button></span>'; }).join('') + '</div>' : ''; }
  function panel(it) {
    var a = A[it.key], f = first(), k = esc(it.key), low = it.label.toLowerCase();
    var errLine = a.err ? '<p class="ps-rv-err">' + esc(a.err) + '</p>' : '';
    if (a.folded) {
      var sum = (a.change || '').trim();
      return '<div class="ps-rv-panel"><div class="ps-rv-folded"><b>' + esc(W.folded) + '</b><span>' + esc(sum.length > 110 ? sum.slice(0, 110) + '\u2026' : sum) + (a.files.length ? ' \u00b7 ' + a.files.length + (a.files.length === 1 ? ' file' : ' files') : '') + '</span>' +
        '<button type="button" class="ps-rv-link" data-edit="' + k + '">' + esc(W.edit) + '</button><button type="button" class="ps-rv-cancel" data-undo="' + k + '">' + esc(W.cancel) + '</button></div></div>';
    }
    var lab = a.step === 'rec' ? fill(W.listening, { t: a.t || '0:00' }) : a.step === 'work' ? W.working : W.tap;
    return '<div class="ps-rv-panel ps-rv-micpanel"><h3>' + esc(fill(W.tell, { first: f })) + '</h3><p>' + esc(W.tellSub) + '</p>' +
      '<button type="button" class="ps-rv-mic' + (a.step === 'rec' ? ' on' : '') + '" data-mic="' + k + '" aria-label="' + (a.step === 'rec' ? 'Stop recording' : 'Start recording') + '"' + (a.step === 'work' ? ' disabled' : '') + '>' + MIC + '</button>' +
      '<p class="ps-rv-miclab" id="lab-' + k + '">' + esc(lab) + '</p>' + errLine +
      '<div class="ps-rv-links center"><button type="button" class="ps-rv-link" data-type="' + k + '">' + esc(W.typeInstead) + '</button><button type="button" class="ps-rv-cancel" data-undo="' + k + '">' + esc(W.cancel) + '</button></div></div>';
  }
  function box() {   // v1.0.2 · the one message box, a pop-up over the page
    if (!BOX) return '';
    var it = item(BOX), a = A[BOX], f = first(), k = esc(BOX), typed = !a.said;
    return '<div class="ps-rv-dim" data-boxdim="1"><div class="ps-rv-box" role="dialog" aria-modal="true" aria-labelledby="ps-rv-boxh">' +
      '<h3 id="ps-rv-boxh">' + esc(typed ? fill(W.boxHtyped, { first: f }) : W.boxH) + ' <span class="shape">\u00b7 ' + esc(it.label) + '</span></h3><p>' + esc(fill(typed ? W.boxSubTyped : W.boxSub, { first: f })) + '</p>' +
      '<textarea id="ps-rv-boxt" data-change="' + k + '"' + (typed ? ' placeholder="' + esc(W.typePh) + '"' : '') + '>' + esc(a.change || '') + '</textarea>' +
      '<div class="ps-rv-links"><button type="button" class="ps-rv-link" data-file="' + k + '">' + esc(W.addFiles) + '</button>' + (a.said ? '<button type="button" class="ps-rv-link" data-back="' + k + '">' + esc(W.again) + '</button>' : '<button type="button" class="ps-rv-link" data-back="' + k + '">' + esc(W.talkInstead) + '</button>') + '</div>' + files(it, a) +
      '<div class="ps-rv-pacts"><button type="button" class="ps-rv-cancel" data-undo="' + k + '">' + esc(W.cancel) + '</button><button type="button" class="ps-rv-btn" data-done="' + k + '"' + ((a.change || '').trim() ? '' : ' disabled') + '>' + esc(W.boxDone) + '</button></div></div></div>';
  }
  function answerUI(it) {   // v1.0.9: the answer part of a card, alone (a set's picked proof uses it)
    var a = A[it.key], k = esc(it.key), low = it.label.toLowerCase(), ans;
    if (!a) ans = '<p class="ps-rv-pickone">' + esc(W.pickOne) + '</p><div class="ps-rv-answer ps-rv-indent"><button type="button" class="ps-rv-btn" data-ok="' + k + '">' + esc(W.approve) + '</button><button type="button" class="ps-rv-btn ghost" data-chg="' + k + '">' + esc(W.change) + '</button></div>';
    else if (a.kind === 'ok') ans = '<div class="ps-rv-picked"><span><b>' + esc(fill(W.approved, { shape: low, first: first() })) + '</b></span><button type="button" class="ps-rv-cancel" data-undo="' + k + '">' + esc(W.cancel) + '</button></div>';
    else ans = panel(it);
    return ans;
  }
  function card(it) {
    var a = A[it.key], k = esc(it.key), ans = answerUI(it);
    var st = !a ? '' : a.kind === 'ok' ? '<span class="ps-rv-state s-ok">' + esc(W.stApproved) + '</span>' : '<span class="ps-rv-state s-chg">' + esc(W.stChanges) + '</span>';
    return '<section class="ps-rv-ad' + (a ? ' chg' : '') + '" aria-labelledby="h-' + k + '"><div class="ps-rv-adhead"><h2 id="h-' + k + '">' + esc(it.label) + '</h2><span class="where">' + esc(W.where[it.shape] || '') + '</span>' + st + '</div>' +
      '<div class="ps-rv-stage">' + art(it) + '</div>' + ans + '</section>';
  }
  function ready(a) { return a.kind === 'ok' || a.kind === 'keep' || a.kind === 'del' || !!a.folded; }   // v1.0.12: keep, delete
  // v1.0.9 · proof sets: items grouped as they are listed; a set is two or more of one shape
  var PICK = {};                                                         // the client's page: shape → the picked item's key
  var AGAIN = {};                                                        // v1.0.17: key → true when its choice was cleared by a moved pick
  function setPick(key) {   // v1.0.11: a proof of a set takes the set's one choice; the others are cleared
    var it = item(key); if (!it || (it.setSize || 1) < 2) return;
    D.items.forEach(function (o) { if (o.shape === it.shape && o.key !== key && A[o.key] && (A[o.key].kind === 'ok' || A[o.key].kind === 'chg')) { if (rec && rec.key === o.key) stopRec(); delete A[o.key]; AGAIN[o.key] = true; if (BOX === o.key) BOX = null; } });   // v1.0.17: cleared, not moved
    PICK[it.shape] = key;
  }
  function units(items) { var out = [], seen = {}; items.forEach(function (it) { if ((it.setSize || 1) > 1) { if (seen[it.shape]) { seen[it.shape].list.push(it); return; } seen[it.shape] = { set: true, shape: it.shape, list: [it] }; out.push(seen[it.shape]); } else out.push({ set: false, it: it }); }); return out; }
  function labelOf(it) { return it.proof && (it.setSize || 1) > 1 ? fill(W.ap.set.proof, { shape: it.label || '', L: it.proof }) : (it.label || ''); }   // v1.0.10: Banner A
  function setCard(u) {   // v1.0.12: four choices on each proof; one pick a set; unanswered counts as saved
    var Q = W.set, list = u.list, pk = PICK[u.shape], chosen = pk && A[pk] && (A[pk].kind === 'ok' || A[pk].kind === 'chg') ? pk : '';
    var pkIt = chosen ? item(chosen) : null, tiles = list.map(function (it) { var on = chosen === it.key, k = esc(it.key), a = A[it.key], kd = a ? a.kind : '', ag = !a && AGAIN[it.key];   // v1.0.17: no guessing
      var tag = on ? '<span class="ps-rv-state ' + (a.kind === 'ok' ? 's-ok' : 's-chg') + '">' + esc(a.kind === 'ok' ? W.stApproved : W.stChanges) + '</span>' : kd === 'del' ? '<span class="ps-rv-pftag t-del">' + esc(Q.delT) + '</span>' : kd === 'keep' ? '<span class="ps-rv-pftag">' + esc(Q.keepT) + '</span>' : '';
      var b2 = function (attr, label, onv) { return '<button type="button" class="ps-rv-btn' + (onv ? '' : ' ghost') + '" ' + attr + '="' + k + '"' + (onv ? ' aria-pressed="true"' : '') + '>' + esc(label) + '</button>'; };
      var body = on ? answerUI(it) : (ag ? '<p class="ps-rv-againl">' + esc(fill(W.again, { name: pkIt ? fill(Q.proof, { L: pkIt.proof, shape: pkIt.label }) : '' })) + '</p>' : '') + '<p class="ps-rv-pickone">' + esc(W.pickOne) + '</p><div class="ps-rv-answer ps-rv-four ps-rv-indent">' + b2('data-ok', Q.ok, false) + b2('data-chg', Q.chg, false) + b2('data-keep', Q.keep, kd === 'keep') + b2('data-del', Q.del, kd === 'del') + '</div>';
      return '<div class="ps-rv-pf' + (on ? ' on' : '') + (kd === 'keep' || kd === 'del' ? ' quiet' : '') + (ag ? ' again' : '') + '"><div class="ps-rv-pfh"><b>' + esc(fill(Q.proof, { L: it.proof, shape: it.label })) + '</b>' + tag + '</div>' +
        '<div class="ps-rv-stage">' + art(it) + '</div>' + body + '</div>'; }).join('');
    return '<section class="ps-rv-ad ps-rv-setcard' + (chosen ? ' chg' : '') + '"><div class="ps-rv-adhead"><h2>' + esc(fill(Q.head, { shape: list[0].label, n: list.length })) + '</h2><span class="where">' + esc(W.where[u.shape] || '') + '</span></div>' +
      '<p class="ps-rv-quiet ps-rv-setsub">' + esc(Q.sub) + '</p><div class="ps-rv-pfs s-' + esc(u.shape) + '">' + tiles + '</div></section>';
  }
  function header() {
    var p = (D && D.publisher) || {};
    return '<header class="ps-rv-head"><div class="ps-rv-brand"><div class="ps-rv-plate">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.company || '') + '">' : '<span class="ps-rv-coname">' + esc(p.company || '') + '</span>') + '</div><div class="ps-rv-hair"></div>' +
      '<div class="ps-rv-powered">' + esc(W.powered) + (cfg.inbxifyLogo ? ' <img src="' + esc(cfg.inbxifyLogo) + '" alt="inbxify">' : ' inbxify') + '</div></div></header>';
  }
  function endCard(h, body, cls) { return '<div class="ps-rv-end' + (cls ? ' ' + cls : '') + '"><h2>' + esc(h) + '</h2>' + body + '</div>'; }
  function render() {
    var h = header() + '<main class="ps-rv-main" id="ps-rv-main">', f = first(), p = (D && D.publisher) || {};
    if (page === 'ap-open' || page === 'ap-done' || page === 'ap-used' || page === 'ap-expired' || page === 'ap-closed') h += apMain();   // v1.0.3
    else if (page === 'loading') h += '<p class="ps-rv-loading">' + esc(W.loading) + '</p>';
    else if (page === 'bad') h += endCard(W.badH, '<p>' + esc(W.bad) + '</p>', 'gone');
    else if (page === 'closed') h += endCard(W.closedH, '<p>' + esc(fill(W.closed, { person: p.person || p.company || 'The publisher' })) + '</p>', 'gone');   // v1.0.9
    else if (page === 'fail') h += endCard(W.failH, '<p>' + esc(fill(W.fail, { msg: sendErr })) + '</p>', 'gone');
    else if (page === 'expired') {
      var mail = p.email ? 'mailto:' + encodeURIComponent(p.email) + '?subject=' + encodeURIComponent(fill(W.emailSubj, { title: D.title || p.company })) + '&body=' + encodeURIComponent(fill(W.emailBody, { first: f, customer: D.customer || 'our' })) : '';
      h += endCard(W.expiredH, '<p>' + esc(fill(W.expired, { days: D.linkDays || 14, person: p.person || p.company, company: p.company })) + '</p>' +
        (mail ? '<p style="margin-top:16px"><a class="ps-rv-btn" href="' + mail + '">' + esc(fill(W.emailBtn, { first: f })) + '</a></p><p class="ps-rv-quiet">' + esc(fill(W.emailUnder, { email: p.email })) + '</p>' : '<p class="ps-rv-quiet">' + esc(fill(W.noEmail, { company: p.company })) + '</p>'), 'gone');
    } else if (page === 'already') h += endCard(W.alreadyH, '<p>' + esc(fill(W.already, { who: D.answeredBy || 'someone', first: f })) + '</p>');
    else if (page === 'done') {
      h += endCard(fill(W.thanks, { name: who ? ', ' + who.split(' ')[0] : '', first: f }), '<p>' + esc(fill(W.thanksNote, { first: f, person: p.person || f, company: p.company || '' }).replace(' at  has', ' has')) + '</p>', 'thanks');
    } else {
      var U = units(D.items), anySet = U.some(function (u) { return u.set; });   // v1.0.9
      h += '<div class="ps-rv-col ps-rv-clicol"><h1>' + esc(fill(W.h1, { title: D.title || p.company })) + '</h1><p class="ps-rv-lede">' + esc(fill(anySet ? W.set.ledeSet : W.lede, { person: p.person || p.company, company: p.company, n: D.items.length === 1 ? W.one : fill(W.many, { n: D.items.length }), first: f })) +
        ' <small>' + esc(fill(W.ledeSmall, { until: day(D.until) })) + '</small></p>' + U.map(function (u) { return u.set ? setCard(u) : card(u.it); }).join('') + nameCard() + '</div>';   // v1.0.15: no bar; Send is in the name card
    }
    h += '</main>' + box() + '<div id="ps-rv-toast"></div>';
    var y = window.scrollY; root.innerHTML = h; window.scrollTo(0, y);
    if (BOX) { var ta = root.querySelector('#ps-rv-boxt'); if (ta && document.activeElement !== ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } }
  }
  function cliState() {   // v1.0.14: every ad needs an answer; a set needs its one pick
    var U = units(D.items), keys = Object.keys(A), working = keys.filter(function (k) { return !ready(A[k]); }).length;
    var isPick = function (k) { return A[k] && (A[k].kind === 'ok' || A[k].kind === 'chg'); };
    var noPick = U.filter(function (u) { return u.set && !(PICK[u.shape] && isPick(PICK[u.shape])) && u.list.some(function (x) { return A[x.key]; }); });
    var done = D.items.filter(function (it) { return !!(A[it.key] && ready(A[it.key])); }).length;   // v1.0.17: every proof answered, counted one by one
    var picks = U.every(function (u) { return !u.set || !!(PICK[u.shape] && isPick(PICK[u.shape])); });
    var all = D.items.length > 0 && done === D.items.length && picks && !working;
    noPick = done === D.items.length ? U.filter(function (u) { return u.set && !(PICK[u.shape] && isPick(PICK[u.shape])); }) : [];
    return { units: D.items.length, done: done, working: working, noPick: noPick, all: all, any: keys.length > 0, can: all && !!who.trim() && !sending };
  }
  function nameCard() {   // v1.0.14: the name box sits under the ads
    return '<div class="ps-rv-namecard"><label for="ps-rv-who">' + esc(W.yourName) + '</label><input type="text" id="ps-rv-who" autocomplete="name" value="' + esc(who) + '" class="' + (who ? 'chg' : '') + '" placeholder="' + esc(fill(W.namePh, { first: first() })) + '">' + renderBar() + '</div>';   // v1.0.15: Send sits in this card
  }
  function renderBar() {   // v1.0.14: one bar fixed along the bottom, as on the publisher's page
    var S0 = cliState(), C = W.cli, f = first();
    var what = S0.all ? (who.trim() ? C.ready : C.name) : S0.units === 1 && !S0.done ? C.none : fill(C.left, { done: S0.done, n: S0.units });
    var hint = S0.working ? W.hintWorking : S0.noPick.length ? fill(W.set.needPick, { shape: S0.noPick[0].list[0].label.toLowerCase() }) : '';
    return '<div id="ps-rv-bar" class="ps-rv-clisend" role="region" aria-label="' + esc(W.panelH) + '"><div class="ps-rv-clisendin"><div class="what"><b>' + esc(what) + '</b>' + (hint ? '<div class="hint">' + esc(hint) + '</div>' : '') + (sendErr ? '<div class="ps-rv-err">' + esc(sendErr) + '</div>' : '') + '</div>' +
      '<div class="acts">' + (S0.any ? '<button type="button" class="ps-rv-cancel" id="ps-rv-cancelall">' + esc(W.cancel) + '</button>' : '') + '<button type="button" class="ps-rv-btn" id="ps-rv-send"' + (S0.can ? '' : ' disabled') + '>' + esc(sending ? W.sending : fill(W.send, { first: f })) + '</button></div></div></div>';
  }
  function repaintBar() { var b = root.querySelector('#ps-rv-bar'); if (b) b.outerHTML = renderBar(); }
  function item(key) { return D.items.find(function (it) { return it.key === key; }); }

  // ── v1.0.3 · the publisher's approval page ──────────────────
  var AP = {}, apSending = false, apResult = null;                       // key → { act, note }
  var ASK = null;                                                        // v1.0.9: the client link { busy, link, subject, message, err, copied }
  // v1.0.9 · a proof set on the publisher's page
  function sibsOf(it) { return D.items.filter(function (o) { return o.shape === it.shape && (o.setSize || 1) > 1 && !o.decision; }); }
  function pickOf(list) { return list.filter(function (o) { var a = AP[o.key]; return a && (a.act === 'approve-current' || a.act === 'send-back'); })[0] || null; }
  function apPrefill() {   // the client's answer, filled in once; the publisher keeps it or changes it
    D.items.forEach(function (it) { if (it.decision || !it.client || AP[it.key]) return;
      var map = { approve: 'approve-current', change: 'send-back', keep: 'not-approved', delete: 'delete' }, act = map[it.client.answer];   // v1.0.12
      if (!act || ((it.setSize || 1) > 1 && (act === 'approve-current' || act === 'send-back') && pickOf(sibsOf(it)))) return;
      AP[it.key] = { act: act, note: act === 'send-back' ? it.client.change || '' : '' }; });
  }
  function apClientBanner() {
    var got = D.items.filter(function (it) { return it.client; }); if (!got.length) return '';
    var C = W.ap.client, c0 = got[0].client, rows = got.map(function (it) { var c = it.client;   // v1.0.12: every answer
      return '<li>' + esc(fill(C[c.answer] || C.approve, { name: labelOf(it) })) + (c.answer === 'change' && (c.change || '').trim() ? '<br><span class="ps-rv-quiet">' + esc(C.changes + c.change.trim()) + '</span>' : '') + '</li>'; }).join('');
    return '<div class="ps-rv-client" role="status"><h3>' + esc(fill(C.h, { who: c0.by || 'Your client', on: day(c0.at) })) + '</h3><p>' + esc(C.sub) + '</p><ul>' + rows + '</ul></div>';
  }
  function apAskCard() {
    if (!D.items.some(function (it) { return !it.decision; })) return '';
    var Q = W.ap.ask, a = D.asked, k = ASK || {}, body;
    if (k.link) { var mail = 'mailto:?subject=' + encodeURIComponent(k.subject || '') + '&body=' + encodeURIComponent(k.message || '');
      body = '<div class="ps-rv-askacts"><a class="ps-rv-btn" href="' + mail + '">' + esc(Q.open) + '</a><button type="button" class="ps-rv-btn ghost" data-apcopy="1">' + esc(k.copied ? Q.copied : Q.copy) + '</button></div><p class="ps-rv-quiet">' + esc(Q.under) + '</p>'; }
    else body = '<div class="ps-rv-askacts"><button type="button" class="ps-rv-btn ghost" data-apask="1"' + (k.busy ? ' disabled' : '') + '>' + esc(k.busy ? Q.making : Q.btn) + '</button></div>';
    var stat = a ? '<p class="ps-rv-quiet">' + esc(fill(Q.sent, { on: day(a.sentAt) })) + esc(a.answeredAt ? fill(Q.answered, { on: day(a.answeredAt) }) : Q.waiting) + '</p>' : '';
    return '<div class="ps-rv-ask"><h3>' + esc(Q.h) + '</h3><p>' + esc(Q.sub) + '</p>' + body + stat + (k.err ? '<p class="ps-rv-err">' + esc(fill(Q.fail, { msg: k.err })) + '</p>' : '') + '</div>';
  }
  async function apAsk() {
    if (ASK && ASK.busy) return; ASK = { busy: true }; render();
    var r = await api('/review/' + token + '/ask', { method: 'POST', json: {} });
    if (!r.ok) { ASK = { err: (r.json && r.json.error) || ('HTTP ' + r.status) }; render(); return; }
    ASK = { link: r.json.link, subject: r.json.subject, message: r.json.message }; D.asked = D.asked || { sentAt: new Date().toISOString(), answeredAt: null }; render();
  }
  function apSetCard(u) {
    var P = W.ap, Q = P.set, list = u.list, low = list[0].label.toLowerCase(), done = list.every(function (it) { return it.decision; });
    var open = list.filter(function (it) { return !it.decision; }), pick = pickOf(open);
    var it0 = list[0], cur = it0.current && /^https?:\/\//.test(it0.current.picture || '') ? '<div class="ps-rv-now"><span>' + esc(P.running) + '</span><img class="s-' + esc(it0.shape) + '" src="' + esc(it0.current.picture) + '" alt="' + esc(P.running + ': ' + (it0.current.name || '')) + '"></div>'
      : it0.current ? '<p class="ps-rv-quiet ps-rv-nonow">' + esc(P.running + ': ' + (it0.current.name || low)) + '</p>' : '<p class="ps-rv-quiet ps-rv-nonow">' + esc(fill(P.nothingRunning, { shape: low, customer: D.customer || '' })) + '</p>';
    var cards = list.map(function (it) {
      var a = AP[it.key] || {}, k = esc(it.key), isPick = pick === it;   // v1.0.12: four choices on each proof
      var eff = a.act || '', ag = !a.act && AGAIN[it.key];   // v1.0.17: no guessing; a cleared choice asks again
      var tk = it.decision ? ({ 'approve-current': 'cur', 'send-back': 'chg', 'approve-hold': 'fut', 'not-approved': 'keep', 'delete': 'del' })[it.decision] : ({ 'approve-current': 'cur', 'send-back': 'chg', 'not-approved': 'keep', 'delete': 'del' })[eff] || '';
      var tag = tk ? '<span class="ps-rv-pftag t-' + tk + '">' + esc(Q.tag[tk]) + '</span>' : '';
      var opts = '';
      if (!it.decision) {
        var one = function (v, b, sm) { var on = eff === v; return '<button type="button" class="ps-rv-opt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-apset="' + k + '" data-v="' + v + '"><i aria-hidden="true"></i><span><b>' + esc(b) + '</b><small>' + esc(sm) + '</small></span></button>'; };
        opts = '<div class="ps-rv-opts" role="radiogroup">' + one('approve-current', Q.cur, fill(it0.current ? Q.curSub : Q.curSubNone, { shape: low, customer: D.customer || '' })) + one('send-back', Q.chg, Q.chgSub) +
          (eff === 'send-back' ? '<div class="ps-rv-note"><label class="ps-rv-f" for="n-' + k + '">' + esc(P.noteLabel) + '</label><textarea id="n-' + k + '" data-apnote="' + k + '" placeholder="' + esc(P.notePh) + '" class="' + ((a.note || '').trim() ? 'chg' : '') + '">' + esc(a.note || '') + '</textarea></div>' : '') +
          one('not-approved', Q.keep, Q.keepSub) + one('delete', Q.del, Q.delSub) + '</div>';
        if (ag) opts = '<p class="ps-rv-againl">' + esc(fill(W.again, { name: pick ? fill(Q.proof, { L: pick.proof, shape: pick.label }) : '' })) + '</p>' + opts;
      }
      return '<div class="ps-rv-pf' + (tk === 'cur' || tk === 'chg' ? ' on' : '') + (tk === 'keep' || tk === 'del' ? ' quiet' : '') + (ag ? ' again' : '') + '"><div class="ps-rv-pfh"><b>' + esc(fill(Q.proof, { L: it.proof, shape: it.label })) + '</b>' + tag + '</div><div class="ps-rv-stage">' + art(it) + '</div>' + opts + '</div>';
    }).join('');
    var staged = '';   // v1.0.10: one Submit, in the bar at the bottom
    return '<section class="ps-rv-ad ps-rv-setcard' + (pick ? ' chg' : '') + '"><div class="ps-rv-adhead"><h2>' + esc(fill(Q.head, { shape: it0.label, n: list.length })) + '</h2><span class="where">' + esc(W.where[u.shape] || '') + '</span></div>' +
      cur + '<div class="ps-rv-pfs s-' + esc(u.shape) + '">' + cards + '</div>' + staged + '</section>';
  }
  function apFirst() { return ((D && D.publisher && D.publisher.person) || '').split(' ')[0]; }
  function apReady(a) { return !!a && !!a.act && (a.act !== 'send-back' || !!(a.note || '').trim()); }
  function apCard(it) {
    var a = AP[it.key], k = esc(it.key), low = it.label.toLowerCase(), P = W.ap, done = !!it.decision;
    var st = done ? '<span class="ps-rv-state s-ok">' + esc(P.st[it.decision] || '') + '</span>' : a && a.act ? '<span class="ps-rv-state ' + (apReady(a) ? 's-ok' : 's-chg') + '">' + esc(apReady(a) ? P.st[a.act] : P.st.needNote) + '</span>' : '';
    var cur = it.current && /^https?:\/\//.test(it.current.picture || '') ? '<div class="ps-rv-now"><span>' + esc(P.running) + '</span><img class="s-' + esc(it.shape) + '" src="' + esc(it.current.picture) + '" alt="' + esc(P.running + ': ' + (it.current.name || '')) + '"></div>'
      : it.current ? '<p class="ps-rv-quiet ps-rv-nonow">' + esc(P.running + ': ' + (it.current.name || low)) + '</p>'
      : '<p class="ps-rv-quiet ps-rv-nonow">' + esc(fill(P.nothingRunning, { shape: low, customer: D.customer || '' })) + '</p>';
    var body;
    if (done) body = '<p class="ps-rv-quiet">' + esc(fill(P.doneLine[it.decision] || '', { shape: it.label })) + (it.note ? ' · ' + esc(it.note) : '') + '</p>';
    else body = '<div class="ps-rv-opts" role="radiogroup" aria-labelledby="h-' + k + '">' + ['approve-current', 'approve-hold', 'send-back'].map(function (act) {
        var o = P.opts[act], on = a && a.act === act, sub = fill(it.current && o[2] ? o[2] : o[1], { shape: low, customer: D.customer || '' });
        return '<button type="button" class="ps-rv-opt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-apact="' + k + '" data-v="' + act + '"><i aria-hidden="true"></i><span><b>' + esc(o[0]) + '</b><small>' + esc(sub) + '</small></span></button>' +
          (on && act === 'send-back' ? '<div class="ps-rv-note"><label class="ps-rv-f" for="n-' + k + '">' + esc(P.noteLabel) + '</label><textarea id="n-' + k + '" data-apnote="' + k + '" placeholder="' + esc(P.notePh) + '" class="' + ((a.note || '').trim() ? 'chg' : '') + '">' + esc(a.note || '') + '</textarea></div>' : '');
      }).join('') + '</div>';   // v1.0.10: one Submit, in the bar at the bottom
    return '<section class="ps-rv-ad' + (a && a.act ? ' chg' : '') + '" aria-labelledby="h-' + k + '"><div class="ps-rv-adhead"><h2 id="h-' + k + '">' + esc(it.label) + '</h2><span class="where">' + esc(W.where[it.shape] || '') + '</span>' + st + '</div>' +
      '<div class="ps-rv-stage">' + art(it) + '</div>' + cur + body + '</section>';
  }
  function apBar() {   // v1.0.10: one bar fixed along the bottom; Submit lights up when every ad has a choice
    var P = W.ap, S0 = apState();
    var what = S0.can ? P.barReady : S0.units === 1 && !S0.done ? P.barNone : fill(P.barLeft, { done: S0.done, n: S0.units });
    var hint = S0.noPick.length ? fill(W.set.needPick, { shape: S0.noPick[0].list[0].label.toLowerCase() }) : '';   // v1.0.17
    return '<div id="ps-rv-bar" class="ps-rv-apbar" role="region" aria-label="' + esc(P.send) + '"><div class="ps-rv-apbarin"><div class="what"><b>' + esc(what) + '</b>' + (hint ? '<div class="hint">' + esc(hint) + '</div>' : '') + (sendErr ? '<div class="ps-rv-err">' + esc(sendErr) + '</div>' : '') + '</div>' +
      '<div class="acts">' + (S0.picked.length ? '<button type="button" class="ps-rv-cancel" id="ps-rv-apcancel">' + esc(P.cancel) + '</button>' : '') + '<button type="button" class="ps-rv-btn" id="ps-rv-apsend"' + (S0.can ? '' : ' disabled') + '>' + esc(apSending ? P.sending : P.send) + '</button></div></div></div>';
  }
  function apState() {   // v1.0.10: every ad needs a choice; a set needs its one pick
    var open = D.items.filter(function (it) { return !it.decision; });
    var picked = open.filter(function (it) { return AP[it.key] && AP[it.key].act; }), rdy = picked.filter(function (it) { return apReady(AP[it.key]); });
    var U = units(open), done = open.filter(function (it) { return apReady(AP[it.key]); }).length;   // v1.0.17: every proof answered, counted one by one
    var noPick = U.filter(function (u) { return u.set && !pickOf(u.list); });
    return { open: open, picked: picked, rdy: rdy, units: open.length, done: done, noPick: done === open.length ? noPick : [], can: open.length > 0 && done === open.length && !noPick.length && !apSending };
  }
  function apRepaintBar() { var b = root.querySelector('#ps-rv-bar'); if (b) b.outerHTML = apBar(); }
  function apList(items, map) { return '<ul class="ps-rv-donelist">' + items.map(function (it) { return '<li>' + esc(fill(map[it.decision || it.action] || '', { shape: it.label || '' })) + (it.note ? '<br><span class="ps-rv-quiet">' + esc(it.note) + '</span>' : '') + '</li>'; }).join('') + '</ul>'; }
  function apMain() {
    var P = W.ap, p = (D && D.publisher) || {}, f = apFirst();
    if (page === 'ap-expired') {
      var to = D.sentBy || '', mail = to ? 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(fill(P.emailSubj, { customer: D.customer || p.company || '' })) + '&body=' + encodeURIComponent(fill(P.emailBody, { customer: D.customer || 'our' })) : '';
      return endCard(P.expiredH, '<p>' + esc(fill(P.expired, { days: D.linkDays || 14 })) + '</p>' + (mail ? '<p style="margin-top:16px"><a class="ps-rv-btn" href="' + mail + '">' + esc(P.emailBtn) + '</a></p>' : ''), 'gone');
    }
    if (page === 'ap-closed') return endCard(P.closedH, '<p>' + esc(P.closed) + '</p>' + (D.sentBy ? '<p class="ps-rv-quiet" style="margin-top:12px!important">' + esc(fill(P.closedMore, { to: D.sentBy })) + '</p>' : ''), 'gone');   // v1.0.5
    if (page === 'ap-used') return endCard(P.usedH, '<p>' + esc(fill(P.used, { on: D.decidedAt ? ' on ' + day(D.decidedAt) : '' })) + '</p>' + apList(D.items.filter(function (it) { return it.decision; }).map(function (it) { return { label: labelOf(it), decision: it.decision, note: it.note }; }), P.doneLine) + '<p class="ps-rv-quiet" style="margin-top:12px!important">' + esc(P.usedMore) + '</p>');
    if (page === 'ap-done') {
      var okItems = (apResult.decided || []).map(function (z) { var it = item(z.adId + '|' + z.shape) || {}; return { label: it.label ? labelOf(it) : z.shape, decision: z.action }; });
      var bad = (apResult.failed || []).map(function (z) { var it = item(z.adId + '|' + z.shape) || {}; return '<li class="bad">' + esc(fill(P.failLine, { shape: it.label ? labelOf(it) : z.shape, msg: z.error || '' })) + '</li>'; }).join('');
      return endCard(fill(P.doneH, { name: f ? ', ' + f : '' }), apList(okItems, P.doneLine) + (bad ? '<ul class="ps-rv-donelist">' + bad + '</ul>' : '') + '<p style="margin-top:12px!important">' + esc(P.doneNote) + '</p>', 'thanks');
    }
    var U = units(D.items), types = U.map(function (u) { return u.set ? u.list[0].label + ' ' + u.list.map(function (x) { return x.proof; }).join(u.list.length === 2 ? ' and ' : ', ') : u.it.label; });   // v1.0.10
    var lede = U.map(function (u) { if (!u.set) return ''; var low = u.list[0].label.toLowerCase();
      return fill(P.ledeSet, { n: u.list.length, shapes: low + 's', names: u.list.map(function (x) { return fill(P.set.proof, { shape: x.label, L: x.proof }); }).join(u.list.length === 2 ? ' and ' : ', ') }); }).filter(Boolean);
    var singles = U.filter(function (u) { return !u.set; }).length;
    if (singles) lede.push(U.length === singles ? fill(P.lede, { n: singles === 1 ? P.one : fill(P.many, { n: singles }) }) : fill(P.lede, { n: singles === 1 ? 'the ' + U.filter(function (u) { return !u.set; })[0].it.label.toLowerCase() : fill(P.many, { n: singles }) }));
    return '<div class="ps-rv-col ps-rv-apcol"><h1>' + esc(P.h1) + '</h1><div class="ps-rv-apwho"><b>' + esc(D.customer || p.company || '') + '</b><span>' + esc(types.join(' \u00b7 ')) + '</span></div>' +
      '<p class="ps-rv-lede">' + esc(lede.join(' ')) + ' <small>' + esc(fill(P.ledeSmall, { until: day(D.until) })) + '</small></p>' + apClientBanner() + U.map(function (u) { return u.set ? apSetCard(u) : apCard(u.it); }).join('') + apAskCard() + '</div>' + apBar();
  }
  async function apSend() {
    var todo = D.items.filter(function (it) { return !it.decision && apReady(AP[it.key]); }); if (!todo.length || apSending) return;
    apSending = true; sendErr = ''; apRepaintBar();
    var r = await api('/review/' + token + '/decide', { method: 'POST', json: { items: todo.map(function (it) { var a = AP[it.key]; return { adId: it.adId, shape: it.shape, action: a.act, note: a.act === 'send-back' ? (a.note || '').trim() : '' }; }) } });
    apSending = false;
    if (!r.ok) { sendErr = fill(W.ap.sendFail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); apRepaintBar(); return; }
    apResult = r.json; page = 'ap-done'; render(); window.scrollTo(0, 0);
    var nOk = (apResult.decided || []).length;   // v1.0.17: the finish moment
    if (nOk && window.IxCelebrate) try { IxCelebrate.play({ title: W.ap.cheerH, sub: fill(W.ap.cheerSub, { customer: D.customer || '', n: nOk, s: nOk === 1 ? '' : 's' }) }); } catch (e) {}
  }
  function apClick(t) {
    var d = t.dataset;
    if (d.apact) { var cur = AP[d.apact] || {}; AP[d.apact] = { act: d.v, note: cur.note || '' }; render(); if (d.v === 'send-back') { var ta = root.querySelector('[data-apnote="' + CSS.escape(d.apact) + '"]'); if (ta) ta.focus(); } return true; }
    if (d.apset) {   // v1.0.9: a proof set
      var si = item(d.apset), sv = d.v, sa = AP[d.apset] || {}, sib = sibsOf(si); delete AGAIN[d.apset];   // v1.0.17
      if (sv === 'not-approved' || sv === 'delete') AP[d.apset] = { act: sv, note: '' };   // v1.0.12: save or delete; if this was the pick, the set has none now
      else { sib.forEach(function (o) { if (o === si) return; var ao = AP[o.key]; if (ao && (ao.act === 'approve-current' || ao.act === 'send-back')) { delete AP[o.key]; AGAIN[o.key] = true; } });   // v1.0.17: cleared, not moved
        AP[d.apset] = { act: sv, note: sa.note || '' }; }
      sendErr = ''; render(); if (sv === 'send-back') { var sta = root.querySelector('[data-apnote="' + CSS.escape(d.apset) + '"]'); if (sta) sta.focus(); } return true; }
    if (d.apask) { apAsk(); return true; }
    if (d.apcopy) { if (ASK && ASK.link && navigator.clipboard) navigator.clipboard.writeText(ASK.link).then(function () { ASK.copied = true; render(); }, function () {}); return true; }
    if (d.apundo) { var ui = item(d.apundo); if (ui && (ui.setSize || 1) > 1) sibsOf(ui).forEach(function (o) { delete AP[o.key]; }); else delete AP[d.apundo]; render(); return true; }
    if (t.id === 'ps-rv-apcancel') { AP = {}; AGAIN = {}; sendErr = ''; render(); return true; }
    if (t.id === 'ps-rv-apsend') { apSend(); return true; }   // v1.0.10: the one Submit   // v1.0.6: the card's Submit too
    return false;
  }

  // ── recording ───────────────────────────────────────────────
  function tone(up) {   // v1.0.2 · a short tone on start (rising) and stop (falling); silent if the browser has no AudioContext
    try { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; var ac = tone.ac || (tone.ac = new C()); var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(up ? 660 : 520, ac.currentTime); o.frequency.linearRampToValueAtTime(up ? 880 : 390, ac.currentTime + 0.12);
      g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.12, ac.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.16);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.17); } catch (e) {}
  }
  function stopRec() { if (!rec) return; try { if (rec.mr && rec.mr.state !== 'inactive') rec.mr.stop(); } catch (e) {} clearInterval(rec.tick); clearTimeout(rec.cap); if (rec.stream) rec.stream.getTracks().forEach(function (t) { t.stop(); }); rec = null; }
  async function startRec(key) {
    var a = A[key]; if (!a) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) { a.err = W.noMic; a.step = 'type'; render(); return; }
    var stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { a.err = W.micDenied; render(); return; }
    var type = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '';
    var mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined), chunks = [], t0 = Date.now();
    mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = function () { var blob = new Blob(chunks, { type: mr.mimeType || type || 'audio/webm' }); stream.getTracks().forEach(function (t) { t.stop(); }); transcribe(key, blob); };
    rec = { key: key, mr: mr, stream: stream, tick: null, cap: null };
    a.step = 'rec'; a.err = ''; a.t = '0:00'; render();
    rec.tick = setInterval(function () { var s = Math.round((Date.now() - t0) / 1000); a.t = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); var l = root.querySelector('#lab-' + CSS.escape(key)); if (l) l.textContent = fill(W.listening, { t: a.t }); }, 1000);
    rec.cap = setTimeout(function () { finishRec(); }, REC_MAX_MS);
    tone(true); mr.start();
  }
  function finishRec() { if (!rec) return; tone(false); var a = A[rec.key]; if (a) { a.step = 'work'; render(); } var r = rec; rec = null; clearInterval(r.tick); clearTimeout(r.cap); try { r.mr.stop(); } catch (e) { if (a) { a.step = 'mic'; render(); } } }
  async function transcribe(key, blob) {
    var a = A[key], it = item(key); if (!a) return;
    var r = await api('/review/' + token + '/transcribe', { method: 'POST', body: blob, type: blob.type || 'audio/webm', headers: { 'X-Ad-Label': (it && it.label) || 'ad' } });
    if (!r.ok) { a.step = 'mic'; a.err = (r.json && r.json.error) || ('HTTP ' + r.status); render(); return; }
    if (!r.json.said) { a.step = 'mic'; a.err = r.json.note || W.noHear; render(); return; }
    a.said = r.json.said; a.like = ''; a.change = r.json.said; a.step = 'heard'; a.err = ''; BOX = key; render();
  }
  function pickFile(key) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*,.pdf,.doc,.docx,.ai,.eps,.svg,.zip';
    inp.onchange = async function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      if (f.size > 20 * 1024 * 1024) { toast(W.fileBig); return; }
      var fd = new FormData(); fd.append('file', f, f.name);
      var r = await api('/review/' + token + '/file', { method: 'POST', body: fd });
      var a = A[key]; if (!a) return;
      if (!r.ok) { toast(fill(W.fileFail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) })); return; }
      a.files.push({ name: r.json.name || f.name, url: r.json.url }); render(); toast(fill(W.fileAdded, { first: first() }));
    };
    inp.click();
  }
  async function send() {
    if (!cliState().can) return;   // v1.0.14
    var keys = Object.keys(A).filter(function (k) { return ready(A[k]); }); if (!keys.length || !who.trim()) return;
    sending = true; sendErr = ''; repaintBar();
    var items = keys.map(function (k) { var a = A[k], it = item(k); return { adId: it.adId, shape: it.shape, answer: a.kind === 'ok' ? 'approve' : a.kind === 'keep' ? 'keep' : a.kind === 'del' ? 'delete' : 'change',   /* v1.0.12 */ like: a.like || '', change: a.change || '', said: a.said || '', files: a.files || [] }; });
    var r = await api('/review/' + token + '/answer', { method: 'POST', json: { name: who.trim(), items: items } });
    sending = false;
    if (!r.ok) { sendErr = fill(W.sendFail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); repaintBar(); return; }
    page = 'done'; render(); window.scrollTo(0, 0);
  }

  // ── wiring ──────────────────────────────────────────────────
  function wire() {
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return; var d = t.dataset;
      if (apClick(t)) return;   // v1.0.3
      if (d.pick) { var pi = item(d.pick); if (pi && PICK[pi.shape] !== d.pick) { var old = PICK[pi.shape]; if (old) { if (rec && rec.key === old) stopRec(); delete A[old]; AGAIN[old] = true; if (BOX === old) BOX = null; } PICK[pi.shape] = d.pick; render(); } return; }   // v1.0.9: one proof of a set
      if (d.keep || d.del || d.ok || d.chg) delete AGAIN[d.keep || d.del || d.ok || d.chg];   // v1.0.17
      if (d.keep || d.del) { var kk = d.keep || d.del, ki = item(kk); if (ki && PICK[ki.shape] === kk) delete PICK[ki.shape]; if (rec && rec.key === kk) stopRec(); if (BOX === kk) BOX = null; A[kk] = { kind: d.keep ? 'keep' : 'del' }; render(); return; }   // v1.0.12
      if (d.ok || d.chg) setPick(d.ok || d.chg);   // v1.0.11: one choice a set
      if (d.ok) { A[d.ok] = { kind: 'ok' }; render(); return; }
      if (d.chg) { A[d.chg] = { kind: 'chg', step: 'mic', like: '', change: '', said: '', typed: '', files: [], err: '' }; render(); return; }
      if (d.undo) { if (rec && rec.key === d.undo) stopRec(); delete A[d.undo]; if (BOX === d.undo) BOX = null; render(); return; }
      if (d.type) { if (rec && rec.key === d.type) stopRec(); A[d.type].step = 'type'; A[d.type].err = ''; A[d.type].said = ''; BOX = d.type; render(); return; }
      if (d.back) { A[d.back].step = 'mic'; A[d.back].err = ''; A[d.back].said = ''; A[d.back].change = ''; BOX = null; render(); return; }
      if (d.file) { pickFile(d.file); return; }
      if (d.rmf) { var p = d.rmf.split('|'); A[p[0]].files.splice(+p[1], 1); render(); return; }
      if (d.done) { var a = A[d.done]; if (!(a.change || '').trim()) return; a.step = 'heard'; a.folded = true; BOX = null; render(); return; }
      if (d.edit) { A[d.edit].folded = false; BOX = d.edit; render(); return; }
      if (d.mic) { var m = A[d.mic]; if (m.step === 'rec') finishRec(); else startRec(d.mic); return; }
      if (t.id === 'ps-rv-cancelall') { stopRec(); A = {}; PICK = {}; BOX = null; who = ''; render(); return; }
      if (t.id === 'ps-rv-send') { send(); return; }
    });
    root.addEventListener('input', function (e) {
      var t = e.target, d = t.dataset || {};
      if (d.apnote) { var an = AP[d.apnote]; if (an) { an.note = t.value; t.classList.toggle('chg', !!t.value.trim()); apRepaintBar(); var sec = t.closest('.ps-rv-ad'), stt = sec && sec.querySelector('.ps-rv-state'); if (stt) { stt.textContent = apReady(an) ? W.ap.st[an.act] : W.ap.st.needNote; stt.className = 'ps-rv-state ' + (apReady(an) ? 's-ok' : 's-chg'); } } return; }   // v1.0.3
      if (t.id === 'ps-rv-who') { who = t.value; t.classList.toggle('chg', !!who); repaintBar(); return; }   // v1.0.14
      if (d.txt) { var a = A[d.txt]; a.typed = t.value; t.classList.toggle('chg', !!t.value); var b = root.querySelector('[data-done="' + CSS.escape(d.txt) + '"]'); if (b) b.disabled = !t.value.trim(); return; }
      if (d.like) { A[d.like].like = t.value; repaintBar(); return; }
      if (d.change) { A[d.change].change = t.value; var bb = root.querySelector('[data-done="' + CSS.escape(d.change) + '"]'); if (bb) bb.disabled = !t.value.trim(); return; }
    });
  }

  // ── boot ────────────────────────────────────────────────────
  async function boot() {
    root = document.getElementById('ps-review'); if (!root) return;
    root.classList.add('ps-rv');
    cfg = { salesUrl: (root.dataset.salesUrl || '').replace(/\/+$/, ''), inbxifyLogo: (root.dataset.inbxifyLogo || '').trim() };
    token = (new URLSearchParams(location.search).get('t') || '').trim();
    wire();
    if (!cfg.salesUrl) { page = 'fail'; sendErr = 'data-sales-url is missing on the page.'; D = { publisher: {}, items: [] }; render(); return; }
    if (!/^[0-9a-f]{32}$/.test(token)) { page = 'bad'; D = { publisher: {}, items: [] }; render(); return; }
    page = 'loading'; D = { publisher: {}, items: [] }; render();
    var r = await api('/review/' + token);
    if (r.status === 404) { page = 'bad'; render(); return; }
    if (!r.ok) { page = 'fail'; sendErr = (r.json && r.json.error) || ('HTTP ' + r.status); render(); return; }
    D = r.json; D.items = (D.items || []).map(function (it) { it.key = it.adId + '|' + it.shape; return it; });
    if (D.kind === 'approval' && !D.closed && !D.expired && !D.decided) apPrefill();   // v1.0.9
    if (D.kind === 'approval') { page = D.closed ? 'ap-closed' : D.expired ? 'ap-expired' : D.decided ? 'ap-used' : 'ap-open'; document.title = D.closed ? W.ap.closedH : D.expired ? W.ap.expiredH : fill(W.ap.h1, { customer: D.customer || '' }); render(); return; }   // v1.0.3
    page = D.closed ? 'closed' : D.expired ? 'expired' : D.answered ? 'already' : 'open';   // v1.0.9: closed
    document.title = D.expired ? W.expiredH : fill(W.h1, { title: D.title || (D.publisher && D.publisher.company) || '' });
    render();
  }
  window.PsReview = { version: VERSION, file: FILE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
