import {defaults,catalogue,experiences} from './data.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={arrow:'<path d="M4 12h15m-6-6l6 6-6 6"/>',back:'<path d="M20 12H5m6-6-6 6 6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',bag:'<path d="M5 7h14l2 14H3L5 7zM9 8V6a3 3 0 0 1 6 0v2"/>',menu:'<path d="M3 7h18M3 12h14M3 17h18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',snow:'<path d="M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-2-1-5M21 13l-5 2 1 5M3 13l5 2-1 5M21 11l-5-2 1-5"/>',ticket:'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6zM15 6v2m0 3v2m0 3v2"/>',skate:'<path d="M5 3h7v6l5 4h4v4H3V9l2-6zM8 8h4m-4 3h6"/><circle cx="6" cy="20" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="18" cy="20" r="2"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',facebook:'<path fill="currentColor" stroke="none" d="M14.2 22v-9h3l.45-3.5H14.2V7.27c0-1.01.28-1.7 1.73-1.7h1.85V2.44A24 24 0 0 0 15.08 2c-2.68 0-4.52 1.64-4.52 4.65V9.5H7.54V13h3.02v9z"/>',tiktok:'<path fill="currentColor" stroke="none" d="M19.589 6.686a4.793 4.793 0 0 1-3.43-4.11V2h-3.45v13.672a2.896 2.896 0 1 1-2-2.754v-3.5a6.347 6.347 0 1 0 5.45 6.28V8.88a8.155 8.155 0 0 0 4.76 1.53V6.96a4.797 4.797 0 0 1-1.33-.274z"/>',whatsapp:'<path fill="currentColor" stroke="none" d="M12.001 2a10 10 0 0 0-8.65 15.02L2 22l5.13-1.345A10 10 0 1 0 12.001 2zm0 18.2a8.16 8.16 0 0 1-4.15-1.136l-.297-.176-3.044.798.813-2.968-.193-.306A8.2 8.2 0 1 1 12 20.2zm4.498-6.09c-.246-.123-1.455-.718-1.68-.8-.226-.082-.39-.123-.554.123-.164.246-.635.8-.778.964-.144.164-.287.184-.533.061-.246-.123-1.039-.383-1.98-1.223-.732-.653-1.226-1.46-1.37-1.706-.143-.246-.015-.379.108-.501.11-.11.246-.287.369-.431.123-.144.164-.246.246-.41.082-.164.041-.308-.02-.431-.061-.123-.554-1.335-.759-1.828-.2-.48-.403-.415-.554-.423l-.471-.008c-.164 0-.431.062-.656.308-.226.246-.861.84-.861 2.05s.881 2.38 1.004 2.544c.123.164 1.734 2.647 4.2 3.712.587.253 1.045.404 1.402.517.589.187 1.125.16 1.549.097.473-.07 1.455-.595 1.66-1.169.205-.574.205-1.066.143-1.169-.061-.103-.225-.164-.471-.287z"/>',play:'<path d="m9 5 11 7-11 7z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.9 19.9 0 0 1-8.7-3.1 19.6 19.6 0 0 1-6-6A19.9 19.9 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.6 2l-1.2 1.3a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2-.6l3 .7a2 2 0 0 1 1.8 2z"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',check:'<path d="m5 12 4 4L19 6"/>'};
export const icon=n=>`<svg ${n==='arrow'||n==='back'?'class="direction-icon"':''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||icons.snow}</svg>`;
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=s=>/^(\/assets\/|\/api\/media\/|https:\/\/)/.test(s||'')?esc(s):'';
export const money=n=>'RM '+(Number(n)/100).toFixed(2);
export async function api(path,body,method,signal){let r=await fetch('/api/'+path,{signal,method:method||(body?'POST':'GET'),headers:body instanceof FormData?{}:body?{'Content-Type':'application/json'}:{},body:body instanceof FormData?body:body?JSON.stringify(body):undefined});let j=await r.json();if(!r.ok)throw Error(j.error||'Request failed.');return j}
export function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2600)}
let config={...defaults}, products=catalogue, cart=[], available=false,local=false;try{let stored=JSON.parse(localStorage.getItem('snovy-cart')||'[]');if(Array.isArray(stored))cart=stored.filter(i=>i&&typeof i.id==='string'&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=20)}catch{}
const path=location.pathname.replace(/\/$/,'')||'/', params=new URLSearchParams(location.search);
function save(){localStorage.setItem('snovy-cart',JSON.stringify(cart));$$('.count').forEach(el=>el.textContent=cart.reduce((n,i)=>n+i.qty,0))}
function btn(label,href,cls=''){return `<a class="btn ${cls}" href="${href}"><span class="btn-label">${label}</span>${icon('arrow')}</a>`}
function head(title,description){let immersive=['/shop','/explore','/visit','/contact'].includes(path);return `<section class="pagehead ${immersive?'pagehead-snow':'pagehead-simple'}"><div class="wrap"><div class="pagehead-copy"><h1>${esc(title)}</h1><p>${esc(description)}</p></div></div></section>` }
function nav(){const items=[['Home','/'],['Explore Snovyland','/explore'],['Tickets & Shop','/shop'],['Plan Your Visit','/visit'],['Contact Us','/contact'],['My Booking','/track']];$('#header').innerHTML=`<div class="announcement">${esc(config.announcement)}</div><div class="wrap nav"><button class="plain menu-toggle" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button><a class="brand" href="/" aria-label="Snovyland home"><img src="/assets/logo.webp" alt="Snovyland"></a><nav class="navlinks"><a href="/">Home</a><div class="dropdown"><a href="/explore" class="explore-link">Explore</a><button class="plain explore-toggle" aria-label="Show experiences" aria-expanded="false">${icon('chevron')}</button><div class="drop"><a href="/explore#snow-house">Snow Room</a><a href="/explore#roller-skating">Roller Skating</a><a href="/explore#5d-theater">5D Theater & Mini Games</a></div></div><a href="/shop">Tickets & Shop</a><a href="/visit">Plan Your Visit</a><a href="/contact">Contact</a></nav><div class="navright"><a href="/cart" class="plain bag" aria-label="Shopping bag">${icon('bag')}<span class="count">0</span></a><a class="btn nav-cta" href="/shop">Book tickets ${icon('arrow')}</a></div></div><nav class="mobile-menu" aria-label="Mobile menu">${items.map(([name,url],i)=>`<a href="${url}" style="--delay:${i*40}ms">${name}${icon('arrow')}</a>`).join('')}${btn('Book your tickets','/shop')}</nav>`;let toggle=$('.menu-toggle'),menu=$('.mobile-menu');function close(){menu.classList.remove('open');toggle.innerHTML=icon('menu');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');document.body.style.overflow=''}toggle.onclick=()=>{if(menu.classList.contains('open'))return close();menu.classList.add('open');toggle.innerHTML=icon('close');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu');document.body.style.overflow='hidden'};window.addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('.dropdown')?.classList.remove('open');$('.explore-toggle')?.setAttribute('aria-expanded','false');document.activeElement?.blur()}});$('.dropdown>button').onclick=e=>{let d=e.currentTarget.parentElement;d.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',d.classList.contains('open'))};document.addEventListener('click',e=>{let d=$('.dropdown');if(!d.contains(e.target)){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false')}});save()}
function footer(){const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(config.address);$('#footer').innerHTML=`<div class="footer"><div class="wrap"><div class="footer-grid"><div class="footer-brand"><img src="/assets/logo.webp" alt="Snovyland"><p>A little snow. A lot of magic.<br>Inanam, Kota Kinabalu, Sabah.</p><div class="socials"><a href="${safe(config.facebook)}" aria-label="Facebook" target="_blank" rel="noopener">${icon('facebook')}</a><a href="${safe(config.tiktok)}" aria-label="TikTok" target="_blank" rel="noopener">${icon('tiktok')}</a><a href="https://wa.me/${esc(config.phone)}" aria-label="WhatsApp" target="_blank" rel="noopener">${icon('whatsapp')}</a></div></div><div class="footer-links"><h3>Explore</h3><nav><a href="/explore">Our experiences</a><a href="/shop">Tickets & Shop</a><a href="/visit">Plan your visit</a><a href="/contact">Contact us</a><a href="/track">Track order</a><a href="/policies">Booking & purchase policies</a></nav></div><div class="footer-location"><h3>Find us in Sabah</h3><p>${esc(config.address)}</p><p style="margin-top:10px"><a href="${map}" target="_blank" rel="noopener">${icon('pin')} Get directions</a></p><p style="margin-top:10px"><a href="tel:+${esc(config.phone)}">+${esc(config.phone)}</a></p></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Snovyland KK. All rights reserved.</span><span>Website by CKLIM</span></div></div></div><a class="float" href="https://wa.me/${esc(config.phone)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('whatsapp')}</a>`}
function art(item){return item.image?`<figure><img loading="lazy" src="${safe(item.image)}" alt="${esc(item.name||item.title)}"></figure>`:`<div class="feature-media">${icon(item.art||'ticket')}</div>`}
// Live, photo-led ticket artwork. Only existing venue imagery is used as a default.
export function ticketArtwork(p){
 const name=String(p.name||p.category||'Admission ticket');
 const category=String(p.category||'Tickets');
 const [experience,...variants]=name.split(' · ');
 const admission=variants.join(' · ')||experience;
 const caption=variants.length?experience:(category!==experience?category:'');
 const photo=safe(p.image)||(p.art==='snow'?'/assets/snow.webp':category.toLowerCase()==='packages'?'/assets/snow2.webp':'');
 return `<div class="ticket-art${photo?' has-photo':''}"><div class="ticket-art-fallback" aria-hidden="true"><img class="ticket-fallback-logo" src="/assets/logo.webp" alt=""></div>${photo?`<img class="ticket-photo" src="${photo}" loading="lazy" alt="${esc(name)}">`:''}<div class="ticket-art-caption" aria-hidden="true">${caption?`<span>${esc(caption)}</span>`:''}<strong>${esc(admission)}</strong></div></div>`;
}
export function ticketName(p){
 const [name,...rest]=String(p.name||'Admission ticket').split(' · ');
 return `<span class="ticket-name">${esc(name)}</span>${rest.length?`<span class="ticket-variant">${esc(rest.join(' · '))}</span>`:''}`;
}
function product(p){
 const href='/product?id='+encodeURIComponent(p.id);
 if(p.type==='physical')return `<article class="feature product reveal">${art(p)}<div class="copy"><span class="eyebrow" style="margin:0">${esc(p.category)}</span><h3><a href="${href}">${esc(p.name)}</a></h3><p>${esc(p.description)}</p><span class="price">${money(p.price)}</span>${btn('View product',href)}</div></article>`;
 return `<article class="feature product ticket-card reveal">${ticketArtwork(p)}<div class="copy ticket-copy"><h3><a href="${href}">${ticketName(p)}</a></h3><p>${esc(p.description)}</p><div class="ticket-action"><span class="price">${money(p.price)}</span>${btn('View ticket',href)}</div></div></article>`;
}
const experienceInfo=[
 {id:'snow-house',category:'Snow Room',tag:'Winter play',detail:'Explore the indoor snow environment and capture memorable moments together. Opening hours: 11 AM – 9 PM.',highlights:['Indoor snow experience','Photo opportunities','Adult, child, senior and OKU ticket options'],ticketIds:['snow-my-adult','snow-my-child','snow-senior','snow-oku','snow-int-adult','snow-int-child'],photos:['/assets/explore-snow-house.webp']},
 {id:'roller-skating',category:'Roller Skating',tag:'Active fun',detail:'Enjoy roller skating with friends and family. Choose a two-hour session, all-day admission or group package. Opening hours: 12 PM – 10 PM.',highlights:['Two-hour and all-day options','Skates and helmet included','Socks required; not included'],ticketIds:['skate-2h','skate-day','skate-duo','skate-five'],photos:['/assets/explore-roller-skating.webp']},
 {id:'5d-theater',category:'5D Theater',tag:'Extra adventure',detail:'Add a 5D Theater experience and mini games to your snow adventure. Choose individual theater admission or mini game tickets.',highlights:['5D Theater admission','Mini games priced per game'],ticketIds:['theater-5d','mini-game'],photos:['/assets/explore-5d-theater.webp']}
];
function experienceVisual(e,i){return `<div class="experience-visual"><figure><img loading="lazy" decoding="async" src="${safe(experienceInfo[i].photos[0])}" alt="${esc(e.title)} illustration"></figure><button type="button" class="experience-preview" data-experience="${i}" aria-label="Preview ${esc(e.title)}"><span>${icon('expand')}</span></button></div>`}
function exp(x,i){let detail=experienceInfo[i];return `<article class="feature experience-card reveal" id="${path==='/explore'?detail.id:'home-'+detail.id}" style="--delay:${i*55}ms">${experienceVisual(x,i)}<div class="copy"><span class="experience-tag">${esc(detail.tag)}</span><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><button type="button" class="textlink experience-open" data-experience="${i}">View experience ${icon('arrow')}</button></div></article>`}
function experienceModalContent(i){
 const e=experiences[i],info=experienceInfo[i];
 const tickets=info.ticketIds.map(id=>products.find(p=>p.id===id&&p.active!==0&&p.active!==false)).filter(Boolean);
 const media=`<div class="experience-modal-photo"><img id="experience-photo" src="${safe(info.photos[0])}" alt="${esc(e.title)} illustration"></div>`;
 return `<div class="experience-dialog-header"><h2 id="experience-dialog-title" tabindex="-1">${esc(e.title)}</h2><button class="experience-close plain" type="button" data-exp-close aria-label="Close experience">${icon('close')}</button></div><div class="experience-dialog-inner"><div class="experience-modal-media">${media}<div class="experience-facts"><h3>What to expect</h3><ul>${info.highlights.map(h=>`<li><span>${esc(h)}</span></li>`).join('')}</ul></div></div><div class="experience-modal-copy"><p class="experience-modal-intro">${esc(info.detail)}</p><div class="experience-modal-booking">${tickets.length?`<div class="experience-tickets"><h3>Tickets &amp; packages</h3>${tickets.map(t=>`<a href="/product?id=${encodeURIComponent(t.id)}"><span>${esc(t.name)}</span><b>${money(t.price)}</b>${icon('arrow')}</a>`).join('')}</div>`:''}<div class="experience-modal-actions">${btn('Browse tickets','/shop?category='+encodeURIComponent(info.category))}</div><div class="experience-more"><button type="button" class="plain" data-exp-change="-1" aria-label="Previous experience">${icon('back')} Previous</button><span aria-label="Experience ${i+1} of ${experiences.length}">${i+1} / ${experiences.length}</span><button type="button" class="plain" data-exp-change="1" aria-label="Next experience">Next ${icon('arrow')}</button></div></div></div></div>`;
}
function setupExperienceDetails(){
 if(!['/','/explore'].includes(path)||!$$('[data-experience]').length)return;
 const dialog=document.createElement('dialog');
 dialog.className='experience-dialog';
 dialog.setAttribute('aria-labelledby','experience-dialog-title');
 dialog.setAttribute('aria-modal','true');
 document.body.append(dialog);
 let index=0,trigger=null,previousOverflow='';
 function show(i){index=(i+experiences.length)%experiences.length;dialog.innerHTML=experienceModalContent(index);dialog.scrollTop=0;const inner=dialog.querySelector('.experience-modal-copy');if(inner)inner.scrollTop=0;}
 function open(i,button){if(!Number.isInteger(i)||!experiences[i])return;trigger=button;show(i);previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';document.body.classList.add('experience-dialog-open');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');dialog.querySelector('[data-exp-close]')?.focus({preventScroll:true});}
 function restore(){document.body.style.overflow=previousOverflow;document.body.classList.remove('experience-dialog-open');trigger?.focus({preventScroll:true});trigger=null;}
 function close(){if(typeof dialog.close==='function'&&dialog.open)dialog.close();else{dialog.removeAttribute('open');restore()}}
 $$('[data-experience]').forEach(b=>b.addEventListener('click',()=>open(Number(b.dataset.experience),b)));
 dialog.addEventListener('click',e=>{
  if(e.target===dialog){close();return}
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-exp-close')){close();return}
  if(b.hasAttribute('data-exp-change')){const direction=Number(b.dataset.expChange);show(index+direction);dialog.querySelector('#experience-dialog-title')?.focus({preventScroll:true});return}
 });
 dialog.addEventListener('close',restore);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
}
function home(){let [a,b]=config.headline.split('|');let words=t=>String(t||'').split(' ').map((w,i)=>`<i style="--word:${i}">${esc(w)}</i>`).join(' ');return `<section class="hero"><div class="hero-bg" style="background-image:url('${safe(config.forest)}')"></div><video class="hero-video" muted playsinline loop preload="metadata" poster="/assets/snow.webp">${config.hero==='/assets/hero.mp4'?'<source src="/assets/hero-mobile.mp4" media="(max-width: 700px)" type="video/mp4">':''}<source src="${safe(config.hero)}"></video><div class="hero-content"><span class="eyebrow">Your winter adventure awaits</span><h1><span>${words(a)}</span><span>${words(b)}</span></h1><p>${esc(config.intro)}</p><div class="hero-actions">${btn('Book your tickets','/shop')}${btn('Explore Snovyland','/explore','outline')}</div></div><div class="hero-wave"></div></section><div class="wrap quick"><div>${icon('pin')}<span><b>Inanam, KK</b><small>Sabah, Malaysia</small></span></div><div>${icon('snow')}<span><b>Snow adventures</b><small>Indoor experiences</small></span></div><div>${icon('ticket')}<span><b>Tickets & packages</b><small>Plan your day</small></span></div></div><section class="section wrap"><div class="section-head center reveal"><span class="eyebrow">Discover the wonder</span><h2>Big adventures.<br>Little snowflakes.</h2><p>Find your favourite way to play at Snovyland.</p></div><div class="grid experiences">${experiences.map(exp).join('')}</div></section><section class="celebrate-banner" aria-labelledby="celebrate-title"><div class="celebrate-photo"><img src="/assets/celebrate-together.webp" alt="Illustration of families enjoying a snow day together" width="1440" height="1080" loading="lazy" decoding="async"></div><div class="celebrate-copy wrap reveal"><span class="eyebrow">Celebrate together</span><h2 id="celebrate-title">Make memories that last.</h2><p>From birthday celebrations to school visits, discover a special way to spend time together at Snovyland.</p>${btn('Plan a group visit','/contact','alt')}</div></section>${reelsSection()}<section class="section wrap center reveal"><span class="eyebrow">Visit us in Inanam</span><h2>See you in the snow.</h2><p style="margin:14px auto 24px;max-width:600px">${esc(config.address)}</p>${btn('Plan your visit','/visit')}</section>`}
export const isReel=url=>/\.(?:mp4|webm)(?:[?#].*)?$/i.test(String(url||''));
function reelsSection(){let reels=(Array.isArray(config.gallery)?config.gallery:[]).filter(isReel);if(!reels.length)reels=['/assets/hero-mobile.mp4'];return `<section class="section reels-section"><div class="wrap reels-layout ${reels.length===1?'reels-single':''}"><div class="reels-copy reveal"><span class="eyebrow">A glimpse of winter</span><h2>Step into<br>the snow.</h2><p>Little moments, big smiles. Take a peek inside Snovyland.</p><div class="reels-socials"><a href="${safe(config.tiktok)}" target="_blank" rel="noopener" aria-label="Snovyland on TikTok">${icon('tiktok')} TikTok ${icon('arrow')}</a><a href="${safe(config.facebook)}" target="_blank" rel="noopener" aria-label="Snovyland on Facebook">${icon('facebook')} Facebook ${icon('arrow')}</a></div></div><div class="reels-media reveal"><div class="reels-track" aria-label="Snovyland video reels">${reels.map((url,i)=>`<article class="reel-card"><video data-src="${safe(url)}" muted playsinline loop preload="none" aria-label="Snovyland reel ${i+1}" ${url==='/assets/hero-mobile.mp4'?'poster="/assets/snow.webp"':''}></video><button class="reel-play" type="button" aria-label="Play reel ${i+1}">${icon('play')}</button></article>`).join('')}</div>${reels.length>1?`<div class="reels-controls"><button type="button" data-reel-prev aria-label="Previous reel">${icon('back')}</button><div class="reel-dots">${reels.map((_,i)=>`<button type="button" data-reel-index="${i}" aria-label="Go to reel ${i+1}" ${i===0?'aria-current="true"':''}></button>`).join('')}</div><button type="button" data-reel-next aria-label="Next reel">${icon('arrow')}</button></div>`:''}</div></div></section>`}
function setupReels(){
 const track=$('.reels-track');if(!track)return;
 const cards=[...track.children],videos=cards.map(c=>c.querySelector('video')),motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let index=0,visible=false,lastInteraction=0,manuallyPaused=false,programmaticUntil=0,timer;
 function load(v){if(!v.getAttribute('src')){v.preload='metadata';v.src=v.dataset.src}}
 function pause(v){v.pause();let c=v.closest('.reel-card');c.classList.remove('playing');c.querySelector('button').setAttribute('aria-label','Play reel '+(videos.indexOf(v)+1))}
 function play(v){load(v);v.play().then(()=>{let c=v.closest('.reel-card');c.classList.add('playing');c.querySelector('button').setAttribute('aria-label','Pause reel '+(videos.indexOf(v)+1))}).catch(()=>{})}
 function isWithin(c){let r=c.getBoundingClientRect(),t=track.getBoundingClientRect();return r.right>t.left+20&&r.left<t.right-20}
 function update(){if(visible)cards.forEach((c,i)=>{if(isWithin(c))load(videos[i])});videos.forEach((v,i)=>{if(i!==index||!visible||document.hidden)pause(v);else if(!motion&&!manuallyPaused&&v.paused)play(v)});$$('[data-reel-index]').forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});cards.forEach((c,i)=>c.classList.toggle('active-reel',i===index))}
 function go(i){index=(i+cards.length)%cards.length;manuallyPaused=false;programmaticUntil=Date.now()+800;let left=cards[index].offsetLeft-cards[0].offsetLeft;track.scrollTo({left,behavior:motion?'auto':'smooth'});update()}
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;update()},{threshold:.25}).observe(track);
 track.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(Date.now()>programmaticUntil){let nearest=cards.reduce((best,c,i)=>Math.abs(c.offsetLeft-cards[0].offsetLeft-track.scrollLeft)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-track.scrollLeft)?i:best,0);if(nearest!==index){index=nearest;manuallyPaused=false}}update()},100)},{passive:true});
 track.addEventListener('pointerdown',()=>lastInteraction=Date.now(),{passive:true});
 videos.forEach((v,i)=>{let b=cards[i].querySelector('button');const toggle=()=>{lastInteraction=Date.now();let wasPlaying=index===i&&!v.paused;index=i;videos.filter(x=>x!==v).forEach(pause);manuallyPaused=wasPlaying;if(wasPlaying)pause(v);else play(v);update()};b.onclick=toggle;v.onclick=toggle});
 $('.reels-controls')?.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;lastInteraction=Date.now();if(b.hasAttribute('data-reel-prev'))go(index-1);else if(b.hasAttribute('data-reel-next'))go(index+1);else go(Number(b.dataset.reelIndex))});
 document.addEventListener('visibilitychange',update);
 if(!motion&&cards.length>1)setInterval(()=>{if(visible&&!document.hidden&&!manuallyPaused&&Date.now()-lastInteraction>9000&&!track.matches(':hover')&&!track.matches(':focus-within'))go(index+1)},7500);
}
const bookingToday=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const bookingDateLabel=d=>d?new Intl.DateTimeFormat('en-MY',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z')):'Not selected';
const bookingMonthLabel=d=>new Intl.DateTimeFormat('en-MY',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
const bookingMonthShift=(d,step)=>{let t=new Date(d+'T00:00:00Z');t.setUTCMonth(t.getUTCMonth()+step);return t.toISOString().slice(0,10)};
const bookingHours=g=>/roller skat/i.test(g.base)?'12 PM - 10 PM':/snow (room|house)/i.test(g.base)?'11 AM - 9 PM':'';
const bookingDescription=s=>String(s||'').replace(/Operating hours:\s*[^.]+\.?/gi,'').trim();
function bookingGroups(items){
 const groups=new Map();
 for(const p of items.filter(p=>p.type==='ticket'&&Number(p.active??1)===1)){
  const [base,...parts]=String(p.name||p.category).split(' · '),variant=parts.join(' · '),nationality=variant.match(/^(Malaysian|International|Foreigner)\b\s*/i);
  const sub=nationality?nationality[1]:'', label=nationality?variant.slice(nationality[0].length):variant||p.name;
  const key=JSON.stringify([p.category,base,sub.toLowerCase()]);
  if(!groups.has(key))groups.set(key,{key,base,category:p.category,sub,rows:[],image:''});
  const group=groups.get(key);group.rows.push({p,label:label?label[0].toUpperCase()+label.slice(1):p.name});
  if(!group.image&&safe(p.image))group.image=p.image;
 }
 return Array.from(groups.values());
}
function bookingLimit(p,date,basket){
 const used=basket.filter(i=>i.id===p.id).reduce((s,i)=>s+i.qty,0),same=basket.filter(i=>i.id===p.id&&(i.date||'')===(p.date_required?date:'')).reduce((s,i)=>s+i.qty,0);
 return Math.max(0,Math.min(20-same,p.stock==null?20:Math.max(0,Number(p.stock)-used)));
}
function bookingMerge(basket,selected,date){
 const result=basket.map(i=>({...i}));for(const {p,qty} of selected){
  if(!Number.isInteger(qty)||qty<1||qty>bookingLimit(p,date,result))throw Error('Check the available quantity for '+p.name+'.');
  const visit=p.date_required?date:'',key=p.id+'|'+visit,old=result.find(i=>i.id===p.id&&(i.date||'')===visit);
  if(old){old.qty+=qty;old.key=key}else result.push({id:p.id,qty,date:visit,key});
 }
 if(result.length>40)throw Error('Your bag has too many separate ticket selections. Please reduce them.');
 return result;
}
let bookingAvailability=null;
function dayRemaining(d){if(!bookingAvailability)return 0;let rule=bookingAvailability.dates.find(x=>x.day===d),u=bookingAvailability.usage.find(x=>x.day===d);if(rule?.blocked)return 0;return Math.max(0,(rule?.daily_limit??bookingAvailability.limit??Infinity)-(u?.paid||0)-(u?.pending||0));}
function bookingCalendar(month,selected,today=bookingToday()){
 const first=new Date(month+'T00:00:00Z'), offset=(first.getUTCDay()+6)%7, days=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
 return `<div class="bk-month"><button type="button" data-month="-1" class="bk-icon" aria-label="Previous month" ${month<=today.slice(0,7)+'-01'?'disabled':''}>${icon('back')}</button><strong aria-live="polite">${bookingMonthLabel(month)}</strong><button type="button" data-month="1" class="bk-icon" aria-label="Next month">${icon('arrow')}</button></div><div class="bk-days">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="bk-week">${d}</span>`).join('')}${'<span aria-hidden="true"></span>'.repeat(offset)}${Array.from({length:days},(_,i)=>{const d=month.slice(0,8)+String(i+1).padStart(2,'0');return `<button type="button" class="bk-day${d===today?' today':''}${d===selected?' selected':''}" data-date="${d}" aria-label="${bookingDateLabel(d)}" aria-pressed="${d===selected}" ${d<today||dayRemaining(d)<=0?'disabled':''} title="${dayRemaining(d)<=0?'Unavailable':'Available'}">${i+1}</button>`}).join('')}</div>`;
}
function shop(){
 const merchandise=products.filter(p=>p.type==='physical'&&Number(p.active??1)===1);
 return head('Book your tickets','Choose your date and build your Snovyland adventure.')+`<section class="section wrap booking-page"><div class="bk-steps" aria-label="Booking steps"><span class="current" id="bk-step-date">1. Visit date</span><span>${icon('arrow')}</span><span id="bk-step-tickets">2. Tickets</span><span>${icon('arrow')}</span><span>3. Checkout</span></div>${!available?'<p class="warning">The live ticket catalogue is unavailable. Please refresh before booking.</p>':!config.salesEnabled&&!local?'<p class="warning">Online booking is not open yet. Published rates are subject to confirmation.</p>':''}<div class="bk-layout"><div class="bk-main"><section class="bk-panel bk-date-panel" aria-labelledby="bk-date-title"><div><h2 id="bk-date-title">Select your visit date</h2><p>Choose a date to see ticket options.</p><p class="bk-picked" id="bk-picked" aria-live="polite">No date selected</p></div><div id="bk-calendar" class="bk-calendar"></div></section><section id="bk-options" class="bk-options" hidden aria-labelledby="bk-tickets-title"><div class="bk-options-head"><h2 id="bk-tickets-title" tabindex="-1">Choose your tickets</h2><p>Mix individual tickets and packages for your group.</p></div><div id="bk-groups"></div></section></div><aside class="bk-panel bk-summary" aria-labelledby="bk-summary-title"><h3 id="bk-summary-title">Your booking</h3><div id="bk-summary" aria-live="polite"></div><p id="bk-error" role="alert"></p><button class="btn" type="button" id="bk-checkout" disabled><span class="btn-label">Continue to checkout</span>${icon('arrow')}</button><a class="textlink bk-bag" href="/cart">View shopping bag ${icon('arrow')}</a></aside></div><div class="bk-mobile-bar" id="bk-mobile-bar" hidden><div><small id="bk-mobile-count"></small><strong id="bk-mobile-total"></strong></div><button type="button" class="btn" id="bk-review"><span class="btn-label">Review booking</span>${icon('arrow')}</button></div></section>${merchandise.length?`<section class="section wrap"><div class="section-head"><h2>Shop merchandise</h2></div><div class="grid">${merchandise.map(product).join('')}</div></section>`:''}`;
}
function bindBooking(){
 const calendar=$('#bk-calendar');if(!calendar)return;
 let date='',month=bookingToday().slice(0,7)+'-01';const quantities=new Map();
 const groups=bookingGroups(products),requested=params.get('ticket')||params.get('id'),category=params.get('category');
 const preferred=g=>g.rows.some(r=>r.p.id===requested)||g.category===category;
 groups.sort((a,b)=>Number(preferred(b))-Number(preferred(a)));
 const selected=()=>groups.flatMap(g=>g.rows.map(({p})=>({p,qty:quantities.get(p.id)||0}))).filter(i=>i.qty>0);
 function paintCalendar(){calendar.innerHTML=bookingCalendar(month,date)}
 api('availability').then(v=>{bookingAvailability=v;paintCalendar()}).catch(()=>{$('#bk-error').textContent='Availability unavailable. Please refresh.'});
 function paintGroups(){
  $('#bk-groups').innerHTML=groups.map(g=>`<article class="bk-panel bk-group"><header class="bk-group-head">${g.image?`<img src="${safe(g.image)}" alt="" loading="lazy">`:''}<div><h3 style="display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 14px">${esc(g.base)}${bookingHours(g)?`<span style="font-size:.78rem;font-weight:500;letter-spacing:0;color:var(--muted)">${esc(bookingHours(g))}</span>`:''}</h3><p>${esc(g.sub||(g.category===g.base?'':g.category))}</p></div></header><div class="bk-rows">${g.rows.map(({p,label})=>{const limit=bookingLimit(p,date,cart),n=Math.min(quantities.get(p.id)||0,limit);quantities.set(p.id,n);return `<div class="bk-row${p.id===requested?' bk-requested':''}"><div class="bk-ticket-name"><strong>${esc(label)}</strong>${bookingDescription(p.description)?`<small>${esc(bookingDescription(p.description))}</small>`:''}</div><strong class="bk-price">${money(p.price)}</strong><div class="bk-quantity"><button type="button" data-bk-id="${esc(p.id)}" data-bk-delta="-1" aria-label="Decrease ${esc(p.name)}" ${n===0?'disabled':''}><span aria-hidden="true">−</span></button><output aria-label="${esc(p.name)} quantity">${n}</output><button type="button" data-bk-id="${esc(p.id)}" data-bk-delta="1" aria-label="Increase ${esc(p.name)}" ${n>=limit?'disabled':''}><span aria-hidden="true">+</span></button></div>${limit===0?`<small class="bk-unavailable">${p.stock===0?'Sold out':'Maximum quantity reached or already in bag'}</small>`:''}</div>`}).join('')}</div></article>`).join('')||'<div class="bk-panel">No tickets are currently listed.</div>';
 }
 function paintSummary(){
  const items=selected(),total=items.reduce((s,i)=>s+i.p.price*i.qty,0),existing=lines();
  $('#bk-summary').innerHTML=`<div class="bk-summary-date"><span>Visit date</span><strong>${esc(bookingDateLabel(date))}</strong></div>${items.length?items.map(i=>`<div class="bk-summary-row"><span>${esc(i.p.name)} × ${i.qty}</span><b>${money(i.p.price*i.qty)}</b></div>`).join(''):'<p class="bk-empty">Your selected tickets will appear here.</p>'}<div class="bk-total"><span>Tickets subtotal</span><strong>${money(total)}</strong></div>${existing.length?`<p class="bk-existing">${existing.reduce((n,i)=>n+i.qty,0)} item(s) already in your bag (${money(subtotal())}) will also be included at checkout.</p>`:''}`;
  $('#bk-checkout').disabled=!date||items.reduce((n,i)=>n+i.qty,0)>dayRemaining(date)||!items.length||!available||(!config.salesEnabled&&!local);
  $('#bk-mobile-bar').hidden=!items.length;document.body.classList.toggle('bk-has-selection',items.length>0);
  $('#bk-mobile-count').textContent=items.reduce((n,i)=>n+i.qty,0)+' ticket/package item(s)';
  $('#bk-mobile-total').textContent=money(total);
 }
 calendar.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.month){month=bookingMonthShift(month,Number(b.dataset.month));paintCalendar();calendar.querySelector('[data-month="'+b.dataset.month+'"]')?.focus();return}
  if(!b.dataset.date||b.dataset.date<bookingToday())return;
  const wasEmpty=!date;date=b.dataset.date;$('#bk-picked').textContent=bookingDateLabel(date);$('#bk-options').hidden=false;$('#bk-step-date').classList.remove('current');$('#bk-step-tickets').classList.add('current');
  paintCalendar();paintGroups();paintSummary();$('#bk-error').textContent='';
  if(wasEmpty){$('#bk-tickets-title').focus({preventScroll:true});$('#bk-options').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  else calendar.querySelector('[data-date="'+date+'"]')?.focus({preventScroll:true});
 });
 $('#bk-groups').addEventListener('click',e=>{
  const b=e.target.closest('[data-bk-id]');if(!b||b.disabled)return;const p=products.find(p=>p.id===b.dataset.bkId);if(!p)return;
  const n=Math.min(bookingLimit(p,date,cart),Math.max(0,(quantities.get(p.id)||0)+Number(b.dataset.bkDelta)));
  quantities.set(p.id,n);const row=b.closest('.bk-row');row.querySelector('output').textContent=n;row.querySelector('[data-bk-delta="-1"]').disabled=n===0;row.querySelector('[data-bk-delta="1"]').disabled=n>=bookingLimit(p,date,cart);paintSummary();$('#bk-error').textContent='';
 });
 $('#bk-review').onclick=()=>$('.bk-summary').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 $('#bk-checkout').onclick=()=>{
  try{if(!date||date<bookingToday()||!selected().length)throw Error('Choose a valid date and at least one ticket.');if(!available||(!config.salesEnabled&&!local))throw Error('Online booking is currently unavailable.');cart=bookingMerge(cart,selected(),date);save();location.href='/checkout';}
  catch(e){$('#bk-error').textContent=e.message}
 };
 paintCalendar();paintSummary();
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()},{once:true});
}
function detailsPage(){let p=products.find(p=>p.id===params.get('id'));if(p?.type==='ticket')return shop();if(!p)return head('Ticket not found','Explore all available experiences.')+`<div class="section center">${btn('Browse tickets','/shop')}</div>`;return `<section class="section wrap"><a class="textlink" href="/shop">${icon('back')} Back to shop</a><div class="split" style="margin-top:25px"><div class="feature${p.type==='physical'?'':' ticket-detail-art'}">${p.type==='physical'?art(p):ticketArtwork(p)}</div><div class="stack"><span class="eyebrow">${esc(p.category)}</span><h2>${esc(p.name)}</h2><div class="price">${money(p.price)}</div><p>${esc(p.description)}</p><form id="add" class="stack"><input type="hidden" name="id" value="${esc(p.id)}">${p.date_required?'<label>Visit date<input type="date" name="date" required></label>':''}<label>Quantity<input type="number" name="qty" min="1" max="20" value="1" required></label><button class="btn" type="submit">Add to bag ${icon('bag')}</button></form><p class="muted">Ticket validity and admission terms are subject to venue confirmation.</p></div></div></section>`}
function lines(){return cart.map(i=>({...i,p:products.find(p=>p.id===i.id)})).filter(i=>i.p)}
const subtotal=()=>lines().reduce((n,i)=>n+i.qty*i.p.price,0);
function cartPage(){return head('Your shopping bag','Your winter adventure starts here.')+`<section class="section wrap">${lines().length?`<div class="layout"><div class="panel">${lines().map(i=>`<div class="cartline"><div><b>${esc(i.p.name)}</b><p>${esc(i.date||'')}</p><button class="plain textlink" data-remove="${esc(i.key)}">Remove</button></div><div class="qty"><button data-qty="${esc(i.key)}" data-step="-1" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-qty="${esc(i.key)}" data-step="1" aria-label="Increase quantity">+</button></div><div class="price">${money(i.p.price*i.qty)}</div></div>`).join('')}</div><div class="panel stack"><h3>Order summary</h3><div class="row"><span>Subtotal</span><b>${money(subtotal())}</b></div><p>Shipping, if applicable, is calculated at checkout.</p>${btn('Checkout','/checkout')}${btn('Continue shopping','/shop','outline')}</div></div>`:`<div class="empty"><h3>Your bag is empty.</h3><p style="margin:14px">Find your next adventure.</p>${btn('Browse tickets','/shop')}</div>`}</section>`}
function checkout(){let physical=lines().some(i=>i.p.type==='physical');return head('Checkout','Complete your details to secure your order.')+`<section class="section wrap">${!lines().length?btn('Browse tickets','/shop'):`<form class="layout" id="checkout"><div class="panel stack"><h3>Customer details</h3><label>Full name<input name="name" autocomplete="name" required maxlength="100"></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label>${physical?`<h3>Delivery details</h3><label>Region<select name="region" id="region"><option value="east">East Malaysia</option><option value="west">West Malaysia</option><option value="pickup">Self collection</option></select></label><label>Delivery address<textarea name="address"></textarea></label>`:''}<label style="display:flex;align-items:start"><input type="checkbox" required> I have reviewed the <a class="textlink" href="/policies" target="_blank">booking and purchase policies.</a></label></div><div class="panel stack"><h3>Order summary</h3>${lines().map(i=>`<div class="row"><span>${esc(i.p.name)} × ${i.qty}${i.date?`<small class="bk-checkout-date">${esc(bookingDateLabel(i.date))}</small>`:''}</span><b>${money(i.p.price*i.qty)}</b></div>`).join('')}<div class="row"><span>Shipping</span><b id="shipping">${money(physical?config.shippingEast:0)}</b></div>${config.promoAvailable?'<label>Promotion code<input name="promo" maxlength="50" placeholder="Enter code"></label><p class="muted">Discount is validated by the server before payment.</p>':''}<div class="row total"><span>Estimated total</span><span id="total">${money(subtotal()+(physical?config.shippingEast:0))}</span></div>${local?'<p class="warning">Local preview: payment is simulated, no money is collected.</p>':!config.salesEnabled?'<p class="warning">Online payments are not yet open.</p>':''}<button type="submit" class="btn" ${!available||(!config.salesEnabled&&!local)?'disabled':''}>Proceed to payment ${icon('arrow')}</button><p id="formmsg" role="status"></p></div></form>`}</section>`}
function explore(){return head('Explore Snovyland','Your indoor winter adventure in Kota Kinabalu.')+`<section class="section wrap"><div class="section-head center reveal"><h2>Choose your adventure.</h2><p>Tap an experience to discover what awaits, then find the right tickets for your visit.</p></div><div class="grid explore-directory">${experiences.map(exp).join('')}</div></section><section class="section wrap center reveal"><h2>Make it a day to remember.</h2><p style="margin:12px auto 22px;max-width:590px">Plan your visit with the people you love, from a snowy adventure to a special group day.</p><div class="hero-actions experience-plan-actions">${btn('Plan your visit','/visit')}${btn('Group enquiries','/contact','outline')}</div></section>`}
const mapQuery=()=>encodeURIComponent('Snovyland KK, '+config.address);
const mapLink=()=> 'https://www.google.com/maps/search/?api=1&query='+mapQuery();
function visit(){return head('Plan your visit','A little preparation for a whole lot of winter fun.')+`<section class="section wrap visit-layout"><div class="visit-intro reveal"><span class="eyebrow">Before you arrive</span><h2>Make the most of your snow day.</h2><p>Choose your experience, check the opening hours and get ready to make memories together.</p>${btn('Browse tickets','/shop')}</div><div class="hours-card reveal"><div class="hours-title">${icon('clock')}<h3>Opening hours</h3></div>${config.hours.split('|').map(s=>{let i=s.indexOf(':');return `<div class="hours-row"><span>${esc(i<0?s:s.slice(0,i))}</span><b>${esc(i<0?'':s.slice(i+1).trim())}</b></div>`}).join('')}<p>Snow Room schedule. Please confirm current and roller skating hours before visiting.</p></div></section><section class="section visit-guide"><div class="wrap"><div class="section-head center reveal"><h2>Ready, set, snow!</h2></div><div class="grid visit-steps"><article class="reveal">${icon('ticket')}<h3>Choose your adventure</h3><p>Explore Snow Room, roller skating, 5D Theater and mini games. Choose tickets that suit your group.</p><a class="textlink" href="/explore">Explore experiences ${icon('arrow')}</a></article><article class="reveal">${icon('snow')}<h3>Dress for the fun</h3><p>Confirm Snow Room clothing requirements before visiting. Socks are required for roller skating.</p></article><article class="reveal">${icon('pin')}<h3>Find your way</h3><p>We're in Inanam, Kota Kinabalu. Beside BTC Bistro Inanam.</p><a class="textlink" href="${mapLink()}" target="_blank" rel="noopener">Get directions ${icon('arrow')}</a></article></div></div></section><section class="section wrap visit-faq"><div class="reveal"><h2>Good to know.</h2><p>Helpful answers before your visit.</p></div><div class="faq-list reveal"><details><summary>What should I bring?</summary><p>For roller skating, socks must be worn. Skates and helmet are included according to the published price list. Confirm Snow Room clothing requirements with the venue.</p></details><details><summary>Can I walk in?</summary><p>Walk-ins are advertised on the official social channels. Contact the venue for availability.</p></details><details><summary>Can I organise an event?</summary><p>School visits and birthday parties are available for enquiry. <a class="textlink" href="/contact">Contact us ${icon('arrow')}</a></p></details></div></section>`}
function contact(){return head('Contact us','Let’s plan your next snow day, birthday or school visit.')+`<section class="section wrap contact-main"><div class="contact-intro reveal"><span class="eyebrow">We're here to help</span><h2>Let’s talk.</h2><p>Get in touch with the Snovyland team for ticket, group visit and event enquiries.</p><div class="contact-direct"><a href="https://wa.me/${esc(config.phone)}" target="_blank" rel="noopener"><span class="contact-symbol wa">${icon('whatsapp')}</span><span><b>WhatsApp us</b><small>+${esc(config.phone)}</small></span>${icon('arrow')}</a><a href="tel:+${esc(config.phone)}"><span class="contact-symbol">${icon('phone')}</span><span><b>Call us</b><small>+${esc(config.phone)}</small></span>${icon('arrow')}</a></div><div class="contact-social"><a href="${safe(config.facebook)}" target="_blank" rel="noopener">${icon('facebook')} Facebook</a><a href="${safe(config.tiktok)}" target="_blank" rel="noopener">${icon('tiktok')} TikTok</a></div></div><form class="panel stack enquiry-form reveal" id="contact"><h3>Send an enquiry</h3><div class="grid two"><label>Name<input name="name" required maxlength="100" autocomplete="name"></label><label>Phone<input name="phone" type="tel" autocomplete="tel"></label></div><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Enquiry type<select name="type"><option>General enquiry</option><option>Birthday party</option><option>School visit</option><option>Group visit</option></select></label><label>Message<textarea name="message" required maxlength="2000" rows="5"></textarea></label><button class="btn">Send enquiry ${icon('arrow')}</button><p id="formmsg" role="status"></p></form></section><section class="section contact-location"><div class="wrap location-card reveal"><div class="location-info"><span class="eyebrow">Find us in Sabah</span><h2>See you in Inanam.</h2><div class="location-address">${icon('pin')}<div><b>Snovyland KK</b><p>${esc(config.address)}</p><p>Beside BTC Bistro Inanam.</p></div></div><a class="btn" href="${mapLink()}" target="_blank" rel="noopener">Open Google Maps ${icon('arrow')}</a></div><iframe title="Snovyland KK location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${mapQuery()}&amp;output=embed"></iframe></div></section>`}
function track(){return head('My Booking','Enter your order reference and email to find your booking.')+`<section class="section wrap"><form id="track" class="panel stack" style="max-width:580px;margin:auto"><label>Order reference<input name="id" required></label><label>Email<input name="email" type="email" required></label><button class="btn">Find order ${icon('arrow')}</button><div id="result"></div></form></section>`}
function renderOrder(o){return `<h3>${esc(o.id)}</h3><p>Payment: <b>${esc(o.status)}</b>${o.items.some(i=>i.type==='physical')?' · Fulfilment: '+esc(o.fulfilment):''}</p>${o.items.map(i=>`<p>${esc(i.name)} × ${i.qty} ${esc(i.visit_date||'')}</p>`).join('')}<p>Subtotal: ${money(o.items.reduce((n,i)=>n+i.price*i.qty,0))} · Shipping: ${money(o.shipping)}${o.items.reduce((n,i)=>n+i.price*i.qty,0)+o.shipping>o.total?` · Discount: ${money(o.items.reduce((n,i)=>n+i.price*i.qty,0)+o.shipping-o.total)}`:''}</p><p class="price">${money(o.total)}</p>${o.status==='paid'?'<p class="ok">Payment confirmed. Present your admission QR codes at the entrance. Your invoice and tickets are sent by email.</p><button class="btn outline" onclick="window.print()">Print confirmation</button>'+ (o.tickets||[]).map(t=>`<div class="panel stack"><b>${esc(t.name)}</b><p>${esc(t.visit_date)} · ${t.redeemed_at?'Redeemed':'Unused'}</p><img alt="Admission QR code" style="width:180px;max-width:100%" src="${esc(t.qr)}"><small style="overflow-wrap:anywhere">${esc(t.code)}</small></div>`).join(''):o.bill_url?btn('Resume payment',esc(o.bill_url)):''}`}
function bind(){bindBooking();
if($('#add')){let date=$('#add input[type=date]');if(date)date.min=new Date(Date.now()+8*3600000).toISOString().slice(0,10);$('#add').onsubmit=e=>{e.preventDefault();let f=Object.fromEntries(new FormData(e.target)),key=f.id+'|'+(f.date||''),old=cart.find(i=>i.key===key);if(old)old.qty=Math.min(20,old.qty+Number(f.qty));else cart.push({id:f.id,qty:Number(f.qty),date:f.date||'',key});save();toast('Added to your shopping bag')}}
if(path==='/cart'){$$('[data-remove]').forEach(b=>b.onclick=()=>{cart=cart.filter(i=>i.key!==b.dataset.remove);save();render()});$$('[data-qty]').forEach(b=>b.onclick=()=>{let i=cart.find(i=>i.key===b.dataset.qty);i.qty=Math.max(1,Math.min(20,i.qty+Number(b.dataset.step)));save();render()})}
if($('#checkout')){if($('#region'))$('#region').onchange=()=>{let v=$('#region').value,fee=v==='pickup'?0:v==='west'?config.shippingWest:config.shippingEast;$('#shipping').textContent=money(fee);$('#total').textContent=money(subtotal()+fee)};$('#checkout').onsubmit=async e=>{e.preventDefault();let b=e.target.querySelector('button[type=submit]');b.disabled=true;$('#formmsg').textContent='Creating your order…';try{let f=Object.fromEntries(new FormData(e.target));let r=await api('checkout',{...f,items:lines().map(({id,qty,date})=>({id,qty,date}))});localStorage.setItem('snovy-last-order',JSON.stringify({id:r.id,token:r.token}));location.href=r.url}catch(err){$('#formmsg').textContent=err.message;b.disabled=false}}}
if($('#contact'))$('#contact').onsubmit=async e=>{e.preventDefault();try{await api('contact',Object.fromEntries(new FormData(e.target)));$('#formmsg').textContent='Thank you. Your enquiry has been received.';e.target.reset()}catch(err){$('#formmsg').textContent=err.message}}
if($('#track'))$('#track').onsubmit=async e=>{e.preventDefault();try{$('#result').innerHTML=renderOrder(await api('track',Object.fromEntries(new FormData(e.target))))}catch(err){$('#result').textContent=err.message}}
}
function recoverTicketPhotos(root=document){
 root.querySelectorAll('.ticket-photo').forEach(img=>{
  const recover=()=>img.closest('.ticket-art')?.classList.remove('has-photo');
  if(img.complete&&!img.naturalWidth)recover();
  else img.addEventListener('error',recover,{once:true});
 });
}
export {recoverTicketPhotos};
function reveal(){recoverTicketPhotos();let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');else if(e.boundingClientRect.top>innerHeight)e.target.classList.remove('in')}),{threshold:.08});$$('.reveal').forEach(e=>io.observe(e))}
function setupExploreMotion(){
 const cards=$$('.experience-card');if(!cards.length)return;
 const style=document.createElement('style');style.textContent=`
 .experience-card .experience-visual figure{margin:0;overflow:hidden;aspect-ratio:16/10;width:100%}
 .experience-card .experience-visual figure img{display:block;width:100%;height:100%;object-fit:cover;transition:transform 650ms cubic-bezier(.2,.7,.2,1)}
 .experience-card .copy{display:flex;flex-direction:column;flex:1;min-width:0}
 .experience-card .experience-open{margin-top:auto;align-self:flex-start;max-width:100%;padding-right:4px}
 .experience-card .direction-icon{flex-shrink:0;width:20px;height:20px;transition:transform 220ms ease}
 .experience-card{display:flex;flex-direction:column;min-width:0}
 @media(hover:hover) and (pointer:fine){.experience-card:hover .experience-visual img{transform:scale(1.045)}.experience-card:hover .experience-open .direction-icon{transform:translateX(3px)}}
 @media(max-width:700px){.grid.explore-directory,.grid.experiences{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:stretch;padding-bottom:8px}.grid.explore-directory::-webkit-scrollbar,.grid.experiences::-webkit-scrollbar{display:none}.grid.explore-directory>.experience-card,.grid.experiences>.experience-card{flex:0 0 87%;scroll-snap-align:start}}
 @media(prefers-reduced-motion:reduce){.experience-card,.experience-card *{animation:none!important;transition:none!important}.experience-card{opacity:1!important;transform:none!important}}
 `;document.head.append(style);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const mobile=matchMedia('(max-width:700px)').matches;
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{const el=entry.target;if(entry.isIntersecting){if(el.dataset.motionSeen==='1')return;el.dataset.motionSeen='1';el.animate?.([{opacity:.45,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:mobile?380:540,delay:mobile?0:cards.indexOf(el)*65,easing:'cubic-bezier(.2,.7,.2,1)'});}else if(entry.boundingClientRect.top>innerHeight){el.dataset.motionSeen='0';}}),{threshold:.12});cards.forEach(el=>io.observe(el));
}
function setupExperiences(){
 const track=$('.grid.experiences, .grid.explore-directory');
 if(!track)return;
 const cards=[...track.children];
 if(cards.length<2)return;
 const mobile=matchMedia('(max-width:700px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,timer=0,lastTouch=0;
 const target=card=>Math.max(0,Math.min(card.offsetLeft-cards[0].offsetLeft,track.scrollWidth-track.clientWidth));
 const advance=()=>{
  if(!mobile.matches||reduced.matches||!visible||document.hidden||document.body.classList.contains('experience-dialog-open')||Date.now()-lastTouch<6500||track.matches(':focus-within'))return;
  const positions=cards.map(target);
  const current=positions.reduce((best,x,i)=>Math.abs(x-track.scrollLeft)<Math.abs(positions[best]-track.scrollLeft)?i:best,0);
  const next=(current+1)%cards.length;
  track.scrollTo({left:positions[next],behavior:'smooth'});
 };
 const sync=()=>{
  if(visible&&mobile.matches&&!reduced.matches&&!document.hidden){if(!timer)timer=setInterval(advance,4500)}
  else if(timer){clearInterval(timer);timer=0}
 };
 const interacted=()=>{lastTouch=Date.now()};
 track.addEventListener('pointerdown',interacted,{passive:true});
 track.addEventListener('touchstart',interacted,{passive:true});
 track.addEventListener('wheel',interacted,{passive:true});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.2}).observe(track);
 mobile.addEventListener?.('change',()=>{if(!mobile.matches)track.scrollLeft=0;sync()});
 reduced.addEventListener?.('change',sync);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>{if(timer)clearInterval(timer);timer=0});
 window.addEventListener('pageshow',sync);
}
function effects(){setupExploreMotion();setupExperiences();setupReels();if(matchMedia('(prefers-reduced-motion: reduce)').matches){$$('video').forEach(v=>{v.autoplay=false;v.pause()});return;}$$('.split video').forEach(v=>{v.autoplay=false;let ob=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause()),{threshold:.35});ob.observe(v)});const hero=$('.hero'),vid=$('.hero-video');if(hero&&vid){setTimeout(()=>{vid.play().then(()=>hero.classList.add('video-on')).catch(()=>{})},9000);let real=true;setInterval(()=>{real=!real;hero.classList.toggle('video-on',real);if(real)vid.play().catch(()=>{});else vid.pause()},19000)}
let c=$('#snow'),ctx=c.getContext('2d'),particles=[],trail=[],w,h,dpr;function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,1.5);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:w<700?32:75},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.5,s:Math.random()*.65+.25}))}resize();addEventListener('resize',resize);let last=0;addEventListener('pointermove',e=>{if(performance.now()-last<30)return;last=performance.now();for(let i=0;i<3;i++)trail.push({x:e.clientX,y:e.clientY,r:Math.random()*2+1,a:1,vx:(Math.random()-.5)*2,vy:Math.random()*1.5});if(hero&&e.clientY<hero.getBoundingClientRect().bottom){hero.style.setProperty('--mx',((e.clientX/w-.5)*16)+'px');hero.style.setProperty('--my',((e.clientY/h-.5)*12)+'px');vid.style.transform=`scale(1.03) translate(${(e.clientX/w-.5)*1.6}%,${(e.clientY/h-.5)*1.6}%)`}}, {passive:true});addEventListener('pointerdown',e=>{if(e.pointerType==='touch')for(let i=0;i<12;i++)trail.push({x:e.clientX,y:e.clientY,r:2,a:1,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4})},{passive:true});function draw(){ctx.clearRect(0,0,w,h);if(!document.hidden){let bottom=hero?hero.getBoundingClientRect().bottom:0;for(let p of particles){p.y+=p.s;p.x+=Math.sin(p.y*.02)*.22;if(p.y>h){p.y=-4;p.x=Math.random()*w}if(p.y<bottom&&p.y>90){ctx.fillStyle='#ffffffb0';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}}for(let p of trail){p.x+=p.vx;p.y+=p.vy;p.a-=.022;ctx.strokeStyle=`rgba(110,192,239,${Math.max(0,p.a)})`;ctx.beginPath();for(let k=0;k<3;k++){let a=k*Math.PI/3;ctx.moveTo(p.x-Math.cos(a)*p.r,p.y-Math.sin(a)*p.r);ctx.lineTo(p.x+Math.cos(a)*p.r,p.y+Math.sin(a)*p.r)}ctx.stroke()}trail=trail.filter(p=>p.a>0).slice(-150)}requestAnimationFrame(draw)}draw();let car=$('.carousel');if(car){let dots=$('.dots'),n=car.children.length;dots.innerHTML=Array.from({length:n},(_,i)=>`<button class="dot" aria-label="Gallery slide ${i+1}" data-slide="${i}"></button>`).join('');let step=()=>car.children[0].offsetWidth+20;let idx=0;function go(i){idx=i;car.scrollTo({left:i*step(),behavior:'smooth'})}dots.onclick=e=>{if(e.target.dataset.slide!==undefined)go(+e.target.dataset.slide)};car.onscroll=()=>{idx=Math.round(car.scrollLeft/step());$$('.dot').forEach((d,i)=>d.classList.toggle('active',i===idx))};$('.dot')?.classList.add('active');setInterval(()=>{if(!car.matches(':hover')&&!document.hidden)go(car.scrollLeft>=car.scrollWidth-car.clientWidth-5?0:idx+1)},4500)}}
function render(){const pages={'/':home,'/shop':shop,'/product':detailsPage,'/cart':cartPage,'/checkout':checkout,'/explore':explore,'/visit':visit,'/contact':contact,'/track':track,'/policies':()=>head('Booking & purchase policies','Please review before placing an order.')+`<section class="section wrap"><div class="panel"><p>${esc(config.policy)}</p></div></section>`,'/order':()=>head('Order confirmation','Check the status of your booking.')+`<section class="section wrap"><div class="panel stack" id="result">Checking your order…</div></section>`,'/admin':()=>'<div class="section wrap admin" id="admin"></div>'};$('#main').innerHTML=(pages[path]||pages['/'])();bind();reveal();if(path==='/order'){let last=JSON.parse(localStorage.getItem('snovy-last-order')||'null');if(last){api('order',{...last}).then(o=>{$('#result').innerHTML=renderOrder(o);if(o.status==='paid'){cart=[];save()}}).catch(e=>$('#result').textContent=e.message)}else $('#result').innerHTML='<a class="textlink" href="/track">Find your order using your reference and email.</a>'}}
// Only the requested entry module may start the page; admin may import a
// differently versioned copy when an older HTML page is still cached.
const alreadyStarted=window.__snovylandStarted===true;
window.__snovylandStarted=true;
function startupError(error){
 console.error('Snovyland startup failed',error);
 const main=$('#main');
 if(main&&!main.children.length){
  main.innerHTML='<section class="section wrap center"><h1 style="font-size:2rem">Let’s try again.</h1><p style="margin:16px 0">The website couldn’t finish loading. Please refresh to continue.</p><button type="button" class="btn" id="startup-reload">Reload website</button></section>';
  $('#startup-reload')?.addEventListener('click',()=>location.reload());
 }
}
function showPageArrival(){
 const body=document.body;
 body.classList.add('snovy-arriving');
 const sweep=document.createElement('div');
 sweep.className='snovy-sweep';
 sweep.setAttribute('aria-hidden','true');
 body.append(sweep);
 let cleared=false;
 const clear=()=>{if(cleared)return;cleared=true;sweep.remove();body.classList.remove('snovy-arriving')};
 sweep.addEventListener('animationend',clear,{once:true});
 // Fallback even if CSS failed to load or motion settings change mid-animation.
 setTimeout(clear,750);
 window.addEventListener('pagehide',clear,{once:true});
}
if(!alreadyStarted){
 if(path==='/admin'){
  document.body.classList.add('admin-body');
  $('#main').innerHTML='<div id="admin" class="admin"></div>';
  // No storefront boot or loading animation is needed for the admin.
  import('./admin.js?v=20261230.3').then(({admin})=>admin()).catch(error=>{
   const root=$('#admin');if(root)root.remove();startupError(error);
  });
 }else{
  const started=typeof window.__snovyEntryStart==='number'?window.__snovyEntryStart:performance.now();
  let visited=false;
  try{visited=sessionStorage.getItem('snovy-entered')==='1';sessionStorage.setItem('snovy-entered','1')}catch{}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const transaction=['/cart','/checkout','/order','/track'].includes(path);
  const useMascot=!visited&&!transaction&&!reduced;
  const useSweep=visited&&!transaction&&!reduced;
  const loader=$('#loading');
  const closeLoader=()=>{loader?.classList.add('done');document.documentElement?.classList.remove('snovy-first-entry')};
  if(useMascot)loader?.classList.add('mascot-loader');else closeLoader();
  setTimeout(closeLoader,4500);
  const controller=new AbortController();
  const catalogueTimeout=setTimeout(()=>controller.abort(),3000);
  try{
   const r=await api('catalogue',undefined,undefined,controller.signal);
   products=r.products;config={...defaults,...r.config};available=true;local=r.local;
  }catch(e){console.warn('Catalogue API unavailable; read-only catalogue',e)}
  finally{clearTimeout(catalogueTimeout)}
  try{
   nav();footer();render();setupExperienceDetails();
   if(path==='/explore'&&location.hash){const id=location.hash.slice(1);if(experienceInfo.some(x=>x.id===id))requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start',behavior:'auto'}))}
   if(useSweep)showPageArrival();
   effects();
   if(path!=='/'){let title=$('#main h1')?.textContent||$('#main h2')?.textContent;if(title)document.title=title+' | Snovyland KK'}
   if(config.ga4&&/^G-[A-Z0-9]+$/.test(config.ga4)){let script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+config.ga4;document.head.append(script);window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag('js',new Date());gtag('config',config.ga4)}
  }catch(error){startupError(error)}
  finally{
   if(useMascot)setTimeout(closeLoader,Math.max(0,2300-(performance.now()-started)));
   else closeLoader();
  }
 }
}
