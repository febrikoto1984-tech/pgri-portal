# Panduan Migrasi & Setup Localhost (Google Sheets)

Dokumen ini menjelaskan cara menjalankan website Portal PGRI Lubuk Sikaping di komputer lokal (localhost) dengan menggunakan Google Sheets sebagai database.

## 1. Persiapan Google Cloud Console

Sistem ini menggunakan **Service Account** untuk mengakses data secara otomatis tanpa perlu login user di server.

1.  Buka [Google Cloud Console](https://console.cloud.google.com/).
2.  Buat Project baru (misal: `PGRI-Portal-Sikaping`).
3.  Aktifkan API berikut:
    *   **Google Sheets API**
    *   **Google Drive API**
4.  Buka menu **IAM & Admin > Service Accounts**.
5.  Klik **Create Service Account**, beri nama (misal: `website-backend`), klik Create.
6.  Setelah dibuat, klik email Service Account tersebut, buka tab **Keys**.
7.  Klik **Add Key > Create New Key > JSON**. Simpan file JSON ini baik-baik (ini berisi `private_key` dan `client_email`).

## 2. Persiapan Google Spreadsheet (Database)

1.  Buat Google Spreadsheet baru.
2.  Beri nama file (misal: `Database PGRI`).
3.  **SANGAT PENTING:** Klik tombol **Share** di Spreadsheet tersebut, lalu masukkan email Service Account yang Anda dapatkan tadi (misal: `website-backend@...iam.gserviceaccount.com`) sebagai **Editor**.
4.  Ambil **Sheet ID** dari URL browser. 
    Contoh URL: `https://docs.google.com/spreadsheets/d/1A2B3C4D5E6F/edit`
    Maka Sheet ID-nya adalah: `1A2B3C4D5E6F`
5.  Buat Sheet (Tab) dengan nama-nama berikut dan isi baris pertama (Header) sesuai daftar:

### Tab: `Members`
Header: `id`, `fullName`, `email`, `gender`, `birthPlace`, `birthDate`, `address`, `nip`, `nuptk`, `schoolName`, `level`, `subject`, `phoneNumber`, `photoUrl`, `registrationDate`, `status`

### Tab: `Transactions`
Header: `id`, `type`, `category`, `amount`, `date`, `description`, `memberId`, `memberName`

### Tab: `News`
Header: `id`, `title`, `date`, `image`, `category`, `content`

### Tab: `Agenda`
Header: `id`, `day`, `month`, `event`, `time`, `description`, `syllabus`, `participants`

## 3. Persiapan Google Drive (Penyimpanan Foto)

1.  Buat Folder di Google Drive untuk menyimpan foto anggota.
2.  **SANGAT PENTING:** Klik kanan folder > **Share**, masukkan email Service Account tadi sebagai **Editor**.
3.  Ambil **Folder ID** dari URL folder:
    Contoh: `https://drive.google.com/drive/folders/1X2Y3Z...`
    ID adalah: `1X2Y3Z...`

## 4. Setup di Localhost

1.  Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/).
2.  Buka terminal/command prompt di folder project ini.
3.  Instal paket yang dibutuhkan:
    ```bash
    npm install
    ```
4.  Buat file bernama `.env` di root folder (sejajar dengan `package.json`).
5.  Isi file `.env` mengikuti format di `.env.example`:

    ```env
    GOOGLE_SERVICE_ACCOUNT_EMAIL=email-service-account-anda@project.iam.gserviceaccount.com
    GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nKUNCI-PRIVATE-ANDA\n-----END PRIVATE KEY-----\n"
    GOOGLE_SHEET_ID=ID-SPREADSHEET-ANDA
    GOOGLE_DRIVE_FOLDER_ID=ID-FOLDER-DRIVE-ANDA
    VITE_GOOGLE_CLIENT_ID=optional-client-id-untuk-oauth-frontend
    ```

    *Tips: Untuk `GOOGLE_PRIVATE_KEY`, Anda bisa menyalin isi `private_key` dari file JSON yang diunduh tadi.*

## 5. Menjalankan Aplikasi

Jalankan perintah berikut di terminal:
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

## Catatan Tambahan
*   Jika Anda merubah struktur kolom di Spreadsheet, pastikan Anda juga merubah interface `Member`, `Transaction`, dll di file `types.ts` agar data terbaca dengan benar.
*   Jika terjadi error "403 Forbidden", periksa apakah email Service Account sudah benar-benar dibagikan (Share) kemuai file Spreadsheet dan Folder Drive sebagai **Editor**.
