# ENTERPRISE GEO / AEO / LLMO & `llms.txt` Otorite Anayasası (`v2.1`)

> **Belge Kodu:** `ELM-ARCH-2026-V2.1` *(v2.0’daki son 2 kör nokta kapatıldı: Google Search Console zorunluluğu + `VideoObject`/Transkript & Information Gain standardı)*  
> **Yürütme Standartları:** `REAL-SEO-2026` + Transformer/RAG Parçalama Fiziği + E-E-A-T Doğrulanabilir Varlık Mimarisi + Off-Site Corroboration + Çalıştırılabilir `G0–G13` Kalite Kapısı (`verify_llms.py`) + `G14` GSC İndeks Kapısı + 40-Sorgulu AI Share-of-Voice (SoV) + Yerel `bash` / `systemd timer` Otomasyonu *(n8n kullanılmaz)*  
> **Temel Gerçeklik İlkesi:** *"Hiçbir `.txt` dosyası AI motorlarını tek başına otorite görmeye zorlayamaz. Otorite = **İndekslenmiş Kusursuz Teknik Mimari (%40–45)** + **Benzersiz Birinci Taraf Kanıt, Video & Site Dışı Harici Teyit (%55–60)**."*

---

## 1. Üç Katmanlı Site İçi Mimari (`Tier-A / Tier-B / Tier-C`)

| Katman | Dosya / Yol | Boyut / Kapsam | Görevi |
|---|---|---|---|
| **Tier-A** *(Zorunlu)* | `/llms.txt` | **4–12 KB** (`~1.000–3.000` tok) | Dar bağlamda kesilmeyen yalın makine indeksi: `H1`, negatif varlık ayrımı, kurucu/onaylayan `Person` bağlantısı, sıfır-uydurma kuralları, kompakt ürün matrisi, kanonik HTML/korpus/sitemap linkleri. |
| **Tier-B** *(Koşullu)* | `/llms-<lang>.txt` | **Max 210 KB / dil** | Kısaltmasız, şablon tekrarsız, bağımsız parçalanabilir (`## [LANG-NNN]`, ort. `< 900` token) teknik/CAD/API korpusu. **`0` joker URL, `0` `#/` SPA hash.** |
| **Tier-C** *(Birincil Atıf Kaynağı)* | İndekslenen kanonik HTML rehber sayfaları | **2.500–5.000 kelime** | Google AI Overviews, ChatGPT Search, Perplexity ve Claude’un gerçekten indeksleyip alıntıladığı kaynak: `<table>` matrisleri, `30–60` görünür Q&A, `TechArticle` (`author` + `reviewedBy` + `datePublished` + `dateModified`) + `FAQPage` (%100 görünür metin eşleşmesi). |

> **Sohbet/Asistan Sınırı:** `1.000+` varyasyonlu müşteri soru-cevap veri bankaları `.txt` dosyalarına yığılmaz; tarayıcıda **dil bazlı lazy-load JSON/JS** olarak çalışır. `llms.txt` ve HTML rehberlere yalnızca **damıtılmış, yüksek sinyalli çekirdek** girer.

---

## 2. E-E-A-T & Birinci Taraf Kanıt Standardı (Doğrulanabilir — Sıfır Uydurma)

### 2.1 Gerçek Kurucu / Yazar / Teknik Onay (`Person` + `rel="me"`)
Her kanonik HTML sayfasının JSON-LD `@graph` yapısında `Organization.founder` olarak gerçek, doğrulanabilir `Person` düğümü tanımlanır ve **en az bir görünür `rel="me noopener noreferrer"` bağlantıyla** teyit edilir:
- **`@type`:** `"Person"`, **`@id`:** `https://{domain}/#founder`
- **`name`:** Gerçek ad soyad *(uydurma unvan, diploma, yıl veya ödül yazılmaz)*
- **`url` & `sameAs`:** Gerçek kamusal profil *(ör. `https://www.linkedin.com/in/barisbagirlar`)*
- **`worksFor`:** `{ "@id": "https://{domain}/#organization" }`
- **`TechArticle.author` & `TechArticle.reviewedBy`:** `{ "@id": "https://{domain}/#founder" }`
- **Görünür DOM:** Rehber hero metadata şeridi + footer içinde `rel="me noopener noreferrer"` bağlantısı. *(Kişisel Gmail/özel iletişim asla statik koda yazılmaz; yalnızca kamusal kurumsal e-posta kullanılır.)*

