from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from src.db.models.user import User
from src.schemas.user import UserCreate, UserLogin, TokenResponse, UserResponse
from src.core.security import hash_password, verify_password, create_access_token

class AuthService:
    def __init__(self, db: Session):
        self.db = db

    def register(self, data: UserCreate) -> TokenResponse:
        if self.db.query(User).filter(User.email == data.email).first():
            raise HTTPException(status_code=400, detail="Email already registered")
        if self.db.query(User).filter(User.college_id == data.college_id).first():
            raise HTTPException(status_code=400, detail="College ID already registered")

        user = User(
            name=data.name,
            email=data.email,
            college_id=data.college_id,
            hashed_password=hash_password(data.password)
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)

        token = create_access_token({"sub": str(user.id)})
        return TokenResponse(access_token=token, user=UserResponse.from_orm(user))

    def login(self, data: UserLogin) -> TokenResponse:
        user = self.db.query(User).filter(User.email == data.email).first()
        if not user or not verify_password(data.password, user.hashed_password):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if not user.is_active:
            raise HTTPException(status_code=403, detail="Account deactivated")

        token = create_access_token({"sub": str(user.id)})
        return TokenResponse(access_token=token, user=UserResponse.from_orm(user))
