import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function resolveSiteUrl() {
  const candidates = [
    process.env.VITE_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.URL,
    process.env.CF_PAGES_URL,
  ];
  const raw = candidates.find((v) => typeof v === 'string' && v.trim().length > 0);
  const chosen = (raw || 'https://www.kosthroyani.my.id').trim();
  return chosen.replace(/\/+$/, '');
}

const ROUTE_DEFINITIONS = [
  {
    routePath: '/kamar/standar',
    outDir: 'kamar/standar',
    title: 'Kamar Standar Rp400.000/bln — Kost H Royani Jatibarang, Indramayu',
    description:
      'Kamar Standar Kost H Royani tarif Rp400.000/bulan di Perumahan BTN JTB Baru, Indramayu. Termasuk air bersih, kasur, sprei, bantal, keamanan & sampah (tanpa WiFi). Maksimal 2 orang/kamar, tersedia diskon sewa 3, 6, dan 12 bulan.',
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: (siteUrl) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Kamar Standar',
              item: `${siteUrl}/kamar/standar`,
            },
          ],
        },
        {
          '@type': 'Offer',
          name: 'Kamar Standar — Kost H Royani',
          description:
            'Kamar Standar Rp400.000/bulan di Perumahan BTN JTB Baru, Jatibarang, Indramayu. Termasuk air bersih, kasur, sprei, bantal, keamanan lingkungan & sampah (tanpa WiFi). Maksimal 2 orang per kamar.',
          url: `${siteUrl}/kamar/standar`,
          price: '400000',
          priceCurrency: 'IDR',
        },
      ],
    }),
  },
  {
    routePath: '/kamar/deluxe',
    outDir: 'kamar/deluxe',
    title: 'Kamar Deluxe Lantai 2 Rp600.000/bln (WiFi & Listrik) — Kost H Royani Indramayu',
    description:
      'Kamar Deluxe Lantai 2 Kost H Royani tarif Rp600.000/bulan di Perumahan BTN JTB Baru, Indramayu. Ukuran kamar lebih luas, lengkap dengan kasur, sprei, bantal, WiFi, air, listrik, serta keamanan dan sampah termasuk.',
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: (siteUrl) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Kamar Deluxe Lantai 2',
              item: `${siteUrl}/kamar/deluxe`,
            },
          ],
        },
        {
          '@type': 'Offer',
          name: 'Kamar Deluxe Lantai 2 — Kost H Royani',
          description:
            'Kamar Deluxe Rp600.000/bulan di lantai 2 Perumahan BTN JTB Baru, Indramayu. Ukuran lebih luas dengan kasur, sprei, bantal, WiFi, air, listrik, keamanan lingkungan & sampah. Maksimal 2 orang per kamar.',
          url: `${siteUrl}/kamar/deluxe`,
          price: '600000',
          priceCurrency: 'IDR',
        },
      ],
    }),
  },
  {
    routePath: '/kebijakan-booking',
    outDir: 'kebijakan-booking',
    title: 'Kebijakan Booking & DP 25% — Kost H Royani Indramayu',
    description:
      'Ketentuan resmi booking kamar dan uang tanda jadi (DP 25%) Kost H Royani Indramayu: Rp100.000 untuk Kamar Standar dan Rp150.000 untuk Kamar Deluxe. Survei kamar gratis tanpa kewajiban DP.',
    priority: '0.7',
    changefreq: 'monthly',
    jsonLd: (siteUrl) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Kebijakan Booking & DP',
              item: `${siteUrl}/kebijakan-booking`,
            },
          ],
        },
      ],
    }),
  },
];

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSitemapXml(siteUrl, lastmod) {
  const urls = [
    {
      loc: `${siteUrl}/`,
      changefreq: 'weekly',
      priority: '1.0',
      images: [`${siteUrl}/og-kost-h-royani.jpg`],
    },
    ...ROUTE_DEFINITIONS.map((r) => ({
      loc: `${siteUrl}${r.routePath}`,
      changefreq: r.changefreq,
      priority: r.priority,
      images: r.routePath.startsWith('/kamar/') ? [`${siteUrl}/og-kost-h-royani.jpg`] : [],
    })),
  ];

  const itemsXml = urls
    .map((u) => {
      const imageXml = (u.images || [])
        .map(
          (img) =>
            `\n    <image:image>\n      <image:loc>${img}</image:loc>\n    </image:image>`
        )
        .join('');
      return `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>${imageXml}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${itemsXml}\n</urlset>\n`;
}

function buildRobotsTxt(siteUrl) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

function seoStaticPlugin() {
  const siteUrl = resolveSiteUrl();
  let outDirPath = 'dist';

  return {
    name: 'kost-h-royani-seo-static',
    configResolved(config) {
      outDirPath = config.build.outDir || 'dist';
    },
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, siteUrl);
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDirPath);
      const indexHtmlPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8').replace(/__SITE_URL__/g, siteUrl);
      fs.writeFileSync(indexHtmlPath, baseHtml, 'utf8');

      // Generate dedicated static index.html per route with route-specific meta, canonical & JSON-LD
      for (const route of ROUTE_DEFINITIONS) {
        const canonical = `${siteUrl}${route.routePath}`;
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDesc = escapeHtmlAttr(route.description);

        let routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
            `<link rel="canonical" href="${canonical}" />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:url" content="${canonical}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
            `<script type="application/ld+json">${JSON.stringify(route.jsonLd(siteUrl))}</script>`
          );

        const targetDir = path.join(distRoot, route.outDir);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
      }

      // Generate noindex 404.html to avoid soft-404 indexing
      const notFoundHtml = baseHtml
        .replace(/<title>[\s\S]*?<\/title>/, '<title>Halaman Tidak Ditemukan — Kost H Royani</title>')
        .replace(
          /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
          '<meta name="robots" content="noindex, nofollow" />'
        );
      fs.writeFileSync(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');

      // Generate sitemap.xml and robots.txt in dist (and keep public/ in sync)
      const lastmod = new Date().toISOString().slice(0, 10);
      const sitemapXml = buildSitemapXml(siteUrl, lastmod);
      const robotsTxt = buildRobotsTxt(siteUrl);

      fs.writeFileSync(path.join(distRoot, 'sitemap.xml'), sitemapXml, 'utf8');
      fs.writeFileSync(path.join(distRoot, 'robots.txt'), robotsTxt, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoStaticPlugin()],
});
