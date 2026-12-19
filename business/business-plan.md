# Rencana Pengembangan Bisnis — KOST H Royani

Terakhir diperbarui: 2026-12-20
Status: Kerangka rencana terpadu (`TEMPLATE + FAKTA TERVERIFIKASI`). Bagian angka keuangan dan jumlah unit menunggu konfirmasi pemilik di `business/financial-data.json`.

## 1. Ringkasan Bisnis `[FAKTA]`
- **Nama**: KOST H Royani (Google Maps: `Kos H ROYANI`)
- **Lokasi**: Perumahan BTN JTB Baru, Jatibarang, Indramayu, Jawa Barat
- **Produk Utama**: Kamar Standar (`Rp400.000/bulan`, tanpa WiFi) dan Kamar Rp600.000 / Deluxe Lantai 2 (`Rp600.000/bulan`, lebih luas, termasuk WiFi, listrik, kipas angin dinding).
- **Kelebihan Terverifikasi**: Keamanan lingkungan & sampah termasuk, survei gratis tanpa DP, DP 25% transparan memotong bulan pertama, pembayaran digital DANA Business, diskon sewa 3/6/12 bulan, serta akses dekat Stasiun Jatibarang (~600 m) dan Pasar Daerah Jatibarang (~550 m).

## 2. Analisis Pasar & Kompetitor
- *Status*: `[PERLU RISET LANGSUNG]` — jalankan skill `kost-competitor-research` menggunakan sumber publik (Google Maps, situs listing kos, grup publik Facebook) sebelum memutuskan penyesuaian harga.
- Faktor pembanding wajib: harga bulanan, fasilitas WiFi, kebijakan listrik (termasuk/token), lokasi ke Stasiun Jatibarang, keamanan, dan review penghuni asli.

## 3. Segmentasi Pelanggan `[HIPOTESIS]`
*(Validasi dengan data inquiry WhatsApp aktual sebelum menyusun kampanye berbayar)*
1. **Mahasiswa** — sensitif terhadap harga & akses fasilitas harian/WiFi.
2. **Pekerja / Karyawan lokal Jatibarang** — mencari hunian tenang, aman, dekat pasar/pusat kota & Stasiun JTB.
3. **Perantau kerja / pendatang jangka pendek-menengah** — menghargai transparansi foto asli, survei mudah, proses DP jelas, dan pembayaran DANA Business.

## 4. Strategi Harga & Penawaran
- Pertahankan pemisahan nilai yang jernih antara **Standar (`Rp400.000`)** dan **Deluxe Lantai 2 (`Rp600.000`)** agar calon penghuni mudah memilih sesuai anggaran tanpa kebingungan fasilitas.
- Dorong **diskon sewa jangka panjang** (3 bln `-Rp100rb`, 6 bln `-Rp200rb`, 1 thn `-Rp350rb`) untuk menurunkan *vacancy loss* dan biaya perputaran penyewa.
- Jangan menaikkan/menurunkan tarif sebelum riset kompetitor dan biaya operasional aktual terisi.

## 5. Proyeksi Keuangan
- Lihat `business/financial-data.json`.
- **Status data**: Jumlah unit, okupansi saat ini, dan biaya operasional bulanan belum diberikan pemilik (`null`).
- Jalankan skill `kost-pricing-cfo` begitu pemilik mengonfirmasi angka aktual untuk menghitung: omzet per tipe kamar, *occupancy rate*, NOI bulanan, *break-even occupancy*, dan proyeksi 12 bulan.

## 6. Strategi Pemasaran & Akuisisi
- Lihat `business/marketing-plan.md`.
- Prioritas 0-biaya terlebih dahulu: optimasi Google Business Profile (`Kos H ROYANI`), konsistensi posting organik Facebook, katalog & alur chat WhatsApp Business, serta website `https://www.kosthroyani.my.id/`.

## 7. Strategi Operasional
- Lihat `business/operations.md`.
- Fokus pada kecepatan balas WhatsApp, kejelasan fasilitas per kamar, verifikasi dana DANA Business/transfer, dokumentasi check-in/check-out, serta koordinasi RT/RW setempat.

## 8. Risiko Utama & Mitigasi
| Risiko | Kategori | Mitigasi |
|---|---|---|
| Kebingungan fasilitas (WiFi/listrik/kipas/AC antarunit) | Reputasi | Pisahkan katalog, foto, dan deskripsi per tipe kamar secara eksplisit. |
| Lonjakan biaya listrik pada kamar *all-in* (Deluxe) | Keuangan | Catat tagihan PLN bulanan aktual & tetapkan aturan pemakaian wajar yang disepakati di awal. |
| Penipuan/salah transfer DP | Operasional | Selalu konfirmasi nomor/nama akun resmi DANA Business/bank langsung dari pengelola; wajib cek dana masuk. |
| Ketergantungan 1 kanal pemasaran | Pertumbuhan | Gabungkan Google Maps + Facebook + website organik + referensi penghuni puas. |

## 9. Peta Jalan Pertumbuhan (Roadmap)
1. **Tahap 1 (Minggu 1–2 — Data & Fondasi)**: Pemilik melengkapi `business/financial-data.json` & mengonfirmasi aturan rumah/parkir/listrik Standar.
2. **Tahap 2 (Minggu 3–4 — Riset & Validasi)**: Jalankan `kost-competitor-research` + `kost-pricing-cfo` untuk menentukan posisi harga dan BEP akurat.
3. **Tahap 3 (Bulan 2 — Akuisisi Organik & SOP)**: Terapkan kalender 30 hari di `business/marketing-plan.md` dan catat rasio inquiry → survei → booking.
4. **Tahap 4 (Bulan 3+ — Optimasi Berbasis Data)**: Evaluasi uji eksperimen berbiaya rendah (mis. perbaikan foto/bundel durasi) sebelum mempertimbangkan belanja iklan berbayar atau peningkatan fasilitas fisik.
