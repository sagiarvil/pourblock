// POURBLOCK 4/source/concepts-kiosk-page.cjs
// Generates POURBLOCK-standard bilingual HTML pages for:
//   1. Cafe Concepts (9 cities) -> cafe-concepts.html (EN) & tr/kafe-konseptleri.html (TR)
//   2. Self-Service Coffee Kiosk 180 (PB-KS-03) -> self-service-coffee-kiosk-180.html (EN) & tr/self-servis-kahve-kiosku-180.html (TR)

const { CONCEPTS, KIOSK_180, TINT_AREAS, CAFE_SERVICES, CAFE_GENERAL_FAQS } = require('./concepts-kiosk-data.cjs');

function renderShell({ lang, relPath, enRel, trRel, route, title, desc, ogImg, ogW, ogH, domain, base, assetVer, icon, HUBS, orgNode, websiteNode, escXml, schemaExtra, mainHtml, configScript }) {
  const en = lang === 'en';
  const url = domain + relPath;
  const enUrl = domain + enRel;
  const trUrl = domain + trRel;
  const founderLinkedin = 'https://www.linkedin.com/in/barisbagirlar';
  const hubFootLinks = HUBS.map(h => `<a href="${en ? h.enSlug : h.trSlug.slice(3)}">${escXml(en ? h.enNav : h.trNav)}</a>`).join('');
  const staticFootDocs = (en
    ? [['sitemap.xml', 'Sitemap'], ['sitemap-en.xml', 'Sitemap (EN)'], ['sitemap-tr.xml', 'Sitemap (TR)'], ['llms.txt', 'LLMs.txt'], ['llms-en.txt', 'LLMs (EN)'], ['llms-tr.txt', 'LLMs (TR)']]
    : [['sitemap.xml', 'Site Haritası'], ['sitemap-tr.xml', 'Site Haritası (TR)'], ['sitemap-en.xml', 'Site Haritası (EN)'], ['llms.txt', 'LLMs.txt'], ['llms-tr.txt', 'LLM Külliyatı (TR)'], ['llms-en.txt', 'LLM Külliyatı (EN)']]
  ).map(([f, l]) => `<a href="${base}${f}">${l}</a>`).join('');

  const staticWaIcon = '<svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none"><path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/><path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/><path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/></svg>';
  const staticWaHref = 'https://wa.me/905393333303?text=' + encodeURIComponent(en
    ? 'Hello POURBLOCK Project Desk, I would like to enquire about your architectural cafe concepts and coffee kiosk.'
    : 'Merhaba POURBLOCK Proje Ekibi, kafe konseptleri ve self servis kahve kiosku hakkında bilgi ve proje teklifi almak istiyorum.');
  const staticContact = `<div class="footContact"><a class="footWa" href="${staticWaHref}" target="_blank" rel="noopener noreferrer">${staticWaIcon}<span>${en ? 'Corporate WhatsApp · Project Desk' : 'Kurumsal WhatsApp · Proje Masası'}</span></a><a href="mailto:info@pourblock.com">info@pourblock.com</a><a href="${founderLinkedin}" rel="me noopener noreferrer" target="_blank">${en ? 'Founder: Barış Bağırlar · LinkedIn' : 'Kurucu: Barış Bağırlar · LinkedIn'}</a><a href="${en ? 'technical-faq-and-export-guide.html' : 'teknik-sss-ve-ihracat-rehberi.html'}">${en ? 'FAQ &amp; Export Guide' : 'SSS &amp; İhracat Rehberi'}</a><a href="${en ? 'contact.html' : 'iletisim.html'}">${en ? 'Contact' : 'İletişim'}</a></div>`;
  const staticFoot = `<div class="wrap"><div class="endlinks">${hubFootLinks}</div>${staticContact}<div class="footIndex">${staticFootDocs}</div><div class="row spread"><span>${en ? 'Izmir · Turkey' : 'İzmir · Türkiye'}</span><span>© 2026 POURBLOCK</span></div></div>`;
  const staticWaDock = `<a id="corpWa" class="corpWaDock" href="${staticWaHref}" target="_blank" rel="noopener noreferrer" aria-label="${en ? 'POURBLOCK · Let’s discuss your project · WhatsApp Project Desk' : 'POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası'}"><span class="corpWaEmblem">${staticWaIcon}</span><span class="corpWaCopy"><span class="corpWaBrand notranslate" translate="no">POURBLOCK</span><span class="corpWaLead">${en ? 'Let’s discuss your project.' : 'Projenizi konuşalım.'}</span><span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>${en ? 'WhatsApp · Project desk' : 'WhatsApp · Proje masası'}</span></span></span><span class="corpWaArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg></span></a>`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(en),
      websiteNode,
      ...schemaExtra
    ]
  };

  const lazyConcierge = `<script>(function(){var loaded=0;function load(){if(loaded)return;loaded=1;['concierge-kb','concierge'].forEach(function(n){var s=document.createElement('script');s.src='${base}js/'+n+'.js?v=${assetVer}';s.async=false;document.body.appendChild(s);});}var w=document.getElementById('corpWa');if(w){w.addEventListener('pointerenter',load,{once:true,passive:true});w.addEventListener('focus',load,{once:true});}var c=navigator.connection;if(!c||(!c.saveData&&!/^(slow-)?2g|3g$/.test(c.effectiveType||''))){var arm=function(){setTimeout(load,4500)};if(document.readyState==='complete')arm();else addEventListener('load',arm,{once:true});}['pointerdown','keydown'].forEach(function(e){addEventListener(e,load,{once:true,passive:true});});})();</script>`;

  return `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="google-site-verification" content="uGcvre4dyxpJmFQjl3gcetkcrfPaijpKz-3wXg6DZCc"><meta name="author" content="Barış Bağırlar">
<title>${escXml(title)} | POURBLOCK</title><meta name="description" content="${escXml(desc)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="tr" href="${trUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}"><link rel="sitemap" type="application/xml" title="Sitemap" href="${domain}${en ? 'sitemap-en.xml' : 'sitemap-tr.xml'}"><link rel="llms-txt" href="${domain}llms.txt"><link rel="llms-txt" hreflang="en" href="${domain}llms-en.txt"><link rel="llms-txt" hreflang="tr" href="${domain}llms-tr.txt"><link rel="me" href="${founderLinkedin}"><link rel="author" href="${founderLinkedin}"><meta property="og:type" content="website"><meta property="og:locale" content="${en ? 'en_US' : 'tr_TR'}"><meta property="og:locale:alternate" content="${en ? 'tr_TR' : 'en_US'}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain + ogImg}"><meta property="og:image:width" content="${ogW}"><meta property="og:image:height" content="${ogH}"><meta property="og:image:alt" content="${escXml(title)}"><meta property="og:title" content="${escXml(title)} | POURBLOCK"><meta property="og:description" content="${escXml(desc)}"><meta property="og:site_name" content="POURBLOCK"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escXml(title)} | POURBLOCK"><meta name="twitter:description" content="${escXml(desc)}"><meta name="twitter:image" content="${domain + ogImg}"><link rel="icon" type="image/svg+xml" href="${base}media/favicon.svg"><link rel="icon" type="image/png" href="${base}media/logo.png"><link rel="preconnect" href="https://static.cloudflareinsights.com" crossorigin><link rel="preload" as="font" type="font/woff2" href="${base}fonts/inter-latin.woff2" crossorigin>
<link rel="stylesheet" href="${base}css/bundle.min.css?v=${assetVer}"><link rel="stylesheet" href="${base}css/concepts.css?v=${assetVer}"><script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body data-route="#/${route}" data-lang="${lang}" data-base="${base}" data-av="${assetVer}" data-static-page="1" data-alt-href="${en ? 'tr/' + trRel.slice(3) : '../' + enRel}"><header id="head"><div class="top"><a class="wordmark" translate="no" href="index.html">${icon}<span>POURBLOCK</span></a><div class="tools"><a class="language" href="${en ? 'tr/' + trRel.slice(3) : '../' + enRel}">${en ? 'TR' : 'EN'}</a></div></div></header><main class="wrap pbPage">${mainHtml}</main><footer id="foot">${staticFoot}</footer>${staticWaDock}<div id="status" role="status" aria-live="polite"></div>
<dialog class="pbModal" id="pbLightbox" aria-labelledby="pbLightboxTitle"><div class="spread"><strong id="pbLightboxTitle"></strong><button class="pbIconBtn" type="button" id="pbLightboxClose" aria-label="${en ? 'Close' : 'Kapat'}">✕</button></div><div class="pbModalBody" id="pbLightboxStage"></div><small id="pbLightboxCap" class="fine"></small></dialog>
<dialog class="pbModal" id="pbDrawModal" aria-labelledby="pbDrawTitle"><div class="spread"><strong id="pbDrawTitle"></strong><div class="row"><button class="pbChoiceBtn" type="button" id="pbDrawZoom" aria-pressed="false">${en ? 'Zoom' : 'Yakınlaştır'}</button><button class="pbIconBtn" type="button" id="pbDrawClose" aria-label="${en ? 'Close' : 'Kapat'}">✕</button></div></div><div class="pbModalBody" id="pbDrawArea"></div></dialog>
<script>window.PB_CK_CONFIG=${JSON.stringify(configScript)};</script>
${['data', 'sectors-data', 'copy', 'cad', 'editorial', 'motion', 'stories', 'photos', 'app', 'concepts'].map(x => `<script defer src="${base}js/${x}.js?v=${assetVer}"></script>`).join('\n')}\n${lazyConcierge}</body></html>`;
}

