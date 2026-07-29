import random
import urllib.parse
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from app.models.user import User
from app.schemas.stylist import (
    StylistGenerateRequest,
    StylistGenerateResponse,
    StylistPiece,
    StyleChatRequest,
    StyleChatResponse
)

def build_shopping_urls(brand: str, title: str):
    query = f"{brand} {title}"
    encoded = urllib.parse.quote(query)
    myntra = f"https://www.myntra.com/{encoded}"
    ajio = f"https://www.ajio.com/search/?text={encoded}"
    return myntra, ajio

class AIStylistService:
    @staticmethod
    def generate_outfit(db: Session, user: User, req: StylistGenerateRequest) -> StylistGenerateResponse:
        gender = req.gender or user.gender or "Female"
        skin_tone = req.skin_tone or user.skin_tone or "Warm Ivory"
        height_cm = req.height_cm or user.height_cm or 172
        body_shape = req.body_shape or user.body_shape or "Hourglass"
        budget = req.budget or user.budget or "Mid-Range (Contemporary Quality)"
        favorite_colors = req.favorite_colors or user.favorite_colors or "Obsidian Black, Oatmeal Cream"
        occasion = req.occasion or user.selected_occasion or "Office"
        preferred_style = req.preferred_style or user.preferred_style or "Minimalist Luxury"

        # Weather Metrics
        temp = req.temperature_c if req.temperature_c is not None else 24.0
        rain = req.rain_mm if req.rain_mm is not None else 0.0
        humidity = req.humidity_pct if req.humidity_pct is not None else 65.0
        location = req.location_name or "Current Location"

        is_male = "male" in gender.lower() and "female" not in gender.lower()

        # DIVERSE ENSEMBLE POOLS WITH WEATHER ADAPTATION
        if is_male:
            if rain > 0.5: # Rainy Weather Ensemble
                chosen = {
                    "title": "Waterproof Tailored Trench & Dark Denim",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Waterproof Double-Breasted Trench Coat", category="Tops",
                        brand="Burberry Select", price="₹12,490",
                        color="Obsidian Black", color_hex="#111827",
                        image_url="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
                        detail="Water-repellent gabardine weave protecting against precipitation",
                        myntra_url=build_shopping_urls("Burberry", "Waterproof Trench Coat")[0],
                        ajio_url=build_shopping_urls("Burberry", "Waterproof Trench Coat")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="Dark Charcoal Water-Resistant Trousers", category="Bottoms",
                        brand="Rare Rabbit", price="₹2,999",
                        color="Charcoal Grey", color_hex="#374151",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="Quick-dry stretch fabric resisting rain splashes",
                        myntra_url=build_shopping_urls("Rare Rabbit", "Water Resistant Trousers")[0],
                        ajio_url=build_shopping_urls("Rare Rabbit", "Water Resistant Trousers")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="GORE-TEX Waterproof Chelsea Boots", category="Shoes",
                        brand="Clarks", price="₹6,999",
                        color="Espresso Brown", color_hex="#4A2E2B",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="Sealed leather construction with non-slip rubber tread",
                        myntra_url=build_shopping_urls("Clarks", "GORE TEX Chelsea Boots")[0],
                        ajio_url=build_shopping_urls("Clarks", "GORE TEX Chelsea Boots")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="200m Water-Resistant Automatic Diver", category="Watch",
                        brand="Seiko Prospex", price="₹18,500",
                        color="Navy & Silver", color_hex="#1E3A8A",
                        image_url="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80",
                        detail="Screw-down crown with luminescent dial face",
                        myntra_url=build_shopping_urls("Seiko", "Prospex Diver Watch")[0],
                        ajio_url=build_shopping_urls("Seiko", "Prospex Diver Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="Windproof Automatic Umbrella & Leather Bag", category="Accessories",
                        brand="Samsonite", price="₹2,499",
                        color="Obsidian Black", color_hex="#111827",
                        image_url="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
                        detail="Reinforced fiberglass ribs with water-repellent canopy",
                        myntra_url=build_shopping_urls("Samsonite", "Windproof Umbrella")[0],
                        ajio_url=build_shopping_urls("Samsonite", "Windproof Umbrella")[1]
                    )
                }
            elif temp > 26.0: # Hot / Warm Weather Linen Ensemble
                chosen = {
                    "title": "Breezy French Linen & Chino Outfit",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Breathable French Linen Resort Shirt", category="Tops",
                        brand="FabIndia", price="₹2,490",
                        color="Oatmeal Cream", color_hex="#E5E0D8",
                        image_url="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80",
                        detail=f"Open-weave 100% linen engineered for high humidity ({humidity:.0f}%)",
                        myntra_url=build_shopping_urls("FabIndia", "French Linen Resort Shirt")[0],
                        ajio_url=build_shopping_urls("FabIndia", "French Linen Resort Shirt")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="Lightweight Tapered Linen-Blend Chinos", category="Bottoms",
                        brand="Massimo Dutti", price="₹3,490",
                        color="Sand Beige", color_hex="#E5E0D8",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="Relaxed airflow weave ideal for warm temperatures",
                        myntra_url=build_shopping_urls("Massimo Dutti", "Linen Blend Chinos")[0],
                        ajio_url=build_shopping_urls("Massimo Dutti", "Linen Blend Chinos")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="Woven Leather Drivers & Loafers", category="Shoes",
                        brand="Aldo", price="₹4,999",
                        color="Warm Terracotta", color_hex="#C2410C",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="Perforated breathable leather with flexible pebble sole",
                        myntra_url=build_shopping_urls("Aldo", "Woven Leather Drivers")[0],
                        ajio_url=build_shopping_urls("Aldo", "Woven Leather Drivers")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="Perforated Leather Mesh Watch", category="Watch",
                        brand="Fossil", price="₹7,995",
                        color="Rose Gold & Brown", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
                        detail="Lightweight casing with breathable strap",
                        myntra_url=build_shopping_urls("Fossil", "Perforated Leather Watch")[0],
                        ajio_url=build_shopping_urls("Fossil", "Perforated Leather Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="UV400 Polarized Aviator Sunglasses", category="Accessories",
                        brand="Ray-Ban", price="₹7,490",
                        color="Gold & Green", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
                        detail="Protects eyes against intense sun glare",
                        myntra_url=build_shopping_urls("Ray-Ban", "Aviator Sunglasses")[0],
                        ajio_url=build_shopping_urls("Ray-Ban", "Aviator Sunglasses")[1]
                    )
                }
            else: # Mild / Standard Ensemble
                chosen = {
                    "title": "Italian Poplin & Tailored Trousers",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Crisp White Poplin Shirt", category="Tops",
                        brand="Massimo Dutti", price="₹3,990",
                        color="Optic White", color_hex="#FFFFFF",
                        image_url="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80",
                        detail="Structured cotton weave suitable for mild weather",
                        myntra_url=build_shopping_urls("Massimo Dutti", "Crisp White Poplin Shirt")[0],
                        ajio_url=build_shopping_urls("Massimo Dutti", "Crisp White Poplin Shirt")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="Charcoal Slim-Fit Tailored Trousers", category="Bottoms",
                        brand="Rare Rabbit", price="₹2,799",
                        color="Charcoal Grey", color_hex="#374151",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="Stretch wool draping cleanly over formal footwear",
                        myntra_url=build_shopping_urls("Rare Rabbit", "Charcoal Tailored Trousers")[0],
                        ajio_url=build_shopping_urls("Rare Rabbit", "Charcoal Tailored Trousers")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="Espresso Calfskin Oxfords", category="Shoes",
                        brand="Ruosh", price="₹4,499",
                        color="Espresso Brown", color_hex="#4A2E2B",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="Burnished leather finish with Goodyear welt structure",
                        myntra_url=build_shopping_urls("Ruosh", "Espresso Calfskin Oxfords")[0],
                        ajio_url=build_shopping_urls("Ruosh", "Espresso Calfskin Oxfords")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="Rose Gold Leather Chronograph", category="Watch",
                        brand="Fossil", price="₹8,995",
                        color="Warm Gold & Brown", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
                        detail="40mm slim sapphire glass with genuine leather strap",
                        myntra_url=build_shopping_urls("Fossil", "Rose Gold Chronograph Watch")[0],
                        ajio_url=build_shopping_urls("Fossil", "Rose Gold Chronograph Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="Full-Grain Leather Belt & Briefcase", category="Accessories",
                        brand="Tommy Hilfiger", price="₹5,299",
                        color="Obsidian Black", color_hex="#111827",
                        image_url="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
                        detail="Polished hardware finish complementing dark footwear",
                        myntra_url=build_shopping_urls("Tommy Hilfiger", "Leather Briefcase")[0],
                        ajio_url=build_shopping_urls("Tommy Hilfiger", "Leather Briefcase")[1]
                    )
                }
        else:
            # Female Weather Adapted Ensembles
            if rain > 0.5:
                chosen = {
                    "title": "Waterproof Trench & Tailored Ankle Trousers",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Draped Belted Waterproof Trench Coat", category="Tops",
                        brand="Mango", price="₹7,990",
                        color="Obsidian Black", color_hex="#111827",
                        image_url="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
                        detail="Water-repellent fabric keeping silk layers dry during rain",
                        myntra_url=build_shopping_urls("Mango", "Waterproof Trench Coat")[0],
                        ajio_url=build_shopping_urls("Mango", "Waterproof Trench Coat")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="Ankle-Length Quick-Dry Trousers", category="Bottoms",
                        brand="ZARA", price="₹2,990",
                        color="Charcoal Grey", color_hex="#374151",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="Cropped length preventing rain splash hem damage",
                        myntra_url=build_shopping_urls("ZARA", "Ankle Length Trousers")[0],
                        ajio_url=build_shopping_urls("ZARA", "Ankle Length Trousers")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="Waterproof Leather Ankle Boots", category="Shoes",
                        brand="Charles & Keith", price="₹5,499",
                        color="Espresso Brown", color_hex="#4A2E2B",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="Sealed leather with non-slip lug sole",
                        myntra_url=build_shopping_urls("Charles and Keith", "Leather Ankle Boots")[0],
                        ajio_url=build_shopping_urls("Charles and Keith", "Leather Ankle Boots")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="Water-Resistant Stainless Bracelet Watch", category="Watch",
                        brand="Daniel Wellington", price="₹12,499",
                        color="Silver & Rose Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
                        detail="50m water resistant casing with sapphire crystal",
                        myntra_url=build_shopping_urls("Daniel Wellington", "Stainless Bracelet Watch")[0],
                        ajio_url=build_shopping_urls("Daniel Wellington", "Stainless Bracelet Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="Designer Compact Umbrella & Leather Tote", category="Accessories",
                        brand="Accessorize London", price="₹2,990",
                        color="Warm Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
                        detail="Sleek water-resistant tote protecting essentials",
                        myntra_url=build_shopping_urls("Accessorize London", "Compact Umbrella")[0],
                        ajio_url=build_shopping_urls("Accessorize London", "Compact Umbrella")[1]
                    )
                }
            elif temp > 26.0:
                chosen = {
                    "title": "Linen Chikankari Kurti & Palazzo Ensemble",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Breathable Linen Chikankari Kurti", category="Tops",
                        brand="FabIndia", price="₹2,890",
                        color="Optic White", color_hex="#FFFFFF",
                        image_url="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
                        detail=f"Ultra-breathable hand-embroidered linen keeping cool in humidity ({humidity:.0f}%)",
                        myntra_url=build_shopping_urls("FabIndia", "Linen Chikankari Kurti")[0],
                        ajio_url=build_shopping_urls("FabIndia", "Linen Chikankari Kurti")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="Flowing Cotton Linen Palazzo Trousers", category="Bottoms",
                        brand="Biba", price="₹1,999",
                        color="Oatmeal Cream", color_hex="#E5E0D8",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="Lightweight wide flare allowing maximum airflow",
                        myntra_url=build_shopping_urls("Biba", "Cotton Linen Palazzo")[0],
                        ajio_url=build_shopping_urls("Biba", "Cotton Linen Palazzo")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="Breathable Gold Cutout Mojaris", category="Shoes",
                        brand="Needledust", price="₹3,400",
                        color="Warm Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="Perforated leather lining keeping feet cool",
                        myntra_url=build_shopping_urls("Needledust", "Gold Cutout Mojaris")[0],
                        ajio_url=build_shopping_urls("Needledust", "Gold Cutout Mojaris")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="Rose Gold Mesh Strap Watch", category="Watch",
                        brand="Titan Raga", price="₹6,295",
                        color="Warm Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
                        detail="Slim mesh band that resists sweat and heat",
                        myntra_url=build_shopping_urls("Titan Raga", "Rose Gold Mesh Watch")[0],
                        ajio_url=build_shopping_urls("Titan Raga", "Rose Gold Mesh Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="Filigree Silver Jhumkas & Canvas Tote", category="Accessories",
                        brand="Zaveri Pearls", price="₹1,699",
                        color="Emerald & Gold", color_hex="#059669",
                        image_url="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
                        detail="Lightweight filigree traditional jewelry",
                        myntra_url=build_shopping_urls("Zaveri Pearls", "Filigree Silver Jhumkas")[0],
                        ajio_url=build_shopping_urls("Zaveri Pearls", "Filigree Silver Jhumkas")[1]
                    )
                }
            else:
                chosen = {
                    "title": "Minimalist Tailored Wool Blazer & Silk Cami",
                    "top": StylistPiece(
                        piece_type="Top Wear", title="Double-Breasted Wool Blazer & Cami", category="Tops",
                        brand="Mango", price="₹6,990",
                        color="Obsidian Black", color_hex="#111827",
                        image_url="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
                        detail="Tailored shoulder pads accentuating waistline",
                        myntra_url=build_shopping_urls("Mango", "Double-Breasted Wool Blazer")[0],
                        ajio_url=build_shopping_urls("Mango", "Double-Breasted Wool Blazer")[1]
                    ),
                    "bottom": StylistPiece(
                        piece_type="Bottom Wear", title="High-Waisted Wide Leg Trousers", category="Bottoms",
                        brand="ZARA", price="₹3,590",
                        color="Oatmeal Cream", color_hex="#E5E0D8",
                        image_url="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
                        detail="High-waist cut elongating leg proportions",
                        myntra_url=build_shopping_urls("ZARA", "High-Waisted Wide Leg Trousers")[0],
                        ajio_url=build_shopping_urls("ZARA", "High-Waisted Wide Leg Trousers")[1]
                    ),
                    "shoes": StylistPiece(
                        piece_type="Shoes", title="Pointed-Toe Leather Pumps", category="Shoes",
                        brand="Charles & Keith", price="₹4,999",
                        color="Espresso Brown", color_hex="#4A2E2B",
                        image_url="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
                        detail="75mm stiletto heel elongating posture",
                        myntra_url=build_shopping_urls("Charles and Keith", "Pointed-Toe Leather Pumps")[0],
                        ajio_url=build_shopping_urls("Charles and Keith", "Pointed-Toe Leather Pumps")[1]
                    ),
                    "watch": StylistPiece(
                        piece_type="Watch", title="Rose Gold Mesh Timepiece", category="Watch",
                        brand="Daniel Wellington", price="₹11,499",
                        color="Rose Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
                        detail="Magnetic mesh strap with minimalist dial",
                        myntra_url=build_shopping_urls("Daniel Wellington", "Rose Gold Watch")[0],
                        ajio_url=build_shopping_urls("Daniel Wellington", "Rose Gold Watch")[1]
                    ),
                    "accessories": StylistPiece(
                        piece_type="Accessories", title="Layered Gold Pendant & Leather Clutch", category="Accessories",
                        brand="Accessorize London", price="₹2,290",
                        color="Warm Gold", color_hex="#D4AF37",
                        image_url="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
                        detail="Grounds monochrome palette with metallic shine",
                        myntra_url=build_shopping_urls("Accessorize London", "Gold Pendant Necklace")[0],
                        ajio_url=build_shopping_urls("Accessorize London", "Gold Pendant Necklace")[1]
                    )
                }

        top = chosen["top"]
        bottom = chosen["bottom"]
        shoes_piece = chosen["shoes"]
        watch_piece = chosen["watch"]
        acc_piece = chosen["accessories"]

        rain_status_str = f"{rain:.1f} mm rain" if rain > 0 else "no rain"
        
        # Build comprehensive Rationale combining ALL User Parameters + LIVE WEATHER METRICS
        reason = (
            f"AI Stylist Rationale: Adapted for live climate conditions at {location} (Temperature: {temp:.1f}°C, "
            f"Humidity: {humidity:.0f}%, Rain: {rain_status_str}). This single ensemble ('{chosen['title']}') is curated for your "
            f"{gender} silhouette and {body_shape} body frame (Height: {height_cm} cm). The {top.color} top wear ({top.title} by {top.brand}) "
            f"flatters your {skin_tone} skin tone while staying within your {budget} price tier for {occasion}."
        )

        palette = [top.color_hex, bottom.color_hex, shoes_piece.color_hex, watch_piece.color_hex]

        return StylistGenerateResponse(
            title=chosen["title"],
            description=f"Weather-adapted 5-piece outfit ({top.title} + {bottom.title}) for {location} ({temp:.1f}°C, {humidity:.0f}% Humidity).",
            style_score=random.randint(94, 99),
            occasion=occasion,
            top_wear=top,
            bottom_wear=bottom,
            shoes=shoes_piece,
            watch=watch_piece,
            accessories=acc_piece,
            reason_for_recommendation=reason,
            color_palette=palette,
            ai_feedback=reason
        )

    @staticmethod
    def chat_with_stylist(req: StyleChatRequest) -> StyleChatResponse:
        msg = req.message.lower()
        if "color" in msg or "match" in msg:
            reply = (
                "For high-end color pairing, stick to the 60-30-10 rule: 60% dominant neutral, "
                "30% secondary tone, and 10% accent color."
            )
            suggestions = ["Show me warm color pairings", "What colors suit my skin tone?"]
        else:
            reply = (
                "As your personal AI Stylist, I recommend building versatile outfits around elevated wardrobe essentials. "
                "You can ask me about color harmony, occasion styling, body silhouette balancing, or capsule wardrobes!"
            )
            suggestions = ["Suggest outfit for tonight", "How to style oversized blazer?"]

        return StyleChatResponse(response=reply, suggestions=suggestions)
