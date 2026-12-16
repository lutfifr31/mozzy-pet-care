import React, { useState, useEffect } from "react";
import { CABANG_WA } from "../config/contact";

const DEFAULT_PET = { name: "", type: "Kucing", breed: "", note: "" };
const API_BASE_URL = "http://127.0.0.1:8000";

export default function PetBooking() {
  const todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4)
    .toISOString()
    .slice(0, 10);

  const [cabang, setCabang] = useState(
    () => localStorage.getItem("momozzy_book_cabang") || "sudirman"
  );
  const [ownerName, setOwnerName] = useState(
    () => localStorage.getItem("momozzy_book_owner") || ""
  );
  const [checkIn, setCheckIn] = useState(
    () => localStorage.getItem("momozzy_book_ci") || ""
  );
  const [checkOut, setCheckOut] = useState(
    () => localStorage.getItem("momozzy_book_co") || ""
  );
  const [pets, setPets] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("momozzy_book_pets"));
      return Array.isArray(saved) && saved.length > 0 ? saved : [{ ...DEFAULT_PET }];
    } catch {
      return [{ ...DEFAULT_PET }];
    }
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successCode, setSuccessCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serializedPets = JSON.stringify(pets);

  useEffect(() => {
    localStorage.setItem("momozzy_book_cabang", cabang);
    localStorage.setItem("momozzy_book_owner", ownerName);
    localStorage.setItem("momozzy_book_ci", checkIn);
    localStorage.setItem("momozzy_book_co", checkOut);
    localStorage.setItem("momozzy_book_pets", serializedPets);
  }, [cabang, ownerName, checkIn, checkOut, serializedPets]);

  const handleCheckInChange = (e) => {
    const val = e.target.value;
    setCheckIn(val);
    if (checkOut && val && checkOut <= val) {
      setCheckOut("");
    }
  };

  const updatePet = (index, field, value) => {
    setPets((prev) =>
      prev.map((pet, idx) => (idx === index ? { ...pet, [field]: value } : pet))
    );
  };

  const addPet = () => {
    if (pets.length >= 6) return;
    setPets((prev) => [...prev, { ...DEFAULT_PET }]);
  };

  const removePet = (index) => {
    if (pets.length <= 1) return;
    setPets((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleReset = () => {
    setCabang("sudirman");
    setOwnerName("");
    setCheckIn("");
    setCheckOut("");
    setPets([{ ...DEFAULT_PET }]);
    setErrorMsg("");
    setSuccessCode("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ownerName.trim() || !checkIn || !checkOut) {
      setErrorMsg("Lengkapi nama pemilik, tanggal check-in, dan tanggal check-out.");
      return;
    }
    if (checkOut <= checkIn) {
      setErrorMsg("Tanggal check-out harus setelah tanggal check-in.");
      return;
    }
    const emptyPet = pets.some((p) => !p.name.trim());
    if (emptyPet) {
      setErrorMsg("Isi semua nama anabul yang akan dititipkan.");
      return;
    }

    setErrorMsg("");
    setSuccessCode("");
    setIsSubmitting(true);

    const selectedCabang = CABANG_WA[cabang] || CABANG_WA.sudirman;

    let kodeBooking = "";
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branch_code: cabang,
          owner_name: ownerName.trim(),
          phone_number: "",
          check_in: checkIn,
          check_out: checkOut,
          pickup_service: false,
          grooming_service: false,
          total_price: 0,
          pets: pets.map((p) => ({
            name: p.name.trim(),
            type: p.type,
            breed: p.breed.trim(),
            note: p.note.trim(),
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Gagal menyimpan data booking.");
      }

      kodeBooking = data.booking_code;
      setSuccessCode(kodeBooking);
    } catch (err) {
      setErrorMsg(
        `Gagal menyambung ke server database (${err.message}). Pastikan backend FastAPI sedang berjalan.`
      );
      setIsSubmitting(false);
      return;
    } finally {
      setIsSubmitting(false);
    }

    const daftarAnabul = pets
      .map(
        (p, idx) =>
          `${idx + 1}. ${p.name.trim()} (${p.type}${
            p.breed.trim() ? ` - ${p.breed.trim()}` : ""
          })${p.note.trim() ? ` | Catatan: ${p.note.trim()}` : ""}`
      )
      .join("\n");

    const pesan =
      `Halo Momozzy Care, saya ingin reservasi penitipan:\n` +
      `• Kode Booking: ${kodeBooking}\n` +
      `• Cabang: ${selectedCabang.nama}\n` +
      `• Nama Pemilik: ${ownerName.trim()}\n` +
      `• Check-in: ${checkIn}\n` +
      `• Check-out: ${checkOut}\n` +
      `• Jumlah Anabul: ${pets.length} ekor\n\n` +
      `Detail Anabul:\n${daftarAnabul}\n\n` +
      `Mohon konfirmasi ketersediaan kamarnya ya!`;

    window.open(
      `https://wa.me/${selectedCabang.nomor}?text=${encodeURIComponent(pesan)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="booking" className="py-24 px-6 md:px-12 bg-emerald-50/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-3">
            RESERVASI ONLINE
          </span>
          <h2 className="fd text-3xl md:text-5xl font-extrabold text-emerald-950 mb-4">
            Booking Kamar Anabul
          </h2>
          <p className="text-slate-600 font-medium">
            Bisa daftarkan lebih dari satu anabul sekaligus dalam satu form reservasi.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[2rem] p-7 md:p-10 border-2 border-emerald-100 shadow-lg space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="fd text-xl font-extrabold text-emerald-950">
              Data Pemilik &amp; Jadwal
            </h3>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors"
            >
              Reset Form
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="lbl">
              Lokasi Cabang
              <select
                value={cabang}
                onChange={(e) => setCabang(e.target.value)}
                className="inp"
              >
                {Object.entries(CABANG_WA).map(([key, data]) => (
                  <option key={key} value={key}>
                    {data.nama}
                  </option>
                ))}
              </select>
            </label>

            <label className="lbl">
              Nama Pemilik
              <input
                type="text"
                required
                placeholder="Masukkan nama lengkapmu"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="inp"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="lbl">
              Tanggal Check-in
              <input
                type="date"
                required
                min={todayIso}
                value={checkIn}
                onChange={handleCheckInChange}
                className="inp"
              />
            </label>

            <label className="lbl">
              Tanggal Check-out
              <input
                type="date"
                required
                min={checkIn || todayIso}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="inp"
              />
            </label>
          </div>

          {/* Daftar Multi-Anabul */}
          <div className="pt-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="fd text-xl font-extrabold text-emerald-950">
                Profil Anabul ({pets.length})
              </h3>
              {pets.length < 6 && (
                <button
                  type="button"
                  onClick={addPet}
                  className="px-4 py-2 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-extrabold transition"
                >
                  + Tambah Anabul
                </button>
              )}
            </div>

            {pets.map((pet, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-800 uppercase">
                    🐾 Anabul #{idx + 1}
                  </span>
                  {pets.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePet(idx)}
                      className="text-xs font-extrabold text-rose-600 hover:underline"
                    >
                      Hapus
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="lbl">
                    Nama Anabul
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Mozzy"
                      value={pet.name}
                      onChange={(e) => updatePet(idx, "name", e.target.value)}
                      className="inp"
                    />
                  </label>

                  <label className="lbl">
                    Jenis Hewan
                    <select
                      value={pet.type}
                      onChange={(e) => updatePet(idx, "type", e.target.value)}
                      className="inp"
                    >
                      <option value="Kucing">Kucing</option>
                      <option value="Anjing Ras Kecil">Anjing Ras Kecil</option>
                      <option value="Kelinci">Kelinci</option>
                    </select>
                  </label>

                  <label className="lbl">
                    Ras / Warna
                    <input
                      type="text"
                      placeholder="Contoh: Persian"
                      value={pet.breed}
                      onChange={(e) => updatePet(idx, "breed", e.target.value)}
                      className="inp"
                    />
                  </label>
                </div>

                <label className="lbl">
                  Catatan Pakan / Kebiasaan Khusus
                  <input
                    type="text"
                    placeholder="Contoh: Makan 3x sehari, tidak boleh dicampur wetfood ikan"
                    value={pet.note}
                    onChange={(e) => updatePet(idx, "note", e.target.value)}
                    className="inp"
                  />
                </label>
              </div>
            ))}
          </div>

          {errorMsg && (
            <p className="text-sm font-bold text-rose-600 bg-rose-50 px-4 py-3 rounded-xl">
              ⚠️ {errorMsg}
            </p>
          )}

          {successCode && (
            <p className="text-sm font-bold text-emerald-800 bg-emerald-100 px-4 py-3 rounded-xl">
              ✅ Reservasi tersimpan di database dengan kode booking:{" "}
              <span className="font-mono underline">{successCode}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full py-4 text-base disabled:opacity-60"
          >
            {isSubmitting
              ? "⏳ Menyimpan ke Database..."
              : "💬 Kirim Reservasi ke WhatsApp Admin"}
          </button>
        </form>
      </div>
    </section>
  );
}