from pydantic import BaseModel
from typing import Optional, List
from app.schemas.wardrobe import WardrobeItemResponse

class StylistPiece(BaseModel):
    piece_type: str # Top Wear, Bottom Wear, Shoes, Watch, Accessories
    title: str
    category: str
    brand: Optional[str] = "StyleSense Select"
    price: Optional[str] = "₹2,499"
    color: str
    color_hex: Optional[str] = "#000000"
    image_url: Optional[str] = None
    detail: Optional[str] = None
    myntra_url: Optional[str] = None
    ajio_url: Optional[str] = None

class StylistGenerateRequest(BaseModel):
    occasion: Optional[str] = "Office"
    weather: Optional[str] = "Pleasant"
    prompt: Optional[str] = None
    gender: Optional[str] = None
    skin_tone: Optional[str] = None
    height_cm: Optional[int] = None
    body_shape: Optional[str] = None
    budget: Optional[str] = None
    favorite_colors: Optional[str] = None
    preferred_style: Optional[str] = None

    # Weather API Parameters
    temperature_c: Optional[float] = 24.0
    rain_mm: Optional[float] = 0.0
    humidity_pct: Optional[float] = 65.0
    location_name: Optional[str] = "Detected Location"

class StylistGenerateResponse(BaseModel):
    title: str
    description: str
    style_score: int
    occasion: str
    
    # 5 Categorized Pieces for ONE Outfit
    top_wear: StylistPiece
    bottom_wear: StylistPiece
    shoes: StylistPiece
    watch: StylistPiece
    accessories: StylistPiece

    reason_for_recommendation: str
    color_palette: List[str]
    ai_feedback: str
    items: Optional[List[WardrobeItemResponse]] = []

class StyleChatRequest(BaseModel):
    message: str
    context: Optional[str] = None

class StyleChatResponse(BaseModel):
    response: str
    suggestions: Optional[List[str]] = None
