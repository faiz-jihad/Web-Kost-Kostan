import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildStaticFallbackHtml,
  ROUTE_DEFINITIONS,
} from './scripts/seoArtifacts.mjs';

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

function seoStaticPlugin() {
  const siteUrl = resolveSiteUrl();
  const lastmod = new Date().toISOString().slice(0, 10);
  let outDirPath = 'dist';
  let isBuild = false;

  return {
    name: 'kost-h-royani-seo-static',
    configResolved(config) {
      outDirPath = config.build.outDir || 'dist';
      isBuild = config.command === 'build';
    },
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, siteUrl).replace(/__LASTMOD__/g, lastmod);
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDirPath);
      const indexHtmlPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseTemplate = fs
        .readFileSync(indexHtmlPath, 'utf8')
        .replace(/__SITE_URL__/g, siteUrl)
        .replace(/__LASTMOD__/g, lastmod);

      const injectSnapshot = (html, key) =>
        html.replace(
          /<div id="root"><\/div>/i,
          `<div id="root">${buildStaticFallbackHtml(key, siteUrl)}</div>`
        );

      fs.writeFileSync(indexHtmlPath, injectSnapshot(baseTemplate, 'home'), 'utf8');

      // Generate dedicated static index.html per route with route-specific meta, canonical, JSON-LD & AEO HTML snapshot
      for (const route of ROUTE_DEFINITIONS) {
        const canonical = `${siteUrl}${route.routePath}`;
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDesc = escapeHtmlAttr(route.description);

        let routeHtml = baseTemplate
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
            `<script type="application/ld+json">${JSON.stringify(route.jsonLd(siteUrl, lastmod))}</script>`
          );

        routeHtml = injectSnapshot(routeHtml, route.key);

        const targetDir = path.join(distRoot, route.outDir);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
      }

      // Generate noindex 404.html to avoid soft-404 indexing
      const notFoundHtml = baseTemplate
        .replace(/<title>[\s\S]*?<\/title>/, '<title>Halaman Tidak Ditemukan — Kost H Royani</title>')
        .replace(
          /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
          '<meta name="robots" content="noindex, nofollow" />'
        );
      fs.writeFileSync(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');

      // Generate sitemap.xml, robots.txt, llms.txt & llms-full.txt in dist (and sync public/ on build)
      const sitemapXml = buildSitemapXml(siteUrl, lastmod);
      const robotsTxt = buildRobotsTxt(siteUrl);
      const llmsTxt = buildLlmsTxt(siteUrl, lastmod);
      const llmsFullTxt = buildLlmsFullTxt(siteUrl, lastmod);

      fs.writeFileSync(path.join(distRoot, 'sitemap.xml'), sitemapXml, 'utf8');
      fs.writeFileSync(path.join(distRoot, 'robots.txt'), robotsTxt, 'utf8');
      fs.writeFileSync(path.join(distRoot, 'llms.txt'), llmsTxt, 'utf8');
      fs.writeFileSync(path.join(distRoot, 'llms-full.txt'), llmsFullTxt, 'utf8');

      if (isBuild) {
        const publicDir = path.resolve(process.cwd(), 'public');
        if (fs.existsSync(publicDir)) {
          fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
          fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
          fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
          fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoStaticPlugin()],
});
