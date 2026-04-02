from sqlalchemy.orm import Session
from fastapi import HTTPException, UploadFile
from uuid import UUID
from typing import Optional, List
from src.db.models.item import Item, ItemStatus, ItemCategory
from src.db.models.user import User
from src.schemas.item import ItemCreate, ItemUpdate
import os, shutil, uuid

UPLOAD_DIR = "uploads"

class ItemService:
    def __init__(self, db: Session):
        self.db = db

    def get_items(self, status=None, category=None, q=None, skip=0, limit=20) -> List[Item]:
        query = self.db.query(Item)
        if status:
            query = query.filter(Item.status == status)
        if category:
            query = query.filter(Item.category == category)
        if q:
            query = query.filter(Item.title.ilike(f"%{q}%") | Item.description.ilike(f"%{q}%"))
        return query.order_by(Item.date_reported.desc()).offset(skip).limit(limit).all()

    def get_item(self, item_id: UUID) -> Item:
        item = self.db.query(Item).filter(Item.id == item_id).first()
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")
        return item

    def create_item(self, data: ItemCreate, reporter_id: UUID) -> Item:
        item = Item(**data.dict(), reporter_id=reporter_id)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item

    def update_item(self, item_id: UUID, data: ItemUpdate, current_user: User) -> Item:
        item = self.get_item(item_id)
        if str(item.reporter_id) != str(current_user.id) and not current_user.is_admin:
            raise HTTPException(status_code=403, detail="Not authorized")
        for field, value in data.dict(exclude_unset=True).items():
            setattr(item, field, value)
        self.db.commit()
        self.db.refresh(item)
        return item

    def delete_item(self, item_id: UUID, current_user: User):
        item = self.get_item(item_id)
        if str(item.reporter_id) != str(current_user.id) and not current_user.is_admin:
            raise HTTPException(status_code=403, detail="Not authorized")
        self.db.delete(item)
        self.db.commit()

    def upload_image(self, item_id: UUID, file: UploadFile, current_user: User) -> dict:
        item = self.get_item(item_id)
        if str(item.reporter_id) != str(current_user.id):
            raise HTTPException(status_code=403, detail="Not authorized")
        os.makedirs(UPLOAD_DIR, exist_ok=True)
        ext = file.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{ext}"
        path = os.path.join(UPLOAD_DIR, filename)
        with open(path, "wb") as f:
            shutil.copyfileobj(file.file, f)
        item.image_urls = (item.image_urls or []) + [f"/uploads/{filename}"]
        self.db.commit()
        return {"url": f"/uploads/{filename}"}
