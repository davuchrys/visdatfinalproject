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
Dashboard adalah halaman web statis dari HTML, CSS, dan JavaScript. Notebook menyimpan hasil hitungan ke empat file JSON di `web/data/`, lalu halaman web membacanya dan menggambar empat grafik dengan Chart.js.

| Grafik Chart.js | Isi | Tujuan |
|--------|-----|--------|
| Garis | Rata-rata ISPU bulanan per stasiun | Melihat tren dan waktu lonjakan |
| Donat | Porsi hari per kategori ISPU | Melihat seberapa sering udara tidak sehat |
| Batang | Rata-rata ISPU per tahun | Membandingkan antartahun |
| Sebar | ISPU harian dua stasiun pada hari yang sama | Melihat apakah dua stasiun naik-turun bersama |

Grafik ini dilengkapi peringkat stasiun, peta, kalender bulan × tahun, dan matriks korelasi yang dibuat dengan HTML dan SVG. WordCloud, jaringan, grafik Bokeh, dan animasi Plotly dari notebook ditampilkan di bagian galeri.

#### Fitur interaktif
- **Filter stasiun dan tahun** mengubah angka ringkasan, grafik garis, donat, batang, peringkat, peta, dan kalender sekaligus. Bagian korelasi punya pilihan rentang tahun sendiri, karena cara menghitung ISPU berubah pada September 2020.
- **Tooltip** di keempat grafik menampilkan angka aslinya. Pada grafik garis, jumlah hari berdata ikut ditampilkan.
- **Putar riwayat** menjalankan penanda dari bulan ke bulan di grafik garis, dengan tombol jeda, ulangi, berhenti, pilihan kecepatan, dan garis waktu yang bisa digeser.

#### Animasi
- Garis tergambar dari kiri ke kanan, batang dan donat tumbuh saat pertama terlihat, dan angka ringkasan menghitung naik.
- Saat halaman didiamkan, cahaya mengalir di sepanjang garis dan kilau melintas di batang. Gerakan ini hanya hiasan di atas grafik. Panjang batang, letak titik, dan angkanya tidak berubah.
- Pembaca bisa mematikan efeknya. Efek juga mati otomatis kalau perangkat memakai mode kurangi gerakan.

#### Hasil
**Gambar:** `figures/08_dashboard.png` — Grafik garis rata-rata ISPU bulanan dengan filter stasiun dan tahun.

**Gambar:** `figures/08b_putar_riwayat.png` — Fitur Putar riwayat, dijeda pada Juli 2018 saat Kebon Jeruk mencapai 156,0.

**Gambar:** `figures/08c_kategori.png` — Donat kategori ISPU dengan filter Lubang Buaya 2021.

**Gambar:** `figures/08d_hubungan.png` — Matriks korelasi dan grafik sebar Bundaran HI dan Lubang Buaya.

**Gambar:** `figures/08e_tahunan.png` — Grafik batang rata-rata ISPU per tahun.

- **Garis:** Rata-rata bulanan tertinggi adalah 231,8 di Kelapa Gading pada Oktober 2012. Puncak berikutnya berpindah ke Kebon Jeruk (156,0 pada Juli 2018) dan Lubang Buaya (131,5 pada Juli 2021).
- **Donat:** Sebagian besar hari berkategori Sedang (68,4%), dan 13,7% hari berada di atas 100. Filter memperlihatkan pola yang tersembunyi: di Lubang Buaya pada 2021, 35,2% hari berkategori Tidak Sehat, sedangkan di semua tahun hari di atas 100 di stasiun itu 16,0%.
- **Batang:** Dari tahun yang datanya lengkap di kelima stasiun, rata-rata tertinggi ada pada 2019 (80,8) dan terendah pada 2015 (64,9).
- **Sebar:** Dari semua pasangan stasiun, Bundaran HI dan Lubang Buaya paling mirip pola hariannya (korelasi 0,61 dari 4.584 hari). Kemiripan ini bukan bukti bahwa polusi berpindah antarstasiun.
- **Peringkat stasiun:** Bundaran HI memiliki rata-rata terendah (63,3). Empat stasiun lain berdekatan, antara 73,4 dan 76,6. Angka ini memakai 11 tahun yang datanya lengkap (2013–2024 tanpa 2022), sama dengan peta di Bagian 3.2.

#### Deployment
Folder `web/` di-deploy ke Vercel sebagai situs statis dan bisa dibuka tanpa login.

**Link dashboard:** https://visdat-ispu-jakarta.vercel.app

**Gambar:** `figures/08f_deploy.png` — Dashboard yang dibuka dari alamat publiknya.

#### Batasan
- Data berhenti di Februari 2025 dan tidak diperbarui otomatis. Dashboard ini bukan pemantauan langsung.
- Tahun 2022 tidak bisa dipilih karena tidak ada data per stasiun. Rata-rata 2025 tidak dihitung karena datanya kurang dari 180 hari.
- PM2.5 baru dihitung sejak September 2020, sehingga angka sebelum dan sesudahnya tidak setara.
- Rata-rata Oktober dan November 2020 bisa meleset, karena banyak barisnya dibuang saat pembersihan data (tersisa 92 dari 155 dan 60 dari 150 catatan).
- Titik stasiun di peta adalah perkiraan wilayah, bukan posisi alat.
- Chart.js, Plotly, Bokeh, dan huruf dimuat dari internet, sehingga dashboard memerlukan koneksi.
