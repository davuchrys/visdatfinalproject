// Dashboard kualitas udara Jakarta: menyimpan pilihan filter dan memperbarui tampilan.
// Perhitungan ada di js/data.js, grafik di js/grafik.js, tampilan lain di js/panel.js, hero di js/hero.js.
const pilihan = { stasiun: SEMUA, tahun: SEMUA, periode: SEMUA, pasangan: [0, 3] };
let tandaiStasiun, tandaiPeriode;

function terapkanFilter() {
  const { stasiun, tahun } = pilihan;
  tandaiStasiun(stasiun);
  $("filter-stasiun").value = stasiun;
  $("filter-tahun").value = tahun;
  $("filter-reset").disabled = stasiun === SEMUA && tahun === SEMUA;
  const aktif = [...$("filter-tahun").options].filter((o) => !o.disabled), n = aktif.findIndex((o) => o.value === tahun);
  $("tahun-mundur").disabled = n <= 0;
  $("tahun-maju").disabled = n === aktif.length - 1;

  const tanpaRata = tahun === SEMUA ? [] : Data.stasiun.filter((s) => Data.rataBanding(s, tahun) === null);
  $("filter-info").textContent = tahun === SEMUA ? "Tahun 2022 kosong, dan 2025 hanya sampai Februari."
    : tahun === "2025" ? "Data 2025 hanya sampai Februari, jadi rata-rata tahunannya tidak dihitung."
    : tanpaRata.length ? `Data ${tahun} kurang dari 180 hari di ${Bantu.gabung(tanpaRata)}, jadi rata-rata tahunannya tidak dihitung.` : "";

  Panel.kpi(stasiun, tahun);
  const puncak = Grafik.perbaruiGaris(stasiun, tahun)[0];
  Putar.atur(stasiun, tahun);
  Jelajah.atur(stasiun, tahun);
  $("tren-judul").textContent = stasiun === SEMUA && tahun === SEMUA ? "Lonjakan polusi berganti stasiun" : `Tren bulanan ${stasiun === SEMUA ? "kelima stasiun" : stasiun}, ${Panel.namaTahun(tahun)}`;
  $("tren-bacaan").innerHTML = puncak
    ? `Rata-rata bulanan tertinggi pada pilihan ini: <strong>${satuDesimal.format(puncak.nilai)} di ${puncak.stasiun}, ${Bantu.bulan(Data.d.bulan[puncak.i])}</strong>.` : "Tidak ada bulan dengan minimal 15 hari data pada pilihan ini.";
  Panel.peringkat(stasiun, tahun);
  Panel.kategori(stasiun, tahun);
  Panel.peta(stasiun, tahun);
  Panel.kalender(stasiun, tahun);
  Panel.tahunan(stasiun, tahun);
}

function ubah(baru) { Object.assign(pilihan, baru); terapkanFilter(); }

function siapkanFilter() {
  tandaiStasiun = Bantu.pilihanTunggal($("pil-stasiun"), [{ nilai: SEMUA, label: "Semua stasiun" }, ...Data.stasiun.map((s) => ({ nilai: s, label: s, warna: Data.d.warna[s] }))], (s) => ubah({ stasiun: s }));
  $("filter-stasiun").add(new Option("Semua stasiun", SEMUA));
  Data.stasiun.forEach((s) => $("filter-stasiun").add(new Option(s, s)));
  $("filter-tahun").add(new Option("Semua tahun", SEMUA));
  Data.tahun.forEach((t) => {
    const ada = Data.adaData(t), o = new Option(ada ? t : `${t} (tanpa data)`, t);
    o.disabled = !ada;
    $("filter-tahun").add(o);
  });
  $("filter-stasiun").addEventListener("change", (e) => ubah({ stasiun: e.target.value }));
  $("filter-tahun").addEventListener("change", (e) => ubah({ tahun: e.target.value }));
  $("filter-reset").addEventListener("click", () => ubah({ stasiun: SEMUA, tahun: SEMUA }));
  const geser = (arah) => () => {
    const aktif = [...$("filter-tahun").options].filter((o) => !o.disabled), o = aktif[aktif.findIndex((x) => x.value === pilihan.tahun) + arah];
    if (o) ubah({ tahun: o.value });
  };
  $("tahun-mundur").addEventListener("click", geser(-1));
  $("tahun-maju").addEventListener("click", geser(1));
}

