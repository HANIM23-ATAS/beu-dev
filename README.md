<p align="center">
  <h1 align="center">📝 BEUBlog</h1>
  <p align="center">
    Modern, full-stack blog platformu — React, Express.js, MongoDB & Docker ile geliştirildi.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-5.0_beta-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-8.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

---

## 🚀 Proje Hakkında

**BEUBlog**, kullanıcıların blog yazıları oluşturup paylaşabildiği, kategorilere göre filtreleyebildiği ve zengin metin düzenleyici ile içerik üretebildiği modern bir blog platformudur. Karanlık/aydınlık tema desteği, JWT tabanlı kimlik doğrulama, görsel yükleme ve admin paneli gibi özellikler içerir.

## ✨ Özellikler

| Özellik | Açıklama |
|---|---|
| 🔐 **Kimlik Doğrulama** | JWT tabanlı kayıt, giriş ve yetkilendirme sistemi |
| 📝 **Zengin Metin Editörü** | React Quill ile gelişmiş içerik oluşturma |
| 🏷️ **Kategori Sistemi** | Yazıları kategorilere göre düzenleme ve filtreleme |
| 🖼️ **Görsel Yükleme** | Multer ile blog yazılarına görsel ekleme |
| 🌙 **Tema Desteği** | Karanlık / Aydınlık mod geçişi |
| 👮 **Admin Paneli** | Yazı, kategori ve kullanıcı yönetimi |
| ❤️ **Beğeni Sistemi** | Yazıları beğenme özelliği |
| 🔗 **SEO-Friendly URL'ler** | Slugify ile otomatik slug oluşturma |
| 🐳 **Docker Desteği** | Tek komutla tüm servisleri ayağa kaldırma |

## 🛠️ Teknoloji Yığını

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js 5 (beta)
- **Veritabanı:** MongoDB + Mongoose ODM
- **Auth:** JSON Web Token (JWT) + bcryptjs
- **Dosya Yükleme:** Multer
- **Diğer:** dotenv, cors, slugify

### Frontend
- **Kütüphane:** React 18
- **Build Aracı:** Vite 5
- **Stil:** Tailwind CSS 3.4
- **HTTP İstemci:** Axios
- **Routing:** React Router v6
- **Editör:** React Quill
- **İkonlar:** Lucide React
- **Tarih İşlemleri:** date-fns

### DevOps
- **Konteyner:** Docker & Docker Compose
- **Web Sunucu:** Nginx (frontend production)
- **Geliştirme:** Nodemon (hot-reload)

## 📁 Proje Yapısı

```
beublog/
├── backend/
│   ├── middleware/          # Auth middleware
│   ├── models/
│   │   ├── User.js          # Kullanıcı modeli
│   │   ├── Post.js          # Blog yazısı modeli
│   │   └── Category.js      # Kategori modeli
│   ├── routes/
│   │   ├── auth.js           # Kayıt, giriş, profil
│   │   ├── posts.js          # CRUD işlemleri
│   │   ├── categories.js     # Kategori yönetimi
│   │   └── upload.js         # Görsel yükleme
│   ├── uploads/              # Yüklenen görseller
│   ├── server.js             # Ana sunucu dosyası
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx    # Navigasyon çubuğu
│   │   │   ├── Footer.jsx    # Sayfa alt bilgisi
│   │   │   └── PostCard.jsx  # Blog kartı bileşeni
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Ana sayfa
│   │   │   ├── Login.jsx          # Giriş sayfası
│   │   │   ├── Register.jsx       # Kayıt sayfası
│   │   │   ├── PostDetail.jsx     # Yazı detay sayfası
│   │   │   ├── CreatePost.jsx     # Yeni yazı oluşturma
│   │   │   ├── EditPost.jsx       # Yazı düzenleme
│   │   │   ├── Dashboard.jsx      # Kullanıcı paneli
│   │   │   └── AdminCategories.jsx # Kategori yönetimi
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # Kimlik doğrulama state
│   │   │   └── ThemeContext.jsx   # Tema state yönetimi
│   │   ├── api.js             # Axios yapılandırması
│   │   ├── App.jsx            # Ana uygulama bileşeni
│   │   └── main.jsx           # Giriş noktası
│   ├── nginx.conf             # Nginx yapılandırması
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml         # Docker orkestrasyon
└── README.md
```

