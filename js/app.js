/* KEYDAY B2C prototype: hash-routed SPA. Routes: home, locations, location-<id>, come-funziona, servizi, gallery, blog, chi-siamo, diventa-partner, richiedi, aziende */
(function(){
'use strict';
const LOCS=window.KD_LOCS;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dec=n=>String(n).replace('.',',');
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const WA='https://wa.me/390281260365';
const UP='https://www.keyday.it/uploads/',WPU='https://www.keyday.it/wp-content/uploads/';
const KDV=window.KD_BLOG||[],YT=window.KD_YT||[];
const fmt=n=>Number(n).toLocaleString('it-IT');
/* video: iOS/Safari vuole muted+playsinline come proprietà, e un gesto dell'utente se l'autoplay è bloccato (Risparmio Energia) */
const ebp=t=>/^(Business|Privati)\b/.test(t)?t:(MODE==='biz'?'Business · ':'Privati · ')+t;
const kdPlay=v=>{try{v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.playsInline=true;}catch(e){}
  const p=v.play();if(p&&p.catch)p.catch(()=>{v._blk=1;});return p;};
const kdVis=v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0&&getComputedStyle(v).display!=='none';};
['touchend','pointerup','click','keydown'].forEach(ev=>addEventListener(ev,()=>{document.querySelectorAll('video[data-lv],.hero-vids video').forEach(v=>{if(v.paused&&!v.controls&&kdVis(v))kdPlay(v);});},{passive:true}));
const shot=(l,cls='')=>l.img?`<img class="shot ${cls}" data-fb src="${UP}${l.img}" alt="${esc(l.name)}" loading="lazy" decoding="async">`:'';
const home_url=l=>l.href.replace('https://www.keyday.it','keyday.it');
const IC={
 arr:'<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 pin:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 x:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 filt:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
 list:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
 map:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>',
 wa:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.4.1.2.1.8-.1 1.3z"/></svg>'
};
const SV={
 cake:'M4 20h16M5 20v-7h14v7M5 13c2 0 2-2 4-2s2 2 3 2 2-2 4-2 2 2 3 2M12 11V7',
 music:'M9 18V6l10-2v12M9 18a3 3 0 11-6 0 3 3 0 016 0zM19 16a3 3 0 11-6 0 3 3 0 016 0z',
 balloon:'M12 3c3.3 0 5.5 2.6 5.5 5.8 0 3.4-2.6 6-5.5 6s-5.5-2.6-5.5-6C6.5 5.6 8.7 3 12 3zM12 14.8L11 17l1 1 1-1-1-2.2M12 18c0 1.5-1 2-1 3',
 camera:'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
 chef:'M7 14a4 4 0 01-.5-7.9 5 5 0 019.5 0A4 4 0 0117 14v6H7zM7 17h10',
 fire:'M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5',
 car:'M5 16v-5l2-4h10l2 4v5M3 16h18v2H3zM7.5 13.5h.01M16.5 13.5h.01',
 spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z'};
const svg=(k,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${SV[k]}"/></svg>`;

/* ---------- cover art (no photos yet) ---------- */
const PAL={
 'Lounge bar':['#4A2A5C','#9C2F6B'],'Lounge bar con sala privata':['#2A3558','#7A3A8C'],'Sala & loft privato':['#252A33','#5B6577'],
 'Ristorante con intrattenimento':['#4A1F26','#C23A46'],'Ristorante':['#4A1F26','#C23A46'],'Discoteca':['#1B1033','#5B2BD1'],
 'Terrazza':['#12323C','#2E8A8B'],'Location estiva':['#0F4C5C','#3DA5A0']};
const coverStyle=l=>{const p=PAL[l.cat]||PAL['Sala & loft privato'];return `background:${p[0]}`;};
const ini=n=>n.replace(/[^A-Za-zÀ-ÿ0-9 ]/g,' ').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const group=l=>/Lounge/.test(l.cat)?'Lounge bar':/Sala/.test(l.cat)?'Sala & loft':/Ristorante/.test(l.cat)?'Ristorante':l.cat;
const GROUPS=['Lounge bar','Sala & loft','Ristorante','Discoteca','Terrazza','Location estiva'];
const TIERS={1:'€ Economico',2:'€€ Medio',3:'€€€ Premium'};
const TAGS=[...new Set(LOCS.flatMap(l=>l.tags))].sort((a,b)=>LOCS.filter(l=>l.tags.includes(b)).length-LOCS.filter(l=>l.tags.includes(a)).length);


function card(l,x=''){
  const rate=l.rating?`<span class="rate">★ ${dec(l.rating)} <small>(${fmt(l.rev)})</small></span>`:'<span class="rate new">Nuova</span>';
  const price=l.perPerson?`Da <b>${l.price}</b> a persona`:`Fascia <b>${l.price}</b>`;
  return `<a class="lcard ${x}" href="#location-${l.id}" data-id="${l.id}">
   <div class="cover" style="${coverStyle(l)}" data-i="${esc(ini(l.name))}">${shot(l)}${l.top?'<span class="badge">TOP</span>':''}<span class="cat">${esc(l.cat)}</span></div>
   <div class="lbody"><h3><span>${esc(l.name)}</span>${rate}</h3>
   <div class="zone">${IC.pin}${esc(l.zone)}</div>
   <div class="tags">${l.tags.slice(0,3).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
   <div class="lfoot"><span>${l.min}–${l.max} ospiti</span><span>${price}</span></div></div></a>`;
}
/* immagini remote: se bloccate o non raggiungibili restano le card colorate */
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.hasAttribute('data-fb'))t.remove();if(t&&t.tagName==='VIDEO'&&t.hasAttribute('data-rv'))t.remove();},true);
/* ---------- shared chrome ---------- */
const NAV=[['locations','Location'],['come-funziona','Come funziona'],['servizi','Servizi'],['eventi','I nostri eventi'],['blog','Blog'],['chi-siamo','Chi siamo'],['diventa-partner','Diventa partner']];
let closeDD=()=>{};
let MODE='priv';
function chrome(){
  document.body.insertAdjacentHTML('afterbegin',`
  <header class="hdr over" id="hdr"><div class="wrap">
    <a class="logo" id="logo" href="#home" aria-label="KEYDAY, home">KEYDAY</a>
    <nav class="nav" aria-label="Principale"></nav>
    <div class="hdr-r">
      <div class="seg" role="group" aria-label="Scegli il sito"></div>
      <a class="btn btn-line btn-sm hdr-acc" href="#business-accedi">Accedi</a>
      <a class="btn btn-red btn-sm hdr-cta" href="#richiedi">Organizza la tua festa</a>
      <button class="burger" id="burger" aria-label="Apri il menu" aria-expanded="false"><i></i></button>
    </div></div></header>
  <div id="dds"></div><div class="mm" id="mm" aria-hidden="true"></div>`);
  $('#burger').onclick=()=>toggleMenu();
  $('#mm').addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false);});
  document.body.insertAdjacentHTML('beforeend',`<div class="dock" id="dock"><a class="btn btn-red" id="dockcta" href="#locations">Trova la tua location ${IC.arr}</a><a class="btn wa" href="${WA}" target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">${IC.wa}</a></div>
  <button type="button" class="acc-chip" id="accChip" aria-label="Prova un colore secondario: nessuno, verde petrolio o oro champagne"><i class="d1"></i><i class="d2"></i><span>Colore secondario</span><b id="accName">Solo rosso</b></button>`);
  const ACC=[['red','Solo rosso'],['petrol','Verde petrolio'],['gold','Oro champagne']];
  const setAcc=k=>{document.body.dataset.acc=k;$('#accName').textContent=ACC.find(a=>a[0]===k)[1];try{localStorage.setItem('kd-acc2',k);}catch(e){}};
  $('#accChip').onclick=()=>{const i=ACC.findIndex(a=>a[0]===(document.body.dataset.acc||'red'));setAcc(ACC[(i+1)%3][0]);};
  try{const k=localStorage.getItem('kd-acc2');if(k&&ACC.some(a=>a[0]===k))setAcc(k);}catch(e){}
  /* menu a tendina (desktop) */
  const dds=$('#dds');let ddT=null;
  const openDD=k=>{clearTimeout(ddT);$$('.dd',dds).forEach(d=>d.classList.toggle('open',d.dataset.k===k));$$('.nav a[data-dd]').forEach(a=>a.setAttribute('aria-expanded',a.dataset.dd===k));$('#hdr').classList.toggle('dd-on',!!k);};
  closeDD=()=>openDD(null);
  $('.nav').addEventListener('mouseover',e=>{const a=e.target.closest('a');if(!a||!matchMedia('(hover:hover)').matches)return;if(a.dataset.dd)openDD(a.dataset.dd);else closeDD();});
  $('#hdr').addEventListener('mouseleave',()=>{ddT=setTimeout(closeDD,180);});
  dds.addEventListener('mouseenter',()=>clearTimeout(ddT));dds.addEventListener('mouseleave',()=>{ddT=setTimeout(closeDD,180);});
  $('.nav').addEventListener('click',e=>{const a=e.target.closest('a[data-dd]');if(a&&matchMedia('(hover:none)').matches&&a.getAttribute('aria-expanded')!=='true'){e.preventDefault();openDD(a.dataset.dd);}});
  dds.addEventListener('click',e=>{if(e.target.closest('a'))closeDD();});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeDD();});
  applyMode('priv');
}
function applyMode(m){
  MODE=m;const biz=m==='biz';document.body.classList.toggle('biz',biz);
  $('.nav').innerHTML=biz?bizNavHTML():NAV.map(([r,t])=>`<a href="#${r}" data-r="${r}">${t}</a>`).join('');
  $('#dds').innerHTML=biz?['piatt','uso','ris'].map(k=>`<div class="dd" data-k="${k}"><div class="wrap">${ddPanel(k)}</div></div>`).join(''):'';closeDD();
  const seg=`<a class="${biz?'':'on'}" href="#home">Privati</a><a class="${biz?'on':''}" href="#business">Aziende</a>`;
  $('.hdr .seg').innerHTML=seg;
  const cta=$('.hdr-cta');cta.setAttribute('href',biz?'#business-preventivo':'#richiedi');cta.textContent=biz?'Richiedi un preventivo':'Organizza la tua festa';cta.toggleAttribute('data-quote',biz);if(biz)cta.dataset.quote='';
  $('#logo').setAttribute('href',biz?'#business':'#home');$('#logo').innerHTML=biz?'KEYDAY<small class="lg-b">BUSINESS</small>':'KEYDAY';
  $('#mm').innerHTML=`<div class="seg" role="group" aria-label="Scegli il sito">${seg}</div>${biz?bizMobileHTML():NAV.map(([r,t])=>`<a class="l" href="#${r}">${t}<span>→</span></a>`).join('')}<a class="btn btn-red" href="${biz?'#business-preventivo':'#richiedi'}" ${biz?'data-quote=""':''}>${biz?'Richiedi un preventivo':'Organizza la tua festa'} ${IC.arr}</a>`;
  const d=$('#dockcta');d.setAttribute('href',biz?'#business-preventivo':'#locations');d.innerHTML=(biz?'Richiedi un preventivo ':'Trova la tua location ')+IC.arr;d.toggleAttribute('data-quote',biz);if(biz)d.dataset.quote='';
}
function toggleMenu(f){const o=f==null?!document.body.classList.contains('menu-open'):f;document.body.classList.toggle('menu-open',o);$('#burger').setAttribute('aria-expanded',o);$('#mm').setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':'';}
function footer(){return `<footer class="ftr"><div class="wrap"><div class="cols">
  <div><a class="logo" href="#home">KEYDAY</a><p style="max-width:34ch">Il modo più semplice per organizzare eventi indimenticabili a Milano. Location selezionate, gestione zero pensieri.</p><p style="margin-top:12px"><a href="https://www.instagram.com/keyday.it/" target="_blank" rel="noopener">Seguici su Instagram</a></p></div>
  <div><h4>Esplora</h4><a href="#locations">Location</a><a href="#servizi">Servizi</a><a href="#eventi">I nostri eventi</a><a href="#come-funziona">Come funziona</a><a href="#blog">Blog</a></div>
  <div><h4>Azienda</h4><a href="#chi-siamo">Chi siamo</a><a href="#diventa-partner">Diventa partner</a><a href="#business">Keyday Business</a><a href="#business-piattaforma">Piattaforma</a><a href="#business-uso">Casi d’uso</a><a href="#business-esperienze">Esperienze</a><a href="#business-casi">Casi studio</a><a href="#business-servizi">Servizi per aziende</a></div>
  <div><h4>Contatti</h4><a href="mailto:info@keyday.it">info@keyday.it</a><a href="tel:+390281260365">+39 02 8126 0365</a><a href="${WA}" target="_blank" rel="noopener">Scrivici su WhatsApp</a></div></div>
  <div class="legal">© KEYDAY, tutti i diritti riservati. P. IVA 12349470968. <a style="display:inline;text-decoration:underline" href="https://www.keyday.it/privacy-policy/" target="_blank" rel="noopener">Privacy policy</a></div></div></footer>`;}
function cta(title='Raccontaci la tua festa.',txt='Due minuti in chat e un event planner ti scrive con le proposte giuste per te. Il servizio è gratuito.'){
  return `<section class="sec"><div class="wrap"><div class="cta rv"><div><h2>${title}</h2></div><div><p>${txt}</p><div class="row" style="margin-top:20px"><a class="btn btn-white" href="#richiedi">Inizia ora ${IC.arr}</a><a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">Scrivici su WhatsApp</a></div></div></div></div></section>`;}
function pagehead(eb,title,p){return `<section class="ph"><div class="wrap"><span class="eyebrow on-dark">${ebp(eb)}</span><h1>${title}</h1>${p?`<p>${p}</p>`:''}</div></section>`;}
/* ---------- HOME ---------- */
const OCC=[['Compleanno','m2','Dai 20 ai 100 anni, a modo tuo'],['Diciottesimo','m7','La serata che non si dimentica'],['Laurea','m3','Cena, brindisi e festa'],['Addio al nubilato o celibato','m4','Una giornata (e una notte) di quelle giuste']];
const FAQ=[
 ['Quanto costa usare Keyday?','Per chi festeggia il servizio è gratuito. Il nostro lavoro è riconosciuto dalle location partner: tu paghi il prezzo della location, con in più l’aiuto di un event planner dedicato.'],
 ['Posso visitare la location prima di scegliere?','Sì. Il sopralluogo è gratuito: l’event planner organizza la visita nelle location che ti interessano, così scegli dopo averle viste.'],
 ['Come funzionano acconto e saldo?','In genere si lascia un acconto del 30% per bloccare la data e si salda in location. Il planner ti spiega tutto prima di confermare.'],
 ['Quanto prima devo scrivervi?','Più ti muovi in anticipo, più scelta hai. Scrivici anche solo con una data approssimativa e un’idea di quanti siete: al resto pensiamo noi.']];
const faqHTML=()=>`<div class="faq rv">${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const REV=[['Federica M.','Mi sono affidata ad Andrea per organizzare il mio compleanno in un locale con sala privata all’ultimo. La festa è venuta benissimo.','3 mesi fa'],['Alessia S.','Ho scoperto B42 online e l’ho scelto per il mio 18, per fortuna! Festa da sogno davvero.','6 mesi fa'],['Letizia M.','Ci siamo affidati a Stefano di Keyday per i 30 anni di mia nipote. Ci siamo trovati benissimo.','8 mesi fa']];
const SERV_OLD=[['cake','Torte','30 €/kg'],['music','Musica e intrattenimento','200 €'],['balloon','Allestimento palloncini','30 €'],['camera','Foto e video','100 €'],['chef','Chef privato gourmet','50 €'],['fire','Fuochi d’artificio','65 €'],['car','Limousine','170 €'],['spark','Make-up artist','150 €']];

function home(){
  const feat=['b42','afterlove','porter-house','white-loft','the-milan-castle','sky-rooftop'].map(id=>LOCS.find(l=>l.id===id)).filter(Boolean);
  const html=`
  <section class="bh bh-c" aria-label="Keyday, eventi a Milano">
    <div class="bh-v hero-vids" aria-hidden="true">${[0,1,2].map(i=>`<video muted loop playsinline ${i?'':'autoplay'} preload="${i?'metadata':'auto'}" poster="media/poster.jpg" data-off="${[0,5.8,11.6][i]}"><source src="media/hero.mp4" type="video/mp4"></video>`).join('')}</div>
    <div class="bh-in"><span class="eyebrow on-dark">Keyday Privati · Milano</span>
      <h1><span>Il modo più semplice</span><span>per <b class="r">festeggiare</b></span><span>a Milano.</span></h1>
      <div class="bh-row"><div><p class="lead">Scegli la location, al resto pensiamo noi. Un event planner dedicato, gratis per te.</p>
        <div class="hero-cta"><a class="btn btn-red" href="#locations">Trova la tua location ${IC.arr}</a><a class="btn btn-ghost" href="#richiedi">Parla con un planner</a></div></div>
        <dl class="bh-st"><div><dt>53</dt><dd>location selezionate</dd></div><div><dt>4,9 ★</dt><dd>su 91 recensioni Google</dd></div><div><dt>€0</dt><dd>per chi festeggia</dd></div></dl></div></div>
    <div class="scroll-hint" aria-hidden="true"><span>Scorri</span><i></i></div></section>
  <div class="bmq" aria-hidden="true"><div>${Array(4).fill(['Compleanni','Diciottesimi','Lauree','Addii al nubilato e celibato','Feste a sorpresa','Anniversari','Cene private','Pool party'].map(t=>`<span>${t}</span>`).join('')).join('')}</div></div>
  <section class="sec dark bst"><div class="wrap"><p class="rv">Scegli la <em class="hl">location</em>, al resto pensiamo noi: dalla prima <em class="hl">richiesta</em> fino alla <em class="hl">serata</em>, senza giri di telefonate.</p></div></section>
  <section class="sec"><div class="wrap"><div class="bnum rv"><div><b>53</b><span>location selezionate a Milano</span></div><div><b>4,9</b><span>media su 91 recensioni Google</span></div><div><b>€0</b><span>per chi festeggia</span></div><div><b>1</b><span>event planner dedicato</span></div></div></div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-h rv"><span class="eyebrow">Che festa hai in mente?</span><h2>Scegli l’occasione. <em class="hl">Cominciamo.</em></h2></div>
    <div class="occ rv">${OCC.map(([t,im,s])=>`<a class="tile" href="#richiedi" data-occ="${esc(t)}"><img src="media/${im}.jpg" alt="" loading="lazy"><span class="go">${IC.arr}</span><div><h3>${t}</h3><small>${s}</small></div></a>`).join('')}</div>
  </div></section>

  <section class="sec mist"><div class="wrap">
    <div class="sec-h rv"><span class="eyebrow">Come funziona</span><h2>Dalla richiesta alla festa in <em class="hl">tre passi.</em></h2><p>Niente giri di telefonate, preventivi da confrontare o sopralluoghi a caso.</p></div>
    <div class="steps">
      <div class="step rv"><h3>Raccontaci l’evento</h3><p>Rispondi a poche domande: occasione, quanti siete, quando, che atmosfera cerchi. Ci vogliono due minuti.</p></div>
      <div class="step rv"><h3>Ricevi le proposte</h3><p>Un event planner ti scrive con le location giuste per te, prezzi chiari e disponibilità verificata.</p></div>
      <div class="step rv"><h3>Visita, scegli, festeggia</h3><p>Il sopralluogo è gratuito. Tu scegli, noi coordiniamo la location e i servizi extra. Tu pensi solo a divertirti.</p></div>
    </div>
    <div style="margin-top:28px" class="rv"><a class="btn btn-dark" href="#come-funziona">Scopri tutti i dettagli ${IC.arr}</a></div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px;max-width:620px"><span class="eyebrow">Location in evidenza</span><h2>Posti che funzionano. <em class="hl">Testati da noi.</em></h2></div>
      <div style="display:flex;gap:14px;align-items:center"><div class="car-btns"><button aria-label="Precedenti" data-car="-1">←</button><button aria-label="Successive" data-car="1">→</button></div><a class="btn btn-line btn-sm" href="#locations">Vedi tutte e 53</a></div></div>
    <div class="hscroll rv" id="car">${feat.map(l=>card(l)).join('')}</div>
  </div></section>

  <section class="sec dark"><div class="wrap">
    <div class="sec-h rv"><span class="eyebrow on-dark">Perché Keyday</span><h2>Tu festeggi. <em class="hl">Noi organizziamo.</em></h2></div>
    <div class="cmp">
      <div class="a rv"><h3><b>€0</b> con Keyday</h3><ul><li>Event planner dedicato, gratuito per te</li><li>Location selezionate e testate dal nostro team</li><li>Sopralluogo gratuito e disponibilità verificata</li><li>Servizi extra in un’unica richiesta: torta, DJ, foto, allestimenti</li></ul></div>
      <div class="b rv" style="color:var(--text)"><h3><b>€?</b> da solo</h3><ul><li>Decine di chiamate e messaggi alle location</li><li>Preventivi difficili da confrontare</li><li>Nessuno che coordini fornitori e orari</li><li>Imprevisti da gestire il giorno della festa</li></ul></div>
    </div></div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Servizi extra</span><h2>Aggiungi quello che <em class="hl">ti serve.</em></h2></div><a class="btn btn-line btn-sm" href="#servizi">Tutti i servizi</a></div>
    <div class="svh rv">${SVC.map(s=>svcTile(s)).join('')}</div>
  </div></section>

  <section class="sec dark"><div class="wrap">
    <div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow on-dark">I nostri eventi</span><h2>Feste vere, <em class="hl">serate vere.</em></h2><p>Compleanni, 18esimi, lauree e anniversari organizzati da noi: guardali, poi scegli il tuo stile.</p></div><a class="btn btn-white btn-sm" href="#eventi">Guarda gli eventi</a></div>
    <div class="vrow rv">${YT.slice(0,6).map(v=>ytCard(v)).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Dal blog</span><h2>Idee per la tua <em class="hl">festa.</em></h2></div><a class="btn btn-line btn-sm" href="#blog">Tutti gli articoli</a></div>
    <div class="posts rv">${KDV.slice(1,4).map(p=>postCard(p)).join('')}</div>
  </div></section>

  <section class="sec mist"><div class="wrap">
    <div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">I festeggiati Keyday</span><h2>Dicono di <em class="hl">noi.</em></h2></div><div class="rating-big"><b>4,9</b><div>su 5 · 91 recensioni Google<br>verificate</div></div></div>
    <div class="revs">${REV.map(([n,t,w])=>`<figure class="rev rv"><div class="st">★★★★★</div><p>“${t}”</p><footer><span class="av">${n[0]}</span><div><b style="color:var(--text)">${n}</b><br>${w}</div></footer></figure>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Domande frequenti</span><h2>Prima di <em class="hl">scriverci.</em></h2></div>${faqHTML()}</div></section>
  <section class="sec"><div class="wrap"><a class="bz-ban rv" href="#business"><div class="bz-t"><span class="eyebrow on-dark">Per le aziende</span><h2>Hai un evento aziendale?</h2><p>Cene di Natale, team building, aperitivi e convention: location fino a 500 ospiti e servizi nello stesso preventivo.</p><span class="btn btn-white btn-sm">Scopri Keyday Business ${IC.arr}</span></div><div class="bz-v"><video class="lv" data-lv data-rv muted loop playsinline preload="metadata" poster="media/b/natale.jpg"><source src="media/b/natale.mp4" type="video/mp4"></video></div></a></div></section>
  ${cta()}${footer()}`;
  return{html,after(){
    const vids=$$('.hero-vids video'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    vids.forEach(v=>{const off=+v.dataset.off;const set=()=>{try{if(off&&v.duration)v.currentTime=off%v.duration;}catch(e){}};v.addEventListener('loadedmetadata',set,{once:true});});
    const sync=()=>vids.forEach(v=>{const vis=getComputedStyle(v).display!=='none';if(!vis){v.pause();}else{kdPlay(v);}});
    sync();let rt;S._vr=()=>{clearTimeout(rt);rt=setTimeout(sync,200);};addEventListener('resize',S._vr);
    $$('[data-car]').forEach(b=>b.onclick=()=>{const c=$('#car');c.scrollBy({left:+b.dataset.car*c.clientWidth*.6,behavior:'smooth'});});
    $$('[data-occ]').forEach(a=>a.addEventListener('click',()=>{WZ.preset=a.dataset.occ;}));
  }};
}

/* ---------- LOCATIONS: mappa a tutto schermo + sheet stile Airbnb ---------- */
const S={q:'',cats:new Set(),guests:0,tiers:new Set(),tags:new Set(),sort:'rec',area:null,sel:null,sheet:null,intro:false};
let LM=null,userMoved=false,drawerEl=null,scrimEl=null,SHEETCLEAN=null;
const isMob=()=>innerWidth<900;
function filtered(noArea){
  const q=norm(S.q.trim());
  let r=LOCS.filter(l=>{
    if(q&&!norm([l.name,l.zone,l.cat,l.addr||'',...l.tags].join(' ')).includes(q))return false;
    if(S.cats.size&&!S.cats.has(group(l)))return false;
    if(S.guests&&!(l.min<=S.guests&&S.guests<=l.max))return false;
    if(S.tiers.size&&!S.tiers.has(l.tier))return false;
    for(const t of S.tags)if(!l.tags.includes(t))return false;
    if(!noArea&&S.area&&!(l.lat<=S.area.n&&l.lat>=S.area.s&&l.lng>=S.area.w&&l.lng<=S.area.e))return false;
    return true;});
  const num=l=>l.perPerson?+l.price.slice(1):l.tier*100;
  if(S.sort==='price')r.sort((a,b)=>num(a)-num(b));
  else if(S.sort==='rating')r.sort((a,b)=>(b.rating||0)-(a.rating||0)||(b.rev||0)-(a.rev||0));
  else r.sort((a,b)=>(b.top-a.top)||((b.rating||0)-(a.rating||0)));
  return r;
}
const nFilters=()=>S.cats.size+(S.guests?1:0)+S.tiers.size+S.tags.size;
function locationsView(){
  const html=`<div class="lx2" id="lx">
   <div class="lx-map" id="mapw"><div id="map" style="position:absolute;inset:0"></div></div>
   <div class="lx-top" id="top">
     <div class="pill" id="srch"><span class="pi">${IC.search}</span><label class="sr" for="q">Cerca su mappa</label><input id="q" type="search" placeholder="Cerca su mappa…" autocomplete="off" value="${esc(S.q)}"><button type="button" id="qx" aria-label="Cancella ricerca">${IC.x}</button>
       <button type="button" class="fbtn" id="fbtn" aria-label="Filtri">${IC.filt}<span class="n" id="fn"></span></button><div class="sugg" id="sugg" role="listbox"></div></div>
     <div class="chiprow" id="chips"></div>
   </div>
   <div class="gw" id="gw" aria-live="polite"></div>
   <div class="map-ctl"><button id="zin" aria-label="Zoom avanti">+</button><button id="zout" aria-label="Zoom indietro">−</button><button id="zfit" aria-label="Mostra tutte le location" title="Mostra tutte">${IC.map}</button></div>
   <button class="area-clear" id="areac">Mostra tutta Milano ${IC.x}</button>
   <div class="selcard" id="selc" aria-live="polite"></div>
   <section class="sheet" id="sheet" aria-label="Elenco location">
     <div class="sh-grab" id="grab" role="button" tabindex="0" aria-label="Apri o chiudi l’elenco"><i class="bar"></i>
       <div class="sh-row"><b id="cnt"></b><label class="srt"><span class="sr">Ordina per</span><select id="sort"><option value="rec">Consigliate</option><option value="rating">Valutazione</option><option value="price">Prezzo</option></select></label></div></div>
     <div class="sh-list" id="list" tabindex="-1"></div>
   </section></div>`;
  return{html,after:initLocations,leave(){if(SHEETCLEAN){SHEETCLEAN();SHEETCLEAN=null;}if(LM){LM.destroy();LM=null;}closeDrawer();}};
}
function chipsHTML(){
  return GROUPS.map(g=>`<button class="chip ${S.cats.has(g)?'on':''}" data-cat="${g}" aria-pressed="${S.cats.has(g)}">${g}</button>`).join('')+
   `<button class="chip ${S.guests?'on':''}" data-act="filters">${S.guests?'Per '+S.guests+' persone':'Quanti siete?'}</button>`;
}
function initLocations(){
  const lx=$('#lx'),list=$('#list'),sheet=$('#sheet'),top=$('#top');
  let curY=0,geo=null;
  const calc=()=>{const H=lx.clientHeight,t=top.offsetHeight+(isMob()?18:22),h=H-t,peek=isMob()?84:88,half=Math.round(Math.min(H*.52,560));
    geo={H,top:t,h,y:{full:0,half:Math.max(0,h-half),peek:h-peek}};};
  const vis=()=>geo.h-curY;      // altezza visibile dello sheet
  const place=(y,anim)=>{curY=y;sheet.classList.toggle('snap',!!anim);sheet.style.height=geo.h+'px';sheet.style.setProperty('--y',y+'px');
    const v=vis();lx.style.setProperty('--vis',v+'px');};
  const setSheet=(st,anim=true)=>{calc();S.sheet=st;sheet.dataset.st=st;place(geo.y[st],anim);list.style.overflowY=st==='full'?'auto':'hidden';if(st!=='full')list.scrollTop=0;
    selPos();LM&&LM.invalidate();clearTimeout(setSheet.t);setSheet.t=setTimeout(()=>{LM&&LM.invalidate();},360);};
  LM=new KMap($('#map'),{pad:()=>({t:geo?geo.top:150,r:0,b:geo?Math.min(vis(),geo.H*.6):200,l:0}),
    onSelect:id=>select(id,true),
    onHover:id=>{LM.setHover(id);$$('.lcard',list).forEach(c=>c.classList.toggle('hover',c.dataset.id===id));},
    onUser:()=>{userMoved=true;},
    onMoveEnd:()=>{widget();if(userMoved){userMoved=false;S.area=LM.getBounds();syncList();}}});
  calc();place(geo.y.peek,false);
  const widget=()=>{const b=LM.getBounds();const inb=filtered(true).filter(l=>l.lat<=b.n&&l.lat>=b.s&&l.lng>=b.w&&l.lng<=b.e);
    const rv=inb.filter(l=>l.rating&&l.rev);const tot=rv.reduce((a,l)=>a+l.rev,0);const avg=tot?rv.reduce((a,l)=>a+l.rating*l.rev,0)/tot:0;
    $('#gw').innerHTML=tot?`<div class="gw-top"><span class="g">G</span><b>${dec(avg.toFixed(1))}</b><span class="stars" style="--p:${(avg/5*100).toFixed(0)}%">★★★★★</span><span class="rv">· ${fmt(tot)} recensioni</span></div><small>Media recensioni Google delle location nell’area visibile · <b>${inb.length}</b> ${inb.length===1?'location':'location'}</small>`:`<small>Nessuna location nell’area visibile</small>`;};
  const syncList=()=>{const r=filtered();$('#cnt').textContent=S.area?`${r.length} ${r.length===1?'location':'location'} in quest’area`:`${r.length} ${r.length===1?'location':'location'} a Milano e dintorni`;
    list.innerHTML=r.length?r.map(l=>card(l,S.sel===l.id?'sel':'')).join(''):`<div class="empty"><h3>Nessuna location in quest’area</h3><p>Sposta la mappa o allarga i filtri.</p><button class="btn btn-dark btn-sm" id="reset">Mostra tutta Milano</button></div>`;
    $('#areac').classList.toggle('on',!!S.area);const rs=$('#reset');if(rs)rs.onclick=()=>{S.area=null;redraw(true);};widget();};
  const redraw=(refit)=>{
    const all=filtered(true);$('#chips').innerHTML=chipsHTML();const n=nFilters();const fn=$('#fn');fn.textContent=n||'';fn.classList.toggle('on',!!n);
    if(refit)S.area=null;
    LM.setItems(all);syncList();
    if(refit&&all.length){const core=all.filter(l=>l.lat>45.42&&l.lat<45.545&&l.lng>9.10&&l.lng<9.27);LM.fit(core.length>3&&!S.q?core:all,36);}
  };
  S.redraw=redraw;
  /* selezione da pin */
  const selPos=()=>{const sc=$('#selc');if(sc)sc.style.setProperty('--b',(vis()+12)+'px');};
  function select(id,fromMap){
    S.sel=id;const l=LOCS.find(x=>x.id===id);if(!l)return;
    $$('.lcard',list).forEach(c=>c.classList.toggle('sel',c.dataset.id===id));
    if(fromMap){setSheet('peek');LM.setSelected(id,true);const sc=$('#selc');sc.innerHTML=`<button class="sc-x" aria-label="Chiudi">${IC.x}</button>${card(l,'sc')}`;sc.classList.add('on');selPos();
      sc.querySelector('.sc-x').onclick=()=>{S.sel=null;sc.classList.remove('on');LM.setSelected(null);setSheet('half');};}
  }
  /* sheet: drag + snap */
  let drag=null;const ys=()=>[['full',geo.y.full],['half',geo.y.half],['peek',geo.y.peek]];
  const onDown=e=>{if(e.button>0)return;if(e.target.closest('select,input,.sc-x'))return;const inList=!!e.target.closest('#list');
    if(inList&&S.sheet==='full')return;
    drag={y0:e.clientY,t0:curY,v:0,ly:e.clientY,lt:performance.now(),moved:false,id:e.pointerId,inGrab:!!e.target.closest('#grab')};};
  const onMove=e=>{if(!drag||e.pointerId!==drag.id)return;const dy=e.clientY-drag.y0;if(!drag.moved&&Math.abs(dy)<7)return;
    if(!drag.moved){drag.moved=true;sheet.classList.remove('snap');try{sheet.setPointerCapture(e.pointerId);}catch(_){}}
    const now=performance.now();drag.v=(e.clientY-drag.ly)/Math.max(1,now-drag.lt);drag.ly=e.clientY;drag.lt=now;
    place(Math.max(0,Math.min(geo.y.peek,drag.t0+dy)),false);LM.invalidate();selPos();};
  const onUp=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;
    if(d.moved){window._shDrag=performance.now();const proj=curY+d.v*220;let best='half',bd=1e9;ys().forEach(([k,y])=>{const dd=Math.abs(proj-y);if(dd<bd){bd=dd;best=k;}});setSheet(best);}
    else if(d.inGrab){setSheet(S.sheet==='peek'?'half':S.sheet==='half'?'full':'half');}};
  sheet.addEventListener('pointerdown',onDown);addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);
  list.addEventListener('click',e=>{if(window._shDrag&&performance.now()-window._shDrag<350){e.preventDefault();e.stopPropagation();}},true);
  sheet.addEventListener('wheel',e=>{if(S.sheet!=='full'&&e.deltaY>4){e.preventDefault();setSheet('full');}else if(S.sheet==='full'&&list.scrollTop<=0&&e.deltaY<-6){setSheet('half');}},{passive:false});
  $('#grab').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSheet(S.sheet==='peek'?'half':S.sheet==='half'?'full':'half');}});
  const onRs=()=>{setSheet(S.sheet||'half',false);};addEventListener('resize',onRs);
  SHEETCLEAN=()=>{removeEventListener('pointermove',onMove);removeEventListener('pointerup',onUp);removeEventListener('pointercancel',onUp);removeEventListener('resize',onRs);};
  /* altri controlli */
  list.onmouseover=e=>{const c=e.target.closest('.lcard');if(c&&!isMob())LM.setHover(c.dataset.id);};list.onmouseleave=()=>LM.setHover(null);
  $('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.act)return openDrawer();const g=b.dataset.cat;S.cats.has(g)?S.cats.delete(g):S.cats.add(g);redraw(true);};
  $('#fbtn').onclick=openDrawer;
  $('#sort').value=S.sort;$('#sort').onchange=e=>{S.sort=e.target.value;syncList();};
  $('#zin').onclick=()=>LM.zoomBy(1.5);$('#zout').onclick=()=>LM.zoomBy(1/1.5);$('#zfit').onclick=()=>redraw(true);
  $('#areac').onclick=()=>redraw(true);
  const q=$('#q'),sg=$('#sugg'),box=$('#srch');
  const suggest=()=>{const v=norm(q.value.trim());box.classList.toggle('has',!!q.value);if(!v){sg.classList.remove('on');return;}
    const zones={};LOCS.forEach(l=>{const z=l.zone.split(',')[0].trim();zones[z]=(zones[z]||0)+1;});
    const z=Object.entries(zones).filter(([k])=>norm(k).includes(v)).slice(0,3).map(([k,n])=>`<button data-z="${esc(k)}">${IC.pin} ${esc(k)} <small>${n} location</small></button>`);
    const n=LOCS.filter(l=>norm(l.name).includes(v)).slice(0,4).map(l=>`<button data-l="${l.id}">${IC.search} ${esc(l.name)} <small>${esc(l.zone)}</small></button>`);
    sg.innerHTML=z.concat(n).join('');sg.classList.toggle('on',!!(z.length||n.length));};
  q.oninput=()=>{S.q=q.value;suggest();redraw(true);};
  q.onfocus=suggest;q.onkeydown=e=>{if(e.key==='Escape'){sg.classList.remove('on');q.blur();}if(e.key==='Enter'){sg.classList.remove('on');q.blur();}};
  $('#qx').onclick=()=>{q.value='';S.q='';suggest();redraw(true);};
  sg.onclick=e=>{const b=e.target.closest('button');if(!b)return;sg.classList.remove('on');if(b.dataset.z){q.value=b.dataset.z;S.q=b.dataset.z;box.classList.add('has');redraw(true);}else{const l=LOCS.find(x=>x.id===b.dataset.l);if(l){q.value=l.name;S.q=l.name;box.classList.add('has');redraw(true);setTimeout(()=>select(l.id,true),50);}}};
  document.addEventListener('click',S._doc=e=>{if(!e.target.closest('#srch'))sg.classList.remove('on');});
  /* avvio: sheet in basso, poi sale a metà (si capisce subito che è trascinabile) */
  S.sheet='peek';sheet.dataset.st='peek';redraw(true);
  if(!S.intro){S.intro=true;setTimeout(()=>{if(S.sheet==='peek'&&LM)setSheet('half');},700);}else setSheet(S.sheetKeep||'half',false);
  if(S.sel&&LOCS.find(l=>l.id===S.sel)){setTimeout(()=>select(S.sel,true),300);}
}
function openDrawer(){
  if(!drawerEl){scrimEl=document.createElement('div');scrimEl.className='scrim';drawerEl=document.createElement('aside');drawerEl.className='drawer';drawerEl.setAttribute('role','dialog');drawerEl.setAttribute('aria-label','Filtri');document.body.append(scrimEl,drawerEl);scrimEl.onclick=closeDrawer;
    drawerEl.addEventListener('click',drawerClick);drawerEl.addEventListener('input',e=>{if(e.target.id==='gin'){S.guests=Math.max(0,Math.min(500,+e.target.value||0));S.redraw(true);drawerCount();}});}
  drawerHTML();requestAnimationFrame(()=>{scrimEl.classList.add('on');drawerEl.classList.add('on');});
}
function closeDrawer(){if(!drawerEl)return;scrimEl.classList.remove('on');drawerEl.classList.remove('on');}
function drawerCount(){const b=$('#dcount');if(b)b.textContent='Mostra '+filtered().length+' location';}
function drawerHTML(){
  drawerEl.innerHTML=`<div class="dr-h"><h2>Filtri</h2><button class="dr-x" data-d="close" aria-label="Chiudi">${IC.x}</button></div>
  <div class="dr-b">
   <section><h3>Quanti siete?</h3><div class="step-n"><button data-d="g-" aria-label="Meno invitati">−</button><output id="gout">${S.guests||'Qualsiasi'}</output><button data-d="g+" aria-label="Più invitati">+</button></div>
     <div class="presets">${[20,30,50,80,120,200].map(n=>`<button class="chip ${S.guests===n?'on':''}" data-d="g=${n}">${n}</button>`).join('')}</div></section>
   <section><h3>Tipo di location</h3><div class="presets" style="margin:0">${GROUPS.map(g=>`<button class="chip ${S.cats.has(g)?'on':''}" data-d="c=${g}">${g}</button>`).join('')}</div></section>
   <section><h3>Budget</h3><div class="presets" style="margin:0">${Object.entries(TIERS).map(([k,v])=>`<button class="chip ${S.tiers.has(+k)?'on':''}" data-d="t=${k}">${v}</button>`).join('')}</div></section>
   <section><h3>Atmosfera e servizi</h3><div class="presets" style="margin:0">${TAGS.map(t=>`<button class="chip ${S.tags.has(t)?'on':''}" data-d="a=${esc(t)}">${esc(t)}</button>`).join('')}</div></section>
  </div><div class="dr-f"><button class="lnk" data-d="reset">Azzera</button><button class="btn btn-red" id="dcount" data-d="close"></button></div>`;drawerCount();
}
function drawerClick(e){
  const b=e.target.closest('[data-d]');if(!b)return;const d=b.dataset.d;
  if(d==='close')return closeDrawer();
  if(d==='reset'){S.cats.clear();S.guests=0;S.tiers.clear();S.tags.clear();}
  else if(d==='g+')S.guests=(S.guests||0)+(S.guests>=50?10:5)||10;
  else if(d==='g-')S.guests=Math.max(0,(S.guests||0)-(S.guests>50?10:5));
  else if(d[0]==='g'&&d[1]==='=')S.guests=S.guests===+d.slice(2)?0:+d.slice(2);
  else if(d[0]==='c'){const v=d.slice(2);S.cats.has(v)?S.cats.delete(v):S.cats.add(v);}
  else if(d[0]==='t'){const v=+d.slice(2);S.tiers.has(v)?S.tiers.delete(v):S.tiers.add(v);}
  else if(d[0]==='a'){const v=d.slice(2).replace(/&amp;/g,'&');const t=TAGS.find(x=>x===v||esc(x)===d.slice(2));S.tags.has(t)?S.tags.delete(t):S.tags.add(t);}
  S.area=null;S.redraw(true);drawerHTML();
}
/* ---------- LOCATION DETAIL ---------- */
function detail(id){
  const l=LOCS.find(x=>x.id===id);if(!l)return{html:pagehead('404','Location non trovata','')+`<div class="wrap sec"><a class="btn btn-red" href="#locations">Vedi tutte le location</a></div>`+footer()};
  const sim=LOCS.filter(x=>x.id!==l.id&&(group(x)===group(l)||x.zone.split(',')[0]===l.zone.split(',')[0])).sort((a,b)=>Math.hypot(a.lat-l.lat,a.lng-l.lng)-Math.hypot(b.lat-l.lat,b.lng-l.lng)).slice(0,6);
  const price=l.perPerson?`<b>${l.price}</b>`:`<b>${l.price}</b>`;
  const html=`<section class="dhero" style="${coverStyle(l)}" data-i="${esc(ini(l.name))}">${shot(l,'dh-img')}<a class="back" href="#locations">← Tutte le location</a>
   <div class="wrap"><span class="eyebrow on-dark">${esc(l.cat)}</span><h1>${esc(l.name)}</h1>
   <div class="meta">${l.top?'<span class="badge" style="position:static;background:#fff;color:var(--ink);font-size:11px;font-weight:700;padding:5px 10px;border-radius:999px">★ LOCATION TOP</span>':''}<span>${esc(l.zone)}</span>${l.rating?`<span>★ ${dec(l.rating)} (${fmt(l.rev)} recensioni Google)</span>`:''}</div></div></section>
  <div class="wrap dgrid"><div>
    <div class="facts"><div class="fact"><small>Ospiti</small><b>${l.min}–${l.max}</b></div><div class="fact"><small>${l.perPerson?'Da':'Fascia'}</small>${price}${l.perPerson?'<small style="text-transform:none;letter-spacing:0">a persona</small>':''}</div><div class="fact"><small>Zona</small><b style="font-size:15px">${esc(l.zone.split(',')[0])}</b></div></div>
    <h2 style="font-size:26px">Cosa trovi</h2>
    <ul class="incl">${l.tags.map(t=>`<li>${esc(t)}</li>`).join('')||'<li>Dettagli su richiesta</li>'}</ul>
    <div class="urlbox"><div><small>Indirizzo</small><b>${esc(l.addr||l.zone)}</b><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((l.addr||l.name)+' Milano')}" target="_blank" rel="noopener">Apri su Google Maps ↗</a></div><div><small>URL della scheda (invariato)</small><b class="mono">${home_url(l)}</b><a href="${l.href}" target="_blank" rel="noopener">Vedi la scheda attuale ↗</a></div></div>
    <div class="note">Foto, video e dettagli completi della location sono sulla scheda attuale. Il planner può inviarti altro materiale e verificare la disponibilità per la tua data.</div>
    <h2 style="font-size:26px;margin-top:34px">Dove si trova</h2><div class="mini" id="mini"></div>
   </div>
   <aside class="side" id="side"><h2>Verifica la disponibilità</h2><p style="color:var(--muted);font-size:14px">Gratis e senza impegno. Ti ricontattiamo noi con data e prezzo.</p>
    <form class="form" id="reqf" novalidate><div class="two"><div class="fld"><label for="d1">Data</label><input id="d1" type="date"></div><div class="fld"><label for="g1">Invitati</label><input id="g1" type="number" inputmode="numeric" min="${l.min}" max="${l.max}" placeholder="${l.min}–${l.max}"></div></div>
     <div class="fld"><label for="n1">Nome</label><input id="n1" autocomplete="name" placeholder="Il tuo nome"></div>
     <div class="fld" id="pf"><label for="p1">Telefono o WhatsApp</label><input id="p1" type="tel" inputmode="tel" autocomplete="tel" placeholder="+39 ..."><span class="err">Inserisci un numero a cui possiamo scriverti.</span></div>
     <label class="consent"><input type="checkbox" id="c1"> Acconsento al trattamento dei dati per essere ricontattato.</label>
     <button class="btn btn-red" type="submit">Richiedi disponibilità ${IC.arr}</button></form></aside></div>
   <section class="sec mist"><div class="wrap"><div class="sec-h"><span class="eyebrow">Ti potrebbe piacere</span><h2>Altre location <em class="hl">vicine.</em></h2></div><div class="hscroll">${sim.map(x=>card(x)).join('')}</div></div></section>${footer()}`;
  return{html,after(){
    const m=new KMap($('#mini'),{interactive:false});m.cx=l.lng;m.cy=l.lat;m.k=34000;m.setItems([l]);m.setSelected(l.id,false);m.invalidate();DM=m;
    $('#reqf').onsubmit=e=>{e.preventDefault();const p=$('#p1').value.trim();const ok=p.replace(/\D/g,'').length>=6&&$('#c1').checked;$('#pf').classList.toggle('bad',p.replace(/\D/g,'').length<6);if(!ok){if(p.replace(/\D/g,'').length>=6)$('#c1').focus();return;}
      $('#side').innerHTML=`<div class="ok-box"><h3>Richiesta ricevuta</h3><p>Grazie ${esc($('#n1')?.value||'')}. Un event planner ti scrive per confermare la disponibilità di ${esc(l.name)}.</p><a class="btn btn-dark btn-sm" href="#locations">Continua a esplorare</a></div>`;};
  },leave(){if(DM){DM.destroy();DM=null;}}};
}
let DM=null;
/* ---------- WIZARD (richiesta guidata) ---------- */
const WZ={step:0,ans:{vibes:new Set()},preset:null,done:false};
const STEPS=[
 {k:'occ',t:'Che festa stai organizzando?',s:'Scegli l’occasione più vicina alla tua.',o:['Compleanno','Diciottesimo','Laurea','Addio al nubilato o celibato','Anniversario','Altro']},
 {k:'guests',t:'Quanti siete, più o meno?',s:'Un’idea basta: la affiniamo insieme.',o:['10–20','20–40','40–80','Più di 80'],c:'c2'},
 {k:'when',t:'Quando?',s:'Anche una data approssimativa ci aiuta a verificare le disponibilità.',date:true},
 {k:'vibes',t:'Che atmosfera cerchi?',s:'Puoi sceglierne più di una.',multi:true,o:['Lounge e cocktail','Disco e DJ set','Cena seduti','Piscina e giardino','Terrazza','Sala tutta per noi']},
 {k:'budget',t:'Che budget hai in mente a persona?',s:'Serve a proporti solo location in linea con te.',o:['Fino a 20 €','20–30 €','30–50 €','Oltre 50 €','Non lo so ancora'],c:'c2'},
 {k:'contact',t:'Dove ti scriviamo?',s:'Un event planner ti contatta con le proposte. Nessun costo, nessun impegno.',contact:true}];
