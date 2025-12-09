# 🚀 API AR UMKM

REST API untuk aplikasi Augmented Reality (AR) UMKM.  API ini digunakan untuk mengelola produk UMKM dengan fitur upload gambar/video ke Cloudinary dan autentikasi JWT.

## 📋 Daftar Isi

- [Teknologi](#-teknologi)
- [Struktur Folder](#-struktur-folder)
- [Instalasi](#-instalasi)
- [Konfigurasi Environment](#-konfigurasi-environment)
- [Menjalankan Server](#-menjalankan-server)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
  - [Authentication](#1-authentication)
  - [Products](#2-products)
- [Contoh Request & Response](#-contoh-request--response)
- [Deployment](#-deployment)

---

## 🛠 Teknologi

| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| Node.js | - | Runtime JavaScript |
| Express.js | ~4.16.1 | Web Framework |
| Prisma | ^6.19.0 | ORM Database |
| MySQL | - | Database |
| JWT | ^9.0.3 | Autentikasi Token |
| Bcrypt. js | ^3.0.3 | Hash Password |
| Cloudinary | ^1.41.3 | Cloud Storage Media |
| Multer | ^2.0.2 | Upload File Handler |

---

## 📁 Struktur Folder

```
API-AR-UMKM/
├── bin/
│   └── www                    # Entry point server
├── controllers/
│   ├── authController.js      # Logic autentikasi
│   └── productController.js   # Logic CRUD produk
├── db/
│   └── prisma.js              # Prisma client instance
├── middleware/
│   ├── authMiddleware.js      # Verifikasi JWT token
│   └── uploadMiddleware.js    # Handler upload file (Multer)
├── prisma/
│   └── schema.prisma          # Database schema
├── routes/
│   ├── authRoutes.js          # Route autentikasi
│   └── productRoutes.js       # Route produk
├── utils/
│   └── cloudinary.js          # Konfigurasi Cloudinary
├── public/                    # Static files
├── views/                     # Template views
├── app.js                     # Konfigurasi Express
├── package.json
└── vercel.json                # Konfigurasi deploy Vercel
```

---

## 💻 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/bayudani/API-AR-UMKM. git
cd API-AR-UMKM
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

```bash
# Generate Prisma Client
npx prisma generate

# Jalankan migrasi database
npx prisma migrate dev

# (Opsional) Buka Prisma Studio untuk lihat data
npx prisma studio
```

---

## ⚙️ Konfigurasi Environment

Buat file `.env` di root folder dan isi dengan:

```env
# Database
DATABASE_URL="mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE_NAME"

# JWT Secret (Buat string random yang panjang)
JWT_SECRET="your-super-secret-jwt-key-here"

# Cloudinary (Format URL lengkap)
CLOUDINARY_URL="cloudinary://API_KEY:API_SECRET@CLOUD_NAME"

# Port (Opsional, default 3001)
PORT=3001
```

### Cara Mendapatkan Credentials: 

#### MySQL Database
- Bisa menggunakan [PlanetScale](https://planetscale.com), [Railway](https://railway.app), atau MySQL lokal
- Format: `mysql://user:password@host:port/database`

#### Cloudinary
1. Daftar di [cloudinary.com](https://cloudinary.com)
2. Buka Dashboard → Klik "Go to API Keys"
3. Copy `CLOUDINARY_URL` yang tersedia

---

## 🚀 Menjalankan Server

### Development Mode (dengan auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server akan berjalan di:  `http://localhost:3001`

### Test API
```bash
curl http://localhost:3001
# Response: {"message":"Welcome to the AR UMKM API!"}
```

---

## 🗄 Database Schema

### Model Product
| Field | Type | Keterangan |
|-------|------|------------|
| id | Int | Primary Key, Auto Increment |
| slug | String | Unique identifier (URL-friendly) |
| name | String | Nama produk |
| price | String | Harga produk |
| description | Text | Deskripsi produk |
| composition | String?  | Komposisi (opsional) |
| image_url | String?  | URL gambar di Cloudinary |
| video_url | String?  | URL video di Cloudinary |
| createdAt | DateTime | Tanggal dibuat |
| updatedAt | DateTime | Tanggal diupdate |

### Model Admin
| Field | Type | Keterangan |
|-------|------|------------|
| id | Int | Primary Key, Auto Increment |
| username | String | Username (unique) |
| password | String | Password (hashed dengan bcrypt) |

---

## 📡 API Endpoints

Base URL: `http://localhost:3001/api`

### 1. Authentication

#### Login Admin
```
POST /api/auth/login
```

| Parameter | Type | Required | Keterangan |
|-----------|------|----------|------------|
| username | string | ✅ | Username admin |
| password | string | ✅ | Password admin |

**Response Sukses:**
```json
{
  "status": "success",
  "message": "Login berhasil!  Jangan lupa simpen tokennya ya.",
  "data":  {
    "username": "admin",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

> ⚠️ **Token berlaku selama 1 hari (24 jam)**

---

### 2. Products

#### 📖 Get All Products
```
GET /api/product
```
**Auth:** Tidak perlu token

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id":  1,
      "slug":  "kopi-arabika",
      "name": "Kopi Arabika Premium",
      "price": "50000",
      "description": "Kopi arabika pilihan dari Aceh",
      "composition":  "100% Arabika",
      "image_url": "https://res.cloudinary.com/. ../image. jpg",
      "video_url": "https://res.cloudinary.com/.../video.mp4",
      "createdAt":  "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 📖 Get Product by ID
```
GET /api/product/: id
```
**Auth:** Tidak perlu token

**Parameter URL:**
| Parameter | Type | Keterangan |
|-----------|------|------------|
| id | number | ID produk |

---

#### ➕ Create Product
```
POST /api/product
```
**Auth:** 🔒 Butuh Token (Bearer)

**Content-Type:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| slug | string | ✅ | Slug unik (URL-friendly) |
| name | string | ✅ | Nama produk |
| price | string | ✅ | Harga produk |
| description | string | ❌ | Deskripsi produk |
| composition | string | ❌ | Komposisi produk |
| image | file | ✅ | File gambar produk |
| video | file | ❌ | File video produk (opsional) |

---

#### ✏️ Update Product
```
PATCH /api/product/:id
```
**Auth:** 🔒 Butuh Token (Bearer)

**Content-Type:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| slug | string | ❌ | Slug baru |
| name | string | ❌ | Nama produk baru |
| price | string | ❌ | Harga baru |
| description | string | ❌ | Deskripsi baru |
| composition | string | ❌ | Komposisi baru |
| image | file | ❌ | Gambar baru (akan replace yang lama) |
| video | file | ❌ | Video baru (akan replace yang lama) |

---

#### 🗑️ Delete Product
```
DELETE /api/product/:id
```
**Auth:** 🔒 Butuh Token (Bearer)

**Response:**
```json
{
  "status": "success",
  "message": "Produk deleted"
}
```

---

## 📝 Contoh Request & Response

### Login (menggunakan cURL)

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password":  "password123"}'
```

### Create Product (menggunakan cURL)

```bash
curl -X POST http://localhost:3001/api/product \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "slug=kopi-robusta" \
  -F "name=Kopi Robusta" \
  -F "price=35000" \
  -F "description=Kopi robusta pilihan" \
  -F "composition=100% Robusta" \
  -F "image=@/path/to/image.jpg" \
  -F "video=@/path/to/video. mp4"
```

### Menggunakan Postman/Thunder Client

1. **Login dulu** untuk dapat token
2. **Copy token** dari response
3. Untuk endpoint yang butuh auth, tambahkan header: 
   ```
   Authorization: Bearer <token_kamu>
   ```

---

## 🌐 Deployment

### Deploy ke Vercel

1. Install Vercel CLI
```bash
npm i -g vercel
```

2. Login ke Vercel
```bash
vercel login
```

3. Deploy
```bash
vercel --prod
```

4. Set Environment Variables di Vercel Dashboard: 
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `CLOUDINARY_URL`

### Konfigurasi vercel.json
File `vercel.json` sudah tersedia di repository untuk konfigurasi deployment.

---

## 🔐 Error Responses

| Status Code | Status | Keterangan |
|-------------|--------|------------|
| 400 | fail | Data tidak lengkap / validasi gagal |
| 401 | fail | Token tidak ada / login gagal |
| 403 | fail | Token invalid / expired |
| 404 | fail | Data tidak ditemukan |
| 500 | error | Server error |

**Contoh Error Response:**
```json
{
  "status": "fail",
  "message": "Token tidak ditemukan! Silakan login dulu."
}
```

---

## 📞 Kontak & Support

Jika ada pertanyaan atau issue, silakan buat [Issue](https://github.com/bayudani/API-AR-UMKM/issues) di repository ini.

---

## 📄 License

MIT License - Bebas digunakan dan dimodifikasi. 