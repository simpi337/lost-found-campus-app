# 🔍 Lost & Found Campus App

A full-stack web application for college campuses to report, search, and claim lost & found items.

---

## ✨ Features

- **Report Lost/Found Items** — Upload photos, add location & description
- **Smart Search & Filters** — Filter by status, category, or keyword
- **Claim System** — Submit ownership proof; reporter approves/rejects
- **Real-time Notifications** — Get notified on new claims and decisions
- **JWT Auth** — Secure login with college ID verification
- **Admin Panel** — Manage all items and users

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Redux Toolkit, React Router v6, Vite |
| Backend | FastAPI (Python), SQLAlchemy ORM, Alembic |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Auth | JWT (python-jose + bcrypt) |
| Deploy | Docker + Nginx |

---

## 🚀 Quick Start

### Option 1 — Docker (Recommended)
```bash
cd infrastructure/docker
docker-compose up --build
```
Visit: http://localhost:5173

### Option 2 — Manual

**1. Setup**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

**2. Start services (DB + Redis)**
```bash
docker-compose -f infrastructure/docker/docker-compose.yml up -d postgres redis
```

**3. Run DB migrations**
```bash
cd backend
source venv/bin/activate
alembic upgrade head
```

**4. Start backend**
```bash
uvicorn src.main:app --reload
# → http://localhost:8000
# → http://localhost:8000/docs  (Swagger UI)
```

**5. Start frontend**
```bash
cd frontend
npm run dev
# → http://localhost:5173
```

---

## 📁 Project Structure

```
lost-found-campus-app/
├── backend/          # FastAPI app
│   ├── src/
│   │   ├── api/      # Routes & endpoints
│   │   ├── core/     # Config, JWT, security
│   │   ├── db/       # Models, sessions, repos
│   │   ├── schemas/  # Pydantic models
│   │   └── services/ # Business logic
│   └── requirements.txt
│
├── frontend/         # React app
│   └── src/
│       ├── features/ # auth, items, claims, notifications
│       ├── shared/   # Navbar, Loader, global styles
│       ├── services/ # API client (axios)
│       └── app/      # Store, routes
│
├── database/         # SQL init & seed files
├── infrastructure/   # Docker, Nginx configs
└── scripts/          # Setup & start helpers
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login & get JWT |
| GET | `/api/v1/items` | List items (with filters) |
| POST | `/api/v1/items` | Report new item |
| GET | `/api/v1/items/{id}` | Item details |
| PUT | `/api/v1/items/{id}` | Update item |
| DELETE | `/api/v1/items/{id}` | Delete item |
| POST | `/api/v1/items/{id}/images` | Upload photo |
| POST | `/api/v1/claims` | Submit claim |
| GET | `/api/v1/claims/my` | My claims |
| PUT | `/api/v1/claims/{id}/approve` | Approve claim |
| PUT | `/api/v1/claims/{id}/reject` | Reject claim |
| GET | `/api/v1/notifications` | My notifications |
| PUT | `/api/v1/notifications/read-all` | Mark all read |

Full interactive docs: **http://localhost:8000/docs**

---

## 🔐 Environment Variables

Copy `backend/.env` and update:

```env
SECRET_KEY=your-super-secret-key
DATABASE_URL=postgresql://user:pass@localhost:5432/lostfound_db
REDIS_URL=redis://localhost:6379
SMTP_USER=your@email.com
SMTP_PASSWORD=your-app-password
```

---

## 🧪 Default Test Credentials (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@college.edu | password123 |
| Student | rahul@college.edu | password123 |
| Student | priya@college.edu | password123 |

---

Made with ❤️ for campus communities
