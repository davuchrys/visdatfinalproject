"""Unduh data mentah: ISPU 5 stasiun + batas 5 kota administrasi DKI Jakarta.

Jalankan dari folder utama proyek:  python data/download_data.py

Sumber asli ISPU : Satu Data Jakarta (Dinas Lingkungan Hidup DKI Jakarta), via Kaggle senadu34
                   https://www.kaggle.com/datasets/senadu34/air-quality-index-in-jakarta-2010-2021
Diunduh dari     : salinan dataset itu di GitHub (Kaggle butuh login)
                   https://github.com/oeyjade/jakarta-air-quality-analysis-2010-2025-sql-project
Batas kota       : geoBoundaries IDN ADM2 (BPS / OCHA), lisensi CC BY 3.0 IGO
                   https://www.geoboundaries.org
"""
import json
from pathlib import Path
from urllib.request import Request, urlopen

DATA = Path(__file__).parent
RAW = DATA / "raw"
URL_ISPU = ("https://raw.githubusercontent.com/oeyjade/"
            "jakarta-air-quality-analysis-2010-2025-sql-project/HEAD/data/")
URL_META = "https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/"


def unduh(url):
    # geoBoundaries menolak permintaan tanpa nama klien yang jelas
    permintaan = Request(url, headers={"User-Agent": "skrip-unduh-data/1.0"})
    with urlopen(permintaan, timeout=120) as r:
        return r.read()


def main():
    RAW.mkdir(parents=True, exist_ok=True)
    for nama in [f"ispu_dki{i}.csv" for i in range(1, 6)] + ["ispu_dki_all.csv"]:
        (RAW / nama).write_bytes(unduh(URL_ISPU + nama))
        print("tersimpan:", nama)

    # Batas kota se-Indonesia (versi sederhana), ambil 5 kota administrasi Jakarta saja
    meta = json.loads(unduh(URL_META))
    peta = json.loads(unduh(meta["simplifiedGeometryGeoJSON"]))
    kota = []
    for f in peta["features"]:
        nama = f["properties"]["shapeName"]
        if nama.startswith("Kota Jakarta "):
            f["properties"] = {"kota": nama.removeprefix("Kota ")}
            kota.append(f)
    assert len(kota) == 5, f"harusnya 5 kota, dapat {len(kota)}"
    hasil = {"type": "FeatureCollection", "features": kota}
    (DATA / "jakarta_kota.geojson").write_text(json.dumps(hasil), encoding="utf-8")
    print("tersimpan: jakarta_kota.geojson")


if __name__ == "__main__":
    main()
