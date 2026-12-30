// Kabut di bagian pembuka. Tiap bulan punya kolom titik: tinggi dan jumlahnya sebanding dengan
// rata-rata ISPU bulan itu, jadi bentuk kabutnya adalah grafik datanya sendiri.
const Hero = {
  mulai() {
    const kanvas = $("kabut"), wadah = kanvas.parentElement, info = $("kabut-info");
    const ctx = kanvas.getContext("2d");
    const nilai = Data.bulanan(SEMUA), bulan = Data.d.bulan, N = nilai.length;
    const MAKS = Math.max(...nilai), KAKI = 34;
    let L, T, sisi, titik = [], sorot = -1, tampak = true, bingkai = 0, terakhir = 0;
    const lahir = performance.now();

    // Pembangkit acak tetap, supaya bentuk kabut sama setiap kali dibuka
    let benih = 7;
    const acak = () => { benih = (benih * 16807) % 2147483647; return benih / 2147483647; };
    const x = (i) => sisi + ((L - 2 * sisi) * i) / N;
    const tinggi = (v) => (v / MAKS) * (T - KAKI - 34);

    const susun = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      L = wadah.clientWidth; T = wadah.clientHeight;
      sisi = Math.max(18, (L - 1240) / 2);
      kanvas.width = L * dpr; kanvas.height = T * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rapat = L < 760 ? 0.16 : 0.46, lebarKolom = (L - 2 * sisi) / N;
      benih = 7;
      titik = nilai.flatMap((v, i) => v === null ? [] : Array.from({ length: Math.round(v * rapat) }, () => ({
        i, x: x(i) + acak() * lebarKolom, h: acak() ** 0.8 * tinggi(v), r: 0.9 + acak() ** 3 * (L < 760 ? 2 : 3.1),
        fase: acak() * 6.28, laju: 0.25 + acak() * 0.5,
      })));
      gambar(performance.now());
    };

    const gambar = (kini) => {
      const t = kini / 1000, masuk = Gerak.diam() ? 1 : Math.min(1, (kini - lahir) / 2200);
      ctx.clearRect(0, 0, L, T);
      const dasar = T - KAKI;
      for (const warna of [0, 1]) {
        ctx.fillStyle = warna ? "#b5472f" : "#26506a";
        for (const p of titik) {
          if ((nilai[p.i] > 100) !== Boolean(warna)) continue;
          // kabut naik dari kiri ke kanan saat halaman dibuka
          const m = Math.max(0, Math.min(1, masuk * 1.8 - (p.i / N) * 0.8)), naik = 1 - (1 - m) ** 3;
          const goyang = Gerak.diam() ? 0 : Math.sin(t * p.laju + p.fase);
          ctx.globalAlpha = (sorot < 0 ? 0.5 : p.i === sorot ? 1 : 0.28) * m;
          ctx.beginPath();
          ctx.arc(p.x + goyang * 3, dasar - p.h * naik - goyang * 2.4, p.r, 0, 6.283);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      // sumbu tahun
      ctx.fillStyle = "#102a3c"; ctx.strokeStyle = "#102a3c"; ctx.lineWidth = 1;
      ctx.font = '600 13px "Plus Jakarta Sans", "Segoe UI", sans-serif';
      ctx.beginPath(); ctx.moveTo(sisi, dasar + 5.5); ctx.lineTo(L - sisi, dasar + 5.5); ctx.stroke();
      const lompat = L < 760 ? 3 : 1;
      ctx.textAlign = "left";
      Data.tahun.forEach((th, k) => { if (k % lompat === 0 && x(k * 12) + 30 < L - sisi + 14) ctx.fillText(th, x(k * 12), dasar + 23); });
      // jeda 2022: diberi arsiran dan tulisan supaya tidak terbaca sebagai udara bersih
      const a = x(bulan.indexOf("2022-01")), b = x(bulan.indexOf("2023-01")), atas = dasar - tinggi(62);
      ctx.save(); ctx.beginPath(); ctx.rect(a + 2, atas, b - a - 4, dasar - atas); ctx.clip();
      ctx.globalAlpha = 0.35; ctx.beginPath();
      for (let q = a - T; q < b; q += 9) { ctx.moveTo(q, dasar); ctx.lineTo(q + T, dasar - T); }
      ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate((a + b) / 2 + 4, atas - 8); ctx.rotate(L < 760 ? -Math.PI / 2 : 0);
      ctx.textAlign = L < 760 ? "left" : "center"; ctx.fillText("tanpa data", 0, 0); ctx.restore();
    };

    const putar = (kini) => {
      bingkai = 0;
      if (!tampak || document.hidden) return;
      if (kini - terakhir > 32) { terakhir = kini; gambar(kini); }   // sekitar 30 fps
      if (!Gerak.diam()) bingkai = requestAnimationFrame(putar);
    };
    const jalan = () => { if (!bingkai) bingkai = requestAnimationFrame(putar); };

    const tunjuk = (e) => {
      const px = e.clientX - kanvas.getBoundingClientRect().left;
      const i = Math.floor(((px - sisi) / (L - 2 * sisi)) * N);
      sorot = i >= 0 && i < N ? i : -1;
      info.hidden = sorot < 0;
      if (sorot >= 0) {
        const v = nilai[sorot], n = Data.r.stasiun_bulan[sorot];
        info.textContent = v === null ? `${Bantu.bulan(bulan[sorot])}: tidak ada data` : `${Bantu.bulan(bulan[sorot])}: ISPU ${satuDesimal.format(v)}, rata-rata ${n} stasiun`;
        const w = info.offsetWidth, atas = T - KAKI - (v === null ? tinggi(62) : tinggi(v)) - 52;
        info.style.transform = `translate(${Math.max(8, Math.min(L - w - 8, px - w / 2))}px, ${Math.max(0, atas)}px)`;
      }
      if (Gerak.diam()) gambar(performance.now());
    };
    kanvas.addEventListener("pointermove", tunjuk);
    kanvas.addEventListener("pointerdown", tunjuk);
    kanvas.addEventListener("pointerleave", () => { sorot = -1; info.hidden = true; if (Gerak.diam()) gambar(performance.now()); });
    new IntersectionObserver((e) => { tampak = e[0].isIntersecting; if (tampak) jalan(); }).observe(kanvas);
    document.addEventListener("visibilitychange", jalan);
    document.addEventListener("gerak", jalan);
    new ResizeObserver(susun).observe(wadah);
    document.fonts?.ready.then(() => gambar(performance.now()));
  },
};
