import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://127.0.0.1:8000";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!username.trim() || password.length < 6) {
      setError("Username wajib diisi dan password minimal 6 karakter.");
      return;
    }

    setLoading(true);
    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Autentikasi gagal. Periksa kembali akun.");
      }

      if (mode === "register") {
        setSuccessMsg("Akun staff berhasil dibuat. Silakan masuk menggunakan akun tersebut.");
        setMode("login");
        setPassword("");
        return;
      }

      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
      }
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        localStorage.setItem("user", JSON.stringify({ username: username.trim() }));
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-10 md:py-14 bg-[#FFF5E5]">
      <div className="max-w-md mx-auto px-4">
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E0C375] shadow-lg space-y-6">
          {/* Header Portal */}
          <div className="text-center space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fce8c8] text-[#4A0D18] border border-[#E0C375]">
              Portal Admin Momozzy
            </span>
            <h1 className="font-hotel text-3xl sm:text-4xl font-bold text-[#4A0D18]">
              {mode === "login" ? "Masuk ke Dashboard" : "Daftar Akun Staff"}
            </h1>
            <p className="text-sm text-[#4A0D18]/75">
              Kelola reservasi kamar anabul dan update laporan harian.
            </p>
          </div>

          {/* Switch Tab Login / Daftar Baru */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#FFF5E5] border border-[#E0C375]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setSuccessMsg("");
              }}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-[#D92243] text-white shadow-sm"
                  : "text-[#4A0D18] hover:bg-[#fce8c8]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
                setSuccessMsg("");
              }}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                mode === "register"
                  ? "bg-[#D92243] text-white shadow-sm"
                  : "text-[#4A0D18] hover:bg-[#fce8c8]"
              }`}
            >
              Daftar Baru
            </button>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#4A0D18] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl bg-[#FFF5E5]/60 border border-[#E0C375] px-4 py-2.5 text-sm text-[#4A0D18] placeholder:text-[#4A0D18]/45 focus:outline-none focus:border-[#D92243] focus:bg-white"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-[#D92243] px-4 py-2.5 text-xs font-semibold text-[#D92243]">
                {error}
              </div>
            )}

            {successMsg && (
              <div className="rounded-xl bg-amber-50 border border-[#F69D39] px-4 py-2.5 text-xs font-semibold text-[#4A0D18]">
                {successMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold bg-[#D92243] text-white shadow-md hover:bg-[#b81835] disabled:opacity-60 transition-all cursor-pointer"
            >
              {loading
                ? "Memproses..."
                : mode === "login"
                ? "🔒 Masuk Sekarang"
                : "✨ Buat Akun Staff"}
            </button>
          </form>

          {/* Info Akun Default Testing */}
          <div className="rounded-2xl bg-[#FFF5E5] border border-[#E0C375]/80 px-4 py-3 text-center">
            <p className="text-xs font-bold text-[#4A0D18]">Akun Default Testing:</p>
            <p className="text-xs text-[#4A0D18]/80 mt-0.5">
              Username: <strong className="text-[#D92243]">admin</strong> | Password:{" "}
              <strong className="text-[#D92243]">admin123</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}