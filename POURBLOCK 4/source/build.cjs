const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(__dirname+'/../site');
const {STUDIO,ASSETS}=require('./manifest.json'),DATA=require('./data.json'),P=DATA.PRODUCTS,save=(p,b)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b)},read=p=>fs.readFileSync(p,'utf8'),cad=read('js/cad.js'),viewname=v=>['Front','Side','Plan'][v];
const {dxf,projection}=Function('P','viewname',cad+';return {dxf,projection}')(P,viewname);
const names=Function(read('js/copy.js')+';return copy')();
const modelName=(i,en)=>Array.isArray(names[i][0])?names[i][0][+en]:names[i][0];
const escXml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');

// Clean legacy en*.html / llms-en.txt from earlier structure
for(const f of fs.readdirSync('.')){
 if(/^en(-pb-[a-z0-9-]+)?\.html$/.test(f)||f==='llms-en.txt')fs.unlinkSync(f);
}

// The favicon is the single source for every use of the emblem.
const icon=read('media/logo.svg').trim().replace('<svg ','<svg aria-hidden="true" focusable="false" ').replace('fill="#191917"','fill="currentColor"');
const identity=icon+'<span>POURBLOCK</span>';
save('js/data.js','const PB_ICON='+JSON.stringify(icon)+',DATA='+JSON.stringify(DATA)+',STUDIO='+JSON.stringify(STUDIO)+',ASSETS='+JSON.stringify(ASSETS)+';');
let maps={css:read('css/fonts.css')+read('css/style.css')};
for(let file of [...Object.values(STUDIO).map(r=>r[0]),...Object.values(ASSETS)])maps[file]='data:image/webp;base64,'+fs.readFileSync(file).toString('base64');
save('js/print-assets.js','window.PB_EXPORT='+JSON.stringify(maps));

const indexNowKey=crypto.createHash('sha256').update('pourblock.com:indexnow:v1').digest('hex').slice(0,32);
let urlEntries=[];const domain='https://pourblock.com/',rasterLogo=domain+'media/logo.png';
// Keep a readable copy in every product HTML document for search and no-script visitors.
const vm=require('vm');
const sandbox=vm.createContext({window:{},document:{addEventListener(){}},matchMedia:()=>({matches:true})});
const core=['data','copy','cad','editorial','motion','stories','photos','app'].map(k=>read('js/'+k+'.js')).join('\n').split("window.addEventListener('hashchange'")[0];
vm.runInContext(core,sandbox);
const displayOrder=vm.runInContext('modelOrder',sandbox);

const orgNode=en=>({
 '@type':'Organization',
 '@id':domain+'#organization',
 name:'POURBLOCK',
 url:domain,
 logo:rasterLogo,
 areaServed:['TR','Europe'],
 knowsAbout:en
  ?['Architectural Coffee Stations','Commercial Reception Desks','Modular Office Millwork','Healthcare Reception Joinery','1:1 CAD DXF Furniture Specifications']
  :['Mimari Kahve Köşeleri','Kurumsal Karşılama Bankoları','Modüler Ofis Mobilyası','Klinik Hasta Kabul Bankoları','1:1 CAD DXF Teknik Çizimler'],
 address:{'@type':'PostalAddress',addressLocality:en?'Izmir':'İzmir',addressCountry:'TR'}
});
const websiteNode={
 '@type':'WebSite',
 '@id':domain+'#website',
 url:domain,
 name:'POURBLOCK',
 inLanguage:['en','tr'],
 publisher:{'@id':domain+'#organization'}
};

