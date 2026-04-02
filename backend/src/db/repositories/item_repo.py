from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional
from src.db.models.item import Item, ItemStatus, ItemCategory


class ItemRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, item_id: UUID) -> Item | None:
        return self.db.query(Item).filter(Item.id == item_id).first()

    def list(self, status: Optional[ItemStatus] = None, category: Optional[ItemCategory] = None,
             q: Optional[str] = None, skip: int = 0, limit: int = 20):
        query = self.db.query(Item)
        if status:
            query = query.filter(Item.status == status)
        if category:
            query = query.filter(Item.category == category)
        if q:
            query = query.filter(
                Item.title.ilike(f"%{q}%") | Item.description.ilike(f"%{q}%")
            )
        return query.order_by(Item.date_reported.desc()).offset(skip).limit(limit).all()

    def get_by_reporter(self, reporter_id: UUID):
        return self.db.query(Item).filter(Item.reporter_id == reporter_id).order_by(Item.date_reported.desc()).all()

    def create(self, item: Item) -> Item:
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item

    def update(self, item: Item) -> Item:
        self.db.commit()
        self.db.refresh(item)
        return item

    def delete(self, item: Item):
        self.db.delete(item)
        self.db.commit()
