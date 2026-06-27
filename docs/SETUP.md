# CyberGuard AI — Setup Guide

## Prerequisites

- **Node.js** 20+ and npm 10+
- **Python** 3.11+
- **Git**

## 1. Clone the Repository

```bash
git clone https://github.com/your-org/cyberguard-ai.git
cd cyberguard-ai
```

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Frontend will be available at: **http://localhost:3000**

### Environment Variables (Frontend)

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Backend API base URL |

## 3. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate        # macOS/Linux
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
nano .env                        # Fill in your values

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: **http://localhost:8000**
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Environment Variables (Backend)

| Variable | Required | Description |
|---|---|---|
| `SECRET_KEY` | ✅ | JWT signing key (min 32 chars) |
| `DATABASE_URL` | ✅ | SQLite or PostgreSQL URL |
| `GEMINI_API_KEY` | ✅ | Google Gemini API key |
| `FRONTEND_URL` | ✅ | Frontend URL for CORS |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | ❌ | JWT expiry (default: 60) |

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to `backend/.env` as `GEMINI_API_KEY`

## 4. Database Migration (PostgreSQL)

To switch from SQLite to PostgreSQL:

1. Install PostgreSQL and create a database:
```sql
CREATE DATABASE cyberguard;
CREATE USER cyberguard_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE cyberguard TO cyberguard_user;
```

2. Update `DATABASE_URL` in `.env`:
```env
DATABASE_URL=postgresql://cyberguard_user:yourpassword@localhost:5432/cyberguard
```

3. Restart the backend — SQLAlchemy will auto-create all tables.

## 5. Running Both Services Concurrently

Use two terminal tabs, or install `concurrently`:

```bash
# Tab 1 — Backend
cd backend && source venv/bin/activate && uvicorn app.main:app --reload

# Tab 2 — Frontend
cd frontend && npm run dev
```

## 6. Building for Production

```bash
# Frontend production build
cd frontend && npm run build && npm start

# Backend production
cd backend
gunicorn app.main:app -k uvicorn.workers.UvicornWorker -w 4 --bind 0.0.0.0:8000
```
