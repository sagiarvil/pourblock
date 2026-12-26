const fs=require('fs'),path=require('path'),crypto=require('crypto');
const buildAllLlms=require('./llms-100.cjs');
const {HUBS,buildHubStatic}=require('./hubs.cjs');
const buildSitemapCss=require('./sitemap-css.cjs');
const {buildConciergeAssets}=require('./concierge-index.cjs');
const {buildContactPage}=require('./contact-page.cjs');
const {buildFaqGuidePage}=require('./faq-guide-page.cjs');
const {buildConceptsPages,buildKioskPages}=require('./concepts-kiosk-page.cjs');
const {loadEvidence,buildCaseStudyPages}=require('./evidence-compiler.cjs');
const {buildClientSectorsJs}=require('./sector-editorial.cjs');
const EVIDENCE=loadEvidence();
process.chdir(__dirname+'/../site');
const {STUDIO,ASSETS}=require('./manifest.json'),DATA=require('./data.json'),P=DATA.PRODUCTS,F=Object.values(DATA.FINISHES),save=(p,b)=>{fs.mkdirSync(path.dirname(p),{recursive:true});const buf=Buffer.isBuffer(b)?b:Buffer.from(b);if(!fs.existsSync(p)||!fs.readFileSync(p).equals(buf))fs.writeFileSync(p,buf)},read=p=>fs.readFileSync(p,'utf8'),cad=read('js/cad.js'),viewname=v=>['Front','Side','Plan'][v];
const {dxf,projection}=Function('P','viewname',cad+';return {dxf,projection}')(P,viewname);
const names=Function(read('js/copy.js')+';return copy')();
const modelName=(i,en)=>Array.isArray(names[i][0])?names[i][0][+en]:names[i][0];
const escXml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');

// Clean legacy non-semantic .html files from site/ and site/tr/ (redirected via HTTP 301 in Nginx)
for(const f of fs.readdirSync('.')){
 if(/^(?:en(?:-pb-[a-z0-9-]+)?|pb-[a-z0-9-]+|coffee-stations|finishes|trade-library)\.html$/.test(f))fs.unlinkSync(f);
}
if(fs.existsSync('tr')){
 for(const f of fs.readdirSync('tr')){
  if(/^(?:pb-[a-z0-9-]+|yuzeyler|mimar-ve-bayi)\.html$/.test(f))fs.unlinkSync('tr/'+f);
 }
}

// The favicon is the single source for every use of the emblem.
const icon=read('media/logo.svg').trim().replace('<svg ','<svg aria-hidden="true" focusable="false" ').replace('fill="#191917"','fill="currentColor"');
const identity=icon+'<span translate="no">POURBLOCK</span>';
save('js/data.js','const PB_ICON='+JSON.stringify(icon)+',DATA='+JSON.stringify(DATA)+',STUDIO='+JSON.stringify(STUDIO)+',ASSETS='+JSON.stringify(ASSETS)+';');
save('js/sectors-data.js',buildClientSectorsJs(HUBS));
const embeddedFonts=fs.existsSync(__dirname+'/fonts-embedded.css')?fs.readFileSync(__dirname+'/fonts-embedded.css','utf8'):read('css/fonts.css');
let maps={css:embeddedFonts+read('css/style.css')};
for(let file of [...Object.values(STUDIO).map(r=>r[0]),...Object.values(ASSETS)])maps[file]='data:image/webp;base64,'+fs.readFileSync(file).toString('base64');
save('js/print-assets.js','window.PB_EXPORT='+JSON.stringify(maps));

const indexNowKey=crypto.createHash('sha256').update('pourblock.com:indexnow:v1').digest('hex').slice(0,32);
let enEntries=[],trEntries=[];
const domain='https://pourblock.com/',rasterLogo=domain+'media/logo.png';

// Keep a readable copy in every product HTML document for search and no-script visitors.
const vm=require('vm');
const sandbox=vm.createContext({window:{},document:{addEventListener(){}},matchMedia:()=>({matches:true})});
const core=['data','copy','cad','editorial','motion','stories','photos','app'].map(k=>read('js/'+k+'.js')).join('\n').split("window.addEventListener('hashchange'")[0];
vm.runInContext(core,sandbox);
const displayOrder=vm.runInContext('modelOrder',sandbox);
const [chapters,finishNotes,projectChecks]=vm.runInContext('[chapters,finishNotes,projectChecks]',sandbox);

