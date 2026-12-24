# POURBLOCK — Gerçek Kanıt, Sertifika, Proje & Dış Profil Ekleme Kılavuzu (`30 Saniyelik Akış`)

> Sistem **sıfır uydurma** ilkesiyle hazırdır: `POURBLOCK 4/source/evidence.json` dosyasına eklediğiniz **her gerçek kayıt**, tek bir komutla (`bash "POURBLOCK 4/source/deploy-geo-gate.sh"`) otomatik olarak HTML, `JSON-LD`, `Organization.sameAs`, `sitemap-*.xml`, `llms.txt` ve `IndexNow` katmanlarına yayılır ve `14/14` kalite kapısından geçirilerek canlıya alınır.

---

## 1. Dış Kurumsal Profiller (`Organization.sameAs` — Otorite Kilidi)
Açtığınız / doğruladığınız her **gerçek ve HTTP 200 dönen** profil URL'sini `verifiedOrgProfiles` dizisine ekleyin:
- Öncelik 1: **Google Business Profile** (İzmir üretim/proje merkezi — yerel & AI güveninde en yüksek etki)
- Öncelik 2: **LinkedIn Şirket Sayfası** (`https://www.linkedin.com/company/...`)
- Öncelik 3: **YouTube / Instagram / ArchDaily / Archello / BIMobject / Europages**

Örnek biçim:
`{ "platform": "Google Business", "url": "https://..." }`

## 2. Gerçek Sertifika / Test Raporu PDF'leri (`E1`, `HPL EN 438`, `ISPM-15`, vb.)
1. PDF dosyasını `POURBLOCK 4/site/technical/docs/` klasörüne koyun.
2. `certificates` dizisine şu kaydı ekleyin:
   `{ "title": "E1 Low-Emission Board Certificate", "issuer": "Tedarikçi/Laboratuvar Adı", "date": "2026-01-15", "file": "technical/docs/dosya.pdf" }`

## 3. Gerçek Teslim Edilmiş Proje (*Case Study*)
1. Gerçek şantiye/teslim `.webp` fotoğraflarını `POURBLOCK 4/site/media/projects/` klasörüne koyun (müşteri izni yoksa firma adını anonimleştirin).
2. `caseStudies` dizisine ekleyin:
   `{ "slug": "izmir-dis-klinigi-clinica-pure", "date": "2026-12-24", "city": "İzmir, TR", "skus": ["PB-RX-02", "PB-TP-03"], "titleTr": "...", "titleEn": "...", "descTr": "...", "descEn": "...", "bodyTr": "...", "bodyEn": "...", "images": [{ "src": "media/projects/foto1.webp", "w": 1600, "h": 900, "altTr": "...", "altEn": "..." }] }`

## 4. Yayınla (Tek Komut — Otomatik Rollback & IndexNow)
`bash "POURBLOCK 4/source/deploy-geo-gate.sh"`

- Derler, `checkfiles` + `verify_llms.py` (`G0–G13`) + `REAL-SEO-2026` (`10/10`) çalıştırır.
- Önce yedek alır (`/var/backups/pourblock-site-prev`), canlı kapı düşerse **otomatik geri döner**.
- Yalnızca değişen kanonik URL'leri **IndexNow**'a bildirir.
- Her Pazartesi `08:00 UTC` sunucudaki `pourblock-geo-check.timer` canlı denetimi otomatik yürütür; hata olursa Postfix ile uyarı gönderir.
