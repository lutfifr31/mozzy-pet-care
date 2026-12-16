import React, { useEffect } from "react";
import { HashRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import Hero from "./component/hero.jsx";
import Fitur from "./component/fitur.jsx";
import Rutinitas from "./component/rutinitas.jsx";
import SyaratBooking from "./component/syaratBooking.jsx";
import HargaKalkulator from "./component/Hargakalkulator.jsx";
import PetBooking from "./component/PetBooking.jsx";
import Faq from "./component/Faq.jsx";
import Footer from "./component/Footer.jsx";
import PromoBanner from "./component/PromoBanner.jsx";
import FasilitasPage from "./page/FasilitasPage.jsx";
import GaleriPage from "./page/GaleriPage.jsx";
import PantauAnabulPage from "./page/PantauAnabulPage.jsx";
import KontakPage from "./page/KontakPage.jsx";
import LoginPage from "./page/LoginPage.jsx";
import DashboardPage from "./page/DashboardPage.jsx";
import ProfilePage from "./page/ProfilePage.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <div className="[&>section]:!py-12 md:[&>section]:!py-16">
      <Hero />
      <Fitur />
      <Rutinitas />
      <HargaKalkulator />
      <PetBooking />

      {/* Strip Akses Cepat ke Syarat & FAQ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-2xl bg-[#fce8c8]/75 border border-[#E0C375] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-hotel text-2xl font-bold text-[#4A0D18]">
              Masih ragu soal syarat kesehatan atau prosedur titip?
            </h3>
            <p className="text-sm text-[#4A0D18]/80 mt-1">
              Baca ketentuan vaksin, barang bawaan, dan jawaban pertanyaan yang paling sering ditanyakan cat parents.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/syarat"
              className="px-5 py-2.5 rounded-full text-sm font-bold bg-white text-[#4A0D18] border border-[#E0C375] hover:border-[#D92243] transition-colors"
            >
              Lihat Syarat &amp; Ketentuan
            </Link>
            <Link
              to="/faq"
              className="px-5 py-2.5 rounded-full text-sm font-bold bg-[#D92243] text-white hover:bg-[#b81835] transition-colors"
            >
              Buka FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FFF5E5] text-[#4A0D18]">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/fasilitas" element={<FasilitasPage />} />
            <Route path="/galeri" element={<GaleriPage />} />
            <Route
              path="/harga"
              element={
                <>
                  <PromoBanner />
                  <div className="[&>*:first-child]:!pt-6">
                    <HargaKalkulator />
                  </div>
                </>
              }
            />
            <Route
              path="/booking"
              element={
                <>
                  <PromoBanner />
                  <div className="[&>*:first-child]:!pt-6">
                    <PetBooking />
                  </div>
                </>
              }
            />
            <Route path="/pantau" element={<PantauAnabulPage />} />
            <Route
              path="/syarat"
              element={
                <div className="py-4">
                  <SyaratBooking />
                </div>
              }
            />
            <Route
              path="/faq"
              element={
                <div className="py-4">
                  <Faq />
                </div>
              }
            />
            <Route path="/kontak" element={<KontakPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}