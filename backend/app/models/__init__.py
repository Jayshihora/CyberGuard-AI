"""
CyberGuard AI — SQLAlchemy ORM Models
Defines all database tables as Python classes.
"""

from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Text,
    ForeignKey,
    Enum as SAEnum,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from app.database import Base


# ── Enums ─────────────────────────────────────────────────────

class UserRole(str, enum.Enum):
    ADMIN = "admin"
    ANALYST = "analyst"
    VIEWER = "viewer"


class ScanType(str, enum.Enum):
    NETWORK = "network"
    WEBSITE = "website"


class ScanStatus(str, enum.Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"


class ThreatLevel(str, enum.Enum):
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"


# ── User Model ────────────────────────────────────────────────

class User(Base):
    """Represents an authenticated platform user."""

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    role = Column(SAEnum(UserRole), default=UserRole.ANALYST, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    is_verified = Column(Boolean, default=False, nullable=False)
    avatar_url = Column(String(500), nullable=True)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    last_login = Column(DateTime(timezone=True), nullable=True)

    # Relationships
    scans = relationship("ScanResult", back_populates="owner", lazy="dynamic")
    reports = relationship("Report", back_populates="author", lazy="dynamic")

    def __repr__(self) -> str:
        return f"<User id={self.id} email={self.email} role={self.role}>"


# ── Scan Result Model ─────────────────────────────────────────

class ScanResult(Base):
    """Stores the results of network or website scans."""

    __tablename__ = "scan_results"

    id = Column(Integer, primary_key=True, index=True)
    scan_type = Column(SAEnum(ScanType), nullable=False)
    target = Column(String(500), nullable=False)        # IP, domain, or URL
    status = Column(SAEnum(ScanStatus), default=ScanStatus.PENDING)
    threat_level = Column(SAEnum(ThreatLevel), nullable=True)
    summary = Column(Text, nullable=True)               # Short text summary
    raw_data = Column(Text, nullable=True)              # JSON string of full results
    vulnerabilities_count = Column(Integer, default=0)
    open_ports_count = Column(Integer, default=0)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)

    # Relationships
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    owner = relationship("User", back_populates="scans")

    def __repr__(self) -> str:
        return f"<ScanResult id={self.id} type={self.scan_type} target={self.target}>"


# ── Report Model ──────────────────────────────────────────────

class Report(Base):
    """Security reports generated from scan data or AI analysis."""

    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    description = Column(Text, nullable=True)
    threat_level = Column(SAEnum(ThreatLevel), default=ThreatLevel.INFO)
    content = Column(Text, nullable=True)               # Markdown report body
    is_published = Column(Boolean, default=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    author_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    author = relationship("User", back_populates="reports")

    # Optional link to a scan
    scan_id = Column(Integer, ForeignKey("scan_results.id"), nullable=True)

    def __repr__(self) -> str:
        return f"<Report id={self.id} title={self.title!r}>"
