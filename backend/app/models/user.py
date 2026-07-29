from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"

    # Primary key for the user account.
    # Integer is used for compatibility with the existing foreign-key relationships
    # in wardrobe and outfit models. UUID can be adopted later if all FK targets
    # and token handling are updated accordingly.
    id = Column(Integer, primary_key=True, index=True)

    # Unique username identifier for the user.
    # This can be displayed in the UI and used for user-friendly lookups.
    username = Column(String, unique=True, index=True, nullable=False)

    # Unique email used for login and account recovery.
    email = Column(String, unique=True, index=True, nullable=False)

    # Secure password hash stored instead of plain text.
    hashed_password = Column(String, nullable=False)

    # Optional flag to deactivate or disable an account without deleting it.
    is_active = Column(Boolean, default=True)

    # Optional profile values used across the StyleSense experience.
    full_name = Column(String, nullable=True)
    avatar_url = Column(String, nullable=True)

    # Style execution status and preference data.
    is_profile_completed = Column(Boolean, default=False)
    preferred_style = Column(String, default="Casual Minimalist")
    body_shape = Column(String, default="Hourglass")
    color_palette = Column(String, default="Neutral Warm")
    dark_mode = Column(Boolean, default=True)

    # Password reset support fields.
    reset_token = Column(String, nullable=True)
    reset_token_expires = Column(DateTime, nullable=True)

    # Timestamps for audit and synchronization.
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship backrefs for wardrobe items and outfits owned by the user.
    wardrobe_items = relationship("WardrobeItem", back_populates="user", cascade="all, delete-orphan")
    outfits = relationship("Outfit", back_populates="user", cascade="all, delete-orphan")
