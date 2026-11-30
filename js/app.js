const $ = s => document.querySelector(s);
const rp = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const tgl = t => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const DEMO_USER = { nama: 'Admin Natie', email: 'admin@cafenatie.com', password: 'admin123' };
const getUsers = () => JSON.parse(localStorage.getItem('natie_users') || '[]');
const session = () => localStorage.getItem('natie_session');

function logout() { localStorage.removeItem('natie_session'); localStorage.removeItem('natie_cart'); location.href = 'index.html'; }
function pesan(t, tipe = 'danger') { const e = $('#err'); e.className = 'alert alert-' + tipe; e.textContent = t; }

function renderNav() {
  const masuk = session();
  $('#nav').innerHTML = `<nav class="navbar navbar-expand-md navbar-natie"><div class="container">
  <a class="navbar-brand" href="index.html">☕ Cafe Natie</a>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Buka menu"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav ms-auto align-items-md-center gap-md-2">
  <li><a class="nav-link" href="index.html#tentang">Tentang</a></li><li><a class="nav-link" href="index.html#informasi">Informasi</a></li><li><a class="nav-link" href="index.html#signature">Signature</a></li>
  ${masuk
    ? `<li><a class="nav-link" href="menu.html">Menu Utama</a></li><li><button class="btn btn-crema btn-sm" onclick="logout()">Keluar</button></li>`
    : `<li><a class="nav-link" href="login.html">Masuk</a></li><li><a class="btn btn-crema btn-sm" href="register.html">Daftar</a></li>`}
  </ul></div></div></nav>`;
}

const foto = (d, cls = 'card-img-natie') => `<img class="${cls}" src="${d.gambar}" alt="${d.nama || d.judul}" style="object-position:${d.pos || 'center'}">`;

function kartuInfo(d) {
  return `<div class="col-md-6 col-lg-3"><a class="menu-card h-100" href="detail.html?id=${d.id}">${foto(d)}
  <div class="p-3"><span class="tag">${d.kategori}</span> <small class="text-muted">${tgl(d.tanggal)}</small>
  <h3 class="mt-2">${d.judul}</h3><p class="mb-0">${d.ringkasan}</p></div></a></div>`;
}

function kartuMenu(d, tombol) {
  return `<div class="col-sm-6 col-lg-4 col-xl-3"><div class="menu-card h-100 d-flex flex-column">
  ${d.gambar ? foto(d) : `<div class="menu-emoji">${d.emoji}</div>`}
  <div class="p-3 d-flex flex-column flex-grow-1"><small class="text-kat">${d.kategori}</small><h3>${d.nama}</h3>
  <p>${d.deskripsi}</p><div class="mt-auto d-flex justify-content-between align-items-center"><strong>${rp(d.harga)}</strong>
  ${tombol ? `<button class="btn btn-crema btn-sm" onclick="tambah(${d.id})">Tambah</button>` : ''}</div></div></div></div>`;
}

function renderDetail() {
  const d = INFO_DATA.find(i => i.id === Number(new URLSearchParams(location.search).get('id')));
  if (!d) { $('#detail').innerHTML = '<p>Informasi tidak ditemukan. <a href="index.html#informasi">Kembali ke Halaman Utama</a></p>'; return; }
  $('#detail').innerHTML = `<div class="row g-5"><div class="col-lg-6">${foto(d, 'hero-img')}</div><div class="col-lg-6">
  <span class="tag">${d.kategori}</span> <small class="text-muted">${tgl(d.tanggal)}</small><h1 class="mt-2">${d.judul}</h1>
  ${d.isi.split('\n').map(p => `<p class="fs-5">${p}</p>`).join('')}<a href="index.html#informasi" class="btn btn-outline-dark">Kembali ke Halaman Utama</a></div></div>`;
}

function doLogin(e) {
  e.preventDefault();
  const email = $('#email').value.trim(), pass = $('#password').value;
  let user = null;
  for (const u of [DEMO_USER, ...getUsers()]) { if (u.email === email) user = u; }
  if (email === '' || pass === '') {
    pesan('Email dan kata sandi wajib diisi.');
  } else if (user === null) {
    pesan('Email belum terdaftar. Silakan daftar dulu.');
  } else if (user.password !== pass) {
    pesan('Kata sandi salah.');
  } else {
    localStorage.setItem('natie_session', user.nama);
    pesan('Login berhasil! Mengalihkan ke Menu Utama…', 'success');
    setTimeout(() => { location.href = 'menu.html'; }, 800);
  }
}

