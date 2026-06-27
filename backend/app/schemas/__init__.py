"""
CyberGuard AI — Pydantic Schemas
Request/response data validation and serialization models.
"""

from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
from app.models import UserRole, ScanType, ScanStatus, ThreatLevel


# ══════════════════════════════════════════════════════════════
# AUTH SCHEMAS
# ══════════════════════════════════════════════════════════════

class LoginRequest(BaseModel):
    """Payload for user login."""
    email: EmailStr
    password: str = Field(min_length=8)


class RegisterRequest(BaseModel):
    """Payload for user registration."""
    email: EmailStr
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(min_length=8, max_length=128)
    full_name: Optional[str] = None


class TokenResponse(BaseModel):
    """JWT token response returned after successful login."""
    access_token: str
    token_type: str = "bearer"
    expires_in: int                # seconds until expiry


class TokenData(BaseModel):
    """Data encoded inside a JWT token."""
    user_id: Optional[int] = None
    email: Optional[str] = None


# ══════════════════════════════════════════════════════════════
# USER SCHEMAS
# ══════════════════════════════════════════════════════════════

class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: Optional[str] = None
    role: UserRole = UserRole.ANALYST


class UserCreate(UserBase):
    password: str = Field(min_length=8)


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None


class UserResponse(UserBase):
    """Public-safe user representation (no password)."""
    id: int
    is_active: bool
    is_verified: bool
    avatar_url: Optional[str] = None
    created_at: datetime
    last_login: Optional[datetime] = None

    class Config:
        from_attributes = True


# ══════════════════════════════════════════════════════════════
# SCAN SCHEMAS
# ══════════════════════════════════════════════════════════════

class ScanRequest(BaseModel):
    """Request payload to initiate a scan."""
    target: str = Field(description="IP address, hostname, or URL to scan")
    scan_type: ScanType


class ScanResponse(BaseModel):
    """Scan result as returned by the API."""
    id: int
    scan_type: ScanType
    target: str
    status: ScanStatus
    threat_level: Optional[ThreatLevel] = None
    summary: Optional[str] = None
    vulnerabilities_count: int = 0
    open_ports_count: int = 0
    created_at: datetime
    completed_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ══════════════════════════════════════════════════════════════
# REPORT SCHEMAS
# ══════════════════════════════════════════════════════════════

class ReportCreate(BaseModel):
    title: str = Field(max_length=500)
    description: Optional[str] = None
    threat_level: ThreatLevel = ThreatLevel.INFO
    content: Optional[str] = None
    scan_id: Optional[int] = None


class ReportResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    threat_level: ThreatLevel
    is_published: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    author_id: int

    class Config:
        from_attributes = True


# ══════════════════════════════════════════════════════════════
# AI CHAT SCHEMAS
# ══════════════════════════════════════════════════════════════

class ChatMessage(BaseModel):
    """A single message in an AI conversation."""
    role: str = Field(pattern="^(user|assistant)$")
    content: str


class ChatRequest(BaseModel):
    """Request payload for the AI chat endpoint."""
    message: str = Field(min_length=1, max_length=4000)
    history: list[ChatMessage] = []


class ChatResponse(BaseModel):
    """AI response from Gemini."""
    reply: str
    model: str


# ══════════════════════════════════════════════════════════════
# COMMON SCHEMAS
# ══════════════════════════════════════════════════════════════

class MessageResponse(BaseModel):
    """Generic success message response."""
    message: str


class ErrorResponse(BaseModel):
    """Standard error response structure."""
    detail: str
    code: Optional[str] = None
