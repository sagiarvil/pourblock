// POURBLOCK 4/source/sector-editorial.cjs
// Unified Sector Editorial, Institutional Trust Pillars, Build-Time >=5,000-Char Verifier & Client Bundle Emitter.

const partA = require('./sector-editorial-a.cjs');
const partB = require('./sector-editorial-b.cjs');

const SECTOR_EDITORIAL = { ...partA, ...partB };

const SECTOR_KEYS = [
  'self-servis-servanti',
  'garson-servanti',
  'kahve-servis-bankosu',
  'ilac-kongre',
  'saglik-turizmi',
  'gayrimenkul-satis',
  'otomotiv-havacilik',
  'otel-kongre',
  'finans-plaza',
  'otomat-distrib',
  'fabrika-osb'
];

const TRUST_PILLARS = {
  tr: [
    {
      num: '01',
      tag: 'KARKAS GÜVENCESİ',
      title: '%100 1. Sınıf 18/36 mm MDFLAM · Sıfır Suntalam',
      desc: 'Hiçbir gövde, dikme veya rafta suntalam kullanılmaz. Yüksek yoğunluklu 1. sınıf MDFLAM ve gerekli modellerde iç çelik karkas yıllarca sarkma ve vida boşalması yapmaz.'
    },
    {
      num: '02',
      tag: 'YÜZEY & KENAR ZIRHI',
      title: '38 mm Ticari HPL Tezgâh & 2 mm PUR ABS Mühür',
      desc: 'Poliüretan (PUR) sıcak tutkalla mühürlenen 2 mm darbe dayanımlı ABS bantlar ve 38 mm HPL yüzeyler sıcak buhara, sıvı temasına ve günlük dezenfektan silimine tam direnç gösterir.'
    },
    {
      num: '03',
      tag: 'ŞEFFAF MÜHENDİSLİK',
      title: 'Ücretsiz 1:1 mm AutoCAD DXF & A4 Şartname',
      desc: 'Sipariş öncesinde kayıt duvarı olmadan indirilebilen gerçek 1:1 milimetre ($INSUNITS=4) DXF blokları, ortografik SVG kesitler ve A4 föylerle sıfır sürprizli ihale onayı.'
    },
    {
      num: '04',
      tag: 'DOĞRUDAN ÜRETİCİ',
      title: 'İzmir Üretim Merkezi · Türkiye & Avrupa Sevkiyat',
      desc: 'Aracısız üretici muhataplığı, çok şubeli projelerde kilitli FIN-01..FIN-04 kartela tutarlılığı, A.TR / EUR.1 gümrük belgeleri ve ISPM-15 sertifikalı korumalı sandıklama.'
    }
  ],
  en: [
    {
      num: '01',
      tag: 'CARCASS INTEGRITY',
      title: '100% Grade-1 18/36 mm MDFLAM · Zero Particleboard',
      desc: 'Particleboard is never used in any cabinet, shelf or upright. High-density Grade-1 MDFLAM and internal steel reinforcements prevent sag and hinge pull-out under commercial loads.'
    },
    {
      num: '02',
      tag: 'SURFACE & EDGE ARMOR',
      title: '38 mm Commercial HPL & 2 mm PUR-Sealed ABS',
      desc: 'Polyurethane (PUR) hot-melt bonded 2 mm impact-resistant ABS edges and 38 mm HPL worktops resist espresso steam, ice melt, abrasion and daily clinical sanitizers.'
    },
    {
      num: '03',
      tag: 'VERIFIABLE CAD SPECS',
      title: 'Open 1:1 mm AutoCAD DXF & A4 Data Sheets',
      desc: 'Download registration-free 1:1 millimeter ($INSUNITS=4) AutoCAD R2000 DXF blocks, orthographic SVGs and printable A4 sheets to verify site clearances before ordering.'
    },
    {
      num: '04',
      tag: 'DIRECT MANUFACTURER',
      title: 'Izmir Factory QC · Turkey & Europe Export',
      desc: 'Direct factory accountability without middleman markups, locked FIN-01..FIN-04 batch consistency for multi-branch roll-outs, A.TR / EUR.1 docs and ISPM-15 crating.'
    }
  ]
};

// Fail-closed build-time check: verify every sector has >= 5,000 characters in TR (and rich EN parity)
function verifySectorEditorialLengths() {
  for (const key of [...SECTOR_KEYS, 'sektorler']) {
    const entry = SECTOR_EDITORIAL[key];
    if (!entry) throw new Error(`Missing SECTOR_EDITORIAL entry for ${key}`);
    const trChars = entry.chaptersTr.map(c => c.title + ' ' + c.paras.join(' ')).join(' ').length + entry.leadTr.length;
    const enChars = entry.chaptersEn.map(c => c.title + ' ' + c.paras.join(' ')).join(' ').length + entry.leadEn.length;
    if (trChars < 5000) {
      throw new Error(`Sector TR editorial under 5,000 chars for "${key}": got ${trChars} chars`);
    }
    if (enChars < 3800) {
      throw new Error(`Sector EN editorial too short for "${key}": got ${enChars} chars`);
    }
  }
}

verifySectorEditorialLengths();

function buildClientSectorsJs(HUBS) {
  const hubLookup = {};
  for (const h of HUBS) {
    if (SECTOR_EDITORIAL[h.key]) {
      hubLookup[h.key] = {
        key: h.key,
        enSlug: h.enSlug,
        trSlug: h.trSlug,
        enNav: h.enNav,
        trNav: h.trNav,
        enH1: h.enH1,
        trH1: h.trH1,
        enIntro: h.enIntro,
        trIntro: h.trIntro,
        visual: h.visual,
        faqsEn: h.faqsEn,
        faqsTr: h.faqsTr
      };
    }
  }
  const payload = {
    keys: SECTOR_KEYS,
    trust: TRUST_PILLARS,
    hubs: hubLookup,
    editorial: SECTOR_EDITORIAL
  };
  return 'window.PB_SECTORS_DATA=' + JSON.stringify(payload) + ';';
}

module.exports = {
  SECTOR_EDITORIAL,
  SECTOR_KEYS,
  TRUST_PILLARS,
  verifySectorEditorialLengths,
  buildClientSectorsJs
};
