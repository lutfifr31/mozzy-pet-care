import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { label: "Beranda", to: "/" },
  { label: "Fasilitas", to: "/fasilitas" },
  { label: "Galeri", to: "/galeri" },
  { label: "Harga", to: "/harga" },
  { label: "Booking", to: "/booking" },
  { label: "Pantau Anabul", to: "/pantau" },
  { label: "Syarat", to: "/syarat" },
  { label: "FAQ", to: "/faq" },
  { label: "Kontak", to: "/kontak" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header className="relative w-full bg-[#FFF5E5] border-b border-[#E0C375]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo Brand Kiri */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 rounded-full bg-[#D92243] flex items-center justify-center text-white shadow-sm group-hover:bg-[#b81835] transition-colors">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
              <circle cx="7.5" cy="8" r="2" />
              <circle cx="12" cy="6.5" r="2" />
              <circle cx="16.5" cy="8" r="2" />
              <circle cx="5.5" cy="12.5" r="1.8" />
              <path d="M12 11c-3.2 0-5.5 2.2-5.5 4.8 0 1.7 1.4 2.7 3 2.7.9 0 1.7-.4 2.5-.4s1.6.4 2.5.4c1.6 0 3-1 3-2.7 0-2.6-2.3-4.8-5.5-4.8z" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-2xl font-bold tracking-tight text-[#4A0D18] font-hotel">
              Momozzy<span className="text-[#D92243]">Care</span>
            </span>
            <span className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#7a1226]/80">
              Cat &amp; Pet Hotel
            </span>
          </div>
        </Link>

        {/* Grup Kanan: Menu Navigasi + Tombol Login & Booking Rata Kanan */}
        <div className="ml-auto flex items-center gap-5">
          <nav className="hidden 2xl:flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm font-semibold transition-colors py-1 border-b-2 ${
                    isActive
                      ? "text-[#D92243] border-[#D92243]"
                      : "text-[#4A0D18]/85 border-transparent hover:text-[#D92243]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375] hover:bg-[#f69d39]/25 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold bg-white text-[#4A0D18] border border-[#E0C375] hover:border-[#D92243] transition-colors"
                >
                  Profil
                </Link>
              </>
            ) : (
              <Link
                to="/login"
                className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-white text-[#4A0D18] border border-[#E0C375] hover:border-[#D92243] hover:text-[#D92243] transition-colors"
              >
                Login
              </Link>
            )}

            <Link
              to="/booking"
              className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-[#D92243] text-white shadow-sm hover:bg-[#b81835] transition-colors"
            >
              Booking
            </Link>
          </div>

          {/* Tombol Hamburger di Samping Kanan */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="2xl:hidden p-2 rounded-xl border border-[#E0C375] bg-white text-[#4A0D18] hover:bg-[#fce8c8] transition-colors shrink-0 cursor-pointer"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Latar Burgundy */}
      {menuOpen && (
        <div className="2xl:hidden bg-[#4A0D18] text-[#FFF5E5] border-t border-[#E0C375]/40 px-4 pt-3.5 pb-5 space-y-2.5 shadow-lg">
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#D92243] text-white shadow-xs"
                      : "text-[#FFF5E5]/90 hover:bg-white/10 hover:text-[#F69D39]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="max-w-7xl mx-auto pt-3 border-t border-[#E0C375]/25 flex md:hidden flex-wrap items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 rounded-full text-sm font-bold bg-[#fce8c8] text-[#4A0D18]"
                >
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="px-4 py-2 rounded-full text-sm font-bold bg-white/15 text-[#FFF5E5] border border-[#E0C375]/40"
                >
                  Profil
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full text-sm font-bold bg-[#D92243] text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-sm font-bold bg-white/15 text-[#FFF5E5] border border-[#E0C375]/40"
              >
                Login
              </Link>
            )}
            <Link
              to="/booking"
              className="px-5 py-2 rounded-full text-sm font-bold bg-[#D92243] text-white"
            >
              Booking Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}