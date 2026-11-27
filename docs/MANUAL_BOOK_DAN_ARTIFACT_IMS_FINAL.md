# MANUAL BOOK & ARTIFACT PROYEK FINAL
## DigiTech Inventory Management System (DIMS) — Versi 2.2.0 (Final)

**Organisasi:** Digital and Technology Solutions (DigiTech) Division — Golden Energy Mines (GEMS)  
**Periode Pengembangan & Magang:** 1 September – 30 November 2026  
**Disusun oleh:** Arya Toni Saputra (Peserta Magang)  
**Pembimbing / Mentor:** Harris  
**Status Sistem:** Production Ready (Audit Otomatis 14 Kategori: **51/51 Passed — 100%**)

---

> Dokumen ini disusun sebagai **paket serah terima mandiri** (*self-contained handover*) yang menggabungkan **Panduan Pengguna Visual (Manual Book)** dengan 25 tangkapan layar penuh (*full web*) beresolusi tinggi bertanda kotak merah serta panah petunjuk presisi, dan **Artifact Teknis Lengkap** agar tim maupun penerus proyek dapat mengoperasikan, memelihara, serta menjalankan sistem secara penuh tanpa memerlukan sesi serah terima kode secara langsung.

---

## DAFTAR ISI
- [BAGIAN A — HAL PERTAMA YANG HARUS DILAKUKAN SAAT MEMBUKA WEB](#bagian-a--hal-pertama-yang-harus-dilakukan-saat-membuka-web)
- [BAGIAN B — PANDUAN LENGKAP FITUR WEB (DESKTOP & MOBILE)](#bagian-b--panduan-lengkap-fitur-web-desktop--mobile)
- [BAGIAN C — ARTIFACT TEKNIS PROYEK & ARSITEKTUR](#bagian-c--artifact-teknis-proyek--arsitektur)

---

# BAGIAN A — HAL PERTAMA YANG HARUS DILAKUKAN SAAT MEMBUKA WEB

Ikuti **4 langkah wajib** di bawah ini saat pertama kali membuka aplikasi web **DigiTech IMS** (baik via domain produksi maupun lokal `http://localhost:5175`):

### Langkah 1: Masuk ke Portal Menggunakan Akun Sesuai Peran
Saat membuka web, Anda akan disambut oleh animasi pembuka singkat lalu masuk ke halaman **Login 3D DigiTech**.
1. Masukkan **Email atau Username Alias** pada kolom pertama.
2. Masukkan **Kata Sandi** pada kolom kedua.
3. Klik tombol merah **MASUK KE PORTAL**.
4. *(Opsional)* Jika belum memiliki akun, geser tombol **GESER UNTUK DAFTAR AKUN** untuk mengajukan registrasi baru (akun baru harus disetujui oleh *Superadmin* di menu `Kelola User`).

![Panduan Login Portal DigiTech IMS](./manual-images/01_login.png)

#### Daftar Akun Bawaan dan Akun Pengujian per Peran (Role)
| Peran (Role) | Email Akun | Alias Cepat | Kata Sandi Bawaan (Dev) | Lingkup Akses |
| :--- | :--- | :--- | :--- | :--- |
| **Superadmin** | `superadmin@digitech.co.id` / `arya-superadmin@digitech.co.id` | `superadmin` / `sa` / `arya-superadmin` | `admin123` atau `OfficeBIB123` | **12 Menu Eksekutif & Audit**: Overview, Otorisasi Dokumen (Slot 3 Final), Kelola User & Hak Proyek, Approval Stock Opname, Katalog, Project Site, Siklus Hidup Aset, Geofence & GIS, Laporan Audit, Mutasi Stok, Agenda Kerja. |
| **Admin** | `admin@digitech.co.id` / `arya-admin@digitech.co.id` | `admin` / `logistik` / `arya-admin` | `admin123` atau `OfficeBIB123` | **8 Menu Operasional Gudang**: Panel Logistik, Katalog Material (CRUD & QR), Project Site, Verifikasi Dokumen (Slot 2), Picking List / MR, Peminjaman Tools, Stock Opname Fisik. |
| **User / Teknisi** | `user@digitech.co.id` / `arya-user@digitech.co.id` | `user` / `teknisi` / `arya-user` | `admin123` atau `OfficeBIB123` | **6 Menu Lapangan**: Portal Teknisi, Ambil Material (MR), Pinjam Tools, Status Dokumen Saya (Slot 1), Project Site. |

> **Penting:** Untuk penggunaan operasional produksi, **segera ganti kata sandi bawaan** melalui menu `Pengaturan` setelah login pertama kali.

---

### Langkah 2: Periksa Hak Akses Role Anda di Sidebar & Navigasi
Setelah berhasil masuk:
1. Perhatikan badge di bawah logo **DIGITECH** pada sidebar kiri (**HAK AKSES PORTAL**: `SUPERADMIN`, `ADMIN`, atau `USER`). Menu di sidebar otomatis menyesuaikan izin akun tersebut mengikuti hierarki **Piramida Role (Superadmin 12 > Admin 8 > User 6)**.
2. Gunakan tombol **Ciutkan / Perluas Sidebar** di kanan logo untuk memperkecil menu menjadi bilah ikon agar area kerja lebih luas.

![Sidebar Navigasi dan Indikator Role](./manual-images/02_sidebar_nav.png)

Saat diciutkan, sidebar menyusut secara halus menjadi bilah ikon (`76px`) lengkap dengan *tooltip* label saat kursor diarahkan ke ikon.

![Sidebar dalam Mode Terciutkan](./manual-images/03_sidebar_minimized.png)

---

### Langkah 3 (Wajib Sebelum Menandatangani Dokumen): Siapkan Tanda Tangan Transparan Usign
Sistem penandatanganan dokumen pada aplikasi web ini menggunakan metode **Usign** (lembar dokumen resmi dengan tanda tangan gambar transparan):
1. Buka menu **Otorisasi Dokumen** (`/mos`) atau **Picking List / MR** (`/mr`).
2. Klik tombol merah **Upload TTD Sekarang** (atau **Perbarui TTD** apabila Anda sudah pernah mengunggah tanda tangan).
3. Unggah foto tanda tangan di atas kertas putih polos atau berkas PDF (ukuran maksimal 10 MB). Sistem akan menghapus latar belakang secara otomatis menjadi gambar PNG transparan, dan Anda dapat menyesuaikan tingkat sensitivitas serta warna tinta (*Dark Navy*, *Royal Blue*, *Hitam Pekat*, atau *Asli*).
4. Klik simpan — tanda tangan siap ditarik (*drag & resize*) langsung di atas nama Anda pada setiap dokumen.

![Daftar Antrean Dokumen dan Tombol Upload Tanda Tangan](./manual-images/10_mos_waiting_list.png)

![Modal Ekstraksi Tanda Tangan Transparan Otomatis](./manual-images/11_usign_extractor_modal.png)

---

### Langkah 4 (Disarankan): Amankan Akun dengan Password Baru dan MFA (2FA)
1. Klik avatar profil di kanan atas layar pada header, lalu pilih **Pengaturan Akun & Keamanan** (atau klik menu **Pengaturan** pada bagian bawah sidebar).
2. Ubah kata sandi bawaan dan aktifkan autentikasi dua langkah (**Google Authenticator / TOTP** maupun **Email OTP**), serta simpan *8 Backup Codes* untuk keperluan darurat.

![Menu Dropdown Profil Header](./manual-images/06_profile_dropdown.png)

![Pengaturan Akun dan Aktivasi MFA 2FA](./manual-images/22_account_settings_mfa.png)

---

# BAGIAN B — PANDUAN LENGKAP FITUR WEB (DESKTOP & MOBILE)

## 1. Header Pencarian Cepat (`Ctrl + K`), Pemindai QR & Tampilan Mobile

### 1.1 Toolbar Header Desktop
Pada bagian atas setiap halaman tersedia:
1. **Kolom Pencarian Global (`Ctrl + K`)**: Mencari nama material, nomor dokumen MOS/MR, atau kode SKU dengan cepat.
2. **Tombol Pindai QR**: Membuka pemindai kamera langsung maupun unggah foto QR/dokumen.
3. **Lonceng Notifikasi & Profil Akun**: Menampilkan pemberitahuan antrean approval per akun/role dan pintasan akun.

![Header Pencarian Cepat dan Utilitas](./manual-images/04_header_search_qr.png)

### 1.2 Pemindai QR & Barcode (Desktop & Mobile)
Klik tombol **Pindai QR**, lalu pilih **Nyalakan Kamera** untuk memindai langsung stiker QR barang atau rak di gudang, atau pilih **Unggah Berkas Foto** untuk membaca QR dari gambar galeri.

![Modal Pemindai QR Desktop](./manual-images/05_qr_scanner_modal.png)

### 1.3 Tampilan Mobile (*Fluid Liquid Glass Navbar*)
Saat dibuka di layar smartphone (`< 1024px`), sidebar desktop otomatis tersembunyi (tanpa tombol hamburger ganda di header). Seluruh menu sesuai role pengguna tersedia pada **kapsul mengambang *Liquid Glass*** di bagian bawah layar.

![Tampilan Dashboard dan Navbar Liquid Glass Mobile](./manual-images/24_mobile_liquid_glass.png)

![Tampilan Pemindai QR pada Layar Mobile](./manual-images/25_mobile_qr_modal.png)

---

## 2. Dashboard Adaptif per Peran

- **Overview Superadmin (`/overview`)**: Menampilkan metrik total aset lintas proyek (FAMOUS, WIM, CCM), antrean verifikasi Slot 3, pendaftaran user baru, selisih stock opname, serta grafik *Tren Laju Otorisasi Dokumen* dan *Sebaran Stok*.
- **Portal Teknisi (`/dashboard` role User)**: Menampilkan 6 akses inti operasional lapangan dengan tampilan ringkas antrean MR, peminjaman alat, dan dokumen milik teknisi.

![Overview Dashboard Superadmin](./manual-images/07_superadmin_overview.png)

![Portal Teknisi / Role User](./manual-images/23_user_portal.png)

---

## 3. Otorisasi Dokumen (MOS / MDT / MRP) & Material Request (MR)

### 3.1 Membuka Lembar Dokumen Resmi & Menandatangani (Sistem Usign)
1. Dari tab **Waiting List Dokumen**, klik salah satu berkas untuk membuka lembar kertas resmi bersudut siku 90° (`MOS`, `MDT`, `MRP`, `MR`, maupun PDF custom).
2. Periksa metadata rute, tabel barang, dan kop surat **Digital and Technology Solutions (DigiTech) Division — Golden Energy Mines (GEMS)**.
3. Jika ada metadata atau rincian yang perlu diperbarui sebelum final, klik **Sesuaikan Dokumen**.
4. Klik tombol merah **Tanda Tangani Dokumen**:
   - Frame coretan tinta transparan muncul langsung di atas kertas.
   - **Geser** (*drag*) tanda tangan ke ruang kosong tepat di atas nama Anda (**Dibuat Oleh** untuk `User`, **Diperiksa Oleh** untuk `Admin`, **Diketahui Oleh** untuk `Superadmin`).
   - Tarik gagang pojok kanan-bawah atau tekan `-` / `+` untuk menyesuaikan ukuran tanda tangan.
   - Klik **Kunci Posisi**, lalu klik **Approve & Bubuhkan TTD** pada toolbar atas.
5. Setelah Slot 3 (`Superadmin`) menandatangani, dokumen berstatus **Selesai Disetujui** dan otomatis mencatat mutasi masuk (`MOS_IN`) atau mutasi keluar (`MR_OUT`) ke Buku Besar Stok!

![Lembar Dokumen Resmi Siku 90 Derajat dan Alur TTD Usign](./manual-images/12_mos_sheet_siku.png)

### 3.2 Picking List / Material Request (`/mr`)
Khusus peran **User** (Teknisi) dan **Admin** (Logistik):
1. Buka menu **Ambil Material (MR)** / **Picking List / MR**.
2. Pilih tab **Buat MR Baru**, pilih item material dari katalog gudang (`+ Tambah Baris`), isi keperluan operasional, lalu klik **Masukkan ke Waiting List & Tanda Tangani**.
3. Lanjutkan penempatan tanda tangan transparan pada lembar dokumen di tab **Waiting List MR** hingga disetujui berjenjang.

![Halaman Picking List / Material Request](./manual-images/13_mr_page.png)

---

## 4. Project Site (`WIM`, `FAMOUS`, `CCM`) (`/project-inventory`)
1. Pilih salah satu kartu proyek di bagian atas (**WIM**, **FAMOUS**, atau **CCM**). Proyek yang terkunci hanya dapat dibuka apabila `Superadmin` telah memberikan izin pada menu `Kelola User -> Hak Otoritas Project`.
2. Beralih antara tab **Ringkasan Project** (grafik stok dinamis dari basis data dan *Fleet Matrix*) dan **Daftar Inventaris**.
3. Gunakan tombol **+ Tambah Komponen** untuk membuka formulir pengajuan dokumen MOS terkait proyek aktif secara langsung, atau buka riwayat dokumen BASTM 8-tahap untuk melihat pratinjau A4 dan pembubuhan tanda tangan Usign.

![Project Site FAMOUS dan Grafik Dinamis](./manual-images/08_project_site_famous.png)

![Project Site WIM Sensor dan Garansi](./manual-images/09_project_site_wim.png)

---

## 5. Katalog Material, Label QR Thermal & Riwayat Mutasi Stok

### 5.1 Katalog Material (`/inventory`) — Role Admin & Superadmin
1. Cari suku cadang berdasarkan nama atau SKU, saring berdasarkan kategori atau status stok (*Optimal*, *Menipis*, *Kritis*), dan beralih antara mode kartu atau tabel.
2. Khusus `Admin`: gunakan tombol **+ Input Barang Masuk** untuk mencatat stok baru sekaligus menghasilkan kode QR, **Buat Tiket Permintaan (MR)** untuk pengajuan permintaan barang, serta fitur cetak label stiker QR ke printer termal jaringan.
3. Klik **Ekspor Excel** untuk mengunduh tabel laporan rapi berlogo DigiTech.

![Halaman Katalog Material dan Ekspor Excel](./manual-images/14_inventory_catalog.png)

### 5.2 Riwayat Mutasi Stok / Buku Besar (`/ledger`) — Role Superadmin
Menampilkan catatan historis seluruh pergerakan material (`MOS_IN` penerimaan barang dan `MR_OUT` pengeluaran barang), lengkap dengan penyaringan tipe transaksi, proyek, dan ekspor Excel audit.

![Halaman Riwayat Mutasi Stok Ledger](./manual-images/18_inventory_ledger.png)

---

## 6. Stock Opname Fisik (`/opname`) & Peminjaman Tools (`/tools`)

### 6.1 Stock Opname Fisik (`/opname`)
1. Pastikan **Workspace Proyek** yang dipilih pada panel atas sudah sesuai sebelum memulai perhitungan fisik.
2. `Admin` memulai sesi opname baru dan memasukkan hasil perhitungan fisik aktual per rak.
3. Apabila ditemukan selisih antara stok fisik dan stok sistem, `Superadmin` meninjau serta melakukan **Approval Selisih** (`PUT /api/opname/:id/approve-variance`).

![Halaman Stock Opname Fisik per Proyek](./manual-images/15_stock_opname.png)

### 6.2 Peminjaman Tools (`/tools`) — Role User & Admin
Digunakan untuk mencatat serah terima peralatan kerja lapangan (*multimeter*, *crimping tools*, dan sebagainya), memantau status *Overdue* (terlambat kembali), serta menandai pengembalian alat setelah selesai digunakan.

![Halaman Peminjaman Tools Lapangan](./manual-images/16_tool_loans.png)

---

## 7. Laporan Audit, Kelola User & Kontrol Proyek

### 7.1 Laporan Audit (`/reports`) — Role Superadmin
Menyediakan ringkasan metrik audit logistik per proyek, grafik tren arus material, pratinjau A4 Berita Acara resmi lengkap dengan tanda tangan transparan yang sudah dibubuhkan, cetak PDF, serta ekspor Excel biru berlogo DigiTech.

![Halaman Laporan Audit dan Berita Acara A4](./manual-images/17_reports_audit.png)

### 7.2 Kelola User & Hak Akses Project (`/users`) — Role Superadmin
1. Setujui atau tolak pendaftaran akun baru dari tab antrean pengguna.
2. Ubah peran user (`User`, `Admin`, `Superadmin`) atau aktif/nonaktifkan status akun.
3. Buka tab **Hak Akses Project** untuk mengatur secara spesifik akun mana yang berhak mengakses workspace **WIM**, **FAMOUS**, dan **CCM**.

![Halaman Kelola User dan Pengaturan Hak Akses Project](./manual-images/19_users_rbac.png)

---

## 8. Agenda Kerja (`/agenda`) & Kontrol Geofence GIS (`/tracking`) — Role Superadmin

### 8.1 Kalender Agenda Kerja (`/agenda`)
Menampilkan jadwal shift, inspeksi gudang, dan maintenance site dalam tampilan kalender satu layar penuh (*single-viewport*) beserta notifikasi email otomatis untuk jadwal baru.

![Kalender Agenda Kerja Operasional](./manual-images/20_agenda_calendar.png)

### 8.2 Kontrol Geofence & GIS (`/tracking`)
Memantau sebaran titik lokasi site tambang, pelabuhan, dan gudang di peta **Leaflet** (mendukung mode peta *Satellite* dan *Street*), menambah titik site baru, serta mengatur batas radius geofence (dalam meter).

![Peta Tracking Aset dan Geofence Site](./manual-images/21_asset_tracking_gis.png)

---

# BAGIAN C — ARTIFACT TEKNIS PROYEK & ARSITEKTUR

## 1. Arsitektur Sistem Keseluruhan

```mermaid
flowchart LR
    U["Browser Desktop / Mobile (React 19, Vite 7, Tailwind v4)"] -->|HTTPS / REST JSON + Bearer JWT| G["Vercel / Express 5 API Gateway (Helmet, CORS, Rate Limit, WAF)"]
    G --> R["RBAC Middleware (Superadmin / Admin / User + Project Authority)"]
    R --> CTRL["Route Controllers (auth, mos, inventory, projectInventory, tools, opname, agendas, geo, printer, users)"]
    CTRL -->|Primary Cloud DB| SB["Supabase PostgreSQL + Auth"]
    CTRL -->|Offline / Local Fallback| PG["Local PostgreSQL (digitech_ims)"]
    CTRL -->|Cache & Brute-Force Store| RD["Redis / Upstash / Memory Fallback"]
    CTRL -->|Alert & OTP| EXT["Gmail SMTP & Telegram Bot"]
    CTRL -->|Raw TCP Port 9100| PRN["Thermal Label Printer (LAN)"]
```

---

## 2. Daftar Teknologi & Pustaka Utama
- **Frontend (`FrontEnd/`)**: React `19.2.0`, Vite `7.2.4`, Tailwind CSS `4.1.18`, React Router DOM `7.12.0`, TanStack React Query `5.101.4`, Lucide React, Recharts `3.6.0`, Leaflet `1.9.4` + React-Leaflet, ExcelJS `4.4.0` (*dynamic import on-demand*), jsQR `1.4.0`, QRCode `1.5.4`, `@xyflow/react`.
- **Backend (`backend/`)**: Node.js (ESM), Express `5.2.1`, `@supabase/supabase-js`, `pg`, `ioredis` / `@upstash/redis`, `helmet`, `express-rate-limit`, `jsonwebtoken`, `bcryptjs`, `speakeasy` (RFC 6238 TOTP), `nodemailer`, `multer`, `qrcode`, `morgan`.
- **Keamanan Berlapis**: Helmet CSP headers, Rate Limiting (Global & Strict Auth/MOS/Users), WAF deteksi pola SQL Injection / XSS (`backend/middleware/security.js`), JWT Bearer authentication, penguncian brute-force login persisten, RFC 6238 2FA TOTP + 8 backup codes, validasi SSRF subnet LAN pada modul printer, serta isolasi hak akses berbasis Role + Project ID.

---

## 3. Struktur Direktori Proyek

```text
IMS_v0.1/
├── FrontEnd/
│   ├── public/                     # Aset statis, logo digitech-emblem.png, spline-robot.html
│   ├── src/
│   │   ├── api/                    # Axios API client & projectInventoryApi.js
│   │   ├── components/
│   │   │   ├── common/             # InteractiveDocumentSheet, FullDocumentPreviewModal, DocumentWaitingList, SignatureUploadExtractorModal, dll.
│   │   │   ├── dashboard/          # MobileHomeDashboard
│   │   │   ├── inventory/          # IronNestSidebar, IronNestHeader, Wim/Famous/CcmInteractiveDashboard, modals
│   │   │   ├── navigation/         # MobileNav (Liquid Glass)
│   │   │   ├── printer/            # PrinterSetupModal (TSPL/ZPL TCP 9100)
│   │   │   └── search/             # AiSiteSearchDetectorModal (QR Camera/Upload)
│   │   ├── context/                # AuthContext, ToastContext
│   │   ├── layouts/                # IronNestLayout (Desktop Sidebar + MobileNav shell)
│   │   ├── pages/                  # 17 halaman rute (lazy-loaded di App.jsx)
│   │   └── utils/                  # excelExport.js (dynamic import ExcelJS berlogo DigiTech)
│   └── vite.config.js              # Vite manualChunks & proxy /api -> :3001
├── backend/
│   ├── middleware/                 # auth.js, rbac.js, security.js, errorHandler.js, responseHandler.js
│   ├── routes/                     # auth, inventory, mos, projectInventory, tools, opname, agendas, geo, printer, sites, users, notifications
│   ├── services/                   # supabase.js, localDb.js, redis.js, mailer.js, telegram.js, pdfService.js, geofence.js, projectAuthorityService.js, projectDataService.js
│   ├── utils/                      # totp.js, responseHelpers.js
│   ├── schema_and_seed.sql         # Skema tabel & data awal PostgreSQL/Supabase
│   └── index.js                    # Express API Server (port 3001)
├── scripts/
│   ├── comprehensive-audit.mjs     # Suite audit keamanan & fitur otomatis 14 kategori
│   └── auto-deploy.mjs             # Utilitas otomatisasi deployment
├── audit-reports/                  # Output audit-report-latest.json & audit-report-latest.md
├── docs/                           # Dokumentasi & folder manual-images/
├── vercel.json                     # Konfigurasi routing & build Serverless Vercel
└── package.json                    # Script monorepo (start, dev, dev:frontend, build, audit)
```

---

## 4. Konfigurasi Environment & Panduan Menjalankan Proyek

### 4.1 Daftar Variabel Environment (`.env` / `backend/.env`)
*(Jangan pernah meng-commit file `.env` atau menyebarkan nilai rahasia ke publik. Isi nilai berikut pada environment server produksi/lokal Anda)*:

| Variabel | Lokasi | Fungsi |
| :--- | :--- | :--- |
| `PORT` / `HOST` | `backend/.env` | Port server REST API (default `3001`) dan host bind (`127.0.0.1` untuk lokal) |
| `JWT_SECRET` | `backend/.env` | Kunci rahasia penandatanganan token sesi JWT |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | `backend/.env` | Kredensial koneksi PostgreSQL & Auth Supabase |
| `DATABASE_URL` / `PG_*` | `backend/.env` | Koneksi PostgreSQL lokal cadangan (`digitech_ims`) |
| `REDIS_URL` / `UPSTASH_REDIS_REST_*` | `backend/.env` | Koneksi Redis untuk cache & pencatat brute-force |
| `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | `backend/.env` | Konfigurasi Gmail SMTP untuk OTP email & notifikasi |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | `backend/.env` | Token notifikasi alert step MOS/MR ke Telegram |
| `CLIENT_URL` | `backend/.env` | Domain frontend yang diizinkan oleh kebijakan CORS |

### 4.2 Perintah Instalasi & Operasional
```bash
# 1. Install dependencies backend/root & frontend
npm install && npm --prefix FrontEnd install

# 2. Jalankan server API Backend (port 3001)
npm run dev

# 3. Jalankan server Development Frontend (port 5175) pada terminal terpisah
npm run dev:frontend

# 4. Build Produksi Frontend (mengeluarkan dist/ teroptimasi)
npm run build

# 5. Jalankan Server Produksi Backend
npm start

# 6. Jalankan Suite Audit Keamanan & Fitur Otomatis (14 Kategori)
npm run audit
```

### 4.3 Deployment Produksi (`vercel.json`)
- Build Command: `npm install && cd FrontEnd && npm install && npm run build`
- Output Directory: `FrontEnd/dist`
- Routing Rewrite: `/api/(.*)` -> `/api/index.js` (Serverless Express), `/spline-robot.html` -> static HTML, seluruh path SPA lainnya -> `/index.html`.

---

## 5. Matriks Endpoint REST API & Kontrol Akses (RBAC)

| Modul / Prefix | Endpoint Utama | Autentikasi & Izin Role | Fungsi |
| :--- | :--- | :--- | :--- |
| **Auth (`/api/auth`)** | `POST /login`, `POST /register`, `POST /verify-2fa`, `POST /resend-email-otp`, `GET /me`, `POST /logout` | Publik (login/register) + Rate Limit & Lockout; `requireAuth` (`/me`, `/logout`) | Autentikasi multi-role, brute-force lock, & 2FA TOTP/Email OTP |
| **MOS & Dokumen (`/api/mos`)** | `GET /`, `GET /next-number`, `GET /templates`, `POST /`, `PUT /:id`, `POST /:id/stamp`, `PUT /:id/reject`, `POST /convert-pdf` | `requireAuth` (slot 1/2/3 tervalidasi per role saat stamping; `PUT /:id` hanya pembuat/Admin/Superadmin; `reject` `adminOnly`) | Waiting list dokumen, konversi PDF ke PNG, edit metadata, & stamping tanda tangan transparan Usign |
| **Inventory Gudang (`/api/inventory`)** | `GET /`, `GET /stats`, `POST /`, `PATCH /items/:sku`, `DELETE /items/:sku`, `GET/POST /mr`, `GET/PATCH/DELETE /ledger` | Katalog read (`requireAuth`), mutasi barang (`adminOnly`), `/mr` (`requireRole('User','Admin')`), `/ledger` (`superadminOnly`) | Katalog SKU, valuasi stok, pengajuan MR, & buku besar transaksi |
| **Project Inventory (`/api/project-inventory`)** | `GET /projects`, `GET /famous/*`, `GET /wim/*`, `GET/POST /documents*`, `GET/PUT /authorities*`, `POST /items/:id/install\|transfer\|replace` | `requireAuth` + `requireProjectAccess` per proyek; mutasi (`adminOnly`); `authorities` (`superadminOnly`) | Inventaris WIM, FAMOUS, CCM, dokumen BASTM 8-tahap, & izin proyek per user |
| **Stock Opname (`/api/opname`)** | `GET /`, `GET /:id`, `POST /start`, `POST /:id/submit-count`, `PUT /:id/approve-variance` | `adminOnly` (start & submit count), `superadminOnly` (approve variance) | Sesi audit fisik stok gudang & rekonsiliasi selisih |
| **Tool Loans (`/api/tools`)** | `GET /loans`, `GET /stats`, `POST /loans`, `PUT /loans/:id/return`, `PATCH/DELETE /loans/:id` | `requireRole('User','Admin')` untuk peminjaman/pengembalian; `adminOnly` untuk hapus/edit paksa | Peminjaman & pengembalian peralatan teknisi + deteksi overdue |
| **Users (`/api/users`)** | `GET/POST /signature`, `GET /me`, `PUT /profile`, `/mfa/*`, `GET /`, `/pending`, `/:id/approve\|reject\|role\|status\|projects` | `requireAuth` (profil, TTD pribadi, & MFA pribadi); `superadminOnly` untuk manajemen akun & proyek | Ekstrak & simpan tanda tangan akun, setup MFA, dan kontrol user |
| **Agendas (`/api/agendas`)** | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` | `superadminOnly` | Kalender operasional site & notifikasi email jadwal |
| **Sites & Geo (`/api/sites`, `/api/geo`)** | `GET/POST/PUT/DELETE /api/sites*`, `GET /api/geo/sites`, `POST /api/geo/validate` | `requireAuth` (read & validate); `superadminOnly` (CRUD master site) | Lokasi koordinat gudang/site & validasi radius Haversine geofence |
| **Printer LAN (`/api/printer`)** | `POST /ping`, `POST /raw-print` | `requireAuth` + `adminOnly` + validasi subnet LAN/privat (anti-SSRF) | Uji koneksi & cetak label QR TSPL/ZPL ke printer thermal port 9100 |

---

## 6. Hasil Audit Final & Optimasi Performa (27 November 2026)

1. **Hasil Suite Audit Otomatis (`node scripts/comprehensive-audit.mjs`)**:
   - **Skor Total:** **100% (51/51 Pemeriksaan Lulus, 0 Peringatan, 0 Kegagalan)** pada seluruh **14 Kategori Sistem** (System Health, Login Rules, RFC 6238 TOTP MFA, Profile Security, RBAC Routes, Core Services, Project Inventory FAMOUS/WIM, MOS Workflow & Usign, Warehouse Catalog & Ledger, Stock Opname, Tool Tracking, Site Calendar & Notification Isolation, WAF SQLi/XSS & Escalation Gates, serta Vite Production Build).
2. **Optimasi Ukuran Bundle Produksi (`npm --prefix FrontEnd run build`)**:
   - Menerapkan *route-level code-splitting* (`React.lazy` + `Suspense`) di `App.jsx` & `Dashboard.jsx` serta *dynamic import* untuk pustaka `exceljs` di `excelExport.js`.
   - Ukuran bundle awal `index-*.js` turun signifikan dari **2.600,78 kB (687,42 kB gzip)** menjadi **694,33 kB (210,33 kB gzip)** — pemuatan awal sekitar **73% lebih ringan**, sedangkan modul berat seperti `exceljs.min` (`936,99 kB`), `ProjectInventoryPage` (`301,07 kB`), dan `AssetTrackingPage` (`180,38 kB`) hanya diunduh saat fitur tersebut dibuka.

---

## 7. Panduan Troubleshooting Cepat

| Gejala | Kemungkinan Penyebab | Solusi |
| :--- | :--- | :--- |
| Tampilan perubahan baru belum muncul / masih menampilkan UI lama | Cache browser atau tab SPA belum di-*reload* | Tekan **`Ctrl + Shift + R`** (*hard refresh*) pada browser. |
| `[plugin:vite:esbuild] The service is no longer running` | Proses child Vite `esbuild.exe` terhenti karena restarter/sleep | Hentikan dev server (`Ctrl+C`), lalu jalankan kembali `npm run dev:frontend`. |
| Login terkunci (*429 Account Locked*) ketika terjadi kesalahan kata sandi 5× | Proteksi *brute-force* aktif pada alamat IP atau surel tersebut | Tunggu hingga durasi jeda berakhir (~15 menit) atau bersihkan kunci *lockout* pada Redis apabila masih dalam tahap pengujian lokal. |
| Gagal mengirim Email OTP / Notifikasi Email | `SMTP_USER` / `SMTP_PASS` belum terkonfigurasi | Lengkapi App Password Gmail di `.env` atau gunakan metode **Google Authenticator (TOTP)** luring. |
| Printer termal gagal diuji *ping* | Alamat IP bukan IPv4 jaringan lokal atau port 9100 tertutup firewall | Pastikan IP berada pada subnet LAN perusahaan (`192.168.x.x` / `10.x.x.x` / `172.16-31.x.x`) dan port `9100` aktif. |

---

*Disusun oleh Arya Toni Saputra — Digital and Technology Solutions (DigiTech) Division — Golden Energy Mines (GEMS), November 2026.*