function staticProduct(i,en,visual,url,base){
 const body=vm.runInContext('en='+en+';story('+i+')',sandbox);
 const sections=[...body.matchAll(/<section class="storyPart[^"]*">([\s\S]*?)<\/section>/g)].map(([,chunk])=>{
  const title=chunk.match(/<h2>(.*?)<\/h2>/)[1];
  return '<section class="storyPart"><h2>'+title+'</h2><div>'+[...chunk.matchAll(/<p>.*?<\/p>/g)].map(m=>m[0]).join('')+'</div></section>'
 }).join('\n');
 const mName=modelName(i,en),subTitle=names[i][en?2:1],desc=names[i][en?4:3];
 const homeFile=en?'index.html':'index.html';
 const homeUrl=domain+(en?'':'tr/');
 const otherHref=(en?'tr/':'../')+P[i].sku.toLowerCase()+'.html';
 const schema={
  '@context':'https://schema.org',
  '@graph':[
   orgNode(en),
   {
    '@type':'ItemPage',
    '@id':url+'#webpage',
    url,
    name:mName+' — '+subTitle+' | POURBLOCK',
    description:desc,
    inLanguage:en?'en':'tr',
    primaryImageOfPage:domain+visual,
    mainEntity:{'@id':url+'#service'}
   },
   {
    '@type':'Service',
    '@id':url+'#service',
    name:mName+' — '+subTitle,
    serviceType:subTitle,
    category:P[i].category==='coffee'?(en?'Coffee stations':'Kahve köşeleri'):(en?'Reception desks':'Karşılama bankoları'),
    description:desc,
    provider:{'@id':domain+'#organization'},
    image:domain+visual,
    url,
    areaServed:['TR','Europe']
   },
   {
    '@type':'BreadcrumbList',
    itemListElement:[
     {'@type':'ListItem',position:1,name:'POURBLOCK',item:homeUrl},
     {'@type':'ListItem',position:2,name:mName,item:url}
    ]
   }
  ]
 };
 return '<h1>'+mName+' — '+subTitle+'</h1><img src="'+base+visual+'" width="1536" height="864" alt="'+escXml(mName+' — '+subTitle)+'">'+sections+'<p><a href="'+homeFile+'">← POURBLOCK</a> · <a href="'+otherHref+'">'+(en?'Turkish (TR)':'English (EN)')+'</a></p><script type="application/ld+json">'+JSON.stringify(schema)+'</script>';
}

