import React, { useState } from "react";

const JADWAL_HARIAN = {
  pagi: {
    label: "Pagi",
    jam: "07.30 – 10.00 WIB",
    icon: "🌅",
    ringkasan: "Pemeriksaan kesehatan awal, sarapan bergizi, dan pembersihan suite.",
    kegiatan: [
      {
        ikon: "🩺",
        judul: "Cek Kondisi Pagi",
        deskripsi: "Pengecekan suhu tubuh, kebersihan mata, hidung, serta respons keaktifan anabul.",
      },
      {
        ikon: "🍽️",
        judul: "Sarapan & Air Minum Segar",
        deskripsi: "Pemberian pakan sesuai takaran pemilik dan penggantian air minum matang.",
      },
      {
        ikon: "🧹",
        judul: "Litter Cleaning & Sterilisasi",
        deskripsi: "Pembersihan pasir kotor dan disinfeksi lantai kamar menggunakan cairan aman hewan.",
      },
    ],
  },
  siang: {
    label: "Siang",
    jam: "12.00 – 14.30 WIB",
    icon: "☀️",
    ringkasan: "Waktu makan siang, pemantauan suhu AC ruangan, dan istirahat tenang.",
    kegiatan: [
      {
        ikon: "❄️",
        judul: "Kontrol Suhu AC 22°C – 24°C",
        deskripsi: "Memastikan sirkulasi udara dan kelembapan suite tetap sejuk agar anabul tidak stres.",
      },
      {
        ikon: "🥣",
        judul: "Makan Siang & Suplemen",
        deskripsi: "Pemberian makan siang atau vitamin tambahan sesuai catatan khusus dari pemilik.",
      },
      {
        ikon: "😴",
        judul: "Quiet Nap Time",
        deskripsi: "Pencahayaan lembut dan suasana tenang agar anabul bisa tidur siang nyenyak.",
      },
    ],
  },
  sore: {
    label: "Sore",
    jam: "15.30 – 18.00 WIB",
    icon: "🌇",
    ringkasan: "Sesi bermain privat di playground dan pengiriman laporan harian ke pemilik.",
    kegiatan: [
      {
        ikon: "🧶",
        judul: "Sesi Bermain Privat",
        deskripsi: "Anabul dilepas bergantian (1 ekor per sesi) di area playground agar tetap aktif dan ceria.",
      },
      {
        ikon: "✨",
        judul: "Brushing Bulu & Grooming Ringan",
        deskripsi: "Penyisiran bulu lembut dan pembersihan area wajah agar tetap rapi dan bebas kusut.",
      },
      {
        ikon: "📸",
        judul: "Update Laporan Foto & Video",
        deskripsi: "Staff mengirim update nafsu makan, kondisi kesehatan, dan foto terbaru ke sistem pantau.",
      },
    ],
  },
  malam: {
    label: "Malam",
    jam: "19.30 – 22.00 WIB",
    icon: "🌙",
    ringkasan: "Makan malam, pembersihan litter sesi kedua, dan pengawasan CCTV malam.",
    kegiatan: [
      {
        ikon: "🍗",
        judul: "Makan Malam & Snack",
        deskripsi: "Pemberian porsi makan malam serta camilan favorit sebelum jam istirahat malam.",
      },
      {
        ikon: "🧼",
        judul: "Litter Cleaning Malam",
        deskripsi: "Pembersihan ulang kotak pasir agar kamar tetap bersih dan bebas bau sepanjang malam.",
      },
      {
        ikon: "📹",
        judul: "Monitoring Keamanan 24 Jam",
        deskripsi: "Pengecekan pintu suite, lampu tidur hangat, dan pantauan CCTV berkala oleh tim jaga.",
      },
    ],
  },
};

export default function Rutinitas() {
  const [aktif, setAktif] = useState("pagi");
  const data = JADWAL_HARIAN[aktif];

  return (
    <section id="rutinitas" className="py-12 md:py-14 bg-[#FFF5E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
              Transparansi Perawatan
            </span>
            <h2 className="font-hotel text-3xl sm:text-4xl font-bold text-[#4A0D18] mt-2">
              Sehari di Momozzy
            </h2>
            <p className="text-sm sm:text-base text-[#4A0D18]/80 mt-1">
              Klik pilihan waktu di bawah untuk melihat aktivitas anabul di dalam kamar:
            </p>
          </div>

          {/* Tab Waktu Interaktif yang Jelas Terlihat */}
          <div className="inline-flex flex-wrap gap-2 bg-[#fce8c8]/80 p-1.5 rounded-2xl border border-[#E0C375]">
            {Object.entries(JADWAL_HARIAN).map(([key, item]) => {
              const isSelected = aktif === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAktif(key)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#D92243] text-white shadow-sm"
                      : "bg-white/80 text-[#4A0D18] hover:bg-white border border-transparent hover:border-[#E0C375]"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Info Jam & Ringkasan Sesi Aktif */}
        <div className="mb-5 px-4 py-3 rounded-xl bg-white border border-[#E0C375] flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#4A0D18]">
            {data.icon} <span className="font-bold">Sesi {data.label}:</span> {data.ringkasan}
          </p>
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
            {data.jam}
          </span>
        </div>

        {/* 3 Kartu Kegiatan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data.kegiatan.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white p-6 border border-[#E0C375] shadow-xs hover:border-[#D92243] transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#fce8c8] flex items-center justify-center text-2xl mb-4">
                {item.ikon}
              </div>
              <h3 className="font-hotel text-xl font-bold text-[#4A0D18]">
                {item.judul}
              </h3>
              <p className="text-sm text-[#4A0D18]/80 mt-1.5 leading-relaxed">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}