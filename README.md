# Campus Facility Reporting API

> **Projek Mata Kuliah Pola Desain (Semester 7)**  
> **Judul:** Penerapan Observer dan Strategy Pattern pada Aplikasi Pelaporan Kerusakan Fasilitas Kampus Menggunakan JavaScript dan Express.js  
> **Stack:** Node.js, Express.js, PostgreSQL, Supabase Auth

---

## 📌 Ringkasan Proyek

Campus Facility Reporting adalah aplikasi backend berbasis RESTful API yang dirancang untuk mengelola pelaporan kerusakan sarana dan prasarana di lingkungan kampus (seperti ruang kuliah, laboratorium, kelistrikan, dan fasilitas umum).

Sistem ini berfokus pada penerapan dua pola desain perilaku (*behavioral design patterns*):
1. **Strategy Pattern:** Menentukan tingkat prioritas penanganan (*low*, *medium*, *high*) serta estimasi waktu penyelesaian (SLA) secara dinamis sesuai kategori kerusakan dan tingkat dampak tanpa mengubah kode controller (*Open-Closed Principle*).
2. **Observer Pattern:** Memisahkan logika perubahan status laporan dengan proses notifikasi dan pencatatan riwayat audit (*loose coupling*). Setiap kali status laporan diperbarui, seluruh observer terkait (notifikasi dalam aplikasi, riwayat status, dan simulasi email) otomatis dieksekusi secara terisolasi.

---

## 🏛️ Arsitektur Pola Desain

### 1. Strategy Pattern (`patterns/strategy/`)

Strategy Pattern memungkinkan algoritma evaluasi prioritas laporan dipilih dan diganti secara dinamis pada saat *runtime*.

```
                +-------------------+
                | PriorityStrategy  | <--- (Interface / Base Class)
                +-------------------+
                | calculatePriority |
                | getEstimatedSla   |
                +-------------------+
                         ▲
         +---------------+---------------+
         |                               |                               |
+--------------------------+ +-------------------------------+ +--------------------------+
| EmergencyPriorityStrategy| | AcademicImpactPriorityStrategy| | StandardPriorityStrategy |
+--------------------------+ +-------------------------------+ +--------------------------+
| Priority: 'high'         | | Priority: 'medium' / 'high'   | | Priority: 'low' / 'medium|
| SLA: 2 Jam               | | SLA: 6 - 12 Jam               | | SLA: 24 - 48 Jam         |
+--------------------------+ +-------------------------------+ +--------------------------+
```

- **`PriorityStrategy`**: Base class yang mendefinisikan kontrak method `calculatePriority(reportData)` dan `getEstimatedSla(reportData)`.
- **`EmergencyPriorityStrategy`**: Digunakan untuk kerusakan berbahaya atau sarana vital kampus (contoh: pipa air jebol, korsleting listrik, lift macet). Menghasilkan prioritas `high` dan SLA 2 jam.
- **`AcademicImpactPriorityStrategy`**: Digunakan untuk sarana penunjang kegiatan belajar mengajar langsung (contoh: proyektor ruang ujian, AC server, komputer lab). Menghasilkan prioritas `medium` hingga `high` dan SLA 6-12 jam.
- **`StandardPriorityStrategy`**: Digunakan untuk sarana umum berkala (contoh: kursi taman, pintu toilet, cat dinding). Menghasilkan prioritas `low` hingga `medium` dan SLA 24-48 jam.
- **`PriorityContext`**: Class konteks yang mengeksekusi strategi aktif serta menyediakan utilitas resolusi strategi otomatis berbasis kata kunci deskripsi dan nama fasilitas.

---

### 2. Observer Pattern (`patterns/observer/`)

Observer Pattern memastikan bahwa ketika status laporan mengalami perubahan, pihak-pihak terkait mendapatkan pembaruan tanpa membuat controller menjadi kompleks (*tightly coupled*).

```
        +-------------------+
        |      Subject      |
        +-------------------+
        | attach(observer)  |
        | detach(observer)  |
        | notify(eventData) |
        +-------------------+
                  ▲
                  |
        +-------------------+
        |   ReportSubject   |
        +-------------------+
                  |
        notifies all attached
                  |
                  ▼
        +-------------------+
        |     Observer      | <--- (Interface / Base Class)
        +-------------------+
        | update(eventData) |
        +-------------------+
                  ▲
         +--------+--------+
         |                 |                 |
+--------------------+ +---------------------+ +---------------------------+
|InAppNotification   | |StatusHistory        | |EmailNotification          |
|Observer            | |Observer             | |Observer                   |
+--------------------+ +---------------------+ +---------------------------+
|Simpan ke tabel     | |Catat timeline ke    | |Kirim simulasi email audit |
|`notifications`     | |tabel `report_status_| |ke pelapor / biro sarpras  |
|                    | |history`             | |                           |
+--------------------+ +---------------------+ +---------------------------+
```