function wizard(){
  if(WZ.preset){WZ.done=false;WZ.ans.occ=WZ.preset;WZ.preset=null;if(WZ.step===0)WZ.step=1;}
  return{html:`<div class="wrap" id="wzroot"></div>`,after(){wzRender();}};
}
function wzRender(){
  const root=$('#wzroot');if(!root)return;
  if(WZ.done){const m=matches();root.innerHTML=`<div class="wz" style="padding-bottom:60px"><div class="ok-box"><span class="eyebrow" style="color:#0F6B42">Richiesta inviata (demo)</span><h3 style="font-size:28px">Grazie${WZ.ans.name?', '+esc(WZ.ans.name.split(' ')[0]):''}. Ci siamo.</h3><p>Un event planner ti scrive su WhatsApp con le proposte. Intanto, ecco da dove potremmo partire.</p></div>
   <h2 style="font-size:26px;margin:34px 0 16px">Location in linea con la tua richiesta</h2><div class="grid3" style="grid-template-columns:1fr">${m.map(l=>card(l)).join('')}</div>
   <div style="display:flex;gap:12px;margin-top:26px;flex-wrap:wrap"><a class="btn btn-red" href="#locations">Esplora tutte le location</a><button class="btn btn-line" id="again">Nuova richiesta</button></div></div>`;
   $('#again').onclick=()=>{WZ.done=false;WZ.step=0;WZ.ans={vibes:new Set()};wzRender();};scrollTo({top:0});return;}
  const s=STEPS[WZ.step],a=WZ.ans,n=STEPS.length;
  let body='';
  if(s.o)body=`<div class="opts ${s.c||''}" role="${s.multi?'group':'radiogroup'}">${s.o.map(o=>{const on=s.multi?a.vibes.has(o):a[s.k]===o;return `<button class="opt ${on?'on':''}" data-o="${esc(o)}" aria-pressed="${on}">${esc(o)}</button>`;}).join('')}</div>`;
  if(s.date)body=`<div class="fld"><label for="wd">Data dell’evento</label><input id="wd" type="date" value="${a.date||''}"></div><div class="opts" style="margin-top:12px"><button class="opt ${a.when==='nd'?'on':''}" data-o="nd">Non ho ancora una data</button></div>`;
  if(s.contact)body=`<form class="form" id="wf" novalidate><div class="fld"><label for="wn">Nome</label><input id="wn" autocomplete="name" value="${esc(a.name||'')}" placeholder="Come ti chiami?"></div><div class="fld" id="wpf"><label for="wp">WhatsApp o telefono</label><input id="wp" type="tel" inputmode="tel" autocomplete="tel" value="${esc(a.phone||'')}" placeholder="+39 ..."><span class="err">Inserisci un numero valido.</span></div><div class="fld"><label for="we">Email (facoltativa)</label><input id="we" type="email" autocomplete="email" value="${esc(a.email||'')}"></div><label class="consent"><input type="checkbox" id="wc" ${a.consent?'checked':''}> Acconsento al trattamento dei dati per essere ricontattato dal team Keyday.</label></form>`;
  const last=WZ.step===n-1;
  root.innerHTML=`<div class="wz"><div class="wz-top"><button class="wz-back" id="wb" aria-label="Indietro" ${WZ.step?'':'disabled'}>←</button><div class="bar" role="progressbar" aria-valuenow="${WZ.step+1}" aria-valuemin="1" aria-valuemax="${n}"><i style="width:${(WZ.step+1)/n*100}%"></i></div><span style="font-size:13px;color:var(--muted)">${WZ.step+1}/${n}</span></div>
   <h2>${s.t}</h2><p class="sub">${s.s}</p>${body}</div>
   <div class="wz-foot"><div class="in"><span>${last?'Gratis e senza impegno':'Puoi cambiare risposta quando vuoi'}</span><button class="btn btn-red" id="wn1">${last?'Invia la richiesta':'Continua'} ${IC.arr}</button></div></div>`;
  const next=()=>{if(last){const p=($('#wp').value||'').replace(/\D/g,'');a.name=$('#wn').value;a.phone=$('#wp').value;a.email=$('#we').value;a.consent=$('#wc').checked;$('#wpf').classList.toggle('bad',p.length<6);if(p.length<6){$('#wp').focus();return;}if(!a.consent){$('#wc').focus();return;}WZ.done=true;}else WZ.step++;wzRender();scrollTo({top:0});};
  $('#wn1').onclick=next;$('#wb').onclick=()=>{if(WZ.step){WZ.step--;wzRender();}};
  $$('.opt',root).forEach(b=>b.onclick=()=>{const v=b.dataset.o;if(s.date){a.when=a.when==='nd'?'':'nd';wzRender();return;}if(s.multi){a.vibes.has(v)?a.vibes.delete(v):a.vibes.add(v);b.classList.toggle('on');b.setAttribute('aria-pressed',a.vibes.has(v));}else{a[s.k]=v;$$('.opt',root).forEach(x=>x.classList.toggle('on',x===b));setTimeout(next,260);}});
  const wd=$('#wd');if(wd)wd.onchange=()=>{a.date=wd.value;a.when='';};
}
function matches(){
  const a=WZ.ans;const rng={'10–20':[10,20],'20–40':[20,40],'40–80':[40,80],'Più di 80':[80,500]}[a.guests];
  const bud={'Fino a 20 €':1,'20–30 €':2,'30–50 €':3,'Oltre 50 €':3}[a.budget];
  const vib=v=>({'Lounge e cocktail':l=>/Lounge/.test(l.cat),'Disco e DJ set':l=>l.cat==='Discoteca'||l.tags.includes('Dj Set')||l.tags.includes('Atmosfera Disco dopocena'),'Cena seduti':l=>/Ristorante/.test(l.cat),'Piscina e giardino':l=>l.cat==='Location estiva'||l.tags.includes('Piscina')||l.tags.includes('Giardino interno'),'Terrazza':l=>l.cat==='Terrazza'||l.tags.includes('Terrazza'),'Sala tutta per noi':l=>/Sala/.test(l.cat)})[v];
  let r=LOCS.filter(l=>(!rng||(l.max>=rng[0]&&l.min<=rng[1]))&&(!bud||l.tier<=bud));
  if(a.vibes.size){const fs=[...a.vibes].map(vib);const rr=r.filter(l=>fs.some(f=>f(l)));if(rr.length)r=rr;}
  return r.sort((x,y)=>(y.top-x.top)||((y.rating||0)-(x.rating||0))).slice(0,3);
}

