import React from "react";
import { Link } from "react-router-dom";
import catImage from "../assets/momozzy.jpg";

const WA_NUMBER = "6285776486667";
const WA_TEXT = "Halo Momozzy Care, aku mau tanya ketersediaan kamar untuk anabulku.";

export default function Hero() {
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

  return (
    <header className="relative pt-32 pb-20 px-6 md:px-12 bg-gradient-to-b from-emerald-50/80 via-teal-50/30 to-white overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-6 shadow-sm">
            🐾 Hotel &amp; Penitipan Hewan Premium di Jakarta
          </span>
          <h1 className="fd text-5xl md:text-7xl font-extrabold leading-[1.08] text-emerald-950 mb-6">
            Fasilitas aman,{" "}
            <span className="text-emerald-600 underline decoration-wavy decoration-amber-300">
              tanpa was-was.
            </span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg font-medium">
            Setiap anabul dipantau harian di kamar privat masing-masing—tidak dicampur hewan lain, jadi bebas stres dan aman dari penularan penyakit. Dijamin dirawat seperti keluarga sendiri! 🐱✨
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn px-8 py-4 text-base shadow-lg shadow-emerald-500/25"
            >
              💬 Booking via WhatsApp
            </a>
            <Link to="/harga" className="btn btn-o px-8 py-4 text-base">
              🧮 Hitung estimasi biaya
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700 font-bold">
            <li className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                ✓
              </span>{" "}
              Dipantau harian
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                ✓
              </span>{" "}
              Kamar privat (tidak dicampur)
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                ✓
              </span>{" "}
              Update foto/video tiap hari
            </li>
          </ul>
        </div>

        {/* Kotak Gambar Utama */}
        <div className="relative">
          <div className="float rounded-[3rem] shadow-2xl shadow-emerald-900/10 w-full h-[440px] border-4 border-white overflow-hidden bg-emerald-100 flex items-center justify-center">
            <img
              src={catImage}
              alt="Ilustrasi Kucing Momozzy Care"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl px-5 py-3 text-sm font-extrabold border border-emerald-100 flex items-center gap-2.5 z-20">
            <span className="text-xl">📸</span> <span>Update foto/video tiap hari</span>
          </div>
          <div className="absolute -top-4 right-6 bg-emerald-950 text-white rounded-2xl shadow-xl px-5 py-3 text-sm font-extrabold flex items-center gap-2.5 border border-emerald-800 z-20">
            <span className="text-xl">❄️</span> <span>AC &amp; CCTV 24 Jam</span>
          </div>
        </div>
      </div>
    </header>
  );
}