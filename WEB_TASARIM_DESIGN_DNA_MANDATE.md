# KW Design DNA v5.0 — Sıfır Doğaçlama (Canonical Blueprint Contract)

> **Kaynak DNA:** `https://www.kw/en/` (Görsel iskelet %100 korunmuştur)
> **Sürüm:** `v5.0 · Zero-Improvisation Canonical` — Gemini, ChatGPT veya Antigravity'nin kendi kafasına göre illüstrasyon/animasyon uydurmasını **tamamen engellemek** için imza bileşenler (çentikler, hareketli zarf SVG + 7 `@keyframes`, orbital halka SVG) **birebir kopyala-yapıştır kanonik kod blokları** olarak sabitlenmiştir. AI bu blokları **değiştiremez, sadeleştiremez, yeniden çizemez.**

---

## 0. Domain Uygunluk Kapısı (Kod Yazmadan Önce Zorunlu Kontrol)

Bu DNA kabuğu **kurumsal / B2B / teknoloji / hizmet / ürün kataloğu / portal** siteleri için tasarlanmıştır.
- **Kural:** Yeni projenin alanı ne olursa olsun, **boş gri kutulara kurum/kaynak adı yazıp "partner logosu" gibi sunmak YASAKTIR.** Gerçek logo/rozet yoksa o bant gerçek metin kartı veya ikonlu güven şeridi olarak kurulur.
- **Kural:** Projeye ait gerçek görseller harici `.webp` dosyası olarak bağlanır; HTML içine dev `base64` fotoğraf gömülmez.

---

## 1. Dokunulmaz DNA İlkeleri (Kırmızı Çizgiler)

Bu 5 imza öğe **her projede birebir korunur**:
1. **Üçlü Renk Dengesi:** Derin lacivert (`#213368` / `#132044` / `#213069`) + canlı gökyüzü mavisi (`#1d90f5`) + soğuk açık gri-beyaz tuval (`#f5f6fa` / `#ffffff`).
2. **Yumuşak Geometrik Köşe Hiyerarşisi:** Input/kart `12px–16px`, koyu özellik kartı & modal `24px`, çerçeveli hero `30px`, çentik kulakçıkları `35px`, birincil butonlar `37px` (hap), arama/aksiyon çubuğu `100px`.
3. **İmza Çentikli (Notched) Mimari:** Hero üst-ortasında `#f5f6fa` ters yarıçaplı menü çentiği (`.center-side`) ve hero alt-ortasında `#f5f6fa` ters yarıçaplı başlık çentiği (`.bottom-curved`).
4. **İkon Destekli Yumuşak Form Kartları:** `#f5f6fa` kart içinde üstte etiket, altta koyu lacivert değer ve sağda `24×24px` tek renk mavi (`#1d90f5`) SVG ikon.
5. **Koyu İmzalı Kabuk:** Alt sayfalarda koyu radyal katmanlı banner (`.inner-banner`) + kaydırmada `#213368` olan `sticky` header + sade `#132044` footer.

---

## 2. Renk & WCAG 2.2 AA Kontrast Token Sistemi (`:root`)

> **65 → 100 Yükseltmesi:** Orijinal `#8a8fa1` metin rengi `#f5f6fa` üzerinde yalnızca **~3.0:1** kontrast verir (WCAG AA başarısız). DNA'nın soğuk gri-mavi hissini koruyarak okunabilir `--kw-muted` (`#525d78` → `#f5f6fa` üzerinde **6.1:1**, `#ffffff` üzerinde **6.6:1**) token'ına yükseltildi.

