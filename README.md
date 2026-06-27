# CyberGuard AI 🛡️

> A production-quality cybersecurity platform with AI-powered threat analysis, network scanning, and SOC dashboards.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com)

---

## 🚀 Quick Start

```bash
# Clone and enter the project
cd "CyberGuard AI"

# ── Frontend ──────────────────────────────────────────────────
cd frontend
npm install
npm run dev        # → http://localhost:3000

# ── Backend ───────────────────────────────────────────────────
cd ../backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Fill in SECRET_KEY + GEMINI_API_KEY
uvicorn app.main:app --reload   # → http://localhost:8000
```

## 📁 Project Structure

```
CyberGuard AI/
├── frontend/                    ← Next.js 15 + React + TypeScript
│   ├── app/                     ← App Router pages & layouts
│   │   ├── page.tsx             ← Home (landing page)
│   │   ├── login/               ← Authentication page
│   │   ├── dashboard/           ← SOC overview dashboard
│   │   ├── network-scanner/     ← Network scan UI
│   │   ├── website-scanner/     ← Website scan UI
│   │   ├── ai-assistant/        ← Gemini AI chat
│   │   ├── reports/             ← Security reports
│   │   └── settings/            ← Platform settings
│   ├── components/
│   │   ├── layout/              ← Sidebar, TopNav, DashboardLayout
│   │   └── ui/                  ← GlassCard, Button, Badge, StatCard…
│   ├── lib/                     ← Utilities (cn, formatNumber, etc.)
│   └── types/                   ← Shared TypeScript types
│
├── backend/                     ← FastAPI + SQLAlchemy
│   └── app/
│       ├── main.py              ← FastAPI app entry point
│       ├── config.py            ← Settings (env vars)
│       ├── database.py          ← SQLAlchemy engine
│       ├── models/              ← ORM models (User, ScanResult, Report)
│       ├── schemas/             ← Pydantic request/response schemas
│       ├── routers/             ← auth, users, scans, reports, ai
│       ├── services/            ← auth_service, gemini_service
│       └── utils/               ← JWT, password hashing
│
├── docs/                        ← Documentation
│   ├── README.md                ← Architecture overview
│   ├── API.md                   ← API reference
│   └── SETUP.md                 ← Dev setup guide
│
└── assets/                      ← Logos, icons, brand assets
```

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Neon Green | `#00FF41` | Primary accent, active states |
| Cyan | `#00D4FF` | Secondary accent, links |
| BG Base | `#0a0a0f` | Page backgrounds |
| BG Surface | `#111118` | Cards, sidebar |
| Glass Border | `rgba(255,255,255,0.08)` | Card borders |

## 📚 Documentation

- [Setup Guide](./docs/SETUP.md)
- [API Reference](./docs/API.md)
- [Architecture Overview](./docs/README.md)

## 🔧 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React, TypeScript, Tailwind CSS v4, Framer Motion |
| Backend | FastAPI, SQLAlchemy, Pydantic v2, python-jose |
| Database | SQLite (dev) → PostgreSQL (prod) |
| Auth | JWT Bearer tokens |
| AI | Google Gemini 1.5 Pro |

## 📄 License

MIT License