function doRegister(e) {
  e.preventDefault();
  const nama = $('#nama').value.trim(), email = $('#email').value.trim();
  const pass = $('#password').value, konf = $('#konfirmasi').value;
  const users = getUsers();
  if (nama === '' || email === '' || pass === '') {
    pesan('Semua kolom wajib diisi.');
  } else if (!email.includes('@')) {
    pesan('Format email tidak valid.');
  } else if (pass.length < 6) {
    pesan('Kata sandi minimal 6 karakter.');
  } else if (pass !== konf) {
    pesan('Konfirmasi kata sandi tidak sama.');
  } else if (email === DEMO_USER.email || users.some(u => u.email === email)) {
    pesan('Email sudah terdaftar.');
  } else {
    users.push({ nama, email, password: pass });
    localStorage.setItem('natie_users', JSON.stringify(users));
    pesan('Registrasi berhasil! Mengalihkan ke halaman login…', 'success');
    setTimeout(() => { location.href = 'login.html'; }, 1000);
  }
}

/* Menu Utama: katalog, filter, keranjang */
let menu = MENU_DATA, kategori = 'Semua', cart = JSON.parse(localStorage.getItem('natie_cart') || '{}');
function renderKatalog() {
  const kats = ['Semua', ...new Set(menu.map(m => m.kategori))];
  $('#filter').innerHTML = kats.map(k => `<button class="pill ${k === kategori ? 'aktif' : ''}" onclick="kategori='${k}';renderKatalog()">${k}</button>`).join('');
  $('#katalog').innerHTML = menu.filter(m => kategori === 'Semua' || m.kategori === kategori).map(m => kartuMenu(m, true)).join('');
}
function tambah(id) { cart[id] = (cart[id] || 0) + 1; simpanCart(); }
function ubah(id, n) { cart[id] += n; if (cart[id] <= 0) delete cart[id]; simpanCart(); }
function simpanCart() { localStorage.setItem('natie_cart', JSON.stringify(cart)); renderCart(); }
function renderCart() {
  const baris = Object.keys(cart).map(id => ({ m: menu.find(x => x.id === Number(id)), q: cart[id] })).filter(b => b.m);
  $('#jumlah').textContent = baris.reduce((a, b) => a + b.q, 0);
  $('#isiCart').innerHTML = baris.length === 0 ? '<p>Keranjang masih kosong. Pilih menu lalu tekan Tambah.</p>'
    : baris.map(b => `<div class="d-flex justify-content-between align-items-center mb-3"><div><strong>${b.m.nama}</strong><br><small>${rp(b.m.harga)}</small></div>
    <div class="btn-group btn-group-sm"><button class="btn btn-outline-dark" onclick="ubah(${b.m.id},-1)">−</button><span class="btn disabled">${b.q}</span><button class="btn btn-outline-dark" onclick="ubah(${b.m.id},1)">+</button></div></div>`).join('');
  $('#total').textContent = rp(baris.reduce((a, b) => a + b.m.harga * b.q, 0));
}
function checkout() {
  if (Object.keys(cart).length === 0) { alert('Keranjang masih kosong.'); return; }
  alert('Terima kasih! Pesanan kamu sudah kami terima.'); cart = {}; simpanCart();
}
async function renderDashboard() {
  if (!session()) { location.href = 'login.html'; return; }
  $('#halo').textContent = 'Halo, ' + session() + '!';
  try { const r = await fetch('/api/menu'); if (r.ok) menu = await r.json(); } catch (_) {}
  renderKatalog(); renderCart();
}

renderNav();
const halaman = document.body.dataset.page;
if (halaman === 'home') {
  $('#infoCards').innerHTML = INFO_DATA.map(kartuInfo).join('');
  $('#signatureCards').innerHTML = MENU_DATA.filter(m => m.kategori === 'Signature Coffee').map(m => kartuMenu(m, false)).join('');
}
if (halaman === 'detail') renderDetail();
if (halaman === 'dashboard') renderDashboard();
