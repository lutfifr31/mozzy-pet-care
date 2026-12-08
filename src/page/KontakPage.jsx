import React, { useState } from "react";
import { CABANG_WA } from "../config/contact";

export default function KontakPage() {
  const [cabang, setCabang] = useState("sudirman");
  const [nama, setNama] = useState("");
  const [jenisHewan, setJenisHewan] = useState("Kucing");
  const [pesan, setPesan] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  const infoCabang = CABANG_WA[cabang] || CABANG_WA.sudirman;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTerkirim(true);
    const teksWa = `Halo Momozzy Care (${infoCabang.nama})! Saya ${
      nama || "Calon Tamu"
    } ingin bertanya mengenai penitipan ${jenisHewan}.\n\nPesan: ${pesan}`;
    window.open(
      `https://wa.me/${infoCabang.nomor}?text=${encodeURIComponent(teksWa)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-3">
          📍 LOKASI &amp; LAYANAN PELANGGAN
        </span>
        <h1 className="fd text-4xl md:text-5xl font-extrabold text-emerald-950 mb-4">
          Hubungi &amp; Kunjungi Momozzy Care
        </h1>
        <p className="text-slate-600 font-medium">
          Ingin survei kamar dulu sebelum menitipkan anabul? Silakan datang langsung pada jam operasional atau hubungi tim kami.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="bg-emerald-950 text-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-extrabold mb-6">
              Informasi Cabang Terpilih
            </h2>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <span className="text-xl">🏨</span>
                <div>
                  <p className="font-extrabold text-amber-300">Cabang</p>
                  <p className="text-emerald-100 mt-0.5">{infoCabang.nama}</p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="text-xl">📍</span>
                <div>
                  <p className="font-extrabold text-amber-300">Alamat Lengkap</p>
                  <p className="text-emerald-100 mt-0.5 leading-relaxed">
                    {infoCabang.alamat}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="text-xl">⏰</span>
                <div>
                  <p className="font-extrabold text-amber-300">
                    Jam Check-In &amp; Survei Kamar
                  </p>
                  <p className="text-emerald-100 mt-0.5">
                    Setiap Hari (Senin – Minggu): 08.00 – 20.00 WIB
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="text-xl">💬</span>
                <div>
                  <p className="font-extrabold text-amber-300">
                    WhatsApp Admin Cabang
                  </p>
                  <p className="text-emerald-100 mt-0.5">+{infoCabang.nomor}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6">
            <h3 className="font-extrabold text-amber-900 mb-1">
              💡 Tips Sebelum Survei Lokasi
            </h3>
            <p className="text-sm text-amber-800 leading-relaxed">
              Demi menjaga ketenangan anabul yang sedang menginap, kunjungan survei kamar dibatasi maksimal 2 orang per sesi dengan alas kaki steril yang kami sediakan.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-8 border-2 border-emerald-100 shadow-lg space-y-5"
        >
          <div>
            <h2 className="text-2xl font-extrabold text-emerald-950">
              Kirim Pertanyaan Cepat
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Pilih cabang tujuan lalu isi form untuk langsung terhubung ke WhatsApp admin.
            </p>
          </div>

          <div>
            <label className="lbl">Pilih Lokasi Cabang</label>
            <select
              value={cabang}
              onChange={(e) => setCabang(e.target.value)}
              className="inp"
            >
              {Object.entries(CABANG_WA).map(([key, data]) => (
                <option key={key} value={key}>
                  {data.nama}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="lbl">Nama Pemilik</label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan namamu"
              className="inp"
            />
          </div>

          <div>
            <label className="lbl">Jenis Hewan Peliharaan</label>
            <select
              value={jenisHewan}
              onChange={(e) => setJenisHewan(e.target.value)}
              className="inp"
            >
              <option value="Kucing">Kucing</option>
              <option value="Anjing Ras Kecil">Anjing Ras Kecil</option>
              <option value="Kelinci">Kelinci</option>
            </select>
          </div>

          <div>
            <label className="lbl">Pertanyaan atau Jadwal Survei</label>
            <textarea
              rows="4"
              required
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Contoh: Halo kak, apakah kamar VIP tersedia untuk tanggal 20-25 Desember?"
              className="inp"
            />
          </div>

          <button type="submit" className="btn w-full py-4 text-base">
            💬 Kirim Pesan ke Admin Cabang
          </button>

          {terkirim && (
            <p className="text-center text-xs font-extrabold text-emerald-700 bg-emerald-50 py-2.5 rounded-xl">
              ✅ Membuka WhatsApp {infoCabang.nama}...
            </p>
          )}
        </form>
      </div>
    </div>
  );
}