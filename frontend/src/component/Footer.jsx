import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-100 pt-16 pb-10 px-6 md:px-12 mt-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 pb-12 border-b border-emerald-800/80">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl">
              🐾
            </span>
            <span className="fd text-2xl font-extrabold text-white">
              MomozzyCare
            </span>
          </div>
          <p className="text-sm text-emerald-200 leading-relaxed max-w-sm">
            Hotel &amp; penitipan hewan privat di Jakarta Selatan. Kamar terpisah full AC 24 jam, bebas kontak silang, dan laporan harian untuk ketenangan pemilik.
          </p>
        </div>

        <div>
          <h3 className="text-white font-extrabold mb-4">Navigasi Halaman</h3>
          <ul className="grid grid-cols-2 gap-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-amber-300 transition">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/fasilitas" className="hover:text-amber-300 transition">
                Fasilitas
              </Link>
            </li>
            <li>
              <Link to="/galeri" className="hover:text-amber-300 transition">
                Galeri Kamar
              </Link>
            </li>
            <li>
              <Link to="/harga" className="hover:text-amber-300 transition">
                Tarif &amp; Kalkulator
              </Link>
            </li>
            <li>
              <Link to="/booking" className="hover:text-amber-300 transition">
                Form Booking
              </Link>
            </li>
            <li>
              <Link to="/pantau" className="hover:text-amber-300 transition">
                Pantau Anabul
              </Link>
            </li>
            <li>
              <Link to="/syarat" className="hover:text-amber-300 transition">
                Syarat &amp; Ketentuan
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-amber-300 transition">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/kontak" className="hover:text-amber-300 transition">
                Kontak &amp; Lokasi
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-extrabold mb-4">Lokasi &amp; Jam Buka</h3>
          <p className="text-sm text-emerald-200 leading-relaxed mb-3">
            Jl. Jend. Sudirman Kav. 28, Setiabudi, Jakarta Selatan
          </p>
          <p className="text-sm text-amber-300 font-bold mb-4">
            Buka Setiap Hari: 08.00 – 20.00 WIB
          </p>
          <Link to="/kontak" className="btn px-5 py-2.5 text-xs">
            📍 Lihat Info Cabang
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 text-center text-xs text-emerald-400">
        © {new Date().getFullYear()} Momozzy Care — Cat &amp; Pet Hotel. All rights reserved.
      </div>
    </footer>
  );
}