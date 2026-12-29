// Dashboard kualitas udara Jakarta. Data: data/ringkasan.json (dibuat notebook, Bagian 2.7)

const angka = new Intl.NumberFormat("id-ID");

function isiRingkasan(d) {
  document.getElementById("kpi-hari").textContent = angka.format(d.jumlah_valid);
  document.getElementById("kpi-buruk").textContent = angka.format(d.persen_buruk) + "%";
  document.getElementById("kpi-stasiun").textContent = d.stasiun.length;
}

function tandaiKosong(wadah) {
  const p = document.createElement("p");
  p.className = "kosong";
  p.textContent = "Visualisasi ini sedang dikerjakan.";
  wadah.replaceChildren(p);
}

// Tampilkan gambar/GIF/HTML dari folder aset/ kalau filenya sudah ada
async function pasangAset(figur) {
  const { aset, alt } = figur.dataset;
  const ada = await fetch(aset, { method: "HEAD" }).then((r) => r.ok, () => false);
  if (!ada) return tandaiKosong(figur);
  const el = document.createElement(aset.endsWith(".html") ? "iframe" : "img");
  if (el.tagName === "IFRAME") el.title = alt;
  else el.alt = alt;
  el.loading = "lazy";
  el.src = aset;
  figur.replaceChildren(el);
}

// ---------------------------------------------------------------------------
// Grafik Chart.js + filter (Naufal Rafif)
// Filter stasiun dan tahun berlaku untuk ketiga grafik dan tabel sekaligus.
// ---------------------------------------------------------------------------
const SEMUA = "semua";
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const desimal = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const grafik = {};

const el = (id) => document.getElementById(id);
const jumlah = (daftar) => daftar.reduce((a, b) => a + b, 0);
const namaBulan = (b) => BULAN[Number(b.slice(5)) - 1] + " " + b.slice(0, 4);

// "Semua tahun" hanya memakai tahun yang lengkap di KELIMA stasiun (d.tahun_lengkap), supaya setara dan sama dengan peta
function rataStasiun(d, stasiun, tahun) {
  if (tahun === SEMUA) return d.rata_tahun_lengkap[stasiun];
  return d.tahunan[stasiun][d.tahun.indexOf(Number(tahun))];
}

// Jumlah hari per kategori, dijumlahkan dari stasiun dan tahun yang dipilih
function hariKategori(d, daftarStasiun, tahun) {
  const total = d.kategori.map(() => 0);
  daftarStasiun.forEach((s) => {
    Object.entries(d.hari_kategori[s]).forEach(([t, hari]) => {
      if (tahun === SEMUA || t === tahun) hari.forEach((n, i) => { total[i] += n; });
    });
  });
  return total;
}

// Tulis pesan di atas kanvas kalau pilihan filter tidak punya data
function pesanKosong(id, teks) {
  const wadah = el(id).parentElement;
  wadah.querySelector(".kosong")?.remove();
  el(id).hidden = Boolean(teks);
  if (!teks) return;
  const p = document.createElement("p");
  p.className = "kosong";
  p.textContent = teks;
  wadah.append(p);
}

function siapkanGrafik(d) {
  Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';
  Chart.defaults.font.size = 13;
  Chart.defaults.color = "#52636e";
  Chart.defaults.maintainAspectRatio = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;
  const sumbuY = { beginAtZero: true, title: { display: true, text: "ISPU" }, grid: { color: "#e6ecf0" } };

  grafik.garis = new Chart(el("grafik-garis"), {
    type: "line",
    data: { labels: [], datasets: [] },
    options: {
      interaction: { mode: "index", intersect: false },
      scales: { y: sumbuY, x: { grid: { display: false }, ticks: { maxTicksLimit: 12, maxRotation: 0, autoSkipPadding: 18 } } },
      plugins: {
        legend: { position: "bottom", labels: { usePointStyle: true, pointStyle: "line" } },
        tooltip: {
          filter: (i) => i.dataset.label !== BATAS,
          callbacks: { label: (i) => ` ${i.dataset.label}: ${desimal.format(i.parsed.y)}` },
        },
      },
    },
  });

  grafik.batang = new Chart(el("grafik-batang"), {
    type: "bar",
    data: { labels: d.stasiun, datasets: [{ data: [], borderRadius: 4, maxBarThickness: 56 }] },
    options: {
      scales: { y: sumbuY, x: { grid: { display: false } } },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (i) => ` Rata-rata ISPU: ${desimal.format(i.parsed.y)}` } },
      },
    },
  });

  grafik.pie = new Chart(el("grafik-pie"), {
    type: "doughnut",
    data: { labels: [], datasets: [{ data: [], backgroundColor: d.kategori.map((k) => d.warna_kategori[k]), borderColor: "#fff", borderWidth: 2 }] },
    options: {
      cutout: "55%",
      plugins: {
        legend: { position: el("grafik-pie").parentElement.clientWidth < 420 ? "bottom" : "right", onClick: null },
        tooltip: { callbacks: { label: (i) => ` ${angka.format(i.parsed)} hari` } },
      },
    },
  });
}

const BATAS = "Batas Tidak Sehat (100)";