/* ---------- SERVIZI ---------- */
const V=(n)=>({v:`media/v/${n}.mp4`,p:`media/v/${n}.jpg`});
const SVC=[
 {k:'torte',ic:'cake',t:'Torte',from:'30 €/kg',live:'https://www.keyday.it/servizi/torte/',hook:'Torte che si vedono, e si mangiano.',d:'Dalla chantilly alla torta design, consegnate direttamente in location dai nostri pasticceri partner.',
  vids:[['Torte',V('torte')]],items:[
   ['Torta Ugly','35 €/kg','',['Minimo 2,5 kg (18–20 persone)','Consegna in location inclusa']],
   ['Torta Minimal','35 €/kg','',['Minimo 2,5 kg (18–20 persone)','Consegna in location inclusa']],
   ['Torta Chantilly','30 €/kg','',['Circa 1 kg ogni 8 invitati','Consegna in location inclusa']],
   ['Torta Numero','35 €/kg','Sagomata a numero, per i compleanni tondi.',['Circa 3 kg per due numeri','Consegna in location inclusa']],
   ['Torta Design','50 €/kg','Torta a piani, scenografica.',['Minimo 4–5 kg per i piani','Circa 1 kg ogni 8 invitati']],
   ['Torta Cream Tart','40 €/kg','',['Circa 1 kg ogni 8 invitati','Per due numeri almeno 3 kg']],
   ['Crostata di Frutta','40 €/kg','',['Circa 1 kg ogni 8 invitati','Consegna in location inclusa']],
   ['Torta Millefoglie','30 €/kg','',['Circa 1 kg ogni 8 invitati','Consegna in location inclusa']]],
  notes:['La consegna in location è inclusa.','Ugly e Minimal: ordine minimo 2,5 kg (circa 18–20 persone).','Design: minimo 4–5 kg per realizzare i piani.','Come regola, circa 1 kg ogni 8 invitati.']},
 {k:'musica',ic:'music',t:'Musica e intrattenimento',from:'200 €',live:'https://www.keyday.it/servizi/musica-e-intrattenimento/',hook:'La colonna sonora della tua serata.',d:'DJ, sax, violino, karaoke o un vero showman: scegli chi tiene alta l’energia.',
  vids:[['Deejay',V('dj')],['Sax',V('sax')],['Violino',V('violino')],['Intrattenitore',V('animatore')]],items:[
   ['Deejay','200 €','Un DJ per una festa con ballo, con fasi musicali diverse nel corso della serata.',['Attrezzatura','Playlist personalizzata'],'dj'],
   ['Sax','300 €','Un sassofonista per un tocco raffinato, dal jazz alla musica moderna.',['Accompagnamento musicale dal vivo','Playlist personalizzata'],'sax'],
   ['Violino','200 €','Un violinista per un’atmosfera intima ed elegante.',['Atmosfera esclusiva e raffinata','Playlist personalizzata'],'violino'],
   ['Karaoke','200 €','Karaoke interattivo con i testi proiettati su schermo.',['Microfoni e proiezione dei testi','Playlist personalizzata']],
   ['Showman','250 €','Un intrattenitore che coinvolge gli ospiti con animazione ed energia.',['Coinvolgimento del pubblico','Energia e dinamismo'],'animatore']],
  notes:['Il DJ set copre più fasi e generi, con attrezzatura e playlist personalizzata.','Sax e violino seguono i momenti chiave della festa.','Il karaoke include microfoni e testi su schermo.']},
 {k:'palloncini',ic:'balloon',t:'Allestimento palloncini',from:'30 €',live:'https://www.keyday.it/servizio-allestimento-palloncini/',hook:'Colori, numeri e scenografie.',d:'Una balloon designer ti aiuta a scegliere forme, colori e finiture. Consegna e installazione incluse.',
  vids:[['Allestimenti',V('allestimenti')],['Pareti e archi',V('allestimenti-h')]],items:[
   ['Balloon Numero','70 €','Il numero degli anni, in palloncini.',['Colori a scelta','Consegna e installazione incluse'],'allestimenti'],
   ['Balloon Lettere','20 € cad.','Scrivi nome o frase con le lettere giganti.',['Colori a scelta','Consegna e installazione incluse']],
   ['Balloon Composizione','200 €','Composizione a tema con la balloon designer.',['Pastello, metallizzato o cristallo','Consegna e installazione incluse']],
   ['Balloon Cerchio','350 €','Cerchio di palloncini, scenografico.',['Consegna e installazione incluse']],
   ['Balloon Soffitto','250 €','Palloncini a elio per il soffitto della sala.',['Elio incluso','Consegna e installazione incluse']],
   ['Balloon Parete','500 €','Parete di palloncini di grande effetto.',['Consegna e installazione incluse'],'allestimenti-h']],
  notes:['Finiture pastello, metallizzate o cristallo.','Consulenza gratuita con la balloon designer.','Prezzo finale su preventivo.'],wide:1},
 {k:'foto-video',ic:'camera',t:'Foto e video',from:'100 €',live:'https://www.keyday.it/servizi/foto-video/',hook:'Ogni momento, anche quello che non vedi.',d:'Fotografo, polaroid, photobooth o un reel pronto per i social: scegli come ricordare la festa.',
  vids:[['Polaroid',V('polaroid')]],items:[
   ['Fotografo','180 €','Ritratti, scatti spontanei e foto di gruppo per tutta la festa.',['Foto professionali ad alta qualità','Album digitale personalizzato']],
   ['Photobooth','600 €','Postazione per gli ospiti, fissa o mobile, con accessori e fondali.',['Allestimento con addetto','Foto digitali o stampate sul momento']],
   ['Polaroid','160 €','Foto istantanee in stile vintage, subito tra le mani degli ospiti.',['50 foto istantanee','Copie digitali incluse'],'polaroid'],
   ['Reel personalizzato','100 €','Un videomaker riprende la festa e monta un reel pronto per i social.',['Slow motion e transizioni','Colonna sonora a tua scelta']]],
  notes:['Il fotografo consegna un album digitale in alta definizione.','La polaroid include 50 foto istantanee e la versione digitale.','Il reel è pensato per Instagram, con slow motion e musica a scelta.'],anim:'cam'},
 {k:'chef',ic:'chef',t:'Chef privato gourmet',from:'50 €',live:'https://www.keyday.it/servizi/chef/',hook:'Un menù da ristorante, in casa tua.',d:'Finger food, primo e dessert o degustazione luxury, serviti con personale dedicato.',
  vids:[],anim:'chef',items:[['Finger food (8–10 pezzi)','50 €/pers.'],['Finger + primo + dessert','65 €/pers.'],['Menù Luxury terra','80 €/pers.'],['Menù Luxury mare','90 €/pers.'],['Mise en place completa','10 €/pers.']],
  notes:['Prezzi calcolati per 15 persone.','Lo chef illustra ogni piatto, con aiuto chef, pane e grissini.','Possibile degustazione di vini con sommelier.']},
 {k:'fuochi',ic:'fire',t:'Fuochi d’artificio',from:'65 €',live:'https://www.keyday.it/servizi/spettacoli-pirotecnici/',hook:'Il finale che si vede da lontano.',d:'Batterie pronte all’uso, senza patentino. Ti spieghiamo noi come accenderle (o lo facciamo noi).',
  vids:[['Imperial',V('fuochi-imperial')],['Storm Color',V('fuochi-storm')],['Glitter Show',V('glitter')]],items:[['Red Blue · 19 lanci','65 €'],['Tropea · 36 lanci','70 €'],['Golder · 19 lanci','90 €'],['Storm Color · 100 lanci','115 €'],['Blue & Pink · 100 lanci','180 €'],['Imperial · 150 lanci','280 €'],['Glitter Show · 100 lanci, 3 min','400 €']],
  notes:['Istruzioni di accensione e smaltimento incluse.','Facoltativo: allestimento, accensione e bonifica da parte di un nostro addetto (130 €).']},
 {k:'limousine',ic:'car',t:'Limousine',from:'170 €',live:'https://www.keyday.it/servizi/limousine/',hook:'Arrivare è già parte della festa.',d:'Lincoln Town Car da 8 posti, con prosecco per il primo brindisi, luci e impianto audio.',
  vids:[['A bordo',V('limousine')],['L’arrivo',V('limousine-h')]],wide:1,items:[['Singola tratta (andata o ritorno)','da 170 €'],['Andata + ritorno','su richiesta'],['Aperitivo a bordo','su preventivo']],
  notes:['5 vetture Lincoln Town Car, 8 posti ciascuna.','Poltrone in pelle, vetri oscurati, specchi per i selfie.','Operatore di trasporto di lusso da oltre 20 anni.']},
 {k:'makeup',ic:'spark',t:'Make-up artist',from:'150 €',live:'https://www.keyday.it/make-up-artist/',hook:'Arriva alla festa nel tuo momento migliore.',d:'Una truccatrice professionista a casa tua o nel luogo della festa, dal look scenografico al naturale.',
  vids:[],anim:'mk',items:[['Make-up (circa 1h30)','150 €'],['Mom & Daughter','pacchetto'],['Me & my Bff','pacchetto'],['Bride to be & Bridesmaids','pacchetto']],
  notes:['Prima del servizio la truccatrice ti scrive per capire i tuoi gusti.','Il prezzo può variare in base alle richieste specifiche.']}
];
const ANIM={
 cam:`<svg viewBox="0 0 200 200" class="an"><rect x="38" y="70" width="124" height="86" rx="14" fill="#252A33"/><rect x="72" y="56" width="40" height="20" rx="6" fill="#252A33"/><circle cx="100" cy="112" r="30" fill="#14171C" stroke="#fff" stroke-width="4"/><circle cx="100" cy="112" r="16" fill="#EF424C" class="lens"/><circle cx="148" cy="84" r="5" fill="#EF424C"/><g class="flash"><path d="M100 20v22M64 34l12 16M136 34l-12 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></svg>`,
 chef:`<svg viewBox="0 0 200 200" class="an"><ellipse cx="100" cy="152" rx="70" ry="12" fill="#14171C" opacity=".35"/><circle cx="100" cy="130" r="52" fill="#fff"/><circle cx="100" cy="130" r="38" fill="#F5F3F2"/><g class="cl"><path d="M48 118a52 46 0 01104 0z" fill="#C9CED6" stroke="#fff" stroke-width="3"/><circle cx="100" cy="68" r="7" fill="#fff"/></g><g class="steam" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"><path d="M78 100c-8-10 8-14 0-26"/><path d="M100 96c-8-10 8-14 0-26" style="animation-delay:.4s"/><path d="M122 100c-8-10 8-14 0-26" style="animation-delay:.8s"/></g><g class="spk" fill="#EF424C"><circle cx="40" cy="60" r="4"/><circle cx="164" cy="50" r="5"/><circle cx="150" cy="100" r="3"/></g></svg>`,
 mk:`<svg viewBox="0 0 200 200" class="an"><circle cx="100" cy="104" r="62" fill="#fff"/><circle cx="100" cy="104" r="54" fill="#F5F3F2"/><g class="lip"><rect x="76" y="90" width="48" height="20" rx="6" fill="#EF424C"/><rect x="70" y="106" width="60" height="38" rx="5" fill="#252A33"/><rect x="70" y="106" width="60" height="8" fill="#14171C"/></g><g class="br"><path d="M150 40l-34 40" stroke="#C9CED6" stroke-width="7" stroke-linecap="round"/><ellipse cx="112" cy="86" rx="10" ry="7" transform="rotate(-50 112 86)" fill="#EF424C"/></g><g class="spk" fill="#EF424C"><circle cx="36" cy="70" r="4"/><circle cx="168" cy="132" r="5"/><circle cx="48" cy="150" r="3"/></g></svg>`
};
function mediaFor(s,vi){const v=s.vids[vi||0];if(v)return `<video class="lv" data-lv muted loop playsinline preload="metadata" poster="${v[1].p}" aria-label="${esc(v[0])}"><source src="${v[1].v}" type="video/mp4"></video>`;
  return `<div class="anim">${ANIM[s.anim]||''}<span class="ai">Animazione</span></div>`;}
function svcTile(s){return `<a class="sv" href="#servizio-${s.k}"><div class="sv-m">${mediaFor(s,0)}</div><div class="sv-b"><span class="ic">${svg(s.ic,20)}</span><div><h3>${s.t}</h3><small>da <b>${s.from}</b></small></div><span class="go">${IC.arr}</span></div></a>`;}
function servizi(){
  return{html:pagehead('Servizi','Tutto quello che <em class="hl">serve alla tua festa.</em>','Torte, musica, palloncini, foto, chef, fuochi, limousine, make-up: li aggiungi alla richiesta e li coordiniamo noi con la location.')+
  `<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Servizi extra</span><h2>Componi la tua <em class="hl">festa.</em></h2></div><div class="svh big rv">${SVC.map(s=>svcTile(s)).join('')}</div>
   <p class="note" style="margin-top:22px">I video sono i nostri servizi in azione. Dove non abbiamo ancora riprese (chef e make-up, foto e video) trovi un’animazione illustrativa. I prezzi sono quelli attuali del sito Keyday.</p></div></section>
   <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Come si aggiungono</span><h2>Un’unica richiesta, <em class="hl">zero giri.</em></h2></div>
   <div class="steps"><div class="step rv"><h3>Scegli i servizi</h3><p>Li aggiungi quando vuoi: anche dopo aver scelto la location.</p></div><div class="step rv"><h3>Parli col planner</h3><p>Ti conferma disponibilità, orari e prezzo finale.</p></div><div class="step rv"><h3>Noi coordiniamo</h3><p>Fornitori, orari e accessi in location: pensiamo noi a tutto.</p></div></div></div></section>${cta('Aggiungi i servizi alla tua festa.')}${footer()}`};
}
function pkgMedia(s,it){const vk=it[4];if(vk){const v=V(vk);return `<video class="lv" data-lv muted loop playsinline preload="metadata" poster="${v.p}" aria-label="${esc(it[0])}"><source src="${v.v}" type="video/mp4"></video>`;}return '';}
function servizio(k){
  const s=SVC.find(x=>x.k===k);if(!s)return servizi();
  const others=SVC.filter(x=>x!==s);
  const rich=Array.isArray(s.items[0])&&s.items[0].length>2;
  const vids=s.vids.length?`<div class="vcards n${s.vids.length}${s.wide?' w':''}">${s.vids.map((v,i)=>`<figure><div class="vc">${mediaFor(s,i)}</div><figcaption>${esc(v[0])}</figcaption></figure>`).join('')}</div>`:`<div class="vcards n1"><figure><div class="vc">${mediaFor(s,0)}</div></figure></div>`;
  const pk=rich?`<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Scopri i pacchetti KEYDAY PRO</span><h2>Scegli cosa <em class="hl">aggiungere.</em></h2></div>
    <div class="pkn rv" role="tablist">${s.items.map((it,i)=>`<button type="button" class="pkb" data-go="pk${i}">${esc(it[0])}</button>`).join('')}</div>
    <div class="pks">${s.items.map((it,i)=>{const m=pkgMedia(s,it);return `<article class="pk rv${m?' hasm':''}" id="pk${i}"><div class="pk-b"><div class="pk-h"><h3>${esc(it[0])}</h3><b class="pk-p">${esc(it[1])}</b></div>${it[2]?`<p>${esc(it[2])}</p>`:''}<ul class="incl">${(it[3]||[]).map(n=>`<li>${esc(n)}</li>`).join('')}</ul><button type="button" class="btn btn-line btn-sm" data-go="sside">Richiedi ${esc(it[0])}</button></div>${m?`<div class="pk-m">${m}</div>`:''}</article>`}).join('')}</div>
    <ul class="incl rv" style="margin-top:22px">${s.notes.map(n=>`<li>${n}</li>`).join('')}</ul></div></section>`:'';
  const old=!rich?`<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Cosa puoi scegliere</span><h2>Opzioni e <em class="hl">prezzi.</em></h2></div>
     <ul class="plist rv">${s.items.map(([a,b])=>`<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
     <ul class="incl rv" style="margin-top:22px">${s.notes.map(n=>`<li>${n}</li>`).join('')}</ul></div></section>`:'';
  return{html:`<section class="svh-hero"><div class="wrap"><div class="svh-t"><a class="back" href="#servizi">← Torna alla pagina Servizi</a><span class="eyebrow on-dark">${ebp('Servizio Keyday')}</span><h1>${s.t}</h1><p class="lead">${s.hook} ${s.d}</p>
    <div class="price-tag"><small>da</small><b>${s.from}</b></div><div class="row" style="margin-top:22px"><button type="button" class="btn btn-red" data-go="sside">Aggiungilo alla tua festa ${IC.arr}</button><a class="btn btn-ghost" href="${s.live}" target="_blank" rel="noopener">Pagina attuale ↗</a></div></div>${vids}</div></section>
   ${pk}${old}
   <section class="sec ${rich?'mist':''}"><div class="wrap" style="max-width:640px"><aside class="side rv" id="sside"><h2>Richiedi ${esc(s.t.toLowerCase())}</h2><p style="color:var(--muted);font-size:14px">Gratis e senza impegno: il planner ti scrive con disponibilità e prezzo. Preferisci parlare? <a href="tel:+393496873628"><b>+39 349 6873 628</b></a> · <a href="${WA}" target="_blank" rel="noopener"><b>WhatsApp</b></a></p>
     <form class="form" id="sf" novalidate><div class="two"><div class="fld"><label for="sd">Data festa</label><input id="sd" type="date"></div><div class="fld"><label for="sg">Invitati</label><input id="sg" type="number" inputmode="numeric" placeholder="Es. 40"></div></div>
     ${rich?`<div class="fld"><label for="sk">Cosa ti interessa</label><select id="sk"><option>Non lo so ancora</option>${s.items.map(it=>`<option>${esc(it[0])} · ${esc(it[1])}</option>`).join('')}</select></div>`:''}
     <div class="fld"><label for="sn">Nome</label><input id="sn" autocomplete="name" placeholder="Il tuo nome"></div><div class="fld" id="spf"><label for="sp">Telefono o WhatsApp</label><input id="sp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+39 ..."><span class="err">Inserisci un numero a cui possiamo scriverti.</span></div>
     <label class="consent"><input type="checkbox" id="sc"> Acconsento al trattamento dei dati per essere ricontattato.</label><button class="btn btn-red" type="submit">Richiedi ${esc(s.t.toLowerCase())} ${IC.arr}</button></form></aside></div></section>
   <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Altri servizi</span><h2>Completa la <em class="hl">festa.</em></h2></div><a class="btn btn-line btn-sm" href="#servizi">Torna ai servizi</a></div><div class="hscroll svs">${others.map(x=>svcTile(x)).join('')}</div></div></section>${footer()}`,
   after(){document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const t=document.getElementById(b.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});
     $('#sf').onsubmit=e=>{e.preventDefault();const p=$('#sp').value.replace(/\D/g,'');$('#spf').classList.toggle('bad',p.length<6);if(p.length<6){$('#sp').focus();return;}if(!$('#sc').checked){$('#sc').focus();return;}
     $('#sside').innerHTML=`<div class="ok-box"><h3>Richiesta ricevuta (demo)</h3><p>Grazie${$('#sn')&&$('#sn').value?' '+esc($('#sn').value):''}. Il planner ti scrive per confermare ${esc(s.t.toLowerCase())}.</p><a class="btn btn-dark btn-sm" href="#servizi">Altri servizi</a></div>`;};}};
}

/* ---------- COME FUNZIONA (timeline animata) ---------- */
const ILL=[
 `<svg viewBox="0 0 320 200"><rect x="106" y="8" width="108" height="184" rx="18" fill="#252A33"/><rect x="114" y="22" width="92" height="156" rx="10" fill="#fff"/><rect x="122" y="32" width="76" height="6" rx="3" fill="#E7E3E1"/><rect x="122" y="32" width="76" height="6" rx="3" fill="#EF424C" class="grow"/>
  <g class="pop d1"><rect x="122" y="52" width="76" height="22" rx="11" fill="#F5F3F2"/><text x="160" y="67" text-anchor="middle" font-size="10" font-weight="600" fill="#252A33">Compleanno</text></g>
  <g class="pop d2"><rect x="122" y="82" width="76" height="22" rx="11" fill="#EF424C"/><text x="160" y="97" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">40 invitati</text></g>
  <g class="pop d3"><rect x="122" y="112" width="76" height="22" rx="11" fill="#F5F3F2"/><text x="160" y="127" text-anchor="middle" font-size="10" font-weight="600" fill="#252A33">Sabato sera</text></g>
  <rect class="pop d4 pulse" x="122" y="146" width="76" height="22" rx="11" fill="#252A33"/><text class="pop d4" x="160" y="161" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Invia</text>
  <g class="pop d2" transform="translate(40 40)"><circle r="20" fill="#EF424C"/><path d="M-8 0l5 5 11-11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="pop d4"><text x="262" y="64" font-size="34">⏱</text><text x="262" y="92" font-size="11" font-weight="700" fill="#252A33" text-anchor="middle" transform="translate(12 0)">2 minuti</text></g></svg>`,
 `<svg viewBox="0 0 320 200"><g class="slide d1"><circle cx="40" cy="48" r="17" fill="#EF424C"/><text x="40" y="54" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">Y</text><rect x="64" y="28" width="170" height="40" rx="14" fill="#fff"/><text x="76" y="52" font-size="11" font-weight="600" fill="#252A33">Ciao! Sono il tuo planner Keyday</text></g>
  <g class="slide d2"><rect x="96" y="82" width="190" height="40" rx="14" fill="#EF424C"/><text x="108" y="106" font-size="11" font-weight="600" fill="#fff">Cerco qualcosa di lounge 🍸</text></g>
  <g class="slide d3"><rect x="64" y="136" width="150" height="40" rx="14" fill="#fff"/><text x="76" y="160" font-size="11" font-weight="600" fill="#252A33">Ho 3 idee per te ✨</text></g>
  <g class="dots"><circle cx="248" cy="156" r="4" fill="#252A33"/><circle cx="262" cy="156" r="4" fill="#252A33"/><circle cx="276" cy="156" r="4" fill="#252A33"/></g></svg>`,
 `<svg viewBox="0 0 320 200"><rect x="12" y="10" width="296" height="180" rx="16" fill="#E7E3E1"/><path d="M12 120L120 90 190 130 308 70M60 10l50 180M200 10l-40 180" stroke="#fff" stroke-width="8" fill="none" opacity=".9"/><rect x="214" y="40" width="60" height="34" rx="8" fill="#BFD9C8"/>
  <g class="drop d1"><path d="M90 74c0-12 18-12 18 0 0 9-9 18-9 18s-9-9-9-18z" fill="#EF424C"/></g><g class="drop d2"><path d="M160 104c0-12 18-12 18 0 0 9-9 18-9 18s-9-9-9-18z" fill="#EF424C"/></g><g class="drop d3"><path d="M234 90c0-12 18-12 18 0 0 9-9 18-9 18s-9-9-9-18z" fill="#EF424C"/></g>
  <g class="slide d3"><rect x="28" y="140" width="120" height="40" rx="12" fill="#fff"/><text x="40" y="158" font-size="10" font-weight="700" fill="#252A33">B42 · Bocconi</text><text x="40" y="172" font-size="9" fill="#EF424C" font-weight="700">★ 4,9 · da €15</text></g><g class="slide d4"><rect x="158" y="140" width="136" height="40" rx="12" fill="#fff"/><text x="170" y="158" font-size="10" font-weight="700" fill="#252A33">Porter House</text><text x="170" y="172" font-size="9" fill="#EF424C" font-weight="700">★ 4,4 · da €23</text></g></svg>`,
 `<svg viewBox="0 0 320 200"><rect x="70" y="24" width="180" height="156" rx="16" fill="#fff"/><rect x="70" y="24" width="180" height="38" rx="16" fill="#EF424C"/><rect x="70" y="44" width="180" height="18" fill="#EF424C"/><text x="160" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">SABATO</text>
  <g fill="#E7E3E1">${[0,1,2,3,4,5].map(i=>[0,1,2].map(j=>`<circle cx="${96+i*26}" cy="${86+j*28}" r="5"/>`).join('')).join('')}</g><circle class="pulse2" cx="174" cy="114" r="14" fill="none" stroke="#EF424C" stroke-width="3"/><circle cx="174" cy="114" r="9" fill="#EF424C"/>
  <g class="pop d2" transform="translate(252 40)"><circle r="22" fill="#252A33"/><path d="M-9 0l6 6 12-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="slide d3"><rect x="30" y="150" width="96" height="30" rx="15" fill="#252A33"/><text x="78" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Visita gratis</text></g></svg>`,
 `<svg viewBox="0 0 320 200"><g class="gl l"><path d="M96 70h46l-8 52a15 15 0 01-30 0z" fill="#fff" opacity=".95"/><rect x="113" y="130" width="12" height="34" fill="#fff"/><rect x="98" y="164" width="42" height="7" rx="3" fill="#fff"/><path d="M104 82h30l-3 26a12 12 0 01-24 0z" fill="#EF424C" opacity=".8"/></g>
  <g class="gl r"><path d="M178 70h46l-8 52a15 15 0 01-30 0z" fill="#fff" opacity=".95"/><rect x="195" y="130" width="12" height="34" fill="#fff"/><rect x="180" y="164" width="42" height="7" rx="3" fill="#fff"/><path d="M186 82h30l-3 26a12 12 0 01-24 0z" fill="#EF424C" opacity=".8"/></g>
  <g class="burst">${[[160,50,-60,-50,'#EF424C'],[160,50,0,-70,'#fff'],[160,50,60,-50,'#EF424C'],[160,50,-90,-10,'#fff'],[160,50,90,-10,'#fff'],[160,50,-35,-80,'#fff'],[160,50,35,-80,'#EF424C']].map(([x,y,dx,dy,c],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?4:5}" fill="${c}" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${.9+i*.04}s"/>`).join('')}</g></svg>`];
const STEPS5=[['Raccontaci la tua festa','Occasione, invitati, data: due minuti di chat guidata.','1','Chat guidata',['Occasione','Invitati','Data']],
 ['Un planner ti scrive','Una persona vera, di solito su WhatsApp, affina la ricerca con te.','2','Planner dedicato',['WhatsApp','Gratis']],
 ['Ricevi le location giuste','Proposte con disponibilità verificata e prezzi chiari.','3','Su misura',['Prezzi chiari','Disponibilità']],
 ['Visita, se vuoi','Il sopralluogo è gratuito: scegli dopo aver visto.','4','Zero rischi',['Gratis','Quando vuoi']],
 ['Festeggia','Confermi con un acconto: al resto pensiamo noi.','5','Tu ti diverti',['Acconto 30%','Coordinamento']]];
function comeFunziona(){
  return{html:`<section class="ph cf-hero"><div class="wrap"><span class="eyebrow on-dark">${ebp('Come funziona')}</span><h1>Cinque passi, <em class="hl">zero pensieri.</em></h1><p>Dalla prima idea al brindisi: ti accompagniamo noi.</p>
   <div class="cf-stats"><div><b data-n="2">0</b><small>minuti per la richiesta</small></div><div><b data-n="24" data-s="h">0</b><small>per le prime proposte</small></div><div><b data-n="0" data-s=" €">0</b><small>per chi festeggia</small></div></div></div></section>
   <section class="sec"><div class="wrap"><div class="tl" id="tl"><div class="tl-line"><i id="tlp"></i></div>
   ${STEPS5.map(([t,p,n,lab,ch],i)=>`<article class="ts ${i%2?'alt':''}" data-i="${i}"><div class="ts-n"><span>${n}</span></div><div class="ts-t"><span class="eyebrow">${lab}</span><h2>${t}</h2><p>${p}</p><div class="tags">${ch.map(c=>`<span class="tag">${c}</span>`).join('')}</div></div><div class="ts-i ill i${i}">${ILL[i]}</div></article>`).join('')}</div>
   <div style="text-align:center;margin-top:20px"><a class="btn btn-red" href="#richiedi">Inizia la tua richiesta ${IC.arr}</a></div></div></section>
   <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Cosa ci guadagni</span><h2>Con Keyday, <em class="hl">senza pensieri.</em></h2></div>
   <div class="ben rv">${[['pin','Location testate','Le abbiamo visitate noi: 53 spazi in tutta Milano.'],['chat','Un planner vero','Risponde su WhatsApp, anche la sera.'],['tag','Prezzi chiari','Quello che vedi è quello che paghi.'],['shield','Nessun rischio','Sopralluogo gratis, acconto solo quando confermi.']].map(([i,t,p])=>`<div><span class="ic">${bic(i)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
   <section class="sec"><div class="wrap"><div class="sec-h"><span class="eyebrow">Domande frequenti</span><h2>Tutto <em class="hl">chiaro.</em></h2></div>${faqHTML()}</div></section>${cta()}${footer()}`,
   after(){
    const tl=$('#tl'),prog=$('#tlp'),steps=$$('.ts');
    const upd=()=>{const r=tl.getBoundingClientRect(),vh=innerHeight;const p=Math.max(0,Math.min(1,(vh*.55-r.top)/r.height));prog.style.height=(p*100).toFixed(1)+'%';
      steps.forEach(s=>{const b=s.getBoundingClientRect();s.classList.toggle('on',b.top<vh*.6);if(b.top<vh*.85)s.classList.add('in');});};
    upd();S._sc=upd;addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
    setTimeout(()=>steps.forEach(s=>s.classList.add('in')),6000);
    $$('.cf-stats b').forEach(b=>{const n=+b.dataset.n,s=b.dataset.s||'';let t0=null;const f=t=>{if(!t0)t0=t;const p=Math.min(1,(t-t0)/900);b.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);});
   },leave(){removeEventListener('scroll',S._sc);removeEventListener('resize',S._sc);}};
}
const BI={pin:'M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',chat:'M4 5h16v11H9l-5 4zM8 10h8M8 13h5',tag:'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5'};
const bic=k=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${BI[k]}"/></svg>`;

