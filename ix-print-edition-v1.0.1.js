/* ix-print-edition-v1.0.1.js
   v1.0.1 (30 Dec 2026, Jeff on his phone) "SEE IT IN PRINT?" LANDS AT THE TOP OF THE PAGE. The title's header, the Past Issues
     tab and the ad above the covers show exactly as they do for newsletters; it used to scroll down to the covers. "Back to
     newsletters" does the same. CSS v1.0.1.
   v1.0.0 (29 Dec 2026, Past Flipbooks S1) A TITLE'S PRINT EDITIONS, ON ITS PAST ISSUES PAGE. Mockup accepted by Jeff, 29 Dec.
     The question   "See it in print?" on the search line, a third of its width, with the newest cover. Only when the
                    title has a print edition readers may see; otherwise the page is as it was.
     The covers     every print edition, newest first; #print opens them directly.
     The reader     pages turn; one page or two; zoom; all pages. On a phone a swipe turns, a tap reads up close.
     The ads        each ad whose advertiser is known and has a website is a link (ix-content /editions/public/<id>).
   NEEDS ix-content v1.7.11 (the list, the pictures, the links), ix-archives v1.2.5 (says when the page is drawn),
     ix-print-edition-v1.0.1.css, and vendor/page-flip-2.0.7.min.js, fetched only when a reader opens an issue.
   Colours and fonts are the title's own. With ix-content away, nothing is drawn and the page is as it was.
   HARDCODING (provisional): HC-P-PF1-7 ix-content's address (window.IX_CONTENT_URL overrides it); HC-P-PF1-8 the words;
     HC-P-PF1-9 the widths where two pages start (560px) and zoom limits. */
(function(){'use strict';
if(window.IxPrintEdition)return;
const doc=document,API=String(window.IX_CONTENT_URL||'https://ix-content.jeff-2cd.workers.dev').replace(/\/+$/,'');   // HC-P-PF1-7
const HERE=(doc.currentScript&&doc.currentScript.src)||'https://cdn.jsdelivr.net/gh/jbrady74/inbxify-site-code@main/ix-print-edition-v1.0.1.js';
const WORDS={ask:'See it in print?',askLong:'See it in print? Pick an issue',edition:'Print edition',heading:'Print editions',back:'Back to newsletters',hint:'Swipe to turn. Tap to read up close.',fail:'This issue could not be opened. Try again.',visit:'Visit '};   // HC-P-PF1-8
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let E=null,N=0,R=.77,AD=[];
const pic=(ed,k,n)=>`${API}/editions/${ed.id}/${ed.rev}/${k}/${n}`, pg=n=>pic(E,'p',n), th=n=>pic(E,'t',n);
const ads=n=>AD.filter(a=>a.page===n&&a.box&&/^https?:/i.test(a.href)).map(a=>{const b=a.box,p=v=>Math.max(0,Math.min(1,+v||0))*100,s=`left:${p(b.x)}%;top:${p(b.y)}%;width:${p(b.w)}%;height:${p(b.h)}%`,h=esc(a.href),w=esc(WORDS.visit+(a.name||new URL(a.href).hostname));
 return `<a class="pev-ad${b.w*b.h>.7?' full':''}" style="${s}" href="${h}" target="_blank" rel="noopener" aria-label="${w}"></a><div class="pev-ol" style="${s}"><span>${w} ↗</span><a class="pev-chip" href="${h}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">Visit ↗</a></div>`}).join('');
let lib=null;
function flipLib(){if(window.St&&window.St.PageFlip)return Promise.resolve();
 return lib||(lib=new Promise((ok,no)=>{const s=doc.createElement('script');s.src=new URL('vendor/page-flip-2.0.7.min.js',HERE).href;s.onload=()=>window.St&&window.St.PageFlip?ok():no(new Error('page-flip'));s.onerror=()=>{lib=null;s.remove();no(new Error('page-flip'))};doc.head.append(s)}))}
/* the title's colours: the accent is used only where it can be seen, with dark or white words on it, whichever reads */
function look(){const g=getComputedStyle(doc.documentElement),t=doc.createElement('i');t.style.cssText='display:none;color:'+(g.getPropertyValue('--ix-t-accent').trim()||'#fff');doc.body.append(t);
 const c=(getComputedStyle(t).color.match(/[\d.]+/g)||[255,255,255]).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}),l=.2126*c[0]+.7152*c[1]+.0722*c[2];t.remove();
 V.style.setProperty('--pev-ac',l<.16?'#fff':'var(--ix-t-accent,#fff)');V.style.setProperty('--pev-on',l<.16||l>.2?'#111':'#fff');
 if(A){const q=getComputedStyle(A);['--ixs-ui','--ixs-display'].forEach(k=>V.style.setProperty(k,q.getPropertyValue(k)))}}