```css
:root {
  /* Marka — Lacivert */
  --kw-navy-dark: #132044;        /* Footer, koyu kabuk */
  --kw-navy: #213368;             /* Ana başlık, etiket, mobil çekmece, sticky header */
  --kw-navy-card: #213069;        /* Kurumsal koyu özellik kartları */
  --kw-royal: #1a3c9f;            /* Orbital radial vurgu çekirdeği */

  /* Marka — Mavi Vurgu */
  --kw-blue: #1d90f5;             /* Birincil buton, aktif link, ikon, focus ring */
  --kw-blue-text: #0b6bcb;        /* Açık zeminde küçük mavi link metni (AA >= 5.1:1) */
  --kw-blue-deep: #1273d8;        /* Hover / gradient ucu */
  --kw-blue-soft: #dfeefb;        /* Select hover / soft vurgu */
  --kw-blue-box: #e6f0fa;         /* Bilgilendirme / Disclaimer kutusu */
  --kw-blue-muted: #cae2f9;       /* Pasif adım halkası */

  /* Yüzey & Tuval */
  --kw-canvas: #f5f6fa;           /* Sayfa tabanı, input zemini, çentik zemini */
  --kw-surface: #ffffff;          /* Ana içerik kartı, arama çubuğu, kartlar */
  --kw-surface-alt: #fefeff;      /* Yan menü / yükleme kutusu */
  --kw-surface-soft: #f3f6f9;     /* İkincil bölüm zemini */
  --kw-surface-hover: #edf0f7;    /* Liste / kart hover zemini */

  /* Metin (WCAG 2.2 AA Doğrulanmış >= 4.5:1) */
  --kw-ink: #213368;              /* Başlıklar & birincil metin (11.5:1 on white) */
  --kw-ink-body: #344162;         /* Uzun gövde metni (9.3:1 on white) */
  --kw-ink-input: #132044;        /* Form giriş değeri (15.8:1 on white) */
  --kw-muted: #525d78;            /* Etiket / yardımcı metin (6.1:1 on #f5f6fa) */
  --kw-placeholder: #6b7690;      /* Placeholder (4.5:1+ on white / 4.2:1 large) */
  --kw-white: #ffffff;
  --kw-white-80: rgba(255, 255, 255, 0.82); /* Koyu kart alt metni (AA+) */

  /* Çizgi & Sınır */
  --kw-border: #e4e7f0;
  --kw-border-strong: #cfd5e4;
  --kw-border-ring: #aab6eb;

  /* Semantik Durumlar (AA Kontrastlı) */
  --kw-danger: #c63653;
  --kw-danger-bg: rgba(198, 54, 83, 0.10);
  --kw-success: #046c4e;
  --kw-success-bg: rgba(4, 108, 78, 0.10);
  --kw-success-border: rgba(4, 108, 78, 0.28);
  --kw-warning: #92400e;
  --kw-warning-bg: rgba(146, 64, 14, 0.10);

  /* Gradyanlar & Derinlik */
  --kw-hero-overlay: radial-gradient(rgba(3, 8, 21, 0.42) 0%, rgba(3, 8, 21, 0.78) 100%);
  --kw-inner-overlay: radial-gradient(147.28% 465.48% at 148.33% -43.02%, rgba(3, 8, 21, 0.52) 0%, rgba(3, 8, 21, 0.90) 100%);
  --kw-orbit-grad: radial-gradient(72.41% 97.21% at 162.51% -618.67%, #213368 0%, #1a3c9f 100%);
  --kw-shadow-sm: 0 4px 14px rgba(19, 32, 68, 0.06);
  --kw-shadow-md: 0 12px 28px rgba(19, 32, 68, 0.10);
  --kw-shadow-lg: 0 24px 60px rgba(19, 32, 68, 0.18);
  --kw-shadow-btn: 0 10px 22px rgba(29, 144, 245, 0.24);
  --kw-focus-ring: 0 0 0 3px rgba(29, 144, 245, 0.32);

  /* Köşe Yarıçapları */
  --kw-r-sm: 8px;
  --kw-r-md: 12px;
  --kw-r-lg: 16px;
  --kw-r-xl: 24px;
  --kw-r-hero: 30px;
  --kw-r-notch: 35px;
  --kw-r-pill: 37px;
  --kw-r-search: 100px;
  --kw-r-full: 999px;

  /* Akıcı İçerik & Dikey Ritim (Fluid Spacing) */
  --kw-container: min(1320px, 100% - clamp(32px, 6vw, 128px));
  --kw-space-section: clamp(56px, 7vw, 104px);
  --kw-space-card: clamp(24px, 3vw, 40px);
  --kw-space-gap: clamp(16px, 2vw, 28px);

  /* Çentik (Notch) & Üst Scrim Güvenliği */
  --kw-notch-r: 35px;
  --kw-header-scrim: linear-gradient(180deg, rgba(19, 32, 68, 0.56) 0%, rgba(19, 32, 68, 0) 100%);

  /* Hareket Eğrileri */
  --kw-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --kw-t-fast: 0.22s var(--kw-ease-out);
  --kw-t-base: 0.35s var(--kw-ease-out);
  --kw-t-slow: 0.55s var(--kw-ease-out);
}

/* CSS Katman Disiplini (Çakışma / !important Yasağı) */
@layer reset, tokens, layout, components, motion, utilities;
```

### Final Denetim Düzeltmeleri (`v2.0 → v3.0`)
1. **Kesirli DPR Çentik Koruması:** `.center-side` ve `.bottom-curved` ters yarıçaplı `::before` / `::after` kulakçıkları Windows `%125 / %150` ölçeklemede `1px` saç çizgisi bırakmasın diye `box-shadow` yerine `radial-gradient` maske/overlap (`±1px` içe taşma + `isolation: isolate`) ile çizilir.
2. **Üst Header Kontrast Kalkanı:** Hero fotoğrafı ne kadar açık renk olursa olsun beyaz `Dil / Giriş / Teklif` linklerinin **`>=7:1`** okunabilmesi için `.banner-wrapper::before` üzerine `--kw-header-scrim` uygulanır.
3. **Optik Tipografi Cilası:** Tüm başlıklarda `text-wrap: balance;`, gövde paragraflarında `text-wrap: pretty;`, tüm rakamlarda/fiyatlarda/sayaçlarda `font-variant-numeric: tabular-nums;` zorunludur.

---

## 3. Tipografi & Semantik Hijyen Sistemi (10/10)

