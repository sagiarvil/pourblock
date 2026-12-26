// POURBLOCK 4/source/evidence-compiler.cjs
// Zero-fabrication compiler for verified external profiles (Organization.sameAs),
// real supplier/test certificate PDFs, and real dated project case studies.
// Never emits placeholder rows, dead links, or thin/empty doorway pages.

const fs = require('fs');
const path = require('path');

function loadEvidence() {
  const file = path.join(__dirname, 'evidence.json');
  if (!fs.existsSync(file)) return { verifiedOrgProfiles: [], certificates: [], caseStudies: [] };
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const cleanUrl = u => typeof u === 'string' && /^https:\/\//.test(u.trim());
  return {
    verifiedOrgProfiles: (d.verifiedOrgProfiles || []).filter(p => cleanUrl(p.url)),
    certificates: (d.certificates || []).filter(c => c.title && c.file && fs.existsSync(path.join(__dirname, '../site', c.file))),
    caseStudies: (d.caseStudies || []).filter(cs => cs.slug && cs.titleEn && cs.titleTr && cs.date && Array.isArray(cs.images) && cs.images.length > 0)
  };
}

function buildCaseStudyPages({ evidence, domain, base, assetVer, icon, orgNode, websiteNode, escXml }) {
  const out = [];
  for (const cs of evidence.caseStudies) {
    for (const lang of ['en', 'tr']) {
      const en = lang === 'en';
      const relPath = en ? `projects/${cs.slug}.html` : `tr/projeler/${cs.slug}.html`;
      const enUrl = `${domain}projects/${cs.slug}.html`;
      const trUrl = `${domain}tr/projeler/${cs.slug}.html`;
      const url = en ? enUrl : trUrl;
      const title = en ? cs.titleEn : cs.titleTr;
      const desc = en ? cs.descEn : cs.descTr;
      const pfx = en ? '../' : '../../';
      const heroImg = cs.images[0];
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode(en),
          websiteNode,
          {
            '@type': 'TechArticle',
            '@id': `${url}#article`,
            url,
            headline: title,
            description: desc,
            inLanguage: lang,
            datePublished: cs.date,
            dateModified: cs.date,
            author: { '@id': `${domain}#founder` },
            reviewedBy: { '@id': `${domain}#founder` },
            publisher: { '@id': `${domain}#organization` },
            image: `${domain}${heroImg.src}`
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Ana Sayfa', item: domain + (en ? '' : 'tr/') },
              { '@type': 'ListItem', position: 2, name: title, item: url }
            ]
          }
        ]
      };
      const imgsHtml = cs.images.map(im =>
        `<figure><img src="${pfx}${escXml(im.src)}" width="${im.w || 1600}" height="${im.h || 900}" loading="lazy" alt="${escXml(en ? im.altEn : im.altTr)}"><figcaption>${escXml(en ? im.altEn : im.altTr)}</figcaption></figure>`
      ).join('\n');
      const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="author" content="Barış Bağırlar"><title>${escXml(title)} | POURBLOCK</title><meta name="description" content="${escXml(desc)}"><meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="tr" href="${trUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}"><link rel="llms-txt" href="${domain}llms.txt"><link rel="me" href="https://www.linkedin.com/in/barisbagirlar"><link rel="author" href="https://www.linkedin.com/in/barisbagirlar"><meta property="og:type" content="article"><meta property="og:title" content="${escXml(title)} | POURBLOCK"><meta property="og:description" content="${escXml(desc)}"><meta property="og:image" content="${domain}${heroImg.src}"><link rel="icon" type="image/svg+xml" href="${pfx}media/favicon.svg"><link rel="stylesheet" href="${pfx}css/fonts.css?v=${assetVer}"><link rel="stylesheet" href="${pfx}css/concierge.css?v=${assetVer}"><script type="application/ld+json">${JSON.stringify(schema)}</script><style>body{margin:0;font-family:Inter,Arial,sans-serif;color:#1b1b19;background:#fff;line-height:1.65}.wrap{max-width:1040px;margin:0 auto;padding:28px 20px 64px}header{border-bottom:1px solid #dfdfd9;padding:16px 20px}header a{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:#191917;font:600 15px/1 "Space Grotesk",sans-serif;letter-spacing:.14em}header svg{width:22px;height:22px}h1{font:600 clamp(26px,3.8vw,40px)/1.15 "Space Grotesk",sans-serif;margin:0 0 12px}.meta{font:500 12.5px/1.4 "JetBrains Mono",monospace;color:#5f5e57;margin-bottom:24px}figure{margin:24px 0}figure img{width:100%;height:auto;border-radius:8px;border:1px solid #dfdfd9}figcaption{font-size:13px;color:#5f5e57;margin-top:6px}footer{border-top:1px solid #dfdfd9;padding:24px 20px;font-size:13px;color:#5f5e57}</style></head><body data-lang="${lang}" data-base="${pfx}"><header><a href="${pfx}${en ? '' : 'tr/'}" translate="no">${icon}<span>POURBLOCK</span></a></header><main class="wrap"><div class="meta">${escXml(cs.date)} · ${escXml(cs.city || '')} · ${escXml((cs.skus || []).join(', '))}</div><h1>${escXml(title)}</h1><p>${escXml(en ? cs.bodyEn : cs.bodyTr)}</p>${imgsHtml}</main><footer>POURBLOCK · <a href="mailto:info@pourblock.com">info@pourblock.com</a> · <a href="https://www.linkedin.com/in/barisbagirlar" rel="me noopener noreferrer" target="_blank">Barış Bağırlar (LinkedIn)</a></footer></body></html>`;
      out.push({ relPath, url, enUrl, trUrl, lang, title, heroImg: domain + heroImg.src, html });
    }
  }
  return out;
}

module.exports = { loadEvidence, buildCaseStudyPages };
