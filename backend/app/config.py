"""
CyberGuard AI — Application Configuration
Loads settings from environment variables / .env file using pydantic-settings.
"""

from pydantic_settings import BaseSettings
from pydantic import Field
from functools import lru_cache


class Settings(BaseSettings):
    """Central configuration for the CyberGuard AI backend."""

    # ── Application ──────────────────────────────────────────────
    app_name: str = Field(default="CyberGuard AI", env="APP_NAME")
    app_env: str = Field(default="development", env="APP_ENV")
    debug: bool = Field(default=True, env="DEBUG")

    # ── Security ─────────────────────────────────────────────────
    secret_key: str = Field(
        default="changeme-super-secret-key-min-32-characters",
        env="SECRET_KEY",
    )
    algorithm: str = Field(default="HS256", env="ALGORITHM")
    access_token_expire_minutes: int = Field(default=60, env="ACCESS_TOKEN_EXPIRE_MINUTES")

    # ── Database ─────────────────────────────────────────────────
    database_url: str = Field(
        default="sqlite:///./cyberguard.db",
        env="DATABASE_URL",
    )

    # ── Google Gemini ─────────────────────────────────────────────
    gemini_api_key: str = Field(default="", env="GEMINI_API_KEY")
    gemini_model: str = Field(default="gemini-1.5-pro", env="GEMINI_MODEL")

    # ── CORS ─────────────────────────────────────────────────────
    frontend_url: str = Field(default="http://localhost:3000", env="FRONTEND_URL")

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


@lru_cache()
def get_settings() -> Settings:
    """Return cached settings singleton."""
    return Settings()


# Convenience alias used across the app
settings = get_settings()
