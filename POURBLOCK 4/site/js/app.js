const {PRODUCTS:P,BUNDLES:B,SECTORS}=DATA, F=Object.values(DATA.FINISHES),$=s=>document.querySelector(s),each=(arr,fn)=>arr.map(fn).join(''),esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const cfg=P.map(p=>({f:F.findIndex(f=>f.code===p.defaultFinish),s:1,v:0,q:1,cad:0})),defaults=cfg.map(o=>({...o})),fieldsData={rfq:{},partner:{}},custom={};
const projectCopy=window.PB_PHOTOS||null;
const validChoice=(i,f,s)=>Number.isInteger(i)&&!!P[i]&&Number.isInteger(f)&&!!F[f]&&Number.isInteger(s)&&s>=0&&s<P[i].sizes.length;
if(projectCopy?.photos){
 for(const [key,value] of Object.entries(projectCopy.photos)){
  if(/^\d+-\d+-\d+$/.test(key)&&validChoice(...key.split('-').map(Number))&&typeof value==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(value))custom[key]=value
 }
}
const BASE=(typeof document!=='undefined'&&document.body?.dataset?.base)||'';
const asset=u=>u.startsWith('data:')?u:BASE+u;
let en=false,unit=0,cart=[],filter='all',query='',catFilter='all',group='all',page='',idx=6,home=6,globalMode=0,undo=null;
const t=(a,b)=>en?b:a,loc=o=>en?o.en:o.tr,txt=(i,j)=>copy[i][j+(en?1:0)],title=i=>Array.isArray(copy[i][0])?copy[i][0][+en]:copy[i][0],sku=i=>P[i].sku,find=sku=>P.findIndex(p=>p.sku===sku),cat=c=>({coffee:t('Kahve köşeleri','Coffee stations'),reception:t('Karşılama bankoları','Reception desks'),condiment:t('Cafeler için Self Servis Servantı','Condiment & Waste Stations'),waiter:t('Restaurantlar için Garson Servantı','Waiter & Service Stations'),bar:t('Cafeler için Kahve Servis Bankosu','Coffee Bar & Service Counters'),pharma:t('İlaç, Medikal & Kongre/Fuar','Pharma, Medical & Congress'),['clinic-vip']:t('Sağlık Turizmi Klinikleri','Health Tourism Clinics'),realestate:t('Gayrimenkul & Satış Ofisleri','Real Estate & Sales Galleries'),automotive:t('Otomotiv, Yat & Havacılık','Automotive, Yacht & Aviation'),hotel:t('5 Yıldızlı Oteller & Kongre','5-Star Hotels & Congress'),finance:t('Finans, Hukuk, Teknoloji & Plaza','Finance, Law, Tech & Plaza'),['vending-pro']:t('Kahve Makinesi & Otomat','Coffee Machine & Vending'),campus:t('Büyük Fabrikalar (OSB) & Ar-Ge','Factories (OSB) & R&D Campuses')}[c]||t('Kahve köşeleri','Coffee stations')),cats=['coffee','reception','condiment','waiter','bar','pharma','clinic-vip','realestate','automotive','hotel','finance','vending-pro','campus'],SECTOR_CATS=['condiment','waiter','bar','pharma','clinic-vip','realestate','automotive','hotel','finance','vending-pro','campus'],
// IDs stay stable so older saved selections, images and CAD keys continue to work.
modelOrder=cats.flatMap(c=>P.map((_,i)=>i).filter(i=>P[i].category===c)),
unitText=()=>['cm','mm','in'][unit],
len=v=>unit===2?(v/2.54).toFixed(1):String(unit?v*10:v),width=(i,o=cfg[i])=>P[i].sizes[o.s],dim=(i,o=cfg[i])=>[width(i,o),P[i].d,P[i].h].map(len).join(' × ')+' '+unitText(),key=(i,o=cfg[i])=>[i,o.f,o.s].join('-'),id=(i,o=cfg[i])=>[sku(i),'SML'[o.s],F[o.f].code].join(' / '),
src=(i,o=cfg[i])=>custom[key(i,o)]||asset(STUDIO[key(i,o)][0]),finish=o=>loc(F[o.f]),material=f=>asset(ASSETS[F[f].code]),room=i=>asset(ASSETS[sku(i)+'_2']),viewname=v=>[t('Ön görünüş','Front elevation'),t('Yan görünüş','Side elevation'),t('Üst görünüş','Plan')][v],gallery=v=>[t('Ürün','Studio'),t('Mekân','Interior'),t('Teknik çizim','Drawings'),t('Doku','Finish')][v],
alt=(i,o=cfg[i])=>title(i)+' · '+finish(o)+' · '+dim(i,o),note=()=>t('Ön proje. Dış ölçüler katalog değerleridir. İç bölmeler, bağlantılar ve cihaz boşlukları imalattan önce atölyede teyit edilmelidir.','Preliminary design. Overall dimensions follow the catalogue. Verify partitions, connections and appliance clearances before fabrication.'),
ROUTE_SLUGS={kahve:['kahve-koseleri','office-coffee-stations'],bankolar:['karsilama-bankolari','reception-desks'],sektorler:['sektorler','sectors'],'self-servis-servanti':['cafeler-icin-self-servis-servanti','condiment-and-waste-stations'],'garson-servanti':['restaurantlar-icin-garson-servanti','waiter-and-service-stations'],'kahve-servis-bankosu':['cafeler-icin-kahve-servis-bankosu','coffee-bar-and-service-counters'],'ilac-kongre':['ilac-medikal-ve-kongre-stantlari','pharma-medical-and-congress-bars'],'saglik-turizmi':['saglik-turizmi-klinik-mobilyalari','health-tourism-clinic-furniture'],'gayrimenkul-satis':['gayrimenkul-ve-satis-ofisi-mobilyalari','real-estate-sales-office-furniture'],'otomotiv-havacilik':['otomotiv-showroom-yat-ve-havacilik','automotive-yacht-and-aviation-lounges'],'otel-kongre':['bes-yildizli-oteller-ve-kongre-merkezleri','five-star-hotels-and-congress-centers'],'finans-plaza':['finans-hukuk-teknoloji-ve-plaza-ofisleri','finance-law-tech-and-plaza-offices'],'otomat-distrib':['kahve-makinesi-ve-otomat-kabinleri','coffee-machine-and-vending-kiosks'],'fabrika-osb':['fabrika-osb-ve-arge-kampus-bankolari','factory-osb-and-rd-campus-counters'],katalog:['tum-modeller','all-models'],malzemeler:['mimari-yuzeyler','architectural-finishes'],paketler:['proje-paketleri','project-suites'],'bayi-portali':['mimar-ve-bayi-kutuphanesi','trade-and-cad-library'],arsiv:['teknik-cad-arsivi','technical-cad-archive'],'teklif-sepeti':['teklif-listesi','quote-list'],urun:['urunler','products'],sartname:['teknik-sartname','specification-sheet']},
GROUP_SLUGS={coffee:['kahve-koseleri','office-coffee-stations'],reception:['karsilama-bankolari','reception-desks'],condiment:['cafeler-icin-self-servis-servanti','condiment-and-waste-stations'],waiter:['restaurantlar-icin-garson-servanti','waiter-and-service-stations'],bar:['cafeler-icin-kahve-servis-bankosu','coffee-bar-and-service-counters'],pharma:['ilac-medikal-ve-kongre-stantlari','pharma-medical-and-congress-bars'],'clinic-vip':['saglik-turizmi-klinik-mobilyalari','health-tourism-clinic-furniture'],realestate:['gayrimenkul-ve-satis-ofisi-mobilyalari','real-estate-sales-office-furniture'],automotive:['otomotiv-showroom-yat-ve-havacilik','automotive-yacht-and-aviation-lounges'],hotel:['bes-yildizli-oteller-ve-kongre-merkezleri','five-star-hotels-and-congress-centers'],finance:['finans-hukuk-teknoloji-ve-plaza-ofisleri','finance-law-tech-and-plaza-offices'],'vending-pro':['kahve-makinesi-ve-otomat-kabinleri','coffee-machine-and-vending-kiosks'],campus:['fabrika-osb-ve-arge-kampus-bankolari','factory-osb-and-rd-campus-counters']},
ROUTE_ALIASES={'':'',kahve:'kahve','kahve-kosesi':'kahve','kahve-koseleri':'kahve','ofis-kahve-kosesi':'kahve','ofis-kahve-koseleri':'kahve','kurumsal-kahve-istasyonlari':'kahve',coffee:'kahve','coffee-station':'kahve','coffee-stations':'kahve','office-coffee-station':'kahve','office-coffee-stations':'kahve',banko:'bankolar',bankolar:'bankolar','karsilama-bankosu':'bankolar','karsilama-bankolari':'bankolar','danisma-bankolari':'bankolar',reception:'bankolar','reception-desk':'bankolar','reception-desks':'bankolar',sektorler:'sektorler',sektor:'sektorler',sectors:'sektorler',sector:'sektorler','self-servis-servanti':'self-servis-servanti','cafeler-icin-self-servis-servanti':'self-servis-servanti','self-servis-servant':'self-servis-servanti','condiment-and-waste-station':'self-servis-servanti','condiment-and-waste-stations':'self-servis-servanti',condiment:'self-servis-servanti','garson-servanti':'garson-servanti','restaurantlar-icin-garson-servanti':'garson-servanti','garson-servant':'garson-servanti','waiter-station':'garson-servanti','service-station':'garson-servanti','waiter-and-service-stations':'garson-servanti',waiter:'garson-servanti','kahve-servis-bankosu':'kahve-servis-bankosu','cafeler-icin-kahve-servis-bankosu':'kahve-servis-bankosu','coffee-bar':'kahve-servis-bankosu','coffee-bar-and-service-counter':'kahve-servis-bankosu','coffee-bar-and-service-counters':'kahve-servis-bankosu',bar:'kahve-servis-bankosu','ilac-kongre':'ilac-kongre','ilac-medikal-ve-kongre-stantlari':'ilac-kongre','pharma-medical-and-congress-bars':'ilac-kongre',pharma:'ilac-kongre','saglik-turizmi':'saglik-turizmi','saglik-turizmi-klinik-mobilyalari':'saglik-turizmi','health-tourism-clinic-furniture':'saglik-turizmi','clinic-vip':'saglik-turizmi','gayrimenkul-satis':'gayrimenkul-satis','gayrimenkul-ve-satis-ofisi-mobilyalari':'gayrimenkul-satis','real-estate-sales-office-furniture':'gayrimenkul-satis',realestate:'gayrimenkul-satis','otomotiv-havacilik':'otomotiv-havacilik','otomotiv-showroom-yat-ve-havacilik':'otomotiv-havacilik','automotive-yacht-and-aviation-lounges':'otomotiv-havacilik',automotive:'otomotiv-havacilik','otel-kongre':'otel-kongre','bes-yildizli-oteller-ve-kongre-merkezleri':'otel-kongre','five-star-hotels-and-congress-centers':'otel-kongre',hotel:'otel-kongre','finans-plaza':'finans-plaza','finans-hukuk-teknoloji-ve-plaza-ofisleri':'finans-plaza','finance-law-tech-and-plaza-offices':'finans-plaza',finance:'finans-plaza','otomat-distrib':'otomat-distrib','kahve-makinesi-ve-otomat-kabinleri':'otomat-distrib','coffee-machine-and-vending-kiosks':'otomat-distrib','vending-pro':'otomat-distrib','fabrika-osb':'fabrika-osb','fabrika-osb-ve-arge-kampus-bankolari':'fabrika-osb','factory-osb-and-rd-campus-counters':'fabrika-osb',campus:'fabrika-osb',katalog:'katalog',koleksiyon:'katalog','tum-modeller':'katalog','urunler-katalogu':'katalog',catalog:'katalog',catalogue:'katalog',collection:'katalog','all-models':'katalog',malzemeler:'malzemeler',yuzeyler:'malzemeler','mimari-yuzeyler':'malzemeler','mobilya-yuzeyleri':'malzemeler',finishes:'malzemeler',materials:'malzemeler','architectural-finishes':'malzemeler',paketler:'paketler','proje-paketleri':'paketler',suites:'paketler','project-suites':'paketler','bayi-portali':'bayi-portali','mimar-ve-bayi':'bayi-portali','mimar-ve-bayi-kutuphanesi':'bayi-portali','mimar-cad':'bayi-portali',trade:'bayi-portali','trade-library':'bayi-portali','trade-and-cad-library':'bayi-portali',arsiv:'arsiv','teknik-arsiv':'arsiv','teknik-cad-arsivi':'arsiv',archive:'arsiv','technical-archive':'arsiv','technical-cad-archive':'arsiv','teklif-sepeti':'teklif-sepeti','teklif-listesi':'teklif-sepeti',teklif:'teklif-sepeti',quote:'teklif-sepeti','quote-list':'teklif-sepeti',rfq:'teklif-sepeti',urun:'urun',urunler:'urun',product:'urun',products:'urun',sartname:'sartname','teknik-sartname':'sartname',spec:'sartname','data-sheet':'sartname','specification-sheet':'sartname'},
GROUP_ALIASES={coffee:'coffee',kahve:'coffee','kahve-kosesi':'coffee','kahve-koseleri':'coffee','ofis-kahve-koseleri':'coffee','coffee-stations':'coffee','office-coffee-stations':'coffee',reception:'reception',banko:'reception',bankolar:'reception','karsilama-bankosu':'reception','karsilama-bankolari':'reception','reception-desks':'reception',condiment:'condiment','self-servis-servanti':'condiment','cafeler-icin-self-servis-servanti':'condiment','condiment-and-waste-stations':'condiment',waiter:'waiter','garson-servanti':'waiter','restaurantlar-icin-garson-servanti':'waiter','waiter-and-service-stations':'waiter',bar:'bar','kahve-servis-bankosu':'bar','cafeler-icin-kahve-servis-bankosu':'bar','coffee-bar-and-service-counters':'bar',pharma:'pharma','ilac-kongre':'pharma','ilac-medikal-ve-kongre-stantlari':'pharma','pharma-medical-and-congress-bars':'pharma','clinic-vip':'clinic-vip','saglik-turizmi':'clinic-vip','saglik-turizmi-klinik-mobilyalari':'clinic-vip','health-tourism-clinic-furniture':'clinic-vip',realestate:'realestate','gayrimenkul-satis':'realestate','gayrimenkul-ve-satis-ofisi-mobilyalari':'realestate','real-estate-sales-office-furniture':'realestate',automotive:'automotive','otomotiv-havacilik':'automotive','otomotiv-showroom-yat-ve-havacilik':'automotive','automotive-yacht-and-aviation-lounges':'automotive',hotel:'hotel','otel-kongre':'hotel','bes-yildizli-oteller-ve-kongre-merkezleri':'hotel','five-star-hotels-and-congress-centers':'hotel',finance:'finance','finans-plaza':'finance','finans-hukuk-teknoloji-ve-plaza-ofisleri':'finance','finance-law-tech-and-plaza-offices':'finance','vending-pro':'vending-pro','otomat-distrib':'vending-pro','kahve-makinesi-ve-otomat-kabinleri':'vending-pro','coffee-machine-and-vending-kiosks':'vending-pro',campus:'campus','fabrika-osb':'campus','fabrika-osb-ve-arge-kampus-bankolari':'campus','factory-osb-and-rd-campus-counters':'campus'},
foldSlug=s=>{try{s=decodeURIComponent(s)}catch{}return String(s||'').trim().toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'')},
prodSlug=(i,isEn=en)=>P[i]?.[isEn?'enSlug':'trSlug']||P[i]?.sku?.toLowerCase()||'',
finSlug=(fIdx,isEn=en)=>F[fIdx]?.[isEn?'enSlug':'trSlug']||F[fIdx]?.code?.toLowerCase()||'',
resolveModel=seg=>{const f=foldSlug(seg);if(!f)return -1;const c=f.replace(/-/g,'');let i=P.findIndex(p=>p.sku.toLowerCase()===f||p.sku.toLowerCase().replace(/-/g,'')===c||p.trSlug===f||p.enSlug===f);if(i>=0)return i;return P.findIndex((p,k)=>{const nTr=foldSlug(Array.isArray(copy[k][0])?copy[k][0][0]:copy[k][0]),nEn=foldSlug(Array.isArray(copy[k][0])?copy[k][0][1]:copy[k][0]);return f===nTr||f===nEn||(f.length>=6&&(p.trSlug?.startsWith(f+'-')||p.enSlug?.startsWith(f+'-')))})},
resolveFinish=seg=>{const f=foldSlug(seg);if(!f)return -1;const c=f.replace(/-/g,'');return F.findIndex(x=>x.code.toLowerCase()===f||x.code.toLowerCase().replace(/-/g,'')===c||x.trSlug===f||x.enSlug===f)},
resolveSize=(mIdx,seg)=>{if(mIdx<0||!P[mIdx]||!seg)return -1;const f=foldSlug(seg),lIdx=['s','m','l'].indexOf(f);if(lIdx>=0)return lIdx;const wIdx=['small','medium','large'].indexOf(f);if(wIdx>=0)return wIdx;const mm=f.match(/^(\d{3,4})mm$/);if(mm)return P[mIdx].sizes.indexOf(Math.round(parseInt(mm[1],10)/10));const cm=f.match(/^(\d{2,3})(?:cm)?$/);return cm?P[mIdx].sizes.indexOf(parseInt(cm[1],10)):-1},
semanticRoute=(raw,isEn=en)=>{if(!raw)return '';const [r0='',a,b,c]=String(raw).split('/'),r=ROUTE_ALIASES[foldSlug(r0)]??r0;if(r==='urun'){const m=resolveModel(a);if(m<0)return '';const base=ROUTE_SLUGS.urun[+isEn]+'/'+prodSlug(m,isEn);if(b&&c){const fi=resolveFinish(b),si=resolveSize(m,c);if(validChoice(m,fi,si))return base+'/'+finSlug(fi,isEn)+'/'+P[m].sizes[si]+'cm'}return base}if(r==='sartname'){const m=resolveModel(a);return m>=0?ROUTE_SLUGS.sartname[+isEn]+'/'+prodSlug(m,isEn):''}if(r==='paketler'){const g=GROUP_ALIASES[foldSlug(a)];return ROUTE_SLUGS.paketler[+isEn]+(g?'/'+GROUP_SLUGS[g][+isEn]:'')}return ROUTE_SLUGS[r]?ROUTE_SLUGS[r][+isEn]:raw},
img=(url,label,cl='',w='',h='',lazy=false)=>`<img class="${cl}" src="${url}" alt="${esc(label)}"${w?` width="${w}"`:''}${h?` height="${h}"`:''}${lazy?' loading="lazy" decoding="async"':''} draggable="false">`,
roomParts=i=>{const p=ASSETS[sku(i)+'_2'];return{full:asset(p),md:asset(p.replace('media/rooms/','media/rooms/md/')),sm:asset(p.replace('media/rooms/','media/rooms/sm/'))}},
roomImg=(i,label,cl='',sizes='(max-width:760px) 100vw, 50vw',lazy=true)=>{const r=roomParts(i);return `<img class="${cl}" src="${r.full}" srcset="${r.sm} 480w, ${r.md} 960w, ${r.full} 1920w" sizes="${sizes}" width="1920" height="1080"${lazy?' loading="lazy"':''} decoding="async" alt="${esc(label)}" draggable="false">`},
roomThumbImg=(i,label,cl='')=>{const r=roomParts(i);return `<img class="${cl}" src="${r.sm}" width="480" height="270" loading="lazy" decoding="async" alt="${esc(label)}" draggable="false">`},
matParts=f=>{const p=ASSETS[F[f].code];return{full:asset(p),md:asset(p.replace('media/finishes/','media/finishes/md/')),sm:asset(p.replace('media/finishes/','media/finishes/sm/'))}},
matImg=(f,label,cl='',sizes='180px',lazy=true)=>{const m=matParts(f);return `<img class="${cl}" src="${m.full}" srcset="${m.sm} 320w, ${m.md} 800w, ${m.full} 1200w" sizes="${sizes}" width="1200" height="800"${lazy?' loading="lazy"':''} decoding="async" alt="${esc(label)}" draggable="false">`},
studioImg=(i,o=cfg[i],label=alt(i),cl='',sizes='(max-width:760px) 100vw, 50vw',lazy=false)=>{const k=key(i,o);if(custom[k])return img(custom[k],label,cl,1536,864,lazy);const p=STUDIO[k][0],full=asset(p),md=asset(p.replace('media/studio/','media/studio/md/'));return `<img class="${cl}" src="${full}" srcset="${md} 768w, ${full} 1536w" sizes="${sizes}" width="1536" height="864"${lazy?' loading="lazy"':''} decoding="async" alt="${esc(label)}" draggable="false">`},
button=(fn,label,cl='',active)=>`<button type="button" class="${cl}" onclick="${fn}" ${active===undefined?'':'aria-pressed="'+!!active+'"'}>${label}</button>`,
link=(url,label,cl='')=>`<a class="${cl}" href="${typeof document!=='undefined'&&document.body?.dataset?.staticPage==='1'?'index.html':''}#/${semanticRoute(url)}">${label}</a>`,
productLink=(i,label,cl='')=>link('urun/'+sku(i),label,cl),pill=(arr,fn,n)=>`<div class="seg">${each(arr,(v,j)=>button(fn+'('+j+')',v,'',n===j))}</div>`,
mark=()=>`<span class="logo" translate="no">${PB_ICON}<span>POURBLOCK</span></span>`,
homeLogo=()=>`<a class="wordmark" translate="no" href="#/" aria-label="POURBLOCK · ${t('Ana sayfa','Home')}">${PB_ICON}<span>POURBLOCK</span></a>`,
saved=()=>{
 try{localStorage.setItem('pourblock.studio.v3',JSON.stringify({cart,cfg:cfg.map(({f,s})=>[f,s]),en,unit}));return true}
 catch{return false}
};
try{
 const d=JSON.parse(localStorage.getItem('pourblock.studio.v3'));
 if(d&&typeof d==='object'){
  if(Array.isArray(d.cart))for(const row of d.cart){
   if(!row||!validChoice(row.i,row.f,row.s)||!Number.isInteger(row.q)||row.q<1||row.q>9999)continue;
   const {i,f,s,q}=row;
   let brand=null;
   if(typeof row.brand?.name==='string'&&row.brand.name.trim()&&[0,1,2].includes(row.brand.mode))brand={name:row.brand.name.trim().slice(0,100),mode:row.brand.mode};
   cart.push({i,f,s,q,brand})
  }
  if(Array.isArray(d.cfg))d.cfg.forEach((v,i)=>{if(Array.isArray(v)&&validChoice(i,v[0],v[1]))Object.assign(cfg[i],{f:v[0],s:v[1]})});
  en=d.en===true;unit=[0,1,2].includes(d.unit)?d.unit:0
 }
}catch{}
const total=()=>cart.reduce((n,o)=>n+o.q,0);
if(projectCopy&&validChoice(projectCopy.product,projectCopy.variant?.f,projectCopy.variant?.s)){
 const {f,s}=projectCopy.variant;Object.assign(cfg[projectCopy.product],{f,s})
}
function controls(i,small=false){
 const o=cfg[i],p=P[i];
 return `<div class="ctrl ${small?'compact':''}"><div class="row spread labels"><b>${t('Yüzey','Finish')}</b><span>${finish(o)}</span></div>
 <div class="swatches">${each(F,(m,j)=>`<button class="swatch" title="${loc(m)}" aria-label="${loc(m)}" aria-pressed="${j===o.f}" onclick="pick(${i},'f',${j})">${matImg(j,'','','48px',true)}</button>`)}</div>
 <div class="row spread labels"><b>${t('Genişlik','Width')}</b><span class="mono">${dim(i)}</span></div>
 <div class="sizes">${each(p.sizes,(w,j)=>button("pick("+i+",'s',"+j+")",'SML'[j]+' <span>('+len(w)+')</span>','size',o.s===j))}</div></div>`
}
function step(i,q,rf=false){
 const name=rf?'cartStep':'qty';
 const change=(n,label,mark)=>`<button type="button" aria-label="${label}" onclick="${name}(${i},${n})" ${(n<0?q<=1:q>=9999)?'disabled':''}>${mark}</button>`;
 return `<div class="step">${change(-1,t('Adedi azalt','Decrease quantity'),'−')}<span aria-live="polite">${q}</span>${change(1,t('Adedi artır','Increase quantity'),'+')}</div>`
}
function picture(i,small=false){
 let o=cfg[i],v=o.v,caption=[custom[key(i)]?t('Proje fotoğrafı','Project photo'):t('Stüdyo görselleştirmesi','Studio visualisation'),t('Referans uygulama · Standart model','Interior reference · Standard model'),viewname(o.cad)+' · mm',finish(o)][v],
 visual=v===2?projection(i,o.s,o.cad):(v===0?studioImg(i,o,alt(i),'main-photo',small?'(max-width:760px) 100vw, 48vw':'(max-width:850px) 100vw, 60vw',small):v===1?roomImg(i,title(i)+' · '+caption,'main-photo',small?'(max-width:760px) 100vw, 48vw':'(max-width:850px) 100vw, 60vw',false):matImg(o.f,finish(o),'main-photo','(max-width:850px) 100vw, 60vw',false));
 let footer=v===0?`<div class="rule" style="width:${STUDIO[key(i)][1]}%"><span>${len(width(i))} ${unitText()}</span></div>`:`<span class="caption">${caption}</span>`;
 let strip='';
 if(small)strip=`<div class="seg">${each([0,1,2],j=>button('view('+i+','+j+')',gallery(j),'',v===j))}</div>`;
 else strip=`<div class="thumbs">${each([0,1,2,3],j=>button('view('+i+','+j+')',(j===2?projection(i,o.s,o.cad):(j===0?studioImg(i,o,'','','166px',true):j===1?roomThumbImg(i,''):matImg(o.f,'','','166px',true)))+'<span>'+gallery(j)+'</span>','thumb',j===v))}</div>`;
 let panel=`<div class="stage mode${v}">${visual}</div>`;
 return `<div class="gallery">${small?productLink(i,panel):panel}${small?"":button("toggleZoom("+i+")",$("#model"+i)?.classList.contains("expanded")?t("Küçült","Reduce"):t("Büyüt","Enlarge"),"zoom")}<div class="measure">${footer}</div>${!small&&v===2?pill([0,1,2].map(viewname),'cadview',o.cad):''}${strip}</div>`
}
function syncGalleryMode(){
 const panel=$('#globalmode');if(!panel)return;
 const visible=[...document.querySelectorAll('#grids .card')].map(el=>cfg[+el.id.slice(4)].v);
 if(visible.length)globalMode=visible.every(v=>v===visible[0])?visible[0]:-1;
 panel.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===globalMode)))
}
function pick(i,k,j){
 let o=cfg[i];if($("#model"+i))$("#model"+i).classList.remove("expanded");o[k]=j;o.v=0;saved();
 if(page==='urun'&&i===idx&&/^#\/(urun|urunler|product|products)\//i.test(location.hash)){
  try{
   const next='#/'+semanticRoute('urun/'+sku(i)+'/'+F[o.f].code+'/'+'SML'[o.s]);
   const state=history.state;
   if(state?.listOrigin)state.listOrigin=next;
   history.replaceState(state,'',next)
  }catch{}
 }
 replace(i);syncGalleryMode();
 let el=document.querySelector('#model'+i+' .main-photo')||document.querySelector('#card'+i+' .main-photo');
 if(el&&el.getBoundingClientRect().top < -25)el.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
}
function view(i,j){cfg[i].v=j;replace(i);syncGalleryMode()}
function cadview(v){cfg[idx].cad=v;replace(idx)}
function qty(i,n){
 cfg[i].q=Math.max(1,Math.min(9999,cfg[i].q+n));
 const el=$('#model'+i+' .step');el.querySelector('span').textContent=cfg[i].q;el.firstElementChild.disabled=cfg[i].q<=1;el.lastElementChild.disabled=cfg[i].q>=9999
}
function replace(i){
 const previous=document.activeElement;
 const action=previous?.closest('.hero,.card')?previous.getAttribute('onclick'):null;
 if($('#model'+i))$('#model'+i).innerHTML=hero(i);
 if($('#card'+i))$('#card'+i).innerHTML=card(i);
 if($('#tech'+i)){$('#tech'+i).innerHTML=tech(i);if($('.orderDock'))$('.orderDock').outerHTML=dock(i);nextFrame()}
 if(action){
  const region=$('#model'+i)||$('#card'+i);
  const next=Array.from(region?.querySelectorAll('button')||[]).find(btn=>btn.getAttribute('onclick')===action);
  if(next&&!next.disabled)next.focus({preventScroll:true})
 }
 if(typeof syncCorpWa==='function')syncCorpWa();
}
function hero(i){let o=cfg[i],p=P[i];
return `${picture(i)}<div class="info"><div class="row spread"><span class="code">${sku(i)}</span><span class="code">${cat(p.category)}</span></div>
 ${page==='urun'?`<h1>${title(i)}</h1>`:`<h2 class="studioName">${title(i)}</h2>`}<div class="sub">${txt(i,1)}</div>
 ${controls(i)}
 <div class="actions">${step(i,o.q)}${button('add('+i+')',t('Teklife ekle','Add to quote')+'<span>+</span>','primary')}</div>
 ${page==='urun'?button("$('#brandName').scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});$('#brandName').focus({preventScroll:true})",t('Firma adı ve logo seçenekleri','Company name and logo options')+' ↓','brandJump'):''}
 <div class="filelinks">${page==='urun'?link('sartname/'+sku(i),t('A4 şartname','A4 data sheet')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'):productLink(i,t('Ürün detayları','Product details')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>')}${button('downloadCAD('+i+')','DXF ↓')}
 ${page==='urun'?button('jumpTech()',t('Çizimler','Drawings')+' ↓'):link('sartname/'+sku(i),t('Şartname','Data sheet')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>')}</div></div>`}
