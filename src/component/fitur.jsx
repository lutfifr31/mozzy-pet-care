import React from "react";

export default function Fitur() {
  const masalah = [
    {
      title: "Takut anabul stres di tempat baru?",
      desc: "Kucing itu sangat teritorial. Lingkungan asing dan suara ramai bikin stres. Di kandang campur, tingkat stresnya makin parah!",
      border: "border-purple-100",
      svg: (
        <svg viewBox="0 0 320 180" className="w-full h-44 rounded-2xl">
          <rect width="320" height="180" fill="#ede9fe" />
          <rect y="150" width="320" height="30" fill="#ddd6fe" />
          {/* Badan & Kepala Kucing Oren */}
          <path d="M115 150 C115 105, 205 105, 205 150 Z" fill="#fb923c" />
          <polygon points="122,78 132,45 152,66" fill="#fb923c" />
          <polygon points="198,78 188,45 168,66" fill="#fb923c" />
          <polygon points="127,73 134,53 147,66" fill="#fed7aa" />
          <polygon points="193,73 186,53 173,66" fill="#fed7aa" />
          <ellipse cx="160" cy="92" rx="44" ry="36" fill="#fb923c" />
          {/* Mata kaget/stres */}
          <circle cx="145" cy="88" r="7" fill="#ffffff" />
          <circle cx="175" cy="88" r="7" fill="#ffffff" />
          <circle cx="146" cy="88" r="3.5" fill="#1e293b" />
          <circle cx="176" cy="88" r="3.5" fill="#1e293b" />
          {/* Hidung & mulut cemas */}
          <polygon points="157,98 163,98 160,102" fill="#f43f5e" />
          <path d="M150 109 Q160 103 170 109" stroke="#7c2d12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Keringat dingin */}
          <path d="M210 62 Q216 72 210 77 Q204 72 210 62 Z" fill="#38bdf8" />
        </svg>
      ),
    },
    {
      title: "Ngeri ketularan jamur atau virus?",
      desc: "Satu ruangan ramai kucing berarti satu bersin bisa menular ke semuanya. Ini ketakutan nomor satu para pemilik kucing.",
      border: "border-emerald-100",
      svg: (
        <svg viewBox="0 0 320 180" className="w-full h-44 rounded-2xl">
          <rect width="320" height="180" fill="#dcfce7" />
          <rect y="150" width="320" height="30" fill="#bbf7d0" />
          {/* Badan & Kepala Kucing Hitam-Putih */}
          <path d="M115 150 C115 105, 205 105, 205 150 Z" fill="#334155" />
          <path d="M142 150 C145 122, 175 122, 178 150 Z" fill="#ffffff" />
          <polygon points="122,78 132,45 152,66" fill="#334155" />
          <polygon points="198,78 188,45 168,66" fill="#334155" />
          <polygon points="127,73 134,53 147,66" fill="#fda4af" />
          <polygon points="193,73 186,53 173,66" fill="#fda4af" />
          <ellipse cx="160" cy="92" rx="44" ry="36" fill="#334155" />
          {/* Mata merem bersin (> <) */}
          <path d="M137 83 L148 89 L137 95" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M183 83 L172 89 L183 95" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Mulut bersin & percikan */}
          <circle cx="160" cy="104" r="5" fill="#fb7185" />
          <circle cx="182" cy="108" r="3.5" fill="#38bdf8" />
          <circle cx="193" cy="114" r="2.5" fill="#38bdf8" />
        </svg>
      ),
    },
    {
      title: "Was-was anabulmu nggak keurus?",
      desc: "Sering dengar kasus kucing telantar di penitipan: dibiarkan lapar atau kotor di pojok kandang tanpa perhatian staf.",
      border: "border-sky-100",
      svg: (
        <svg viewBox="0 0 320 180" className="w-full h-44 rounded-2xl">
          <rect width="320" height="180" fill="#e0f2fe" />
          <rect y="150" width="320" height="30" fill="#bae6fd" />
          {/* Badan & Kepala Kucing Abu-Abu */}
          <path d="M125 150 C125 105, 215 105, 215 150 Z" fill="#94a3b8" />
          <polygon points="132,78 142,45 162,66" fill="#94a3b8" />
          <polygon points="208,78 198,45 178,66" fill="#94a3b8" />
          <polygon points="137,73 144,53 157,66" fill="#cbd5e1" />
          <polygon points="203,73 196,53 183,66" fill="#cbd5e1" />
          <ellipse cx="170" cy="92" rx="44" ry="36" fill="#94a3b8" />
          {/* Mata sedih & air mata */}
          <circle cx="155" cy="88" r="7" fill="#ffffff" />
          <circle cx="185" cy="88" r="7" fill="#ffffff" />
          <circle cx="155" cy="90" r="3.5" fill="#1e293b" />
          <circle cx="185" cy="90" r="3.5" fill="#1e293b" />
          <path d="M148 97 Q152 106 148 110 Q144 106 148 97 Z" fill="#38bdf8" />
          {/* Mulut sedih */}
          <path d="M162 108 Q170 102 178 108" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Mangkuk makan kosong */}
          <polygon points="62,135 108,135 102,150 68,150" fill="#64748b" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-extrabold mb-3">
          KENAPA HARUS HATI-HATI?
        </span>
        <h2 className="fd text-3xl md:text-5xl font-extrabold text-emerald-950 mb-4">
          Jangan asal pilih tempat titip anabul
        </h2>
        <p className="text-slate-600 font-medium">
          Kami paham kekhawatiranmu saat harus meninggalkan si kesayangan bepergian.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {masalah.map((item, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-3xl p-7 border-2 ${item.border} shadow-sm hover:shadow-xl transition duration-300`}
          >
            <div className="mb-6">{item.svg}</div>
            <h3 className="text-xl font-extrabold text-emerald-950 mb-3 leading-snug">
              {item.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}