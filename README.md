# uts-dpw-253307024

## Identitas Mahasiswa

| Field  | Detail                    |
|--------|---------------------------|
| NIM    | 253307024                 |
| Nama   | Fauzy Ahmad Muzayyin      |
| Kelas  | TI-1B                     |

---

## Deskripsi Project

Portal web **PPDB Sekolah Global Nusantara** — Ujian Tengah Semester  
Mata Kuliah: Desain & Pemrograman Web (TI24206)  
Dosen: Angger Binuko Paksi, M.Kom.

Project ini merupakan portal pendaftaran peserta didik baru (PPDB) bergaya **modern premium** yang dibangun menggunakan HTML5, CSS3 murni, dan JavaScript vanilla.

---

## Struktur Folder

```
uts-dpw-253307024/
├── asset/
│   ├── css/
│   │   └── style.css          ← Seluruh styling (external CSS)
│   ├── javascript/
│   │   └── script.js          ← Validasi form & toast notification
│   └── img/
│       └── alur_pendaftaran.jpeg ← Ilustrasi alur pendaftaran
├── index.html                 ← Beranda + Tabel Jadwal PPDB
├── alur.html                  ← Alur Pendaftaran + Gambar + OL
├── form.html                  ← Formulir Pendaftaran + Validasi JS
└── README.md
```

---

## Penjelasan Terkait Project

### A. Struktur & Semantik HTML5
- 3 halaman terpisah: `index.html`, `alur.html`, `form.html`
- Elemen: `<header>`, `<nav>`, `<main>`, `<footer>`
- Navigasi antar halaman via `<nav>` dengan active state

### B. Konten Halaman
- **index.html** Sambutan formal + Tabel Jadwal PPDB (`<table>`, `<thead>`, `<tbody>`)
- **alur.html** Ilustrasi `<img>` dari `asset/img/` + daftar `<ol>` prosedur 6 langkah
- **form.html** Form dengan input Nama, NIK (number), dropdown `<select>` Jalur Pendaftaran

### C. CSS3 Modern
- **Header** — `linear-gradient` komposit dua warna (biru → cyan)
- **Nav hover** — transisi `translateY(-3px)` + border-bottom animasi
- **Tabel** — Zebra striping (baris ganjil/genap berbeda warna)
- **Form focus** — `box-shadow` glow effect saat input difokus
- **Tombol** — Hover efek `translateY(-4px)` + shadow intensif

### D. JavaScript
- **Custom Toast Notification** — `<div id="toast">` muncul di bawah tengah layar, fade out 3 detik
- **Validasi form** — Cek field kosong + validasi NIK tepat 16 digit angka
- **Reset otomatis** — Form direset setelah pendaftaran berhasil
# uts-dpw-253307024