const I={x:'<path d="M5 5l14 14M19 5L5 19"/>',l:'<path d="M15 4l-8 8 8 8"/>',r:'<path d="M9 4l8 8-8 8"/>',m:'<path d="M5 12h14"/>',p:'<path d="M12 5v14M5 12h14"/>',one:'<path d="M6 4h12v16H6z"/>',duo:'<path d="M3 5h9v14H3zM12 5h9v14h-9z"/>',g:'<path d="M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=t=>{doc.querySelector('.pe-toast')?.remove();const d=doc.createElement('div');d.className='pe-toast';d.setAttribute('role','status');d.textContent=t;doc.body.append(d);setTimeout(()=>d.remove(),2600)};

/* ── the viewer ── */
const V=doc.createElement('div');V.className='pev';V.hidden=true;V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');
V.innerHTML=`<div class="pev-top"><div><b></b><span></span></div><button data-a="close" aria-label="Close">${ic('x')}</button></div>
<div class="pev-stage"><div class="pev-zoom" hidden><div class="pev-zs"></div></div><button class="pev-side l" data-a="prev" aria-label="Previous page">${ic('l')}</button><button class="pev-side r" data-a="next" aria-label="Next page">${ic('r')}</button></div>
<div class="pev-bar"><div class="pev-l"><button class="pev-tg" data-a="strip" aria-label="Show or hide all pages">${ic('g')}<span>All pages</span></button><button data-a="one" aria-label="One page at a time">${ic('one')}<span>1 page</span></button><button data-a="duo" aria-label="Two pages side by side">${ic('duo')}<span>2 pages</span></button></div><div class="pev-num" aria-live="polite"></div><div class="pev-z"><button data-a="out" aria-label="Zoom out">${ic('m')}</button><output>100%</output><button data-a="in" aria-label="Zoom in">${ic('p')}</button></div></div>
<div class="pev-strip"></div>`;
doc.body.append(V);
const $=q=>V.querySelector(q), stage=$('.pev-stage'), Z=$('.pev-zoom'), ZS=$('.pev-zs'), strip=$('.pev-strip');
let pick=0,maxZ=3,hinted=false,book=null,host=null,cur=1,two=true,W=0,H=0,z=1,back=null;
const alone=()=>cur===1||(cur===N&&N%2===0);   /* the front cover, and the back cover when the count is even */
const spread=()=>!two||alone()?[cur]:(cur%2?[cur-1,cur]:[cur,cur+1]);
const load=()=>host&&host.querySelectorAll('img[data-s]').forEach(i=>{if(Math.abs(i.dataset.n-cur)<6){i.src=i.dataset.s;i.removeAttribute('data-s')}});
function label(){const s=spread();$('.pev-num').textContent=(s.length>1?s.join('–'):s[0])+' of '+N;
 V.querySelectorAll('[data-a=prev]').forEach(b=>b.disabled=s[0]===1);V.querySelectorAll('[data-a=next]').forEach(b=>b.disabled=s[s.length-1]===N);
 $('output').textContent=Math.round(z*100)+'%';$('[data-a=out]').disabled=z<=1;$('[data-a=in]').disabled=z>=maxZ;
 strip.querySelectorAll('button').forEach(b=>b.classList.toggle('on',s.includes(+b.dataset.p)));
 const on=strip.querySelector('.on');if(on&&!strip.hidden)strip.scrollTo({left:on.offsetLeft-strip.clientWidth/2+60,behavior:still?'auto':'smooth'});
 if(host)host.style.marginLeft=two?(cur===1?-W/2:alone()?W/2:0)+'px':'0px';load()}
function build(){
 if(book){try{book.destroy()}catch(e){}book=null}if(host)host.remove();
 const sw=stage.clientWidth,sh=stage.clientHeight;if(!sw||!sh)return;
 two=pick?pick===2:sw>=560;maxZ=two&&sw<700?5:3;
 const arr=matchMedia('(hover:hover)').matches&&sw>=500,side=arr?(sw<900?112:148):0;V.classList.toggle('noarr',!arr);
 $('[data-a=one]').setAttribute('aria-pressed',!two);$('[data-a=duo]').setAttribute('aria-pressed',two);
 H=Math.min(sh-(arr?12:0),(sw-side)/(two?2:1)/R);W=Math.floor(H*R);H=Math.floor(H);
 host=doc.createElement('div');host.className='pev-host';const bw=two?W*2:W;
 host.style.cssText=`width:${bw}px;height:${H}px;left:${(sw-bw)/2}px;top:${(sh-H)/2}px`;
 const inner=doc.createElement('div');host.append(inner);stage.prepend(host);
 for(let n=1;n<=N;n++){const d=doc.createElement('div');d.className='pev-pg';d.style.background=`#fff url(${th(n)}) 0 0/100% 100%`;d.innerHTML=`<img data-s="${pg(n)}" data-n="${n}" alt="Page ${n}"><div data-ads="${n}">${ads(n)}</div>`;inner.append(d)}
 book=new St.PageFlip(inner,{width:W,height:H,size:'fixed',showCover:true,usePortrait:true,drawShadow:true,maxShadowOpacity:.4,flippingTime:still?1:850,mobileScrollSupport:false,disableFlipByClick:true,swipeDistance:24,startPage:cur-1,startZIndex:0});
 /* on one page the library takes a backward turn for a mid-page click and drops it: lift that rule while it turns back */
 const fp=book.flipPrev.bind(book);book.flipPrev=c=>{const o=book.getSettings();o.disableFlipByClick=false;fp(c);o.disableFlipByClick=true};
 book.loadFromHTML(inner.querySelectorAll('.pev-pg'));
 book.on('flip',e=>{cur=e.data+1;label()});
 label()}
function setZ(v,fx=.5,fy=.5){
 v=Math.max(1,Math.min(maxZ,v));if(v===z&&v===1)return;
 if(z>1&&!Z.hidden){fx=(Z.scrollLeft+Z.clientWidth*.5)/Z.scrollWidth;fy=(Z.scrollTop+Z.clientHeight*.5)/Z.scrollHeight}
 z=v;if(z===1){Z.hidden=true;ZS.innerHTML='';ZS.dataset.k='';label();return}
 const s=spread();Z.hidden=false;if(ZS.dataset.k!==s.join()){ZS.innerHTML=s.map(n=>`<div><img src="${pg(n)}" alt="Page ${n}"><div data-ads="${n}">${ads(n)}</div></div>`).join('');ZS.dataset.k=s.join()}
 ZS.style.width=W*s.length*z+'px';ZS.style.height=H*z+'px';
 Z.scrollLeft=Z.scrollWidth*fx-Z.clientWidth/2;Z.scrollTop=Z.scrollHeight*fy-Z.clientHeight/2;label()}
function go(n){n=Math.max(1,Math.min(N,n));if(two&&n>1&&n%2)n--;cur=n;book.turnToPage(n-1);label();if(z>1){const v=z;ZS.dataset.k='';Z.scrollTop=0;z=1;setZ(v,.5,0)}}
function turn(d){const s=spread();if(z>1){go(d>0?s[s.length-1]+1:s[0]-1);return}
 if(still){go(d>0?s[s.length-1]+1:s[0]-1);return}d>0?book.flipNext('bottom'):book.flipPrev('bottom')}
function shut(){V.hidden=true;doc.documentElement.style.overflow='';if(book){try{book.destroy()}catch(e){}book=null}if(host){host.remove();host=null}Z.hidden=true;ZS.innerHTML='';back?.focus?.({preventScroll:true})}
/* the browser's Back closes the reader, as a phone reader expects */
function close(){if(history.state&&history.state.pev)history.back();else shut()}
addEventListener('popstate',()=>{if(!V.hidden)shut()});
/* open one issue: its pages, and the ads we can link */
async function open(ed,name){
 back=doc.activeElement;look();E=ed;N=ed.pages;R=ed.aspect||.77;AD=[];cur=1;z=1;two=true;
 V.setAttribute('aria-label',WORDS.edition+', '+ed.name);$('.pev-top b').textContent=name||'';$('.pev-top span').textContent=ed.name;$('.pev-num').textContent='';
 strip.innerHTML=Array.from({length:N},(_,i)=>`<button data-p="${i+1}" aria-label="Page ${i+1}"><span><img src="${th(i+1)}" loading="lazy" alt="" style="aspect-ratio:${R}"></span>${i+1}</button>`).join('');
 Z.hidden=true;ZS.dataset.k='';V.hidden=false;strip.hidden=innerWidth<768||innerHeight<560;doc.documentElement.style.overflow='hidden';
 history.pushState({pev:1},'');$('[data-a=close]').focus({preventScroll:true});
 const mine=ed,links=fetch(API+'/editions/public/'+ed.id,{credentials:'omit'}).then(r=>r.json()).then(j=>j.ads||[]).catch(()=>[]);
 try{await flipLib()}catch(e){if(E===mine){close();toast(WORDS.fail)}return}
 if(V.hidden||E!==mine)return;build();
 if(!two&&!hinted){hinted=true;toast(WORDS.hint)}
 links.then(l=>{if(V.hidden||E!==mine)return;AD=l;V.querySelectorAll('[data-ads]').forEach(d=>d.innerHTML=ads(+d.dataset.ads))})}
V.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){go(+b.dataset.p);return}
 const lay=n=>{pick=n;z=1;Z.hidden=true;ZS.dataset.k='';if(n===2&&cur>1&&cur%2)cur--;build()};
 ({close,one:()=>lay(1),duo:()=>lay(2),prev:()=>turn(-1),next:()=>turn(1),in:()=>setZ(z+.5),out:()=>setZ(z-.5),strip:()=>{strip.hidden=!strip.hidden;const v=z;z=1;Z.hidden=true;build();if(v>1)setZ(v)}})[b.dataset.a]?.()});
