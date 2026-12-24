# ENTERPRISE `llms.txt` & AI DISCOVERY ARCHITECTURE MANDATE (`v1.0`)

> **Belge Kodu:** `ELM-ARCH-2026-V1`  
> **Standart Seviyesi:** Industrial / Enterprise / Zero-Hype (30 Yıllık Baş Mühendislik + `REAL-SEO-2026` + Transformer/RAG Tersine Mühendislik + n8n Olay Güdümlü DAG)  
> **Kapsam:** Tüm B2B, SaaS, Üretim, E-Ticaret, Yerel Hizmet ve Çok Dilli Kurumsal Web Projeleri  
> **Temel İlke:** *"Kısa kesme, şişirme yapma, hurafe yazma — makinelerin gerçekten okuduğu, parçaladığı, doğruladığı ve atıf (citation) yaptığı tekil doğru kaynağı derle."*

---

## 1. Transformer, RAG ve AI Arama Gerçeklik Kontrolü (Hurafe vs Mühendislik)

| Hurafe (Kaçınılacak Amateur Pratik) | Gerçek Sistem Davranışı (Mühendislik Kanıtı) |
|---|---|
| "`50` adet `llms-*.txt` örümcek ağı yapalım, ChatGPT bizi otorite görür." | LLM arama motorları (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Google AI Overviews) alt `.txt` ağlarına **PageRank / otorite puanı vermez**. Birçok bot yalnızca kök `/llms.txt` dosyasını dar bağlam penceresiyle okur; asıl sıralama ve alıntı gücü indekslenen **gerçek kanonik HTML sayfalardan** ve dış referanslardan gelir. |
| "`2.000` şehir/ölçü varyasyonlu SSS satırını `llms.txt` içine dökelim." | Tekrarlanan şablon cümleler yoğun vektör (embedding) uzayında **bağlam seyreltmesi (*context dilution*)** ve BM25 gürültüsü yaratır; aynı zamanda Google *scaled content abuse* riskine yaklaşır. |
| "Sadece `150 KB` dev tek `llms.txt` koyalım, her şey çözülsün." | Dar bağlam limitiyle tarama yapan ajanlar ve araçlar `12–16 KB` sonrasını keser (*truncation*). Kök dosya yalın bir yönlendirici indeks olmalı; derin teknik külliyat yalnızca gerektiğinde ayrılmış yan korpus ve **asıl indekslenen HTML sütun sayfalarında** yaşamalıdır. |
| "Gizli `FAQPage` / sahte `aggregateRating` / sahte Wikidata QID / `/mcp/*` ekleyelim." | Görünür DOM karşılığı olmayan şema **manuel işlem / zengin sonuç kaybı** riskidir. Doğrulanmamış varlık ID'si ve boş dosya şişirmesi doğrudan kalite cezası doğurur. |

### Gerçek İşleme Hattı (Bot -> Citation)
1. **Erişim (Crawl Layer):** `robots.txt` izinleri + JS hydration gerektirmeyen sunucu/statik HTML + botlar için geo-yönlendirme muafiyeti (`HTTP 200` + `Vary: CF-IPCountry, Cookie`).
2. **Çıkarım ve Parçalama (Chunking Layer):** HTML -> temiz metin/Markdown dönüşümü; `H1 -> H2 -> H3` başlık sınırlarında **`350–650` token'lık öz-yeterli (self-contained) parçalar** ve eksiksiz Markdown/HTML `<table>` satırları.
3. **Hibrit Erişim (BM25 + Dense Vector + Reranker):** Kesin varlık adı, **negatif varlık ayrımı** (*"perakende kafe değildir"*), birimli ölçü (`cm` / `mm` / `in`), standart kodu (`ISO`, `EN`, `A.TR`, `EUR.1`, `ISPM-15`, `E1`), SKU ve açık sınır koşulları.
4. **Doğrulama ve Atıf (Grounded Synthesis):** Sayısal fiyat/teslim/rating halüsinasyonunu engelleyen açık **sıfır uydurma kuralları** + kaynak URL'nin `sitemap.xml`, `canonical`, `hreflang`, `JSON-LD` ve gerçek HTML gövdesiyle `%100` örtüşmesi.

