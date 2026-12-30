// Format angka, warna, dan animasi kecil yang dipakai bersama.
const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const TANPA_GERAK = matchMedia("(prefers-reduced-motion: reduce)");

const $ = (id) => document.getElementById(id);
const bulatkan = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const satuDesimal = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const duaDesimal = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Bantu = {
  persen(bagian, total) {
    if (!total) return "–";
    const p = (bagian / total) * 100;
    return p > 0 && p < 0.05 ? "< 0,1%" : satuDesimal.format(p) + "%";
  },
  selisih: (x) => (x > 0 ? "+" : "−") + satuDesimal.format(Math.abs(x)),
  bulan(kunci, pendek) {
    const nama = NAMA_BULAN[Number(kunci.slice(5)) - 1];
    return `${pendek ? nama.slice(0, 3) : nama} ${kunci.slice(0, 4)}`;
  },
  gabung(daftar) { return daftar.length < 2 ? daftar.join("") : daftar.slice(0, -1).join(", ") + " dan " + daftar.at(-1); },

  // Skala rata-rata ISPU untuk peta dan kalender: makin gelap makin tinggi, batasnya sejajar dengan kategori (50, 100)
  SKALA: [
    { sampai: 50, label: "≤ 50", w: "#d3e8e8", t: "#102a3c" },
    { sampai: 70, label: "51–70", w: "#f3e4b5", t: "#102a3c" },
    { sampai: 85, label: "71–85", w: "#edc274", t: "#102a3c" },
    { sampai: 100, label: "86–100", w: "#df9550", t: "#102a3c" },
    { sampai: 130, label: "101–130", w: "#b5472f", t: "#ffffff" },
    { sampai: Infinity, label: "> 130", w: "#6d1c28", t: "#ffffff" },
  ],
  warnaRata(v) { return this.SKALA.find((s) => Math.round(v) <= s.sampai); },
  legendaSkala: () => Bantu.SKALA.map((s) => `<span><i style="--w:${s.w}"></i>${s.label}</span>`).join("") + '<span><i class="pola-kosong"></i>Data tidak cukup</span>',
  // Teks di atas warna kategori ISPU
  teksKategori: { Baik: "#06210f", Sedang: "#ffffff", "Tidak Sehat": "#102a3c", "Sangat Tidak Sehat": "#ffffff", Berbahaya: "#ffffff" },

  // Angka bergerak dari nilai lama ke nilai baru. Nilai akhir dijamin tampil walau tab tidak aktif.
  hitungKe(el, tujuan, format, dari) {
    const awal = dari ?? el._nilai ?? tujuan;
    el._nilai = tujuan;
    cancelAnimationFrame(el._bingkai);
    clearTimeout(el._pasti);
    if (tujuan === null) { el.textContent = "–"; el._nilai = 0; return; }
    if (TANPA_GERAK.matches || awal === tujuan) { el.textContent = format(tujuan); return; }
    const LAMA = 1000, mulai = performance.now();
    const langkah = (kini) => {
      const p = Math.min(1, (kini - mulai) / LAMA);
      el.textContent = format(awal + (tujuan - awal) * (1 - (1 - p) ** 4));
      if (p < 1) el._bingkai = requestAnimationFrame(langkah);
    };
    el._bingkai = requestAnimationFrame(langkah);
    el._pasti = setTimeout(() => { cancelAnimationFrame(el._bingkai); el.textContent = format(tujuan); }, LAMA + 200);
  },

  saatTampak(el, aksi, batas = 0.2) {
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { io.disconnect(); aksi(); }
    }, { threshold: batas });
    io.observe(el);
  },

  // Tombol pilihan tunggal yang bisa digerakkan dengan tombol panah
  pilihanTunggal(wadah, pilihan, saatPilih, atribut = "aria-checked", peran = "radio") {
    wadah.innerHTML = pilihan.map((p) => `<button type="button" role="${peran}" data-nilai="${p.nilai}"${p.warna ? ` style="--w:${p.warna}"` : ""}>${p.warna ? "<i></i>" : ""}${p.label}</button>`).join("");
    const tombol = [...wadah.children];
    const tandai = (nilai) => tombol.forEach((b) => {
      const ya = b.dataset.nilai === String(nilai);
      b.setAttribute(atribut, ya);
      b.tabIndex = ya ? 0 : -1;
    });
    wadah.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) saatPilih(b.dataset.nilai); });
    wadah.addEventListener("keydown", (e) => {
      const arah = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!arah) return;
      e.preventDefault();
      const b = tombol[(tombol.indexOf(document.activeElement) + arah + tombol.length) % tombol.length];
      b.focus();
      saatPilih(b.dataset.nilai);
    });
    return tandai;
  },
};
