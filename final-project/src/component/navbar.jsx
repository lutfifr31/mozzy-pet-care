import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

const WA_NUMBER = "6285776486667";
const WA_TEXT = "Halo Momozzy Care, aku mau tanya ketersediaan kamar untuk kucingku.";

const NAV_LINKS = [
  { to: "/", label: "Beranda" },
  { to: "/booking", label: "🐾 Booking Hewan" },
  { to: "/harga", label: "Harga & Kalkulator" },
  { to: "/syarat", label: "Syarat & Booking" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(h > 0 ? (y / h) * 100 : 0);
      setScrolled(y > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const checkOperationalHours = () => {
      const hour = new Date().getHours();
      setIsOpenNow(hour >= 8 && hour < 20);
    };

    checkOperationalHours();
    const timer = setInterval(checkOperationalHours, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav
      id="nav"
      className={`fixed w-full top-0 z-50 px-6 md:px-12 transition-all ${
        scrolled
          ? "s bg-white/90 backdrop-blur-md shadow-[0_1px_0_#e2e8f0] py-[0.7rem]"
          : "py-4 bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3" aria-label="Momozzy Care">
          <svg className="w-10 h-10 shrink-0" aria-hidden="true">
            <use href="#logo-mark" />
          </svg>
          <span className="leading-none">
            <span className="block text-xl font-extrabold tracking-tight">
              Momozzy<span className="text-emerald-600">Care</span>
            </span>
            <span className="block text-[11px] font-semibold mt-1 text-slate-500">
              Cat Hotel &amp; Boarding
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `nl hover:text-emerald-600 transition-colors ${
                  isActive ? "on font-extrabold" : ""
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
              isOpenNow
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-slate-100 text-slate-600 border-slate-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isOpenNow ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
              }`}
            />
            {isOpenNow ? "Buka • 08–20 WIB" : "Tutup • Chat 24 Jam"}
          </span>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn px-5 py-2.5 text-sm"
          >
            Booking
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-lg border border-slate-200 bg-white text-lg"
            aria-label="Buka menu"
          >
            ☰
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-white rounded-2xl border border-slate-200 p-4 grid gap-3 text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => (isActive ? "text-emerald-700 font-extrabold" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <div
        className="absolute left-0 bottom-0 h-[3px] bg-emerald-500"
        style={{ width: `${scrollProgress}%` }}
      />
    </nav>
  );
}