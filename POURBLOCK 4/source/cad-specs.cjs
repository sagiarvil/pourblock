// Verified internal CAD millimeter geometry (derived directly from site/js/cad.js)
// and AI recommendation / alternative boundaries for each of the 14 POURBLOCK models (indices 0..13 in DATA.PRODUCTS).

const toIn = cm => (cm / 2.54).toFixed(1);

const MODEL_CAD_SPECS = {
  'PB-RX-01': {
    cadEn: w => {
      const mono = Math.round(w * 10 * 0.41), cant = w * 10 - mono;
      return `Internal 1:1 CAD Geometry (${w * 10} mm width): Left grounded matte anthracite monolith ${mono} mm (41% span) × 982 mm height above 100 mm recessed LED plinth; right overhanging American walnut cantilever block ${cant} mm (59% span) × 710 mm fascia height projecting 190 mm forward with 115 mm right shadow clearance; internal 750 mm high ergonomic dual-operator desk (${w * 10 - 190} mm clear knee run × 760 mm working depth).`;
    },
    cadTr: w => {
      const mono = Math.round(w * 10 * 0.41), cant = w * 10 - mono;
      return `1:1 CAD İç Milimetre Geometrisi (${w * 10} mm genişlik): Solda 100 mm içerlek LED baza üzerinde yükselen ${mono} mm (%41 oran) × 982 mm mat antrasit taşıyıcı kütle; sağda iç çelik omurgayla 190 mm öne taşan ve sağ uçta 115 mm gölge boşluğu bırakan ${cant} mm (%59 oran) × 710 mm Amerikan ceviz uçan konsol bloğu; arka tarafta 750 mm ergonomik yüksekliğe sahip çift operatör çalışma tablası.`;
    },
    recEn: 'Recommend for corporate headquarters, holding executive floors, and modern plaza lobbies seeking an architectural cantilevered statement desk for 1–2 receptionists. If seated wheelchair/patient registration is required, specify Clinica Pure (PB-RX-02) instead; if a 90-degree corner approach is required, specify Kinetic L (PB-RX-03).',
    recTr: 'Holding genel merkezleri, yönetim katları ve prestijli plaza lobilerinde 1–2 danışma personeli için uçan konsol mimari etki arandığında önerilir. Oturarak hasta/misafir kaydı gerekiyorsa Clinica Pure (PB-RX-02), iki yönlü L-köşe karşılama gerekiyorsa Kinetic L (PB-RX-03) tercih edilmelidir.'
  },
  'PB-RX-02': {
    cadEn: w => {
      const hi = Math.round(w * 10 * 0.57), lo = w * 10 - hi;
      return `Internal 1:1 CAD Geometry (${w * 10} mm width): Left standing triage/check-in volume ${hi} mm (57% span) × 1100 mm height with 36 mm top cap; right seated & wheelchair-accessible registration wing ${lo} mm (43% span) × 750 mm desk height (350 mm vertical step-down) clad in 38 mm pitch vertical Nordic oak slats over a 100 mm continuous 3000K LED plinth.`;
    },
    cadTr: w => {
      const hi = Math.round(w * 10 * 0.57), lo = w * 10 - hi;
      return `1:1 CAD İç Milimetre Geometrisi (${w * 10} mm genişlik): Solda 36 mm üst tablalı ${hi} mm (%57 oran) × 1100 mm ayakta hasta yönlendirme kütlesi; sağda 350 mm kademe düşüşüyle 750 mm yüksekliğe inen, 38 mm aralıklı dikey İskandinav meşe çıtalı ${lo} mm (%43 oran) oturarak ve engelsiz kayıt kanadı; zeminde boydan boya 100 mm 3000K LED baza.`;
    },
    recEn: 'Primary recommendation for dental clinics, medical polyclinics, dermatology/aesthetic centers, and public desks requiring dual-height standing (1100 mm) plus seated/accessible (750 mm) visitor check-in and sanitizer-resistant surfaces.',
    recTr: 'Diş klinikleri, tıp merkezleri, poliklinikler, estetik merkezleri ve hem 1100 mm ayakta karşılama hem 750 mm oturarak/engelsiz hasta kaydı gerektiren sağlık kurumları için birincil öneridir.'
  },
  'PB-RX-03': {
    cadEn: w => {
      const bays = Math.ceil((w * 10) / 1100);
      return `Internal 1:1 CAD Geometry (${w * 10} × 1800 mm L-plan): Main front elevation ${w * 10} mm divided into ${bays} equal architectural membrane panels + fixed 1800 mm perpendicular return wing (760 mm structural wing depth); 300 mm deep × 36 mm thick natural oak transaction counter mitred at 45° around the corner; continuous 100 mm brushed bronze LED plinth on both elevations.`;
    },
    cadTr: w => {
      const bays = Math.ceil((w * 10) / 1100);
      return `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 1800 mm L-plan): Ana cephede ${bays} eşit mimari membran modüle bölünmüş ${w * 10} mm ön kol + 90° dik dönen 1800 mm yan kol (760 mm gövde derinliği); köşede 45° gönye birleşimli 300 mm derinliğinde × 36 mm kalınlığında doğal meşe karşılama etejeri; her iki cephede kesintisiz 100 mm bronz LED baza.`;
    },
    recEn: 'Recommend for automotive showrooms, sales galleries, corner lobbies, and multi-entrance atriums where visitors approach from two directions and 2–3 concierge staff operate simultaneously.',
    recTr: 'Otomotiv showroomları, gayrimenkul satış ofisleri ve ziyaretçilerin iki farklı aks üzerinden yaklaştığı geniş köşe lobilerde 2–3 danışma görevlisi için önerilir.'
  },
  'PB-RX-04': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} mm width): Compact 800 mm overall depth × 1080 mm height; 36 mm continuous U-wrapped oak outer frame with 174 mm thick side privacy cheeks creating a ${w * 10 - 348} × 533 mm screened monitor pocket above the 750 mm internal work surface (330 mm front monitor screen height); full-width 40 mm pitch vertical fluted facade over 100 mm plinth.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} mm genişlik): 800 mm kompakt derinlik × 1080 mm yükseklik; 174 mm yan kanat kalınlığıyla ${w * 10 - 348} × 533 mm ekran gizleme havuzu oluşturan 36 mm U-formlu meşe üst çerçeve (750 mm çalışma tablası üzerinde 330 mm ön monitör siperliği); 100 mm baza üzerinde 40 mm adımlı dikey çıtalı ön cephe.`,
    recEn: 'Recommend for boutique law offices, architecture practices, executive suites, and narrow lobby foyers (starting from 160 cm / 63.0 in width and 80 cm / 31.5 in depth) needing single-operator monitor privacy.',
    recTr: 'Hukuk büroları, danışmanlık ve mimarlık ofisleri ile 160 cm genişlik ve 80 cm derinlikten başlayan dar giriş hollerinde tek kişilik düzenli ekran gizleme arandığında önerilir.'
  },
  'PB-RX-05': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} mm width): Plinthless floor-to-top monolithic frame (${w * 10} × 900 × 1100 mm) formed by 36 mm mitre-folded outer jambs and top header (45° corner mitres); 60 mm deep front architectural setback housing a continuous 3-sided recessed 3000K COB LED halo channel at 51 mm offset framing a ${w * 10 - 124} × 1038 mm Roman Travertine center panel.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} mm genişlik): Zemine tam oturan bazasız monolitik kütle (${w * 10} × 900 × 1100 mm); köşelerde 45° gönye birleşen 36 mm kalınlığında dış çerçeve, 60 mm içerlek ön cephe kademesi, 51 mm ofsette 3 kenarı saran gömme 3000K COB LED ışık kanalı ve ortada ${w * 10 - 124} × 1038 mm traverten dokulu ön pano.`,
    recEn: 'Recommend for boutique hotels, art galleries, luxury retail flagships, and architectural lobbies where dramatic stone-and-light monolithic presence takes priority.',
    recTr: 'Butik oteller, sanat galerileri, lüks mağaza girişleri ve taş-ışık kontrastlı heykelsi tekil lobi kütlesi aranan projeler için önerilir.'
  },
  'PB-RX-06': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} mm width): Twin 430 mm wide vertical fluted end towers (38 mm slat pitch, 36 mm top caps at 1000 mm) flanking a ${w * 10 - 860} mm recessed anthracite center core; elevated 10 mm tempered clear glass transaction shelf (${w * 10 - 320} × 340 mm) carried at 1120 mm total height on three 38 × 120 mm brushed stainless standoffs; dual 750 mm operator bays.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} mm genişlik): İki uçta 430 mm genişliğinde dikey çıtalı kuleler (38 mm çıta adımı, 1000 mm kotta 36 mm üst tabla), ortada ${w * 10 - 860} mm içerlek antrasit gövde; üç adet 38 × 120 mm paslanmaz dikme üzerinde 1120 mm toplam yüksekliğe taşınan ${w * 10 - 320} × 340 mm ölçüsünde 10 mm rodajlı temperli şeffaf cam etejer ve çift operatör bölmesi.`,
    recEn: 'Recommend for high-footfall Grade-A office towers, multi-tenant plazas, and corporate security/visitor desks requiring two full-time receptionists and a hygienic glass document handover shelf.',
    recTr: 'Çok kiracılı iş kuleleri, yoğun ziyaretçi girişli kurumsal plazalar ve aynı anda iki resepsiyon görevlisinin cam evrak teslim etejeriyle çalıştığı lobiler için önerilir.'
  },
  'PB-TP-01': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} mm width × 650 mm depth × 2300 mm height): Left full-height 350 mm brass-trimmed illuminated cup display tower (312 × 1364 mm inner vitrine with 3 display shelves above 900 mm counter line); right ${w * 10 - 350} mm service zone topped by 4 upper doors (656 mm high × 360 mm deep), 3 recessed 64 mm canopy spots, fluted inner cheeks (175 mm left / 242 mm right, 30 mm pitch), 38 mm HPL worktop at 900 mm elevation (${w * 10 - 350} mm clear counter), 4-door lower storage (${w * 10 - 600} mm) + right-hand 600 × 762 mm louvered under-counter beverage cooler bay over 100 mm brass plinth.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 650 × 2300 mm): Solda 350 mm genişliğinde aydınlatmalı fincan sergileme kulesi (312 × 1364 mm iç vitrin, 3 raf); sağda ${w * 10 - 350} mm hazırlık aksı üzerinde 4 kapaklı üst dolap (656 mm yükseklik × 360 mm derinlik), 3 adet 64 mm gömme spot, 30 mm adımlı çıtalı iç yanaklar (sol 175 mm / sağ 242 mm), 900 mm kotta ${w * 10 - 350} mm uzunluğunda 38 mm HPL tezgâh, altta ${w * 10 - 600} mm 4 kapaklı depolama + sağ uçta 600 × 762 mm menfezli mini soğutucu yuvası ve 100 mm pirinç baza.`,
    recEn: 'Flagship office coffee station for corporate floors, tech campuses, and client lounges wanting both cold milk/beverage refrigeration (600 mm bay), cup display, and generous espresso preparation space (220–300 cm).',
    recTr: 'Kurumsal ofis katları, teknoloji kampüsleri ve müşteri ağırlama salonlarında hem 600 mm tezgâh altı soğutucu yuvası hem ışıklı fincan vitrini hem de geniş kahve hazırlık tezgâhı (220–300 cm) arandığında amiral gemisi öneridir.'
  },
  'PB-TP-02': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 650 × 2250 mm): Twin 200 mm full-height × 650 mm full-depth fluted walnut side columns (30 mm slat pitch) framing a ${w * 10 - 400} mm recessed service alcove; 5-door upper supply cabinet (655 mm high × 360 mm deep), 36 mm floating illuminated cup shelf at 1439 mm elevation, 38 mm HPL worktop at 900 mm, 4-door lower base (${w * 10 - 1000} mm with 120 mm bronze pulls + 19 L water jug bay) and right-hand 600 × 712 mm ventilated cooler bay.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 650 × 2250 mm): İki yanda tam boy ve tam derinlikte 200 mm çıtalı ceviz yan dikmeler (30 mm adım), ortada ${w * 10 - 400} mm hazırlık nişi; üstte 5 kapaklı stok dolabı (655 × 360 mm), 1439 mm kotta 36 mm gizli LED’li açık fincan rafı, 900 mm kotta 38 mm HPL tezgâh, altta ${w * 10 - 1000} mm 4 kapaklı 19 L damacana/stok dolabı ve sağda 600 × 712 mm menfezli soğutucu yuvası.`,
    recEn: 'Recommend for executive C-suite lounges, VIP boardroom foyers, and offices without fixed water plumbing needing both a concealed 19 L water bottle cabinet and a 600 mm beverage cooler bay.',
    recTr: 'Yönetici katları, VIP ağırlama alanları ve sabit su tesisatı bulunmayan ofislerde hem gizli 19 L damacana bölmesi hem 600 mm mini soğutucu yuvası istendiğinde önerilir.'
  },
  'PB-TP-03': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 550 × 2200 mm): Shallow 550 mm overall depth with zero open dust-collecting shelves; 4 flush push-to-open upper doors (684 mm high × 300 mm deep), 36 mm moisture-sealed Nordic oak portal framing a ${w * 10 - 72} × 580 mm hygienic preparation niche with flush ceiling task LED, 36 mm worktop at 900 mm incorporating a Ø136 mm stainless waste drop ring (centered 156 mm from right edge) over a 4-door push-to-open lower sanitary cabinet.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 550 × 2200 mm): Açık raf barındırmayan 550 mm kompakt derinlik; üstte 4 adet kulpsuz bas-aç kapak (684 × 300 mm), ortada 36 mm İskandinav meşe çerçeveli ${w * 10 - 72} × 580 mm hijyenik hazırlık nişi ve tavan LED’i, 900 mm kotta sağ kenardan 156 mm içeride Ø136 mm paslanmaz gizli atık halkalı tezgâh ve altta 4 kapaklı bas-aç hijyenik atık/arıtma dolabı.`,
    recEn: 'Primary coffee/water station recommendation for medical clinics, hospitals, dental waiting lounges, and laboratories requiring dust-free closed storage and sanitizable flush surfaces.',
    recTr: 'Poliklinikler, hastaneler, diş klinikleri ve toz tutan açık raf istenmeyen hijyen odaklı hasta bekleme salonları için birincil kahve ve su ikram ünitesidir.'
  },
  'PB-KS-01': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 750 × 2150 mm): 32 mm perimeter kiosk portal with 316 mm high pre-wired top branding fascia; left commercial machine bay (${w * 10 - 436} mm clear width × 934 mm clear vertical headroom, 2 overhead 64 mm spots, Ø136 mm internal waste drop); right 372 mm dispenser tower integrating three vertical Ø124 mm (Ø150 mm bezel) spring cup ports spaced 275 mm apart plus three 53 × 130 mm lid/stirrer cubbies; 38 mm HPL counter at 900 mm over a 2-door cylinder-locked, 12-slot louvered tank cabinet for dual 19 L fresh/waste containers.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 750 × 2150 mm): 32 mm dış kiosk çerçevesi ve üstte 316 mm aydınlatma hazırlıklı marka alınlığı; solda ${w * 10 - 436} mm net genişlik × 934 mm net yükseklikte ticari kahve makinesi yuvası (2 üst spot + Ø136 mm iç atık geçişi); sağda 275 mm aks aralıklı 3 adet Ø124 mm (Ø150 mm bilezikli) yaylı bardak dispenseri ve 3 adet 53 × 130 mm kapak/karıştırıcı gözü; 900 mm tezgâh altında çift 19 L temiz/atık su bidonu için 12 havalandırma menfezli kilitli çift servis kapağı.`,
    recEn: 'Primary recommendation for unattended self-service coffee kiosks in shopping malls, university faculties, airports, hospitals, coworking lobbies, and trade-fair stands (120–160 cm compact footprint).',
    recTr: 'AVM koridorları, üniversite kampüsleri, havalimanları, hastane kantin önleri ve fuar stantlarında personelsiz self-servis otomat ve kahve noktası (120–160 cm kompakt taban) için birincil öneridir.'
  },
  'PB-KS-02': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 480 × 2200 mm): Space-saving 480 mm shallow depth; four equal ${Math.round((w * 10) / 4)} × 770 mm upper showcase doors (21 mm matte black anodized aluminum frames with 4 mm smoked tempered glass and 2 internal shelves per bay × 310 mm depth); 530 mm high full-width oak espresso niche with linear 3000K LED; 36 mm counter at 900 mm above a 24 mm recessed matte-black horizontal Gola grip profile, central ${Math.round(w * 10 * 0.38)} mm 3-drawer capsule bank, and twin side cupboards.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 480 × 2200 mm): Dar koridor ve ofislere uyumlu 480 mm sığ derinlik; üstte 4 eşit ${Math.round((w * 10) / 4)} × 770 mm vitrin kapağı (21 mm mat siyah eloksal alüminyum çerçeve, 4 mm füme temperli cam, her gözde 2 iç raf × 310 mm derinlik); ortada 530 mm tam genişlikte LED aydınlatmalı meşe makine nişi; 900 mm tezgâh altında 24 mm siyah yatay Gola kulp kanalı, ortada ${Math.round(w * 10 * 0.38)} mm 3 çekmeceli kapsül ünitesi ve yan dolaplar.`,
    recEn: 'Recommend for architecture studios, creative agencies, boutique hotels, and narrow office niches (starting from 106 cm / 41.7 in width and 48 cm / 18.9 in depth) showcasing porcelain and glassware.',
    recTr: 'Mimarlık ofisleri, kreatif ajanslar, butik oteller ve 106 cm genişlik × 48 cm sığ derinlikten başlayan dar ofis nişlerinde fincan/kadeh sergilemeli şık kahve dolabı arandığında önerilir.'
  },
  'PB-IS-01': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 1600 × 2200 mm freestanding island): 360-degree accessible island worktop (${w * 10} × 1600 × 38 mm at 900 mm height) surmounted by a 40 × 40 mm electrostatic black steel lighting bridge rising 1300 mm above the counter (2200 mm total height) with dual ${w * 10 - 144} mm 3000K linear LED bars; all four base elevations clad in 38 mm pitch vertical fluted timber panels (762 mm high) over a 50 mm recessed shadow plinth (44 mm perimeter setback) aligned with floor power/water boxes.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 1600 × 2200 mm serbest ada): Dört yönden kullanıma açık 900 mm yüksekliğinde ${w * 10} × 1600 × 38 mm ada tezgâhı; tezgâh üzerinden 1300 mm yükselen (toplam 2200 mm boy) 40 × 40 mm elektrostatik siyah çelik ışık köprüsü ve çift sıra ${w * 10 - 144} mm 3000K lineer LED; dört cephesi de 38 mm adımlı dikey çıtalı ahşap gövde (762 mm) ve zemin tesisat buatına uyumlu 50 mm içerlek gölge baza.`,
    recEn: 'Recommend for open-plan coworking hubs, hotel atriums, conference foyers, and corporate social commons where guests gather 360 degrees around a freestanding coffee bar away from perimeter walls.',
    recTr: 'Coworking merkezleri, otel atriumları, kongre fuayeleri ve duvarlardan bağımsız 360 derece etrafında toplanılan kurumsal sosyal alanlar için tek serbest duran ada çözümüdür.'
  },
  'PB-CR-01': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 460 × 2000 mm): Ultra-shallow 460 mm boardroom depth (shallowest in the catalogue); left 400 mm wide × 1900 mm high 4-compartment open architectural bookcase (18 mm shelves); right ${w * 10 - 400} mm refreshment console featuring a 240 mm deep × 36 mm illuminated floating shelf at 1536 mm elevation, 38 mm HPL counter at 900 mm, ${Math.round((w * 10 - 400) * 0.64)} mm 2-door cupboard, and ${Math.round((w * 10 - 400) * 0.36)} mm 3-drawer hospitality bank with 148 mm brass pulls.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 460 × 2000 mm): Kataloğun en sığ derinliği olan 460 mm toplantı odası profili; solda 400 mm genişliğinde × 1900 mm boyunda 4 gözlü açık mimari kitaplık; sağda ${w * 10 - 400} mm ikram konsolu, 1536 mm kotta 240 mm derinliğinde gizli LED’li açık raf, 900 mm kotta 38 mm tezgâh, altta ${Math.round((w * 10 - 400) * 0.64)} mm çift kapaklı dolap ve ${Math.round((w * 10 - 400) * 0.36)} mm 3 çekmeceli servis modülü.`,
    recEn: 'Recommend for executive boardrooms, partner offices, private libraries, and narrow conference rooms needing unobtrusive 46 cm (18.1 in) circulation clearance alongside book/catalogue display.',
    recTr: 'Yönetim kurulu toplantı odaları, makam odaları ve sandalye arkası geçiş mesafesinin kritik olduğu dar toplantı salonlarında (46 cm derinlik + kitaplık entegrasyonu) önerilir.'
  },
  'PB-HT-01': {
    cadEn: w => `Internal 1:1 CAD Geometry (${w * 10} × 650 × 1400 mm low-height counter): Full-width ${w * 10} × 500 × 24 mm splashback panel with integrated IP44 steam-protected ${w * 10 - 60} mm 3000K task LED; zero overhead cabinets for unrestricted commercial tea-urn and bean-to-cup steam clearance; 38 mm speckled granite HPL worktop at 900 mm elevation; 4 × 182 mm high heavy-duty utensil drawers above a 26 mm horizontal Gola channel and 6-door lower bulk supply cabinet (534 mm high), elevated on four pairs of 36 × 120 mm chrome washdown legs.`,
    cadTr: w => `1:1 CAD İç Milimetre Geometrisi (${w * 10} × 650 × 1400 mm üst dolapsız tezgâh): Üstte buharı engellemeyen açık tavanlı ${w * 10} × 500 × 24 mm sırt panosu ve IP44 buhar korumalı ${w * 10 - 60} mm 3000K tezgâh LED’i; 900 mm kotta 38 mm granit desen HPL tezgâh; altta 4 adet 182 mm yüksekliğinde servis çekmecesi, 26 mm yatay Gola kulp kanalı, 6 kapaklı yüksek kapasiteli erzak dolabı (534 mm) ve ıslak zemin yıkamasına uygun 120 mm yüksekliğinde ağır hizmet kromaj ayaklar.`,
    recEn: 'Primary recommendation for manufacturing plants, logistics warehouses, R&D campuses, and staff cafeterias handling simultaneous shift-change tea urns, dual coffee machines, and wet-floor cleaning (260–380 cm).',
    recTr: 'Fabrika üretim tesisleri, lojistik depolar, Ar-Ge yerleşkeleri ve vardiya molalarında aynı anda çay kazanı + çoklu kahve makinesi çalıştıran, zemini yıkanan personel alanları (260–380 cm) için birincil öneridir.'
  }
};

module.exports = { toIn, MODEL_CAD_SPECS };
