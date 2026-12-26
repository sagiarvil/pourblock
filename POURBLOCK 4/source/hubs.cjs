// Generates English + Turkish static canonical commercial & sector hub pages
// with product visuals, 5,000+ character corporate SEO & trust monographs, specification tables, 100% visible B2B FAQ + FAQPage JSON-LD, and CollectionPage schema.

const { SECTOR_EDITORIAL, SECTOR_KEYS, TRUST_PILLARS } = require('./sector-editorial.cjs');

const HUBS = [
  {
    key: 'kahve',
    route: 'kahve',
    enRoute: 'office-coffee-stations',
    trRoute: 'kahve-koseleri',
    enSlug: 'office-coffee-stations.html',
    trSlug: 'tr/kahve-koseleri.html',
    visual: 'media/rooms/PB-IS-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Coffee Stations',
    trNav: 'Kahve Köşeleri',
    enTitle: 'Office Coffee Stations & Commercial Coffee Bars',
    trTitle: 'Ofis Kahve Köşeleri ve Kurumsal Kahve İstasyonları',
    enDesc: 'Modular office coffee stations and commercial refreshment cabinets in 3 widths and 4 finishes with cooler bays, 3000K LED lighting and 1:1 DXF CAD files.',
    trDesc: 'Ofis, plaza ve klinikler için 3 genişlik ve 4 yüzey seçeneğinde soğutucu yuvalı, 3000K LED aydınlatmalı ve 1:1 DXF çizimli mimari kahve köşeleri.',
    enH1: 'Modular Office Coffee Stations & Commercial Refreshment Millwork',
    trH1: 'Modüler Ofis Kahve Köşeleri ve Kurumsal Kahve İstasyonları',
    enAlt: 'Atrium — Freestanding architectural office coffee station by POURBLOCK',
    trAlt: 'Atrium — POURBLOCK kurumsal ofis kahve adası ve ikram istasyonu',
    enIntro: 'POURBLOCK manufactures 8 commercial coffee station models engineered for corporate headquarters, clinics, executive lounges, malls, and industrial campuses. Every unit is fabricated from 18 mm Grade-1 MDFLAM and 38 mm HPL worktops (zero particleboard), available in three modular widths (S / M / L) and four architectural finishes (FIN-01 to FIN-04) with 1:1 mm AutoCAD DXF drawings.',
    trIntro: 'POURBLOCK; genel merkez plazaları, poliklinikler, yönetici katları, AVM’ler ve fabrika kampüsleri için 8 kurumsal kahve köşesi modeli üretir. Suntalam kullanılmadan %100 18 mm 1. sınıf MDFLAM gövde ve 38 mm HPL tezgâhla üretilen tüm üniteler 3 modüler genişlikte (S / M / L), 4 yüzey çiftinde (FIN-01–FIN-04) ve 1:1 mm AutoCAD DXF çizimleriyle sunulur.',
    faqsEn: [
      ['Do POURBLOCK office coffee stations require permanent water plumbing?', 'Seven models operate without fixed building plumbing via concealed carboy compartments, pump lines, or reservoir coffee machines, while high-capacity countertops also include a 60 mm rear service grommet for optional mains filtration.'],
      ['What undercounter refrigerator fits inside the cooler bay models?', 'Cooler-equipped models such as Nova Portal (PB-TP-01) and Zenith (PB-TP-03) house a ventilated undercounter bay sized for standard 50 to 60 cm commercial mini-coolers with rear air circulation clearance.'],
      ['What carcass and countertop materials are used in wet refreshment zones?', 'All coffee stations use 100% 18 mm Grade-1 MDFLAM carcasses sealed with 2 mm polyurethane ABS edging and 38 mm moisture-resistant HPL or compact-grade preparation tops; particleboard is never used.'],
      ['Are 1:1 AutoCAD DXF blocks available before placing an order?', 'Yes. Every coffee station width (24 width variants across 8 models) includes downloadable 1:1 millimeter AutoCAD R2000 DXF files, orthographic SVG elevations, and printable A4 specification sheets.']
    ],
    faqsTr: [
      ['Ofis kahve köşeleri için sabit temiz/pis su tesisatı zorunlu mu?', 'Sekiz modelin yedisi sabit bina tesisatı gerektirmeden gizli damacana/pompa bölmesi veya hazneli kahve makineleriyle çalışır; yoğun kapasiteli tezgâhlarda opsiyonel şebeke arıtma bağlantısı için 60 mm arka tesisat geçişi de bulunur.'],
      ['Soğutucu yuvalı kahve ünitelerine hangi ölçüde mini buzdolabı sığar?', 'Nova Portal (PB-TP-01) ve Zenith (PB-TP-03) gibi soğutucu bölmeli modeller, arka havalandırma boşluğu bırakılmış 50–60 cm standart tezgâh altı ticari mini soğutuculara uyumlu iç yuvaya sahiptir.'],
      ['Islak hacim ve sıcak buhar bölgelerinde hangi gövde ve tezgâh malzemesi kullanılır?', 'Tüm kahve köşelerinde suntalam yerine %100 18 mm 1. sınıf MDFLAM karkas, poliüretan tutkallı 2 mm darbe dayanımlı ABS kenar bandı ve neme/ısıya dayanıklı 38 mm HPL tezgâh kullanılır.'],
      ['Sipariş öncesinde 1:1 AutoCAD DXF teknik çizim indirilebilir mi?', 'Evet. Sekiz kahve modelinin 24 farklı genişlik varyantı için 1:1 milimetre ölçekli AutoCAD R2000 DXF dosyaları, ön/yan/plan SVG görünüşleri ve A4 teknik şartname föyleri ücretsiz indirilebilir.']
    ]
  },
  {
    key: 'bankolar',
    route: 'bankolar',
    enRoute: 'reception-desks',
    trRoute: 'karsilama-bankolari',
    enSlug: 'reception-desks.html',
    trSlug: 'tr/karsilama-bankolari.html',
    visual: 'media/film/monolith.webp',
    imgW: 1672,
    imgH: 941,
    enNav: 'Reception Desks',
    trNav: 'Karşılama Bankoları',
    enTitle: 'Architectural Reception Desks & Clinic Counters',
    trTitle: 'Karşılama Bankoları, Ofis ve Klinik Danışma Modelleri',
    enDesc: 'Commercial reception desks and dual-height medical clinic check-in counters in 3 modular widths, 4 MDFLAM finishes, concealed wiring and 1:1 CAD DXF.',
    trDesc: 'Kurumsal lobiler, plazalar ve klinikler için 3 modüler genişlikte, 4 MDFLAM yüzeyde, gizli kablo kanallı ve 1:1 CAD DXF çizimli karşılama bankoları.',
    enH1: 'Architectural Reception Desks for Corporate Lobbies & Medical Clinics',
    trH1: 'Kurumsal Lobi, Ofis ve Klinikler İçin Mimari Karşılama Bankoları',
    enAlt: 'Monolith — Recessed-panel architectural reception desk by POURBLOCK',
    trAlt: 'Monolith — POURBLOCK mimari lobi ve danışma karşılama bankosu',
    enIntro: 'POURBLOCK engineers 6 architectural reception desk models spanning executive cantilevered desks, dual-height seated medical clinic registration counters, L-shaped showroom concierge desks, compact fluted office desks, and twin-operator plaza stations. Each desk includes a 750 mm ergonomic operator work surface, concealed cable raceways, lockable pedestal storage, and 3000K warm linear LED plinth illumination.',
    trIntro: 'POURBLOCK; çelik omurgalı uçan konsol yönetici bankoları, çift kademeli oturarak hasta kayıt klinik bankoları, L-köşe showroom danışma bankoları, kompakt çıtalı ofis bankoları ve çift operatörlü plaza bankolarından oluşan 6 mimari karşılama bankosu üretir. Tüm modellerde 75 cm ergonomik çalışma tablası, gizli kablo tavası, kilitli çekmece ve 3000K gömme baza LED aydınlatması standarttır.',
    faqsEn: [
      ['Which reception desk supports seated and wheelchair-accessible check-in?', 'Clinica Pure (PB-RX-02, 200/220/260 cm) combines a 1100 mm standing greeting counter with an integrated 750 mm high seated registration wing tailored for dental, medical, and accessible visitor check-in.'],
      ['How are monitors, POS terminals, and floor power cables concealed?', 'Every reception desk incorporates a 1100–1120 mm front privacy riser shielding monitors from visitor view, desktop cable grommets, and an internal horizontal cable trough aligned with floor power boxes.'],
      ['How many receptionists can work simultaneously behind each desk?', 'Strata (PB-RX-04) suits 1 operator; Clinica Pure (PB-RX-02) and Monolith (PB-RX-05) support 1–2 positions; Cantilever (PB-RX-01) and Dual Plaza (PB-RX-06) house 2 full workstations; Kinetic L (PB-RX-03) accommodates 2–3 staff.'],
      ['Can our corporate logo be integrated onto the reception desk facade?', 'Yes. Each reception desk supports optional brushed metal or matte acrylic raised lettering, recessed fascia signage, or illuminated emblem preparation captured directly in the POURBLOCK quote builder.']
    ],
    faqsTr: [
      ['Hangi karşılama bankosu oturarak hasta kaydı ve engelsiz erişime uygundur?', 'Clinica Pure (PB-RX-02, 200/220/260 cm), 110 cm ayakta karşılama kütlesi ile 75 cm yüksekliğindeki oturarak kayıt kanadını tek gövdede birleştirerek poliklinik, diş kliniği ve engelsiz danışma gereksinimini karşılar.'],
      ['Monitör, POS cihazı ve zemin elektrik kabloları nasıl gizlenir?', 'Tüm karşılama bankolarında ekran ve evrak karmaşasını ziyaretçi gözünden saklayan 108–112 cm ön siperlik, masaüstü buat geçişleri ve zemin priz kutusuna inen gizli yatay kablo tavası yer alır.'],
      ['Bankolarda aynı anda kaç danışma personeli çalışabilir?', 'Strata (PB-RX-04) 1 personel; Clinica Pure (PB-RX-02) ve Monolith (PB-RX-05) 1–2 personel; Cantilever (PB-RX-01) ve Dual Plaza (PB-RX-06) 2 tam operatör; L-formlu Kinetic L (PB-RX-03) ise 2–3 danışma görevlisi için planlanmıştır.'],
      ['Banko ön cephesine kurumsal firma logosu uygulanabiliyor mu?', 'Evet. Tüm karşılama bankolarında fırçalı metal/akrilik kabartma harf, alınlık isimliği veya arkadan aydınlatmalı logo hazırlığı ürün sayfasındaki teklif oluşturucudan seçilerek projeye eklenebilir.']
    ]
  },
  {
    key: 'sektorler',
    route: 'sektorler',
    enRoute: 'sectors',
    trRoute: 'sektorler',
    enSlug: 'sectors.html',
    trSlug: 'tr/sektorler.html',
    visual: 'media/rooms/PB-HC-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Sectors',
    trNav: 'Sektörler',
    enTitle: 'Commercial Sector Millwork & Joinery Solutions',
    trTitle: 'Sektörel Mimari Mobilya ve Kurumsal Banko Çözümleri',
    enDesc: 'Explore 11 B2B commercial furniture sectors by POURBLOCK: clinics, hotels, cafes, restaurants, congresses, plazas, showrooms and factories with 1:1 CAD DXF.',
    trDesc: '11 ticari sektöre özel POURBLOCK mimari mobilya çözümleri: klinik, otel, kafe, restoran, ilaç kongresi, plaza, satış ofisi ve fabrika bankoları; 1:1 CAD DXF.',
    enH1: '11 Commercial Sector Architectural Millwork & Hospitality Programs',
    trH1: '11 Ticari Sektöre Özel Mimari Mobilya, Banko ve İkram Çözümleri',
    enAlt: 'POURBLOCK B2B commercial sector reception desks and hospitality stations',
    trAlt: 'POURBLOCK 11 ticari sektöre özel kurumsal banko ve kahve istasyonu koleksiyonu',
    enIntro: 'POURBLOCK engineers dedicated architectural furniture across 11 commercial industries—uniting 100% 18/36 mm Grade-1 MDFLAM carcasses (zero particleboard), 38 mm HPL worktops, 2 mm PUR-sealed ABS edging, and registration-free 1:1 mm AutoCAD DXF documentation from our Izmir factory.',
    trIntro: 'POURBLOCK; 11 farklı ticari sektörün trafik, hijyen, akustik ve prestij gereksinimlerine göre özelleştirilmiş mimari mobilyalar üretir. Tüm modeller İzmir üretim merkezimizde sıfır suntalam ilkesiyle %100 18/36 mm 1. sınıf MDFLAM, 38 mm HPL tezgâh, 2 mm PUR ABS kenar mühürü ve ücretsiz 1:1 mm AutoCAD DXF çizimleriyle sunulur.',
    faqsEn: [
      ['Does each commercial sector have its own dedicated specification page and models?', 'Yes. Each of the 11 POURBLOCK commercial sectors has a standalone specification page featuring live finish/width configurators, studio and interior visuals, comparative engineering tables, and tailored MEP planning guides.'],
      ['Why does POURBLOCK enforce a zero-particleboard 18/36 mm Grade-1 MDFLAM standard across all sectors?', 'High-density Grade-1 MDF cores hold hinge screws, steel cantilever brackets, heavy porcelain stacks, and commercial espresso machines without sag or moisture swelling, sealed with 2 mm PUR-bonded ABS edging.'],
      ['Can one finish code unify multiple sectors or floors within the same corporate building?', 'Yes. All 36 models share locked FIN-01 to FIN-04 finish batches so lobby reception desks, open-plan acoustic pods, clinic lounges, and cafeteria counters match in grain and tone.'],
      ['How are multi-branch and European export orders packaged and documented?', 'Every shipment undergoes pre-dispatch QC in Izmir and ships across Turkey or Europe in ISPM-15 protective timber crating accompanied by A.TR / EUR.1 customs circulation documents.']
    ],
    faqsTr: [
      ['Her ticari sektör için ayrı bir teknik şartname sayfası ve özel model grubu bulunuyor mu?', 'Evet. 11 ticari sektörün her biri kendi bağımsız sayfasında sektöre özel geliştirilmiş ürün görsellerini, canlı yüzey/ölçü seçicisini, karşılaştırmalı teknik tabloları ve uygulama rehberini barındırır.'],
      ['POURBLOCK tüm sektörlerde neden suntalam yerine %100 1. sınıf MDFLAM kullanıyor?', 'Yüksek yoğunluklu 18 ve 36 mm 1. sınıf MDF çekirdek; yoğun ticari kullanımda menteşe vidalarını, çelik konsol yüklerini ve ağır ekipmanları sarkma yapmadan taşır, 2 mm PUR ABS bant ise neme karşı tam sızdırmazlık sağlar.'],
      ['Aynı binadaki farklı alanlarda (lobi bankosu, kat kahve podu, toplantı odası) tek yüzey uyumu sağlanabilir mi?', 'Evet. 36 modelin tamamı kilitli FIN-01–FIN-04 kartela sistemini paylaştığı için giriş lobisinden yönetim katına ve yemekhaneye kadar %100 ton ve doku bütünlüğü kurulur.'],
      ['Çok şubeli Türkiye projeleri ve Avrupa ihracat sevkiyatları nasıl teslim ediliyor?', 'İzmir üretim merkezimizde kalite kontrolden geçen tüm modüller Türkiye’nin 81 iline korumalı kurumsal lojistikle, Avrupa ülkelerine ise A.TR / EUR.1 belgeleri ve ISPM-15 sertifikalı ihracat sandıklamasıyla sevk edilir.']
    ]
  },
  {
    key: 'self-servis-servanti',
    route: 'self-servis-servanti',
    enRoute: 'condiment-and-waste-stations',
    trRoute: 'cafeler-icin-self-servis-servanti',
    enSlug: 'condiment-and-waste-stations.html',
    trSlug: 'tr/cafeler-icin-self-servis-servanti.html',
    visual: 'media/rooms/PB-CW-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Condiment & Waste Stations',
    trNav: 'Cafeler için Self Servis Servantı',
    enTitle: 'Cafe Condiment & Waste Stations — Napkin, Lid & Bins',
    trTitle: 'Cafeler için Self Servis Servantı & Atık Üniteleri',
    enDesc: 'Commercial cafe self-service condiment and waste stations with recessed napkin, sugar, stirrer, cup-lid bays, ice-dump drains and dual/triple roll-out bins.',
    trDesc: 'Cafeler için peçete, şeker, karıştırıcı, bardak kapağı düzenleyicili, sıvı dökme ızgaralı ve çek-çıkar ayrıştırmalı çöp hazneli self servis servant modelleri.',
    enH1: 'Condiment & Waste Stations for Specialty Cafes & Bakeries',
    trH1: 'Cafeler İçin Self Servis Servantı — Peçete, Şeker, Kapak ve Atık Ünitesi',
    enAlt: 'Organizer 120 — Cafe self-service condiment and waste station by POURBLOCK',
    trAlt: 'Organizer 120 — POURBLOCK cafe self servis servantı ve atık ayrıştırma ünitesi',
    enIntro: 'POURBLOCK Condiment & Waste Stations keep specialty cafe exit counters organized and dry: recessed chutes hold cup lids, folded napkins, wooden stirrers, straws, and sugar sachets above flush stainless waste drops and 50–60 L roll-out bins. Available with optional stainless ice/liquid dump sinks (Sortline PB-CW-02) in 3 widths and 4 MDFLAM finishes.',
    trIntro: 'POURBLOCK Cafeler için Self Servis Servantı serisi; bardak kapağı, peçete, şeker ve karıştırıcı gözlerini tezgâhtaki paslanmaz çöp kapakları ve çek-çıkar 50–60 L atık kovalarıyla tek mobilyada toplar. Sıvı/buz dökme ızgaralı ve 3’lü atık ayrıştırmalı seçeneklerle 3 genişlik (S/M/L) ve 4 yüzeyde 1:1 CAD çizimleriyle üretilir.',
    faqsEn: [
      ['What consumables fit inside POURBLOCK Condiment & Waste Stations?', 'Upper organizer bays accommodate 4 cup-lid/sleeve stacks, folded kraft napkins, wooden stirrers, straws, and sugar/sweetener sachets, customizable to your cup rim diameters prior to fabrication.'],
      ['How is liquid/ice waste handled in iced-beverage cafes?', 'Sortline (PB-CW-02) integrates a left-hand perforated stainless dump sink piped either to a 20 L internal removable catch tank or directly to a Ø40 mm floor drain so waste bags stay dry.'],
      ['What capacity waste bins fit inside the lower doors?', 'Organizer (PB-CW-01) houses twin 60 L wheeled bins behind double soft-close doors, while Sortline (PB-CW-02) accommodates three 50 L roll-out sorting containers for cups, lids, and general waste.'],
      ['How does a Condiment & Waste Station differ from a Coffee Bar Counter?', 'Condiment & Waste Stations are customer-facing self-service finishing and waste-sorting cabinets without espresso machine 380V power, milk fridges, or POS checkout hardware found on Coffee Bar Counters.']
    ],
    faqsTr: [
      ['Self servis servantında hangi tüketim malzemeleri için bölüm bulunur?', 'Üst düzenleyici konsol; bardak kapakları, karton kılıflar, katlı peçete, ahşap karıştırıcı, pipet ve şeker-tatlandırıcı paketleri için ayrılmış gözlere sahiptir ve kapak çapınıza göre uyarlanır.'],
      ['Buzlu içecek artıkları çöp poşetlerini ıslatmadan nasıl tahliye edilir?', 'Sortline (PB-CW-02) modelinin sol ucundaki paslanmaz delikli dökme ızgarası, kalan buz ve sıvıyı alttaki 20 L tahliye bidonuna veya opsiyonel Ø40 mm zemin giderine aktararak çöp kovalarını kuru tutar.'],
      ['Alt dolapların içine kaç litrelik çöp konteynerleri sığar?', 'Organizer (PB-CW-01) çift kapak arkasında 2 adet 60 L tekerlekli kova, Sortline (PB-CW-02) ise kâğıt bardak, plastik kapak ve genel atık için 3 adet 50 L raylı ayrıştırma kovası barındırır.'],
      ['Self servis servantı ile kahve servis bankosu arasındaki fark nedir?', 'Self servis servantı yalnızca müşterinin peçete, şeker, kapak alıp çöpünü ayrıştırdığı ünitedir; kahve servis bankosu ise espresso makinesi, süt soğutucu, pasta vitrini ve kasa altyapısını taşıyan aktif barista bankosudur.']
    ]
  },
  {
    key: 'garson-servanti',
    route: 'garson-servanti',
    enRoute: 'waiter-and-service-stations',
    trRoute: 'restaurantlar-icin-garson-servanti',
    enSlug: 'waiter-and-service-stations.html',
    trSlug: 'tr/restaurantlar-icin-garson-servanti.html',
    visual: 'media/rooms/PB-WS-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Waiter & Service Stations',
    trNav: 'Restaurantlar için Garson Servantı',
    enTitle: 'Restaurant Waiter Stations — Cutlery & Plate Service',
    trTitle: 'Restaurantlar için Garson Servantı ve Servis Üniteleri',
    enDesc: 'Restaurant waiter and service stations with partitioned cutlery drawers, 60 kg plate cupboards, concealed POS rims, tray slots and carafe chillers.',
    trDesc: 'Restoran ve otel salonları için bölmeli çatal-bıçak çekmeceli, 60 kg tabak raflı, gizli POS bölmeli, dikey tepsi yuvalı ve karaf soğutuculu garson servantları.',
    enH1: 'Restaurant Waiter Stations & Floor Service Cabinets',
    trH1: 'Restaurantlar İçin Garson Servantı — Çatal, Bıçak, Tabak ve Servis Ünitesi',
    enAlt: 'Maitre 140 — Architectural restaurant waiter service station by POURBLOCK',
    trAlt: 'Maitre 140 — POURBLOCK restoran garson servantı ve salon servis ünitesi',
    enIntro: 'POURBLOCK Waiter & Service Stations equip restaurant dining rooms for quiet, rapid table turnover: 6-compartment partitioned cutlery drawers, 60 kg heavy-duty plate and stemware shelves, vertical tray/menu slots, concealed POS tablet & receipt-printer rims (Maitre PB-WS-01), and optional 45 cm carafe chiller bays (Bistropass PB-WS-02).',
    trIntro: 'POURBLOCK Restaurantlar için Garson Servantı koleksiyonu; salonda sessiz ve hızlı masa dönüşü için 6 gözlü çatal-bıçak çekmeceleri, 60 kg ağır porselen tabak rafları, dikey tepsi-menü yuvası, kamaşmasız POS/adisyon siperliği (Maitre PB-WS-01) ve 45 cm karaf soğutucu bölmesi (Bistropass PB-WS-02) sunar.',
    faqsEn: [
      ['How are cutlery, steak knives, and cloth napkins organized inside waiter stations?', 'Both waiter stations feature full-extension Samet soft-close drawers with 6-compartment acoustic felt or ABS dividers sized for dinner forks, knives, spoons, dessert cutlery, and folded linen.'],
      ['Can a restaurant POS tablet and thermal receipt printer be hidden from diners?', 'Yes. Maitre (PB-WS-01) uses a 200 mm three-sided privacy rim with glare-free 3000K task LED and an internal Ø60 mm cable spine so screens never cast bright light into the dining room.'],
      ['What plate load and glassware capacity do lower cupboards support?', 'Lower cupboards are built from 100% 18 mm Grade-1 MDFLAM with reinforced 60 kg shelf supports sized for heavy ceramic charger plates, side plates, and stemware racks.'],
      ['Does POURBLOCK offer a waiter station with a chilled water/carafe fridge?', 'Yes. Bistropass (PB-WS-02, 160/180/200 cm) integrates a ventilated 450 mm glass-front under-counter chiller bay beside 4 cutlery drawers and a brass-railed upper service gallery.']
    ],
    faqsTr: [
      ['Garson servantında çatal, bıçak, kaşık ve peçeteler nasıl muhafaza edilir?', 'Her iki garson servantında da yemek çatalı, bıçağı, kaşığı, tatlı takımı ve katlı kumaş peçeteler için 6 gözlü sessiz keçe/ABS bölücülü tam açılım Samet frenli çekmeceler bulunur.'],
      ['Restoran içi POS adisyon tableti ve fiş yazıcısı misafir gözünden gizlenebiliyor mu?', 'Evet. Maitre (PB-WS-01) modelindeki 20 cm yüksekliğinde üç kenarlı siperlik ve kamaşmasız 3000K iç aydınlatma, ekran ışığının loş yemek salonuna sızmasını önler ve kabloları gizli bacadan zemine indirir.'],
      ['Alt dolaplar ağır porselen tabak ve kuver stokunu taşıyabiliyor mu?', '%100 18 mm 1. sınıf MDFLAM gövde ve 60 kg yük taşıma kapasiteli takviyeli raflar sayesinde büyük boy servis tabakları, kuver tabakları ve kadeh sepetleri güvenle depolanır.'],
      ['Soğuk su sürahisi ve şişe için soğutucu yuvalı garson servantı var mı?', 'Evet. Bistropass (PB-WS-02, 160/180/200 cm) modelinde 4 çatal-bıçak çekmecesi ve pirinç korkuluklu servis galerisinin yanında 45 cm menfezli cam kapaklı karaf soğutucu yuvası yer alır.']
    ]
  },
  {
    key: 'kahve-servis-bankosu',
    route: 'kahve-servis-bankosu',
    enRoute: 'coffee-bar-and-service-counters',
    trRoute: 'cafeler-icin-kahve-servis-bankosu',
    enSlug: 'coffee-bar-and-service-counters.html',
    trSlug: 'tr/cafeler-icin-kahve-servis-bankosu.html',
    visual: 'media/rooms/PB-CB-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Coffee Bar & Service Counters',
    trNav: 'Cafeler için Kahve Servis Bankosu',
    enTitle: 'Cafe Coffee Bar & Service Counters — Espresso & POS',
    trTitle: 'Cafeler için Kahve Servis Bankosu — Espresso & Kasa',
    enDesc: 'Cafe coffee bar counters integrating 2-3 group espresso prep, milk-fridge bays, knock-box/rinser plumbing chase, glass pastry showcase and POS pickup.',
    trDesc: 'Cafeler için espresso hazırlama, süt soğutucu, posa-tesisat kanalı, cam teşhir vitrini, ödeme alma ve sipariş teslimini birleştiren ana bankolar.',
    enH1: 'Coffee Bar & Service Counters — Active Barista, Display & POS Counters',
    trH1: 'Cafeler İçin Kahve Servis Bankosu — Hazırlık, Ödeme, Teşhir ve Teslim',
    enAlt: 'Roastery 300 — Specialty cafe coffee bar and service counter by POURBLOCK',
    trAlt: 'Roastery 300 — POURBLOCK cafe kahve servis bankosu ve cam teşhir vitrini',
    enIntro: 'POURBLOCK Coffee Bar & Service Counters are active front-of-house production and retail counters—technically distinct from condiment or waiter stations. Engineered with 80–85 cm working depth, they combine reinforced 90 cm espresso preparation worktops, knock-box and pitcher-rinser cutouts, 380V/water/drain chases, 600 mm milk-fridge bays, illuminated glass pastry showcases, and elevated 110–112 cm POS checkout and order pickup ledges.',
    trIntro: 'POURBLOCK Cafeler için Kahve Servis Bankosu serisi, teknik donanımı ve iş akışıyla servant ünitelerinden tamamen farklı aktif ana işletme bankolarıdır. 80–85 cm derinlikte; çift gruplu espresso makinesi ve öğütücü tezgâhı, posa çekmecesi/pitcher rinser kesimleri, 380V/su/gider tesisat şaftı, 600 mm süt soğutucu yuvaları, 3000K LED cam teşhir vitrini ve 110–112 cm kasa-teslim etejerini tek mimaride birleştirir.',
    faqsEn: [
      ['How is a Coffee Bar & Service Counter technically different from a Servant / Station?', 'Unlike passive condiment or waiter stations, a Coffee Bar Counter is an active production and sales counter carrying commercial espresso machine loads, knock-box and rinser cutouts, 380V/230V/plumbing/drain chases, 600 mm milk-fridge bays, illuminated glass pastry vitrines, and POS checkout + drink pickup ledges.'],
      ['Can the glass pastry vitrine be ordered as ambient or refrigerated?', 'Yes. Both Roastery (PB-CB-01) and Cornerbar (PB-CB-02) accommodate either an ambient dry-bakery glass showcase or a ventilated chilled display unit coordinated in shop drawings.'],
      ['How are espresso plumbing, water filtration, drainage, and 380V power routed?', 'Both models include an unobstructed internal MEP service chase behind the barista wing aligned with floor plumbing, drain traps, water filtration cartridges, and 380V/230V circuits.'],
      ['How does Cornerbar L-340 prevent ordering and drink-pickup queues from colliding?', 'Cornerbar L-340 places POS ordering, payment, and pastry display on the 340 cm front elevation while dedicating the 200 cm perpendicular return wing strictly to barista extraction and pickup flow.']
    ],
    faqsTr: [
      ['Kahve servis bankosu teknik olarak self servis veya garson servantından nasıl ayrılır?', 'Servantlar ikmal, çöp veya ekipman saklama üniteleriyken kahve servis bankosu; 380V/su/gider altyapısı, posa çekmecesi ve pitcher rinser kesimleri, 600 mm süt soğutucu yuvaları, cam pasta teşhir vitrini ve kasa-sipariş teslim etejerini taşıyan aktif üretim ve satış bankosudur.'],
      ['Bankodaki gömme cam teşhir vitrini kuru pastane veya soğutmalı olarak seçilebilir mi?', 'Evet. Roastery (PB-CB-01) ve Cornerbar (PB-CB-02) modellerindeki gömme temperli cam vitrin, projenize göre kuru teşhir (kuruvasan/kurabiye/paket kahve) veya soğutmalı pasta vitrini altyapısına göre uyarlanır.'],
      ['Espresso makinesi, arıtma, pis su gideri ve trifaze elektrik hatları nasıl gizlenir?', 'Barista hazırlık kanadının arkasında temiz su, arıtma filtresi, Ø40/50 mm pis su gideri ve 380V/230V elektrik hatlarının zemin buatından doğrudan makine altına ulaştığı gizli tesisat şaftı bulunur.'],
      ['L-köşe kahve servis bankosu kasa sırası ile kahve bekleyenleri nasıl ayırır?', 'Cornerbar L-340 modelinde ödeme, kasa ve ürün teşhiri 340 cm ana ön cephede konumlanırken barista espresso üretimi ve süt soğutma 200 cm’lik dik dönüş koluna alınarak kalabalık çakışması engellenir.']
    ]
  },
  {
    key: 'ilac-kongre',
    route: 'ilac-kongre',
    enRoute: 'pharma-medical-and-congress-bars',
    trRoute: 'ilac-medikal-ve-kongre-stantlari',
    enSlug: 'pharma-medical-and-congress-bars.html',
    trSlug: 'tr/ilac-medikal-ve-kongre-stantlari.html',
    visual: 'media/rooms/PB-EV-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Pharma & Congress',
    trNav: 'İlaç, Medikal & Kongre',
    enTitle: 'Pharma, Medical & Congress Coffee Bars & Desks',
    trTitle: 'İlaç, Medikal & Kongre/Fuar Kahve Barı ve Bankoları',
    enDesc: 'Knock-down modular congress coffee bars and 120 cm expandable accreditation desks with magnetic brand panels, concealed casters and 1:1 CAD DXF.',
    trDesc: 'İlaç kongreleri ve fuar ajansları için sandıklanabilir modüler kahve barları, 120 cm uzayabilen akreditasyon bankoları ve mıknatıslı logo panelleri.',
    enH1: 'Pharmaceutical, Medical Congress & Exhibition Modular Bars & Desks',
    trH1: 'İlaç, Medikal ve Kongre/Fuar Ajansları İçin Modüler Bar & Kayıt Bankoları',
    enAlt: 'Event Block 240 — Modular knock-down congress coffee bar by POURBLOCK',
    trAlt: 'Event Block 240 — POURBLOCK modüler ilaç kongresi ve fuar kahve barı',
    enIntro: 'Built for pharmaceutical launches, medical congresses and exhibition agencies demanding fast setup, visual authority and reusable ROI: Event Block 240 breaks down into 3 cratable cassettes on concealed lockable casters, while Accredit 360 locks 120 cm flat-cut modules into 240, 360 or 480 cm registration lines with magnetic swappable sponsor panels.',
    trIntro: 'İlaç firmalarının yıllık kongre, lansman ve fuar bütçelerinde hız, görsel etki ve marka uyumu için geliştirilen seri: Event Block 240 gizli tekerlekli ve 3 parçalı sandıklanabilir kaset gövde sunarken, Accredit 360 120 cm standart modüllerle 240, 360 veya 480 cm’ye uzayan mıknatıslı logolu akreditasyon bankosu sağlar.',
    faqsEn: [
      ['Can Event Block 240 be disassembled and crated between medical congresses?', 'Yes. Its 3-cassette flat-cut chassis unlocks with concealed cam latches for flight-case crating and reassembles on site within minutes without tools damaging the finish.'],
      ['How are sponsor or pharmaceutical brand logos swapped on site?', 'Both Event Block 240 and Accredit 360 incorporate flush front magnetic/rail branding channels so agencies swap printed or raised sponsor panels between every event.'],
      ['Does Event Block 240 require fixed exhibition hall water plumbing?', 'No. Ventilated lower compartments house dual 19 L fresh-water pump and waste tanks alongside a quick-plug 230V/380V power box for off-grid ballroom and hall operation.'],
      ['How wide can Accredit 360 scale for large international delegate check-in?', 'Standard 120 cm flat-cut modules lock seamlessly into 240 cm (2 bays), 360 cm (3 bays), or 480 cm (4 bays) spans, each carrying its own keyed badge drawer and printer cable spine.']
    ],
    faqsTr: [
      ['Event Block 240 fuar ve ilaç kongresi bitince sökülüp sandıklanabiliyor mu?', 'Evet. Üç parçalı 90° düz kesim kaset şasi gizli eksantrik kilitlerle ayrılıp taşıma sandığına girer ve bir sonraki kongrede dakikalarda yeniden kurulur.'],
      ['Her kongrede farklı ilaç veya sponsor logosu nasıl uygulanıyor?', 'Her iki modelin ön cephesindeki mıknatıslı/raylı logo çerçevesi sayesinde gövdeye zarar vermeden her etkinlikte yeni marka paneli takılabilir.'],
      ['Fuar ve otel balo salonlarında sabit su tesisatı olmadan çalışabilir mi?', 'Evet. Alt kilitli servis kapakları arkasındaki çift 19 L temiz su/atık su tankı ve hızlı soketli elektrik kutusu sayesinde şebeke bağlantısı olmadan tam kapasite çalışır.'],
      ['Accredit 360 kayıt bankosu katılımcı sayısına göre kaç santimetreye kadar büyüyebilir?', '120 cm’lik standart modüler kasetler gizli kilitlerle birleşerek 240 cm, 360 cm veya 480 cm kesintisiz akreditasyon ve yaka kartı basım hattı oluşturur.']
    ]
  },
  {
    key: 'saglik-turizmi',
    route: 'saglik-turizmi',
    enRoute: 'health-tourism-clinic-furniture',
    trRoute: 'saglik-turizmi-klinik-mobilyalari',
    enSlug: 'health-tourism-clinic-furniture.html',
    trSlug: 'tr/saglik-turizmi-klinik-mobilyalari.html',
    visual: 'media/rooms/PB-HC-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Health Tourism Clinics',
    trNav: 'Sağlık Turizmi Klinikleri',
    enTitle: 'Health Tourism Dental, Aesthetic & Clinic Furniture',
    trTitle: 'Sağlık Turizmi Klinikleri Banko ve VIP İkram Serisi',
    enDesc: 'Sculptural reception desks and matching enclosed VIP patient refreshment pods for dental, aesthetic and hair-transplant clinics in FIN-01..04.',
    trDesc: 'Diş, estetik ve saç ekim klinikleri için ilk 5 saniyede güven kuran heykelsi karşılama bankoları ve aynı dokuda VIP hasta bekleme ikram istasyonları.',
    enH1: 'Health Tourism Clinic Reception Desks & VIP Patient Lounge Pods',
    trH1: 'Sağlık Turizmi Klinikleri (Diş, Estetik, Saç Ekim) Banko ve İkram Serisi',
    enAlt: 'Louvera 280 — Sculptural health-tourism clinic reception desk by POURBLOCK',
    trAlt: 'Louvera 280 — POURBLOCK heykelsi sağlık turizmi kliniği karşılama bankosu',
    enIntro: 'International patients judge a dental, aesthetic or hair-transplant clinic within the first five seconds of arrival. Louvera 280 pairs vertical fluted timber slats with sanitizer-tolerant matte surfaces, while Aesthetic Pod 180 matches the exact finish code with handleless enclosed doors and a concealed cooler bay.',
    trIntro: 'Döviz bazlı çalışan diş, estetik ve saç ekim kliniklerinde yabancı hastanın kapıdan girdiği ilk 5 saniyedeki güven algısı doğrudan dönüşümü belirler. Louvera 280 heykelsi karşılama bankosu ile birebir aynı yüzey kodundaki Aesthetic Pod 180 ikili paket hâlinde kliniğe tam mimari bütünlük kazandırır.',
    faqsEn: [
      ['Can Louvera 280 and Aesthetic Pod 180 be ordered as one matched clinic suite?', 'Yes. Both units share identical FIN-01 to FIN-04 batch specifications and are available together as the HC-SUITE-01 turnkey clinic package.'],
      ['Are the surfaces suitable for daily clinical disinfectant wiping?', 'Yes. Grade-1 18 mm MDFLAM sealed with 2 mm PUR ABS edging and 38 mm HPL tops resist alcohol-free clinical surface sanitizers with zero open dust shelves.'],
      ['How does Louvera 280 protect international patient data and payment privacy?', 'A 110 cm front privacy riser shields dual monitors, passport scanners, POS terminals, and consent folders from waiting guests while routing cables through an internal trough.'],
      ['Does Aesthetic Pod 180 require floor plumbing inside VIP waiting lounges?', 'No. It operates from a single 230V outlet using an internal 19 L fresh-water pump bay, a ventilated 50 cm beverage chiller bay, and a flush stainless waste chute.']
    ],
    faqsTr: [
      ['Louvera 280 banko ile Aesthetic Pod 180 ikram istasyonu ikili paket olarak alınabilir mi?', 'Evet. Her iki model aynı kartela koduyla (HC-SUITE-01) tek faturada eşleştirilmiş klinik giriş + VIP bekleme paketi olarak sunulur.'],
      ['Yüzeyler klinik hijyen ve günlük dezenfektan silimine uygun mu?', 'Evet. Açık toz rafı barındırmayan kulpsuz bas-aç tasarım, 2 mm PUR ABS kenar bandı ve 38 mm HPL tezgâh günlük hijyen protokollerine tam uyumludur.'],
      ['Louvera 280 yabancı hasta pasaport, ekran ve evrak mahremiyetini nasıl korur?', '110 cm yüksekliğindeki ön siperlik; çift monitörü, pasaport okuyucuyu, POS cihazını ve hasta dosyalarını bekleme alanından tamamen gizler ve kabloları zemine kapalı tavadan indirir.'],
      ['Aesthetic Pod 180 VIP bekleme salonunda sabit su tesisatına ihtiyaç duyar mı?', 'Hayır. 19 L gizli damacana/pompa bölmesi, 50 cm menfezli soğutucu yuvası ve gömme paslanmaz atık halkasıyla kırım gerektirmeden tek bir 230V prizle çalışır.']
    ]
  },
  {
    key: 'gayrimenkul-satis',
    route: 'gayrimenkul-satis',
    enRoute: 'real-estate-sales-office-furniture',
    trRoute: 'gayrimenkul-ve-satis-ofisi-mobilyalari',
    enSlug: 'real-estate-sales-office-furniture.html',
    trSlug: 'tr/gayrimenkul-ve-satis-ofisi-mobilyalari.html',
    visual: 'media/rooms/PB-RE-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Real Estate & Sales',
    trNav: 'Gayrimenkul & Satış Ofisleri',
    enTitle: 'Real Estate Developer & Sales Gallery Furniture',
    trTitle: 'Gayrimenkul Geliştiricileri & Satış Ofisi Mobilyaları',
    enDesc: '300 cm+ monolithic sales office reception desks and architectural library hospitality consoles for luxury residential and villa sales galleries.',
    trDesc: 'Lüks konut ve villa satış ofisleri için 300 cm+ prestij karşılama bankoları ve maket/görüşme salonu için ışıklı kitaplıklı servis konsolları.',
    enH1: 'Real Estate Sales Gallery Reception Desks & Consultation Consoles',
    trH1: 'Gayrimenkul Geliştiricileri ve Satış Ofisleri İçin Prestij Banko & Konsollar',
    enAlt: 'Monument 340 — 340 cm real-estate sales gallery reception desk by POURBLOCK',
    trAlt: 'Monument 340 — POURBLOCK 340 cm gayrimenkul satış ofisi karşılama bankosu',
    enIntro: 'Luxury residential and villa developers operate on tight pre-launch fit-out schedules where showroom prestige drives high-ticket sales. Monument 340 delivers a 300–380 cm Roman travertine and smoked oak reception anchor, paired with the Galleria 260 architectural library and espresso console.',
    trIntro: 'Lüks konut ve villa projelerini satan gayrimenkul geliştiricileri için kısa tadilat takviminde hazır mimari prestij kritik önemdedir. Monument 340 (300–380 cm) traverten karşılama bankosu ile proje katalogları ve VIP ikramı birleştiren Galleria 260 servis konsolu satış ofisine anında kurumsal ağırlık katar.',
    faqsEn: [
      ['How many sales advisors can work behind Monument 340?', 'Monument 340 accommodates 2–3 advisors simultaneously with three keyed brochure/contract pedestals and concealed floor-box power routing.'],
      ['What fits inside the left illuminated library bay of Galleria 260?', 'The 400 mm wide backlit shelving bay holds large architectural monographs, stone/timber finish boards and scale-model presentation materials beside the espresso counter.'],
      ['Can Monument 340 and Galleria 260 be ordered together as a turnkey sales office suite?', 'Yes. Suite RE-SUITE-01 pairs Monument 340 and Galleria 260 in matched FIN-04 Roman Travertine & Smoked Oak (or FIN-01..03) for rapid pre-launch fit-outs.'],
      ['Can these units be relocated to a future phase sales pavilion after sell-out?', 'Yes. 100% 18/36 mm Grade-1 MDFLAM modular construction allows clean disassembly and reinstallation at your next development site without structural loosening.']
    ],
    faqsTr: [
      ['Monument 340 banko arkasında kaç satış danışmanı çalışabilir?', '300, 340 ve 380 cm genişlik seçenekleriyle 2–3 satış danışmanı için ayrı kilitli sözleşme/broşür çekmeceleri ve gizli kablo kanalları sunar.'],
      ['Galleria 260 sol kitaplık bölümüne proje katalogları ve numuneler sığar mı?', 'Evet. 400 mm genişliğindeki LED aydınlatmalı kitaplık büyük boy proje katalogları, malzeme kartelaları ve maket sunum dosyaları için tasarlanmıştır.'],
      ['Monument 340 ve Galleria 260 tek satış ofisi paketi olarak sipariş edilebilir mi?', 'Evet. RE-SUITE-01 paketi her iki modeli aynı FIN-04 Traverten Dokulu & Füme Meşe (veya diğer FIN kodları) üretim partisinde birleştirerek lansman takvimini hızlandırır.'],
      ['Proje satışı tamamlandığında mobilyalar yeni bir satış ofisine taşınabilir mi?', 'Evet. %100 18 ve 36 mm 1. sınıf MDFLAM modüler karkas yapısı sayesinde sökülerek bir sonraki konut projesinin satış galerisinde ilk günkü sağlamlığıyla yeniden kurulabilir.']
    ]
  },
  {
    key: 'otomotiv-havacilik',
    route: 'otomotiv-havacilik',
    enRoute: 'automotive-yacht-and-aviation-lounges',
    trRoute: 'otomotiv-showroom-yat-ve-havacilik',
    enSlug: 'automotive-yacht-and-aviation-lounges.html',
    trSlug: 'tr/otomotiv-showroom-yat-ve-havacilik.html',
    visual: 'media/rooms/PB-AM-02_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Automotive, Yacht & Aviation',
    trNav: 'Otomotiv, Yat & Havacılık',
    enTitle: 'Automotive Showroom, Yacht & Aviation Lounges',
    trTitle: 'Otomotiv Showroomları, Yat & Havacılık Mobilyaları',
    enDesc: 'Multi-branch dealership self-service waiting stations with cup dispensers and VIP vehicle/yacht handover coffee bars with smoked-glass chillers.',
    trDesc: 'Otomotiv showroomları, yat ve özel havacılık salonları için çok şubeli bardak dispenserli bekleme istasyonları ve VIP teslimat kahve barları.',
    enH1: 'Automotive Showrooms, Yacht Galleries & Private Aviation Lounges',
    trH1: 'Otomotiv Showroomları, Yat ve Havacılık İçin Bekleme & VIP Teslimat Barları',
    enAlt: 'Hangar 280 — Automotive & private aviation VIP handover coffee bar by POURBLOCK',
    trAlt: 'Hangar 280 — POURBLOCK otomotiv ve özel havacılık VIP teslimat kahve barı',
    enIntro: 'Engineered for global automotive dealership standards, yacht showrooms and private aviation FBO terminals: Veloce 180 standardizes unattended service-lounge hospitality across multi-branch roll-outs with three cup dispensers, while Hangar 280 merges VIP handover reception with a commercial espresso bar.',
    trIntro: 'Global marka standartları ve yoğun müşteri bekleme trafiğine sahip otomotiv showroomları, yat galerileri ve özel havacılık terminalleri için çok şubeli (roll-out) üretime hazır çözümler: Veloce 180 bardak dispenserli self-servis bekleme istasyonu ve Hangar 280 servis kabul / VIP teslimat kahve barı.',
    faqsEn: [
      ['Can Veloce 180 be manufactured consistently for multi-branch dealership roll-outs?', 'Yes. CNC-cut 18 mm MDFLAM components and locked FIN-01..04 finish codes ensure identical dimensions and brand alignment across 5 to 50+ dealership locations.'],
      ['Does Hangar 280 house both a commercial espresso machine and a beverage chiller?', 'Yes. Hangar 280 includes a 600 mm smoked-glass chiller bay, espresso MEP utility chase and a dedicated service-acceptance workstation.'],
      ['Does Veloce 180 require floor water plumbing in automotive service waiting lounges?', 'No. Keyed lower service doors conceal dual 19 L fresh and waste water tanks alongside high-volume waste storage for clean unattended operation.'],
      ['Can per-branch dealership titles and OEM-aligned logos be specified in one schedule?', 'Yes. Add AM-SUITE-01 or individual units to the quote builder and assign distinct dealership branch titles per line item for coordinated multi-city delivery.']
    ],
    faqsTr: [
      ['Veloce 180 çok şubeli otomotiv bayileri için aynı standartta seri üretilebiliyor mu?', 'Evet. CNC kesim 18 mm MDFLAM standardı ve kilitli kartela kodlarıyla 5’ten 50+ şubeye kadar tüm bayilerde birebir aynı ölçü ve renk tutarlılığı korunur.'],
      ['Hangar 280 üzerinde hem espresso makinesi hem içecek soğutucu yer alıyor mu?', 'Evet. 600 mm füme camlı soğutucu yuvası, espresso tesisat şaftı ve VIP teslimat/servis kabul çalışma alanı tek gövdede birleşir.'],
      ['Servis bekleme salonlarında Veloce 180 için sabit su tesisatı kırmak gerekir mi?', 'Hayır. Kilitli çift servis kapağı arkasındaki çift 19 L temiz/atık su tankı ve gömme atık şaftı sayesinde epoksi veya seramik showroom zeminini kırmadan çalışır.'],
      ['Farklı şehirlerdeki bayiler için şube bazlı isimlik ve paket siparişi verilebilir mi?', 'Evet. AM-SUITE-01 paketi veya tekil modeller üzerinde her bayi lokasyonu için ayrı kurumsal isimlik tanımlanarak tek merkezden toplu sevkiyat planlanır.']
    ]
  },
  {
    key: 'otel-kongre',
    route: 'otel-kongre',
    enRoute: 'five-star-hotels-and-congress-centers',
    trRoute: 'bes-yildizli-oteller-ve-kongre-merkezleri',
    enSlug: 'five-star-hotels-and-congress-centers.html',
    trSlug: 'tr/bes-yildizli-oteller-ve-kongre-merkezleri.html',
    visual: 'media/rooms/PB-HL-02_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: '5-Star Hotels & Congress',
    trNav: '5 Yıldızlı Oteller & Kongre',
    enTitle: '5-Star Hotel Concierge & Mobile Coffee Break Units',
    trTitle: '5 Yıldızlı Oteller & Kongre Merkezleri Mobilyaları',
    enDesc: 'Concealed-caster mobile hotel coffee break stations and Roman travertine concierge/VIP check-in desks for 5-star hotels and convention centers.',
    trDesc: '5 yıldızlı oteller ve kongre merkezleri için gizli tekerlekli kilitlenebilir mobil coffee break istasyonları ve traverten VIP concierge bankoları.',
    enH1: '5-Star Hotels & Congress Centers — Mobile Coffee Break & Concierge',
    trH1: '5 Yıldızlı Oteller ve Kongre Merkezleri İçin Mobil İkram & Concierge Bankoları',
    enAlt: 'Concierge 240 — 5-star hotel concierge & VIP check-in desk by POURBLOCK',
    trAlt: 'Concierge 240 — POURBLOCK 5 yıldızlı otel concierge ve VIP check-in bankosu',
    enIntro: 'Five-star hotels and convention centers run year-round seminars, banquets and VIP arrivals. Banquet Roll 180 moves effortlessly between ballrooms on four concealed lockable casters with single-plug 230V power, while Concierge 240 elevates lobby check-in with Roman travertine and brushed champagne brass.',
    trIntro: 'Yıl boyu toplantı, seminer ve coffee break organizasyonu yürüten 5 yıldızlı oteller ve kongre merkezleri için geliştirilen seri: Banquet Roll 180 gizli frenli tekerleklerle salonlar arası sessizce taşınır; Concierge 240 ise traverten ve pirinç derzli yapısıyla VIP check-in alanına beş yıldızlı prestij kazandırır.',
    faqsEn: [
      ['Are the casters on Banquet Roll 180 hidden during banquet service?', 'Yes. Four heavy-duty lockable polyurethane casters sit completely behind the recessed 3000K LED plinth so the station reads as permanent millwork in the foyer.'],
      ['Does Concierge 240 conceal hotel PMS terminals and room-card encoders?', 'Yes. Its 112 cm privacy riser, keyed keycard/cash drawers and floor cable spine hide all check-in hardware from arriving guests.'],
      ['Does Banquet Roll 180 fit through hotel service corridors and freight elevators?', 'Yes. Its 75 cm depth and 95 cm counter height pass smoothly through standard back-of-house double doors and hotel service lifts while operating from a single 230V plug.'],
      ['How many Banquet Roll 180 units are recommended for convention foyers?', 'Hospitality F&B teams typically deploy one Banquet Roll 180 per 80–120 delegates; Suite HL-SUITE-01 pairs one Concierge 240 lobby desk with two Banquet Roll 180 units.']
    ],
    faqsTr: [
      ['Banquet Roll 180 üzerindeki tekerlekler servis sırasında dışarıdan görünür mü?', 'Hayır. 4 adet ağır hizmet frenli tekerlek 3000K LED’li içerlek baza arkasında tamamen gizlenir; fuayede sabit mimari mobilya görünümü verir.'],
      ['Concierge 240 otel PMS terminali ve oda kartı okuyucularını gizliyor mu?', 'Evet. 112 cm ön siperlik, kilitli kart/kasa çekmeceleri ve zemin data geçişi tüm resepsiyon ekipmanını misafir gözünden saklar.'],
      ['Banquet Roll 180 otel servis koridorlarından ve yük asansörlerinden rahat geçer mi?', 'Evet. 75 cm derinliği ve 95 cm yüksekliği standart servis kapıları ve banket yük asansörlerine tam uyumludur; tek bir 230V fişle anında devreye alınır.'],
      ['Kongre fuayelerinde kaç katılımcı için bir adet Banquet Roll 180 planlanmalıdır?', '15 dakikalık oturum aralarında kuyruk oluşmaması için her 80–120 davetliye 1 ünite önerilir; HL-SUITE-01 paketi 1 Concierge 240 ile 2 adet Banquet Roll 180’i birleştirir.']
    ]
  },
  {
    key: 'finans-plaza',
    route: 'finans-plaza',
    enRoute: 'finance-law-tech-and-plaza-offices',
    trRoute: 'finans-hukuk-teknoloji-ve-plaza-ofisleri',
    enSlug: 'finance-law-tech-and-plaza-offices.html',
    trSlug: 'tr/finans-hukuk-teknoloji-ve-plaza-ofisleri.html',
    visual: 'media/rooms/PB-FN-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Finance, Law & Plaza',
    trNav: 'Finans, Hukuk & Plaza',
    enTitle: 'Finance, Law, Tech & Plaza Acoustic Pods & Desks',
    trTitle: 'Finans, Hukuk, Teknoloji & Plaza Ofis Mobilyaları',
    enDesc: 'Sound-insulated acoustic office coffee pods with PET felt and walnut slats plus executive floor monolithic reception desks for Class-A plazas.',
    trDesc: 'Finans, hukuk ve teknoloji plazaları için ses yalıtımlı akustik ofis kahve hücresi (pod) ve yönetim katı prestij resepsiyon bankoları.',
    enH1: 'Finance, Law, Technology & Plaza — Acoustic Coffee Pods & Desks',
    trH1: 'Finans, Hukuk, Teknoloji ve Plaza Ofisleri İçin Akustik Pod & Bankolar',
    enAlt: 'Acoustic Pod 220 — Sound-insulated open-plan office coffee pod by POURBLOCK',
    trAlt: 'Acoustic Pod 220 — POURBLOCK açık ofis için ses yalıtımlı akustik kahve hücresi',
    enIntro: 'Class-A finance, law and technology headquarters balance executive gravitas with acoustic calm on open-plan floors. Acoustic Pod 220 absorbs grinder noise via charcoal PET felt and vertical walnut slats inside a self-lit alcove, while Totem 240 anchors executive lobbies in matte anthracite and brass.',
    trIntro: 'Yönetici katı prestiji ve çalışan bağlılığı (office perk) bütçeleri yüksek finans, hukuk ve teknoloji plazaları için: Acoustic Pod 220 açık ofislerde öğütücü sesini akustik keçe ve dikey ahşap çıtalarla yutan bağımsız bir kahve hücresi, Totem 240 ise keskin 90° mimarili yönetim katı resepsiyon bankosudur.',
    faqsEn: [
      ['How does Acoustic Pod 220 reduce coffee grinder noise in open-plan offices?', 'Its 95 cm deep enclosed shell lines side and rear walls with acoustic PET felt behind vertical walnut timber slats plus an anti-vibration counter pad.'],
      ['Can Acoustic Pod 220 and Totem 240 be ordered in the same finish for one floor?', 'Yes. Suite FN-SUITE-01 pairs both models in identical FIN-01..04 finishes for turnkey executive floor fit-outs.'],
      ['Can Acoustic Pod 220 be installed on raised access floors without wet plumbing?', 'Yes. Internal 19 L pump-water tanks, a ventilated 500 mm smoked-glass chiller bay, and under-plinth cable routing allow installation anywhere on raised office floors.'],
      ['Do these units fit Class-A office tower freight elevators for after-hours delivery?', 'Yes. Knock-down modular sub-assemblies are sized for commercial plaza freight lifts and assemble cleanly on site without sawdust or paint odors.']
    ],
    faqsTr: [
      ['Acoustic Pod 220 açık ofislerde kahve makinesi ve öğütücü sesini nasıl azaltır?', '95 cm derinliğindeki kabuk içi yan ve arka duvarlarda akustik PET keçe + dikey ceviz çıta ve tezgâhta titreşim önleyici ped ile ses yansımasını emer.'],
      ['Acoustic Pod 220 ile Totem 240 aynı katta ikili paket olarak kurulabilir mi?', 'Evet. FN-SUITE-01 paketi her iki ürünü tek yüzey kodunda yönetim katı + açık ofis kurulumu için birleştirir.'],
      ['Plaza katlarında ıslak hacim kırımı yapmadan yükseltilmiş döşeme üzerine kurulabilir mi?', 'Evet. Gizli 19 L su tankı, 500 mm menfezli soğutucu yuvası ve zemin buat uyumlu kablo kanalıyla yükseltilmiş döşeme üzerinde herhangi bir noktaya tesisatsız kurulur.'],
      ['Yüksek katlı plazalarda yük asansörü ve mesai dışı montaj kurallarına uyumlu mu?', 'Evet. Modüler alt bileşenler plaza yük asansörlerinden rahatça geçer ve şantiyede toz veya koku yaratmadan birkaç saat içinde temiz montajla teslim edilir.']
    ]
  },
  {
    key: 'otomat-distrib',
    route: 'otomat-distrib',
    enRoute: 'coffee-machine-and-vending-kiosks',
    trRoute: 'kahve-makinesi-ve-otomat-kabinleri',
    enSlug: 'coffee-machine-and-vending-kiosks.html',
    trSlug: 'tr/kahve-makinesi-ve-otomat-kabinleri.html',
    visual: 'media/rooms/PB-VD-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Vending & Distributors',
    trNav: 'Kahve Makinesi & Otomat',
    enTitle: 'Coffee Machine & Vending Distributor Kiosks',
    trTitle: 'Kahve Makinesi & Otomat Distribütör Kabinleri',
    enDesc: 'Freestanding wall-free self-service kiosks and POS/cup-dispenser vending cabinets engineered for 5–20+ unit commercial distributor roll-outs.',
    trDesc: 'Kahve makinesi ve otomat distribütörleri için 5–20+ adetlik seri siparişe uygun serbest duran self-servis kiosklar ve POS/dispenserli otomat kabinleri.',
    enH1: 'Coffee Machine & Vending Distributors — Freestanding Kiosks & Cabinets',
    trH1: 'Kahve Makinesi ve Otomat Distribütörleri İçin Serbest Kiosk & Kabinler',
    enAlt: 'Monolith C-160 — Freestanding wall-free self-service coffee kiosk by POURBLOCK',
    trAlt: 'Monolith C-160 — POURBLOCK serbest duran duvarsız self-servis kahve kiosku',
    enIntro: 'Commercial coffee machine and vending distributors close faster when machines sit inside refined architectural cabinetry. Monolith C-160 stands 360° finished away from walls, while Vendpro 180 integrates touchscreen brewers, contactless POS readers and 4 cup/lid dispensers for 5–20+ unit roll-outs.',
    trIntro: 'Ticari kahve makinesi ve otomat satıcıları için makineyi satılabilir kılan en güçlü unsur şık ve dayanıklı mobilyadır. Monolith C-160 duvarsız kurulabilen 360° bitmiş serbest gövdesiyle, Vendpro 180 ise POS ve 4 bardak dispenserli yapısıyla 5–20+ adetlik seri siparişlere hazırdır.',
    faqsEn: [
      ['Do Monolith C-160 and Vendpro 180 support custom CNC cutouts for our machine brand?', 'Yes. Submit your Franke, WMF, Jura, Necta or Evoca machine footprint and POS reader dimensions for precision CNC cutouts across batch orders.'],
      ['Can Monolith C-160 be installed in the center of a mall corridor without a back wall?', 'Yes. Its rear elevation is fully finished in matching 18 mm MDFLAM with concealed ventilation and lockable maintenance access.'],
      ['How are boiler heat, water supply and coffee grounds managed in unattended sites?', 'Concealed louvers exhaust appliance heat while master-keyed lower bays separate dual 19 L fresh/waste water tanks from a 40–60 L dry grounds and cup waste bin.'],
      ['What batch quantities and branding options are available for OCS distributors?', 'POURBLOCK produces 5, 10, and 20+ unit repeatable batches in locked FIN-01..04 palettes with custom roaster or host-client branding on the upper fascia.']
    ],
    faqsTr: [
      ['Seri siparişlerde kendi kahve makinesi ve POS ölçümüze göre CNC kesim yapılıyor mu?', 'Evet. Distribütörlüğünü yaptığınız makine ve temassız POS okuyucu şablonuna göre 5–20+ adetlik partilerde milimetrik CNC kesim uygulanır.'],
      ['Monolith C-160 arkasında duvar olmayan AVM veya plaza ortasına kurulabilir mi?', 'Evet. Dört cephesi de bitmiş kendi kendini taşıyan gövde sayesinde duvar desteği olmadan bağımsız konumlanır.'],
      ['7/24 personelsiz noktalarda cihaz ısısı, su beslemesi ve posa atığı nasıl yönetilir?', 'Gizli havalandırma menfezleri kazan ısısını tahliye ederken master kilitli alt dolap çift 19 L su/atık bidonunu ve 40–60 L posa/çöp haznesini güvenle ayırır.'],
      ['OCS ve otomat distribütörleri için kaç adetlik seri üretim ve logo uygulaması yapılır?', '5, 10 ve 20+ adetlik partilerde kilitli FIN-01..04 yüzey tutarlılığıyla seri üretim yapılır; üst alınlığa kendi kahve markanız veya müşteri logonuz işlenir.']
    ]
  },
  {
    key: 'fabrika-osb',
    route: 'fabrika-osb',
    enRoute: 'factory-osb-and-rd-campus-counters',
    trRoute: 'fabrika-osb-ve-arge-kampus-bankolari',
    enSlug: 'factory-osb-and-rd-campus-counters.html',
    trSlug: 'tr/fabrika-osb-ve-arge-kampus-bankolari.html',
    visual: 'media/rooms/PB-IN-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Factories (OSB) & R&D',
    trNav: 'Fabrikalar (OSB) & Ar-Ge',
    enTitle: 'Large Factory (OSB) & R&D Campus Counters & Desks',
    trTitle: 'Büyük Fabrikalar (OSB) & Ar-Ge Kampüs Bankoları',
    enDesc: 'Dual-sided 300+ cm heavy-duty industrial breakroom counters with granite compact tops and kick-resistant factory entrance security reception desks.',
    trDesc: 'OSB fabrikaları ve Ar-Ge kampüsleri için çift yönlü 300+ cm granit kompakt tezgâhlı mola bankoları ve darbe dayanımlı giriş/güvenlik bankoları.',
    enH1: 'Large Factories (OSB) & R&D Campuses — Breakroom & Security Counters',
    trH1: 'Büyük Fabrikalar (OSB) ve Ar-Ge Kampüsleri İçin Mola & Giriş Bankoları',
    enAlt: 'Campus 340 — Dual-sided heavy-duty industrial breakroom counter by POURBLOCK',
    trAlt: 'Campus 340 — POURBLOCK çift yönlü 340 cm endüstriyel fabrika mola bankosu',
    enIntro: 'At shift change, hundreds of staff need rapid queue-free tea and coffee service while main factory gates require durable security reception. Campus 340 pairs a dual-sided 38 mm granite compact top with a 40×40 steel LED gantry and 120 mm washdown legs; Gateway 260 anchors plant entrances in steel and travertine.',
    trIntro: 'Mola saatlerinde yüzlerce çalışanın kuyruk olmadan hızlı çay-kahve alması gereken büyük OSB fabrikaları ve Ar-Ge kampüsleri için: Campus 340 çift yönlü 38 mm granit kompakt tezgâh ve 120 mm yıkama ayaklarıyla ağır kullanıma dayanır; Gateway 260 ise fabrika girişinde güvenlik ve misafir karşılamasını prestijle birleştirir.',
    faqsEn: [
      ['How does Campus 340 eliminate shift-change queuing in large factories?', 'Its 300–380 cm dual-sided counter and central overhead steel LED gantry let staff draw tea and coffee simultaneously from both sides with end waste chutes.'],
      ['Is Gateway 260 ready for turnstile, CCTV and visitor-pass wiring?', 'Yes. Its heavy-duty steel plinth and internal cable chase route turnstile controls, dual security monitors and visitor badge printers cleanly.'],
      ['How does Campus 340 withstand daily industrial floor-scrubber washdowns and steam?', 'Elevated 120 mm metal washdown legs keep the 100% Grade-1 MDFLAM carcass clear of wet floor scrubbers while the 38 mm granite compact top resists boiling tea urns.'],
      ['Can Gateway 260 and Campus 340 be ordered together as a plant-wide furniture package?', 'Yes. Suite IN-SUITE-01 unites Gateway 260 entrance security reception with Campus 340 dual-sided breakroom islands in matched FIN-02 or FIN-04 finishes.']
    ],
    faqsTr: [
      ['Campus 340 vardiya molalarındaki çay-kahve kuyruğunu nasıl önler?', '300–380 cm çift yönlü erişimli tezgâh, merkezi çelik LED köprü ve iki uçtaki atık şaftlarıyla personelin aynı anda iki taraftan servis almasını sağlar.'],
      ['Gateway 260 turnike, CCTV ve ziyaretçi kart sistemlerine uyumlu mu?', 'Evet. Darbe dayanımlı çelik baza ve gizli kablo şaftı üzerinden turnike, CCTV monitörleri ve ziyaretçi kayıt yazıcıları düzenli biçimde bağlanır.'],
      ['Campus 340 endüstriyel zemin yıkama makinelerine ve çay kazanı buharına dayanıklı mı?', 'Evet. 120 mm yüksekliğindeki metal yıkama ayakları gövdeyi ıslak zemin temizliğinden korurken 38 mm granit kompakt tezgâh kaynar su ve ağır kazan yüküne tam direnç gösterir.'],
      ['Fabrika girişi ve üretim mola alanı tek kampüs paketi olarak sipariş edilebilir mi?', 'Evet. IN-SUITE-01 paketiyle Gateway 260 giriş/güvenlik bankosu ve Campus 340 çift yönlü mola bankosu aynı yüzey kodunda anahtar teslim fabrika seti olarak sunulur.']
    ]
  },
  {
    key: 'malzemeler',
    route: 'malzemeler',
    enRoute: 'architectural-finishes',
    trRoute: 'mimari-yuzeyler',
    enSlug: 'architectural-finishes.html',
    trSlug: 'tr/mimari-yuzeyler.html',
    visual: 'media/finishes/FIN-04.webp',
    imgW: 1200,
    imgH: 800,
    enNav: 'Finishes',
    trNav: 'Yüzeyler',
    enTitle: 'Architectural Millwork Finishes — Walnut, Oak & Stone',
    trTitle: 'Mimari Mobilya Yüzeyleri — Ceviz, Meşe ve Traverten',
    enDesc: 'Compare FIN-01 to FIN-04 architectural finish pairs across 18 mm Grade-1 MDFLAM, 2 mm ABS edging and 38 mm HPL worktops for offices and healthcare.',
    trDesc: 'FIN-01’den FIN-04’e %100 18 mm 1. sınıf MDFLAM, 2 mm ABS kenar bandı ve 38 mm HPL tezgâh kombinasyonlarıyla kurumsal mimari mobilya yüzey kütüphanesi.',
    enH1: 'Architectural Finish Library — Four Coordinated Millwork Palettes',
    trH1: 'Mimari Yüzey Kütüphanesi — Dört Uyumlu Malzeme ve Renk Sistemi',
    enAlt: 'FIN-04 Roman Travertine and Smoked Oak architectural finish pair by POURBLOCK',
    trAlt: 'POURBLOCK FIN-04 Traverten Dokulu ve Füme Meşe mimari yüzey çifti',
    enIntro: 'Every POURBLOCK coffee station and reception desk can be specified in four coordinated architectural finish pairs: FIN-01 (Sand Matte & Natural Walnut), FIN-02 (Matte Anthracite & American Walnut), FIN-03 (Alabaster White & Nordic Oak), and FIN-04 (Roman Travertine & Smoked Oak). Using a single finish code unifies lobby reception joinery and floor coffee stations across multi-story fit-outs.',
    trIntro: 'Tüm POURBLOCK kahve köşeleri ve karşılama bankoları dört standart mimari yüzey çiftiyle üretilir: FIN-01 (Kum Beji Mat ve Doğal Ceviz), FIN-02 (Mat Antrasit ve Amerikan Ceviz), FIN-03 (Alabaster Beyaz ve İskandinav Meşe) ve FIN-04 (Traverten Dokulu ve Füme Meşe). Tek yüzey kodu seçimiyle giriş lobisi bankosu ve kat kahve istasyonları arasında tam mimari bütünlük sağlanır.',
    faqsEn: [
      ['Which finish code is recommended for medical and dental clinics?', 'FIN-03 (Alabaster White & Nordic Oak) is preferred in clinics and healthcare interiors for its sanitizer-tolerant matte white surfaces paired with calm light oak architectural slats.'],
      ['Which finish hides fingerprints best in high-traffic corporate zones?', 'FIN-01 (Sand Matte & Natural Walnut) and FIN-04 (Roman Travertine & Smoked Oak) feature low-reflectance matte and mineral-textured surfaces that minimize visible smudges under atrium spotlights.'],
      ['Why does POURBLOCK specify 18 mm MDFLAM instead of standard particleboard?', 'Dense 18 mm Grade-1 MDF core panels hold hinge screws, cam locks, and cantilevered steel brackets without crumbling under commercial daily loads, while 2 mm ABS edging seals cut edges against moisture.'],
      ['Can one finish code be applied across both reception desks and coffee stations?', 'Yes. All 14 models share identical FIN-01 through FIN-04 batch specifications so a lobby desk and pantry units across upper floors match in tone, grain direction, and 3000K LED warmth.']
    ],
    faqsTr: [
      ['Klinik, poliklinik ve diş merkezleri için hangi yüzey kodu önerilir?', 'FIN-03 (Alabaster Beyaz ve İskandinav Meşe), dezenfektan silimine uygun mat beyaz yüzeyi ve sakinleştirici açık meşe çıta dokusuyla sağlık yapılarında en çok tercih edilen kombinasyondur.'],
      ['Yoğun kullanımlı ofis ve lobi alanlarında parmak izini en az hangi yüzey belli eder?', 'FIN-01 (Kum Beji Mat ve Doğal Ceviz) ile FIN-04 (Traverten Dokulu ve Füme Meşe), düşük yansımalı mat ve mineral dokulu yüzeyleri sayesinde spot ışık altında iz görünümünü en aza indirir.'],
      ['Üretimde neden suntalam yerine %100 18 mm 1. sınıf MDFLAM kullanılır?', 'Yüksek yoğunluklu 18 mm MDF gövde; menteşe vidalarını, minifiks bağlantılarını ve çelik konsol yüklerini sarkma veya dağılma olmadan taşır, 2 mm ABS bant ise kenarları neme karşı mühürler.'],
      ['Karşılama bankosu ve kat kahve köşelerinde birebir aynı yüzey uygulanabilir mi?', 'Evet. 14 modelin tamamı aynı FIN-01–FIN-04 kartela standardını paylaştığı için giriş lobisi bankosu ile üst kat ikram üniteleri tam ton ve doku uyumunda teslim edilir.']
    ]
  },
  {
    key: 'paketler',
    route: 'paketler',
    enRoute: 'project-suites',
    trRoute: 'proje-paketleri',
    enSlug: 'project-suites.html',
    trSlug: 'tr/proje-paketleri.html',
    visual: 'media/rooms/PB-RX-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Project Suites',
    trNav: 'Proje Paketleri',
    enTitle: 'Turnkey Office & Clinic Furniture Project Suites',
    trTitle: 'Ofis, Klinik ve Lobi Kurumsal Mobilya Proje Paketleri',
    enDesc: 'Coordinated multi-unit architectural furniture suites pairing reception desks and office coffee stations in unified finishes for clinics and offices.',
    trDesc: 'Karşılama bankoları ile ofis kahve köşelerini aynı yüzey kodunda eşleştiren klinik, genel merkez, showroom ve kampüs kurumsal mobilya proje paketleri.',
    enH1: 'Coordinated Commercial Project Suites for Offices, Clinics & Lobbies',
    trH1: 'Ofis, Klinik ve Genel Merkezler İçin Eşleştirilmiş Proje Paketleri',
    enAlt: 'Cantilever reception desk and coordinated corporate millwork suite by POURBLOCK',
    trAlt: 'POURBLOCK kurumsal lobi karşılama bankosu ve eşleştirilmiş ofis proje paketi',
    enIntro: 'POURBLOCK Project Suites pair matching reception desks and refreshment stations under a single finish specification for turnkey commercial fit-outs: executive headquarters lobbies, dental and medical clinics, law firms, multi-floor corporate offices, automotive showrooms, and factory campuses. Individual unit widths and quantities remain fully editable after adding a suite to the quote list.',
    trIntro: 'POURBLOCK Proje Paketleri; genel merkez lobileri, diş ve tıp klinikleri, hukuk ofisleri, çok katlı plazalar, showroomlar ve üretim kampüsleri için birbiriyle uyumlu karşılama bankosu ve kahve istasyonlarını tek yüzey kodunda birleştirir. Paket teklif listesine eklendikten sonra her modülün genişliği (S/M/L), yüzeyi ve adedi ayrı ayrı düzenlenebilir.',
    faqsEn: [
      ['Can individual model widths and quantities be customized inside a Project Suite?', 'Yes. Adding any of the 6 project suites populates the quote list with individual line items so architects and buyers can adjust widths (S/M/L), finishes, quantities, or per-branch logos independently.'],
      ['Which suite fits a medical, dental, or aesthetic clinic fit-out?', 'The Clinic Patient Welcome & Hygiene Suite pairs Clinica Pure (PB-RX-02) seated/standing reception with Zenith (PB-TP-03) enclosed clinical refreshment cabinetry in FIN-03 Alabaster White & Nordic Oak.'],
      ['Which suite is designed for corporate headquarters and multi-floor offices?', 'Executive Lobby pairs Cantilever (PB-RX-01) with Monolith (PB-RX-05) or Atrium (PB-IS-01), while Multi-Floor Corporate Refreshment combines Nova Portal (PB-TP-01) with compact Coffee Point (PB-KS-01) satellites.'],
      ['How are multi-unit project suites priced and delivered?', 'Multi-unit suites are quoted per confirmed bill of quantities, finish code, corporate signage scope, building freight elevator dimensions, and installation city.']
    ],
    faqsTr: [
      ['Proje paketi içindeki ürünlerin ölçüleri ve adetleri sonradan değiştirilebilir mi?', 'Evet. Altı hazır paketten biri teklif listesine eklendiğinde her ürün ayrı satır olarak açılır; genişlik (S/M/L), yüzey kodu, adet ve şube logosu satır bazında özelleştirilebilir.'],
      ['Poliklinik, diş kliniği ve estetik merkezleri için hangi paket uygundur?', 'Klinik paketi; oturarak hasta kaydı sunan Clinica Pure (PB-RX-02) banko ile tam kapalı hijyenik Zenith (PB-TP-03) ikram ünitesini FIN-03 Alabaster Beyaz ve İskandinav Meşe yüzeyde birleştirir.'],
      ['Çok katlı genel merkez ve plaza ofisleri için hangi paketler önerilir?', 'Giriş lobisinde Cantilever (PB-RX-01) veya Dual Plaza (PB-RX-06), çalışma katlarında ise ana mutfak nişinde Nova Portal (PB-TP-01) ile kompakt kat noktalarında Coffee Point (PB-KS-01) eşleşmesi tercih edilir.'],
      ['Çoklu ünite proje paketlerinde fiyatlandırma ve sevkiyat nasıl planlanır?', 'Proje paketleri; toplam modül adedi, seçilen yüzey kodu, logo uygulaması, bina yük asansörü ölçüleri ve teslimat şehrine göre özel proje teklifi olarak fiyatlandırılır.']
    ]
  },
  {
    key: 'bayi-portali',
    route: 'bayi-portali',
    enRoute: 'trade-and-cad-library',
    trRoute: 'mimar-ve-bayi-kutuphanesi',
    enSlug: 'trade-and-cad-library.html',
    trSlug: 'tr/mimar-ve-bayi-kutuphanesi.html',
    visual: 'media/rooms/PB-TP-01_2.webp',
    imgW: 1920,
    imgH: 1080,
    enNav: 'Trade & CAD',
    trNav: 'Mimar & CAD',
    enTitle: 'Architect & Specifier CAD Library — 1:1 DXF & Specs',
    trTitle: 'Mimar ve Bayi Kütüphanesi — 1:1 CAD DXF ve Şartname',
    enDesc: 'Download 42 1:1 mm AutoCAD DXF blocks, 126 orthographic SVG elevations and 336 printable A4 specification sheets for all 14 POURBLOCK millwork models.',
    trDesc: '14 POURBLOCK mimari mobilya modeli için 42 adet 1:1 mm AutoCAD DXF çizimi, 126 adet SVG görünüş ve 336 adet A4 teknik şartname föyü indirme merkezi.',
    enH1: 'Architect, Interior Designer & Trade Specification CAD Library',
    trH1: 'Mimar, İç Mimar ve Proje Paydaşları İçin 1:1 CAD & Şartname Kütüphanesi',
    enAlt: 'Nova Portal architectural interior and CAD specification package by POURBLOCK',
    trAlt: 'Nova Portal mimari uygulama ve POURBLOCK 1:1 CAD teknik şartname paketi',
    enIntro: 'POURBLOCK provides open, registration-free technical documentation for architects, interior designers, MEP engineers, and fit-out contractors: 60 true-scale 1:1 millimeter AutoCAD R2000 DXF files (20 models × 3 widths), 180 orthographic SVG views (front elevation, side section, plan), and 480 single-page printable A4 specification sheets across all four finishes.',
    trIntro: 'POURBLOCK; mimarlar, iç mimarlar, mekanik-elektrik proje müellifleri ve uygulama yüklenicileri için üyelik gerektirmeyen açık teknik arşiv sunar: 20 modelin 3 genişliği için 60 adet gerçek 1:1 milimetre ölçekli AutoCAD R2000 DXF çizimi, 180 adet ortografik SVG görünüş (ön, yan, plan) ve 4 yüzey için 480 adet tek sayfa A4 teknik şartname föyü.',
    faqsEn: [
      ['What layer structure and scale are used in POURBLOCK DXF CAD files?', 'All 42 DXF files are authored in AutoCAD R2000 ASCII format at 1:1 millimeter scale ($INSUNITS = 4) with separated layers for outer geometry, recessed LED channels, appliance clearances, and dimensions.'],
      ['Do architects need to register an account to download CAD drawings or A4 sheets?', 'No. All DXF files, orthographic SVGs, and 336 printable A4 data sheets are directly accessible without paywalls or mandatory registration so specifiers can place blocks straight into tender drawings.'],
      ['How do interior design studios submit multi-item tender or trade enquiries?', 'Design practices can assemble multi-model schedules in the quote builder or submit practice and project requirements directly through the Trade Enquiry form on this page.'],
      ['What MEP site checks should be verified before workshop fabrication?', 'Confirm finished floor-to-ceiling height, corridor and freight elevator clear widths, dedicated 230V grounded circuits for coffee appliances, and floor cable box coordinates under reception desks.']
    ],
    faqsTr: [
      ['POURBLOCK DXF CAD çizimleri hangi ölçek ve katman yapısında hazırlanmıştır?', '42 DXF dosyasının tamamı AutoCAD R2000 ASCII standardında, 1:1 milimetre ölçeğinde ($INSUNITS = 4); dış kontur, LED kanalı, cihaz boşluğu ve ölçü katmanları ayrıştırılmış olarak üretilmiştir.'],
      ['CAD çizimlerini veya A4 şartname föylerini indirmek için üyelik gerekir mi?', 'Hayır. Tüm DXF çizimleri, ön/yan/plan SVG dosyaları ve 336 adet A4 teknik şartname föyü herhangi bir kayıt duvarı olmadan doğrudan indirilip ihale ve yerleşim paftalarına eklenebilir.'],
      ['Mimarlık ofisleri ve kurumsal bayiler toplu proje talebini nasıl iletebilir?', 'Mimarlık ofisleri ve yükleniciler teklif sepetinde çoklu ürün listesi oluşturabilir veya bu sayfadaki iş birliği formu üzerinden proje kapsamını doğrudan POURBLOCK ekibine iletebilir.'],
      ['İmalat onayı öncesinde şantiyede hangi teknik kontroller yapılmalıdır?', 'Bitmiş tavan yüksekliği, bina giriş/yük asansörü geçiş ölçüleri, kahve cihazları için müstakil 230V topraklı hatlar ve karşılama bankosu altı zemin buat koordinatları imalat öncesi teyit edilmelidir.']
    ]
  }
];