const founderLinkedin='https://www.linkedin.com/in/barisbagirlar';
const founderRef={'@id':domain+'#founder'};
const founderPerson=en=>({
 '@type':'Person',
 '@id':domain+'#founder',
 name:'Barış Bağırlar',
 alternateName:'Baris Bagirlar',
 jobTitle:en?'Founder':'Kurucu',
 description:en
  ?'Founder of POURBLOCK overseeing architectural coffee stations, commercial reception desks, hospitality service units, and 1:1 mm AutoCAD DXF millwork engineering in Izmir, Turkey.'
  :'İzmir merkezli POURBLOCK kurucusu; kurumsal kahve köşesi, karşılama bankosu, servis servantı, kahve servis bankosu ve 1:1 mm AutoCAD DXF mimari mobilya mühendisliği teknik sorumlusu.',
 url:founderLinkedin,
 mainEntityOfPage:domain+(en?'contact.html#founder':'tr/iletisim.html#founder'),
 sameAs:[founderLinkedin],
 worksFor:{'@id':domain+'#organization'},
 affiliation:{'@id':domain+'#organization'},
 homeLocation:{'@type':'Place',name:en?'Izmir, Turkey':'İzmir, Türkiye'},
 knowsLanguage:['tr','en'],
 knowsAbout:en
  ?['Commercial Architectural Millwork','B2B Office Coffee Stations','Corporate & Healthcare Reception Desks','Cafe Condiment, Waiter & Coffee Bar Counters','1:1 Millimeter AutoCAD R2000 DXF CAD Engineering','Commercial Espresso MEP Integration (380V / Water / Drain)','Grade-1 18 mm & 36 mm MDFLAM and 38 mm HPL Joinery']
  :['Ticari Mimari Mobilya Mühendisliği','Kurumsal Ofis Kahve Köşeleri','Ofis ve Klinik Karşılama Bankoları','Cafe Self Servis Servantı, Garson Servantı ve Kahve Servis Bankosu','1:1 Milimetre AutoCAD R2000 DXF Teknik Çizimleri','Ticari Espresso Makinesi Altyapı Entegrasyonu (380V / Su / Gider)','1. Sınıf 18 mm ve 36 mm MDFLAM + 38 mm HPL Doğrama']
});
const orgNode=en=>({
 '@type':'Organization',
 '@id':domain+'#organization',
 name:'POURBLOCK',
 url:domain,
 logo:rasterLogo,
 email:'info@pourblock.com',
 telephone:'+905393333303',
 publishingPrinciples:domain+(en?'technical-faq-and-export-guide.html':'tr/teknik-sss-ve-ihracat-rehberi.html'),
 ...(EVIDENCE.verifiedOrgProfiles.length?{sameAs:EVIDENCE.verifiedOrgProfiles.map(p=>p.url)}:{}),
 founder:founderPerson(en),
 contactPoint:{
  '@type':'ContactPoint',
  contactType:en?'B2B Project & Specification Desk':'Kurumsal Proje ve Teklif Masası',
  telephone:'+905393333303',
  email:'info@pourblock.com',
  url:'https://wa.me/905393333303',
  areaServed:['TR','Europe'],
  availableLanguage:['tr','en']
 },
 areaServed:['TR','Europe'],
 knowsAbout:en
  ?['Architectural Coffee Stations','Commercial Reception Desks','Modular Office Millwork','Healthcare Reception Joinery','Cafe Condiment & Waiter Stations','Coffee Bar & Service Counters','1:1 CAD DXF Furniture Specifications']
  :['Mimari Kahve Köşeleri','Kurumsal Karşılama Bankoları','Modüler Ofis Mobilyası','Klinik Hasta Kabul Bankoları','Cafe Servant ve Kahve Servis Bankoları','1:1 CAD DXF Teknik Çizimler'],
 address:{'@type':'PostalAddress',addressLocality:en?'Izmir':'İzmir',addressCountry:'TR'}
});
const websiteNode={
 '@type':'WebSite',
 '@id':domain+'#website',
 url:domain,
 name:'POURBLOCK',
 inLanguage:['en','tr'],
 author:founderRef,
 publisher:{'@id':domain+'#organization'}
};

const hubBarHtml=en=>HUBS.map(h=>`<a href="${en?h.enSlug:h.trSlug.slice(3)}">${escXml(en?h.enNav:h.trNav)}</a>`).join(' · ');

function staticProduct(i,en,visual,url,base){
 const p=P[i];
 const body=vm.runInContext('en='+en+';story('+i+')',sandbox);
 const sections=[...body.matchAll(/<section class="storyPart[^"]*">([\s\S]*?)<\/section>/g)].map(([,chunk])=>{
  const title=chunk.match(/<h2>(.*?)<\/h2>/)[1];
  return '<section class="storyPart"><h2>'+title+'</h2><div>'+[...chunk.matchAll(/<p>.*?<\/p>/g)].map(m=>m[0]).join('')+'</div></section>'
 }).join('\n');
 const mName=modelName(i,en),subTitle=names[i][en?2:1],desc=names[i][en?4:3];
 const homeFile='index.html';
 const homeUrl=domain+(en?'':'tr/');
 const catHubMap={coffee:'kahve',reception:'bankolar',condiment:'self-servis-servanti',waiter:'garson-servanti',bar:'kahve-servis-bankosu',pharma:'ilac-kongre','clinic-vip':'saglik-turizmi',realestate:'gayrimenkul-satis',automotive:'otomotiv-havacilik',hotel:'otel-kongre',finance:'finans-plaza','vending-pro':'otomat-distrib',campus:'fabrika-osb'};
 const catHub=HUBS.find(h=>h.key===catHubMap[p.category]);
 const catHref=en?catHub.enSlug:catHub.trSlug.slice(3);
 const catLabel=en?catHub.enNav:catHub.trNav;
 const catUrl=domain+(en?catHub.enSlug:catHub.trSlug);
 const otherHref=(en?'tr/'+p.trSlug:'../'+p.enSlug)+'.html';
 const specPairs=en?[
  ['Model & SKU',`${mName} (${p.sku})`],
  ['Sector Context',p.sectorContextEN],
  ['Modular Widths (S / M / L)',p.sizes.map(w=>`${w} cm (${w*10} mm)`).join(' / ')],
  ['Depth × Height',`${p.d} × ${p.h} cm (${p.d*10} × ${p.h*10} mm)`],
  ['Default Finish',`${p.defaultFinish} — ${DATA.FINISHES[p.defaultFinish].en}`],
  ['Carcass & Structure',p.carcassEN],
  ['Hardware & Joinery',p.hardwareEN],
  ['Illumination',p.ledEN],
  ['MEP & Infrastructure',p.infraEN]
 ]:[
  ['Model ve Kod',`${mName} (${p.sku})`],
  ['Kullanım Alanı',p.sectorContextTR],
  ['Modüler Genişlikler (S / M / L)',p.sizes.map(w=>`${w} cm (${w*10} mm)`).join(' / ')],
  ['Derinlik × Yükseklik',`${p.d} × ${p.h} cm (${p.d*10} × ${p.h*10} mm)`],
  ['Varsayılan Yüzey',`${p.defaultFinish} — ${DATA.FINISHES[p.defaultFinish].tr}`],
  ['Gövde ve Karkas',p.carcassTR],
  ['Donanım ve Birleşim',p.hardwareTR],
  ['Aydınlatma',p.ledTR],
  ['Altyapı ve Tesisat',p.infraTR]
 ];
 const specDl='<dl>'+specPairs.map(([k,v])=>'<div><dt>'+escXml(k)+'</dt><dd>'+escXml(v)+'</dd></div>').join('')+'</dl>';
 const schema={
  '@context':'https://schema.org',
  '@graph':[
   orgNode(en),
   websiteNode,
   {
    '@type':'ItemPage',
    '@id':url+'#webpage',
    url,
    name:mName+' — '+subTitle+' | POURBLOCK',
    description:desc,
    inLanguage:en?'en':'tr',
    isPartOf:{'@id':domain+'#website'},
    author:founderRef,
    reviewedBy:founderRef,
    lastReviewed:'2026-12-26',
    publisher:{'@id':domain+'#organization'},
    primaryImageOfPage:domain+visual,
    mainEntity:{'@id':url+'#service'}
   },
   {
    '@type':'Service',
    '@id':url+'#service',
    name:mName+' — '+subTitle,
    serviceType:subTitle,
    category:catLabel,
    description:en?p.enDesc:p.trDesc,
    provider:{'@id':domain+'#organization'},
    image:domain+visual,
    url,
    areaServed:['TR','Europe']
   },
   {
    '@type':'BreadcrumbList',
    itemListElement:[
     {'@type':'ListItem',position:1,name:'POURBLOCK',item:homeUrl},
     {'@type':'ListItem',position:2,name:catLabel,item:catUrl},
     {'@type':'ListItem',position:3,name:mName,item:url}
    ]
   }
  ]
 };
 const eeatProduct=en
  ?`<p class="fine">Technical specification &amp; 1:1 CAD review: <a href="${founderLinkedin}" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (Founder · LinkedIn)</a></p>`
  :`<p class="fine">Teknik şartname ve 1:1 CAD incelemesi: <a href="${founderLinkedin}" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (Kurucu · LinkedIn)</a></p>`;
 return '<h1>'+mName+' — '+subTitle+'</h1><img src="'+base+visual+'" width="1536" height="864" loading="eager" fetchpriority="high" alt="'+escXml(mName+' — '+subTitle)+'">'+specDl+sections+eeatProduct+'<p><a href="'+homeFile+'">← POURBLOCK</a> · <a href="'+catHref+'">'+escXml(catLabel)+'</a> · <a href="'+otherHref+'">'+(en?'Turkish (TR)':'English (EN)')+'</a></p><script type="application/ld+json">'+JSON.stringify(schema)+'</script>';
}

