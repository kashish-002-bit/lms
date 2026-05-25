from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from datetime import timedelta
from ..auth import authenticate_user, create_access_token, get_password_hash, get_user_by_email
from ..schemas import UserCreate, Token, TokenResponse
from ..database import users_collection
from ..config import ACCESS_TOKEN_EXPIRE_MINUTES, ROLES

router = APIRouter()

@router.post("/signup", response_model=TokenResponse)
def signup(user: UserCreate):
    existing = get_user_by_email(user.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    if user.role not in ROLES:
        raise HTTPException(status_code=400, detail="Invalid role")
    hashed_password = get_password_hash(user.password)
    users_collection.insert_one({
        "email": user.email,
        "name": user.name,
        "role": user.role,
        "password_hash": hashed_password,
        "profile": {"department": "Computer Science", "semester": 1} if user.role == "student" else {"department": "Computer Science", "designation": "Lecturer"},
        "notifications": [],
    })
    access_token = create_access_token(
        data={"sub": user.email, "role": user.role},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"access_token": access_token, "token_type": "bearer", "role": user.role}

@router.post("/login", response_model=TokenResponse)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = authenticate_user(form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    access_token = create_access_token(
        data={"sub": user["email"], "role": user["role"]},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"access_token": access_token, "token_type": "bearer", "role": user["role"]}
