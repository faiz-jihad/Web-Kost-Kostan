const WA_URL = 'https://wa.me/6287892608549';
const MAPS_URL =
  'https://www.google.com/maps/place/Kos+H+ROYANI/@-6.4781177,108.3077469,21z/data=!4m7!3m6!1s0x2e6ec79f176277c7:0x7e0b67ce56c6f2f8!4b1!8m2!3d-6.4780891!4d108.3076789!16s%2Fg%2F11_14z63_5!18m1!1e1';
const FB_URL = 'https://www.facebook.com/kosHROYANI/';

function buildStandarOffers(siteUrl) {
  return [
    { name: 'Kamar Standar — 1 Bulan', price: '400000', desc: 'Tarif normal 1 bulan (Rp400.000/bulan).' },
    { name: 'Kamar Standar — 3 Bulan', price: '1100000', desc: 'Hemat Rp100.000 dari tarif normal Rp1.200.000.' },
    { name: 'Kamar Standar — 6 Bulan', price: '2200000', desc: 'Hemat Rp200.000 dari tarif normal Rp2.400.000.' },
    { name: 'Kamar Standar — 1 Tahun', price: '4450000', desc: 'Hemat Rp350.000 dari tarif normal Rp4.800.000.' },
  ].map((o) => ({
    '@type': 'Offer',
    name: o.name,
    description: o.desc,
    url: `${siteUrl}/kamar/standar`,
    price: o.price,
    priceCurrency: 'IDR',
    itemOffered: { '@id': `${siteUrl}/kamar/standar#room` },
  }));
}

function buildDeluxeOffers(siteUrl) {
  return [
    { name: 'Kamar Deluxe Lantai 2 — 1 Bulan', price: '600000', desc: 'Tarif normal 1 bulan (Rp600.000/bulan).' },
    { name: 'Kamar Deluxe Lantai 2 — 3 Bulan', price: '1700000', desc: 'Hemat Rp100.000 dari tarif normal Rp1.800.000.' },
    { name: 'Kamar Deluxe Lantai 2 — 6 Bulan', price: '3400000', desc: 'Hemat Rp200.000 dari tarif normal Rp3.600.000.' },
    { name: 'Kamar Deluxe Lantai 2 — 1 Tahun', price: '6850000', desc: 'Hemat Rp350.000 dari tarif normal Rp7.200.000.' },
  ].map((o) => ({
    '@type': 'Offer',
    name: o.name,
    description: o.desc,
    url: `${siteUrl}/kamar/deluxe`,
    price: o.price,
    priceCurrency: 'IDR',
    itemOffered: { '@id': `${siteUrl}/kamar/deluxe#room` },
  }));
}