function staticHome(en,visual,url,title,desc,base){
 const h1Text=en?'POURBLOCK — Architectural Coffee Stations &amp; Reception Desks':'POURBLOCK — Mimari Kahve Köşeleri ve Karşılama Bankoları';
 const imgAlt=en?'Nova Portal — Architectural office coffee station by POURBLOCK':'Nova Portal — POURBLOCK mimari ofis kahve köşesi';
 const prefix=en?'':'tr/';
 const pFile=p=>(en?p.enSlug:p.trSlug)+'.html';
 const listItems=displayOrder.map((i,pos)=>{
  const fName=prefix+pFile(P[i]);
  const fImg=STUDIO[[i,Object.keys(DATA.FINISHES).indexOf(P[i].defaultFinish),1].join('-')][0];
  return {'@type':'ListItem',position:pos+1,name:modelName(i,en),url:domain+fName,image:domain+fImg};
 });
 const graph=[
  orgNode(en),
  websiteNode,
  {
   '@type':'CollectionPage',
   '@id':url+'#collection',
   url,
   name:title+' | POURBLOCK',
   description:desc,
   inLanguage:en?'en':'tr',
   isPartOf:{'@id':domain+'#website'},
   author:founderRef,
   reviewedBy:founderRef,
   lastReviewed:'2026-12-26',
   publisher:{'@id':domain+'#organization'},
   mainEntity:{'@type':'ItemList',itemListElement:listItems}
  },
  {
   '@type':'VideoObject',
   '@id':url+'#video-nova',
   name:en?'POURBLOCK Coffee Stations — Nova Portal Architectural Overview':'POURBLOCK Kahve Köşeleri — Nova Portal Mimari Görünüm',
   description:en?'Architectural visualisation of POURBLOCK modular office coffee station Nova Portal (PB-TP-01) with lit display niche and under-counter cooler bay.':'POURBLOCK Nova Portal (PB-TP-01) ışıklı vitrinli ve soğutucu yuvalı kurumsal ofis kahve köşesi mimari film sunumu.',
   thumbnailUrl:domain+'media/film/nova.webp',
   contentUrl:domain+'media/film/nova.mp4',
   uploadDate:'2026-12-23',
   duration:'PT10S',
   creator:founderRef,
   publisher:{'@id':domain+'#organization'}
  },
  {
   '@type':'VideoObject',
   '@id':url+'#video-monolith',
   name:en?'POURBLOCK Reception Desks — Monolith Architectural Overview':'POURBLOCK Karşılama Bankoları — Monolith Mimari Görünüm',
   description:en?'Architectural visualisation of POURBLOCK Monolith (PB-RX-05) recessed travertine reception desk with 3-sided 3000K COB LED halo.':'POURBLOCK Monolith (PB-RX-05) 3 kenar 3000K COB LED aydınlatmalı traverten karşılama bankosu mimari görünümü.',
   thumbnailUrl:domain+'media/film/monolith.webp',
   contentUrl:domain+'media/film/monolith.mp4',
   uploadDate:'2026-12-23',
   duration:'PT10S',
   creator:founderRef,
   publisher:{'@id':domain+'#organization'}
  }
 ];
 if(!en){
  graph.push({
   '@type':'BreadcrumbList',
   itemListElement:[
    {'@type':'ListItem',position:1,name:'POURBLOCK',item:domain},
    {'@type':'ListItem',position:2,name:'Türkçe Koleksiyon',item:url}
   ]
  });
 }
 const schema={'@context':'https://schema.org','@graph':graph};
 const switchHref=en?'tr/index.html':'../index.html';
 const switchLabel=en?'Turkish (TR)':'English (EN)';
 const intro=en
  ?'POURBLOCK is an Izmir-based B2B architectural furniture manufacturer producing 36 commercial models across thirteen collections and commercial sectors (office coffee stations, reception desks, cafe condiment/bar counters, restaurant waiter stations, pharma/congress bars, health-tourism clinics, real-estate sales galleries, automotive/aviation lounges, 5-star hotels, finance/plaza acoustic pods, vending kiosks and OSB factory counters), each configurable in 3 widths (S/M/L) and 4 finishes (FIN-01..04) with 1:1 mm DXF and SVG drawings.'
  :'POURBLOCK, İzmir merkezli B2B mimari mobilya üreticisidir; on üç kurumsal koleksiyon ve ticari sektörde (kahve köşeleri, karşılama bankoları, cafe/restoran servant ve bankoları, ilaç-kongre, sağlık turizmi, gayrimenkul satış ofisi, otomotiv-havacılık, 5 yıldızlı otel, finans-plaza akustik pod, otomat kabinleri ve OSB fabrika bankoları) 36 modeli üç standart genişlikte (S/M/L) ve dört yüzeyde (FIN-01–FIN-04) 1:1 mm DXF ve SVG çizimlerle üretir.';
 const catLabelMap={
  coffee:en?'Coffee station':'Kahve köşesi',
  reception:en?'Reception desk':'Karşılama bankosu',
  condiment:en?'Condiment & Waste Station':'Self Servis Servantı',
  waiter:en?'Waiter & Service Station':'Garson Servantı',
  bar:en?'Coffee Bar & Service Counter':'Kahve Servis Bankosu',
  pharma:en?'Pharma & Congress':'İlaç, Medikal & Kongre',
  'clinic-vip':en?'Health Tourism Clinic':'Sağlık Turizmi Kliniği',
  realestate:en?'Real Estate Sales Office':'Gayrimenkul Satış Ofisi',
  automotive:en?'Automotive & Aviation':'Otomotiv, Yat & Havacılık',
  hotel:en?'5-Star Hotel & Congress':'5 Yıldızlı Otel & Kongre',
  finance:en?'Finance, Law & Plaza':'Finans, Hukuk & Plaza',
  'vending-pro':en?'Vending & Distributors':'Kahve Makinesi & Otomat',
  campus:en?'Factory (OSB) & R&D':'Fabrika (OSB) & Ar-Ge'
 };
 const tableRows=displayOrder.map(i=>{
  const p=P[i],u=pFile(p),catLabel=catLabelMap[p.category]||catLabelMap.coffee;
  return `<tr><td><a href="${u}">${modelName(i,en)}</a></td><td>${p.sku}</td><td>${catLabel}</td><td>${p.sizes.join(' / ')} cm</td><td>${p.d} × ${p.h} cm</td><td>${p.defaultFinish}</td></tr>`;
 }).join('');
 const finishList=Object.values(DATA.FINISHES).map(f=>`<dt>${f.code}</dt><dd>${en?f.en:f.tr}</dd>`).join('');
 return '<p class="logo">'+identity+'</p><h1>'+h1Text+'</h1><img src="'+base+visual+'" width="1672" height="941" loading="eager" fetchpriority="high" alt="'+escXml(imgAlt)+'"><h2>'+(en?'Coffee stations and reception desks':'Kahve köşeleri ve karşılama bankoları')+'</h2><p>'+intro+'</p><p>'+hubBarHtml(en)+' · <a href="'+switchHref+'">'+switchLabel+'</a> · <a href="'+base+'technical/index.html">'+(en?'Technical Library (DXF / SVG / A4)':'Teknik Arşiv (DXF / SVG / A4)')+'</a></p><ul>'+displayOrder.map(i=>'<li><a href="'+pFile(P[i])+'">'+modelName(i,en)+' · '+names[i][en?2:1]+'</a></li>').join('')+'</ul><div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>Model</th><th>SKU</th><th>'+(en?'Collection':'Koleksiyon')+'</th><th>'+(en?'Widths (S / M / L)':'Genişlik (S / M / L)')+'</th><th>'+(en?'D × H':'D × Y')+'</th><th>'+(en?'Default finish':'Varsayılan yüzey')+'</th></tr></thead><tbody>'+tableRows+'</tbody></table></div><dl>'+finishList+'</dl><script type="application/ld+json">'+JSON.stringify(schema)+'</script>';
}