addEventListener('keydown',e=>{if(V.hidden)return;const k={Escape:close,ArrowRight:()=>turn(1),ArrowLeft:()=>turn(-1),'+':()=>setZ(z+.5),'=':()=>setZ(z+.5),'-':()=>setZ(z-.5)}[e.key];if(k){e.preventDefault();k()}
 if(e.key==='Tab'){const f=[...V.querySelectorAll('button:not(:disabled)')].filter(x=>x.offsetParent),a=doc.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
/* double-click to zoom in on that spot, or back out */
stage.addEventListener('dblclick',e=>{if(Date.now()-tapAt<900||e.target.closest('button,a'))return;if(z>1){setZ(1);return}const r=host.getBoundingClientRect(),n=spread().length,x0=n<2&&two?r.left+(cur===1?W:0):r.left;setZ(2,(e.clientX-x0)/(W*n),(e.clientY-r.top)/H)});
/* zoomed in: a mouse drag moves around the page; it never turns it */
let g=null;Z.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;g=[e.clientX,e.clientY,Z.scrollLeft,Z.scrollTop,0]});
addEventListener('pointermove',e=>{if(!g)return;const dx=e.clientX-g[0],dy=e.clientY-g[1];if(Math.abs(dx)+Math.abs(dy)>5){g[4]=1;Z.classList.add('drag')}if(g[4]){Z.scrollLeft=g[2]-dx;Z.scrollTop=g[3]-dy}});
addEventListener('pointerup',()=>{if(g&&g[4])Z.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()},{capture:true,once:true}),setTimeout(()=>Z.classList.remove('drag'));g=null});
Z.addEventListener('dragstart',e=>e.preventDefault());
/* phone: tap the page to read that spot, tap again for the whole page; a swipe still turns it */
let tapAt=0,t0=null;
stage.addEventListener('touchstart',e=>{t0=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY,Date.now()]:null},{capture:true,passive:true});
stage.addEventListener('touchend',e=>{const p=e.changedTouches[0];if(!t0||e.touches.length||Date.now()-t0[2]>350||Math.hypot(p.clientX-t0[0],p.clientY-t0[1])>10||e.target.closest('a,button'))return;t0=null;tapAt=Date.now();
 if(z>1){setZ(1);return}const r=host.getBoundingClientRect(),n=spread().length,x0=n<2&&two?r.left+(cur===1?W:0):r.left;setZ(two?(maxZ>3?5:2):2.5,(p.clientX-x0)/(W*n),(p.clientY-r.top)/H)},true);
