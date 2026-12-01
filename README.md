# Forum OSIS Kabupaten Pekalongan

Website profil + panel admin Forum OSIS Kabupaten Pekalongan.

- `frontend/` — React 18 + Vite
- `backend/` — Express 5, JWT, upload file
- Basis data: MongoDB (disarankan) atau file JSON lokal untuk demo

---

## 1. Menjalankan secara lokal

Prasyarat: **Node.js 18.18+** dan npm.

### Terminal 1 — backend

```powershell
cd backend
npm install
npm run dev
```

Backend berjalan di `http://localhost:5000`.

Secara default `.env` berisi `USE_MEMORY_DB=true`, sehingga data disimpan di
`backend/data/db.json` (tanpa perlu MongoDB) dan tetap ada setelah restart.

### Terminal 2 — frontend

```powershell
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Vite otomatis mem-proxy `/api` dan `/uploads`
ke backend, jadi tidak ada URL/port yang ditulis di kode frontend.

### Login admin

Buka `http://localhost:5173/admin/login` lalu gunakan
`ADMIN_USERNAME` dan `ADMIN_PASSWORD` dari `backend/.env`.

---

## 2. Build & menjalankan versi produksi

Backend dapat menyajikan hasil build frontend sekaligus, sehingga cukup satu
service/domain.

```powershell
cd frontend
npm install
npm run build

cd ..\backend
npm install --omit=dev
$env:NODE_ENV="production"
npm start
```

Buka `http://localhost:5000`. Semua route (termasuk `/berita/...`,
`/admin/...`) dilayani dengan SPA fallback.

---

## 3. Konfigurasi environment

Salin `backend/.env.example` menjadi `backend/.env` lalu sesuaikan.

| Variabel | Wajib | Keterangan |
|---|---|---|
| `PORT` | tidak | Default `5000`. |
| `NODE_ENV` | ya (produksi) | Set `production`. |
| `MONGODB_URI` | disarankan | Connection string MongoDB Atlas/server sendiri. |
| `USE_MEMORY_DB` | tidak | `true` = simpan ke `backend/data/db.json`. |
| `JWT_SECRET` | ya (produksi) | String acak panjang. Server menolak start tanpa ini di produksi. |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | ya | Akun admin awal; dibuat otomatis saat start. |
| `CORS_ORIGIN` | kondisional | Isi jika frontend di domain terpisah, pisahkan dengan koma. |
| `TRUST_PROXY` | kondisional | Set `true` jika di belakang reverse proxy (Render, Nginx). |
| `VITE_API_URL` (frontend) | tidak | Hanya jika API di domain lain, mis. `https://api.domain.com/api`. |

**Ganti `ADMIN_PASSWORD` dan `JWT_SECRET` sebelum deploy.** Jangan commit `.env`.

### Memakai MongoDB Atlas

1. Buat cluster gratis (M0) di MongoDB Atlas dan user database.
2. Allow access dari IP server (atau `0.0.0.0/0` untuk awal).
3. Isi `MONGODB_URI`, set `USE_MEMORY_DB=false`. Sertakan nama database, mis.
   `mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/osis?retryWrites=true&w=majority`.
4. Jalankan `npm start` di backend. Akun admin dan pengaturan awal dibuat otomatis.
5. Cek `/api/health` — nilai `database` harus `mongo`.

> Catatan: cluster Free (M0) di-pause Atlas setelah 30 hari tanpa koneksi.
> Data tetap aman dan bisa di-resume dari dashboard. Untuk mencegahnya, buat
> monitor gratis yang memanggil endpoint yang menyentuh database, mis.
> `GET /api/settings`, setiap 10–15 menit.

### Migrasi data lama dari file JSON

Jika sebelumnya memakai mode JSON dan ingin memindahkan isinya ke MongoDB:

```powershell
cd backend
npm run migrate -- --dry-run   # simulasi, tidak menulis apa pun
npm run migrate                # migrasi sungguhan
```

Skrip membaca `backend/data/db.json`, melewati data yang sudah ada (berdasarkan
slug/url/nama), dan **tidak** memigrasikan akun user karena admin dibuat
otomatis oleh server. File JSON lama tidak diubah, jadi tetap bisa dipakai
sebagai cadangan.

---

## 4. Deploy (contoh)

Panduan gratis langkah demi langkah dari GitHub sampai online:
**[DEPLOY.md](DEPLOY.md)** (GitHub + Vercel + Render + MongoDB Atlas).

Karena frontend dan API bisa satu domain, deploy paling sederhana adalah VPS /
Render dengan langkah:

- **Build command:** `npm --prefix backend install && npm --prefix frontend install && npm --prefix frontend run build`
- **Start command:** `npm --prefix backend start`
- **Environment:** isi semua variabel pada tabel di atas (`NODE_ENV=production`).

Catatan penting:

- Upload foto disimpan di `backend/uploads/`. Pada hosting dengan disk sementara
  (Render free, Railway tanpa volume), file akan hilang saat redeploy. Gunakan
  persistent volume atau simpan media lewat URL eksternal.
- Data hanya aman jika memakai MongoDB. Mode file JSON tidak cocok untuk
  multi-instance / disk sementara.
- Health check tersedia di `/api/health`.

---

## 5. Perintah berguna

```powershell
cd backend
npm test          # unit test store
npm run dev       # node --watch
npm run start
npm run migrate   # migrasi db.json -> MongoDB

cd frontend
npm run build     # hasil di frontend/dist
npm run dev
```
