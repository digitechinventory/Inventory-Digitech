# MANUAL BOOK & ARTIFACT PROYEK FINAL
## DigiTech Inventory Management System (DIMS) — Versi 1.0 (v1.0)

**Organisasi:** Digital and Technology Solutions (DigiTech) Division — Golden Energy Mines (GEMS)  
**Periode Pengembangan & Magang:** 1 September – 30 November 2026  
**Disusun oleh:** Arya Toni Saputra (Peserta Magang)  
**Pembimbing / Mentor:** Harris  
**Versi Rilis:** `v1.0` (`1.0.0`)  
**Status Sistem:** Production Ready (Audit Otomatis 14 Kategori: **51/51 Passed — 100%**)

---

> Dokumen ini disusun sebagai **paket serah terima mandiri** (*self-contained handover*) yang menggabungkan **Panduan Pengguna Visual (Manual Book v1.0)** beserta **Alur Standar Operasional Barang Datang di Site (*End-to-End SOP*)** dan **26 tangkapan layar penuh (*full web*)** beresolusi tinggi bertanda kotak merah serta panah petunjuk presisi, bersama **Artifact Teknis Lengkap** agar tim operasional maupun pengembang penerus dapat menjalankan, mengoperasikan, dan memelihara sistem secara mandiri.

---