/* two fingers zoom */
let pz=null;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
stage.addEventListener('touchstart',e=>{if(e.touches.length===2){pz=[dist(e.touches),z];e.preventDefault();e.stopPropagation()}},{capture:true,passive:false});
stage.addEventListener('touchmove',e=>{if(pz&&e.touches.length===2){e.preventDefault();e.stopPropagation();setZ(pz[1]*dist(e.touches)/pz[0])}},{capture:true,passive:false});
stage.addEventListener('touchend',()=>{if(pz){pz=null;if(z<1.1)setZ(1)}},true);
let rt;addEventListener('resize',()=>{if(V.hidden)return;clearTimeout(rt);rt=setTimeout(()=>{z=1;Z.hidden=true;build()},150)});

/* ── the question and the covers, on the Past Issues page ── */
let A=null,LIST=null,NAME='';
const covers=on=>{A.classList.toggle('pe-on',on);scrollTo({top:0,left:0,behavior:'instant'});   // v1.0.1
 try{history.replaceState(history.state,'',location.pathname+location.search+(on?'#print':''))}catch(e){}};
/* the question is set in the title's display font, in its italic; a font with no italic is slanted by the browser */
function italic(){const f=getComputedStyle(A).getPropertyValue('--ixs-display').split(',')[0].replace(/["']/g,'').trim();
 if(!f||/^(georgia|serif|times.*)$/i.test(f)||doc.getElementById('pe-italic'))return;
 const l=doc.createElement('link');l.id='pe-italic';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css?family='+encodeURIComponent(f)+':600italic&display=swap';doc.head.append(l)}
function draw(root){A=root;const home=root.querySelector('.ixa-shome');if(!home||!LIST.length||root.querySelector('.pe-inv'))return;
 root.classList.add('pe-has');italic();
 const b=doc.createElement('button');b.className='pe-inv';b.type='button';b.setAttribute('aria-label',WORDS.askLong);
 b.innerHTML=`<img src="${esc(pic(LIST[0],'t',1))}" alt=""><span>${esc(WORDS.ask).replace(/ (\S+)$/,'&nbsp;$1')}</span><i>${ic('r')}</i>`;b.onclick=()=>covers(true);home.append(b);
 const c=doc.createElement('section');c.className='pe-covers';
 c.innerHTML=`<div class="pe-hd"><h2>${esc(WORDS.heading)}</h2><button type="button">${esc(WORDS.back)}</button></div><div class="ixa-print">`+LIST.map((e,i)=>`<button type="button" class="ixa-pr" data-i="${i}"><img class="ixa-pr-img" src="${esc(pic(e,'p',1))}" loading="lazy" alt="" style="aspect-ratio:${+e.aspect||.77}"><div class="ixa-pr-n">${esc(e.name)}</div></button>`).join('')+'</div>';
 c.querySelector('.pe-hd button').onclick=()=>covers(false);c.querySelectorAll('.ixa-pr').forEach(x=>x.onclick=()=>open(LIST[+x.dataset.i],NAME));root.append(c);
 if(location.hash==='#print')root.classList.add('pe-on')}
function drawn(d){if(!d||!d.root)return;A=d.root;NAME=(d.site&&d.site.title&&d.site.title.name)||'';const ta=d.site&&d.site.title&&d.site.title.adminId;if(!ta)return;
 if(LIST){draw(A);return}
 if(!drawn.p)drawn.p=fetch(API+'/editions/public?ta='+encodeURIComponent(ta),{credentials:'omit'}).then(r=>r.json()).then(j=>{LIST=(j&&j.ok&&j.editions||[]).filter(e=>e.id&&e.rev&&e.pages);draw(A)}).catch(e=>console.warn('[ix-print-edition] '+(e&&e.message)))}
addEventListener('hashchange',()=>{if(A&&A.querySelector('.pe-covers'))A.classList.toggle('pe-on',location.hash==='#print')});
doc.addEventListener('ixa:drawn',e=>drawn(e.detail));
window.IxPrintEdition={version:'1.0.1',open};
if(window.IXADrawn)drawn(window.IXADrawn);
})();
