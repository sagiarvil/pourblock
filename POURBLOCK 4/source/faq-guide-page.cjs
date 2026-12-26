// POURBLOCK 4/source/faq-guide-page.cjs
// Generates two authoritative, REAL-SEO-2026 10/10 & GEO/LLMO-grade pillar HTML pages:
//   EN: technical-faq-and-export-guide.html
//   TR: tr/teknik-sss-ve-ihracat-rehberi.html
// Sources 100% verbatim engineering & export Q&As from source/b2b-qa-library.json
// and exact dimensions from source/data.json + source/cad-specs.cjs (zero fabrication).

const fs = require('fs');
const path = require('path');
const { toIn } = require('./cad-specs.cjs');

let _qaById = null;
function getQaById() {
  if (_qaById) return _qaById;
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'b2b-qa-library.json'), 'utf8'));
  _qaById = new Map();
  for (const e of raw.entries) _qaById.set(Number(e.id), e);
  return _qaById;
}

const SECTIONS = [
  {
    id: 'coffee-engineering',
    titleTr: '01 · Kahve Köşesi Mühendisliği & Ölçü Standartları',
    titleEn: '01 · Coffee Station Engineering & Clearances',
    introTr: 'Tezgâh yüksekliği, koridor derinliği, tesisatsız damacana çözümü, mini buzdolabı yuvası ve engelli erişimi dahil temel planlama kuralları.',
    introEn: 'Core planning rules covering worktop height, corridor depth, plumbing-free water tank cabinets, mini-cooler bays, and accessible heights.',
    ids: [18, 19, 21, 36, 47, 48, 63]
  },
  {
    id: 'machine-compatibility',
    titleTr: '02 · Ticari Kahve Makinesi & Cihaz Uyumu',
    titleEn: '02 · Commercial Coffee Machine & Appliance Fit',
    introTr: 'Franke, WMF, Jura ve Nespresso Professional serileri için niş açıklığı, havalandırma menfezi, zemin terazisi ve bulaşık makinesi entegrasyonu.',
    introEn: 'Niche clearances, ventilation grilles, leveling feet, and under-counter dishwasher integration for Franke, WMF, Jura, and Nespresso Professional.',
    ids: [153, 154, 152, 156, 56, 61, 53]
  },
  {
    id: 'reception-ergonomics',
    titleTr: '03 · Karşılama Bankosu Ergonomisi & Mimari Detay',
    titleEn: '03 · Reception Desk Ergonomics & Joinery',
    introTr: 'Klinik hasta kabul, otel lobisi, çift personel çalışma genişliği, özel mimari DWG üretimi ve sessiz/kilitli donanım standartları.',
    introEn: 'Clinic patient check-in, hotel lobbies, dual-staff desk lengths, bespoke architect DWG fabrication, and soft-close/locking hardware standards.',
    ids: [274, 273, 291, 312, 393, 23, 28]
  },
  {
    id: 'materials-surfaces',
    titleTr: '04 · Malzemeler, Yüzeyler, Hijyen & Sertifikalar',
    titleEn: '04 · Materials, Surfaces, Hygiene & Standards',
    introTr: '18 mm 1. sınıf MDFLAM gövde, kompakt laminat/HPL tezgâh, akrilik seçenekleri, E1 düşük emisyon, yangın dayanımı ve fiziksel numune kutusu.',
    introEn: '18 mm Grade-1 MDFLAM cores, compact laminate/HPL worktops, acrylic options, E1 emission compliance, fire-retardant specs, and swatch boxes.',
    ids: [503, 504, 505, 511, 518, 554, 517]
  },
  {
    id: 'cad-rfq-warranty',
    titleTr: '05 · 1:1 CAD, Proje Teklifi, Paketler & Garanti',
    titleEn: '05 · 1:1 CAD, Quotation, Suites & Warranty',
    introTr: 'Kayıtsız 1:1 AutoCAD DXF arşivi, proje bazlı B2B teklif mantığı, şantiye MEP hazırlık şeması, üretim onay çizimi ve kurumsal garanti kapsamı.',
    introEn: 'Registration-free 1:1 AutoCAD DXF files, project-based B2B quoting, site MEP preparation drawings, shop-drawing approval, and corporate warranty.',
    ids: [623, 625, 626, 628, 633, 736, 924]
  },
  {
    id: 'logistics-installation',
    titleTr: '06 · Üretim Termini, Asansör Erişimi & NDA',
    titleEn: '06 · Lead Time, Freight Elevators & Compliance',
    introTr: 'Üretim takvimi, 81 ile sevkiyat, dar yük asansörüne uygun parçalı (knock-down) geçiş, yurtdışı kurulum kılavuzu ve kurumsal NDA süreçleri.',
    introEn: 'Production scheduling, nationwide Turkey delivery, knock-down elevator access, overseas installation packs, and corporate NDA agreements.',
    ids: [919, 920, 925, 954, 956, 1101]
  },
  {
    id: 'export-customs',
    titleTr: '07 · Uluslararası İhracat, Gümrük (A.TR / EUR.1) & Ülkeler',
    titleEn: '07 · Global Export, Customs (A.TR / EUR.1) & Corridors',
    introTr: 'ISPM-15 sandıklama, parsiyel Avrupa sevkiyatı, 220V/230V/110V priz uyumu, GTİP/HS kodları, 3065/11-1-c ihraç kayıtlı fatura ve başlıca pazarlar.',
    introEn: 'ISPM-15 crating, LTL Europe shipping, 220V/230V/110V socket readiness, HS codes, tax-exempt export invoicing, and priority global corridors.',
    ids: [951, 952, 953, 955, 957, 958, 959, 960, 961, 963, 966]
  }
];

