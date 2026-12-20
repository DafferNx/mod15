# Starter Fallback: Task Manager (Modul 13)

Gunakan starter ini **hanya jika proyek Task Manager Anda sendiri belum berjalan** (misalnya login gagal atau `AiModule` dari materi belum ada). Memakai starter ini tidak mengurangi nilai Jurnal.

Isi starter:

| Folder | Isi |
|---|---|
| `backend/` | NestJS + PostgreSQL (TypeORM): login JWT, CRUD task, `ValidationPipe` global, CORS, `ConfigModule`, dan kerangka `AiModule` (`AiService`, `AiController` dengan `JwtAuthGuard`) |
| `frontend/` | React + Vite: halaman login, form tambah task, daftar task |

Data disimpan di **PostgreSQL**. Tabel `users` dan `tasks` dibuat otomatis saat backend pertama kali dijalankan. Akun demo juga dibuat otomatis: **`demo` / `demo123`**.

## Kebutuhan

- Node.js **22.12 atau lebih baru** (cek dengan `node -v`)
- PostgreSQL (sudah terpasang di komputer lab). Tanyakan password user `postgres` kepada asisten jika belum tahu.
- Postman atau aplikasi sejenis untuk menguji endpoint

## Menjalankan (sekitar 5 menit, tergantung kecepatan internet)

`npm install` mengunduh paket dari internet. Jika jaringan lab lambat, jalankan `npm install` di kedua folder segera setelah starter diterima, sebelum mengerjakan langkah lain.

**0. Buat database** (cukup sekali)

Buat database kosong bernama `task_manager`. Pilih salah satu cara:

- **pgAdmin**: klik kanan **Databases** → **Create** → **Database...**, isi nama `task_manager`, lalu **Save**.
- **SQL Shell (psql)** dari Start Menu: tekan Enter untuk server, database, port, dan username bawaan, masukkan password user `postgres` saat diminta, lalu jalankan:

```sql
CREATE DATABASE task_manager;
```

Tabelnya tidak perlu dibuat manual.

**1. Backend** (terminal pertama)

```bash
cd backend
npm install
cp .env.example .env      # Windows PowerShell: copy .env.example .env
```

Buka `backend/.env`, lalu isi:

- `JWT_SECRET`: teks acak bebas.
- `DB_PASSWORD`: password user `postgres` di komputer Anda. Ubah juga `DB_USERNAME`, `DB_PORT`, atau `DB_NAME` jika berbeda.
- `AI_API_KEY`, `AI_API_URL`, `AI_MODEL`: nilai dari TP (bagian Persiapan).

Setelah itu jalankan:

```bash
npm run start:dev
```

Backend berjalan di `http://localhost:3000` jika terminal menampilkan `Backend berjalan di http://localhost:3000`. Jika muncul `Unable to connect to the database`, lihat bagian **Jika backend gagal terhubung ke database** di bawah.

**2. Frontend** (terminal kedua)

```bash
cd frontend
npm install
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`), lalu login dengan `demo` / `demo123`.

**3. Salin hasil TP Anda**

| File TP | Taruh di |
|---|---|
| Soal 2: `suggest-priority.dto.ts` | `backend/src/ai/dto/suggest-priority.dto.ts` |
| Soal 3 dan 5: `ai.utils.ts` | `backend/src/ai/ai.utils.ts` |

**4. Buat repositori Git sendiri** (dibutuhkan untuk pengumpulan Jurnal)

Dari folder utama starter (folder yang berisi `backend/` dan `frontend/`):

```bash
git init
git add .
git status                # pastikan tidak ada file .env dan folder node_modules
git commit -m "Starter fallback Modul 13"
```

Lalu buat repositori kosong di GitHub/GitLab dan ikuti petunjuk push di sana. Cek juga dengan `git check-ignore backend/.env`; jika perintah itu mencetak `backend/.env`, artinya file tersebut sudah aman (diabaikan Git).

## Tempat mengerjakan Jurnal

| Jurnal | File | Penanda |
|---|---|---|
| Tugas 1: method `suggestPriority()` | `backend/src/ai/ai.service.ts` | komentar `Jurnal Tugas 1` |
| Tugas 1: route `POST /ai/suggest-priority` | `backend/src/ai/ai.controller.ts` | komentar `Jurnal Tugas 1` |
| Tugas 2: state, `handleSuggest()`, tombol, alasan AI (TODO 7) | `frontend/src/components/TaskForm.tsx` | tiga komentar `===== Jurnal Tugas 2` |

Di `TaskForm.tsx`, variabel `title`, `description`, `priority`, `setPriority`, `token`, dan `API_URL` sudah tersedia dengan nama yang sama seperti di Jurnal.

## Endpoint yang sudah ada

| Method | Path | Keterangan |
|---|---|---|
| POST | `/auth/register` | body `{ "username", "password" }` (password minimal 6 karakter) |
| POST | `/auth/login` | mengembalikan `{ "access_token", "username" }` |
| GET | `/tasks` | butuh token |
| POST | `/tasks` | butuh token, body `{ "title", "description?", "priority" }` |
| PATCH | `/tasks/:id/toggle` | butuh token |
| DELETE | `/tasks/:id` | butuh token |

Token dikirim lewat header `Authorization: Bearer <access_token>`.

## Jika backend gagal terhubung ke database

Terminal akan menampilkan `Unable to connect to the database. Retrying...` diikuti pesan error. Hentikan backend dengan `Ctrl+C`, perbaiki sesuai pesan, lalu jalankan lagi.

| Pesan error | Penyebab dan solusi |
|---|---|
| `password authentication failed for user "postgres"` | `DB_PASSWORD` salah. Isi dengan password user `postgres` di komputer lab. |
| `database "task_manager" does not exist` | Database belum dibuat. Lakukan langkah 0. |
| `ECONNREFUSED` | PostgreSQL tidak berjalan atau `DB_PORT` salah. Cek service `postgresql-x64-...` di aplikasi **Services** Windows, dan pastikan port sesuai (bawaan `5432`). |

## Penting

- File `.env` **tidak boleh di-commit**. File ini sudah tercantum di `.gitignore`; periksa dengan `git status` sebelum push.
- Opsi `synchronize: true` di `app.module.ts` membuat tabel otomatis mengikuti entity. Opsi ini praktis untuk praktikum, tetapi **jangan dipakai di aplikasi produksi** (gunakan migration).
- Setiap kali `.env` diubah, restart backend (hentikan dengan `Ctrl+C`, lalu jalankan `npm run start:dev` lagi).
- Jika frontend tidak bisa menghubungi backend karena backend tidak berjalan di port 3000, salin `frontend/.env.example` menjadi `frontend/.env` lalu sesuaikan `VITE_API_URL`.
