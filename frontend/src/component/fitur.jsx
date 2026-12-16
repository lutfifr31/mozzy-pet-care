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

          {/* Ekor & Badan Kucing Oren */}
          <path
            d="M122 144 Q94 136 102 110"
            stroke="#ea580c"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M120 150 C120 104, 200 104, 200 150 Z" fill="#fb923c" />
          <ellipse cx="145" cy="149" rx="11" ry="5.5" fill="#fed7aa" />
          <ellipse cx="175" cy="149" rx="11" ry="5.5" fill="#fed7aa" />

          {/* Telinga & Kepala */}
          <polygon points="128,68 136,38 152,58" fill="#fb923c" />
          <polygon points="192,68 184,38 168,58" fill="#fb923c" />
          <polygon points="133,64 138,46 148,58" fill="#fed7aa" />
          <polygon points="187,64 182,46 172,58" fill="#fed7aa" />
          <ellipse cx="160" cy="80" rx="35" ry="28" fill="#fb923c" />

          {/* Mata kaget/stres */}
          <circle cx="147" cy="76" r="6" fill="#ffffff" />
          <circle cx="173" cy="76" r="6" fill="#ffffff" />
          <circle cx="148" cy="76" r="3" fill="#1e293b" />
          <circle cx="174" cy="76" r="3" fill="#1e293b" />

          {/* Hidung & mulut cemas */}
          <polygon points="156,84 164,84 160,89" fill="#f43f5e" />
          <path
            d="M152 96 Q160 91 168 96"
            stroke="#7c2d12"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Kumis Kiri & Kanan */}
          <path d="M132 83 Q116 80 102 82" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M131 88 Q115 88 100 90" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M132 93 Q117 95 104 98" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M188 83 Q204 80 218 82" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M189 88 Q205 88 220 90" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M188 93 Q203 95 216 98" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />

          {/* Keringat dingin */}
          <path d="M206 52 Q212 62 206 67 Q200 62 206 52 Z" fill="#38bdf8" />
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

          {/* Ekor & Badan Kucing Hitam-Putih */}
          <path
            d="M122 144 Q94 136 102 110"
            stroke="#1e293b"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M120 150 C120 104, 200 104, 200 150 Z" fill="#1e293b" />
          <path d="M144 150 C146 118, 174 118, 176 150 Z" fill="#ffffff" />
          <ellipse cx="145" cy="149" rx="11" ry="5.5" fill="#ffffff" />
          <ellipse cx="175" cy="149" rx="11" ry="5.5" fill="#ffffff" />

          {/* Telinga & Kepala */}
          <polygon points="128,68 136,38 152,58" fill="#1e293b" />
          <polygon points="192,68 184,38 168,58" fill="#1e293b" />
          <polygon points="133,64 138,46 148,58" fill="#fda4af" />
          <polygon points="187,64 182,46 172,58" fill="#fda4af" />
          <ellipse cx="160" cy="80" rx="35" ry="28" fill="#1e293b" />

          {/* Mata merem bersin (> <) */}
          <path
            d="M140 72 L150 77 L140 82"
            stroke="#ffffff"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M180 72 L170 77 L180 82"
            stroke="#ffffff"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hidung, mulut bersin & percikan */}
          <polygon points="156,84 164,84 160,88" fill="#fda4af" />
          <circle cx="160" cy="95" r="4.5" fill="#fb7185" />
          <circle cx="180" cy="99" r="3.5" fill="#38bdf8" />
          <circle cx="191" cy="105" r="2.5" fill="#38bdf8" />

          {/* Kumis Kiri & Kanan */}
          <path d="M132 83 Q116 80 102 82" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M131 88 Q115 88 100 90" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M132 93 Q117 95 104 98" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M188 83 Q204 80 218 82" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M189 88 Q205 88 220 90" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M188 93 Q203 95 216 98" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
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

          {/* Ekor & Badan Kucing Abu-Abu */}
          <path
            d="M213 144 Q241 136 233 110"
            stroke="#64748b"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M135 150 C135 104, 215 104, 215 150 Z" fill="#94a3b8" />
          <ellipse cx="160" cy="149" rx="11" ry="5.5" fill="#cbd5e1" />
          <ellipse cx="190" cy="149" rx="11" ry="5.5" fill="#cbd5e1" />

          {/* Telinga & Kepala */}
          <polygon points="143,68 151,38 167,58" fill="#94a3b8" />
          <polygon points="207,68 199,38 183,58" fill="#94a3b8" />
          <polygon points="148,64 153,46 163,58" fill="#cbd5e1" />
          <polygon points="202,64 197,46 187,58" fill="#cbd5e1" />
          <ellipse cx="175" cy="80" rx="35" ry="28" fill="#94a3b8" />

          {/* Mata sedih & air mata */}
          <circle cx="162" cy="76" r="6" fill="#ffffff" />
          <circle cx="188" cy="76" r="6" fill="#ffffff" />
          <circle cx="162" cy="78" r="3" fill="#1e293b" />
          <circle cx="188" cy="78" r="3" fill="#1e293b" />
          <path d="M154 85 Q158 94 154 98 Q150 94 154 85 Z" fill="#38bdf8" />

          {/* Hidung & mulut sedih */}
          <polygon points="171,84 179,84 175,89" fill="#f472b6" />
          <path
            d="M167 96 Q175 91 183 96"
            stroke="#334155"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Kumis Kiri & Kanan */}
          <path d="M147 83 Q131 80 117 82" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M146 88 Q130 88 115 90" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M147 93 Q132 95 119 98" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M203 83 Q219 80 233 82" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M204 88 Q220 88 235 90" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M203 93 Q218 95 231 98" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />

          {/* Mangkuk makan kosong */}
          <polygon points="56,135 102,135 96,150 62,150" fill="#64748b" />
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