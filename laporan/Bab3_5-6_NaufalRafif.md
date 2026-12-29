# Draf Laporan — Bab 3.5 & 3.6
*Ditulis oleh Naufal Rafif (103012300403). Untuk disalin Naufal Ramadhan ke laporan final.*

---

### 3.5 Visualisasi Animasi

#### Metode
Animasi dibuat dengan Plotly Express (`animation_frame="tahun"`). Setiap frame adalah satu tahun, dari 2010 sampai 2024, dan setiap batang adalah rata-rata ISPU tahunan satu stasiun. Sumbu Y dikunci pada 0–165 supaya tinggi batang antartahun bisa dibandingkan. Pembaca bisa memakai tombol Putar dan Jeda, atau menggeser slider tahun.

Rata-rata hanya dihitung kalau stasiun punya minimal 180 hari data pada tahun itu. Stasiun yang tidak memenuhi syarat diberi tulisan "data kurang". Tahun 2022 tetap ditampilkan sebagai frame kosong, dan 2025 tidak ditampilkan karena hanya berisi dua bulan.

#### Hasil
**Gambar:** `figures/07_animasi_cuplikan.png` — Cuplikan empat frame animasi: 2012, 2018, 2021, dan 2024.

| Tahun | Stasiun tertinggi | Rata-rata | Stasiun terendah | Rata-rata | Selisih |
|-------|-------------------|-----:|------------------|-----:|-----:|
| 2012* | Kelapa Gading | 147,1 | Bundaran HI | 78,9 | 68,1 |
| 2018 | Kebon Jeruk | 109,4 | Bundaran HI | 51,6 | 57,8 |
| 2021 | Lubang Buaya | 89,5 | Bundaran HI | 69,2 | 20,3 |
| 2023 | Lubang Buaya | 94,7 | Kebon Jeruk | 56,9 | 37,9 |
| 2024 | Kebon Jeruk | 78,1 | Bundaran HI | 72,8 | 5,3 |

*\*Tanpa Kebon Jeruk, karena datanya kurang dari 180 hari. Selisih dihitung dari angka sebelum dibulatkan.*

Stasiun dengan rata-rata tertinggi berganti dari waktu ke waktu: Kelapa Gading pada 2012–2013, Kebon Jeruk pada 2018–2020, lalu Lubang Buaya pada 2021 dan 2023. Rata-rata tahunan melewati 100 hanya dua kali, yaitu Kelapa Gading 2012 dan Kebon Jeruk 2018. Bundaran HI menjadi yang terendah pada 9 dari 13 tahun sejak 2011 (tanpa 2022). Pada 2024 selisih antarstasiun hanya 5,3 poin, paling kecil sejak 2011.

#### Batasan
- PM2.5 baru masuk perhitungan ISPU sejak September 2020, sehingga angka sebelum dan sesudahnya tidak setara.
- Nilai Kelapa Gading 2012 bisa saja berasal dari masalah alat, dan hal itu tidak bisa dipastikan dari data ini.
- Rata-rata tahunan tidak menunjukkan pola musiman. Pola itu dibahas di Bagian 3.4.

---

### 3.6 Web Dashboard (Chart.js dan Vercel)

#### Metode
Dashboard adalah halaman web statis dari HTML, CSS, dan JavaScript. Notebook menyimpan ringkasan data ke `web/data/ringkasan.json`, lalu halaman web membacanya dan menggambar tiga grafik dengan Chart.js.

| Grafik | Isi | Tujuan |
|--------|-----|--------|
| Garis | Rata-rata ISPU bulanan per stasiun | Melihat tren dan waktu lonjakan |
| Batang | Rata-rata ISPU per stasiun | Membandingkan stasiun |
| Donat | Porsi hari per kategori ISPU | Melihat seberapa sering udara tidak sehat |

Filter stasiun dan tahun berlaku untuk ketiga grafik dan tabel angka sekaligus. Kalau satu stasiun dipilih, batang stasiun lain dipudarkan supaya tetap bisa dibandingkan. Untuk pilihan "Semua tahun", grafik batang hanya memakai 11 tahun yang datanya lengkap di kelima stasiun (2013–2024 tanpa 2022), sama dengan peta di Bagian 3.2.

WordCloud, peta, jaringan, grafik Bokeh, dan animasi Plotly ditampilkan di halaman yang sama. Dashboard di-deploy ke Vercel.

**Link dashboard:** *(TODO Naufal Rafif: isi URL Vercel setelah deploy)*

#### Hasil
**Gambar:** `figures/08_dashboard.png` — Tampilan dashboard dengan filter dan tiga grafik Chart.js.

- Bundaran HI memiliki rata-rata terendah (63,3). Empat stasiun lain berdekatan, antara 73,4 dan 76,6.
- Sebagian besar hari berkategori Sedang (68,4%), dan 13,7% hari berada di atas 100.
- Filter memperlihatkan pola yang tidak tampak di rata-rata. Di Lubang Buaya pada 2021, 35,2% hari berkategori Tidak Sehat, sedangkan di semua tahun hari di atas 100 di stasiun itu 16,0%.

#### Batasan
- Data berhenti di Februari 2025 dan tidak diperbarui otomatis.
- Chart.js, Plotly, dan Bokeh dimuat dari CDN, sehingga dashboard memerlukan koneksi internet.
- Tahun 2022 tidak bisa dipilih karena datanya kosong. Rata-rata 2025 tidak dihitung karena datanya kurang dari 180 hari.
