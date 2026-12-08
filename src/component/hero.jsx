import React from "react";
import { Link } from "react-router-dom";
import momozzyImg from "../assets/momozzy.jpg";
import { DEFAULT_WA } from "../config/contact";

export default function Hero() {
  const pesanTanya =
    "Halo Momozzy Care, aku mau konsultasi soal penitipan anabulku.";
  const waHref = `https://wa.me/${DEFAULT_WA}?text=${encodeURIComponent(
    pesanTanya
  )}`;

  return (
    <section className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-5">
            🏨 CAT &amp; PET HOTEL PRIVAT • JAKARTA &amp; BOGOR
          </span>

          <h1 className="fd text-4xl sm:text-5xl md:text-6xl font-extrabold text-emerald-950 leading-[1.12] mb-6">
            Liburan tenang, anabul nyaman serasa di{" "}
            <span className="text-emerald-600">rumah sendiri</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-medium">
            1 kamar privat khusus 1 anabul tanpa kandang campur. Full AC 24 jam, air purifier HEPA, playtime harian, serta laporan foto &amp; video setiap pagi dan sore.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-10">
            <Link to="/booking" className="btn px-7 py-4 text-sm md:text-base">
              📅 Booking Kamar Sekarang
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-o px-7 py-4 text-sm md:text-base"
            >
              💬 Tanya Admin via WA
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-100 max-w-md">
            <div>
              <p className="fd text-2xl font-extrabold text-emerald-950">100%</p>
              <p className="text-xs font-bold text-slate-500">Kamar Privat</p>
            </div>
            <div>
              <p className="fd text-2xl font-extrabold text-emerald-950">24 Jam</p>
              <p className="text-xs font-bold text-slate-500">AC &amp; CCTV</p>
            </div>
            <div>
              <p className="fd text-2xl font-extrabold text-emerald-950">2x/Hari</p>
              <p className="text-xs font-bold text-slate-500">Update Video</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2.5rem] overflow-hidden border-4 border-emerald-100 shadow-2xl bg-emerald-50">
            <img
              src={momozzyImg}
              alt="Momo dan Mozzy bersantai di kamar Momozzy Care"
              className="w-full h-[380px] sm:h-[440px] object-cover"
            />
          </div>

          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-white border-2 border-emerald-100 rounded-2xl px-5 py-3.5 shadow-xl flex items-center gap-3">
            <span className="text-2xl">✨</span>
            <div>
              <p className="text-xs font-extrabold text-emerald-950">
                Gratis Full Grooming
              </p>
              <p className="text-[11px] font-bold text-slate-500">
                Untuk menginap lebih dari 7 malam
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}