import React, { useState } from "react";

const CABANG_INFO = [
  {
    nama: "Cabang Utama — Sudirman, Jakarta Selatan",
    alamat: "Jl. Jenderal Sudirman Kav. 28, Setiabudi, Jakarta Selatan",
    jam: "Setiap Hari • 08.00 – 20.00 WIB",
    wa: "6281234567890",
  },
  {
    nama: "Cabang Bogor — Bojong Gede, Kab. Bogor",
    alamat: "Jl. Raya Bojong Gede No. 14, Kabupaten Bogor",
    jam: "Setiap Hari • 08.00 – 20.00 WIB",
    wa: "6281234567891",
  },
];

export default function KontakPage() {
  const [cabangIndex, setCabangIndex] = useState(0);
  const [nama, setNama] = useState("");
  const [jenisHewan, setJenisHewan] = useState("Kucing");
  const [pesan, setPesan] = useState("");

  const cabangAktif = CABANG_INFO[cabangIndex];

  const handleKirimWa = (e) => {
    e.preventDefault();
    const teks = `Halo Admin MomozzyCare (${cabangAktif.nama}), saya *${
      nama || "Cat Parent"
    }* ingin bertanya mengenai layanan penitipan *${jenisHewan}*:\n\n${pesan}`;
    window.open(
      `https://wa.me/${cabangAktif.wa}?text=${encodeURIComponent(teks)}`,
      "_blank"
    );
  };

  return (
    <section className="py-10 md:py-14 bg-[#FFF5E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
            Hubungi Kami
          </span>
          <h1 className="font-hotel text-3xl sm:text-4xl font-bold text-[#4A0D18] mt-2">
            Lokasi Cabang &amp; Konsultasi Cepat
          </h1>
          <p className="text-sm sm:text-base text-[#4A0D18]/80 mt-1.5">
            Jadwalkan survei kamar langsung atau tanyakan ketersediaan suite sebelum anabul menginap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Kolom Kiri: Kartu Info Cabang */}
          <div className="lg:col-span-5 space-y-4">
            {CABANG_INFO.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setCabangIndex(idx)}
                className={`rounded-2xl p-5 border transition-all cursor-pointer ${
                  cabangIndex === idx
                    ? "bg-[#4A0D18] text-[#FFF5E5] border-[#D92243] shadow-md"
                    : "bg-white text-[#4A0D18] border-[#E0C375] hover:border-[#D92243]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      cabangIndex === idx
                        ? "bg-[#D92243] text-white"
                        : "bg-[#fce8c8] text-[#4A0D18]"
                    }`}
                  >
                    {idx === 0 ? "Jakarta Selatan" : "Kabupaten Bogor"}
                  </span>
                  <span className="text-xs font-semibold opacity-80">{item.jam}</span>
                </div>
                <h2 className="font-hotel text-xl font-bold mt-2.5">{item.nama}</h2>
                <p className="text-xs sm:text-sm opacity-85 mt-1 leading-relaxed">
                  {item.alamat}
                </p>
              </div>
            ))}
          </div>

          {/* Kolom Kanan: Form Pertanyaan Rapi */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-[#E0C375] shadow-sm">
            <h2 className="font-hotel text-2xl sm:text-3xl font-bold text-[#4A0D18]">
              Kirim Pertanyaan Cepat
            </h2>
            <p className="text-sm text-[#4A0D18]/75 mt-1 mb-6">
              Pilih cabang tujuan lalu isi form di bawah untuk terhubung langsung dengan WhatsApp admin.
            </p>

            <form onSubmit={handleKirimWa} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Pilih Lokasi Cabang
                </label>
                <select
                  value={cabangIndex}
                  onChange={(e) => setCabangIndex(Number(e.target.value))}
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm font-medium text-[#4A0D18] focus:outline-none focus:border-[#D92243] focus:bg-white"
                >
                  {CABANG_INFO.map((c, idx) => (
                    <option key={idx} value={idx}>
                      {c.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                    Nama Pemilik
                  </label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Masukkan namamu"
                    className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                    Jenis Hewan Peliharaan
                  </label>
                  <select
                    value={jenisHewan}
                    onChange={(e) => setJenisHewan(e.target.value)}
                    className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm font-medium text-[#4A0D18] focus:outline-none focus:border-[#D92243] focus:bg-white"
                  >
                    <option value="Kucing">Kucing</option>
                    <option value="Kitten">Kitten (&lt; 6 Bulan)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Pertanyaan atau Jadwal Survei
                </label>
                <textarea
                  rows={4}
                  required
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  placeholder="Contoh: Halo kak, apakah kamar VIP tersedia untuk tanggal 20-25 Desember?"
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold bg-[#D92243] text-white shadow-sm hover:bg-[#b81835] transition-colors cursor-pointer"
              >
                💬 Kirim Pesan ke Admin Cabang
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}