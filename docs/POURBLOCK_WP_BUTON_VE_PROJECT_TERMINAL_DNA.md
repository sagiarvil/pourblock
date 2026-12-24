# POURBLOCK — Kurumsal WhatsApp Butonu (`#corpWa`) & Proje Paneli (`v5.0` · 1.130 TR + 1.130 EN Bilgi Bankası) Tam DNA, Mantık, Yetenekler ve Kaynak Kodları

> **Sürüm:** `v5.0` (`PROJECT TERMINAL // 01` · Dil Bazlı Lazy-Load TR/EN Paketler · Tek Kaynak `TOPIC_INTENTS` · Sıkı Eskalasyon Doğrulaması · Sıfır Bağımlılık · Sıfır API Maliyeti · Sıfır Taşma `320px–1920px`)  
> **Boyut & Performans:** Çekirdek `concierge-kb.js` **92,236 B raw / 31,543 B gz9** *(v4.0’daki ~1.3 MB’den %93 düşüş)* · Lazy-load `concierge-qa-tr.js` **585 KB raw / 75.7 KB br** · `concierge-qa-en.js` **600 KB raw / 79.0 KB br** · `concierge.js` **123 KB raw / 18.4 KB br**  
> **Bilgi Bankası Kaynağı:** `POURBLOCK 4/source/b2b-qa-library.json` ve `docs/POURBLOCK_KURUMSAL_WP_BILGI_BANKASI_TR_EN_1130.md` (`1.130 TR + 1.130 Super-Premium EN`)  
> **Üretim Alan Adı:** `https://pourblock.com/` (EN kök) & `https://pourblock.com/tr/` (TR kanonik)  
> **Kurumsal E-posta:** `info@pourblock.com` *(yönlendirme hedefi yalnızca sunucu `/etc/default/pourblock-lead-api` içinde `PB_LEAD_MAIL_TO` ortam değişkeniyle tutulur; açık kodda yer almaz)*  
> **Kurumsal WhatsApp Hattı:** `https://wa.me/905393333303` *(tasarım kuralı gereği dock butonunun üzerinde telefon numarası gösterilmez)*

---

## 1. Tasarım DNA'sı (Quiet-Luxury Obsidian & Champagne-Brass)

- **Yüzey & Renk Paleti:**
  - `--pbt-obsidian`: `#12110f` (ana dock/başlık/alt çubuk zemini)
  - `--pbt-carbon`: `#151411` (terminal gövdesi)
  - `--pbt-graphite`: `#1c1a16` (okuma kartı, mod ve ürün kartı zemini)
  - `--pbt-chamber`: `#22201b` (sol amblem haznesi, ikincil butonlar)
  - `--pbt-brass`: `#c4a877` (`1px` şampanya-pirinç çerçeve, kod başlıkları, birincil aksiyon)
  - `--pbt-brass-deep`: `#8c643d` (vurgu/link pirinç tonu)
  - `--pbt-stone`: `#f4f1ea` (birincil açık metin)
  - `--pbt-paper`: `#f6f5f1` (gerçek stüdyo fotoğrafı sahne zemini)
  - `--pbt-ash`: `#9e9a8f` (ikincil metin)
  - `--pbt-sage`: `#7fb996` (aktif hat göstergesi, niş tolerans çerçevesi, yazım düzeltme rozeti)
- **Tipografi Sistemi:**
  - Başlık: `Space Grotesk`
  - Gövde: `Inter`
  - Teknik Veri / SKU / Ölçü: `JetBrains Mono` (`tabular-nums`)
- **Marka & Çeviri Kilidi (`translate="no"`):**
  - `POURBLOCK`, tüm SKU kodları (`PB-TP-01`..`PB-RX-06`), ölçüler (`160 × 55 × 220 cm`), `1:1 DXF`, `TR`/`EN` butonları ve `CTX` etiketleri Chrome otomatik çeviri bozulmasına (`DÖKME BLOK`) karşı `translate="no"` ile kilitlidir.
- **Amblem SVG Anatomisi (`.waMark`):**
  - Çift kademeli `90°` şampanya-pirinç mimari L-çerçeve (`waL1`, `waL2`), dikdörtgen mesaj kutusu (`waFrame`), minimalist ahize (`waHandset`) ve sağ üst köşede tekil pastel adaçayı kare mücevher (`waJewel`, `#84bc98`).
  - Yanıp sönen neon ışık/RGB çerçeve **yoktur**; sade, yüksek kontrastlı hover yükseltmesi (`translateY(-2px)`) kullanılır.
- **Kalıcı Sıfır Taşma / Kırılma Kuralları (`320px–1920px`):**
  - Tüm ızgaralarda `minmax(0, 1fr)`, tüm flex/grid çocuklarında `min-width: 0`.
  - `#corpWa` dock: `max-width: calc(100vw - 28px)`; `<=370px` ve derin kaydırmada (`.pbtCollapsed`) otomatik kompakt amblem moduna geçer.
  - `#pbProjectTerminal`: `<=560px` mobilde tam ekran `100dvh`, `input` yazı boyutu `16px` (iOS otomatik zoom engellenir).
  - Ölçü blokları (`160 × 55 × 220 cm` ve `1600 × 550 × 2200 mm`) `white-space: nowrap` atomik `<span>` içinde tutulur; asla `×` işaretinden kırılmaz.
  - `<aside id="pbProjectTerminal" role="dialog">` kullanılır (`<dialog>` etiketi kullanılmaz) — böylece `tests/mobile.cjs` içindeki `document.querySelector('dialog')` sorgusu ana menü `#directory` elemanını hedeflemeye devam eder.

---

## 2. 3 Katmanlı Mimari & Zekâ Motoru Mantığı

```text
[Ziyaretçi #corpWa tıklar]
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│ KATMAN 1 — Tarayıcı İçi Sıfır Maliyetli Zekâ (<2 ms · 0 TL)     │
│ site/js/concierge-kb.js (92 KB çekirdek) + concierge.js         │
│ + lazy-load concierge-qa-tr.js / concierge-qa-en.js (§-sözlük)  │
│  0. Tek Kaynak TOPIC_INTENTS + Selam/İletişim/Ülke/Ticari Rota  │
│  1. TR/EN Karakter Normalizasyonu + Fonetik Sözlük              │
│  2. Sınırlı Levenshtein Harf Hatası Çözücü (<= 2 düzenleme)     │
│  3. Ölçü Ayrıştırıcı (mm / cm / m → genişlik / derinlik / cihaz)│
│  4. Duvar Nişi Zarfı + L/R Montaj Toleransı (+mm pay) Hesabı    │
│  5. Cihaz Nişi Yükseklik Kontrolü (520–680 mm / 950 / açık)     │
│  6. Çoklu Soru Birleştirme & Çok Turlu Bellek (S/M/L, FIN, Takım)│
│  7. Gerçek /media/studio/ Görseli ↔ Canlı 1:1 CAD SVG Geçişi    │
│  8. Gerçek /technical/dxf/ & /technical/sheets/ (+ offline DXF) │
└───────────────┬─────────────────────────────┬───────────────────┘
                │ Bilinmeyen / Ticari         │ Sepet / Model
                ▼                             ▼
┌──────────────────────────────┐  ┌───────────────────────────────┐
│ KATMAN 2 — Sunucu Grounding  │  │ app.js Teklif Sepeti (RFQ)    │
│ source/lead-server.py        │  │ insert(), added(), #cnt, hash │
│ POST /api/concierge          │  └───────────────────────────────┘
│ (Opsiyonel Gemini + 100 konu)│
└───────────────┬──────────────┘
                │ Fiyat / Özel Ölçü / İhracat / Numune / Bilinmeyen
                ▼
┌─────────────────────────────────────────────────────────────────┐
│ KATMAN 3 — Sıfır Maliyetli Çift Kanallı Devir (Eskalasyon)      │
│  • Kanal A: POST /api/concierge/escalate (e-posta/telefon regex │
│             422 doğrulamalı; + POST /api/lead) → leads.jsonl    │
│             + Postfix/OpenDKIM + opsiyonel Telegram bildirimi   │
│  • Kanal B: Yapılandırılmış wa.me/905393333303 brifingi         │
│  • Bilinmeyen sorular: localStorage.pb_concierge_gaps günlüğü   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Yetenek Matrisi (Tam Liste)

| Yetenek | Örnek Girdi / Aksiyon | Çalışma Katmanı | Maliyet |
|---|---|---|---|
| **Harf Hatası & Fonetik Düzeltme** | `"karsilma bnksu 2 kisilik otoket cizmi"` | Yerel Levenshtein + `phoneticFixes` (`Algılanan terimler:` rozeti) | 0 TL |
| **Duvar Nişi & L/R Pay Hesabı** | `"175 cm boslugum var klinige khve kosesi"` | `PB-TP-03` (`160 cm`) seçilir, CAD SVG etrafına kesikli zarf ve `+75 mm L/R` çizilir | 0 TL |
| **Kahve Makinesi Niş Kontrolü** | `"58 cm yuksekliginde Franke kahve makinemiz"` | `applianceBayHeightMm >= machineMm + 25` filtresi ile `+mm` üst servis payı | 0 TL |
| **Çoklu Soru Birleştirme** | `"175 cm klinik kahve + su tesısatı lazm mı"` | Model eşleşmesi + mühendislik konu yanıtı tek raporda birleştirilir | 0 TL |
| **Çok Turlu Hafıza** | `"Bir boy büyüğü?"`, `"Traverten yüzey"`, `"Bankoyla takım yap"` | Aktif SKU/boyut/yüzey state üzerinde anında güncellenir | 0 TL |
| **Çift Görünüm (FOTO / CAD)** | Kart üstü `FOTO` ↔ `CAD` anahtarı | Öncelikli gerçek `/media/studio/<SKU>-<FIN>-<SZ>.webp` veya canlı SVG CAD | 0 TL |
| **Gerçek 1:1 DXF & A4 Föy** | `1:1 DXF ↓` / `A4 Şartname ↗` | Sunucuda `/technical/dxf/` & `/technical/sheets/`; çevrimdışıda istemci DXF üretici | 0 TL |
| **RFQ Teklif Sepeti Bağlantısı** | `+ Teklife Ekle` | Doğrudan `app.js` `insert()` / `added()` / `#cnt` senkronu | 0 TL |
| **Bağlamsal Dock (`#corpWa`)** | Ürün/kategori/iletişim sayfasına göre başlık | `detectSiteContext()` + derin kaydırmada `.pbtCollapsed` kompakt mod | 0 TL |
| **Ticari Eskalasyon & Devir** | `"10 adet Almanya sevkiyat ve proje fiyati"` | Form otomatik açılır → `/api/concierge/escalate` + `/api/lead` + WhatsApp brifing | 0 TL |
| **Sıfır Halüsinasyon & Gap Log** | Katalog dışı bilinmeyen soru | Tahmin yürütmez, `pb_concierge_gaps` kaydı atar ve Proje Masasına yönlendirir | 0 TL |
| **İzole Nginx Rate-Limit** | `CF-IPCountry` + `limit_req` (`20r/m`) | Sunucu tarafında ülke tespiti ve spam koruması | 0 TL |

---

## 4. `#corpWa` HTML Fail-Safe Kancası (`source/build.cjs` & `contact-page.cjs`)

JavaScript kapalıyken doğrudan WhatsApp Proje Masası'nı açar; JavaScript açıkken `concierge.js` tarafından yakalanarak **PROJECT TERMINAL // 01** panelini açar:

```html
<a id="corpWa" class="corpWaDock" href="https://wa.me/905393333303?text=Merhaba%20POURBLOCK%20Proje%20Ekibi%2C%20kurumsal%20mimari%20mobilya%20koleksiyonunuz%20hakk%C4%B1nda%20bilgi%20ve%20proje%20teklifi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" aria-label="POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası">
  <span class="corpWaEmblem">
    <svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none">
      <path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/>
      <rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/>
      <path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/>
      <path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/>
      <path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/>
    </svg>
  </span>
  <span class="corpWaCopy">
    <span class="corpWaBrand" translate="no">POURBLOCK</span>
    <span class="corpWaLead">Projenizi konuşalım.</span>
    <span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>WhatsApp · Proje masası</span></span>
  </span>
  <span class="corpWaArrow" aria-hidden="true">
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg>
  </span>
</a>
```

---

## 5. Tam Kaynak Kod — `POURBLOCK 4/site/css/concierge.css`

