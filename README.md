<div align="center">
  <img src="frontend/public/momozzy-hero.svg" alt="MomozzyCare Royal Cat Hotel & Boarding" width="100%" />
</div>

<h1 align="center">MomozzyCare — Luxury Cat Hotel & Boarding</h1>

<p align="center">
  <strong>Platform layanan penitipan dan perawatan kucing eksklusif di Sudirman (Jakarta Selatan) &amp; Bojong Gede (Bogor).</strong><br/>
  Dirancang dengan estetika <em>Royal Burgundy &amp; Champagne Gold</em> ala hotel bintang lima yang elegan, transparan, dan responsif.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-4A0D18?style=for-the-badge&logo=react&logoColor=E0C375" alt="React" />
  <img src="https://img.shields.io/badge/Vite-D92243?style=for-the-badge&logo=vite&logoColor=FFF5E5" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4A0D18?style=for-the-badge&logo=tailwind-css&logoColor=E0C375" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/FastAPI-D92243?style=for-the-badge&logo=fastapi&logoColor=FFF5E5" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python-4A0D18?style=for-the-badge&logo=python&logoColor=E0C375" alt="Python" />
</p>

<p align="center">
  <a href="#ringkasan-proyek">Ringkasan</a> •
  <a href="#fitur--section-utama">Fitur Utama</a> •
  <a href="#alur-pengalaman-pengguna">Alur Pengguna</a> •
  <a href="#sistem-desain">Sistem Desain</a> •
  <a href="#menjalankan-di-lokal">Instalasi</a>
</p>

---

## Ringkasan Proyek

**MomozzyCare** dirancang untuk menjawab kekhawatiran *cat parents* saat harus meninggalkan kucing kesayangan bepergian. Mengusung konsep **1 kamar 1 ekor** dan **nol kontak silang**, platform ini menyediakan reservasi suite privat ber-AC 24 jam, kalkulator estimasi biaya menginap, serta sistem **Pantau Anabul Real-Time** berbasis kode booking di cabang **Sudirman** dan **Bojong Gede**.

---

## Fitur & Section Utama

| Fitur / Halaman | Fungsi Utama |
| :--- | :--- |
| **Hero & Trust Bar** | Pengenalan layanan suite privat dengan akses cepat ke **Booking Kamar** dan **Pantau Kondisi Anabul**. |
| **Booking Online (`/booking`)** | Formulir reservasi multi-anabul terintegrasi API yang menghasilkan **Kode Booking** unik secara otomatis. |
| **Pantau Anabul (`/pantau`)** | Pelacakan kondisi harian real-time (suhu AC, jadwal makan, kesehatan, dan catatan perawatan) via kode reservasi. |
| **Fasilitas & Galeri** | Transparansi standar kebersihan, sanitasi ruangan, serta dokumentasi kamar suite privat. |
| **Harga & Estimasi** | Rincian tarif menginap per malam lengkap dengan simulasi total biaya berdasarkan durasi check-in dan check-out. |
| **Syarat, FAQ & Kontak** | Panduan syarat kesehatan anabul (vaksinasi, bebas kutu/jamur) dan informasi lokasi cabang Sudirman & Bojong Gede. |
| **Portal Admin (`/login`)** | Dashboard pengelolaan reservasi kamar dan pembaruan laporan harian anabul oleh staf hotel. |

---

## Alur Pengalaman Pengguna

<div align="center">
  <img src="frontend/public/user-flow.svg" alt="Alur Pengalaman Tamu MomozzyCare" width="100%" />
</div>

---

## Sistem Desain

| Token Warna | Kode Hex | Peran Visual |
| :--- | :--- | :--- |
| **Royal Burgundy** | `#4A0D18` | Latar panel utama, trust bar, dropdown navigasi, dan teks kontras tinggi. |
| **Velvet Crimson** | `#D92243` | Tombol aksi utama (CTA), indikator status aktif, dan aksen merek. |
| **Champagne Gold** | `#E0C375` | Garis bingkai arsitektural, pemisah kartu, dan aksen kemewahan. |
| **Warm Amber** | `#F69D39` | Sorotan statistik, indikator pemantauan aktif, dan cahaya hangat. |
| **Vanilla Cream** | `#FFF5E5` | Latar belakang halaman utama yang lembut dan nyaman dibaca. |

---

## Menjalankan di Lokal

### 1. Frontend (React + Vite + Tailwind CSS)
```bash
cd frontend
npm install
npm run dev