- **`Subject`**: Menyediakan mekanisme pendaftaran observer (`attach`), pelepasan observer (`detach`), dan broadcast event (`notify`).
- **`Observer`**: Base class yang mendefinisikan kontrak method `update(eventData)`.
- **`ReportSubject`**: Concrete Subject khusus event pelaporan fasilitas (`notifyReportCreated` dan `notifyStatusChanged`).
- **`InAppNotificationObserver`**: Menulis pesan pemberitahuan ke tabel `notifications` untuk pelapor.
- **`StatusHistoryObserver`**: Menulis riwayat perubahan status laporan secara permanen ke tabel `report_status_history`.
- **`EmailNotificationObserver`**: Memproses simulasi pengiriman notifikasi email ke pihak pelapor atau teknisi.

---

## 📁 Struktur Direktori

```
campus-facility-reporting/
├── bin/
│   └── www                          # Entry point server HTTP
├── config/
│   ├── database.js                  # Pool koneksi PostgreSQL (pg)
│   ├── supabase.js                  # Client Supabase Auth
│   └── test-connection.js           # Skrip uji koneksi database
├── controllers/
│   ├── auth.js                      # Registrasi & login (Supabase Auth)
│   ├── facility.js                  # CRUD data fasilitas
│   ├── notification.js              # Manajemen notifikasi pengguna
│   ├── profile.js                   # Manajemen profil pengguna
│   ├── report.js                    # Integrasi Strategy & Observer pada laporan
│   └── report-status-history.js     # Riwayat timeline perubahan status laporan
├── middlewares/
│   └── authenticate.js              # Verifikasi token JWT Bearer dari Supabase
├── models/
│   ├── facility.js                  # Akses tabel facilities
│   ├── notification.js              # Akses tabel notifications
│   ├── profile.js                   # Akses tabel profiles
│   ├── report.js                    # Akses tabel reports (dengan query join)
│   └── report-status-history.js     # Akses tabel report_status_history
├── patterns/
│   ├── index.js                     # Facade export modul pola desain
│   ├── observer/                    # Implementasi Observer Pattern
│   │   ├── EmailNotificationObserver.js
│   │   ├── InAppNotificationObserver.js
│   │   ├── Observer.js
│   │   ├── ReportSubject.js
│   │   ├── StatusHistoryObserver.js
│   │   └── Subject.js
│   └── strategy/                    # Implementasi Strategy Pattern
│       ├── AcademicImpactPriorityStrategy.js
│       ├── EmergencyPriorityStrategy.js
│       ├── PriorityContext.js
│       ├── PriorityStrategy.js
│       └── StandardPriorityStrategy.js
├── routes/
│   ├── auth.js
│   ├── facility.js
│   ├── index.js
│   ├── notification.js
│   ├── profile.js
│   ├── report.js
│   ├── report-status-history.js
│   └── users.js
├── tests/
│   └── patterns.test.js             # Unit test mandiri untuk kedua pola desain
├── utils/
│   ├── delete-data.js
│   ├── execute-query.js
│   ├── insert-data.js
│   ├── response-api.js              # Standarisasi JSON response
│   └── update-data.js
├── .env.example
├── app.js                           # Konfigurasi middleware Express
├── package.json
└── README.md
```

---

## 🚀 Panduan Memulai

### 1. Kebutuhan Sistem
- **Node.js** versi 18 ke atas
- **NPM** versi 9 ke atas
- Akun atau instance **PostgreSQL** / **Supabase**

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment (`.env`)
Salin berkas konfigurasi contoh `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Lengkapi variabel berikut sesuai kredensial database dan Supabase Anda:
```env
DB_HOST=your-supabase-db-host.pooler.supabase.com
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres.your-project-ref
DB_PASSWORD=your-db-password

SESSION_SECRET=your-random-session-secret

SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-or-publishable-key
```

### 4. Uji Koneksi Database
Pastikan database terhubung dengan menjalankan skrip tes:
```bash
node config/test-connection.js
```

### 5. Menjalankan Unit Test Pola Desain
Jalankan pengujian untuk memverifikasi fungsionalitas Strategy Pattern dan Observer Pattern:
```bash
npm test
```
*Hasil uji akan memvalidasi kelonggaran ikatan (*loose coupling*), pergantian algoritma prioritas dinamis, dan pengiriman sinyal event observer.*

### 6. Menjalankan Server Aplikasi
Mode pengembangan (dengan *hot reload* Nodemon):
```bash
npm run dev
```
Mode produksi:
```bash
npm start
```
Server secara default akan berjalan pada port `3000` (atau sesuai konfigurasi `process.env.PORT`).

---

## 📡 Dokumentasi Endpoint API

Semua endpoint dilindungi menggunakan header otorisasi Bearer Token (kecuali registrasi, login, dan daftar fasilitas publik):
```http
Authorization: Bearer <access_token_dari_login>
```

### 1. Otentikasi (`/auth`)
| Method | Endpoint | Keterangan |
|---|---|---|
| `POST` | `/auth/register` | Mendaftarkan akun pengguna baru |
| `POST` | `/auth/login` | Masuk dan memperoleh JWT Bearer access token |

### 2. Laporan Fasilitas (`/reports`)
| Method | Endpoint | Keterangan | Pola Desain |
|---|---|---|---|
| `GET` | `/reports` | Mendapatkan semua laporan fasilitas beserta relasi fasilitas | - |
| `GET` | `/reports/show/:id` | Mendapatkan detail spesifik laporan berdasarkan ID | - |
| `POST` | `/reports/store` | Membuat laporan baru. Prioritas dihitung secara otomatis | **Strategy Pattern** & **Observer Pattern** |
| `PATCH` | `/reports/status/:id` | Memperbarui status laporan (`submitted`, `verified`, `in_progress`, `resolved`, `rejected`) | **Observer Pattern** |
| `PATCH` | `/reports/update/:id` | Memperbarui informasi judul/deskripsi laporan | - |
| `DELETE` | `/reports/delete/:id` | Menghapus laporan | - |

#### Contoh Request Body Pembuatan Laporan (`POST /reports/store`):
```json
{
  "facility_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "title": "Korsleting Listrik di Lab Komputer 3",
  "description": "Ada percikan api di panel stopkontak utama dan bau hangus",
  "severity": "critical",
  "is_emergency": true
}
```
*Sistem secara otomatis mengaktifkan `EmergencyPriorityStrategy`, menetapkan `priority = 'high'`, dan memicu notifikasi serta riwayat status awal.*

#### Contoh Request Body Pembaruan Status (`PATCH /reports/status/:id`):
```json
{
  "status": "in_progress",
  "notes": "Teknisi kelistrikan sedang melakukan penggantian MCB dan kabel di lokasi"
}
```
*Sistem secara otomatis memicu `ReportSubject`, mengeksekusi `InAppNotificationObserver`, `StatusHistoryObserver`, dan `EmailNotificationObserver`.*

### 3. Notifikasi Pengguna (`/notifications`)
| Method | Endpoint | Keterangan |
|---|---|---|
| `GET` | `/notifications` | Mengambil seluruh notifikasi milik pengguna yang sedang login |
| `PATCH` | `/notifications/:id/read` | Menandai satu notifikasi telah dibaca |
| `PATCH` | `/notifications/read-all` | Menandai seluruh notifikasi milik pengguna telah dibaca |
| `GET` | `/notifications/:id` | Detail notifikasi tertentu |

### 4. Riwayat Status Laporan (`/report-status-history`)
| Method | Endpoint | Keterangan |
|---|---|---|
| `GET` | `/report-status-history/report/:reportId` | Mengambil riwayat timeline lengkap suatu laporan dari awal hingga selesai |
| `GET` | `/report-status-history` | Seluruh data audit perubahan status (untuk audit/admin) |

### 5. Master Data Fasilitas (`/facilities`)
| Method | Endpoint | Keterangan |
|---|---|---|
| `GET` | `/facilities` | Mengambil daftar seluruh fasilitas kampus |
| `GET` | `/facilities/show/:id` | Detail fasilitas tertentu |
| `POST` | `/facilities/store` | Menambahkan fasilitas baru |
| `PATCH` | `/facilities/update/:id` | Memperbarui data fasilitas |
| `DELETE` | `/facilities/delete/:id` | Menghapus fasilitas |

---

## 👥 Tim Pengembang

Projek ini disusun untuk memenuhi tugas besar mata kuliah **Pola Desain (Design Pattern)** Semester 7.

- **Anggota 1:** [Nama Anda / Rekan] (NIM: ...)
- **Anggota 2:** [Nama Anda / Rekan] (NIM: ...)
- **Program Studi / Jurusan:** Teknik Informatika / Sistem Informasi