## ⚡ Hızlı Başlangıç

### Gereksinimler

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (yerel veya Atlas)
- [Docker](https://www.docker.com/) (opsiyonel)

### 🐳 Docker ile Çalıştırma (Önerilen)

Tüm servisleri tek komutla başlatın:

```bash
docker-compose up --build
```

| Servis | URL |
|---|---|
| Frontend | http://localhost |
| Backend API | http://localhost:5000 |
| MongoDB | localhost:27017 |

### 💻 Manuel Kurulum

#### 1. Projeyi klonlayın

```bash
git clone <repo-url>
cd beublog
```

#### 2. Backend kurulumu

```bash
cd backend
npm install
```

`.env` dosyasını düzenleyin:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogdb
JWT_SECRET=guclu-ve-gizli-bir-anahtar
```

Backend'i başlatın:

```bash
npm run dev
```

#### 3. Frontend kurulumu

```bash
cd frontend
npm install
npm run dev
```

Frontend varsayılan olarak **http://localhost:5173** adresinde çalışacaktır.

## 🔌 API Endpointleri

### Auth (`/api/auth`)
| Metod | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/api/auth/register` | Yeni kullanıcı kaydı |
| `POST` | `/api/auth/login` | Kullanıcı girişi |
| `GET` | `/api/auth/me` | Mevcut kullanıcı bilgisi |

### Posts (`/api/posts`)
| Metod | Endpoint | Açıklama |
|---|---|---|
| `GET` | `/api/posts` | Tüm yazıları listele |
| `GET` | `/api/posts/:slug` | Tek yazı getir |
| `POST` | `/api/posts` | Yeni yazı oluştur 🔒 |
| `PUT` | `/api/posts/:id` | Yazı güncelle 🔒 |
| `DELETE` | `/api/posts/:id` | Yazı sil 🔒 |

### Categories (`/api/categories`)
| Metod | Endpoint | Açıklama |
|---|---|---|
| `GET` | `/api/categories` | Tüm kategorileri listele |
| `POST` | `/api/categories` | Yeni kategori oluştur 🔒 |
| `DELETE` | `/api/categories/:id` | Kategori sil 🔒 |

### Upload (`/api/upload`)
| Metod | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/api/upload` | Görsel yükle 🔒 |

> 🔒 = Kimlik doğrulama gerektirir (JWT Bearer Token)

## 🗄️ Veritabanı Modelleri

### User
| Alan | Tip | Açıklama |
|---|---|---|
| `username` | String | Kullanıcı adı (benzersiz, 3-30 karakter) |
| `email` | String | E-posta (benzersiz) |
| `password` | String | Şifrelenmiş parola (min 6 karakter) |
| `role` | String | `user` veya `admin` |
| `avatar` | String | Profil görseli |

### Post
| Alan | Tip | Açıklama |
|---|---|---|
| `title` | String | Yazı başlığı (max 150 karakter) |
| `slug` | String | SEO-friendly URL (otomatik) |
| `content` | String | HTML içerik |
| `author` | ObjectId | Yazar referansı |
| `category` | ObjectId | Kategori referansı |
| `image` | String | Kapak görseli |
| `likes` | ObjectId[] | Beğenen kullanıcılar |
| `status` | String | `active` veya `suspended` |

### Category
| Alan | Tip | Açıklama |
|---|---|---|
| `name` | String | Kategori adı (benzersiz, max 50) |
| `slug` | String | URL-friendly isim (otomatik) |

## 🧰 Yardımcı Scriptler

| Script | Komut | Açıklama |
|---|---|---|
| Admin yapma | `node backend/make-admin.js` | Mevcut kullanıcıyı admin yetkisine yükselt |
| Slug Migration | `node backend/migrate-slugs.js` | Mevcut postlara slug oluştur |

## 📜 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

<p align="center">
  BEU 💙 ile geliştirildi
</p>

