// Generates /sitemap.css — W3C CSS Level 3 XML Namespace stylesheet (@namespace)
// Compatible with Chrome 143+ (where XSLT was removed), Safari, Firefox, and Edge,
// while keeping sitemap.xml, sitemap-en.xml, and sitemap-tr.xml 100% pure standard XML for Googlebot & AI crawlers.

module.exports = function buildSitemapCss() {
  return `@namespace sm url("http://www.sitemaps.org/schemas/sitemap/0.9");
@namespace xhtml url("http://www.w3.org/1999/xhtml");
@namespace image url("http://www.google.com/schemas/sitemap-image/1.1");

:root {
  background: #F8FAFC;
  color: #0F172A;
  font: 14px/1.55 -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

sm|sitemapindex,
sm|urlset {
  display: block;
  max-width: 1240px;
  margin: 0 auto;
  padding: 36px 24px 72px;
  counter-reset: row;
}

sm|sitemapindex::before {
  content: "POURBLOCK — MASTER XML SITEMAP INDEX  ·  2 Language Partitions (EN Global + TR Türkiye)  ·  40 Canonical URLs  ·  160 Indexed WebP Images";
  display: block;
  background: #FFFFFF;
  color: #0F172A;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #8C643D;
  padding: 20px 24px;
  margin-bottom: 20px;
  font: 600 13px/1.5 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  letter-spacing: 0.03em;
}

sm|urlset::before {
  content: "POURBLOCK — CANONICAL XML SITEMAP  ·  20 Canonical URLs (Root + 5 Commercial Hubs + 14 Models)  ·  Hreflang (EN / TR / x-default)  ·  80 WebP Images";
  display: block;
  background: #FFFFFF;
  color: #0F172A;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #8C643D;
  padding: 20px 24px;
  margin-bottom: 20px;
  font: 600 13px/1.5 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  letter-spacing: 0.03em;
}

sm|sitemap,
sm|url {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  column-gap: 14px;
  row-gap: 8px;
  align-items: baseline;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  padding: 16px 20px;
  margin-bottom: 12px;
  counter-increment: row;
}

sm|sitemap::before,
sm|url::before {
  content: counter(row, decimal-leading-zero);
  grid-column: 1;
  grid-row: 1;
  display: inline-block;
  padding: 3px 8px;
  background: #F1F5F9;
  border: 1px solid #CBD5E1;
  color: #334155;
  font: 600 11.5px/1.2 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  text-align: center;
}

sm|loc {
  display: block;
  grid-column: 2;
  grid-row: 1;
  font: 650 14.5px/1.4 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  color: #0F172A;
  word-break: break-all;
}

sm|lastmod {
  display: inline-block;
  grid-column: 3;
  grid-row: 1;
  padding: 3px 10px;
  background: #F8FAFC;
  border: 1px solid #E2E8F0;
  color: #475569;
  font: 500 11.5px/1.3 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  white-space: nowrap;
}

sm|lastmod::before {
  content: "lastmod: ";
  color: #94A3B8;
}

xhtml|link {
  display: block;
  grid-column: 2 / -1;
  font: 500 12px/1.35 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  color: #475569;
  padding-left: 10px;
  border-left: 2px solid #CBD5E1;
}

xhtml|link[hreflang="en"]::before {
  content: "HREFLANG [EN]        → " attr(href);
}

xhtml|link[hreflang="tr"]::before {
  content: "HREFLANG [TR]        → " attr(href);
}

xhtml|link[hreflang="x-default"] {
  display: none;
}

image|image {
  display: grid;
  grid-template-columns: minmax(260px, 1fr) minmax(260px, 1.25fr);
  gap: 6px 16px;
  grid-column: 2 / -1;
  background: #F8FAFC;
  border: 1px solid #E2E8F0;
  padding: 7px 12px;
  font-size: 12px;
}

image|loc {
  display: block;
  font: 500 11.5px/1.4 ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  color: #0369A1;
  word-break: break-all;
}

image|title {
  display: block;
  color: #334155;
  font-size: 12px;
  line-height: 1.4;
}

@media (max-width: 780px) {
  sm|sitemap,
  sm|url {
    grid-template-columns: 40px minmax(0, 1fr);
  }
  sm|lastmod {
    grid-column: 2;
    grid-row: 2;
    justify-self: start;
  }
  image|image {
    grid-template-columns: 1fr;
  }
}
`;
};