function toggleZoom(i){
 const root=$('#model'+i);if(!root)return;
 let on=root.classList.toggle('expanded');root.querySelector('.zoom').textContent=on?t('Küçült','Reduce'):t('Büyüt','Enlarge');
 if(on)root.scrollIntoView({block:'start'})
}
function navline(i){
 const fromList=page==='urun'&&history.state?.listOrigin===location.hash;
 const backSlug={coffee:'kahve',reception:'bankolar',condiment:'self-servis-servanti',waiter:'garson-servanti',bar:'kahve-servis-bankosu',pharma:'ilac-kongre','clinic-vip':'saglik-turizmi',realestate:'gayrimenkul-satis',automotive:'otomotiv-havacilik',hotel:'otel-kongre',finance:'finans-plaza','vending-pro':'otomat-distrib',campus:'fabrika-osb'}[P[i].category]||'katalog';
 const back=fromList?`<a href="${esc(history.state.listHash)}" onclick="if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey){event.preventDefault();history.back()}">← ${t('Koleksiyona dön','Back to collection')}</a>`:link(backSlug,'← '+t('Koleksiyona dön','Back to collection'));
 let list=modelOrder.filter(j=>page!=='urun'||P[j].category===P[i].category),j=list.indexOf(i),n=list.length;
 let target=delta=>list[(j+delta+n)%n],arrow=(delta,text)=>{
  const n=target(delta),label=(delta<0?t('Önceki model','Previous model'):t('Sonraki model','Next model'))+' · '+title(n);
  return (page==='urun'?productLink(n,text):button('feature('+n+')',text)).replace(/^<(button|a) /,'<$1 aria-label="'+esc(label)+'" ')
 };
 return `<div class="trail row spread"><div>${page==='urun'?back:link('katalog',t('Koleksiyonu incele','Explore the collection')+' ↓')}</div><div class="row browse">${arrow(-1,'←')}<span class="mono">${String(j+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}</span>${arrow(1,'→')}</div></div>`
}
function feature(i){idx=home=i;cfg[i].v=0;$('#featured').innerHTML=navline(i)+`<section id="model${i}" class="hero">${hero(i)}</section>`}
function card(i){return `<div class="row spread code"><span>${sku(i)}</span>${productLink(i,t('Detay','Details')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>')}</div>${picture(i,true)}<h3>${productLink(i,title(i))}</h3><p class="sub">${txt(i,1)}</p>${controls(i,true)}<div class="cardbase">${productLink(i,t('Ürünü incele','View product')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>')}${button('add('+i+',1,false)',t('Teklife ekle','Add to quote')+' +','dark')}</div>`}
function cardList(list){return `<div class="cards${list.length<=2?' cards-'+list.length:''}">${each(list,i=>`<article class="card" id="card${i}">${card(i)}</article>`)}</div>`}
function catalog(){
 const inCat=p=>catFilter==='all'?true:(catFilter==='sectors'?SECTOR_CATS.includes(p.category):p.category===catFilter);
 return `<section id="catalog"><div class="titlebar"><h2>${catFilter==='sectors'?t('Sektörler','Sectors'):t('Koleksiyon','Collection')}</h2><div id="globalmode">${pill([0,1,2].map(gallery),'allViews',globalMode)}</div></div>
 <div class="filters"><div class="seg">${each(['all','coffee','reception','sectors'],c=>button("changeCategory('"+c+"')",c==='all'?t('Tümü','All'):(c==='sectors'?t('Sektörler','Sectors'):cat(c)),'',catFilter===c))}</div><select aria-label="${t('Sektör','Sector')}" onchange="filter=this.value;grids()">${each(SECTORS.filter(s=>s.id==='all'||catFilter==='all'||P.some(p=>inCat(p)&&p.sector===s.id)),s=>`<option value="${s.id}" ${s.id===filter?'selected':''}>${s.id==='all'?t('Tüm sektörler','All sectors')+' ('+P.filter(inCat).length+')':loc(s)}</option>`)}</select><input type="search" aria-label="${t('Model veya kod ara','Search model or code')}" placeholder="${t('Model veya kod ara','Search model or code')}" value="${esc(query)}" oninput="query=this.value;grids()"></div><div id="grids"></div></section>`}