/* ---------- VIDEO / EVENTI ---------- */
const CH='https://www.youtube.com/@KeydayMilano',IG='https://www.instagram.com/keyday.it/';
const PL={private:['PLJuPS7detE6-zdkybZxxs-Ba4CoMmONad','Organizzazione feste private a Milano','80+ location e servizi esclusivi'],
 tema:['PLJuPS7detE69vhZoIcY1laI-BRa7Lyqfa','Feste a tema e party esclusivi','Anni ’90, anni ’20, Miami Vice e tram storici'],
 discoteca:['PLJuPS7detE685DilU3R5kd9IQKlfARYHd','Disco party Milano','Feste in discoteca per grandi gruppi'],
 dinner:['PLJuPS7detE68p4uh2O_-Rsyg-1U-y0vg6','Dinner show e serate','Cena, spettacolo e DJ set'],
 estate:['PLJuPS7detE6-taoe0M8hB-kQSVQjn4Qrc','Feste estive e pool party','Piscine, giardini e serate all’aperto']};
const THEMES=[
 {k:'private',t:'Feste private',lead:'Dal loft intimo alla sala per 200 persone: le feste private che organizziamo ogni settimana.',vids:['VAx0VKPM0wo','R736ahkaJqY','uPyVDav6xVA','uO5iWCbuEYc'],f:l=>/Sala|Lounge/.test(l.cat),blog:'Location e spazi'},
 {k:'tema',t:'Feste a tema',lead:'Parrucche anni ’90, atmosfere proibizioniste, un tram storico tutto per voi: la festa diventa un’esperienza.',vids:['1LDO7T3idzk','-CJZGZRDUT4','BN4VTAGbM0U','qyBY-57AhnI'],f:l=>/Ristorante|Discoteca/.test(l.cat),blog:'Capodanno e feste'},
 {k:'discoteca',t:'Disco party',lead:'Console DJ, pista e luci: le serate in discoteca per i gruppi più numerosi.',vids:['rD0tMGgAQaU','R736ahkaJqY','20m60VvlFVo'],f:l=>l.cat==='Discoteca'||l.tags.includes('Dj Set'),blog:'Servizi e intrattenimento'},
 {k:'dinner',t:'Dinner show',lead:'Cena, spettacolo e musica dal vivo: la serata completa, senza dover organizzare nulla.',vids:['emnAaXXemv8','s1VKrFHR1SM','5NEFAlqTxGw'],f:l=>/Ristorante/.test(l.cat),blog:'Servizi e intrattenimento'},
 {k:'estate',t:'Feste estive e pool party',lead:'Piscine, giardini e terrazze: quando fa caldo, la festa si sposta all’aperto.',vids:['kxHvOEkQpz4','YiGCwe1qlnY','20m60VvlFVo','VRBmxQdSCZ0'],f:l=>l.cat==='Location estiva'||l.cat==='Terrazza'||l.tags.includes('Piscina'),blog:'Location e spazi'}];
const TARGETS={'18esimi':{t:'18esimi',lead:'Il diciottesimo si festeggia una volta sola: locali pensati per i ragazzi, DJ set e prezzi chiari.',f:l=>l.tier<=2&&(l.min<=30||l.cat==='Discoteca'||/Lounge/.test(l.cat)),tag:'18 anni',ages:'18 anni'},
 'lauree':{t:'Lauree',lead:'Brindisi, cena o festa con gli amici: dalla laurea con 20 € a serate più scenografiche.',f:l=>/Lounge|Ristorante|Sala/.test(l.cat),tag:'Laurea',ages:'Lauree'},
 '30-40':{t:'30 e 40 anni',lead:'Sushi e karaoke, feste a tema, cene con DJ set: i grandi traguardi, con più stile.',f:l=>/Ristorante|Lounge|Terrazza/.test(l.cat),tag:'30-60 anni',ages:'30 · 40 anni'},
 '50-60':{t:'50 e 60 anni',lead:'Serate eleganti, a tema o in terrazza: la festa di chi ha tanto da celebrare.',f:l=>/Ristorante|Terrazza|Sala/.test(l.cat)&&l.tier>=2,tag:'30-60 anni',ages:'50 · 60 anni'}};
const TMAP={'18esimi':['uO5iWCbuEYc','20m60VvlFVo'],lauree:['5NEFAlqTxGw','VRBmxQdSCZ0','KSaKW_lrIQI'],'30-40':['s1VKrFHR1SM','1LDO7T3idzk'],'50-60':['-CJZGZRDUT4','oFwrbiz7Bvg']};
const ytv=id=>YT.find(v=>v.id===id);
function ytCard(v){return `<div class="yc"><a class="ycp" href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener" aria-label="Guarda su YouTube: ${esc(v.t)}"><img data-fb src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="yk">Y</span><i class="pl"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></i><b>${esc(v.t)}</b></a><a class="yl" href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener">Guarda su YouTube ↗</a></div>`;}
function ytList(ids){return ids.map(ytv).filter(Boolean).map(v=>ytCard(v)).join('');}
const GV='https://www.keyday.it/wp-content/uploads/2025/01/';
const GVID=[['50esimo a tema musicale','1_50esimo-Roberto-Prime-Time-Loft-Milano'],['30esimo a tema Harry Potter','2_30esimo-321Entity-tema-harry-potter'],['50esimo per festeggiare l’amicizia di una vita','3_50esimo-AldoNicola-Sala-Gate_23sec'],['Festa per grandi e piccini','4_Festa-Bimbi'],['50esimo estivo a tema Disco Music','5_50esimo-321entity'],['Le nostre feste di laurea','5_Feste-di-laurea-entity'],['18esimo in spazio eventi','6_18esimo-entity-Blue'],['20esimo è il nuovo 18esimo','7_20esimo-entity-Samara'],['Il nostro karaoke','8_Karaoke'],['Proposta di matrimonio','9_Proposta-di-Matrimonio']];
const GVT={'18esimi':[6,7],lauree:[5],'30-40':[1],'50-60':[0,2,4]};
const GVP='https://www.keyday.it/project/i-video-delle-feste-keyday/';
function gvCard(i){const [t,f]=GVID[i];return `<figure class="rv"><div class="vbox"><div class="vph"><span>▶</span><b>${esc(t)}</b><a class="btn btn-ghost btn-sm" href="${GVP}" target="_blank" rel="noopener">Guarda su keyday.it ↗</a></div><video data-rv controls playsinline preload="metadata" src="${GV}${f}.mp4#t=0.1" aria-label="${esc(t)}"></video></div><figcaption><h3>${esc(t)}</h3></figcaption></figure>`;}
function gvList(ix){return `<div class="gv">${ix.map(gvCard).join('')}</div>`;}
function plCard(k,big){const T=THEMES.find(x=>x.k===k),[id,t,sub]=PL[k];return `<a class="plc${big?' big':''}" href="https://www.youtube.com/playlist?list=${id}" target="_blank" rel="noopener"><span class="th"><img data-fb src="https://i.ytimg.com/vi/${T.vids[0]}/hqdefault.jpg" alt="" loading="lazy"><i class="pl"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></i></span><span class="pb"><b>${esc(t)}</b><small>${esc(sub)}</small><em>Apri la playlist su YouTube ↗</em></span></a>`;}
const MESI=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
function postCard(p){return `<a class="post" href="#articolo-${p.s}"><div class="cover" style="background:#252A33"><img class="shot" data-fb src="${WPU}${p.i}" alt="" loading="lazy"></div><div class="b"><small>${esc(p.g[0])} · ${MESI[p.m-1]} ${p.y}</small><h3>${esc(p.t)}</h3><span class="rd">Leggi l’articolo ${IC.arr}</span></div></a>`;}
function embedFacade(kind,src,label,h){return `<div class="emb" data-emb="${esc(src)}" style="--h:${h||'56.25%'}"><button type="button" class="emb-b"><span class="pl"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><b>${label}</b><small>Clicca per caricare il player ${kind}</small></button></div>`;}
function evNav(cur){return `<div class="chips evn">${[['eventi','Panoramica'],['eventi-18esimi','18esimi'],['eventi-lauree','Lauree'],['eventi-30-40','30 e 40 anni'],['eventi-50-60','50 e 60 anni'],['eventi-video','Video'],['festa-private','Per tipo di festa']].map(([r,t])=>`<a class="chip ${r===cur?'on':''}" href="#${r}">${t}</a>`).join('')}</div>`;}
function eventi(){
  const blk=[['eventi-18esimi','18esimi','Dj set, loft e prezzi chiari'],['eventi-lauree','Lauree','Dal brindisi alla cena'],['eventi-30-40','30 e 40 anni','Sushi, karaoke e feste a tema'],['eventi-50-60','50 e 60 anni','Serate eleganti e a tema']];
  return{html:`<section class="ph ev-hero"><video class="bgv" muted loop playsinline autoplay data-lv poster="media/poster.jpg"><source src="media/hero.mp4" type="video/mp4"></video><div class="wrap"><span class="eyebrow on-dark">${ebp('I nostri eventi')}</span><h1>Feste vere, <em class="hl">già organizzate da noi.</em></h1><p>Guarda cosa abbiamo fatto, per età e per tipo di festa. Poi tocca a te.</p></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Eventi per età e occasione</span><h2>Trova la festa che <em class="hl">somiglia alla tua.</em></h2></div>
   <div class="occ rv">${blk.map(([r,t,s],i)=>{const ids=TMAP[r.replace('eventi-','')];return `<a class="tile" href="#${r}"><img src="media/m${[7,3,2,6][i]}.jpg" alt="" loading="lazy"><span class="go">${IC.arr}</span><div><h3>${t}</h3><small>${s} · ${ids.length} video</small></div></a>`;}).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Per tipo di festa</span><h2>Cinque modi di <em class="hl">festeggiare.</em></h2></div></div>
   <div class="thm rv">${THEMES.map(t=>`<a href="#festa-${t.k}"><span class="n">${t.vids.length} video</span><h3>${t.t}</h3><p>${PL[t.k][2]}</p><span class="go">${IC.arr}</span></a>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">I video delle feste KEYDAY</span><h2>Ogni momento racconta <em class="hl">una storia.</em></h2></div><a class="btn btn-line btn-sm" href="#eventi-video">Tutti i video</a></div>${gvList([0,1,6,8])}</div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Gli ultimi video</span><h2>Dal nostro <em class="hl">canale.</em></h2></div><a class="btn btn-line btn-sm" href="#eventi-video">Tutti i video</a></div><div class="vrow rv">${YT.slice(0,6).map(v=>ytCard(v)).join('')}</div></div></section>${cta('Vuoi una festa così?')}${footer()}`};
}
function eventiTarget(k){
  const T=TARGETS[k];if(!T)return eventi();
  const locs=LOCS.filter(T.f).sort((a,b)=>(b.top-a.top)||((b.rating||0)-(a.rating||0))).slice(0,6);
  const posts=KDV.filter(p=>p.g.includes(T.tag)).slice(0,3);
  return{html:`<section class="ph"><div class="wrap"><a class="back" href="#eventi">← I nostri eventi</a><span class="eyebrow on-dark" style="display:block;margin-top:14px">${T.ages}</span><h1>Feste per <em class="hl">${T.t}.</em></h1><p>${T.lead}</p></div></section>
  <section class="sec"><div class="wrap">${evNav('eventi-'+k)}<div class="sec-h rv" style="margin-top:28px"><span class="eyebrow">Video</span><h2>Eventi già <em class="hl">organizzati.</em></h2></div>${gvList(GVT[k]||[])}<div class="vrow rv" style="margin-top:22px">${ytList(TMAP[k])}</div>
   <p class="note" style="margin-top:20px">I video di YouTube si aprono sul nostro canale <a href="${CH}" target="_blank" rel="noopener" style="text-decoration:underline">@KeydayMilano</a>.</p></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Dove farla</span><h2>Location per <em class="hl">${T.t.toLowerCase()}.</em></h2></div><a class="btn btn-line btn-sm" href="#locations">Vedi tutte</a></div><div class="hscroll">${locs.map(l=>card(l)).join('')}</div></div></section>
  ${posts.length?`<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Per approfondire</span><h2>Dal <em class="hl">blog.</em></h2></div><div class="posts">${posts.map(postCard).join('')}</div></div></section>`:''}${cta('Raccontaci la tua festa.')}${footer()}`};
}
function eventiVideo(){
  return{html:`<section class="ph"><div class="wrap"><a class="back" href="#eventi">← I nostri eventi</a><span class="eyebrow on-dark" style="display:block;margin-top:14px">Video</span><h1>Tutti i nostri <em class="hl">video.</em></h1><p>I video verticali del canale YouTube e le storie di Instagram: serate vere, in location vere.</p></div></section>
  <section class="sec"><div class="wrap">${evNav('eventi-video')}
   <div class="sec-h rv" style="margin-top:28px"><span class="eyebrow">I video delle feste KEYDAY</span><h2>Ogni momento racconta <em class="hl">una storia.</em></h2></div>${gvList(GVID.map((_,i)=>i))}</div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Dal canale YouTube</span><h2>Gli ultimi <em class="hl">video.</em></h2></div>
   <div class="chan rv"><span class="av">Y</span><div><b>KEYDAY | Feste ed Eventi a Milano</b><small>@KeydayMilano · 18 video</small></div><a class="btn btn-red btn-sm" href="${CH}?sub_confirmation=1" target="_blank" rel="noopener">Iscriviti ↗</a></div>
   <div class="vrow wrapv rv">${YT.map(v=>ytCard(v)).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Playlist</span><h2>Guarda per <em class="hl">tipo di festa.</em></h2></div>
   <div class="pls rv">${Object.keys(PL).map(k=>plCard(k)).join('')}</div></div></section>
  <section class="sec"><div class="wrap two-col" style="align-items:center"><div class="rv"><span class="eyebrow">Instagram</span><h2 style="font-size:clamp(28px,5vw,44px);margin:12px 0 14px">Seguici su <em class="hl">@keyday.it</em></h2><p style="color:var(--muted);margin-bottom:20px">Reel, storie e dietro le quinte delle feste: lì trovi i video più freschi.</p><a class="btn btn-dark" href="${IG}" target="_blank" rel="noopener">Apri Instagram ↗</a></div>
   <div class="rv"><a class="igc" href="${IG}" target="_blank" rel="noopener"><span class="ig-av">K</span><b>@keyday.it</b><small>Reel, storie e dietro le quinte</small><em>Apri il profilo ↗</em></a></div></div></section>${cta('Vuoi una serata così?')}${footer()}`};
}
function festa(k){
  const T=THEMES.find(x=>x.k===k);if(!T)return eventi();const pl=PL[k];
  const locs=LOCS.filter(T.f).sort((a,b)=>(b.top-a.top)||((b.rating||0)-(a.rating||0))).slice(0,6);
  const posts=KDV.filter(p=>p.g.includes(T.blog)).slice(0,3);
  return{html:`<section class="ph"><div class="wrap"><a class="back" href="#eventi">← I nostri eventi</a><span class="eyebrow on-dark" style="display:block;margin-top:14px">Per tipo di festa</span><h1>${T.t.replace(/^(\S+)/,'<em class="hl">$1</em>')}</h1><p>${T.lead}</p></div></section>
  <section class="sec"><div class="wrap">${evNav('festa-'+k)}<div class="festa-nav chips" style="margin-top:12px">${THEMES.map(t=>`<a class="chip ${t.k===k?'on':''}" href="#festa-${t.k}">${t.t}</a>`).join('')}</div>
   <div class="two-col" style="margin-top:30px;align-items:start"><div class="rv"><span class="eyebrow">Playlist</span><h2 style="font-size:clamp(24px,4vw,34px);margin:10px 0 14px">${pl[1]}</h2>${plCard(k,1)}</div>
    <div class="rv"><span class="eyebrow">Le più viste</span><div class="vrow" style="margin-top:14px">${ytList(T.vids)}</div></div></div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Dove farla</span><h2>Location adatte a <em class="hl">questa festa.</em></h2></div><a class="btn btn-line btn-sm" href="#locations">Vedi tutte</a></div><div class="hscroll">${locs.map(l=>card(l)).join('')}</div></div></section>
  ${posts.length?`<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Per approfondire</span><h2>Dal <em class="hl">blog.</em></h2></div><div class="posts">${posts.map(postCard).join('')}</div></div></section>`:''}${cta('Raccontaci la tua festa.')}${footer()}`};
}
/* ---------- BLOG ---------- */
const BG={q:'',tag:'Tutti',sort:'new',n:12};
function blog(){
  const tags=[...KDV.reduce((m,p)=>{p.g.forEach(g=>m.set(g,(m.get(g)||0)+1));return m;},new Map())].filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]);
  return{html:pagehead('Blog','Idee e guide per <em class="hl">festeggiare a Milano.</em>','Gli articoli del blog Keyday: consigli pratici da chi organizza feste ogni settimana.')+
  `<section class="sec"><div class="wrap"><div class="bl-bar"><div class="search sm"><label class="sr" for="bq">Cerca un articolo</label>${IC.search}<input id="bq" type="search" placeholder="Cerca: 18 anni, laurea, loft…" autocomplete="off"></div><label class="srt"><span class="sr">Ordina</span><select id="bs"><option value="new">Più recenti</option><option value="old">Più vecchi</option></select></label></div>
   <div class="chips" id="bch"><button class="chip on" data-t="Tutti">Tutti <small>${KDV.length}</small></button>${tags.map(([t,n])=>`<button class="chip" data-t="${esc(t)}">${esc(t)} <small>${n}</small></button>`).join('')}</div>
   <p class="bl-c" id="bc"></p><div class="posts" id="bp"></div><div style="text-align:center;margin-top:26px"><button class="btn btn-line" id="bm">Mostra altri articoli</button></div>
   <p class="note" style="margin-top:26px">Sono gli articoli oggi online sul blog Keyday: ogni pagina riprende titolo, introduzione e struttura, con il link al testo completo.</p></div></section>${cta()}${footer()}`,
  after(){
    const draw=()=>{const q=norm(BG.q);let r=KDV.filter(p=>(BG.tag==='Tutti'||p.g.includes(BG.tag))&&(!q||norm(p.t+' '+p.g.join(' ')).includes(q)));
      r=r.slice().sort((a,b)=>BG.sort==='new'?(b.y*12+b.m)-(a.y*12+a.m):(a.y*12+a.m)-(b.y*12+b.m));
      $('#bc').textContent=r.length+(r.length===1?' articolo':' articoli')+(BG.tag!=='Tutti'?' in «'+BG.tag+'»':'');
      $('#bp').innerHTML=r.slice(0,BG.n).map(postCard).join('')||'<div class="empty"><h3>Nessun articolo trovato</h3><p>Prova con un’altra parola o un altro filtro.</p></div>';
      $('#bm').style.display=r.length>BG.n?'':'none';};
    $('#bch').onclick=e=>{const b=e.target.closest('button');if(!b)return;BG.tag=b.dataset.t;BG.n=12;$$('#bch .chip').forEach(x=>x.classList.toggle('on',x===b));draw();};
    $('#bq').oninput=e=>{BG.q=e.target.value;BG.n=12;draw();};$('#bs').onchange=e=>{BG.sort=e.target.value;draw();};$('#bm').onclick=()=>{BG.n+=12;draw();};draw();}};
}

/* ---------- CHI SIAMO ---------- */
const TEAM=[['Stefano Martinenghi','CEO & Co-founder','stefano','10 anni in organizzazione eventi · background in Architettura.','Guida visione, operations e acquisizione.'],
 ['Andrea Paoletti','COO & Co-founder','andrea','10 anni in PR e vendite high-ticket.','Guida lead, servizio premium e aumento ticket medio.'],
 ['Alberto Chiozzi','Advisor & Strategy','alberto','Profilo startup · finance e fundraising.','Supporta struttura, strategia e crescita.']];