```css
/* POURBLOCK — PROJECT TERMINAL // 01 & Quiet-Luxury Corporate WhatsApp Dock
 * Zero-dependency, Zero-overflow (320px..1920px), Obsidian & Champagne-Brass Design System.
 */
@media screen {
  :root {
    --pbt-obsidian: #12110f;
    --pbt-carbon: #151411;
    --pbt-graphite: #1c1a16;
    --pbt-chamber: #22201b;
    --pbt-brass: #c4a877;
    --pbt-brass-deep: #8c643d;
    --pbt-brass-dim: rgba(196, 168, 119, 0.32);
    --pbt-brass-soft: rgba(196, 168, 119, 0.12);
    --pbt-stone: #f4f1ea;
    --pbt-paper: #f6f5f1;
    --pbt-ash: #9e9a8f;
    --pbt-sage: #7fb996;
    --pbt-line: #2d2a23;
    --pbt-head: 'Space Grotesk', Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    --pbt-body: Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    --pbt-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    --pbt-ease: cubic-bezier(0.22, 0.7, 0.26, 1);
  }

  /* =====================================================================
   * 01. QUIET-LUXURY CONTEXT-AWARE #corpWa DOCK (Zero Phone, Zero Neon)
   * ===================================================================== */
  a#corpWa.corpWaDock {
    position: fixed;
    z-index: 12;
    right: max(22px, env(safe-area-inset-right, 0px));
    bottom: max(22px, env(safe-area-inset-bottom, 0px));
    max-width: calc(100vw - 28px);
    display: inline-flex;
    align-items: stretch;
    gap: 0;
    min-height: 76px;
    border-radius: 7px;
    overflow: hidden;
    background: var(--pbt-obsidian);
    color: var(--pbt-stone);
    border: 1px solid rgba(196, 168, 119, 0.46);
    box-shadow: 0 18px 42px rgba(8, 7, 6, 0.44);
    text-decoration: none;
    box-sizing: border-box;
    transition: transform 0.26s var(--pbt-ease), border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.26s ease, bottom 0.24s ease, opacity 0.2s ease;
  }
  a#corpWa.corpWaDock * { box-sizing: border-box; }
  a#corpWa.corpWaDock:hover,
  a#corpWa.corpWaDock:focus-visible {
    color: #ffffff;
    background: #161512;
    border-color: rgba(214, 186, 136, 0.8);
    transform: translateY(-2px);
    box-shadow: 0 22px 52px rgba(8, 7, 6, 0.56);
  }
  a#corpWa.corpWaDock:focus-visible { outline: 2px solid var(--pbt-brass); outline-offset: 4px; }

  a#corpWa.corpWaDock .corpWaEmblem {
    position: relative;
    display: grid;
    place-items: center;
    width: 72px;
    min-height: 74px;
    flex: none;
    background: var(--pbt-chamber);
    border-right: 1px solid rgba(196, 168, 119, 0.16);
    transition: background-color 0.22s ease;
  }
  a#corpWa.corpWaDock:hover .corpWaEmblem { background: #29251f; }
  a#corpWa.corpWaDock .waMark { width: 36px; height: 36px; display: block; }
  a#corpWa.corpWaDock .waMark path { transition: transform 0.22s var(--pbt-ease); }
  a#corpWa.corpWaDock:hover .waMark .waL1 { transform: translate(-1px, -1px); }
  a#corpWa.corpWaDock:hover .waMark .waFrame { transform: translate(0.5px, 0.5px); }

  a#corpWa.corpWaDock .corpWaCopy {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 11px 10px 11px 16px;
    min-width: 0;
    white-space: nowrap;
  }
  a#corpWa.corpWaDock .corpWaBrand {
    font: 500 9.5px/1 var(--pbt-mono);
    letter-spacing: 0.22em;
    color: var(--pbt-brass);
    text-transform: uppercase;
  }
  a#corpWa.corpWaDock .corpWaLead {
    font: 600 16px/1.22 var(--pbt-body);
    letter-spacing: -0.02em;
    color: var(--pbt-stone);
    margin: 5px 0 5px;
  }
  a#corpWa.corpWaDock .corpWaMeta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font: 400 11.5px/1.2 var(--pbt-body);
    color: var(--pbt-ash);
  }
  a#corpWa.corpWaDock .corpWaStatusDot {
    width: 6.5px;
    height: 6.5px;
    border-radius: 50%;
    background: var(--pbt-sage);
    flex: none;
    display: inline-block;
  }
  a#corpWa.corpWaDock .corpWaArrow {
    display: grid;
    place-items: center;
    padding: 0 16px 0 8px;
    color: var(--pbt-brass);
    flex: none;
    transition: transform 0.22s var(--pbt-ease), color 0.22s ease;
  }
  a#corpWa.corpWaDock:hover .corpWaArrow { transform: translate(2px, -2px); color: #dfc391; }

  /* Smart scroll collapse (keeps compact emblem + minimal footprint when deep reading) */
  a#corpWa.corpWaDock.pbtCollapsed { min-height: 54px; }
  a#corpWa.corpWaDock.pbtCollapsed .corpWaCopy,
  a#corpWa.corpWaDock.pbtCollapsed .corpWaArrow { display: none; }
  a#corpWa.corpWaDock.pbtCollapsed .corpWaEmblem { width: 54px; min-height: 52px; border-right: 0; }
  a#corpWa.corpWaDock.pbtCollapsed .waMark { width: 28px; height: 28px; }

  html.locked a#corpWa.corpWaDock,
  body.pbDeskOpen a#corpWa.corpWaDock {
    opacity: 0;
    pointer-events: none;
    transform: translateY(8px);
  }
  body:has(.orderDock:not([hidden])) a#corpWa.corpWaDock {
    bottom: calc(86px + env(safe-area-inset-bottom, 0px));
  }

  /* =====================================================================
   * 02. SIMPLE PROJECT PANEL — light body, big buttons, one clear path
   * ===================================================================== */
  .pbtBackdrop {
    position: fixed; inset: 0; z-index: 980;
    background: rgba(10, 9, 8, 0.5);
    opacity: 0; transition: opacity 0.2s ease;
  }
  .pbtBackdrop.open { opacity: 1; }
  .pbtBackdrop[hidden], .pbtTerminal[hidden] { display: none !important; }
  .pbtTerminal, .pbtTerminal * { box-sizing: border-box; }

  .pbtTerminal {
    position: fixed; z-index: 990;
    right: max(20px, env(safe-area-inset-right, 0px));
    bottom: max(20px, env(safe-area-inset-bottom, 0px));
    width: min(420px, calc(100vw - 24px));
    height: min(640px, calc(100vh - 32px));
    height: min(640px, calc(100dvh - 32px));
    display: flex; flex-direction: column;
    background: var(--pbt-paper); color: #1b1b19;
    border: 1px solid rgba(196, 168, 119, 0.6);
    border-radius: 10px;
    box-shadow: 0 28px 72px rgba(8, 7, 6, 0.5);
    font-family: var(--pbt-body);
    overflow: hidden;
    transform: translateY(12px); opacity: 0;
    transition: transform 0.22s var(--pbt-ease), opacity 0.2s ease;
  }
  .pbtTerminal.open { transform: none; opacity: 1; }

  .pbtHead {
    flex: none; display: flex; align-items: center; justify-content: space-between;
    gap: 8px; padding: 14px 16px;
    background: var(--pbt-obsidian);
    border-bottom: 2px solid var(--pbt-brass);
  }
  .pbtBrand { font: 600 15px/1 var(--pbt-body); letter-spacing: 0.2em; color: var(--pbt-stone); }
  .pbtHeadControls { display: flex; gap: 6px; }
  .pbtMiniBtn {
    min-width: 38px; height: 38px; padding: 0 10px;
    border: 1px solid rgba(196, 168, 119, 0.4); border-radius: 6px;
    background: transparent; color: var(--pbt-stone);
    font: 600 13px/1 var(--pbt-body); cursor: pointer;
  }
  .pbtMiniBtn:hover { background: rgba(196, 168, 119, 0.16); }

  .pbtBody {
    position: relative; flex: 1 1 auto; min-height: 0;
    overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain;
    padding: 18px 16px; display: flex; flex-direction: column; gap: 14px;
    scrollbar-width: thin;
  }
  .pbtHello h3 { margin: 0; font: 600 22px/1.2 var(--pbt-head); letter-spacing: -0.02em; color: #1b1b19; overflow-wrap: break-word; }
  .pbtHello p { margin: 6px 0 0; font: 400 14.5px/1.5 var(--pbt-body); color: #5c5a52; }

  .pbtQuick { display: flex; flex-direction: column; gap: 8px; }
  .pbtQuickBtn {
    width: 100%; min-height: 58px; padding: 10px 14px;
    display: flex; flex-direction: column; justify-content: center; gap: 2px; text-align: left;
    background: #ffffff; color: #1b1b19;
    border: 1.5px solid #ddd8cb; border-radius: 10px; cursor: pointer;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .pbtQuickBtn:hover { border-color: var(--pbt-brass-deep); background: #fcfaf5; }
  .pbtQuickTitle { font: 600 15.5px/1.3 var(--pbt-body); overflow-wrap: break-word; }
  .pbtQuickHint { font: 400 12.5px/1.35 var(--pbt-body); color: #7a776d; }

  /* Neutralise the site-wide form{padding;background} and form input{height;margin} rules */
  .pbtTerminal form.pbtCmdBox { margin: 0; padding: 0; background: transparent; }
  .pbtTerminal form.pbtLeadForm { margin: 0; }
  .pbtTerminal form input.pbtInput, .pbtTerminal form input.pbtField { height: auto; margin: 0; display: block; }
  .pbtTerminal form button { margin: 0; width: auto; }
  .pbtTerminal form .pbtBtn { width: 100%; }
  .pbtCmdRow {
    display: grid; grid-template-columns: minmax(0, 1fr) auto;
    border: 1.5px solid #cfc9ba; border-radius: 10px; background: #ffffff; overflow: hidden;
  }
  .pbtCmdRow:focus-within { border-color: var(--pbt-brass-deep); }
  .pbtInput {
    width: 100%; min-width: 0; min-height: 50px; padding: 10px 14px;
    border: 0; background: transparent; color: #1b1b19; font: 400 15px/1.3 var(--pbt-body);
  }
  .pbtInput::placeholder { color: #8d8a7f; }
  .pbtInput:focus { outline: none; }
  .pbtRunBtn {
    min-height: 50px; padding: 0 18px; border: 0; cursor: pointer;
    background: var(--pbt-obsidian); color: var(--pbt-brass); font: 600 14.5px/1 var(--pbt-body);
  }
  .pbtRunBtn:hover { background: #26231d; }

  .pbtReadout {
    padding: 14px 15px; background: #ffffff;
    border: 1px solid #e2ddd0; border-left: 4px solid var(--pbt-brass); border-radius: 10px;
    display: flex; flex-direction: column; gap: 12px; min-width: 0;
  }
  .pbtReadout[hidden], .pbtStarters[hidden], .pbtLinksWrap[hidden], .pbtNextWrap[hidden] { display: none !important; }
  .pbtAskedEcho {
    font: 500 12.5px/1.4 var(--pbt-body); color: #6f6c62;
    padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px solid #efece3;
    overflow-wrap: break-word;
  }
  .pbtAskedEcho span { font-weight: 600; color: var(--pbt-brass-deep); margin-right: 4px; }
  .pbtReadoutText { font: 400 14.5px/1.6 var(--pbt-body); color: #26241f; overflow-wrap: break-word; }
  .pbtReadoutText strong { font-weight: 600; color: #000; }
  .pbtTail[hidden] { display: none; }
  .pbtMore {
    padding: 0; border: 0; background: none; cursor: pointer;
    color: var(--pbt-brass-deep); font: 600 13.5px/1.4 var(--pbt-body); text-decoration: underline; text-underline-offset: 3px;
  }

  /* Connected Site Links & Smart Follow-Up Questions */
  .pbtStarters, .pbtLinksWrap, .pbtNextWrap {
    display: flex; flex-direction: column; gap: 7px; min-width: 0;
  }
  .pbtLinksWrap, .pbtNextWrap {
    padding-top: 10px; border-top: 1px solid #efece3;
  }
  .pbtSubLabel {
    font: 600 11.5px/1.2 var(--pbt-body); letter-spacing: 0.04em;
    text-transform: uppercase; color: #7a766c;
  }
  .pbtSmartLinks {
    display: flex; flex-wrap: wrap; gap: 6px; min-width: 0;
  }
  .pbtSmartLink {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 34px; max-width: 100%; padding: 6px 11px; border-radius: 999px;
    background: #f6f3ec; color: #2c2923;
    border: 1px solid #dcd5c5;
    font: 600 12.5px/1.25 var(--pbt-body); text-decoration: none;
    overflow-wrap: break-word; text-align: center;
    transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
  }
  .pbtSmartLink:hover { border-color: var(--pbt-brass-deep); background: #efe8d8; color: #12110f; }
  .pbtSmartLink.is-accent {
    background: var(--pbt-obsidian); color: var(--pbt-brass); border-color: var(--pbt-obsidian);
  }
  .pbtSmartLink.is-accent:hover { background: #26231d; color: #fff; }

  .pbtChipGrid {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; min-width: 0;
  }
  .pbtNextChip {
    width: 100%; min-width: 0; min-height: 38px; padding: 7px 10px;
    display: flex; align-items: center; justify-content: flex-start; text-align: left;
    border-radius: 8px; border: 1px solid #dcd6c8;
    background: #fbfaf6; color: #25231e;
    font: 500 12.5px/1.3 var(--pbt-body); cursor: pointer;
    overflow-wrap: break-word;
    transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }
  .pbtNextChip:hover { border-color: var(--pbt-brass-deep); background: #f4ede0; color: #12110f; }

  .pbtUnits { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .pbtUnit { background: #ffffff; border: 1px solid #ddd8cb; border-radius: 10px; overflow: hidden; min-width: 0; }
  .pbtUnitPhoto {
    position: relative;
    height: 172px; background: #0f0e0c; padding: 8px;
    display: flex; align-items: center; justify-content: center; overflow: hidden;
  }
  .pbtUnitPhoto.is-photo { background: #f6f5f1; }
  .pbtUnitPhoto img, .pbtUnitPhoto svg { width: 100%; height: 100%; object-fit: contain; display: block; }
  .pbtPhotoToggle {
    position: absolute; top: 8px; right: 8px; z-index: 2;
    min-height: 30px; padding: 4px 10px; border-radius: 999px;
    background: rgba(18, 17, 15, 0.86); color: #f4f1ea;
    border: 1px solid rgba(196, 168, 119, 0.55);
    font: 600 11.5px/1 var(--pbt-body); cursor: pointer;
  }
  .pbtPhotoToggle:hover { background: var(--pbt-obsidian); color: var(--pbt-brass); }
  .pbtUnitBody { padding: 14px 15px 15px; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .pbtUnitHeadRow { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; min-width: 0; }
  .pbtUnitName { margin: 0; font: 600 18.5px/1.2 var(--pbt-head); color: #1b1b19; overflow-wrap: break-word; }
  .pbtUnitCode { font: 500 11.5px/1.2 var(--pbt-mono); color: var(--pbt-brass-deep); white-space: nowrap; }
  .pbtUnitSub { margin: 0; font: 400 13.5px/1.4 var(--pbt-body); color: #5c5a52; overflow-wrap: break-word; }
  .pbtUnitDim { margin: 0; font: 500 12.5px/1.3 var(--pbt-mono); color: var(--pbt-brass-deep); }
  .pbtUnitDim span { white-space: nowrap; }

  .pbtInlineConfig {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px; padding: 8px 0 4px; border-top: 1px solid #efece3; min-width: 0;
  }
  .pbtSwatchesRow { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
  .pbtChoices { display: flex; flex-wrap: wrap; gap: 5px; }
  .pbtChoice {
    min-height: 32px; padding: 0 9px; border: 1.5px solid #cfc9ba; border-radius: 7px;
    background: #fff; color: #1b1b19; font: 500 12.5px/1 var(--pbt-body); cursor: pointer; white-space: nowrap;
  }
  .pbtChoice.is-on { border-color: var(--pbt-brass-deep); background: #f6efe2; font-weight: 600; }
  .pbtSwatch { width: 30px; height: 30px; padding: 2.5px; border: 1.5px solid #cfc9ba; border-radius: 7px; background: #fff; cursor: pointer; }
  .pbtSwatch span { display: block; width: 100%; height: 100%; border-radius: 4px; }
  .pbtSwatch.is-on { border-color: var(--pbt-brass-deep); box-shadow: 0 0 0 1px var(--pbt-brass-deep); }

  .pbtBtnRow { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 2px; }
  .pbtDocLinks {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;
    padding-top: 6px; border-top: 1px solid #efece3;
  }
  .pbtDocLinks a {
    min-height: 34px; padding: 5px 8px; border-radius: 7px;
    display: inline-flex; align-items: center; justify-content: center; text-align: center;
    background: #f8f6f0; border: 1px solid #e2dcd0; color: #403d36;
    font: 600 12px/1.2 var(--pbt-mono); text-decoration: none; overflow-wrap: break-word;
  }
  .pbtDocLinks a:hover { border-color: var(--pbt-brass-deep); color: var(--pbt-brass-deep); background: #f3ede1; }
  .pbtBtn {
    min-height: 48px; min-width: 0; padding: 8px 10px; border-radius: 8px;
    display: inline-flex; align-items: center; justify-content: center; text-align: center;
    font: 600 14.5px/1.25 var(--pbt-body); cursor: pointer; text-decoration: none;
    overflow-wrap: break-word; border: 1.5px solid transparent;
  }
  .pbtBtn.is-dark { background: var(--pbt-obsidian); color: var(--pbt-stone); }
  .pbtBtn.is-dark:hover { background: #2a261f; color: #fff; }
  .pbtBtn.is-line { background: #fff; color: #1b1b19; border-color: #cfc9ba; }
  .pbtBtn.is-line:hover { border-color: var(--pbt-brass-deep); color: var(--pbt-brass-deep); }
  .pbtBtn.is-brass { background: var(--pbt-brass); color: var(--pbt-obsidian); }
  .pbtBtn.is-brass:hover { background: #d6bc8a; color: #000; }
  .pbtBtn.is-done { background: #e6f3ea; color: #1d5a35; border-color: #9fcfae; }

  .pbtDetails { margin-top: 12px; border-top: 1px solid #ece8dc; padding-top: 10px; }
  .pbtDetails summary { cursor: pointer; font: 600 14px/1.4 var(--pbt-body); color: var(--pbt-brass-deep); }
  .pbtDetailsBody { display: flex; flex-direction: column; gap: 12px; padding-top: 12px; }
  .pbtRow { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .pbtLbl { font: 500 12.5px/1.2 var(--pbt-body); color: #7a776d; }
  .pbtChoices { display: flex; flex-wrap: wrap; gap: 6px; }
  .pbtChoice {
    min-height: 40px; padding: 0 12px; border: 1.5px solid #cfc9ba; border-radius: 8px;
    background: #fff; color: #1b1b19; font: 500 13.5px/1 var(--pbt-body); cursor: pointer;
  }
  .pbtChoice.is-on { border-color: var(--pbt-brass-deep); background: #f6efe2; font-weight: 600; }
  .pbtSwatch { width: 40px; height: 40px; padding: 3px; border: 1.5px solid #cfc9ba; border-radius: 8px; background: #fff; cursor: pointer; }
  .pbtSwatch span { display: block; width: 100%; height: 100%; border-radius: 4px; }
  .pbtSwatch.is-on { border-color: var(--pbt-brass-deep); box-shadow: 0 0 0 1px var(--pbt-brass-deep); }

  .pbtLeadForm {
    display: none; flex-direction: column; gap: 8px; padding: 14px;
    background: #ffffff; border: 1.5px solid var(--pbt-brass); border-radius: 10px;
  }
  .pbtLeadForm.is-open { display: flex; }
  .pbtLeadTitle { font: 600 16px/1.3 var(--pbt-body); color: #1b1b19; }
  .pbtField {
    width: 100%; min-width: 0; min-height: 48px; padding: 8px 12px;
    border: 1.5px solid #cfc9ba; border-radius: 8px; background: #fff; color: #1b1b19;
    font: 400 15px/1.3 var(--pbt-body);
  }
  .pbtField:focus { outline: none; border-color: var(--pbt-brass-deep); }
  .pbtToast {
    padding: 12px 14px; border-radius: 8px; background: #e6f3ea; border: 1px solid #9fcfae;
    color: #1d5a35; font: 500 14px/1.5 var(--pbt-body); overflow-wrap: anywhere;
  }

  .pbtFooter {
    flex: none; padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
    background: #fff; border-top: 1px solid #e2ddd0;
    display: flex; flex-direction: column; align-items: stretch; gap: 8px;
  }
  .pbtWaBig { width: 100%; min-height: 52px; font-size: 16px; }
  .pbtCallLink {
    align-self: center; padding: 4px 8px; border: 0; background: none; cursor: pointer;
    color: #5c5a52; font: 500 14px/1.3 var(--pbt-body); text-decoration: underline; text-underline-offset: 3px;
  }
  .pbtCallLink:hover { color: var(--pbt-brass-deep); }

  /* =====================================================================
   * 03. RESPONSIVE — zero overflow 320px .. 1920px
   * ===================================================================== */
  @media (max-width: 768px) {
    a#corpWa.corpWaDock { min-height: 60px; border-radius: 6px; right: max(14px, env(safe-area-inset-right, 0px)); bottom: max(14px, env(safe-area-inset-bottom, 0px)); }
    body:has(.orderDock:not([hidden])) a#corpWa.corpWaDock { bottom: calc(86px + env(safe-area-inset-bottom, 0px)); }
    a#corpWa.corpWaDock .corpWaEmblem { width: 56px; min-height: 58px; }
    a#corpWa.corpWaDock .waMark { width: 30px; height: 30px; }
    a#corpWa.corpWaDock .corpWaCopy { padding: 8px 6px 8px 12px; }
    a#corpWa.corpWaDock .corpWaBrand { font-size: 8.5px; letter-spacing: 0.16em; }
    a#corpWa.corpWaDock .corpWaLead { font-size: 13.5px; margin: 3px 0 3px; }
    a#corpWa.corpWaDock .corpWaMeta { font-size: 10px; gap: 5px; }
    a#corpWa.corpWaDock .corpWaStatusDot { width: 5.5px; height: 5.5px; }
    a#corpWa.corpWaDock .corpWaArrow { padding: 0 12px 0 6px; }
    a#corpWa.corpWaDock .corpWaArrow svg { width: 14px; height: 14px; }
  }
  @media (max-width: 560px) {
    .pbtTerminal { inset: 0; width: 100%; height: 100vh; height: 100dvh; right: 0; bottom: 0; border: 0; border-radius: 0; }
    .pbtHead { padding-top: calc(14px + env(safe-area-inset-top, 0px)); }
    .pbtInput, .pbtField { font-size: 16px; }
  }
  @media (max-width: 400px) {
    .pbtBody { padding: 14px 12px; }
    .pbtHello h3 { font-size: 20px; }
    .pbtUnitPhoto { height: 150px; }
  }
  @media (max-width: 360px) {
    .pbtChipGrid { grid-template-columns: minmax(0, 1fr); }
  }
  @media (max-width: 340px) {
    .pbtBtnRow, .pbtDocLinks { grid-template-columns: minmax(0, 1fr); }
  }
  @media (max-width: 370px) {
    a#corpWa.corpWaDock .corpWaCopy, a#corpWa.corpWaDock .corpWaArrow { display: none; }
    a#corpWa.corpWaDock { min-height: 52px; }
    a#corpWa.corpWaDock .corpWaEmblem { width: 52px; min-height: 52px; border-right: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    a#corpWa.corpWaDock, .pbtTerminal, .pbtBackdrop { transition: none !important; animation: none !important; }
  }
}

@media print {
  a#corpWa.corpWaDock, .pbtTerminal, .pbtBackdrop { display: none !important; }
}
```