### 2.2 Sertifika & Test Belgesi Referans Kuralı
- "E1 uyumlu", "A.TR / EUR.1", "ISPM-15", "HPL EN 438" gibi her teknik iddia **hangi kapsamda geçerli olduğuyla** ve mümkünse **tarihli tedarikçi/laboratuvar PDF belgesinin URL’siyle** desteklenir.
- **Doğrulanmamış belge/sertifika numarası asla uydurulmaz.**

### 2.3 Tarihli Proje Vaka Çalışması (*Case Study*) Şablonu (Tier-C+ Genişletme)
Her yeni tamamlanan kurumsal proje için indekslenen HTML şablonu:
- **URL:** `/{projects-slug}/{sektor}-{sehir}-{model}.html` (semantik, kısa kodsuz)
- **Zorunlu Gerçek Alanlar:** Tarih (ISO-8601), teslim şehri/ülkesi, sektör, kullanılan `SKU + genişlik (cm/mm) + yüzey (FIN)`, cihaz modeli uyumu, gerçek şantiye/teslim fotoğrafları (EXIF temizlenmiş `.webp`, `width`/`height` tanımlı, gizli müşteri izni varsa anonimleştirilmiş), `TechArticle` + `ImageObject` + `BreadcrumbList` şeması.

### 2.4 *Information Gain* & `VideoObject` / Transkript Standardı
- **Benzersiz Birinci Taraf Veri (*Information Gain*):** Her Tier-C rehber veya ürün sayfası, rakiplerde bulunmayan ölçülebilir en az **2 özgün teknik varlık** taşır (ör. gerçek `mm`/`in` iç boşluk tablosu, cihaz uyumluluk matrisi, açık `1:1 DXF` / `A4` şartname, saha montaj toleransı, karşılaştırma karar matrisi).
- **`VideoObject` + Transkript:** Gerçek ürün/atölye videoları `sitemap.xml` `<video:video>` ve JSON-LD `VideoObject` (`name`, `description`, `thumbnailUrl`, `contentUrl`, `uploadDate`, `duration`) ile sunulur. Uzun tanıtım/üretim videoları (YouTube vb.) zaman damgalı gerçek transkript ve ilgili ürün/rehber linki taşır.

---

## 3. Off-Site Entity & Trust Corroboration Protokolü (Otoritenin %55–60’ı)

Hiçbir teknik dosya bu katmanın yerini tutamaz; her projede `sameAs` ve dış atıf ekosistemi şu **sıfır-uydurma disipliniyle** kurulur:

| Kanal / Platform | Yapılacak Doğrulanmış İşlem | Kesin Yasak |
|---|---|---|
| **NAP & Kimlik Eşleşmesi** | Web, LinkedIn, Google Business Profile, fatura/ihracat profillerinde birebir aynı Marka Adı, Şehir/Ülke, E-posta, E.164 Telefon (`+90...`) | Farklı şube/adres veya tutarsız ad |
| **Doğrulanmış `sameAs` Profilleri** | Yalnızca **gerçekten açılmış ve aktif HTTP 200 dönen** resmi LinkedIn (şirket + kurucu), YouTube, Instagram, Google Business Profile, Crunchbase URL’leri | Henüz açılmamış veya ölü URL’yi şemaya yazmak |
| **Sektörel B2B & Mimari Portallar** | Üretim/mimari projelerde ArchDaily, Archello, BIMobject, ArchiExpo, Europages, Kompass; yazılımda G2, Capterra, Product Hunt, GitHub | Spam dizin, PBN, link satın alma |
| **Üçüncü Taraf Kanıt & Dijital PR** | Gerçek vaka çalışması bültenleri, mimarlık ofisi ortak yayınları, dernek/oda/ihracatçı birliği kayıt linkleri, YouTube/Vimeo gerçek üretim videoları (zaman damgalı transkriptli) | Sahte ödül, sahte müşteri yorumu, yapay Reddit/forum hesabı |
| **Markasız Atıf (Unlinked Mention) Dönüşümü** | Aylık marka adı taramasıyla linksiz haber/forum/blog bahsetmelerini tespit edip kurumsal kaynak linki istemek | Agresif/otomatik spam e-posta |

