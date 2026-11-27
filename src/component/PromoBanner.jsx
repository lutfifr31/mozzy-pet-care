import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const PROMOS = [
  {
    id: 1,
    badge: "🔥 PROMO BULAN INI",
    title: "Menginap 7+ Malam? Gratis Full Grooming!",
    desc: "Anabul pulang dalam keadaan wangi, bersih, dan kuku rapi tanpa biaya tambahan.",
    code: "GROOMING7",
    bg: "from-emerald-900 via-emerald-800 to-teal-900",
    accent: "bg-amber-400 text-emerald-950",
  },
  {
    id: 2,
    badge: "🎉 DISKON PELANGGAN BARU",
    title: "Potongan 15% untuk Booking Pertama",
    desc: "Berlaku untuk semua tipe kamar privat (Kucing, Anjing, maupun Kelinci).",
    code: "MOMOZZYNEW15",
    bg: "from-amber-500 via-orange-500 to-amber-600",
    accent: "bg-emerald-950 text-white",
  },
  {
    id: 3,
    badge: "🐾 PAKET BUNDLE ANABUL",
    title: "Titip 2 Anabul Sekaligus Diskon 20%",
    desc: "Tetap dapat kamar privat terpisah agar bebas stres, harga jauh lebih hemat.",
    code: "DUOANABUL20",
    bg: "from-teal-800 via-emerald-700 to-emerald-900",
    accent: "bg-amber-300 text-emerald-950",
  },
  {
    id: 4,
    badge: "🚗 ANTAR JEMPUT GRATIS",
    title: "Free Pet Taxi Area Jakarta Selatan & Depok",
    desc: "Minimal menginap 4 malam, anabul dijemput aman dengan pet cargo ber-AC.",
    code: "FREETAXI4",
    bg: "from-slate-900 via-emerald-950 to-teal-950",
    accent: "bg-emerald-400 text-emerald-950",
  },
];

export default function PromoBanner() {
  const [current, setCurrent] = useState(0);
  const [copiedCode, setCopiedCode] = useState("");
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % PROMOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? PROMOS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % PROMOS.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  return (
    <section className="pt-24 pb-4 px-4 md:px-12 max-w-7xl mx-auto">
      <div
        className="relative overflow-hidden rounded-3xl shadow-xl border border-emerald-100 select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Track Slide */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {PROMOS.map((promo) => (
            <div
              key={promo.id}
              className={`w-full flex-shrink-0 bg-gradient-to-r ${promo.bg} text-white p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6`}
            >
              <div className="max-w-2xl">
                <span
                  className={`inline-block px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide mb-3 ${promo.accent}`}
                >
                  {promo.badge}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 leading-snug">
                  {promo.title}
                </h2>
                <p className="text-white/90 text-sm md:text-base font-medium">
                  {promo.desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => handleCopy(promo.code)}
                  className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-sm font-bold transition cursor-pointer"
                >
                  {copiedCode === promo.code
                    ? "✅ Kode Tersalin!"
                    : `🎟️ Kode: ${promo.code}`}
                </button>
                <Link
                  to="/booking"
                  className="px-5 py-2.5 rounded-xl bg-white text-emerald-950 hover:bg-emerald-50 text-sm font-extrabold shadow-md transition"
                >
                  Klaim Promo →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Navigasi Kiri & Kanan */}
        <button
          onClick={prevSlide}
          aria-label="Promo sebelumnya"
          className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white items-center justify-center backdrop-blur-sm transition cursor-pointer"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          aria-label="Promo berikutnya"
          className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white items-center justify-center backdrop-blur-sm transition cursor-pointer"
        >
          ›
        </button>

        {/* Indikator Titik (Dots) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {PROMOS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                current === idx ? "w-6 bg-white" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}