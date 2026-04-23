# Panduan Upload Project ke Render.com via GitHub

Website ini sekarang berjalan dengan sistem Full-Stack (Backend Express.js + Frontend React/Vite). Cara terbaik dan gratis untuk mem-hosting aplikasi tipe ini adalah melalui **Render.com**.

## Langkah 1: Persiapan di GitHub

1. Buka [GitHub](https://github.com/) dan buat repository baru (misal: `pgri-portal`).
2. Jangan centang "Add a README file" atau opsi lainnya (biarkan kosong).
3. Buka terminal (CMD/PowerShell/Git Bash) di folder project Anda (`C:\laragon\www\pgri-lubuk-sikaping-new`), lalu ketikkan perintah berikut secara berurutan:

```bash
git init
git add .
git commit -m "Initial commit for PGRI Portal"
git branch -M main
git remote add origin https://github.com/USERNAME-GITHUB-ANDA/pgri-portal.git
git push -u origin main
```
*(Ganti `USERNAME-GITHUB-ANDA/pgri-portal.git` dengan link repository GitHub Anda yang sebenarnya)*

## Langkah 2: Hubungkan ke Render.com

1. Kunjungi [Render.com](https://render.com/) dan login menggunakan akun GitHub Anda.
2. Di halaman Dashboard Render, klik tombol **New** -> pilih **Web Service**.
3. Pilih opsi **"Build and deploy from a Git repository"** lalu klik Next.
4. Hubungkan/otorisasi akun GitHub Anda, lalu pilih repository `pgri-portal` yang baru saja Anda buat.
5. Klik tombol **Connect**.

## Langkah 3: Konfigurasi Deployment di Render

Isi pengaturan (Settings) seperti berikut:

- **Name**: `pgri-portal` (atau terserah Anda)
- **Region**: Singapore / Oregon (Pilih yang paling dekat dengan Indonesia)
- **Branch**: `main`
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run start`

**SANGAT PENTING: Pengaturan Environment Variables (Rahasia)**

Karena file `.env` dan `google-credentials.json` tidak ikut terupload ke GitHub (demi keamanan), Anda wajib memasukkan rahasia tersebut langsung ke pengaturan Render:

1. Scroll ke bawah, cari bagian **Environment Variables**.
2. Klik **Add Environment Variable** satu per satu untuk kunci berikut (ambil isinya dari file `.env` di komputer Anda):
   - `GOOGLE_SHEET_ID` = `(isi dengan ID sheet Anda)`
   - `GOOGLE_DRIVE_FOLDER_ID` = `(isi dengan ID folder drive Anda)`
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL` = `(isi email service account Anda)`
   - `GEMINI_API_KEY` = `(isi API key gemini Anda)`
   - `VITE_GEMINI_API_KEY` = `(isi API key gemini Anda)`
   - `NODE_ENV` = `production`

**Rahasia Khusus (Kredensial Google):**
Karena file `google-credentials.json` tidak diupload, kita akan menggunakan cara "Rahasia" khusus yang didukung Render yaitu *Secret Files*.

1. Di bawah Environment Variables, cari bagian **Secret Files**.
2. Klik **Add Secret File**.
3. Pada kolom **Filename**, isi dengan: `google-credentials.json`
4. Pada kolom **Contents**, **copy-paste SELURUH ISI** file `google-credentials.json` yang ada di komputer Anda.

## Langkah 4: Selesaikan dan Jalankan

1. Setelah semua Environment Variables dan Secret Files terisi, klik tombol **Create Web Service** di bagian paling bawah.
2. Render akan mulai mendownload kode Anda, menginstall (Build), dan menjalankannya. Proses ini biasanya memakan waktu 2-4 menit.
3. Setelah selesai, statusnya akan berubah menjadi hijau ("Live").
4. Anda bisa melihat website Anda di link yang disediakan oleh Render (contoh: `https://pgri-portal-xyz.onrender.com`).

Selamat! Website PGRI Anda sudah berhasil online!