function staticHome(en,visual,url,title,desc,base){
 const h1Text=en?'POURBLOCK — Architectural Coffee Stations &amp; Reception Desks':'POURBLOCK — Mimari Kahve Köşeleri ve Karşılama Bankoları';
 const imgAlt=en?'Nova Portal — Architectural office coffee station by POURBLOCK':'Nova Portal — POURBLOCK mimari ofis kahve köşesi';
 const prefix=en?'':'tr/';
 const listItems=displayOrder.map((i,pos)=>{
  const fName=prefix+P[i].sku.toLowerCase()+'.html';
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
   mainEntity:{'@type':'ItemList',itemListElement:listItems}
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
  ?'POURBLOCK manufactures 14 architectural furniture models across two commercial collections: 8 modular coffee stations and 6 reception desks, each offered in three widths (S/M/L) and four material finishes (FIN-01 to FIN-04) with 1:1 mm DXF and orthographic SVG documentation.'
  :'POURBLOCK iki kurumsal koleksiyonda 14 mimari mobilya modeli üretir: her biri üç standart genişlikte (S/M/L) ve dört yüzey seçeneğinde (FIN-01–FIN-04) sunulan 8 modüler kahve köşesi ve 6 karşılama bankosu, 1:1 mm DXF ve SVG teknik çizimlerle projelendirilir.';
 const tableRows=displayOrder.map(i=>{
  const p=P[i],u=P[i].sku.toLowerCase()+'.html',catLabel=p.category==='coffee'?(en?'Coffee station':'Kahve köşesi'):(en?'Reception desk':'Karşılama bankosu');
  return `<tr><td><a href="${u}">${modelName(i,en)}</a></td><td>${p.sku}</td><td>${catLabel}</td><td>${p.sizes.join(' / ')} cm</td><td>${p.d} × ${p.h} cm</td><td>${p.defaultFinish}</td></tr>`;
 }).join('');
 const finishList=Object.values(DATA.FINISHES).map(f=>`<dt>${f.code}</dt><dd>${en?f.en:f.tr}</dd>`).join('');
 return '<p class="logo">'+identity+'</p><h1>'+h1Text+'</h1><img src="'+base+visual+'" width="1672" height="941" alt="'+escXml(imgAlt)+'"><h2>'+(en?'Coffee stations and reception desks':'Kahve köşeleri ve karşılama bankoları')+'</h2><p>'+intro+'</p><p><a href="'+switchHref+'">'+switchLabel+'</a> · <a href="'+base+'technical/index.html">'+(en?'Technical Library (DXF / SVG / A4)':'Teknik Arşiv (DXF / SVG / A4)')+'</a></p><ul>'+displayOrder.map(i=>'<li><a href="'+P[i].sku.toLowerCase()+'.html">'+modelName(i,en)+' · '+names[i][en?2:1]+'</a></li>').join('')+'</ul><div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>'+(en?'Model':'Model')+'</th><th>SKU</th><th>'+(en?'Collection':'Koleksiyon')+'</th><th>'+(en?'Widths (S / M / L)':'Genişlik (S / M / L)')+'</th><th>'+(en?'D × H':'D × Y')+'</th><th>'+(en?'Default finish':'Varsayılan yüzey')+'</th></tr></thead><tbody>'+tableRows+'</tbody></table></div><dl>'+finishList+'</dl><script type="application/ld+json">'+JSON.stringify(schema)+'</script>';
}

function make(file,route,title,desc,visual,lang='en',imgW=1536,imgH=864){
 const en=lang==='en';
 const base=en?'':'../';
 const relPath=file;
 const urlPath=relPath==='index.html'?'':(relPath==='tr/index.html'?'tr/':relPath);
 const url=domain+urlPath;
 const enPath=relPath.startsWith('tr/')?relPath.slice(3):relPath;
 const enUrl=domain+(enPath==='index.html'?'':enPath);
 const trUrl=domain+'tr/'+(enPath==='index.html'?'':enPath);
 urlEntries.push({url,enUrl,trUrl,img:domain+visual,imgTitle:title+' — POURBLOCK'});
 const model=P.findIndex(m=>route==='urun/'+m.sku);
 const fallback=model<0?staticHome(en,visual,url,title,desc,base):staticProduct(model,en,visual,url,base);
 const markup=fallback.match(/<script type="application\/ld\+json">.*?<\/script>/)?.[0]||'';
 const altHref=en?trUrl:enUrl;
const assetVer=crypto.createHash('sha1').update(['data','copy','cad','editorial','motion','stories','photos','app'].map(x=>read('js/'+x+'.js')).join('')+['fonts','style','editorial','motion','stage','story','responsive'].map(x=>read('css/'+x+'.css')).join('')).digest('hex').slice(0,8);
 save(relPath,`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="google-site-verification" content="uGcvre4dyxpJmFQjl3gcetkcrfPaijpKz-3wXg6DZCc">
<title>${escXml(title)} | POURBLOCK</title><meta name="description" content="${escXml(desc)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="tr" href="${trUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}"><link rel="sitemap" type="application/xml" title="Sitemap" href="${domain}sitemap.xml"><link rel="llms-txt" href="${domain}llms.txt"><link rel="llms-txt" hreflang="tr" href="${domain}llms-tr.txt"><meta property="og:type" content="${model<0?'website':'article'}"><meta property="og:locale" content="${en?'en_US':'tr_TR'}"><meta property="og:locale:alternate" content="${en?'tr_TR':'en_US'}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain+visual}"><meta property="og:image:width" content="${imgW}"><meta property="og:image:height" content="${imgH}"><meta property="og:image:alt" content="${escXml(title)}"><meta property="og:title" content="${escXml(title)} | POURBLOCK"><meta property="og:description" content="${escXml(desc)}"><meta property="og:site_name" content="POURBLOCK"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escXml(title)} | POURBLOCK"><meta name="twitter:description" content="${escXml(desc)}"><meta name="twitter:image" content="${domain+visual}"><link rel="icon" type="image/svg+xml" href="${base}media/logo.svg">
<link rel="stylesheet" href="${base}css/fonts.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/style.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/editorial.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/motion.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/stage.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/story.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/responsive.css?v=${assetVer}">${markup}</head>
<body data-route="#/${route}" data-lang="${lang}" data-base="${base}"><header id="head">${model<0?'':`<noscript><div class="top"><a class="wordmark" href="index.html">${identity}</a></div></noscript>`}</header><main class="wrap" id="app">${fallback.replace(markup,'')}<noscript>${en?'Enable JavaScript for finish selection and quotes.':'Renk seçimi ve teklif listesi için JavaScript’i açın.'}</noscript></main><footer id="foot"></footer><div id="status" role="status" aria-live="polite"></div>
${['data','copy','cad','editorial','motion','stories','photos','app'].map(x=>'<script src="'+base+'js/'+x+'.js?v='+assetVer+'"></script>').join('\n')}</body></html>`);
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
 for(let i of displayOrder){
  const p=P[i];
  let visual=STUDIO[[i,Object.keys(DATA.FINISHES).indexOf(p.defaultFinish),1].join('-')][0];
  make((en?'':'tr/')+p.sku.toLowerCase()+'.html','urun/'+p.sku,modelName(i,en)+' — '+names[i][en?2:1],names[i][en?4:3],visual,lang,1536,864);
  if(en)for(let s=0;s<3;s++){let name=p.sku+'-'+p.sizes[s]+'cm';save('technical/dxf/'+name+'.dxf',dxf(i,s));for(let v=0;v<3;v++)save('technical/svg/'+name+'-'+viewname(v)+'.svg',projection(i,s,v))}
 }
}

save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+urlEntries.map(u=>`  <url>\n    <loc>${escXml(u.url)}</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="${escXml(u.enUrl)}"/>\n    <xhtml:link rel="alternate" hreflang="tr" href="${escXml(u.trUrl)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(u.enUrl)}"/>\n    <image:image><image:loc>${escXml(u.img)}</image:loc><image:title>${escXml(u.imgTitle)}</image:title></image:image>\n  </url>`).join('\n')+'\n</urlset>\n');

save('robots.txt',[
 'User-agent: Googlebot','Allow: /','',
 'User-agent: Bingbot','Allow: /','',
 'User-agent: Google-Extended','Allow: /','',
 'User-agent: OAI-SearchBot','Allow: /','',
 'User-agent: GPTBot','Allow: /','',
 'User-agent: ChatGPT-User','Allow: /','',
 'User-agent: PerplexityBot','Allow: /','',
 'User-agent: ClaudeBot','Allow: /','',
 'User-agent: Applebot-Extended','Allow: /','',
 'User-agent: *','Allow: /','',
 'Sitemap: '+domain+'sitemap.xml',''
].join('\n'));

function buildLlms(en){
 const lines=[];
 lines.push('# POURBLOCK');
 lines.push('');
 lines.push(en
  ? '> Architectural furniture manufacturer based in Izmir, Turkey producing bespoke commercial coffee stations (8 models) and reception desks (6 models) in three modular widths (S/M/L) and four material finishes (FIN-01 to FIN-04).'
  : '> İzmir merkezli mimari mobilya üreticisi; kurumsal mekânlar, ofisler, klinikler ve lobiler için üç standart genişlikte (S/M/L) ve dört yüzey seçeneğinde (FIN-01–FIN-04) 8 kahve köşesi ve 6 karşılama bankosu üretir.');
 lines.push('');
 lines.push(en?'## Entity Clarification':'## Varlık ve İş Modeli Tanımı');
 lines.push(en
  ? '- POURBLOCK is a B2B commercial architectural millwork and joinery manufacturer — NOT a retail coffee shop or cafe chain.'
  : '- POURBLOCK perakende kafe zinciri değil; kurumsal ofis, klinik, showroom, otel ve tesis projelerine yönelik proje bazlı mimari mobilya üreticisidir.');
 lines.push(en
  ? '- All units are produced to order via project quotation; there is no retail e-commerce checkout or fixed retail pricing.'
  : '- Tüm modeller proje teklifi ile üretilir; sabit perakende e-ticaret fiyatı yayımlanmaz, teklif listesi ve teknik föyler üzerinden projelendirilir.');
 lines.push('');
 lines.push(en?'## Surface Finishes (FIN-01 – FIN-04)':'## Yüzey Kütüphanesi (FIN-01 – FIN-04)');
 for(const f of Object.values(DATA.FINISHES)){
  lines.push(`- **${f.code}**: ${en?f.en:f.tr}`);
 }
 lines.push('');
 lines.push(en?'## Collection & Canonical Product URLs':'## Koleksiyon ve Kanonik Ürün Adresleri');
 lines.push(en
  ? `- Global English Catalogue (Default): ${domain}`
  : `- Türkçe Katalog (/tr/): ${domain}tr/`);
 lines.push(en
  ? `- Turkish Catalogue (/tr/): ${domain}tr/`
  : `- İngilizce Katalog (Global): ${domain}`);
 lines.push(en
  ? `- Technical Library (336 A4 Sheets, 42 DXF 1:1 mm, 126 SVG): ${domain}technical/index.html`
  : `- Teknik Arşiv (336 A4 Föy, 42 DXF 1:1 mm, 126 SVG): ${domain}technical/index.html`);
 lines.push('');
 for(const c of ['coffee','reception']){
  lines.push(en?(c==='coffee'?'### Coffee Stations (8 Models)':'### Reception Desks (6 Models)'):(c==='coffee'?'### Kahve Köşeleri (8 Model)':'### Karşılama Bankoları (6 Model)'));
  for(const i of displayOrder){
   const p=P[i];
   if(p.category!==c)continue;
   const u=domain+(en?'':'tr/')+p.sku.toLowerCase()+'.html';
   const sizes=p.sizes.map(w=>`${w} cm (${w*10} mm)`).join(' / ');
   lines.push(`- **${modelName(i,en)}** (\`${p.sku}\`) — ${names[i][en?2:1]} | ${en?'Widths':'Genişlikler'}: ${sizes} | ${en?'Depth × Height':'Derinlik × Yükseklik'}: ${p.d} × ${p.h} cm | ${en?'Default':'Varsayılan'}: ${p.defaultFinish} | ${u}`);
   lines.push(`  - ${names[i][en?4:3]}`);
   lines.push(`  - ${en?'Construction':'Yapı'}: ${names[i][en?6:5]} | ${en?'Fittings':'Donanım'}: ${names[i][en?8:7]}`);
  }
  lines.push('');
 }
 lines.push(en?'## Project Suites':'## Proje Paketleri');
 for(const b of DATA.BUNDLES){
  const items=b.items.map(x=>`${x.qty} × ${x.sku}`).join(' + ');
  const suiteCode=en?b.code.split(' ')[0]:b.code;
  lines.push(`- **${suiteCode}** (${b.finish}): ${en?b.enTitle:b.trTitle} — ${items}`);
 }
 lines.push('');
 lines.push(en?'## Specification Matrix (14 Models)':'## Ölçü ve Model Matrisi (14 Model)');
 lines.push(en?'| Model | SKU | Collection | Widths (S/M/L) | D × H (cm) | Default | Canonical URL |':'| Model | SKU | Koleksiyon | Genişlik (S/M/L) | D × Y (cm) | Varsayılan | Kanonik Adres |');
 lines.push('| --- | --- | --- | --- | --- | --- | --- |');
 for(const i of displayOrder){
  const p=P[i],u=domain+(en?'':'tr/')+p.sku.toLowerCase()+'.html',cName=p.category==='coffee'?(en?'Coffee station':'Kahve köşesi'):(en?'Reception desk':'Karşılama bankosu');
  lines.push(`| ${modelName(i,en)} | ${p.sku} | ${cName} | ${p.sizes.join(' / ')} cm | ${p.d} × ${p.h} | ${p.defaultFinish} | ${u} |`);
 }
 lines.push('');
 lines.push(en?'## Technical Drawings & Manufacturing Scope':'## Teknik Çizimler ve İmalat Kapsamı');
 lines.push(en
  ? '- Preliminary 1:1 mm DXF drawings (42 files) and Front/Side/Plan orthographic SVGs (126 views) are available for space planning. Final internal partitions, appliance clearances and site connections require workshop verification prior to fabrication.'
  : '- Yerleşim planlaması için 42 adet 1:1 mm DXF ve 126 adet Ön/Yan/Üst SVG görünüşü sunulur. İç bölmeler, cihaz boşlukları ve tesisat bağlantıları imalat öncesinde atölye çiziminde kesinleştirilir.');
 lines.push('');
 lines.push(en?'## Frequently Asked Questions (FAQ)':'## Sıkça Sorulan Sorular (SSS)');
 lines.push(en
  ? '- **What width options are available?** Every model is configured in three modular widths (S / M / L, ranging from 106 cm to 380 cm depending on the model) while depth and height remain fixed per model.'
  : '- **Hangi ölçü seçenekleri sunuluyor?** Her model kendi içinde üç standart genişlikte (S / M / L, modele göre 106 cm ile 380 cm aralığında) üretilir; derinlik ve toplam yükseklik model bazında sabittir.');
 lines.push(en
  ? '- **Can units be customised with corporate branding?** Yes. Company name, logo or branch signage options (company name only, logo only, or company name and logo) can be specified in the quote list and confirmed against finish samples and workshop drawings.'
  : '- **Kuruma özel firma adı ve logo uygulanabiliyor mu?** Evet. Yalnızca firma adı, yalnızca logo veya firma adı ve logo seçenekleri teklif listesine eklenebilir; harf boyutu ve yerleşim imalat öncesi çizim ve numune ile onaylanır.');
 lines.push(en
  ? '- **Are CAD files ready for CNC cutting?** No. The 42 DXF and 126 SVG files represent preliminary overall external dimensions for architectural space planning; internal partitions and appliance clearances require workshop drawing approval.'
  : '- **DXF çizimleri doğrudan CNC kesim için kullanılabilir mi?** Hayır. 42 DXF ve 126 SVG dosyası mimari yerleşim planlaması için dış ölçüleri gösterir; iç bölmeler, cihaz payları ve bağlantılar atölye çiziminde kesinleştirilir.');
 lines.push('');
 return lines.join('\n');
}

save('llms.txt',buildLlms(true));
save('llms-tr.txt',buildLlms(false));
save(indexNowKey+'.txt',indexNowKey+'\n');