const {llmsRoot,llmsEn,llmsTr}=buildAllLlms({
 DATA,STUDIO,names,modelName,displayOrder,domain,chapters,finishNotes,projectChecks,HUBS
});
buildConciergeAssets({
 DATA,names,modelName,HUBS,llmsEn,llmsTr,
 outSiteDir:process.cwd(),
 outSourceDir:path.resolve(__dirname)
});

const minCss=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,>])\s*/g,'$1').replace(/;}/g,'}').trim();
const coreCssList=['fonts','style','editorial','motion','stage','story','responsive','concierge','sectors'];
const bundledCss=coreCssList.map(x=>minCss(read('css/'+x+'.css'))).join('');
save('css/bundle.min.css',bundledCss);
const assetVer=crypto.createHash('sha1').update(['data','sectors-data','copy','cad','editorial','motion','stories','photos','app','concierge-kb','concierge-qa-tr','concierge-qa-en','concierge','concepts'].map(x=>read('js/'+x+'.js')).join('')+bundledCss+read('css/concepts.css')).digest('hex').slice(0,8);
const lazyConciergeLoader=(base,ver)=>`<script>(function(){var loaded=0;function load(){if(loaded)return;loaded=1;['concierge-kb','concierge'].forEach(function(n){var s=document.createElement('script');s.src='${base}js/'+n+'.js?v=${ver}';s.async=false;document.body.appendChild(s);});}var w=document.getElementById('corpWa');if(w){w.addEventListener('pointerenter',load,{once:true,passive:true});w.addEventListener('focus',load,{once:true});}var c=navigator.connection;if(!c||(!c.saveData&&!/^(slow-)?2g|3g$/.test(c.effectiveType||''))){var arm=function(){setTimeout(load,4500)};if(document.readyState==='complete')arm();else addEventListener('load',arm,{once:true});}['pointerdown','keydown'].forEach(function(e){addEventListener(e,load,{once:true,passive:true});});})();</script>`;

