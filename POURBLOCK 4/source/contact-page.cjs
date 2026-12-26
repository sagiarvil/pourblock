// POURBLOCK 4/source/contact-page.cjs
// Generates exact structural clone of kahvekosem.com/iletisim/ using POURBLOCK brand data,
// POURBLOCK obsidian/champagne-brass/stone palette, zero external CDN dependencies,
// live POST /api/lead delivery, and full #corpWa Project Terminal 01 integration.

function buildContactPage({ lang, domain, base, assetVer, icon, DATA, names, modelName, displayOrder, orgNode, websiteNode, escXml }) {
  const en = lang === 'en';
  const P = DATA.PRODUCTS;
  const relPath = en ? 'contact.html' : 'tr/iletisim.html';
  const url = domain + relPath;
  const enUrl = domain + 'contact.html';
  const trUrl = domain + 'tr/iletisim.html';
  const homeHref = en ? 'index.html' : 'index.html';
  const homeUrl = domain + (en ? '' : 'tr/');
  const otherHref = en ? 'tr/iletisim.html' : '../contact.html';
  const title = en ? 'Contact & Izmir Project Desk' : 'İletişim & İzmir Proje Masası';
  const desc = en
    ? 'Contact POURBLOCK in Izmir, Turkey. Request B2B quotes, bespoke sizes, 1:1 AutoCAD DXF files or finish samples via info@pourblock.com or WhatsApp.'
    : 'POURBLOCK iletişim. Kurumsal kahve köşesi, karşılama bankosu, özel ölçü ve proje teklif talepleriniz için mesaj bırakın. İzmir · info@pourblock.com.';

  const waHref = 'https://wa.me/905393333303?text=' + encodeURIComponent(
    en
      ? 'Hello POURBLOCK Project Desk, I would like to enquire about your architectural furniture collection.'
      : 'Merhaba POURBLOCK Proje Ekibi, kurumsal mimari mobilya koleksiyonunuz hakkında bilgi ve proje teklifi almak istiyorum.'
  );

  const staticWaIcon = '<svg class="waMark" aria-hidden="true" focusable="false" viewBox="0 0 36 36" width="34" height="34" fill="none"><path class="waL1" d="M5 19.5V6h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><rect class="waJewel" x="23.2" y="4.6" width="3.3" height="3.3" fill="#84bc98"/><path class="waL2" d="M9.8 24V10.8h14" stroke="#c4a877" stroke-width="2.15" stroke-linecap="butt" stroke-linejoin="miter"/><path class="waFrame" d="M14.5 15.4h16v11.3H21l-3.8 3.6v-3.6h-2.7Z" stroke="#d6be94" stroke-width="1.8" stroke-linejoin="miter"/><path class="waHandset" d="M19.8 17.8h1.15l.78 1.7-.68.72c.52.85 1.26 1.5 2.18 1.95l.72-.65 1.85.78v1.04c0 .67-.56 1.16-1.28 1.16-2.78 0-5.24-2.18-5.24-5.45 0-.69.54-1.25 1.27-1.25Z" fill="#d6be94"/></svg>';

  const modelOptions = displayOrder.map(i => {
    const p = P[i];
    const mName = modelName(i, en);
    const label = `${mName} (${p.sku} · ${p.sizes.join('/')} cm)`;
    return `<option value="${escXml(label)}">${escXml(label)}</option>`;
  }).join('');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(en),
      websiteNode,
      {
        '@type': 'ContactPage',
        '@id': url + '#webpage',
        url,
        name: title + ' | POURBLOCK',
        description: desc,
        inLanguage: en ? 'en' : 'tr',
        isPartOf: { '@id': domain + '#website' },
        author: { '@id': domain + '#founder' },
        reviewedBy: { '@id': domain + '#founder' },
        lastReviewed: '2026-12-26',
        mainEntity: { '@id': domain + '#organization' },
        about: { '@id': domain + '#organization' },
        mentions: [{ '@id': domain + '#founder' }],
        breadcrumb: { '@id': url + '#breadcrumb' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Ana Sayfa', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: en ? 'Contact' : 'İletişim', item: url }
        ]
      }
    ]
  };

  const sectorSubItems = en ? [
    ['sectors.html', 'All 11 Commercial Sectors'],
    ['condiment-and-waste-stations.html', 'Condiment & Waste Stations'],
    ['waiter-and-service-stations.html', 'Waiter & Service Stations'],
    ['coffee-bar-and-service-counters.html', 'Coffee Bar & Service Counters'],
    ['pharma-medical-and-congress-bars.html', 'Pharma, Medical & Congress'],
    ['health-tourism-clinic-furniture.html', 'Health Tourism Clinics'],
    ['real-estate-sales-office-furniture.html', 'Real Estate & Sales Galleries'],
    ['automotive-yacht-and-aviation-lounges.html', 'Automotive, Yacht & Aviation'],
    ['five-star-hotels-and-congress-centers.html', '5-Star Hotels & Congress'],
    ['finance-law-tech-and-plaza-offices.html', 'Finance, Law, Tech & Plaza'],
    ['coffee-machine-and-vending-kiosks.html', 'Coffee Machine & Vending'],
    ['factory-osb-and-rd-campus-counters.html', 'Factories (OSB) & R&D Campuses']
  ] : [
    ['sektorler.html', 'Tüm Sektörler (11)'],
    ['cafeler-icin-self-servis-servanti.html', 'Cafeler için Self Servis Servantı'],
    ['restaurantlar-icin-garson-servanti.html', 'Restaurantlar için Garson Servantı'],
    ['cafeler-icin-kahve-servis-bankosu.html', 'Cafeler için Kahve Servis Bankosu'],
    ['ilac-medikal-ve-kongre-stantlari.html', 'İlaç, Medikal & Kongre/Fuar'],
    ['saglik-turizmi-klinik-mobilyalari.html', 'Sağlık Turizmi Klinikleri'],
    ['gayrimenkul-ve-satis-ofisi-mobilyalari.html', 'Gayrimenkul & Satış Ofisleri'],
    ['otomotiv-showroom-yat-ve-havacilik.html', 'Otomotiv, Yat & Havacılık'],
    ['bes-yildizli-oteller-ve-kongre-merkezleri.html', '5 Yıldızlı Oteller & Kongre'],
    ['finans-hukuk-teknoloji-ve-plaza-ofisleri.html', 'Finans, Hukuk, Teknoloji & Plaza'],
    ['kahve-makinesi-ve-otomat-kabinleri.html', 'Kahve Makinesi & Otomat'],
    ['fabrika-osb-ve-arge-kampus-bankolari.html', 'Büyük Fabrikalar (OSB) & Ar-Ge']
  ];

  const navItems = en ? [
    ['office-coffee-stations.html', 'Coffee Stations'],
    ['reception-desks.html', 'Reception Desks'],
    ['sectors.html', 'Sectors', false, sectorSubItems],
    ['architectural-finishes.html', 'Finishes'],
    ['project-suites.html', 'Project Suites'],
    ['trade-and-cad-library.html', 'Trade & CAD'],
    ['contact.html', 'Contact', true]
  ] : [
    ['kahve-koseleri.html', 'Kahve Köşeleri'],
    ['karsilama-bankolari.html', 'Karşılama Bankoları'],
    ['sektorler.html', 'Sektörler', false, sectorSubItems],
    ['mimari-yuzeyler.html', 'Yüzeyler'],
    ['proje-paketleri.html', 'Proje Paketleri'],
    ['mimar-ve-bayi-kutuphanesi.html', 'Mimar & CAD'],
    ['iletisim.html', 'İletişim', true]
  ];

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#12110f">
<meta name="author" content="Barış Bağırlar">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<title>${escXml(title)} | POURBLOCK</title>
<meta name="description" content="${escXml(desc)}">
<meta name="geo.region" content="TR-35">
<meta name="geo.placename" content="İzmir, Türkiye">
<meta property="og:type" content="website">
<meta property="og:title" content="${escXml(title)} | POURBLOCK">
<meta property="og:description" content="${escXml(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="POURBLOCK">
<meta property="og:locale" content="${en ? 'en_US' : 'tr_TR'}">
<meta property="og:locale:alternate" content="${en ? 'tr_TR' : 'en_US'}">
<meta property="og:image" content="${domain}media/film/nova.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escXml(title)} | POURBLOCK">
<meta name="twitter:description" content="${escXml(desc)}">
<meta name="twitter:image" content="${domain}media/film/nova.webp">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="tr" href="${trUrl}">
<link rel="alternate" hreflang="x-default" href="${enUrl}">
<link rel="sitemap" type="application/xml" title="Sitemap" href="${domain}${en ? 'sitemap-en.xml' : 'sitemap-tr.xml'}">
<link rel="llms-txt" href="${domain}llms.txt">
<link rel="llms-txt" hreflang="en" href="${domain}llms-en.txt">
<link rel="llms-txt" hreflang="tr" href="${domain}llms-tr.txt">
<link rel="me" href="https://www.linkedin.com/in/barisbagirlar">
<link rel="author" href="https://www.linkedin.com/in/barisbagirlar">
<link rel="icon" type="image/svg+xml" href="${base}media/favicon.svg"><link rel="icon" type="image/png" href="${base}media/logo.png"><meta name="theme-color" content="#12110f">
<link rel="stylesheet" href="${base}css/fonts.css?v=${assetVer}">
<link rel="stylesheet" href="${base}css/concierge.css?v=${assetVer}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
  :root {
    --pb-dark: #12110f;
    --pb-obsidian: #191917;
    --pb-ink: #1b1b19;
    --pb-brass: #8c643d;
    --pb-brass-deep: #6a5039;
    --pb-brass-light: #c4a877;
    --pb-brass-soft: #f3ede2;
    --pb-muted: #63635f;
    --pb-field-bg: #f6f5f1;
    --pb-white: #ffffff;
    --pb-line: #dfdfd9;
    --pb-sage: #7fb996;
    --pb-error: #b83b3b;
    --pb-font: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    --pb-title: "Space Grotesk", Inter, Arial, sans-serif;
    --pb-mono: "JetBrains Mono", monospace;
  }

  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: var(--pb-white);
    color: var(--pb-ink);
    font-family: var(--pb-font);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }
  ::selection { background: var(--pb-brass); color: var(--pb-white); }

  .page-shell {
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    background: var(--pb-white);
  }
  .skip-link {
    position: absolute; left: -9999px; top: 0;
    background: var(--pb-brass); color: #fff; padding: 8px 14px; font-size: 13px; z-index: 120;
  }
  .skip-link:focus { left: 12px; top: 12px; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }

  /* Unified Sticky Obsidian Header + Centered Stone Pill Nav (Exact kahvekosem.com/iletisim structure in POURBLOCK palette) */
  .pb-contact-header {
    position: sticky;
    top: 0;
    z-index: 90;
    min-height: 74px;
    background: var(--pb-dark);
    border-bottom: 1px solid rgba(196, 168, 119, 0.22);
    display: flex;
    align-items: center;
    padding: 0 clamp(14px, 3vw, 48px);
    box-shadow: 0 4px 18px rgba(10, 9, 8, 0.22);
  }
  .header-row {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-width: 0;
  }
  .brand-link {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    background: rgba(246, 245, 241, 0.96);
    color: var(--pb-obsidian);
    text-decoration: none;
    padding: 7px 13px;
    border-radius: 10px;
    font-family: var(--pb-font);
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 0.14em;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }
  .brand-link:hover { opacity: 0.94; transform: translateY(-1px); }
  .brand-link svg { width: 21px; height: 21px; flex: none; color: var(--pb-obsidian); }

  .primary-nav {
    background: var(--pb-field-bg);
    height: 48px;
    padding: 0 clamp(14px, 2vw, 26px);
    border-radius: 999px;
    display: flex;
    align-items: center;
    gap: clamp(12px, 1.6vw, 24px);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);
    min-width: 0;
  }
  .primary-nav a {
    font-size: 13.5px;
    font-weight: 500;
    color: var(--pb-ink);
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.18s ease;
  }
  .primary-nav a:hover,
  .primary-nav a.active,
  .nav-drop-btn:hover,
  .nav-drop.open .nav-drop-btn {
    color: var(--pb-brass);
    font-weight: 600;
  }
  .primary-nav .mobile-contact { display: none; }
  .nav-drop { position: relative; display: inline-flex; align-items: center; }
  .nav-drop-btn {
    display: inline-flex; align-items: center; gap: 5px;
    background: none; border: 0; padding: 0; cursor: pointer;
    font-family: inherit; font-size: 13.5px; font-weight: 500;
    color: var(--pb-ink); white-space: nowrap; transition: color 0.18s ease;
  }
  .nav-drop-btn svg { width: 13px; height: 13px; transition: transform 0.2s ease; }
  .nav-drop:hover .nav-drop-btn svg,
  .nav-drop:focus-within .nav-drop-btn svg,
  .nav-drop.open .nav-drop-btn svg { transform: rotate(180deg); }
  .nav-drop-panel {
    display: none; position: absolute; top: calc(100% + 14px); left: 50%; transform: translateX(-50%);
    min-width: 340px; max-height: 70vh; overflow-y: auto; background: #ffffff; border: 1px solid var(--pb-line); border-radius: 14px;
    padding: 6px 18px; box-shadow: 0 18px 44px rgba(18, 17, 15, 0.16); z-index: 100;
  }
  .nav-drop-panel::before {
    content: ''; position: absolute; left: 0; right: 0; top: -16px; height: 16px;
  }
  .nav-drop:hover .nav-drop-panel,
  .nav-drop:focus-within .nav-drop-panel,
  .nav-drop.open .nav-drop-panel { display: block; }
  .nav-drop-panel a {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 14px 0; border-bottom: 1px solid #ecebe6;
    font-size: 15px; font-weight: 450; letter-spacing: -0.02em; color: #191917;
  }
  .nav-drop-panel a:last-child { border-bottom: 0; }
  .nav-drop-panel a svg { width: 16px; height: 16px; flex: none; transition: transform 0.2s ease; }
  .nav-drop-panel a:hover svg { transform: translateX(3px); }

  .header-tools {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .lang-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid rgba(196, 168, 119, 0.42);
    color: #f4f1ea;
    background: rgba(255, 255, 255, 0.06);
    font-family: var(--pb-mono);
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.18s ease, border-color 0.18s ease;
  }
  .lang-pill:hover { background: rgba(196, 168, 119, 0.18); border-color: var(--pb-brass-light); }
  .header-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--pb-brass);
    color: var(--pb-white);
    padding: 9px 20px;
    border-radius: 999px;
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    border: 1px solid transparent;
    transition: background 0.2s ease, transform 0.2s ease;
  }
  .header-cta:hover { background: var(--pb-brass-deep); transform: translateY(-1px); }
  .mobile-toggle {
    display: none;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.08);
    color: #f4f1ea;
    border: 1px solid rgba(196, 168, 119, 0.36);
    border-radius: 999px;
    padding: 7px 14px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }

  /* Main Two-Column Contact Section */
  main {
    flex: 1;
    width: 100%;
    background: var(--pb-white);
    display: flex;
    align-items: center;
  }
  .contact-container {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: clamp(32px, 4.5vw, 68px) clamp(18px, 4vw, 64px) clamp(44px, 5vw, 76px);
  }
  .contact-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: clamp(36px, 5.5vw, 84px);
    align-items: start;
  }

  /* Left Column: Form */
  .wrapper-form { width: 100%; min-width: 0; }
  .contact-form { display: flex; flex-direction: column; gap: 22px; }
  .form-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  .form-row--full { grid-template-columns: minmax(0, 1fr); }
  .form-group-wrapper {
    background-color: var(--pb-field-bg);
    border-radius: 12px;
    padding: 12px 20px;
    width: 100%;
    min-width: 0;
    border: 1.5px solid var(--pb-line);
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .form-group-wrapper:focus-within {
    background-color: var(--pb-white);
    border-color: var(--pb-brass);
    box-shadow: 0 0 0 4px rgba(140, 100, 61, 0.14);
  }
  .form-group-wrapper.has-error {
    border-color: var(--pb-error);
    background-color: #fff8f8;
    box-shadow: 0 0 0 3px rgba(184, 59, 59, 0.08);
  }
  .form-group {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-width: 0;
  }
  .form-group--textarea { align-items: flex-start; }
  .input-box {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1;
    min-width: 0;
  }
  .input-box label {
    font-size: 13px;
    font-weight: 500;
    color: var(--pb-muted);
    line-height: 1.3;
    margin-bottom: 4px;
    transition: color 0.2s ease;
    cursor: pointer;
  }
  .form-group-wrapper:focus-within .input-box label { color: var(--pb-brass); }
  .input-box input,
  .input-box select,
  .input-box textarea {
    width: 100%;
    min-width: 0;
    border: none;
    background: transparent;
    padding: 0;
    font-family: inherit;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.45;
    color: var(--pb-ink);
    outline: none;
  }
  .input-box input::placeholder,
  .input-box textarea::placeholder {
    color: #9c9b93;
    font-weight: 400;
  }
  .input-box select {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-color: transparent;
    cursor: pointer;
    padding-right: 26px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%238c643d'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 2px center;
    background-size: 14px;
  }
  .input-box select option { color: var(--pb-ink); background: var(--pb-white); }
  .input-box textarea { resize: vertical; min-height: 164px; margin-top: 4px; }
  .field-icon {
    width: 24px; height: 24px; min-width: 24px;
    display: grid; place-items: center;
    color: var(--pb-brass); flex-shrink: 0;
  }
  .field-error {
    font-size: 12px; font-weight: 500; color: var(--pb-error); margin: 6px 4px 0;
  }

  .form-submit-row { display: flex; justify-content: center; padding-top: 6px; }
  .base-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-width: 176px;
    min-height: 50px;
    padding: 14px 36px;
    border-radius: 999px;
    font-family: inherit;
    font-size: 15.5px;
    font-weight: 700;
    line-height: 1.2;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.25s ease;
  }
  .brass-btn {
    background-color: var(--pb-obsidian);
    color: #f4f1ea;
    border: 1.5px solid var(--pb-brass-light);
    box-shadow: 0 12px 24px rgba(18, 17, 15, 0.2);
  }
  .brass-btn:hover {
    background-color: var(--pb-brass);
    color: var(--pb-white);
    border-color: var(--pb-brass);
    transform: translateY(-1px);
  }
  .outline-btn {
    background-color: var(--pb-white);
    color: var(--pb-ink);
    border: 1.5px solid var(--pb-line);
  }
  .outline-btn:hover { border-color: var(--pb-brass); color: var(--pb-brass); }

  /* Confirmation View */
  .confirm-view {
    background: var(--pb-field-bg);
    border-radius: 16px;
    padding: clamp(22px, 3vw, 34px);
    display: flex;
    flex-direction: column;
    gap: 18px;
    border: 1px solid var(--pb-line);
  }
  .confirm-kicker {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: var(--pb-mono);
    font-size: 11.5px; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--pb-brass); margin: 0;
  }
  .confirm-title {
    font-family: var(--pb-title);
    font-size: clamp(22px, 2.6vw, 28px);
    font-weight: 600; color: var(--pb-ink); margin: 4px 0 0; letter-spacing: -0.025em;
  }
  .confirm-meta { font-size: 14.5px; color: var(--pb-muted); line-height: 1.6; margin: 0; }
  .confirm-summary {
    background: var(--pb-white); border-radius: 12px; padding: 16px 18px;
    font-size: 14px; color: var(--pb-muted); line-height: 1.65;
    border: 1px solid var(--pb-line); overflow-wrap: anywhere;
  }
  .confirm-summary strong { color: var(--pb-ink); font-weight: 600; }
  .confirm-summary-msg {
    margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--pb-line);
    white-space: pre-wrap; color: var(--pb-ink);
  }
  .confirm-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
  .confirm-actions .base-btn { min-width: 0; padding: 12px 22px; font-size: 14px; min-height: 44px; }
  .btn-ghost {
    background: transparent; border: 0; color: var(--pb-muted);
    font-family: inherit; font-size: 14px; font-weight: 600; padding: 8px 12px; cursor: pointer; margin-left: auto;
  }
  .btn-ghost:hover { color: var(--pb-ink); }

  /* Right Column: Animated Illustration + Contact Info */
  .wrapper-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 4px;
    min-width: 0;
  }
  .envelope-stage {
    width: 100%;
    max-width: 390px;
    margin: 0 auto 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .envelope-svg { width: 100%; height: auto; display: block; }

  .env-float { animation: envFloat 4.2s ease-in-out infinite; transform-origin: 220px 210px; }
  .env-flap-open { transform-origin: 220px 146px; animation: flapMotion 3.6s cubic-bezier(0.45, 0.05, 0.35, 1) infinite; }
  .env-letter { animation: letterSlide 3.6s cubic-bezier(0.35, 0.05, 0.25, 1) infinite; }
  .env-badge-at { animation: badgeAtFloat 3.6s ease-in-out infinite; transform-origin: 120px 186px; }
  .env-badge-card { animation: badgeCardFloat 3.6s ease-in-out infinite; transform-origin: 288px 258px; }
  .env-plane { animation: planeFly 3.6s cubic-bezier(0.4, 0.0, 0.2, 1) infinite; transform-origin: 0 0; }
  .env-shadow { animation: shadowPulse 4.2s ease-in-out infinite; transform-origin: 220px 306px; }

  @keyframes envFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
  @keyframes shadowPulse { 0%, 100% { transform: scaleX(1); opacity: 0.14; } 50% { transform: scaleX(0.92); opacity: 0.08; } }
  @keyframes flapMotion { 0%, 12% { transform: scaleY(0.92); } 28%, 68% { transform: scaleY(-0.98); } 84%, 100% { transform: scaleY(0.92); } }
  @keyframes letterSlide { 0%, 18% { transform: translateY(34px); opacity: 0; } 32%, 64% { transform: translateY(-28px); opacity: 1; } 80%, 100% { transform: translateY(34px); opacity: 0; } }
  @keyframes badgeAtFloat { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-6px) rotate(-3deg); } }
  @keyframes badgeCardFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(5px); } }
  @keyframes planeFly {
    0% { transform: translate(40px, 286px) rotate(-14deg) scale(0.75); opacity: 0; }
    10% { opacity: 1; }
    45% { transform: translate(235px, 198px) rotate(-22deg) scale(1.02); opacity: 1; }
    72%, 100% { transform: translate(395px, 102px) rotate(-26deg) scale(0.88); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .env-float, .env-flap-open, .env-letter, .env-badge-at, .env-badge-card, .env-plane, .env-shadow { animation: none !important; }
    .env-flap-open { transform: scaleY(-0.98); }
    .env-letter { transform: translateY(-26px); opacity: 1; }
    .env-plane { transform: translate(118px, 252px) rotate(-18deg); opacity: 1; }
  }

  .info-contact {
    list-style: none;
    padding: 0;
    margin: 0;
    width: 100%;
    max-width: 440px;
  }
  .info-contact li {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
    min-width: 0;
  }
  .info-contact li:last-child { margin-bottom: 0; }
  .info-icon {
    width: 32px; height: 32px; min-width: 32px;
    display: grid; place-items: center;
    color: var(--pb-brass); flex-shrink: 0;
  }
  .info-contact a,
  .info-contact .info-text {
    font-size: clamp(16px, 1.45vw, 20px);
    font-weight: 700;
    line-height: 1.35;
    color: var(--pb-ink);
    text-decoration: none;
    overflow-wrap: anywhere;
    transition: color 0.2s ease;
  }
  .info-contact a:hover { color: var(--pb-brass); }
  .info-phone-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; min-width: 0; }
  .info-sub-link {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12.5px !important; font-weight: 600 !important;
    color: var(--pb-brass-deep) !important;
    background: var(--pb-brass-soft);
    border: 1px solid rgba(196, 168, 119, 0.45);
    padding: 4px 11px; border-radius: 999px; white-space: nowrap;
  }
  .info-sub-link:hover { background: var(--pb-obsidian); color: #f4f1ea !important; border-color: var(--pb-obsidian); }

  /* 4-Column Dark Obsidian Footer with Brass Rule (Exact kahvekosem.com/iletisim structure) */
  .site-footer {
    background: linear-gradient(180deg, #161512 0%, #0e0d0b 100%);
    color: rgba(244, 241, 234, 0.9);
    padding: 60px 0 46px;
    margin-top: 48px;
    border-top: 3px solid var(--pb-brass-light);
  }
  .kw-container {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 clamp(18px, 4vw, 48px);
  }
  .footer-grid {
    display: grid;
    grid-template-columns: 1.5fr repeat(3, minmax(0, 1fr));
    gap: 36px;
    padding-bottom: 34px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  }
  .footer-brand {
    font-family: var(--pb-font);
    font-weight: 700;
    font-size: 19px;
    letter-spacing: 0.14em;
    color: #f4f1ea;
    margin-bottom: 12px;
  }
  .footer-desc {
    font-size: 13.5px;
    color: rgba(244, 241, 234, 0.78);
    max-width: 320px;
    line-height: 1.65;
    margin: 0;
  }
  .footer-col-title {
    font-family: var(--pb-mono);
    font-weight: 600;
    color: var(--pb-brass-light);
    margin-bottom: 14px;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  .footer-links {
    list-style: none; padding: 0; margin: 0;
    display: grid; gap: 10px; font-size: 14px;
  }
  .footer-links a {
    color: rgba(244, 241, 234, 0.86); text-decoration: none; transition: color 0.18s ease;
  }
  .footer-links a:hover { color: var(--pb-brass-light); text-decoration: underline; }
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px 18px;
    flex-wrap: wrap;
    padding-top: 22px;
    font-size: 13px;
    color: rgba(244, 241, 234, 0.72);
  }
  .footer-bottom a { color: rgba(244, 241, 234, 0.88); text-decoration: none; }
  .footer-bottom a:hover { color: var(--pb-brass-light); }
  .footer-kvkk {
    background: transparent; border: 0; padding: 0;
    color: rgba(244, 241, 234, 0.86); font-family: inherit; font-size: 13px; cursor: pointer;
    text-decoration: underline; text-underline-offset: 3px;
  }
  .footer-kvkk:hover { color: var(--pb-brass-light); }

  /* KVKK / Privacy Modal */
  .modal-backdrop {
    position: fixed; inset: 0; z-index: 950;
    display: flex; align-items: center; justify-content: center;
    padding: 16px; background: rgba(18, 17, 15, 0.56); backdrop-filter: blur(4px);
  }
  .modal-card {
    background: var(--pb-white); border-radius: 16px;
    max-width: 440px; width: 100%; padding: 26px;
    border: 1px solid var(--pb-line);
    box-shadow: 0 24px 60px rgba(18, 17, 15, 0.28);
  }
  .modal-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
  .modal-title { font-size: 17px; font-weight: 700; color: var(--pb-ink); margin: 0; }
  .modal-close-icon { background: transparent; border: 0; color: var(--pb-muted); cursor: pointer; padding: 4px; display: grid; place-items: center; }
  .modal-text { font-size: 14px; line-height: 1.65; color: var(--pb-muted); margin: 0 0 20px; }
  .modal-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--pb-line); }
  .modal-foot a { font-size: 13.5px; font-weight: 600; color: var(--pb-brass); text-decoration: none; }
  .modal-btn {
    background: var(--pb-obsidian); color: #f4f1ea;
    border: 1px solid var(--pb-brass-light); border-radius: 999px;
    padding: 9px 22px; font-family: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer;
  }
  .modal-btn:hover { background: var(--pb-brass); border-color: var(--pb-brass); color: #fff; }
  .hidden { display: none !important; }
  .fade-in { animation: subtleIn 0.28s ease forwards; }
  @keyframes subtleIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  /* Responsive Zero-Overflow Rules */
  @media (max-width: 1120px) {
    .contact-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
    .wrapper-info { flex-direction: row; align-items: center; justify-content: center; gap: 36px; }
    .envelope-stage { max-width: 300px; margin: 0; }
  }
  @media (max-width: 1020px) {
    .primary-nav { display: none; }
    .primary-nav.open {
      display: flex; flex-direction: column; align-items: stretch;
      position: fixed; top: 74px; left: 0; right: 0; height: auto;
      border-radius: 0; padding: 14px 20px 22px; gap: 0;
      background: var(--pb-dark); z-index: 95;
      border-bottom: 1px solid rgba(196, 168, 119, 0.3);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.32);
    }
    .primary-nav.open a {
      color: #f4f1ea; padding: 13px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1); font-size: 15px;
    }
    .primary-nav.open a.active { color: var(--pb-brass-light); }
    .primary-nav.open .nav-drop { flex-direction: column; align-items: stretch; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
    .primary-nav.open .nav-drop-btn { justify-content: space-between; width: 100%; color: #f4f1ea; padding: 13px 0; font-size: 15px; }
    .primary-nav.open .nav-drop-panel {
      position: static; transform: none; min-width: 0; background: #ffffff;
      border-radius: 10px; margin: 0 0 12px; padding: 4px 16px; box-shadow: none; display: none;
    }
    .primary-nav.open .nav-drop-panel::before { content: none; }
    .primary-nav.open .nav-drop.open .nav-drop-panel { display: block; }
    .primary-nav.open .nav-drop-panel a { color: #191917; border-bottom: 1px solid #ecebe6; padding: 12px 0; font-size: 14.5px; }
    .primary-nav.open .nav-drop-panel a:last-child { border-bottom: 0; }
    .primary-nav.open .mobile-contact { display: block; color: var(--pb-brass-light); font-weight: 700; border-bottom: 0; }
    .mobile-toggle { display: inline-flex; }
    .header-cta { display: none; }
  }
  @media (max-width: 820px) {
    .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 768px) {
    .form-row { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .contact-form { gap: 16px; }
    .wrapper-info { flex-direction: column; gap: 20px; }
    .envelope-stage { max-width: 270px; margin: 0 auto; }
    .info-contact { max-width: 100%; }
    .base-btn { width: 100%; padding: 14px 24px; }
    .btn-ghost { margin-left: 0; }
    .site-footer { padding-bottom: 92px; }
  }
  @media (max-width: 520px) {
    .footer-grid { grid-template-columns: minmax(0, 1fr); gap: 26px; }
    .brand-link { font-size: 12.5px; letter-spacing: 0.1em; padding: 6px 10px; }
    .brand-link svg { width: 18px; height: 18px; }
    .lang-pill { padding: 0 9px; min-height: 34px; font-size: 11px; }
    .mobile-toggle { padding: 6px 11px; font-size: 12px; }
  }
</style>
</head>
<body data-route="#/${en ? 'contact' : 'iletisim'}" data-lang="${lang}" data-base="${base}" data-av="${assetVer}">
  <a class="skip-link" href="#main">${en ? 'Skip to content' : 'İçeriğe geç'}</a>

  <div class="page-shell">
    <header class="pb-contact-header">
      <div class="header-row">
        <a aria-label="POURBLOCK ${en ? 'Home' : 'Ana sayfa'}" class="brand-link" href="${homeHref}" translate="no">${icon}<span>POURBLOCK</span></a>
        <nav aria-label="${en ? 'Primary navigation' : 'Ana menü'}" class="primary-nav" id="primary-nav">
          ${navItems.map(([href, label, active, children]) => children
            ? `<div class="nav-drop"><button type="button" class="nav-drop-btn" aria-expanded="false" aria-haspopup="true"><span>${escXml(label)}</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button><div class="nav-drop-panel">${children.map(([chHref, chLbl]) => `<a href="${chHref}"><span>${escXml(chLbl)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></a>`).join('')}</div></div>`
            : `<a href="${href}"${active ? ' class="active" aria-current="page"' : ''}>${escXml(label)}</a>`).join('')}
          <a class="mobile-contact" href="${homeHref}#/${en ? 'quote-list' : 'teklif-listesi'}">${en ? 'Request Quote' : 'Teklif Al'}</a>
        </nav>
        <div class="header-tools">
          <a class="lang-pill" href="${otherHref}" hreflang="${en ? 'tr' : 'en'}" translate="no">${en ? 'TR' : 'EN'}</a>
          <a class="header-cta" href="${homeHref}#/${en ? 'quote-list' : 'teklif-listesi'}">${en ? 'Request Quote' : 'Teklif Al'}</a>
          <button aria-controls="primary-nav" aria-expanded="false" aria-label="${en ? 'Open menu' : 'Menüyü aç'}" class="mobile-toggle" id="nav-toggle" type="button">${en ? 'Menu' : 'Menü'}</button>
        </div>
      </div>
    </header>

    <main id="main">
      <div class="contact-container">
        <h1 class="sr-only">${en ? 'Contact POURBLOCK' : 'İletişim — POURBLOCK'}</h1>
        <p class="sr-only">${escXml(desc)}</p>

        <div class="contact-grid">
          <!-- LEFT: Form -->
          <div class="wrapper-form">
            <form id="cleanContactForm" class="contact-form" novalidate>
              <div class="form-row">
                <div>
                  <div class="form-group-wrapper" id="wrapName">
                    <div class="form-group">
                      <div class="input-box">
                        <label for="senderName">${en ? 'Full Name' : 'Ad Soyad'}</label>
                        <input id="senderName" name="name" type="text" autocomplete="name" required placeholder="${en ? 'Your full name' : 'Adınız Soyadınız'}">
                      </div>
                      <span class="field-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3l3 3 3-3h3a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm-6 4a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 12 6Zm4 8.5c0 .3-.2.5-.5.5h-7a.5.5 0 0 1-.5-.5c0-1.6 1.8-2.8 4-2.8s4 1.2 4 2.8Z"/></svg>
                      </span>
                    </div>
                  </div>
                  <p id="errName" class="field-error hidden">${en ? 'Please enter your full name.' : 'Lütfen adınızı ve soyadınızı yazın.'}</p>
                </div>

                <div>
                  <div class="form-group-wrapper" id="wrapEmail">
                    <div class="form-group">
                      <div class="input-box">
                        <label for="senderEmail">${en ? 'Email' : 'E-posta'}</label>
                        <input id="senderEmail" name="email" type="email" autocomplete="email" required placeholder="${en ? 'name@company.com' : 'ornek@firma.com'}">
                      </div>
                      <span class="field-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 4H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-.4 4.25-5.32 4a2.1 2.1 0 0 1-2.56 0L5.4 8.25a.75.75 0 1 1 .9-1.2l5.32 4a.6.6 0 0 0 .76 0l5.32-4a.75.75 0 1 1 .9 1.2Z"/></svg>
                      </span>
                    </div>
                  </div>
                  <p id="errEmail" class="field-error hidden">${en ? 'Please enter a valid email address.' : 'Lütfen geçerli bir e-posta adresi girin.'}</p>
                </div>
              </div>

              <div class="form-row">
                <div>
                  <div class="form-group-wrapper" id="wrapSubject">
                    <div class="form-group">
                      <div class="input-box">
                        <label for="senderSubject">${en ? 'Subject / Company' : 'Konu / Firma'}</label>
                        <input id="senderSubject" name="subject" type="text" placeholder="${en ? 'Company or project scope' : 'Firma adı / proje konusu'}">
                      </div>
                      <span class="field-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.8 11.4 12.6 4.2a2 2 0 0 0-1.4-.6H6a2 2 0 0 0-2 2v5.2a2 2 0 0 0 .6 1.4l7.2 7.2a2 2 0 0 0 2.8 0l5.2-5.2a2 2 0 0 0 0-2.8ZM9 10.5A1.5 1.5 0 1 1 9 7.5a1.5 1.5 0 0 1 0 3Z"/></svg>
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <div class="form-group-wrapper" id="wrapInquiry">
                    <div class="form-group">
                      <div class="input-box">
                        <label for="inquiryType">${en ? 'Enquiry Type' : 'Talep Türü'}</label>
                        <select id="inquiryType" name="inquiryType">
                          <option value="">${en ? 'Select Enquiry Type' : 'Talep Türü Seçin'}</option>
                          <option value="b2b_coffee">${en ? 'Office Coffee Station' : 'Ofis Kahve Köşesi'}</option>
                          <option value="b2b_reception">${en ? 'Reception / Clinic Desk' : 'Karşılama / Klinik Bankosu'}</option>
                          <option value="b2b_suite">${en ? 'Turnkey Project Suite' : 'Komple Proje Paketi'}</option>
                          <option value="b2b_custom">${en ? 'Custom Sizing & Engineering' : 'Özel Ölçü Projelendirme'}</option>
                          <option value="b2b_trade">${en ? 'Architect / Trade Partnership' : 'Mimar & Bayi İş Birliği'}</option>
                          <option value="b2b_samples">${en ? 'Finish Sample Box (FIN 01–04)' : 'Numune Kutusu & Genel Bilgi'}</option>
                        </select>
                      </div>
                      <span class="field-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-row form-row--full">
                <div>
                  <div class="form-group-wrapper" id="wrapModel">
                    <div class="form-group">
                      <div class="input-box">
                        <label for="modelSelect">${en ? 'Model of Interest (Optional)' : 'İlgilenilen Model (İsteğe Bağlı)'}</label>
                        <select id="modelSelect" name="model">
                          <option value="">${en ? 'Select a Model (Optional)' : 'Model Seçin (Opsiyonel)'}</option>
                          ${modelOptions}
                          <option value="${en ? 'Custom Size / Other' : 'Özel Ölçü / Diğer'}">${en ? 'Custom Size / Multiple Units' : 'Özel Ölçü / Çoklu Proje'}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-row form-row--full">
                <div>
                  <div class="form-group-wrapper" id="wrapMessage">
                    <div class="form-group form-group--textarea">
                      <div class="input-box">
                        <label for="senderMessage">${en ? 'Message' : 'Mesajınız'}</label>
                        <textarea id="senderMessage" name="message" rows="7" maxlength="1500" required placeholder="${en ? 'Share your wall dimensions, city/country, finish code or technical requirements...' : 'Proje ölçüleriniz, şehir/ülke, yüzey kodu veya teknik detayları paylaşabilirsiniz...'}"></textarea>
                      </div>
                    </div>
                  </div>
                  <p id="errMessage" class="field-error hidden">${en ? 'Please write your message.' : 'Lütfen mesajınızı yazın.'}</p>
                </div>
              </div>

              <div class="form-submit-row">
                <button type="submit" class="base-btn brass-btn">${en ? 'Send' : 'Gönder'}</button>
              </div>
            </form>

            <!-- Confirmation View -->
            <div id="confirmationView" class="confirm-view hidden fade-in">
              <div>
                <p class="confirm-kicker" id="refBadge">${en ? 'MESSAGE RECEIVED' : 'MESAJ ALINDI'}</p>
                <h2 class="confirm-title">${en ? 'Your message has been delivered.' : 'Mesajınız bize iletildi.'}</h2>
              </div>
              <p class="confirm-meta">
                ${en
                  ? 'Your enquiry has been routed to <strong>info@pourblock.com</strong>; our project desk will respond promptly. You may also follow up directly via WhatsApp or email.'
                  : 'Talebiniz <strong>info@pourblock.com</strong> proje ekibimize yönlendirildi; aynı iş günü içinde dönüş yapacağız. Dilerseniz doğrudan WhatsApp veya e-posta üzerinden de yazabilirsiniz.'}
              </p>
              <div class="confirm-summary">
                <div><strong>${en ? 'Full Name:' : 'Ad Soyad:'}</strong> <span id="sumName"></span></div>
                <div><strong>${en ? 'Email:' : 'E-posta:'}</strong> <span id="sumEmail"></span></div>
                <div id="sumSubjectRow"><strong>${en ? 'Subject:' : 'Konu:'}</strong> <span id="sumSubject"></span></div>
                <div id="sumInquiryRow"><strong>${en ? 'Enquiry Type:' : 'Talep Türü:'}</strong> <span id="sumInquiry"></span></div>
                <div class="confirm-summary-msg" id="sumMessage"></div>
              </div>
              <div class="confirm-actions">
                <a id="sendWhatsAppLink" href="${waHref}" target="_blank" rel="noopener noreferrer" class="base-btn brass-btn">${en ? 'Send via WhatsApp' : 'WhatsApp ile Gönder'}</a>
                <a id="sendEmailLink" href="mailto:info@pourblock.com" class="base-btn outline-btn">${en ? 'Send via Email' : 'E-posta ile Gönder'}</a>
                <button type="button" id="editOrResetBtn" class="btn-ghost">${en ? 'New Message' : 'Yeni Mesaj'}</button>
              </div>
            </div>
          </div>

          <!-- RIGHT: Animated Envelope Illustration (POURBLOCK Obsidian & Champagne Brass) + Contact Info -->
          <div class="wrapper-info">
            <div class="envelope-stage" aria-hidden="true">
              <svg class="envelope-svg" viewBox="0 0 440 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="POURBLOCK animated contact envelope">
                <defs>
                  <linearGradient id="envBackGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#a88456"/>
                    <stop offset="100%" stop-color="#6a5039"/>
                  </linearGradient>
                  <linearGradient id="envFrontGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#292620"/>
                    <stop offset="100%" stop-color="#12110f"/>
                  </linearGradient>
                  <linearGradient id="envFlapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#c4a877"/>
                    <stop offset="100%" stop-color="#8c643d"/>
                  </linearGradient>
                  <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#12110f" flood-opacity="0.16"/>
                  </filter>
                  <clipPath id="envPocketClip">
                    <rect x="108" y="138" width="224" height="148" rx="16"/>
                  </clipPath>
                  <clipPath id="letterClip">
                    <rect x="100" y="34" width="240" height="190"/>
                  </clipPath>
                </defs>

                <ellipse class="env-shadow" cx="220" cy="306" rx="106" ry="12" fill="#12110f"/>

                <g class="env-float">
                  <rect x="108" y="138" width="224" height="148" rx="16" fill="url(#envBackGrad)"/>
                  <g class="env-flap-open">
                    <path d="M114 146 L220 222 L326 146 C322 140 315 138 308 138 L132 138 C125 138 118 140 114 146 Z" fill="url(#envFlapGrad)"/>
                  </g>
                  <g clip-path="url(#letterClip)">
                    <g class="env-letter">
                      <rect x="132" y="102" width="176" height="150" rx="10" fill="#f6f5f1" stroke="#dfdfd9" stroke-width="1.5"/>
                      <rect x="154" y="128" width="68" height="8" rx="4" fill="#c4a877"/>
                      <rect x="154" y="146" width="132" height="7" rx="3.5" fill="#d8d4c9"/>
                      <rect x="154" y="162" width="122" height="7" rx="3.5" fill="#e2dfd6"/>
                      <rect x="154" y="178" width="106" height="7" rx="3.5" fill="#e2dfd6"/>
                    </g>
                  </g>
                  <g clip-path="url(#envPocketClip)">
                    <path d="M108 144 L214 214 L108 286 Z" fill="#22201b"/>
                    <path d="M332 144 L226 214 L332 286 Z" fill="#1b1a16"/>
                    <path d="M108 286 L210 206 C216 201 224 201 230 206 L332 286 Z" fill="url(#envFrontGrad)"/>
                    <path d="M108 286 L210 206 C216 201 224 201 230 206 L332 286" fill="none" stroke="#c4a877" stroke-opacity="0.6" stroke-width="1.5"/>
                  </g>
                  <g class="env-badge-at" filter="url(#badgeShadow)">
                    <circle cx="118" cy="186" r="26" fill="#ffffff" stroke="#e4dfd4" stroke-width="1"/>
                    <text x="118" y="195" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" fill="#8c643d">@</text>
                  </g>
                  <g class="env-badge-card" filter="url(#badgeShadow)">
                    <rect x="238" y="232" width="110" height="62" rx="11" fill="#ffffff" stroke="#e4dfd4" stroke-width="1"/>
                    <circle cx="266" cy="263" r="15" fill="#f3ede2"/>
                    <circle cx="266" cy="259" r="5" fill="#8c643d"/>
                    <path d="M255 273 C257 267 275 267 277 273" fill="#8c643d"/>
                    <rect x="290" y="248" width="32" height="6" rx="3" fill="#191917"/>
                    <rect x="290" y="260" width="44" height="5" rx="2.5" fill="#c4a877"/>
                    <rect x="290" y="270" width="38" height="5" rx="2.5" fill="#dfdfd9"/>
                    <rect x="290" y="280" width="28" height="5" rx="2.5" fill="#dfdfd9"/>
                  </g>
                </g>

                <g class="env-plane" filter="url(#badgeShadow)">
                  <path d="M0 16 L46 0 L28 32 L18 19 Z" fill="#f6f5f1"/>
                  <path d="M46 0 L18 19 L17 31 L25 22 Z" fill="#c4a877"/>
                  <path d="M0 16 L46 0 L18 19 Z" fill="#ffffff"/>
                </g>
              </svg>
            </div>

            <ul class="info-contact">
              <li>
                <span class="info-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M19 4H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-.4 4.25-5.32 4a2.1 2.1 0 0 1-2.56 0L5.4 8.25a.75.75 0 1 1 .9-1.2l5.32 4a.6.6 0 0 0 .76 0l5.32-4a.75.75 0 1 1 .9 1.2Z"/></svg>
                </span>
                <a href="mailto:info@pourblock.com">info@pourblock.com</a>
              </li>
              <li>
                <span class="info-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.38 6.53 11.79 6.81 12.06a1 1 0 0 0 1.38 0c.28-.27 6.81-6.68 6.81-12.06C19.5 5.36 16.14 2 12 2Zm0 10.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg>
                </span>
                <a href="https://www.google.com/maps/search/?api=1&amp;query=Izmir,Turkey" target="_blank" rel="noopener noreferrer">${en ? 'Izmir, Turkey' : 'İzmir, Türkiye'}</a>
              </li>
              <li>
                <span class="info-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 16.1a14 14 0 0 1-3.3-.5 1.7 1.7 0 0 0-1.7.4l-1.9 1.9a13.4 13.4 0 0 1-5.9-5.9l1.9-1.9a1.7 1.7 0 0 0 .4-1.7 14 14 0 0 1-.5-3.3A1.7 1.7 0 0 0 7.7 3.5H4.8A1.7 1.7 0 0 0 3.1 5.2C3.1 14 10 20.9 18.8 20.9a1.7 1.7 0 0 0 1.7-1.7v-2.9a1.7 1.7 0 0 0-1.7-1.7Z"/></svg>
                </span>
                <div class="info-phone-row">
                  <a href="tel:+905393333303">0539 333 33 03</a>
                  <a class="info-sub-link" href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
              </li>
              <li id="founder">
                <span class="info-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>
                </span>
                <div class="info-phone-row">
                  <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar</a>
                  <a class="info-sub-link" href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">${en ? 'Founder · LinkedIn ↗' : 'Kurucu · LinkedIn ↗'}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>

    <footer class="site-footer">
      <div class="kw-container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand" translate="no">POURBLOCK</div>
            <p class="footer-desc">
              ${en
                ? 'Izmir-based B2B manufacturer of 20 modular architectural coffee stations, reception desks, cafe condiment/bar counters and waiter stations in 18 mm Grade-1 MDFLAM with 1:1 AutoCAD DXF drawings.'
                : 'İzmir merkezli üretim tesisinde ofisler, klinikler, cafeler ve restoranlar için %100 18 mm 1. sınıf MDFLAM modüler kahve köşeleri, bankolar ve servantlar.'}
            </p>
          </div>
          <div>
            <div class="footer-col-title">${en ? 'Collections' : 'Koleksiyonlar'}</div>
            <ul class="footer-links">
              <li><a href="${en ? 'office-coffee-stations.html' : 'kahve-koseleri.html'}">${en ? 'Coffee Stations (8)' : 'Kahve Köşeleri (8)'}</a></li>
              <li><a href="${en ? 'reception-desks.html' : 'karsilama-bankolari.html'}">${en ? 'Reception Desks (6)' : 'Karşılama Bankoları (6)'}</a></li>
              <li><a href="${en ? 'condiment-and-waste-stations.html' : 'cafeler-icin-self-servis-servanti.html'}">${en ? 'Condiment & Waste (2)' : 'Self Servis Servantı (2)'}</a></li>
              <li><a href="${en ? 'waiter-and-service-stations.html' : 'restaurantlar-icin-garson-servanti.html'}">${en ? 'Waiter Stations (2)' : 'Garson Servantı (2)'}</a></li>
              <li><a href="${en ? 'coffee-bar-and-service-counters.html' : 'cafeler-icin-kahve-servis-bankosu.html'}">${en ? 'Coffee Bar Counters (2)' : 'Kahve Servis Bankosu (2)'}</a></li>
              <li><a href="${en ? 'architectural-finishes.html' : 'mimari-yuzeyler.html'}">${en ? 'Finishes (FIN-01..04)' : 'Yüzeyler (FIN-01..04)'}</a></li>
              <li><a href="${en ? 'project-suites.html' : 'proje-paketleri.html'}">${en ? 'Project Suites' : 'Proje Paketleri'}</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-col-title">${en ? 'Technical' : 'Teknik & Kurumsal'}</div>
            <ul class="footer-links">
              <li><a href="${en ? 'trade-and-cad-library.html' : 'mimar-ve-bayi-kutuphanesi.html'}">${en ? 'Architect & Trade CAD' : 'Mimar & Bayi Kütüphanesi'}</a></li>
              <li><a href="${en ? 'technical-faq-and-export-guide.html' : 'teknik-sss-ve-ihracat-rehberi.html'}">${en ? 'Technical FAQ & Export' : 'Teknik SSS & İhracat'}</a></li>
              <li><a href="${base}technical/index.html">${en ? '720-File CAD Archive' : '720 Dosyalık CAD Arşivi'}</a></li>
              <li><a href="${homeHref}#/${en ? 'quote-list' : 'teklif-listesi'}">${en ? 'Quote Builder (RFQ)' : 'Teklif Oluşturucu'}</a></li>
              <li><a href="${base}llms.txt">LLMs.txt</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-col-title">${en ? 'Contact' : 'İletişim'}</div>
            <ul class="footer-links">
              <li><a href="tel:+905393333303">0539 333 33 03</a></li>
              <li><a href="mailto:info@pourblock.com">info@pourblock.com</a></li>
              <li><a href="${en ? 'contact.html' : 'iletisim.html'}">${en ? 'Contact Form' : 'İletişim Formu'}</a></li>
              <li><a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">LinkedIn · Barış Bağırlar</a></li>
              <li><button type="button" class="footer-kvkk" id="openKvkkBtn">${en ? 'Privacy & Data Notice' : 'KVKK & Gizlilik'}</button></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${en ? 'Izmir · Turkey' : 'İzmir · Türkiye'}</span>
          <span><a href="${base}sitemap.xml">${en ? 'XML Sitemap' : 'XML Site Haritası'}</a> · <a href="${base}llms.txt">${en ? 'LLMs Directory' : 'LLMs Dizini'}</a></span>
          <span>© 2026 POURBLOCK. ${en ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}</span>
        </div>
      </div>
    </footer>
  </div>

  <!-- Minimal KVKK / Privacy Modal -->
  <div id="kvkkModal" role="dialog" aria-modal="true" aria-labelledby="kvkkTitle" class="modal-backdrop hidden">
    <div class="modal-card fade-in">
      <div class="modal-head">
        <h2 id="kvkkTitle" class="modal-title">${en ? 'Privacy & Data Notice' : 'Aydınlatma Metni Özeti'}</h2>
        <button type="button" id="closeKvkkIcon" class="modal-close-icon" aria-label="${en ? 'Close' : 'Kapat'}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <p class="modal-text">
        ${en
          ? 'POURBLOCK processes the name, email, and project brief you share exclusively to respond to your architectural enquiry and quotation request.'
          : 'POURBLOCK olarak paylaştığınız ad, e-posta ve proje içeriğini yalnızca talebinize ve teklif isteğinize dönüş yapmak amacıyla 6698 sayılı KVKK kapsamında işliyoruz.'}
      </p>
      <div class="modal-foot">
        <a href="mailto:info@pourblock.com">info@pourblock.com</a>
        <button type="button" id="closeKvkkBtn" class="modal-btn">${en ? 'Close' : 'Kapat'}</button>
      </div>
    </div>
  </div>

  <a id="corpWa" class="corpWaDock" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="${en ? 'POURBLOCK · Let’s discuss your project · WhatsApp Project Desk' : 'POURBLOCK · Projenizi konuşalım · WhatsApp Proje Masası'}">
    <span class="corpWaEmblem">${staticWaIcon}</span>
    <span class="corpWaCopy">
      <span class="corpWaBrand notranslate" translate="no">POURBLOCK</span>
      <span class="corpWaLead">${en ? 'Let’s discuss your project.' : 'Projenizi konuşalım.'}</span>
      <span class="corpWaMeta"><i class="corpWaStatusDot" aria-hidden="true"></i><span>${en ? 'WhatsApp · Project desk' : 'WhatsApp · Proje masası'}</span></span>
    </span>
    <span class="corpWaArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="square"/></svg></span>
  </a>
  <div id="status" role="status" aria-live="polite" class="sr-only"></div>

  <script>
  (function () {
    const isEn = ${en ? 'true' : 'false'};
    const form = document.getElementById('cleanContactForm');
    const confirmationView = document.getElementById('confirmationView');
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const subjectInput = document.getElementById('senderSubject');
    const inquirySelect = document.getElementById('inquiryType');
    const messageInput = document.getElementById('senderMessage');
    const wrapName = document.getElementById('wrapName');
    const wrapEmail = document.getElementById('wrapEmail');
    const wrapMessage = document.getElementById('wrapMessage');
    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMessage = document.getElementById('errMessage');
    const sumName = document.getElementById('sumName');
    const sumEmail = document.getElementById('sumEmail');
    const sumSubjectRow = document.getElementById('sumSubjectRow');
    const sumSubject = document.getElementById('sumSubject');
    const sumInquiryRow = document.getElementById('sumInquiryRow');
    const sumInquiry = document.getElementById('sumInquiry');
    const sumMessage = document.getElementById('sumMessage');
    const refBadge = document.getElementById('refBadge');
    const sendWhatsAppLink = document.getElementById('sendWhatsAppLink');
    const sendEmailLink = document.getElementById('sendEmailLink');
    const editOrResetBtn = document.getElementById('editOrResetBtn');

    function setFieldError(wrapper, errEl, hasError) {
      wrapper.classList.toggle('has-error', hasError);
      errEl.classList.toggle('hidden', !hasError);
    }
    nameInput.addEventListener('input', () => { if (nameInput.value.trim()) setFieldError(wrapName, errName, false); });
    emailInput.addEventListener('input', () => { if (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailInput.value.trim())) setFieldError(wrapEmail, errEmail, false); });
    messageInput.addEventListener('input', () => { if (messageInput.value.trim()) setFieldError(wrapMessage, errMessage, false); });

    function buildLinks(refCode, nameVal, emailVal, subjectVal, inquiryLabel, msgVal) {
      const lines = [
        (isEn ? 'Hello POURBLOCK [' : 'Merhaba POURBLOCK [') + refCode + '],',
        '',
        (isEn ? 'Full Name: ' : 'Ad Soyad: ') + nameVal,
        (isEn ? 'Email: ' : 'E-posta: ') + emailVal
      ];
      if (subjectVal) lines.push((isEn ? 'Subject: ' : 'Konu: ') + subjectVal);
      if (inquiryLabel) lines.push((isEn ? 'Enquiry Type: ' : 'Talep Türü: ') + inquiryLabel);
      lines.push('', isEn ? 'Message:' : 'Mesaj:', msgVal);
      const formattedText = lines.join('\\n');
      const waUrl = 'https://wa.me/905393333303?text=' + encodeURIComponent(formattedText);
      const mailSubject = (subjectVal ? subjectVal + ' ' : (isEn ? 'POURBLOCK Enquiry ' : 'POURBLOCK İletişim ')) + '[' + refCode + ']';
      const mailUrl = 'mailto:info@pourblock.com?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(formattedText);
      refBadge.textContent = (isEn ? 'MESSAGE RECEIVED · ' : 'MESAJ ALINDI · ') + refCode;
      sendWhatsAppLink.setAttribute('href', waUrl);
      sendEmailLink.setAttribute('href', mailUrl);
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const inquiryVal = inquirySelect.value;
      const inquiryLabel = inquiryVal ? inquirySelect.options[inquirySelect.selectedIndex].text : '';
      const modelEl = document.getElementById('modelSelect');
      const modelVal = modelEl ? modelEl.value : '';
      const msgRaw = messageInput.value.trim();
      const msgVal = modelVal ? ((isEn ? 'Model: ' : 'İlgilenilen Model: ') + modelVal + '\\n' + msgRaw) : msgRaw;
      const isEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailVal);

      let valid = true;
      setFieldError(wrapName, errName, !nameVal); if (!nameVal) valid = false;
      setFieldError(wrapEmail, errEmail, !isEmail); if (!isEmail) valid = false;
      setFieldError(wrapMessage, errMessage, !msgVal); if (!msgVal) valid = false;
      if (!valid) {
        const firstErr = form.querySelector('.has-error input, .has-error textarea');
        if (firstErr) firstErr.focus();
        return;
      }

      const refCode = 'PB-' + String(Math.floor(1000 + Math.random() * 9000));
      sumName.textContent = nameVal;
      sumEmail.textContent = emailVal;
      sumSubjectRow.classList.toggle('hidden', !subjectVal);
      sumSubject.textContent = subjectVal;
      sumInquiryRow.classList.toggle('hidden', !inquiryLabel);
      sumInquiry.textContent = inquiryLabel;
      sumMessage.textContent = msgVal;
      buildLinks(refCode, nameVal, emailVal, subjectVal, inquiryLabel, msgVal);

      form.classList.add('hidden');
      confirmationView.classList.remove('hidden');

      const kind = (inquiryVal === 'b2b_trade' || inquiryVal === 'b2b_samples') ? 'trade' : 'rfq';
      const noteParts = [];
      if (inquiryLabel) noteParts.push('[' + inquiryLabel + ']');
      if (subjectVal) noteParts.push('[' + subjectVal + ']');
      noteParts.push(msgVal);

      if (location.protocol.startsWith('http')) {
        fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            kind,
            lang: isEn ? 'en' : 'tr',
            company: subjectVal || nameVal,
            name: nameVal,
            email: emailVal,
            city: '',
            notes: noteParts.join(' '),
            items: [],
            pageUrl: location.href,
            referrer: document.referrer || ''
          })
        }).catch(() => {});
      }
    });

    editOrResetBtn.addEventListener('click', function () {
      form.reset();
      setFieldError(wrapName, errName, false);
      setFieldError(wrapEmail, errEmail, false);
      setFieldError(wrapMessage, errMessage, false);
      confirmationView.classList.add('hidden');
      form.classList.remove('hidden');
      nameInput.focus();
    });

    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', function () {
        const isOpen = primaryNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
    document.querySelectorAll('.nav-drop').forEach(function (drop) {
      const btn = drop.querySelector('.nav-drop-btn');
      if (!btn) return;
      let timer = null;
      drop.addEventListener('pointerenter', function (ev) {
        if (ev.pointerType !== 'mouse') return;
        clearTimeout(timer);
        drop.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      });
      drop.addEventListener('pointerleave', function (ev) {
        if (ev.pointerType !== 'mouse') return;
        clearTimeout(timer);
        timer = setTimeout(function () {
          drop.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }, 260);
      });
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const open = drop.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
    document.addEventListener('click', function (ev) {
      document.querySelectorAll('.nav-drop.open').forEach(function (drop) {
        if (!drop.contains(ev.target)) {
          drop.classList.remove('open');
          const btn = drop.querySelector('.nav-drop-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const kvkkModal = document.getElementById('kvkkModal');
    const openKvkkBtn = document.getElementById('openKvkkBtn');
    const closeKvkkBtn = document.getElementById('closeKvkkBtn');
    const closeKvkkIcon = document.getElementById('closeKvkkIcon');
    const openModal = () => { kvkkModal.classList.remove('hidden'); closeKvkkBtn.focus(); };
    const closeModal = () => { kvkkModal.classList.add('hidden'); if (openKvkkBtn) openKvkkBtn.focus(); };
    if (openKvkkBtn) openKvkkBtn.addEventListener('click', openModal);
    closeKvkkBtn.addEventListener('click', closeModal);
    closeKvkkIcon.addEventListener('click', closeModal);
    kvkkModal.addEventListener('click', ev => { if (ev.target === kvkkModal) closeModal(); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !kvkkModal.classList.contains('hidden')) closeModal(); });
  })();
  </script>
  <script src="${base}js/concierge-kb.js?v=${assetVer}"></script>
  <script src="${base}js/concierge.js?v=${assetVer}"></script>
</body>
</html>`;

  return { relPath, url, enUrl, trUrl, html };
}

module.exports = { buildContactPage };
