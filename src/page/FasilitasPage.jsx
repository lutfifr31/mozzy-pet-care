import React, { useState } from "react";
import { Link } from "react-router-dom";
import Fitur from "../component/fitur.jsx";
import Rutinitas from "../component/rutinitas.jsx";

const KATEGORI_FASILITAS = ["Semua", "Kamar & AC", "Kebersihan", "Pemantauan"];

const DAFTAR_FASILITAS = [
  {
    kategori: "Kamar & AC",
    icon: "🏠",
    title: "Kamar Privat 100% Terpisah",
    desc: "Ukuran kamar luas (120 × 90 × 100 cm) dengan sekat full tertutup sehingga anabul tidak saling melihat atau merasa terancam.",
  },
  {
    kategori: "Kamar & AC",
    icon: "❄️",
    title: "Full AC & Air Purifier HEPA",
    desc: "Suhu ruangan dijaga stabil di 22°C–24°C dengan penyaring udara HEPA 24 jam untuk mencegah bulu beterbangan dan menjaga sirkulasi.",
  },
  {
    kategori: "Kebersihan",
    icon: "🧼",
    title: "Sterilisasi UV & Disinfektan Aman",
    desc: "Setiap kamar disterilkan menggunakan cairan pet-safe sebelum dan sesudah check-in untuk memutus risiko jamur maupun virus.",
  },
  {
    kategori: "Kebersihan",
    icon: "🚽",
    title: "Pembersihan Litter Box 3x Sehari",
    desc: "Pasir diganti dan dibersihkan secara berkala pagi, siang, dan malam, lengkap dengan mangkuk keramik higienis yang dicuci setiap hari.",
  },
  {
    kategori: "Pemantauan",
    icon: "📹",
    title: "CCTV 24 Jam & Update Harian",
    desc: "Pemilik menerima laporan foto dan video aktivitas makan, bermain, serta kondisi pup/pipis anabul setiap pagi dan sore via WhatsApp.",
  },
  {
    kategori: "Pemantauan",
    icon: "🩺",
    title: "Cek Kesehatan Fisik Harian",
    desc: "Staf memeriksa nafsu makan, suhu tubuh, kebersihan mata, dan telinga setiap hari serta siaga akses klinik hewan rekanan terdekat.",
  },
];

export default function FasilitasPage() {
  const [aktif, setAktif] = useState("Semua");

  const hasilFilter =
    aktif === "Semua"
      ? DAFTAR_FASILITAS
      : DAFTAR_FASILITAS.filter((item) => item.kategori === aktif);

  return (
    <div className="pt-24 pb-16">
      {/* Header Halaman */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pt-8 pb-6">
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white rounded-[2.5rem] p-8 md:p-14 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-emerald-950 text-xs font-extrabold mb-4">
              🏨 STANDAR HOTEL BINTANG LIMA ANABUL
            </span>
            <h1 className="fd text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
              Fasilitas &amp; Rutinitas Harian
            </h1>
            <p className="text-emerald-100 text-base md:text-lg mb-8 leading-relaxed">
              Dirancang khusus menyesuaikan perilaku alami hewan peliharaan agar tetap tenang, bersih, dan ceria selama kamu bepergian.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/booking" className="btn px-7 py-3.5 text-sm">
                📅 Pesan Kamar Sekarang
              </Link>
              <Link to="/galeri" className="btn btn-o px-7 py-3.5 text-sm">
                🖼️ Lihat Galeri Kamar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Spesifikasi Fasilitas */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="fd text-3xl font-extrabold text-emerald-950">
              Detail Fasilitas Kamar
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Pilih kategori untuk melihat standar perawatan di setiap kamar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {KATEGORI_FASILITAS.map((kat) => (
              <button
                key={kat}
                onClick={() => setAktif(kat)}
                className={`tab ${aktif === kat ? "on" : ""}`}
              >
                {kat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {hasilFilter.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 border-2 border-emerald-100 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  {item.kategori}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-emerald-950 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Komponen Fitur & Rutinitas */}
      <Fitur />
      <Rutinitas />
    </div>
  );
}