### Font Eşleşmesi
- **LTR (TR / EN):** **`"Plus Jakarta Sans"`** (Avenir geometrik DNA'sının tam Türkçe/Latin-Ext karşılığı, `400, 500, 600, 700, 800`, yerel `.woff2`, `font-display: swap`, `preload`). Ticari lisans mevcutsa `"Avenir LT Std"` kullanılabilir.
- **RTL (AR vb.):** **`"Almarai"`** (`400, 700`, `direction: rtl; text-align: right; letter-spacing: normal;`).
- **Sıfır Font Sızıntısı:** LTR arayüzdeki `Login` / `Teklif Al` / dil anahtarı butonlarında yalnızca LTR font kullanılır; Arapça etiketler kendi `lang="ar"` `<span>` içinde `"Almarai"` alır.

### Akıcı `clamp()` Tipografi Ölçeği

| Rol | HTML Etiketi | `font-size` | Ağırlık | `line-height` | `letter-spacing` |
| :--- | :---: | :--- | :---: | :---: | :---: |
| **Hero Ana Başlık** | Tekil `<h1>` | `clamp(30px, 3.6vw, 52px)` | `700` | `1.18` | `-0.025em` |
| **Hero Alt Başlık** | `<p class="hero-lead">` | `clamp(16px, 1.4vw, 20px)` | `500` | `1.50` | `-0.005em` |
| **Alt Sayfa Banner Başlığı** | Tekil `<h1>` | `clamp(28px, 3.4vw, 48px)` | `800` | `1.14` | `-0.02em` |
| **Çentik Bölüm Başlığı** | `<h2>` | `clamp(28px, 3.2vw, 44px)` | `700` | `1.16` | `-0.02em` |
| **Bölüm Başlığı (H2)** | `<h2>` | `clamp(22px, 2.6vw, 34px)` | `700` | `1.20` | `-0.015em` |
| **Kart / Grup Başlığı (H3)** | `<h3>` | `clamp(18px, 1.6vw, 22px)` | `700` | `1.30` | `-0.01em` |
| **Gövde Metni** | `<p>` | `16px` (`1rem`) | `400` | `1.60` | `0` |
| **Navigasyon Linki** | `<a>` | `15px` | `500` | `1.20` | `0` |
| **Buton (`.base-btn`)** | `<button>`/`<a>` | `15.5px` | `700` | `1.20` | `0.005em` |
| **Form Etiketi** | `<label>` | `13.5px` | `600` | `1.30` | `0` |
| **Form Girişi** | `<input>`/`<select>`/`<textarea>` | `16px` (iOS zoom yok) | `500` | `1.45` | `0` |
| **Durum Hapı / Rozet** | `<span>` | `12px` | `600` | `1.10` | `0.02em` |
| **Eyebrow / Üst Etiket** | `<span>` | `11.5px` | `700` | `1.10` | `0.12em` (`uppercase`) |
| **Footer** | `<footer>` | `14px` | `500` | `1.40` | `0` |

**Zorunlu Semantik Kurallar:**
- Her sayfada **tam olarak 1 adet `<h1>`** bulunur; seviye atlanmaz (`H1 → H2 → H3`).
- `<title>` formatı her zaman **`[Sayfa Başlığı] | [Marka Adı]`** olur (boş boru `| Marka` kesinlikle yasak).
- `<meta name="viewport" content="width=device-width, initial-scale=1">` — **`maximum-scale=1` ve `user-scalable=no` yasak.**
- Tüm interaktif öğelerde `:focus-visible { outline: none; box-shadow: var(--kw-focus-ring); }` ve minimum **`44×44px` / `48×48px`** dokunma alanı zorunludur.

---

## 4. 100 Puanlık Ana Sayfa Mimarisi (Sıfır Boşluk, Aynı DNA)

Orijinal sitedeki boş `1240px` ana sayfa yerine, **aynı `#213069` / `#1d90f5` / `#f5f6fa` DNA'sıyla** 7 dengeli, dönüşüm odaklı blok kurulur:

1. **Çerçeveli Hero + Çentikli Header + Hap Arama/CTA Çubuğu (`.banner-wrapper`)**
   - `margin: 19px 38px 0; min-height: min(820px, 88vh); border-radius: 30px; overflow: hidden;` (`<=1400px`: `margin: 0; border-radius: 0;`).
   - Üstte `.new-header` (`height: 82px`) + ortada ters yarıçaplı `.center-side` çentik (`#f5f6fa`, `border-radius: 0 0 35px 35px`).
   - Merkezde: tekil `<h1>`, kısa değer önerisi, hap arama/hızlı başlangıç çubuğu (`border-radius: 100px; padding: 12px; background: #fff;`) ve güven alt satırı (3 kısa mikro madde).
2. **Alt Çentikli Güven / İş Ortakları Şeridi (`.bottom-curved` + `.partners-strip`)**
   - Hero alt kenarına `-82px` bindirilen `#f5f6fa` ters yarıçaplı çentik (`border-radius: 35px`).
   - Altında eşit `aspect-ratio: 3/2` kutular içinde `filter: grayscale(1); opacity: 0.78;` → hover'da tam renkli, tıklanabilir referans/ortak logoları (`gap: 20px`, orphan kart oluşmayan simetrik grid).
3. **Koyu Özellikler Bento Kartı + Orbital Vektör Diyagram (`.feature-bento`)**
   - `/en/about-us/` sayfasındaki en güçlü bloğun ana sayfaya taşınmış hâli:
     - Sol `%55`: `#213069` `24px`-radius kart içinde 2×2 `58×58px` yarı saydam ikonlu değer önerisi.
     - Sağ `%45`: `#f3f6f9` panel içinde yavaş dönen (`50s linear infinite`) eşmerkezli halkalar ve ortada marka/ürün vektör çekirdeği.
4. **Sayısal Kanıt / KPI Şeridi (`.metrics-row`)**
   - `#ffffff` kart içinde 4 sütunlu (`grid-template-columns: repeat(4, minmax(0, 1fr))`) sade metrikler: büyük `#213368` `tabular-nums` rakam (`clamp(30px, 3vw, 44px)`) + `#525d78` etiket. *Sadece gerçek/doğrulanmış veriler yazılır.*
5. **Çözüm / Hizmet Kartları (`.cards-grid`)**
   - 3 veya 4 sütunlu eşit yükseklikli beyaz kartlar (`border-radius: 16px`, `aspect-ratio: 4/3` görsel veya `48×48px` vektör ikon, başlık, 2 satır açıklama, `→` eylem linki).
6. **Süreç Akışı (3–4 Adımlı Yatay Ray) + SSS Önizleme**
   - Üstte numaralı dairelerle (`#1d90f5` aktif / `#cae2f9` pasif) 3–4 adımlı nasıl çalışır şeridi.
   - Altında özel stilli (Bootstrap `#cfe2ff` mavisi yok!) 4–6 maddelik temiz akordeon SSS.
7. **Son Dönüşüm Çağırma Kartı (`.cta-band`) + Koyu Footer (`.inner-footer`)**
   - `#132044` / `#213069` `24px`-radius yüksek kontrastlı CTA kartı (`bg` üzerinde ince radyal mavi ışık) + `#ffffff` `.white-btn` + `#1d90f5` `.blue-btn`.
   - Footer: `#132044` zemin, üstte sade 3–4 sütunlu site haritası bandı + altta ince ayırıcıyla logo / KVKK / `© 2026 [Marka]`.

---

## 5. Sıfır Şişkinlik (Zero-Bloat) Native Bileşen Sistemi

> **65 → 100 Yükseltmesi:** Bootstrap 5.3.3, Select2 ve DataTables CSS bağımlılıkları tamamen **kaldırılır**. Tüm bileşenler saf CSS + vanilla JS (`<4KB gzip`) ile yazılır:

- **Çentikli Header (`.center-side` & `.bottom-curved`):** Saf CSS `::before` / `::after` ters `border-radius` + `box-shadow` tekniği; `1024px` altında `.openMenu` ile tam ekran `#213368` çekmeceye `visibility` + `opacity` ile hatasız geçer (yeniden boyutlandırma anında flaş yapmaz).
- **Sticky Alt Sayfa Header:** `position: fixed`, `padding-block: 30px` → `scrollY > 40` anında `#213368` solid + `padding-block: 16px` + yumuşak gölge.
- **İkonlu Form Kartı (`.form-group-wrapper`):** `display: flex; align-items: center; gap: 14px; background: var(--kw-canvas); border-radius: 12px; padding: 12px 22px; border: 1.5px solid transparent;`. Odakta (`:focus-within`) `#ffffff` zemin, `#1d90f5` kenarlık ve `--kw-focus-ring`.
- **Özel Select (Çift Ok Engelli):** `appearance: none; -webkit-appearance: none; -moz-appearance: none;` + tek SVG caret (`background-position: right 2px center`) + `select::-ms-expand { display: none; }`.
- **Özel Akordeon (`<details>` / `<summary>` veya ARIA):** `#f5f6fa` kapalı → `#ffffff` + `1.5px solid #1d90f5` açık kenarlık; `+` ikonunun `45deg` yumuşak dönüşü; `aria-expanded` uyumlu.
- **Erişilebilir Modal:** `role="dialog" aria-modal="true"`, açılışta ilk odağa kilitlenme (focus trap), `Escape` / backdrop kapatma, kapanışta tetikleyici butona odak dönüşü.
- **Buton Ailesi (`.base-btn`):** `min-height: 48px; padding: 12px 30px; border-radius: 37px; font-weight: 700; transition: all 0.3s var(--kw-ease-out);` — `.blue-btn`, `.white-btn`, `.transparent-btn`, `.red-btn`, `.grey-btn`.

---

## 6. Grafik, İkonografi & Apple-Grade Hareket Sistemi (10/10)

- **Sıfır GIF Yasağı:** `contactUS.gif`, `Whois.gif` gibi ağır raster animasyonlar **tamamen yasaktır**. Yerine her biri `<=15KB` satır içi **vektör SVG** animasyonu kullanılır (iletişim sayfasında açılan zarf kapağı + kayan mektup + süzülen `@`/kişi rozetleri + uçan kağıt uçak).
- **İkon Standardı:** Tek renk `currentColor` SVG (`24px` form içi, `28–32px` iletişim/özellik, `48px` belge indirme), `stroke-width: 1.8` tutarlılığı.
- **Kademeli Kaydırma Görünürlüğü (Scroll-Driven Reveal):**
  - Kartlar ve bölümler ekrana girerken `opacity: 0 → 1` ve `transform: translateY(20px) → translateY(0)` ile (`0.55s var(--kw-ease-out)`) belirir.
  - Yan yana kartlarda **80ms kademeli gecikme** (`--stagger: 0, 80ms, 160ms, 240ms`).
  - `IntersectionObserver` (`threshold: 0.12`, tek seferlik tetikleme `unobserve`).
- **Erişilebilir Hareket:** `@media (prefers-reduced-motion: reduce)` aktifken tüm `animation` ve `transform` geçişleri anında statik son durumlarına oturur.

---

## 7. Alt Sayfa Şablonları (Tam Kapsam)

| Sayfa | Kabuk & Yapı |
| :--- | :--- |
| **Hakkımızda / Kurumsal** | `.inner-banner` → 2 sütunlu giriş → `#213069` özellik kartı + dönen orbital SVG → dikey akan (pause-on-hover) avantaj kartları → 4 sütunlu referans ızgarası. |
| **Katalog / Modeller / Üyeler** | `.inner-banner` → isteğe bağlı hap filtre/arama barı → 3–4 sütunlu eşit oranlı kart ızgarası (`aspect-ratio: 4/3`, net hover yükselmesi, `min-height: 48px` CTA). |
| **Politikalar / Belgeler** | `.inner-banner` → giriş özeti → `#e6f0fa` uyarı kutusu → 2 sütunlu `.download-item` indirme kartları (`48×48` belge SVG + boyut/tarih etiketi + `.blue-btn`). |
| **Destek / SSS** | `.inner-banner` → `#e6f0fa` destek CTA kutusu → özel stilli `#f5f6fa` akordeon (kategori sekmeli opsiyon) + JSON-LD uyumlu görünür yanıtlar. |
| **İletişim** | `.inner-banner` (veya sade lacivert header) → 2 sütunlu gövde: sol 2×2 `.form-group-wrapper` (`Ad Soyad`, `E-posta`, `Konu`, `Talep Türü`) + `Mesajınız` + ortalı hap `Gönder` + onay görünümü; sağda **vektör animasyonlu SVG zarf** + `32px` ikonlu iletişim listesi. |
| **Arama / Araç / Sorgulama** | `.inner-banner` → 2 sütunlu tanıtım + vektör animasyon → `#f5f6fa`, `32px`-radius, `clamp(24px, 4vw, 48px)` padding araç kutusu + `16px`-radius beyaz input'lar + `.status-pill` sonuç kartları. |

---

## 8. Responsive Kırılım Matrisi (10/10)

| Ekran | Kural |
| :--- | :--- |
| **`> 1400px`** | Çerçeveli hero (`margin: 19px 38px 0; border-radius: 30px`), `--kw-container` akıcı üst sınır (`1320px`, ultra-genişte aşırı kenar boşluğu yok). |
| **`1025px – 1400px`** | Hero tam genişlik (`margin: 0; border-radius: 0`), **yatay menü korunur** (1280px dizüstünde erken mobil menü yok). |
| **`<= 1024px`** | Çentikli menü gizlenir → hamburger + tam ekran `#213368` çekmece; iletişim illüstrasyon + liste yan yana; 4'lü gridler `2` sütuna iner. |
| **`<= 768px`** | Tüm form satırları ve gridler `1fr`, arama barı dikey yığın (`border-radius: 16px`), illüstrasyon üstte / iletişim altta, butonlar `width: 100%`, footer dikey yığın. |
| **`<= 480px`** | Padding `16px`, Hero H1 `30px`, çentik başlığı `32px–34px`, dil bayrağı kompakt moda geçer. |

---

## 9. 100/100 Doğrulama Kapıları (G0 – G6 Rubric)

Yeni bir site **tüm kapılardan geçtiğinde** `100/100` kabul edilir:

| Kapı | Kriter | Ağırlık | Geçiş Şartı |
| :---: | :--- | :---: | :--- |
| **G0** | **DNA Sadakati** | 20 | Renk token'ları, `12px–100px` köşe sistemi, çentikli üst/alt hero, ikonlu form kartları ve koyu footer birebir mevcut. |
| **G1** | **Ana Sayfa Derinliği** | 15 | Hero + iş ortakları + `#213069` bento + metrikler + kartlar + süreç/SSS + CTA bandı eksiksiz ve gerçek içerikli. |
| **G2** | **Grafik & Hareket** | 15 | **0 GIF**, tüm illüstrasyonlar `<=15KB` vektör SVG, `80ms` stagger scroll-reveal, `prefers-reduced-motion` aktif. |
| **G3** | **Tipografi & Semantik** | 15 | Her sayfada **1 adet `<h1>`**, `<title>Sayfa \| Marka</title>`, gerçek font ağırlıkları, RTL'de `letter-spacing: normal`. |
| **G4** | **Kontrast & A11y** | 15 | Tüm metinlerde **>=4.5:1** kontrast, `maximum-scale=1` yok, `:focus-visible` halkası, `>=44px` dokunma alanı, focus-trap modal. |
| **G5** | **Sıfır Şişkinlik & CWV** | 10 | Bootstrap/Select2/DataTables yok; `LCP <= 2.5s`, `CLS <= 0.05`, `INP <= 200ms`, `0` JS konsol hatası. |
| **G6** | **Responsive & Kanıt** | 10 | `1440×900`, `1280×800`, `768×1024`, `390×844` görünümlerinde **`0` yatay taşma** ve gerçek tarayıcı ekran doğrulaması. |
| | **TOPLAM** | **100** | **7/7 PASS = 100/100** |

---

## 10. Üretime Hazır Süper Kabuk (CSS + JS Mikro-Çekirdek Sözleşmesi)

Her yeni projede aşağıdaki çekirdek bloklar sıfır bağımlılıkla (`<3KB gzip`) doğrudan uygulanır:

### A. Çentik (Notch) DPR-Güvenli CSS Şablonu
```css
@layer layout {
  .kw-hero-shell {
    position: relative;
    isolation: isolate;
    margin: 19px 38px 0;
    min-height: min(820px, 88svh);
    border-radius: var(--kw-r-hero);
    overflow: hidden;
    background: var(--kw-navy-dark);
  }
  .kw-hero-shell::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 140px;
    background: var(--kw-header-scrim);
    z-index: 2;
    pointer-events: none;
  }
  .kw-notch-top {
    position: relative;
    background: var(--kw-canvas);
    padding: 0 clamp(20px, 2.4vw, 36px);
    border-radius: 0 0 var(--kw-notch-r) var(--kw-notch-r);
    z-index: 3;
  }
  .kw-notch-top::before,
  .kw-notch-top::after {
    content: "";
    position: absolute;
    top: 0;
    width: var(--kw-notch-r);
    height: var(--kw-notch-r);
    pointer-events: none;
  }
  .kw-notch-top::before {
    left: calc(var(--kw-notch-r) * -1 + 1px);
    background: radial-gradient(circle at 0 100%, transparent calc(var(--kw-notch-r) - 0.5px), var(--kw-canvas) var(--kw-notch-r));
  }
  .kw-notch-top::after {
    right: calc(var(--kw-notch-r) * -1 + 1px);
    background: radial-gradient(circle at 100% 100%, transparent calc(var(--kw-notch-r) - 0.5px), var(--kw-canvas) var(--kw-notch-r));
  }
  .kw-notch-bottom {
    position: relative;
    width: fit-content;
    margin: -82px auto 0;
    padding: 24px clamp(28px, 4vw, 52px);
    background: var(--kw-canvas);
    border-radius: var(--kw-notch-r) var(--kw-notch-r) 0 0;
    z-index: 4;
  }
  .kw-notch-bottom::before,
  .kw-notch-bottom::after {
    content: "";
    position: absolute;
    bottom: 0;
    width: var(--kw-notch-r);
    height: var(--kw-notch-r);
    pointer-events: none;
  }
  .kw-notch-bottom::before {
    left: calc(var(--kw-notch-r) * -1 + 1px);
    background: radial-gradient(circle at 0 0, transparent calc(var(--kw-notch-r) - 0.5px), var(--kw-canvas) var(--kw-notch-r));
  }
  .kw-notch-bottom::after {
    right: calc(var(--kw-notch-r) * -1 + 1px);
    background: radial-gradient(circle at 100% 0, transparent calc(var(--kw-notch-r) - 0.5px), var(--kw-canvas) var(--kw-notch-r));
  }
  @media (max-width: 1400px) {
    .kw-hero-shell { margin: 0; border-radius: 0; }
  }
  @media (max-width: 768px) {
    .kw-notch-bottom { margin-top: -54px; max-width: 100%; padding: 18px 20px 10px; }
    .kw-notch-bottom::before,
    .kw-notch-bottom::after { display: none; }
  }
}
```

### B. Eksiksiz Durum Bileşenleri (Enterprise Polish)
- **Yükleme (Skeleton):** `#e8ebf3 → #f5f6fa` yumuşak shimmer (`prefers-reduced-motion` ile sabitlenir), gerçek kart `aspect-ratio`'sunu korur (`CLS = 0`).
- **Boş Durum (Empty State):** `#f5f6fa` `24px`-radius ortalı kutu, `48×48px` tek renk SVG ikon, net 1 cümle + sıfırlama `.blue-btn`.
- **Bildirim Hapı (Toast):** Sağ-altta (`bottom: 24px; right: 24px;`), `#132044` zemin, `border-radius: 14px`, sol `4px` semantik durum çizgisi, `role="status" aria-live="polite"`.
- **Çerez / İzin Şeridi:** `#ffffff` `16px`-radius yüzen kart (`--kw-shadow-lg`), kompakt `Kabul Et` (`.blue-btn`) + `Tercihler` (`.grey-btn`).

### C. Kanonik Hareketli Mektup Zarfı SVG + `@keyframes` (DEĞİŞTİRİLEMEZ BLOK)
İletişim sayfasında veya iletişim bölümünde AI **asla kendi zarf SVG'sini çizmez**. Aşağıdaki **birebir kanonik zarf SVG'sini ve 7 `@keyframes` animasyonunu** eksiksiz yapıştırır:

```html
<div class="envelope-stage" aria-hidden="true">
  <svg class="envelope-svg" viewBox="0 0 440 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animasyonlu iletişim zarfı">
    <defs>
      <linearGradient id="envBackGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1988f7"/><stop offset="100%" stop-color="#0f70d6"/></linearGradient>
      <linearGradient id="envFrontGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2196ff"/><stop offset="100%" stop-color="#1580f0"/></linearGradient>
      <linearGradient id="envFlapGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2da0ff"/><stop offset="100%" stop-color="#1782f2"/></linearGradient>
      <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#132044" flood-opacity="0.14"/></filter>
      <clipPath id="envPocketClip"><rect x="108" y="138" width="224" height="148" rx="16"/></clipPath>
      <clipPath id="letterClip"><rect x="100" y="34" width="240" height="190"/></clipPath>
    </defs>
    <ellipse class="env-shadow" cx="220" cy="306" rx="106" ry="12" fill="#132044"/>
    <g class="env-float">
      <rect x="108" y="138" width="224" height="148" rx="16" fill="url(#envBackGrad)"/>
      <g class="env-flap-open"><path d="M114 146 L220 222 L326 146 C322 140 315 138 308 138 L132 138 C125 138 118 140 114 146 Z" fill="url(#envFlapGrad)"/></g>
      <g clip-path="url(#letterClip)">
        <g class="env-letter">
          <rect x="132" y="102" width="176" height="150" rx="10" fill="#f5f8fd" stroke="#dfe8f7" stroke-width="1.5"/>
          <rect x="154" y="128" width="68" height="8" rx="4" fill="#c9d7ef"/>
          <rect x="154" y="146" width="132" height="7" rx="3.5" fill="#dde6f5"/>
          <rect x="154" y="162" width="122" height="7" rx="3.5" fill="#dde6f5"/>
          <rect x="154" y="178" width="106" height="7" rx="3.5" fill="#dde6f5"/>
        </g>
      </g>
      <g clip-path="url(#envPocketClip)">
        <path d="M108 144 L214 214 L108 286 Z" fill="#1888f8"/>
        <path d="M332 144 L226 214 L332 286 Z" fill="#1279e8"/>
        <path d="M108 286 L210 206 C216 201 224 201 230 206 L332 286 Z" fill="url(#envFrontGrad)"/>
      </g>
      <g class="env-badge-at" filter="url(#badgeShadow)"><circle cx="118" cy="186" r="26" fill="#ffffff"/><text x="118" y="195" text-anchor="middle" font-size="28" font-weight="700" fill="#1d90f5">@</text></g>
      <g class="env-badge-card" filter="url(#badgeShadow)">
        <rect x="238" y="232" width="110" height="62" rx="11" fill="#ffffff"/>
        <circle cx="266" cy="263" r="15" fill="#eef3fb"/><circle cx="266" cy="259" r="5" fill="#c3d0e6"/><path d="M255 273 C257 267 275 267 277 273" fill="#c3d0e6"/>
        <rect x="290" y="248" width="32" height="6" rx="3" fill="#1d90f5"/><rect x="290" y="260" width="44" height="5" rx="2.5" fill="#d8e2f1"/>
        <rect x="290" y="270" width="38" height="5" rx="2.5" fill="#e4ebf6"/><rect x="290" y="280" width="28" height="5" rx="2.5" fill="#e4ebf6"/>
      </g>
    </g>
    <g class="env-plane" filter="url(#badgeShadow)">
      <path d="M0 16 L46 0 L28 32 L18 19 Z" fill="#eef4fc"/><path d="M46 0 L18 19 L17 31 L25 22 Z" fill="#bdd1ec"/><path d="M0 16 L46 0 L18 19 Z" fill="#ffffff"/>
    </g>
  </svg>
</div>
```

```css
@layer motion {
  .envelope-stage { width: 100%; max-width: 390px; margin: 0 auto 24px; }
  .envelope-svg { width: 100%; height: auto; overflow: visible; }
  .env-float { animation: envFloat 4.2s ease-in-out infinite; transform-origin: 220px 210px; }
  .env-flap-open { transform-origin: 220px 146px; animation: flapMotion 3.6s cubic-bezier(0.45,0.05,0.35,1) infinite; }
  .env-letter { animation: letterSlide 3.6s cubic-bezier(0.35,0.05,0.25,1) infinite; }
  .env-badge-at { animation: badgeAtFloat 3.6s ease-in-out infinite; transform-origin: 120px 186px; }
  .env-badge-card { animation: badgeCardFloat 3.6s ease-in-out infinite; transform-origin: 288px 258px; }
  .env-plane { animation: planeFly 3.6s cubic-bezier(0.4,0,0.2,1) infinite; transform-origin: 0 0; }
  .env-shadow { animation: shadowPulse 4.2s ease-in-out infinite; transform-origin: 220px 306px; }
  @keyframes envFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
  @keyframes shadowPulse { 0%,100%{transform:scaleX(1);opacity:.14} 50%{transform:scaleX(.92);opacity:.09} }
  @keyframes flapMotion { 0%,12%{transform:scaleY(.92)} 28%,68%{transform:scaleY(-.98)} 84%,100%{transform:scaleY(.92)} }
  @keyframes letterSlide { 0%,18%{transform:translateY(34px);opacity:0} 32%,64%{transform:translateY(-28px);opacity:1} 80%,100%{transform:translateY(34px);opacity:0} }
  @keyframes badgeAtFloat { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-6px) rotate(-3deg)} }
  @keyframes badgeCardFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(5px)} }
  @keyframes planeFly { 0%{transform:translate(40px,286px) rotate(-14deg) scale(.75);opacity:0} 10%{opacity:1} 45%{transform:translate(235px,198px) rotate(-22deg) scale(1.02);opacity:1} 72%,100%{transform:translate(395px,102px) rotate(-26deg) scale(.88);opacity:0} }
  @media (prefers-reduced-motion: reduce) {
    .env-float,.env-flap-open,.env-letter,.env-badge-at,.env-badge-card,.env-plane,.env-shadow { animation: none !important; }
    .env-flap-open { transform: scaleY(-0.98); }
    .env-letter { transform: translateY(-26px); opacity: 1; }
    .env-plane { transform: translate(118px,252px) rotate(-18deg); opacity: 1; }
  }
}
```

### D. Vanilla JS Mikro-Çekirdek Davranış Sözleşmesi
1. **Sticky Header:** `scrollY > 40` → `.sticky` sınıfı (`passive: true` dinleyici).
2. **Erişilebilir Mobil Çekmece:** Açıkken `body { overflow: hidden }`, `Escape` ile kapanır, `matchMedia('(min-width: 1025px)')` geçişinde otomatik sıfırlanır (yeniden boyutlandırma flaşı **0**).
3. **Scroll-Reveal:** `[data-reveal]` öğeleri `IntersectionObserver` (`threshold: 0.12`) ile tek seferlik açılır; `data-stagger` ile `80ms` gecikmeli domino etkisi.
4. **Focus-Trap Modal:** Açılışta odak modal içine kilitlenir, kapanışta tetikleyici butona döner.

---

## 11. AI Sapma Engelleyici Anayasa (Anti-Drift & Anti-Shortcut Kuralları)

Bir AI ajanı bu sözleşmeyi uygularken aşağıdaki **8 sapmadan herhangi birini** yaparsa çıktı **OTOMATİK RED (`FAIL`)** alır:

| # | AI Sapması / Tembelliği | Kesin Yasak Kuralı | Otomatik Kontrol (`verify_kw_dna.py`) |
| :---: | :--- | :--- | :--- |
| **1** | **Satır içi `style="..."` spagettisi** | HTML öğelerinde `style="display:flex;..."` kullanımı **yasaktır** (yalnızca `--stagger` CSS değişkeni istisnadır). Tüm düzen `@layer layout/components` sınıflarıyla yazılır. | `inline_style_count == 0` |
| **2** | **Base64 görsel şişirmesi** | HTML içine `>2 KB` boyutunda `data:image/*;base64` gömülmesi **yasaktır**. Görseller harici `.webp` / `.avif` / `.svg` olur. | `max_base64_bytes <= 2048` |
| **3** | **Tembel 3 çizgili SVG illüstrasyon** | İllüstrasyon amaçlı `<svg>`'ler en az **8 vektör primitifine** (`rect/path/circle/ellipse/polygon`), katmanlı `<g>` gruplarına ve istenen `@keyframes` animasyonuna sahip olmalıdır. | `illustration_primitives >= 8` |
| **4** | **Kırık mobil menü tetikleyicisi** | `#drawer-open` / `.mobile-toggle` üzerine `style="display:none"` yazılıp `@media` ile açılmaması **yasaktır**. Görünürlük yalnızca CSS `@media (max-width: 1024px)` ile yönetilir. | `mobile_toggle_media_rule == True` |
| **5** | **Şişkinlik & Eski Kütüphane Sızıntısı** | Bootstrap, Select2, DataTables, jQuery CDN veya GIF illüstrasyon **yasaktır**. | `forbidden_libs == 0 && gif_count == 0` |
| **6** | **Semantik & A11y İhlali** | Çift `<h1>`, boş `<title>`, `maximum-scale=1`, `:focus-visible` eksikliği **yasaktır**. | `h1_count == 1 && no_max_scale` |
| **7** | **Uydurma / Eksik Token Kullanımı** | `:root` içinde `--kw-navy`, `--kw-blue`, `--kw-canvas`, `--kw-muted` (`#525d78`) ve `@layer` bildirimi **zorunludur**. | `required_tokens_present == True` |
| **8** | **Doğrulanmamış Teslimat** | `python3 verify_kw_dna.py <dosya.html>` komutu **0 HATA (`PASS`)** vermeden çıktı kullanıcıya sunulamaz. | `exit_code == 0` |

---

## 12. Yeni Projelere Doğrudan Yapıştırılacak Master Prompt (`v5.0 · Sıfır Doğaçlama`)

```text
Bu web sitesini "KW Design DNA v5.0 (Zero-Improvisation Canonical)" sözleşmesiyle inşa et ve teslim etmeden önce verify_kw_dna.py kapısından 0 hatayla geçir:
1. DOĞAÇLAMA YASAK (Kanonik Blokları Birebir Kullan):
   - Renkler: #132044 / #213368 / #213069 / #1d90f5 / #0b6bcb / #f5f6fa / #ffffff (--kw-muted: #525d78).
   - Çentikler (.kw-notch-top / .kw-notch-bottom): Sözleşmedeki radial-gradient kodunu birebir kullan; <=768px'te .kw-notch-bottom kulakçıklarını gizle.
   - İletişim sayfası / bölümü: Sözleşme Bölüm 10.C'deki KANONİK zarf SVG'sini (.envelope-svg, .env-flap-open, .env-letter, .env-badge-at, .env-badge-card, .env-plane) ve 7 @keyframes animasyonunu BİREBİR kopyala — kendi zarfını ÇİZME!
2. SIFIR KISAYOL:
   - @layer reset, tokens, layout, components, motion, utilities kullan.
   - Satır içi style="..." YAZMA (0 inline style). Base64 fotoğraf GÖMME (harici .webp/.svg). Bootstrap, Select2, DataTables, GIF YASAK.
3. SEMANTİK & RESPONSIVE:
   - Tekil H1, <title>Sayfa | Marka</title>, maximum-scale=1 YASAK, :focus-visible halkası, >=44px dokunma alanı, 1024px mobil çekmece (resize sıfırlamalı), 80ms stagger scroll-reveal + prefers-reduced-motion zorunlu.
4. ZORUNLU KANIT: `python3 verify_kw_dna.py <hedef.html>` çalıştırıp 0 hata (`PASS`) almadan teslim etme.
```