---

## 6. Tam Kaynak Kod — `POURBLOCK 4/site/js/concierge.js`

```javascript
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
      { id: 'size', label: 'Ölçüme uygun ürün bul', hint: 'Duvar boşluğunuzu veya mekânı yazın' },
      { id: 'quote', label: 'Fiyat / teklif almak istiyorum', hint: 'Hızlı proje dönüşü isteyin' },
      { id: 'cad', label: 'Çizim (DXF) ve şartname indir', hint: '1:1 AutoCAD ve A4 föyler' }
    ],
    sizePrompt: 'Duvar boşluğunuzun genişliğini ve kullanım alanını yazın; sığan en uygun modelleri ve alternatiflerini hemen çıkaralım. Örnek: **185 cm klinik kahve köşesi**',
    cmdPlaceholder: 'Ölçü veya sorunuzu yazın...',
    cmdRun: 'Sor',
    askedPrefix: 'Sorunuz:',
    linksTitle: 'İlgili Sayfa ve Bölümler',
    nextTitle: 'Bağlantılı Sorular & Alternatifler',
    startersTitle: 'Örnek sorular (tıklayıp deneyin)',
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
      { id: 'size', label: 'Find a product for my space', hint: 'Enter wall width or room type' },
      { id: 'quote', label: 'Get a price / quotation', hint: 'Request a project callback' },
      { id: 'cad', label: 'Download CAD (DXF) & spec', hint: 'Free 1:1 AutoCAD & A4 sheets' }
    ],
    sizePrompt: 'Type your available wall width and room type; we will match fitting models and alternatives. Example: **185 cm clinic coffee unit**',
    cmdPlaceholder: 'Enter size or question...',
    cmdRun: 'Ask',
    askedPrefix: 'Your question:',
    linksTitle: 'Related Pages & Components',
    nextTitle: 'Connected Questions & Alternatives',
    startersTitle: 'Try asking',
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
    var enHits = (f.match(/\b(hello|width|niche|coffee|reception|desk|clinic|office|lobby|price|sample|shipping|plumbing|drawing|spec|quote|munich|germany|frankfurt|larger|smaller|finish|apply|switch)\b/g) || []).length;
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

    if (model.collection === 'coffee') {
      var counterH = Math.round(90 * scale);
      var counterY = floorY - counterH;
      var cols = sizeKey === 'S' ? 3 : 4;
      var colW = drawW / cols;
      for (var c = 1; c < cols; c++) {
        var cx = Math.round(x0 + c * colW);
        svg += '<line x1="' + cx + '" y1="' + counterY + '" x2="' + cx + '" y2="' + floorY + '" stroke="#c4a877" stroke-opacity="0.55" stroke-width="0.9"/>';
      }
      svg += '<line x1="' + x0 + '" y1="' + counterY + '" x2="' + (x0 + drawW) + '" y2="' + counterY + '" stroke="#f4f1ea" stroke-width="1.5"/>';

      if (model.cadStyle !== 'low_counter') {
        var portalPad = Math.max(8, Math.round(drawW * 0.11));
        var nicheTop = y0 + Math.max(10, Math.round(drawH * 0.18));
        svg += '<rect x="' + (x0 + portalPad) + '" y="' + nicheTop + '" width="' + (drawW - portalPad * 2) + '" height="' + (counterY - nicheTop) + '" fill="' + fin.secondary + '" fill-opacity="0.34" stroke="#c4a877" stroke-width="1"/>';
        svg += '<line x1="' + (x0 + portalPad + 3) + '" y1="' + (nicheTop + 2) + '" x2="' + (x0 + drawW - portalPad - 3) + '" y2="' + (nicheTop + 2) + '" stroke="#ffe3a3" stroke-width="1.8"/>';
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
   * STAGE 3: MULTI-TURN & COMPOUND QUERY BRAIN (100% LOCAL, ZERO COST)
   * ========================================================================= */
  function solveUserQuery(rawQuery) {
    var lang = detectLanguage(rawQuery);
    activeLang = lang;

    var folded = foldText(rawQuery);
    var ph = applyPhoneticFixes(folded);
    var norm = ph.text;
    var qWords = norm.split(' ').filter(Boolean);
    var dim = extractDimensions(norm);

    state.correctionLog = ph.fixes.length ? ph.fixes.join(', ') : '';

    var activeSku = state.displayedSkus[0] || state.lockedSku || 'PB-TP-01';
    var activeModel = findModel(activeSku) || kb.models[0];
    var activeVar = getVariant(activeModel.sku);

    var matchedFinish = null;
    kb.finishes.forEach(function (f) {
      (f.tokens || []).forEach(function (tok) {
        if (fuzzyPhraseScore(norm, qWords, tok) >= 0.85) matchedFinish = f;
      });
    });

    var asksLarger = /\b(buyuk|buyugu|genis|genisi|larger|wider|bigger|next size)\b/.test(norm);
    var asksSmaller = /\b(kucuk|kucugu|dar|dari|smaller|narrower|compact size)\b/.test(norm) && !dim.cm && qWords.length <= 6;
    var asksPair = /\b(takim|eslestir|uyumlu banko|uyumlu kahve|kombin|pair|matching desk|suite)\b/.test(norm);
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

    // Score Knowledge Topics
    var matchedTopics = [];
    (kb.knowledgeTopics || []).forEach(function (topic) {
      var bestTopicScore = 0;
      topic.keywords.forEach(function (kw) {
        var sc = fuzzyPhraseScore(norm, qWords, kw);
        if (sc > bestTopicScore) bestTopicScore = sc;
      });
      if (bestTopicScore >= 0.78) matchedTopics.push({ topic: topic, score: bestTopicScore });
    });
    matchedTopics.sort(function (a, b) { return b.score - a.score; });

    // Score Models
    var wantsReception = fuzzyPhraseScore(norm, qWords, 'karsilama') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'banko') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'bankosu') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'danisma') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'resepsiyon') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'hasta kabul') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'reception') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'desk') >= 0.82;

    var wantsCoffee = fuzzyPhraseScore(norm, qWords, 'kahve') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'kosesi') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'ikram') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'kiosk') >= 0.8 ||
      fuzzyPhraseScore(norm, qWords, 'ada') >= 0.86 ||
      fuzzyPhraseScore(norm, qWords, 'konsol') >= 0.82 ||
      fuzzyPhraseScore(norm, qWords, 'coffee') >= 0.78 ||
      fuzzyPhraseScore(norm, qWords, 'refreshment') >= 0.78;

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
      var minRef = wantsReception ? 'Strata (PB-RX-04 · min. 160 cm)' : 'Vitrina Gola (PB-KS-02 · min. 106 cm)';
      return {
        readout: lang === 'tr'
          ? 'ÖLÇÜ TOLERANS UYARISI: Belirttiğiniz **' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** alan, standart modüler koleksiyonumuzun en dar modülünden (**' + minRef + '**) daha küçüktür. Özel ölçü revizyon uygunluğu için iletişim bilginizi aşağıdan Proje Masamıza iletin.'
          : 'DIMENSIONAL ALERT: Your **' + dim.cm + ' cm (' + (dim.cm * 10) + ' mm)** clearance is narrower than our most compact standard unit (**' + minRef + '**). Submit your contact below for bespoke millwork evaluation.',
        skus: [],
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
      var rxPick = scoredModels.find(function (x) { return x.model.collection === 'reception'; });
      var cfPick = scoredModels.find(function (x) { return x.model.collection === 'coffee'; });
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
        if (matchedTopics.length) pairText += ' ' + (lang === 'tr' ? matchedTopics[0].topic.answerTr : matchedTopics[0].topic.answerEn);
        return {
          readout: pairText,
          skus: [rxPick.model.sku, cfPick.model.sku],
          escalate: matchedTopics.some(function (t) { return t.topic.escalate; })
        };
      }
    }

    var hasStrongModel = scoredModels.length > 0 && (scoredModels[0].score >= 0.68 || dim.cm !== null);
    var hasTopic = matchedTopics.length > 0;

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
          parts.push(lang === 'tr' ? mt.topic.answerTr : mt.topic.answerEn);
          if (mt.topic.escalate) shouldEscalate = true;
          if (!chosenSkus.length && mt.topic.suggestSkus && mt.topic.suggestSkus.length) {
            chosenSkus = mt.topic.suggestSkus.slice(0, 2);
            chosenSkus.forEach(function (s) { getVariant(s); });
          }
        });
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

  function formatRich(s) {
    return escHtml(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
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
    if (bEl) { bEl.textContent = brandText; bEl.setAttribute('translate', 'no'); }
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
    var plain = String(text || '');
    var sentences = plain.replace(/\n+/g, ' ¶ ').match(/.+?[.!?](?=\s|$)/g) || [plain];
    var head = '';
    var i = 0;
    while (i < sentences.length && (head.length < 340 || i < 2)) { head += (head ? ' ' : '') + sentences[i]; i++; }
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

  function buildStarterChips() {
    var isTr = activeLang === 'tr';
    if (state.contextKey === 'product' && state.lockedSku) {
      var lm = findModel(state.lockedSku);
      var nm = lm ? (isTr ? lm.nameTr : lm.nameEn) : state.lockedSku;
      return isTr ? [
        [nm + ' 180 cm alana sığar mı?', state.lockedSku + ' 180 cm bosluga sigar mi'],
        ['Su tesisatı gerekir mi?', state.lockedSku + ' su tesisati ve gider gerekiyor mu'],
        ['Uyumlu modelle takım yap', 'Uyumlu modelle takım yap'],
        ['Asansör ve kapıdan geçer mi?', 'Asansöre ve kapıdan sığar mı?']
      ] : [
        ['Fits in 180 cm space?', 'Does ' + state.lockedSku + ' fit in 180 cm space?'],
        ['Is plumbing required?', 'Does ' + state.lockedSku + ' require water plumbing?'],
        ['Pair with matching model', 'Pair with matching desk or suite'],
        ['Elevator & doorway access?', 'Does it fit through standard elevators?']
      ];
    }
    if (state.contextKey === 'reception') {
      return isTr ? [
        ['2 kişilik plaza bankosu', '2 kisilik karsilama bankosu'],
        ['Klinik oturarak kayıt bankosu', 'Klinik hasta kabul oturarak kayit bankosu'],
        ['200 cm kompakt ofis bankosu', '200 cm bosluga uygun kompakt ofis bankosu'],
        ['Banko + kahve köşesi takımı', 'Lobi bankosu ve uyumlu kahve kosesi takimi']
      ] : [
        ['2-person plaza reception desk', 'Two receptionist corporate plaza desk'],
        ['Seated clinic check-in desk', 'Wheelchair accessible clinic reception desk'],
        ['Compact desk under 200 cm', 'Compact office reception desk under 200 cm'],
        ['Reception + coffee suite', 'Coordinated reception desk and coffee station suite']
      ];
    }
    return isTr ? [
      ['180 cm alana kahve köşesi', '180 cm boslugum var tesisatsiz ofis kahve kosesi'],
      ['Klinik banko + ikram takımı', 'Klinik hasta kabul bankosu ve kapali kahve unitesı takimi'],
      ['58 cm kahve makinesi sığar mı?', '58 cm yuksekliginde kahve makinemiz ust nise sigar mi'],
      ['2 kişilik karşılama bankosu', '2 kisilik karsilama bankosu ve kablo gizleme']
    ] : [
      ['Coffee unit for 180 cm space', 'Plumbing-free office coffee station for 180 cm niche'],
      ['Clinic desk + pantry suite', 'Clinic reception desk and hygienic refreshment unit suite'],
      ['Fits 58 cm coffee machine?', 'Does a 58 cm tall coffee machine fit inside upper bay?'],
      ['2-person reception desk', 'Two receptionist plaza desk with concealed wiring']
    ];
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
      } else {
        pushLink(isTr ? '6 Banko Modelini Karşılaştır →' : 'Compare All 6 Reception Desks →', buildSiteHref('karsilama-bankolari', 'reception-desks', 'reception-desks.html', 'karsilama-bankolari.html'), 'class="pbtSmartLink" data-nav-spa="1"');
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
              '<h4 class="pbtUnitName" translate="no">' + escHtml(activeLang === 'tr' ? m.nameTr : m.nameEn) + '</h4>' +
              '<span class="pbtUnitCode" translate="no">' + escHtml(m.sku + ' · ' + v.finish) + '</span>' +
            '</div>' +
            '<p class="pbtUnitSub">' + escHtml((activeLang === 'tr' ? m.subTr : m.subEn) + ' · ' + (activeLang === 'tr' ? finObj.nameTr : finObj.nameEn)) + '</p>' +
            '<p class="pbtUnitDim" translate="no"><span>' + wCm + ' × ' + m.depth + ' × ' + m.height + ' cm</span></p>' +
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

    // Contextual starter chips when no question has been asked yet
    var startersBox = deskEl.querySelector('[data-t-starters]');
    if (!state.lastReadout) {
      var starters = buildStarterChips();
      startersBox.hidden = false;
      startersBox.innerHTML =
        '<span class="pbtSubLabel">' + escHtml(copy.startersTitle) + '</span>' +
        '<div class="pbtChipGrid">' +
          starters.map(function (pair) {
            return '<button type="button" class="pbtNextChip" data-ask-q="' + escHtml(pair[1]) + '">' + escHtml(pair[0]) + '</button>';
          }).join('') +
        '</div>';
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
          '<div class="pbtChipGrid">' +
            nextQs.map(function (pair) {
              return '<button type="button" class="pbtNextChip" data-ask-q="' + escHtml(pair[1]) + '">' + escHtml(pair[0]) + '</button>';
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

  async function runTerminalQuery(queryStr, modeId) {
    var clean = String(queryStr || '').trim();
    if (!clean) return;
    if (modeId) state.activeMode = modeId;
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
        '<span class="pbtBrand" translate="no">POURBLOCK</span>' +
        '<div class="pbtHeadControls">' +
          '<button type="button" class="pbtMiniBtn" data-term-lang-toggle translate="no"></button>' +
          '<button type="button" class="pbtMiniBtn" data-term-close>×</button>' +
        '</div>' +
      '</header>' +
      '<div class="pbtBody">' +
        '<div class="pbtHello"><h3 data-t-hello></h3><p data-t-hellosub></p></div>' +
        '<div class="pbtQuick" data-t-quick></div>' +
        '<form class="pbtCmdBox"><div class="pbtCmdRow">' +
          '<input class="pbtInput" type="text" autocomplete="off">' +
          '<button class="pbtRunBtn" type="submit"></button>' +
        '</div></form>' +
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
        state.lastReadout = '';
        renderTerminalState(false);
        syncDockButton();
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
    activeLang = document.body?.getAttribute('data-lang') === 'en' ? 'en' : (typeof en === 'boolean' ? (en ? 'en' : 'tr') : activeLang);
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
    runQuery: function (q) { openTerminal(q); },
    solveUserQuery: solveUserQuery,
    renderCadSvg: buildOrthographicCadSvg,
    detectLanguage: detectLanguage,
    extractDimensions: extractDimensions
  };
  window.PBConcierge = window.PBProjectTerminal;
})();
```

