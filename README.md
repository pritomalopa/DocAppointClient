# 🏥 DocAppoint – Doctor Appointment Manager

**Live Site:** https://your-docappoint.vercel.app

> A full-stack doctor appointment booking platform built with React, Firebase, Node.js, and MongoDB.

---

## ✨ Key Features

- 🔐 **Secure Firebase Authentication** — Email/password and Google login with JWT-based API authorization
- 🩺 **Browse & Search Doctors** — Filter by specialty, sort by rating or fee, search by name/hospital in real time
- 📅 **Appointment Booking** — Book appointments with any doctor via a clean modal form; data saved to MongoDB
- 📋 **Personal Dashboard** — View, update, and delete your own bookings with instant UI feedback (no reload)
- 🌟 **Doctor Reviews** — Leave ratings and reviews for doctors after your appointment
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop with a modern, clean UI
- 🎨 **Modern Design** — Swiper.js sliders, smooth animations, toast notifications, consistent design system

---

## 🛠 Tech Stack

| Layer     | Technology |
|-----------|-----------|
| Frontend  | React 18, Vite, TailwindCSS, React Router v6 |
| Auth      | Firebase (Email/Password + Google OAuth) |
| Backend   | Node.js, Express.js |
| Database  | MongoDB Atlas |
| API Auth  | JSON Web Tokens (JWT) |
| Deploy    | Vercel (frontend + backend) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Firebase project

### 1. Clone and install

```bash
# Client
cd client && npm install

# Server
cd server && npm install
```

### 2. Environment Variables

**Client** — create `client/.env`:
```
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

**Server** — create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_super_secret_key
ALLOWED_ORIGINS=http://localhost:5173
```

### 3. Run locally

```bash
# Server (port 5000)
cd server && npm run dev

# Client (port 5173)
cd client && npm run dev
```

---

## 📁 Project Structure

```
docappoint/
├── client/          # React SPA
│   ├── src/
│   │   ├── components/  # Navbar, Footer, DoctorCard, BookingModal...
│   │   ├── context/     # AuthContext (Firebase + JWT)
│   │   ├── hooks/       # useAxiosSecure
│   │   ├── pages/       # Home, AllAppointments, DoctorDetails, Dashboard...
│   │   └── routes/      # PrivateRoute
│   └── vercel.json      # SPA rewrite rules
│
└── server/          # Express API
    ├── index.js     # All routes: /api/doctors, /api/appointments, /api/users, /api/reviews
    └── vercel.json  # Node serverless config
```

---

## 🔐 Authentication Flow

1. User registers or logs in via Firebase (email/password or Google)
2. Frontend calls `POST /api/users` to upsert user in MongoDB
3. Frontend calls `POST /api/jwt` to get a signed JWT token
4. JWT stored in `localStorage` and sent as `Authorization: Bearer <token>` on every private API call
5. Backend verifies token on all protected routes

---

Made with ❤️ for Bangladesh's healthcare community
