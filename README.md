# Project Backend Sistem Reservasi Meja Restoran

API untuk sistem manajemen reservasi meja di restoran yang dibangun dengan Express.js dan Supabase PostgreSQL.
Dapat diakses secara online melalui [backend-supabase-vercel](https://backend-supabase-lac.vercel.app/)

## Deskripsi

Project ini menyediakan REST API untuk mengelola sistem reservasi restoran yang mencakup: 
- **Manajemen Pelanggan**:  CRUD data pelanggan
- **Manajemen Meja**: CRUD data meja restoran (nomor, kapasitas, lokasi, status)
- **Manajemen Reservasi**: CRUD data reservasi meja
- **Manajemen Pembayaran**:  Melihat, update status, dan hapus pembayaran

## Teknologi yang Digunakan

- **Node.js**
- **Express.js**
- **PostgreSQL** (Supabase)
- **postgres. js**
- **dotenv**

## API Endpoints

### Base URL
```
// jika dijalankan di lokal
http://localhost:4000
// atau pakai URL deployment
https://backend-supabase-lac.vercel.app/
```

### 1. Pelanggan

#### GET /pelanggan
Mendapatkan semua data pelanggan
```bash
curl http://localhost:4000/pelanggan
```

#### GET /pelanggan/: idpelanggan
Mendapatkan data pelanggan berdasarkan ID
```bash
curl http://localhost:4000/pelanggan/1
```

#### POST /pelanggan
Membuat data pelanggan baru
```bash
curl -X POST http://localhost:4000/pelanggan
  '{
    "nama": "John Doe",
    "nomor_telepon": "081234567890",
    "email": "john@example.com"
  }'
```

#### PUT/PATCH /pelanggan/:idpelanggan
Update data pelanggan
```bash
curl -X PUT http://localhost:4000/pelanggan/1
  '{
    "nama": "John Doe Updated",
    "nomor_telepon": "081234567890",
    "email": "john. updated@example.com"
  }'
```

#### DELETE /pelanggan/:idpelanggan
Hapus data pelanggan
```bash
curl -X DELETE http://localhost:4000/pelanggan/1
```

---

### 2. Meja

#### GET /meja
Mendapatkan semua data meja
```bash
curl http://localhost:4000/meja
```

#### GET /meja/:idmeja
Mendapatkan data meja berdasarkan ID
```bash
curl http://localhost:4000/meja/1
```

#### POST /meja
Membuat data meja baru
```bash
curl -X POST http://localhost:4000/meja
  '{
    "nomor_meja": 5,
    "kapasitas":  4,
    "lokasi": "Indoor",
    "status": "tersedia"
  }'
```

#### PUT/PATCH /meja/:idmeja
Update data meja
```bash
curl -X PUT http://localhost:4000/meja/1
  '{
    "nomor_meja": 5,
    "kapasitas":  6,
    "lokasi": "Outdoor",
    "status":  "terpakai"
  }'
```

#### DELETE /meja/:idmeja
Hapus data meja
```bash
curl -X DELETE http://localhost:4000/meja/1
```

---

### 3. Reservasi

#### GET /reservasi
Mendapatkan semua data reservasi
```bash
curl http://localhost:4000/reservasi
```

#### GET /reservasi/:idreservasi
Mendapatkan data reservasi berdasarkan ID
```bash
curl http://localhost:4000/reservasi/1
```

#### POST /reservasi
Membuat reservasi baru
```bash
curl -X POST http://localhost:4000/reservasi
  '{
    "idpelanggan": 1,
    "idmeja": 5,
    "tanggal_reservasi": "2025-12-25",
    "waktu_mulai": "18:00:00",
    "waktu_selesai": "20:00:00",
    "status": "dikonfirmasi"
  }'
```

#### PUT/PATCH /reservasi/:idreservasi
Update data reservasi
```bash
curl -X PUT http://localhost:4000/reservasi/1
  '{
    "idpelanggan": 1,
    "idmeja":  5,
    "tanggal_reservasi": "2025-12-26",
    "waktu_mulai": "19:00:00",
    "waktu_selesai": "21:00:00",
    "status": "selesai"
  }'
```

#### DELETE /reservasi/:idreservasi
Hapus data reservasi
```bash
curl -X DELETE http://localhost:4000/reservasi/1
```

---

### 4. Pembayaran

#### GET /pembayaran
Mendapatkan semua data pembayaran
```bash
curl http://localhost:4000/pembayaran
```

#### GET /pembayaran/:idpembayaran
Mendapatkan data pembayaran berdasarkan ID
```bash
curl http://localhost:4000/pembayaran/1
```

#### POST /pembayaran
**Endpoint tidak tersedia**
```json
{
  "message": "Tidak dapat membuat pembayaran baru"
}
```

#### PUT/PATCH /pembayaran/:idpembayaran
Update status pembayaran
```bash
curl -X PUT http://localhost:4000/pembayaran/1
  '{
    "status": "lunas"
  }'
```

#### DELETE /pembayaran/: idpembayaran
Hapus data pembayaran
```bash
curl -X DELETE http://localhost:4000/pembayaran/1
```

---

## Response Format

### Success Response
```json
{
  "message": "GET ALL PELANGGAN SUKSES",
  "data": [...]
}
```

### Error Response
```json
{
  "message": "Server Error",
  "serverMessage": "Error detail message"
}
```