function make(file,route,title,desc,visual,lang='en',imgW=1536,imgH=864,opts={}){
 const en=lang==='en';
 const base=en?'':'../';
 const relPath=file;
 const urlPath=relPath==='index.html'?'':(relPath==='tr/index.html'?'tr/':relPath);
 const url=domain+urlPath;
 const enRel=opts.enRel||(relPath.startsWith('tr/')?relPath.slice(3):relPath);
 const trRel=opts.trRel||('tr/'+enRel);
 const enUrl=domain+(enRel==='index.html'?'':enRel);
 const trUrl=domain+(trRel==='tr/index.html'?'tr/':trRel);
 const model=Number.isInteger(opts.modelIdx)?opts.modelIdx:P.findIndex(m=>route==='urun/'+m.sku);
 let fallback='',images=opts.images||[{loc:domain+visual,title:title+' — POURBLOCK'}],videos=[];
 if(opts.hub){
  const built=buildHubStatic(opts.hub,{en,domain,base,DATA,STUDIO,ASSETS,names,modelName,displayOrder,orgNode,websiteNode,escXml,identity});
  fallback=built.html;
  images=built.extraImages;
 }else if(model<0){
  fallback=staticHome(en,visual,url,title,desc,base);
  images=[
   {loc:domain+'media/film/nova.webp',title:(en?'Nova Portal — Office coffee station':'Nova Portal — Ofis kahve köşesi')+' — POURBLOCK'},
   {loc:domain+'media/film/monolith.webp',title:(en?'Monolith — Architectural reception desk':'Monolith — Mimari karşılama bankosu')+' — POURBLOCK'},
   {loc:domain+'media/rooms/PB-CW-01_2.webp',title:(en?'Organizer 120 — Cafe condiment & waste station':'Organizer 120 — Cafe self servis servantı')+' — POURBLOCK'},
   {loc:domain+'media/rooms/PB-WS-01_2.webp',title:(en?'Maitre 140 — Restaurant waiter service station':'Maitre 140 — Restoran garson servantı')+' — POURBLOCK'},
   {loc:domain+'media/rooms/PB-CB-01_2.webp',title:(en?'Roastery 300 — Cafe coffee bar & service counter':'Roastery 300 — Cafe kahve servis bankosu')+' — POURBLOCK'}
  ];
  videos=[
   {
    thumb:domain+'media/film/nova.webp',
    content:domain+'media/film/nova.mp4',
    duration:10,
    title:en?'POURBLOCK Coffee Stations — Nova Portal Architectural Overview':'POURBLOCK Kahve Köşeleri — Nova Portal Mimari Görünüm',
    desc:en?'Architectural visualisation of POURBLOCK modular office coffee station Nova Portal (PB-TP-01) with lit display niche and 600 mm cooler bay.':'POURBLOCK Nova Portal (PB-TP-01) ışıklı vitrinli ve 600 mm soğutucu yuvalı ofis kahve köşesi mimari görünümü.'
   },
   {
    thumb:domain+'media/film/monolith.webp',
    content:domain+'media/film/monolith.mp4',
    duration:10,
    title:en?'POURBLOCK Reception Desks — Monolith Architectural Overview':'POURBLOCK Karşılama Bankoları — Monolith Mimari Görünüm',
    desc:en?'Architectural visualisation of POURBLOCK Monolith (PB-RX-05) recessed travertine reception desk with 3-sided 3000K COB LED halo.':'POURBLOCK Monolith (PB-RX-05) 3 kenar 3000K COB LED aydınlatmalı traverten karşılama bankosu mimari görünümü.'
   }
  ];
 }else{
  fallback=staticProduct(model,en,visual,url,base);
  const p=P[model],mName=modelName(model,en),sub=names[model][en?2:1];
  const defIdx=F.findIndex(x=>x.code===p.defaultFinish);
  const orderedF=[defIdx,...F.map((_,k)=>k).filter(k=>k!==defIdx)];
  const orderedS=[1,0,2];
  images=[];
  for(const sIdx of orderedS){
   const sz='SML'[sIdx],w=p.sizes[sIdx];
   for(const fIdx of orderedF){
    images.push({
     loc:domain+STUDIO[[model,fIdx,sIdx].join('-')][0],
     title:`${mName} (${p.sku}) — ${sz} ${w} cm (${w*10} mm) — ${en?F[fIdx].en:F[fIdx].tr} (${F[fIdx].code}) — ${sub} | POURBLOCK`
    });
   }
  }
  images.push({
   loc:domain+ASSETS[p.sku+'_2'],
   title:`${mName} (${p.sku}) — ${en?'Architectural interior reference':'Mimari mekân uygulaması'} (${p.d} × ${p.h} cm) | POURBLOCK`
  });
 }
 const tierMap={coffee:'03-coffee',reception:'04-reception',condiment:'05-condiment',waiter:'06-waiter',bar:'07-bar',pharma:'08-sectors','clinic-vip':'08-sectors',realestate:'08-sectors',automotive:'08-sectors',hotel:'08-sectors',finance:'08-sectors','vending-pro':'08-sectors',campus:'08-sectors'};
 const entry={url,enUrl,trUrl,images,videos,tier:opts.hub?'02-hub':(model<0?'01-root':(tierMap[P[model].category]||'03-coffee'))};
 if(en)enEntries.push(entry);else trEntries.push(entry);
 const markup=fallback.match(/<script type="application\/ld\+json">.*?<\/script>/)?.[0]||'';
 const smFile=en?'sitemap-en.xml':'sitemap-tr.xml';
 const primaryLlm=en?'llms-en.txt':'llms-tr.txt';
 const hubFootLinks=HUBS.map(h=>`<a href="${en?h.enSlug:h.trSlug.slice(3)}">${escXml(en?h.enNav:h.trNav)}</a>`).join('')+`<a href="${en?'cafe-concepts.html':'kafe-konseptleri.html'}">${en?'Cafe Concepts':'Kafe Konseptleri'}</a><a href="${en?'self-service-coffee-kiosk-180.html':'self-servis-kahve-kiosku-180.html'}">${en?'Coffee Kiosk 180':'Kahve Kiosku 180'}</a>`;
 const staticFootDocs=(en?[['sitemap.xml','Sitemap'],['sitemap-en.xml','Sitemap (EN)'],['sitemap-tr.xml','Sitemap (TR)'],['llms.txt','LLMs.txt'],['llms-en.txt','LLMs (EN)'],['llms-tr.txt','LLMs (TR)']]:[['sitemap.xml','Site Haritası'],['sitemap-tr.xml','Site Haritası (TR)'],['sitemap-en.xml','Site Haritası (EN)'],['llms.txt','LLMs.txt'],['llms-tr.txt','LLM Külliyatı (TR)'],['llms-en.txt','LLM Külliyatı (EN)']]).map(([f,l])=>`<a href="${base}${f}">${l}</a>`).join('');
 const staticWaIcon='<svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none"><path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/><path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/><path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/></svg>';
 const staticWaHref='https://wa.me/905393333303?text='+encodeURIComponent(en?'Hello POURBLOCK Project Desk, I would like to enquire about your architectural furniture collection.':'Merhaba POURBLOCK Proje Ekibi, kurumsal mimari mobilya koleksiyonunuz hakkında bilgi ve proje teklifi almak istiyorum.');
 const staticContact=`<div class="footContact"><a class="footWa" href="${staticWaHref}" target="_blank" rel="noopener noreferrer">${staticWaIcon}<span>${en?'Corporate WhatsApp · Project Desk':'Kurumsal WhatsApp · Proje Masası'}</span></a><a href="mailto:info@pourblock.com">info@pourblock.com</a><a href="${founderLinkedin}" rel="me noopener noreferrer" target="_blank">${en?'Founder: Barış Bağırlar · LinkedIn':'Kurucu: Barış Bağırlar · LinkedIn'}</a><a href="${en?'technical-faq-and-export-guide.html':'teknik-sss-ve-ihracat-rehberi.html'}">${en?'FAQ &amp; Export Guide':'SSS &amp; İhracat Rehberi'}</a><a href="${en?'contact.html':'iletisim.html'}">${en?'Contact':'İletişim'}</a></div>`;
 const staticFoot=`<div class="wrap"><div class="endlinks">${hubFootLinks}</div>${staticContact}<div class="footIndex">${staticFootDocs}</div><div class="row spread"><span>${en?'Izmir · Turkey':'İzmir · Türkiye'}</span><span>© 2026 POURBLOCK</span></div></div>`;
 const staticWaDock=`<a id="corpWa" class="corpWaDock" href="${staticWaHref}" target="_blank" rel="noopener noreferrer" aria-label="${en?'POURBLOCK · Let’s discuss your project · WhatsApp Project Desk':'POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası'}"><span class="corpWaEmblem">${staticWaIcon}</span><span class="corpWaCopy"><span class="corpWaBrand notranslate" translate="no">POURBLOCK</span><span class="corpWaLead">${en?'Let’s discuss your project.':'Projenizi konuşalım.'}</span><span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>${en?'WhatsApp · Project desk':'WhatsApp · Proje masası'}</span></span></span><span class="corpWaArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg></span></a>`;
 const preloadHero=(!opts.hub&&model<0)?`<link rel="preload" as="image" href="${base}media/film/nova.webp" imagesrcset="${base}media/film/nova-960.webp 960w, ${base}media/film/nova-1280.webp 1280w, ${base}media/film/nova.webp 1672w" imagesizes="100vw" fetchpriority="high">`:'';
 const ogType=model<0?'website':'article';
 save(relPath,`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="google-site-verification" content="uGcvre4dyxpJmFQjl3gcetkcrfPaijpKz-3wXg6DZCc"><meta name="author" content="Barış Bağırlar">
<title>${escXml(title)} | POURBLOCK</title><meta name="description" content="${escXml(desc)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="tr" href="${trUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}"><link rel="sitemap" type="application/xml" title="Sitemap" href="${domain}${smFile}"><link rel="llms-txt" href="${domain}llms.txt"><link rel="llms-txt" hreflang="en" href="${domain}llms-en.txt"><link rel="llms-txt" hreflang="tr" href="${domain}llms-tr.txt"><link rel="me" href="${founderLinkedin}"><link rel="author" href="${founderLinkedin}"><meta property="og:type" content="${ogType}"><meta property="og:locale" content="${en?'en_US':'tr_TR'}"><meta property="og:locale:alternate" content="${en?'tr_TR':'en_US'}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain+visual}"><meta property="og:image:width" content="${imgW}"><meta property="og:image:height" content="${imgH}"><meta property="og:image:alt" content="${escXml(title)}"><meta property="og:title" content="${escXml(title)} | POURBLOCK"><meta property="og:description" content="${escXml(desc)}"><meta property="og:site_name" content="POURBLOCK"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escXml(title)} | POURBLOCK"><meta name="twitter:description" content="${escXml(desc)}"><meta name="twitter:image" content="${domain+visual}"><link rel="icon" type="image/svg+xml" href="${base}media/favicon.svg"><link rel="icon" type="image/png" href="${base}media/logo.png"><link rel="preconnect" href="https://static.cloudflareinsights.com" crossorigin><link rel="preload" as="font" type="font/woff2" href="${base}fonts/inter-latin.woff2" crossorigin>${preloadHero}
<link rel="stylesheet" href="${base}css/bundle.min.css?v=${assetVer}">${markup}</head>
<body data-route="#/${route}" data-lang="${lang}" data-base="${base}" data-av="${assetVer}"><header id="head">${model<0?'':`<noscript><div class="top"><a class="wordmark" href="index.html">${identity}</a></div></noscript>`}</header><main class="wrap" id="app">${fallback.replace(markup,'')}<noscript>${en?'Enable JavaScript for finish selection and quotes.':'Renk seçimi ve teklif listesi için JavaScript’i açın.'}</noscript></main><footer id="foot">${staticFoot}</footer>${staticWaDock}<div id="status" role="status" aria-live="polite"></div>
${['data','sectors-data','copy','cad','editorial','motion','stories','photos','app'].map(x=>'<script defer src="'+base+'js/'+x+'.js?v='+assetVer+'"></script>').join('\n')}\n${lazyConciergeLoader(base,assetVer)}</body></html>`);
}

