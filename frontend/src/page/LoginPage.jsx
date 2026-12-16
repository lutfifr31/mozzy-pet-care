import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { loginSchema, registerSchema } from "../schemas/authSchema";

const API_BASE_URL = "http://127.0.0.1:8000";

export default function LoginPage() {
  const navigate = useNavigate();
  const existingToken = localStorage.getItem("momozzy_token");

  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  if (existingToken) {
    return <Navigate to="/dashboard" replace />;
  }

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (mode === "register") {
      const parsed = registerSchema.safeParse({ fullName, username, password });
      if (!parsed.success) {
        setErrorMsg(parsed.error.issues[0]?.message || "Data registrasi belum valid.");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: parsed.data.fullName,
            username: parsed.data.username,
            password: parsed.data.password,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Gagal mendaftar akun.");

        setSuccessMsg("Akun berhasil dibuat! Silakan login pakai username dan password barumu.");
        setMode("login");
        setPassword("");
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }

    const parsed = loginSchema.safeParse({ username, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || "Username atau password belum valid.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Login gagal.");

      localStorage.setItem("momozzy_token", data.access_token);
      localStorage.setItem("momozzy_user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("momozzy-auth-change"));
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 bg-emerald-50/60 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-[2rem] p-8 border-2 border-emerald-100 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            PORTAL ADMIN MOMOZZY
          </span>
          <h1 className="fd text-2xl md:text-3xl font-extrabold text-emerald-950">
            {mode === "login" ? "Masuk ke Dashboard" : "Daftar Akun Staff"}
          </h1>
          <p className="text-xs md:text-sm text-slate-500 font-medium">
            Kelola reservasi kamar anabul dan update laporan harian.
          </p>
        </div>

        {/* Toggle Tab Login / Register */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-emerald-50">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              mode === "login"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-900 hover:bg-emerald-100/70"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              mode === "register"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-900 hover:bg-emerald-100/70"
            }`}
          >
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === "register" && (
            <label className="lbl">
              Nama Lengkap
              <input
                type="text"
                placeholder="Contoh: Sutan Lutfi"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="inp"
              />
            </label>
          )}

          <label className="lbl">
            Username
            <input
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="inp"
            />
          </label>

          <label className="lbl">
            Password
            <input
              type="password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="inp"
            />
          </label>

          {errorMsg && (
            <p className="text-xs font-bold text-rose-600 bg-rose-50 px-4 py-3 rounded-xl">
              ⚠️ {errorMsg}
            </p>
          )}

          {successMsg && (
            <p className="text-xs font-bold text-emerald-800 bg-emerald-100 px-4 py-3 rounded-xl">
              ✅ {successMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn w-full py-3.5 text-sm disabled:opacity-60"
          >
            {loading
              ? "⏳ Memproses..."
              : mode === "login"
              ? "🔐 Masuk Sekarang"
              : "✨ Buat Akun"}
          </button>
        </form>

        {mode === "login" && (
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
            <span className="font-extrabold text-emerald-900 block mb-0.5">
              Akun Default Testing:
            </span>
            Username: <code className="font-mono font-bold text-emerald-700">admin</code> | Password:{" "}
            <code className="font-mono font-bold text-emerald-700">admin123</code>
          </div>
        )}
      </div>
    </section>
  );
}