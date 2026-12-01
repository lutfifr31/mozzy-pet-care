import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const KATEGORI_GALERI = [
  "Semua",
  "Kucing",
  "Anjing",
  "Kelinci",
  "Kamar VIP",
  "Grooming",
];

function CatBeforeGroomingSVG() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full object-cover">
      <defs>
        <linearGradient id="bgBefore" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#bgBefore)" />
      <rect y="228" width="480" height="72" fill="#f59e0b" opacity="0.22" />
      <line x1="0" y1="228" x2="480" y2="228" stroke="#d97706" strokeOpacity="0.25" strokeWidth="2" />

      <ellipse cx="240" cy="246" rx="88" ry="14" fill="#92400e" opacity="0.18" />

      {/* Ekor Kusut */}
      <path
        d="M286 226 Q342 222 346 176 Q349 152 332 146"
        stroke="#c2410c"
        strokeWidth="15"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M344 192 L356 188 M347 174 L359 168 M338 156 L348 146" stroke="#c2410c" strokeWidth="3.5" strokeLinecap="round" />

      {/* Badan Kucing */}
      <path
        d="M178 242 C174 176, 194 146, 240 146 C286 146, 306 176, 302 242 Z"
        fill="#d97706"
      />
      <path
        d="M214 156 L206 172 L222 170 L218 188 L234 180 L240 194 L246 180 L262 188 L258 170 L274 172 L266 156 Z"
        fill="#fef3c7"
      />
      <path
        d="M180 192 L168 188 M178 210 L166 208 M300 192 L312 188 M302 210 L314 208"
        stroke="#b45309"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Kaki Depan & Telapak */}
      <rect x="208" y="196" width="22" height="48" rx="11" fill="#ea580c" />
      <rect x="250" y="196" width="22" height="48" rx="11" fill="#ea580c" />
      <ellipse cx="219" cy="242" rx="13" ry="7" fill="#fed7aa" />
      <ellipse cx="261" cy="242" rx="13" ry="7" fill="#fed7aa" />
      <path d="M214 240 V245 M224 240 V245 M256 240 V245 M266 240 V245" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />

      {/* Telinga */}
      <polygon points="184,96 194,46 224,78" fill="#d97706" />
      <polygon points="296,96 286,46 256,78" fill="#d97706" />
      <polygon points="192,90 199,58 218,78" fill="#fdba74" />
      <polygon points="288,90 281,58 262,78" fill="#fdba74" />

      {/* Kepala + Jambul Kusut */}
      <ellipse cx="240" cy="112" rx="58" ry="46" fill="#d97706" />
      <path d="M228 68 L222 54 L237 66 L243 51 L252 67" fill="#d97706" />
      <path d="M183 112 L169 107 L182 120 L170 124 L185 129" fill="#d97706" />
      <path d="M297 112 L311 107 L298 120 L310 124 L295 129" fill="#d97706" />

      {/* Mata Sayu */}
      <circle cx="217" cy="107" r="9.5" fill="#ffffff" />
      <circle cx="263" cy="107" r="9.5" fill="#ffffff" />
      <circle cx="217" cy="109" r="5" fill="#1e293b" />
      <circle cx="263" cy="109" r="5" fill="#1e293b" />
      <path d="M206 103 Q217 108 228 103" stroke="#92400e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M252 103 Q263 108 274 103" stroke="#92400e" strokeWidth="3.5" fill="none" strokeLinecap="round" />

      {/* Hidung & Mulut */}
      <polygon points="234,120 246,120 240,127" fill="#be123c" />
      <path d="M230 135 Q240 131 250 135" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Kumis */}
      <path d="M194 118 Q168 113 150 121" stroke="#78350f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M193 125 Q167 127 148 134" stroke="#78350f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M286 118 Q312 113 330 121" stroke="#78350f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M287 125 Q313 127 332 134" stroke="#78350f" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      <circle cx="164" cy="84" r="3" fill="#b45309" opacity="0.5" />
      <circle cx="318" cy="88" r="2.5" fill="#b45309" opacity="0.5" />
      <path d="M155 154 Q162 148 168 155" stroke="#b45309" strokeWidth="2" fill="none" opacity="0.6" />
    </svg>
  );
}