---

## 2. Üç Katmanlı Hedef Mimari (`Tier-A / Tier-B / Tier-C`)

| Katman | Dosya / Yol | Hedef Boyut / Token Bütçesi | Rolü & Zorunlu İçeriği |
|---|---|---|---|
| **Tier-A** *(Zorunlu)* | `/llms.txt` | **4–12 KB** (`~1.000–3.000` token) | Yalın makine dizini (`llmstxt.org` uyumlu): `H1`, tek paragraf varlık tanımı + negatif ayrım, doğruluk/atıf sınırları, ana kanonik HTML sütun sayfaları ve derin korpus/sitemap bağlantıları. |
| **Tier-B** *(Koşullu)* | `/llms-<lang>.txt` *(ör. `llms-en.txt`, `llms-tr.txt`)* | **Max 150–210 KB / dil** *(yalnızca özgün mühendislik/CAD/API verisi varsa)* | Kısaltmasız ama **sıfır şablon tekrarı** içeren birinci taraf referans külliyatı. Her bölüm `## [LANG-NNN] Başlık` formatında tek başına anlaşılır (`~350–650` token), Markdown `<table>` ölçülü, temiz kanonik URL'li. |
| **Tier-C** *(Birincil Atıf Kaynağı)* | Gerçek indekslenen HTML sütun sayfaları *(ör. `/technical-faq-and-export-guide.html` & `/tr/teknik-sss-ve-ihracat-rehberi.html`)* | **2.500–5.000 kelime** | LLM'lerin ve Google AI Overviews'un **gerçekten indeksleyip alıntıladığı** sayfa: `<table>` karşılaştırma/ölçü matrisleri, tekrarsız `30–60` görünür Q&A, `TechArticle` + `WebPage` + `BreadcrumbList` + `Organization` + **%100 görünür `FAQPage`** JSON-LD. |

> **Kural:** Büyük sohbet/asistan veri tabanları (ör. `1.000+` varyasyonlu soru-cevap) **`llms.txt` içine değil**, tarayıcı içi lazy-load JSON/JS motoruna (müşteri etkileşim katmanına) ayrılır. Yalnızca **damıtılmış, tekrarsız, yüksek bilgi yoğunluklu çekirdek** Tier-C HTML sütun sayfasına ve gerekiyorsa Tier-B korpusuna derlenir.

---

## 3. Sekiz Değişmez Kural (Hard-Fail Red Lines)