function changeCategory(c){
 if(c!==catFilter)query='';
 catFilter=c;
 const inCat=p=>c==='all'?true:(c==='sectors'?SECTOR_CATS.includes(p.category):p.category===c);
 if(c!=='all'&&!P.some(p=>inCat(p)&&p.sector===filter))filter='all';
 renderCatalog()
}
function allViews(v){
 globalMode=v;cfg.forEach(o=>o.v=v);
 if(page==='sektorler'||SECTOR_CATS.includes(catFilter)){
  document.querySelectorAll('.pbSectorPage .card').forEach(el=>replace(+el.id.slice(4)));
  const gm=$('#globalmode');if(gm)gm.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===v)));
  return;
 }
 renderCatalog();if($('#model'+idx))replace(idx)
}
function renderCatalog(){$('#catalog').outerHTML=catalog();grids()}
function groupTitle(c,n){const repRoom={coffee:6,reception:0,condiment:14,waiter:16,bar:18,pharma:20,'clinic-vip':22,realestate:24,automotive:26,hotel:28,finance:30,'vending-pro':32,campus:34}[c]??6;return `<div class="group"><div>${roomThumbImg(repRoom,'')}</div><h2>${cat(c)} <sup>${n}</sup></h2></div>`}
function matchesQuery(i,p,c,norm){
 const aliases={coffee:'kahve köşesi kahve köşeleri kahve ünitesi kahve dolabı coffee corner coffee stations pantry',reception:'banko karşılama resepsiyon reception desks front desk',condiment:'self servis servantı cafe peçete şeker karıştırıcı kapak çöp atık condiment waste station',waiter:'garson servantı restoran restaurant çatal bıçak tabak peçete waiter station service station',bar:'kahve servis bankosu espresso ödeme teşhir sipariş teslim coffee bar service counter'}[c]||'';
 const compact=s=>norm(s).replace(/[^a-z0-9]+/g,'');
 const term=compact(query);
 if(/^pb[a-z]{0,2}\d{0,2}$/.test(term))return compact(p.sku).startsWith(term);
 if(/^(banko|bankolar|karsilama|karsilamabankosu|karsilamabankolari|resepsiyon|reception|receptiondesks?)$/.test(term))return c==='reception';
 if(/^(kahve|kahvekosesi|kahvekoseleri|coffee|coffeecorners?|coffeestations?)$/.test(term))return c==='coffee';
 if(/^(selfservis|selfservisservanti|pecete|seker|karistirici|cop|condiment|wastestation)$/.test(term))return c==='condiment';
 if(/^(garson|garsonservanti|restoran|restaurant|catal|bicak|tabak|waiter|waiterstation|servicestation)$/.test(term))return c==='waiter';
 if(/^(kahveservisbankosu|coffeebar|servicecounter)$/.test(term))return c==='bar';
 if(/^\d{3}(cm)?$/.test(term))return p.sizes.includes(parseInt(term,10));
 const haystack=[p.sku,p.name,...copy[i],cat(c),aliases,...p.sizes].map(x=>compact(String(x))).join(' ');
 return query.trim().split(/\s+/).every(x=>haystack.includes(compact(x)))
}
function grids(first=false){
 if(!first&&observer)$('#grids').querySelectorAll('.enter:not(.arrived)').forEach(node=>observer.unobserve(node));
 let norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
 $('#grids').innerHTML=each(cats,c=>{if(catFilter==='sectors'){if(!SECTOR_CATS.includes(c))return ''}else if(catFilter!=='all'&&c!==catFilter)return '';
 let list=P.map((p,i)=>i).filter(i=>{let p=P[i];return p.category===c&&(filter==='all'||p.sector===filter)&&matchesQuery(i,p,c,norm)});
 return list.length?groupTitle(c,list.length)+cardList(list):''})||`<div class="empty">${t('Eşleşen model bulunamadı.','No matches.')} ${button("query='';filter=catFilter='all';renderCatalog()",t('Filtreleri temizle','Clear filters'),'dark')}</div>`
 syncGalleryMode();if(!first)revealCards($('#grids'))
}

