"""
CyberGuard AI — Authentication Service
Business logic for user registration and login.
"""

from datetime import datetime, timezone
from typing import Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models import User
from app.schemas import RegisterRequest, TokenResponse
from app.utils import hash_password, verify_password, create_access_token
from app.config import settings


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    """Fetch a user record by email address."""
    return db.query(User).filter(User.email == email).first()


def get_user_by_id(db: Session, user_id: int) -> Optional[User]:
    """Fetch a user record by primary key."""
    return db.query(User).filter(User.id == user_id).first()


def create_user(db: Session, payload: RegisterRequest) -> User:
    """
    Register a new user account.

    Raises:
        HTTPException 400 if email is already registered.
    """
    # Check for duplicate email
    if get_user_by_email(db, payload.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists.",
        )

    # Check for duplicate username
    existing_username = db.query(User).filter(User.username == payload.username).first()
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This username is already taken.",
        )

    user = User(
        email=payload.email,
        username=payload.username,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str) -> TokenResponse:
    """
    Validate credentials and issue a JWT token.

    Raises:
        HTTPException 401 if credentials are invalid.
        HTTPException 403 if account is deactivated.
    """
    user = get_user_by_email(db, email)

    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated.",
        )

    # Update last login timestamp
    user.last_login = datetime.now(timezone.utc)
    db.commit()

    # Issue JWT
    token = create_access_token(
        data={"sub": str(user.id), "email": user.email}
    )
    return TokenResponse(
        access_token=token,
        expires_in=settings.access_token_expire_minutes * 60,
    )
