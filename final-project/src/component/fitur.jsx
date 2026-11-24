import React from "react";

export default function Fitur() {
  return (
    <>
      <section className="bg-emerald-950 text-white px-6 md:px-12 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10 text-center md:text-left">
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
            <b className="fd text-4xl text-amber-300 block mb-1">24 jam</b>
            <p className="text-sm text-emerald-100/80 font-medium">AC dan CCTV menyala penuh</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
            <b className="fd text-4xl text-amber-300 block mb-1">2×</b>
            <p className="text-sm text-emerald-100/80 font-medium">Cek kondisi tiap hari, pagi &amp; sore</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
            <b className="fd text-4xl text-amber-300 block mb-1">1 : 1</b>
            <p className="text-sm text-emerald-100/80 font-medium">Satu kamar khusus satu kucing</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
            <b className="fd text-4xl text-amber-300 block mb-1">7+ malam</b>
            <p className="text-sm text-emerald-100/80 font-medium">Bonus Grooming spesial gratis</p>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Kenapa Harus Pilih Kami?
          </span>
          <h2 className="fd text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Nitip anabul itu bukan cuma soal ada tempat kosong.
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Kamu titip karena harus pergi: mudik, dinas, atau liburan. Tapi kekhawatiran ini pasti sering muncul di kepala:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-[2rem] border-2 border-purple-100 shadow-xl shadow-purple-500/5 hover:-translate-y-1.5 transition-transform duration-300">
            <svg viewBox="0 0 400 228" role="img" aria-label="Kucing stres" className="w-full h-48 rounded-2xl mb-6 object-cover">
              <rect width="400" height="228" fill="#EDE9FE" />
              <rect y="200" width="400" height="28" fill="#DDD6FE" />
              <g transform="translate(30 -20) scale(.85)">
                <use href="#cat" /><use href="#nw" />
                <circle cx="178" cy="118" r="10" fill="#fff" /><circle cx="222" cy="118" r="10" fill="#fff" />
                <circle cx="180" cy="120" r="4.5" fill="#3b2412" /><circle cx="220" cy="120" r="4.5" fill="#3b2412" />
                <path d="M250 92q8 12 0 20q-8-8 0-20z" fill="#7DD3FC" />
              </g>
            </svg>
            <h3 className="font-extrabold text-xl mb-3 text-slate-900">Takut anabul stres di tempat baru?</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Kucing itu sangat teritorial. Lingkungan asing dan suara ramai bikin stres. Di kandang campur, tingkat stresnya makin parah!
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border-2 border-emerald-100 shadow-xl shadow-emerald-500/5 hover:-translate-y-1.5 transition-transform duration-300">
            <svg viewBox="0 0 400 228" role="img" aria-label="Kucing bersin" className="w-full h-48 rounded-2xl mb-6 object-cover">
              <rect width="400" height="228" fill="#DCFCE7" />
              <rect y="200" width="400" height="28" fill="#BBF7D0" />
              <g transform="translate(30 -20) scale(.85)">
                <use href="#cat" /><use href="#nw" />
                <path d="M168 111l16 7-16 7M232 111l-16 7 16 7" stroke="#5b3a1e" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx="200" cy="149" rx="6" ry="7" fill="#7f1d1d" />
                <circle cx="238" cy="152" r="5" fill="#7DD3FC" /><circle cx="254" cy="160" r="4" fill="#7DD3FC" />
              </g>
            </svg>
            <h3 className="font-extrabold text-xl mb-3 text-slate-900">Ngeri ketularan jamur atau virus?</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Satu ruangan ramai kucing berarti satu bersin bisa menular ke semuanya. Ini ketakutan nomor satu para pemilik kucing.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border-2 border-sky-100 shadow-xl shadow-sky-500/5 hover:-translate-y-1.5 transition-transform duration-300">
            <svg viewBox="0 0 400 228" role="img" aria-label="Kucing sedih dengan mangkuk kosong" className="w-full h-48 rounded-2xl mb-6 object-cover">
              <rect width="400" height="228" fill="#E0F2FE" />
              <rect y="200" width="400" height="28" fill="#BAE6FD" />
              <path d="M38 176h72l-8 22H46z" fill="#94A3B8" />
              <g transform="translate(30 -20) scale(.85)">
                <use href="#cat" /><use href="#nw" />
                <ellipse cx="178" cy="119" rx="9" ry="11" fill="#fff" /><ellipse cx="222" cy="119" rx="9" ry="11" fill="#fff" />
                <circle cx="178" cy="122" r="6.5" fill="#3b2412" /><circle cx="222" cy="122" r="6.5" fill="#3b2412" />
                <path d="M168 134q5 8 0 12q-5-4 0-12z" fill="#7DD3FC" />
              </g>
            </svg>
            <h3 className="font-extrabold text-xl mb-3 text-slate-900">Was-was kucingmu nggak keurus?</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Sering dengar kasus kucing telantar di penitipan: dibiarkan lapar atau kotor di pojok kandang tanpa perhatian staf.
            </p>
          </div>
        </div>
      </section>

      <section id="kenapa-kami" className="py-24 px-6 md:px-12 bg-slate-50/80 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="fd text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
              Tiga hal yang bikin kami beda 🐾
            </h2>
            <p className="text-slate-600">Standar kenyamanan terbaik yang dirancang khusus untuk kebahagiaan anabul.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border-t-4 border-emerald-500">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl mb-6 shadow-inner">🛡️</div>
              <h3 className="font-extrabold text-xl mb-3 text-slate-900">Keamanan terjamin</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Kami merancang SOP ketat. Kondisi dicek tiap pagi &amp; sore, lengkap dengan protokol darurat medis yang sigap.
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border-t-4 border-amber-400">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl mb-6 shadow-inner">🚪</div>
              <h3 className="font-extrabold text-xl mb-3 text-slate-900">Satu kamar satu kucing</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Kucingmu punya ruang privasi penuh. Sekat antar-unit solid (*sneeze barrier*) mencegah penularan penyakit droplet.
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border-t-4 border-sky-400">
              <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center text-2xl mb-6 shadow-inner">📱</div>
              <h3 className="font-extrabold text-xl mb-3 text-slate-900">Update foto tiap hari</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Kirim foto dan video harian secara rutin, plus opsi *video call* supaya kamu bisa melepas rindu kapan saja.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}