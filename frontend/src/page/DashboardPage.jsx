import React, { useState, useEffect, useCallback } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { dailyReportSchema } from "../schemas/authSchema";

const API_BASE_URL = "http://127.0.0.1:8000";
const STATUS_OPTIONS = ["PENDING", "CONFIRMED", "CHECKED_IN", "COMPLETED", "CANCELLED"];

const STATUS_BADGE = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-sky-100 text-sky-800",
  CHECKED_IN: "bg-emerald-100 text-emerald-800",
  COMPLETED: "bg-slate-200 text-slate-700",
  CANCELLED: "bg-rose-100 text-rose-700",
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("momozzy_token");
  const savedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("momozzy_user")) || {};
    } catch {
      return {};
    }
  })();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [toastMsg, setToastMsg] = useState("");

  // State form laporan harian
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [appetiteStatus, setAppetiteStatus] = useState("Lahap 100%");
  const [healthStatus, setHealthStatus] = useState("Sehat & Aktif");
  const [activityNote, setActivityNote] = useState("");
  const [reportError, setReportError] = useState("");
  const [submittingReport, setSubmittingReport] = useState(false);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("momozzy_token");
    localStorage.removeItem("momozzy_user");
    window.dispatchEvent(new Event("momozzy-auth-change"));
    navigate("/login");
  }, [navigate]);

  const fetchBookings = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Gagal memuat data reservasi.");
      setBookings(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, handleLogout]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleStatusChange = async (bookingId, newStatus) => {
    setToastMsg("");
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/bookings/${bookingId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Gagal memperbarui status.");

      setBookings((prev) =>
        prev.map((item) =>
          item.booking_id === bookingId ? { ...item, status: data.status } : item
        )
      );
      setToastMsg(`Status booking #${bookingId} diubah menjadi ${data.status}.`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const openReportForm = (booking) => {
    setSelectedBooking(booking);
    setAppetiteStatus("Lahap 100%");
    setHealthStatus("Sehat & Aktif");
    setActivityNote("");
    setReportError("");
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setReportError("");
    setToastMsg("");

    const parsed = dailyReportSchema.safeParse({
      bookingId: selectedBooking.booking_id,
      appetiteStatus,
      healthStatus,
      activityNote,
    });

    if (!parsed.success) {
      setReportError(parsed.error.issues[0]?.message || "Form laporan belum valid.");
      return;
    }

    setSubmittingReport(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          booking_id: parsed.data.bookingId,
          appetite_status: parsed.data.appetiteStatus,
          health_status: parsed.data.healthStatus,
          activity_note: parsed.data.activityNote,
        }),
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Gagal menyimpan laporan.");

      setToastMsg(
        `Laporan harian untuk ${selectedBooking.booking_code} tersimpan! Cek di halaman Pantau Anabul.`
      );
      setSelectedBooking(null);
    } catch (err) {
      setReportError(err.message);
    } finally {
      setSubmittingReport(false);
    }
  };

  return (
    <section className="min-h-screen pt-28 pb-20 px-6 md:px-12 bg-emerald-50/50">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Dashboard */}
        <div className="bg-white rounded-[2rem] p-6 md:p-8 border-2 border-emerald-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-2">
              ADMIN DASHBOARD • JWT PROTECTED
            </span>
            <h1 className="fd text-2xl md:text-3xl font-extrabold text-emerald-950">
              Halo, {savedUser.full_name || "Admin Momozzy"} 👋
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Total {bookings.length} reservasi tercatat di database PostgreSQL.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={fetchBookings}
              className="px-4 py-2.5 rounded-full border-2 border-emerald-200 text-emerald-800 text-xs font-extrabold hover:bg-emerald-50 transition"
            >
              🔄 Refresh Data
            </button>
            <Link
              to="/profile"
              className="px-4 py-2.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold hover:bg-emerald-200 transition"
            >
              👤 Profil Akun
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold hover:bg-rose-200 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {toastMsg && (
          <p className="text-sm font-bold text-emerald-800 bg-emerald-100 px-5 py-3.5 rounded-2xl">
            ✅ {toastMsg}
          </p>
        )}

        {errorMsg && (
          <p className="text-sm font-bold text-rose-600 bg-rose-50 px-5 py-3.5 rounded-2xl">
            ⚠️ {errorMsg}
          </p>
        )}

        {/* Form Input Laporan Harian */}
        {selectedBooking && (
          <form
            onSubmit={handleReportSubmit}
            noValidate
            className="bg-white rounded-[2rem] p-6 md:p-8 border-2 border-emerald-300 shadow-lg space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="fd text-xl font-extrabold text-emerald-950">
                📝 Input Laporan Harian — {selectedBooking.booking_code} ({selectedBooking.owner_name})
              </h2>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="text-xs font-extrabold text-slate-400 hover:text-rose-500"
              >
                Tutup ✕
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <label className="lbl">
                Status Nafsu Makan
                <select
                  value={appetiteStatus}
                  onChange={(e) => setAppetiteStatus(e.target.value)}
                  className="inp"
                >
                  <option value="Lahap 100%">Lahap 100%</option>
                  <option value="Makan 75% (Normal)">Makan 75% (Normal)</option>
                  <option value="Sedikit Pemilih (Perlu Suap)">Sedikit Pemilih (Perlu Suap)</option>
                </select>
              </label>

              <label className="lbl">
                Kondisi Kesehatan
                <input
                  type="text"
                  value={healthStatus}
                  onChange={(e) => setHealthStatus(e.target.value)}
                  className="inp"
                />
              </label>
            </div>

            <label className="lbl">
              Catatan Aktivitas Anabul
              <input
                type="text"
                placeholder="Contoh: Bermain kejar bola bulu di ruang bermain dan tidur nyenyak"
                value={activityNote}
                onChange={(e) => setActivityNote(e.target.value)}
                className="inp"
              />
            </label>

            {reportError && (
              <p className="text-xs font-bold text-rose-600 bg-rose-50 px-4 py-2.5 rounded-xl">
                ⚠️ {reportError}
              </p>
            )}

            <button
              type="submit"
              disabled={submittingReport}
              className="btn px-6 py-3 text-sm disabled:opacity-60"
            >
              {submittingReport ? "⏳ Menyimpan..." : "Simpan Laporan Harian"}
            </button>
          </form>
        )}

        {/* Tabel Daftar Reservasi */}
        <div className="bg-white rounded-[2rem] border-2 border-emerald-100 shadow-sm overflow-hidden">
          {loading ? (
            <p className="p-8 text-center text-sm font-bold text-slate-500">
              ⏳ Memuat data reservasi dari PostgreSQL...
            </p>
          ) : bookings.length === 0 ? (
            <p className="p-8 text-center text-sm font-bold text-slate-500">
              Belum ada data reservasi masuk.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-emerald-50/80 border-b border-emerald-100 text-xs font-extrabold text-emerald-950 uppercase">
                    <th className="py-4 px-5">Kode</th>
                    <th className="py-4 px-5">Pemilik &amp; Cabang</th>
                    <th className="py-4 px-5">Anabul</th>
                    <th className="py-4 px-5">Jadwal</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {bookings.map((b) => (
                    <tr key={b.booking_id} className="hover:bg-emerald-50/30">
                      <td className="py-4 px-5 font-mono font-extrabold text-emerald-800">
                        {b.booking_code}
                      </td>
                      <td className="py-4 px-5">
                        <span className="font-bold text-slate-800 block">{b.owner_name}</span>
                        <span className="text-xs text-slate-500">{b.branch_name}</span>
                      </td>
                      <td className="py-4 px-5">
                        {b.pets?.map((p, i) => (
                          <span
                            key={i}
                            className="inline-block mr-1.5 mb-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-bold text-emerald-900"
                          >
                            {p.pet_name} ({p.pet_type})
                          </span>
                        ))}
                      </td>
                      <td className="py-4 px-5 text-xs font-semibold text-slate-600">
                        {b.check_in} → {b.check_out}
                      </td>
                      <td className="py-4 px-5">
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.booking_id, e.target.value)}
                          className={`px-3 py-1.5 rounded-full text-xs font-extrabold border-0 cursor-pointer ${
                            STATUS_BADGE[b.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5">
                        <button
                          type="button"
                          onClick={() => openReportForm(b)}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"
                        >
                          + Laporan Harian
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}