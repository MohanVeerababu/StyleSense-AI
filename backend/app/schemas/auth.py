from datetime import datetime
from typing import Optional
import re
from pydantic import BaseModel, EmailStr, Field, field_validator
from app.schemas.user import UserResponse

class Token(BaseModel):
    access_token: str
    token_type: str

    model_config = {
        "from_attributes": True,
    }

class TokenData(BaseModel):
    user_id: Optional[str] = None

    model_config = {
        "from_attributes": True,
    }

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

    model_config = {
        "from_attributes": True,
    }

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

    model_config = {
        "from_attributes": True,
    }

class GoogleLoginRequest(BaseModel):
    id_token: str
    email: Optional[EmailStr] = None
    name: Optional[str] = None
    picture: Optional[str] = None

    model_config = {
        "from_attributes": True,
    }

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

    model_config = {
        "from_attributes": True,
    }

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

    model_config = {
        "from_attributes": True,
    }

class UserRegister(BaseModel):
    username: str = Field(
        ...,
        min_length=3,
        max_length=32,
        description="Unique username for the new user",
    )
    email: EmailStr
    password: str = Field(
        ...,
        min_length=8,
        max_length=128,
        description="Strong password containing letters, numbers, and symbols",
    )

    @field_validator("username")
    @classmethod
    def validate_username(cls, value: str) -> str:
        if not re.match(r"^[A-Za-z0-9_]+$", value):
            raise ValueError("Username may only contain letters, numbers, and underscores")
        return value

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if len(value) < 8:
            raise ValueError("Password must be at least 8 characters")
        if len(value) > 128:
            raise ValueError("Password must not exceed 128 characters")
        if not re.search(r"[A-Z]", value):
            raise ValueError("Password must contain at least one uppercase letter")
        if not re.search(r"[a-z]", value):
            raise ValueError("Password must contain at least one lowercase letter")
        if not re.search(r"\d", value):
            raise ValueError("Password must contain at least one digit")
        if not re.search(r"[!@#$%^&*()_+\-=[\]{};':\"\\|,.<>/?]", value):
            raise ValueError("Password must contain at least one symbol")
        return value

    model_config = {
        "from_attributes": True,
    }

class UserLogin(BaseModel):
    email: EmailStr
    password: str

    model_config = {
        "from_attributes": True,
    }
