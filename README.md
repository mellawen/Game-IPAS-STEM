# 🚀 Petualangan Gaya & Gerak — IPAS Kelas V (Berbasis STEM)

Media belajar dan **game edukasi interaktif berbasis web** untuk mata pelajaran **IPAS Kelas V SD (Kurikulum Merdeka — Fase C)** materi **Gaya dan Gerak** dengan pendekatan **STEM** (*Science, Technology, Engineering, Mathematics*).

Dibangun dengan standar web murni (**HTML5, CSS3, JavaScript ES6+**) tanpa proses build sehingga dapat langsung dibuka di browser maupun dipublikasikan gratis melalui **GitHub Pages**.

---

## ✨ Alur Belajar Utama

1. **📘 Tahap 1 — Modul & Bahan Ajar Interaktif (5 Bab)**
   - **Bab 1:** Mengenal Gaya & Pengaruhnya pada Benda *(dilengkapi Simulasi Dorong & Tarik Kotak)*
   - **Bab 2:** Jenis-Jenis Gaya & Rahasia Gaya Gesek *(6 kartu interaktif + Simulasi 3 Permukaan: Es, Kayu, Karpet)*
   - **Bab 3:** Gerak, Jarak, Waktu, dan Kecepatan *(Segitiga rumus `S-V-T` + Simulasi Lintasan Kecepatan)*
   - **Bab 4:** Pesawat Sederhana & *Engineering Design Process* (EDP)
   - **Bab 5:** Rangkuman Materi & Proyek Mini *Mobil Layar Bertenaga Angin* *(lengkap tabel pengamatan digital)*

2. **🎮 Tahap 2 — Latihan Soal & Lab Mini-Game STEM (3 Arena)**
   - **Sortir & Tebak Gaya (10 Soal Bergambar SVG):** Identifikasi jenis gaya, pengaruh gaya, dan pesawat sederhana dengan kombo & pembahasan langsung.
   - **Lab Rekayasa Mobil Mainan (3 Misi STEM):** Atur gaya dorong pegas, jenis roda (gaya gesek), dan beban muatan agar mobil berhenti tepat di zona target.
   - **Hitung Cepat Kecepatan & Resultan Gaya (8 Soal):** Latihan numerasi `v = s ÷ t`, `s = v × t`, `t = s ÷ v`, serta resultan gaya searah/berlawanan arah.

3. **📝 Tahap 3 — Evaluasi Akhir (20 Soal Pilihan Ganda)**
   - 20 soal pilihan ganda (`A–D`) mencakup pilar **S, T, E, M** secara seimbang.
   - Navigasi nomor soal, penanda *ragu-ragu*, pencatat waktu ramah siswa, dan opsi **acak urutan soal**.
   - **Hasil Lengkap:** Skor `0–100`, status ketuntasan (`KKTP ≥ 70`), grafik batang penguasaan per pilar **STEM**, pembahasan setiap soal, serta **Piagam Penghargaan Digital siap cetak (Print / Save as PDF)**.

---

## 🎯 Pendekatan STEM

| Pilar | Penerapan dalam Aplikasi |
| :--- | :--- |
| **S — Science** | Konsep gaya, 5 pengaruh gaya, jenis-jenis gaya, gaya gesek, gravitasi, magnet |
| **T — Technology** | Rem sepeda, pelumas rantai, shockbreaker, katrol, dan kereta cepat Maglev |
| **E — Engineering** | Simulasi *Lab Rekayasa Mobil Mainan* & proyek mini berbasis langkah EDP |
| **M — Mathematics** | Rumus jarak-waktu-kecepatan (`S-V-T`) dan perhitungan resultan gaya (Newton) |

---

## 📁 Struktur Repositori

```text
Game-IPAS-STEM/
├── index.html                        # Halaman utama SPA
├── css/
│   └── style.css                     # Desain responsif ramah anak & gaya cetak piagam
├── js/
│   ├── audio.js                      # Efek suara Web Audio API (dengan tombol mute)
│   ├── data.js                       # Data modul, bank soal latihan, & 20 soal evaluasi PG
│   ├── simulations.js                # Simulasi interaktif SVG (Dorong-Tarik, Gesek, Kecepatan)
│   └── app.js                        # Logika aplikasi, localStorage, mini-game, evaluasi
├── docs/
│   ├── kisi-kisi-dan-kunci-jawaban.md # Kisi-kisi 20 soal PG, kunci jawaban, & rubrik
│   └── modul-ajar-stem.md            # Ringkasan Modul Ajar / skenario pembelajaran guru
└── README.md
```

---

## 💻 Cara Menggunakan

### Opsi 1: Buka Langsung di Komputer
1. Unduh atau clone repositori ini.
2. Klik ganda berkas `index.html` untuk membukanya di browser (Chrome, Edge, Firefox, atau Safari).

### Opsi 2: Publikasikan ke GitHub Pages
1. Buka repositori `https://github.com/mellawen/Game-IPAS-STEM`.
2. Masuk ke **Settings → Pages**.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Setelah beberapa menit, game dapat diakses siswa secara daring melalui:  
   `https://mellawen.github.io/Game-IPAS-STEM/`

---

## 👨‍🏫 Dokumentasi Guru
- [Kisi-Kisi, Kunci Jawaban, dan Rubrik Penskoran](docs/kisi-kisi-dan-kunci-jawaban.md)
- [Ringkasan Modul Ajar Berbasis STEM](docs/modul-ajar-stem.md)