---

## 7. Tam Kaynak Kod — `POURBLOCK 4/source/concierge-index.cjs`

```javascript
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
  montj: 'montaj', sartnme: 'sartname', sigarmi: 'sigar', buzdolb: 'buzdolabi'
};

const KNOWLEDGE_TOPICS = [
  {
    id: 'UTIL-PLUMBING',
    keywords: ['su tesisati', 'tesisat', 'tesisatsiz', 'gider', 'sebeke', 'boru', 'musluk', 'plumbing', 'water line', 'drain', 'mains water', 'piping'],
    titleTr: 'SU TESİSATI & TAK-ÇALIŞTIR KURGU',
    titleEn: 'PLUMBING & PLUG-AND-PLAY PROTOCOL',
    answerTr: 'POURBLOCK kahve istasyonları (ada kurgulu Atrium hariç) standart olarak **sabit su ve gider tesisatı gerektirmez** (fişe tak-çalıştır). Alt dolapta **19L damacana / pompa bölmesi** veya soğutucu yuvası hazırdır. Şebeke suyu ve gideri olan şantiyelerde arka servis boşluğundan doğrudan şebeke bağlantısı da yapılabilir.',
    answerEn: 'Seven of eight POURBLOCK coffee stations operate **plumbing-free (plug-and-play)** as standard via concealed **19L bottle/pump** or cooler bays. Rear service cavities also allow optional mains water/drainage connection.',
    suggestSkus: ['PB-TP-01', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'UTIL-FRIDGE-COOLER',
    keywords: ['mini buzdolabi', 'buzdolabi', 'sut sogutucu', 'sogutucu', 'sebil', 'damacana', 'ice maker', 'fridge', 'refrigerator', 'milk cooler', 'water dispenser', 'bottled'],
    titleTr: 'MİNİ BUZDOLABI, SOĞUTUCU & DAMACANA YUVASI',
    titleEn: 'UNDER-COUNTER FRIDGE, COOLER & BOTTLE BAY',
    answerTr: '**Nova Portal (PB-TP-01)** ve **Monte Linea (PB-TP-02)** modellerinde havalandırma menfezli **600 mm standart tezgâh altı soğutucu yuvası** (cihaz hariç) yer alır; **Zenith (PB-TP-03)** ve **Coffee Point (PB-KS-01)** gizli 19L damacana/hazne bölmesi sunar.',
    answerEn: '**Nova Portal (PB-TP-01)** and **Monte Linea (PB-TP-02)** integrate a ventilated **600 mm under-counter commercial mini-cooler bay** (appliance excluded), while **Zenith (PB-TP-03)** and **Coffee Point (PB-KS-01)** house concealed 19L bottle/tank bays.',
    suggestSkus: ['PB-TP-01', 'PB-TP-02'],
    escalate: false
  },
  {
    id: 'UTIL-STEAM-MOISTURE',
    keywords: ['buhar', 'nem', 'sisme', 'su dokulurse', 'dayanikli', 'kabarma', 'islak', 'steam', 'moisture', 'swelling', 'waterproof', 'spill'],
    titleTr: 'BUHAR, NEM & SIVI DAYANIM DİSİPLİNİ',
    titleEn: 'STEAM, MOISTURE & SPILL PROTECTION',
    answerTr: 'Tüm gövdeler **%100 18 mm 1. sınıf yüksek yoğunluklu MDFLAM**, kenarlar poliüretan tutkallı **2 mm darbe/nem bariyerli ABS bant**, ıslak hazırlık tezgâhları ise **38 mm neme ve ısıya dayanıklı HPL** olarak üretilir. Cihaz nişi yüksekliği (**520–680 mm**) buhar tahliyesine uygundur.',
    answerEn: 'Carcasses use **100% 18 mm Grade-1 MDFLAM** sealed with polyurethane-bonded **2 mm moisture-barrier ABS edging** and **38 mm HPL worktops**. Bay clearances (**520–680 mm H**) prevent steam condensation build-up.',
    suggestSkus: ['PB-TP-02', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'UTIL-ELECTRICAL-CABLE',
    keywords: ['elektrik', 'priz', 'sigorta', 'amper', 'watt', 'kablo', 'led', 'aydinlatma', 'trafo', 'monitor', 'electrical', 'power', 'socket', 'circuit', 'cable', 'grommet', 'lighting'],
    titleTr: 'ELEKTRİK YÜKÜ, KABLO GİZLEME & 3000K COB LED',
    titleEn: 'ELECTRICAL LOAD, CABLE SPINE & 3000K COB LED',
    answerTr: 'Tüm ünitelerde **3000K sıcak beyaz COB LED** aydınlatma ve gizli kablo kanalı standarttır. Standart makineler için müstakil **230V topraklı 16A hat** önerilir. Bankolarda monitör ve POS kabloları gizli yatay kablo tavasından zemin buatına görünmeden iner.',
    answerEn: 'Integrated **3000K warm white COB LED** lighting and concealed cable raceways are standard. A dedicated **230V grounded 16A circuit** is recommended for coffee stations. Reception desks route monitor/POS cables through internal troughs to floor boxes.',
    suggestSkus: ['PB-RX-05', 'PB-TP-01'],
    escalate: false
  },
  {
    id: 'LOG-ELEVATOR-MODULAR',
    keywords: ['asansor', 'asansore', 'kapidan', 'kac parca', 'tasima', 'dar merdiven', 'kat', 'elevator', 'lift', 'doorway', 'pieces', 'modular blocks', 'staircase'],
    titleTr: 'ASANSÖR & KAPI GEÇİŞİ (MODÜLER BLOK SEVKİYAT)',
    titleEn: 'ELEVATOR & DOORWAY ACCESS (MODULAR BLOCKS)',
    answerTr: 'Büyük genişlikli banko ve kahve üniteleri (**240–380 cm**) tek parça kütle yerine standart **80–90 cm bina kapıları ve yük asansörlerinden rahatça geçen modüler alt gruplar (knock-down)** hâlinde sevk edilip katta birleştirilir.',
    answerEn: 'Wide desks and coffee stations (**240–380 cm**) ship in **modular knock-down sub-assemblies** engineered to clear standard **80–90 cm doorways and freight elevators**, locking cleanly together on-site.',
    suggestSkus: ['PB-RX-06', 'PB-TP-01'],
    escalate: false
  },
  {
    id: 'INST-ASSEMBLY-FLOOR',
    keywords: ['montaj', 'kurulum', 'terazi', 'egri zemin', 'duvara sabitleme', 'ayak', 'assembly', 'installation', 'leveling', 'uneven floor', 'anchoring'],
    titleTr: 'SAHA MONTAJI, TERAZİ AYAKLARI & SABİTLEME',
    titleEn: 'SITE ASSEMBLY, LEVELING PLINTH & ANCHORING',
    answerTr: 'İzmir atölyemizde ön üretimi tamamlanan modüller sahada kesim/toz olmadan hızla kurulur; alt bazadaki gizli terazi ayar ayakları zemin eğimini dengeler ve yüksek kahve modüllerinde devrilme önleyici duvar ankraj noktası bulunur.',
    answerEn: 'Factory-prepared modules assemble cleanly on-site with minimal dust; concealed plinth levelers handle floor variation and tall coffee stations include anti-tip wall anchor brackets.',
    suggestSkus: ['PB-TP-01', 'PB-RX-01'],
    escalate: false
  },
  {
    id: 'OPS-WASTE-CUPS',
    keywords: ['cop', 'atik', 'posa', 'bardak', 'dispanser', 'pecete', 'temizlik', 'waste', 'trash', 'chute', 'grounds', 'cup dispenser'],
    titleTr: 'GİZLİ ÇÖP ATIK KAPAĞI & BARDAK DİSPANSERİ',
    titleEn: 'CONCEALED WASTE CHUTE & CUP ORGANIZATION',
    answerTr: '**Zenith (PB-TP-03)** gömme atık halkası, **Coffee Point (PB-KS-01)** ise **3 × Ø124 mm** dikey bardak dispenseri ve kilitli atık/su haznesi bölmesi içerir.',
    answerEn: '**Zenith (PB-TP-03)** includes a recessed countertop waste ring, while **Coffee Point (PB-KS-01)** integrates **3 × Ø124 mm** cup dispensers and lockable water/waste storage.',
    suggestSkus: ['PB-TP-03', 'PB-KS-01'],
    escalate: false
  },
  {
    id: 'CLINIC-ADA-HYGIENE',
    keywords: ['engelli', 'tekerlekli sandalye', 'ada', 'dezenfektan', 'alkol', 'steril', 'hijyenik', 'wheelchair', 'accessible', 'disinfectant', 'hygiene'],
    titleTr: 'ENGELLİ (ADA) ERİŞİMİ & KLİNİK DEZENFEKSİYON',
    titleEn: 'ADA WHEELCHAIR ACCESS & CLINICAL HYGIENE',
    answerTr: '**Clinica Pure (PB-RX-02)** hasta kabul bankosu **750 mm oturarak/tekerlekli sandalye erişimine uygun** kayıt kanadına sahiptir. **FIN-03 (Alabaster Beyaz & İskandinav Meşe)** dezenfektan silimine uygun mat yüzeyiyle sağlık yapılarında tercih edilir.',
    answerEn: '**Clinica Pure (PB-RX-02)** pairs a 1100 mm standing desk with a **750 mm seated / wheelchair-accessible bay**. **FIN-03 (Alabaster White & Nordic Oak)** withstands routine clinical sanitization.',
    suggestSkus: ['PB-RX-02', 'PB-TP-03'],
    escalate: false
  },
  {
    id: 'MAT-CARCASS-LOGO',
    keywords: ['malzeme', 'mdf', 'mdflam', 'sunta', 'suntalam', 'mentese', 'ray', 'frenli', 'logo', 'isimlik', 'tabela', 'samet', 'material', 'carcass', 'hardware', 'hinge', 'branding', 'nameplate'],
    titleTr: '18 MM 1. SINIF MDFLAM, DONANIM & KURUMSAL LOGO',
    titleEn: '18 MM GRADE-1 MDFLAM, HARDWARE & LOGO',
    answerTr: 'POURBLOCK üretiminde **kesinlikle suntalam kullanılmaz**. Tüm gövdeler **%100 18 mm (gönye birleşimlerde 36 mm) 1. sınıf MDFLAM**, **2 mm ABS kenar bandı**, **38 mm HPL tezgâh** ve **Samet** frenli ray/menteşe donanımıyla üretilir. Ön cepheye kurumsal logo/isimlik eklenebilir.',
    answerEn: '**Zero particleboard**: fabricated exclusively from **100% 18 mm (36 mm mitred) Grade-1 MDFLAM**, **2 mm ABS edging**, **38 mm HPL worktops**, and **Samet** soft-close hardware, with optional front-fascia corporate logo preparation.',
    suggestSkus: ['PB-RX-05', 'PB-TP-02'],
    escalate: false
  },
  {
    id: 'MAT-SAMPLES',
    keywords: ['numune', 'kartela', 'renk ornegi', 'malzeme kutusu', 'sample', 'swatch', 'finish box', 'material sample'],
    titleTr: 'YÜZEY KARTELASI & NUMUNE TALEBİ (FIN 01–04)',
    titleEn: 'ARCHITECTURAL SURFACE SAMPLES (FIN 01–04)',
    answerTr: 'Mimarlık ofisleri ve kurumsal satınalma ekipleri için **FIN-01, FIN-02, FIN-03 ve FIN-04** yüzey numunesi talebinizi aşağıdaki aktarım panelinden veya iletişim sayfamızdan doğrudan Proje Masamıza iletebilirsiniz.',
    answerEn: 'Architectural studios and procurement teams can request **FIN-01 through FIN-04** finish samples directly via the Project Desk dispatch bar below.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'CAD-DXF-ARCHIVE',
    keywords: ['autocad', 'dxf', 'dwg', 'cizim', 'cad', 'sartname', 'teknik foy', 'a4', 'svg', 'bim', 'revit', 'sketchup', 'drawing', 'spec sheet', 'datasheet'],
    titleTr: '1:1 MM AUTOCAD DXF & A4 TEKNİK ŞARTNAME ARŞİVİ',
    titleEn: '1:1 MM AUTOCAD DXF & A4 SPECIFICATION LIBRARY',
    answerTr: '14 modelin tamamı için üyeliksiz **42 adet gerçek 1:1 mm AutoCAD R2000 (.DXF)**, **126 ortografik SVG** ve **336 adet tek sayfa A4 Teknik Şartname föyü** hazırdır. Aşağıdaki model kartından **1:1 DXF İndir** veya **A4 Şartname** tuşuna basarak hemen erişebilirsiniz.',
    answerEn: 'Open, login-free access to **42 true-scale 1:1 mm AutoCAD R2000 (.DXF)** blocks, **126 orthographic SVGs** and **336 printable A4 Spec Sheets**. Use **1:1 DXF** or **A4 Spec** on any card below.',
    suggestSkus: ['PB-TP-01', 'PB-RX-05'],
    escalate: false
  },
  {
    id: 'LOG-EXPORT-DELIVERY',
    keywords: ['teslim', 'teslimat', 'termin', 'kac gun', 'nakliye', 'kargo', 'avrupa', 'almanya', 'ingiltere', 'hollanda', 'fransa', 'ihracat', 'gumruk', 'euro', 'fatura', 'shipping', 'delivery', 'lead time', 'europe', 'germany', 'frankfurt', 'munich', 'uk', 'london', 'export', 'customs', 'invoice'],
    titleTr: 'ÜRETİM TERMİNİ, TÜRKİYE & AVRUPA SEVKİYATI',
    titleEn: 'LEAD TIME, TURKEY & EUROPEAN LOGISTICS',
    answerTr: 'POURBLOCK İzmir üretim merkezinden **Türkiye geneli ve Avrupa** kurumsal projelerine modüler alt gruplar (knock-down) hâlinde sevkiyat yapar. Üretim takvimi, sandıklama ve navlun planı sipariş adedi ile teslim şehrine göre Proje Masası tarafından kesinleştirilir.',
    answerEn: 'POURBLOCK manufactures in Izmir, Turkey and ships commercial millwork across **Turkey and Europe** in modular knock-down assemblies. Exact crating, production schedule and freight quote are confirmed per order volume and destination city.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'COMM-TRADE-PARTNER',
    keywords: ['bayilik', 'bayi', 'mimar indirimi', 'is birligi', 'yuklenici', 'muteahhit', 'ihale', 'oem', 'dealer', 'distributor', 'architect trade', 'contractor', 'tender', 'partnership'],
    titleTr: 'MİMAR, YÜKLENİCİ & BAYİ PROJE İŞ BİRLİĞİ',
    titleEn: 'ARCHITECT, CONTRACTOR & TRADE PARTNERSHIP',
    answerTr: 'Mimarlık stüdyoları, anahtar teslim ofis/klinik yüklenicileri ve kurumsal bayiler için proje bazlı iş birliği ve 1:1 şartname desteği sunuyoruz. Firma bilginizi aşağıdaki panelden doğrudan Proje Masamıza iletebilirsiniz.',
    answerEn: 'We support architectural practices, fit-out contractors and trade partners with project-based terms and 1:1 CAD specifications. Share your studio details below.',
    suggestSkus: [],
    escalate: true
  },
  {
    id: 'COMM-PRICE-CUSTOM',
    keywords: ['fiyat', 'fiyati', 'kac tl', 'kac lira', 'kac euro', 'maliyet', 'butce', 'iskonto', 'indirim', 'teklif', 'ozel olcu', 'ozel uretim', 'ozel renk', 'ral', 'duvardan duvara', 'price', 'pricing', 'cost', 'how much', 'quote', 'discount', 'custom size', 'bespoke', 'custom color'],
    titleTr: 'PROJE FİYATLANDIRMA & ÖZEL ÖLÇÜ MASASI',
    titleEn: 'COMMERCIAL QUOTATION & BESPOKE MILLWORK DESK',
    answerTr: 'POURBLOCK’ta perakende liste fiyatı uygulanmaz; her proje seçilen genişlik (**S / M / L**), yüzey (**FIN-01..04**), adet, logo kapsamı ve teslim şehrine göre **B2B proje teklifi** olarak fiyatlandırılır. Standart dışı özel ölçü ve fiyat talepleriniz için özeti aşağıdan **WhatsApp** ile gönderebilir veya iletişim bilginizi bırakabilirsiniz.',
    answerEn: 'POURBLOCK operates strictly on **project-based B2B quotation** tailored to width (**S / M / L**), finish (**FIN-01..04**), quantity, signage scope and destination city (bespoke dimensions reviewed by engineering). Transmit your brief via **WhatsApp** or leave your contact below.',
    suggestSkus: [],
    escalate: true
  }
];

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

  const clientPayload = {
    version: '3.0',
    meta: {
      brand: 'POURBLOCK',
      terminalCode: 'PROJECT TERMINAL // 01',
      originTr: 'İzmir, Türkiye',
      originEn: 'Izmir, Turkey',
      whatsapp: '905393333303',
      email: 'info@pourblock.com',
      siteRoot: 'https://pourblock.com/'
    },
    contactEmail: 'info@pourblock.com',
    waNumber: '905393333303',
    contextProfiles: CONTEXT_PROFILES,
    models,
    finishes,
    suites,
    faqs,
    phoneticFixes: PHONETIC_FIXES,
    knowledgeTopics: KNOWLEDGE_TOPICS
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
```