function buildHubStatic(hub, { en, domain, base, DATA, STUDIO, ASSETS, names, modelName, displayOrder, orgNode, websiteNode, escXml, identity }) {
  const P = DATA.PRODUCTS, F = Object.values(DATA.FINISHES), B = DATA.BUNDLES;
  const url = domain + (en ? hub.enSlug : hub.trSlug);
  const homeUrl = domain + (en ? '' : 'tr/');
  const otherHref = en ? hub.trSlug : '../' + hub.enSlug;
  const hubNav = HUBS.map(h => {
    const href = en ? h.enSlug : h.trSlug.slice(3);
    const label = en ? h.enNav : h.trNav;
    return h.key === hub.key ? `<strong>${escXml(label)}</strong>` : `<a href="${href}">${escXml(label)}</a>`;
  }).join(' · ');

  let bodyHtml = '';
  let listItems = [];
  const imgSeen = new Set();
  let extraImages = [];
  const pushImg = (rel, titleTxt) => {
    const loc = domain + rel;
    if (!imgSeen.has(loc)) {
      imgSeen.add(loc);
      extraImages.push({ loc, title: titleTxt });
    }
  };
  pushImg(hub.visual, (en ? hub.enTitle : hub.trTitle) + ' — POURBLOCK');

  const pFile = p => (en ? p.enSlug : p.trSlug) + '.html';
  const catHubMap = {
    kahve: ['coffee', '8 Commercial Coffee Station Models', '8 Kurumsal Kahve Köşesi Modeli'],
    bankolar: ['reception', '6 Architectural Reception Desk Models', '6 Mimari Karşılama Bankosu Modeli'],
    'self-servis-servanti': ['condiment', 'Cafe Condiment & Waste Station Models', 'Cafeler İçin Self Servis Servantı Modelleri'],
    'garson-servanti': ['waiter', 'Restaurant Waiter & Service Station Models', 'Restaurantlar İçin Garson Servantı Modelleri'],
    'kahve-servis-bankosu': ['bar', 'Cafe Coffee Bar & Service Counter Models', 'Cafeler İçin Kahve Servis Bankosu Modelleri'],
    'ilac-kongre': ['pharma', 'Pharma, Medical & Congress Models', 'İlaç, Medikal & Kongre/Fuar Modelleri'],
    'saglik-turizmi': ['clinic-vip', 'Health Tourism Clinic Models', 'Sağlık Turizmi Klinikleri Modelleri'],
    'gayrimenkul-satis': ['realestate', 'Real Estate & Sales Office Models', 'Gayrimenkul & Satış Ofisi Modelleri'],
    'otomotiv-havacilik': ['automotive', 'Automotive, Yacht & Aviation Models', 'Otomotiv, Yat & Havacılık Modelleri'],
    'otel-kongre': ['hotel', '5-Star Hotel & Congress Models', '5 Yıldızlı Otel & Kongre Modelleri'],
    'finans-plaza': ['finance', 'Finance, Law, Tech & Plaza Models', 'Finans, Hukuk, Teknoloji & Plaza Modelleri'],
    'otomat-distrib': ['vending-pro', 'Coffee Machine & Vending Kiosk Models', 'Kahve Makinesi & Otomat Kabini Modelleri'],
    'fabrika-osb': ['campus', 'Factory (OSB) & R&D Campus Models', 'Büyük Fabrika (OSB) & Ar-Ge Modelleri']
  };

  const ed = SECTOR_EDITORIAL[hub.key];
  const renderTrustAndEditorial = (edObj, suiteBundle) => {
    const pillars = en ? TRUST_PILLARS.en : TRUST_PILLARS.tr;
    const chapters = en ? edObj.chaptersEn : edObj.chaptersTr;
    const trustHtml = `<section class="pbTrustBand" aria-label="${en ? 'Institutional Manufacturing Standards' : 'Kurumsal Üretim ve Güven Standartları'}">`
      + `<div class="pbSecHead"><span class="eyebrow">POURBLOCK · ${en ? 'MANUFACTURING & QUALITY ASSURANCE' : 'ÜRETİM GÜVENCESİ VE KALİTE STANDARTLARI'}</span>`
      + `<h2>${en ? 'Architectural Engineering Built for Commercial Longevity' : 'Kurumsal Güven Veren Malzeme ve Mühendislik Disiplini'}</h2></div>`
      + `<div class="pbTrustGrid">${pillars.map(pl => `<article class="pbTrustCard"><span class="code">${escXml(pl.num + ' · ' + pl.tag)}</span><h3>${escXml(pl.title)}</h3><p>${escXml(pl.desc)}</p></article>`).join('')}</div></section>`;
    const chapHtml = `<section class="pbEditorialWrap"><div class="pbSecHead"><span class="eyebrow">${escXml(en ? edObj.badgeEn : edObj.badgeTr)}</span>`
      + `<h2>${en ? 'Sector Architecture, Material Specification & Procurement Guide' : 'Sektörel Mimari Planlama, Malzeme Kalitesi ve Kurumsal Satın Alma Rehberi'}</h2>`
      + `<p class="pbEditorialLead">${escXml(en ? edObj.leadEn : edObj.leadTr)}</p></div>`
      + `<div class="pbChapterList">${chapters.map(ch => `<article class="pbChapter"><div class="pbChapterMeta"><span class="eyebrow">${escXml(ch.eyebrow)}</span><h3>${escXml(ch.title)}</h3></div><div class="pbChapterBody">${ch.paras.map(pr => `<p>${escXml(pr)}</p>`).join('')}</div></article>`).join('')}</div></section>`;
    let suiteHtml = '';
    if (suiteBundle) {
      const sLinks = suiteBundle.items.map(it => {
        const idx = P.findIndex(x => x.sku === it.sku);
        return `${it.qty} × <a href="${pFile(P[idx])}">${escXml(modelName(idx, en))} (${it.sku})</a>`;
      }).join(' + ');
      suiteHtml = `<section class="pbSuiteCallout"><div><span class="eyebrow">${escXml(suiteBundle.code)} · ${suiteBundle.finish}</span>`
        + `<h3>${escXml(en ? suiteBundle.enTitle : suiteBundle.trTitle)}</h3>`
        + `<p>${escXml(en ? suiteBundle.enDesc : suiteBundle.trDesc)}</p>`
        + `<p class="pbSuiteItems">${sLinks}</p></div>`
        + `<a class="primary" href="${en ? 'project-suites.html' : 'proje-paketleri.html'}">${en ? 'Explore Project Suites' : 'Proje Paketini İncele'} →</a></section>`;
    }
    return trustHtml + chapHtml + suiteHtml;
  };

  const renderSectorRibbon = activeKey => {
    const secMaster = HUBS.find(h => h.key === 'sektorler');
    const allHref = en ? secMaster.enSlug : secMaster.trSlug.slice(3);
    const allActive = activeKey === 'sektorler';
    const items = SECTOR_KEYS.map((sk, idx) => {
      const sh = HUBS.find(h => h.key === sk);
      const shHref = en ? sh.enSlug : sh.trSlug.slice(3);
      const isAct = activeKey === sk;
      return `<a class="pbSecPill${isAct ? ' is-active' : ''}" href="${shHref}"${isAct ? ' aria-current="page"' : ''}><span>${String(idx + 1).padStart(2, '0')}</span>${escXml(en ? sh.enNav : sh.trNav)}</a>`;
    }).join('');
    return `<section class="pbBottomSectors" aria-label="${en ? 'All Commercial Sectors' : 'Tüm Ticari Sektörler'}"><div class="pbBottomSectorsHead"><h2>${en ? 'All Commercial Sector Pages' : 'Tüm Ticari Sektör Sayfaları'}</h2><span class="code">11 ${en ? 'SECTORS · DEDICATED PAGES' : 'SEKTÖR · AYRI ŞARTNAME'}</span></div><div class="pbSectorRibbon">`
      + `<a class="pbSecPill pbSecPillAll${allActive ? ' is-active' : ''}" href="${allHref}"${allActive ? ' aria-current="page"' : ''}>${en ? 'All 11 Sectors' : 'Tüm Sektörler (11)'}</a>${items}</div></section>`;
  };

  if (hub.key === 'sektorler') {
    const sectorHubs = SECTOR_KEYS.map(sk => HUBS.find(h => h.key === sk));
    listItems = sectorHubs.map((sh, pos) => ({
      '@type': 'ListItem',
      position: pos + 1,
      name: en ? sh.enTitle : sh.trTitle,
      url: domain + (en ? sh.enSlug : sh.trSlug),
      image: domain + sh.visual
    }));
    const secCards = sectorHubs.map((sh, idx) => {
      const [cName] = catHubMap[sh.key];
      const mIndices = displayOrder.filter(i => P[i].category === cName);
      const shHref = en ? sh.enSlug : sh.trSlug.slice(3);
      pushImg(sh.visual, `${en ? sh.enTitle : sh.trTitle} | POURBLOCK`);
      const modelChips = mIndices.map(i => {
        const p = P[i];
        return `<a href="${pFile(p)}">${escXml(modelName(i, en))} (${p.sku} · ${p.sizes.join('/')} cm)</a>`;
      }).join(' · ');
      return `<article class="pbSectorDirCard"><a class="pbSectorDirMedia" href="${shHref}"><img src="${base}${sh.visual}" width="1920" height="1080" loading="${idx < 2 ? 'eager' : 'lazy'}" alt="${escXml(en ? sh.enAlt : sh.trAlt)}"></a>`
        + `<div class="pbSectorDirBody"><span class="code">${en ? 'SECTOR' : 'SEKTÖR'} ${String(idx + 1).padStart(2, '0')} / 11</span>`
        + `<h3><a href="${shHref}">${escXml(en ? sh.enNav : sh.trNav)}</a></h3>`
        + `<p>${escXml(en ? sh.enDesc : sh.trDesc)}</p>`
        + `<div class="pbSectorDirModels">${modelChips}</div>`
        + `<a class="dark pbSectorDirBtn" href="${shHref}">${en ? 'Open Dedicated Sector Page' : 'Sektör Sayfasını İncele'} →</a></div></article>`;
    }).join('');
    const masterRows = sectorHubs.flatMap(sh => {
      const [cName] = catHubMap[sh.key];
      const shHref = en ? sh.enSlug : sh.trSlug.slice(3);
      return displayOrder.filter(i => P[i].category === cName).map(i => {
        const p = P[i], mW = p.sizes[1];
        return `<tr><td><a href="${shHref}">${escXml(en ? sh.enNav : sh.trNav)}</a></td><td class="nowrap"><a href="${pFile(p)}"><strong>${escXml(modelName(i, en))}</strong></a></td><td class="nowrap">${p.sku}</td><td>${p.sizes.join(' / ')} cm</td><td class="nowrap">${p.d} × ${p.h} cm</td><td class="nowrap">${p.defaultFinish}</td><td class="nowrap"><a href="${base}technical/dxf/${p.sku}-${mW}cm.dxf">1:1 DXF</a></td></tr>`;
      });
    }).join('');
    bodyHtml = `<h2>${en ? '11 Dedicated Commercial Sector Pages & Product Visuals' : '11 Ayrı Ticari Sektör Sayfası ve Ürün Çözümleri'}</h2>`
      + `<div class="pbSectorDirGrid">${secCards}</div>`
      + renderTrustAndEditorial(ed, null)
      + `<h2>${en ? '22 Sector-Engineered Models — Master Dimensional Matrix' : '11 Sektör ve 22 Model — Karşılaştırmalı Teknik Ölçü Cetveli'}</h2>`
      + `<div class="table-wrap"><table><thead><tr><th>${en ? 'Sector Page' : 'Sektör Sayfası'}</th><th>Model</th><th>SKU</th><th>${en ? 'Widths (S / M / L)' : 'Genişlik (S / M / L)'}</th><th>${en ? 'D × H' : 'D × Y'}</th><th>${en ? 'Finish' : 'Yüzey'}</th><th>CAD</th></tr></thead><tbody>${masterRows}</tbody></table></div>`
      + renderSectorRibbon('sektorler');
  } else if (catHubMap[hub.key]) {
    const [catName, enHeading, trHeading] = catHubMap[hub.key];
    const indices = displayOrder.filter(i => P[i].category === catName);
    listItems = indices.map((i, pos) => {
      const p = P[i], fName = pFile(p);
      const fImg = STUDIO[[i, F.findIndex(x => x.code === p.defaultFinish), 1].join('-')][0];
      return { '@type': 'ListItem', position: pos + 1, name: modelName(i, en) + ' — ' + names[i][en ? 2 : 1], url: homeUrl + fName, image: domain + fImg };
    });
    const rows = indices.map(i => {
      const p = P[i], u = pFile(p), mW = p.sizes[1];
      return `<tr><td><a href="${u}"><strong>${escXml(modelName(i, en))}</strong></a></td><td class="nowrap">${p.sku}</td><td>${escXml(names[i][en ? 2 : 1])}</td><td>${p.sizes.join(' / ')} cm</td><td class="nowrap">${p.d} × ${p.h} cm</td><td>${escXml(en ? p.carcassEN : p.carcassTR)}</td><td class="nowrap">${p.defaultFinish}</td><td class="nowrap"><a href="${base}technical/dxf/${p.sku}-${mW}cm.dxf">1:1 DXF</a></td></tr>`;
    }).join('');
    if (ed) {
      const prodCardsHtml = indices.map((i, k) => {
        const p = P[i], u = pFile(p), mName = modelName(i, en), sub = names[i][en ? 2 : 1], mW = p.sizes[1];
        const fIdx = F.findIndex(x => x.code === p.defaultFinish);
        const studioRel = STUDIO[[i, fIdx, 1].join('-')][0];
        const roomRel = ASSETS[p.sku + '_2'];
        pushImg(studioRel, `${mName} (${p.sku}) — ${sub} | POURBLOCK`);
        pushImg(roomRel, `${mName} (${p.sku}) — ${en ? 'Architectural interior reference' : 'Mimari mekân uygulaması'} | POURBLOCK`);
        return `<article class="pbStaticProdCard">`
          + `<div class="pbStaticProdHead"><span class="code">${p.sku} · ${p.defaultFinish}</span><span>${p.sizes.join(' / ')} × ${p.d} × ${p.h} cm</span></div>`
          + `<a class="pbStaticStudioFrame" href="${u}"><img src="${base}${studioRel}" width="1536" height="864" loading="${k === 0 ? 'eager' : 'lazy'}" alt="${escXml(mName + ' — ' + sub + ' (' + p.sku + ')')}"></a>`
          + `<h3><a href="${u}">${escXml(mName)} — ${escXml(sub)}</a></h3>`
          + `<p>${escXml(en ? p.enDesc : p.trDesc)}</p>`
          + `<figure class="pbStaticRoomFrame"><img src="${base}${roomRel}" width="1920" height="1080" loading="lazy" alt="${escXml(mName + ' — ' + (en ? p.sectorContextEN : p.sectorContextTR))}"><figcaption>${escXml(en ? p.sectorContextEN : p.sectorContextTR)}</figcaption></figure>`
          + `<div class="pbStaticProdLinks"><a class="dark" href="${u}">${en ? 'Configure & View Model' : 'Ürünü ve Ölçüleri İncele'} →</a><a class="light" href="${base}technical/dxf/${p.sku}-${mW}cm.dxf">1:1 DXF ↓</a><a class="light" href="${base}technical/sheets/${en ? 'en' : 'tr'}-${p.sku}-${mW}cm-${p.defaultFinish}.html">A4 ${en ? 'Spec' : 'Şartname'} ↗</a></div>`
          + `</article>`;
      }).join('');
      const suiteBundle = B.find(b => b.category === catName) || null;
      bodyHtml = `<h2>${en ? enHeading : trHeading}</h2>`
        + `<div class="pbStaticProdGrid">${prodCardsHtml}</div>`
        + renderTrustAndEditorial(ed, suiteBundle)
        + `<h2>${en ? 'Comparative Engineering & CAD Specification Matrix' : 'Karşılaştırmalı Teknik Ölçü, Karkas ve CAD Şartname Tablosu'}</h2>`
        + `<div class="table-wrap"><table><thead><tr><th>Model</th><th>SKU</th><th>${en ? 'Architectural Role' : 'Mimari Kurgusu'}</th><th>${en ? 'Widths S/M/L' : 'Genişlik S/M/L'}</th><th>${en ? 'D × H' : 'D × Y'}</th><th>${en ? 'Carcass & Structure' : 'Karkas ve Gövde Standardı'}</th><th>${en ? 'Finish' : 'Yüzey'}</th><th>CAD</th></tr></thead><tbody>${rows}</tbody></table></div>`
        + renderSectorRibbon(hub.key);
    } else {
      const simpleRows = indices.map(i => {
        const p = P[i], u = pFile(p);
        return `<tr><td><a href="${u}">${escXml(modelName(i, en))}</a></td><td>${p.sku}</td><td>${escXml(names[i][en ? 2 : 1])}</td><td>${p.sizes.join(' / ')} cm</td><td>${p.d} × ${p.h} cm</td><td>${p.defaultFinish}</td></tr>`;
      }).join('');
      bodyHtml = `<h2>${en ? enHeading : trHeading}</h2>`
        + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>Model</th><th>SKU</th><th>${en ? 'Configuration & Role' : 'Mimari Kurgusu'}</th><th>${en ? 'Widths (S / M / L)' : 'Genişlik (S / M / L)'}</th><th>${en ? 'D × H' : 'D × Y'}</th><th>${en ? 'Default' : 'Yüzey'}</th></tr></thead><tbody>${simpleRows}</tbody></table></div>`;
    }
  } else if (hub.key === 'malzemeler') {
    extraImages = F.map(f => ({
      loc: domain + ASSETS[f.code],
      title: `${f.code} — ${en ? f.en : f.tr} | POURBLOCK`
    }));
    listItems = displayOrder.slice(0, 8).map((i, pos) => {
      const p = P[i], fName = pFile(p);
      const fImg = STUDIO[[i, F.findIndex(x => x.code === p.defaultFinish), 1].join('-')][0];
      return { '@type': 'ListItem', position: pos + 1, name: modelName(i, en), url: homeUrl + fName, image: domain + fImg };
    });
    const fRows = F.map(f => {
      const modelsUsing = displayOrder.filter(i => P[i].defaultFinish === f.code).map(i => `<a href="${pFile(P[i])}">${escXml(modelName(i, en))}</a>`).join(', ');
      return `<tr><td><strong>${f.code}</strong></td><td>${escXml(en ? f.en : f.tr)}</td><td>${en ? '18 mm Grade-1 MDFLAM + 2 mm ABS + 38 mm HPL' : '%100 18 mm 1. Sınıf MDFLAM + 2 mm ABS + 38 mm HPL'}</td><td>${modelsUsing}</td></tr>`;
    }).join('');
    bodyHtml = `<h2>${en ? 'FIN-01 to FIN-04 Architectural Material Matrix' : 'FIN-01 – FIN-04 Mimari Yüzey ve Karkas Matrisi'}</h2>`
      + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>${en ? 'Code' : 'Kod'}</th><th>${en ? 'Finish Combination' : 'Yüzey Kombinasyonu'}</th><th>${en ? 'Core Specification' : 'Gövde ve Tezgâh Standardı'}</th><th>${en ? 'Default On Models' : 'Varsayılan Modeller'}</th></tr></thead><tbody>${fRows}</tbody></table></div>`;
  } else if (hub.key === 'paketler') {
    listItems = displayOrder.slice(0, 8).map((i, pos) => {
      const p = P[i], fName = pFile(p);
      const fImg = STUDIO[[i, F.findIndex(x => x.code === p.defaultFinish), 1].join('-')][0];
      return { '@type': 'ListItem', position: pos + 1, name: modelName(i, en), url: homeUrl + fName, image: domain + fImg };
    });
    const bRows = B.map(b => {
      const itemsHtml = b.items.map(it => {
        const idx = P.findIndex(x => x.sku === it.sku);
        return `${it.qty} × <a href="${pFile(P[idx])}">${escXml(modelName(idx, en))}</a> (${it.sku})`;
      }).join(' + ');
      return `<tr><td><strong>${escXml(b.code.split(' ')[0])}</strong></td><td>${escXml(en ? b.enTitle : b.trTitle)}</td><td>${b.finish}</td><td>${itemsHtml}</td><td>${escXml(en ? b.enDesc : b.trDesc)}</td></tr>`;
    }).join('');
    bodyHtml = `<h2>${en ? 'Turnkey Commercial Furniture Suites' : 'Kurumsal Anahtar Teslim Proje Paketleri'}</h2>`
      + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>${en ? 'Suite' : 'Paket'}</th><th>${en ? 'Program' : 'Kapsam'}</th><th>${en ? 'Finish' : 'Yüzey'}</th><th>${en ? 'Included Models' : 'Paketteki Modeller'}</th><th>${en ? 'Architectural Focus' : 'Mimari Odak'}</th></tr></thead><tbody>${bRows}</tbody></table></div>`;
  } else {
    listItems = [displayOrder[0], displayOrder[5], displayOrder[8], displayOrder[9]].map((i, pos) => {
      const p = P[i], fName = pFile(p);
      const fImg = STUDIO[[i, F.findIndex(x => x.code === p.defaultFinish), 1].join('-')][0];
      return { '@type': 'ListItem', position: pos + 1, name: modelName(i, en) + ' (' + p.sku + ')', url: homeUrl + fName, image: domain + fImg };
    });
    const cadRows = displayOrder.map(i => {
      const p = P[i], u = pFile(p), mW = p.sizes[1];
      return `<tr><td><a href="${u}">${escXml(modelName(i, en))}</a></td><td>${p.sku}</td><td>${p.sizes.map(w => w * 10).join('/')}</td><td>${p.d * 10}×${p.h * 10}</td><td><a href="${base}technical/dxf/${p.sku}-${mW}cm.dxf">${mW}cm DXF</a></td></tr>`;
    }).join('');
    bodyHtml = `<h2>${en ? '1:1 Millimeter AutoCAD DXF & Specification Schedule (36 Models)' : '1:1 Milimetre AutoCAD DXF ve Teknik Şartname Cetveli (36 Model)'}</h2>`
      + `<p><a href="${base}technical/index.html">${en ? 'Open Complete Technical Archive (108 DXF + 324 SVG + 864 A4 Sheets) →' : 'Tam Teknik Arşivi Aç (108 DXF + 324 SVG + 864 A4 Föy) →'}</a></p>`
      + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>Model</th><th>SKU</th><th>${en ? 'S/M/L (mm)' : 'S/M/L (mm)'}</th><th>${en ? 'D×H (mm)' : 'D×Y (mm)'}</th><th>CAD DXF</th></tr></thead><tbody>${cadRows}</tbody></table></div>`;
  }

  const faqs = en ? hub.faqsEn : hub.faqsTr;
  const faqHtml = `<section class="storyPart"><h2>${en ? 'Technical & Procurement FAQ' : 'Teknik ve Satın Alma Sıkça Sorulan Sorular'}</h2><dl>${faqs.map(([q, a]) => `<div><dt>${escXml(q)}</dt><dd>${escXml(a)}</dd></div>`).join('')}</dl></section>`;

  const bcItems = SECTOR_KEYS.includes(hub.key)
    ? [
        { '@type': 'ListItem', position: 1, name: 'POURBLOCK', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: en ? 'Sectors' : 'Sektörler', item: domain + (en ? 'sectors.html' : 'tr/sektorler.html') },
        { '@type': 'ListItem', position: 3, name: en ? hub.enNav : hub.trNav, item: url }
      ]
    : [
        { '@type': 'ListItem', position: 1, name: 'POURBLOCK', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: en ? hub.enNav : hub.trNav, item: url }
      ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(en),
      websiteNode,
      {
        '@type': 'CollectionPage',
        '@id': url + '#collection',
        url,
        name: (en ? hub.enTitle : hub.trTitle) + ' | POURBLOCK',
        description: en ? hub.enDesc : hub.trDesc,
        inLanguage: en ? 'en' : 'tr',
        isPartOf: { '@id': domain + '#website' },
        author: { '@id': domain + '#founder' },
        reviewedBy: { '@id': domain + '#founder' },
        lastReviewed: '2026-12-26',
        publisher: { '@id': domain + '#organization' },
        primaryImageOfPage: domain + hub.visual,
        mainEntity: { '@type': 'ItemList', itemListElement: listItems }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: bcItems
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    ]
  };

  const html = `<p class="logo">${identity}</p>`
    + `<p><a href="index.html">← POURBLOCK</a> · ${hubNav} · <a href="${otherHref}">${en ? 'Turkish (TR)' : 'English (EN)'}</a></p>`
    + `<h1>${escXml(en ? hub.enH1 : hub.trH1)}</h1>`
    + `<img src="${base}${hub.visual}" width="${hub.imgW}" height="${hub.imgH}" loading="eager" fetchpriority="high" alt="${escXml(en ? hub.enAlt : hub.trAlt)}">`
    + `<p>${escXml(en ? hub.enIntro : hub.trIntro)}</p>`
    + `<p class="fine">${en ? 'Engineering &amp; Specification Review:' : 'Mühendislik ve Şartname İncelemesi:'} <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (${en ? 'Founder · LinkedIn ↗' : 'Kurucu · LinkedIn ↗'})</a></p>`
    + bodyHtml
    + faqHtml
    + `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;

  return { html, extraImages };
}

module.exports = { HUBS, buildHubStatic };
