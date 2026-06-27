# CyberGuard AI

<div align="center">
  <h3>🛡️ Production-Quality Cybersecurity Platform</h3>
  <p>A modern SOC dashboard with AI-powered threat analysis</p>
</div>

---

## Overview

CyberGuard AI is a full-stack cybersecurity platform built for security operations teams. It provides a modern SOC-style dashboard, network/website scanning capabilities, AI-powered threat analysis using Google Gemini, and comprehensive security reporting.

## Architecture

```
CyberGuard AI/
├── frontend/          ← Next.js 15 + React + TypeScript + Tailwind + Framer Motion
├── backend/           ← FastAPI + SQLite/PostgreSQL + JWT Auth + Gemini AI
├── docs/              ← Documentation
└── assets/            ← Logos, icons, brand assets
```

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15.x | React framework with App Router |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Framer Motion | 11.x | Animations |
| Lucide React | Latest | Icon library |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| FastAPI | 0.115.x | High-performance Python API |
| SQLAlchemy | 2.x | ORM (SQLite/PostgreSQL) |
| Pydantic | 2.x | Data validation |
| python-jose | 3.x | JWT authentication |
| passlib | 1.7.x | Password hashing |
| Google Generative AI | 0.8.x | Gemini AI integration |

## Pages

| Route | Description |
|---|---|
| `/` | Landing page with hero section |
| `/login` | Authentication page |
| `/dashboard` | SOC overview with live metrics |
| `/network-scanner` | Network scanning UI (placeholder) |
| `/website-scanner` | Website scanning UI (placeholder) |
| `/ai-assistant` | AI-powered chat assistant |
| `/reports` | Security reports management |
| `/settings` | Account and system settings |

## Design System

**Color Palette:**
- Background: `#0a0a0f` (near black)
- Surface: `#111118` / `#1a1a2e` (dark glass)
- Neon Green: `#00FF41` (primary accent)
- Cyan: `#00D4FF` (secondary accent)
- Border: `rgba(255,255,255,0.1)` (glass effect)

**UI Patterns:**
- Glassmorphism cards with `backdrop-blur`
- Neon glow text effects
- Framer Motion stagger animations
- Responsive sidebar (collapsible desktop / drawer mobile)

## Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Fill in your values
uvicorn app.main:app --reload
```

## API Documentation

The FastAPI backend auto-generates interactive documentation:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

See [API.md](./API.md) for a detailed API reference.

## License

MIT License — See LICENSE for details.
