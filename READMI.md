# Dokumentasi Sistem Absensi Sekolah

Selamat datang di dokumentasi resmi Sistem Absensi Sekolah. Dokumen ini memuat informasi lengkap seputar arsitektur, fitur, dan tata letak operasional website ini.

## 📌 Tentang Aplikasi
Sistem Absensi Sekolah adalah sebuah aplikasi berbasis web modern (Single Page Application) yang dirancang untuk memudahkan proses presensi/kehadiran siswa, serta memudahkan guru dan admin dalam memantau dan mengelola jadwal kelas secara real-time.

## 🚀 Fitur Utama

1. **Multi-Role (Admin & Guru)**
   - **Admin**: Memiliki kendali penuh terhadap sistem manajemen sekolah, termasuk Data Induk Siswa, Data Guru, Mata Pelajaran, Jadwal Kelas, dan pemantauan data kehadiran secara keseluruhan.
   - **Guru**: Dapat membuka sesi kelas, memantau absensi siswa yang masuk/keluar (In/Out) pada jam kelas yang bersangkutan secara real-time, dan memantau log kehadiran.

2. **Pencatatan Waktu (In/Out) Real-time**
   Aplikasi mencatat waktu masuk (IN) dan waktu keluar (OUT) siswa dengan presisi ke menit (contoh: `07:30 WIB`). Tersedia log riwayat absensi yang memperlihatkan metode presensi (Misal: Manual, RFID, dll).

3. **Data Induk (Master Data)**
   Pengelolaan penuh untuk entitas sekolah (CRUD - Create, Read, Update, Delete) yang responsif:
   - Manajemen Siswa
   - Manajemen Mata Pelajaran (Mapel)
   - Manajemen Jadwal Kelas
   
   *Catatan: Tombol Aksi (Ubah/Hapus) selalu ditampilkan pada tabel untuk kemudahan operasional.*

4. **Ekspor Data**
   Dukungan untuk mengunduh laporan kehadiran dan log sesi ke dalam format laporan konvensional.

5. **Optimasi Performa Web (Lazy Loading)**
   Aplikasi telah menerapkan **Code Splitting / Lazy Loading** dengan `React.lazy()` dan `<Suspense>`, sehingga memastikan halaman dimuat lebih cepat. Komponen hanya akan di-download oleh browser saat pengguna benar-benar mengakses halaman terkait. Dibungkus dengan animasi Pemuat/Loading yang elegan.

6. **Halaman Publik & Tersembunyi**
   - **Publik**: Tersedia pendaftaran siswa, halaman muka (Landing Page).
   - **Tersembunyi (Easter Eggs & Info)**: Terdapat beberapa laman tersembunyi yang hanya bisa diakses via pengetikan URL langsung (misal: `/sistem`, `/developer`, `/info`).

---

## 🗺️ Struktur URL (Routing)

Berikut adalah peta jalan (sitemap) dari rute aplikasi pada platform ini:

### 🌐 Rute Publik (Akses Tanpa Login)
* `/` - Halaman Utama (Landing Page)
* `/pendaftaran` - Formulir Pendaftaran Siswa Baru
* `/auth` - Halaman Masuk (Login) / Autentikasi

### 🛡️ Rute Admin (`/dash/admin/*`)
* `/dash/admin` - Dasbor Utama Admin (Statistik & Ringkasan)
* `/dash/admin/siswa` - Kelola Data Siswa
* `/dash/admin/mapel` - Kelola Data Mata Pelajaran
* `/dash/admin/jadwal` - Kelola Jadwal Akademik
* `/dash/admin/absensi` - Pantauan Absensi (Rekap & Log Siswa In/Out per Hari)

### 👨‍🏫 Rute Guru (`/dash/guru/*`)
* `/dash/guru` - Dasbor Utama Guru
* `/dash/guru/absen` - Manajemen Sesi Kelas (Buka/Tutup Kelas, Pantau Siswa)

### 🕵️‍♂️ Rute Tersembunyi (Hidden Pages)
* `/sistem` - Halaman Informasi Sistem (Hanya diakses manual)
* `/developer` - Halaman tentang Pengembang Sistem 
* `/info` - Halaman easter-egg hantu (Kuntilanak Lucu) dengan tombol kembali.

---

## 💻 Stack Teknologi
Sistem ini dibangun dengan menggunakan teknologi website terkini (Modern Web Development Stack):

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/) untuk keamanan dan konsistensi tipe data.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) untuk utilitas desain yang cepat dan responsif.
- **Animasi**: [Motion/React](https://motion.dev/) untuk transisi dan micro-interactions antar halaman.
- **Ikonografi**: [Lucide React](https://lucide.dev/)
- **State/Routing**: `react-router`

## 🛡️ Kebijakan Privasi & Keamanan Data
(Dapat diisi oleh penanggung jawab instansi) - Seluruh data yang dimasukkan ke dalam pendaftaran dan absensi difilter menggunakan parameter sanitasi pada Front-End dan dilindungi oleh protokol keamanan environment masing-masing.

---
*Dokumen ini dibuat otomatis sebagai panduan operasional pengguna (READMI.md).*
