import React, { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";

const API_BASE_URL = "http://127.0.0.1:8000";

const CABANG_OPTIONS = [
  "Cabang Utama — Sudirman, Jakarta Selatan",
  "Cabang Bogor — Bojong Gede, Kab. Bogor",
];

const INITIAL_PET = {
  nama: "",
  jenis: "Kucing",
  ras: "",
  catatan: "",
};

const bookingSchema = z
  .object({
    cabang: z.string().min(1, "Pilih lokasi cabang terlebih dahulu."),
    nama_pemilik: z.string().min(2, "Nama lengkap pemilik minimal 2 karakter."),
    no_hp: z
      .string()
      .min(8, "Nomor WhatsApp minimal 8 digit.")
      .regex(/^[0-9+\-\s]+$/, "Format nomor WhatsApp tidak valid."),
    check_in: z.string().min(1, "Tanggal check-in wajib diisi."),
    check_out: z.string().min(1, "Tanggal check-out wajib diisi."),
    anabul: z
      .array(
        z.object({
          nama: z.string().min(1, "Nama anabul wajib diisi."),
          jenis: z.string().min(1),
          ras: z.string().optional().default("Domestik / Mix"),
          catatan: z.string().optional().default(""),
        })
      )
      .min(1, "Minimal tambahkan 1 anabul."),
  })
  .refine((data) => data.check_out >= data.check_in, {
    message: "Tanggal check-out tidak boleh lebih awal dari check-in.",
    path: ["check_out"],
  });

export default function PetBooking() {
  const [cabang, setCabang] = useState(CABANG_OPTIONS[0]);
  const [namaPemilik, setNamaPemilik] = useState("");
  const [noHp, setNoHp] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [pets, setPets] = useState([{ ...INITIAL_PET }]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  const handlePetChange = (index, field, value) => {
    setPets((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const addPet = () => {
    setPets((prev) => [...prev, { ...INITIAL_PET }]);
  };

  const removePet = (index) => {
    if (pets.length <= 1) return;
    setPets((prev) => prev.filter((_, idx) => idx !== index));
  };

  const resetForm = () => {
    setCabang(CABANG_OPTIONS[0]);
    setNamaPemilik("");
    setNoHp("");
    setCheckIn("");
    setCheckOut("");
    setPets([{ ...INITIAL_PET }]);
    setErrors({});
    setBookingResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const payload = {
      cabang,
      nama_pemilik: namaPemilik.trim(),
      no_hp: noHp.trim() || "081200000000",
      check_in: checkIn,
      check_out: checkOut,
      anabul: pets.map((p) => ({
        nama: p.nama.trim(),
        jenis: p.jenis,
        ras: p.ras.trim() || "Domestik / Mix",
        catatan: p.catatan.trim(),
      })),
    };

    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = {};
      parsed.error.issues.forEach((err) => {
        const key = err.path.join(".");
        if (!fieldErrors[key]) fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Gagal menyimpan reservasi ke server.");
      }

      setBookingResult(data);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-12 md:py-16 bg-[#FFF5E5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
            Reservasi Suite Online
          </span>
          <h2 className="font-hotel text-3xl sm:text-4xl font-bold text-[#4A0D18] mt-2">
            Booking Kamar Anabul
          </h2>
          <p className="text-sm sm:text-base text-[#4A0D18]/80 mt-1.5">
            Isi jadwal menginap dan data anabul untuk mendapatkan kode booking pemantauan real-time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E0C375] shadow-md space-y-6"
        >
          <div>
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#E0C375]/60">
              <h3 className="font-hotel text-2xl font-bold text-[#4A0D18]">
                Data Pemilik &amp; Jadwal
              </h3>
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-bold text-[#D92243] hover:underline cursor-pointer"
              >
                Reset Form
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Lokasi Cabang
                </label>
                <select
                  value={cabang}
                  onChange={(e) => setCabang(e.target.value)}
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm font-medium text-[#4A0D18] focus:outline-none focus:border-[#D92243] focus:bg-white"
                >
                  {CABANG_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Nama Lengkap Pemilik
                </label>
                <input
                  type="text"
                  value={namaPemilik}
                  onChange={(e) => setNamaPemilik(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
                />
                {errors.nama_pemilik && (
                  <p className="text-xs font-semibold text-[#D92243] mt-1">{errors.nama_pemilik}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  type="tel"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
                />
                {errors.no_hp && (
                  <p className="text-xs font-semibold text-[#D92243] mt-1">{errors.no_hp}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Tanggal Check-in
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] focus:outline-none focus:border-[#D92243] focus:bg-white"
                />
                {errors.check_in && (
                  <p className="text-xs font-semibold text-[#D92243] mt-1">{errors.check_in}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                  Tanggal Check-out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] focus:outline-none focus:border-[#D92243] focus:bg-white"
                />
                {errors.check_out && (
                  <p className="text-xs font-semibold text-[#D92243] mt-1">{errors.check_out}</p>
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-hotel text-2xl font-bold text-[#4A0D18]">
                Profil Anabul ({pets.length})
              </h3>
              <button
                type="button"
                onClick={addPet}
                className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375] hover:border-[#D92243] transition-colors cursor-pointer"
              >
                + Tambah Anabul
              </button>
            </div>

            <div className="space-y-4">
              {pets.map((pet, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FFF5E5]/75 p-5 border border-[#E0C375] space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#D92243]">
                      🐾 Anabul #{idx + 1} (1 Kamar Privat)
                    </span>
                    {pets.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePet(idx)}
                        className="text-xs font-bold text-[#D92243] hover:underline cursor-pointer"
                      >
                        Hapus
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4A0D18] mb-1.5">
                        Nama Anabul
                      </label>
                      <input
                        type="text"
                        value={pet.nama}
                        onChange={(e) => handlePetChange(idx, "nama", e.target.value)}
                        placeholder="Contoh: Mozzy"
                        className="w-full rounded-xl bg-white border border-[#E0C375] px-3.5 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243]"
                      />
                      {errors[`anabul.${idx}.nama`] && (
                        <p className="text-xs font-semibold text-[#D92243] mt-1">
                          {errors[`anabul.${idx}.nama`]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4A0D18] mb-1.5">
                        Jenis Hewan
                      </label>
                      <select
                        value={pet.jenis}
                        onChange={(e) => handlePetChange(idx, "jenis", e.target.value)}
                        className="w-full rounded-xl bg-white border border-[#E0C375] px-3.5 py-2.5 text-sm text-[#4A0D18] focus:outline-none focus:border-[#D92243]"
                      >
                        <option value="Kucing">Kucing</option>
                        <option value="Kitten">Kitten (&lt; 6 Bulan)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4A0D18] mb-1.5">
                        Ras / Warna Bulu
                      </label>
                      <input
                        type="text"
                        value={pet.ras}
                        onChange={(e) => handlePetChange(idx, "ras", e.target.value)}
                        placeholder="Contoh: Persian Peaknose"
                        className="w-full rounded-xl bg-white border border-[#E0C375] px-3.5 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4A0D18] mb-1.5">
                      Catatan Pakan / Kebiasaan Khusus
                    </label>
                    <input
                      type="text"
                      value={pet.catatan}
                      onChange={(e) => handlePetChange(idx, "catatan", e.target.value)}
                      placeholder="Contoh: Makan dry food 3x sehari, tidak boleh minum susu"
                      className="w-full rounded-xl bg-white border border-[#E0C375] px-3.5 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {errors.submit && (
            <div className="rounded-xl bg-rose-50 border border-[#D92243] px-4 py-3 text-xs font-semibold text-[#D92243]">
              {errors.submit}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold bg-[#D92243] text-white shadow-md hover:bg-[#b81835] disabled:opacity-60 transition-all cursor-pointer"
            >
              {loading ? "Menyimpan Reservasi..." : "Konfirmasi & Buat Kode Booking"}
            </button>
          </div>

          {bookingResult && (
            <div className="rounded-2xl bg-[#4A0D18] text-[#FFF5E5] p-5 border border-[#E0C375] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#F69D39] font-bold">
                  Reservasi Berhasil Tersimpan!
                </p>
                <p className="font-hotel text-2xl font-bold text-white mt-0.5">
                  Kode Booking: {bookingResult.booking_code}
                </p>
                <p className="text-xs text-[#FFF5E5]/80 mt-1">
                  Simpan kode ini untuk memantau laporan harian anabul secara real-time.
                </p>
              </div>
              <Link
                to="/pantau"
                className="whitespace-nowrap px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#F69D39] text-[#4A0D18] hover:bg-[#e87a1e] transition-colors"
              >
                Pantau Sekarang →
              </Link>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}