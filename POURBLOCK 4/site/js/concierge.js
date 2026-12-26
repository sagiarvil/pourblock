// POURBLOCK 4/site/js/concierge.js
// POURBLOCK — PROJECT TERMINAL // 01
// Zero-dependency local Fuzzy Levenshtein NLP + Wall Niche & Appliance Bay Clearance Solver
// + Real /media/studio/ Photo & Live 1:1 CAD SVG Toggle + Real DXF/A4 & Fallback Generator
// + app.js Quote Cart Integration + Zero-Cost Dual Dispatch (/api/lead & /api/concierge/escalate + WhatsApp).
// Preserves #corpWa DOM/href and keeps #pbProjectTerminal as <aside role="dialog"> for Playwright compatibility.

(function () {
  'use strict';

  var kb = window.PB_CONCIERGE_KB;
  if (!kb || typeof document === 'undefined') return;

  var dock = document.getElementById('corpWa');
  var SIZE_KEYS = ['S', 'M', 'L'];
  var activeLang = document.body?.getAttribute('data-lang') === 'en' ? 'en' : 'tr';
  var basePath = document.body?.getAttribute('data-base') || '';
  var sessionId = 'PT-' + Math.random().toString(36).slice(2, 6).toUpperCase();

  var state = {
    contextKey: 'home',
    lockedSku: null,
    activeMode: '01',
    qaCatId: 0,
    qaPage: 0,
    browseOpen: false,
    lastQaId: null,
    lastQaSec: 0,
    variants: {},
    viewMode: {}, // 'photo' | 'cad'
    displayedSkus: ['PB-TP-01'],
    nicheCm: null,
    lastQuery: '',
    lastReadout: '',
    lastTopicIds: [],
    correctionLog: '',
    needsEscalation: false,
    formOpen: false,
    transcript: []
  };

  var UI = {
    tr: {
      dockSub: 'WhatsApp · Proje masası',
      cmdLabel: 'MİMARİ SORGU · ÖLÇÜ · CİHAZ · CAD',
      cmdHint: 'Yerel AI · 0 TL',
      cmdPlaceholder: 'Ölçü veya sorunuzu yazın...',
      cmdRun: 'ÇÖZÜMLE',
      readoutTitle: 'MÜHENDİSLİK ÇIKTISI',
      engineBadge: 'YEREL · <2ms',
      correctedPrefix: 'Algılanan terimler: ',
      modes: [
        { id: '01', label: 'Ölçüye Göre Bul', q: '185 cm duvar boşluğuna uygun tesisatsız kahve istasyonu' },
        { id: '02', label: '1:1 DXF & A4 Föy', q: '1:1 AutoCAD DXF çizimleri ve A4 teknik şartname föyleri' },
        { id: '03', label: 'Numune & Yüzey', q: 'FIN-01..FIN-04 malzeme detayı ve fiziksel numune kutusu talebi' },
        { id: '04', label: 'Fiyat & Teklif', q: 'Kurumsal proje fiyat teklifi, toplu iskonto ve teslim süresi' }
      ],
      chips: [
        ['≤ 180 cm Klinik Ünite', '175 cm boslugum var klinige khve kosesi su tesısatı lazm mı'],
        ['58 cm Makine Nişi', '58 cm yuksekliginde Franke kahve makinemiz ust nise sigar mi'],
        ['Bir Boy Büyüğü?', 'Bir boy büyüğü kaç cm?'],
        ['Traverten Yüzey', 'Traverten yüzey uygula']
      ],
      actOpen: 'Modeli Aç',
      actDxf: '1:1 DXF ↓',
      actA4: 'A4 Şartname ↗',
      actRfq: '+ Teklife Ekle',
      actRfqDone: '✓ Teklifte (Aç)',
      viewPhoto: 'FOTO',
      viewCad: 'CAD',
      footerTitle: 'PROJE MASASI & AKTARIM',
      footerRight: 'Sıfır API maliyeti',
      btnLeaveContact: 'Bize Yazın (Dönüş)',
      btnWaDispatch: 'WhatsApp ile Gönder ↗',
      fldName: 'Ad Soyad / Firma *',
      fldContact: 'E-posta veya Telefon *',
      fldNote: 'Adet, şehir veya özel ölçü notu',
      btnSendLead: 'Proje Masasına İlet →',
      leadSentOk: 'Talebiniz POURBLOCK Proje Masası’na kaydedildi. Dilerseniz aynı özeti WhatsApp üzerinden de iletebilirsiniz.',
      nicheFitLabel: 'NİŞ',
      marginLabel: 'L/R PAY'
    },
    en: {
      dockSub: 'WhatsApp · Project desk',
      cmdLabel: 'QUERY · SIZE · APPLIANCE · CAD',
      cmdHint: 'Local AI · $0 API',
      cmdPlaceholder: 'Enter size or question...',
      cmdRun: 'SOLVE',
      readoutTitle: 'ENGINEERING READOUT',
      engineBadge: 'LOCAL · <2ms',
      correctedPrefix: 'Normalized intent: ',
      modes: [
        { id: '01', label: 'Match by Size', q: 'Plumbing-free coffee station for 185 cm wall niche' },
        { id: '02', label: '1:1 DXF & A4 Spec', q: '1:1 AutoCAD DXF drawings and A4 specification sheets' },
        { id: '03', label: 'Surface Samples', q: 'FIN-01..FIN-04 architectural material specs and sample box request' },
        { id: '04', label: 'Quote & Lead Time', q: 'Commercial unit pricing, bulk trade discount and delivery lead time' }
      ],
      chips: [
        ['≤ 180 cm Clinic Unit', '175 cm niche plumbing-free clinic coffee unit'],
        ['58 cm Machine Bay', 'Does a 58 cm tall Franke coffee machine fit inside upper bay?'],
        ['Next Larger Size?', 'Switch to next larger width'],
        ['Travertine Finish', 'Apply Travertine finish']
      ],
      actOpen: 'Open Model',
      actDxf: '1:1 DXF ↓',
      actA4: 'A4 Spec ↗',
      actRfq: '+ Add to Quote',
      actRfqDone: '✓ In Quote (Open)',
      viewPhoto: 'PHOTO',
      viewCad: 'CAD',
      footerTitle: 'PROJECT DESK DISPATCH',
      footerRight: 'Zero API cost',
      btnLeaveContact: 'Request Callback',
      btnWaDispatch: 'Send via WhatsApp ↗',
      fldName: 'Name / Company *',
      fldContact: 'Email or WhatsApp Phone *',
      fldNote: 'Quantity, city or custom size note',
      btnSendLead: 'Send to Project Desk →',
      leadSentOk: 'Your brief has been logged with the POURBLOCK Project Desk. You may also share it via WhatsApp.',
      nicheFitLabel: 'NICHE',
      marginLabel: 'L/R GAP'
    }
  };

  /* ---- Simplified, customer-friendly copy with smart connected navigation ---- */
  Object.assign(UI.tr, {
    hello: 'Size nasıl yardımcı olalım?',
    helloSub: 'Ölçünüze göre model seçimi, alternatif karşılaştırma, teknik çizim ve teklif.',
    quick: [
      { id: 'size', label: 'Ölçüye Göre', hint: 'Duvar boşluğu' },
      { id: 'quote', label: 'Teklif İste', hint: 'Hızlı dönüş' },
      { id: 'cad', label: '1:1 CAD / A4', hint: 'DXF & Föy' }
    ],
    sizePrompt: 'Duvar boşluğunuzun genişliğini ve kullanım alanını yazın; sığan en uygun modelleri ve alternatiflerini hemen çıkaralım. Örnek: **185 cm klinik kahve köşesi**',
    cmdPlaceholder: 'Ölçü veya sorunuzu yazın...',
    cmdRun: 'Sor',
    askedPrefix: 'Sorunuz:',
    linksTitle: 'İlgili Sayfa ve Bölümler',
    nextTitle: 'Bağlantılı Sorular & Alternatifler',
    startersTitle: 'Hazır Kurumsal Sorular',
    cycleMore: 'Diğer sorular ↻',
    browseShow: 'Hazır Sorulara Göz At (9 Kategori · 1.130 Soru)',
    browseHide: 'Hazır Soru Rehberini Gizle ▲',
    suggestTitle: 'Eşleşen hazır sorular:',
    more: 'Devamını oku', less: 'Kısalt',
    cardOpen: 'Ürünü Gör', cardAdd: '+ Teklife Ekle', cardAdded: '✓ Teklifte (Aç)',
    toggleCad: '1:1 Çizim', togglePhoto: 'Fotoğraf',
    footWa: 'WhatsApp’tan yazın', footCall: 'Sizi arayalım',
    openFormChip: 'Teklif / Dönüş Formunu Aç ↓',
    fldName: 'Adınız / Firmanız', fldContact: 'Telefon veya e-posta', fldNote: 'Notunuz (isteğe bağlı)',
    btnSendLead: 'Gönder', leadTitle: 'Size dönüş yapalım',
    langBtn: 'EN', closeLbl: 'Kapat'
  });
  Object.assign(UI.en, {
    hello: 'How can we help?',
    helloSub: 'Space matching, alternative models, 1:1 CAD drawings and project quotes.',
    quick: [
      { id: 'size', label: 'By Size', hint: 'Wall niche' },
      { id: 'quote', label: 'Get Quote', hint: 'Fast reply' },
      { id: 'cad', label: '1:1 CAD / A4', hint: 'DXF & Spec' }
    ],
    sizePrompt: 'Type your available wall width and room type; we will match fitting models and alternatives. Example: **185 cm clinic coffee unit**',
    cmdPlaceholder: 'Enter size or question...',
    cmdRun: 'Ask',
    askedPrefix: 'Your question:',
    linksTitle: 'Related Pages & Components',
    nextTitle: 'Connected Questions & Alternatives',
    startersTitle: 'Ready-Made Corporate Q&As',
    cycleMore: 'More questions ↻',
    browseShow: 'Browse Ready-Made Q&As (9 Topics · 1,130 Q&As)',
    browseHide: 'Hide Ready-Made Q&A Guide ▲',
    suggestTitle: 'Matching ready-made questions:',
    more: 'Read more', less: 'Show less',
    cardOpen: 'View Product', cardAdd: '+ Add to Quote', cardAdded: '✓ In Quote (Open)',
    toggleCad: '1:1 Drawing', togglePhoto: 'Photo',
    footWa: 'Chat on WhatsApp', footCall: 'Request a call back',
    openFormChip: 'Open Callback / Quote Form ↓',
    fldName: 'Your name / company', fldContact: 'Phone or email', fldNote: 'Note (optional)',
    btnSendLead: 'Send', leadTitle: 'We will get back to you',
    langBtn: 'TR', closeLbl: 'Close'
  });
  UI.tr.actRfqDone = '✓ Teklifte (Aç)'; UI.en.actRfqDone = '✓ In Quote (Open)';

  /* =========================================================================
   * STAGE 1: ZERO-COST TR/EN FUZZY LEVENSHTEIN & PHONETIC NLP ENGINE
   * ========================================================================= */
  var TR_CHAR_MAP = {
    'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i',
    'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u'
  };

  function foldText(raw) {
    var s = String(raw || '');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      out += TR_CHAR_MAP[ch] || ch.toLowerCase();
    }
    return out
      .replace(/(.)\1{2,}/g, '$1')
      .replace(/[^a-z0-9.,+\-\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function applyPhoneticFixes(folded) {
    var fixes = [];
    var table = kb.phoneticFixes || {};
    var words = folded.split(' ').map(function (w) {
      if (table[w]) {
        fixes.push(w + '→' + table[w]);
        return table[w];
      }
      for (var len = w.length - 1; len >= 4; len--) {
        var sub = w.slice(0, len);
        if (table[sub]) {
          fixes.push(w + '→' + table[sub]);
          return table[sub];
        }
      }
      return w;
    });
    return { text: words.join(' '), fixes: fixes };
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    var la = a.length;
    var lb = b.length;
    if (Math.abs(la - lb) > 2) return 3;
    var prev = [];
    for (var j = 0; j <= lb; j++) prev[j] = j;
    for (var i = 1; i <= la; i++) {
      var curr = [i];
      var minRow = i;
      for (var k = 1; k <= lb; k++) {
        var cost = a[i - 1] === b[k - 1] ? 0 : 1;
        var val = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + cost);
        curr[k] = val;
        if (val < minRow) minRow = val;
      }
      if (minRow > 2) return 3;
      prev = curr;
    }
    return prev[lb];
  }

  function fuzzyWordMatch(queryWords, targetWord) {
    if (!targetWord) return 0;
    for (var i = 0; i < queryWords.length; i++) {
      var qw = queryWords[i];
      if (qw === targetWord) return 1.0;
      if (targetWord.length >= 4 && qw.length >= 4) {
        if (qw.indexOf(targetWord) === 0 || targetWord.indexOf(qw) === 0) return 0.92;
      }
      var maxEd = targetWord.length >= 6 ? 2 : (targetWord.length >= 4 ? 1 : 0);
      if (maxEd > 0 && qw.length >= 3) {
        var dist = editDistance(qw, targetWord);
        if (dist === 1) return 0.86;
        if (dist === 2 && maxEd >= 2) return 0.74;
        if (qw.length >= 6 && targetWord.length >= 5) {
          var stemDist = editDistance(qw.slice(0, targetWord.length), targetWord);
          if (stemDist <= 1) return 0.82;
        }
      }
    }
    return 0;
  }

  function fuzzyPhraseScore(normalizedQuery, queryWords, phrase) {
    var normPhrase = foldText(phrase);
    if (!normPhrase) return 0;
    if (normalizedQuery.indexOf(normPhrase) !== -1) return 1.0;
    var pWords = normPhrase.split(' ');
    var total = 0;
    for (var i = 0; i < pWords.length; i++) {
      total += fuzzyWordMatch(queryWords, pWords[i]);
    }
    return total / pWords.length;
  }

  function detectLanguage(rawText) {
    var raw = String(rawText || '');
    if (/[çğıöşüÇĞİÖŞÜ]/.test(raw)) return 'tr';
    var f = foldText(raw);
    var trHits = (f.match(/\b(merhaba|selam|olcu|bosluk|yerim|kahve|khve|banko|bnksu|karsilama|karsilma|klinik|ofis|fiyat|numune|cizim|otoket|tesisat|lazim|lazm|sigar|sigarmi|kac|boy|renk|almanya|sevkiyat|uygula|takim)\b/g) || []).length;
    var enHits = (f.match(/\b(hello|contact|width|niche|coffee|reception|desk|clinic|office|lobby|price|pricing|sample|shipping|delivery|lead|time|warranty|guarantee|plumbing|drawing|spec|quote|munich|germany|frankfurt|london|uk|paris|france|dubai|where|located|larger|smaller|finish|apply|switch)\b/g) || []).length;
    if (trHits > enHits) return 'tr';
    if (enHits > trHits) return 'en';
    return activeLang;
  }

  function extractDimensions(normText) {
    var numCm = null;
    var mmM = normText.match(/(\d{3,4})\s*mm\b/);
    var cmM = normText.match(/(\d{2,3})\s*cm\b/);
    var mtM = normText.match(/(\d(?:[.,]\d{1,2}))\s*(?:m|metre|meter)\b/);

    if (mmM) numCm = Math.round(parseInt(mmM[1], 10) / 10);
    else if (cmM) numCm = parseInt(cmM[1], 10);
    else if (mtM) numCm = Math.round(parseFloat(mtM[1].replace(',', '.')) * 100);

    var isAppliance = /\b(makine|makinesi|makinemiz|franke|wmf|nespresso|jura|espresso|otomat|brewer|machine|appliance|ust nis|yuksekliginde|tall)\b/.test(normText);
    var isDepth = /\b(derinlik|derinligi|depth|deep|koridor|corridor)\b/.test(normText);
    var isMin = /\b(en az|minimum|at least|uzeri|over)\b/.test(normText);

    return {
      cm: numCm,
      isAppliance: isAppliance,
      axis: isDepth ? 'depth' : 'width',
      mode: isMin ? 'min' : 'max'
    };
  }

  function findModel(sku) {
    return (kb.models || []).find(function (m) { return m.sku === sku; }) || null;
  }

  function getVariant(sku, prefSize, prefFin) {
    var m = findModel(sku);
    if (!m) return { size: 'M', finish: 'FIN-01' };
    if (!state.variants[sku]) {
      state.variants[sku] = { size: prefSize || 'M', finish: prefFin || m.defaultFinish };
    } else {
      if (prefSize) state.variants[sku].size = prefSize;
      if (prefFin) state.variants[sku].finish = prefFin;
    }
    return state.variants[sku];
  }

  /* =========================================================================
   * STAGE 2: LIVE ORTHOGRAPHIC CAD SVG + REAL STUDIO ASSET RESOLUTION
   * ========================================================================= */
  function buildOrthographicCadSvg(model, sizeKey, finishCode, nicheCm, compactMode) {
    var fin = kb.finishes.find(function (f) { return f.code === finishCode; }) || kb.finishes[0];
    var widths = model.widths || model.widthsCm;
    var wCm = widths[sizeKey] || widths.M;
    var hCm = model.height || model.heightCm;
    var dCm = model.depth || model.depthCm;

    var maxSceneCm = Math.max(wCm, nicheCm && nicheCm >= wCm ? nicheCm : wCm, 260) + 40;
    var maxHSceneCm = Math.max(hCm, 235) + 45;
    var vw = 420;
    var vh = compactMode ? 140 : 184;
    var scale = Math.min((vw - 64) / maxSceneCm, (vh - 40) / maxHSceneCm);

    var drawW = Math.round(wCm * scale);
    var drawH = Math.round(hCm * scale);
    var floorY = vh - 22;
    var x0 = Math.round((vw - drawW) / 2);
    var y0 = floorY - drawH;

    var svg = '<svg viewBox="0 0 ' + vw + ' ' + vh + '" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + model.sku + ' 1:1 CAD">';
    svg += '<line x1="16" y1="' + floorY + '" x2="' + (vw - 16) + '" y2="' + floorY + '" stroke="#32362e" stroke-width="1"/>';

    if (nicheCm && nicheCm >= wCm) {
      var nW = Math.round(nicheCm * scale);
      var nx0 = Math.round((vw - nW) / 2);
      var marginMm = Math.round(((nicheCm - wCm) * 10) / 2);
      svg += '<rect x="' + nx0 + '" y="' + (y0 - 6) + '" width="' + nW + '" height="' + (drawH + 6) + '" fill="none" stroke="#7fb996" stroke-width="1" stroke-dasharray="4 3"/>';
      svg += '<text x="' + (nx0 + 4) + '" y="' + (y0 - 9) + '" fill="#7fb996" font-family="JetBrains Mono, monospace" font-size="8.5">' + UI[activeLang].nicheFitLabel + ': ' + (nicheCm * 10) + 'mm (L/R +' + marginMm + 'mm)</text>';
    }

    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + drawW + '" height="' + drawH + '" fill="' + fin.primary + '" fill-opacity="0.22" stroke="#c4a877" stroke-width="1.4"/>';

    if (model.collection === 'coffee' || model.collection === 'condiment' || model.collection === 'waiter' || model.collection === 'bar') {
      var counterH = Math.round(90 * scale);
      var counterY = floorY - counterH;
      var cols = sizeKey === 'S' ? 3 : 4;
      var colW = drawW / cols;
      for (var c = 1; c < cols; c++) {
        var cx = Math.round(x0 + c * colW);
        svg += '<line x1="' + cx + '" y1="' + counterY + '" x2="' + cx + '" y2="' + floorY + '" stroke="#c4a877" stroke-opacity="0.55" stroke-width="0.9"/>';
      }
      svg += '<line x1="' + x0 + '" y1="' + counterY + '" x2="' + (x0 + drawW) + '" y2="' + counterY + '" stroke="#f4f1ea" stroke-width="1.5"/>';

      if (model.collection === 'coffee' && model.cadStyle !== 'low_counter') {
        var portalPad = Math.max(8, Math.round(drawW * 0.11));
        var nicheTop = y0 + Math.max(10, Math.round(drawH * 0.18));
        svg += '<rect x="' + (x0 + portalPad) + '" y="' + nicheTop + '" width="' + (drawW - portalPad * 2) + '" height="' + (counterY - nicheTop) + '" fill="' + fin.secondary + '" fill-opacity="0.34" stroke="#c4a877" stroke-width="1"/>';
        svg += '<line x1="' + (x0 + portalPad + 3) + '" y1="' + (nicheTop + 2) + '" x2="' + (x0 + drawW - portalPad - 3) + '" y2="' + (nicheTop + 2) + '" stroke="#ffe3a3" stroke-width="1.8"/>';
      }
      if (model.collection === 'bar') {
        var vitX = Math.round(x0 + drawW * 0.44), vitW = Math.round(drawW * 0.20);
        svg += '<rect x="' + vitX + '" y="' + (counterY - 12) + '" width="' + vitW + '" height="24" fill="#d9eef7" fill-opacity="0.32" stroke="#ffe3a3" stroke-width="1"/>';
      }
      if (model.cadStyle === 'island_bridge') {
        svg += '<rect x="' + (x0 + 6) + '" y="' + y0 + '" width="' + (drawW - 12) + '" height="6" fill="#c4a877" fill-opacity="0.5"/>';
      }
      if (model.coolerBayMm && model.coolerBayMm !== '-') {
        var lx = Math.round(x0 + drawW - colW + 5);
        var lw = Math.max(8, Math.round(colW - 10));
        svg += '<line x1="' + lx + '" y1="' + (floorY - 6) + '" x2="' + (lx + lw) + '" y2="' + (floorY - 6) + '" stroke="#c4a877" stroke-width="1"/>';
        svg += '<line x1="' + lx + '" y1="' + (floorY - 10) + '" x2="' + (lx + lw) + '" y2="' + (floorY - 10) + '" stroke="#c4a877" stroke-width="1"/>';
      }
    } else {
      if (model.cadStyle === 'rx_clinica') {
        var splitX = Math.round(x0 + drawW * 0.58);
        var lowY = floorY - Math.round(76 * scale);
        svg += '<rect x="' + splitX + '" y="' + y0 + '" width="' + (x0 + drawW - splitX) + '" height="' + (lowY - y0) + '" fill="#0f0e0c"/>';
        svg += '<line x1="' + splitX + '" y1="' + lowY + '" x2="' + (x0 + drawW) + '" y2="' + lowY + '" stroke="#c4a877" stroke-width="1.4"/>';
      } else if (model.cadStyle === 'rx_monolith') {
        svg += '<rect x="' + (x0 + 10) + '" y="' + (y0 + 8) + '" width="' + (drawW - 20) + '" height="' + (drawH - 10) + '" fill="' + fin.secondary + '" fill-opacity="0.28" stroke="#ffe3a3" stroke-width="1.3"/>';
      } else if (model.cadStyle === 'rx_strata') {
        for (var fx = x0 + 8; fx < x0 + drawW - 6; fx += 7) {
          svg += '<line x1="' + fx + '" y1="' + (y0 + 4) + '" x2="' + fx + '" y2="' + (floorY - 4) + '" stroke="#c4a877" stroke-opacity="0.45" stroke-width="0.8"/>';
        }
      } else if (model.cadStyle === 'rx_dual_plaza') {
        svg += '<rect x="' + (x0 + 8) + '" y="' + (y0 - 4) + '" width="' + (drawW - 16) + '" height="4" fill="#d9eef7" fill-opacity="0.45" stroke="#f4f1ea" stroke-width="0.8"/>';
        svg += '<line x1="' + Math.round(x0 + drawW / 2) + '" y1="' + y0 + '" x2="' + Math.round(x0 + drawW / 2) + '" y2="' + floorY + '" stroke="#c4a877" stroke-opacity="0.5" stroke-width="1"/>';
      } else if (model.cadStyle === 'rx_cantilever') {
        var cSplit = Math.round(x0 + drawW * 0.65);
        var floatBottom = floorY - Math.round(28 * scale);
        svg += '<rect x="' + cSplit + '" y="' + floatBottom + '" width="' + (x0 + drawW - cSplit + 1) + '" height="' + (floorY - floatBottom) + '" fill="#0f0e0c"/>';
        svg += '<line x1="' + cSplit + '" y1="' + floatBottom + '" x2="' + (x0 + drawW) + '" y2="' + floatBottom + '" stroke="#c4a877" stroke-width="1.3"/>';
      }
    }

    svg += '<text x="' + Math.round(vw / 2) + '" y="' + (vh - 6) + '" text-anchor="middle" fill="#c4a877" font-family="JetBrains Mono, monospace" font-size="9">W:' + (wCm * 10) + ' · D:' + (dCm * 10) + ' · H:' + (hCm * 10) + ' mm [' + sizeKey + ' · ' + finishCode + ']</text>';
    svg += '</svg>';
    return svg;
  }

  function studioImgUrl(model, sizeKey, finishCode) {
    return basePath + 'media/studio/' + model.sku + '-' + finishCode + '-' + sizeKey + '.webp';
  }
  function realDxfUrl(model, sizeKey) {
    var w = (model.widths || model.widthsCm)[sizeKey] || model.widths.M;
    return basePath + 'technical/dxf/' + model.sku + '-' + w + 'cm.dxf';
  }
  function realSheetUrl(model, sizeKey, finishCode) {
    var w = (model.widths || model.widthsCm)[sizeKey] || model.widths.M;
    return basePath + 'technical/sheets/' + activeLang + '-' + model.sku + '-' + w + 'cm-' + finishCode + '.html';
  }

  // Fallback client-side AutoCAD R2000 1:1 DXF generator (used when offline or direct trigger)
  function downloadClientDxf(model, sizeKey, finishCode) {
    var wMm = ((model.widths || model.widthsCm)[sizeKey] || model.widths.M) * 10;
    var hMm = (model.height || model.heightCm) * 10;
    var dMm = (model.depth || model.depthCm) * 10;
    function rect(layer, x1, y1, x2, y2) {
      return [
        '0', 'LINE', '8', layer, '10', x1, '20', y1, '30', '0', '11', x2, '21', y1, '31', '0',
        '0', 'LINE', '8', layer, '10', x2, '20', y1, '30', '0', '11', x2, '21', y2, '31', '0',
        '0', 'LINE', '8', layer, '10', x2, '20', y2, '30', '0', '11', x1, '21', y2, '31', '0',
        '0', 'LINE', '8', layer, '10', x1, '20', y2, '30', '0', '11', x1, '21', y1, '31', '0'
      ].join('\n');
    }
    var entities = [rect('PB_FRONT_ELEVATION_MM', 0, 0, wMm, hMm), rect('PB_PLAN_FOOTPRINT_MM', 0, -dMm - 400, wMm, -400)];
    if (model.collection === 'coffee') entities.push(rect('PB_COUNTER_900MM', 0, 0, wMm, 900));
    var content = ['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES', entities.join('\n'), '0', 'TEXT', '8', 'PB_ANNOTATION', '10', '40', '20', String(hMm + 120), '30', '0', '40', '65', '1', 'POURBLOCK ' + model.sku + ' ' + model.nameEn + ' (' + wMm + 'x' + dMm + 'x' + hMm + ' mm - ' + finishCode + ')', '0', 'ENDSEC', '0', 'EOF'].join('\n');
    var blob = new Blob([content], { type: 'application/dxf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = model.sku + '-' + (wMm / 10) + 'cm.dxf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* =========================================================================
   * STAGE 2.5: PER-LANGUAGE LAZY-LOADED 1,130 B2B Q&A INVERTED INDEX (<2ms)
   * ========================================================================= */
  var _qaCache = {
    tr: { loaded: false, loading: null, list: [], byId: {}, bySec: {}, idx: null },
    en: { loaded: false, loading: null, list: [], byId: {}, bySec: {}, idx: null }
  };

  function getAssetVer() {
    var bodyAv = document.body && document.body.getAttribute('data-av');
    if (bodyAv) return bodyAv;
    var sEl = document.querySelector('script[src*="concierge.js"]');
    if (sEl && sEl.src && sEl.src.indexOf('?v=') !== -1) return sEl.src.split('?v=')[1].split('&')[0];
    return '5';
  }

  function decodeDictString(str, dict) {
    var out = String(str || '');
    if (!dict || !dict.length || out.indexOf('§') === -1) return out;
    for (var i = dict.length - 1; i >= 0; i--) {
      var tok = '§' + i.toString(36) + ';';
      if (out.indexOf(tok) !== -1) {
        out = out.split(tok).join(dict[i]);
      }
    }
    return out;
  }

  function hydrateLangPack(lang) {
    var slot = _qaCache[lang === 'en' ? 'en' : 'tr'];
    if (slot.loaded) return true;
    var pack = lang === 'en' ? window.PB_QA_PACK_EN : window.PB_QA_PACK_TR;
    if (!pack || !Array.isArray(pack.e)) return false;

    var dict = pack.d || [];
    var finList = kb.finishes || [];
    var szNames = ['S', 'M', 'L'];
    var list = new Array(pack.e.length);
    var byId = Object.create(null);
    var bySec = Object.create(null);

    for (var i = 0; i < pack.e.length; i++) {
      var r = pack.e[i];
      var flags = r[6] || 0;
      var finIdx = r[7];
      var obj = {
        id: r[0],
        sec: r[1],
        q: decodeDictString(r[2], dict),
        extra: r[3] || '',
        a: decodeDictString(r[4], dict),
        skus: r[5] ? r[5].split(',').filter(Boolean) : [],
        escalate: Boolean(flags & 1),
        preferSize: szNames[(flags >> 1) & 3] || 'M',
        preferFinish: (finIdx >= 0 && finList[finIdx]) ? finList[finIdx].code : null
      };
      list[i] = obj;
      byId[obj.id] = obj;
      if (!bySec[obj.sec]) bySec[obj.sec] = [];
      bySec[obj.sec].push(obj);
    }

    slot.list = list;
    slot.byId = byId;
    slot.bySec = bySec;
    slot.idx = null;
    slot.loaded = true;
    return true;
  }

  function ensureQaPack(lang) {
    var lg = lang === 'en' ? 'en' : 'tr';
    var slot = _qaCache[lg];
    if (hydrateLangPack(lg)) return Promise.resolve(true);
    if (slot.loading) return slot.loading;

    slot.loading = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = basePath + 'js/concierge-qa-' + lg + '.js?v=' + encodeURIComponent(getAssetVer());
      script.async = true;
      script.onload = function () {
        hydrateLangPack(lg);
        slot.loading = null;
        resolve(slot.loaded);
      };
      script.onerror = function () {
        slot.loading = null;
        resolve(false);
      };
      document.head.appendChild(script);
    });
    return slot.loading;
  }

  window.addEventListener?.('pb-qa-pack-ready', function (ev) {
    var lg = (ev && ev.detail === 'en') ? 'en' : 'tr';
    hydrateLangPack(lg);
    if (deskEl && !deskEl.hidden && !state.lastReadout) renderTerminalState(false);
  });

  function isCoreQaId(id) {
    return (
      id <= 170 ||
      (id >= 271 && id <= 392) ||
      (id >= 503 && id <= 552) ||
      (id >= 623 && id <= 644) ||
      (id >= 735 && id <= 754) ||
      (id >= 825 && id <= 846) ||
      (id >= 917 && id <= 980) ||
      id >= 1081
    );
  }

  var QA_STOP_WORDS = {
    ve: 1, veya: 1, ile: 1, icin: 1, mi: 1, mu: 1, midir: 1, mudur: 1, bir: 1, bu: 1, da: 1, de: 1,
    var: 1, yok: 1, musunuz: 1, misiniz: 1, yapiyor: 1, uretiyor: 1, uretiminiz: 1, uygun: 1, olarak: 1,
    nasil: 1, nedir: 1, hangi: 1, olan: 1, gibi: 1, daha: 1, cok: 1, hem: 1, ya: 1, biz: 1, siz: 1,
    do: 1, you: 1, are: 1, is: 1, can: 1, we: 1, our: 1, for: 1, the: 1, and: 1, or: 1, with: 1,
    in: 1, on: 1, to: 1, of: 1, a: 1, an: 1, your: 1, have: 1, what: 1, how: 1, which: 1, from: 1,
    that: 1, this: 1, be: 1, at: 1, as: 1, by: 1, it: 1, any: 1
  };

  function ensureQaLangIndex(lang) {
    var lg = lang === 'en' ? 'en' : 'tr';
    var slot = _qaCache[lg];
    if (!slot.loaded) hydrateLangPack(lg);
    if (slot.idx) return slot.idx;
    if (!slot.loaded) return { list: [], docs: [], inv: Object.create(null), df: Object.create(null), vocab: [], N: 1 };

    var list = slot.list;
    var inv = Object.create(null);
    var df = Object.create(null);
    var docs = new Array(list.length);
    var vocab = [];

    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var qNorm = foldText(item.q);
      var fullNorm = qNorm + (item.extra ? ' ' + item.extra : '');
      var qToks = qNorm.split(' ').filter(Boolean);
      var qSet = Object.create(null);
      for (var qt = 0; qt < qToks.length; qt++) qSet[qToks[qt]] = 1;

      var allToks = fullNorm.split(' ').filter(Boolean);
      var seenDoc = Object.create(null);
      var nums = [];
      for (var t = 0; t < allToks.length; t++) {
        var tok = allToks[t];
        if (tok.length < 2 || seenDoc[tok]) continue;
        seenDoc[tok] = 1;
        if (/^\d{2,4}$/.test(tok)) nums.push(parseInt(tok, 10));
        if (!inv[tok]) {
          inv[tok] = [];
          df[tok] = 0;
          if (tok.length >= 4 && !QA_STOP_WORDS[tok]) vocab.push(tok);
        }
        inv[tok].push(i);
        df[tok]++;
      }
      docs[i] = { qNorm: qNorm, qSet: qSet, allSet: seenDoc, nums: nums, len: qToks.length, core: isCoreQaId(item.id) };
    }

    slot.idx = { list: list, docs: docs, inv: inv, df: df, vocab: vocab, N: Math.max(1, list.length) };
    return slot.idx;
  }

  function tokenWeight(idx, tok) {
    if (QA_STOP_WORDS[tok]) return 0.15;
    var freq = idx.df[tok] || 1;
    return 1.0 + Math.log((idx.N + 1) / (freq + 1)) * 0.65;
  }

  // Exact country/city & regional corridor overview router (prevents sub-topic matrix hijack on generic shipping queries)
  var EXPORT_SUBTOPIC_RX = /\b(atr|eur\.?1|ispm|sandik|crate|crating|video|kalite kontrol|voltaj|110v|220v|priz|plug|fatura|kdv|vat|yangin|fire|bayi|distributor|paket|konteyner|container|gtip|hs code|incoterm|exw|fob|dap)\b/;
  var COUNTRY_ROUTE_RULES = [
    [/\b(almanya|berlin|munih|munich|frankfurt|dusseldorf|koln|cologne|hamburg|stuttgart|germany)\b/, 961],
    [/\b(hollanda|belcika|amsterdam|rotterdam|utrecht|bruksel|brussels|anvers|antwerp|netherlands|belgium)\b/, 962],
    [/\b(ingiltere|londra|manchester|birmingham|birlesik krallik|united kingdom|london|\buk\b)\b/, 963],
    [/\b(fransa|isvicre|luksemburg|paris|lyon|zurih|zurich|cenevre|geneva|basel|france|switzerland|luxembourg)\b/, 964],
    [/\b(avusturya|viyana|vienna|isvec|stockholm|danimarka|kopenhag|copenhagen|norvec|oslo|iskandinav|austria|nordic|scandinav)\b/, 965],
    [/\b(dubai|abu dabi|abu dhabi|bae|uae|emirates)\b/, 966],
    [/\b(suudi|riyad|riyadh|cidde|jeddah|dammam|saudi)\b/, 967],
    [/\b(katar|doha|kuveyt|kuwait|bahreyn|bahrain|umman|oman|korfez|qatar|gcc)\b/, 968],
    [/\b(azerbaycan|baku|kazakistan|almati|astana|ozbekistan|taskent|turkmenistan|azerbaijan|kazakhstan|uzbekistan)\b/, 969],
    [/\b(kktc|kibris|lefkosa|girne|gazimagusa|cyprus|nicosia|kyrenia)\b/, 970],
    [/\b(gurcistan|tiflis|batum|georgia|tbilisi|batumi)\b/, 971],
    [/\b(romanya|bukres|bulgaristan|sofya|yunanistan|atina|selanik|romania|bucharest|bulgaria|sofia|greece|athens)\b/, 972],
    [/\b(sirbistan|arnavutluk|kosova|bosna|karadag|makedonya|serbia|albania|bosnia|montenegro)\b/, 973],
    [/\b(irak|erbil|bagdat|basra|iraq|baghdad)\b/, 974],
    [/\b(fas|cezayir|tunus|misir|libya|morocco|algeria|tunisia|egypt|north africa)\b/, 975],
    [/\b(nijerya|senegal|gana|kenya|etiyopya|tanzanya|nigeria|ghana|ethiopia|tanzania)\b/, 976],
    [/\b(abd|amerika|kanada|new york|miami|houston|toronto|usa|canada)\b/, 977],
    [/\b(italya|milano|roma|ispanya|madrid|barselona|portekiz|lizbon|italy|milan|spain|barcelona|portugal|lisbon)\b/, 978],
    [/\b(polonya|varsova|cekya|prag|macaristan|budapeste|poland|warsaw|czech|prague|hungary|budapest)\b/, 979]
  ];
  var TR_REGION_RULES = [
    [/\b(istanbul|maslak|levent|atasehir|sisli|ikitelli|tuzla|beylikduzu)\b/, 937],
    [/\b(ankara|cankaya|sogutozu|cukurambar|ostim|sincan)\b/, 938],
    [/\b(bursa|nilufer|nosab|dosab|gemlik|inegol)\b/, 940],
    [/\b(antalya|mugla|bodrum|fethiye|marmaris|kusadasi|aydin)\b/, 941],
    [/\b(kocaeli|gebze|dilovasi|izmit|cayirova|sakarya)\b/, 942],
    [/\b(adana|mersin|gaziantep)\b/, 943],
    [/\b(kayseri|konya|eskisehir)\b/, 944],
    [/\b(tekirdag|corlu|cerkezkoy|kapakli|trakya)\b/, 945],
    [/\b(samsun|trabzon|ordu|karadeniz)\b/, 946],
    [/\b(diyarbakir|sanliurfa|mardin|van)\b/, 947],
    [/\b(denizli|manisa|balikesir|canakkale)\b/, 948]
  ];

  function searchB2bQa(normQuery, qWords, lang, dim) {
    var idx = ensureQaLangIndex(lang);
    if (!idx.list.length || !qWords.length) return null;

    var candHits = Object.create(null);
    var meaningfulWords = [];
    var totalWeight = 0;
    var expandedMap = Object.create(null);

    for (var i = 0; i < qWords.length; i++) {
      var qw = qWords[i];
      if (qw.length < 2) continue;
      var w = tokenWeight(idx, qw);
      if (!QA_STOP_WORDS[qw]) {
        meaningfulWords.push(qw);
        totalWeight += w;
      }

      if (idx.inv[qw]) {
        expandedMap[qw] = { tok: qw, mult: 1.0, w: w };
        var postings = idx.inv[qw];
        for (var p = 0; p < postings.length; p++) candHits[postings[p]] = (candHits[postings[p]] || 0) + w;
      } else if (qw.length >= 4 && !QA_STOP_WORDS[qw]) {
        var bestTok = null;
        var bestMult = 0;
        for (var v = 0; v < idx.vocab.length; v++) {
          var vt = idx.vocab[v];
          var mult = 0;
          if (qw.length >= 5 && vt.length >= 5 && (qw.indexOf(vt) === 0 || vt.indexOf(qw) === 0)) {
            mult = 0.9;
          } else if (Math.abs(qw.length - vt.length) <= 2) {
            var ed = editDistance(qw, vt);
            if (ed === 1) mult = 0.86;
            else if (ed === 2 && qw.length >= 6 && vt.length >= 6) mult = 0.74;
          }
          if (mult > bestMult) {
            bestMult = mult;
            bestTok = vt;
            if (mult >= 0.9) break;
          }
        }
        if (bestTok) {
          var fw = tokenWeight(idx, bestTok);
          expandedMap[qw] = { tok: bestTok, mult: bestMult, w: fw };
          totalWeight += (fw - w);
          var fPost = idx.inv[bestTok];
          for (var fp = 0; fp < fPost.length; fp++) candHits[fPost[fp]] = (candHits[fPost[fp]] || 0) + fw * bestMult;
        }
      }
    }

    if (totalWeight <= 0.2) totalWeight = 1.0;

    var candIndices = Object.keys(candHits);
    if (!candIndices.length) return null;

    var bestItem = null;
    var bestScore = 0;

    for (var c = 0; c < candIndices.length; c++) {
      var di = parseInt(candIndices[c], 10);
      var doc = idx.docs[di];
      var item = idx.list[di];

      if (doc.qNorm === normQuery) {
        return { entry: item, score: 1.5 };
      }

      var matchedW = 0;
      var qTitleHits = 0;
      for (var m = 0; m < meaningfulWords.length; m++) {
        var mw = meaningfulWords[m];
        var em = expandedMap[mw];
        if (!em) continue;
        if (doc.qSet[em.tok]) {
          matchedW += em.w * em.mult * 1.12;
          qTitleHits++;
        } else if (doc.allSet[em.tok]) {
          matchedW += em.w * em.mult * 0.94;
        }
      }

      var recall = matchedW / totalWeight;
      var sc = recall;

      // Phrase / bigram continuity bonus
      if (normQuery.length >= 10 && doc.qNorm.indexOf(normQuery) !== -1) sc += 0.36;
      else if (doc.qNorm.length >= 12 && normQuery.indexOf(doc.qNorm) !== -1) sc += 0.32;

      for (var bg = 0; bg + 1 < qWords.length; bg++) {
        if (qWords[bg].length >= 3 && qWords[bg + 1].length >= 3) {
          var pair = qWords[bg] + ' ' + qWords[bg + 1];
          if (doc.qNorm.indexOf(pair) !== -1) sc += 0.12;
        }
      }

      // Core curated Q&A preference over verbose compositional matrix rows when user asks concise questions
      if (doc.core) sc += 0.11;
      if (qTitleHits >= 2 && doc.len <= 13) sc += 0.08;
      if (doc.len > 18 && meaningfulWords.length <= 4) sc -= 0.14;
      // Avoid generic colloquial openers (Q1121-1123) hijacking targeted technical queries
      if (item.id >= 1121 && item.id <= 1123 && meaningfulWords.length >= 2) sc -= 0.16;

      // Dimension alignment for explicit cm queries
      if (dim && dim.cm && !dim.isAppliance) {
        if (doc.nums.indexOf(dim.cm) !== -1) {
          sc += 0.28;
        } else if (doc.nums.length > 0 && ((item.id >= 171 && item.id <= 270) || (item.id >= 393 && item.id <= 502))) {
          // Penalize matrix rows hard-coded to a DIFFERENT explicit width (e.g., don't return 90 cm row for 180 cm query)
          sc -= 0.34;
        }
      }

      if (sc > bestScore) {
        bestScore = sc;
        bestItem = item;
      }
    }

    return bestItem ? { entry: bestItem, score: bestScore } : null;
  }

  function suggestLiveReadyQuestions(rawInput) {
    var clean = String(rawInput || '').trim();
    if (clean.length < 2) return [];
    var lang = detectLanguage(clean);
    var ph = applyPhoneticFixes(foldText(clean));
    var norm = ph.text;
    var qWords = norm.split(' ').filter(Boolean);
    if (!qWords.length) return [];

    var idx = ensureQaLangIndex(lang);
    var scores = [];

    for (var i = 0; i < idx.list.length; i++) {
      var doc = idx.docs[i];
      var item = idx.list[i];
      var sc = 0;
      if (doc.qNorm.indexOf(norm) !== -1) sc += 2.2;
      for (var w = 0; w < qWords.length; w++) {
        var qw = qWords[w];
        if (qw.length < 2) continue;
        if (doc.qSet[qw]) sc += 1.1;
        else if (doc.allSet[qw]) sc += 0.8;
        else if (qw.length >= 3 && doc.qNorm.indexOf(qw) !== -1) sc += 0.65;
      }
      // Prefer core concise curated items over long matrix permutations in autocomplete
      if (sc > 0 && doc.len <= 14) sc += 0.25;
      if (sc >= 0.95) scores.push({ item: item, sc: sc });
    }
    scores.sort(function (a, b) { return b.sc - a.sc || a.item.id - b.item.id; });
    var out = [];
    var seenText = Object.create(null);
    for (var k = 0; k < scores.length && out.length < 3; k++) {
      var qLabel = scores[k].item.q;
      if (!seenText[qLabel]) {
        seenText[qLabel] = 1;
        out.push({ id: scores[k].item.id, q: qLabel });
      }
    }
    return out;
  }

  function applyQaEntryToState(entry, lang, matchedFinish) {
    var chosenSkus = (entry.skus && entry.skus.length) ? entry.skus.slice(0, 2) : (state.lockedSku ? [state.lockedSku] : ['PB-TP-01']);
    var fin = matchedFinish ? matchedFinish.code : entry.preferFinish;
    chosenSkus.forEach(function (s) {
      if (findModel(s)) getVariant(s, entry.preferSize || 'M', fin || null);
    });
    state.lastQaId = entry.id;
    state.lastQaSec = entry.sec;
    return {
      readout: entry.a,
      skus: chosenSkus.filter(function (s) { return Boolean(findModel(s)); }),
      topicIds: ['B2B-QA-' + entry.sec],
      qaId: entry.id,
      qaSec: entry.sec,
      escalate: Boolean(entry.escalate),
      needsServerReasoning: false
    };
  }

  function getQaEntryById(id, lang) {
    var lg = lang === 'en' ? 'en' : 'tr';
    hydrateLangPack(lg);
    return _qaCache[lg].byId[id] || null;
  }

  /* =========================================================================
   * STAGE 3: MULTI-TURN, SPATIAL MATH & 1,130 B2B LIBRARY BRAIN (ZERO COST)
   * ========================================================================= */
  function solveUserQuery(rawQuery) {
    var lang = detectLanguage(rawQuery);
    activeLang = lang;
    hydrateLangPack(lang);

    var folded = foldText(rawQuery);
    var ph = applyPhoneticFixes(folded);
    var norm = ph.text;
    var qWords = norm.split(' ').filter(Boolean);
    var dim = extractDimensions(norm);

    state.correctionLog = ph.fixes.length ? ph.fixes.join(', ') : '';
    state.lastQaId = null;
    state.lastQaSec = 0;

    // 1. Bare greetings (NEVER pop open escalation form on hello/merhaba!)
    if (/^(merhaba|selam|selamlar|slm|mrb|gunaydin|iyi gunler|iyi aksamlar|kolay gelsin|hello|hi|hey|good morning|good afternoon|good evening)[!.?]*$/.test(norm)) {
      state.nicheCm = null;
      return {
        readout: lang === 'tr'
          ? 'Merhaba! Size **ölçüye göre model eşleştirme** (ör. *175 cm klinik kahve köşesi*), **karşılama bankosu seçimi**, **1:1 AutoCAD DXF** indirme veya **kurumsal proje teklifi** konularında hemen yardımcı olabilirim. Aşağıdaki 9 kategorili hazır sorulardan seçebilir veya doğrudan yazabilirsiniz.'
          : 'Welcome! I can assist with **wall-niche model matching** (e.g. *175 cm clinic coffee station*), **reception desk specification**, **1:1 AutoCAD DXF downloads** or **B2B project quotations**. Pick a category below or type your brief directly.',
        skus: state.lockedSku ? [state.lockedSku] : ['PB-TP-01', 'PB-RX-05'],
        topicIds: [],
        escalate: false,
        needsServerReasoning: false
      };
    }

    // 2. Direct Contact / Email / Phone / Address / Location (NEVER match Q102 magnetic notice board!)
    if (/\b(iletisim|bize ulasin|ulasmak|ulasabilir|telefon|tel no|adres|neredesiniz|nerede|konum|eposta|e posta|mail|contact|phone|email|address|where are you|located|location)\b/.test(norm) && !/\b(duyuru|pano|magnetic|notice)\b/.test(norm)) {
      state.nicheCm = null;
      var cUrl = lang === 'tr' ? 'https://pourblock.com/tr/iletisim.html' : 'https://pourblock.com/contact.html';
      return {
        readout: lang === 'tr'
          ? 'POURBLOCK Kurumsal Proje Masası — **İzmir, Türkiye** üretim merkezimizden Türkiye geneli ve Avrupa’ya hizmet veriyoruz. Kurumsal e-posta: **info@pourblock.com** · İletişim sayfası: ' + cUrl + ' · Doğrudan WhatsApp: https://wa.me/' + kb.waNumber
          : 'POURBLOCK Corporate Project Desk — manufacturing in **Izmir, Turkey**, shipping across Turkey, Europe and global markets. Corporate email: **info@pourblock.com** · Contact page: ' + cUrl + ' · Direct WhatsApp: https://wa.me/' + kb.waNumber,
        skus: [],
        topicIds: ['CONTACT'],
        escalate: false,
        needsServerReasoning: false
      };
    }

    // 3. Deterministic Short Commercial Intents (guarantees zero misrouting on 1-3 word queries)
    var matchedFinishQuick = null;
    kb.finishes.forEach(function (f) {
      (f.tokens || []).forEach(function (tok) {
        if (fuzzyPhraseScore(norm, qWords, tok) >= 0.85) matchedFinishQuick = f;
      });
    });

    if (/^(fiyat|fiyatlar|fiyati|fiyat listesi|maliyet|kac tl|kac lira|kac euro|price|prices|pricing|cost|how much|budget)$/.test(norm)) {
      var pEntry = getQaEntryById(626, lang);
      if (pEntry) return applyQaEntryToState(pEntry, lang, matchedFinishQuick);
    }
    if (/^(numune|kartela|numune kutusu|renk ornegi|sample|samples|sample box|swatch|swatches|finish box)$/.test(norm)) {
      var sEntry = getQaEntryById(517, lang);
      if (sEntry) return applyQaEntryToState(sEntry, lang, matchedFinishQuick);
    }
    if (/\b(kac gunde gelir|kac gun surer|teslim suresi|teslimat suresi|termin suresi|termin|lead time|delivery time)\b/.test(norm) && !dim.cm) {
      var lEntry = getQaEntryById(919, lang);
      if (lEntry) return applyQaEntryToState(lEntry, lang, matchedFinishQuick);
    }
    if (/^(garanti|garanti suresi|warranty|guarantee|garanti ne kadar|garanti kac yil)$/.test(norm)) {
      var wEntry = getQaEntryById(924, lang);
      if (wEntry) return applyQaEntryToState(wEntry, lang, matchedFinishQuick);
    }

    // 4. Exact Country & Turkish Regional Shipping Corridors when no specific export sub-topic is asked
    if (!EXPORT_SUBTOPIC_RX.test(norm) && qWords.length <= 6 && !dim.cm && !/\b(bayi|dealer|distributor|fiyat|price|numune|sample|kahve makine|franke|jura|wmf)\b/.test(norm)) {
      for (var cr = 0; cr < COUNTRY_ROUTE_RULES.length; cr++) {
        if (COUNTRY_ROUTE_RULES[cr][0].test(norm)) {
          var cEntry = getQaEntryById(COUNTRY_ROUTE_RULES[cr][1], lang);
          if (cEntry) return applyQaEntryToState(cEntry, lang, matchedFinishQuick);
        }
      }
      for (var rr = 0; rr < TR_REGION_RULES.length; rr++) {
        if (TR_REGION_RULES[rr][0].test(norm)) {
          var rEntry = getQaEntryById(TR_REGION_RULES[rr][1], lang, matchedFinishQuick);
          if (rEntry) return applyQaEntryToState(rEntry, lang, matchedFinishQuick);
        }
      }
    }

    var activeSku = state.displayedSkus[0] || state.lockedSku || 'PB-TP-01';
    var activeModel = findModel(activeSku) || kb.models[0];
    var activeVar = getVariant(activeModel.sku);
    var matchedFinish = matchedFinishQuick;

    var asksLarger = /\b(buyugu|genisi|next larger|next size|switch to larger)\b/.test(norm) || (qWords.length <= 6 && /\b(buyuk|genis|larger|wider|bigger)\b/.test(norm));
    var asksSmaller = (/\b(kucugu|dari|switch to compact|compact size)\b/.test(norm) || (qWords.length <= 6 && /\b(kucuk|dar|smaller|narrower)\b/.test(norm))) && !dim.cm;
    var asksPair = /\b(takim yap|bankoyla takim|kahveyle takim|pair with|matching desk|matching coffee)\b/.test(norm) || (qWords.length <= 5 && /\b(takim|eslestir|kombin|pair)\b/.test(norm));
    var asksDirectDxf = /\b(indir|download)\b/.test(norm) && /\b(dxf|autocad|cad|cizim)\b/.test(norm);

    if (asksDirectDxf) {
      if (typeof location !== 'undefined' && location.protocol?.startsWith('http')) {
        var dlA = document.createElement('a');
        dlA.href = realDxfUrl(activeModel, activeVar.size);
        dlA.download = activeModel.sku + '-' + activeModel.widths[activeVar.size] + 'cm.dxf';
        document.body.appendChild(dlA);
        dlA.click();
        dlA.remove();
      } else {
        downloadClientDxf(activeModel, activeVar.size, activeVar.finish);
      }
      return {
        readout: lang === 'tr'
          ? '**' + activeModel.nameTr + ' (' + activeModel.sku + ' · ' + activeModel.widths[activeVar.size] + ' cm)** için 1:1 milimetrik AutoCAD R2000 `.dxf` çizim dosyası indirildi.'
          : '1:1 millimeter AutoCAD R2000 `.dxf` drawing triggered for **' + activeModel.nameEn + ' (' + activeModel.sku + ' · ' + activeModel.widths[activeVar.size] + ' cm)**.',
        skus: [activeModel.sku],
        escalate: false
      };
    }

    if (asksLarger && !dim.cm) {
      var nextMap = { S: 'M', M: 'L', L: 'L' };
      var newSz = nextMap[activeVar.size] || 'L';
      getVariant(activeModel.sku, newSz, matchedFinish ? matchedFinish.code : null);
      var wNew = activeModel.widths[newSz];
      return {
        readout: lang === 'tr'
          ? '**' + activeModel.nameTr + ' (' + activeModel.sku + ')** bir üst genişlik olan **' + newSz + ': ' + wNew + ' cm (' + (wNew * 10) + ' mm)** varyantına geçirildi. (Standart aralık: S:' + activeModel.widths.S + ' / M:' + activeModel.widths.M + ' / L:' + activeModel.widths.L + ' cm).'
          : 'Switched **' + activeModel.nameEn + ' (' + activeModel.sku + ')** to size **' + newSz + ': ' + wNew + ' cm (' + (wNew * 10) + ' mm)**. (Standard range: S:' + activeModel.widths.S + ' / M:' + activeModel.widths.M + ' / L:' + activeModel.widths.L + ' cm).',
        skus: [activeModel.sku],
        escalate: false
      };
    }

    if (asksSmaller) {
      var prevMap = { L: 'M', M: 'S', S: 'S' };
      var smSz = prevMap[activeVar.size] || 'S';
      getVariant(activeModel.sku, smSz, matchedFinish ? matchedFinish.code : null);
      var wSm = activeModel.widths[smSz];
      return {
        readout: lang === 'tr'
          ? '**' + activeModel.nameTr + ' (' + activeModel.sku + ')** kompakt **' + smSz + ': ' + wSm + ' cm (' + (wSm * 10) + ' mm)** varyantına alındı. Daha dar bir ünite için **Vitrina Gola (106 cm)** veya **Coffee Point (120 cm)** incelenebilir.'
          : 'Switched **' + activeModel.nameEn + ' (' + activeModel.sku + ')** to compact size **' + smSz + ': ' + wSm + ' cm (' + (wSm * 10) + ' mm)**. For tighter niches, consider **Vitrina Gola (106 cm)** or **Coffee Point (120 cm)**.',
        skus: [activeModel.sku],
        escalate: false
      };
    }

    if (matchedFinish && qWords.length <= 5) {
      getVariant(activeModel.sku, null, matchedFinish.code);
      return {
        readout: lang === 'tr'
          ? '**' + activeModel.nameTr + ' (' + activeModel.sku + ')** üzerine **' + matchedFinish.code + ' — ' + matchedFinish.nameTr + '** mimari yüzeyi uygulandı. Stüdyo görseli, A4 föy ve CAD bağlantıları güncellendi.'
          : 'Applied **' + matchedFinish.code + ' — ' + matchedFinish.nameEn + '** surface palette to **' + activeModel.nameEn + ' (' + activeModel.sku + ')**.',
        skus: [activeModel.sku],
        escalate: false
      };
    }

    if (asksPair && !dim.cm) {
      var partner = findModel(activeModel.pairSku) || findModel('PB-RX-05');
      var sharedFin = matchedFinish ? matchedFinish.code : activeVar.finish;
      getVariant(activeModel.sku, null, sharedFin);
      getVariant(partner.sku, 'M', sharedFin);
      return {
        readout: lang === 'tr'
          ? 'MİMARİ TAKIM EŞLEŞMESİ: **' + activeModel.nameTr + ' (' + activeModel.sku + ')** ile uyumlu **' + partner.nameTr + ' (' + partner.sku + ')** **' + sharedFin + '** paletinde eşleştirildi.'
          : 'ARCHITECTURAL SUITE PAIRING: Matched **' + activeModel.nameEn + ' (' + activeModel.sku + ')** with **' + partner.nameEn + ' (' + partner.sku + ')** in unified **' + sharedFin + '** finish.',
        skus: [activeModel.sku, partner.sku],
        escalate: false
      };
    }

    // Appliance / Coffee Machine Internal Niche Height Calculation
    if (dim.cm && dim.isAppliance) {
      var machineMm = dim.cm * 10;
      state.nicheCm = null;
      var fittingCoffee = kb.models.filter(function (m) {
        return m.collection === 'coffee' && (m.applianceBayHeightMm || 0) >= machineMm + 25;
      }).sort(function (a, b) { return a.applianceBayHeightMm - b.applianceBayHeightMm; });

      if (fittingCoffee.length) {
        var bestApp = fittingCoffee[0];
        var spareMm = bestApp.applianceBayHeightMm - machineMm;
        getVariant(bestApp.sku, 'M', matchedFinish ? matchedFinish.code : null);
        var secondApp = fittingCoffee.length > 1 ? fittingCoffee[1] : null;
        var skusOut = secondApp ? [bestApp.sku, secondApp.sku] : [bestApp.sku];
        return {
          readout: lang === 'tr'
            ? 'CİHAZ NİŞİ KONTROLÜ: **' + machineMm + ' mm (' + dim.cm + ' cm)** yüksekliğindeki kahve makineniz **' + bestApp.nameTr + ' (' + bestApp.sku + ')** modelinin **' + bestApp.applianceBayHeightMm + ' mm** iç cihaz nişine rahatça sığar (**+' + spareMm + ' mm** üst havalandırma/servis payı kalır). Üstü tamamen açık kurulum isterseniz **Endüstri (PB-HT-01)** tercih edilebilir.'
            : 'APPLIANCE BAY CHECK: Your **' + machineMm + ' mm (' + dim.cm + ' cm)** machine fits cleanly inside **' + bestApp.nameEn + ' (' + bestApp.sku + ')** (**' + bestApp.applianceBayHeightMm + ' mm** internal bay height, leaving **+' + spareMm + ' mm** top service clearance).',
          skus: skusOut,
          escalate: false
        };
      }
      getVariant('PB-HT-01', 'M', null);
      return {
        readout: lang === 'tr'
          ? 'CİHAZ NİŞİ KONTROLÜ: **' + machineMm + ' mm** yüksekliğindeki ekipman kapalı portal nişlerinden (maks. 680 mm) daha yüksektir. Üst kotu tamamen açık olan **Endüstri (PB-HT-01)** veya ışık köprülü **Atrium (PB-IS-01 · 950 mm)** tam uyumludur.'
          : 'APPLIANCE BAY CHECK: At **' + machineMm + ' mm** tall, your equipment exceeds enclosed portal bays (max 680 mm). Open-top **Industry (PB-HT-01)** or **Atrium (PB-IS-01 · 950 mm)** accommodates it directly.',
        skus: ['PB-HT-01', 'PB-IS-01'],
        escalate: false
      };
    }

    // Score 1,130-entry Bilingual Corporate B2B Q&A Library (<2ms inverted index)
    var b2bMatch = searchB2bQa(norm, qWords, lang, dim);
    var wantsCustomSizeText = /\b(ozel olcu|ara olcu|custom size|bespoke|non standard|non-standard)\b/.test(norm);

    // Direct high-confidence B2B Q&A match when NO spatial wall-niche math is requested (or user explicitly asks custom/bespoke sizing or Section 9 commercial quote)
    if (b2bMatch && b2bMatch.score >= 0.88 && (!dim.cm || wantsCustomSizeText || b2bMatch.entry.sec === 9 && b2bMatch.entry.id <= 1100)) {
      state.nicheCm = null;
      return applyQaEntryToState(b2bMatch.entry, lang, matchedFinish);
    }

    // Score Single-Source-of-Truth Topic Intents (answers read directly from b2b-qa-library.json)
    var matchedTopics = [];
    (kb.topicIntents || []).forEach(function (topic) {
      var bestTopicScore = 0;
      topic.keywords.forEach(function (kw) {
        var sc = fuzzyPhraseScore(norm, qWords, kw);
        if (sc > bestTopicScore) bestTopicScore = sc;
      });
      if (bestTopicScore >= 0.78) matchedTopics.push({ topic: topic, score: bestTopicScore });
    });
    matchedTopics.sort(function (a, b) { return b.score - a.score; });

    // Score Models
    var wantsCondiment = fuzzyPhraseScore(norm, qWords, 'self servis') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'condiment') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'cop') >= 0.84 ||
      fuzzyPhraseScore(norm, qWords, 'pecete') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'waste station') >= 0.78;

    var wantsWaiter = fuzzyPhraseScore(norm, qWords, 'garson') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'restoran') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'restaurant') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'waiter') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'catal') >= 0.82;

    var wantsBar = fuzzyPhraseScore(norm, qWords, 'servis bankosu') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'coffee bar') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'service counter') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'barista') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'pasta vitrini') >= 0.8;

    var wantsReception = !wantsBar && (fuzzyPhraseScore(norm, qWords, 'karsilama') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'banko') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'bankosu') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'danisma') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'resepsiyon') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'hasta kabul') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'reception') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'desk') >= 0.82);

    var wantsCoffee = !wantsBar && !wantsCondiment && (fuzzyPhraseScore(norm, qWords, 'kahve') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'kosesi') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'ikram') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'kiosk') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'ada') >= 0.86 ||
      fuzzyPhraseScore(norm, qWords, 'konsol') >= 0.82 ||
      fuzzyPhraseScore(norm, qWords, 'coffee') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'refreshment') >= 0.78);

    var wantsClinic = fuzzyPhraseScore(norm, qWords, 'klinik') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'hastane') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'muayenehane') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'clinic') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'medical') >= 0.78;

    var wantsDual = fuzzyPhraseScore(norm, qWords, 'iki kisilik') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, '2 kisilik') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'cift kisilik') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'two receptionist') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'dual staff') >= 0.8;

    state.nicheCm = (dim.cm && !dim.isAppliance && dim.axis === 'width' && dim.mode === 'max') ? dim.cm : null;

    var candidateModels = kb.models.filter(function (m) {
      if (wantsCondiment && m.collection !== 'condiment') return false;
      if (wantsWaiter && m.collection !== 'waiter') return false;
      if (wantsBar && m.collection !== 'bar') return false;
      if (wantsReception && !wantsCoffee && m.collection !== 'reception') return false;
      if (wantsCoffee && !wantsReception && m.collection !== 'coffee') return false;
      if (dim.cm && !dim.isAppliance) {
        if (dim.axis === 'depth') {
          if (dim.mode === 'max' && m.depth > dim.cm) return false;
          if (dim.mode === 'min' && m.depth < dim.cm) return false;
        } else {
          var ws = [m.widths.S, m.widths.M, m.widths.L];
          var minW = Math.min.apply(null, ws);
          var maxW = Math.max.apply(null, ws);
          if (dim.mode === 'max' && minW > dim.cm) return false;
          if (dim.mode === 'min' && maxW < dim.cm) return false;
        }
      }
      return true;
    });

    if (dim.cm && !dim.isAppliance && candidateModels.length === 0) {
      state.nicheCm = null;
      if (b2bMatch && b2bMatch.score >= 0.58) {
        return applyQaEntryToState(b2bMatch.entry, lang, matchedFinish);
      }
      var minRef = wantsReception ? 'Strata (PB-RX-04 · min. 160 cm)' : 'Vitrina Gola (PB-KS-02 · min. 106 cm)';
      var refSku = wantsReception ? 'PB-RX-04' : 'PB-KS-02';
      getVariant(refSku, 'S', matchedFinish ? matchedFinish.code : null);
      return {
        readout: lang === 'tr'
          ? 'ÖZEL ÖLÇÜ & KOMPAKT ÜRETİM: Belirttiğiniz **' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** alan için üretici firma olarak ara ölçülerde özel üretim yapabiliyoruz (en kompakt standart modülümüz: **' + minRef + '**). Net ölçünüzle teklif almak için **WhatsApp Proje Masamıza** yazabilir veya iletişim bilginizi bırakabilirsiniz.'
          : 'BESPOKE & COMPACT MILLWORK: For your **' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** clearance, our workshop fabricates bespoke intermediate widths alongside our most compact standard module (**' + minRef + '**). Connect via **WhatsApp** or leave your contact below for custom sizing.',
        skus: [refSku],
        escalate: true
      };
    }

    var scoredModels = candidateModels.map(function (m) {
      var sc = 0.35;
      (m.tokens || []).forEach(function (tok) {
        var fz = fuzzyPhraseScore(norm, qWords, tok);
        if (fz >= 0.78) sc += 0.34 * fz;
      });
      if (wantsClinic && (m.sku === 'PB-TP-03' || m.sku === 'PB-RX-02')) sc += 0.42;
      if (wantsDual && m.sku === 'PB-RX-06') sc += 0.46;
      if (dim.cm) {
        var fitWidths = [m.widths.S, m.widths.M, m.widths.L].filter(function (w) {
          return dim.mode === 'max' ? w <= dim.cm : w >= dim.cm;
        });
        if (fitWidths.length) {
          var bestFitW = dim.mode === 'max' ? Math.max.apply(null, fitWidths) : Math.min.apply(null, fitWidths);
          var ratio = dim.mode === 'max' ? (bestFitW / dim.cm) : (dim.cm / bestFitW);
          sc += 0.32 * ratio;
        }
      }
      if (wantsReception || wantsCoffee) sc += 0.16;
      return { model: m, score: sc };
    }).sort(function (a, b) { return b.score - a.score; });

    // Coordinated Reception + Coffee Suite Pairing when both requested
    if (wantsReception && wantsCoffee) {
      var rxList = scoredModels.filter(function (x) { return x.model.collection === 'reception'; });
      var cfList = scoredModels.filter(function (x) { return x.model.collection === 'coffee'; });
      var rxPick = wantsClinic ? (rxList.find(function (x) { return x.model.sku === 'PB-RX-02'; }) || rxList[0]) : rxList[0];
      var cfPick = wantsClinic ? (cfList.find(function (x) { return x.model.sku === 'PB-TP-03'; }) || cfList[0]) : cfList[0];
      if (rxPick && cfPick) {
        var suiteFin = matchedFinish ? matchedFinish.code : (wantsClinic ? 'FIN-03' : rxPick.model.defaultFinish);
        var chooseSz = function (mdl) {
          if (!dim.cm) return 'M';
          var opts = [['S', mdl.widths.S], ['M', mdl.widths.M], ['L', mdl.widths.L]].filter(function (o) { return o[1] <= dim.cm; });
          return opts.length ? opts[opts.length - 1][0] : 'S';
        };
        getVariant(rxPick.model.sku, chooseSz(rxPick.model), suiteFin);
        getVariant(cfPick.model.sku, chooseSz(cfPick.model), suiteFin);

        var pairText = lang === 'tr'
          ? 'BÜTÜNLEŞİK PROJE TAKIMI: Giriş için **' + rxPick.model.nameTr + ' (' + rxPick.model.sku + ')** karşılama bankosu ile ikram alanı için **' + cfPick.model.nameTr + ' (' + cfPick.model.sku + ')** ünitesi **' + suiteFin + '** yüzeyde eşleştirildi.'
          : 'COORDINATED ARCHITECTURAL SUITE: Paired **' + rxPick.model.nameEn + ' (' + rxPick.model.sku + ')** reception with **' + cfPick.model.nameEn + ' (' + cfPick.model.sku + ')** in **' + suiteFin + '**.';
        if (matchedTopics.length) {
          var tSrc = getQaEntryById(matchedTopics[0].topic.qaId, lang);
          if (tSrc) pairText += ' ' + tSrc.a;
        }
        return {
          readout: pairText,
          skus: [rxPick.model.sku, cfPick.model.sku],
          escalate: matchedTopics.some(function (t) { return t.topic.escalate; })
        };
      }
    }

    var hasStrongModel = scoredModels.length > 0 && (scoredModels[0].score >= 0.68 || dim.cm !== null);
    var hasTopic = matchedTopics.length > 0;

    // Prefer exact 1,130-library B2B answer when the user asked a specific corporate question without an explicit niche dimension
    if (!dim.cm && b2bMatch && b2bMatch.score >= 0.62 && (!hasStrongModel || scoredModels[0].score < 0.92 || b2bMatch.score >= 0.76)) {
      return applyQaEntryToState(b2bMatch.entry, lang, matchedFinish);
    }

    if (hasStrongModel || hasTopic) {
      var parts = [];
      var chosenSkus = [];
      var shouldEscalate = false;

      if (hasStrongModel && (dim.cm || scoredModels[0].score >= 0.72 || !hasTopic)) {
        var topM = scoredModels[0].model;
        var optSz = 'M';
        if (dim.cm && dim.axis === 'width') {
          var sList = [['S', topM.widths.S], ['M', topM.widths.M], ['L', topM.widths.L]];
          if (dim.mode === 'max') {
            var under = sList.filter(function (o) { return o[1] <= dim.cm; });
            if (under.length) optSz = under[under.length - 1][0];
          } else {
            var over = sList.filter(function (o) { return o[1] >= dim.cm; });
            if (over.length) optSz = over[0][0];
          }
        }
        var chosenFin = matchedFinish ? matchedFinish.code : (wantsClinic ? 'FIN-03' : topM.defaultFinish);
        getVariant(topM.sku, optSz, chosenFin);
        chosenSkus.push(topM.sku);

        if (scoredModels.length > 1 && scoredModels[1].score >= 0.74 && chosenSkus.length < 2) {
          var secM = scoredModels[1].model;
          var secSz = 'M';
          if (dim.cm && dim.axis === 'width') {
            var s2 = [['S', secM.widths.S], ['M', secM.widths.M], ['L', secM.widths.L]].filter(function (o) { return o[1] <= dim.cm; });
            if (s2.length) secSz = s2[s2.length - 1][0];
          }
          getVariant(secM.sku, secSz, chosenFin);
          chosenSkus.push(secM.sku);
        }

        var wChosen = topM.widths[optSz];
        if (dim.cm && dim.axis === 'width' && dim.mode === 'max') {
          var lrPayMm = Math.round(((dim.cm - wChosen) * 10) / 2);
          parts.push(lang === 'tr'
            ? '**' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** duvar boşluğunuza en uygun model: **' + topM.nameTr + ' (' + topM.sku + ')** — **' + optSz + ': ' + wChosen + ' × ' + topM.depth + ' × ' + topM.height + ' cm** (Sağ/sol **+' + lrPayMm + ' mm** temiz montaj payı). ' + topM.summaryTr
            : 'Optimal fit for your **' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** niche: **' + topM.nameEn + ' (' + topM.sku + ')** in **' + optSz + ': ' + wChosen + ' × ' + topM.depth + ' × ' + topM.height + ' cm** (**+' + lrPayMm + ' mm** L/R clearance). ' + topM.summaryEn
          );
        } else {
          parts.push(lang === 'tr'
            ? '**' + topM.nameTr + ' (' + topM.sku + ')** — ' + topM.summaryTr + ' Standart genişlikler: **S:' + topM.widths.S + ' / M:' + topM.widths.M + ' / L:' + topM.widths.L + ' cm**.'
            : '**' + topM.nameEn + ' (' + topM.sku + ')** — ' + topM.summaryEn + ' Standard widths: **S:' + topM.widths.S + ' / M:' + topM.widths.M + ' / L:' + topM.widths.L + ' cm**.'
          );
        }
      }

      if (hasTopic) {
        matchedTopics.slice(0, 2).forEach(function (mt) {
          var tEntry = getQaEntryById(mt.topic.qaId, lang);
          if (tEntry) parts.push(tEntry.a);
          if (mt.topic.escalate) shouldEscalate = true;
          if (!chosenSkus.length && mt.topic.suggestSkus && mt.topic.suggestSkus.length) {
            chosenSkus = mt.topic.suggestSkus.slice(0, 2);
            chosenSkus.forEach(function (s) { getVariant(s); });
          }
        });
      } else if (b2bMatch && b2bMatch.score >= 0.64) {
        state.lastQaId = b2bMatch.entry.id;
        state.lastQaSec = b2bMatch.entry.sec;
        parts.push(b2bMatch.entry.a);
        if (b2bMatch.entry.escalate) shouldEscalate = true;
      }

      if (!chosenSkus.length && state.lockedSku) chosenSkus = [state.lockedSku];

      return {
        readout: parts.join('\n\n'),
        skus: chosenSkus,
        topicIds: matchedTopics.map(function (mt) { return mt.topic.id; }),
        escalate: shouldEscalate,
        needsServerReasoning: false
      };
    }

    // Match remaining queries against 1,130 B2B Q&A library at relaxed threshold before falling back
    if (b2bMatch && b2bMatch.score >= 0.50) {
      return applyQaEntryToState(b2bMatch.entry, lang, matchedFinish);
    }

    // Abstract / open-ended semantic match against compiled HUBS FAQs (single source of truth from hubs.cjs)
    var bestFaq = null;
    var bestFaqScore = 0;
    (kb.faqs || []).forEach(function (faq) {
      var qTxt = foldText(lang === 'tr' ? (faq.qTr + ' ' + faq.aTr) : (faq.qEn + ' ' + faq.aEn));
      var hits = 0;
      qWords.forEach(function (qw) {
        if (qw.length >= 3 && qTxt.indexOf(qw) !== -1) hits++;
      });
      if (hits > bestFaqScore) {
        bestFaqScore = hits;
        bestFaq = faq;
      }
    });
    if (bestFaq && bestFaqScore >= 2) {
      var faqAns = lang === 'tr' ? bestFaq.aTr : bestFaq.aEn;
      return {
        readout: faqAns,
        skus: state.lockedSku ? [state.lockedSku] : [],
        escalate: false,
        needsServerReasoning: false
      };
    }

    // Abstract collection / superlative queries ("en küçük", "en büyük", "ofise kahve alanı", "lobiye şık banko")
    var asksSmallestModel = /\b(en kucuk|en dar|minimum|smallest|narrowest|most compact)\b/.test(norm);
    var asksLargestModel = /\b(en buyuk|en genis|maksimum|largest|widest|biggest)\b/.test(norm);
    if (asksSmallestModel || asksLargestModel) {
      var pickSku = asksSmallestModel ? (wantsReception ? 'PB-RX-04' : 'PB-KS-02') : (wantsReception ? 'PB-RX-03' : 'PB-HT-01');
      var pickM = findModel(pickSku);
      if (pickM) {
        getVariant(pickSku, asksSmallestModel ? 'S' : 'L', pickM.defaultFinish);
        return {
          readout: lang === 'tr'
            ? '**' + pickM.nameTr + ' (' + pickM.sku + ')** — ' + pickM.summaryTr + ' Ölçüler: **S:' + pickM.widths.S + ' / M:' + pickM.widths.M + ' / L:' + pickM.widths.L + ' cm**.'
            : '**' + pickM.nameEn + ' (' + pickM.sku + ')** — ' + pickM.summaryEn + ' Widths: **S:' + pickM.widths.S + ' / M:' + pickM.widths.M + ' / L:' + pickM.widths.L + ' cm**.',
          skus: [pickSku],
          escalate: false,
          needsServerReasoning: false
        };
      }
    }

    // Zero hallucination fallback -> allow Layer 2 (/api/concierge) server reasoning when online, else log gap & escalate
    logKnowledgeGap(rawQuery, lang);
    return {
      readout: lang === 'tr'
        ? 'PROJE MÜHENDİSLİĞİ İNCELEMESİ: Sorduğunuz detay standart katalog kurallarının dışında özel bir değerlendirme gerektiriyor. Yanlış bilgi üretmemek adına sorunuz özetlendi; **tek tıkla WhatsApp Proje Masamıza aktarabilir** veya iletişim bilginizi bırakabilirsiniz.'
        : 'ENGINEERING DESK ESCALATION: Your query involves project-specific parameters outside standard catalogue rules. Transmit the brief via **WhatsApp** or leave your contact below for direct engineering review.',
      skus: state.lockedSku ? [state.lockedSku] : [activeModel.sku],
      escalate: true,
      needsServerReasoning: true
    };
  }

  function logKnowledgeGap(queryText, lang) {
    try {
      var gaps = JSON.parse(localStorage.getItem('pb_concierge_gaps') || '[]');
      gaps.push({ ts: new Date().toISOString(), lang: lang, query: queryText, page: location.pathname });
      localStorage.setItem('pb_concierge_gaps', JSON.stringify(gaps.slice(-50)));
    } catch (_) {}
  }

  /* =========================================================================
   * STAGE 4: TERMINAL DOM (<aside role="dialog">), CONTEXTUAL #corpWa & DISPATCH
   * ========================================================================= */
  var deskEl = null;
  var backdropEl = null;

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderInlineSemanticUrl(rawUrl) {
    var u = String(rawUrl || '').trim();
    var isTr = activeLang === 'tr';
    if (u.indexOf('wa.me/') !== -1) {
      var waLbl = isTr ? 'WhatsApp Proje Masası ↗' : 'WhatsApp Project Desk ↗';
      return '<a class="pbtInlineLink is-wa" href="' + escHtml(buildWhatsAppUrl('')) + '" target="_blank" rel="noopener noreferrer">' + escHtml(waLbl) + '</a>';
    }
    var map = [
      ['kahve-koseleri', 'office-coffee-stations', 'office-coffee-stations.html', 'kahve-koseleri.html', 'Kahve Köşeleri →', 'Office Coffee Stations →'],
      ['karsilama-bankolari', 'reception-desks', 'reception-desks.html', 'karsilama-bankolari.html', 'Karşılama Bankoları →', 'Reception Desks →'],
      ['cafeler-icin-self-servis-servanti', 'condiment-and-waste-stations', 'condiment-and-waste-stations.html', 'cafeler-icin-self-servis-servanti.html', 'Cafeler için Self Servis Servantı →', 'Condiment & Waste Stations →'],
      ['restaurantlar-icin-garson-servanti', 'waiter-and-service-stations', 'waiter-and-service-stations.html', 'restaurantlar-icin-garson-servanti.html', 'Restaurantlar için Garson Servantı →', 'Waiter & Service Stations →'],
      ['cafeler-icin-kahve-servis-bankosu', 'coffee-bar-and-service-counters', 'coffee-bar-and-service-counters.html', 'cafeler-icin-kahve-servis-bankosu.html', 'Cafeler için Kahve Servis Bankosu →', 'Coffee Bar & Service Counters →'],
      ['mimari-yuzeyler', 'architectural-finishes', 'architectural-finishes.html', 'mimari-yuzeyler.html', 'Mimari Yüzeyler →', 'Architectural Finishes →'],
      ['proje-paketleri', 'project-suites', 'project-suites.html', 'proje-paketleri.html', 'Proje Paketleri →', 'Project Suites →'],
      ['mimar-ve-bayi-kutuphanesi', 'trade-and-cad-library', 'trade-and-cad-library.html', 'mimar-ve-bayi-kutuphanesi.html', 'Mimar & Bayi Kütüphanesi →', 'Architect & Trade Hub →'],
      ['tum-modeller', 'all-models', 'index.html#/all-models', 'index.html#/tum-modeller', 'Tüm Modeller →', 'All Models →']
    ];
    for (var i = 0; i < map.length; i++) {
      var row = map[i];
      if (u.indexOf(row[0]) !== -1 || u.indexOf(row[1]) !== -1) {
        var href = buildSiteHref(row[0], row[1], row[2], row[3]);
        var lbl = isTr ? row[4] : row[5];
        return '<a class="pbtInlineLink" href="' + escHtml(href) + '" data-nav-spa="1">' + escHtml(lbl) + '</a>';
      }
    }
    return '<a class="pbtInlineLink" href="' + escHtml(u) + '" target="_blank" rel="noopener">' + escHtml(u.replace(/^https?:\/\//, '')) + '</a>';
  }

  function formatRich(s) {
    // Extract backticked or raw URLs into placeholders first so escHtml doesn't mangle generated anchor tags
    var links = [];
    var tokenized = String(s || '').replace(/`?(https?:\/\/[^\s`)]+|pourblock\.com\/[^\s`)]+)`?/g, function (_m, urlPart) {
      var full = urlPart.indexOf('http') === 0 ? urlPart : ('https://' + urlPart);
      var cleaned = full.replace(/[.,;:!?]+$/, '');
      var trail = full.slice(cleaned.length);
      var idxTok = links.length;
      links.push(renderInlineSemanticUrl(cleaned));
      return '%%PBURL' + idxTok + '%%' + trail;
    });
    var html = escHtml(tokenized)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
    for (var i = 0; i < links.length; i++) {
      html = html.split('%%PBURL' + i + '%%').join(links[i]);
    }
    return html;
  }

  function compileBriefString(extraNote) {
    var chunks = ['[' + sessionId + ']'];
    if (state.displayedSkus.length) {
      chunks.push(state.displayedSkus.map(function (sku) {
        var m = findModel(sku);
        var v = getVariant(sku);
        var w = m ? m.widths[v.size] : '';
        return sku + ' (' + v.size + ':' + w + 'cm · ' + v.finish + ')';
      }).join(' + '));
    }
    if (state.nicheCm) chunks.push('Niş:' + state.nicheCm + 'cm');
    if (state.lastQuery) chunks.push('Soru:"' + state.lastQuery.slice(0, 100) + '"');
    if (extraNote) chunks.push('Not:' + extraNote);
    return chunks.join(' | ');
  }

  function buildWhatsAppUrl(extraNote) {
    var brief = compileBriefString(extraNote);
    var prefix = activeLang === 'tr'
      ? 'Merhaba POURBLOCK Proje Masası, Mimari Terminal Özeti: '
      : 'Hello POURBLOCK Project Desk, Terminal Specification Brief: ';
    return 'https://wa.me/' + kb.waNumber + '?text=' + encodeURIComponent(prefix + brief);
  }

  function detectSiteContext() {
    if (typeof page === 'string') {
      if (page === 'urun' && typeof idx === 'number' && kb.models[idx]) {
        state.contextKey = 'product';
        state.lockedSku = kb.models[idx].sku;
        var c = (typeof cfg !== 'undefined' && cfg[idx]) ? cfg[idx] : { s: 1, f: kb.models[idx].defaultFinishIdx };
        var sz = SIZE_KEYS[c.s] || 'M';
        var fn = kb.finishes[c.f]?.code || kb.models[idx].defaultFinish;
        getVariant(state.lockedSku, sz, fn);
        state.displayedSkus = [state.lockedSku];
        return;
      }
      if (page === 'kahve') { state.contextKey = 'coffee'; state.lockedSku = null; return; }
      if (page === 'bankolar') { state.contextKey = 'reception'; state.lockedSku = null; state.displayedSkus = ['PB-RX-05']; return; }
      if (page === 'self-servis-servanti') { state.contextKey = 'condiment'; state.lockedSku = null; state.displayedSkus = ['PB-CW-01']; return; }
      if (page === 'garson-servanti') { state.contextKey = 'waiter'; state.lockedSku = null; state.displayedSkus = ['PB-WS-01']; return; }
      if (page === 'kahve-servis-bankosu') { state.contextKey = 'bar'; state.lockedSku = null; state.displayedSkus = ['PB-CB-01']; return; }
      if (page === 'malzemeler') { state.contextKey = 'finishes'; state.lockedSku = null; return; }
      if (page === 'arsiv' || page === 'bayi-portali') { state.contextKey = 'technical'; state.lockedSku = null; return; }
    }
    var pName = ((location.pathname || '').split('/').pop() || '').replace(/\.html$/i, '').toLowerCase();
    if (pName && pName !== 'index') {
      var matchedM = (kb.models || []).find(function (m) {
        return m.sku.toLowerCase() === pName || (m.enSlug && m.enSlug.toLowerCase() === pName) || (m.trSlug && m.trSlug.toLowerCase() === pName);
      });
      if (matchedM) {
        state.contextKey = 'product';
        state.lockedSku = matchedM.sku;
        state.displayedSkus = [state.lockedSku];
        return;
      }
      if (pName === 'office-coffee-stations' || pName === 'coffee-stations' || pName === 'kahve-koseleri') { state.contextKey = 'coffee'; state.lockedSku = null; return; }
      if (pName === 'reception-desks' || pName === 'karsilama-bankolari') { state.contextKey = 'reception'; state.lockedSku = null; state.displayedSkus = ['PB-RX-05']; return; }
      if (pName === 'condiment-and-waste-stations' || pName === 'cafeler-icin-self-servis-servanti') { state.contextKey = 'condiment'; state.lockedSku = null; state.displayedSkus = ['PB-CW-01']; return; }
      if (pName === 'waiter-and-service-stations' || pName === 'restaurantlar-icin-garson-servanti') { state.contextKey = 'waiter'; state.lockedSku = null; state.displayedSkus = ['PB-WS-01']; return; }
      if (pName === 'coffee-bar-and-service-counters' || pName === 'cafeler-icin-kahve-servis-bankosu') { state.contextKey = 'bar'; state.lockedSku = null; state.displayedSkus = ['PB-CB-01']; return; }
      if (pName === 'architectural-finishes' || pName === 'finishes' || pName === 'mimari-yuzeyler' || pName === 'yuzeyler') { state.contextKey = 'finishes'; state.lockedSku = null; return; }
      if (pName === 'trade-and-cad-library' || pName === 'trade-library' || pName === 'mimar-ve-bayi-kutuphanesi' || pName === 'mimar-ve-bayi') { state.contextKey = 'technical'; state.lockedSku = null; return; }
    }
    state.contextKey = 'home';
    state.lockedSku = null;
  }

  function syncDockButton() {
    if (!dock) return;
    var prof = (kb.contextProfiles && kb.contextProfiles[state.contextKey]) || {
      overTr: 'POURBLOCK', ctaTr: 'Projenizi konuşalım.', overEn: 'POURBLOCK', ctaEn: 'Let’s discuss your project.'
    };
    var brandText = activeLang === 'tr' ? (state.contextKey === 'product' && state.lockedSku ? state.lockedSku : 'POURBLOCK') : (state.contextKey === 'product' && state.lockedSku ? state.lockedSku : 'POURBLOCK');
    var leadText = activeLang === 'tr' ? prof.ctaTr : prof.ctaEn;
    if (state.contextKey === 'product' && state.lockedSku) {
      var m = findModel(state.lockedSku);
      if (m) leadText = activeLang === 'tr' ? (m.nameTr + ' · Teklif & CAD.') : ('Specify ' + m.nameEn + '.');
    }
    var bEl = dock.querySelector('.corpWaBrand');
    var lEl = dock.querySelector('.corpWaLead');
    var mEl = dock.querySelector('.corpWaMeta span');
    if (bEl) { bEl.textContent = brandText; bEl.setAttribute('translate', 'no'); bEl.classList.add('notranslate'); }
    if (lEl) lEl.textContent = leadText;
    if (mEl) mEl.textContent = UI[activeLang].dockSub;
    dock.href = buildWhatsAppUrl('');
  }

  function addRfqItem(sku, btn) {
    var m = findModel(sku);
    if (!m) return;
    var v = getVariant(sku);
    var sIdx = SIZE_KEYS.indexOf(v.size);
    var fObj = kb.finishes.find(function (f) { return f.code === v.finish; }) || kb.finishes[0];

    if (btn.classList.contains('is-done')) {
      var qHash = activeLang === 'en' ? '#/quote-list' : '#/teklif-listesi';
      closeTerminal();
      if (typeof page === 'string') location.hash = qHash;
      else location.href = (activeLang === 'en' ? basePath + 'index.html' + qHash : 'index.html' + qHash);
      return;
    }

    if (typeof insert === 'function' && typeof added === 'function' && typeof P !== 'undefined') {
      var ok = insert({ i: m.index, s: sIdx >= 0 ? sIdx : 1, f: fObj.index, q: 1, brand: null });
      if (ok) {
        added(activeLang === 'tr' ? m.nameTr : m.nameEn);
        if (typeof page === 'string' && page === 'teklif-sepeti' && typeof refresh === 'function') refresh();
      }
    } else {
      try {
        var items = JSON.parse(localStorage.getItem('pb_rfq_items') || '[]');
        items.push({ sku: sku, size: v.size, widthCm: m.widths[v.size], finish: v.finish, qty: 1, ts: Date.now() });
        localStorage.setItem('pb_rfq_items', JSON.stringify(items));
      } catch (_) {}
    }
    btn.classList.add('is-done');
    btn.textContent = UI[activeLang].actRfqDone;
  }

  function shortenReadout(text) {
    var plain = String(text || '').trim();
    var sentences = plain.replace(/\n+/g, ' ¶ ').split(/(?<=[.!?])\s+/).filter(Boolean);
    var head = '';
    var i = 0;
    while (i < sentences.length && (head.length < 420 || i < 2)) { head += (head ? ' ' : '') + sentences[i]; i++; }
    var tail = sentences.slice(i).join(' ');
    return { head: head.replace(/ ¶ /g, '\n\n'), tail: tail.replace(/ ¶ /g, '\n\n').trim() };
  }

  function modelSlugForLang(model, isTr) {
    return isTr ? (model.trSlug || model.slug) : (model.enSlug || model.slug);
  }
  function finishSlugForLang(finCode, isTr) {
    var fObj = (kb.finishes || []).find(function (f) { return f.code === finCode; }) || kb.finishes[0];
    return fObj ? (isTr ? (fObj.trSlug || fObj.code.toLowerCase()) : (fObj.enSlug || fObj.code.toLowerCase())) : String(finCode || '').toLowerCase();
  }
  function buildSemanticProductHash(model, finCode, sizeKey, isTr) {
    var mSlug = modelSlugForLang(model, isTr);
    var fSlug = finishSlugForLang(finCode, isTr);
    var wCm = (model.widths || model.widthsCm)[sizeKey] || model.widths.M;
    return '#/' + (isTr ? 'urunler/' : 'products/') + mSlug + '/' + fSlug + '/' + wCm + 'cm';
  }

  // Build SPA-aware or canonical link href so links work seamlessly across index, product, hub & contact pages
  function buildSiteHref(trHash, enHash, enFile, trFile) {
    var isTr = activeLang === 'tr';
    var h = isTr ? trHash : enHash;
    if (typeof route === 'function' && h) return '#/' + h;
    if (isTr) return (basePath === '../' ? '' : 'tr/') + trFile;
    return basePath + enFile;
  }

  function defaultQaCatForContext() {
    if (state.contextKey === 'coffee') return 1;
    if (state.contextKey === 'reception') return 2;
    if (state.contextKey === 'finishes') return 3;
    if (state.contextKey === 'technical') return 4;
    if (typeof page === 'string' && page === 'paketler') return 5;
    var pName = ((location.pathname || '').split('/').pop() || '').replace(/\.html$/i, '').toLowerCase();
    if (pName === 'project-suites' || pName === 'proje-paketleri') return 5;
    if (pName === 'contact' || pName === 'iletisim') return 7;
    return 0;
  }

  function getCategoryPool(catId) {
    var lg = activeLang === 'en' ? 'en' : 'tr';
    hydrateLangPack(lg);
    var slot = _qaCache[lg];
    var cats = kb.qaCategories || [];
    var catObj = cats.find(function (c) { return c.id === catId; }) || cats[0];
    var out = [];
    var seen = Object.create(null);
    var preview = kb.qaFeaturedPreview || {};

    if (catId === 0 && state.contextKey === 'product' && state.lockedSku) {
      var lm = findModel(state.lockedSku);
      var isTr = activeLang === 'tr';
      var nm = lm ? (isTr ? lm.nameTr : lm.nameEn) : state.lockedSku;
      out.push(
        { id: 0, label: isTr ? (nm + ' 180 cm alana sığar mı?') : ('Does ' + nm + ' fit in 180 cm space?'), q: isTr ? (state.lockedSku + ' 180 cm bosluga sigar mi') : ('Does ' + state.lockedSku + ' fit in 180 cm space?') },
        { id: 0, label: isTr ? (nm + ' ile uyumlu modeli takım yap') : ('Pair ' + nm + ' with matching suite model'), q: isTr ? 'Uyumlu modelle takım yap' : 'Pair with matching desk or suite' }
      );
    }

    if (catObj && Array.isArray(catObj.featuredIds)) {
      catObj.featuredIds.forEach(function (fid) {
        var e = slot.byId[fid];
        if (e && !seen[e.id]) {
          seen[e.id] = 1;
          out.push({ id: e.id, label: e.q });
        } else if (!e && preview[fid] && !seen[fid]) {
          seen[fid] = 1;
          out.push({ id: fid, label: lg === 'en' ? preview[fid][1] : preview[fid][0] });
        }
      });
    }

    // Uncapped browse access to ALL 1,130 Q&As across every category!
    if (catId > 0 && slot.bySec[catId]) {
      var secList = slot.bySec[catId];
      for (var i = 0; i < secList.length; i++) {
        var se = secList[i];
        if (!seen[se.id]) {
          seen[se.id] = 1;
          out.push({ id: se.id, label: se.q });
        }
      }
    }
    return out;
  }

  function renderReadyMadeQaNavigatorHtml() {
    var copy = UI[activeLang];
    var isTr = activeLang === 'tr';
    var cats = kb.qaCategories || [];
    if (!cats.length) return '';

    if (state.lastReadout && !state.browseOpen) {
      return '<button type="button" class="pbtBrowseToggle" data-qa-browse-toggle="1"><span>' + escHtml(copy.browseShow) + '</span><i>▾</i></button>';
    }

    var pool = getCategoryPool(state.qaCatId);
    var pageSize = 4;
    var totalPages = Math.max(1, Math.ceil(pool.length / pageSize));
    var curPage = ((state.qaPage % totalPages) + totalPages) % totalPages;
    var slice = pool.slice(curPage * pageSize, curPage * pageSize + pageSize);

    var headBtn = state.lastReadout
      ? '<button type="button" class="pbtCycleBtn" data-qa-browse-toggle="1">' + escHtml(copy.browseHide) + '</button>'
      : '';
    var cycleHtml = totalPages > 1
      ? '<button type="button" class="pbtCycleBtn" data-qa-cycle="1">' + escHtml(copy.cycleMore + ' (' + (curPage + 1) + '/' + totalPages + ')') + '</button>'
      : '';

    var pillsHtml = cats.map(function (c) {
      var lbl = isTr ? c.labelTr : c.labelEn;
      var activeCls = c.id === state.qaCatId ? ' is-active' : '';
      return '<button type="button" class="pbtCatPill' + activeCls + '" data-qa-cat="' + c.id + '">' + escHtml(lbl) + '</button>';
    }).join('');

    var listHtml = slice.map(function (row) {
      if (row.id > 0) {
        return '<button type="button" class="pbtQaItem" data-qa-id="' + row.id + '"><span>' + escHtml(row.label) + '</span><i>→</i></button>';
      }
      return '<button type="button" class="pbtQaItem" data-ask-q="' + escHtml(row.q) + '"><span>' + escHtml(row.label) + '</span><i>→</i></button>';
    }).join('');

    return (
      '<div class="pbtStartersHead">' +
        '<span class="pbtSubLabel">' + escHtml(copy.startersTitle) + '</span>' +
        '<div class="pbtHeadBtns">' + cycleHtml + headBtn + '</div>' +
      '</div>' +
      '<div class="pbtCatBar" role="tablist">' + pillsHtml + '</div>' +
      '<div class="pbtQaList">' + listHtml + '</div>'
    );
  }

  // Build interconnected links to related site pages, suites, partner models, finishes & CAD archive
  function buildConnectedLinks() {
    var isTr = activeLang === 'tr';
    var links = [];
    var seen = {};
    function pushLink(label, href, attrs) {
      if (!label || !href || seen[href + label]) return;
      seen[href + label] = true;
      links.push({ label: label, href: href, attrs: attrs || '' });
    }

    var primarySku = state.displayedSkus[0] || state.lockedSku;
    var primaryModel = primarySku ? findModel(primarySku) : null;
    var primaryVar = primaryModel ? getVariant(primaryModel.sku) : null;
    var topics = state.lastTopicIds || [];

    // 1. If escalation / pricing / contact relevant, offer direct scroll-to-form + contact page
    if (state.needsEscalation) {
      pushLink(UI[activeLang].openFormChip, '#pbt-form', 'data-scroll-form="1" class="pbtSmartLink is-accent"');
      var contactHref = isTr ? (basePath === '../' ? 'iletisim.html' : 'tr/iletisim.html') : (basePath + 'contact.html');
      pushLink(isTr ? 'İletişim & İzmir Proje Masası ↗' : 'Contact & Izmir Project Desk ↗', contactHref, 'class="pbtSmartLink"');
    }

    // 2. Partner / Complementary Model Link (interconnects Coffee <-> Reception!)
    if (primaryModel && primaryModel.pairSku && state.displayedSkus.indexOf(primaryModel.pairSku) === -1) {
      var partner = findModel(primaryModel.pairSku);
      if (partner) {
        var pFin = primaryVar ? primaryVar.finish : partner.defaultFinish;
        var pagePrefix = isTr ? (basePath === '../' ? '' : 'tr/') : basePath;
        var pHash = buildSemanticProductHash(partner, pFin, 'M', isTr);
        var pHref = (typeof route === 'function')
          ? pHash
          : (pagePrefix + modelSlugForLang(partner, isTr) + '.html' + pHash);
        var pRole = partner.collection === 'reception' ? (isTr ? 'Uyumlu Banko: ' : 'Matching Desk: ') : (isTr ? 'Uyumlu Kahve: ' : 'Matching Coffee: ');
        pushLink(pRole + (isTr ? partner.nameTr : partner.nameEn) + ' →', pHref, 'class="pbtSmartLink" data-nav-spa="1"');
      }
    }

    // 3. Matching Turnkey Project Suite Link from kb.suites
    if (primaryModel && Array.isArray(kb.suites)) {
      var matchedSuite = kb.suites.find(function (s) {
        return (s.items || []).some(function (it) { return it.sku === primaryModel.sku; });
      });
      if (matchedSuite) {
        var sTitle = isTr ? matchedSuite.trTitle : matchedSuite.enTitle;
        var shortSuite = sTitle.length > 26 ? (isTr ? 'İlgili Proje Paketi' : 'Matching Project Suite') : sTitle;
        var trCat = matchedSuite.category === 'coffee' ? 'kahve-koseleri' : 'karsilama-bankolari';
        var enCat = matchedSuite.category === 'coffee' ? 'office-coffee-stations' : 'reception-desks';
        pushLink((isTr ? 'Paket: ' : 'Suite: ') + shortSuite + ' →', buildSiteHref('proje-paketleri/' + trCat, 'project-suites/' + enCat, 'project-suites.html', 'proje-paketleri.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      }
    }

    // 4. CAD Archive / Trade Library when CAD or technical topics active
    if (topics.indexOf('CAD-DXF-ARCHIVE') !== -1 || topics.indexOf('LOG-ELEVATOR-MODULAR') !== -1) {
      pushLink(isTr ? '504 Dosya CAD Arşivi →' : '504-File CAD Archive →', buildSiteHref('teknik-cad-arsivi', 'technical-cad-archive', 'technical/index.html', '../technical/index.html').replace('tr/../', ''), 'class="pbtSmartLink" data-nav-spa="1"');
      pushLink(isTr ? 'Mimar & Bayi Kütüphanesi →' : 'Architect & Trade Library →', buildSiteHref('mimar-ve-bayi-kutuphanesi', 'trade-and-cad-library', 'trade-and-cad-library.html', 'mimar-ve-bayi-kutuphanesi.html'), 'class="pbtSmartLink" data-nav-spa="1"');
    }

    // 5. Surface & Finish Library link (shows active finish code!)
    if (primaryVar) {
      pushLink((isTr ? 'Yüzey Kartelası (' + primaryVar.finish + ') →' : 'Finish Library (' + primaryVar.finish + ') →'), buildSiteHref('mimari-yuzeyler', 'architectural-finishes', 'architectural-finishes.html', 'mimari-yuzeyler.html'), 'class="pbtSmartLink" data-nav-spa="1"');
    }

    // 6. Collection Comparison link (8 Coffee Stations or 6 Reception Desks)
    if (primaryModel) {
      if (primaryModel.collection === 'coffee') {
        pushLink(isTr ? '8 Kahve Köşesini Karşılaştır →' : 'Compare All 8 Coffee Models →', buildSiteHref('kahve-koseleri', 'office-coffee-stations', 'office-coffee-stations.html', 'kahve-koseleri.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      } else if (primaryModel.collection === 'reception') {
        pushLink(isTr ? '6 Banko Modelini Karşılaştır →' : 'Compare All 6 Reception Desks →', buildSiteHref('karsilama-bankolari', 'reception-desks', 'reception-desks.html', 'karsilama-bankolari.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      } else if (primaryModel.collection === 'condiment') {
        pushLink(isTr ? 'Self Servis Servantları →' : 'Condiment & Waste Stations →', buildSiteHref('cafeler-icin-self-servis-servanti', 'condiment-and-waste-stations', 'condiment-and-waste-stations.html', 'cafeler-icin-self-servis-servanti.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      } else if (primaryModel.collection === 'waiter') {
        pushLink(isTr ? 'Garson Servantları →' : 'Waiter & Service Stations →', buildSiteHref('restaurantlar-icin-garson-servanti', 'waiter-and-service-stations', 'waiter-and-service-stations.html', 'restaurantlar-icin-garson-servanti.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      } else {
        pushLink(isTr ? 'Kahve Servis Bankoları →' : 'Coffee Bar & Service Counters →', buildSiteHref('cafeler-icin-kahve-servis-bankosu', 'coffee-bar-and-service-counters', 'coffee-bar-and-service-counters.html', 'cafeler-icin-kahve-servis-bankosu.html'), 'class="pbtSmartLink" data-nav-spa="1"');
      }
    } else {
      pushLink(isTr ? 'Proje Paketleri (6 Takım) →' : 'Project Suites (6 Sets) →', buildSiteHref('proje-paketleri', 'project-suites', 'project-suites.html', 'proje-paketleri.html'), 'class="pbtSmartLink" data-nav-spa="1"');
    }

    // 7. Live Quote Cart link when user has items in cart
    var cartQty = (typeof total === 'function') ? total() : 0;
    if (cartQty > 0) {
      pushLink((isTr ? 'Teklif Sepetiniz (' + cartQty + ') →' : 'Your Quote List (' + cartQty + ') →'), buildSiteHref('teklif-listesi', 'quote-list', 'index.html#/quote-list', 'index.html#/teklif-listesi'), 'class="pbtSmartLink is-accent" data-nav-spa="1"');
    }

    return links.slice(0, 4);
  }

  // Build non-repeating, context-connected follow-up & alternative questions
  function buildFollowUpQuestions() {
    var isTr = activeLang === 'tr';
    var asked = state.transcript
      .filter(function (t) { return t.role === 'user'; })
      .map(function (t) { return foldText(t.text); });

    function wasAsked(keywordRx) {
      return asked.some(function (a) { return keywordRx.test(a); });
    }

    var pool = [];
    var primarySku = state.displayedSkus[0] || state.lockedSku;
    var m = primarySku ? findModel(primarySku) : null;
    var v = m ? getVariant(m.sku) : null;
    var partner = (m && m.pairSku) ? findModel(m.pairSku) : null;

    if (m && m.collection === 'coffee') {
      if (partner && state.displayedSkus.length < 2 && !wasAsked(/\b(takim|eslestir|pair|suite)\b/)) {
        pool.push(isTr
          ? ['Uyumlu ' + partner.nameTr + ' bankosuyla takım yap', 'Uyumlu bankoyla takım yap']
          : ['Pair with matching ' + partner.nameEn + ' desk', 'Pair with matching desk']);
      }
      if (!wasAsked(/\b(tesisat|su|gider|plumb|water)\b/)) {
        pool.push(isTr
          ? ['Su tesisatı veya gider gerekir mi?', m.sku + ' su tesisati ve gider gerekiyor mu?']
          : ['Does it require water plumbing?', 'Does ' + m.sku + ' require water plumbing?']);
      }
      if (!wasAsked(/\b(makine|franke|ust nis|machine|appliance)\b/)) {
        pool.push(isTr
          ? ['Kahve makinem üst boşluğa sığar mı?', '58 cm yuksekliginde kahve makinemiz ust nise sigar mi?']
          : ['Will a 58 cm coffee machine fit?', 'Does a 58 cm tall coffee machine fit inside upper bay?']);
      }
      if (!m.hasCooler && !wasAsked(/\b(sogutucu|buzdolabi|cooler|fridge)\b/)) {
        pool.push(isTr
          ? ['Mini buzdolabı yuvalı alternatifleri göster', 'Mini buzdolabi ve sogutucu yuvali kahve kosesi modelleri']
          : ['Show alternatives with mini-cooler bay', 'Office coffee stations with under-counter mini-cooler bay']);
      } else if (m.widths.S > 140 && !wasAsked(/\b(106|120|kompakt|daha kucuk|smaller)\b/)) {
        pool.push(isTr
          ? ['Daha küçük / dar alternatif var mı?', '140 cm altinda en kompakt kahve kosesi modelleri']
          : ['Show more compact alternatives (<140 cm)', 'Compact office coffee station under 140 cm']);
      }
      if (v && v.size !== 'L' && !wasAsked(/\b(buyuk|buyugu|larger|next size)\b/)) {
        pool.push(isTr
          ? ['Bir büyük boyutu kaç cm?', 'Bir boy büyüğü kaç cm?']
          : ['What is the next larger width?', 'Switch to next larger width']);
      } else if (v && v.size !== 'S' && !wasAsked(/\b(kucugu|smaller)\b/)) {
        pool.push(isTr
          ? ['Daha kompakt boyutu kaç cm?', 'Daha küçüğü kaç cm?']
          : ['What is the smaller width?', 'Switch to compact size']);
      }
      if (!wasAsked(/\b(asansor|kapidan|tasima|elevator)\b/)) {
        pool.push(isTr
          ? ['Asansör ve kapıdan kaç parça geçer?', 'Asansöre ve kapıdan sığar mı?']
          : ['Does it fit in standard elevators?', 'Elevator and doorway modular access']);
      }
      if (!wasAsked(/\b(fiyat|teklif|termin|price|quote)\b/)) {
        pool.push(isTr
          ? ['Fiyat teklifi ve teslim süresi nedir?', m.sku + ' proje fiyati ve teslim suresi nedir?']
          : ['How do pricing and lead time work?', m.sku + ' B2B project pricing and delivery lead time']);
      }
    } else if (m && m.collection === 'reception') {
      if (partner && state.displayedSkus.length < 2 && !wasAsked(/\b(takim|eslestir|pair|suite)\b/)) {
        pool.push(isTr
          ? ['Uyumlu ' + partner.nameTr + ' kahve ünitesiyle takım yap', 'Uyumlu kahve ünitesiyle takım yap']
          : ['Pair with matching ' + partner.nameEn + ' coffee unit', 'Pair with matching suite']);
      }
      if (!wasAsked(/\b(logo|isimlik|tabela|signage|branding)\b/)) {
        pool.push(isTr
          ? ['Ön cepheye kurumsal logo eklenir mi?', 'Banko on cephesine kurumsal firma logosu uygulanir mi?']
          : ['Can our company logo be added?', 'Can our corporate logo be integrated onto the reception desk?']);
      }
      if (!wasAsked(/\b(kablo|monitor|priz|cable|wiring)\b/)) {
        pool.push(isTr
          ? ['Monitör ve kablolar nasıl gizleniyor?', 'Bankoda monitor ve elektrik kablolari nasil gizlenir?']
          : ['How are monitors & cables hidden?', 'How are monitors and power cables concealed?']);
      }
      if (!m.seatedCheckIn && !wasAsked(/\b(oturarak|klinik|engelli|seated|wheelchair)\b/)) {
        pool.push(isTr
          ? ['Oturarak kayıt / klinik bankosu alternatifi', 'Oturarak hasta kayit ve engelsiz erisimli klinik bankosu']
          : ['Seated / wheelchair clinic desk alternative', 'Seated wheelchair-accessible clinic reception desk']);
      } else if (m.sku !== 'PB-RX-06' && !wasAsked(/\b(2 kisilik|iki kisilik|two person|twin)\b/)) {
        pool.push(isTr
          ? ['2 kişilik veya L dönüşlü alternatif bankolar', '2 kisilik karsilama bankosu alternatifleri']
          : ['2-person plaza desk alternatives', 'Twin-workstation 2-staff reception desk']);
      }
      if (v && v.size !== 'L' && !wasAsked(/\b(buyuk|buyugu|larger)\b/)) {
        pool.push(isTr
          ? ['Bir büyük boyutu kaç cm?', 'Bir boy büyüğü kaç cm?']
          : ['What is the next larger width?', 'Switch to next larger width']);
      }
      if (!wasAsked(/\b(fiyat|teklif|termin|price|quote)\b/)) {
        pool.push(isTr
          ? ['Fiyat teklifi ve teslim süresi nedir?', m.sku + ' proje fiyati ve teslim suresi nedir?']
          : ['How do pricing and lead time work?', m.sku + ' B2B project pricing and delivery lead time']);
      }
    } else {
      pool.push(
        isTr ? ['180 cm alana uygun kahve köşeleri', '180 cm bosluga uygun tesisatsiz kahve kosesi'] : ['Coffee stations under 180 cm', 'Plumbing-free coffee station under 180 cm'],
        isTr ? ['Klinik banko + ikram ünitesi takımı', 'Klinik bankosu ve kapali hijyenik kahve unitesi takimi'] : ['Clinic reception + pantry suite', 'Clinic reception desk and hygienic refreshment unit suite'],
        isTr ? ['Yüzey numune kutusu (FIN 01–04) iste', 'FIN-01..FIN-04 fiziksel numune kutusu talebi'] : ['Request finish sample box (FIN 01–04)', 'Request architectural finish sample box'],
        isTr ? ['Avrupa ve şehir dışı sevkiyat süreci', 'Turkiye ve Avrupa sevkiyat ve teslim suresi nasil isliyor?'] : ['Turkey & European export shipping', 'How do production lead times and European shipping work?']
      );
    }

    // Prepend 2 highly relevant unused ready-made questions from the active B2B Q&A section when available
    if (state.lastQaSec > 0) {
      var lgF = activeLang === 'en' ? 'en' : 'tr';
      hydrateLangPack(lgF);
      var cats = kb.qaCategories || [];
      var secCat = cats.find(function (c) { return c.id === state.lastQaSec; });
      if (secCat && Array.isArray(secCat.featuredIds)) {
        var addedFromLib = 0;
        for (var fi = 0; fi < secCat.featuredIds.length && addedFromLib < 2; fi++) {
          var candId = secCat.featuredIds[fi];
          if (candId === state.lastQaId) continue;
          var candEntry = _qaCache[lgF].byId[candId];
          if (!candEntry) continue;
          var cLabel = candEntry.q;
          var cFold = foldText(cLabel);
          if (asked.indexOf(cFold) !== -1) continue;
          pool.unshift([cLabel, '@@QA:' + candEntry.id]);
          addedFromLib++;
        }
      }
    }

    return pool.slice(0, 4);
  }

  function renderUnitCardsHtml() {
    var copy = UI[activeLang];
    return state.displayedSkus.slice(0, 2).map(function (sku) {
      var m = findModel(sku);
      if (!m) return '';
      var v = getVariant(sku);
      var wCm = m.widths[v.size] || m.widths.M;
      var curView = state.viewMode[m.sku] || 'photo';
      var isTr = activeLang === 'tr';
      var pagePrefix = isTr ? (basePath === '../' ? '' : 'tr/') : basePath;
      var unitHash = buildSemanticProductHash(m, v.finish, v.size, isTr);
      var modelHref = pagePrefix + modelSlugForLang(m, isTr) + '.html' + unitHash;
      var finObj = kb.finishes.find(function (f) { return f.code === v.finish; }) || kb.finishes[0];

      var szHtml = SIZE_KEYS.map(function (sz) {
        return '<button type="button" class="pbtChoice' + (v.size === sz ? ' is-on' : '') + '" data-unit-sz="' + sz + '" data-unit-sku="' + m.sku + '" translate="no">' + m.widths[sz] + ' cm</button>';
      }).join('');
      var finHtml = kb.finishes.map(function (f) {
        var label = f.code + ' ' + (activeLang === 'tr' ? f.nameTr : f.nameEn);
        var bg = 'linear-gradient(135deg,' + f.primary + ' 52%,' + f.secondary + ' 52%)';
        return '<button type="button" class="pbtSwatch' + (v.finish === f.code ? ' is-on' : '') + '" title="' + escHtml(label) + '" aria-label="' + escHtml(label) + '" data-unit-fin="' + f.code + '" data-unit-sku="' + m.sku + '"><span style="background:' + bg + '"></span></button>';
      }).join('');

      var stage = curView === 'photo'
        ? '<img src="' + escHtml(studioImgUrl(m, v.size, v.finish)) + '" alt="' + escHtml((activeLang === 'tr' ? m.nameTr : m.nameEn) + ' · ' + v.finish) + '" width="320" height="180" loading="lazy">'
        : buildOrthographicCadSvg(m, v.size, v.finish, state.nicheCm, true);

      var nextView = curView === 'photo' ? 'cad' : 'photo';
      var toggleLabel = curView === 'photo' ? copy.toggleCad : copy.togglePhoto;

      return (
        '<article class="pbtUnit" data-card-sku="' + m.sku + '">' +
          '<div class="pbtUnitPhoto' + (curView === 'photo' ? ' is-photo' : '') + '">' +
            '<button type="button" class="pbtPhotoToggle" data-set-view="' + nextView + '" data-view-sku="' + m.sku + '">' + escHtml(toggleLabel) + '</button>' +
            stage +
          '</div>' +
          '<div class="pbtUnitBody">' +
            '<div class="pbtUnitHeadRow">' +
              '<h4 class="pbtUnitName notranslate" translate="no">' + escHtml(activeLang === 'tr' ? m.nameTr : m.nameEn) + '</h4>' +
              '<span class="pbtUnitCode notranslate" translate="no">' + escHtml(m.sku + ' · ' + v.finish) + '</span>' +
            '</div>' +
            '<p class="pbtUnitSub">' + escHtml((activeLang === 'tr' ? m.subTr : m.subEn) + ' · ' + (activeLang === 'tr' ? finObj.nameTr : finObj.nameEn)) + '</p>' +
            '<p class="pbtUnitDim notranslate" translate="no"><span>' + wCm + ' × ' + m.depth + ' × ' + m.height + ' cm</span></p>' +
            '<div class="pbtInlineConfig">' +
              '<div class="pbtChoices">' + szHtml + '</div>' +
              '<div class="pbtSwatchesRow">' + finHtml + '</div>' +
            '</div>' +
            '<div class="pbtBtnRow">' +
              '<a class="pbtBtn is-dark" href="' + escHtml(modelHref) + '" data-open-sku="' + m.sku + '" data-open-fin="' + v.finish + '" data-open-sz="' + v.size + '">' + escHtml(copy.cardOpen) + '</a>' +
              '<button type="button" class="pbtBtn is-line" data-add-rfq="' + m.sku + '">' + escHtml(copy.cardAdd) + '</button>' +
            '</div>' +
            '<div class="pbtDocLinks">' +
              '<a href="' + escHtml(realDxfUrl(m, v.size)) + '" download data-dl-dxf="' + m.sku + '" translate="no">' + escHtml(copy.actDxf) + '</a>' +
              '<a href="' + escHtml(realSheetUrl(m, v.size, v.finish)) + '" target="_blank" rel="noopener">' + escHtml(copy.actA4) + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderTerminalState(scrollTarget) {
    if (!deskEl) return;
    var copy = UI[activeLang];

    deskEl.querySelector('[data-t-hello]').textContent = copy.hello;
    deskEl.querySelector('[data-t-hellosub]').textContent = copy.helloSub;
    deskEl.querySelector('[data-term-lang-toggle]').textContent = copy.langBtn;
    deskEl.querySelector('[data-term-close]').setAttribute('aria-label', copy.closeLbl);

    deskEl.querySelector('[data-t-quick]').innerHTML = copy.quick.map(function (q) {
      return '<button type="button" class="pbtQuickBtn" data-quick="' + q.id + '"><span class="pbtQuickTitle">' + escHtml(q.label) + '</span><span class="pbtQuickHint">' + escHtml(q.hint) + '</span></button>';
    }).join('');

    deskEl.querySelector('.pbtInput').placeholder = copy.cmdPlaceholder;
    deskEl.querySelector('.pbtRunBtn').textContent = copy.cmdRun;

    // Structured 9-Category Ready-Made Q&A Navigator (collapses cleanly when an answer is active unless toggled open)
    var startersBox = deskEl.querySelector('[data-t-starters]');
    var navHtml = renderReadyMadeQaNavigatorHtml();
    if (navHtml) {
      startersBox.hidden = false;
      startersBox.classList.toggle('is-collapsed', Boolean(state.lastReadout && !state.browseOpen));
      startersBox.innerHTML = navHtml;
    } else {
      startersBox.hidden = true;
      startersBox.innerHTML = '';
    }

    var answerBox = deskEl.querySelector('.pbtReadout');
    var textEl = deskEl.querySelector('.pbtReadoutText');
    var linksBox = deskEl.querySelector('[data-t-links]');
    var nextBox = deskEl.querySelector('[data-t-next]');

    if (state.lastReadout) {
      var echoHtml = state.lastQuery
        ? '<div class="pbtAskedEcho"><span>' + escHtml(copy.askedPrefix) + '</span> “' + escHtml(state.lastQuery) + '”</div>'
        : '';
      var sh = shortenReadout(state.lastReadout);
      var html = echoHtml + '<div class="pbtAnswerProse"><span>' + formatRich(sh.head) + '</span>';
      if (sh.tail) {
        html += ' <span class="pbtTail" hidden>' + formatRich(sh.tail) + '</span> <button type="button" class="pbtMore" data-more>' + escHtml(copy.more) + '</button>';
      }
      html += '</div>';
      textEl.innerHTML = html;

      // Connected site pages & components
      var cLinks = buildConnectedLinks();
      if (cLinks.length) {
        linksBox.hidden = false;
        linksBox.innerHTML =
          '<span class="pbtSubLabel">' + escHtml(copy.linksTitle) + '</span>' +
          '<div class="pbtSmartLinks">' +
            cLinks.map(function (lk) {
              return '<a href="' + escHtml(lk.href) + '" ' + lk.attrs + '>' + escHtml(lk.label) + '</a>';
            }).join('') +
          '</div>';
      } else {
        linksBox.hidden = true;
        linksBox.innerHTML = '';
      }

      // Connected follow-up & alternative questions
      var nextQs = buildFollowUpQuestions();
      if (nextQs.length) {
        nextBox.hidden = false;
        nextBox.innerHTML =
          '<span class="pbtSubLabel">' + escHtml(copy.nextTitle) + '</span>' +
          '<div class="pbtQaList">' +
            nextQs.map(function (pair) {
              var qVal = String(pair[1] || '');
              if (qVal.indexOf('@@QA:') === 0) {
                var qidNum = qVal.slice(5);
                return '<button type="button" class="pbtQaItem" data-qa-id="' + escHtml(qidNum) + '"><span>' + escHtml(pair[0]) + '</span><i>→</i></button>';
              }
              return '<button type="button" class="pbtQaItem" data-ask-q="' + escHtml(qVal) + '"><span>' + escHtml(pair[0]) + '</span><i>→</i></button>';
            }).join('') +
          '</div>';
      } else {
        nextBox.hidden = true;
        nextBox.innerHTML = '';
      }

      answerBox.hidden = false;
    } else {
      answerBox.hidden = true;
      textEl.innerHTML = '';
      linksBox.hidden = true;
      linksBox.innerHTML = '';
      nextBox.hidden = true;
      nextBox.innerHTML = '';
    }

    deskEl.querySelector('[data-t-units]').innerHTML = state.lastReadout ? renderUnitCardsHtml() : '';

    var waEl = deskEl.querySelector('[data-t-wa]');
    waEl.textContent = copy.footWa;
    waEl.href = buildWhatsAppUrl('');
    deskEl.querySelector('[data-t-cb-toggle]').textContent = copy.footCall;

    var formEl = deskEl.querySelector('.pbtLeadForm');
    formEl.classList.toggle('is-open', !!state.formOpen);
    deskEl.querySelector('[data-t-leadtitle]').textContent = copy.leadTitle;
    formEl.querySelector('[name="name"]').placeholder = copy.fldName;
    formEl.querySelector('[name="contact"]').placeholder = copy.fldContact;
    formEl.querySelector('[name="note"]').placeholder = copy.fldNote;
    formEl.querySelector('[type="submit"]').textContent = copy.btnSendLead;

    if (scrollTarget) {
      var bodyEl = deskEl.querySelector('.pbtBody');
      var target = (scrollTarget === 'form' && state.formOpen) ? formEl : answerBox;
      if (target && !target.hidden) {
        requestAnimationFrame(function () {
          var bRect = bodyEl.getBoundingClientRect();
          var tRect = target.getBoundingClientRect();
          var nextTop = Math.max(0, bodyEl.scrollTop + (tRect.top - bRect.top) - 10);
          bodyEl.scrollTo({ top: nextTop, behavior: 'smooth' });
        });
      }
    }
  }

  function hideLiveSuggestions() {
    if (!deskEl) return;
    var sBox = deskEl.querySelector('[data-t-suggest]');
    if (sBox) { sBox.hidden = true; sBox.innerHTML = ''; }
  }

  async function runQaById(qaId) {
    var lg = activeLang === 'en' ? 'en' : 'tr';
    await ensureQaPack(lg);
    var entry = _qaCache[lg].byId[parseInt(qaId, 10)];
    if (!entry) return;
    hideLiveSuggestions();
    var qText = entry.q;
    state.lastQuery = qText;
    state.browseOpen = false;
    state.nicheCm = null;
    state.transcript.push({ role: 'user', text: qText });
    var res = applyQaEntryToState(entry, lg, null);
    state.lastReadout = res.readout;
    state.lastTopicIds = res.topicIds || [];
    if (res.skus && res.skus.length) state.displayedSkus = res.skus;
    state.needsEscalation = !!res.escalate;
    state.formOpen = !!res.escalate;
    state.transcript.push({ role: 'assistant', text: res.readout });
    renderTerminalState('answer');
    syncDockButton();
  }

  async function runTerminalQuery(queryStr, modeId) {
    var clean = String(queryStr || '').trim();
    if (!clean) return;
    hideLiveSuggestions();
    state.browseOpen = false;
    if (modeId) state.activeMode = modeId;
    var qLang = detectLanguage(clean);
    await ensureQaPack(qLang);
    state.lastQuery = clean;
    state.transcript.push({ role: 'user', text: clean });

    var res = solveUserQuery(clean);
    if (res.needsServerReasoning && typeof location !== 'undefined' && location.protocol?.startsWith('http') && !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) {
      try {
        var srvResp = await fetch('/api/concierge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: sessionId,
            lang: activeLang,
            page_url: location.pathname + location.hash,
            active_sku: state.lockedSku || state.displayedSkus[0] || '',
            query: clean,
            history: state.transcript.slice(-6)
          })
        });
        if (srvResp.ok) {
          var srv = await srvResp.json();
          if (srv && srv.reply) {
            res.readout = srv.reply;
            if (srv.recommended_sku && findModel(srv.recommended_sku)) {
              getVariant(srv.recommended_sku, srv.recommended_size || 'M', srv.recommended_finish || null);
              res.skus = [srv.recommended_sku];
            }
            res.escalate = Boolean(srv.needs_escalation);
          }
        }
      } catch (_) {}
    }

    state.lastReadout = res.readout;
    state.lastTopicIds = res.topicIds || [];
    if (res.skus && res.skus.length) state.displayedSkus = res.skus;
    state.needsEscalation = !!res.escalate;
    state.formOpen = !!res.escalate;
    state.transcript.push({ role: 'assistant', text: res.readout });

    // ALWAYS scroll straight to the answer box when the user asks a text question!
    renderTerminalState('answer');
    syncDockButton();
  }

  async function submitZeroCostLead(formEl) {
    var name = (formEl.elements.name.value || '').trim();
    var contact = (formEl.elements.contact.value || '').trim();
    var note = (formEl.elements.note.value || '').trim();
    if (!name || !contact) return;

    var brief = compileBriefString(note);
    var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    try {
      if (typeof location !== 'undefined' && location.protocol?.startsWith('http')) {
        // Always send structured escalation with full transcript (accepts email OR phone!)
        await fetch('/api/concierge/escalate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            session_id: sessionId,
            lang: activeLang,
            contact: contact,
            company: name,
            topic: state.lastQuery ? state.lastQuery.slice(0, 140) : 'Project Terminal 01 Brief',
            active_sku: state.displayedSkus[0] || '',
            page_url: location.href,
            transcript: state.transcript.slice(-10)
          })
        });

        // Also mirror into /api/lead when a real email address is provided
        if (isEmail) {
          fetch('/api/lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
              kind: 'rfq',
              lang: activeLang,
              company: name,
              name: name,
              email: contact,
              phone: '',
              city: '',
              notes: '[PROJECT-TERMINAL-01] ' + brief,
              items: state.displayedSkus.map(function (sku) {
                var m = findModel(sku);
                var v = getVariant(sku);
                return { sku: sku, model: m ? (activeLang === 'tr' ? m.nameTr : m.nameEn) : sku, size: v.size, widthCm: m ? m.widths[v.size] : 0, depthCm: m ? m.depth : 0, heightCm: m ? m.height : 0, finish: v.finish, finishLabel: v.finish, qty: 1, branding: '' };
              }),
              pageUrl: location.href,
              referrer: document.referrer || ''
            })
          }).catch(function () {});
        }
      }
    } catch (_) {
      try {
        var saved = JSON.parse(localStorage.getItem('pb_offline_leads') || '[]');
        saved.push({ sessionId: sessionId, name: name, contact: contact, note: note, brief: brief });
        localStorage.setItem('pb_offline_leads', JSON.stringify(saved));
      } catch (_e) {}
    }

    var toastBox = deskEl.querySelector('[data-t-toast]');
    toastBox.innerHTML = '<div class="pbtToast">' + escHtml(UI[activeLang].leadSentOk) + '<br><strong>' + escHtml(sessionId) + ':</strong> ' + escHtml(brief) + '</div>';
    formEl.reset();
    formEl.classList.remove('is-open');
    state.formOpen = false;
    state.needsEscalation = false;
  }

  function ensureDeskDom() {
    if (deskEl) return;
    backdropEl = document.createElement('div');
    backdropEl.className = 'pbtBackdrop';
    backdropEl.hidden = true;
    backdropEl.addEventListener('click', closeTerminal);

    deskEl = document.createElement('aside');
    deskEl.id = 'pbProjectTerminal';
    deskEl.className = 'pbtTerminal';
    deskEl.setAttribute('role', 'dialog');
    deskEl.setAttribute('aria-modal', 'true');
    deskEl.setAttribute('aria-label', 'POURBLOCK');
    deskEl.hidden = true;

    deskEl.innerHTML =
      '<header class="pbtHead">' +
        '<span class="pbtBrand notranslate" translate="no">POURBLOCK</span>' +
        '<div class="pbtHeadControls">' +
          '<button type="button" class="pbtMiniBtn" data-term-lang-toggle translate="no"></button>' +
          '<button type="button" class="pbtMiniBtn" data-term-close>×</button>' +
        '</div>' +
      '</header>' +
      '<div class="pbtBody">' +
        '<div class="pbtHello"><h3 data-t-hello></h3><p data-t-hellosub></p></div>' +
        '<form class="pbtCmdBox"><div class="pbtCmdRow">' +
          '<input class="pbtInput" type="text" autocomplete="off">' +
          '<button class="pbtRunBtn" type="submit"></button>' +
        '</div><div class="pbtSuggest" data-t-suggest hidden></div></form>' +
        '<div class="pbtQuick" data-t-quick></div>' +
        '<div class="pbtStarters" data-t-starters></div>' +
        '<section class="pbtReadout" aria-live="polite" hidden>' +
          '<div class="pbtReadoutText"></div>' +
          '<div class="pbtLinksWrap" data-t-links hidden></div>' +
          '<div class="pbtNextWrap" data-t-next hidden></div>' +
        '</section>' +
        '<div class="pbtUnits" data-t-units></div>' +
        '<form class="pbtLeadForm" id="pbt-form">' +
          '<strong class="pbtLeadTitle" data-t-leadtitle></strong>' +
          '<input class="pbtField" type="text" name="name" required>' +
          '<input class="pbtField" type="text" name="contact" required>' +
          '<input class="pbtField" type="text" name="note">' +
          '<button type="submit" class="pbtBtn is-brass"></button>' +
        '</form>' +
        '<div data-t-toast></div>' +
      '</div>' +
      '<footer class="pbtFooter">' +
        '<a class="pbtBtn is-brass pbtWaBig" data-t-wa href="#" target="_blank" rel="noopener noreferrer"></a>' +
        '<button type="button" class="pbtCallLink" data-t-cb-toggle></button>' +
      '</footer>';

    document.body.append(backdropEl, deskEl);

    deskEl.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-term-close]')) { closeTerminal(); return; }
      if (ev.target.closest('[data-term-lang-toggle]')) {
        activeLang = activeLang === 'tr' ? 'en' : 'tr';
        hideLiveSuggestions();
        if (state.lastQaId) {
          runQaById(state.lastQaId);
        } else {
          state.lastReadout = '';
          renderTerminalState(false);
          syncDockButton();
          ensureQaPack(activeLang);
        }
        return;
      }
      var catBtn = ev.target.closest('[data-qa-cat]');
      if (catBtn) {
        state.qaCatId = parseInt(catBtn.getAttribute('data-qa-cat'), 10) || 0;
        state.qaPage = 0;
        renderTerminalState(false);
        return;
      }
      if (ev.target.closest('[data-qa-cycle]')) {
        ensureQaPack(activeLang).then(function () {
          state.qaPage = (state.qaPage || 0) + 1;
          renderTerminalState(false);
        });
        return;
      }
      if (ev.target.closest('[data-qa-browse-toggle]')) {
        state.browseOpen = !state.browseOpen;
        renderTerminalState(false);
        return;
      }
      var qaIdBtn = ev.target.closest('[data-qa-id]');
      if (qaIdBtn) {
        var inpEl = deskEl.querySelector('.pbtInput');
        if (inpEl) inpEl.value = '';
        runQaById(qaIdBtn.getAttribute('data-qa-id'));
        return;
      }
      var more = ev.target.closest('[data-more]');
      if (more) {
        var tail = deskEl.querySelector('.pbtTail');
        tail.hidden = !tail.hidden;
        more.textContent = tail.hidden ? UI[activeLang].more : UI[activeLang].less;
        return;
      }
      var askBtn = ev.target.closest('[data-ask-q]');
      if (askBtn) {
        runTerminalQuery(askBtn.getAttribute('data-ask-q'));
        return;
      }
      var scrollFormBtn = ev.target.closest('[data-scroll-form]');
      if (scrollFormBtn) {
        ev.preventDefault();
        state.formOpen = true;
        renderTerminalState('form');
        deskEl.querySelector('.pbtLeadForm input')?.focus({ preventScroll: true });
        return;
      }
      var spaLink = ev.target.closest('[data-nav-spa]');
      if (spaLink && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
        var href = spaLink.getAttribute('href') || '';
        if (href.indexOf('#/') === 0 && typeof route === 'function') {
          ev.preventDefault();
          closeTerminal();
          if (location.hash === href) route(); else location.hash = href;
          return;
        }
      }
      var qBtn = ev.target.closest('[data-quick]');
      if (qBtn) {
        var kind = qBtn.getAttribute('data-quick');
        if (kind === 'size') {
          state.lastQuery = '';
          state.lastReadout = UI[activeLang].sizePrompt;
          state.displayedSkus = [];
          state.formOpen = false;
          renderTerminalState('answer');
          deskEl.querySelector('.pbtInput').focus({ preventScroll: true });
        } else if (kind === 'quote') {
          state.formOpen = true;
          renderTerminalState('form');
          deskEl.querySelector('.pbtLeadForm input').focus({ preventScroll: true });
        } else {
          runTerminalQuery(activeLang === 'tr' ? '1:1 AutoCAD DXF çizimleri ve A4 teknik şartname föyleri' : '1:1 AutoCAD DXF drawings and A4 specification sheets');
        }
        return;
      }
      var vBtn = ev.target.closest('[data-set-view]');
      if (vBtn) { state.viewMode[vBtn.getAttribute('data-view-sku')] = vBtn.getAttribute('data-set-view'); renderTerminalState(false); return; }
      var szBtn = ev.target.closest('[data-unit-sz]');
      if (szBtn) { getVariant(szBtn.getAttribute('data-unit-sku'), szBtn.getAttribute('data-unit-sz'), null); renderTerminalState(false); syncDockButton(); return; }
      var finBtn = ev.target.closest('[data-unit-fin]');
      if (finBtn) { getVariant(finBtn.getAttribute('data-unit-sku'), null, finBtn.getAttribute('data-unit-fin')); renderTerminalState(false); syncDockButton(); return; }
      var dxfLink = ev.target.closest('[data-dl-dxf]');
      if (dxfLink && !location.protocol?.startsWith('http')) {
        ev.preventDefault();
        var dm = findModel(dxfLink.getAttribute('data-dl-dxf'));
        var dv = getVariant(dm.sku);
        downloadClientDxf(dm, dv.size, dv.finish);
        return;
      }
      var openLink = ev.target.closest('[data-open-sku]');
      if (openLink && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && typeof route === 'function') {
        ev.preventDefault();
        var om = findModel(openLink.dataset.openSku);
        var targetHash = om
          ? buildSemanticProductHash(om, openLink.dataset.openFin, openLink.dataset.openSz, activeLang === 'tr')
          : ('#/urun/' + openLink.dataset.openSku + '/' + openLink.dataset.openFin + '/' + openLink.dataset.openSz);
        closeTerminal();
        if (location.hash === targetHash) route(); else location.hash = targetHash;
        return;
      }
      var rfqBtn = ev.target.closest('[data-add-rfq]');
      if (rfqBtn) { addRfqItem(rfqBtn.getAttribute('data-add-rfq'), rfqBtn); renderTerminalState(false); return; }
      if (ev.target.closest('[data-t-cb-toggle]')) {
        state.formOpen = !state.formOpen;
        renderTerminalState(state.formOpen ? 'form' : false);
        if (state.formOpen) deskEl.querySelector('.pbtLeadForm input').focus({ preventScroll: true });
      }
    });

    var cmdInputEl = deskEl.querySelector('.pbtInput');
    cmdInputEl.addEventListener('focus', function () { ensureQaPack(activeLang); });
    cmdInputEl.addEventListener('input', function () {
      var val = cmdInputEl.value;
      var qLang = detectLanguage(val);
      if (!_qaCache[qLang].loaded) { ensureQaPack(qLang); return; }
      var matches = suggestLiveReadyQuestions(val);
      var sBox = deskEl.querySelector('[data-t-suggest]');
      if (!matches.length) {
        sBox.hidden = true;
        sBox.innerHTML = '';
        return;
      }
      sBox.hidden = false;
      sBox.innerHTML =
        '<span class="pbtSubLabel">' + escHtml(UI[activeLang].suggestTitle) + '</span>' +
        matches.map(function (m) {
          return '<button type="button" class="pbtSuggestItem" data-qa-id="' + m.id + '">' + escHtml(m.q) + '</button>';
        }).join('');
    });

    deskEl.querySelector('.pbtCmdBox').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var inp = deskEl.querySelector('.pbtInput');
      var v = inp.value;
      inp.value = '';
      runTerminalQuery(v);
    });
    deskEl.querySelector('.pbtLeadForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      submitZeroCostLead(ev.target);
    });
  }

  function openTerminal(optionalQuery) {
    ensureDeskDom();
    detectSiteContext();
    if (!state.lastReadout) {
      state.qaCatId = defaultQaCatForContext();
      state.qaPage = 0;
    }
    activeLang = document.body?.getAttribute('data-lang') === 'en' ? 'en' : (typeof en === 'boolean' ? (en ? 'en' : 'tr') : activeLang);
    ensureQaPack(activeLang);
    renderTerminalState(false);

    backdropEl.hidden = false;
    deskEl.hidden = false;
    document.body.classList.add('pbDeskOpen');
    requestAnimationFrame(function () {
      backdropEl.classList.add('open');
      deskEl.classList.add('open');
      if (optionalQuery) runTerminalQuery(optionalQuery);
      else deskEl.querySelector('.pbtInput')?.focus({ preventScroll: true });
    });
  }

  function closeTerminal() {
    if (!deskEl || deskEl.hidden) return;
    document.body.classList.remove('pbDeskOpen');
    backdropEl.classList.remove('open');
    deskEl.classList.remove('open');
    setTimeout(function () {
      if (!deskEl.classList.contains('open')) {
        deskEl.hidden = true;
        backdropEl.hidden = true;
      }
    }, 220);
    document.getElementById('corpWa')?.focus({ preventScroll: true });
  }

  detectSiteContext();
  syncDockButton();

  // Warm the active-language Q&A pack on hover / touch / focus or browser idle (0 B on initial paint!)
  if (dock) {
    var warmPack = function () { ensureQaPack(activeLang); };
    dock.addEventListener('pointerenter', warmPack, { passive: true, once: true });
    dock.addEventListener('touchstart', warmPack, { passive: true, once: true });
    dock.addEventListener('focusin', warmPack, { passive: true, once: true });
  }
  window.addEventListener?.('load', function () {
    var schedule = window.requestIdleCallback || function (cb) { setTimeout(cb, 3200); };
    schedule(function () { ensureQaPack(activeLang); });
  }, { once: true });

  // Smart scroll collapse (keeps compact emblem while deep-scrolling)
  var prevScroll = window.scrollY || 0;
  window.addEventListener?.('scroll', function () {
    if (!dock) return;
    var cur = window.scrollY || 0;
    if (cur > 180 && cur > prevScroll + 14) dock.classList.add('pbtCollapsed');
    else if (cur < prevScroll - 10 || cur < 90) dock.classList.remove('pbtCollapsed');
    prevScroll = cur;
  }, { passive: true });

  document.addEventListener('click', function (ev) {
    var waAnchor = ev.target.closest('#corpWa');
    if (!waAnchor || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    if (deskEl && !deskEl.hidden) closeTerminal();
    else openTerminal();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && deskEl && !deskEl.hidden) {
      ev.preventDefault();
      closeTerminal();
    }
  });

  window.addEventListener?.('hashchange', function () {
    detectSiteContext();
    syncDockButton();
    if (deskEl && !deskEl.hidden) renderTerminalState(false);
  });

  // Expose both modern and legacy handles for compatibility
  window.PBProjectTerminal = {
    sessionId: sessionId,
    open: openTerminal,
    close: closeTerminal,
    ensureQaPack: ensureQaPack,
    runQuery: function (q) { openTerminal(q); },
    runQaById: function (id) { openTerminal(); return runQaById(id); },
    solveUserQuery: solveUserQuery,
    searchB2bQa: function (q, lg) {
      var l = lg || detectLanguage(q);
      var ph = applyPhoneticFixes(foldText(q));
      return searchB2bQa(ph.text, ph.text.split(' ').filter(Boolean), l, extractDimensions(ph.text));
    },
    renderCadSvg: buildOrthographicCadSvg,
    detectLanguage: detectLanguage,
    extractDimensions: extractDimensions
  };
  window.PBConcierge = window.PBProjectTerminal;
})();
