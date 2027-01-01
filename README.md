# Final Project — Visualisasi Data (CAK4XBB3) · Kelompok Cihuy

**Judul:** Dashboard Kualitas Udara DKI Jakarta 2010–2025: Tren Polusi per Stasiun Pemantau
**Topik:** Lingkungan dan Cuaca
**Link dashboard:** https://visdat-ispu-jakarta.vercel.app

**Sumber data:** Satu Data Jakarta (Dinas Lingkungan Hidup DKI Jakarta), via [Kaggle senadu34](https://www.kaggle.com/datasets/senadu34/air-quality-index-in-jakarta-2010-2021)
**Periode:** 1 Jan 2010 – 28 Feb 2025, harian
**Stasiun:** Bundaran HI (Pusat) · Kelapa Gading (Utara) · Jagakarsa (Selatan) · Lubang Buaya (Timur) · Kebon Jeruk (Barat)

## Anggota

| Nama | NIM |
|------|-----|
| Adhyatma Chrysostomos Davu | 103012340479 |
| Raffa Anung El Haqqi | 103012300163 |
| Tristan Satria Perdana Hermawan | 103012300253 |
| Naufal Rafif Hidayat | 103012300403 |
| Ahmad Naufal Ramadhan | 103012300239 |

## Status

- [x] **Davu** — data bersih, kerangka notebook (lulus Run All), kerangka web, draf Bab 1–2, slide 1–2, naskah presentasi
- [x] **Raffa** — WordCloud, bar chart, peta ISPU, slide 3–4, naskah presentasi
- [x] **Tristan** — jaringan korelasi, jaringan stasiun–polutan, grafik Bokeh, draf Bab 3.3–3.4, slide 5–6, naskah presentasi
- [x] **Naufal Rafif** — animasi Plotly, dashboard Chart.js, deploy ke Vercel, draf Bab 3.5–3.6, slide 7–8, naskah presentasi
- [x] **Naufal Ramadhan** — kesimpulan & cek akhir, gabung laporan, gabung slide & siapkan presentasi

---

## Jobdesk

Setiap orang punya **3 pekerjaan utama**, ditambah tugas kecil yang sama untuk semua.

| Anggota | Materi | Pekerjaan 1 | Pekerjaan 2 | Pekerjaan 3 |
|---------|--------|-------------|-------------|-------------|
| **Davu** | Data | Data & cleaning | Kerangka notebook | Kerangka web |
| **Raffa** | M9 Teks, M10 Geospasial | WordCloud | Bar chart frekuensi kata | Peta ISPU |
| **Tristan** | M11 Jaringan, M12 Interaktif | Jaringan antarstasiun | Jaringan stasiun–polutan | Grafik Bokeh |
| **Naufal Rafif** | M13 Animasi, M14 Web | Animasi Plotly | Dashboard Chart.js | Deploy ke Vercel |
| **Naufal Ramadhan** | Penyelesaian | Kesimpulan & cek akhir notebook | Gabung laporan | Gabung slide & siapkan presentasi |

### Davu
- [x] Unduh dan bersihkan data, siapkan variabel untuk semua anggota
- [x] Kerangka notebook
- [x] Kerangka web

### Raffa
- [x] WordCloud frekuensi stasiun, polutan, dan bulan pada hari tidak sehat → `web/aset/02_wordcloud.png`
- [x] Bar chart angka asli sebagai pendamping WordCloud
- [x] Peta choropleth ISPU per kota + titik stasiun → `web/aset/03_peta_ispu.png`

### Tristan
- [x] Weighted network korelasi antarstasiun → `web/aset/04_jaringan_korelasi.png`
- [x] Bipartite network stasiun–polutan kritis → `web/aset/05_jaringan_bipartite.png`
- [x] Grafik Bokeh dengan hover + widget (`CustomJS`) → `web/aset/bokeh.html`

### Naufal Rafif
- [x] Animasi Plotly Express → `web/aset/animasi_plotly.html` (versi Matplotlib opsional)
- [x] Grafik Chart.js (line, bar, pie) + filter di `web/app.js` dan `web/index.html`
- [x] Deploy ke Vercel, tulis link-nya di README dan notebook

### Naufal Ramadhan
- [x] Kesimpulan (minimal 5 insight, kendala, rencana pengembangan), daftar pustaka, dan Restart & Run All terakhir
- [x] Gabungkan tulisan semua anggota jadi satu laporan PDF → `laporan/Laporan_Final_Project_Visdat_Kelompok_Cihuy.pdf`
- [x] Gabungkan slide semua anggota jadi satu file → `slide/Presentasi_Kelompok_Cihuy.pptx`, siapkan panduan demo dashboard & latihan bareng → `slide/Panduan_Presentasi_dan_Demo.md`

### Semua anggota (porsinya sama)
- [ ] Tulis bagian laporan sendiri sampai siap tempel. Davu: Bab 1–2 *(draf sudah ada)*. Raffa, Tristan, Naufal Rafif: bagian masing-masing di Bab 3, dari interpretasi di notebook. Naufal Ramadhan: Bab 4.
- [ ] Buat **maksimal 2 slide** untuk bagian sendiri, lalu kirim ke Naufal Ramadhan. Davu: `slide/Slide_1-2_Davu.pptx` *(sudah ada, gaya slide-nya bisa diikuti)*.
- [ ] Siapkan naskah dan latihan presentasi langsung untuk bagian sendiri (± 2 menit). Contoh naskah: `slide/Naskah_Davu.md`.
- [ ] Isi log AI di `Log/` dan baris sendiri di tabel Deklarasi AI notebook.
- [ ] Pahami kode bagian sendiri, karena bisa ditanya dosen.

> Soal resmi final project belum ada di repo ini. Daftar yang dikumpulkan mengikuti midterm dulu (notebook, laporan PDF, slide, deklarasi AI), tetapi presentasinya langsung, bukan video. Cocokkan lagi dengan soal, terutama batas halaman, jumlah slide, dan durasi presentasi.

## Urutan kerja

1. **Davu** — push data bersih dan kerangka. *(selesai)*
2. **Raffa, Tristan, Naufal Rafif** — kerjakan bagian masing-masing secara **paralel**. Naufal Rafif deploy setelah hasil Raffa dan Tristan masuk.
3. **Naufal Ramadhan** — kesimpulan, cek akhir, gabungkan laporan dan slide. Kerangka laporan dan Bab 1–2 bisa dimulai dari sekarang.
4. **Semua** — latihan bareng memakai slide gabungan dan dashboard, lalu presentasi langsung.

---

## Cara mulai

1. Install library: `pip install -r requirements.txt`
2. Buka [notebook_kualitas_udara.ipynb](notebook_kualitas_udara.ipynb), jalankan **Run All**.
3. Kerjakan **hanya sel bagianmu** (ada tanda `# TODO <nama>`). Variabel siap pakai:

| Variabel | Isi |
|----------|-----|
| `ispu` | Data bersih, satu baris per stasiun per hari |
| `valid` | `ispu` tanpa hari kosong |
| `buruk` | Hari dengan indeks > 100 |
| `indeks` | Indeks harian, kolom = stasiun |
| `bulanan`, `tahunan` | Rata-rata bulanan / tahunan, kolom = stasiun |
| `peta`, `titik` | GeoDataFrame batas 5 kota dan titik 5 stasiun |
| `WARNA["Jagakarsa"]`, `WARNA_KATEGORI["Sedang"]` | Warna tetap per stasiun / kategori |
| `simpan("nama", web=True)` | Simpan grafik ke `figures/` dan ke dashboard |

4. `git pull` sebelum mulai dan sebelum push. Semua orang mengedit notebook yang sama, jadi push satu per satu dan beri tahu di grup supaya tidak bentrok.

Data sudah ada di `data/`, **tidak perlu unduh ulang**. Kalau perlu: `python data/download_data.py`.

### Hal penting soal data

- **2022 kosong** di semua stasiun, dan **2025 hanya Januari–Februari**. Tampilkan sebagai jeda, jangan disambung.
- **PM2.5 baru masuk perhitungan ISPU sejak September 2020.** Jangan simpulkan udara memburuk hanya dari perbandingan sebelum dan sesudah 2020.
- **Titik stasiun hanya perkiraan**, karena dataset tidak punya koordinat.
- Kolom polutan berisi **nilai indeks**, bukan µg/m³.

## Dashboard web

Coba di komputer sendiri: `python -m http.server 8000 -d web`, lalu buka http://localhost:8000. Jangan klik dua kali `index.html`, karena browser akan memblokir pembacaan datanya.

Gambar, GIF, dan HTML di `web/aset/` **muncul otomatis** kalau nama filenya sama dengan yang ada di checklist jobdesk.

### Deploy ke Vercel (Naufal Rafif)

Lakukan setelah hasil Raffa dan Tristan masuk. Pakai akun Vercel sendiri lewat terminal:

```
npm install -g vercel
vercel login
cd web
vercel --prod
```

Jalankan dari folder `web`, bukan dari folder utama, dan terima pilihan bawaannya. Setelah selesai, tulis link-nya di bagian atas README ini dan di Bagian 3.6 notebook. Kalau isi `web/` berubah lagi, ulangi `vercel --prod`.

---

## Folder Log (log AI)

Setiap anggota **wajib** mencatat semua penggunaan AI di `Log/`:

1. Buat file sendiri, mis. `log_ai_Raffa.md`. Contohnya [Log/log_ai_Davu.md](Log/log_ai_Davu.md).
2. Satu sesi chat = satu entri: tanggal, tools AI, bagian yang dibantu, prompt asli, ringkasan jawaban, dan apa yang dipakai atau diubah.
3. Simpan screenshot yang memperlihatkan nama platform AI, prompt, dan jawabannya: `Screenshot_AI_[NIM]_01.png`, `_02.png`, dst.
4. Perbarui tabel **Ringkasan** di atas file log. Tabel ini yang dipindah ke Deklarasi AI.
5. Kalau tidak memakai AI, tetap tulis "Tidak menggunakan AI".

## Struktur folder

```
├── README.md
├── requirements.txt
├── notebook_kualitas_udara.ipynb  ← notebook utama
├── data/       ← script unduh, data mentah (raw/), data bersih, batas kota, titik stasiun
├── web/        ← dashboard yang dideploy ke Vercel
├── figures/    ← grafik untuk laporan & slide
├── laporan/    ← laporan + deklarasi AI
├── slide/      ← slide presentasi
└── Log/        ← log AI per anggota
```

## Aturan penting

- Jangan pakai data dummy atau karangan.
- Jangan menyalin kelompok lain.
- Notebook harus lulus **Restart & Run All** sebelum dikumpulkan.
