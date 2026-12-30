// Memuat data dan semua perhitungan. Tidak ada kode tampilan di file ini.
// ringkasan.json (Bagian 2.7) + rinci.json, peta.json, harian.json (Bagian 3.6) dibuat oleh notebook.
const SEMUA = "semua";

const Data = {
  async muat() {
    const ambil = async (nama) => {
      const r = await fetch(`data/${nama}.json`);
      if (!r.ok) throw new Error(`${nama}.json: HTTP ${r.status}`);
      return r.json();
    };
    [this.d, this.r, this.batas] = await Promise.all([ambil("ringkasan"), ambil("rinci"), ambil("peta")]);
    this.ambilHarian = () => (this._harian ??= ambil("harian").catch((e) => { this._harian = null; throw e; }));
  },

  get stasiun() { return this.d.stasiun; },
  get tahun() { return this.d.tahun; },
  adaData(tahun) { return this.stasiun.some((s) => this.d.hari_kategori[s][tahun]); },

  // Ringkasan untuk pilihan filter apa pun, dihitung dari hari valid
  ringkas(stasiun, tahun) {
    const daftarS = stasiun === SEMUA ? this.stasiun : [stasiun];
    const daftarT = tahun === SEMUA ? this.tahun : [Number(tahun)];
    const kategori = this.d.kategori.map(() => 0);
    let jumlah = 0, kalender = 0;
    const berdata = new Set();
    for (const s of daftarS) for (const t of daftarT) {
      kalender += this.r.kalender[t] ?? 0;
      const hari = this.d.hari_kategori[s][t];
      if (!hari) continue;
      berdata.add(s);
      hari.forEach((n, i) => { kategori[i] += n; });
      jumlah += this.r.jumlah_indeks[s][t];
    }
    const hari = kategori.reduce((a, b) => a + b, 0);
    const buruk = kategori[2] + kategori[3] + kategori[4]; // tiga kategori di atas 100
    return { hari, buruk, kategori, kalender, stasiun: berdata.size, rata: hari ? jumlah / hari : null };
  },

  // Rata-rata untuk membandingkan stasiun. "Semua tahun" = tahun yang lengkap di kelima stasiun.
  rataBanding(stasiun, tahun) {
    return tahun === SEMUA ? this.d.rata_tahun_lengkap[stasiun] : this.d.tahunan[stasiun][this.tahun.indexOf(Number(tahun))];
  },

  bulanan(stasiun) { return stasiun === SEMUA ? this.r.bulanan_semua : this.d.bulanan[stasiun]; },
  tahunan(stasiun) { return stasiun === SEMUA ? this.r.tahunan_semua : this.r.tahunan[stasiun]; },
  musiman(stasiun) { return stasiun === SEMUA ? this.r.musiman_semua : this.d.musiman[stasiun]; },

  puncakBulanan(stasiun, dari = 0, sampai = this.d.bulan.length - 1) {
    let hasil = null;
    this.d.bulanan[stasiun].forEach((v, i) => {
      if (i >= dari && i <= sampai && v !== null && (!hasil || v > hasil.nilai)) hasil = { stasiun, i, nilai: v };
    });
    return hasil;
  },

  // Perubahan antartahun yang boleh dibandingkan: tahunnya berurutan, stasiunnya lengkap,
  // dan tidak melewati perubahan metode ISPU (September 2020).
  perubahanTahunan(stasiun) {
    const v = this.tahunan(stasiun);
    const setara = (i) => v[i] !== null && (stasiun !== SEMUA || this.r.stasiun_tahun[i] === this.stasiun.length);
    return this.tahun.flatMap((t, i) =>
      i && setara(i) && setara(i - 1) && t !== 2020 && t !== 2021 ? [{ dari: this.tahun[i - 1], ke: t, i, selisih: v[i] - v[i - 1] }] : []);
  },

  cakupan(stasiun, tahun) {
    const hari = (this.d.hari_kategori[stasiun][tahun] ?? []).reduce((a, b) => a + b, 0);
    const setahun = (tahun % 4 === 0 ? 366 : 365);
    return { hari, porsi: hari / setahun };
  },
};
