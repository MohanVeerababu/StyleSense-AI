from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.stylist import StylistGenerateRequest, StylistGenerateResponse, StyleChatRequest, StyleChatResponse
from app.services.ai_stylist_service import AIStylistService
from app.models.user import User
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/stylist", tags=["AI Stylist"])

@router.post("/generate", response_model=StylistGenerateResponse)
def generate_outfit(
    req: StylistGenerateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return AIStylistService.generate_outfit(db, current_user, req)

@router.post("/chat", response_model=StyleChatResponse)
def chat_with_stylist(
    req: StyleChatRequest,
    current_user: User = Depends(get_current_user)
):
    return AIStylistService.chat_with_stylist(req)
