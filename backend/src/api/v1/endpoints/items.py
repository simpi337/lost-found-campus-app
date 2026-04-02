from fastapi import APIRouter, Depends, Query, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID
from src.db.session import get_db
from src.api.v1.deps import get_current_user
from src.schemas.item import ItemCreate, ItemUpdate, ItemResponse
from src.services.item_service import ItemService
from src.db.models.user import User
from src.db.models.item import ItemStatus, ItemCategory

router = APIRouter(prefix="/items", tags=["Items"])

@router.get("/", response_model=List[ItemResponse])
def list_items(
    status: Optional[ItemStatus] = None,
    category: Optional[ItemCategory] = None,
    q: Optional[str] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(20, le=100),
    db: Session = Depends(get_db)
):
    return ItemService(db).get_items(status=status, category=category, q=q, skip=skip, limit=limit)

@router.post("/", response_model=ItemResponse, status_code=201)
def create_item(item_data: ItemCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ItemService(db).create_item(item_data, current_user.id)

@router.get("/{item_id}", response_model=ItemResponse)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return ItemService(db).get_item(item_id)

@router.put("/{item_id}", response_model=ItemResponse)
def update_item(item_id: UUID, item_data: ItemUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ItemService(db).update_item(item_id, item_data, current_user)

@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    ItemService(db).delete_item(item_id, current_user)

@router.post("/{item_id}/images")
def upload_image(item_id: UUID, file: UploadFile = File(...), current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ItemService(db).upload_image(item_id, file, current_user)
