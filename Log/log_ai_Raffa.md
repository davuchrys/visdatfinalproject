# Log Penggunaan AI — Raffa

**Nama:** Raffa Anung El Haqqi  
**NIM:** 103012300163

> Satu sesi = satu entri. Prompt ditulis apa adanya, jawaban AI boleh diringkas.
> Screenshot percakapan disimpan di folder `Log/` dengan nama `Screenshot_AI_103012300163_01.png`, dst.

## Ringkasan (untuk tabel deklarasi)

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan |
|----|---------------|---------------------|--------------------------------|------------------------|
| 1  | Claude (Claude Code) | Visualisasi teks & geospasial (3.1–3.2) | Membuat kode WordCloud, bar chart, peta ISPU, draf interpretasi, draf naskah presentasi, dan slide 3–4 | Tinggi |

---

## Entri 1

- **Tanggal:** 2026-12-28
- **Tools AI:** Claude (Claude Code, VS Code)
- **Bagian yang dibantu:** WordCloud, bar chart frekuensi kata, peta ISPU, naskah presentasi, slide
- **Screenshot:** [01](Screenshot_AI_103012300163_01.pdf)

**Prompt:**
```
https://github.com/davuchrys/visdatfinalproject

ambil dulu deh
```
```
saya adalah raffa sekarang kerjakan coba bagian raffa sesuai data ya
```
(lampiran: screenshot tabel jobdesk)
```
apakah sudah sesuai ?
```
(lampiran: screenshot checklist Raffa di README)
```
sekarang saya harus apa
```
```
sudah saya rubah interpretasi dengan yang saya paham coba running ulang
```
```
sekarang perbarui log raffa
```
```
buatkan naskah raffa simpan di slide, naskah_raffa.md
```
```
buatkan slide 3-4 raffa.pptx
```
```
sekarang push lagi ke github tadi dan jangan ada mengatas namakan claude
```
```
coba cek ulang sebelum di push
```

**Ringkasan jawaban AI:**
- AI meng-clone repo, mengisi sel 3.1 dan 3.2 di notebook (WordCloud bermask wilayah Jakarta, bar chart, choropleth + titik stasiun) beserta draf interpretasinya, lalu menjalankan ulang seluruh notebook.
- AI membandingkan kota hanya pada tahun yang lengkap di kelima stasiun (2013–2024 tanpa 2022).
- AI mengisi baris Raffa di tabel Deklarasi AI.
- AI mencocokkan hasil dengan checklist README, menjelaskan langkah selanjutnya (cek hasil, screenshot, log, push), dan menjalankan ulang notebook setelah interpretasi diubah.
- AI membuat draf naskah presentasi Raffa (slide 3–4) di `slide/Naskah_Raffa.md`.
- AI membuat slide 3–4 di `slide/Slide_3-4_Raffa.pptx` mengikuti gaya slide 1–2.
- AI membuat commit, mencoba push (ditolak karena akun belum punya akses), lalu memeriksa ulang notebook, angka, dan isi commit.

**Yang aku pakai / ubah dari jawaban AI:**
- Memakai kode WordCloud, bar chart, dan peta ISPU dari AI.
- Mengubah interpretasi 3.1 dan 3.2 di notebook sesuai pemahaman sendiri.