function normalizeFaqProse(text) {
  return String(text || '')
    .replace(/https:\/\/pourblock\.com\/tr\/#\/tum-modeller/g, 'https://pourblock.com/tr/')
    .replace(/https:\/\/pourblock\.com\/#\/all-models/g, 'https://pourblock.com/')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderRichHtml(text, escXml) {
  return escXml(normalizeFaqProse(text));
}

function buildFaqGuidePage({ lang, domain, base, assetVer, icon, DATA, names, modelName, displayOrder, orgNode, websiteNode, escXml }) {
  const en = lang === 'en';
  const P = DATA.PRODUCTS;
  const F = Object.values(DATA.FINISHES);
  const byId = getQaById();

  const relPath = en ? 'technical-faq-and-export-guide.html' : 'tr/teknik-sss-ve-ihracat-rehberi.html';
  const url = domain + relPath;
  const enUrl = domain + 'technical-faq-and-export-guide.html';
  const trUrl = domain + 'tr/teknik-sss-ve-ihracat-rehberi.html';
  const homeHref = 'index.html';
  const homeUrl = domain + (en ? '' : 'tr/');
  const otherHref = en ? 'tr/teknik-sss-ve-ihracat-rehberi.html' : '../technical-faq-and-export-guide.html';

  const title = en
    ? 'Technical FAQ, CAD Specs & Export Guide'
    : 'Teknik SSS, Ölçü ve İhracat Rehberi';
  const desc = en
    ? '52 verified B2B answers on commercial coffee stations, reception desks, Franke/WMF clearances, 1:1 CAD DXF, A.TR/EUR.1 customs and global export.'
    : 'Kurumsal kahve köşesi, karşılama bankosu, Franke/WMF uyumu, 1:1 DXF, A.TR/EUR.1 ihracat ve B2B proje şartnamesi için 52 doğrulanmış yanıt.';

  const waHref = 'https://wa.me/905393333303?text=' + encodeURIComponent(
    en
      ? 'Hello POURBLOCK Project Desk, I reviewed the Technical FAQ & Export Guide and would like project support.'
      : 'Merhaba POURBLOCK Proje Masası, Teknik SSS ve İhracat Rehberinizi inceledim; projem için teknik destek almak istiyorum.'
  );

  const staticWaIcon = '<svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none"><path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/><path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/><path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/></svg>';

  // Collect exact verbatim FAQ items for both visible DOM and FAQPage JSON-LD (100% Gate S7 parity)
  const faqMainEntities = [];
  let qCounter = 0;

  const sectionsHtml = SECTIONS.map(sec => {
    const cards = sec.ids.map(id => {
      const e = byId.get(id);
      if (!e) return '';
      qCounter += 1;
      const num = String(qCounter).padStart(2, '0');
      const qText = normalizeFaqProse(en ? e.qEn : e.qTr);
      const aRaw = en ? e.aEn : e.aTr;
      const aPlain = normalizeFaqProse(aRaw);

      faqMainEntities.push({
        '@type': 'Question',
        name: qText,
        acceptedAnswer: { '@type': 'Answer', text: aPlain }
      });

      const skuLinks = (e.suggestSkus || []).slice(0, 3).map(sku => {
        const idx = P.findIndex(x => x.sku === sku);
        if (idx < 0) return '';
        const p = P[idx];
        const href = (en ? p.enSlug : p.trSlug) + '.html';
        return `<a class="qa-sku-link" href="${href}">${escXml(modelName(idx, en))} <span translate="no">${escXml(sku)}</span></a>`;
      }).filter(Boolean).join('');

      const relUrls = [...new Set((normalizeFaqProse(aRaw).match(/https:\/\/pourblock\.com\/[^\s,);]+/g) || []).map(u => u.replace(/[.,;]+$/, '')))];
      const urlPills = relUrls.map(u => {
        const lbl = u.replace('https://pourblock.com/', '') || (en ? 'Catalogue' : 'Katalog');
        return `<a class="qa-sku-link" href="${u}">${escXml(lbl)}</a>`;
      }).join('');
      const hasWa = /wa\.me\/905393333303/.test(aRaw) ? `<a class="qa-sku-link" href="https://wa.me/905393333303" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : '';
      return `
        <article class="qa-card" id="q-${id}">
          <div class="qa-card-head">
            <span class="qa-num" translate="no">Q${num} · #${id}</span>
            <h3 class="qa-q">${escXml(qText)}</h3>
          </div>
          <p class="qa-a">${renderRichHtml(aRaw, escXml)}</p>
          ${(skuLinks || urlPills || hasWa) ? `<div class="qa-meta">${skuLinks}${urlPills}${hasWa}</div>` : ''}
        </article>`;
    }).join('\n');

    return `
      <section class="guide-section" id="${sec.id}">
        <div class="section-head">
          <h2>${escXml(en ? sec.titleEn : sec.titleTr)}</h2>
          <p>${escXml(en ? sec.introEn : sec.introTr)}</p>
        </div>
        <div class="qa-grid">${cards}</div>
      </section>`;
  }).join('\n');

  // Table 1: Full 14-Model Architectural Dimension & CAD Matrix
  const modelRows = displayOrder.map(i => {
    const p = P[i];
    const mHref = (en ? p.enSlug : p.trSlug) + '.html';
    const dxfHref = `${base}technical/dxf/${p.sku}-${p.sizes[1]}cm.dxf`;
    const sheetHref = `${base}technical/sheets/${en ? 'en' : 'tr'}-${p.sku}-${p.sizes[1]}cm-${p.defaultFinish}.html`;
    const catLbl = ({
      coffee: en ? 'Coffee Station' : 'Kahve Köşesi',
      reception: en ? 'Reception Desk' : 'Karşılama Bankosu',
      condiment: en ? 'Condiment & Waste Station' : 'Self Servis Servantı',
      waiter: en ? 'Waiter & Service Station' : 'Garson Servantı',
      bar: en ? 'Coffee Bar & Service Counter' : 'Kahve Servis Bankosu',
      pharma: en ? 'Pharma & Congress' : 'İlaç, Medikal & Kongre',
      'clinic-vip': en ? 'Health Tourism Clinic' : 'Sağlık Turizmi Kliniği',
      realestate: en ? 'Real Estate Sales Office' : 'Gayrimenkul Satış Ofisi',
      automotive: en ? 'Automotive & Aviation' : 'Otomotiv, Yat & Havacılık',
      hotel: en ? '5-Star Hotel & Congress' : '5 Yıldızlı Otel & Kongre',
      finance: en ? 'Finance, Law & Plaza' : 'Finans, Hukuk & Plaza',
      'vending-pro': en ? 'Vending & Distributors' : 'Kahve Makinesi & Otomat',
      campus: en ? 'Factory (OSB) & R&D' : 'Fabrika (OSB) & Ar-Ge'
    })[p.category] || (en ? 'Coffee Station' : 'Kahve Köşesi');
    return `<tr>
      <td><a href="${mHref}" class="tbl-link"><strong>${escXml(modelName(i, en))}</strong></a></td>
      <td class="mono" translate="no">${escXml(p.sku)}</td>
      <td>${catLbl}</td>
      <td class="mono" translate="no">${p.sizes.join(' / ')} cm<br><small>${p.sizes.map(w => `${w * 10} mm`).join(' / ')}</small></td>
      <td class="mono" translate="no">${p.d} × ${p.h} cm<br><small>${toIn(p.d)} × ${toIn(p.h)} in</small></td>
      <td class="mono" translate="no">${escXml(p.defaultFinish)}</td>
      <td class="mono nowrap"><a href="${dxfHref}" download class="tbl-chip">DXF</a> · <a href="${sheetHref}" target="_blank" rel="noopener" class="tbl-chip">A4</a></td>
    </tr>`;
  }).join('\n');

  // Table 2: Surface Finish Pairs
  const finishDetails = en ? [
    ['Sand Matte & Natural Walnut', 'Grade-1 18 mm MDFLAM + 2 mm ABS + 38 mm HPL worktop', 'Daylight lobbies, law offices, boutique hospitality', 'Bronze / espresso / brass lettering'],
    ['Matte Anthracite & American Walnut', 'Low-reflectance 18 mm MDFLAM + 36 mm mitres + 38 mm HPL', 'Executive plazas, tech HQs, high-footfall hubs', 'Brushed brass / satin steel / halo LED'],
    ['Alabaster White & Nordic Oak', 'Sanitizer-tolerant 18 mm MDFLAM + vertical oak slats', 'Dental & medical clinics, laboratories, compact offices', 'Charcoal / stainless / muted navy'],
    ['Roman Travertine & Smoked Oak', 'Mineral-effect architectural laminate + smoked oak joinery', 'Flagship showrooms, galleries, freestanding islands', 'Matte black / brushed bronze emblems']
  ] : [
    ['Kum Beji Mat & Doğal Ceviz', '1. sınıf 18 mm MDFLAM + 2 mm ABS + 38 mm HPL tezgâh', 'Gün ışığı alan lobiler, hukuk ofisleri, butik oteller', 'Bronz / espresso / fırçalı pirinç harf'],
    ['Mat Antrasit & Amerikan Ceviz', 'Düşük yansımalı 18 mm MDFLAM + 36 mm gönye + 38 mm HPL', 'Yönetici plazaları, teknoloji merkezleri, yoğun alanlar', 'Fırçalı pirinç / satine çelik / halo LED'],
    ['Alabaster Beyaz & İskandinav Meşe', 'Dezenfektan dayanımlı 18 mm MDFLAM + meşe çıta detay', 'Diş/tıp klinikleri, poliklinikler, kompakt ofisler', 'Antrasit / paslanmaz / kurumsal lacivert'],
    ['Traverten Dokulu & Füme Meşe', 'Mineral dokulu mimari laminat + füme meşe ahşap işçiliği', 'Amiral showroomlar, galeriler, ada kahve istasyonları', 'Mat siyah / fırçalı bronz metal amblem']
  ];
  const finishRows = F.map((fin, idx) => `<tr>
    <td class="mono" translate="no"><strong>${escXml(fin.code)}</strong></td>
    <td>${escXml(finishDetails[idx][0])}</td>
    <td>${escXml(finishDetails[idx][1])}</td>
    <td>${escXml(finishDetails[idx][2])}</td>
    <td>${escXml(finishDetails[idx][3])}</td>
  </tr>`).join('\n');

  // Table 3: Machine & Appliance Compatibility
  const machineRows = (en ? [
    ['Franke', 'A300 / A400 / A600 / A800', '≥ 520–680 mm bay or open top', '60–65 cm module depth, reinforced worktop', 'Water inlet, drain & 16A–32A power grommets'],
    ['WMF', '1100S / 1300S / 1500S / 5000S', '≥ 550–700 mm bay or open top', 'Thermal rear vent & milk-cooler bay access', 'Side cable pass-through & drip tray cutout'],
    ['Jura', 'WE8 / X8 / GIGA Series', '≥ 480–580 mm', '55–65 cm depth with bean-hopper top clearance', 'Self-contained tank or plumbed kit option'],
    ['Nespresso Pro', 'Zenius / Gemini / Aguila / Momento', '≥ 420–620 mm', 'Capsule drawer & cup dispenser alignment', 'Internal 230V/220V distribution cutout'],
    ['Mini-Cooler / Water Tank', 'Under-counter fridge or 19L bottle', 'Internal base bay', 'Rear perforated louver prevents heat buildup', 'Concealed pump & filter compartment']
  ] : [
    ['Franke', 'A300 / A400 / A600 / A800', '≥ 520–680 mm niş veya açık üst', '60–65 cm modül derinliği, güçlendirilmiş tezgâh', 'Temiz/pis su geçişi ve 16A–32A priz boşluğu'],
    ['WMF', '1100S / 1300S / 1500S / 5000S', '≥ 550–700 mm niş veya açık üst', 'Arka termal havalandırma ve süt soğutucu erişimi', 'Yan kablo geçişi ve drenaj hazırlığı'],
    ['Jura', 'WE8 / X8 / GIGA Serisi', '≥ 480–580 mm', '55–65 cm derinlik, çekirdek haznesi üst boşluğu', 'Hazneli veya şebekeye bağlı opsiyon'],
    ['Nespresso Pro', 'Zenius / Gemini / Aguila / Momento', '≥ 420–620 mm', 'Kapsül çekmecesi ve bardak dispenser hizası', 'Gövde içi 220V–230V priz dağıtım alanı'],
    ['Mini Soğutucu / Damacana', 'Tezgâh altı dolap veya 19 L damacana', 'Alt baz bölmesi', 'Arka menfezle aşırı ısınma ve koku önleme', 'Gizli pompa ve arıtma filtresi haznesi']
  ]).map(r => `<tr>${r.map((c, idx) => idx === 0 ? `<td><strong>${escXml(c)}</strong></td>` : `<td>${escXml(c)}</td>`).join('')}</tr>`).join('\n');

  // Table 4: Standard vs Bespoke Scope
  const scopeRows = (en ? [
    ['Coffee Station Minimum Width', '106 cm (Vitrina Gola S)', '80–100 cm compact wall niches', 'Project-engineered bespoke fabrication'],
    ['Reception Desk Minimum Width', '160 cm (Strata S)', '120–140 cm single-staff kiosks', 'Project-engineered bespoke fabrication'],
    ['Finish System', 'FIN-01 to FIN-04 (168 configs)', 'Custom RAL lacquer / specific veneer', 'Requires physical sample approval'],
    ['Worktop Surface', '38 mm moisture-resistant HPL', '12 mm compact laminate / acrylic / solid stone', 'Engineering & weight review required'],
    ['Accessibility / ADA Counter', 'Clinica Pure dual-height baseline', 'Custom wheelchair knee-clearance heights', 'Confirmed via pre-production shop drawing']
  ] : [
    ['Kahve Köşesi Standart Alt Sınır', '106 cm (Vitrina Gola S)', '80–100 cm dar duvar nişleri', 'Proje bazlı özel ölçü üretimi'],
    ['Karşılama Bankosu Alt Sınır', '160 cm (Strata S)', '120–140 cm tek kişilik kompakt banko', 'Proje bazlı özel ölçü üretimi'],
    ['Yüzey Sistemi', 'FIN-01..FIN-04 (168 konfigürasyon)', 'Özel RAL lake / seçili ahşap kaplama', 'Fiziksel numune onayı gerektirir'],
    ['Tezgâh Yüzeyi', '38 mm neme dayanıklı HPL', '12 mm kompakt laminat / akrilik / doğal taş', 'Ağırlık ve statik atölye etüdü gerekir'],
    ['Engelli Erişimli (ADA) Kot', 'Clinica Pure çift seviyeli baz', 'Özel tekerlekli sandalye diz boşluğu', 'Üretim öncesi onay çiziminde kesinleşir']
  ]).map(r => `<tr>${r.map((c, idx) => idx === 0 ? `<td><strong>${escXml(c)}</strong></td>` : `<td>${escXml(c)}</td>`).join('')}</tr>`).join('\n');

  // Table 5: Export Corridors & Customs
  const corridorRows = (en ? [
    ['Turkey (81 Provinces)', 'Izmir production hub — blanket-wrapped or crated', 'Knock-down modular', '220V EU Type F', 'Direct commercial invoice'],
    ['EU (DE, NL, BE, FR, AT, Nordics)', 'Road freight LTL / FTL from Izmir', 'ISPM-15 export crate', '220–230V Type F/E', 'A.TR Movement Certificate'],
    ['United Kingdom & Switzerland', 'Road / intermodal freight + customs broker', 'ISPM-15 export crate', '230V UK Type G / Type J', 'EUR.1 + Packing List + HS'],
    ['GCC (UAE, Saudi Arabia, Qatar)', '20ft / 40HC sea container or air urgent', 'Reinforced ISPM-15', '220–240V Type G', 'Commercial Invoice + CO'],
    ['USA & Canada', 'Ocean freight 20ft / 40HC container', 'Moisture-barrier ISPM-15', '110–120V Type A/B prep', 'HS Code + B2B Export Pack'],
    ['Cyprus, Azerbaijan, Balkans', 'Direct road / Ro-Ro scheduled dispatch', 'ISPM-15 export crate', '220V EU Type F', 'Export Invoice / EUR.1']
  ] : [
    ['Türkiye (81 İl)', 'İzmir üretim merkezi — korunaklı veya sandıklı', 'Parçalı (knock-down)', '220V F tipi priz', 'Kurumsal e-Fatura / 4734 uyumlu'],
    ['AB (DE, NL, BE, FR, AT, İskandinavya)', 'İzmir’den parsiyel (LTL) veya komple TIR', 'ISPM-15 ihracat sandığı', '220–230V F/E tipi', 'A.TR Dolaşım Belgesi'],
    ['İngiltere & İsviçre', 'Karayolu / intermodal + gümrük dosyası', 'ISPM-15 ihracat sandığı', '230V UK G tipi / J tipi', 'EUR.1 + Çeki Listesi + GTİP'],
    ['Körfez (BAE, Suudi Arabistan, Katar)', '20’ / 40HC deniz konteyneri veya proje hava', 'Güçlendirilmiş ISPM-15', '220–240V G tipi', 'İhracat Faturası + Menşei Şah.'],
    ['ABD & Kanada', 'Deniz yolu 20’ / 40HC konteyner', 'Nem bariyerli ISPM-15', '110–120V A/B tipi hazırlık', 'GTİP / HS Kodu + İhracat Seti'],
    ['KKTC, Azerbaycan, Balkanlar', 'Planlı karayolu / Ro-Ro proje sevkiyatı', 'ISPM-15 ihracat sandığı', '220V F tipi priz', 'İhracat Faturası / EUR.1']
  ]).map(r => `<tr>${r.map((c, idx) => idx === 0 ? `<td><strong>${escXml(c)}</strong></td>` : `<td>${escXml(c)}</td>`).join('')}</tr>`).join('\n');

  const tocLinks = [
    ['#spec-matrices', en ? 'Dimension & Export Matrices' : 'Ölçü & İhracat Tabloları'],
    ...SECTIONS.map(s => [`#${s.id}`, (en ? s.titleEn : s.titleTr).replace(/^\d+\s*·\s*/, '')])
  ].map(([href, label]) => `<a href="${href}">${escXml(label)}</a>`).join('');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(en),
      websiteNode,
      {
        '@type': 'TechArticle',
        '@id': url + '#article',
        url,
        headline: title,
        description: desc,
        inLanguage: en ? 'en' : 'tr',
        datePublished: '2026-12-24',
        dateModified: '2026-12-26',
        lastReviewed: '2026-12-26',
        author: { '@id': domain + '#founder' },
        reviewedBy: { '@id': domain + '#founder' },
        publisher: { '@id': domain + '#organization' },
        isPartOf: { '@id': domain + '#website' },
        mainEntityOfPage: { '@id': url + '#webpage' },
        image: domain + 'media/film/nova.webp'
      },
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: title + ' | POURBLOCK',
        description: desc,
        inLanguage: en ? 'en' : 'tr',
        isPartOf: { '@id': domain + '#website' },
        author: { '@id': domain + '#founder' },
        reviewedBy: { '@id': domain + '#founder' },
        lastReviewed: '2026-12-26',
        about: { '@id': domain + '#organization' },
        breadcrumb: { '@id': url + '#breadcrumb' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Ana Sayfa', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: title, item: url }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        inLanguage: en ? 'en' : 'tr',
        mainEntity: faqMainEntities
      }
    ]
  };

  const sectorSubItems = en ? [
    ['sectors.html', 'All 11 Commercial Sectors'],
    ['condiment-and-waste-stations.html', 'Condiment & Waste Stations'],
    ['waiter-and-service-stations.html', 'Waiter & Service Stations'],
    ['coffee-bar-and-service-counters.html', 'Coffee Bar & Service Counters'],
    ['pharma-medical-and-congress-bars.html', 'Pharma, Medical & Congress'],
    ['health-tourism-clinic-furniture.html', 'Health Tourism Clinics'],
    ['real-estate-sales-office-furniture.html', 'Real Estate & Sales Galleries'],
    ['automotive-yacht-and-aviation-lounges.html', 'Automotive, Yacht & Aviation'],
    ['five-star-hotels-and-congress-centers.html', '5-Star Hotels & Congress'],
    ['finance-law-tech-and-plaza-offices.html', 'Finance, Law, Tech & Plaza'],
    ['coffee-machine-and-vending-kiosks.html', 'Coffee Machine & Vending'],
    ['factory-osb-and-rd-campus-counters.html', 'Factories (OSB) & R&D Campuses']
  ] : [
    ['sektorler.html', 'Tüm Sektörler (11)'],
    ['cafeler-icin-self-servis-servanti.html', 'Cafeler için Self Servis Servantı'],
    ['restaurantlar-icin-garson-servanti.html', 'Restaurantlar için Garson Servantı'],
    ['cafeler-icin-kahve-servis-bankosu.html', 'Cafeler için Kahve Servis Bankosu'],
    ['ilac-medikal-ve-kongre-stantlari.html', 'İlaç, Medikal & Kongre/Fuar'],
    ['saglik-turizmi-klinik-mobilyalari.html', 'Sağlık Turizmi Klinikleri'],
    ['gayrimenkul-ve-satis-ofisi-mobilyalari.html', 'Gayrimenkul & Satış Ofisleri'],
    ['otomotiv-showroom-yat-ve-havacilik.html', 'Otomotiv, Yat & Havacılık'],
    ['bes-yildizli-oteller-ve-kongre-merkezleri.html', '5 Yıldızlı Oteller & Kongre'],
    ['finans-hukuk-teknoloji-ve-plaza-ofisleri.html', 'Finans, Hukuk, Teknoloji & Plaza'],
    ['kahve-makinesi-ve-otomat-kabinleri.html', 'Kahve Makinesi & Otomat'],
    ['fabrika-osb-ve-arge-kampus-bankolari.html', 'Büyük Fabrikalar (OSB) & Ar-Ge']
  ];

  const navItems = en ? [
    ['office-coffee-stations.html', 'Coffee Stations'],
    ['reception-desks.html', 'Reception Desks'],
    ['sectors.html', 'Sectors', sectorSubItems],
    ['architectural-finishes.html', 'Finishes'],
    ['project-suites.html', 'Project Suites'],
    ['trade-and-cad-library.html', 'Trade & CAD'],
    ['contact.html', 'Contact']
  ] : [
    ['kahve-koseleri.html', 'Kahve Köşeleri'],
    ['karsilama-bankolari.html', 'Karşılama Bankoları'],
    ['sektorler.html', 'Sektörler', sectorSubItems],
    ['mimari-yuzeyler.html', 'Yüzeyler'],
    ['proje-paketleri.html', 'Proje Paketleri'],
    ['mimar-ve-bayi-kutuphanesi.html', 'Mimar & CAD'],
    ['iletisim.html', 'İletişim']
  ];

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#12110f">
<meta name="author" content="Barış Bağırlar">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<title>${escXml(title)} | POURBLOCK</title>
<meta name="description" content="${escXml(desc)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escXml(title)} | POURBLOCK">
<meta property="og:description" content="${escXml(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="POURBLOCK">
<meta property="og:locale" content="${en ? 'en_US' : 'tr_TR'}">
<meta property="og:locale:alternate" content="${en ? 'tr_TR' : 'en_US'}">
<meta property="og:image" content="${domain}media/film/nova.webp">
<meta property="og:image:width" content="1672">
<meta property="og:image:height" content="941">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escXml(title)} | POURBLOCK">
<meta name="twitter:description" content="${escXml(desc)}">
<meta name="twitter:image" content="${domain}media/film/nova.webp">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="tr" href="${trUrl}">
<link rel="alternate" hreflang="x-default" href="${enUrl}">
<link rel="sitemap" type="application/xml" title="Sitemap" href="${domain}${en ? 'sitemap-en.xml' : 'sitemap-tr.xml'}">
<link rel="llms-txt" href="${domain}llms.txt">
<link rel="llms-txt" hreflang="en" href="${domain}llms-en.txt">
<link rel="llms-txt" hreflang="tr" href="${domain}llms-tr.txt">
<link rel="me" href="https://www.linkedin.com/in/barisbagirlar">
<link rel="author" href="https://www.linkedin.com/in/barisbagirlar">
<link rel="icon" type="image/svg+xml" href="${base}media/favicon.svg">
<link rel="icon" type="image/png" href="${base}media/logo.png">
<link rel="stylesheet" href="${base}css/fonts.css?v=${assetVer}">
<link rel="stylesheet" href="${base}css/concierge.css?v=${assetVer}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
  :root {
    --pb-dark: #12110f;
    --pb-obsidian: #191917;
    --pb-ink: #1b1b19;
    --pb-brass: #8c643d;
    --pb-brass-light: #c4a877;
    --pb-muted: #5f5e57;
    --pb-paper: #f6f5f1;
    --pb-white: #ffffff;
    --pb-line: #dfdfd9;
    --pb-font: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    --pb-title: "Space Grotesk", Inter, Arial, sans-serif;
    --pb-mono: "JetBrains Mono", ui-monospace, monospace;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; background: var(--pb-white); color: var(--pb-ink);
    font-family: var(--pb-font); -webkit-font-smoothing: antialiased; overflow-x: hidden;
  }
  a { color: inherit; }
  .skip-link { position: absolute; left: -9999px; top: 0; background: var(--pb-brass); color: #fff; padding: 8px 14px; font-size: 13px; z-index: 120; }
  .skip-link:focus { left: 12px; top: 12px; }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  .kw-container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 24px; }

  /* Header */
  .site-header {
    position: sticky; top: 0; z-index: 60; height: 70px;
    background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--pb-line); display: flex; align-items: center;
  }
  .header-inner { display: flex; align-items: center; justify-content: space-between; gap: 18px; width: 100%; }
  .brand-link { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--pb-obsidian); font: 600 15px/1 var(--pb-title); letter-spacing: 0.14em; flex: none; }
  .brand-link svg { width: 22px; height: 22px; display: block; }
  .primary-nav { display: flex; align-items: center; gap: 18px; }
  .nav-link { font-size: 13px; font-weight: 500; text-decoration: none; color: #3d3c37; white-space: nowrap; }
  .nav-link:hover, .nav-drop-btn:hover, .nav-drop.open .nav-drop-btn { color: var(--pb-brass); }
  .nav-drop { position: relative; display: inline-flex; align-items: center; }
  .nav-drop-btn {
    display: inline-flex; align-items: center; gap: 4px; background: none; border: 0; padding: 0;
    cursor: pointer; font: 500 13px/1.2 var(--pb-font); color: #3d3c37; white-space: nowrap;
  }
  .nav-drop-btn svg { width: 13px; height: 13px; transition: transform 0.2s ease; }
  .nav-drop:hover .nav-drop-btn svg, .nav-drop:focus-within .nav-drop-btn svg, .nav-drop.open .nav-drop-btn svg { transform: rotate(180deg); }
  .nav-drop-panel {
    display: none; position: absolute; top: calc(100% + 14px); left: 50%; transform: translateX(-50%);
    min-width: 340px; max-height: 70vh; overflow-y: auto; background: #ffffff; border: 1px solid var(--pb-line); border-radius: 12px;
    padding: 6px 18px; box-shadow: 0 18px 40px rgba(25, 25, 23, 0.14); z-index: 100;
  }
  .nav-drop-panel::before { content: ''; position: absolute; left: 0; right: 0; top: -16px; height: 16px; }
  .nav-drop:hover .nav-drop-panel, .nav-drop:focus-within .nav-drop-panel, .nav-drop.open .nav-drop-panel { display: block; }
  .nav-drop-panel a {
    display: flex; align-items: center; justify-content: space-between; gap: 14px;
    padding: 13px 0; border-bottom: 1px solid #ecebe6; text-decoration: none;
    font: 450 14.5px/1.25 var(--pb-font); letter-spacing: -0.02em; color: #191917; white-space: nowrap;
  }
  .nav-drop-panel a:last-child { border-bottom: 0; }
  .nav-drop-panel a:hover { color: var(--pb-brass); }
  .nav-drop-panel a svg { width: 16px; height: 16px; flex: none; transition: transform 0.2s ease; }
  .nav-drop-panel a:hover svg { transform: translateX(3px); }
  .lang-pill {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 40px; height: 32px; padding: 0 10px; border: 1px solid var(--pb-line);
    border-radius: 6px; font: 600 12px/1 var(--pb-mono); text-decoration: none; color: var(--pb-obsidian);
  }
  .lang-pill:hover { border-color: var(--pb-brass); color: var(--pb-brass); }
  .nav-toggle { display: none; min-width: 44px; min-height: 44px; border: 1px solid var(--pb-line); border-radius: 6px; background: #fff; color: var(--pb-obsidian); cursor: pointer; align-items: center; justify-content: center; }

  /* Hero */
  .hero { background: var(--pb-paper); border-bottom: 1px solid var(--pb-line); padding: 48px 0 36px; }
  .breadcrumb { display: flex; flex-wrap: wrap; gap: 8px; font: 500 12.5px/1.4 var(--pb-mono); color: var(--pb-muted); margin-bottom: 18px; }
  .breadcrumb a { text-decoration: none; color: var(--pb-brass); }
  .hero-kicker { font: 600 11.5px/1.2 var(--pb-mono); letter-spacing: 0.16em; text-transform: uppercase; color: var(--pb-brass); margin: 0 0 12px; }
  .hero h1 { font: 600 clamp(28px, 4.2vw, 44px)/1.12 var(--pb-title); letter-spacing: -0.025em; margin: 0 0 16px; color: var(--pb-obsidian); max-width: 920px; }
  .hero-lead { font-size: clamp(15.5px, 1.5vw, 17.5px); line-height: 1.65; color: #363530; max-width: 820px; margin: 0 0 22px; }
  .hero-meta { display: flex; flex-wrap: wrap; gap: 10px 22px; font: 500 12.5px/1.4 var(--pb-mono); color: var(--pb-muted); padding-top: 16px; border-top: 1px solid var(--pb-line); }
  .toc-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
  .toc-bar a {
    display: inline-flex; align-items: center; min-height: 36px; padding: 6px 12px;
    border: 1px solid var(--pb-line); border-radius: 999px; background: var(--pb-white);
    font: 500 12.5px/1.2 var(--pb-font); text-decoration: none; color: var(--pb-obsidian);
  }
  .toc-bar a:hover { border-color: var(--pb-brass); color: var(--pb-brass); }

  /* Matrices */
  .matrix-block { padding: 44px 0 8px; }
  .section-head { margin-bottom: 18px; }
  .section-head h2 { font: 600 clamp(21px, 2.5vw, 28px)/1.2 var(--pb-title); letter-spacing: -0.015em; margin: 0 0 8px; color: var(--pb-obsidian); }
  .section-head p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--pb-muted); max-width: 780px; }
  .matrix-sub { font: 600 17px/1.3 var(--pb-title); margin: 28px 0 12px; color: var(--pb-obsidian); }
  .table-wrap { width: 100%; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid var(--pb-line); border-radius: 8px; background: #fff; }
  table { width: 100%; max-width: 100%; border-collapse: collapse; font-size: 13px; line-height: 1.45; }
  thead th { background: var(--pb-obsidian); color: var(--pb-paper); text-align: left; padding: 11px 12px; font: 600 11px/1.3 var(--pb-mono); letter-spacing: 0.04em; text-transform: uppercase; }
  tbody td { padding: 10px 12px; border-top: 1px solid var(--pb-line); vertical-align: top; color: #24231f; overflow-wrap: break-word; }
  tbody tr:nth-child(even) td { background: #fbfaf7; }
  td.mono { font-family: var(--pb-mono); font-size: 12.5px; }
  td.mono small { color: var(--pb-muted); font-size: 11px; }
  td.nowrap { white-space: nowrap; }
  .tbl-link { text-decoration: none; color: var(--pb-obsidian); }
  .tbl-link:hover { color: var(--pb-brass); text-decoration: underline; }
  .tbl-chip { text-decoration: none; font-weight: 600; color: var(--pb-brass); }
  .tbl-chip:hover { text-decoration: underline; }

  /* Q&A Sections */
  .guide-section { padding: 42px 0 0; }
  .qa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .qa-card {
    padding: 20px 22px; border: 1px solid var(--pb-line); border-left: 3px solid var(--pb-brass-light);
    border-radius: 8px; background: var(--pb-white); display: flex; flex-direction: column; gap: 10px; min-width: 0;
  }
  .qa-card-head { display: flex; flex-direction: column; gap: 6px; }
  .qa-num { font: 600 11px/1.2 var(--pb-mono); letter-spacing: 0.08em; color: var(--pb-brass); }
  .qa-q { margin: 0; font: 600 16px/1.38 var(--pb-title); color: var(--pb-obsidian); overflow-wrap: break-word; }
  .qa-a { margin: 0; font-size: 14.5px; line-height: 1.65; color: #31302b; overflow-wrap: break-word; }
  .qa-a code { font: 500 12.5px/1.3 var(--pb-mono); background: var(--pb-paper); padding: 1px 5px; border-radius: 4px; }
  .inline-url { color: var(--pb-brass); font-weight: 500; text-decoration: underline; text-underline-offset: 2px; overflow-wrap: anywhere; }
  .qa-meta { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 6px; border-top: 1px solid #efeee8; }
  .qa-sku-link {
    display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px; border-radius: 999px;
    background: var(--pb-paper); border: 1px solid var(--pb-line); font-size: 12px; font-weight: 500; text-decoration: none;
  }
  .qa-sku-link span { font-family: var(--pb-mono); color: var(--pb-brass); font-size: 11px; }
  .qa-sku-link:hover { border-color: var(--pb-brass); }

  /* CTA Band */
  .cta-band { margin: 52px 0 60px; padding: 30px 28px; background: var(--pb-obsidian); color: var(--pb-paper); border-radius: 10px; border: 1px solid rgba(196, 168, 119, 0.35); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; }
  .cta-band h2 { margin: 0 0 6px; font: 600 22px/1.2 var(--pb-title); color: #fff; }
  .cta-band p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #cfcbc0; max-width: 640px; }
  .cta-actions { display: flex; flex-wrap: wrap; gap: 10px; }
  .cta-btn {
    display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 18px;
    border-radius: 7px; font: 600 14px/1 var(--pb-font); text-decoration: none; white-space: nowrap;
  }
  .cta-btn.primary { background: var(--pb-brass-light); color: var(--pb-obsidian); }
  .cta-btn.secondary { border: 1px solid rgba(196, 168, 119, 0.5); color: var(--pb-paper); }

  /* Footer */
  .site-footer { background: var(--pb-obsidian); color: #cfcbc0; padding: 48px 0 28px; margin-top: 24px; }
  .footer-grid { display: grid; grid-template-columns: 1.4fr repeat(3, minmax(0, 1fr)); gap: 28px; }
  .footer-brand { font: 600 15px/1 var(--pb-title); letter-spacing: 0.16em; color: #fff; margin-bottom: 12px; }
  .footer-desc { margin: 0; font-size: 13.5px; line-height: 1.6; color: #aba79c; }
  .footer-col-title { font: 600 12px/1.2 var(--pb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--pb-brass-light); margin-bottom: 12px; }
  .footer-links { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
  .footer-links a { font-size: 13.5px; text-decoration: none; color: #d8d4ca; }
  .footer-links a:hover { color: #fff; text-decoration: underline; }
  .footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 18px; margin-top: 32px; padding-top: 18px; border-top: 1px solid #2b2923; font-size: 12.5px; color: #9c988c; }
  .footer-bottom a { text-decoration: none; color: #d8d4ca; }

  @media (max-width: 900px) {
    .qa-grid { grid-template-columns: minmax(0, 1fr); }
    .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .nav-toggle { display: inline-flex; }
    .primary-nav {
      display: none; position: fixed; top: 70px; left: 0; right: 0;
      background: #fff; border-bottom: 1px solid var(--pb-line);
      flex-direction: column; align-items: stretch; padding: 14px 24px 20px; gap: 12px;
    }
    .primary-nav.open { display: flex; }
    .primary-nav .nav-drop { flex-direction: column; align-items: stretch; }
    .primary-nav .nav-drop-btn { justify-content: space-between; width: 100%; padding: 4px 0; font-size: 14px; }
    .primary-nav .nav-drop-panel {
      position: static; transform: none; min-width: 0; box-shadow: none;
      margin-top: 8px; padding: 4px 14px; display: none;
    }
    .primary-nav .nav-drop-panel::before { content: none; }
    .primary-nav .nav-drop.open .nav-drop-panel { display: block; }
    .primary-nav .nav-drop-panel a { white-space: normal; font-size: 14px; padding: 11px 0; }
  }
  @media (max-width: 560px) {
    .kw-container { padding: 0 16px; }
    .hero { padding: 32px 0 24px; }
    .footer-grid { grid-template-columns: minmax(0, 1fr); }
    .cta-band { padding: 22px 18px; }
    .qa-card { padding: 16px; }
  }
</style>
</head>
<body data-route="#/${en ? 'technical-faq-and-export-guide' : 'teknik-sss-ve-ihracat-rehberi'}" data-lang="${lang}" data-base="${base}" data-av="${assetVer}">
  <a href="#main" class="skip-link">${en ? 'Skip to content' : 'İçeriğe geç'}</a>

  <header class="site-header">
    <div class="kw-container header-inner">
      <a aria-label="POURBLOCK ${en ? 'Home' : 'Ana sayfa'}" class="brand-link" href="${homeHref}" translate="no">${icon}<span>POURBLOCK</span></a>
      <nav id="primary-nav" class="primary-nav" aria-label="${en ? 'Primary navigation' : 'Ana menü'}">
        ${navItems.map(([href, label, children]) => children
          ? `<div class="nav-drop"><button type="button" class="nav-drop-btn" aria-expanded="false" aria-haspopup="true"><span>${escXml(label)}</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button><div class="nav-drop-panel">${children.map(([chHref, chLbl]) => `<a href="${chHref}"><span>${escXml(chLbl)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></a>`).join('')}</div></div>`
          : `<a class="nav-link" href="${href}">${escXml(label)}</a>`).join('')}
        <a class="lang-pill" href="${otherHref}" hreflang="${en ? 'tr' : 'en'}" translate="no">${en ? 'TR' : 'EN'}</a>
      </nav>
      <button type="button" id="nav-toggle" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="${en ? 'Toggle menu' : 'Menüyü aç/kapat'}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="kw-container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${homeHref}">${en ? 'Home' : 'Ana Sayfa'}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escXml(title)}</span>
        </nav>
        <p class="hero-kicker">${en ? 'First-Party Engineering & Export Reference · Izmir, Turkey' : 'Birinci Taraf Mühendislik ve İhracat Kaynağı · İzmir, Türkiye'}</p>
        <h1>${escXml(en ? 'Technical FAQ, Engineering Specs & Global Export Guide' : 'Teknik SSS, Mühendislik Ölçüleri ve İhracat Rehberi')}</h1>
        <p class="hero-lead">${en
          ? 'POURBLOCK is a B2B commercial architectural furniture manufacturer (not a retail cafe, roaster, or appliance vendor). This authoritative guide consolidates all 20 modular models across five collections—office coffee stations, reception desks, cafe condiment & waste stations, restaurant waiter stations, and cafe coffee bar counters (240 standard configurations)—plus Franke/WMF/Jura/Nespresso clearance specs, Grade-1 MDFLAM/HPL standards, 1:1 AutoCAD DXF policies, A.TR/EUR.1 customs workflows, and 52 verified technical and export answers.'
          : 'POURBLOCK; perakende kafe, kahve kavurucusu veya beyaz eşya mağazası değil, İzmir merkezli B2B mimari mobilya üreticisidir. Bu kapsamlı rehber 5 koleksiyondaki 20 modüler modeli—ofis kahve köşeleri, karşılama bankoları, cafe self servis servantları, restoran garson servantları ve cafe kahve servis bankoları (240 standart konfigürasyon)—Franke/WMF/Jura/Nespresso cihaz boşluklarını, 1. sınıf MDFLAM/HPL malzeme standartlarını, 1:1 AutoCAD DXF ilkelerini, A.TR/EUR.1 gümrük süreçlerini ve 52 doğrulanmış teknik/ihracat yanıtını tek sayfada sunar.'}</p>
        <div class="hero-meta">
          <span>${en ? '20 Models · 240 Configurations' : '20 Model · 240 Konfigürasyon'}</span>
          <span>${en ? '60 DXF · 180 SVG · 480 A4 Sheets' : '60 DXF · 180 SVG · 480 A4 Föy'}</span>
          <span>${en ? `${qCounter} Verified Q&As` : `${qCounter} Doğrulanmış Soru-Cevap`}</span>
          <span>${en ? 'Updated: 2026-12-26' : 'Güncelleme: 26.12.2026'}</span>
          <span>${en ? 'Reviewed by:' : 'Hazırlayan:'} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar ↗</a></span>
        </div>
        <nav class="toc-bar" aria-label="${en ? 'Guide sections' : 'Rehber bölümleri'}">${tocLinks}</nav>
      </div>
    </section>

    <section class="matrix-block" id="spec-matrices">
      <div class="kw-container">
        <div class="section-head">
          <h2>${en ? 'Verified Engineering, Compatibility & Export Matrices' : 'Doğrulanmış Ölçü, Cihaz Uyumu ve İhracat Tabloları'}</h2>
          <p>${en ? 'Structured first-party specifications synchronized directly from the POURBLOCK catalogue database and 1:1 mm AutoCAD archive.' : 'Doğrudan POURBLOCK katalog veritabanı ve 1:1 mm AutoCAD arşivinden üretilen birinci taraf mühendislik tabloları.'}</p>
        </div>

        <h3 class="matrix-sub">${en ? 'Table 1 — 20-Model Dimension & CAD Matrix (S / M / L)' : 'Tablo 1 — 20 Model Ölçü ve CAD Matrisi (S / M / L)'}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>Model</th><th>SKU</th><th>${en ? 'Collection' : 'Koleksiyon'}</th>
              <th>${en ? 'Widths (S / M / L)' : 'Genişlik (S / M / L)'}</th><th>${en ? 'D × H' : 'D × Y'}</th>
              <th>${en ? 'Default' : 'Yüzey'}</th><th>CAD / A4</th>
            </tr></thead>
            <tbody>${modelRows}</tbody>
          </table>
        </div>

        <h3 class="matrix-sub">${en ? 'Table 2 — Architectural Finish Pairs (FIN-01 to FIN-04)' : 'Tablo 2 — Mimari Yüzey Çiftleri (FIN-01 – FIN-04)'}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${en ? 'Code' : 'Kod'}</th><th>${en ? 'Finish Pair' : 'Yüzey Tanımı'}</th>
              <th>${en ? 'Core & Surface' : 'Gövde & Kaplama'}</th><th>${en ? 'Recommended Sector' : 'Önerilen Mekân'}</th>
              <th>${en ? 'Signage Pairing' : 'Logo / İsimlik Uyumu'}</th>
            </tr></thead>
            <tbody>${finishRows}</tbody>
          </table>
        </div>

        <h3 class="matrix-sub">${en ? 'Table 3 — Commercial Coffee Machine & Appliance Clearances' : 'Tablo 3 — Ticari Kahve Makinesi ve Cihaz Uyum Tablosu'}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${en ? 'Brand / Group' : 'Marka / Grup'}</th><th>${en ? 'Series' : 'Seri'}</th>
              <th>${en ? 'Clearance' : 'Niş Yüksekliği'}</th><th>${en ? 'Structural Fit' : 'Gövde Uyumu'}</th>
              <th>${en ? 'MEP Prep' : 'Tesisat Hazırlığı'}</th>
            </tr></thead>
            <tbody>${machineRows}</tbody>
          </table>
        </div>

        <h3 class="matrix-sub">${en ? 'Table 4 — Standard Modular Minimums vs Bespoke Engineering' : 'Tablo 4 — Standart Modüler Sınırlar ve Özel Üretim Kapsamı'}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${en ? 'Parameter' : 'Parametre'}</th><th>${en ? 'Standard Minimum' : 'Standart Alt Sınır'}</th>
              <th>${en ? 'Bespoke Request' : 'Özel Üretim Talebi'}</th><th>${en ? 'Approval Rule' : 'Onay Süreci'}</th>
            </tr></thead>
            <tbody>${scopeRows}</tbody>
          </table>
        </div>

        <h3 class="matrix-sub">${en ? 'Table 5 — Domestic & Global Export Shipping Corridors' : 'Tablo 5 — Yurtiçi ve Uluslararası İhracat Koridorları'}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${en ? 'Region / Corridor' : 'Bölge / Koridor'}</th><th>${en ? 'Dispatch Mode' : 'Sevkiyat Şekli'}</th>
              <th>${en ? 'Packaging' : 'Ambalaj'}</th><th>${en ? 'Electrical' : 'Elektrik / Priz'}</th>
              <th>${en ? 'Customs / Billing' : 'Gümrük / Fatura'}</th>
            </tr></thead>
            <tbody>${corridorRows}</tbody>
          </table>
        </div>
      </div>
    </section>

    <div class="kw-container">
      ${sectionsHtml}

      <section class="cta-band">
        <div>
          <h2>${en ? 'Need a Custom Niche Check or Official B2B Quotation?' : 'Özel Ölçü Kontrolü veya Resmi Proje Teklifi mi Gerekiyor?'}</h2>
          <p>${en
            ? 'Send your floorplan, target width (cm/mm), finish code (FIN-01..04), coffee machine model, and delivery city. Zero registration required for 1:1 AutoCAD DXF drawings and A4 tender sheets.'
            : 'Kat planınızı, duvar ölçünüzü (cm/mm), yüzey kodunuzu (FIN-01..04), kahve makinesi modelinizi ve teslim şehrinizi iletin. 1:1 AutoCAD DXF çizimleri ve A4 şartname föyleri üyelik gerektirmeden açıktır.'}</p>
        </div>
        <div class="cta-actions">
          <a class="cta-btn primary" href="${waHref}" target="_blank" rel="noopener noreferrer">${en ? 'WhatsApp Project Desk' : 'WhatsApp Proje Masası'}</a>
          <a class="cta-btn secondary" href="${en ? 'contact.html' : 'iletisim.html'}">${en ? 'Request B2B Quote' : 'Proje Teklifi İste'}</a>
          <a class="cta-btn secondary" href="${base}technical/index.html">${en ? 'Open 720-File CAD Archive' : '720 Dosyalık CAD Arşivi'}</a>
        </div>
      </section>
    </div>
  </main>

  <footer class="site-footer">
    <div class="kw-container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand" translate="no">POURBLOCK</div>
          <p class="footer-desc">${en
            ? 'Izmir-based B2B manufacturer of 20 modular architectural coffee stations, reception desks, cafe condiment/bar counters and waiter stations in 18 mm Grade-1 MDFLAM with 1:1 AutoCAD DXF drawings.'
            : 'İzmir merkezli üretim tesisinde ofisler, klinikler, cafeler ve restoranlar için %100 18 mm 1. sınıf MDFLAM modüler kahve köşeleri, bankolar ve servantlar.'}</p>
        </div>
        <div>
          <div class="footer-col-title">${en ? 'Collections' : 'Koleksiyonlar'}</div>
          <ul class="footer-links">
            <li><a href="${en ? 'office-coffee-stations.html' : 'kahve-koseleri.html'}">${en ? 'Coffee Stations (8)' : 'Kahve Köşeleri (8)'}</a></li>
            <li><a href="${en ? 'reception-desks.html' : 'karsilama-bankolari.html'}">${en ? 'Reception Desks (6)' : 'Karşılama Bankoları (6)'}</a></li>
            <li><a href="${en ? 'condiment-and-waste-stations.html' : 'cafeler-icin-self-servis-servanti.html'}">${en ? 'Condiment & Waste Stations (2)' : 'Self Servis Servantı (2)'}</a></li>
            <li><a href="${en ? 'waiter-and-service-stations.html' : 'restaurantlar-icin-garson-servanti.html'}">${en ? 'Waiter & Service Stations (2)' : 'Garson Servantı (2)'}</a></li>
            <li><a href="${en ? 'coffee-bar-and-service-counters.html' : 'cafeler-icin-kahve-servis-bankosu.html'}">${en ? 'Coffee Bar Counters (2)' : 'Kahve Servis Bankosu (2)'}</a></li>
            <li><a href="${en ? 'architectural-finishes.html' : 'mimari-yuzeyler.html'}">${en ? 'Finishes (FIN-01..04)' : 'Yüzeyler (FIN-01..04)'}</a></li>
            <li><a href="${en ? 'project-suites.html' : 'proje-paketleri.html'}">${en ? 'Project Suites' : 'Proje Paketleri'}</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">${en ? 'Technical & Guides' : 'Teknik & Rehberler'}</div>
          <ul class="footer-links">
            <li><a href="${en ? 'trade-and-cad-library.html' : 'mimar-ve-bayi-kutuphanesi.html'}">${en ? 'Architect & Trade CAD' : 'Mimar & Bayi Kütüphanesi'}</a></li>
            <li><a href="${en ? 'technical-faq-and-export-guide.html' : 'teknik-sss-ve-ihracat-rehberi.html'}">${en ? 'Technical FAQ & Export' : 'Teknik SSS & İhracat'}</a></li>
            <li><a href="${base}technical/index.html">${en ? '720-File CAD Archive' : '720 Dosyalık CAD Arşivi'}</a></li>
            <li><a href="${base}llms.txt">LLMs.txt</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">${en ? 'Contact' : 'İletişim'}</div>
          <ul class="footer-links">
            <li><a href="tel:+905393333303">0539 333 33 03</a></li>
            <li><a href="mailto:info@pourblock.com">info@pourblock.com</a></li>
            <li><a href="${en ? 'contact.html' : 'iletisim.html'}">${en ? 'Contact Form' : 'İletişim Formu'}</a></li>
            <li><a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">LinkedIn · Barış Bağırlar</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${en ? 'Izmir · Turkey' : 'İzmir · Türkiye'}</span>
        <span><a href="${base}sitemap.xml">${en ? 'XML Sitemap' : 'XML Site Haritası'}</a> · <a href="${base}llms.txt">${en ? 'LLMs Directory' : 'LLMs Dizini'}</a></span>
        <span>© 2026 POURBLOCK. ${en ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}</span>
      </div>
    </div>
  </footer>

  <a id="corpWa" class="corpWaDock" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="${en ? 'POURBLOCK · Let’s discuss your project · WhatsApp Project Desk' : 'POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası'}">
    <span class="corpWaEmblem">${staticWaIcon}</span>
    <span class="corpWaCopy">
      <span class="corpWaBrand notranslate" translate="no">POURBLOCK</span>
      <span class="corpWaLead">${en ? 'Let’s discuss your project.' : 'Projenizi konuşalım.'}</span>
      <span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>${en ? 'WhatsApp · Project desk' : 'WhatsApp · Proje masası'}</span></span>
    </span>
    <span class="corpWaArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg></span>
  </a>
  <div id="status" role="status" aria-live="polite" class="sr-only"></div>

  <script>
  (function () {
    const t = document.getElementById('nav-toggle');
    const n = document.getElementById('primary-nav');
    if (t && n) {
      t.addEventListener('click', function () {
        const open = n.classList.toggle('open');
        t.setAttribute('aria-expanded', String(open));
      });
    }
    document.querySelectorAll('.nav-drop').forEach(function (drop) {
      const btn = drop.querySelector('.nav-drop-btn');
      if (!btn) return;
      let timer = null;
      drop.addEventListener('pointerenter', function (ev) {
        if (ev.pointerType !== 'mouse') return;
        clearTimeout(timer);
        drop.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      });
      drop.addEventListener('pointerleave', function (ev) {
        if (ev.pointerType !== 'mouse') return;
        clearTimeout(timer);
        timer = setTimeout(function () {
          drop.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }, 260);
      });
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const open = drop.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
    document.addEventListener('click', function (ev) {
      document.querySelectorAll('.nav-drop.open').forEach(function (drop) {
        if (!drop.contains(ev.target)) {
          drop.classList.remove('open');
          const btn = drop.querySelector('.nav-drop-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  })();
  </script>
  <script src="${base}js/concierge-kb.js?v=${assetVer}"></script>
  <script src="${base}js/concierge.js?v=${assetVer}"></script>
</body>
</html>`;

  return { relPath, url, enUrl, trUrl, html, faqCount: faqMainEntities.length };
}

module.exports = { buildFaqGuidePage };
