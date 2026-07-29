from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.auth import LoginResponse, UserLogin, UserRegister, UserResponse
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    responses={
        status.HTTP_201_CREATED: {"description": "User registered successfully."},
        status.HTTP_400_BAD_REQUEST: {"description": "Email or username already exists."},
        status.HTTP_500_INTERNAL_SERVER_ERROR: {"description": "Database error while creating user."},
    },
)
def register_user(user_in: UserRegister, db: Session = Depends(get_db)) -> UserResponse:
    """Register a new application user."""
    try:
        return AuthService.register_user(db, user_in)
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to complete registration.",
        ) from exc


@router.post(
    "/login",
    response_model=LoginResponse,
    responses={
        status.HTTP_200_OK: {"description": "User authenticated successfully."},
        status.HTTP_401_UNAUTHORIZED: {"description": "Invalid email or password."},
    },
)
def login_user(login_data: UserLogin, db: Session = Depends(get_db)) -> dict:
    """Authenticate a user and return a JWT access token."""
    try:
        return AuthService.login_user(db, login_data)
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to complete login.",
        ) from exc