---

## 8. Tam Kaynak Kod — `POURBLOCK 4/source/lead-server.py`

```python
#!/usr/bin/env python3
"""POURBLOCK B2B Lead, Grounded Specification Concierge & Escalation Daemon (127.0.0.1:9091)."""
from __future__ import annotations

import collections
import datetime as dt
import fcntl
import html
import json
import os
import re
import smtplib
import subprocess
import threading
import time
import unicodedata
import urllib.request
from email.message import EmailMessage
from email.utils import formataddr, formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
STORE_PATH = Path(os.environ.get("PB_LEADS_FILE", "/var/lib/pourblock/leads.jsonl"))
GROUNDING_PATH = Path(os.environ.get("PB_GROUNDING_FILE", str(BASE_DIR / "concierge-grounding.json")))
WEBHOOK_URL = os.environ.get("PB_LEAD_WEBHOOK_URL", "").strip()
SENDMAIL_BIN = Path(os.environ.get("PB_SENDMAIL_BIN", "/usr/sbin/sendmail"))
SMTP_HOST = os.environ.get("PB_SMTP_HOST", "127.0.0.1").strip()
SMTP_PORT = int(os.environ.get("PB_SMTP_PORT", "25"))
MAIL_TO = os.environ.get("PB_LEAD_MAIL_TO", "info@pourblock.com").strip()
MAIL_FROM = os.environ.get("PB_LEAD_MAIL_FROM", "info@pourblock.com").strip()
DISABLE_MAIL = os.environ.get("PB_DISABLE_MAIL", "0").strip() == "1"

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip()
RATE_LIMIT_PER_MIN = int(os.environ.get("CONCIERGE_RATE_LIMIT_PER_MIN", "15"))
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "").strip()

HOST = "127.0.0.1"
PORT = int(os.environ.get("PB_LEAD_PORT", "9091"))
MAX_BYTES = 49152
EMAIL_RE = re.compile(r"^[^@\s<>()]{1,64}@[^@\s<>()]+\.[^@\s<>()]{2,24}$")
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
HDR_CLEAN_RE = re.compile(r"[\r\n\x00-\x1f\x7f]+")

_RATE_LOCK = threading.Lock()
_IP_HITS: dict[str, collections.deque[float]] = {}
_CACHE_LOCK = threading.Lock()
_LLM_CACHE: collections.OrderedDict[str, dict[str, Any]] = collections.OrderedDict()
_GROUNDING_DB: dict[str, Any] | None = None


def load_grounding() -> dict[str, Any]:
    global _GROUNDING_DB
    if _GROUNDING_DB is not None:
        return _GROUNDING_DB
    if GROUNDING_PATH.exists():
        try:
            _GROUNDING_DB = json.loads(GROUNDING_PATH.read_text(encoding="utf-8"))
            return _GROUNDING_DB
        except Exception:
            pass
    _GROUNDING_DB = {"models": [], "finishes": [], "suites": [], "faqs": [], "topicsEn": [], "topicsTr": []}
    return _GROUNDING_DB


def check_rate_limit(ip: str) -> bool:
    now = time.monotonic()
    with _RATE_LOCK:
        dq = _IP_HITS.setdefault(ip, collections.deque())
        while dq and now - dq[0] > 60.0:
            dq.popleft()
        if len(dq) >= RATE_LIMIT_PER_MIN:
            return False
        dq.append(now)
        return True


def clean_str(val: Any, max_len: int = 200) -> str:
    if not isinstance(val, str):
        return ""
    return CTRL_RE.sub("", val).strip()[:max_len]


def clean_hdr(val: str, max_len: int = 150) -> str:
    return HDR_CLEAN_RE.sub(" ", val).strip()[:max_len]


def norm_text(val: str) -> str:
    folded = (
        val.lower()
        .replace("ğ", "g")
        .replace("ü", "u")
        .replace("ş", "s")
        .replace("ı", "i")
        .replace("İ", "i")
        .replace("ö", "o")
        .replace("ç", "c")
    )
    decomposed = unicodedata.normalize("NFD", folded)
    stripped = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9.,+\-\s]", " ", stripped)).strip()


def classify_source(referrer: str, ai_header: str) -> str:
    if ai_header:
        return f"ai:{ai_header}"
    r = referrer.lower()
    for key, dom in (
        ("ai:chatgpt", "chatgpt.com"),
        ("ai:openai", "openai.com"),
        ("ai:perplexity", "perplexity.ai"),
        ("ai:claude", "claude.ai"),
        ("ai:gemini", "gemini.google.com"),
        ("ai:copilot", "copilot.microsoft.com"),
        ("search:google", "google."),
        ("search:bing", "bing.com"),
        ("search:yandex", "yandex."),
    ):
        if dom in r:
            return key
    return "direct_or_referral" if r else "direct"


def append_jsonl(record: dict[str, Any]) -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
    line = (json.dumps(record, ensure_ascii=False) + "\n").encode("utf-8")
    fd = os.open(str(STORE_PATH), os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o600)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        os.write(fd, line)
    finally:
        fcntl.flock(fd, fcntl.LOCK_UN)
        os.close(fd)


def send_email_message(msg: EmailMessage) -> None:
    if DISABLE_MAIL or not MAIL_TO:
        return
    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=8) as smtp:
            smtp.send_message(msg, from_addr=MAIL_FROM, to_addrs=[MAIL_TO])
        return
    except Exception:
        pass
    if SENDMAIL_BIN.exists():
        try:
            subprocess.run(
                [str(SENDMAIL_BIN), "-t", "-i", "-f", MAIL_FROM],
                input=msg.as_bytes(),
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=8,
                check=False,
            )
        except Exception:
            pass


def send_telegram_alert(text: str) -> None:
    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        return
    try:
        url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
        payload = json.dumps({"chat_id": TELEGRAM_CHAT_ID, "text": text[:3900]}).encode("utf-8")
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
        urllib.request.urlopen(req, timeout=4).close()
    except Exception:
        pass


def build_email_message(record: dict[str, Any]) -> EmailMessage:
    is_trade = record.get("kind") == "trade"
    company = clean_hdr(str(record.get("company", "")))
    name = clean_hdr(str(record.get("name", "")))
    reply_email = clean_hdr(str(record.get("email", "")))
    phone = clean_hdr(str(record.get("phone", "")), 48)
    city = clean_hdr(str(record.get("city", "")))
    notes = str(record.get("notes", "")).strip()
    items: list[dict[str, Any]] = list(record.get("items") or [])
    item_count = int(record.get("itemCount") or 0)

    if is_trade:
        subject = f"[POURBLOCK İş Birliği / CAD] {company} — {name}"
        heading = "Mimar & Bayi İş Birliği Talebi"
    else:
        suffix = f" ({item_count} Ünite)" if item_count > 0 else ""
        subject = f"[POURBLOCK Teklif Talebi] {company} — {name}{suffix}"
        heading = "Kurumsal Proje & Teklif Talebi (RFQ)"

    lines = [
        f"POURBLOCK — {heading}",
        "=" * 56,
        f"Tarih (UTC) : {record.get('ts', '-')}",
        f"Firma       : {company or '-'}",
        f"Ad Soyad    : {name or '-'}",
        f"E-posta     : {reply_email or '-'}",
        f"Telefon     : {phone or '-'}",
        f"Şehir/Ülke  : {city or '-'}",
        f"Dil / Ülke  : {str(record.get('lang', 'tr')).upper()} / {record.get('country') or '-'}",
        f"Kaynak      : {record.get('source', '-')}",
        f"Sayfa URL   : {record.get('pageUrl') or '-'}",
    ]

    if items:
        lines.extend(["", "SEÇİLEN MİMARİ MODÜLLER:", "-" * 56])
        for idx, it in enumerate(items, 1):
            dim_parts = [f"{it.get('widthCm', 0)} cm"]
            if it.get("depthCm") and it.get("heightCm"):
                dim_parts = [f"{it.get('widthCm', 0)}×{it.get('depthCm')}×{it.get('heightCm')} cm"]
            brand_txt = f" | Kurumsal: {it['branding']}" if it.get("branding") else ""
            lines.append(
                f"{idx:02d}. {it.get('qty', 1)} × {it.get('model', '-')} "
                f"({it.get('sku', '-')} / {it.get('size', '-')} / {' '.join(dim_parts)}) "
                f"— {it.get('finish', '-')} {it.get('finishLabel', '')}{brand_txt}"
            )

    if notes:
        lines.extend(["", "PROJE NOTU / TALEP DETAYI:", "-" * 56, notes])

    lines.extend(["", "-" * 56, "POURBLOCK Architectural Modules · https://pourblock.com"])
    text_body = "\n".join(lines)

    esc = html.escape
    meta_rows = "".join(
        f'<tr><td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#63635f;width:140px;font-size:13px">{esc(k)}</td>'
        f'<td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#191917;font-size:13px;font-weight:500">{v}</td></tr>'
        for k, v in (
            ("Talep Türü", esc(heading)),
            ("Firma", esc(company or "-")),
            ("Ad Soyad", esc(name or "-")),
            ("E-posta", f'<a href="mailto:{esc(reply_email)}" style="color:#8c643d;text-decoration:none">{esc(reply_email)}</a>' if reply_email else "-"),
            ("Telefon", esc(phone or "-")),
            ("Şehir / Ülke", esc(city or "-")),
            ("Dil / Kaynak", esc(f"{str(record.get('lang', 'tr')).upper()} · {record.get('country') or '-'} · {record.get('source', '-')}")),
            ("Sayfa", esc(str(record.get("pageUrl") or "-"))),
            ("Tarih (UTC)", esc(str(record.get("ts") or "-"))),
        )
    )

    items_html = ""
    if items:
        rows_buf: list[str] = []
        for it in items:
            b_val = str(it.get("branding") or "").strip()
            b_sub = f'<br><span style="font-size:12px;color:#63635f">{esc(b_val)}</span>' if b_val else ""
            rows_buf.append(
                "<tr>"
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-family:monospace;font-size:12px;color:#8c643d">{esc(str(it.get("sku", "-")))}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:13px;color:#191917"><strong>{esc(str(it.get("model", "-")))}</strong>{b_sub}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:12px;color:#191917">{esc(str(it.get("size", "-")))} ({esc(str(it.get("widthCm", 0)))} cm)</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:12px;color:#191917">{esc(str(it.get("finish", "-")))} · {esc(str(it.get("finishLabel", "")))}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:13px;font-weight:600;text-align:right;color:#191917">× {int(it.get("qty", 1))}</td>'
                "</tr>"
            )
        item_trs = "".join(rows_buf)
        items_html = (
            '<h3 style="margin:24px 0 10px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#63635f">Seçilen Mimari Modüller</h3>'
            '<table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #dfdfd9">'
            '<thead><tr style="background:#f6f5f1;text-align:left">'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">KOD</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">MODEL</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">ÖLÇÜ</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">YÜZEY</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9;text-align:right">ADET</th>'
            f'</tr></thead><tbody>{item_trs}</tbody></table>'
        )

    notes_html = (
        '<h3 style="margin:24px 0 10px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#63635f">Proje Notu ve Talep Detayı</h3>'
        f'<div style="padding:14px 16px;background:#f6f5f1;border-left:3px solid #8c643d;color:#191917;font-size:13px;line-height:1.6;white-space:pre-wrap">{esc(notes)}</div>'
        if notes
        else ""
    )

    html_body = (
        '<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f6f5f1;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif;color:#191917">'
        '<div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #dfdfd9;padding:28px 32px">'
        '<div style="border-bottom:2px solid #191917;padding-bottom:14px;margin-bottom:20px">'
        '<div style="font-size:11px;letter-spacing:0.18em;color:#8c643d;font-weight:600">POURBLOCK · ARCHITECTURAL MODULES</div>'
        f'<h2 style="margin:6px 0 0;font-size:20px;font-weight:600;color:#191917">{esc(heading)}</h2>'
        '</div>'
        f'<table style="width:100%;border-collapse:collapse">{meta_rows}</table>'
        f'{items_html}{notes_html}'
        '<div style="margin-top:26px;padding-top:14px;border-top:1px solid #dfdfd9;font-size:11px;color:#63635f">'
        'Bu bildirim <a href="https://pourblock.com" style="color:#191917">pourblock.com</a> proje formu üzerinden otomatik iletilmiştir. '
        'Yanıtla (Reply) düğmesi doğrudan talep sahibinin e-posta adresine yönlenir.'
        '</div></div></body></html>'
    )

    msg = EmailMessage()
    msg["From"] = formataddr(("POURBLOCK Proje Masası", MAIL_FROM))
    msg["To"] = MAIL_TO
    if reply_email and EMAIL_RE.match(reply_email):
        msg["Reply-To"] = formataddr((name or company, reply_email))
    msg["Subject"] = subject
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain="pourblock.com")
    msg["X-Mailer"] = "POURBLOCK-LeadEngine/3.0"
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")
    return msg


def build_escalation_email(record: dict[str, Any]) -> EmailMessage:
    sid = clean_hdr(str(record.get("session_id", "PB-DESK")), 20)
    contact = clean_hdr(str(record.get("contact", "")), 150)
    company = clean_hdr(str(record.get("company", "")), 120)
    topic = clean_hdr(str(record.get("topic", "Proje Masası Teknik Dönüş")), 140)
    country = clean_hdr(str(record.get("country") or "-"), 12)
    active_sku = clean_hdr(str(record.get("active_sku") or "-"), 32)
    page_url = clean_hdr(str(record.get("page_url") or "-"), 300)
    transcript: list[dict[str, str]] = list(record.get("transcript") or [])

    subject = f"[POURBLOCK PROJECT DESK · {sid}] {country} — {topic[:72]}"

    t_lines = [
        f"{'MÜŞTERİ' if row.get('role') == 'user' else 'ASİSTAN'}: {row.get('text', '')}"
        for row in transcript
    ]
    text_body = "\n".join([
        f"POURBLOCK PROJECT DESK ESKALASYON BİLDİRİMİ [{sid}]",
        "=" * 58,
        f"Tarih (UTC)   : {record.get('ts', '-')}",
        f"İletişim      : {contact}",
        f"Firma / Şehir : {company or '-'}",
        f"Ülke / Dil    : {country} / {str(record.get('lang', 'tr')).upper()}",
        f"Aktif Model   : {active_sku}",
        f"Konu / Soru   : {topic}",
        f"Sayfa URL     : {page_url}",
        "",
        "SOHBET GEÇMİŞİ:",
        "-" * 58,
        *(t_lines or ["-"]),
        "",
        "-" * 58,
        "POURBLOCK Architectural Modules · https://pourblock.com",
    ])

    esc = html.escape
    contact_cell = (
        f'<a href="mailto:{esc(contact)}" style="color:#8c643d;font-weight:600">{esc(contact)}</a>'
        if EMAIL_RE.match(contact)
        else esc(contact)
    )
    meta_rows = "".join(
        f'<tr><td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#63635f;width:140px;font-size:13px">{esc(k)}</td>'
        f'<td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#191917;font-size:13px;font-weight:500">{v}</td></tr>'
        for k, v in (
            ("Oturum Kodu", f"<code>{esc(sid)}</code>"),
            ("İletişim", contact_cell),
            ("Firma / Şehir", esc(company or "-")),
            ("Ülke / Dil", esc(f"{country} · {str(record.get('lang', 'tr')).upper()}")),
            ("İncelenen SKU", esc(active_sku)),
            ("Konu / Talep", esc(topic)),
            ("Sayfa", esc(page_url)),
            ("Tarih (UTC)", esc(str(record.get("ts", "-")))),
        )
    )
    chat_html = "".join(
        f'<div style="margin-bottom:10px;padding:10px 12px;background:{"#191917" if row.get("role") == "user" else "#f6f5f1"};'
        f'color:{"#f6f5f1" if row.get("role") == "user" else "#191917"};border-left:3px solid {"#d5ab6b" if row.get("role") == "user" else "#8c643d"};font-size:13px;line-height:1.5">'
        f'<div style="font-size:10px;letter-spacing:0.1em;opacity:0.75;margin-bottom:4px">{"MÜŞTERİ" if row.get("role") == "user" else "PROJE MASASI ASİSTANI"}</div>'
        f'{esc(str(row.get("text", "")))}</div>'
        for row in transcript
    )

    html_body = (
        '<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f6f5f1;font-family:Inter,-apple-system,Segoe UI,Arial,sans-serif;color:#191917">'
        '<div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #dfdfd9;padding:28px 32px">'
        '<div style="border-bottom:2px solid #191917;padding-bottom:14px;margin-bottom:20px">'
        '<div style="font-size:11px;letter-spacing:0.18em;color:#8c643d;font-weight:600">POURBLOCK · PROJECT DESK CONCIERGE</div>'
        f'<h2 style="margin:6px 0 0;font-size:19px;font-weight:600;color:#191917">Teknik / Ticari Dönüş Talebi ({esc(sid)})</h2>'
        '</div>'
        f'<table style="width:100%;border-collapse:collapse">{meta_rows}</table>'
        '<h3 style="margin:22px 0 10px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#63635f">Görüşme Özeti</h3>'
        f'{chat_html or "<p>-</p>"}'
        '</div></body></html>'
    )

    msg = EmailMessage()
    msg["From"] = formataddr(("POURBLOCK Project Desk", MAIL_FROM))
    msg["To"] = MAIL_TO
    if EMAIL_RE.match(contact):
        msg["Reply-To"] = formataddr((company or f"Visitor {sid}", contact))
    msg["Subject"] = subject
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain="pourblock.com")
    msg["X-Mailer"] = "POURBLOCK-Concierge/3.0"
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")
    return msg


def synthesize_grounded_concierge(payload: dict[str, Any], country: str) -> dict[str, Any]:
    """Zero-dependency grounded concierge reasoning: optional Gemini JSON + deterministic 100-topic synthesis."""
    db = load_grounding()
    lang = "en" if clean_str(payload.get("lang"), 5) == "en" else "tr"
    query = clean_str(payload.get("query"), 800)
    active_sku = clean_str(payload.get("active_sku"), 24)
    active_size = clean_str(payload.get("active_size"), 4) or "M"
    active_finish = clean_str(payload.get("active_finish"), 12)
    candidates = [clean_str(x, 24) for x in (payload.get("candidate_skus") or [])[:4] if isinstance(x, str)]
    history = payload.get("history") if isinstance(payload.get("history"), list) else []

    cache_key = f"{lang}:{active_sku}:{norm_text(query)}"
    with _CACHE_LOCK:
        if cache_key in _LLM_CACHE:
            _LLM_CACHE.move_to_end(cache_key)
            return _LLM_CACHE[cache_key]

    models_by_sku = {m["sku"]: m for m in db.get("models", [])}
    picked_model = (
        models_by_sku.get(candidates[0])
        if candidates and candidates[0] in models_by_sku
        else models_by_sku.get(active_sku)
    )

    # 1. Optional Gemini 2.5 Flash grounded JSON synthesis when GEMINI_API_KEY is configured
    if GEMINI_API_KEY:
        try:
            topics = db.get("topicsTr" if lang == "tr" else "topicsEn", [])
            q_tokens = [t for t in norm_text(query).split() if len(t) >= 3]
            scored_topics = sorted(
                topics,
                key=lambda tp: sum(2 if tok in norm_text(tp.get("title", "")) else (1 if tok in norm_text(tp.get("body", "")) else 0) for tok in q_tokens),
                reverse=True,
            )[:6]
            topic_context = "\n\n".join(f"[{tp['id']}] {tp['title']}\n{tp['body'][:2200]}" for tp in scored_topics)
            compact_models = [
                {
                    "sku": m["sku"],
                    "name": m["nameTr"] if lang == "tr" else m["nameEn"],
                    "collection": m["collection"],
                    "widthsCm": m["widthsCm"],
                    "depthCm": m["depthCm"],
                    "heightCm": m["heightCm"],
                    "defaultFinish": m["defaultFinish"],
                    "plumbingFree": m.get("plumbingFree"),
                    "hasCooler": m.get("hasCooler"),
                    "summary": m["summaryTr"] if lang == "tr" else m["summaryEn"],
                }
                for m in db.get("models", [])
            ]
            sys_prompt = (
                "You are POURBLOCK Project Desk, the B2B architectural specification concierge for POURBLOCK (Izmir, Turkey; serving TR & Europe). "
                "STRICT RULES: "
                "1) Use ONLY the provided catalogue JSON and engineering corpus. NEVER invent numerical prices, discounts, lead-time days, or non-catalogue dimensions. "
                f"2) Reply strictly in {'Turkish' if lang == 'tr' else 'English'}, concise B2B architectural tone. "
                "3) If the visitor asks for prices, discounts, custom non-standard sizes (outside S/M/L), custom RAL/natural stone slabs, export freight/customs quotes, or dealership terms, set needs_escalation=true. "
                "4) Return strict JSON: "
                '{"reply":"string","bullets":["string"],"recommended_sku":"PB-.. or null","recommended_size":"S|M|L","recommended_finish":"FIN-01..04","needs_escalation":true|false,"escalation_topic":"string"}'
            )
            api_url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent?key={GEMINI_API_KEY}"
            req_body = {
                "system_instruction": {"parts": [{"text": f"{sys_prompt}\n\nMODELS:\n{json.dumps(compact_models, ensure_ascii=False)}\n\nENGINEERING CORPUS:\n{topic_context}"}]},
                "contents": [{"role": "user", "parts": [{"text": f"Country: {country}\nActive SKU: {active_sku}\nHistory: {json.dumps(history[-4:], ensure_ascii=False)}\nQuestion: {query}"}]}],
                "generationConfig": {"temperature": 0.15, "responseMimeType": "application/json"},
            }
            req = urllib.request.Request(
                api_url,
                data=json.dumps(req_body).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw = json.loads(resp.read().decode("utf-8"))
                parsed = json.loads(raw["candidates"][0]["content"]["parts"][0]["text"])
                if isinstance(parsed, dict) and parsed.get("reply"):
                    with _CACHE_LOCK:
                        _LLM_CACHE[cache_key] = parsed
                        if len(_LLM_CACHE) > 256:
                            _LLM_CACHE.popitem(last=False)
                    return parsed
        except Exception:
            pass

    # 2. Deterministic Zero-Cost Grounded Synthesis over 100 Topics + FAQs + Catalogue
    nq = norm_text(query)
    if not picked_model:
        for m in db.get("models", []):
            if norm_text(m["sku"]).replace(" ", "") in nq.replace(" ", "") or norm_text(m["nameEn"]) in nq or norm_text(m["nameTr"]) in nq:
                picked_model = m
                break

    is_price = bool(re.search(r"\b(fiyat|maliyet|butce|kac tl|lira|iskonto|indirim|odeme|price|pricing|cost|how much|budget|discount)\b", nq))
    is_export_or_lead = bool(re.search(r"\b(teslim|termin|kac gun|nakliye|kargo|ihracat|gumruk|avrupa|almanya|yurtdisi|sandik|montaj|lead time|delivery|ship|shipping|freight|customs|export|europe|germany|frankfurt|london|uk|abroad|international|crating)\b", nq))
    is_custom = bool(re.search(r"\b(ozel olcu|duvardan duvara|ozel renk|ral|dogal mermer|masif tas|bayilik|custom size|bespoke|wall to wall|custom ral|natural stone|marble|dealership)\b", nq))

    rec_sku = picked_model["sku"] if picked_model else None
    rec_size = active_size if active_size in {"S", "M", "L"} else "M"
    rec_fin = active_finish if active_finish in {"FIN-01", "FIN-02", "FIN-03", "FIN-04"} else (picked_model["defaultFinish"] if picked_model else "FIN-01")

    bullets: list[str] = []
    if is_price:
        reply = (
            "POURBLOCK’ta standart perakende fiyat listesi uygulanmaz; her sipariş seçilen modül genişliği (S / M / L), yüzey kodu (FIN-01..FIN-04), ünite adedi, kurumsal logo/isimlik kapsamı ve teslim şehrine göre **B2B proje teklifi** olarak fiyatlandırılır."
            if lang == "tr"
            else "POURBLOCK operates strictly on **project-based B2B quotation** determined by selected modular width (S / M / L), finish pair (FIN-01..FIN-04), unit quantity, custom corporate signage scope, and delivery destination."
        )
        bullets = (
            [
                "• Modülleri **+ Teklife Ekle** ile sepetinize ekleyip tek seferde resmi proje teklifi oluşturabilir veya aşağıdaki karttan doğrudan fiyat dönüşü isteyebilirsiniz.",
                "• Kahve makinesi, mini soğutucu ve su arıtma gibi elektrikli cihazlar ayrıca talep edilmedikçe mobilya kapsamı dışındadır.",
            ]
            if lang == "tr"
            else [
                "• Add units via **+ Add to Quote** to submit a multi-item RFQ schedule, or leave your contact below for direct B2B pricing.",
                "• Appliances (espresso machines, mini-coolers, filtration units) are excluded unless explicitly itemized in your RFQ.",
            ]
        )
        return {
            "reply": reply,
            "bullets": bullets,
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"B2B Fiyat Teklifi ({rec_sku or 'Genel Koleksiyon'}) — {query[:90]}",
        }

    if is_export_or_lead:
        reply = (
            "POURBLOCK İzmir üretim merkezinden **Türkiye geneli ve Avrupa** kurumsal projelerine sevkiyat yapar. Büyük banko ve kahve üniteleri bina yük asansörlerine ve koridor dönüşlerine sığacak şekilde **kilitli modüler alt gruplar (knock-down)** hâlinde sandıklanarak sevk edilir; üretim ve teslim takvimi sipariş adedi ile teslim ülkesine/şehrine göre kesinleştirilir."
            if lang == "tr"
            else "POURBLOCK manufactures in Izmir, Turkey and ships commercial millwork across **Turkey and Europe**. Large reception desks and coffee stations ship in **modular knock-down sub-assemblies** engineered for standard freight elevators, with crating and production schedules confirmed per order volume and destination city."
        )
        return {
            "reply": reply,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"Sevkiyat / Termin ({country or 'Global'}) — {query[:90]}",
        }

    if is_custom:
        reply = (
            "Standart koleksiyonumuz 14 model × 3 genişlik (S / M / L) × 4 yüzey (FIN-01..FIN-04) = 168 konfigürasyondan oluşur. Standart dışı duvardan duvara özel kapama, özel RAL/kaplama, masif doğal taş statik etüdü veya kurumsal bayilik talepleri doğrudan **POURBLOCK Proje Mühendisliği** tarafından değerlendirilir."
            if lang == "tr"
            else "Our standard system covers 14 models × 3 widths (S / M / L) × 4 finishes (FIN-01..FIN-04) = 168 configurations. Wall-to-wall custom infill, bespoke RAL/veneer finishes, solid quarry stone structural engineering, and trade partnerships are reviewed directly by **POURBLOCK Project Engineering**."
        )
        return {
            "reply": reply,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"Özel Üretim / Mimari Revizyon — {query[:90]}",
        }

    # Match against verified B2B FAQs first
    q_tokens = [t for t in nq.split() if len(t) >= 3]
    best_faq = None
    best_faq_hits = 0
    for faq in db.get("faqs", []):
        fq_txt = norm_text((faq["qTr"] + " " + faq["aTr"]) if lang == "tr" else (faq["qEn"] + " " + faq["aEn"]))
        hits = sum(1 for tok in q_tokens if tok in fq_txt)
        if hits > best_faq_hits:
            best_faq_hits = hits
            best_faq = faq

    if best_faq and best_faq_hits >= 2:
        ans = best_faq["aTr"] if lang == "tr" else best_faq["aEn"]
        return {
            "reply": ans,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": False,
            "escalation_topic": "",
        }

    # Fallback: escalate gracefully to Project Director so no technical question goes unanswered
    fallback_reply = (
        "Bu proje detayının şantiye ve atölye standartlarımıza tam uyumu için mimari ekibimizin doğrudan incelemesi en sağlıklı sonucu verecektir. İletişim bilginizi aşağıya bırakırsanız görüşme özetinizle birlikte size dönüş yapalım."
        if lang == "tr"
        else "For accurate workshop and site verification on this project detail, our architectural engineering desk should review your brief directly. Leave your contact below so we can follow up with your full session context."
    )
    return {
        "reply": fallback_reply,
        "bullets": [],
        "recommended_sku": rec_sku,
        "recommended_size": rec_size,
        "recommended_finish": rec_fin,
        "needs_escalation": True,
        "escalation_topic": query[:120],
    }


class LeadHandler(BaseHTTPRequestHandler):
    server_version = "POURBLOCKLead/3.0"

    def log_message(self, fmt: str, *args: Any) -> None:
        return

    def _reply(self, code: int, payload: dict[str, Any]) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> dict[str, Any] | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = -1
        if length <= 0 or length > MAX_BYTES:
            self._reply(413, {"ok": False, "error": "invalid_payload_size"})
            return None
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            self._reply(400, {"ok": False, "error": "invalid_json"})
            return None
        if not isinstance(data, dict):
            self._reply(400, {"ok": False, "error": "invalid_object"})
            return None
        return data

    def _client_ip(self) -> str:
        return (
            clean_str(self.headers.get("X-Real-IP", ""), 64)
            or clean_str(self.headers.get("CF-Connecting-IP", ""), 64)
            or self.client_address[0]
        )

    def _client_country(self) -> str:
        return (
            clean_str(self.headers.get("X-Country", ""), 8)
            or clean_str(self.headers.get("CF-IPCountry", ""), 8)
        )

    def do_POST(self) -> None:
        route_path = self.path.split("?", 1)[0]

        if route_path == "/api/concierge":
            if not check_rate_limit(self._client_ip()):
                self._reply(429, {"ok": False, "error": "rate_limited"})
                return
            data = self._read_json()
            if data is None:
                return
            query = clean_str(data.get("query"), 800)
            if not query:
                self._reply(422, {"ok": False, "error": "empty_query"})
                return
            result = synthesize_grounded_concierge(data, self._client_country())
            self._reply(200, {"ok": True, **result})
            return

        if route_path == "/api/concierge/escalate":
            if not check_rate_limit(self._client_ip()):
                self._reply(429, {"ok": False, "error": "rate_limited"})
                return
            data = self._read_json()
            if data is None:
                return
            contact = clean_str(data.get("contact"), 150)
            if len(contact) < 5:
                self._reply(422, {"ok": False, "error": "invalid_contact"})
                return
            raw_tr = data.get("transcript")
            clean_tr: list[dict[str, str]] = []
            if isinstance(raw_tr, list):
                for row in raw_tr[:16]:
                    if isinstance(row, dict):
                        clean_tr.append({
                            "role": "user" if row.get("role") == "user" else "assistant",
                            "text": clean_str(row.get("text"), 900),
                        })
            record = {
                "ts": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
                "kind": "concierge_escalation",
                "session_id": clean_str(data.get("session_id"), 24) or "PB-DESK",
                "lang": "en" if clean_str(data.get("lang"), 5) == "en" else "tr",
                "country": self._client_country(),
                "contact": contact,
                "company": clean_str(data.get("company"), 120),
                "topic": clean_str(data.get("topic"), 200) or "Proje Masası Teknik Dönüş",
                "active_sku": clean_str(data.get("active_sku"), 24),
                "page_url": clean_str(data.get("page_url"), 400),
                "transcript": clean_tr,
            }
            append_jsonl(record)
            threading.Thread(
                target=lambda: (
                    send_email_message(build_escalation_email(record)),
                    send_telegram_alert(
                        f"⬛ POURBLOCK PROJECT DESK [{record['session_id']}]\n"
                        f"🌍 Ülke: {record['country'] or '-'} | SKU: {record['active_sku'] or '-'}\n"
                        f"📌 Konu: {record['topic']}\n"
                        f"👤 İletişim: {record['contact']} ({record['company'] or '-'})"
                    ),
                ),
                daemon=True,
            ).start()
            self._reply(200, {"ok": True})
            return

        if route_path != "/api/lead":
            self._reply(404, {"ok": False, "error": "not_found"})
            return

        data = self._read_json()
        if data is None:
            return

        kind = clean_str(data.get("kind"), 16)
        if kind not in {"rfq", "trade"}:
            kind = "rfq"
        lang = "en" if clean_str(data.get("lang"), 5) == "en" else "tr"
        company = clean_str(data.get("company"), 150)
        name = clean_str(data.get("name"), 150)
        email = clean_str(data.get("email"), 150)
        phone = clean_str(data.get("phone"), 48)
        city = clean_str(data.get("city"), 150)
        notes = clean_str(data.get("notes"), 1500)
        page_url = clean_str(data.get("pageUrl"), 400)
        referrer = clean_str(data.get("referrer"), 500)

        if not company or not name or not EMAIL_RE.match(email):
            self._reply(422, {"ok": False, "error": "validation_failed"})
            return

        clean_items: list[dict[str, Any]] = []
        raw_items = data.get("items")
        if isinstance(raw_items, list):
            for row in raw_items[:50]:
                if not isinstance(row, dict):
                    continue
                qty = row.get("qty", 1)
                qty_i = qty if isinstance(qty, int) and 1 <= qty <= 9999 else 1
                clean_items.append(
                    {
                        "sku": clean_str(row.get("sku"), 24),
                        "model": clean_str(row.get("model"), 80),
                        "size": clean_str(row.get("size"), 4),
                        "widthCm": row.get("widthCm") if isinstance(row.get("widthCm"), (int, float)) else 0,
                        "depthCm": row.get("depthCm") if isinstance(row.get("depthCm"), (int, float)) else 0,
                        "heightCm": row.get("heightCm") if isinstance(row.get("heightCm"), (int, float)) else 0,
                        "finish": clean_str(row.get("finish"), 16),
                        "finishLabel": clean_str(row.get("finishLabel"), 80),
                        "qty": qty_i,
                        "branding": clean_str(row.get("branding"), 140),
                    }
                )

        ai_hdr = clean_str(self.headers.get("X-AI-Referral", ""), 32)
        country = self._client_country()
        record = {
            "ts": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
            "kind": kind,
            "lang": lang,
            "country": country,
            "source": classify_source(referrer, ai_hdr),
            "company": company,
            "name": name,
            "email": email,
            "phone": phone,
            "city": city,
            "notes": notes,
            "itemCount": sum(x["qty"] for x in clean_items),
            "items": clean_items,
            "pageUrl": page_url,
            "referrer": referrer,
        }

        append_jsonl(record)
        threading.Thread(target=lambda: send_email_message(build_email_message(record)), daemon=True).start()

        if WEBHOOK_URL.startswith("https://"):
            try:
                req = urllib.request.Request(
                    WEBHOOK_URL,
                    data=json.dumps(record, ensure_ascii=False).encode("utf-8"),
                    headers={"Content-Type": "application/json; charset=utf-8"},
                    method="POST",
                )
                urllib.request.urlopen(req, timeout=4).close()
            except Exception:
                pass

        self._reply(200, {"ok": True})


def main() -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
    load_grounding()
    srv = ThreadingHTTPServer((HOST, PORT), LeadHandler)
    srv.serve_forever()


if __name__ == "__main__":
    main()
```

