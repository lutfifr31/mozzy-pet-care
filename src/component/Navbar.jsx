import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const MENU_ITEMS = [
  { to: "/", label: "Beranda" },
  { to: "/fasilitas", label: "Fasilitas" },
  { to: "/galeri", label: "Galeri" },
  { to: "/harga", label: "Harga" },
  { to: "/booking", label: "Booking" },
  { to: "/pantau", label: "Pantau Anabul" },
  { to: "/syarat", label: "Syarat" },
  { to: "/faq", label: "FAQ" },
  { to: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <nav
      id="nav"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "s"
          : "bg-white/80 backdrop-blur-md py-4 border-b border-emerald-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl shadow-md shadow-emerald-500/20">
            🐾
          </span>
          <div className="leading-tight">
            <span className="fd text-lg md:text-xl font-extrabold text-emerald-950 block">
              Momozzy<span className="text-emerald-600">Care</span>
            </span>
            <span className="text-[11px] font-bold text-slate-400 block">
              Cat &amp; Pet Hotel
            </span>
          </div>
        </Link>

        {/* Menu Desktop */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {MENU_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nl px-3 py-1.5 rounded-full text-xs xl:text-sm font-bold transition ${
                  isActive
                    ? "on"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/60"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Tombol Kanan & Hamburger HP */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link to="/booking" className="btn px-4 py-2.5 text-xs md:text-sm">
            Booking
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden w-10 h-10 rounded-xl border-2 border-emerald-100 bg-white text-emerald-950 flex items-center justify-center font-extrabold text-lg"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-emerald-100 px-6 py-4 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-bold ${
                    isActive
                      ? "bg-emerald-100 text-emerald-800"
                      : "text-slate-700 hover:bg-emerald-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}