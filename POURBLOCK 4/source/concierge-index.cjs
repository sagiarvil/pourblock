// POURBLOCK 4/source/concierge-index.cjs
// Zero-dependency compile-time knowledge compiler for POURBLOCK Project Desk Concierge.
// Compiles verified catalogue geometry (data.json + copy.js + cad-specs.cjs), B2B FAQs (hubs.cjs),
// and 100+100 TR/EN engineering topics (llms-100.cjs) into:
//   1. site/js/concierge-kb.js         (client-side 0ms constraint & intent index)
//   2. source/concierge-grounding.json (server-side grounding DB for lead-server.py)

const fs = require('fs');
const path = require('path');
const { MODEL_CAD_SPECS } = require('./cad-specs.cjs');

const SKU_META = {
  'PB-RX-01': {
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['cantilever', 'ucan konsol', 'executive', 'holding', 'plaza', 'yonetim', 'lobby', 'lobi', 'dual', 'cift kisilik', '2 kisilik', 'steel spine', 'celik karkas']
  },
  'PB-RX-02': {
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: true,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['clinic', 'klinik', 'medical', 'tip', 'poliklinik', 'dental', 'dis', 'estetik', 'hospital', 'hastane', 'seated', 'oturarak kayit', 'wheelchair', 'engelsiz', 'ada', 'dual height', 'cift kademeli', '75 cm', 'hasta kabul']
  },
  'PB-RX-03': {
    operators: [2, 3],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: true,
    returnCm: 180,
    noUpperCab: true,
    tags: ['corner', 'kose', 'l-shape', 'l banko', 'l donuslu', 'showroom', 'otomotiv', 'concierge', 'danisma', '3 kisilik', '2-3 staff', '180 cm donus', 'galeri']
  },
  'PB-RX-04': {
    operators: [1, 1],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['compact', 'kompakt', 'dar giris', 'narrow lobby', 'law', 'hukuk', 'avukat', 'muhasebe', 'mali musavir', 'office', 'ofis', 'butik', 'fluted', 'citali', 'derzli', 'cnc', 'monitor gizleyici', 'privacy', 'tek kisilik']
  },
  'PB-RX-05': {
    operators: [1, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['travertine', 'traverten', 'stone', 'tas dokulu', 'monolith', 'monolit', 'hotel', 'otel', 'butik otel', 'vip', 'galeri', 'halo led', 'cob led', 'smoked oak', 'fume mese', 'prestij']
  },
  'PB-RX-06': {
    operators: [2, 2],
    plumbingFree: true,
    hasCooler: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['dual', 'twin', 'cift operator', 'iki kisilik', '2 kisilik', 'cift kisilik', 'glass', 'cam etejer', 'tempered glass', 'plaza', 'kule', 'atrium', 'tower', 'high traffic', 'yogun giris']
  },
  'PB-TP-01': {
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
    tags: ['flagship', 'cooler', 'mini buzdolabi', 'sogutucu', 'milk fridge', 'sut sogutucu', 'display niche', 'fincan vitrini', 'pirinc nis', 'brass', 'office', 'ofis', 'plaza', 'pantry', 'tesisatsiz']
  },
  'PB-TP-02': {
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
    tags: ['cooler', 'mini buzdolabi', 'sogutucu', 'carboy', 'damacana', '19l', '19 litre', 'tesisatsiz', 'no plumbing', 'executive', 'yonetici', 'vip', 'fluted', 'citali', 'plaza']
  },
  'PB-TP-03': {
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    tags: ['clinic', 'klinik', 'medical', 'dental', 'dis', 'hastane', 'poliklinik', 'estetik', 'hygienic', 'hijyenik', 'enclosed', 'tam kapali', 'acik rafsiz', 'toz tutmayan', 'dust free', 'push open', 'bas ac', 'atik halkasi', 'waste ring', 'tesisatsiz', 'aritma']
  },
  'PB-KS-01': {
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: true,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    tags: ['kiosk', 'vending', 'otomat', 'self service', 'self servis', 'cup dispenser', 'bardak dispenseri', 'kilitli', 'locked', '19l', 'damacana', 'atik su bidonu', 'avm', 'mall', 'universite', 'kampus', 'airport', 'havalimani', 'fuar', 'tesisatsiz']
  },
  'PB-KS-02': {
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: false,
    tags: ['shallow', 'sig', 'dar', 'narrow', '48 cm derinlik', '106 cm', 'smoked glass', 'fume cam', 'vitrin', 'glazed', 'gola', 'mimarlik ofisi', 'ajans', 'butik ofis', 'studio', 'tesisatsiz']
  },
  'PB-IS-01': {
    operators: [0, 0],
    plumbingFree: false,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: true,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['island', 'ada', '360', 'orta alan', 'serbest duran', 'freestanding', 'isik koprusu', 'light bridge', 'canopy', 'gantry', 'showroom', 'otel', 'atrium', 'coworking', 'barista', 'zemin buat']
  },
  'PB-CR-01': {
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['credenza', 'konsol', 'bookcase', 'kitaplik', 'kitaplikli', 'boardroom', 'toplanti odasi', 'makam odasi', 'ceo', 'conference', '46 cm derinlik', 'en sig', 'ultra shallow', 'dar koridor', 'tesisatsiz']
  },
  'PB-HT-01': {
    operators: [0, 0],
    plumbingFree: true,
    hasCooler: false,
    hasCarboyBay: false,
    seatedCheckIn: false,
    isIsland: false,
    isCornerL: false,
    returnCm: 0,
    noUpperCab: true,
    tags: ['industrial', 'endustri', 'fabrika', 'uretim tesisi', 'lojistik', 'depo', 'yemekhane', 'mola', 'tea urn', 'cay kazani', 'cift yonlu', 'kuyruk', 'high volume', 'ust dolapsiz', 'buhar', 'ip44', 'krom ayak', 'yikanabilir zemin', '380 cm']
  }
};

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
      slug: p.sku.toLowerCase(),
      nameEn: modelName(i, true),
      nameTr: modelName(i, false),
      subEn: names[i][2],
      subTr: names[i][1],
      collection: p.category, // 'coffee' | 'reception'
      sector: p.sector,
      widthsCm: { S: p.sizes[0], M: p.sizes[1], L: p.sizes[2] },
      sizesArr: p.sizes,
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
    en: f.en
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

  const concepts = {
    plumbing_free: ['tesisatsiz', 'su tesisati yok', 'su baglantisiz', 'damacana', 'damacanali', 'bidon', 'sebekesiz', 'gidersiz', 'no plumbing', 'unplumbed', 'water jug', 'water tank', 'bottled water', 'carboy', 'self contained'],
    cooler: ['sogutucu', 'buzdolabi', 'mini dolap', 'sut dolabi', 'icecek dolabi', ' soguk ', 'cooler', 'fridge', 'refrigerator', 'beverage cooler', 'milk cooler', 'undercounter'],
    clinic: ['klinik', 'poliklinik', 'hastane', 'dis ', 'dis klini', 'muayenehane', 'estetik', 'tip merkezi', 'saglik', 'steril', 'hijyen', 'hasta kabul', 'oturarak', 'engelsiz', 'tekerlekli sandalye', 'clinic', 'medical', 'dental', 'healthcare', 'hospital', 'dermatology', 'hygienic', 'sanitiz', 'wheelchair', 'seated', 'accessible'],
    dual_staff: ['iki kisilik', '2 kisilik', 'cift kisilik', 'cift operator', 'iki personel', '2 personel', 'cift personel', 'two person', '2 person', 'dual operator', 'twin workstation', 'two receptionist', '2 staff', 'two staff'],
    island: ['ada ', 'ada kahve', 'orta alan', '360', 'serbest duran', 'duvardan bagimsiz', 'isik kopru', 'island', 'freestanding', 'center of room', '360 degree', 'light canopy', 'gantry'],
    corner_l: ['l banko', 'l kose', 'kose banko', 'l donus', 'l tipi', 'iki yonlu', 'l-shape', 'l shaped', 'corner desk', 'wrap around', 'return wing'],
    shallow: ['dar koridor', 'sig ', 'dar alan', 'dar ofis', '50 cm alti', 'az yer', 'shallow', 'narrow corridor', 'tight space', 'slim depth', 'compact depth'],
    kiosk: ['kiosk', 'otomat', 'self servis', 'self-servis', 'bardak dispenser', 'avm', 'kampus', 'universite', 'havalimani', 'vending', 'self service', 'self-serve', 'cup dispenser', 'unattended', 'mall'],
    bookcase: ['kitaplik', 'toplanti odasi', 'makam', 'konsol', 'yonetim kurulu', 'bookcase', 'credenza', 'boardroom', 'conference room', 'c-suite'],
    industrial: ['fabrika', 'uretim', 'yemekhane', 'cay kazani', 'vardiya', 'mola', 'endustri', 'personel dinlenme', 'ust dolapsiz', 'factory', 'industrial', 'breakroom', 'tea urn', 'shift', 'washdown', 'warehouse'],
    travertine: ['traverten', 'tas doku', 'otel', 'butik otel', 'fume mese', 'halo led', 'travertine', 'stone look', 'boutique hotel', 'smoked oak'],
    cantilever: ['ucan konsol', 'konsol banko', 'holding', 'celik omurga', 'cantilever', 'overhanging', 'floating block'],
    glass_vitrine: ['cam kapak', 'fume cam', 'vitrinli', 'gola', 'cam etejer', 'cam raf', 'smoked glass', 'glazed', 'display cabinet', 'glass door', 'glass shelf', 'glass ledge', 'glass handover', 'glass transaction'],
    material_mdf: ['suntalam', 'mdf', 'mdflam', 'govde malzeme', 'karkas', 'tezgah', 'hpl', 'abs bant', 'mentese', 'samet', 'particleboard', 'carcass', 'worktop', 'material'],
    cad_spec: ['autocad', 'dxf', 'dwg', 'cad', 'teknik cizim', 'cizim', 'sartname', 'a4', 'foy', 'teknik arsiv', 'olcu pafta', 'drawing', 'specification sheet', 'data sheet', 'technical library', 'elevation'],
    branding_logo: ['logo', 'firma adi', 'kurumsal kimlik', 'tabela', 'isimlik', 'harf kesim', 'company name', 'signage', 'custom logo', 'lettering', 'branding'],
    custom_escalate: [
      'fiyat', 'kac tl', 'kac lira', 'maliyet', 'butce', 'iskonto', 'indirim', 'odeme', 'vade', 'taksit',
      'ozel olcu', 'duvardan duvara', 'ozel uretim', 'ozel renk', 'ral ', 'dogal mermer', 'masif tas',
      'teslim suresi', 'termin', 'kac gunde', 'nakliye', 'kargo', 'gumruk', 'ihracat', 'almanya', 'avrupa sevkiyat', 'montaj dahil', 'bayilik', 'distribut',
      'price', 'pricing', 'how much', 'cost', 'quote price', 'budget', 'discount', 'payment',
      'custom size', 'bespoke width', 'wall to wall', 'custom color', 'custom ral', 'natural marble', 'solid stone',
      'lead time', 'delivery days', 'how many days', 'freight', 'shipping', 'ship to', 'customs', 'export', 'germany', 'frankfurt', 'london', 'dealership', 'reseller'
    ]
  };

  const clientPayload = {
    version: '2.0',
    contactEmail: 'info@pourblock.com',
    waNumber: '905393333303',
    models,
    finishes,
    suites,
    faqs,
    concepts
  };

  fs.mkdirSync(path.join(outSiteDir, 'js'), { recursive: true });
  fs.writeFileSync(
    path.join(outSiteDir, 'js', 'concierge-kb.js'),
    'window.PB_CONCIERGE_KB=' + JSON.stringify(clientPayload) + ';\n',
    'utf8'
  );

  const groundingPayload = {
    ...clientPayload,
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
