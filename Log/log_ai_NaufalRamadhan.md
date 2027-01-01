# Log Penggunaan AI — Naufal Ramadhan

**Nama:** Ahmad Naufal Ramadhan  
**NIM:** 103012300239

> Satu sesi = satu entri. Prompt ditulis apa adanya, jawaban AI boleh diringkas.
> Screenshot percakapan disimpan di folder `Log/` dengan nama `Screenshot_AI_103012300239_01.png`, dst.

## Ringkasan (untuk tabel deklarasi)

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan |
|----|---------------|---------------------|--------------------------------|------------------------|
| 1  | Antigravity (Gemini) | Kesimpulan, integrasi laporan & slide, cek akhir | Menyusun Bagian 4–6 notebook, menjalankan Restart & Run All, menulis Bab 4, menggabungkan laporan PDF dan slide gabungan (termasuk slide 9–10), naskah presentasi, serta panduan demo | Tinggi |
| 2  | Antigravity (Gemini) | Laporan DOCX & Log AI | Menyisipkan seluruh 16 gambar grafik ke dalam file laporan Word (`.docx`) dan memperbarui file log AI | Tinggi |

---

## Entri 1

- **Tanggal:** 2026-12-31
- **Tools AI:** Antigravity (Gemini)
- **Bagian yang dibantu:** Kesimpulan & cek akhir notebook, laporan Bab 4 & penggabungan PDF, slide 9–10 & penggabungan presentasi, naskah presentasi, panduan demo, serta pembaruan README
- **Screenshot:** *(TODO Naufal Ramadhan: simpan screenshot sesi chat ini sebagai `Screenshot_AI_103012300239_01.png` di folder `Log/`)*

**Prompt:**
```
baca bagian readme, kerjakan bagian naufal ramadhan kerjakan sampai selesai
```
(lampiran: screenshot tabel pembagian jobdesk anggota)

**Ringkasan jawaban AI:**
- AI membaca `README.md`, seluruh draf laporan (`Bab1_2_Davu.md`, `Bab3_3-4_Tristan.md`, `Bab3_5-6_NaufalRafif.md`), seluruh naskah dan slide anggota lain (`Slide_1-2` hingga `Slide_7-8`), log AI anggota lain, serta seluruh sel `notebook_kualitas_udara.ipynb`.
- AI mengisi Bagian 4 (Kesimpulan: 6 insight utama, kendala, dan rencana pengembangan), Bagian 5 (baris Naufal Ramadhan pada tabel Deklarasi Penggunaan AI), dan Bagian 6 (Daftar Pustaka lengkap) di `notebook_kualitas_udara.ipynb`, lalu menjalankan **Restart & Run All** penuh untuk memastikan seluruh 18 sel kode lulus tanpa error.
- AI menulis `laporan/Bab4_NaufalRamadhan.md` dan menggabungkan tulisan seluruh anggota (termasuk Bagian 3.1–3.2 Raffa dari interpretasi notebook) menjadi `laporan/Laporan_Final_Kelompok_Cihuy.md` dan `laporan/Laporan_Final_Kelompok_Cihuy.pdf` lengkap dengan seluruh 16 gambar dari `figures/`.
- AI membuat `slide/Slide_9-10_NaufalRamadhan.pptx` mengikuti tema `"Cihuy Udara"`, menulis `slide/Naskah_NaufalRamadhan.md`, menggabungkan seluruh slide (1–10) beserta catatan pembicara ke `slide/Presentasi_Kelompok_Cihuy.pptx`, dan menyusun `slide/Panduan_Presentasi_dan_Demo.md`.
- AI membuat log awal ini dan memperbarui status checklist Naufal Ramadhan di `README.md`.

**Yang aku pakai / ubah dari jawaban AI:**
*(TODO Naufal Ramadhan: periksa seluruh hasil, sesuaikan dengan pemahaman sendiri, lalu catat perubahan yang dilakukan di sini)*

---

## Entri 2

- **Tanggal:** 2027-01-01
- **Tools AI:** Antigravity (Gemini)
- **Bagian yang dibantu:** Penyisipan gambar ke laporan DOCX dan pembaruan file log AI
- **Screenshot:** *(TODO Naufal Ramadhan: simpan screenshot sesi chat ini sebagai `Screenshot_AI_103012300239_02.png` di folder `Log/`)*

**Prompt:**
```
@[c:\Users\PF476\Downloads\Laporan_Final_Project_Visdat_Kelompok_Cihuy.docx] tambahkan gambar gambarnya
```
```
@[c:\Users\PF476\Downloads\log_ai_Tristan.md] @[c:\Users\PF476\Downloads\log_ai_Raffa.md] buatkan file log ai seperti contoh yang saya kirimkan ini
```

**Ringkasan jawaban AI:**
- AI memeriksa struktur `Laporan_Final_Project_Visdat_Kelompok_Cihuy.docx` dan menemukan 16 kotak placeholder gambar (`[ Sisipkan Gambar: ... ]`).
- AI menyisipkan seluruh 16 file PNG dari folder `figures/` (`00_ketersediaan_data.png` sampai `08f_deploy.png`) ke posisi masing-masing dengan rata tengah, ukuran proporsional, dan properti `keep_with_next` agar tetap menyatu dengan caption `Gambar 1`–`Gambar 16`, lalu memverifikasi tampilan hasil render.
- AI memperbarui file `Log/log_ai_NaufalRamadhan.md` mengikuti format `log_ai_Tristan.md` dan `log_ai_Raffa.md`, mencakup seluruh prompt dan ringkasan jawaban pada kedua entri.

**Yang aku pakai / ubah dari jawaban AI:**
*(TODO Naufal Ramadhan: tulis sendiri setelah memeriksa hasil DOCX dan file log ini)*