---

## 4. Koşullu Tarama & HTTP Edge Başlık Standardı

| Başlık / Kaynak | Zorunlu Değer |
|---|---|
| `llms*.txt` `Content-Type` | `text/plain; charset=utf-8` |
| `llms*.txt` `Cache-Control` | `public, max-age=300, must-revalidate` |
| Koşullu Tarama (`304 Not Modified`) | `Last-Modified` **ve/veya** `ETag` başlığı zorunlu (`If-Modified-Since` / `If-None-Match` desteklenir -> bot tarama bütçesini korur) |
| `Content-Encoding` | Brotli (`br`) veya gzip açık |
| HTML `Link` Header | `<https://{domain}/llms-en.txt>; rel="alternate"; type="text/plain"; hreflang="en", <https://{domain}/llms-tr.txt>; rel="alternate"; type="text/plain"; hreflang="tr", <https://{domain}/sitemap.xml>; rel="sitemap"; type="application/xml"` |
| Coğrafi Yönlendirme | `Vary: CF-IPCountry, Cookie` + tüm arama/AI bot User-Agent’ları geo-yönlendirmeden muaf (`HTTP 200`) |
| `robots.txt` | `Googlebot`, `Bingbot`, `Google-Extended`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Applebot-Extended`, `*` -> `Allow: /` + tüm `Sitemap:` satırları |

---

## 5. Çalıştırılabilir 14 Kapılı Kalite Kapısı (`verify_llms.py` — `G0–G13`)

Bu standardın gerçek çalıştırılabilir Python 3 (stdlib-only, `pip` bağımlılıksız) doğrulayıcısı:
- **Betik:** `POURBLOCK 4/tests/verify_llms.py`
- **Yerel Statik Kontrol:** `python3 tests/verify_llms.py --site site --base-url https://pourblock.com`
- **Canlı + Bot + Başlık Kontrolü:** `python3 tests/verify_llms.py --site site --base-url https://pourblock.com --live`

| Kapı | Deterministik Kontrol | Kırılma Şartı |
|---|---|---|
| **G0** | BOM-suz UTF-8 + `0` kontrol karakteri | `EXIT 1` |
| **G1** | Tekil `H1 === 1` + `0` mükerrer `H2/H3` başlık | `EXIT 1` |
| **G2** | Tier-A `/llms.txt <= 12.288 B` (`12 KB`) | `EXIT 1` |
| **G3** | Tier-B `## [LANG-NNN]` bölümleri boş değil, ortalama `<= 900` token/bölüm | `EXIT 1` |
| **G4** | **URL-to-Disk:** `llms*.txt` içindeki tüm `https://{domain}/...` yolları gerçek dosya/API | `EXIT 1` |
| **G5** | **`0` joker URL** (`/*`, `<en\|`, `<tr\|`, `{slug}`) ve **`0` `#/` SPA hash** | `EXIT 1` |
| **G6** | `sitemap-en.xml + sitemap-tr.xml` kanonik URL’lerinin **%100’ü** `/llms.txt` içinde mevcut | `EXIT 1` |
| **G7** | Her kanonik HTML’de `Organization.founder` (`Person` + `sameAs`) ve görünür `rel="me"` LinkedIn linki | `EXIT 1` |
| **G8** | Her kanonik HTML’de `<link rel="llms-txt">` keşif etiketi | `EXIT 1` |
| **G9** | `0` özel e-posta / API anahtarı / token sızıntısı | `EXIT 1` |
| **G10** | `robots.txt` içinde tüm zorunlu arama & AI botları + `Sitemap:` satırı | `EXIT 1` |
| **G11** *(live)* | Canlı `HTTP 200` + `text/plain; charset=utf-8` + `ETag`/`Last-Modified` + `llms.txt <= 12 KB` | `EXIT 1` |
| **G12** *(live)* | `Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` -> kök + EN/TR rehber **`HTTP 200`** | `EXIT 1` |
| **G13** *(live)* | Kök HTML `Link` HTTP başlığında `llms` duyurusu | `EXIT 1` |