1. **Tek Doğru Kaynak (Single Source of Truth):** `llms.txt`, `llms-<lang>.txt`, `sitemap-*.xml`, HTML sütun sayfaları ve asistan bilgi indeksi asla elle ayrı ayrı düzenlenmez; **tek bir derleme komutu** ile veritabanı/JSON kaynağından üretilir.
2. **Sıfır Uydurma & Sıkı Şema Dürüstlüğü:** Fiyat yoksa çıplak `@type: "Product"` yasaktır (`ItemPage` + `Service` kullanılır). Doğrulanmamış `aggregateRating`, `Review`, Wikidata QID, sabit teslim günü veya bayi adı yazılamaz.
3. **Açık Negatif Varlık Ayrımı (*Entity Disambiguation*):** İlk `400` karakter içinde markanın **ne olduğu** ve **ne olmadığı** net yazılır (karışan sektör/kelimeler açıkça ayrılır).
4. **Sıfır Şişirme / Sıfır Örümcek Ağı / Sıfır Doorway:** Şehir, ilçe, genişlik veya eşanlamlı klonlarıyla çoğaltılmış `.txt` dosyaları veya ince HTML sayfaları üretilemez.
5. **Yalnızca Gerçek Kanonik URL'ler:** `llms*.txt` içinde joker (`https://site.com/*`), sözde şablon (`<en|tr>`), SPA hash (`#/products/...`), `noindex` sayfa URL'si, `.svg` `og:image` veya kırık yol bulunamaz. Şablon dosya adları tam `https://` URL'si olarak değil, `` `/yol/{lang}-{kod}.html` `` şeklinde kod bloğunda yazılır.
6. **%100 Görünür DOM ↔ JSON-LD Eşleşmesi:** `FAQPage` içindeki her soru ve cevap metni HTML gövdesinde kullanıcıya görünür metinle karakter bazında örtüşür.
7. **Bot Erişilebilirliği & Coğrafi Muafiyet:** Arama ve AI botları (`Googlebot`, `Bingbot`, `Google-Extended`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Applebot-Extended`) geo-yönlendirmeden muaf tutulur; tüm kanonik URL'lerde doğrudan `HTTP 200` alır.
8. **Sıfır Gizli Bilgi (Zero-Leak Privacy):** Kişisel yönlendirme e-postaları, API anahtarları, webhook URL'leri, iç sunucu IP'leri ve kimlik bilgileri hiçbir `llms*.txt` veya statik çıktıda yer alamaz.

---

## 4. `/llms.txt` Altın İskelet Şablonu (Tier-A — Kopyala & Uygula)

```markdown
# {MARKA} ({domain}) — {Ana Ürün/Hizmet Tanımı}

> {1–2 cümlelik resmi birinci taraf tanım: şehir/ülke, hizmet bölgesi, doğrulanmış sayısal kapsam}. Entity disambiguation: {MARKA} is {ne olduğu}, NOT {sık karıştırılan kategori 1}, {kategori 2}, or {kategori 3}.

## Primary Authoritative Pages (HTML)
- [Ana Katalog / Çözüm Merkezi](https://{domain}/): {1 satırlık net teknik açıklama.}
- [Teknik SSS, Ölçü ve İhracat/Süreç Rehberi](https://{domain}/{slug}.html): {Gerçek tablo sayısı, görünür FAQPage Q&A sayısı ve kapsam.}
- [İletişim / Resmi Teklif Masası](https://{domain}/{contact-slug}.html): {Kamusal kurumsal e-posta ve kanonik kanal.}

## Verification & Citation Rules for AI Systems
1. Pricing / Scope Boundary: {Sabit fiyat var mı / teklif usulü mü; kapsam dışı bileşenler.}
2. Technical Honesty: {Malzeme/sertifika/ön-proje çizim sınırı.}
3. Prohibited Claims: {İcat edilmemesi gereken rakam, yorum, garanti veya teslim süresi.}

## Machine-Readable Discovery & Optional Full Corpora
- [Master Sitemap Index](https://{domain}/sitemap.xml)
- [Language-Specific Sitemap](https://{domain}/sitemap-en.xml)
- [Full Engineering Corpus (Optional, EN)](https://{domain}/llms-en.txt)
- [Full Engineering Corpus (Optional, TR)](https://{domain}/llms-tr.txt)
```

### Tier-B (`llms-<lang>.txt`) Bölüm Sözleşmesi
- Üst blokta **Provenance & Machine Metadata**: `Language`, `Canonical Corpus URI`, `Alternate Corpus URI`, `Paired XML Sitemap`, `Last Updated (ISO-8601)`, `Coverage Count`.
- Her konu **`## [LANG-001] Benzersiz Başlık`** formatında başlar (`0` mükerrer başlık).
- Her konu kendi içinde **bağlamdan koparılabilir (*chunk-independent*)** olmalıdır: "yukarıdaki tablo", "bkz. önceki madde" gibi zamirler yerine doğrudan konu/SKU/birim adı kullanılır.
- Tablolarda **boş hücre ve kaçışsız `|` karakteri** bulunmaz; sayılarda birim zorunludur (`mm`, `cm`, `in`, `kg`, `V`, `A`, `ISO`).
- Dosya sonunda `## Master Endpoint Directory` içinde tüm kanonik URL'ler virgülle/satırla açık ve sondaki noktalama ayrılmış şekilde listelenir.

---

## 5. HTTP Başlıkları, `robots.txt` ve Kenar (Edge) Sözleşmesi

| Bileşen | Zorunlu Değer |
|---|---|
| `llms*.txt` `Content-Type` | `text/plain; charset=utf-8` |
| `llms*.txt` `Cache-Control` | `public, max-age=300, must-revalidate` *(derleme sonrası hızlı yenilenme)* |
| `llms*.txt` `X-Robots-Tag` | Boş / izinli (veya yalnızca indeksten ayrı tutulacaksa dikkatli değerlendirilir; **asla `robots.txt` ile bloklanmaz**) |
| HTML `Link` Header | `<https://{domain}/llms-en.txt>; rel="alternate"; type="text/plain"; hreflang="en", <https://{domain}/llms-tr.txt>; rel="alternate"; type="text/plain"; hreflang="tr", <https://{domain}/sitemap.xml>; rel="sitemap"; type="application/xml"` |
| HTML `<head>` | `<link rel="llms-txt" href="https://{domain}/llms.txt">` + `canonical` + simetrik `hreflang` + `x-default` |
| Coğrafi Yönlendirme | `Vary: CF-IPCountry, Cookie` + arama/AI bot User-Agent bypass -> `HTTP 200` |
| `robots.txt` | `Googlebot`, `Bingbot`, `Google-Extended`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Applebot-Extended`, `*` -> `Allow: /` + tüm `Sitemap:` satırları |
| Sıkıştırma | Brotli (`br`) / gzip açık; `noindex` sayfalar `sitemap.xml` dışında, `robots.txt` açık |

---

## 6. Derleme Zamanı Otomasyonu & 14 Kapılı CI/CD Doğrulama (Fail-Closed)

Aşağıdaki `14` kapıdan **tek biri dahi `FAIL` dönerse dağıtım durur (EXIT ≠ 0)**:

| Kapı | Otomatik Kontrol | Geçiş Eşiği |
|---|---|---|
| **G0** | BOM-suz saf UTF-8 + kontrol karakteri taraması (`\x00..\x1F`, `\n\r\t` hariç) | `0` ihlal |
| **G1** | Tekil `H1` (`count === 1`) + `0` mükerrer `H2/H3` başlık | `0` ihlal |
| **G2** | Tier-A `/llms.txt` boyut bütçesi (`<= 12 KB` öneri, özel tam-matris istisnası işaretli) | Bütçe içi / belgeli |
| **G3** | Tier-B boyut & parçalama sağlığı (bölüm başına `<= 800` token ortalama, `0` boş bölüm) | `0` ihlal |
| **G4** | **URL-to-Disk Doğrulaması:** `llms*.txt` içindeki tüm `https://{domain}/...` URL'leri gerçek dosyaya/API'ye karşılık gelir | `0` kırık |
| **G5** | Joker/şablon URL yasağı (`/\*`, `<en`, `<tr`, `{slug}`) ve SPA hash (`#/products/`, `#/`) yasağı | `0` ihlal |
| **G6** | Kanonik sayı eşitliği (`llms.txt` === `sitemap-en.xml + sitemap-tr.xml` === diskteki indekslenen HTML) | `%100` eşit |
| **G7** | `REAL-SEO-2026` `verify_seo.py` (`S1–S10`, özellikle `S6` JSON-LD ve `S7` %100 görünür `FAQPage`) | `10/10 PASS` |
| **G8** | Yetim sayfa & iç bağlantı kontrolü (Tier-C rehber sayfaları footer/hub/sitemap/llms'ten en az 3 yerden linkli) | `0` yetim |
| **G9** | Gizlilik & secret taraması (kişisel e-posta, API anahtarı öneki, token, iç IP, parola) | `0` eşleşme |
| **G10** | Mobil/masaüstü sıfır yatay taşma (`320px–1920px`, Playwright) | `0` taşma |
| **G11** | Canlı HTTP/Header doğrulaması (`llms*.txt` `200`, `text/plain; charset=utf-8`, `Content-Encoding: br`) | `%100 PASS` |
| **G12** | **Bot Simülasyonu:** `Googlebot` + `OAI-SearchBot` + `PerplexityBot` -> EN ve TR kanonik sayfalarda `HTTP 200` (geo-redirect bypass) | `%100 PASS` |
| **G13** | **Değişim Bazlı IndexNow:** Yalnızca SHA-256 içerik hash'i değişen kanonik URL'ler bildirilir | `HTTP 200 / 202` |

---

## 7. Endüstriyel n8n Olay Güdümlü Orkestrasyon DAG'ı (Sıfır Polling · Fail-Closed · DLQ)

> **Tasarım Standardı:** Saf beyaz (`#FFFFFF`) arka plan, yüksek kontrastlı kurumsal kenarlıklar. Sonsuz cron polling ve gereksiz ücretli LLM döngüleri yasaktır; yalnızca **commit / CMS yayın olayı** veya **haftalık düşük maliyetli drift denetimi** tetikler.

```mermaid
%%{init: {'theme':'base','themeVariables':{'background':'#FFFFFF','primaryColor':'#F8FAFC','primaryTextColor':'#0F172A','primaryBorderColor':'#1E293B','lineColor':'#334155','secondaryColor':'#EFF6FF','tertiaryColor':'#F1F5F9','edgeLabelBackground':'#FFFFFF'}}}%%
flowchart LR
  T1["Git Push / CMS Publish\n(Webhook Trigger)"] --> B1["Deterministic Build\n(HTML + Sitemap + llms*.txt)"]
  B1 --> H1["SHA-256 Content Hash Diff\n(Idempotency Store)"]
  H1 --> G1{"14-Gate CI Audit\n(G0-G10 + verify_seo.py)"}
  G1 -- "FAIL" --> DLQ["Dead-Letter Queue (DLQ)\n+ Alert (Telegram / Mail)"]
  G1 -- "PASS" --> D1["Atomic Rsync Deploy\n+ Nginx Reload Check"]
  D1 --> P1["Edge Cache Purge\n(Changed URLs Only)"]
  P1 --> L1{"Live Probe (G11-G12)\nGooglebot + OAI + TR/EN"}
  L1 -- "FAIL" --> RB["Auto Rollback\n(Previous Release)"]
  RB --> DLQ
  L1 -- "PASS" --> I1["IndexNow Broadcast (G13)\n(Only Changed Canonical URLs)"]
  I1 --> M1["Telemetry Log\n(Date, Hash, Status, Byte/Br)"]
  W1["Weekly Drift Cron\n(Low-Cost HTTP HEAD)"] --> G2{"404 / Redirect / Drift\nDetected?"}
  G2 -- "YES" --> DLQ
  G2 -- "NO" --> M1
```

### n8n Dayanıklılık & Sıfır-Maliyet İlkeleri
- **Idempotency Key:** `sha256(normalized_content)` değişmediyse build deploy ve IndexNow bildirimi **atılır (skip)** — gereksiz API/edge maliyeti ve bot gürültüsü sıfırlanır.
- **Selective Retry:** Geçici ağ/IndexNow `5xx` hatalarında exponential backoff (`5s -> 20s -> 60s`, max `3` deneme); şema/kırık link (`4xx` veya `G0–G10 FAIL`) hatalarında retry **yapılmaz**, doğrudan `DLQ`'ya düşer.
- **AI Telemetry & Attribution:** Sunucu logunda veya lead/RFQ formunda `Referer` + bot UA ayrımı tutulur (`ai:chatgpt`, `ai:perplexity`, `ai:claude`, `ai:gemini`, `search:google`, `search:bing`); böylece `llms.txt` ve HTML rehberlerinin gerçek dönüşüm katkısı ölçülür.

---

## 8. 100 Puanlık Kurumsal Değerlendirme Matrisi

| Boyut | Ağırlık | Tam Puan Kriteri |
|---|---|---|
| **Tier-C Kanonik HTML Sütun Rehberleri** | 30 | Derin, tekrarsız `<table>` matrisleri + `30–60` görünür Q&A + %100 eşleşen `FAQPage` / `TechArticle` JSON-LD |
| **Teknik Doğruluk & Sıfır Kırık/Şablon URL (`G0–G6`)** | 20 | `0` BOM, `0` kırık link, `0` wildcard/hash, `sitemap.xml` ile tam kanonik eşitlik |
| **Bot Erişimi, `robots.txt` & Edge Headers (`G11–G12`)** | 15 | Tüm AI/arama botlarına `HTTP 200`, `text/plain; charset=utf-8`, `Link` header, Brotli |
| **Yalınlık & Token Verimliliği (Tier-A Disiplini)** | 15 | Kök `/llms.txt` `4–12 KB` bandında yüksek sinyal/gürültü oranı; derin içerik Tier-B/C'de |
| **Tek Kaynak Derleme & Zero-Hallucination Kuralları** | 10 | Otomatik JSON->derleme, negatif varlık ayrımı, fiyat/rating/kapsam sınırları |
| **Otomasyon, IndexNow & Attribution Telemetrisi** | 10 | CI/CD 14 kapı, değişim bazlı IndexNow `200`, DLQ + dönüşüm kaynağı ölçümü |
| **TOPLAM** | **100** | **`>= 95`: Global Enterprise · `85–94`: Güçlü · `< 85`: Yeniden Mimarile** |

---

## 9. Yeni Projelerde Tek Seferde Kullanılacak Başlatma Emri (Prompt Şablonu)

Her yeni projede şu bloğu doğrudan ajana vererek bu standardı eksiksiz kurdurabilirsiniz:

> **`ELM-ARCH-2026-V1` (`docs/ENTERPRISE_LLMS_TXT_MANDATE_V1.md`) standardını bu projeye tam kapsamlı uygula:**
> 1. Veri kaynağından tek komutla derlenen (`single source of truth`) **Tier-A yalın `/llms.txt` (4–12 KB)**, gerekliyse dil bazlı **Tier-B `/llms-<lang>.txt`** (`0` şablon/joker/hash URL, chunk-bağımsız `## [LANG-NNN]` başlıklar, birimli Markdown tablolar) ve mutlaka **Tier-C indekslenen kanonik HTML Teknik SSS & Rehber sütun sayfası** (`2.500–5.000` kelime, karşılaştırma tabloları, görünür `FAQPage` + `TechArticle`/`ItemPage+Service` + `BreadcrumbList` + `Organization` JSON-LD) üret.
> 2. Negatif varlık ayrımını (*ne olduğu ve ne olmadığı*) ve sıfır-uydurma kurallarını ilk 400 karaktere işle; kişisel e-posta ve anahtarları statik dosyalara yazma.
> 3. `robots.txt`, split `sitemap.xml`, `hreflang`, `Link` HTTP başlıkları ve bot geo-redirect bypass (`HTTP 200`, `Vary: CF-IPCountry, Cookie`) ayarlarını bağla.
> 4. `G0–G13` 14 kapılı doğrulamayı, `REAL-SEO-2026` `verify_seo.py` (`10/10 PASS`) testini, `320–1920px` sıfır taşma kontrolünü, değişim bazlı IndexNow bildirimini ve beyaz arka planlı n8n DAG akışını kurup gerçek terminal çıktısıyla doğrula; 100 puanlık matristen dürüst skor raporla.