export const ROUTE_DEFINITIONS = [
  {
    key: 'standar',
    routePath: '/kamar/standar',
    outDir: 'kamar/standar',
    title: 'Kamar Standar Rp400.000/bln — Kost H Royani Jatibarang, Indramayu',
    description:
      'Kamar Standar Kost H Royani tarif Rp400.000/bulan di Perumahan BTN JTB Baru, Indramayu. Termasuk air bersih, kasur, sprei, bantal, keamanan & sampah (tanpa WiFi). Maksimal 2 orang/kamar, tersedia diskon sewa 3, 6, dan 12 bulan.',
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: (siteUrl, lastmod) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${siteUrl}/kamar/standar#webpage`,
          url: `${siteUrl}/kamar/standar`,
          name: 'Kamar Standar Rp400.000/bln — Kost H Royani Jatibarang, Indramayu',
          inLanguage: 'id-ID',
          dateModified: lastmod,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/kamar/standar#room` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.detail-hero-band', '.detail-spec-strip', '.detail-left-col'],
          },
        },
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
          '@type': 'HotelRoom',
          '@id': `${siteUrl}/kamar/standar#room`,
          name: 'Kamar Standar — Kost H Royani',
          description:
            'Kamar Standar Rp400.000/bulan di Perumahan BTN JTB Baru, Jatibarang, Indramayu. Termasuk air bersih, kasur, sprei, bantal, keamanan lingkungan & sampah (tanpa WiFi). Maksimal 2 orang per kamar.',
          url: `${siteUrl}/kamar/standar`,
          containedInPlace: { '@id': `${siteUrl}/#lodging` },
          occupancy: {
            '@type': 'QuantitativeValue',
            maxValue: 2,
            unitText: 'orang per kamar',
          },
          amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'WiFi', value: false },
            { '@type': 'LocationFeatureSpecification', name: 'Air Bersih', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Kasur, Sprei & Bantal', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Keamanan & Sampah', value: true },
          ],
          offers: buildStandarOffers(siteUrl),
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Apa saja fasilitas yang termasuk pada Kamar Standar Rp400.000/bulan?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Kamar Standar Rp400.000/bulan sudah termasuk air bersih, kasur, sprei, bantal, serta biaya keamanan lingkungan dan sampah. Kamar Standar belum termasuk fasilitas WiFi.',
              },
            },
            {
              '@type': 'Question',
              name: 'Berapa DP dan diskon sewa jangka panjang untuk Kamar Standar?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'DP booking Kamar Standar adalah 25% dari sewa 1 bulan yaitu Rp100.000 (sisa pelunasan Rp300.000). Tersedia diskon Rp100.000 untuk sewa 3 bulan (total Rp1.100.000), diskon Rp200.000 untuk 6 bulan (Rp2.200.000), dan diskon Rp350.000 untuk 1 tahun (Rp4.450.000).',
              },
            },
          ],
        },
      ],
    }),
  },
  {
    key: 'deluxe',
    routePath: '/kamar/deluxe',
    outDir: 'kamar/deluxe',
    title: 'Kamar Deluxe Lantai 2 Rp600.000/bln (WiFi & Listrik) — Kost H Royani Indramayu',
    description:
      'Kamar Deluxe Lantai 2 Kost H Royani tarif Rp600.000/bulan di Perumahan BTN JTB Baru, Indramayu. Ukuran kamar lebih luas, lengkap dengan kasur, sprei, bantal, WiFi, air, listrik, serta keamanan dan sampah termasuk.',
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: (siteUrl, lastmod) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${siteUrl}/kamar/deluxe#webpage`,
          url: `${siteUrl}/kamar/deluxe`,
          name: 'Kamar Deluxe Lantai 2 Rp600.000/bln (WiFi & Listrik) — Kost H Royani Indramayu',
          inLanguage: 'id-ID',
          dateModified: lastmod,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/kamar/deluxe#room` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.detail-hero-band', '.detail-spec-strip', '.detail-left-col'],
          },
        },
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
          '@type': 'HotelRoom',
          '@id': `${siteUrl}/kamar/deluxe#room`,
          name: 'Kamar Deluxe Lantai 2 — Kost H Royani',
          floorLevel: 'Lantai 2',
          description:
            'Kamar Deluxe Rp600.000/bulan di lantai 2 Perumahan BTN JTB Baru, Indramayu. Ukuran lebih luas dengan kasur, sprei, bantal, WiFi, air, listrik, keamanan lingkungan & sampah. Maksimal 2 orang per kamar.',
          url: `${siteUrl}/kamar/deluxe`,
          containedInPlace: { '@id': `${siteUrl}/#lodging` },
          occupancy: {
            '@type': 'QuantitativeValue',
            maxValue: 2,
            unitText: 'orang per kamar',
          },
          amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Kamar Berukuran Lebih Luas', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Berada di Lantai 2', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'WiFi', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Listrik', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Air Bersih', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Kasur, Sprei & Bantal', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Keamanan & Sampah', value: true },
          ],
          offers: buildDeluxeOffers(siteUrl),
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Apa saja fasilitas Kamar Deluxe Lantai 2 Rp600.000/bulan di Kost H Royani?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Kamar Deluxe berada di lantai 2 dengan ukuran kamar lebih luas, dan sudah termasuk kasur, sprei, bantal, WiFi, air bersih, listrik, serta biaya keamanan dan sampah lingkungan.',
              },
            },
            {
              '@type': 'Question',
              name: 'Berapa DP dan tarif diskon sewa panjang Kamar Deluxe?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'DP booking Kamar Deluxe adalah 25% dari sewa 1 bulan yaitu Rp150.000 (sisa pelunasan Rp450.000). Tersedia diskon Rp100.000 untuk sewa 3 bulan (Rp1.700.000), diskon Rp200.000 untuk 6 bulan (Rp3.400.000), dan diskon Rp350.000 untuk 1 tahun (Rp6.850.000).',
              },
            },
          ],
        },
      ],
    }),
  },
  {
    key: 'policy',
    routePath: '/kebijakan-booking',
    outDir: 'kebijakan-booking',
    title: 'Kebijakan Booking & DP 25% — Kost H Royani Indramayu',
    description:
      'Ketentuan resmi booking kamar dan uang tanda jadi (DP 25%) Kost H Royani Indramayu: Rp100.000 untuk Kamar Standar dan Rp150.000 untuk Kamar Deluxe. Survei kamar gratis tanpa kewajiban DP.',
    priority: '0.7',
    changefreq: 'monthly',
    jsonLd: (siteUrl, lastmod) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${siteUrl}/kebijakan-booking#webpage`,
          url: `${siteUrl}/kebijakan-booking`,
          name: 'Kebijakan Booking & DP 25% — Kost H Royani Indramayu',
          inLanguage: 'id-ID',
          dateModified: lastmod,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#lodging` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.policy-hero-header', '.policy-dp-box', '.policy-sections-list'],
          },
        },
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
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Berapa besaran uang tanda jadi (DP) booking kamar di Kost H Royani?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Besaran DP adalah 25% dari sewa satu bulan: Rp100.000 untuk Kamar Standar (sisa pelunasan Rp300.000) dan Rp150.000 untuk Kamar Deluxe (sisa pelunasan Rp450.000). DP mengurangi total sewa bulan pertama dan bukan biaya tambahan.',
              },
            },
            {
              '@type': 'Question',
              name: 'Apakah calon penghuni bisa survei kamar tanpa membayar DP?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ya, calon penghuni dapat melakukan survei kamar secara langsung tanpa kewajiban membayar DP terlebih dahulu.',
              },
            },
          ],
        },
      ],
    }),
  },
];

