import React from "react";
import { Link } from "react-router-dom";

const SYARAT_KESEHATAN = [
  "Anabul dalam kondisi sehat klinis, tidak sedang demam, flu, muntah, atau diare.",
  "Bebas kutu, tungau telinga, maupun jamur kulit menular demi menjaga sterilitas seluruh suite.",
  "Sudah mendapatkan vaksinasi dasar minimal tahap pertama (dianjurkan membawa buku vaksin).",
  "Kucing jantan maupun betina yang sedang birahi berat wajib diinformasikan saat reservasi.",
];

const KETENTUAN_PENITIPAN = [
  "Wajib membawa pakan harian sendiri agar anabul tidak mengalami gangguan pencernaan akibat ganti pakan mendadak.",
  "Waktu check-in mulai pukul 09.00 WIB dan batas check-out maksimal pukul 17.00 WIB.",
  "Perpanjangan masa inap wajib dikonfirmasi minimal H-1 sebelum jadwal penjemputan.",
  "Pembayaran pelunasan dilakukan saat proses check-in di lokasi atau melalui transfer terkonfirmasi.",
];

function CheckBadge() {
  return (
    <span className="mt-0.5 w-6 h-6 rounded-full bg-[#D92243] text-white flex items-center justify-center shrink-0 shadow-xs">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="w-3.5 h-3.5"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-7.5" />
      </svg>
    </span>
  );
}

export default function SyaratBooking() {
  return (
    <section id="syarat" className="py-10 md:py-14 bg-[#FFF5E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section Rapat */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
            Standar Keamanan &amp; Kenyamanan
          </span>
          <h2 className="font-hotel text-3xl sm:text-4xl font-bold text-[#4A0D18] mt-2.5 leading-tight">
            Syarat &amp; Ketentuan Penitipan
          </h2>
          <p className="text-sm sm:text-base text-[#4A0D18]/80 mt-2 leading-relaxed">
            Demi menjaga lingkungan bebas kontak silang dan kenyamanan seluruh tamu anabul, mohon pastikan poin berikut terpenuhi sebelum check-in.
          </p>
        </div>

        {/* Dua Kartu Sejajar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Kartu 1: Syarat Kesehatan */}
          <div className="rounded-3xl bg-white p-6 sm:p-7 border border-[#E0C375] shadow-sm">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#E0C375]/50">
              <div className="w-10 h-10 rounded-2xl bg-[#fce8c8] text-[#D92243] flex items-center justify-center font-bold text-lg">
                🩺
              </div>
              <div>
                <h3 className="font-hotel text-xl font-bold text-[#4A0D18]">
                  Kriteria Kesehatan Wajib
                </h3>
                <p className="text-xs text-[#4A0D18]/70">
                  Pemeriksaan fisik ringan dilakukan saat serah terima
                </p>
              </div>
            </div>

            <ul className="space-y-3.5">
              {SYARAT_KESEHATAN.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckBadge />
                  <span className="text-sm text-[#4A0D18]/90 leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kartu 2: Ketentuan Operasional */}
          <div className="rounded-3xl bg-white p-6 sm:p-7 border border-[#E0C375] shadow-sm">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#E0C375]/50">
              <div className="w-10 h-10 rounded-2xl bg-[#fce8c8] text-[#D92243] flex items-center justify-center font-bold text-lg">
                📋
              </div>
              <div>
                <h3 className="font-hotel text-xl font-bold text-[#4A0D18]">
                  Prosedur Check-in &amp; Barang Bawaan
                </h3>
                <p className="text-xs text-[#4A0D18]/70">
                  Aturan waktu layanan dan perlengkapan pribadi anabul
                </p>
              </div>
            </div>

            <ul className="space-y-3.5">
              {KETENTUAN_PENITIPAN.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckBadge />
                  <span className="text-sm text-[#4A0D18]/90 leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Catatan Bawah */}
        <div className="mt-6 rounded-2xl bg-[#4A0D18] text-[#FFF5E5] px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#FFF5E5]/90">
            <strong className="text-[#F69D39]">Catatan:</strong> Jika saat pemeriksaan ditemukan kutu atau jamur, tim kami berhak menunda check-in demi keselamatan tamu lainnya.
          </p>
          <Link
            to="/booking"
            className="whitespace-nowrap px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#D92243] text-white hover:bg-[#b81835] transition-colors"
          >
            Lanjut Booking
          </Link>
        </div>
      </div>
    </section>
  );
}