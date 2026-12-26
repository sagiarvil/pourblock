// Generates 5 English + 5 Turkish static canonical commercial hub pages (< 14KB first-packet HTML)
// with answer-first specification tables, 100% visible B2B FAQ + FAQPage JSON-LD, and CollectionPage schema.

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
  let extraImages = [{ loc: domain + hub.visual, title: (en ? hub.enTitle : hub.trTitle) + ' — POURBLOCK' }];

  const pFile = p => (en ? p.enSlug : p.trSlug) + '.html';
  const catHubMap = {
    kahve: ['coffee', '8 Commercial Coffee Station Models', '8 Kurumsal Kahve Köşesi Modeli'],
    bankolar: ['reception', '6 Architectural Reception Desk Models', '6 Mimari Karşılama Bankosu Modeli'],
    'self-servis-servanti': ['condiment', 'Cafe Condiment & Waste Station Models', 'Cafeler İçin Self Servis Servantı Modelleri'],
    'garson-servanti': ['waiter', 'Restaurant Waiter & Service Station Models', 'Restaurantlar İçin Garson Servantı Modelleri'],
    'kahve-servis-bankosu': ['bar', 'Cafe Coffee Bar & Service Counter Models', 'Cafeler İçin Kahve Servis Bankosu Modelleri']
  };
  if (catHubMap[hub.key]) {
    const [catName, enHeading, trHeading] = catHubMap[hub.key];
    const indices = displayOrder.filter(i => P[i].category === catName);
    listItems = indices.map((i, pos) => {
      const p = P[i], fName = pFile(p);
      const fImg = STUDIO[[i, F.findIndex(x => x.code === p.defaultFinish), 1].join('-')][0];
      return { '@type': 'ListItem', position: pos + 1, name: modelName(i, en) + ' — ' + names[i][en ? 2 : 1], url: homeUrl + fName, image: domain + fImg };
    });
    const rows = indices.map(i => {
      const p = P[i], u = pFile(p);
      return `<tr><td><a href="${u}">${escXml(modelName(i, en))}</a></td><td>${p.sku}</td><td>${escXml(names[i][en ? 2 : 1])}</td><td>${p.sizes.join(' / ')} cm</td><td>${p.d} × ${p.h} cm</td><td>${p.defaultFinish}</td></tr>`;
    }).join('');
    bodyHtml = `<h2>${en ? enHeading : trHeading}</h2>`
      + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>Model</th><th>SKU</th><th>${en ? 'Configuration & Role' : 'Mimari Kurgusu'}</th><th>${en ? 'Widths (S / M / L)' : 'Genişlik (S / M / L)'}</th><th>${en ? 'D × H' : 'D × Y'}</th><th>${en ? 'Default' : 'Yüzey'}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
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
    bodyHtml = `<h2>${en ? '6 Turnkey Commercial Furniture Suites' : '6 Kurumsal Anahtar Teslim Proje Paketi'}</h2>`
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
    bodyHtml = `<h2>${en ? '1:1 Millimeter AutoCAD DXF & Specification Schedule (20 Models)' : '1:1 Milimetre AutoCAD DXF ve Teknik Şartname Cetveli (20 Model)'}</h2>`
      + `<p><a href="${base}technical/index.html">${en ? 'Open Complete 720-File Technical Archive (60 DXF + 180 SVG + 480 A4 Sheets) →' : '720 Dosyalık Tam Teknik Arşivi Aç (60 DXF + 180 SVG + 480 A4 Föy) →'}</a></p>`
      + `<div class="table-wrap" style="overflow-x:auto"><table><thead><tr><th>Model</th><th>SKU</th><th>${en ? 'S/M/L (mm)' : 'S/M/L (mm)'}</th><th>${en ? 'D×H (mm)' : 'D×Y (mm)'}</th><th>CAD DXF</th></tr></thead><tbody>${cadRows}</tbody></table></div>`;
  }

  const faqs = en ? hub.faqsEn : hub.faqsTr;
  const faqHtml = `<section class="storyPart"><h2>${en ? 'Technical & Procurement FAQ' : 'Teknik ve Satın Alma Sıkça Sorulan Sorular'}</h2><dl>${faqs.map(([q, a]) => `<div><dt>${escXml(q)}</dt><dd>${escXml(a)}</dd></div>`).join('')}</dl></section>`;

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
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'POURBLOCK', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: en ? hub.enNav : hub.trNav, item: url }
        ]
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
