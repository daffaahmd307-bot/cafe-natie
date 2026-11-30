// Project 2: CRUD API Cafe Natie (data dummy sama dengan Project 1)
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // sekaligus menyajikan website Project 1

const baca = f => JSON.parse(fs.readFileSync(`./data/${f}.json`, 'utf8'));

// Membuat endpoint CRUD lengkap untuk satu data
function crud(path, list, wajib) {
  let nextId = Math.max(...list.map(x => x.id)) + 1;
  const cari = id => list.findIndex(x => x.id === Number(id));
  const lengkap = b => wajib.every(k => b[k] !== undefined && String(b[k]).trim() !== '');
  const hargaOk = b => !('harga' in b) || Number.isFinite(Number(b.harga));
  const r = express.Router();

  r.get('/', (req, res) => res.json(list));
  r.get('/:id', (req, res) => {
    const i = cari(req.params.id);
    i === -1 ? res.status(404).json({ pesan: 'Data tidak ditemukan' }) : res.json(list[i]);
  });
  r.post('/', (req, res) => {
    if (!lengkap(req.body) || !hargaOk(req.body)) return res.status(400).json({ pesan: `Wajib diisi: ${wajib.join(', ')}` });
    const item = { ...req.body, id: nextId++ };
    if ('harga' in item) item.harga = Number(item.harga);
    list.push(item);
    res.status(201).json(item);
  });
  r.put('/:id', (req, res) => {
    const i = cari(req.params.id);
    if (i === -1) return res.status(404).json({ pesan: 'Data tidak ditemukan' });
    if (!lengkap(req.body) || !hargaOk(req.body)) return res.status(400).json({ pesan: `Wajib diisi: ${wajib.join(', ')}` });
    list[i] = { ...req.body, id: list[i].id };
    res.json(list[i]);
  });
  r.patch('/:id', (req, res) => {
    const i = cari(req.params.id);
    if (i === -1) return res.status(404).json({ pesan: 'Data tidak ditemukan' });
    if (Object.keys(req.body).length === 0 || !hargaOk(req.body)) return res.status(400).json({ pesan: 'Isi minimal satu field yang valid' });
    list[i] = { ...list[i], ...req.body, id: list[i].id };
    res.json(list[i]);
  });
  r.delete('/:id', (req, res) => {
    const i = cari(req.params.id);
    if (i === -1) return res.status(404).json({ pesan: 'Data tidak ditemukan' });
    res.json({ pesan: 'Data berhasil dihapus', data: list.splice(i, 1)[0] });
  });
  app.use(path, r);
}

crud('/api/menu', baca('menu'), ['nama', 'kategori', 'harga']);
crud('/api/info', baca('info'), ['judul', 'kategori', 'isi']);

app.listen(3000, () => console.log('Cafe Natie jalan di http://localhost:3000'));