for(let lang of ['en','tr']){
 let en=lang==='en';
 make(
  en?'index.html':'tr/index.html',
  '',
  en?'Architectural Coffee Stations & Reception Desks':'Mimari Kahve Köşeleri ve Karşılama Bankoları',
  en?'Architectural coffee stations and reception desks for offices, clinics and lobbies, with CAD drawings and specifications.':'Kurumsal mekânlar, ofisler ve klinikler için mimari kahve köşeleri ve karşılama bankoları; teknik çizimler ve teklif.',
  'media/film/nova.webp',
  lang,
  1672,
  941
 );
 for(const hub of HUBS){
  make(
   en?hub.enSlug:hub.trSlug,
   en?hub.enRoute:hub.trRoute,
   en?hub.enTitle:hub.trTitle,
   en?hub.enDesc:hub.trDesc,
   hub.visual,
   lang,
   hub.imgW,
   hub.imgH,
   {hub,enRel:hub.enSlug,trRel:hub.trSlug}
  );
 }
 for(let i of displayOrder){
  const p=P[i];
  let visual=STUDIO[[i,Object.keys(DATA.FINISHES).indexOf(p.defaultFinish),1].join('-')][0];
  make(
   (en?p.enSlug:'tr/'+p.trSlug)+'.html',
   en?'products/'+p.enSlug:'urunler/'+p.trSlug,
   modelName(i,en)+' — '+names[i][en?2:1],
   names[i][en?4:3],
   visual,
   lang,
   1536,
   864,
   {modelIdx:i,enRel:p.enSlug+'.html',trRel:'tr/'+p.trSlug+'.html'}
  );
  if(en)for(let s=0;s<3;s++){let name=p.sku+'-'+p.sizes[s]+'cm';save('technical/dxf/'+name+'.dxf',dxf(i,s));for(let v=0;v<3;v++)save('technical/svg/'+name+'-'+viewname(v)+'.svg',projection(i,s,v))}
 }
 const cp=buildContactPage({lang,domain,base:en?'':'../',assetVer,icon,DATA,names,modelName,displayOrder,orgNode,websiteNode,escXml});
 save(cp.relPath,cp.html);
 const cpEntry={url:cp.url,enUrl:cp.enUrl,trUrl:cp.trUrl,images:[{loc:domain+'media/film/nova.webp',title:(en?'Contact POURBLOCK':'POURBLOCK İletişim')+' — POURBLOCK'}],videos:[],tier:'02-hub'};
 if(en)enEntries.push(cpEntry);else trEntries.push(cpEntry);
 const fg=buildFaqGuidePage({lang,domain,base:en?'':'../',assetVer,icon,DATA,names,modelName,displayOrder,orgNode,websiteNode,escXml});
 save(fg.relPath,fg.html);
 const fgEntry={url:fg.url,enUrl:fg.enUrl,trUrl:fg.trUrl,images:[{loc:domain+'media/film/nova.webp',title:(en?'Technical FAQ, CAD Specs & Export Guide':'Teknik SSS, Ölçü ve İhracat Rehberi')+' — POURBLOCK'}],videos:[],tier:'02-hub'};
 if(en)enEntries.push(fgEntry);else trEntries.push(fgEntry);
 const cc=buildConceptsPages({lang,domain,base:en?'':'../',assetVer,icon,HUBS,orgNode,websiteNode,escXml});
 save(cc.relPath,cc.html);
 const ccEntry={url:cc.url,enUrl:cc.enUrl,trUrl:cc.trUrl,images:cc.images,videos:[],tier:'02-hub'};
 if(en)enEntries.push(ccEntry);else trEntries.push(ccEntry);
 const kk=buildKioskPages({lang,domain,base:en?'':'../',assetVer,icon,HUBS,orgNode,websiteNode,escXml});
 save(kk.relPath,kk.html);
 const kkEntry={url:kk.url,enUrl:kk.enUrl,trUrl:kk.trUrl,images:kk.images,videos:[],tier:'03-coffee'};
 if(en)enEntries.push(kkEntry);else trEntries.push(kkEntry);
}

