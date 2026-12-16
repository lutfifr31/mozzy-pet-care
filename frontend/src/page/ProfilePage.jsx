import React, { useState, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

const API_BASE_URL = "http://127.0.0.1:8000";

export default function ProfilePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("momozzy_token");

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!token) return;

    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          localStorage.removeItem("momozzy_token");
          localStorage.removeItem("momozzy_user");
          window.dispatchEvent(new Event("momozzy-auth-change"));
          navigate("/login");
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Gagal memuat profil.");
        setProfile(data);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [token, navigate]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("momozzy_token");
    localStorage.removeItem("momozzy_user");
    window.dispatchEvent(new Event("momozzy-auth-change"));
    navigate("/login");
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 bg-emerald-50/60 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-[2rem] p-8 border-2 border-emerald-100 shadow-lg space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-extrabold shadow-md">
            👤
          </div>
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold mb-1">
              PROFIL TERAUTENTIKASI JWT
            </span>
            <h1 className="fd text-2xl font-extrabold text-emerald-950">
              {loading ? "Memuat..." : profile?.full_name || "Admin Momozzy"}
            </h1>
            <p className="text-xs font-bold text-slate-400">
              @{profile?.username || "-"}
            </p>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-bold text-rose-600 bg-rose-50 px-4 py-3 rounded-xl">
            ⚠️ {errorMsg}
          </p>
        )}

        {profile && (
          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500 font-semibold">User ID (DB)</span>
              <span className="font-mono font-extrabold text-emerald-900">#{profile.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-semibold">Username</span>
              <span className="font-bold text-slate-800">{profile.username}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-semibold">Terdaftar Sejak</span>
              <span className="font-semibold text-slate-700">
                {profile.created_at ? new Date(profile.created_at).toLocaleString("id-ID") : "-"}
              </span>
            </div>
            <div className="pt-2 border-t border-emerald-100">
              <span className="text-xs font-bold text-slate-500 block mb-1">
                Token JWT Aktif (Bearer):
              </span>
              <code className="block text-[11px] font-mono bg-white p-2.5 rounded-xl border border-emerald-100 text-emerald-800 break-all">
                {token.slice(0, 48)}...
              </code>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Link
            to="/dashboard"
            className="btn flex-1 py-3 text-center text-sm"
          >
            Ke Dashboard
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-700 text-sm font-extrabold transition"
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}