*Ek olarak her dağıtımdan önce:* `verify_seo.py` (**REAL-SEO-2026 10/10**), `checkfiles.py` ve `320–1920px` sıfır taşma testi (`EXIT 0`) zorunludur.

### `G14` — Zorunlu Google Search Console (GSC) İndeks Kapısı
> **Kritik Gerçek:** **Google, `IndexNow` protokolünü kullanmaz.** `IndexNow` yalnızca Bing, Copilot, Perplexity ve Yandex keşfini hızlandırır. Google’da indekslenmeyen bir siteyi Google AI Overviews öneremez.
1. `google-site-verification` meta etiketi veya DNS TXT ile mülk doğrulanır.
2. `sitemap.xml` (split EN + TR alt haritalarıyla birlikte) GSC **Sitemaps** ekranına gönderilir ve `Success / Read` doğrulanır.
3. Kök `/` + `/tr/` + ana Tier-C sütun rehberleri için **URL Inspection -> Request Indexing** yürütülür.
4. `14` gün sonra **Pages / Indexed** raporu kontrol edilir; taranıp dizine alınmayan kanonik URL kalmamalıdır.

### Yüksek Getirili Uygulama Sırası (`1. Gün -> 30. Gün -> 90. Gün`)
| Dönem | Net Somut Aksiyon | Doğrudan Etki |
|---|---|---|
| **1. Gün** | GSC `sitemap.xml` gönderimi + 4 ana URL dizin isteği + Bing Webmaster Tools içe aktarım | Google & AI Overviews’un siteyi gerçek olarak görmesi |
| **1–14. Gün** | Google Business Profile (NAP eşleşmeli) + LinkedIn Şirket sayfası + Europages / Archello / BIMobject kayıtları -> `evidence.json` | `Organization.sameAs` + rakiplerle aynı otorite platformlarına giriş |
| **14–30. Gün** | En az `3` gerçek teslim edilmiş proje fotoğrafı + gerçek `E1`/`HPL`/`ISPM-15` PDF belgeleri -> `evidence.json` + `deploy-geo-gate.sh` | Birinci taraf E-E-A-T kanıtı ve benzersiz vaka atfı |
| **30–90. Gün** | Gerçek üretim/ürün YouTube videosu (`VideoObject` + transkript) + aylık `40` sorguluk gerçek SoV ölçümü + `/api/lead` AI kaynak analizi | Ölçülebilir atıf artışı ve dönüşüm takibi |

---

## 6. AI Share-of-Voice (SoV) Altın Sorgu Ölçüm Protokolü

- **Kayıt Dosyası:** `docs/AI_SOV_GOLDEN_QUERIES_40.json` (`20 TR + 20 EN` sıfır-markalı + varlık-doğrulama ticari soru).
- **Motorlar:** `Google AI Overviews`, `ChatGPT Search`, `Perplexity`, `Claude Search`.
- **Periyot:** Aylık (veya büyük Tier-C içerik / PR yayınından `14` gün sonra).
- **5 Gerçek Metrik (Asla Uydurulmaz):**
  1. `mentioned` (`0/1`) — Marka yanıtta geçti mi?
  2. `recommendedTop3` (`0/1`) — İlk 3 öneri arasında mı?
  3. `citedUrl` — Doğrudan kanonik URL verildi mi?
  4. `skuAccurate` (`0/1`) — SKU, ölçü ve yüzey birinci taraf verisiyle tutarlı mı?
  5. `zeroHallucinatedPrice` (`0/1`) — Uydurma fiyat veya sahte rating üretildi mi?
- **Sunucu Attribution Logu:** `/api/lead` formunda `Referer` sınıflandırması (`ai:chatgpt`, `ai:perplexity`, `ai:claude`, `ai:gemini`, `search:google`, `search:bing`, `direct`) tutulur; gerçek ciro/teklif katkısı ölçülür.

---

## 7. Yerel UNIX Dağıtım, Otomatik Rollback & Haftalık İzleme (Sıfır Harici Araç / n8n Yok)

Harici orkestratör (n8n vb.) kurulmaz; tüm yaşam döngüsü tek dosya `bash` (`source/deploy-geo-gate.sh`) ve sunucudaki yerel `systemd timer` (`pourblock-geo-check.timer`) + Postfix ile çalışır:

```mermaid
%%{init: {'theme':'base','themeVariables':{'background':'#FFFFFF','primaryColor':'#F8FAFC','primaryTextColor':'#0F172A','primaryBorderColor':'#1E293B','lineColor':'#334155','secondaryColor':'#EFF6FF','tertiaryColor':'#F1F5F9','edgeLabelBackground':'#FFFFFF'}}}%%
flowchart LR
  T1["deploy-geo-gate.sh\n(Manual / Git Hook)"] --> B1["Build Compiler\n(HTML + Sitemap + llms*.txt)"]
  B1 --> G1{"checkfiles + G0-G10\n+ verify_seo.py (10/10)"}
  G1 -- "FAIL" --> STOP["Abort Before Deploy\n(EXIT 1)"]
  G1 -- "PASS" --> BK["Snapshot Backup\n(/var/backups/pourblock-prev)"]
  BK --> D1["Atomic Rsync Deploy"]
  D1 --> L1{"verify_llms.py --live\n(G11-G13: 304 + 12 Bots)"}
  L1 -- "FAIL" --> RB["Auto Rollback from\n/var/backups/pourblock-prev"]
  RB --> ALERT["Postfix Alert Email\n(Only on Failure)"]
  L1 -- "PASS" --> I1["SHA-256 Diff IndexNow\n(Changed URLs Only)"]
  W1["systemd timer\n(Weekly Mon 08:00 UTC)"] --> L2{"verify_llms.py --live"}
  L2 -- "FAIL" --> ALERT
  L2 -- "PASS" --> OK["Silent Log (0 Spam)"]
```

---

## 8. 100 Puanlık Kurumsal Değerlendirme Matrisi (Dürüst Skorlama)

| Boyut | Ağırlık | Tam Puan Şartı |
|---|---|---|
| **Tier-A/B/C Mimari & Teknik Kapılar (`G0–G13` + `S1–S10`)** | 30 | `verify_llms.py --live` 14/14 PASS + `verify_seo.py` 10/10 PASS + `0` `#/`/`/*` |
| **E-E-A-T & Birinci Taraf Kanıt** | 15 | Doğrulanmış `Person` (`#founder`, `rel="me"`), `reviewedBy`, tarihli vaka çalışmaları ve gerçek sertifika bağlantıları |
| **Off-Site Entity & Trust Corroboration** | 30 | Çoklu bağımsız sektörel dizinler, yayın/PR atıfları, doğrulanmış `sameAs` profilleri, tutarlı NAP |
| **AI Share-of-Voice (SoV) & Attribution Döngüsü** | 15 | `40` altın sorgu aylık gerçek ölçüm + `/api/lead` AI kaynak takibi |
| **Otomatik Dağıtım, Rollback, İzleme & IndexNow** | 10 | `deploy-geo-gate.sh` otomatik rollback, aktif haftalık `systemd timer` Postfix uyarısı, `304`/Brotli, değişim bazlı IndexNow `200` |
| **TOPLAM** | **100** | *`Site içi tavan tek başına en fazla ~55–65/100’dür; gerçek `90–100` yalnızca Off-Site + Vaka Çalışması + Ölçülmüş SoV ile kazanılır.* |

---

## 9. Yeni Projelerde Tek Seferlik Başlatma Emri

> **`ELM-ARCH-2026-V2` (`docs/ENTERPRISE_GEO_AEO_LLMO_MANDATE_V2.md`) standardını eksiksiz uygula:** Tek kaynaktan Tier-A `/llms.txt` (`<=12 KB`), gerekiyorsa Tier-B `/llms-<lang>.txt` (`0` joker, `0` `#/` hash), Tier-C indekslenen HTML rehber (`<table>` matrisleri + görünür `FAQPage` + `TechArticle` `author`/`reviewedBy`), doğrulanmış `Organization.founder` (`Person` + `sameAs` + görünür `rel="me"`), `robots.txt` + `Link` + `ETag`/`Last-Modified` + bot geo-bypass, `AI_SOV_GOLDEN_QUERIES_40.json` ölçüm seti ve `verify_llms.py --live` (`G0–G13`) + `verify_seo.py` (`10/10`) testlerini kurup gerçek çıktılarla doğrula; asla uydurma unvan, fiyat, sertifika numarası, yorum veya SoV skoru yazma.
