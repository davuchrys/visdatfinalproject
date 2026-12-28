# Draf Laporan — Bab 3.3 & 3.4
*Ditulis oleh Tristan (103012300253). Untuk disalin Naufal Ramadhan ke laporan final.*

---

### 3.3 Visualisasi Jaringan

#### Metode
Dua jaringan dibuat dengan NetworkX.

1. **Jaringan korelasi antarstasiun (weighted network).** Node adalah lima stasiun. Bobot edge adalah korelasi Pearson indeks ISPU harian, dihitung hanya dari hari saat kedua stasiun punya data (3.877 sampai 4.688 hari per pasangan). Garis yang lebih tebal dan gelap berarti pola yang lebih mirip.
2. **Jaringan stasiun–polutan kritis (bipartite network).** Satu sisi berisi stasiun, sisi lain berisi polutan kritis. Bobot edge adalah jumlah hari tidak sehat (ISPU > 100), dengan total 3.178 stasiun-hari.

#### Hasil
**Gambar:** `figures/04_jaringan_korelasi.png` — Korelasi ISPU harian antarstasiun, 2010–2025.

Kesepuluh korelasi bernilai positif, antara 0,37 dan 0,61, sehingga kelima stasiun cenderung naik dan turun bersama. Pasangan paling mirip adalah Bundaran HI dan Lubang Buaya (0,61), disusul Jagakarsa dan Kebon Jeruk (0,57). Pasangan paling lemah adalah Kelapa Gading dan Jagakarsa (0,37). Bundaran HI memiliki jumlah korelasi terbesar dengan stasiun lain (2,02), sedangkan Kelapa Gading terkecil (1,71).

**Gambar:** `figures/04b_jaringan_per_periode.png` — Perbandingan jaringan korelasi 2010–2020 dan 2021–2025.

| Periode | Korelasi terendah | Korelasi tertinggi | Rata-rata |
|---------|-----:|-----:|-----:|
| 2010–2020 | 0,35 | 0,58 (Jagakarsa – Kebon Jeruk) | 0,47 |
| 2021–2025 (tanpa 2022) | 0,49 | 0,86 (Bundaran HI – Kelapa Gading) | 0,65 |

Korelasi pada periode kedua lebih kuat. Perubahan ini bersamaan dengan masuknya PM2.5 ke perhitungan ISPU sejak September 2020, sehingga belum bisa disimpulkan bahwa udara antarwilayah menjadi lebih seragam.

**Gambar:** `figures/05_jaringan_bipartite.png` — Polutan kritis pada hari tidak sehat per stasiun, 2010–2025.

| Stasiun | O3 | PM2.5 | PM10 | Lainnya | Total |
|---------|-----:|-----:|-----:|-----:|-----:|
| Kelapa Gading | 754 | 95 | 5 | 0 | 854 |
| Lubang Buaya | 276 | 320 | 157 | 3 | 756 |
| Kebon Jeruk | 566 | 121 | 8 | 1 | 696 |
| Jagakarsa | 600 | 80 | 2 | 3 | 685 |
| Bundaran HI | 136 | 48 | 2 | 1 | 187 |

O3 menjadi polutan kritis pada 73–88% hari tidak sehat di empat stasiun. Lubang Buaya berbeda: PM2.5 paling banyak (42%), diikuti O3 (37%) dan PM10 (21%). Dari 174 stasiun-hari tidak sehat karena PM10, 157 terjadi di Lubang Buaya.

#### Batasan
- Korelasi menunjukkan pola yang mirip, bukan bukti polusi berpindah antarstasiun.
- PM2.5 baru dihitung sejak September 2020, sehingga jumlahnya tidak bisa dibandingkan langsung dengan O3.
- Posisi node pada gambar hanya susunan melingkar, bukan lokasi stasiun.

---

### 3.4 Visualisasi Interaktif (Bokeh)

#### Metode
Rata-rata ISPU bulanan tiap stasiun ditampilkan sebagai grafik garis dengan Bokeh. Bulan dengan data kurang dari 15 hari dikosongkan, sehingga garisnya terputus dan tidak disambung. Interaksi yang tersedia:

- **Hover** menampilkan stasiun, bulan, rata-rata ISPU, jumlah hari berdata, dan polutan kritis yang paling sering.
- **Pilihan stasiun** menampilkan satu stasiun atau semuanya.
- **Slider tahun** mempersempit rentang waktu.
- **Legenda** bisa diklik untuk menyembunyikan garis.

Widget memakai `CustomJS`, sehingga interaksinya berjalan di browser tanpa Bokeh Server dan bisa ditampilkan di dashboard statis (`web/aset/bokeh.html`).

#### Hasil
**Gambar:** `figures/06_bokeh.png` — Tangkapan layar grafik interaktif ISPU bulanan.

| Stasiun | Rata-rata bulanan tertinggi | Bulan | Jumlah bulan > 100 | Sejak 2021 |
|---------|-----:|:-----:|-----:|-----:|
| Bundaran HI | 93,5 | Okt 2023 | 0 | 0 |
| Kelapa Gading | 231,8 | Okt 2012 | 21 | 0 |
| Jagakarsa | 140,4 | Nov 2010 | 7 | 0 |
| Lubang Buaya | 131,5 | Jul 2021 | 18 | 10 |
| Kebon Jeruk | 156,0 | Jul 2018 | 15 | 1 |

Stasiun dengan lonjakan tertinggi berganti dari waktu ke waktu: Kelapa Gading pada 2012, Kebon Jeruk pada 2018 dan 2019, lalu Lubang Buaya sejak 2021. Bundaran HI tidak pernah melewati 100 dalam rata-rata bulanan.

Sejak 2021, rata-rata Mei–Oktober lebih tinggi daripada Desember–Februari di semua stasiun. Di Lubang Buaya, misalnya, rata-ratanya 100,2 dibanding 63,0.

#### Batasan
- Lonjakan Kelapa Gading 2012 bisa saja berasal dari masalah alat, dan hal itu tidak bisa dipastikan dari data ini.
- Penyebab pola musiman belum bisa dibuktikan karena dataset tidak memuat data cuaca.
- Data 2022 kosong dan 2025 hanya mencakup Januari–Februari.
