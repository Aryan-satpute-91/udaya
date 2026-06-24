# सूर्योदय ग्राम विकास पोर्टल 🌾

A full-stack MERN application for the Suryodaya Village Development Portal.

## Project Structure

```
udaya/
├── frontend/   # React + Vite + TailwindCSS
└── backend/    # Express + MongoDB Atlas
```

---

## Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier works)
- npm

---

## 🚀 Getting Started

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Edit `backend/.env` and add your **MongoDB Atlas URI** and **Admin Secret Key**:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/suryodaya?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5173
ADMIN_SECRET_KEY=your_super_secret_key_here
```

### 2. Seed the Database (optional but recommended)

```bash
cd backend
npm run seed
```

This inserts 6 news articles, 9 gallery images, and 6 village stats into MongoDB.

### 3. Start Backend

```bash
cd backend
npm run dev
```

Backend runs at: **http://localhost:5000**

---

### 4. Setup Frontend

```bash
cd frontend
npm install
```

The `frontend/.env` is pre-configured:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | — | Health check |
| GET | `/api/news` | Public | Get paginated news |
| GET | `/api/news/:id` | Public | Get news article |
| POST | `/api/news` | Admin | Create article |
| PUT | `/api/news/:id` | Admin | Update article |
| DELETE | `/api/news/:id` | Admin | Delete article |
| GET | `/api/gallery` | Public | Get gallery images |
| POST | `/api/gallery` | Admin | Add image |
| DELETE | `/api/gallery/:id` | Admin | Delete image |
| POST | `/api/contact` | Public | Submit contact form |
| GET | `/api/contact` | Admin | View submissions |
| PATCH | `/api/contact/:id/read` | Admin | Mark as read |
| GET | `/api/stats` | Public | Get village statistics |
| PUT | `/api/stats/:key` | Admin | Update a stat |

### Admin Authentication

Send the header `x-admin-key: <your_ADMIN_SECRET_KEY>` with admin requests.

---

## 🌐 Pages

| Route | Page |
|-------|------|
| `/` | होम (Home) |
| `/gram` | ग्राम (About Village) |
| `/shiksha` | शिक्षा (Education) |
| `/krishi` | कृषि (Agriculture) |
| `/vikas` | विकास (Development) |
| `/samachar` | समाचार (News) |
| `/gallery` | गैलरी (Gallery) |
| `/sampark` | संपर्क (Contact) |

---

## 🔧 Tech Stack

**Frontend:** React 18, Vite, React Router v6, Axios, Lucide React, TailwindCSS  
**Backend:** Node.js, Express.js, Mongoose, MongoDB Atlas, Morgan, CORS  
