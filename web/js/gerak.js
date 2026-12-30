// Gerak halus di atas grafik. Semua efek memakai satu putaran requestAnimationFrame dan digambar di
// kanvas tembus pandang di atas grafik, jadi Chart.js tidak digambar ulang dan datanya tidak disentuh.
// Efek hanya berjalan saat grafiknya terlihat di layar.
const Gerak = {
  henti: false,               // dimatikan pengunjung lewat tombol
  adegan: [], bingkai: 0, terakhir: 0, jarak: 14, biaya: 0,

  diam() { return this.henti || TANPA_GERAK.matches; },

  // gambar(t, dt) dipanggil tiap bingkai selama el terlihat. perlu() = tetap jalan walau efek dimatikan (pemutaran).
  tambah(el, gambar, perlu = () => false) {
    const a = { el, gambar, perlu, tampak: false };
    this.adegan.push(a);
    new IntersectionObserver((e) => { a.tampak = e.at(-1).isIntersecting; this.bangun(); }).observe(el);
    return a;
  },
  bangun() { if (!this.bingkai && !document.hidden) this.bingkai = requestAnimationFrame((k) => this.putaran(k)); },
  putaran(kini) {
    this.bingkai = 0;
    const jalan = this.adegan.filter((a) => a.tampak && (!this.diam() || a.perlu()));
    if (!jalan.length) { this.terakhir = 0; return; }
    if (kini - this.terakhir >= this.jarak) {
      const dt = this.terakhir ? Math.min(100, kini - this.terakhir) : 16, mulai = performance.now();
      this.terakhir = kini;
      jalan.forEach((a) => a.gambar(kini / 1000, dt));
      // Perangkat lambat: turunkan ke sekitar 30 bingkai per detik
      this.biaya = this.biaya * 0.95 + (performance.now() - mulai) * 0.05;
      this.jarak = this.biaya > 7 ? 30 : this.biaya < 4 ? 14 : this.jarak;
    }
    this.bangun();
  },

  // Kanvas tembus pandang seukuran grafiknya
  lapisan(kanvas) {
    const k = document.createElement("canvas");
    k.className = "lapis"; k.setAttribute("aria-hidden", "true");
    kanvas.parentElement.append(k);
    const ctx = k.getContext("2d");
    return () => {
      const L = kanvas.clientWidth, T = kanvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(L * dpr), h = Math.round(T * dpr);
      if (k.width !== w || k.height !== h) { k.width = w; k.height = h; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, L, T);
      return ctx;
    };
  },
  // Tooltip Chart.js ada di kanvas bawah, jadi lapisan dikosongkan di tempat tooltip berada
  bebaskanTooltip(ctx, grafik) {
    const t = grafik.tooltip;
    if (t?.opacity > 0) ctx.clearRect(t.x - 8, t.y - 8, t.width + 16, t.height + 16);
  },
  halus: (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); },
  rgba(hex, a) { const n = parseInt(hex.slice(1, 7), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; },

  siapkan() {
    this.tren(); this.donat(); this.batang(); this.sebar(); this.kalender(); this.matriks();
    // Efek CSS (batang HTML, peta, sel terpilih) hanya hidup pada bagian yang terlihat
    const io = new IntersectionObserver((e) => e.forEach((x) => x.target.classList.toggle("hidup", x.isIntersecting)));
    document.querySelectorAll("#stasiun, #kategori, #peta, #kalender, #hubungan").forEach((el) => io.observe(el));
    document.addEventListener("visibilitychange", () => this.bangun());
    TANPA_GERAK.addEventListener("change", () => this.terapkan());
    const s = $("gerak-saklar");
    s.addEventListener("click", () => { this.henti = !this.henti; this.terapkan(); });
    this.terapkan();
  },
  terapkan() {
    const diam = this.diam(), s = $("gerak-saklar");
    document.documentElement.classList.toggle("gerak", !diam);
    s.hidden = TANPA_GERAK.matches;
    s.textContent = this.henti ? "Nyalakan efek gerak" : "Matikan efek gerak";
    if (diam) this.adegan.forEach((a) => a.gambar(0, 0)); // bersihkan sisa efek
    document.dispatchEvent(new Event("gerak"));
    this.bangun();
  },

  // ---------- Tren: cahaya mengalir di sepanjang garis ----------
  tren() {
    const siap = this.lapisan($("grafik-garis"));
    let jalur = [];
    const susun = (g) => {
      jalur = g.data.datasets.map((s, k) => {
        const p = new Path2D(), titik = g.getDatasetMeta(k).data;
        let sambung = false;
        s.data.forEach((d, i) => { // bulan tanpa data memutus jalur, sama seperti garis aslinya
          if (d.y === null) { sambung = false; return; }
          p[sambung ? "lineTo" : "moveTo"](titik[i].x, titik[i].y); sambung = true;
        });
        return p;
      });
    };
    this.tren.titik = (g, k, i) => { const e = g.getDatasetMeta(k).data[i]; return { x: e.x, y: e.y }; };

    const aliran = (ctx, g, k, kepala, panjang, kuat, warna) => {
      const q = panjang / (panjang + 14);
      const isi = (rgb) => { const c = ctx.createLinearGradient(kepala - panjang, 0, kepala + 14, 0); c.addColorStop(0, rgb(0)); c.addColorStop(q, rgb(1)); c.addColorStop(1, rgb(0)); return c; };
      ctx.lineJoin = ctx.lineCap = "round";
      ctx.strokeStyle = isi((a) => this.rgba(warna, a * 0.2 * kuat)); ctx.lineWidth = 18; ctx.stroke(jalur[k]);
      ctx.strokeStyle = isi((a) => this.rgba(warna, a * 0.5 * kuat)); ctx.lineWidth = 8; ctx.stroke(jalur[k]);
      // Inti terang hanya di dekat kepala, supaya warna garis di belakangnya tetap utuh
      const inti = ctx.createLinearGradient(kepala - 46, 0, kepala + 10, 0);
      inti.addColorStop(0, "rgba(255,255,255,0)"); inti.addColorStop(0.8, `rgba(255,255,255,${0.9 * kuat})`); inti.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = inti; ctx.lineWidth = 2; ctx.stroke(jalur[k]);
    };

    this.adeganTren = this.tambah($("grafik-garis"), (t, dt) => {
      const g = Grafik.garis, ctx = siap(), a = g.chartArea;
      const main = Putar.aktif();
      if (!a || (this.diam() && !main)) return;
      susun(g);
      if (main) Putar.maju(dt);
      const pilih = g.data.datasets.findIndex((s) => s.label === pilihan.stasiun);
      ctx.save();
      ctx.beginPath(); ctx.rect(a.left, a.top - 6, a.width + 6, a.height + 6); ctx.clip();
      if (main) Putar.gambarLatar(ctx, g);
      const kepalaPutar = main ? Putar.x(g) : null;
      if (main) { ctx.beginPath(); ctx.rect(a.left, a.top - 6, kepalaPutar - a.left, a.height + 6); ctx.clip(); } // cahaya tidak mendahului penanda
      g.data.datasets.forEach((s, k) => {
        if (pilih >= 0 && k !== pilih) return;
        const warna = Data.d.warna[s.label];
        if (this.diam()) return;
        if (main) { aliran(ctx, g, k, kepalaPutar, Math.min(150, a.width * 0.2), 1, warna); return; }
        if (pilih >= 0) { ctx.strokeStyle = this.rgba(warna, 0.1 + 0.06 * Math.sin(t * 1.6)); ctx.lineWidth = 11; ctx.lineJoin = "round"; ctx.stroke(jalur[k]); }
        // Tiap stasiun berangkat bergantian. Kepala mulai dan berakhir di luar bidang, jadi putarannya tidak terlihat patah.
        const panjang = Math.max(110, a.width * 0.18), lama = pilih >= 0 ? 6 : 8;
        const p = (t / lama + (pilih >= 0 ? 0 : k * 0.2)) % 1, e = p * 0.6 + this.halus(p) * 0.4;
        aliran(ctx, g, k, a.left - 14 + e * (a.width + panjang + 14), panjang, 1, warna);
      });
      ctx.restore();
      if (main) Putar.gambarPenanda(ctx, g, t); else if (!(g.tooltip?.opacity > 0)) Jelajah.gambar(ctx, g, t, dt);
      this.bebaskanTooltip(ctx, g);
    }, () => Putar.aktif());
  },

  // Penanda bulat di titik data, dengan cincin yang berdenyut
  penanda(ctx, x, y, warna, t, alfa = 1, r = 5) {
    const d = this.diam() ? 0.3 : (t * 0.7) % 1;
    ctx.save(); ctx.globalAlpha = alfa;
    ctx.beginPath(); ctx.arc(x, y, r + 2 + d * 13, 0, 7); ctx.strokeStyle = this.rgba(warna, 0.55 * (1 - d)); ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r + 5, 0, 7); ctx.fillStyle = this.rgba(warna, 0.2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = warna; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
    ctx.restore();
  },
  // Kartu kecil bergaya sama dengan tooltip. Mencari sisi yang tidak menutupi label puncak.
  kartu(ctx, x, y, judul, isi, warna, area, hindari = [], alfa = 1) {
    ctx.save(); ctx.globalAlpha = alfa;
    const F = Chart.defaults.font.family, f1 = `700 13px ${F}`, f2 = `400 13px ${F}`;
    ctx.font = f1; let w = ctx.measureText(judul).width;
    ctx.font = f2; w = Math.max(w, isi ? ctx.measureText(isi).width + (warna ? 15 : 0) : 0) + 22;
    const h = isi ? 48 : 30;
    const muat = (px) => Math.max(area.left + 2, Math.min(area.right - w - 2, px)), muatY = (py) => Math.max(area.top + 2, Math.min(area.bottom - h - 2, py));
    const calon = [[x + 18, y - h / 2], [x - w - 18, y - h / 2], [x - w / 2, y + 18], [x - w / 2, y - h - 18]].map(([p, q]) => [muat(p), muatY(q)]);
    const kena = ([p, q]) => (p < x + 8 && p + w > x - 8 && q < y + 8 && q + h > y - 8) || hindari.some((b) => p < b.x + b.w && p + w > b.x && q < b.y + b.h && q + h > b.y);
    const [px, py] = calon.find((c) => !kena(c)) ?? calon[0];
    ctx.fillStyle = "#102a3c"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(px, py, w, h, 8) : ctx.rect(px, py, w, h); ctx.fill();
    ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.fillStyle = "#fff"; ctx.font = f1; ctx.fillText(judul, px + 11, py + 16);
    if (isi) {
      if (warna) { ctx.beginPath(); ctx.arc(px + 15.5, py + 33, 4.5, 0, 7); ctx.fillStyle = warna; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "#fff"; ctx.stroke(); }
      ctx.fillStyle = "#fff"; ctx.font = f2; ctx.fillText(isi, px + (warna ? 26 : 11), py + 33);
    }
    ctx.restore();
  },

  // ---------- Donat: cahaya berkeliling, kategori terbanyak berdenyut di tepi luar ----------
  donat() {
    const siap = this.lapisan($("grafik-pie"));
    this.tambah($("grafik-pie"), (t) => {
      const g = Grafik.pie, ctx = siap(), data = g.data.datasets[0].data, busur = g.getDatasetMeta(0).data;
      if (this.diam() || !busur.length || !data.some(Boolean)) return;
      const aktif = g.getActiveElements()[0]?.index, k = aktif ?? data.indexOf(Math.max(...data));
      const b = busur[k], warna = Data.d.warna_kategori[Data.d.kategori[k]], n = 0.5 + 0.5 * Math.sin(t * 1.8);
      ctx.beginPath(); ctx.arc(b.x, b.y, b.outerRadius + 3.5, b.startAngle + 0.03, b.endAngle - 0.03);
      ctx.strokeStyle = this.rgba(warna, 0.12 + 0.4 * n); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
      if (ctx.createConicGradient) {
        const c = ctx.createConicGradient((t * 0.75) % (2 * Math.PI), b.x, b.y);
        c.addColorStop(0, "rgba(255,255,255,0)"); c.addColorStop(0.16, "rgba(255,255,255,.42)"); c.addColorStop(0.19, "rgba(255,255,255,0)"); c.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = c;
        busur.forEach((s, i) => { if (!data[i]) return; ctx.beginPath(); ctx.arc(s.x, s.y, s.outerRadius, s.startAngle, s.endAngle); ctx.arc(s.x, s.y, s.innerRadius, s.endAngle, s.startAngle, true); ctx.fill(); });
      }
      this.bebaskanTooltip(ctx, g);
    });
  },

  // ---------- Batang tahunan: kilau menjalar dari pangkal ke ujung ----------
  batang() {
    const siap = this.lapisan($("grafik-batang"));
    this.tambah($("grafik-batang"), (t) => {
      const g = Grafik.batang, ctx = siap(), v = g.$nilai ?? [], el = g.getDatasetMeta(0).data, datar = g.options.indexAxis === "y";
      if (this.diam() || !el.length) return;
      const warna = pilihan.stasiun === SEMUA ? "#1d5a72" : Data.d.warna[pilihan.stasiun];
      const setara = (i) => v[i] !== null && (pilihan.stasiun !== SEMUA || Data.r.stasiun_tahun[i] === 5); // 2010–2012 belum lengkap
      const ada = v.map((_, i) => i).filter(setara), urut = [...ada].sort((a, b) => v[b] - v[a]);
      const n = 0.5 + 0.5 * Math.sin(t * 1.8);
      el.forEach((b, i) => {
        if (v[i] === null || !Number.isFinite(b.x + b.y)) return;
        const [x, y, w, h] = datar ? [b.base, b.y - b.height / 2, b.x - b.base, b.height] : [b.x - b.width / 2, b.y, b.width, b.base - b.y];
        if (w <= 0 || h <= 0) return;
        const pilih = pilihan.tahun === String(Data.tahun[i]), ekstrem = pilihan.tahun === SEMUA && (i === urut[0] || i === urut.at(-1));
        if (pilih || ekstrem) {
          ctx.strokeStyle = this.rgba(warna, 0.1 + 0.32 * n); ctx.lineWidth = 4; ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(x - 3.5, y - 3.5, w + 7, h + 7, 7) : ctx.rect(x - 3.5, y - 3.5, w + 7, h + 7); ctx.stroke();
        }
        if (pilihan.tahun !== SEMUA && !pilih) return;
        const p = (t / 5.5 - (pilihan.tahun === SEMUA ? i * 0.045 : 0) + 10) % 1, u = this.halus(p / 0.45), pita = 70;
        if (p > 0.45) return;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        const s = datar ? x - pita + u * (w + 2 * pita) : y + h + pita - u * (h + 2 * pita);
        const c = datar ? ctx.createLinearGradient(s - pita, 0, s, 0) : ctx.createLinearGradient(0, s + pita, 0, s);
        c.addColorStop(0, "rgba(255,255,255,0)"); c.addColorStop(0.75, "rgba(255,255,255,.4)"); c.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.restore();
      });
      this.bebaskanTooltip(ctx, g);
    });
  },

  // ---------- Sebar: titik masuk dari pojok nol, lalu sorotan menyusuri hari secara berurutan ----------
  sebar() {
    const siap = this.lapisan($("grafik-sebar"));
    let urut = 0;
    this.tambah($("grafik-sebar"), (t, dt) => {
      const g = Grafik.sebar, ctx = siap();
      if (!g) return;
      if (g.$buka < 1) { g.$buka = this.diam() ? 1 : Math.min(1, g.$buka + dt / 1000); g.draw(); return; }
      if (this.diam()) return;
      const el = g.getDatasetMeta(0).data, EKOR = 36;
      urut = (urut + dt * 0.06) % (el.length + EKOR);
      for (let k = 0; k < EKOR; k++) {
        const e = el[Math.floor(urut) - k];
        if (!e) continue;
        const a = (1 - k / EKOR) ** 1.5;
        ctx.beginPath(); ctx.arc(e.x, e.y, 6.5, 0, 7); ctx.fillStyle = `rgba(11,110,120,${0.16 * a})`; ctx.fill();
        ctx.beginPath(); ctx.arc(e.x, e.y, 2.8, 0, 7); ctx.fillStyle = `rgba(11,110,120,${0.95 * a})`; ctx.fill();
      }
      this.bebaskanTooltip(ctx, g);
    });
  },

  // Bingkai yang menyala sebentar pada satu sel. Warna sel tidak diubah karena warna itu berarti nilai.
  kilau(b, lama) {
    if (b.matches(":hover, :focus-visible, [aria-pressed=true]")) return;
    const mati = "0 0 0 0 rgba(11,110,120,0), inset 0 0 0 0 rgba(255,255,255,0)";
    b.animate([{ boxShadow: mati }, { boxShadow: "0 0 0 2px rgba(11,110,120,.8), inset 0 0 0 1.5px rgba(255,255,255,.9)", offset: 0.25 }, { boxShadow: mati }], { duration: lama, easing: "ease-out" });
  },
  // ---------- Kalender: sorotan berjalan dari bulan ke bulan, melewati sel tanpa data ----------
  kalender() {
    let i = 0, sisa = 0;
    this.tambah($("kalender-tabel"), (_, dt) => {
      if (this.diam() || (sisa -= dt) > 0) return;
      sisa = pilihan.tahun === SEMUA ? 95 : 260;
      const sel = [...$("kalender-tabel").querySelectorAll(pilihan.tahun === SEMUA ? "tbody button" : `tr[data-tahun="${pilihan.tahun}"] button`)].filter((b) => !b.classList.contains("pola-kosong"));
      if (sel.length) this.kilau(sel[i++ % sel.length], 1100);
    });
  },
  // ---------- Matriks: pasangan yang sama menyala bersamaan di kedua sisi diagonal ----------
  matriks() {
    const pasangan = Data.stasiun.flatMap((_, a) => Data.stasiun.slice(a + 1).map((_, b) => [a, a + 1 + b]));
    let n = 0, sisa = 0;
    this.tambah($("matriks"), (_, dt) => {
      if (this.diam() || (sisa -= dt) > 0) return;
      sisa = 850;
      const [a, b] = pasangan[n++ % pasangan.length];
      $("matriks").querySelectorAll(`[data-i="${a}"][data-j="${b}"], [data-i="${b}"][data-j="${a}"]`).forEach((s) => this.kilau(s, 1300));
    });
  },
};