function perbaruiHubungan() {
  tandaiPeriode(pilihan.periode);
  Panel.matriks(pilihan.periode, pilihan.pasangan);
  Panel.sebar(pilihan.periode, pilihan.pasangan);
  Panel.polutan(pilihan.periode);
}
function siapkanHubungan() {
  tandaiPeriode = Bantu.pilihanTunggal($("pilih-periode"), [{ nilai: SEMUA, label: "Semua tahun" }, { nilai: "2010-2020", label: "2010–2020" }, { nilai: "2021-2025", label: "2021–2025" }], (p) => { pilihan.periode = p; perbaruiHubungan(); });
  $("matriks").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) { pilihan.pasangan = [Number(b.dataset.i), Number(b.dataset.j)]; perbaruiHubungan(); }
  });
  tandaiPeriode(pilihan.periode);
  Panel.matriks(pilihan.periode, pilihan.pasangan);
  Panel.polutan(pilihan.periode);
  Bantu.saatTampak($("hubungan"), perbaruiHubungan, 0); // data harian baru dimuat saat diperlukan
}

// Hasil asli notebook. File yang belum ada diberi keterangan, bukan gambar rusak.
const GALERI = [
  { nilai: "aset/animasi_plotly.html", label: "Animasi tahunan", alt: "Animasi rata-rata ISPU tahunan per stasiun" },
  { nilai: "aset/bokeh.html", label: "Grafik Bokeh", alt: "Grafik interaktif ISPU bulanan" },
  { nilai: "aset/02_wordcloud.png", label: "WordCloud", alt: "WordCloud stasiun, polutan, dan bulan pada hari tidak sehat" },
  { nilai: "aset/03_peta_ispu.png", label: "Peta ISPU", alt: "Peta rata-rata ISPU per kota administrasi Jakarta" },
  { nilai: "aset/04_jaringan_korelasi.png", label: "Jaringan stasiun", alt: "Jaringan korelasi ISPU antarstasiun" },
  { nilai: "aset/05_jaringan_bipartite.png", label: "Jaringan polutan", alt: "Jaringan stasiun dan polutan kritis" },
];
function siapkanGaleri() {
  const wadah = $("galeri-isi");
  const buka = async (aset) => {
    tandai(aset);
    wadah.dataset.aset = aset;
    wadah.innerHTML = '<p class="memuat">Memuat…</p>';
    const { alt } = GALERI.find((g) => g.nilai === aset);
    const ada = await fetch(aset, { method: "HEAD" }).then((r) => r.ok, () => false);
    if (wadah.dataset.aset !== aset) return;
    if (!ada) { wadah.innerHTML = '<p class="memuat">File visualisasi ini belum tersedia.</p>'; return; }
    const el = document.createElement(aset.endsWith(".html") ? "iframe" : "img");
    if (el.tagName === "IFRAME") el.title = alt; else el.alt = alt;
    el.src = aset;
    el.className = "muncul";
    wadah.setAttribute("aria-label", alt);
    wadah.replaceChildren(el);
  };
  const tandai = Bantu.pilihanTunggal($("galeri-tab"), GALERI, buka, "aria-selected", "tab");
  tandai(GALERI[0].nilai);
  Bantu.saatTampak($("galeri"), () => buka(GALERI[0].nilai), 0);
}

