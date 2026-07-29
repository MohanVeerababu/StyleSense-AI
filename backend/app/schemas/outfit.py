from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from app.schemas.wardrobe import WardrobeItemResponse

class OutfitBase(BaseModel):
    title: str
    description: Optional[str] = None
    occasion: Optional[str] = "Casual"
    season: Optional[str] = "All Seasons"
    style_score: Optional[int] = 90
    top: Optional[str] = None
    bottom: Optional[str] = None
    shoes: Optional[str] = None
    accessories: Optional[str] = None
    item_ids: str
    is_favorite: Optional[bool] = False
    ai_feedback: Optional[str] = None

class OutfitCreate(OutfitBase):
    pass

class OutfitResponse(OutfitBase):
    id: int
    user_id: int
    created_at: datetime
    items: Optional[List[WardrobeItemResponse]] = []

    class Config:
        from_attributes = True