// Penanda yang berkeliling sendiri di grafik tren: berhenti di bulan tertinggi tiap tahun (atau tiap bulan
// kalau satu tahun dipilih). Kartunya hanya muncul saat penanda berada tepat di titik data.
const Jelajah = {
  henti: [], n: 0, waktu: 0,
  atur(stasiun, tahun) {
    const d = Data.d, daftar = stasiun === SEMUA ? Data.stasiun : [stasiun];
    const calon = d.bulan.flatMap((b, i) => tahun !== SEMUA && b.slice(0, 4) !== tahun ? [] : daftar.filter((s) => d.bulanan[s][i] !== null).map((s) => ({ s, i, v: d.bulanan[s][i] })));
    const kunci = (c) => (tahun === SEMUA ? d.bulan[c.i].slice(0, 4) : c.i), juara = new Map();
    calon.forEach((c) => { const j = juara.get(kunci(c)); if (!j || c.v > j.v) juara.set(kunci(c), c); });
    this.henti = [...juara.values()]; this.n = 0; this.waktu = -1500;
    this.pindah = tahun === SEMUA ? 1300 : 600; this.diam = tahun === SEMUA ? 2300 : 1500;
  },
  gambar(ctx, g, t, dt) {
    if (!this.henti.length) return;
    this.waktu += dt;
    if (this.waktu < 0) return;
    if (this.waktu > this.pindah + this.diam) { this.waktu = 0; this.n = (this.n + 1) % this.henti.length; }
    const h = this.henti[this.n], lalu = this.n ? this.henti[this.n - 1] : null, k = Data.stasiun.indexOf(h.s), warna = Data.d.warna[h.s];
    const p = this.waktu / this.pindah, titik = Gerak.tren.titik;
    let q = h.i, alfa = 1;
    if (p < 1) { q = lalu ? lalu.i + (h.i - lalu.i) * Gerak.halus(p) : h.i; alfa = lalu && lalu.s === h.s ? 1 : Math.min(1, p * 5); }
    const i = Math.floor(q), f = q - i, data = Data.d.bulanan[h.s];
    if (data[i] == null || (f > 0.001 && data[i + 1] == null)) return; // jangan melintasi bulan tanpa data
    const A = titik(g, k, i), B = f > 0.001 ? titik(g, k, i + 1) : A, x = A.x + (B.x - A.x) * f, y = A.y + (B.y - A.y) * f;
    Gerak.penanda(ctx, x, y, warna, t, alfa);
    if (p < 1) return;
    const sisa = this.waktu - this.pindah, pudar = Math.min(1, sisa / 220, (this.diam - sisa) / 220);
    Gerak.kartu(ctx, x, y, Bantu.bulan(Data.d.bulan[h.i]), `${h.s}: ${satuDesimal.format(h.v)}`, warna, g.chartArea, g.$kotakPuncak, Math.max(0, pudar));
  },
};
