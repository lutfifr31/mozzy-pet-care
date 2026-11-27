import React, { useState } from "react";
import { Link } from "react-router-dom";
import momozzyImg from "../assets/momozzy.jpg";

const KATEGORI_GALERI = ["Semua", "Kucing", "Anjing", "Kelinci", "Kamar VIP"];

const ITEM_GALERI = [
  {
    id: 1,
    kategori: "Kucing",
    judul: "Suite Duo Sahabat (Momo & Mozzy)",
    subjudul: "Kamar Privat Ber-AC • Lantai Kayu Hangat",
    deskripsi:
      "Area istirahat nyaman dengan pencahayaan alami, rak bermain, dan pengawasan CCTV 24 jam penuh.",
    image: momozzyImg,
  },
  {
    id: 2,
    kategori: "Kamar VIP",
    judul: "Kamar Standar VIP Ber-AC",
    subjudul: "Suhu Stabil 22°C • Sekat Privat Anti-Stres",
    deskripsi:
      "Dilengkapi tempat tidur empuk, mangkuk keramik terpisah, serta ventilasi dengan penyaring udara HEPA.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#ecfdf5" />
        <rect y="195" width="400" height="65" fill="#d1fae5" />
        <rect x="45" y="40" width="130" height="80" rx="12" fill="#ffffff" stroke="#6ee7b7" strokeWidth="4" />
        <circle cx="145" cy="70" r="14" fill="#fde047" />
        <rect x="220" y="55" width="135" height="42" rx="10" fill="#064e3b" />
        <text x="287" y="81" textAnchor="middle" fill="#6ee7b7" fontSize="15" fontWeight="bold">
          AC 22°C • CCTV
        </text>
        <ellipse cx="200" cy="195" rx="95" ry="24" fill="#fbbf24" />
        <ellipse cx="200" cy="190" rx="75" ry="16" fill="#fef3c7" />
        <circle cx="200" cy="165" r="26" fill="#fb923c" />
        <polygon points="178,148 184,126 196,142" fill="#fb923c" />
        <polygon points="222,148 216,126 204,142" fill="#fb923c" />
        <path d="M188 164 Q193 159 198 164" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M202 164 Q207 159 212 164" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    kategori: "Kucing",
    judul: "Sesi Bermain Pagi (Cat Tree Zone)",
    subjudul: "15 Menit Privat per Anabul • Bebas Kontak Silang",
    deskripsi:
      "Setiap kucing mendapat giliran bermain keluar kamar secara bergantian setelah area disterilkan.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#fef3c7" />
        <rect y="200" width="400" height="60" fill="#fde68a" />
        <rect x="105" y="95" width="24" height="105" fill="#b45309" />
        <rect x="70" y="85" width="95" height="18" rx="8" fill="#d97706" />
        <rect x="75" y="140" width="85" height="16" rx="8" fill="#d97706" />
        <circle cx="265" cy="155" r="34" fill="#334155" />
        <polygon points="236,132 244,104 260,124" fill="#334155" />
        <polygon points="294,132 286,104 270,124" fill="#334155" />
        <circle cx="253" cy="150" r="5" fill="#fbbf24" />
        <circle cx="277" cy="150" r="5" fill="#fbbf24" />
        <path d="M258 164 Q265 171 272 164" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="195" cy="185" r="14" fill="#10b981" />
      </svg>
    ),
  },
  {
    id: 4,
    kategori: "Anjing",
    judul: "Small Dog Comfort Suite",
    subjudul: "Khusus Ras Kecil • Jalan Pagi & Sore",
    deskripsi:
      "Ruangan ekstra lega dengan jadwal jalan pagi dan sore di area indoor bersih serta laporan video harian.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#e0f2fe" />
        <rect y="200" width="400" height="60" fill="#bae6fd" />
        <circle cx="200" cy="145" r="42" fill="#d97706" />
        <ellipse cx="155" cy="148" rx="14" ry="30" fill="#92400e" />
        <ellipse cx="245" cy="148" rx="14" ry="30" fill="#92400e" />
        <circle cx="200" cy="156" r="22" fill="#fef3c7" />
        <circle cx="186" cy="136" r="5" fill="#1e293b" />
        <circle cx="214" cy="136" r="5" fill="#1e293b" />
        <ellipse cx="200" cy="150" rx="8" ry="6" fill="#1e293b" />
        <path d="M192 162 Q200 170 208 162" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 5,
    kategori: "Kelinci",
    judul: "Bunny Quiet Garden Room",
    subjudul: "Zona Tenang • Hay Segar & Air Minum Rutin",
    deskripsi:
      "Ditempatkan di ruangan terpisah yang sunyi agar kelinci bebas rasa takut dengan alas kaki lembut.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#f3e8ff" />
        <rect y="200" width="400" height="60" fill="#e9d5ff" />
        <ellipse cx="182" cy="86" rx="12" ry="38" fill="#ffffff" />
        <ellipse cx="218" cy="86" rx="12" ry="38" fill="#ffffff" />
        <ellipse cx="182" cy="88" rx="6" ry="28" fill="#fbcfe8" />
        <ellipse cx="218" cy="88" rx="6" ry="28" fill="#fbcfe8" />
        <circle cx="200" cy="152" r="40" fill="#ffffff" />
        <circle cx="186" cy="146" r="5" fill="#1e293b" />
        <circle cx="214" cy="146" r="5" fill="#1e293b" />
        <polygon points="195,157 205,157 200,162" fill="#f472b6" />
      </svg>
    ),
  },
  {
    id: 6,
    kategori: "Kamar VIP",
    judul: "Area Grooming & Spa Sebelum Pulang",
    subjudul: "Gratis untuk Menginap Lebih dari 7 Malam",
    deskripsi:
      "Perawatan mandi hangat, potong kuku, pembersihan telinga, dan pengeringan low-noise sebelum dijemput.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#ccfbf1" />
        <rect y="200" width="400" height="60" fill="#99f6e4" />
        <circle cx="145" cy="95" r="22" fill="#ffffff" opacity="0.85" />
        <circle cx="255" cy="85" r="28" fill="#ffffff" opacity="0.85" />
        <circle cx="200" cy="70" r="16" fill="#ffffff" opacity="0.85" />
        <rect x="115" y="145" width="170" height="55" rx="22" fill="#0d9488" />
        <circle cx="200" cy="135" r="28" fill="#fb923c" />
        <polygon points="178,116 184,96 196,112" fill="#fb923c" />
        <polygon points="222,116 216,96 204,112" fill="#fb923c" />
        <circle cx="190" cy="132" r="4" fill="#1e293b" />
        <circle cx="210" cy="132" r="4" fill="#1e293b" />
      </svg>
    ),
  },
];

