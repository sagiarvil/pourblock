// POURBLOCK 4/source/concierge-index.cjs
// Zero-dependency compile-time knowledge compiler for POURBLOCK — PROJECT TERMINAL // 01.
// Compiles verified catalogue geometry (data.json + copy.js + cad-specs.cjs), B2B FAQs (hubs.cjs),
// and 100+100 TR/EN engineering topics (llms-100.cjs) into:
//   1. site/js/concierge-kb.js         (client-side 0ms fuzzy NLP, niche/appliance math & CAD index)
//   2. source/concierge-grounding.json (server-side grounding DB for lead-server.py)

const fs = require('fs');
const path = require('path');
const { MODEL_CAD_SPECS } = require('./cad-specs.cjs');

const SKU_META = {
  'PB-RX-01': {
    cadStyle: 'rx_cantilever',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-CR-01',
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Konsol Çıkmalı Mimari Banko',
    badgeEn: 'Floating Overhang Reception Desk',
    tokens: ['cantilever', 'pbrx01', 'konsol', 'konsollu', 'ucan konsol', 'asili', 'floating', 'modern banko', 'executive', 'holding', 'plaza', 'yonetim', 'lobby', 'lobi', 'dual', 'cift kisilik', '2 kisilik', 'steel spine', 'celik karkas', 'danisma']
  },
  'PB-RX-02': {
    cadStyle: 'rx_clinica',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-TP-03',
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: true,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Çift Kademeli ADA / Hasta Kabul Bankosu',
    badgeEn: 'Dual-Level ADA Patient Reception',
    tokens: ['clinica', 'pure', 'pbrx02', 'clinic', 'klinik', 'klinik banko', 'medical', 'tip', 'poliklinik', 'dental', 'dis', 'estetik', 'hospital', 'hastane', 'seated', 'oturarak', 'oturarak kayit', 'wheelchair', 'engelli', 'engelsiz', 'tekerlekli sandalye', 'ada', 'dual height', 'cift kademeli', '75 cm', 'hasta kabul']
  },
  'PB-RX-03': {
    cadStyle: 'rx_kinetic_l',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-TP-01',
    operators: [2, 3],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: true,
    returnCm: 180,
    noUpperCab: true,
    badgeTr: '180 cm Yan Dönüşlü L Danışma Bankosu',
    badgeEn: 'L-Shaped Corner Return Reception',
    tokens: ['kinetic', 'pbrx03', 'corner', 'kose', 'kose banko', 'l-shape', 'l banko', 'l donuslu', 'donuslu', 'l-shaped', 'showroom', 'otomotiv', 'concierge', 'danisma', '3 kisilik', '2-3 staff', '180 cm donus', 'galeri']
  },
  'PB-RX-04': {
    cadStyle: 'rx_strata',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-TP-02',
    operators: [1, 1],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: '160 cm Kompakt Dikey Derzli Banko',
    badgeEn: '160 cm Compact Fluted Reception',
    tokens: ['strata', 'pbrx04', 'compact', 'kompakt', 'kompakt banko', 'kucuk banko', 'dar banko', 'dar giris', 'narrow lobby', 'law', 'hukuk', 'avukat', 'muhasebe', 'office', 'ofis', 'butik', 'fluted', 'citali', 'citali banko', 'derzli', 'cnc', 'privacy', 'tek kisilik', '160']
  },
  'PB-RX-05': {
    cadStyle: 'rx_monolith',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-TP-01',
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: '3000K COB LED Halo · Traverten Prestij',
    badgeEn: '3000K COB LED Halo · Travertine Lobby',
    tokens: ['monolith', 'monolit', 'pbrx05', 'travertine', 'traverten', 'traverten banko', 'ledli banko', 'isikli banko', 'stone', 'tas dokulu', 'hotel', 'otel', 'butik otel', 'vip', 'galeri', 'halo led', 'cob led', 'smoked oak', 'fume mese', 'prestij', 'lobi', 'sik', 'showroom', 'misafir karsilama', 'prestijli']
  },
  'PB-RX-06': {
    cadStyle: 'rx_dual_plaza',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-HT-01',
    operators: [2, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Çift Operatörlü (2 Kişilik) Plaza Bankosu',
    badgeEn: 'Twin-Workstation (2-Staff) Plaza Desk',
    tokens: ['dual', 'plaza', 'pbrx06', 'twin', 'cift operator', 'iki kisilik', '2 kisilik', 'cift kisilik', 'iki personel', '2 personel', 'glass', 'cam etejer', 'tempered glass', 'kule', 'atrium', 'tower', 'high traffic', 'yogun giris', 'two person', 'dual staff']
  },
  'PB-TP-01': {
    cadStyle: 'portal_cooler',
    applianceBayHeightMm: 620,
    coolerBayMm: '520×840',
    pairSku: 'PB-RX-05',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: true,
    coolerWidthCm: 60,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    badgeTr: 'Soğutucu & Damacana Yuvalı',
    badgeEn: 'Cooler & Bottled Water Bay',
    tokens: ['nova', 'portal', 'pbtp01', 'flagship', 'cooler', 'mini buzdolabi', 'buzdolabi', 'sogutucu', 'damacana', 'sebil', 'milk fridge', 'sut sogutucu', 'fincan vitrini', 'pirinc nis', 'brass', 'office', 'ofis', 'plaza', 'pantry', 'tesisatsiz', 'chute', 'calisanlar', 'personel', 'ofis mutfagi', 'cay kahve', 'bekleme alani', 'waiting room', 'breakroom', 'lounge']
  },
  'PB-TP-02': {
    cadStyle: 'fluted_portal',
    applianceBayHeightMm: 640,
    coolerBayMm: '500×820',
    pairSku: 'PB-RX-04',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: true,
    coolerWidthCm: 60,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    badgeTr: 'Dikey Çıtalı Mimari Yan Panel',
    badgeEn: 'Fluted Architectural End Panels',
    tokens: ['monte', 'linea', 'pbtp02', 'cooler', 'mini buzdolabi', 'sogutucu', 'carboy', 'damacana', '19l', 'tesisatsiz', 'no plumbing', 'executive', 'yonetici', 'vip', 'fluted', 'citali', 'derzli', 'ofis', 'plaza']
  },
  'PB-TP-03': {
    cadStyle: 'clinical_enclosed',
    applianceBayHeightMm: 580,
    coolerBayMm: '480×800',
    pairSku: 'PB-RX-02',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    badgeTr: '55 cm Dar Derinlik · Klinik Hijyen',
    badgeEn: '55 cm Slim Depth · Clinical Hygiene',
    tokens: ['zenith', 'pbtp03', 'clinic', 'klinik', 'medical', 'dental', 'dis', 'hastane', 'poliklinik', 'muayenehane', 'estetik', 'hygienic', 'hijyen', 'hijyenik', 'enclosed', 'kapali', 'tam kapali', 'acik rafsiz', 'toz tutmayan', 'dust free', 'push open', 'bas ac', 'atik halkasi', 'waste ring', 'tesisatsiz', 'dar']
  },
  'PB-KS-01': {
    cadStyle: 'kiosk_tower',
    applianceBayHeightMm: 680,
    coolerBayMm: '540×850',
    pairSku: 'PB-RX-04',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    badgeTr: 'Self-Servis Kompakt Kiosk',
    badgeEn: 'Self-Service Commercial Kiosk',
    tokens: ['coffee point', 'kiosk', 'pbks01', 'vending', 'otomat', 'self service', 'self servis', 'cup dispenser', 'bardak', 'bardak dispenseri', 'kilitli', 'locked', '19l', 'damacana', 'avm', 'mall', 'universite', 'kampus', 'airport', 'havalimani', 'fuar', 'franke', 'wmf', 'kompakt', 'tesisatsiz']
  },
  'PB-KS-02': {
    cadStyle: 'glazed_cabinet',
    applianceBayHeightMm: 520,
    coolerBayMm: '420×780',
    pairSku: 'PB-RX-04',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    badgeTr: 'En Kompakt (106 cm) · Cam Vitrinli',
    badgeEn: 'Ultra-Compact (106 cm) · Glazed Showcase',
    tokens: ['vitrina', 'gola', 'pbks02', 'shallow', 'sig', 'dar', 'en dar', 'narrow', '48 cm derinlik', '106', '106 cm', 'kucuk', 'smoked glass', 'fume cam', 'cam', 'vitrinli', 'glazed', 'slim', 'yonetici odasi', 'mimarlik ofisi', 'ajans', 'studio', 'tesisatsiz']
  },
  'PB-IS-01': {
    cadStyle: 'island_bridge',
    applianceBayHeightMm: 950,
    coolerBayMm: '600×860 (Çift)',
    pairSku: 'PB-RX-05',
    operators: [0, 0],
    plumbingFree: false,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: true,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: '360° Işık Köprülü Kahve Adası',
    badgeEn: '360° Island Bar with Light Bridge',
    tokens: ['atrium', 'pbis01', 'island', 'ada', 'orta', 'orta alan', '360', 'serbest duran', 'freestanding', 'isik koprulu', 'light bridge', 'canopy', 'showroom', 'otel', 'acik ofis', 'coworking', 'barista', 'fuar']
  },
  'PB-CR-01': {
    cadStyle: 'credenza_shelf',
    applianceBayHeightMm: 560,
    coolerBayMm: '410×740',
    pairSku: 'PB-RX-01',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: '46 cm İnce Toplantı & Hukuk Konsolu',
    badgeEn: '46 cm Slim Boardroom Console',
    tokens: ['credenza', 'pbcr01', 'konsol', 'bookcase', 'kitaplik', 'kitaplikli', 'boardroom', 'toplanti', 'toplanti odasi', 'meeting', 'hukuk', 'makam', 'ceo', 'ince', '46 cm derinlik', 'en sig', 'dar koridor', 'tesisatsiz']
  },
  'PB-HT-01': {
    cadStyle: 'low_counter',
    applianceBayHeightMm: 1400,
    coolerBayMm: '600×860 (Çift)',
    pairSku: 'PB-RX-06',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Yüksek Kapasiteli Fabrika & Ar-Ge Bankosu',
    badgeEn: 'High-Volume Industrial Refreshment Counter',
    tokens: ['endustri', 'industry', 'pbht01', 'industrial', 'fabrika', 'factory', 'uretim', 'lojistik', 'yemekhane', 'mola', 'kalabalik', 'yogun', 'cay kazani', 'tea urn', 'arge', 'high volume', 'ust dolapsiz', '380 cm']
  }
};

const FINISH_PALETTE = {
  'FIN-01': { primary: '#C9B99F', secondary: '#6F533B', tokens: ['fin01', 'fin-01', 'kum', 'beji', 'bej', 'dogal ceviz', 'sand', 'walnut', 'beige', 'acik ahsap'] },
  'FIN-02': { primary: '#252724', secondary: '#593E2B', tokens: ['fin02', 'fin-02', 'antrasit', 'koyu', 'siyah', 'amerikan ceviz', 'anthracite', 'dark', 'charcoal', 'black'] },
  'FIN-03': { primary: '#ECEAE2', secondary: '#C7B090', tokens: ['fin03', 'fin-03', 'beyaz', 'alabaster', 'iskandinav', 'mese', 'white', 'nordic', 'oak', 'steril'] },
  'FIN-04': { primary: '#B7AD9D', secondary: '#3C342D', tokens: ['fin04', 'fin-04', 'traverten', 'tas', 'mermer', 'fume mese', 'travertine', 'stone', 'smoked oak'] }
};

const CONTEXT_PROFILES = {
  home: {
    overTr: 'PROJECT TERMINAL · 01',
    ctaTr: 'Projenizi konuşalım.',
    overEn: 'PROJECT TERMINAL · 01',
    ctaEn: 'Let’s discuss your project.',
    welcomeTr: 'Duvar ölçünüzü (**ör. 175 cm boşluk**), mekân tipini (**ofis, klinik, lobi**), cihaz yüksekliğini (**ör. 58 cm Franke**) veya teknik sorunuzu yazın. Yerel motor harf hatası yapsanız da milisaniyeler içinde çözümler.',
    welcomeEn: 'Enter your wall clearance (**e.g. 175 cm niche**), space typology (**office, clinic, lobby**), machine height (**e.g. 58 cm Franke**) or technical question. Resolved locally in <2 ms at zero API cost.'
  },
  coffee: {
    overTr: 'KAHVE İSTASYONLARI · 8 MODEL',
    ctaTr: 'Ölçünüze uygun üniteyi bulun.',
    overEn: 'COFFEE STATIONS · 8 MODELS',
    ctaEn: 'Match your coffee station.',
    welcomeTr: '8 modüler kahve istasyonu (**106 cm – 380 cm**) aktif. Niş genişliğinizi, cihaz yüksekliğinizi veya tesisat/soğutucu sorunuzu girin.',
    welcomeEn: '8 modular coffee stations (**106 cm – 380 cm**) active. Enter your niche width, machine height or utility/cooler question.'
  },
  reception: {
    overTr: 'KARŞILAMA BANKOLARI · 6 MODEL',
    ctaTr: 'Lobi ölçünüze göre banko seçin.',
    overEn: 'RECEPTION DESKS · 6 MODELS',
    ctaEn: 'Specify reception joinery.',
    welcomeTr: '6 kurumsal karşılama ve hasta kabul bankosu (**160 cm – 360 cm**) aktif. Personel sayısını veya lobi genişliğini yazın.',
    welcomeEn: '6 architectural reception desks (**160 cm – 360 cm**) active. Specify operator count or lobby width.'
  },
  product: {
    overTr: 'AKTİF MODEL KİLİTLİ',
    ctaTr: 'Bu model için teklif & CAD.',
    overEn: 'ACTIVE SKU LOCKED',
    ctaEn: 'Specify & quote this model.',
    welcomeTr: 'İncelediğiniz model terminale kilitlendi. Boyut (**S/M/L**) ve yüzey (**FIN-01..04**) değiştirebilir, **1:1 AutoCAD DXF** indirebilir veya teknik soru sorabilirsiniz.',
    welcomeEn: 'Active model locked into terminal. Switch **S/M/L** width and **FIN-01..04** finish, download **1:1 AutoCAD DXF**, or ask technical questions.'
  },
  finishes: {
    overTr: 'YÜZEY KÜTÜPHANESİ · FIN 01–04',
    ctaTr: 'Numune ve malzeme masası.',
    overEn: 'SURFACE LIBRARY · FIN 01–04',
    ctaEn: 'Request surface samples.',
    welcomeTr: '%100 18 mm 1. sınıf MDFLAM gövde ve 4 standart yüzey çifti (**FIN-01..FIN-04**). Mimarlık ofisleri için fiziksel numune kutusu talep edebilirsiniz.',
    welcomeEn: '100% 18 mm Grade-1 MDFLAM across 4 curated finish pairs (**FIN-01..FIN-04**). Request a physical architectural sample box.'
  },
  technical: {
    overTr: '504 DOSYA · DXF / SVG / A4',
    ctaTr: 'Teknik ekibe danışın.',
    overEn: '504 FILES · DXF / SVG / A4',
    ctaEn: 'Consult project engineering.',
    welcomeTr: 'Üyeliksiz **42 adet 1:1 mm AutoCAD R2000 DXF**, **126 SVG** ve **336 A4 Teknik Şartname** föyü hazır. Model kodu veya teknik tolerans sorabilirsiniz.',
    welcomeEn: 'Open access to **42 1:1 mm AutoCAD R2000 DXFs**, **126 SVGs** and **336 A4 Spec Sheets**. Query any SKU or installation tolerance.'
  }
};

const PHONETIC_FIXES = {
  otoket: 'autocad', otocad: 'autocad', otokad: 'autocad', dwg: 'dxf',
  cizmi: 'cizim', cizimi: 'cizim', karsilma: 'karsilama', karislama: 'karsilama',
  bnksu: 'bankosu', bnko: 'banko', resepsion: 'resepsiyon', khve: 'kahve',
  kahev: 'kahve', kosei: 'kosesi', antrasid: 'antrasit', antrazit: 'antrasit',
  travertn: 'traverten', trverten: 'traverten', monolit: 'monolith',
  tesisad: 'tesisat', lazm: 'lazim', buzdolbi: 'buzdolabi', damacna: 'damacana',
  fiat: 'fiyat', fyat: 'fiyat', ucret: 'fiyat', naklye: 'nakliye',
  montj: 'montaj', sartnme: 'sartname', sigarmi: 'sigar', buzdolb: 'buzdolabi',
  akrlik: 'akrilik', kompkt: 'kompakt', lamnat: 'laminat', baylik: 'bayilik',
  distrubutor: 'distributor', ihracd: 'ihracat', ihracatci: 'ihracat',
  gumrk: 'gumruk', isknto: 'iskonto', indrm: 'indirim', proframa: 'proforma',
  efatra: 'efatura', katlog: 'katalog', asansr: 'asansor', engeli: 'engelli',
  mikrodolga: 'mikrodalga', bulask: 'bulasik', frnke: 'franke', nespreso: 'nespresso'
};

const TR_FOLD_MAP = {
  'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i',
  'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u'
};

function foldCompilerText(raw) {
  const s = String(raw || '');
  let out = '';
  for (let i = 0; i < s.length; i++) out += TR_FOLD_MAP[s[i]] || s[i].toLowerCase();
  return out.replace(/[^a-z0-9+\-\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const QA_MACROS = [
  ['$0', 'https://wa.me/905393333303'],
  ['$1', 'https://pourblock.com/tr/kahve-koseleri.html'],
  ['$2', 'https://pourblock.com/tr/karsilama-bankolari.html'],
  ['$3', 'https://pourblock.com/tr/mimari-yuzeyler.html'],
  ['$4', 'https://pourblock.com/tr/#/tum-modeller'],
  ['$5', 'https://pourblock.com/tr/proje-paketleri.html'],
  ['$6', 'https://pourblock.com/tr/mimar-ve-bayi-kutuphanesi.html'],
  ['$7', 'https://pourblock.com/office-coffee-stations.html'],
  ['$8', 'https://pourblock.com/reception-desks.html'],
  ['$9', 'https://pourblock.com/architectural-finishes.html'],
  ['$A', 'https://pourblock.com/#/all-models'],
  ['$B', 'https://pourblock.com/project-suites.html'],
  ['$C', 'https://pourblock.com/trade-and-cad-library.html'],
  ['$D', 'POURBLOCK Kurumsal Proje Masası'],
  ['$E', 'the POURBLOCK Corporate Project Desk'],
  ['$F', 'Modellerimizi `$1` adresinden inceleyebilir, '],
  ['$G', 'Modellerimizi `$1` sayfasında inceleyebilir, '],
  ['$H', 'Modellerimizi `$2` sayfasında inceleyebilir, '],
  ['$I', 'Modellerimizi `$2` adresinde görebilir, '],
  ['$J', 'Güncel modellerimizi `$2` adresinde görebilir, '],
  ['$K', 'Malzeme alternatiflerimizi `$3` bölümünde inceleyebilir, '],
  ['$L', 'Paket seçeneklerimizi `$5` adresinden inceleyebilir, '],
  ['$M', 'Başvuru için `$6` sayfasını inceleyebilir veya doğrudan $D ile görüşmek için mesaj atabilirsiniz: $0'],
  ['$N', 'Projenize özel ihracat planlaması ve fiyat teklifi için doğrudan $D ile iletişime geçebilirsiniz: $0'],
  ['$O', 'Explore modular base designs at `$7` or message us directly for a B2B quote in this exact footprint and specification: $0'],
  ['$P', 'Browse our architectural desk collection at `$8` or message us directly for a tailored B2B project quote: $0'],
  ['$Q', 'Compare our architectural finish palettes at `$9` or message us to select the optimal surface grade for your project: $0'],
  ['$R', 'Inspect curated bundles at `$B` or message us directly for consolidated suite pricing: $0'],
  ['$S', 'Review our partnership resources at `$C` or message $E directly to connect: $0'],
  ['$T', 'Contact $E directly for tailored export logistics planning and a formal EUR/USD quotation: $0']
];

function compressWithMacros(str) {
  let out = String(str || '');
  // Apply URL/entity macros first ($0..$E), then compound sentence macros ($F..$T)
  for (let i = 0; i < 15; i++) {
    out = out.split(QA_MACROS[i][1]).join(QA_MACROS[i][0]);
  }
  for (let i = 15; i < QA_MACROS.length; i++) {
    out = out.split(QA_MACROS[i][1]).join(QA_MACROS[i][0]);
  }
  return out;
}

function extractExtraSearchTokens(primaryQ, variants, keywords) {
  const baseSet = new Set(foldCompilerText(primaryQ).split(' ').filter(Boolean));
  const extra = [];
  const seen = new Set(baseSet);
  const combined = [...(variants || []), ...(keywords || [])].join(' ');
  for (const tok of foldCompilerText(combined).split(' ')) {
    if (tok.length >= 2 && !seen.has(tok)) {
      seen.add(tok);
      extra.push(tok);
    }
  }
  return extra.join(' ');
}

function loadCompiledB2bQa(outSourceDir, finishes) {
  const libPath = path.join(outSourceDir, 'b2b-qa-library.json');
  if (!fs.existsSync(libPath)) {
    return { categories: [], macros: QA_MACROS, compactEntries: [], fullEntries: [] };
  }
  const raw = JSON.parse(fs.readFileSync(libPath, 'utf8'));
  const finCodes = finishes.map((f) => f.code);
  const sizeMap = { S: 0, M: 1, L: 2 };

  const compactEntries = (raw.entries || []).map((e) => {
    const escBit = e.escalate ? 1 : 0;
    const szBits = (sizeMap[e.preferSize] !== undefined ? sizeMap[e.preferSize] : 1) << 1;
    const finIdx = e.preferFinish ? finCodes.indexOf(e.preferFinish) : -1;
    return [
      e.id,
      e.section,
      compressWithMacros(e.qTr),
      compressWithMacros(e.qEn),
      extractExtraSearchTokens(e.qTr, e.variantsTr, e.keywordsTr),
      extractExtraSearchTokens(e.qEn, e.variantsEn, e.keywordsEn),
      compressWithMacros(e.aTr),
      compressWithMacros(e.aEn),
      (e.suggestSkus || []).join(','),
      escBit | szBits,
      finIdx
    ];
  });

  return {
    categories: raw.categories || [],
    macros: QA_MACROS,
    compactEntries,
    fullEntries: raw.entries || []
  };
}

const KNOWLEDGE_TOPICS = [
  {
    id: 'UTIL-PLUMBING',
    keywords: ['su tesisati', 'tesisat', 'tesisatsiz', 'gider', 'sebeke', 'boru', 'musluk', 'plumbing', 'water line', 'drain', 'mains water', 'piping'],
    titleTr: 'SU TESİSATI & TAK-ÇALIŞTIR KURGU',
    titleEn: 'PLUMBING & PLUG-AND-PLAY PROTOCOL',
    answerTr: 'POURBLOCK kahve istasyonları (ada kurgulu Atrium hariç) standart olarak **sabit su ve gider tesisatı gerektirmez** (fişe tak-çalıştır). Alt dolapta **19L damacana / pompa bölmesi** veya soğutucu yuvası hazırdır. Şebeke suyu ve gideri olan şantiyelerde arka servis boşluğundan doğrudan şebeke bağlantısı da yapılabilir.',
    answerEn: 'Seven of eight POURBLOCK coffee stations operate **plumbing-free (plug-and-play)** as standard via concealed **19L bottle/pump** or cooler bays. Rear service cavities also allow optional mains water/drainage connection.',
    suggestSkus: ['PB-TP-01', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'UTIL-FRIDGE-COOLER',
    keywords: ['mini buzdolabi', 'buzdolabi', 'sut sogutucu', 'sogutucu', 'sebil', 'damacana', 'ice maker', 'fridge', 'refrigerator', 'milk cooler', 'water dispenser', 'bottled'],
    titleTr: 'MİNİ BUZDOLABI, SOĞUTUCU & DAMACANA YUVASI',
    titleEn: 'UNDER-COUNTER FRIDGE, COOLER & BOTTLE BAY',
    answerTr: '**Nova Portal (PB-TP-01)** ve **Monte Linea (PB-TP-02)** modellerinde havalandırma menfezli **600 mm standart tezgâh altı soğutucu yuvası** (cihaz hariç) yer alır; **Zenith (PB-TP-03)** ve **Coffee Point (PB-KS-01)** gizli 19L damacana/hazne bölmesi sunar.',
    answerEn: '**Nova Portal (PB-TP-01)** and **Monte Linea (PB-TP-02)** integrate a ventilated **600 mm under-counter commercial mini-cooler bay** (appliance excluded), while **Zenith (PB-TP-03)** and **Coffee Point (PB-KS-01)** house concealed 19L bottle/tank bays.',
    suggestSkus: ['PB-TP-01', 'PB-TP-02'],
    escalate: false
  },
  {
    id: 'UTIL-STEAM-MOISTURE',
    keywords: ['buhar', 'nem', 'sisme', 'su dokulurse', 'dayanikli', 'kabarma', 'islak', 'steam', 'moisture', 'swelling', 'waterproof', 'spill'],
    titleTr: 'BUHAR, NEM & SIVI DAYANIM DİSİPLİNİ',
    titleEn: 'STEAM, MOISTURE & SPILL PROTECTION',
    answerTr: 'Tüm gövdeler **%100 18 mm 1. sınıf yüksek yoğunluklu MDFLAM**, kenarlar poliüretan tutkallı **2 mm darbe/nem bariyerli ABS bant**, ıslak hazırlık tezgâhları ise **38 mm neme ve ısıya dayanıklı HPL** olarak üretilir. Cihaz nişi yüksekliği (**520–680 mm**) buhar tahliyesine uygundur.',
    answerEn: 'Carcasses use **100% 18 mm Grade-1 MDFLAM** sealed with polyurethane-bonded **2 mm moisture-barrier ABS edging** and **38 mm HPL worktops**. Bay clearances (**520–680 mm H**) prevent steam condensation build-up.',
    suggestSkus: ['PB-TP-02', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'UTIL-ELECTRICAL-CABLE',
    keywords: ['elektrik', 'priz', 'sigorta', 'amper', 'watt', 'kablo', 'led', 'aydinlatma', 'trafo', 'monitor', 'electrical', 'power', 'socket', 'circuit', 'cable', 'grommet', 'lighting'],
    titleTr: 'ELEKTRİK YÜKÜ, KABLO GİZLEME & 3000K COB LED',
    titleEn: 'ELECTRICAL LOAD, CABLE SPINE & 3000K COB LED',
    answerTr: 'Tüm ünitelerde **3000K sıcak beyaz COB LED** aydınlatma ve gizli kablo kanalı standarttır. Standart makineler için müstakil **230V topraklı 16A hat** önerilir. Bankolarda monitör ve POS kabloları gizli yatay kablo tavasından zemin buatına görünmeden iner.',
    answerEn: 'Integrated **3000K warm white COB LED** lighting and concealed cable raceways are standard. A dedicated **230V grounded 16A circuit** is recommended for coffee stations. Reception desks route monitor/POS cables through internal troughs to floor boxes.',
    suggestSkus: ['PB-RX-05', 'PB-TP-01'],
    escalate: false
  },
  {
    id: 'LOG-ELEVATOR-MODULAR',
    keywords: ['asansor', 'asansore', 'kapidan', 'kac parca', 'tasima', 'dar merdiven', 'kat', 'elevator', 'lift', 'doorway', 'pieces', 'modular blocks', 'staircase'],
    titleTr: 'ASANSÖR & KAPI GEÇİŞİ (MODÜLER BLOK SEVKİYAT)',
    titleEn: 'ELEVATOR & DOORWAY ACCESS (MODULAR BLOCKS)',
    answerTr: 'Büyük genişlikli banko ve kahve üniteleri (**240–380 cm**) tek parça kütle yerine standart **80–90 cm bina kapıları ve yük asansörlerinden rahatça geçen modüler alt gruplar (knock-down)** hâlinde sevk edilip katta birleştirilir.',
    answerEn: 'Wide desks and coffee stations (**240–380 cm**) ship in **modular knock-down sub-assemblies** engineered to clear standard **80–90 cm doorways and freight elevators**, locking cleanly together on-site.',
    suggestSkus: ['PB-RX-06', 'PB-TP-01'],
    escalate: false
  },
  {
    id: 'INST-ASSEMBLY-FLOOR',
    keywords: ['montaj', 'kurulum', 'terazi', 'egri zemin', 'duvara sabitleme', 'ayak', 'assembly', 'installation', 'leveling', 'uneven floor', 'anchoring'],
    titleTr: 'SAHA MONTAJI, TERAZİ AYAKLARI & SABİTLEME',
    titleEn: 'SITE ASSEMBLY, LEVELING PLINTH & ANCHORING',
    answerTr: 'İzmir atölyemizde ön üretimi tamamlanan modüller sahada kesim/toz olmadan hızla kurulur; alt bazadaki gizli terazi ayar ayakları zemin eğimini dengeler ve yüksek kahve modüllerinde devrilme önleyici duvar ankraj noktası bulunur.',
    answerEn: 'Factory-prepared modules assemble cleanly on-site with minimal dust; concealed plinth levelers handle floor variation and tall coffee stations include anti-tip wall anchor brackets.',
    suggestSkus: ['PB-TP-01', 'PB-RX-01'],
    escalate: false
  },
  {
    id: 'OPS-WASTE-CUPS',
    keywords: ['cop', 'atik', 'posa', 'bardak', 'dispanser', 'pecete', 'temizlik', 'waste', 'trash', 'chute', 'grounds', 'cup dispenser'],
    titleTr: 'GİZLİ ÇÖP ATIK KAPAĞI & BARDAK DİSPANSERİ',
    titleEn: 'CONCEALED WASTE CHUTE & CUP ORGANIZATION',
    answerTr: '**Zenith (PB-TP-03)** gömme atık halkası, **Coffee Point (PB-KS-01)** ise **3 × Ø124 mm** dikey bardak dispenseri ve kilitli atık/su haznesi bölmesi içerir.',
    answerEn: '**Zenith (PB-TP-03)** includes a recessed countertop waste ring, while **Coffee Point (PB-KS-01)** integrates **3 × Ø124 mm** cup dispensers and lockable water/waste storage.',
    suggestSkus: ['PB-TP-03', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'CLINIC-ADA-HYGIENE',
    keywords: ['engelli', 'tekerlekli sandalye', 'ada', 'dezenfektan', 'alkol', 'steril', 'hijyenik', 'wheelchair', 'accessible', 'disinfectant', 'hygiene'],
    titleTr: 'ENGELLİ (ADA) ERİŞİMİ & KLİNİK DEZENFEKSİYON',
    titleEn: 'ADA WHEELCHAIR ACCESS & CLINICAL HYGIENE',
    answerTr: '**Clinica Pure (PB-RX-02)** hasta kabul bankosu **750 mm oturarak/tekerlekli sandalye erişimine uygun** kayıt kanadına sahiptir. **FIN-03 (Alabaster Beyaz & İskandinav Meşe)** dezenfektan silimine uygun mat yüzeyiyle sağlık yapılarında tercih edilir.',
    answerEn: '**Clinica Pure (PB-RX-02)** pairs a 1100 mm standing desk with a **750 mm seated / wheelchair-accessible bay**. **FIN-03 (Alabaster White & Nordic Oak)** withstands routine clinical sanitization.',
    suggestSkus: ['PB-RX-02', 'PB-TP-03'],
    escalate: false
  },
  {
    id: 'MAT-CARCASS-LOGO',
    keywords: ['malzeme', 'mdf', 'mdflam', 'sunta', 'suntalam', 'mentese', 'ray', 'frenli', 'logo', 'isimlik', 'tabela', 'samet', 'material', 'carcass', 'hardware', 'hinge', 'branding', 'nameplate'],
    titleTr: '18 MM 1. SINIF MDFLAM, DONANIM & KURUMSAL LOGO',
    titleEn: '18 MM GRADE-1 MDFLAM, HARDWARE & LOGO',
    answerTr: 'POURBLOCK üretiminde **kesinlikle suntalam kullanılmaz**. Tüm gövdeler **%100 18 mm (gönye birleşimlerde 36 mm) 1. sınıf MDFLAM**, **2 mm ABS kenar bandı**, **38 mm HPL tezgâh** ve **Samet** frenli ray/menteşe donanımıyla üretilir. Ön cepheye kurumsal logo/isimlik eklenebilir.',
    answerEn: '**Zero particleboard**: fabricated exclusively from **100% 18 mm (36 mm mitred) Grade-1 MDFLAM**, **2 mm ABS edging**, **38 mm HPL worktops**, and **Samet** soft-close hardware, with optional front-fascia corporate logo preparation.',
    suggestSkus: ['PB-RX-05', 'PB-TP-02'],
    escalate: false
  },
  {
    id: 'MAT-SAMPLES',
    keywords: ['numune', 'kartela', 'renk ornegi', 'malzeme kutusu', 'sample', 'swatch', 'finish box', 'material sample'],
    titleTr: 'YÜZEY KARTELASI & NUMUNE TALEBİ (FIN 01–04)',
    titleEn: 'ARCHITECTURAL SURFACE SAMPLES (FIN 01–04)',
    answerTr: 'Mimarlık ofisleri ve kurumsal satınalma ekipleri için **FIN-01, FIN-02, FIN-03 ve FIN-04** yüzey numunesi talebinizi aşağıdaki aktarım panelinden veya iletişim sayfamızdan doğrudan Proje Masamıza iletebilirsiniz.',
    answerEn: 'Architectural studios and procurement teams can request **FIN-01 through FIN-04** finish samples directly via the Project Desk dispatch bar below.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'CAD-DXF-ARCHIVE',
    keywords: ['autocad', 'dxf', 'dwg', 'cizim', 'cad', 'sartname', 'teknik foy', 'a4', 'svg', 'bim', 'revit', 'sketchup', 'drawing', 'spec sheet', 'datasheet'],
    titleTr: '1:1 MM AUTOCAD DXF & A4 TEKNİK ŞARTNAME ARŞİVİ',
    titleEn: '1:1 MM AUTOCAD DXF & A4 SPECIFICATION LIBRARY',
    answerTr: '14 modelin tamamı için üyeliksiz **42 adet gerçek 1:1 mm AutoCAD R2000 (.DXF)**, **126 ortografik SVG** ve **336 adet tek sayfa A4 Teknik Şartname föyü** hazırdır. Aşağıdaki model kartından **1:1 DXF İndir** veya **A4 Şartname** tuşuna basarak hemen erişebilirsiniz.',
    answerEn: 'Open, login-free access to **42 true-scale 1:1 mm AutoCAD R2000 (.DXF)** blocks, **126 orthographic SVGs** and **336 printable A4 Spec Sheets**. Use **1:1 DXF** or **A4 Spec** on any card below.',
    suggestSkus: ['PB-TP-01', 'PB-RX-05'],
    escalate: false
  },
  {
    id: 'LOG-EXPORT-DELIVERY',
    keywords: ['teslim', 'teslimat', 'termin', 'kac gun', 'nakliye', 'kargo', 'avrupa', 'almanya', 'ingiltere', 'hollanda', 'fransa', 'ihracat', 'gumruk', 'euro', 'fatura', 'shipping', 'delivery', 'lead time', 'europe', 'germany', 'frankfurt', 'munich', 'uk', 'london', 'export', 'customs', 'invoice'],
    titleTr: 'ÜRETİM TERMİNİ, TÜRKİYE & AVRUPA SEVKİYATI',
    titleEn: 'LEAD TIME, TURKEY & EUROPEAN LOGISTICS',
    answerTr: 'POURBLOCK İzmir üretim merkezinden **Türkiye geneli ve Avrupa** kurumsal projelerine modüler alt gruplar (knock-down) hâlinde sevkiyat yapar. Üretim takvimi, sandıklama ve navlun planı sipariş adedi ile teslim şehrine göre Proje Masası tarafından kesinleştirilir.',
    answerEn: 'POURBLOCK manufactures in Izmir, Turkey and ships commercial millwork across **Turkey and Europe** in modular knock-down assemblies. Exact crating, production schedule and freight quote are confirmed per order volume and destination city.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'COMM-TRADE-PARTNER',
    keywords: ['bayilik', 'bayi', 'mimar indirimi', 'is birligi', 'yuklenici', 'muteahhit', 'ihale', 'oem', 'dealer', 'distributor', 'architect trade', 'contractor', 'tender', 'partnership'],
    titleTr: 'MİMAR, YÜKLENİCİ & BAYİ PROJE İŞ BİRLİĞİ',
    titleEn: 'ARCHITECT, CONTRACTOR & TRADE PARTNERSHIP',
    answerTr: 'Mimarlık stüdyoları, anahtar teslim ofis/klinik yüklenicileri ve kurumsal bayiler için proje bazlı iş birliği ve 1:1 şartname desteği sunuyoruz. Firma bilginizi aşağıdaki panelden doğrudan Proje Masamıza iletebilirsiniz.',
    answerEn: 'We support architectural practices, fit-out contractors and trade partners with project-based terms and 1:1 CAD specifications. Share your studio details below.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'COMM-PRICE-CUSTOM',
    keywords: ['fiyat', 'fiyati', 'kac tl', 'kac lira', 'kac euro', 'maliyet', 'butce', 'iskonto', 'indirim', 'teklif', 'ozel olcu', 'ozel uretim', 'ozel renk', 'ral', 'duvardan duvara', 'price', 'pricing', 'cost', 'how much', 'quote', 'discount', 'custom size', 'bespoke', 'custom color'],
    titleTr: 'PROJE FİYATLANDIRMA & ÖZEL ÖLÇÜ MASASI',
    titleEn: 'COMMERCIAL QUOTATION & BESPOKE MILLWORK DESK',
    answerTr: 'POURBLOCK’ta perakende liste fiyatı uygulanmaz; her proje seçilen genişlik (**S / M / L**), yüzey (**FIN-01..04**), adet, logo kapsamı ve teslim şehrine göre **B2B proje teklifi** olarak fiyatlandırılır. Standart dışı özel ölçü ve fiyat talepleriniz için özeti aşağıdan **WhatsApp** ile gönderebilir veya iletişim bilginizi bırakabilirsiniz.',
    answerEn: 'POURBLOCK operates strictly on **project-based B2B quotation** tailored to width (**S / M / L**), finish (**FIN-01..04**), quantity, signage scope and destination city (bespoke dimensions reviewed by engineering). Transmit your brief via **WhatsApp** or leave your contact below.',
    suggestSkus: [],
    escalate: true
  }
];

function parseTopicSections(rawCorpus) {
  const sections = [];
  const re = /^## \[([A-Z]{2}-\d{3})\] (.+)$/gm;
  const matches = [...rawCorpus.matchAll(re)];
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : rawCorpus.length;
    sections.push({
      id: matches[i][1],
      title: matches[i][2].trim(),
      body: rawCorpus.slice(start, end).trim()
    });
  }
  return sections;
}

function buildConciergeAssets({ DATA, names, modelName, HUBS, llmsEn, llmsTr, outSiteDir, outSourceDir }) {
  const P = DATA.PRODUCTS;
  const F = Object.values(DATA.FINISHES);
  const B = DATA.BUNDLES;

  const models = P.map((p, i) => {
    const meta = SKU_META[p.sku] || {};
    const cs = MODEL_CAD_SPECS[p.sku] || {};
    return {
      index: i,
      sku: p.sku,
      slug: p.enSlug || p.sku.toLowerCase(),
      enSlug: p.enSlug || p.sku.toLowerCase(),
      trSlug: p.trSlug || p.sku.toLowerCase(),
      nameEn: modelName(i, true),
      nameTr: modelName(i, false),
      subEn: names[i][2],
      subTr: names[i][1],
      collection: p.category,
      sector: p.sector,
      widths: { S: p.sizes[0], M: p.sizes[1], L: p.sizes[2] },
      widthsCm: { S: p.sizes[0], M: p.sizes[1], L: p.sizes[2] },
      sizesArr: p.sizes,
      depth: p.d,
      height: p.h,
      depthCm: p.d,
      heightCm: p.h,
      defaultFinish: p.defaultFinish,
      defaultFinishIdx: F.findIndex(f => f.code === p.defaultFinish),
      summaryEn: p.enDesc,
      summaryTr: p.trDesc,
      contextEn: p.sectorContextEN,
      contextTr: p.sectorContextTR,
      carcassEn: p.carcassEN,
      carcassTr: p.carcassTR,
      hardwareEn: p.hardwareEN,
      hardwareTr: p.hardwareTR,
      ledEn: p.ledEN,
      ledTr: p.ledTR,
      infraEn: p.infraEN,
      infraTr: p.infraTR,
      cadEn: cs.cadEn ? cs.cadEn(p.sizes[1]) : '',
      cadTr: cs.cadTr ? cs.cadTr(p.sizes[1]) : '',
      recEn: cs.recEn || '',
      recTr: cs.recTr || '',
      ...meta
    };
  });

  const finishes = F.map((f, idx) => ({
    index: idx,
    code: f.code,
    tr: f.tr,
    en: f.en,
    nameTr: f.tr,
    nameEn: f.en,
    trSlug: f.trSlug || f.code.toLowerCase(),
    enSlug: f.enSlug || f.code.toLowerCase(),
    ...(FINISH_PALETTE[f.code] || { primary: '#C9B99F', secondary: '#6F533B', tokens: [] })
  }));

  const suites = B.map((b, idx) => ({
    index: idx,
    id: b.id,
    code: b.code.split(' ')[0],
    fullCode: b.code,
    category: b.category,
    finish: b.finish,
    finishIdx: F.findIndex(f => f.code === b.finish),
    trTitle: b.trTitle,
    enTitle: b.enTitle,
    trDesc: b.trDesc,
    enDesc: b.enDesc,
    items: b.items.map(it => ({
      sku: it.sku,
      modelIndex: P.findIndex(p => p.sku === it.sku),
      qty: it.qty,
      trNote: it.trNote,
      enNote: it.enNote
    }))
  }));

  const faqs = [];
  for (const h of HUBS) {
    for (let k = 0; k < h.faqsEn.length; k++) {
      faqs.push({
        hubKey: h.key,
        enSlug: h.enSlug,
        trSlug: h.trSlug,
        qEn: h.faqsEn[k][0],
        aEn: h.faqsEn[k][1],
        qTr: h.faqsTr[k]?.[0] || '',
        aTr: h.faqsTr[k]?.[1] || ''
      });
    }
  }

  const b2bQaBundle = loadCompiledB2bQa(outSourceDir, finishes);

  const clientPayload = {
    version: '4.0',
    meta: {
      brand: 'POURBLOCK',
      terminalCode: 'PROJECT TERMINAL // 01',
      originTr: 'İzmir, Türkiye',
      originEn: 'Izmir, Turkey',
      whatsapp: '905393333303',
      email: 'info@pourblock.com',
      siteRoot: 'https://pourblock.com/',
      b2bQaCount: b2bQaBundle.compactEntries.length
    },
    contactEmail: 'info@pourblock.com',
    waNumber: '905393333303',
    contextProfiles: CONTEXT_PROFILES,
    models,
    finishes,
    suites,
    faqs,
    phoneticFixes: PHONETIC_FIXES,
    knowledgeTopics: KNOWLEDGE_TOPICS,
    qaCategories: b2bQaBundle.categories,
    qaMacros: b2bQaBundle.macros,
    b2bQa: b2bQaBundle.compactEntries
  };

  fs.mkdirSync(path.join(outSiteDir, 'js'), { recursive: true });
  fs.writeFileSync(
    path.join(outSiteDir, 'js', 'concierge-kb.js'),
    'window.PB_CONCIERGE_KB=' + JSON.stringify(clientPayload) + ';\n',
    'utf8'
  );

  const { b2bQa: _omitCompact, qaMacros: _omitMacros, ...groundingBase } = clientPayload;
  const groundingPayload = {
    ...groundingBase,
    b2bQaFull: b2bQaBundle.fullEntries,
    topicsEn: parseTopicSections(llmsEn),
    topicsTr: parseTopicSections(llmsTr)
  };
  fs.writeFileSync(
    path.join(outSourceDir, 'concierge-grounding.json'),
    JSON.stringify(groundingPayload, null, 2),
    'utf8'
  );
}

module.exports = { buildConciergeAssets };