function buildConceptsPages({ lang, domain, base, assetVer, icon, HUBS, orgNode, websiteNode, escXml }) {
  const en = lang === 'en';
  const relPath = en ? 'cafe-concepts.html' : 'tr/kafe-konseptleri.html';
  const enRel = 'cafe-concepts.html';
  const trRel = 'tr/kafe-konseptleri.html';
  const url = domain + relPath;
  const homeUrl = domain + (en ? '' : 'tr/');
  const title = en ? '9 Turnkey Cafe Concepts & Interior Architecture' : '9 Anahtar Teslim Kafe Konsepti ve İç Mimari';
  const desc = en
    ? '9 architectural cafe concepts (Rio, Milan, Cairo, Addis Ababa, New York, Kyoto, Copenhagen, Paris, Urla) with colour previews, 2 layouts and design guide.'
    : '9 şehirden anahtar teslim kafe konsepti (Rio, Milano, Kahire, Addis Ababa, New York, Kyoto, Kopenhag, Paris, Urla): renkler, 2 plan ve rehber.';

  const navSwitch = `<nav class="pbSwitchBar" aria-label="${en ? 'Related architectural programs' : 'İlgili mimari programlar'}"><a href="${en ? enRel : 'kafe-konseptleri.html'}" aria-current="page">${en ? '9 Cafe Concepts' : '9 Kafe Konsepti'}</a><a href="${en ? 'self-service-coffee-kiosk-180.html' : 'self-servis-kahve-kiosku-180.html'}">${en ? 'Self-Service Coffee Kiosk 180' : 'Self Servis Kahve Kiosku 180'}</a><a href="${en ? 'coffee-bar-and-service-counters.html' : 'cafeler-icin-kahve-servis-bankosu.html'}">${en ? 'Coffee Bar Counters' : 'Kahve Servis Bankoları'}</a><a href="${en ? 'condiment-and-waste-stations.html' : 'cafeler-icin-self-servis-servanti.html'}">${en ? 'Condiment & Waste' : 'Self Servis Servantı'}</a></nav>`;

  const first = CONCEPTS[0];
  const heroHtml = `<div class="pbHeadBand"><div><span class="eyebrow">POURBLOCK · ${en ? 'TURNKEY CAFE ARCHITECTURE' : 'ANAHTAR TESLİM KAFE MİMARİSİ'}</span><h1>${en ? '9 Turnkey Cafe Concepts' : '9 Anahtar Teslim Kafe Konsepti'}</h1><p>${escXml(desc)}</p></div><div class="row"><a href="${en ? 'index.html' : 'index.html'}">← ${en ? 'Catalogue' : 'Katalog'}</a> · <a href="${en ? trRel : '../' + enRel}">${en ? 'Türkçe (TR)' : 'English (EN)'}</a></div></div>${navSwitch}
  <section class="pbStudioGrid" id="pbConceptStage" aria-label="${en ? 'Interactive concept explorer' : 'Etkileşimli konsept inceleme'}">
    <div>
      <div class="pbStage" id="pbMainStage"><img src="${base}media/concepts/${first.key}-0.webp" width="1672" height="941" loading="eager" fetchpriority="high" alt="${escXml(en ? first.altsEn[0] : first.altsTr[0])}"><canvas hidden aria-hidden="true"></canvas><button type="button" class="pbStageExpand" id="pbStageExpand" aria-label="${en ? 'Expand view' : 'Görseli büyüt'}">⤢</button></div>
      <div class="pbShotBar">
        <div class="pbThumbs">${[0, 1, 2].map(v => `<button type="button" class="pbThumbBtn" data-view-btn="${v}" aria-pressed="${v === 0}"><img src="${base}media/concepts/${first.key}-${v}.webp" width="424" height="239" alt="${escXml(en ? first.altsEn[v] : first.altsTr[v])}"><canvas hidden></canvas><span>${en ? ['Overview', 'Counter', 'Seating'][v] : ['Genel', 'Cephe', 'Oturum'][v]}</span></button>`).join('')}</div>
        <div class="pbShiftGroup"><span class="mono" id="pbViewCounter">01 / 03</span><button type="button" class="pbIconBtn" data-shift="-1" aria-label="${en ? 'Previous angle' : 'Önceki açı'}">←</button><button type="button" class="pbIconBtn" data-shift="1" aria-label="${en ? 'Next angle' : 'Sonraki açı'}">→</button></div>
      </div>
      <p class="pbMetaLine" id="pbAngle"></p>
    </div>
    <div class="pbSidePanel">
      <div class="pbSideTop"><span class="code" id="pbCounter">KONSEPT 01 / 09</span><div class="pbShiftGroup"><button type="button" class="pbIconBtn" data-move-concept="-1" aria-label="${en ? 'Previous concept' : 'Önceki konsept'}">←</button><button type="button" class="pbIconBtn" data-move-concept="1" aria-label="${en ? 'Next concept' : 'Sonraki konsept'}">→</button></div></div>
      <span class="eyebrow" id="pbGeo">${escXml(en ? first.countryEn : first.countryTr)}</span>
      <h2 id="pbCity">${escXml(en ? first.cityEn : first.cityTr)}</h2>
      <p id="pbTagline">${escXml(en ? first.taglineEn : first.taglineTr)}</p>
      <div><div class="row spread"><strong class="code">${en ? 'Colour Palette' : 'Renk Seçeneği'}</strong><span class="fine" id="pbToneName"></span></div><div class="pbSwatches" id="pbHeroSwatches"></div><p class="fine" id="pbHint"></p></div>
      <div><strong class="code">${en ? 'Signature Materials' : 'Ana Malzemeler'}</strong><div class="pbMatTags" id="pbMats" style="margin-top:8px"></div></div>
      <div class="pbCtaRow"><a class="primary" href="#pbBriefSection">${en ? 'Request Project Brief' : 'Proje Görüşmesi İste'} →</a><a class="light" href="#pbPlansSection">${en ? 'Floor Plans' : 'Yerleşim Planları'} ↓</a></div>
    </div>
  </section>`;

  const projectArticles = CONCEPTS.map((c, idx) => {
    const svgs = en ? c.planSvgsEn : c.planSvgsTr;
    const elevSvg = en ? c.elevSvgEn : c.elevSvgTr;
    const faqs = en ? c.articleFaqsEn : c.articleFaqsTr;
    const intros = en ? c.articleIntroEn : c.articleIntroTr;
    const dims = en ? c.dimLabelsEn : c.dimLabelsTr;
    return `<article id="${escXml(en ? c.slugEn : c.slugTr)}" data-project="${c.key}" ${idx ? 'hidden' : ''}>
      <div class="pbSectionHead"><div><span class="eyebrow">${escXml((en ? c.cityEn : c.cityTr) + ' · ' + (en ? c.styleEn : c.styleTr))}</span><h2>${en ? 'Two architectural layout studies' : 'İki yerleşim önerisi'}</h2></div></div>
      <div class="pbGrid2">
        <figure class="pbCardSheet"><h4>A · ${escXml(en ? c.planATitleEn : c.planATitleTr)}</h4>${svgs[0]}<p>${escXml(en ? c.planADescEn : c.planADescTr)}</p><div class="pbSheetFoot"><button type="button" class="light" data-drawing>${en ? 'Enlarge drawing' : 'Çizimi büyüt'}</button><button type="button" class="pbChoiceBtn" data-plan="0" aria-pressed="false">${en ? 'Select this layout' : 'Bu planı seç'}</button></div></figure>
        <figure class="pbCardSheet"><h4>B · ${escXml(en ? c.planBTitleEn : c.planBTitleTr)}</h4>${svgs[1]}<p>${escXml(en ? c.planBDescEn : c.planBDescTr)}</p><div class="pbSheetFoot"><button type="button" class="light" data-drawing>${en ? 'Enlarge drawing' : 'Çizimi büyüt'}</button><button type="button" class="pbChoiceBtn" data-plan="1" aria-pressed="false">${en ? 'Select this layout' : 'Bu planı seç'}</button></div></figure>
      </div>
      <div class="pbElevBox">${elevSvg}<div><h3>${escXml(en ? c.elevTitleEn : c.elevTitleTr)}</h3><p>${escXml(en ? c.elevDescEn : c.elevDescTr)}</p><div class="pbDimChips">${dims.map(d => `<span>${escXml(d)}</span>`).join('')}</div><div style="margin-top:14px"><button type="button" class="light" data-drawing>${en ? 'Enlarge elevation' : 'Cephe çizimini büyüt'}</button></div></div></div>
      <div class="pbReading"><aside class="pbReadingAside"><span class="eyebrow">${en ? 'Interior architecture & execution' : 'İç mimari ve uygulama'}</span><h3>${escXml(en ? c.asideTitleEn : c.asideTitleTr)}</h3><p>${escXml(en ? c.asideSubEn : c.asideSubTr)}</p><a class="dark" href="#pbBriefSection">${en ? 'Discuss this concept' : 'Projemi görüşmek istiyorum'}</a></aside>
      <div class="pbArticle"><h3>${escXml(en ? c.articleTitleEn : c.articleTitleTr)}</h3>${intros.map(p => `<p>${escXml(p)}</p>`).join('')}<div class="pbAccList">${faqs.map(f => `<details><summary>${escXml(f.q)}</summary>${f.a.map(p => `<p>${escXml(p)}</p>`).join('')}</details>`).join('')}</div><button type="button" class="light" data-readall>${en ? 'Expand all' : 'Tüm başlıkları aç'}</button></div></div>
    </article>`;
  }).join('');

  const filterChips = en
    ? [['all', 'All (9)'], ['0', 'Coffee & Pastry'], ['2', 'Brew & Courtyard'], ['4', 'Fast Takeaway'], ['5', 'Tasting & Lounge'], ['7', 'Bakery & Patisserie']]
    : [['all', 'Tümü (9)'], ['0', 'Kahve & Hafif Mutfak'], ['2', 'Avlu & Demleme'], ['4', 'Hızlı Servis'], ['5', 'Tadım & Salon'], ['7', 'Fırın & Pastane']];

  const tilesHtml = `<section class="pbSection" id="pbAllConcepts"><div class="pbSectionHead"><div><span class="eyebrow">POURBLOCK · ${en ? 'CONCEPT COLLECTION' : 'KONSEPT KOLEKSİYONU'}</span><h2>${en ? 'Nine ideas for your own cafe' : 'Kendi kafeniz için dokuz fikir'}</h2></div><span class="mono" id="pbFilterCount">9 ${en ? 'concepts' : 'konsept'}</span></div>
  <div class="pbSwitchBar" style="margin-bottom:24px">${filterChips.map(([id, lbl], k) => `<button type="button" class="pbChoiceBtn" data-filter="${id}" aria-pressed="${k === 0}">${lbl}</button>`).join('')}</div>
  <div class="pbConceptTiles">${CONCEPTS.map(c => `<article class="pbConceptTile" data-tile="${c.key}" data-group="${c.groupFilter}"><div class="pbTilePreview"><img src="${base}media/concepts/${c.key}-thumb.webp" width="424" height="239" loading="lazy" alt="${escXml(en ? c.altsEn[0] : c.altsTr[0])}"><canvas hidden></canvas></div><span class="code">${escXml(en ? c.countryEn : c.countryTr)} · ${escXml(en ? c.styleEn : c.styleTr)}</span><h3>${escXml(en ? c.cityEn : c.cityTr)}</h3><p>${escXml(en ? c.taglineEn : c.taglineTr)}</p><div class="pbTileFoot"><button type="button" class="dark" data-choose="${c.key}">${en ? 'Explore concept' : 'Konsepti incele'} →</button></div></article>`).join('')}</div></section>`;

  const servicesHtml = `<section class="pbDarkBand" id="pbServices"><div class="wrap"><div class="pbSectionHead"><div><span class="eyebrow">${en ? 'ARCHITECTURE & FIT-OUT' : 'MİMARLIK VE UYGULAMA'}</span><h2>${en ? 'Turnkey cafe project workflow' : 'Anahtar teslim kafe projesi'}</h2></div><p style="max-width:58ch">${en ? 'Bring your floor plan if leased—or your target menu and seating profile if still scouting. In our first meeting we map custom millwork, MEP utilities, and equipment schedules.' : 'Bir dükkân seçtiyseniz mevcut planı, henüz arıyorsanız menünüzü ve hedeflediğiniz müşteri profilini getirin. İlk görüşmede neyi üreteceğimizi ve bütçeyi netleştirelim.'}</p></div><div class="pbGrid3">${(en ? CAFE_SERVICES.en : CAFE_SERVICES.tr).map(([t, d]) => `<section class="pbServiceCard"><h3>${escXml(t)}</h3><p>${escXml(d)}</p></section>`).join('')}</div></div></section>`;

  const briefHtml = `<section class="pbSection pbBriefGrid" id="pbBriefSection"><div><span class="eyebrow">${en ? 'PROJECT CONSULTATION' : 'PROJE GÖRÜŞMESİ'}</span><h2 style="font-size:clamp(28px,3vw,46px);margin:10px 0 12px">${en ? 'Plan your cafe together.' : 'Kafenizi birlikte planlayalım.'}</h2><p>${en ? 'Share your preferred city concept, approximate floor area, and site stage.' : 'Konseptinizi ve ihtiyaçlarınızı paylaşın. Mekân fotoğrafını veya planı WhatsApp görüşmesine ekleyebilirsiniz.'}</p><div class="pbBriefPreview" id="pbBriefPreview"><img src="${base}media/concepts/${first.key}-0.webp" width="1672" height="941" loading="lazy" alt="${escXml(en ? first.altsEn[0] : first.altsTr[0])}"><canvas hidden></canvas></div><p class="fine" id="pbChoiceSummary"></p></div>
  <form class="pbFormCard" id="pbBriefForm"><h3>${en ? 'Project Brief' : 'Proje talebiniz'}</h3><div class="pbFormRow2"><label>${en ? 'Name or company' : 'Adınız veya firma'}<input required maxlength="90" name="person" placeholder="${en ? 'Full name / Practice' : 'Ad soyad / Firma'}"></label><label>${en ? 'City & district' : 'İl ve ilçe'}<input maxlength="85" name="town" placeholder="${en ? 'Izmir / Istanbul / Export' : 'İzmir, Urla'}"></label></div>
  <label>${en ? 'Concept' : 'Konsept'}<select name="preset" id="pbPreset">${CONCEPTS.map(c => `<option value="${c.key}">${escXml((en ? c.cityEn : c.cityTr) + ' · ' + (en ? c.countryEn : c.countryTr))}</option>`).join('')}<option value="custom">${en ? 'Develop a custom concept' : 'Kendi fikrimi geliştirmek istiyorum'}</option></select></label>
  <div class="pbFormRow2"><label>${en ? 'Finish palette' : 'Yüzey rengi'}<select name="color" id="pbFormColor"></select></label><label>${en ? 'Floor layout' : 'Yerleşim'}<select name="layout" id="pbFormLayout"></select></label></div>
  <div class="pbFormRow2"><label>${en ? 'Approximate area' : 'Yaklaşık alan'}<select name="size"><option>${en ? 'Not measured yet' : 'Henüz ölçülmedi'}</option><option>${en ? 'Under 35 m²' : '35 m² altı'}</option><option>35–70 m²</option><option>71–140 m²</option><option>141–250 m²</option><option>${en ? 'Over 250 m²' : '250 m² üzeri'}</option></select></label><label>${en ? 'Site stage' : 'Mekân durumu'}<select name="phase"><option>${en ? 'Scouting a unit' : 'Dükkân arıyorum'}</option><option>${en ? 'Pre-lease review' : 'Kiralamadan önce görüş istiyorum'}</option><option>${en ? 'Space is ready' : 'Mekânım hazır'}</option><option>${en ? 'Renovating existing cafe' : 'Kafemi yeniliyorum'}</option></select></label></div>
  <label>${en ? 'Requested scope' : 'Talep edilen hizmet'}<select name="scope"><option>${en ? 'Turnkey design & execution' : 'Anahtar teslim tasarım ve uygulama'}</option><option>${en ? 'Interior design & CAD package' : 'İç mimari ve teknik çizimler'}</option><option>${en ? 'Custom bar, condiment & millwork' : 'Banko, servant ve özel mobilya'}</option><option>${en ? 'Existing space refurbishment' : 'Mevcut mekânı yenileme'}</option></select></label>
  <label>${en ? 'Additional notes' : 'Eklemek istedikleriniz'}<textarea name="notes" maxlength="700" placeholder="${en ? 'Sample menu, target opening date or equipment notes' : 'Menünüz, hedef açılış tarihiniz veya servis biçiminiz'}"></textarea></label>
  <div class="pbFormActions"><button type="submit" class="primary">${en ? 'Continue on WhatsApp' : 'WhatsApp’ta devam et'} →</button><button type="button" class="light" id="pbCopyBrief">${en ? 'Copy brief' : 'Metni kopyala'}</button><a class="light" id="pbMailBrief" href="mailto:info@pourblock.com">${en ? 'Email' : 'E-posta'}</a></div><div class="pbFormStatus" id="pbFormStatus" role="status" hidden></div></form></section>`;

  const genFaqs = en ? CAFE_GENERAL_FAQS.en : CAFE_GENERAL_FAQS.tr;
  const faqHtml = `<section class="pbSection"><div class="pbSectionHead"><div><span class="eyebrow">FAQ · E-E-A-T</span><h2>${en ? 'Frequently Asked Questions' : 'Sık sorulanlar'}</h2></div></div><div class="pbAccList">${genFaqs.map(([q, a]) => `<details><summary>${escXml(q)}</summary><p>${escXml(a)}</p></details>`).join('')}</div><p class="fine" style="margin-top:18px">${en ? 'Engineering & specification review:' : 'Mühendislik ve şartname incelemesi:'} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (${en ? 'Founder · LinkedIn ↗' : 'Kurucu · LinkedIn ↗'})</a></p></section>`;

  const mainHtml = `${heroHtml}<section class="pbSection" id="pbPlansSection">${projectArticles}</section>${tilesHtml}${servicesHtml}${briefHtml}${faqHtml}`;

  const schemaExtra = [
    {
      '@type': 'CollectionPage',
      '@id': url + '#collection',
      url,
      name: title + ' | POURBLOCK',
      description: desc,
      inLanguage: en ? 'en' : 'tr',
      isPartOf: { '@id': domain + '#website' },
      author: { '@id': domain + '#founder' },
      reviewedBy: { '@id': domain + '#founder' },
      lastReviewed: '2026-12-26',
      publisher: { '@id': domain + '#organization' },
      primaryImageOfPage: domain + 'media/concepts/rio-0.webp',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: CONCEPTS.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${en ? c.cityEn : c.cityTr} — ${en ? c.styleEn : c.styleTr}`,
          url: `${url}#${en ? c.slugEn : c.slugTr}`,
          image: `${domain}media/concepts/${c.key}-0.webp`
        }))
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'POURBLOCK', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: en ? 'Cafe Concepts' : 'Kafe Konseptleri', item: url }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: genFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    }
  ];

  const configScript = {
    mode: 'concepts',
    lang,
    areas: TINT_AREAS,
    concepts: CONCEPTS.map(c => ({
      index: c.index,
      key: c.key,
      country: en ? c.countryEn : c.countryTr,
      city: en ? c.cityEn : c.cityTr,
      slug: en ? c.slugEn : c.slugTr,
      tagline: en ? c.taglineEn : c.taglineTr,
      style: en ? c.styleEn : c.styleTr,
      planATitle: en ? c.planATitleEn : c.planATitleTr,
      planBTitle: en ? c.planBTitleEn : c.planBTitleTr,
      colors: c.colors.map(cl => ({ name: en ? cl.nameEn : cl.nameTr, hex: cl.hex })),
      mats: en ? c.matsEn : c.matsTr,
      alts: en ? c.altsEn : c.altsTr
    }))
  };

  return {
    relPath,
    url,
    enUrl: domain + enRel,
    trUrl: domain + trRel,
    images: [
      ...CONCEPTS.map(c => ({ loc: `${domain}media/concepts/${c.key}-0.webp`, title: `${en ? c.cityEn : c.cityTr} — POURBLOCK` })),
      { loc: `${domain}media/concepts/${first.key}-1.webp`, title: `${en ? first.cityEn : first.cityTr} (${en ? 'Counter' : 'Cephe'}) — POURBLOCK` },
      { loc: `${domain}media/concepts/${first.key}-2.webp`, title: `${en ? first.cityEn : first.cityTr} (${en ? 'Seating' : 'Oturum'}) — POURBLOCK` },
      ...CONCEPTS.map(c => ({ loc: `${domain}media/concepts/${c.key}-thumb.webp`, title: `${en ? c.cityEn : c.cityTr} — POURBLOCK` }))
    ],
    html: renderShell({ lang, relPath, enRel, trRel, route: en ? 'cafe-concepts' : 'kafe-konseptleri', title, desc, ogImg: 'media/concepts/rio-0.webp', ogW: 1672, ogH: 941, domain, base, assetVer, icon, HUBS, orgNode, websiteNode, escXml, schemaExtra, mainHtml, configScript })
  };
}

