from datetime import datetime, timedelta, timezone
from typing import Any, Dict

from jose import ExpiredSignatureError, JWTError, jwt

from app.core.config import settings


def create_access_token(data: Dict[str, Any]) -> str:
    """Create a signed JWT access token with expiration.

    Args:
        data: A dictionary containing required JWT claims. Must include
            "sub" for the user ID and "email" for the authenticated user.

    Returns:
        A signed JWT string.
    """
    if "sub" not in data or "email" not in data:
        raise ValueError("Token payload must include 'sub' and 'email'.")

    payload = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    payload["exp"] = expire

    token = jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return token


def decode_access_token(token: str) -> Dict[str, Any]:
    """Decode a JWT and return its payload without additional validation.

    Args:
        token: The JWT string to decode.

    Returns:
        The decoded payload claims.

    Raises:
        ExpiredSignatureError: When the token has expired.
        JWTError: When the token is invalid or missing required claims.
    """
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    except ExpiredSignatureError:
        raise
    except JWTError as exc:
        raise JWTError("Invalid token") from exc

    if "sub" not in payload or "email" not in payload:
        raise JWTError("Token payload missing required claims")

    return payload


def verify_access_token(token: str) -> Dict[str, Any]:
    """Verify the JWT token and return its decoded payload.

    This function validates the signature, expiration, and required claims.

    Args:
        token: The JWT string to verify.

    Returns:
        The decoded payload when the token is valid.

    Raises:
        ExpiredSignatureError: When the token has expired.
        JWTError: When the token cannot be verified.
    """
    return decode_access_token(token)
