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
// TODO Naufal Rafif: gambar 3 grafik Chart.js di sini.
//   d.bulan, d.bulanan[stasiun]   -> grafik garis  (null = data kosong, spanGaps: false)
//   d.tahun, d.tahunan[stasiun]   -> grafik batang (null = kurang dari 180 hari data)
//   d.hari_kategori[stasiun][tahun] -> grafik pie  (urutan sesuai d.kategori)
//   d.warna[stasiun], d.warna_kategori[kategori] -> warna tetap, jangan diganti
// Contoh: new Chart(document.getElementById("grafik-garis"), { type: "line", ... })
// Setelah satu grafik jadi, hapus id-nya dari BELUM_JADI.
// ---------------------------------------------------------------------------
const BELUM_JADI = ["grafik-garis", "grafik-batang", "grafik-pie"];

function gambarGrafik(d) {
  BELUM_JADI.forEach((id) => tandaiKosong(document.getElementById(id).parentElement));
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