function specs(i,o=cfg[i]){
 return `<dl>${each([[t('G × D × Y','W × D × H'),dim(i,o)],[t('Yüzey','Finish'),F[o.f].code+' · '+finish(o)],[t('Yapı','Construction'),txt(i,5)],[t('Donanım','Fittings'),txt(i,7)],[t('Aydınlatma','Lighting'),t('3000 K sıcak beyaz LED','3000 K warm white LED')]],([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>`
}
const sheets=(i,o)=>`<div class="drawings">${each([0,1,2],j=>`<figure>${projection(i,o.s,j)}<figcaption>0${j+1}　${viewname(j)} · mm</figcaption></figure>`)}</div>`;
function tech(i){
 let o=cfg[i];
 return `${craft(i)}
 <section id="drawing"><div class="titlebar"><h2>${t('Teknik görünüşler','Technical drawings')}</h2>${button('downloadCAD('+i+')',t('DXF indir','Download DXF')+' · 1:1 mm ↓','dark')}</div>
 ${sheets(i,o)}<p class="fine">${note()}</p><p class="fine">${t('Teknik şartname ve 1:1 DXF incelemesi:','Technical specification &amp; 1:1 DXF review:')} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (${t('Kurucu · LinkedIn ↗','Founder · LinkedIn ↗')})</a></p></section><details><summary>${t('Bu seçime kendi ürün fotoğrafını ekle','Attach your product photo to this selection')}</summary><p>${t('JPG, PNG veya WebP ekleyin. Her fotoğraf yalnızca seçtiğiniz renk ve ölçüde görünür. Kalıcı kayıt için indirilen photos.js dosyasını sitenin js klasörüne koyun.','Add a JPG, PNG or WebP for this finish and size. Replace js/photos.js with the downloaded file to keep your images.')}</p><input type="file" accept="image/jpeg,image/png,image/webp" onchange="photo(this,${i})">${custom[key(i)]?button('delete custom[key('+i+')];replace('+i+')',t('Görseli sıfırla','Reset image'),'dark'):''}${Object.keys(custom).length?button("exportPhotos("+i+")",t("Fotoğraf dosyasını indir","Download photo file")+" ↓","dark personal"):""}</details>`
}
async function photo(el,i){
 const f=el.files[0],k=key(i);if(!f)return;
 if(f.size>12e6||!['image/jpeg','image/png','image/webp'].includes(f.type))return toast(t('En fazla 12 MB, JPG, PNG veya WebP seçin.','Select a JPG, PNG or WebP under 12 MB.'));
 let fr=new FileReader();fr.onerror=()=>toast(t('Dosya okunamadı.','File could not be read.'));fr.onload=async()=>{let im=new Image();im.src=fr.result;try{await im.decode();custom[k]=fr.result;if(k===key(i)&&$('#model'+i)){view(i,0);let area=document.querySelector("#tech"+i+" details");if(area)area.open=true}}catch{toast(t('Görsel açılamadı.','Unable to read image.'))}};fr.readAsDataURL(f)
}
function exportPhotos(i){
 const project={product:i,variant:{f:cfg[i].f,s:cfg[i].s},photos:custom};
 saveFile('photos.js','window.PB_PHOTOS='+JSON.stringify(project),'application/javascript')
}
function jumpTech(){$('#drawing').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
function detail(i){
 let related=P.map((_,j)=>j).filter(j=>j!==i&&P[i].category===P[j].category).slice(0,3);
 return dock(i)+navline(i)+`<section id="model${i}" class="hero">${hero(i)}</section><div id="tech${i}">${tech(i)}</div><section><h2>${t('Aynı koleksiyondan','From the same collection')}</h2>${cardList(related)}</section>`
}
function materials(){
 return `<section class="start"><h2>${t('Yüzey kütüphanesi','Finish library')}</h2><p>${t('Bir yüzey seçerek tüm modelleri aynı malzeme çiftiyle inceleyin. Teklif listeniz değişmez.','Choose one finish pair for the full collection. Your quote list is preserved.')}</p><div class="matgrid">${each(F,(m,j)=>`<article>${matImg(j,loc(m),'','(max-width:760px) 100vw, 25vw',true)}<small>${m.code}</small><h3>${loc(m)}</h3>${button('applyFinish('+j+')',t('Tüm modellere uygula','Apply to all models')+' <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>','dark')}</article>`)}</div>
 <div class="titlebar"><h2>${t('Üretim detayları','Construction details')}</h2>${button('applyFinish(-1)',t('Standart yüzeylere dön','Restore original finishes'),'light')}</div><div class="cards">${each([6,11,0],i=>productLink(i,studioImg(i,cfg[i],title(i),'','(max-width:760px) 100vw, 33vw',true)+'<h3>'+title(i)+'</h3><p>'+txt(i,5)+'</p>'))}</div></section>`
}
function applyFinish(f){cfg.forEach((o,i)=>{o.f=f<0?defaults[i].f:f;o.v=0});globalMode=0;saved();const h='#/'+semanticRoute('katalog');if(location.hash===h)route();else location.hash=h}
function variantLink(i,o,label,cls=''){return link('urun/'+sku(i)+'/'+F[o.f].code+'/'+'SML'[o.s],label,cls)}
function suiteItems(b){return b.items.map(x=>({i:find(x.sku),q:x.qty,s:1,f:F.findIndex(m=>m.code===b.finish)}))}
function suites(){return `<section class="start"><div class="titlebar"><h2>${t('Proje paketleri','Project suites')}</h2><div class="seg pbSuitesSeg">${each(['all',...cats.filter(c=>B.some(b=>b.category===c))],c=>button("group='"+c+"';refresh()",c==='all'?t('Tümü','All'):cat(c),'',group===c))}</div></div>
 ${each(cats,c=>{const list=B.filter(b=>b.category===c);return !list.length||(group!=='all'&&group!==c)?'':groupTitle(c,list.length)+`<div class="cards${list.length<=2?' cards-'+list.length:''}">${each(B,(b,j)=>b.category!==c?'':`<article class="suite">${roomImg(find(b.items[0].sku),b.code.split(' ')[0],'','(max-width:760px) 100vw, 50vw',true)}<small>${b.code.split(' ')[0]} · ${b.finish}</small><h3>${en?b.enTitle:b.trTitle}</h3><p>${en?b.enDesc:b.trDesc}</p><div>${each(suiteItems(b),o=>variantLink(o.i,o,studioImg(o.i,o,'','','120px',true)+'<span>'+o.q+' × '+title(o.i)+'<small>'+dim(o.i,o)+'</small></span>','mini'))}</div>${button('addSuite('+j+')',t('Paketi teklife ekle','Add suite to quote')+' +','primary')}</article>`)}</div>`})}</section>`}
function toast(message){let el=$('#status');el.textContent=message;clearTimeout(window.toastID);window.toastID=setTimeout(()=>el.textContent='',3200)}
function saveFile(name,content,mime='text/html;charset=utf-8'){
 if(mime.startsWith('text/html')&&!window.PB_EXPORT){
 const script=document.createElement('script');const q=(document.querySelector('script[src*="js/app.js"]')?.src||'').split('?')[1];script.src=BASE+'js/print-assets.js'+(q?'?'+q:'');script.onload=()=>saveFile(name,content,mime);script.onerror=()=>toast(t('Belge kaynakları bulunamadı.','Missing print resources.'));document.head.append(script);return}
 if(mime.startsWith('text/html'))content=content.replace('/*PRINT_CSS*/',()=>window.PB_EXPORT.css).replace(/src="(?:\.\.\/)?(media\/[\w./-]+)"/g,(m,k)=>window.PB_EXPORT[k]?'src="'+window.PB_EXPORT[k]+'"':m);
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([content],{type:mime}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
}
function downloadCAD(i){let o=cfg[i];saveFile(sku(i)+'-'+width(i)*10+'mm-'+F[o.f].code+'.dxf',dxf(i,o.s),'application/dxf')}
function sheet(i){
 let o=cfg[i];
 return `<article class="sheet"><div class="row spread">${mark()}<span class="mono">${id(i)}</span></div><hr><h1>${title(i)}</h1><b>${txt(i,1)}</b><div class="sheetgrid">${img(src(i),alt(i))}<div>${img(material(o.f),finish(o))}<small>${finish(o)}</small></div></div><p>${txt(i,3)}</p>${specs(i,o)}${sheets(i,o)}<p class="fine">${note()} ${t('Görsel temsilidir. Cihaz ve aksesuarlar ayrıca belirtilir.','Illustrative view. Appliances and accessories are specified separately.')}</p><hr><div class="row spread mono"><span>POURBLOCK · ${t('İZMİR','IZMIR')} · ${PB_EMAIL}</span><span>${sku(i)}　·　01 / 01</span></div></article>`
}
const printable=(name,html)=>`<!doctype html><html lang="${t('tr','en')}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)}</title><style>/*PRINT_CSS*/</style><body class="export">${html}</body></html>`;
function sheetPage(i){return `<div class="row spread printnav">${productLink(i,'← '+title(i))}<div class="row">${button('window.print()',t('Yazdır / PDF','Print / PDF'),'light')}${button('downloadSheet('+i+')','A4 HTML ↓','dark')}</div></div>${sheet(i)}`}
function downloadSheet(i){saveFile(sku(i)+'-'+width(i)+'cm-'+F[cfg[i].f].code+'-A4.html',printable(title(i),sheet(i)))}
function sameRow(x,o){return key(x.i,x)===key(o.i,o)&&x.brand?.name===o.brand?.name&&x.brand?.mode===o.brand?.mode}
function insert(o){
 const old=cart.find(x=>sameRow(x,o));
 if((old?.q||0)+o.q>9999)return false;
 undo=null;if(old)old.q+=o.q;else cart.push({...o});return true
}
function added(name){
 const ok=saved();$('#cnt').textContent=total();if(typeof syncCorpWa==='function')syncCorpWa();
 toast(name+t(' teklif listesine eklendi.',' added to quote.')+(ok?'':t(' Bu sekmeden ayrılmadan önce indirin.',' Download before leaving this tab.')))
}
function overLimit(){toast(t('Bir satırda en fazla 9.999 adet olabilir. Miktarı azaltın.','Maximum 9,999 items per line. Reduce the quantity.'));return false}
function add(i,q=cfg[i].q,personal=true){
 const {s,f,brand}=cfg[i];personal=personal&&page==='urun'&&i===idx;
 if(!insert({i,s,f,q,brand:personal&&brand?{...brand,name:brand.name.trim()}:null}))return overLimit();
 added(title(i));return true
}
function addAndGo(i){if(add(i))location.hash='#/'+semanticRoute('teklif-sepeti')}
function addSuite(j){
 const items=suiteItems(B[j]);
 if(items.some(o=>(cart.find(x=>sameRow(x,o))?.q||0)+o.q>9999))return overLimit();
 items.forEach(insert);added(t('Paket','Suite'))
}
function cartStep(j,n){undo=null;cart[j].q=Math.max(1,Math.min(9999,cart[j].q+n));refresh()}
function cartRemove(j){undo=cart.map(o=>({...o}));j===-1?cart=[]:cart.splice(j,1);refresh()}
function row(o,live=false){
 const i=o.i,j=cart.indexOf(o);
 return `<div class="item" ${live?`data-row="${j}"`:''}>${img(src(i,o),alt(i,o))}<div><small>${id(i,o)}</small><h3>${live?variantLink(i,o,title(i)):title(i)}</h3><div>${finish(o)}</div><span class="mono">${dim(i,o)}</span>${brandLine(o)?`<div class="customText">${esc(brandLine(o))}</div>`:""}</div>${live?`<div>${step(j,o.q,true)}${button('cartRemove('+j+')',t('Kaldır','Remove'),'remove')}</div>`:`<b>× ${o.q}</b>`}</div>`
}
function grouped(rows,live=false){return each(cats,c=>{let list=rows.filter(o=>P[o.i].category===c);return list.length?`<div class="rows"><h3>${cat(c)}</h3>${each(list,o=>row(o,live))}</div>`:''})}
function fields(partner){return [t('Firma','Company'),t('Ad soyad','Full name'),t('E-posta','Email'),t('Şehir / ülke','City / country'),partner?t('Çalışma alanı ve talep','Practice and request'):t('Proje notu','Project notes')]}
function form(partner){
 let name=partner?'partner':'rfq';
 return `<form id="details" onsubmit="event.preventDefault();sendDoc(${partner},false)"><h3>${partner?t('İş birliği talebi','Trade enquiry'):t('Proje bilgileri','Project details')}</h3>${each(fields(partner),(label,j)=>`<label>${label}${j<3?' *':''}${j===4?`<textarea maxlength="1500" oninput="fieldsData.${name}[${j}]=this.value">${esc(fieldsData[name][j]||'')}</textarea>`:`<input maxlength="150" ${j<2?'pattern=".*\\S.*"':''} type="${j===2?'email':'text'}" ${j<3?'required':''} value="${esc(fieldsData[name][j]||'')}" oninput="fieldsData.${name}[${j}]=this.value">`}</label>`)}
 <button class="primary">${t('Talebi gönder ve indir','Submit & download request')} ↓</button>${button('sendDoc('+partner+',true)',t('Metni kopyala','Copy text'),'light')}<a class="corpWaBtn" href="${waUrl()}" target="_blank" rel="noopener noreferrer" onclick="openFormWa(${partner},this)">${corpWaIcon()}<span>${t('WhatsApp ile proje talebi ilet','Send via Corporate WhatsApp')}</span></a><div class="formDirect"><a href="${PB_MAILTO}">${PB_EMAIL}</a></div><p class="fine">${t('Talebiniz POURBLOCK proje ekibine e-posta ile iletilir ve A4 teklif dosyanız cihazınıza indirilir.','Your request is emailed to the POURBLOCK project team and a printable copy is downloaded.')}</p></form>`
}
function openFormWa(partner,anchor){
 const vals=fieldsData[partner?'partner':'rfq']||{};
 const subject=partner?t('POURBLOCK · Kurumsal İş Birliği Talebi','POURBLOCK · Corporate Trade Enquiry'):t('POURBLOCK · Kurumsal Proje Teklif Talebi','POURBLOCK · Corporate Request for Quotation');
 const meta=fields(partner).map((l,k)=>(vals[k]||'').trim()?`${l}: ${vals[k].trim()}`:'').filter(Boolean);
 const lines=[subject,...meta,...(partner?[]:cart.map(o=>`• ${o.q} × ${title(o.i)} (${id(o.i,o)} · ${dim(o.i,o)} · ${finish(o)}${brandLine(o)?' · '+brandLine(o):''})`))];
 anchor.href=waUrl(lines.join('\n'));
}
function postLiveLead(partner,values){
 if(!location.protocol.startsWith('http')||/^(127\.0\.0\.1|localhost)$/.test(location.hostname))return;
 const payload={
  kind:partner?'trade':'rfq',
  lang:en?'en':'tr',
  company:values[0]||'',
  name:values[1]||'',
  email:values[2]||'',
  city:values[3]||'',
  notes:values[4]||'',
  items:partner?[]:cart.map(o=>({sku:sku(o.i),model:title(o.i),size:'SML'[o.s],widthCm:width(o.i,o),depthCm:P[o.i].d,heightCm:P[o.i].h,finish:F[o.f].code,finishLabel:finish(o),qty:o.q,branding:brandLine(o)||''})),
  pageUrl:location.href,
  referrer:document.referrer||''
 };
 fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true}).then(r=>{if(r.ok)toast(t('Talebiniz POURBLOCK proje masasına kaydedildi.','Your request has been logged with the POURBLOCK project desk.'))}).catch(()=>{})
}
async function sendDoc(partner,copyOnly){
 const form=$('#details');
 const inputs=Array.from(form.querySelectorAll('input,textarea'));
 inputs.forEach((el,k)=>{if(el.tagName==='INPUT')el.value=el.value.trim();fieldsData[partner?'partner':'rfq'][k]=el.value});
 if(!form.reportValidity())return;
 let values=fieldsData[partner?'partner':'rfq'],subject=partner?t('İş birliği talebi','Trade enquiry'):t('Teklif talebi','Request for quotation'),lines=fields(partner).map((l,i)=>values[i]?l+' — '+values[i]:'').filter(Boolean);
 postLiveLead(partner,values);
 if(copyOnly){
 let raw=['POURBLOCK / '+subject,...lines,...(partner?[]:cats.flatMap(c=>cart.filter(o=>P[o.i].category===c).map(o=>[cat(c),o.q+' × '+title(o.i),id(o.i,o),dim(o.i,o),finish(o),brandLine(o)].filter(Boolean).join(' · '))))].join('\n');
 try{await navigator.clipboard.writeText(raw)}catch{let a=document.createElement('textarea');a.value=raw;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}finally{a.remove()}
 if(!ok){saveFile('POURBLOCK.txt',raw,'text/plain;charset=utf-8');toast(t('Pano kullanılamıyor. Metin indirildi.','Clipboard unavailable. Text downloaded.'));return}}
 toast(t('Metin kopyalandı.','Text copied.'));return
 }
 saveFile('POURBLOCK-'+(partner?'Trade':'RFQ')+'.html',printable(subject,`<div class="document">${mark()}<h2>${subject}</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(lines.join('\n'))}</p>${partner?'':grouped(cart)}</div>`))
}
function rfq(){
 return `<section class="start"><div class="titlebar"><h2>${t('Teklif listesi','Quote list')} <sup>${total()}</sup></h2><div class="row">${undo?button('cart=undo;undo=null;refresh()',t('Geri al','Undo'),'light'):''}${cart.length?button('cartRemove(-1)',t('Listeyi temizle','Clear list')):''}</div></div>${cart.length?`<div class="columns"><div>${grouped(cart,true)}${link('katalog',t('+ Ürün ekle','+ Add a product'),'light')}</div>${form(false)}</div>`:`<div class="empty"><p>${t('Henüz ürün seçmediniz.','No products selected yet.')}</p>${link('katalog',t('Koleksiyona dön','Browse collection'),'dark')}</div>`}</section>`
}
function summary(){saveFile('POURBLOCK-Catalogue.html',printable('POURBLOCK',`<div class="document">${mark()}<h2>${t('Koleksiyon','Collection')}</h2>${grouped(cfg.map(({f,s},i)=>({f,s,i,q:1})))}</div>`))}
function trade(){return `<section class="start"><div class="titlebar"><h2>${t('Mimar & bayi','Trade library')}</h2><div class="row"><a class="light" href="#/${semanticRoute('arsiv')}">${t('Teknik arşivi aç','Open technical library')} ↗</a>${button('summary()',t('Katalog özeti','Catalogue summary')+' ↓','dark')}</div></div><div class="columns"><div><p class="fine">${note()}</p>${each(cats,c=>groupTitle(c,P.filter(p=>p.category===c).length)+each(P,(p,i)=>p.category!==c?'':`<div class="tradeitem">${productLink(i,studioImg(i,cfg[i],title(i),'','120px',true)+'<span>'+title(i)+'<small>'+dim(i)+'</small></span>','mini')}${link('sartname/'+sku(i),'A4 <svg class="ne" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>')}${button('downloadCAD('+i+')','DXF ↓')}</div>`))}</div>${form(true)}</div></section>`}
const HUB_PATHS={kahve:['/tr/kahve-koseleri.html','/office-coffee-stations.html'],bankolar:['/tr/karsilama-bankolari.html','/reception-desks.html'],sektorler:['/tr/sektorler.html','/sectors.html'],'self-servis-servanti':['/tr/cafeler-icin-self-servis-servanti.html','/condiment-and-waste-stations.html'],'garson-servanti':['/tr/restaurantlar-icin-garson-servanti.html','/waiter-and-service-stations.html'],'kahve-servis-bankosu':['/tr/cafeler-icin-kahve-servis-bankosu.html','/coffee-bar-and-service-counters.html'],'ilac-kongre':['/tr/ilac-medikal-ve-kongre-stantlari.html','/pharma-medical-and-congress-bars.html'],'saglik-turizmi':['/tr/saglik-turizmi-klinik-mobilyalari.html','/health-tourism-clinic-furniture.html'],'gayrimenkul-satis':['/tr/gayrimenkul-ve-satis-ofisi-mobilyalari.html','/real-estate-sales-office-furniture.html'],'otomotiv-havacilik':['/tr/otomotiv-showroom-yat-ve-havacilik.html','/automotive-yacht-and-aviation-lounges.html'],'otel-kongre':['/tr/bes-yildizli-oteller-ve-kongre-merkezleri.html','/five-star-hotels-and-congress-centers.html'],'finans-plaza':['/tr/finans-hukuk-teknoloji-ve-plaza-ofisleri.html','/finance-law-tech-and-plaza-offices.html'],'otomat-distrib':['/tr/kahve-makinesi-ve-otomat-kabinleri.html','/coffee-machine-and-vending-kiosks.html'],'fabrika-osb':['/tr/fabrika-osb-ve-arge-kampus-bankolari.html','/factory-osb-and-rd-campus-counters.html'],malzemeler:['/tr/mimari-yuzeyler.html','/architectural-finishes.html'],paketler:['/tr/proje-paketleri.html','/project-suites.html'],'bayi-portali':['/tr/mimar-ve-bayi-kutuphanesi.html','/trade-and-cad-library.html']};
function sectorBottomNavHtml(activeKey){
 const secs=sectorItems();
 const allHref=pageHref('sectors.html','sektorler.html');
 const allAct=activeKey==='sektorler';
 return `<section class="pbBottomSectors" aria-label="${t('Tüm Ticari Sektörler','All Commercial Sectors')}"><div class="pbBottomSectorsHead"><h2>${t('Tüm Ticari Sektör Sayfaları','All Commercial Sector Pages')}</h2><span class="code">11 ${t('SEKTÖR · AYRI ŞARTNAME','SECTORS · DEDICATED PAGES')}</span></div><div class="pbSectorRibbon"><a class="pbSecPill pbSecPillAll${allAct?' is-active':''}" href="${allHref}"${allAct?' aria-current="page"':''}>${t('Tüm Sektörler (11)','All 11 Sectors')}</a>`
  +each(secs,([sKey,sLabel,,sEn,sTr],k)=>`<a class="pbSecPill${activeKey===sKey?' is-active':''}" href="${pageHref(sEn,sTr)}"${activeKey===sKey?' aria-current="page"':''}><span>${String(k+1).padStart(2,'0')}</span>${esc(sLabel)}</a>`)
  +`</div></section>`;
}
function sectorPagerHtml(activeKey){
 const secs=sectorItems(),pos=secs.findIndex(x=>x[0]===activeKey);
 if(pos<0)return `<div class="pbSectorPager"><span class="pbPagerCount">11 ${t('SEKTÖR','SECTORS')} · 22 MODEL</span></div>`;
 const prev=secs[(pos-1+secs.length)%secs.length],next=secs[(pos+1)%secs.length];
 return `<div class="pbSectorPager"><a href="${pageHref(prev[3],prev[4])}" title="${esc(prev[1])}">← ${t('Önceki','Prev')}</a><span class="pbPagerCount">${String(pos+1).padStart(2,'0')} / ${secs.length}</span><a href="${pageHref(next[3],next[4])}" title="${esc(next[1])}">${t('Sonraki','Next')} →</a></div>`;
}
function sectorAuthorityTail(key,catName,faqs){
 const sd=typeof window!=='undefined'&&window.PB_SECTORS_DATA;
 if(!sd||!sd.editorial[key])return '';
 const ed=sd.editorial[key],pillars=en?sd.trust.en:sd.trust.tr,chapters=en?ed.chaptersEn:ed.chaptersTr;
 const suiteIdx=catName?B.findIndex(b=>b.category===catName):-1;
 const suite=suiteIdx>=0?B[suiteIdx]:null;
 const trustHtml=`<section class="pbTrustBand"><div class="pbSecHead"><span class="eyebrow">POURBLOCK · ${t('ÜRETİM GÜVENCESİ VE KALİTE STANDARTLARI','MANUFACTURING & QUALITY ASSURANCE')}</span><h2>${t('Kurumsal Güven Veren Malzeme ve Mühendislik Disiplini','Architectural Engineering Built for Commercial Longevity')}</h2></div><div class="pbTrustGrid">${each(pillars,pl=>`<article class="pbTrustCard"><span class="code">${esc(pl.num+' · '+pl.tag)}</span><h3>${esc(pl.title)}</h3><p>${esc(pl.desc)}</p></article>`)}</div></section>`;
 const chapHtml=`<section class="pbEditorialWrap"><div class="pbSecHead"><span class="eyebrow">${esc(en?ed.badgeEn:ed.badgeTr)}</span><h2>${t('Sektörel Mimari Planlama, Malzeme Kalitesi ve Kurumsal Satın Alma Rehberi','Sector Architecture, Material Specification & Procurement Guide')}</h2><p class="pbEditorialLead">${esc(en?ed.leadEn:ed.leadTr)}</p></div><div class="pbChapterList">${each(chapters,ch=>`<article class="pbChapter"><div class="pbChapterMeta"><span class="eyebrow">${esc(ch.eyebrow)}</span><h3>${esc(ch.title)}</h3></div><div class="pbChapterBody">${each(ch.paras,pr=>`<p>${esc(pr)}</p>`)}</div></article>`)}</div></section>`;
 let suiteHtml='';
 if(suite){
  const sItems=suite.items.map(it=>{const mI=find(it.sku);return `${it.qty} × <a href="${pageHref(P[mI].enSlug+'.html',P[mI].trSlug+'.html')}">${esc(title(mI))} (${it.sku})</a>`}).join(' + ');
  suiteHtml=`<section class="pbSuiteCallout"><div><span class="eyebrow">${esc(suite.code)} · ${suite.finish}</span><h3>${esc(en?suite.enTitle:suite.trTitle)}</h3><p>${esc(en?suite.enDesc:suite.trDesc)}</p><p class="pbSuiteItems">${sItems}</p></div><div class="pbSuiteActions">${button('addSuite('+suiteIdx+')',t('Paketi teklife ekle','Add suite to quote')+' +','primary')}<a class="light" href="${pageHref('project-suites.html','proje-paketleri.html')}">${t('Tüm Proje Paketleri','All Project Suites')} →</a></div></section>`;
 }
 const faqHtml=faqs?.length?`<section class="pbFaqSection"><div class="pbSecHead"><span class="eyebrow">FAQ · E-E-A-T</span><h2>${t('Teknik ve Satın Alma Sıkça Sorulan Sorular','Technical & Procurement FAQ')}</h2></div><div class="pbFaqGrid">${each(faqs,([q,a])=>`<article class="pbFaqCard"><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`)}</div></section>`:'';
 const secLabel=sd.hubs[key]?(en?sd.hubs[key].enNav:sd.hubs[key].trNav):'POURBLOCK';
 const waMsg=t(`Merhaba POURBLOCK Proje Ekibi, ${secLabel} sektörel mimari mobilya çözümleriniz ve kurumsal proje teklifi hakkında görüşmek istiyorum.`,`Hello POURBLOCK Project Desk, I would like to discuss your ${secLabel} architectural millwork solutions and request a project quotation.`);
 const guaranteeHtml=`<section class="pbGuaranteeBar"><div class="pbGuaranteeMeta"><span class="eyebrow">POURBLOCK · ${t('İZMİR ÜRETİM MERKEZİ & E-E-A-T DOĞRULAMASI','IZMIR MANUFACTURING BASE & E-E-A-T REVIEW')}</span><strong>${t('Doğrudan Üretici Güvencesi ve 1:1 Mimari Teknik Onay','Direct Manufacturer Accountability & 1:1 CAD Verification')}</strong><p>${t('Mühendislik ve şartname incelemesi:','Engineering & specification review:')} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (${t('Kurucu · LinkedIn ↗','Founder · LinkedIn ↗')})</a> · ${PB_EMAIL}</p></div><div class="pbGuaranteeActions"><a class="corpWaInline" href="${waUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${corpWaIcon()}<span>${t('WhatsApp Proje Masası','WhatsApp Project Desk')}</span></a><a class="light" href="${pageHref('contact.html','iletisim.html')}">${t('İletişim & Özel Ölçü','Contact & Bespoke Quote')} →</a></div></section>`;
 return trustHtml+chapHtml+suiteHtml+faqHtml+guaranteeHtml+sectorBottomNavHtml(key);
}
function sectorDedicatedPage(sKey){
 const sd=typeof window!=='undefined'&&window.PB_SECTORS_DATA;
 const secs=sectorItems(),found=secs.find(x=>x[0]===sKey);
 if(!found)return catalog();
 const [,sLabel,catName]=found,hub=sd?.hubs?.[sKey],ed=sd?.editorial?.[sKey];
 const list=modelOrder.filter(i=>P[i].category===catName);
 const h1Txt=hub?(en?hub.enH1:hub.trH1):sLabel;
 const introTxt=hub?(en?hub.enIntro:hub.trIntro):(ed?(en?ed.leadEn:ed.leadTr):'');
 const badgeTxt=ed?(en?ed.badgeEn:ed.badgeTr):'POURBLOCK';
 const chips=en?['100% 18/36 mm Grade-1 MDFLAM','Zero Particleboard Mandate','38 mm HPL & 2 mm PUR ABS','Free 1:1 mm AutoCAD DXF']:['%100 18/36 mm 1. Sınıf MDFLAM','Sıfır Suntalam Garantisi','38 mm HPL & 2 mm PUR ABS','Ücretsiz 1:1 mm AutoCAD DXF'];
 const roomCards=each(list,i=>{
  const p=P[i];
  return `<article class="pbRoomCard"><div class="pbRoomMeta"><span class="code">${sku(i)} · ${F[cfg[i].f].code}</span><span>${p.sizes.map(len).join(' / ')} × ${len(p.d)} × ${len(p.h)} ${unitText()}</span></div><a class="pbRoomFrame" href="${pageHref(p.enSlug+'.html',p.trSlug+'.html')}">${roomImg(i,title(i)+' · '+txt(i,1),'','(max-width:760px) 100vw, 48vw',true)}</a><h3><a href="${pageHref(p.enSlug+'.html',p.trSlug+'.html')}">${title(i)} — ${txt(i,1)}</a></h3><p>${esc(en?p.enDesc:p.trDesc)}</p><div class="pbRoomActions"><a class="dark" href="${pageHref(p.enSlug+'.html',p.trSlug+'.html')}">${t('Ürün Sayfası','Model Page')} →</a>${button('downloadCAD('+i+')','1:1 DXF ↓','light')}<a class="light" href="${BASE}technical/sheets/${t('tr','en')}-${sku(i)}-${p.sizes[1]}cm-${p.defaultFinish}.html" target="_blank" rel="noopener">A4 ${t('Şartname','Spec')} ↗</a></div></article>`;
 });
 const rows=each(list,i=>{
  const p=P[i];
  return `<tr><td><a href="${pageHref(p.enSlug+'.html',p.trSlug+'.html')}"><strong>${esc(title(i))}</strong></a></td><td class="nowrap">${sku(i)}</td><td>${esc(txt(i,1))}</td><td>${p.sizes.join(' / ')} cm</td><td class="nowrap">${p.d} × ${p.h} cm</td><td>${esc(en?p.carcassEN:p.carcassTR)}</td><td class="nowrap">${p.defaultFinish}</td></tr>`;
 });
 const matrixHtml=`<section class="pbMatrixSection"><h2>${t('Karşılaştırmalı Teknik Ölçü, Karkas ve CAD Şartname Tablosu','Comparative Engineering & CAD Specification Matrix')}</h2><div class="table-wrap"><table><thead><tr><th>Model</th><th>SKU</th><th>${t('Mimari Kurgusu','Architectural Role')}</th><th>${t('Genişlik S/M/L','Widths S/M/L')}</th><th>${t('D × Y','D × H')}</th><th>${t('Karkas ve Gövde Standardı','Carcass & Structure')}</th><th>${t('Yüzey','Finish')}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
 const faqs=hub?(en?hub.faqsEn:hub.faqsTr):[];
 return `<section class="pbSectorPage">`
  +`<div class="pbCompactBar"><div class="pbBreadcrumb"><a href="${pageHref('index.html','index.html')}">POURBLOCK</a><span>/</span><a href="${pageHref('sectors.html','sektorler.html')}">${t('Sektörler','Sectors')}</a><span>/</span><span>${esc(sLabel)}</span></div>${sectorPagerHtml(sKey)}</div>`
  +`<div class="pbSectorHero"><div class="pbSectorHeroLeft"><span class="eyebrow">${esc(badgeTxt)}</span><h1>${esc(h1Txt)}</h1></div><div class="pbSectorHeroRight"><p>${esc(introTxt)}</p></div></div>`
  +`<div class="pbQualityStrip">${each(chips,c=>`<div class="pbQualityItem"><i aria-hidden="true">✓</i><span>${esc(c)}</span></div>`)}</div>`
  +`<div class="pbSectorProductsHead"><div><span class="eyebrow">POURBLOCK · ${t('SEKTÖREL ÜRÜN STÜDYOSU','SECTOR PRODUCT STUDIO')}</span><h2>${esc(sLabel)} — ${list.length} ${t('Özel Mimari Model','Dedicated Models')}</h2></div><div id="globalmode">${pill([0,1,2].map(gallery),'allViews',globalMode)}</div></div>`
  +cardList(list)
  +`<section class="pbRoomSection"><div class="pbRoomSectionHead"><span class="eyebrow">POURBLOCK · ${t('MİMARİ MEKÂN UYGULAMALARI','INTERIOR ARCHITECTURAL REFERENCES')}</span><h2>${t('Uygulama Görselleri ve Teknik Dosyalar','Interior Visuals & Technical Downloads')}</h2></div><div class="pbRoomDualGrid">${roomCards}</div></section>`
  +matrixHtml
  +sectorAuthorityTail(sKey,catName,faqs)
  +`</section>`;
}
function sectorsHubPage(){
 const sd=typeof window!=='undefined'&&window.PB_SECTORS_DATA;
 const secs=sectorItems(),hub=sd?.hubs?.sektorler,ed=sd?.editorial?.sektorler;
 const h1Txt=hub?(en?hub.enH1:hub.trH1):t('11 Ticari Sektöre Özel Mimari Mobilya, Banko ve İkram Çözümleri','11 Commercial Sector Architectural Millwork & Hospitality Programs');
 const introTxt=hub?(en?hub.enIntro:hub.trIntro):'';
 const chips=en?['11 Dedicated Sector Pages','100% 18/36 mm Grade-1 MDFLAM','Zero Particleboard Mandate','Free 1:1 mm AutoCAD DXF']:['11 Ayrı Sektör Sayfası','%100 18/36 mm 1. Sınıf MDFLAM','Sıfır Suntalam Garantisi','Ücretsiz 1:1 mm AutoCAD DXF'];
 const cards=each(secs,([sKey,sLabel,catName,sEn,sTr,rIdx],k)=>{
  const sHub=sd?.hubs?.[sKey],mList=modelOrder.filter(i=>P[i].category===catName),sHref=pageHref(sEn,sTr);
  const descTxt=sHub?(en?sHub.enIntro:sHub.trIntro):'';
  const mLinks=mList.map(i=>`<a href="${pageHref(P[i].enSlug+'.html',P[i].trSlug+'.html')}">${esc(title(i))} (${sku(i)} · ${P[i].sizes.join('/')} cm)</a>`).join(' · ');
  return `<article class="pbSectorDirCard"><a class="pbSectorDirMedia" href="${sHref}">${roomImg(rIdx,'','','(max-width:760px) 100vw, 48vw',k>=2)}</a><div class="pbSectorDirBody"><span class="code">${t('SEKTÖR','SECTOR')} ${String(k+1).padStart(2,'0')} / 11</span><h3><a href="${sHref}">${esc(sLabel)}</a></h3><p>${esc(descTxt)}</p><div class="pbSectorDirModels">${mLinks}</div><a class="dark pbSectorDirBtn" href="${sHref}">${t('Sektör Sayfasını ve Ürünleri İncele','Open Dedicated Sector Page')} →</a></div></article>`;
 });
 const masterRows=each(secs,([,sLabel,catName,sEn,sTr])=>{
  const sHref=pageHref(sEn,sTr);
  return each(modelOrder.filter(i=>P[i].category===catName),i=>{
   const p=P[i];
   return `<tr><td><a href="${sHref}">${esc(sLabel)}</a></td><td class="nowrap"><a href="${pageHref(p.enSlug+'.html',p.trSlug+'.html')}"><strong>${esc(title(i))}</strong></a></td><td class="nowrap">${sku(i)}</td><td>${p.sizes.join(' / ')} cm</td><td class="nowrap">${p.d} × ${p.h} cm</td><td class="nowrap">${p.defaultFinish}</td></tr>`;
  });
 });
 const matrixHtml=`<section class="pbMatrixSection"><h2>${t('11 Sektör ve 22 Model — Karşılaştırmalı Teknik Ölçü Cetveli','11 Sectors & 22 Models — Master Dimensional Matrix')}</h2><div class="table-wrap"><table><thead><tr><th>${t('Sektör Sayfası','Sector Page')}</th><th>Model</th><th>SKU</th><th>${t('Genişlik (S / M / L)','Widths (S / M / L)')}</th><th>${t('D × Y','D × H')}</th><th>${t('Yüzey','Finish')}</th></tr></thead><tbody>${masterRows}</tbody></table></div></section>`;
 const faqs=hub?(en?hub.faqsEn:hub.faqsTr):[];
 return `<section class="pbSectorPage">`
  +`<div class="pbCompactBar"><div class="pbBreadcrumb"><a href="${pageHref('index.html','index.html')}">POURBLOCK</a><span>/</span><span>${t('Sektörler','Sectors')}</span></div>${sectorPagerHtml('sektorler')}</div>`
  +`<div class="pbSectorHero"><div class="pbSectorHeroLeft"><span class="eyebrow">${esc(ed?(en?ed.badgeEn:ed.badgeTr):'POURBLOCK')}</span><h1>${esc(h1Txt)}</h1></div><div class="pbSectorHeroRight"><p>${esc(introTxt)}</p></div></div>`
  +`<div class="pbQualityStrip">${each(chips,c=>`<div class="pbQualityItem"><i aria-hidden="true">✓</i><span>${esc(c)}</span></div>`)}</div>`
  +`<div class="pbSectorDirGrid">${cards}</div>`
  +matrixHtml
  +sectorAuthorityTail('sektorler',null,faqs)
  +`</section>`;
}
function currentSemanticHash(isEn=en,withVariant=false){
 if(!page)return '#/';
 if(page==='urun'&&P[idx])return '#/'+semanticRoute('urun/'+sku(idx)+(withVariant?'/'+F[cfg[idx].f].code+'/'+'SML'[cfg[idx].s]:''),isEn);
 if(page==='sartname'&&P[idx])return '#/'+semanticRoute('sartname/'+sku(idx),isEn);
 if(page==='paketler')return '#/'+semanticRoute(group!=='all'?'paketler/'+group:'paketler',isEn);
 return '#/'+semanticRoute(page,isEn);
}
function switchLocale(nextEn){
 try{document.cookie='pb_lang='+(nextEn?'en':'tr')+'; path=/; max-age=31536000; SameSite=Lax'}catch{}
 if(document.body?.dataset?.staticPage==='1'&&document.body.dataset.altHref){location.href=document.body.dataset.altHref;return}
 const hasVariant=/^#\/[^/]+\/[^/]+\/[^/]+\/[^/]+/.test(location.hash);
 if(location.protocol.startsWith('http')&&!/^(127\.0\.0\.1|localhost)$/.test(location.hostname)){
  const prefix=nextEn?'/':'/tr/';
  let dest=prefix;
  if(page==='urun'&&P[idx])dest=prefix+prodSlug(idx,nextEn)+'.html'+(location.hash?currentSemanticHash(nextEn,hasVariant):'');
  else if(HUB_PATHS[page]&&(page!=='paketler'||group==='all'))dest=HUB_PATHS[page][+!!nextEn];
  else if(page)dest=prefix+currentSemanticHash(nextEn,hasVariant);
  location.href=dest;return;
 }
 en=!!nextEn;
 if(location.hash){
  try{history.replaceState(history.state,'',currentSemanticHash(en,hasVariant))}catch{}
 }
 refresh();
}
function refresh(){
 const ok=saved();draw();
 if(!ok&&cart.length)toast(t('Teklif yalnızca bu sekmede tutuluyor. Ayrılmadan önce indirin.','Quote stored in this tab only. Download it before leaving.'))
}
function draw(){
 clearTimeout(timer);$('#head').classList.remove('open');topbar();
 if(document.body?.dataset?.staticPage==='1'){setupScene();return}
 const label=parts().find(([r])=>r===page)?.[1]||({'self-servis-servanti':cat('condiment'),'garson-servanti':cat('waiter'),'kahve-servis-bankosu':cat('bar'),'ilac-kongre':cat('pharma'),'saglik-turizmi':cat('clinic-vip'),'gayrimenkul-satis':cat('realestate'),'otomotiv-havacilik':cat('automotive'),'otel-kongre':cat('hotel'),'finans-plaza':cat('finance'),'otomat-distrib':cat('vending-pro'),'fabrika-osb':cat('campus')})[page];
 if(location.hash||en!==(document.body?.dataset?.lang==='en'))document.title=(['urun','sartname'].includes(page)?title(idx)+' · '+txt(idx,1):label||({arsiv:t('Teknik arşiv','Technical archive'),'teklif-sepeti':t('Teklif listesi','Quote list')})[page]||t('Mimari Kahve Köşeleri ve Karşılama Bankoları','Architectural Coffee Stations & Reception Desks'))+' | POURBLOCK';
 const secRouteSet=['self-servis-servanti','garson-servanti','kahve-servis-bankosu','ilac-kongre','saglik-turizmi','gayrimenkul-satis','otomotiv-havacilik','otel-kongre','finans-plaza','otomat-distrib','fabrika-osb'];
 $('#app').innerHTML=page==='arsiv'?archive():page==='urun'?detail(idx):page==='sartname'?sheetPage(idx):page==='teklif-sepeti'?rfq():page==='bayi-portali'?trade():page==='paketler'?suites():page==='malzemeler'?materials():page==='sektorler'?sectorsHubPage():secRouteSet.includes(page)?sectorDedicatedPage(page):page?catalog():landing();
 if(!page&&document.body?.dataset?.staticPage!=='1')runFilm();
 if($('#grids'))grids(true);
 setupScene();
}
let pendingVisit=null;
function rememberSelection(e){
 const a=e.target.closest('a');
 if(!a||!a.hash||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
 if($('#catalog')&&a.hash!==location.hash){
  const snapshot={hash:location.hash,catFilter,query,filter,y:scrollY,globalMode,views:cfg.map(o=>o.v)};
  try{
   history.replaceState({...history.state,pbList:snapshot},'');
   if(a.closest('#grids .card'))pendingVisit={target:a.hash,listHash:location.hash}
  }catch{}
 }
 if(a.closest('.item h3')){
  const j=Number(a.closest('.item').dataset.row);
  if(cart[j])pendingVisit={target:a.hash,brand:cart[j].brand||null}
 }else if(a.closest('.suite .mini'))pendingVisit={target:a.hash,brand:null}
}
function route(e){
 if(document.body?.dataset?.staticPage==='1'){if(document.body.dataset.lang)en=document.body.dataset.lang==='en';draw();return}
 const visit=pendingVisit?.target===location.hash?pendingVisit:null;
 pendingVisit=null;
 if(visit?.listHash){
  try{history.replaceState({...history.state,listOrigin:location.hash,listHash:visit.listHash},'')}catch{}
 }
 if((!location.hash||!$('#head').children.length)&&document.body.dataset.lang)en=document.body.dataset.lang==='en';
 $("#status").textContent="";
 let [,r0='',s,finishCode,letter]=(location.hash||document.body.dataset.route||'#/').split('/');
 const rFold=foldSlug(r0);
 let r=ROUTE_ALIASES[rFold];
 let directModel=-1;
 if(r===undefined){
  directModel=resolveModel(r0);
  if(directModel>=0){r='urun';letter=finishCode;finishCode=s;s=r0}else r='';
 }
 page=r;idx=home;if(r==='paketler')group=GROUP_ALIASES[foldSlug(s)]||'all';
 const SECTOR_ROUTES=['self-servis-servanti','garson-servanti','kahve-servis-bankosu','ilac-kongre','saglik-turizmi','gayrimenkul-satis','otomotiv-havacilik','otel-kongre','finans-plaza','otomat-distrib','fabrika-osb'];
 if(!['','urun','sartname','bankolar','kahve','sektorler',...SECTOR_ROUTES,'katalog','paketler','arsiv','malzemeler','teklif-sepeti','bayi-portali'].includes(r)){r='';page=''}
 if(!page){slide=0;idx=home=6}
 let hasValidVariant=false;
 if(r==='urun'||r==='sartname'){idx=directModel>=0?directModel:resolveModel(s);if(idx<0){idx=home=6;page=r='';slide=0}else{
  const f=resolveFinish(finishCode),sz=resolveSize(idx,letter);
  if(validChoice(idx,f,sz)){Object.assign(cfg[idx],{f,s:sz});hasValidVariant=r==='urun'}
  if(visit&&'brand' in visit){
   cfg[idx].brand=visit.brand?{...visit.brand}:null;
   cfg[idx].brandMode=visit.brand?.mode||0
  }
  cfg[idx].v=0
 }}
 if(location.hash){
  const canon=currentSemanticHash(en,hasValidVariant);
  if(location.hash!==canon){
   try{
    const st=history.state;
    if(st?.listOrigin===location.hash)st.listOrigin=canon;
    history.replaceState(st,'',canon);
   }catch{}
  }
 }
 const ROUTE_TO_CAT={bankolar:'reception',kahve:'coffee',sektorler:'sectors','self-servis-servanti':'condiment','garson-servanti':'waiter','kahve-servis-bankosu':'bar','ilac-kongre':'pharma','saglik-turizmi':'clinic-vip','gayrimenkul-satis':'realestate','otomotiv-havacilik':'automotive','otel-kongre':'hotel','finans-plaza':'finance','otomat-distrib':'vending-pro','fabrika-osb':'campus'};
 if(['bankolar','kahve','sektorler',...SECTOR_ROUTES,'katalog',''].includes(page)){catFilter=ROUTE_TO_CAT[r]||'all';query='';filter='all';cfg.forEach(o=>o.v=0);globalMode=0}
 let y=0;
 const restore=e?.type==='hashchange'&&history.state?.pbList;
 if(restore&&restore.hash===location.hash&&['bankolar','kahve','sektorler',...SECTOR_ROUTES,'katalog'].includes(page)){
  catFilter=restore.catFilter;query=restore.query;filter=restore.filter;globalMode=restore.globalMode;
  cfg.forEach((o,j)=>o.v=restore.views[j]||0);y=restore.y
 }
 draw();window.scrollTo(0,y);scene();
}
window.addEventListener('hashchange',route);
document.addEventListener('click',rememberSelection);
document.addEventListener('click',e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){e.preventDefault();route()}});
route();
