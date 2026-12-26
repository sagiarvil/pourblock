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
  },
  'PB-CW-01': {
    cadStyle: 'condiment_organizer',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-CB-01',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Peçete, Şeker, Kapak & Çift Atık Servantı',
    badgeEn: 'Condiment Organizer & Dual-Chute Waste Station',
    tokens: ['organizer', 'pbcw01', 'self servis', 'servanti', 'servant', 'condiment', 'waste', 'cop', 'atik', 'pecete', 'seker', 'karistirici', 'bardak kapagi', 'lid', 'napkin', 'stirrer', 'sugar', 'cafe', 'takeaway', 'pastane']
  },
  'PB-CW-02': {
    cadStyle: 'condiment_sortline',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-CB-02',
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Sıvı Dökme & 3’lü Atık Ayrıştırma Servantı',
    badgeEn: 'Liquid-Dump & Triple-Stream Waste Station',
    tokens: ['sortline', 'pbcw02', 'self servis', 'servanti', 'servant', 'condiment', 'waste', 'ayristirma', 'geri donusum', 'recycling', 'buz', 'sivi dokme', 'ice dump', 'drain', 'pecete', 'seker', 'karistirici', 'bardak kapagi', 'cafe']
  },
  'PB-WS-01': {
    cadStyle: 'waiter_maitre',
    applianceBayHeightMm: 0,
    coolerBayMm: '-',
    pairSku: 'PB-CB-01',
    operators: [1, 1],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'POS Bölmeli & Çekmeceli Garson Servantı',
    badgeEn: 'POS & Cutlery Restaurant Waiter Station',
    tokens: ['maitre', 'pbws01', 'garson', 'garson servanti', 'servant', 'restoran', 'restaurant', 'bistro', 'waiter', 'service station', 'catal', 'bicak', 'tabak', 'pecete', 'cutlery', 'plates', 'linen', 'pos', 'adisyon']
  },
  'PB-WS-02': {
    cadStyle: 'waiter_bistropass',
    applianceBayHeightMm: 0,
    coolerBayMm: '450×720',
    pairSku: 'PB-CB-02',
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: true,
    coolerWidthCm: 45,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Soğutuculu & Pirinç Korkuluklu Garson Servantı',
    badgeEn: 'Chiller & Brass-Railed Waiter Service Station',
    tokens: ['bistropass', 'pbws02', 'garson', 'garson servanti', 'servant', 'restoran', 'restaurant', 'brasserie', 'ziyafet', 'waiter', 'service station', 'catal', 'bicak', 'tabak', 'karaf', 'sogutucu', 'chiller', 'cutlery', 'plates']
  },
  'PB-CB-01': {
    cadStyle: 'bar_roastery',
    applianceBayHeightMm: 0,
    coolerBayMm: '600×760 (Çift)',
    pairSku: 'PB-CW-01',
    operators: [2, 3],
    plumbingFree: false,
    hasCooler: true,
    coolerWidthCm: 60,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    badgeTr: 'Espresso, Cam Vitrin & Kasa Kahve Servis Bankosu',
    badgeEn: 'Espresso, Showcase & POS Coffee Bar Counter',
    tokens: ['roastery', 'pbcb01', 'kahve servis bankosu', 'servis bankosu', 'coffee bar', 'service counter', 'barista', 'espresso', 'kasa', 'odeme', 'teshir', 'vitrini', 'pasta vitrini', 'siparis teslim', 'posa', 'knock box', 'cafe']
  },
  'PB-CB-02': {
    cadStyle: 'bar_corner',
    applianceBayHeightMm: 0,
    coolerBayMm: '600×760',
    pairSku: 'PB-CW-02',
    operators: [2, 3],
    plumbingFree: false,
    hasCooler: true,
    coolerWidthCm: 60,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: true,
    returnCm: 200,
    noUpperCab: true,
    badgeTr: 'L-Köşe Kasa, Teşhir & Barista Kahve Bankosu',
    badgeEn: 'L-Corner Checkout, Vitrine & Barista Coffee Bar',
    tokens: ['cornerbar', 'pbcb02', 'kahve servis bankosu', 'servis bankosu', 'coffee bar', 'service counter', 'l-kose', 'l-shaped', 'barista', 'espresso', 'kasa', 'odeme', 'teshir', 'siparis teslim', 'traverten', 'cafe']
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
  condiment: {
    overTr: 'SELF SERVİS SERVANTI · 2 MODEL',
    ctaTr: 'Cafe çıkış ve atık ayrıştırma.',
    overEn: 'CONDIMENT & WASTE · 2 MODELS',
    ctaEn: 'Specify cafe condiment station.',
    welcomeTr: 'Cafeler için peçete, şeker, karıştırıcı, bardak kapağı ve çöp ayrıştırmalı **Self Servis Servantları** aktif (**100 cm – 180 cm**).',
    welcomeEn: 'Cafe **Condiment & Waste Stations** for lids, napkins, stirrers, sugars and waste sorting active (**100 cm – 180 cm**).'
  },
  waiter: {
    overTr: 'GARSON SERVANTI · 2 MODEL',
    ctaTr: 'Restoran salon servis ünitesi.',
    overEn: 'WAITER STATIONS · 2 MODELS',
    ctaEn: 'Specify restaurant service station.',
    welcomeTr: 'Restoranlar için çatal-bıçak çekmeceli, tabak depolu, POS bölmeli ve soğutuculu **Garson Servantları** aktif (**120 cm – 200 cm**).',
    welcomeEn: 'Restaurant **Waiter & Service Stations** with cutlery drawers, plate storage, POS rim and chiller active (**120 cm – 200 cm**).'
  },
  bar: {
    overTr: 'KAHVE SERVİS BANKOSU · 2 MODEL',
    ctaTr: 'Barista, teşhir ve kasa bankosu.',
    overEn: 'COFFEE BAR COUNTERS · 2 MODELS',
    ctaEn: 'Specify coffee bar counter.',
    welcomeTr: 'Espresso hazırlık, süt soğutucu, cam teşhir vitrini, POS kasa ve sipariş teslimini birleştiren **Kahve Servis Bankoları** aktif (**260 cm – 380 cm**).',
    welcomeEn: 'Active **Coffee Bar & Service Counters** combining espresso prep, milk fridges, glass showcase, POS checkout and pickup (**260 cm – 380 cm**).'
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

// Single-source-of-truth intent triggers mapped directly to canonical b2b-qa-library.json IDs (zero text duplication)
const TOPIC_INTENTS = [
  { id: 'UTIL-PLUMBING', qaId: 19, keywords: ['su tesisati', 'tesisat', 'tesisatsiz', 'gider', 'sebeke', 'boru', 'musluk', 'plumbing', 'water line', 'drain', 'mains water', 'piping'], suggestSkus: ['PB-TP-01', 'PB-KS-01'], escalate: false },
  { id: 'UTIL-FRIDGE-COOLER', qaId: 18, keywords: ['mini buzdolabi', 'buzdolabi', 'sut sogutucu', 'sogutucu', 'sebil', 'damacana', 'ice maker', 'fridge', 'refrigerator', 'milk cooler', 'water dispenser', 'bottled'], suggestSkus: ['PB-TP-01', 'PB-TP-02'], escalate: false },
  { id: 'UTIL-STEAM-MOISTURE', qaId: 52, keywords: ['buhar', 'nem', 'sisme', 'su dokulurse', 'dayanikli', 'kabarma', 'islak', 'steam', 'moisture', 'swelling', 'waterproof', 'spill'], suggestSkus: ['PB-TP-02', 'PB-KS-01'], escalate: false },
  { id: 'UTIL-ELECTRICAL-CABLE', qaId: 298, keywords: ['elektrik', 'priz', 'sigorta', 'amper', 'watt', 'kablo', 'led', 'aydinlatma', 'trafo', 'monitor', 'electrical', 'power', 'socket', 'circuit', 'cable', 'grommet', 'lighting'], suggestSkus: ['PB-RX-05', 'PB-TP-01'], escalate: false },
  { id: 'LOG-ELEVATOR-MODULAR', qaId: 925, keywords: ['asansor', 'asansore', 'kapidan', 'kac parca', 'tasima', 'dar merdiven', 'kat', 'elevator', 'lift', 'doorway', 'pieces', 'modular blocks', 'staircase'], suggestSkus: ['PB-RX-06', 'PB-TP-01'], escalate: false },
  { id: 'INST-ASSEMBLY-FLOOR', qaId: 932, keywords: ['montaj', 'kurulum', 'terazi', 'egri zemin', 'duvara sabitleme', 'ayak', 'assembly', 'installation', 'leveling', 'uneven floor', 'anchoring'], suggestSkus: ['PB-TP-01', 'PB-RX-01'], escalate: false },
  { id: 'OPS-WASTE-CUPS', qaId: 16, keywords: ['cop', 'atik', 'posa', 'bardak', 'dispanser', 'pecete', 'temizlik', 'waste', 'trash', 'chute', 'grounds', 'cup dispenser'], suggestSkus: ['PB-TP-03', 'PB-KS-01'], escalate: false },
  { id: 'CLINIC-ADA-HYGIENE', qaId: 293, keywords: ['engelli', 'tekerlekli sandalye', 'ada', 'dezenfektan', 'alkol', 'steril', 'hijyenik', 'wheelchair', 'accessible', 'disinfectant', 'hygiene'], suggestSkus: ['PB-RX-02', 'PB-TP-03'], escalate: false },
  { id: 'MAT-CARCASS-LOGO', qaId: 525, keywords: ['malzeme', 'mdf', 'mdflam', 'sunta', 'suntalam', 'mentese', 'ray', 'frenli', 'logo', 'isimlik', 'tabela', 'samet', 'material', 'carcass', 'hardware', 'hinge', 'branding', 'nameplate'], suggestSkus: ['PB-RX-05', 'PB-TP-02'], escalate: false },
  { id: 'MAT-SAMPLES', qaId: 517, keywords: ['numune', 'kartela', 'renk ornegi', 'malzeme kutusu', 'sample', 'swatch', 'finish box', 'material sample'], suggestSkus: ['PB-TP-02', 'PB-RX-05'], escalate: true },
  { id: 'CAD-DXF-ARCHIVE', qaId: 625, keywords: ['autocad', 'dxf', 'dwg', 'cizim', 'cad', 'sartname', 'teknik foy', 'a4', 'svg', 'bim', 'revit', 'sketchup', 'drawing', 'spec sheet', 'datasheet'], suggestSkus: ['PB-TP-01', 'PB-RX-05'], escalate: false },
  { id: 'LOG-EXPORT-DELIVERY', qaId: 919, keywords: ['teslim', 'teslimat', 'termin', 'kac gun', 'nakliye', 'kargo', 'avrupa', 'almanya', 'ingiltere', 'hollanda', 'fransa', 'ihracat', 'gumruk', 'euro', 'fatura', 'shipping', 'delivery', 'lead time', 'europe', 'germany', 'frankfurt', 'munich', 'uk', 'london', 'export', 'customs', 'invoice'], suggestSkus: [], escalate: true },
  { id: 'COMM-TRADE-PARTNER', qaId: 825, keywords: ['bayilik', 'bayi', 'mimar indirimi', 'is birligi', 'yuklenici', 'muteahhit', 'ihale', 'oem', 'dealer', 'distributor', 'architect trade', 'contractor', 'tender', 'partnership'], suggestSkus: ['PB-KS-01', 'PB-TP-01'], escalate: true },
  { id: 'COMM-PRICE-CUSTOM', qaId: 626, keywords: ['fiyat', 'fiyati', 'kac tl', 'kac lira', 'kac euro', 'maliyet', 'butce', 'iskonto', 'indirim', 'teklif', 'ozel olcu', 'ozel uretim', 'ozel renk', 'ral', 'duvardan duvara', 'price', 'pricing', 'cost', 'how much', 'quote', 'discount', 'custom size', 'bespoke', 'custom color'], suggestSkus: [], escalate: true }
];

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

// Auto-mined high-frequency sentence & phrase dictionary for maximum raw + Brotli compression
function buildAutoDictionary(strings) {
  const staticPhrases = [
    'https://wa.me/905393333303',
    'https://pourblock.com/tr/kahve-koseleri.html',
    'https://pourblock.com/tr/karsilama-bankolari.html',
    'https://pourblock.com/tr/mimari-yuzeyler.html',
    'https://pourblock.com/tr/#/tum-modeller',
    'https://pourblock.com/tr/proje-paketleri.html',
    'https://pourblock.com/tr/mimar-ve-bayi-kutuphanesi.html',
    'https://pourblock.com/office-coffee-stations.html',
    'https://pourblock.com/reception-desks.html',
    'https://pourblock.com/architectural-finishes.html',
    'https://pourblock.com/#/all-models',
    'https://pourblock.com/project-suites.html',
    'https://pourblock.com/trade-and-cad-library.html',
    'POURBLOCK Kurumsal Proje Masası',
    'the POURBLOCK Corporate Project Desk'
  ];

  // Mine repeated 5-word and 3-word n-grams / sentence clauses from the corpus
  const freq = new Map();
  for (const raw of strings) {
    if (!raw || raw.length < 18) continue;
    const chunks = raw.split(/(?<=[.!?]) +|[,;—–:]+/);
    for (const ch of chunks) {
      const c = ch.trim();
      if (c.length >= 16 && c.length <= 180) freq.set(c, (freq.get(c) || 0) + 1);
    }
    const words = raw.split(' ');
    for (let n of [8, 6, 4]) {
      for (let i = 0; i + n <= words.length; i += 2) {
        const ng = words.slice(i, i + n).join(' ');
        if (ng.length >= 18) freq.set(ng, (freq.get(ng) || 0) + 1);
      }
    }
  }

  const mined = [...freq.entries()]
    .map(([phrase, count]) => ({ phrase, count, savings: (count - 1) * (phrase.length - 4) }))
    .filter((x) => x.count >= 4 && x.savings >= 180)
    .sort((a, b) => b.savings - a.savings)
    .slice(0, 220)
    .map((x) => x.phrase);

  const unique = [];
  const seen = new Set();
  for (const p of [...mined, ...staticPhrases]) {
    if (!seen.has(p) && p.length >= 8) {
      seen.add(p);
      unique.push(p);
    }
  }
  unique.sort((a, b) => b.length - a.length);
  return unique;
}

function encodeWithDict(str, dict) {
  let out = String(str || '');
  for (let i = 0; i < dict.length; i++) {
    const p = dict[i];
    if (out.includes(p)) {
      out = out.split(p).join('§' + i.toString(36) + ';');
    }
  }
  return out;
}

function decodeWithDict(str, dict) {
  let out = String(str || '');
  for (let i = dict.length - 1; i >= 0; i--) {
    const tok = '§' + i.toString(36) + ';';
    if (out.includes(tok)) {
      out = out.split(tok).join(dict[i]);
    }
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

function buildLangPack(entries, lang, finishes) {
  const isEn = lang === 'en';
  const finCodes = finishes.map((f) => f.code);
  const sizeMap = { S: 0, M: 1, L: 2 };

  const samplePool = [];
  for (const e of entries) {
    samplePool.push(isEn ? e.qEn : e.qTr, isEn ? e.aEn : e.aTr);
  }
  const dict = buildAutoDictionary(samplePool);

  const rows = entries.map((e) => {
    const qOrig = isEn ? e.qEn : e.qTr;
    const aOrig = isEn ? e.aEn : e.aTr;
    const qEnc = encodeWithDict(qOrig, dict);
    const aEnc = encodeWithDict(aOrig, dict);
    // Mathematical zero-corruption round-trip proof at compile time
    if (decodeWithDict(qEnc, dict) !== qOrig || decodeWithDict(aEnc, dict) !== aOrig) {
      throw new Error(`Dict round-trip mismatch at ${lang} Q${e.id}`);
    }
    const escBit = e.escalate ? 1 : 0;
    const szBits = (sizeMap[e.preferSize] !== undefined ? sizeMap[e.preferSize] : 1) << 1;
    const finIdx = e.preferFinish ? finCodes.indexOf(e.preferFinish) : -1;
    return [
      e.id,
      e.section,
      qEnc,
      extractExtraSearchTokens(qOrig, isEn ? e.variantsEn : e.variantsTr, isEn ? e.keywordsEn : e.keywordsTr),
      aEnc,
      (e.suggestSkus || []).join(','),
      escBit | szBits,
      finIdx
    ];
  });

  return { v: '5.0', l: lang, d: dict, e: rows };
}

function loadCompiledB2bQa(outSourceDir, finishes) {
  const libPath = path.join(outSourceDir, 'b2b-qa-library.json');
  if (!fs.existsSync(libPath)) {
    return { categories: [], packTr: null, packEn: null, fullEntries: [], featuredPreview: {} };
  }
  const raw = JSON.parse(fs.readFileSync(libPath, 'utf8'));
  const entries = raw.entries || [];

  const packTr = buildLangPack(entries, 'tr', finishes);
  const packEn = buildLangPack(entries, 'en', finishes);

  const byId = new Map(entries.map((e) => [e.id, e]));
  const previewMap = {};
  for (const cat of (raw.categories || [])) {
    for (const fid of (cat.featuredIds || []).slice(0, 4)) {
      const e = byId.get(fid);
      if (e && !previewMap[fid]) {
        previewMap[fid] = [e.qTr, e.qEn];
      }
    }
  }

  return {
    categories: (raw.categories || []).map((c) => ({
      ...c,
      count: c.id === 0 ? entries.length : entries.filter((e) => e.section === c.id).length
    })),
    packTr,
    packEn,
    fullEntries: entries,
    featuredPreview: previewMap
  };
}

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
  const entryById = new Map(b2bQaBundle.fullEntries.map((e) => [e.id, e]));

  // Derive topic answer text directly from b2b-qa-library.json (single source of truth!)
  const knowledgeTopics = TOPIC_INTENTS.map((ti) => {
    const src = entryById.get(ti.qaId);
    return {
      id: ti.id,
      qaId: ti.qaId,
      keywords: ti.keywords,
      answerTr: src ? src.aTr : '',
      answerEn: src ? src.aEn : '',
      suggestSkus: ti.suggestSkus,
      escalate: ti.escalate
    };
  });

  // 1. ULTRA-LIGHT CORE (loaded synchronously: ~22 KB raw / ~6 KB Brotli)
  const corePayload = {
    version: '5.0',
    meta: {
      brand: 'POURBLOCK',
      terminalCode: 'PROJECT TERMINAL // 01',
      originTr: 'İzmir, Türkiye',
      originEn: 'Izmir, Turkey',
      whatsapp: '905393333303',
      email: 'info@pourblock.com',
      siteRoot: 'https://pourblock.com/',
      b2bQaCount: b2bQaBundle.fullEntries.length
    },
    contactEmail: 'info@pourblock.com',
    waNumber: '905393333303',
    contextProfiles: CONTEXT_PROFILES,
    models,
    finishes,
    suites,
    faqs,
    phoneticFixes: PHONETIC_FIXES,
    topicIntents: TOPIC_INTENTS,
    qaCategories: b2bQaBundle.categories,
    qaFeaturedPreview: b2bQaBundle.featuredPreview
  };

  fs.mkdirSync(path.join(outSiteDir, 'js'), { recursive: true });
  fs.writeFileSync(
    path.join(outSiteDir, 'js', 'concierge-kb.js'),
    'window.PB_CONCIERGE_KB=' + JSON.stringify(corePayload) + ';\n',
    'utf8'
  );

  // 2. PER-LANGUAGE LAZY-LOADED AUTO-DICTIONARY-COMPRESSED PACKS (0 B on initial paint!)
  if (b2bQaBundle.packTr) {
    fs.writeFileSync(
      path.join(outSiteDir, 'js', 'concierge-qa-tr.js'),
      'window.PB_QA_PACK_TR=' + JSON.stringify(b2bQaBundle.packTr) + ';window.dispatchEvent&&window.dispatchEvent(new CustomEvent("pb-qa-pack-ready",{detail:"tr"}));\n',
      'utf8'
    );
  }
  if (b2bQaBundle.packEn) {
    fs.writeFileSync(
      path.join(outSiteDir, 'js', 'concierge-qa-en.js'),
      'window.PB_QA_PACK_EN=' + JSON.stringify(b2bQaBundle.packEn) + ';window.dispatchEvent&&window.dispatchEvent(new CustomEvent("pb-qa-pack-ready",{detail:"en"}));\n',
      'utf8'
    );
  }
  // Remove obsolete combined pack if present
  const oldCombined = path.join(outSiteDir, 'js', 'concierge-qa-pack.js');
  if (fs.existsSync(oldCombined)) fs.unlinkSync(oldCombined);

  // 3. SERVER-SIDE GROUNDING DB (Single source of truth for lead-server.py)
  const groundingPayload = {
    ...corePayload,
    knowledgeTopics,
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