export default function GaleriPage() {
  const [kategori, setKategori] = useState("Semua");
  const [detail, setDetail] = useState(null);

  const filtered =
    kategori === "Semua"
      ? ITEM_GALERI
      : ITEM_GALERI.filter((item) => item.kategori === kategori);

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-3">
          📸 GALERI KAMAR &amp; ANABUL
        </span>
        <h1 className="fd text-4xl md:text-5xl font-extrabold text-emerald-950 mb-4">
          Intip Suasana Kamar Momozzy Care
        </h1>
        <p className="text-slate-600 font-medium">
          Klik kartu foto untuk melihat detail fasilitas tiap ruangan dan area bermain privat.
        </p>
      </div>

      {/* Filter Tab */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {KATEGORI_GALERI.map((kat) => (
          <button
            key={kat}
            onClick={() => setKategori(kat)}
            className={`tab ${kategori === kat ? "on" : ""}`}
          >
            {kat}
          </button>
        ))}
      </div>

      {/* Grid Galeri */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setDetail(item)}
            className="group bg-white rounded-3xl overflow-hidden border-2 border-emerald-100 shadow-sm hover:shadow-xl transition cursor-pointer flex flex-col"
          >
            <div className="h-56 w-full overflow-hidden bg-emerald-50 relative">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              ) : (
                <div className="w-full h-full group-hover:scale-105 transition duration-500">
                  {item.svg}
                </div>
              )}
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-emerald-900 text-xs font-extrabold shadow-sm">
                {item.kategori}
              </span>
            </div>

            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-emerald-950 mb-1">
                  {item.judul}
                </h3>
                <p className="text-xs font-bold text-emerald-600 mb-3">
                  {item.subjudul}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.deskripsi}
                </p>
              </div>
              <span className="inline-block mt-4 text-xs font-extrabold text-emerald-700 group-hover:translate-x-1 transition">
                Lihat detail ruangan →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Preview */}
      {detail && (
        <div
          onClick={() => setDetail(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-100"
          >
            <div className="h-64 w-full bg-emerald-50">
              {detail.image ? (
                <img
                  src={detail.image}
                  alt={detail.judul}
                  className="w-full h-full object-cover"
                />
              ) : (
                detail.svg
              )}
            </div>
            <div className="p-7">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-2">
                {detail.kategori}
              </span>
              <h3 className="text-2xl font-extrabold text-emerald-950 mb-1">
                {detail.judul}
              </h3>
              <p className="text-xs font-bold text-emerald-600 mb-3">
                {detail.subjudul}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {detail.deskripsi}
              </p>
              <div className="flex gap-3">
                <Link
                  to="/booking"
                  onClick={() => setDetail(null)}
                  className="btn flex-1 py-3 text-sm"
                >
                  Booking Tipe Kamar Ini
                </Link>
                <button
                  onClick={() => setDetail(null)}
                  className="btn btn-o px-5 py-3 text-sm"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}