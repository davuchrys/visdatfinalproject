# Final Project — Visualisasi Data (CAK4XBB3) · Kelompok Cihuy

**Judul:** Dashboard Kualitas Udara DKI Jakarta 2010–2025: Tren Polusi per Stasiun Pemantau
**Topik:** Lingkungan dan Cuaca
**Link dashboard:** *(belum dideploy, diisi Naufal Rafif)*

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

- [x] **Davu** — data bersih, kerangka notebook (lulus Run All), kerangka web, draf Bab 1–2
- [ ] **Raffa** — WordCloud & peta (3.1–3.2)
- [ ] **Tristan** — Jaringan & Bokeh (3.3–3.4)
- [ ] **Naufal Rafif** — Animasi, dashboard Chart.js, Run All, deploy ke Vercel (3.5–3.6)
- [ ] **Naufal Ramadhan** — kesimpulan, deklarasi AI, daftar pustaka, laporan, slide, video

---

## Jobdesk

| Anggota | Materi | Di notebook / web | Di laporan & slide |
|---------|--------|-------------------|--------------------|
| **Davu** | Data & kerangka | Data, cleaning, kerangka notebook & web | Bab 1 Pendahuluan, Bab 2 Dataset |
| **Raffa** | M9 Teks, M10 Geospasial | 3.1 WordCloud, 3.2 Peta | Bab 3: teks & peta |
| **Tristan** | M11 Jaringan, M12 Interaktif | 3.3 Jaringan, 3.4 Bokeh | Bab 3: jaringan & Bokeh |
| **Naufal Rafif** | M13 Animasi, M14 Web | 3.5 Animasi, 3.6 isi dashboard `web/`, cek Run All, deploy ke Vercel | Bab 3: animasi & dashboard |
| **Naufal Ramadhan** | Laporan, slide, video | Bagian 4–6: Kesimpulan, Deklarasi AI, Daftar Pustaka | Bab 4 Kesimpulan, laporan final, slide, video |

### Davu
- [x] Unduh dan bersihkan data, siapkan variabel untuk semua anggota
- [x] Kerangka notebook dan kerangka web
- [x] Draf Bab 1–2 di [laporan/Bab1_2_Davu.md](laporan/Bab1_2_Davu.md)

### Raffa
- [ ] WordCloud frekuensi stasiun, polutan, dan bulan pada hari tidak sehat → `web/aset/02_wordcloud.png`
- [ ] Bar chart angka asli sebagai pendamping WordCloud
- [ ] Peta choropleth ISPU per kota + titik stasiun → `web/aset/03_peta_ispu.png`
- [ ] Interpretasi keduanya

### Tristan
- [ ] Weighted network korelasi antarstasiun → `web/aset/04_jaringan_korelasi.png`
- [ ] Bipartite network stasiun–polutan kritis → `web/aset/05_jaringan_bipartite.png`
- [ ] Grafik Bokeh dengan hover + widget (`CustomJS`) → `web/aset/bokeh.html`
- [ ] Interpretasi ketiganya

### Naufal Rafif
- [ ] Animasi Matplotlib `FuncAnimation` → `web/aset/animasi_tren.gif`
- [ ] Animasi Plotly Express → `web/aset/animasi_plotly.html`
- [ ] Tiga grafik Chart.js (line, bar, pie) + filter di `web/app.js` dan `web/index.html`
- [ ] Interpretasi animasi dan dashboard
- [ ] Pull hasil Raffa & Tristan, Restart & Run All, perbaiki error
- [ ] Deploy ke Vercel, tulis link-nya di README dan notebook

### Naufal Ramadhan
- [ ] Kesimpulan: minimal 5 insight, kendala, rencana pengembangan
- [ ] Rekap Deklarasi AI semua anggota (notebook + PDF) dan daftar pustaka
- [ ] Laporan PDF dan slide
- [ ] Edit dan gabungkan video

### Semua anggota
- Tulis interpretasi bagian sendiri, lalu kirim ke Naufal Ramadhan.
- Isi log AI masing-masing di `Log/`.
- Presentasikan bagian sendiri di video.
- Pahami kode bagian sendiri, karena bisa ditanya dosen.

> Soal resmi final project belum ada di repo ini. Daftar yang dikumpulkan mengikuti midterm dulu (notebook, laporan PDF, slide, video, deklarasi AI). Cocokkan lagi dengan soal, terutama batas halaman, jumlah slide, dan durasi video.

## Urutan kerja

1. **Davu** — push data bersih dan kerangka. *(selesai)*
2. **Raffa, Tristan** — kerjakan bagian masing-masing secara **paralel**.
3. **Naufal Rafif** — animasi dan dashboard (boleh dicicil sejak langkah 1). Setelah Raffa & Tristan push: Restart & Run All, lalu deploy ke Vercel.
4. **Naufal Ramadhan** — susun kesimpulan, laporan, dan slide. Bab 1–2 bisa dimulai dari sekarang.

Setiap orang cukup mengerjakan bagiannya **satu kali**. Setelah itu **semua** merekam video, lalu Naufal Ramadhan edit dan gabungkan.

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

Lakukan setelah hasil Raffa dan Tristan masuk dan notebook lulus Run All. Pakai akun Vercel sendiri lewat terminal:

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
