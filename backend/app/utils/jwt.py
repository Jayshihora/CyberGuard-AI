"""
CyberGuard AI — JWT Utilities
Functions for creating and verifying JWT access tokens.
"""

from datetime import datetime, timedelta, timezone
from typing import Optional
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.config import settings
from app.schemas import TokenData

# OAuth2 scheme — points to the login endpoint
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Encode a JWT access token with an expiry claim.

    Args:
        data: Payload to encode (e.g. {"sub": user_id, "email": email})
        expires_delta: Custom lifetime. Defaults to settings value.

    Returns:
        Signed JWT string.
    """
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.access_token_expire_minutes)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)


def verify_token(token: str) -> TokenData:
    """
    Decode and validate a JWT token.

    Args:
        token: Raw JWT string from the Authorization header.

    Returns:
        TokenData with the decoded claims.

    Raises:
        HTTPException 401 if token is invalid or expired.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token, settings.secret_key, algorithms=[settings.algorithm]
        )
        user_id: Optional[int] = payload.get("sub")
        email: Optional[str] = payload.get("email")
        if user_id is None:
            raise credentials_exception
        return TokenData(user_id=int(user_id), email=email)
    except JWTError:
        raise credentials_exception


def get_current_user_token(token: str = Depends(oauth2_scheme)) -> TokenData:
    """FastAPI dependency: extract and validate token from request headers."""
    return verify_token(token)
