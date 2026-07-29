from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class WardrobeItem(Base):
    __tablename__ = "wardrobe_items"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    title = Column(String, nullable=False)
    category = Column(String, nullable=False) # Tops, Bottoms, Outerwear, Shoes, Accessories
    subcategory = Column(String, nullable=True) # e.g. Blazer, Denim, Sneakers, Silk Blouse
    color = Column(String, nullable=False) # e.g. Neutral Cream, Obsidian Black, Warm Terracotta
    color_hex = Column(String, default="#000000")
    season = Column(String, default="All Seasons") # Spring, Summer, Autumn, Winter, All Seasons
    occasion = Column(String, default="Smart Casual") # Formal, Casual, Streetwear, Work, Party
    formality = Column(Integer, default=5) # 1-10 scale
    image_url = Column(String, nullable=True)
    tags = Column(String, nullable=True) # Comma separated list of tags

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="wardrobe_items")