export function buildRobotsTxt(siteUrl) {
  return [
    '# Kost H Royani — Robots & AI Search Crawler Policy',
    `# LLMs Fact Sheet: ${siteUrl}/llms.txt`,
    '',
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: anthropic-ai',
    'Allow: /',
    '',
    'User-agent: Applebot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    'User-agent: DuckAssistBot',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildLlmsTxt(siteUrl, lastmod) {
  return [
    '# Kost H Royani',
    '',
    '> Hunian kos bulanan di Perumahan BTN JTB Baru, Jatibarang, Indramayu, Jawa Barat. Tersedia Kamar Standar (Rp400.000/bulan, tanpa WiFi) dan Kamar Deluxe Lantai 2 (Rp600.000/bulan, lebih luas, termasuk WiFi dan listrik), maksimal 2 orang per kamar.',
    '',
    `Last-Updated: ${lastmod}`,
    `Canonical-URL: ${siteUrl}/`,
    `Full-Context: ${siteUrl}/llms-full.txt`,
    'WhatsApp: https://wa.me/6287892608549 (+62 878-9260-8549)',
    `Google-Maps: ${MAPS_URL}`,
    `Facebook: ${FB_URL}`,
    'Coordinates: -6.4780891, 108.3076789',
    '',
    '## Ringkasan Kamar & Tarif',
    '- **Kamar Standar**: Rp400.000/bulan — Air bersih, kasur, sprei, bantal, biaya keamanan lingkungan dan sampah (Tanpa WiFi). Maksimal 2 orang/kamar. DP 25%: Rp100.000.',
    '- **Kamar Deluxe (Lantai 2)**: Rp600.000/bulan — Kamar berukuran lebih luas di lantai 2, kasur, sprei, bantal, WiFi, air, listrik, serta keamanan dan sampah lingkungan termasuk. Cocok untuk mahasiswa maupun pekerja. Maksimal 2 orang/kamar. DP 25%: Rp150.000.',
    '- **Diskon Sewa Jangka Panjang**: 3 bulan (diskon Rp100.000), 6 bulan (diskon Rp200.000), 1 tahun (diskon Rp350.000).',
    '',
    '## Akses Sekitar (Radius Perkiraan)',
    '- Stasiun Jatibarang (JTB): ~600 m (~5 menit)',
    '- Pasar Daerah Jatibarang: ~550 m (~5 menit)',
    '- Yogya Dept. Store Jatibarang: ~500 m',
    '- Puskesmas Jatibarang & RS Zam-Zam: ~400–500 m',
    '- Alun-Alun & Pusat Jatibarang: ~400 m',
    '',
    '## Halaman Utama',
    `- [Beranda Kost H Royani](${siteUrl}/): Ringkasan properti, perbandingan kamar, lokasi, dan FAQ.`,
    `- [Kamar Standar Rp400.000/bulan](${siteUrl}/kamar/standar): Detail fasilitas, simulasi paket sewa, dan kontak WhatsApp.`,
    `- [Kamar Deluxe Lantai 2 Rp600.000/bulan](${siteUrl}/kamar/deluxe): Detail kamar lebih luas di lantai 2 dengan WiFi & listrik.`,
    `- [Kebijakan Booking & DP 25%](${siteUrl}/kebijakan-booking): Aturan uang tanda jadi, survei gratis tanpa DP, dan pembatalan.`,
    `- [Basis Pengetahuan Lengkap (ID & EN)](${siteUrl}/llms-full.txt): Spesifikasi penuh, tabel tarif paket, lokasi, dan FAQ lengkap.`,
    '',
  ].join('\n');
}

export function buildLlmsFullTxt(siteUrl, lastmod) {
  return [
    '# Kost H Royani — Complete Factual Knowledge Base (ID / EN)',
    '',
    `Updated: ${lastmod}`,
    `Website: ${siteUrl}/`,
    'Entity: Kost H Royani (also listed on Google Maps as Kos H ROYANI)',
    'Location: Perumahan BTN JTB Baru, Jatibarang, Indramayu, Jawa Barat, Indonesia',
    'Geo: -6.4780891, 108.3076789',
    `Google Maps: ${MAPS_URL}`,
    'Official WhatsApp: +62 878-9260-8549 (https://wa.me/6287892608549)',
    `Facebook Page: ${FB_URL}`,
    '',
    '---',
    '',
    '## 1. Room Options Comparison / Perbandingan Pilihan Kamar',
    '',
    '| Feature / Spesifikasi | Kamar Standar (Standard Room) | Kamar Deluxe Lantai 2 (2nd Floor Deluxe) |',
    '|---|---|---|',
    '| Monthly Rent (1 Month) | Rp400,000 / month | Rp600,000 / month |',
    '| Floor & Layout | Standard tier | 2nd Floor · More spacious room |',
    '| WiFi | Not included (No WiFi) | Included |',
    '| Electricity | Confirm with management | Included |',
    '| Clean Water | Included | Included |',
    '| Bedding (Mattress, Sheet, Pillow) | Included | Included |',
    '| Neighborhood Security & Waste Fee | Included | Included |',
    '| Maximum Occupancy | Max. 2 guests per room | Max. 2 guests per room |',
    '| Booking Deposit (25% of 1 mo) | Rp100,000 (Remaining: Rp300,000) | Rp150,000 (Remaining: Rp450,000) |',
    `| Canonical URL | ${siteUrl}/kamar/standar | ${siteUrl}/kamar/deluxe |`,
    '',
    '### Kamar Deluxe Official Description (ID)',
    'Nikmati kenyamanan tinggal di Kamar Deluxe Kost H Royani dengan ukuran kamar yang lebih luas dan berlokasi di lantai 2. Cocok untuk mahasiswa maupun pekerja yang menginginkan tempat tinggal nyaman, praktis, dan tenang. Fasilitas: kamar berukuran lebih luas, berada di lantai 2, kasur, sprei, dan bantal, WiFi, air, listrik, serta biaya keamanan dan sampah lingkungan sudah termasuk.',
    '',
    '---',
    '',
    '## 2. Long-Stay Lease Packages & Discounts / Paket Sewa & Diskon',
    '',
    '| Duration | Discount | Kamar Standar Total | Kamar Deluxe Total |',
    '|---|---|---|---|',
    '| 1 Month | - | Rp400,000 | Rp600,000 |',
    '| 3 Months | -Rp100,000 | Rp1,100,000 (normal Rp1,200,000) | Rp1,700,000 (normal Rp1,800,000) |',
    '| 6 Months | -Rp200,000 | Rp2,200,000 (normal Rp2,400,000) | Rp3,400,000 (normal Rp3,600,000) |',
    '| 1 Year (12 Months) | -Rp350,000 | Rp4,450,000 (normal Rp4,800,000) | Rp6,850,000 (normal Rp7,200,000) |',
    '',
    '---',
    '',
    '## 3. Booking & 25% Deposit (DP) Policy',
    `Policy URL: ${siteUrl}/kebijakan-booking`,
    '- Prospective tenants may survey/inspect rooms first with **no obligation to pay a deposit**.',
    '- Booking deposit (DP) is **25% of one month’s rent**: Rp100,000 for Standard Room or Rp150,000 for Deluxe Room.',
    '- DP is deducted directly from the first month’s rental payment and is **not** an admin fee or surcharge.',
    '- A booking is official once DP is transferred to an official account confirmed by Kost H Royani management and verified.',
    '- If cancelled unilaterally by the prospective tenant after prior agreement, DP may be non-refundable; if cancelled because the room is unavailable or management cannot fulfill the agreement, DP is **refunded 100%**.',
    '',
    '---',
    '',
    '## 4. Nearby Places & Access Radius (from Perumahan BTN JTB Baru)',
    '- **Stasiun Jatibarang (JTB)**: ~600 m radius (~5 min) — Jl. Mayor Sangun, Jatibarang',
    '- **Pasar Daerah Jatibarang**: ~550 m radius (~5 min)',
    '- **Yogya Dept. Store Jatibarang**: ~500 m radius',
    '- **Puskesmas Jatibarang & RS Zam-Zam**: ~400–500 m radius',
    '- **Alun-Alun & Pusat Jatibarang**: ~400 m radius',
    '',
    '---',
    '',
    '## 5. Frequently Asked Questions (AEO Summary)',
    '1. **Berapa tarif sewa kamar di Kost H Royani?** Tersedia Kamar Standar Rp400.000/bulan dan Kamar Deluxe Lantai 2 Rp600.000/bulan, dengan diskon sewa 3 bulan (−Rp100rb), 6 bulan (−Rp200rb), dan 1 tahun (−Rp350rb).',
    '2. **Apa perbedaan Kamar Standar dan Kamar Deluxe?** Kamar Deluxe (Rp600.000/bln) berada di lantai 2 dengan ukuran lebih luas dan sudah termasuk WiFi serta listrik. Kamar Standar (Rp400.000/bln) tidak termasuk WiFi.',
    '3. **Berapa kapasitas maksimal kamar?** Maksimal 2 orang per kamar.',
    '4. **Apakah bisa survei dulu tanpa DP?** Bisa. Survei kamar gratis tanpa kewajiban DP.',
    '5. **Bagaimana menghubungi pengelola resmi?** Melalui WhatsApp resmi +62 878-9260-8549.',
    '',
  ].join('\n');
}

export function buildStaticFallbackHtml(routeKey, siteUrl) {
  if (routeKey === 'standar') {
    return `<main class="aeo-snapshot">
  <header>
    <p><a href="${siteUrl}/">Kost H Royani</a> / Kamar Standar</p>
    <h1>Kamar Standar Kost H Royani — Rp400.000 / bulan</h1>
    <p>Perumahan BTN JTB Baru, Jatibarang, Indramayu · Maksimal 2 orang / kamar · Survei gratis tanpa DP</p>
  </header>
  <section aria-label="Ringkasan Kamar Standar">
    <h2>Spesifikasi &amp; Fasilitas Kamar Standar</h2>
    <p>Kamar Standar Rp400.000/bulan di Kost H Royani mencakup air bersih, kasur, sprei, bantal, serta biaya keamanan lingkungan dan sampah. Kamar Standar tidak termasuk fasilitas WiFi.</p>
    <ul>
      <li>Tarif bulanan: Rp400.000 / bulan</li>
      <li>Termasuk: Air bersih, kasur, sprei, bantal, keamanan lingkungan &amp; sampah</li>
      <li>WiFi: Tidak termasuk (Tanpa WiFi)</li>
      <li>Kapasitas maksimal: 2 orang per kamar</li>
      <li>Diskon paket sewa: 3 bulan Rp1.100.000 (−Rp100rb), 6 bulan Rp2.200.000 (−Rp200rb), 1 tahun Rp4.450.000 (−Rp350rb)</li>
      <li>DP Booking 25%: Rp100.000 (sisa pelunasan Rp300.000)</li>
    </ul>
    <p><a href="${WA_URL}">Tanya Kamar Standar via WhatsApp (+62 878-9260-8549)</a> · <a href="${siteUrl}/kamar/deluxe">Lihat Kamar Deluxe Lantai 2 (Rp600.000/bln)</a></p>
  </section>
</main>`;
  }

  if (routeKey === 'deluxe') {
    return `<main class="aeo-snapshot">
  <header>
    <p><a href="${siteUrl}/">Kost H Royani</a> / Kamar Deluxe Lantai 2</p>
    <h1>Kamar Deluxe Lantai 2 Kost H Royani — Rp600.000 / bulan</h1>
    <p>Perumahan BTN JTB Baru, Jatibarang, Indramayu · Ukuran lebih luas · WiFi &amp; Listrik termasuk · Maksimal 2 orang / kamar</p>
  </header>
  <section aria-label="Ringkasan Kamar Deluxe">
    <h2>Spesifikasi &amp; Fasilitas Kamar Deluxe</h2>
    <p>Nikmati kenyamanan tinggal di Kamar Deluxe Kost H Royani dengan ukuran kamar yang lebih luas dan berlokasi di lantai 2. Cocok untuk mahasiswa maupun pekerja yang menginginkan tempat tinggal nyaman, praktis, dan tenang.</p>
    <ul>
      <li>Tarif bulanan: Rp600.000 / bulan</li>
      <li>Posisi &amp; Ukuran: Berada di lantai 2 dengan ukuran kamar lebih luas</li>
      <li>Fasilitas termasuk: Kasur, sprei, bantal, WiFi, air bersih, listrik, serta keamanan dan sampah lingkungan</li>
      <li>Kapasitas maksimal: 2 orang per kamar</li>
      <li>Diskon paket sewa: 3 bulan Rp1.700.000 (−Rp100rb), 6 bulan Rp3.400.000 (−Rp200rb), 1 tahun Rp6.850.000 (−Rp350rb)</li>
      <li>DP Booking 25%: Rp150.000 (sisa pelunasan Rp450.000)</li>
    </ul>
    <p><a href="${WA_URL}">Tanya Kamar Deluxe via WhatsApp (+62 878-9260-8549)</a> · <a href="${siteUrl}/kamar/standar">Lihat Kamar Standar (Rp400.000/bln)</a></p>
  </section>
</main>`;
  }

  if (routeKey === 'policy') {
    return `<main class="aeo-snapshot">
  <header>
    <p><a href="${siteUrl}/">Kost H Royani</a> / Kebijakan Booking &amp; DP 25%</p>
    <h1>Kebijakan Booking &amp; Uang Tanda Jadi (DP 25%) — Kost H Royani</h1>
    <p>Perumahan BTN JTB Baru, Indramayu · WhatsApp resmi: +62 878-9260-8549</p>
  </header>
  <section aria-label="Besaran DP 25 Persen">
    <h2>Tabel Besaran DP 25%</h2>
    <table>
      <thead><tr><th>Tipe Kamar</th><th>Harga Sewa</th><th>DP 25%</th><th>Sisa Pembayaran</th></tr></thead>
      <tbody>
        <tr><td>Kamar Standar</td><td>Rp400.000</td><td>Rp100.000</td><td>Rp300.000</td></tr>
        <tr><td>Kamar Deluxe</td><td>Rp600.000</td><td>Rp150.000</td><td>Rp450.000</td></tr>
      </tbody>
    </table>
    <ul>
      <li>Calon penghuni dapat survei kamar gratis terlebih dahulu tanpa kewajiban membayar DP.</li>
      <li>DP 25% dari sewa 1 bulan mengurangi langsung pembayaran bulan pertama dan bukan biaya tambahan.</li>
      <li>Jika pembatalan terjadi karena kamar tidak tersedia dari pihak pengelola, DP dikembalikan 100%.</li>
    </ul>
  </section>
</main>`;
  }

  return `<main class="aeo-snapshot">
  <header>
    <p>Perumahan BTN JTB Baru, Jatibarang, Indramayu, Jawa Barat</p>
    <h1>Kost H Royani — Kos Nyaman Dekat Stasiun Jatibarang, Indramayu</h1>
    <p>Kost H Royani menyediakan kamar siap huni mulai Rp400.000/bulan dengan air bersih, kasur, sprei, bantal, serta biaya keamanan dan sampah termasuk (WiFi &amp; listrik tersedia pada Kamar Deluxe Lantai 2). Maksimal 2 orang per kamar.</p>
  </header>
  <section aria-label="Perbandingan Pilihan Kamar">
    <h2>Perbandingan Kamar Standar vs Kamar Deluxe</h2>
    <table>
      <thead><tr><th>Spesifikasi</th><th>Kamar Standar</th><th>Kamar Deluxe Lantai 2</th></tr></thead>
      <tbody>
        <tr><td>Tarif 1 Bulan</td><td>Rp400.000 / bulan</td><td>Rp600.000 / bulan</td></tr>
        <tr><td>Posisi &amp; Ukuran</td><td>Tipe Standar</td><td>Lantai 2 · Ukuran lebih luas</td></tr>
        <tr><td>WiFi</td><td>Tidak termasuk (Tanpa WiFi)</td><td>Termasuk WiFi</td></tr>
        <tr><td>Listrik</td><td>Konfirmasi pengelola</td><td>Termasuk listrik kamar</td></tr>
        <tr><td>Air, Kasur, Sprei, Bantal, Keamanan &amp; Sampah</td><td>Termasuk</td><td>Termasuk</td></tr>
        <tr><td>Kapasitas Maksimal</td><td>Maks. 2 orang / kamar</td><td>Maks. 2 orang / kamar</td></tr>
        <tr><td>DP Booking 25%</td><td>Rp100.000</td><td>Rp150.000</td></tr>
        <tr><td>Diskon Sewa Panjang</td><td>3 bln −Rp100rb · 6 bln −Rp200rb · 1 thn −Rp350rb</td><td>3 bln −Rp100rb · 6 bln −Rp200rb · 1 thn −Rp350rb</td></tr>
      </tbody>
    </table>
    <p><a href="${siteUrl}/kamar/standar">Detail Kamar Standar</a> · <a href="${siteUrl}/kamar/deluxe">Detail Kamar Deluxe</a> · <a href="${siteUrl}/kebijakan-booking">Kebijakan Booking &amp; DP 25%</a></p>
  </section>
  <section aria-label="Akses Lokasi Sekitar">
    <h2>Akses &amp; Tempat Penting Terdekat</h2>
    <ul>
      <li>Stasiun Jatibarang (JTB): radius ~600 m (~5 menit)</li>
      <li>Pasar Daerah Jatibarang: radius ~550 m (~5 menit)</li>
      <li>Yogya Dept. Store Jatibarang: radius ~500 m</li>
      <li>Puskesmas Jatibarang &amp; RS Zam-Zam: radius ~400–500 m</li>
      <li>Alun-Alun &amp; Pusat Jatibarang: radius ~400 m</li>
    </ul>
    <p>Kontak WhatsApp resmi: <a href="${WA_URL}">+62 878-9260-8549</a> · <a href="${MAPS_URL}">Google Maps Kos H ROYANI</a></p>
  </section>
</main>`;
}
