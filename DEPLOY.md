# Deploy Gratis: GitHub + Vercel + Render + MongoDB Atlas

Panduan dari nol sampai website online, semua memakai paket gratis.

## Arsitektur

```
GitHub (kode)
   ├── Vercel        -> frontend React (statis, gratis)
   ├── Render        -> backend Express (free web service)
   └── MongoDB Atlas -> database (free cluster M0)
```

Kenapa backend tidak di Vercel? Vercel hanya cocok untuk frontend statis dan
serverless function. Backend ini berjalan sebagai server Express dan menerima
upload file ke disk, yang tidak didukung Vercel. Jadi frontend di Vercel,
backend di Render.

> Alternatif paling sederhana: satu service Render yang menyajikan frontend +
> API sekaligus (tanpa Vercel). Panduan ini memakai Vercel sesuai permintaan.

---

## 0. Yang dibutuhkan

- Akun GitHub, Vercel, Render, dan MongoDB Atlas (semua gratis).
- Git terpasang di komputer — unduh di https://git-scm.com/download/win
  (atau pasang lewat PowerShell: `winget install --id Git.Git -e`).
  Belum punya Git? Bisa juga pakai **GitHub Desktop** (https://desktop.github.com):
  menu **File → Add local repository** → pilih folder proyek → **Publish repository**.
- Proyek sudah jalan lokal dan MongoDB Atlas sudah terhubung.

---

## 1. Push proyek ke GitHub

Di folder proyek (`D:\forum osis kab pkl`):

```powershell
git init -b main
git add .
git status          # pastikan .env, node_modules, data, uploads TIDAK ikut
git commit -m "Website Forum OSIS Kabupaten Pekalongan"
```

Jika git meminta identitas:

```powershell
git config user.name "Nama Kamu"
git config user.email "email@kamu.com"
```

Buat repo baru di https://github.com/new (jangan centang "Add README"),
lalu:

```powershell
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

File yang **tidak** ikut ter-commit (sudah diatur `.gitignore`):
`.env`, `node_modules/`, `frontend/dist/`, `backend/data/`, isi `backend/uploads/`.

---

## 2. Siapkan MongoDB Atlas

1. https://cloud.mongodb.com → cluster Free (M0).
2. **Database Access** → user database + password kuat.
3. **Network Access** → Add IP Address → `0.0.0.0/0`
   (karena IP Render berubah-ubah; autentikasi tetap wajib).
4. Salin connection string, tambahkan nama database:

```
mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/osis?retryWrites=true&w=majority
```

Password yang mengandung `@ : / # ? %` harus di-encode (`@` → `%40`, dst).

---

## 3. Deploy backend ke Render (gratis)

1. Buka https://render.com → **New** → **Web Service**.
2. Hubungkan akun GitHub, pilih repo proyek.
3. Isi:
   - **Name:** `fosis-backend` (bebas)
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free**
   - **Health Check Path:** `/api/health`
4. Tambahkan **Environment Variables**:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | connection string Atlas (dengan `/osis`) |
| `USE_MEMORY_DB` | `false` |
| `JWT_SECRET` | string acak panjang |
| `ADMIN_USERNAME` | email admin |
| `ADMIN_PASSWORD` | password admin yang kuat |
| `TRUST_PROXY` | `true` |
| `CORS_ORIGIN` | isi nanti setelah Vercel jadi |

Buat `JWT_SECRET` acak:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

5. Klik **Create Web Service** dan tunggu build selesai.
6. Catat URL backend, mis. `https://fosis-backend.onrender.com`.
7. Tes: buka `https://fosis-backend.onrender.com/api/health`

```json
{ "status": "ok", "database": "mongo" }
```

Jika `database` bukan `mongo`, cek env `MONGODB_URI` dan IP Access List Atlas.
Di mode produksi, server sengaja **menolak start** bila MongoDB gagal.

> Render free tidur setelah ±15 menit tanpa kunjungan. Permintaan pertama
> setelah tidur bisa lambat 30–60 detik. Ini normal.

---

## 4. Deploy frontend ke Vercel (gratis)

1. Buka https://vercel.com/new → import repo GitHub yang sama.
2. Atur:
   - **Root Directory:** `frontend`  ← penting
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. **Environment Variables**:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://fosis-backend.onrender.com/api` |

Gunakan URL backend dari langkah 3 dan **akhiri dengan `/api`**.

4. Klik **Deploy**.
5. Catat URL Vercel, mis. `https://fosis-kab-pekalongan.vercel.app`.
6. Buka URL tersebut. Halaman harus tampil, dan coba refresh di `/berita`
   (tidak boleh 404 — ini ditangani `frontend/vercel.json`).

`VITE_API_URL` dibaca saat build. Kalau diubah, lakukan **Redeploy** di Vercel.

---

## 5. Hubungkan CORS

1. Kembali ke Render → service backend → **Environment**.
2. Ubah `CORS_ORIGIN` menjadi URL Vercel (tanpa slash di akhir):

```
https://fosis-kab-pekalongan.vercel.app
```

3. Simpan → Render otomatis redeploy.
4. Jika memakai custom domain, tambahkan juga, pisahkan koma:

```
https://fosis-kab-pekalongan.vercel.app,https://domainkamu.com
```

---

## 6. Tes dari awal sampai akhir

1. Buka `https://fosis-backend.onrender.com/api/health` → `"database":"mongo"`.
2. Buka website Vercel.
3. Login admin di `/admin/login`.
4. Buat 1 berita + 1 program + 1 anggota.
5. Refresh halaman publik → konten muncul.
6. Buka Atlas → Data Explorer → database `osis` → collection `news` →
   data baru harus ada.
7. Buka detail berita langsung (copy URL) lalu refresh → harus tampil, bukan 404.
8. Kirim pesan dari halaman Kontak → cek menu **Pesan** di admin.

---

## 7. Cara update website

Setiap `git push` ke branch `main` otomatis memicu deploy ulang:

```powershell
git add .
git commit -m "Update konten/fitur"
git push
```

- Vercel membangun ulang frontend.
- Render membangun ulang backend dan me-restart service.

---

## 8. Batasan paket gratis (penting)

| Layanan | Batas gratis | Dampak |
|---|---|---|
| Vercel Hobby | bandwidth & build terbatas | cukup untuk website sekolah |
| Render Free | tidur setelah ±15 menit, disk sementara | request pertama lambat; file upload hilang saat restart/redeploy |
| Atlas M0 | 512 MB, 100 ops/detik, pause setelah 30 hari tanpa koneksi | cukup untuk konten teks; buat monitor agar tidak pause |

### Soal foto/gambar

Karena disk Render free bersifat sementara, **jangan andalkan upload file**
untuk gambar yang harus permanen. Pilihan gratis:

1. **Tempel URL gambar** — form Berita, Program, dan Anggota sekarang punya
   kolom "atau tempel URL gambar". Unggah foto ke layanan gratis seperti
   Cloudinary (free tier), lalu tempel URL `https://...` di form.
2. Menu **Media** juga sudah mendukung input URL.
3. Jika tetap upload file, gambar akan tampil sampai service restart/redeploy,
   setelah itu hilang.

Data teks (berita, anggota, program, pesan, pengaturan) aman di MongoDB.

---

## 9. Troubleshooting

| Gejala | Penyebab & solusi |
|---|---|
| `Failed to fetch` / CORS | `CORS_ORIGIN` di Render belum sama persis dengan URL Vercel (tanpa slash). Simpan lalu redeploy. |
| Login selalu gagal | Cek `ADMIN_USERNAME`/`ADMIN_PASSWORD` di Render. Lihat log: "Akun admin awal dibuat...". |
| `/api/health` → `"database":"json"` | `MONGODB_URI` salah/kosong. Di produksi server seharusnya gagal start; cek log Render. |
| Server Render gagal start | Pastikan `JWT_SECRET` dan `MONGODB_URI` terisi, `NODE_ENV=production`. |
| Halaman Vercel blank | Pastikan Root Directory `frontend`, preset Vite, env `VITE_API_URL` benar, lalu redeploy. |
| Refresh `/berita` → 404 | `frontend/vercel.json` tidak ikut ter-commit atau preset bukan Vite. |
| Gambar hilang setelah beberapa saat | Disk Render free sementara. Pakai URL gambar (Cloudinary/Imgur). |
| Backend lambat pertama kali | Render free cold start. Normal. |
| Atlas error "IP not allowed" | Tambahkan `0.0.0.0/0` di Network Access. |

---

## 10. Checklist keamanan sebelum publish

### Pastikan `.env` tidak ikut ter-upload

Setelah install Git dan sebelum push:

```powershell
git check-ignore -v backend/.env
git status --short
```

- `git check-ignore` harus menampilkan baris yang cocok dengan `.gitignore`.
- `backend/.env` **tidak boleh** muncul di `git status`.
- Jangan upload folder lewat tombol **"upload files"** di web GitHub —
  cara itu **tidak membaca `.gitignore`** dan bisa ikut mengunggah `.env`.
  Gunakan Git CLI atau GitHub Desktop.

### Ganti kredensial ini sebelum online

| Kredensial | Kondisi sekarang | Tindakan |
|---|---|---|
| `ADMIN_PASSWORD` | `Fokapgen8` (lemah, sudah pernah tampil di percakapan) | Ganti dengan 12+ karakter acak |
| `JWT_SECRET` | pernah tampil di percakapan | Rotasi dengan string acak baru |
| Password user Atlas | pendek | Rotasi ke 16+ karakter acak |

Ganti di **dua tempat** agar konsisten:

1. `backend/.env` untuk lokal.
2. **Environment Variables** Render untuk produksi.

Sejak update terakhir, server otomatis menyinkronkan password admin dengan
`ADMIN_PASSWORD` saat start — jadi cukup ubah env lalu restart/redeploy, tanpa
perlu menghapus user di database. `JWT_SECRET` baru otomatis membuat semua
token lama tidak berlaku (semua pengguna harus login ulang).

### Hal yang tidak boleh masuk repo

- `backend/.env` (sudah diabaikan)
- `backend/data/` (berisi data + hash password)
- isi `backend/uploads/`
- `node_modules/`, `frontend/dist/`

### Kalau `.env` terlanjur ter-push

Anggap semua isinya bocor:

1. Segera rotasi password Atlas, `JWT_SECRET`, dan `ADMIN_PASSWORD`.
2. Hapus dari riwayat Git (`git rm --cached backend/.env`, commit, atau
   `git filter-repo`), lalu force push.
3. Update env di Render dengan nilai baru.

### Catatan lain

- Variabel yang diawali `VITE_` akan **tertanam di kode frontend** dan bisa
  dilihat siapa pun. Jangan pernah menaruh secret dengan prefix `VITE_`.
- `0.0.0.0/0` di Atlas boleh dipakai selama password kuat; setelah IP server
  tetap diketahui, batasi daftar IP.
- Vercel dan Render otomatis memakai HTTPS.

---

## 11. Ringkasan biaya

- GitHub: gratis
- Vercel Hobby: gratis
- Render Free: gratis
- MongoDB Atlas M0: gratis (free forever)

Tidak ada tagihan otomatis selama tetap memakai paket gratis dan tidak
meng-upgrade cluster/instance.
