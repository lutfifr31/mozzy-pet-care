import React, { useState, useEffect } from "react";

const DATA_BOOKING = {
  "MMZ-01": {
    kode: "MMZ-01",
    namaAnabul: "Mozzy",
    jenis: "Kucing Persian Peaknose",
    kamar: "VIP Suite #01",
    suhu: "22.5°C",
    status: "Sedang Istirahat Siang",
    makan: "Habis 100% (Royal Canin Hair & Skin)",
    litter: "Bersih • Pup & Pipis Normal",
    bermain: "Sudah bermain 20 menit di Cat Tree Zone",
    catatan:
      "Mozzy sangat tenang hari ini, lahap saat makan pagi, dan sudah disisir bulunya.",
  },
  "MMZ-02": {
    kode: "MMZ-02",
    namaAnabul: "Momo",
    jenis: "Kucing Tuxedo Mix",
    kamar: "VIP Suite #02",
    suhu: "22.0°C",
    status: "Aktif Bermain Teaser",
    makan: "Habis 95% + Snack Creamy Treat",
    litter: "Bersih • Baru diganti pukul 13.00 WIB",
    bermain: "Sangat aktif mengejar mainan bulu",
    catatan:
      "Momo ceria dan manja dengan perawat, minum air putih cukup banyak.",
  },
  "MMZ-03": {
    kode: "MMZ-03",
    namaAnabul: "Morry",
    jenis: "Kitten Tabby Abu-Abu",
    kamar: "VIP Suite #03",
    suhu: "23.0°C",
    status: "Baru Selesai Makan Siang",
    makan: "Habis 100% (Kitten Wet & Dry Food)",
    litter: "Bersih • Kondisi sehat & lincah",
    bermain: "Bermain bola kerincing di dalam kamar privat",
    catatan:
      "Morry cepat beradaptasi dengan kamar barunya dan tidur nyenyak setelah makan.",
  },
};

export default function PantauAnabulPage() {
  const [inputKode, setInputKode] = useState("MMZ-01");
  const [aktifKode, setAktifKode] = useState("MMZ-01");
  const [waktuLive, setWaktuLive] = useState("");
  const [errorPesan, setErrorPesan] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setWaktuLive(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + " WIB"
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCek = (e) => {
    e.preventDefault();
    const bersih = inputKode.trim().toUpperCase();
    if (DATA_BOOKING[bersih]) {
      setAktifKode(bersih);
      setErrorPesan("");
    } else {
      setErrorPesan(
        "Kode tidak ditemukan. Coba gunakan contoh kode: MMZ-01, MMZ-02, atau MMZ-03."
      );
    }
  };

  const laporan = DATA_BOOKING[aktifKode];

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          LIVE REPORT HARIAN • {waktuLive}
        </span>
        <h1 className="fd text-4xl md:text-5xl font-extrabold text-emerald-950 mb-4">
          Pantau Kondisi Anabulmu
        </h1>
        <p className="text-slate-600 font-medium">
          Masukkan kode reservasi yang dikirim saat check-in untuk melihat laporan makan, suhu AC kamar, dan aktivitas harian si kesayangan.
        </p>
      </div>

      {/* Form Input Kode */}
      <form
        onSubmit={handleCek}
        className="bg-white rounded-3xl p-6 md:p-8 border-2 border-emerald-100 shadow-md mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={inputKode}
            onChange={(e) => setInputKode(e.target.value)}
            placeholder="Masukkan kode booking (contoh: MMZ-01)"
            className="inp !mt-0 flex-1 uppercase"
          />
          <button type="submit" className="btn px-8 py-3.5 text-sm shrink-0">
            🔍 Cek Laporan Live
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-slate-500">
          <span className="font-bold">Contoh kode demo:</span>
          {Object.keys(DATA_BOOKING).map((kode) => (
            <button
              type="button"
              key={kode}
              onClick={() => {
                setInputKode(kode);
                setAktifKode(kode);
                setErrorPesan("");
              }}
              className={`px-3 py-1 rounded-full font-extrabold transition ${
                aktifKode === kode
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              {kode}
            </button>
          ))}
        </div>

        {errorPesan && (
          <p className="mt-3 text-sm font-bold text-rose-600">{errorPesan}</p>
        )}
      </form>

      {/* Kartu Hasil Laporan */}
      {laporan && (
        <div className="bg-white rounded-3xl border-2 border-emerald-100 shadow-xl overflow-hidden">
          <div className="bg-emerald-950 text-white p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                Kode Reservasi: {laporan.kode} • {laporan.kamar}
              </span>
              <h2 className="text-3xl font-extrabold mt-1">
                {laporan.namaAnabul}{" "}
                <span className="text-base font-medium text-emerald-200">
                  ({laporan.jenis})
                </span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-800 text-emerald-100 text-xs font-extrabold">
              🟢 {laporan.status}
            </span>
          </div>

          <div className="p-6 md:p-8 grid sm:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
              <span className="text-xs font-extrabold text-emerald-700">
                ❄️ SUHU RUANGAN AC
              </span>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1">
                {laporan.suhu}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Air purifier HEPA aktif 24 jam
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-100">
              <span className="text-xs font-extrabold text-amber-800">
                🍽️ STATUS MAKAN &amp; MINUM
              </span>
              <p className="text-base font-extrabold text-slate-800 mt-1">
                {laporan.makan}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-100">
              <span className="text-xs font-extrabold text-sky-800">
                🧼 KEBERSIHAN LITTER BOX
              </span>
              <p className="text-base font-extrabold text-slate-800 mt-1">
                {laporan.litter}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-100">
              <span className="text-xs font-extrabold text-purple-800">
                🧶 JADWAL BERMAIN PRIVAT
              </span>
              <p className="text-base font-extrabold text-slate-800 mt-1">
                {laporan.bermain}
              </p>
            </div>
          </div>

          <div className="px-6 md:px-8 pb-8">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-extrabold text-slate-500 uppercase">
                📝 Catatan Perawat Hari Ini
              </span>
              <p className="text-slate-700 font-medium mt-1 leading-relaxed">
                "{laporan.catatan}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}