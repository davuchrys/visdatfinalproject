# Draf Laporan — Bab 1 & Bab 2
*Ditulis oleh Davu (103012340479). Untuk disalin Naufal Ramadhan ke laporan final.*

---

## BAB 1 — Pendahuluan

### 1.1 Latar Belakang
Kualitas udara Jakarta dipantau setiap hari oleh lima stasiun, satu di tiap kota administrasi. Hasilnya diumumkan sebagai Indeks Standar Pencemar Udara (ISPU). Makin tinggi angkanya, makin buruk udaranya. Data dari 2010 sampai 2025 berisi lebih dari 25 ribu baris, sehingga pola antarwaktu dan antarwilayah sulit dibaca dari tabel.

Karena itu, kelompok kami mengolah data tersebut menjadi visualisasi teks, peta, jaringan, grafik interaktif, dan animasi, lalu menggabungkannya dalam satu dashboard web yang bisa dibuka siapa saja.

### 1.2 Tujuan
1. Menggambarkan tren ISPU tiap stasiun dari 2010 sampai 2025.
2. Menemukan polutan, stasiun, dan bulan yang paling sering muncul pada hari tidak sehat.
3. Membandingkan kualitas udara antarwilayah Jakarta.
4. Melihat kemiripan pola antarstasiun dan polutan yang dominan di tiap stasiun.

### 1.3 Ruang Lingkup
- Data harian lima stasiun, 1 Januari 2010 – 28 Februari 2025.
- Analisis bersifat deskriptif, bukan prediksi dan bukan pembuktian penyebab polusi.
- Satu stasiun mewakili satu kota administrasi, sehingga hasilnya tidak menggambarkan setiap lingkungan di kota itu.

---

## BAB 2 — Dataset

### 2.1 Sumber Data
Data ISPU berasal dari **Satu Data Jakarta (Dinas Lingkungan Hidup DKI Jakarta), via Kaggle senadu34** (https://www.kaggle.com/datasets/senadu34/air-quality-index-in-jakarta-2010-2021). File diunduh dari salinan dataset itu di GitHub (https://github.com/oeyjade/jakarta-air-quality-analysis-2010-2025-sql-project) pada 27 Desember 2026.

Untuk peta, batas kota diambil dari geoBoundaries (BPS/OCHA, CC BY 3.0 IGO). Dataset tidak memuat koordinat stasiun, jadi titik stasiun memakai perkiraan lokasi wilayah dari OpenStreetMap.

| Kode | Stasiun | Kota administrasi |
|------|---------|-------------------|
| DKI1 | Bundaran HI | Jakarta Pusat |
| DKI2 | Kelapa Gading | Jakarta Utara |
| DKI3 | Jagakarsa | Jakarta Selatan |
| DKI4 | Lubang Buaya | Jakarta Timur |
| DKI5 | Kebon Jeruk | Jakarta Barat |

### 2.2 Karakteristik Data
Data mentah berjumlah **25.865 baris** (5 stasiun × 5.173 hari) dengan 11 kolom: tanggal, stasiun, indeks enam polutan (PM2.5, PM10, SO2, CO, O3, NO2), indeks tertinggi hari itu (`max`), polutan kritis, dan kategori.

| ISPU | Kategori |
|------|----------|
| 0–50 | Baik |
| 51–100 | Sedang |
| 101–200 | Tidak Sehat |
| 201–300 | Sangat Tidak Sehat |
| > 300 | Berbahaya |

Keterbatasan data:
- Data 2022 kosong di semua stasiun, dan 2025 hanya mencakup Januari–Februari.
- Pada 2010 hanya Bundaran HI yang datanya hampir lengkap. Kebon Jeruk baru punya data pada akhir 2012.
- PM2.5 baru masuk perhitungan ISPU sejak September 2020, dan angkanya baru tersedia mulai 2021. Indeks sebelum dan sesudahnya tidak setara.

### 2.3 Data Cleaning
1. **Hari tanpa data dijadikan kosong.** Ada 2.409 baris, sebagian besar tertulis 0. Kalau dibiarkan, hari itu terhitung sebagai udara "Baik".
2. **Baris yang kolomnya bergeser tidak dipakai.** Ada 182 baris dengan `max` yang tidak cocok dengan nilai polutannya. Semuanya berasal dari enam blok satu bulan penuh: Oktober 2020 (Lubang Buaya, Kebon Jeruk), November 2020 (Bundaran HI, Kelapa Gading, Jagakarsa), dan Januari 2023 (Kebon Jeruk).
3. **Kolom polutan dikosongkan pada 44 baris** yang polutan kritisnya PM2.5, tetapi angkanya muncul di kolom polutan lain. Indeks hariannya tetap dipakai.
4. **Label polutan kritis diperbaiki pada 142 baris** yang tidak sesuai dengan polutan tertinggi.
5. **Kategori dihitung ulang** dari angka indeks supaya aturannya seragam.
6. **Data kosong tidak diisi** dengan interpolasi atau nilai perkiraan.

**Hasil akhir:** 23.274 catatan stasiun-hari yang valid (90% dari data mentah), tanpa duplikat.

### 2.4 Statistik Deskriptif (Data Profiling)

| Stasiun | Hari valid | Rata-rata | Median | Std | Maks | Hari > 100 (%) |
|---------|-----:|-----:|-----:|-----:|-----:|-----:|
| Bundaran HI | 5.029 | 64,0 | 63 | 20,1 | 198 | 3,7 |
| Kelapa Gading | 4.788 | 81,1 | 72 | 40,3 | 314 | 17,8 |
| Jagakarsa | 4.735 | 74,4 | 73 | 27,7 | 274 | 14,5 |
| Lubang Buaya | 4.724 | 76,6 | 74 | 26,7 | 287 | 16,0 |
| Kebon Jeruk | 3.998 | 76,3 | 71 | 34,5 | 243 | 17,4 |

**Temuan awal dari data profiling:**
- Sebagian besar hari berkategori **Sedang** (68%). Sekitar 14% hari berada di atas 100.
- **Bundaran HI** paling rendah, dengan 3,7% hari tidak sehat. Empat stasiun lain berkisar 14–18%.
- **Kelapa Gading** mencatat nilai tertinggi, 314 pada 4 November 2012. Rata-ratanya pada 2012 mencapai 147, jauh di atas stasiun lain, sehingga ada kemungkinan masalah alat yang tidak bisa dipastikan dari data ini.
- Polutan kritis yang dominan berganti dari **O3** (61% hari pada 2010–2020) ke **PM2.5** (83% hari pada 2021–2025). Perubahan ini bersamaan dengan perubahan metode ISPU, jadi tidak berarti PM2.5 baru muncul setelah 2020.
- Outlier (lihat `figures/01_boxplot_ispu.png`) tidak dibuang, karena hari dengan polusi ekstrem justru penting untuk dianalisis.
