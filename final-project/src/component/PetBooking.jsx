import React, { useState, useEffect } from "react";

// Data Jenis Hewan & Harganya per Kelas (Reguler, VIP, VVIP)
const PET_TYPES = [
  { id: "kucing", name: "Kucing", emoji: "🐱", bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-800", basePrice: 50000, desc: "Satu kamar khusus anti-stres, AC & CCTV 24 jam." },
  { id: "anjing", name: "Anjing", emoji: "🐶", bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", basePrice: 75000, desc: "Area halaman bermain luas, berjalan pagi & sore." },
  { id: "kelinci", name: "Kelinci", emoji: "🐰", bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-800", basePrice: 40000, desc: "Kandang luas dengan pasokan rumput Timothy & wortel segar." },
  { id: "hamster", name: "Hamster", emoji: "🐹", bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", basePrice: 25000, desc: "Terrarium nyaman lengkap dengan mainan terowongan & serbuk kayu." },
  { id: "ikan", name: "Ikan Hias", emoji: "🐠", bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-800", basePrice: 30000, desc: "Akuarium khusus dengan filter air otomatis & kontrol suhu." },
];

const ROOM_CLASSES = [
  { 
    id: "reguler", 
    name: "Reguler Room", 
    multiplier: 1, 
    badge: "Standar Nyaman", 
    color: "border-slate-200 bg-white", 
    facilities: ["Ruang kandang khusus hewan", "Makanan & air minum berkualitas", "Tempat buang kotoran / litter box rutin dibersihkan"] 
  },
  { 
    id: "vip", 
    name: "VIP Room", 
    multiplier: 1.5, 
    badge: "Paling Populer ⭐", 
    color: "border-emerald-300 bg-emerald-50/40", 
    facilities: ["Ruang lebih luas & lega", "Area bermain harian (Playtime)", "Update foto & video kondisi 2× sehari", "Pembersihan kandang berkala"] 
  },
  { 
    id: "vvip", 
    name: "VVIP Room", 
    multiplier: 2.2, 
    badge: "Kemewahan Penuh 👑", 
    color: "border-amber-300 bg-amber-50/40", 
    facilities: ["Ruang hangat khusus ber-AC & Air Purifier", "Free Grooming & Spa mingguan", "CCTV privat 24 jam bisa dipantau dari HP", "Kasur ortopedi & menu makanan premium custom"] 
  },
];

const WA_NUMBER = "6285776486667";

export default function PetBooking() {
  const [selectedPet, setSelectedPet] = useState(() => localStorage.getItem("momozzy_pet") || "kucing");
  const [selectedRoom, setSelectedRoom] = useState(() => localStorage.getItem("momozzy_room") || "vip");
  const [nights, setNights] = useState(() => Number(localStorage.getItem("momozzy_nights")) || 2);
  const [petName, setPetName] = useState(() => localStorage.getItem("momozzy_petname") || "");

  useEffect(() => {
    localStorage.setItem("momozzy_pet", selectedPet);
    localStorage.setItem("momozzy_room", selectedRoom);
    localStorage.setItem("momozzy_nights", String(nights));
    localStorage.setItem("momozzy_petname", petName);

    const currentPetObj = PET_TYPES.find(p => p.id === selectedPet);
    document.title = `Booking ${currentPetObj?.name || "Hewan"} (${selectedRoom.toUpperCase()}) - Momozzy Care`;
  }, [selectedPet, selectedRoom, nights, petName]);

  const activePet = PET_TYPES.find(p => p.id === selectedPet) || PET_TYPES[0];
  const activeRoom = ROOM_CLASSES.find(r => r.id === selectedRoom) || ROOM_CLASSES[1];

  const calculatedTotal = Math.round(activePet.basePrice * activeRoom.multiplier * nights);
  const formatRp = (n) => "Rp" + n.toLocaleString("id-ID");

  const waMessage = `Halo Momozzy Care, aku mau booking penitipan hewan.\n` +
    `• Jenis Hewan: ${activePet.name} ${activePet.emoji}\n` +
    (petName.trim() ? `• Nama Peliharaan: ${petName.trim()}\n` : ``) +
    `• Kelas Kamar: ${activeRoom.name}\n` +
    `• Durasi: ${nights} malam\n` +
    `• Estimasi Biaya: ${formatRp(calculatedTotal)}\n` +
    `Mohon info ketersediaan slotnya ya!`;

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-4 py-1.5 rounded-full inline-block mb-4">
          Sistem Reservasi Multi-Hewan 🐾
        </span>
        <h1 className="fd text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
          Pilih Hewan &amp; Kelas Ruanganmu
        </h1>
        <p className="text-slate-600 text-base">
          Setiap jenis hewan mendapatkan penanganan khusus, higienis, dan pengawasan langsung oleh tenaga berpengalaman.
        </p>
      </div>

      {/* TAHAP 1: PILIH JENIS HEWAN */}
      <div className="mb-12">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          1. Pilih Jenis Hewan Peliharaan
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {PET_TYPES.map((pet) => {
            const isSelected = selectedPet === pet.id;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => setSelectedPet(pet.id)}
                className={`p-5 rounded-2xl border-2 text-center transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                  isSelected
                    ? "border-emerald-600 bg-emerald-50/80 shadow-lg shadow-emerald-500/10 scale-105"
                    : "border-slate-200 bg-white hover:border-emerald-300"
                }`}
              >
                <span className="text-4xl filter drop-shadow-md">{pet.emoji}</span>
                <div>
                  <h3 className="font-extrabold text-slate-900">{pet.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Mulai {formatRp(pet.basePrice)}/mlm</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAHAP 2: PILIH KELAS KANDANG / RUANGAN */}
      <div className="mb-12">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          2. Pilih Kelas Ruangan Pet Hotel ({activePet.name} {activePet.emoji})
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {ROOM_CLASSES.map((room) => {
            const isSelected = selectedRoom === room.id;
            const roomPrice = Math.round(activePet.basePrice * room.multiplier);
            return (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(room.id)}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all duration-200 relative flex flex-col justify-between ${
                  isSelected
                    ? "border-emerald-600 bg-emerald-50/60 shadow-xl shadow-emerald-600/10 ring-2 ring-emerald-500/20"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    Dipilih ✓
                  </span>
                )}
                <div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full inline-block mb-3">
                    {room.badge}
                  </span>
                  <h3 className="fd text-2xl font-extrabold text-slate-900 mb-1">{room.name}</h3>
                  <p className="text-2xl font-black text-emerald-700 mb-4">
                    {formatRp(roomPrice)} <span className="text-xs font-normal text-slate-500">/ malam</span>
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-600 mb-6 border-t border-slate-100 pt-4">
                    {room.facilities.map((fac, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{fac}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className={`w-full py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isSelected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {isSelected ? "Kelas Aktif" : "Pilih Kelas Ini"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* TAHAP 3: DETAIL TAMBAHAN & RINGKASAN ESTIMASI BIAYA */}
      <div className="bg-emerald-950 text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full inline-block mb-3">
            Ringkasan &amp; Konfirmasi
          </span>
          <h2 className="fd text-3xl md:text-4xl font-extrabold mb-3">
            Siap titipkan {activePet.name} kesayangan?
          </h2>
          <p className="text-emerald-100/80 text-sm leading-relaxed mb-6">
            {activePet.desc} Semua fasilitas di kelas <b className="text-amber-300">{activeRoom.name}</b> sudah disesuaikan secara higienis.
          </p>

          <div className="space-y-4 max-w-md">
            <label className="block text-xs font-bold text-emerald-200">
              Nama Peliharaan (Opsional)
              <input
                type="text"
                placeholder="Contoh: Miko / Brownie"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="mt-1.5 w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-emerald-300/50 font-semibold focus:outline-none focus:border-emerald-400"
              />
            </label>

            <label className="block text-xs font-bold text-emerald-200">
              Durasi Menginap
              <div className="flex items-center gap-4 mt-2">
                <button
                  type="button"
                  onClick={() => setNights(n => Math.max(1, n - 1))}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-lg flex items-center justify-center transition"
                >
                  −
                </button>
                <b className="text-xl text-amber-300 font-extrabold">{nights} Malam</b>
                <button
                  type="button"
                  onClick={() => setNights(n => Math.min(30, n + 1))}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-lg flex items-center justify-center transition"
                >
                  +
                </button>
              </div>
            </label>
          </div>
        </div>

        <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-xl">
          <h3 className="font-extrabold text-xl mb-4 pb-3 border-b border-slate-100 flex justify-between items-center">
            <span>Rincian Biaya</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-bold">
              {activePet.emoji} {activePet.name}
            </span>
          </h3>
          <div className="space-y-3 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-slate-500">Jenis Hewan &amp; Kelas:</span>
              <span className="font-bold">{activePet.name} ({activeRoom.name})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tarif per malam:</span>
              <span className="font-bold">{formatRp(Math.round(activePet.basePrice * activeRoom.multiplier))}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Durasi Titip:</span>
              <span className="font-bold">{nights} Malam</span>
            </div>
          </div>
          <div className="border-t border-dashed border-slate-200 pt-4 mb-6 flex justify-between items-end">
            <div>
              <p className="text-xs text-slate-500">Total Estimasi</p>
              <p className="fd text-3xl font-black text-emerald-700">{formatRp(calculatedTotal)}</p>
            </div>
            <span className="text-xs text-emerald-600 font-bold">✓ Termasuk PPN &amp; Perawatan</span>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full py-4 text-base shadow-lg shadow-emerald-600/20 text-center block"
          >
            💬 Kirim Booking via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}