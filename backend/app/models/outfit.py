from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Outfit(Base):
    __tablename__ = "outfits"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    occasion = Column(String, default="Casual")
    season = Column(String, default="All Seasons")
    style_score = Column(Integer, default=90) # 1-100 style harmony rating
    top = Column(String, nullable=True)
    bottom = Column(String, nullable=True)
    shoes = Column(String, nullable=True)
    accessories = Column(String, nullable=True)
    item_ids = Column(String, nullable=False) # JSON or comma separated item IDs e.g. "1,4,7"
    is_favorite = Column(Boolean, default=False)
    ai_feedback = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="outfits")
