from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, engine, get_db
from app.deps import get_current_user, get_current_user_with_token
from app.models import User
from app.schemas import (
    AuthStatusResponse,
    AuthTokenResponse,
    PasswordChange,
    ProfileUpdate,
    UserLogin,
    UserOut,
    UserRegister,
)
from app.security import create_access_token, hash_password, verify_password


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="VELORA Authentication API",
    version="1.0.0",
    description="Secure JWT user authentication service for VELORA.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", tags=["Health"])
def health_check():
    return {"status": "ok", "service": settings.APP_NAME}


@app.post(
    "/api/auth/register",
    response_model=AuthTokenResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Authentication"],
)
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == payload.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email address already exists.",
        )

    new_user = User(
        full_name=payload.full_name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
        role="user",
        is_active=True,
        last_login_at=datetime.now(timezone.utc),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    expires_minutes = settings.ACCESS_TOKEN_EXPIRE_MINUTES
    token, _ = create_access_token(
        subject=str(new_user.id),
        role=new_user.role,
        expires_delta=timedelta(minutes=expires_minutes),
    )

    return AuthTokenResponse(
        access_token=token,
        expires_in_minutes=expires_minutes,
        user=UserOut.model_validate(new_user),
    )


@app.post(
    "/api/auth/login",
    response_model=AuthTokenResponse,
    tags=["Authentication"],
)
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if user is None or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email address or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account is currently inactive.",
        )

    user.last_login_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(user)

    expires_minutes = (
        settings.REMEMBER_ME_EXPIRE_MINUTES
        if payload.remember_me
        else settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    token, _ = create_access_token(
        subject=str(user.id),
        role=user.role,
        expires_delta=timedelta(minutes=expires_minutes),
    )

    return AuthTokenResponse(
        access_token=token,
        expires_in_minutes=expires_minutes,
        user=UserOut.model_validate(user),
    )


@app.get(
    "/api/auth/status",
    response_model=AuthStatusResponse,
    tags=["Authentication"],
)
def auth_status(
    user_and_exp: tuple[User, datetime | None] = Depends(get_current_user_with_token),
):
    user, exp_dt = user_and_exp
    return AuthStatusResponse(
        authenticated=True,
        user=UserOut.model_validate(user),
        token_expires_at=exp_dt,
    )


@app.get("/api/users/me", response_model=UserOut, tags=["Users"])
def read_current_user(current_user: User = Depends(get_current_user)):
    return UserOut.model_validate(current_user)


@app.patch("/api/users/me", response_model=UserOut, tags=["Users"])
def update_current_user(
    payload: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    current_user.full_name = payload.full_name
    db.commit()
    db.refresh(current_user)
    return UserOut.model_validate(current_user)


@app.post("/api/users/me/password", tags=["Users"])
def change_password(
    payload: PasswordChange,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(payload.current_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect.",
        )
    if payload.current_password == payload.new_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from your current password.",
        )

    current_user.hashed_password = hash_password(payload.new_password)
    db.commit()
    return {"message": "Password updated successfully."}


@app.post("/api/auth/logout", tags=["Authentication"])
def logout_user(current_user: User = Depends(get_current_user)):
    return {"message": f"Signed out {current_user.email}."}
