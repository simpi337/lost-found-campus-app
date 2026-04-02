from sqlalchemy.orm import Session
from fastapi import HTTPException
from uuid import UUID
from src.db.models.user import User
from src.core.security import hash_password


class UserService:
    def __init__(self, db: Session):
        self.db = db

    def get_user(self, user_id: UUID) -> User:
        user = self.db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return user

    def update_name(self, user: User, name: str) -> User:
        user.name = name
        self.db.commit()
        self.db.refresh(user)
        return user

    def change_password(self, user: User, old_password: str, new_password: str) -> User:
        from src.core.security import verify_password
        if not verify_password(old_password, user.hashed_password):
            raise HTTPException(status_code=400, detail="Incorrect current password")
        user.hashed_password = hash_password(new_password)
        self.db.commit()
        return user

    def deactivate(self, user: User, admin: User):
        if not admin.is_admin:
            raise HTTPException(status_code=403, detail="Admin only")
        user.is_active = False
        self.db.commit()
        return user
