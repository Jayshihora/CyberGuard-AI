"""CyberGuard AI — Routers package."""
from .auth import router as auth_router
from .users import router as users_router
from .scans import router as scans_router
from .reports import router as reports_router
from .ai import router as ai_router

__all__ = ["auth_router", "users_router", "scans_router", "reports_router", "ai_router"]
