from pydantic import BaseModel, EmailStr, validator
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    
    # Physical Attributes
    age: Optional[int] = None
    gender: Optional[str] = None
    height_cm: Optional[int] = None
    weight_kg: Optional[int] = None
    skin_tone: Optional[str] = None
    shirt_size: Optional[str] = None
    pant_size: Optional[str] = None
    shoe_size: Optional[str] = None
    budget: Optional[str] = None

    # Multi-Select & Single-Select Preferences
    style_preferences: Optional[str] = None
    favorite_colors: Optional[str] = None
    preferred_occasions: Optional[str] = None
    selected_occasion: Optional[str] = None

    # Style Preferences
    preferred_style: Optional[str] = "Casual Minimalist"
    body_shape: Optional[str] = "Hourglass"
    color_palette: Optional[str] = "Neutral Warm"
    dark_mode: Optional[bool] = True
    is_profile_completed: Optional[bool] = False

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    height_cm: Optional[int] = None
    weight_kg: Optional[int] = None
    skin_tone: Optional[str] = None
    shirt_size: Optional[str] = None
    pant_size: Optional[str] = None
    shoe_size: Optional[str] = None
    budget: Optional[str] = None

    style_preferences: Optional[str] = None
    favorite_colors: Optional[str] = None
    preferred_occasions: Optional[str] = None
    selected_occasion: Optional[str] = None

    preferred_style: Optional[str] = None
    body_shape: Optional[str] = None
    color_palette: Optional[str] = None
    dark_mode: Optional[bool] = None
    is_profile_completed: Optional[bool] = None

    @validator('age')
    def validate_age(cls, v):
        if v is not None and (v < 13 or v > 120):
            raise ValueError('Age must be between 13 and 120')
        return v

    @validator('height_cm')
    def validate_height(cls, v):
        if v is not None and (v < 100 or v > 250):
            raise ValueError('Height must be between 100 cm and 250 cm')
        return v

    @validator('weight_kg')
    def validate_weight(cls, v):
        if v is not None and (v < 30 or v > 300):
            raise ValueError('Weight must be between 30 kg and 300 kg')
        return v

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_profile_completed: bool
    created_at: datetime

    class Config:
        from_attributes = True
