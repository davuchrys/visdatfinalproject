// Empat grafik Chart.js: garis (tren), donat (kategori), batang (tahunan), sebar (dua stasiun).
const Grafik = {
  sempit: () => innerWidth < 760,

  siapkan() {
    const C = Chart.defaults;
    C.font.family = '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif';
    C.font.size = 13;
    C.color = "#47606f";
    C.maintainAspectRatio = false;
    // Ubah isinya saja. Kalau objeknya diganti, Chart.js kehilangan pengaturan animasi warna lalu macet.
    if (TANPA_GERAK.matches) C.animation = false;
    else Object.assign(C.animation, { duration: 700, easing: "easeOutQuart" });
    Object.assign(C.plugins.tooltip, {
      backgroundColor: "#102a3c", padding: 12, cornerRadius: 8, titleFont: { size: 13, weight: 700 }, bodyFont: { size: 13 }, bodySpacing: 5, boxWidth: 9, boxHeight: 9, boxPadding: 6, usePointStyle: true,
    });
    C.plugins.legend.display = false;
    // Di layar sempit beberapa bulan berada di bawah satu sentuhan. Ambil satu bulan terdekat saja, supaya tooltip tidak mencampur bulan.
    const mode = Chart.Interaction.modes;
    mode.bulan = (g, e, opsi, akhir) => {
      const kena = mode.x(g, e, opsi, akhir), px = Chart.helpers.getRelativePosition(e, g).x;
      const dekat = kena.reduce((a, b) => (!a || Math.abs(b.element.x - px) < Math.abs(a.element.x - px) ? b : a), null);
      return kena.filter((k) => k.index === dekat.index);
    };
    this.garis = this.buatGaris();
    this.pie = this.buatPie();
    this.batang = this.buatBatang();
  },

  // Animasi masuk: grafik kembali ke posisi awal lalu tumbuh ke nilai sebenarnya, bergiliran per item
  masuk(nama) {
    const g = this[nama];
    if (Gerak.diam()) return;
    g.$masuk = true;
    g.reset(); g.update();
    g.$masuk = false;
  },
  giliran: (c) => (c.chart.$masuk && c.type === "data" ? c.dataIndex * 45 : 0),

  arsir(ctx) {
    const k = document.createElement("canvas"); k.width = k.height = 8;
    const c = k.getContext("2d");
    c.fillStyle = "#eef3f5"; c.fillRect(0, 0, 8, 8);
    c.strokeStyle = "#b9c9d1"; c.lineWidth = 1.5; c.beginPath();
    c.moveTo(-2, 10); c.lineTo(10, -2); c.moveTo(-2, 2); c.lineTo(2, -2); c.moveTo(6, 10); c.lineTo(10, 6); c.stroke();
    return ctx.createPattern(k, "repeat");
  },

  // ---------- Tren ----------
  buatGaris() {
    const d = Data.d, N = d.bulan.length;
    // Latar kategori, jeda 2022, batas metode PM2.5, garis kursor, dan label puncak
    const latar = {
      id: "latar",
      beforeDatasetsDraw: (g) => {
        const { ctx, chartArea: a, scales: { x, y } } = g;
        ctx.save();
        ctx.beginPath(); ctx.rect(a.left, a.top, a.width, a.height); ctx.clip();
        [[0, 50], [50, 100], [100, 200], [200, 300]].forEach(([b, t], i) => {
          const atas = y.getPixelForValue(t), bawah = y.getPixelForValue(b);
          ctx.globalAlpha = 0.085; ctx.fillStyle = d.warna_kategori[d.kategori[i]];
          ctx.fillRect(a.left, atas, a.width, bawah - atas);
        });
        ctx.globalAlpha = 1;
        const p = x.getPixelForValue(d.bulan.indexOf("2022-01") - 0.5), q = x.getPixelForValue(d.bulan.indexOf("2023-01") - 0.5);
        ctx.fillStyle = this.arsir(ctx); ctx.fillRect(p, a.top, q - p, a.height);
        const y100 = y.getPixelForValue(100);
        ctx.strokeStyle = "#102a3c"; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(a.left, y100); ctx.lineTo(a.right, y100); ctx.stroke();
        const pm = x.getPixelForValue(d.bulan.indexOf("2020-09") - 0.5);
        ctx.strokeStyle = "#0b6e78"; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(pm, a.top); ctx.lineTo(pm, a.bottom); ctx.stroke();
        ctx.restore();
        const aktif = g.tooltip?.getActiveElements()?.[0];
        if (aktif) {
          ctx.save(); ctx.strokeStyle = "#102a3c"; ctx.globalAlpha = 0.5;
          ctx.beginPath(); ctx.moveTo(aktif.element.x, a.top); ctx.lineTo(aktif.element.x, a.bottom); ctx.stroke(); ctx.restore();
        }
      },
      afterDatasetsDraw: (g) => {
        const { ctx, chartArea: a, scales: { x, y } } = g, kecil = this.sempit();
        const huruf = (berat, u) => { ctx.font = `${berat} ${u}px ${Chart.defaults.font.family}`; };
        const tulis = (teks, px, py, warna = "#102a3c") => {
          ctx.lineWidth = 4; ctx.strokeStyle = "rgba(246,249,250,.9)"; ctx.lineJoin = "round";
          ctx.strokeText(teks, px, py); ctx.fillStyle = warna; ctx.fillText(teks, px, py);
        };
        ctx.save();
        // nama kategori di tepi kanan
        huruf(600, 12); ctx.textAlign = kecil ? "right" : "left"; ctx.textBaseline = "top";
        d.kategori.slice(0, 4).forEach((k, i) => {
          const atas = Math.max(a.top, y.getPixelForValue([50, 100, 200, 300][i])), bawah = y.getPixelForValue([0, 50, 100, 200][i]);
          if (bawah - atas > 18) tulis(k, kecil ? a.right - 6 : a.right + 10, atas + 5, "#47606f");
        });
        ctx.textAlign = "center"; huruf(600, 12);
        const tengah = x.getPixelForValue(d.bulan.indexOf("2022-07") - 0.5);
        if (tengah > a.left && tengah < a.right && !kecil) tulis("Tanpa data", tengah, a.bottom - 24);
        const pm = x.getPixelForValue(d.bulan.indexOf("2020-09") - 0.5);
        if (pm > a.left && pm < a.right) { ctx.textAlign = "right"; tulis(kecil ? "PM2.5 dihitung" : "PM2.5 mulai dihitung, Sep 2020", pm - 6, kecil ? a.bottom - 18 : a.top + 6, "#0b6e78"); }
        // puncak
        huruf(700, 12); ctx.textBaseline = "bottom";
        g.$kotakPuncak = [];
        (g.$puncak ?? []).forEach((p) => {
          const px = x.getPixelForValue(p.i), py = y.getPixelForValue(p.nilai);
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, 7); ctx.fillStyle = d.warna[p.stasiun]; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
          const teks = `${p.stasiun} ${satuDesimal.format(p.nilai)}`, w = ctx.measureText(teks).width / 2;
          ctx.textAlign = "center";
          const tx = Math.max(a.left + w + 4, Math.min(a.right - w - 4, px));
          tulis(teks, tx, py - 9);
          g.$kotakPuncak.push({ x: tx - w - 4, y: py - 26, w: 2 * w + 8, h: 18 });
        });
        ctx.restore();
        Putar.sejajarkan(g);
      },
    };
    return new Chart($("grafik-garis"), {
      type: "line",
      data: {
        datasets: Data.stasiun.map((s) => ({
          label: s, data: d.bulanan[s].map((v, i) => ({ x: i, y: v })), borderColor: d.warna[s], backgroundColor: d.warna[s],
          borderWidth: 2, pointRadius: 0, pointHoverRadius: 5, spanGaps: false, borderJoinStyle: "round",
        })),
      },
      options: {
        parsing: false, normalized: true,
        layout: { padding: () => ({ right: this.sempit() ? 0 : 128 }) },
        interaction: { mode: "bulan", intersect: false, axis: "x" },
        scales: {
          x: { type: "linear", min: 0, max: N - 1, grid: { display: false }, border: { color: "#102a3c" }, ticks: { maxRotation: 0, autoSkip: false } },
          y: { min: 0, max: 250, border: { display: false }, grid: { color: "rgba(16,42,60,.07)" }, ticks: { stepSize: 50 }, title: { display: true, text: "Rata-rata ISPU bulanan" } },
        },
        plugins: { tooltip: {
          itemSort: (a, b) => b.parsed.y - a.parsed.y,
          callbacks: {
            title: (i) => i.length ? Bantu.bulan(d.bulan[i[0].parsed.x]) : "",
            label: (i) => ` ${i.dataset.label}: ${satuDesimal.format(i.parsed.y)} (${Data.r.hari_bulan[i.dataset.label][i.parsed.x]} hari)`,
          },
        } },
      },
      plugins: [latar],
    });
  },

  perbaruiGaris(stasiun, tahun) {
    const g = this.garis, d = Data.d, N = d.bulan.length, x = g.options.scales.x;
    const awal = tahun === SEMUA ? 0 : d.bulan.indexOf(`${tahun}-01`);
    const akhir = tahun === SEMUA ? N - 1 : Math.min(N - 1, awal + 11);
    Object.assign(x, { min: awal - (tahun === SEMUA ? 0 : 0.3), max: akhir + (tahun === SEMUA ? 0 : 0.3) });
    x.afterBuildTicks = (s) => {
      const lompat = this.sempit() ? (tahun === SEMUA ? 3 : 2) : 1;
      s.ticks = tahun === SEMUA
        ? Data.tahun.map((_, k) => ({ value: k * 12 })).filter((_, k) => k % lompat === 0)
        : Array.from({ length: akhir - awal + 1 }, (_, k) => ({ value: awal + k })).filter((_, k) => k % lompat === 0);
    };
    x.ticks.callback = (v) => (d.bulan[v] ? (tahun === SEMUA ? d.bulan[v].slice(0, 4) : NAMA_BULAN[Number(d.bulan[v].slice(5)) - 1].slice(0, 3)) : "");
    const puncak = Data.stasiun.map((s) => Data.puncakBulanan(s, awal, akhir)).filter(Boolean).sort((a, b) => b.nilai - a.nilai);
    const tertinggi = puncak[0]?.nilai ?? 100;
    g.options.scales.y.max = Math.max(150, Math.ceil((tertinggi + 12) / 50) * 50);
    // Sorot: puncak stasiun terpilih, atau puncak di atas 100 yang letaknya tidak berdekatan
    const jarak = tahun === SEMUA ? (this.sempit() ? 60 : 17) : 12;
    g.$puncak = stasiun !== SEMUA ? puncak.filter((p) => p.stasiun === stasiun)
      : puncak.reduce((ambil, p) => (ambil.length === 0 || (p.nilai > 100 && ambil.every((q) => Math.abs(q.i - p.i) >= jarak)) ? [...ambil, p] : ambil), []);
    g.data.datasets.forEach((s) => {
      const redup = stasiun !== SEMUA && s.label !== stasiun;
      s.borderColor = redup ? "rgba(120,142,154,.34)" : d.warna[s.label];
      s.borderWidth = redup ? 1.3 : s.label === stasiun ? 3 : 2;
      s.pointRadius = tahun === SEMUA || redup ? 0 : 4;
      s.pointHitRadius = tahun === SEMUA ? 8 : 40; // tooltip muncul tanpa harus tepat di titik
      s.order = redup ? 2 : 1;
    });
    g.update();
    return g.$puncak;
  },

  // ---------- Kategori ----------
  buatPie() {
    const d = Data.d;
    return new Chart($("grafik-pie"), {
      type: "doughnut",
      data: { labels: d.kategori, datasets: [{ data: [], backgroundColor: d.kategori.map((k) => d.warna_kategori[k]), borderColor: "#f6f9fa", borderWidth: 3, hoverOffset: 6 }] },
      options: {
        animation: { delay: this.giliran },
        cutout: "66%", layout: { padding: 6 },
        plugins: { tooltip: { callbacks: { label: (i) => ` ${bulatkan.format(i.parsed)} hari (${Bantu.persen(i.parsed, i.dataset.data.reduce((a, b) => a + b, 0))})` } } },
      },
    });
  },
  perbaruiPie(kategori) { this.pie.data.datasets[0].data = kategori; this.pie.update(); },

  // ---------- Tahunan ----------
  buatBatang() {
    const label = {
      id: "label",
      afterDatasetsDraw: (g) => {
        const { ctx, chartArea: a, scales } = g, v = g.$nilai ?? [], mendatar = g.options.indexAxis === "y";
        const kat = mendatar ? scales.y : scales.x, nil = mendatar ? scales.x : scales.y;
        const lebar = (mendatar ? a.height : a.width) / v.length;
        ctx.save(); ctx.font = `700 12.5px ${Chart.defaults.font.family}`; ctx.fillStyle = "#102a3c";
        v.forEach((n, i) => {
          const pos = kat.getPixelForValue(i);
          if (n === null) { // tahun tanpa rata-rata: arsiran dan keterangan, bukan batang nol
            const t = !g.$hari[i] ? "Tanpa data" : Data.tahun[i] === 2025 ? "Jan–Feb saja" : `${bulatkan.format(g.$hari[i])} hari saja`;
            ctx.fillStyle = this.arsir(ctx);
            if (mendatar) ctx.fillRect(a.left, pos - lebar * 0.45, a.width, lebar * 0.9);
            else ctx.fillRect(pos - lebar * 0.45, a.top, lebar * 0.9, a.height);
            ctx.fillStyle = "#102a3c"; ctx.strokeStyle = "#eef3f5"; ctx.lineWidth = 5; ctx.textBaseline = "middle"; ctx.textAlign = "left";
            ctx.save(); ctx.font = `600 12px ${Chart.defaults.font.family}`;
            if (mendatar) { ctx.strokeText(t, a.left + 8, pos + 1); ctx.fillText(t, a.left + 8, pos + 1); }
            else { ctx.translate(pos, a.bottom - 10); ctx.rotate(-Math.PI / 2); ctx.strokeText(t, 0, 1); ctx.fillText(t, 0, 1); }
            ctx.restore(); ctx.fillStyle = "#102a3c";
            return;
          }
        });
        const c = nil.getPixelForValue(100);
        ctx.setLineDash([6, 5]); ctx.strokeStyle = "#102a3c"; ctx.lineWidth = 1.2; ctx.beginPath();
        if (mendatar) { ctx.moveTo(c, a.top); ctx.lineTo(c, a.bottom); } else { ctx.moveTo(a.left, c); ctx.lineTo(a.right, c); }
        ctx.stroke(); ctx.setLineDash([]);
        // angka di ujung batang, di atas garis batas supaya tetap terbaca
        ctx.fillStyle = "#102a3c"; ctx.strokeStyle = "#f6f9fa"; ctx.lineWidth = 5; ctx.lineJoin = "round";
        v.forEach((n, i) => {
          if (n === null) return;
          const pos = kat.getPixelForValue(i), e = g.getDatasetMeta(0).data[i], letak = mendatar ? e?.x : e?.y;
          const ujung = Number.isFinite(letak) ? letak : nil.getPixelForValue(n); // angka ikut naik bersama batangnya
          const teks = mendatar || lebar > 34 ? satuDesimal.format(n) : bulatkan.format(n);
          const [tx, ty] = mendatar ? [ujung + 7, pos + 1] : [pos, ujung - 5];
          ctx.textAlign = mendatar ? "left" : "center"; ctx.textBaseline = mendatar ? "middle" : "bottom";
          ctx.strokeText(teks, tx, ty); ctx.fillText(teks, tx, ty);
        });
        ctx.restore();
      },
    };
    this._mendatar = this.sempit();
    const nilai = { min: 0, border: { display: false }, grid: { color: "rgba(16,42,60,.07)" }, ticks: { stepSize: 50 }, title: { display: true, text: "Rata-rata ISPU tahunan" } };
    const kategori = { grid: { display: false }, border: { color: "#102a3c" }, ticks: { autoSkip: false, maxRotation: 0 } };
    return new Chart($("grafik-batang"), {
      type: "bar",
      data: { labels: Data.tahun, datasets: [{ data: [], borderRadius: 5, borderSkipped: "start", categoryPercentage: 0.9, barPercentage: 0.8 }] },
      options: {
        animation: { delay: this.giliran },
        indexAxis: this._mendatar ? "y" : "x",
        scales: this._mendatar ? { x: nilai, y: kategori } : { x: kategori, y: nilai },
        plugins: { tooltip: { callbacks: {
          label: (i) => ` Rata-rata ISPU: ${satuDesimal.format(i.raw)}`,
          afterLabel: (i) => i.chart.$stasiun === SEMUA ? ` ${Data.r.stasiun_tahun[i.dataIndex]} dari 5 stasiun` : ` ${bulatkan.format(i.chart.$hari[i.dataIndex])} hari data`,
        } } },
      },
      plugins: [label],
    });
  },

  perbaruiBatang(stasiun, tahun) {
    if (this._mendatar !== this.sempit()) { this.batang.destroy(); this.batang = this.buatBatang(); }
    const g = this.batang, v = Data.tahunan(stasiun), pokok = stasiun === SEMUA ? "#1d5a72" : Data.d.warna[stasiun];
    g.$nilai = v; g.$stasiun = stasiun;
    g.$hari = Data.tahun.map((t) => Data.ringkas(stasiun, t).hari);
    const skala = g.options.scales[this._mendatar ? "x" : "y"];
    skala.max = Math.max(...v) > 115 ? 170 : 120;
    const s = g.data.datasets[0];
    s.data = v;
    s.backgroundColor = Data.tahun.map((t, i) => {
      const belumLengkap = stasiun === SEMUA && Data.r.stasiun_tahun[i] < 5;
      const redup = tahun !== SEMUA && String(t) !== tahun;
      return belumLengkap ? pokok + (redup ? "22" : "55") : pokok + (redup ? "55" : "");
    });
    g.update();
  },

  // ---------- Sebar ----------
  async perbaruiSebar(a, b, periode) {
    const pesanan = (this._pesanan = `${a}|${b}|${periode}`);
    const h = await Data.ambilHarian();
    if (this._pesanan !== pesanan) return; // pilihan sudah berganti selagi data dimuat
    const batas = Data.tahun.filter((t) => t <= 2020).reduce((n, t) => n + (Data.r.kalender[t] ?? 0), 0);
    const A = h.indeks[a], B = h.indeks[b], titik = [];
    for (let i = periode === "2021-2025" ? batas : 0; i < (periode === "2010-2020" ? batas : A.length); i++)
      if (A[i] !== null && B[i] !== null) titik.push({ x: A[i], y: B[i] });
    if (!this.sebar) {
      this.sebar = new Chart($("grafik-sebar"), {
        type: "scatter",
        data: { datasets: [{ data: [], backgroundColor: "rgba(11,110,120,.2)", pointRadius: 2.4, pointHoverRadius: 6, pointHoverBackgroundColor: "#b5472f" }] },
        options: {
          animation: TANPA_GERAK.matches ? false : { duration: 0 }, transitions: { active: { animation: { duration: 220 } } },
          parsing: false, normalized: true,
          scales: Object.fromEntries(["x", "y"].map((s) => [s, { min: 0, max: 350, grid: { color: "rgba(16,42,60,.07)" }, border: { display: false }, ticks: { stepSize: 100, includeBounds: false }, title: { display: true, text: "" } }])),
          plugins: { tooltip: { displayColors: false, filter: (_, i) => i === 0, callbacks: { label: (i) => `ISPU ${i.parsed.x} dan ${i.parsed.y} pada hari yang sama` } } },
        },
        // Titik terbuka dari pojok nol ke luar. $buka dijalankan oleh gerak.js.
        plugins: [{
          id: "buka",
          beforeDatasetsDraw: ({ ctx, chartArea: a, $buka: p }) => { ctx.save(); if (p < 1) { ctx.beginPath(); ctx.arc(a.left, a.bottom, Math.hypot(a.width, a.height) * Gerak.halus(p), 0, 7); ctx.clip(); } },
          afterDatasetsDraw: ({ ctx }) => ctx.restore(),
        }],
      });
    }
    this.sebar.options.scales.x.title.text = `ISPU harian ${a}`;
    this.sebar.options.scales.y.title.text = `ISPU harian ${b}`;
    this.sebar.data.datasets[0].data = titik;
    this.sebar.$buka = Gerak.diam() ? 1 : 0;
    this.sebar.update();
    Gerak.bangun();
    return titik.length;
  },
};
