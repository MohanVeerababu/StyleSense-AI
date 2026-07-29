from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.schemas.wardrobe import WardrobeItemCreate, WardrobeItemResponse, WardrobeItemUpdate
from app.services.wardrobe_service import WardrobeService
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/wardrobe", tags=["Wardrobe"])

@router.get("", response_model=List[WardrobeItemResponse])
def get_wardrobe_items(
    category: Optional[str] = Query(None),
    occasion: Optional[str] = Query(None),
    season: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return WardrobeService.get_items(db, current_user.id, category=category, occasion=occasion, season=season)

@router.post("", response_model=WardrobeItemResponse, status_code=status.HTTP_201_CREATED)
def create_wardrobe_item(
    item_in: WardrobeItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return WardrobeService.create_item(db, current_user.id, item_in)

@router.put("/{item_id}", response_model=WardrobeItemResponse)
def update_wardrobe_item(
    item_id: int,
    item_in: WardrobeItemUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return WardrobeService.update_item(db, current_user.id, item_id, item_in)

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_wardrobe_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    WardrobeService.delete_item(db, current_user.id, item_id)
    return None
