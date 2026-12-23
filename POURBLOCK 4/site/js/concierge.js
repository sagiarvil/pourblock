// POURBLOCK 4/site/js/concierge.js
// Zero-dependency Hybrid Local Constraint Solver + Server Grounded Reasoning & Escalation Concierge.
// Hooks onto #corpWa while preserving its DOM/href for SEO, accessibility, and Playwright tests.

(function () {
  const kb = window.PB_CONCIERGE_KB;
  if (!kb || typeof document === 'undefined') return;

  const SIZE_KEYS = ['S', 'M', 'L'];
  const sessionId = 'PB-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const transcript = [];
  let deskEl = null;
  let backdropEl = null;
  let streamEl = null;
  let inputEl = null;
  let chipsEl = null;
  let ctxEl = null;
  let waDirectEl = null;
  let activeLang = (document.body?.dataset?.lang === 'tr' || (typeof en !== 'undefined' && !en)) ? 'tr' : 'en';
  let lastModelSku = null;
  let busy = false;

  function escHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Diacritic-folding normalizer for typo-tolerant TR + EN matching
  function norm(str) {
    return String(str || '')
      .toLocaleLowerCase('tr')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9.,+\-\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function currentUiLang() {
    if (typeof en === 'boolean') return en ? 'en' : 'tr';
    return document.documentElement.lang === 'tr' || document.body?.dataset?.lang === 'tr' ? 'tr' : 'en';
  }

  function detectLang(text) {
    const raw = String(text || '');
    if (/[çğıöşüÇĞİÖŞÜ]/.test(raw)) return 'tr';
    const n = ' ' + norm(raw) + ' ';
    const trHits = (n.match(/\b(merhaba|selam|olcu|fiyat|kahve|banko|karsilama|klinik|ofis|kac|varmi|var mi|cizim|teklif|sogutucu|buzdolabi|tesisat|damacana|toplanti|duvar|bosluk|teslim|ozel|tesekkur|nedir|nasil|icin|uygun|lazim|istiyorum)\b/g) || []).length;
    const enHits = (n.match(/\b(hello|hi|width|depth|coffee|desk|reception|office|clinic|price|pricing|shipping|cad|quote|cooler|fridge|plumbing|island|need|looking|space|wall|under|custom|finish|how|what|which)\b/g) || []).length;
    if (trHits > enHits) return 'tr';
    if (enHits > trHits) return 'en';
    return currentUiLang();
  }

  function getBasePrefix() {
    return (typeof BASE === 'string' ? BASE : (document.body?.dataset?.base || ''));
  }

  // Inspect live app.js state to know which product/variant the visitor is currently viewing
  function getPageContext() {
    if (typeof page === 'string' && page === 'urun' && typeof idx === 'number' && kb.models[idx]) {
      const m = kb.models[idx];
      const c = (typeof cfg !== 'undefined' && cfg[idx]) ? cfg[idx] : { s: 1, f: m.defaultFinishIdx };
      const sizeKey = SIZE_KEYS[c.s] || 'M';
      const fin = kb.finishes[c.f]?.code || m.defaultFinish;
      return { model: m, sizeKey, sizeIdx: c.s || 1, finishCode: fin, finishIdx: c.f ?? m.defaultFinishIdx };
    }
    if (lastModelSku) {
      const m = kb.models.find(x => x.sku === lastModelSku);
      if (m) return { model: m, sizeKey: 'M', sizeIdx: 1, finishCode: m.defaultFinish, finishIdx: m.defaultFinishIdx };
    }
    return null;
  }

  // Parse spatial dimensions (mm, cm, m, inch) and distinguish width vs depth constraints
  function parseSpatialConstraints(rawText) {
    const n = norm(rawText);
    const valuesCm = [];

    const rx = /(\d+(?:[.,]\d+)?)\s*(mm|milimetre|millimeter|cm|santim|santimetre|m|metre|meter|in|inch|inc)\b/g;
    let match;
    while ((match = rx.exec(n)) !== null) {
      const num = parseFloat(match[1].replace(',', '.'));
      const unit = match[2];
      if (!Number.isFinite(num) || num <= 0) continue;
      let cm = num;
      if (unit.startsWith('mm') || unit.startsWith('mili') || unit.startsWith('milli')) cm = Math.round(num / 10);
      else if (unit === 'm' || unit.startsWith('met')) cm = Math.round(num * 100);
      else if (unit.startsWith('in')) cm = Math.round(num * 2.54);
      else cm = Math.round(num);
      if (cm >= 25 && cm <= 1500) {
        const around = n.slice(Math.max(0, match.index - 24), Math.min(n.length, match.index + match[0].length + 24));
        const isDepth = /(derinlik|derin|koridor|depth|deep|projection)/.test(around);
        valuesCm.push({ cm, isDepth, around });
      }
    }

    // Bare 3-digit numbers near spatial keywords e.g. "180 lik banko", "240 bosluk"
    if (!valuesCm.length) {
      const bare = n.match(/\b(1[0-9]{2}|2[0-9]{2}|3[0-9]{2}|4[0-5][0-9])\b/);
      if (bare && /(bosluk|duvar|alan|nis|yer|olcu|genislik|banko|kahve|unite|model|width|space|niche|wall|lik|luk)/.test(n)) {
        valuesCm.push({ cm: parseInt(bare[1], 10), isDepth: false, around: n });
      }
    }

    let maxWidthCm = null;
    let minWidthCm = null;
    let targetWidthCm = null;
    let maxDepthCm = null;

    for (const v of valuesCm) {
      if (v.isDepth || v.cm <= 78) {
        if (v.isDepth || /(dar|sig|koridor|shallow|narrow)/.test(n)) {
          maxDepthCm = maxDepthCm ? Math.min(maxDepthCm, v.cm) : v.cm;
          continue;
        }
      }
      if (/(en az|minimum|min |den buyuk|ustu|uzeri|at least|over |more than)/.test(v.around)) {
        minWidthCm = v.cm;
      } else if (/(en fazla|maksimum|max |bosluk|nis|sigar|altinda|kadar|under |less than|up to|niche|wall|fit)/.test(v.around) || valuesCm.length === 1) {
        maxWidthCm = v.cm;
        targetWidthCm = v.cm;
      } else {
        targetWidthCm = v.cm;
      }
    }

    if (!maxDepthCm && /(dar koridor|cok sig|50 cm alti|sandalye arkasi|ultra shallow|narrow corridor|under 50)/.test(n)) {
      maxDepthCm = 50;
    }

    return { maxWidthCm, minWidthCm, targetWidthCm, maxDepthCm };
  }

  function detectFinishOverride(n) {
    if (/(fin 04|fin-04|fin04|traverten|travertine|fume mese|smoked oak)/.test(n)) return 'FIN-04';
    if (/(fin 03|fin-03|fin03|alabaster|beyaz|iskandinav mese|nordic oak|white)/.test(n)) return 'FIN-03';
    if (/(fin 02|fin-02|fin02|antrasit|anthracite|amerikan ceviz|american walnut|koyu|dark)/.test(n)) return 'FIN-02';
    if (/(fin 01|fin-01|fin01|kum beji|sand matte|dogal ceviz|natural walnut|bej|beige)/.test(n)) return 'FIN-01';
    return null;
  }

  function hasConcept(n, key) {
    const list = kb.concepts[key] || [];
    const padded = ' ' + n + ' ';
    return list.some(term => padded.includes(norm(term)));
  }

  function pickOptimalSize(model, spatial) {
    const entries = SIZE_KEYS.map((k, idx) => ({ key: k, idx, w: model.widthsCm[k] }));
    if (spatial.maxWidthCm) {
      const fitting = entries.filter(e => e.w <= spatial.maxWidthCm).sort((a, b) => b.w - a.w);
      if (fitting.length) return { ...fitting[0], exactFit: true };
      return { ...entries[0], exactFit: false };
    }
    if (spatial.minWidthCm) {
      const above = entries.filter(e => e.w >= spatial.minWidthCm).sort((a, b) => a.w - b.w);
      if (above.length) return { ...above[0], exactFit: true };
      return { ...entries[2], exactFit: false };
    }
    if (spatial.targetWidthCm) {
      const closest = entries.slice().sort((a, b) => Math.abs(a.w - spatial.targetWidthCm) - Math.abs(b.w - spatial.targetWidthCm));
      return { ...closest[0], exactFit: true };
    }
    return { key: 'M', idx: 1, w: model.widthsCm.M, exactFit: true };
  }

  // Local 0ms architectural constraint & intent evaluation
  function evaluateLocally(rawQuery, lang) {
    const n = norm(rawQuery);
    const padded = ' ' + n + ' ';
    const spatial = parseSpatialConstraints(rawQuery);
    const finishPref = detectFinishOverride(n);
    const ctx = getPageContext();

    // 0. Pure greeting / capability intro
    if (/^(merhaba|selam|selamlar|iyi gunler|hello|hi|hey|good morning|good afternoon|yardim|help)$/.test(n)) {
      const ctxNote = ctx
        ? (lang === 'tr'
          ? `Şu an incelediğiniz **${ctx.model.nameTr} (${ctx.model.sku})** veya diğer 13 kurumsal modelimiz için ölçü, tesisat, yüzey, 1:1 DXF çizim ve teklif konularında yardımcı olabilirim.`
          : `I can assist with dimensions, MEP/plumbing clearances, finishes, 1:1 AutoCAD DXF files, or quotations for **${ctx.model.nameEn} (${ctx.model.sku})** or any of our 14 architectural models.`)
        : (lang === 'tr'
          ? 'POURBLOCK Mimari Proje Masası’na hoş geldiniz. Duvar boşluğunuzu (ör. **185 cm**), kullanım alanını (**klinik, plaza, toplantı odası, otel, AVM**) veya teknik sorunuzu yazarsanız en uygun modülü, 1:1 DXF çizimini ve A4 şartnamesini anında çıkarabilirim.'
          : 'Welcome to POURBLOCK Project Desk. Share your clear wall dimension (e.g. **185 cm / 72 in**), space type (**clinic, HQ lobby, boardroom, hotel, mall**), or MEP question to get instant model matching, 1:1 DXF CAD blocks, and A4 specifications.');
      return {
        handledLocally: true,
        confidence: 0.98,
        reply: ctxNote,
        cards: ctx ? [{ model: ctx.model, sizeKey: ctx.sizeKey, finishCode: finishPref || ctx.finishCode }] : [],
        needsEscalation: false
      };
    }

    // 1. Check explicit model name or SKU match first
    let explicitModel = null;
    for (const m of kb.models) {
      const skuN = norm(m.sku);
      const skuCompact = skuN.replace(/\s+/g, '');
      const nCompact = n.replace(/\s+/g, '');
      if (
        nCompact.includes(skuCompact) ||
        padded.includes(' ' + norm(m.nameEn) + ' ') ||
        padded.includes(' ' + norm(m.nameTr) + ' ')
      ) {
        explicitModel = m;
        break;
      }
    }

    // Contextual pronoun follow-up ("bu model", "bunun ölçüsü", "this desk", "dxf indir")
    const isContextualFollowUp = !explicitModel && ctx && (
      /\b(bu|bunun|buna|bu model|bu urun|aktif model|secili|this|this model|this unit|its|it)\b/.test(n) ||
      (n.split(' ').length <= 4 && (hasConcept(n, 'cad_spec') || hasConcept(n, 'material_mdf') || hasConcept(n, 'plumbing_free') || hasConcept(n, 'cooler') || hasConcept(n, 'branding_logo')))
    );
    const targetModel = explicitModel || (isContextualFollowUp ? ctx.model : null);

    // Commercial / bespoke / export check
    const isCommercialOrCustom = hasConcept(n, 'custom_escalate');

    // If asking about a specific model AND NOT commercial/pricing, answer with deep model engineering specs!
    if (targetModel && !isCommercialOrCustom) {
      const sz = explicitModel ? pickOptimalSize(targetModel, spatial) : { key: ctx?.sizeKey || 'M', idx: ctx?.sizeIdx ?? 1, w: targetModel.widthsCm[ctx?.sizeKey || 'M'], exactFit: true };
      const finCode = finishPref || (isContextualFollowUp && ctx ? ctx.finishCode : targetModel.defaultFinish);
      const bullets = [];

      if (hasConcept(n, 'plumbing_free') || /(su|tesisat|gider|aritma|damacana|water|plumb)/.test(n)) {
        bullets.push(lang === 'tr'
          ? (targetModel.plumbingFree
            ? `**Tesisat Gereksinimi:** Sabit bina su/gider tesisatı zorunlu değildir (${targetModel.infraTr}).`
            : `**Tesisat Gereksinimi:** 360° ada kurgusu nedeniyle zemin buatından gizli elektrik ve su beslemesiyle çalışır (${targetModel.infraTr}).`)
          : (targetModel.plumbingFree
            ? `**Plumbing:** Does not require fixed building plumbing (${targetModel.infraEn}).`
            : `**Plumbing:** Uses concealed floor-box power/water feed (${targetModel.infraEn}).`));
      }
      if (hasConcept(n, 'cooler') || /(buzdolab|sogutucu|fridge|cooler)/.test(n)) {
        bullets.push(lang === 'tr'
          ? (targetModel.hasCooler
            ? '**Soğutucu Yuvası:** Sağ alt modülde arka havalandırma menfezli 60 cm standart tezgâh altı mini soğutucu bölmesi mevcuttur (cihaz hariçtir).'
            : '**Soğutucu Yuvası:** Bu modelde açık soğutucu nişi bulunmaz; 60 cm soğutucu yuvalı alternatifler için **Nova Portal (PB-TP-01)** veya **Monte Linea (PB-TP-02)** incelenebilir.')
          : (targetModel.hasCooler
            ? '**Cooler Bay:** Includes a ventilated 600 mm under-counter commercial mini-cooler bay (appliance excluded).'
            : '**Cooler Bay:** This model does not house an open cooler niche; consider **Nova Portal (PB-TP-01)** or **Monte Linea (PB-TP-02)** for a 600 mm cooler bay.'));
      }
      if (hasConcept(n, 'material_mdf') || /(malzeme|mdf|suntalam|tezgah|govde|donanim|material|carcass|worktop)/.test(n)) {
        bullets.push(lang === 'tr'
          ? `**Gövde & Donanım:** ${targetModel.carcassTr} · ${targetModel.hardwareTr}`
          : `**Carcass & Hardware:** ${targetModel.carcassEn} · ${targetModel.hardwareEn}`);
      }
      if (hasConcept(n, 'branding_logo')) {
        bullets.push(lang === 'tr'
          ? '**Kurumsal Kimlik:** Model sayfasındaki “Firma adı ve logo seçenekleri” bölümünden şube/kurum adı ve logo tercihinizi satır bazında teklife ekleyebilirsiniz.'
          : '**Corporate Branding:** Use "Company name and logo options" on the model page to attach per-branch signage instructions directly to your quote line.');
      }

      if (!bullets.length) {
        bullets.push(lang === 'tr'
          ? `**Modüler Ölçüler (S / M / L):** ${targetModel.sizesArr.join(' / ')} cm genişlik × ${targetModel.depthCm} cm derinlik × ${targetModel.heightCm} cm yükseklik${targetModel.returnCm ? ' (180 cm sabit L-dönüş kolu)' : ''}.`
          : `**Modular Sizes (S / M / L):** ${targetModel.sizesArr.join(' / ')} cm width × ${targetModel.depthCm} cm depth × ${targetModel.heightCm} cm height${targetModel.returnCm ? ' (180 cm fixed L-return)' : ''}.`);
        bullets.push(lang === 'tr' ? `**Yapı & Altyapı:** ${targetModel.carcassTr} · ${targetModel.infraTr}` : `**Structure & MEP:** ${targetModel.carcassEn} · ${targetModel.infraEn}`);
      }

      let fitWarning = '';
      if (spatial.maxWidthCm && !sz.exactFit) {
        fitWarning = lang === 'tr'
          ? ` Belirttiğiniz **${spatial.maxWidthCm} cm** alan, bu modelin en küçük standart genişliği olan **${targetModel.widthsCm.S} cm (S)** ölçüsünün altındadır; özel ölçü fizibilitesi için aşağıdan Proje Masası dönüşü isteyebilirsiniz.`
          : ` Your **${spatial.maxWidthCm} cm** clearance is narrower than this model's smallest standard **${targetModel.widthsCm.S} cm (S)** module; request an engineering review below for custom sizing.`;
      }

      const intro = lang === 'tr'
        ? `**${targetModel.nameTr} (${targetModel.sku})** — ${targetModel.subTr}. ${targetModel.summaryTr}${fitWarning}`
        : `**${targetModel.nameEn} (${targetModel.sku})** — ${targetModel.subEn}. ${targetModel.summaryEn}${fitWarning}`;

      return {
        handledLocally: true,
        confidence: 0.95,
        reply: intro,
        bullets,
        cards: [{ model: targetModel, sizeKey: sz.key, finishCode: finCode }],
        needsEscalation: Boolean(spatial.maxWidthCm && !sz.exactFit),
        escalationTopic: `${targetModel.sku} (${spatial.maxWidthCm || sz.w} cm)`
      };
    }

    // 2. If commercial/pricing/bespoke/freight question, let Layer 2 (/api/concierge) or grounded commercial handler respond + escalate
    if (isCommercialOrCustom) {
      return {
        handledLocally: false,
        reason: 'commercial_or_custom',
        topCandidates: targetModel ? [targetModel.sku] : (ctx ? [ctx.model.sku] : []),
        spatial
      };
    }

    // 3. Multi-zone / Turnkey Suite intent ("hem banko hem kahve", "proje paketi", "klinik paketi")
    const wantReception = /(banko|karsilama|danisma|resepsiyon|hasta kabul|lobi giris|reception|front desk|concierge|check in|check-in)/.test(n);
    const wantCoffee = /(kahve|ikram|cay|mutfak|pantry|kiosk|otomat|vitrin|konsol|coffee|refreshment|tea|beverage|breakroom)/.test(n);
    const wantSuite = /(paket|komple|anahtar teslim|hem banko hem|giris ve bekleme|suite|package|turnkey|both reception and)/.test(n) || (wantReception && wantCoffee);

    if (wantSuite) {
      const isClinic = hasConcept(n, 'clinic');
      const isHotelShowroom = hasConcept(n, 'travertine') || /(showroom|otel|hotel)/.test(n);
      let pairModels = [];
      let unifiedFin = finishPref || 'FIN-02';
      let suiteExplanation = '';

      if (isClinic) {
        unifiedFin = finishPref || 'FIN-03';
        pairModels = ['PB-RX-02', 'PB-TP-03'];
        suiteExplanation = lang === 'tr'
          ? 'Sağlık ve klinik projelerinde girişte 75 cm oturarak hasta kayıt kanatlı **Clinica Pure (PB-RX-02)** banko ile bekleme salonunda toz tutan açık raf barındırmayan kapalı hijyenik **Zenith (PB-TP-03)** ikram ünitesini aynı **FIN-03 (Alabaster Beyaz & İskandinav Meşe)** yüzey kodunda eşleştiriyoruz.'
          : 'For medical and dental clinics, we pair the dual-height seated check-in **Clinica Pure (PB-RX-02)** reception desk with the zero-open-shelf hygienic **Zenith (PB-TP-03)** refreshment unit in unified **FIN-03 (Alabaster White & Nordic Oak)**.';
      } else if (isHotelShowroom) {
        unifiedFin = finishPref || 'FIN-04';
        pairModels = ['PB-RX-05', 'PB-IS-01'];
        suiteExplanation = lang === 'tr'
          ? 'Otel lobisi ve showroom projelerinde 3 kenar COB LED çerçeveli **Monolith (PB-RX-05)** karşılama bankosu ile 360° serbest duran **Atrium (PB-IS-01)** ada kahve barını **FIN-04 (Traverten Dokulu & Füme Meşe)** yüzey sisteminde eşleştiriyoruz.'
          : 'For hotel lobbies and showrooms, we pair the halo-lit **Monolith (PB-RX-05)** reception monolith with the 360° freestanding **Atrium (PB-IS-01)** coffee island in unified **FIN-04 (Roman Travertine & Smoked Oak)**.';
      } else {
        unifiedFin = finishPref || 'FIN-02';
        pairModels = [hasConcept(n, 'dual_staff') ? 'PB-RX-06' : 'PB-RX-01', hasConcept(n, 'bookcase') ? 'PB-CR-01' : 'PB-TP-01'];
        suiteExplanation = lang === 'tr'
          ? 'Kurumsal genel merkez ve çok katlı ofislerde giriş lobisi karşılama bankosu ile kat kahve istasyonunu tek **' + unifiedFin + '** kartelasında eşleştirerek tam mimari bütünlük sağlıyoruz:'
          : 'For corporate headquarters and office floors, we unify entrance reception joinery and floor coffee stations under a single **' + unifiedFin + '** finish specification:';
      }

      const cards = pairModels.map(skuCode => {
        const m = kb.models.find(x => x.sku === skuCode);
        const sz = pickOptimalSize(m, spatial);
        return { model: m, sizeKey: sz.key, finishCode: unifiedFin };
      });
      return {
        handledLocally: true,
        confidence: 0.92,
        reply: suiteExplanation,
        cards,
        needsEscalation: false
      };
    }

    // 4. General Material / CAD / Corporate Branding FAQ match (when no specific product constraint)
    if (!wantReception && !wantCoffee && !spatial.maxWidthCm && !spatial.minWidthCm && !spatial.maxDepthCm) {
      if (hasConcept(n, 'cad_spec')) {
        const cModel = ctx ? ctx.model : kb.models[6];
        return {
          handledLocally: true,
          confidence: 0.93,
          reply: lang === 'tr'
            ? '14 modelimizin tamamı için **42 adet gerçek 1:1 milimetre ölçekli AutoCAD R2000 DXF**, **126 adet ortografik SVG** (ön, yan, plan) ve **336 adet tek sayfa A4 teknik şartname föyü** herhangi bir üyelik gerektirmeden ücretsiz indirilebilir.'
            : 'All 14 models include **42 true-scale 1:1 mm AutoCAD R2000 DXF blocks**, **126 orthographic SVGs** (front, side, plan), and **336 printable A4 data sheets** available immediately without registration.',
          bullets: [
            lang === 'tr'
              ? '• Tüm arşive tek tabloda **Teknik Arşiv (504 Dosya)** sayfasından ulaşabilir veya aşağıdaki karttan doğrudan örnek DXF / A4 indirebilirsiniz.'
              : '• Access the complete 504-file matrix in our **Technical Archive** or download a direct 1:1 DXF & A4 sheet below.'
          ],
          cards: [{ model: cModel, sizeKey: ctx?.sizeKey || 'M', finishCode: finishPref || ctx?.finishCode || cModel.defaultFinish }],
          needsEscalation: false
        };
      }
      if (hasConcept(n, 'material_mdf')) {
        return {
          handledLocally: true,
          confidence: 0.92,
          reply: lang === 'tr'
            ? 'POURBLOCK üretiminde **kesinlikle suntalam kullanılmaz**. Tüm gövdeler **%100 18 mm (ve gönye birleşimlerde 36 mm) 1. sınıf yüksek yoğunluklu MDFLAM**, kenarlar poliüretan tutkallı **2 mm darbe/nem dayanımlı ABS bant**, ıslak hazırlık yüzeyleri ise **38 mm neme ve ısıya dayanıklı HPL tezgâh** ile üretilir. Mekanizmalarda **Samet Master** frenli menteşe ve raylar standarttır.'
            : 'POURBLOCK **never uses particleboard**. Every carcass is fabricated from **100% 18 mm (and 36 mm mitred) Grade-1 MDFLAM** sealed with polyurethane-bonded **2 mm impact-resistant ABS edging**, paired with **38 mm moisture-resistant HPL worktops** and **Samet** soft-close hardware.',
          bullets: kb.finishes.map(f => `• **${f.code}:** ${lang === 'tr' ? f.tr : f.en}`),
          cards: ctx ? [{ model: ctx.model, sizeKey: ctx.sizeKey, finishCode: finishPref || ctx.finishCode }] : [],
          needsEscalation: false
        };
      }
    }

    // 5. Multi-Constraint Model Scoring & Elimination Engine
    const flags = {
      clinic: hasConcept(n, 'clinic'),
      plumbingFree: hasConcept(n, 'plumbing_free'),
      cooler: hasConcept(n, 'cooler'),
      dualStaff: hasConcept(n, 'dual_staff'),
      island: hasConcept(n, 'island'),
      cornerL: hasConcept(n, 'corner_l'),
      shallow: hasConcept(n, 'shallow') || Boolean(spatial.maxDepthCm && spatial.maxDepthCm <= 55),
      kiosk: hasConcept(n, 'kiosk'),
      bookcase: hasConcept(n, 'bookcase'),
      industrial: hasConcept(n, 'industrial'),
      travertine: hasConcept(n, 'travertine'),
      cantilever: hasConcept(n, 'cantilever'),
      glassVitrine: hasConcept(n, 'glass_vitrine')
    };

    let pool = kb.models.filter(m => {
      if (wantReception && !wantCoffee && m.collection !== 'reception') return false;
      if (wantCoffee && !wantReception && m.collection !== 'coffee') return false;
      if (spatial.maxDepthCm && m.depthCm > spatial.maxDepthCm + 2) return false;
      return true;
    });

    // Check if width constraint eliminates everything in the requested collection
    const fittingWidthPool = spatial.maxWidthCm
      ? pool.filter(m => m.widthsCm.S <= spatial.maxWidthCm)
      : (spatial.minWidthCm ? pool.filter(m => m.widthsCm.L >= spatial.minWidthCm) : pool);

    let widthOutOfBounds = false;
    if ((spatial.maxWidthCm || spatial.minWidthCm) && fittingWidthPool.length === 0 && pool.length > 0) {
      widthOutOfBounds = true;
    } else if (fittingWidthPool.length > 0) {
      pool = fittingWidthPool;
    }

    const tokens = n.split(' ').filter(t => t.length >= 3);
    const scored = pool.map(m => {
      let score = 0.42;
      const hay = norm([
        m.sku, m.nameEn, m.nameTr, m.subEn, m.subTr,
        m.summaryEn, m.summaryTr, m.contextEn, m.contextTr,
        (m.tags || []).join(' ')
      ].join(' '));

      if (flags.clinic) {
        if (m.sku === 'PB-TP-03' || m.sku === 'PB-RX-02') score += 0.46;
        else if (m.sector === 'clinic') score += 0.3;
      }
      if (flags.cooler && m.hasCooler) score += 0.42;
      if (flags.cooler && !m.hasCooler && m.collection === 'coffee') score -= 0.18;
      if (flags.plumbingFree && m.plumbingFree) score += 0.24;
      if (flags.plumbingFree && m.hasCarboyBay) score += 0.22;
      if (flags.plumbingFree && !m.plumbingFree) score -= 0.4;
      if (flags.dualStaff && m.operators?.[1] >= 2) score += (m.sku === 'PB-RX-06' ? 0.48 : (m.sku === 'PB-RX-01' ? 0.36 : 0.28));
      if (flags.island && m.isIsland) score += 0.55;
      if (flags.cornerL && m.isCornerL) score += 0.55;
      if (flags.shallow && m.depthCm <= 55) score += (m.depthCm <= 48 ? 0.44 : 0.28);
      if (flags.kiosk && m.sku === 'PB-KS-01') score += 0.52;
      if (flags.bookcase && m.sku === 'PB-CR-01') score += 0.52;
      if (flags.industrial && m.sku === 'PB-HT-01') score += 0.52;
      if (flags.travertine && m.sku === 'PB-RX-05') score += 0.48;
      if (flags.cantilever && m.sku === 'PB-RX-01') score += 0.48;
      if (flags.glassVitrine && (m.sku === 'PB-KS-02' || m.sku === 'PB-RX-06')) score += 0.44;

      if (spatial.maxWidthCm || spatial.minWidthCm || spatial.targetWidthCm) {
        score += 0.24;
        const opt = pickOptimalSize(m, spatial);
        if (spatial.maxWidthCm && opt.exactFit) {
          const margin = spatial.maxWidthCm - opt.w;
          if (margin >= 0 && margin <= 35) score += 0.14;
        }
      }

      if (wantReception || wantCoffee) score += 0.16;

      for (const tok of tokens) {
        if (hay.includes(tok)) score += 0.07;
      }

      return { model: m, score };
    }).sort((a, b) => b.score - a.score);

    if (!scored.length || (scored[0].score < 0.76 && !widthOutOfBounds)) {
      return {
        handledLocally: false,
        reason: 'low_confidence',
        topCandidates: scored.slice(0, 3).map(s => s.model.sku),
        spatial
      };
    }

    const primary = scored[0].model;
    const optSize = pickOptimalSize(primary, spatial);
    const chosenFinish = finishPref || (flags.clinic ? 'FIN-03' : primary.defaultFinish);
    const cards = [{ model: primary, sizeKey: optSize.key, finishCode: chosenFinish }];

    // Include strong runner-up alternative if close in score and distinct
    if (!widthOutOfBounds && scored[1] && scored[1].score >= scored[0].score - 0.12 && scored[1].score >= 0.8) {
      const alt = scored[1].model;
      const altSz = pickOptimalSize(alt, spatial);
      cards.push({ model: alt, sizeKey: altSz.key, finishCode: finishPref || alt.defaultFinish });
    }

    // Compose crisp architectural rationale
    const reasons = [];
    if (widthOutOfBounds && spatial.maxWidthCm) {
      reasons.push(lang === 'tr'
        ? `Belirttiğiniz **${spatial.maxWidthCm} cm** boşluk, bu kategorideki en kompakt standart modülümüz olan **${primary.nameTr} (${primary.widthsCm.S} cm · S)** ölçüsünden dardır. En yakın standart modülü ve özel üretim dönüş kartını aşağıda paylaşıyorum.`
        : `Your **${spatial.maxWidthCm} cm** space is narrower than our most compact standard module in this category, **${primary.nameEn} (${primary.widthsCm.S} cm · S)**. Below is the closest standard configuration along with direct custom-sizing escalation.`);
    } else if (spatial.maxWidthCm && optSize.exactFit) {
      const rem = spatial.maxWidthCm - optSize.w;
      const eliminated = kb.models
        .filter(m => m.collection === primary.collection && m.widthsCm.S > spatial.maxWidthCm)
        .slice(0, 2)
        .map(m => `${lang === 'tr' ? m.nameTr : m.nameEn} (min. ${m.widthsCm.S} cm)`);
      const elimTxt = eliminated.length
        ? (lang === 'tr' ? ` (${eliminated.join(' ve ')} bu boşluğa sığmadığı için elendi.)` : ` (${eliminated.join(' and ')} exceed your clearance and were filtered out.)`)
        : '';
      reasons.push(lang === 'tr'
        ? `**${spatial.maxWidthCm} cm** alan kısıtınıza göre **${primary.nameTr} (${primary.sku})** modelinin **${optSize.key} (${optSize.w} × ${primary.depthCm} × ${primary.heightCm} cm)** varyantı toplam **${rem} cm** yan montaj/süpürgelik payı bırakarak yerleşir.${elimTxt}`
        : `For your **${spatial.maxWidthCm} cm** space constraint, the **${optSize.key} (${optSize.w} × ${primary.depthCm} × ${primary.heightCm} cm)** configuration of **${primary.nameEn} (${primary.sku})** fits cleanly with **${rem} cm** lateral installation clearance.${elimTxt}`);
    } else {
      reasons.push(lang === 'tr'
        ? `Kriterlerinize en uygun mimari çözüm **${primary.nameTr} (${primary.sku})** — ${primary.subTr}. ${primary.summaryTr}`
        : `Top architectural match for your brief: **${primary.nameEn} (${primary.sku})** — ${primary.subEn}. ${primary.summaryEn}`);
    }

    const bullets = [
      lang === 'tr'
        ? `• **Önerilen Konfigürasyon:** ${primary.sku} / ${optSize.key} (${optSize.w} × ${primary.depthCm} × ${primary.heightCm} cm) · ${chosenFinish}`
        : `• **Recommended Spec:** ${primary.sku} / ${optSize.key} (${optSize.w} × ${primary.depthCm} × ${primary.heightCm} cm) · ${chosenFinish}`,
      lang === 'tr'
        ? `• **Karkas & Altyapı:** ${primary.carcassTr} · ${primary.infraTr}`
        : `• **Carcass & MEP:** ${primary.carcassEn} · ${primary.infraEn}`
    ];

    return {
      handledLocally: true,
      confidence: Math.min(0.97, scored[0].score),
      reply: reasons.join(' '),
      bullets,
      cards,
      needsEscalation: widthOutOfBounds,
      escalationTopic: widthOutOfBounds ? `${spatial.maxWidthCm} cm özel ölçü talebi (${primary.sku})` : ''
    };
  }

  // Format **bold** markdown tokens cleanly into safe HTML
  function formatInlineMd(text) {
    return escHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function buildCardHtml(item, lang) {
    const m = item.model;
    const sizeKey = SIZE_KEYS.includes(item.sizeKey) ? item.sizeKey : 'M';
    const sizeIdx = SIZE_KEYS.indexOf(sizeKey);
    const widthCm = m.widthsCm[sizeKey];
    const finObj = kb.finishes.find(f => f.code === item.finishCode) || kb.finishes[m.defaultFinishIdx] || kb.finishes[0];
    const finishCode = finObj.code;
    const base = getBasePrefix();

    lastModelSku = m.sku;

    const imgUrl = `${base}media/studio/${m.sku}-${finishCode}-${sizeKey}.webp`;
    const dxfUrl = `${base}technical/dxf/${m.sku}-${widthCm}cm.dxf`;
    const sheetUrl = `${base}technical/sheets/${lang}-${m.sku}-${widthCm}cm-${finishCode}.html`;
    const pagePrefix = lang === 'tr' ? (base === '../' ? '' : 'tr/') : base;
    const canonicalHref = `${pagePrefix}${m.slug}.html#/urun/${m.sku}/${finishCode}/${sizeKey}`;

    const lbl = lang === 'tr'
      ? { open: 'Modeli Aç', add: '+ Teklife Ekle', dxf: '1:1 DXF ↓', sheet: 'A4 Şartname ↗' }
      : { open: 'Open Studio', add: '+ Add to Quote', dxf: '1:1 DXF ↓', sheet: 'A4 Spec ↗' };

    const finLabel = lang === 'tr' ? finObj.tr : finObj.en;
    const displayName = lang === 'tr' ? m.nameTr : m.nameEn;
    const subTitle = lang === 'tr' ? m.subTr : m.subEn;

    return `<div class="pbConciergeCard" data-sku="${escHtml(m.sku)}">
      <div class="pbConciergeVisual">
        <img src="${escHtml(imgUrl)}" alt="${escHtml(displayName + ' · ' + finishCode)}" width="118" height="67" loading="lazy">
        <div class="pbConciergeMeta">
          <div class="pbConciergeSku" translate="no">${escHtml(m.sku)} · ${escHtml(sizeKey)} · ${escHtml(finishCode)}</div>
          <div class="pbConciergeName" translate="no">${escHtml(displayName)}</div>
          <div class="pbConciergeDim" translate="no"><span>${widthCm} × ${m.depthCm} × ${m.heightCm} cm</span><span class="pbDimMm">${widthCm * 10} × ${m.depthCm * 10} × ${m.heightCm * 10} mm</span></div>
        </div>
      </div>
      <div class="pbConciergeNote">${escHtml(subTitle)} · ${escHtml(finLabel)}</div>
      <div class="pbConciergeActions">
        <a class="pbActPrimary" href="${escHtml(canonicalHref)}" data-open-sku="${escHtml(m.sku)}" data-open-fin="${escHtml(finishCode)}" data-open-sz="${escHtml(sizeKey)}">${lbl.open}</a>
        <button type="button" class="pbActQuote" data-add-idx="${m.index}" data-add-sz="${sizeIdx}" data-add-fin="${finObj.index}">${lbl.add}</button>
        <a href="${escHtml(dxfUrl)}" download translate="no">${lbl.dxf}</a>
        <a href="${escHtml(sheetUrl)}" target="_blank" rel="noopener">${lbl.sheet}</a>
      </div>
    </div>`;
  }

  function buildWhatsAppHandoffUrl(lang, topicHint) {
    const ctx = getPageContext();
    const ctxPart = ctx ? ` [${ctx.model.sku}/${ctx.sizeKey}/${ctx.finishCode}]` : '';
    const lastQ = topicHint || [...transcript].reverse().find(t => t.role === 'user')?.text || '';
    const msg = lang === 'tr'
      ? `Merhaba POURBLOCK Proje Masası (${sessionId})${ctxPart}, sitedeki teknik görüşmemize WhatsApp üzerinden devam etmek istiyorum.${lastQ ? ' Konu: ' + lastQ.slice(0, 180) : ''}`
      : `Hello POURBLOCK Project Desk (${sessionId})${ctxPart}, I would like to continue our specification enquiry via WhatsApp.${lastQ ? ' Topic: ' + lastQ.slice(0, 180) : ''}`;
    return `https://wa.me/${kb.waNumber}?text=${encodeURIComponent(msg)}`;
  }

  function buildEscalationCardHtml(lang, topic) {
    const waHref = buildWhatsAppHandoffUrl(lang, topic);
    const copy = lang === 'tr'
      ? {
          title: 'PROJE MASASI TEKNİK & FİYAT DÖNÜŞ KARTI',
          desc: 'Özel ölçü, proje bazlı B2B fiyatlandırma, termin veya ihracat/lojistik kapsamı için iletişim bilginizi bırakın; mimari ekibimiz görüşme özetinizle birlikte doğrudan dönüş yapsın.',
          contactPh: 'Kurumsal e-posta veya telefon *',
          companyPh: 'Firma / Şehir (opsiyonel)',
          submit: 'Proje Masasına İlet →',
          wa: 'WhatsApp ↗'
        }
      : {
          title: 'PROJECT DESK ENGINEERING & QUOTATION CALLBACK',
          desc: 'For custom dimensions, B2B project pricing, lead times, or European export freight, leave your contact below — our project engineering team will respond with your full session brief.',
          contactPh: 'Corporate email or phone / WhatsApp *',
          companyPh: 'Company / City (optional)',
          submit: 'Send to Project Desk →',
          wa: 'WhatsApp ↗'
        };

    return `<div class="pbEscCard" data-topic="${escHtml(topic || '')}">
      <div class="pbEscTitle">${copy.title}</div>
      <div class="pbEscDesc">${copy.desc}</div>
      <form class="pbEscForm">
        <div class="pbEscRow">
          <input type="text" name="contact" required maxlength="150" placeholder="${escHtml(copy.contactPh)}" aria-label="${escHtml(copy.contactPh)}">
          <input type="text" name="company" maxlength="120" placeholder="${escHtml(copy.companyPh)}" aria-label="${escHtml(copy.companyPh)}">
        </div>
        <div class="pbEscBtns">
          <button type="submit" class="pbEscSubmit">${copy.submit}</button>
          <a class="pbEscWa" href="${escHtml(waHref)}" target="_blank" rel="noopener noreferrer">${copy.wa}</a>
        </div>
      </form>
    </div>`;
  }

  function appendMessage({ role, text, bullets = [], cards = [], needsEscalation = false, escalationTopic = '', lang = activeLang }) {
    if (!streamEl) return;
    const wrap = document.createElement('div');
    wrap.className = `pbMsg ${role === 'user' ? 'user' : 'bot'}`;

    const kicker = role === 'user'
      ? (lang === 'tr' ? 'SİZ' : 'YOU')
      : (lang === 'tr' ? 'POURBLOCK · PROJE MASASI' : 'POURBLOCK · PROJECT DESK');

    let bodyInner = `<div>${formatInlineMd(text)}</div>`;
    if (bullets && bullets.length) {
      bodyInner += `<div class="pbMsgBullets">${bullets.map(b => `<div>${formatInlineMd(b)}</div>`).join('')}</div>`;
    }

    let extraHtml = '';
    if (cards && cards.length) {
      extraHtml += cards.map(c => buildCardHtml(c, lang)).join('');
    }
    if (needsEscalation) {
      extraHtml += buildEscalationCardHtml(lang, escalationTopic);
    }

    wrap.innerHTML = `<div class="pbMsgKicker" translate="no">${escHtml(kicker)}</div><div class="pbMsgBody">${bodyInner}</div>${extraHtml}`;
    streamEl.appendChild(wrap);
    if (role === 'user') {
      streamEl.scrollTop = streamEl.scrollHeight;
    } else if (streamEl.children.length <= 1) {
      streamEl.scrollTop = 0;
    } else {
      requestAnimationFrame(() => {
        const sRect = streamEl.getBoundingClientRect();
        const wRect = wrap.getBoundingClientRect();
        const targetTop = Math.max(0, streamEl.scrollTop + (wRect.top - sRect.top) - 12);
        streamEl.scrollTo({ top: targetTop, behavior: 'smooth' });
      });
    }

    if (waDirectEl) waDirectEl.href = buildWhatsAppHandoffUrl(lang, escalationTopic);
  }

  function showTyping() {
    const el = document.createElement('div');
    el.className = 'pbMsg bot pbTypingMsg';
    el.innerHTML = `<div class="pbMsgBody"><span class="pbTyping" aria-label="Loading"><i></i><i></i><i></i></span></div>`;
    streamEl.appendChild(el);
    streamEl.scrollTop = streamEl.scrollHeight;
    return el;
  }

  async function askServerConcierge(query, lang, candidateSkus) {
    const ctx = getPageContext();
    const res = await fetch('/api/concierge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: sessionId,
        lang,
        page_url: location.pathname + location.hash,
        active_sku: ctx?.model?.sku || null,
        active_size: ctx?.sizeKey || null,
        active_finish: ctx?.finishCode || null,
        candidate_skus: candidateSkus || [],
        query,
        history: transcript.slice(-6)
      })
    });
    if (!res.ok) throw new Error('HTTP_' + res.status);
    return res.json();
  }

  async function handleUserQuery(rawText) {
    const text = String(rawText || '').trim();
    if (!text || busy) return;

    activeLang = detectLang(text);
    syncChromeLabels();
    transcript.push({ role: 'user', text });
    appendMessage({ role: 'user', text, lang: activeLang });
    if (inputEl) inputEl.value = '';

    // Layer 1: Try 0ms Local Engineering & Constraint Engine
    const localRes = evaluateLocally(text, activeLang);
    if (localRes.handledLocally) {
      transcript.push({ role: 'assistant', text: localRes.reply });
      appendMessage({
        role: 'bot',
        text: localRes.reply,
        bullets: localRes.bullets,
        cards: localRes.cards,
        needsEscalation: localRes.needsEscalation,
        escalationTopic: localRes.escalationTopic,
        lang: activeLang
      });
      return;
    }

    // Layer 2: Server Reasoning Engine (/api/concierge) with offline/local deterministic fallback
    busy = true;
    const sendBtn = deskEl?.querySelector('.pbDeskSend');
    if (sendBtn) sendBtn.disabled = true;
    const typingNode = showTyping();

    try {
      if (!location.protocol.startsWith('http')) throw new Error('OFFLINE_FILE');
      const srv = await askServerConcierge(text, activeLang, localRes.topCandidates);
      typingNode.remove();

      const cards = [];
      if (srv.recommended_sku) {
        const m = kb.models.find(x => x.sku === srv.recommended_sku);
        if (m) {
          cards.push({
            model: m,
            sizeKey: SIZE_KEYS.includes(srv.recommended_size) ? srv.recommended_size : 'M',
            finishCode: srv.recommended_finish || m.defaultFinish
          });
        }
      }
      const replyText = srv.reply || (activeLang === 'tr'
        ? 'Talebiniz proje mühendisliği incelemesi gerektiriyor. İletişim bilginizi bırakırsanız ekibimiz doğrudan dönüş yapacaktır.'
        : 'Your request requires direct project engineering review. Leave your contact below for a tailored response.');
      transcript.push({ role: 'assistant', text: replyText });
      appendMessage({
        role: 'bot',
        text: replyText,
        bullets: Array.isArray(srv.bullets) ? srv.bullets : [],
        cards,
        needsEscalation: Boolean(srv.needs_escalation),
        escalationTopic: srv.escalation_topic || text.slice(0, 140),
        lang: activeLang
      });
    } catch {
      typingNode.remove();
      const ctx = getPageContext();
      const fallbackModel = (localRes.topCandidates?.[0] && kb.models.find(x => x.sku === localRes.topCandidates[0])) || ctx?.model || null;
      const isComm = localRes.reason === 'commercial_or_custom';
      const msg = activeLang === 'tr'
        ? (isComm
          ? 'POURBLOCK projelerinde fiyatlandırma, özel ölçü ve sevkiyat/ihracat planlaması; seçilen modül genişliği (S/M/L), yüzey kodu (FIN-01..04), adet, kurumsal logo kapsamı ve teslim şehrine göre B2B proje teklifi olarak hazırlanır. Bilgilerinizi aşağıdan iletebilir veya tek tıkla WhatsApp Proje Masası’na geçebilirsiniz.'
          : 'Bu teknik detayı mimari proje ekibimizin doğrudan teyit etmesi en doğru sonucu verecektir. İletişim bilginizi aşağıya bırakabilir veya doğrudan WhatsApp Proje Masası’na bağlanabilirsiniz.')
        : (isComm
          ? 'POURBLOCK operates on project-based B2B quotation tailored to selected module width (S/M/L), finish code (FIN-01..04), unit quantity, corporate signage scope, and delivery city/country. Leave your contact below or continue directly on WhatsApp Project Desk.'
          : 'This technical detail is best confirmed directly by our architectural project desk. Leave your contact below or connect immediately via WhatsApp Project Desk.');

      transcript.push({ role: 'assistant', text: msg });
      appendMessage({
        role: 'bot',
        text: msg,
        cards: fallbackModel ? [{ model: fallbackModel, sizeKey: ctx?.sizeKey || 'M', finishCode: ctx?.finishCode || fallbackModel.defaultFinish }] : [],
        needsEscalation: true,
        escalationTopic: text.slice(0, 140),
        lang: activeLang
      });
    } finally {
      busy = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  }

  function renderChips() {
    if (!chipsEl) return;
    const ctx = getPageContext();
    const tr = activeLang === 'tr';
    const pairs = (typeof page === 'string' && page === 'urun' && ctx)
      ? (tr
        ? [
            [`${ctx.model.sku} Ölçü & Yapı`, `${ctx.model.nameTr} (${ctx.model.sku}) ölçüleri ve altyapısı nedir?`],
            [`${ctx.model.sku} DXF & A4`, `${ctx.model.sku} 1:1 DXF çizimi ve A4 şartnamesi`],
            ['≤ 180 cm Alana Uyum', `${ctx.model.sku} 180 cm boşluğa sığar mı?`],
            ['Proje Fiyatı & Termin', `${ctx.model.sku} proje fiyatı ve teslim süresi nedir?`]
          ]
        : [
            [`${ctx.model.sku} Specs & MEP`, `${ctx.model.nameEn} (${ctx.model.sku}) dimensions and MEP specs`],
            [`${ctx.model.sku} DXF & A4`, `${ctx.model.sku} 1:1 DXF and A4 specification sheet`],
            ['Fits in 180 cm?', `Does ${ctx.model.sku} fit in a 180 cm space?`],
            ['Quote & Lead Time', `${ctx.model.sku} B2B project pricing and lead time`]
          ])
      : (tr
        ? [
            ['≤ 180 cm Kahve Köşesi', '180 cm alana soğutuculu kahve köşesi'],
            ['Klinik Banko & İkram', 'Klinik oturarak kayıt bankosu ve kapalı ikram ünitesi'],
            ['Tesisatsız Ofis Kahve', 'Su tesisatsız ofis kahve ünitesi'],
            ['Özel Ölçü & Fiyat', 'Özel ölçü ve B2B proje fiyatı almak istiyorum']
          ]
        : [
            ['≤ 180 cm Coffee Unit', 'Office coffee station under 180 cm with cooler'],
            ['Clinic Desk & Pantry', 'Clinic seated reception desk and hygienic pantry'],
            ['No-Plumbing Coffee', 'No-plumbing office coffee station'],
            ['Custom Size & Quote', 'Custom dimensions and B2B project quotation']
          ]);

    chipsEl.innerHTML = pairs.map(([shortLabel, fullQuery]) => `<button type="button" class="pbChip" data-chip="${escHtml(fullQuery)}">${escHtml(shortLabel)}</button>`).join('');
  }

  function renderContextBar() {
    if (!ctxEl) return;
    const tr = activeLang === 'tr';
    const ctx = getPageContext();
    const cartTotal = typeof total === 'function' ? total() : 0;
    if (typeof page === 'string' && page === 'urun' && ctx) {
      ctxEl.hidden = false;
      const w = ctx.model.widthsCm[ctx.sizeKey];
      ctxEl.innerHTML = `<span>${tr ? 'İNCELEDİĞİNİZ:' : 'VIEWING:'} <strong>${escHtml(tr ? ctx.model.nameTr : ctx.model.nameEn)} · ${escHtml(ctx.model.sku)} (${w} cm · ${escHtml(ctx.finishCode)})</strong></span>` +
        (cartTotal > 0 ? `<button type="button" data-goto-quote="1">${tr ? 'Teklif' : 'Quote'} (${cartTotal}) →</button>` : '');
    } else if (cartTotal > 0) {
      ctxEl.hidden = false;
      ctxEl.innerHTML = `<span>${tr ? 'TEKLİF SEPETİNİZDE' : 'IN YOUR QUOTE LIST'}: <strong>${cartTotal} ${tr ? 'Ünite' : 'Units'}</strong></span><button type="button" data-goto-quote="1">${tr ? 'Sepeti Aç →' : 'Open Quote →'}</button>`;
    } else {
      ctxEl.hidden = true;
    }
  }

  function syncChromeLabels() {
    if (!deskEl) return;
    const tr = activeLang === 'tr';
    const titleNode = deskEl.querySelector('.pbDeskTitle');
    const subNode = deskEl.querySelector('.pbDeskSubText');
    const waNode = deskEl.querySelector('.pbDeskWaDirect');
    const sendNode = deskEl.querySelector('.pbDeskSend');
    if (titleNode) titleNode.textContent = tr ? 'Projenizi konuşalım.' : 'Let’s discuss your project.';
    if (subNode) subNode.textContent = tr ? 'WhatsApp · Proje masası' : 'WhatsApp · Project desk';
    if (waNode) {
      waNode.textContent = 'WhatsApp ↗';
      waNode.href = buildWhatsAppHandoffUrl(activeLang);
    }
    if (inputEl) {
      inputEl.placeholder = tr
        ? 'Ölçü veya sorunuzu yazın...'
        : 'Enter size or question...';
    }
    if (sendNode) sendNode.textContent = tr ? 'Gönder' : 'Send';
    renderContextBar();
    renderChips();
  }

  function ensureDeskDom() {
    if (deskEl) return;
    backdropEl = document.createElement('div');
    backdropEl.className = 'pbDeskBackdrop';
    backdropEl.hidden = true;
    backdropEl.addEventListener('click', closeDesk);

    const iconSvg = typeof corpWaIcon === 'function' ? corpWaIcon() : '';
    deskEl = document.createElement('aside');
    deskEl.id = 'conciergeDesk';
    deskEl.className = 'pbDesk';
    deskEl.setAttribute('role', 'dialog');
    deskEl.setAttribute('aria-modal', 'true');
    deskEl.setAttribute('aria-label', 'POURBLOCK Project Desk');
    deskEl.hidden = true;

    deskEl.innerHTML = `
      <div class="pbDeskHead">
        <div class="pbDeskEmblemCell">${iconSvg}</div>
        <div class="pbDeskTitles">
          <div class="pbDeskEyebrow" translate="no">POURBLOCK</div>
          <div class="pbDeskTitle">Projenizi konuşalım.</div>
          <div class="pbDeskSession"><i class="pbDeskLiveDot" aria-hidden="true"></i><span class="pbDeskSubText">WhatsApp · Proje masası</span></div>
        </div>
        <div class="pbDeskHeadTools">
          <a class="pbDeskWaDirect" translate="no" href="https://wa.me/${kb.waNumber}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          <button type="button" class="pbDeskClose" aria-label="Close">×</button>
        </div>
      </div>
      <div class="pbDeskCtx" hidden></div>
      <div class="pbDeskStream" aria-live="polite"></div>
      <div class="pbDeskChips"></div>
      <div class="pbDeskFoot">
        <form class="pbDeskCompose">
          <input type="text" class="pbDeskInput" maxlength="600" autocomplete="off">
          <button type="submit" class="pbDeskSend">Gönder</button>
        </form>
      </div>`;

    document.body.append(backdropEl, deskEl);

    streamEl = deskEl.querySelector('.pbDeskStream');
    inputEl = deskEl.querySelector('.pbDeskInput');
    chipsEl = deskEl.querySelector('.pbDeskChips');
    ctxEl = deskEl.querySelector('.pbDeskCtx');
    waDirectEl = deskEl.querySelector('.pbDeskWaDirect');

    deskEl.querySelector('.pbDeskClose').addEventListener('click', closeDesk);
    deskEl.querySelector('.pbDeskCompose').addEventListener('submit', e => {
      e.preventDefault();
      handleUserQuery(inputEl.value);
    });

    chipsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-chip]');
      if (btn) handleUserQuery(btn.dataset.chip);
    });

    ctxEl.addEventListener('click', e => {
      if (e.target.closest('[data-goto-quote]')) {
        closeDesk();
        location.hash = '#/teklif-sepeti';
      }
    });

    // Delegated actions inside stream (Open Variant, Add to Quote, Submit Escalation)
    streamEl.addEventListener('click', e => {
      const openLink = e.target.closest('[data-open-sku]');
      if (openLink && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        const targetHash = `#/urun/${openLink.dataset.openSku}/${openLink.dataset.openFin}/${openLink.dataset.openSz}`;
        closeDesk();
        if (location.hash === targetHash && typeof route === 'function') route();
        else location.hash = targetHash;
        return;
      }

      const addBtn = e.target.closest('[data-add-idx]');
      if (addBtn) {
        const mIdx = parseInt(addBtn.dataset.addIdx, 10);
        const sIdx = parseInt(addBtn.dataset.addSz, 10);
        const fIdx = parseInt(addBtn.dataset.addFin, 10);
        if (addBtn.classList.contains('added')) {
          closeDesk();
          location.hash = '#/teklif-sepeti';
          return;
        }
        if (typeof insert === 'function' && typeof added === 'function' && kb.models[mIdx]) {
          const ok = insert({ i: mIdx, s: sIdx, f: fIdx, q: 1, brand: null });
          if (ok) {
            const name = activeLang === 'tr' ? kb.models[mIdx].nameTr : kb.models[mIdx].nameEn;
            added(name);
            if (typeof page === 'string' && page === 'teklif-sepeti' && typeof refresh === 'function') refresh();
            addBtn.classList.add('added');
            addBtn.textContent = activeLang === 'tr' ? '✓ Teklifte (Aç)' : '✓ In Quote (Open)';
            renderContextBar();
          }
        }
      }
    });

    streamEl.addEventListener('submit', async e => {
      const form = e.target.closest('.pbEscForm');
      if (!form) return;
      e.preventDefault();
      const card = form.closest('.pbEscCard');
      const contactInput = form.elements.contact;
      const companyInput = form.elements.company;
      const contact = (contactInput?.value || '').trim();
      const company = (companyInput?.value || '').trim();
      if (contact.length < 5) {
        contactInput?.focus();
        return;
      }
      const btn = form.querySelector('.pbEscSubmit');
      if (btn) btn.disabled = true;

      const ctx = getPageContext();
      const payload = {
        session_id: sessionId,
        lang: activeLang,
        contact,
        company,
        topic: card?.dataset?.topic || transcript.filter(t => t.role === 'user').slice(-1)[0]?.text || 'Proje Masası Teknik Dönüş',
        active_sku: ctx?.model?.sku || '',
        page_url: location.href,
        transcript: transcript.slice(-10)
      };

      try {
        if (location.protocol.startsWith('http')) {
          await fetch('/api/concierge/escalate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            keepalive: true
          });
        }
      } catch {}

      const doneMsg = activeLang === 'tr'
        ? `✓ Talebiniz [${sessionId}] koduyla POURBLOCK Proje Masası’na iletildi. Mimari ekibimiz en kısa sürede dönüş yapacaktır.`
        : `✓ Your brief [${sessionId}] has been logged with the POURBLOCK Project Desk. Our engineering team will follow up shortly.`;
      form.outerHTML = `<div class="pbEscDone">${escHtml(doneMsg)}</div>`;
    });
  }

  function openDesk() {
    ensureDeskDom();
    activeLang = currentUiLang();
    syncChromeLabels();

    if (!transcript.length) {
      const welcome = evaluateLocally(activeLang === 'tr' ? 'merhaba' : 'hello', activeLang);
      transcript.push({ role: 'assistant', text: welcome.reply });
      appendMessage({
        role: 'bot',
        text: welcome.reply,
        cards: welcome.cards,
        lang: activeLang
      });
    }

    backdropEl.hidden = false;
    deskEl.hidden = false;
    document.body.classList.add('pbDeskOpen');
    requestAnimationFrame(() => {
      backdropEl.classList.add('open');
      deskEl.classList.add('open');
      inputEl?.focus({ preventScroll: true });
    });
  }

  function closeDesk() {
    if (!deskEl || deskEl.hidden) return;
    document.body.classList.remove('pbDeskOpen');
    backdropEl.classList.remove('open');
    deskEl.classList.remove('open');
    const finishClose = () => {
      if (!deskEl.classList.contains('open')) {
        deskEl.hidden = true;
        backdropEl.hidden = true;
      }
    };
    setTimeout(finishClose, 220);
    document.getElementById('corpWa')?.focus({ preventScroll: true });
  }

  // Intercept #corpWa left-clicks to launch the architectural Project Desk Concierge
  document.addEventListener('click', e => {
    const waAnchor = e.target.closest('#corpWa');
    if (!waAnchor || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (deskEl && !deskEl.hidden) closeDesk();
    else openDesk();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && deskEl && !deskEl.hidden) {
      e.preventDefault();
      closeDesk();
    }
  });

  window.addEventListener?.('hashchange', () => {
    if (deskEl && !deskEl.hidden) {
      activeLang = currentUiLang();
      syncChromeLabels();
    }
  });

  window.PBConcierge = {
    sessionId,
    open: openDesk,
    close: closeDesk,
    evaluateLocally,
    detectLang,
    parseSpatialConstraints
  };
})();
