from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.wardrobe import WardrobeItem
from app.schemas.wardrobe import WardrobeItemCreate, WardrobeItemUpdate
from fastapi import HTTPException, status

class WardrobeService:
    @staticmethod
    def get_items(
        db: Session, 
        user_id: int, 
        category: Optional[str] = None, 
        occasion: Optional[str] = None,
        season: Optional[str] = None
    ) -> List[WardrobeItem]:
        query = db.query(WardrobeItem).filter(WardrobeItem.user_id == user_id)
        if category and category.lower() != "all":
            query = query.filter(WardrobeItem.category.ilike(f"%{category}%"))
        if occasion and occasion.lower() != "all":
            query = query.filter(WardrobeItem.occasion.ilike(f"%{occasion}%"))
        if season and season.lower() != "all":
            query = query.filter(WardrobeItem.season.ilike(f"%{season}%"))
        return query.order_by(WardrobeItem.created_at.desc()).all()

    @staticmethod
    def create_item(db: Session, user_id: int, item_in: WardrobeItemCreate) -> WardrobeItem:
        db_item = WardrobeItem(
            user_id=user_id,
            **item_in.dict()
        )
        db.add(db_item)
        db.commit()
        db.refresh(db_item)
        return db_item

    @staticmethod
    def update_item(db: Session, user_id: int, item_id: int, item_in: WardrobeItemUpdate) -> WardrobeItem:
        db_item = db.query(WardrobeItem).filter(
            WardrobeItem.id == item_id,
            WardrobeItem.user_id == user_id
        ).first()
        
        if not db_item:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Wardrobe item not found")

        update_data = item_in.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_item, field, value)

        db.commit()
        db.refresh(db_item)
        return db_item

    @staticmethod
    def delete_item(db: Session, user_id: int, item_id: int) -> bool:
        db_item = db.query(WardrobeItem).filter(
            WardrobeItem.id == item_id,
            WardrobeItem.user_id == user_id
        ).first()
        
        if not db_item:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Wardrobe item not found")

        db.delete(db_item)
        db.commit()
        return True

    @staticmethod
    def seed_demo_wardrobe(db: Session, user_id: int):
        """Seed a clean, aesthetic initial wardrobe if the user has 0 items."""
        count = db.query(WardrobeItem).filter(WardrobeItem.user_id == user_id).count()
        if count > 0:
            return

        demo_items = [
            {
                "title": "Structured Italian Wool Blazer",
                "category": "Outerwear",
                "subcategory": "Tailored Blazer",
                "color": "Obsidian Black",
                "color_hex": "#111827",
                "season": "Autumn",
                "occasion": "Work",
                "formality": 9,
                "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
                "tags": "Luxury, Minimalist, Tailored"
            },
            {
                "title": "Silk Cashmere Knit Sweater",
                "category": "Tops",
                "subcategory": "Knitwear",
                "color": "Oatmeal Cream",
                "color_hex": "#E5E0D8",
                "season": "Winter",
                "occasion": "Smart Casual",
                "formality": 7,
                "image_url": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80",
                "tags": "Cozy, Soft, Warm"
            },
            {
                "title": "High-Waisted Wide Leg Trousers",
                "category": "Bottoms",
                "subcategory": "Tailored Trousers",
                "color": "Charcoal Grey",
                "color_hex": "#374151",
                "season": "All Seasons",
                "occasion": "Work",
                "formality": 8,
                "image_url": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                "tags": "Wide Leg, Chic, Elegant"
            },
            {
                "title": "Organic Cotton Poplin Shirt",
                "category": "Tops",
                "subcategory": "Button Down",
                "color": "Crisp White",
                "color_hex": "#FFFFFF",
                "season": "All Seasons",
                "occasion": "Smart Casual",
                "formality": 6,
                "image_url": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80",
                "tags": "Essential, Clean, Versatile"
            },
            {
                "title": "Handcrafted Leather Chelsea Boots",
                "category": "Shoes",
                "subcategory": "Ankle Boots",
                "color": "Espresso Brown",
                "color_hex": "#4A2E2B",
                "season": "Autumn",
                "occasion": "Smart Casual",
                "formality": 7,
                "image_url": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                "tags": "Leather, Durable, Versatile"
            },
            {
                "title": "Vintage Japanese Selvedge Denim",
                "category": "Bottoms",
                "subcategory": "Jeans",
                "color": "Raw Indigo",
                "color_hex": "#1E293B",
                "season": "All Seasons",
                "occasion": "Casual",
                "formality": 4,
                "image_url": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80",
                "tags": "Denim, Casual, Timeless"
            },
            {
                "title": "Minimalist Gold Plated Pendant Necklace",
                "category": "Accessories",
                "subcategory": "Jewelry",
                "color": "Warm Gold",
                "color_hex": "#D4AF37",
                "season": "All Seasons",
                "occasion": "Party",
                "formality": 7,
                "image_url": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
                "tags": "Gold, Jewelry, Statement"
            },
            {
                "title": "Minimalist White Leather Sneakers",
                "category": "Shoes",
                "subcategory": "Sneakers",
                "color": "Optic White",
                "color_hex": "#F9FAFB",
                "season": "Spring",
                "occasion": "Casual",
                "formality": 4,
                "image_url": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80",
                "tags": "Sneakers, Clean, Modern"
            }
        ]

        for item_data in demo_items:
            db.add(WardrobeItem(user_id=user_id, **item_data))
        db.commit()