const casePages=buildCaseStudyPages({evidence:EVIDENCE,domain,base:'',assetVer,icon,orgNode,websiteNode,escXml});
for(const cp of casePages){
 save(cp.relPath,cp.html);
 const entry={url:cp.url,enUrl:cp.enUrl,trUrl:cp.trUrl,images:[{loc:cp.heroImg,title:cp.title+' | POURBLOCK'}],videos:[],tier:'02-hub'};
 if(cp.lang==='en')enEntries.push(entry);else trEntries.push(entry);
}

const lastmodDate=new Date(Math.max(...['../source/data.json','../source/build.cjs','../source/hubs.cjs','../source/llms-100.cjs','../source/faq-guide-page.cjs','../source/b2b-qa-library.json','../source/evidence.json','js/copy.js','js/stories.js'].map(f=>fs.statSync(f).mtimeMs))).toISOString().slice(0,10);

const tierHeaders={
 '01-root':'  <!-- 01. CANONICAL ROOT ENTRYPOINT -->',
 '02-hub':'  <!-- 02. COMMERCIAL CATEGORY & CAD SPECIFICATION HUBS -->',
 '03-coffee':'  <!-- 03. COFFEE STATIONS COLLECTION (8 MODELS) -->',
 '04-reception':'  <!-- 04. ARCHITECTURAL RECEPTION DESKS COLLECTION (6 MODELS) -->',
 '05-condiment':'  <!-- 05. CAFE CONDIMENT & WASTE STATIONS COLLECTION (2 MODELS) -->',
 '06-waiter':'  <!-- 06. RESTAURANT WAITER & SERVICE STATIONS COLLECTION (2 MODELS) -->',
 '07-bar':'  <!-- 07. CAFE COFFEE BAR & SERVICE COUNTERS COLLECTION (2 MODELS) -->',
 '08-sectors':'  <!-- 08. 8 HIGH-MARGIN COMMERCIAL SECTOR COLLECTIONS (16 MODELS) -->'
};

