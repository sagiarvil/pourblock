let slide=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
const filmDuration=9750;
const icons={up:'M12 21V3m-7 7 7-7 7 7',next:'M3 12h18m-7-7 7 7-7 7',prev:'M21 12H3m7-7-7 7 7 7',down:'M12 3v18m-7-7 7 7 7-7',chevron:'M9 4l8 8-8 8',pause:'M9 5v14M15 5v14',play:'M7 4l12 8-12 8z',list:'M5 4h14v17H5zM9 2h6v4H9zM9 11h6m-6 4h4',close:'M5 5l14 14M19 5 5 19'};
function ico(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.6"><path d="${icons[name]}"/></svg>`}
function film(){
 return `<section class="cinema" aria-label="${t('Koleksiyonlar','Collections')}">${each(['nova','monolith'],(n,j)=>`<div class="film f${j} ${slide===j?'active':''}"><video muted playsinline preload="none" poster="${BASE}media/film/${n}.webp" src="${BASE}media/film/${n}.mp4" aria-hidden="true"></video></div>`)}
 <div class="filmTitle"></div><div class="reel"><button aria-label="${t('Önceki','Previous')}" onclick="switchFilm()">${ico('prev')}</button><span id="number"></span><span class="track"><i></i></span>02<button aria-label="${t('Sonraki','Next')}" onclick="switchFilm()">${ico('next')}</button></div>
 <button class="descend" aria-label="${t('Koleksiyonlara git','Scroll to collections')}" onclick="document.getElementById('families').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})">${ico('down')}</button><div class="reelRight"><div id="shotModel"></div><button id="motion" onclick="playing=!playing;runFilm()"></button></div></section>`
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
 document.querySelectorAll('.film').forEach((box,j)=>{box.classList.toggle('active',j===slide);let v=box.firstElementChild;v.muted=true;box.style.setProperty("--play",run?"running":"paused");if(j!==slide||!run){v.pause();if(j!==slide&&v.readyState)v.currentTime=0}else v.play().catch(()=>{if(v.isConnected&&v.error)box.classList.add("posterOnly")})});
 if(run)timer=setTimeout(switchFilm,cinema.remaining)
}
document.addEventListener('visibilitychange',()=>{if(!page)runFilm()});
function landing(){
 return film()+showcase()+`
 <section class="edit"><div class="eyebrow">${t('ÜRÜN STÜDYOSU','PRODUCT STUDIO')}</div><h2>${t('Yüzeyi ve ölçüyü seçin.','Choose your finish and size.')}</h2></section>
 <div id="featured">${navline(idx)}<section class="hero" id="model${idx}">${hero(idx)}</section></div>
 <section class="materialBand"><div>${img(material(3),loc(F[3]))}</div><div><span class="eyebrow">FIN–01 / FIN–04</span><h2>${t('Malzemeye<br>yakından bakın.','A closer look<br>at materials.')}</h2>${link('malzemeler',t('Yüzeyleri incele','Explore finishes')+ico('next'),'discover')}</div></section>
 <div class="shortcuts">${each([['katalog',t('Tüm modeller','All models')],['paketler',t('Proje paketleri','Project suites')],['bayi-portali',t('Mimar ve bayi arşivi','Trade library')]],([url,label])=>link(url,label+ico('next')))}</div>`
}
function craft(i){
 const o=cfg[i],phrase=txt(i,5).split(' · '),pic=custom[key(i)]?src(i):i===4||i===6?BASE+'media/film/'+(i===4?'monolith':'nova')+'.webp':room(i);
 return `<section class="craft"><div class="wideRoom">${img(pic,title(i))}</div><div class="row spread"><span class="code">${id(i)}</span><span class="fine">${t('Mekân görseli referans amaçlıdır.','Reference interior.')}</span></div>
 ${story(i)}
 <div class="specPanel"><div><span class="eyebrow">${sku(i)}</span><h2>${t('Teknik bilgiler','Specifications')}</h2>${link('sartname/'+sku(i),t('A4 şartname','Data sheet')+' ↗','light')}</div>${specs(i)}</div></section>`
}
