# Cafe Natie — UTS Pemrograman Web 1

Website kedai kopi dan bakery **Cafe Natie** (Project 1) beserta CRUD API-nya (Project 2) dalam satu repository.

| Identitas | |
|---|---|
| NPM | [24552011307] |
| Nama Mahasiswa | [Daffa Ahmad Al-Fajri] |
| Kelas | [TIF RP 24B CID] |
| Mata kuliah | Pemrograman Web 1 |

## Cara menjalankan
Butuh Node.js 18+.
```bash
npm install
npm start
```
Buka http://localhost:3000 (website) dan http://localhost:3000/api/menu (API). Project 1 juga bisa dibuka langsung lewat `index.html`, tetapi katalog akan memakai data lokal `js/data.js` bukan API.

## Project 1 — Website
- Bootstrap 5 + Google Fonts, tema espresso, krem, dan karamel.
- Halaman: Utama (`index.html`), Detail Informasi (`detail.html?id=1`), Login, Registrasi, Menu Utama (`menu.html`, perlu login).
- Fitur Menu Utama: filter kategori, keranjang pesanan, dan tombol Keluar.
- **Akun demo:** `admin@cafenatie.com` / `admin123`. Akun baru dari halaman Registrasi disimpan di `localStorage`.

### Alur validasi login (`doLogin` di `js/app.js`)
1. Jika email atau kata sandi kosong → tampilkan error.
2. Jika email tidak ada di daftar akun → "Email belum terdaftar".
3. Jika kata sandi tidak cocok → "Kata sandi salah".
4. Jika semua cocok → simpan sesi, tampilkan pesan sukses, lalu pindah ke `menu.html`.

`menu.html` memeriksa sesi saat dibuka. Tanpa login, pengguna dialihkan ke `login.html`.

### Screenshot Project 1
![Foto](screenshots/01-beranda.png)
![Foto](screenshots/02-registrasi-validasi.png)
![Foto](screenshots/03-login-validasi.png)
![Foto](screenshots/04-menu.png)
![Foto](screenshots/05-keranjang.png)
![Foto](screenshots/06-mobile-beranda.png)

## Project 2 — CRUD API
Resource `menu` dan `info` (CORS aktif).

| Method | Endpoint | Status |
|---|---|---|
| GET | /api/menu | 200 |
| GET | /api/menu/:id | 200, 404 |
| POST | /api/menu | 201, 400 |
| PUT | /api/menu/:id | 200, 400, 404 |
| PATCH | /api/menu/:id | 200, 400, 404 |
| DELETE | /api/menu/:id | 200, 404 |

Endpoint yang sama tersedia di `/api/info` (wajib: `judul`, `kategori`, `isi`). Data menu wajib: `nama`, `kategori`, `harga`.

### Pengujian dengan Bruno
1. Jalankan `npm start`.
2. Di Bruno pilih **Open Collection**, lalu pilih folder `bruno/`.
3. Jalankan request satu per satu atau **Run Collection**. Setiap request punya assert status.

### Screenshot hasil uji API
![Foto](screenshots/01-api-get-all-menu.png)
![Foto](screenshots/02-api-get-menu-by-id.png)
![Foto](screenshots/03-api-create-menu.png)
![Foto](screenshots/04-api-update-menu.png)
![Foto](screenshots/05-api-update-harga.png)
![Foto](screenshots/06-api-delete-menu.png)
![Foto](screenshots/07-api-400.png)
![Foto](screenshots/08-api-404.png)
![Foto](screenshots/09-api-all-information.png)

## Struktur folder
```
├── index.html, detail.html, login.html, register.html, menu.html
├── css/style.css
├── js/app.js          # logika halaman, login, registrasi, keranjang
├── js/data.js         # dibuat dari data/*.json
├── images/            # foto Cafe Natie
├── data/menu.json, info.json   # data dummy untuk API
├── server.js          # Express + CRUD API
└── bruno/             # koleksi pengujian API
```