const renderUrlset=(entries,langCode)=>{
 let lastTier='';
 const blocks=entries.map(u=>{
  const hdr=u.tier!==lastTier?(lastTier=u.tier,tierHeaders[u.tier]+'\n'):'';
  const imgs=u.images.map(im=>[
   '    <image:image>',
   `      <image:loc>${escXml(im.loc)}</image:loc>`,
   `      <image:title>${escXml(im.title)}</image:title>`,
   '    </image:image>'
  ].join('\n')).join('\n');
  const vids=(u.videos||[]).map(vd=>[
   '    <video:video>',
   `      <video:thumbnail_loc>${escXml(vd.thumb)}</video:thumbnail_loc>`,
   `      <video:title>${escXml(vd.title)}</video:title>`,
   `      <video:description>${escXml(vd.desc)}</video:description>`,
   `      <video:content_loc>${escXml(vd.content)}</video:content_loc>`,
   `      <video:duration>${vd.duration}</video:duration>`,
   `      <video:publication_date>${lastmodDate}</video:publication_date>`,
   '      <video:family_friendly>yes</video:family_friendly>',
   '    </video:video>'
  ].join('\n')).join('\n');
  return hdr+[
   '  <url>',
   `    <loc>${escXml(u.url)}</loc>`,
   `    <lastmod>${lastmodDate}</lastmod>`,
   `    <xhtml:link rel="alternate" hreflang="en" href="${escXml(u.enUrl)}"/>`,
   `    <xhtml:link rel="alternate" hreflang="tr" href="${escXml(u.trUrl)}"/>`,
   `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(u.enUrl)}"/>`,
   imgs,
   ...(vids?[vids]:[]),
   '  </url>'
  ].join('\n');
 }).join('\n');
 return [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
  `<urlset xml:lang="${langCode}"`,
  '        xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml"',
  '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
  '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  blocks,
  '</urlset>',
  ''
 ].join('\n');
};

if(fs.existsSync('sitemap.xsl'))fs.unlinkSync('sitemap.xsl');
save('sitemap.css',buildSitemapCss());
save('sitemap-en.xml',renderUrlset(enEntries,'en'));
save('sitemap-tr.xml',renderUrlset(trEntries,'tr'));
save('sitemap.xml',[
 '<?xml version="1.0" encoding="UTF-8"?>',
 '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
 '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
 '  <sitemap>',
 `    <loc>${domain}sitemap-en.xml</loc>`,
 `    <lastmod>${lastmodDate}</lastmod>`,
 '  </sitemap>',
 '  <sitemap>',
 `    <loc>${domain}sitemap-tr.xml</loc>`,
 `    <lastmod>${lastmodDate}</lastmod>`,
 '  </sitemap>',
 '</sitemapindex>',
 ''
].join('\n'));

save('robots.txt',[
 'User-agent: Googlebot','Allow: /','',
 'User-agent: Bingbot','Allow: /','',
 'User-agent: Google-Extended','Allow: /','',
 'User-agent: OAI-SearchBot','Allow: /','',
 'User-agent: GPTBot','Allow: /','',
 'User-agent: ChatGPT-User','Allow: /','',
 'User-agent: PerplexityBot','Allow: /','',
 'User-agent: Perplexity-User','Allow: /','',
 'User-agent: ClaudeBot','Allow: /','',
 'User-agent: Claude-SearchBot','Allow: /','',
 'User-agent: Claude-User','Allow: /','',
 'User-agent: Applebot-Extended','Allow: /','',
 'User-agent: *','Allow: /','',
 'Sitemap: '+domain+'sitemap.xml',
 'Sitemap: '+domain+'sitemap-en.xml',
 'Sitemap: '+domain+'sitemap-tr.xml',''
].join('\n'));

save('llms.txt',llmsRoot);
save('llms-en.txt',llmsEn);
save('llms-tr.txt',llmsTr);
save(indexNowKey+'.txt',indexNowKey+'\n');
