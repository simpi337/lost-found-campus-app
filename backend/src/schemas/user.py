from pydantic import BaseModel, EmailStr
from uuid import UUID
from datetime import datetime
from typing import Optional

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    college_id: str
    password: str

class UserResponse(BaseModel):
    id: UUID
    name: str
    email: str
    college_id: str
    is_admin: bool
    created_at: datetime
    class Config: from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