function CatAfterGroomingSVG() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full object-cover">
      <defs>
        <linearGradient id="bgAfter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ecfdf5" />
          <stop offset="100%" stopColor="#a7f3d0" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#bgAfter)" />
      <rect y="228" width="480" height="72" fill="#059669" opacity="0.16" />
      <line x1="0" y1="228" x2="480" y2="228" stroke="#059669" strokeOpacity="0.25" strokeWidth="2" />

      <ellipse cx="240" cy="246" rx="88" ry="14" fill="#064e3b" opacity="0.18" />

      {/* Ekor Halus & Fluffy */}
      <path
        d="M286 226 Q342 222 346 176 Q349 152 332 146"
        stroke="#fb923c"
        strokeWidth="16"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M326 156 Q336 144 344 152"
        stroke="#fed7aa"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />

      {/* Badan Kucing */}
      <path
        d="M178 242 C174 176, 194 146, 240 146 C286 146, 306 176, 302 242 Z"
        fill="#fb923c"
      />
      <path
        d="M212 154 C212 184, 268 184, 268 154 C256 164, 224 164, 212 154 Z"
        fill="#ffffff"
      />

      {/* Kalung & Dasi Kupu-kupu */}
      <path d="M202 150 Q240 163 278 150" stroke="#065f46" strokeWidth="7" fill="none" strokeLinecap="round" />
      <polygon points="240,158 224,150 224,166" fill="#10b981" />
      <polygon points="240,158 256,150 256,166" fill="#10b981" />
      <circle cx="240" cy="158" r="5" fill="#fbbf24" />

      {/* Kaki Depan */}
      <rect x="208" y="196" width="22" height="48" rx="11" fill="#fdba74" />
      <rect x="250" y="196" width="22" height="48" rx="11" fill="#fdba74" />
      <ellipse cx="219" cy="242" rx="13" ry="7" fill="#ffffff" />
      <ellipse cx="261" cy="242" rx="13" ry="7" fill="#ffffff" />
      <path d="M214 240 V245 M224 240 V245 M256 240 V245 M266 240 V245" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" />

      {/* Telinga */}
      <polygon points="184,96 194,46 224,78" fill="#fb923c" />
      <polygon points="296,96 286,46 256,78" fill="#fb923c" />
      <polygon points="192,90 199,58 218,78" fill="#fbcfe8" />
      <polygon points="288,90 281,58 262,78" fill="#fbcfe8" />

      {/* Kepala Bulat Halus */}
      <ellipse cx="240" cy="112" rx="58" ry="46" fill="#fb923c" />
      <path d="M216 76 Q240 68 264 76" stroke="#fed7aa" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Rona Pipi */}
      <ellipse cx="203" cy="119" rx="9" ry="5" fill="#fda4af" opacity="0.7" />
      <ellipse cx="277" cy="119" rx="9" ry="5" fill="#fda4af" opacity="0.7" />

      {/* Mata Bahagia */}
      <path d="M207 108 Q217 97 227 108" stroke="#431407" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M253 108 Q263 97 273 108" stroke="#431407" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Hidung & Senyum */}
      <polygon points="234,119 246,119 240,126" fill="#f43f5e" />
      <path d="M227 131 Q234 139 240 131 Q246 139 253 131" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Kumis Rapi */}
      <path d="M194 116 Q168 111 148 114" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M193 123 Q167 123 146 125" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M286 116 Q312 111 332 114" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M287 123 Q313 123 334 125" stroke="#9a3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Sparkle */}
      <path d="M156 76 L160 66 L164 76 L174 80 L164 84 L160 94 L156 84 L146 80 Z" fill="#fbbf24" />
      <path d="M326 84 L329 76 L332 84 L340 87 L332 90 L329 98 L326 90 L318 87 Z" fill="#fbbf24" />
      <path d="M308 144 L310 138 L312 144 L318 146 L312 148 L310 154 L308 148 L302 146 Z" fill="#10b981" />
    </svg>
  );
}