function buildKioskPages({ lang, domain, base, assetVer, icon, HUBS, orgNode, websiteNode, escXml }) {
  const en = lang === 'en';
  const k = KIOSK_180;
  const relPath = en ? 'self-service-coffee-kiosk-180.html' : 'tr/self-servis-kahve-kiosku-180.html';
  const enRel = 'self-service-coffee-kiosk-180.html';
  const trRel = 'tr/self-servis-kahve-kiosku-180.html';
  const url = domain + relPath;
  const homeUrl = domain + (en ? '' : 'tr/');
  const title = en ? 'Self-Service Coffee Kiosk 180 (PB-KS-03)' : 'Self Servis Kahve Kiosku 180 (PB-KS-03)';
  const desc = en
    ? '180 × 65 × 225 cm self-service coffee kiosk with fluted walnut sides, brass plinth, digital menu fascia, 3 cup dispensers and contactless POS.'
    : '180 × 65 × 225 cm ceviz çıtalı, pirinç bazalı, dijital menülü, 3 bardak dispenserli ve temassız POS yuvalı self servis kahve kiosku.';

  const navSwitch = `<nav class="pbSwitchBar" aria-label="${en ? 'Related architectural programs' : 'İlgili mimari programlar'}"><a href="${en ? 'cafe-concepts.html' : 'kafe-konseptleri.html'}">${en ? '9 Cafe Concepts' : '9 Kafe Konsepti'}</a><a href="${en ? enRel : 'self-servis-kahve-kiosku-180.html'}" aria-current="page">${en ? 'Self-Service Coffee Kiosk 180' : 'Self Servis Kahve Kiosku 180'}</a><a href="${en ? 'coffee-point-self-service-coffee-kiosk.html' : 'coffee-point-self-servis-kahve-kiosku.html'}">Coffee Point (PB-KS-01)</a><a href="${en ? 'office-coffee-stations.html' : 'kahve-koseleri.html'}">${en ? 'All Coffee Stations' : 'Tüm Kahve Köşeleri'}</a></nav>`;

  const views = en ? k.viewsEn : k.viewsTr;
  const alts = en ? k.altsEn : k.altsTr;
  const specs = en ? k.specsEn : k.specsTr;
  const zones = en ? k.zonesEn : k.zonesTr;
  const faqs = en ? k.faqsEn : k.faqsTr;
  const widths = en ? k.widthsEn : k.widthsTr;

  const mainHtml = `<div class="pbHeadBand"><div><span class="eyebrow">${escXml(en ? k.eyebrowEn : k.eyebrowTr)} · ${k.sku}</span><h1>${escXml(en ? k.titleEn : k.titleTr)}</h1><p>${escXml(en ? k.descEn : k.descTr)}</p></div><div class="row"><a href="${en ? 'index.html' : 'index.html'}">← ${en ? 'Catalogue' : 'Katalog'}</a> · <a href="${en ? trRel : '../' + enRel}">${en ? 'Türkçe (TR)' : 'English (EN)'}</a></div></div>${navSwitch}
  <section class="pbStudioGrid" aria-label="${escXml(en ? k.titleEn : k.titleTr)}">
    <div>
      <div class="pbStage is43" id="pbKStage"><img src="${base}media/kiosk/PB-KS-03-0.webp" width="1448" height="1086" loading="eager" fetchpriority="high" alt="${escXml(alts[0])}"><canvas hidden aria-hidden="true"></canvas><button type="button" class="pbStageExpand" id="pbKStageExpand" aria-label="${en ? 'Expand view' : 'Görseli büyüt'}">⤢</button></div>
      <div class="pbShotBar">
        <div class="pbThumbs">${[0, 1, 2, 3].map(v => `<button type="button" class="pbThumbBtn is43" data-kview="${v}" aria-pressed="${v === 0}"><img src="${base}media/kiosk/PB-KS-03-thumb-${v}.webp" width="240" height="180" alt="${escXml(alts[v])}"><canvas hidden></canvas><span>${escXml(views[v])}</span></button>`).join('')}</div>
        <div class="pbShiftGroup"><button type="button" class="pbIconBtn" data-kshift="-1" aria-label="${en ? 'Previous image' : 'Önceki görsel'}">←</button><button type="button" class="pbIconBtn" data-kshift="1" aria-label="${en ? 'Next image' : 'Sonraki görsel'}">→</button></div>
      </div>
      <p class="pbMetaLine" id="pbKCaption" aria-live="polite"></p>
    </div>
    <div class="pbSidePanel">
      <span class="code">${k.sku} · 180 CM</span>
      <h2>${escXml(en ? k.titleEn : k.titleTr)}</h2>
      <dl class="pbSpecDl">${specs.map(([a, b]) => `<div><dt>${escXml(a)}</dt><dd>${escXml(b)}</dd></div>`).join('')}</dl>
      <div><div class="row spread"><strong class="code">${en ? 'Door & Fascia Colour' : 'Kapak ve Üst Panel'}</strong><span class="fine" id="pbKName"></span></div><div class="pbSwatches" id="pbKSwatches" style="margin-top:8px">${k.colors.map((cl, i) => `<button type="button" class="pbSwatchBtn" data-kcolor="${i}" aria-pressed="${i === 0}" title="${escXml(en ? cl.nameEn : cl.nameTr)}" aria-label="${escXml(en ? cl.nameEn : cl.nameTr)}" style="--tone:${cl.hex}"><i></i></button>`).join('')}</div><p class="fine" id="pbKHint" style="margin-top:6px"></p></div>
      <div class="pbCtaRow"><a class="primary" href="#pbKRequest">${en ? 'Request Kiosk Quote' : 'Kiosk Teklifi Al'} →</a><a class="light" href="#pbKSpecs">${en ? 'Technical Drawing' : 'Teknik Çizim'} ↓</a></div>
      <p class="fine">${en ? 'Coffee machine, POS terminal, digital screen, and filtration hardware shown indicate layout zones and are specified separately.' : 'Görsellerdeki kahve makinesi, POS, ekran ve su ekipmanı örnek yerleşimi gösterir; cihaz temini ayrıca fiyatlandırılır.'}</p>
    </div>
  </section>

  <section class="pbSection pbGrid2" id="pbKSpecs" style="align-items:center">
    <div class="pbCardSheet">${en ? k.svgEn : k.svgTr}<div class="pbSheetFoot"><button type="button" class="light" data-drawing>${en ? 'Enlarge drawing' : 'Çizimi büyüt'}</button></div></div>
    <div><span class="eyebrow">${escXml(en ? k.techEyebrowEn : k.techEyebrowTr)}</span><h2 style="margin:10px 0 12px">${escXml(en ? k.techTitleEn : k.techTitleTr)}</h2><p>${escXml(en ? k.techDescEn : k.techDescTr)}</p><dl class="pbSpecDl" style="margin-top:16px">${zones.map(([a, b]) => `<div><dt>${escXml(a)}</dt><dd>${escXml(b)}</dd></div>`).join('')}</dl><p class="fine">${escXml(en ? k.techNoteEn : k.techNoteTr)}</p></div>
  </section>

  <section class="pbSection pbReading" id="pbKioskGuide">
    <aside class="pbReadingAside"><span class="eyebrow">${escXml(en ? k.guideEyebrowEn : k.guideEyebrowTr)}</span><h3>${escXml(en ? k.guideTitleEn : k.guideTitleTr)}</h3><a class="dark" href="#pbKRequest">${en ? 'Request quote' : 'Teklif al'}</a></aside>
    <div class="pbArticle"><h3>${escXml(en ? k.guideLeadTitleEn : k.guideLeadTitleTr)}</h3><p>${escXml(en ? k.guideLeadTextEn : k.guideLeadTextTr)}</p><div class="pbAccList">${faqs.map(f => `<details><summary>${escXml(f.q)}</summary>${f.a.map(p => `<p>${escXml(p)}</p>`).join('')}</details>`).join('')}</div><button type="button" class="light" data-readall>${en ? 'Expand all' : 'Tüm başlıkları aç'}</button></div>
  </section>

  <section class="pbSection pbBriefGrid" id="pbKRequest">
    <div><span class="eyebrow">${en ? 'CUSTOM FABRICATION' : 'ÖZEL ÜRETİM'}</span><h2 style="margin:10px 0 12px">${en ? 'Request a quotation for your kiosk.' : 'Kioskunuz için teklif alın.'}</h2><p>${en ? 'Share your installation location, machine model, and clear wall width.' : 'Kurulum yerini, makine modelini ve alan ölçüsünü paylaşın.'}</p><div class="pbBriefPreview is43" id="pbKPreview"><img src="${base}media/kiosk/PB-KS-03-0.webp" width="1448" height="1086" loading="lazy" alt="${escXml(alts[0])}"><canvas hidden></canvas></div><p class="fine" id="pbKSummary"></p><p class="fine" style="margin-top:12px">${en ? 'Engineering & specification review:' : 'Mühendislik ve şartname incelemesi:'} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (${en ? 'Founder · LinkedIn ↗' : 'Kurucu · LinkedIn ↗'})</a></p></div>
    <form class="pbFormCard" id="pbKForm"><h3>${en ? 'Coffee kiosk request' : 'Kahve kiosku talebi'}</h3>
      <div class="pbFormRow2"><label>${en ? 'Cabinet width' : 'Gövde genişliği'}<select name="kwidth">${widths.map((w, i) => `<option ${i === 1 ? 'selected' : ''}>${escXml(w)}</option>`).join('')}</select></label><label>${en ? 'Deployment' : 'Kullanım'}<select name="kmode"><option>${en ? 'Contactless card sales' : 'Kartla satış'}</option><option>${en ? 'Corporate office amenity' : 'Kurumsal ikram'}</option><option>${en ? 'Hybrid' : 'Her ikisi'}</option><option>${en ? 'Undecided' : 'Henüz karar vermedim'}</option></select></label></div>
      <div class="pbFormRow2"><label>${en ? 'Water source' : 'Su kaynağı'}<select name="kwater"><option>${en ? 'Not decided yet' : 'Henüz belli değil'}</option><option>${en ? 'Mains line' : 'Şebeke'}</option><option>${en ? '19 L carboy' : '19 L damacana'}</option></select></label><label>${en ? 'Finish colour' : 'Yüzey rengi'}<select name="kfinish" id="pbKFormFinish">${k.colors.map(cl => `<option>${escXml(en ? cl.nameEn : cl.nameTr)}</option>`).join('')}</select></label></div>
      <label>${en ? 'Appliance supply' : 'Cihaz temini'}<select name="kdevices"><option>${en ? 'I will supply my machine' : 'Makineyi kendim sağlayacağım'}</option><option>${en ? 'Quote machines as well' : 'Cihazlar için de teklif istiyorum'}</option><option>${en ? 'Decide together' : 'Birlikte belirleyelim'}</option></select></label>
      <label>${en ? 'Installation city & venue' : 'Kurulum yeri'}<input name="kplace" maxlength="100" placeholder="${en ? 'City and venue type' : 'İl, ilçe ve mekân türü'}"></label>
      <label>${en ? 'Quantity, machine model or notes' : 'Adet, makine modeli veya özel ölçü'}<textarea name="knote" maxlength="600" placeholder="${en ? 'e.g. 2 units, hotel lobby, 195 cm wall bay' : 'Örneğin 2 adet, ofis lobisi, 195 cm duvar genişliği'}"></textarea></label>
      <div class="pbFormActions"><button type="submit" class="primary">${en ? 'Continue on WhatsApp' : 'WhatsApp’ta devam et'} →</button><button type="button" class="light" id="pbKCopy">${en ? 'Copy request' : 'Talep metnini kopyala'}</button><a class="light" id="pbKMail" href="mailto:info@pourblock.com">${en ? 'Email' : 'E-posta'}</a></div><div class="pbFormStatus" id="pbKStatus" role="status" hidden></div></form>
  </section>`;

  const schemaExtra = [
    {
      '@type': 'ItemPage',
      '@id': url + '#webpage',
      url,
      name: title + ' | POURBLOCK',
      description: desc,
      inLanguage: en ? 'en' : 'tr',
      isPartOf: { '@id': domain + '#website' },
      author: { '@id': domain + '#founder' },
      reviewedBy: { '@id': domain + '#founder' },
      lastReviewed: '2026-12-26',
      publisher: { '@id': domain + '#organization' },
      primaryImageOfPage: domain + 'media/kiosk/PB-KS-03-0.webp',
      mainEntity: { '@id': url + '#service' }
    },
    {
      '@type': 'Service',
      '@id': url + '#service',
      name: title,
      serviceType: en ? 'Self-service coffee kiosk millwork fabrication' : 'Self servis kahve kiosku mobilya tasarımı ve üretimi',
      category: en ? 'Coffee Stations' : 'Kahve Köşeleri',
      description: desc,
      provider: { '@id': domain + '#organization' },
      image: domain + 'media/kiosk/PB-KS-03-0.webp',
      url,
      areaServed: ['TR', 'Europe']
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'POURBLOCK', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: en ? 'Coffee Stations' : 'Kahve Köşeleri', item: domain + (en ? 'office-coffee-stations.html' : 'tr/kahve-koseleri.html') },
        { '@type': 'ListItem', position: 3, name: en ? 'Coffee Kiosk 180' : 'Kahve Kiosku 180', item: url }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } }))
    }
  ];

  const configScript = {
    mode: 'kiosk',
    lang,
    areas: { kiosk: TINT_AREAS.kiosk },
    kiosk: {
      title: en ? k.titleEn : k.titleTr,
      colors: k.colors.map(cl => ({ name: en ? cl.nameEn : cl.nameTr, hex: cl.hex })),
      views,
      alts
    }
  };

  return {
    relPath,
    url,
    enUrl: domain + enRel,
    trUrl: domain + trRel,
    images: [
      ...[0, 1, 2, 3].map(v => ({ loc: `${domain}media/kiosk/PB-KS-03-${v}.webp`, title: `${en ? k.titleEn : k.titleTr} — ${views[v]} | POURBLOCK` })),
      ...[0, 1, 2, 3].map(v => ({ loc: `${domain}media/kiosk/PB-KS-03-thumb-${v}.webp`, title: `${en ? k.titleEn : k.titleTr} — ${views[v]} | POURBLOCK` }))
    ],
    html: renderShell({ lang, relPath, enRel, trRel, route: en ? 'self-service-coffee-kiosk-180' : 'self-servis-kahve-kiosku-180', title, desc, ogImg: 'media/kiosk/PB-KS-03-0.webp', ogW: 1448, ogH: 1086, domain, base, assetVer, icon, HUBS, orgNode, websiteNode, escXml, schemaExtra, mainHtml, configScript })
  };
}

module.exports = { buildConceptsPages, buildKioskPages };
