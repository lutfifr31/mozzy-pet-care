import React from "react";
import { Link } from "react-router-dom";
import momozzySuiteImg from "../assets/momozzy-burgundy-suite.jpg";

export default function Hero() {
  return (
    <section className="!pt-8 !pb-12 md:!pt-11 md:!pb-14 bg-[#FFF5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Kolom Kiri: Copywriting & CTA */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fce8c8] border border-[#E0C375] text-[#4A0D18] text-xs font-extrabold tracking-wider uppercase">
              <span>🐾</span>
              <span>Cat &amp; Pet Hotel Privat • Jakarta &amp; Bogor</span>
            </div>

            <h1 className="font-hotel text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#4A0D18] leading-[1.12] tracking-tight">
              Liburan tenang, anabul nyaman serasa di{" "}
              <span className="text-[#D92243] italic">rumah sendiri</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A0D18]/80 leading-relaxed">
              Penitipan kucing eksklusif dengan konsep{" "}
              <strong className="text-[#4A0D18]">1 kamar 1 ekor</strong> bebas kontak silang. Dilengkapi ruangan full AC, pemantauan real-time, serta laporan kondisi harian di cabang{" "}
              <strong className="text-[#4A0D18]">Sudirman</strong> &amp;{" "}
              <strong className="text-[#4A0D18]">Bojong Gede</strong>.
            </p>

            {/* Tombol CTA */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/booking"
                className="px-7 py-3.5 rounded-full text-sm sm:text-base font-bold bg-[#D92243] text-white shadow-md shadow-[#D92243]/20 hover:bg-[#b81835] transition-all"
              >
                Booking Kamar Sekarang
              </Link>
              <Link
                to="/pantau"
                className="px-6 py-3.5 rounded-full text-sm sm:text-base font-bold bg-white text-[#4A0D18] border border-[#E0C375] hover:border-[#D92243] hover:text-[#D92243] transition-all"
              >
                Pantau Kondisi Anabul
              </Link>
            </div>

            {/* Poin Jaminan Singkat */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#4A0D18]/85">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D92243]" />
                1 Kamar 1 Ekor
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F69D39]" />
                AC &amp; Sirkulasi Steril 24 Jam
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D92243]" />
                Laporan Harian Real-Time
              </span>
            </div>
          </div>

          {/* Kolom Kanan: Foto .jpg Suite Kamar Momo & Mozzy */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#fce8c8] via-[#f69d39]/25 to-[#E0C375]/45 p-3 sm:p-4 border border-[#E0C375] shadow-lg">
              <img
                src={momozzySuiteImg}
                alt="Momo dan Mozzy di Suite Hotel MomozzyCare"
                className="w-full max-h-[480px] object-cover rounded-2xl block"
              />
            </div>
          </div>
        </div>

        {/* Trust Bar Kontras Gelap di Bawah Hero */}
        <div className="mt-8 rounded-2xl bg-[#4A0D18] text-[#FFF5E5] px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 border border-[#E0C375]/40 shadow-sm">
          <div className="border-r border-[#E0C375]/20 pr-3">
            <p className="font-hotel text-2xl sm:text-3xl font-bold text-[#F69D39]">100%</p>
            <p className="text-xs text-[#FFF5E5]/85 mt-0.5">Privat 1 Kamar 1 Ekor</p>
          </div>
          <div className="md:border-r border-[#E0C375]/20 pr-3">
            <p className="font-hotel text-2xl sm:text-3xl font-bold text-[#E0C375]">2 Cabang</p>
            <p className="text-xs text-[#FFF5E5]/85 mt-0.5">Sudirman &amp; Bojong Gede</p>
          </div>
          <div className="border-r border-[#E0C375]/20 pr-3">
            <p className="font-hotel text-2xl sm:text-3xl font-bold text-[#F69D39]">24 Jam</p>
            <p className="text-xs text-[#FFF5E5]/85 mt-0.5">Pengawasan &amp; Ruangan AC</p>
          </div>
          <div>
            <p className="font-hotel text-2xl sm:text-3xl font-bold text-[#E0C375]">Real-Time</p>
            <p className="text-xs text-[#FFF5E5]/85 mt-0.5">Cek Kondisi via Kode Booking</p>
          </div>
        </div>
      </div>
    </section>
  );
}