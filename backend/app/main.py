from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database import Base, engine
from app.api.routes import auth as auth_api, users as users_api
from app.routers import wardrobe, stylist, outfits

# Create DB tables automatically on startup
Base.metadata.create_all(bind=engine)
from app.database import ensure_outfit_columns
ensure_outfit_columns(engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="StyleSense AI - Full-Stack Fashion Stylist Engine & API"
)

# Enable CORS for local dev and web clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth_api.router, prefix=settings.API_V1_STR)
app.include_router(users_api.router, prefix=settings.API_V1_STR)
app.include_router(wardrobe.router, prefix=settings.API_V1_STR)
app.include_router(stylist.router, prefix=settings.API_V1_STR)
app.include_router(outfits.router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {
        "status": "online",
        "app": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs"
    }
