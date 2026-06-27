"""
CyberGuard AI — Users Router
Protected endpoints for user profile management.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import UserResponse, UserUpdate, TokenData
from app.services import get_user_by_id
from app.utils import get_current_user_token

router = APIRouter(prefix="/users", tags=["Users"])


def _get_current_user(
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """Dependency: resolve current user from JWT token."""
    user = get_user_by_id(db, token_data.user_id)
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive.",
        )
    return user


@router.get(
    "/me",
    response_model=UserResponse,
    summary="Get current authenticated user profile",
)
def get_me(current_user=Depends(_get_current_user)):
    """Return the profile of the currently authenticated user."""
    return current_user


@router.patch(
    "/me",
    response_model=UserResponse,
    summary="Update current user profile",
)
def update_me(
    payload: UserUpdate,
    current_user=Depends(_get_current_user),
    db: Session = Depends(get_db),
):
    """Update the current user's full name or avatar URL."""
    if payload.full_name is not None:
        current_user.full_name = payload.full_name
    if payload.avatar_url is not None:
        current_user.avatar_url = payload.avatar_url
    db.commit()
    db.refresh(current_user)
    return current_user
