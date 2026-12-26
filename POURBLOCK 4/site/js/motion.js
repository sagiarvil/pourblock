const reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:1024px)');
let activeMenu=0,fade,hoverDelay,secDropTimer,observer,lastScroll=0,frame=0;
const pageHref=(enFile,trFile)=>en?BASE+enFile:(BASE==='../'?trFile:'tr/'+trFile);
const sectorItems=()=>[
 ['self-servis-servanti',t('Cafeler için Self Servis Servantı','Condiment & Waste Stations'),'condiment','condiment-and-waste-stations.html','cafeler-icin-self-servis-servanti.html',14],
 ['garson-servanti',t('Restaurantlar için Garson Servantı','Waiter & Service Stations'),'waiter','waiter-and-service-stations.html','restaurantlar-icin-garson-servanti.html',16],
 ['kahve-servis-bankosu',t('Cafeler için Kahve Servis Bankosu','Coffee Bar & Service Counters'),'bar','coffee-bar-and-service-counters.html','cafeler-icin-kahve-servis-bankosu.html',18],
 ['ilac-kongre',t('İlaç, Medikal & Kongre/Fuar','Pharma, Medical & Congress'),'pharma','pharma-medical-and-congress-bars.html','ilac-medikal-ve-kongre-stantlari.html',20],
 ['saglik-turizmi',t('Sağlık Turizmi Klinikleri','Health Tourism Clinics'),'clinic-vip','health-tourism-clinic-furniture.html','saglik-turizmi-klinik-mobilyalari.html',22],
 ['gayrimenkul-satis',t('Gayrimenkul & Satış Ofisleri','Real Estate & Sales Galleries'),'realestate','real-estate-sales-office-furniture.html','gayrimenkul-ve-satis-ofisi-mobilyalari.html',24],
 ['otomotiv-havacilik',t('Otomotiv, Yat & Havacılık','Automotive, Yacht & Aviation'),'automotive','automotive-yacht-and-aviation-lounges.html','otomotiv-showroom-yat-ve-havacilik.html',26],
 ['otel-kongre',t('5 Yıldızlı Oteller & Kongre','5-Star Hotels & Congress'),'hotel','five-star-hotels-and-congress-centers.html','bes-yildizli-oteller-ve-kongre-merkezleri.html',28],
 ['finans-plaza',t('Finans, Hukuk, Teknoloji & Plaza','Finance, Law, Tech & Plaza'),'finance','finance-law-tech-and-plaza-offices.html','finans-hukuk-teknoloji-ve-plaza-ofisleri.html',30],
 ['otomat-distrib',t('Kahve Makinesi & Otomat','Coffee Machine & Vending'),'vending-pro','coffee-machine-and-vending-kiosks.html','kahve-makinesi-ve-otomat-kabinleri.html',32],
 ['fabrika-osb',t('Büyük Fabrikalar (OSB) & Ar-Ge','Factories (OSB) & R&D Campuses'),'campus','factory-osb-and-rd-campus-counters.html','fabrika-osb-ve-arge-kampus-bankolari.html',34]
];
const parts=()=>[['kahve',t('Kahve Köşesi','Coffee stations')],['bankolar',cat('reception')],['sektorler',t('Sektörler','Sectors')],['katalog',t('Tüm modeller','All models')],['malzemeler',t('Yüzeyler','Finishes')],['paketler',t('Proje paketleri','Project suites')],['bayi-portali',t('Mimar ve bayi','Trade library')]];
const footDocs=()=>each(en?[['sitemap.xml','Sitemap'],['sitemap-en.xml','Sitemap (EN)'],['sitemap-tr.xml','Sitemap (TR)'],['llms.txt','LLMs.txt'],['llms-en.txt','LLMs (EN)'],['llms-tr.txt','LLMs (TR)']]:[['sitemap.xml','Site Haritası'],['sitemap-tr.xml','Site Haritası (TR)'],['sitemap-en.xml','Site Haritası (EN)'],['llms.txt','LLMs.txt'],['llms-tr.txt','LLM Külliyatı (TR)'],['llms-en.txt','LLM Külliyatı (EN)']],([f,label])=>`<a href="${BASE}${f}">${label}</a>`);
function openSecMenu(){clearTimeout(secDropTimer);const m=$('#pbSecMenu');if(!m)return;m.classList.add('is-open');m.querySelector('.pbSecTriggerBtn')?.setAttribute('aria-expanded','true')}
function closeSecMenu(immediate=false){clearTimeout(secDropTimer);const act=()=>{const m=$('#pbSecMenu');if(!m||m.dataset.pinned==='1')return;m.classList.remove('is-open');m.querySelector('.pbSecTriggerBtn')?.setAttribute('aria-expanded','false')};if(immediate)act();else secDropTimer=setTimeout(act,280)}
function toggleSecMenu(ev){if(ev){ev.preventDefault();ev.stopPropagation()}const m=$('#pbSecMenu');if(!m)return;const next=!m.classList.contains('is-open')||m.dataset.pinned!=='1';if(next){m.dataset.pinned='1';openSecMenu()}else{delete m.dataset.pinned;closeSecMenu(true)}}
function topMenuBarHtml(pageMenuUrl){
 const sectors=sectorItems();
 const isSecActive=pageMenuUrl==='sektorler';
 const secHref=pageHref('sectors.html','sektorler.html');
 const secAllCard=`<a class="pbSecCardLink pbSecCardLinkAll${page==='sektorler'?' is-active':''}" href="${secHref}"><span class="pbSecAllBadge" aria-hidden="true">11</span><span class="pbSecCardText"><small>${t('GENEL BAKIŞ','OVERVIEW')}</small><strong>${t('Tüm Sektörler Sayfası (11)','All 11 Commercial Sectors')}</strong></span>${ico('next')}</a>`;
 const secCards=secAllCard+each(sectors,([sKey,sLabel,,sEn,sTr,rIdx],k)=>`<a class="pbSecCardLink${page===sKey?' is-active':''}" href="${pageHref(sEn,sTr)}"><img src="${roomParts(rIdx).sm}" width="58" height="36" loading="lazy" decoding="async" alt=""><span class="pbSecCardText"><small>${t('SEKTÖR','SECTOR')} ${String(k+1).padStart(2,'0')}</small><strong>${sLabel}</strong></span>${ico('next')}</a>`);
 return `<div class="pbMenuBar" role="navigation" aria-label="${t('Ana menü dizisi','Primary navigation bar')}"><div class="pbMenuInner"><div class="pbMenuTrack">`
  +`<a class="pbMenuLink${pageMenuUrl==='kahve'?' is-active':''}" href="${pageHref('office-coffee-stations.html','kahve-koseleri.html')}">${t('Kahve Köşeleri','Coffee Stations')}</a>`
  +`<a class="pbMenuLink${pageMenuUrl==='bankolar'?' is-active':''}" href="${pageHref('reception-desks.html','karsilama-bankolari.html')}">${t('Karşılama Bankoları','Reception Desks')}</a>`
  +`<div id="pbSecMenu" class="pbSecMenu${isSecActive?' is-current':''}" onpointerenter="if(event.pointerType==='mouse')openSecMenu()" onpointerleave="if(event.pointerType==='mouse')closeSecMenu(false)"><div class="pbSecTriggerWrap"><a class="pbSecTriggerLink" href="${secHref}">${t('Sektörler','Sectors')}<span class="pbSecCount">11</span></a><button type="button" class="pbSecTriggerBtn" aria-label="${t('11 Sektör menüsünü aç','Toggle 11 Sectors menu')}" aria-expanded="false" aria-controls="pbSecDropPanel" onclick="toggleSecMenu(event)"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button></div><div class="pbSecBridge" id="pbSecDropPanel"><div class="pbSecPanel"><div class="pbSecPanelHead"><span>${t('11 Ticari Sektör · Her Sektör Ayrı Şartname Sayfası','11 Commercial Sectors · Dedicated Specification Pages')}</span><span>${t('22 Sektörel Model · 1:1 DXF','22 Sector Models · 1:1 DXF')}</span></div><div class="pbSecGrid">${secCards}</div></div></div></div>`
  +`<a class="pbMenuLink${pageMenuUrl==='malzemeler'?' is-active':''}" href="${pageHref('architectural-finishes.html','mimari-yuzeyler.html')}">${t('Yüzeyler','Finishes')}</a>`
  +`<a class="pbMenuLink${pageMenuUrl==='paketler'?' is-active':''}" href="${pageHref('project-suites.html','proje-paketleri.html')}">${t('Proje Paketleri','Project Suites')}</a>`
  +`<a class="pbMenuLink" href="${pageHref('cafe-concepts.html','kafe-konseptleri.html')}">${t('Kafe Konseptleri','Cafe Concepts')}</a>`
  +`<a class="pbMenuLink${pageMenuUrl==='bayi-portali'?' is-active':''}" href="${pageHref('trade-and-cad-library.html','mimar-ve-bayi-kutuphanesi.html')}">${t('Mimar & CAD','Trade & CAD')}</a>`
  +`<a class="pbMenuLink" href="${pageHref('contact.html','iletisim.html')}">${t('İletişim','Contact')}</a>`
  +`</div></div></div>`;
}
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const m=$('#pbSecMenu');if(m&&!m.contains(e.target)){delete m.dataset.pinned;closeSecMenu(true)}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('#pbSecMenu');if(m?.classList.contains('is-open')){delete m.dataset.pinned;closeSecMenu(true)}}});
}
function topbar(){
 clearTimeout(fade);clearTimeout(hoverDelay);
 document.documentElement.lang=t('tr','en');
 document.documentElement.classList.remove('locked');
 document.body.classList.toggle('landing',!page&&document.body?.dataset?.staticPage!=='1');
 const labels=parts(),name=t('Menü','Menu');
 const catRouteMap={coffee:'kahve',reception:'bankolar',condiment:'sektorler',waiter:'sektorler',bar:'sektorler',pharma:'sektorler','clinic-vip':'sektorler',realestate:'sektorler',automotive:'sektorler',hotel:'sektorler',finance:'sektorler','vending-pro':'sektorler',campus:'sektorler'};
 const sectorRoutes=sectorItems().map(x=>x[0]);
 const pageMenuUrl=sectorRoutes.includes(page)?'sektorler':page;
 activeMenu=['urun','sartname'].includes(page)?Math.max(0,labels.findIndex(([u])=>u===catRouteMap[P[idx].category])):Math.max(0,labels.findIndex(([url])=>pageMenuUrl===url));
 $('#head').innerHTML=`<div class="top">
 <button class="menukey" aria-label="${name}" aria-expanded="false" aria-controls="directory" aria-haspopup="dialog" onclick="menuToggle(true)"><i class="hamburger" aria-hidden="true"><b></b><b></b><b></b></i><span>${name}</span></button>
 ${homeLogo()}<div class="tools"><button class="language" aria-label="${t('English','Türkçe')}" onclick="switchLocale(${!en})">${t('EN','TR')}</button>
 <a class="cart" aria-label="${t('Teklif listesi','Quote list')}" href="#/${semanticRoute('teklif-sepeti')}">${ico('list')}<span class="quoteName">${t('Teklif','Quote')}</span><span id="cnt">${total()}</span></a></div></div>
 ${topMenuBarHtml(pageMenuUrl)}
 <dialog id="directory" aria-label="${name}" oncancel="event.preventDefault();menuToggle(false)">
 <div class="drawer"><div class="leftPane">
 ${homeLogo()}
 <nav aria-label="${name}">${each(labels,([url,label],j)=>`<button onclick="panel(${j},true)" aria-controls="rightPane" aria-expanded="false"><span>${label}</span>${ico('chevron')}</button>`)}</nav>
 <div class="menuBase">${link('teklif-sepeti',ico('list')+'<span>'+t('Teklif listesi','Quote list')+' (<span id="menuQty">'+total()+'</span>)</span>'+ico('next'),'dCart')}
 <div class="menuContact"><a class="menuWa" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${corpWaIcon()}<span><b>${t('Kurumsal WhatsApp','Corporate WhatsApp')}</b><small>${t('Proje ve teklif masası','Project & quote desk')}</small></span></a><a class="menuMail" href="${PB_MAILTO}">${ico('mail')}<span><b>${t('Proje E-posta','Project Desk')}</b><small>${PB_EMAIL}</small></span></a><a class="menuContactLink" href="${en?BASE+'contact.html':(BASE==='../'?'iletisim.html':'tr/iletisim.html')}">${ico('next')}<span><b>${t('İletişim Sayfası','Contact Page')}</b><small>${t('Form, konum ve hızlı iletişim','Form, location & direct desk')}</small></span></a></div>
 <div class="settings"><div>${each(['TR','EN'],(l,n)=>button('setLang('+n+')',l,'',+en===n))}</div>
 <label class="units">${t('Ölçü','Units')}<select aria-label="${t('Ölçü birimi','Units')}" onchange="unit=+this.value;refresh()">${each(['CM','MM','IN'],(u,j)=>`<option value="${j}" ${j===unit?'selected':''}>${u}</option>`)}</select></label></div>
 </div></div><div id="rightPane"></div><button class="drawerClose" autofocus aria-label="${t('Kapat','Close')}" onclick="menuToggle(false)">${ico('close')}</button></div></dialog>`;
 const d=$('#directory'),nodes=d.querySelectorAll('nav button'),rp=$('#rightPane');
 d.onclick=e=>{if(e.target===d)menuToggle(false)};
 if(rp)rp.onpointerenter=()=>clearTimeout(hoverDelay);
 nodes.forEach((el,n)=>{
  el.onpointerenter=e=>{if(e.pointerType==='mouse'&&!compact.matches){clearTimeout(hoverDelay);hoverDelay=setTimeout(()=>panel(n),220)}};
  el.onpointerleave=()=>clearTimeout(hoverDelay);
  el.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();panel(n,true)}
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();let k=(n+(e.key==='ArrowDown'?1:nodes.length-1))%nodes.length;nodes[k].focus();if(!compact.matches)panel(k)}};
 });
 const extraPageLink=(slugEn,slugTr,labelEn,labelTr)=>`<a href="${en?BASE+slugEn:(BASE==='../'?slugTr:'tr/'+slugTr)}">${t(labelTr,labelEn)}</a>`;
 $('#foot').innerHTML=`<div class="wrap"><div class="endlinks">${homeLogo()}${each(labels,([url,label])=>link(url,label))}${extraPageLink('cafe-concepts.html','kafe-konseptleri.html','Cafe Concepts','Kafe Konseptleri')}${extraPageLink('self-service-coffee-kiosk-180.html','self-servis-kahve-kiosku-180.html','Coffee Kiosk 180','Kahve Kiosku 180')}<button aria-label="${t('Yukarı dön','Back to top')}" onclick="window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})">↑</button></div><div class="footContact"><a class="footWa" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${corpWaIcon()}<span>${t('Kurumsal WhatsApp · Proje Masası','Corporate WhatsApp · Project Desk')}</span></a><a href="${PB_MAILTO}">${PB_EMAIL}</a><a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">${t('Kurucu: Barış Bağırlar · LinkedIn','Founder: Barış Bağırlar · LinkedIn')}</a><a href="${en?BASE+'technical-faq-and-export-guide.html':(BASE==='../'?'teknik-sss-ve-ihracat-rehberi.html':'tr/teknik-sss-ve-ihracat-rehberi.html')}">${t('SSS &amp; İhracat Rehberi','FAQ &amp; Export Guide')}</a><a href="${en?BASE+'contact.html':(BASE==='../'?'iletisim.html':'tr/iletisim.html')}">${t('İletişim','Contact')}</a></div><div class="footIndex">${footDocs()}</div><div class="row spread"><span>${t('İzmir · Türkiye','Izmir · Turkey')}</span><span>© 2026 POURBLOCK</span></div></div>`;
 syncCorpWa();
}
function syncCorpWa(){
 if(typeof document==='undefined'||!document.body)return;
 let el=$('#corpWa');
 if(!el){
  el=document.createElement('a');
  el.id='corpWa';
  el.className='corpWaDock';
  el.target='_blank';
  el.rel='noopener noreferrer';
  document.body.append(el);
 }
 const href=waUrl();
 const lead=t('Projenizi konuşalım.','Let’s discuss your project.');
 const meta=t('WhatsApp · Proje masası','WhatsApp · Project desk');
 const label=t('POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası','POURBLOCK · Let’s discuss your project · WhatsApp Project Desk');
 el.href=href;
 el.setAttribute('aria-label',label);
 el.innerHTML=`<span class="corpWaEmblem">${corpWaIcon()}</span><span class="corpWaCopy"><span class="corpWaBrand notranslate" translate="no">POURBLOCK</span><span class="corpWaLead">${lead}</span><span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>${meta}</span></span></span><span class="corpWaArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg></span>`;
 document.querySelectorAll('.footWa,.menuWa').forEach(a=>{a.href=href});
}
function setLang(n){if(+en!==n){const i=activeMenu;switchLocale(!!n);if(!location.protocol.startsWith('http')||/^(127\.0\.0\.1|localhost)$/.test(location.hostname)){activeMenu=i;menuToggle(true)}}}
function sectorTilesHtml(catKey){
 const list=modelOrder.filter(i=>P[i].category===catKey);
 return each(list,i=>productLink(i,`<div>${studioImg(i,cfg[i],'','','180px',true)}</div><strong>${title(i)}${ico('next')}</strong>`))
}
function previewSector(catKey){
 const box=$('#sectorTiles');if(!box)return;
 if(box.dataset.cat!==catKey){box.innerHTML=sectorTilesHtml(catKey);box.dataset.cat=catKey}
 document.querySelectorAll('#rightPane .menuSectorItem').forEach(el=>el.classList.toggle('is-active',el.dataset.sectorCat===catKey))
}
function panel(n,enter=false){
 const d=$('#directory'),r=$('#rightPane');if(!d.open)return;
 let [url,heading]=parts()[n],out='';
 activeMenu=n;
 if(r.dataset.n!==String(n)){
  if(url==='kahve'||url==='bankolar'||url==='katalog'){
   const catKey={kahve:'coffee',bankolar:'reception'}[url];
   let list=modelOrder.filter(i=>!catKey||P[i].category===catKey);
   out=`<div class="tiles">${each(list,i=>productLink(i,`<div>${studioImg(i,cfg[i],'','','180px',true)}</div><strong>${title(i)}${ico('next')}</strong>`))}</div>`
  }else if(url==='sektorler'){
   const sMap=Object.fromEntries(sectorItems().map(([u,,c])=>[u,c]));
   const sCats=sectorItems().map(x=>x[2]);
   const curSector=(['urun','sartname'].includes(page)&&sCats.includes(P[idx]?.category))?P[idx].category:(sMap[page]||'condiment');
   out=`<div class="menuSectors" role="list">${each(sectorItems(),([sUrl,sLabel,sCat,sEn,sTr])=>`<a class="menuSectorItem${sCat===curSector?' is-active':''}" role="listitem" data-sector-cat="${sCat}" href="${pageHref(sEn,sTr)}" onpointerenter="if(event.pointerType==='mouse')previewSector('${sCat}')" onfocus="previewSector('${sCat}')"><span>${sLabel}</span>${ico('chevron')}</a>`)}</div><div id="sectorTiles" class="tiles" data-cat="${curSector}">${sectorTilesHtml(curSector)}</div>`
  }else if(url==='malzemeler'){
   out=`<div class="menuFin">${each(F,(m,i)=>`<button onclick="applyFinish(${i})">${matImg(i,'','','120px',true)}<span>${loc(m)}</span>${ico('next')}</button>`)}</div><p>${t('Seçtiğiniz yüzey tüm modellere uygulanır.','Your chosen finish will apply to all models.')}</p>`
  }else if(url==='paketler'){
   const suiteCats=cats.filter(c=>B.some(b=>b.category===c));
   const prefix=(typeof document!=='undefined'&&document.body?.dataset?.staticPage==='1')?'index.html':'';
   out=each(suiteCats,(c,j)=>`<a class="menuPack" href="${prefix}#/${semanticRoute('paketler/'+c)}">${roomThumbImg(c==='coffee'?11:(c==='reception'?0:find(B.find(b=>b.category===c).items[0].sku)),'')}<strong>${cat(c)}${ico('next')}</strong></a>`)+`<a class="menuPack" href="${en?BASE+'cafe-concepts.html':(BASE==='../'?'kafe-konseptleri.html':'tr/kafe-konseptleri.html')}">${img(BASE+'media/concepts/rio-thumb.webp','','',480,270,true)}<strong>${t('9 Kafe Konsepti','9 Cafe Concepts')}${ico('next')}</strong></a>`
  }else{
   out=`<div class="menuTrade">${img(room(6),'')}${link('arsiv',t('Teknik arşiv','Technical archive')+ico('next'))}${link('bayi-portali',t('Katalog ve iş birliği','Catalogue & enquiries')+ico('next'))}<a href="${en?BASE+'self-service-coffee-kiosk-180.html':(BASE==='../'?'self-servis-kahve-kiosku-180.html':'tr/self-servis-kahve-kiosku-180.html')}">${t('Self Servis Kahve Kiosku 180','Self-Service Coffee Kiosk 180')}${ico('next')}</a>${link('teklif-sepeti',t('Teklif listesi','Quote list')+ico('next'))}</div>`
  }
  const isCollection=['kahve','bankolar','sektorler','katalog'].includes(url);
  const viewAllEl=url==='sektorler'?`<a class="navAll" href="${pageHref('sectors.html','sektorler.html')}">${t('Tüm sektörleri gör','View all sectors')}${ico('next')}</a>`:link(url,(isCollection?t('Tümünü gör','View all'):t('Bölümü aç','Explore'))+ico('next'),'navAll');
  r.innerHTML=`<div class="rightInner"><button class="menuBack" onclick="menuBack()">${ico('prev')}${t('Menü','Menu')}</button><h2>${heading}</h2>${viewAllEl}${out}</div>`;
  r.dataset.n=n;r.scrollTop=0;
 }
 if(enter)d.classList.add('drill');
 menuState();
 if(enter)r.querySelector(compact.matches?'.menuBack':'.navAll').focus({preventScroll:true});
}
function menuState(){
 const d=$('#directory'),sub=compact.matches&&d.classList.contains('drill');
 $('.leftPane').inert=sub;$('#rightPane').inert=compact.matches&&!sub;
 d.querySelectorAll('nav button').forEach((el,n)=>el.setAttribute('aria-expanded',String((!compact.matches||sub)&&n===activeMenu)))
}
function menuBack(){$('#directory').classList.remove('drill');menuState();document.querySelectorAll('#directory nav button')[activeMenu].focus({preventScroll:true})}
function menuToggle(show){
 const d=$('#directory'),key=$('.menukey');
 clearTimeout(fade);clearTimeout(hoverDelay);key.setAttribute('aria-expanded',show);
 if(show){
  d.classList.remove('leaving','drill');document.documentElement.classList.add('locked');d.showModal();
  $('#menuQty').textContent=total();delete $('#rightPane').dataset.n;panel(activeMenu);$('.leftPane').scrollTop=0;d.querySelector('.drawerClose').focus({preventScroll:true});
  if(!page)runFilm()
 }else{
  d.classList.add('leaving');
  const done=()=>{if(!d.isConnected)return;d.close();document.documentElement.classList.remove('locked');key.focus({preventScroll:true});if(!page)runFilm()};
  if(reduced.matches)done();else fade=setTimeout(done,275)
 }
}
compact.addEventListener?.('change',()=>{
 const d=$('#directory');if(!d?.open)return;
 clearTimeout(fade);clearTimeout(hoverDelay);
 d.close();d.classList.remove('drill','leaving');
 document.documentElement.classList.remove('locked');
 $('.menukey').setAttribute('aria-expanded','false');$('.menukey').focus({preventScroll:true});
 if(!page)runFilm()
});
function showcase(){
 const seriesDefs=[
  [11,'kahve',8,t('Ofis, klinik ve ortak kullanım alanları için.','For offices, clinics and shared spaces.')],
  [5,'bankolar',6,t('Lobiler, danışma ve hasta kabul alanları için.','For lobbies, information desks and patient reception.')],
  [14,'self-servis-servanti',2,t('Peçete, şeker, karıştırıcı, bardak kapağı ve çöp ayrıştırma için.','For napkins, sugar, stirrers, lids and waste sorting.')],
  [16,'garson-servanti',2,t('Çatal, bıçak, tabak, peçete ve servis ekipmanları için.','For cutlery, plates, linen and floor service gear.')],
  [18,'kahve-servis-bankosu',2,t('Kahve hazırlama, ödeme, ürün teşhiri ve sipariş teslimi için.','For espresso prep, POS checkout, display and pickup.')]
 ];
 return `<section id="families"><div class="highlights">${each([7,14,16,18],i=>productLink(i,`<div class="roomFrame">${roomImg(i,'','','(max-width:1010px) 50vw, 25vw',true)}</div><span>${title(i)}${ico('next')}</span>`,'featureTile'))}</div>
 <div class="seriesHead"><span class="eyebrow">POURBLOCK　/　${t('KOLEKSİYONLAR','COLLECTIONS')}</span><h2>${t('On üç koleksiyon, 36 model.','Thirteen collections, 36 models.')}</h2></div>
 <div class="seriesGrid">${each(seriesDefs,([i,slug,cnt,descText],j)=>`<a href="#/${semanticRoute(slug)}" class="series ${j>=2?'seriesSub':''}"><div class="roomFrame">${roomImg(i,'','','(max-width:800px) 100vw, 50vw',true)}</div><div class="seriesInfo"><span class="eyebrow">0${j+1}　/　${cnt} ${t('MODEL','MODELS')}</span>
 <h2>${cat(P[i].category)}</h2><p>${descText}</p>
 <span class="seeSeries">${t('Modelleri gör','View models')}${ico('next')}</span></div></a>`)}</div></section>`
}
function revealCards(root){
 if(!root||reduced.matches||typeof IntersectionObserver==='undefined')return;
 if(!observer)observer=new IntersectionObserver((entries,source)=>{
  entries.filter(e=>e.isIntersecting).forEach(({target},j)=>{
   target.style.setProperty('--delay',Math.min(j,3)*80+'ms');target.classList.add('arrived');source.unobserve(target)
  })
 },{rootMargin:'0px 0px -2% 0px'});
 root.querySelectorAll('.featureTile,.series,.seriesHead,.matgrid article,.suite,.card,.shortcuts a,.wideRoom,.detailsGrid figure,.materialBand,.tradeitem,.brandBloc,.storyPart,.pbTrustCard,.pbChapter,.pbSectorDirCard,.pbRoomCard,.pbFaqCard,.pbSuiteCallout,.pbGuaranteeBar').forEach(node=>{
  const r=node.getBoundingClientRect();
  if(r.top<window.innerHeight*1.02&&r.bottom>0){node.classList.add('arrived');return}
  if(!node.classList.contains('arrived')){node.classList.add('enter');observer.observe(node)}
 })
}
function scene(){
 frame=0;toggleDock();
 const y=Math.max(0,window.scrollY),hero=$('.cinema'),header=$('#head'),h=hero?.offsetHeight||0;
 const pinThreshold=hero?Math.max(95,h-10):24;
 const shouldPin=y>pinThreshold;
 if(header.classList.contains('pinned')!==shouldPin)header.classList.toggle('pinned',shouldPin);
 if(y<lastScroll-2||y<100)header.classList.add('returnBar');else if(y>lastScroll+2)header.classList.remove('returnBar');
 lastScroll=y;
 const clamp=x=>Math.min(1,Math.max(0,x));
 if(hero){
  const p=clamp(y/h),band=$('#families'),shade=clamp((p-.16)/.54);
  hero.style.setProperty('--veil',p*.83);
  hero.style.setProperty('--shift',reduced.matches?'0px':(p*h*.24).toFixed(1)+'px');
  const tone=Math.floor(255-243*shade);
  band.style.backgroundColor='rgb('+tone+','+tone+','+tone+')';band.style.color=shade>.55?'white':'#171717';
  if((y>=h)!==hero.classList.contains('offstage')){hero.classList.toggle('offstage',y>=h);runFilm()}
 }
 const roomEl=$('.wideRoom');
 if(roomEl){const r=roomEl.getBoundingClientRect();roomEl.style.setProperty('--veil',clamp((80-r.top)/r.height)*.76)}
}
function nextFrame(){if(!frame)frame=requestAnimationFrame(scene)}
window.addEventListener?.('scroll',nextFrame,{passive:true});window.addEventListener?.('resize',nextFrame);
document.addEventListener('focusin',e=>e.target.closest?.('.enter')?.classList.add('arrived'));
reduced.addEventListener?.('change',e=>{
 if(e.matches){playing=false;runFilm();document.querySelectorAll('.enter').forEach(el=>el.classList.add('arrived'));observer?.disconnect()}
 nextFrame()
});
function setupScene(){
 observer?.disconnect();observer=null;revealCards($('#app'));scene();
 const cinema=$('.cinema');if(!cinema)return;
 let start=null;
 cinema.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 cinema.ontouchend=e=>{if(!start)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)switchFilm();start=null};
}
function archive(){
 return `<section class="start archive"><span class="eyebrow">POURBLOCK　/　CAD</span><h2>${t('Teknik arşiv','Technical archive')}</h2><p>${note()}</p>
 <p>${t('Genişliğe göre dosya seçin. A4 föylerde her yüzeyin ayrı bir bağlantısı bulunur.','Select by width. Each finish has its own A4 sheet.')}</p>
 ${each(modelOrder,i=>`<section class="archiveRow"><h3>${productLink(i,title(i)+ico('next'))} <small>${sku(i)}</small></h3>
 <div>${each(P[i].sizes,w=>{
 const file=sku(i)+'-'+w+'cm';
 return `<div class="archiveFiles"><b>${w} cm</b><div><a href="${BASE}technical/dxf/${file}.dxf" download>DXF ↓</a>
 ${each(['Front','Side','Plan'],(v,k)=>`<a href="${BASE}technical/svg/${file}-${v}.svg" target="_blank" rel="noopener">${viewname(k)}${ico('next')}</a>`)}</div><div>A4 ${each(F,f=>`<a href="${BASE}technical/sheets/${t('tr','en')}-${file}-${f.code}.html" target="_blank" rel="noopener">${f.code}</a>`)}</div></div>`
 })}</div></section>`)}</section>`
}

function dock(i){
 return `<aside class="orderDock" hidden aria-label="${t('Seçili ürün','Current selection')}">
 <button class="editPick" onclick="document.getElementById('model${i}').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})">
 ${ico('up')}<span><b>${title(i)} · ${len(width(i))} ${unitText()}</b><small>${t('Seçimi düzenle','Edit selection')} · ${F[cfg[i].f].code}</small></span></button>
 <button class="primary" onclick="addAndGo(${i})">${t('Ekle ve teklife git','Add and view quote')} ${ico('next')}</button></aside>`
}
function toggleDock(){
 const el=$('.orderDock');
 if(!el)return;
 const end=$('.briefBar'),info=$('.hero .info'),input=document.activeElement;
 el.hidden=!!(!end||!info||info.getBoundingClientRect().bottom>0||end.getBoundingClientRect().top<innerHeight||input?.matches('input,select,textarea')||$('#directory')?.open);
}
document.addEventListener('focusin',nextFrame);document.addEventListener('focusout',nextFrame);