const ITEM_GALERI = [
  {
    id: 1,
    kategori: "Kucing",
    judul: "Suite Duo Sahabat (Momo & Mozzy)",
    subjudul: "Kamar Privat Ber-AC • Lantai Kayu Hangat",
    spesifikasi: "Ukuran 140×100 cm • Suhu 22°C • CCTV 24 Jam",
    likes: 49,
    deskripsi:
      "Area istirahat nyaman dengan pencahayaan alami, karpet bundar empuk, dan pengawasan CCTV 24 jam penuh untuk dua anabul dari satu pemilik.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        {/* Dinding & Lantai Kayu Hangat */}
        <rect width="400" height="190" fill="#dcfce7" />
        <rect y="190" width="400" height="70" fill="#fde68a" />
        <line x1="0" y1="190" x2="400" y2="190" stroke="#d97706" strokeOpacity="0.25" strokeWidth="2" />
        <line x1="0" y1="214" x2="400" y2="214" stroke="#d97706" strokeOpacity="0.16" strokeWidth="1.5" />
        <line x1="0" y1="238" x2="400" y2="238" stroke="#d97706" strokeOpacity="0.16" strokeWidth="1.5" />

        {/* Rak Buku & Jendela Latar Belakang */}
        <rect x="26" y="48" width="96" height="142" rx="6" fill="#fef3c7" stroke="#d97706" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="26" y1="95" x2="122" y2="95" stroke="#d97706" strokeOpacity="0.3" strokeWidth="3" />
        <line x1="26" y1="142" x2="122" y2="142" stroke="#d97706" strokeOpacity="0.3" strokeWidth="3" />
        <rect x="38" y="62" width="12" height="31" rx="2" fill="#f87171" />
        <rect x="53" y="66" width="14" height="27" rx="2" fill="#34d399" />
        <rect x="70" y="60" width="12" height="33" rx="2" fill="#60a5fa" />
        <rect x="86" y="68" width="16" height="25" rx="2" fill="#fbbf24" />

        {/* Jendela Cerah */}
        <rect x="282" y="46" width="88" height="84" rx="10" fill="#e0f2fe" stroke="#ffffff" strokeWidth="4" />
        <line x1="326" y1="46" x2="326" y2="130" stroke="#ffffff" strokeWidth="3" />
        <line x1="282" y1="88" x2="370" y2="88" stroke="#ffffff" strokeWidth="3" />
        <circle cx="348" cy="66" r="10" fill="#fde047" />
        {/* Tanaman Hias Kecil */}
        <rect x="294" y="122" width="16" height="14" rx="3" fill="#d97706" />
        <circle cx="302" cy="117" r="8" fill="#10b981" />
        <rect x="344" y="122" width="16" height="14" rx="3" fill="#d97706" />
        <circle cx="352" cy="117" r="8" fill="#059669" />

        {/* Karpet Bundar Anyaman */}
        <ellipse cx="204" cy="222" rx="146" ry="28" fill="#d97706" opacity="0.35" />
        <ellipse cx="204" cy="220" rx="134" ry="23" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" />

        {/* Ikon Hati di Tengah Atas (Aman dari badge sudut) */}
        <circle cx="204" cy="48" r="16" fill="#ffffff" stroke="#fecdd3" strokeWidth="2" />
        <path
          d="M204 56 C204 56 194 49 194 43.5 C194 40.5 196.5 38.5 199.2 38.5 C201.2 38.5 203 39.6 204 41.2 C205 39.6 206.8 38.5 208.8 38.5 C211.5 38.5 214 40.5 214 43.5 C214 49 204 56 204 56 Z"
          fill="#fb7185"
        />

        {/* === KUCING 1: MOMO (Tuxedo Hitam-Putih di Kiri) === */}
        <path
          d="M112 206 Q72 198 76 146 Q78 130 90 132"
          stroke="#1e293b"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M106 218 C102 154, 178 154, 174 218 Z" fill="#1e293b" />
        {/* Dada Putih Momo */}
        <path d="M126 164 C126 196, 158 196, 158 164 Z" fill="#ffffff" />
        {/* Kalung Merah & Liontin Emas */}
        <path d="M116 162 Q142 172 168 162" stroke="#ef4444" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        <circle cx="142" cy="171" r="4.5" fill="#fbbf24" />
        {/* Kaki Depan & Telapak Putih */}
        <rect x="122" y="186" width="15" height="34" rx="7.5" fill="#1e293b" />
        <rect x="148" y="186" width="15" height="34" rx="7.5" fill="#1e293b" />
        <ellipse cx="129.5" cy="219" rx="9" ry="5" fill="#ffffff" />
        <ellipse cx="155.5" cy="219" rx="9" ry="5" fill="#ffffff" />
        {/* Telinga & Kepala Momo */}
        <polygon points="108,116 116,82 134,104" fill="#1e293b" />
        <polygon points="176,116 168,82 150,104" fill="#1e293b" />
        <polygon points="114,111 119,90 130,104" fill="#fda4af" />
        <polygon points="170,111 165,90 154,104" fill="#fda4af" />
        <ellipse cx="142" cy="128" rx="38" ry="31" fill="#1e293b" />
        {/* Mata Kuning Hangat */}
        <circle cx="127" cy="123" r="6.5" fill="#fbbf24" />
        <circle cx="157" cy="123" r="6.5" fill="#fbbf24" />
        <circle cx="127" cy="123" r="3.3" fill="#0f172a" />
        <circle cx="157" cy="123" r="3.3" fill="#0f172a" />
        <circle cx="128.5" cy="121.5" r="1.4" fill="#ffffff" />
        <circle cx="158.5" cy="121.5" r="1.4" fill="#ffffff" />
        {/* Kumis Putih Lucu di Moncong + Hidung Pink */}
        <ellipse cx="136" cy="136" rx="7" ry="4.5" fill="#ffffff" />
        <ellipse cx="148" cy="136" rx="7" ry="4.5" fill="#ffffff" />
        <polygon points="139,131 145,131 142,135" fill="#fb7185" />
        <path d="M136 141 Q142 146 148 141" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Kumis Momo */}
        <line x1="110" y1="130" x2="86" y2="126" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="110" y1="136" x2="86" y2="138" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="174" y1="130" x2="194" y2="126" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="174" y1="136" x2="194" y2="138" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />

        {/* === KUCING 2: MOZZY (Persia Oranye Fluffy di Kanan) === */}
        <path
          d="M294 210 Q338 206 338 158 Q338 140 322 142"
          stroke="#fb923c"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="256" cy="184" rx="48" ry="38" fill="#fb923c" />
        {/* Bulu Dada Fluffy Mozzy */}
        <path
          d="M226 164 Q240 182 256 176 Q272 182 286 164"
          stroke="#fed7aa"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Kaki Depan & Telapak Mozzy */}
        <rect x="230" y="188" width="18" height="33" rx="9" fill="#fdba74" />
        <rect x="262" y="188" width="18" height="33" rx="9" fill="#fdba74" />
        <ellipse cx="239" cy="220" rx="10" ry="5" fill="#fef3c7" />
        <ellipse cx="271" cy="220" rx="10" ry="5" fill="#fef3c7" />
        {/* Telinga & Kepala Lebar Persia Mozzy */}
        <polygon points="214,112 222,78 242,98" fill="#fb923c" />
        <polygon points="298,112 290,78 270,98" fill="#fb923c" />
        <polygon points="220,107 225,87 238,98" fill="#fed7aa" />
        <polygon points="292,107 287,87 274,98" fill="#fed7aa" />
        <ellipse cx="256" cy="124" rx="44" ry="33" fill="#fb923c" />
        {/* Rona Pipi Pink */}
        <ellipse cx="226" cy="130" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
        <ellipse cx="286" cy="130" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
        {/* Mata Senyum Bahagia */}
        <path d="M232 121 Q239 113 246 121" stroke="#7c2d12" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M266 121 Q273 113 280 121" stroke="#7c2d12" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        {/* Hidung & Senyum (:3) */}
        <polygon points="252,128 260,128 256,133" fill="#f43f5e" />
        <path
          d="M247 137 Q251.5 143 256 137 Q260.5 143 265 137"
          stroke="#7c2d12"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Kumis Mozzy */}
        <line x1="218" y1="127" x2="198" y2="124" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="218" y1="133" x2="198" y2="135" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="294" y1="127" x2="316" y2="124" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="294" y1="133" x2="316" y2="135" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 2,
    kategori: "Kamar VIP",
    judul: "Kamar Standar VIP Ber-AC",
    subjudul: "Suhu Stabil 22°C • Sekat Privat Anti-Stres",
    spesifikasi: "Ukuran 120×90 cm • Air Purifier HEPA • 1 Ekor 1 Kamar",
    likes: 36,
    deskripsi:
      "Dilengkapi tempat tidur empuk, mangkuk keramik terpisah, serta ventilasi dengan penyaring udara HEPA agar bebas bau dan virus.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#ecfdf5" />
        <rect y="198" width="400" height="62" fill="#d1fae5" />
        <rect x="34" y="28" width="136" height="36" rx="10" fill="#ffffff" stroke="#a7f3d0" strokeWidth="3" />
        <line x1="48" y1="52" x2="156" y2="52" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
        <path d="M68 72 Q62 82 68 90 M98 72 Q92 82 98 90 M128 72 Q122 82 128 90" stroke="#34d399" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="234" y="32" width="132" height="36" rx="10" fill="#064e3b" />
        <circle cx="250" cy="50" r="4" fill="#34d399" />
        <text x="308" y="55" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontWeight="bold">
          AC 22°C • CCTV
        </text>
        <ellipse cx="200" cy="206" rx="105" ry="24" fill="#f59e0b" />
        <ellipse cx="200" cy="200" rx="84" ry="16" fill="#fef3c7" />
        <path d="M236 196 Q278 192 276 158" stroke="#ea580c" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M164 202 C162 156, 238 156, 236 202 Z" fill="#fb923c" />
        <ellipse cx="185" cy="201" rx="11" ry="5.5" fill="#fed7aa" />
        <ellipse cx="215" cy="201" rx="11" ry="5.5" fill="#fed7aa" />
        <polygon points="164,122 172,92 192,112" fill="#fb923c" />
        <polygon points="236,122 228,92 208,112" fill="#fb923c" />
        <polygon points="170,117 175,100 187,112" fill="#fbcfe8" />
        <polygon points="230,117 225,100 213,112" fill="#fbcfe8" />
        <ellipse cx="200" cy="134" rx="38" ry="30" fill="#fb923c" />
        <path d="M180 131 Q187 124 194 131" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M206 131 Q213 124 220 131" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
        <polygon points="196,138 204,138 200,143" fill="#f43f5e" />
        <path d="M192 147 Q200 153 208 147" stroke="#7c2d12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="168" y1="136" x2="144" y2="132" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <line x1="168" y1="142" x2="144" y2="144" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <line x1="232" y1="136" x2="256" y2="132" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <line x1="232" y1="142" x2="256" y2="144" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    kategori: "Kucing",
    judul: "Sesi Bermain Pagi (Cat Tree Zone)",
    subjudul: "20 Menit Privat per Anabul • Steril Setiap Sesi",
    spesifikasi: "Area Indoor 4×3 m • Mainan Teaser & Scratching Post",
    likes: 52,
    deskripsi:
      "Setiap kucing mendapat giliran bermain keluar kamar secara bergantian setelah area disemprot disinfektan aman hewan.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#fef3c7" />
        <rect y="202" width="400" height="58" fill="#fde68a" />
        <rect x="92" y="88" width="22" height="114" fill="#b45309" />
        <rect x="56" y="78" width="96" height="18" rx="9" fill="#d97706" />
        <rect x="64" y="138" width="82" height="16" rx="8" fill="#d97706" />
        <ellipse cx="104" cy="202" rx="54" ry="10" fill="#92400e" />
        <line x1="136" y1="96" x2="136" y2="124" stroke="#78350f" strokeWidth="2" />
        <circle cx="136" cy="128" r="8" fill="#10b981" />
        <ellipse cx="268" cy="206" rx="56" ry="10" fill="#b45309" opacity="0.2" />
        <path d="M302 198 Q344 190 338 154" stroke="#1e293b" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M234 204 C232 152, 304 152, 302 204 Z" fill="#1e293b" />
        <path d="M254 204 C256 170, 280 170, 282 204 Z" fill="#ffffff" />
        <path d="M238 176 L212 166" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
        <circle cx="208" cy="165" r="7" fill="#ffffff" />
        <circle cx="192" cy="194" r="12" fill="#f43f5e" />
        <ellipse cx="256" cy="203" rx="10" ry="5" fill="#ffffff" />
        <ellipse cx="282" cy="203" rx="10" ry="5" fill="#ffffff" />
        <polygon points="234,116 242,86 260,106" fill="#1e293b" />
        <polygon points="302,116 294,86 276,106" fill="#1e293b" />
        <polygon points="240,111 245,94 256,106" fill="#fda4af" />
        <polygon points="296,111 291,94 280,106" fill="#fda4af" />
        <ellipse cx="268" cy="128" rx="36" ry="29" fill="#1e293b" />
        <circle cx="255" cy="123" r="6" fill="#ffffff" />
        <circle cx="281" cy="123" r="6" fill="#ffffff" />
        <circle cx="254" cy="123" r="3.2" fill="#0f172a" />
        <circle cx="280" cy="123" r="3.2" fill="#0f172a" />
        <polygon points="264,132 272,132 268,136" fill="#fda4af" />
        <path d="M260 141 Q268 148 276 141" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="236" y1="130" x2="212" y2="126" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
        <line x1="236" y1="136" x2="212" y2="138" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
        <line x1="300" y1="130" x2="324" y2="126" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
        <line x1="300" y1="136" x2="324" y2="138" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 4,
    kategori: "Anjing",
    judul: "Small Dog Comfort Suite",
    subjudul: "Khusus Ras Kecil (<10 kg) • Jalan Pagi & Sore",
    spesifikasi: "Ukuran 150×120 cm • Matras Anti-Selip • Update Video 2x",
    likes: 29,
    deskripsi:
      "Ruangan ekstra lega dengan jadwal jalan pagi dan sore di area indoor bersih serta laporan video harian langsung ke WhatsApp pemilik.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#e0f2fe" />
        <rect y="202" width="400" height="58" fill="#bae6fd" />
        <ellipse cx="200" cy="208" rx="64" ry="11" fill="#0369a1" opacity="0.18" />
        <path d="M238 196 Q268 184 264 162" stroke="#b45309" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M162 204 C160 154, 240 154, 238 204 Z" fill="#d97706" />
        <path d="M182 158 C184 184, 216 184, 218 158 Z" fill="#fef3c7" />
        <polygon points="178,154 222,154 200,174" fill="#ef4444" />
        <rect x="178" y="176" width="16" height="30" rx="8" fill="#f59e0b" />
        <rect x="206" y="176" width="16" height="30" rx="8" fill="#f59e0b" />
        <ellipse cx="186" cy="205" rx="10" ry="5" fill="#fef3c7" />
        <ellipse cx="214" cy="205" rx="10" ry="5" fill="#fef3c7" />
        <ellipse cx="158" cy="126" rx="13" ry="26" fill="#92400e" />
        <ellipse cx="242" cy="126" rx="13" ry="26" fill="#92400e" />
        <circle cx="200" cy="122" r="38" fill="#d97706" />
        <ellipse cx="200" cy="133" rx="20" ry="15" fill="#fef3c7" />
        <circle cx="186" cy="114" r="5" fill="#1e293b" />
        <circle cx="214" cy="114" r="5" fill="#1e293b" />
        <circle cx="187" cy="112" r="1.8" fill="#ffffff" />
        <circle cx="215" cy="112" r="1.8" fill="#ffffff" />
        <ellipse cx="200" cy="127" rx="7" ry="5" fill="#1e293b" />
        <path d="M192 136 Q200 143 208 136" stroke="#78350f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 5,
    kategori: "Kelinci",
    judul: "Bunny Quiet Garden Room",
    subjudul: "Zona Tenang Kedap Suara • Hay Segar Harian",
    spesifikasi: "Alas Karpet Lembut • Suhu 21°C • Timothy Hay & Air Matang",
    likes: 34,
    deskripsi:
      "Ditempatkan di ruangan terpisah yang sunyi jauh dari suara hewan lain agar kelinci bebas stres dengan alas kaki lembut.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#f3e8ff" />
        <rect y="202" width="400" height="58" fill="#e9d5ff" />
        <ellipse cx="200" cy="208" rx="60" ry="10" fill="#6b21a8" opacity="0.16" />
        <circle cx="242" cy="192" r="12" fill="#ffffff" />
        <path d="M166 204 C164 156, 236 156, 234 204 Z" fill="#ffffff" />
        <ellipse cx="186" cy="203" rx="11" ry="5.5" fill="#f8fafc" />
        <ellipse cx="214" cy="203" rx="11" ry="5.5" fill="#f8fafc" />
        <ellipse cx="184" cy="74" rx="10" ry="34" fill="#ffffff" />
        <ellipse cx="216" cy="74" rx="10" ry="34" fill="#ffffff" />
        <ellipse cx="184" cy="76" rx="5" ry="24" fill="#fbcfe8" />
        <ellipse cx="216" cy="76" rx="5" ry="24" fill="#fbcfe8" />
        <ellipse cx="200" cy="128" rx="36" ry="30" fill="#ffffff" />
        <circle cx="186" cy="123" r="5" fill="#1e293b" />
        <circle cx="214" cy="123" r="5" fill="#1e293b" />
        <circle cx="187" cy="121" r="1.8" fill="#ffffff" />
        <circle cx="215" cy="121" r="1.8" fill="#ffffff" />
        <ellipse cx="177" cy="132" rx="6" ry="3.5" fill="#fbcfe8" />
        <ellipse cx="223" cy="132" rx="6" ry="3.5" fill="#fbcfe8" />
        <polygon points="196,132 204,132 200,137" fill="#f472b6" />
        <path d="M193 141 Q200 146 207 141" stroke="#64748b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <line x1="170" y1="133" x2="148" y2="130" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="170" y1="138" x2="148" y2="140" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="133" x2="252" y2="130" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="138" x2="252" y2="140" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 6,
    kategori: "Grooming",
    judul: "Spa & Warm Bath Sebelum Pulang",
    subjudul: "Gratis untuk Menginap Lebih dari 7 Malam",
    spesifikasi: "Sampo Organik • Potong Kuku • Blower Low-Noise",
    likes: 61,
    deskripsi:
      "Perawatan mandi air hangat, potong kuku, pembersihan telinga, dan pengeringan low-noise sebelum anabul dijemput pulang.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#ccfbf1" />
        <rect y="202" width="400" height="58" fill="#99f6e4" />
        <circle cx="132" cy="82" r="18" fill="#ffffff" opacity="0.85" />
        <circle cx="272" cy="76" r="22" fill="#ffffff" opacity="0.85" />
        <circle cx="200" cy="54" r="13" fill="#ffffff" opacity="0.85" />
        <rect x="110" y="146" width="180" height="60" rx="24" fill="#0d9488" />
        <rect x="102" y="140" width="196" height="14" rx="7" fill="#14b8a6" />
        <circle cx="145" cy="140" r="14" fill="#ffffff" />
        <circle cx="172" cy="138" r="16" fill="#ffffff" />
        <circle cx="228" cy="138" r="16" fill="#ffffff" />
        <circle cx="255" cy="140" r="14" fill="#ffffff" />
        <polygon points="172,106 180,78 196,98" fill="#fb923c" />
        <polygon points="228,106 220,78 204,98" fill="#fb923c" />
        <ellipse cx="200" cy="118" rx="32" ry="26" fill="#fb923c" />
        <path d="M184 115 Q190 109 196 115" stroke="#7c2d12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M204 115 Q210 109 216 115" stroke="#7c2d12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <polygon points="196,122 204,122 200,126" fill="#f43f5e" />
        <line x1="170" y1="120" x2="150" y2="117" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="120" x2="250" y2="117" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 7,
    kategori: "Kamar VIP",
    judul: "Pantry & Sterilisasi Mangkuk Keramik",
    subjudul: "Mangkuk Dicuci & Disteril Setiap Habis Makan",
    spesifikasi: "Food-Grade Ceramic • Air Matang RO • Takaran Timbang Digital",
    likes: 27,
    deskripsi:
      "Porsi pakan ditimbang akurat sesuai instruksi pemilik menggunakan mangkuk keramik higienis agar mencegah jerawat dagu (cat acne).",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#f0fdf4" />
        <rect y="194" width="400" height="66" fill="#bbf7d0" />
        <rect x="85" y="42" width="230" height="74" rx="16" fill="#ffffff" stroke="#34d399" strokeWidth="3.5" />
        <text x="200" y="76" textAnchor="middle" fill="#064e3b" fontSize="15" fontWeight="bold">
          STERILIZED CERAMIC BOWL
        </text>
        <text x="200" y="99" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="bold">
          100% Higienis • Air Matang RO
        </text>
        <polygon points="104,174 168,174 160,196 112,196" fill="#10b981" />
        <polygon points="232,174 296,174 288,196 240,196" fill="#f59e0b" />
        <ellipse cx="200" cy="186" rx="22" ry="10" fill="#94a3b8" />
        <circle cx="200" cy="166" r="18" fill="#94a3b8" />
        <polygon points="184,154 188,138 197,150" fill="#94a3b8" />
        <polygon points="216,154 212,138 203,150" fill="#94a3b8" />
        <circle cx="193" cy="164" r="3" fill="#0f172a" />
        <circle cx="207" cy="164" r="3" fill="#0f172a" />
      </svg>
    ),
  },
  {
    id: 8,
    kategori: "Grooming",
    judul: "Sesi Sisir Bulu & Cek Kesehatan Harian",
    subjudul: "Mencegah Bulu Kusut (Hairball) & Cek Mata/Telinga",
    spesifikasi: "Slicker Brush Lembut • Cek Suhu Tubuh • Laporan Foto",
    likes: 43,
    deskripsi:
      "Khusus kucing berbulu panjang seperti Persian dan Maine Coon, staf menyisir bulu setiap sore agar tetap halus dan bebas kusut.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#fffbeb" />
        <rect y="200" width="400" height="60" fill="#fde68a" />
        <ellipse cx="185" cy="206" rx="58" ry="10" fill="#b45309" opacity="0.18" />
        <path d="M146 202 C144 152, 226 152, 224 202 Z" fill="#fdba74" />
        <path d="M168 158 C170 184, 200 184, 202 158 Z" fill="#ffffff" />
        <ellipse cx="172" cy="201" rx="10" ry="5" fill="#ffffff" />
        <ellipse cx="198" cy="201" rx="10" ry="5" fill="#ffffff" />
        <polygon points="150,116 158,86 176,106" fill="#fdba74" />
        <polygon points="220,116 212,86 194,106" fill="#fdba74" />
        <ellipse cx="185" cy="128" rx="38" ry="30" fill="#fdba74" />
        <path d="M166 125 Q173 119 180 125" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M190 125 Q197 119 204 125" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M178 138 Q185 144 192 138" stroke="#7c2d12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="152" y1="130" x2="130" y2="126" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <line x1="218" y1="130" x2="240" y2="126" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <rect x="262" y="102" width="52" height="28" rx="10" fill="#059669" />
        <rect x="282" y="130" width="12" height="38" rx="6" fill="#064e3b" />
      </svg>
    ),
  },
  {
    id: 9,
    kategori: "Kucing",
    judul: "Kitten Nursery Suite (Morry)",
    subjudul: "Kamar Hangat Khusus Kitten • Pengawasan Ekstra",
    spesifikasi: "Suhu 24°C • Litter Box Rendah • Jadwal Makan 4x Sehari",
    likes: 57,
    deskripsi:
      "Dirancang khusus untuk anak kucing usia 3–7 bulan dengan ketinggian tempat tidur dan kotak pasir yang mudah dijangkau.",
    svg: (
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#eff6ff" />
        <rect y="202" width="400" height="58" fill="#dbeafe" />
        <ellipse cx="200" cy="208" rx="54" ry="9" fill="#1d4ed8" opacity="0.16" />
        <path d="M232 198 Q266 192 262 166" stroke="#64748b" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M168 204 C166 162, 234 162, 232 204 Z" fill="#94a3b8" />
        <ellipse cx="187" cy="203" rx="9" ry="4.5" fill="#e2e8f0" />
        <ellipse cx="213" cy="203" rx="9" ry="4.5" fill="#e2e8f0" />
        <polygon points="168,124 176,94 192,114" fill="#94a3b8" />
        <polygon points="232,124 224,94 208,114" fill="#94a3b8" />
        <polygon points="174,119 179,102 189,114" fill="#cbd5e1" />
        <polygon points="226,119 221,102 211,114" fill="#cbd5e1" />
        <ellipse cx="200" cy="134" rx="34" ry="28" fill="#94a3b8" />
        <circle cx="187" cy="130" r="6" fill="#ffffff" />
        <circle cx="213" cy="130" r="6" fill="#ffffff" />
        <circle cx="188" cy="130" r="3.2" fill="#0f172a" />
        <circle cx="214" cy="130" r="3.2" fill="#0f172a" />
        <polygon points="196,138 204,138 200,142" fill="#f472b6" />
        <path d="M193 146 Q200 151 207 146" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <line x1="170" y1="136" x2="148" y2="132" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="170" y1="142" x2="148" y2="143" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="136" x2="252" y2="132" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="142" x2="252" y2="143" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function GaleriPage() {
  const [kategori, setKategori] = useState("Semua");
  const [cari, setCari] = useState("");
  const [likedIds, setLikedIds] = useState([1, 6]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [groomingSlider, setGroomingSlider] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const compareBoxRef = useRef(null);

  const filtered = ITEM_GALERI.filter((item) => {
    const cocokKategori = kategori === "Semua" || item.kategori === kategori;
    const kataKunci = cari.trim().toLowerCase();
    const cocokCari =
      !kataKunci ||
      item.judul.toLowerCase().includes(kataKunci) ||
      item.deskripsi.toLowerCase().includes(kataKunci) ||
      item.kategori.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokCari;
  });

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateSliderFromClientX = (clientX) => {
    if (!compareBoxRef.current) return;
    const rect = compareBoxRef.current.getBoundingClientRect();
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setGroomingSlider(Math.max(0, Math.min(100, Math.round(pos))));
  };

  useEffect(() => {
    if (!isDragging) return;
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateSliderFromClientX(clientX);
    };
    const handlePointerUp = () => setIsDragging(false);

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchmove", handlePointerMove);
    window.addEventListener("touchend", handlePointerUp);
    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [isDragging]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === 0 ? filtered.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filtered.length]);

  const activeDetail =
    selectedIndex !== null && filtered[selectedIndex]
      ? filtered[selectedIndex]
      : null;

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-3">
          📸 GALERI KAMAR &amp; TAMU ANABUL
        </span>
        <h1 className="fd text-4xl md:text-5xl font-extrabold text-emerald-950 mb-4">
          Intip Suasana Kamar Momozzy Care
        </h1>
        <p className="text-slate-600 font-medium">
          Filter berdasarkan jenis hewan atau klik foto untuk melihat spesifikasi lengkap tiap ruangan.
        </p>
      </div>

      {/* Bar Pencarian & Filter */}
      <div className="bg-white rounded-3xl p-5 md:p-6 border-2 border-emerald-100 shadow-sm mb-10 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={cari}
              onChange={(e) => {
                setCari(e.target.value);
                setSelectedIndex(null);
              }}
              placeholder="Cari kamar, Mozzy, grooming..."
              className="inp !mt-0 !pr-10 text-sm"
            />
            {cari && (
              <button
                type="button"
                onClick={() => setCari("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            )}
          </div>

          <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-4 py-2 rounded-full">
            Menampilkan {filtered.length} dari {ITEM_GALERI.length} dokumentasi
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {KATEGORI_GALERI.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setKategori(kat);
                setSelectedIndex(null);
              }}
              className={`tab ${kategori === kat ? "on" : ""}`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Galeri */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-emerald-200">
          <p className="text-4xl mb-3">🐾</p>
          <h3 className="text-xl font-extrabold text-emerald-950 mb-1">
            Dokumentasi tidak ditemukan
          </h3>
          <p className="text-sm text-slate-500 mb-5">
            Coba ganti kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <button
            onClick={() => {
              setKategori("Semua");
              setCari("");
            }}
            className="btn px-6 py-3 text-sm"
          >
            Reset Filter Galeri
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => {
            const isLiked = likedIds.includes(item.id);
            const totalLikes = item.likes + (isLiked ? 1 : 0);

            return (
              <div
                key={item.id}
                onClick={() => setSelectedIndex(idx)}
                className="group bg-white rounded-3xl overflow-hidden border-2 border-emerald-100 shadow-sm hover:shadow-xl transition duration-300 cursor-pointer flex flex-col"
              >
                <div className="h-56 w-full overflow-hidden bg-emerald-50 relative">
                  <div className="w-full h-full group-hover:scale-105 transition duration-500">
                    {item.svg}
                  </div>

                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-emerald-900 text-xs font-extrabold shadow-sm">
                    {item.kategori}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => toggleLike(e, item.id)}
                    aria-label="Sukai foto ini"
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-extrabold shadow-sm backdrop-blur-sm transition flex items-center gap-1 ${
                      isLiked
                        ? "bg-rose-500 text-white"
                        : "bg-white/95 text-slate-700 hover:bg-rose-50"
                    }`}
                  >
                    <span>{isLiked ? "❤️" : "🤍"}</span>
                    <span>{totalLikes}</span>
                  </button>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-emerald-950 mb-1">
                      {item.judul}
                    </h3>
                    <p className="text-xs font-bold text-emerald-600 mb-3">
                      {item.subjudul}
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.deskripsi}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">
                      {item.spesifikasi.split("•")[0]}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700 group-hover:translate-x-1 transition">
                      Perbesar →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Fitur Interaktif: Before vs After Grooming Slider */}
      <section className="mt-20 bg-emerald-950 text-white rounded-[2.5rem] p-8 md:p-12 shadow-xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-xs font-extrabold mb-4">
              ✨ TRANSFORMASI GRATIS (&gt; 7 MALAM)
            </span>
            <h2 className="fd text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Geser untuk Lihat Hasil Full Grooming
            </h2>
            <p className="text-emerald-200 text-sm md:text-base leading-relaxed mb-6">
              Tarik garis pembatas langsung di gambar sebelah kanan (atau gunakan slider di bawah) untuk membandingkan kondisi bulu sebelum mandi dan sesudah paket Full Grooming.
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              <button
                type="button"
                onClick={() => setGroomingSlider(100)}
                className="px-3.5 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold transition"
              >
                Lihat Sebelum Mandi
              </button>
              <button
                type="button"
                onClick={() => setGroomingSlider(50)}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition"
              >
                Bandingkan 50 : 50
              </button>
              <button
                type="button"
                onClick={() => setGroomingSlider(0)}
                className="px-3.5 py-1.5 rounded-full bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition"
              >
                Lihat Sesudah Spa
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-extrabold text-amber-300">
                <span>◀ SEBELUM GROOMING</span>
                <span>SESUDAH SPA &amp; SISIR ▶</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={groomingSlider}
                onChange={(e) => setGroomingSlider(Number(e.target.value))}
                aria-label="Slider perbandingan sebelum dan sesudah grooming"
                className="w-full accent-amber-400 cursor-ew-resize"
              />
            </div>
          </div>

          <div
            ref={compareBoxRef}
            onMouseDown={(e) => {
              setIsDragging(true);
              updateSliderFromClientX(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              updateSliderFromClientX(e.touches[0].clientX);
            }}
            className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border-4 border-emerald-800 shadow-2xl select-none cursor-ew-resize"
          >
            <div className="absolute inset-0">
              <CatAfterGroomingSVG />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-900/85 text-emerald-200 text-[11px] font-extrabold backdrop-blur-sm">
                ✨ SESUDAH SPA
              </span>
            </div>

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - groomingSlider}% 0 0)` }}
            >
              <CatBeforeGroomingSVG />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-900/85 text-amber-100 text-[11px] font-extrabold backdrop-blur-sm">
                SEBELUM MANDI
              </span>
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
              style={{ left: `${groomingSlider}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-sm flex items-center justify-center shadow-lg border-2 border-white">
                ⇄
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal dengan Prev / Next */}
      {activeDetail && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-emerald-100"
          >
            <div className="h-64 sm:h-72 w-full bg-emerald-50 relative">
              {activeDetail.svg}

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === 0 ? filtered.length - 1 : prev - 1
                  )
                }
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white font-extrabold flex items-center justify-center transition"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev + 1) % filtered.length)
                }
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white font-extrabold flex items-center justify-center transition"
              >
                ›
              </button>

              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-bold">
                {selectedIndex + 1} / {filtered.length}
              </span>
            </div>

            <div className="p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  {activeDetail.kategori}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {activeDetail.spesifikasi}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-emerald-950 mb-1">
                {activeDetail.judul}
              </h3>
              <p className="text-xs font-bold text-emerald-600 mb-3">
                {activeDetail.subjudul}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {activeDetail.deskripsi}
              </p>

              <div className="flex gap-3">
                <Link
                  to="/booking"
                  onClick={() => setSelectedIndex(null)}
                  className="btn flex-1 py-3.5 text-sm"
                >
                  Booking Tipe Kamar Ini
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="btn btn-o px-5 py-3.5 text-sm"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}