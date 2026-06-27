"""
CyberGuard AI — FastAPI Application Entry Point
Configures the app, middleware, CORS, and registers all routers.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager

from app.config import settings
from app.database import create_tables
from app.routers import (
    auth_router,
    users_router,
    scans_router,
    reports_router,
    ai_router,
)


# ── Lifespan: runs on startup & shutdown ──────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize the database on startup."""
    create_tables()
    print(f"✅ CyberGuard AI backend running in [{settings.app_env}] mode")
    yield
    print("👋 CyberGuard AI backend shutting down")


# ── Application Factory ───────────────────────────────────────
app = FastAPI(
    title="CyberGuard AI API",
    description=(
        "Production-quality cybersecurity platform API. "
        "Provides authentication, network/website scanning stubs, "
        "AI-powered threat analysis, and security report management."
    ),
    version="1.0.0",
    docs_url="/docs",        # Swagger UI
    redoc_url="/redoc",      # ReDoc UI
    lifespan=lifespan,
)

# ── CORS Middleware ───────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register Routers ──────────────────────────────────────────
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(scans_router)
app.include_router(reports_router)
app.include_router(ai_router)


# ── Health Check ──────────────────────────────────────────────
@app.get("/", tags=["Health"], summary="API health check")
def health_check():
    """Returns API status and version info."""
    return JSONResponse(
        content={
            "status": "online",
            "app": settings.app_name,
            "version": "1.0.0",
            "environment": settings.app_env,
        }
    )