function perbaruiGaris(d, stasiun, tahun) {
  const posisi = d.bulan.map((b, i) => i).filter((i) => tahun === SEMUA || d.bulan[i].startsWith(tahun));
  const terpilih = stasiun === SEMUA ? d.stasiun : [stasiun];
  const g = grafik.garis;
  g.data.labels = posisi.map((i) => namaBulan(d.bulan[i]));
  g.data.datasets = terpilih.map((s) => ({
    label: s,
    data: posisi.map((i) => d.bulanan[s][i]),
    borderColor: d.warna[s],
    backgroundColor: d.warna[s],
    borderWidth: 2,
    pointRadius: tahun === SEMUA ? 0 : 4,
    pointHoverRadius: 5,
    spanGaps: false, // bulan kosong tampil sebagai jeda
  }));
  g.data.datasets.push({
    label: BATAS, data: posisi.map(() => 100), borderColor: "#666", borderDash: [6, 5], borderWidth: 1.5, pointRadius: 0, pointHoverRadius: 0,
  });
  g.update();
}

function perbaruiBatang(d, stasiun, tahun) {
  const nilai = d.stasiun.map((s) => rataStasiun(d, s, tahun));
  const adaNilai = nilai.some((n) => n !== null);
  pesanKosong("grafik-batang", adaNilai ? "" : `Rata-rata ${tahun} tidak dihitung karena datanya kurang dari 180 hari.`);
  const data = grafik.batang.data.datasets[0];
  data.data = nilai;
  // Stasiun lain dipudarkan, bukan dihapus, supaya tetap bisa dibandingkan
  data.backgroundColor = d.stasiun.map((s) => d.warna[s] + (stasiun === SEMUA || s === stasiun ? "" : "40"));
  grafik.batang.update();
}

function perbaruiPie(d, stasiun, tahun) {
  const hari = hariKategori(d, stasiun === SEMUA ? d.stasiun : [stasiun], tahun);
  const total = jumlah(hari);
  pesanKosong("grafik-pie", total ? "" : "Tidak ada data untuk pilihan ini.");
  const persen = (n) => (n > 0 && n / total < 0.0005 ? "< 0,1%" : desimal.format(total ? (n / total) * 100 : 0) + "%");
  grafik.pie.data.labels = d.kategori.map((k, i) => `${k} ${persen(hari[i])}`);
  grafik.pie.data.datasets[0].data = hari;
  grafik.pie.update();
}

function perbaruiTabel(d, stasiun, tahun) {
  const baris = (stasiun === SEMUA ? d.stasiun : [stasiun]).map((s) => {
    const hari = hariKategori(d, [s], tahun);
    const total = jumlah(hari);
    const rata = rataStasiun(d, s, tahun);
    const tr = document.createElement("tr");
    const isi = [
      s,
      rata === null ? "–" : desimal.format(rata),
      angka.format(total),
      total ? desimal.format((jumlah(hari.slice(2)) / total) * 100) + "%" : "–", // tiga kategori terakhir: ISPU > 100
    ];
    isi.forEach((teks, i) => {
      const sel = document.createElement(i ? "td" : "th");
      if (!i) sel.scope = "row";
      sel.textContent = teks;
      tr.append(sel);
    });
    return tr;
  });
  el("tabel-isi").replaceChildren(...baris);
}

function terapkanFilter(d) {
  const stasiun = el("filter-stasiun").value;
  const tahun = el("filter-tahun").value;
  const lengkap = d.tahun_lengkap;
  const tanpaRata = d.stasiun.filter((s) => rataStasiun(d, s, tahun) === null);
  let info = "";
  if (tahun === SEMUA) info = `Grafik batang hanya memakai ${lengkap.length} tahun yang datanya lengkap di semua stasiun (${lengkap[0]}–${lengkap.at(-1)}, tanpa 2022).`;
  else if (tahun === "2025") info = "Data 2025 hanya sampai Februari.";
  else if (tanpaRata.length) info = `Tanpa batang karena data ${tahun} kurang dari 180 hari: ${tanpaRata.join(", ")}.`;
  el("filter-info").textContent = info;
  perbaruiGaris(d, stasiun, tahun);
  perbaruiBatang(d, stasiun, tahun);
  perbaruiPie(d, stasiun, tahun);
  perbaruiTabel(d, stasiun, tahun);
}

function gambarGrafik(d) {
  d.stasiun.forEach((s) => el("filter-stasiun").add(new Option(s, s)));
  d.tahun.forEach((t) => {
    const ada = d.stasiun.some((s) => d.hari_kategori[s][t]);
    const pilihan = new Option(ada ? t : `${t} (tidak ada data)`, t);
    pilihan.disabled = !ada;
    el("filter-tahun").add(pilihan);
  });
  siapkanGrafik(d);
  ["filter-stasiun", "filter-tahun"].forEach((id) => el(id).addEventListener("change", () => terapkanFilter(d)));
  el("filter-reset").addEventListener("click", () => {
    el("filter-stasiun").value = SEMUA;
    el("filter-tahun").value = SEMUA;
    terapkanFilter(d);
  });
  terapkanFilter(d);
}

async function mulai() {
  document.querySelectorAll("[data-aset]").forEach(pasangAset);
  try {
    const r = await fetch("data/ringkasan.json");
    if (!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    isiRingkasan(d);
    gambarGrafik(d);
  } catch (e) {
    console.error(e);
    const g = document.getElementById("galat");
    g.textContent = "Data gagal dimuat. Buka lewat server (python -m http.server -d web), bukan klik dua kali index.html.";
    g.hidden = false;
  }
}

mulai();
