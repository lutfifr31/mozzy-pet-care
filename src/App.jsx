import React from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar.jsx'
import Hero from './component/hero.jsx'
import Fitur from './component/fitur.jsx'
import Rutinitas from './component/rutinitas.jsx'
import SyaratBooking from './component/syaratBooking.jsx'
import HargaKalkulator from './component/Hargakalkulator.jsx'
import PetBooking from './component/PetBooking.jsx'
import Faq from './component/Faq.jsx'
import Footer from './component/Footer.jsx'
import PromoBanner from './component/PromoBanner.jsx'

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
  )
}

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-white text-slate-800">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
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
            <Route path="/syarat" element={<div className="pt-20"><SyaratBooking /></div>} />
            <Route path="/faq" element={<div className="pt-20"><Faq /></div>} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}