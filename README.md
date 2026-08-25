# Sahilur — Portfolio Website

Portofolio pribadi Sahilur Rohman Wafiq El-Amma. Dibangun sebagai situs statis
(HTML, CSS, JS murni — tanpa framework/build tool), jadi bisa langsung dibuka
di browser atau di-hosting di mana saja (GitHub Pages, Netlify, Vercel, cPanel,
VPS kamu sendiri, dll).

## Struktur folder

```
portfolio-sahilur/
├── index.html              # Halaman utama (semua section)
├── style.css           # Semua Styling, variabel warna, animasi
├── script.js               # Preloader, tema, bahasa, galaxy canvas, komentar, dll
├── assets/
│   └── images/
│       ├── avatar-cartoon.jpg     # Foto avatar kartun (About)
│       ├── avatar-photo.jpg       # Foto asli (muncul saat foto avatar diklik)
│       ├── logo-syainuick.png     # Logo Syainuick Hosting (Experience)
│       └── logo-senuxcloud.png    # Logo Senuxcloud (Experience)
└── README.md
```

## Cara menjalankan

Cukup buka `index.html` langsung di browser. Untuk hasil terbaik (supaya path
gambar & font ke-load dengan benar seperti saat production), jalankan lewat
local server, contoh:

```bash
# Python
python3 -m http.server 8000

# atau Node.js
npx serve .
```

Lalu buka `http://localhost:8000` di browser.

## Cara deploy

Upload seluruh isi folder ini (bukan cuma index.html) ke hosting kamu:

- **GitHub Pages / Netlify / Vercel**: drag-and-drop folder ini atau push ke repo.
- **VPS / cPanel**: upload semua file ke `public_html` (atau document root),
  pastikan struktur folder `css/`, `js/`, `assets/` ikut ter-upload.

## Fitur

- Loading screen animasi saat pertama dibuka
- Toggle tema Dark / Light
- Toggle bahasa EN / ID (About, label navbar, dll — teks hero tetap English)
- Navbar responsif dengan menu hamburger di mobile
- Background galaxy animasi + efek ketik di Hero
- Kartu foto flip 3D di section About
- Komentar berjalan otomatis (marquee) + form tambah komentar
- Section Skills, Project, Experience, dan Let's Talk (Instagram, TikTok,
  Discord, Email)

## Kustomisasi

- **Warna**: ubah variabel di bagian atas `css/style.css` (`:root { ... }`)
- **Teks About / komentar / typed text**: ada di `js/script.js`
- **Ganti gambar**: tinggal timpa file di `assets/images/` dengan nama file
  yang sama, atau ubah path `src` di `index.html`

