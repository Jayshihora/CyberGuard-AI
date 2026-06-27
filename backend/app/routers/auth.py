"""
CyberGuard AI — Authentication Router
Handles user registration and login endpoints.
"""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import RegisterRequest, LoginRequest, TokenResponse, UserResponse, MessageResponse
from app.services import authenticate_user, create_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user account",
)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    """Create a new user account and return the user profile."""
    user = create_user(db, payload)
    return user


@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Login and receive a JWT access token",
)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    """Authenticate with email/password and receive a JWT bearer token."""
    return authenticate_user(db, payload.email, payload.password)


@router.post(
    "/logout",
    response_model=MessageResponse,
    summary="Logout (client-side token invalidation)",
)
def logout():
    """
    Logout endpoint. Since JWTs are stateless, actual invalidation
    must be handled client-side by deleting the stored token.
    In production, implement a token blacklist or short-lived tokens.
    """
    return MessageResponse(message="Successfully logged out.")
