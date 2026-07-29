from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.outfit import Outfit
from app.models.wardrobe import WardrobeItem
from app.schemas.outfit import OutfitCreate, OutfitResponse
from app.schemas.wardrobe import WardrobeItemResponse
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/outfits", tags=["Outfits"])

@router.get("", response_model=List[OutfitResponse])
def get_saved_outfits(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    outfits = db.query(Outfit).filter(Outfit.user_id == current_user.id).order_by(Outfit.created_at.desc()).all()
    result = []
    
    for outfit in outfits:
        item_id_list = [int(i.strip()) for i in outfit.item_ids.split(",") if i.strip().isdigit()]
        items = db.query(WardrobeItem).filter(WardrobeItem.id.in_(item_id_list)).all() if item_id_list else []
        
        resp = OutfitResponse(
            id=outfit.id,
            user_id=outfit.user_id,
            title=outfit.title,
            description=outfit.description,
            occasion=outfit.occasion,
            season=outfit.season,
            style_score=outfit.style_score,
            top=outfit.top,
            bottom=outfit.bottom,
            shoes=outfit.shoes,
            accessories=outfit.accessories,
            item_ids=outfit.item_ids,
            is_favorite=outfit.is_favorite,
            ai_feedback=outfit.ai_feedback,
            created_at=outfit.created_at,
            items=[WardrobeItemResponse.from_orm(item) for item in items]
        )
        result.append(resp)
        
    return result

@router.post("", response_model=OutfitResponse, status_code=status.HTTP_201_CREATED)
def create_outfit(
    outfit_in: OutfitCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_outfit = Outfit(
        user_id=current_user.id,
        **outfit_in.dict()
    )
    db.add(db_outfit)
    db.commit()
    db.refresh(db_outfit)
    
    item_id_list = [int(i.strip()) for i in db_outfit.item_ids.split(",") if i.strip().isdigit()]
    items = db.query(WardrobeItem).filter(WardrobeItem.id.in_(item_id_list)).all() if item_id_list else []
    
    return OutfitResponse(
        id=db_outfit.id,
        user_id=db_outfit.user_id,
        title=db_outfit.title,
        description=db_outfit.description,
        occasion=db_outfit.occasion,
        season=db_outfit.season,
        style_score=db_outfit.style_score,
        top=db_outfit.top,
        bottom=db_outfit.bottom,
        shoes=db_outfit.shoes,
        accessories=db_outfit.accessories,
        item_ids=db_outfit.item_ids,
        is_favorite=db_outfit.is_favorite,
        ai_feedback=db_outfit.ai_feedback,
        created_at=db_outfit.created_at,
        items=[WardrobeItemResponse.from_orm(item) for item in items]
    )

@router.post("/{outfit_id}/favorite")
def toggle_favorite(
    outfit_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    outfit = db.query(Outfit).filter(Outfit.id == outfit_id, Outfit.user_id == current_user.id).first()
    if not outfit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Outfit not found")
        
    outfit.is_favorite = not outfit.is_favorite
    db.commit()
    return {"id": outfit.id, "is_favorite": outfit.is_favorite}

@router.delete("/{outfit_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_outfit(
    outfit_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    outfit = db.query(Outfit).filter(Outfit.id == outfit_id, Outfit.user_id == current_user.id).first()
    if not outfit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Outfit not found")
        
    db.delete(outfit)
    db.commit()
    return None
