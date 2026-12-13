# VELORA — Secure User Authentication

A full-stack user authentication application built for **Prodigy Infotech — Task 01**, featuring an editorial minimalist interface paired with a FastAPI, SQLAlchemy, SQLite, bcrypt, and JWT authentication backend.

## Technology Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Motion for React, Lucide React, Axios, React Router
- **Backend:** Python, FastAPI, SQLAlchemy, SQLite, PyJWT, bcrypt

## Project Structure

```text
VELORA-TASK-01/
├── backend/
│   ├── app/
│   │   ├── config.py        # Environment settings and token configuration
│   │   ├── database.py      # SQLAlchemy engine & SQLite session management
│   │   ├── deps.py          # Bearer JWT verification dependency
│   │   ├── main.py          # FastAPI routes & automatic DB initialization
│   │   ├── models.py        # User ORM model
│   │   ├── schemas.py       # Pydantic validation & response schemas
│   │   └── security.py      # bcrypt password hashing & JWT helpers
│   ├── .env.example         # Sample environment configuration
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── assets/          # Architectural photography asset
│   │   ├── components/      # AuthLayout, BrandLogo, BotanicalAccents, PasswordStrength, Toast, ProtectedRoute
│   │   ├── context/         # AuthContext (JWT hydration & session lifecycle)
│   │   ├── pages/           # LoginPage, RegisterPage, DashboardPage
│   │   └── services/        # Axios client & API helpers
│   ├── .env.example
│   └── package.json
├── START_APP.bat            # One-click Windows launcher
├── STOP_APP.bat             # One-click Windows shutdown script
└── README.md
```

## Quick Start (Windows One-Click Launcher)

1. Ensure **Python 3.10+** and **Node.js LTS** are installed and added to `PATH`.
2. Double-click **`START_APP.bat`** in the project root.
   - Creates `backend\.env` from `.env.example` if missing.
   - Creates `backend\venv` and installs Python packages on first run.
   - Installs `frontend\node_modules` on first run.
   - Starts FastAPI (`http://127.0.0.1:8000`) and React (`http://localhost:5173`).
   - Automatically opens `http://localhost:5173` in your default browser.
3. Double-click **`STOP_APP.bat`** when finished to cleanly stop both servers.

## Manual Setup (Optional)

### Backend
```powershell
cd backend
copy .env.example .env
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### Frontend
```powershell
cd frontend
copy .env.example .env
npm.cmd install
npm.cmd run dev
```

## API Endpoints

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Register user, hash password with bcrypt, issue JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user (`remember_me` adjusts token TTL) |
| `GET` | `/api/auth/status` | Bearer JWT | Verify token validity, user details, and expiration |
| `POST` | `/api/auth/logout` | Bearer JWT | Acknowledge sign-out |
| `GET` | `/api/users/me` | Bearer JWT | Fetch authenticated user profile |
| `PATCH` | `/api/users/me` | Bearer JWT | Update authenticated user's full name |
| `POST` | `/api/users/me/password` | Bearer JWT | Verify current password and store new bcrypt hash |

## Demonstration Flow

1. **Unauthenticated Guard:** Opening `http://localhost:5173/dashboard` redirects to `/login`.
2. **Create Account:** Click **Create account**, enter full name, email, and a password meeting strength requirements, and submit.
3. **Duplicate Protection:** Attempting to register the same email again returns HTTP `409 Conflict` with a clear error message.
4. **Authenticated Dashboard:** Inspect live user details, account status (`Active`), role (`User`), member since date, update profile name in **Profile**, or inspect JWT diagnostics and update password in **Security**.
5. **Sign Out & Persistence:** Click **Sign out**, then restart the app via `STOP_APP.bat` and `START_APP.bat` and log back in — registered users persist in `backend/velora.db`.
