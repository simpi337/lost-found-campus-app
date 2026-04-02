from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional, List
from src.db.models.item import ItemStatus, ItemCategory

class ItemCreate(BaseModel):
    title: str
    description: Optional[str]
    category: ItemCategory
    status: ItemStatus
    location: str
    date_lost_found: Optional[datetime]

class ItemUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    status: Optional[ItemStatus]
    location: Optional[str]

class ItemResponse(BaseModel):
    id: UUID
    title: str
    description: Optional[str]
    category: ItemCategory
    status: ItemStatus
    location: str
    image_urls: List[str]
    reporter_id: UUID
    date_reported: datetime
    date_lost_found: Optional[datetime]
    class Config: from_attributes = True
