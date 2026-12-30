// Putar riwayat: penanda berjalan dari bulan ke bulan di grafik tren. Yang ditampilkan selalu rata-rata
// bulanan asli dari dataset. Bulan tanpa data cukup tetap dilewati dan disebut "tanpa data".
const Putar = {
  status: "siap",            // siap, main, jeda, selesai
  pos: 0, awal: 0, akhir: 0, laju: 1, idx: -1,
  IKON: {
    main: '<path d="M4.5 2.8v10.4L13 8z"/>', jeda: '<path d="M4 3h3v10H4zM9 3h3v10H9z"/>',
    ulang: '<path d="M8 2.6A5.4 5.4 0 1 0 13.4 8h-1.8A3.6 3.6 0 1 1 8 4.4v2.4L12 3.5 8 .2z"/>',
  },
  aktif() { return this.status !== "siap"; },

  siapkan() {
    $("putar-nilai").innerHTML = Data.stasiun.map((s) => `<li data-stasiun="${s}" style="--w:${Data.d.warna[s]}"><i></i><span>${s}</span><b></b></li>`).join("");
    $("putar-main").addEventListener("click", () => {
      if (this.status === "main") return this.ke("jeda");
      if (this.status !== "jeda") this.pos = this.awal;
      this.ke("main");
    });
    $("putar-ulang").addEventListener("click", () => { this.pos = this.awal; this.ke("main"); });
    $("putar-henti").addEventListener("click", () => { this.pos = this.awal; this.ke("siap"); $("putar-main").focus(); });
    $("putar-waktu").addEventListener("input", (e) => { this.pos = Number(e.target.value); this.ke(this.pos >= this.akhir ? "selesai" : "jeda"); });
    const tandai = Bantu.pilihanTunggal($("putar-laju"), [{ nilai: 0.5, label: "0,5x" }, { nilai: 1, label: "1x" }, { nilai: 2, label: "2x" }], (v) => { this.laju = Number(v); tandai(v); });
    tandai(1);
  },

  // Dipanggil setiap filter berubah: pemutaran kembali ke awal rentang yang baru
  atur(stasiun, tahun) {
    const d = Data.d, daftar = stasiun === SEMUA ? Data.stasiun : [stasiun];
    const ada = d.bulan.map((_, i) => i).filter((i) => (tahun === SEMUA || d.bulan[i].slice(0, 4) === tahun) && daftar.some((s) => d.bulanan[s][i] !== null));
    this.kosong = !ada.length;
    this.awal = this.pos = ada[0] ?? 0; this.akhir = ada.at(-1) ?? 0;
    this.stasiun = stasiun; this.tahun = tahun;
    this.lama = tahun === SEMUA ? 170 : 950; // milidetik per bulan pada 1x
    const w = $("putar-waktu"); w.min = this.awal; w.max = this.akhir;
    ["putar-main", "putar-waktu"].forEach((id) => { $(id).disabled = this.kosong; });
    this.sejajarkan(Grafik.garis);
    this.ke("siap");
  },

  ke(status) {
    this.status = status; this.idx = -1;
    const [ikon, teks] = { siap: ["main", "Putar riwayat"], main: ["jeda", "Jeda"], jeda: ["main", "Lanjutkan"], selesai: ["ulang", "Putar lagi"] }[status];
    $("putar-main").innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${this.IKON[ikon]}</svg><span>${teks}</span>`;
    $("putar-ulang").disabled = $("putar-henti").disabled = status === "siap";
    this.tulis();
    if (status === "siap") Gerak.adeganTren?.gambar(performance.now() / 1000, 0);
    Gerak.bangun();
  },

  maju(dt) {
    if (this.status === "main") {
      this.pos = Math.min(this.akhir, this.pos + (dt * this.laju) / this.lama);
      if (this.pos >= this.akhir) return this.ke("selesai");
    }
    this.tulis();
  },
  // Posisi di antara dua bulan hanya untuk gerakan penanda; angka selalu dari bulan yang sudah tercapai
  langkah() {
    const i = Math.floor(this.pos), f = this.pos - i, tahan = 0.6; // diam di titik data, lalu bergeser cepat
    return { i, f: Gerak.diam() ? 0 : Gerak.halus((f - tahan) / (1 - tahan)) };
  },
  bulanKini() { const { i, f } = this.langkah(); return f > 0.5 ? i + 1 : i; },
  x(g) { const { i, f } = this.langkah(); return g.scales.x.getPixelForValue(i + f); },
  sorot(i) { // stasiun terpilih, atau yang tertinggi pada bulan itu
    const b = Data.d.bulanan, ada = (this.stasiun === SEMUA ? Data.stasiun : [this.stasiun]).filter((s) => b[s][i] !== null);
    return ada.sort((p, q) => b[q][i] - b[p][i])[0];
  },

  tulis() {
    const w = $("putar-waktu"), siap = this.status === "siap", i = this.bulanKini();
    w.value = Math.round(this.pos);
    w.style.setProperty("--p", `${this.akhir > this.awal ? ((this.pos - this.awal) / (this.akhir - this.awal)) * 100 : 0}%`);
    if (i === this.idx) return;
    this.idx = i;
    const d = Data.d, s = this.sorot(i), bulan = Bantu.bulan(d.bulan[i]);
    $("putar-tanggal").innerHTML = this.kosong ? "Tidak ada bulan dengan data yang cukup."
      : siap ? `${Bantu.bulan(d.bulan[this.awal])} sampai ${Bantu.bulan(d.bulan[this.akhir])}` : `<strong>${bulan}</strong>${s ? "" : ", tanpa data"}`;
    w.setAttribute("aria-valuetext", s ? `${bulan}, ${s} ${satuDesimal.format(d.bulanan[s][i])}` : `${bulan}, tanpa data`);
    [...$("putar-nilai").children].forEach((li) => {
      const n = li.dataset.stasiun, v = d.bulanan[n][i];
      li.classList.toggle("redup", this.stasiun !== SEMUA && this.stasiun !== n);
      li.classList.toggle("unggul", !siap && n === s);
      li.lastElementChild.textContent = siap ? "" : v === null ? "–" : satuDesimal.format(v);
    });
  },

  // Bagian yang belum dilewati diredupkan
  gambarLatar(ctx, g) {
    const a = g.chartArea, x = this.x(g);
    if (this.status !== "selesai") { ctx.fillStyle = "rgba(246,249,250,.8)"; ctx.fillRect(x, a.top - 6, a.right - x + 6, a.height + 5); }
    ctx.strokeStyle = "rgba(16,42,60,.55)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, a.top); ctx.lineTo(x, a.bottom); ctx.stroke();
  },
  gambarPenanda(ctx, g, t) {
    const { i, f } = this.langkah(), d = Data.d, x = this.x(g), kini = this.bulanKini(), s = this.sorot(kini);
    let y = g.chartArea.top + 40;
    Data.stasiun.forEach((n, k) => {
      if (this.stasiun !== SEMUA && n !== this.stasiun) return;
      const v = d.bulanan[n];
      if (v[i] === null || (f > 0 && v[i + 1] == null)) return; // tidak ada titik di bulan kosong
      const A = Gerak.tren.titik(g, k, i), B = f > 0 ? Gerak.tren.titik(g, k, i + 1) : A, py = A.y + (B.y - A.y) * f;
      if (n === s) { y = py; Gerak.penanda(ctx, x, py, d.warna[n], t); }
      else { ctx.beginPath(); ctx.arc(x, py, 4, 0, 7); ctx.fillStyle = d.warna[n]; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#fff"; ctx.stroke(); }
    });
    Gerak.kartu(ctx, x, y, Bantu.bulan(d.bulan[kini]), s ? `${s}: ${satuDesimal.format(d.bulanan[s][kini])}` : "Tanpa data", s && d.warna[s], g.chartArea);
  },

  // Garis waktu disejajarkan dengan sumbu grafik di atasnya
  sejajarkan(g) {
    const x = g.scales.x, el = $("putar-waktu"), a = x.getPixelForValue(this.awal), b = x.getPixelForValue(this.akhir);
    const kiri = `${Math.round(a - 10)}px`, lebar = `${Math.round(Math.max(60, b - a + 20))}px`;
    if (el.style.marginLeft !== kiri) el.style.marginLeft = kiri;
    if (el.style.width !== lebar) el.style.width = lebar;
  },
};
