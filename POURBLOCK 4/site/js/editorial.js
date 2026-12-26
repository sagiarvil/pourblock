let slide=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
const filmDuration=9750;
const icons={up:'M12 21V3m-7 7 7-7 7 7',next:'M3 12h18m-7-7 7 7-7 7',prev:'M21 12H3m7-7-7 7 7 7',down:'M12 3v18m-7-7 7 7 7-7',chevron:'M9 4l8 8-8 8',pause:'M9 5v14M15 5v14',play:'M7 4l12 8-12 8z',list:'M5 4h14v17H5zM9 2h6v4H9zM9 11h6m-6 4h4',close:'M5 5l14 14M19 5 5 19',mail:'M3 6h18v12H3zM3 7l9 6 9-6'};
const PB_PHONE='+90 539 333 33 03',PB_TEL='tel:+905393333303',PB_WA_BASE='https://wa.me/905393333303',PB_EMAIL='info@pourblock.com',PB_MAILTO='mailto:info@pourblock.com';
function corpWaIcon(){
 return '<svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none"><path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/><path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/><path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/></svg>'
}
function waContextText(modelIdx){
 if(typeof modelIdx==='number'&&P[modelIdx]){
  return t(
   `Merhaba POURBLOCK Proje Ekibi, ${title(modelIdx)} (${id(modelIdx)} · ${dim(modelIdx)}) modeli için kurumsal proje ve teklif bilgisi almak istiyorum.`,
   `Hello POURBLOCK Project Desk, I would like project specifications and a quotation for ${title(modelIdx)} (${id(modelIdx)} · ${dim(modelIdx)}).`
  )
 }
 if(typeof cart!=='undefined'&&cart.length){
  const itemsSummary=cart.slice(0,6).map(o=>`${o.q}× ${title(o.i)} (${id(o.i,o)})`).join(', ');
  return t(
   `Merhaba POURBLOCK Proje Ekibi, teklif listemdeki ürünler (${itemsSummary}) için kurumsal proje teklifi almak istiyorum.`,
   `Hello POURBLOCK Project Desk, I would like a corporate quotation for my selected schedule (${itemsSummary}).`
  )
 }
 return t(
  'Merhaba POURBLOCK Proje Ekibi, kurumsal mimari mobilya koleksiyonunuz hakkında bilgi ve proje teklifi almak istiyorum.',
  'Hello POURBLOCK Project Desk, I would like to enquire about your architectural furniture collection.'
 )
}
function waUrl(customText){
 return PB_WA_BASE+'?text='+encodeURIComponent(customText||waContextText(page==='urun'?idx:undefined))
}
function ico(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.6"><path d="${icons[name]}"/></svg>`}
function film(){
 return `<section class="cinema" aria-label="${t('Koleksiyonlar','Collections')}">${each(['nova','monolith'],(n,j)=>`<div class="film f${j} ${slide===j?'active':''}"><img class="filmPoster" src="${BASE}media/film/${n}.webp" srcset="${BASE}media/film/${n}-960.webp 960w, ${BASE}media/film/${n}-1280.webp 1280w, ${BASE}media/film/${n}.webp 1672w" sizes="100vw" width="1672" height="941" fetchpriority="${j===0?'high':'low'}" decoding="${j===0?'sync':'async'}" loading="${j===0?'eager':'lazy'}" alt="${j===0?t('POURBLOCK mimari kahve köşesi — Nova Portal','POURBLOCK architectural coffee station — Nova Portal'):t('POURBLOCK mimari karşılama bankosu — Monolith','POURBLOCK architectural reception desk — Monolith')}" draggable="false"><video muted playsinline preload="none" data-src="${BASE}media/film/${n}.mp4" aria-hidden="true"></video></div>`)}
 <div class="filmTitle"></div><div class="reel"><button aria-label="${t('Önceki','Previous')}" onclick="switchFilm()">${ico('prev')}</button><span id="number"></span><span class="track"><i></i></span>02<button aria-label="${t('Sonraki','Next')}" onclick="switchFilm()">${ico('next')}</button></div>
 <button class="descend" aria-label="${t('Koleksiyonlara git','Scroll to collections')}" onclick="document.getElementById('families').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})">${ico('down')}</button><div class="reelRight"><div id="shotModel"></div><button id="motion" onclick="playing=!playing;runFilm()"></button></div></section>`
}
function allowHeroVideo(){
 if(window.__pbVideoReady)return;
 const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 if(conn&&(conn.saveData||/^(slow-)?2g|3g$/.test(conn.effectiveType||'')))return;
 window.__pbVideoReady=true;
 if(!page)runFilm();
}
if(typeof window!=='undefined'&&window.addEventListener){
 const arm=()=>{setTimeout(allowHeroVideo,4500)};
 if(document.readyState==='complete')arm();else window.addEventListener('load',arm,{once:true});
 ['pointerdown','keydown'].forEach(ev=>window.addEventListener(ev,allowHeroVideo,{once:true,passive:true}));
}
function switchFilm(){slide=1-slide;runFilm()}
function runFilm(){
 clearTimeout(timer);if(!$('.cinema'))return;
 const cinema=$('.cinema'),now=performance.now();
 const run=playing&&!document.hidden&&!$('#directory')?.open&&!cinema.classList.contains('offstage');
 if(cinema.shot!==slide){
  cinema.shot=slide;cinema.remaining=filmDuration;cinema.started=null;
  $('.track').innerHTML='<i></i>';
 }else if(cinema.started!=null){
  cinema.remaining=Math.max(0,cinema.remaining-(now-cinema.started))
 }
 cinema.started=run?now:null;
 let i=slide?4:6;
 $('.filmTitle').innerHTML=`<div class="eyebrow">${t('KOLEKSİYON','COLLECTION')}　0${slide+1}</div><h1>${!slide?t('Kahve <br>köşeleri','Coffee <br>stations'):t('Karşılama <br>bankoları','Reception <br>desks')}</h1>${link(slide?'bankolar':'kahve',t('Koleksiyonu keşfet','Explore collection')+ico('next'),'discover')}`;
 $('#shotModel').innerHTML=productLink(i,title(i)+'　↗');$('#number').textContent='0'+(slide+1);
 $('#motion').innerHTML=ico(playing?'pause':'play');$('#motion').setAttribute('aria-label',playing?t('Duraklat','Pause'):t('Oynat','Play'));
 $('.track i').style.animationPlayState=run?'running':'paused';
 document.querySelectorAll('.film').forEach((box,j)=>{box.classList.toggle('active',j===slide);let v=box.querySelector('video');if(!v)return;v.muted=true;box.style.setProperty("--play",run?"running":"paused");if(j!==slide||!run){v.pause();if(j!==slide&&v.readyState)v.currentTime=0}else if(window.__pbVideoReady){if(!v.getAttribute('src')&&v.dataset.src){v.addEventListener('playing',()=>box.classList.add('hasVideo'),{once:true});v.src=v.dataset.src}v.play().catch(()=>{if(v.isConnected&&v.error)box.classList.add("posterOnly")})}});
 if(run)timer=setTimeout(switchFilm,cinema.remaining)
}
document.addEventListener('visibilitychange',()=>{if(!page)runFilm()});
function landing(){
 return film()+showcase()+`
 <section class="edit"><div class="eyebrow">${t('ÜRÜN STÜDYOSU','PRODUCT STUDIO')}</div><h2>${t('Yüzeyi ve ölçüyü seçin.','Choose your finish and size.')}</h2></section>
 <div id="featured">${navline(idx)}<section class="hero" id="model${idx}">${hero(idx)}</section></div>
 <section class="materialBand"><div>${matImg(3,loc(F[3]),'','(max-width:660px) 100vw, 50vw',true)}</div><div><span class="eyebrow">FIN–01 / FIN–04</span><h2>${t('Malzemeye<br>yakından bakın.','A closer look<br>at materials.')}</h2>${link('malzemeler',t('Yüzeyleri incele','Explore finishes')+ico('next'),'discover')}</div></section>
 <div class="shortcuts">${each([['katalog',t('Tüm modeller','All models')],['paketler',t('Proje paketleri','Project suites')],['bayi-portali',t('Mimar ve bayi arşivi','Trade library')]],([url,label])=>link(url,label+ico('next')))}<a href="${en?BASE+'cafe-concepts.html':(BASE==='../'?'kafe-konseptleri.html':'tr/kafe-konseptleri.html')}">${t('9 Kafe konsepti','9 Cafe concepts')}${ico('next')}</a><a href="${en?BASE+'self-service-coffee-kiosk-180.html':(BASE==='../'?'self-servis-kahve-kiosku-180.html':'tr/self-servis-kahve-kiosku-180.html')}">${t('Self servis kahve kiosku 180','Self-service coffee kiosk 180')}${ico('next')}</a></div>`
}
function craft(i){
 const o=cfg[i],phrase=txt(i,5).split(' · '),wideEl=custom[key(i)]?studioImg(i,o,title(i),'','100vw',true):i===4||i===6?`<img src="${BASE}media/film/${i===4?'monolith':'nova'}.webp" srcset="${BASE}media/film/${i===4?'monolith':'nova'}-960.webp 960w, ${BASE}media/film/${i===4?'monolith':'nova'}-1280.webp 1280w, ${BASE}media/film/${i===4?'monolith':'nova'}.webp 1672w" sizes="100vw" width="1672" height="941" loading="lazy" decoding="async" alt="${esc(title(i))}" draggable="false">`:roomImg(i,title(i),'','100vw',true);
 return `<section class="craft"><div class="wideRoom">${wideEl}</div><div class="row spread"><span class="code">${id(i)}</span><span class="fine">${t('Mekân görseli referans amaçlıdır.','Reference interior.')}</span></div>
 ${story(i)}
 <div class="specPanel"><div><span class="eyebrow">${sku(i)}</span><h2>${t('Teknik bilgiler','Specifications')}</h2>${link('sartname/'+sku(i),t('A4 şartname','Data sheet')+' ↗','light')}</div>${specs(i)}</div></section>`
}