const person=([n,r,k,a,b],i)=>`<article class="pp rv"><div class="pp-i"><img src="media/team/${k}.jpg" alt="${n}, ${r}" loading="lazy"></div><div class="pp-b"><span class="eyebrow">${r}</span><h3>${n}</h3><p>${a}</p><p class="s">${b}</p></div></article>`;
function chiSiamo(){
  return{html:`<section class="ab-hero"><div class="wrap"><div class="ab-t"><span class="eyebrow on-dark">${ebp('Chi siamo')}</span><h1>Esperienza diretta in <em class="hl">eventi, tecnologia e vendite.</em></h1><p class="lead">Keyday nasce a Milano per rendere semplice trovare e organizzare il posto giusto per una festa. Siamo tre persone che le feste le hanno organizzate davvero.</p>
   <div class="row" style="margin-top:22px"><a class="btn btn-red" href="#richiedi">Organizza la tua festa ${IC.arr}</a><a class="btn btn-ghost" href="#diventa-partner">Diventa partner</a></div></div>
   <div class="ab-ph">${TEAM.map((t,i)=>`<img src="media/team/${t[2]}.jpg" alt="${t[0]}" class="f${i}">`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="stats rv"><div><b data-n="53">53</b><small>location selezionate in tutta Milano</small></div><div><b data-n="8">8</b><small>servizi extra, in un’unica richiesta</small></div><div><b>10+</b><small>anni di esperienza in eventi</small></div><div><b>0 €</b><small>il costo per chi festeggia</small></div></div></div></section>
  <section class="sec mist"><div class="wrap two-col"><div class="rv"><span class="eyebrow">La nostra storia</span><h2 style="font-size:clamp(28px,5vw,44px);margin:12px 0 16px">Organizzare una festa non dovrebbe essere un secondo lavoro.</h2><p style="color:var(--muted);margin-bottom:14px">Chi organizza una festa a Milano deve chiamare decine di location, confrontare preventivi diversi e sperare nella disponibilità. Noi abbiamo messo ordine: visitiamo e selezioniamo i locali, costruiamo rapporti diretti con chi li gestisce e ti accompagniamo dall’idea alla serata.</p><p style="color:var(--muted)">Per chi festeggia il servizio è gratuito: il nostro lavoro è riconosciuto dalle location partner.</p></div>
   <div class="vals rv">${[['Location testate','Le visitiamo noi, una a una, prima di proporle.'],['Un planner vero','Una persona che ti risponde, anche su WhatsApp.'],['Prezzi chiari','Quello che vedi è quello che paghi.'],['Zero sorprese','Coordiniamo noi location e fornitori.']].map(([t,p],i)=>`<div><span class="vn">${i+1}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Il team</span><h2>Le persone dietro <em class="hl">Keyday.</em></h2></div><div class="team2">${TEAM.map(person).join('')}</div></div></section>
  <section class="sec dark"><div class="wrap"><div class="sec-h rv"><span class="eyebrow on-dark">Il nostro metodo</span><h2>Tre competenze, <em class="hl">un solo obiettivo.</em></h2></div>
   <div class="ben rv">${[['pin','Eventi','Anni di feste organizzate: sappiamo cosa funziona in una location e cosa no.'],['chat','Tecnologia','Una piattaforma che mette in contatto chi festeggia con le location giuste.'],['tag','Vendite','Un servizio premium che accompagna ogni richiesta fino alla conferma.']].map(([i,t,p])=>`<div><span class="ic">${bic(i)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="ctab rv"><div><span class="eyebrow">Lavora con noi</span><h2 style="font-size:clamp(26px,4.5vw,40px);margin-top:10px">Hai una location o un servizio per le feste?</h2></div><div class="row"><a class="btn btn-red" href="#diventa-partner">Diventa partner ${IC.arr}</a><a class="btn btn-line" href="mailto:info@keyday.it">info@keyday.it</a></div></div></div></section>${cta()}${footer()}`};
}

/* ---------- DIVENTA PARTNER ---------- */
const MQ=()=>LOCS.map(l=>`<span>${esc(l.name)}</span>`).join('');
function partner(){
  return{html:`<section class="pt-hero"><div class="pt-vids" aria-hidden="true">${['dj','torte','limousine','glitter'].map(n=>`<video class="lv" data-lv muted loop playsinline preload="metadata" poster="media/v/${n}.jpg"><source src="media/v/${n}.mp4" type="video/mp4"></video>`).join('')}</div>
   <div class="wrap"><span class="eyebrow on-dark">${ebp('Diventa partner')}</span><h1>Porta il tuo lavoro su <em class="hl">Keyday.</em></h1><p class="lead">Richieste di feste già qualificate, un event planner che segue tutto e nessun costo di ingresso. Scegli come vuoi collaborare.</p></div></section>
  <section class="sec"><div class="wrap"><div class="paths">
    <a class="path rv" href="#partner-location"><div class="pi-m"><span class="big">${bic('pin')}</span></div><span class="eyebrow">Per chi ha uno spazio</span><h2>Sono una location</h2><p>Lounge, sale, ristoranti, terrazze, discoteche: ricevi richieste per feste e serate private.</p><span class="btn btn-red">Inserisci la tua location ${IC.arr}</span><small>Ti bastano il link di Google Maps e 3 minuti.</small></a>
    <a class="path rv" href="#partner-fornitore"><div class="pi-m"><span class="big">${svg('spark',30)}</span></div><span class="eyebrow">Per chi offre un servizio</span><h2>Sono un fornitore</h2><p>Torte, musica, foto, allestimenti, catering, trasporti: proponi il tuo servizio a chi festeggia.</p><span class="btn btn-dark">Presenta il tuo servizio ${IC.arr}</span><small>Commissione di partenza del 20% sulle proposte.</small></a></div></div></section>
  <section class="mq" aria-label="Le location già su Keyday"><div class="mq-t"><span class="eyebrow">Sono già con noi</span></div><div class="mq-r"><div>${MQ()}${MQ()}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Perché Keyday</span><h2>Più richieste, <em class="hl">meno lavoro.</em></h2></div>
   <div class="ben rv">${[['chat','Richieste qualificate','Arrivano già con data, numero di ospiti e budget.'],['pin','Più visibilità','Una scheda curata, con foto e dettagli sempre aggiornati.'],['shield','Gestione delegata','Un planner segue sopralluogo, conferma e organizzazione.'],['tag','Nessun costo di ingresso','L’inserimento è gratuito: ci riconosci un compenso solo sulle prenotazioni.']].map(([i,t,p])=>`<div><span class="ic">${bic(i)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Come funziona</span><h2>Dal primo contatto alla <em class="hl">prima festa.</em></h2></div>
   <div class="steps"><div class="step rv"><h3>Compili il mini-onboarding</h3><p>Poche domande: ci raccontano chi sei e cosa offri.</p></div><div class="step rv"><h3>Ti chiamiamo noi</h3><p>Verifichiamo i dettagli e prepariamo la tua scheda.</p></div><div class="step rv"><h3>Ricevi le richieste</h3><p>Il planner ti propone ai clienti giusti e coordina tutto.</p></div></div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Domande frequenti</span><h2>Prima di <em class="hl">candidarti.</em></h2></div><div class="faq rv">${[['Quanto costa entrare su Keyday?','Inserire la tua attività è gratuito. Per i fornitori la commissione di partenza è del 20% sulle proposte; per le location ti spieghiamo la formula nella call.'],['Quanto ci vuole per l’onboarding?','Circa 3 minuti per compilare il modulo; poi ti chiamiamo noi per i dettagli.'],['Posso decidere io prezzi e condizioni?','Sì. Prezzi, pacchetti e condizioni li decidi tu: noi ti aiutiamo a presentarli bene.'],['Devo avere un sito web?','Per i fornitori è utile per presentare il servizio; per le location basta il link della scheda Google Maps.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>${footer()}`};
}
/* mini onboarding */
const PW={loc:{step:0,d:{tipo:null,spazi:new Set(),giorni:new Set()},done:false},sup:{step:0,d:{cat:null,area:new Set(['Milano città'])},done:false}};
const TIPI=['Lounge bar','Sala o loft privato','Ristorante','Discoteca','Terrazza o rooftop','Location estiva','Altro'];
const SPAZI=['Sala privata','Terrazza','Giardino','Piscina','Console DJ','Cucina','Guardaroba','Parcheggio','Accessibile'];
const GG=['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
const CATS=['Torte e pasticceria','Musica e DJ','Allestimenti e palloncini','Foto e video','Catering e chef','Fuochi d’artificio','Trasporti e limousine','Make-up e beauty','Altro'];
function mapsName(u){const m=u.match(/\/place\/([^/@?]+)/);if(m){try{return decodeURIComponent(m[1].replace(/\+/g,' '));}catch(e){return m[1].replace(/\+/g,' ');}}return '';}
const isMaps=u=>/(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(u);
const okPhone=v=>v.replace(/\D/g,'').length>=7,okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v);
const FREE=/@(gmail|hotmail|outlook|yahoo|libero|icloud|live)\./i;
function onboarding(kind){
  const L=kind==='loc',P=PW[kind];
  const steps=L?['Dov’è','Lo spazio','Servizi e prezzi','Contatto']:['Il servizio','Presentazione','Contatti e fee'];
  return{html:`<section class="ph ob-hero"><div class="wrap"><a class="back" href="#diventa-partner">← Diventa partner</a><span class="eyebrow on-dark" style="display:block;margin-top:14px">Mini-onboarding · ${L?'location':'fornitori'}</span><h1>${L?'Inserisci la tua <em class="hl">location.</em>':'Presenta il tuo <em class="hl">servizio.</em>'}</h1><p>${L?'Parti dal link di Google Maps o dall’indirizzo: al resto pensiamo noi.':'Poche informazioni e un file di presentazione: ti ricontattiamo noi.'}</p></div></section>
  <section class="sec"><div class="wrap ob-grid"><div id="obroot" class="ob"></div><aside class="ob-side"><div class="ob-card"><h3>${L?'Cosa succede dopo':'La nostra commissione'}</h3>${L?'<ul class="incl"><li>Ti chiamiamo entro 48 ore</li><li>Prepariamo la scheda con foto e dettagli</li><li>Inizi a ricevere richieste di feste</li></ul>':'<div class="fee"><b>20%</b><span>commissione di partenza su tutte le proposte che ricevi tramite Keyday</span></div><ul class="incl"><li>Nessun costo di ingresso</li><li>Paghi solo sulle prenotazioni confermate</li><li>Prezzi e condizioni li decidi tu</li></ul>'}</div>
   <div class="vsm">${['dj','torte','glitter'].map(n=>`<video class="lv" data-lv muted loop playsinline preload="metadata" poster="media/v/${n}.jpg"><source src="media/v/${n}.mp4" type="video/mp4"></video>`).join('')}</div></aside></div></section>${footer()}`,
  after(){ob(kind,steps);}};
}
function ob(kind,steps){
  const root=$('#obroot');if(!root)return;const L=kind==='loc',P=PW[kind],d=P.d;
  if(P.done){root.innerHTML=`<div class="ok-box"><span class="eyebrow" style="color:#0F6B42">Richiesta inviata (demo)</span><h3 style="font-size:28px">Grazie${d.ref?', '+esc(d.ref.split(' ')[0]):''}. Ci siamo.</h3><p>Il team Keyday ti contatta per fissare una breve call e completare la scheda${L?' della tua location':' del tuo servizio'}.</p></div>
   <dl class="sum">${L?`<div><dt>Location</dt><dd>${esc(d.nome||'—')}</dd></div><div><dt>Indirizzo / link</dt><dd>${esc(d.loc||'—')}</dd></div><div><dt>Tipo</dt><dd>${esc(d.tipo||'—')}</dd></div><div><dt>Capienza</dt><dd>${esc(d.cmin||'?')}–${esc(d.cmax||'?')} ospiti</dd></div><div><dt>Spazi</dt><dd>${[...d.spazi].join(', ')||'—'}</dd></div>`:`<div><dt>Azienda</dt><dd>${esc(d.az||'—')}</dd></div><div><dt>Servizio</dt><dd>${esc(d.cat||'—')}</dd></div><div><dt>Sito web</dt><dd>${esc(d.web||'—')}</dd></div><div><dt>Presentazione</dt><dd>${esc(d.file||'nessun file')}</dd></div>`}<div><dt>Contatto</dt><dd>${esc(d.ref||'—')} · ${esc(d.tel||'—')}</dd></div></dl>
   <div class="row" style="margin-top:22px"><a class="btn btn-red" href="#diventa-partner">Torna a Diventa partner</a><button class="btn btn-line" id="again">Compila di nuovo</button></div>`;
   $('#again').onclick=()=>{PW[kind]={step:0,d:L?{tipo:null,spazi:new Set(),giorni:new Set()}:{cat:null,area:new Set(['Milano città'])},done:false};ob(kind,steps);};scrollTo({top:0});return;}
  const n=steps.length,st=P.step;let body='',title='',sub='';
  const fld=(id,lab,val,ph,ty='text',extra='')=>`<div class="fld" id="f_${id}"><label for="${id}">${lab}</label><input id="${id}" type="${ty}" value="${esc(val||'')}" placeholder="${esc(ph||'')}" ${extra}><span class="err"></span></div>`;
  const chips=(arr,key,multi)=>`<div class="opts c2 ${multi?'m':''}" data-k="${key}">${arr.map(o=>{const on=multi?d[key].has(o):d[key]===o;return `<button type="button" class="opt ${on?'on':''}" data-o="${esc(o)}" aria-pressed="${on}">${esc(o)}</button>`;}).join('')}</div>`;
  if(L){
    if(st===0){title='Dov’è la tua location?';sub='Incolla il link della scheda Google Maps oppure scrivi l’indirizzo.';
      body=`${fld('loc','Link Google Maps o indirizzo',d.loc,'https://maps.app.goo.gl/… oppure Via Roma 1, Milano','text','autocomplete="off"')}<div id="det" class="det"></div>${fld('nome','Nome della location',d.nome,'Come si chiama?')}`;}
    if(st===1){title='Che tipo di spazio è?';sub='Scegli quello che si avvicina di più.';
      body=`${chips(TIPI,'tipo',false)}<div class="two" style="margin-top:16px">${fld('cmin','Capienza minima',d.cmin,'Es. 20','number','inputmode="numeric" min="1"')}${fld('cmax','Capienza massima',d.cmax,'Es. 150','number','inputmode="numeric" min="1"')}</div>${fld('zona','Zona di Milano',d.zona,'Es. Navigli, Bocconi, Isola')}`;}
    if(st===2){title='Spazi, servizi e prezzi';sub='Ci servono per presentarti ai clienti giusti.';
      body=`<h4 class="ob-h">Cosa offri</h4>${chips(SPAZI,'spazi',true)}<h4 class="ob-h">Prezzo di partenza</h4><div class="two"><div class="fld"><label for="pm">Formula</label><select id="pm"><option ${d.pm==='A persona (da)'?'selected':''}>A persona (da)</option><option ${d.pm==='Minimum spend'?'selected':''}>Minimum spend</option><option ${d.pm==='Affitto sala'?'selected':''}>Affitto sala</option></select></div>${fld('pv','Importo in €',d.pv,'Es. 20','number','inputmode="numeric" min="0"')}</div><h4 class="ob-h">Giorni di apertura per feste</h4>${chips(GG,'giorni',true)}<div class="two" style="margin-top:12px">${fld('h1','Dalle',d.h1||'19:00','', 'time')}${fld('h2','Alle',d.h2||'02:00','', 'time')}</div>`;}
    if(st===3){title='Chi ti ricontatta?';sub='Il referente con cui parlare della collaborazione.';
      body=`${fld('ref','Nome e cognome',d.ref,'Il referente','text','autocomplete="name"')}${fld('ruolo','Ruolo',d.ruolo,'Es. Titolare, Responsabile eventi')}<div class="two">${fld('tel','Telefono',d.tel,'+39 …','tel','inputmode="tel" autocomplete="tel"')}${fld('mail','Email',d.mail,'nome@locale.it','email','autocomplete="email"')}</div><label class="consent"><input type="checkbox" id="cs" ${d.cs?'checked':''}> Acconsento al trattamento dei dati per essere ricontattato dal team Keyday.</label>`;}
  }else{
    if(st===0){title='Che servizio offri?';sub='Scegli la categoria e dicci dove ti trovi online.';
      body=`${chips(CATS,'cat',false)}${fld('az','Nome dell’azienda',d.az,'Es. Pasticceria Rossi')}${fld('web','Sito web',d.web,'https://www.tuosito.it','url','inputmode="url" autocomplete="url"')}`;}
    if(st===1){title='Presenta il tuo servizio';sub='Racconta cosa fai e allega una presentazione o un listino.';
      body=`<div class="fld"><label for="desc">Cosa offri</label><textarea id="desc" placeholder="Pacchetti, specialità, esperienza…">${esc(d.desc||'')}</textarea></div><div class="two">${fld('pv','Prezzo di partenza (€)',d.pv,'Es. 150','number','inputmode="numeric" min="0"')}<div class="fld"><label>Area servita</label>${chips(['Milano città','Provincia','Lombardia'],'area',true)}</div></div>
      <div class="fld"><label for="fl">Presentazione o listino (PDF, immagini, presentazioni)</label><label class="drop" id="drop" for="fl"><input id="fl" type="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.jpg,.jpeg,.png"><span class="dt">${d.file?'✓ '+esc(d.file):'Trascina qui il file o <u>scegli dal dispositivo</u>'}</span><small>${d.file?'Clicca per cambiarlo':'Max 20 MB'}</small></label></div>`;}
    if(st===2){title='Contatti e commissione';sub='Il titolare e la mail aziendale con cui ti contattiamo.';
      body=`${fld('ref','Nome del titolare',d.ref,'Nome e cognome','text','autocomplete="name"')}<div class="two">${fld('tel','Telefono del titolare',d.tel,'+39 …','tel','inputmode="tel" autocomplete="tel"')}${fld('mail','Email aziendale',d.mail,'info@tuaazienda.it','email','autocomplete="email"')}</div>
      <div class="fee box"><b>20%</b><span><strong>Commissione di partenza su tutte le proposte.</strong> Nessun costo di ingresso: paghi solo sulle prenotazioni confermate tramite Keyday.</span></div>
      <label class="consent"><input type="checkbox" id="cf" ${d.cf?'checked':''}> Ho letto la commissione di partenza del 20% e acconsento al trattamento dei dati.</label>`;}
  }
  const last=st===n-1;
  root.innerHTML=`<div class="wz-top"><button type="button" class="wz-back" id="ob" aria-label="Indietro" ${st?'':'disabled'}>←</button><div class="bar" role="progressbar" aria-valuenow="${st+1}" aria-valuemin="1" aria-valuemax="${n}"><i style="width:${(st+1)/n*100}%"></i></div><span class="wz-n">${st+1}/${n}</span></div>
   <ol class="ob-steps">${steps.map((s,i)=>`<li class="${i===st?'on':i<st?'dn':''}">${s}</li>`).join('')}</ol><h2>${title}</h2><p class="sub">${sub}</p><form id="obf" novalidate>${body}<div class="ob-foot"><span>${last?'Gratis e senza impegno':'Puoi cambiare risposta quando vuoi'}</span><button class="btn btn-red" type="submit">${last?'Invia la candidatura':'Continua'} ${IC.arr}</button></div></form>`;
  const val=id=>{const el=$('#'+id);return el?el.value.trim():'';};
  const err=(id,m)=>{const f=$('#f_'+id);if(f){f.classList.add('bad');const e=f.querySelector('.err');if(e)e.textContent=m;const i=f.querySelector('input,textarea');i&&i.focus();}return false;};
  const save=()=>{['loc','nome','cmin','cmax','zona','pm','pv','h1','h2','ref','ruolo','tel','mail','az','web','desc'].forEach(k=>{const el=$('#'+k);if(el)d[k]=el.value.trim();});const cs=$('#cs'),cf=$('#cf');if(cs)d.cs=cs.checked;if(cf)d.cf=cf.checked;};
  root.querySelectorAll('.opts').forEach(g=>g.onclick=e=>{const b=e.target.closest('.opt');if(!b)return;const k=g.dataset.k,v=b.dataset.o;if(g.classList.contains('m')){d[k].has(v)?d[k].delete(v):d[k].add(v);b.classList.toggle('on');b.setAttribute('aria-pressed',d[k].has(v));}else{d[k]=v;g.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b));}});
  const li=$('#loc');if(li){const det=$('#det');const chk=()=>{const v=li.value.trim();if(isMaps(v)){const nm=mapsName(v);det.innerHTML=`<span class="okc">✓ Link di Google Maps riconosciuto${nm?': <b>'+esc(nm)+'</b>':''}</span>`;if(nm&&!$('#nome').value)$('#nome').value=nm;}else if(v.length>6){det.innerHTML=`<span class="okc">${IC.pin} Useremo questo indirizzo per posizionarti sulla mappa</span>`;}else det.innerHTML='';};li.oninput=chk;chk();}
  const fl=$('#fl');if(fl)fl.onchange=()=>{const f=fl.files&&fl.files[0];if(f){d.file=f.name+' ('+(f.size/1048576).toFixed(1).replace('.',',')+' MB)';save();ob(kind,steps);}};
  $('#ob').onclick=()=>{save();if(P.step){P.step--;ob(kind,steps);scrollTo({top:0});}};
  $('#obf').onsubmit=e=>{e.preventDefault();save();
    if(L){if(st===0&&!d.loc)return err('loc','Inserisci il link di Google Maps o l’indirizzo.');if(st===0&&!d.nome)return err('nome','Come si chiama la location?');
      if(st===1&&!d.tipo){root.querySelector('.opts').focus&&0;return alert0('Scegli il tipo di spazio.');}
      if(st===1&&(!d.cmax||+d.cmax<1))return err('cmax','Indica la capienza massima.');
      if(st===3){if(!d.ref)return err('ref','Inserisci il nome del referente.');if(!okPhone(d.tel||''))return err('tel','Inserisci un numero valido.');if(!okMail(d.mail||''))return err('mail','Inserisci un’email valida.');if(!d.cs){$('#cs').focus();return;}}}
    else{if(st===0&&!d.cat)return alert0('Scegli la categoria del servizio.');if(st===0&&!d.az)return err('az','Inserisci il nome dell’azienda.');if(st===0&&d.web&&!/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(d.web))return err('web','Controlla l’indirizzo del sito.');
      if(st===1&&!d.desc)return err('desc','Racconta in breve cosa offri.');
      if(st===2){if(!d.ref)return err('ref','Inserisci il nome del titolare.');if(!okPhone(d.tel||''))return err('tel','Inserisci un numero valido.');if(!okMail(d.mail||''))return err('mail','Inserisci un’email valida.');if(FREE.test(d.mail)&&!d.freeok){d.freeok=1;return err('mail','Serve la mail aziendale (non gmail, hotmail…). Se non ne hai una, conferma con “Invia”.');}if(!d.cf){$('#cf').focus();return;}}}
    if(last)P.done=true;else P.step++;ob(kind,steps);scrollTo({top:0});};
  function alert0(m){const o=root.querySelector('.opts');if(o){o.classList.add('shake');o.insertAdjacentHTML('afterend','<p class="err-line">'+m+'</p>');setTimeout(()=>{o.classList.remove('shake');const x=root.querySelector('.err-line');x&&x.remove();},2200);}return false;}
}
function partnerLoc(){return onboarding('loc');}
function partnerSup(){return onboarding('sup');}
function aziende(){
  return{html:`<section class="soon"><div><span class="eyebrow on-dark">Keyday per le aziende</span><h1>Eventi aziendali, <em class="hl">in arrivo.</em></h1><p>Team building, cene aziendali, kick-off e retreat. Questa sezione è in costruzione: sarà il prossimo passo del progetto.</p><a class="btn btn-red" href="#home">Torna al sito privati</a></div></section>${footer()}`};
}
/* ---------- ARTICOLI BLOG (struttura delle pagine online) ---------- */
const ART=window.KD_ART||{};
const MESI_L=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const fdate=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(d||'');return m?(+m[3])+' '+MESI_L[+m[2]-1]+' '+m[1]:'';};
const CMP30={head:['Servizi','Cozy Mood · Macchi Milano','Exclusive & Karaoke · Entity','Summer Mood · Ranch Garden','Jolly Sing Dinner · MiB Milano'],
 rows:[['Area riservata','Area lounge per tutta la sera','Sala privata per tutta la sera','Area garden per 5 ore','Area lounge fino alle 23:00'],
 ['Menù','Apericena dedicato','Buffet dedicato con finger food','Buffet dedicato con finger food','Royal buffet condiviso'],
 ['Acqua / bibite','✓','✓','—','—'],['Drink','Open wine durante l’apericena','1 drink a persona','1 drink a persona','1 drink a persona'],
 ['Brindisi','+3 € a persona','✓','+4 € a persona','—'],['Torta, consegna e taglio','da +3 € a persona','da +5 € a persona','da +5 € a persona','da +5 € a persona'],
 ['Servizio fotografico','Vedi articolo','Vedi articolo','Vedi articolo','Vedi articolo'],['DJ set','Condiviso','✓','Vedi articolo','✓']]};
function articolo(slug){
  const p=KDV.find(x=>x.s===slug),a=ART[slug];
  if(!p)return blog();
  const hs=(a&&a.h)||[];
  const toc=hs.filter(h=>h[0]<=3);
  const rel=KDV.filter(x=>x.s!==slug&&x.g[0]===p.g[0]).slice(0,3).concat(KDV.filter(x=>x.s!==slug&&x.g[0]!==p.g[0])).slice(0,3);
  const mins=a?Math.max(2,Math.round(a.w/200)):0;
  const live='https://www.keyday.it/'+slug+'/';
  const outline=hs.length?`<div class="toc rv"><b>In questo articolo</b><ol>${toc.map((h,i)=>`<li style="margin-left:${(h[0]-2)*14}px;list-style:${h[0]===2?'disc':'circle'};${h[0]===2?'font-weight:600':''}">${esc(h[1])}</li>`).join('')}</ol></div>`:'';
  const tbl=slug==='festeggiare-30-anni-a-milano-ecco-dove'?`<h2>Pacchetto festa 30esimo, a confronto</h2><div class="cmp rv"><table><thead><tr>${CMP30.head.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${CMP30.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
  const yt=a&&a.yt&&a.yt.length?a.yt.map(id=>`<a class="ytl rv" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="th"><img data-fb src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"></span><span><b>Guarda la festa su YouTube</b><br><small style="color:var(--muted)">Il video dell’articolo, sul canale @KeydayMilano ↗</small></span></a>`).join(''):'';
  return{html:`<section class="art-h"><div class="wrap"><a class="back" href="#blog">← Torna al blog</a><div class="art-meta" style="margin-top:14px">${p.g.map(g=>`<span class="chip on" style="cursor:default">${esc(g)}</span>`).join('')}</div><h1>${esc(p.t)}</h1>
    <div class="art-meta"><span>Il Blog di KEYDAY</span><span>·</span><span>${fdate(a&&a.d)||MESI_L[p.m-1]+' '+p.y}</span>${mins?`<span>·</span><span>${mins} min di lettura</span>`:''}</div></div></section>
   <section class="sec"><div class="wrap art-grid"><article class="art-body"><div class="art-cover rv"><img data-fb src="${WPU}${a?a.o:p.i}" alt="${esc(p.t)}"></div><div style="height:26px"></div>
     ${a?a.p.map(t=>`<p>${esc(t)}</p>`).join(''):''}
     <div class="keybox rv"><h3>Non conosci KEYDAY?!</h3><p>Organizziamo feste nelle location più esclusive di Milano, gratis per te: scegli, e il tuo event planner pensa al resto.</p><div class="row"><a class="btn btn-red btn-sm" href="#come-funziona">Scopri come funziona</a><a class="btn btn-line btn-sm" href="#locations">Dai un occhio alle nostre location</a></div></div>
     ${outline}${tbl}${yt}
     <p class="fullnote rv">Questa pagina riprende titolo, introduzione e struttura dell’articolo. Il testo completo, con foto e dettagli di ogni location, è online: <a href="${live}" target="_blank" rel="noopener" style="text-decoration:underline"><b>leggi l’articolo su keyday.it ↗</b></a></p>
     <div class="author rv"><img data-fb src="media/team/stefano.jpg" alt="Stefano Martinenghi"><div><b>Stefano Martinenghi</b><br><small style="color:var(--muted)">Co-founder &amp; Creative Director di Keyday. Esperto di eventi privati a Milano: segue personalmente clienti e vendite, dal primo contatto al giorno dell’evento.</small></div></div>
    </article>
    <aside class="art-side"><div class="side rv" id="aside"><h2>Contatta Stefano per il tuo evento 🎉</h2><p style="color:var(--muted);font-size:14px">Raccontaci la festa: ti scriviamo con le proposte giuste. Gratis e senza impegno.</p>
     <form class="form" id="af" novalidate><div class="fld"><label for="an">Nome</label><input id="an" autocomplete="name" placeholder="Il tuo nome"></div><div class="fld" id="apf"><label for="ap">Telefono o WhatsApp</label><input id="ap" type="tel" inputmode="tel" autocomplete="tel" placeholder="+39 ..."><span class="err">Inserisci un numero a cui possiamo scriverti.</span></div>
     <div class="two"><div class="fld"><label for="ad">Data</label><input id="ad" type="date"></div><div class="fld"><label for="ag">Invitati</label><input id="ag" type="number" inputmode="numeric" placeholder="Es. 40"></div></div>
     <label class="consent"><input type="checkbox" id="ac"> Acconsento al trattamento dei dati per essere ricontattato.</label><button class="btn btn-red" type="submit">Contattami ${IC.arr}</button></form>
     <p style="margin-top:12px;font-size:13.5px">Oppure <a href="${WA}" target="_blank" rel="noopener"><b>scrivici su WhatsApp</b></a> · <a href="#richiedi"><b>compila la richiesta completa</b></a></p></div></aside></div></section>
   <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Potresti essere interessato</span><h2>Altri <em class="hl">articoli.</em></h2></div><div class="posts">${rel.map(postCard).join('')}</div></div></section>${cta()}${footer()}`,
   after(){$('#af').onsubmit=e=>{e.preventDefault();const n=$('#ap').value.replace(/\D/g,'');$('#apf').classList.toggle('bad',n.length<6);if(n.length<6){$('#ap').focus();return;}if(!$('#ac').checked){$('#ac').focus();return;}
     $('#aside').innerHTML=`<div class="ok-box"><h3>Richiesta ricevuta (demo)</h3><p>Grazie${$('#an').value?' '+esc($('#an').value):''}. Ti scriviamo al più presto.</p><a class="btn btn-dark btn-sm" href="#locations">Intanto guarda le location</a></div>`;};}};
}
/* ---------- KEYDAY BUSINESS (/business/) ---------- */
const BZ={type:'',occ:'tutte',cap:'0',zone:'Tutte',sort:'cap',n:12};
const BTYPES=[
 ['xmas','Cena di Natale aziendale','Brindisi, cena e musica per chiudere l’anno con tutto il team.'],
 ['team','Team building','Giornate e serate all’aperto, in piscina o in giardino, per fare gruppo.'],
 ['toast','Aperitivo aziendale','Un after-work curato per team, clienti e partner.'],
 ['conf','Convention e kick-off','Sale riservate, spazio per presentazioni e pausa pranzo inclusa.'],
 ['launch','Lancio prodotto e open house','Un luogo che racconta il brand, con allestimento su misura.'],
 ['gala','Premiazioni e gala','Serate eleganti per celebrare risultati e persone.']];
const BOCC=[['tutte','Tutte'],['xmas','Cena di Natale'],['team','Team building'],['toast','Aperitivo'],['conf','Convention'],['festa','Festa aziendale']];
const BCAP=[['0','Qualsiasi capienza'],['50','Da 50 ospiti'],['100','Da 100 ospiti'],['200','Da 200 ospiti'],['300','Da 300 ospiti']];
function bzOcc(l){const t=[],c=l.cat;
 if(l.max>=50&&/Ristorante|Sala|Lounge|Discoteca/.test(c))t.push('xmas');
 if(/estiva|Terrazza/.test(c)||l.tags.includes('Piscina')||l.tags.includes('Giardino interno'))t.push('team');
 if(/Lounge|Terrazza|Ristorante/.test(c))t.push('toast');
 if(/Sala/.test(c)&&l.max>=60)t.push('conf');
 if(l.max>=100&&/Discoteca|Sala|estiva|Lounge/.test(c))t.push('festa');
 return t;}
function bzCard(l){
  const oc=bzOcc(l).slice(0,3).map(k=>BOCC.find(x=>x[0]===k)[1]);
  return `<a class="lcard bz" href="#location-${l.id}" data-id="${l.id}"><div class="cover" style="${coverStyle(l)}" data-i="${esc(ini(l.name))}">${shot(l)}<span class="cat">${esc(l.cat)}</span></div>
   <div class="lbody"><h3><span>${esc(l.name)}</span></h3><div class="zone">${IC.pin}${esc(l.zone)}</div>
   <div class="tags">${oc.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
   <div class="lfoot"><span>Fino a <b>${l.max}</b> ospiti</span><span>Preventivo su richiesta</span></div></div></a>`;}
/* scene animate (illustrazioni, non riprese) */
function scene(k,lbl){
  const sn=Array.from({length:16},(_,i)=>`<circle class="sn" cx="${(i*19+13)%300}" cy="-6" r="${1.6+(i%3)*.8}" style="--d:${(i*.55).toFixed(2)}s;--t:${5+(i%4)}s;--x:${(i%2?1:-1)*(8+i%5*4)}px"/>`).join('');
  const cf=Array.from({length:14},(_,i)=>`<rect class="cf" x="${(i*23+9)%290}" y="-10" width="7" height="11" rx="1.5" style="--d:${(i*.45).toFixed(2)}s;--t:${3.6+(i%3)*.8}s;fill:${i%3?'var(--acc-l)':'#fff'}"/>`).join('');
  const av=(x,y,i)=>`<g transform="translate(${x} ${y})"><g class="av" style="--d:${i*.25}s"><circle r="12" cy="-8"/><path d="M-18 16a18 16 0 0136 0z"/></g></g>`;
  const S={
  xmas:`<polygon class="fl" points="150,70 100,150 200,150"/><polygon class="fl" points="150,110 82,206 218,206"/><polygon class="fl" points="150,160 64,268 236,268"/><rect x="138" y="268" width="24" height="30" fill="#fff" opacity=".7"/>
    <polygon class="star" points="150,40 156,60 177,60 160,72 166,92 150,80 134,92 140,72 123,60 144,60"/>
    ${[[128,128],[170,118],[110,180],[150,188],[190,176],[92,238],[130,232],[170,240],[208,232],[150,150]].map(([x,y],i)=>`<circle class="tw" cx="${x}" cy="${y}" r="4.5" style="--d:${i*.28}s"/>`).join('')}${sn}`,
  team:`<circle cx="150" cy="190" r="92" class="ring"/><polygon class="web" points="150,98 230,144 230,236 150,282 70,236 70,144"/>
    ${[[150,98],[230,144],[230,236],[150,282],[70,236],[70,144]].map(([x,y],i)=>av(x,y+8,i)).join('')}
    <circle class="ball" r="7"><animateMotion dur="5s" repeatCount="indefinite" path="M150 98 L230 144 L230 236 L150 282 L70 236 L70 144 Z"/></circle>`,
  toast:`<g class="g1"><path class="gl" d="M92 150h58l-10 70q-19 14-38 0z"/><rect class="gs" x="118" y="220" width="6" height="62"/><rect class="gs" x="104" y="280" width="34" height="6" rx="3"/><path d="M99 168h44l-4 20q-18 10-36 0z" class="wn"/></g>
    <g class="g2"><path class="gl" d="M208 150h-58l10 70q19 14 38 0z"/><rect class="gs" x="176" y="220" width="6" height="62"/><rect class="gs" x="162" y="280" width="34" height="6" rx="3"/><path d="M201 168h-44l4 20q18 10 36 0z" class="wn"/></g>
    <circle class="pulse" cx="150" cy="145" r="10"/>${Array.from({length:12},(_,i)=>`<circle class="bub" cx="${108+(i*9)%90}" cy="190" r="${2+i%3}" style="--d:${i*.4}s"/>`).join('')}`,
  conf:`<polygon class="spot" points="40,0 90,0 150,300 -20,300"/><rect class="scr" x="110" y="60" width="170" height="104" rx="8"/>
    ${[0,1,2,3].map(i=>`<rect class="bar" x="${128+i*38}" y="${150-[40,62,48,80][i]}" width="22" height="${[40,62,48,80][i]}" rx="3" style="--d:${i*.3}s"/>`).join('')}
    <g class="pr"><circle cx="64" cy="176" r="12"/><path d="M42 232a22 28 0 0144 0z"/></g>
    ${[0,1].map(r=>Array.from({length:7},(_,c)=>`<circle class="au" cx="${34+c*38}" cy="${268+r*26}" r="${9+r}" style="--d:${(r*7+c)*.17}s"/>`).join('')).join('')}`,
  launch:`<g class="rays">${Array.from({length:12},(_,i)=>`<line x1="150" y1="170" x2="150" y2="40" transform="rotate(${i*30} 150 170)"/>`).join('')}</g>
    <ellipse class="ped" cx="150" cy="290" rx="70" ry="14"/><g class="cube"><polygon class="c1" points="150,150 205,180 150,210 95,180"/><polygon class="c2" points="95,180 150,210 150,270 95,240"/><polygon class="c3" points="205,180 150,210 150,270 205,240"/></g>
    ${[[70,90],[240,110],[60,230],[250,250],[210,60]].map(([x,y],i)=>`<path class="sp" d="M${x} ${y-9}l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" style="--d:${i*.5}s"/>`).join('')}`,
  gala:`<g class="rays">${Array.from({length:10},(_,i)=>`<line x1="150" y1="150" x2="150" y2="50" transform="rotate(${i*36} 150 150)"/>`).join('')}</g>
    <path class="tr" d="M108 100h84v32a42 42 0 01-84 0zM108 112H84c0 26 12 40 28 44M192 112h24c0 26-12 40-28 44"/><rect class="tr2" x="140" y="172" width="20" height="44"/><rect class="tr2" x="112" y="216" width="76" height="22" rx="4"/>
    <polygon class="star2" points="150,112 155,126 170,126 158,135 163,150 150,141 137,150 142,135 130,126 145,126"/>${cf}`};
  return `<figure class="scn" aria-label="${esc(lbl)}"><svg viewBox="0 0 300 380" role="img" aria-hidden="true">${S[k]}</svg><figcaption>${esc(lbl)}<small>Animazione illustrativa</small></figcaption></figure>`;}
const bzVid=(f,t,sub)=>`<figure class="bzv"><div class="vc"><video class="lv" data-lv data-rv muted loop playsinline preload="metadata" poster="media/b/${f}.jpg" aria-label="${esc(t)}"><source src="media/b/${f}.mp4" type="video/mp4"></video></div><figcaption><b>${esc(t)}</b><small>${esc(sub)}</small></figcaption></figure>`;
const BVID=[['natale','Cena di Natale aziendale','Macchi Milano'],['rovedine','Team building','Golf Club Le Rovedine'],['karaoke','Serata karaoke aziendale','Evento privato a Milano']];
const goQuote=t=>{BZ.type=t||'';location.hash='#business-preventivo';};
document.addEventListener('click',e=>{const b=e.target.closest('[data-quote]');if(b){e.preventDefault();goQuote(b.dataset.quote);}});
function bzCta(t='Parlaci del vostro evento.'){return `<section class="sec"><div class="wrap"><div class="cta rv"><div><h2>${t}</h2></div><div><p>Raccontaci date, numero di persone e che atmosfera cercate: ti rispondiamo con le location e i servizi più adatti, in un unico preventivo.</p><div class="row" style="margin-top:20px"><a class="btn btn-white" href="#business-preventivo" data-quote="">Richiedi un preventivo ${IC.arr}</a><a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">Scrivici su WhatsApp</a></div></div></div></div></section>`;}
function bzSteps(){const S=[['Raccontaci l’evento','Data, persone e obiettivo: ci bastano due minuti.','1'],['Ricevi le proposte','Selezioniamo location e servizi adatti e li mettiamo in un solo preventivo.','2'],['Visita e conferma','Sopralluogo con il tuo referente e conferma della proposta.','3'],['Goditi l’evento','Il nostro staff coordina location e fornitori il giorno dell’evento.','4']];
 return `<div class="bzs">${S.map(([t,p,n])=>`<div class="bzs-i rv"><span class="n">${n}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`;}
function bizLocations(){
  const zones=['Tutte',...[...new Set(LOCS.map(l=>l.zone))].sort()];
  return{html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Location</span><h1>Le location per i vostri <em class="hl">eventi aziendali.</em></h1><p>Spazi con sale riservate e capienze fino a 500 ospiti, selezionati tra i nostri partner. Filtra per occasione e numero di persone.</p></div></section>
  <section class="sec"><div class="wrap"><div class="chips" id="bo">${BOCC.map(([k,t])=>`<button class="chip ${BZ.occ===k?'on':''}" data-k="${k}">${t}</button>`).join('')}</div>
   <div class="bl-bar" style="margin-top:14px"><label class="srt"><span class="sr">Capienza</span><select id="bcap">${BCAP.map(([v,t])=>`<option value="${v}" ${BZ.cap===v?'selected':''}>${t}</option>`).join('')}</select></label>
   <label class="srt"><span class="sr">Zona</span><select id="bzone">${zones.map(z=>`<option ${BZ.zone===z?'selected':''}>${esc(z)}</option>`).join('')}</select></label>
   <label class="srt"><span class="sr">Ordina</span><select id="bsort"><option value="cap">Capienza maggiore</option><option value="rate">Più apprezzate</option><option value="name">Nome</option></select></label></div>
   <p class="bl-c" id="bcnt"></p><div class="lgrid" id="bgrid"></div><div style="text-align:center;margin-top:26px"><button class="btn btn-line" id="bmore">Mostra altre location</button></div>
   <p class="note" style="margin-top:22px">Gli abbinamenti per occasione sono indicativi, calcolati da capienza e tipo di spazio: li confermiamo nel preventivo. Cerchi qualcosa di molto specifico? <a href="#business-preventivo" data-quote="" style="text-decoration:underline">Raccontacelo</a>.</p></div></section>${bzCta('Non trovi la location giusta?')}${footer()}`,
  after(){const draw=()=>{let r=LOCS.filter(l=>(BZ.occ==='tutte'||bzOcc(l).includes(BZ.occ))&&l.max>=+BZ.cap&&(BZ.zone==='Tutte'||l.zone===BZ.zone));
     r=r.slice().sort((a,b)=>BZ.sort==='cap'?b.max-a.max:BZ.sort==='rate'?(b.rating||0)-(a.rating||0):a.name.localeCompare(b.name));
     $('#bcnt').textContent=r.length+(r.length===1?' location':' location');
     $('#bgrid').innerHTML=r.slice(0,BZ.n).map(bzCard).join('')||'<div class="empty"><h3>Nessuna location con questi filtri</h3><p>Allarga la capienza o la zona, oppure scrivici.</p></div>';
     $('#bmore').style.display=r.length>BZ.n?'':'none';};
    $('#bo').onclick=e=>{const b=e.target.closest('button');if(!b)return;BZ.occ=b.dataset.k;BZ.n=12;$$('#bo .chip').forEach(x=>x.classList.toggle('on',x===b));draw();};
    $('#bcap').onchange=e=>{BZ.cap=e.target.value;BZ.n=12;draw();};$('#bzone').onchange=e=>{BZ.zone=e.target.value;BZ.n=12;draw();};
    $('#bsort').value=BZ.sort;$('#bsort').onchange=e=>{BZ.sort=e.target.value;draw();};$('#bmore').onclick=()=>{BZ.n+=12;draw();};draw();}};
}
const BSV=[
 ['chef','chef','Catering e chef','Dal finger food al servito, con chef in location.',['Aperitivo e apericena','Cene servite e buffet','Menù per intolleranze e preferenze'],'servizio-chef'],
 ['music','music','Musica e intrattenimento','Dj, sax, violino, karaoke e showman per il momento giusto.',['Dj set e playlist su misura','Karaoke di gruppo','Intrattenitore per coinvolgere tutti'],'servizio-musica'],
 ['balloon','balloon','Allestimenti','Palloncini e composizioni nei colori del brand.',['Colori e lettere personalizzati','Pareti e cerchi per le foto','Installazione e ritiro inclusi'],'servizio-allestimenti'],
 ['camera','camera','Foto e video','Fotografo, reel e polaroid per raccontare l’evento.',['Reportage dell’evento','Reel per i canali social','Polaroid per gli ospiti'],'servizio-foto-video'],
 ['spark','spark','Team building e attività','Attività di gruppo, anche a tema: dalla cena con delitto al workshop di cucina.',['Attività di squadra in sala o all’aperto','Format a tema','Su richiesta, anche in esterna'],''],
 ['car','car','Trasporti e logistica','Arrivi e rientri per ospiti e ospiti speciali.',['Limousine per ospiti speciali','Indicazioni e accoglienza','Su richiesta'],'servizio-limousine']];
function bizServizi(){
  const PK=[['Aperitivo di team','Location con area riservata, apericena e musica di sottofondo.',['Location','Apericena','Musica']],['Cena di Natale','Sala riservata, cena servita, dj set e brindisi.',['Location','Cena servita','Dj set']],['Giornata team building','Spazio all’aperto, attività di gruppo e pranzo in giardino.',['Spazio all’aperto','Attività','Pranzo'] ]];
  return{html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Servizi</span><h1>Tutto quello che serve a un <em class="hl">evento aziendale.</em></h1><p>Aggiungi servizi alla location scelta: li coordiniamo noi e li trovi nello stesso preventivo.</p></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Pacchetti di partenza</span><h2>Tre modi per <em class="hl">cominciare.</em></h2></div>
   <div class="bzp">${PK.map(([t,p,i])=>`<article class="rv"><h3>${t}</h3><p>${p}</p><ul class="incl">${i.map(x=>`<li>${x}</li>`).join('')}</ul><button type="button" class="btn btn-red btn-sm" data-quote="${esc(t)}">Preventivo su misura</button></article>`).join('')}</div>
   <p class="note" style="margin-top:14px">I pacchetti sono formati di partenza: composizione e prezzi si definiscono nel preventivo.</p></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Servizi aggiuntivi</span><h2>Componi la tua <em class="hl">proposta.</em></h2></div>
   <div class="bzsv">${BSV.map(([,ic,t,p,l,lk])=>`<article class="rv"><span class="ico">${svg(ic,26)}</span><h3>${t}</h3><p>${p}</p><ul class="incl">${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><button type="button" class="btn btn-line btn-sm" data-quote="${esc(t)}">Aggiungi al preventivo</button>${lk?`<a class="btn btn-line btn-sm" href="#${lk}">Formati e prezzi base</a>`:''}</div></article>`).join('')}</div></div></section>${bzCta('Quale servizio vi serve?')}${footer()}`};
}
function bizPreventivo(){
  const T=BZ.type;
  return{html:`<section class="ph"><div class="wrap"><a class="back" href="#business">← Business</a><span class="eyebrow on-dark" style="display:block;margin-top:14px">Richiedi un preventivo</span><h1>Raccontaci il vostro <em class="hl">evento.</em></h1><p>Ti rispondiamo con location e servizi adatti, in un unico preventivo. Nessun impegno.</p></div></section>
  <section class="sec"><div class="wrap" style="max-width:760px"><div class="side rv" id="bq"><form class="form" id="bf" novalidate>
   <div class="two"><div class="fld"><label for="qa">Azienda</label><input id="qa" autocomplete="organization" placeholder="Nome azienda"></div><div class="fld"><label for="qn">Referente</label><input id="qn" autocomplete="name" placeholder="Nome e cognome"></div></div>
   <div class="two"><div class="fld" id="qef"><label for="qe">Email aziendale</label><input id="qe" type="email" autocomplete="email" placeholder="nome@azienda.it"><span class="err">Inserisci un’email valida.</span></div><div class="fld" id="qpf"><label for="qp">Telefono</label><input id="qp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+39 ..."><span class="err">Inserisci un numero di telefono.</span></div></div>
   <div class="fld"><label for="qt">Tipo di evento</label><select id="qt"><option value="">Scegli…</option>${BTYPES.map(b=>`<option ${b[1]===T?'selected':''}>${b[1]}</option>`).join('')}<option ${T&&!BTYPES.some(b=>b[1]===T)?'selected':''}>${T&&!BTYPES.some(b=>b[1]===T)?esc(T):'Altro'}</option></select></div>
   <div class="two"><div class="fld"><label for="qg">Numero di persone</label><input id="qg" type="number" inputmode="numeric" min="1" placeholder="Es. 80"></div><div class="fld"><label for="qd">Data o periodo</label><input id="qd" placeholder="Es. 12 dicembre, o metà dicembre"></div></div>
   <fieldset class="fld"><legend style="font-size:13px;font-weight:600;margin-bottom:6px">Servizi che vi interessano</legend><div class="chk">${['Catering / chef','Musica e intrattenimento','Allestimenti','Foto e video','Team building','Trasporti'].map(s=>`<label><input type="checkbox" name="qs" value="${s}"> ${s}</label>`).join('')}</div></fieldset>
   <div class="fld"><label for="qm">Note</label><textarea id="qm" placeholder="Zona, budget indicativo, atmosfera che cercate…"></textarea></div>
   <label class="consent"><input type="checkbox" id="qc"> Acconsento al trattamento dei dati per essere ricontattato.</label><button class="btn btn-red" type="submit">Invia la richiesta ${IC.arr}</button></form></div>
   <p class="note" style="margin-top:14px">Preferisci parlare? <a href="tel:+390281260365"><b>+39 02 8126 0365</b></a> · <a href="${WA}" target="_blank" rel="noopener"><b>WhatsApp</b></a></p></div></section>${footer()}`,
  after(){$('#bf').onsubmit=e=>{e.preventDefault();const em=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#qe').value),ph=$('#qp').value.replace(/\D/g,'').length>=6;
    $('#qef').classList.toggle('bad',!em);$('#qpf').classList.toggle('bad',!ph);if(!em){$('#qe').focus();return;}if(!ph){$('#qp').focus();return;}if(!$('#qc').checked){$('#qc').focus();return;}
    $('#bq').innerHTML=`<div class="ok-box"><h3>Richiesta ricevuta (demo)</h3><p>Grazie${$('#qn').value?' '+esc($('#qn').value):''}. Il referente business ti scrive all’indirizzo indicato con le proposte per ${esc($('#qt').value||'il vostro evento')}.</p><a class="btn btn-dark btn-sm" href="#business-location">Intanto guarda le location</a></div>`;};}};
}
/* ---------- BUSINESS: dati, menu, home, casi d'uso, esperienze ---------- */
Object.assign(SV,{
 glass:'M7 3h10l-1 8a4 4 0 01-8 0zM12 15v6M8 21h8',
 key:'M15 7a4 4 0 11-2.8 6.8L4 22l-1-1 2-2-1-1 2-2 1 1 3-3A4 4 0 0115 7zM16 9h.01',
 flag:'M5 21V4M5 5h13l-2 4 2 4H5',
 palette:'M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-5-4-11-8-11zM7.5 11h.01M10 7h.01M15 7.5h.01',
 map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
 lock:'M6 11h12v10H6zM8 11V8a4 4 0 018 0v3M12 15v2',
 users:'M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M16 4.1a3.5 3.5 0 010 6.8',
 chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 check:'M5 12l5 5 9-10',
 mail:'M3 6h18v12H3zM3 7l9 7 9-7',
 qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6h-3',
 euro:'M18 6a7 7 0 100 12M4 10h10M4 14h10',
 clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
 plus:'M12 5v14M5 12h14'});
function slot(id,kind,ratio,desc,cls=''){return `<div class="slot ${cls}" data-slot="${id}" data-kind="${kind}" data-ratio="${ratio}" data-desc="${esc(desc)}" style="aspect-ratio:${ratio.replace(':','/')}"><span class="sl-i">${kind==='Clip'?'▶':svg('camera',18)}</span><b>${id}</b><span>${kind} · ${ratio}</span><small>${esc(desc)}</small></div>`;}
const sbadge=(id,kind,ratio,desc)=>`<i class="sl-b" data-slot="${id}" data-kind="${kind}" data-ratio="${ratio}" data-desc="${esc(desc)}">${kind==='Clip'?'▶':'▣'} ${id}</i>`;
const mph=(f,alt,r='4/3',cls='')=>`<figure class="mph ${cls}" style="aspect-ratio:${r}"><img src="media/b/p/${f}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
const AIILL='<p class="ill">Immagine illustrativa creata con l’intelligenza artificiale.</p>';
const EXPH={'cena-con-delitto':['i36','i35'],'workshop-cucina':['i13','i14'],'karaoke-aziendale':['i25','i26'],'escape-room':['i45','i29'],'olimpiadi-aziendali':['i19','i18'],'caccia-tesoro':['i15','i46'],'aperitivo-mixology':['i03','i02'],'degustazione-vini':['i43','i42'],'laboratorio-creativo':['i24','i23'],'tour-design':['i10','i34']};
const USOH={'marketing-sales':'i03','hr-people':'i13','office-manager':'i41','offsite-retreat':'i16','team-building':'i18','convention-conferenze':'i44','kickoff-commerciali':'i10','brand-activation':'i33','eventi-clienti':'i42','cene-natale':'i06','roadshow':'i15','management':'i43','premiazioni-incentive':'i11','startup':'i23','pmi':'i07','grandi-aziende':'i19'};
const LOGOS=[['castadiva','Casta Diva Group'],['elal','El Al Israel Airlines'],['fideuram','Fideuram Intesa Sanpaolo Private Banking'],['havas','Havas'],['fast','Fast Aerospace'],['ariel','Ariel Medical by Cosmo Clinic'],['suncubes','Suncubes'],['newtt','A.S.D. New TT Pieve Emanuele']];
const BTPH={xmas:'i09',team:'i17',toast:'i30',conf:'i44',launch:'i33',gala:'i21'};
const pill=(t,c)=>`<span class="pill ${c}">${t}</span>`;
const euro=n=>'€ '+Number(n).toLocaleString('it-IT');

/* ----- casi d'uso ----- */
const UGR=[['team','Per team'],['tipo','Per tipo di evento'],['dim','Per dimensione aziendale']];
const USO=[
 {k:'marketing-sales',g:'team',t:'Marketing e Sales',s:'Eventi che avvicinano clienti e prospect.',intro:'Lanci, open house, cene con i clienti e kick-off commerciali: ti aiutiamo a trovare il posto giusto e a gestire tutto il resto, così tu pensi al messaggio.',pts:['Location con allestimento su misura per raccontare il brand','Foto e video dell’evento pronti da usare sui canali','Lista ospiti e conferme gestite con la piattaforma'],occ:'toast',cap:50,sc:'launch',exp:['aperitivo-mixology','laboratorio-creativo','degustazione-vini']},
 {k:'hr-people',g:'team',t:'HR e People',s:'Momenti che fanno sentire il team parte di qualcosa.',intro:'Cene di Natale, welcome day, premiazioni e giornate di team building: eventi pensati per le persone, con un solo referente che coordina location e fornitori.',pts:['Formati per gruppi piccoli e grandi','Menù per intolleranze e preferenze alimentari','Attività di gruppo adatte a tutti'],occ:'xmas',cap:30,sc:'xmas',exp:['cena-con-delitto','workshop-cucina','karaoke-aziendale']},
 {k:'office-manager',g:'team',t:'Office Manager ed Executive Assistant',s:'Meno mail, meno fornitori, un solo interlocutore.',intro:'Se l’evento lo organizzi tra mille altre cose, ti serve qualcuno che faccia il lavoro pesante: ricerca della location, preventivi a confronto, coordinamento e logistica.',pts:['Un referente e un preventivo unico','Confronto tra location in pochi minuti','Promemoria e ultimi aggiustamenti gestiti da noi'],occ:'toast',cap:20,sc:'toast',exp:['aperitivo-mixology','degustazione-vini','caccia-tesoro']},
 {k:'offsite-retreat',g:'tipo',t:'Offsite e retreat',s:'Una giornata lontano dalla scrivania.',intro:'Spazi con giardino, sale riservate e attività di gruppo per ragionare insieme, fare squadra e staccare.',pts:['Sala per le sessioni di lavoro e spazio per pausa e pranzo','Attività all’aperto o in sala','Su richiesta, anche più giornate'],occ:'team',cap:20,sc:'team',exp:['olimpiadi-aziendali','caccia-tesoro','workshop-cucina']},
 {k:'team-building',g:'tipo',t:'Team building',s:'Fare gruppo giocando, non in sala riunioni.',intro:'Attività a squadre, in piscina, in giardino o in sala: scegli il formato giusto per il tuo gruppo e la stagione.',pts:['Giochi e sfide per tutti i livelli','Spazi all’aperto con area pranzo','Servizio di catering e musica incluso, se serve'],occ:'team',cap:20,sc:'team',exp:['olimpiadi-aziendali','escape-room','workshop-cucina']},
 {k:'convention-conferenze',g:'tipo',t:'Convention e conferenze',s:'Sale pronte per parlare, ascoltare e incontrarsi.',intro:'Location con sala riservata e spazio per la pausa pranzo o il cocktail finale: ti aiutiamo con setup, ospiti e tempi.',pts:['Sale con capienza adatta al vostro numero di ospiti','Catering per pause e pranzi','Gestione degli ospiti e accrediti'],occ:'conf',cap:60,sc:'conf',exp:['degustazione-vini','tour-design','laboratorio-creativo']},
 {k:'kickoff-commerciali',g:'tipo',t:'Kick-off commerciali',s:'Il via all’anno, con energia.',intro:'Una mattina di lavoro e una serata per ripartire insieme: sala per la presentazione, cena e un momento di gruppo.',pts:['Sala per presentazioni e momento conviviale','Attività di gruppo per sciogliere l’atmosfera','Cena o aperitivo finale nella stessa location'],occ:'conf',cap:50,sc:'conf',exp:['olimpiadi-aziendali','karaoke-aziendale','escape-room']},
 {k:'brand-activation',g:'tipo',t:'Brand activation e lanci',s:'Un luogo che racconta il brand.',intro:'Lanci di prodotto, open house e serate di presentazione: location scenografiche, allestimenti su misura, foto e video.',pts:['Spazi con carattere e allestimento coordinato','Contenuti foto e video per i canali del brand','Accoglienza e lista ospiti sotto controllo'],occ:'toast',cap:50,sc:'launch',exp:['aperitivo-mixology','laboratorio-creativo','tour-design']},
 {k:'eventi-clienti',g:'tipo',t:'Eventi per clienti',s:'Fare buona impressione, con naturalezza.',intro:'Cene, aperitivi e serate esclusive per clienti e partner: ambienti curati e un servizio che non si nota.',pts:['Location riservate, con atmosfera giusta','Menù curati e musica adatta','Un referente presente il giorno dell’evento'],occ:'toast',cap:30,sc:'toast',exp:['degustazione-vini','aperitivo-mixology','tour-design']},
 {k:'cene-natale',g:'tipo',t:'Cene di Natale e di fine anno',s:'Brindare insieme, senza pensieri.',intro:'La cena di Natale aziendale in una location privata: sala riservata, menù, musica e brindisi. Ci pensiamo noi, dall’invito al dopocena.',pts:['Sale riservate fino a centinaia di ospiti','Cena servita o buffet, dj set e intrattenimento','Prenota presto: dicembre si riempie in fretta'],occ:'xmas',cap:30,sc:'xmas',exp:['cena-con-delitto','karaoke-aziendale','degustazione-vini']},
 {k:'roadshow',g:'tipo',t:'Roadshow e serie di eventi',s:'Lo stesso evento, più volte, senza ripartire da zero.',intro:'Quando un format va ripetuto in più date o in più sedi, serve un metodo: stessa regia, stessi fornitori, report unico.',pts:['Un solo referente per tutte le date','Format ripetibili e confrontabili','Report con le presenze per ogni evento'],occ:'toast',cap:30,sc:'conf',exp:['aperitivo-mixology','laboratorio-creativo','tour-design']},
 {k:'management',g:'tipo',t:'Eventi per il management',s:'Pochi ospiti, massima cura.',intro:'Cene riservate, serate esclusive e incontri di vertice in location selezionate, con discrezione e attenzione ai dettagli.',pts:['Spazi riservati e discreti','Menù e servizio di alto livello','Logistica e accoglienza gestite da noi'],occ:'toast',cap:10,sc:'gala',exp:['degustazione-vini','tour-design','workshop-cucina']},
 {k:'premiazioni-incentive',g:'tipo',t:'Premiazioni e incentive',s:'Dire grazie nel modo giusto.',intro:'Serate di gala, premiazioni e momenti di riconoscimento per chi ha raggiunto un risultato: palco, musica, foto e ricordo.',pts:['Serate con palco, musica e presentatore','Foto e video per celebrare i premiati','Allestimenti in linea con il tema'],occ:'festa',cap:60,sc:'gala',exp:['karaoke-aziendale','laboratorio-creativo','degustazione-vini']},
 {k:'startup',g:'dim',t:'Startup',s:'Il primo evento di team, senza fare gli organizzatori.',intro:'Poco tempo, budget attento, voglia di fare bella figura: formati semplici per far crescere il gruppo e festeggiare i traguardi.',pts:['Formati leggeri e flessibili','Preventivo chiaro e senza sorprese','Nessuna burocrazia: ci pensiamo noi'],occ:'toast',cap:15,sc:'toast',exp:['aperitivo-mixology','escape-room','karaoke-aziendale']},
 {k:'pmi',g:'dim',t:'PMI',s:'Eventi per squadre che si conoscono bene.',intro:'Dalla cena di Natale all’anniversario dell’azienda: coinvolgi tutti, dall’amministrazione agli operativi, con un unico referente.',pts:['Capienze da 30 a diverse centinaia di ospiti','Formati che funzionano per gruppi misti','Fatturazione e documenti semplici'],occ:'xmas',cap:30,sc:'xmas',exp:['cena-con-delitto','olimpiadi-aziendali','workshop-cucina']},
 {k:'grandi-aziende',g:'dim',t:'Grandi aziende',s:'Più sedi, più team, stessa qualità.',intro:'Eventi per centinaia di persone o serie di appuntamenti: coordinamento dei fornitori, gestione ospiti e report per più referenti interni.',pts:['Location con grandi capienze','Gestione ospiti su larga scala con la piattaforma','Referenti diversi, un unico punto di contatto Keyday'],occ:'conf',cap:150,sc:'conf',exp:['tour-design','laboratorio-creativo','degustazione-vini']}];
const usoLink=u=>`<a href="#business-uso-${u.k}"><span>${u.t}</span><i>${IC.arr}</i></a>`;

/* ----- esperienze ----- */
const ECAT=['Giochi e storie','Cucina e drink','Musica','Outdoor e sport','Arte e design'];
const EXPS=[
 {k:'cena-con-delitto',t:'Cena con delitto',cat:'Giochi e storie',ic:'key',col:'#4A1F26',set:'In sala',occ:'xmas',s:'Una cena in cui ognuno ha un ruolo e il colpevole è tra voi.',d:'Ogni ospite riceve un personaggio e deve scoprire indizi durante la cena. Una serata che fa parlare anche chi di solito non si conosce.',ideal:['Cene di Natale','Nuovi team','Gruppi misti'],st:['Ogni ospite riceve un personaggio','Si cena e si raccolgono gli indizi','Ognuno accusa il suo sospettato e a fine cena arriva la verità']},
 {k:'workshop-cucina',t:'Workshop di cucina',cat:'Cucina e drink',ic:'chef',col:'#2A3558',set:'In sala',occ:'xmas',s:'Si cucina insieme, poi si mangia quello che si è preparato.',d:'Uno chef guida il gruppo nella preparazione di un menù: lavoro di squadra e cena finale in un’unica esperienza.',ideal:['Team building','Piccoli gruppi','Clienti'],st:['Lo chef presenta il menù','Squadre al lavoro ai fornelli','Si mangia insieme quello che si è cucinato']},
 {k:'karaoke-aziendale',t:'Karaoke aziendale',cat:'Musica',ic:'music',col:'#5B2BD1',set:'In sala',occ:'festa',s:'Il modo più rapido per rompere il ghiaccio.',d:'Palco, microfoni e un presentatore che coinvolge anche i più timidi: duetti, sfide tra reparti e canzoni cantate tutti insieme.',ideal:['Cene di Natale','Kick-off','Premiazioni'],st:['Allestimento di palco e audio','Il presentatore apre le danze con i brani di gruppo','Duetti, sfide tra reparti e finale per tutti']},
 {k:'escape-room',t:'Escape room',cat:'Giochi e storie',ic:'lock',col:'#252A33',set:'In sala',occ:'team',s:'Squadre contro il tempo per risolvere gli enigmi.',d:'Si gioca a squadre per risolvere enigmi entro un tempo limite: comunicazione e ruoli emergono da soli. Disponibile su richiesta.',ideal:['Team building','Startup','Gruppi piccoli'],st:['Briefing e divisione in squadre','Si gioca contro il tempo','Debriefing: cosa ha funzionato nel gruppo']},
 {k:'olimpiadi-aziendali',t:'Olimpiadi aziendali',cat:'Outdoor e sport',ic:'flag',col:'#1F6F5B',set:'All’aperto',occ:'team',s:'Giochi di squadra all’aria aperta, con classifica finale.',d:'Staffette, giochi a punti e sfide a squadre in giardino o a bordo piscina, pensate per far muovere e ridere tutto il gruppo.',ideal:['Offsite','Team building','Estate'],st:['Squadre e nomi di battaglia','Giochi a punti tra sport e sfide curiose','Premiazione e brindisi finale']},
 {k:'caccia-tesoro',t:'Caccia al tesoro in città',cat:'Outdoor e sport',ic:'map',col:'#0F4C5C',set:'All’aperto',occ:'toast',s:'Milano come campo di gioco.',d:'Squadre con una mappa e degli indizi da seguire tra le vie del centro, fino all’arrivo in location con aperitivo finale.',ideal:['Team building','Gruppi nuovi','Primavera e autunno'],st:['Partenza con mappa e primo indizio','Tappe e prove lungo il percorso','Arrivo in location con aperitivo']},
 {k:'aperitivo-mixology',t:'Aperitivo con mixology',cat:'Cucina e drink',ic:'glass',col:'#9C2F6B',set:'In sala o all’aperto',occ:'toast',s:'Impari a fare i cocktail, poi li bevi.',d:'Un bartender insegna a preparare alcuni cocktail e ogni squadra crea il suo. Ideale come apertura o chiusura di un evento.',ideal:['Eventi per clienti','After-work','Lanci'],st:['Il bartender presenta ingredienti e tecniche','Ogni squadra prepara il suo drink','Assaggio, votazione e musica']},
 {k:'degustazione-vini',t:'Degustazione guidata',cat:'Cucina e drink',ic:'glass',col:'#4A1F26',set:'In sala',occ:'toast',s:'Una degustazione per clienti e management.',d:'Un sommelier accompagna gli ospiti in assaggi guidati con abbinamenti. Formato elegante, adatto a gruppi non troppo numerosi.',ideal:['Eventi per clienti','Management','Convention'],st:['Accoglienza con calice di benvenuto','Assaggi guidati con abbinamenti','Domande al sommelier e chiusura conviviale']},
 {k:'laboratorio-creativo',t:'Laboratorio creativo',cat:'Arte e design',ic:'palette',col:'#C23A46',set:'In sala',occ:'toast',s:'Costruire qualcosa insieme, con le mani.',d:'Un workshop di design o artigianato: ogni gruppo realizza un oggetto da portare in ufficio o da regalare, anche nei colori del brand.',ideal:['Brand activation','Team building','Clienti'],st:['Presentazione del tema','Costruzione in piccoli gruppi','Esposizione dei lavori e foto di gruppo']},
 {k:'tour-design',t:'Tour architettura e design',cat:'Arte e design',ic:'map',col:'#252A33',set:'All’aperto',occ:'toast',s:'Milano vista da chi la progetta.',d:'Una passeggiata guidata tra edifici, cortili e showroom del design, con aperitivo di chiusura in location.',ideal:['Clienti internazionali','Management','Convention'],st:['Ritrovo e introduzione','Passeggiata tra edifici e cortili','Aperitivo di chiusura in location']}];
const expN=e=>String(EXPS.indexOf(e)+1).padStart(2,'0');
function expCard(e){const n=expN(e);
 return `<a class="exc" href="#business-esperienza-${e.k}" data-cat="${esc(e.cat)}"><div class="exc-c" style="--c:${e.col}"><img src="media/b/p/${EXPH[e.k][0]}.jpg" alt="${esc(e.t)}" loading="lazy" decoding="async"><span class="exc-t">${e.cat}</span></div>
  <div class="exc-b"><h3>${e.t}</h3><p>${e.s}</p><span class="rd">Scopri l’esperienza ${IC.arr}</span></div></a>`;}

/* ----- menu (desktop mega + mobile) ----- */
const NAVB=[
 {r:'business-piattaforma',t:'Piattaforma',dd:'piatt'},
 {r:'business-location',t:'Location'},
 {r:'business-uso',t:'Casi d’uso',dd:'uso'},
 {r:'business-esperienze',t:'Esperienze'},
 {r:'business-casi',t:'Casi studio'},
 {r:'business-risorse',t:'Risorse',dd:'ris'}];
const DDL={
 piatt:[['business-piattaforma','Piattaforma Keyday','Eventi, budget, fornitori e ospiti in un posto solo'],['business-guest-management','Guest management','Inviti, conferme e check-in'],['business-preventivo','Richiedi una demo','Te la mostriamo in 20 minuti','Demo della piattaforma']],
 ris:[['business-risorse','Guide e articoli','Consigli per organizzare eventi'],['diventa-partner','Diventa partner','Per location e fornitori'],['chi-siamo','Chi siamo','Il team di Keyday']]};
function ddPanel(k){
 if(k==='uso')return `<div class="dd-g3"><div class="dd-i"><h3>Eventi pensati per ogni team</h3><p>Scegli per team, per tipo di evento o per dimensione aziendale.</p><a class="btn btn-line-d btn-sm" href="#business-uso">Tutti i casi d’uso</a></div>${UGR.map(([g,t])=>`<div><h5>${t}</h5>${USO.filter(u=>u.g===g).map(usoLink).join('')}</div>`).join('')}</div>`;
 const L=DDL[k];return `<div class="dd-g2"><div class="dd-i"><h3>${k==='piatt'?'Tutto l’evento in un posto solo':'Per saperne di più'}</h3><p>${k==='piatt'?'Dalla scelta della location agli ospiti, passando per budget e fornitori.':'Guide, partner e persone di Keyday.'}</p></div><div class="dd-l">${L.map(([r,t,p,q])=>`<a href="#${r}" ${q?`data-quote="${esc(q)}"`:''}><b>${t}</b><small>${p}</small></a>`).join('')}</div></div>`;}
function bizNavHTML(){return NAVB.map(i=>i.dd?`<div class="ni"><a href="#${i.r}" data-r="${i.r}" data-dd="${i.dd}" aria-expanded="false">${i.t}<i class="car"></i></a></div>`:`<div class="ni"><a href="#${i.r}" data-r="${i.r}">${i.t}</a></div>`).join('');}
function bizMobileHTML(){return NAVB.map(i=>{
 if(!i.dd)return `<a class="l" href="#${i.r}">${i.t}<span>→</span></a>`;
 const inner=i.dd==='uso'?UGR.map(([g,t])=>`<h5>${t}</h5>${USO.filter(u=>u.g===g).map(u=>`<a href="#business-uso-${u.k}">${u.t}</a>`).join('')}`).join(''):DDL[i.dd].map(([r,t,,q])=>`<a href="#${r}" ${q?`data-quote="${esc(q)}"`:''}>${t}</a>`).join('');
 return `<details class="mmd"><summary>${i.t}<span>+</span></summary><div class="mmd-b"><a href="#${i.r}" class="all">Vai a ${i.t}</a>${inner}</div></details>`;}).join('');}

/* ----- home business ----- */
function miniDash(){return `<div class="mk"><div class="mk-bar"><i></i><i></i><i></i><span>Piattaforma Keyday · bozza di design</span></div><div class="mk-b">
 <div class="mk-h"><div><small>Evento</small><b>Cena di Natale · 12 dicembre</b></div>${pill('In pianificazione','warn')}</div>
 <div class="kpis"><div><small>Invitati</small><b>80</b></div><div><small>Confermati</small><b>52</b></div><div><small>Budget usato</small><b>86%</b></div></div>
 <div class="mk-t">${[['Location','Confermata','ok'],['Catering','In corso','warn'],['Musica','Da confermare','no']].map(([a,b,c])=>`<div><span>${a}</span>${pill(b,c)}</div>`).join('')}</div><p class="ex">Dati di esempio</p></div></div>`;}
function business(){
  const n=LOCS.length,mx=Math.max(...LOCS.map(l=>l.max));
  const top=LOCS.slice().sort((a,b)=>b.max-a.max).slice(0,6);
  const MQ=['Cene di Natale','Team building','Convention','Kick-off','Lanci di prodotto','Gala e premiazioni','Offsite'];
  return{title:'KEYDAY Business · Eventi aziendali a Milano',html:`
  <section class="bh" aria-label="Keyday Business">
   <div class="bh-v" aria-hidden="true">${BVID.map(([f],i)=>`<video class="lv" data-lv data-rv muted loop playsinline preload="${i?'metadata':'auto'}" poster="media/b/${f}.jpg"><source src="media/b/${f}.mp4" type="video/mp4"></video>`).join('')}</div>
   <div class="bh-in"><span class="eyebrow on-dark">Keyday Business · Milano</span>
    <h1><span>Eventi</span><span>aziendali</span><span class="r">che restano.</span></h1>
    <div class="bh-row"><div><p class="lead">Location, esperienze e organizzazione per eventi di team e di clienti. Un referente, un preventivo, e una piattaforma per tenere tutto sotto controllo.</p>
     <div class="hero-cta"><a class="btn btn-red" href="#business-preventivo" data-quote="">Organizza il tuo evento ${IC.arr}</a><a class="btn btn-ghost" href="#business-piattaforma">Scopri la piattaforma</a></div></div>
     <dl class="bh-st"><div><dt>${n}</dt><dd>location partner</dd></div><div><dt>${mx}</dt><dd>ospiti nella sala più grande</dd></div><div><dt>1</dt><dd>referente, un solo preventivo</dd></div></dl></div></div>
   <div class="scroll-hint" aria-hidden="true"><span>Scorri</span><i></i></div></section>
  <div class="bmq" aria-hidden="true"><div>${Array(4).fill(MQ.map(t=>`<span>${t}</span>`).join('')).join('')}</div></div>
  <section class="sec dark bst"><div class="wrap"><p class="rv">Pensiamo, organizziamo e <em class="hl">gestiamo</em> eventi aziendali a Milano: dalla <em class="hl">location</em> al giorno dell’evento, fino al <em class="hl">report</em> finale.</p></div></section>
  <section class="sec"><div class="wrap"><div class="bnum rv"><div><b>${n}</b><span>location partner a Milano</span></div><div><b>${BTYPES.length}</b><span>formati di evento</span></div><div><b>${EXPS.length}</b><span>esperienze da aggiungere</span></div><div><b>${USO.length}</b><span>casi d’uso per ogni team</span></div></div></div></section>
  <section class="sec dark"><div class="wrap bpl"><div class="rv"><span class="eyebrow on-dark">Piattaforma</span><h2>Tutto l’evento, <em class="hl">in un posto solo.</em></h2><p>Brief, proposte di location, budget, fornitori e ospiti. Tu segui lo stato, noi lavoriamo ai dettagli.</p>
    <ul class="bz-pts v"><li>Confronto tra location e preventivi</li><li>Budget e fornitori sempre aggiornati</li><li>Guest management: inviti, conferme e check-in</li></ul>
    <div class="row" style="margin-top:22px"><a class="btn btn-red" href="#business-piattaforma">Esplora la piattaforma ${IC.arr}</a><a class="btn btn-ghost" href="#business-guest-management">Guest management</a></div></div><div class="rv">${miniDash()}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Casi d’uso</span><h2>Eventi pensati per <em class="hl">ogni team.</em></h2></div>
   <div class="bus rv">${UGR.map(([g,t])=>`<div><h5>${t}</h5>${USO.filter(u=>u.g===g).slice(0,g==='tipo'?6:3).map(usoLink).join('')}${g==='tipo'?'<a class="more" href="#business-uso"><span>Tutti i casi d’uso</span><i>'+IC.arr+'</i></a>':''}</div>`).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Esperienze</span><h2>Da aggiungere all’evento, <em class="hl">per farlo ricordare.</em></h2></div><a class="btn btn-line btn-sm" href="#business-esperienze">Tutte le esperienze</a></div>
   <div class="bex">${EXPS.map(expCard).join('')}</div></div></section>
  <section class="sec dark"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow on-dark">Casi studio</span><h2>Eventi veri, <em class="hl">in location vere.</em></h2></div><a class="btn btn-ghost btn-sm" href="#business-casi">Tutti i casi studio</a></div>
   <div class="bcs">${CASI.map(c=>caseBig(c)).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Location</span><h2>Spazi per ogni <em class="hl">dimensione di evento.</em></h2></div><a class="btn btn-line btn-sm" href="#business-location">Tutte le location</a></div>
   <div class="lgrid">${top.map(bzCard).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Hanno scelto Keyday</span><h2>Aziende che <em class="hl">ci hanno scelto.</em></h2></div>
   <div class="blg rv">${LOGOS.map(([f,n])=>`<div class="lg-i"><img src="media/b/l/${f}.png" alt="${esc(n)}" loading="lazy" decoding="async"></div>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Come lavoriamo</span><h2>Dalla richiesta all’evento in <em class="hl">quattro passi.</em></h2></div>${bzSteps()}
   <div class="rv" style="margin-top:28px">${mph('i41','Lo staff Keyday al lavoro durante l’allestimento di un evento aziendale','21/9','wide')}</div></div></section>
  <section class="sec mist"><div class="wrap two-col"><div class="rv"><span class="eyebrow">Domande frequenti</span><h2 style="font-size:clamp(28px,5vw,44px);margin:12px 0 0">Prima di <em class="hl">scriverci.</em></h2></div>
   <div class="faq rv">${[['Quante persone possiamo ospitare?','Le nostre location partner vanno da pochi ospiti a '+mx+': nel preventivo ti proponiamo quelle adatte al vostro gruppo.'],['Possiamo aggiungere servizi ed esperienze?','Sì: musica, chef, allestimenti, foto e video si aggiungono alla stessa proposta, insieme alle esperienze di team.'],['Quanto costa?','Dipende da location, formato e numero di persone: ricevi un preventivo su misura, senza impegno.'],['Dobbiamo scegliere noi la location?','Come preferisci: puoi indicarcene una o lasciarci proporre una selezione.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>${bzCta('Che evento hai in mente?')}${footer()}`};
}

/* ----- casi d'uso ----- */
function bizUsoHub(){
  return{title:'Casi d’uso · KEYDAY Business',html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Casi d’uso</span><h1>Eventi pensati per <em class="hl">ogni team.</em></h1><p>Scegli per team, per tipo di evento o per dimensione aziendale.</p></div></section>
  ${UGR.map(([g,t],i)=>`<section class="sec ${i%2?'mist':''}"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">${t}</span></div><div class="uhub">${USO.filter(u=>u.g===g).map(u=>`<a class="rv" href="#business-uso-${u.k}"><span class="ico">${svg(g==='team'?'users':g==='dim'?'chart':'spark',24)}</span><h3>${u.t}</h3><p>${u.s}</p><span class="rd">Scopri ${IC.arr}</span></a>`).join('')}</div></div></section>`).join('')}${bzCta()}${footer()}`};
}
function bizUso(k){
  const u=USO.find(x=>x.k===k);if(!u)return business();
  const locs=LOCS.filter(l=>bzOcc(l).includes(u.occ)&&l.max>=u.cap).sort((a,b)=>b.max-a.max).slice(0,3);
  const others=USO.filter(x=>x.g===u.g&&x.k!==k).slice(0,4);
  return{title:u.t+' · Casi d’uso · KEYDAY Business',html:`<section class="svh-hero uh"><div class="wrap"><div class="svh-t"><a class="back" href="#business-uso">← Casi d’uso</a><span class="eyebrow on-dark">${UGR.find(g=>g[0]===u.g)[1]}</span><h1>${u.t}</h1><p class="lead">${u.intro}</p>
    <div class="row"><a class="btn btn-red" href="#business-preventivo" data-quote="${esc(u.t)}">Richiedi un preventivo ${IC.arr}</a><a class="btn btn-ghost" href="#business-location">Guarda le location</a></div></div><div>${mph(USOH[u.k],u.t,'4/3','hp')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Cosa ti garantiamo</span><h2>Meno pensieri, <em class="hl">più evento.</em></h2></div><div class="bzs t3">${u.pts.map((p,i)=>`<div class="bzs-i rv"><span class="n">${i+1}</span><h3>${p}</h3></div>`).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Esperienze consigliate</span><h2>Da aggiungere <em class="hl">al programma.</em></h2></div><a class="btn btn-line btn-sm" href="#business-esperienze">Tutte le esperienze</a></div><div class="bex g3">${u.exp.map(x=>expCard(EXPS.find(e=>e.k===x))).join('')}</div></div></section>
  ${locs.length?`<section class="sec"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Location adatte</span><h2>Alcuni spazi <em class="hl">da cui partire.</em></h2></div><a class="btn btn-line btn-sm" href="#business-location">Tutte le location</a></div><div class="lgrid">${locs.map(bzCard).join('')}</div><p class="note" style="margin-top:18px">Selezione indicativa in base a capienza e tipo di spazio: la conferma arriva con il preventivo.</p></div></section>`:''}
  <section class="sec dark"><div class="wrap"><div class="sec-h rv"><span class="eyebrow on-dark">Altri casi d’uso</span></div><div class="bus one">${others.map(usoLink).join('')}<a class="more" href="#business-uso"><span>Tutti i casi d’uso</span><i>${IC.arr}</i></a></div></div></section>${bzCta('Parlaci del vostro '+u.t.toLowerCase()+'.')}${footer()}`};
}
/* ----- esperienze ----- */
function bizEsperienze(){
  return{title:'Esperienze per eventi aziendali · KEYDAY Business',html:`<section class="svh-hero uh"><div class="wrap"><div class="svh-t"><span class="eyebrow on-dark">Business · Esperienze</span><h1>Esperienze da vivere <em class="hl">insieme.</em></h1><p class="lead">Attività di gruppo da aggiungere a qualsiasi evento: giochi, cucina, musica, sport e design. Le coordiniamo noi con la location.</p><div class="row"><a class="btn btn-red" href="#business-preventivo" data-quote="Team building">Richiedi un preventivo ${IC.arr}</a></div></div><div class="hpv"><video class="lv" data-lv muted loop playsinline preload="metadata" poster="media/b/e/hero.jpg" aria-label="Esperienze di team: brindisi, rafting, aperitivo e cena"><source src="media/b/e/hero.mp4" type="video/mp4"></video></div></div></section>
  <section class="sec"><div class="wrap"><div class="chips" id="ec"><button class="chip on" data-c="">Tutte <small>${EXPS.length}</small></button>${ECAT.map(c=>`<button class="chip" data-c="${esc(c)}">${c} <small>${EXPS.filter(e=>e.cat===c).length}</small></button>`).join('')}</div>
   <div class="exg" id="eg" style="margin-top:22px">${EXPS.map(expCard).join('')}</div>
   <p class="note" style="margin-top:22px">Durata, numero di partecipanti e prezzo si definiscono nel preventivo, in base a location e gruppo. Hai un’idea diversa? <a href="#business-preventivo" data-quote="Team building" style="text-decoration:underline">Raccontacela</a>.</p></div></section>${bzCta('Quale esperienza fa per voi?')}${footer()}`,
  after(){$('#ec').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#ec .chip').forEach(x=>x.classList.toggle('on',x===b));$$('#eg .exc').forEach(c=>c.style.display=(!b.dataset.c||c.dataset.cat===b.dataset.c)?'':'none');};}};
}
function bizEsperienza(k){
  const e=EXPS.find(x=>x.k===k);if(!e)return bizEsperienze();const n=expN(e);
  const locs=LOCS.filter(l=>bzOcc(l).includes(e.occ)).sort((a,b)=>b.max-a.max).slice(0,3);
  const alt=EXPS.filter(x=>x.cat===e.cat&&x.k!==k).concat(EXPS.filter(x=>x.cat!==e.cat)).slice(0,3);
  return{title:e.t+' · Esperienze · KEYDAY Business',html:`<section class="svh-hero uh" style="--c:${e.col}"><div class="wrap"><div class="svh-t"><a class="back" href="#business-esperienze">← Esperienze</a><span class="eyebrow on-dark">${e.cat}</span><h1>${e.t}</h1><p class="lead">${e.d}</p>
   <div class="row"><span class="tag dk">${e.set}</span>${e.ideal.map(t=>`<span class="tag dk">${t}</span>`).join('')}</div>
   <div class="row" style="margin-top:6px"><a class="btn btn-red" href="#business-preventivo" data-quote="${esc(e.t)}">Aggiungila al preventivo ${IC.arr}</a></div></div><div class="vslot"><video class="lv vv" data-lv muted loop playsinline preload="metadata" poster="media/b/e/esp-${n}.jpg" aria-label="${esc(e.t)}"><source src="media/b/e/esp-${n}.mp4" type="video/mp4"></video></div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Come si svolge</span><h2>Tre momenti, <em class="hl">una serata.</em></h2></div><div class="bzs t3">${e.st.map((p,i)=>`<div class="bzs-i rv"><span class="n">${i+1}</span><h3>${p}</h3></div>`).join('')}</div>
   <div class="rv" style="margin-top:24px">${mph(EXPH[e.k][1],e.t+': il gruppo in azione','16/9','wide')}${AIILL}</div></div></section>
  <section class="sec mist tight"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Perfetta per</span><h2>Quando <em class="hl">funziona meglio.</em></h2></div><div class="chips">${e.ideal.map(t=>`<span class="chip on">${t}</span>`).join('')}<span class="chip">${e.set}</span></div></div></section>
  ${locs.length?`<section class="sec"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Dove farla</span><h2>Location <em class="hl">adatte.</em></h2></div><a class="btn btn-line btn-sm" href="#business-location">Tutte le location</a></div><div class="lgrid">${locs.map(bzCard).join('')}</div></div></section>`:''}
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Altre esperienze</span></div><div class="bex g3">${alt.map(expCard).join('')}</div></div></section>${bzCta('Portiamo “'+e.t+'” al vostro evento?')}${footer()}`};
}
/* ---------- BUSINESS: casi studio, piattaforma, guest management, risorse, accesso ---------- */
const CASI=[
 {k:'natale',f:'natale',t:'Cena di Natale aziendale',loc:'Macchi Milano',type:'Cena di Natale',sc:'xmas',cli:'Suncubes',lg:'suncubes',sett:'Tech',osp:'30',per:'Dicembre 2025',serv:'Location, catering, musica, allestimento natalizio',
  lead:'Una serata fluida per tutto il team, con un unico referente e un solo preventivo.',
  req:'Una cena di fine anno per tutto il team, in uno spazio che non sembrasse un ristorante, con data fissata e budget definito.',
  did:'Abbiamo proposto una selezione di location, organizzato il sopralluogo e coordinato catering, musica e allestimento. Il giorno dell’evento abbiamo seguito l’accoglienza.',
  res:'Una serata fluida, con il team che ha cenato, brindato e ballato insieme. Per l’azienda un unico referente e un solo preventivo.',
  q:'Non abbiamo dovuto pensare a nulla: ci siamo goduti la serata con tutto il team.'},
 {k:'team-building-rovedine',f:'rovedine',t:'Team building all’aperto',loc:'Golf Club Le Rovedine',type:'Team building',sc:'team',cli:'Ariel Medical',lg:'ariel',who:'Natalie',role:'Referente',av:'natalie',vid:'ariel-testimonianza',sett:'Medicina estetica',osp:'100+',per:'Luglio 2026',serv:'Location con piscina e giardino, olimpiadi aziendali, buffet',
  lead:'Una giornata di relax e coesione dopo un anno di ottimi risultati.',
  req:'Una giornata all’aria aperta per far conoscere meglio tra loro i reparti, con attività di squadra e pranzo incluso.',
  did:'Abbiamo scelto il club per gli spazi, la piscina privata e la capienza, e organizzato giochi a squadre con classifica. Abbiamo curato buffet e logistica della giornata.',
  res:'Una giornata di relax dopo un anno di ottimi risultati: divertimento, chiacchiere, risate e sano networking, pensato non per la produttività ma per la coesione aziendale.',
  q:'Meglio di qualsiasi cena o aperitivo. Semplice, veloce e wow che location e che servizi!'},
 {k:'karaoke',f:'karaoke',t:'Serata karaoke aziendale',loc:'Evento privato a Milano',type:'Karaoke',sc:'toast',cli:'A.S.D. New TT Pieve Emanuele',lg:'newtt',sett:'Sportivo',osp:'70',per:'Fine ottobre 2026',serv:'Sala privata, impianto audio, DJ, drink',
  lead:'Una serata per rompere il ghiaccio, con partecipazione alta fino a fine serata.',
  req:'Una serata leggera per rompere il ghiaccio dopo il kick-off, anche con chi è più timido.',
  did:'Abbiamo trovato una sala privata adatta e curato palco e audio. Il DJ ha coinvolto tutti con duetti e sfide tra team.',
  res:'Partecipazione alta fino a fine serata e tanti momenti da raccontare il giorno dopo.',
  q:'Pensavo ci fosse più imbarazzo e meno partecipazione. Alla fine non volevano più andare via.'}];
function caseBig(c){return `<a class="bc rv" href="#business-caso-${c.k}"><video class="lv" data-lv data-rv muted loop playsinline preload="metadata" poster="media/b/${c.f}.jpg" aria-hidden="true"><source src="media/b/${c.f}.mp4" type="video/mp4"></video><span class="bc-t"><small>${c.type} · ${c.cli}</small><b>${c.t}</b><em>${c.loc}</em><span class="rd">Leggi il caso ${IC.arr}</span></span></a>`;}
function bizCasi(){
  return{title:'Casi studio · KEYDAY Business',html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Casi studio</span><h1>Eventi aziendali <em class="hl">già organizzati.</em></h1><p>Cosa ci hanno chiesto, cosa abbiamo fatto e come è andata: tre eventi raccontati dall’inizio.</p></div></section>
  <section class="sec"><div class="wrap"><div class="bcs light">${CASI.map(caseBig).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Altri formati</span><h2>Sei idee per il <em class="hl">prossimo evento.</em></h2></div><div class="bzf">${BTYPES.map(([k,t,p])=>`<article class="rv">${mph(BTPH[k],t,'4/3','card')}<div class="bzf-b"><h3>${t}</h3><p>${p}</p><button type="button" class="btn btn-line btn-sm" data-quote="${esc(t)}">Richiedi un preventivo</button></div></article>`).join('')}</div></div></section>${bzCta()}${footer()}`};
}
const CGAL={"natale": ["i09", "i30", "i04", "i12"], "rovedine": ["i31", "i18", "i39", "i07"], "karaoke": ["i33", "i26", "i37", "i21"]};
const fl=(t)=>`<span class="ph-f">${t}</span>`;
function bizCaso(k){
  const c=CASI.find(x=>x.k===k);if(!c)return bizCasi();const i=CASI.indexOf(c)+1,N='CASO-0'+i;
  const others=CASI.filter(x=>x.k!==k);
  return{title:c.t+' · Casi studio · KEYDAY Business',html:`<section class="svh-hero uh cs"><div class="wrap"><div class="svh-t"><a class="back" href="#business-casi">← Casi studio</a><span class="eyebrow on-dark">${c.type}</span><h1>${c.t}</h1><p class="lead">${c.lead}</p>
   <dl class="meta"><div><dt>Cliente</dt><dd>${c.cli}</dd></div><div><dt>Settore</dt><dd>${c.sett}</dd></div><div><dt>Location</dt><dd>${c.loc}</dd></div><div><dt>Ospiti</dt><dd>${c.osp}</dd></div><div><dt>Periodo</dt><dd>${c.per}</dd></div><div><dt>Servizi</dt><dd>${c.serv}</dd></div></dl>
   <div class="row"><a class="btn btn-red" href="#business-preventivo" data-quote="${esc(c.type)}">Organizza un evento simile ${IC.arr}</a></div></div>
   <div class="vslot">${bzVid(c.f,c.t,c.loc)}</div></div></section>
  <section class="sec"><div class="wrap two-col"><div class="rv"><span class="eyebrow">Il racconto</span><h2 style="font-size:clamp(28px,5vw,44px);margin:12px 0 0">Dalla richiesta <em class="hl">alla serata.</em></h2></div>
   <div class="csb rv"><div><h3>La richiesta</h3><p>${c.req}</p></div><div><h3>Cosa abbiamo fatto</h3><p>${c.did}</p></div><div><h3>Il risultato</h3><p>${c.res}</p></div></div></div></section>
  <section class="sec dark"><div class="wrap"><div class="qt rv ${c.vid?'has-v':''}"><div class="qt-t"><span class="eyebrow on-dark">Parola al cliente</span><blockquote>“${c.q}”</blockquote><div class="qa">${c.av?`<img class="av av-p" src="media/b/e/${c.av}.jpg" alt="${esc(c.who)}, ${esc(c.cli)}" width="64" height="64" loading="lazy">`:'<span class="av" aria-hidden="true"><svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="18" r="8" fill="currentColor"/><path d="M8 44c1-9 8-14 16-14s15 5 16 14z" fill="currentColor"/></svg></span>'}<div><b>${c.who?c.who+", referente "+c.cli:"Referente · "+c.cli}</b><br><span class="lg-c"><img src="media/b/l/${c.lg}.png" alt="Logo ${esc(c.cli)}"></span></div></div></div>${c.vid?`<figure class="qt-v"><video controls playsinline preload="none" poster="media/b/e/${c.vid}.jpg" aria-label="Testimonianza video di ${esc(c.who)}, ${esc(c.cli)}"><source src="media/b/e/${c.vid}.mp4" type="video/mp4"></video><figcaption>Testimonianza video · ${esc(c.who)}, ${esc(c.cli)}</figcaption></figure>`:''}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Galleria</span><h2>Alcuni <em class="hl">momenti.</em></h2></div><div class="gal4 rv">${CGAL[c.f].map((f,j)=>mph(f,c.t+' · '+c.loc+' ('+(j+1)+')',j===2?'3/4':'4/3')).join('')}</div>${AIILL}</div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Altri casi studio</span></div><div class="bcs light">${others.map(caseBig).join('')}</div></div></section>${bzCta('Organizziamo il prossimo insieme?')}${footer()}`};
}

/* ----- piattaforma ----- */
const PTABS=[['brief','Brief','Raccontaci l’evento'],['confronto','Confronto','Location a confronto'],['budget','Budget','Preventivo e budget'],['fornitori','Fornitori','Fornitori e timeline'],['ospiti','Ospiti','Ospiti e conferme'],['report','Report','Report finale']];
function pPanel(k){
  const cand=LOCS.filter(l=>bzOcc(l).includes('xmas')&&l.max>=80).sort((a,b)=>b.max-a.max).slice(0,3);
  if(k==='brief')return `<div class="pf"><div><small>Tipo di evento</small><b>Cena di Natale</b></div><div><small>Persone</small><b>80</b></div><div><small>Data</small><b>12 dicembre</b></div><div><small>Zona</small><b>Centro</b></div></div><div class="pc">${['Catering','Dj set','Allestimenti','Foto e video'].map(t=>`<span class="chip on">${t}</span>`).join('')}</div><p class="ex">Il brief diventa la base per proposte e preventivo. Dati di esempio.</p>`;
  if(k==='confronto')return `<div class="cmp">${cand.map(l=>`<div><b>${esc(l.name)}</b><small>${esc(l.zone)}</small><div class="cmp-r"><span>Capienza</span><b>fino a ${l.max}</b></div><div class="cmp-r"><span>Tipo</span><b>${esc(l.cat)}</b></div><div class="cmp-r"><span>Stato</span>${pill('Da verificare','mute')}</div></div>`).join('')}</div><p class="ex">Location reali del catalogo; disponibilità e prezzi arrivano con il preventivo.</p>`;
  if(k==='budget')return `<div class="bd" id="bd">${[['Location',4200],['Catering',3600],['Musica',800],['Allestimenti',450],['Foto e video',500]].map(([t,v],i)=>`<label class="bd-r"><input type="checkbox" checked data-v="${v}"><span>${t}</span><b>${euro(v)}</b></label>`).join('')}<div class="bd-t"><span>Totale</span><b id="bd-tot"></b></div><div class="bar"><i id="bd-bar"></i></div><small id="bd-note"></small></div><p class="ex">Importi di esempio: togli o aggiungi una voce per vedere il totale.</p>`;
  if(k==='fornitori')return `<div class="tl" id="tl">${[['Sopralluogo location','ok'],['Menù confermato','warn'],['Dj e impianto audio','no'],['Allestimento','no'],['Foto e video','no']].map(([t,s],i)=>`<button type="button" class="tl-r" data-s="${s}"><span class="dot"></span><span>${t}</span><em></em></button>`).join('')}</div><p class="ex">Tocca una riga per cambiare stato. Dati di esempio.</p>`;
  if(k==='ospiti')return `<div class="kpis"><div><small>Invitati</small><b>80</b></div><div><small>Confermati</small><b>52</b></div><div><small>In attesa</small><b>21</b></div></div><div class="bar"><i style="width:65%"></i></div><a class="btn btn-line btn-sm" href="#business-guest-management" style="margin-top:14px">Apri il guest management ${IC.arr}</a>`;
  return `<div class="kpis"><div><small>Partecipazione</small><b>91%</b></div><div><small>Budget finale</small><b>${euro(9400)}</b></div><div><small>Foto condivise</small><b>120</b></div></div><div class="spark">${[40,64,52,82,70,92].map(h=>`<i style="height:${h}%"></i>`).join('')}</div><p class="ex">Al termine ricevi un riepilogo con presenze, costi e materiali. Dati di esempio.</p>`;
}
function bizPiattaforma(){
  const FT=[['search','Confronto location','Proposte a confronto per capienza, zona e tipo di spazio.'],['euro','Budget sotto controllo','Voci di spesa aggiornate e totale in tempo reale.'],['clock','Timeline e fornitori','Cosa è fatto, cosa manca e chi se ne occupa.'],['users','Guest management','Inviti, conferme, esigenze alimentari e check-in.'],['chart','Report','Presenze, costi e materiali a fine evento.'],['mail','Comunicazioni','Promemoria e aggiornamenti agli ospiti.']];
  return{title:'Piattaforma · KEYDAY Business',html:`<section class="svh-hero uh pt"><div class="wrap"><div class="svh-t"><span class="eyebrow on-dark">Business · Piattaforma</span><h1>Tutto il tuo evento, <em class="hl">in un posto solo.</em></h1><p class="lead">Dalla richiesta al report finale: location, budget, fornitori e ospiti in un’unica area. Tu segui lo stato, noi lavoriamo ai dettagli.</p>
   <div class="row"><a class="btn btn-red" href="#business-preventivo" data-quote="Demo della piattaforma">Richiedi una demo ${IC.arr}</a><a class="btn btn-ghost" href="#business-guest-management">Guest management</a></div></div><div>${miniDash()}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Come funziona</span><h2>Sei schermate, <em class="hl">un solo evento.</em></h2><p>Una bozza interattiva della piattaforma: tocca le schede per vedere come potrebbe essere ogni passaggio.</p></div>
   <div class="ptabs rv"><div class="ptb" role="tablist">${PTABS.map(([k,t],i)=>`<button type="button" role="tab" class="ptab ${i?'':'on'}" data-t="${k}" aria-selected="${!i}">${t}</button>`).join('')}</div>
   <div class="mk"><div class="mk-bar"><i></i><i></i><i></i><span>Piattaforma Keyday · bozza di design</span></div><div class="mk-b"><div class="mk-h"><div><small>Evento</small><b>Cena di Natale · 12 dicembre</b></div>${pill('In pianificazione','warn')}</div>
    <h4 id="pt-h">${PTABS[0][2]}</h4><div id="pt-p">${pPanel('brief')}</div></div></div></div></div></section>
  <section class="sec dark"><div class="wrap"><div class="sec-h rv"><span class="eyebrow on-dark">Cosa include</span><h2>Quello che serve, <em class="hl">senza fogli sparsi.</em></h2></div><div class="bzsv ft rv">${FT.map(([ic,t,p])=>`<article><span class="ico">${svg(ic==='search'?'map':ic,26)}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Per chi</span><h2>Utile a chi organizza <em class="hl">e a chi approva.</em></h2></div>
   <div class="uhub t3">${USO.filter(u=>u.g==='team').map(u=>`<a class="rv" href="#business-uso-${u.k}"><span class="ico">${svg('users',24)}</span><h3>${u.t}</h3><p>${u.s}</p><span class="rd">Scopri ${IC.arr}</span></a>`).join('')}</div>
   <p class="note" style="margin-top:22px">Bozza di design: le funzioni mostrate sono una proposta da validare con il team prodotto prima della pubblicazione.</p></div></section>${bzCta('Vuoi vedere la piattaforma dal vivo?')}${footer()}`,
  after(){
    const bud=()=>{let t=0,all=0;$$('#bd input').forEach(i=>{all+=+i.dataset.v;if(i.checked)t+=+i.dataset.v;});if($('#bd-tot')){$('#bd-tot').textContent=euro(t);$('#bd-bar').style.width=Math.round(t/10000*100)+'%';$('#bd-note').textContent=t>10000?'Sopra il budget di esempio (€ 10.000)':'Sotto il budget di esempio (€ 10.000)';}};
    const tlf=()=>{const L={ok:'Fatto',warn:'In corso',no:'Da fare'};$$('#tl .tl-r').forEach(b=>b.querySelector('em').textContent=L[b.dataset.s]);};
    const show=k=>{$('#pt-p').innerHTML=pPanel(k);$('#pt-h').textContent=PTABS.find(x=>x[0]===k)[2];bud();tlf();};
    $$('.ptab').forEach(b=>b.onclick=()=>{$$('.ptab').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});show(b.dataset.t);});
    $('#pt-p').addEventListener('change',e=>{if(e.target.closest('#bd'))bud();});
    $('#pt-p').addEventListener('click',e=>{const b=e.target.closest('.tl-r');if(b){b.dataset.s={ok:'no',warn:'ok',no:'warn'}[b.dataset.s];tlf();}});
    const ph=$$('#pt-p a');ph.forEach(a=>0);}};
}

/* ----- guest management ----- */
const GST0=[['Giulia R.','Confermato','Vegetariano'],['Marco B.','Confermato',''],['Sara L.','In attesa',''],['Luca F.','Non viene',''],['Elena P.','Confermato','Senza glutine'],['Davide M.','In attesa',''],['Chiara T.','Confermato',''],['Paolo S.','In attesa','Vegano']];
let GD={list:GST0.map(([n,s,d])=>({n,s,d,a:false})),f:'Tutti',v:'lista',msg:''};
const stc={'Confermato':'ok','In attesa':'warn','Non viene':'no'};
function guestRender(){
  const L=GD.list,c=s=>L.filter(x=>x.s===s).length;
  $('#gd-k').innerHTML=`<div><small>Invitati</small><b>${L.length}</b></div><div><small>Confermati</small><b>${c('Confermato')}</b></div><div><small>In attesa</small><b>${c('In attesa')}</b></div><div><small>Non vengono</small><b>${c('Non viene')}</b></div>`;
  $('#gd-b').style.width=Math.round(c('Confermato')/L.length*100)+'%';
  $$('#gd-f .chip').forEach(b=>b.classList.toggle('on',b.dataset.f===GD.f));$$('#gd-v .ptab').forEach(b=>b.classList.toggle('on',b.dataset.v===GD.v));
  const rows=L.map((x,i)=>({x,i})).filter(({x})=>GD.v==='lista'?(GD.f==='Tutti'||x.s===GD.f):x.s==='Confermato');
  $('#gd-l').innerHTML=rows.map(({x,i})=>GD.v==='lista'?`<div class="gr"><div><b>${esc(x.n)}</b><small>${x.d?esc(x.d):'Nessuna esigenza indicata'}</small></div><button type="button" class="pill ${stc[x.s]}" data-i="${i}" aria-label="Cambia stato di ${esc(x.n)}">${x.s}</button></div>`:`<div class="gr"><div><b>${esc(x.n)}</b><small>${x.d?esc(x.d):'—'}</small></div><button type="button" class="pill ${x.a?'ok':'mute'}" data-a="${i}">${x.a?'Arrivato':'Segna arrivo'}</button></div>`).join('')||'<p class="ex">Nessun ospite con questo stato.</p>';
  $('#gd-m').textContent=GD.msg||(GD.v==='check'?`Arrivati: ${L.filter(x=>x.a).length} su ${c('Confermato')} confermati`:'');
  const sara=L.find(x=>x.n==='Sara L.');$('#rsvp-s').textContent=sara.s==='In attesa'?'Scegli una risposta':sara.s==='Confermato'?'Grazie, ci vediamo!':'Peccato, sarà per la prossima';
}
function bizGuest(){
  const FT=[['mail','Inviti digitali','Un link personale per ogni ospite, da inviare via email o messaggio.'],['check','Conferme in tempo reale','Chi risponde si aggiorna da solo, senza rincorrere nessuno.'],['chef','Esigenze alimentari','Intolleranze e preferenze raccolte e girate al catering.'],['users','Tavoli e posti','Disposizione degli ospiti per tavolo, con promemoria.'],['qr','Check-in','Arrivi registrati all’ingresso con un codice personale.'],['chart','Report','Presenze, assenze e dati utili a fine evento.']];
  GD={list:GST0.map(([n,s,d])=>({n,s,d,a:false})),f:'Tutti',v:'lista',msg:''};
  return{title:'Guest management · KEYDAY Business',html:`<section class="svh-hero uh pt"><div class="wrap"><div class="svh-t"><a class="back" href="#business-piattaforma">← Piattaforma</a><span class="eyebrow on-dark">Business · Guest management</span><h1>Gli ospiti, <em class="hl">sotto controllo.</em></h1><p class="lead">Inviti, conferme, esigenze alimentari e check-in: tutto quello che riguarda gli ospiti, in un’unica schermata.</p><div class="row"><a class="btn btn-red" href="#business-preventivo" data-quote="Demo della piattaforma">Richiedi una demo ${IC.arr}</a></div></div>
   <div><div class="mk"><div class="mk-bar"><i></i><i></i><i></i><span>Guest management · bozza di design</span></div><div class="mk-b"><div class="kpis" id="hero-k"><div><small>Invitati</small><b>80</b></div><div><small>Confermati</small><b>52</b></div><div><small>In attesa</small><b>21</b></div></div><div class="bar"><i style="width:65%"></i></div><p class="ex">Dati di esempio</p></div></div></div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Provalo</span><h2>Una bozza <em class="hl">che puoi toccare.</em></h2><p>A sinistra l’invito che riceve l’ospite, a destra la schermata di chi organizza. Rispondi come Sara e guarda cosa cambia.</p></div>
   <div class="gd rv"><div class="phn"><div class="phs"><small>Sei invitato a</small><h4>Cena di Natale</h4><p>12 dicembre · ore 20:00<br>Location da confermare</p>
    <label class="phf">Esigenze alimentari<select><option>Nessuna</option><option>Vegetariano</option><option>Vegano</option><option>Senza glutine</option></select></label>
    <div class="phb"><button type="button" class="btn btn-red btn-sm" data-r="Confermato">Ci sarò</button><button type="button" class="btn btn-line btn-sm" data-r="Non viene">Non posso</button></div><p class="phm" id="rsvp-s"></p><small class="hi">Ospite: Sara L.</small></div></div>
   <div class="mk"><div class="mk-bar"><i></i><i></i><i></i><span>Guest management · bozza di design</span></div><div class="mk-b"><div class="kpis k4" id="gd-k"></div><div class="bar"><i id="gd-b"></i></div>
    <div class="ptb" id="gd-v"><button type="button" class="ptab on" data-v="lista">Lista ospiti</button><button type="button" class="ptab" data-v="check">Check-in</button></div>
    <div class="chips" id="gd-f">${['Tutti','Confermato','In attesa','Non viene'].map(f=>`<button type="button" class="chip" data-f="${f}">${f}</button>`).join('')}</div>
    <div class="gl" id="gd-l"></div><p class="ex" id="gd-m" aria-live="polite"></p>
    <form class="gadd" id="gd-a"><input id="gd-n" placeholder="Aggiungi un ospite" aria-label="Nome dell’ospite"><button class="btn btn-dark btn-sm" type="submit">Aggiungi</button><button class="btn btn-line btn-sm" type="button" id="gd-rm">Invia promemoria</button></form>
    <p class="ex">Tocca lo stato di un ospite per cambiarlo. Ospiti e dati di esempio.</p></div></div></div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">Tavoli e posti</span><h2>Dove si siede <em class="hl">ognuno.</em></h2></div>
   <div class="tbs rv">${[['Tavolo 1',8,6],['Tavolo 2',8,8],['Tavolo 3',8,3]].map(([t,n,f])=>`<div class="tb"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="26" class="tbc"/>${Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return `<circle cx="${60+Math.cos(a)*44}" cy="${60+Math.sin(a)*44}" r="7" class="${i<f?'seat on':'seat'}"/>`;}).join('')}</svg><b>${t}</b><small>${f} su ${n} posti</small></div>`).join('')}</div><p class="ex" style="margin-top:12px">Illustrazione di esempio della disposizione per tavolo.</p></div></section>
  <section class="sec dark"><div class="wrap"><div class="sec-h rv"><span class="eyebrow on-dark">Cosa include</span><h2>Tutto sugli ospiti, <em class="hl">in un posto.</em></h2></div><div class="bzsv ft rv">${FT.map(([ic,t,p])=>`<article><span class="ico">${svg(ic,26)}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div><p class="note" style="margin-top:22px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.75)">Bozza di design: funzioni e flussi sono una proposta da validare con il team prodotto prima della pubblicazione.</p></div></section>${bzCta('Vuoi provarlo sul tuo evento?')}${footer()}`,
  after(){
    guestRender();
    $('#gd-f').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;GD.f=b.dataset.f;GD.msg='';guestRender();};
    $('#gd-v').onclick=e=>{const b=e.target.closest('.ptab');if(!b)return;GD.v=b.dataset.v;GD.msg='';guestRender();};
    $('#gd-l').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i!=null){const x=GD.list[+b.dataset.i];x.s={'Confermato':'Non viene','Non viene':'In attesa','In attesa':'Confermato'}[x.s];}if(b.dataset.a!=null){const x=GD.list[+b.dataset.a];x.a=!x.a;}GD.msg='';guestRender();};
    $('.phb').onclick=e=>{const b=e.target.closest('button');if(!b)return;GD.list.find(x=>x.n==='Sara L.').s=b.dataset.r;GD.msg='';guestRender();};
    $('#gd-a').onsubmit=e=>{e.preventDefault();const v=$('#gd-n').value.trim();if(!v)return;GD.list.push({n:v.slice(0,40),s:'In attesa',d:'',a:false});$('#gd-n').value='';GD.msg='Invito inviato a '+v.slice(0,40)+' (demo)';guestRender();};
    $('#gd-rm').onclick=()=>{const n=GD.list.filter(x=>x.s==='In attesa').length;GD.msg=n?`Promemoria inviato a ${n} ospiti in attesa (demo)`:'Tutti hanno già risposto';guestRender();};
  }};
}

/* ----- risorse ----- */
function bizRisorse(){
  const SL=['come-si-organizza-un-evento-esclusivo-privato','organizzazione-di-eventi-privati-a-milano-sciogliamo-ogni-dubbio','7-tipi-di-location-per-feste-private-a-milano-per-organizzare-eventi-i','sala-in-affitto-per-feste-a-milano-la-selezione','location-con-vista-panoramica-a-milano-il-perfetto-sfondo-per-la-tua-f','villa-con-piscina-per-feste-private-a-milano'];
  const posts=SL.map(s=>KDV.find(p=>p.s.startsWith(s.slice(0,50)))).filter(Boolean);
  const IDEE=['Come organizzare una cena di Natale aziendale a Milano','Team building a Milano: idee per ogni gruppo','Quanto costa un evento aziendale a Milano','Location per convention e kick-off a Milano','Come scegliere l’esperienza giusta per il tuo team'];
  return{title:'Risorse · KEYDAY Business',html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Risorse</span><h1>Guide per organizzare <em class="hl">eventi aziendali.</em></h1><p>Consigli pratici dal blog di Keyday e, a breve, guide dedicate alle aziende.</p></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h row rv"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Dal blog</span><h2>Guide su location <em class="hl">ed eventi.</em></h2></div><a class="btn btn-line btn-sm" href="#blog">Tutto il blog</a></div><div class="posts">${posts.map(postCard).join('')}</div></div></section>
  <section class="sec mist"><div class="wrap"><div class="sec-h rv"><span class="eyebrow">In arrivo</span><h2>Guide dedicate <em class="hl">alle aziende.</em></h2></div><div class="idee rv">${IDEE.map(t=>`<div><span class="tag">Bozza</span><b>${t}</b></div>`).join('')}</div>
   <p class="note" style="margin-top:18px">Proposta editoriale da validare con il consulente SEO: titoli e priorità possono cambiare.</p></div></section>${bzCta()}${footer()}`};
}
function bizAccedi(){
  return{title:'Accedi · KEYDAY Business',html:`<section class="ph"><div class="wrap"><span class="eyebrow on-dark">Business · Area clienti</span><h1>Accedi alla tua <em class="hl">area eventi.</em></h1><p>Qui ritrovi preventivi, ospiti e documenti dei tuoi eventi.</p></div></section>
  <section class="sec"><div class="wrap" style="max-width:560px"><div class="side rv" id="ba"><form class="form" id="baf" novalidate><div class="fld" id="bae"><label for="bam">Email aziendale</label><input id="bam" type="email" autocomplete="email" placeholder="nome@azienda.it"><span class="err">Inserisci un’email valida.</span></div><button class="btn btn-red" type="submit">Inviami il link di accesso ${IC.arr}</button></form></div>
   <p class="note" style="margin-top:14px">Bozza: l’area clienti è in fase di progettazione. Il link di accesso arriva via email, senza password. Non hai ancora un evento? <a href="#business-preventivo" data-quote="" style="text-decoration:underline">Richiedi un preventivo</a>.</p></div></section>${footer()}`,
  after(){$('#baf').onsubmit=e=>{e.preventDefault();const ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#bam').value);$('#bae').classList.toggle('bad',!ok);if(!ok){$('#bam').focus();return;}$('#ba').innerHTML=`<div class="ok-box"><h3>Controlla la posta (demo)</h3><p>Ti abbiamo inviato un link di accesso a ${esc($('#bam').value)}.</p><a class="btn btn-dark btn-sm" href="#business">Torna alla home</a></div>`;};}};
}
/* ---------- router ---------- */
const R={home,locations:locationsView,'come-funziona':comeFunziona,servizi,eventi,'eventi-video':eventiVideo,gallery:eventi,blog,'chi-siamo':chiSiamo,'diventa-partner':partner,'partner-location':partnerLoc,'partner-fornitore':partnerSup,richiedi:wizard,business,'business-location':bizLocations,'business-servizi':bizServizi,'business-piattaforma':bizPiattaforma,'business-guest-management':bizGuest,'business-uso':bizUsoHub,'business-esperienze':bizEsperienze,'business-casi':bizCasi,'business-risorse':bizRisorse,'business-accedi':bizAccedi,'business-preventivo':bizPreventivo};
function resolve(h){
  if(R[h])return R[h]();
  if(h.startsWith('location-'))return detail(h.slice(9));
  if(h.startsWith('servizio-'))return servizio(h.slice(9));
  if(h.startsWith('eventi-'))return eventiTarget(h.slice(7));
  if(h.startsWith('festa-'))return festa(h.slice(6));
  if(h.startsWith('articolo-'))return articolo(h.slice(9));
  if(h.startsWith('business-uso-'))return bizUso(h.slice(13));
  if(h.startsWith('business-esperienza-'))return bizEsperienza(h.slice(20));
  if(h.startsWith('business-caso-'))return bizCaso(h.slice(14));
  return home();
}
const baseOf=h=>h.startsWith('business-uso-')?'business-uso':h.startsWith('business-esperienza-')?'business-esperienze':h.startsWith('business-caso-')?'business-casi':h==='business-guest-management'?'business-piattaforma':(MODE==='biz'&&(h==='chi-siamo'||h==='diventa-partner'||h.startsWith('partner-')||h.startsWith('articolo-')))?'business-risorse':h.startsWith('location-')?(MODE==='biz'?'business-location':'locations'):h.startsWith('servizio-')?'servizi':h.startsWith('articolo-')?'blog':(h.startsWith('eventi')||h.startsWith('festa-')||h==='gallery')?'eventi':h.startsWith('partner-')?'diventa-partner':h;
let leaveFn=null,io=null;
function route(){
  let h=decodeURIComponent(location.hash.slice(1))||'home';
  if(h==='aziende'){location.replace('#business');return;}
  if(h==='business-eventi'){location.replace('#business-casi');return;}
  {const nm=h.startsWith('business')?'biz':/^(chi-siamo|diventa-partner|partner-|location-|servizio-|articolo-)/.test(h)?MODE:'priv';if(nm!==MODE)applyMode(nm);}
  if(leaveFn){leaveFn();leaveFn=null;}
  if(S._vr){removeEventListener('resize',S._vr);S._vr=null;}
  document.removeEventListener('click',S._doc||(()=>{}));
  toggleMenu(false);closeDD();
  const v=$('#view');let page;
  page=resolve(h);
  v.className=h==='home'||h==='business'||(!R[h]&&!/^(location|servizio|eventi|festa|articolo|business)-?/.test(h))?'home':'';
  if(h==='locations')v.className='lxv';
  v.style.animation='none';v.offsetHeight;v.style.animation='';
  v.innerHTML=page.html;window.scrollTo(0,0);
  leaveFn=page.leave||null;
  const base=baseOf(h);
  $$('.nav a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.r===base)&&a.setAttribute('aria-current','page'));
  $$('.nav a').forEach(a=>{if(a.dataset.r!==base)a.removeAttribute('aria-current');});
  const dock=$('#dock');dock.style.display=(h==='locations'||h==='richiedi'||h.startsWith('partner-')||h==='business-preventivo'||h==='business-accedi')?'none':'';
  document.title=page.title||({home:'KEYDAY · Feste private a Milano',locations:'Location per feste a Milano · KEYDAY',richiedi:'Organizza la tua festa · KEYDAY',servizi:'Servizi per feste a Milano · KEYDAY',eventi:'I nostri eventi · KEYDAY',blog:'Il blog di KEYDAY','chi-siamo':'Chi siamo · KEYDAY','diventa-partner':'Diventa partner · KEYDAY','come-funziona':'Come funziona · KEYDAY',business:'KEYDAY Business · Eventi aziendali a Milano','business-location':'Location per eventi aziendali · KEYDAY Business','business-servizi':'Servizi per eventi aziendali · KEYDAY Business','business-eventi':'Eventi aziendali realizzati · KEYDAY Business','business-preventivo':'Richiedi un preventivo · KEYDAY Business'})[h]||'KEYDAY · Feste private a Milano';
  hdrState();
  try{if(parent!==window)parent.postMessage({kd:h},'*');}catch(e){}
  page.after&&page.after();
  reveal();lazyMedia();
}
function lazyMedia(){
  if(vio)vio.disconnect();const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.controls)kdPlay(v);}else v.pause();}),{threshold:.25});
  $$('video[data-lv]').forEach(v=>vio.observe(v));
  if(aio)aio.disconnect();
  aio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('offscr',!e.isIntersecting)),{rootMargin:'120px 0px'});
  $$('#view section,#view .hero,#view .bh').forEach(s=>aio.observe(s));
}
let aio=null;
let vio=null;
document.addEventListener('click',e=>{
  const b=e.target.closest('.emb-b');
  if(b){const w=b.closest('.emb');w.classList.add('on');w.innerHTML=`<iframe src="${w.dataset.emb}" title="Player incorporato" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;}
});
function hdrState(){const hd=$('#hdr');const home=($('#view').className==='home');hd.classList.toggle('over',home&&scrollY<60);}
function reveal(){
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target);}}),{rootMargin:'0px 0px -6% 0px'});
  $$('.rv').forEach(el=>{const r=el.getBoundingClientRect();if(r.top>innerHeight*.98){el.classList.add('reveal','pre');io.observe(el);}});
  setTimeout(()=>$$('.pre').forEach(e=>e.classList.remove('pre')),4000);
}
let lastY=0;
addEventListener('scroll',()=>{hdrState();const d=$('#dock');if(!d)return;const y=scrollY;d.classList.toggle('hide',y>lastY&&y>400||innerHeight+y>document.body.scrollHeight-160);lastY=y;},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer();});
function boot(){
  chrome();
  const app=document.getElementById('app');
  app.insertAdjacentHTML('beforeend','<main id="view"></main>');
  addEventListener('hashchange',route);route();
}
boot();
})();
