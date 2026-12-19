# Kost H Royani — Website Properti, SEO/GEO/AEO & Business Docs

Website resmi untuk **Kost H Royani** (Perumahan BTN JTB Baru, Jatibarang, Indramayu, Jawa Barat) yang tayang di [`https://www.kosthroyani.my.id/`](https://www.kosthroyani.my.id/). Dibangun menggunakan **React 19**, **Vite 8**, dan **Tailwind CSS v4** dengan arah desain editorial properti yang hangat, minimalis, responsif di semua perangkat, dan dioptimalkan untuk **SEO, GEO (Generative Engine Optimization), serta AEO (Answer Engine Optimization)**.

---

## Ringkasan Properti & Tarif

| Tipe Kamar | Tarif / Bulan | Fasilitas Utama | Kapasitas | DP Booking (25%) |
|---|---:|---|---|---:|
| **Kamar Standar** | `Rp400.000` | Air bersih, kasur, sprei, bantal, keamanan & sampah lingkungan (**tanpa WiFi**) | Maks. 2 orang | `Rp100.000` (sisa `Rp300.000`) |
| **Kamar Deluxe (Lantai 2)** | `Rp600.000` | Ukuran lebih luas, lantai 2, **WiFi**, **listrik**, air bersih, kasur, sprei, bantal, keamanan & sampah lingkungan | Maks. 2 orang | `Rp150.000` (sisa `Rp450.000`) |

- **Diskon sewa panjang**: `3 bulan` (−`Rp100.000`), `6 bulan` (−`Rp200.000`), `1 tahun` (−`Rp350.000`).
- **Survei gratis** tanpa kewajiban DP; DP 25% langsung memotong sewa bulan pertama (bukan biaya tambahan).
- **Akses sekitar (radius perkiraan)**: Stasiun Jatibarang JTB (~600 m), Pasar Daerah Jatibarang (~550 m), Yogya Dept. Store (~500 m), Puskesmas & RS Zam-Zam (~400–500 m), Alun-Alun Jatibarang (~400 m).
- **Kontak resmi**: WhatsApp [`+62 878-9260-8549`](https://wa.me/6287892608549) · [Google Maps Kos H ROYANI](https://www.google.com/maps/place/Kos+H+ROYANI/@-6.4781177,108.3077469,21z/data=!4m7!3m6!1s0x2e6ec79f176277c7:0x7e0b67ce56c6f2f8!4b1!8m2!3d-6.4780891!4d108.3076789!16s%2Fg%2F11_14z63_5!18m1!1e1) · [Facebook `@kosHROYANI`](https://www.facebook.com/kosHROYANI/).

---

## Fitur Utama Website

- **Dwibahasa (Indonesia & Inggris)** — Pengubah bahasa dengan ikon bendera SVG (`FlagID` / `FlagEN`) di navbar dan footer yang tersimpan di `localStorage` sekaligus menyinkronkan `<title>`, meta description, dan `og:locale`.
- **Welcome Loader & Tipografi Animasi** — Tirai pembuka (`WelcomeLoader`), efek huruf per huruf (`SplitTextReveal`), reveal berbasis `IntersectionObserver`, parallax halus, dan indikator progres scroll dengan dukungan penuh `prefers-reduced-motion`.
- **About Us Editorial Responsif (`#tentang`)** — Header split 2 kolom, kolase foto asli non-overlap (area teras + kartu pendamping Balkon Lantai 2), kartu 3 pilar hunian, serta strip metrik `gap: 1px` (4 kolom → 2×2 → 1 kolom).
- **Full-Screen Scrollytelling (`#tur-ruang`)** — Tur virtual 108 frame teroptimasi (`public/frames/frame_001.jpg` – `frame_108.jpg`) pada `<canvas>` responsif dengan 4 chapter interaktif.
- **Perbandingan Kamar & Halaman Detail (`/` · `/kamar/standar` · `/kamar/deluxe`)**:
  - Tabel perbandingan semantik **Kamar Standar vs Kamar Deluxe** langsung di beranda (`<caption>`, `scope="col"`, `scope="row"`).
  - Galeri **Kamar Deluxe** menampilkan foto khusus lantai 2 (interior, depan kamar, balkon lantai 2, kamar mandi) dengan dukungan mode portrait (`object-fit: contain`) agar seluruh ruangan tampil utuh.
  - Kalkulator durasi & diskon (`1 / 3 / 6 / 12 bulan`) yang otomatis mengisi pesan booking WhatsApp.
  - Strip spesifikasi semantik `<dl>/<dt>/<dd>` dan tombol perbandingan antar tipe kamar.
- **Kebijakan Booking & DP 25% (`/kebijakan-booking`)** — Tabel ringkas besaran DP, aturan survei gratis, pembatalan, pelunasan, dan transparansi pembayaran resmi.
- **FAQ Direct-Answer (`#faq`)** — 7 pertanyaan & jawaban faktual (`ID` & `EN`) untuk pengunjung maupun ekstraksi Answer Engine.
- **Peta Interaktif & Lokasi Terdekat (`#lokasi`)** — Embed Google Maps **Kos H ROYANI**, filter kategori yang dapat digeser di layar mobile, pratinjau pin tiap tempat penting, dan tautan rute langsung.
- **Responsif All Device** — Dioptimalkan untuk desktop, tablet, dan ponsel (`<= 1024px`, `<= 991px`, `<= 767px`, `<= 640px`, `<= 400px`, `<= 380px`), termasuk scroll sentuh tabel (`-webkit-overflow-scrolling: touch`), grid thumbnail 2×2 di mobile, tombol durasi minimal `44px` di layar kecil, dan `env(safe-area-inset-bottom)` untuk tombol WhatsApp mengambang.

---

## Arsitektur SEO, GEO & AEO

Setiap `npm run build` menjalankan generator otomatis di `scripts/seoArtifacts.mjs` melalui plugin Vite di `vite.config.js`:

- **Clean Canonical Routes** — Menghasilkan HTML statis terpisah untuk `/`, `/kamar/standar`, `/kamar/deluxe`, `/kebijakan-booking`, dan `404.html` (`noindex, nofollow`). Route hash lama (`#/kamar/...`, `#/kebijakan-booking`) tetap dialihkan otomatis ke URL kanonikal di `App.jsx`.
- **Static Pre-Mounted AEO Snapshots** — Menyisipkan konten HTML semantik (`.aeo-snapshot`) di dalam `<div id="root">` pada tiap rute agar crawler AI/non-JS tetap dapat membaca harga, tabel perbandingan, fasilitas, dan kontak resmi; otomatis digantikan oleh React saat aplikasi dimuat di browser.
- **Entity Knowledge Graph (`Schema.org JSON-LD`)** — Graph saling terhubung via `@id` (`WebSite`, `WebPage` dengan `dateModified` & `SpeakableSpecification`, `LodgingBusiness`, `HotelRoom` terpisah untuk Standar & Deluxe Lantai 2 beserta perbedaan `WiFi`/`Listrik`, `Offer` paket 1/3/6/12 bulan, `BreadcrumbList`, dan `FAQPage`).
- **AI & Search Discovery**:
  - `llms.txt` — Ringkasan fakta terstruktur untuk LLM & AI search.
  - `llms-full.txt` — Basis pengetahuan faktual lengkap (`ID` & `EN`).
  - `robots.txt` — Secara eksplisit mengizinkan crawler mesin pencari & AI (`Googlebot`, `Google-Extended`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Applebot`, `Applebot-Extended`, `DuckAssistBot`).
  - `sitemap.xml` — Sitemap XML dengan `lastmod` otomatis dan tag `<image:image>`.
- **Header & Routing Produksi** — Dikonfigurasi pada `vercel.json` dan `public/_redirects` untuk `Content-Type` UTF-8 (`sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`) dan cache immutable aset `/frames/`.

---

## Dokumentasi Bisnis (`business/`)

Repository ini juga menyimpan sumber data bisnis terstruktur agar strategi, pemasaran, operasional, dan finansial tetap sinkron:

- `business/profile.md` — Identitas resmi, kanal komunikasi/pembayaran, & item yang menunggu konfirmasi pemilik.
- `business/room-types.md` — Spesifikasi terverifikasi tiap tipe kamar, diskon durasi, dan kebijakan DP 25%.
- `business/financial-data.json` — Template keuangan `IDR` (nilai yang belum diberikan pemilik dibiarkan `null`).
- `business/marketing-plan.md` — Strategi Google Business Profile, Facebook, WhatsApp Business, & kalender 30 hari.
- `business/operations.md` — SOP operasional harian dari inquiry WhatsApp hingga check-out.
- `business/business-plan.md` — Rencana pengembangan bisnis terpadu.

---

## Struktur Folder

```text
├── business/                # Data profil, tipe kamar, finansial (IDR), marketing & SOP
├── images/                  # Foto asli properti (termasuk images/deluxe/) & logo sumber
├── public/
│   ├── frames/              # 108 frame teroptimasi untuk scrollytelling
│   ├── llms.txt             # Ringkasan fakta untuk AI/LLM (sinkron saat build)
│   ├── llms-full.txt        # Basis pengetahuan lengkap ID/EN (sinkron saat build)
│   ├── robots.txt           # Kebijakan crawler search & AI
│   ├── sitemap.xml          # Sitemap XML dengan image extension
│   └── _redirects           # Pass-through rute statis (Netlify/Cloudflare Pages)
├── scripts/
│   └── seoArtifacts.mjs     # Generator JSON-LD, llms.txt, robots.txt & HTML snapshot
├── src/
│   ├── assets/              # Foto properti teroptimasi (Standar & Deluxe Lantai 2)
│   ├── components/          # Navbar, Hero, AboutSection, ScrollySection, RoomsSection, RoomDetailPage, BookingPolicyPage, FaqSection, ClosingSection, Footer, dll.
│   ├── data/
│   │   ├── kostData.js      # Konstanta kontak, koordinat Maps, aset, & kalkulasi diskon
│   │   └── translations.js  # Konten dwibahasa (ID & EN) + perbandingan kamar & FAQ
│   ├── hooks/
│   │   └── useMotion.js     # Smooth scroll, parallax, scroll progress & reduced-motion
│   ├── App.jsx              # Routing kanonikal, sinkronisasi SEO runtime & bahasa
│   ├── main.jsx
│   └── styles.css           # Design tokens, layout responsif all-device & animasi
├── index.html               # Meta SEO, geo tags, llms.txt link & JSON-LD beranda
├── vercel.json              # Konfigurasi cleanUrls & headers Vercel
├── vite.config.js           # Plugin build SEO/GEO/AEO statis
└── package.json
```

---

## Menjalankan Secara Lokal

1. Pastikan **Node.js 20+** sudah terpasang.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Build produksi (otomatis menghasilkan rute statis, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, dan `404.html` di `dist/`):
   ```bash
   npm run build
   ```
5. Pratinjau hasil build produksi:
   ```bash
   npm run preview
   ```

---

## Tech Stack

- **React 19**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
