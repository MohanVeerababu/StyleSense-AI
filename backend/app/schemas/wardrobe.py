from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class WardrobeItemBase(BaseModel):
    title: str
    category: str # Tops, Bottoms, Outerwear, Shoes, Accessories
    subcategory: Optional[str] = None
    color: str
    color_hex: Optional[str] = "#000000"
    season: Optional[str] = "All Seasons"
    occasion: Optional[str] = "Smart Casual"
    formality: Optional[int] = 5
    image_url: Optional[str] = None
    tags: Optional[str] = None

class WardrobeItemCreate(WardrobeItemBase):
    pass

class WardrobeItemUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    subcategory: Optional[str] = None
    color: Optional[str] = None
    color_hex: Optional[str] = None
    season: Optional[str] = None
    occasion: Optional[str] = None
    formality: Optional[int] = None
    image_url: Optional[str] = None
    tags: Optional[str] = None

class WardrobeItemResponse(WardrobeItemBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