## DAFTAR ISI
- [BAGIAN A — HAL PERTAMA YANG HARUS DILAKUKAN SAAT MEMBUKA WEB](#bagian-a--hal-pertama-yang-harus-dilakukan-saat-membuka-web)
- [BAGIAN B — ALUR OPERASIONAL KETIKA BARANG DATANG DI SITE (END-TO-END SOP)](#bagian-b--alur-operasional-ketika-barang-datang-di-site-end-to-end-sop)
- [BAGIAN C — PANDUAN LENGKAP FITUR WEB (DESKTOP & MOBILE)](#bagian-c--panduan-lengkap-fitur-web-desktop--mobile)
- [BAGIAN D — ARTIFACT TEKNIS PROYEK & ARSITEKTUR (v1.0)](#bagian-d--artifact-teknis-proyek--arsitektur-v10)

---

# BAGIAN A — HAL PERTAMA YANG HARUS DILAKUKAN SAAT MEMBUKA WEB

Ikuti **4 langkah wajib** di bawah ini saat pertama kali membuka aplikasi web **DigiTech IMS v1.0** (baik melalui domain produksi maupun lingkungan lokal `http://localhost:5175`):

### Langkah 1: Masuk ke Portal Menggunakan Akun Sesuai Peran
Saat membuka web, Anda akan disambut oleh animasi pembuka singkat lalu masuk ke halaman **Login 3D DigiTech**.
1. Masukkan **Email atau Username Alias** pada kolom pertama.
2. Masukkan **Kata Sandi** pada kolom kedua.
3. Klik tombol merah **MASUK KE PORTAL**.
4. *(Opsional)* Apabila belum memiliki akun, geser tombol **GESER UNTUK DAFTAR AKUN** untuk mengajukan registrasi baru (akun baru harus disetujui oleh *Superadmin* melalui menu `Kelola User`).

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
1. Perhatikan badge di bawah logo **DIGITECH** pada sidebar kiri (**HAK AKSES PORTAL**: `SUPERADMIN`, `ADMIN`, atau `USER`). Daftar menu di sidebar otomatis menyesuaikan wewenang akun sesuai hierarki **Piramida Role (Superadmin 12 > Admin 8 > User 6)**.
2. Gunakan tombol **Ciutkan / Perluas Sidebar** di kanan logo untuk memperkecil menu menjadi bilah ikon agar area kerja lebih luas.

![Sidebar Navigasi dan Indikator Role](./manual-images/02_sidebar_nav.png)

Saat diciutkan, sidebar menyusut secara halus menjadi bilah ikon (`76px`) lengkap dengan *tooltip* label saat kursor diarahkan ke ikon.

![Sidebar dalam Mode Terciutkan](./manual-images/03_sidebar_minimized.png)

---

### Langkah 3 (Wajib Sebelum Menandatangani Dokumen): Siapkan Tanda Tangan Transparan Usign
Sistem penandatanganan dokumen pada aplikasi web ini menggunakan metode **Usign** (lembar dokumen resmi bersudut siku 90° dengan tanda tangan PNG transparan):
1. Buka menu **Otorisasi Dokumen** (`/mos`) atau **Picking List / MR** (`/mr`).
2. Klik tombol merah **Upload TTD Sekarang** (atau **Perbarui TTD** apabila Anda sudah pernah mengunggah tanda tangan).
3. Unggah foto tanda tangan di atas kertas putih polos atau berkas PDF (ukuran maksimal 10 MB). Sistem otomatis menghapus latar belakang menjadi gambar transparan, dan Anda dapat menyesuaikan tingkat sensitivitas serta warna tinta (*Dark Navy*, *Royal Blue*, *Hitam Pekat*, atau *Asli*).
4. Klik simpan — tanda tangan siap digeser dan disesuaikan ukurannya langsung di atas kolom nama Anda pada setiap dokumen.

![Daftar Antrean Dokumen dan Tombol Upload Tanda Tangan](./manual-images/10_mos_waiting_list.png)

![Modal Ekstraksi Tanda Tangan Transparan Otomatis](./manual-images/11_usign_extractor_modal.png)

---

### Langkah 4 (Disarankan): Amankan Akun dengan Password Baru dan MFA (2FA)
1. Klik avatar profil di pojok kanan atas header, lalu pilih **Pengaturan Akun & Keamanan** (atau klik menu **Pengaturan** di bagian bawah sidebar).
2. Perbarui kata sandi bawaan dan aktifkan autentikasi dua langkah (**Google Authenticator / TOTP** maupun **Email OTP**), serta simpan *8 Backup Codes* untuk keperluan darurat.

![Menu Dropdown Profil Header](./manual-images/06_profile_dropdown.png)

![Pengaturan Akun dan Aktivasi MFA 2FA](./manual-images/22_account_settings_mfa.png)

---

# BAGIAN B — ALUR OPERASIONAL KETIKA BARANG DATANG DI SITE (END-TO-END SOP)

Bagian ini menjelaskan prosedur standar dari awal hingga akhir (**End-to-End Receiving & Distribution Workflow**) ketika pengiriman suku cadang, sensor, perangkat telematika, maupun perkakas kerja tiba di gudang site operasional (WIM, FAMOUS, CCM, maupun Central Warehouse).

## 1. Diagram Alur Penerimaan hingga Distribusi Barang di Site

```mermaid
flowchart LR
    T1["1. Barang Tiba di Site<br/>(Cek Fisik, PO/DO, SN/IMEI)"] --> T2["2. Katalog & Label QR<br/>(Daftar SKU + Cetak Thermal /inventory)"]
    T2 --> T3["3. Buat Dokumen MOS<br/>(/mos Buat dari Template / + Tambah Komponen)"]
    T3 --> T4["4. Otorisasi Usign 3 Slot<br/>(Slot 1 User -> Slot 2 Admin -> Slot 3 Superadmin)"]
    T4 --> T5["5. Auto-Posting Stok<br/>(Buku Besar MOS_IN di /ledger & /reports)"]
    T5 --> T6["6. Distribusi Lapangan<br/>(Pengeluaran MR_OUT /mr & Pinjam Tools /tools)"]
    T6 --> T7["7. Audit & Opname Fisik<br/>(Opname Berkala & Approval Selisih /opname)"]
```

---

## 2. Rincian 7 Tahap Standar Operasional (SOP)

### Tahap 1: Kedatangan Fisik & Verifikasi Awal Dokumen Pengiriman
- **Pelaksana:** Petugas Lapangan (`User`) bersama Staf Gudang (`Admin`).
- **Langkah Kerja:**
  1. Terima paket atau unit pengiriman dari ekspedisi/vendor di area penerimaan (*receiving bay*) site.
  2. Cocokkan jumlah fisik, spesifikasi teknis, **Nomor PO / DO / Surat Jalan**, kondisi kemasan, serta **Serial Number (SN)** atau **IMEI** (khusus perangkat FAMOUS/WIM) terhadap daftar pesanan.
  3. Ambil foto dokumentasi kondisi fisik barang saat serah terima di lapangan sebagai bukti lampiran Berita Acara.
  4. Apabila terdapat ketidaksesuaian jumlah, barang rusak (*DOA / Damage on Arrival*), atau salah kirim, catat pada kolom catatan selisih / laporkan status **Rusak / Return** di sistem agar tidak langsung dicatat sebagai stok layak pakai.

### Tahap 2: Pencatatan SKU di Katalog Material & Pembuatan Label Stiker QR
- **Pelaksana:** `Admin` Logistik Gudang.
- **Modul Terkait:** **Katalog Material** (`/inventory`) dan **Project Site** (`/project-inventory`).
- **Langkah Kerja:**
  1. Pastikan barang sudah memiliki kode SKU pada `/inventory` (atau kode komponen pada proyek WIM/FAMOUS/CCM).
  2. Apabila material merupakan item baru atau restok langsung di gudang umum, klik **Input Barang Masuk** pada `/inventory`, isi SKU, nama part, lokasi rak bin (misalnya `R-A01`), kategori, jumlah, dan batas stok minimum.
  3. Klik ikon **QR Code** atau gunakan fitur cetak stiker label (`POST /api/printer/raw-print` ke printer termal port `9100` di jaringan LAN gudang) lalu tempelkan stiker QR pada kemasan/rak material agar dapat langsung dipindai melalui tombol **Pindai QR** (`Ctrl + K` -> tab Pemindai) oleh teknisi di kemudian hari.

### Tahap 3: Penerbitan Dokumen Berita Acara Penerimaan (MOS)
- **Pelaksana:** `User` (Teknisi Lapangan) atau `Admin` (Logistik Site).
- **Modul Terkait:** **Otorisasi Dokumen / MOS** (`/mos`) atau pintasan **+ Tambah Komponen** pada **Project Site** (`/project-inventory`).
- **Langkah Kerja:**
  1. Buka menu **Verifikasi Dokumen** / **Otorisasi Dokumen** (`/mos`), atau klik tombol **+ Tambah Komponen** pada halaman proyek aktif (`WIM` / `FAMOUS` / `CCM`) yang otomatis mengarahkan ke formulir pembuatan dokumen MOS.
  2. Klik **Buat dari Template**, lalu pilih preset **001_MOS_SITE (Material On Site)** (atau pilih tab **Upload Dokumen Lokal** apabila berita acara sudah dibuat dalam bentuk PDF/hasil pindaian fisik).
  3. Isi seluruh metadata wajib: nomor dokumen otomatis (`.../SITE/MOS/...`), Nomor PO/DO, asal barang (*Gudang Pusat / Vendor*), lokasi tujuan (*BIB Pit Sebamban / Site Warehouse*), tanggal penerimaan, daftar baris barang (**Nama Material, Part No, Serial Number, Qty Terima, Qty DO, Kondisi Barang, Garansi**), serta unggah foto barang di lampiran halaman ke-2 jika diperlukan.
  4. Klik **Buat Dokumen ke Waiting List**. Sistem akan menyimpan dokumen dengan status awal `waiting_user` atau `waiting_admin`.

### Tahap 4: Pengesahan Berjenjang 3 Slot Tanda Tangan Transparan (Usign)
Dokumen penerimaan barang di site baru dianggap sah setelah melalui **3 tingkat persetujuan berjenjang**:
1. **Slot 1 — Dibuat Oleh (`User` / Teknisi Penerima):**
   - Membuka berkas dari Waiting List, memilih **Tanda Tangani Dokumen**, menggeser tanda tangan PNG transparan tepat di atas kolom **Dibuat Oleh**, klik **Kunci Posisi**, lalu klik **Approve & Bubuhkan TTD**. Status berubah ke `waiting_admin`.
2. **Slot 2 — Diperiksa Oleh (`Admin` / Supervisor Logistik Site):**
   - Memeriksa kesesuaian fisik barang di gudang dengan rincian tabel di dokumen, melakukan **Tanda Tangani Dokumen** di kolom **Diperiksa Oleh**, lalu klik **Approve & Bubuhkan TTD**. Status berubah ke `waiting_superadmin`.
3. **Slot 3 — Diketahui Oleh (`Superadmin` / Head of DigiTech Operation):**
   - Melakukan tinjauan akhir pada berkas antrean Slot 3 (`/overview` atau `/mos`), membubuhkan tanda tangan pada kolom **Diketahui Oleh**, dan klik **Approve & Bubuhkan TTD**. Status dokumen berubah final menjadi **Disetujui Lengkap (`completed`)** disertai stempel integritas SHA-256.

### Tahap 5: Pembukuan Stok Otomatis ke Buku Besar (`MOS_IN`)
- **Pelaksana:** Sistem Backend Otomatis (dipantau oleh `Superadmin` di `/ledger` & `/reports`).
- **Langkah Kerja:**
  - Segera setelah Slot 3 selesai disetujui (`completed`), sistem secara otomatis:
    1. Menambahkan saldo stok barang masuk ke katalog/proyek terkait.
    2. Menulis rekaman transaksi bertipe **`MOS_IN`** beserta nomor referensi Berita Acara MOS, tanggal, rak bin, dan penanggung jawab pada **Riwayat Mutasi Stok / Buku Besar (`/ledger`)** dan **Laporan Audit (`/reports`)**.
  - Rekapitulasi mutasi dapat diekspor ke Excel berlogo resmi DigiTech atau dicetak sebagai lampiran Berita Acara A4 lengkap dengan seluruh tanda tangan.

### Tahap 6: Penempatan Rak, Pengeluaran ke Unit (`MR_OUT`) & Peminjaman Perkakas
- **Pelaksana:** `User` (Teknisi) dan `Admin` (Gudang).
- **Langkah Kerja:**
  - Tempatkan material yang sudah disahkan pada lokasi rak sesuai label (`R-A01`, `R-B01`, atau rak khusus proyek `WIM` / `FAMOUS` / `CCM`).
  - Saat teknisi akan memasang material ke unit armada/timbangan di pit: ajukan **Surat Permintaan Material (MR)** melalui menu **Ambil Material / Picking List (`/mr`)** -> tanda tangan berjenjang -> saldo otomatis terpotong di Buku Besar sebagai **`MR_OUT`**.
  - Apabila yang dipinjam adalah peralatan kerja teknisi (*multimeter, tang crimping, torque wrench*), catat pada modul **Peminjaman Tools (`/tools`)** yang terintegrasi dengan batas area kerja geofence (`/tracking`).

### Tahap 7: Audit Fisik & Rekonsiliasi Berkala (*Stock Opname*)
- **Pelaksana:** `Admin` (menghitung fisik) dan `Superadmin` (otorisasi selisih).
- **Modul Terkait:** **Stock Opname Fisik (`/opname`)**.
- **Langkah Kerja:**
  - Secara berkala, `Admin` memilih workspace proyek aktif lalu membuka sesi **Stock Opname**, memasukkan jumlah fisik aktual di rak.
  - Jika ditemukan selisih antara catatan sistem dan fisik rak, `Superadmin` meninjau serta menyetujui penyesuaian (`OPNAME_ADJUSTMENT`), yang langsung tercatat transparan pada Buku Besar (`/ledger`).

---

## 3. Matriks Tanggung Jawab Kedatangan Barang per Peran

| Tahap Operasional | `User` (Teknisi Site) | `Admin` (Logistik Gudang) | `Superadmin` (Head of Operation) |
| :--- | :---: | :---: | :---: |
| Terima fisik awal & foto bukti DO/PO di site | ✅ Utama | ✅ Pendamping | 👁️ Pantau |
| Input SKU baru & cetak label QR ke printer termal | — | ✅ Utama | 👁️ Pantau |
| Ajukan draft Berita Acara MOS (`/mos`) | ✅ Utama | ✅ Utama | 👁️ Pantau |
| Tanda Tangan Usign **Slot 1** (`Dibuat Oleh`) | ✅ Wajib | ✅ Opsional (jika pembuat) | — |
| Tanda Tangan Usign **Slot 2** (`Diperiksa Oleh`) | — | ✅ Wajib | — |
| Tanda Tangan Usign **Slot 3** (`Diketahui Oleh` / Final) | — | — | ✅ Wajib |
| Monitoring Buku Besar `MOS_IN` & Laporan Audit A4 | — | ✅ Proyek Aktif | ✅ Lintas Proyek |
| Kelola izin proyek & approval selisih Stock Opname | — | 📝 Ajukan Opname | ✅ Wajib Approve |

---

# BAGIAN C — PANDUAN LENGKAP FITUR WEB (DESKTOP & MOBILE)

## 1. Header Pencarian Cepat (`Ctrl + K`), Pemindai QR & Tampilan Mobile

### 1.1 Toolbar Header Desktop
Pada bagian atas setiap halaman tersedia:
1. **Kolom Pencarian Global (`Ctrl + K`)**: Mencari nama material, nomor dokumen MOS/MR, atau kode SKU dengan cepat tanpa membebani jaringan.
2. **Tombol Pindai QR**: Membuka pemindai kamera langsung maupun unggah foto QR/dokumen.
3. **Lonceng Notifikasi & Profil Akun**: Menampilkan pemberitahuan antrean approval per akun/role dan pintasan akun.

![Header Pencarian Cepat dan Utilitas](./manual-images/04_header_search_qr.png)

### 1.2 Pemindai QR & Barcode (Desktop & Mobile)
Klik tombol **Pindai QR**, lalu pilih **Nyalakan Kamera** untuk memindai langsung stiker QR barang atau rak di gudang, atau pilih **Unggah Berkas Foto** untuk membaca QR dari gambar galeri.

![Modal Pemindai QR Desktop](./manual-images/05_qr_scanner_modal.png)

### 1.3 Tampilan Mobile (*Fluid Liquid Glass Navbar & Pembuatan Dokumen*)
Saat dibuka di layar smartphone (`< 1024px`), sidebar desktop otomatis tersembunyi (tanpa tombol hamburger ganda di header). Seluruh menu sesuai role pengguna tersedia pada **kapsul mengambang *Liquid Glass*** di bagian bawah layar. Pada versi **v1.0**, seluruh tombol filter dan tombol pembuatan dokumen pada modul **MOS** serta modal pengisian (`Upload Dokumen Lokal`, `Buat dari Template`, `Batal`, `Buat Dokumen ke Waiting List`) telah disusun responsif penuh agar tidak terpotong di layar ponsel.

![Tampilan Dashboard dan Navbar Liquid Glass Mobile](./manual-images/24_mobile_liquid_glass.png)

![Tampilan Pemindai QR pada Layar Mobile](./manual-images/25_mobile_qr_modal.png)

![Tampilan Halaman Pembuatan Dokumen MOS pada Layar Mobile](./manual-images/26_mobile_mos_create.png)

---

## 2. Dashboard Adaptif per Peran

- **Overview Superadmin (`/overview`)**: Menampilkan metrik total aset lintas proyek (FAMOUS, WIM, CCM), antrean verifikasi Slot 3, pendaftaran user baru, selisih stock opname, serta grafik *Tren Laju Otorisasi Dokumen* dan *Sebaran Stok*.
- **Portal Teknisi (`/dashboard` role User)**: Menampilkan 6 akses inti operasional lapangan dengan tampilan ringkas antrean MR, peminjaman alat, dan dokumen milik teknisi.

![Overview Dashboard Superadmin](./manual-images/07_superadmin_overview.png)

![Portal Teknisi / Role User](./manual-images/23_user_portal.png)

---

## 3. Otorisasi Dokumen (MOS / MDT / MRP) & Material Request (MR)

### 3.1 Membuka Lembar Dokumen Resmi & Menandatangani (Sistem Usign)
1. Dari tab **Waiting List**, klik salah satu berkas untuk membuka lembar kertas resmi bersudut siku 90° (`MOS`, `MDT`, `MRP`, `MR`, maupun PDF custom).
2. Periksa metadata rute, tabel barang, dan kop surat **Digital and Technology Solutions (DigiTech) Division — Golden Energy Mines (GEMS)**.
3. Apabila ada metadata atau rincian yang perlu diperbarui sebelum final, klik **Sesuaikan Dokumen**.
4. Klik tombol merah **Tanda Tangani Dokumen**:
   - Frame coretan tinta transparan muncul langsung di atas kertas.
   - **Geser** (*drag*) tanda tangan ke ruang kosong tepat di atas nama Anda (**Dibuat Oleh** untuk `User`, **Diperiksa Oleh** untuk `Admin`, **Diketahui Oleh** untuk `Superadmin`).
   - Tarik gagang pojok kanan-bawah atau tekan `-` / `+` untuk menyesuaikan ukuran tanda tangan.
   - Klik **Kunci Posisi**, lalu klik **Approve & Bubuhkan TTD** pada toolbar atas.
5. Setelah Slot 3 (`Superadmin`) menandatangani, dokumen berstatus **Selesai Disetujui** dan otomatis mencatat mutasi masuk (`MOS_IN`) atau mutasi keluar (`MR_OUT`) ke Buku Besar Stok.

![Lembar Dokumen Resmi Siku 90 Derajat dan Alur TTD Usign](./manual-images/12_mos_sheet_siku.png)

### 3.2 Picking List / Material Request (`/mr`)
Khusus peran **User** (Teknisi) dan **Admin** (Logistik):
1. Buka menu **Ambil Material (MR)** / **Picking List / MR**.
2. Pilih tab **Buat MR**, pilih item material dari katalog gudang (`+ Tambah Baris`), isi keperluan operasional, lalu klik **Masukkan ke Waiting List & Tanda Tangani**.
3. Lanjutkan penempatan tanda tangan transparan pada lembar dokumen di tab **Waiting List** hingga disetujui berjenjang.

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
1. Cari suku cadang berdasarkan nama atau SKU, saring berdasarkan kategori atau status stok (*Optimal*, *Menipis*, *Kritis*), dan beralih antara mode kartu, tabel, atau matriks rak.
2. Khusus `Admin`: gunakan tombol **+ Input Barang Masuk** untuk mencatat stok baru sekaligus menghasilkan kode QR, **Buat Tiket Permintaan (MR)** untuk pengajuan permintaan barang, serta fitur cetak label stiker QR ke printer termal jaringan.
3. Klik **Ekspor Excel** untuk mengunduh tabel laporan rapi berlogo DigiTech.

![Halaman Katalog Material dan Ekspor Excel](./manual-images/14_inventory_catalog.png)

### 5.2 Riwayat Mutasi Stok / Buku Besar (`/ledger`) — Role Superadmin
Menampilkan catatan historis seluruh pergerakan material (`MOS_IN` penerimaan barang, `MR_OUT` pengeluaran barang, dan `OPNAME_ADJUSTMENT` penyesuaian opname), lengkap dengan penyaringan tipe transaksi, proyek, dan ekspor Excel audit.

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
Menyediakan ringkasan metrik audit logistik per proyek, grafik tren arus material, pratinjau A4 Berita Acara resmi lengkap dengan tanda tangan transparan yang sudah dibubuhkan, cetak PDF, serta ekspor Excel berlogo DigiTech.

![Halaman Laporan Audit dan Berita Acara A4](./manual-images/17_reports_audit.png)

### 7.2 Kelola User & Hak Akses Project (`/users`) — Role Superadmin
1. Setujui atau tolak pendaftaran akun baru dari tab antrean pengguna.
2. Ubah peran user (`User`, `Admin`, `Superadmin`) atau aktif/nonaktifkan status akun.
3. Buka tab **Hak Otoritas Project** untuk mengatur secara spesifik akun mana yang berhak mengakses workspace **WIM**, **FAMOUS**, dan **CCM**.

![Halaman Kelola User dan Pengaturan Hak Akses Project](./manual-images/19_users_rbac.png)

---

## 8. Agenda Kerja (`/agenda`) & Kontrol Geofence GIS (`/tracking`) — Role Superadmin

### 8.1 Kalender Agenda Kerja (`/agenda`)
Menampilkan jadwal shift, inspeksi gudang, dan maintenance site dalam tampilan kalender satu layar penuh (*single-viewport*) beserta notifikasi email otomatis untuk jadwal baru.

![Kalender Agenda Kerja Operasional](./manual-images/20_agenda_calendar.png)

### 8.2 Kontrol Geofence & GIS (`/tracking`)
Memantau sebaran titik lokasi site tambang, pelabuhan, dan gudang di peta **Leaflet** (mendukung mode peta *Satellite*, *Hybrid*, dan *Street*), menambah titik site baru, serta mengatur batas radius geofence (dalam meter).

![Peta Tracking Aset dan Geofence Site](./manual-images/21_asset_tracking_gis.png)

---

# BAGIAN D — ARTIFACT TEKNIS PROYEK & ARSITEKTUR (v1.0)

## 1. Arsitektur Sistem Keseluruhan (v1.0)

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
- **Frontend (`FrontEnd/` v1.0.0)**: React `19.2.0`, Vite `7.2.4`, Tailwind CSS `4.1.18`, React Router DOM `7.12.0`, TanStack React Query `5.101.4`, Lucide React, Recharts `3.6.0`, Leaflet `1.9.4` + React-Leaflet, ExcelJS `4.4.0` (*dynamic import on-demand*), jsQR `1.4.0`, QRCode `1.5.4`, `@xyflow/react`.
- **Backend (`backend/` & Root v1.0.0)**: Node.js (ESM), Express `5.2.1`, `@supabase/supabase-js`, `pg`, `ioredis` / `@upstash/redis`, `helmet`, `express-rate-limit`, `jsonwebtoken`, `bcryptjs`, `speakeasy` (RFC 6238 TOTP), `nodemailer`, `multer`, `qrcode`, `morgan`.
- **Keamanan Berlapis**: Helmet CSP headers, Rate Limiting (Global `600 req/menit`, Strict API `180 req/menit`, Auth & Brute-Force 5 percobaan gagal lockout 15 menit), WAF deteksi pola SQL Injection / XSS (`backend/middleware/security.js`), JWT Bearer authentication, RFC 6238 2FA TOTP + 8 backup codes, validasi SSRF subnet LAN pada modul printer, serta isolasi hak akses berbasis Role + Project ID.

---

## 3. Struktur Direktori Proyek (Telah Diaudit & Dirapikan)

```text
IMS_v0.1/
├── FrontEnd/
│   ├── public/                     # Aset statis, logo digitech-emblem.png, spline-robot.html, runtime 3D (js/ & fonts/)
│   ├── src/
│   │   ├── api/                    # Axios client.js & projectInventoryApi.js
│   │   ├── components/
│   │   │   ├── common/             # InteractiveDocumentSheet, FullDocumentPreviewModal, DocumentWaitingList, DocumentUploadModal, SignatureUploadExtractorModal, ProjectWorkspaceBanner, dll.
│   │   │   ├── dashboard/          # MobileHomeDashboard, ProjectWorkspacesBanner
│   │   │   ├── inventory/          # IronNestSidebar, IronNestHeader, Wim/FamousInteractiveDashboard, IncomingStockQRModal
│   │   │   ├── navigation/         # MobileNav (Liquid Glass)
│   │   │   ├── printer/            # PrinterSetupModal & QRLabelPrintModal (TSPL/ZPL TCP 9100)
│   │   │   └── search/             # AiSiteSearchDetectorModal (QR Camera/Upload & Pencarian Ctrl+K)
│   │   ├── context/                # AuthContext, ToastContext
│   │   ├── layouts/                # IronNestLayout (Desktop Sidebar + MobileNav shell responsive)
│   │   ├── pages/                  # 17 halaman rute (lazy-loaded di App.jsx)
│   │   ├── services/               # aiSiteEngine.js, printerService.js
│   │   └── utils/                  # excelExport.js (dynamic import ExcelJS berlogo DigiTech), geo.js, notificationSound.js
│   └── vite.config.js              # Vite manualChunks & proxy /api -> :3001
├── backend/
│   ├── middleware/                 # auth.js, rbac.js, security.js, errorHandler.js, responseHandler.js
│   ├── routes/                     # auth, inventory, mos, projectInventory, tools, opname, agendas, geo, printer, sites, users, notifications
│   ├── services/                   # supabase.js, localDb.js, redis.js, mailer.js, telegram.js, pdfService.js, geofence.js, projectAuthorityService.js, projectDataService.js
│   ├── utils/                      # totp.js, responseHelpers.js
│   ├── schema_and_seed.sql         # Skema tabel & data awal PostgreSQL/Supabase
│   └── index.js                    # Express API Server (port 3001)
├── scripts/
│   ├── comprehensive-audit.mjs     # Suite audit keamanan & fitur otomatis 14 kategori (v1.0)
│   └── auto-deploy.mjs             # Utilitas otomatisasi deployment v1.0
├── docs/                           # Dokumentasi serah terima final & folder manual-images/ (26 gambar)
├── vercel.json                     # Konfigurasi routing & build Serverless Vercel
└── package.json                    # Script monorepo v1.0.0 (start, dev, dev:frontend, build, audit, auto-deploy)
```

---

## 4. Konfigurasi Environment & Panduan Menjalankan Proyek

### 4.1 Daftar Variabel Environment (`.env` / `backend/.env`)
*(Jangan pernah meng-commit file `.env` atau menyebarkan nilai rahasia ke repositori publik. Lengkapi variabel berikut pada environment server produksi maupun lokal Anda)*:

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

### 4.3 Deployment Produksi (`vercel.json` & GitHub)
- **GitHub Hygiene (`.gitignore`)**: Hanya kode sumber produksi, konfigurasi (`package.json`, `vercel.json`), skrip audit, dan dokumentasi Markdown/PNG pada `docs/` yang disimpan di GitHub. Berkas `.env`, dokumen laporan Excel (`.xlsx`), berkas Word (`.docx`), PDF lokal, `node_modules/`, `FrontEnd/dist/`, `audit-reports/`, dan `releases/` dikecualikan secara otomatis.
- **Vercel Production Build**: Build Command `npm install && cd FrontEnd && npm install && npm run build`, Output Directory `FrontEnd/dist`, Routing Rewrite `/api/(.*)` -> `/api/index.js` (Serverless Express).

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
| **Users (`/api/users`)** | `GET /me`, `PUT /profile`, `GET/POST /signature`, `/mfa/*`, `PUT /change-password`, `GET /`, `/pending`, `/:id/approve\|reject\|role\|status\|projects` | Rute statis pribadi (`requireAuth`, terdaftar sebelum `/:id`); manajemen akun & proyek (`superadminOnly`) | Ekstrak & simpan tanda tangan akun, setup MFA, dan kontrol user |
| **Agendas (`/api/agendas`)** | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` | `superadminOnly` | Kalender operasional site & notifikasi email jadwal |
| **Sites & Geo (`/api/sites`, `/api/geo`)** | `GET/POST/PUT/DELETE /api/sites*`, `GET /api/geo/sites`, `POST /api/geo/validate` | `requireAuth` (read & validate); `superadminOnly` (CRUD master site) | Lokasi koordinat gudang/site & validasi radius Haversine geofence |
| **Printer LAN (`/api/printer`)** | `POST /ping`, `POST /raw-print` | `requireAuth` + `adminOnly` + validasi subnet LAN/privat (anti-SSRF) | Uji koneksi & cetak label QR TSPL/ZPL ke printer thermal port 9100 |

---

## 6. Hasil Audit Final & Optimasi Rilis v1.0

1. **Suite Audit Otomatis (`node scripts/comprehensive-audit.mjs`)**:
   - **Skor Total:** **100% (51/51 Pemeriksaan Lulus, 0 Peringatan, 0 Kegagalan)** pada seluruh **14 Kategori Sistem** (System Health, Login Rules, RFC 6238 TOTP MFA, Profile Security, RBAC Routes, Core Services, Project Inventory FAMOUS/WIM, MOS Workflow & Usign, Warehouse Catalog & Ledger, Stock Opname, Tool Tracking, Site Calendar & Notification Isolation, WAF SQLi/XSS & Escalation Gates, serta Vite Production Build).
2. **Stabilitas Rute & Nol "Page Down" (Audit CDP Desktop & Mobile)**:
   - Menertibkan urutan definisi rute statis `/me`, `/profile`, `/signature`, `/mfa/*` sebelum rute berparameter `/:id` pada `backend/routes/users.js` sehingga profil & tanda tangan pribadi merespons `200 OK` bagi semua peran.
   - Menghilangkan panggilan pencarian dan ringkasan proyek di luar otoritas pengguna (`AiSiteSearchDetectorModal`, `aiSiteEngine`, `ProjectWorkspacesBanner`, `AssetTrackingPage`, `MobileHomeDashboard`) sehingga tidak memicu HTTP `403` maupun `429 Rate Limit`.
   - Memperbaiki tata letak responsif tombol pembuatan dokumen (`MOSPage`, `DocumentWaitingList`, `DocumentUploadModal`, `InteractiveDocumentSheet`, `MaterialRequestPage`) serta filter tabel (`InventoryPage`, `InventoryLedgerPage`, `AssetTrackingPage`, `IronNestLayout`) agar bebas luapan horizontal baik pada Mobile (`390px`) maupun Desktop (`1440px`).
3. **Optimasi Ukuran Bundle Produksi (`npm --prefix FrontEnd run build`)**:
   - Menerapkan *route-level code-splitting* (`React.lazy` + `Suspense`) dan *dynamic import* untuk `exceljs`, menjaga bundle awal `index-*.js` di kisaran **~695 kB (~210 kB gzip)** tanpa peringatan ukuran chunk Vite.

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