function siapkanGulir() {
  document.querySelectorAll("[data-gambar]").forEach((el) => Bantu.saatTampak(el, () => {
    el.classList.add("tampak");
    setTimeout(() => el.classList.add("selesai"), 1800); // grafik pasti terlihat walau animasinya tertahan browser
  }, 0));
  // Donat dan batang baru tumbuh saat terlihat, bukan saat halaman dimuat
  document.querySelectorAll("[data-masuk]").forEach((el) => Bantu.saatTampak(el, () => {
    el.classList.add("tampak");
    Grafik.masuk(el.dataset.masuk);
  }, 0.25));
  Bantu.saatTampak($("kalender-tabel"), () => {
    $("kalender-tabel").classList.add("tampak");
    setTimeout(() => $("kalender-tabel").classList.add("selesai"), 1400);
  }, 0.1);
  // Baris tabel kategori dan potongan donat saling menyorot
  const tabel = $("kategori-tabel"), sorot = (i) => { Grafik.pie.setActiveElements(i < 0 ? [] : [{ datasetIndex: 0, index: i }]); Grafik.pie.update("active"); };
  tabel.addEventListener("pointerover", (e) => sorot([...tabel.children].indexOf(e.target.closest("tr"))));
  tabel.addEventListener("pointerleave", () => sorot(-1));
  Bantu.saatTampak($("peringkat"), () => { $("peringkat")._tampak = true; Panel.peringkat(pilihan.stasiun, pilihan.tahun); });
  Bantu.saatTampak($("kpi-judul"), () => {
    const k = Data.ringkas(pilihan.stasiun, pilihan.tahun);
    if (!k.hari) return;
    Bantu.hitungKe($("kpi-rata"), k.rata, (v) => satuDesimal.format(v), 0);
    Bantu.hitungKe($("kpi-hari"), k.hari, (v) => bulatkan.format(v), 0);
    Bantu.hitungKe($("kpi-buruk"), (k.buruk / k.hari) * 100, (v) => satuDesimal.format(v) + "%", 0);
  });
  // Tandai bagian yang sedang dibaca di navigasi
  const tautan = new Map([...document.querySelectorAll(".nav-tautan a")].map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((e) => e.forEach((x) => {
    if (x.isIntersecting) tautan.forEach((a, id) => (id === x.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  }), { rootMargin: "-35% 0px -60%" });
  tautan.forEach((_, id) => io.observe($(id)));
  new IntersectionObserver((e) => document.querySelector(".nav").classList.toggle("lepas", !e[0].isIntersecting), { rootMargin: "-60px 0px 0px" }).observe($("atas"));
}

async function mulai() {
  try {
    await Data.muat();
    if (typeof Chart === "undefined") throw new Error("Chart.js tidak termuat");
    Hero.mulai();
    Panel.siapkanPenggaris();
    Panel.siapkanPeringkat();
    Panel.siapkanPeta((s) => ubah({ stasiun: pilihan.stasiun === s ? SEMUA : s }));
    Panel.kunciKategori();
    Grafik.siapkan();
    Putar.siapkan();
    siapkanFilter();
    siapkanHubungan();
    siapkanGaleri();
    terapkanFilter();
    Panel.temuan((bagian, p) => { ubah({ stasiun: SEMUA, tahun: SEMUA, ...p }); $(bagian).scrollIntoView(); });
    siapkanGulir();
    Gerak.siapkan();
    // Tata letak HP dan desktop berbeda pada beberapa grafik
    matchMedia("(max-width: 759px)").addEventListener("change", () => { $("kalender-tabel").replaceChildren(); terapkanFilter(); Panel.polutan(pilihan.periode); });
  } catch (e) {
    console.error(e);
    document.documentElement.classList.remove("js");
    $("jelajah").hidden = $("temuan").hidden = $("galeri").hidden = true;
    $("galat").textContent = location.protocol === "file:"
      ? "Data tidak bisa dibaca kalau halaman dibuka dengan klik dua kali. Jalankan: python -m http.server 8000 -d web, lalu buka http://localhost:8000."
      : "Data gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.";
    $("galat").hidden = false;
  }
}

mulai();