---

## 9. Nginx Proxy & Sunucu Ortam Değişkenleri (`/etc/default/pourblock-lead-api`)

```nginx
# /etc/nginx/sites-available/pourblock.com.conf içinde:
limit_req_zone "$http_cf_connecting_ip:$binary_remote_addr" zone=pb_concierge:10m rate=20r/m;

location = /api/lead {
    proxy_pass http://127.0.0.1:9091;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header CF-Connecting-IP $http_cf_connecting_ip;
    proxy_set_header CF-IPCountry $http_cf_ipcountry;
    proxy_set_header X-Country $http_cf_ipcountry;
}

location ^~ /api/concierge {
    limit_req zone=pb_concierge burst=10 nodelay;
    proxy_pass http://127.0.0.1:9091;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header CF-Connecting-IP $http_cf_connecting_ip;
    proxy_set_header CF-IPCountry $http_cf_ipcountry;
    proxy_set_header X-Country $http_cf_ipcountry;
}
```

```ini
# /etc/default/pourblock-lead-api (chmod 600 — ASLA GitHub'a eklenmez)
PB_LEAD_MAIL_TO="<ADMIN_INBOX>"
PB_LEAD_MAIL_FROM="info@pourblock.com"
PB_SMTP_HOST="127.0.0.1"
PB_SMTP_PORT="25"
# Opsiyonel (tanımlanmazsa sıfır maliyetli deterministik motor çalışır):
GEMINI_API_KEY=""
GEMINI_MODEL="gemini-2.5-flash"
TELEGRAM_BOT_TOKEN=""
TELEGRAM_CHAT_ID=""
```
