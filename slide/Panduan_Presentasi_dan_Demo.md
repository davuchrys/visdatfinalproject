# Panduan Presentasi, Demo Dashboard & Latihan Bareng — Kelompok Cihuy

Disusun oleh **Ahmad Naufal Ramadhan (103012300239)** sebagai panduan koordinasi presentasi langsung.

---

## 1. Rundown Presentasi (± 10 menit total)

File slide gabungan: `slide/Presentasi_Kelompok_Cihuy.pptx` (10 slide, catatan pembicara sudah terisi di setiap slide).

| Urutan | Slide | Pembicara | Topik | Durasi | Transisi ke Pembicara Berikutnya |
|:------:|:-----:|-----------|-------|:------:|----------------------------------|
| 1 | 1–2 | **Davu** | Pembukaan, Dataset, Cleaning & Profiling | ± 2 menit | *"Selanjutnya, Raffa akan menjelaskan visualisasi teks dan peta."* |
| 2 | 3–4 | **Raffa** | WordCloud, Bar Chart & Peta ISPU | ± 2 menit | *"Selanjutnya, Tristan akan menjelaskan visualisasi jaringan dan grafik interaktif."* |
| 3 | 5–6 | **Tristan** | Jaringan Korelasi, Bipartite & Grafik Bokeh | ± 2 menit | *"Selanjutnya, Naufal Rafif akan menjelaskan animasi dan dashboard web."* |
| 4 | 7–8 | **Naufal Rafif** | Animasi Plotly & Demo Dashboard Web | ± 2 menit | *"Selanjutnya, Naufal Ramadhan akan menyampaikan kesimpulan."* |
| 5 | 9–10 | **Naufal Ramadhan** | Kesimpulan, Kendala, Rencana Pengembangan & Penutup | ± 2 menit | Buka sesi tanya jawab |

---

## 2. Skenario Demo Dashboard (Live saat Presentasi)

Link publik: **https://visdat-ispu-jakarta.vercel.app**

### Persiapan sebelum giliran presentasi (H-5 menit)
1. Buka 2 tab browser di laptop presentator sebelum naik:
   - **Tab 1:** `https://visdat-ispu-jakarta.vercel.app` (pastikan semua grafik dan galeri sudah termuat penuh).
   - **Tab 2 (cadangan luring):** jalankan server lokal dari folder proyek:
     ```bash
     python -m http.server 8000 -d web
     ```
     lalu buka `http://localhost:8000` (jika koneksi ruangan lambat/putus, langsung pindah ke Tab 2; seluruh data JSON dan grafik lokal tetap jalan, hanya CDN perlu sudah ter-cache di browser).
2. Pastikan resolusi layar cukup lega (100% zoom, tutup bookmark bar) agar grafik tren dan tombol **Putar riwayat** terlihat utuh tanpa scroll berlebihan.
3. Buka `slide/Presentasi_Kelompok_Cihuy.pptx` dalam mode Presenter View supaya catatan pembicara terlihat di layar laptop.

### Langkah Demo Saat Slide 6 (Tristan — opsional jika waktu cukup)
- Gulir ke bagian **Galeri → Grafik Interaktif Bokeh**, pilih **Lubang Buaya** pada dropdown stasiun, geser slider tahun ke **2021–2025**, dan arahkan kursor ke titik puncak **Juli 2021 (131,5)**.

### Langkah Demo Saat Slide 8 (Naufal Rafif — demo inti, ± 40 detik)
1. Gulir ke grafik **Tren Bulanan**, ubah kecepatan ke **2x**, lalu klik **Putar riwayat** untuk menunjukkan perpindahan puncak (Kelapa Gading 2012 → Kebon Jeruk 2018 → jeda 2022 tanpa data).
2. Klik **Berhenti**.
3. Ubah filter menjadi **Lubang Buaya** dan tahun **2021**, lalu gulir ke bagian **Kategori** untuk memperlihatkan **35,2%** hari Tidak Sehat (dibanding 16,0% pada semua tahun).
4. Klik **Atur ulang** setelah selesai agar tampilan kembali bersih jika dosen meminta eksplorasi saat tanya jawab.

---

## 3. Daftar Cek Latihan Bareng

Lakukan minimal **1 kali gladi bersih penuh** dengan stopwatch:
- [ ] Semua anggota sudah membaca naskah masing-masing (`slide/Naskah_*.md`) dan durasi tiap orang tidak melebihi **2 menit** (total ≤ 10 menit).
- [ ] Uji pergantian layar dari PowerPoint (`Alt+Tab`) ke browser demo dan kembali ke Slide 9 tanpa jeda panjang.
- [ ] Pastikan setiap anggota paham angka dan kode bagiannya sendiri (bukan sekadar membaca slide).
- [ ] Cek proyektor/layar: pastikan kontras teks slide dan warna grafik terlihat jelas dari belakang ruangan.

---

## 4. Antisipasi Pertanyaan Dosen & Poin Jawaban

1. **Kenapa Jakarta Pusat (Bundaran HI) paling rendah padahal di pusat kota?**
   - Data ISPU kami bersifat deskriptif sehingga tidak membuktikan penyebabnya. Namun di data 2010–2025, Bundaran HI memang konsisten paling rendah (rata-rata 63,3 pada tahun lengkap; hanya 3,1% hari tidak sehat) meski fluktuasinya tetap searah dengan stasiun lain (korelasi tertinggi 0,61 dengan Lubang Buaya). Perbedaan kondisi mikro di sekitar alat dan karakteristik polutan dominan (O3/PM2.5) dapat memengaruhi pembacaan.
2. **Apakah udara Jakarta makin memburuk sejak 2021 karena PM2.5 jadi dominan?**
   - Tidak bisa disimpulkan begitu. PM2.5 baru resmi masuk perhitungan ISPU sejak **September 2020** (Permen LHK No. P.14/2020) dan angkanya tersedia penuh sejak 2021. Jadi angka indeks sebelum dan sesudah September 2020 tidak setara.
3. **Kenapa tahun 2022 garisnya terputus dan tidak diinterpolasi?**
   - Karena data tahun 2022 memang kosong di seluruh stasiun pada dataset. Mengisi satu tahun penuh dengan interpolasi akan menciptakan data palsu dan menyesatkan tren.
4. **Mengapa urutan kota di peta (Kebon Jeruk tertinggi 76,6) beda dengan tabel profiling awal (Kelapa Gading 81,1)?**
   - Peta membandingkan 5 kota hanya pada **11 tahun yang lengkap (2013–2024 tanpa 2022)** agar adil, karena Kebon Jeruk baru aktif akhir 2012 dan Kelapa Gading punya lonjakan ekstrem O3 pada 2012 (rata-rata 147,1).
5. **Mengapa memakai proyeksi UTM 48S (`EPSG:32748`) di peta?**
   - Koordinat geografis (`EPSG:4326`) memakai satuan derajat sehingga bentuk/luas terdistorsi. UTM zona 48S adalah proyeksi metrik lokal untuk wilayah Jawa bagian barat (termasuk Jakarta) sehingga distorsi bentuk dan jaraknya minimal.
6. **Mengapa lonjakan Kelapa Gading 2012 (ISPU 314) tidak dibuang sebagai outlier?**
   - Pada analisis kualitas udara, hari polusi ekstrem justru penting dicatat; tetapi karena tidak ada metadata kalibrasi alat, kami tetap menampilkannya sembari memberi catatan eksplisit bahwa angka 2012 tersebut berpotensi dipengaruhi gangguan alat.
