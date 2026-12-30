// Tampilan yang bukan Chart.js: KPI, peringkat, kategori, peta, kalender, matriks, cakupan, temuan.
const Panel = {
  namaTahun: (t) => (t === SEMUA ? "2010–2025" : t === "2025" ? "Januari–Februari 2025" : t),
  namaStasiun: (s) => (s === SEMUA ? "Semua stasiun" : s),

  // ---------- KPI ----------
  kpi(stasiun, tahun) {
    const k = Data.ringkas(stasiun, tahun), adaHari = k.hari > 0;
    $("kpi-judul").textContent = `${this.namaStasiun(stasiun)}, ${this.namaTahun(tahun)}`;
    Bantu.hitungKe($("kpi-rata"), k.rata, (v) => satuDesimal.format(v));
    Bantu.hitungKe($("kpi-buruk"), adaHari ? (k.buruk / k.hari) * 100 : null, (v) => satuDesimal.format(v) + "%");
    Bantu.hitungKe($("kpi-hari"), k.hari, (v) => bulatkan.format(v));
    Bantu.hitungKe($("kpi-stasiun"), k.stasiun, (v) => bulatkan.format(v));
    const kategori = adaHari && Data.d.kategori[[50, 100, 200, 300, Infinity].findIndex((b) => k.rata <= b)];
    $("kpi-rata-ket").textContent = adaHari ? `Rata-rata seluruh hari valid, masuk rentang ${kategori}. Skala penuh 0 sampai 300.` : "Tidak ada hari dengan data pada pilihan ini.";
    $("kpi-buruk-ket").textContent = adaHari ? `${bulatkan.format(k.buruk)} catatan berkategori Tidak Sehat atau lebih buruk` : "Tidak bisa dihitung";
    $("kpi-hari-ket").textContent = k.kalender ? `${Bantu.persen(k.hari, k.kalender)} dari ${bulatkan.format(k.kalender)} catatan. Satu catatan = satu stasiun, satu hari` : "";
    $("kpi-stasiun-ket").textContent = stasiun === SEMUA ? "dari 5 stasiun, satu di tiap kota administrasi" : `berada di ${Data.r.lokasi[stasiun].kota}`;
    $("kpi-penggaris").lastElementChild.style.setProperty("--x", `${Math.min(100, ((k.rata ?? 0) / 300) * 100)}%`);
    $("kpi-penggaris").lastElementChild.style.opacity = adaHari ? 1 : 0;
  },
  siapkanPenggaris() {
    const w = Data.d.warna_kategori, k = Data.d.kategori;
    $("kpi-penggaris").innerHTML = [50, 50, 100, 100].map((p, i) => `<i style="--p:${p};--w:${w[k[i]]}"></i>`).join("") + "<b></b>";
  },

  // ---------- Peringkat stasiun ----------
  siapkanPeringkat() {
    $("peringkat").innerHTML = Data.stasiun.map((s) => `
      <li data-stasiun="${s}" style="--w:${Data.d.warna[s]}">
        <div class="nama">${s}<span>${Data.r.lokasi[s].kota}</span></div>
        <div class="jalur"></div>
        <div class="rinci"></div>
      </li>`).join("");
  },
  peringkat(stasiun, tahun) {
    const wadah = $("peringkat");
    const baris = Data.stasiun.map((s) => ({ s, v: Data.rataBanding(s, tahun), k: Data.ringkas(s, tahun) })).sort((a, b) => (b.v ?? -1) - (a.v ?? -1));
    const ada = baris.filter((b) => b.v !== null), maks = Math.max(118, (ada[0]?.v ?? 0) * 1.22);
    const rendah = ada.at(-1);
    const seri = (b) => ada.filter((x) => satuDesimal.format(x.v) === satuDesimal.format(b.v)).length > 1;

    $("stasiun-judul").textContent = ada.length < 2 ? "Belum cukup data untuk membandingkan"
      : tahun === SEMUA ? "Pusat kota justru paling rendah"
      : seri(rendah) ? `Perbandingan stasiun pada ${tahun}` : `${rendah.s} paling rendah pada ${tahun}`;
    $("stasiun-ket").textContent = tahun === SEMUA
      ? "Rata-rata ISPU dari 11 tahun yang datanya lengkap di kelima stasiun (2013–2024 tanpa 2022), supaya perbandingannya setara. Garis putus-putus menandai batas Tidak Sehat, 100."
      : `Rata-rata ISPU tahun ${tahun}. Stasiun dengan data kurang dari 180 hari tidak dihitung. Garis putus-putus menandai batas Tidak Sehat, 100.`;

    // Baris yang berpindah urutan bergeser dari posisi lamanya
    const li = new Map([...wadah.children].map((el) => [el.dataset.stasiun, el]));
    const lama = new Map([...li].map(([s, el]) => [s, el.offsetTop]));
    baris.forEach(({ s, v, k }) => {
      const el = li.get(s), jalur = el.querySelector(".jalur");
      el.classList.toggle("redup", stasiun !== SEMUA && stasiun !== s);
      jalur.style.setProperty("--batas", `${(100 / maks) * 100}%`);
      if (v === null) {
        jalur.innerHTML = `<div class="hampa">${k.hari ? `Tidak dihitung, hanya ${bulatkan.format(k.hari)} hari data` : "Tidak ada data"}</div>`;
        el.dataset.tanda = "";
      } else {
        if (!jalur.querySelector(".batang")) { jalur.innerHTML = '<div class="batang"></div><div class="nilai"><span></span><em></em></div>'; void jalur.offsetWidth; }
        const tanda = ada.length < 2 ? "" : s === ada[0].s ? "Tertinggi" : s === rendah.s ? "Terendah" : "";
        jalur.querySelector(".batang").style.width = jalur.querySelector(".nilai").style.left = wadah._tampak ? `${(v / maks) * 100}%` : "0";
        Bantu.hitungKe(jalur.querySelector(".nilai span"), v, (x) => satuDesimal.format(x));
        jalur.querySelector("em").textContent = tanda;
        el.dataset.tanda = tanda;
      }
      el.querySelector(".rinci").innerHTML = k.hari
        ? `<b>${bulatkan.format(k.buruk)} hari</b> di atas 100 (${Bantu.persen(k.buruk, k.hari)})<br>dari ${bulatkan.format(k.hari)} hari berdata${tahun === SEMUA ? ", semua tahun" : ""}` : "Tidak ada hari berdata";
      wadah.append(el);
    });
    if (wadah._tampak) this.geserBaris(li, lama);
  },
  geserBaris(baris, lama) {
    if (!TANPA_GERAK.matches) for (const [s, el] of baris) {
      const geser = lama.get(s) - el.offsetTop;
      if (geser) el.animate([{ transform: `translateY(${geser}px)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.22,.7,.2,1)" });
    }
  },

  // ---------- Kategori ----------
  kategori(stasiun, tahun) {
    const d = Data.d, k = Data.ringkas(stasiun, tahun);
    Grafik.perbaruiPie(k.kategori);
    $("donat-tengah").innerHTML = !k.hari ? "<span>Tidak ada<br>data</span>" : `<span><b>${bulatkan.format(k.hari)}</b>${stasiun === SEMUA ? "catatan harian" : "hari berdata"}</span>`;
    const unggul = d.kategori[k.kategori.indexOf(Math.max(...k.kategori))], porsi = Math.max(...k.kategori) / (k.hari || 1);
    $("kategori-judul").textContent = !k.hari ? "Tidak ada data untuk pilihan ini" : `${porsi > 0.5 ? "Sebagian besar hari" : "Hari terbanyak"} berkategori ${unggul}`;
    const rentang = ["0–50", "51–100", "101–200", "201–300", "> 300"];
    $("kategori-tabel").innerHTML = d.kategori.map((n, i) => `
      <tr><th scope="row"><i class="kotak" style="--w:${d.warna_kategori[n]}"></i>${n}</th><td>${rentang[i]}</td>
      <td>${Bantu.persen(k.kategori[i], k.hari)}</td><td>${bulatkan.format(k.kategori[i])}</td></tr>`).join("");

    const wadah = $("tumpuk");
    if (!wadah.children.length) wadah.innerHTML = '<div class="tumpuk-baris tumpuk-kepala"><span></span><span></span><b>Di atas 100</b></div>' + Data.stasiun.map((s) => `<div class="tumpuk-baris" data-stasiun="${s}"><span>${s}</span><div class="tumpuk-bar" role="img"></div><b></b></div>`).join("");
    [...wadah.children].slice(1).forEach((el) => {
      const s = el.dataset.stasiun, r = Data.ringkas(s, tahun), bar = el.children[1];
      el.lastElementChild.textContent = r.hari ? Bantu.persen(r.buruk, r.hari) : "–";
      el.classList.toggle("redup", stasiun !== SEMUA && stasiun !== s);
      bar.setAttribute("aria-label", r.hari ? `${s}: ` + d.kategori.map((n, i) => `${n} ${Bantu.persen(r.kategori[i], r.hari)}`).join(", ") : `${s}: tidak ada data`);
      if (!r.hari) { bar.innerHTML = '<span class="hampa">Tidak ada data</span>'; return; }
      if (!bar.querySelector("i")) bar.innerHTML = d.kategori.map((n) => `<i style="--w:${d.warna_kategori[n]};--t:${Bantu.teksKategori[n]};--l:0%"></i>`).join("");
      const minimal = Grafik.sempit() ? 0.13 : 0.06, isi = r.kategori.filter(Boolean).length;
      r.kategori.forEach((n, i) => {
        const p = n / r.hari, seg = bar.children[i];
        seg.style.setProperty("--l", `calc((100% - ${(isi - 1) * 2}px) * ${p})`);
        seg.style.display = n ? "" : "none";
        seg.textContent = p >= minimal ? Bantu.persen(n, r.hari) : "";
        seg.title = `${d.kategori[i]}: ${bulatkan.format(n)} hari (${Bantu.persen(n, r.hari)})`;
      });
    });
  },

  // ---------- Peta ----------
  siapkanPeta(saatPilih) {
    const L = 680, semua = Data.batas.flatMap((b) => b.poligon.flat()), K = Math.cos((6.22 * Math.PI) / 180);
    const x0 = Math.min(...semua.map((p) => p[0])), x1 = Math.max(...semua.map((p) => p[0]));
    const y1 = Math.max(...semua.map((p) => p[1])), y0 = Math.min(...semua.map((p) => p[1]));
    const skala = (L - 20) / ((x1 - x0) * K), px = (lon) => 10 + (lon - x0) * K * skala, py = (lat) => 10 + (y1 - lat) * skala;
    const svg = $("peta-svg");
    svg.setAttribute("viewBox", `0 0 ${L} ${Math.ceil(20 + (y1 - y0) * skala)}`);
    svg.innerHTML = `<defs><pattern id="pola" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="8" height="8" fill="#dbe5e9"/><path d="M0 0h8" stroke="#9db1bb" stroke-width="3"/></pattern></defs>` +
      Data.batas.map((b) => {
        const l = Data.r.lokasi[b.stasiun], x = px(l.lon), y = py(l.lat);
        const jalur = b.poligon.map((p) => "M" + p.map(([a, c]) => `${px(a).toFixed(1)} ${py(c).toFixed(1)}`).join("L") + "Z").join("");
        return `<g class="kota-g" data-stasiun="${b.stasiun}" role="button" tabindex="0">
          <path class="kota" d="${jalur}"/><circle class="denyut" cx="${x}" cy="${y}" r="11" stroke="${Data.d.warna[b.stasiun]}"/><circle class="halo" cx="${x}" cy="${y}" r="26"/>
          <circle class="titik" cx="${x}" cy="${y}" r="9" fill="${Data.d.warna[b.stasiun]}"/></g>`;
      }).join("") + '<path id="peta-sorot"/>' +
      // Tulisan digambar paling atas supaya tidak tertutup kota sebelahnya
      Data.batas.map((b) => {
        const l = Data.r.lokasi[b.stasiun], x = px(l.lon), y = py(l.lat);
        return `<g class="kota-teks" data-teks="${b.stasiun}" aria-hidden="true"><text x="${x}" y="${y + 50}">${b.kota.replace("Jakarta ", "")}</text><text class="angka-peta" x="${x}" y="${y - 36}"></text></g>`;
      }).join("");
    svg.addEventListener("click", (e) => { const g = e.target.closest(".kota-g"); if (g) saatPilih(g.dataset.stasiun); });
    svg.addEventListener("keydown", (e) => {
      const g = e.target.closest(".kota-g");
      if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); saatPilih(g.dataset.stasiun); }
    });
    $("peta-skala").innerHTML = Bantu.legendaSkala();
  },
  peta(stasiun, tahun) {
    document.querySelectorAll(".kota-g").forEach((g) => {
      const s = g.dataset.stasiun, v = Data.rataBanding(s, tahun), pilih = s === stasiun;
      g.setAttribute("aria-pressed", pilih);
      g.setAttribute("aria-label", `${Data.r.lokasi[s].kota}, stasiun ${s}: ${v === null ? "data tidak cukup" : "rata-rata ISPU " + satuDesimal.format(v)}`);
      g.classList.toggle("kosong", v === null);
      g.querySelector(".kota").style.fill = v === null ? "url(#pola)" : Bantu.warnaRata(v).w;
      g.querySelector(".halo").setAttribute("r", pilih ? 34 : 24);
      g.querySelector(".titik").setAttribute("r", pilih ? 13 : 9);
      const angka = document.querySelector(`[data-teks="${s}"] .angka-peta`);
      angka.textContent = v === null ? "–" : satuDesimal.format(v);
    });
    $("peta-sorot").setAttribute("d", stasiun === SEMUA ? "" : document.querySelector(`.kota-g[data-stasiun="${stasiun}"] .kota`).getAttribute("d"));
    const periode = tahun === SEMUA ? "2013–2024 tanpa 2022" : this.namaTahun(tahun);
    let isi;
    if (stasiun === SEMUA) {
      const ada = Data.stasiun.map((s) => [s, Data.rataBanding(s, tahun)]).filter((x) => x[1] !== null).sort((a, b) => b[1] - a[1]);
      const baris = ([s, v]) => `<div><dt>${Data.r.lokasi[s].kota}</dt><dd>${satuDesimal.format(v)}</dd></div>`;
      isi = `<h3>Kelima kota</h3><p>Rata-rata ISPU, ${periode}</p>` + (ada.length ? `<dl>${ada.map(baris).join("")}</dl>` : "<p>Belum ada stasiun dengan minimal 180 hari data.</p>");
    } else {
      const k = Data.ringkas(stasiun, tahun), v = Data.rataBanding(stasiun, tahun);
      isi = `<h3 style="--w:${Data.d.warna[stasiun]}"><i></i>${stasiun}</h3><p>${Data.r.lokasi[stasiun].kota}</p><dl>
        <div><dt>Rata-rata ISPU<br>${periode}</dt><dd>${v === null ? "<small>Data tidak cukup</small>" : satuDesimal.format(v)}</dd></div>
        <div><dt>Hari di atas 100<br>${this.namaTahun(tahun)}</dt><dd>${k.hari ? `${bulatkan.format(k.buruk)} <small>(${Bantu.persen(k.buruk, k.hari)})</small>` : "–"}</dd></div>
        <div><dt>Hari berdata</dt><dd>${bulatkan.format(k.hari)}</dd></div>
        <div><dt>Bulan tertinggi</dt><dd>${this.bulanTertinggi(stasiun, tahun)}</dd></div></dl>`;
    }
    $("peta-rincian").innerHTML = `<div class="muncul">${isi}</div>`;
  },
  bulanTertinggi(stasiun, tahun) {
    const awal = tahun === SEMUA ? 0 : Data.d.bulan.indexOf(`${tahun}-01`);
    const p = Data.puncakBulanan(stasiun, awal, tahun === SEMUA ? undefined : awal + 11);
    return p ? `${satuDesimal.format(p.nilai)} <small>${Bantu.bulan(Data.d.bulan[p.i], true)}</small>` : "–";
  },

  // ---------- Kalender (tahun x bulan) ----------
  kalender(stasiun, tahun) {
    const v = Data.bulanan(stasiun), wadah = $("kalender-tabel");
    $("kalender-ket").textContent = (stasiun === SEMUA ? "Rata-rata dari stasiun yang punya data pada bulan itu. Tanda * berarti kurang dari lima stasiun." : `Rata-rata ISPU bulanan ${stasiun}.`) + " Pilih satu kotak untuk melihat rinciannya.";
    if (!wadah.firstChild) {
      wadah.innerHTML = `<table class="kalender-tabel"><caption class="sr">Rata-rata ISPU per bulan dan tahun</caption>
        <thead><tr><th scope="col"><span class="sr">Tahun</span></th>${NAMA_BULAN.map((b) => `<th scope="col"><abbr title="${b}" style="text-decoration:none">${Grafik.sempit() ? b[0] : b.slice(0, 3)}</abbr></th>`).join("")}</tr></thead>
        <tbody>${Data.tahun.map((t, y) => `<tr data-tahun="${t}"><th scope="row">${t}</th>${NAMA_BULAN.map((_, m) => `<td><button type="button" data-i="${y * 12 + m}" style="--n:${y + m}" tabindex="-1"></button></td>`).join("")}</tr>`).join("")}</tbody>
        <tfoot><tr><th scope="row">Rata</th>${NAMA_BULAN.map((_, m) => `<td><button type="button" data-m="${m}" tabindex="-1"></button></td>`).join("")}</tr></tfoot></table>`;
      const semua = [...wadah.querySelectorAll("button")];
      semua[0].tabIndex = 0;
      const pilih = (b) => { semua.forEach((x) => { x.setAttribute("aria-pressed", x === b); x.tabIndex = x === b ? 0 : -1; }); this._sel = b; this.bacaKalender(b); };
      wadah.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pilih(b); });
      wadah.addEventListener("pointerover", (e) => { const b = e.target.closest("button"); if (b && e.pointerType === "mouse") this.bacaKalender(b); });
      wadah.addEventListener("pointerleave", () => this.bacaKalender(this._sel));
      wadah.addEventListener("keydown", (e) => {
        const g = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 12, ArrowUp: -12 }[e.key], b = semua[semua.indexOf(document.activeElement) + g];
        if (!g) return;
        e.preventDefault();
        if (b) { b.focus(); pilih(b); }
      });
      $("kalender-skala").innerHTML = Bantu.legendaSkala();
    }
    this._stasiunKalender = stasiun;
    const isi = (b, n, nama) => {
      const w = n === null ? null : Bantu.warnaRata(n);
      b.className = w ? "" : "pola-kosong";
      b.style.setProperty("--w", w?.w ?? ""); b.style.setProperty("--t", w?.t ?? "");
      b.textContent = n === null ? "" : bulatkan.format(n);
      b.setAttribute("aria-label", `${nama}: ${n === null ? "data tidak cukup" : satuDesimal.format(n)}`);
    };
    wadah.querySelectorAll("tbody tr").forEach((tr) => {
      tr.classList.toggle("redup", tahun !== SEMUA && tr.dataset.tahun !== tahun);
      tr.querySelectorAll("button").forEach((b) => {
        const i = Number(b.dataset.i), kunci = Data.d.bulan[i];
        isi(b, v[i] ?? null, kunci ? Bantu.bulan(kunci) : `${NAMA_BULAN[i % 12]} ${tr.dataset.tahun}`);
        if (stasiun === SEMUA && v[i] != null && Data.r.stasiun_bulan[i] < 5) b.classList.add("sebagian");
      });
    });
    const musim = Data.musiman(stasiun);
    wadah.querySelectorAll("tfoot button").forEach((b, m) => isi(b, musim[m], `Rata-rata ${NAMA_BULAN[m]}, semua tahun`));
    // Pembuka: bulan terburuk pada pilihan ini, supaya informasinya tidak bergantung pada kursor
    const awal = tahun === SEMUA ? 0 : Data.tahun.indexOf(Number(tahun)) * 12, bidang = v.slice(awal, tahun === SEMUA ? undefined : awal + 12);
    const tinggi = Math.max(...bidang.filter((n) => n !== null));
    this._sel = Number.isFinite(tinggi) ? wadah.querySelector(`[data-i="${awal + bidang.indexOf(tinggi)}"]`) : null;
    wadah.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === this._sel));
    this.bacaKalender(this._sel, true);
  },
  bacaKalender(b, puncak) {
    const el = $("kalender-bacaan"), s = this._stasiunKalender;
    if (!b) { el.textContent = "Tidak ada bulan dengan data yang cukup pada pilihan ini."; return; }
    if (b.dataset.m) {
      const m = Number(b.dataset.m);
      el.innerHTML = `<strong>${NAMA_BULAN[m]}, semua tahun digabung: ${satuDesimal.format(Data.musiman(s)[m])}</strong><br>Rata-rata seluruh hari valid di bulan ${NAMA_BULAN[m]}.`;
      return;
    }
    const i = Number(b.dataset.i), v = Data.bulanan(s)[i], kunci = Data.d.bulan[i];
    const nama = kunci ? Bantu.bulan(kunci) : `${NAMA_BULAN[i % 12]} ${Data.tahun[Math.floor(i / 12)]}`;
    let ket;
    if (!kunci) ket = "Di luar rentang dataset, yang berakhir 28 Februari 2025.";
    else if (s === SEMUA) {
      const n = Data.r.stasiun_bulan[i];
      ket = n ? `Dari ${n} stasiun: ` + Data.stasiun.filter((x) => Data.d.bulanan[x][i] !== null).map((x) => `${x} ${satuDesimal.format(Data.d.bulanan[x][i])}`).join(", ") : "Tidak ada stasiun dengan minimal 15 hari data.";
    } else { const n = Data.r.hari_bulan[s][i]; ket = n ? `${n} hari berdata${v === null ? ", kurang dari batas 15 hari" : ""}.` : "Tidak ada hari berdata."; }
    el.innerHTML = `<strong>${nama}: ${v == null ? "tidak dihitung" : satuDesimal.format(v)}</strong>${puncak ? " (tertinggi pada pilihan ini)" : ""}<br>${ket}`;
  },

  // ---------- Hubungan antarstasiun ----------
  warnaKorelasi(r) { // satu warna, makin gelap makin mirip
    const daftar = [[0.45, "#d6e9ea", "#102a3c"], [0.55, "#a5d0d3", "#102a3c"], [0.65, "#63a9ae", "#102a3c"], [0.75, "#1f7d86", "#fff"], [2, "#0a4f58", "#fff"]];
    return daftar.find((x) => r < x[0]);
  },
  matriks(periode, pasangan, stasiun) {
    const k = Data.r.korelasi[periode], S = Data.stasiun, wadah = $("matriks");
    if (!wadah.firstChild) wadah.innerHTML = `<table class="matriks"><caption class="sr">Korelasi ISPU harian antarstasiun</caption>
      <thead><tr><td></td>${S.map((s) => `<th scope="col">${s}</th>`).join("")}</tr></thead>
      <tbody>${S.map((a, i) => `<tr><th scope="row">${a}</th>${S.map((_, j) => (i === j ? '<td><span class="diri" aria-label="stasiun yang sama">–</span></td>' : `<td><button type="button" data-i="${i}" data-j="${j}"></button></td>`)).join("")}</tr>`).join("")}</tbody></table>`;
    wadah.querySelectorAll("button").forEach((b) => {
      const i = Number(b.dataset.i), j = Number(b.dataset.j), r = k.r[i][j], [, w, t] = this.warnaKorelasi(r);
      b.style.setProperty("--w", w); b.style.setProperty("--t", t);
      b.textContent = duaDesimal.format(r);
      b.setAttribute("aria-label", `${S[i]} dan ${S[j]}: korelasi ${duaDesimal.format(r)} dari ${bulatkan.format(k.n[i][j])} hari`);
      b.setAttribute("aria-pressed", pasangan[0] === i && pasangan[1] === j);
    });
  },
  sebar(periode, [i, j]) {
    const k = Data.r.korelasi[periode], S = Data.stasiun, r = k.r[i][j];
    $("sebar-judul").textContent = `${S[i]} dan ${S[j]}`;
    const kuat = r >= 0.7 ? "sangat mirip" : r >= 0.5 ? "cukup mirip" : "agak mirip";
    $("sebar-ket").textContent = `Korelasi ${duaDesimal.format(r)}, naik-turunnya ${kuat}. Tiap titik adalah satu dari ${bulatkan.format(k.n[i][j])} hari saat kedua stasiun punya data.`;
    Grafik.perbaruiSebar(S[i], S[j], periode).catch(() => { $("sebar-ket").textContent = "Data harian gagal dimuat. Muat ulang halaman untuk mencoba lagi."; });
  },

  WARNA_POLUTAN: { "PM2.5": ["#7b3f7e", "#fff"], PM10: ["#d9826f", "#102a3c"], O3: ["#1379a8", "#fff"], Lainnya: ["#a9b8bf", "#102a3c"] },
  polutan(periode) {
    const P = Data.d.polutan, kelompok = Object.keys(this.WARNA_POLUTAN);
    const masuk = (t) => periode === SEMUA || (periode === "2010-2020" ? t <= 2020 : t >= 2021);
    const hitung = (s) => {
      const h = Object.fromEntries(kelompok.map((k) => [k, 0]));
      for (const [t, n] of Object.entries(Data.r.kritis_buruk[s])) if (masuk(Number(t))) n.forEach((x, i) => { h[P[i] in h ? P[i] : "Lainnya"] += x; });
      return h;
    };
    const baris = Data.stasiun.map((s) => ({ s, h: hitung(s) })).map((b) => ({ ...b, n: Object.values(b.h).reduce((a, c) => a + c, 0) })).sort((a, b) => b.n - a.n);
    const maks = Math.max(...baris.map((b) => b.n)), W = this.WARNA_POLUTAN;
    const wadah = $("polutan");
    if (!wadah.children.length) wadah.innerHTML = `<div class="polutan-kunci">${kelompok.map((k) => `<span><i class="kotak" style="--w:${W[k][0]}"></i>${k === "Lainnya" ? "Lainnya (SO2, CO, NO2)" : k}</span>`).join("")}</div>` +
      baris.map(({ s }) => `<div class="tumpuk-baris" data-stasiun="${s}"><span>${s}</span><div class="tumpuk-bar" role="img">${kelompok.map((k) => `<i style="--w:${W[k][0]};--t:${W[k][1]};--l:0%"></i>`).join("")}<span class="jumlah"></span></div></div>`).join("");
    // Baris dan potongannya dipertahankan, jadi lebar dan urutannya bergeser halus ke nilai baru
    const el = new Map([...wadah.querySelectorAll(".tumpuk-baris")].map((x) => [x.dataset.stasiun, x])), lama = new Map([...el].map(([s, x]) => [s, x.offsetTop]));
    baris.forEach(({ s, h, n }) => {
      const x = el.get(s), bar = x.children[1];
      bar.setAttribute("aria-label", `${s}: ${kelompok.map((k) => `${k} ${h[k]} hari`).join(", ")}`);
      kelompok.forEach((k, i) => {
        const seg = bar.children[i];
        seg.style.setProperty("--l", `${(h[k] / maks) * 88}%`);
        seg.style.display = h[k] ? "" : "none";
        seg.title = `${k}: ${h[k]} hari`;
        seg.textContent = h[k] / maks > (Grafik.sempit() ? 0.12 : 0.05) ? bulatkan.format(h[k]) : "";
      });
      bar.lastElementChild.textContent = bulatkan.format(n);
      wadah.append(x);
    });
    this.geserBaris(el, lama);
  },

  // ---------- Tahunan ----------
  tahunan(stasiun, tahun) {
    Grafik.perbaruiBatang(stasiun, tahun);
    $("tahunan-judul").textContent = stasiun === SEMUA ? "Dari tahun ke tahun, rata-rata kelima stasiun" : `Dari tahun ke tahun di ${stasiun}`;
    $("tahunan-ket").textContent = stasiun === SEMUA
      ? "Batang pudar (2010–2012) belum mencakup kelima stasiun, jadi tidak setara dengan tahun lain. Garis putus-putus menandai batas Tidak Sehat, 100."
      : "Tahun dengan data kurang dari 180 hari diberi arsiran, bukan batang. Garis putus-putus menandai batas Tidak Sehat, 100.";
    const p = Data.perubahanTahunan(stasiun).sort((a, b) => b.selisih - a.selisih), naik = p[0], turun = p.at(-1);
    const kartu = (judul, x) => `<div><b>${judul}</b><strong>${Bantu.selisih(x.selisih)}</strong><p>poin ISPU, dari ${x.dari} ke ${x.ke}</p></div>`;
    $("perubahan").innerHTML = (naik?.selisih > 0 ? kartu("Kenaikan terbesar", naik) : "") + (turun?.selisih < 0 ? kartu("Penurunan terbesar", turun) : "") +
      "<p>Hanya tahun yang berurutan dan datanya setara. Perubahan 2019–2020 dan 2020–2021 tidak dibandingkan karena PM2.5 mulai dihitung pada September 2020.</p>";
    // Cakupan
    const T = Data.tahun, pendek = Grafik.sempit();
    $("cakupan").innerHTML = `<table><caption class="sr">Persentase hari berdata per stasiun dan tahun</caption><thead><tr><th scope="col"><span class="sr">Stasiun</span></th>${T.map((t) => `<th scope="col">${pendek ? `<abbr title="${t}" style="text-decoration:none">${String(t).slice(2)}</abbr>` : t}</th>`).join("")}</tr></thead><tbody>` +
      Data.stasiun.map((s) => `<tr class="${stasiun !== SEMUA && stasiun !== s ? "redup" : ""}"><th scope="row">${s}</th>${T.map((t) => {
        const { hari, porsi } = Data.cakupan(s, t), ket = `${s} ${t}: ${hari} hari berdata`;
        if (hari < 180) return `<td class="kurang" title="${ket}"><span>${hari ? bulatkan.format(porsi * 100) + "%" : ""}</span><span class="sr">${hari ? "" : "tidak ada data"}</span></td>`;
        const gelap = porsi >= 0.95 ? ["#0b6e78", "#fff"] : porsi >= 0.8 ? ["#4b9aa2", "#06232a"] : ["#a9d0d3", "#102a3c"];
        return `<td style="--w:${gelap[0]};--t:${gelap[1]}" title="${ket}">${bulatkan.format(porsi * 100)}%</td>`;
      }).join("")}</tr>`).join("") + "</tbody></table>";
  },

  // ---------- Temuan: semuanya dihitung dari data ----------
  temuan(saatLihat) {
    const d = Data.d, S = Data.stasiun, total = Data.ringkas(SEMUA, SEMUA);
    const urut = S.map((s) => [s, d.rata_tahun_lengkap[s]]).sort((a, b) => b[1] - a[1]);
    const puncak = S.map((s) => Data.puncakBulanan(s)).sort((a, b) => b.nilai - a.nilai)[0];
    const musim = Data.musiman(SEMUA), buruk = musim.indexOf(Math.max(...musim)), baik = musim.indexOf(Math.min(...musim));
    const lengkap = Data.tahun.map((t) => { const k = Data.ringkas(SEMUA, t); return [t, k.hari, k.hari / (5 * (t % 4 ? 365 : 366))]; }).sort((a, b) => b[2] - a[2]);
    const sering = S.map((s) => [s, Data.ringkas(s, SEMUA)]).sort((a, b) => b[1].buruk / b[1].hari - a[1].buruk / a[1].hari)[0];
    const daftar = [
      ["Stasiun mana yang rata-ratanya tertinggi?", `${urut[0][0]}, ${satuDesimal.format(urut[0][1])}`,
        `Selisihnya tipis dengan ${urut[1][0]} (${satuDesimal.format(urut[1][1])}). ${urut.at(-1)[0]} terendah, ${satuDesimal.format(urut.at(-1)[1])}. Dihitung dari ${d.tahun_lengkap.length} tahun yang lengkap di kelima stasiun.`, "stasiun", {}],
      ["Kapan rata-rata bulanan tertinggi?", `${Bantu.bulan(d.bulan[puncak.i])} di ${puncak.stasiun}, ${satuDesimal.format(puncak.nilai)}`,
        "Nilai setinggi ini bisa saja karena masalah alat, dan dataset ini tidak bisa memastikannya. Dihitung dari bulan dengan minimal 15 hari data.", "tren", { stasiun: puncak.stasiun, tahun: d.bulan[puncak.i].slice(0, 4) }],
      ["Seberapa sering ISPU melewati 100?", `${Bantu.persen(total.buruk, total.hari)} catatan harian`,
        `${bulatkan.format(total.buruk)} dari ${bulatkan.format(total.hari)} catatan valid. Paling sering di ${sering[0]}, ${Bantu.persen(sering[1].buruk, sering[1].hari)} dari hari berdatanya.`, "kategori", {}],
      ["Bulan apa yang biasanya terburuk?", `${NAMA_BULAN[buruk]}, rata-rata ${satuDesimal.format(musim[buruk])}`,
        `${NAMA_BULAN[baik]} paling rendah, ${satuDesimal.format(musim[baik])}. Rata-rata semua hari valid di kelima stasiun. Penyebabnya tidak bisa dibuktikan karena dataset tidak memuat data cuaca.`, "kalender", {}],
      ["Tahun mana yang datanya paling lengkap?", lengkap[0][1] / 1 && `${lengkap[0][0]}, ${Bantu.persen(lengkap[0][2], 1)} hari terisi`,
        `Disusul ${lengkap[1][0]} (${Bantu.persen(lengkap[1][2], 1)}) dan ${lengkap[2][0]} (${Bantu.persen(lengkap[2][2], 1)}). Persentase hari yang terisi dari lima stasiun dalam setahun penuh.`, "tahunan", {}],
    ];
    const wadah = $("daftar-temuan");
    wadah.innerHTML = daftar.map(([tanya, jawab, ket], i) => `<article class="temuan"><h3>${tanya}</h3><p><b>${jawab}</b>${ket}</p><button type="button" data-n="${i}" aria-label="Lihat grafik untuk: ${tanya}">Lihat grafik</button></article>`).join("");
    wadah.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) saatLihat(daftar[b.dataset.n][3], daftar[b.dataset.n][4]); });
  },

  kunciKategori() {
    const d = Data.d, r = ["0–50", "51–100", "101–200", "201–300", "> 300"];
    $("kategori-kunci").innerHTML = d.kategori.map((k, i) => `<li><i style="--w:${d.warna_kategori[k]};--t:${Bantu.teksKategori[k]}">${r[i]}</i>${k}</li>`).join("");
  },
};
