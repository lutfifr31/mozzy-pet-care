import React, { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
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
    <>
      <Hero />
      <Fitur />
      <Rutinitas />
      <HargaKalkulator />
      <SyaratBooking />
      <PetBooking />
      <Faq />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-slate-800">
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
                <div className="pt-20">
                  <SyaratBooking />
                </div>
              }
            />
            <Route
              path="/faq"
              element={
                <div className="pt-20">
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