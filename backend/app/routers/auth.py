from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.user import UserCreate, UserResponse
from app.schemas.auth import Token, LoginRequest, GoogleLoginRequest, ForgotPasswordRequest, ResetPasswordRequest
from app.services.auth_service import AuthService
from app.services.wardrobe_service import WardrobeService
from app.core.security import decode_token
from app.models.user import User
from fastapi.security import OAuth2PasswordBearer

router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    user_id = decode_token(token)
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = db.query(User).filter(User.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

@router.post("/register", response_model=UserResponse)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    user = AuthService.register_user(db, user_in)
    WardrobeService.seed_demo_wardrobe(db, user.id)
    return user

@router.post("/login")
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    res = AuthService.authenticate_user(db, login_data)
    WardrobeService.seed_demo_wardrobe(db, res["user"].id)
    return {
        "access_token": res["access_token"],
        "token_type": res["token_type"],
        "user": UserResponse.from_orm(res["user"])
    }

@router.post("/google")
async def google_auth(google_data: GoogleLoginRequest, db: Session = Depends(get_db)):
    res = await AuthService.authenticate_google(db, google_data)
    WardrobeService.seed_demo_wardrobe(db, res["user"].id)
    return {
        "access_token": res["access_token"],
        "token_type": res["token_type"],
        "user": UserResponse.from_orm(res["user"])
    }

@router.post("/forgot-password")
def forgot_password(req: ForgotPasswordRequest, db: Session = Depends(get_db)):
    return AuthService.forgot_password(db, req)

@router.post("/reset-password")
def reset_password(req: ResetPasswordRequest, db: Session = Depends(get_db)):
    return AuthService.reset_password(db, req)

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
